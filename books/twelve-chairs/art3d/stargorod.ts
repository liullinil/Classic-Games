// Старгород — в объёме (глава V «Великий комбинатор»; эту же декорацию берут главы IX, XII–XIV, XIX, XXVII).
// Одна декорация, три места — далеко друг от друга по оси X; зритель всюду смотрит из +Z в −Z.
// Весна 1927 года: «По мостовой бежала светлая весенняя вода. Стоял непрерывный треск и цокот от падающих с крыш
// брильянтовых капель. Воробьи охотились за навозом. Солнце сидело на всех крышах» (гл. IX).
//
//  A. Окраина (x ≈ −150): «В половине двенадцатого с северо-запада, со стороны деревни Чмаровки, в Старгород вошел
//     молодой человек лет двадцати восьми. За ним бежал беспризорный». Дорога из полей, где вдали на бугре — Чмаровка;
//     верстовой столб, последние деревянные дома, колодец-журавль, заборы, грязный снег в тени.
//  B. Привозной рынок (x ≈ −60): «Он втиснулся в шеренгу продавцов, торговавших на развале»; «Делегации домашних хозяек
//     больше интересовались дефицитными товарами и толпились у мануфактурных палаток». Телеги с картошкой, капустой и
//     молоком, лошади с торбами, торговые ряды с арками, ларёк «Пиво — воды».
//  C. Улицы (x −45…85): губплан, чей «фронтон … был увенчан гипсовыми тиграми, победами и кобрами» (гл. IX); угол
//     Красноармейской «(бывшая Большая Пушкинская)» с рельсами и трамвайными столбами; магазин Старгико и лужа «вплоть до
//     здания губплана»; столовая «Уголок вкуса»; Кооперативная и вторая Советская («в городе было две Советских улицы»);
//     двухэтажный дом с длинным балконом; угол улицы Ленских событий «(бывшей Денисовской)» и Ерофеевского переулка;
//     пивная «Стенька Разин»; над крышами — каланча, «по ней не ходил больше пожарный». Битюги «нарочито громко
//     гремели копытами по обнаженной мостовой»; на столбах «ежились мокрые объявления с расплывшимися буквами».
//
// Время: day (по умолчанию: весенний полдень), morning, evening («Золотые битюги снова стали коричневыми… На Большой
// Пушкинской зажглись электрические лампы»), night («Тигры, победы и кобры губплана таинственно светились под входящей
// в город луной»).
//
// Флаги сценария (глава V):
//   ostap = enter | apple | stop | show | walk  (A) · gate | row | sell (B) · lunch | stroll | wonder | turn (C)
//   besp  = run | apple | beg | off            — беспризорный бежит, берёт яблоко, клянчит, отстаёт
//   agent = pass | gone                         — агент угрозыска дважды проходит мимо / уходит
//   slesar = buy                                — слесарь покупает астролябию
// Говорящие: ostap, besp (виды на них следуют за куклами). Предметы: apple, scarf, boots, astrolabe, plate1, plate2.
//
// Глава IX «Где ваши локоны?» (всё строится после прежнего и видно только по флагам главы):
//  D. Улица Маркса и Энгельса (x 86…134): ресторан «Феникс» с птицей в пламени на вывеске, переулок вглубь,
//     на углу — второй двухэтажный дом с длинным балконом и табличкой «УЛ. МАРКСА И ЭНГЕЛЬСА»; из-за угла
//     выходят стекольщик, франт, школьники; точильщик со станком, лудильщик с жаровней, газетчик, милиционер.
//  В местах A и C: ручьи у бордюра, воробьи у навоза, загнивший лёд в переулке окраины, взвод красноармейцев
//  в «буденовках», прохожие, грузовик Мельстроя, отряд пионеров с барабаном и знаменем; угол Ленских событий
//  и Ерофеевского — Остап у чистильщика; пивная «Стенька Разин»; губплан под луной («тигры… размахивали хвостами»).
// Флаги главы IX:
//   ipp    = out | walk | stroll | lost | cross | lane | tram | wait | hiccup | grab | tug | go | sleeves | run |
//            arm | pivnaya | home | look          — бритый Ипполит Матвеевич в пальто
//   fyodor = carry | grab | tug | go               — отец Федор в штатском со стулом «как виолончель»
//   ostap  = shine | pay | arm | pivnaya | home | look   — Остап в голубом жилете (имена не совпадают с главой V)
//   street = glazier | dandy | kids                — кто выходит из-за угла · cries=1 — уличные голоса и милиционер
//   police = whistle · truck = go · crowd3=1 (трое зевак) · crowd=1 (прохожие) · army = cross · pioneers = march
//   water=1 (ручьи) · birds=1 (воробьи) · shine=1 (чистильщик) · alive=1 (тигры и кобры губплана оживают)
// Говорящие гл. IX: ipp, neznak (отец Федор, пока не узнан), ostap, tochil, ludil, gazet.
// Предметы гл. IX: notices, gubplan, rails, chair, shoes. Эффект: glass (осколки из окна наверху).
//
// Глава XIV «Союз меча и орала» (всё строится после прежнего и видно только по флагам главы):
//  В месте D ночью — Остап с пятьюстами рублями на извозчике: «Феникс» закрыт (closed=1 — ставни), ночные фонари,
//  ночной сторож, милиционер, табличка «УЛ. КАРЛА МАРКСА (бывш. Губернаторская)»; время dawn — рассвет.
//  Утром — угол Кооперативной: «через весь город на извозчике», дворник дома № 5 настигает Полесова.
// Флаги главы XIV:
//   o14   = walk | hail                — Остап идёт по тротуару / «— Извозчик! — крикнул он»
//   cab14 = hail | phoenix | ride | storozh | militia | marx | dawn — пролётка подъезжает, стоит у «Феникса»,
//           колесит, у сторожа, у милиционера, у таблички, на рассвете (Остап клюёт носом);
//           morning | turn — утром оба концессионера едут через весь город / заворачивают за угол
//   closed=1 — ставни «Феникса» · chase = run | beat — Полесов бежит «как пуганая антилопа» / дворник его настиг
// Говорящие гл. XIV: ostap, ipp, izvozchik. Виды: night14, cab14, izvozchik, phoenix14, ride14, storozh, militia14,
//   marx14, plate14, koop14, chase14, beat14. Предметы: phoenix14, marx14.
//
// Глава XIX «Баллотировка по-европейски» (за полночь, время night; строится после прежнего):
//   gub19 = walk | talk | shout | reply | go — губернатор Дядьев провожает городского голову Чарушникова по Второй
//           Советской: «Оба шли преувеличенно ровно»; остановились и спорят; «закричал вдруг Чарушников на всю
//           улицу»; «спросил губернатор»; спор продолжается на ходу. При gub19 горит фонарь на углу.
//   zv19=1 — «Сияла звезда» (звезда видна и при gub19).
// Говорящие гл. XIX: dyadyev, charush. Виды: gub19, zvezda19, sov19.

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Doll, type DollLook, type Pose } from '../../../src/stage3d/doll'
import { PAT } from '../../../src/stage3d/doll-parts'
import { beast, type BeastLook } from '../../../src/stage3d/beast'
import { fence, tree, wall, windowUnit, type Kit, type V3 } from '../../../src/stage3d/kit'
import { Clay } from '../../../src/stage3d/sculpt'
import { canvasTex, chintz, planks, plaster, roofTin, signTex, softDisc, speckle, stains } from '../../../src/stage3d/textures'
import { follower } from './parts/follow'
import { gambsChair } from './parts/gambs'
import { rod } from './parts/shapes'
import {
  board,
  cameraRig,
  clamp,
  capel,
  cart,
  clayGeo,
  clayMesh,
  cobbleTex,
  Cue,
  fieldTex,
  fitText,
  icicles,
  inHand,
  lerp,
  marketTex,
  noticeTex,
  roadTex,
  plate,
  plateTex,
  sagWire,
  SERIF,
  slabTex,
  smooth,
  stoneHouse,
  telePole,
  trackView,
  turnTo,
  woodHouse,
  wrapSheet,
} from './parts/town'
import { FYODOR_COAT, IPPOLIT_BALD_COAT, OSTAP, OSTAP_DANDY, OSTAP_VEST, POLESOV, TOWNSMAN, TOWNSWOMAN } from './cast'
import { DVORNIK5 } from './cast/ch10'
import { IZVOZCHIK, STOROZH } from './cast/ch14'
import { CHARUSH_OUT, DYADYEV_OUT } from './cast/ch19'
import { CAB_HORSE, cab, rollCab } from './parts/cab'
import { seatLegs } from './parts/luggage'
import { AGENT, BESPRIZORNY, HOUSEWIVES, MUZHIK, SLESAR, STALLMAN, TRADER_BOOTS, TRADER_BYVSHY, TRADER_OLD, TRADER_WOMAN } from './cast/ch05'
import { CHISTILSHCHIK, DANDY, GAZETCHIK, GLAZIER, KRASNOARMEETS, LUDILSHCHIK, MILITSIONER, PIONEER_BOY, PIONEER_GIRL, SCHOOLBOY, TOCHILSHCHIK } from './cast/ch09'

type P2 = [number, number]
const D2R = Math.PI / 180
const RED = '#c8321f'
const INK = '#1c1915'
const PAPER = '#efe6d0'
const OCHRE = '#d7a03a'
/** Когда горят окна и фонари. */
const LIT = ['evening', 'night']

// ───────────── A. окраина ─────────────

/** Ось дороги у последних домов; где Остап остановился; откуда входит он и бежит мальчишка. */
const ROAD_Z = 4.7
const STOP: P2 = [-149.6, 4.75]
const A_IN = -157.8
/** Деревня Чмаровка — на бугре вдали. */
const CHMAR: V3 = [-171, 0, -66]

// ───────────── B. рынок ─────────────

const ROW_Z = -1.55
/** Места продавцов «на развале»; между третьим и четвёртым втиснется Остап. */
const ROW_X = [-72.2, -69.2, -66.0, -62.9, -56.9, -53.7, -50.6]
const OSTAP_ROW: P2 = [-59.9, -1.45]
const STALL_X = [-70.5, -61.0, -51.5]
const STALL_Z = -9.6
const ARCADE_Z = -19.5
const ARCADE = { x0: -88, x1: -32 }

// ───────────── C. улицы ─────────────

/** Боковые улицы: Красноармейская (с трамваем), Кооперативная, Ленских событий. */
const SIDE1 = { x0: -2, x1: 6 }
const SIDE2 = { x0: 30, x1: 36 }
const SIDE3 = { x0: 52, x1: 58 }
const CURB_Z = 2.5
const WALK_H = 0.12
const GUB = { x0: -26, w: 24, h1: 4.4, h2: 4.6, plinth: 0.8 }
/** Дверь столовой «Уголок вкуса». */
const UGOLOK_DOOR: P2 = [24.2, 0.45]
/** Таблички улиц: Советская на углу губплана, вторая Советская — за углом Кооперативной, Ленских событий — на углу. */
const PLATE1: V3 = [-2.65, 3.05, 0.015]
const PLATE2: V3 = [36.7, 3.05, 0.015]
const PLATE3: V3 = [51.62, 3.05, 0.5]

// ───────────── фактуры ─────────────

/** Верстовой столб: чёрно-белые полосы наискось. */
function verstTex(): THREE.CanvasTexture {
  return canvasTex('sg-verst', 128, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#e8e2d2'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#1c1915'
    for (let y = -w; y < h + w; y += 48) {
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.lineTo(w, y + w * 0.45)
      ctx.lineTo(w, y + w * 0.45 + 24)
      ctx.lineTo(0, y + 24)
      ctx.closePath()
      ctx.fill()
    }
    stains(ctx, w, h, rnd, 8, 0.25, 0.3)
    speckle(ctx, w, h, rnd, 900, 0.14)
  })
}

/** Полосатая парусина навеса палатки (красная с белым — уцелевает в «тонированной фотографии»). */
function awningTex(): THREE.CanvasTexture {
  return canvasTex('sg-awning', 256, 64, (ctx, w, h, rnd) => {
    for (let x = 0; x < w; x += 32) {
      ctx.fillStyle = (x / 32) % 2 ? '#e9e1cc' : '#a8331f'
      ctx.fillRect(x, 0, 32, h)
    }
    stains(ctx, w, h, rnd, 6, 0.25, 0.3)
    speckle(ctx, w, h, rnd, 600, 0.1)
  })
}

/** Ткань в штуке: полоска, клетка, горошек, ситец. */
function boltTex(kind: number): THREE.CanvasTexture {
  if (kind === 3) return chintz()
  return canvasTex(`sg-bolt:${kind}`, 64, 64, (ctx, w, h) => {
    const pal = [
      ['#d8cfb8', '#3e4a6a'],
      ['#e2d6c0', '#a8331f'],
      ['#3e4a5a', '#e6dccb'],
    ][kind % 3]
    ctx.fillStyle = pal[0]
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = pal[1]
    if (kind === 0) for (let x = 0; x < w; x += 8) ctx.fillRect(x, 0, 3, h)
    else if (kind === 1) {
      for (let x = 0; x < w; x += 16) ctx.fillRect(x, 0, 6, h)
      ctx.globalAlpha = 0.6
      for (let y = 0; y < h; y += 16) ctx.fillRect(0, y, w, 6)
      ctx.globalAlpha = 1
    } else
      for (let y = 4; y < h; y += 10)
        for (let x = 4 + ((y / 10) % 2) * 5; x < w; x += 10) {
          ctx.beginPath()
          ctx.arc(x, y, 1.8, 0, Math.PI * 2)
          ctx.fill()
        }
  })
}

/** Барельефный герб и надпись на фризе губплана. */
function friezeTex(): THREE.CanvasTexture {
  return canvasTex('sg-frieze', 1024, 96, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#e4ddcb'
    ctx.fillRect(0, 0, w, h)
    fitText(ctx, 'ГУБПЛАН', w / 2, h * 0.54, h * 0.62, w * 0.5, { font: SERIF, weight: 700, color: '#2a2a28', ls: 0.5 })
    ctx.fillStyle = 'rgba(40,36,30,0.25)'
    for (const x of [w * 0.12, w * 0.88]) {
      ctx.beginPath()
      ctx.arc(x, h / 2, h * 0.3, 0, Math.PI * 2)
      ctx.fill()
    }
    stains(ctx, w, h, rnd, 10, 0.2, 0.3)
  })
}

/** Лубочная вывеска пивной: Стенька Разин в челне. */
function razinTex(): THREE.CanvasTexture {
  return canvasTex('sg-razin', 512, 128, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#2a2018'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = OCHRE
    ctx.lineWidth = 4
    ctx.strokeRect(6, 6, w - 12, h - 12)
    fitText(ctx, 'ПИВНАЯ', w * 0.5, h * 0.3, 26, w * 0.4, { color: OCHRE, weight: 600, ls: 0.3 })
    fitText(ctx, '«СТЕНЬКА РАЗИН»', w * 0.5, h * 0.66, 46, w * 0.78, { font: SERIF, color: PAPER, weight: 700, ls: 0.06 })
    // кружки по бокам
    for (const x of [44, w - 44]) {
      ctx.fillStyle = '#d8b25a'
      ctx.fillRect(x - 14, 40, 28, 46)
      ctx.fillStyle = '#f2ead6'
      ctx.beginPath()
      ctx.ellipse(x, 40, 16, 8, 0, 0, Math.PI * 2)
      ctx.fill()
    }
    stains(ctx, w, h, rnd, 6, 0.3, 0.2)
  })
}

/** Меню у дверей столовой — мелом на чёрной доске. */
function menuTex(): THREE.CanvasTexture {
  return canvasTex('sg-menu', 160, 220, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#20231f'
    ctx.fillRect(0, 0, w, h)
    const lines: [string, number][] = [
      ['СЕГОДНЯ', 22],
      ['Щи суточные', 17],
      ['Каша гречневая', 17],
      ['Котлеты', 17],
      ['Кисель', 17],
      ['Обед из 2 блюд', 15],
      ['— 45 коп.', 17],
    ]
    lines.forEach(([t, px], i) => fitText(ctx, t, w / 2, 26 + i * 28, px, w * 0.86, { font: SERIF, weight: i ? 500 : 700, color: 'rgba(236,232,220,0.86)', italic: i > 0 }))
    stains(ctx, w, h, rnd, 6, 0.25, 0.6)
  })
}

/** Небо-задник с силуэтом дальних крыш и куполов (для дальних планов). */
function skylineTex(): THREE.CanvasTexture {
  return canvasTex('sg-skyline', 1024, 256, (ctx, w, h, rnd) => {
    ctx.clearRect(0, 0, w, h)
    ctx.fillStyle = 'rgba(96,98,96,0.85)'
    let x = 0
    while (x < w) {
      const bw = 20 + rnd() * 60
      const bh = 30 + rnd() * 50
      ctx.fillRect(x, h - bh, bw, bh)
      // крыша
      ctx.beginPath()
      ctx.moveTo(x - 4, h - bh)
      ctx.lineTo(x + bw / 2, h - bh - 10 - rnd() * 14)
      ctx.lineTo(x + bw + 4, h - bh)
      ctx.fill()
      x += bw + rnd() * 6
    }
    // колокольни и купола
    for (const cx of [w * 0.18, w * 0.55, w * 0.83]) {
      ctx.fillRect(cx - 9, h - 170, 18, 170)
      ctx.beginPath()
      ctx.ellipse(cx, h - 172, 14, 18, 0, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillRect(cx - 1.5, h - 214, 3, 26)
      ctx.fillRect(cx - 7, h - 206, 14, 2.5)
    }
  })
}

// ───────────── мелкие общие ─────────────

const glassMat = (k: Kit) => k.mat('#2a343a', { rough: 0.2, metal: 0.35, transparent: true, opacity: 0.6 })

/** Лента по земле вдоль кривой (дорога, тропа): ширина w, развёртка — вдоль длины. */
function ribbon(k: Kit, pts: P2[], w: number, m: THREE.Material, y: number, tile = 6): THREE.Mesh {
  const curve = new THREE.CatmullRomCurve3(pts.map(([x, z]) => new THREE.Vector3(x, y, z)))
  const n = Math.max(8, pts.length * 12)
  const pos: number[] = []
  const uv: number[] = []
  const idx: number[] = []
  const p = new THREE.Vector3()
  const t = new THREE.Vector3()
  let len = 0
  let prev = curve.getPointAt(0)
  for (let i = 0; i <= n; i++) {
    const u = i / n
    curve.getPointAt(u, p)
    curve.getTangentAt(u, t)
    len += p.distanceTo(prev)
    prev = p.clone()
    const nx = -t.z
    const nz = t.x
    const l = Math.hypot(nx, nz) || 1
    // дальше от зрителя — уже (дорога уходит к горизонту)
    const ww = w * (0.55 + 0.45 * smooth(-80, 0, p.z))
    pos.push(p.x + (nx / l) * ww * 0.5, y, p.z + (nz / l) * ww * 0.5, p.x - (nx / l) * ww * 0.5, y, p.z - (nz / l) * ww * 0.5)
    uv.push(0, len / tile, 1, len / tile)
    if (i < n) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2)
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2))
  g.setIndex(idx)
  g.computeVertexNormals()
  const mesh = new THREE.Mesh(g, m)
  mesh.receiveShadow = true
  k.root.add(mesh)
  return mesh
}

/** Сугроб или куча грязного снега. */
function snowHeap(k: Kit, x: number, z: number, sx: number, sz: number, h = 0.25, parent?: THREE.Object3D): void {
  k.ball(1, k.mat('#d9d8d0', { rough: 0.95 }), x, 0, z, { parent, scale: [sx, h, sz], seg: 10, cast: false })
}

// ───────────── вылепленные фигуры губплана ─────────────

const PLASTER = '#e8e4da'

/** Гипсовый тигр, лежащий сфинксом: голова поднята, передние лапы вперёд, хвост кольцом. Смотрит в +Z. */
function tigerClay(): { clay: Clay; lo: [number, number, number]; hi: [number, number, number]; step: number } {
  const c = new Clay(PLASTER)
  c.k = 0.06
  const P = { pat: PAT.skin }
  c.ell([0, 0.3, -0.25], [0.32, 0.27, 0.62], { op: 'add', ...P })
  c.ell([0, 0.32, -0.75], [0.3, 0.26, 0.24], P)
  // лапы
  c.sym((g) => {
    c.ell([g * 0.17, 0.09, 0.32], [0.09, 0.08, 0.3], { ...P, k: 0.05 })
    c.ell([g * 0.17, 0.08, 0.6], [0.1, 0.07, 0.11], { ...P, k: 0.03 })
    c.ell([g * 0.22, 0.14, -0.78], [0.1, 0.13, 0.2], { ...P, k: 0.05 })
  })
  // грудь, шея, голова
  c.ell([0, 0.45, 0.25], [0.24, 0.3, 0.2], P)
  c.sphere([0, 0.74, 0.34], 0.2, P)
  c.ell([0, 0.66, 0.5], [0.12, 0.09, 0.1], { ...P, k: 0.04 })
  c.sym((g) => c.ell([g * 0.13, 0.9, 0.3], [0.06, 0.07, 0.035], { ...P, k: 0.03 }))
  // бакенбарды, лоб
  c.sym((g) => c.ell([g * 0.17, 0.66, 0.4], [0.07, 0.09, 0.07], { ...P, k: 0.03 }))
  // полосы — резьбой (чуть прорезаны)
  for (let i = 0; i < 6; i++) c.box([0, 0.55, -0.6 + i * 0.16], [0.7, 0.03, 0.025], 0.01, { op: 'scut', k: 0.015 })
  // хвост
  c.capsule([0.25, 0.12, -0.95], [0.42, 0.08, -0.4], 0.05, { ...P, k: 0.04 })
  c.capsule([0.42, 0.08, -0.4], [0.36, 0.1, -0.05], 0.045, { ...P, k: 0.03 })
  return { clay: c, lo: [-0.5, -0.02, -1.08], hi: [0.55, 1.02, 0.78], step: 0.042 }
}

/** Гипсовая Победа (Ника): крылья вверх и назад, венок в поднятой руке. Смотрит в +Z. */
function victoryClay(): { clay: Clay; lo: [number, number, number]; hi: [number, number, number]; step: number } {
  const c = new Clay(PLASTER)
  c.k = 0.05
  const P = { pat: PAT.cloth }
  // ниспадающий хитон, шаг вперёд
  c.frustum([0, 0.55, 0], 0.26, 0.16, 1.1, 0.04, { op: 'add', ...P })
  c.ell([0.04, 0.5, 0.12], [0.11, 0.42, 0.12], { ...P, k: 0.08 })
  c.ell([0, 1.24, 0], [0.17, 0.26, 0.13], P)
  c.sym((g) => c.sphere([g * 0.07, 1.33, 0.08], 0.075, { ...P, k: 0.05 }))
  c.capsule([0, 1.5, 0], [0, 1.6, 0.02], 0.055, P)
  c.sphere([0, 1.72, 0.03], 0.1, { pat: PAT.skin, k: 0.04 })
  c.ell([0, 1.76, -0.05], [0.095, 0.08, 0.09], { pat: PAT.hair, k: 0.03 })
  // поднятая правая рука с венком, левая — с пальмовой ветвью вниз
  c.capsule([-0.15, 1.45, 0], [-0.3, 1.86, 0.06], 0.045, { pat: PAT.skin, k: 0.04 })
  c.torus([-0.33, 1.98, 0.08], 0.09, 0.022, { rot: [80, 0, 0], k: 0.02 })
  c.capsule([0.15, 1.44, 0], [0.24, 1.08, 0.08], 0.042, { pat: PAT.skin, k: 0.04 })
  c.capsule([0.25, 1.06, 0.1], [0.3, 0.55, 0.16], 0.022, { k: 0.02 })
  // крылья
  c.sym((g) => {
    c.ell([g * 0.3, 1.62, -0.2], [0.22, 0.5, 0.06], { rot: [-24, g * 18, g * -26], pat: PAT.fur, k: 0.06 })
    c.ell([g * 0.42, 1.95, -0.3], [0.13, 0.3, 0.05], { rot: [-30, g * 20, g * -34], pat: PAT.fur, k: 0.05 })
  })
  return { clay: c, lo: [-0.75, -0.02, -0.55], hi: [0.75, 2.42, 0.35], step: 0.04 }
}

/** Гипсовая кобра: кольца на постаменте, шея поднята, капюшон раздут. Смотрит в +Z. */
function cobraClay(): { clay: Clay; lo: [number, number, number]; hi: [number, number, number]; step: number } {
  const c = new Clay(PLASTER)
  c.k = 0.04
  const P = { pat: PAT.skin }
  c.torus([0, 0.1, 0], 0.3, 0.085, { op: 'add', ...P })
  c.torus([0.02, 0.24, 0.02], 0.22, 0.075, P)
  c.capsule([0.1, 0.28, 0.16], [0.02, 0.62, 0.12], 0.07, P)
  c.capsule([0.02, 0.62, 0.12], [0, 0.95, 0.16], 0.06, P)
  // капюшон
  c.ell([0, 0.92, 0.12], [0.2, 0.24, 0.05], { ...P, k: 0.05 })
  c.ell([0, 1.12, 0.22], [0.07, 0.05, 0.1], { ...P, k: 0.03 })
  c.capsule([0.3, 0.06, 0.05], [0.42, 0.04, 0.3], 0.04, { ...P, k: 0.03 })
  return { clay: c, lo: [-0.45, -0.02, -0.42], hi: [0.52, 1.25, 0.42], step: 0.028 }
}

// ───────────── A. окраина ─────────────

