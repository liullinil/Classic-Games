// Шахсекция в коридоре управления коннозаводством — в объёме (глава XXXIV «Междупланетный шахматный конгресс»).
// «Заарендовав клуб за три рубля, он перебросился в шахсекцию, которая почему-то помещалась в коридоре управления
// коннозаводством. В шахсекции сидел одноглазый человек и читал роман Шпильгагена в пантелеевском издании»;
// «На стенах висели фотографии беговых лошадей, а на столе лежала запыленная конторская книга с заголовком:
// «Достижения Васюкинской шахсекции за 1925 год»»; «Гнилые стены коннозаводского гнезда»; «обводя пыльное помещение
// сумасшедшим взором».
//
// Устройство. Коридор старого бревенчатого дома в разрезе (передней стены нет, зритель смотрит из +Z): вдоль задней
// стены — двери «Зав. конным заводом» и «Счетоводство», плакат о племенном коннозаводстве, лавка; над лавкой —
// шесть фотографий рысаков в беговых качалках. Слева, в торце, — окно с геранью, в его луче пляшет пыль; у окна —
// изразцовая голландка. Справа — проём на лестницу (оттуда входят и туда выбегают). Посредине — шахматный стол под
// суконкой: две доски, запыленная конторская книга, жестяная касса, чернильница, стопка журналов; над столом —
// бумажная табличка «Шахсекция», которую сменяет картонная вывеска Остапа с четырьмя конями. Над коридором — чердак
// коннозаводского гнезда в разрезе (хомуты, сёдла, сено под стропилами), под полом — бутовый фундамент и земля.
//
// Время: day (по умолчанию) · dream — «Ослепительные перспективы»: золотой свет, когда стены рушатся.
// Флаги:
//   ostap = enter (входит из проёма) | table (присел на стол; по умолчанию) | orate (сидит на столе, ораторствует) |
//           stand (встал, кричит, размахивая руками) | paint (пишет вывеску за столом) | wipe (вытирает лоб) |
//           money (прячет деньги в пиджак) | leave (уходит в проём)
//   odno  = read (читает Шпильгагена; по умолчанию) | wide (глаз раскрылся) | run (убегает в проём) |
//           back (вернулся, стоит у стола) | push (подталкивает соратников) | ask (спрашивает Остапа) | cash (с кассой)
//   crowd = enter (входят по одному и жмут руку) | 1 (стоят вокруг) | vote (руки вверх) | dream (заворожены) |
//           cheer («Устроим! Устроим!»); без флага — их нет
//   sign  = paint (картон на столе, недописан) | hang (вывеска висит над столом)
//   walls = wide («Пределы комнаты расширились») | fall («Гнилые стены… рухнули»)
// Говорящие: ostap, odnoglazy, vasyuk (виды следуют за куклами — liveViews). Вид eye — на единственный глаз.
// Предметы: book (Шпильгаген), photos, ledger, sign, kassa.

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Doll, type Pose } from '../../../src/stage3d/doll'
import type { Flags, Kit, V3 } from '../../../src/stage3d/kit'
import { canvasTex, planks, softDisc, speckle, stains } from '../../../src/stage3d/textures'
import { ODNOGLAZY, OSTAP_DANDY, VASYUKINTSY } from './cast/ch34'
import { ChessSet, chessMats, fourKnightsTex, oneEye, pinned, sekciyaTex, trotterTex } from './parts/chess'
import { seatLegs } from './parts/luggage'
import { bentChairTpl, officeMats, stamp } from './parts/office'
import { fitText } from './parts/town'

const D2R = Math.PI / 180
const SERIF = "'Old Standard TT', Georgia, serif"
const SANS = "'Oswald Variable', 'Oswald', 'Arial Narrow', sans-serif"
const clamp01 = (x: number) => Math.min(1, Math.max(0, x))
const smooth = (x: number) => {
  const t = clamp01(x)
  return t * t * (3 - 2 * t)
}
const turnTo = (fx: number, fz: number, tx: number, tz: number) => Math.atan2(tx - fx, tz - fz) / D2R

// ───────────── размеры ─────────────

/** Коридор: внутренние грани стен. */
const X0 = -5.2
const X1 = 4.4
const ZB = -2.5
const ZF = 1.4
const H = 3.1
/** Шахматный стол. */
const TB = { x: -1.0, z: -1.45, w: 2.3, d: 0.86, h: 0.76 }
/** Где Остап сидит на столе (перед передним краем). */
const SEAT: [number, number] = [-0.35, -1.08]
/** Стул одноглазого. */
const CHAIR: [number, number, number] = [-2.75, -0.95, 62]
/** Проём на лестницу (правый торец). */
const DOOR: [number, number] = [X1 - 0.3, -0.9]
/** Где жмут руку гроссмейстеру. */
const SHAKE: [number, number] = [0.5, -0.55]
/** Места дюжины граждан вокруг стола (слева и справа, середина открыта для зрителя). */
const SPOTS: [number, number][] = [
  [-4.3, -0.45],
  [-3.55, -0.12],
  [-2.8, 0.25],
  [-4.0, 0.65],
  [-3.15, 0.95],
  [0.95, 0.1],
  [1.65, -0.4],
  [2.3, 0.25],
  [1.5, 0.85],
  [3.0, -0.45],
  [3.1, 0.6],
]
/** Жестяная касса шахсекции на столе. */
const KASSA: V3 = [TB.x + 0.95, TB.h, TB.z - 0.26]
/** Одноглазый — возле Остапа, слева. */
const ODNO_AT: [number, number] = [-1.45, -0.42]

// ───────────── фактуры ─────────────

/** Гнилая штукатурка по брёвнам: сырые пятна, кое-где обвалилась до дранки, трещины. */
function rotWallTex(): THREE.CanvasTexture {
  return canvasTex('shk-rotwall', 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#bcb196'
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 30, 0.22, 0.3)
    // отбитые места: штукатурка осыпалась, под ней темнеет бревно
    for (let i = 0; i < 5; i++) {
      const x = rnd() * w
      const y = rnd() * h
      const g = ctx.createRadialGradient(x, y, 0, x, y, 14 + rnd() * 18)
      g.addColorStop(0, 'rgba(96,74,50,0.55)')
      g.addColorStop(0.6, 'rgba(110,90,62,0.25)')
      g.addColorStop(1, 'rgba(110,90,62,0)')
      ctx.fillStyle = g
      ctx.fillRect(x - 40, y - 40, 80, 80)
    }
    // сырость у пола и по углам
    const damp = ctx.createLinearGradient(0, h * 0.55, 0, h)
    damp.addColorStop(0, 'rgba(70,58,36,0)')
    damp.addColorStop(1, 'rgba(70,58,36,0.32)')
    ctx.fillStyle = damp
    ctx.fillRect(0, 0, w, h)
    // потёки сырости сверху
    for (let i = 0; i < 16; i++) {
      const x = rnd() * w
      const g = ctx.createLinearGradient(x, 0, x, h * (0.4 + rnd() * 0.5))
      g.addColorStop(0, `rgba(80,64,40,${0.08 + rnd() * 0.08})`)
      g.addColorStop(1, 'rgba(80,64,40,0)')
      ctx.fillStyle = g
      ctx.fillRect(x, 0, 6 + rnd() * 14, h)
    }
    // трещины
    ctx.strokeStyle = 'rgba(50,38,24,0.4)'
    ctx.lineWidth = 1
    for (let i = 0; i < 10; i++) {
      let x = rnd() * w
      let y = rnd() * h
      ctx.beginPath()
      ctx.moveTo(x, y)
      for (let j = 0; j < 8; j++) {
        x += (rnd() - 0.5) * 26
        y += rnd() * 20
        ctx.lineTo(x, y)
      }
      ctx.stroke()
    }
    speckle(ctx, w, h, rnd, 5000, 0.09)
  })
}

