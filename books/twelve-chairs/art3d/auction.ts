// Аукцион в пассаже на Петровке (глава XVIII; главное действие — в главе XXI «Экзекуция») — в объёме.
// Дом в разрезе, зритель смотрит из +Z в сторону −Z.
//
// Слева — сам пассаж: крытая галерея со стеклянным сводом на железных арках, лавки в два света, наверху —
// гульбище с решёткой; в лавке слева — «машиностроительная выставка, помещавшаяся тут же рядом» с паровозиком
// («Жалко, что цена не проставлена», гл. XXI); справа — двери аукциона под вывеской «АУКЦИОН ГЛАВНАУКИ»
// («Аукцион Главнауки», — говорит Остап).
// Посередине — первая комната аукциона: «Все десять стульев Ипполита Матвеевича стояли вдоль стенки на своих
// гнутых ножках»; над ними — гобелен «Охотник, стреляющий диких уток» и пейзаж художника Петунина; полки
// и стол с «гилью и дичью» (гл. XXI): бронзовое «Правосудие» и его пара, бюстик Александра Третьего, бюстик
// Наполеона, соусник, гербовые тарелки, подстаканник, бисерный ридикюль, горелка от примуса; «прилавок выдачи»
// с продавцом; стеклянная дверь в зал («Теперь они могли смотреть на торжище только через стеклянную дверь»).
// Справа — аукционный зал: лепной карниз, «сильные электрические лампы», помост с фанерной кафедрой
// и «черным лакированным молоточком», рефлектор на треноге над местом показа («Василий, подайте один стул
// под рефлектор»), скамьи рядами (гл. XXI: «в четвертом ряду справа»).
//
// Время: day — после торгов («Сегодня торг уже кончился»); evening — горят лампы (торг с пяти часов, гл. XXI).
// Флаги:
//   ostap / ipp = run | look | counter | sit | lots | door | row   (row — четвёртый ряд справа, гл. XXI;
//                 ostap=back — в том же ряду спиной к кафедре: «Остап сидел спиной к аукционисту»);
//   seller=0 — убрать продавца из-за прилавка;
//   public=1 — скамьи заполнены публикой; auct=1 — аукционист за кафедрой (эффект gavel — удар молотка);
//   vasily=1 — служитель Василий у помоста;
//   refl=1 — один стул «под рефлектором» (у стены их тогда на один меньше);
//   chairs=N — сколько стульев ещё стоит у стены (их продают поодиночке, гл. XXI).
// Виды говорящих (ostap, ipp) следуют за куклой; seller — у прилавка.

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Doll, type Pose } from '../../../src/stage3d/doll'
import { type Flags, type Kit, type V3 } from '../../../src/stage3d/kit'
import { canvasTex, chintz, ensureDrawn, plaster, planks, signTex, speckle, stains } from '../../../src/stage3d/textures'
import { OSTAP_DANDY } from './cast'
import { AUKCIONIST, IPPOLIT_BALD_HAT, PRODAVEC, PUBLIKA, VASILY } from './cast/ch18'
import { arch, chairSet, chairShow, hole, picture, rep, room, tm, turnTo, wallX, wallZ } from './parts/cutaway'
import { chairMats } from './parts/gambs'
import { marbleTex, rect, rod, type P2 } from './parts/shapes'

const SERIF = "'Old Standard TT', Georgia, serif"

// ───────────── размеры ─────────────

const T = 0.3
const ZF = 1.4
/** Высота комнат аукциона, верх перекрытия; пассаж: гульбище, пята и верх свода. */
const H = 5.2
const HT = 5.8
const PG = 4.4
const PV = 8.4
/** Внутренние грани по X. */
const X = { p0: -17.0, p1: -8.6, r0: -8.3, r1: -0.15, h0: 0.15, h1: 14.0 }
/** Задние стены: пассаж уходит вглубь, первая комната, зал. */
const ZP = -15.0
const ZR = -7.0
const ZH = -9.0

/** Двери: из пассажа в аукцион, стеклянная дверь в зал. */
const ADOOR = { z0: -3.2, z1: -1.4, h: 2.9 }
const GDOOR = { z0: -6.3, z1: -4.7, h: 2.6 }
/** Десять стульев вдоль задней стены первой комнаты. */
const CHAIR_Z = ZR + 0.42
const CHAIR_X = Array.from({ length: 10 }, (_, i) => -7.45 + i * 0.6)
/** Прилавок выдачи (вдоль правой стены первой комнаты), стол с вещами. */
const COUNTER = { x: X.r1 - 0.85, z0: -3.9, z1: -0.7 }
const LOTS = { x: -5.0, z: -2.3 }
/** Зал: помост, кафедра, рефлектор и место показа, скамьи. */
const DAIS = { x0: 3.8, x1: 10.6, z0: ZH, z1: ZH + 1.7, h: 0.45 }
const PODIUM = { x: 7.2, z: ZH + 0.9 }
const SHOW = { x: 8.8, z: ZH + 2.5 }
const ROWS = Array.from({ length: 7 }, (_, i) => -5.6 + i * 0.92)
const BENCH = { l: [1.0, 6.5] as [number, number], r: [7.9, 13.4] as [number, number] }
/** Лампы зала. */
const LAMPS: V3[] = [
  [3.6, H - 1.1, -5.0],
  [7.2, H - 1.1, -5.0],
  [10.8, H - 1.1, -5.0],
  [3.6, H - 1.1, -1.2],
  [10.8, H - 1.1, -1.2],
]
/** Паровозик машиностроительной выставки. */
const LOCO = { x: -14.8, z: -1.8 }

// ───────────── фактуры ─────────────

/** Плиты пола пассажа: серые и белые, «в шашку». */
function tilesTex(): THREE.CanvasTexture {
  return canvasTex('auc-tiles', 256, 256, (ctx, w, h, rnd) => {
    const s = 64
    for (let y = 0; y < h; y += s)
      for (let x = 0; x < w; x += s) {
        const k = ((x + y) / s) % 2 ? 0.62 : 0.86
        ctx.fillStyle = `rgb(${Math.round(220 * k)},${Math.round(214 * k)},${Math.round(200 * k)})`
        ctx.fillRect(x, y, s, s)
        ctx.fillStyle = 'rgba(40,36,30,0.4)'
        ctx.fillRect(x, y, s, 1.5)
        ctx.fillRect(x, y, 1.5, s)
      }
    stains(ctx, w, h, rnd, 10, 0.14, 0.5)
    speckle(ctx, w, h, rnd, 1500, 0.06)
  })
}

/** Паркет зала. */
function floorTex(): THREE.CanvasTexture {
  return canvasTex('auc-parquet', 256, 256, (ctx, w, h, rnd) => {
    for (let y = 0; y < h; y += 32)
      for (let x = (y / 32) % 2 ? -32 : 0; x < w; x += 64) {
        const k = 0.8 + rnd() * 0.3
        ctx.fillStyle = `rgb(${Math.round(150 * k)},${Math.round(104 * k)},${Math.round(62 * k)})`
        ctx.fillRect(x, y, 64, 32)
        ctx.strokeStyle = 'rgba(30,18,8,0.5)'
        ctx.strokeRect(x + 0.5, y + 0.5, 63, 31)
      }
    stains(ctx, w, h, rnd, 12, 0.16, 0.6)
  })
}