function placeA(k: Kit): void {
  // поле в проталинах — до горизонта; дорога из Чмаровки — грязная, с колеями и лужами
  k.plane(190, 240, k.texN(fieldTex(), 16, 20, { rough: 1 }), -195, 0, -80, { rx: -90, receive: true })
  const mudM = k.texN(roadTex(), 1, 1, { rough: 0.95 })
  const roadPts: P2[] = [
    [CHMAR[0] + 4, CHMAR[2] + 14],
    [-169, -40],
    [-166, -20],
    [-163, -6],
    [-162, 0.5],
    [-158, ROAD_Z - 0.2],
    [-150, ROAD_Z],
    [-128, ROAD_Z],
    [-108, ROAD_Z + 0.2],
  ]
  ribbon(k, roadPts, 5.6, mudM, 0.012, 5.5)
  // утоптанная полоса у заборов и мостки
  k.box(42, 0.004, 3.0, k.texN(marketTex(), 7, 1, { rough: 1 }), -134, 0, 0.9, { cast: false })
  k.box(30, 0.09, 0.9, k.texN(planks('#8a7254', { dir: 'v', n: 10, worn: 0.9, key: 'sg-walk' }), 14, 1, { rough: 1 }), -134, 0, 1.1)
  for (const [x, z, rx, rz] of [
    [-153.2, 5.4, 1.2, 0.5],
    [-142.5, 3.6, 1.6, 0.6],
    [-134.8, 5.6, 1.3, 0.5],
    [-161.4, 2.0, 0.9, 0.5],
    [-126, 4.2, 1.5, 0.55],
  ] as const)
    k.puddle(x, z, rx, rz, 0.02)
  // последние дома Старгорода: тёс и сруб, наличники, ставни; калитки, заборы
  woodHouse(k, { x0: -152.6, w: 6.4, wins: [0.7, 2.8, 4.85], key: 'sg-a1', casing: '#d6cbb0', shutter: '#5b6a58', lit: LIT })
  woodHouse(k, { x0: -142.6, w: 8.2, clap: true, color: '#8a7a62', wins: [0.6, 2.4, 4.9, 6.7], key: 'sg-a2', casing: '#e2d8c2', mezz: true, lit: LIT })
  woodHouse(k, { x0: -128.8, w: 7.0, wins: [0.6, 2.9, 5.3], key: 'sg-a3', casing: '#cfc3a6', shutter: '#6a5a46', lit: LIT })
  const fm = k.mat('#6d5a40', { rough: 1 })
  fence(k, -146.0, -142.6, -0.1, 2.1, fm)
  fence(k, -134.2, -128.8, -0.1, 2.0, fm)
  fence(k, -121.8, -112, -0.1, 2.0, fm)
  fence(k, -157.5, -152.6, -0.1, 1.8, fm, { jitter: 0.2 })
  // ворота с калиткой между вторым и третьим домом
  {
    const g = k.group(-134.4, 0, -0.08)
    const post = k.mat('#4d3d2a', { rough: 1 })
    const leaf = k.texN(planks('#7f6544', { dir: 'v', n: 8, worn: 0.8, key: 'sg-gate' }), 1, 1, { rough: 1 })
    for (const px of [0, 1.1, 4.2]) k.box(0.22, 2.7, 0.22, post, px, 0, 0, { parent: g })
    k.box(4.6, 0.15, 0.26, post, 2.1, 2.62, 0, { parent: g })
    k.box(3.0, 2.15, 0.06, leaf, 2.65, 0.1, 0, { parent: g })
    k.box(0.9, 1.95, 0.06, leaf, 0.55, 0.1, 0, { parent: g })
    for (const s of [-1, 1]) k.box(4.9, 0.06, 0.42, k.mat('#3e3a34', { rough: 0.8 }), 2.1, 2.78, s * 0.17, { parent: g, rx: -s * 26 })
    k.bake(g)
  }
  // колодец-журавль
  {
    const g = k.group(-131.0, 0, 2.0)
    const log = k.mat('#5a4834', { rough: 1 })
    for (let i = 0; i < 5; i++) {
      k.box(1.3, 0.16, 0.16, log, 0, i * 0.16, -0.57, { parent: g })
      k.box(1.3, 0.16, 0.16, log, 0, i * 0.16, 0.57, { parent: g })
      k.box(0.16, 0.16, 1.3, log, -0.57, i * 0.16 + 0.08, 0, { parent: g })
      k.box(0.16, 0.16, 1.3, log, 0.57, i * 0.16 + 0.08, 0, { parent: g })
    }
    k.box(1.0, 0.02, 1.0, k.mat('#141210', { rough: 1 }), 0, 0.78, 0, { parent: g, cast: false })
    k.cyl(0.11, 0.14, 3.6, log, 1.5, 0, -0.2, { parent: g, rz: 4 })
    // журавель: шест на оси столба, тяжёлый комель с камнем внизу, тонкий конец — над срубом
    const beam = k.group(1.62, 3.3, -0.2, { parent: g, rz: 24 })
    k.cyl(0.04, 0.08, 6.4, log, 0, -2.6, 0, { parent: beam })
    k.box(0.36, 0.36, 0.36, k.mat('#6a6560', { rough: 1 }), 0, -2.4, 0, { parent: beam })
    rod(k, [1.62 - Math.sin(24 * D2R) * 3.75, 3.3 + Math.cos(24 * D2R) * 3.75, -0.2], [0.05, 1.4, 0.0], 0.012, log, g, 5)
    k.cyl(0.13, 0.11, 0.26, k.mat('#4a4642', { rough: 0.6, metal: 0.4 }), 0.05, 1.15, 0, { parent: g })
    k.bake(g)
  }
  // верстовой столб у въезда
  {
    const g = k.group(-156.6, 0, 1.25)
    k.cyl(0.11, 0.13, 2.9, k.mat('#ffffff', { map: verstTex(), rough: 0.9 }), 0, 0, 0, { parent: g, seg: 12 })
    k.box(0.32, 0.06, 0.32, k.mat('#2a2622', { rough: 0.9 }), 0, 2.9, 0, { parent: g })
    k.cyl(0.0, 0.22, 0.22, k.mat('#2a2622', { rough: 0.9 }), 0, 2.96, 0, { parent: g, seg: 4, ry: 45 })
    board(
      k,
      signTex('sg-verst-plate', 1.8, 0.7, [{ text: 'СТАРГОРОДЪ', size: 0.22, color: INK, serif: true, ls: 0.12 }, { text: 'до Чмаровки 4 в.', size: 0.13, color: INK, serif: true, italic: true, weight: 500 }], { bg: '#e8e2d0', worn: 0.7 }),
      0.62,
      0.24,
      0,
      2.35,
      0.14,
      { parent: g, frame: '#1c1915' },
    )
  }
  // телеграфная линия вдоль дороги
  const poles = [-161, -148.5, -136, -123.5, -111].map((x) => telePole(k, x, 1.55, 7.6))
  for (let i = 0; i < poles.length - 1; i++) for (let j = 0; j < 4; j++) sagWire(k, poles[i].tops[j], poles[i + 1].tops[j], 0.5)
  for (let j = 0; j < 4; j++) {
    const a = poles[0].tops[j]
    sagWire(k, [a[0] - 9, a[1] - 0.6, a[2] - 10], a, 0.6)
  }
  // столбы вдоль дороги в поле — к Чмаровке
  for (const [x, z] of [
    [-163.5, -8],
    [-166.2, -24],
    [-168.5, -42],
  ] as const)
    telePole(k, x, z, 7.2, { along: 'z' })
  // берёзы и голые вётлы; кусты у заборов
  for (const [x, z, h, s, c] of [
    [-150.5, -1.8, 10.5, 61, '#d6d0c2'],
    [-138, -2.6, 11, 63, '#d6d0c2'],
    [-124.5, -2.2, 9, 67, '#3a2f28'],
    [-163, -3, 8.5, 69, '#3a2f28'],
    [-170, -18, 9.5, 71, '#d6d0c2'],
    [-158, -20, 7.5, 73, '#3a2f28'],
  ] as const)
    tree(k, x, z, h, c, s)
  // остатки снега в тени заборов
  const sg = k.group()
  for (const [x, z, sx, sz] of [
    [-148.2, 0.25, 1.8, 0.45],
    [-131.8, 0.3, 1.4, 0.4],
    [-119, 0.3, 2.2, 0.5],
    [-155.6, 0.4, 1.6, 0.5],
    [-145, 0.4, 0.8, 0.3],
  ] as const)
    snowHeap(k, x, z, sx, sz, 0.22, sg)
  k.bake(sg)
  chmarovka(k)
}

/** Чмаровка на бугре: избы, церковка с шатром, ветлы, дым из труб. */
function chmarovka(k: Kit): void {
  const [cx, , cz] = CHMAR
  const g = k.group(cx, 0, cz)
  // бугор
  k.ball(1, k.texN(fieldTex(), 3, 2, { rough: 1 }), 0, -2, 0, { parent: g, scale: [46, 6.5, 26], seg: 18, cast: false })
  const log = k.mat('#4a3c30', { rough: 1 })
  const thatch = k.mat('#6e6250', { rough: 1 })
  for (let i = 0; i < 11; i++) {
    const x = -24 + i * 4.6 + (k.rnd() - 0.5) * 1.6
    const z = -4 + (i % 3) * 4 + (k.rnd() - 0.5) * 2
    const y = 4.4 - Math.abs(x) * 0.06 - Math.abs(z) * 0.08
    k.box(3.2, 2.0, 3.6, log, x, y - 0.5, z, { parent: g })
    for (const s of [-1, 1]) k.box(3.6, 0.12, 2.3, thatch, x, y + 2.1, z + s * 0.85, { parent: g, rx: s * 38 })
    k.box(0.5, 0.5, 0.05, k.mat('#1a1612', { rough: 1 }), x, y + 0.3, z + 1.83, { parent: g, cast: false })
  }
  // церковка
  const white = k.mat('#ddd6c6', { rough: 1 })
  k.box(5, 5, 6, white, 10, 3.2, -6, { parent: g })
  k.box(2.6, 7, 2.6, white, 10, 3.2, -1.6, { parent: g })
  k.cyl(0.05, 1.7, 3.2, k.mat('#3e4a44', { rough: 0.8 }), 10, 10.2, -1.6, { parent: g, seg: 8 })
  k.cyl(1.3, 1.3, 1.6, white, 10, 8.2, -6, { parent: g, seg: 12 })
  k.ball(1.4, k.mat('#3e4a44', { rough: 0.7, metal: 0.2 }), 10, 10.2, -6, { parent: g, scale: [1, 1.2, 1], seg: 12 })
  k.box(0.12, 1.6, 0.12, k.mat(OCHRE, { rough: 0.4, metal: 0.6 }), 10, 11.6, -6, { parent: g })
  k.bake(g)
  for (const [x, z, h] of [
    [-20, -8, 9],
    [-6, -9, 10],
    [16, -10, 9],
    [24, 2, 8],
  ] as const)
    tree(k, cx + x, cz + z, h, '#33291f', 80 + x)
}

// ───────────── B. привозной рынок ─────────────

function placeB(k: Kit): void {
  // земля города (под площадями и мостовыми), площадь рынка и мостовая перед ней
  k.plane(200, 110, k.texN(marketTex(), 22, 12, { rough: 1 }), 0, 0, -15, { rx: -90, receive: true })
  k.plane(66, 34, k.texN(marketTex(), 7, 4, { rough: 1 }), -60, 0.006, -10, { rx: -90, receive: true })
  k.plane(80, 14, k.texN(cobbleTex(), 40, 7, { rough: 0.85 }), -60, 0.004, 9, { rx: -90, receive: true })
  for (const [x, z, rx, rz] of [
    [-66, 3.6, 1.8, 0.6],
    [-47, 5.2, 1.4, 0.5],
    [-78, -3.4, 1.3, 0.6],
    [-57, -5.0, 1.0, 0.45],
  ] as const)
    k.puddle(x, z, rx, rz, 0.018)
  arcade(k)
  for (const [i, x] of STALL_X.entries()) stall(k, x, STALL_Z, i)
  rowGoods(k)
  // телеги с привозным: картошка, капуста, бидоны молока; лошади с торбами
  const horseA: BeastLook = { kind: 'horse', coat: '#7a5a3a', mane: '#2a1e14' }
  const horseB: BeastLook = { kind: 'horse', coat: '#c8b89a', mane: '#6a5a44' }
  cart(k, -82.5, -3.2, { load: 'sacks', ry: -14 })
  cart(k, -79.0, -9.5, { load: 'cabbage', ry: 10 })
  cart(k, -42.0, -12.5, { load: 'cans', ry: 180 + 12 })
  for (const [look, x, z, ry] of [
    [horseA, -86.2, -4.1, -14],
    [horseB, -82.7, -8.8, 10],
  ] as const) {
    const h = beast(k, look, x, z)
    h.root.rotation.y = ry * D2R
    h.head.rotation.z = -0.5
  }
  // ларёк «Пиво — воды»
  {
    const g = k.group(-37.5, 0, -4.5)
    const wood = k.mat('#6a5846', { rough: 0.9 })
    k.cyl(1.25, 1.25, 2.4, wood, 0, 0, 0, { parent: g, seg: 8 })
    k.cyl(0.2, 1.6, 0.9, k.mat('#4b4d48', { rough: 0.7, metal: 0.3 }), 0, 2.4, 0, { parent: g, seg: 8 })
    k.box(1.4, 0.7, 0.05, k.mat('#1a1814', { rough: 1 }), 0, 1.2, 1.17, { parent: g })
    k.box(1.6, 0.08, 0.4, wood, 0, 1.12, 1.3, { parent: g })
    board(k, signTex('sg-pivo', 2.2, 0.6, [{ text: 'ПИВО — ВОДЫ', size: 0.32, color: PAPER, ls: 0.14 }], { bg: '#7a261a', worn: 0.5 }), 1.6, 0.42, 0, 2.15, 1.27, { parent: g, frame: '#2a1c14' })
    k.bake(g)
  }
  // столб с объявлениями у мостовой
  const p = telePole(k, -44.5, 1.7, 7.6)
  const pp = telePole(k, -76.5, 1.7, 7.6)
  for (let j = 0; j < 4; j++) sagWire(k, pp.tops[j], p.tops[j], 0.6)
  postNotices(k, -44.5, 1.7, 'b')
  // голые тополя за рядами
  for (const [x, z, h, s] of [
    [-90, -22, 12, 91],
    [-30, -24, 13, 93],
    [-63, -28, 14, 95],
  ] as const)
    tree(k, x, z, h, '#33291f', s)
  // пролётка у края площади (без лошади — выпряжена)
  const g = k.group(-33.5, 0, -11)
  const dark = k.mat('#1e1b18', { rough: 0.6 })
  k.box(1.5, 0.5, 0.9, dark, 0, 0.75, 0, { parent: g })
  for (const [wx, r] of [
    [-0.7, 0.4],
    [0.7, 0.55],
  ] as const)
    for (const s of [-1, 1]) {
      const w = new THREE.Mesh(new THREE.TorusGeometry(r, 0.03, 6, 16), dark)
      w.position.set(wx, r, s * 0.55)
      g.add(w)
    }
  k.bake(g)
}

/** Торговые ряды: одноэтажная галерея на столбах-пилонах с арками, за арками — лавки с вывесками. */
function arcade(k: Kit): void {
  const { x0, x1 } = ARCADE
  const w = x1 - x0
  const H = 5.4
  const g = k.group(x0, 0, ARCADE_Z)
  const yellow = k.tex(plaster('#d8c290', { worn: 0.8, key: 'sg-arc' }), [4, 4], { rough: 0.95 })
  const white = k.mat('#ebe4d2', { rough: 0.9 })
  const n = 14
  const bw = w / n
  // фасад с арками: контур с арочными проёмами
  const holes: [number, number][][] = []
  for (let i = 0; i < n; i++) {
    const cx = (i + 0.5) * bw
    const hw = bw * 0.36
    const pts: [number, number][] = [
      [cx - hw, 0.0],
      [cx + hw, 0.0],
    ]
    for (let j = 0; j <= 10; j++) {
      const a = (j / 10) * Math.PI
      pts.push([cx + Math.cos(a) * hw, 3.2 + Math.sin(a) * hw])
    }
    holes.push(pts)
  }
  k.extrude(
    [
      [0, 0],
      [w, 0],
      [w, H],
      [0, H],
    ],
    0.5,
    yellow,
    0,
    0,
    0,
    { parent: g, holes },
  )
  // глубина галереи: пол, потолок, задняя стена лавок
  k.box(w, 0.1, 3.4, k.mat('#8a8274', { rough: 1 }), w / 2, 0, -1.9, { parent: g })
  k.box(w, 0.2, 3.4, k.mat('#c8b892', { rough: 1 }), w / 2, 4.6, -1.9, { parent: g })
  k.box(w, 4.6, 0.3, yellow, w / 2, 0, -3.6, { parent: g })
  // лавки в глубине: двери, окна, вывески
  const signs = ['МАНУФАКТУРА', 'БАКАЛЕЯ', 'СКОБЯНЫЕ ТОВАРЫ', 'ГАЛАНТЕРЕЯ', 'ОБУВЬ', 'ХЛЕБ', 'МЯСО', 'КОЛОНИАЛЬНЫЕ ТОВАРЫ', 'ПОСУДА', 'ТАБАК', 'КЕРОСИН', 'КАНЦТОВАРЫ', 'МОЛОКО', 'ЧАЙ — САХАР']
  const door = k.mat('#3a2c20', { rough: 0.9 })
  for (let i = 0; i < n; i++) {
    const cx = (i + 0.5) * bw
    k.box(1.0, 2.3, 0.06, door, cx - 0.55, 0, -3.42, { parent: g })
    k.box(1.0, 1.4, 0.04, glassMat(k), cx + 0.62, 0.9, -3.43, { parent: g })
    board(k, signTex(`sg-arc-${i}`, 2.4, 0.42, [{ text: signs[i], size: 0.22, color: PAPER, ls: 0.12 }], { bg: i % 3 ? '#2a2420' : '#5e2a1c', worn: 0.55 }), 2.0, 0.36, cx, 2.95, -3.38, { parent: g })
  }
  // пилоны белые, карниз, аттик
  for (let i = 0; i <= n; i++) k.box(0.62, 4.0, 0.12, white, i * bw, 0, 0.06, { parent: g })
  k.box(w + 0.4, 0.3, 0.6, white, w / 2, H - 0.3, 0.1, { parent: g })
  k.box(w + 0.2, 0.18, 0.3, white, w / 2, 4.15, 0.08, { parent: g })
  const tin = k.texN(roofTin('#56584f'), 16, 2, { rough: 0.7, metal: 0.25 })
  k.box(w + 1, 0.12, 6.4, tin, w / 2, H + 0.6, -2.6, { parent: g, rx: 12 })
  k.box(w, H + 0.5, 0.4, k.mat('#8a7a5c', { rough: 1 }), w / 2, 0, -6.2, { parent: g })
  k.bake(g)
  // за рядами — каланча и колокольня (дальний план)
  const bel = k.group(-58, 0, -48)
  k.box(5, 14, 5, k.mat('#ddd6c6', { rough: 1 }), 0, 0, 0, { parent: bel })
  k.box(4, 5, 4, k.mat('#ddd6c6', { rough: 1 }), 0, 14, 0, { parent: bel })
  for (const s of [-1, 1]) k.box(1.6, 2.8, 0.1, k.mat('#24201c', { rough: 1 }), 0, 15, s * 2.02, { parent: bel })
  k.cyl(0.2, 2.7, 6.5, k.mat('#3e4a44', { rough: 0.8 }), 0, 19, 0, { parent: bel, seg: 8 })
  k.box(0.14, 2.2, 0.14, k.mat(OCHRE, { rough: 0.4, metal: 0.6 }), 0, 25.5, 0, { parent: bel })
  k.box(1.0, 0.12, 0.12, k.mat(OCHRE, { rough: 0.4, metal: 0.6 }), 0, 26.8, 0, { parent: bel })
  k.bake(bel)
  // крыши города за рядами
  farRoofs(k, -100, -20, -34, -70)
}

/** Ряд дальних крыш: коробки с двускатными крышами (только для фона). */
function farRoofs(k: Kit, xa: number, xb: number, za: number, zb: number): void {
  const g = k.group()
  const cols = ['#9a8e7c', '#8a8070', '#a59782', '#857a6a', '#968a76']
  const roofs = ['#4a443e', '#55473c', '#46494a', '#5a4e44']
  for (let x = xa; x < xb; ) {
    const w = 5 + k.rnd() * 6
    const z = za - k.rnd() * (za - zb)
    const h = 4 + k.rnd() * 5
    k.box(w, h, 6, k.mat(cols[Math.floor(k.rnd() * cols.length)], { rough: 1 }), x + w / 2, 0, z, { parent: g })
    for (const s of [-1, 1]) k.box(w + 0.6, 0.15, 3.6, k.mat(roofs[Math.floor(k.rnd() * roofs.length)], { rough: 1 }), x + w / 2, h + 0.85, z + s * 1.4, { parent: g, rx: s * 30 })
    x += w + 0.5 + k.rnd() * 3
  }
  k.bake(g)
}

/** Мануфактурная палатка: прилавок, полки со штуками ткани, полосатый навес, вывеска. */
function stall(k: Kit, x: number, z: number, i: number): void {
  const g = k.group(x, 0, z)
  const wood = k.mat('#6b5640', { rough: 0.95 })
  const dark = k.mat('#4a3a2a', { rough: 1 })
  const W = 3.4
  // каркас
  for (const [px, pz] of [
    [-W / 2, 0.55],
    [W / 2, 0.55],
    [-W / 2, -1.2],
    [W / 2, -1.2],
  ] as const)
    k.box(0.1, 2.6, 0.1, wood, px, 0, pz, { parent: g })
  // прилавок с отрезами
  k.box(W, 0.95, 0.7, wood, 0, 0, 0.3, { parent: g })
  k.box(W + 0.1, 0.06, 0.8, dark, 0, 0.95, 0.3, { parent: g })
  // задняя стенка и полки
  k.box(W, 2.4, 0.05, k.texN(planks('#7a6448', { dir: 'v', n: 10, worn: 0.8, key: 'sg-stall' }), 2, 1, { rough: 1 }), 0, 0, -1.22, { parent: g })
  for (const y of [0.9, 1.45, 2.0]) k.box(W - 0.1, 0.04, 0.42, wood, 0, y, -1.0, { parent: g })
  // штуки ткани на полках (рулонами торцом к покупателю)
  const mats = [0, 1, 2, 3].map((n) => k.tex(boltTex(n), [0.4, 0.4], { rough: 0.9 }))
  const plain = ['#a8331f', '#3e4a6a', '#d8d0bc', '#5a5e4a', '#8a6a4a', '#e6dccb'].map((c) => k.mat(c, { rough: 0.9 }))
  for (const [si, y] of [0.94, 1.49, 2.04].entries())
    for (let j = 0; j < 7; j++) {
      const m = (j + si + i) % 3 === 0 ? mats[(j + i) % 4] : plain[(j * 2 + si + i) % plain.length]
      k.cyl(0.13, 0.13, 0.38, m, -W / 2 + 0.3 + j * 0.46, y + 0.13, -1.0, { parent: g, rx: 90, seg: 12 })
    }
  // отрез, развёрнутый по прилавку, и аршин
  k.box(1.2, 0.012, 0.6, i % 2 ? mats[3] : plain[0], -0.4, 1.01, 0.32, { parent: g, ry: 8 })
  k.box(0.71, 0.02, 0.03, k.mat('#c8b080', { rough: 0.6 }), 0.7, 1.02, 0.15, { parent: g, ry: -20 })
  k.bake(g)
  // навес — парусина в полоску, скатом к покупателям
  const aw = k.texN(awningTex(), 3, 1, { rough: 1, side: THREE.DoubleSide })
  k.box(W + 0.5, 0.03, 2.4, aw, x, 2.55, z - 0.15, { rx: 14 })
  const val = new THREE.Mesh(new THREE.PlaneGeometry(W + 0.5, 0.28, 12, 1), aw)
  const vp = val.geometry.attributes.position
  for (let j = 0; j < vp.count; j++) if (vp.getY(j) < 0) vp.setY(j, vp.getY(j) - 0.06 * Math.abs(Math.sin(vp.getX(j) * 6)))
  val.position.set(x, 2.15, z + 1.04)
  k.root.add(val)
  board(k, signTex(`sg-stall-${i}`, 3.0, 0.5, [{ text: i === 1 ? 'МАНУФАКТУРА' : i === 0 ? 'СИТЕЦ · БЯЗЬ · САТИН' : 'КРАСНЫЙ ТОВАР', size: 0.27, color: PAPER, ls: 0.14 }], { bg: INK, border: OCHRE, worn: 0.4 }), 2.4, 0.38, x, 3.1, z - 1.1, { frame: '#2a1c14' })
}

/** Товар «на развале»: рогожи на земле, на них — старьё. Возвращает ничего: всё печётся в одну сетку. */
function rowGoods(k: Kit): void {
  const g = k.group()
  const sack = k.mat('#8f7f62', { rough: 1 })
  const iron = k.mat('#3a3632', { rough: 0.6, metal: 0.5 })
  const rust = k.mat('#6a4a32', { rough: 0.8, metal: 0.3 })
  const brass = k.mat('#b8954a', { rough: 0.35, metal: 0.8 })
  const leather = k.mat('#2e241c', { rough: 0.6 })
  const cloth = ['#5a4a3e', '#3e4048', '#6a5a46', '#7a2a20'].map((c) => k.mat(c, { rough: 1 }))
  const paper = k.mat('#d8cfb8', { rough: 1 })
  const mat = (x: number) => k.box(1.5, 0.012, 0.95, sack, x, 0, ROW_Z + 0.85, { parent: g, cast: false })
  // 0 — старьёвщик: замки, ключи, подковы, утюг, самоварный кран
  {
    const x = ROW_X[0]
    mat(x)
    for (let i = 0; i < 6; i++) k.box(0.07, 0.09, 0.03, iron, x - 0.5 + i * 0.16, 0.012, ROW_Z + 0.62, { parent: g })
    for (let i = 0; i < 3; i++) {
      const hs = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.012, 5, 10, Math.PI * 1.5), rust)
      hs.rotation.x = -Math.PI / 2
      hs.position.set(x - 0.3 + i * 0.22, 0.02, ROW_Z + 0.95)
      g.add(hs)
    }
    k.box(0.18, 0.1, 0.09, iron, x + 0.42, 0.012, ROW_Z + 0.9, { parent: g })
    k.cyl(0.02, 0.02, 0.18, brass, x + 0.1, 0.03, ROW_Z + 1.12, { parent: g, rz: 90 })
    k.cyl(0.11, 0.13, 0.08, iron, x - 0.45, 0.012, ROW_Z + 1.12, { parent: g })
  }
  // 1 — торговка тряпьём: пальтишко, валенки, шаль
  {
    const x = ROW_X[1]
    mat(x)
    k.box(0.7, 0.05, 0.5, cloth[0], x - 0.25, 0.012, ROW_Z + 0.8, { parent: g, ry: 12 })
    k.box(0.5, 0.04, 0.42, cloth[3], x + 0.38, 0.012, ROW_Z + 0.9, { parent: g, ry: -8 })
    for (const dx of [-0.05, 0.12]) {
      k.cyl(0.06, 0.07, 0.4, k.mat('#4d4842', { rough: 1 }), x + dx, 0.012, ROW_Z + 1.15, { parent: g })
      k.box(0.12, 0.08, 0.22, k.mat('#4d4842', { rough: 1 }), x + dx, 0.012, ROW_Z + 1.26, { parent: g })
    }
  }
  // 2 — «бывший»: книги стопками, картина в раме, граммофонная труба
  {
    const x = ROW_X[2]
    mat(x)
    for (let s = 0; s < 3; s++)
      for (let i = 0; i < 4 - s; i++) k.box(0.22, 0.05, 0.3, cloth[(i + s) % 3], x - 0.45 + s * 0.3, 0.012 + i * 0.05, ROW_Z + 0.85, { parent: g, ry: (i % 2) * 7 })
    k.box(0.5, 0.62, 0.04, k.mat('#6a4a2a', { rough: 0.6 }), x + 0.4, 0.012, ROW_Z + 0.5, { parent: g, rx: -14 })
    k.plane(0.4, 0.52, k.mat('#9a8a6a', { rough: 0.9 }), x + 0.4, 0.33, ROW_Z + 0.48 + 0.07, { parent: g, rx: -14 })
    k.lathe([[0.012, 0], [0.02, 0.12], [0.06, 0.26], [0.16, 0.34]], k.mat('#b8954a', { rough: 0.35, metal: 0.8, side: THREE.DoubleSide }), x + 0.2, 0.06, ROW_Z + 1.12, { parent: g, rx: -70 })
  }
  // 3 — посуда: самовар, примус, кастрюли, кофейная мельница
  {
    const x = ROW_X[3]
    mat(x)
    k.lathe([[0.001, 0], [0.09, 0], [0.06, 0.05], [0.14, 0.16], [0.15, 0.3], [0.1, 0.4], [0.05, 0.42], [0.06, 0.5], [0.001, 0.5]], brass, x - 0.35, 0.012, ROW_Z + 0.75, { parent: g })
    k.cyl(0.08, 0.08, 0.14, iron, x + 0.1, 0.012, ROW_Z + 0.85, { parent: g, seg: 12 })
    for (let i = 0; i < 3; i++) k.cyl(0.04, 0.012, 0.14, iron, x + 0.1 + Math.cos(i * 2.1) * 0.07, 0.15, ROW_Z + 0.85 + Math.sin(i * 2.1) * 0.07, { parent: g, seg: 5 })
    k.cyl(0.13, 0.12, 0.16, k.mat('#8a8a86', { rough: 0.4, metal: 0.5 }), x + 0.45, 0.012, ROW_Z + 1.05, { parent: g, seg: 14 })
    k.box(0.1, 0.12, 0.1, k.mat('#5a3a24', { rough: 0.7 }), x - 0.1, 0.012, ROW_Z + 1.2, { parent: g })
  }
  // 4 — сапожник: стоптанные сапоги в ряд
  {
    const x = ROW_X[4]
    mat(x)
    for (let i = 0; i < 5; i++) {
      k.cyl(0.055, 0.06, 0.34, leather, x - 0.55 + i * 0.27, 0.012, ROW_Z + 0.75, { parent: g, rx: i % 2 ? 6 : -4 })
      k.box(0.11, 0.08, 0.25, leather, x - 0.55 + i * 0.27, 0.012, ROW_Z + 0.85, { parent: g })
    }
    k.box(0.5, 0.06, 0.25, paper, x + 0.1, 0.012, ROW_Z + 1.18, { parent: g, ry: 20 })
  }
  // в конце ряда — мешки с семечками и махоркой (хозяин отошёл)
  {
    const x6 = ROW_X[5]
    mat(x6)
    for (let i = 0; i < 3; i++) {
      k.cyl(0.14, 0.16, 0.3, sack, x6 - 0.4 + i * 0.4, 0.012, ROW_Z + 0.85, { parent: g, seg: 10 })
      k.cyl(0.12, 0.12, 0.012, k.mat(i === 1 ? '#5a4a30' : '#2a2620', { rough: 1 }), x6 - 0.4 + i * 0.4, 0.31, ROW_Z + 0.85, { parent: g, seg: 10 })
    }
  }
  k.bake(g)
}

