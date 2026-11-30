// Утро после ночи наслаждений — в объёме (глава XX «От Севильи до Гренады»): «часам к одиннадцати утра он проснулся
// в отделении милиции. Из двухсот рублей, которыми он так позорно начал ночь наслаждений и утех, при нем оставалось
// только двенадцать»; «на голову, он чувствовал, ему надели свинцовый котелок»; «По дороге домой пришлось зайти
// к оптику и вставить в оправу пенсне новые стекла».
//
// Участки по оси X; зритель смотрит из +Z в −Z; тени идут за камерой (cameraRig).
//   A. Отделение милиции (x ≈ 0), в разрезе: дежурная комната — крашеные панели, окно с решёткой и косым утренним
//      солнцем, часы (одиннадцать), бачок с кружкой на цепи, доска приказов; длинная лавка, на ней — Ипполит
//      Матвеевич и спящий задержанный; барьер и стол дежурного с книгой задержанных.
//   B. Оптика (x ≈ 40): лавка оптика — вывеска с огромным пенсне, витрина с очками, таблица для проверки зрения;
//      оптик вставляет в оправу новые стёкла.
//
// Время: morning (по умолчанию).
// Флаги: ipp = wake (поднимает голову на лавке) | count (считает деньги) | head (держится за голову) | optik
//        (у оптика); kotelok = 1 — на голове «свинцовый котелок».
// Виды: wide, ipp, dengi, kotelok, dezhurny, okno, optik.

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Pose } from '../../../src/stage3d/doll'
import { type Flags, type Kit, type V3 } from '../../../src/stage3d/kit'
import { canvasTex, planks, plaster, stains } from '../../../src/stage3d/textures'
import { IPPOLIT_BALD_HAT } from './cast'
import { DEZHURNY, IPP_NOPINCE_BARE, OPTIK, ZADERZHANNY } from './cast/ch20'
import { hole, rep, room, sash, tm, wallX, wallZ } from './parts/cutaway'
import { rod } from './parts/shapes'
import { feltHat } from './parts/toilette'
import { board, cameraRig } from './parts/town'

const INK = '#1c1915'
const RED = '#c8321f'
const SERIF = "'Old Standard TT', Georgia, serif"
const SANS = "'Oswald Variable', 'Oswald', 'Arial Narrow', sans-serif"

const XB = 40
const R = { x0: -6, x1: 6, zb: -5, zf: 1.6, h: 3.6 }
const WIN = { x: -2.2, y0: 1.3, w: 1.4, h: 1.6 }
const BENCH = { x: -3.4, z: -4.3, len: 4.2 }
const DESK = { x: 3.4, z: -2.4 }

function point(k: Kit, p: V3, color: string, power: number, dist: number, decay = 1.3, parent?: THREE.Object3D): THREE.PointLight {
  const l = new THREE.PointLight(new THREE.Color(color), power, dist, decay)
  l.position.set(...p)
  ;(parent ?? k.root).add(l)
  return l
}

function fit(ctx: CanvasRenderingContext2D, text: string, cx: number, cy: number, size: number, maxW: number, o: { color?: string; font?: string; weight?: number; italic?: boolean } = {}): void {
  ctx.save()
  ctx.font = `${o.italic ? 'italic ' : ''}${o.weight ?? 700} ${size}px ${o.font ?? SANS}`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  const tw = ctx.measureText(text).width
  ctx.translate(cx, cy)
  ctx.scale(Math.min(1, maxW / Math.max(1, tw)), 1)
  ctx.fillStyle = o.color ?? INK
  ctx.fillText(text, 0, 0)
  ctx.restore()
}

/** Часы: одиннадцать утра. */
function clockTex(): THREE.CanvasTexture {
  return canvasTex('mil-clock', 256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#efe8d6'
    ctx.beginPath()
    ctx.arc(w / 2, h / 2, w / 2 - 2, 0, Math.PI * 2)
    ctx.fill()
    ctx.strokeStyle = INK
    ctx.lineWidth = 6
    ctx.stroke()
    for (let i = 1; i <= 12; i++) {
      const a = (i / 12) * Math.PI * 2 - Math.PI / 2
      fit(ctx, String(i), w / 2 + Math.cos(a) * 94, h / 2 + Math.sin(a) * 94, 26, 40, { font: SERIF })
    }
    const hand = (a: number, len: number, wd: number) => {
      ctx.save()
      ctx.translate(w / 2, h / 2)
      ctx.rotate(a)
      ctx.fillStyle = INK
      ctx.fillRect(-wd / 2, -len, wd, len + 10)
      ctx.restore()
    }
    hand((11 / 12) * Math.PI * 2, 58, 9)
    hand((2 / 60) * Math.PI * 2, 88, 5)
  })
}