/** Зелёное суконное покрытие стола — вытертое, в чернильных кляксах. */
function baizeTex(): THREE.CanvasTexture {
  return canvasTex('shk-baize', 256, 128, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#3f5a3a'
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 10, 0.3, 0.6)
    for (let i = 0; i < 6; i++) {
      ctx.fillStyle = 'rgba(16,18,30,0.7)'
      ctx.beginPath()
      ctx.ellipse(rnd() * w, rnd() * h, 2 + rnd() * 5, 2 + rnd() * 4, rnd() * 3, 0, Math.PI * 2)
      ctx.fill()
    }
    speckle(ctx, w, h, rnd, 1600, 0.12)
  })
}

/** «Запыленная конторская книга с заголовком: «Достижения Васюкинской шахсекции за 1925 год»». */
function ledgerTex(): THREE.CanvasTexture {
  return canvasTex('shk-ledger', 256, 192, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#5a3a2a'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 40; i++) {
      ctx.strokeStyle = `rgba(${rnd() < 0.5 ? '200,160,110' : '40,24,14'},0.25)`
      ctx.lineWidth = 1 + rnd() * 3
      ctx.beginPath()
      ctx.arc(rnd() * w, rnd() * h, 6 + rnd() * 30, 0, Math.PI * 2)
      ctx.stroke()
    }
    ctx.fillStyle = '#2a1a12'
    ctx.fillRect(0, 0, 26, h)
    ctx.fillRect(w - 22, 0, 22, 22)
    ctx.fillRect(w - 22, h - 22, 22, 22)
    ctx.fillStyle = '#e8dfc4'
    ctx.fillRect(56, 44, 170, 104)
    ctx.strokeStyle = '#2a2420'
    ctx.lineWidth = 2
    ctx.strokeRect(62, 50, 158, 92)
    fitText(ctx, 'Достижения', 141, 70, 20, 150, { font: SERIF, italic: true, weight: 700, color: '#1c1712' })
    fitText(ctx, 'Васюкинской шахсекции', 141, 96, 15, 150, { font: SERIF, italic: true, weight: 600, color: '#1c1712' })
    fitText(ctx, 'за 1925 год', 141, 122, 18, 150, { font: SERIF, italic: true, weight: 700, color: '#1c1712' })
    // пыль
    ctx.fillStyle = 'rgba(200,192,170,0.35)'
    ctx.fillRect(0, 0, w, h)
    speckle(ctx, w, h, rnd, 2500, 0.2, 2.5)
  })
}

/** Обложка «пантелеевского издания» Шпильгагена. */
function spielTex(): THREE.CanvasTexture {
  return canvasTex('shk-spiel', 128, 176, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#7a2a22'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = '#d8b860'
    ctx.lineWidth = 2
    ctx.strokeRect(8, 8, w - 16, h - 16)
    fitText(ctx, 'ФР. ШПИЛЬГАГЕНЪ', w / 2, 44, 13, w - 24, { font: SERIF, weight: 700, color: '#e8d090' })
    fitText(ctx, 'ПРОБЛЕМАТИЧЕСКIЯ', w / 2, 78, 12, w - 24, { font: SERIF, weight: 700, color: '#e8d090' })
    fitText(ctx, 'НАТУРЫ', w / 2, 96, 14, w - 24, { font: SERIF, weight: 700, color: '#e8d090' })
    fitText(ctx, 'изданiе Л. Ф. Пантелеева', w / 2, 146, 9, w - 24, { font: SERIF, italic: true, weight: 600, color: '#e8d090' })
    stains(ctx, w, h, rnd, 5, 0.25, 0.3)
  })
}

/** Раскрытые страницы. */
function pagesTex(): THREE.CanvasTexture {
  return canvasTex('shk-pages', 192, 128, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#e6ddc6'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = 'rgba(40,30,20,0.55)'
    for (const x0 of [10, w / 2 + 8])
      for (let y = 12; y < h - 8; y += 6) ctx.fillRect(x0, y, (w / 2 - 22) * (0.75 + rnd() * 0.25), 2)
    ctx.fillStyle = 'rgba(60,40,20,0.3)'
    ctx.fillRect(w / 2 - 2, 0, 4, h)
  })
}

/** Таблички на дверях и плакат о коннозаводстве. */
function doorPlateTex(key: string, text: string): THREE.CanvasTexture {
  return canvasTex(`shk-plate-${key}`, 256, 64, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#1e2a3a'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = '#d8d0bc'
    ctx.lineWidth = 3
    ctx.strokeRect(5, 5, w - 10, h - 10)
    fitText(ctx, text, w / 2, h / 2 + 1, 26, w - 30, { font: SANS, weight: 600, color: '#ece6d4', ls: 0.06 })
    stains(ctx, w, h, rnd, 3, 0.25, 0.3)
  })
}

function posterTex(): THREE.CanvasTexture {
  return canvasTex('shk-poster', 256, 360, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#e2d8be'
    ctx.fillRect(0, 0, w, h)
    fitText(ctx, 'ВСЕ НА УЛУЧШЕНИЕ', w / 2, 34, 22, w - 30, { font: SANS, weight: 700, color: '#b8281c' })
    fitText(ctx, 'КРЕСТЬЯНСКОЙ ЛОШАДИ!', w / 2, 62, 22, w - 30, { font: SANS, weight: 700, color: '#b8281c' })
    // жеребец-производитель
    ctx.fillStyle = '#2a2420'
    ctx.strokeStyle = '#2a2420'
    ctx.save()
    ctx.translate(w / 2, 220)
    ctx.beginPath()
    ctx.moveTo(-58, -14)
    ctx.bezierCurveTo(-50, -38, 40, -36, 58, -18)
    ctx.bezierCurveTo(70, -2, 60, 22, 44, 24)
    ctx.bezierCurveTo(10, 30, -40, 30, -56, 18)
    ctx.closePath()
    ctx.fill()
    ctx.beginPath()
    ctx.moveTo(-50, -20)
    ctx.bezierCurveTo(-62, -50, -72, -70, -80, -82)
    ctx.lineTo(-84, -94)
    ctx.lineTo(-90, -84)
    ctx.bezierCurveTo(-100, -78, -106, -66, -110, -56)
    ctx.lineTo(-100, -50)
    ctx.bezierCurveTo(-88, -56, -78, -50, -70, -36)
    ctx.bezierCurveTo(-64, -20, -60, -4, -50, 10)
    ctx.closePath()
    ctx.fill()
    ctx.lineCap = 'round'
    for (const [x, a] of [
      [-46, 0.08],
      [-34, -0.05],
      [34, 0.1],
      [48, -0.08],
    ] as const) {
      ctx.lineWidth = 8
      ctx.beginPath()
      ctx.moveTo(x, 18)
      ctx.lineTo(x + Math.sin(a) * 60, 76)
      ctx.stroke()
    }
    ctx.lineWidth = 6
    ctx.beginPath()
    ctx.moveTo(60, -10)
    ctx.quadraticCurveTo(84, 10, 78, 50)
    ctx.stroke()
    ctx.restore()
    fitText(ctx, 'Госконзавод · Васюкинский уезд', w / 2, 328, 15, w - 30, { font: SERIF, italic: true, weight: 600, color: '#2a2420' })
    stains(ctx, w, h, rnd, 6, 0.22, 0.2)
    speckle(ctx, w, h, rnd, 1200, 0.1)
  })
}