/** Мокрые объявления на столбе — «Обучаю игре на гитаре по цифровой системе» и прочие. */
function postNotices(k: Kit, x: number, z: number, key: string): void {
  const sets: [string[], number, number][] = [
    [['ОБУЧАЮ', 'игре на гитаре', 'по цифровой', 'системе'], 1.55, -6],
    [['ДАЮ УРОКИ', 'обществоведения', 'для готовящихся', 'в народную', 'консерваторию'], 2.12, 5],
  ]
  for (const [i, [lines, y, rz]] of sets.entries()) {
    const m = k.mat('#ffffff', { map: noticeTex(`${key}-${i}`, lines), rough: 1, side: THREE.DoubleSide })
    wrapSheet(k, m, 0.118, 0.26, 0.36, x, y, z, { rz, ry: i ? 30 : -20 })
  }
}

// ───────────── C. улицы ─────────────

function placeC(k: Kit): GubFigures {
  // мостовая: главная улица и устья боковых
  const cob = k.texN(cobbleTex(), 66, 7, { rough: 0.85 })
  k.plane(132, 14, cob, 20, 0.003, CURB_Z + 7, { rx: -90, receive: true })
  for (const s of [SIDE1, SIDE2, SIDE3]) k.plane(s.x1 - s.x0 + 0.02, 48, k.texN(cobbleTex(), (s.x1 - s.x0) / 2, 24, { rough: 0.85 }), (s.x0 + s.x1) / 2, 0.004, CURB_Z - 24, { rx: -90, receive: true })
  // тротуары из плит с бордюром — по кварталам
  const slab = (x0: number, x1: number) => {
    k.box(x1 - x0, WALK_H, CURB_Z, k.texN(slabTex(), (x1 - x0) / 2, CURB_Z / 2, { rough: 0.95 }), (x0 + x1) / 2, 0, CURB_Z / 2)
    k.box(x1 - x0, WALK_H + 0.02, 0.18, k.mat('#8a8478', { rough: 1 }), (x0 + x1) / 2, 0, CURB_Z - 0.09)
  }
  slab(-46, SIDE1.x0)
  slab(SIDE1.x1, SIDE2.x0)
  slab(SIDE2.x1, SIDE3.x0)
  slab(SIDE3.x1, 86)
  // лужа «у магазина Старгико и тянувшаяся вплоть до здания губплана»
  k.puddle(1.6, CURB_Z + 1.1, 12.5, 0.95, 0.016)
  for (const [x, z, rx, rz] of [
    [20, 6.2, 1.6, 0.6],
    [44, 4.6, 2.2, 0.6],
    [63, 7.4, 1.5, 0.5],
    [-34, 5.0, 1.8, 0.6],
  ] as const)
    k.puddle(x, z, rx, rz, 0.016)
  const fig = gubplan(k)
  // садик с решёткой слева от губплана
  {
    const g = k.group()
    const iron = k.mat('#1e1c1a', { rough: 0.5, metal: 0.5 })
    for (let x = -45.5; x < -26.4; x += 0.16) k.box(0.022, 1.5, 0.022, iron, x, WALK_H, 0.15, { parent: g })
    for (const y of [WALK_H + 0.2, WALK_H + 1.35]) k.box(19.2, 0.04, 0.04, iron, -36.0, y, 0.15, { parent: g })
    for (const x of [-45.6, -36, -26.6]) k.box(0.4, 1.8, 0.4, k.mat('#a49d8c', { rough: 1 }), x, WALK_H, 0.15, { parent: g })
    k.bake(g)
    for (const [x, z, h, s] of [
      [-42, -4, 10, 101],
      [-36, -7, 12, 103],
      [-30, -3.5, 9.5, 105],
    ] as const)
      tree(k, x, z, h, '#33291f', s)
  }
  // Старгико — угловой кирпичный дом с магазином
  stoneHouse(k, { x0: SIDE1.x1, w: 12, floors: 2, color: '#b8a080', brick: true, wins: [0.9, 3.2, 5.5, 7.8, 10.1], winW: 1.1, door: { x: 5.4, w: 1.3, h: 2.5, color: '#3a2c20' }, key: 'sg-stargiko', lit: LIT, plinth: 0.35 })
  shopWindows(k, SIDE1.x1, [0.9, 3.2, 7.8, 10.1], 1.1)
  board(k, signTex('sg-stargiko', 6.4, 1.0, [{ text: 'СТАРГИКО', size: 0.56, color: PAPER, ls: 0.38 }], { bg: '#5e2a1c', border: OCHRE, worn: 0.45 }), 5.2, 0.8, SIDE1.x1 + 6, 3.35, 0.14, { frame: '#2a1c14' })
  // столовая «Уголок вкуса»
  stoneHouse(k, { x0: 18.4, w: 11.6, floors: 2, color: '#d2c4a4', wins: [0.8, 2.9, 7.6, 9.7], wins2: [0.8, 2.9, 5.25, 7.6, 9.7], door: { x: 5.05, w: 1.5, h: 2.45, color: '#4a3424' }, key: 'sg-ugolok', sandrik: true, lit: LIT, plinth: 0.4 })
  board(
    k,
    signTex('sg-ugolok', 6.6, 1.2, [{ text: 'СТОЛОВАЯ', size: 0.26, color: OCHRE, ls: 0.4 }, { text: '«УГОЛОК ВКУСА»', size: 0.48, color: PAPER, serif: true, ls: 0.04 }], { bg: INK, border: OCHRE, worn: 0.4 }),
    5.6,
    1.0,
    24.2,
    3.95,
    0.14,
    { frame: '#2a1c14' },
  )
  board(k, menuTex(), 0.55, 0.76, 22.6, 1.25, 0.16, { frame: '#3a2a1c' })
  curtains(k, 18.4, [0.8, 2.9, 7.6, 9.7], 0.4)
  // дом с длинным балконом: каменный низ, деревянный верх
  balconyHouse(k)
  // деревянный дом с мезонином за углом Ленских событий
  woodHouse(k, { x0: SIDE3.x1 + 0.4, w: 11.2, clap: true, color: '#9a8a70', wins: [0.6, 2.4, 6.5, 8.6], key: 'sg-mezz', casing: '#e2d8c2', mezz: true, lit: LIT })
  // пивная «Стенька Разин»
  stoneHouse(k, { x0: 70.2, w: 10.6, floors: 1, fh: 3.6, color: '#b9ac94', wins: [0.8, 3.0, 7.2, 9.0], door: { x: 5.0, w: 1.4, h: 2.5 }, key: 'sg-razin', lit: LIT, plinth: 0.3, rise: 1.6 })
  board(k, razinTex(), 4.4, 1.1, 75.6, 3.55, 0.14, { frame: '#1a120c' })
  // боковые улицы: дома в глубину, трамвай на Красноармейской
  sideStreets(k)
  tramLine(k)
  // таблички улиц на углах
  plate(k, plateTex('sov1', 'СОВЕТСКАЯ УЛ.', 0.9, 0.3), 0.9, 0.3, PLATE1[0], PLATE1[1], PLATE1[2])
  plate(k, plateTex('krasn', 'КРАСНОАРМЕЙСКАЯ', 1.1, 0.38, '(бывш. Б. Пушкинская)'), 1.1, 0.38, SIDE1.x1 + 0.35, 3.05, 0.5, { ry: -60 })
  plate(k, plateTex('koop', 'КООПЕРАТИВНАЯ УЛ.', 1.0, 0.3), 1.0, 0.3, SIDE2.x0 - 0.33, 3.05, 0.45, { ry: 60 })
  plate(k, plateTex('sov2', 'СОВЕТСКАЯ УЛ.', 0.9, 0.3), 0.9, 0.3, PLATE2[0], PLATE2[1], PLATE2[2])
  plate(k, plateTex('lensk', 'УЛ. ЛЕНСКИХ СОБЫТИЙ', 1.2, 0.38, '(бывш. Денисовская)'), 1.2, 0.38, PLATE3[0], PLATE3[1], PLATE3[2], { ry: 60 })
  plate(k, plateTex('erof', 'ЕРОФЕЕВСКИЙ ПЕР.', 1.0, 0.3), 1.0, 0.3, SIDE3.x1 + 1.1, 2.75, 0.13)
  // телеграфные столбы и объявления
  const xs = [-38, -14, 8.6, 21.0, 34.6, 47.0, 60.5, 73.0, 86]
  const poles = xs.map((x) => telePole(k, x, CURB_Z - 0.32, 8.2))
  for (let i = 0; i < poles.length - 1; i++) for (let j = 0; j < 4; j++) sagWire(k, poles[i].tops[j], poles[i + 1].tops[j], 0.55)
  postNotices(k, 21.0, CURB_Z - 0.32, 'c1')
  postNotices(k, 47.0, CURB_Z - 0.32, 'c2')
  // каланча — «с каланчи исчезли бомбы, по ней не ходил больше пожарный»
  kalancha(k, 16, -40)
  farRoofs(k, -48, 90, -30, -62)
  // небо-задник с силуэтом дальнего города
  const sky = new THREE.MeshBasicMaterial({ map: skylineTex(), transparent: true, opacity: 0.5, fog: false, depthWrite: false })
  k.plane(260, 65, sky, 20, 18, -150)
  // деревья вдоль Ленских событий и за домами
  for (const [x, z, h, s] of [
    [SIDE3.x0 - 1.5, -12, 11, 111],
    [SIDE3.x1 + 1.6, -20, 12, 113],
    [64, -10, 10, 115],
    [29, -14, 11.5, 117],
    [-6, -16, 12, 119],
    [84, -6, 10, 121],
  ] as const)
    tree(k, x, z, h, '#33291f', s)
  return fig
}

/** Губплан: бывшая губернская земская управа — портик, фронтон, «гипсовые тигры, победы и кобры». */
function gubplan(k: Kit): GubFigures {
  const { x0, w, h1, h2, plinth } = GUB
  const H = plinth + h1 + h2
  const g = k.group(x0, 0, 0)
  const skin = k.tex(plaster('#c9c6b0', { worn: 0.75, key: 'sg-gub' }), [4, 4], { rough: 0.95 })
  const white = k.mat('#e9e4d6', { rough: 0.85 })
  const RW = 9.2
  const RX = w / 2 - RW / 2
  // проёмы: окна первого этажа с замко́вым камнем, высокие — второго (в ризалите — между колоннами), парадная дверь
  const COLS = [0.6, 3.27, 5.93, 8.6]
  const winX1 = [1.2, 3.6, 6.0, w - 7.1, w - 4.7, w - 2.3]
  const winX2 = [1.2, 3.6, 6.0, RX + 1.43, RX + 4.1, RX + 6.77, w - 7.1, w - 4.7, w - 2.3]
  const inRis = (x: number) => x >= RX - 0.01 && x <= RX + RW
  const holes: [number, number, number, number][] = []
  for (const x of winX1) holes.push([x, plinth + 0.9, 1.1, 2.2])
  for (const x of winX2) holes.push([x, plinth + h1 + 0.8, 1.0, 2.6])
  holes.push([w / 2 - 0.9, plinth - 0.1, 1.8, 3.4])
  wall(k, w, H, skin, 0, 0, 0, holes, { parent: g, thick: 0.6 })
  const side = k.texN(plaster('#c9c6b0', { worn: 0.8, key: 'sg-gub-s' }), 3.5, 2.5, { rough: 1 })
  k.box(0.6, H, 13.4, side, 0.3, 0, -0.62 - 6.7, { parent: g })
  k.box(0.6, H, 13.4, side, w - 0.3, 0, -0.62 - 6.7, { parent: g })
  k.box(w - 1.2, H, 0.5, side, w / 2, 0, -14, { parent: g })
  k.box(w - 1.4, H - 0.4, 0.05, k.mat('#1f1a16', { rough: 1 }), w / 2, 0.2, -1.6, { parent: g })
  // руст цоколя, пояса, карниз, аттик
  k.box(w + 0.1, plinth, 0.12, k.mat('#8a8274', { rough: 1 }), w / 2, 0, 0.06, { parent: g })
  k.box(w + 0.1, 0.32, 0.22, white, w / 2, plinth + h1 - 0.16, 0.11, { parent: g })
  k.box(w + 0.6, 0.38, 0.75, white, w / 2, H - 0.38, 0.2, { parent: g })
  k.box(w + 0.4, 0.2, 0.45, white, w / 2, H - 0.58, 0.12, { parent: g })
  // модульоны под карнизом
  for (let x = 0.4; x < w; x += 0.62) k.box(0.12, 0.18, 0.4, white, x, H - 0.74, 0.18, { parent: g })
  // аттик-парапет с балясинами
  const PAR = 1.0
  k.box(w, 0.14, 0.5, white, w / 2, H, 0.0, { parent: g })
  k.box(w, 0.16, 0.5, white, w / 2, H + PAR - 0.16, 0.0, { parent: g })
  for (let x = 0.3; x < w - 0.2; x += 0.3) {
    if (x > RX - 0.2 && x < RX + RW + 0.2) continue
    k.lathe([[0.06, 0], [0.08, 0.1], [0.05, 0.3], [0.09, 0.55], [0.06, 0.72], [0.07, 0.72]], white, x, H + 0.14, 0, { parent: g })
  }
  for (const x of [0.3, RX - 0.2, RX + RW + 0.2, w - 0.3]) k.box(0.5, PAR + 0.3, 0.55, white, x, H, 0.0, { parent: g })
  // ризалит: колонны второго этажа, антаблемент, фронтон
  const rg = k.group(RX, 0, 0, { parent: g })
  const RZ = 0.35
  const holesR = holes.filter(([hx]) => inRis(hx)).map(([hx, hy, hw, hh]) => [hx - RX, hy, hw, hh] as [number, number, number, number])
  wall(k, RW, H, skin, 0, 0, RZ, holesR, { parent: rg, thick: RZ })
  for (const cx of COLS) {
    k.box(0.9, 0.3, 0.9, white, cx, plinth + h1, 0.75, { parent: rg })
    k.cyl(0.3, 0.34, h2 - 0.9, white, cx, plinth + h1 + 0.3, 0.75, { parent: rg, seg: 16 })
    // ионическая капитель: волюты
    k.box(0.86, 0.18, 0.5, white, cx, plinth + h1 + h2 - 0.6, 0.75, { parent: rg })
    for (const s of [-1, 1]) k.cyl(0.11, 0.11, 0.52, white, cx + s * 0.38, plinth + h1 + h2 - 0.52, 0.75 + 0.26, { parent: rg, rx: 90, seg: 10 })
  }
  k.box(RW + 0.4, 0.62, 1.15, white, RW / 2, H - 0.62, 0.55, { parent: rg })
  k.plane(RW * 0.82, 0.42, k.mat('#ffffff', { map: friezeTex(), rough: 0.9 }), RW / 2, H - 0.31, 1.135, { parent: rg })
  const PH = 2.3
  k.extrude(
    [
      [-0.35, 0],
      [RW + 0.35, 0],
      [RW / 2, PH],
    ],
    0.9,
    white,
    0,
    H,
    1.1,
    { parent: rg },
  )
  k.extrude(
    [
      [0.5, 0.25],
      [RW - 0.5, 0.25],
      [RW / 2, PH - 0.45],
    ],
    0.05,
    skin,
    0,
    H,
    1.15,
    { parent: rg },
  )
  // парадное крыльцо и дверь
  const st = k.mat('#9b9384', { rough: 1 })
  for (let i = 0; i < 3; i++) k.box(4.4 - i * 0.4, 0.2, 2.0 - i * 0.45, st, RW / 2, i * 0.2 + WALK_H, 1.35 - i * 0.22, { parent: rg })
  const dm = k.mat('#3e2c1e', { rough: 0.8 })
  for (const s of [-1, 1]) k.box(0.86, 3.25, 0.08, dm, RW / 2 + s * 0.45, plinth - 0.1, -0.2, { parent: rg })
  k.box(2.2, 0.22, 0.2, white, RW / 2, plinth + 3.3, 0.45, { parent: rg })
  // окна: рамы, наличники, арки первого этажа
  const frame = k.mat('#e9e2d0', { rough: 0.8 })
  for (const hh of holes) {
    const [wx, wy, ww, wh] = hh
    if (wx === w / 2 - 0.9) continue
    // в ризалите проём глубже: рама и наличник — на его стене
    const dz = inRis(wx) ? RZ : 0
    windowUnit(k, ww, wh, wx, wy, -0.16 + dz, { parent: g, frame, glass: glassMat(k), cols: 2, rows: 3 })
    k.box(ww + 0.3, 0.12, 0.16, white, wx + ww / 2, wy + wh, 0.08 + dz, { parent: g })
    if (wy > plinth + h1) {
      k.box(ww + 0.5, 0.12, 0.22, white, wx + ww / 2, wy + wh + 0.36, 0.11 + dz, { parent: g })
      for (const s of [-1, 1]) k.box(0.1, 0.32, 0.16, white, wx + ww / 2 + s * (ww / 2 + 0.16), wy + wh + 0.06, 0.08 + dz, { parent: g })
    } else k.box(0.26, 0.4, 0.14, white, wx + ww / 2, wy + wh - 0.04, 0.07 + dz, { parent: g })
    k.litPane(ww - 0.06, wh - 0.06, wx + ww / 2, wy + wh / 2, -0.25, LIT, { parent: g })
  }
  // вывеска у двери
  board(k, signTex('sg-gub-board', 3.6, 1.2, [{ text: 'СТАРГОРОДСКАЯ', size: 0.2, color: PAPER, ls: 0.1 }, { text: 'ГУБЕРНСКАЯ ПЛАНОВАЯ', size: 0.2, color: PAPER, ls: 0.1 }, { text: 'КОМИССИЯ', size: 0.26, color: OCHRE, ls: 0.2 }], { bg: '#2a2420', border: OCHRE, worn: 0.4 }), 1.3, 0.62, RW / 2 + 1.75, 2.15, RZ + 0.07, { parent: rg, frame: '#1a140e' })
  // крыша (передний скат — краем вниз, к фасаду)
  const tin = k.texN(roofTin('#4f5450'), 8, 2, { rough: 0.7, metal: 0.25 })
  k.box(w + 0.6, 0.14, 7.6, tin, w / 2, H + 1.2, -3.6, { parent: g, rx: 17 })
  k.box(w + 0.6, 0.14, 7.6, tin, w / 2, H + 1.2, -10.4, { parent: g, rx: -17 })
  for (const cx of [3, w - 3]) k.box(0.7, 2.2, 0.7, k.mat('#7a4a36', { rough: 1 }), cx, H + 0.8, -5, { parent: g })
  k.bake(g)
  // скульптуры: Победа на вершине фронтона, кобры на скатах фронтона, тигры — на парапете по сторонам ризалита,
  // ещё две Победы — на углах аттика
  const ax = x0 + RX + RW / 2
  const top = H + PH
  const vGeo = clayGeo('sg-victory', victoryClay)
  const tGeo = clayGeo('sg-tiger', tigerClay)
  const cGeo = clayGeo('sg-cobra', cobraClay)
  const ped = k.mat('#e2ddd0', { rough: 0.9 })
  const fig: GubFigures = { tigers: [], cobras: [] }
  k.box(0.9, 0.5, 0.8, ped, ax, top - 0.25, 0.72)
  clayMesh(k, vGeo, ax, top + 0.25, 0.72, { s: 0.95 })
  for (const s of [-1, 1]) {
    // кобра на скате: на четверти ширины фронтона
    const kx = RW / 2 - RW * 0.27
    const ky = (PH * (RW / 2 + 0.35 - kx)) / (RW / 2 + 0.35)
    k.box(0.7, 0.35, 0.7, ped, ax + s * kx, H + ky - 0.3, 0.65)
    fig.cobras.push(clayMesh(k, cGeo, ax + s * kx, H + ky + 0.05, 0.65, { ry: s * -20, s: 0.8 }))
    // тигр — на парапете рядом с ризалитом
    const tx = x0 + (s < 0 ? RX - 1.25 : RX + RW + 1.25)
    k.box(1.3, 0.25, 2.0, ped, tx, H + PAR, 0.1)
    fig.tigers.push(clayMesh(k, tGeo, tx, H + PAR + 0.25, 0.25, { ry: -s * 22, s: 0.95 }))
    // Победа на угловой тумбе аттика
    const vx = x0 + (s < 0 ? 0.3 : w - 0.3)
    clayMesh(k, vGeo, vx, H + PAR + 0.3, 0.05, { s: 0.8, ry: s * -12 })
  }
  // красный флаг на крыше
  const fg = k.group(ax, H + 1.9, -4.2)
  k.cyl(0.04, 0.05, 5.6, k.mat('#2a2420', { rough: 0.6 }), 0, 0, 0, { parent: fg })
  k.ball(0.09, k.mat(OCHRE, { rough: 0.35, metal: 0.6 }), 0, 5.65, 0, { parent: fg })
  const cloth = new THREE.PlaneGeometry(1.9, 1.15, 14, 5)
  cloth.translate(0.95, -0.575, 0)
  const base = Float32Array.from(cloth.attributes.position.array)
  const flag = new THREE.Mesh(cloth, k.mat('#b8261a', { rough: 0.85, side: THREE.DoubleSide }))
  flag.position.set(0.04, 5.55, 0)
  flag.castShadow = true
  fg.add(flag)
  const pos = cloth.attributes.position
  let frameN = 0
  k.anim((t) => {
    if (frameN++ % 2) return
    for (let i = 0; i < pos.count; i++) {
      const x = base[i * 3]
      const y = base[i * 3 + 1]
      pos.setXYZ(i, x, y - (x / 1.9) * 0.1, Math.sin(x * 3.2 - t * 3.0 + y) * 0.12 * (x / 1.9) + Math.sin(t * 1.2) * 0.03 * x)
    }
    pos.needsUpdate = true
    cloth.computeVertexNormals()
  })
  // сосульки и капель с карниза
  icicles(k, x0 + 0.2, x0 + w - 0.2, H - 0.4, 0.58, 40)
  return fig
}

/** Гипсовые тигры и кобры губплана — им в конце главы IX «ласково размахивать хвостами» и «радостно сокращаться». */
interface GubFigures {
  tigers: THREE.Mesh[]
  cobras: THREE.Mesh[]
}

/** Витрины магазина: большие стёкла с товаром за ними (вместо обычных окон первого этажа). */
function shopWindows(k: Kit, x0: number, xs: number[], w: number): void {
  const g = k.group(x0, 0, 0)
  const goods = ['#c9a24a', '#8a8a86', '#a8331f', '#d8cfb8', '#5a6a5a']
  for (const x of xs) {
    k.box(w, 0.06, 0.5, k.mat('#4a3a2a', { rough: 1 }), x + 0.55, 1.15, -0.36, { parent: g })
    for (let i = 0; i < 5; i++) k.box(0.16, 0.18 + (i % 3) * 0.1, 0.14, k.mat(goods[(i + Math.round(x)) % goods.length], { rough: 0.6 }), x + 0.15 + i * 0.2, 1.21, -0.4, { parent: g })
  }
  k.bake(g)
}

/** Занавески и герань в окнах первого этажа столовой. */
function curtains(k: Kit, x0: number, xs: number[], plinth: number): void {
  const g = k.group(x0, 0, 0)
  const lace = k.mat('#efe8d6', { rough: 1, side: THREE.DoubleSide })
  const pot = k.mat('#a5583a', { rough: 0.9 })
  const leaf = k.mat('#4f6b45', { rough: 0.9 })
  for (const x of xs) {
    k.plane(1.0, 0.75, lace, x + 0.525, plinth + 0.85 + 1.75 - 0.4, -0.2, { parent: g })
    k.cyl(0.07, 0.05, 0.12, pot, x + 0.3, plinth + 0.87, -0.24, { parent: g })
    k.ball(0.11, leaf, x + 0.3, plinth + 1.06, -0.24, { parent: g, scale: [1.2, 0.9, 1] })
    for (let j = 0; j < 4; j++) k.ball(0.022, k.mat(RED, { rough: 0.85 }), x + 0.25 + j * 0.035, plinth + 1.18, -0.2, { parent: g, seg: 6 })
  }
  k.bake(g)
}

/** Двухэтажный дом с длинным балконом: каменный низ с лавкой, деревянный верх, балкон во весь фасад. */
function balconyHouse(k: Kit, o: { x0?: number; w?: number; key?: string; shop?: string; stone?: string; wood?: string } = {}): void {
  const x0 = o.x0 ?? SIDE2.x1
  const w = o.w ?? SIDE3.x0 - SIDE2.x1
  const key = o.key ?? 'sg-bal'
  const g = k.group(x0, 0, 0)
  const P = 0.35
  const h1 = 3.4
  const h2 = 3.2
  const stone = k.tex(plaster(o.stone ?? '#bfb196', { worn: 0.8, key }), [4, 4], { rough: 0.95 })
  const clapT = planks(o.wood ?? '#8a7458', { dir: 'h', n: 16, worn: 0.8, key: key + '-wood' })
  const wood = k.tex(clapT, [2.2, 2.2], { rough: 1 })
  const winsL = [1.0, 3.6, 9.2, 12.0]
  const holes1: [number, number, number, number][] = winsL.map((x) => [x, P + 0.8, 1.15, 1.8])
  holes1.push([6.4, P - 0.25, 1.5, 2.55])
  wall(k, w, P + h1, stone, 0, 0, 0, holes1, { parent: g, thick: 0.5 })
  const winsU = [0.9, 3.1, 5.3, 7.5, 9.7, 11.9, 14.1].filter((x) => x + 1 < w - 0.3)
  wall(k, w, h2, wood, 0, P + h1, -0.15, winsU.map((x) => [x, 0.6, 0.95, 1.6] as [number, number, number, number]), { parent: g, thick: 0.3 })
  const side = k.texN(plaster(o.stone ?? '#bfb196', { worn: 0.8, key: key + '-s' }), 2.5, 2, { rough: 1 })
  k.box(0.5, P + h1 + h2, 8.5, side, 0.25, 0, -0.52 - 4.25, { parent: g })
  k.box(0.5, P + h1 + h2, 8.5, side, w - 0.25, 0, -0.52 - 4.25, { parent: g })
  k.box(w - 1, P + h1 + h2 - 0.2, 0.05, k.mat('#1f1a16', { rough: 1 }), w / 2, 0.1, -1.5, { parent: g })
  const trim = k.mat('#e2d8c2', { rough: 0.9 })
  const frame = k.mat('#e9e2d0', { rough: 0.8 })
  for (const [x, y, ww, hh] of holes1) {
    if (x === 6.4) continue
    windowUnit(k, ww, hh, x, y, -0.14, { parent: g, frame, glass: glassMat(k), cols: 2, rows: 3 })
    k.box(ww + 0.24, 0.1, 0.12, trim, x + ww / 2, y + hh, 0.06, { parent: g })
    k.litPane(ww - 0.06, hh - 0.06, x + ww / 2, y + hh / 2, -0.22, LIT, { parent: g })
  }
  for (const x of winsU) {
    windowUnit(k, 0.95, 1.6, x, P + h1 + 0.6, -0.15, { parent: g, frame, glass: glassMat(k), cols: 2, rows: 3 })
    k.box(1.15, 0.1, 0.1, trim, x + 0.475, P + h1 + 2.22, -0.1, { parent: g })
    k.litPane(0.9, 1.55, x + 0.475, P + h1 + 1.4, -0.4, LIT, { parent: g })
  }
  // дверь и вывеска лавки
  const dm = k.mat('#4a3426', { rough: 0.8 })
  k.box(0.72, 2.5, 0.07, dm, 6.78, P - 0.25, -0.16, { parent: g })
  k.box(0.72, 2.5, 0.07, dm, 7.52, P - 0.25, -0.16, { parent: g })
  board(k, signTex(key + '-shop', 4.0, 0.7, [{ text: o.shop ?? 'ЧАСОВЩИК · ГРАВЁР', size: 0.3, color: PAPER, ls: 0.12 }], { bg: '#2a2420', worn: 0.5 }), 3.0, 0.5, 7.15, 3.0, 0.08, { parent: g, frame: '#1a140e' })
  // балкон во весь фасад: плита на кронштейнах, точёные балясины, перила
  const by = P + h1
  k.box(w - 0.4, 0.14, 1.15, k.mat('#6a5846', { rough: 0.9 }), w / 2, by - 0.02, 0.45, { parent: g })
  for (let x = 0.6; x < w - 0.4; x += 1.6) {
    k.extrude(
      [
        [0, 0],
        [0.9, 0],
        [0, -0.6],
      ],
      0.1,
      k.mat('#5a4834', { rough: 0.9 }),
      x - 0.05,
      by,
      0.05,
      { parent: g, ry: -90 },
    )
  }
  const bal = k.mat('#d6cbb2', { rough: 0.9 })
  for (let x = 0.4; x < w - 0.3; x += 0.2) k.box(0.05, 0.85, 0.05, bal, x, by + 0.12, 0.98, { parent: g })
  k.box(w - 0.5, 0.07, 0.12, bal, w / 2, by + 0.95, 0.98, { parent: g })
  for (const x of [0.3, w - 0.3]) k.box(0.07, 0.95, 1.0, bal, x, by + 0.12, 0.5, { parent: g })
  // навес над балконом и крыша
  k.box(w + 0.6, 0.06, 1.6, k.texN(roofTin('#4a4c48'), 6, 1, { rough: 0.7, metal: 0.3 }), w / 2, P + h1 + h2 + 0.05, 0.4, { parent: g, rx: 8 })
  const tin = k.texN(roofTin('#4a4c48'), 6, 2, { rough: 0.7, metal: 0.25 })
  k.box(w + 0.6, 0.12, 5, tin, w / 2, P + h1 + h2 + 1.0, -2.2, { parent: g, rx: 22 })
  k.box(w + 0.6, 0.12, 5, tin, w / 2, P + h1 + h2 + 1.0, -6.6, { parent: g, rx: -22 })
  k.box(0.6, 1.6, 0.6, k.mat('#7a4a36', { rough: 1 }), w * 0.3, P + h1 + h2 + 1.3, -4.5, { parent: g })
  k.bake(g)
  icicles(k, x0 + 0.2, x0 + w - 0.2, P + h1 + h2 - 0.06, 1.2, 30)
}

