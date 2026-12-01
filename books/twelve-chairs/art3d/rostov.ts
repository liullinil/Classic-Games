// Ростов — в объёме (глава XXVII «Замечательная допровская корзинка»): письмо отца Федора, «писанное в Ростове,
// в водогрейне «Млечный Путь», жене своей в уездный город N».
// «Погоды здесь жаркие. Пальто ношу на руке»; «Не нравится мне город Ростов»; «Любуясь тихим Доном, стоял я у моста
// и возмечтал о нашем будущем достатке. Тут поднялся ветер и унес в реку картузик брата твоего, булочника»;
// «Пришлось пойти на новый расход: купить английский кепи за 2 р. 50 к.».
//
// Участки по X; зритель смотрит из +Z в −Z; тени идут за видом (shadowFollow).
//  A. Водогрейня «Млечный Путь» (x ≈ 0), в разрезе: медный куб-кипятильник на кирпичной печи с краном и паром,
//     стойка с чайниками, по стене — расписной «Млечный Путь» (звёзды полосой по синему своду) и вывеска «КИПЯТОК —
//     ЧАЙ»; столики под клеёнкой, лавки; окно на жаркую ростовскую улицу. За столиком — отец Федор в синей
//     косоворотке и новом «английском кепи»: лист письма, чернильница, чайник, стакан; пальто — перекинуто через руку.
//  B. Дон (x ≈ 50): набережная, железный мост на быках, тихая вода; отец Федор у перил — ветер срывает картузик
//     и уносит в реку (# fx: veter).
//  C. Видения письма (время dream, x ≈ 110…): «Новоросцемент» и «личный стол»; Баку — вышки «Азнефти» у моря;
//     номер гостиницы за 2 р. 25 к. с бельём на верёвке; дом в уездном городе N — матушка с диагоналевым студенческим
//     мундиром, ряса на гвозде, столовник Евстигнеев; свечной заводик в Самаре.
//
// Время: day (водогрейня), river (Дон), dream (видения).
// Флаги: frame = letter | palto | okno | kepi — кадр говорящего отца Федора в водогрейне;
//        vision = novoros | lichny | baku | mundir | nomer | zavod | home | belye;  fy = bridge | wind — у моста.
// Эффекты: veter — ветер уносит картузик в Дон.
// Виды: wide, vodogreynya, write, letter, palto, okno, kepi; don, kartuz; novoros, lichny, baku, mundir, nomer, zavod,
//   home, belye. Говорящий fyodor — вид пересчитывается по флагам. Предмет: letter.
// (Разработка: ?hotdbg — красные бусины на местах меток.)

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Arm } from '../../../src/stage3d/doll'
import { roof, type Flags, type Kit, type V3 } from '../../../src/stage3d/kit'
import { canvasTex, planks, plaster, stains } from '../../../src/stage3d/textures'
import { FYODOR_KEPI, MATUSHKA } from './cast'
import { SCHETOVOD } from './cast/ch19'
import { EVSTIGNEEV, FYODOR_SHIRT_CAP } from './cast/ch20'
import { GRAZHDANE } from './cast/ch27'
import { plumbAt, STAND } from './parts/acts'
import { hole, rep, room, sash, tm, wallX, wallZ } from './parts/cutaway'
import { rod } from './parts/shapes'
import { roundTree, poplar } from './parts/summer'
import { board, cameraRig, cobbleTex, SERIF, stoneHouse } from './parts/town'

const INK = '#1c1915'
const RED = '#c8321f'

// ───────────── A. водогрейня ─────────────

const H = 3.2
const T = 0.4
const X0 = -5.2
const X1 = 5.2
const ZB = -3.3
const ZF = 1.2
const WIN = { x: 2.6, w: 1.4, y0: 0.95, h: 1.75 }
/** Столик отца Федора. */
const TBL = { x: 1.0, z: -0.9, y: 0.74 }
/** Куб-кипятильник. */
const KUB = { x: -3.4, z: -2.2 }

// ───────────── B. Дон ─────────────

const DX = 50
const BANK_Z = -1.2

// ───────────── C. студии видений ─────────────

const VX = 110
const VSTEP = 16
const VIS = ['novoros', 'baku', 'nomer', 'home', 'zavod'] as const
const vAt = (id: (typeof VIS)[number]): number => VX + VIS.indexOf(id) * VSTEP

function point(k: Kit, p: V3, color: string, power: number, dist: number, decay = 1.3): THREE.PointLight {
  const l = new THREE.PointLight(new THREE.Color(color), power, dist, decay)
  l.position.set(...p)
  k.root.add(l)
  return l
}

function fit(ctx: CanvasRenderingContext2D, text: string, cx: number, cy: number, size: number, maxW: number, o: { color?: string; font?: string; weight?: number; italic?: boolean; align?: CanvasTextAlign } = {}): void {
  ctx.save()
  ctx.font = `${o.italic ? 'italic ' : ''}${o.weight ?? 700} ${size}px ${o.font ?? SERIF}`
  ctx.textAlign = o.align ?? 'center'
  ctx.textBaseline = 'middle'
  const tw = ctx.measureText(text).width
  ctx.translate(cx, cy)
  ctx.scale(Math.min(1, maxW / Math.max(1, tw)), 1)
  ctx.fillStyle = o.color ?? INK
  ctx.fillText(text, 0, 0)
  ctx.restore()
}

// ───────────── фактуры ─────────────

/** Лист письма: «Милая моя Катя!..» — косым почерком, с кляксой. */
function letterTex(): THREE.CanvasTexture {
  return canvasTex('rst-letter', 512, 680, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#efe6cc'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = 'rgba(120,140,170,0.35)'
    ctx.lineWidth = 1
    for (let y = 70; y < h - 20; y += 34) {
      ctx.beginPath()
      ctx.moveTo(24, y)
      ctx.lineTo(w - 24, y)
      ctx.stroke()
    }
    const lines = [
      'Милая моя Катя!',
      'Новое огорчение постигло меня,',
      'но об этом после. Деньги получил',
      'вполне своевременно, за что тебя',
      'сердечно благодарю. По приезде',
      'в Ростов сейчас же побежал',
      'по адресу. «Новоросцемент» —',
      'весьма большое учреждение…',
      '…Переманили его в Баку,',
      'на службу в Азнефть…',
      'Конца ждать недолго.',
      '',
      '',
      '',
      'Твой вечно муж Федя.',
    ]
    lines.forEach((t, i) => {
      if (!t) return
      fit(ctx, t, i === 0 ? w / 2 : i === 14 ? w - 40 : 40, 62 + i * 38, i === 0 ? 32 : 25, w - 70, { italic: true, weight: 400, color: '#2a2440', align: i === 0 ? 'center' : i === 14 ? 'right' : 'left' })
    })
    ctx.strokeStyle = 'rgba(42,36,64,0.7)'
    ctx.lineWidth = 1.6
    for (let i = 11; i < 14; i++) {
      ctx.beginPath()
      let x = 40
      const y = 60 + i * 38
      ctx.moveTo(x, y)
      while (x < w - 60) {
        x += 6 + rnd() * 6
        ctx.lineTo(x, y + (rnd() - 0.5) * 8)
      }
      ctx.stroke()
    }
    ctx.fillStyle = 'rgba(30,26,60,0.85)'
    ctx.beginPath()
    ctx.ellipse(w * 0.3, h * 0.82, 9, 6, 0.4, 0, Math.PI * 2)
    ctx.fill()
    stains(ctx, w, h, rnd, 4, 0.08, 0.3)
  })
}