/** Гобелен «Охотник, стреляющий диких уток». */
function hunterTex(): THREE.CanvasTexture {
  return canvasTex('auc-hunter', 256, 192, (ctx, w, h, rnd) => {
    const sky = ctx.createLinearGradient(0, 0, 0, h * 0.6)
    sky.addColorStop(0, '#a9b29a')
    sky.addColorStop(1, '#d4caa0')
    ctx.fillStyle = sky
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#6f7a4c'
    ctx.fillRect(0, h * 0.58, w, h * 0.42)
    ctx.fillStyle = '#5a7a8a'
    ctx.beginPath()
    ctx.ellipse(w * 0.62, h * 0.72, w * 0.3, h * 0.08, 0, 0, Math.PI * 2)
    ctx.fill()
    // камыш
    ctx.strokeStyle = '#4a5a30'
    ctx.lineWidth = 2
    for (let i = 0; i < 24; i++) {
      const x = w * 0.35 + rnd() * w * 0.6
      ctx.beginPath()
      ctx.moveTo(x, h * 0.78)
      ctx.lineTo(x + (rnd() - 0.5) * 6, h * 0.6 - rnd() * 18)
      ctx.stroke()
    }
    // охотник с ружьём
    ctx.fillStyle = '#3a3226'
    ctx.fillRect(w * 0.16, h * 0.42, 14, 40)
    ctx.beginPath()
    ctx.arc(w * 0.16 + 7, h * 0.38, 7, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#7a3a22'
    ctx.fillRect(w * 0.16 - 2, h * 0.32, 18, 5)
    ctx.strokeStyle = '#2a241c'
    ctx.lineWidth = 3
    ctx.beginPath()
    ctx.moveTo(w * 0.16 + 10, h * 0.46)
    ctx.lineTo(w * 0.36, h * 0.3)
    ctx.stroke()
    // дымок выстрела и утки
    ctx.fillStyle = 'rgba(240,236,220,0.8)'
    ctx.beginPath()
    ctx.arc(w * 0.38, h * 0.29, 6, 0, Math.PI * 2)
    ctx.fill()
    ctx.strokeStyle = '#2a241c'
    ctx.lineWidth = 2
    for (const [x, y] of [
      [0.55, 0.2],
      [0.66, 0.16],
      [0.74, 0.24],
    ]) {
      ctx.beginPath()
      ctx.moveTo(w * x - 8, h * y)
      ctx.quadraticCurveTo(w * x - 3, h * y - 6, w * x, h * y)
      ctx.quadraticCurveTo(w * x + 3, h * y - 6, w * x + 8, h * y)
      ctx.stroke()
    }
    // кайма
    ctx.strokeStyle = '#8a6a3a'
    ctx.lineWidth = 8
    ctx.strokeRect(4, 4, w - 8, h - 8)
    for (let i = 0; i < w; i += 2) {
      ctx.fillStyle = `rgba(0,0,0,${0.03 + rnd() * 0.05})`
      ctx.fillRect(i, 0, 1, h)
    }
  })
}

/** Пейзаж художника Петунина: берёзы, речка, закат. */
function landscapeTex(): THREE.CanvasTexture {
  return canvasTex('auc-petunin', 160, 112, (ctx, w, h, rnd) => {
    const g = ctx.createLinearGradient(0, 0, 0, h)
    g.addColorStop(0, '#c9a878')
    g.addColorStop(0.55, '#e4c88e')
    g.addColorStop(1, '#5a6a46')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#6a8a9a'
    ctx.fillRect(0, h * 0.68, w, h * 0.1)
    for (let i = 0; i < 6; i++) {
      const x = 14 + i * 26 + rnd() * 6
      ctx.fillStyle = '#e8e0cc'
      ctx.fillRect(x, h * 0.28, 3, h * 0.42)
      ctx.fillStyle = '#5a7a3a'
      ctx.beginPath()
      ctx.arc(x + 1, h * 0.26, 10, 0, Math.PI * 2)
      ctx.fill()
    }
  })
}

/** Ткань занавеса за кафедрой. */
function velvetTex(): THREE.CanvasTexture {
  return canvasTex('auc-velvet', 64, 64, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#8a1e16'
    ctx.fillRect(0, 0, w, h)
    for (let x = 0; x < w; x += 2) {
      ctx.fillStyle = `rgba(0,0,0,${0.04 + rnd() * 0.06})`
      ctx.fillRect(x, 0, 1, h)
    }
  })
}

/** Ярлыки лотов: номер на картонке. */
function tagTex(n: number): THREE.CanvasTexture {
  return canvasTex(`auc-tag:${n}`, 64, 32, (ctx, w, h) => {
    ctx.fillStyle = '#efe6cc'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#1c1915'
    ctx.font = `bold 20px ${SERIF}`
    ctx.textAlign = 'center'
    ctx.fillText(`№ ${n}`, w / 2, 23)
  })
}

// ───────────── материалы ─────────────

interface Mats {
  cut: THREE.Material
  core: THREE.Material
  frame: THREE.Material
  glass: THREE.MeshStandardMaterial
  iron: THREE.Material
  gilt: THREE.Material
  bronze: THREE.Material
  white: THREE.Material
  wood: THREE.Material
  woodD: THREE.Material
  ply: THREE.Material
  marble: THREE.Material
  black: THREE.Material
}

function mats(k: Kit): Mats {
  return {
    cut: tm(k, rep(plaster('#cbbd9f', { worn: 0.3, key: 'auc-cut' }), 1 / 3), { rough: 0.95 }),
    core: k.mat('#b9ab90', { rough: 0.95 }),
    frame: k.mat('#ece6d6', { rough: 0.6 }),
    glass: new THREE.MeshStandardMaterial({ color: '#d6e2e0', roughness: 0.05, metalness: 0.2, transparent: true, opacity: 0.18, depthWrite: false }),
    iron: k.mat('#2e2c2a', { rough: 0.5, metal: 0.55 }),
    gilt: k.mat('#c9a24a', { rough: 0.32, metal: 0.82 }),
    bronze: k.mat('#8a6a34', { rough: 0.38, metal: 0.78 }),
    white: k.mat('#eee8da', { rough: 0.55 }),
    wood: k.mat('#6b4a2c', { rough: 0.55 }),
    woodD: k.mat('#3e2a1a', { rough: 0.55 }),
    ply: k.mat('#c8a46a', { rough: 0.7 }),
    marble: tm(k, marbleTex('auc-white', '#efebe2', '#a8a294', 9), { rough: 0.3 }),
    black: k.mat('#141210', { rough: 0.18 }),
  }
}

// ───────────── оболочка ─────────────

function shell(k: Kit, M: Mats): void {
  const g = k.group()
  const core = M.core
  const yb = -0.5
  // стены поперёк фасада
  wallZ(k, X.p0 - T, T, ZP - T, ZF, yb, PV + 1.6, core, [], g)
  wallZ(k, X.p1, T, ZP - T, ZF, yb, PV + 1.6, core, [arch(ADOOR.z0, 0, ADOOR.z1 - ADOOR.z0, ADOOR.h), hole(-6.4, 0.6, 2.2, 2.4), hole(-0.4, 0.6, 1.2, 2.4)], g)
  wallZ(k, X.r1, T, ZH - T, ZF, yb, HT + 1.6, core, [hole(GDOOR.z0, 0, GDOOR.z1 - GDOOR.z0, GDOOR.h)], g)
  wallZ(k, X.h1, T, ZH - T, ZF, yb, HT + 1.6, core, [hole(-7.6, 1.0, 1.3, 3.2), hole(-4.6, 1.0, 1.3, 3.2), hole(-1.6, 1.0, 1.3, 3.2)], g)
  // задние стены
  wallX(k, X.p0 - T, X.p1 + T, ZP, T, yb, PV + 1.6, core, [arch(X.p0 + 1.4, 0, X.p1 - X.p0 - 2.8, 6.6)], g)
  wallX(k, X.p1, X.r1 + T, ZR, T, yb, HT + 1.6, core, [], g)
  wallX(k, X.r1, X.h1 + T, ZH, T, yb, HT + 1.6, core, [], g)
  // полы и перекрытия
  k.box(X.h1 - X.p0 + 2 * T, 0.46, ZF - ZP + T, core, (X.p0 + X.h1) / 2, yb, (ZF + ZP - T) / 2, { parent: g, cast: false })
  k.box(X.h1 - X.p1, HT + 1.6 - H, ZF - ZH + T, core, (X.p1 + X.h1) / 2, H, (ZF + ZH - T) / 2, { parent: g })
  k.bake(g)
  // срез: лист с проёмами
  const vault: P2[] = [
    [X.p0 + 0.02, 0],
    [X.p1 - 0.02, 0],
    [X.p1 - 0.02, PV],
  ]
  const r = (X.p1 - X.p0) / 2 - 0.02
  for (let i = 1; i < 20; i++) {
    const a = (i / 20) * Math.PI
    vault.push([(X.p0 + X.p1) / 2 + Math.cos(a) * r, PV + Math.sin(a) * r * 0.55])
  }
  vault.push([X.p0 + 0.02, PV])
  k.extrude(rect(X.p0 - T - 0.2, -0.5, X.h1 - X.p0 + 2 * T + 0.4, PV + 2.4 + 0.5), 0.05, M.cut, 0, 0, ZF + 0.05, {
    holes: [vault, rect(X.r0, 0, X.r1 - X.r0, H), rect(X.h0, 0, X.h1 - X.h0, H)],
    cast: false,
  })
  // карниз над срезом и кровля над аукционом
  k.box(X.h1 - X.p1 + 0.6, 0.18, 0.4, M.white, (X.p1 + X.h1) / 2, HT + 1.6, ZF - 0.1, { parent: k.root })
  // земля перед домом
  k.box(60, 0.2, 10, tm(k, rep(plaster('#9a9282', { worn: 0.5, key: 'auc-walk' }), 20, 3.4), { rough: 1 }), 0, -0.7, ZF + 5, { cast: false })
}