/** Двенадцать рублей: червонец и два рубля. */
function moneyTex(kind: 'ch' | 'r'): THREE.CanvasTexture {
  return canvasTex('mil-money-' + kind, 256, 128, (ctx, w, h, rnd) => {
    ctx.fillStyle = kind === 'ch' ? '#c89a8a' : '#a8b49a'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = 'rgba(40,30,30,0.6)'
    ctx.lineWidth = 3
    ctx.strokeRect(8, 8, w - 16, h - 16)
    fit(ctx, kind === 'ch' ? 'ОДИН ЧЕРВОНЕЦ' : 'ОДИН РУБЛЬ', w / 2, 40, 26, w - 40, { color: '#3a2a2a' })
    fit(ctx, kind === 'ch' ? '10' : '1', w / 2, 86, 40, w - 40, { color: kind === 'ch' ? RED : '#2a3a2a', font: SERIF })
    stains(ctx, w, h, rnd, 4, 0.2, 0.3)
  })
}

/** Таблица для проверки зрения. */
function chartTex(): THREE.CanvasTexture {
  return canvasTex('mil-chart', 256, 384, (ctx, w, h) => {
    ctx.fillStyle = '#f2ecd8'
    ctx.fillRect(0, 0, w, h)
    const rows = ['Ш Б', 'М Н К', 'Ы М Б Ш', 'Б Ы Н К М', 'И Н Ш М К', 'Н К И Б М Ш', 'Ш И Н Б К Ы']
    rows.forEach((t, i) => fit(ctx, t, w / 2, 40 + i * 50 - i * i * 1.5, 54 - i * 7, w - 30, { font: SERIF }))
  })
}

interface Mats {
  wood: THREE.Material
  woodD: THREE.Material
  iron: THREE.Material
  brass: THREE.Material
  glass: THREE.Material
  paper: THREE.Material
}

function mats(k: Kit): Mats {
  return {
    wood: k.mat('#7a5a3a', { rough: 0.7 }),
    woodD: k.mat('#4a3424', { rough: 0.7 }),
    iron: k.mat('#2a2826', { rough: 0.45, metal: 0.55 }),
    brass: k.mat('#c9a24a', { rough: 0.3, metal: 0.8 }),
    glass: k.mat('#c8d8dc', { rough: 0.06, metal: 0.2, transparent: true, opacity: 0.3 }),
    paper: k.mat('#ece4cc', { rough: 0.95 }),
  }
}

// ───────────── A. дежурная комната ─────────────

