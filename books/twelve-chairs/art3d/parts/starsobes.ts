// 2-й дом Старсобеса изнутри (глава VIII «Голубой воришка») — бывший особняк Воробьянинова в разрезе.
// Часть декорации sobes (art3d/sobes.ts): стоит при x ≥ 146, далеко от улицы и двора главы V.
//
// Дом разрезан вдоль фасада, как кукольный домик: зритель стоит со стороны двора (+Z) и смотрит на улицу (−Z).
// Задняя стена каждой комнаты — уличный фасад изнутри: высокие окна бельэтажа с фрамугами, «тяжелая дубовая дверь»
// посредине (снаружи над ней балкон — здесь из верхней площадки выходит балконная дверь). То, что стало с комнатами
// гостиной из воспоминания (memory.ts): тот же «утюженный мрамор» — и на нём «приказы по дому № 2 Старсобеса».
//
//   Нижний этаж, слева направо:
//     кухня — «большой бельевой котел», в котором «варилась каша»; «Была только табуретка, на которой сидел повар
//       в переднике и колпаке из туальденора»; бочка, из которой «прямо руками выкапывали ... кислую капусту»;
//     коридор с черной лестницей наверх и «чуланчиками» под ней; на стене — «Красный жестяной конус» огнетушителя
//       «Эклер» на «ржавом гвозде»;
//     вестибюль — «Вверх двумя маршами вела дубовая лестница с лаковыми некогда ступенями. Теперь в ней торчали
//       только кольца, а медных прутьев ... не было»; на дубовой двери — «могучий прибор»;
//     столовая — общий стол, садовые скамейки, лозунги Александра Яковлевича, «стоявший в углу на мытом паркете
//       громкоговоритель»;
//     квартира завхоза — обед: «бутылку зубровки, домашние грибки, форшмак из селедки, украинский борщ ...,
//       курицу с рисом и компот из сушеных яблок»; конторка, на которой Альхен ведёт книги.
//   Бельэтаж:
//     спальня старух — «койки, устланные ворсистыми ... одеялами», на них выткано «Ноги»; «Под кроватями стояли
//       сундучки, выдвинутые ... ровно на одну треть»;
//     площадка черной лестницы и лаз на чердак;
//     верх вестибюля — площадка парадной лестницы, балконная дверь;
//     комната кружков — «светлой и просторной»: «стол, две садовые скамейки на железных ногах (на спинке одной из них
//       было глубоко вырезано имя «Коля») и рыжая фисгармония»; лозунг «Духовой оркестр — путь к коллективному
//       творчеству», «простершись от окна до окна»;
//     красный уголок — графин, «чайные жестяные кружки», пустое место, где стоял стул;
//     комната «сирот» — братьев Альхена и Паши Эмильевича («у них тоже были казенные постели»).
//   Чердак — стропила и дымоходы («входя во все детали ... расположения дымоходов»).
//   Двери — все «пружинами самых разнообразных систем»: штанги, «духовые пружины с медными цилиндрическими насосами»,
//   «приборы на блоках со спускающимися увесистыми дробовыми мешочками».
// Снаружи (места главы V): Остап у парадной двери (o8=door, out) и во дворе — Паша Эмильевич выносит стул
// «с черного хода» перекупщику (vision=sold).
//
// Время: inside — день, солнце со стороны улицы светит в окна (для улицы и двора — day).
// Флаги (глава VIII):
//   o8     = door | vest | stairs | choirdoor | ask | hand | look | slogan | front | orders | bed | walk | kitchen |
//            sniff | eclair | test | hang | leave | attic | ladder | cabbage | dinner | bow | toast | thank | red |
//            girls | pasha | bribe | exit | kick | out                  — Остап (в голубом жилете)
//   alk    = office | pair | greet | conduct | hand | shy | guide | front | orders | bed | walk | kitchen | eclair |
//            shock | leave | attic | push | shrug | dinner | toast | red | search | run | fight | bribe — Альхен
//   sash   = paint | dinner | laugh                                    — Сашхен
//   bab    = greet | choir | leave | band | bow | flee | carry | eat | gossip | float | search | girls | wash — старухи
//            (band — видение: старухи с трубами проданной духовой капеллы)
//   yak    = eat | rise | orphans | cabbage | search | isidor | run | fight — четыре Яковлевича и Паша Эмильевич
//   pasha  = search | stomp | talk | go | back | sold                  — Паша Эмильевич отдельно от братьев
//   povar  = stool | stand | corridor | capoff                         — повар
//   eclair = test | sing | burst | dead                                — огнетушитель (без флага — висит молча)
//   vision = chair (стул, которого нет) | sold (двор: стул выносят перекупщику); radio = on | rumble — громкоговоритель
//   гремит; bowls=1 — миски на столе; dinner=1 — обед у завхоза; isidor=down — Исидора повалила пенная струя;
//   foam=1 — пена на полу коридора.
// Эффекты: blush (Альхен краснеет — «Сначала запылал подбородок, потом лоб и щеки»), smell (чад подгоревшей каши),
//   slam (двери захлопываются, противовесы падают), shake (дрожит весь дом), burst (пенная струя), kick (толчок
//   двери в полторы тонны), radio (громкоговоритель подпрыгивает).
// Говорящие: ostap, alkhen, pasha, star1–star3 (виды — за куклами), radio — громкоговоритель.

import * as THREE from 'three'
import type { TimePreset, View3D } from '../../../../src/stage3d/diorama'
import { ARMS, doll, type Doll, type Pose } from '../../../../src/stage3d/doll'
import type { Flags, Kit, V3 } from '../../../../src/stage3d/kit'
import { canvasTex, chintz, cloth, ensureDrawn, planks, plaster, speckle, stains, wallpaper } from '../../../../src/stage3d/textures'
import { ALKHEN, OSTAP_VEST, STARUKHI } from '../cast'
import { AFANASY, ISIDOR, KIRILL, KOKUSHKINA, OLEG, PASHA, PEREKUP, POVAR, SASHKHEN, STARUHA_SHAWL, STARUHA_TALL, STARUHA_TINY, TOILE } from '../cast/ch08'
import { hole, rep, sash, slab, tm, wallX, wallZ } from './cutaway'
import { chairMats, gambsChair, type ChairMats } from './gambs'
import { seatLegs } from './luggage'
import { drape, marbleTex, rect, rod, soft, taper, type P2 } from './shapes'
import { brickTex, clamp, fitText, SANS, SERIF, turnTo } from './town'

const D2R = Math.PI / 180

// ───────────── размеры ─────────────

/** Перегородки, торцевые стены, фасадная стена (толщина); внутренняя грань фасада; срез. */
const T = 0.3
const TO = 0.5
const TB = 0.6
const ZB = -5.2
const ZF = 1.4
/** Потолок нижнего этажа, пол бельэтажа, потолок бельэтажа, пол чердака, конёк. */
const H1 = 3.8
const Y2 = 4.1
const H2 = 8.4
const YA = 8.7
const RIDGE = 11.2
/** Наружные грани торцов; конёк вальмовой крыши — от RL до RR. */
const XL = 145.5
const XR = 175.2
const RL = 152.7
const RR = 168.0

/** Комнаты: внутренние грани по X. */
const R = {
  kit: [146.0, 151.4],
  cor: [151.7, 154.1],
  hall: [154.4, 161.0],
  din: [161.3, 167.8],
  alk: [168.1, 174.7],
  bed: [146.0, 151.4],
  circ: [161.3, 166.9],
  red: [167.2, 170.6],
  orph: [170.9, 174.7],
} as const

/** Окна фасада: оси по X; нижний этаж и бельэтаж. */
const WIN1 = { w: 1.15, y0: 0.75, y1: 2.85, xs: [147.9, 150.3, 163.0, 166.1, 169.9, 172.9] }
const WIN2 = { w: 1.25, y0: Y2 + 0.72, y1: Y2 + 3.32, xs: [147.9, 150.3, 152.95, 162.3, 165.9, 168.9, 172.8] }
/** Окно над парадной лестницей, балконная дверь, дубовая дверь (с фрамугой). */
const HWIN = { x: 157.2, w: 1.25, y0: 5.35, y1: 7.6 }
const BALC = { x: 159.7, w: 1.3, y0: Y2, y1: Y2 + 3.2 }
const OAK = { x0: 158.85, x1: 160.55, h: 2.45, top: 3.05 }

/** Парадная лестница: первый марш вдоль левой стены (к улице), площадка, второй марш вдоль фасада. */
const ST = { n: 13, g: 0.3077, r: 2.05 / 13, x0: 154.4, x1: 155.6, zf: 0.0, zb2: ZB, zf2: -4.0, xs2: 155.6 }
const LAND1 = { x0: 154.4, x1: 155.6, z0: ZB, z1: ST.zf - 12 * ST.g, y: 2.05 }
const LAND2 = { x0: 155.6 + 12 * ST.g, x1: 161.0, z0: ZB, z1: -3.6, y: Y2 }
/** Черная лестница в коридоре: крутая, вдоль левой стены, к площадке у фасада. */
const BS = { x0: 151.7, x1: 152.6, z0: 0.9, z1: -3.7, n: 22 }
const BLAND = { x0: 151.7, x1: 154.1, z0: ZB, z1: -3.7 }
/** Чердачная лестница с площадки к лазу. */
const HATCH = { x: 153.5, z: -4.75 }

/** Двери в перегородках: x — внутренняя (левая) грань стены, z0…z1, y0, высота, куда открывается, прибор. */
type DoorDef = { x: number; z0: number; z1: number; y: number; h: number; into: 1 | -1; spring: 'bar' | 'pneu' | 'pulley' | 'complex'; open: number }
const DOORS: Record<string, DoorDef> = {
  kit: { x: 151.4, z0: -5.0, z1: -3.95, y: 0, h: 2.3, into: 1, spring: 'bar', open: 64 },
  hall: { x: 154.1, z0: 0.25, z1: 1.15, y: 0, h: 2.25, into: 1, spring: 'bar', open: 70 },
  din: { x: 161.0, z0: -2.1, z1: -1.0, y: 0, h: 2.3, into: 1, spring: 'pneu', open: 72 },
  alk: { x: 167.8, z0: -2.5, z1: -1.4, y: 0, h: 2.3, into: 1, spring: 'pulley', open: 70 },
  bed: { x: 151.4, z0: -5.0, z1: -3.95, y: Y2, h: 2.3, into: -1, spring: 'bar', open: 66 },
  circ: { x: 161.0, z0: -5.0, z1: -3.9, y: Y2, h: 2.3, into: 1, spring: 'pneu', open: 62 },
  red: { x: 166.9, z0: -2.1, z1: -1.0, y: Y2, h: 2.3, into: 1, spring: 'bar', open: 28 },
  orph: { x: 170.6, z0: -2.1, z1: -1.0, y: Y2, h: 2.3, into: 1, spring: 'complex', open: 68 },
}

/** Мебель и места. */
const RANGE = { x0: 146.0, x1: 147.1, z0: -4.4, z1: -2.0, h: 0.82 }
const BOILER = { x: 146.6, z: -3.2, r: 0.42, h: 0.6 }
const STOOL: P2 = [148.1, -1.5]
const BARREL: P2 = [150.25, -1.5]
const ECLAIR = { x: 153.35, y: 1.62, z: ZB + 0.03 }
const DTABLE = { x: 164.55, z0: -4.0, z1: -0.4, w: 0.9, h: 0.76 }
const RADIO: V3 = [167.2, 0, -4.65]
const CHOIR: P2 = [164.1, -2.1]
const HARM = { x: 164.1, z: -4.78 }
const COTS_BED = [147.25, 148.55, 149.85]
const COTS_ORPH = [171.5, 172.75, 174.0]
const COT = { w: 0.82, l: 1.95 }
const RTABLE: P2 = [168.9, -3.35]
const SPOT: P2 = [167.95, -3.35]
const ATABLE: P2 = [171.5, -2.1]
const DESK: P2 = [169.3, -3.4]

/** Улица и двор (главы V): парадная дверь, чёрный ход. */
const FRONT = { x: 0.0, z: 0.86, step: 0.26, walk: 0.12 }
const BACKDOOR = { x: 65.0, z: 0.75, y: 1.5 }

// ───────────── фактуры ─────────────

/** Повтор фактуры на самой фактуре — один материал на всю сцену. */
function once<T>(k: Kit, key: string, make: () => T): T {
  let m = cacheOf.get(k)
  if (!m) cacheOf.set(k, (m = new Map()))
  if (!m.has(key)) m.set(key, make())
  return m.get(key) as T
}
const cacheOf = new WeakMap<Kit, Map<string, unknown>>()

/** Затёртый паркет «в ёлочку»: мытый, выцветший; где стоял стул — светлее. */
function parquetTex(): THREE.CanvasTexture {
  return canvasTex('sb8-parquet', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#8c6a46'
    ctx.fillRect(0, 0, w, h)
    const s = 32
    for (let y = -s; y < h + s; y += s / 2)
      for (let x = -s; x < w + s; x += s) {
        const k = 0.82 + rnd() * 0.24
        ctx.save()
        ctx.translate(x + ((y / (s / 2)) % 2) * (s / 2), y)
        ctx.rotate(((y / (s / 2)) % 2 ? 1 : -1) * Math.PI * 0.25)
        ctx.fillStyle = `rgb(${Math.round(168 * k)},${Math.round(126 * k)},${Math.round(80 * k)})`
        ctx.fillRect(-s * 0.36, -s * 0.12, s * 0.72, s * 0.24)
        ctx.strokeStyle = 'rgba(40,24,10,0.45)'
        ctx.lineWidth = 1
        ctx.strokeRect(-s * 0.36, -s * 0.12, s * 0.72, s * 0.24)
        ctx.restore()
      }
    // вымыто тряпкой — разводы, вытертые проходы
    stains(ctx, w, h, rnd, 16, 0.2, 0.6)
    speckle(ctx, w, h, rnd, 2500, 0.1)
  })
}

/** Пол вестибюля: метлахская плитка, выбитая и затоптанная. */
function tilesTex(): THREE.CanvasTexture {
  return canvasTex('sb8-tiles', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#5a4e44'
    ctx.fillRect(0, 0, w, h)
    const s = 32
    for (let y = 0; y < h; y += s)
      for (let x = 0; x < w; x += s) {
        const dark = ((x + y) / s) % 2 === 1
        const k = 0.86 + rnd() * 0.2
        ctx.fillStyle = dark ? `rgb(${Math.round(92 * k)},${Math.round(70 * k)},${Math.round(56 * k)})` : `rgb(${Math.round(196 * k)},${Math.round(184 * k)},${Math.round(160 * k)})`
        ctx.fillRect(x + 1, y + 1, s - 2, s - 2)
        if (rnd() < 0.08) {
          // выбитая плитка
          ctx.fillStyle = 'rgba(60,48,38,0.85)'
          ctx.fillRect(x + 2, y + 2, s - 4, s - 4)
        }
      }
    stains(ctx, w, h, rnd, 18, 0.3, 0.2)
    speckle(ctx, w, h, rnd, 3000, 0.16)
  })
}

/** Дубовые ступени «с лаковыми некогда ступенями»: посредине, где лежал ковёр, светлая дорожка. */
function treadTex(): THREE.CanvasTexture {
  return canvasTex('sb8-tread', 256, 128, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#4a2e18'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 70; i++) {
      ctx.strokeStyle = `rgba(${20 + rnd() * 30},${10 + rnd() * 16},0,0.35)`
      ctx.beginPath()
      const y = rnd() * h
      ctx.moveTo(0, y)
      ctx.bezierCurveTo(w * 0.3, y + (rnd() - 0.5) * 8, w * 0.7, y + (rnd() - 0.5) * 8, w, y + (rnd() - 0.5) * 6)
      ctx.stroke()
    }
    const g = ctx.createLinearGradient(w * 0.14, 0, w * 0.86, 0)
    g.addColorStop(0, 'rgba(176,136,92,0)')
    g.addColorStop(0.08, 'rgba(176,136,92,0.55)')
    g.addColorStop(0.92, 'rgba(176,136,92,0.55)')
    g.addColorStop(1, 'rgba(176,136,92,0)')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    // лак по краям — блестящий, тёмный, в царапинах
    for (let i = 0; i < 40; i++) {
      ctx.strokeStyle = `rgba(230,200,150,${0.08 + rnd() * 0.12})`
      ctx.beginPath()
      const x = rnd() < 0.5 ? rnd() * w * 0.16 : w - rnd() * w * 0.16
      ctx.moveTo(x, rnd() * h)
      ctx.lineTo(x + (rnd() - 0.5) * 20, rnd() * h)
      ctx.stroke()
    }
    speckle(ctx, w, h, rnd, 1500, 0.15)
  })
}

/** Белые изразцы голландской печи с синим угловым узором. */
function stoveTex(): THREE.CanvasTexture {
  return canvasTex('sb8-stove', 128, 128, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#9a9488'
    ctx.fillRect(0, 0, w, h)
    const s = 32
    for (let y = 0; y < h; y += s)
      for (let x = 0; x < w; x += s) {
        const g = ctx.createRadialGradient(x + s * 0.4, y + s * 0.35, 2, x + s / 2, y + s / 2, s * 0.75)
        g.addColorStop(0, '#f4f0e6')
        g.addColorStop(1, '#d6d0c2')
        ctx.fillStyle = g
        ctx.fillRect(x + 1.5, y + 1.5, s - 3, s - 3)
        ctx.strokeStyle = '#4a6a8a'
        ctx.lineWidth = 1.6
        for (const [cx, cy] of [
          [x + 1.5, y + 1.5],
          [x + s - 1.5, y + 1.5],
          [x + 1.5, y + s - 1.5],
          [x + s - 1.5, y + s - 1.5],
        ]) {
          ctx.beginPath()
          ctx.arc(cx, cy, 7, 0, Math.PI * 2)
          ctx.stroke()
        }
      }
    stains(ctx, w, h, rnd, 6, 0.2, 0.3)
  })
}

/** Ворсистое, «как собачья шерсть», одеяло. */
function woolTex(): THREE.CanvasTexture {
  return canvasTex('sb8-wool', 128, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#6e6052'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 3200; i++) {
      const x = rnd() * w
      const y = rnd() * h
      const a = rnd() * Math.PI
      ctx.strokeStyle = `rgba(${rnd() < 0.5 ? '40,32,24' : '150,136,116'},${0.2 + rnd() * 0.3})`
      ctx.beginPath()
      ctx.moveTo(x, y)
      ctx.lineTo(x + Math.cos(a) * 4, y + Math.sin(a) * 4)
      ctx.stroke()
    }
    // две полосы поперёк
    for (const y of [h * 0.1, h * 0.9]) {
      ctx.fillStyle = 'rgba(40,30,22,0.45)'
      ctx.fillRect(0, y, w, 6)
    }
  })
}

/** Край одеяла, на котором «фабричным способом было выткано слово «Ноги»». */
function nogiTex(): THREE.CanvasTexture {
  return canvasTex('sb8-nogi', 256, 96, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#6e6052'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 2600; i++) {
      const x = rnd() * w
      const y = rnd() * h
      ctx.fillStyle = `rgba(${rnd() < 0.5 ? '40,32,24' : '150,136,116'},${0.2 + rnd() * 0.3})`
      ctx.fillRect(x, y, 1 + rnd() * 2, 1)
    }
    fitText(ctx, 'НОГИ', w / 2, h * 0.52, 62, w * 0.8, { color: '#241a12', weight: 700, ls: 0.25 })
    // ткацкая «ступенька» по краям букв
    for (let i = 0; i < 400; i++) {
      ctx.fillStyle = 'rgba(110,96,82,0.6)'
      ctx.fillRect(rnd() * w, rnd() * h, 2, 1)
    }
  })
}

/** Мышиный туальденор с белыми буквами (лозунг Александра Яковлевича). */
function sloganTex(key: string, lines: string[], o: { color?: string; red?: number[]; border?: boolean } = {}): THREE.CanvasTexture {
  return canvasTex(`sb8-slogan:${key}`, 512, 160, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#8a8780'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < w; i += 3) {
      ctx.fillStyle = `rgba(0,0,0,${0.03 + rnd() * 0.04})`
      ctx.fillRect(i, 0, 1, h)
    }
    if (o.border) {
      // Александра Яковлевна — «художественно»: кайма с завитками
      ctx.strokeStyle = 'rgba(240,236,226,0.85)'
      ctx.lineWidth = 3
      ctx.strokeRect(10, 10, w - 20, h - 20)
      for (let x = 24; x < w - 20; x += 36) {
        ctx.beginPath()
        ctx.arc(x, 18, 4, 0, Math.PI)
        ctx.arc(x, h - 18, 4, Math.PI, 0)
        ctx.stroke()
      }
    }
    const n = lines.length
    lines.forEach((l, i) => {
      const y = h * ((i + 1) / (n + 1))
      fitText(ctx, l, w / 2, y, n > 2 ? 34 : 44, w * 0.86, { color: o.red?.includes(i) ? '#b8261a' : (o.color ?? '#f2eee4'), weight: 700, ls: 0.06 })
    })
    stains(ctx, w, h, rnd, 6, 0.18, 0.4)
  })
}

/** Приказ по дому № 2 Старсобеса: машинопись, подпись, печать. */
function orderTex(i: number): THREE.CanvasTexture {
  return canvasTex(`sb8-order:${i}`, 128, 176, (ctx, w, h, rnd) => {
    ctx.fillStyle = ['#e6dfcc', '#ddd5bf', '#e9e2d2'][i % 3]
    ctx.fillRect(0, 0, w, h)
    fitText(ctx, 'ПРИКАЗ', w / 2, 18, 15, w * 0.7, { color: '#2a2420', weight: 700, ls: 0.12 })
    fitText(ctx, `№ ${[14, 27, 31, 40, 52][i % 5]} по дому № 2`, w / 2, 34, 9, w * 0.8, { color: '#2a2420', weight: 500, font: SERIF })
    ctx.fillStyle = '#3a3430'
    for (let y = 48; y < h - 34; y += 7) {
      let x = 12 + (y === 48 ? 10 : 0)
      while (x < w - 14) {
        const lw = 4 + rnd() * 14
        ctx.fillRect(x, y, Math.min(lw, w - 14 - x), 2)
        x += lw + 3
      }
    }
    ctx.strokeStyle = '#2a2a44'
    ctx.lineWidth = 1.2
    ctx.beginPath()
    ctx.moveTo(70, h - 20)
    ctx.bezierCurveTo(80, h - 32, 90, h - 10, 112, h - 24)
    ctx.stroke()
    ctx.strokeStyle = 'rgba(120,60,140,0.55)'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.arc(36, h - 22, 13, 0, Math.PI * 2)
    ctx.stroke()
    stains(ctx, w, h, rnd, 4, 0.2, 0.3)
  })
}

/** «Коля», глубоко вырезанное на спинке садовой скамейки. */
function kolyaTex(): THREE.CanvasTexture {
  return canvasTex('sb8-kolya', 256, 40, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#5f6a4c'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 30; i++) {
      ctx.strokeStyle = `rgba(30,34,22,${0.2 + rnd() * 0.2})`
      ctx.beginPath()
      const y = rnd() * h
      ctx.moveTo(0, y)
      ctx.lineTo(w, y + (rnd() - 0.5) * 4)
      ctx.stroke()
    }
    // вырезано ножом: светлое дерево в глубине и тёмный край
    ctx.font = `italic 700 30px ${SERIF}`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.lineWidth = 5
    ctx.strokeStyle = '#2a2418'
    ctx.strokeText('Коля', w / 2, h / 2 + 1)
    ctx.fillStyle = '#c8a878'
    ctx.fillText('Коля', w / 2, h / 2 + 1)
  })
}