/** Роспись по стене водогрейни: «Млечный Путь» — полоса звёзд по синему своду, вывеска «КИПЯТОК — ЧАЙ». */
function milkyTex(): THREE.CanvasTexture {
  return canvasTex('rst-milky', 1024, 384, (ctx, w, h, rnd) => {
    const g = ctx.createLinearGradient(0, 0, 0, h)
    g.addColorStop(0, '#1e2a4a')
    g.addColorStop(1, '#3a4a6a')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    // полоса Млечного Пути
    for (let i = 0; i < 900; i++) {
      const t = rnd()
      const x = t * w
      const y = h * 0.62 - Math.sin(t * Math.PI) * h * 0.38 + (rnd() - 0.5) * 70 * (0.5 + rnd())
      ctx.fillStyle = `rgba(250,240,210,${0.25 + rnd() * 0.6})`
      ctx.fillRect(x, y, 1.6 + rnd() * 1.6, 1.6 + rnd() * 1.6)
    }
    for (let i = 0; i < 40; i++) {
      const x = rnd() * w
      const y = rnd() * h * 0.6
      ctx.fillStyle = '#f2e2a8'
      ctx.beginPath()
      for (let j = 0; j < 10; j++) {
        const a = (j / 10) * Math.PI * 2 - Math.PI / 2
        const r = j % 2 ? 3 : 8
        ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r)
      }
      ctx.fill()
    }
    fit(ctx, 'ВОДОГРЕЙНЯ «МЛЕЧНЫЙ ПУТЬ»', w / 2, h * 0.84, 56, w - 80, { color: '#f2e2a8' })
    stains(ctx, w, h, rnd, 6, 0.12, 0.3)
  })
}

/** Вывеска над стойкой: «КИПЯТОК · ЧАЙ · СОДОВАЯ». */
function kipTex(): THREE.CanvasTexture {
  return canvasTex('rst-kip', 768, 160, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#e8dcc0'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = RED
    ctx.lineWidth = 6
    ctx.strokeRect(8, 8, w - 16, h - 16)
    fit(ctx, 'КИПЯТОК · ЧАЙ · СОДОВАЯ', w / 2, h * 0.42, 58, w - 60, { color: RED })
    fit(ctx, 'чайник кипятку — 3 коп.', w / 2, h * 0.76, 30, w - 60, { italic: true, weight: 500 })
    stains(ctx, w, h, rnd, 5, 0.15, 0.3)
  })
}

/** Жаркая ростовская улица за окном. */
function streetTex(): THREE.CanvasTexture {
  return canvasTex('rst-street', 512, 384, (ctx, w, h, rnd) => {
    const g = ctx.createLinearGradient(0, 0, 0, h)
    g.addColorStop(0, '#d8d4c4')
    g.addColorStop(1, '#f2e6c4')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#c4b494'
    ctx.fillRect(0, h * 0.25, w * 0.45, h * 0.6)
    ctx.fillStyle = '#b4a484'
    ctx.fillRect(w * 0.55, h * 0.15, w * 0.45, h * 0.7)
    ctx.fillStyle = '#5a4a3a'
    for (let i = 0; i < 6; i++) ctx.fillRect(20 + i * 34, h * 0.35, 18, 30)
    for (let i = 0; i < 6; i++) ctx.fillRect(w * 0.58 + i * 34, h * 0.3, 18, 34)
    ctx.fillStyle = '#8a7a62'
    ctx.fillRect(0, h * 0.85, w, h)
    for (let i = 0; i < 4; i++) {
      ctx.fillStyle = 'rgba(40,30,20,0.6)'
      ctx.fillRect(60 + i * 110 + rnd() * 30, h * 0.72, 10, 40)
      ctx.beginPath()
      ctx.arc(65 + i * 110, h * 0.7, 7, 0, Math.PI * 2)
      ctx.fill()
    }
  })
}

/** Расписной задник видения (1024×768). */
function back(k: Kit, key: string, draw: (ctx: CanvasRenderingContext2D, w: number, h: number, rnd: () => number) => void): THREE.Material {
  return tm(k, canvasTex('rst-back-' + key, 1024, 768, draw), { rough: 1 })
}

function sky(ctx: CanvasRenderingContext2D, w: number, h: number, top: string, bot: string, hz = 0.62): void {
  const g = ctx.createLinearGradient(0, 0, 0, h * hz)
  g.addColorStop(0, top)
  g.addColorStop(1, bot)
  ctx.fillStyle = g
  ctx.fillRect(0, 0, w, h)
}

// ───────────── A. водогрейня ─────────────

interface Vodo {
  steam: THREE.Sprite[]
}