/** Дома в глубину боковых улиц (простые объёмы с окнами — для перспективы). */
function sideStreets(k: Kit): void {
  const g = k.group()
  const cols = ['#b8aa8e', '#a89a7e', '#c4b69a', '#9a8e78', '#b0a184']
  const roofs = ['#4a443e', '#55473c', '#46494a']
  const glassD = k.mat('#2a3236', { rough: 0.3, metal: 0.3 })
  const frameM = k.mat('#ddd4c0', { rough: 0.9 })
  for (const s of [SIDE1, SIDE2, SIDE3]) {
    for (const side of [-1, 1]) {
      // стена дома, обращённая к улице, — в 0,2 м от края мостовой
      const face = side < 0 ? s.x0 - 0.2 : s.x1 + 0.2
      const d = 9
      const x = face + (side * d) / 2
      for (let z = -9.6; z > -46; z -= 9.6) {
        const w = 8.4 + k.rnd() * 0.8
        const h = 5.2 + k.rnd() * 3.5
        k.box(d, h, w, k.mat(cols[Math.floor(k.rnd() * cols.length)], { rough: 1 }), x, 0, z, { parent: g })
        // крыша — коньком вдоль улицы
        for (const sg of [-1, 1]) k.box(d / 2 + 0.7, 0.12, w + 0.4, k.mat(roofs[Math.floor(k.rnd() * roofs.length)], { rough: 1 }), x + (sg * d) / 4, h + 1.05, z, { parent: g, rz: -sg * 26 })
        // окна по стене, обращённой к улице
        const wx = face - side * 0.022
        for (let fy = 0; fy < Math.max(1, Math.floor(h / 3.1)); fy++)
          for (let i = 0; i < 3; i++) {
            const wz = z - w / 2 + 1.5 + (i * (w - 3.0)) / 2
            k.box(0.04, 1.32, 0.92, frameM, wx, 0.9 + fy * 3.1, wz, { parent: g })
            k.box(0.05, 1.18, 0.78, glassD, wx, 0.97 + fy * 3.1, wz, { parent: g })
          }
      }
    }
  }
  k.bake(g)
}

/** Трамвайная линия по Красноармейской: рельсы, столбы с кронштейнами, контактный провод, фонари. */
function tramLine(k: Kit): void {
  const cx = (SIDE1.x0 + SIDE1.x1) / 2
  const g = k.group()
  const rail = k.mat('#7a7a76', { rough: 0.3, metal: 0.8 })
  for (const s of [-1, 1]) k.box(0.07, 0.03, 52, rail, cx + s * 0.762, 0.004, CURB_Z + 4 - 26, { parent: g })
  const iron = k.mat('#2a2826', { rough: 0.5, metal: 0.5 })
  const tops: V3[] = []
  for (let z = CURB_Z - 1.0; z > -44; z -= 11) {
    for (const side of [-1, 1]) {
      const px = side < 0 ? SIDE1.x0 + 0.35 : SIDE1.x1 - 0.35
      k.cyl(0.09, 0.12, 7.2, iron, px, 0, z, { parent: g, seg: 10 })
      k.cyl(0.13, 0.13, 0.6, iron, px, 0, z, { parent: g, seg: 10 })
      k.ball(0.1, iron, px, 7.25, z, { parent: g, seg: 8 })
    }
    // поперечная растяжка и подвес провода
    rod(k, [SIDE1.x0 + 0.35, 6.4, z], [SIDE1.x1 - 0.35, 6.4, z], 0.012, iron, g, 5)
    tops.push([cx, 6.05, z])
    // фонарь на кронштейне
    const lx = SIDE1.x1 - 0.35
    rod(k, [lx, 5.6, z], [lx - 0.9, 5.75, z], 0.03, iron, g, 6)
    k.cyl(0.05, 0.22, 0.16, iron, lx - 0.9, 5.45, z, { parent: g, seg: 10 })
  }
  k.bake(g)
  for (let i = 0; i < tops.length - 1; i++) sagWire(k, tops[i], tops[i + 1], 0.12, 0x1c1a18)
  // лампы фонарей горят вечером
  const bulbs = new THREE.Group()
  for (let z = CURB_Z - 1.0; z > -44; z -= 11) {
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), k.glow('#ffe2a0'))
    b.position.set(SIDE1.x1 - 1.25, 5.42, z)
    bulbs.add(b)
  }
  k.root.add(bulbs)
  k.timed.push((t) => (bulbs.visible = LIT.includes(t)))
  k.lamp(cx, 5.2, CURB_Z - 1.0, '#ffd890', 10, 14, LIT)
  k.lamp(cx, 5.2, CURB_Z - 12.0, '#ffd890', 8, 12, LIT)
}

/** Каланча: восьмерик на четверике, галерея, мачта — без бомб. */
function kalancha(k: Kit, x: number, z: number): void {
  const g = k.group(x, 0, z)
  const wm = k.mat('#c9bba0', { rough: 1 })
  const white = k.mat('#e6dfcc', { rough: 0.9 })
  k.box(8, 7, 8, wm, 0, 0, 0, { parent: g })
  k.cyl(2.3, 2.6, 16, wm, 0, 7, 0, { parent: g, seg: 8 })
  k.cyl(3.2, 3.2, 0.3, white, 0, 23, 0, { parent: g, seg: 8 })
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2
    k.box(0.08, 1.0, 0.08, white, Math.cos(a) * 3.1, 23.3, Math.sin(a) * 3.1, { parent: g })
  }
  k.cyl(3.15, 3.15, 0.08, white, 0, 24.3, 0, { parent: g, seg: 8 })
  k.cyl(1.9, 1.9, 2.4, wm, 0, 23.3, 0, { parent: g, seg: 8 })
  k.cyl(0.3, 2.3, 1.6, k.mat('#4b4d48', { rough: 0.7, metal: 0.3 }), 0, 25.7, 0, { parent: g, seg: 8 })
  k.cyl(0.07, 0.09, 6.5, k.mat('#2a2420', { rough: 0.7 }), 0, 27.2, 0, { parent: g, seg: 6 })
  k.box(2.4, 0.08, 0.08, k.mat('#2a2420', { rough: 0.7 }), 0, 32.5, 0, { parent: g })
  for (const s of [-1, 1]) k.box(1.1, 2.4, 0.1, k.mat('#24201c', { rough: 1 }), 0, 9 + 6 * (s + 1) / 2, 2.62, { parent: g })
  k.bake(g)
}

// ───────────── реквизит ─────────────

/** Астролябия: латунный диск с лимбом и делениями, ажурная паутина с указателями звёзд, алидада, кольцо. */
function astrolabeMesh(k: Kit, parent: THREE.Object3D): THREE.Group {
  const g = k.group(0, 0, 0, { parent })
  const brass = k.mat('#c9a24a', { rough: 0.28, metal: 0.85 })
  const dark = k.mat('#8a6a2a', { rough: 0.4, metal: 0.7 })
  const R = 0.095
  // диск лицом к +Z, кольцо вверху
  k.cyl(R, R, 0.01, dark, 0, -0.004, 0, { parent: g, rx: 90, seg: 28 })
  const limb = new THREE.Mesh(new THREE.TorusGeometry(R, 0.009, 6, 32), brass)
  limb.position.set(0, 0, 0.004)
  g.add(limb)
  const rete = new THREE.Mesh(new THREE.TorusGeometry(R * 0.62, 0.0035, 5, 24), brass)
  rete.position.set(0, 0.01, 0.008)
  g.add(rete)
  const ecl = new THREE.Mesh(new THREE.TorusGeometry(R * 0.4, 0.003, 5, 20), brass)
  ecl.position.set(0, -0.02, 0.009)
  g.add(ecl)
  for (let i = 0; i < 7; i++) {
    const a = i * 0.9 + 0.3
    const c = new THREE.Mesh(new THREE.ConeGeometry(0.006, 0.03, 4), brass)
    c.position.set(Math.cos(a) * R * 0.75, Math.sin(a) * R * 0.75, 0.009)
    c.rotation.z = a - Math.PI / 2
    g.add(c)
  }
  // алидада — линейка поперёк
  k.box(R * 2.05, 0.01, 0.004, brass, 0, -0.005, 0.012, { parent: g, rz: 28 })
  k.cyl(0.008, 0.008, 0.016, brass, 0, 0, 0.012, { parent: g, rx: 90, seg: 8 })
  // трон и кольцо
  k.box(0.04, 0.026, 0.012, brass, 0, R - 0.004, 0, { parent: g })
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.018, 0.0035, 5, 14), brass)
  ring.position.set(0, R + 0.036, 0)
  g.add(ring)
  g.traverse((o) => {
    if (o instanceof THREE.Mesh) o.castShadow = true
  })
  return g
}

/** Яблоко: «вынул из кармана нагретое яблоко». */
function appleMesh(k: Kit, parent: THREE.Object3D): THREE.Group {
  const g = k.group(0, 0, 0, { parent })
  k.ball(0.036, k.mat('#b5321e', { rough: 0.45 }), 0, 0, 0, { parent: g, scale: [1, 0.9, 1], seg: 12 })
  k.ball(0.02, k.mat('#c9a24a', { rough: 0.5 }), 0.012, 0.008, 0.024, { parent: g, seg: 8 })
  k.cyl(0.002, 0.003, 0.02, k.mat('#3a2a1a'), 0, 0.03, 0, { parent: g })
  return g
}

/**
 * Предмет висит из пальцев отвесно (астролябия на кольце), что бы ни делала рука: каждый кадр поворот
 * кисти гасится, и предмет обращён туда же, куда кукла (плюс yaw).
 */
function hangUpright(k: Kit, prop: THREE.Object3D, d: Doll, yaw = 0): void {
  const q = new THREE.Quaternion()
  const want = new THREE.Quaternion()
  const e = new THREE.Euler()
  k.anim(() => {
    if (!prop.visible || !prop.parent) return
    prop.parent.updateWorldMatrix(true, false)
    prop.parent.getWorldQuaternion(q)
    e.set(0, (d.v.turn + yaw) * D2R + (d.root.parent ? 0 : 0), 0)
    want.setFromEuler(e)
    prop.quaternion.copy(q.invert().multiply(want))
  })
}

// ───────────── куклы ─────────────

const STAND: Pose = { legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], sit: false, lean: 0, twist: 0, bow: 0, head: [0, 0, 0] }
/** Рука, выставленная вперёд с астролябией. */
const OFFER: [number, number, number, number] = [72, -4, 14, 0]
const CARRY: [number, number, number, number] = [10, 6, 22, 0]
const A_STATES = ['enter', 'apple', 'stop', 'show', 'walk']
const B_STATES = ['gate', 'row', 'sell']
const C_STATES = ['lunch', 'stroll', 'wonder', 'turn']

interface Rig {
  ostap: Doll
  astro: THREE.Group
  apple: THREE.Group
}

function people(k: Kit, views: Record<string, View3D>): void {
  // ── Остап: одна кукла на всю декорацию — переходит из места в место по флагам ──
  const ostap = doll(k, OSTAP, STOP[0], STOP[1], { ...STAND, turn: 90 })
  ostap.root.visible = false
  k.talker('ostap', ostap)
  const astroHold = inHand(k, ostap, 'R', 0, -0.045, 0.02)
  const astro = astrolabeMesh(k, astroHold)
  astro.position.set(0, -0.13, 0)
  hangUpright(k, astroHold, ostap, -10)
  const appleL = appleMesh(k, inHand(k, ostap, 'L', 0, -0.07, 0.03))
  appleL.visible = false
  trackView(k, views.ostap, () => (ostap.root.visible ? ostap : null))
  const rig: Rig = { ostap, astro: astroHold, apple: appleL }

  // ── беспризорный ──
  const besp = doll(k, BESPRIZORNY, A_IN - 2, ROAD_Z + 0.5, { ...STAND, turn: 90 })
  besp.root.visible = false
  k.talker('besp', besp)
  const appleB = appleMesh(k, inHand(k, besp, 'R', 0, -0.065, 0.03))
  appleB.visible = false
  trackView(k, views.besp, () => (besp.root.visible ? besp : null), { w: 1.15, h: 0.86, down: 0.08, yawMax: 40 })

  // ── рынок: продавцы на развале, хозяйки у палаток, приказчики, мужик у телег ──
  // (куклы тяжелы для телефона — по ~20 тыс. треугольников даже издали; толпа скромная, дальние — без теней)
  const noShadow = (d: Doll) => d.root.traverse((o) => (o.castShadow = false))
  const traders: [DollLook, number, Pose][] = [
    [TRADER_OLD, ROW_X[0], { ...STAND, turn: 8, bow: 6, armL: ARMS.front, armR: ARMS.front }],
    [TRADER_WOMAN, ROW_X[1], { ...STAND, turn: -6, armL: ARMS.crossed, armR: ARMS.crossedB }],
    [TRADER_BYVSHY, ROW_X[2], { ...STAND, turn: 12, head: [0, 8, 0], armL: ARMS.back, armR: ARMS.back }],
    [HOUSEWIVES[2], ROW_X[3], { ...STAND, turn: -14, armL: [30, 10, 60, 0], armR: ARMS.down }],
    [TRADER_BOOTS, ROW_X[4], { ...STAND, turn: 10, armL: ARMS.down, armR: [40, -8, 50, -10] }],
  ]
  const row: Doll[] = traders.map(([look, x, pose]) => doll(k, look, x, ROW_Z, pose))
  for (const d of [row[0], row[1], row[2]]) noShadow(d)
  // хозяйки толпятся у палаток
  const wives: Doll[] = []
  const WIVES = [...HOUSEWIVES, TOWNSWOMAN]
  for (const [i, sx] of STALL_X.entries())
    for (let j = 0; j < (i === 1 ? 2 : 2); j++) {
      const look = WIVES[(i * 2 + j) % WIVES.length]
      const x = sx - 0.6 + j * 1.1
      const z = STALL_Z + 1.6 + (j ? 0.35 : 0) + (k.rnd() - 0.5) * 0.2
      const d = doll(k, look, x, z, { ...STAND, turn: 180 + (j ? 12 : -12), bow: 4, armL: j === 0 ? [40, -10, 70, -20] : ARMS.down, armR: j === 1 ? ARMS.reach : ARMS.down })
      noShadow(d)
      wives.push(d)
    }
  for (const sx of [STALL_X[1], STALL_X[2]]) noShadow(doll(k, STALLMAN, sx + 0.3, STALL_Z - 0.4, { ...STAND, turn: 0, bow: 10, armL: [44, 4, 40, 0], armR: [50, -6, 30, 0] }))
  noShadow(doll(k, MUZHIK, -83.6, -1.4, { ...STAND, turn: 30, armL: ARMS.back, armR: [20, 0, 90, 0] }))
  k.anim((t) => {
    // толкотня у палаток: хозяйки переминаются, тянутся к прилавку
    wives.forEach((d, i) => {
      d.v.twist = Math.sin(t * 0.7 + i * 1.7) * 10
      d.v.headY = Math.sin(t * 0.5 + i) * 22
      d.v.bow = 4 + Math.max(0, Math.sin(t * 0.9 + i * 2.3)) * 9
    })
    row.forEach((d, i) => {
      d.v.headY = Math.sin(t * 0.33 + i * 1.3) * 28
    })
  })

  // ── агент Старгуброзыска ──
  const agent = doll(k, AGENT, -44, 1.5, { ...STAND, turn: -90 })
  agent.root.visible = false
  // ── слесарь ──
  const slesar = doll(k, SLESAR, -50.5, 1.6, { ...STAND, turn: -90 })
  slesar.root.visible = false
  const astroS = inHand(k, slesar, 'R', 0, -0.045, 0.02)
  const astroS2 = astrolabeMesh(k, astroS)
  astroS2.position.set(0, -0.13, 0)
  astroS.visible = false
  hangUpright(k, astroS, slesar, 20)

  // ── город: прохожие и битюг с телегой ──
  const walkers: [DollLook, number, number, number][] = [
    [TOWNSMAN, -20, 1.0, 0.9],
    [TOWNSWOMAN, 12, 1.5, 0.7],
    [TOWNSMAN, 44, 0.9, 1.0],
  ]
  for (const [look, x0, z, sp] of walkers) {
    const d = doll(k, look, x0, z, { ...STAND, turn: 90 })
    const a = x0 - 14
    const b = x0 + 14
    let dir = 1
    const loop = async () => {
      for (;;) {
        await d.walkTo(dir > 0 ? b : a, z, sp)
        await d.wait(1.5 + k.rnd() * 2)
        dir = -dir
      }
    }
    void loop()
  }
  {
    const g = k.group(-40, 0, 7.6)
    cart(k, 0, 0, { load: 'sacks', parent: g, ry: 180 })
    const h = beast(k, BITYUG, 4.1, 0, { parent: g })
    h.root.rotation.y = Math.PI
    h.walk = 1
    const driver = doll(k, MUZHIK, -1.4, 0.0, { ...STAND, turn: 90, armL: [40, 0, 40, 0], armR: [40, 0, 40, 0] }, { parent: g })
    void driver
    k.anim((_t, dt) => {
      g.position.x += dt * 1.5
      if (g.position.x > 92) g.position.x = -40
      // гл. IX: «Золотые битюги нарочито громко гремели копытами» — вид на битюга, чуть впереди него
      if (views.bityug) views.bityug.at = [g.position.x + 4.5, 1.3, 7.4]
    })
  }

  // ── состояния Остапа и прочих ──
  const cue = new Cue()
  let st = ''
  let bSt = ''
  let aSt = ''
  let sSt = ''
  const p = ostap.root.position

  const enterOstap = (s: string) => {
    const id = cue.next()
    ostap.sway = 0
    // астролябия — в руке до самой продажи (её отдаёт слесарю сценка «buy»)
    rig.astro.visible = A_STATES.includes(s) || B_STATES.includes(s)
    rig.apple.visible = s === 'apple'
    switch (s) {
      case 'enter':
        ostap.place(A_IN, ROAD_Z + 0.05, 90).set({ ...STAND, armR: CARRY, armL: [8, 8, 20, 0], head: [-10, -2, 0] })
        void ostap.walkTo(STOP[0], STOP[1], 1.05).then(() => {
          if (cue.live(id)) void ostap.pose({ turn: 40, head: [-30, 4, 0] }, 0.8)
        })
        break
      case 'apple':
        ostap.place(STOP[0], STOP[1]).set({ ...STAND, turn: -62, armR: CARRY, armL: [62, 6, 30, -10], head: [0, 10, 0] })
        break
      case 'stop':
        // «иронически посмотрел на мальчика»: голова набок, рука на бедре
        ostap.place(STOP[0], STOP[1]).set({ ...STAND, turn: -58, armR: CARRY, armL: [-8, 26, 96, 30], head: [0, 12, 10] })
        break
      case 'show':
        ostap.place(STOP[0], STOP[1]).set({ ...STAND, turn: -14, armR: [26, -6, 30, 0], armL: [-8, 26, 96, 30], head: [8, -4, 0] })
        break
      case 'walk':
        ostap.place(p.x, p.z).set({ ...STAND, armR: CARRY, head: [0, -6, 0] })
        if (Math.abs(p.x - STOP[0]) > 3 || Math.abs(p.z - STOP[1]) > 3) ostap.place(STOP[0], STOP[1])
        void ostap.walkTo(-128, ROAD_Z, 0.85)
        break
      case 'gate':
        ostap.place(-46.5, 1.6, -90).set({ ...STAND, armR: CARRY, head: [0, 0, 0] })
        void ostap.walkTo(OSTAP_ROW[0] + 0.4, 1.2, 0.9).then(() => {
          if (cue.live(id)) void ostap.walkTo(OSTAP_ROW[0], OSTAP_ROW[1], 0.6).then(() => cue.live(id) && void ostap.pose({ turn: 0 }, 0.6))
        })
        break
      case 'row':
        ostap.place(OSTAP_ROW[0], OSTAP_ROW[1], 0).set({ ...STAND, armR: OFFER, armL: [-8, 26, 96, 30], head: [0, -2, 0] })
        break
      case 'sell':
        ostap.place(OSTAP_ROW[0], OSTAP_ROW[1]).set({ ...STAND, turn: 52, armR: [64, -6, 18, 0], armL: [-8, 26, 96, 30], head: [0, 2, 0] })
        break
      case 'lunch':
        // выходит из столовой «Уголок вкуса», довольный
        ostap.place(UGOLOK_DOOR[0], UGOLOK_DOOR[1] - 0.1, 0).set({ ...STAND, armL: [-8, 26, 96, 30], armR: [-8, 26, 96, 30], head: [0, -8, 0] })
        void ostap.walkTo(UGOLOK_DOOR[0] + 0.2, 1.3, 0.5).then(() => cue.live(id) && void ostap.pose({ turn: 70, head: [-20, -6, 0] }, 0.7))
        break
      case 'stroll':
        ostap.place(-4, 1.25, 90).set({ ...STAND, armL: ARMS.back, armR: ARMS.back, head: [0, -4, 0] })
        void ostap.walkTo(SIDE2.x1 + 0.5, 1.25, 1.0)
        break
      case 'wonder':
        // «Немало подивившись»: стоит под второй табличкой «Советская», задрав голову, чешет затылок
        ostap.place(PLATE2[0] + 0.4, 1.45, 0).set({ ...STAND, turn: -18, armL: [150, 30, 130, 0], armR: [-8, 26, 96, 30], head: [-10, -26, 6] })
        break
      case 'turn':
        ostap.place(46.5, 1.3, 90).set({ ...STAND, armL: ARMS.back, armR: ARMS.back })
        void ostap.walkTo(SIDE3.x0 + 2.5, 1.7, 1.0).then(() => cue.live(id) && void ostap.walkTo(SIDE3.x0 + 2.8, -9, 1.0))
        break
    }
  }

  const enterBesp = (s: string) => {
    appleB.visible = s === 'beg' || s === 'off'
    switch (s) {
      case 'run':
        besp.place(A_IN - 2.4, ROAD_Z + 0.55, 90).set({ ...STAND, armR: [50, 4, 40, 0], armL: [20, 6, 30, 0] })
        void besp.walkTo(STOP[0] - 1.3, STOP[1] + 0.3, 1.25).then(() => void besp.pose({ turn: 70, armR: [70, -10, 20, 0], head: [0, -14, 0] }, 0.4))
        break
      case 'apple':
        besp.place(STOP[0] - 1.05, STOP[1] + 0.3).set({ ...STAND, turn: 70, armR: [64, -4, 26, 0], armL: [70, -14, 20, 0], head: [0, -18, 0] })
        break
      case 'beg':
        besp.place(STOP[0] - 1.05, STOP[1] + 0.3).set({ ...STAND, turn: 66, armR: [40, -2, 70, -20], armL: [74, -12, 16, 0], head: [6, -20, 0] })
        break
      case 'off':
        besp.place(STOP[0] - 1.05, STOP[1] + 0.3, -100).set({ ...STAND, armR: [36, -6, 80, -20], armL: [10, 6, 20, 0], head: [-10, 0, 0] })
        void besp.walkTo(A_IN - 6, ROAD_Z + 1.2, 0.9)
        break
    }
  }

  let agentLoop = 0
  const enterAgent = (s: string) => {
    const my = ++agentLoop
    switch (s) {
      case 'pass': {
        // два раза проходит мимо, косится на продавца астролябии
        agent.place(-43, 1.45, -90).set({ ...STAND, armL: ARMS.back, armR: ARMS.back, head: [0, 0, 0] })
        const go = async () => {
          for (let i = 0; i < 2 && my === agentLoop; i++) {
            await agent.walkTo(-72, 1.45, 0.75)
            if (my !== agentLoop) return
            await agent.pose({ turn: 90 }, 0.8)
            await agent.walkTo(OSTAP_ROW[0] + 1.6, 1.45, 0.75)
            if (my !== agentLoop) return
            if (i === 1) {
              await agent.pose({ turn: 200, head: [-18, 0, 0] }, 0.8)
              return
            }
            await agent.walkTo(-44, 1.45, 0.75)
            await agent.pose({ turn: -90 }, 0.8)
          }
        }
        void go()
        break
      }
      case 'gone':
        agent.place(OSTAP_ROW[0] + 1.6, 1.45, 90).set({ ...STAND, armL: ARMS.back, armR: ARMS.back, head: [0, 0, 0] })
        void agent.walkTo(-28, 2.4, 1.0)
        break
    }
  }

  const enterSlesar = (s: string) => {
    if (s !== 'buy') return
    slesar.place(OSTAP_ROW[0] + 3.4, 0.4, -90).set({ ...STAND, armL: ARMS.down, armR: ARMS.down })
    astroS.visible = false
    void slesar.walkTo(OSTAP_ROW[0] + 1.0, OSTAP_ROW[1] + 0.38, 0.8).then(async () => {
      await slesar.pose({ turn: -109, armR: [62, -8, 20, 0] }, 0.6)
      await slesar.wait(1.2)
      // астролябия переходит из рук в руки
      rig.astro.visible = false
      astroS.visible = true
      await slesar.pose({ armR: CARRY, head: [0, 10, 0] }, 0.8)
    })
  }

  k.flagHooks.push((f) => {
    const s = [...A_STATES, ...B_STATES, ...C_STATES].includes(f.ostap) ? f.ostap : ''
    ostap.root.visible = s !== ''
    if (s !== st) {
      st = s
      if (s) enterOstap(s)
    }
    const b = ['run', 'apple', 'beg', 'off'].includes(f.besp) ? f.besp : ''
    besp.root.visible = b !== ''
    if (b !== bSt) {
      bSt = b
      if (b) enterBesp(b)
    }
    const a = ['pass', 'gone'].includes(f.agent) ? f.agent : ''
    agent.root.visible = a !== ''
    if (a !== aSt) {
      aSt = a
      if (a) enterAgent(a)
    }
    const sl = f.slesar === 'buy' ? 'buy' : ''
    slesar.root.visible = sl !== ''
    if (sl !== sSt) {
      sSt = sl
      if (sl) enterSlesar(sl)
    }
    if (st === 'sell' && sSt === 'buy') {
      // после продажи астролябии у Остапа нет
    }
  })

  // живая игра поверх поз
  k.anim((t) => {
    if (!ostap.root.visible) return
    switch (st) {
      case 'walk':
        // «О баядерка, ти-ри-рим, ти-ри-ра!»: идёт вразвалку, головой в такт
        ostap.v.headZ = Math.sin(t * 4.2) * 8
        ostap.v.headY = Math.sin(t * 0.6) * 12
        break
      case 'row':
        // выставил астролябию, покачивает ею, вертит головой — кому?
        ostap.v.armR0 = OFFER[0] + Math.sin(t * 1.3) * 6
        ostap.v.headY = Math.sin(t * 0.45) * 34
        break
      case 'stroll':
        ostap.v.headY = Math.sin(t * 0.5) * 30
        ostap.v.headX = -4 + Math.sin(t * 0.37) * 6
        break
      case 'wonder':
        ostap.v.armL2 = 130 + Math.sin(t * 6) * 10
        break
    }
    if (bSt === 'beg') besp.v.armL0 = 74 + Math.sin(t * 3.4) * 8
  })
}