/** Наклейка огнетушителя «Эклер» на красной жести. */
function eclairTex(): THREE.CanvasTexture {
  return canvasTex('sb8-eclair', 256, 128, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#b02818'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#efe6cc'
    ctx.beginPath()
    ctx.ellipse(w / 2, h * 0.52, w * 0.085, h * 0.2, 0, 0, Math.PI * 2)
    ctx.fill()
    fitText(ctx, 'ЭКЛЕР', w / 2, h * 0.47, 16, w * 0.15, { color: '#8a1a10', weight: 700, ls: 0.06 })
    fitText(ctx, 'пеногон', w / 2, h * 0.6, 9, w * 0.14, { color: '#3a2a20', weight: 500, font: SERIF })
    // ржавчина и вмятины
    for (let i = 0; i < 30; i++) {
      ctx.fillStyle = `rgba(${rnd() < 0.5 ? '70,30,12' : '40,16,8'},${0.2 + rnd() * 0.3})`
      ctx.beginPath()
      ctx.ellipse(rnd() * w, rnd() * h, 2 + rnd() * 8, 1 + rnd() * 4, rnd() * 3, 0, Math.PI * 2)
      ctx.fill()
    }
  })
}
/** Наклейка — к зрителю (развёртка тела вращения начинается сзади). */
function eclairMap(): THREE.CanvasTexture {
  const t = eclairTex()
  t.wrapS = THREE.RepeatWrapping
  t.offset.x = 0.5
  return t
}

/** Клавиатура фисгармонии. */
function keysTex(): THREE.CanvasTexture {
  return canvasTex('sb8-keys', 256, 32, (ctx, w, h) => {
    ctx.fillStyle = '#e8e0cc'
    ctx.fillRect(0, 0, w, h)
    const n = 28
    ctx.strokeStyle = '#6a5a44'
    for (let i = 0; i <= n; i++) {
      ctx.beginPath()
      ctx.moveTo((i * w) / n, 0)
      ctx.lineTo((i * w) / n, h)
      ctx.stroke()
    }
    ctx.fillStyle = '#1e1814'
    for (let i = 0; i < n; i++) if (![2, 6].includes(i % 7)) ctx.fillRect(((i + 0.68) * w) / n, 0, (w / n) * 0.6, h * 0.6)
  })
}

/** Дом напротив — его видно в окна. */
function streetTex(): THREE.CanvasTexture {
  return canvasTex('sb8-street', 1024, 256, (ctx, w, h, rnd) => {
    const sky = ctx.createLinearGradient(0, 0, 0, h)
    sky.addColorStop(0, '#dfe2da')
    sky.addColorStop(1, '#efe8d6')
    ctx.fillStyle = sky
    ctx.fillRect(0, 0, w, h)
    let x = -20
    let i = 0
    while (x < w) {
      const hw = 150 + rnd() * 140
      const hh = 120 + rnd() * 70
      const c = ['#d8cba8', '#c9bc9c', '#d6c6b0', '#bfb59c'][i % 4]
      ctx.fillStyle = c
      ctx.fillRect(x, h - hh, hw, hh)
      ctx.fillStyle = '#8a7e6a'
      ctx.fillRect(x - 4, h - hh - 8, hw + 8, 9)
      // окна
      for (let wy = h - hh + 22; wy < h - 30; wy += 50)
        for (let wx = x + 18; wx < x + hw - 26; wx += 38) {
          ctx.fillStyle = '#5a6066'
          ctx.fillRect(wx, wy, 18, 28)
          ctx.fillStyle = '#efe8d8'
          ctx.fillRect(wx + 8, wy, 2, 28)
        }
      x += hw + 6
      i++
    }
    // тополя
    for (let t = 0; t < 5; t++) {
      const tx = rnd() * w
      ctx.fillStyle = 'rgba(80,70,56,0.6)'
      ctx.fillRect(tx, h * 0.3, 4, h * 0.7)
      for (let b = 0; b < 30; b++) {
        ctx.strokeStyle = 'rgba(80,70,56,0.4)'
        ctx.beginPath()
        const by = h * 0.3 + rnd() * h * 0.5
        ctx.moveTo(tx + 2, by)
        ctx.lineTo(tx + 2 + (rnd() - 0.5) * 50, by - 10 - rnd() * 30)
        ctx.stroke()
      }
    }
    ctx.fillStyle = '#9a9284'
    ctx.fillRect(0, h - 12, w, 12)
  })
}

/** Стенная газета красного уголка: колонки заметок, рисунок, красная полоса. */
function gazetaTex(): THREE.CanvasTexture {
  return canvasTex('sb8-gazeta', 192, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#e4dcc6'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#b02818'
    ctx.fillRect(8, 8, w - 16, 30)
    ctx.fillStyle = '#efe6cc'
    for (let x = 18; x < w - 20; x += 13) ctx.fillRect(x, 17, 8, 12)
    ctx.fillStyle = '#3a3430'
    for (let c = 0; c < 2; c++)
      for (let y = 52; y < h - 16; y += 6) {
        if (c === 1 && y > 60 && y < 120) continue
        ctx.fillRect(12 + c * 90, y, 76 - (rnd() * 18) * (y % 30 === 0 ? 1 : 0), 2)
      }
    // карикатура: толстяк с мешком
    ctx.strokeStyle = '#2a2420'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.arc(140, 80, 14, 0, Math.PI * 2)
    ctx.moveTo(140, 94)
    ctx.lineTo(140, 116)
    ctx.stroke()
    stains(ctx, w, h, rnd, 5, 0.18, 0.4)
  })
}

/** Пустое место у стены красного уголка: невыгоревший паркет и четыре вмятинки от ножек. */
function spotTex(): THREE.CanvasTexture {
  return canvasTex('sb8-spot', 128, 128, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h)
    const g = ctx.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, w * 0.5)
    g.addColorStop(0, 'rgba(232,206,164,0.55)')
    g.addColorStop(0.7, 'rgba(232,206,164,0.4)')
    g.addColorStop(1, 'rgba(232,206,164,0)')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = 'rgba(40,24,10,0.75)'
    for (const [x, y] of [
      [34, 30],
      [94, 30],
      [30, 96],
      [98, 96],
    ]) {
      ctx.beginPath()
      ctx.ellipse(x, y, 5, 4, 0, 0, Math.PI * 2)
      ctx.fill()
    }
  })
}

/** Румянец Альхена: снизу вверх — «Сначала запылал подбородок, потом лоб и щеки». */
function blushTex(): THREE.CanvasTexture {
  const t = canvasTex('sb8-blush', 16, 128, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, h, 0, 0)
    g.addColorStop(0, 'rgba(255,255,255,1)')
    g.addColorStop(0.45, 'rgba(255,255,255,1)')
    g.addColorStop(0.55, 'rgba(255,255,255,0)')
    g.addColorStop(1, 'rgba(255,255,255,0)')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
  })
  t.wrapT = THREE.ClampToEdgeWrapping
  return t
}

/** Недописанный лозунг на столе у Сашхен: «МЯСО — ВРЕ…» красной краской. */
function paintTex(): THREE.CanvasTexture {
  return canvasTex('sb8-paint', 512, 128, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#8a8780'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < w; i += 3) {
      ctx.fillStyle = `rgba(0,0,0,${0.03 + rnd() * 0.04})`
      ctx.fillRect(i, 0, 1, h)
    }
    ctx.font = `700 64px ${SANS}`
    ctx.textBaseline = 'middle'
    ctx.fillStyle = '#b8261a'
    ctx.fillText('МЯСО — ВРЕ', 30, h / 2)
    // карандашная разметка оставшихся букв
    ctx.strokeStyle = 'rgba(40,36,32,0.6)'
    ctx.lineWidth = 1
    ctx.strokeText('ДНО', 380, h / 2)
  })
}

// ───────────── материалы ─────────────

interface Mats {
  core: THREE.Material
  out: THREE.Material
  cut: THREE.Material
  plaster: THREE.Material
  oil: THREE.Material
  marble: THREE.Material
  marbleD: THREE.Material
  paper: THREE.Material
  white: THREE.Material
  frame: THREE.Material
  glass: THREE.Material
  muslin: THREE.Material
  boards: THREE.Material
  parquet: THREE.Material
  tiles: THREE.Material
  oak: THREE.Material
  oakD: THREE.Material
  tread: THREE.Material
  iron: THREE.Material
  rust: THREE.Material
  brass: THREE.Material
  tin: THREE.Material
  bench: THREE.Material
  wood: THREE.Material
  woodL: THREE.Material
  toile: THREE.Material
  red: THREE.Material
  stove: THREE.Material
  brick: THREE.Material
  wool: THREE.Material
  nogi: THREE.Material
  linen: THREE.Material
  porridge: THREE.Material
  attic: THREE.Material
  base: THREE.Material
}

function mats(k: Kit): Mats {
  return once(k, 'mats', () => ({
    core: k.mat('#b9ab90', { rough: 0.95 }),
    out: tm(k, rep(plaster('#d6c08e', { worn: 0.8, key: 'sb8-out' }), 1 / 4), { rough: 0.95 }),
    cut: tm(k, rep(plaster('#c9b994', { worn: 0.35, key: 'sb8-cut' }), 1 / 3), { rough: 0.95 }),
    plaster: tm(k, rep(plaster('#cdbf9c', { worn: 0.9, key: 'sb8-plaster' }), 1 / 2.4), { rough: 0.95 }),
    oil: tm(k, rep(plaster('#717b66', { worn: 0.55, key: 'sb8-oil' }), 1 / 1.6), { rough: 0.55 }),
    marble: tm(k, rep(marbleTex('sb8-wall', '#d8c59e', '#a38a5c', 7, 18), 1 / 1.4), { rough: 0.4 }),
    marbleD: tm(k, rep(marbleTex('sb8-dado', '#8a6a48', '#4e3622', 9), 1 / 1.2), { rough: 0.35 }),
    paper: tm(k, rep(wallpaper('#d4c098', '#c4ac82', '#9a7e58'), 1 / 0.9), { rough: 0.85 }),
    white: k.mat('#e6dfcf', { rough: 0.85 }),
    frame: k.mat('#e9e2d0', { rough: 0.65 }),
    glass: new THREE.MeshStandardMaterial({ color: '#dfe6e2', roughness: 0.05, metalness: 0.2, transparent: true, opacity: 0.18, depthWrite: false }),
    muslin: new THREE.MeshStandardMaterial({ color: '#d8d4c8', roughness: 1, transparent: true, opacity: 0.34, side: THREE.DoubleSide, depthWrite: false }),
    boards: tm(k, rep(planks('#8a6e4e', { dir: 'h', n: 8, worn: 0.85, key: 'sb8-floor' }), 1 / 1.6), { rough: 0.9 }),
    parquet: tm(k, rep(parquetTex(), 1 / 1.2), { rough: 0.5 }),
    tiles: tm(k, rep(tilesTex(), 1 / 1.6), { rough: 0.6 }),
    oak: k.mat('#5a3a22', { rough: 0.45 }),
    oakD: k.mat('#3c2616', { rough: 0.5 }),
    tread: tm(k, treadTex(), { rough: 0.45 }),
    iron: k.mat('#1e1c1a', { rough: 0.5, metal: 0.55 }),
    rust: k.mat('#5a3420', { rough: 0.8, metal: 0.3 }),
    brass: k.mat('#c49a46', { rough: 0.3, metal: 0.85 }),
    tin: k.mat('#a8aaa4', { rough: 0.35, metal: 0.65 }),
    bench: k.mat('#5f6a4c', { rough: 0.85 }),
    wood: k.mat('#6a4c30', { rough: 0.7 }),
    woodL: k.mat('#a07c52', { rough: 0.8 }),
    toile: tm(k, rep(cloth(TOILE, 'sb8'), 1 / 0.6), { rough: 1 }),
    red: tm(k, rep(cloth('#a8241c', 'sb8-red'), 1 / 0.6), { rough: 0.9 }),
    stove: tm(k, rep(stoveTex(), 1 / 0.36), { rough: 0.3 }),
    brick: tm(k, rep(brickTex('sb8-brick', '#8a4630'), 1 / 1.0, 1 / 1.2), { rough: 1 }),
    wool: tm(k, woolTex(), { rough: 1 }),
    nogi: tm(k, nogiTex(), { rough: 1 }),
    linen: k.mat('#e8e2d2', { rough: 0.95 }),
    porridge: k.mat('#a8865a', { rough: 1 }),
    attic: tm(k, rep(planks('#5a4634', { dir: 'h', n: 10, worn: 0.9, key: 'sb8-attic' }), 1 / 1.4), { rough: 1 }),
    base: k.mat('#3a2a1c', { rough: 0.6 }),
  }))
}

// ───────────── помощники ─────────────

/** Шаблон, слитый по материалам, и его копии (одна сетка на материал на все копии). */
type Put = { x: number; y?: number; z: number; ry?: number; rx?: number; rz?: number; s?: number }
const _m = new THREE.Matrix4()
const _q = new THREE.Quaternion()
const _e = new THREE.Euler()
const _p = new THREE.Vector3()
const _s = new THREE.Vector3()
function stamp(k: Kit, build: (g: THREE.Group) => void, puts: Put[], parent: THREE.Object3D, cast = true): THREE.InstancedMesh[] {
  const tmp = new THREE.Group()
  build(tmp)
  k.bake(tmp)
  tmp.updateMatrixWorld(true)
  const out: THREE.InstancedMesh[] = []
  tmp.traverse((c) => {
    if (!(c instanceof THREE.Mesh) || Array.isArray(c.material)) return
    const geo = c.matrixWorld.equals(new THREE.Matrix4()) ? c.geometry : c.geometry.clone().applyMatrix4(c.matrixWorld)
    const im = new THREE.InstancedMesh(geo, c.material, puts.length)
    puts.forEach((s, i) => {
      _e.set((s.rx ?? 0) * D2R, (s.ry ?? 0) * D2R, (s.rz ?? 0) * D2R)
      _q.setFromEuler(_e)
      im.setMatrixAt(i, _m.compose(_p.set(s.x, s.y ?? 0, s.z), _q, _s.setScalar(s.s ?? 1)))
    })
    im.instanceMatrix.needsUpdate = true
    im.castShadow = cast
    im.receiveShadow = true
    im.computeBoundingSphere()
    out.push(im)
  })
  for (const im of out) parent.add(im)
  return out
}

/** Проём: [от, до, низ, верх]. */
type Gap = [number, number, number, number]

/**
 * Пояс вдоль стены (панель, плинтус) — кусками в обход проёмов. along: 'x' — вдоль задней стены (в плоскости z),
 * 'z' — вдоль боковой (в плоскости x). at — координата лицевой плоскости стены, dir — куда смотрит лицо (±1).
 */
function band(k: Kit, along: 'x' | 'z', a: number, b: number, at: number, dir: 1 | -1, y0: number, y1: number, gaps: Gap[], dep: number, m: THREE.Material, parent: THREE.Object3D): void {
  const put = (u0: number, u1: number, ya: number, yb: number) => {
    if (u1 - u0 < 0.02 || yb - ya < 0.01) return
    const c = at + (dir * dep) / 2
    if (along === 'x') k.box(u1 - u0, yb - ya, dep, m, (u0 + u1) / 2, ya, c, { parent, cast: false })
    else k.box(dep, yb - ya, u1 - u0, m, c, ya, (u0 + u1) / 2, { parent, cast: false })
  }
  let u = a
  for (const [g0, g1, gb, gt] of [...gaps].filter((g) => g[1] > a && g[0] < b && g[2] < y1 && g[3] > y0).sort((p, q) => p[0] - q[0])) {
    put(u, Math.max(u, g0), y0, y1)
    put(Math.max(a, g0), Math.min(b, g1), y0, Math.min(y1, gb))
    put(Math.max(a, g0), Math.min(b, g1), Math.max(y0, gt), y1)
    u = Math.max(u, g1)
  }
  put(u, b, y0, y1)
}

/** Обшивка комнаты: стены (2 см, в 6 мм от сердцевины), пол, потолок, панель, плинтус, карниз. */
interface Skin {
  x0: number
  x1: number
  y0: number
  y1: number
  wall: THREE.Material
  floor: THREE.Material | null
  ceil: THREE.Material | null
  back?: Gap[]
  left?: Gap[]
  right?: Gap[]
  dado?: { h: number; m: THREE.Material }
  base?: THREE.Material
  trim?: THREE.Material
  noLeft?: boolean
  noRight?: boolean
  zb?: number
}
function skin(k: Kit, r: Skin, parent: THREE.Object3D): void {
  const s = 0.006
  const th = 0.02
  const zb = r.zb ?? ZB
  const hx = (g: Gap) => hole(g[0], g[2], g[1] - g[0], g[3] - g[2])
  wallX(k, r.x0 + s, r.x1 - s, zb + s + th, th, r.y0, r.y1, r.wall, (r.back ?? []).map(hx), parent, false)
  if (!r.noLeft) wallZ(k, r.x0 + s, th, zb + s, ZF, r.y0, r.y1, r.wall, (r.left ?? []).map(hx), parent, false)
  if (!r.noRight) wallZ(k, r.x1 - s - th, th, zb + s, ZF, r.y0, r.y1, r.wall, (r.right ?? []).map(hx), parent, false)
  if (r.floor) slab(k, r.x0, r.x1, zb, ZF, r.y0, 0.03, r.floor, parent)
  if (r.ceil) slab(k, r.x0, r.x1, zb, ZF, r.y1 - 0.03, 0.03, r.ceil, parent, true)
  const fb = zb + s + th
  const fl = r.x0 + s + th
  const fr = r.x1 - s - th
  const bands = (y0: number, y1: number, dep: number, m: THREE.Material) => {
    band(k, 'x', r.x0 + 0.03, r.x1 - 0.03, fb, 1, y0, y1, r.back ?? [], dep, m, parent)
    if (!r.noLeft) band(k, 'z', fb + dep + 0.002, ZF - 0.01, fl, 1, y0, y1, r.left ?? [], dep, m, parent)
    if (!r.noRight) band(k, 'z', fb + dep + 0.002, ZF - 0.01, fr, -1, y0, y1, r.right ?? [], dep, m, parent)
  }
  if (r.dado) bands(r.y0, r.y0 + r.dado.h, 0.012, r.dado.m)
  if (r.base) bands(r.y0, r.y0 + 0.14, 0.03, r.base)
  if (r.trim) {
    bands(r.y1 - 0.12, r.y1, 0.06, r.trim)
    bands(r.y1 - 0.19, r.y1 - 0.12, 0.1, r.trim)
  }
}

const gap = (x: number, w: number, y0: number, y1: number): Gap => [x - w / 2, x + w / 2, y0, y1]
/** Окна задней стены в пределах комнаты. */
function backGaps(x0: number, x1: number, lower: boolean): Gap[] {
  const out: Gap[] = []
  const W = lower ? WIN1 : WIN2
  for (const x of W.xs) if (x - W.w / 2 > x0 && x + W.w / 2 < x1) out.push(gap(x, W.w, W.y0, W.y1))
  return out
}
/** Проём двери в перегородке (z0…z1, от пола до h). */
const doorGap = (d: DoorDef): Gap => [d.z0, d.z1, d.y, d.y + d.h]

// ───────────── оболочка дома ─────────────

