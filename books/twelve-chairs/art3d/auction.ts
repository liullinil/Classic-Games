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
//
// Гл. XXI «Экзекуция» (время evening; грёза — dream):
//   ostap = loco21 (у паровозика) | row | stance21 («сделал стойку») | back | cornice21 (смотрит на лепной карниз) |
//           bid21 («выбросил вверх руку») | rcpt21 (вертит квитанцию) | wallet21 (отсчитывает деньги) | hiss21 |
//           sosed21 (в соседней комнате; из зала идёт сам, следом за Воробьяниновым) | punch21 | glass21 (у стеклянной
//           двери спиной к предводителю) | ajar21 (приотворил дверь) | out21 (выбежал) | back21 (вернулся) | bitter21;
//   ipp   = loco21 (маялся) | chairs21 (у стульев) | row | nerv21 | gaze21 (глаз не отводит от стульев) | ah21 | jump21
//           («привскочил») | jaw21 | bow21 («опустив голову, и вздрагивал») | mama21 | happy21 | poor21 | yell21 |
//           sosed21 | hit21 (экзекуция) | still21 («сложив руки по швам») | plead21 | whisper21 | krya21;
//   lot   = hall — стулья (№ 43) у задней стены зала по обе стороны помоста; chairs=N — сколько их ещё в зале;
//   full  = 1 — «Свободных мест уже не было» (без флага зал заполнен на две трети);
//   bid   = end («справа, в конце») | lyub (любитель «Правосудия») | many | back («позади») | dama — поднятые руки;
//   heads = ostap — «Все головы повернулись в сторону концессионеров»;  laugh = 1 — в публике смеются;
//   auct  = climb (взбирается на кафедру) | sit | look (поднял лицо на Остапа) | raise (рука с молоточком повисла) |
//           stand («поднялся»);  show = justice | bust — лот на подставке под рефлектором;
//   vasily = 1 | show (показывает лот) | carry («так грубо потащил стул» под рефлектор);
//   girl  = desk | row1 | row4 | auct — барышня с квитанциями;  lyub = seat | go («поплелся в другую комнату»);
//   dama  = 1 — дама с мужем Саней позади Остапа;  rcpt = 1 — квитанция в руке у Остапа;
//   gdoor = ajar | open — стеклянная дверь;  lodz = in | hop | hall | counter — незнакомец в лодзинском костюме;
//   vision = edem — «поезд, приближающийся к Сен-Готарду» (время dream).
// Виды гл. XXI: loco21, chairs21, gil, lot43, auct, show, bidend, lyub, girl, dama, pair21, heads, leave21, sosed21,
//   glass21, hall21, counter21, kvit, lodz, edem, edemipp, edemhead.

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Doll, type Pose } from '../../../src/stage3d/doll'
import { type Flags, type Kit, type V3 } from '../../../src/stage3d/kit'
import { canvasTex, chintz, ensureDrawn, plaster, planks, signTex, speckle, stains } from '../../../src/stage3d/textures'
import { IZNUR, OSTAP_DANDY } from './cast'
import { AUKCIONIST, IPPOLIT_BALD_HAT, PRODAVEC, PUBLIKA, VASILY } from './cast/ch18'
import { BARYSHNYA21, IPP_EDEM, LYUBITEL } from './cast/ch21'
import { EDEM_VIEWS, KVIT_AT, crowdCopies, edem, kvitStill, linen, lotTag, receiptTex, type CopySeat } from './parts/auction21'
import { arch, chairSet, chairShow, hole, picture, rep, room, tm, turnTo, wallX, wallZ, type ChairSpot } from './parts/cutaway'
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
/**
 * Гл. XXI: стулья на торге — у задней стены зала по обе стороны помоста. Первые пять — слева (последний проданный
 * стоит у самой стеклянной двери), за ними — справа; стул «под рефлектор» Василий тащит из правой пятёрки.
 */
const HALL_CHAIRS: ChairSpot[] = [
  ...[0.62, 1.22, 1.82, 2.42, 3.02].map((x) => ({ x, y: 0, z: ZH + 0.42, turn: 0 })),
  ...[13.38, 12.78, 12.18, 11.58, 10.98].map((x) => ({ x, y: 0, z: ZH + 0.42, turn: 0 })),
]
/** Табурет аукциониста за кафедрой (сиденье на высоте 0,75 над помостом). */
const STOOL = { x: PODIUM.x, z: ZH + 0.3, h: 0.75 }
/** Подставка для мелкого лота на месте показа. */
const PED = { x: SHOW.x, z: SHOW.z - 0.12, h: 0.72 }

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
  /** Створки стеклянной двери в зал (петли — у косяков): [дальняя, ближняя]. */
  leaves: THREE.Group[]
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
  // стеклянная дверь в зал: коробка и две створки в мелкой расстекловке («через стеклянную дверь», гл. XXI);
  // створки на петлях у косяков — их можно приотворить («он приотворил дверь и стал прислушиваться»)
  const dz = (GDOOR.z0 + GDOOR.z1) / 2
  const dw = GDOOR.z1 - GDOOR.z0
  const dg = k.group(X.r1 + T / 2, 0, dz, { parent: g, ry: 90 })
  k.box(dw, 0.08, 0.1, M.woodD, 0, GDOOR.h - 0.08, 0, { parent: dg })
  for (const s of [-1, 1]) k.box(0.08, GDOOR.h, 0.1, M.woodD, s * (dw / 2 - 0.04), 0, 0, { parent: dg })
  const leaves: THREE.Group[] = []
  const lw = dw / 2 - 0.08
  for (const s of [-1, 1]) {
    // петля — у косяка z = GDOOR.z0 (s = −1) или GDOOR.z1 (s = 1); створка — от петли к середине
    const hz = s < 0 ? GDOOR.z0 + 0.08 : GDOOR.z1 - 0.08
    const pv = k.group(X.r1 + T / 2, 0, hz)
    const leaf = k.group(0, 0, -s * (lw / 2), { parent: pv, ry: 90 })
    k.box(lw, 0.07, 0.05, M.woodD, 0, GDOOR.h - 0.15, 0, { parent: leaf })
    k.box(lw, 0.45, 0.05, M.woodD, 0, 0, 0, { parent: leaf })
    for (const e of [-1, 1]) k.box(0.06, GDOOR.h - 0.08, 0.05, M.woodD, e * (lw / 2 - 0.03), 0, 0, { parent: leaf })
    for (let i = 1; i < 4; i++) k.box(lw - 0.1, 0.03, 0.04, M.woodD, 0, 0.45 + ((GDOOR.h - 0.6) / 4) * i, 0, { parent: leaf, cast: false })
    k.box(0.03, GDOOR.h - 0.6, 0.04, M.woodD, 0, 0.45, 0, { parent: leaf, cast: false })
    k.box(0.03, 0.12, 0.08, M.gilt, s * (lw / 2 - 0.1), 1.0, 0, { parent: leaf, cast: false })
    k.plane(lw - 0.1, GDOOR.h - 0.62, M.glass, 0, 0.45 + (GDOOR.h - 0.6) / 2, 0.0, { parent: leaf })
    k.bake(leaf)
    leaves.push(pv)
  }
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
  // «полотняные бюстгальтеры» — стопкой, перевязанной тесёмкой (гл. XXI)
  linen(k, 0.62, 0.795, 0.3, tb)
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
  return { chairs, leaves }
}