const BITYUG: BeastLook = { kind: 'horse', coat: '#a9824e', mane: '#3a2818' }

// ═══════════════════════════════════════════════════════════════════════════════════════════════
//  Глава IX «Где ваши локоны?»: бритый Ипполит Матвеевич бродит по родному городу; улица Маркса и Энгельса
//  (место D, x 86…134); угол Ленских событий и Ерофеевского; пивная, вечер, губплан под луной.
//  Всё главы IX строится после всего прежнего (случайные числа декорации главы V не сдвигаются) и показывается
//  только по её флагам.
// ═══════════════════════════════════════════════════════════════════════════════════════════════

const SIDE4 = { x0: 104, x1: 110 }
const D_END = 134
/** Ресторан «Феникс» и второй дом с длинным балконом — на углах улицы Маркса и Энгельса. */
const PHX = { x0: 88.2, w: 15.4 }
const BAL2 = { x0: 110.3, w: 16 }
/** Где Ипполит Матвеевич ждёт знакомого: у угла «Феникса», лицом к дому с балконом. */
const WAIT: P2 = [102.7, 1.45]
/** Где отец Федор со стулом останавливается перед ним и где рвут стул. */
const FYO_STOP: P2 = [105.0, 1.5]
const TUG_X = 103.9
/** Кто выходит из-за угла: по правой стороне переулка — и по тротуару мимо Ипполита Матвеевича. */
const ROUND: P2[] = [
  [109.3, -5],
  [109.3, 2.05],
  [86, 2.2],
]
const TOCHIL_AT: P2 = [117.6, 1.75]
const LUDIL_AT: P2 = [124.4, 1.35]
const GAZET_AT: P2 = [97.2, 1.9]
const POLICE_AT: P2 = [111.2, 3.25]
/** Угол Ленских событий и Ерофеевского переулка: Остапу чистят ботинки. */
const SHINE: P2 = [SIDE3.x1 + 0.95, 1.45]
const SHINER: P2 = [SIDE3.x1 + 1.6, 1.98]
const RAZIN_DOOR: P2 = [75.9, 0.75]
/** Победа на вершине фронтона губплана («вглядываясь в гипсовую победу»). */
const VICTORY: V3 = [GUB.x0 + GUB.w / 2, GUB.plinth + GUB.h1 + GUB.h2 + 2.3 + 1.35, 0.72]
const I9 = ['out', 'walk', 'stroll', 'lost', 'cross', 'lane', 'tram', 'wait', 'hiccup', 'grab', 'tug', 'go', 'sleeves', 'run', 'arm', 'pivnaya', 'home', 'look']
const O9 = ['shine', 'pay', 'arm', 'pivnaya', 'home', 'look']
const F9 = ['carry', 'grab', 'tug', 'go']

// ───────────── фактуры главы IX ─────────────

/** Вывеска ресторана «Феникс»: золотая птица в красном пламени. */
function phoenixTex(): THREE.CanvasTexture {
  return canvasTex('sg-phoenix', 768, 160, (ctx, w, h, rnd) => {
    ctx.fillStyle = INK
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = OCHRE
    ctx.lineWidth = 4
    ctx.strokeRect(6, 6, w - 12, h - 12)
    fitText(ctx, 'РЕСТОРАН', w * 0.5, h * 0.27, 28, w * 0.36, { color: OCHRE, weight: 600, ls: 0.45 })
    fitText(ctx, '«ФЕНИКС»', w * 0.5, h * 0.66, 62, w * 0.56, { font: SERIF, color: PAPER, weight: 700, ls: 0.1 })
    for (const s of [-1, 1]) {
      const cx = w / 2 + s * w * 0.39
      const cy = h * 0.62
      ctx.fillStyle = RED
      for (let i = 0; i < 5; i++) {
        const fx = cx + (i - 2) * 10
        ctx.beginPath()
        ctx.moveTo(fx - 7, cy + 34)
        ctx.quadraticCurveTo(fx - 10, cy + 6, fx + (rnd() - 0.5) * 6, cy - 6 - rnd() * 14)
        ctx.quadraticCurveTo(fx + 10, cy + 6, fx + 7, cy + 34)
        ctx.fill()
      }
      ctx.fillStyle = OCHRE
      ctx.beginPath()
      ctx.ellipse(cx, cy - 4, 9, 16, 0, 0, Math.PI * 2)
      ctx.fill()
      ctx.beginPath()
      ctx.arc(cx, cy - 26, 6.5, 0, Math.PI * 2)
      ctx.fill()
      for (const g of [-1, 1]) {
        ctx.beginPath()
        ctx.moveTo(cx + g * 6, cy - 10)
        ctx.quadraticCurveTo(cx + g * 30, cy - 40, cx + g * 44, cy - 52)
        ctx.quadraticCurveTo(cx + g * 30, cy - 18, cx + g * 8, cy + 2)
        ctx.fill()
      }
    }
    stains(ctx, w, h, rnd, 6, 0.3, 0.2)
  })
}

/** Газета в руке газетчика — «гайзета «Звестие»». */
function newsTex(): THREE.CanvasTexture {
  return canvasTex('sg-izvestia', 128, 176, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#e2dac4'
    ctx.fillRect(0, 0, w, h)
    fitText(ctx, 'ИЗВЕСТИЯ', w / 2, 17, 21, w * 0.9, { font: SERIF, color: INK, weight: 700 })
    ctx.fillStyle = INK
    ctx.fillRect(6, 30, w - 12, 1.5)
    ctx.fillRect(6, 33, w - 12, 0.8)
    const cw = (w - 12) / 3
    for (let c = 0; c < 3; c++)
      for (let y = 40; y < h - 6; y += 4.2) {
        ctx.fillStyle = `rgba(28,25,21,${0.22 + rnd() * 0.35})`
        ctx.fillRect(6 + c * cw + 2, y, cw - 5 - rnd() * 7, 1.6)
      }
  })
}

/** «Загнивший лед» в переулках: серый, ноздреватый, с вмёрзшей грязью. */
function iceTex(): THREE.CanvasTexture {
  return canvasTex('sg-ice', 128, 128, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#b2b6b0'
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 12, 0.3, 0.3)
    for (let i = 0; i < 240; i++) {
      ctx.fillStyle = rnd() < 0.7 ? `rgba(70,66,58,${0.15 + rnd() * 0.3})` : `rgba(240,244,240,${0.3 + rnd() * 0.4})`
      ctx.beginPath()
      ctx.ellipse(rnd() * w, rnd() * h, 1 + rnd() * 3, 1 + rnd() * 2, rnd() * 3, 0, Math.PI * 2)
      ctx.fill()
    }
  })
}

/** Ручей у бордюра: светлые струи (повторяется вдоль улицы и бежит). */
function streamTex(): THREE.CanvasTexture {
  return canvasTex('sg-stream', 256, 32, (ctx, w, h, rnd) => {
    ctx.fillStyle = 'rgba(118,134,138,0.5)'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 70; i++) {
      const x = rnd() * w
      const y = 3 + rnd() * (h - 6)
      const l = 10 + rnd() * 40
      ctx.strokeStyle = `rgba(244,250,252,${0.25 + rnd() * 0.45})`
      ctx.lineWidth = 0.8 + rnd() * 1.4
      for (const dx of [0, -w]) {
        ctx.beginPath()
        ctx.moveTo(x + dx, y)
        ctx.quadraticCurveTo(x + dx + l / 2, y + (rnd() - 0.5) * 3, x + dx + l, y + (rnd() - 0.5) * 2)
        ctx.stroke()
      }
    }
  })
}

// ───────────── D. улица Маркса и Энгельса ─────────────

function placeD(k: Kit): void {
  // мостовая дальше по улице и переулок Маркса и Энгельса вглубь; тротуары с бордюром
  k.plane(D_END - 86, 14, k.texN(cobbleTex(), (D_END - 86) / 2, 7, { rough: 0.85 }), (86 + D_END) / 2, 0.003, CURB_Z + 7, { rx: -90, receive: true })
  k.plane(SIDE4.x1 - SIDE4.x0 + 0.02, 48, k.texN(cobbleTex(), 3, 24, { rough: 0.85 }), (SIDE4.x0 + SIDE4.x1) / 2, 0.004, CURB_Z - 24, { rx: -90, receive: true })
  const slab = (x0: number, x1: number) => {
    k.box(x1 - x0, WALK_H, CURB_Z, k.texN(slabTex(), (x1 - x0) / 2, CURB_Z / 2, { rough: 0.95 }), (x0 + x1) / 2, 0, CURB_Z / 2)
    k.box(x1 - x0, WALK_H + 0.02, 0.18, k.mat('#8a8478', { rough: 1 }), (x0 + x1) / 2, 0, CURB_Z - 0.09)
  }
  slab(86, SIDE4.x0)
  slab(SIDE4.x1, D_END)
  for (const [x, z, rx, rz] of [
    [96, 6.8, 1.8, 0.6],
    [119, 5.2, 2.2, 0.7],
    [107, 9.5, 1.4, 0.5],
  ] as const)
    k.puddle(x, z, rx, rz, 0.016)
  // деревянный домик за пивной
  woodHouse(k, { x0: 81.2, w: 6.4, clap: true, color: '#8a7a62', wins: [0.7, 2.75, 4.8], key: 'sg-d1', casing: '#e2d8c2', lit: LIT })
  // ресторан «Феникс»: двухэтажный, руст по первому этажу, вывеска с птицей в пламени
  stoneHouse(k, { x0: PHX.x0, w: PHX.w, floors: 2, color: '#c8b89c', rust: true, wins: [0.9, 3.1, 5.3, 9.0, 11.2, 13.4], door: { x: 6.95, w: 1.5, h: 2.6, color: '#3a2a1e' }, key: 'sg-phoenix', sandrik: true, lit: LIT, plinth: 0.45 })
  board(k, phoenixTex(), 6.2, 1.3, PHX.x0 + PHX.w / 2, 4.05, 0.16, { frame: '#1a120c' })
  curtains(k, PHX.x0, [0.9, 3.1, 11.2, 13.4], 0.45)
  // дом с длинным балконом на углу улицы Маркса и Энгельса
  balconyHouse(k, { x0: BAL2.x0, w: BAL2.w, key: 'sg-bal2', shop: 'СТЕКЛО · ЗАМАЗКА · РАМЫ', stone: '#b8ad98', wood: '#7e6a52' })
  // табличка: улица Маркса и Энгельса — на углу дома с балконом
  plate(k, plateTex('marx', 'УЛ. МАРКСА И ЭНГЕЛЬСА', 1.3, 0.38, '(бывш. Дворянская)'), 1.3, 0.38, BAL2.x0 + 0.35, 3.05, 0.5, { ry: -60 })
  // за домом с балконом — забор и ворота, дальше улица уходит в дымку
  fence(k, BAL2.x0 + BAL2.w + 0.3, D_END + 6, -0.2, 2.2, k.mat('#6d5a40', { rough: 1 }))
  // дома в глубину переулка
  {
    const g = k.group()
    const cols = ['#b8aa8e', '#a89a7e', '#c4b69a', '#9a8e78']
    for (const side of [-1, 1]) {
      const face = side < 0 ? SIDE4.x0 - 0.2 : SIDE4.x1 + 0.2
      const x = face + (side * 9) / 2
      for (let z = -9.6; z > -46; z -= 9.6) {
        const w = 8.4 + k.rnd() * 0.8
        const h = 5.2 + k.rnd() * 3.5
        k.box(9, h, w, k.mat(cols[Math.floor(k.rnd() * cols.length)], { rough: 1 }), x, 0, z, { parent: g })
        for (const sg of [-1, 1]) k.box(9 / 2 + 0.7, 0.12, w + 0.4, k.mat('#4a443e', { rough: 1 }), x + (sg * 9) / 4, h + 1.05, z, { parent: g, rz: -sg * 26 })
      }
    }
    k.bake(g)
  }
  // столбы с проводами — дальше по улице
  const xs = [86, 98.5, 111, 123.5, 136]
  const poles = xs.map((x) => telePole(k, x, CURB_Z - 0.32, 8.2))
  for (let i = 0; i < poles.length - 1; i++) for (let j = 0; j < 4; j++) sagWire(k, poles[i].tops[j], poles[i + 1].tops[j], 0.55)
  farRoofs(k, 86, 140, -30, -60)
  for (const [x, z, h, s] of [
    [100, -14, 11, 131],
    [127, -9, 10, 133],
    [116, -22, 12, 135],
  ] as const)
    tree(k, x, z, h, '#33291f', s)
  icicles(k, PHX.x0 + 0.2, PHX.x0 + PHX.w - 0.2, 0.45 + 6.6 - 0.25, 0.42, 30)
}

// ───────────── реквизит главы IX ─────────────

/** Зимний шлем-«буденовка»: суконный купол со шпилем, отвороты, козырёк, суконная звезда. */
function budenovka(k: Kit, cloth: string): THREE.Group {
  const g = new THREE.Group()
  const m = k.mat(cloth, { rough: 0.95 })
  const dome = new THREE.Mesh(
    new THREE.LatheGeometry(
      [
        [0.122, 0],
        [0.124, 0.05],
        [0.118, 0.1],
        [0.1, 0.15],
        [0.066, 0.2],
        [0.032, 0.25],
        [0.013, 0.29],
        [0.001, 0.305],
      ].map(([r, y]) => new THREE.Vector2(r, y)),
      18,
    ),
    m,
  )
  dome.castShadow = true
  g.add(dome)
  const flap = new THREE.Mesh(new THREE.CylinderGeometry(0.129, 0.131, 0.07, 20), m)
  flap.position.y = 0.025
  flap.castShadow = true
  g.add(flap)
  const visor = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.115, 0.008, 16, 1, false, -Math.PI / 2, Math.PI), k.mat('#3a3a30', { rough: 0.7 }))
  visor.scale.z = 0.55
  visor.position.y = -0.005
  g.add(visor)
  const star = new THREE.Shape()
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 - Math.PI / 2
    const r = i % 2 ? 0.016 : 0.04
    if (i) star.lineTo(Math.cos(a) * r, -Math.sin(a) * r)
    else star.moveTo(Math.cos(a) * r, -Math.sin(a) * r)
  }
  const st = new THREE.Mesh(new THREE.ExtrudeGeometry(star, { depth: 0.004, bevelEnabled: false }), k.mat('#b8261a', { rough: 0.8 }))
  st.position.set(0, 0.095, 0.113)
  st.rotation.x = -0.32
  g.add(st)
  const btn = new THREE.Mesh(new THREE.SphereGeometry(0.012, 8, 6), m)
  btn.position.y = 0.3
  g.add(btn)
  return g
}

/** Винтовка на ремне — за правым плечом. */
function rifle(k: Kit): THREE.Group {
  const g = new THREE.Group()
  const wood = k.mat('#5a4430', { rough: 0.7 })
  const iron = k.mat('#2a2826', { rough: 0.45, metal: 0.6 })
  const stock = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.75, 0.07), wood)
  stock.position.y = 0.375
  g.add(stock)
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.6, 6), iron)
  barrel.position.set(0, 1.0, 0.012)
  g.add(barrel)
  const bay = new THREE.Mesh(new THREE.CylinderGeometry(0.001, 0.006, 0.4, 4), iron)
  bay.position.set(0, 1.5, 0.03)
  g.add(bay)
  for (const o of g.children) o.castShadow = true
  return g
}

/** Ящик стекольщика за спиной: деревянная рама, листы бемского стекла, лямки. */
function glassBox(k: Kit, parent: THREE.Object3D): THREE.Group {
  const g = k.group(0, 0.06, -0.21, { parent })
  const wood = k.mat('#7a6448', { rough: 0.9 })
  k.box(0.66, 0.05, 0.12, wood, 0, -0.28, 0, { parent: g })
  for (const s of [-1, 1]) k.box(0.04, 0.6, 0.12, wood, s * 0.31, -0.28, 0, { parent: g })
  k.box(0.66, 0.03, 0.12, wood, 0, 0.3, 0, { parent: g })
  const glass = k.mat('#a8c0c8', { rough: 0.08, metal: 0.4, transparent: true, opacity: 0.45, side: THREE.DoubleSide })
  for (let i = 0; i < 3; i++) k.plane(0.58, 0.54, glass, 0, 0.02, -0.035 + i * 0.035, { parent: g })
  const strap = k.mat('#3a2e24', { rough: 0.9 })
  for (const s of [-1, 1]) k.box(0.04, 0.5, 0.012, strap, s * 0.1, 0.0, 0.16, { parent: g, rx: -8 })
  return g
}

/** Станок точильщика: козлы, большое маховое колесо с педалью, точило наверху. */
function grinder(k: Kit, x: number, z: number, ry: number): THREE.Group {
  const g = k.group(x, 0, z, { ry })
  const wood = k.mat('#6a5640', { rough: 0.9 })
  const iron = k.mat('#3a3632', { rough: 0.5, metal: 0.5 })
  for (const s of [-1, 1]) {
    k.box(0.05, 1.0, 0.05, wood, -0.25, 0, s * 0.16, { parent: g, rz: -10 })
    k.box(0.05, 1.0, 0.05, wood, 0.25, 0, s * 0.16, { parent: g, rz: 10 })
  }
  k.box(0.6, 0.05, 0.38, wood, 0, 0.88, 0, { parent: g })
  const wheel = k.group(0, 0.48, 0, { parent: g })
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.022, 6, 22), iron)
  wheel.add(rim)
  for (let i = 0; i < 6; i++) k.box(0.62, 0.018, 0.018, wood, 0, 0, 0, { parent: wheel, rz: i * 30 })
  const stone = k.group(0.12, 1.02, 0, { parent: g })
  k.cyl(0.11, 0.11, 0.06, k.mat('#8a8680', { rough: 0.95 }), 0, -0.03, 0, { parent: stone, rx: 90, seg: 16 })
  k.box(0.32, 0.02, 0.05, wood, -0.08, -0.47, 0.22, { parent: g, rz: -8 })
  k.anim((t) => {
    wheel.rotation.z = -t * 2.4
    stone.rotation.z = -t * 7
  })
  return g
}

/** Жаровня лудильщика: железный ящик на ножках, тлеющие угли, паяльник, чайник. */
function brazier(k: Kit, x: number, z: number): THREE.Group {
  const g = k.group(x, 0, z)
  const iron = k.mat('#2e2c2a', { rough: 0.6, metal: 0.4 })
  for (const [dx, dz] of [
    [-0.13, -0.08],
    [0.13, -0.08],
    [-0.13, 0.08],
    [0.13, 0.08],
  ] as const)
    k.box(0.025, 0.42, 0.025, iron, dx, 0, dz, { parent: g })
  k.box(0.32, 0.12, 0.22, iron, 0, 0.4, 0, { parent: g })
  for (let i = 0; i < 6; i++) k.box(0.05, 0.03, 0.05, k.mat('#e8642a', { emissive: '#ff5a1e', emissiveIntensity: 1.6 }), -0.1 + (i % 3) * 0.1, 0.5, -0.05 + Math.floor(i / 3) * 0.1, { parent: g, cast: false, ry: i * 23 })
  rod(k, [0.05, 0.52, 0.02], [0.3, 0.62, 0.1], 0.008, iron, g, 5)
  k.lathe(
    [
      [0.001, 0],
      [0.09, 0],
      [0.1, 0.08],
      [0.07, 0.15],
      [0.03, 0.17],
      [0.001, 0.17],
    ],
    k.mat('#6a6a64', { rough: 0.4, metal: 0.6 }),
    -0.35,
    0,
    0.05,
    { parent: g },
  )
  k.puff('#b0a8a0', 0.4, 0, 0.75, 0, 0.25, g)
  return g
}

/** Ящик чистильщика с подставкой для ноги, банки «канареечного» крема, щётки; низкий табурет. */
function shoeBox(k: Kit): THREE.Group {
  const g = k.group(SHINE[0] + 0.16, 0, SHINE[1] + 0.3, { ry: 30 })
  const wood = k.mat('#5a4430', { rough: 0.8 })
  k.box(0.42, 0.24, 0.26, wood, 0, 0, 0, { parent: g })
  k.extrude(
    [
      [-0.1, 0],
      [0.12, 0],
      [0.12, 0.06],
      [-0.1, 0.13],
    ],
    0.12,
    k.mat('#3a2c20', { rough: 0.7 }),
    0,
    0.24,
    0.06,
    { parent: g, ry: 90 },
  )
  const tin = k.mat('#e2c23e', { rough: 0.35, metal: 0.4 })
  for (const dx of [-0.14, -0.04]) k.cyl(0.035, 0.035, 0.03, tin, dx, 0.24, 0.07, { parent: g, seg: 12 })
  k.box(0.12, 0.035, 0.05, k.mat('#2a2018', { rough: 0.9 }), 0.13, 0.24, -0.06, { parent: g })
  // табурет чистильщика
  const st = k.group(SHINER[0] - SHINE[0] - 0.16 + 0.05, 0, SHINER[1] - SHINE[1] - 0.3, { parent: g, ry: -30 })
  k.cyl(0.16, 0.16, 0.04, wood, 0, 0.26, 0, { parent: st, seg: 12 })
  for (let i = 0; i < 3; i++) k.cyl(0.015, 0.02, 0.27, wood, Math.cos(i * 2.1) * 0.1, 0, Math.sin(i * 2.1) * 0.1, { parent: st, seg: 5 })
  return g
}

/** Грузовик Мельстроя (полуторка АМО): капот, открытая кабина под тентом, кузов с бортами, на борту — надпись. Смотрит в +X. */
function truckMesh(k: Kit): THREE.Group {
  const g = k.group(0, 0, 0)
  const body = k.mat('#4a5046', { rough: 0.6, metal: 0.2 })
  const dark = k.mat('#1e1c1a', { rough: 0.6 })
  const wood = k.mat('#7a6448', { rough: 0.9 })
  const tire = k.mat('#2a2826', { rough: 0.9 })
  // рама и колёса
  k.box(4.9, 0.16, 0.9, dark, 0, 0.42, 0, { parent: g })
  for (const wx of [1.55, -1.25])
    for (const s of [-1, 1]) {
      k.cyl(0.42, 0.42, 0.16, tire, wx, 0.42, s * 0.78, { parent: g, rx: 90, seg: 16 })
      k.cyl(0.24, 0.24, 0.17, k.mat('#5a5a54', { rough: 0.5, metal: 0.4 }), wx, 0.42, s * 0.78, { parent: g, rx: 90, seg: 10 })
    }
  // капот, радиатор, крылья, фары
  k.box(1.05, 0.62, 0.78, body, 1.95, 0.6, 0, { parent: g })
  k.box(0.08, 0.72, 0.8, k.mat('#2a2c28', { rough: 0.5, metal: 0.4 }), 2.5, 0.55, 0, { parent: g })
  for (let i = 0; i < 7; i++) k.box(0.02, 0.6, 0.012, k.mat('#8a8a84', { rough: 0.3, metal: 0.7 }), 2.545, 0.6, -0.3 + i * 0.1, { parent: g })
  for (const s of [-1, 1]) {
    k.box(1.2, 0.05, 0.3, body, 1.75, 0.86, s * 0.7, { parent: g, rx: s * 8 })
    k.box(0.9, 0.04, 0.26, dark, 0.65, 0.5, s * 0.72, { parent: g })
    k.cyl(0.07, 0.08, 0.1, k.mat('#c8c4b8', { rough: 0.2, metal: 0.6 }), 2.5, 1.0, s * 0.5, { parent: g, rz: -90, seg: 10 })
  }
  // кабина: пол, сиденье, руль, стойки и тент
  k.box(0.9, 0.08, 1.5, body, 0.95, 0.58, 0, { parent: g })
  k.box(0.08, 0.95, 1.5, body, 0.5, 0.6, 0, { parent: g })
  k.box(0.4, 0.3, 1.3, k.mat('#3a2e24', { rough: 0.8 }), 0.75, 0.66, 0, { parent: g })
  rod(k, [1.35, 0.9, 0.2], [1.15, 1.35, 0.2], 0.02, dark, g, 6)
  const wheelS = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.012, 5, 16), dark)
  wheelS.position.set(1.15, 1.37, 0.2)
  wheelS.rotation.set(0, Math.PI / 2, 0.45)
  g.add(wheelS)
  for (const [dx, dz] of [
    [1.4, -0.72],
    [1.4, 0.72],
    [0.52, -0.72],
    [0.52, 0.72],
  ] as const)
    k.box(0.05, 1.05, 0.05, dark, dx, 1.2, dz, { parent: g })
  k.box(1.0, 0.04, 1.56, k.mat('#5a5a4a', { rough: 0.9 }), 0.96, 2.25, 0, { parent: g })
  k.box(0.04, 0.5, 1.4, k.mat('#2a343a', { rough: 0.2, metal: 0.35, transparent: true, opacity: 0.5 }), 1.42, 1.65, 0, { parent: g })
  // кузов с бортами
  k.box(2.7, 0.1, 1.8, wood, -1.25, 0.6, 0, { parent: g })
  for (const s of [-1, 1]) k.box(2.7, 0.45, 0.05, wood, -1.25, 0.7, s * 0.9, { parent: g })
  k.box(0.05, 0.45, 1.8, wood, -2.6, 0.7, 0, { parent: g })
  for (const s of [-1, 1]) board(k, signTex('sg-melstroy', 2.4, 0.42, [{ text: 'МЕЛЬСТРОЙ', size: 0.27, color: PAPER, ls: 0.24 }], { bg: '#3a3e36', worn: 0.5 }), 2.0, 0.34, -1.25, 0.76, s * 0.93, { parent: g, ry: s > 0 ? 0 : 180, frame: '#2a2420' })
  // груз: брусья и мешки
  for (let i = 0; i < 4; i++) k.box(2.6, 0.12, 0.14, k.mat('#a08a68', { rough: 0.9 }), -1.25, 0.7 + Math.floor(i / 2) * 0.12, -0.5 + (i % 2) * 0.18, { parent: g })
  for (let i = 0; i < 4; i++) k.ball(0.22, k.mat('#cfc6b0', { rough: 1 }), -0.6 - (i % 2) * 0.5, 0.82 + Math.floor(i / 2) * 0.16, 0.35, { parent: g, scale: [1.3, 0.75, 0.9], seg: 9 })
  k.bake(g)
  return g
}

/** Ручьи вдоль бордюра — «По мостовой бежала светлая весенняя вода». */
function streams(k: Kit): THREE.Mesh {
  const len = D_END + 45
  const t = streamTex().clone()
  t.wrapS = t.wrapT = THREE.RepeatWrapping
  t.repeat.set(len / 1.3, 1)
  t.needsUpdate = true
  const m = new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: 0.12, metalness: 0.25, depthWrite: false })
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(len, 0.4), m)
  mesh.rotation.x = -Math.PI / 2
  mesh.position.set(-45 + len / 2, 0.024, CURB_Z + 0.25)
  mesh.receiveShadow = true
  k.root.add(mesh)
  k.anim((_t, dt) => {
    if (mesh.visible) t.offset.x -= dt * 0.35
  })
  return mesh
}