/** Сердцевина стен, перекрытия, фасад с окнами, срез, крыша, земля у среза, улица за окнами. */
function shell(k: Kit, M: Mats): void {
  const g = k.group()
  const core = M.core
  const dz = (d: DoorDef) => hole(d.z0, d.y, d.z1 - d.z0, d.h)
  // ── поперечные стены: торцы и перегородки ──
  wallZ(k, XL, TO, ZB, ZF, -0.6, YA, M.out, [], g)
  wallZ(k, R.kit[1], T, ZB, ZF, -0.6, YA, core, [dz(DOORS.kit), dz(DOORS.bed)], g)
  wallZ(k, R.cor[1], T, ZB, ZF, -0.6, YA, core, [dz(DOORS.hall)], g)
  wallZ(k, R.hall[1], T, ZB, ZF, -0.6, YA, core, [dz(DOORS.din), dz(DOORS.circ)], g)
  wallZ(k, R.din[1], T, ZB, ZF, -0.04, H1 + 0.005, core, [dz(DOORS.alk)], g)
  wallZ(k, R.circ[1], T, ZB, ZF, Y2 - 0.03, H2 + 0.005, core, [dz(DOORS.red)], g)
  wallZ(k, R.red[1], T, ZB, ZF, Y2 - 0.03, H2 + 0.005, core, [dz(DOORS.orph)], g)
  wallZ(k, R.alk[1], TO, ZB, ZF, -0.6, YA, M.out, [], g)
  // ── фасадная стена (для зрителя — задняя): окна, дубовая дверь, окно лестницы, балконная дверь ──
  const holes: P2[][] = []
  for (const x of WIN1.xs) holes.push(hole(x - WIN1.w / 2, WIN1.y0, WIN1.w, WIN1.y1 - WIN1.y0))
  for (const x of WIN2.xs) holes.push(hole(x - WIN2.w / 2, WIN2.y0, WIN2.w, WIN2.y1 - WIN2.y0))
  holes.push(hole(HWIN.x - HWIN.w / 2, HWIN.y0, HWIN.w, HWIN.y1 - HWIN.y0))
  holes.push(hole(BALC.x - BALC.w / 2, BALC.y0, BALC.w, BALC.y1 - BALC.y0))
  holes.push(hole(OAK.x0, 0, OAK.x1 - OAK.x0, OAK.top))
  wallX(k, XL, XR, ZB, TB, -0.6, YA, M.out, holes, g)
  // ── перекрытия: пол, бельэтаж (кроме вестибюля и пролёта черной лестницы), чердак ──
  k.box(XR - XL, 0.56, ZF - ZB + TB, core, (XL + XR) / 2, -0.6, (ZB - TB + ZF) / 2, { parent: g, cast: false })
  const mid = (x0: number, x1: number, z0: number, z1: number) => k.box(x1 - x0, Y2 - 0.04 - (H1 + 0.01), z1 - z0, core, (x0 + x1) / 2, H1 + 0.01, (z0 + z1) / 2, { parent: g })
  mid(XL + TO, R.cor[0], ZB, ZF)
  mid(R.cor[0], R.cor[1], ZB, BLAND.z1)
  mid(R.hall[1], XR - TO, ZB, ZF)
  k.box(XR - XL - 2 * TO, YA - 0.04 - (H2 + 0.01), ZF - ZB, core, (XL + XR) / 2, H2 + 0.01, (ZB + ZF) / 2, { parent: g })
  k.bake(g)

  // ── срез: один лист с проёмами комнат — швы стен и перекрытий не мерцают ──
  const cuts: P2[][] = [
    rect(R.kit[0], 0, R.kit[1] - R.kit[0], H1),
    rect(R.cor[0], 0, R.cor[1] - R.cor[0], H2),
    rect(R.hall[0], 0, R.hall[1] - R.hall[0], H2),
    rect(R.din[0], 0, R.din[1] - R.din[0], H1),
    rect(R.alk[0], 0, R.alk[1] - R.alk[0], H1),
    rect(R.bed[0], Y2, R.bed[1] - R.bed[0], H2 - Y2),
    rect(R.circ[0], Y2, R.circ[1] - R.circ[0], H2 - Y2),
    rect(R.red[0], Y2, R.red[1] - R.red[0], H2 - Y2),
    rect(R.orph[0], Y2, R.orph[1] - R.orph[0], H2 - Y2),
    [
      [XL + TO, YA + 0.02],
      [XR - TO, YA + 0.02],
      [RR - 0.2, RIDGE - 0.22],
      [RL + 0.2, RIDGE - 0.22],
    ],
  ]
  k.extrude(
    [
      [XL, -0.6],
      [XR, -0.6],
      [XR, YA],
      [RR, RIDGE],
      [RL, RIDGE],
      [XL, YA],
    ],
    0.05,
    M.cut,
    0,
    0,
    ZF + 0.05,
    { holes: cuts, cast: false },
  )

  // ── крыша: задний скат и вальмы (изнутри — доски по стропилам) ──
  const zo = ZB - TB
  const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z)
  const quad = (a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3, d?: THREE.Vector3) => {
    const pts = d ? [a, b, c, a, c, d] : [a, b, c]
    const geo = new THREE.BufferGeometry().setFromPoints(pts)
    // развёртка — по метрам вдоль ската
    const uv: number[] = []
    for (const p of pts) uv.push(p.x / 1.4, (p.y + p.z * 0.3) / 1.4)
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2))
    geo.computeVertexNormals()
    // снаружи — кровельное железо, изнутри — доски обрешётки
    for (const m of [tinM, roofMat]) {
      const mesh = new THREE.Mesh(geo, m)
      mesh.castShadow = m === tinM
      mesh.receiveShadow = true
      k.root.add(mesh)
    }
  }
  const roofMat = tm(k, rep(planks('#4e3c2c', { dir: 'v', n: 12, worn: 0.9, key: 'sb8-roof' }), 1), { rough: 1, side: THREE.BackSide })
  const tinM = k.mat('#5c6058', { rough: 0.7, metal: 0.25 })
  quad(v(XL - 0.3, YA, zo - 0.3), v(RL, RIDGE, ZF), v(RR, RIDGE, ZF), v(XR + 0.3, YA, zo - 0.3))
  quad(v(XL - 0.3, YA, zo - 0.3), v(XL - 0.3, YA, ZF), v(RL, RIDGE, ZF))
  quad(v(XR + 0.3, YA, zo - 0.3), v(RR, RIDGE, ZF), v(XR + 0.3, YA, ZF))
  // стропила и обрешётка по заднему скату
  const rg = k.group()
  const beam = M.oakD
  const slope = Math.atan2(RIDGE - YA, ZF - zo)
  const len = Math.hypot(RIDGE - YA, ZF - zo)
  for (let x = RL + 0.6; x < RR; x += 1.25) {
    const b = k.box(0.12, 0.16, len, beam, x, 0, 0, { parent: rg })
    b.geometry.translate(0, 0, -len / 2)
    b.position.set(x, RIDGE - 0.2, ZF)
    b.rotation.x = -slope
  }
  k.box(RR - RL, 0.2, 0.2, beam, (RL + RR) / 2, RIDGE - 0.32, ZF - 0.12, { parent: rg })
  // стойки под коньком
  for (const x of [154.2, 160.0, 166.2]) k.box(0.16, RIDGE - YA - 0.3, 0.16, beam, x, YA, -0.4, { parent: rg })
  k.bake(rg)

  // ── земля двора перед срезом и улица за фасадом ──
  const ground = k.group()
  k.box(XR - XL + 30, 0.1, 12, tm(k, rep(plaster('#7a6a54', { worn: 1, key: 'sb8-yard' }), 1 / 3), { rough: 1 }), (XL + XR) / 2, -0.7, ZF + 6.1, { parent: ground, cast: false })
  k.box(XR - XL + 30, 0.1, 22, tm(k, rep(plaster('#8a8478', { worn: 1, key: 'sb8-pave' }), 1 / 3), { rough: 1 }), (XL + XR) / 2, -0.25, zo - 11, { parent: ground, cast: false })
  k.bake(ground)
  // дом напротив: светлый задник (виден только в окна и в дверь)
  const back = new THREE.Mesh(new THREE.PlaneGeometry(64, 16), new THREE.MeshBasicMaterial({ map: streetTex(), color: '#f0ece2', fog: false }))
  back.position.set((XL + XR) / 2, 6.6, zo - 14)
  k.root.add(back)
}

// ───────────── обшивка комнат ─────────────

function skins(k: Kit, M: Mats): void {
  const g = k.group()
  const dg = (id: keyof typeof DOORS) => doorGap(DOORS[id])
  const oil = { h: 1.35, m: M.oil }
  // кухня, коридор (низ), сироты — побелка над масляной панелью; комнаты кружков и уголок — «утюженный мрамор»
  skin(k, { x0: R.kit[0], x1: R.kit[1], y0: 0, y1: H1, wall: M.plaster, floor: M.boards, ceil: M.white, back: backGaps(R.kit[0], R.kit[1], true), right: [dg('kit')], dado: oil, base: M.base }, g)
  skin(k, { x0: R.cor[0], x1: R.cor[1], y0: 0, y1: Y2, wall: M.plaster, floor: M.boards, ceil: null, left: [dg('kit')], right: [dg('hall')], dado: oil, base: M.base }, g)
  skin(k, { x0: R.cor[0], x1: R.cor[1], y0: Y2, y1: H2, wall: M.plaster, floor: null, ceil: M.white, back: backGaps(R.cor[0], R.cor[1], false), left: [dg('bed')] }, g)
  slab(k, R.cor[0], R.cor[1], ZB, BLAND.z1, H1 - 0.03, 0.03, M.white, g, true)
  slab(k, R.cor[0], R.cor[1], ZB, BLAND.z1, Y2, 0.03, M.boards, g)
  // вестибюль в два света
  skin(k, {
    x0: R.hall[0],
    x1: R.hall[1],
    y0: 0,
    y1: H2,
    wall: M.plaster,
    floor: M.tiles,
    ceil: M.white,
    back: [[OAK.x0, OAK.x1, 0, OAK.top], gap(HWIN.x, HWIN.w, HWIN.y0, HWIN.y1), gap(BALC.x, BALC.w, BALC.y0, BALC.y1)],
    left: [dg('hall')],
    right: [dg('din'), dg('circ')],
    dado: { h: 1.0, m: M.oakD },
    base: M.base,
    trim: M.white,
  }, g)
  skin(k, { x0: R.din[0], x1: R.din[1], y0: 0, y1: H1, wall: M.plaster, floor: M.parquet, ceil: M.white, back: backGaps(R.din[0], R.din[1], true), left: [dg('din')], right: [dg('alk')], dado: oil, base: M.base, trim: M.white }, g)
  skin(k, { x0: R.alk[0], x1: R.alk[1], y0: 0, y1: H1, wall: M.paper, floor: M.parquet, ceil: M.white, back: backGaps(R.alk[0], R.alk[1], true), left: [dg('alk')], base: M.base, trim: M.white }, g)
  skin(k, { x0: R.bed[0], x1: R.bed[1], y0: Y2, y1: H2, wall: M.plaster, floor: M.boards, ceil: M.white, back: backGaps(R.bed[0], R.bed[1], false), right: [dg('bed')], dado: oil, base: M.base, trim: M.white }, g)
  skin(k, { x0: R.circ[0], x1: R.circ[1], y0: Y2, y1: H2, wall: M.marble, floor: M.parquet, ceil: M.white, back: backGaps(R.circ[0], R.circ[1], false), left: [dg('circ')], right: [dg('red')], dado: { h: 0.86, m: M.marbleD }, base: M.base, trim: M.white }, g)
  skin(k, { x0: R.red[0], x1: R.red[1], y0: Y2, y1: H2, wall: M.marble, floor: M.parquet, ceil: M.white, back: backGaps(R.red[0], R.red[1], false), left: [dg('red')], right: [dg('orph')], dado: { h: 0.86, m: M.marbleD }, base: M.base, trim: M.white }, g)
  skin(k, { x0: R.orph[0], x1: R.orph[1], y0: Y2, y1: H2, wall: M.plaster, floor: M.boards, ceil: M.white, back: backGaps(R.orph[0], R.orph[1], false), left: [dg('orph')], dado: oil, base: M.base }, g)
  // чердак: пол из досок, торцы вальм — те же доски
  slab(k, XL + TO, XR - TO, ZB, ZF, YA, 0.03, M.attic, g)
  k.bake(g)
}

// ───────────── окна ─────────────

function windows(k: Kit, M: Mats): void {
  const g = k.group()
  const zi = ZB + 0.026
  const t = TB + 0.026
  const put = (x: number, y0: number, w: number, h: number, transom: boolean) => {
    sash(k, x, y0, w, h, zi, t, M.frame, M.glass, g, { cols: 2, rows: transom ? 3 : 3 })
    if (transom) k.box(w, 0.07, 0.09, M.frame, x, y0 + h * 0.72, zi - t / 2, { parent: g })
    // откосы — белёные
    k.box(w + 0.18, 0.08, 0.06, M.white, x, y0 + h + 0.02, ZB + 0.06, { parent: g, cast: false })
    for (const s of [-1, 1]) k.box(0.08, h + 0.08, 0.06, M.white, x + s * (w / 2 + 0.05), y0 - 0.02, ZB + 0.06, { parent: g, cast: false })
  }
  for (const x of WIN1.xs) put(x, WIN1.y0, WIN1.w, WIN1.y1 - WIN1.y0, false)
  for (const x of WIN2.xs) put(x, WIN2.y0, WIN2.w, WIN2.y1 - WIN2.y0, true)
  put(HWIN.x, HWIN.y0, HWIN.w, HWIN.y1 - HWIN.y0, true)
  k.bake(g)
  // «кисейка такая, что ею только окна вытирать»: серая кисея на прутках
  const cg = k.group()
  const curtain = (x: number, y1: number, w: number, h: number) => {
    rod(k, [x - w / 2 - 0.15, y1 + 0.12, ZB + 0.11], [x + w / 2 + 0.15, y1 + 0.12, ZB + 0.11], 0.01, M.iron, cg, 5)
    for (const s of [-1, 1]) drape(k, w * 0.42, h + 0.1, 3, 0.03, M.muslin, x + s * w * 0.32, y1 + 0.1, ZB + 0.14, { parent: cg, gather: 0.25 })
  }
  for (const x of WIN1.xs) if (x < R.alk[0]) curtain(x, WIN1.y1, WIN1.w, WIN1.y1 - WIN1.y0)
  for (const x of WIN2.xs) curtain(x, WIN2.y1, WIN2.w, WIN2.y1 - WIN2.y0)
  // у завхоза — плотные гардины, подхваченные шнуром
  const drapeM = tm(k, rep(cloth('#5e4438', 'sb8-drape'), 1 / 0.5), { rough: 0.9, side: THREE.DoubleSide })
  for (const x of WIN1.xs) if (x > R.alk[0]) for (const s of [-1, 1]) drape(k, 0.45, 2.6, 4, 0.04, drapeM, x + s * 0.72, WIN1.y1 + 0.3, ZB + 0.13, { parent: cg, gather: 0.45 })
}

// ───────────── двери и пружины ─────────────

/** Дверь с прибором: навес (поворачивается), полотно, противовес. */
interface DoorObj {
  hinge: THREE.Group
  open: number
  bag: THREE.Object3D | null
  bagY: number
}

/** Прибор на полотне (в осях полотна: вдоль +Z от петли, лицо к зрителю — сторона face по X). */
function springOn(k: Kit, M: Mats, leaf: THREE.Group, kind: DoorDef['spring'] | 'mighty', w: number, h: number, face: number): void {
  const x = face * 0.045
  if (kind === 'bar' || kind === 'complex' || kind === 'mighty') {
    // «простейшие пружины в виде железной штанги»: штанга с витой пружиной от косяка к полотну
    rod(k, [x, h - 0.12, 0.08], [x, h - 0.55, w * 0.62], 0.02, M.iron, leaf, 6)
    k.box(0.03, 0.08, 0.12, M.iron, x, h - 0.6, w * 0.62, { parent: leaf })
    const coil: V3[] = []
    const c0: V3 = [x + face * 0.035, h - 0.2, 0.2]
    const c1: V3 = [x + face * 0.035, h - 0.42, w * 0.5]
    for (let i = 0; i <= 90; i++) {
      const t = i / 90
      const a = t * Math.PI * 2 * 10
      coil.push([c0[0] + Math.cos(a) * 0.03 * face, c0[1] + (c1[1] - c0[1]) * t + Math.sin(a) * 0.03, c0[2] + (c1[2] - c0[2]) * t])
    }
    taper(k, coil, 0.006, M.iron, { parent: leaf, seg: 180, sides: 5 })
  }
  if (kind === 'pneu' || kind === 'complex' || kind === 'mighty') {
    // «духовые пружины с медными цилиндрическими насосами»
    const big = kind === 'mighty' ? 1.6 : 1
    const cyl = k.cyl(0.032 * big, 0.032 * big, 0.36 * big, M.brass, 0, 0, 0, { parent: leaf, seg: 14 })
    cyl.rotation.x = Math.PI / 2
    cyl.position.set(x * 1.3, h - 0.1, 0.12)
    rod(k, [x * 1.3, h - 0.1, 0.12 + 0.36 * big], [x * 1.3, h - 0.1, 0.12 + 0.62 * big], 0.008, M.iron, leaf, 6)
    k.ball(0.02 * big, M.brass, x * 1.3, h - 0.1, 0.12 + 0.62 * big, { parent: leaf })
  }
  if (kind === 'pulley' || kind === 'complex' || kind === 'mighty') {
    // блок у верха полотна; верёвка — к противовесу (ставится на стене)
    const p = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.014, 6, 14), M.iron)
    p.position.set(x, h - 0.08, w - 0.08)
    p.rotation.y = Math.PI / 2
    leaf.add(p)
  }
  // ручка
  k.ball(0.03, M.brass, x, 1.0, w - 0.1, { parent: leaf })
}

/** Дверь в перегородке: косяки с обеих сторон, полотно на петлях у дальнего (от зрителя) края. */
function sideDoor(k: Kit, M: Mats, d: DoorDef, leafM: THREE.Material): DoorObj {
  const g = k.group()
  const w = d.z1 - d.z0
  const xm = d.x + T / 2
  for (const s of [-1, 1]) {
    // наличники
    const fx = xm + s * (T / 2 + 0.02)
    k.box(0.04, d.h + 0.1, 0.09, M.white, fx, d.y, d.z0 - 0.045, { parent: g, cast: false })
    k.box(0.04, d.h + 0.1, 0.09, M.white, fx, d.y, d.z1 + 0.045, { parent: g, cast: false })
    k.box(0.04, 0.09, w + 0.18, M.white, fx, d.y + d.h, (d.z0 + d.z1) / 2, { parent: g, cast: false })
  }
  k.bake(g)
  const hinge = k.group(xm + d.into * (T / 2 - 0.035), d.y, d.z0 + 0.01)
  const leaf = k.group(0, 0, 0, { parent: hinge })
  k.box(0.05, d.h - 0.02, w - 0.03, leafM, 0, 0.01, w / 2, { parent: leaf })
  // филёнки
  for (const y of [0.25, 1.25]) k.box(0.06, 0.8, w - 0.3, M.oakD, 0, y, w / 2, { parent: leaf, cast: false })
  springOn(k, M, leaf, d.spring, w, d.h, -d.into)
  hinge.rotation.y = d.into * d.open * D2R
  // противовес на блоках: верёвка вверх к блоку на стене, мешок с дробью
  let bag: THREE.Object3D | null = null
  let bagY = 0
  if (d.spring === 'pulley' || d.spring === 'complex') {
    const bx = xm + d.into * (T / 2 + 0.06)
    const bz = d.z1 + 0.32
    const top = d.y + d.h + 0.32
    const p = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.016, 6, 14), M.iron)
    p.position.set(bx, top, bz)
    p.rotation.y = Math.PI / 2
    k.root.add(p)
    rod(k, [bx, top, d.z0 + 0.1], [bx, top, bz], 0.006, M.linen)
    bagY = d.y + d.h - 0.55
    bag = k.group(bx, bagY, bz)
    rod(k, [0, 0.12, 0], [0, top - bagY, 0], 0.006, M.linen, bag as THREE.Group, 4)
    k.ball(0.09, k.mat('#7a6a50', { rough: 1 }), 0, 0.02, 0, { parent: bag as THREE.Group, scale: [1, 1.3, 1], seg: 10 })
    k.cyl(0.03, 0.05, 0.08, k.mat('#6a5a42', { rough: 1 }), 0, 0.1, 0, { parent: bag as THREE.Group, seg: 8 })
  }
  return { hinge, open: d.open, bag, bagY }
}

/** «Тяжелая дубовая дверь» парадного: две створки с фрамугой и «могучим прибором». */
function oakDoor(k: Kit, M: Mats): { L: THREE.Group; R: THREE.Group; bag: THREE.Group; bagY: number } {
  const g = k.group()
  const w = OAK.x1 - OAK.x0
  const z = ZB + 0.08
  // коробка, фрамуга, наличник
  k.box(w, 0.08, 0.14, M.oakD, (OAK.x0 + OAK.x1) / 2, OAK.h, z - 0.04, { parent: g })
  k.box(w - 0.04, OAK.top - OAK.h - 0.12, 0.04, M.glass, (OAK.x0 + OAK.x1) / 2, OAK.h + 0.08, ZB - 0.25, { parent: g, cast: false })
  for (let i = 1; i < 4; i++) k.box(0.03, OAK.top - OAK.h - 0.1, 0.05, M.oakD, OAK.x0 + (i * w) / 4, OAK.h + 0.08, ZB - 0.24, { parent: g })
  for (const s of [-1, 1]) k.box(0.14, OAK.top + 0.1, 0.06, M.oak, (s < 0 ? OAK.x0 : OAK.x1) + s * 0.07, 0, ZB + 0.04, { parent: g })
  k.box(w + 0.42, 0.14, 0.06, M.oak, (OAK.x0 + OAK.x1) / 2, OAK.top, ZB + 0.04, { parent: g })
  k.bake(g)
  const leaf = (x: number, dir: 1 | -1) => {
    const hinge = k.group(x, 0, z)
    const lf = k.group(0, 0, 0, { parent: hinge })
    const lw = w / 2 - 0.01
    k.box(lw, OAK.h - 0.02, 0.07, M.oak, (dir * lw) / 2, 0.01, 0, { parent: lf })
    for (const y of [0.22, 1.32]) k.box(lw - 0.2, 0.9, 0.02, M.oakD, (dir * lw) / 2, y, 0.04, { parent: lf, cast: false })
    k.ball(0.035, M.brass, dir * (lw - 0.1), 1.05, 0.06, { parent: lf })
    return { hinge, lf, lw }
  }
  const L = leaf(OAK.x0, 1)
  const Rr = leaf(OAK.x1, -1)
  // «могучий прибор»: толстый медный насос, штанга с пружиной, блоки и мешок с дробью на стене справа
  const lf = Rr.lf
  const cyl = k.cyl(0.05, 0.05, 0.55, M.brass, 0, 0, 0, { parent: lf, seg: 16 })
  cyl.rotation.z = Math.PI / 2
  cyl.position.set(-0.12, OAK.h - 0.16, 0.09)
  rod(k, [-0.67, OAK.h - 0.16, 0.09], [-0.78, OAK.h + 0.12, 0.05], 0.012, M.iron, lf, 6)
  const coil: V3[] = []
  for (let i = 0; i <= 80; i++) {
    const t = i / 80
    const a = t * Math.PI * 2 * 12
    coil.push([-0.15 - t * 0.5, OAK.h - 0.5 + Math.sin(a) * 0.035, 0.09 + Math.cos(a) * 0.035])
  }
  taper(k, coil, 0.006, M.iron, { parent: lf, seg: 160, sides: 5 })
  const bx = OAK.x1 + 0.28
  const top = OAK.top + 0.25
  for (const [px, py] of [
    [OAK.x1 - 0.2, top],
    [bx, top],
  ]) {
    const p = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.018, 6, 14), M.iron)
    p.position.set(px, py, ZB + 0.1)
    k.root.add(p)
  }
  rod(k, [OAK.x1 - 0.2, top, ZB + 0.1], [bx, top, ZB + 0.1], 0.007, M.linen)
  const bagY = 1.25
  const bag = k.group(bx, bagY, ZB + 0.12)
  rod(k, [0, 0.2, 0], [0, top - bagY, 0], 0.007, M.linen, bag, 4)
  k.ball(0.14, k.mat('#6e5e46', { rough: 1 }), 0, 0.04, 0, { parent: bag, scale: [1, 1.35, 1], seg: 12 })
  k.cyl(0.04, 0.08, 0.12, k.mat('#5e4e38', { rough: 1 }), 0, 0.17, 0, { parent: bag, seg: 8 })
  return { L: L.hinge, R: Rr.hinge, bag, bagY }
}

/** Балконная дверь из верхней площадки: створки с фрамугой, духовая пружина. */
function balconyDoor(k: Kit, M: Mats): void {
  const g = k.group()
  const w = BALC.w
  sash(k, BALC.x, BALC.y0 + 0.06, w, BALC.y1 - BALC.y0 - 0.06, ZB + 0.026, TB + 0.026, M.frame, M.glass, g, { cols: 2, rows: 4 })
  k.box(w, 0.07, 0.09, M.frame, BALC.x, BALC.y0 + 2.4, ZB - 0.27, { parent: g })
  k.box(w + 0.2, 0.08, 0.06, M.white, BALC.x, BALC.y1 + 0.02, ZB + 0.06, { parent: g, cast: false })
  for (const s of [-1, 1]) k.box(0.08, BALC.y1 - BALC.y0 + 0.04, 0.06, M.white, BALC.x + s * (w / 2 + 0.05), BALC.y0, ZB + 0.06, { parent: g, cast: false })
  const cyl = k.cyl(0.03, 0.03, 0.4, M.brass, 0, 0, 0, { parent: g, seg: 12 })
  cyl.rotation.z = Math.PI / 2
  cyl.position.set(BALC.x + 0.1, BALC.y0 + 2.25, ZB + 0.08)
  rod(k, [BALC.x - 0.1, BALC.y0 + 2.25, ZB + 0.08], [BALC.x - 0.45, BALC.y0 + 2.32, ZB + 0.06], 0.008, M.iron, g, 6)
  k.bake(g)
}

// ───────────── лестницы ─────────────