function vodogreynya(k: Kit): Vodo {
  const g = k.group()
  const wallM = tm(k, rep(plaster('#d8ccb0', { worn: 0.7, key: 'rst-wall' }), 1 / 2.4), { rough: 0.95 })
  const floor = tm(k, rep(planks('#7a5a3a', { dir: 'h', n: 9, worn: 0.9, key: 'rst-floor' }), 1 / 2.4), { rough: 0.85 })
  const core = k.mat('#a8987e', { rough: 1 })
  const sec = k.mat('#2e2620', { rough: 1 })
  const backH = [hole(WIN.x - WIN.w / 2, WIN.y0, WIN.w, WIN.h)]
  room(k, { x0: X0, x1: X1, y0: 0, y1: H, zb: ZB, zf: ZF, wall: wallM, floor, ceil: k.mat('#e4dcc8', { rough: 1 }), back: backH, dado: { h: 1.0, m: k.mat('#5a6a7a', { rough: 0.7 }) }, base: k.mat('#3a2a1c', { rough: 0.7 }) }, g)
  wallX(k, X0 - T, X1 + T, ZB, T, 0, H + 0.3, core, backH, g)
  wallZ(k, X0 - T, T, ZB - T, ZF, 0, H + 0.3, core, [], g)
  wallZ(k, X1, T, ZB - T, ZF, 0, H + 0.3, core, [], g)
  // этаж сверху (номера гостиницы) и подвал — для узкого экрана
  const up = tm(k, rep(plaster('#b4a68a', { worn: 0.9, key: 'rst-up' }), 1 / 3), { rough: 1 })
  k.box(X1 - X0 + 2 * T, 0.3, ZF - ZB + T, sec, 0, H + 0.004, (ZB + ZF) / 2 - T / 2, { parent: g })
  // второй этаж — коридор номеров гостиницы: двери с номерами (в разрезе, без людей)
  {
    const Y2 = H + 0.3
    const H2 = 2.9
    room(k, { x0: X0, x1: X1, y0: Y2, y1: Y2 + H2, zb: ZB, zf: ZF, wall: up, floor, ceil: k.mat('#d8ceb8', { rough: 1 }), dado: { h: 1.0, m: k.mat('#7a5a3e', { rough: 0.7 }) } }, g)
    wallX(k, X0 - T, X1 + T, ZB, T, Y2, Y2 + H2 + 0.3, core, [], g)
    wallZ(k, X0 - T, T, ZB - T, ZF, Y2, Y2 + H2 + 0.3, core, [], g)
    wallZ(k, X1, T, ZB - T, ZF, Y2, Y2 + H2 + 0.3, core, [], g)
    const dm = k.mat('#5a3e2a', { rough: 0.7 })
    ;[-3.6, -1.2, 1.2, 3.6].forEach((x, i) => {
      k.box(0.9, 2.05, 0.06, dm, x, Y2, ZB + 0.05, { parent: g })
      board(k, canvasTex('rst-num' + i, 128, 96, (ctx, w, h) => {
        ctx.fillStyle = '#ece4cc'
        ctx.fillRect(0, 0, w, h)
        fit(ctx, String(5 + i), w / 2, h / 2 + 2, 60, w - 20)
      }), 0.2, 0.15, x, Y2 + 1.75, ZB + 0.09, { parent: g, frame: '#2a1e16' })
    })
    k.box(X1 - X0 + 2 * T, 0.3, ZF - ZB + T, sec, 0, Y2 + H2 + 0.004, (ZB + ZF) / 2 - T / 2, { parent: g })
    k.box(X1 - X0 + 2 * T, 2.4, ZF - ZB + T, k.mat('#3a322a', { rough: 1 }), 0, Y2 + H2 + 0.3, (ZB + ZF) / 2 - T / 2, { parent: g })
    for (const [a, b] of [
      [X0 - T, X0],
      [X1, X1 + T],
    ] as const)
      k.box(b - a + 0.01, H2 + 0.3, 0.02, sec, (a + b) / 2, Y2, ZF + 0.012, { parent: g, cast: false })
  }
  k.box(X1 - X0 + 2 * T, 3.6, ZF - ZB + T, tm(k, rep(plaster('#6e665a', { worn: 1, key: 'rst-cellar' }), 1 / 3), { rough: 1 }), 0, -3.604, (ZB + ZF) / 2 - T / 2, { parent: g })
  for (const [a, b] of [
    [X0 - T, X0],
    [X1, X1 + T],
  ] as const)
    k.box(b - a + 0.01, H + 0.3, 0.02, sec, (a + b) / 2, 0, ZF + 0.012, { parent: g, cast: false })
  k.box(X1 - X0 + 2 * T, 0.3, 0.02, sec, 0, H, ZF + 0.012, { parent: g, cast: false })
  // окно на улицу
  sash(k, WIN.x, WIN.y0, WIN.w, WIN.h, ZB, T, k.mat('#e8e0cc', { rough: 0.7 }), k.mat('#c8d8dc', { rough: 0.06, metal: 0.2, transparent: true, opacity: 0.2 }), g, { cols: 2, rows: 3 })
  k.plane(WIN.w + 1.2, WIN.h + 1.0, k.mat('#ffffff', { map: streetTex(), rough: 1 }), WIN.x, WIN.y0 + WIN.h / 2, ZB - T - 0.6, { parent: g })
  // «Млечный Путь» во всю левую часть задней стены и вывеска над стойкой
  k.plane(4.6, 1.72, k.mat('#ffffff', { map: milkyTex(), rough: 0.9 }), -2.2, 2.25, ZB + 0.035, { parent: g })
  board(k, kipTex(), 2.3, 0.48, -0.2, 1.55, ZB + 0.08, { parent: g, frame: '#3a2a1c' })
  // куб-кипятильник на кирпичной печи: медный, с краном
  const brick = k.mat('#8a4630', { rough: 0.95 })
  k.box(1.3, 0.75, 1.0, brick, KUB.x, 0, KUB.z, { parent: g })
  k.box(0.32, 0.26, 0.02, k.mat('#1e1612', { rough: 0.9 }), KUB.x, 0.18, KUB.z + 0.51, { parent: g, cast: false })
  const copper = k.mat('#b8703a', { rough: 0.32, metal: 0.8 })
  k.cyl(0.46, 0.5, 1.15, copper, KUB.x, 0.75, KUB.z, { parent: g, seg: 20 })
  k.lathe(
    [
      [0.46, 0],
      [0.38, 0.14],
      [0.14, 0.24],
      [0.12, 0.3],
    ],
    copper,
    KUB.x,
    1.9,
    KUB.z,
    { parent: g },
  )
  k.cyl(0.08, 0.08, 1.2, k.mat('#3a3632', { rough: 0.6, metal: 0.4 }), KUB.x + 0.1, 2.0, KUB.z - 0.1, { parent: g, seg: 10 })
  k.box(0.06, 0.06, 0.22, k.mat('#c9a24a', { rough: 0.3, metal: 0.85 }), KUB.x + 0.1, 1.05, KUB.z + 0.5, { parent: g })
  for (const y of [0.95, 1.4, 1.8]) k.cyl(0.505, 0.505, 0.03, k.mat('#8a5028', { rough: 0.4, metal: 0.7 }), KUB.x, y, KUB.z, { parent: g, seg: 20, cast: false })
  // стойка с чайниками
  const wood = k.mat('#5a3e28', { rough: 0.7 })
  k.box(2.2, 0.95, 0.55, wood, -0.6, 0, ZB + 0.6, { parent: g })
  k.box(2.26, 0.04, 0.6, k.mat('#7a5a3a', { rough: 0.5 }), -0.6, 0.95, ZB + 0.6, { parent: g })
  const pot = k.mat('#e8e2d4', { rough: 0.3 })
  for (let i = 0; i < 5; i++)
    k.lathe(
      [
        [0.001, 0],
        [0.08, 0],
        [0.09, 0.07],
        [0.06, 0.13],
        [0.03, 0.15],
      ],
      i % 2 ? pot : k.mat('#5a7aa0', { rough: 0.35 }),
      -1.4 + i * 0.4,
      0.99,
      ZB + 0.6,
      { parent: g },
    )
  // столики под клеёнкой и лавки
  const oil = k.mat('#c8d0c0', { rough: 0.5 })
  for (const [x, z] of [
    [TBL.x, TBL.z],
    [-1.4, -0.4],
    [3.6, -1.6],
  ] as const) {
    k.box(1.1, 0.04, 0.7, oil, x, TBL.y - 0.04, z, { parent: g })
    for (const [dx, dz] of [
      [-0.48, -0.28],
      [0.48, -0.28],
      [-0.48, 0.28],
      [0.48, 0.28],
    ] as const)
      k.box(0.05, TBL.y - 0.04, 0.05, wood, x + dx, 0, z + dz, { parent: g })
    k.box(1.2, 0.05, 0.3, wood, x, 0.44, z - 0.62, { parent: g })
    for (const dx of [-0.5, 0.5]) k.box(0.05, 0.44, 0.25, wood, x + dx, 0, z - 0.62, { parent: g })
  }
  // на столике отца Федора: лист письма, чернильница с пером, чайник, стакан чаю
  k.plane(0.21, 0.28, k.mat('#ffffff', { map: letterTex(), rough: 0.95 }), TBL.x + 0.05, TBL.y + 0.003, TBL.z + 0.08, { parent: g, rx: -90, rz: 8 })
  k.cyl(0.03, 0.035, 0.05, k.mat('#2a2a3a', { rough: 0.2 }), TBL.x + 0.32, TBL.y, TBL.z - 0.1, { parent: g, seg: 10 })
  rod(k, [TBL.x + 0.32, TBL.y + 0.05, TBL.z - 0.1], [TBL.x + 0.36, TBL.y + 0.2, TBL.z - 0.14], 0.004, k.mat('#4a3a2a', { rough: 0.6 }), g, 4)
  k.lathe(
    [
      [0.001, 0],
      [0.08, 0],
      [0.09, 0.07],
      [0.06, 0.13],
      [0.03, 0.15],
    ],
    k.mat('#5a7aa0', { rough: 0.35 }),
    TBL.x - 0.35,
    TBL.y,
    TBL.z - 0.12,
    { parent: g },
  )
  k.cyl(0.032, 0.03, 0.1, k.mat('#c8d4d0', { rough: 0.05, transparent: true, opacity: 0.45 }), TBL.x - 0.15, TBL.y, TBL.z + 0.05, { parent: g, seg: 10, cast: false })
  k.cyl(0.029, 0.027, 0.085, k.mat('#7a3a14', { rough: 0.2 }), TBL.x - 0.15, TBL.y + 0.002, TBL.z + 0.05, { parent: g, seg: 10, cast: false })
  k.bake(g)
  // пар над кубом
  const steam = Array.from({ length: 4 }, () => k.puff('#f4efe6', 0.3, KUB.x, 2.4, KUB.z, 0.3))
  return { steam }
}