/** Воробьи у кучек навоза на мостовой: прыгают, клюют, вертятся. */
function sparrows(k: Kit): THREE.Group {
  const all = k.group()
  const brown = k.mat('#8a6a4c', { rough: 0.9 })
  const grey = k.mat('#c2bcb0', { rough: 0.9 })
  const dark = k.mat('#1e1a16', { rough: 0.6 })
  const crown = k.mat('#6e6c68', { rough: 0.9 })
  const dung = k.mat('#4a3a28', { rough: 1 })
  const birds: { g: THREE.Group; hx: number; hz: number; x: number; z: number; tx: number; tz: number; t0: number; ph: number }[] = []
  for (const [hx, hz, n] of [
    [24.6, 5.3, 4],
    [30.8, 4.7, 3],
    [11.2, 5.9, 3],
  ] as const) {
    for (let i = 0; i < 4; i++) k.ball(0.05 + k.rnd() * 0.03, dung, hx + (k.rnd() - 0.5) * 0.4, 0.004, hz + (k.rnd() - 0.5) * 0.3, { parent: all, scale: [1.3, 0.45, 1], seg: 7, cast: false })
    for (let i = 0; i < n; i++) {
      const g = k.group(hx, 0, hz, { parent: all })
      k.ball(0.032, brown, 0, 0.045, 0, { parent: g, scale: [1, 0.8, 1.45], seg: 8, cast: false })
      k.ball(0.026, grey, 0, 0.032, 0.006, { parent: g, scale: [0.95, 0.7, 1.2], seg: 8, cast: false })
      k.ball(0.021, crown, 0, 0.074, 0.038, { parent: g, seg: 8, cast: false })
      k.ball(0.014, dark, 0, 0.058, 0.05, { parent: g, scale: [1, 1.2, 0.6], seg: 6, cast: false })
      k.cyl(0.0, 0.006, 0.014, dark, 0, 0.07, 0.056, { parent: g, rx: 90, seg: 5, cast: false })
      k.box(0.028, 0.006, 0.045, brown, 0, 0.048, -0.06, { parent: g, rx: -18, cast: false })
      const a = k.rnd() * Math.PI * 2
      const x = hx + Math.cos(a) * 0.35
      const z = hz + Math.sin(a) * 0.25
      g.position.set(x, 0, z)
      birds.push({ g, hx, hz, x, z, tx: x, tz: z, t0: -10, ph: k.rnd() * 6 })
    }
  }
  k.anim((t) => {
    if (!all.visible) return
    for (const b of birds) {
      const q = (t - b.t0) / 0.28
      if (q >= 1) {
        b.x = b.tx
        b.z = b.tz
        // клюёт, потом — новый прыжок
        b.g.rotation.x = Math.max(0, Math.sin((t + b.ph) * 9)) * 0.6
        if (Math.sin(t * 0.9 + b.ph * 3) > 0.985 || (t - b.t0 > 2.5 + (b.ph % 2) && Math.sin(t * 3 + b.ph) > 0.9)) {
          const a = Math.atan2(b.hz - b.z, b.hx - b.x) + (Math.sin(t * 7 + b.ph) - 0.2) * 2
          b.tx = clamp(b.x + Math.cos(a) * 0.18, b.hx - 0.6, b.hx + 0.6)
          b.tz = clamp(b.z + Math.sin(a) * 0.14, b.hz - 0.45, b.hz + 0.45)
          b.t0 = t
          b.g.rotation.y = Math.atan2(b.tx - b.x, b.tz - b.z)
        }
        b.g.position.set(b.x, 0, b.z)
      } else {
        b.g.rotation.x = 0
        b.g.position.set(lerp(b.x, b.tx, q), Math.sin(q * Math.PI) * 0.06, lerp(b.z, b.tz, q))
      }
    }
  })
  return all
}

/** Загнивший лёд в переулке окраины (место A). */
function rottenIce(k: Kit): THREE.Group {
  const g = k.group()
  const m = k.tex(iceTex(), [0.8, 0.8], { rough: 0.35 })
  for (const [x, z, r, s] of [
    [-141.2, 3.4, 0.9, 1.8],
    [-137.4, 5.6, 0.7, 1.4],
    [-146.5, 2.4, 0.6, 1.2],
    [-132.6, 3.0, 0.8, 2.0],
    [-128.4, 5.4, 0.5, 1.3],
  ] as const) {
    const pts: [number, number][] = []
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2
      const rr = r * (0.7 + k.rnd() * 0.45)
      pts.push([Math.cos(a) * rr * s, Math.sin(a) * rr])
    }
    k.extrude(pts, 0.035, m, x, 0.026, z, { parent: g, rx: -90, bevel: 0.01 })
  }
  return g
}

// ───────────── куклы главы IX ─────────────

function chapter9(k: Kit, views: Record<string, View3D>, fig: GubFigures): void {
  const noShadow = (d: Doll) => d.root.traverse((o) => (o.castShadow = false))
  const hide = (...ds: Doll[]) => ds.forEach((d) => (d.root.visible = false))
  // ── вода, воробьи, лёд — по флагам ──
  const water = streams(k)
  k.when((f) => f.water === '1', water)
  k.when((f) => f.birds === '1', sparrows(k))
  k.when((f) => f.ipp === 'lane', rottenIce(k))
  // фонарь у подъезда губплана: ночью освещает тех, кто идёт домой мимо тигров и кобр
  {
    const lx = GUB.x0 + GUB.w / 2 + 2.6
    const g = k.group(lx, 0, CURB_Z - 0.3)
    const iron = k.mat('#1e1c1a', { rough: 0.5, metal: 0.5 })
    k.cyl(0.06, 0.09, 3.6, iron, 0, 0, 0, { parent: g, seg: 8 })
    k.cyl(0.11, 0.11, 0.5, iron, 0, 0, 0, { parent: g, seg: 8 })
    k.cyl(0.05, 0.22, 0.2, iron, 0, 3.86, 0, { parent: g, seg: 8 })
    k.box(0.22, 0.3, 0.22, k.mat('#d8d0b0', { rough: 0.3, transparent: true, opacity: 0.6 }), 0, 3.56, 0, { parent: g, cast: false })
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), k.glow('#ffe2a0'))
    bulb.position.set(0, 3.7, 0)
    g.add(bulb)
    k.timed.push((t) => (bulb.visible = LIT.includes(t)))
    k.lamp(lx, 3.5, CURB_Z - 0.1, '#ffd890', 9, 12, LIT)
  }

  // ── Ипполит Матвеевич, бритый, в пальто ──
  const ipp = doll(k, IPPOLIT_BALD_COAT, 55, 1, { ...STAND })
  k.talker('ipp', ipp)
  // упреждение 1,7 с: перелёт камеры (1,5 с) и миг, пока кадр устоится
  const fIpp = follower(k, views.ipp, () => (ipp.root.visible ? ipp : null), { yawMax: 40, w: 2.1, h: 1.5, lead: 1.7 })
  // ── отец Федор в штатском со стулом «как виолончель» ──
  const fyo = doll(k, FYODOR_COAT, FYO_STOP[0], FYO_STOP[1], { ...STAND, turn: -90 })
  k.talker('neznak', fyo)
  k.talker('fyodor', fyo)
  const fFyo = follower(k, views.neznak, () => (fyo.root.visible ? fyo : null), { yawMax: 45, w: 2.0, h: 1.45, lead: 1.7 })
  const chair = gambsChair(k, 0, 0, 0)
  chair.group.visible = false
  const cello = (on: boolean) => {
    if (on) {
      fyo.root.add(chair.group)
      chair.group.position.set(0, 0.3, 0.36)
      chair.group.rotation.set(0, 0, 0)
    } else k.root.add(chair.group)
  }
  // ── Остап в голубом жилете ──
  const ostap = doll(k, OSTAP_VEST, SHINE[0], SHINE[1], { ...STAND, turn: 25 })
  k.talker('ostap', ostap)
  const fOst = follower(k, views.ostap, () => (ostap.root.visible ? ostap : null), { w: 1.8, h: 1.3, lead: 1.7 })
  // ── чистильщик ──
  const shiner = doll(k, CHISTILSHCHIK, SHINER[0], SHINER[1], { sit: true, seat: 0.3, turn: turnTo(SHINER[0], SHINER[1], SHINE[0], SHINE[1]), bow: 30, armL: [70, -10, 40, 0], armR: [70, -10, 40, 0], head: [0, 18, 0] })
  const brushes = [inHand(k, shiner, 'L', 0, -0.07, 0.03), inHand(k, shiner, 'R', 0, -0.07, 0.03)]
  for (const b of brushes) k.box(0.1, 0.03, 0.05, k.mat('#2a2018', { rough: 0.9 }), 0, 0, 0, { parent: b })
  const box = shoeBox(k)
  k.when((f) => f.shine === '1', box)

  // ── улица Маркса и Энгельса: из-за угла — стекольщик, франт, школьники; уличные голоса; милиционер ──
  const glazier = doll(k, GLAZIER, ROUND[0][0], ROUND[0][1], { ...STAND })
  glassBox(k, glazier.torso)
  k.ball(0.05, k.mat('#a8683e', { rough: 0.7 }), 0, 0, 0, { parent: inHand(k, glazier, 'R', 0, -0.06, 0.05), scale: [1.4, 0.9, 1.9], seg: 9 })
  const dandy = doll(k, DANDY, ROUND[0][0], ROUND[0][1], { ...STAND })
  const kidLooks = [SCHOOLBOY, PIONEER_GIRL, SCHOOLBOY]
  const kids = kidLooks.map((l, i) => {
    const d = doll(k, l, ROUND[0][0] - 0.5 + i * 0.5, ROUND[0][1] - i * 0.6, { ...STAND })
    const b = inHand(k, d, i % 2 ? 'L' : 'R', 0, -0.07, 0.04)
    const bg = k.group(0, -0.05, 0, { parent: b })
    for (let j = 0; j < 3; j++) k.box(0.15, 0.028, 0.2, k.mat(['#5a3a2a', '#3a4a5a', '#6a5a3a'][j], { rough: 0.8 }), 0, j * 0.028, 0, { parent: bg, ry: j * 6 })
    k.box(0.02, 0.1, 0.22, k.mat('#2a2018', { rough: 0.9 }), 0, -0.006, 0, { parent: bg })
    return d
  })
  const tochil = doll(k, TOCHILSHCHIK, TOCHIL_AT[0], TOCHIL_AT[1], { ...STAND, turn: -30, armL: [40, -10, 60, -20], armR: ARMS.down })
  const grind = grinder(k, TOCHIL_AT[0] + 0.75, TOCHIL_AT[1] - 0.15, 10)
  const ludil = doll(k, LUDILSHCHIK, LUDIL_AT[0], LUDIL_AT[1], { ...STAND, turn: -40, armR: [50, -10, 40, 0] })
  const braz = brazier(k, LUDIL_AT[0] + 0.55, LUDIL_AT[1] + 0.2)
  const gazet = doll(k, GAZETCHIK, GAZET_AT[0], GAZET_AT[1], { ...STAND, turn: 30, armR: [150, 10, 30, 0] })
  const paper = inHand(k, gazet, 'R', 0, -0.05, 0.05, [0, 0, 0])
  k.plane(0.16, 0.22, k.mat('#ffffff', { map: newsTex(), rough: 1, side: THREE.DoubleSide }), 0, 0.08, 0, { parent: paper })
  k.box(0.3, 0.24, 0.08, k.mat('#8a7a5a', { rough: 1 }), 0.2, -0.05, 0, { parent: gazet.torso })
  const police = doll(k, MILITSIONER, POLICE_AT[0], POLICE_AT[1], { ...STAND, turn: -35, armL: ARMS.back, armR: ARMS.back })
  const street9 = [glazier, dandy, ...kids, tochil, ludil, gazet, police]
  for (const d of [glazier, dandy, ...kids, ludil, police]) noShadow(d)
  const fStreet = [
    follower(k, views.glazier, () => (glazier.root.visible ? glazier : null), { yawMax: 40, w: 2.4, h: 1.7 }),
    follower(k, views.dandy, () => (dandy.root.visible ? dandy : null), { yawMax: 40, w: 2.2, h: 1.6 }),
    follower(k, views.kids, () => (kids[1].root.visible ? kids[1] : null), { yawMax: 40, w: 3.0, h: 1.9, down: 0.2 }),
    follower(k, views.tochil, () => (tochil.root.visible ? tochil : null), { yawMax: 40, w: 2.2, h: 1.6 }),
    follower(k, views.ludil, () => (ludil.root.visible ? ludil : null), { yawMax: 40, w: 2.0, h: 1.5 }),
    follower(k, views.gazet, () => (gazet.root.visible ? gazet : null), { yawMax: 40, w: 1.6, h: 1.2 }),
    follower(k, views.police, () => (police.root.visible ? police : null), { yawMax: 40, w: 1.8, h: 1.3 }),
  ]
  for (const [d, id] of [
    [tochil, 'tochil'],
    [ludil, 'ludil'],
    [gazet, 'gazet'],
  ] as const)
    k.talker(id, d)
  // грузовик Мельстроя с шофёром
  const truck = truckMesh(k)
  doll(k, MUZHIK, 0.85, 0.35, { sit: true, seat: 0.95, turn: 90, armL: [60, -10, 30, 0], armR: [60, -10, 30, 0] }, { parent: truck })
  truck.visible = false
  const puffs = [0, 1, 2].map(() => k.puff('#9a948c', 0.6, 0, 0.5, 0, 0.0))
  // осколки стекла: «Где-то наверху со звоном высадили стекло»
  const shardMat = k.mat('#c8dce0', { rough: 0.05, metal: 0.6, transparent: true, opacity: 0.8, side: THREE.DoubleSide })
  const shards = Array.from({ length: 14 }, (_, i) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(0.06 + (i % 3) * 0.04, 0.05 + (i % 4) * 0.03), shardMat)
    m.visible = false
    k.root.add(m)
    return m
  })
  const WIN: V3 = [BAL2.x0 + 9.7 + 0.47, 0.35 + 3.4 + 1.4, -0.1]
  k.fx('glass', 1.3, (p) => {
    shards.forEach((s, i) => {
      s.visible = p < 1
      const a = i * 2.4
      const tt = p * 1.3
      s.position.set(WIN[0] + Math.cos(a) * 0.2 * (1 + tt), WIN[1] - 4.9 * tt * tt + Math.sin(a) * 0.1, WIN[2] + 0.2 + tt * (0.6 + (i % 3) * 0.3))
      s.rotation.set(tt * (5 + i), tt * (3 + i * 0.5), tt * 2)
      if (s.position.y < 0.13) s.position.y = 0.13
    })
  })

  // ── красноармейцы: взвод в зимних шлемах ──
  const helmet = budenovka(k, '#6a6656')
  const gun = rifle(k)
  const army = Array.from({ length: 8 }, (_, i) => {
    const d = doll(k, KRASNOARMEETS, 0, 0, { ...STAND, armR: [10, 4, 30, 0], armL: ARMS.down })
    const hb = helmet.clone()
    hb.position.y = 0.03 * (KRASNOARMEETS.h / 1.75) - 0.015
    d.head.add(hb)
    const r = gun.clone()
    r.position.set(-0.17, 0.05, -0.08)
    r.rotation.set(-0.15, 0, 0.08)
    d.torso.add(r)
    if (i > 1) noShadow(d)
    return d
  })
  // ── пионеры: два ряда, барабанщик и знаменосец впереди ──
  const pioneers = Array.from({ length: 9 }, (_, i) => doll(k, i % 2 ? PIONEER_GIRL : PIONEER_BOY, 0, 0, { ...STAND }))
  pioneers.slice(2).forEach(noShadow)
  const drummer = pioneers[0]
  const drum = k.group(0, 0.06, 0.2, { parent: drummer.torso })
  k.cyl(0.13, 0.13, 0.14, k.mat('#e8e2d2', { rough: 0.6 }), 0, 0, 0, { parent: drum, seg: 16 })
  for (const y of [0.0, 0.14]) {
    const hoop = new THREE.Mesh(new THREE.TorusGeometry(0.132, 0.012, 5, 18), k.mat('#c8321f', { rough: 0.6 }))
    hoop.rotation.x = Math.PI / 2
    hoop.position.y = y
    drum.add(hoop)
  }
  for (const side of ['L', 'R'] as const) k.cyl(0.006, 0.006, 0.26, k.mat('#c8b080', { rough: 0.6 }), 0, -0.02, 0.06, { parent: inHand(k, drummer, side, 0, -0.04, 0.03), rx: 70, seg: 5 })
  const bearer = pioneers[1]
  bearer.set({ armR: [40, 12, 70, 0] })
  const pole = k.group(-0.24, 0, 0.14, { parent: bearer.root })
  k.cyl(0.015, 0.015, 2.3, k.mat('#5a4430', { rough: 0.7 }), 0, 0.35, 0, { parent: pole, seg: 6 })
  const cloth = new THREE.PlaneGeometry(0.9, 0.6, 10, 4)
  cloth.translate(0.45, -0.3, 0)
  const base = Float32Array.from(cloth.attributes.position.array)
  const banner = new THREE.Mesh(cloth, k.mat('#b8261a', { rough: 0.85, side: THREE.DoubleSide }))
  banner.position.set(0, 2.62, 0)
  banner.rotation.y = Math.PI / 2
  pole.add(banner)
  // ── прохожие: «носили другую одежду, другие шляпы» ──
  const passerLooks: DollLook[] = [TOWNSMAN, HOUSEWIVES[0], AGENT, TOWNSWOMAN, TRADER_BYVSHY, STALLMAN]
  const passers = passerLooks.map((l, i) => {
    const d = doll(k, l, 18 + i * 5, i % 2 ? 1.0 : 1.8, { ...STAND, turn: i % 2 ? 90 : -90 })
    noShadow(d)
    return d
  })
  // ── битюг в переулке ──
  const laneG = k.group(-160, 0, ROAD_Z + 0.3)
  cart(k, 0, 0, { load: 'hay', parent: laneG, ry: 180 })
  const laneH = beast(k, BITYUG, 4.1, 0, { parent: laneG })
  laneH.root.rotation.y = Math.PI
  laneH.walk = 1
  doll(k, MUZHIK, -1.4, 0, { ...STAND, turn: 90, armL: [40, 0, 40, 0], armR: [40, 0, 40, 0] }, { parent: laneG })
  laneG.visible = false

  hide(ipp, fyo, ostap, shiner, ...street9, ...army, ...pioneers, ...passers)

  // ── состояния ──
  const icue = new Cue()
  const ocue = new Cue()
  let iSt = ''
  let oSt = ''
  let fSt = ''
  let sSt = ''
  let crowd3 = false
  let truckT = -1
  let armyOn = false
  let pioOn = false
  let crowdOn = false
  let laneT = -1
  let now = 0
  let t9 = 0
  let aliveOn = false
  /** С какой скоростью куклы пошли в новой позе (для упреждения камеры). */
  let ippSpeed = 0
  let ostSpeed = 0
  let fyoSpeed = 0
  const walkPath = async (d: Doll, pts: P2[], speed: number, live: () => boolean) => {
    for (const [x, z] of pts) {
      if (!live()) return
      await d.walkTo(x, z, speed)
    }
  }
  const enterIpp = (s: string) => {
    const id = icue.next()
    const live = () => icue.live(id)
    ipp.sway = 0
    ipp.root.position.y = 0
    ippSpeed = 0
    switch (s) {
      case 'out':
        // выходит с улицы Ленских событий; рука — к бритому затылку: «чувствуя холод в бритой голове»
        ipp.place(SIDE3.x0 + 3.0, -7, 0).set({ ...STAND, armL: [150, 24, 150, 0], armR: ARMS.down, head: [0, 6, 0] })
        void walkPath(ipp, [[SIDE3.x0 + 2.8, 0.9], [SIDE3.x0 - 4, 1.3]], 0.8, live)
        ippSpeed = 0.8
        break
      case 'walk':
        ipp.place(46, 1.3, -90).set({ ...STAND, armL: ARMS.down, armR: ARMS.down, head: [0, 2, 0] })
        void walkPath(ipp, [[-8, 1.3]], 0.75, live)
        ippSpeed = 0.75
        break
      case 'stroll':
        // между столбами: камера не упирается в столб
        ipp.place(31.5, 1.4, -90).set({ ...STAND, armL: ARMS.back, armR: ARMS.back, head: [0, 0, 0] })
        void walkPath(ipp, [[24.5, 1.4]], 0.5, live)
        ippSpeed = 0.5
        break
      case 'lost':
        // «шел бледный, холодный, потерянный»
        ipp.place(27.5, 1.5, 15).set({ ...STAND, armL: ARMS.down, armR: ARMS.down, head: [0, 12, 0] })
        ipp.sway = 1.2
        break
      case 'cross':
        ipp.place(26.5, 1.6, 150).set({ ...STAND, armL: ARMS.down, armR: ARMS.down, head: [0, 4, 0] })
        void walkPath(ipp, [[19.5, 9.5]], 0.8, live)
        ippSpeed = 0.8
        break
      case 'lane':
        ipp.place(-143, 1.15, 90).set({ ...STAND, armL: ARMS.back, armR: ARMS.back, head: [0, 8, 0] })
        void walkPath(ipp, [[-126, 1.15]], 0.75, live)
        ippSpeed = 0.75
        break
      case 'tram':
        // «удивили никогда не виданные им в Старгороде рельсы и трамвайные столбы с проводами»
        ipp.place(3.4, -4.2, 160).set({ ...STAND, armL: ARMS.down, armR: [20, 10, 30, 0], head: [-10, -22, 0] })
        break
      case 'wait':
        ipp.place(WAIT[0], WAIT[1], 75).set({ ...STAND, armL: ARMS.down, armR: ARMS.down, head: [0, -4, 0] })
        break
      case 'hiccup':
        ipp.place(WAIT[0], WAIT[1], 85).set({ ...STAND, armL: [30, -16, 70, -20], armR: ARMS.down, head: [0, 0, 0] })
        break
      case 'sleeves':
        // возвращается с пустыря (слева, со стороны дома с балконом), чистя на ходу рукава
        ipp.place(SHINE[0] - 7.5, 1.3, 90).set({ ...STAND, armL: [34, -20, 40, -10], armR: [40, -10, 90, -20], head: [0, -4, 0] })
        void walkPath(ipp, [[SHINE[0] - 2.2, 1.35]], 0.8, live)
        ippSpeed = 0.8
        break
      case 'run':
        void walkPath(ipp, [[SHINE[0] - 1.05, SHINE[1] + 0.1]], 2.0, live).then(() => live() && void ipp.pose({ turn: 100, armL: [40, 10, 40, 0], armR: ARMS.down }, 0.4))
        break
      case 'arm':
        // Остап ведёт его под руку — к пивной
        // (за телеграфным столбом — чтобы он не заслонял их в кадре)
        ipp.place(SHINE[0] + 2.5, 1.75, 90).set({ ...STAND, armL: [30, -24, 70, 0], armR: [40, 10, 50, -10], head: [-30, 0, 0] })
        void walkPath(ipp, [[RAZIN_DOOR[0] - 1.6, 1.7]], 0.85, live)
        ippSpeed = 0.85
        break
      case 'pivnaya':
        ipp.place(RAZIN_DOOR[0] - 0.9, RAZIN_DOOR[1] + 0.7, 160).set({ ...STAND, armL: ARMS.down, armR: ARMS.down, head: [0, -8, 0] })
        break
      case 'home':
        ipp.place(-5, 1.75, -90).set({ ...STAND, armL: ARMS.back, armR: ARMS.back, head: [0, -6, 0] })
        void walkPath(ipp, [[VICTORY[0] - 0.4, 1.85]], 0.7, live)
        ippSpeed = 0.7
        break
      case 'look':
        ipp.place(VICTORY[0] - 0.4, 1.85, 175).set({ ...STAND, armL: ARMS.back, armR: ARMS.back, head: [0, -38, 0] })
        break
      case 'grab':
      case 'tug':
      case 'go':
        ipp.set({ ...STAND, armL: [62, -14, 34, -10], armR: [58, -18, 42, -14], head: [0, 0, 0] })
        break
    }
  }
  const enterOstap = (s: string) => {
    const id = ocue.next()
    const live = () => ocue.live(id)
    ostap.root.position.y = 0
    ostSpeed = 0
    switch (s) {
      case 'shine':
        // «стоял вполоборота, приподняв левую ногу» и «беззаботно мурлыкал «Шимми»»
        ostap.place(SHINE[0], SHINE[1], 28).set({ ...STAND, lean: -4, armL: [-8, 26, 96, 30], armR: [-8, 26, 96, 30], head: [-14, -6, 4] })
        break
      case 'pay':
        ostap.place(SHINE[0], SHINE[1], 70).set({ ...STAND, armR: [56, 8, 24, 0], armL: [-8, 26, 96, 30], head: [0, 16, 0] })
        break
      case 'arm':
        ostap.place(SHINE[0] + 2.5, 1.25, 90).set({ ...STAND, armR: [30, -24, 70, 0], armL: [-8, 26, 96, 30], head: [20, 0, 0] })
        void walkPath(ostap, [[RAZIN_DOOR[0] - 1.6, 1.2]], 0.85, live)
        ostSpeed = 0.85
        break
      case 'pivnaya':
        ostap.place(RAZIN_DOOR[0], RAZIN_DOOR[1] + 0.25, 180).set({ ...STAND, armR: [70, -6, 30, 0], armL: ARMS.down, head: [0, 0, 0] })
        break
      case 'home':
        ostap.place(-5, 1.2, -90).set({ ...STAND, armL: ARMS.back, armR: ARMS.back, head: [0, 4, 0] })
        void walkPath(ostap, [[VICTORY[0] + 0.45, 1.3]], 0.7, live)
        ostSpeed = 0.7
        break
      case 'look':
        ostap.place(VICTORY[0] + 0.45, 1.3, -60).set({ ...STAND, armL: ARMS.back, armR: ARMS.back, head: [0, 6, 0] })
        break
    }
  }
  const enterFyo = (s: string) => {
    fyoSpeed = 0
    cello(s === 'carry')
    fyo.root.position.y = 0
    switch (s) {
      case 'carry':
        fyo.place(FYO_STOP[0] + 3.0, 1.55, -90).set({ ...STAND, armL: [52, -30, 60, -20], armR: [52, -30, 60, -20], head: [0, 4, 0] })
        void fyo.walkTo(FYO_STOP[0], FYO_STOP[1], 1.0)
        fyoSpeed = 1.0
        break
      default:
        fyo.set({ ...STAND, armL: [58, -18, 42, -14], armR: [62, -14, 34, -10], head: [0, 0, 0] })
    }
  }
  // кто выходит из-за угла дома с балконом: стекольщик и франт — через улицу (налево и направо),
  // школьники — бегом мимо Ипполита Матвеевича (если глава открыта посреди — вышедшие раньше уже в пути)
  const started = { glazier: false, dandy: false, kids: false }
  const corner: P2 = [ROUND[1][0], ROUND[1][1]]
  const startGlazier = (z: number) => {
    started.glazier = true
    glazier.place(ROUND[0][0], z, 0).set({ ...STAND, armL: [10, 6, 20, 0], armR: [44, -8, 40, 0] })
    void walkPath(glazier, [corner, [corner[0] - 1.2, 9.5], [corner[0] - 4, 16]], 0.95, () => !crowd3)
  }
  const startDandy = (z: number) => {
    started.dandy = true
    dandy.place(ROUND[0][0], z, 0).set({ ...STAND, armL: ARMS.back, armR: [20, 10, 50, -10], head: [0, -6, 0] })
    void walkPath(dandy, [corner, [corner[0] + 2.5, 9.0], [corner[0] + 6, 16]], 1.15, () => !crowd3)
  }
  const startKids = () => {
    started.kids = true
    kids.forEach((d, i) => {
      d.place(ROUND[0][0] - 0.4 + i * 0.4, ROUND[0][1] + 1.5 - i * 0.8, 0).set({ ...STAND, head: [0, -10, 0] })
      void walkPath(
        d,
        [
          [corner[0] - 0.3 + i * 0.35, corner[1] + 0.3 + i * 0.25],
          [ROUND[2][0], ROUND[2][1] + 0.4 + i * 0.3],
        ],
        1.7 + i * 0.1,
        () => true,
      )
    })
  }
  const enterStreet = (s: string) => {
    const order = ['glazier', 'dandy', 'kids']
    const lvl = order.indexOf(s)
    glazier.root.visible = lvl >= 0
    dandy.root.visible = lvl >= 1
    for (const d of kids) d.root.visible = lvl >= 2
    if (lvl < 0) {
      started.glazier = started.dandy = started.kids = false
      return
    }
    if (!started.glazier) startGlazier(lvl === 0 ? ROUND[0][1] : 1.0)
    if (lvl >= 1 && !started.dandy) startDandy(lvl === 1 ? ROUND[0][1] + 1 : 0.5)
    if (lvl >= 2 && !started.kids) startKids()
  }
  const onlookers = () => {
    // «Человека три уже стояло поблизости»: стекольщик, франт и газетчик
    for (const [d, x, z] of [
      [glazier, TUG_X - 1.5, 2.75],
      [dandy, TUG_X + 2.3, 2.9],
      [gazet, TUG_X + 1.7, 3.15],
    ] as const) {
      d.root.visible = true
      d.place(x, z)
      d.v.turn = turnTo(x, z, TUG_X + 0.65, FYO_STOP[1])
    }
  }

  k.flagHooks.push((f) => {
    const changed = { i: false, o: false, f: false, s: false }
    const s = I9.includes(f.ipp) ? f.ipp : ''
    ipp.root.visible = s !== ''
    if (s !== iSt) {
      iSt = s
      changed.i = true
      if (s) enterIpp(s)
    }
    const o = O9.includes(f.ostap) ? f.ostap : ''
    ostap.root.visible = o !== ''
    if (o !== oSt) {
      oSt = o
      changed.o = true
      if (o) enterOstap(o)
    }
    const fs = F9.includes(f.fyodor) ? f.fyodor : ''
    fyo.root.visible = fs !== ''
    chair.group.visible = fs !== ''
    if (fs !== fSt) {
      fSt = fs
      changed.f = true
      if (fs) enterFyo(fs)
      if (fs === 'go') {
        t9 = 0
        fyoSpeed = 1.25
        ippSpeed = 1.25
      }
    }
    shiner.root.visible = f.shine === '1'
    const cries = f.cries === '1'
    for (const d of [tochil, ludil, gazet, police]) d.root.visible = cries
    grind.visible = cries
    braz.visible = cries
    const st = ['glazier', 'dandy', 'kids'].includes(f.street) ? f.street : ''
    if (st !== sSt) {
      sSt = st
      changed.s = true
      enterStreet(st)
    }
    const c3 = f.crowd3 === '1'
    if (c3 && !crowd3) {
      onlookers()
      changed.s = true
    }
    crowd3 = c3
    if (f.police === 'whistle') void police.pose({ turn: 10, armR: [150, -26, 140, 0], head: [0, -4, 0] }, 0.3)
    if (f.truck === 'go' && truckT === -1) truckT = now > 0 ? now : -2
    if (f.truck !== 'go') truckT = -1
    const a = f.army === 'cross'
    if (a !== armyOn) {
      armyOn = a
      army.forEach((d, i) => {
        d.root.visible = a
        if (!a) return
        const x = 1.2 + (i % 2) * 1.6
        const z = 6.6 + Math.floor(i / 2) * 1.0
        d.place(x, z, 180)
        void d.walkTo(x, z - 42, 1.15)
      })
    }
    const p = f.pioneers === 'march'
    if (p !== pioOn) {
      pioOn = p
      pioneers.forEach((d, i) => {
        d.root.visible = p
        if (!p) return
        const row = i < 2 ? 0 : Math.floor((i - 2) / 2) + 1
        const x = 9 - row * 1.0
        const z = i < 2 ? 4.7 + i * 0.8 : 4.6 + ((i - 2) % 2) * 0.9
        d.place(x, z, 90)
        void d.walkTo(x + 60, z, 1.05)
      })
    }
    const c = f.crowd === '1'
    if (c !== crowdOn) {
      crowdOn = c
      passers.forEach((d, i) => {
        d.root.visible = c
        if (!c) return
        const z = i % 2 ? 1.0 : 1.85
        const x0 = 18 + i * 5
        d.place(x0, z, i % 2 ? 90 : -90)
        const go = async () => {
          let dir = i % 2 ? 1 : -1
          while (crowdOn) {
            await d.walkTo(clamp(x0 + dir * 11, 8, 50), z, 0.8 + (i % 3) * 0.12)
            await d.wait(1 + (i % 3))
            dir = -dir
          }
        }
        void go()
      })
    }
    const ln = f.ipp === 'lane'
    laneG.visible = ln
    if (ln && laneT === -1) laneT = now > 0 ? now : -2
    if (!ln) laneT = -1
    const on = f.alive === '1'
    if (aliveOn && !on) {
      fig.tigers.forEach((m, i) => (m.rotation.y = (i ? -22 : 22) * D2R))
      fig.cobras.forEach((m) => m.scale.setScalar(0.8))
    }
    aliveOn = on
    // камера может переключиться на этой же строке — виды тех, кого переставили, ставятся сразу, а не в
    // следующем кадре (у остальных вид уже следует за ними с упреждением — его не трогаем)
    if (!changed.i && !changed.o && !changed.f && !changed.s) return
    tick(now, 0)
    if (changed.i || changed.f) fIpp.snap(now, ippSpeed)
    if (changed.o) fOst.snap(now, ostSpeed)
    if (changed.f || changed.i) fFyo.snap(now, fyoSpeed)
    if (changed.s) for (const fw of fStreet) fw.snap(now)
  })

  // ── живая игра ──
  const P = new THREE.Vector3()
  const Q = new THREE.Vector3()
  const CQ = new THREE.Quaternion()
  const tick = (t: number, dt: number) => {
    now = t
    t9 += dt
    // флаги, выставленные до первого кадра, отсчитывают время с первого кадра
    if (truckT === -2 && t > 0) truckT = t
    if (laneT === -2 && t > 0) laneT = t
    // икота: короткий вздрог плечами и головой
    if (iSt === 'hiccup') {
      const q = (t * 0.9) % 1
      const j = q < 0.08 ? Math.sin((q / 0.08) * Math.PI) : 0
      ipp.root.position.y = j * 0.05
      ipp.v.headX = -j * 10
    }
    if (iSt === 'sleeves') {
      ipp.v.armR0 = 40 + Math.sin(t * 5) * 16
      ipp.v.armR2 = 92 + Math.sin(t * 5) * 20
    }
    if (iSt === 'stroll') ipp.v.headY = Math.sin(t * 0.6) * 36
    if (oSt === 'shine') {
      // мурлычет «Шимми»: голова в такт
      ostap.v.headZ = 4 + Math.sin(t * 4.4) * 7
      ostap.v.headY = -14 + Math.sin(t * 0.7) * 10
    }
    if (shiner.root.visible) {
      const b = Math.sin(t * 9)
      shiner.v.armL0 = 70 + b * 10
      shiner.v.armR0 = 70 - b * 10
    }
    if (gazet.root.visible && !crowd3) gazet.v.armR0 = 150 + Math.sin(t * 2.2) * 14
    // пара со стулом на улице: рвут стул; уходят, вцепившись в него
    if (fSt === 'grab' || fSt === 'tug' || fSt === 'go') {
      let cx = TUG_X + 0.65
      let cz = FYO_STOP[1]
      if (fSt === 'go') {
        cx = Math.min(D_END - 2, TUG_X + 0.65 + t9 * 1.25)
        cz = FYO_STOP[1] + 0.1
        ipp.v.turn = 90
        fyo.v.turn = 90
        // идут рядом: батюшка ближе к домам, Ипполит Матвеевич — к мостовой (ближе к зрителю)
        ipp.place(cx, cz + 0.62)
        fyo.place(cx, cz - 0.62)
        ipp.root.position.y = Math.abs(Math.sin(t * 6)) * 0.03
        fyo.root.position.y = Math.abs(Math.cos(t * 6)) * 0.03
        chair.group.position.set(cx, 0.42, cz)
        chair.group.rotation.set(0.1, Math.PI / 2, 0)
      } else {
        const pull = fSt === 'tug' ? Math.sin(t * 3.1) * 0.13 + Math.sin(t * 7.3) * 0.03 : 0
        cx += pull
        ipp.place(cx - 0.66, cz, 90)
        fyo.place(cx + 0.66, cz, -90)
        ipp.root.rotation.x = -Math.max(0, -pull) * 1.6
        fyo.root.rotation.x = -Math.max(0, pull) * 1.6
        chair.group.position.set(cx, 0.52, cz)
        chair.group.rotation.set(0.18 + pull * 0.6, 0, 0)
      }
    } else {
      ipp.root.rotation.x = 0
      fyo.root.rotation.x = 0
    }
    // грузовик: въезжает слева, «потрясая город», проходит перекрёсток и скрывается
    if (truckT >= 0) {
      const x = 94 + (t - truckT) * 5.2
      truck.visible = x < 142
      truck.position.set(x, Math.sin(t * 31) * 0.012, 6.6)
      puffs.forEach((p, i) => {
        const q = (t * 1.6 + i / 3) % 1
        p.visible = truck.visible
        p.position.set(x - 2.8 - q * 1.6, 0.4 + q * 0.6, 6.95)
        p.material.opacity = 0.35 * (1 - q)
        p.scale.setScalar(0.4 + q * 0.9)
      })
    } else {
      truck.visible = false
      for (const p of puffs) p.visible = false
    }
    // битюг в переулке
    if (laneT >= 0) laneG.position.x = -146.5 + (t - laneT) * 1.3
    // барабан и знамя пионеров
    if (pioOn) {
      const beat = Math.sin(t * 9)
      drummer.v.armL0 = 46 + Math.max(0, beat) * 24
      drummer.v.armR0 = 46 + Math.max(0, -beat) * 24
      const pos = cloth.attributes.position
      for (let i = 0; i < pos.count; i++) {
        const x = base[i * 3]
        const y = base[i * 3 + 1]
        pos.setXYZ(i, x, y, Math.sin(x * 4 - t * 3.4 + y) * 0.06 * (x / 0.9))
      }
      pos.needsUpdate = true
      cloth.computeVertexNormals()
    }
    // «Тигры ласково размахивали хвостами, кобры радостно сокращались»
    if (aliveOn) {
      fig.tigers.forEach((m, i) => (m.rotation.y = (i ? -22 : 22) * D2R + Math.sin(t * 2.2 + i) * 0.1))
      fig.cobras.forEach((m, i) => m.scale.set(0.8, 0.8 * (1 + Math.sin(t * 3 + i * 1.3) * 0.07), 0.8))
    }
    // виды, следующие за предметами и парами
    if (chair.group.visible) {
      chair.group.updateMatrixWorld(true)
      chair.group.getWorldPosition(P)
      Q.set(0, 0.5, 0).applyQuaternion(chair.group.getWorldQuaternion(CQ))
      views.chair.at = [P.x + Q.x, P.y + Q.y, P.z + Q.z]
    }
    if (ipp.root.visible && (fSt === 'grab' || fSt === 'tug' || fSt === 'go')) {
      const lead = fSt === 'go' ? 1.25 * 1.7 : 0
      const mx = (ipp.root.position.x + fyo.root.position.x) / 2 + lead
      const mz = (ipp.root.position.z + fyo.root.position.z) / 2
      views.grab.at = [mx, 1.15, mz]
      views.crowd3.at = [mx, 1.1, mz + 0.6]
    }
    if (oSt === 'arm' || oSt === 'home') {
      const lead = 0.85 * 1.7 * (oSt === 'arm' ? 1 : -1)
      views.arm.at = [(ipp.root.position.x + ostap.root.position.x) / 2 + lead, 1.25, (ipp.root.position.z + ostap.root.position.z) / 2]
    }
    if (pioOn) views.pioneers.at = [pioneers[4].root.position.x + 1.2, 1.0, 5.0]
    // отец Федор со стулом идёт к Ипполиту Матвеевичу и останавливается перед ним — кадр там, где он встанет
    if (fSt === 'carry') views.neznak.at = [FYO_STOP[0] - 0.2, 1.4, FYO_STOP[1]]
  }
  k.anim(tick)
}