// ───────────── пассаж ─────────────

function passage(k: Kit, M: Mats): void {
  const g = k.group()
  const wall = tm(k, rep(plaster('#d8ceb4', { worn: 0.12, key: 'auc-pass2' }), 0.4), { rough: 0.9 })
  room(k, { x0: X.p0, x1: X.p1, y0: 0, y1: PV, zb: ZP, zf: ZF, wall, floor: tm(k, rep(tilesTex(), 1 / 1.4), { rough: 0.4 }), ceil: null, back: [arch(X.p0 + 1.4, 0, X.p1 - X.p0 - 2.8, 6.6)], right: [arch(ADOOR.z0, 0, ADOOR.z1 - ADOOR.z0, ADOOR.h), hole(-6.4, 0.6, 2.2, 2.4), hole(-0.4, 0.6, 1.2, 2.4)], base: M.woodD }, g)
  // лавки по левой стене: витрины в два света, вывески
  const bays: [number, number, string][] = [
    [-3.2, 0.9, 'МАШИНОСТРОИТЕЛЬНАЯ ВЫСТАВКА'],
    [-8.0, -4.2, 'ЧАСЫ · ЗОЛОТО'],
    [-12.8, -9.0, 'ГАЛАНТЕРЕЯ'],
  ]
  for (const [z0, z1, name] of bays) {
    const w = z1 - z0
    // рама витрины и стекло
    const zc = (z0 + z1) / 2
    k.box(0.12, 0.12, w, M.woodD, X.p0 + 0.08, 2.9, zc, { parent: g })
    for (const z of [z0, z1]) k.box(0.14, 2.9, 0.14, M.woodD, X.p0 + 0.08, 0, z, { parent: g })
    k.box(0.1, 0.6, w, M.woodD, X.p0 + 0.08, 0, zc, { parent: g })
    if (!name.startsWith('МАШ')) k.box(0.02, 2.2, w - 0.2, M.glass, X.p0 + 0.06, 0.65, zc, { parent: g, cast: false })
    // вывеска над витриной
    const sign = signTex(`auc-bay:${name}`, 6, 0.8, [{ text: name, size: 0.42, color: '#e2c46a', ls: 0.12 }], { bg: '#1e2a26', worn: 0.25 })
    k.plane(Math.min(w - 0.2, 3.6), 0.46, k.mat('#ffffff', { map: sign, rough: 0.5 }), X.p0 + 0.05, 3.35, zc, { parent: g, ry: 90 })
    // верхний свет: окна лавок над гульбищем
    for (let i = 0; i < 2; i++) k.box(0.04, 1.6, w / 2 - 0.4, k.mat('#3a4446', { rough: 0.3 }), X.p0 + 0.04, PG + 1.0, z0 + (w / 4) * (1 + i * 2), { parent: g, cast: false })
  }
  // гульбище по обеим сторонам: настил, решётка
  for (const [x, s] of [
    [X.p0, 1],
    [X.p1, -1],
  ] as const) {
    k.box(1.3, 0.2, ZF - ZP, M.woodD, x + s * 0.65, PG - 0.2, (ZF + ZP) / 2, { parent: g })
    k.box(0.05, 0.05, ZF - ZP, M.iron, x + s * 1.28, PG + 0.95, (ZF + ZP) / 2, { parent: g })
    for (let z = ZP + 0.3; z < ZF; z += 0.3) k.box(0.02, 0.95, 0.02, M.iron, x + s * 1.28, PG, z, { parent: g, cast: false })
    for (let z = ZP + 1.5; z < ZF; z += 3.0) k.cyl(0.07, 0.07, PG - 0.2, M.iron, x + s * 1.2, 0, z, { parent: g, seg: 8 })
  }
  // вывеска аукциона над дверями
  const auc = signTex('auc-sign', 6.4, 1.0, [{ text: 'АУКЦИОН ГЛАВНАУКИ', size: 0.5, color: '#e9dcb4', ls: 0.14, serif: true }], { bg: '#5a1a14', border: '#c9a24a', worn: 0.2 })
  k.plane(2.6, 0.42, k.mat('#ffffff', { map: auc, rough: 0.5 }), X.p1 - 0.04, ADOOR.h + 0.42, (ADOOR.z0 + ADOOR.z1) / 2, { parent: g, ry: -90 })
  // двери аукциона (распахнуты) и витрины по сторонам
  for (const s of [-1, 1]) {
    const hinge = s < 0 ? ADOOR.z0 : ADOOR.z1
    const d = k.group(X.p1 - 0.02, 0, hinge, { parent: g, ry: s < 0 ? -65 : 65 })
    const lw = (ADOOR.z1 - ADOOR.z0) / 2
    k.box(0.05, ADOOR.h - lw - 0.02, lw, M.woodD, -0.03, 0, -s * lw * 0.5 * -1, { parent: d })
  }
  for (const [z, w] of [
    [-5.3, 2.2],
    [0.2, 1.2],
  ])
    k.box(0.02, 2.4, w, M.glass, X.p1 + T / 2, 0.6, z, { parent: g, cast: false })
  k.bake(g)
  // стеклянный свод на железных арках
  const vg = k.group()
  const r = (X.p1 - X.p0) / 2
  const cx = (X.p0 + X.p1) / 2
  for (let z = ZP + 0.5; z < ZF; z += 2.0) {
    const rib = new THREE.Mesh(new THREE.TorusGeometry(r, 0.05, 6, 24, Math.PI), M.iron)
    rib.position.set(cx, PV, z)
    rib.scale.set(1, 0.55, 1)
    rib.castShadow = true
    vg.add(rib)
  }
  k.box(X.p1 - X.p0, 0.12, ZF - ZP, M.iron, cx, PV - 0.12, (ZF + ZP) / 2, { parent: vg, rx: 0 })
  const glassV = new THREE.Mesh(
    new THREE.CylinderGeometry(r - 0.02, r - 0.02, ZF - ZP, 24, 1, true, Math.PI / 2, Math.PI),
    new THREE.MeshStandardMaterial({ color: '#e8f0ee', roughness: 0.1, metalness: 0.1, transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false }),
  )
  glassV.rotation.x = Math.PI / 2
  glassV.scale.set(1, 1, 0.55)
  glassV.position.set(cx, PV, (ZF + ZP) / 2)
  vg.add(glassV)
  // фонари на цепях
  for (const z of [-11, -6, -1]) {
    rod(k, [cx, PV + 1.2, z], [cx, PG + 0.6, z], 0.012, M.iron, vg)
    k.cyl(0.22, 0.12, 0.5, M.iron, cx, PG + 0.1, z, { parent: vg, seg: 8 })
    k.ball(0.14, k.mat('#f2ead2', { rough: 0.2, emissive: '#3a3020' }), cx, PG + 0.1, z, { parent: vg, cast: false })
  }
  k.root.add(vg)
}