// ───────────── B. Дон ─────────────

interface Don {
  water: THREE.Mesh
}

function don(k: Kit): Don {
  const g = k.group()
  // вода — от набережной до горизонта; набережная с булыжником и парапетом
  const waterM = new THREE.MeshStandardMaterial({ color: '#6a7a7a', roughness: 0.25, metalness: 0.3 })
  const water = k.plane(140, 80, waterM, DX, -0.6, BANK_Z - 40, { rx: -90, receive: true })
  k.box(80, 0.6, 6, k.texN(cobbleTex(), 40, 3, { rough: 0.85 }), DX, -0.6, BANK_Z + 3.0, { parent: g })
  k.box(80, 0.9, 0.4, k.mat('#a89c84', { rough: 0.95 }), DX, -0.6, BANK_Z + 0.2, { parent: g })
  for (let i = 0; i < 40; i++) k.box(0.18, 0.75, 0.18, k.mat('#9a8e78', { rough: 0.95 }), DX - 38 + i * 2, 0.3, BANK_Z + 0.2, { parent: g })
  k.box(80, 0.08, 0.14, k.mat('#2a2622', { rough: 0.5, metal: 0.5 }), DX, 1.0, BANK_Z + 0.2, { parent: g })
  // железный мост на каменных быках — уходит через реку вправо и вдаль
  const stone = k.mat('#8a8070', { rough: 0.95 })
  const iron = k.mat('#3a3a38', { rough: 0.55, metal: 0.5 })
  const bx = DX + 9.0
  for (let i = 0; i < 5; i++) {
    const z = BANK_Z - 3 - i * 14
    k.box(2.0, 4.0, 2.6, stone, bx, -1.0, z - 4, { parent: g })
  }
  const deckL = 62
  k.box(5.0, 0.4, deckL, k.mat('#5a5048', { rough: 0.9 }), bx, 2.9, BANK_Z - 4 - deckL / 2, { parent: g })
  for (const s of [-1, 1]) {
    const x = bx + s * 2.4
    for (let i = 0; i <= 30; i++) {
      const z = BANK_Z - i * 2
      rod(k, [x, 3.3, z - 4], [x, 4.6, z - 4], 0.06, iron, g, 5)
      if (i < 30) {
        rod(k, [x, 3.3, z - 4], [x, 4.6, z - 6], 0.04, iron, g, 4)
        rod(k, [x, 4.6, z - 4], [x, 3.3, z - 6], 0.04, iron, g, 4)
      }
    }
    k.box(0.14, 0.14, deckL, iron, x, 4.6, BANK_Z - 4 - deckL / 2, { parent: g })
    k.box(0.14, 0.14, deckL, iron, x, 3.3, BANK_Z - 4 - deckL / 2, { parent: g })
  }
  // съезд к мосту с набережной
  // тот берег — низкий, с тополями; на этом — дома и тополя
  k.box(140, 0.6, 20, k.mat('#8a8a5a', { rough: 1 }), DX, -0.6, BANK_Z - 72, { parent: g })
  for (let i = 0; i < 8; i++) poplar(k, DX - 30 + i * 9, BANK_Z - 66, 9 + (i % 3), { seed: i + 3 })
  stoneHouse(k, { x0: DX - 16, w: 10, z: BANK_Z + 7.5, floors: 2, color: '#d0c0a0', wins: [0.8, 3.4, 6.0, 8.0], key: 'rst-h1' })
  roundTree(k, DX - 9, BANK_Z + 5.2, 5.6, { seed: 2 })
  k.bake(g)
  return { water }
}