function partA(k: Kit, M: Mats): void {
  const g = k.group()
  const upper = tm(k, rep(plaster('#e2dcc8', { worn: 0.5, key: 'mil-wall' }), 1 / 2.4), { rough: 0.95 })
  const backHoles = [hole(WIN.x - WIN.w / 2, WIN.y0, WIN.w, WIN.h)]
  room(
    k,
    {
      x0: R.x0,
      x1: R.x1,
      y0: 0,
      y1: R.h,
      zb: R.zb,
      zf: R.zf,
      wall: upper,
      floor: tm(k, rep(planks('#6a4e34', { dir: 'h', n: 9, worn: 0.9, key: 'mil-floor' }), 1 / 2), { rough: 0.9 }),
      ceil: k.mat('#e8e2d0', { rough: 1 }),
      back: backHoles,
      dado: { h: 1.3, m: k.mat('#5a6a5a', { rough: 0.7 }) },
      base: M.woodD,
    },
    g,
  )
  wallX(k, R.x0 - 0.4, R.x1 + 0.4, R.zb, 0.4, 0, R.h + 0.3, k.mat('#c8c0a8', { rough: 0.95 }), backHoles, g)
  wallZ(k, R.x0 - 0.4, 0.4, R.zb - 0.4, R.zf, 0, R.h + 0.3, k.mat('#c8c0a8', { rough: 0.95 }), [], g)
  wallZ(k, R.x1, 0.4, R.zb - 0.4, R.zf, 0, R.h + 0.3, k.mat('#c8c0a8', { rough: 0.95 }), [], g)
  k.box(R.x1 - R.x0 + 0.8, 7.0, R.zf - R.zb + 0.4, k.mat('#3a3028', { rough: 1 }), 0, R.h + 0.02, (R.zb + R.zf) / 2 - 0.2, { parent: g })
  // и под полом — срез перекрытия: общий вид смотрит из-под потолка и видит пол до самого края
  k.box(R.x1 - R.x0 + 0.8, 3.0, R.zf - R.zb + 0.4, k.mat('#3a3028', { rough: 1 }), 0, -3.04, (R.zb + R.zf) / 2 - 0.2, { parent: g })
  // окно с решёткой, за ним — светлый двор
  sash(k, WIN.x, WIN.y0, WIN.w, WIN.h, R.zb, 0.4, k.mat('#e8e0cc', { rough: 0.7 }), M.glass, g, { cols: 2, rows: 2 })
  for (let i = 1; i < 6; i++) k.cyl(0.012, 0.012, WIN.h, M.iron, WIN.x - WIN.w / 2 + (WIN.w / 6) * i, WIN.y0, R.zb + 0.05, { parent: g, seg: 5 })
  k.plane(6, 4, k.glow('#f4ecd8'), WIN.x, 2.0, R.zb - 2.5, { parent: g })
  // лавка вдоль задней стены
  const bg = k.group(BENCH.x, 0, BENCH.z, { parent: g })
  k.box(BENCH.len, 0.06, 0.45, M.wood, 0, 0.44, 0, { parent: bg })
  for (const sx of [-1.8, 0, 1.8]) k.box(0.08, 0.44, 0.4, M.woodD, sx, 0, 0, { parent: bg })
  // барьер и стол дежурного, книга задержанных, чернильница, телефон
  k.box(0.1, 1.0, 3.6, M.woodD, 1.6, 0, -2.6, { parent: g })
  k.box(0.18, 0.06, 3.7, M.wood, 1.6, 1.0, -2.6, { parent: g })
  const dk = k.group(DESK.x, 0, DESK.z, { parent: g })
  k.box(1.6, 0.06, 0.8, M.wood, 0, 0.74, 0, { parent: dk })
  for (const sx of [-0.7, 0.7]) k.box(0.1, 0.74, 0.7, M.woodD, sx, 0, 0, { parent: dk })
  k.box(0.5, 0.05, 0.36, k.mat('#3a2a20', { rough: 0.8 }), -0.1, 0.8, 0.05, { parent: dk })
  k.box(0.46, 0.012, 0.34, M.paper, -0.1, 0.85, 0.05, { parent: dk, cast: false })
  k.box(0.07, 0.05, 0.07, k.mat('#2a2a30', { rough: 0.2 }), 0.35, 0.8, -0.1, { parent: dk })
  k.box(0.2, 0.16, 0.16, k.mat('#1a1814', { rough: 0.4 }), 0.6, 0.8, -0.2, { parent: dk })
  // часы — одиннадцать
  const clk = k.group(0.6, 2.7, R.zb + 0.1, { parent: g })
  k.cyl(0.3, 0.3, 0.06, M.woodD, 0, 0, 0, { parent: clk, rx: 90, seg: 24 })
  k.plane(0.52, 0.52, k.mat('#ffffff', { map: clockTex(), rough: 0.6 }), 0, 0, 0.066, { parent: clk })
  // бачок с кружкой на цепи
  k.cyl(0.18, 0.16, 0.5, k.mat('#5a6a6a', { rough: 0.3, metal: 0.6 }), R.x1 - 0.5, 0.9, -4.4, { parent: g, seg: 14 })
  k.box(0.5, 0.06, 0.4, M.woodD, R.x1 - 0.5, 0.84, -4.4, { parent: g })
  for (const sx of [-0.2, 0.2]) k.box(0.05, 0.84, 0.05, M.woodD, R.x1 - 0.5 + sx, 0, -4.4, { parent: g })
  // доска приказов, плакат
  board(
    k,
    canvasTex('mil-prikaz', 256, 192, (ctx, w, h, rnd) => {
      ctx.fillStyle = '#d8cfb8'
      ctx.fillRect(0, 0, w, h)
      fit(ctx, 'ПРИКАЗЫ', w / 2, 22, 22, w - 20)
      for (let i = 0; i < 4; i++) {
        ctx.fillStyle = '#efe8d4'
        ctx.fillRect(14 + (i % 2) * 120, 44 + Math.floor(i / 2) * 70, 108, 62)
        ctx.fillStyle = 'rgba(30,24,16,0.5)'
        for (let y = 52; y < 100; y += 7) ctx.fillRect(20 + (i % 2) * 120, y + Math.floor(i / 2) * 70, 90 - rnd() * 20, 2)
      }
    }),
    1.2,
    0.9,
    3.2,
    2.2,
    R.zb + 0.04,
    { parent: g },
  )
  board(
    k,
    canvasTex('mil-nekurit', 256, 96, (ctx, w, h) => {
      ctx.fillStyle = '#efe6d0'
      ctx.fillRect(0, 0, w, h)
      fit(ctx, 'НЕ КУРИТЬ', w / 2, h / 2 + 2, 44, w - 30, { color: RED })
    }),
    0.8,
    0.3,
    -4.8,
    2.6,
    R.zb + 0.04,
    { parent: g },
  )
  k.bake(g)
}