/** Паровозик машиностроительной выставки: котёл, труба, будка, колёса — на помосте за шнуром. */
function locomotive(k: Kit, M: Mats): void {
  const g = k.group(LOCO.x, 0, LOCO.z, { ry: 20 })
  const green = k.mat('#2e4a3a', { rough: 0.35, metal: 0.2 })
  const red = k.mat('#8a2a1e', { rough: 0.5 })
  k.box(1.4, 0.18, 3.0, M.woodD, 0, 0, 0, { parent: g })
  for (const z of [-1.0, -0.2, 0.6]) {
    for (const s of [-1, 1]) {
      const w = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.08, 16), red)
      w.rotation.z = Math.PI / 2
      w.position.set(s * 0.42, 0.46, z)
      w.castShadow = true
      g.add(w)
    }
  }
  k.box(0.9, 0.12, 2.6, M.iron, 0, 0.5, -0.1, { parent: g })
  const boiler = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 1.6, 18), green)
  boiler.rotation.x = Math.PI / 2
  boiler.position.set(0, 0.98, 0.25)
  boiler.castShadow = true
  g.add(boiler)
  k.cyl(0.1, 0.16, 0.6, M.iron, 0, 1.28, 0.85, { parent: g, seg: 10 })
  k.cyl(0.2, 0.12, 0.12, M.iron, 0, 1.88, 0.85, { parent: g, seg: 10 })
  k.ball(0.14, M.gilt, 0, 1.36, 0.3, { parent: g })
  k.box(0.9, 1.0, 0.8, green, 0, 0.62, -0.9, { parent: g })
  k.box(1.0, 0.08, 0.95, M.iron, 0, 1.62, -0.9, { parent: g })
  k.box(0.6, 0.12, 0.3, red, 0, 0.5, 1.3, { parent: g })
  // табличка без цены: «Жалко, что цена не проставлена»
  const lbl = signTex('auc-loco', 1.6, 0.5, [{ text: 'ПАРОВОЗ', size: 0.22, color: '#1c1915', ls: 0.2 }, { text: 'мод. 1:4', size: 0.14, color: '#3a3028', serif: true }], { bg: '#efe8d4', worn: 0.2 })
  k.cyl(0.015, 0.015, 0.9, M.gilt, 0.85, 0, 1.2, { parent: g, seg: 6 })
  k.box(0.32, 0.12, 0.01, k.mat('#ffffff', { map: lbl, rough: 0.8 }), 0.85, 0.92, 1.21, { parent: g, rx: -20 })
  k.bake(g)
}

// ───────────── первая комната ─────────────

interface Room1 {
  chairs: THREE.InstancedMesh[]
}

/** Бронзовая фигурка «Правосудие»: женщина с весами и мечом на подставке. */
function justice(k: Kit, M: Mats, x: number, y: number, z: number, parent: THREE.Object3D, turn = 0): void {
  const g = k.group(x, y, z, { parent, ry: turn })
  k.box(0.16, 0.06, 0.16, M.marble, 0, 0, 0, { parent: g })
  k.lathe(
    [
      [0.06, 0],
      [0.05, 0.1],
      [0.035, 0.2],
      [0.04, 0.24],
      [0.02, 0.27],
      [0.001, 0.27],
    ],
    M.bronze,
    0,
    0.06,
    0,
    { parent: g },
  )
  k.ball(0.028, M.bronze, 0, 0.36, 0, { parent: g })
  rod(k, [-0.02, 0.3, 0.01], [-0.09, 0.42, 0.02], 0.007, M.bronze, g, 5)
  rod(k, [-0.13, 0.42, 0.02], [-0.05, 0.42, 0.02], 0.004, M.bronze, g, 4)
  for (const s of [-1, 1]) k.cyl(0.025, 0.025, 0.004, M.bronze, -0.09 + s * 0.04, 0.36, 0.02, { parent: g, seg: 10 })
  rod(k, [0.02, 0.3, 0.01], [0.1, 0.46, 0.02], 0.006, M.bronze, g, 5)
}

/** Бюстик на подставке (Александр Третий, Наполеон). */
function bust(k: Kit, M: Mats, x: number, y: number, z: number, parent: THREE.Object3D, napoleon: boolean): void {
  const g = k.group(x, y, z, { parent })
  k.box(0.12, 0.08, 0.12, M.marble, 0, 0, 0, { parent: g })
  k.ball(0.07, M.bronze, 0, 0.13, 0, { parent: g, scale: [1.3, 0.8, 0.9] })
  k.ball(0.05, M.bronze, 0, 0.23, 0, { parent: g, scale: [0.9, 1.1, 1] })
  if (napoleon) k.ball(0.06, M.bronze, 0, 0.29, -0.01, { parent: g, scale: [1.6, 0.5, 0.7] })
  else k.ball(0.045, M.bronze, 0, 0.2, 0.03, { parent: g, scale: [1, 1.2, 0.6] })
}