// ───────────── C. видения ─────────────

const STUDIO = { w: 9, d: 6, h: 6.5 }

function studio(k: Kit, x: number, floorColor: string, backM: THREE.Material): THREE.Group {
  const g = k.group(x, 0, 0)
  k.box(STUDIO.w, 0.12, STUDIO.d, k.mat(floorColor, { rough: 1 }), 0, -0.12, -STUDIO.d / 2 + 1, { parent: g })
  k.box(STUDIO.w, STUDIO.h, 0.12, backM, 0, -0.12, -STUDIO.d + 1, { parent: g })
  return g
}

function visions(k: Kit): void {
  // «Новоросцемент» — «весьма большое учреждение»; «личный стол»
  {
    const x = vAt('novoros')
    const g = studio(
      k,
      x,
      '#8a8270',
      back(k, 'novoros', (ctx, w, h) => {
        sky(ctx, w, h, '#b8c8d4', '#efe6cc')
        ctx.fillStyle = '#d8ccb0'
        ctx.fillRect(w * 0.05, h * 0.18, w * 0.9, h * 0.7)
        ctx.fillStyle = '#4a4a50'
        for (let r = 0; r < 3; r++) for (let c = 0; c < 9; c++) ctx.fillRect(w * 0.1 + c * w * 0.09, h * 0.3 + r * h * 0.17, w * 0.05, h * 0.1)
        ctx.fillStyle = '#2a2420'
        ctx.fillRect(w * 0.2, h * 0.19, w * 0.6, h * 0.08)
        fit(ctx, '«НОВОРОСЦЕМЕНТ»', w / 2, h * 0.23, 52, w * 0.56, { color: '#ece2c4' })
      }),
    )
    // окошко «Личный стол» — справа, перед задником
    const wdw = k.group(2.2, 0, -2.4, { parent: g })
    k.box(2.2, 2.6, 0.2, k.mat('#c4b494', { rough: 0.9 }), 0, 0, 0, { parent: wdw })
    k.box(0.9, 0.7, 0.24, k.mat('#2a2620', { rough: 1 }), 0, 1.1, 0.0, { parent: wdw })
    board(k, canvasTex('rst-lichny', 512, 128, (ctx, w, h) => {
      ctx.fillStyle = '#ece4cc'
      ctx.fillRect(0, 0, w, h)
      fit(ctx, 'ЛИЧНЫЙ СТОЛ', w / 2, h / 2 + 2, 70, w - 40)
    }), 1.2, 0.3, 0, 2.15, 0.13, { parent: wdw, frame: '#2a1e16' })
    k.box(1.2, 0.05, 0.35, k.mat('#6a4a2e', { rough: 0.7 }), 0, 1.06, 0.25, { parent: wdw })
  }
  // Баку: вышки «Азнефти» у моря
  {
    const x = vAt('baku')
    const g = studio(
      k,
      x,
      '#6a5a48',
      back(k, 'baku', (ctx, w, h, rnd) => {
        sky(ctx, w, h, '#c8b48a', '#f2dcb0', 0.6)
        ctx.fillStyle = '#5a7a8a'
        ctx.fillRect(0, h * 0.55, w, h * 0.1)
        ctx.fillStyle = '#3a2e26'
        for (let i = 0; i < 14; i++) {
          const bx = rnd() * w
          const bh = h * (0.18 + rnd() * 0.16)
          ctx.beginPath()
          ctx.moveTo(bx - 18, h * 0.62)
          ctx.lineTo(bx, h * 0.62 - bh)
          ctx.lineTo(bx + 18, h * 0.62)
          ctx.closePath()
          ctx.fill()
        }
        ctx.fillStyle = 'rgba(40,30,24,0.35)'
        for (let i = 0; i < 6; i++) {
          ctx.beginPath()
          ctx.ellipse(rnd() * w, h * 0.2 + rnd() * 0.15 * h, 80, 26, 0, 0, Math.PI * 2)
          ctx.fill()
        }
        ctx.fillStyle = '#6a5a48'
        ctx.fillRect(0, h * 0.62, w, h)
      }),
    )
    const tim = k.mat('#4a3a2c', { rough: 0.9 })
    for (const [dx, dz, hh] of [
      [-2.2, -2.4, 5.4],
      [1.4, -3.0, 4.6],
      [3.6, -2.0, 3.6],
    ] as const) {
      const d = k.group(dx, 0, dz, { parent: g })
      const b = 0.9
      for (const [sx, sz] of [
        [-1, -1],
        [1, -1],
        [-1, 1],
        [1, 1],
      ] as const)
        rod(k, [sx * b, 0, sz * b], [sx * 0.12, hh, sz * 0.12], 0.05, tim, d, 5)
      for (let i = 1; i < 5; i++) {
        const y = (hh / 5) * i
        const r = b * (1 - y / hh) + 0.12 * (y / hh)
        for (const [ax, az, bx2, bz] of [
          [-r, -r, r, -r],
          [r, -r, r, r],
          [r, r, -r, r],
          [-r, r, -r, -r],
        ] as const)
          rod(k, [ax, y, az], [bx2, y, bz], 0.03, tim, d, 4)
      }
    }
    board(k, canvasTex('rst-azneft', 512, 160, (ctx, w, h) => {
      ctx.fillStyle = '#2a2420'
      ctx.fillRect(0, 0, w, h)
      fit(ctx, 'АЗНЕФТЬ', w / 2, h / 2 + 4, 96, w - 40, { color: '#ece2c4' })
    }), 2.2, 0.68, -0.4, 1.6, -0.6, { parent: g, frame: '#141210' })
    rod(k, [-1.3, 0, -0.6], [-1.3, 1.3, -0.6], 0.05, tim, g, 5)
    rod(k, [0.5, 0, -0.6], [0.5, 1.3, -0.6], 0.05, tim, g, 5)
  }
  // номер гостиницы за 2 р. 25 к.: кровать, умывальник, бельё на верёвке
  {
    const x = vAt('nomer')
    const g = studio(
      k,
      x,
      '#7a5a3a',
      back(k, 'nomer', (ctx, w, h, rnd) => {
        ctx.fillStyle = '#b8a880'
        ctx.fillRect(0, 0, w, h)
        for (let xx = 0; xx < w; xx += 48) {
          ctx.fillStyle = 'rgba(90,70,50,0.18)'
          ctx.fillRect(xx, 0, 16, h)
        }
        ctx.fillStyle = '#8a9aa8'
        ctx.fillRect(w * 0.62, h * 0.2, w * 0.18, h * 0.3)
        ctx.strokeStyle = '#efe6d0'
        ctx.lineWidth = 8
        ctx.strokeRect(w * 0.62, h * 0.2, w * 0.18, h * 0.3)
        ctx.fillStyle = '#ece4cc'
        ctx.fillRect(w * 0.15, h * 0.18, w * 0.2, h * 0.14)
        fit(ctx, 'НОМЕР № 7', w * 0.25, h * 0.22, 30, w * 0.18)
        fit(ctx, '2 р. 25 к. в сутки', w * 0.25, h * 0.28, 26, w * 0.18, { color: RED })
        stains(ctx, w, h, rnd, 10, 0.2, 0.3)
      }),
    )
    const iron = k.mat('#2e2c2a', { rough: 0.5, metal: 0.5 })
    k.box(1.0, 0.45, 2.0, k.mat('#3a3632', { rough: 0.6, metal: 0.3 }), -2.6, 0, -2.6, { parent: g })
    k.box(0.96, 0.14, 1.96, k.mat('#e8e0cc', { rough: 1 }), -2.6, 0.45, -2.6, { parent: g })
    k.box(0.6, 0.85, 0.4, k.mat('#5a4030', { rough: 0.8 }), 0.2, 0, -4.6, { parent: g })
    k.cyl(0.2, 0.15, 0.12, k.mat('#e8e4dc', { rough: 0.3 }), 0.2, 0.85, -4.55, { parent: g, seg: 14 })
    // верёвка через номер, на ней — рубаха и кальсоны
    rod(k, [-3.8, 2.3, -3.0], [3.8, 2.2, -3.0], 0.01, iron, g, 4)
    const lin = k.mat('#f2ece0', { rough: 1 })
    // рубаха с рукавами и кальсоны — сушатся на верёвке
    k.extrude([[-0.36, 0], [0.36, 0], [0.36, -0.22], [0.2, -0.22], [0.22, -0.8], [-0.22, -0.8], [-0.2, -0.22], [-0.36, -0.22]], 0.02, lin, -1.2, 2.28, -2.99, { parent: g })
    k.extrude([[-0.2, 0], [0.2, 0], [0.2, -1.0], [0.04, -1.0], [0.0, -0.36], [-0.04, -1.0], [-0.2, -1.0]], 0.02, lin, 0.3, 2.25, -2.99, { parent: g })
    k.extrude([[-0.16, 0], [0.16, 0], [0.18, -0.42], [-0.18, -0.42]], 0.02, lin, 1.5, 2.23, -2.99, { parent: g })
  }
  // дом в уездном городе N: матушка с мундиром, ряса на гвозде, Евстигнеев за столом
  {
    const x = vAt('home')
    const g = studio(
      k,
      x,
      '#6a4a30',
      back(k, 'home', (ctx, w, h, rnd) => {
        ctx.fillStyle = '#c8b890'
        ctx.fillRect(0, 0, w, h)
        for (let xx = 0; xx < w; xx += 64) {
          ctx.fillStyle = 'rgba(120,80,60,0.25)'
          for (let yy = 20; yy < h; yy += 64) {
            ctx.beginPath()
            ctx.arc(xx + 32, yy, 6, 0, Math.PI * 2)
            ctx.fill()
          }
        }
        ctx.fillStyle = '#d8a83a'
        ctx.fillRect(w * 0.08, h * 0.1, w * 0.08, h * 0.12)
        ctx.fillStyle = '#7a3a2a'
        ctx.fillRect(w * 0.1, h * 0.12, w * 0.04, h * 0.08)
        stains(ctx, w, h, rnd, 10, 0.2, 0.3)
      }),
    )
    const wood = k.mat('#5a3e28', { rough: 0.7 })
    k.box(1.6, 0.05, 0.9, k.mat('#e8e0cc', { rough: 1 }), 1.8, 0.74, -2.4, { parent: g })
    for (const [dx, dz] of [
      [-0.7, -0.38],
      [0.7, -0.38],
      [-0.7, 0.38],
      [0.7, 0.38],
    ] as const)
      k.box(0.05, 0.74, 0.05, wood, 1.8 + dx, 0, -2.4 + dz, { parent: g })
    k.cyl(0.14, 0.12, 0.1, k.mat('#c8b080', { rough: 0.5 }), 1.8, 0.79, -2.4, { parent: g, seg: 14 })
    // ряса на гвозде
    k.extrude([[-0.3, 0], [0.3, 0], [0.18, 1.3], [-0.18, 1.3]], 0.04, k.mat('#2a2420', { rough: 0.9 }), -2.3, 0.6, -4.8, { parent: g })
  }
  // свечной заводик в Самаре — на Волге
  {
    const x = vAt('zavod')
    const g = studio(
      k,
      x,
      '#7a7a5a',
      back(k, 'zavod', (ctx, w, h) => {
        sky(ctx, w, h, '#a8c0d0', '#efe6cc', 0.6)
        ctx.fillStyle = '#6a8a9a'
        ctx.fillRect(0, h * 0.55, w, h * 0.08)
        ctx.fillStyle = '#7a7a5a'
        ctx.fillRect(0, h * 0.63, w, h)
      }),
    )
    const brick = k.mat('#9a5a40', { rough: 0.95 })
    k.box(4.0, 2.6, 2.6, brick, 0, 0, -3.4, { parent: g })
    roof(k, 4.0, 2.6, 1.0, k.mat('#5a5a52', { rough: 0.7 }), -2.0, 2.6, -2.1, { parent: g, over: 0.3 })
    k.cyl(0.3, 0.38, 5.0, brick, 1.6, 0, -4.4, { parent: g, seg: 12 })
    board(k, canvasTex('rst-zavod', 512, 128, (ctx, w, h) => {
      ctx.fillStyle = '#ece4cc'
      ctx.fillRect(0, 0, w, h)
      fit(ctx, 'СВЕЧНОЙ ЗАВОД', w / 2, h / 2 + 2, 62, w - 40, { color: RED })
    }), 2.4, 0.6, 0, 2.1, -2.06, { parent: g, frame: '#2a1e16' })
  }
}