/** Изразцы голландки. */
function tileTex(): THREE.CanvasTexture {
  return canvasTex('shk-tiles', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#e8e2d2'
    ctx.fillRect(0, 0, w, h)
    const n = 4
    const q = w / n
    for (let i = 0; i < n; i++)
      for (let j = 0; j < n; j++) {
        ctx.strokeStyle = '#b8b0a0'
        ctx.lineWidth = 3
        ctx.strokeRect(i * q + 1, j * q + 1, q - 2, q - 2)
        ctx.strokeStyle = '#3a5a8a'
        ctx.lineWidth = 2
        ctx.beginPath()
        ctx.arc(i * q + q / 2, j * q + q / 2, q * 0.22, 0, Math.PI * 2)
        ctx.stroke()
      }
    stains(ctx, w, h, rnd, 10, 0.25, 0.1)
  })
}

/** Бутовый фундамент и земля под полом. */
function soilTex(): THREE.CanvasTexture {
  return canvasTex('shk-soil', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#4a3c2c'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 60; i++) {
      ctx.fillStyle = `rgba(${90 + rnd() * 50},${80 + rnd() * 40},${60 + rnd() * 30},0.8)`
      ctx.beginPath()
      ctx.ellipse(rnd() * w, rnd() * h, 6 + rnd() * 14, 4 + rnd() * 9, rnd() * 3, 0, Math.PI * 2)
      ctx.fill()
    }
    speckle(ctx, w, h, rnd, 3000, 0.2)
  })
}

// ───────────── коридор ─────────────

interface Room {
  back: THREE.Group
  left: THREE.Group
  right: THREE.Group
  ceil: THREE.Group
  sekciya: THREE.Mesh
  sign: THREE.Mesh
  cardboard: THREE.Group
  dust: THREE.Sprite[]
  shafts: THREE.Sprite[]
  glow: THREE.Sprite
}

