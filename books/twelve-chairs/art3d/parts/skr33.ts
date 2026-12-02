// Глава XXXIII «Изгнание из рая» — её вещи и её постановка на «Скрябине» (сцена steamer) и у пристани (vasyuki).
//
// «Ипполит Матвеевич принял в свои трепещущие руки плоский деревянный ящичек»; «Ящичек открыли. На дне лежала медная
// позеленевшая пластинка с надписью: Этимъ полукресломъ мастеръ Гамбсъ начинаетъ новую партію мебели. 1865 г.
// Санктъ-Петербургъ»; «Тогда Остап приподнял стул и выбросил его далеко за борт»; «Трижды опоясанный медным
// змеем-горынычем стоял геликон… Покачивалась похожая на ухо валторна. Тромбоны стояли в полной боевой готовности»;
// «Пятясь задом, Остап и Воробьянинов потащили транспарант к капитанскому мостику… Общими усилиями транспарант был
// привязан к поручням. Он высился над пассажирской палубой, как экран. В полчаса электротехник подвел к спине
// транспаранта провода и приладил внутри его три лампочки»; «Транспарант осветился… Розовый свет лег на лица»;
// «Вместо сеятеля, разбрасывающего облигации, шкодливая рука Остапа изобразила некий обрубок с сахарной головой
// и тонкими плетьми вместо рук».
//
// Транспарант — короб со светом внутри: рама из реек (та самая, с листом картона, что стояла у светового люка
// в главе XXXII), лист картона с прорезанной фигурой, за прорезями — красная бумага, внутри три лампочки, сзади
// фанерная «спина». Фигура — ровно по роману: обрубок, на нём «сахарная голова» (конус со скруглённой макушкой),
// вместо рук — две тонкие плети. Больше на листе нет ничего. Лист один на обе сцены: transparant().
//
// Постановка на пароходе строится один раз, когда сцене впервые приходит флаг ch33 = 1 (главам XXXI–XXXII она
// не нужна). Свои куклы — только те, кого на пароходе ещё не было (кларнет, геликон, валторна, тромбоны,
// электротехник, начальник тиража, Ипполит Матвеевич на коленях); остальными — концессионерами, завхозом,
// председателем комиссии, пятёркой звукового оформления, населением парохода — она распоряжается теми же куклами,
// что стоят в сцене с глав XXXI–XXXII (их флаги в это время не заданы).

import * as THREE from 'three'
import type { View3D } from '../../../../src/stage3d/diorama'
import { ARMS, doll, type Doll, type Pose } from '../../../../src/stage3d/doll'
import type { DollLook } from '../../../../src/stage3d/doll-parts'
import type { Flags, Kit, V3 } from '../../../../src/stage3d/kit'
import { canvasTex, softDisc, speckle, stains } from '../../../../src/stage3d/textures'
import { ELEKTRIK, GELIKON, IPPOLIT_REGROWN, KLARNET, MUSICIAN, MUSICIAN_2, NACHALNIK, NASELENIE } from '../cast/ch33'
import { Folk } from './folk'
import { gambsChair } from './gambs'
import { brass } from './parade'
import { glintSprite, rod, taper } from './shapes'
import { SK } from './skryabin'
import { SERIF, fitText, inHand } from './town'
import { Walker } from './walker'

const D2R = Math.PI / 180
const { DECK, UP } = SK
const clamp01 = (x: number) => Math.min(1, Math.max(0, x))
const smooth = (a: number, b: number, x: number) => {
  const t = clamp01((x - a) / (b - a))
  return t * t * (3 - 2 * t)
}
/** Поворот куклы, чтобы из (fx, fz) смотреть на (tx, tz). */
const face = (fx: number, fz: number, tx: number, tz: number) => Math.atan2(tx - fx, tz - fz) / D2R

// ═════════════════════════════ транспарант ═════════════════════════════

/** Короб транспаранта (рама — как у листа картона главы XXXII) и лист в нём. */
export const TR = { w: 2.12, h: 1.31, d: 0.26, sheetW: 2.0, sheetH: 1.22 }

type P2 = [number, number]
const FW = 1024
const FH = 625
/** Метры от середины листа → точки холста. */
const fx = (x: number) => ((x + TR.sheetW / 2) / TR.sheetW) * FW
const fy = (y: number) => ((TR.sheetH / 2 - y) / TR.sheetH) * FH

/** Край, вырезанный ножом неумелой рукой: прямые отрезки с дрожью. */
function ragged(pts: P2[], amp: number, seed: number): P2[] {
  let s = seed
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647
  const out: P2[] = []
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i]
    const b = pts[(i + 1) % pts.length]
    const n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.075))
    for (let j = 0; j < n; j++) {
      const t = j / n
      out.push([a[0] + (b[0] - a[0]) * t + (j ? (rnd() - 0.5) * amp : 0), a[1] + (b[1] - a[1]) * t + (j ? (rnd() - 0.5) * amp : 0)])
    }
  }
  return out
}

/** «Некий обрубок»: кривобокая колода без ног, с прямыми плечами. */
const STUMP = ragged(
  [
    [-0.33, -0.5],
    [0.31, -0.52],
    [0.335, -0.3],
    [0.325, -0.1],
    [0.3, 0.0],
    [-0.31, 0.012],
    [-0.345, -0.12],
    [-0.33, -0.32],
  ],
  0.018,
  7,
)
/** «…с сахарной головой»: узкий конус сахарной головы со скруглённой макушкой — стоит на колоде, чуть набок. */
const HEAD = ragged(
  [
    [-0.135, -0.01],
    [0.13, -0.01],
    [0.108, 0.17],
    [0.08, 0.33],
    [0.055, 0.44],
    [0.028, 0.5],
    [-0.012, 0.505],
    [-0.04, 0.455],
    [-0.066, 0.35],
    [-0.1, 0.18],
  ],
  0.012,
  23,
)
/** «…и тонкими плетьми вместо рук»: осевые линии двух плетей (от плеча к концу). */
const WHIPS: P2[][] = [
  [
    [-0.31, -0.07],
    [-0.45, 0.02],
    [-0.58, 0.16],
    [-0.71, 0.2],
    [-0.83, 0.11],
    [-0.91, -0.06],
  ],
  [
    [0.3, -0.06],
    [0.44, -0.1],
    [0.57, -0.03],
    [0.69, -0.15],
    [0.79, -0.32],
    [0.91, -0.4],
  ],
].map((pts) => new THREE.CatmullRomCurve3(pts.map(([x, y]) => new THREE.Vector3(x, y, 0))).getPoints(44).map((v) => [v.x, v.y] as P2))

function poly(ctx: CanvasRenderingContext2D, pts: P2[]): void {
  ctx.beginPath()
  pts.forEach(([x, y], i) => (i ? ctx.lineTo(fx(x), fy(y)) : ctx.moveTo(fx(x), fy(y))))
  ctx.closePath()
}

/** Плеть: от плеча (w0, м) к концу (w1, м). */
function whip(ctx: CanvasRenderingContext2D, pts: P2[], w0: number, w1: number): void {
  ctx.lineCap = 'round'
  for (let i = 1; i < pts.length; i++) {
    const t = i / (pts.length - 1)
    ctx.lineWidth = ((w0 + (w1 - w0) * t) / TR.sheetW) * FW
    ctx.beginPath()
    ctx.moveTo(fx(pts[i - 1][0]), fy(pts[i - 1][1]))
    ctx.lineTo(fx(pts[i][0]), fy(pts[i][1]))
    ctx.stroke()
  }
}

/** Вся фигура одной краской (она же маска прорезей). */
function figure(ctx: CanvasRenderingContext2D, color: string, o: { body?: boolean; whips?: boolean } = {}): void {
  ctx.fillStyle = color
  ctx.strokeStyle = color
  if (o.body ?? true) {
    poly(ctx, STUMP)
    ctx.fill()
    poly(ctx, HEAD)
    ctx.fill()
  }
  if (o.whips ?? true) for (const w of WHIPS) whip(ctx, w, 0.034, 0.014)
}

/** Лист картона, каким его привезли из Нижнего: серо-жёлтый, в пятнах. */
function cardboard(ctx: CanvasRenderingContext2D, w: number, h: number, rnd: () => number): void {
  ctx.fillStyle = '#cbbd9c'
  ctx.fillRect(0, 0, w, h)
  stains(ctx, w, h, rnd, 14, 0.12, 0.35)
  speckle(ctx, w, h, rnd, 2600, 0.07)
}

/**
 * Лист транспаранта: make — в работе (всё размечено углём, обрубок и голова уже вырезаны, плети ещё нет);
 * dark — готовый и тёмный (в прорезях красная бумага); lit — светится изнутри (три лампочки за бумагой).
 */
export function transparantTex(state: 'make' | 'dark' | 'lit'): THREE.CanvasTexture {
  return canvasTex(`skr33-trans:${state}`, FW, FH, (ctx, w, h, rnd) => {
    const outline = (a: number) => {
      ctx.strokeStyle = `rgba(42,34,28,${a})`
      ctx.lineWidth = 3
      ctx.lineJoin = 'round'
      poly(ctx, STUMP)
      ctx.stroke()
      poly(ctx, HEAD)
      ctx.stroke()
    }
    if (state === 'make') {
      cardboard(ctx, w, h, rnd)
      // вспомогательные линии углём: ось и «земля», первая неудачная голова, плети — пока только намечены
      ctx.strokeStyle = 'rgba(52,44,38,0.5)'
      ctx.lineWidth = 2
      ctx.setLineDash([10, 8])
      ctx.beginPath()
      ctx.moveTo(fx(0), fy(0.58))
      ctx.lineTo(fx(0), fy(-0.58))
      ctx.moveTo(fx(-0.96), fy(-0.52))
      ctx.lineTo(fx(0.96), fy(-0.52))
      ctx.stroke()
      ctx.setLineDash([])
      ctx.strokeStyle = 'rgba(52,44,38,0.62)'
      ctx.lineWidth = 4
      for (const wp of WHIPS) {
        ctx.beginPath()
        wp.forEach(([x, y], i) => (i ? ctx.lineTo(fx(x), fy(y)) : ctx.moveTo(fx(x), fy(y))))
        ctx.stroke()
      }
      // вырезанное: за листом — тёмное нутро короба
      figure(ctx, '#2a211b', { whips: false })
      outline(0.75)
      return
    }
    if (state === 'dark') {
      cardboard(ctx, w, h, rnd)
      // тень от кромки картона на бумаге, потом сама бумага
      figure(ctx, '#5a2222')
      ctx.save()
      ctx.translate(1.5, 2.5)
      figure(ctx, '#a8363a')
      ctx.restore()
      // бумага морщит: светлые и тёмные разводы только по прорезям
      const fig = document.createElement('canvas')
      fig.width = w
      fig.height = h
      const f = fig.getContext('2d')!
      for (let i = 0; i < 60; i++) {
        f.fillStyle = i % 2 ? `rgba(255,170,150,${0.05 + rnd() * 0.08})` : `rgba(60,10,10,${0.05 + rnd() * 0.1})`
        f.beginPath()
        f.ellipse(rnd() * w, rnd() * h, 12 + rnd() * 50, 6 + rnd() * 22, rnd() * 3, 0, Math.PI * 2)
        f.fill()
      }
      f.globalCompositeOperation = 'destination-in'
      f.drawImage(mask(w, h), 0, 0)
      ctx.drawImage(fig, 0, 0)
      outline(0.5)
      return
    }
    // светится: картон против света — чёрный, по кромкам листа и швам сочится свет
    ctx.fillStyle = '#0d0907'
    ctx.fillRect(0, 0, w, h)
    const bulbs: P2[] = [
      [-0.62, 0.02],
      [0, -0.06],
      [0.62, -0.04],
    ]
    for (const [bx, by] of bulbs) {
      const g = ctx.createRadialGradient(fx(bx), fy(by), 0, fx(bx), fy(by), 0.34 * (FW / TR.sheetW))
      g.addColorStop(0, 'rgba(120,36,28,0.2)')
      g.addColorStop(1, 'rgba(60,12,10,0)')
      ctx.fillStyle = g
      ctx.fillRect(0, 0, w, h)
    }
    ctx.strokeStyle = 'rgba(255,120,96,0.16)'
    ctx.lineWidth = 2
    ctx.strokeRect(1, 1, w - 2, h - 2)
    // прорези: красная бумага, за ней — три лампочки (у ламп бумага выгорает добела)
    const fig = document.createElement('canvas')
    fig.width = w
    fig.height = h
    const f = fig.getContext('2d')!
    f.fillStyle = '#b02a26'
    f.fillRect(0, 0, w, h)
    for (const [bx, by] of bulbs) {
      const g = f.createRadialGradient(fx(bx), fy(by), 0, fx(bx), fy(by), 0.6 * (FW / TR.sheetW))
      g.addColorStop(0, 'rgba(255,226,198,1)')
      g.addColorStop(0.08, 'rgba(255,176,148,0.95)')
      g.addColorStop(0.28, 'rgba(236,84,70,0.7)')
      g.addColorStop(1, 'rgba(190,40,36,0)')
      f.fillStyle = g
      f.fillRect(0, 0, w, h)
    }
    f.globalCompositeOperation = 'destination-in'
    f.drawImage(mask(w, h), 0, 0)
    ctx.save()
    ctx.shadowColor = 'rgba(255,72,60,0.85)'
    ctx.shadowBlur = 22
    ctx.drawImage(fig, 0, 0)
    ctx.restore()
    ctx.drawImage(fig, 0, 0)
  })
}