// ───────────── люди ─────────────

const WRITE: Arm = [50, -6, 76, -36]
const COAT: Arm = [44, -10, 96, -60]

function people(k: Kit, V: Record<string, View3D>): void {
  // A. отец Федор пишет — в «английском кепи»
  const fy = doll(k, FYODOR_KEPI, TBL.x, TBL.z - 0.62, { sit: true, seat: 0.46, turn: 0, bow: 14, armR: WRITE, armL: [40, -10, 50, -20], head: [0, 22, 0] })
  k.talker('fyodor', fy)
  // пальто — перекинуто через левую руку
  const coatM = k.mat('#4b4036', { rough: 0.95 })
  const coat = k.group(0, -0.04, 0.04, { parent: fy.armL.b })
  k.box(0.24, 0.6, 0.08, coatM, 0, -0.3, 0.05, { parent: coat })
  k.box(0.26, 0.05, 0.12, k.mat('#2a2420', { rough: 1 }), 0, -0.02, 0.05, { parent: coat })
  // посетитель водогрейни — «народ здесь бедовый»
  const lad = doll(k, GRAZHDANE[3], -1.4, -0.4 - 0.62, { sit: true, seat: 0.46, turn: 0, bow: 10, armL: [44, -6, 60, -20], armR: [50, 10, 60, -30], head: [-30, 6, 0] })
  lad.life = 0.6
  // B. у Дона — в картузике брата-булочника, пальто на руке
  const fd = doll(k, FYODOR_SHIRT_CAP, DX - 1.0, BANK_Z + 0.75, { ...STAND, turn: 180, armL: COAT, armR: [60, -10, 30, 0], head: [0, -6, 0] })
  fd.root.position.y = 0
  const coat2 = k.group(0, -0.04, 0.04, { parent: fd.armL.b })
  k.box(0.24, 0.6, 0.08, coatM, 0, -0.3, 0.05, { parent: coat2 })
  k.talker('fyodor', fd)
  // картузик, который уносит ветер: на голове или летит над водой
  const cap = k.group()
  k.cyl(0.13, 0.12, 0.08, k.mat('#6b4a30', { rough: 0.8 }), 0, 0, 0, { parent: cap, seg: 16 })
  k.box(0.2, 0.012, 0.1, k.mat('#4a3220', { rough: 0.6 }), 0, 0.0, 0.1, { parent: cap, rx: 14 })
  cap.visible = false
  const capHome = new THREE.Vector3()
  // C. «личный стол»: служащий в окошке и отец Федор перед ним; Новоросцемент — отец Федор у подъезда
  const klerk = doll(k, SCHETOVOD, vAt('novoros') + 2.2, -2.75, { ...STAND, turn: 0, armL: [50, -10, 50, -20], armR: [70, 10, 30, 0], head: [0, 4, 0] })
  const fv = doll(k, FYODOR_SHIRT_CAP, vAt('novoros') + 1.6, -1.3, { ...STAND, turn: 150, armL: COAT, armR: ARMS.chest, head: [0, -6, 0] })
  const fBaku = doll(k, FYODOR_SHIRT_CAP, vAt('baku') + 0.6, -1.0, { ...STAND, turn: 160, armL: COAT, armR: [130, -10, 120, -30], head: [0, -10, 0] })
  const mat = doll(k, MATUSHKA, vAt('home') - 0.6, -2.2, { ...STAND, turn: 10, armL: [70, 20, 40, -20], armR: [70, -20, 40, -20], head: [0, 8, 0] })
  const evst = doll(k, EVSTIGNEEV, vAt('home') + 1.8, -3.0, { sit: true, seat: 0.46, turn: 0, bow: 16, armL: [50, -10, 50, -20], armR: [60, 10, 70, -30], head: [0, 14, 0] })
  // диагоналевый студенческий мундир — в руках у матушки
  const uni = k.group(0, -0.06, 0.06, { parent: mat.armR.c })
  k.extrude([[-0.2, -0.55], [0.2, -0.55], [0.22, 0], [0.08, 0.06], [-0.08, 0.06], [-0.22, 0]], 0.04, k.mat('#2e3a2e', { rough: 0.9 }), 0.15, 0, 0, { parent: uni })
  for (let i = 0; i < 5; i++) k.ball(0.012, k.mat('#c9a24a', { rough: 0.3, metal: 0.85 }), 0.15, -0.08 - i * 0.09, 0.01, { parent: uni, seg: 6, cast: false })
  // fd стоит у перил лицом к реке; fyodor-вид следует флагам
  let frame = ''
  let vision = ''
  let fyst = ''
  const VFR: Record<string, string> = { novoros: 'novoros', lichny: 'lichny', baku: 'baku', mundir: 'mundir', nomer: 'nomer', zavod: 'zavod', home: 'home', belye: 'belye' }
  k.flagHooks.push((f: Flags) => {
    frame = f.frame ?? ''
    vision = f.vision ?? ''
    fyst = f.fy ?? ''
    // вид говорящего: видение, кадр в водогрейне, у моста — или он сам за письмом
    const v = vision && VFR[vision] ? V[VFR[vision]] : fyst ? (fyst === 'wind' ? V.kartuz : V.don) : frame && V[frame] ? V[frame] : V.write
    V.fyodor = { ...v }
    coat.visible = frame === 'palto'
    if (frame === 'palto') fy.set({ armL: COAT, bow: 8, head: [0, 6, 0] })
    else fy.set({ armL: [40, -10, 50, -20], bow: 14, head: [0, 22, 0] })
    if (frame === 'okno') fy.set({ head: [60, -6, 0], bow: 4 })
    if (frame === 'kepi') fy.set({ head: [0, -10, 0], bow: 2, armR: [140, -14, 120, 0] })
    if (fyst === 'wind') {
      cap.visible = true
      fd.head.updateWorldMatrix(true, false)
      fd.head.getWorldPosition(capHome)
      capHome.y += 0.14
    } else cap.visible = false
    void lad
  })
  // ветер уносит картузик: с головы — дугой в реку
  k.fx('veter', 3.2, (p) => {
    cap.visible = true
    const x = capHome.x + p * 2.6
    const y = capHome.y + Math.sin(Math.min(1, p * 1.6) * Math.PI) * 1.1 - p * 1.8
    const z = capHome.z - p * 5.5
    cap.position.set(x, Math.max(-0.55, y), z)
    cap.rotation.set(p * 9, p * 4, p * 6)
  })
  k.anim((t) => {
    // пишет; в кадре «palto» — держит пальто
    if (!frame) {
      fy.v.armR2 = WRITE[2] + Math.sin(t * 6) * 6
      fy.v.armR1 = WRITE[1] + Math.sin(t * 2.4) * 6
    }
    if (fyst === 'wind') {
      fd.v.armR0 = 120 + Math.sin(t * 8) * 20
      fd.v.headX = -20
      if (cap.position.y <= -0.5) cap.position.x += 0.003
    } else if (fyst === 'bridge') fd.v.headY = Math.sin(t * 0.3) * 20
    klerk.v.armR0 = 70 + Math.sin(t * 2) * 10
    mat.v.headY = Math.sin(t * 0.5) * 10
    evst.v.armR2 = 70 + Math.max(0, Math.sin(t * 2.4)) * 50
    fv.v.headY = Math.sin(t * 0.6) * 12
    fBaku.v.armR0 = 130 + Math.sin(t * 1.2) * 6
    // мундир висит в руках отвесно, лицом к зрителю
    plumbAt(uni)
  })
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  day: {
    sky: ['#a8bcc8', '#e0ddd0', '#f4e8cc'],
    sun: { dir: [0.35, 0.75, 0.55], color: '#fff0d0', power: 2.6 },
    hemi: { sky: '#efe6d2', ground: '#6a5644', power: 1.25 },
    fog: { color: '#e6dcc6', density: 0.003 },
    exposure: 1.3,
    sat: 0.46,
    vignette: 0.48,
  },
  // жаркий день у Дона: белёсое небо, блеск воды
  river: {
    sky: ['#b8c8d0', '#e8e4d8', '#f6ecd2'],
    sun: { dir: [-0.3, 0.7, 0.62], color: '#fff2d4', power: 2.9 },
    hemi: { sky: '#f0ead8', ground: '#7a6a52', power: 1.2 },
    fog: { color: '#e8e0cc', density: 0.006 },
    exposure: 1.3,
    sat: 0.44,
    clouds: { color: '#fffaf0', opacity: 0.3 },
    vignette: 0.42,
  },
  // видения письма: мягкий театральный свет
  dream: {
    sky: ['#b8a888', '#d8c8a4', '#eadcbc'],
    sun: { dir: [0.4, 0.7, 0.6], color: '#fff0d0', power: 2.4 },
    hemi: { sky: '#efe4cc', ground: '#6a5a46', power: 1.2 },
    fog: { color: '#d8c8a4', density: 0.003 },
    exposure: 1.32,
    sat: 0.4,
    ink: '#24180e',
    paper: '#f2e0bc',
    vignette: 0.7,
  },
}