function stairs(k: Kit, M: Mats): void {
  const g = k.group()
  const { n, g: gd, r } = ST
  const W = ST.x1 - ST.x0
  const cx = (ST.x0 + ST.x1) / 2
  // первый марш: ступени — сплошными уступами (под ним ничего нет), площадка
  for (let i = 0; i < n - 1; i++) {
    const z1 = ST.zf - i * gd
    const top = (i + 1) * r
    k.box(W, top - 0.05, gd, M.oakD, cx, 0, z1 - gd / 2, { parent: g })
    k.box(W + 0.02, 0.05, gd + 0.035, M.tread, cx, top - 0.05, z1 - gd / 2 + 0.017, { parent: g })
  }
  k.box(W, LAND1.y - 0.05, LAND1.z1 - LAND1.z0, M.oakD, cx, 0, (LAND1.z0 + LAND1.z1) / 2, { parent: g })
  k.box(W + 0.02, 0.05, LAND1.z1 - LAND1.z0 + 0.01, M.tread, cx, LAND1.y - 0.05, (LAND1.z0 + LAND1.z1) / 2, { parent: g })
  // второй марш — над дверью: проступи, подступенки, косоуры, подшивка снизу
  const zc = (ST.zb2 + ST.zf2) / 2
  const D = ST.zf2 - ST.zb2
  for (let j = 0; j < n; j++) {
    const x0 = ST.xs2 + j * gd
    const top = LAND1.y + (j + 1) * r
    k.box(gd + 0.035, 0.05, D, M.tread, x0 + gd / 2 + 0.017, top - 0.05, zc, { parent: g })
    k.box(0.03, r, D, M.oakD, x0 + 0.015, top - r - 0.05, zc, { parent: g })
  }
  const run = n * gd
  const ang = Math.atan2(n * r, run)
  const len = Math.hypot(n * r, run)
  for (const z of [ST.zf2 - 0.03, ST.zb2 + 0.05]) {
    const s = k.box(len + 0.3, 0.3, 0.06, M.oakD, 0, 0, 0, { parent: g })
    s.geometry.translate((len + 0.3) / 2 - 0.15, -0.22, 0)
    s.position.set(ST.xs2, LAND1.y, z)
    s.rotation.z = ang
  }
  const sof = k.box(len, 0.03, D - 0.1, M.white, 0, 0, 0, { parent: g })
  sof.geometry.translate(len / 2, -0.34, 0)
  sof.position.set(ST.xs2, LAND1.y, zc)
  sof.rotation.z = ang
  // косоур первого марша со стороны пролёта — филёнчатая обшивка
  k.extrude(
    [
      [0, 0],
      [ST.zf - LAND1.z1 + 0.02, 0],
      [ST.zf - LAND1.z1 + 0.02, LAND1.y + 0.04],
      [0, r + 0.05],
    ],
    0.05,
    M.oak,
    ST.x1 + 0.05,
    0,
    LAND1.z1 - 0.01,
    { parent: g, ry: -90 },
  )
  // верхняя площадка
  k.box(LAND2.x1 - LAND2.x0, Y2 - H1, LAND2.z1 - LAND2.z0, M.core, (LAND2.x0 + LAND2.x1) / 2, H1, (LAND2.z0 + LAND2.z1) / 2, { parent: g })
  k.box(LAND2.x1 - LAND2.x0, 0.03, LAND2.z1 - LAND2.z0, M.parquet, (LAND2.x0 + LAND2.x1) / 2, Y2 - 0.03 + 0.002, (LAND2.z0 + LAND2.z1) / 2, { parent: g })
  k.box(LAND2.x1 - LAND2.x0, 0.24, 0.05, M.oak, (LAND2.x0 + LAND2.x1) / 2, H1 - 0.02, LAND2.z1 + 0.03, { parent: g })
  // тумбы перил
  for (const [x, z, y, h] of [
    [ST.x1 - 0.05, ST.zf - 0.12, 0, 1.15],
    [ST.x1 - 0.05, LAND1.z1 + 0.05, LAND1.y - 0.1, 1.1],
    [LAND2.x0 + 0.05, LAND2.z1 + 0.05, Y2 - 0.1, 1.1],
  ])
    k.box(0.11, h, 0.11, M.oak, x, y, z, { parent: g })
  k.bake(g)

  // балясины (копиями) и поручни
  const bal: Put[] = []
  for (let i = 0; i < n - 1; i++) bal.push({ x: ST.x1 - 0.05, y: (i + 1) * r, z: ST.zf - i * gd - gd / 2 })
  for (let j = 0; j < n; j++) bal.push({ x: ST.xs2 + j * gd + gd / 2, y: LAND1.y + (j + 1) * r, z: ST.zf2 + 0.04 })
  for (let x = LAND2.x0 + 0.2; x < LAND2.x1 - 0.05; x += 0.2) bal.push({ x, y: Y2, z: LAND2.z1 + 0.04 })
  stamp(
    k,
    (t) =>
      k.lathe(
        [
          [0.001, 0],
          [0.028, 0],
          [0.028, 0.08],
          [0.018, 0.12],
          [0.03, 0.34],
          [0.016, 0.6],
          [0.022, 0.72],
          [0.022, 0.86],
          [0.001, 0.86],
        ],
        M.oak,
        0,
        0,
        0,
        { parent: t },
      ),
    bal,
    k.root,
  )
  const rail: V3[][] = [
    [
      [ST.x1 - 0.05, 0.98, ST.zf - 0.12],
      [ST.x1 - 0.05, LAND1.y + 0.92, LAND1.z1 + 0.05],
    ],
    [
      [ST.x1 - 0.05, LAND1.y + 0.92, LAND1.z1 + 0.05],
      [LAND2.x0 + 0.05, Y2 + 0.92, ST.zf2 + 0.04],
    ],
    [
      [LAND2.x0 + 0.05, Y2 + 0.92, LAND2.z1 + 0.04],
      [LAND2.x1 - 0.04, Y2 + 0.92, LAND2.z1 + 0.04],
    ],
  ]
  for (const [a, b] of rail) rod(k, a, b, 0.032, M.oak, k.root, 8)
  // «торчали только кольца»: медные ушки для прутьев у каждого подступенка — прутьев нет
  const rings: Put[] = []
  for (let i = 0; i < n - 1; i++) for (const x of [ST.x0 + 0.17, ST.x1 - 0.17]) rings.push({ x, y: (i + 1) * r + 0.02, z: ST.zf - (i + 1) * gd + 0.025, ry: 90 })
  for (let j = 0; j < n - 1; j++) for (const z of [ST.zb2 + 0.17, ST.zf2 - 0.17]) rings.push({ x: ST.xs2 + (j + 1) * gd - 0.025, y: LAND1.y + (j + 1) * r + 0.02, z })
  stamp(
    k,
    (t) => {
      const m = new THREE.Mesh(new THREE.TorusGeometry(0.02, 0.0045, 6, 14), M.brass)
      m.position.y = 0.02
      t.add(m)
    },
    rings,
    k.root,
    false,
  )
}

/** Черная лестница в коридоре, чулан под ней, лестница-стремянка на чердак. */
function backStair(k: Kit, M: Mats): void {
  const g = k.group()
  const { x0, x1, z0, z1, n } = BS
  const rr = Y2 / n
  const gd = (z0 - z1) / (n - 1)
  const cx = (x0 + x1) / 2
  const wood = M.woodL
  for (let i = 0; i < n - 1; i++) k.box(x1 - x0 - 0.04, 0.04, gd + 0.03, wood, cx, (i + 1) * rr - 0.04, z0 - i * gd - gd / 2, { parent: g })
  const ang = Math.atan2(Y2, z0 - z1)
  const len = Math.hypot(Y2, z0 - z1)
  for (const x of [x0 + 0.02, x1 - 0.02]) {
    const s = k.box(0.04, 0.24, len, M.wood, 0, 0, 0, { parent: g })
    s.geometry.translate(0, -0.1, -len / 2)
    s.position.set(x, 0, z0)
    s.rotation.x = ang
  }
  // чулан под лестницей: дощатая стенка с дверцей
  const pl = tm(k, rep(planks('#6e5a40', { dir: 'v', n: 10, worn: 1, key: 'sb8-closet' }), 1 / 1.2), { rough: 1 })
  const u0 = z1
  k.extrude(
    [
      [0, 0],
      [z0 - u0 - 0.3, 0],
      [0, Y2 - 0.32],
    ],
    0.03,
    pl,
    x1 + 0.0,
    0,
    u0,
    { parent: g, ry: -90, holes: [hole(0.75, 0, 0.62, 1.85)] },
  )
  // поручень на столбиках
  for (const zz of [z0 - 0.1, (z0 + z1) / 2, z1 + 0.1]) {
    const y = (Y2 * (z0 - zz)) / (z0 - z1)
    k.box(0.05, 0.95, 0.05, M.wood, x1 + 0.04, y, zz, { parent: g })
  }
  // перила площадки
  k.box(BLAND.x1 - x1, 0.05, 0.05, M.wood, (x1 + BLAND.x1) / 2, Y2 + 0.92, BLAND.z1 + 0.04, { parent: g })
  for (let x = x1 + 0.1; x < BLAND.x1; x += 0.3) k.box(0.04, 0.92, 0.04, M.wood, x, Y2, BLAND.z1 + 0.04, { parent: g })
  // стремянка на чердак: две тетивы и перекладины, лаз в потолке
  const L0: V3 = [HATCH.x, Y2, -3.95]
  const L1: V3 = [HATCH.x, H2 + 0.1, HATCH.z - 0.1]
  for (const s of [-0.24, 0.24]) rod(k, [L0[0] + s, L0[1], L0[2]], [L1[0] + s, L1[1], L1[2]], 0.025, M.wood, g, 6)
  for (let i = 1; i < 14; i++) {
    const t = i / 14
    rod(k, [HATCH.x - 0.24, L0[1] + (L1[1] - L0[1]) * t, L0[2] + (L1[2] - L0[2]) * t], [HATCH.x + 0.24, L0[1] + (L1[1] - L0[1]) * t, L0[2] + (L1[2] - L0[2]) * t], 0.016, M.wood, g, 5)
  }
  k.bake(g)
  // лаз — тёмный проём в потолке, крышка откинута на чердаке
  k.box(0.7, 0.012, 0.7, k.mat('#141210', { rough: 1 }), HATCH.x, H2 - 0.045, HATCH.z, { cast: false })
  k.box(0.7, 0.05, 0.7, M.attic, HATCH.x, YA + 0.35, HATCH.z + 0.35, { rx: -70 })
  // дверца чулана, приоткрытая: на полке вёдра и веник
  const dg = k.group(x1 + 0.03, 0, u0 + 1.37, { ry: 40 })
  k.box(0.03, 1.84, 0.6, pl, 0, 0, -0.3, { parent: dg })
  k.cyl(0.13, 0.11, 0.26, M.tin, x1 - 0.3, 0, u0 + 1.0)
  k.cyl(0.02, 0.02, 1.2, M.woodL, x1 - 0.22, 0, u0 + 1.25, { rz: 12 })
}

// ───────────── мебель ─────────────

/** Садовая скамейка «на железных ногах» (лицом к +Z, середина сиденья — в начале координат). */
function benchShape(k: Kit, M: Mats, t: THREE.Group): void {
  for (const x of [-0.82, 0.82]) {
    rod(k, [x, 0, 0.2], [x, 0.44, 0.17], 0.02, M.iron, t, 6)
    rod(k, [x, 0, -0.2], [x, 0.44, -0.17], 0.02, M.iron, t, 6)
    rod(k, [x, 0.44, -0.17], [x, 0.9, -0.3], 0.018, M.iron, t, 6)
    rod(k, [x, 0.42, 0.22], [x, 0.42, -0.2], 0.016, M.iron, t, 6)
    rod(k, [x, 0.44, 0.17], [x, 0.64, 0.2], 0.016, M.iron, t, 6)
    rod(k, [x, 0.64, 0.24], [x, 0.66, -0.24], 0.018, M.iron, t, 6)
    const curl = new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.012, 5, 12, Math.PI * 1.6), M.iron)
    curl.position.set(x, 0.6, 0.24)
    curl.rotation.y = Math.PI / 2
    t.add(curl)
  }
  for (const z of [0.15, 0.04, -0.07, -0.18]) k.box(1.8, 0.03, 0.095, M.bench, 0, 0.44, z, { parent: t })
  for (const y of [0.56, 0.69, 0.82]) {
    const s = k.box(1.8, 0.085, 0.026, M.bench, 0, y, -0.2 - (y - 0.44) * 0.26, { parent: t })
    s.rotation.x = -14 * D2R
  }
}

/** Койка: железные спинки, тюфяк, одеяло «Ноги» с краем к зрителю, подушка. Изголовье — к −Z. */
function cotShape(k: Kit, M: Mats, t: THREE.Group): void {
  const { w, l } = COT
  const hw = w / 2
  const hl = l / 2
  for (const s of [-1, 1]) {
    rod(k, [s * hw, 0, -hl], [s * hw, 0.95, -hl], 0.017, M.iron, t, 6)
    rod(k, [s * hw, 0, hl], [s * hw, 0.62, hl], 0.017, M.iron, t, 6)
    rod(k, [s * hw, 0.36, -hl], [s * hw, 0.36, hl], 0.012, M.iron, t, 5)
  }
  for (const y of [0.92, 0.5]) rod(k, [-hw, y, -hl], [hw, y, -hl], 0.012, M.iron, t, 5)
  for (const x of [-0.24, -0.08, 0.08, 0.24]) rod(k, [x, 0.5, -hl], [x, 0.92, -hl], 0.008, M.iron, t, 4)
  rod(k, [-hw, 0.6, hl], [hw, 0.6, hl], 0.012, M.iron, t, 5)
  soft(k, w - 0.06, 0.13, l - 0.06, 0.04, M.linen, 0, 0.36, 0, t)
  // одеяло: верх — ворс, край у ног — «Ноги»
  k.box(w + 0.02, 0.05, l - 0.42, M.wool, 0, 0.47, 0.18, { parent: t })
  k.box(w + 0.02, 0.24, 0.022, M.nogi, 0, 0.27, hl - 0.015, { parent: t })
  soft(k, w - 0.22, 0.12, 0.34, 0.05, M.linen, 0, 0.48, -hl + 0.26, t)
}

/** Сундучок: деревянный, окованный жестью, с замком. */
function trunkShape(k: Kit, M: Mats, t: THREE.Group): void {
  k.box(0.58, 0.27, 0.48, k.mat('#6a4a2c', { rough: 0.8 }), 0, 0, 0, { parent: t })
  for (const x of [-0.2, 0.2]) k.box(0.03, 0.275, 0.485, M.tin, x, 0, 0, { parent: t })
  k.box(0.585, 0.03, 0.485, k.mat('#4a3220', { rough: 0.8 }), 0, 0.24, 0, { parent: t })
  k.box(0.06, 0.07, 0.01, M.brass, 0, 0.14, 0.245, { parent: t })
}

/** Голландская печь в изразцах с медной дверцей. */
function tileStove(k: Kit, M: Mats, x: number, y: number, z: number, w: number, d: number, h: number): void {
  const g = k.group(x, y, z)
  k.box(w, h, d, M.stove, 0, 0, 0, { parent: g })
  k.box(w + 0.08, 0.1, d + 0.08, M.white, 0, h, 0, { parent: g })
  k.box(w + 0.04, 0.12, d + 0.04, M.white, 0, 0, 0, { parent: g })
  k.box(0.26, 0.22, 0.02, M.brass, 0, 0.45, d / 2 + 0.006, { parent: g })
  k.box(0.2, 0.14, 0.02, M.iron, 0, 0.95, d / 2 + 0.006, { parent: g })
  k.bake(g)
}

/** Базарная керосиновая лампочка: жестяное донце, стеклянный пузырь. */
function keroLamp(k: Kit, M: Mats, x: number, y: number, z: number, parent?: THREE.Object3D): void {
  const g = k.group(x, y, z, { parent })
  k.lathe(
    [
      [0.001, 0],
      [0.06, 0],
      [0.07, 0.04],
      [0.05, 0.1],
      [0.02, 0.12],
      [0.001, 0.12],
    ],
    M.tin,
    0,
    0,
    0,
    { parent: g },
  )
  k.lathe(
    [
      [0.001, 0.12],
      [0.022, 0.12],
      [0.04, 0.17],
      [0.024, 0.26],
      [0.018, 0.3],
      [0.001, 0.3],
    ],
    M.glass,
    0,
    0,
    0,
    { parent: g, cast: false },
  )
}

/** Стол: доска на четырёх ногах (y — пол). */
function table(k: Kit, M: Mats, x: number, y: number, z: number, w: number, d: number, h: number, top: THREE.Material, parent: THREE.Object3D): void {
  k.box(w, 0.04, d, top, x, y + h - 0.04, z, { parent })
  k.box(w - 0.1, 0.1, d - 0.1, M.wood, x, y + h - 0.14, z, { parent })
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) k.box(0.05, h - 0.04, 0.05, M.wood, x + sx * (w / 2 - 0.07), y, z + sz * (d / 2 - 0.07), { parent })
}

/** Жестяная мисочка с кашей. */
function bowlShape(k: Kit, M: Mats, t: THREE.Group, full = true): void {
  k.lathe(
    [
      [0.001, 0],
      [0.05, 0],
      [0.078, 0.05],
      [0.082, 0.052],
      [0.072, 0.012],
      [0.001, 0.012],
    ],
    M.tin,
    0,
    0,
    0,
    { parent: t },
  )
  if (full) k.ball(0.066, M.porridge, 0, 0.022, 0, { parent: t, scale: [1, 0.35, 1], seg: 10 })
}

/** Жестяная кружка. */
function mugShape(k: Kit, M: Mats, t: THREE.Group): void {
  k.cyl(0.04, 0.038, 0.09, M.tin, 0, 0, 0, { parent: t, seg: 12 })
  const h = new THREE.Mesh(new THREE.TorusGeometry(0.025, 0.006, 5, 10, Math.PI), M.tin)
  h.position.set(0.04, 0.045, 0)
  h.rotation.z = -Math.PI / 2
  t.add(h)
}

/** Лозунг на куске туальденора, прибитый к стене (лицом к +Z или повёрнутый). */
function banner(k: Kit, tex: THREE.Texture, w: number, h: number, x: number, y: number, z: number, parent: THREE.Object3D, ry = 0): THREE.Mesh {
  const m = k.plane(w, h, k.mat('#ffffff', { map: tex, rough: 0.95 }), x, y, z, { parent, ry, receive: true })
  return m
}

// ───────────── комнаты ─────────────

function kitchen(k: Kit, M: Mats): { paddle: THREE.Group; steam: THREE.Sprite[]; cap: THREE.Group } {
  const g = k.group()
  // плита вдоль левой стены — кирпич, чугунный верх; дымоход в стену
  const { x0, x1, z0, z1, h } = RANGE
  k.box(x1 - x0, h, z1 - z0, M.brick, (x0 + x1) / 2, 0, (z0 + z1) / 2, { parent: g })
  k.box(x1 - x0 + 0.04, 0.05, z1 - z0 + 0.04, M.iron, (x0 + x1) / 2, h, (z0 + z1) / 2, { parent: g })
  for (const zz of [-3.9, -2.6]) k.box(0.02, 0.26, 0.34, M.iron, x1 + 0.006, 0.18, zz, { parent: g })
  k.box(0.7, H1 - h - 1.2, 0.9, M.brick, x0 + 0.35, h + 1.2, BOILER.z, { parent: g })
  k.box(0.9, 0.12, 1.1, M.white, x0 + 0.45, h + 1.15, BOILER.z, { parent: g })
  // «большой бельевой котел»: оцинкованный бак с ручками
  k.lathe(
    [
      [0.001, 0],
      [BOILER.r - 0.04, 0],
      [BOILER.r, 0.05],
      [BOILER.r, BOILER.h - 0.03],
      [BOILER.r + 0.025, BOILER.h],
      [BOILER.r - 0.02, BOILER.h],
      [BOILER.r - 0.02, 0.08],
      [0.001, 0.08],
    ],
    M.tin,
    BOILER.x,
    h + 0.05,
    BOILER.z,
    { parent: g },
  )
  k.cyl(BOILER.r - 0.03, BOILER.r - 0.03, 0.02, k.mat('#6a4a2a', { rough: 1 }), BOILER.x, h + BOILER.h - 0.06, BOILER.z, { parent: g })
  for (const s of [-1, 1]) {
    const hd = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.012, 5, 10, Math.PI), M.iron)
    hd.position.set(BOILER.x, h + BOILER.h - 0.12, BOILER.z + s * (BOILER.r + 0.01))
    hd.rotation.y = s > 0 ? 0 : Math.PI
    g.add(hd)
  }
  // посудная полка с мисками на задней стене, стол, ведро, поленья
  const shelfX = 149.1
  for (const y of [1.25, 1.65, 2.05]) k.box(0.62, 0.03, 0.26, M.woodL, shelfX, y, ZB + 0.15, { parent: g })
  table(k, M, 148.9, 0, -3.2, 1.2, 0.7, 0.78, M.woodL, g)
  k.box(0.5, 0.04, 0.32, M.woodL, 148.7, 0.78, -3.25, { parent: g })
  k.cyl(0.14, 0.12, 0.3, M.tin, 147.6, 0, -1.0, { parent: g })
  for (let i = 0; i < 8; i++) k.cyl(0.05, 0.05, 0.5, k.mat('#7a6246', { rough: 1 }), 146.35 + (i % 4) * 0.11, 0.05 + Math.floor(i / 4) * 0.1, -1.6, { parent: g, rx: 90, seg: 6 })
  // табуретка
  const [sx, sz] = STOOL
  k.box(0.36, 0.04, 0.36, M.woodL, sx, 0.46, sz, { parent: g })
  for (const a of [-1, 1]) for (const b of [-1, 1]) k.box(0.04, 0.46, 0.04, M.woodL, sx + a * 0.14, 0, sz + b * 0.14, { parent: g })
  // бочка кислой капусты: клёпки, обручи, гнёт из досок
  const [bx, bz] = BARREL
  k.lathe(
    [
      [0.001, 0],
      [0.3, 0],
      [0.35, 0.36],
      [0.31, 0.72],
      [0.29, 0.72],
      [0.29, 0.62],
      [0.001, 0.62],
    ],
    k.mat('#6a4e34', { rough: 0.95 }),
    bx,
    0,
    bz,
    { parent: g },
  )
  k.cyl(0.28, 0.28, 0.02, k.mat('#c8c494', { rough: 1 }), bx, 0.62, bz, { parent: g })
  for (const y of [0.1, 0.62]) {
    const hp = new THREE.Mesh(new THREE.TorusGeometry(y < 0.4 ? 0.315 : 0.31, 0.012, 5, 22), M.iron)
    hp.rotation.x = Math.PI / 2
    hp.position.set(bx, y, bz)
    g.add(hp)
  }
  k.bake(g)
  // миски на полке (копиями)
  const bowls: Put[] = []
  for (const y of [1.28, 1.68, 2.08]) for (const dx of [-0.2, 0, 0.2]) bowls.push({ x: shelfX + dx, y, z: ZB + 0.15 })
  stamp(k, (t) => bowlShape(k, M, t, false), bowls, k.root)
  // мешалка в котле
  const paddle = k.group(BOILER.x + 0.1, h + 0.4, BOILER.z, { rz: -18 })
  k.box(0.04, 1.0, 0.03, M.woodL, 0, 0, 0, { parent: paddle })
  // чад над котлом
  const steam = Array.from({ length: 5 }, () => k.puff('#bdb4a4', 0.35, BOILER.x, h + 0.8, BOILER.z, 0.3))
  // колпак повара — на голове куклы (ставится потом)
  const cap = new THREE.Group()
  return { paddle, steam, cap }
}