function room(k: Kit): Room {
  const rot = rotWallTex()
  // брус задней стены — развёртка 0…1 на всю длину; торцы-выдавки — развёртка в метрах
  const backM = k.texN(rot, (X1 - X0) / 3.2, 1, { rough: 1 })
  const endM = k.tex(rot, [3.2, 3.4], { rough: 1 })
  const dado = k.mat('#55573c', { rough: 0.7 })
  const floorM = k.tex(planks('#7e6244', { dir: 'v', n: 8, worn: 0.9, key: 'shk-floor' }), [1.6, 1.6], { rough: 0.9 })
  const ceilM = k.texN(planks('#8a7458', { dir: 'v', n: 10, worn: 0.8, key: 'shk-ceil' }), (X1 - X0) / 1.8, 1, { rough: 1 })
  const sec = k.mat('#3a3028', { rough: 1 })
  const trim = k.mat('#4a3a2a', { rough: 0.8 })
  // пол (развёртка в метрах) и под ним — фундамент и земля
  const floor = k.extrude(
    [
      [X0 - 0.3, -(ZF)],
      [X1 + 0.3, -(ZF)],
      [X1 + 0.3, -(ZB - 0.3)],
      [X0 - 0.3, -(ZB - 0.3)],
    ],
    0.12,
    floorM,
    0,
    0,
    0,
    { rx: -90, cast: false },
  )
  floor.position.y = 0
  const soil = k.texN(soilTex(), 6, 1, { rough: 1 })
  k.box(X1 - X0 + 2.4, 1.9, ZF - ZB + 0.3, soil, (X0 + X1) / 2, -2.02, (ZB + ZF) / 2 - 0.15, {})
  k.box(X1 - X0 + 0.8, 0.5, ZF - ZB + 0.5, k.mat('#6a6258', { rough: 1 }), (X0 + X1) / 2, -0.62, (ZB + ZF) / 2 - 0.2, {})
  // задняя стена — отдельной группой: она рушится (walls=fall); ось — у пола
  const back = k.group(0, 0, ZB - 0.16)
  k.box(X1 - X0 + 0.6, H + 0.3, 0.3, backM, (X0 + X1) / 2, 0, 0, { parent: back })
  k.box(X1 - X0, 1.05, 0.02, dado, (X0 + X1) / 2, 0, 0.168, { parent: back, cast: false })
  k.box(X1 - X0, 0.05, 0.04, trim, (X0 + X1) / 2, 1.05, 0.185, { parent: back, cast: false })
  // двери
  const doorM = k.mat('#4e3a28', { rough: 0.7 })
  const doorFrame = k.mat('#3a2a1c', { rough: 0.8 })
  for (const [dx, key, txt] of [
    [1.55, 'zav', 'ЗАВ. КОННЫМ ЗАВОДОМ'],
    [3.45, 'schet', 'СЧЕТОВОДСТВО'],
  ] as const) {
    k.box(1.02, 2.12, 0.05, doorFrame, dx, 0, 0.165, { parent: back })
    k.box(0.9, 2.04, 0.04, doorM, dx, 0, 0.2, { parent: back })
    for (const y of [0.35, 1.25]) k.box(0.7, 0.7, 0.02, k.mat('#5e4632', { rough: 0.7 }), dx, y, 0.225, { parent: back, cast: false })
    k.ball(0.03, k.mat('#c8a050', { metal: 0.8, rough: 0.3 }), dx + 0.36, 1.0, 0.24, { parent: back, cast: false })
    pinned(k, doorPlateTex(key, txt), 0.62, 0.155, dx, 2.3, 0.168, { parent: back })
  }
  pinned(k, posterTex(), 0.6, 0.84, 2.5, 1.68, 0.166, { parent: back })
  // фотографии беговых лошадей над лавкой
  const frameM = k.mat('#2a1e16', { rough: 0.5 })
  for (let i = 0; i < 6; i++) {
    const px = -4.35 + (i % 3) * 0.92
    const py = 1.62 + Math.floor(i / 3) * 0.72
    const fr = k.group(px, py, 0.163, { parent: back, rz: (i % 2 ? -1 : 1) * 1.2 })
    k.box(0.66, 0.52, 0.025, frameM, 0, -0.26, 0, { parent: fr })
    pinned(k, trotterTex(i), 0.56, 0.42, 0, 0, 0.019, { parent: fr, rough: 0.5 })
  }
  // табличка «Шахсекция» и место вывески
  const sekciya = pinned(k, sekciyaTex(), 0.84, 0.32, TB.x, 2.35, 0.168, { parent: back })
  const sign = pinned(k, fourKnightsTex(false), 1.6, 0.8, TB.x, 2.32, 0.178, { parent: back, rough: 0.9 })
  // торцы: группы с осью у пола по внутренней грани — они падают наружу (walls=fall)
  const endShape: [number, number][] = [
    [ZB - 0.3, 0],
    [ZF, 0],
    [ZF, H + 0.3],
    [ZB - 0.3, H + 0.3],
  ]
  const left = k.group(X0, 0, 0)
  const holeW: [number, number][] = [
    [-1.55, 0.95],
    [-0.35, 0.95],
    [-0.35, 2.35],
    [-1.55, 2.35],
  ]
  k.extrude(endShape, 0.3, endM, -0.3, 0, 0, { parent: left, ry: -90, holes: [holeW] })
  k.box(0.02, 1.05, ZF - ZB - 0.1, dado, 0.018, 0, (ZB + ZF) / 2, { parent: left, cast: false })
  // переплёт окна, подоконник с геранью
  const frame = k.mat('#d8d0bc', { rough: 0.8 })
  k.box(0.08, 0.06, 1.3, frame, 0, 0.92, -0.95, { parent: left })
  k.box(0.08, 0.06, 1.3, frame, 0, 2.33, -0.95, { parent: left })
  k.box(0.08, 1.4, 0.05, frame, 0, 0.95, -0.95, { parent: left })
  k.box(0.08, 0.05, 1.2, frame, 0, 1.65, -0.95, { parent: left })
  k.plane(1.18, 1.38, k.mat('#d8e0dc', { rough: 0.1, transparent: true, opacity: 0.2 }), -0.05, 1.65, -0.95, { parent: left, ry: 90 })
  k.box(0.32, 0.05, 1.3, frame, 0.12, 0.9, -0.95, { parent: left })
  k.cyl(0.07, 0.055, 0.12, k.mat('#9a5a3a', { rough: 0.9 }), 0.16, 0.95, -1.2, { parent: left })
  k.ball(0.11, k.mat('#4a5a34', { rough: 1 }), 0.16, 1.15, -1.2, { parent: left, scale: [1, 0.8, 1] })
  k.ball(0.03, k.mat('#c8321f', { rough: 0.8 }), 0.18, 1.25, -1.15, { parent: left })
  // за окном — светлое небо
  k.plane(2.4, 2.2, k.glow('#f4ead0'), -1.2, 1.6, -0.95, { parent: left, ry: 90 })
  const right = k.group(X1, 0, 0)
  k.extrude(endShape, 0.3, endM, 0, 0, 0, { parent: right, ry: -90, holes: [[[DOOR[1] - 0.55, 0], [DOOR[1] + 0.55, 0], [DOOR[1] + 0.55, 2.2], [DOOR[1] - 0.55, 2.2]]] })
  k.box(0.02, 1.05, DOOR[1] - 0.6 - ZB, dado, -0.018, 0, (ZB + DOOR[1] - 0.6) / 2, { parent: right, cast: false })
  k.box(0.02, 1.05, ZF - DOOR[1] - 0.6, dado, -0.018, 0, (ZF + DOOR[1] + 0.6) / 2, { parent: right, cast: false })
  // за проёмом — тёмная лестничная клетка; наличник
  k.box(1.6, 3.0, 2.2, k.mat('#2a241e', { rough: 1 }), 1.15, 0, DOOR[1], { parent: right })
  for (const s of [-1, 1]) k.box(0.08, 2.26, 0.1, doorFrame, -0.03, 0, DOOR[1] + s * 0.6, { parent: right })
  k.box(0.08, 0.1, 1.3, doorFrame, -0.03, 2.2, DOOR[1], { parent: right })
  // потолок с балкой
  const ceil = k.group(0, H, 0)
  k.box(X1 - X0 + 0.6, 0.1, ZF - ZB + 0.3, ceilM, (X0 + X1) / 2, 0, (ZB + ZF) / 2 - 0.15, { parent: ceil })
  k.box(X1 - X0 + 0.6, 0.4, ZF - ZB + 0.3, sec, (X0 + X1) / 2, 0.1, (ZB + ZF) / 2 - 0.15, { parent: ceil })
  k.box(X1 - X0, 0.22, 0.24, k.mat('#4a3826', { rough: 1 }), (X0 + X1) / 2, -0.22, -0.6, { parent: ceil })
  // лампочка на шнуре (днём не горит)
  k.box(0.006, 0.7, 0.006, k.mat('#2a2826'), 0.6, -0.92, -0.6, { parent: ceil, cast: false })
  k.lathe(
    [
      [0.0, 0],
      [0.16, 0.04],
      [0.18, 0.08],
      [0.04, 0.14],
    ],
    k.mat('#e8e0c8', { rough: 0.6, side: THREE.DoubleSide }),
    0.6,
    -1.0,
    -0.6,
    { parent: ceil, cast: false },
  )
  attic(k, ceil)
  // картон на столе (sign = paint)
  const cardboard = k.group(TB.x + 0.2, TB.h + 0.012, TB.z + 0.05)
  pinned(k, fourKnightsTex(true), 0.9, 0.45, 0, 0, 0, { parent: cardboard, rough: 0.9 }).rotation.x = -Math.PI / 2
  // голландка в углу
  const stove = k.group(X0 + 0.55, 0, ZB + 0.55)
  const tiles = k.tex(tileTex(), [0.8, 0.8], { rough: 0.35 })
  k.cyl(0.42, 0.42, 2.7, tiles, 0, 0, 0, { parent: stove, seg: 20 })
  k.cyl(0.46, 0.46, 0.12, k.mat('#2a2622', { metal: 0.4, rough: 0.6 }), 0, 2.7, 0, { parent: stove, seg: 20 })
  k.box(0.26, 0.2, 0.06, k.mat('#1a1816', { metal: 0.5, rough: 0.5 }), 0.2, 0.35, 0.36, { parent: stove, ry: 35 })
  k.bake(stove)
  // солнечный луч из окна — мягкими пятнами, и пыль в нём
  const shafts: THREE.Sprite[] = []
  const smap = softDisc('#fff2d4', 'shk-shaft')
  for (let i = 0; i < 6; i++) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: smap, transparent: true, opacity: 0.08, depthWrite: false, fog: false }))
    const q = i / 5
    s.position.set(X0 + 0.6 + q * 3.2, 1.9 - q * 1.2, -0.95 + q * 0.2)
    s.scale.set(1.4 + q * 0.8, 1.0 + q * 0.5, 1)
    k.root.add(s)
    shafts.push(s)
  }
  const dmap = softDisc('#fff6e0', 'shk-dust')
  const dust: THREE.Sprite[] = []
  for (let i = 0; i < 40; i++) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: dmap, transparent: true, opacity: 0.5, depthWrite: false, fog: false }))
    s.scale.setScalar(0.016 + k.rnd() * 0.018)
    s.userData.base = [X0 + 0.4 + k.rnd() * 3.4, 0.9 + k.rnd() * 1.3, -1.4 + k.rnd() * 1.0]
    s.userData.ph = k.rnd() * 6.28
    k.root.add(s)
    dust.push(s)
  }
  // золотое сияние «ослепительных перспектив» за рухнувшими стенами
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDisc('#fff0c8', 'shk-glow'), transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }))
  glow.scale.set(26, 14, 1)
  glow.position.set(0, 4, -9)
  k.root.add(glow)
  return { back, left, right, ceil, sekciya, sign, cardboard, dust, shafts, glow }
}