const vv = (id: (typeof VIS)[number], dx: number, y: number, dz: number, w: number, h: number, o: { yaw?: number; pitch?: number } = {}): View3D => ({ at: [vAt(id) + dx, y, dz], w, h, yaw: o.yaw ?? 0, pitch: o.pitch ?? 5 })

const views: Record<string, View3D> = {
  wide: { at: [0, 1.7, -1.0], w: 11.4, h: 5.4, pitch: 4 },
  // A. водогрейня
  vodogreynya: { at: [-0.6, 1.6, -1.2], w: 9.0, h: 4.6, pitch: 5 },
  write: { at: [TBL.x, 1.05, TBL.z - 0.3], w: 2.2, h: 1.7, yaw: 10, pitch: 12 },
  letter: { at: [TBL.x + 0.05, TBL.y + 0.02, TBL.z + 0.08], w: 0.42, h: 0.34, pitch: 64 },
  palto: { at: [TBL.x - 0.1, 1.0, TBL.z - 0.45], w: 1.8, h: 1.4, yaw: -16, pitch: 8 },
  okno: { at: [WIN.x - 0.4, 1.6, ZB + 0.6], w: 3.4, h: 2.6, yaw: -10, pitch: 4 },
  kepi: { at: [TBL.x, 1.25, TBL.z - 0.62], w: 1.0, h: 0.8, yaw: 8, pitch: 6 },
  // B. Дон
  don: { at: [DX + 1.6, 1.9, BANK_Z - 2.5], w: 9.5, h: 5.6, yaw: -12, pitch: 7 },
  kartuz: { at: [DX + 0.2, 1.1, BANK_Z - 2.4], w: 5.0, h: 3.6, yaw: -14, pitch: 10 },
  // C. видения
  novoros: vv('novoros', 0, 2.6, -2.6, 8.4, 5.4),
  lichny: vv('novoros', 1.9, 1.45, -2.2, 3.0, 2.3, { yaw: -12 }),
  baku: vv('baku', 0, 2.6, -2.4, 8.4, 5.4),
  mundir: vv('home', -0.6, 1.3, -2.2, 2.4, 1.9, { yaw: 6 }),
  nomer: vv('nomer', -0.6, 1.6, -2.8, 7.0, 4.6),
  belye: vv('nomer', 0.0, 1.9, -3.0, 4.0, 2.8, { pitch: 8 }),
  zavod: vv('zavod', 0, 2.4, -2.8, 8.0, 5.0),
  home: vv('home', 0.4, 1.5, -2.6, 6.6, 4.2),
  fyodor: { at: [TBL.x, 1.05, TBL.z - 0.3], w: 2.2, h: 1.7, yaw: 10, pitch: 12 },
}