/** Маска прорезей: фигура белым по прозрачному. */
function mask(w: number, h: number): HTMLCanvasElement {
  const m = document.createElement('canvas')
  m.width = w
  m.height = h
  figure(m.getContext('2d')!, '#ffffff')
  return m
}

export interface Transparant {
  /** Начало — середина нижней кромки переда; лист — в плоскости XY, лицом к +Z; короб уходит к −Z. */
  root: THREE.Group
  set(state: 'make' | 'dark' | 'lit'): void
}

/** Транспарант: короб из реек и фанеры, лист картона с фигурой. */
export function transparant(k: Kit, parent?: THREE.Object3D): Transparant {
  const root = k.group(0, 0, 0, { parent })
  const body = k.group(0, 0, 0, { parent: root })
  const lath = k.mat('#8a6a46', { rough: 0.8 })
  const ply = k.mat('#b09a70', { rough: 0.85 })
  const { w, h, d } = TR
  for (const [bw, bh, x, y] of [
    [w, 0.06, 0, 0],
    [w, 0.06, 0, h - 0.06],
    [0.06, h - 0.12, -(w - 0.06) / 2, 0.06],
    [0.06, h - 0.12, (w - 0.06) / 2, 0.06],
  ] as const)
    k.box(bw, bh, 0.04, lath, x, y, -0.02, { parent: body })
  // короб: низ, верх, боковины, фанерная спина с поперечиной
  k.box(w - 0.004, 0.012, d - 0.04, ply, 0, 0.001, -(d + 0.04) / 2, { parent: body })
  k.box(w - 0.004, 0.012, d - 0.04, ply, 0, h - 0.013, -(d + 0.04) / 2, { parent: body })
  for (const s of [-1, 1]) k.box(0.012, h - 0.03, d - 0.04, ply, s * (w / 2 - 0.008), 0.015, -(d + 0.04) / 2, { parent: body })
  k.box(w, h, 0.012, ply, 0, 0, -d - 0.006, { parent: body })
  k.box(w, 0.05, 0.03, lath, 0, h / 2, -d - 0.027, { parent: body, cast: false })
  k.bake(body)
  const cy = h / 2
  const sheet = (state: 'make' | 'dark') => k.plane(TR.sheetW, TR.sheetH, k.mat('#ffffff', { map: transparantTex(state), rough: 0.95 }), 0, cy, 0.004, { parent: root })
  const make = sheet('make')
  const dark = sheet('dark')
  const lit = new THREE.Mesh(new THREE.PlaneGeometry(TR.sheetW, TR.sheetH), new THREE.MeshBasicMaterial({ map: transparantTex('lit'), fog: false, toneMapped: false }))
  lit.position.set(0, cy, 0.0055)
  root.add(lit)
  const set = (state: 'make' | 'dark' | 'lit') => {
    make.visible = state === 'make'
    dark.visible = state === 'dark'
    lit.visible = state === 'lit'
  }
  set('dark')
  return { root, set }
}

// ═════════════════════════════ ящичек и пластинка ═════════════════════════════

/** «Медная позеленевшая пластинка с надписью» — четыре строки, старой орфографией. */
function gambsPlateTex(): THREE.CanvasTexture {
  return canvasTex('skr33-gambs', 512, 288, (ctx, w, h, rnd) => {
    const g = ctx.createLinearGradient(0, 0, w, h)
    g.addColorStop(0, '#9a7c3c')
    g.addColorStop(0.5, '#b08c44')
    g.addColorStop(1, '#84682e')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    // зелень: пятнами, гуще по краям и в углах
    for (let i = 0; i < 70; i++) {
      const edge = rnd() < 0.6
      const x = edge ? (rnd() < 0.5 ? rnd() * 60 : w - rnd() * 60) : rnd() * w
      const y = edge ? rnd() * h : rnd() < 0.5 ? rnd() * 40 : h - rnd() * 40
      const r = 8 + rnd() * 34
      const gr = ctx.createRadialGradient(x, y, 0, x, y, r)
      gr.addColorStop(0, `rgba(74,128,104,${0.3 + rnd() * 0.35})`)
      gr.addColorStop(1, 'rgba(74,128,104,0)')
      ctx.fillStyle = gr
      ctx.fillRect(x - r, y - r, r * 2, r * 2)
    }
    stains(ctx, w, h, rnd, 8, 0.16, 0.25)
    ctx.strokeStyle = 'rgba(40,30,12,0.7)'
    ctx.lineWidth = 3
    ctx.strokeRect(12, 12, w - 24, h - 24)
    ctx.lineWidth = 1
    ctx.strokeRect(18, 18, w - 36, h - 36)
    // винты по углам
    for (const [x, y] of [
      [30, 30],
      [w - 30, 30],
      [30, h - 30],
      [w - 30, h - 30],
    ]) {
      ctx.fillStyle = '#5a4620'
      ctx.beginPath()
      ctx.arc(x, y, 6, 0, Math.PI * 2)
      ctx.fill()
      ctx.strokeStyle = '#2a200c'
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.moveTo(x - 4, y - 3)
      ctx.lineTo(x + 4, y + 3)
      ctx.stroke()
    }
    const ink = '#2c200c'
    fitText(ctx, 'Этимъ полукресломъ', w / 2, 76, 42, w - 96, { font: SERIF, weight: 700, italic: true, color: ink })
    fitText(ctx, 'мастеръ Гамбсъ', w / 2, 126, 44, w - 120, { font: SERIF, weight: 700, italic: true, color: ink })
    fitText(ctx, 'начинаетъ новую партію мебели.', w / 2, 176, 32, w - 80, { font: SERIF, weight: 600, italic: true, color: ink })
    fitText(ctx, '1865 г. Санктъ-Петербургъ.', w / 2, 232, 30, w - 110, { font: SERIF, weight: 600, color: ink, ls: 0.04 })
  })
}

/** «Плоский деревянный ящичек»: 22 × 13 × 3,6 см, крышка на шпеньках. Начало — середина дна. */
function flatBox(k: Kit, parent: THREE.Object3D, open: boolean): THREE.Group {
  const g = k.group(0, 0, 0, { parent })
  const wood = k.mat('#7a5a34', { rough: 0.7 })
  const dark = k.mat('#4e3820', { rough: 0.8 })
  const W = 0.22
  const Dp = 0.13
  const Hh = 0.036
  k.box(W, 0.006, Dp, wood, 0, 0, 0, { parent: g, cast: false })
  for (const s of [-1, 1]) {
    k.box(W, Hh - 0.006, 0.008, wood, 0, 0.006, s * (Dp / 2 - 0.004), { parent: g, cast: false })
    k.box(0.008, Hh - 0.006, Dp - 0.016, dark, s * (W / 2 - 0.004), 0.006, 0, { parent: g, cast: false })
  }
  if (!open) {
    k.box(W + 0.004, 0.006, Dp + 0.004, wood, 0, Hh, 0, { parent: g })
    return g
  }
  // открыт: крышка лежит рядом, на дне — пластинка мастера Гамбса
  k.box(W + 0.004, 0.006, Dp + 0.004, wood, W + 0.03, 0, 0.012, { parent: g, ry: -9 })
  k.box(W - 0.02, 0.003, Dp - 0.02, dark, 0, 0.006, 0, { parent: g, cast: false })
  // (пластинка чуть светится сама: в каюте полутемно, а надпись надо прочесть)
  const tex = gambsPlateTex()
  const brassM = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.5, metalness: 0.1, emissive: new THREE.Color('#ffffff'), emissiveMap: tex, emissiveIntensity: 0.34 })
  const plate = k.plane(0.19, 0.107, brassM, 0, 0.0125, 0, { parent: g, rx: -90 })
  plate.receiveShadow = true
  return g
}

// ═════════════════════════════ медь оркестра ═════════════════════════════

/** «Трижды опоясанный медным змеем-горынычем… геликон»: три витка вокруг корпуса и раструб над плечом. */
function helicon3(k: Kit, torso: THREE.Object3D, s: number, R: number): THREE.Group {
  const g = k.group(0, 0.2 * s, 0, { parent: torso })
  const m = brass(k)
  for (let i = 0; i < 3; i++) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(R + 0.03 + i * 0.012, 0.034 * s - i * 0.004, 8, 30), m)
    // сперва кольцо ложится вокруг корпуса, потом наклоняется перевязью — от левого плеча к правому боку
    ring.rotation.order = 'ZXY'
    ring.rotation.set(Math.PI / 2 - 0.16, 0, -0.5)
    ring.position.set(0.01 * i, (i - 1) * 0.085 * s, 0)
    ring.castShadow = true
    g.add(ring)
  }
  // раструб — над левым плечом, вперёд и вверх
  const bell = k.lathe(
    [
      [0.034 * s, 0],
      [0.05 * s, 0.1 * s],
      [0.085 * s, 0.2 * s],
      [0.15 * s, 0.28 * s],
      [0.23 * s, 0.32 * s],
      [0.26 * s, 0.325 * s],
    ],
    m,
    (R + 0.02) * 0.82,
    0.2 * s,
    -0.06 * s,
    { parent: g, rx: 38, rz: -14 },
  )
  bell.castShadow = true
  // мундштучная трубка к губам и вентили
  taper(k, [[-0.05 * s, 0.06 * s, R * 0.8], [-0.03 * s, 0.2 * s, R * 0.78], [0, 0.29 * s, 0.12 * s]], 0.011 * s, m, { parent: g, seg: 12, sides: 6, cast: false })
  for (let i = 0; i < 3; i++) k.cyl(0.014 * s, 0.014 * s, 0.09 * s, m, -0.1 * s + i * 0.035 * s, -0.02 * s, R * 0.84, { parent: g, seg: 8, cast: false })
  return g
}

/** «Покачивалась похожая на ухо валторна»: улитка в два завитка и раструб-мочка. В руке (ось — вверх). */
function valtorna(k: Kit, hand: THREE.Object3D, s: number): THREE.Group {
  const g = k.group(0, -0.04 * s, 0.07 * s, { parent: hand })
  const m = brass(k)
  for (const [r, t] of [
    [0.125, 0.016],
    [0.085, 0.014],
    [0.05, 0.012],
  ] as const) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(r * s, t * s, 7, 24), m)
    ring.castShadow = true
    g.add(ring)
  }
  // раструб — книзу и назад, как мочка уха
  k.lathe([[0.016 * s, 0], [0.03 * s, 0.07 * s], [0.07 * s, 0.13 * s], [0.12 * s, 0.16 * s], [0.14 * s, 0.165 * s]], m, 0.08 * s, -0.13 * s, 0, { parent: g, rz: 150 })
  // мундштучная трубка — вверх, к губам
  rod(k, [-0.11 * s, 0.05 * s, 0], [-0.13 * s, 0.24 * s, 0.02 * s], 0.007 * s, m, g, 5)
  return g
}

/** «Тромбоны стояли в полной боевой готовности»: кулиса вперёд, раструб у плеча. В руке (ось — вперёд, +Z). */
function trombone(k: Kit, hand: THREE.Object3D, s: number): THREE.Group {
  const g = k.group(0, -0.05 * s, 0.03 * s, { parent: hand })
  const m = brass(k)
  const L = 0.74 * s
  for (const y of [0, 0.075 * s]) rod(k, [0, y, -0.18 * s], [0, y, L], 0.0085 * s, m, g, 6)
  const bend = new THREE.Mesh(new THREE.TorusGeometry(0.0375 * s, 0.0085 * s, 6, 10, Math.PI), m)
  bend.position.set(0, 0.0375 * s, L)
  // дуга тора (в его плоскости XY, выпуклостью к +Y) — в плоскость YZ, выпуклостью вперёд
  bend.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, 0, 1), new THREE.Vector3(1, 0, 0)))
  g.add(bend)
  // раструб — назад-вбок, над плечом
  rod(k, [0, 0.075 * s, -0.18 * s], [0.07 * s, 0.11 * s, -0.4 * s], 0.01 * s, m, g, 6)
  const bell = k.lathe([[0.012 * s, 0], [0.022 * s, 0.14 * s], [0.05 * s, 0.26 * s], [0.1 * s, 0.33 * s], [0.115 * s, 0.335 * s]], m, 0.07 * s, 0.11 * s, -0.4 * s, { parent: g, rx: 84, rz: 2 })
  bell.castShadow = true
  k.cyl(0.012 * s, 0.006 * s, 0.05 * s, m, 0, 0, -0.2 * s, { parent: g, rx: -90, seg: 6, cast: false })
  return g
}