/** Чердак коннозаводского гнезда в разрезе: стропила, хомуты и сёдла на колках, сено. */
function attic(k: Kit, ceil: THREE.Group): void {
  const g = k.group(0, 0.5, 0, { parent: ceil })
  const x0 = X0 - 0.3
  const x1 = X1 + 0.3
  const z0 = ZB - 0.3
  const z1 = ZF
  const rise = 2.6
  // тёмное нутро чердака
  k.box(x1 - x0, rise * 0.98, 0.1, k.mat('#2c241c', { rough: 1 }), (x0 + x1) / 2, 0, z0 + 0.05, { parent: g })
  // стропила и обрешётка (вдоль фасада — в разрезе)
  const raft = k.mat('#4a3826', { rough: 1 })
  for (let x = x0 + 0.4; x < x1; x += 1.4) {
    k.box(0.12, rise, 0.12, raft, x, 0, z0 + 0.2, { parent: g })
    k.box(0.1, 0.1, z1 - z0, raft, x, rise * 0.55, (z0 + z1) / 2, { parent: g })
  }
  k.box(x1 - x0, 0.16, 0.16, raft, (x0 + x1) / 2, rise - 0.16, z0 + 0.25, { parent: g })
  // кровля в разрезе
  k.box(x1 - x0 + 0.6, 0.22, z1 - z0 + 0.6, k.mat('#4c4a44', { rough: 0.9 }), (x0 + x1) / 2, rise, (z0 + z1) / 2, { parent: g })
  // хомуты и сёдла на колках
  const leather = k.mat('#4a2e1c', { rough: 0.6 })
  const felt = k.mat('#8a7a5a', { rough: 1 })
  for (const [hx, hy] of [
    [-3.8, 1.2],
    [-2.6, 1.3],
    [0.4, 1.25],
    [2.9, 1.2],
  ] as const) {
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.08, 8, 18), leather)
    collar.scale.set(0.8, 1.2, 1)
    collar.position.set(hx, hy, z0 + 0.35)
    collar.castShadow = true
    g.add(collar)
    k.box(0.06, 0.06, 0.3, raft, hx, hy + 0.34, z0 + 0.25, { parent: g })
  }
  for (const sx of [-1.2, 1.7]) k.ball(0.32, leather, sx, 0.9, z0 + 0.45, { parent: g, scale: [1.1, 0.5, 0.7] })
  // сено ворохами и попоны
  const hay = k.mat('#8a7a4e', { rough: 1, flat: true })
  for (let i = 0; i < 7; i++) {
    const hx = x0 + 0.9 + (i % 4) * 0.45 + k.rnd() * 0.2
    k.ball(0.32 + k.rnd() * 0.18, hay, hx, 0.02, -0.5 - (i % 3) * 0.35, { parent: g, scale: [1.3, 0.55 + k.rnd() * 0.25, 1.1], seg: 7 })
  }
  for (let i = 0; i < 3; i++) k.box(0.9, 0.08 + i * 0.02, 0.7, felt, x1 - 1.5, i * 0.09, -0.9, { parent: g, ry: i * 9 - 9 })
  k.bake(g)
}

// ───────────── обстановка ─────────────

interface Furn {
  set: ChessSet
  kassa: THREE.Group
  book: THREE.Group
  money: THREE.Group
  brush: THREE.Group
}

function furniture(k: Kit): Furn {
  const OM = officeMats(k)
  const wood = k.mat('#4a3422', { rough: 0.7 })
  const g = k.group()
  // стол на точёных ножках под суконкой
  const t = k.group(TB.x, 0, TB.z, { parent: g })
  k.box(TB.w, 0.05, TB.d, k.mat('#ffffff', { map: baizeTex(), rough: 0.95 }), 0, TB.h - 0.05, 0, { parent: t })
  k.box(TB.w - 0.12, 0.12, TB.d - 0.12, wood, 0, TB.h - 0.17, 0, { parent: t })
  for (const sx of [-1, 1])
    for (const sz of [-1, 1])
      k.lathe(
        [
          [0.03, 0],
          [0.045, 0.05],
          [0.03, 0.2],
          [0.04, 0.45],
          [0.03, 0.59],
          [0.045, 0.6],
        ],
        wood,
        sx * (TB.w / 2 - 0.1),
        0,
        sz * (TB.d / 2 - 0.1),
        { parent: t },
      )
  // лавка вдоль задней стены
  k.box(2.4, 0.05, 0.36, wood, -3.5, 0.44, ZB + 0.26, { parent: g })
  for (const dx of [-1.05, 0, 1.05]) k.box(0.06, 0.44, 0.3, wood, -3.5 + dx, 0, ZB + 0.26, { parent: g })
  // вешалка у проёма
  k.cyl(0.025, 0.035, 1.85, wood, X1 - 0.35, 0, -2.1, { parent: g })
  for (let i = 0; i < 4; i++) k.box(0.22, 0.03, 0.03, wood, X1 - 0.35, 1.75, -2.1, { parent: g, ry: i * 45 })
  k.ball(0.17, k.mat('#3a3a32', { rough: 1 }), X1 - 0.3, 1.5, -2.0, { parent: g, scale: [0.9, 1.7, 0.6] })
  // чернильница
  k.box(0.08, 0.06, 0.08, k.mat('#1c2a3a', { rough: 0.2 }), TB.x + 0.62, TB.h, TB.z - 0.34, { parent: g })
  // запыленная конторская книга
  const ledger = k.group(TB.x - 0.95, TB.h + 0.002, TB.z + 0.05, { parent: g, ry: 12 })
  k.box(0.26, 0.045, 0.34, k.mat('#efe6d0', { rough: 0.95 }), 0, 0, 0, { parent: ledger })
  k.box(0.3, 0.008, 0.38, k.mat('#5a3a2a', { rough: 0.9 }), 0, 0.04, 0, { parent: ledger })
  k.bake(g)
  k.plane(0.3, 0.38, k.mat('#ffffff', { map: ledgerTex(), rough: 0.95 }), TB.x - 0.95, TB.h + 0.054, TB.z + 0.05, { rx: -90, rz: 12 })
  // венские стулья
  stamp(
    k,
    'shk-bent',
    bentChairTpl(OM),
    [
      { x: CHAIR[0], z: CHAIR[1], turn: CHAIR[2] },
      { x: TB.x - 1.0, z: TB.z - 0.68, turn: 10 },
      { x: TB.x + 1.35, z: TB.z - 0.7, turn: -15 },
    ],
    k.root,
  )
  // доски и фигуры: на одной — недоигранная партия, на другой — поверженный король
  const CM = chessMats(k)
  const set = new ChessSet(
    k,
    [
      { x: TB.x - 0.5, y: TB.h, z: TB.z - 0.05, turn: 0 },
      { x: TB.x + 0.95, y: TB.h, z: TB.z + 0.12, turn: 90 },
    ],
    CM,
    { sq: 0.045 },
  )
  set.move(0, 4, 1, 4, 3)
  set.move(0, 4, 6, 4, 4)
  set.move(0, 6, 0, 5, 2)
  set.move(0, 1, 7, 2, 5)
  set.take(1, 3, 1)
  set.take(1, 2, 6)
  set.kingDown(1)
  // жестяная касса шахсекции
  const kassa = k.group(KASSA[0], KASSA[1], KASSA[2], { ry: -18 })
  k.box(0.24, 0.1, 0.16, k.mat('#6a1e18', { rough: 0.35, metal: 0.5 }), 0, 0, 0, { parent: kassa })
  k.box(0.24, 0.02, 0.16, k.mat('#8a2a20', { rough: 0.35, metal: 0.5 }), 0, 0.1, -0.01, { parent: kassa, rx: -8 })
  k.box(0.04, 0.03, 0.01, k.mat('#c8a050', { metal: 0.8, rough: 0.3 }), 0, 0.06, 0.082, { parent: kassa, cast: false })
  // Шпильгаген, раскрытый (в руках у одноглазого — вешает сцена)
  const book = k.group(0, 0, 0)
  const cover = k.mat('#7a2a22', { rough: 0.8 })
  for (const s of [-1, 1]) {
    const half = k.group(0, 0, 0, { parent: book, ry: s * 24 })
    k.box(0.12, 0.17, 0.012, cover, s * 0.062, -0.085, 0, { parent: half })
    k.box(0.112, 0.162, 0.014, k.mat('#e8e0c8', { rough: 0.95 }), s * 0.06, -0.081, 0.01, { parent: half })
  }
  k.plane(0.21, 0.15, k.mat('#ffffff', { map: pagesTex(), rough: 0.9 }), 0, 0, 0.026, { parent: book })
  k.plane(0.1, 0.14, k.mat('#ffffff', { map: spielTex(), rough: 0.8 }), 0.075, 0, -0.012, { parent: book, ry: 180 })
  // двадцать рублей и кисть
  const money = k.group(0, 0, 0)
  for (let i = 0; i < 4; i++) k.box(0.12, 0.003, 0.06, k.mat(i % 2 ? '#a8b088' : '#c8b88a', { rough: 0.9 }), 0, i * 0.004, 0, { parent: money, ry: i * 10, cast: false })
  const brush = k.group(0, 0, 0)
  k.cyl(0.006, 0.008, 0.2, k.mat('#8a5a30', { rough: 0.6 }), 0, 0, 0, { parent: brush, cast: false })
  k.cyl(0.011, 0.004, 0.05, k.mat('#b8281c', { rough: 0.8 }), 0, -0.05, 0, { parent: brush, cast: false })
  return { set, kassa, book, money, brush }
}