/** Огнетушитель «Эклер»: красный жестяной конус с наклейкой, ручкой и соском. */
function eclairShape(k: Kit, M: Mats): THREE.Group {
  const g = new THREE.Group()
  const red = k.mat('#ffffff', { map: eclairMap(), rough: 0.5, metal: 0.3 })
  k.lathe(
    [
      [0.001, 0],
      [0.11, 0],
      [0.115, 0.02],
      [0.06, 0.52],
      [0.03, 0.56],
      [0.001, 0.56],
    ],
    red,
    0,
    0,
    0,
    { parent: g },
  )
  k.cyl(0.012, 0.016, 0.06, M.brass, 0, 0.56, 0, { parent: g })
  k.ball(0.022, M.brass, 0, 0.63, 0, { parent: g })
  const hd = new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.008, 5, 12, Math.PI), M.iron)
  hd.position.set(0, 0.5, -0.06)
  g.add(hd)
  return g
}

function corridor(k: Kit, M: Mats): { eclair: THREE.Group; crushed: THREE.Group; nail: V3; foam: THREE.Group; mop: THREE.Group } {
  const g = k.group()
  // «ржавый гвоздь» в стене
  const nail: V3 = [ECLAIR.x, ECLAIR.y + 0.58, ECLAIR.z + 0.03]
  rod(k, [nail[0], nail[1], ZB + 0.02], [nail[0], nail[1], ZB + 0.09], 0.006, M.rust, g, 5)
  // ведро и швабра у двери в кухню
  k.cyl(0.13, 0.11, 0.28, M.tin, 152.95, 0, -4.7, { parent: g })
  k.bake(g)
  const mop = k.group(153.85, 0, -4.9, { rz: 8 })
  k.cyl(0.018, 0.018, 1.45, M.woodL, 0, 0.1, 0, { parent: mop })
  k.box(0.32, 0.08, 0.06, k.mat('#8a8070', { rough: 1 }), 0, 0, 0, { parent: mop })
  const eclair = eclairShape(k, M)
  eclair.position.set(ECLAIR.x, ECLAIR.y, ECLAIR.z + 0.12)
  k.root.add(eclair)
  // растоптанный «Эклер» — сплющенная жесть
  const crushed = k.group(153.2, 0.03, -2.2, { ry: 30 })
  k.box(0.32, 0.05, 0.24, k.mat('#a82416', { rough: 0.6, metal: 0.3 }), 0, 0, 0, { parent: crushed, rz: 6 })
  k.box(0.12, 0.03, 0.14, k.mat('#8a1c10', { rough: 0.6, metal: 0.3 }), 0.2, 0, 0.05, { parent: crushed, ry: 40 })
  crushed.visible = false
  // пена: на потолке, на полу
  const foam = k.group()
  const foamM = k.mat('#f2efe6', { rough: 0.6 })
  for (let i = 0; i < 9; i++) k.ball(0.18 + (i % 3) * 0.06, foamM, 152.9 + Math.sin(i * 2.1) * 0.5, H1 - 0.06, -3.2 + i * 0.32, { parent: foam, scale: [1.4, 0.35, 1.1], seg: 8, cast: false })
  for (let i = 0; i < 12; i++) k.ball(0.2 + (i % 4) * 0.05, foamM, 152.8 + Math.sin(i * 1.7) * 0.55, 0.02, -3.6 + i * 0.36, { parent: foam, scale: [1.5, 0.22, 1.2], seg: 8, cast: false })
  foam.visible = false
  return { eclair, crushed, nail, foam, mop }
}

function hallBits(k: Kit, M: Mats): void {
  const g = k.group()
  // керосиновая лампочка на стене у двери
  k.box(0.04, 0.04, 0.2, M.iron, 157.9, 2.0, ZB + 0.12, { parent: g })
  keroLamp(k, M, 157.9, 2.04, ZB + 0.2, g)
  // приказы на стене вестибюля
  for (let i = 0; i < 2; i++) k.plane(0.3, 0.41, k.mat('#ffffff', { map: orderTex(i + 3), rough: 0.9 }), 156.6 + i * 0.4, 1.5, ZB + 0.032, { parent: g, receive: true })
  k.bake(g)
}

function dining(k: Kit, M: Mats): { bowls: THREE.InstancedMesh[]; horn: THREE.Group } {
  const g = k.group()
  const { x, z0, z1, w, h } = DTABLE
  // общий стол — доски на козлах, клеёнка
  k.box(w, 0.045, z1 - z0, k.mat('#8a7a62', { rough: 0.6 }), x, h - 0.045, (z0 + z1) / 2, { parent: g })
  for (const zz of [z0 + 0.3, (z0 + z1) / 2, z1 - 0.3]) {
    for (const s of [-1, 1]) k.box(0.05, h - 0.05, 0.06, M.wood, x + s * 0.3, 0, zz, { parent: g, rz: s * 6 })
    k.box(w - 0.1, 0.06, 0.06, M.wood, x, h - 0.2, zz, { parent: g })
  }
  // печь в углу; керосиновая лампа над столом
  tileStove(k, M, 167.35, 0, 0.8, 0.7, 0.7, 2.6)
  rod(k, [x, H1 - 0.02, (z0 + z1) / 2], [x, 2.55, (z0 + z1) / 2], 0.006, M.iron, g, 4)
  keroLamp(k, M, x, 2.25, (z0 + z1) / 2, g)
  k.cyl(0.0, 0.22, 0.1, k.mat('#e6dfcf', { rough: 0.6 }), x, 2.5, (z0 + z1) / 2, { parent: g, seg: 14 })
  k.bake(g)
  // лозунги Александра Яковлевича, «художественно выполненные Александрой Яковлевной»
  const bz = ZB + 0.034
  banner(k, sloganTex('trebuh', ['ТЩАТЕЛЬНО ПЕРЕЖЕВЫВАЯ ПИЩУ,', 'ТЫ ПОМОГАЕШЬ ОБЩЕСТВУ'], { border: true }), 5.2, 0.62, (R.din[0] + R.din[1]) / 2, 3.25, bz, k.root)
  banner(k, sloganTex('pischa', ['ПИЩА —', 'ИСТОЧНИК ЗДОРОВЬЯ'], { border: true }), 1.6, 0.62, 164.55, 1.95, bz, k.root)
  banner(k, sloganTex('yaitso', ['ОДНО ЯЙЦО СОДЕРЖИТ', 'СТОЛЬКО ЖЕ ЖИРОВ,', 'СКОЛЬКО ½ ФУНТА МЯСА'], { border: true }), 0.9, 0.78, 161.85, 1.75, bz, k.root)
  banner(k, sloganTex('myaso', ['МЯСО —', 'ВРЕДНО'], { border: true, red: [0, 1] }), 0.9, 0.62, 167.25, 1.75, bz, k.root)
  // миски с кашей на столе (флаг bowls)
  const puts: Put[] = []
  for (const zz of [-3.6, -3.0, -2.4, -1.6, -1.0, -0.4]) {
    puts.push({ x: x - 0.25, y: h, z: zz })
    puts.push({ x: x + 0.25, y: h, z: zz })
  }
  puts.push({ x, y: h, z: -3.85 })
  const bowls = stamp(k, (t) => bowlShape(k, M, t), puts, k.root)
  // громкоговоритель «в углу на мытом паркете»: ящик, изогнутая шея, раструб
  const horn = k.group(RADIO[0], RADIO[1], RADIO[2], { ry: -35 })
  k.box(0.42, 0.3, 0.32, k.mat('#3a2e24', { rough: 0.6 }), 0, 0, 0, { parent: horn })
  for (const s of [-1, 1]) k.ball(0.03, M.brass, s * 0.1, 0.15, 0.165, { parent: horn })
  taper(
    k,
    [
      [0, 0.28, -0.02],
      [0, 0.55, -0.05],
      [0, 0.8, 0.05],
      [0, 0.92, 0.22],
    ],
    (t) => 0.035 + t * 0.03,
    k.mat('#2e241c', { rough: 0.5 }),
    { parent: horn, seg: 20, sides: 10 },
  )
  const bell = k.lathe(
    [
      [0.06, 0],
      [0.1, 0.12],
      [0.2, 0.3],
      [0.32, 0.42],
      [0.3, 0.43],
      [0.18, 0.31],
      [0.08, 0.12],
      [0.05, 0],
    ],
    k.mat('#4a3a2c', { rough: 0.45, side: THREE.DoubleSide }),
    0,
    0.9,
    0.2,
    { parent: horn },
  )
  bell.rotation.x = Math.PI / 2 - 0.35
  return { bowls, horn }
}

function alkhenRoom(k: Kit, M: Mats): { banner: THREE.Object3D; food: THREE.Group } {
  const g = k.group()
  // ковёр с красным узором
  const rug = tm(
    k,
    canvasTex('sb8-rug', 256, 192, (ctx, w, h, rnd) => {
      ctx.fillStyle = '#7a2a1e'
      ctx.fillRect(0, 0, w, h)
      ctx.strokeStyle = '#d8b880'
      ctx.lineWidth = 6
      ctx.strokeRect(12, 12, w - 24, h - 24)
      ctx.fillStyle = '#2e2a3a'
      ctx.fillRect(28, 28, w - 56, h - 56)
      ctx.fillStyle = '#b8402a'
      for (let i = 0; i < 6; i++) {
        ctx.beginPath()
        ctx.ellipse(w / 2, h / 2, 70 - i * 10, 46 - i * 7, 0, 0, Math.PI * 2)
        ctx.strokeStyle = i % 2 ? '#d8b880' : '#b8402a'
        ctx.lineWidth = 4
        ctx.stroke()
      }
      speckle(ctx, w, h, rnd, 2000, 0.15)
    }),
    { rough: 1 },
  )
  k.box(2.8, 0.008, 2.0, rug, ATABLE[0], 0.002, ATABLE[1], { parent: g, cast: false })
  // круглый стол под белой скатертью
  const [ax, az] = ATABLE
  k.cyl(0.07, 0.12, 0.74, M.wood, ax, 0, az, { parent: g, seg: 10 })
  k.cyl(0.6, 0.6, 0.03, M.linen, ax, 0.74, az, { parent: g, seg: 28 })
  k.cyl(0.6, 0.64, 0.22, M.linen, ax, 0.53, az, { parent: g, seg: 28 })
  // конторка: книги, чернильница, счёты
  const [dx, dz] = DESK
  table(k, M, dx, 0, dz, 1.2, 0.62, 0.8, M.wood, g)
  k.box(0.42, 0.03, 0.3, k.mat('#e8e0cc', { rough: 0.9 }), dx - 0.1, 0.8, dz + 0.05, { parent: g, ry: 8 })
  k.box(0.22, 0.05, 0.3, k.mat('#3a2a20', { rough: 0.7 }), dx + 0.38, 0.8, dz - 0.1, { parent: g })
  k.cyl(0.03, 0.035, 0.05, k.mat('#2a2a3a', { rough: 0.2 }), dx - 0.45, 0.8, dz - 0.15, { parent: g })
  k.box(0.36, 0.02, 0.22, M.wood, dx + 0.32, 0.86, dz + 0.1, { parent: g, rx: -60 })
  // кровать с периной и горой подушек, гардероб, буфет
  k.box(1.0, 0.5, 2.0, M.wood, 174.15, 0, -3.9, { parent: g })
  soft(k, 0.96, 0.24, 1.96, 0.08, k.mat('#c8b8a0', { rough: 1 }), 174.15, 0.5, -3.9, g)
  for (let i = 0; i < 3; i++) soft(k, 0.64 - i * 0.08, 0.14, 0.4, 0.06, M.linen, 174.15, 0.74 + i * 0.12, -4.6, g)
  k.box(1.1, 2.3, 0.6, M.oakD, 173.9, 0, -0.9, { parent: g, ry: -90 })
  k.box(1.4, 1.0, 0.5, M.oak, 171.4, 0, ZB + 0.28, { parent: g })
  k.box(1.3, 0.9, 0.3, M.oakD, 171.4, 1.0, ZB + 0.2, { parent: g })
  // венские стулья
  const vienna = (x: number, z: number, ry: number) => {
    const c = k.group(x, 0, z, { parent: g, ry })
    k.cyl(0.2, 0.2, 0.03, M.wood, 0, 0.45, 0, { parent: c, seg: 16 })
    for (const [a, b] of [
      [-0.14, 0.12],
      [0.14, 0.12],
    ])
      rod(k, [a, 0.45, b], [a * 1.2, 0, b * 1.2], 0.014, M.oakD, c, 6)
    taper(
      k,
      [
        [-0.14, 0, -0.16],
        [-0.15, 0.45, -0.15],
        [-0.17, 0.85, -0.2],
        [0, 0.95, -0.22],
        [0.17, 0.85, -0.2],
        [0.15, 0.45, -0.15],
        [0.14, 0, -0.16],
      ],
      0.014,
      M.oakD,
      { parent: c, seg: 40, sides: 6 },
    )
  }
  vienna(ax - 0.75, az - 0.3, 75)
  vienna(ax + 0.75, az - 0.2, -80)
  vienna(ax + 0.1, az - 0.85, 5)
  vienna(dx, dz - 0.6, 0)
  k.bake(g)
  // лозунг, который рисует Сашхен
  const ban = k.plane(1.3, 0.34, k.mat('#ffffff', { map: paintTex(), rough: 1 }), ax, 0.772, az, { rx: -90 })
  // обед: «бутылку зубровки, домашние грибки, форшмак из селедки, украинский борщ с мясом первого сорта,
  // курицу с рисом и компот из сушеных яблок»
  const food = k.group(ax, 0.77, az)
  const porcelain = k.mat('#f2eee4', { rough: 0.3 })
  const glassG = new THREE.MeshStandardMaterial({ color: '#7a9a6a', roughness: 0.1, metalness: 0.1, transparent: true, opacity: 0.65 })
  k.lathe(
    [
      [0.001, 0],
      [0.035, 0],
      [0.036, 0.16],
      [0.014, 0.22],
      [0.012, 0.28],
      [0.001, 0.28],
    ],
    glassG,
    0.12,
    0,
    -0.18,
    { parent: food },
  )
  rod(k, [0.12, 0.02, -0.18], [0.125, 0.2, -0.17], 0.002, k.mat('#c8c070', { rough: 1 }), food, 3)
  // супница с борщом и тарелки — борщ красный
  k.lathe(
    [
      [0.001, 0],
      [0.09, 0],
      [0.13, 0.08],
      [0.12, 0.13],
      [0.001, 0.13],
    ],
    porcelain,
    0,
    0,
    0.02,
    { parent: food },
  )
  const borsch = k.mat('#b42a1c', { rough: 0.4 })
  for (const [px, pz] of [
    [-0.36, -0.12],
    [0.38, 0.0],
    [0.02, -0.4],
  ]) {
    k.cyl(0.12, 0.09, 0.03, porcelain, px, 0, pz, { parent: food, seg: 18 })
    k.cyl(0.095, 0.095, 0.006, borsch, px, 0.024, pz, { parent: food, seg: 18 })
  }
  // курица с рисом, грибки, форшмак на селёдочнице, компот
  k.cyl(0.17, 0.14, 0.025, porcelain, -0.2, 0, 0.28, { parent: food, seg: 18 })
  k.ball(0.13, k.mat('#ece6d4', { rough: 1 }), -0.2, 0.02, 0.28, { parent: food, scale: [1, 0.35, 0.8] })
  k.ball(0.07, k.mat('#a8743e', { rough: 0.6 }), -0.2, 0.07, 0.28, { parent: food, scale: [1.2, 0.8, 0.9] })
  k.cyl(0.08, 0.07, 0.02, porcelain, 0.25, 0, 0.3, { parent: food, seg: 14 })
  for (let i = 0; i < 6; i++) k.ball(0.018, k.mat('#5a3a20', { rough: 0.6 }), 0.25 + Math.cos(i) * 0.04, 0.03, 0.3 + Math.sin(i) * 0.04, { parent: food, seg: 6 })
  k.box(0.26, 0.015, 0.11, porcelain, 0.3, 0, 0.12, { parent: food, ry: 30 })
  k.ball(0.06, k.mat('#c8b494', { rough: 1 }), 0.3, 0.015, 0.12, { parent: food, scale: [1.6, 0.4, 0.7] })
  const glassC = new THREE.MeshStandardMaterial({ color: '#c8a070', roughness: 0.1, metalness: 0.1, transparent: true, opacity: 0.6 })
  k.cyl(0.06, 0.055, 0.2, glassC, -0.32, 0, 0.12, { parent: food, seg: 14 })
  for (const [px, pz] of [
    [-0.28, -0.3],
    [0.28, -0.24],
    [0.05, 0.42],
  ])
    k.lathe(
      [
        [0.001, 0],
        [0.02, 0],
        [0.004, 0.02],
        [0.004, 0.05],
        [0.022, 0.09],
        [0.001, 0.09],
      ],
      glassG,
      px,
      0,
      pz,
      { parent: food, cast: false },
    )
  return { banner: ban, food }
}

function bedroom(k: Kit, M: Mats): void {
  const y = Y2
  const cots: Put[] = COTS_BED.map((x) => ({ x, y, z: ZB + COT.l / 2 + 0.14 }))
  for (const x of COTS_ORPH) cots.push({ x, y, z: ZB + COT.l / 2 + 0.14 })
  stamp(k, (t) => cotShape(k, M, t), cots, k.root)
  // сундучки под кроватями — «выдвинутые ... ровно на одну треть»
  const trunks: Put[] = cots.map((c) => ({ x: c.x, y: y + 0.003, z: c.z + COT.l / 2 - 0.48 / 2 + 0.48 / 3 }))
  stamp(k, (t) => trunkShape(k, M, t), trunks, k.root)
  const g = k.group()
  tileStove(k, M, 146.45, y, -4.75, 0.7, 0.7, 2.7)
  // скамейка вдоль стены, тумбочка с лампочкой
  k.box(0.4, 0.62, 0.36, M.woodL, (COTS_BED[0] + COTS_BED[1]) / 2, y, -4.5, { parent: g })
  keroLamp(k, M, (COTS_BED[0] + COTS_BED[1]) / 2, y + 0.62, -4.5, g)
  k.box(0.4, 0.62, 0.36, M.woodL, (COTS_ORPH[1] + COTS_ORPH[2]) / 2, y, -4.6, { parent: g })
  // у сирот: пустые бутылки, банка из-под тюльки, одежда на гвоздях
  const bottle = k.mat('#4a5a44', { rough: 0.2 })
  for (let i = 0; i < 3; i++) k.cyl(0.035, 0.035, 0.28, bottle, 171.0 + i * 0.12, y, -2.8 - (i % 2) * 0.1, { parent: g, seg: 8, rz: i === 2 ? 90 : 0 })
  k.cyl(0.08, 0.08, 0.04, M.tin, (COTS_ORPH[1] + COTS_ORPH[2]) / 2, y + 0.62, -4.6, { parent: g, seg: 12 })
  for (let i = 0; i < 3; i++) k.box(0.05, 0.7, 0.34, M.toile, R.orph[0] + 0.06, y + 1.05, -0.2 + i * 0.42, { parent: g })
  k.bake(g)
}

function circleRoom(k: Kit, M: Mats): { benchKolya: THREE.Object3D } {
  const y = Y2
  const g = k.group()
  // стол у левой стены
  table(k, M, 161.85, y, -1.9, 0.8, 1.4, 0.76, M.woodL, g)
  // «рыжая фисгармония»: корпус, клавиатура, регистры, пюпитр, педали
  const hg = k.group(HARM.x, y, HARM.z, { parent: g })
  const ginger = k.mat('#a8582a', { rough: 0.45 })
  k.box(1.25, 0.72, 0.5, ginger, 0, 0.12, 0, { parent: hg })
  k.box(1.25, 0.12, 0.44, k.mat('#7a3e1a', { rough: 0.5 }), 0, 0, 0.02, { parent: hg })
  k.box(1.3, 0.05, 0.56, ginger, 0, 0.84, 0, { parent: hg })
  k.box(1.25, 0.55, 0.14, ginger, 0, 0.89, -0.18, { parent: hg })
  k.box(1.3, 0.06, 0.2, k.mat('#7a3e1a', { rough: 0.5 }), 0, 1.44, -0.18, { parent: hg })
  k.plane(1.0, 0.13, k.mat('#ffffff', { map: keysTex(), rough: 0.4 }), 0, 0.78, 0.23, { parent: hg, rx: -80 })
  for (let i = 0; i < 8; i++) k.cyl(0.012, 0.012, 0.03, M.white, -0.45 + i * 0.13, 1.05, -0.1, { parent: hg, rx: 90, seg: 6 })
  for (const s of [-1, 1]) k.box(0.22, 0.04, 0.3, k.mat('#3a2a20', { rough: 0.7 }), s * 0.18, 0.05, 0.3, { parent: hg, rx: 12 })
  // камин гостиной (тот же, что в воспоминании, memory.ts) — холодный; на полке базарная лампочка
  const fz = -3.75
  const fx = R.circ[1] - 0.03
  k.box(0.42, 1.12, 1.5, M.marbleD, fx - 0.21, y, fz, { parent: g })
  k.box(0.52, 0.08, 1.68, M.marble, fx - 0.26, y + 1.12, fz, { parent: g })
  k.box(0.06, 0.72, 0.8, k.mat('#171310', { rough: 1 }), fx - 0.42, y + 0.06, fz, { parent: g })
  k.box(0.05, 0.6, 0.72, M.iron, fx - 0.44, y + 0.06, fz, { parent: g, cast: false })
  keroLamp(k, M, fx - 0.22, y + 1.2, fz + 0.45, g)
  k.bake(g)
  // лозунг «от окна до окна»
  banner(k, sloganTex('orkestr', ['«ДУХОВОЙ ОРКЕСТР — ПУТЬ', 'К КОЛЛЕКТИВНОМУ ТВОРЧЕСТВУ»']), 2.6, 0.62, HARM.x, y + 2.35, ZB + 0.034, k.root)
  // приказы, наклеенные на «утюженный мрамор»
  for (let i = 0; i < 4; i++) k.plane(0.3, 0.41, k.mat('#ffffff', { map: orderTex(i), rough: 0.9 }), R.circ[0] + 0.033, y + 1.55 + (i % 2) * 0.48, -2.6 + Math.floor(i / 2) * 0.42, { ry: 90, receive: true })
  for (let i = 0; i < 2; i++) k.plane(0.3, 0.41, k.mat('#ffffff', { map: orderTex(i + 2), rough: 0.9 }), 161.6 + i * 0.36, y + 1.6, ZB + 0.033, { receive: true })
  // скамейки хора — по дуге, лицом к середине
  const kolya = benchSpot(-45)
  const other = benchSpot(45)
  const din: Put[] = [-3.0, -1.1].flatMap((z) => [
    { x: DTABLE.x - 1.1, y: 0, z, ry: 90 },
    { x: DTABLE.x + 1.1, y: 0, z, ry: -90 },
  ])
  stamp(k, (t) => benchShape(k, M, t), [kolya, other, { x: 160.65, y: 0, z: 0.3, ry: -90 }, { x: 146.4, y: Y2, z: -1.0, ry: 90 }, { x: 170.25, y: Y2, z: -3.0, ry: -90 }, ...din], k.root)
  // «Коля» на верхней планке спинки
  const kg = k.group(kolya.x, y, kolya.z, { ry: kolya.ry })
  const sg = k.group(0, 0.82, -0.2 - (0.82 - 0.44) * 0.26, { parent: kg, rx: -14 })
  k.plane(0.42, 0.07, k.mat('#ffffff', { map: kolyaTex(), rough: 0.9 }), 0.25, 0.0425, 0.0165, { parent: sg })
  return { benchKolya: kg }
}