function room1(k: Kit, M: Mats): Room1 {
  const g = k.group()
  const wall = tm(k, rep(plaster('#c8ccb4', { worn: 0.4, key: 'auc-room' }), 0.45), { rough: 0.9 })
  const floor = tm(k, rep(planks('#7a5a3c', { n: 8, worn: 0.6, key: 'auc-roomfloor' }), 0.5), { rough: 0.8 })
  room(
    k,
    {
      x0: X.r0,
      x1: X.r1,
      y0: 0,
      y1: H,
      zb: ZR,
      zf: ZF,
      wall,
      floor,
      ceil: k.mat('#e6e0d0', { rough: 1 }),
      left: [arch(ADOOR.z0, 0, ADOOR.z1 - ADOOR.z0, ADOOR.h), hole(-6.4, 0.6, 2.2, 2.4), hole(-0.4, 0.6, 1.2, 2.4)],
      right: [hole(GDOOR.z0, 0, GDOOR.z1 - GDOOR.z0, GDOOR.h)],
      dado: { h: 1.0, m: tm(k, rep(planks('#5a4028', { dir: 'v', n: 10, worn: 0.4, key: 'auc-dado' }), 6, 1), { rough: 0.6 }) },
      trim: M.white,
      base: M.woodD,
    },
    g,
  )
  // стеклянная дверь в зал: рама, стекло в мелкой расстекловке
  const dz = (GDOOR.z0 + GDOOR.z1) / 2
  const dw = GDOOR.z1 - GDOOR.z0
  const dg = k.group(X.r1 + T / 2, 0, dz, { parent: g, ry: 90 })
  k.box(dw, 0.08, 0.08, M.woodD, 0, GDOOR.h - 0.08, 0, { parent: dg })
  for (const s of [-1, 1]) k.box(0.08, GDOOR.h, 0.08, M.woodD, s * (dw / 2 - 0.04), 0, 0, { parent: dg })
  k.box(0.05, GDOOR.h, 0.06, M.woodD, 0, 0, 0, { parent: dg })
  for (let i = 1; i < 5; i++) k.box(dw, 0.035, 0.05, M.woodD, 0, (GDOOR.h / 5) * i, 0, { parent: dg, cast: false })
  k.box(0.08, 0.5, 0.06, M.woodD, 0, 0, 0, { parent: dg })
  k.plane(dw - 0.1, GDOOR.h - 0.1, M.glass, 0, GDOOR.h / 2, 0.0, { parent: dg })
  k.box(0.04, 0.04, 0.08, M.gilt, dw / 2 - 0.2, 1.05, 0.06, { parent: dg })
  // гобелен «Охотник, стреляющий диких уток» и пейзаж Петунина — над стульями
  const tap = k.group(-4.6, 3.3, ZR + 0.04, { parent: g })
  k.plane(2.2, 1.6, k.mat('#ffffff', { map: hunterTex(), rough: 1 }), 0, 0, 0.012, { parent: tap })
  rod(k, [-1.2, 0.84, 0.03], [1.2, 0.84, 0.03], 0.018, M.woodD, tap)
  picture(k, landscapeTex(), 0.9, 0.62, -1.7, 3.2, ZR + 0.04, M.gilt, g)
  picture(k, landscapeTex(), 0.5, 0.36, -7.3, 3.4, ZR + 0.04, M.gilt, g)
  // полки с вещами по левой стене
  const shelf = k.group(X.r0 + 0.3, 0, -5.0, { parent: g, ry: 90 })
  k.box(2.6, 2.2, 0.45, M.woodD, 0, 0, -0.02, { parent: shelf })
  for (let i = 1; i < 5; i++) k.box(2.5, 0.03, 0.4, M.wood, 0, i * 0.5, 0.0, { parent: shelf, cast: false })
  // фарфор, бронза, стекло баккара на полках
  const porc = k.mat('#f0ece0', { rough: 0.22 })
  const crystal = k.mat('#e8eef0', { rough: 0.08, metal: 0.3, transparent: true, opacity: 0.6 })
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 5; j++) {
      const x = -1.0 + j * 0.5
      const y = 0.53 + i * 0.5
      if ((i + j) % 3 === 0) k.lathe([[0.001, 0], [0.06, 0], [0.08, 0.12], [0.05, 0.2], [0.001, 0.2]], porc, x, y, 0.05, { parent: shelf })
      else if ((i + j) % 3 === 1) k.cyl(0.05, 0.04, 0.14, crystal, x, y, 0.05, { parent: shelf, seg: 10 })
      else k.cyl(0.11, 0.11, 0.02, porc, x, y + 0.11, -0.05, { parent: shelf, rx: 70, seg: 18 })
    }
  // стол с «гилью и дичью»
  const tb = k.group(LOTS.x, 0, LOTS.z, { parent: g })
  k.box(1.8, 0.05, 0.9, M.wood, 0, 0.74, 0, { parent: tb })
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) k.box(0.06, 0.74, 0.06, M.woodD, sx * 0.84, 0, sz * 0.39, { parent: tb })
  k.box(1.76, 0.006, 0.86, k.mat('#5a2a24', { rough: 0.9 }), 0, 0.79, 0, { parent: tb, cast: false })
  justice(k, M, -0.6, 0.795, -0.15, tb, 10)
  justice(k, M, -0.3, 0.795, -0.2, tb, -15)
  bust(k, M, 0.0, 0.795, -0.2, tb, false)
  bust(k, M, 0.25, 0.795, -0.15, tb, true)
  // соусник, гербовые тарелки, подстаканник, бисерный ридикюль, горелка от примуса
  k.lathe([[0.001, 0], [0.05, 0], [0.09, 0.05], [0.1, 0.08], [0.001, 0.08]], porc, 0.55, 0.795, 0.1, { parent: tb })
  for (let i = 0; i < 3; i++) k.cyl(0.11, 0.1, 0.012, porc, 0.6 - i * 0.03, 0.8 + i * 0.012, -0.22, { parent: tb, seg: 18 })
  k.cyl(0.035, 0.03, 0.09, k.mat('#c8c8c4', { rough: 0.25, metal: 0.8 }), -0.05, 0.795, 0.25, { parent: tb, seg: 10 })
  k.ball(0.06, k.mat('#7a4a6a', { rough: 0.6 }), 0.25, 0.83, 0.25, { parent: tb, scale: [1, 0.7, 0.5] })
  k.cyl(0.08, 0.08, 0.05, k.mat('#a08a4a', { rough: 0.3, metal: 0.7 }), -0.55, 0.795, 0.25, { parent: tb, seg: 12 })
  for (const [i, x] of [
    [12, -0.6],
    [27, 0.0],
    [31, 0.55],
  ] as const)
    k.plane(0.1, 0.05, k.mat('#ffffff', { map: tagTex(i), rough: 0.8 }), x, 0.81, 0.46, { parent: tb, rx: -70 })
  // прилавок выдачи: стойка с барьером, весы, квитанции
  const cg = k.group(COUNTER.x, 0, (COUNTER.z0 + COUNTER.z1) / 2, { parent: g })
  const cl = COUNTER.z1 - COUNTER.z0
  k.box(0.6, 1.0, cl, M.wood, 0, 0, 0, { parent: cg })
  k.box(0.7, 0.05, cl + 0.1, M.woodD, 0, 1.0, 0, { parent: cg })
  for (let i = 0; i < 4; i++) k.box(0.02, 0.6, cl / 5, M.woodD, -0.31, 0.2, -cl / 2 + cl / 8 + (i * cl) / 4, { parent: cg, cast: false })
  k.box(0.22, 0.03, 0.3, k.mat('#efe6cc', { rough: 0.9 }), -0.05, 1.05, -0.5, { parent: cg, cast: false })
  const sign = signTex('auc-vydacha', 2.4, 0.5, [{ text: 'ВЫДАЧА ВЕЩЕЙ', size: 0.26, color: '#1c1915', ls: 0.15 }], { bg: '#e8dcc0', worn: 0.3 })
  k.plane(1.4, 0.3, k.mat('#ffffff', { map: sign, rough: 0.6 }), X.r1 - 0.05, 2.5, (COUNTER.z0 + COUNTER.z1) / 2, { parent: g, ry: -90 })
  k.bake(g)
  // десять стульев вдоль стенки — общим набором (по одному можно спрятать: их продают поодиночке)
  const CM = chairMats(k)
  const chairs = chairSet(
    k,
    CM,
    CHAIR_X.map((x) => ({ x, y: 0, z: CHAIR_Z, turn: 0 })),
    k.root,
  )
  return { chairs }
}

// ───────────── зал ─────────────

interface Hall {
  bulbs: THREE.Mesh[]
  gavel: THREE.Group
  spot: THREE.SpotLight
}