// ───────────── B. оптика ─────────────

function partB(k: Kit, M: Mats): void {
  const g = k.group(XB, 0, 0)
  const wall = tm(k, rep(plaster('#d8ccb0', { worn: 0.4, key: 'mil-optik' }), 1 / 2.4), { rough: 0.95 })
  room(k, { x0: -4, x1: 4, y0: 0, y1: 3.4, zb: -4, zf: 1.6, wall, floor: tm(k, rep(planks('#7a5a3a', { dir: 'h', n: 8, worn: 0.6, key: 'mil-opfloor' }), 1 / 2), { rough: 0.8 }), ceil: k.mat('#ece6d6', { rough: 1 }), trim: k.mat('#e8e0cc', { rough: 0.7 }), base: M.woodD }, g)
  wallX(k, -4.4, 4.4, -4, 0.4, 0, 3.7, k.mat('#c8c0a8', { rough: 0.95 }), [], g)
  k.box(8.8, 2.6, 6.0, k.mat('#3a3028', { rough: 1 }), 0, 3.42, -1.2, { parent: g })
  // прилавок-витрина с очками
  const cg = k.group(0.6, 0, -1.6, { parent: g })
  k.box(3.2, 0.9, 0.7, M.woodD, 0, 0, 0, { parent: cg })
  k.box(3.2, 0.3, 0.7, M.glass, 0, 0.9, 0, { parent: cg, cast: false })
  const gold = k.mat('#d7a03a', { rough: 0.3, metal: 0.85 })
  for (let i = 0; i < 8; i++) {
    const p = k.group(-1.3 + i * 0.36, 0.93, 0.05, { parent: cg })
    for (const s of [-1, 1]) {
      const r = new THREE.Mesh(new THREE.TorusGeometry(0.03, 0.004, 5, 14), gold)
      r.rotation.x = Math.PI / 2
      r.position.set(s * 0.04, 0, 0)
      p.add(r)
    }
  }
  // таблица Сивцева на стене, полки с футлярами
  k.plane(0.7, 1.05, k.mat('#ffffff', { map: chartTex(), rough: 0.9 }), -2.4, 1.8, -3.96, { parent: g })
  for (const y of [1.4, 1.9, 2.4]) {
    k.box(2.2, 0.04, 0.3, M.wood, 1.6, y, -3.8, { parent: g })
    for (let i = 0; i < 9; i++) k.box(0.16, 0.08, 0.08, k.mat(['#2a2a30', '#5a3a2a', '#3a4a3a'][i % 3], { rough: 0.5 }), 0.7 + i * 0.22, y + 0.04, -3.8, { parent: g })
  }
  // вывеска: «ОПТИКА» и огромное пенсне
  board(
    k,
    canvasTex('mil-optika', 512, 128, (ctx, w, h) => {
      ctx.fillStyle = '#2a2420'
      ctx.fillRect(0, 0, w, h)
      fit(ctx, 'ОПТИКА', w / 2, h / 2 + 2, 80, w - 40, { color: '#e8d8a8', font: SERIF })
    }),
    2.4,
    0.6,
    -0.4,
    2.85,
    -3.94,
    { parent: g },
  )
  const big = k.group(2.4, 2.9, -3.8, { parent: g })
  for (const s of [-1, 1]) {
    const r = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.03, 6, 22), gold)
    r.position.set(s * 0.28, 0, 0)
    big.add(r)
  }
  rod(k, [-0.08, 0.04, 0], [0.08, 0.04, 0], 0.025, gold, big, 5)
  k.bake(g)
}

// ───────────── люди ─────────────

const STAND: Pose = { sit: false, lean: 0, twist: 0, bow: 0, head: [0, 0, 0], armL: ARMS.down, armR: ARMS.down }