/** Кларнет задиры: чёрная трубка в серебряных кольцах и клапанах, раструб книзу. В руке (ось — вниз). */
function clarinet(k: Kit, hand: THREE.Object3D, s: number): THREE.Group {
  const g = k.group(0, -0.05 * s, 0.03 * s, { parent: hand })
  const black = k.mat('#161210', { rough: 0.35 })
  const silver = k.mat('#c8ccd0', { rough: 0.25, metal: 0.85 })
  k.cyl(0.0115 * s, 0.0125 * s, 0.56 * s, black, 0, -0.46 * s, 0, { parent: g, seg: 9 })
  k.lathe([[0.0125 * s, 0], [0.018 * s, 0.03 * s], [0.03 * s, 0.07 * s]], black, 0, -0.46 * s, 0, { parent: g, rx: 180 })
  for (const y of [-0.42, -0.3, -0.18, -0.06]) k.cyl(0.0135 * s, 0.0135 * s, 0.012 * s, silver, 0, y * s, 0, { parent: g, seg: 9, cast: false })
  for (let i = 0; i < 6; i++) k.ball(0.007 * s, silver, 0, (-0.38 + i * 0.05) * s, 0.013 * s, { parent: g, seg: 6, cast: false })
  k.cyl(0.006 * s, 0.01 * s, 0.07 * s, black, 0, 0.1 * s, 0, { parent: g, seg: 7, cast: false })
  return g
}

// ═════════════════════════════ постановка на пароходе ═════════════════════════════

export interface Act {
  d: Doll
  w: Walker
  st: string
  t0: number
}

/**
 * Куклы сцены steamer, которыми распоряжается глава XXXIII. У каждой есть хозяин — глава XXXI или XXXII: он ставит
 * и прячет куклу по своим флагам. Концессионеров хозяева прячут сами при любом незнакомом значении флагов ostap и ipp
 * (глава XXXIII тут же ставит их по-своему); остальных, уходя, прячет эта глава — если кукла не занята у хозяина.
 */
export interface Crew33 {
  /** Остап босой (кукла главы XXXII) и в башмаках (кукла главы XXXI). */
  ostapB: Act
  ostapD: Act
  /** Ипполит Матвеевич главы XXXII (усы ему даёт флаг ix = regrown) и его двойник с усами — на нём прыщ. */
  ipp: Act
  ippTwin: Doll
  /** Галкин, Палкин, Малкин, Чалкин и Залкинд со своими принадлежностями. */
  zvuk: Act[]
  zav: Act
  predkom: Act
  /** Первый ряд толпы на пассажирской палубе: машинистки, члены комиссии, курьер, вахтенный, колумбовцы. */
  crowd: { a: Act; busy(f: Flags): boolean }[]
  /** Чьих ходоков уже ведут главы XXXI–XXXII (их здесь не обновлять второй раз). */
  driven: Set<Act>
  /** Текущее время суток сцены. */
  time(): string
  /** Корпус парохода: он покачивается на ходу, и всё, что лежит на палубе и привязано к поручням, качается с ним. */
  ship: THREE.Object3D
}

const STAND: Pose = { sit: false, legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], bow: 0, lean: 0, twist: 0, armL: ARMS.down, armR: ARMS.down, head: [0, 0, 0] }
const sitP = (seat: number, o: Pose = {}): Pose => ({ sit: true, seat, bow: 4, armL: ARMS.lap, armR: ARMS.lap, head: [0, 0, 0], ...o })

/** Место, где концессионеры делают транспарант (верхняя палуба, правый борт, у светового люка салона). */
const WORK: [number, number] = [-16.0, 2.3]
/** Путь транспаранта к мостику (x, z): мимо шлюпки, трубы и рубки. */
const DRAG: [number, number][] = [
  [WORK[0], WORK[1]],
  [-11.6, 1.2],
  [-6.0, 1.1],
  [-3.4, 2.7],
  [5.4, 2.95],
  [11.8, 2.95],
  [14.3, 2.75],
]
const DRAG_LEN: number[] = [0]
for (let i = 1; i < DRAG.length; i++) DRAG_LEN.push(DRAG_LEN[i - 1] + Math.hypot(DRAG[i][0] - DRAG[i - 1][0], DRAG[i][1] - DRAG[i - 1][1]))
const DRAG_END = DRAG_LEN[DRAG_LEN.length - 1]
/** Точка пути на длине s и направление хода. */
function along(s: number): { x: number; z: number; tx: number; tz: number } {
  const q = Math.min(DRAG_END, Math.max(0, s))
  let i = 1
  while (i < DRAG.length - 1 && DRAG_LEN[i] < q) i++
  const a = DRAG[i - 1]
  const b = DRAG[i]
  const len = DRAG_LEN[i] - DRAG_LEN[i - 1]
  const t = (q - DRAG_LEN[i - 1]) / len
  return { x: a[0] + (b[0] - a[0]) * t, z: a[1] + (b[1] - a[1]) * t, tx: (b[0] - a[0]) / len, tz: (b[1] - a[1]) / len }
}

/** Мостик: передние поручни (на них — транспарант), места у «скрижали». */
const BX = SK.BRIDGE.x1
const MOUNT: V3 = [BX - 0.01, UP + 1.075, 0]
/** Корма главной палубы: середина дуги кормовой скамьи. */
const benchSeat = (i: number): [number, number, number] => {
  const a = -Math.PI / 2 + (i / 8) * Math.PI
  const x = -21.8 - Math.cos(a) * 3.05
  const z = Math.sin(a) * 3.05
  return [x, z, Math.atan2(-21.0 - x, -z) / D2R]
}

/** Толпа на пассажирской палубе (нос): x, z, высота над палубой. */
function bowSlots(): V3[] {
  const out: V3[] = []
  for (const x of [17.15, 17.75]) for (let z = -1.4; z <= 1.95; z += 0.56) out.push([x, 0, z])
  for (const x of [18.55, 19.15, 19.75, 20.35]) for (const z of [1.68, 2.24]) out.push([x, 0, z])
  for (const x of [19.65, 20.25, 20.8]) for (const z of [-1.68, -2.24]) out.push([x, 0, z])
  // на сложенных крышках трюма
  for (const z of [-1.8, -2.5, -3.2]) out.push([18.95, 0.25, z])
  for (const z of [-1.9, -1.3, -0.7, 0.7, 1.3, 1.9]) out.push([21.35, 0, z])
  for (const z of [-1.55, -0.95, 0.95, 1.55]) out.push([21.95, 0, z])
  for (const z of [-1.15, -0.55, 0.55, 1.15]) out.push([22.6, 0, z])
  for (const z of [-0.75, 0, 0.75]) out.push([23.25, 0, z])
  return out
}