function hall(k: Kit, M: Mats): Hall {
  const g = k.group()
  const wall = tm(k, rep(plaster('#e6dcc4', { worn: 0.35, key: 'auc-hall' }), 0.45), { rough: 0.9 })
  room(
    k,
    {
      x0: X.h0,
      x1: X.h1,
      y0: 0,
      y1: H,
      zb: ZH,
      zf: ZF,
      wall,
      floor: tm(k, rep(floorTex(), 0.6), { rough: 0.5 }),
      ceil: k.mat('#efe9dc', { rough: 1 }),
      left: [hole(GDOOR.z0, 0, GDOOR.z1 - GDOOR.z0, GDOOR.h)],
      right: [hole(-7.6, 1.0, 1.3, 3.2), hole(-4.6, 1.0, 1.3, 3.2), hole(-1.6, 1.0, 1.3, 3.2)],
      base: M.woodD,
    },
    g,
  )
  // лепной карниз: тяги и модульоны
  const D = ZF - ZH
  const alongZ = (x: number, y: number, hh: number, dep: number) => k.box(dep, hh, D - 0.04, M.white, x, y, (ZF + ZH) / 2, { parent: g, cast: false })
  const alongX = (y: number, hh: number, dep: number) => k.box(X.h1 - X.h0 - 0.06, hh, dep, M.white, (X.h0 + X.h1) / 2, y, ZH + 0.03 + dep / 2, { parent: g, cast: false })
  for (const [y, hh, dep] of [
    [H - 0.14, 0.14, 0.12],
    [H - 0.3, 0.1, 0.2],
    [H - 0.42, 0.06, 0.08],
  ]) {
    alongX(y, hh, dep)
    alongZ(X.h0 + 0.03 + dep / 2, y, hh, dep)
    alongZ(X.h1 - 0.03 - dep / 2, y, hh, dep)
  }
  for (let x = X.h0 + 0.4; x < X.h1 - 0.2; x += 0.5) k.box(0.08, 0.1, 0.16, M.white, x, H - 0.3, ZH + 0.1, { parent: g, cast: false })
  for (let z = ZH + 0.4; z < ZF - 0.2; z += 0.5) for (const xs of [X.h0 + 0.1, X.h1 - 0.1]) k.box(0.16, 0.1, 0.08, M.white, xs, H - 0.3, z, { parent: g, cast: false })
  // окна в правой стене
  for (const z of [-6.95, -3.95, -0.95]) {
    const wg = k.group(X.h1 + T / 2, 0, z, { parent: g, ry: -90 })
    k.box(1.3, 0.06, 0.08, M.frame, 0, 1.0, 0, { parent: wg })
    k.box(1.3, 0.06, 0.08, M.frame, 0, 4.14, 0, { parent: wg })
    for (const s of [-1, 0, 1]) k.box(0.06, 3.2, 0.08, M.frame, s * 0.62, 1.0, 0, { parent: wg })
    for (let i = 1; i < 4; i++) k.box(1.3, 0.04, 0.05, M.frame, 0, 1.0 + i * 0.8, 0, { parent: wg })
    k.plane(1.26, 3.16, M.glass, 0, 2.6, -0.01, { parent: wg })
    k.box(1.46, 0.05, T + 0.1, M.frame, 0, 0.95, 0.03, { parent: wg })
  }
  // помост, ступени, занавес за кафедрой
  const dw = DAIS.x1 - DAIS.x0
  const dz = DAIS.z1 - DAIS.z0
  k.box(dw, DAIS.h, dz, M.woodD, (DAIS.x0 + DAIS.x1) / 2, 0, (DAIS.z0 + DAIS.z1) / 2, { parent: g })
  k.box(1.6, DAIS.h / 2, 0.3, M.woodD, PODIUM.x, 0, DAIS.z1 + 0.15, { parent: g })
  const velvet = tm(k, rep(velvetTex(), 3, 1), { rough: 0.85 })
  for (let i = 0; i < 9; i++) {
    const x = DAIS.x0 + 0.3 + i * ((dw - 0.6) / 8)
    k.box(0.72, H - 0.7, 0.06, velvet, x, DAIS.h, ZH + 0.08 + (i % 2) * 0.05, { parent: g, cast: false })
  }
  k.box(dw + 0.3, 0.4, 0.14, velvet, (DAIS.x0 + DAIS.x1) / 2, H - 0.85, ZH + 0.16, { parent: g, cast: false })
  // фанерная кафедра: наклонная доска, полка, боковины
  const pg = k.group(PODIUM.x, DAIS.h, PODIUM.z, { parent: g })
  k.box(0.9, 1.0, 0.5, M.ply, 0, 0, 0, { parent: pg })
  k.box(1.0, 0.04, 0.6, M.ply, 0, 1.0, 0.02, { parent: pg, rx: -12 })
  k.box(0.92, 0.06, 0.06, M.wood, 0, 1.06, 0.33, { parent: pg })
  for (let i = 0; i < 3; i++) k.box(0.86, 0.01, 0.01, k.mat('#a8844a', { rough: 0.7 }), 0, 0.3 + i * 0.25, 0.255, { parent: pg, cast: false })
  // стол с лотами на помосте слева
  const lt = k.group(DAIS.x0 + 1.0, DAIS.h, ZH + 0.9, { parent: g })
  k.box(1.4, 0.05, 0.7, M.wood, 0, 0.74, 0, { parent: lt })
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) k.box(0.05, 0.74, 0.05, M.woodD, sx * 0.64, 0, sz * 0.3, { parent: lt })
  k.box(1.36, 0.006, 0.66, k.mat('#2e3a2a', { rough: 0.9 }), 0, 0.79, 0, { parent: lt, cast: false })
  justice(k, M, -0.3, 0.795, 0, lt)
  bust(k, M, 0.2, 0.795, -0.1, lt, false)
  k.lathe([[0.001, 0], [0.05, 0], [0.07, 0.04], [0.04, 0.08], [0.06, 0.12], [0.001, 0.12]], k.mat('#e8eef0', { rough: 0.08, metal: 0.3, transparent: true, opacity: 0.6 }), 0.45, 0.795, 0.1, { parent: lt })
  // место показа и рефлектор на треноге
  k.box(1.0, 0.18, 1.0, M.woodD, SHOW.x, 0, SHOW.z, { parent: g })
  const rg = k.group(SHOW.x + 1.3, 0, SHOW.z - 0.4, { parent: g })
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2
    rod(k, [Math.cos(a) * 0.35, 0, Math.sin(a) * 0.35], [0, 1.5, 0], 0.015, M.iron, rg, 5)
  }
  rod(k, [0, 1.5, 0], [0, 2.4, 0], 0.02, M.iron, rg, 6)
  const head = k.group(0, 2.45, 0, { parent: rg, ry: 225, rx: 35 })
  k.lathe([[0.04, -0.12], [0.16, -0.02], [0.24, 0.12], [0.25, 0.14]], k.mat('#d8d4c8', { rough: 0.25, metal: 0.7, side: THREE.DoubleSide }), 0, 0, 0, { parent: head, rx: 90 })
  k.bake(g)
  // скамьи рядами: сиденье, спинка, ножки
  const bg = k.group()
  for (const z of ROWS)
    for (const [x0, x1] of [BENCH.l, BENCH.r]) {
      const L = x1 - x0
      const cx = (x0 + x1) / 2
      k.box(L, 0.05, 0.36, M.wood, cx, 0.42, z, { parent: bg })
      k.box(L, 0.24, 0.03, M.wood, cx, 0.62, z + 0.2, { parent: bg })
      for (const s of [-1, 0, 1]) {
        k.box(0.05, 0.42, 0.3, M.woodD, cx + s * (L / 2 - 0.15), 0, z, { parent: bg })
        k.box(0.05, 0.5, 0.04, M.woodD, cx + s * (L / 2 - 0.15), 0.42, z + 0.19, { parent: bg })
      }
    }
  k.bake(bg)
  // сильные электрические лампы: эмалированные абажуры
  const bulbs: THREE.Mesh[] = []
  const enamel = k.mat('#e8e4da', { rough: 0.3, side: THREE.DoubleSide })
  for (const [x, y, z] of LAMPS) {
    rod(k, [x, H, z], [x, y + 0.32, z], 0.008, M.iron)
    k.lathe([[0.04, 0.3], [0.08, 0.24], [0.26, 0.04], [0.3, 0.0]], enamel, x, y, z, {})
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.07, 12, 10), k.glow('#fff1c8'))
    b.position.set(x, y + 0.06, z)
    k.root.add(b)
    bulbs.push(b)
  }
  // молоточек на кафедре: «черный лакированный»
  const gavel = k.group(PODIUM.x + 0.25, DAIS.h + 1.06, PODIUM.z + 0.05, { ry: -30 })
  k.cyl(0.035, 0.035, 0.12, M.black, 0, 0.035, 0, { parent: gavel, rz: 90, seg: 12 })
  k.cyl(0.012, 0.014, 0.22, M.black, 0, 0.035, 0.11, { parent: gavel, rx: 90, seg: 8 })
  // свет рефлектора на месте показа
  const spot = new THREE.SpotLight('#fff0d0', 0, 9, 0.42, 0.55, 1.4)
  spot.position.set(SHOW.x + 1.3, 2.5, SHOW.z - 0.4)
  spot.target.position.set(SHOW.x, 0.5, SHOW.z)
  k.root.add(spot, spot.target)
  return { bulbs, gavel, spot }
}

// ───────────── люди ─────────────

type Spot = { x: number; z: number; turn: number; pose?: Pose; from?: P2; speed?: number; frame?: View3D }
const STAND: Pose = { legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], sit: false, lean: 0, twist: 0, bow: 0, head: [0, 0, 0] }
const SIT: Pose = { sit: true, seat: 0.47, legL: [88, 6, 86, 0], legR: [88, 6, 86, 0], armL: ARMS.lap, armR: ARMS.lap }
const BENCH_SIT: Pose = { ...SIT, seat: 0.46 }
const at = (x: number, z: number, turn: number, pose: Pose = {}, more: Partial<Spot> = {}): Spot => ({ x, z, turn, pose, ...more })
/** Место на скамье: ряд (1 — у помоста), справа/слева, место от прохода. */
const seat = (row: number, right: boolean, n: number): P2 => [right ? BENCH.r[0] + 0.35 + n * 0.62 : BENCH.l[1] - 0.35 - n * 0.62, ROWS[row - 1]]