// ═══════════════════════════════════════════════════════════════════════════════════════════════
//  Глава XIV «Союз меча и орала»: ночь на 2 мая — Остап с пятьюстами рублями на извозчике: «Феникс» закрыт
//  «по случаю Первого мая», улица Плеханова не находится, Губернаторская «оказалась не Плеханова, а Карла
//  Маркса»; рассвет. Утром 3 мая — «через весь город на извозчике»: на Кооперативной дворник дома № 5
//  настигает Полесова. Место D (ночь) и угол Кооперативной (утро). Строится после всего прежнего.
// ═══════════════════════════════════════════════════════════════════════════════════════════════

/** Полоса, по которой едет пролётка (ближняя к тротуару). */
const LANE14 = 4.4
/** Где пролётка стоит: у «Феникса», у ночного сторожа, у милиционера, у таблички Карла Маркса, на рассвете. */
const CAB14: Record<string, number> = { hail: 91.6, phoenix: PHX.x0 + 7.6, storozh: 112.6, militia: 119.0, marx: 123.4, dawn: 106.0 }
const STOROZH_AT: P2 = [112.0, 1.7]
const MILITIA_AT: P2 = [116.9, 2.55]
/** Табличка на углу дома с балконом: «Ул. Карла Маркса (бывш. Губернаторская)». */
const PLATE14: V3 = [BAL2.x0 + BAL2.w - 0.42, 3.05, 0.07]
/** Утро: угол Кооперативной (SIDE2). */
const KOOP_X = SIDE2.x0 - 2.4

function chapter14(k: Kit, views: Record<string, View3D>): void {
  let clock = 0
  let ticked = false
  k.anim((t) => {
    clock = t
    ticked = true
  })
  // ставни на окнах первого этажа «Феникса» и замок на двери — ресторан закрыт
  const shut = k.group()
  {
    const boards = k.tex(planks('#3a2c20', { dir: 'v', n: 6, worn: 0.9, key: 'sg-shut14' }), [1, 1], { rough: 1 })
    const iron = k.mat('#1e1c1a', { rough: 0.5, metal: 0.5 })
    for (const wx of [0.9, 3.1, 5.3, 9.0, 11.2, 13.4]) {
      const x = PHX.x0 + wx + 0.62
      k.box(1.36, 1.86, 0.05, boards, x, 1.12, 0.2, { parent: shut })
      k.box(1.5, 0.07, 0.04, iron, x, 1.95, 0.25, { parent: shut })
    }
    k.box(0.16, 0.12, 0.05, iron, PHX.x0 + 6.95 + 0.1, 1.3, 0.2, { parent: shut })
    k.bake(shut)
  }
  k.when((f) => f.closed === '1', shut)
  // табличка «Ул. Карла Маркса (бывш. Губернаторская)»
  const plate14 = plate(k, plateTex('marx14', 'УЛ. КАРЛА МАРКСА', 1.3, 0.38, '(бывш. Губернаторская)'), 1.3, 0.38, PLATE14[0], PLATE14[1], PLATE14[2])
  k.when((f) => !!f.cab14, plate14)

  // ночные фонари на столбах (только в ночь главы XIV): у «Феникса», у дома с балконом, на углу
  const lampsG = k.group()
  const lampLights: THREE.PointLight[] = []
  {
    const iron = k.mat('#1e1c1a', { rough: 0.5, metal: 0.5 })
    for (const x of [87.6, PHX.x0 + PHX.w - 1.2, 117.2, BAL2.x0 + BAL2.w - 1.6]) {
      const g = k.group(x, 0, CURB_Z - 0.32, { parent: lampsG })
      k.cyl(0.05, 0.08, 3.5, iron, 0, WALK_H, 0, { parent: g, seg: 8 })
      k.box(0.05, 0.05, 0.6, iron, 0, WALK_H + 3.4, 0.28, { parent: g })
      const shade = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.16, 14, 1, true), k.mat('#2e3430', { rough: 0.5, metal: 0.4, side: THREE.DoubleSide }))
      shade.position.set(0, WALK_H + 3.32, 0.55)
      g.add(shade)
      k.ball(0.05, k.glow('#ffe6a8'), 0, WALK_H + 3.24, 0.55, { parent: g, cast: false })
      const l = new THREE.PointLight('#ffd890', 0, 11, 1.4)
      l.position.set(x, WALK_H + 3.1, CURB_Z + 0.4)
      l.visible = false
      k.root.add(l)
      lampLights.push(l)
    }
  }
  lampsG.visible = false
  let night14 = false
  let want14 = false
  // Свет фонарей есть в сцене только с ночи главы XIV: невидимый свет не утяжеляет шейдеры прежних глав.
  // Появившись (до «проявки» сцены), он остаётся до её смены — иначе шейдеры пересобирались бы посреди сцены.
  let lit14 = false
  const applyLamps = () => {
    const on = night14 && want14
    if (on) lit14 = true
    lampsG.visible = on
    for (const l of lampLights) {
      l.visible = lit14
      l.intensity = on ? 7 : 0
    }
  }
  k.timed.push((t) => {
    night14 = t === 'night' || t === 'dawn'
    applyLamps()
  })

  // пролётка с извозчиком и седоками
  const C = cab(k, CAB14.phoenix, LANE14, 0, { horse: CAB_HORSE })
  C.root.visible = false
  const izv = doll(k, IZVOZCHIK, C.box[0], C.box[2], { sit: true, seat: C.boxY, turn: 90, armL: [40, -6, 50, -10], armR: [40, -6, 50, -10], head: [0, 6, 0] }, { parent: C.root })
  seatLegs(izv, 60)
  k.talker('izvozchik', izv)
  const oCab = doll(k, OSTAP_DANDY, C.seatNear[0], C.seatNear[2], { sit: true, seat: C.seatY, turn: 90, armL: ARMS.lap, armR: [40, -10, 60, -20] }, { parent: C.root })
  const iCab = doll(k, IPPOLIT_BALD_COAT, C.seatFar[0], C.seatFar[2], { sit: true, seat: C.seatY, turn: 90, armL: ARMS.lap, armR: ARMS.lap, head: [-20, -4, 0] }, { parent: C.root })
  for (const d of [oCab, iCab]) seatLegs(d, 70)
  iCab.root.visible = false
  // Остап пешком (ночью, «пройдя квартал») и кричит «— Извозчик!»
  const oWalk = doll(k, OSTAP_DANDY, 86, 1.6, { ...STAND })
  oWalk.root.visible = false
  for (const d of [oCab, oWalk]) k.talker('ostap', d)
  k.talker('ipp', iCab)
  // ночной сторож с колотушкой, милиционер
  const storozh = doll(k, STOROZH, STOROZH_AT[0], STOROZH_AT[1], { ...STAND, turn: 140, armL: [30, 10, 60, -20], armR: [50, -10, 40, 0] })
  const rattle = inHand(k, storozh, 'R', 0, -0.06, 0.03)
  k.box(0.04, 0.16, 0.04, k.mat('#6a5038', { rough: 0.9 }), 0, -0.02, 0, { parent: rattle })
  k.box(0.09, 0.05, 0.05, k.mat('#8a6a48', { rough: 0.9 }), 0, 0.12, 0, { parent: rattle })
  const milits = doll(k, MILITSIONER, MILITIA_AT[0], MILITIA_AT[1], { ...STAND, turn: 150, armL: ARMS.back, armR: [60, -10, 30, 0] })
  for (const d of [storozh, milits]) d.root.visible = false
  // утро: Полесов бежит «как пугливая антилопа», за ним — дворник дома № 5
  const pol = doll(k, POLESOV, KOOP_X, 1.3, { ...STAND })
  const dv = doll(k, DVORNIK5, KOOP_X + 2, 1.3, { ...STAND })
  for (const d of [pol, dv]) d.root.visible = false

  let cabSt = ''
  let cabX = CAB14.phoenix
  let cabV = 0
  let cabGoal = cabX
  let dist = 0
  let oSt = ''
  let chaseSt = ''
  let chaseT = 0
  const cue = new Cue()
  const placeCab = (x: number) => {
    cabX = x
    C.root.position.x = x
  }
  k.flagHooks.push((f) => {
    // пролётка
    const cs = ['hail', 'phoenix', 'ride', 'storozh', 'militia', 'marx', 'dawn', 'morning', 'turn'].includes(f.cab14 ?? '') ? f.cab14 : ''
    if (cs !== cabSt) {
      const prev = cabSt
      cabSt = cs
      C.root.visible = !!cs
      // сцена только что открыта — пролётка уже на месте; появилась по ходу — въезжает в кадр
      const still = !ticked
      if (cs === 'hail') {
        cabGoal = CAB14.hail
        placeCab(still ? cabGoal : cabGoal - 6)
      } else if (cs && CAB14[cs] !== undefined) {
        cabGoal = CAB14[cs]
        if (still || cs === 'dawn') placeCab(cabGoal)
        else if (!prev || Math.abs(cabX - cabGoal) > 14 || cabX > cabGoal) placeCab(cabGoal - (cs === 'phoenix' ? 3.5 : 4.5))
      } else if (cs === 'ride') {
        placeCab(still ? 108 : Math.min(cabX, 101))
        cabGoal = 131
      } else if (cs === 'morning') {
        // через весь город: въезжает слева и пересекает кадр
        placeCab(KOOP_X - 4)
        cabGoal = KOOP_X + 14
      } else if (cs === 'turn') {
        if (still || cabX < KOOP_X + 9) placeCab(KOOP_X + 12)
        cabGoal = KOOP_X + 22
      }
      C.root.position.z = LANE14 + (cs === 'morning' || cs === 'turn' ? 0.8 : 0)
    }
    // седоки
    const o = f.o14 === 'walk' || f.o14 === 'hail' ? f.o14 : ''
    oWalk.root.visible = !!o
    if (o !== oSt) {
      oSt = o
      const my = cue.next()
      if (o === 'walk') {
        oWalk.place(85.6, 1.55, 90).set({ ...STAND, armL: ARMS.down, armR: ARMS.down, head: [0, 0, 0] })
        void oWalk.walkTo(88.2, 1.55, 0.8).then(() => {
          if (!cue.live(my)) return
          // вспомнил о пятистах рублях: хлопнул по карману
          void oWalk.pose({ armR: [30, -16, 100, -50], head: [0, 20, 0], bow: 8 }, 0.5)
        })
      } else if (o === 'hail') oWalk.place(88.4, 2.3, 110).set({ ...STAND, armR: [158, 20, 20, 0], armL: ARMS.down, head: [10, -8, 0] })
    }
    const inCab = !!cs && !o
    oCab.root.visible = inCab
    iCab.root.visible = inCab && (cs === 'morning' || cs === 'turn')
    // Остап в пролётке: к извозчику — расспрашивает; на рассвете — «богатый страдалец», понурый
    if (inCab) {
      if (cs === 'dawn') oCab.set({ sit: true, seat: C.seatY, turn: 90, bow: 22, head: [0, 26, 0], armL: ARMS.lap, armR: ARMS.lap })
      else if (cs === 'storozh' || cs === 'militia') oCab.set({ sit: true, seat: C.seatY, turn: 90, bow: 4, head: [-70, 0, 0], armL: ARMS.lap, armR: [70, 30, 30, 0] })
      else if (cs === 'morning' || cs === 'turn') oCab.set({ sit: true, seat: C.seatY, turn: 90, bow: 2, head: [cs === 'turn' ? -80 : -40, 0, 0], armL: ARMS.lap, armR: [50, -10, 60, -20] })
      else oCab.set({ sit: true, seat: C.seatY, turn: 90, bow: 4, head: [cs === 'phoenix' ? -60 : 0, 0, 0], armL: ARMS.lap, armR: [40, -10, 60, -20] })
      iCab.set({ sit: true, seat: C.seatY, turn: 90, bow: 4, head: [cs === 'turn' ? -70 : -30, -4, 0], armL: ARMS.lap, armR: ARMS.lap })
    }
    izv.set({ head: [cs === 'phoenix' || cs === 'hail' ? -40 : 0, 6, 0] })
    // фонари — только в ночь главы XIV
    want14 = !!cs || !!o
    applyLamps()
    storozh.root.visible = cs === 'storozh'
    milits.root.visible = cs === 'militia'
    // погоня на Кооперативной
    const ch = f.chase === 'run' || f.chase === 'beat' ? f.chase : ''
    if (ch !== chaseSt) {
      chaseSt = ch
      chaseT = clock
      pol.root.visible = dv.root.visible = !!ch
      if (ch === 'run') {
        pol.place(KOOP_X + 8.5, 1.3, -90).set({ ...STAND, bow: 18, armL: [60, 10, 70, 0], armR: [-30, -10, 60, 0], head: [0, -10, 0] })
        dv.place(KOOP_X + 12.0, 1.4, -90).set({ ...STAND, bow: 14, armR: [150, 10, 30, 0], armL: [-20, 6, 50, 0], head: [0, -6, 0] })
      } else if (ch === 'beat') {
        pol.place(KOOP_X - 0.5, 1.15, 70).set({ ...STAND, squat: true, bow: 34, armL: [150, 34, 130, 0], armR: [150, -34, 130, 0], head: [0, 24, 0] })
        dv.place(KOOP_X + 0.5, 1.4, -104).set({ ...STAND, bow: 4, armR: [160, 0, 30, 0], armL: [70, 10, 30, 0], head: [0, 16, 0] })
      }
    }
    snap()
  })
  // виды на говорящих — туда, где они (движок читает вид в момент показа строки)
  const P = new THREE.Vector3()
  const headAt = (d: Doll, view: View3D, o: { w?: number; h?: number; yaw?: number; dx?: number } = {}) => {
    d.root.updateMatrixWorld(true)
    d.head.getWorldPosition(P)
    view.at = [P.x + (o.dx ?? 0), P.y - 0.1, P.z]
    view.w = o.w ?? 1.6
    view.h = o.h ?? 1.2
    view.yaw = o.yaw ?? 0
    view.pitch = 6
  }
  const snap = () => {
    // пролётка ставится туда, куда едет (кадр берётся на место остановки)
    const stopX = cabSt === 'ride' ? cabX : cabGoal
    const keepX = C.root.position.x
    C.root.position.x = stopX
    C.root.updateMatrixWorld(true)
    for (const d of [izv, oCab, iCab]) if (d.root.visible) d.update(clock, 0)
    if (oWalk.root.visible) {
      oWalk.update(clock, 0)
      const gx = oSt === 'walk' ? 88.2 : oWalk.root.position.x
      const kx = oWalk.root.position.x
      oWalk.root.position.x = gx
      headAt(oWalk, views.ostap, { yaw: oSt === 'walk' ? 30 : -10 })
      oWalk.root.position.x = kx
    } else if (oCab.root.visible) headAt(oCab, views.ostap, { yaw: 42, w: 1.8, h: 1.35 })
    if (C.root.visible) {
      headAt(izv, views.izvozchik, { yaw: 40, w: 1.8, h: 1.35 })
      // «— Извозчик!» — в кадре и Остап на тротуаре, и подъезжающая пролётка
      views.cab14 = cabSt === 'hail' ? { at: [(88.4 + stopX) / 2 + 0.3, 1.6, 3.4], w: 6.4, h: 3.6, yaw: 4, pitch: 5 } : { at: [stopX + 0.2, 1.75, LANE14], w: 4.4, h: 2.9, yaw: 8, pitch: 6 }
    }
    if (iCab.root.visible) headAt(iCab, views.ipp, { yaw: 18 })
    C.root.position.x = keepX
    C.root.updateMatrixWorld(true)
  }
  views.night14 = { at: [87.4, 1.8, 2.4], w: 8.0, h: 4.6, pitch: 4 }
  views.phoenix14 = { at: [PHX.x0 + PHX.w / 2 + 0.6, 2.9, 2.2], w: 13, h: 6.4, pitch: 4 }
  views.ride14 = { at: [116, 2.6, 3.2], w: 17, h: 7.4, pitch: 4 }
  views.storozh = { at: [STOROZH_AT[0] + 0.5, 1.45, 2.8], w: 3.6, h: 2.5, yaw: -12, pitch: 5 }
  views.militia14 = { at: [MILITIA_AT[0] + 0.5, 1.5, 2.9], w: 3.8, h: 2.6, yaw: -10, pitch: 5 }
  views.marx14 = { at: [PLATE14[0] - 1.6, 2.2, 2.6], w: 6.4, h: 3.8, yaw: 6, pitch: 4 }
  views.plate14 = { at: [PLATE14[0], PLATE14[1], PLATE14[2] + 0.1], w: 1.9, h: 1.2, pitch: 2 }
  views.koop14 = { at: [KOOP_X + 4.5, 2.3, 3.0], w: 14, h: 6.4, pitch: 4 }
  views.chase14 = { at: [KOOP_X + 5.0, 1.3, 2.4], w: 9.0, h: 4.2, pitch: 5 }
  views.beat14 = { at: [KOOP_X + 0.1, 1.15, 1.8], w: 3.6, h: 2.4, yaw: 6, pitch: 6 }
  views.cab14 = { at: [CAB14.phoenix, 1.75, LANE14], w: 4.4, h: 2.9, yaw: 8, pitch: 6 }
  views.izvozchik = { at: [CAB14.phoenix + 0.3, 2.1, LANE14], w: 1.8, h: 1.35 }

  k.anim((t, dt) => {
    // пролётка едет к цели и останавливается
    if (C.root.visible) {
      const dx = cabGoal - cabX
      const vmax = cabSt === 'ride' ? 2.6 : cabSt === 'morning' || cabSt === 'turn' ? 2.2 : 1.6
      const want = Math.abs(dx) < 0.03 ? 0 : Math.sign(dx) * Math.min(vmax, Math.abs(dx) * 0.9 + 0.2)
      cabV += (want - cabV) * Math.min(1, dt * 2.5)
      if (Math.abs(dx) < 0.03) cabV = 0
      cabX += cabV * dt
      C.root.position.x = cabX
      dist += Math.abs(cabV) * dt
      rollCab(C, dist, Math.min(1, Math.abs(cabV) / 1.2))
      // извозчик понукает: вожжи
      izv.v.armR0 = 40 + (Math.abs(cabV) > 0.1 ? Math.sin(t * 5) * 6 : 0)
    }
    // Остап у «Феникса» негодует; на рассвете — понурый
    if (oCab.root.visible && cabSt === 'phoenix') oCab.v.armR0 = 40 + Math.max(0, Math.sin(t * 2.4)) * 50
    // сторож постукивает колотушкой; милиционер «долго пыжился»
    if (storozh.root.visible) storozh.v.armR2 = 40 + Math.max(0, Math.sin(t * 9)) * 30
    if (milits.root.visible) milits.v.bow = -6 + Math.sin(t * 0.8) * 3
    // погоня и расправа
    if (chaseSt === 'run' && pol.root.visible) {
      const age = t - chaseT
      const px = KOOP_X + 8.5 - Math.min(age * 3.2, 9.5)
      pol.root.position.x = px
      dv.root.position.x = px + 3.0 - Math.min(age * 0.25, 1.6)
      const s = Math.sin(t * 13)
      pol.v.legL0 = s * 34
      pol.v.legR0 = -s * 34
      pol.v.armL0 = 30 + s * 40
      pol.v.armR0 = 30 - s * 40
      dv.v.legL0 = -s * 30
      dv.v.legR0 = s * 30
      dv.v.armR0 = 150 + s * 15
      if (age > 3.2) {
        pol.v.legL0 = pol.v.legR0 = dv.v.legL0 = dv.v.legR0 = 0
      }
    } else if (chaseSt === 'beat' && pol.root.visible) {
      // «принялся его дубасить»; Полесов кричит «караул!» и «хам!»
      const hit = Math.max(0, Math.sin(t * 7))
      dv.v.armR0 = 160 - hit * 90
      dv.v.armR2 = 30 + hit * 30
      dv.v.bow = 4 + hit * 16
      pol.v.bow = 34 + Math.sin(t * 7 + 1) * 6
      pol.v.headZ = Math.sin(t * 7 + 0.5) * 8
      pol.say(0.3)
    }
  })
}