// ───────────── люди ─────────────

const STAND: Pose = { sit: false, legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], bow: 0, lean: 0, twist: 0, armL: ARMS.down, armR: ARMS.down, head: [0, 0, 0] }
const SIT_TABLE: Pose = { sit: true, seat: TB.h + 0.02, bow: 2, armL: [30, 18, 40, 0], armR: [22, -6, 50, -10], head: [0, 0, 0] }
/** Читает: книга у груди в обеих руках, голова склонена. */
const READ: Pose = { sit: true, seat: 0.46, bow: 10, armL: [46, -26, 66, -40], armR: [46, -26, 66, -40], head: [0, 22, 0] }

function people(k: Kit, F: Furn, R: Room, views: Record<string, View3D>): void {
  const ostap = doll(k, OSTAP_DANDY, SEAT[0], SEAT[1], { ...SIT_TABLE, turn: 12 })
  const odno = doll(k, ODNOGLAZY, CHAIR[0], CHAIR[1], { ...READ, turn: CHAIR[2] })
  const eye = oneEye(k, odno)
  k.talker('ostap', ostap)
  k.talker('odnoglazy', odno)
  const crowd = VASYUKINTSY.map((look, i) => {
    const [x, z] = SPOTS[i]
    const d = doll(k, look, x, z, { ...STAND, turn: turnTo(x, z, SEAT[0], SEAT[1]) })
    k.talker('vasyuk', d)
    return d
  })
  // книга — в руках у одноглазого; деньги и кисть — у Остапа
  const bookHold = k.group(0, 0, 0)
  bookHold.add(F.book)
  F.book.position.set(0, 0.06, 0)
  F.book.rotation.set(-0.9, 0, 0)

  let os = '?'
  let od = '?'
  let cr = '?'
  let walls = ''
  let since = 0
  let clock = 0
  let wallT = -1
  let eyeWide = 0
  let eyeTo = 0
  let odSince = 0
  const route = crowd.map((d, i) => ({ d, delay: i * 1.5, spot: SPOTS[i] }))

  const setOstap = (v: string) => {
    if (v === os) return
    os = v
    F.brush.visible = v === 'paint'
    F.money.visible = v === 'money'
    if (v === 'paint') {
      ostap.armR.c.add(F.brush)
      F.brush.position.set(0, -0.06, 0.04)
      F.brush.rotation.set(1.2, 0, 0)
    }
    if (v === 'money') {
      ostap.armL.c.add(F.money)
      F.money.position.set(0, -0.07, 0.03)
    }
    // сидит на краю стола: точёное основание свешивается вперёд и вниз
    seatLegs(ostap, v === '' || v === 'table' || v === 'orate' || v === 'wipe' ? 50 : 0)
    switch (v) {
      case 'enter':
        ostap.place(DOOR[0], DOOR[1], -90).set({ ...STAND })
        void ostap.walkTo(1.2, -0.75, 1.1)
        break
      case 'stand':
        ostap.place(SEAT[0] + 0.1, SEAT[1] + 0.5, 6).set({ ...STAND })
        break
      case 'paint':
        // за столом, лицом к зрителю, склонился над картоном
        ostap.place(TB.x + 0.2, TB.z - TB.d / 2 - 0.27, 0).set({ ...STAND, bow: 34, armR: [62, -10, 30, 0], armL: [44, 10, 40, 0], head: [0, 24, 0] })
        break
      case 'wipe':
        ostap.place(SEAT[0], SEAT[1], 12).set({ ...SIT_TABLE, armR: [150, -10, 140, -30], head: [0, -8, 0] })
        break
      case 'money':
        ostap.place(SEAT[0] + 0.1, SEAT[1] + 0.45, 20).set({ ...STAND, armL: [40, -24, 120, -60], armR: [30, -10, 60, 0], head: [-14, 14, 0] })
        break
      case 'leave':
        ostap.place(SEAT[0] + 0.1, SEAT[1] + 0.4, 90).set({ ...STAND })
        void ostap.walkTo(DOOR[0] + 0.6, DOOR[1], 1.2)
        break
      default:
        ostap.place(SEAT[0], SEAT[1], 12).set(SIT_TABLE)
    }
  }

  const setOdno = (v: string) => {
    if (v === od) return
    od = v
    odSince = clock
    const reading = v === 'read' || v === 'wide' || v === ''
    F.book.visible = reading
    if (reading) {
      odno.armL.c.add(bookHold)
      bookHold.position.set(-0.08, -0.04, 0.08)
      bookHold.rotation.set(0, 0, 0)
    }
    if (v !== 'cash') {
      k.root.add(F.kassa)
      F.kassa.position.set(...KASSA)
      F.kassa.rotation.set(0, -18 * D2R, 0)
    }
    eyeTo = v === 'wide' ? 1 : v === 'ask' ? 0.35 : 0
    switch (v) {
      case 'wide':
        odno.place(CHAIR[0], CHAIR[1], CHAIR[2]).set({ ...READ, bow: 0, armL: [40, -18, 60, -30], armR: [20, -10, 40, -10], head: [26, -8, 0] })
        break
      case 'run':
        odno.place(CHAIR[0] + 0.4, CHAIR[1] + 0.35, 90).set({ ...STAND })
        void odno.walkTo(DOOR[0] + 1.2, DOOR[1], 2.6)
        break
      case 'back':
      case 'ask':
      case 'push':
      case 'cash':
        odno.place(ODNO_AT[0], ODNO_AT[1], 48).set({ ...STAND, head: [22, 0, 0] })
        if (v === 'cash') {
          odno.armR.c.add(F.kassa)
          F.kassa.position.set(0.08, -0.09, 0.08)
          F.kassa.rotation.set(0, 0, 0)
          odno.set({ armR: [56, -20, 70, -30], armL: [50, 10, 70, -20] })
        }
        break
      default:
        odno.place(CHAIR[0], CHAIR[1], CHAIR[2]).set({ ...READ })
    }
  }

  const setCrowd = (v: string) => {
    if (v === cr) return
    const was = cr
    cr = v
    since = clock
    const on = v !== ''
    crowd.forEach((d, i) => {
      d.root.visible = on
      if (!on) return
      const [x, z] = SPOTS[i]
      const face = turnTo(x, z, SEAT[0], SEAT[1])
      if (v === 'enter' && (was === '' || was === '?')) {
        d.place(DOOR[0] + 1.2, DOOR[1], -90).set({ ...STAND })
        return
      }
      d.place(x, z, face)
      d.root.position.y = 0
      switch (v) {
        case 'vote':
          d.set({ ...STAND, armR: [168 - (i % 3) * 8, 10, 10, 0], head: [0, -6, 0] })
          break
        case 'dream':
          d.set({ ...STAND, armL: [30 + (i % 2) * 20, 30, 30, 0], armR: [24, 26, 20, 0], head: [(i % 3) * 14 - 14, -24, 0] })
          break
        case 'cheer':
          d.set({ ...STAND, armR: [150, 20, 30, 0], armL: i % 2 ? [140, 20, 40, 0] : ARMS.down })
          break
        default:
          d.set({ ...STAND, armL: i % 3 === 0 ? ARMS.back : ARMS.down, armR: i % 4 === 1 ? ARMS.front : ARMS.down })
      }
    })
  }

  k.flagHooks.push((f: Flags) => {
    setOstap(f.ostap ?? '')
    setOdno(f.odno ?? '')
    setCrowd(f.crowd ?? '')
    const sg = f.sign ?? ''
    R.sign.visible = sg === 'hang'
    R.sekciya.visible = sg !== 'hang'
    R.cardboard.visible = sg === 'paint'
    const w = f.walls ?? ''
    if (w !== walls) {
      walls = w
      wallT = clock
    }
  })

  // кадры говорящих: по голове куклы, чуть сбоку
  const p = new THREE.Vector3()
  const yawOf = (d: Doll) => {
    let a = d.v.turn ?? 0
    while (a > 180) a -= 360
    while (a < -180) a += 360
    return a
  }
  const frame = (d: Doll, id: string, o: { w?: number; h?: number; dy?: number } = {}) => {
    if (!d.root.visible) return
    d.head.getWorldPosition(p)
    const v = views[id]
    v.at = [p.x, p.y - (o.dy ?? 0.32), p.z]
    v.w = o.w ?? 2.4
    v.h = o.h ?? 2.0
    v.yaw = Math.max(-40, Math.min(40, yawOf(d) * 0.5))
    v.pitch = 6
  }
  const eyeP = new THREE.Vector3()

  k.anim((t, dt) => {
    clock = t
    // одноглазый убежал за подмогой — за проёмом его уже не видно
    odno.root.visible = !(od === 'run' && t - odSince > 3.0)
    // пыль в луче, сам луч
    for (const s of R.dust) {
      const [bx, by, bz] = s.userData.base as V3
      const ph = s.userData.ph as number
      s.position.set(bx + Math.sin(t * 0.13 + ph) * 0.3, by + Math.sin(t * 0.09 + ph * 2) * 0.25, bz + Math.cos(t * 0.11 + ph) * 0.2)
      s.material.opacity = (walls === '' ? 1 : 0) * (0.25 + 0.25 * Math.sin(t * 0.7 + ph))
    }
    for (const s of R.shafts) s.visible = walls === ''
    // одноглазый читает: голова поводит по строкам
    if (od === 'read' || od === '') {
      odno.v.headY = Math.sin(t * 0.8) * 7
      F.book.rotation.z = Math.sin(t * 0.3) * 0.04
    }
    eyeWide += (eyeTo - eyeWide) * Math.min(1, dt * 4)
    eye.wide(eyeWide)
    if (od === 'push') {
      odno.v.armL0 = 60 + Math.max(0, Math.sin(t * 4)) * 30
      odno.v.armR0 = 60 + Math.max(0, Math.sin(t * 4 + 1)) * 30
      odno.v.twist = Math.sin(t * 2) * 20
    }
    if (od === 'ask') odno.v.armR0 = 40 + Math.sin(t * 3) * 12
    // Остап ораторствует
    if (os === 'orate' || os === 'stand') {
      const big = os === 'stand' ? 1.4 : 1
      ostap.v.armR0 = 70 * big + Math.sin(t * 2.3) * 40
      ostap.v.armR1 = -10 + Math.sin(t * 1.7) * 20
      ostap.v.armR2 = 40 + Math.sin(t * 2.9) * 30
      ostap.v.armL0 = 40 + Math.sin(t * 1.9 + 1) * 30 * big
      ostap.v.headY = Math.sin(t * 0.6) * 24
    }
    if (os === 'paint') {
      ostap.v.armR0 = 62 + Math.sin(t * 5) * 8
      ostap.v.armR3 = Math.sin(t * 7) * 16
    }
    if (os === 'wipe') ostap.v.armR3 = -30 + Math.sin(t * 3) * 30
    if ((os === 'table' || os === '') && cr === 'enter') {
      // жмёт руку всякому подходящему
      const q = (t - since) % 1.5
      const on = q > 0.6 && q < 1.4
      ostap.v.armR0 = on ? 50 + Math.sin(t * 14) * 6 : 22
      ostap.v.armR2 = on ? 20 : 50
    }
    // граждане входят по одному, подходят к гроссмейстеру, жмут руку и отходят на свои места
    if (cr === 'enter') {
      for (const r of route) {
        const q = t - since - r.delay
        const d = r.d
        if (q < 0) {
          d.root.visible = false
          continue
        }
        d.root.visible = true
        const go = (ax: number, az: number, bx: number, bz: number, a: number) => {
          const e = smooth(a)
          d.root.position.x = ax + (bx - ax) * e
          d.root.position.z = az + (bz - az) * e
          d.v.turn = turnTo(ax, az, bx, bz)
          d.root.position.y = a < 1 ? Math.abs(Math.sin(a * 18)) * 0.03 : 0
        }
        if (q < 1.6) go(DOOR[0] + 1.2, DOOR[1], SHAKE[0], SHAKE[1], q / 1.6)
        else if (q < 2.6) {
          d.root.position.set(SHAKE[0], 0, SHAKE[1])
          d.v.turn = turnTo(SHAKE[0], SHAKE[1], SEAT[0], SEAT[1])
          d.v.armR0 = 52 + Math.sin(t * 14) * 6
          d.v.armR2 = 20
          d.v.bow = 14
        } else if (q < 4.4) {
          d.v.armR0 = 4
          d.v.armR2 = 11
          d.v.bow = 0
          go(SHAKE[0], SHAKE[1], r.spot[0], r.spot[1], (q - 2.6) / 1.8)
        } else {
          d.root.position.set(r.spot[0], 0, r.spot[1])
          d.v.turn = turnTo(r.spot[0], r.spot[1], SEAT[0], SEAT[1])
        }
      }
    }
    if (cr === 'cheer')
      crowd.forEach((d, i) => {
        d.v.armR0 = 140 + Math.sin(t * 6 + i) * 25
        if (Math.sin(t * 3 + i * 1.7) > 0.3) d.say(0.3)
      })
    crowd.forEach((d, i) => {
      d.sway = cr === 'dream' ? 0.8 : 0
      if (cr === 'dream') d.v.headY = Math.sin(t * 0.3 + i) * 30
      else if (cr === '1' || cr === 'vote') d.v.headY = Math.sin(t * 0.4 + i * 1.3) * 10
    })
    // стены: раздвигаются, потом падают наружу; потолок с чердаком уходит вверх
    const q = wallT < 0 ? 0 : t - wallT
    const spread = walls === 'wide' ? smooth(q / 2.5) * 1.6 : walls === 'fall' ? 1.6 : 0
    const fall = walls === 'fall' ? smooth(q / 1.8) : 0
    R.back.position.z = ZB - 0.16 - spread * 1.4
    R.back.rotation.x = -fall * 88 * D2R
    R.left.position.x = X0 - spread * 1.2
    R.left.rotation.z = fall * 80 * D2R
    R.right.position.x = X1 + spread * 1.2
    R.right.rotation.z = -fall * 80 * D2R
    R.ceil.position.y = H + spread * 0.8 + fall * 12
    R.ceil.visible = fall < 0.98
    const gl = R.glow.material
    gl.opacity += ((walls === 'fall' ? 0.85 : walls === 'wide' ? 0.3 : 0) - gl.opacity) * Math.min(1, dt * 1.5)
    // кадры говорящих и глаза
    frame(ostap, 'ostap', os === 'paint' ? { w: 2.2, h: 1.9, dy: 0.25 } : {})
    frame(odno, 'odnoglazy', od === 'read' || od === 'wide' || od === '' ? { w: 1.9, h: 1.6, dy: 0.25 } : {})
    eye.eye.getWorldPosition(eyeP)
    const ev = views.eye
    ev.at = [eyeP.x, eyeP.y - 0.03, eyeP.z]
    ev.yaw = Math.max(-60, Math.min(60, yawOf(odno) + (od === 'wide' ? 26 : 10)))
    ev.pitch = od === 'wide' ? 4 : 30
  })
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  // летний день: солнце бьёт в торцевое окно слева, внутри — рассеянный свет
  day: {
    sky: ['#8aa0b0', '#c8ccc4', '#e8e0cc'],
    sun: { dir: [-0.75, 0.55, 0.35], color: '#fff0d4', power: 2.4 },
    hemi: { sky: '#ece6d6', ground: '#7a6a52', power: 1.7 },
    fog: { color: '#d8ccb0', density: 0.004 },
    exposure: 1.2,
    sat: 0.4,
    ink: '#1e160e',
    paper: '#f0e2c4',
    vignette: 0.5,
  },
  // «Ослепительные перспективы»: свет отовсюду, стены валятся в сияние
  dream: {
    sky: ['#7a9cc8', '#d8e4f0', '#fff4dc'],
    sun: { dir: [0.2, 0.8, 0.5], color: '#fff6e0', power: 3.4 },
    hemi: { sky: '#fff8e8', ground: '#b8a888', power: 2.2 },
    fog: { color: '#fff4dc', density: 0.003 },
    exposure: 1.4,
    sat: 0.5,
    ink: '#2a2014',
    paper: '#fff4dc',
    vignette: 0.3,
  },
}