const OSTAP_AT: Record<string, Spot> = {
  run: at(-9.6, -2.3, 90, {}, { from: [-13.6, 0.6], speed: 2.0 }),
  look: at(-6.6, -2.6, 160, { armL: ARMS.back, armR: ARMS.back }, { from: [-8.0, -2.3], speed: 1.4 }),
  counter: at(COUNTER.x - 0.75, -2.2, 90, { armR: [40, -10, 60, -20], bow: 4 }),
  sit: at(CHAIR_X[5], CHAIR_Z + 0.02, 0, { ...SIT, armR: [40, -14, 60, -20] }),
  lots: at(LOTS.x + 0.4, LOTS.z + 0.85, 175, { bow: 10, head: [0, 14, 0], armL: ARMS.back, armR: ARMS.back }),
  door: at(X.r1 - 0.45, (GDOOR.z0 + GDOOR.z1) / 2 + 0.25, 90, { bow: 6, armL: ARMS.back, armR: [40, 10, 60, -10] }),
  boots: at(CHAIR_X[5] + 0.15, CHAIR_Z + 0.85, -20, { armL: ARMS.back, armR: [30, -10, 70, -30], head: [-30, 8, 0] }),
  row: at(seat(4, true, 1)[0], seat(4, true, 1)[1], 180, { ...BENCH_SIT }),
  back: at(seat(4, true, 1)[0], seat(4, true, 1)[1] - 0.05, 0, { ...BENCH_SIT, armL: ARMS.crossed, armR: ARMS.crossedB }),
}
const IPP_AT: Record<string, Spot> = {
  run: at(-10.4, -2.6, 90, {}, { from: [-14.4, 0.2], speed: 1.9 }),
  look: at(-5.6, -2.9, 170, { armL: ARMS.back }, { from: [-8.0, -2.6], speed: 1.3 }),
  counter: at(-3.8, -3.6, 140, { armL: ARMS.back }),
  sit: at(CHAIR_X[4], CHAIR_Z + 0.02, 0, { ...SIT, bow: 6, armL: ARMS.lap, armR: [30, -20, 50, -30] }),
  lots: at(LOTS.x - 0.4, LOTS.z + 0.85, 185, { bow: 8, head: [0, 12, 0], armL: ARMS.back }),
  door: at(X.r1 - 0.5, (GDOOR.z0 + GDOOR.z1) / 2 - 0.45, 90, { bow: 4, armL: ARMS.back }),
  row: at(seat(4, true, 0)[0], seat(4, true, 0)[1], 180, { ...BENCH_SIT }),
}

function people(k: Kit, R: Room1, HL: Hall, views: Record<string, View3D>): void {
  const ostap = doll(k, OSTAP_DANDY, 0, 0, { ...STAND })
  const ipp = doll(k, IPPOLIT_BALD_HAT, 0, 0, { ...STAND })
  ipp.hat(true, 'L')
  k.talker('ostap', ostap)
  k.talker('ipp', ipp)
  ostap.root.visible = ipp.root.visible = false
  // продавец за прилавком
  const seller = doll(k, PRODAVEC, COUNTER.x + 0.62, -2.2, { ...STAND, turn: -90, armL: [30, -6, 60, -20], armR: [30, -6, 60, -20] })
  k.talker('seller', seller)
  // аукционист за кафедрой, служитель Василий (глава XXI)
  const auct = doll(k, AUKCIONIST, PODIUM.x, PODIUM.z - 0.55, { ...STAND, turn: 0, armR: [50, -10, 40, -10], armL: [40, -6, 50, -20] })
  auct.root.position.y = DAIS.h
  k.talker('auct', auct)
  const vas = doll(k, VASILY, DAIS.x1 + 0.6, ZH + 1.0, { ...STAND, turn: -40, armL: ARMS.down, armR: ARMS.down })
  k.talker('vasily', vas)
  // публика на скамьях: картузы, кепки, фуражки, шляпы
  const crowd: Doll[] = []
  const places: P2[] = []
  for (let row = 1; row <= 7; row++)
    for (const right of [false, true])
      for (let n = 0; n < 6; n++) {
        if (right && row === 4 && n < 2) continue // «в четвертом ряду справа» — места концессионеров
        if ((row * 7 + n * 3 + (right ? 1 : 0)) % 4 === 0) continue
        places.push(seat(row, right, n))
      }
  places.filter((_, i) => i % 2 === 0).slice(0, 24).forEach(([x, z], i) => {
    const look = PUBLIKA[i % PUBLIKA.length]
    const d = doll(k, look, x, z, { ...BENCH_SIT, turn: 180 + ((i * 37) % 21) - 10, head: [((i * 13) % 30) - 15, 4, 0] })
    crowd.push(d)
  })

  // ── флаги ──
  const S = new Map<Doll, { cur: string; seq: number }>([
    [ostap, { cur: '?', seq: 0 }],
    [ipp, { cur: '?', seq: 0 }],
  ])
  const cur = new Map<Doll, Spot | null>()
  const go = (d: Doll, table: Record<string, Spot>, key: string | undefined) => {
    const st = S.get(d)!
    const k2 = key && table[key] ? key : ''
    if (k2 === st.cur) return
    const prev = st.cur && st.cur !== '?' ? table[st.cur] : null
    st.cur = k2
    const my = ++st.seq
    const sp = k2 ? table[k2] : null
    cur.set(d, sp)
    if (!sp) {
      d.root.visible = false
      return
    }
    d.root.visible = true
    const pose = { ...STAND, ...(sp.pose ?? {}) }
    const arrive = () => {
      if (S.get(d)!.seq === my) void d.pose({ ...pose, turn: sp.turn }, 0.5)
    }
    const walkPose: Pose = { ...STAND, armL: ARMS.down, armR: ARMS.down }
    if (sp.from) {
      d.place(sp.from[0], sp.from[1], turnTo(sp.from[0], sp.from[1], sp.x, sp.z)).set(walkPose)
      void d.walkTo(sp.x, sp.z, sp.speed ?? 1.0).then(arrive)
    } else if (prev && !prev.pose?.sit && !pose.sit && Math.hypot(prev.x - sp.x, prev.z - sp.z) < 6) {
      void d.pose(walkPose, 0.3)
      void d.walkTo(sp.x, sp.z, 1.0).then(arrive)
    } else {
      d.place(sp.x, sp.z, sp.turn).set({ ...pose, turn: sp.turn })
    }
  }
  const frame = () => {
    for (const [id, d] of [
      ['ostap', ostap],
      ['ipp', ipp],
    ] as const) {
      const sp = cur.get(d)
      if (!sp || !d.root.visible) continue
      if (sp.frame) {
        views[id] = sp.frame
        continue
      }
      const other = d === ostap ? ipp : ostap
      const os = cur.get(other)
      let cx = sp.x
      let cz = sp.z
      let w = 2.0
      if (os && other.root.visible && Math.hypot(os.x - sp.x, os.z - sp.z) < 2.6) {
        cx += (os.x - sp.x) * 0.3
        cz += (os.z - sp.z) * 0.3
        w = Math.max(2.0, Math.hypot(os.x - sp.x, os.z - sp.z) * 1.3 + 1.3)
      }
      const sit = sp.pose?.sit
      views[id] = { at: [cx, sit ? 0.9 : 1.15, cz + 0.1], w, h: w * 0.78, pitch: sit ? 8 : 4 }
    }
  }
  let gavelT = -1
  k.flagHooks.push((f: Flags) => {
    go(ostap, OSTAP_AT, f.ostap)
    go(ipp, IPP_AT, f.ipp)
    seller.root.visible = f.seller !== '0'
    auct.root.visible = f.auct === '1'
    vas.root.visible = f.vasily === '1'
    for (const d of crowd) d.root.visible = f.public === '1'
    // стулья: сколько у стены, один — под рефлектором
    const n = f.chairs !== undefined && f.chairs !== '' ? Math.max(0, Math.min(10, Number(f.chairs) || 0)) : 10
    const refl = f.refl === '1'
    for (let i = 0; i < 10; i++) {
      if (refl && i === n - 1) chairShow(R.chairs, i, true, { x: SHOW.x, y: 0.18, z: SHOW.z, turn: -20 })
      else chairShow(R.chairs, i, i < n, { x: CHAIR_X[i], y: 0, z: CHAIR_Z, turn: 0 })
    }
    HL.spot.visible = refl || f.auct === '1'
    frame()
  })
  k.fx('gavel', 0.6, (p) => {
    gavelT = p
    HL.gavel.rotation.z = -Math.sin(p * Math.PI) * 0.9
    if (auct.root.visible) auct.v.armR0 = 50 + Math.sin(p * Math.PI) * 40
  })
  void gavelT
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  day: {
    sky: ['#b4c0c0', '#dedccc', '#f2e8cc'],
    sun: { dir: [0.5, 0.62, -0.6], color: '#ffe6b8', power: 3.6 },
    hemi: { sky: '#f2e6cc', ground: '#6a5038', power: 1.1 },
    fog: { color: '#e6dcc4', density: 0.004 },
    exposure: 1.2,
    sat: 0.44,
    ink: '#22160c',
    paper: '#f2e2c0',
    vignette: 0.42,
  },
  evening: {
    sky: ['#2a3040', '#4a4a50', '#8a6a50'],
    sun: { dir: [0.6, 0.25, -0.5], color: '#ffb47a', power: 0.8 },
    hemi: { sky: '#6a6050', ground: '#2a1e14', power: 0.55 },
    fog: { color: '#3a2c20', density: 0.006 },
    exposure: 1.25,
    sat: 0.46,
    lit: true,
    ink: '#1a0f06',
    paper: '#f0dcb4',
    vignette: 0.55,
  },
}