// ───────────── зал ─────────────

interface Hall {
  bulbs: THREE.Mesh[]
  gavel: THREE.Group
  spot: THREE.SpotLight
  /** Гл. XXI: подставка под лот и лоты на ней; ярлыки «№ 43» у стульев. */
  ped: THREE.Group
  shows: Record<string, THREE.Group>
  tags: THREE.Group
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
  // гл. XXI: высокий табурет аукциониста за кафедрой («Аукционист сейчас же поднялся»)
  const st = k.group(STOOL.x, DAIS.h, STOOL.z, { parent: g })
  k.cyl(0.19, 0.19, 0.05, M.wood, 0, STOOL.h - 0.05, 0, { parent: st, seg: 16 })
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4
    rod(k, [Math.cos(a) * 0.17, 0, Math.sin(a) * 0.17], [Math.cos(a) * 0.12, STOOL.h - 0.05, Math.sin(a) * 0.12], 0.016, M.woodD, st, 5)
  }
  k.box(0.3, 0.02, 0.02, M.woodD, 0, 0.28, 0, { parent: st, ry: 45, cast: false })
  // пачка квитанций на краю помоста — у барышни
  k.box(0.5, 0.75, 0.4, M.wood, DAIS.x0 - 0.45, 0, DAIS.z1 + 0.35, { parent: g })
  k.box(0.18, 0.03, 0.24, k.mat('#efe6cc', { rough: 0.9 }), DAIS.x0 - 0.45, 0.75, DAIS.z1 + 0.35, { parent: g, cast: false })
  k.bake(g)
  // ── гл. XXI: подставка под лот на месте показа и лоты, что показывает Василий ──
  const ped = k.group(PED.x, 0.18, PED.z)
  k.box(0.34, 0.06, 0.34, M.woodD, 0, 0, 0, { parent: ped })
  k.box(0.26, PED.h - 0.1, 0.26, M.wood, 0, 0.06, 0, { parent: ped })
  k.box(0.36, 0.05, 0.36, M.woodD, 0, PED.h - 0.05, 0, { parent: ped })
  k.box(0.3, 0.006, 0.3, k.mat('#5a2a24', { rough: 0.9 }), 0, PED.h, 0, { parent: ped, cast: false })
  k.bake(ped)
  const shows: Record<string, THREE.Group> = {}
  shows.justice = k.group(0, PED.h + 0.006, 0, { parent: ped })
  justice(k, M, 0, 0, 0, shows.justice, -10)
  shows.justice.scale.setScalar(1.6)
  shows.bust = k.group(0, PED.h + 0.006, 0, { parent: ped })
  bust(k, M, 0, 0, 0, shows.bust, false)
  shows.bust.scale.setScalar(1.7)
  ped.visible = false
  // ярлыки «№ 43» — у обеих пятёрок стульев
  const tags = k.group()
  lotTag(k, HALL_CHAIRS[4].x + 0.42, ZH + 0.55, tags, -15)
  lotTag(k, HALL_CHAIRS[9].x - 0.42, ZH + 0.55, tags, 15)
  tags.visible = false
  // «четвёртая стена» зала — изнутри (видна только с обратной точки: камера у помоста смотрит на публику)
  const front = tm(k, rep(plaster('#e6dcc4', { worn: 0.35, key: 'auc21-front' }), (X.h1 - X.h0) * 0.45, H * 0.45), { rough: 0.9 })
  k.plane(X.h1 - X.h0, H, front, (X.h0 + X.h1) / 2, H / 2, ZF - 0.03, { ry: 180 })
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
  return { bulbs, gavel, spot, ped, shows, tags }
}

// ───────────── люди ─────────────

type Spot = { x: number; z: number; turn: number; pose?: Pose; from?: P2; speed?: number; frame?: View3D; path?: P2[]; delay?: number }
const STAND: Pose = { legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], sit: false, lean: 0, twist: 0, bow: 0, head: [0, 0, 0] }
const SIT: Pose = { sit: true, seat: 0.47, legL: [88, 6, 86, 0], legR: [88, 6, 86, 0], armL: ARMS.lap, armR: ARMS.lap }
const BENCH_SIT: Pose = { ...SIT, seat: 0.46 }
const at = (x: number, z: number, turn: number, pose: Pose = {}, more: Partial<Spot> = {}): Spot => ({ x, z, turn, pose, ...more })
/** Место на скамье: ряд (1 — у помоста), справа/слева, место от прохода. */
const seat = (row: number, right: boolean, n: number): P2 => [right ? BENCH.r[0] + 0.35 + n * 0.62 : BENCH.l[1] - 0.35 - n * 0.62, ROWS[row - 1]]

// ── гл. XXI: места и кадры ──
/** «Концессионеры заняли места в четвертом ряду справа»: Остап — второе место от прохода, Воробьянинов — у прохода. */
const OS = seat(4, true, 1)
const IS = seat(4, true, 0)
/** Четвёртый ряд — с обратной точки, сверху, через головы передних рядов (лица концессионеров, за ними — публика). */
const ROWF = (x: number, w = 2.0): View3D => ({ at: [x, 0.98, OS[1]], w, h: w * 0.86, yaw: 180, pitch: 27 })
const PAIR21 = ROWF((OS[0] + IS[0]) / 2, 2.6)
/** Остап, повернувшийся спиной к кафедре, — с прямой точки (из-за задних рядов, сверху). */
const FRONTF = (x: number, w = 2.2): View3D => ({ at: [x, 0.98, OS[1]], w, h: w * 0.86, yaw: 0, pitch: 28 })
/** У паровозика; у стульев в первой комнате. */
const LOCO21: View3D = { at: [-13.4, 1.05, -1.05], w: 4.2, h: 3.0, yaw: 22, pitch: 6 }
const CHAIRS21: View3D = { at: [-4.6, 0.95, -6.0], w: 3.6, h: 2.6, yaw: 22, pitch: 8 }
/** Соседняя комната: у стеклянной двери. */
const SOSED_O: P2 = [-0.72, -5.0]
const SOSED_I: P2 = [-1.65, -4.35]
const SOSEDF: View3D = { at: [-1.2, 1.12, -4.65], w: 2.7, h: 2.3, yaw: -16, pitch: 5 }
/** Из комнаты — сквозь стеклянную дверь в зал: впереди Остап у двери, за стеклом — торжище. */
const GLASSF: View3D = { at: [0.4, 1.3, -5.8], w: 3.8, h: 2.8, yaw: -66, pitch: 4 }
/** Путь из зала в соседнюю комнату: проход между скамьями, вдоль помоста, в стеклянную дверь. */
const OUT_PATH = (s: P2): P2[] => [s, [7.2, s[1]], [7.2, -6.35], [0.9, -5.55], [-0.5, -5.45]]
/** Незнакомец: из пассажа — к концессионерам, в зал, к прилавку выдачи. */
const LODZ_AT: Record<string, Spot> = {
  in: at(-2.35, -3.95, 125, { armL: [60, -30, 40, 0], armR: [70, 30, 50, 0] }, { path: [[-9.4, -2.3], [-6.5, -3.5]], speed: 2.1 }),
  hop: at(-2.9, -3.55, 120, { armL: [90, -40, 30, 0], armR: [90, 40, 30, 0], head: [0, -8, 0] }),
  hall: at(2.3, -6.3, 140, { armR: [150, 10, 20, 0], armL: [40, -20, 40, 0] }, { path: [[-2.9, -3.55], [-1.0, -5.5], [0.9, -5.6]], speed: 2.4 }),
  counter: at(-1.78, -2.7, 90, { armR: [70, -10, 40, -10], armL: [40, -20, 50, 0], bow: 6 }, { path: [[2.3, -6.3], [0.9, -5.6], [-0.55, -5.45], [-0.45, -4.15], [-1.55, -4.05], [-1.95, -3.3]], speed: 2.4 }),
}
/** Барышня с квитанциями: у края помоста, у первого ряда, у четвёртого ряда, у кафедры. */
const GIRL_AT: Record<string, Spot> = {
  desk: at(DAIS.x0 - 0.45, DAIS.z1 + 0.85, 10, { armL: [40, -10, 70, -30], armR: ARMS.down }),
  row1: at(6.05, ROWS[0] - 0.66, 2, { armR: [60, -10, 50, -20], armL: [40, -10, 70, -30], bow: 8 }),
  row4: at(7.45, IS[1] + 0.2, 95, { armR: [60, -10, 50, -20], armL: [40, -10, 70, -30], bow: 10 }),
  auct: at(6.55, DAIS.z1 + 0.3, 160, { armR: [80, -10, 60, -20], armL: ARMS.down, head: [0, -12, 0] }),
}
const GIRL_HUB: P2 = [7.2, -6.6]