/** Место скамейки хора: по дуге вокруг середины, повёрнута к ней. */
function benchSpot(deg: number): Put {
  const a = deg * D2R
  const r = 1.45
  const x = CHOIR[0] + Math.sin(a) * r
  const z = CHOIR[1] - Math.cos(a) * r
  return { x, y: Y2, z, ry: turnTo(x, z, CHOIR[0], CHOIR[1]) }
}

function redCorner(k: Kit, M: Mats): void {
  const y = Y2
  const g = k.group()
  const [tx, tz] = RTABLE
  // стол под красным сукном
  table(k, M, tx, y, tz, 1.3, 0.8, 0.76, M.red, g)
  k.box(1.34, 0.31, 0.84, M.red, tx, y + 0.46, tz, { parent: g })
  // графин с водой, кружки
  const glass = new THREE.MeshStandardMaterial({ color: '#d8e4e0', roughness: 0.05, metalness: 0.1, transparent: true, opacity: 0.45 })
  k.lathe(
    [
      [0.001, 0],
      [0.07, 0],
      [0.08, 0.1],
      [0.03, 0.2],
      [0.022, 0.27],
      [0.03, 0.3],
      [0.001, 0.3],
    ],
    glass,
    tx - 0.3,
    y + 0.76,
    tz,
    { parent: g, cast: false },
  )
  // красные флаги крест-накрест над окном, полка с брошюрами
  const flag = k.mat('#b02818', { rough: 0.8, side: THREE.DoubleSide })
  for (const s of [-1, 1]) {
    rod(k, [168.9, y + 3.5, ZB + 0.08], [168.9 + s * 0.85, y + 4.15, ZB + 0.3], 0.015, M.wood, g, 5)
    const f = k.plane(0.55, 0.36, flag, 168.9 + s * 0.62, y + 3.9, ZB + 0.25, { parent: g })
    f.rotation.z = -s * 0.5
  }
  for (const yy of [1.3, 1.7]) k.box(0.26, 0.03, 1.2, M.woodL, R.red[0] + 0.16, y + yy, -3.6, { parent: g })
  for (let i = 0; i < 14; i++) k.box(0.18, 0.24, 0.035, k.mat(['#8a3a2a', '#5a5a4a', '#6a5040'][i % 3], { rough: 0.9 }), R.red[0] + 0.15, y + 1.33 + Math.floor(i / 7) * 0.4, -4.1 + (i % 7) * 0.14, { parent: g })
  k.bake(g)
  // кружки на столе
  stamp(k, (t) => mugShape(k, M, t), [0, 1, 2, 3].map((i) => ({ x: tx + 0.05 + i * 0.13, y: y + 0.76, z: tz + (i % 2 ? 0.12 : -0.1) })), k.root)
  // стенгазета на правой стене
  k.plane(0.75, 1.0, k.mat('#ffffff', { map: gazetaTex(), rough: 0.9 }), R.red[1] - 0.033, y + 1.9, -2.6, { ry: -90, receive: true })
  // пустое место, где стоял стул
  k.plane(0.62, 0.62, new THREE.MeshStandardMaterial({ map: spotTex(), transparent: true, roughness: 0.6, depthWrite: false }), SPOT[0], y + 0.004, SPOT[1], { rx: -90 })
}

function attic(k: Kit, M: Mats): { candle: THREE.Sprite } {
  const g = k.group()
  // дымоходы через чердак — кирпичные трубы
  for (const x of [150.0, 158.0, 165.6]) k.box(0.62, RIDGE - YA - 0.35, 0.62, M.brick, x, YA, -3.0, { parent: g })
  // хлам: сломанная скамейка, рамы, ящик
  for (let i = 0; i < 3; i++) k.box(0.8 - i * 0.1, 0.6, 0.05, M.wood, 162.6 + i * 0.08, YA, -2.4 + i * 0.1, { parent: g, rx: -14 })
  k.box(0.7, 0.4, 0.5, M.wood, 154.8, YA, -2.6, { parent: g })
  k.bake(g)
  // солнечный луч сквозь щель в кровле
  const beam = new THREE.Mesh(
    new THREE.PlaneGeometry(0.35, 3.0),
    new THREE.MeshBasicMaterial({ color: '#fff2d0', transparent: true, opacity: 0.16, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false }),
  )
  beam.position.set(160.6, YA + 1.2, -2.2)
  beam.rotation.set(0.5, 0.2, 0.35)
  k.root.add(beam)
  const candle = k.puff('#ffc070', 0.09, 0, 0, 0, 0.95)
  return { candle }
}

// ───────────── видение: стул, которого нет ─────────────

function ghostChair(k: Kit, CM: ChairMats): THREE.Group {
  const ghost: ChairMats = {
    wood: new THREE.MeshStandardMaterial({ color: '#8a5a30', roughness: 0.4, transparent: true, opacity: 0.55, depthWrite: false }),
    dark: new THREE.MeshStandardMaterial({ color: '#5e3a1e', roughness: 0.5, transparent: true, opacity: 0.55, depthWrite: false }),
    cloth: new THREE.MeshStandardMaterial({ map: (CM.cloth as THREE.MeshStandardMaterial).map, roughness: 0.85, transparent: true, opacity: 0.6, depthWrite: false }),
    brass: new THREE.MeshStandardMaterial({ color: '#c9a24a', roughness: 0.3, metalness: 0.85, transparent: true, opacity: 0.6, depthWrite: false }),
  }
  const c = gambsChair(k, CHOIR[0], CHOIR[1] + 0.2, 15, { mats: ghost, y: Y2 + 0.02 })
  const halo = k.puff('#fff4d8', 1.6, CHOIR[0], Y2 + 0.6, CHOIR[1] + 0.2, 0.0)
  c.group.add(halo)
  halo.position.set(0, 0.55, 0)
  return c.group
}

// ───────────── люди ─────────────

/** Место куклы: точка, поворот, поза; seat — сидит (угол основания-кегли); from — откуда идёт. */
type Sp = { x: number; z: number; y?: number; turn: number; pose?: Pose; seat?: number; from?: P2; speed?: number; frame?: View3D; hide?: boolean }
const STAND: Pose = { legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], sit: false, lean: 0, twist: 0, bow: 0, head: [0, 0, 0] }
const SIT: Pose = { sit: true, seat: 0.46, armL: ARMS.lap, armR: ARMS.lap }
const at = (x: number, z: number, turn: number, pose: Pose = {}, more: Partial<Sp> = {}): Sp => ({ x, z, y: 0, turn, pose, ...more })
const up = (x: number, z: number, turn: number, pose: Pose = {}, more: Partial<Sp> = {}): Sp => ({ x, z, y: Y2, turn, pose, ...more })
const loft = (x: number, z: number, turn: number, pose: Pose = {}, more: Partial<Sp> = {}): Sp => ({ x, z, y: YA, turn, pose, ...more })
const seated = (x: number, z: number, turn: number, pose: Pose = {}, y = 0, seat = 0.46): Sp => ({ x, z, y, turn, pose: { ...SIT, seat, ...pose }, seat: 62 })
/** Встать вокруг предмета лицом к нему. */
const round = (c: P2, dx: number, dz: number, pose: Pose = {}): Sp => at(c[0] + dx, c[1] + dz, turnTo(c[0] + dx, c[1] + dz, c[0], c[1]), pose)

/** Кадры на ходу: лестница, черная лестница, двор. */
const STAIR_FRAME: View3D = { at: [157.6, 2.6, -2.2], w: 7.2, h: 6.2, pitch: 6 }
const LADDER_FRAME: View3D = { at: [152.9, 3.0, -1.6], w: 3.6, h: 6.4, pitch: 4 }
const YARD_FRAME: View3D = { at: [BACKDOOR.x + 0.4, 1.5, 1.8], w: 5.4, h: 3.6, yaw: -25, pitch: 6 }

/** Где Остап. */
const O_AT: Record<string, Sp> = {
  door: { x: FRONT.x + 0.32, z: FRONT.z - 0.12, y: FRONT.step, turn: 180, pose: { armR: [70, -6, 30, -10], armL: ARMS.down, head: [0, -4, 0] } },
  vest: at(159.4, -3.6, 15, { head: [-20, -18, 0], armL: ARMS.back, armR: ARMS.back }, { from: [159.7, -4.9], speed: 0.7 }),
  stairs: at(155.0, 0.6, 180, {}, { frame: STAIR_FRAME }),
  choirdoor: up(161.75, -4.45, 95, { head: [0, -4, 0], armL: ARMS.back, armR: ARMS.back }),
  ask: up(162.45, -3.55, 120, { armR: [40, -10, 50, -20] }, { from: [161.75, -4.45] }),
  hand: up(162.75, -3.25, 115, { armR: [56, -12, 22, -10] }),
  look: up(162.7, -1.2, 160, { head: [0, 8, 0], armL: ARMS.back, armR: ARMS.back }),
  slogan: up(163.6, -3.3, 175, { head: [0, -12, 0], armL: ARMS.back, armR: ARMS.back }),
  front: up(165.6, -1.4, 100, {}, { from: [162.9, -2.6], speed: 1.3 }),
  orders: up(161.95, -2.4, -95, { head: [0, -10, 0], armL: ARMS.back, armR: [40, -12, 60, -20] }),
  bed: up(150.75, -3.5, -80, { armL: ARMS.back, armR: ARMS.back, head: [0, 6, 0] }),
  kitchen: at(149.5, -2.45, -105, { armL: ARMS.back, armR: ARMS.back }, { from: [151.0, -4.4] }),
  sniff: at(149.5, -2.6, -125, { head: [24, -8, 12], armL: ARMS.back, armR: ARMS.back }),
  eclair: at(153.5, -3.75, 175, { armL: ARMS.back, armR: ARMS.back, head: [0, -6, 0] }, { from: [152.4, -4.4] }),
  test: at(153.55, -3.3, 160, { armL: [92, -6, 40, -20], armR: [92, -6, 40, -20], head: [0, -10, 0] }),
  hang: at(153.45, -4.3, 180, { armL: [120, -6, 20, -20], armR: [120, -6, 20, -20] }),
  attic: loft(158.9, -0.1, -130, { bow: 22, head: [0, 10, 0], armR: [40, -10, 50, -20] }),
  ladder: at(152.15, -3.6, 180, {}, { frame: LADDER_FRAME }),
  cabbage: at(149.15, -3.0, 130, { armL: ARMS.back, armR: ARMS.back, head: [0, 6, 0] }),
  dinner: seated(ATABLE[0] + 0.75, ATABLE[1] - 0.2, -80, { armL: [40, -6, 60, -20], armR: [40, -6, 60, -20] }),
  bow: at(ATABLE[0] + 0.35, ATABLE[1] + 0.55, -120, { bow: 40, armR: [50, -20, 30, -10], armL: [-10, 30, 20, 0], head: [0, 20, 0] }),
  toast: seated(ATABLE[0] + 0.75, ATABLE[1] - 0.2, -80, { armR: [130, -16, 40, -20], armL: ARMS.lap }),
  thank: at(ATABLE[0] + 0.9, ATABLE[1] + 0.25, -110, { bow: 26, head: [0, 12, 0] }),
  red: up(169.95, -0.75, -140, { armL: ARMS.back, armR: ARMS.back }, { from: [167.6, -1.5] }),
  girls: up(169.5, -1.0, -130, { armL: [40, 10, 40, -10], armR: [40, -10, 40, -10], head: [0, 4, 0] }),
  walk: at(156.6, -0.6, -100, {}, { from: [159.3, -1.5], speed: 0.8 }),
  leave: at(153.6, 0.55, 10, { armL: ARMS.back, armR: ARMS.back, head: [-14, 6, 0] }, { from: [153.45, -4.1], speed: 0.6 }),
  pasha: at(153.55, -0.5, -170, { bow: 10, head: [0, 14, 0], armL: ARMS.back, armR: ARMS.back }, { from: [153.6, 0.6], speed: 0.6 }),
  bribe: at(153.6, 0.55, -150, { armR: [50, -10, 40, -20] }),
  exit: at(159.75, -4.55, 180, { armR: [70, 6, 30, -10] }, { from: [157.0, -0.4], speed: 1.2 }),
  kick: at(159.75, -4.75, 180, {}),
  out: { x: FRONT.x + 0.7, z: FRONT.z + 0.9, y: FRONT.walk, turn: 20, pose: { bow: 18, armR: [-30, 10, 70, 40], armL: [20, 20, 30, 0], head: [-10, 10, 0] } },
}

/** Где Альхен. */
const A_AT: Record<string, Sp> = {
  office: seated(DESK[0], DESK[1] - 0.55, 0, { bow: 14, head: [0, 22, 0], armL: [40, -10, 60, -20], armR: [40, -10, 60, -20] }),
  pair: at(ATABLE[0] - 0.55, ATABLE[1] + 0.5, 120, { armL: ARMS.back, armR: ARMS.back, head: [10, 8, 0] }),
  greet: at(157.0, -1.4, -55, { bow: 30, armL: ARMS.back, armR: [30, -10, 40, -10], head: [0, 18, 0] }),
  conduct: up(CHOIR[0], CHOIR[1] + 0.1, 180, { armL: [100, 30, 40, 0], armR: [100, 30, 40, 0] }),
  hand: up(163.4, -3.05, -70, { armR: [56, -12, 22, -10], bow: 8 }),
  shy: up(163.4, -3.05, -70, { bow: 16, head: [0, 26, 0], armL: ARMS.front, armR: ARMS.front }),
  guide: up(165.4, -1.45, 80, { armR: [70, 40, 20, 0], head: [-50, 0, 0] }),
  front: up(166.2, -1.2, 90, {}, { from: [163.6, -2.2], speed: 1.3 }),
  orders: up(162.8, -2.0, -60, { bow: 10, armL: ARMS.front, armR: ARMS.front, head: [0, 14, 0] }),
  bed: up(150.95, -2.6, -100, { bow: 10, armL: ARMS.front, armR: ARMS.front }),
  kitchen: at(150.5, -2.75, -100, { bow: 8, armL: ARMS.front, armR: ARMS.front, head: [0, 16, 0] }, { from: [151.0, -4.4] }),
  eclair: at(153.75, -2.6, -160, { armL: ARMS.front, armR: ARMS.front, head: [0, 10, 0] }),
  shock: at(153.75, -2.6, -160, { lean: -4, armL: [70, 20, 20, 0], armR: [70, -20, 20, 0], head: [0, -10, 0] }),
  attic: loft(157.6, -0.4, 110, { bow: 24, armR: [70, -14, 50, -20], head: [0, 10, 0] }),
  push: at(149.55, -2.75, 60, { lean: 8, twist: -20, armL: ARMS.back, armR: [60, 10, 60, -40], head: [0, 10, 0] }),
  shrug: at(149.55, -2.75, 60, { armL: [30, 50, 20, 0], armR: [30, 50, 20, 0], head: [0, 14, 10] }),
  dinner: seated(ATABLE[0] - 0.75, ATABLE[1] - 0.3, 75, { armL: [40, -6, 60, -20], armR: [40, -6, 60, -20] }),
  toast: seated(ATABLE[0] - 0.75, ATABLE[1] - 0.3, 75, { armR: [120, -16, 40, -20], armL: ARMS.lap }),
  red: up(168.4, -2.5, -40, { armL: [30, 20, 30, 0], armR: [30, -20, 30, 0], head: [0, 4, 0] }),
  search: up(167.85, -1.2, -100, { bow: 50, armL: [60, 6, 20, -10], armR: [60, -6, 20, -10], head: [0, 20, 0] }),
  run: up(167.4, -1.5, -95, {}, { from: [168.4, -2.5], speed: 2.2, hide: true }),
  fight: at(153.9, -1.5, -150, { armL: [70, 20, 20, 0], armR: [70, -20, 20, 0], bow: 12 }),
  walk: at(155.9, -0.2, -100, {}, { from: [158.7, -1.0], speed: 0.8 }),
  leave: at(153.1, 0.15, 0, { armL: ARMS.front, armR: ARMS.front }, { from: [153.75, -2.6], speed: 0.6 }),
  bribe: at(153.05, -0.2, 40, { bow: 18, head: [0, 22, 0], armR: [56, -14, 22, -10], armL: ARMS.back }, { from: [152.9, -2.2], speed: 0.7 }),
}

/** Где Сашхен. */
const S_AT: Record<string, Sp> = {
  paint: at(ATABLE[0] + 0.05, ATABLE[1] + 0.62, 180, { bow: 30, head: [0, 26, 0], armR: [50, -14, 40, -20], armL: [30, 6, 50, -20] }),
  dinner: seated(ATABLE[0] + 0.1, ATABLE[1] - 0.85, 5, { armL: ARMS.lap, armR: [40, -6, 60, -20] }),
  laugh: seated(ATABLE[0] + 0.1, ATABLE[1] - 0.85, 5, { armL: ARMS.lap, armR: [110, -10, 60, -20], head: [0, -16, 6] }),
}

/** Где повар. */
const P_AT: Record<string, Sp> = {
  stool: seated(STOOL[0], STOOL[1], 40, { armL: ARMS.lap, armR: ARMS.lap, bow: 8 }),
  stand: at(147.55, -3.2, -90, { armR: [60, -10, 40, -20], armL: ARMS.down }),
  corridor: at(152.95, -3.55, 60, { armL: ARMS.down, armR: ARMS.down, head: [-20, 0, 0] }),
  capoff: at(152.95, -3.45, 60, { lean: -6, armL: [140, 20, 30, 0], armR: [140, -20, 30, 0], head: [0, -14, 0] }),
}

/** Четыре Яковлевича и Паша Эмильевич (по порядку романа). */
const Y_AT: Record<string, Sp[]> = {
  eat: [
    seated(163.45, -1.0, 90, { armL: [40, -6, 60, -20], armR: [50, -6, 70, -30] }),
    seated(165.65, -1.6, -90, { armL: [40, -6, 60, -20], armR: [50, -6, 70, -30] }),
    seated(163.45, -0.4, 90, { armL: [40, -6, 60, -20], armR: [50, -6, 70, -30] }),
    seated(165.65, -1.0, -90, { armL: [40, -6, 60, -20], armR: [50, -6, 70, -30] }),
    seated(165.65, -0.4, -90, { armL: [44, -6, 60, -20], armR: [60, -6, 80, -30] }),
  ],
  rise: [
    at(161.5, -1.55, -90, {}, { from: [163.2, -1.0], speed: 1.0, hide: true }),
    at(161.5, -1.55, -90, {}, { from: [165.9, -1.6], speed: 0.9, hide: true }),
    at(161.5, -1.55, -90, {}, { from: [163.2, -0.4], speed: 0.95, hide: true }),
    at(161.5, -1.55, -90, {}, { from: [165.9, -1.0], speed: 0.85, hide: true }),
    at(161.5, -1.55, -90, {}, { from: [165.9, -0.4], speed: 0.8, hide: true }),
  ],
  orphans: [
    up(COTS_ORPH[0] + 0.55, -3.1, 160, { armL: ARMS.down, armR: ARMS.down }),
    seated(COTS_ORPH[1], -2.4, 0, {}, Y2, 0.5),
    up(COTS_ORPH[2] - 0.55, -2.3, -150, { armL: ARMS.crossed, armR: ARMS.crossedB }),
    seated(COTS_ORPH[0], -2.6, 0, {}, Y2, 0.5),
    up(173.4, -1.2, -120, { armL: [40, -6, 60, -20], armR: [70, -6, 80, -40] }),
  ],
  cabbage: [
    round(BARREL, -0.62, -0.1, { bow: 20, armR: [70, -6, 30, -20], armL: ARMS.down, head: [0, 20, 0] }),
    round(BARREL, -0.36, -0.58, { bow: 18, armR: [60, -6, 90, -30], armL: [70, -6, 30, -20], head: [0, 16, 0] }),
    round(BARREL, 0.14, -0.68, { bow: 22, armL: [70, -6, 30, -20], armR: ARMS.down, head: [0, 20, 0] }),
    round(BARREL, 0.6, -0.42, { bow: 10, armR: [90, -10, 110, -40], armL: ARMS.down }),
    round(BARREL, 0.7, 0.1, { bow: 6, armR: [80, -10, 120, -40], armL: [30, -6, 40, -10], head: [-16, -6, 0] }),
  ],
  search: [
    up(165.2, -0.6, 160, { bow: 40, head: [0, 30, 0] }),
    up(162.8, -3.9, -10, { bow: 35, head: [0, 26, 0], armL: [60, 6, 20, -10], armR: [60, -6, 20, -10] }),
    up(169.95, -2.9, -60, { bow: 45, head: [0, 30, 0] }),
    up(164.5, -3.7, 170, { armL: [60, 20, 20, 0], armR: [60, -20, 20, 0] }),
    up(168.8, -2.45, -170, { bow: 30, armR: [50, -10, 30, -20], armL: [40, 6, 40, -10], head: [-10, 20, 0] }),
  ],
  isidor: [{ x: 153.25, z: -1.55, y: 0, turn: 30, pose: { armL: [140, 20, 20, 0], armR: [140, -20, 20, 0] } }, ...[1, 2, 3, 4].map(() => ({ x: 0, z: 0, turn: 0, hide: true }))],
  run: [
    { x: 0, z: 0, turn: 0, hide: true },
    up(167.4, -1.5, -95, {}, { from: [169.4, -3.1], speed: 2.0, hide: true }),
    up(167.4, -1.5, -95, {}, { from: [169.9, -2.0], speed: 2.1, hide: true }),
    up(167.4, -1.5, -95, {}, { from: [169.2, -1.0], speed: 1.9, hide: true }),
    up(167.4, -1.5, -95, {}, { from: [168.6, -2.2], speed: 2.3, hide: true }),
  ],
  fight: [
    { x: 153.2, z: -1.6, y: 0.0, turn: 30, pose: { armL: [140, 20, 20, 0], armR: [140, -20, 20, 0] } },
    at(152.95, -2.9, 40, { bow: 30, armL: [70, 10, 20, 0], armR: [70, -10, 20, 0] }),
    at(153.9, -2.8, -40, { bow: 26, armL: [80, 10, 20, 0], armR: [80, -10, 20, 0] }),
    at(153.75, -1.0, -160, { armL: [60, 20, 30, 0], armR: [60, -20, 30, 0] }),
    at(153.35, -2.25, 0, { armL: [30, 20, 20, 0], armR: [30, -20, 20, 0], bow: 8 }),
  ],
}

/** Паша Эмильевич отдельно. */
const PA_AT: Record<string, Sp> = {
  search: up(168.2, -3.6, 160, { bow: 30, armR: [60, -10, 40, -20], armL: [40, 10, 40, -10], head: [0, 20, 0] }, { from: [169.6, -2.6], speed: 0.4 }),
  stomp: at(153.35, -2.25, 0, { armL: [30, 20, 20, 0], armR: [30, -20, 20, 0], bow: 8 }),
  talk: at(153.05, -1.7, 20, { armL: ARMS.back, armR: ARMS.back, head: [-10, -6, 0] }),
  go: at(152.95, -3.4, -170, {}, { from: [153.05, -1.7], speed: 0.5 }),
  back: at(153.0, -2.0, 15, { armL: [40, 20, 40, 0], armR: [50, -20, 50, 0], head: [0, 4, 0] }),
  sold: { x: BACKDOOR.x, z: BACKDOOR.z, y: BACKDOOR.y, turn: 10, pose: { armL: [74, 10, 40, -20], armR: [74, -10, 40, -20], head: [-24, 0, 0] } },
}