// ═══════════════════════════════════════════════════════════════════════════════════════════════
//  Глава XIX «Баллотировка по-европейски»: «Разошлись за полночь. Губернатор пошел провожать городского голову.
//  Оба шли преувеличенно ровно»; «— Па-апрашу со мной не острить! — закричал вдруг Чарушников на всю улицу»;
//  «Сияла звезда. Ночь была волшебна. На Второй Советской продолжался спор губернатора с городским головой».
//  Вторая Советская — за углом Кооперативной, вдоль дома с длинным балконом. Две куклы, фонарь и звезда —
//  строится после всего прежнего и видно только по флагам главы.
// ═══════════════════════════════════════════════════════════════════════════════════════════════

/** Где идут губернатор и городской голова: от угла Кооперативной вдоль дома с балконом. */
const GUB19 = { x0: SIDE2.x1 + 1.2, stop: SIDE2.x1 + 4.6, x1: SIDE2.x1 + 12.5, z: 1.45 }
/** Фонарь на Второй Советской. */
const LAMP19: P2 = [SIDE2.x1 + 5.6, CURB_Z - 0.32]

function chapter19(k: Kit, views: Record<string, View3D>): void {
  let clock = 0
  let ticked = false
  k.anim((t) => {
    clock = t
    ticked = true
  })
  const dya = doll(k, DYADYEV_OUT, GUB19.x0, GUB19.z - 0.3, { ...STAND })
  const cha = doll(k, CHARUSH_OUT, GUB19.x0 - 0.7, GUB19.z + 0.3, { ...STAND })
  for (const d of [dya, cha]) {
    d.root.visible = false
    d.root.position.y = WALK_H
  }
  k.talker('dyadyev', dya)
  k.talker('charush', cha)
  // фонарь на столбе: свет есть в сцене только в ночь главы XIX (появившись до «проявки», остаётся до смены сцены)
  const post = k.group(LAMP19[0], 0, LAMP19[1])
  {
    const iron = k.mat('#1e1c1a', { rough: 0.5, metal: 0.5 })
    k.cyl(0.05, 0.08, 3.6, iron, 0, WALK_H, 0, { parent: post, seg: 8 })
    k.box(0.05, 0.05, 0.62, iron, 0, WALK_H + 3.5, 0.28, { parent: post })
    const shade = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.16, 14, 1, true), k.mat('#2e3430', { rough: 0.5, metal: 0.4, side: THREE.DoubleSide }))
    shade.position.set(0, WALK_H + 3.42, 0.56)
    post.add(shade)
    k.ball(0.05, k.glow('#ffe6a8'), 0, WALK_H + 3.34, 0.56, { parent: post, cast: false })
  }
  post.visible = false
  const lampL = new THREE.PointLight('#ffd890', 0, 12, 1.4)
  lampL.position.set(LAMP19[0], WALK_H + 3.2, CURB_Z + 0.3)
  lampL.visible = false
  k.root.add(lampL)
  // «Сияла звезда»: большая звезда над крышами — свечение и лучи
  const star = k.group(SIDE2.x1 + 9, 23, -70)
  const starM = new THREE.SpriteMaterial({ map: softDisc('#fff6dc', 'sg-star19'), transparent: true, opacity: 0.95, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })
  const core = new THREE.Sprite(starM)
  core.scale.setScalar(2.4)
  star.add(core)
  const rays = [0, 1].map((i) => {
    const r = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDisc('#fffaf0', 'sg-ray19'), transparent: true, opacity: 0.8, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, rotation: i ? Math.PI / 2 : 0 }))
    r.scale.set(9, 0.5, 1)
    star.add(r)
    return r
  })
  star.visible = false
  let night = false
  let lit19 = false
  let want = false
  const applyLamp = () => {
    const on = night && want
    if (on) lit19 = true
    post.visible = on
    lampL.visible = lit19
    lampL.intensity = on ? 7 : 0
  }
  k.timed.push((t) => {
    night = t === 'night'
    applyLamp()
  })

  let st = ''
  let t0 = 0
  const cue = new Cue()
  /** Оба идут «преувеличенно ровно»: прямые как палки, руки по швам, подбородки вверх. */
  const stiff: Pose = { ...STAND, bow: -7, head: [0, -12, 0], armL: [6, 8, 8, 0], armR: [6, -8, 8, 0] }
  const enter = (s: string) => {
    const my = cue.next()
    t0 = clock
    for (const d of [dya, cha]) d.root.visible = !!s
    if (!s) return
    const pairAt = (x: number) => {
      dya.place(x + 0.35, GUB19.z - 0.25, 90)
      cha.place(x - 0.35, GUB19.z + 0.25, 90)
    }
    switch (s) {
      case 'walk':
        pairAt(ticked ? GUB19.x0 : GUB19.stop - 0.6)
        dya.set(stiff)
        cha.set(stiff)
        break
      case 'talk':
      case 'shout':
      case 'reply':
        // остановились посреди тротуара, лицом друг к другу (и вполоборота к зрителю)
        dya.place(GUB19.stop + 0.42, GUB19.z - 0.05, -118).set({ ...stiff, armL: ARMS.back, armR: [60, -20, 40, -10] })
        cha.place(GUB19.stop - 0.46, GUB19.z + 0.12, 112).set({ ...stiff, armL: [20, 10, 100, -60], armR: [132, -6, 72, 0] })
        if (s === 'shout') cha.set({ ...stiff, bow: -14, head: [0, -30, 0], armL: [150, 20, 30, 0], armR: [150, -20, 30, 0] })
        if (s === 'reply') dya.set({ ...stiff, armL: ARMS.back, armR: [90, -10, 40, 0], head: [0, -6, 0] })
        break
      case 'go':
        // спор продолжается: идут дальше, по Второй Советской, и машут руками
        pairAt(GUB19.stop)
        dya.set({ ...stiff, armR: [70, -20, 40, 0] })
        cha.set({ ...stiff, armR: [80, 20, 40, 0] })
        break
    }
    void my
  }
  k.flagHooks.push((f) => {
    const s = ['walk', 'talk', 'shout', 'reply', 'go'].includes(f.gub19 ?? '') ? f.gub19 : ''
    if (s !== st) {
      st = s
      enter(s)
    }
    star.visible = f.zv19 === '1' || !!s
    want = !!s
    applyLamp()
    aimAll()
  })
  const P = new THREE.Vector3()
  const headAt = (d: Doll, view: string, yaw: number) => {
    d.update(clock, 0)
    d.root.updateMatrixWorld(true)
    d.head.getWorldPosition(P)
    views[view] = { at: [P.x, P.y - 0.1, P.z], w: 1.6, h: 1.2, yaw, pitch: 6 }
  }
  const aimAll = () => {
    if (!dya.root.visible) return
    if (st === 'walk') {
      views.gub19 = { at: [(GUB19.x0 + GUB19.stop) / 2, 1.5, GUB19.z], w: 6.4, h: 4.0, yaw: -6, pitch: 5 }
      // реплики на ходу — камера на всю пару
      views.dyadyev = views.charush = views.gub19
      return
    }
    if (st === 'go') {
      views.gub19 = { at: [GUB19.stop + 4.0, 1.9, GUB19.z], w: 11, h: 5.5, yaw: -8, pitch: 5 }
      views.dyadyev = views.charush = views.gub19
      return
    }
    views.gub19 = { at: [GUB19.stop, 1.45, GUB19.z], w: 3.0, h: 2.1, yaw: 0, pitch: 5 }
    headAt(dya, 'dyadyev', -30)
    headAt(cha, 'charush', 30)
    if (st === 'shout') views.charush = { at: [GUB19.stop - 0.2, 1.9, GUB19.z], w: 6.0, h: 4.4, yaw: 14, pitch: 4 }
  }
  views.gub19 = { at: [(GUB19.x0 + GUB19.stop) / 2, 1.5, GUB19.z], w: 6.4, h: 4.0, yaw: -6, pitch: 5 }
  views.zvezda19 = { at: [SIDE2.x1 + 9, 15, -40], w: 22, h: 16, pitch: -8 }
  views.sov19 = { at: [PLATE2[0] + 2.6, 2.6, 1.8], w: 9, h: 5.4, yaw: -12, pitch: 4 }
  if (!views.dyadyev) views.dyadyev = { ...views.gub19 }
  if (!views.charush) views.charush = { ...views.gub19 }

  k.anim((t, dt) => {
    if (!dya.root.visible) return
    const age = t - t0
    // «преувеличенно ровно»: мелкие шаги, корпус не гнётся, лёгкий крен — и выправляются
    const sw = Math.sin(t * 1.3) * 1.6
    dya.v.lean = sw
    cha.v.lean = -sw * 1.2
    if (st === 'walk' || st === 'go') {
      const v = st === 'walk' ? 0.42 : 0.55
      const goal = st === 'walk' ? GUB19.stop - 0.6 : GUB19.x1
      const x = dya.root.position.x
      if (x < goal) {
        const dx = Math.min(goal - x, v * dt)
        dya.root.position.x += dx
        cha.root.position.x += dx
        const ph = t * 5.2
        dya.v.legL0 = Math.sin(ph) * 14
        dya.v.legR0 = -Math.sin(ph) * 14
        cha.v.legL0 = -Math.sin(ph) * 12
        cha.v.legR0 = Math.sin(ph) * 12
      } else {
        dya.v.legL0 = dya.v.legR0 = cha.v.legL0 = cha.v.legR0 = 0
      }
      if (st === 'go') {
        dya.v.armR0 = 70 + Math.sin(t * 2.4) * 24
        cha.v.armR0 = 80 + Math.sin(t * 2.0 + 1) * 30
        if (Math.sin(t * 1.7) > 0) cha.say(0.3)
        else dya.say(0.3)
      }
    } else if (st === 'shout') {
      cha.v.armL0 = 150 + Math.sin(t * 6) * 10
      cha.v.armR0 = 150 + Math.sin(t * 6 + 1) * 10
      cha.say(0.3)
    }
    void age
    // звезда мерцает
    const tw = 0.85 + Math.sin(t * 2.3) * 0.1 + Math.sin(t * 5.1) * 0.05
    core.scale.setScalar(2.4 * tw)
    rays.forEach((r, i) => (r.scale.set(9 * tw * (i ? 0.8 : 1), 0.5, 1)))
  })
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  // весенний полдень: солнце слева-спереди, мокрые крыши и мостовая блестят
  day: {
    sky: ['#8ea6b4', '#c8d2cc', '#ece4cc'],
    sun: { dir: [-0.42, 0.74, 0.52], color: '#fff2d6', power: 3.6 },
    hemi: { sky: '#dfe6e6', ground: '#7a6a54', power: 1.15 },
    fog: { color: '#dcd8c8', density: 0.0058 },
    exposure: 1.25,
    sat: 0.46,
    disc: { pos: [-120, 140, -220], r: 9, color: '#fff8e4', glow: 0.55 },
    clouds: { color: '#fffaf0', opacity: 0.55 },
    vignette: 0.32,
  },
  morning: {
    sky: ['#a6b4b8', '#d8d6c4', '#f0e4c8'],
    sun: { dir: [0.55, 0.42, 0.62], color: '#fff0d2', power: 3.0 },
    hemi: { sky: '#d5e0e4', ground: '#7a6a56', power: 1.1 },
    fog: { color: '#e2dac6', density: 0.011 },
    exposure: 1.27,
    sat: 0.42,
    disc: { pos: [140, 50, -220], r: 8, color: '#fff7de', glow: 0.6 },
    clouds: { color: '#fffaf0', opacity: 0.45 },
    vignette: 0.32,
  },
  // «Золотые битюги снова стали коричневыми. Брильянтовые капли холодели на лету» — закат слева
  evening: {
    sky: ['#3c4a5c', '#8a8c8a', '#e0a070'],
    sun: { dir: [-0.86, 0.22, 0.46], color: '#ffb478', power: 2.2 },
    hemi: { sky: '#8a98aa', ground: '#3a3028', power: 0.8 },
    fog: { color: '#a08a78', density: 0.011 },
    exposure: 1.25,
    sat: 0.5,
    clouds: { color: '#f0a878', opacity: 0.5 },
    lit: true,
    vignette: 0.52,
  },
  // гл. XIV: «Рассвет бледно осветил лицо богатого страдальца, так и не сумевшего развлечься»
  dawn: {
    sky: ['#3a4656', '#8a909a', '#d8c4a8'],
    sun: { dir: [0.78, 0.2, 0.55], color: '#e8d2b4', power: 1.6 },
    hemi: { sky: '#a4acb6', ground: '#3e3830', power: 0.95 },
    fog: { color: '#a8a8a6', density: 0.012 },
    exposure: 1.45,
    sat: 0.32,
    disc: { pos: [200, 14, -220], r: 8, color: '#ffe4c0', glow: 0.5 },
    vignette: 0.55,
  },
  // «под входящей в город луной»
  night: {
    sky: ['#04080c', '#0c151c', '#1e2c38'],
    sun: { dir: [0.4, 0.62, 0.68], color: '#a8bed4', power: 1.2 },
    hemi: { sky: '#40586e', ground: '#0c1014', power: 0.9 },
    fog: { color: '#0e1820', density: 0.012 },
    exposure: 1.55,
    sat: 0.3,
    disc: { pos: [60, 60, -220], r: 7, color: '#e2ecf2', glow: 0.45 },
    stars: 0.8,
    lit: true,
    ink: '#04070a',
    paper: '#cdd6dc',
    vignette: 0.68,
  },
}

const views: Record<string, View3D> = {
  wide: { at: [-152.5, 1.9, 3.6], w: 13.5, h: 6.6, yaw: 14, pitch: 3 },
  // A. окраина
  road: { at: [-152.5, 1.9, 3.6], w: 13.5, h: 6.6, yaw: 14, pitch: 3 },
  besp: { at: [STOP[0] - 1.05, 1.0, STOP[1] + 0.3], w: 1.5, h: 1.15 },
  ostap: { at: [STOP[0], 1.6, STOP[1]], w: 1.7, h: 1.25 },
  apple: { at: [STOP[0] - 0.5, 1.15, STOP[1] + 0.2], w: 2.3, h: 1.6, pitch: 6 },
  suit: { at: [STOP[0], 1.0, STOP[1]], w: 2.4, h: 2.35, yaw: -8 },
  scarf: { at: [STOP[0] + 0.02, 1.56, STOP[1] + 0.05], w: 0.8, h: 0.6, yaw: -10 },
  boots: { at: [STOP[0], 0.12, STOP[1] + 0.1], w: 0.95, h: 0.6, yaw: -12, pitch: 22 },
  astrolabe: { at: [STOP[0] - 0.12, 0.95, STOP[1] + 0.25], w: 0.75, h: 0.55, yaw: -14, pitch: 4 },
  // B. рынок
  market: { at: [-61, 2.4, -6], w: 25, h: 11 },
  row: { at: [-60.8, 1.0, -0.8], w: 6.6, h: 3.4 },
  stalls: { at: [-61, 1.6, -8.4], w: 15, h: 6 },
  agent: { at: [-63, 1.2, 0.2], w: 11, h: 4.6 },
  sale: { at: [OSTAP_ROW[0] + 0.5, 1.15, OSTAP_ROW[1] + 0.25], w: 3.0, h: 2.0, yaw: -24 },
  // C. улицы
  streets: { at: [12, 4.0, 1], w: 34, h: 14 },
  ugolok: { at: [24.2, 2.6, 1.2], w: 12.5, h: 6.4 },
  plate1: { at: [PLATE1[0] + 3.5, PLATE1[1] - 0.6, 1.0], w: 9, h: 4.5, yaw: 0 },
  plate2: { at: [PLATE2[0] - 0.3, 2.3, 1.6], w: 4.6, h: 3.4, yaw: -12 },
  lenskih: { at: [PLATE3[0] + 1.5, 2.6, 0], w: 12, h: 6.2, yaw: 8 },
  corner: { at: [SIDE3.x1 + 0.6, 1.3, 1.6], w: 6, h: 3.4 },
  gubplan: { at: [GUB.x0 + GUB.w / 2, 7.0, 0], w: 30, h: 15 },
  tigers: { at: [GUB.x0 + GUB.w / 2, 11.6, 0.6], w: 15.5, h: 5.2, pitch: -2 },
  tram: { at: [2, 3.5, -8], w: 14, h: 8, yaw: 0 },
  stargiko: { at: [6, 2.5, 2.2], w: 20, h: 8 },
  balcony: { at: [44, 4.5, 0.5], w: 18, h: 9 },
  pivnaya: { at: [75.5, 2.4, 1.2], w: 12, h: 5.4 },
  // ── гл. IX ── (виды на кукол следуют за ними)
  ipp: { at: [55, 1.6, 1], w: 1.7, h: 1.25 },
  water: { at: [17, 0.1, CURB_Z + 0.3], w: 3.2, h: 1.5, pitch: 18, yaw: -52 },
  capel: { at: [43.5, 6.3, 1.4], w: 5.2, h: 3.6, pitch: -4 },
  sparrows: { at: [24.6, 0.06, 5.35], w: 1.05, h: 0.62, pitch: 14 },
  roofs: { at: [14, 8.5, -8], w: 40, h: 15, pitch: 12 },
  bityug: { at: [0, 1.3, 7.4], w: 10, h: 4.4 },
  notices: { at: [21.0, 1.85, CURB_Z - 0.2], w: 1.25, h: 1.05 },
  army: { at: [2.2, 1.4, 4.4], w: 14, h: 6.2 },
  passers: { at: [31, 1.5, 2.4], w: 15, h: 6 },
  lane: { at: [-138, 1.5, 3.0], w: 13, h: 6, yaw: 8 },
  ice: { at: [-132.4, 0.25, 3.2], w: 4.4, h: 2.4, pitch: 28 },
  colors: { at: [26, 3.8, 0.5], w: 30, h: 10 },
  kalancha: { at: [16, 21, -38], w: 12, h: 17, pitch: 6 },
  rails: { at: [2, 0.3, -2.2], w: 4.4, h: 2.5, pitch: 22 },
  marx: { at: [110.5, 2.6, 0.5], w: 18, h: 7.6, yaw: 10 },
  glazier: { at: [ROUND[1][0], 1.4, ROUND[1][1]], w: 1.9, h: 1.4 },
  dandy: { at: [ROUND[1][0], 1.5, ROUND[1][1]], w: 1.7, h: 1.25 },
  kids: { at: [ROUND[1][0], 1.0, ROUND[1][1]], w: 2.6, h: 1.6 },
  neznak: { at: [FYO_STOP[0], 1.5, FYO_STOP[1]], w: 1.7, h: 1.25 },
  chair: { at: [FYO_STOP[0] - 0.36, 0.8, FYO_STOP[1]], w: 1.4, h: 1.1, yaw: -20 },
  tochil: { at: [TOCHIL_AT[0], 1.5, TOCHIL_AT[1]], w: 2.2, h: 1.6 },
  ludil: { at: [LUDIL_AT[0], 1.3, LUDIL_AT[1]], w: 2.0, h: 1.5 },
  gazet: { at: [GAZET_AT[0], 1.2, GAZET_AT[1]], w: 1.6, h: 1.2 },
  window: { at: [BAL2.x0 + 10.1, 5.0, 0.6], w: 4.4, h: 3.3, pitch: -6 },
  truck: { at: [111, 1.8, 6], w: 18, h: 7 },
  police: { at: [POLICE_AT[0], 1.5, POLICE_AT[1]], w: 1.8, h: 1.3 },
  grab: { at: [TUG_X + 0.65, 1.1, FYO_STOP[1]], w: 3.4, h: 2.3 },
  crowd3: { at: [TUG_X + 0.65, 1.1, FYO_STOP[1] + 0.6], w: 7, h: 3.8 },
  go: { at: [109.5, 1.3, 1.6], w: 12, h: 5.4 },
  shoes: { at: [SHINE[0] + 0.12, 0.2, SHINE[1] + 0.2], w: 1.3, h: 0.85, pitch: 16 },
  arm: { at: [SHINE[0] + 2, 1.3, 1.5], w: 2.6, h: 1.8 },
  phoenix: { at: [PHX.x0 + PHX.w / 2, 3.4, 0.8], w: 17, h: 7.4 },
  pioneers: { at: [12, 1.0, 5], w: 12, h: 5 },
  gubhome: { at: [GUB.x0 + GUB.w / 2, 2.0, 2.4], w: 11, h: 6 },
  victory: { at: [VICTORY[0], VICTORY[1], VICTORY[2]], w: 3.4, h: 3.8, pitch: -22 },
}

export const stargorod3d: Scene3D = {
  id: 'stargorod',
  title: 'Старгород',
  fov: 30,
  shadow: { center: [-147, 0, 1], size: 26 },
  cast: [
    OSTAP, BESPRIZORNY, AGENT, SLESAR, TRADER_OLD, TRADER_WOMAN, TRADER_BYVSHY, TRADER_BOOTS, STALLMAN, ...HOUSEWIVES, MUZHIK, TOWNSMAN, TOWNSWOMAN,
    // гл. IX
    IPPOLIT_BALD_COAT, FYODOR_COAT, OSTAP_VEST, GLAZIER, DANDY, SCHOOLBOY, PIONEER_GIRL, PIONEER_BOY, KRASNOARMEETS, MILITSIONER, TOCHILSHCHIK, LUDILSHCHIK, GAZETCHIK, CHISTILSHCHIK,
    // гл. XIV
    OSTAP_DANDY, IZVOZCHIK, STOROZH, POLESOV, DVORNIK5,
    // гл. XIX
    DYADYEV_OUT, CHARUSH_OUT,
  ],
  beasts: [BITYUG, { kind: 'horse', coat: '#7a5a3a', mane: '#2a1e14' }, { kind: 'horse', coat: '#c8b89a', mane: '#6a5a44' }, CAB_HORSE],
  defaultTime: 'day',
  times,
  build(k) {
    placeA(k)
    placeB(k)
    const fig = placeC(k)
    people(k, views)
    // капель со стрех: губплан, Старгико, столовая, дом с балконом, деревянные дома окраины
    const spots: V3[] = []
    const H = GUB.plinth + GUB.h1 + GUB.h2
    for (let i = 0; i < 14; i++) spots.push([GUB.x0 + 0.8 + i * 1.66, H - 0.45, 0.58])
    for (let i = 0; i < 8; i++) spots.push([SIDE1.x1 + 0.6 + i * 1.5, 0.35 + 6.6 - 0.25, 0.45])
    for (let i = 0; i < 8; i++) spots.push([18.6 + i * 1.45, 0.4 + 6.6 - 0.25, 0.45])
    for (let i = 0; i < 10; i++) spots.push([SIDE2.x1 + 0.6 + i * 1.5, 7.0, 1.15])
    for (let i = 0; i < 6; i++) spots.push([-152 + i * 1.1, 3.0, 0.6])
    for (let i = 0; i < 7; i++) spots.push([-142.2 + i * 1.15, 3.0, 0.6])
    capel(k, spots, WALK_H + 0.01)
    // гл. IX — после всего прежнего
    placeD(k)
    chapter9(k, views, fig)
    // гл. XIV — после всего прежнего
    chapter14(k, views)
    // гл. XIX — после всего прежнего
    chapter19(k, views)
    cameraRig(k, times, { refDist: 30, refZ: 2, shadowCenter: [-147, 0, 1], follow: true, followZ: -2 })
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(stargorod3d.hotspots)) k.ball(0.03, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
  },
  views,
  hotspots: {
    apple: [STOP[0] + 0.3, 0.98, STOP[1] + 0.15],
    scarf: [STOP[0] + 0.02, 1.55, STOP[1] + 0.12],
    boots: [STOP[0] - 0.04, 0.08, STOP[1] + 0.12],
    astrolabe: [STOP[0] - 0.25, 0.8, STOP[1] + 0.2],
    plate1: [PLATE1[0], PLATE1[1], PLATE1[2] + 0.05],
    plate2: [PLATE2[0], PLATE2[1], PLATE2[2] + 0.05],
    stalls: [STALL_X[1], 2.2, STALL_Z + 1.0],
    // гл. IX
    notices: [21.0, 1.85, CURB_Z - 0.2],
    gubplan: [GUB.x0 + GUB.w / 2, GUB.plinth + GUB.h1 + GUB.h2 + 1.0, 1.3],
    rails: [2.76, 0.04, 0.4],
    chair: [FYO_STOP[0] - 0.36, 0.85, FYO_STOP[1] + 0.05],
    shoes: [SHINE[0] + 0.05, 0.08, SHINE[1] + 0.12],
    // гл. XIV
    phoenix14: [PHX.x0 + PHX.w / 2, 4.05, 0.3],
    marx14: [PLATE14[0], PLATE14[1], PLATE14[2] + 0.06],
  },
}