const OSTAP_AT: Record<string, Spot> = {
  run: at(-9.6, -2.3, 90, {}, { from: [-13.6, 0.6], speed: 2.0 }),
  look: at(-6.6, -2.6, 160, { armL: ARMS.back, armR: ARMS.back }, { from: [-8.0, -2.3], speed: 1.4 }),
  counter: at(COUNTER.x - 0.75, -2.2, 90, { armR: [40, -10, 60, -20], bow: 4 }),
  sit: at(CHAIR_X[5], CHAIR_Z + 0.02, 0, { ...SIT, armR: [40, -14, 60, -20] }),
  lots: at(LOTS.x + 0.4, LOTS.z + 0.85, 175, { bow: 10, head: [0, 14, 0], armL: ARMS.back, armR: ARMS.back }),
  door: at(X.r1 - 0.45, (GDOOR.z0 + GDOOR.z1) / 2 + 0.25, 90, { bow: 6, armL: ARMS.back, armR: [40, 10, 60, -10] }),
  boots: at(CHAIR_X[5] + 0.15, CHAIR_Z + 0.85, -20, { armL: ARMS.back, armR: [30, -10, 70, -30], head: [-30, 8, 0] }),
  row: at(OS[0], OS[1], 180, { ...BENCH_SIT }, { frame: ROWF(OS[0]) }),
  back: at(OS[0], OS[1] - 0.05, 0, { ...BENCH_SIT, armL: ARMS.crossed, armR: ARMS.crossedB, head: [0, 4, 0] }, { frame: FRONTF(OS[0]) }),
  // гл. XXI
  loco21: at(-13.25, -1.55, -100, { armL: ARMS.back, armR: [64, -10, 26, -10], head: [0, -4, 0] }, { from: [-12.4, 1.0], speed: 0.9, frame: LOCO21 }),
  stance21: at(OS[0], OS[1], 180, { ...BENCH_SIT, bow: -8, armL: [26, -6, 44, -14], armR: [26, -6, 44, -14], head: [0, -12, 0] }, { frame: ROWF(OS[0]) }),
  cornice21: at(OS[0], OS[1] - 0.05, 0, { ...BENCH_SIT, armL: ARMS.crossed, armR: ARMS.crossedB, head: [14, -34, 0] }, { frame: FRONTF(OS[0]) }),
  bid21: at(OS[0], OS[1], 180, { ...BENCH_SIT, armR: [168, 8, 14, 0], head: [0, -8, 0] }, { frame: ROWF(OS[0], 2.2) }),
  smile21: at(OS[0], OS[1], 180, { ...BENCH_SIT, bow: -4, armL: ARMS.lap, armR: ARMS.lap, head: [18, -6, 8] }, { frame: ROWF(OS[0]) }),
  rcpt21: at(OS[0], OS[1], 180, { ...BENCH_SIT, twist: -8, armR: [62, -14, 84, -30], armL: [50, -10, 74, -30], head: [12, 16, 0] }, { frame: PAIR21 }),
  wallet21: at(OS[0], OS[1], 180, { ...BENCH_SIT, twist: 22, armR: [60, -14, 90, -30], armL: [55, -10, 80, -30], head: [34, 8, 0] }, { frame: PAIR21 }),
  hiss21: at(OS[0], OS[1], 180, { ...BENCH_SIT, lean: 8, twist: 20, head: [36, 4, 0], armR: [40, -20, 60, -30] }, { frame: PAIR21 }),
  sosed21: at(SOSED_O[0], SOSED_O[1], turnTo(SOSED_O[0], SOSED_O[1], SOSED_I[0], SOSED_I[1]), { armL: ARMS.back, armR: ARMS.back }, { path: OUT_PATH(OS), delay: 0.6, speed: 2.3, frame: SOSEDF }),
  punch21: at(SOSED_I[0] + 0.46, SOSED_I[1] - 0.2, -78, { lean: -4, armL: ARMS.back, armR: [30, -20, 70, -20], head: [0, 6, 0] }, { frame: SOSEDF }),
  glass21: at(-0.5, -5.45, 90, { armL: ARMS.back, armR: ARMS.back, head: [0, 4, 0] }, { frame: GLASSF }),
  ajar21: at(-0.52, -5.25, 72, { bow: 10, lean: 6, armR: [62, -10, 30, 0], armL: ARMS.back, head: [-26, 8, 12] }, { frame: GLASSF }),
  out21: at(-8.0, -2.35, -100, { armL: ARMS.down, armR: ARMS.down }, { path: [[-0.6, -5.3], [-3.0, -3.9]], speed: 2.4, frame: { at: [-4.2, 1.5, -3.4], w: 7.6, h: 4.2, pitch: 5 } }),
  back21: at(-1.05, -4.85, -62, { armL: ARMS.back, armR: [40, -10, 70, -30] }, { frame: SOSEDF }),
  bitter21: at(-1.05, -4.85, -62, { armR: [86, -20, 60, -10], armL: ARMS.back, head: [0, -4, 0], bow: 8 }, { frame: SOSEDF }),
  aghast21: at(-1.05, -4.85, -125, { armL: ARMS.down, armR: ARMS.down, head: [-10, -6, 0], lean: -4 }, { frame: SOSEDF }),
}
const IPP_AT: Record<string, Spot> = {
  run: at(-10.4, -2.6, 90, {}, { from: [-14.4, 0.2], speed: 1.9 }),
  look: at(-5.6, -2.9, 170, { armL: ARMS.back }, { from: [-8.0, -2.6], speed: 1.3 }),
  counter: at(-3.8, -3.6, 140, { armL: ARMS.back }),
  sit: at(CHAIR_X[4], CHAIR_Z + 0.02, 0, { ...SIT, bow: 6, armL: ARMS.lap, armR: [30, -20, 50, -30] }),
  lots: at(LOTS.x - 0.4, LOTS.z + 0.85, 185, { bow: 8, head: [0, 12, 0], armL: ARMS.back }),
  door: at(X.r1 - 0.5, (GDOOR.z0 + GDOOR.z1) / 2 - 0.45, 90, { bow: 4, armL: ARMS.back }),
  row: at(IS[0], IS[1], 180, { ...BENCH_SIT }, { frame: ROWF(IS[0]) }),
  // гл. XXI
  loco21: at(-12.35, -0.55, 112, { armL: ARMS.back, armR: ARMS.back, head: [30, 6, 0] }, { from: [-11.8, 0.8], speed: 0.8, frame: LOCO21 }),
  chairs21: at(-4.75, -5.6, 180, { armL: ARMS.back, armR: ARMS.back, bow: 8, head: [0, 14, 0] }, { path: [[-7.4, -3.1], [-5.2, -4.7]], speed: 1.3, frame: CHAIRS21 }),
  nerv21: at(IS[0], IS[1], 180, { ...BENCH_SIT, bow: 6, armL: [40, -6, 50, -10], armR: [40, -6, 50, -10], head: [0, 8, 0] }, { frame: ROWF(IS[0]) }),
  gaze21: at(IS[0], IS[1], 180, { ...BENCH_SIT, bow: 4, head: [-38, -2, 0] }, { frame: ROWF(IS[0]) }),
  ah21: at(IS[0], IS[1], 180, { ...BENCH_SIT, lean: -6, bow: -8, armL: ARMS.chest, armR: [40, -10, 90, -40], head: [0, -10, 0] }, { frame: PAIR21 }),
  jump21: at(IS[0], IS[1] - 0.06, 180, { sit: true, seat: 0.72, legL: [60, 6, 60, 0], legR: [60, 6, 60, 0], bow: 18, armL: [60, -10, 30, 0], armR: [70, 10, 30, 0], head: [-10, -14, 0] }, { frame: PAIR21 }),
  jaw21: at(IS[0], IS[1], 180, { ...BENCH_SIT, bow: 4 }, { frame: ROWF(IS[0], 1.6) }),
  bow21: at(IS[0], IS[1], 180, { ...BENCH_SIT, bow: 22, head: [0, 30, 0] }, { frame: ROWF(IS[0]) }),
  mama21: at(IS[0], IS[1], 180, { ...BENCH_SIT, bow: -6, armL: [124, -10, 140, -10], armR: [124, -10, 140, -10], head: [0, -14, 0] }, { frame: ROWF(IS[0]) }),
  happy21: at(IS[0], IS[1], 180, { ...BENCH_SIT, bow: -10, armL: [100, -30, 40, 0], armR: [100, -30, 40, 0], head: [0, -20, 0] }, { frame: PAIR21 }),
  poor21: at(IS[0], IS[1], 180, { ...BENCH_SIT, bow: 10, twist: -15, head: [-20, 18, 0] }, { frame: PAIR21 }),
  yell21: at(IS[0], IS[1] - 0.06, 180, { sit: true, seat: 0.62, legL: [70, 6, 70, 0], legR: [70, 6, 70, 0], bow: 6, armL: [40, -10, 60, -20], armR: [124, 10, 40, 0], head: [22, -10, 0] }, { frame: PAIR21 }),
  sosed21: at(SOSED_I[0], SOSED_I[1], turnTo(SOSED_I[0], SOSED_I[1], SOSED_O[0], SOSED_O[1]), { armL: [40, -10, 60, -20], armR: [50, 10, 70, -30], head: [0, 4, 0] }, { path: OUT_PATH(IS), speed: 2.2, frame: SOSEDF }),
  hit21: at(SOSED_I[0], SOSED_I[1], 110, { armL: ARMS.down, armR: ARMS.down, bow: 4 }, { frame: SOSEDF }),
  still21: at(-1.6, -4.2, 100, { armL: ARMS.down, armR: ARMS.down, head: [0, 8, 0] }, { frame: GLASSF }),
  plead21: at(-1.45, -4.35, 100, { bow: 10, armL: [60, -10, 40, -10], armR: [60, 10, 40, -10], head: [0, 6, 0] }, { frame: GLASSF }),
  whisper21: at(-0.98, -5.02, 80, { lean: 8, bow: 8, armL: ARMS.back, armR: [40, -10, 60, -20], head: [-20, 0, 0] }, { frame: SOSEDF }),
  krya21: at(-1.6, -4.55, 60, { lean: -8, bow: -6, armL: ARMS.chest, armR: [40, 10, 60, -20], head: [-30, -8, 0] }, { frame: SOSEDF }),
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
  // аукционист за кафедрой (гл. XXI): стоит, сидит на табурете, взбирается на помост
  const auct = doll(k, AUKCIONIST, PODIUM.x, PODIUM.z - 0.55, { ...STAND, turn: 0, armR: [50, -10, 40, -10], armL: [40, -6, 50, -20] })
  auct.root.position.y = DAIS.h
  k.talker('auct', auct)
  const vas = doll(k, VASILY, 7.95, -5.95, { ...STAND, turn: 20, armL: ARMS.down, armR: ARMS.down })
  k.talker('vasily', vas)

  // ── публика: живые куклы — рядом с концессионерами и там, где роман называет торгующихся; остальной зал — копиями ──
  /** Ряд, справа ли, место от прохода, внешность (PUBLIKA). 4-я — «справа, в конце». */
  const LIVE: [number, boolean, number, number][] = [
    [3, true, 2, 0],
    [2, true, 0, 3],
    [6, true, 0, 2],
    [5, true, 3, 1],
    [7, true, 5, 0],
    [1, true, 1, 1],
  ]
  const key = (row: number, right: boolean, n: number) => `${row}${right ? 'r' : 'l'}${n}`
  // свободны: концессионеры, любитель «Правосудия», дама с Саней; перед концессионерами — пусто (с помоста их видно)
  const special = new Set([key(4, true, 0), key(4, true, 1), key(1, false, 0), key(5, true, 1), key(5, true, 2), key(3, true, 0), key(3, true, 1), ...LIVE.map(([r, s, n]) => key(r, s, n))])
  const crowd: Doll[] = []
  const crowdAt: P2[] = []
  LIVE.forEach(([row, right, n, li], i) => {
    const [x, z] = seat(row, right, n)
    const d = doll(k, PUBLIKA[li], x, z, { ...BENCH_SIT, turn: 180 + ((i * 37) % 15) - 7, head: [((i * 13) % 24) - 12, 4, 0] })
    crowd.push(d)
    crowdAt.push([x, z])
  })
  const copySeats: CopySeat[] = []
  for (let row = 1; row <= 7; row++)
    for (const right of [false, true])
      for (let n = 0; n < 6; n++) {
        if (special.has(key(row, right, n))) continue
        const [x, z] = seat(row, right, n)
        // дамы-копии — только слева: справа, позади Остапа, сидит «та самая» дама
        copySeats.push({ x, z, turn: 180 + (((row * 7 + n * 5) % 13) - 6), look: !right && (row + n) % 4 === 0 ? 4 : (row * 3 + n * 2 + (right ? 1 : 0)) % 4 })
      }
  // порядок заполнения: две трети зала — с начала торга, остальные — «в разгар аукциона»
  const order = copySeats.map((s, i) => ({ s, w: ((i * 7919) % 101) / 101 })).sort((a, b) => a.w - b.w).map((o) => o.s)
  const copies = crowdCopies(k, PUBLIKA, order, BENCH_SIT)
  // любитель «Правосудия» — в первом ряду, прямо против кафедры; дама с мужем Саней — позади Остапа
  const lyub = doll(k, LYUBITEL, ...seat(1, false, 0), { ...BENCH_SIT, turn: 182 })
  const dama = doll(k, PUBLIKA[4], ...seat(5, true, 1), { ...BENCH_SIT, turn: 178, head: [8, 0, 0] })
  const sanya = doll(k, PUBLIKA[5], ...seat(5, true, 2), { ...BENCH_SIT, turn: 184, head: [-14, 0, 0] })
  k.talker('lyub', lyub)
  k.talker('dama', dama)
  const girl = doll(k, BARYSHNYA21, GIRL_AT.desk.x, GIRL_AT.desk.z, { ...STAND, turn: GIRL_AT.desk.turn, ...GIRL_AT.desk.pose })
  k.talker('barysh', girl)
  const lodz = doll(k, IZNUR, -9.4, -2.3, { ...STAND, turn: 90 })
  k.talker('lodz', lodz)
  for (const d of [...crowd, lyub, dama, sanya, girl, lodz]) d.root.visible = false
  // квитанция — в руке у незнакомца и у Остапа; бумажник Остапа
  const kv = k.mat('#ffffff', { map: receiptTex(), rough: 0.9, side: THREE.DoubleSide })
  const lodzKvit = k.plane(0.16, 0.11, kv, 0, -0.1, 0.06, { parent: lodz.armR.c, rx: -40 })
  const ostapKvit = k.plane(0.16, 0.11, kv, 0, -0.1, 0.06, { parent: ostap.armR.c, rx: -60 })
  const wallet = k.box(0.12, 0.02, 0.08, k.mat('#4a2e1c', { rough: 0.6 }), 0, -0.1, 0.05, { parent: ostap.armL.c, cast: false })
  const notes = k.box(0.14, 0.012, 0.07, k.mat('#a8906a', { rough: 0.9 }), 0, -0.09, 0.06, { parent: ostap.armR.c, cast: false })

  // ── куклы по местам ──
  const S = new Map<Doll, { cur: string; seq: number; walking: boolean }>()
  for (const d of [ostap, ipp, lodz, girl, lyub]) S.set(d, { cur: '?', seq: 0, walking: false })
  const cur = new Map<Doll, Spot | null>()
  const walkPose: Pose = { ...STAND, armL: ARMS.down, armR: ARMS.down }
  /**
   * Маршруты по точкам ведёт покадровый обход (а не цепочка обещаний): следующий отрезок начинается в том же
   * кадре, где кончился прежний, — и при прокрутке часов сцены (warp) кукла доходит до места.
   */
  type Route = { pts: P2[]; i: number; speed: number; delay: number; issued: boolean; done: () => void }
  const routes = new Map<Doll, Route>()
  const go = (d: Doll, table: Record<string, Spot>, key2: string | undefined) => {
    const st = S.get(d)!
    const k2 = key2 && table[key2] ? key2 : ''
    if (k2 === st.cur) return
    const prev = st.cur && st.cur !== '?' ? table[st.cur] : null
    st.cur = k2
    const my = ++st.seq
    const sp = k2 ? table[k2] : null
    cur.set(d, sp)
    st.walking = false
    routes.delete(d)
    if (!sp) {
      d.root.visible = false
      return
    }
    d.root.visible = true
    const pose = { ...STAND, ...(sp.pose ?? {}) }
    const arrive = () => {
      if (S.get(d)!.seq !== my) return
      st.walking = false
      void d.pose({ ...pose, turn: sp.turn }, 0.5)
    }
    const route = (pts: P2[], speed: number, delay = 0) => {
      st.walking = true
      routes.set(d, { pts, i: 0, speed, delay, issued: false, done: arrive })
    }
    if (sp.path) {
      // по точкам: встать (если сидел) и идти
      const pts = sp.path
      const nx = (pts[1] ?? [sp.x, sp.z]) as P2
      d.place(pts[0][0], pts[0][1], turnTo(pts[0][0], pts[0][1], nx[0], nx[1])).set(walkPose)
      route([...pts.slice(1), [sp.x, sp.z]], sp.speed ?? 1.2, sp.delay ?? 0)
    } else if (sp.from) {
      d.place(sp.from[0], sp.from[1], turnTo(sp.from[0], sp.from[1], sp.x, sp.z)).set(walkPose)
      route([[sp.x, sp.z]], sp.speed ?? 1.0)
    } else if (prev && !prev.pose?.sit && !pose.sit && Math.hypot(prev.x - sp.x, prev.z - sp.z) < 6 && Math.hypot(prev.x - sp.x, prev.z - sp.z) > 0.05) {
      void d.pose(walkPose, 0.3)
      route([[sp.x, sp.z]], sp.speed ?? 1.0)
    } else {
      d.place(sp.x, sp.z, sp.turn).set({ ...pose, turn: sp.turn })
    }
  }
  k.anim((_t, dt) => {
    for (const [d, r] of routes) {
      if (r.delay > 0) {
        r.delay -= dt
        continue
      }
      const [x, z] = r.pts[r.i]
      if (!r.issued) {
        r.issued = true
        void d.walkTo(x, z, r.speed)
        continue
      }
      if (Math.hypot(x - d.root.position.x, z - d.root.position.z) < 0.03) {
        r.i++
        if (r.i >= r.pts.length) {
          routes.delete(d)
          r.done()
          continue
        }
        void d.walkTo(r.pts[r.i][0], r.pts[r.i][1], r.speed)
      }
    }
  })
  /** Барышня ходит через проход у помоста — сквозь скамьи не пробирается. */
  const girlGo = (key2: string | undefined) => {
    const st = S.get(girl)!
    const k2 = key2 && GIRL_AT[key2] ? key2 : ''
    if (k2 === st.cur) return
    const prev = st.cur && st.cur !== '?' ? GIRL_AT[st.cur] : null
    const sp = k2 ? GIRL_AT[k2] : null
    if (sp && prev && (k2 === 'row4' || st.cur === 'row4')) {
      // путь — через начало прохода
      const tmp: Record<string, Spot> = { [k2]: { ...sp, path: [[girl.root.position.x, girl.root.position.z], GIRL_HUB, ...(k2 === 'row4' ? [[7.2, IS[1] + 0.2] as P2] : [])], speed: 2.0 } }
      st.cur = '?'
      go(girl, tmp, k2)
      st.cur = k2
      return
    }
    if (sp && prev) {
      const tmp: Record<string, Spot> = { [k2]: { ...sp, path: [[girl.root.position.x, girl.root.position.z]], speed: 2.0 } }
      st.cur = '?'
      go(girl, tmp, k2)
      st.cur = k2
      return
    }
    go(girl, GIRL_AT, k2)
  }
  const LYUB_AT: Record<string, Spot> = {
    seat: at(...seat(1, false, 0), 182, { ...BENCH_SIT }),
    pay: at(...seat(1, false, 0), 182, { ...BENCH_SIT, armR: [70, -10, 40, -20], head: [0, 6, 0] }),
    go: at(-1.75, -3.35, 90, { armL: ARMS.down, armR: [30, -10, 60, -20], bow: 6 }, { path: [seat(1, false, 0), [6.2, -6.25], [0.9, -5.55], [-0.9, -5.4]], speed: 0.8 }),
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
    // говорящие второго плана
    const lz = cur.get(lodz)
    if (lz) views.lodz = lz === LODZ_AT.counter ? views.counter21 : lz === LODZ_AT.hall ? views.hall21 : { at: [(lz.x - 1.05) / 2, 1.2, (lz.z - 4.85) / 2], w: 2.6, h: 2.2, yaw: -10, pitch: 4 }
    const gk = S.get(girl)!.cur
    views.barysh = gk === 'row4' ? PAIR21 : gk === 'row1' ? views.lyub : gk === 'auct' ? views.podium : views.girl
  }

  // ── флаги ──
  const RAISE: Pose['armR'] = [168, 8, 14, 0]
  let auctMode = '?'
  let auctT = 0
  let carryT = -1
  let carryIdx = -1
  let laugh = 0
  let laughTo = 0
  let heads = 0
  let headsTo = 0
  let doorA = 0
  let doorB = 0
  let doorToA = 0
  let doorToB = 0
  let lodzOn = false
  let laughing = false
  let ipMode = ''
  let osMode = ''
  let bidSet = new Set<Doll>()
  let gavelUntil = -1
  let clock = 0
  const chairAt = (i: number, x: number, y: number, z: number, turn: number, tilt = 0) => {
    _e.set(tilt * D2R, turn * D2R, 0, 'YXZ')
    _q.setFromEuler(_e)
    _m.compose(_p.set(x, y, z), _q, _s1)
    for (const im of R.chairs) {
      im.setMatrixAt(i, _m)
      im.instanceMatrix.needsUpdate = true
      im.computeBoundingSphere()
    }
  }
  const setAuct = (mode: string) => {
    if (mode === auctMode) return
    auctMode = mode
    auctT = 0
    auct.root.visible = !!mode
    if (!mode) return
    const sitP: Pose = { sit: true, seat: STOOL.h, legL: [80, 6, 80, 0], legR: [80, 6, 80, 0], armL: [44, -6, 54, -20], armR: [50, -10, 44, -10], head: [0, 14, 0], turn: 0 }
    if (mode === 'climb') {
      auct.place(7.75, -6.0, 180).set({ ...STAND, turn: 180, armL: ARMS.down, armR: ARMS.down })
      auct.root.position.y = 0
    } else if (mode === 'sit' || mode === 'look' || mode === 'raise') {
      auct.place(STOOL.x, STOOL.z, 0).set({
        ...sitP,
        head: mode === 'look' ? [16, -8, 0] : [0, 14, 0],
        armR: mode === 'raise' ? [96, -10, 30, 0] : sitP.armR,
      })
      auct.root.position.y = DAIS.h
    } else {
      // стоит за кафедрой (1 — как прежде; stand — «поднялся», голова поднята)
      auct.place(PODIUM.x, PODIUM.z - 0.55, 0).set({ ...STAND, turn: 0, armR: [50, -10, 40, -10], armL: [40, -6, 50, -20], head: mode === 'stand' ? [0, -6, 0] : [0, 0, 0] })
      auct.root.position.y = DAIS.h
    }
  }
  k.flagHooks.push((f: Flags) => {
    go(ostap, OSTAP_AT, f.ostap)
    go(ipp, IPP_AT, f.ipp)
    osMode = f.ostap ?? ''
    ipMode = f.ipp ?? ''
    seller.root.visible = f.seller !== '0'
    setAuct(f.auct ?? '')
    // Василий: стоит у помоста; показывает лот; тащит стул под рефлектор
    const vm = f.vasily ?? ''
    vas.root.visible = !!vm
    if (vm === 'show') vas.place(9.5, -6.2, -112).set({ ...STAND, turn: -112, armL: [70, -20, 20, 0], armR: ARMS.down, head: [20, 6, 0] })
    else if (vm !== 'carry') vas.place(7.95, -5.95, 20).set({ ...STAND, turn: 20, armL: ARMS.down, armR: ARMS.down })
    // публика
    const pub = f.public === '1'
    for (const d of crowd) d.root.visible = pub
    lyub.root.visible = pub && f.lyub !== '0' && f.lyub !== 'gone'
    dama.root.visible = sanya.root.visible = pub
    copies.fill(pub ? (f.full === '1' ? order.length : Math.round(order.length * 0.66)) : 0)
    if (pub) go(lyub, LYUB_AT, f.lyub === 'go' ? 'go' : f.lyub === 'pay' ? 'pay' : 'seat')
    girl.root.visible = !!f.girl
    if (f.girl) girlGo(f.girl)
    else S.get(girl)!.cur = ''
    // поднятые руки
    const want = new Set<Doll>()
    if (f.bid === 'end') want.add(crowd[4])
    if (f.bid === 'lyub') want.add(lyub)
    if (f.bid === 'many') [crowd[0], crowd[1], crowd[3], crowd[5]].forEach((d) => want.add(d))
    if (f.bid === 'back') [crowd[2], crowd[4]].forEach((d) => want.add(d))
    if (f.bid === 'dama') want.add(dama)
    for (const d of [...crowd, dama]) if (want.has(d) !== bidSet.has(d)) void d.pose({ armR: want.has(d) ? RAISE : ARMS.lap }, 0.35)
    if (want.has(lyub) !== bidSet.has(lyub)) void lyub.pose({ armR: want.has(lyub) ? RAISE : ARMS.lap }, 0.35)
    bidSet = want
    laughTo = f.laugh === '1' ? 1 : 0
    headsTo = f.heads === 'ostap' ? 1 : 0
    // стулья: в первой комнате у стены (гл. XVIII) или в зале по сторонам помоста (гл. XXI); один — под рефлектором
    const hallLot = f.lot === 'hall'
    const n = f.chairs !== undefined && f.chairs !== '' ? Math.max(0, Math.min(10, Number(f.chairs) || 0)) : 10
    const refl = f.refl === '1'
    const home = (i: number): ChairSpot => (hallLot ? HALL_CHAIRS[i] : { x: CHAIR_X[i], y: 0, z: CHAIR_Z, turn: 0 })
    carryIdx = refl && f.vasily === 'carry' ? n - 1 : -1
    if (carryIdx >= 0 && carryT < 0) carryT = 0
    if (carryIdx < 0) carryT = -1
    for (let i = 0; i < 10; i++) {
      if (refl && i === n - 1) chairShow(R.chairs, i, true, { x: SHOW.x, y: 0.18, z: SHOW.z, turn: -20 })
      else chairShow(R.chairs, i, i < n, home(i))
    }
    // последний стул — у прилавка выдачи, при незнакомце
    if (f.lodz === 'counter') chairShow(R.chairs, 0, true, { x: -2.3, y: 0, z: -1.95, turn: 70 })
    HL.tags.visible = hallLot && n > 0
    // лот на подставке
    const sh = f.show ?? ''
    HL.ped.visible = !!HL.shows[sh]
    for (const [id, g] of Object.entries(HL.shows)) g.visible = id === sh
    HL.spot.visible = refl || !!f.auct || !!sh
    // незнакомец
    const lz = f.lodz ?? ''
    lodzOn = !!LODZ_AT[lz]
    go(lodz, LODZ_AT, lz)
    lodzKvit.visible = lz === 'counter'
    // реквизит Остапа
    ostapKvit.visible = f.rcpt === '1'
    wallet.visible = notes.visible = f.ostap === 'wallet21'
    // стеклянная дверь: приотворена Остапом, распахнута — когда сквозь неё идут
    doorToA = f.gdoor === 'open' || lz === 'hall' || lz === 'counter' ? 1 : 0
    doorToB = f.gdoor === 'open' || lz === 'hall' || lz === 'counter' ? 1 : f.gdoor === 'ajar' ? 0.3 : 0
    frame()
  })
  k.fx('gavel', 0.6, (p) => {
    gavelUntil = clock + 0.6 * (1 - p)
    HL.gavel.rotation.z = -Math.sin(p * Math.PI) * 0.9
    if (auct.root.visible) auct.v.armR0 = 50 + Math.sin(p * Math.PI) * 40
  })
  // «Вот тебе милиция!» — короткий незаметный удар в бок
  k.fx('jab', 0.45, (p) => {
    if (!ostap.root.visible) return
    ostap.v.armR0 = 30 + Math.sin(p * Math.PI) * 42
    ostap.v.armR2 = 70 - Math.sin(p * Math.PI) * 50
    ipp.v.lean = -Math.sin(p * Math.PI) * 9
  })

  // ── покадрово ──
  const pace = (a: number, b: number, dt: number, rate: number) => a + (b - a) * Math.min(1, dt * rate)
  k.anim((t, dt) => {
    clock = t
    // аукционист взбирается на помост и встаёт за кафедру
    if (auctMode === 'climb') {
      auctT += dt
      // по ступеньке на помост, мимо кафедры справа — и встать за неё лицом к публике
      const pts: V3[] = [
        [7.75, 0, -6.0],
        [7.75, DAIS.h, -7.65],
        [8.08, DAIS.h, -8.72],
        [PODIUM.x, DAIS.h, PODIUM.z - 0.55],
      ]
      const durs = [1.0, 0.7, 0.6]
      let tt = auctT
      let seg = 0
      while (seg < durs.length - 1 && tt > durs[seg]) tt -= durs[seg++]
      const p = Math.min(1, tt / durs[seg])
      const a = pts[seg]
      const b = pts[seg + 1]
      const done = seg === durs.length - 1 && p >= 1
      auct.root.position.set(a[0] + (b[0] - a[0]) * p, a[1] + (b[1] - a[1]) * Math.min(1, p * 1.6), a[2] + (b[2] - a[2]) * p)
      auct.v.turn = done ? 0 : Math.atan2(b[0] - a[0], b[2] - a[2]) / D2R
      auct.v.legL0 = done ? 0 : Math.sin(auctT * 9) * 28
      auct.v.legR0 = done ? 0 : -Math.sin(auctT * 9) * 28
    }
    // рука с молоточком повисла над кафедрой
    if (auctMode === 'raise' && clock > gavelUntil) {
      HL.gavel.rotation.z = -0.9
      auct.v.armR0 = 96
    } else if (clock > gavelUntil && auctMode !== 'raise') HL.gavel.rotation.z = 0
    // Василий тащит стул под рефлектор
    if (carryIdx >= 0 && carryT >= 0 && carryT < 1) {
      carryT = Math.min(1, carryT + dt / 1.9)
      const h = HALL_CHAIRS[carryIdx]
      const p = carryT
      const x = h.x + (SHOW.x - h.x) * p
      const z = h.z + (SHOW.z - h.z) * p
      const lift = Math.max(0, (p - 0.82) / 0.18)
      chairAt(carryIdx, x, 0.18 * lift, z, -20 * p, p < 0.95 ? -16 : 0)
      const dx = SHOW.x - h.x
      const dz = SHOW.z - h.z
      const L = Math.hypot(dx, dz)
      vas.root.position.set(x + (dx / L) * 0.55, 0, z + (dz / L) * 0.55)
      vas.v.turn = Math.atan2(-dx, -dz) / D2R
      vas.v.armL0 = vas.v.armR0 = 52
      vas.v.bow = 18
      vas.v.legL0 = Math.sin(t * 10) * 26
      vas.v.legR0 = -Math.sin(t * 10) * 26
      if (carryT >= 1) {
        chairShow(R.chairs, carryIdx, true, { x: SHOW.x, y: 0.18, z: SHOW.z, turn: -20 })
        vas.place(9.6, -6.0, -120).set({ ...STAND, turn: -120, armL: [40, -10, 30, 0], armR: ARMS.down, head: [10, 0, 0] })
      }
    }
    // смех и головы
    laugh = laughTo ? pace(laugh, laughTo, dt, 4) : laugh < 0.02 ? 0 : pace(laugh, 0, dt, 4)
    heads = pace(heads, headsTo, dt, 2.5)
    copies.tick(t, laugh, heads, OS)
    crowd.forEach((d, i) => {
      if (!d.root.visible) return
      const [x, z] = crowdAt[i]
      let want = Math.atan2(OS[0] - x, OS[1] - z) / D2R - d.v.turn
      while (want > 180) want -= 360
      while (want < -180) want += 360
      const hy = Math.max(-80, Math.min(80, want)) * heads
      const tw = Math.max(-35, Math.min(35, want - hy / Math.max(0.001, heads))) * heads
      d.v.headY = hy + (1 - heads) * (((i * 13) % 24) - 12)
      d.v.twist = tw
      if (laugh > 0.01) d.v.bow = Math.abs(Math.sin(t * 8 + i * 1.3)) * 14 * laugh
      else if (laughing) d.v.bow = 0
    })
    for (const d of [dama, sanya, lyub]) {
      if (!d.root.visible || S.get(d)?.walking) continue
      const want0 = Math.atan2(OS[0] - d.root.position.x, OS[1] - d.root.position.z) / D2R - d.v.turn
      let want = want0
      while (want > 180) want -= 360
      while (want < -180) want += 360
      if (headsTo || heads > 0.01) d.v.headY = Math.max(-80, Math.min(80, want)) * heads
      if (laugh > 0.01) d.v.bow = Math.abs(Math.sin(t * 8 + d.root.position.x)) * 12 * laugh
      else if (laughing && d !== lyub) d.v.bow = 0
    }
    laughing = laugh > 0.01
    // Ипполит Матвеевич: волнуется, дрожит челюстью, вздрагивает; трясёт головой под ударами
    if (ipp.root.visible && !S.get(ipp)!.walking) {
      if (ipMode === 'nerv21') {
        ipp.v.armL0 = 40 + Math.sin(t * 3.1) * 12
        ipp.v.armR0 = 40 + Math.sin(t * 2.7 + 1) * 12
        ipp.v.headY = Math.sin(t * 1.3) * 18
      } else if (ipMode === 'jaw21') ipp.v.headX = 6 + Math.sin(t * 22) * 2.5
      else if (ipMode === 'bow21') ipp.v.lean = Math.sin(t * 17) * 1.6 + (Math.sin(t * 1.7) > 0.85 ? Math.sin(t * 40) * 4 : 0)
      else if (ipMode === 'hit21') {
        ipp.v.headY = Math.sin(t * 9) * 16
        ipp.v.headZ = Math.sin(t * 7 + 1) * 8
      } else if (ipMode === 'krya21') ipp.v.headX = -8 + Math.sin(t * 6) * 3
    }
    if (ostap.root.visible && osMode === 'punch21' && !S.get(ostap)!.walking) ostap.v.headY = Math.sin(t * 0.9) * 10
    // незнакомец: размахивает руками, прыгает и отскакивает, «словно играл в теннис»
    if (lodzOn && lodz.root.visible) {
      lodz.root.position.y = Math.abs(Math.sin(t * 7.5)) * 0.07
      if (!S.get(lodz)!.walking) {
        lodz.v.armR0 = 70 + Math.sin(t * 5) * 55
        lodz.v.armL0 = 60 + Math.sin(t * 5 + 2) * 40
        lodz.v.bow = 6 + Math.sin(t * 5) * 8
        lodz.v.twist = Math.sin(t * 2.5) * 14
      }
    }
    // стеклянная дверь
    doorA = pace(doorA, doorToA, dt, 5)
    doorB = pace(doorB, doorToB, dt, 5)
    R.leaves[0].rotation.y = -doorA * 1.45
    R.leaves[1].rotation.y = doorB * 1.45
  })
}