/** Старухи (до двенадцати): куда кого ставит флаг bab. */
const choirAt = (deg: number, r: number, seat = false, bend = 0): Sp => {
  const a = deg * D2R
  const x = CHOIR[0] + Math.sin(a) * r
  const z = CHOIR[1] - Math.cos(a) * r
  const turn = turnTo(x, z, CHOIR[0], CHOIR[1])
  const neck: Pose = { head: [0, -16, 0], bow: -4 - bend, armL: ARMS.lap, armR: ARMS.lap }
  return seat ? { x, z, y: Y2, turn, pose: { ...SIT, ...neck }, seat: 62 } : { x, z, y: Y2, turn, pose: { ...neck, armL: ARMS.front, armR: ARMS.front } }
}
const benchSeats = (deg: number): Sp[] => {
  const b = benchSpot(deg)
  const a = (b.ry ?? 0) * D2R
  return [-0.56, 0, 0.56].map((o) => ({ x: b.x + Math.cos(a) * o, z: b.z - Math.sin(a) * o, y: Y2, turn: b.ry ?? 0, pose: { ...SIT, head: [0, -16, 0], bow: -6, armL: ARMS.lap, armR: ARMS.lap }, seat: 62 }))
}
const B_AT: Record<string, Sp[]> = {
  greet: [at(157.75, -0.9, -150, { bow: 20, head: [0, 10, 0] }), at(158.35, -1.35, -140, { bow: 12, head: [10, 6, 0] })],
  choir: [...benchSeats(-45), ...benchSeats(45), choirAt(-78, 2.05), choirAt(-22, 2.2), choirAt(22, 2.2), choirAt(78, 2.05), choirAt(-52, 2.45), choirAt(52, 2.45)],
  band: [
    up(162.9, -3.0, 40, { armL: [60, -10, 70, -30], armR: [60, -10, 70, -30], head: [0, -10, 0] }),
    up(164.0, -3.7, 10, { armL: [70, -10, 80, -30], armR: [60, -10, 70, -30] }),
    up(165.3, -3.1, -40, { armL: [80, 10, 60, -20], armR: [80, -10, 60, -20], head: [0, -14, 0] }),
    up(164.4, -2.2, -10, { armL: [50, -10, 80, -30], armR: [50, -10, 80, -30], bow: 10 }),
  ],
  bow: [up(146.5, -3.0, 70, { bow: 52, head: [0, 30, 0], armL: ARMS.front, armR: ARMS.front }), up((COTS_BED[0] + COTS_BED[1]) / 2, -3.65, 60, { bow: 48, head: [0, 28, 0], armL: ARMS.front, armR: ARMS.front }), up((COTS_BED[1] + COTS_BED[2]) / 2, -3.6, 55, { bow: 50, head: [0, 30, 0], armL: ARMS.front, armR: ARMS.front })],
  flee: [at(156.4, -0.7, -110, { lean: 6, armL: [80, 30, 30, 0], armR: [80, -30, 30, 0] }, { from: [158.8, -1.4], speed: 1.4 }), at(161.9, -2.6, 160, { bow: 30, armL: [130, 20, 20, 0], armR: [130, -20, 20, 0] })],
  carry: [0, 1, 2, 3, 4].map((i) => at(161.45, -1.55, 95, { armL: [56, -6, 70, -30], armR: [56, -6, 70, -30], head: [0, 10, 0] }, { from: [154.9 + i * 0.95, 0.55 - i * 0.38], speed: 0.38, hide: true })),
  eat: [
    seated(163.45, -3.6, 90, { armL: [36, -6, 60, -20], armR: [44, -6, 76, -30], bow: 10 }),
    seated(163.45, -3.0, 90, { armL: [36, -6, 60, -20], armR: [44, -6, 76, -30], bow: 12 }),
    seated(163.45, -2.4, 90, { armL: [36, -6, 60, -20], armR: [44, -6, 76, -30], bow: 10 }),
    seated(163.45, -1.6, 90, { armL: [36, -6, 60, -20], armR: [44, -6, 76, -30], bow: 14 }),
    seated(165.65, -3.6, -90, { armL: [36, -6, 60, -20], armR: [44, -6, 76, -30], bow: 12 }),
    seated(165.65, -3.0, -90, { armL: [36, -6, 60, -20], armR: [44, -6, 76, -30], bow: 10 }),
    seated(165.65, -2.4, -90, { armL: [36, -6, 60, -20], armR: [44, -6, 76, -30], bow: 14 }),
    seated(164.55, -4.3, 0, { armL: [36, -6, 60, -20], armR: [44, -6, 76, -30], bow: 10 }),
  ],
  float: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => at(161.45, -1.55, -90, {}, { from: [[163.2, 163.2, 163.2, 163.2, 165.9, 165.9, 165.9, 164.55][i], [-3.6, -3.0, -2.4, -1.6, -3.6, -3.0, -2.4, -4.0][i]], speed: 0.3 + (i % 3) * 0.05, hide: true })),
  search: [up(169.9, -0.6, -130, { armL: ARMS.front, armR: ARMS.front, head: [-30, 4, 0] }), up(170.15, -1.4, -110, { armL: ARMS.front, armR: ARMS.front, head: [-40, 6, 0] }), up(167.8, -0.3, 150, { armL: ARMS.front, armR: ARMS.front, head: [30, 0, 0] })],
  girls: [
    up(168.6, -0.4, 130, { armR: [70, -10, 40, -20], armL: ARMS.front, head: [0, -8, 0] }),
    up(168.75, -1.75, 60, { armL: [60, 10, 40, -10], armR: ARMS.front, head: [0, -10, 0] }),
    up(170.05, -1.95, -10, { armR: [80, -10, 30, -20], armL: ARMS.front, head: [0, -8, 0] }),
    up(170.2, -0.2, -150, { armL: ARMS.front, armR: [60, -10, 50, -20], head: [0, -6, 0] }),
  ],
  wash: [
    at(152.95, -4.55, 30, { squat: true, bow: 60, armL: [70, 10, 20, 0], armR: [80, -10, 20, 0], head: [0, 20, 0] }),
    at(153.75, -3.8, -20, { squat: true, bow: 58, armL: [80, 10, 20, 0], armR: [70, -10, 20, 0], head: [0, 20, 0] }),
    at(153.1, -3.0, 40, { squat: true, bow: 62, armL: [70, 10, 20, 0], armR: [80, -10, 20, 0], head: [0, 22, 0] }),
  ],
}
// хор расходится «мелкими радостными шажками» — к двери на площадку
B_AT.leave = B_AT.choir.map((s, i) => ({ ...at(161.75, -4.45, -90, {}, { from: [s.x, s.z], speed: 0.3 + (i % 4) * 0.04, hide: true }), y: Y2 }))
// между едой и разговором старухи только поворачивают головы
B_AT.gossip = B_AT.eat.map((s, i) => ({ ...s, pose: { ...s.pose, head: [i % 2 ? 40 : -40, 0, 0] as [number, number, number], armR: ARMS.lap } }))

/** Внешности двенадцати старух (общие — с ними же глава V, свои — главы VIII). */
const BABS = [KOKUSHKINA, STARUKHI[0], STARUHA_SHAWL, STARUKHI[1], STARUKHI[2], STARUHA_TALL, STARUKHI[3], STARUHA_TINY, STARUKHI[4], STARUKHI[0], STARUKHI[2], STARUKHI[1]]

export const INSIDE_CAST = [OSTAP_VEST, ALKHEN, SASHKHEN, PASHA, ISIDOR, AFANASY, KIRILL, OLEG, POVAR, KOKUSHKINA, STARUHA_SHAWL, STARUHA_TALL, STARUHA_TINY, STARUKHI[3], STARUKHI[4], PEREKUP]

interface People {
  kicking: () => boolean
  ostap: Doll
  alkhen: Doll
  pasha: Doll
  babs: Doll[]
  yak: Doll[]
}

function people(k: Kit, M: Mats, views: Record<string, View3D>, P: { cap: THREE.Group; eclair: THREE.Group; crushed: THREE.Group; foam: THREE.Group; candle: THREE.Sprite; horn: THREE.Group }): People {
  const ostap = doll(k, OSTAP_VEST, O_AT.vest.x, O_AT.vest.z, { ...STAND })
  const alkhen = doll(k, ALKHEN, A_AT.office.x, A_AT.office.z, { ...STAND })
  const sash = doll(k, SASHKHEN, S_AT.paint.x, S_AT.paint.z, { ...STAND })
  const povar = doll(k, POVAR, P_AT.stool.x, P_AT.stool.z, { ...STAND })
  const yak = [ISIDOR, AFANASY, KIRILL, OLEG, PASHA].map((L) => doll(k, L, 0, 0, { ...STAND }))
  const pasha = yak[4]
  const babs = BABS.map((L) => doll(k, L, 0, 0, { ...STAND }))
  const perekup = doll(k, PEREKUP, BACKDOOR.x + 0.95, 3.1, { ...STAND, turn: -160, armR: [60, -10, 30, -20], head: [0, -14, 0] })
  for (const d of [ostap, alkhen, sash, povar, perekup, ...yak, ...babs]) d.root.visible = false
  k.talker('ostap', ostap)
  k.talker('alkhen', alkhen)
  k.talker('pasha', pasha)

  // полубакенбарды Сашхен
  const sS = SASHKHEN.h / 1.75
  const whisk = k.mat('#3b2a20', { rough: 0.8 })
  for (const s of [-1, 1]) k.ball(0.028 * sS, whisk, s * 0.097 * sS, -0.035 * sS, 0.05 * sS, { parent: sash.head, scale: [0.75, 1.6, 0.9], seg: 10, cast: false })
  // колпак повара из туальденора
  const sP = POVAR.h / 1.75
  const cap = P.cap
  povar.head.add(cap)
  cap.position.set(0, 0.11 * sP, -0.004 * sP)
  k.cyl(0.1 * sP, 0.09 * sP, 0.13 * sP, M.toile, 0, 0, 0, { parent: cap, seg: 14 })
  k.ball(0.115 * sP, M.toile, 0, 0.15 * sP, 0, { parent: cap, scale: [1, 0.55, 1], seg: 14 })
  const capHome = cap.position.clone()
  // румянец Альхена: оболочка поверх головы, краснеет снизу вверх
  const sA = ALKHEN.h / 1.75
  const blushMap = blushTex()
  const blushM = new THREE.MeshBasicMaterial({ color: '#e0301c', transparent: true, opacity: 0.55, alphaMap: blushMap, depthWrite: false, fog: false })
  const blush = new THREE.Mesh(new THREE.SphereGeometry(0.119 * sA, 20, 14), blushM)
  blush.position.set(0, 0.03 * sA, 0.004 * sA)
  blush.visible = false
  alkhen.head.add(blush)
  // свеча в руке Альхена на чердаке
  const candleG = k.group(0, -0.08, 0.04, { parent: alkhen.armR.c })
  k.cyl(0.012, 0.012, 0.12, M.linen, 0, 0, 0, { parent: candleG, seg: 6 })
  candleG.add(P.candle)
  P.candle.position.set(0, 0.16, 0)
  candleG.visible = false
  // стул Гамбса в руках Паши (двор: «С черного хода вынес перекупщику»)
  const chairG = k.group(0, 0, 0, { parent: pasha.root })
  gambsChair(k, 0, 0.32, 180, { parent: chairG, y: 0.52 })
  chairG.visible = false
  // «Эклер» в руках Остапа, когда он его испытывает
  const eclairHome = P.eclair.position.clone()
  // миски в руках у старух, трубы у «капеллы», тряпки у моющих
  const held = babs.map((d) => {
    const bw = k.group(0.02, -0.07, 0.12, { parent: d.armR.c })
    bowlShape(k, M, bw)
    bw.visible = false
    return bw
  })
  const brassBig = k.mat('#c8a050', { rough: 0.25, metal: 0.9 })
  const horns = babs.slice(0, 4).map((d, i) => {
    const hg = k.group(0, 0.32, 0.16, { parent: d.torso })
    if (i === 0) {
      // геликон — «громада металла» вокруг старушки
      const t = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.04, 8, 28), brassBig)
      t.rotation.set(0.2, 0, 0.5)
      hg.add(t)
      k.cyl(0.28, 0.08, 0.3, brassBig, 0.2, 0.2, -0.05, { parent: hg, seg: 18, rx: -20 })
    } else if (i === 1) {
      k.cyl(0.02, 0.02, 0.5, brassBig, 0, 0.05, 0.1, { parent: hg, rx: 80, seg: 8 })
      k.cyl(0.09, 0.02, 0.16, brassBig, 0, 0.1, 0.6, { parent: hg, rx: 80, seg: 12 })
    } else if (i === 2) {
      k.cyl(0.18, 0.14, 0.5, brassBig, 0, -0.1, 0.12, { parent: hg, seg: 16 })
      k.cyl(0.24, 0.18, 0.12, brassBig, 0, 0.4, 0.12, { parent: hg, seg: 16 })
    } else {
      const t = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.025, 6, 20), brassBig)
      t.rotation.y = Math.PI / 2
      hg.add(t)
      k.cyl(0.12, 0.03, 0.18, brassBig, 0, 0.05, -0.18, { parent: hg, rx: -70, seg: 12 })
    }
    hg.visible = false
    return hg
  })
  const rags = babs.slice(0, 3).map((d) => {
    const r = k.box(0.22, 0.03, 0.16, k.mat('#8a8070', { rough: 1 }), 0, -0.07, 0.05, { parent: d.armR.c, cast: false })
    r.visible = false
    return r
  })
  // проксики для голосов старух и громкоговорителя
  const voices: (Doll | null)[] = [null, null, null]
  for (let i = 0; i < 3; i++) k.talker(`star${i + 1}`, { say: (sec: number) => voices[i]?.say(sec) })
  let radioUntil = 0
  let clock = 0
  k.talker('radio', { say: (sec: number) => (radioUntil = clock + sec) })

  // ── расстановка ──
  type St = { cur: string; seq: number }
  const S = new Map<Doll, St>()
  const roomOf = (sp: Sp) => {
    const y = sp.y ?? 0
    if (sp.x < 100) return sp.x < 30 ? 'street' : 'yard'
    const level = y > 6 ? 'a' : y > 2 ? 'u' : 'g'
    const xs = level === 'u' ? [R.bed[1], R.cor[1], R.hall[1], R.circ[1], R.red[1]] : [R.kit[1], R.cor[1], R.hall[1], R.din[1]]
    return level + xs.filter((x) => sp.x > x).length
  }
  const cur = new Map<Doll, Sp | null>()
  const go = (d: Doll, sp: Sp | null, key: string) => {
    const st = S.get(d) ?? { cur: '?', seq: 0 }
    S.set(d, st)
    if (key === st.cur) return
    const prev = cur.get(d) ?? null
    st.cur = key
    const my = ++st.seq
    cur.set(d, sp)
    if (!sp || (sp.hide && !sp.from)) {
      d.root.visible = false
      return
    }
    d.root.visible = true
    d.root.rotation.x = 0
    const pose = { ...STAND, ...(sp.pose ?? {}) }
    const walk: Pose = { ...STAND, armL: ARMS.down, armR: ARMS.down, ...(sp.pose?.armL && sp.pose.armL[0] > 50 ? { armL: sp.pose.armL, armR: sp.pose.armR } : {}) }
    const arrive = () => {
      if (S.get(d)!.seq !== my) return
      if (sp.hide) {
        d.root.visible = false
        return
      }
      void d.pose({ ...pose, turn: sp.turn }, 0.5)
      if (sp.seat) seatLegs(d, sp.seat)
    }
    const same = !!prev && roomOf(prev) === roomOf(sp) && !prev.seat && !sp.seat
    d.root.position.y = sp.y ?? 0
    seatLegs(d, 0)
    if (sp.from && !(same && prev && Math.hypot(prev.x - sp.x, prev.z - sp.z) < 0.6)) {
      d.place(sp.from[0], sp.from[1], turnTo(sp.from[0], sp.from[1], sp.x, sp.z))
      d.set({ ...walk })
      void d.walkTo(sp.x, sp.z, sp.speed ?? 1.0).then(arrive)
    } else if (same && Math.hypot(prev!.x - sp.x, prev!.z - sp.z) > 0.3) {
      void d.pose(walk, 0.3)
      void d.walkTo(sp.x, sp.z, sp.speed ?? 1.0).then(arrive)
    } else {
      d.place(sp.x, sp.z, sp.turn)
      d.set({ ...pose, turn: sp.turn })
      if (sp.seat) seatLegs(d, sp.seat)
    }
  }

  // ── кадры говорящих — туда, где они сейчас ──
  const frame = (id: string, d: Doll, others: Doll[]) => {
    const sp = cur.get(d)
    if (!sp || !d.root.visible) return
    if (sp.frame) {
      views[id] = sp.frame
      return
    }
    const room = roomOf(sp)
    const near = others.filter((o) => {
      const os = cur.get(o)
      return o !== d && o.root.visible && os && roomOf(os) === room && Math.hypot(os.x - sp.x, os.z - sp.z) < 2.4
    })
    let cx = sp.x
    let cz = sp.z
    let span = 0
    for (const o of near) {
      const os = cur.get(o)!
      cx += (os.x - sp.x) * 0.3
      cz += (os.z - sp.z) * 0.3
      span = Math.max(span, Math.hypot(os.x - sp.x, os.z - sp.z))
    }
    const sit = !!sp.seat
    const w = Math.max(1.9, span * 1.25 + 1.3)
    const y = (sp.y ?? 0) + (sit ? 0.95 : 1.2)
    views[id] = { at: [cx, y, cz + 0.15], w, h: w * 0.78, yaw: clamp((cx - sp.x) * -6, -12, 12), pitch: sit ? 8 : 4 }
  }

  let isidorDown = false
  let povarKey = ''
  k.flagHooks.push((f: Flags) => {
    go(ostap, O_AT[f.o8] ?? null, f.o8 ?? '')
    go(alkhen, A_AT[f.alk] ?? null, f.alk ?? '')
    go(sash, S_AT[f.sash] ?? null, f.sash ?? '')
    go(povar, P_AT[f.povar] ?? null, f.povar ?? '')
    // Яковлевичи и Паша; Паша — сам по себе, если у него свой флаг
    const ys = Y_AT[f.yak] ?? []
    yak.forEach((d, i) => {
      if (i === 4 && f.pasha) go(d, PA_AT[f.pasha] ?? null, 'p:' + f.pasha)
      else go(d, ys[i] ?? null, 'y:' + (f.yak ?? '') + i)
    })
    // старухи
    const bs = B_AT[f.bab] ?? []
    babs.forEach((d, i) => go(d, bs[i] ?? null, 'b:' + (f.bab ?? '') + i))
    held.forEach((h, i) => (h.visible = f.bab === 'carry' && i < 5))
    horns.forEach((h) => (h.visible = f.bab === 'band'))
    rags.forEach((r) => (r.visible = f.bab === 'wash'))
    // голоса старух — те, что сейчас на виду
    const vis = babs.filter((d) => d.root.visible)
    for (let i = 0; i < 3; i++) voices[i] = vis[[1, 2, 0][i] % Math.max(1, vis.length)] ?? null
    // повалило Исидора
    isidorDown = f.isidor === 'down'
    const isid = yak[0]
    if (isidorDown) {
      isid.root.rotation.x = -1.3
      isid.root.position.y = 0.16
    } else isid.root.rotation.x = 0
    // колпак: на голове или на полу
    const pk = f.povar ?? ''
    if (pk !== povarKey) {
      povarKey = pk
      if (pk === 'capoff') {
        k.root.attach(cap)
        cap.position.set(153.6, 0.06, -3.0)
        cap.rotation.set(1.4, 0.3, 0.2)
      } else {
        povar.head.add(cap)
        cap.position.copy(capHome)
        cap.rotation.set(0, 0, 0)
      }
    }
    // огнетушитель: на гвозде, в руках у Остапа, на полу
    const ec = f.eclair ?? ''
    if (ec === 'test') {
      ostap.armR.c.add(P.eclair)
      P.eclair.position.set(-0.08, -0.05, 0.12)
      P.eclair.rotation.set(Math.PI, 0, 0)
    } else if (ec === 'burst') {
      k.root.add(P.eclair)
      P.eclair.position.set(153.6, 0.12, -4.3)
      P.eclair.rotation.set(0, 0, 1.45)
    } else {
      k.root.add(P.eclair)
      P.eclair.position.copy(eclairHome)
      P.eclair.rotation.set(0, 0, 0)
    }
    P.eclair.visible = ec !== 'dead'
    P.crushed.visible = ec === 'dead'
    P.foam.visible = ec === 'dead' || ec === 'burst' || f.foam === '1'
    candleG.visible = f.alk === 'attic'
    chairG.visible = f.pasha === 'sold'
    chairG.position.set(0, 0, 0)
    perekup.root.visible = f.vision === 'sold'
    // кадры говорящих
    const all = [ostap, alkhen, pasha, sash, povar, ...babs, ...yak.slice(0, 4)]
    frame('ostap', ostap, all)
    frame('alkhen', alkhen, all)
    frame('pasha', pasha, all)
    for (let i = 0; i < 3; i++) {
      const v = voices[i]
      if (v) frame(`star${i + 1}`, v, all)
    }
    if (f.vision === 'sold') views.star2 = YARD_FRAME
  })

  // ── покадрово: дирижёр, хор, лестницы, огнетушитель, громкоговоритель ──
  const path = (pts: V3[], s: number): { p: V3; turn: number; moving: boolean } => {
    let rest = s
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i]
      const b = pts[i + 1]
      const l = Math.hypot(b[0] - a[0], b[2] - a[2])
      if (rest <= l) {
        const t = rest / l
        return { p: [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t], turn: turnTo(a[0], a[2], b[0], b[2]), moving: true }
      }
      rest -= l
    }
    const a = pts[pts.length - 2]
    const b = pts[pts.length - 1]
    return { p: b, turn: turnTo(a[0], a[2], b[0], b[2]), moving: false }
  }
  const UP: V3[] = [
    [155.0, 0, 0.7],
    [155.0, 0, 0.05],
    [155.0, 2.05, -3.75],
    [155.0, 2.05, -4.6],
    [155.65, 2.05, -4.6],
    [LAND2.x0, Y2, -4.6],
    [160.3, Y2, -4.4],
  ]
  const DOWN: V3[] = [
    [152.15, Y2, -3.75],
    [152.15, 0, 0.75],
  ]
  let upT = 0
  let downT = 0
  let lastO = ''
  const hiss = Array.from({ length: 6 }, () => k.puff('#f4f2ea', 0.06, 0, -20, 0, 0))
  const jet = Array.from({ length: 16 }, () => k.puff('#f6f4ec', 0.22, 0, -20, 0, 0))
  const tmp = new THREE.Vector3()
  const hornHome = P.horn.position.clone()
  let hissing = false
  let bursting = false
  let radioOn = false
  let rumble = false
  let blushT = 0
  k.anim((t, dt) => {
    clock = t
    const o8 = S.get(ostap)?.cur ?? ''
    if (o8 !== lastO) {
      lastO = o8
      upT = 0
      downT = 0
    }
    // Остап поднимается по парадной лестнице
    if (o8 === 'stairs') {
      upT += dt
      const r = path(UP, upT * 0.62)
      ostap.root.position.set(r.p[0], r.p[1], r.p[2])
      ostap.v.turn = r.turn
      const ph = upT * 6.4
      const mv = r.moving ? 1 : 0
      ostap.v.legL0 = Math.sin(ph) * 18 * mv
      ostap.v.legR0 = -Math.sin(ph) * 18 * mv
      ostap.v.armL0 = -Math.sin(ph) * 14 * mv
      ostap.v.armR0 = Math.sin(ph) * 14 * mv
    }
    // спускается задом по черной лестнице
    if (o8 === 'ladder') {
      downT += dt
      const r = path(DOWN, Math.min(downT * 0.55, 4.6))
      ostap.root.position.set(r.p[0], r.p[1], r.p[2])
      ostap.v.turn = 180
      ostap.v.armL0 = 70 + Math.sin(downT * 5) * 12
      ostap.v.armR0 = 70 - Math.sin(downT * 5) * 12
      ostap.v.bow = 10
    }
    // дирижёр «отбивал такт обеими руками и, вертясь, покрикивал»
    if (S.get(alkhen)?.cur === 'conduct') {
      alkhen.v.armL0 = 96 + Math.sin(t * 5.2) * 26
      alkhen.v.armR0 = 96 + Math.sin(t * 5.2 + 0.4) * 26
      alkhen.v.armL1 = 30 + Math.cos(t * 5.2) * 14
      alkhen.v.armR1 = 30 + Math.cos(t * 5.2 + 0.4) * 14
      alkhen.v.turn = 180 + Math.sin(t * 0.5) * 150 + Math.sin(t * 2.3) * 10
    }
    // хор: вытянутые шеи качаются
    for (const [i, d] of babs.entries()) {
      const st = S.get(d)?.cur ?? ''
      if (st.startsWith('b:choir')) {
        d.v.headX = -16 + Math.sin(t * 2.6 + i) * 5
        d.v.headZ = Math.sin(t * 1.3 + i * 1.7) * 6
      } else if (st.startsWith('b:eat') || st.startsWith('b:gossip')) {
        d.v.armR2 = 76 + Math.max(0, Math.sin(t * 2.2 + i * 1.3)) * 30
      } else if (st.startsWith('b:wash')) {
        d.v.armR1 = -10 + Math.sin(t * 3 + i) * 24
      } else if (st.startsWith('b:girls')) {
        d.v.armR0 = 70 + Math.sin(t * 3.4 + i * 2) * 22
      }
    }
    // сироты жуют капусту; Паша топчет «Эклер»
    for (const [i, d] of yak.entries()) {
      const st = S.get(d)?.cur ?? ''
      if (st.startsWith('y:cabbage')) d.v.armR2 = 60 + Math.max(0, Math.sin(t * 3 + i * 1.9)) * 60
      if (st.startsWith('y:eat')) d.v.armR2 = 80 + Math.max(0, Math.sin(t * 4 + i)) * 30
    }
    if (S.get(pasha)?.cur === 'p:stomp') {
      pasha.root.position.y = Math.abs(Math.sin(t * 7)) * 0.12
      pasha.v.bow = 8 + Math.abs(Math.sin(t * 7)) * 10
    }
    // огнетушитель шипит: из соска — тонкая струйка
    const ec = P.eclair
    const singing = ec.visible && (ec.parent === ostap.armR.c || ec.position.distanceTo(eclairHome) < 0.01) && (S.get(ostap)?.cur === 'test' || hissing)
    if (singing) {
      ec.updateMatrixWorld()
      tmp.set(0, 0.64, 0).applyMatrix4(ec.matrixWorld)
      hiss.forEach((p, i) => {
        const q = (t * 0.9 + i / hiss.length) % 1
        p.position.set(tmp.x + Math.sin(t * 3 + i) * 0.04 * q, tmp.y + (ec.parent === ostap.armR.c ? -1 : -1) * q * 0.35, tmp.z + q * 0.2)
        p.scale.setScalar(0.03 + q * 0.12)
        p.material.opacity = 0.45 * (1 - q)
      })
    } else for (const p of hiss) p.material.opacity = 0
    // пенная струя: «залившую потолок», «повалившую ... Исидора Яковлевича»
    if (bursting) {
      ec.updateMatrixWorld()
      tmp.set(0, 0.62, 0).applyMatrix4(ec.matrixWorld)
      jet.forEach((p, i) => {
        const q = (t * 1.1 + i / jet.length) % 1
        const a = Math.sin(t * 0.8) * 0.9
        p.position.set(tmp.x + Math.sin(a) * q * 1.2, tmp.y + Math.sin(q * Math.PI * 0.9) * (H1 - 0.6), tmp.z + q * 2.6)
        p.scale.setScalar(0.12 + q * 0.4)
        p.material.opacity = 0.85 * (1 - q * 0.6)
      })
    } else for (const p of jet) p.material.opacity = 0
    // громкоговоритель «подпрыгивая от собственной мощи»
    const loud = t < radioUntil || radioOn
    P.horn.position.set(hornHome.x, hornHome.y + (loud ? Math.abs(Math.sin(t * 19)) * (rumble ? 0.06 : 0.025) : 0), hornHome.z)
    P.horn.rotation.z = loud ? Math.sin(t * 23) * (rumble ? 0.06 : 0.02) : 0
    // румянец
    if (blushT > 0) {
      blushT = Math.max(0, blushT - dt)
      const k2 = blushT > 3.2 ? 1 - (blushT - 3.2) / 1.0 : blushT < 1.2 ? blushT / 1.2 : 1
      blush.visible = true
      blushMap.offset.y = -0.55 + clamp(k2, 0, 1) * 0.6
      blushM.opacity = 0.6 * clamp(k2 * 1.6, 0, 1)
    } else blush.visible = false
  })
  k.flagHooks.push((f) => {
    hissing = f.eclair === 'sing'
    bursting = f.eclair === 'burst'
    radioOn = f.radio === 'on' || f.radio === 'rumble'
    rumble = f.radio === 'rumble'
  })
  k.fx('blush', 0.1, (p) => {
    if (p < 1) blushT = 4.2
  })
  return { kicking: () => S.get(ostap)?.cur === 'kick', ostap, alkhen, pasha, babs, yak }
}