export const rostov3d: Scene3D = {
  id: 'rostov',
  title: 'Водогрейня «Млечный Путь»',
  fov: 30,
  shadow: { center: [0, 1.2, -1.2], size: 8 },
  shadowFollow: true,
  liveViews: true,
  cast: [FYODOR_KEPI, FYODOR_SHIRT_CAP, GRAZHDANE[3], SCHETOVOD, MATUSHKA, EVSTIGNEEV],
  defaultTime: 'day',
  times,
  build(k) {
    const Vd = vodogreynya(k)
    don(k)
    visions(k)
    people(k, views)
    point(k, [0, 2.4, 1.0], '#fff0dc', 2.4, 12, 1.1)
    point(k, [KUB.x + 0.6, 1.6, KUB.z + 1.0], '#ffc890', 1.2, 4, 1.5)
    for (const id of VIS) point(k, [vAt(id), 3.2, 1.5], '#fff0d8', 2.2, 12, 1.1)
    k.anim((t) => {
      Vd.steam.forEach((s, i) => {
        const q = (t * 0.22 + i / 4) % 1
        s.position.set(KUB.x + 0.1 + Math.sin(t * 0.7 + i) * 0.08, 2.35 + q * 0.9, KUB.z - 0.1)
        s.scale.setScalar(0.2 + q * 0.5)
        s.material.opacity = 0.28 * Math.sin(q * Math.PI)
      })
    })
    cameraRig(k, times, { refDist: 12, refZ: ZF, shadowCenter: [0, 1.2, -1.2], follow: false })
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(rostov3d.hotspots)) k.ball(0.025, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
  },
  views,
  hotspots: {
    letter: [TBL.x + 0.05, TBL.y + 0.01, TBL.z + 0.08],
  },
}