function people(k: Kit, views: Record<string, View3D>): void {
  const ipp = doll(k, IPP_NOPINCE_BARE, BENCH.x + 0.8, BENCH.z + 0.15, { sit: true, seat: 0.46, turn: 0 })
  // лежит на лавке — та же кукла в повёрнутой «люльке» (наклон кукла выставляет себе сама)
  const lieHolder = k.group(BENCH.x - 0.05, 0.62, BENCH.z + 0.05)
  lieHolder.rotation.z = -Math.PI / 2 + 0.12
  const ippLie = doll(k, IPP_NOPINCE_BARE, 0, 0, { turn: 0, armL: [20, -10, 30, 0], armR: [90, 20, 100, -40], head: [0, -30, 0] }, { parent: lieHolder })
  // шляпа — рядом на лавке
  const hat = feltHat(k)
  hat.position.set(BENCH.x + 1.6, 0.47, BENCH.z + 0.05)
  hat.rotation.z = 0.3
  k.root.add(hat)
  const ippO = doll(k, IPPOLIT_BALD_HAT, XB + 0.2, -0.7, { sit: true, seat: 0.5, turn: 180, bow: 10, armL: [50, -10, 50, -20], armR: [50, 10, 50, -20], head: [0, 10, 0] })
  bentStool(k, XB + 0.2, -0.75)
  const sleepHolder = k.group(BENCH.x - 2.0, 0.62, BENCH.z + 0.02)
  sleepHolder.rotation.z = -Math.PI / 2
  const sleeper = doll(k, ZADERZHANNY, 0, 0, { turn: 0, armL: ARMS.lap, armR: [40, 10, 120, -60], head: [0, -10, 0] }, { parent: sleepHolder })
  sleeper.life = 0.25
  const dezh = doll(k, DEZHURNY, DESK.x, DESK.z - 0.7, { sit: true, seat: 0.48, turn: 0, bow: 14, armL: [50, -10, 50, -20], armR: [56, 10, 60, -30], head: [0, 20, 0] })
  rod(k, [0, -0.06, 0.02], [0.02, -0.02, 0.14], 0.005, k.mat('#2a2420', { rough: 0.5 }), dezh.armR.c, 3)
  const opt = doll(k, OPTIK, XB + 0.7, -2.4, { ...STAND, turn: 0, bow: 18, armL: [70, -14, 80, -40], armR: [70, 14, 80, -40], head: [0, 26, 0] })
  // в руках у оптика — оправа и стёклышко
  const fr = k.group(0, -0.05, 0.06, { parent: opt.armL.c })
  for (const s of [-1, 1]) {
    const r = new THREE.Mesh(new THREE.TorusGeometry(0.022, 0.003, 5, 14), k.mat('#d7a03a', { rough: 0.3, metal: 0.85 }))
    r.position.set(s * 0.03, 0, 0)
    fr.add(r)
  }
  // деньги в руках: червонец и два рубля
  const money = k.group(0, -0.07, 0.05, { parent: ipp.armR.c })
  k.plane(0.16, 0.08, k.mat('#ffffff', { map: moneyTex('ch'), rough: 0.9, side: THREE.DoubleSide }), 0, 0, 0, { parent: money, rx: -60 })
  for (const i of [1, 2]) k.plane(0.13, 0.065, k.mat('#ffffff', { map: moneyTex('r'), rough: 0.9, side: THREE.DoubleSide }), 0.02 * i, 0.01 * i, 0.012 * i, { parent: money, rx: -60, rz: i * 8 })
  // свинцовый котелок
  const kotelok = k.group(0, 0.13, 0, { parent: ipp.head })
  const lead = k.mat('#c8ccd0', { rough: 0.35, metal: 0.45 })
  k.ball(0.11, lead, 0, 0.03, 0, { parent: kotelok, scale: [1, 0.85, 1.1] })
  k.cyl(0.17, 0.17, 0.016, lead, 0, -0.04, 0, { parent: kotelok, seg: 18 })
  kotelok.visible = false

  let mode = ''
  let kot = false
  k.flagHooks.push((f: Flags) => {
    mode = f.ipp ?? ''
    kot = f.kotelok === '1'
    kotelok.visible = kot
    ipp.root.visible = mode !== 'optik' && mode !== 'wake'
    ippLie.root.visible = mode === 'wake'
    ippO.root.visible = mode === 'optik'
    hat.visible = mode !== 'optik'
    money.visible = mode === 'count'
    ipp.root.position.set(BENCH.x + 0.8, 0, BENCH.z + 0.2)
    if (mode === 'count') ipp.set({ sit: true, seat: 0.48, turn: 10, bow: 22, armL: [60, -10, 60, -30], armR: [62, 10, 66, -40], head: [0, 30, 0] })
    else ipp.set({ sit: true, seat: 0.48, turn: 10, bow: 26, armL: [130, -10, 140, -40], armR: [130, 10, 140, -40], head: [0, 32, 0] })
    const p = ipp.root.position
    views.ipp = mode === 'optik' ? views.optik : mode === 'wake' ? { at: [BENCH.x + 0.9, 0.85, BENCH.z + 0.2], w: 2.8, h: 1.8, pitch: 12 } : { at: [p.x, 1.15, p.z], w: 1.8, h: 1.6, pitch: 6 }
  })
  k.anim((t) => {
    // котелок давит: голова клонится
    if (kot) ipp.v.headX = 32 + Math.sin(t * 1.6) * 6
    dezh.v.armR1 = 10 + Math.sin(t * 2.3) * 6
    opt.v.armL0 = 70 + Math.sin(t * 1.1) * 4
  })
}