const D2R = Math.PI / 180
const _e = new THREE.Euler()
const _q = new THREE.Quaternion()
const _m = new THREE.Matrix4()
const _p = new THREE.Vector3()
const _s1 = new THREE.Vector3(1, 1, 1)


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
  // грёза Ипполита Матвеевича (гл. XXI): светлое альпийское утро, солнце спереди — над студией грёзы
  dream: {
    sky: ['#9ab4cc', '#d6e0e6', '#f2ecdc'],
    sun: { dir: [0.3, 0.72, 0.62], color: '#fff6e4', power: 2.8 },
    hemi: { sky: '#eef2f4', ground: '#8a8070', power: 1.3 },
    fog: { color: '#e8ecee', density: 0.003 },
    exposure: 1.22,
    sat: 0.44,
    ink: '#20160e',
    paper: '#f2e2c0',
    vignette: 0.62,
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
  // гл. XXI
  loco21: LOCO21,
  chairs21: CHAIRS21,
  gil: { at: [-4.7, 1.75, -4.3], w: 5.0, h: 3.9, pitch: 6 },
  lot43: { at: [12.1, 0.8, ZH + 0.75], w: 3.6, h: 2.2, pitch: 9 },
  lot43l: { at: [1.9, 0.85, ZH + 0.85], w: 3.8, h: 2.3, pitch: 9 },
  hall21: { at: [7.2, 1.0, -3.6], w: 10.5, h: 5.0, pitch: 14 },
  publika: { at: [7.3, 0.85, -3.0], w: 9.6, h: 4.6, pitch: 17 },
  auct: { at: [PODIUM.x, DAIS.h + 1.1, PODIUM.z - 0.35], w: 2.3, h: 1.9, pitch: 4 },
  show: { at: [SHOW.x + 0.05, 1.0, SHOW.z - 0.05], w: 1.9, h: 1.7, pitch: 30 },
  bidend: { at: [11.1, 1.15, -0.5], w: 3.0, h: 2.4, yaw: 18, pitch: 16 },
  lyub: { at: [6.0, 1.0, -5.6], w: 1.8, h: 1.6, yaw: 190, pitch: 16 },
  girl: { at: [DAIS.x0 - 0.45, 1.2, DAIS.z1 + 0.95], w: 2.0, h: 1.8, yaw: -70, pitch: 10 },
  dama: { at: [8.9, 1.05, -2.4], w: 2.5, h: 2.1, yaw: 8, pitch: 24 },
  pair21: PAIR21,
  heads: { at: [7.4, 0.9, -3.0], w: 9.0, h: 4.2, pitch: 18 },
  leave21: { at: [4.0, 1.2, -6.0], w: 8.4, h: 3.8, pitch: 6 },
  sosed21: { at: [-0.6, 1.5, -4.8], w: 7.0, h: 3.9, pitch: 4 },
  glass21: GLASSF,
  counter21: { at: [-1.45, 1.2, -2.4], w: 2.9, h: 2.3, yaw: -24, pitch: 5 },
  kvit: { at: [KVIT_AT[0] + 0.02, KVIT_AT[1] + 0.02, KVIT_AT[2] + 0.04], w: 0.5, h: 0.42, pitch: 64 },
  ...EDEM_VIEWS,
  // говорящие (пересчитываются по флагам)
  lodz: { at: [-1.7, 1.2, -4.4], w: 2.6, h: 2.2, yaw: -10, pitch: 4 },
  barysh: { at: [DAIS.x0 - 0.45, 1.2, DAIS.z1 + 0.95], w: 2.0, h: 1.8, yaw: -70, pitch: 10 },
  ostap: { at: [-6.6, 1.15, -2.5], w: 2.2, h: 1.8 },
  ipp: { at: [-5.6, 1.15, -2.8], w: 2.2, h: 1.8 },
  seller: { at: [COUNTER.x + 0.2, 1.35, -2.2], w: 2.2, h: 1.8, yaw: -30, pitch: 3 },
}

export const auction3d: Scene3D = {
  id: 'auction',
  title: 'Аукцион в пассаже на Петровке',
  fov: 30,
  shadow: { center: [-1.5, 2.5, -4], size: 17 },
  cast: [OSTAP_DANDY, IPPOLIT_BALD_HAT, PRODAVEC, AUKCIONIST, VASILY, ...PUBLIKA, LYUBITEL, BARYSHNYA21, IZNUR, IPP_EDEM],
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
    // гл. XXI: грёза о Сен-Готарде и квитанция крупно — высоко над залом
    const ed = edem(k)
    k.flagHooks.push((f) => {
      ed.group.visible = f.vision === 'edem'
      ed.ipp.root.visible = f.vision === 'edem'
    })
    k.anim(ed.tick)
    kvitStill(k)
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
    // гл. XXI
    show: [PED.x, 0.18 + PED.h + 0.3, PED.z],
    kvit: [KVIT_AT[0] + 0.02, KVIT_AT[1] + 0.01, KVIT_AT[2] + 0.02],
    lot43: [HALL_CHAIRS[9].x - 0.42, 0.72, ZH + 0.56],
  },
}