// ───────────── виды ─────────────

const views: Record<string, View3D> = {
  wide: { at: [-1.4, 3.6, -3.0], w: 33, h: 11, pitch: 3 },
  // пассаж
  passage: { at: [(X.p0 + X.p1) / 2 + 0.6, 2.6, -4.4], w: 7.8, h: 6.0, pitch: 4 },
  loco: { at: [LOCO.x + 0.2, 1.0, LOCO.z + 0.4], w: 3.4, h: 2.4, yaw: 24, pitch: 8 },
  entrance: { at: [X.p1 - 0.8, 1.7, (ADOOR.z0 + ADOOR.z1) / 2], w: 4.4, h: 3.6, yaw: -38, pitch: 3 },
  // первая комната
  room: { at: [(X.r0 + X.r1) / 2, 2.0, -3.0], w: 8.6, h: 4.8, pitch: 4 },
  chairs: { at: [(CHAIR_X[0] + CHAIR_X[9]) / 2, 0.85, CHAIR_Z + 0.4], w: 6.6, h: 2.6, pitch: 7 },
  counter: { at: [COUNTER.x - 0.4, 1.25, -2.2], w: 3.4, h: 2.6, yaw: -26, pitch: 4 },
  lots: { at: [LOTS.x, 1.0, LOTS.z + 0.2], w: 2.4, h: 1.6, pitch: 18 },
  boots: { at: [CHAIR_X[5] - 0.1, 0.55, CHAIR_Z + 0.7], w: 2.2, h: 1.5, pitch: 12 },
  door: { at: [X.r1 - 0.8, 1.4, (GDOOR.z0 + GDOOR.z1) / 2], w: 3.4, h: 2.8, yaw: -40, pitch: 3 },
  sosed: { at: [(X.r0 + X.r1) / 2 + 1.2, 1.8, -3.6], w: 7.0, h: 4.2, pitch: 4 },
  // зал
  hall: { at: [(X.h0 + X.h1) / 2, 2.2, -3.8], w: 14.2, h: 6.0, pitch: 5 },
  podium: { at: [PODIUM.x, 1.6, PODIUM.z + 0.6], w: 4.6, h: 3.0, pitch: 4 },
  gavel: { at: [PODIUM.x + 0.2, DAIS.h + 1.05, PODIUM.z + 0.1], w: 1.2, h: 0.8, pitch: 20 },
  reflector: { at: [SHOW.x + 0.4, 1.2, SHOW.z], w: 3.4, h: 2.6, yaw: -14, pitch: 6 },
  public: { at: [(X.h0 + X.h1) / 2, 1.0, -3.0], w: 13.4, h: 4.0, pitch: 12 },
  row: { at: [seat(4, true, 1)[0], 0.95, seat(4, true, 1)[1]], w: 3.4, h: 2.2, pitch: 8 },
  // говорящие (пересчитываются по флагам)
  ostap: { at: [-6.6, 1.15, -2.5], w: 2.2, h: 1.8 },
  ipp: { at: [-5.6, 1.15, -2.8], w: 2.2, h: 1.8 },
  seller: { at: [COUNTER.x + 0.2, 1.35, -2.2], w: 2.2, h: 1.8, yaw: -30, pitch: 3 },
}

export const auction3d: Scene3D = {
  id: 'auction',
  title: 'Аукцион в пассаже на Петровке',
  fov: 30,
  shadow: { center: [-1.5, 2.5, -4], size: 17 },
  cast: [OSTAP_DANDY, IPPOLIT_BALD_HAT, PRODAVEC, AUKCIONIST, VASILY, ...PUBLIKA],
  defaultTime: 'day',
  times,
  build(k) {
    ensureDrawn(chintz())
    const M = mats(k)
    shell(k, M)
    passage(k, M)
    locomotive(k, M)
    const R = room1(k, M)
    const HL = hall(k, M)
    people(k, R, HL, views)
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(auction3d.hotspots)) k.ball(0.04, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
    // свет: софиты перед разрезом; вечером — лампы зала
    const fill = (x: number, y: number, z: number, power: number, dist: number) => {
      const l = new THREE.PointLight('#fff1dc', power, dist, 1.2)
      l.position.set(x, y, z)
      k.root.add(l)
      return l
    }
    fill(-12.8, 4.0, 6, 50, 26)
    fill(-4.0, 3.0, 6, 45, 22)
    fill(7.0, 3.2, 7, 55, 26)
    const lamps = LAMPS.map(([x, y, z]) => {
      const l = new THREE.PointLight('#ffd89a', 0, 7, 1.5)
      l.position.set(x, y - 0.1, z)
      k.root.add(l)
      return l
    })
    k.timed.push((_time, lit) => {
      for (const l of lamps) l.intensity = lit ? 5 : 0
      for (const b of HL.bulbs) (b.material as THREE.MeshBasicMaterial).color.set(lit ? '#fff1c8' : '#bdb6a2')
      HL.spot.intensity = lit ? 30 : 18
    })
  },
  views,
  hotspots: {
    chairs: [CHAIR_X[5], 0.95, CHAIR_Z + 0.1],
    lots: [LOTS.x - 0.3, 1.15, LOTS.z],
    boots: [CHAIR_X[5] + 0.15, 0.1, CHAIR_Z + 0.95],
    podium: [PODIUM.x, DAIS.h + 0.8, PODIUM.z + 0.26],
    gavel: [PODIUM.x + 0.25, DAIS.h + 1.12, PODIUM.z + 0.05],
    reflector: [SHOW.x + 1.3, 2.4, SHOW.z - 0.4],
    door: [X.r1, 1.6, (GDOOR.z0 + GDOOR.z1) / 2],
    loco: [LOCO.x, 1.3, LOCO.z],
    justice: [LOTS.x - 0.6, 1.1, LOTS.z - 0.15],
    bust: [LOTS.x, 1.05, LOTS.z - 0.2],
  },
}