// ───────────── виды ─────────────

const views: Record<string, View3D> = {
  wide: { at: [-0.6, 1.75, -0.9], w: 8.2, h: 4.6, pitch: 5 },
  walls: { at: [-0.4, 2.4, -2.5], w: 15, h: 9, pitch: 8 },
  table: { at: [TB.x + 0.2, 1.0, TB.z + 0.3], w: 3.6, h: 2.4, pitch: 14 },
  book: { at: [CHAIR[0] + 0.2, 1.0, CHAIR[1] + 0.15], w: 0.8, h: 0.7, yaw: 50, pitch: 22 },
  eye: { at: [CHAIR[0] + 0.05, 1.32, CHAIR[1]], w: 0.5, h: 0.44, yaw: 52, pitch: 4 },
  photos: { at: [-3.45, 2.0, ZB], w: 3.4, h: 2.0, pitch: 3 },
  ledger: { at: [TB.x - 0.95, TB.h + 0.05, TB.z + 0.05], w: 0.62, h: 0.5, yaw: 6, pitch: 52 },
  door: { at: [X1 - 0.6, 1.2, DOOR[1]], w: 3.4, h: 2.6, yaw: -30, pitch: 4 },
  hands: { at: [(SEAT[0] + SHAKE[0]) / 2, 1.15, (SEAT[1] + SHAKE[1]) / 2], w: 2.4, h: 1.8, yaw: -12, pitch: 6 },
  vote: { at: [-0.4, 1.7, -0.3], w: 9.0, h: 4.2, pitch: 8 },
  sign: { at: [TB.x, 2.3, ZB], w: 2.4, h: 1.5, pitch: 2 },
  paint: { at: [TB.x + 0.2, 1.0, TB.z - 0.2], w: 1.9, h: 1.5, pitch: 26 },
  kassa: { at: [ODNO_AT[0] + 0.05, 1.15, ODNO_AT[1]], w: 1.4, h: 1.2, yaw: 18, pitch: 12 },
  money: { at: [SEAT[0] + 0.1, 1.25, SEAT[1] + 0.45], w: 1.9, h: 1.7, yaw: 10, pitch: 6 },
  // говорящие — живые (следуют за куклами)
  ostap: { at: [SEAT[0], 1.25, SEAT[1]], w: 2.4, h: 2.0, pitch: 6 },
  odnoglazy: { at: [CHAIR[0], 1.15, CHAIR[1]], w: 1.9, h: 1.6, pitch: 6 },
  vasyuk: { at: [-2.6, 1.25, 0.0], w: 4.6, h: 3.0, yaw: 18, pitch: 6 },
}