/** Табурет у прилавка оптика. */
function bentStool(k: Kit, x: number, z: number): void {
  const m = k.mat('#4a3424', { rough: 0.6 })
  k.cyl(0.2, 0.2, 0.04, m, x, 0.48, z, { seg: 14 })
  for (const a of [0, 120, 240]) {
    const r = (a * Math.PI) / 180
    k.cyl(0.02, 0.025, 0.48, m, x + Math.cos(r) * 0.14, 0, z + Math.sin(r) * 0.14, { seg: 5 })
  }
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  morning: {
    sky: ['#a8bcc8', '#dcdfd0', '#f2e8cc'],
    sun: { dir: [-0.3, 0.6, -0.74], color: '#fff2d8', power: 3.0 },
    hemi: { sky: '#eee6d2', ground: '#6a5a46', power: 1.3 },
    fog: { color: '#e6dcc6', density: 0.003 },
    exposure: 1.25,
    sat: 0.4,
    ink: '#20160e',
    paper: '#f2e2c0',
    vignette: 0.5,
  },
}

export const militsiya3d: Scene3D = {
  id: 'militsiya',
  title: 'Отделение милиции',
  fov: 30,
  shadow: { center: [0, 1, -2], size: 10 },
  cast: [IPP_NOPINCE_BARE, IPPOLIT_BALD_HAT, ZADERZHANNY, DEZHURNY, OPTIK],
  defaultTime: 'morning',
  times,
  build(k) {
    const M = mats(k)
    partA(k, M)
    partB(k, M)
    people(k, militsiya3d.views)
    point(k, [0, 2.6, 4], '#fff0dc', 2.6, 16, 1.1)
    point(k, [XB, 2.6, 4], '#fff0dc', 2.8, 14, 1.1)
    // косой столб света из окна
    k.plane(1.3, 3.8, k.glow('#fff4d8', 0.07), WIN.x + 0.4, 1.4, R.zb + 1.4, { rx: -58 })
    cameraRig(k, times, { refDist: 14, refZ: 1, shadowCenter: [0, 1, -2], follow: true, followZ: -2 })
  },
  views: {
    // камера — ниже потолка: срез перекрытия остаётся узкой тёмной полосой сверху
    wide: { at: [-0.9, 1.4, -2.4], w: 8.6, h: 7.7, pitch: 6 },
    ipp: { at: [BENCH.x + 0.9, 0.85, BENCH.z + 0.2], w: 2.8, h: 1.8, pitch: 12 },
    dengi: { at: [BENCH.x + 0.7, 0.95, BENCH.z + 0.6], w: 0.8, h: 0.62, yaw: -8, pitch: 30 },
    kotelok: { at: [BENCH.x + 0.8, 1.3, BENCH.z + 0.3], w: 1.4, h: 1.2, pitch: 8 },
    dezhurny: { at: [DESK.x, 1.2, DESK.z - 0.3], w: 2.4, h: 1.8, pitch: 10 },
    okno: { at: [WIN.x, 2.0, R.zb + 0.3], w: 2.4, h: 2.2, pitch: 2 },
    optik: { at: [XB + 0.4, 1.3, -1.4], w: 3.6, h: 2.6, pitch: 8 },
  },
  hotspots: {
    dengi: [BENCH.x + 0.75, 0.98, BENCH.z + 0.6],
  },
}