// ───────────── эффекты ─────────────

function effects(k: Kit, doors: DoorObj[], oak: ReturnType<typeof oakDoor>, inside: THREE.Object3D[], ostap: Doll, kicking: () => boolean): void {
  // чад подгоревшей каши — из коридора через вестибюль
  const smoke = Array.from({ length: 10 }, () => k.puff('#a89c88', 0.6, 0, -20, 0, 0))
  k.fx('smell', 7, (p) => {
    smoke.forEach((s, i) => {
      const q = clamp(p * 1.4 - i * 0.04, 0, 1)
      s.position.set(154.6 + q * 4.5 + Math.sin(i * 2.3 + p * 6) * 0.3, 1.4 + Math.sin(i) * 0.4 + q * 0.8, 0.4 - q * 2.2 + Math.cos(i) * 0.4)
      s.scale.setScalar(0.5 + q * 1.4)
      s.material.opacity = 0.32 * Math.sin(q * Math.PI)
    })
  })
  // двери захлопываются «с такою же стремительностью, как дверцы мышеловок», противовесы падают
  const slam = (p: number, i: number) => {
    const d = doors[i]
    const q = clamp(p * 1.6 - (i % 4) * 0.12, 0, 1)
    // быстро закрыть (0…0.15), подскок, постоять, медленно открыть снова
    let a: number
    if (q < 0.15) a = d.open * (1 - q / 0.15)
    else if (q < 0.25) a = d.open * 0.08 * Math.sin(((q - 0.15) / 0.1) * Math.PI)
    else if (q < 0.55) a = 0
    else a = d.open * ((q - 0.55) / 0.45)
    const into = Math.sign(d.hinge.rotation.y) || 1
    d.hinge.rotation.y = into * a * D2R
    if (d.bag) d.bag.position.y = d.bagY + (q > 0.12 && q < 0.6 ? -0.42 * Math.min(1, (q - 0.12) / 0.06) : q >= 0.6 ? -0.42 * (1 - (q - 0.6) / 0.4) : 0)
  }
  k.fx('slam', 2.6, (p) => {
    doors.forEach((_, i) => slam(p, i))
    shakeAt(p, 0.25)
  })
  // «От работы механизмов дрожал весь дом»
  const home = inside.map((o) => o.position.clone())
  const shakeAt = (p: number, amp: number) => {
    const s = p < 1 ? amp * (1 - p) : 0
    inside.forEach((o, i) => o.position.set(home[i].x + Math.sin(p * 90) * 0.012 * s * 4, home[i].y + Math.sin(p * 120 + 1) * 0.01 * s * 4, home[i].z))
  }
  k.fx('shake', 1.4, (p) => shakeAt(p, 1))
  // толчок двери «в полторы тонны весом»
  k.fx('kick', 1.6, (p) => {
    const open = p < 0.35 ? Math.sin((p / 0.35) * Math.PI * 0.5) * 80 : p < 0.45 ? 80 * (1 - (p - 0.35) / 0.1) : 0
    oak.L.rotation.y = -open * D2R
    oak.R.rotation.y = open * D2R
    oak.bag.position.y = oak.bagY + (p < 0.35 ? 0.4 * (p / 0.35) : p < 0.45 ? 0.4 * (1 - (p - 0.35) / 0.1) : 0)
    // Остап — к двери, и вылетает на улицу (если он всё ещё у двери: читатель мог уйти дальше)
    if (!kicking()) return
    if (p < 0.3) ostap.root.position.z = -4.55 - (p / 0.3) * 0.4
    else ostap.root.position.z = -4.95 - Math.min(1, (p - 0.3) / 0.2) * 2.0
    ostap.root.position.y = p > 0.3 && p < 0.55 ? Math.sin(((p - 0.3) / 0.25) * Math.PI) * 0.35 : 0
    ostap.v.bow = p > 0.32 ? -14 : 0
    ostap.root.visible = p < 0.9
    if (p >= 1) shakeAt(1, 0)
    else if (p > 0.42) shakeAt((p - 0.42) / 0.58, 0.6)
  })
}

// ───────────── свет ─────────────

/**
 * Заливающий свет спереди — как софиты над кукольным домиком; идёт за камерой, только внутри дома.
 * Ставится в крючке сцены (до расчёта освещения кадра), как солнце в cameraRig.
 */
function fillLights(k: Kit): void {
  const A = new THREE.PointLight('#fff0dc', 0, 22, 1.2)
  const B = new THREE.PointLight('#fff4e6', 0, 22, 1.2)
  k.root.add(A, B)
  const fwd = new THREE.Vector3()
  const place = (camera: THREE.Camera) => {
    const c = camera.position
    camera.getWorldDirection(fwd)
    const on = c.x > XL - 6 && c.x < XR + 6 && fwd.z < -0.3
    // точка, куда смотрит камера, — на плоскости среза
    const tz = (ZF - c.z) / (fwd.z || -1)
    const lx = clamp(c.x + fwd.x * tz, XL, XR)
    const ly = clamp(c.y + fwd.y * tz, 0.5, RIDGE)
    A.intensity = on ? 46 : 0
    B.intensity = on ? 30 : 0
    A.position.set(lx - 2.4, ly + 1.4, ZF + 3.6)
    B.position.set(lx + 2.8, ly + 0.6, ZF + 4.2)
  }
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, 0, 0, 0, 0, 0, 0], 3))
  const probe = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false, depthTest: false }))
  probe.frustumCulled = false
  probe.renderOrder = -1e6 + 1
  let installed: THREE.Scene | null = null
  probe.onBeforeRender = (_r, scene, camera) => {
    if (installed === scene) return
    installed = scene
    const sc = scene
    const prev = sc.onBeforeRender
    sc.onBeforeRender = function (...args: Parameters<THREE.Scene['onBeforeRender']>) {
      if (k.root.parent !== sc) {
        sc.onBeforeRender = prev
        return prev.apply(this, args)
      }
      prev.apply(this, args)
      const cam = args[2]
      if ((cam as THREE.PerspectiveCamera).isPerspectiveCamera) place(cam)
      return undefined
    }
    place(camera)
  }
  k.root.add(probe)
}

// ───────────── свет и виды ─────────────

export const INSIDE_TIMES: Record<string, TimePreset> = {
  // день внутри: солнце с улицы бьёт в окна, на полу — квадраты света
  inside: {
    sky: ['#aab8be', '#d8d8c8', '#efe6cc'],
    sun: { dir: [0.36, 0.52, -0.78], color: '#fff0d4', power: 3.3 },
    hemi: { sky: '#efe6d2', ground: '#6e5a44', power: 1.3 },
    fog: { color: '#d8d0bc', density: 0.004 },
    exposure: 1.28,
    sat: 0.46,
    clouds: { color: '#fffaf0', opacity: 0.3 },
    vignette: 0.42,
  },
}

const yU = Y2
export const INSIDE_VIEWS: Record<string, View3D> = {
  house: { at: [(XL + XR) / 2, 5.2, -1.6], w: 32, h: 12.6, pitch: 3 },
  // квартира завхоза
  office: { at: [DESK[0] + 0.3, 1.1, DESK[1] + 0.2], w: 2.8, h: 2.0, yaw: 10, pitch: 7 },
  apart: { at: [171.3, 1.6, -2.2], w: 6.4, h: 3.6, pitch: 4 },
  dinner: { at: [ATABLE[0], 1.0, ATABLE[1]], w: 2.6, h: 1.8, pitch: 22 },
  // вестибюль и лестница
  hall: { at: [157.7, 1.7, -2.0], w: 6.6, h: 3.8, pitch: 4 },
  stairs: { at: [157.6, 3.4, -2.2], w: 7.0, h: 7.6, pitch: 6 },
  rings: { at: [155.0, 0.85, -1.5], w: 1.6, h: 1.2, yaw: 10, pitch: 34 },
  oakdoor: { at: [OAK.x0 + 1.0, 1.6, -3.9], w: 3.2, h: 3.4, pitch: 4 },
  // комната кружков
  circle: { at: [164.1, yU + 1.5, -2.2], w: 6.0, h: 3.8, pitch: 4 },
  choir: { at: [164.1, yU + 1.0, -2.6], w: 4.4, h: 2.8, pitch: 10 },
  kolya: { at: [benchSpot(-45).x - 0.05, yU + 0.78, benchSpot(-45).z - 0.1], w: 1.3, h: 0.85, yaw: 42, pitch: 8 },
  harmonium: { at: [HARM.x, yU + 1.0, HARM.z + 0.4], w: 2.2, h: 1.6, pitch: 16 },
  band: { at: [164.1, yU + 1.2, -2.8], w: 4.4, h: 2.8, pitch: 6 },
  slogan: { at: [HARM.x, yU + 2.2, -4.2], w: 4.4, h: 2.0, pitch: 2 },
  front: { at: [166.0, yU + 1.5, -2.0], w: 8.6, h: 4.6, pitch: 4 },
  orders: { at: [R.circ[0] + 0.15, yU + 1.75, -2.4], w: 1.6, h: 1.4, yaw: 64, pitch: 2 },
  vision: { at: [CHOIR[0], yU + 0.8, CHOIR[1] + 0.2], w: 2.4, h: 1.8, pitch: 8 },
  // спальня
  bedroom: { at: [148.7, yU + 1.3, -2.4], w: 5.6, h: 3.6, pitch: 6 },
  nogi: { at: [COTS_BED[1], yU + 0.45, ZB + COT.l + 0.1], w: 1.6, h: 1.0, pitch: 12 },
  trunks: { at: [COTS_BED[1] - 0.3, yU + 0.35, ZB + COT.l + 0.1], w: 2.8, h: 1.4, pitch: 20 },
  // двери
  springs: { at: [150.95, Y2 + 2.05, -4.6], w: 1.4, h: 1.3, yaw: -12, pitch: 4 },
  spring2: { at: [161.75, 1.9, -1.2], w: 2.0, h: 2.4, yaw: 22, pitch: 4 },
  spring3: { at: [168.3, 2.1, -1.6], w: 2.4, h: 2.8, yaw: 24, pitch: 4 },
  doors: { at: [157.8, 1.7, -1.2], w: 9.6, h: 4.0, pitch: 4 },
  // кухня
  kitchen: { at: [148.7, 1.6, -2.2], w: 5.6, h: 3.6, pitch: 5 },
  boiler: { at: [BOILER.x + 0.25, 1.2, BOILER.z + 0.2], w: 1.8, h: 1.4, yaw: 32, pitch: 22 },
  cook: { at: [STOOL[0], 0.9, STOOL[1]], w: 1.8, h: 1.5, pitch: 6 },
  barrel: { at: [BARREL[0] - 0.1, 1.0, BARREL[1]], w: 2.8, h: 1.9, pitch: 10 },
  ladder: LADDER_FRAME,
  // коридор
  corridor: { at: [152.9, 1.7, -1.8], w: 3.6, h: 3.6, pitch: 4 },
  eclair: { at: [ECLAIR.x, ECLAIR.y + 0.3, ECLAIR.z + 0.3], w: 1.0, h: 1.0, pitch: 4 },
  // чердак
  attic: { at: [158.4, YA + 1.15, -1.2], w: 6.0, h: 2.5, pitch: -6 },
  // столовая
  dining: { at: [164.6, 1.5, -2.1], w: 5.8, h: 3.6, pitch: 6 },
  slogans: { at: [164.55, 2.15, -3.6], w: 5.6, h: 4.4, pitch: 2 },
  yak: { at: [164.55, 1.0, -0.9], w: 3.4, h: 2.2, pitch: 10 },
  radio: { at: [RADIO[0] - 0.2, 0.7, RADIO[2] + 0.3], w: 1.7, h: 1.3, yaw: -14, pitch: 8 },
  // сироты, красный уголок
  orphans: { at: [172.8, yU + 1.2, -2.4], w: 4.2, h: 3.0, pitch: 6 },
  red: { at: [168.9, yU + 1.5, -2.0], w: 4.2, h: 3.6, pitch: 4 },
  spot: { at: [SPOT[0] + 0.05, yU + 0.3, SPOT[1] + 0.05], w: 1.4, h: 1.1, yaw: 20, pitch: 45 },
  search: { at: [166.6, yU + 2.0, -2.0], w: 7.6, h: 6.6, pitch: 4 },
  girls: { at: [169.2, yU + 1.2, -1.0], w: 3.0, h: 2.3, pitch: 6 },
  // двор (главы V): стул выносят с черного хода
  backdoor: YARD_FRAME,
  // говорящие (пересчитываются по флагам) и громкоговоритель
  alkhen: { at: [A_AT.office.x, 1.0, A_AT.office.z], w: 2.0, h: 1.6 },
  pasha: { at: [164.55, 1.0, -0.6], w: 2.0, h: 1.6 },
  star1: { at: [164.1, yU + 1.0, -3.0], w: 2.0, h: 1.6 },
  star2: { at: [164.1, yU + 1.0, -3.0], w: 2.0, h: 1.6 },
  star3: { at: [164.1, yU + 1.0, -3.0], w: 2.0, h: 1.6 },
}

export const INSIDE_HOTSPOTS: Record<string, V3> = {
  rings: [ST.x1 - 0.17, 5 * ST.r + 0.04, ST.zf - 5 * ST.g + 0.03],
  kolya: [benchSpot(-45).x, Y2 + 0.82, benchSpot(-45).z - 0.1],
  harmonium: [HARM.x, Y2 + 0.95, HARM.z + 0.2],
  slogan: [HARM.x, Y2 + 2.35, ZB + 0.05],
  orders: [R.circ[0] + 0.04, Y2 + 1.8, -2.4],
  nogi: [COTS_BED[1], Y2 + 0.36, ZB + COT.l + 0.03],
  trunks: [COTS_BED[2], Y2 + 0.2, ZB + COT.l + 0.15],
  springs: [150.75, Y2 + 2.0, -4.5],
  boiler: [BOILER.x, RANGE.h + BOILER.h, BOILER.z],
  eclair: [ECLAIR.x, ECLAIR.y + 0.3, ECLAIR.z + 0.15],
  slogans: [164.55, 3.25, ZB + 0.05],
  barrel: [BARREL[0], 0.66, BARREL[1]],
  spot: [SPOT[0], Y2 + 0.02, SPOT[1]],
}

/** Собрать дом изнутри. views — общий словарь видов сцены (виды говорящих пересчитываются в нём). */
export function buildInside(k: Kit, views: Record<string, View3D>): void {
  const M = mats(k)
  // ситец стульев Гамбса клонируется в chairMats — холст должен быть нарисован до клона
  ensureDrawn(chintz())
  const CM = chairMats(k)
  const before = k.root.children.length
  shell(k, M)
  skins(k, M)
  windows(k, M)
  const doorM = k.mat('#c9bfa6', { rough: 0.6 })
  const doors = Object.values(DOORS).map((d) => sideDoor(k, M, d, doorM))
  const oak = oakDoor(k, M)
  balconyDoor(k, M)
  stairs(k, M)
  backStair(k, M)
  const kit = kitchen(k, M)
  const cor = corridor(k, M)
  hallBits(k, M)
  const din = dining(k, M)
  const apt = alkhenRoom(k, M)
  bedroom(k, M)
  circleRoom(k, M)
  redCorner(k, M)
  const att = attic(k, M)
  const ghost = ghostChair(k, CM)
  k.when((f) => f.vision === 'chair', ghost)
  for (const im of din.bowls) k.when((f) => f.bowls === '1', im)
  k.when((f) => f.dinner === '1', apt.food)
  k.when((f) => f.dinner !== '1', apt.banner)
  // всё, что построено для дома, дрожит вместе с ним (кроме кукол и того, что движется само)
  const moving = new Set<THREE.Object3D>([cor.eclair, oak.bag, din.horn, kit.paddle, ...kit.steam, ...doors.map((d) => d.bag).filter((b): b is THREE.Object3D => !!b)])
  const inside = k.root.children.slice(before).filter((o) => !moving.has(o))
  const P = people(k, M, views, { cap: kit.cap, eclair: cor.eclair, crushed: cor.crushed, foam: cor.foam, candle: att.candle, horn: din.horn })
  effects(k, doors, oak, inside, P.ostap, P.kicking)
  fillLights(k)
  // чад над котлом и мешалка
  k.anim((t) => {
    kit.steam.forEach((s, i) => {
      const q = (t * 0.18 + i / kit.steam.length) % 1
      s.position.set(BOILER.x + Math.sin(t * 0.6 + i) * 0.12 + q * 0.3, RANGE.h + BOILER.h + q * 1.6, BOILER.z + q * 0.4)
      s.scale.setScalar(0.25 + q * 0.9)
      s.material.opacity = 0.3 * (1 - q) * Math.min(1, q * 8)
    })
    kit.paddle.rotation.y = Math.sin(t * 0.8) * 0.3
  })
}