export function chapter33(k: Kit, views: Record<string, View3D>, hot: Record<string, V3>, C: Crew33): { apply(f: Flags): void } {
  let clock = 0
  let f: Flags = {}
  const was: Record<string, string> = {}
  const changed = (key: string, v: string): boolean => {
    if (was[key] === v) return false
    was[key] = v
    return true
  }
  /** Чьих ходоков ведёт эта глава. */
  const walking = new Set<Act>()
  const mk = (look: DollLook): Act => {
    const d = doll(k, look, 0, 0, STAND)
    d.root.visible = false
    const a = { d, w: new Walker(d), st: '', t0: 0 }
    walking.add(a)
    return a
  }
  const own = (a: Act) => {
    if (!C.driven.has(a)) walking.add(a)
  }
  const at = (a: Act, p: V3, turn: number, pose: Pose) => {
    own(a)
    a.w.active = false
    if (a.d.root.parent !== k.root) k.root.add(a.d.root)
    a.d.root.visible = true
    a.d.root.position.set(p[0], p[1], p[2])
    a.d.root.rotation.set(0, 0, 0)
    a.d.v.turn = turn
    a.d.set({ ...STAND, ...pose })
    a.t0 = clock
  }
  const go = (a: Act, path: V3[], speed: number, end: { turn?: number; pose?: Pose; hide?: boolean } = {}, pose: Pose = STAND, o: { hop?: number; delay?: number } = {}) => {
    own(a)
    if (a.d.root.parent !== k.root) k.root.add(a.d.root)
    a.d.root.visible = true
    a.d.root.rotation.set(0, 0, 0)
    a.d.set({ ...STAND, ...pose })
    a.w.start(path, speed, o.delay ?? 0, { hop: o.hop ?? 0.03, roll: 0.06 })
    a.w.done = () => {
      if (end.turn !== undefined) a.d.v.turn = end.turn
      a.d.set({ ...STAND, ...(end.pose ?? pose) })
      if (end.hide) a.d.root.visible = false
    }
    a.t0 = clock
  }
  const hide = (a: Act) => {
    a.w.active = false
    a.d.root.visible = false
  }
  const here = (a: Act): V3 => [a.d.root.position.x, a.d.root.position.y, a.d.root.position.z]

  const { ostapB, ostapD, ipp, zvuk, zav, predkom } = C
  const s0 = 1.85 / 1.75

  // ───────────── вещи ─────────────

  // (всё неподвижное — в осях парохода: иначе палуба на качке «проглатывает» то, что на ней лежит)
  const things = k.group(0, 0, 0, { parent: C.ship })

  // ящичек: в руке у Остапа, в руках у Ипполита Матвеевича, открытый — на кожаном диване
  const boxO = flatBox(k, inHand(k, ostapB.d, 'R', 0, -0.07, 0.07, [20, 0, 0]), false)
  boxO.parent!.visible = false
  const boxI = flatBox(k, inHand(k, ipp.d, 'R', 0.1, -0.06, 0.08, [70, 0, 0]), false)
  boxI.parent!.visible = false
  const SOFA: V3 = [-8.12, DECK + 0.02 + 0.424, 0.5]
  const boxOpen = flatBox(k, things, true)
  boxOpen.position.set(SOFA[0], SOFA[1], SOFA[2])
  boxOpen.visible = false

  // стул летит за борт
  const fly = gambsChair(k, 0, 0, 0, { ripped: true })
  fly.cushion.removeFromParent()
  k.bake(fly.group)
  fly.group.visible = false
  const CH: V3 = [-20.3, UP, -1.6]
  const foamMap = softDisc('#dfe8ea', 'skr33-splash')
  const rings = Array.from({ length: 5 }, () => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: foamMap, transparent: true, opacity: 0, depthWrite: false, fog: true }))
    k.root.add(s)
    return s
  })
  const dust = Array.from({ length: 4 }, () => k.puff('#b8a888', 0.4, CH[0], UP + 0.6, CH[2], 0))
  for (const p of dust) p.material.depthWrite = false
  let dustP = -1
  k.fx('dust', 2.6, (p) => (dustP = p < 1 ? p : -1))
  const SPLASH: V3 = [-21.2, 0.05, -10.4]
  let splashT = -1
  k.fx('splash', 4.5, (p) => (splashT = p < 1 ? p : -1))

  // береговой маячок и «золотой столбик» на воде
  const beacon = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDisc('#ffd27a', 'skr33-beacon'), transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }))
  k.root.add(beacon)
  const colTex = canvasTex('skr33-column', 64, 512, (ctx, w, h, rnd) => {
    ctx.clearRect(0, 0, w, h)
    for (let i = 0; i < 520; i++) {
      const y = rnd() * h
      const u = y / h
      const spread = (0.16 + u * 0.5) * w * 0.5
      const x = w / 2 + (rnd() - 0.5) * spread * 2
      ctx.fillStyle = `rgba(255,196,84,${(0.3 + rnd() * 0.6) * (1 - u * 0.55)})`
      ctx.fillRect(x, y, 1.5 + rnd() * 6, 1 + rnd() * 1.2)
    }
  })
  const column = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: colTex, transparent: true, opacity: 0.9, depthWrite: false, fog: false, blending: THREE.AdditiveBlending }))
  column.rotation.order = 'YXZ'
  column.renderOrder = 2
  k.root.add(column)
  beacon.visible = column.visible = false
  let beaconT0 = 0
  let flash = -1
  k.fx('beacon', 2.2, (p) => (flash = p < 1 ? p : -1))

  // прыщ: «отливало теперь перламутром, закатной вишней и синькой»
  const pimples: THREE.Group[] = []
  const pimple = (d: Doll) => {
    const g = k.group(0.078 * s0, -0.012 * s0, 0.083 * s0, { parent: d.head })
    k.ball(0.015 * s0, k.mat('#3e5a9a', { rough: 0.5 }), 0, 0, -0.004 * s0, { parent: g, scale: [1.25, 1.25, 0.6], seg: 10, cast: false })
    k.ball(0.0125 * s0, k.mat('#b0223a', { rough: 0.3 }), 0, 0, 0.002 * s0, { parent: g, seg: 10, cast: false })
    k.ball(0.0052 * s0, k.mat('#f4ece4', { rough: 0.12, metal: 0.3 }), 0.004 * s0, 0.004 * s0, 0.012 * s0, { parent: g, seg: 8, cast: false })
    g.visible = false
    pimples.push(g)
  }
  pimple(C.ippTwin)

  // Ипполит Матвеевич на коленях — своя кукла: её основание уложено назад, как ноги стоящего на коленях
  const ippK = mk(IPPOLIT_REGROWN)
  k.talker('ipp', ippK.d)
  pimple(ippK.d)
  for (const c of ippK.d.pelvis.children) if (c instanceof THREE.LOD) c.rotation.x = 1.12

  // ── транспарант, его мастерская и мостик ──
  const T = transparant(k, C.ship)
  T.root.visible = false
  const bq = new THREE.Quaternion()
  const bm = new THREE.Matrix4()
  const ex = new THREE.Vector3()
  const ey = new THREE.Vector3()
  const ez = new THREE.Vector3()
  const mid = new THREE.Vector3()
  /** Положить транспарант: fr — середина переднего (по ходу) торца, re — заднего; лист смотрит вверх. */
  const layT = (fr: THREE.Vector3, re: THREE.Vector3) => {
    ex.copy(fr).sub(re).normalize()
    ey.set(0, 1, 0).cross(ex).normalize()
    ez.copy(ex).cross(ey)
    bm.makeBasis(ex, ey, ez)
    bq.setFromRotationMatrix(bm)
    T.root.quaternion.copy(bq)
    mid.copy(fr).add(re).multiplyScalar(0.5)
    T.root.position.copy(mid).addScaledVector(ey, -TR.h / 2).addScaledVector(ez, TR.d)
  }
  const pF = new THREE.Vector3()
  const pR = new THREE.Vector3()
  const flatT = () => layT(pF.set(WORK[0] + TR.w / 2, UP + 0.1, WORK[1]), pR.set(WORK[0] - TR.w / 2, UP + 0.1, WORK[1]))
  // мастерская: бруски под коробом, банки с краской, кисти, клей, обрезки — и вырезанная «сахарная голова»
  const shop = k.group(0, UP, 0, { parent: C.ship })
  const lathM = k.mat('#8a6a46', { rough: 0.8 })
  for (const dx of [-0.7, 0.7]) k.box(0.07, 0.09, 1.5, lathM, WORK[0] + dx, 0, WORK[1], { parent: shop })
  const tin = k.mat('#8a8e8e', { rough: 0.4, metal: 0.6 })
  const cans: [number, number, string][] = [
    [-17.55, 3.2, '#b8281c'],
    [-17.3, 3.38, '#efe8dc'],
    [-17.78, 3.42, '#1c1a18'],
  ]
  for (const [x, z, c] of cans) {
    k.cyl(0.075, 0.075, 0.13, tin, x, 0, z, { parent: shop, seg: 12 })
    k.cyl(0.068, 0.068, 0.006, k.mat(c, { rough: 0.5 }), x, 0.118, z, { parent: shop, seg: 12, cast: false })
  }
  for (const [x, z, r] of [
    [-17.1, 3.15, 20],
    [-17.45, 3.02, -35],
  ] as const) {
    const b = k.group(x, 0.012, z, { parent: shop, ry: r })
    k.cyl(0.011, 0.011, 0.26, k.mat('#8a6a46', { rough: 0.6 }), 0, 0, 0, { parent: b, rx: 90, seg: 6, cast: false })
    k.box(0.04, 0.02, 0.07, k.mat('#b8281c', { rough: 0.9 }), 0, -0.01, 0.29, { parent: b, cast: false })
  }
  // обрезки картона: конус головы и колода
  const scrap = k.mat('#c4b592', { rough: 0.95, side: THREE.DoubleSide })
  const shapeOf = (pts: P2[]) => new THREE.ShapeGeometry(new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y))))
  for (const [pts, x, z, r] of [
    [HEAD, -14.35, 1.45, 0.5],
    [STUMP, -14.55, 3.3, -0.35],
  ] as const) {
    const mesh = new THREE.Mesh(shapeOf(pts as P2[]), scrap)
    mesh.rotation.set(-Math.PI / 2, 0, r)
    mesh.position.set(x, 0.008 + (r > 0 ? 0 : 0.004), z)
    mesh.receiveShadow = true
    shop.add(mesh)
  }
  k.bake(shop)
  shop.visible = false
  // фонарь «летучая мышь» у короба — для ночной работы
  const bat = k.group(-17.05, UP, 1.35, { parent: C.ship })
  const iron = k.mat('#2a2826', { rough: 0.5, metal: 0.5 })
  k.cyl(0.07, 0.085, 0.07, iron, 0, 0, 0, { parent: bat, seg: 10 })
  k.cyl(0.05, 0.06, 0.16, k.mat('#f0dca8', { emissive: '#ffb860', emissiveIntensity: 0.9, transparent: true, opacity: 0.85 }), 0, 0.07, 0, { parent: bat, seg: 10, cast: false })
  k.cyl(0.03, 0.07, 0.06, iron, 0, 0.23, 0, { parent: bat, seg: 10 })
  const batArc = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.005, 4, 14, Math.PI), iron)
  batArc.position.y = 0.2
  bat.add(batArc)
  bat.visible = false
  // нож — в руке у босого Остапа
  const knife = inHand(k, ostapB.d, 'R', 0, -0.05, 0.04, [-30, 0, 0])
  k.box(0.022, 0.1, 0.014, k.mat('#3a2a1c', { rough: 0.6 }), 0, -0.02, 0, { parent: knife, cast: false })
  k.box(0.016, 0.11, 0.003, k.mat('#c8ccd0', { rough: 0.2, metal: 0.9 }), 0, -0.13, 0, { parent: knife, cast: false })
  knife.visible = false
  // банки с краской — в руках у Ипполита Матвеевича
  const carry = [inHand(k, ipp.d, 'L', 0, -0.06, 0.03), inHand(k, ipp.d, 'R', 0, -0.06, 0.03)]
  carry.forEach((h, i) => {
    k.cyl(0.07, 0.07, 0.12, tin, 0, -0.2, 0, { parent: h, seg: 10 })
    const arc = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.004, 4, 12, Math.PI), tin)
    arc.position.y = -0.08
    h.add(arc)
    k.cyl(0.063, 0.063, 0.006, k.mat(i ? '#b8281c' : '#efe8dc', { rough: 0.5 }), 0, -0.088, 0, { parent: h, seg: 10, cast: false })
    h.visible = false
  })

  // привязь к поручням, провода, выключатель
  const rig = k.group(0, 0, 0, { parent: C.ship })
  const ropeM = k.mat('#c8b890', { rough: 0.9 })
  for (const z of [-0.98, -0.34, 0.34, 0.98]) {
    const loop = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.009, 5, 12), ropeM)
    loop.position.set(BX - 0.03, UP + 1.06, z)
    loop.rotation.y = 0.2
    rig.add(loop)
    rod(k, [BX - 0.02, UP + 1.1, z], [BX - 0.2, UP + 0.74, z + 0.02], 0.007, ropeM, rig, 4)
  }
  // подпорки сзади
  for (const z of [-0.8, 0.8]) rod(k, [BX - 0.3, UP + 2.2, z], [BX - 1.05, UP + 0.02, z * 1.25], 0.022, lathM, rig, 5)
  k.bake(rig)
  rig.visible = false
  const wires = k.group(0, 0, 0, { parent: C.ship })
  const wireM = k.mat('#161412', { rough: 0.6 })
  const SWZ = -2.55
  taper(k, [[BX - 0.31, UP + 1.3, -0.5], [BX - 0.2, UP + 1.02, -1.25], [BX - 0.11, UP + 0.96, -2.0], [BX - 0.085, UP + 0.86, SWZ + 0.02]], 0.007, wireM, { parent: wires, seg: 24, sides: 5, cast: false })
  taper(k, [[BX - 0.085, UP + 0.7, SWZ], [BX - 0.1, UP + 0.03, SWZ + 0.05], [15.4, UP + 0.02, -2.0], [14.84, UP + 0.02, -1.5], [14.84, UP + 0.8, -1.45]], 0.007, wireM, { parent: wires, seg: 30, sides: 5, cast: false })
  // три патрона на спине короба
  for (const z of [-0.62, 0, 0.62]) k.cyl(0.03, 0.03, 0.05, k.mat('#efe8dc', { rough: 0.3 }), BX - 0.31, UP + 1.68, z, { parent: wires, rz: 90, seg: 8, cast: false })
  taper(k, [[BX - 0.32, UP + 1.7, 0.62], [BX - 0.34, UP + 1.62, 0.3], [BX - 0.32, UP + 1.7, 0], [BX - 0.34, UP + 1.62, -0.3], [BX - 0.32, UP + 1.7, -0.62], [BX - 0.31, UP + 1.3, -0.5]], 0.006, wireM, { parent: wires, seg: 30, sides: 4, cast: false })
  // выключатель: дощечка на фальшборте, фарфоровое основание, поворотная ручка
  k.box(0.025, 0.2, 0.16, lathM, BX - 0.075, UP + 0.68, SWZ, { parent: wires, cast: false })
  k.cyl(0.045, 0.045, 0.02, k.mat('#efe8dc', { rough: 0.3 }), BX - 0.098, UP + 0.78, SWZ, { parent: wires, rz: 90, seg: 12, cast: false })
  k.bake(wires)
  const knob = k.group(BX - 0.125, UP + 0.78, SWZ, { parent: wires })
  k.cyl(0.026, 0.026, 0.03, k.mat('#1a1614', { rough: 0.4 }), 0, 0, 0, { parent: knob, rz: 90, seg: 10, cast: false })
  k.box(0.012, 0.012, 0.07, k.mat('#1a1614', { rough: 0.4 }), -0.022, -0.006, 0, { parent: knob, cast: false })
  wires.visible = false
  // розовый свет транспаранта
  const pink = new THREE.PointLight(new THREE.Color('#ff8a94'), 0, 17, 1.5)
  pink.position.set(BX + 1.5, UP + 1.6, 0)
  k.root.add(pink)
  // один переносный свет на всю главу (лишняя лампа — лишняя работа для каждого материала сцены): в каюте
  // концессионеров (ночью — лампа под потолком, утром — день из окна), у короба — «летучая мышь», дальше он
  // провожает транспарант к мостику, а на мостике светит на «скрижаль» с правого крыла
  const fill = new THREE.PointLight(new THREE.Color('#ffd9a0'), 0, 7.5, 1.5)
  k.root.add(fill)
  const CABIN = new Set(['cab', 'hurry', 'open', 'cool', 'cheer', 'cabm', 'boxlook', 'lean', 'ask', 'despair', 'seams', 'rod'])

  // огоньки города Васюки — впереди, вправо по носу: высокий берег, окна лесенкой по откосу
  const town = k.group(205, 0, 108)
  const hill = canvasTex('skr33-vasyuki', 512, 128, (ctx, w, h, rnd) => {
    ctx.clearRect(0, 0, w, h)
    ctx.fillStyle = '#07090c'
    ctx.beginPath()
    ctx.moveTo(0, h)
    for (let x = 0; x <= w; x += 8) ctx.lineTo(x, h - (0.2 + 0.62 * Math.sin((x / w) * Math.PI) ** 0.7) * h + (rnd() - 0.5) * 5)
    ctx.lineTo(w, h)
    ctx.fill()
  })
  const hillMesh = new THREE.Mesh(new THREE.PlaneGeometry(190, 48), new THREE.MeshBasicMaterial({ map: hill, transparent: true, depthWrite: false, fog: false }))
  hillMesh.position.set(0, 23, 2)
  hillMesh.rotation.y = Math.PI
  town.add(hillMesh)
  const lamps: THREE.Sprite[] = []
  const lampMap = softDisc('#ffd89a', 'skr33-town')
  let seed = 41
  const r1 = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  for (let i = 0; i < 46; i++) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: lampMap, transparent: true, opacity: 0.9, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }))
    const u = r1()
    const low = i < 9
    // у воды — пристань, выше — улицы по откосу и наверху
    s.position.set((u - 0.5) * 150, low ? 2 + r1() * 3 : 12 + Math.sin(u * Math.PI) * 24 * (0.45 + r1() * 0.55), -r1() * 4)
    s.scale.setScalar(low ? 3.4 : 2.0 + r1() * 1.8)
    town.add(s)
    lamps.push(s)
  }
  town.visible = false

  // ── медь оркестра: кларнет, геликон, валторна, два тромбона ──
  const klarnet = mk(KLARNET)
  const gelikon = mk(GELIKON)
  const valt = mk(MUSICIAN_2)
  const tromb = [mk(MUSICIAN), mk(MUSICIAN_2)]
  k.talker('klarnet', klarnet.d)
  for (const a of [gelikon, valt, ...tromb]) k.talker('duhoviki', a.d)
  k.talker('galkin', zvuk[0].d)
  k.talker('zalkind', zvuk[4].d)
  for (const a of zvuk.slice(1, 4)) k.talker('zvuk', a.d)
  clarinet(k, klarnet.d.armR.c, KLARNET.h / 1.75)
  const gs = GELIKON.h / 1.75
  const hel = helicon3(k, gelikon.d.torso, gs, gs * 1.26 * 1.07 * 0.148 + gs * 0.75 * 0.05)
  const horn = valtorna(k, valt.d.armR.c, MUSICIAN_2.h / 1.75)
  const bones = tromb.map((a, i) => trombone(k, a.d.armR.c, (i ? MUSICIAN_2.h : MUSICIAN.h) / 1.75))
  // «Солнце тысячу раз отразилось в боевых доспехах»
  const glints: THREE.Sprite[] = []
  for (let i = 0; i < 5; i++) glints.push(glintSprite(hel, Math.cos(i * 1.3) * 0.26, (i - 2) * 0.09, Math.sin(i * 1.3) * 0.24 + 0.05, 0.22))
  glints.push(glintSprite(hel, 0.2, 0.5, 0.1, 0.34), glintSprite(horn, 0.05, 0.06, 0.02, 0.2), glintSprite(horn, 0.08, -0.14, 0.02, 0.18))
  for (const b of bones) glints.push(glintSprite(b, 0, 0.04, 0.6, 0.16), glintSprite(b, 0.07, 0.3, -0.42, 0.22))

  // ── у транспаранта: электротехник; внизу — начальник тиража и население парохода копиями ──
  const elektrik = mk(ELEKTRIK)
  const coil = inHand(k, elektrik.d, 'L', 0, -0.07, 0.03)
  const coilRing = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.018, 5, 14), wireM)
  coilRing.position.y = -0.1
  coil.add(coilRing)
  const nach = mk(NACHALNIK)
  k.talker('golos', nach.d)
  const SLOTS = bowSlots()
  /** Места кукол в толпе: начальник — у мачты; машинистки, комиссия, команда и колумбовцы — вокруг люка. */
  const NACH_SLOT = SLOTS.findIndex((p) => p[0] === 21.35 && Math.abs(p[2] - 0.7) < 0.01)
  const ZAV_SPOT: V3 = [21.02, DECK, 0.15]
  const dollSlots: number[] = []
  const wantAt: [number, number][] = [
    [19.75, 1.68],
    [19.15, 2.24],
    [21.35, -0.7],
    [21.35, 1.3],
    [20.25, -1.68],
    [20.35, 2.24],
    [21.95, 0.95],
    [21.95, -0.95],
    [22.6, -0.55],
    [19.65, -1.68],
  ]
  for (const [x, z] of wantAt) dollSlots.push(SLOTS.findIndex((p) => Math.abs(p[0] - x) < 0.01 && Math.abs(p[2] - z) < 0.01))
  const folk = new Folk(k, SLOTS.length)
  const folkAt: number[] = []
  SLOTS.forEach((p, i) => {
    if (i === NACH_SLOT || dollSlots.includes(i)) return
    folkAt.push(i)
    folk.add(NASELENIE[(i * 7 + 3) % NASELENIE.length], p[0], DECK + p[1], p[2], -90 + Math.sin(i * 2.1) * 9)
  })
  folk.visible = false

  // ───────────── состояния ─────────────

  const SHAKE: Pose = { ...STAND, bow: 10, armL: ARMS.chest, armR: ARMS.chest, head: [0, 12, 0] }
  /** Куда встала каждая кукла медных и звуковых (для переходов шагом). */
  const walkTo = (a: Act, to: V3, turn: number, pose: Pose, speed: number, delay = 0, movePose: Pose = STAND) => {
    const p = here(a)
    if (!a.d.root.visible || Math.hypot(p[0] - to[0], p[2] - to[2]) < 0.05) at(a, to, turn, pose)
    else go(a, [p, to], speed, { turn, pose }, movePose, { delay, hop: speed > 1.6 ? 0.05 : 0.03 })
  }

  const apply = () => {

    // ── Остап ──
    const o = f.ostap ?? ''
    if (changed('ostap', o)) {
      boxO.parent!.visible = false
      knife.visible = false
      let mineB = true
      let mineD = true
      switch (o) {
        // ночь на верхней палубе
        case 'give':
          at(ostapB, [-19.5, UP, -1.3], 128, { bow: 12, armR: [78, -8, 24, 0], armL: [20, 10, 30, 0], head: [0, 2, 0] })
          break
        case 'dig':
          at(ostapB, [-19.55, UP, -1.25], -100, { squat: true, bow: 38, armL: [40, -10, 40, -20], armR: [70, -20, 6, 0], head: [0, 24, 0] })
          break
        case 'empty':
          at(ostapB, [-19.45, UP, -1.2], 122, { bow: 4, armL: [34, 36, 30, 0], armR: [34, 36, 30, 0], head: [0, -4, 0] })
          break
        case 'watch':
          at(ostapB, [-19.2, UP, -0.7], -128, { bow: 14, armL: ARMS.crossed, armR: ARMS.crossedB, head: [0, 16, 0] })
          break
        case 'throw':
          at(ostapB, [-19.9, UP, -2.55], 178, { bow: -8, armL: [164, 10, 16, 0], armR: [164, 10, 16, 0], head: [0, -14, 0] })
          break
        case 'thrown':
          at(ostapB, [-19.9, UP, -2.75], 178, { bow: 12, armL: [30, 14, 20, 0], armR: [30, 14, 20, 0], head: [0, 12, 0] })
          break
        case 'off':
          go(ostapB, [
            [-19.7, UP, -2.2],
            [-20.2, UP, 1.5],
            [-20.9, UP, 2.7],
            [-23.0, DECK, 2.7],
            [-21.6, DECK, 3.72],
            [-17.0, DECK, 3.76],
          ], 0.8, { hide: true }, { bow: 10, armL: ARMS.crossed, armR: ARMS.crossedB, head: [0, 8, 0] }, { delay: 0.3 })
          break
        // каюта
        case 'cab':
          at(ostapB, [-8.78, DECK + 0.02, 0.58], 14, sitP(0.44, { armL: ARMS.lap, armR: [44, -10, 60, -20], head: [26, 2, 0] }))
          break
        case 'hurry':
          at(ostapB, [-8.78, DECK + 0.02, 0.58], 20, sitP(0.44, { bow: 14, armL: [70, 6, 30, 0], armR: [70, -6, 30, 0], head: [22, -2, 0] }))
          break
        case 'open':
          at(ostapB, [-8.78, DECK + 0.02, 0.58], 34, sitP(0.44, { bow: 26, twist: 24, armL: [58, -20, 40, -10], armR: [60, 10, 40, -10], head: [16, 26, 0] }))
          break
        case 'cool':
          at(ostapB, [-8.78, DECK + 0.02, 0.58], 16, sitP(0.44, { bow: 2, armL: ARMS.crossed, armR: ARMS.crossedB, head: [24, 0, 0] }))
          break
        case 'cheer':
          at(ostapB, [-8.45, DECK + 0.02, 1.2], 62, { bow: 4, armR: [96, -24, 40, 0], armL: ARMS.back, head: [0, -4, 0] })
          break
        case 'cabm':
          at(ostapB, [-8.98, DECK + 0.02, 0.98], 62, { bow: 8, armL: ARMS.back, armR: ARMS.back, head: [0, 4, 8] })
          break
        // мастерская
        case 'cut':
          at(ostapB, [WORK[0] + 0.25, UP, WORK[1] - 0.88], 4, { bow: 54, armR: [78, -6, 24, -10], armL: [30, 12, 60, -20], head: [0, 28, 0] })
          knife.visible = true
          break
        default:
          mineB = false
      }
      switch (o) {
        // одиннадцатый час
        case 'done':
          at(ostapD, [WORK[0] + 0.3, UP, WORK[1] - 1.0], 6, { bow: 4, armL: [28, 42, 100, 30], armR: [28, 42, 100, 30], head: [0, 14, 0] })
          break
        case 'drag':
          ostapD.w.active = false
          if (ostapD.d.root.parent !== k.root) k.root.add(ostapD.d.root)
          ostapD.d.root.visible = true
          ostapD.d.set({ ...STAND, bow: -6, armL: [44, 2, 14, 0], armR: [44, 2, 14, 0], head: [0, 8, 0] })
          break
        case 'tie':
          at(ostapD, [BX - 0.52, UP, 0.8], 90, { bow: 0, armL: [128, 4, 40, 0], armR: [118, -4, 50, 0], head: [0, -14, 0] })
          break
        case 'side':
          at(ostapD, [BX - 0.42, UP, 1.52], 90, { bow: 8, armL: [44, 10, 30, 0], armR: [44, -10, 30, 0], head: [0, 16, 0] })
          break
        case 'look':
          at(ostapD, [BX - 0.36, UP, 1.52], 90, { bow: 22, armL: [50, 12, 26, 0], armR: [50, -12, 26, 0], head: [0, 26, 0] })
          break
        case 'hush':
          at(ostapD, [BX - 0.5, UP, 1.4], 150, { bow: 10, twist: 18, armR: [70, -30, 110, -40], armL: ARMS.down, head: [30, 4, 0] })
          break
        case 'brazen':
          at(ostapD, [BX - 0.5, UP, 1.5], 14, { bow: -4, armL: ARMS.back, armR: [84, -26, 50, 0], head: [0, -6, 6] })
          break
        case 'game':
          at(ostapD, [BX - 0.5, UP, 1.5], 14, { bow: 2, armL: [40, 38, 40, 0], armR: [40, 38, 40, 0], head: [0, -2, -8] })
          break
        default:
          mineD = false
      }
      // (при чужом значении флага кукол уже поставили или спрятали их хозяева — главы XXXI и XXXII)
      was.ostapB = mineB ? '1' : ''
      was.ostapD = mineD ? '1' : ''
    }

    // ── Ипполит Матвеевич ──
    const ip = f.ipp ?? ''
    if (changed('ipp', ip)) {
      let mine = true
      let kneel = false
      carry.forEach((h) => (h.visible = false))
      switch (ip) {
        case 'take':
          at(ipp, [-18.72, UP, -1.95], -52, { bow: 10, armL: [62, -6, 36, -10], armR: [62, 6, 36, -10], head: [0, 12, 0] })
          break
        case 'box':
          at(ipp, [-18.6, UP, -2.0], -84, { bow: 8, armL: [56, -18, 84, -30], armR: [56, 18, 84, -30], head: [0, 26, 0] })
          break
        case 'stammer':
          at(ipp, [-18.6, UP, -2.0], -70, { ...SHAKE, head: [0, 4, 0] })
          break
        case 'kneel':
          kneel = true
          mine = false
          break
        case 'up':
          at(ipp, [-18.8, UP, -1.7], -150, { bow: 12, armL: ARMS.chest, armR: ARMS.chest, head: [0, 6, 0] })
          break
        case 'off':
          go(ipp, [
            [-18.8, UP, -1.7],
            [-19.6, UP, 1.2],
            [-20.9, UP, 2.7],
            [-23.0, DECK, 2.7],
            [-21.6, DECK, 3.72],
            [-17.0, DECK, 3.76],
          ], 0.8, { hide: true }, { bow: 14, armL: ARMS.crossed, armR: ARMS.crossedB, head: [0, 14, 0] }, { delay: 1.5 })
          break
        // каюта
        case 'cab':
          at(ipp, [-7.72, DECK + 0.02, 1.5], -112, { bow: 12, armL: ARMS.down, armR: ARMS.down, head: [0, 14, 0] })
          break
        case 'boxlook':
          at(ipp, [-7.72, DECK + 0.02, 1.5], -70, { bow: 10, armL: [54, -18, 84, -30], armR: [54, 18, 84, -30], head: [0, 28, 0] })
          break
        case 'lean':
          at(ipp, [-7.74, DECK + 0.02, 1.02], -140, { bow: 30, armL: ARMS.front, armR: ARMS.front, head: [0, 22, 0] })
          break
        case 'ask':
          at(ipp, [-7.74, DECK + 0.02, 1.1], -128, { bow: 12, armL: [50, 30, 40, 0], armR: [50, 30, 40, 0], head: [0, 6, 0] })
          break
        case 'despair':
          at(ipp, [-7.7, DECK + 0.02, 1.35], -56, { bow: 8, armL: ARMS.chest, armR: [60, -10, 110, -60], head: [0, 6, 0] })
          break
        case 'seams':
          at(ipp, [-7.7, DECK + 0.02, 1.35], -64, { bow: 0, armL: [0, 1, 0, 0], armR: [0, 1, 0, 0], head: [0, 0, 0] })
          break
        case 'cabm':
          at(ipp, [-7.5, DECK + 0.02, 1.75], -46, sitP(0.49, { bow: 14, armL: ARMS.lap, armR: ARMS.lap, head: [0, 12, 0] }))
          break
        case 'rod':
          go(ipp, [
            [-7.62, DECK + 0.02, 1.7],
            [-8.6, DECK + 0.02, 1.62],
            [-9.28, DECK + 0.02, 1.6],
          ], 0.55, { turn: -90, pose: { bow: 18, armL: ARMS.down, armR: ARMS.down, head: [0, 12, 0] } }, { bow: 18, armL: ARMS.down, armR: ARMS.down, head: [0, 12, 0] }, { delay: 1.1 })
          break
        // мастерская
        case 'paints':
          go(ipp, [
            [-20.6, UP, 2.7],
            [-19.2, UP, 3.0],
            [-18.25, UP, 2.95],
          ], 0.8, { turn: 84, pose: { bow: 14, armL: [8, 10, 6, 0], armR: [8, 10, 6, 0], head: [0, 10, 0] } }, { bow: 16, armL: [8, 10, 6, 0], armR: [8, 10, 6, 0], head: [0, 10, 0] })
          carry.forEach((h) => (h.visible = true))
          break
        case 'done':
          at(ipp, [WORK[0] - 1.75, UP, WORK[1] + 0.35], 84, { bow: 12, armL: ARMS.front, armR: ARMS.front, head: [0, 14, 0] })
          break
        case 'drag':
          ipp.w.active = false
          ipp.d.root.visible = true
          ipp.d.root.rotation.set(0, 0, 0)
          ipp.d.set({ ...STAND, bow: -4, armL: [44, 2, 14, 0], armR: [44, 2, 14, 0], head: [0, 10, 0] })
          break
        case 'tie':
          at(ipp, [BX - 0.52, UP, -0.8], 90, { bow: 0, armL: [118, 4, 50, 0], armR: [128, -4, 40, 0], head: [0, -14, 0] })
          break
        case 'side':
          at(ipp, [BX - 0.42, UP, -1.52], 90, { bow: 6, armL: ARMS.front, armR: ARMS.front, head: [0, 14, 0] })
          break
        case 'fear':
          at(ipp, [BX - 0.55, UP, -1.5], 62, { bow: 14, armL: ARMS.chest, armR: ARMS.chest, head: [-10, 10, 0] })
          break
        default:
          mine = false
      }
      if (kneel) at(ippK, [-19.62, UP, -2.0], -62, { sit: true, seat: 0.2, bow: 44, armR: [64, -8, 8, 0], armL: [50, 14, 44, -10], head: [0, 12, 8] })
      else if (was.ippK) hide(ippK)
      was.ippK = kneel ? '1' : ''
      was.ippMine = mine ? '1' : ''
    }
    const box = f.box ?? ''
    boxO.parent!.visible = box === 'give'
    boxI.parent!.visible = box === 'ipp'
    boxOpen.visible = box === 'open'
    for (const p of pimples) p.visible = f.pimple === '1'

    // ── стул: летит за борт ──
    const ch = f.chair ?? ''
    if (changed('chair', ch)) {
      fly.group.visible = ch === 'fly'
      was.flyT = String(clock)
    }

    // ── маячок ──
    const bc = f.beacon === '1'
    if (changed('beacon', bc ? '1' : '')) {
      beacon.visible = column.visible = bc
      beaconT0 = clock
    }

    // ── транспарант ──
    const tr = f.trans ?? ''
    if (changed('trans', tr)) {
      T.root.visible = !!tr
      shop.visible = tr === 'make' || tr === 'done'
      rig.visible = tr === 'tied' || tr === 'lit'
      wires.visible = (tr === 'tied' && !!f.elektrik) || tr === 'lit'
      T.set(tr === 'make' ? 'make' : tr === 'lit' ? 'lit' : 'dark')
      if (tr === 'make' || tr === 'done') flatT()
      if (tr === 'tied' || tr === 'lit') {
        T.root.position.set(MOUNT[0], MOUNT[1], MOUNT[2])
        T.root.rotation.set(0, Math.PI / 2, 0)
      }
      was.dragT = String(clock)
      was.litT = String(clock)
      knob.rotation.x = tr === 'lit' ? Math.PI / 2 : 0
    }
    wires.visible = (tr === 'tied' && !!f.elektrik) || tr === 'lit'
    town.visible = f.town === 'ahead'

    // ── завхоз ──
    const zv = f.zavkhoz ?? ''
    if (changed('zavkhoz', zv)) {
      let mine = true
      const LAD: V3[] = [
        [BX - 0.45, UP, 2.55],
        [BX - 0.1, UP, 2.7],
        [18.8, DECK, 2.7],
        [19.9, DECK, 2.72],
        [20.86, DECK, 2.28],
        ZAV_SPOT,
      ]
      switch (zv) {
        case 'lead':
          zav.w.active = false
          zav.d.root.visible = true
          zav.d.root.rotation.set(0, 0, 0)
          zav.d.set({ ...STAND, bow: -6, armL: [164, 16, 10, 0], armR: [164, 16, 10, 0], head: [0, -24, 0] })
          break
        case 'tie':
          at(zav, [BX - 1.15, UP, 2.1], 62, { bow: 0, armR: [104, -30, 20, 0], armL: ARMS.down, head: [0, -10, 0] })
          break
        case 'call':
          at(zav, [BX - 0.42, UP, 2.6], 90, { bow: 8, armL: [150, 30, 20, 0], armR: [150, 30, 20, 0], head: [0, 10, 0] })
          break
        case 'cmd':
          at(zav, [BX - 0.45, UP, 2.55], 142, { bow: 0, armR: [150, -10, 20, 0], armL: ARMS.down, head: [0, -4, 0] })
          break
        case 'beam':
          at(zav, [BX - 0.42, UP, 2.6], 90, { bow: 6, armL: [50, 30, 40, 0], armR: [50, 30, 40, 0], head: [0, 12, 0] })
          break
        case 'down':
          go(zav, LAD, 3.4, { turn: 32, pose: { bow: 16, armL: ARMS.front, armR: ARMS.front, head: [0, 14, 0] } }, { bow: 14, armL: [40, 12, 70, 0], armR: [-20, 12, 70, 0] }, { hop: 0.07 })
          break
        case 'scold':
          at(zav, ZAV_SPOT, 32, { bow: 18, armL: ARMS.front, armR: ARMS.front, head: [0, 16, 0] })
          break
        case 'up':
          go(zav, [...LAD].reverse().concat([[BX - 0.75, UP, 2.25]]), 3.6, { turn: -176, pose: { bow: -2, armL: [150, 24, 30, 0], armR: [150, 24, 30, 0], head: [0, -6, 0] } }, { bow: 14, armL: [40, 12, 70, 0], armR: [-20, 12, 70, 0] }, { hop: 0.08 })
          break
        case 'shout':
          at(zav, [BX - 0.75, UP, 2.25], -176, { bow: -2, armR: [120, -40, 10, 0], armL: [60, 20, 60, 0], head: [0, -6, 0] })
          break
        default:
          mine = false
      }
      // «warn» — состояние главы XXXII: там завхоза ставит она
      if (!mine && was.zavMine && zv !== 'warn') hide(zav)
      was.zavMine = mine ? '1' : ''
    }

    // ── электротехник ──
    const el = f.elektrik ?? ''
    if (changed('elektrik', el)) {
      if (el === 'wire') at(elektrik, [BX - 0.72, UP, 0.2], 90, { bow: -4, armR: [142, -4, 26, 0], armL: [20, 12, 40, 0], head: [0, -22, 0] })
      else if (el === 'switch') at(elektrik, [BX - 0.6, UP, SWZ + 0.5], 132, { bow: 12, armR: [58, -4, 16, 0], armL: ARMS.down, head: [0, 14, 0] })
      else hide(elektrik)
      coil.visible = el === 'wire'
    }

    // ── толпа на пассажирской палубе ──
    const cr = f.crowd ?? ''
    if (changed('crowd', cr)) {
      folk.visible = !!cr
      const UPLOOK: Pose = { armL: ARMS.down, armR: ARMS.down, head: [0, -28, 0], bow: -4 }
      if (cr) {
        const p = SLOTS[NACH_SLOT]
        at(nach, [p[0], DECK + p[1], p[2]], -90, { ...UPLOOK, armL: ARMS.back, armR: ARMS.back })
        C.crowd.forEach(({ a }, i) => {
          const sl = SLOTS[dollSlots[i]]
          if (!sl) return
          at(a, [sl[0], DECK + sl[1], sl[2]], -90 + Math.sin(i * 1.7) * 10, { ...UPLOOK, head: [Math.sin(i * 2.3) * 8, -26 - (i % 3) * 3, 0] })
        })
      } else {
        hide(nach)
        for (const c of C.crowd) if (!c.busy(f)) hide(c.a)
      }
    }
    if (cr === 'order' && changed('order', '1')) nach.d.set({ armR: [96, -10, 30, 0], head: [0, -22, 0] })
    if (cr !== 'order') was.order = ''

    // ── стычка на корме ──
    const du = f.duel ?? ''
    if (changed('duel', du)) {
      const brassAll = [klarnet, gelikon, valt, ...tromb]
      if (!du) {
        for (const a of brassAll) hide(a)
        // пятёрку и председателя прячем, только если они не заняты у своих глав (zvuk, sleep; tirazh)
        if (!f.zvuk && f.sleep !== '1') for (const a of zvuk) hide(a)
        if (was.predMine && f.tirazh !== '1') hide(predkom)
        was.predMine = ''
      } else {
        const yy = DECK
        const HOLD: Pose = { armR: [40, -6, 30, 0], armL: [30, 8, 40, -10] }
        const READY: Pose = { armR: [74, -6, 70, -10], armL: [60, 10, 80, -20], head: [0, -4, 0] }
        // места: медные — слева (левый борт), звуковые — справа. С галерей на корму ходят мимо верхнего конца трапа:
        // угол галереи → под трапом, у торца канцелярского стола → открытая палуба (dir: −1 — левый борт, +1 — правый)
        const Q = (dir: number): V3[] => [
          [-21.6, yy, 1.35 * dir],
          [-21.1, yy, 2.45 * dir],
          [-20.95, yy, 3.62 * dir],
          [-19.9, yy, 3.74 * dir],
          [-18.85, yy, 3.74 * dir],
        ]
        const QB = Q(-1)
        const QZ = Q(1)
        const comePath = (i: number, dir: number): V3[] => {
          const q = Q(dir)
          const start: V3 = [[-19.2, -18.2, -17.3, -16.4, -15.5][i], yy, 3.74 * dir]
          return [start, ...q.slice(i, 3).reverse(), ...(i > 2 ? [q[i]] : [])]
        }
        const qTurn = (i: number, dir: number) => (i === 1 ? face(-21.1, 2.45 * dir, -23.4, 0) : -90)
        /** Дорога шагом от места в очереди до места на корме — в обход трапа и стола. */
        const route = (from: V3, to: V3): V3[] => {
          const dir = from[2] < 0 ? -1 : 1
          const out: V3[] = [from]
          if (Math.abs(from[2]) > 3.3 && from[0] > -20.9) out.push([-20.95, yy, 3.62 * dir])
          if (Math.abs(from[2]) > 2.9) out.push([-21.1, yy, 2.45 * dir])
          if (Math.abs(from[2]) > 2.2 && from[0] > -21.4 && to[0] < -22) out.push([-21.8, yy, 1.85 * dir])
          out.push(to)
          return out
        }
        const stepTo = (a: Act, to: V3, turn: number, pose: Pose, speed: number, delay = 0) => {
          const from = here(a)
          if (!a.d.root.visible || Math.hypot(from[0] - to[0], from[2] - to[2]) < 0.05) at(a, to, turn, pose)
          else go(a, route(from, to), speed, { turn, pose }, HOLD, { delay })
        }
        const B = {
          sit: [-23.45, yy, -0.5] as V3,
          face: [[-23.45, yy, -0.5], [-22.45, yy, -1.75], [-23.4, yy, -1.95], [-21.6, yy, -1.0], [-21.45, yy, -2.0]] as V3[],
        }
        const [b5x, b5z, b5t] = benchSeat(5)
        const [b6x, b6z, b6t] = benchSeat(6)
        const Z = {
          sit: [-24.85, yy, 0] as V3,
          face: [[-24.85, yy, 0], [b5x, yy, b5z], [b6x, yy, b6z], [-22.75, yy, 1.6], [-21.75, yy, 1.25]] as V3[],
        }
        const zc: [number, number] = [-23.2, 1.3]
        const bc2: [number, number] = [-22.3, -1.4]
        if (du === 'come') {
          // «к корме, одновременно с двух сторон, направились здоровяки с медными трубами и худые рыцари эсмарховских кружек»
          brassAll.forEach((a, i) => go(a, comePath(i, -1), i ? 1.5 : 1.9, { turn: qTurn(i, -1), pose: HOLD }, HOLD, { delay: i * 0.08 }))
          zvuk.forEach((a, i) => go(a, comePath(i, 1), i ? 1.5 : 2.1, { turn: qTurn(i, 1), pose: HOLD }, HOLD, { delay: i * 0.08 }))
        } else if (du === 'sit' || du === 'run') {
          // «Первым на кормовую скамью успел усесться Галкин. Вторым прибежал кларнет»
          at(zvuk[0], Z.sit, 90, sitP(0.46, { armR: [50, -10, 60, -20], armL: [40, 10, 60, -20], head: [0, 2, 0] }))
          zvuk.slice(1).forEach((a, i) => at(a, QZ[i + 1], qTurn(i + 1, 1), HOLD))
          brassAll.slice(1).forEach((a, i) => at(a, QB[i + 1], qTurn(i + 1, -1), HOLD))
          if (du === 'run') go(klarnet, [QB[0], B.sit], 2.6, { turn: face(B.sit[0], B.sit[2], -24.85, 0), pose: { bow: 6, armR: [30, -4, 16, 0], armL: [30, 30, 100, 30], head: [0, 6, 0] } }, { bow: 12, armR: [30, -4, 16, 0], armL: [40, 12, 70, 0] }, { hop: 0.06 })
          else at(klarnet, QB[0], -90, HOLD)
        } else {
          // «С обеих сторон приблизились подкрепления»
          const playing = du === 'play'
          const stop = du === 'stop'
          const SEAT: Pose = sitP(0.46, { armR: [70, -10, 60, -20], armL: [50, 10, 60, -20] })
          at(zvuk[0], Z.face[0], 90, sitP(0.46, playing ? { armR: [84, -10, 100, -20], armL: [70, 10, 100, -30] } : { armR: [50, -10, 60, -20], armL: [40, 10, 60, -20] }))
          stepTo(zvuk[1], Z.face[1], b5t, SEAT, 1.6)
          stepTo(zvuk[2], Z.face[2], b6t, SEAT, 1.7, 0.15)
          for (const i of [3, 4]) stepTo(zvuk[i], Z.face[i], face(Z.face[i][0], Z.face[i][2], bc2[0], bc2[1]), i === 4 && du === 'insult' ? { bow: -4, armR: [110, -30, 30, 0], armL: ARMS.down, head: [0, -6, 0] } : { armR: [70, -10, 60, -20], armL: [50, 10, 60, -20] }, 1.7, (i - 3) * 0.3 + 0.3)
          walkTo(klarnet, B.face[0], face(B.face[0][0], B.face[0][2], -24.85, 0), du === 'taunt' ? { bow: -4, armR: [34, -4, 12, 0], armL: [96, 40, 20, 0], head: [0, -6, 8] } : playing ? READY : { bow: 6, armR: [30, -4, 16, 0], armL: [30, 30, 100, 30], head: [0, 6, 0] }, 1.2)
          brassAll.slice(1).forEach((a, i) => stepTo(a, B.face[i + 1], face(B.face[i + 1][0], B.face[i + 1][2], zc[0], zc[1]), i === 0 ? { armL: [40, 20, 60, 0], armR: [40, -20, 60, 0] } : i === 1 ? { armR: [50, -4, 96, -20], armL: [30, 10, 60, -10] } : { armR: [84, 0, 40, 0], armL: [60, 16, 80, -30], head: [0, -6, 0] }, 1.6, i * 0.25))
          if (stop) {
            go(predkom, [[-20.95, yy, 3.3], [-21.1, yy, 2.45], [-21.3, yy, 1.0], [-22.0, yy, 0.1]], 1.9, { turn: -90, pose: { bow: -2, armL: [96, 40, 14, 0], armR: [96, 40, 14, 0], head: [0, -4, 0] } }, { bow: 6, armR: [90, -10, 30, 0], armL: ARMS.down })
            was.predMine = '1'
          } else if (was.predMine) {
            hide(predkom)
            was.predMine = ''
          }
        }
      }
    }
  }

  // ───────────── кадры ─────────────

  const hp = new THREE.Vector3()
  type Fr = { w?: number; h?: number; yaw?: number; dy?: number; pitch?: number; dx?: number; dz?: number }
  const frame = (d: Doll, id: string, o: Fr = {}) => {
    if (!d.root.visible) return false
    d.head.getWorldPosition(hp)
    const v = views[id]
    v.at = [hp.x + (o.dx ?? 0), hp.y - (o.dy ?? 0.35), hp.z + (o.dz ?? 0)]
    v.w = o.w ?? 2.8
    v.h = o.h ?? 2.4
    v.yaw = o.yaw ?? 0
    v.pitch = o.pitch ?? 6
    return true
  }
  const OSTAP_FR: Record<string, Fr> = {
    give: { w: 3.2, h: 2.6, yaw: -150, pitch: 14 },
    dig: { w: 2.6, h: 2.1, yaw: -120, pitch: 24 },
    empty: { w: 3.0, h: 2.5, yaw: -160, pitch: 12 },
    watch: { w: 3.0, h: 2.5, yaw: -160, pitch: 12 },
    throw: { w: 3.4, h: 3.2, yaw: -104, pitch: 6, dy: 0.1 },
    thrown: { w: 3.4, h: 3.2, yaw: -104, pitch: 6, dy: 0.1 },
    cab: { w: 2.3, h: 1.9, yaw: 4, pitch: 10 },
    hurry: { w: 2.3, h: 1.9, yaw: 4, pitch: 10 },
    open: { w: 2.3, h: 1.9, yaw: 4, pitch: 14 },
    cool: { w: 2.3, h: 1.9, yaw: 4, pitch: 10 },
    cheer: { w: 2.4, h: 2.0, yaw: 22, pitch: 8 },
    cabm: { w: 2.4, h: 2.0, yaw: -8, pitch: 8 },
    cut: { w: 3.2, h: 2.5, yaw: -24, pitch: 30 },
    done: { w: 3.2, h: 2.6, yaw: -20, pitch: 20 },
    tie: { w: 3.0, h: 2.6, yaw: 64, pitch: -2 },
    side: { w: 2.8, h: 2.4, yaw: 70, pitch: -4 },
    look: { w: 2.8, h: 2.4, yaw: 70, pitch: -6 },
    hush: { w: 2.8, h: 2.4, yaw: 58, pitch: -4 },
    brazen: { w: 2.8, h: 2.4, yaw: 44, pitch: 2 },
    game: { w: 2.8, h: 2.4, yaw: 44, pitch: 2 },
  }
  const IPP_FR: Record<string, Fr> = {
    take: { w: 2.8, h: 2.3, yaw: -14, pitch: 12 },
    box: { w: 2.6, h: 2.2, yaw: -84, pitch: 12 },
    stammer: { w: 2.6, h: 2.2, yaw: -118, pitch: 12 },
    up: { w: 2.8, h: 2.3, yaw: -130, pitch: 12 },
    cab: { w: 2.4, h: 2.0, yaw: -24, pitch: 8 },
    boxlook: { w: 2.2, h: 1.9, yaw: -30, pitch: 10 },
    lean: { w: 2.4, h: 2.0, yaw: -24, pitch: 12 },
    ask: { w: 2.3, h: 1.9, yaw: -24, pitch: 8 },
    despair: { w: 1.9, h: 1.6, yaw: -26, pitch: 6, dy: 0.2 },
    seams: { w: 2.2, h: 2.6, yaw: -30, pitch: 6, dy: 0.6 },
    cabm: { w: 2.2, h: 1.8, yaw: -16, pitch: 8 },
    rod: { w: 2.6, h: 2.6, yaw: -10, pitch: 8, dy: 0.5 },
    paints: { w: 3.0, h: 2.6, yaw: -40, pitch: 24 },
    done: { w: 3.0, h: 2.6, yaw: -40, pitch: 20 },
    tie: { w: 3.0, h: 2.6, yaw: 116, pitch: -2 },
    side: { w: 2.8, h: 2.4, yaw: 110, pitch: -4 },
    fear: { w: 2.6, h: 2.2, yaw: 96, pitch: -2 },
  }
  const ZAV_FR: Record<string, Fr> = {
    lead: { w: 3.6, h: 3.6, yaw: 26, pitch: -8, dy: 0.1 },
    tie: { w: 3.0, h: 2.6, yaw: 40, pitch: 2 },
    call: { w: 3.4, h: 2.8, yaw: 66, pitch: -4 },
    cmd: { w: 3.0, h: 2.6, yaw: 62, pitch: -4 },
    beam: { w: 3.0, h: 2.6, yaw: 66, pitch: -4 },
    down: { w: 4.6, h: 3.8, yaw: 36, pitch: 10 },
    scold: { w: 3.4, h: 2.8, yaw: -56, pitch: 22 },
    up: { w: 4.6, h: 3.8, yaw: 36, pitch: 6 },
    shout: { w: 3.0, h: 2.6, yaw: 56, pitch: 0 },
  }
  const ZVUK_VIEW = { ...views.zvuk }
  /** Метка предмета идёт за ним (массив метки тот же — движок читает его каждый кадр). */
  const mark = (id: string, p: THREE.Vector3) => {
    const m = hot[id]
    if (!m) return
    m[0] = p.x
    m[1] = p.y
    m[2] = p.z
  }

  /** Живые кадры и метки — за куклами и вещами: каждый кадр и сразу после смены флагов (монтажный стык встаёт на новое место). */
  const liveFrames = () => {
    const ip = f.ipp ?? ''
    const o = f.ostap ?? ''
    const zv = f.zavkhoz ?? ''
    const du = f.duel ?? ''
    // ── кадры ──
    const oAct = was.ostapB ? ostapB : was.ostapD ? ostapD : null
    if (oAct && oAct.d.root.visible) {
      if (o === 'drag') frame(oAct.d, 'ostap', { w: 3.0, h: 2.5, yaw: -70, pitch: 6 })
      else if (o === 'off') frame(oAct.d, 'ostap', { w: 3.2, h: 2.7, yaw: -40, pitch: 12 })
      else frame(oAct.d, 'ostap', OSTAP_FR[o] ?? { w: 3.0, h: 2.5, yaw: 40, pitch: 10 })
    }
    if (ippK.d.root.visible) frame(ippK.d, 'ipp', { w: 2.6, h: 2.0, yaw: -116, pitch: 22, dy: 0.25 })
    else if (was.ippMine && ipp.d.root.visible) {
      if (ip === 'drag') frame(ipp.d, 'ipp', { w: 3.0, h: 2.5, yaw: -110, pitch: 6 })
      else if (ip === 'off') frame(ipp.d, 'ipp', { w: 3.2, h: 2.7, yaw: -40, pitch: 12 })
      else frame(ipp.d, 'ipp', IPP_FR[ip] ?? { w: 3.0, h: 2.4, yaw: 30, pitch: 10 })
    }
    if (was.zavMine) frame(zav.d, 'zavkhoz', ZAV_FR[zv] ?? { w: 3.0, h: 2.5, yaw: 40, pitch: 8 })
    // руки с ящичком и щека с прыщом
    if (boxI.parent!.visible) {
      boxI.getWorldPosition(tmp)
      const v = views.box
      v.at = [tmp.x, tmp.y + 0.12, tmp.z]
      v.yaw = ip === 'boxlook' ? -30 : -84
      mark('box', tmp)
    } else if (boxO.parent!.visible) {
      boxO.getWorldPosition(tmp)
      mark('box', tmp)
    }
    if (f.pimple === '1') {
      const p = ippK.d.root.visible ? pimples[1] : C.ippTwin.root.visible ? pimples[0] : null
      if (p) {
        p.getWorldPosition(tmp)
        views.pimple.at = [tmp.x, tmp.y, tmp.z]
        mark('pimple', tmp)
      }
    }
    // корма
    if (du) {
      hel.getWorldPosition(tmp)
      mark('helicon', tmp)
      zvuk[2].d.armR.c.getWorldPosition(tmp)
      tmp.y -= 0.12
      mark('mugs', tmp)
      frame(klarnet.d, 'klarnet', { w: 2.6, h: 2.3, yaw: -112, pitch: 6 })
      frame(zvuk[0].d, 'galkin', { w: 2.6, h: 2.2, yaw: 62, pitch: 8, dy: 0.3 })
      frame(zvuk[4].d, 'zalkind', { w: 2.4, h: 2.3, yaw: 196, pitch: 30 })
      frame(gelikon.d, 'helicon', { w: 2.2, h: 2.5, yaw: 24, pitch: 4, dy: 0.42 })
      frame(valt.d, 'valtorna', { w: 1.9, h: 1.9, yaw: 30, pitch: 8, dy: 0.5 })
      frame(tromb[0].d, 'trombones', { w: 2.8, h: 2.3, yaw: 36, pitch: 8, dy: 0.3, dz: -0.5 })
      frame(zvuk[2].d, 'mugs', { w: 2.4, h: 2.0, yaw: 78, pitch: 46, dy: 0.6, dx: -0.3, dz: -0.5 })
      frame(zvuk[0].d, 'sax', { w: 1.3, h: 1.1, yaw: 66, pitch: 12, dy: 0.5 })
      if (was.predMine) frame(predkom.d, 'predkom', { w: 3.4, h: 2.8, yaw: -70, pitch: 10 })
      views.zvuk.at = [-23.3, DECK + 1.1, 1.3]
      views.zvuk.w = 4.8
      views.zvuk.h = 3.6
      views.zvuk.yaw = 196
      views.zvuk.pitch = 24
    } else if (was.zvukView) Object.assign(views.zvuk, ZVUK_VIEW)
    was.zvukView = du ? '1' : ''
    if (f.crowd) {
      nach.d.head.getWorldPosition(hp)
      views.golos.at = [hp.x - 0.1, hp.y - 0.25, hp.z]
    }
  }

  let dragS = TR.w / 2
  const tmp = new THREE.Vector3()
  k.anim((t, dt) => {
    clock = t
    for (const a of walking) a.w.update(dt)
    const ip = f.ipp ?? ''
    const o = f.ostap ?? ''
    const tr = f.trans ?? ''

    // ── свет по времени суток: фонарь у короба, каюта ──
    const time = C.time()
    const night = time === 'night' || time === 'evening'
    bat.visible = night && (tr === 'make' || tr === 'done' || tr === 'drag')
    const inCabin = CABIN.has(o) || CABIN.has(ip)
    fill.color.set(night ? '#ffd9a0' : '#eef2f4')
    if (inCabin) {
      fill.position.set(-8.25, SK.CEIL - 0.4, 1.9)
      fill.intensity = night ? 3.2 : 4.2
      fill.distance = 5.5
    } else if (night && (tr === 'make' || tr === 'done')) {
      fill.position.set(-17.05, UP + 0.5, 1.35)
      fill.intensity = 5.5
      fill.distance = 7.5
    } else if (night && tr === 'drag') {
      fill.position.set(T.root.position.x + 0.6, UP + 2.4, T.root.position.z + 1.2)
      fill.intensity = 4.5
      fill.distance = 8
    } else if (night && (tr === 'tied' || tr === 'lit')) {
      fill.position.set(BX + 0.8, UP + 2.7, 3.6)
      fill.intensity = 6
      fill.distance = 9.5
    } else fill.intensity = 0

    // ── ночь на палубе ──
    if (ip === 'take' || ip === 'box' || ip === 'stammer') {
      // «трепещущие руки»
      ipp.d.root.position.x = (ip === 'take' ? -18.72 : -18.6) + Math.sin(t * 38) * 0.008
      ipp.d.v.headZ = Math.sin(t * 31) * 3
      ipp.d.v.armR2 = (ip === 'stammer' ? 122 : ip === 'box' ? 84 : 36) + Math.sin(t * 43) * 3
      ipp.d.v.armL2 = (ip === 'stammer' ? 122 : ip === 'box' ? 84 : 36) + Math.sin(t * 47 + 1) * 3
    }
    if (o === 'dig') ostapB.d.v.armR0 = 70 + Math.sin(t * 6) * 8
    if (o === 'off' || ip === 'off') {
      // «Вздрагивая от ночной сырости»
      for (const a of [ostapB, ipp]) if (a.d.root.visible) a.d.v.headZ = Math.sin(t * 29 + (a === ipp ? 1 : 0)) * 2.5
    }
    if (ippK.d.root.visible) {
      ippK.d.v.armR0 = 64 + Math.sin(t * 4.2) * 5
      ippK.d.v.armR1 = -8 + Math.sin(t * 2.7) * 6
    }
    // пыль из стула
    dust.forEach((p, i) => {
      const q = dustP < 0 ? -1 : (dustP * 1.6 + i * 0.22) % 1
      p.material.opacity = q < 0 ? 0 : 0.5 * Math.sin(q * Math.PI) * (1 - dustP)
      p.position.set(CH[0] + Math.sin(i * 2.1) * 0.2 + q * 0.3, UP + 0.55 + q * 0.7, CH[2] + Math.cos(i * 1.7) * 0.2)
      p.scale.setScalar(0.3 + q * 0.7)
    })
    // стул: подняли — и за борт
    if (fly.group.visible) {
      const e = t - Number(was.flyT ?? t)
      const u = clamp01((e - 0.9) / 1.6)
      const lift = smooth(0, 0.8, e)
      const x = -19.9 - u * 1.3
      const z = -2.9 - lift * 0.3 - u * 7.5
      const y = UP + 0.9 + lift * 0.95 + u * 1.6 - u * u * (UP + 3.6)
      fly.group.position.set(x, y, z)
      fly.group.rotation.set(-u * 5.2, 1.4 + u * 2.2, lift * 0.5 + u * 1.4)
      if (u >= 1) fly.group.visible = false
      if (o === 'throw' && e > 0.9) ostapB.d.set({ bow: 22, armL: [64, 10, 10, 0], armR: [64, 10, 10, 0], head: [0, 10, 0] })
    }
    rings.forEach((s, i) => {
      const q = splashT < 0 ? -1 : splashT * 1.5 - i * 0.12
      const on = q > 0 && q < 1
      s.material.opacity = on ? (i === 0 ? 0.55 : 0.5) * (1 - q) : 0
      if (!on) return
      // всплеск: столб брызг и круги, которые сносит назад
      if (i === 0) {
        s.position.set(SPLASH[0] - q * 0.6, 0.3 + Math.sin(q * Math.PI) * 1.5, SPLASH[2])
        s.scale.set(0.5 + q * 0.7, 0.9 + Math.sin(q * Math.PI) * 1.5, 1)
      } else {
        s.position.set(SPLASH[0] - q * 2.4 + Math.cos(i * 2.2) * q * 1.4, 0.12, SPLASH[2] + Math.sin(i * 2.2) * q * 1.6)
        s.scale.set(1.2 + q * 3.4, 0.5 + q * 0.8, 1)
      }
    })
    // маячок: «На воду лег золотой столбик и поплыл за пароходом»
    if (beacon.visible) {
      const e = t - beaconT0
      const bx = -22 - Math.min(40, e * 1.6)
      const bz = -116
      const fl = flash < 0 ? 0 : Math.sin(Math.min(1, flash * 2.4) * Math.PI)
      beacon.position.set(bx, 3.4, bz)
      beacon.scale.setScalar(3.4 + fl * 9 + Math.sin(t * 3.1) * 0.25)
      beacon.material.opacity = 0.8 + fl * 0.2
      // столбик тянется от огня к пароходу (узким концом — к огню)
      const tx = -21
      const tz = -7
      const len = Math.hypot(bx - tx, bz - tz)
      column.scale.set(2.4 + fl * 1.4, len, 1)
      column.position.set((bx + tx) / 2, 0.03, (bz + tz) / 2)
      column.rotation.set(-Math.PI / 2, Math.atan2(tx - bx, tz - bz), 0)
      ;(column.material as THREE.MeshBasicMaterial).opacity = 0.55 + fl * 0.35 + Math.sin(t * 2.3) * 0.06
    }

    // ── каюта ──
    if (ip === 'despair') {
      // «Отросшие слегка усы двигались… Казалось, что в отчаянии он бьет себя ушами по щекам»
      ipp.d.v.headY = Math.sin(t * 11) * 24
      ipp.d.v.headZ = Math.sin(t * 5.5) * 5
      ipp.d.say(0.2)
      C.ippTwin.say(0.2)
    }
    if (ip === 'rod' && ipp.w.active) ipp.d.v.headX = 12 + Math.sin(t * 2.4) * 3

    // ── мастерская ──
    if (o === 'cut') {
      ostapB.d.v.armR0 = 76 + Math.sin(t * 4.4) * 7
      ostapB.d.v.armR1 = -6 + Math.sin(t * 2.2) * 9
    }

    // ── транспарант тащат к мостику ──
    if (tr === 'drag') {
      const e = t - Number(was.dragT ?? t)
      dragS = Math.min(DRAG_END, TR.w / 2 + Math.max(0, e - 0.6) * 1.25)
      const F = along(dragS)
      const R = along(dragS - 1.98)
      const moving = dragS < DRAG_END - 0.01
      const lift = smooth(0, 0.6, e)
      pF.set(F.x, UP + 0.1 + lift * 0.72 + (moving ? Math.abs(Math.sin(t * 6.4)) * 0.03 : 0), F.z)
      pR.set(R.x, UP + 0.1, R.z)
      layT(pF, pR)
      const heading = Math.atan2(F.tx, F.tz) / D2R
      // пятятся задом: лицом к транспаранту, спиной к мостику
      const pair: [Act, number][] = [
        [ostapD, 1],
        [ipp, -1],
      ]
      for (const [a, s] of pair) {
        if (!a.d.root.visible) continue
        const lx = -F.tz * s * 0.5
        const lz = F.tx * s * 0.5
        a.d.root.position.set(F.x + F.tx * 0.38 + lx, UP + (moving ? Math.abs(Math.sin(t * 6.4 + s)) * 0.03 : 0), F.z + F.tz * 0.38 + lz)
        a.d.v.turn = heading + 180
        a.d.root.rotation.z = moving ? Math.sin(t * 6.4 + s) * 0.05 : 0
      }
      if (zav.d.root.visible && f.zavkhoz === 'lead') {
        // «Перед ними, воздев руки к звездам, бежал толстячок»
        const Zp = along(dragS + 2.7)
        const ahead = dragS + 2.7 > DRAG_END ? dragS + 2.7 - DRAG_END : 0
        zav.d.root.position.set(Zp.x + Zp.tx * ahead, UP + (moving ? Math.abs(Math.sin(t * 9)) * 0.06 : 0), Zp.z + Zp.tz * ahead - ahead * 0.3)
        zav.d.v.turn = moving ? heading : heading + 180
        zav.d.root.rotation.z = moving ? Math.sin(t * 9) * 0.07 : 0
        zav.d.v.armL0 = 164 + Math.sin(t * 5) * 8
        zav.d.v.armR0 = 164 + Math.sin(t * 5 + 1.4) * 8
      }
      const v = views.drag
      v.at = [F.x - F.tx * 0.6, UP + 0.95, F.z - F.tz * 0.6]
    }
    // зажгли
    if (tr === 'lit') {
      const e = t - Number(was.litT ?? t)
      const on = e < 0.12 ? 0 : e < 0.3 ? 0.5 + 0.5 * Math.sin(e * 90) : 1
      const flick = 1 + Math.sin(t * 13) * 0.015
      pink.intensity = 9 * on * flick
    } else {
      pink.intensity = 0
    }
    // огоньки Васюков «сквозили»
    if (town.visible) lamps.forEach((s, i) => (s.material.opacity = 0.55 + 0.4 * Math.sin(t * (1.3 + (i % 5) * 0.4) + i * 1.9)))

    // ── мостик ──
    const zv = f.zavkhoz ?? ''
    if (zv === 'cmd') {
      const e = t - zav.t0
      zav.d.v.armR0 = e < 0.5 ? 150 : 150 - smooth(0.5, 0.75, e) * 110
      if (e < 1.2) zav.d.say(0.2)
    } else if (zv === 'shout') {
      zav.d.root.position.y = UP + Math.abs(Math.sin(t * 7)) * 0.05
      zav.d.v.armR0 = 118 + Math.sin(t * 7) * 16
      zav.d.v.armL0 = 60 + Math.sin(t * 7 + 1) * 20
    } else if (zv === 'call') {
      zav.d.v.armL0 = 150 + Math.sin(t * 4.2) * 16
      zav.d.v.armR0 = 150 + Math.sin(t * 4.2 + 2) * 16
    } else if (zv === 'scold') zav.d.v.headX = 16 + Math.sin(t * 3.3) * 4
    if (elektrik.d.root.visible && f.elektrik === 'wire') {
      elektrik.d.v.armR0 = 142 + Math.sin(t * 3.4) * 9
      elektrik.d.v.armR1 = -4 + Math.sin(t * 1.9) * 8
    }
    if (o === 'look') ostapD.d.v.headY = Math.sin(t * 0.6) * 14

    // ── толпа ──
    const cr = f.crowd ?? ''
    if (cr === 'laugh') {
      // «Зрители засмеялись»
      folkAt.forEach((si, i) => folk.write(i, Math.abs(Math.sin(t * 8.5 + si * 1.7)) * 0.045, Math.sin(t * 5 + si) * 4))
      C.crowd.forEach(({ a }, i) => {
        if (!a.d.root.visible) return
        a.d.v.bow = -4 + Math.sin(t * 7.5 + i * 1.3) * 7
        a.d.v.headZ = Math.sin(t * 5.1 + i) * 7
      })
      was.still = ''
    } else if (cr && changed('still', '1')) {
      folkAt.forEach((_si, i) => folk.write(i))
      for (const { a } of C.crowd) a.d.v.bow = -4
    }
    if (cr) folk.commit()
    if (cr === 'order') nach.d.v.armR0 = 96 + Math.sin(t * 6) * 10

    // ── стычка на корме ──
    const du = f.duel ?? ''
    const day = C.time() === 'day' || C.time() === 'morning'
    glints.forEach((g, i) => {
      const q = du && day ? Math.max(0, Math.sin(t * (1.7 + (i % 4) * 0.6) + i * 2.4)) : 0
      g.material.opacity = q * q * 0.95
    })
    if (du) {
      // «Покачивалась похожая на ухо валторна»
      horn.rotation.z = Math.sin(t * 1.5) * 0.22
      horn.position.y = -0.04 + Math.sin(t * 1.5 + 0.7) * 0.012
      if (du === 'play') {
        // марш — в ногу; негрская пляска — кто во что горазд
        const beat = Math.sin(t * 6.6)
        ;[klarnet, gelikon, valt, ...tromb].forEach((a, i) => {
          a.d.root.position.y = DECK + Math.max(0, beat) * 0.018
          a.d.v.bow = (i === 0 ? 0 : -3) + beat * 2.5
          if (i === 0) a.d.v.armR2 = 70 + Math.sin(t * 13) * 5
          if (i > 2) a.d.v.armL0 = 60 + Math.sin(t * 3.3 + i) * 22
        })
        zvuk.forEach((a, i) => {
          a.d.v.armR0 = 80 + Math.max(0, Math.sin(t * 7 + i * 1.3)) * 50
          a.d.v.armL0 = 60 + Math.max(0, Math.sin(t * 6 + i)) * 30
          a.d.v.headZ = Math.sin(t * 4.3 + i * 2) * 8
          a.d.v.twist = Math.sin(t * 3.1 + i) * 10
        })
      } else if (du === 'stop') {
        // руки с трубами опускаются
        zvuk.forEach((a) => (a.d.v.headZ = a.d.v.twist = 0))
      }
      if (du === 'run' || du === 'taunt' || du === 'face' || du === 'insult') {
        // кларнет помахивает инструментом
        klarnet.d.v.armR1 = -4 + Math.sin(t * 2.6) * 6
      }
    }

    liveFrames()
  })

  return {
    apply(flags: Flags) {
      f = flags
      apply()
      liveFrames()
    },
  }
}