export const shahklub3d: Scene3D = {
  id: 'shahklub',
  title: 'Шахсекция',
  fov: 30,
  shadow: { center: [-0.5, 1.2, -1.0], size: 7.5 },
  cast: [OSTAP_DANDY, ODNOGLAZY, ...VASYUKINTSY],
  defaultTime: 'day',
  times,
  liveViews: true,
  build(k) {
    const R = room(k)
    const F = furniture(k)
    people(k, F, R, shahklub3d.views)
    // окно — тёплый свет; спереди — рассеянный
    const win = new THREE.PointLight(new THREE.Color('#ffe8c0'), 10, 9, 1.3)
    win.position.set(X0 + 0.8, 1.9, -0.95)
    k.root.add(win)
    const fill = new THREE.PointLight(new THREE.Color('#f4ecdc'), 9, 16, 1.1)
    fill.position.set(0.5, 2.6, 3.0)
    k.root.add(fill)
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(shahklub3d.hotspots)) k.ball(0.02, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
  },
  views,
  hotspots: {
    book: [CHAIR[0] + 0.25, 0.98, CHAIR[1] + 0.2],
    photos: [-3.43, 2.0, ZB + 0.02],
    ledger: [TB.x - 0.95, TB.h + 0.06, TB.z + 0.05],
    sign: [TB.x, 2.35, ZB + 0.03],
    kassa: [KASSA[0], KASSA[1] + 0.12, KASSA[2]],
  },
}
