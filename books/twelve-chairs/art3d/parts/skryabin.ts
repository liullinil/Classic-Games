// Пароход «Скрябин» — плавучий тираж выигрышного займа (главы XXXI–XXXIII). Один пароход на три сцены:
// nizhny (у дебаркадера в Нижнем), volga (на реке, издали) и steamer (палубы и каюты вблизи).
// «На бортах своих он нес фанерные щиты с радужными изображениями гигантских облигаций»; «Тиражные колеса…
// Это была сложная конструкция, составленная из шести вращающихся цилиндров, сверкающая медью и стеклом. Установка
// ее на нижней палубе заняла много времени»; «В тиражном зале устраивали эстраду, приколачивали к стенам плакаты
// и лозунги, расставляли деревянные скамьи для посетителей и сращивали электропровода с тиражными колесами.
// Письменные столы разместили на корме, а из каюты машинисток… слышалось цоканье пишущих машинок»; «Салон первого
// класса был оборудован под выставку денежных знаков и бон»; «все четыре стула автор спектакля утащил в свою
// каюту»; «в белой каюте толстенького заведующего хозяйством»; «В каюте первого класса Остап, лежа на кожаном
// диване и задумчиво глядя на пробочный пояс, обтянутый зеленой парусиной»; «процедурой опускания гидравлического
// пресса в трюм»; «капитану, стоявшему на мостике». Гл. XXXII: «коридор, обшитый вишневыми панелями… большое
// зеркало в конце коридора», «к рубке рулевого. В стеклянной рубке не было никого», «стул на корму»; гл. XXXIII:
// «транспарант был привязан к поручням [мостика]. Он высился над пассажирской палубой, как экран».
//
// Устройство (оси парохода): нос — к +X, середина корпуса — в начале координат, ватерлиния — y = 0; левый борт
// (к пристани) — −Z, правый — +Z. Длина 52 м, ширина корпуса 8,4 м, по колёсным кожухам — 12,8 м.
//  · Главная (пассажирская) палуба — y = DECK. На ней надстройка (x от T0 до T1, стены по z = ±TW) с крытыми
//    галереями по бортам (колоннада под свесом верхней палубы). Открыты нос (x > T1: люк трюма, мачта со стрелой,
//    лебёдка, шпиль, якоря) и корма (x < T0: флагшток, кормовая скамья, трапы наверх).
//  · В надстройке, от кормы к носу: салон первого класса (выставка денежных знаков и бон) · каюта режиссёра
//    (правая половина; в левой — лаборатория кинооператора) · поперечный коридор первого класса с вишнёвыми
//    панелями и зеркалом в конце (у левого борта) · каюта Остапа (первый класс; кожаный диван, пробочный пояс) ·
//    буфетная (глухая) · машина между колёсными кожухами (глухая) · белая каюта завхоза (справа; слева — тиражная
//    комиссия) · каюта машинисток (справа; слева — бухгалтерия) · тиражный зал во всю ширину с эстрадой у носовой
//    стены (тиражные колёса, стол комиссии, пианино), скамьи для посетителей.
//  · Верхняя палуба — y = UP (крыша надстройки, x от U0 до U1): открытая, с поручнями; впереди — стеклянная рубка
//    рулевого и капитанский мостик во всю ширину с крыльями над водой; посредине — труба с красным поясом и гудком,
//    световой люк машины; дальше к корме — шлюпки, скамьи, световой люк салона; на корме верхней палубы — пусто
//    (здесь гл. XXXII прячет стул под плакатами). На поручнях верхней палубы — щиты с облигациями.
//  · Правый борт — «кукольный домик»: стена каюты, к которой подъехала камера, сама исчезает (shipRig: каюты
//    открываются, когда камера смотрит в них с правого борта ближе ~20 м); снаружи и издали пароход цел.
//
// Сцены ставят кукол сами: в группу root (они поедут вместе с пароходом), на высоту DECK или UP.

import * as THREE from 'three'
import type { Kit, V3 } from '../../../../src/stage3d/kit'
import { canvasTex, planks, softDisc, speckle, stains } from '../../../../src/stage3d/textures'
import { chairSet, room, type ChairSpot } from './cutaway'
import { chairMats } from './gambs'
import { abacusTpl, benchTpl, coatRackTpl, deskTpl, inkstandTpl, officeMats, shelfTpl, stackTpl, stamp, typewriterTpl, bentChairTpl } from './office'
import { brass } from './parade'
import { rod, soft, taper } from './shapes'
import { fitText, plateTex } from './town'

const D2R = Math.PI / 180
const SERIF = "'Old Standard TT', Georgia, serif"

// ───────────── размеры ─────────────

export const SK = {
  /** Корпус: корма, форштевень, полуширина. */
  X0: -26,
  X1: 26,
  HB: 4.2,
  /** Главная палуба, потолок кают, верхняя палуба. */
  DECK: 1.45,
  CEIL: 4.0,
  UP: 4.2,
  /** Надстройка: от кормовой стены до носовой; полуширина по наружной грани стен. */
  T0: -19,
  T1: 16,
  TW: 3.3,
  /** Верхняя палуба. */
  U0: -21,
  U1: 16.6,
  /** Колёсные кожухи: половина длины, наружная грань, радиус. */
  PX: 3.3,
  PZ: 6.4,
  /** Рубка рулевого и мостик. */
  WH: { x0: 12.4, x1: 14.8, z: 1.6 },
  BRIDGE: { x0: 14.9, x1: 16.6, wing: 6.2 },
  /** Труба. */
  FUNNEL: { x: -0.4, r: 0.78, top: 12.2 },
  /** Трюмный люк на носу и мачта со стрелой. */
  HATCH: { x0: 18.4, x1: 20.8, z: 1.25 },
  MAST: { x: 22.2, h: 10.5 },
  /** Проём в поручнях левой галереи для сходней (по x). */
  GANG: { x0: 5.4, x1: 6.8 },
  /** Носовые и кормовые трапы на верхнюю палубу (z — середина трапа). */
  LADDER_Z: 2.7,
}

export interface Box {
  x0: number
  x1: number
  z0: number
  z1: number
}

/** Помещения надстройки, которые видно в разрезе с правого борта. */
export const ROOMS: Record<'salon' | 'dir' | 'corr' | 'ostap' | 'zav' | 'typ' | 'hall', Box> = {
  salon: { x0: -19, x1: -13.5, z0: -3.2, z1: 3.2 },
  dir: { x0: -13.5, x1: -10.8, z0: 0.05, z1: 3.2 },
  corr: { x0: -10.8, x1: -9.6, z0: -3.2, z1: 3.2 },
  ostap: { x0: -9.6, x1: -6.9, z0: 0.05, z1: 3.2 },
  zav: { x0: 3.6, x1: 6.5, z0: 0.05, z1: 3.2 },
  typ: { x0: 6.5, x1: 9.4, z0: 0.05, z1: 3.2 },
  hall: { x0: 9.4, x1: 16, z0: -3.2, z1: 3.2 },
}
export type RoomId = keyof typeof ROOMS

/** Глухие отсеки (их наружные стены — всегда на месте). */
const CLOSED: [number, number][] = [
  [-6.9, -3.6],
  [-3.6, 3.6],
]

/** Полуширина корпуса в плане. */
export function hullHalf(x: number): number {
  const { X0, X1, HB } = SK
  if (x <= -21.8) return HB * Math.sqrt(Math.max(0, 1 - ((x + 21.8) / (-21.8 - X0)) ** 2))
  if (x >= 14) return HB * Math.max(0, 1 - ((x - 14) / (X1 - 14)) ** 1.8)
  return HB
}

// ───────────── фактуры ─────────────

/** Название на колёсном кожухе: веер лучей от ступицы и имя дугой. */
function wheelNameTex(name: string): THREE.CanvasTexture {
  return canvasTex(`skr-wheelname:${name}`, 512, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#ece7da'
    ctx.fillRect(0, 0, w, h)
    const cx = w / 2
    const cy = h - 4
    // веер
    ctx.strokeStyle = '#3a3430'
    for (let i = 0; i <= 16; i++) {
      const a = Math.PI + (i / 16) * Math.PI
      ctx.lineWidth = i % 2 ? 2 : 4
      ctx.beginPath()
      ctx.moveTo(cx + Math.cos(a) * 46, cy + Math.sin(a) * 46)
      ctx.lineTo(cx + Math.cos(a) * 150, cy + Math.sin(a) * 150)
      ctx.stroke()
    }
    // ступица и кольца
    ctx.fillStyle = '#2a2420'
    ctx.beginPath()
    ctx.arc(cx, cy, 40, Math.PI, 0)
    ctx.fill()
    ctx.lineWidth = 5
    for (const r of [150, 246]) {
      ctx.beginPath()
      ctx.arc(cx, cy, r, Math.PI, 0)
      ctx.stroke()
    }
    // имя дугой
    const letters = [...name]
    ctx.fillStyle = '#16120f'
    ctx.font = `700 64px ${SERIF}`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    const r = 198
    const span = 1.92
    letters.forEach((ch, i) => {
      const a = -Math.PI / 2 - span / 2 + (span * (i + 0.5)) / letters.length
      ctx.save()
      ctx.translate(cx + Math.cos(a) * r, cy + Math.sin(a) * r)
      ctx.rotate(a + Math.PI / 2)
      ctx.fillText(ch, 0, 0)
      ctx.restore()
    })
    stains(ctx, w, h, rnd, 5, 0.12, 0.3)
  })
}

/** Название на корме — по доске. */
function sternNameTex(name: string): THREE.CanvasTexture {
  return canvasTex(`skr-sternname:${name}`, 512, 96, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#ece7da'
    ctx.fillRect(0, 0, w, h)
    fitText(ctx, name, w / 2, h / 2 + 2, 62, w - 40, { font: SERIF, weight: 700, color: '#16120f', ls: 0.18 })
    stains(ctx, w, h, rnd, 4, 0.14, 0.3)
  })
}

/**
 * «Радужные изображения гигантских облигаций»: облигация выигрышного займа — радужная кайма, сетка-гильош,
 * розетки по углам, достоинство и номер. n — вариант (цвета каймы и надписи).
 */
export function bondTex(n: number): THREE.CanvasTexture {
  return canvasTex(`skr-bond:${n}`, 512, 224, (ctx, w, h, rnd) => {
    // радужная кайма — полосы от края к середине
    const bands = ['#c8321f', '#d8842a', '#e6c84a', '#5e9a4e', '#3e6aa8', '#6a4a92']
    const shift = n % bands.length
    const bw = 7
    for (let i = 0; i < bands.length * 2; i++) {
      ctx.fillStyle = bands[(i + shift) % bands.length]
      ctx.fillRect(i * bw, i * bw, w - i * bw * 2, h - i * bw * 2)
    }
    const inset = bands.length * 2 * bw
    ctx.fillStyle = ['#f2e6c4', '#e8eed8', '#f2dcd0'][n % 3]
    ctx.fillRect(inset, inset, w - inset * 2, h - inset * 2)
    // гильош: переплетённые волны
    ctx.lineWidth = 1
    for (let k = 0; k < 12; k++) {
      ctx.strokeStyle = `rgba(${k % 2 ? '120,60,40' : '40,70,110'},0.35)`
      ctx.beginPath()
      for (let x = inset; x <= w - inset; x += 3) {
        const y = h / 2 + Math.sin(x * 0.045 + k * 0.52) * (h / 2 - inset - 6) * Math.cos(k * 0.27)
        if (x === inset) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      ctx.stroke()
    }
    // розетки по углам
    for (const [cx, cy] of [
      [inset + 34, inset + 34],
      [w - inset - 34, inset + 34],
      [inset + 34, h - inset - 34],
      [w - inset - 34, h - inset - 34],
    ]) {
      for (let r = 26; r > 4; r -= 5) {
        ctx.strokeStyle = r % 2 ? '#8a3a22' : '#2a4a7a'
        ctx.lineWidth = 2
        ctx.beginPath()
        for (let a = 0; a <= Math.PI * 2 + 0.01; a += 0.05) {
          const rr = r * (1 + 0.18 * Math.sin(a * 8))
          const x = cx + Math.cos(a) * rr
          const y = cy + Math.sin(a) * rr
          if (a === 0) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        }
        ctx.stroke()
      }
    }
    const ink = '#2a1c14'
    fitText(ctx, 'ОБЛИГАЦИЯ', w / 2, inset + 30, 34, w - inset * 2 - 110, { font: SERIF, weight: 700, color: ink, ls: 0.16 })
    fitText(ctx, 'ВЫИГРЫШНОГО ЗАЙМА', w / 2, inset + 62, 20, w - inset * 2 - 110, { weight: 600, color: ink, ls: 0.1 })
    const sums = ['25 РУБЛЕЙ', '50 РУБЛЕЙ', '10 РУБЛЕЙ', '100 РУБЛЕЙ']
    fitText(ctx, sums[n % sums.length], w / 2, h / 2 + 18, 46, w - inset * 2 - 90, { font: SERIF, weight: 700, color: '#8a2414', ls: 0.06 })
    fitText(ctx, `№ ${String(310417 + n * 70913).slice(0, 6)}   СЕРИЯ ${n + 3}`, w / 2, h - inset - 22, 16, w - inset * 2 - 110, { weight: 500, color: ink, ls: 0.12 })
    stains(ctx, w, h, rnd, 6, 0.1, 0.4)
  })
}

/** Выставка денежных знаков и бон: стенд — ряды банкнот (царские «катеньки», керенки листами, совзнаки, червонцы). */
function moneyTex(n: number): THREE.CanvasTexture {
  return canvasTex(`skr-money:${n}`, 512, 384, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#e6dcc4'
    ctx.fillRect(0, 0, w, h)
    const cols = ['#7a5a8a', '#6a8a5a', '#b8a050', '#8a4a3a', '#5a7a9a', '#c8b48a', '#9a6a4a', '#4a6a5a']
    const ink = '#2a2018'
    fitText(ctx, n % 2 ? 'ДЕНЕЖНЫЕ ЗНАКИ 1914—1927' : 'БОНЫ И ДЕНЕЖНЫЕ ЗНАКИ', w / 2, 24, 22, w - 40, { weight: 600, color: ink, ls: 0.1 })
    let y = 48
    let row = 0
    while (y < h - 40) {
      const bh = 52 + ((row * 17 + n * 5) % 3) * 14
      let x = 18
      while (x < w - 60) {
        const bw = 70 + ((x * 7 + row * 13 + n) % 4) * 18
        if (x + bw > w - 18) break
        const c = cols[Math.floor(rnd() * cols.length)]
        ctx.fillStyle = c
        ctx.fillRect(x, y, bw, bh)
        ctx.strokeStyle = 'rgba(30,20,10,0.5)'
        ctx.lineWidth = 2
        ctx.strokeRect(x + 4, y + 4, bw - 8, bh - 8)
        ctx.fillStyle = 'rgba(240,230,210,0.55)'
        ctx.beginPath()
        ctx.ellipse(x + bw * 0.7, y + bh / 2, bh * 0.28, bh * 0.32, 0, 0, Math.PI * 2)
        ctx.fill()
        ctx.fillStyle = ink
        ctx.font = `700 ${Math.round(bh * 0.3)}px ${SERIF}`
        ctx.textBaseline = 'middle'
        ctx.fillText(['100', '10 000', '40', '1', '5', '250', '20', '1000'][Math.floor(rnd() * 8)], x + 8, y + bh / 2)
        // подпись-ярлычок под банкнотой
        ctx.fillStyle = '#f4ecd8'
        ctx.fillRect(x + 6, y + bh + 3, bw - 12, 7)
        x += bw + 14
      }
      y += bh + 22
      row++
    }
    stains(ctx, w, h, rnd, 6, 0.12, 0.3)
  })
}

/** Зеркало в конце коридора: в нём — тот же коридор, уходящий вдаль, и светлый проём на палубу. */
function mirrorTex(): THREE.CanvasTexture {
  return canvasTex('skr-mirror', 256, 512, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h)
    g.addColorStop(0, '#6a4a40')
    g.addColorStop(1, '#3a2620')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    // перспектива коридора: стены вишнёвыми панелями, пол с дорожкой, светлый проём в конце
    const vx = w / 2
    const vy = h * 0.46
    ctx.fillStyle = '#5a241a'
    ctx.beginPath()
    ctx.moveTo(0, 0)
    ctx.lineTo(vx - 30, vy - 60)
    ctx.lineTo(vx - 30, vy + 70)
    ctx.lineTo(0, h)
    ctx.fill()
    ctx.beginPath()
    ctx.moveTo(w, 0)
    ctx.lineTo(vx + 30, vy - 60)
    ctx.lineTo(vx + 30, vy + 70)
    ctx.lineTo(w, h)
    ctx.fill()
    ctx.fillStyle = '#8a2a1e'
    ctx.beginPath()
    ctx.moveTo(w * 0.3, h)
    ctx.lineTo(vx - 10, vy + 70)
    ctx.lineTo(vx + 10, vy + 70)
    ctx.lineTo(w * 0.7, h)
    ctx.fill()
    ctx.fillStyle = '#f2ead8'
    ctx.fillRect(vx - 30, vy - 60, 60, 130)
    // блики по стеклу
    ctx.fillStyle = 'rgba(255,255,255,0.18)'
    ctx.beginPath()
    ctx.moveTo(w * 0.1, 0)
    ctx.lineTo(w * 0.32, 0)
    ctx.lineTo(w * 0.02, h * 0.5)
    ctx.lineTo(0, h * 0.42)
    ctx.fill()
  })
}

/** Плакат тиражного зала: рабочий с облигацией и подпись. */
function posterTex(n: number): THREE.CanvasTexture {
  return canvasTex(`skr-poster:${n}`, 256, 360, (ctx, w, h, rnd) => {
    ctx.fillStyle = ['#e8dcc0', '#d8c8a0', '#eee2c6'][n % 3]
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#c8321f'
    ctx.beginPath()
    ctx.moveTo(0, h * 0.62)
    ctx.lineTo(w, h * 0.35)
    ctx.lineTo(w, h * 0.62)
    ctx.fill()
    // фигура: голова, плечи, рука с облигацией
    ctx.fillStyle = '#2a2420'
    ctx.beginPath()
    ctx.arc(w * 0.42, h * 0.2, 24, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillRect(w * 0.26, h * 0.27, w * 0.32, h * 0.33)
    ctx.save()
    ctx.translate(w * 0.58, h * 0.3)
    ctx.rotate(-0.7)
    ctx.fillRect(0, -9, 70, 18)
    ctx.restore()
    ctx.fillStyle = '#f4ecd8'
    ctx.strokeStyle = '#2a2420'
    ctx.lineWidth = 3
    ctx.fillRect(w * 0.66, h * 0.08, 70, 46)
    ctx.strokeRect(w * 0.66, h * 0.08, 70, 46)
    const words = [
      ['ПОКУПАЙТЕ', 'ОБЛИГАЦИИ'],
      ['ВЫИГРЫШНЫЙ', 'ЗАЕМ'],
      ['ВСЕ', 'НА ТИРАЖ'],
    ][n % 3]
    fitText(ctx, words[0], w / 2, h * 0.75, 30, w - 24, { weight: 700, color: '#1c1915', ls: 0.06 })
    fitText(ctx, words[1], w / 2, h * 0.86, 34, w - 24, { weight: 700, color: '#c8321f', ls: 0.06 })
    stains(ctx, w, h, rnd, 6, 0.14, 0.3)
  })
}

/** Кумачовое полотнище с белыми буквами. */
function bannerTex(key: string, text: string, w = 1024, h = 128): THREE.CanvasTexture {
  return canvasTex(`skr-banner:${key}`, w, h, (ctx, cw, ch, rnd) => {
    ctx.fillStyle = '#b8281c'
    ctx.fillRect(0, 0, cw, ch)
    for (let i = 0; i < cw; i += 3) {
      ctx.fillStyle = `rgba(0,0,0,${0.02 + rnd() * 0.05})`
      ctx.fillRect(i, 0, 1, ch)
    }
    fitText(ctx, text, cw / 2, ch / 2 + 2, ch * 0.56, cw - 40, { weight: 600, color: '#f4ecd8', ls: 0.12 })
  })
}

/** Пробочный пояс в зелёной парусине: пробковые бруски, простёганные полосами. */
function corkTex(): THREE.CanvasTexture {
  return canvasTex('skr-cork', 256, 128, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#7a9064'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < w; i += 2) {
      ctx.fillStyle = `rgba(0,0,0,${0.03 + rnd() * 0.05})`
      ctx.fillRect(i, 0, 1, h)
    }
    ctx.strokeStyle = 'rgba(20,24,16,0.55)'
    ctx.lineWidth = 3
    for (let i = 1; i < 6; i++) {
      ctx.beginPath()
      ctx.moveTo((w / 6) * i, 6)
      ctx.lineTo((w / 6) * i, h - 6)
      ctx.stroke()
    }
    stains(ctx, w, h, rnd, 5, 0.18, 0.3)
  })
}

// ───────────── материалы ─────────────

export interface ShipMats {
  hull: THREE.MeshStandardMaterial
  white: THREE.MeshStandardMaterial
  trim: THREE.MeshStandardMaterial
  rail: THREE.MeshStandardMaterial
  deck: THREE.MeshStandardMaterial
  deckUp: THREE.MeshStandardMaterial
  roof: THREE.MeshStandardMaterial
  glass: THREE.MeshStandardMaterial
  frame: THREE.MeshStandardMaterial
  black: THREE.MeshStandardMaterial
  iron: THREE.MeshStandardMaterial
  red: THREE.MeshStandardMaterial
  brass: THREE.MeshStandardMaterial
  wood: THREE.MeshStandardMaterial
  door: THREE.MeshStandardMaterial
  canvas: THREE.MeshStandardMaterial
  lit: THREE.MeshBasicMaterial
}

const matCache = new WeakMap<Kit, ShipMats>()

export function shipMats(k: Kit): ShipMats {
  let m = matCache.get(k)
  if (!m) {
    m = {
      hull: k.mat('#211f1d', { rough: 0.55 }),
      white: k.mat('#e8e3d4', { rough: 0.62 }),
      trim: k.mat('#dcd6c6', { rough: 0.5 }),
      rail: k.mat('#6a4a2e', { rough: 0.45 }),
      deck: k.tex(planks('#9a8664', { dir: 'h', n: 12, worn: 0.7, key: 'skr-deck' }), [4, 4], { rough: 0.85 }),
      deckUp: k.tex(planks('#a8946e', { dir: 'h', n: 12, worn: 0.55, key: 'skr-deckup' }), [4, 4], { rough: 0.85 }),
      roof: k.mat('#5c5a56', { rough: 0.8 }),
      glass: k.mat('#2a343c', { rough: 0.12, metal: 0.45 }),
      frame: k.mat('#f0ece2', { rough: 0.5 }),
      black: k.mat('#151312', { rough: 0.5 }),
      iron: k.mat('#3a3836', { rough: 0.5, metal: 0.55 }),
      red: k.mat('#b8281c', { rough: 0.6 }),
      brass: brass(k),
      wood: k.mat('#7a5a3a', { rough: 0.7 }),
      door: k.mat('#8a6a48', { rough: 0.55 }),
      canvas: k.mat('#d8ceb4', { rough: 0.9, side: THREE.DoubleSide }),
      lit: k.glow('#f2c261', 0.92),
    }
    matCache.set(k, m)
  }
  return m
}

// ───────────── мелкие детали ─────────────

/** Поручни: стойки через step, деревянный планширь сверху и белая перекладина посередине; от a до b по прямой. */
function railing(k: Kit, a: [number, number], b: [number, number], y: number, h: number, M: ShipMats, parent: THREE.Object3D, step = 1.2): void {
  const dx = b[0] - a[0]
  const dz = b[1] - a[1]
  const len = Math.hypot(dx, dz)
  if (len < 0.05) return
  const ry = Math.atan2(-dz, dx) / D2R
  const g = k.group((a[0] + b[0]) / 2, y, (a[1] + b[1]) / 2, { parent, ry })
  const n = Math.max(1, Math.round(len / step))
  for (let i = 0; i <= n; i++) k.box(0.045, h, 0.045, M.trim, -len / 2 + (len * i) / n, 0, 0, { parent: g, cast: false })
  k.box(len + 0.04, 0.05, 0.09, M.rail, 0, h, 0, { parent: g })
  k.box(len, 0.03, 0.03, M.trim, 0, h * 0.5, 0, { parent: g, cast: false })
  k.box(len, 0.03, 0.03, M.trim, 0, h * 0.18, 0, { parent: g, cast: false })
}

/** Трап: ступени между (x0, y0) и (x1, y1) по x, шириной w, посередине по z. */
function ladder(k: Kit, x0: number, y0: number, x1: number, y1: number, z: number, w: number, M: ShipMats, parent: THREE.Object3D): void {
  const g = k.group(0, 0, z, { parent })
  const n = Math.max(3, Math.round(Math.abs(y1 - y0) / 0.22))
  for (let i = 1; i < n; i++) {
    const t = i / n
    k.box(0.22, 0.035, w - 0.08, M.wood, x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, 0, { parent: g })
  }
  for (const s of [-1, 1]) {
    rod(k, [x0, y0, s * (w / 2)], [x1, y1, s * (w / 2)], 0.03, M.trim, g, 6)
    rod(k, [x0, y0 + 0.95, s * (w / 2)], [x1, y1 + 0.95, s * (w / 2)], 0.022, M.rail, g, 6)
    rod(k, [x0, y0, s * (w / 2)], [x0, y0 + 0.95, s * (w / 2)], 0.02, M.trim, g, 6)
  }
}

/** Окно в стене вдоль борта: белая рама и тёмное стекло на наружной грани (sz — куда смотрит: +1 / −1). */
function sideWindow(k: Kit, x: number, y: number, z: number, sz: 1 | -1, w: number, h: number, M: ShipMats, parent: THREE.Object3D, lit?: THREE.Object3D): void {
  const ry = sz > 0 ? 0 : 180
  const g = k.group(x, y, z, { parent, ry })
  const b = 0.06
  k.box(w + b * 2, b, 0.04, M.frame, 0, -b, 0.02, { parent: g, cast: false })
  k.box(w + b * 2, b, 0.04, M.frame, 0, h, 0.02, { parent: g, cast: false })
  for (const s of [-1, 1]) k.box(b, h, 0.04, M.frame, s * (w / 2 + b / 2), 0, 0.02, { parent: g, cast: false })
  k.box(b * 0.6, h, 0.02, M.frame, 0, 0, 0.03, { parent: g, cast: false })
  k.plane(w, h, M.glass, 0, h / 2, 0.012, { parent: g })
  if (lit) {
    const lg = k.group(x, y, z, { parent: lit, ry })
    k.plane(w, h, M.lit, 0, h / 2, 0.016, { parent: lg })
  }
}

/** Дверь на галерею: филёнчатое полотно на наружной грани стены. */
function sideDoor(k: Kit, x: number, z: number, sz: 1 | -1, M: ShipMats, parent: THREE.Object3D, y = SK.DECK): THREE.Group {
  const ry = sz > 0 ? 0 : 180
  const g = k.group(x, y, z, { parent, ry })
  k.box(0.86, 2.06, 0.03, M.frame, 0, 0, 0.015, { parent: g, cast: false })
  k.box(0.74, 1.96, 0.03, M.door, 0, 0.02, 0.035, { parent: g, cast: false })
  for (const yy of [0.25, 1.15]) k.box(0.56, 0.7, 0.012, k.mat('#7a5a3a', { rough: 0.55 }), 0, yy, 0.055, { parent: g, cast: false })
  k.ball(0.028, M.brass, 0.28, 1.0, 0.07, { parent: g, seg: 8, cast: false })
  return g
}

/** Эмалированная табличка: жестяная подложка и эмаль на 5 мм впереди (лицом к +Z группы parent). */
function enamel(k: Kit, label: string, w: number, h: number, x: number, y: number, z: number, parent: THREE.Object3D, ry = 0): THREE.Group {
  const g = k.group(x, y, z, { parent, ry })
  k.box(w + 0.02, h + 0.02, 0.008, k.mat('#141a24', { rough: 0.5, metal: 0.3 }), 0, -h / 2 - 0.01, 0.004, { parent: g, cast: false })
  k.plane(w, h, k.mat('#ffffff', { map: plateTex(`skr-${label}`, label, w, h), rough: 0.35, metal: 0.1 }), 0, 0, 0.013, { parent: g })
  return g
}

/** Эмалированная табличка на двери (лицом наружу от плоскости двери). */
function doorPlate(k: Kit, name: string, sub: string | undefined, door: THREE.Group, y = 1.62, w = 0.5, h = 0.16): void {
  enamel(k, name, w, h, 0, y, 0.066, door)
  if (sub) enamel(k, sub, w * 0.9, h * 0.62, 0, y - h - 0.05, 0.066, door)
}

// ───────────── тиражные колёса и гидравлический пресс ─────────────

export interface Lottery {
  g: THREE.Group
  drums: THREE.Group[]
}

/**
 * Тиражные колёса: «сложная конструкция, составленная из шести вращающихся цилиндров, сверкающая медью и стеклом».
 * Шесть стеклянных барабанов с медными ободами и спицами в один ряд на общей станине; в барабанах — жетоны;
 * у каждого — рукоять; провода — к моторчику у основания. Длина вдоль X — 2,5 м, высота 1,35 м. Лицом к +Z.
 */
export function lotteryWheels(k: Kit, parent: THREE.Object3D, x = 0, y = 0, z = 0, ry = 0): Lottery {
  const g = k.group(x, y, z, { parent, ry })
  const M = shipMats(k)
  const glass = k.mat('#c8dce4', { rough: 0.05, metal: 0.1, transparent: true, opacity: 0.32 })
  const frame = k.group(0, 0, 0, { parent: g })
  const oak = k.mat('#4a3424', { rough: 0.5 })
  // станина: дубовое основание, медные стойки и верхняя перекладина
  k.box(2.7, 0.14, 0.7, oak, 0, 0, 0, { parent: frame })
  for (let i = 0; i <= 6; i++) {
    const xx = -1.25 + i * (2.5 / 6)
    k.box(0.05, 0.9, 0.05, M.brass, xx, 0.14, 0.24, { parent: frame })
    k.box(0.05, 0.9, 0.05, M.brass, xx, 0.14, -0.24, { parent: frame })
  }
  k.box(2.6, 0.05, 0.05, M.brass, 0, 1.04, 0.24, { parent: frame })
  k.box(2.6, 0.05, 0.05, M.brass, 0, 1.04, -0.24, { parent: frame })
  // моторчик и провода
  k.cyl(0.14, 0.14, 0.32, k.mat('#2e3a30', { rough: 0.4, metal: 0.4 }), 1.48, 0.25, 0, { parent: frame, rz: 90, seg: 14 })
  k.bake(frame)
  const drums: THREE.Group[] = []
  const tokenM = k.mat('#e8dcc0', { rough: 0.6 })
  for (let i = 0; i < 6; i++) {
    const xx = -1.25 + (i + 0.5) * (2.5 / 6)
    const d = k.group(xx, 0.62, 0, { parent: g })
    // ось вдоль X: барабан — цилиндр, повёрнутый боком
    k.cyl(0.31, 0.31, 0.28, glass, -0.14, 0, 0, { parent: d, rz: -90, seg: 22, cast: false })
    for (const s of [-1, 1]) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.02, 6, 26), M.brass)
      ring.rotation.y = Math.PI / 2
      ring.position.x = s * 0.165
      d.add(ring)
      for (let sp = 0; sp < 6; sp++) {
        const a = (sp / 6) * Math.PI
        const bar = k.box(0.012, 0.6, 0.012, M.brass, s * 0.18, -0.3, 0, { parent: d, cast: false })
        bar.rotation.x = a
        bar.position.set(s * 0.18, 0, 0)
        bar.geometry.center()
      }
    }
    // жетоны внутри (лежат внизу барабана — вращаются вместе с ним, как пересыпаются)
    for (let t = 0; t < 7; t++) {
      const a = -Math.PI / 2 + (t - 3) * 0.32
      k.cyl(0.035, 0.035, 0.012, tokenM, -0.08 + (t % 3) * 0.08, Math.sin(a) * 0.26 - 0.006, Math.cos(a) * 0.26, { parent: d, rx: 90, seg: 8, cast: false })
    }
    // рукоять
    const hnd = k.group(0, 0, 0.3, { parent: d })
    k.box(0.02, 0.18, 0.02, M.brass, 0, 0, 0.02, { parent: hnd, cast: false })
    k.cyl(0.016, 0.016, 0.08, k.mat('#1c1816'), 0, 0.17, 0.05, { parent: hnd, rx: 90, seg: 6, cast: false })
    drums.push(d)
  }
  return { g, drums }
}

/**
 * Гидравлический пресс театра Колумба (гл. XXX: «Гидравлический пресс — под управлением монтера Мечникова»): чугунная
 * плита, четыре колонны, верхняя траверса, поршень, насос с рычагом. 1,4 × 0,9 × 1,6 м. Низ — y = 0.
 */
export function hydraulicPress(k: Kit, parent: THREE.Object3D): THREE.Group {
  const g = k.group(0, 0, 0, { parent })
  const iron = k.mat('#2e3034', { rough: 0.45, metal: 0.55 })
  const paint = k.mat('#4a5a4c', { rough: 0.55, metal: 0.2 })
  k.box(1.4, 0.22, 0.9, paint, 0, 0, 0, { parent: g })
  k.box(1.1, 0.12, 0.7, iron, 0, 0.22, 0, { parent: g })
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) k.cyl(0.05, 0.05, 1.2, iron, sx * 0.55, 0.22, sz * 0.32, { parent: g, seg: 10 })
  k.box(1.32, 0.2, 0.82, paint, 0, 1.42, 0, { parent: g })
  k.cyl(0.14, 0.14, 0.5, iron, 0, 0.92, 0, { parent: g, seg: 14 })
  k.box(0.9, 0.06, 0.6, iron, 0, 0.88, 0, { parent: g })
  // насос с рычагом и манометр
  k.cyl(0.08, 0.08, 0.5, iron, 0.82, 0.22, 0.3, { parent: g, seg: 10 })
  rod(k, [0.82, 0.72, 0.3], [1.15, 1.05, 0.3], 0.018, iron, g, 6)
  k.cyl(0.07, 0.07, 0.03, k.mat('#e8e0cc', { rough: 0.4 }), 0.6, 1.2, 0.42, { parent: g, rx: 90, seg: 14 })
  // строп — четыре троса к гаку над прессом (виден, когда пресс висит)
  k.bake(g)
  return g
}

// ───────────── пароход ─────────────

export interface Skryabin {
  root: THREE.Group
  M: ShipMats
  /** Передние (правобортные) стены кают — открываются по камере (shipRig). */
  fronts: Map<RoomId, THREE.Object3D[]>
  /** То, что висит над несколькими каютами (щиты): прячется, если открыта любая из них. */
  shared: { obj: THREE.Object3D; rooms: RoomId[] }[]
  /** Светящиеся окна (вечером и ночью). */
  lights: THREE.Group
  /** Дым из трубы и пар гудка. */
  smoke: THREE.Sprite[]
  steam: THREE.Sprite[]
  /** Пена из-под колёс и кормы. */
  foam: THREE.Sprite[]
  /** Колёса (вращаются, когда пароход на ходу). */
  paddles: THREE.Group[]
  /** Тиражные колёса в зале (если строились каюты). */
  lottery?: Lottery
  /** Четыре стула театра Колумба в каюте режиссёра (копии; спрятать — chairShow). */
  chairs?: THREE.InstancedMesh[]
  chairSpots?: ChairSpot[]
  /** Стрела над трюмом: гак (к нему сцена вешает пресс), барабан лебёдки. */
  hook: THREE.Group
  winch: THREE.Group
  /** Сходни: проём в поручнях левой галереи (x, z, y). */
  gangway: V3
  /** Флаги и щиты. */
  flagSpots: V3[]
  /** Лампы кают (есть только при interiors). */
  lamps: THREE.PointLight[]
}

/** Колёсный кожух: полукруг над водой, выдавленный по ширине; на наружной грани — имя и веер. */
function paddleBox(k: Kit, side: 1 | -1, name: string, M: ShipMats, parent: THREE.Object3D): THREE.Group {
  const g = k.group(0, 0, 0, { parent })
  const r = SK.PX
  const cy = 1.15
  const pts: [number, number][] = [[r, 0.35]]
  for (let i = 0; i <= 24; i++) {
    const a = (i / 24) * Math.PI
    pts.push([Math.cos(a) * r, cy + Math.sin(a) * r])
  }
  pts.push([-r, 0.35])
  const zOut = side > 0 ? SK.PZ : -SK.HB
  k.extrude(pts, SK.PZ - SK.HB, M.white, 0, 0, zOut, { parent: g })
  // обод — чёрная полоса по краю
  const ringPts: [number, number][] = []
  for (let i = 0; i <= 24; i++) {
    const a = (i / 24) * Math.PI
    ringPts.push([Math.cos(a) * (r + 0.06), cy + Math.sin(a) * (r + 0.06)])
  }
  for (let i = 24; i >= 0; i--) {
    const a = (i / 24) * Math.PI
    ringPts.push([Math.cos(a) * (r - 0.12), cy + Math.sin(a) * (r - 0.12)])
  }
  const ring = k.extrude(ringPts, 0.04, M.hull, 0, 0, side > 0 ? SK.PZ + 0.04 : -SK.PZ, { parent: g, cast: false })
  void ring
  // имя: полудиск с фактурой
  const disc = new THREE.Mesh(new THREE.CircleGeometry(r - 0.16, 32, 0, Math.PI), k.mat('#ffffff', { map: wheelNameTex(name), rough: 0.7 }))
  // развёртка полудиска: u — по x, v — по y (0 у ступицы)
  const uv = disc.geometry.attributes.uv as THREE.BufferAttribute
  const pos = disc.geometry.attributes.position as THREE.BufferAttribute
  for (let i = 0; i < uv.count; i++) uv.setXY(i, pos.getX(i) / ((r - 0.16) * 2) + 0.5, pos.getY(i) / (r - 0.16))
  disc.position.set(0, cy, side > 0 ? SK.PZ + 0.012 : -SK.PZ - 0.012)
  if (side < 0) disc.rotation.y = Math.PI
  disc.receiveShadow = true
  g.add(disc)
  return g
}

/** Ветровое колесо под кожухом: лопасти видны у воды. */
function paddleWheel(k: Kit, side: 1 | -1, M: ShipMats, parent: THREE.Object3D): THREE.Group {
  const z = side * (SK.HB + (SK.PZ - SK.HB) / 2)
  const w = k.group(0, 1.15, z, { parent })
  const wood = k.mat('#2a2622', { rough: 0.7 })
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2
    const p = k.box(0.12, 0.6, 1.7, wood, 0, 0, 0, { parent: w, cast: false })
    p.geometry.translate(0, -0.3, 0)
    p.position.set(Math.cos(a) * 2.75, Math.sin(a) * 2.75, 0)
    p.rotation.z = a + Math.PI / 2
  }
  const rim = new THREE.Mesh(new THREE.TorusGeometry(2.5, 0.05, 6, 32), M.iron)
  rim.position.z = 0.8
  w.add(rim)
  const rim2 = rim.clone()
  rim2.position.z = -0.8
  w.add(rim2)
  return w
}

/** Корпус: обвод в плане, выдавленный от днища до палубы; сверху — палубный настил. */
function hull(M: ShipMats, parent: THREE.Object3D): void {
  const pts: THREE.Vector2[] = []
  const N = 60
  // левый борт (−Z → в фигуре y = +z) от кормы к носу, потом правый — обратно
  for (let i = 0; i <= N; i++) {
    const x = SK.X0 + ((SK.X1 - SK.X0) * i) / N
    pts.push(new THREE.Vector2(x, hullHalf(x)))
  }
  for (let i = N; i >= 0; i--) {
    const x = SK.X0 + ((SK.X1 - SK.X0) * i) / N
    pts.push(new THREE.Vector2(x, -hullHalf(x)))
  }
  const shape = new THREE.Shape(pts)
  const depth = SK.DECK + 1.1
  const geo = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: 4 })
  // фигура в XY (y = −z мира), выдавлена по +Z → поворот −90° вокруг X: z фигуры → y мира
  geo.rotateX(-Math.PI / 2)
  geo.translate(0, -1.1, 0)
  // крышки (группа 0) — палуба, борта (группа 1) — чёрная краска
  const mesh = new THREE.Mesh(geo, [M.deck, M.hull])
  mesh.castShadow = true
  mesh.receiveShadow = true
  parent.add(mesh)
  // белый пояс у палубы и привальный брус
  const strake: THREE.Vector2[] = []
  for (let i = 0; i <= N; i++) {
    const x = SK.X0 + ((SK.X1 - SK.X0) * i) / N
    strake.push(new THREE.Vector2(x, hullHalf(x) + 0.03))
  }
  for (let i = N; i >= 0; i--) {
    const x = SK.X0 + ((SK.X1 - SK.X0) * i) / N
    strake.push(new THREE.Vector2(x, -hullHalf(x) - 0.03))
  }
  const holeOuter = new THREE.Shape(strake)
  const inner: THREE.Vector2[] = []
  for (let i = 0; i <= N; i++) {
    const x = SK.X0 + 0.2 + ((SK.X1 - SK.X0 - 0.5) * i) / N
    inner.push(new THREE.Vector2(x, Math.max(0.02, hullHalf(x) - 0.06)))
  }
  for (let i = N; i >= 0; i--) {
    const x = SK.X0 + 0.2 + ((SK.X1 - SK.X0 - 0.5) * i) / N
    inner.push(new THREE.Vector2(x, -Math.max(0.02, hullHalf(x) - 0.06)))
  }
  holeOuter.holes.push(new THREE.Path(inner))
  const sg = new THREE.ExtrudeGeometry(holeOuter, { depth: 0.26, bevelEnabled: false, curveSegments: 4 })
  sg.rotateX(-Math.PI / 2)
  sg.translate(0, SK.DECK - 0.3, 0)
  const sm = new THREE.Mesh(sg, M.white)
  sm.castShadow = false
  sm.receiveShadow = true
  parent.add(sm)
}

/** Пароход. interiors — строить каюты (для разреза); name — имя на кожухах и на корме. */
export function skryabin(k: Kit, o: { parent?: THREE.Object3D; x?: number; z?: number; ry?: number; interiors?: boolean; name?: string } = {}): Skryabin {
  const name = o.name ?? 'СКРЯБИН'
  const M = shipMats(k)
  const root = k.group(o.x ?? 0, 0, o.z ?? 0, { parent: o.parent, ry: o.ry })
  const fixed = k.group(0, 0, 0, { parent: root })
  const lights = k.group(0, 0, 0, { parent: root })
  const fronts = new Map<RoomId, THREE.Object3D[]>()
  const shared: { obj: THREE.Object3D; rooms: RoomId[] }[] = []
  const { DECK, CEIL, UP, T0, T1, TW } = SK

  hull(M, root)

  // ── надстройка: стены ──
  const wallT = 0.1
  const wh = CEIL - DECK
  // левый борт — целиком
  k.box(T1 - T0, wh, wallT, M.white, (T0 + T1) / 2, DECK, -TW + wallT / 2, { parent: fixed })
  // кормовая и носовая стены
  k.box(wallT, wh, TW * 2, M.white, T0 - wallT / 2 + 0.0, DECK, 0, { parent: fixed })
  k.box(wallT, wh, TW * 2, M.white, T1 + wallT / 2, DECK, 0, { parent: fixed })
  // окна левого борта (через 1,5 м, кроме машины) и двери на галерею
  const winY = DECK + 1.0
  for (let x = T0 + 0.9; x < T1 - 0.6; x += 1.5) {
    if (x > -3.8 && x < 3.8) continue
    if (x > SK.GANG.x0 - 0.5 && x < SK.GANG.x1 + 0.5) continue
    sideWindow(k, x, winY, -TW - 0.002, -1, 0.66, 0.92, M, fixed, lights)
  }
  // окна кормовой стены салона
  for (const z of [-2, 0, 2]) {
    const g = k.group(T0 - wallT - 0.002, 0, z, { parent: fixed, ry: -90 })
    sideWindow(k, 0, winY, 0, 1, 0.7, 0.95, M, g)
    const lg = k.group(T0 - wallT - 0.002, 0, z, { parent: lights, ry: -90 })
    k.plane(0.7, 0.95, M.lit, 0, winY + 0.475, 0.016, { parent: lg })
  }
  // носовая стена зала — два окна на нос
  for (const z of [-1.8, 1.8]) {
    const g = k.group(T1 + wallT + 0.002, 0, z, { parent: fixed, ry: 90 })
    sideWindow(k, 0, winY, 0, 1, 0.7, 0.95, M, g)
    const lg = k.group(T1 + wallT + 0.002, 0, z, { parent: lights, ry: 90 })
    k.plane(0.7, 0.95, M.lit, 0, winY + 0.475, 0.016, { parent: lg })
  }
  // двери левой галереи с табличками. Большие и малые таблички — из романа («ОТДЕЛ ВЗАИМНЫХ РАСЧЕТОВ»,
  // «ЛИЧНЫЙ СТОЛ», «ОБЩАЯ КАНЦЕЛЯРИЯ», «МАШИННОЕ ОТДЕЛЕНИЕ»; «БЕЗ ДЕЛА НЕ ВХОДИТЬ», «ПРИЕМА НЕТ»,
  // «ПОСТОРОННИМ ЛИЦАМ ВХОД ВОСПРЕЩАЕТСЯ», «ВСЕ СПРАВКИ В РЕГИСТРАТУРЕ»); остальные — по назначению кают
  const portDoors: [number, string, string?][] = [
    [-16.2, 'САЛОН'],
    [-5.3, 'БУФЕТ'],
    [5.0, 'ТИРАЖНАЯ КОМИССИЯ', 'БЕЗ ДЕЛА НЕ ВХОДИТЬ'],
    [7.9, 'ОБЩАЯ КАНЦЕЛЯРИЯ'],
    [12.6, 'ТИРАЖНЫЙ ЗАЛ'],
  ]
  for (const [x, label, sub] of portDoors) {
    const d = sideDoor(k, x, -TW - 0.004, -1, M, fixed)
    doorPlate(k, label, sub, d)
  }
  // правый борт: глухие отсеки — стена с дверями; помещения — съёмные отрезки
  const starboardSeg = (x0: number, x1: number, parent: THREE.Object3D, litParent: THREE.Object3D, doors: [number, string?, string?][] = []) => {
    k.box(x1 - x0, wh, wallT, M.white, (x0 + x1) / 2, DECK, TW - wallT / 2, { parent })
    for (let x = x0 + 0.75; x < x1 - 0.4; x += 1.5) {
      if (doors.some(([dx]) => Math.abs(dx - x) < 0.7)) continue
      sideWindow(k, x, winY, TW + 0.002, 1, 0.66, 0.92, M, parent, litParent)
    }
    for (const [dx, label, sub] of doors) {
      const d = sideDoor(k, dx, TW + 0.004, 1, M, parent)
      if (label) doorPlate(k, label, sub, d)
    }
  }
  const pantryDoors: [number, string?, string?][] = [
    [-6.0, 'ОТДЕЛ ВЗАИМНЫХ РАСЧЕТОВ', 'ПОСТОРОННИМ ЛИЦАМ ВХОД ВОСПРЕЩАЕТСЯ'],
    [-4.4, 'РЕГИСТРАТУРА'],
  ]
  starboardSeg(-6.9, -3.6, fixed, lights, pantryDoors)
  starboardSeg(-3.6, 3.6, fixed, lights, [[2.6, 'МАШИННОЕ ОТДЕЛЕНИЕ']])
  const roomDoors: Partial<Record<RoomId, [number, string?, string?][]>> = {
    salon: [[-14.4, 'САЛОН']],
    corr: [[-10.2]],
    zav: [[5.95, 'ЗАВ. ХОЗЯЙСТВОМ', 'ПРИЕМА НЕТ']],
    typ: [[8.85, 'МАШИННОЕ БЮРО']],
    hall: [[10.3, 'ТИРАЖНЫЙ ЗАЛ']],
  }
  for (const id of Object.keys(ROOMS) as RoomId[]) {
    const r = ROOMS[id]
    const fg = k.group(0, 0, 0, { parent: root })
    const fl = k.group(0, 0, 0, { parent: lights })
    starboardSeg(r.x0, r.x1, fg, fl, roomDoors[id])
    fronts.set(id, [fg, fl])
  }

  // ── галереи: колонны и поручни ──
  const colX = [-18.2, -15.8, -13.4, -11.0, -8.6, -6.2, -3.8, 3.8, 6.2, 8.6, 11.0, 13.4, 15.6]
  const colFront = (x: number): RoomId | null => {
    for (const id of Object.keys(ROOMS) as RoomId[]) {
      const r = ROOMS[id]
      if (x >= r.x0 - 0.1 && x <= r.x1 + 0.1) return id
    }
    return null
  }
  /** Помещение, в которое попадает x (строго внутри). */
  const roomAt = (x: number): RoomId | null => {
    for (const id of Object.keys(ROOMS) as RoomId[]) if (x >= ROOMS[id].x0 && x < ROOMS[id].x1) return id
    return null
  }
  for (const s of [-1, 1] as const) {
    for (const x of colX) {
      const id = s > 0 ? colFront(x) : null
      const parent = id ? (fronts.get(id)![0] as THREE.Group) : fixed
      k.box(0.09, CEIL - DECK, 0.09, M.trim, x, DECK, s * (SK.HB - 0.08), { parent, cast: false })
    }
    // поручни галерей: от кормовой стены до носовой, с разрывом на кожух и (слева) на сходни
    const z = s * (SK.HB - 0.06)
    const spans: [number, number][] =
      s < 0
        ? [
            [T0, -3.4],
            [3.4, SK.GANG.x0],
            [SK.GANG.x1, T1],
          ]
        : [
            [T0, -3.4],
            [3.4, T1],
          ]
    for (const [a, b] of spans) {
      if (s > 0) {
        // справа — по отрезкам помещений (снимаются вместе со стеной)
        let x = a
        while (x < b - 0.05) {
          const id = roomAt(x + 0.05)
          const r = id ? ROOMS[id] : null
          const end = Math.max(x + 0.1, Math.min(b, r ? r.x1 : CLOSED.find(([c0, c1]) => x + 0.05 >= c0 && x + 0.05 < c1)?.[1] ?? b))
          const parent = id ? (fronts.get(id)![0] as THREE.Group) : fixed
          railing(k, [x, z], [end, z], DECK, 1.0, M, parent)
          x = end
        }
      } else railing(k, [a, z], [b, z], DECK, 1.0, M, fixed)
    }
  }
  // открытые палубы: поручни по обводу носа и кормы
  const edge = (x0: number, x1: number, s: 1 | -1) => {
    const n = Math.max(2, Math.round(Math.abs(x1 - x0) / 1.6))
    for (let i = 0; i < n; i++) {
      const xa = x0 + ((x1 - x0) * i) / n
      const xb = x0 + ((x1 - x0) * (i + 1)) / n
      railing(k, [xa, s * (hullHalf(xa) - 0.06)], [xb, s * (hullHalf(xb) - 0.06)], DECK, 1.0, M, fixed)
    }
  }
  for (const s of [-1, 1] as const) {
    edge(T1, SK.X1 - 0.6, s)
    edge(SK.X0 + 0.15, T0, s)
  }

  // ── верхняя палуба ──
  const up = k.group(0, 0, 0, { parent: root })
  const U0 = SK.U0
  const U1 = SK.U1
  // настил: плита на всю ширину корпуса, свес над кормой
  const slab = k.extrude(
    [
      [U0, -SK.HB - 0.05],
      [U1, -SK.HB - 0.05],
      [U1, SK.HB + 0.05],
      [U0, SK.HB + 0.05],
    ],
    UP - CEIL,
    M.deckUp,
    0,
    CEIL,
    0,
    { parent: up, rx: 90 },
  )
  slab.receiveShadow = true
  // ↑ фигура в XY с y = z мира; выдавлена к −Z и повёрнута на +90° вокруг X: низ — на CEIL, верх — на UP
  // подшивка свеса над галереями и кормой (белая)
  k.box(U1 - U0, 0.02, SK.HB * 2 + 0.1, M.frame, (U0 + U1) / 2, CEIL - 0.02, 0, { parent: up, cast: false })
  // карниз по кромке
  for (const s of [-1, 1]) k.box(U1 - U0, 0.16, 0.05, M.white, (U0 + U1) / 2, CEIL - 0.02, s * (SK.HB + 0.07), { parent: up, cast: false })
  k.box(0.05, 0.16, SK.HB * 2 + 0.2, M.white, U0 - 0.02, CEIL - 0.02, 0, { parent: up, cast: false })
  // поручни верхней палубы (спереди — мостик со своими)
  for (const s of [-1, 1] as const) railing(k, [U0, s * (SK.HB - 0.02)], [SK.BRIDGE.x0, s * (SK.HB - 0.02)], UP, 1.0, M, up)
  railing(k, [U0, -SK.HB + 0.02], [U0, -SK.LADDER_Z - 0.6], UP, 1.0, M, up)
  railing(k, [U0, -SK.LADDER_Z + 0.6], [U0, SK.LADDER_Z - 0.6], UP, 1.0, M, up)
  railing(k, [U0, SK.LADDER_Z + 0.6], [U0, SK.HB - 0.02], UP, 1.0, M, up)
  // мостик: передние поручни во всю ширину и крылья над водой
  const B = SK.BRIDGE
  for (const s of [-1, 1] as const) {
    k.box(B.x1 - B.x0, UP - CEIL, B.wing - SK.HB, M.deckUp, (B.x0 + B.x1) / 2, CEIL, s * (SK.HB + (B.wing - SK.HB) / 2), { parent: up })
    // кронштейны крыла
    rod(k, [B.x0 + 0.3, DECK + 1.6, s * SK.HB], [B.x0 + 0.3, CEIL, s * (B.wing - 0.2)], 0.04, M.trim, up, 6)
    rod(k, [B.x1 - 0.3, DECK + 1.6, s * SK.HB], [B.x1 - 0.3, CEIL, s * (B.wing - 0.2)], 0.04, M.trim, up, 6)
    railing(k, [B.x0, s * B.wing], [B.x1, s * B.wing], UP, 1.05, M, up, 0.85)
    railing(k, [B.x0, s * SK.HB], [B.x0, s * B.wing], UP, 1.05, M, up, 0.85)
  }
  // передние поручни мостика: сплошной белый фальшборт по пояс (к нему в гл. XXXIII привяжут транспарант)
  k.box(0.06, 1.0, B.wing * 2, M.white, B.x1 - 0.03, UP, 0, { parent: up })
  k.box(0.14, 0.06, B.wing * 2 + 0.1, M.rail, B.x1 - 0.03, UP + 1.0, 0, { parent: up })
  // машинный телеграф и переговорная труба
  const tele = k.group(B.x0 + 0.7, UP, -1.2, { parent: up })
  k.cyl(0.08, 0.12, 1.0, M.brass, 0, 0, 0, { parent: tele, seg: 10 })
  k.cyl(0.22, 0.22, 0.1, M.brass, 0, 1.0, 0, { parent: tele, rx: 90, seg: 18 })
  k.cyl(0.19, 0.19, 0.012, k.mat('#efe8d6', { rough: 0.4 }), 0, 1.0, 0.056, { parent: tele, rx: 90, seg: 18, cast: false })
  taper(k, [[B.x0 + 0.5, UP + 1.3, 1.2], [B.x0 + 0.4, UP + 0.6, 1.25], [B.x0 + 0.3, UP + 0.0, 1.3]], 0.03, M.brass, { parent: up, seg: 10, sides: 6 })
  k.cyl(0.06, 0.04, 0.12, M.brass, B.x0 + 0.5, UP + 1.3, 1.2, { parent: up, seg: 8 })
  // колокол на мостике
  k.lathe([[0.0, 0.0], [0.1, 0.02], [0.14, 0.12], [0.16, 0.26], [0.12, 0.3], [0.0, 0.31]], M.brass, B.x0 + 0.3, UP + 2.0, 2.0, { parent: up })
  rod(k, [B.x0 + 0.3, UP + 2.31, 2.0], [B.x0 + 0.3, UP + 2.6, 1.6], 0.02, M.iron, up, 5)

  // рубка рулевого: стеклянная со всех сторон
  const W = SK.WH
  const wh0 = k.group(0, 0, 0, { parent: up })
  const wh2 = 2.25
  k.box(W.x1 - W.x0, 0.9, W.z * 2, M.white, (W.x0 + W.x1) / 2, UP, 0, { parent: wh0 })
  k.box(W.x1 - W.x0 + 0.5, 0.1, W.z * 2 + 0.5, M.white, (W.x0 + W.x1) / 2, UP + wh2, 0, { parent: wh0 })
  k.box(W.x1 - W.x0 + 0.56, 0.04, W.z * 2 + 0.56, M.black, (W.x0 + W.x1) / 2, UP + wh2 + 0.1, 0, { parent: wh0 })
  for (const x of [W.x0, W.x1]) for (const z of [-W.z, W.z]) k.box(0.08, wh2 - 0.9, 0.08, M.frame, x + (x < 0 ? 0.04 : x > W.x0 ? -0.04 : 0.04), UP + 0.9, z + (z > 0 ? -0.04 : 0.04), { parent: wh0 })
  // стёкла рубки — переплёт
  const wglass = k.mat('#9ab0b8', { rough: 0.06, metal: 0.2, transparent: true, opacity: 0.3 })
  const sash = (cx: number, cz: number, len: number, ry: number) => {
    const g = k.group(cx, UP + 0.9, cz, { parent: up, ry })
    const n = Math.round(len / 0.6)
    for (let i = 1; i < n; i++) k.box(0.04, wh2 - 0.9, 0.04, M.frame, -len / 2 + (len * i) / n, 0, 0, { parent: g, cast: false })
    k.plane(len, wh2 - 0.9, wglass, 0, (wh2 - 0.9) / 2, 0, { parent: g })
  }
  sash(W.x1, 0, W.z * 2, 90)
  sash(W.x0, 0, W.z * 2, -90)
  sash((W.x0 + W.x1) / 2, W.z, W.x1 - W.x0, 0)
  sash((W.x0 + W.x1) / 2, -W.z, W.x1 - W.x0, 180)
  // штурвал и нактоуз
  const wheel = k.group(W.x1 - 0.55, UP + 1.15, 0, { parent: up, ry: 90 })
  const tw = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.025, 6, 24), M.wood)
  wheel.add(tw)
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2
    rod(k, [0, 0, 0], [Math.cos(a) * 0.55, Math.sin(a) * 0.55, 0], 0.016, M.wood, wheel, 5)
  }
  k.cyl(0.05, 0.05, 0.12, M.brass, 0, 0, -0.06, { parent: wheel, rx: 90, seg: 8 })
  k.box(0.1, 0.7, 0.1, M.wood, W.x1 - 0.42, UP, 0, { parent: up })
  k.cyl(0.12, 0.16, 1.0, M.wood, W.x1 - 1.3, UP, 0, { parent: up, seg: 10 })
  k.ball(0.14, M.brass, W.x1 - 1.3, UP + 1.06, 0, { parent: up, seg: 10, scale: [1, 0.7, 1] })

  // труба с красным поясом, гудок
  const F = SK.FUNNEL
  k.box(3.6, 0.7, 2.6, M.white, F.x - 0.2, UP, 0, { parent: up })
  k.cyl(F.r, F.r * 1.04, F.top - UP - 0.7, M.black, F.x, UP + 0.7, 0, { parent: up, seg: 20 })
  k.cyl(F.r + 0.012, F.r + 0.012, 0.6, M.red, F.x, F.top - 1.5, 0, { parent: up, seg: 20, cast: false })
  k.cyl(F.r + 0.06, F.r + 0.06, 0.12, M.black, F.x, F.top - 0.12, 0, { parent: up, seg: 20 })
  k.cyl(F.r - 0.1, F.r - 0.1, 0.02, k.mat('#0a0908'), F.x, F.top + 0.001, 0, { parent: up, seg: 20, cast: false })
  // гудок — медный, на передней стороне трубы
  k.cyl(0.07, 0.09, 0.55, M.brass, F.x + F.r + 0.12, F.top - 3.0, 0, { parent: up, seg: 10 })
  rod(k, [F.x + F.r + 0.12, F.top - 3.0, 0], [F.x + F.r, F.top - 3.6, 0], 0.03, M.brass, up, 5)
  // световой люк машины и вентиляторы-раструбы
  k.box(4.0, 0.55, 1.8, M.white, 2.6, UP, 0, { parent: up })
  for (const s of [-1, 1]) {
    const roof = k.box(4.0, 0.05, 1.0, M.glass, 2.6, UP + 0.55, s * 0.45, { parent: up })
    roof.rotation.x = s * 16 * D2R
  }
  for (const [x, z, ry] of [
    [-3.2, 1.5, 90],
    [-3.2, -1.5, 90],
    [5.4, 1.8, -90],
  ] as const) {
    const g = k.group(x, UP, z, { parent: up, ry })
    k.cyl(0.16, 0.16, 1.5, M.white, 0, 0, 0, { parent: g, seg: 12 })
    const cowl = k.cyl(0.32, 0.2, 0.5, M.white, 0, 1.45, 0.16, { parent: g, rx: 70, seg: 14 })
    void cowl
    k.cyl(0.27, 0.27, 0.02, M.red, 0, 1.62, 0.3, { parent: g, rx: 70, seg: 14, cast: false })
  }
  // световой люк салона
  k.box(3.2, 0.5, 2.0, M.white, -16.5, UP, 0, { parent: up })
  for (const s of [-1, 1]) {
    const roof = k.box(3.2, 0.05, 1.1, M.glass, -16.5, UP + 0.5, s * 0.5, { parent: up })
    roof.rotation.x = s * 16 * D2R
  }
  // шлюпки на кильблоках
  for (const s of [-1, 1]) {
    const bg = k.group(-8.6, UP + 0.32, s * 2.9, { parent: up })
    const boat = k.ball(1.0, M.white, 0, 0.18, 0, { parent: bg, scale: [2.4, 0.42, 0.72], seg: 14 })
    void boat
    k.box(4.3, 0.06, 1.3, k.mat('#8a7a5a', { rough: 0.9 }), 0, 0.28, 0, { parent: bg })
    for (const dx of [-1.2, 1.2]) k.box(0.2, 0.34, 1.0, M.wood, dx, -0.32, 0, { parent: bg })
  }
  // скамьи вдоль поручней (верхняя палуба, корма)
  const benchM = k.mat('#7a6246', { rough: 0.75 })
  for (const s of [-1, 1])
    for (const x of [-18.6, -13.2]) {
      k.box(2.4, 0.05, 0.42, benchM, x, UP + 0.44, s * (SK.HB - 0.5), { parent: up })
      k.box(2.4, 0.4, 0.04, benchM, x, UP + 0.5, s * (SK.HB - 0.28), { parent: up })
      for (const dx of [-1, 1]) k.box(0.05, 0.44, 0.4, M.iron, x + dx, UP, s * (SK.HB - 0.5), { parent: up })
    }

  // ── нос: люк трюма, мачта со стрелой, лебёдка, шпиль, якоря, кнехты ──
  const bow = k.group(0, 0, 0, { parent: root })
  const H = SK.HATCH
  for (const s of [-1, 1]) k.box(H.x1 - H.x0 + 0.2, 0.42, 0.1, M.iron, (H.x0 + H.x1) / 2, DECK, s * H.z, { parent: bow })
  for (const x of [H.x0, H.x1]) k.box(0.1, 0.42, H.z * 2, M.iron, x, DECK, 0, { parent: bow })
  // трюм — тёмный колодец под люком
  k.box(H.x1 - H.x0 - 0.04, 0.02, H.z * 2 - 0.04, k.mat('#0c0a09', { rough: 1 }), (H.x0 + H.x1) / 2, DECK + 0.005, 0, { parent: bow, cast: false })
  // крышки люка — сняты и сложены рядом
  for (let i = 0; i < 4; i++) k.box(0.62, 0.06, H.z * 2 + 0.1, M.wood, H.x0 + 0.4 + i * 0.05, DECK + i * 0.065, -H.z - 1.4, { parent: bow })
  // мачта
  const MA = SK.MAST
  k.cyl(0.13, 0.17, MA.h, M.wood, MA.x, DECK, 0, { parent: bow, seg: 12 })
  k.cyl(0.05, 0.05, 1.6, M.wood, MA.x, DECK + MA.h, 0, { parent: bow, seg: 8 })
  // стрела над люком: шарнир на мачте, нок — над серединой люка
  const boomFoot: V3 = [MA.x - 0.15, DECK + 1.6, 0]
  const boomTip: V3 = [(H.x0 + H.x1) / 2, DECK + 6.2, 0]
  rod(k, boomFoot, boomTip, 0.09, M.wood, bow, 8)
  rod(k, [MA.x, DECK + MA.h - 0.4, 0], boomTip, 0.012, M.iron, bow, 4)
  // гак на тросе (сцена опускает его вместе с грузом)
  const hook = k.group(boomTip[0], boomTip[1], 0, { parent: root })
  const cable = k.cyl(0.012, 0.012, 1, M.iron, 0, -1, 0, { parent: hook, seg: 4, cast: false })
  cable.name = 'cable'
  const gak = k.group(0, -1, 0, { parent: hook })
  gak.name = 'gak'
  k.box(0.14, 0.22, 0.08, M.iron, 0, -0.22, 0, { parent: gak })
  const hookT = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.02, 5, 10, Math.PI * 1.4), M.iron)
  hookT.position.set(0, -0.28, 0)
  gak.add(hookT)
  // лебёдка: станина, барабан, маховик
  const winch = k.group(17.5, DECK, -2.3, { parent: root })
  k.box(1.3, 0.5, 0.9, M.iron, 0, 0, 0, { parent: winch })
  const drum = k.group(0, 0.75, 0, { parent: winch })
  drum.name = 'drum'
  k.cyl(0.22, 0.22, 0.8, k.mat('#4a4642', { rough: 0.5, metal: 0.5 }), 0, -0.4, 0, { parent: drum, rx: 90, seg: 14 })
  for (const s of [-1, 1]) k.cyl(0.32, 0.32, 0.04, M.iron, 0, s * 0.42 - 0.02, 0, { parent: drum, rx: 90, seg: 16 })
  k.cyl(0.08, 0.08, 0.5, M.black, 0.4, 0.5, 0, { parent: winch, seg: 10 })
  // шпиль, якоря, кнехты
  k.cyl(0.32, 0.4, 0.62, M.iron, 24.0, DECK, 0, { parent: bow, seg: 14 })
  k.cyl(0.42, 0.42, 0.08, M.iron, 24.0, DECK + 0.62, 0, { parent: bow, seg: 14 })
  for (const s of [-1, 1]) {
    const ax = 24.6
    const az = s * (hullHalf(ax) + 0.08)
    const an = k.group(ax, DECK - 0.8, az, { parent: bow, ry: s > 0 ? 0 : 180 })
    k.box(0.1, 0.9, 0.08, M.black, 0, 0, 0, { parent: an })
    k.box(0.7, 0.1, 0.08, M.black, 0, 0.0, 0, { parent: an })
    for (const dx of [-1, 1]) k.box(0.12, 0.28, 0.08, M.black, dx * 0.34, 0.0, 0, { parent: an, rz: dx * 30 })
    for (const x of [18.0, 23.0]) {
      const bz = s * (hullHalf(x) - 0.4)
      k.cyl(0.11, 0.11, 0.42, M.black, x - 0.18, DECK, bz, { parent: bow, seg: 10 })
      k.cyl(0.11, 0.11, 0.42, M.black, x + 0.18, DECK, bz, { parent: bow, seg: 10 })
    }
  }
  // носовые трапы на мостик
  for (const s of [-1, 1]) ladder(k, SK.U1 + 2.2, DECK, SK.U1 - 0.1, UP, s * SK.LADDER_Z, 0.9, M, bow)
  // ── корма: флагшток, кормовая скамья, спасательные круги, трапы, имя ──
  const stern = k.group(0, 0, 0, { parent: root })
  for (const s of [-1, 1]) ladder(k, U0 - 2.0, DECK, U0 + 0.1, UP, s * SK.LADDER_Z, 0.9, M, stern)
  // кормовая скамья — дугой по обводу
  for (let i = 0; i < 9; i++) {
    const a = -Math.PI / 2 + (i / 8) * Math.PI
    const x = -21.8 - Math.cos(a) * 3.3 + 0.0
    const z = Math.sin(a) * 3.3
    const r = Math.atan2(-z, x + 21.8) / D2R
    const g = k.group(x, DECK, z, { parent: stern, ry: 90 - r })
    k.box(0.9, 0.05, 0.42, benchM, 0, 0.44, 0, { parent: g })
    k.box(0.9, 0.36, 0.04, benchM, 0, 0.52, -0.22, { parent: g })
    k.box(0.06, 0.44, 0.36, M.iron, 0, 0, 0, { parent: g })
  }
  // имя на корме
  k.plane(2.6, 0.48, k.mat('#ffffff', { map: sternNameTex(name), rough: 0.7 }), SK.X0 - 0.002, DECK - 0.5, 0, { parent: stern, ry: -90 })
  // спасательные круги на поручнях кормы
  const ringM = k.mat('#ece4d2', { rough: 0.6 })
  for (const s of [-1, 1]) {
    const rr = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.08, 8, 18), ringM)
    rr.position.set(-23.6, DECK + 0.62, s * (hullHalf(-23.6) - 0.02))
    rr.rotation.y = s * 0.5 + Math.PI / 2
    rr.castShadow = true
    stern.add(rr)
    for (let q = 0; q < 4; q++) {
      const band = k.box(0.05, 0.18, 0.05, M.red, 0, 0, 0, { parent: stern, cast: false })
      const a = (q / 4) * Math.PI * 2
      band.position.set(rr.position.x + Math.cos(a) * 0.3 * Math.cos(rr.rotation.y), rr.position.y + Math.sin(a) * 0.3, rr.position.z - Math.cos(a) * 0.3 * Math.sin(rr.rotation.y))
      band.rotation.copy(rr.rotation)
      band.rotateZ(a)
    }
  }

  // ── кожухи и колёса ──
  for (const s of [-1, 1] as const) paddleBox(k, s, name, M, root)
  const paddles = ([-1, 1] as const).map((s) => paddleWheel(k, s, M, root))

  // ── щиты с облигациями: на поручнях верхней палубы, по три на борт ──
  const shieldX = [-15.2, -8.2, 8.6]
  const shieldOver: RoomId[][] = [
    ['salon', 'dir'],
    ['corr', 'ostap'],
    ['zav', 'typ', 'hall'],
  ]
  shieldX.forEach((x, i) => {
    for (const s of [-1, 1] as const) {
      const n = i * 2 + (s > 0 ? 1 : 0)
      const g = k.group(x, UP + 0.15, s * (SK.HB + 0.06), { parent: s > 0 ? root : up, ry: s > 0 ? 0 : 180 })
      if (s > 0) shared.push({ obj: g, rooms: shieldOver[i] })
      k.box(4.7, 2.05, 0.04, M.wood, 0, 0, -0.02, { parent: g })
      k.plane(4.6, 1.95, k.mat('#ffffff', { map: bondTex(n), rough: 0.75 }), 0, 1.025, 0.006, { parent: g })
      for (const dx of [-2.1, 2.1]) k.box(0.08, 2.2, 0.06, M.wood, dx, -0.1, -0.06, { parent: g })
    }
  })

  // ── флаги: кормовой и расцвечивание от мачты через трубу к флагштоку ──
  const flagSpots: V3[] = [
    [SK.X0 + 0.6, DECK, 0],
    [MA.x, DECK + MA.h + 1.6, 0],
  ]
  k.cyl(0.04, 0.05, 4.2, M.wood, SK.X0 + 0.6, DECK, 0, { parent: stern, seg: 8 })
  const gala = (a: V3, b: V3, n: number, seed: number) => {
    const cols = ['#c8321f', '#ece6d6', '#3e5a8a', '#e0b23a', '#c8321f', '#2e2c2a']
    const pts: number[] = []
    const colors: number[] = []
    const c = new THREE.Color()
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5) / n
      const sag = Math.sin(t * Math.PI) * 1.2
      const x = a[0] + (b[0] - a[0]) * t
      const y = a[1] + (b[1] - a[1]) * t - sag
      const z = a[2] + (b[2] - a[2]) * t
      const dx = (b[0] - a[0]) / n
      const dy = (b[1] - a[1]) / n
      c.set(cols[(i + seed) % cols.length])
      // треугольный флажок вниз от леера
      pts.push(x - dx * 0.35, y - dy * 0.35, z, x + dx * 0.35, y + dy * 0.35, z, x, y - 0.42, z)
      for (let q = 0; q < 3; q++) colors.push(c.r, c.g, c.b)
    }
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3))
    geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3))
    geo.computeVertexNormals()
    const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.8 }))
    m.castShadow = false
    root.add(m)
    const line = new THREE.BufferGeometry().setFromPoints(
      Array.from({ length: 17 }, (_, i) => {
        const t = i / 16
        return new THREE.Vector3(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - Math.sin(t * Math.PI) * 1.2, a[2] + (b[2] - a[2]) * t)
      }),
    )
    root.add(new THREE.Line(line, new THREE.LineBasicMaterial({ color: 0x2a2420 })))
  }
  gala([MA.x, DECK + MA.h + 1.5, 0], [F.x + 0.2, F.top + 0.1, 0], 22, 0)
  gala([F.x - 0.2, F.top + 0.1, 0], [SK.X0 + 0.6, DECK + 4.1, 0], 30, 3)
  gala([MA.x, DECK + MA.h + 1.5, 0], [SK.X1 - 0.3, DECK + 1.1, 0], 9, 1)

  // ── каюты ──
  let lottery: Lottery | undefined
  let chairs: THREE.InstancedMesh[] | undefined
  let chairSpots: ChairSpot[] | undefined
  const lamps: THREE.PointLight[] = []
  if (o.interiors) {
    const r = interiors(k, M, root)
    lottery = r.lottery
    chairs = r.chairs
    chairSpots = r.chairSpots
    lamps.push(...r.lamps)
  } else {
    // без кают — тёмные внутренности за стенами не видны; правый борт цел
  }

  // ── дым, пар, пена ──
  const smokeMap = softDisc('#5a5450', 'skr-smoke')
  const smoke = Array.from({ length: 9 }, () => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: smokeMap, transparent: true, opacity: 0, depthWrite: false, fog: true }))
    root.add(s)
    return s
  })
  const steamMap = softDisc('#f4f2ee', 'skr-steam')
  const steam = Array.from({ length: 6 }, () => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: steamMap, transparent: true, opacity: 0, depthWrite: false, fog: true }))
    root.add(s)
    return s
  })
  const foamMap = softDisc('#e8f0ee', 'skr-foam')
  const foam = Array.from({ length: 14 }, () => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: foamMap, transparent: true, opacity: 0, depthWrite: false, fog: true }))
    root.add(s)
    return s
  })

  k.bake(fixed)
  for (const [, [fg]] of fronts) k.bake(fg)
  k.bake(up)
  k.bake(bow)
  k.bake(stern)
  for (const p of paddles) k.bake(p)

  return {
    root,
    M,
    fronts,
    shared,
    lights,
    smoke,
    steam,
    foam,
    paddles,
    lottery,
    chairs,
    chairSpots,
    hook,
    winch,
    gangway: [(SK.GANG.x0 + SK.GANG.x1) / 2, SK.DECK, -SK.HB],
    flagSpots,
    lamps,
  }
}

// ───────────── каюты ─────────────

function interiors(k: Kit, M: ShipMats, root: THREE.Group): { lottery: Lottery; chairs: THREE.InstancedMesh[]; chairSpots: ChairSpot[]; lamps: THREE.PointLight[] } {
  const g = k.group(0, 0, 0, { parent: root })
  const { DECK, CEIL, TW } = SK
  const y0 = DECK + 0.02
  const y1 = CEIL - 0.03
  const OM = officeMats(k)
  /** Отступ обшивки от сердцевины стены (room: 6 мм + 2 см) и вещей на стене — ещё 8 мм. */
  const LIN = 0.026
  const ON = LIN + 0.008
  // перегородки: поперечные и продольные (между правой и левой половиной)
  const partM = k.mat('#d8d0bc', { rough: 0.8 })
  for (const x of [-13.5, -10.8, -9.6, -6.9, 3.6, 6.5, 9.4]) k.box(0.1, CEIL - DECK, TW * 2 - 0.2, partM, x, DECK, 0, { parent: g })
  for (const [x0, x1] of [
    [-13.5, -10.8],
    [-9.6, -6.9],
    [3.6, 6.5],
    [6.5, 9.4],
  ])
    k.box(x1 - x0 - 0.1, CEIL - DECK, 0.1, partM, (x0 + x1) / 2, DECK, 0, { parent: g })
  // комнаты: внутренние грани сердцевины стен
  const ZB = -TW + 0.1
  const ZF = TW - 0.1
  const R = {
    salon: { x0: -19.0, x1: -13.55, zb: ZB },
    dir: { x0: -13.45, x1: -10.85, zb: 0.05 },
    corr: { x0: -10.75, x1: -9.65, zb: ZB },
    ostap: { x0: -9.55, x1: -6.95, zb: 0.05 },
    zav: { x0: 3.65, x1: 6.45, zb: 0.05 },
    typ: { x0: 6.55, x1: 9.35, zb: 0.05 },
    hall: { x0: 9.45, x1: 16.0, zb: ZB },
  }
  // окна изнутри: светлые «небесные» стёкла (крашены в цвет неба)
  const skyM = new THREE.MeshBasicMaterial({ color: 0xa8b8c4 })
  k.skyMats.push(skyM)
  /** Окно на стене: x, z — точка на обшивке (уже с отступом), ry — куда смотрит лицом. */
  const inWin = (x: number, z: number, ry: number) => {
    const wg = k.group(x, DECK + 1.0, z, { parent: g, ry })
    k.plane(0.66, 0.92, skyM, 0, 0.46, 0.002, { parent: wg })
    const b = 0.05
    for (const [w, h, xx, yy] of [
      [0.78, b, 0, -b],
      [0.78, b, 0, 0.92],
      [b, 0.92, -0.36, 0],
      [b, 0.92, 0.36, 0],
    ] as const)
      k.box(w, h, 0.03, M.frame, xx, yy, 0.015, { parent: wg, cast: false })
  }

  // ── салон первого класса: выставка денежных знаков и бон ──
  const S = R.salon
  const salonWall = k.mat('#e6dcc4', { rough: 0.8 })
  const mahog = k.mat('#5a2e1e', { rough: 0.45 })
  const gilt = k.mat('#c9a24a', { rough: 0.35, metal: 0.7 })
  const carpet = k.tex(
    canvasTex('skr-carpet', 256, 256, (ctx, w, h, rnd) => {
      ctx.fillStyle = '#7a2a22'
      ctx.fillRect(0, 0, w, h)
      ctx.strokeStyle = 'rgba(220,180,120,0.5)'
      ctx.lineWidth = 3
      for (let i = 16; i < w / 2; i += 32) ctx.strokeRect(i, i, w - i * 2, h - i * 2)
      speckle(ctx, w, h, rnd, 2000, 0.1)
    }),
    [2.5, 2.5],
    { rough: 0.95 },
  )
  const ceilM = k.mat('#efe8d6', { rough: 0.8 })
  room(k, { x0: S.x0, x1: S.x1, y0, y1, zb: S.zb, zf: ZF, wall: salonWall, floor: carpet, ceil: ceilM, dado: { h: 1.0, m: mahog }, trim: gilt, base: mahog }, g)
  for (const x of [-17.8, -14.6]) inWin(x, S.zb + ON, 0)
  for (const z of [-2, 0, 2]) inWin(S.x0 + ON, z, 90)
  // стенды с банкнотами на стенах (выше панелей)
  const boardM = (n: number) => k.mat('#ffffff', { map: moneyTex(n), rough: 0.8 })
  const stand = (x: number, y: number, z: number, ry: number, n: number, w = 1.3, h = 0.95) => {
    const sg = k.group(x, y, z, { parent: g, ry })
    k.box(w + 0.08, h + 0.08, 0.02, gilt, 0, -0.04, 0.01, { parent: sg, cast: false })
    k.plane(w, h, boardM(n), 0, h / 2, 0.027, { parent: sg })
  }
  stand(-16.2, DECK + 1.12, S.zb + ON, 0, 1, 1.5, 0.8)
  stand(S.x1 - ON, DECK + 1.12, -1.6, -90, 3, 1.1, 0.8)
  stand(S.x1 - ON, DECK + 1.12, 0.5, -90, 0, 1.1, 0.8)
  // кумачовая полоса: «выставка денежных знаков и бон»
  k.plane(4.6, 0.32, k.mat('#ffffff', { map: bannerTex('salon', 'ВЫСТАВКА ДЕНЕЖНЫХ ЗНАКОВ И БОН', 1024, 76), rough: 0.9 }), -16.25, DECK + 2.13, S.zb + ON + 0.004, { parent: g })
  // витрины: столы-ящики под стеклом, внутри банкноты
  const glassTop = k.mat('#d8e6ea', { rough: 0.04, metal: 0.1, transparent: true, opacity: 0.25 })
  for (const [x, z, n] of [
    [-17.3, -1.0, 4],
    [-15.2, -1.0, 5],
    [-16.25, 1.2, 2],
  ]) {
    const vg = k.group(x, y0, z, { parent: g })
    k.box(1.4, 0.2, 0.66, mahog, 0, 0.8, 0, { parent: vg })
    k.plane(1.28, 0.54, boardM(n), 0, 1.008, 0, { parent: vg, rx: -90 })
    k.box(1.38, 0.012, 0.64, glassTop, 0, 1.05, 0, { parent: vg, cast: false })
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) k.box(0.05, 0.8, 0.05, mahog, sx * 0.64, 0, sz * 0.28, { parent: vg })
  }
  // люстра
  const chand = k.group(-16.25, y1, 0.2, { parent: g })
  k.cyl(0.015, 0.015, 0.5, gilt, 0, -0.5, 0, { parent: chand, seg: 5, cast: false })
  const chRing = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.02, 6, 20), gilt)
  chRing.rotation.x = Math.PI / 2
  chRing.position.y = -0.52
  chand.add(chRing)
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2
    k.ball(0.06, M.lit, Math.cos(a) * 0.32, -0.46, Math.sin(a) * 0.32, { parent: chand, seg: 8, cast: false })
  }
  // диван у кормовой стены
  const sofaM = k.mat('#4a2e26', { rough: 0.6 })
  soft(k, 0.55, 0.44, 2.8, 0.05, sofaM, S.x0 + LIN + 0.3, y0, 0, g)
  soft(k, 0.16, 0.5, 2.8, 0.05, sofaM, S.x0 + LIN + 0.08, y0 + 0.4, 0, g)

  // ── каюта режиссёра: четыре стула ──
  const D = R.dir
  const panel = k.mat('#d9c8a4', { rough: 0.7 })
  const oak = k.mat('#8a6440', { rough: 0.55 })
  const cabFloor = k.mat('#7a5a3a', { rough: 0.7 })
  room(k, { x0: D.x0, x1: D.x1, y0, y1, zb: D.zb, zf: ZF, wall: panel, floor: cabFloor, ceil: ceilM, dado: { h: 0.9, m: oak }, base: oak }, g)
  // койка вдоль задней стены, умывальник у двери, чемодан и шляпная картонка Густы
  bunk(k, D.x0 + LIN + 0.98, D.zb + LIN + 0.38, g, k.mat('#c9c2b0', { rough: 0.9 }), oak)
  washstand(k, D.x1 - LIN - 0.27, D.zb + LIN + 0.24, g, oak, M)
  k.box(0.62, 0.36, 0.22, k.mat('#5a3e2a', { rough: 0.7 }), D.x0 + LIN + 0.14, y0, ZF - 0.45, { parent: g, ry: 90 })
  k.cyl(0.18, 0.18, 0.26, k.mat('#d8c8a8', { rough: 0.8 }), D.x0 + LIN + 0.24, y0 + 0.62, ZF - 0.45, { parent: g, seg: 16 })
  const CM = chairMats(k)
  const chairSpots: ChairSpot[] = [
    { x: D.x0 + 0.38, y: y0, z: 1.3, turn: 90 },
    { x: D.x0 + 0.4, y: y0, z: 2.0, turn: 95 },
    { x: D.x1 - 0.42, y: y0, z: 1.65, turn: -90 },
    { x: D.x0 + 1.3, y: y0, z: 2.6, turn: 180 },
  ]
  const chairs = chairSet(k, CM, chairSpots, g)
  // дверь в коридор — изнутри (на правой стенке)
  const dirDoor = k.group(D.x1 - ON, y0, 1.6, { parent: g, ry: -90 })
  k.box(0.84, 2.0, 0.02, oak, 0, 0, 0.0, { parent: dirDoor, cast: false })
  k.ball(0.026, M.brass, -0.28, 1.0, 0.03, { parent: dirDoor, seg: 8, cast: false })

  // ── коридор первого класса: вишнёвые панели, зеркало в конце ──
  const C = R.corr
  const cherry = k.mat('#6a2a1c', { rough: 0.38 })
  const cherryD = k.mat('#4a1c12', { rough: 0.42 })
  room(k, { x0: C.x0, x1: C.x1, y0, y1, zb: C.zb, zf: ZF, wall: cherry, floor: k.mat('#5a4430', { rough: 0.6 }), ceil: k.mat('#e8dcc4', { rough: 0.8 }), dado: { h: 1.0, m: cherryD }, trim: gilt, base: cherryD }, g)
  // филёнки верхних панелей (между дверями)
  const DADO = 0.038
  for (const s of [-1, 1] as const) {
    const xw = s < 0 ? C.x0 + DADO + 0.004 : C.x1 - DADO - 0.004
    for (const z of [-2.75, 0, 2.75]) k.box(0.012, 0.95, z === 0 ? 1.4 : 0.6, cherryD, xw, DECK + 1.62, z, { parent: g, cast: false })
  }
  // дорожка
  k.box(0.56, 0.006, TW * 2 - 0.5, M.red, (C.x0 + C.x1) / 2, y0, 0.05, { parent: g, cast: false })
  // двери: каюта режиссёра (с табличкой), лаборатория; каюта Остапа, соседняя
  const corrDoor = (x: number, z: number, ry: number, label?: string, num?: string) => {
    const dg = k.group(x, y0, z, { parent: g, ry })
    k.box(0.86, 2.04, 0.016, gilt, 0, 0, 0.008, { parent: dg, cast: false })
    k.box(0.76, 1.96, 0.02, cherryD, 0, 0.02, 0.026, { parent: dg, cast: false })
    for (const yy of [0.22, 1.12]) k.box(0.54, 0.68, 0.01, cherry, 0, yy, 0.041, { parent: dg, cast: false })
    k.ball(0.026, gilt, 0.28, 1.0, 0.05, { parent: dg, seg: 8, cast: false })
    if (label) enamel(k, label, 0.64, 0.13, 0, 1.68, 0.052, dg)
    if (num) {
      const nt = canvasTex(`skr-num-${num}`, 64, 64, (ctx, w, h) => {
        ctx.fillStyle = '#c9a24a'
        ctx.beginPath()
        ctx.arc(w / 2, h / 2, w / 2 - 2, 0, Math.PI * 2)
        ctx.fill()
        fitText(ctx, num, w / 2, h / 2 + 2, 34, w - 16, { font: SERIF, weight: 700, color: '#2a1c10' })
      })
      k.plane(0.12, 0.12, k.mat('#ffffff', { map: nt, rough: 0.4, metal: 0.4 }), 0, 1.72, 0.046, { parent: dg })
    }
    return dg
  }
  corrDoor(C.x0 + DADO + 0.004, 1.6, 90, 'РЕЖИССЁР ТЕАТРА «КОЛУМБА»')
  corrDoor(C.x0 + DADO + 0.004, -1.6, 90, 'ЛАБОРАТОРИЯ')
  corrDoor(C.x1 - DADO - 0.004, 1.6, -90, undefined, '7')
  corrDoor(C.x1 - DADO - 0.004, -1.6, -90, undefined, '8')
  // зеркало в конце коридора
  const mg = k.group((C.x0 + C.x1) / 2, DECK + 0.45, C.zb + DADO + 0.004, { parent: g })
  k.box(0.98, 2.24, 0.02, gilt, 0, 0, 0.01, { parent: mg })
  k.plane(0.86, 2.1, k.mat('#ffffff', { map: mirrorTex(), rough: 0.08, metal: 0.2 }), 0, 1.12, 0.022, { parent: mg })
  // плафон
  k.ball(0.12, M.lit, (C.x0 + C.x1) / 2, y1 - 0.12, 0, { parent: g, seg: 10, scale: [1, 0.6, 1], cast: false })

  // ── каюта Остапа: кожаный диван, пробочный пояс ──
  const O = R.ostap
  const cabinWall = k.mat('#e2d6bc', { rough: 0.75 })
  room(k, { x0: O.x0, x1: O.x1, y0, y1, zb: O.zb, zf: ZF, wall: cabinWall, floor: cabFloor, ceil: ceilM, dado: { h: 0.9, m: oak }, base: oak }, g)
  // кожаный диван вдоль задней стены (лицом к +Z), на нём лежит Остап
  const leather = k.mat('#7a4a2c', { rough: 0.32 })
  const sofa = k.group((O.x0 + O.x1) / 2 - 0.08, y0, O.zb + DADO + 0.36, { parent: g })
  soft(k, 1.9, 0.42, 0.62, 0.06, leather, 0, 0, 0.02, sofa)
  soft(k, 1.9, 0.52, 0.18, 0.06, leather, 0, 0.4, -0.24, sofa)
  for (const s of [-1, 1]) soft(k, 0.16, 0.62, 0.66, 0.06, leather, s * 1.03, 0, 0, sofa)
  for (let i = 0; i < 6; i++) k.ball(0.014, M.brass, -0.8 + i * 0.32, 0.7, -0.14, { parent: sofa, seg: 6, cast: false })
  // пробочный пояс в зелёной парусине — на правой стенке, против изголовья
  const belt = k.group(O.x1 - DADO - 0.004, DECK + 1.5, 1.05, { parent: g, ry: -90 })
  const corkM = k.mat('#ffffff', { map: corkTex(), rough: 0.9 })
  k.box(0.86, 0.4, 0.08, corkM, 0, 0, 0.04, { parent: belt })
  const strap = k.mat('#c8bc9a', { rough: 0.9 })
  rod(k, [-0.33, 0.34, 0.05], [0, 0.56, 0.02], 0.01, strap, belt, 4)
  rod(k, [0.33, 0.34, 0.05], [0, 0.56, 0.02], 0.01, strap, belt, 4)
  k.ball(0.02, M.brass, 0, 0.56, 0.01, { parent: belt, seg: 6, cast: false })
  // столик у окна, графин, умывальник, венский стул
  k.box(0.6, 0.04, 0.42, oak, O.x0 + 0.55, y0 + 0.72, ZF - 0.32, { parent: g })
  k.box(0.04, 0.72, 0.04, oak, O.x0 + 0.55, y0, ZF - 0.32, { parent: g })
  k.cyl(0.05, 0.06, 0.24, k.mat('#cfe0e0', { rough: 0.05, transparent: true, opacity: 0.5 }), O.x0 + 0.5, y0 + 0.76, ZF - 0.3, { parent: g, seg: 10, cast: false })
  washstand(k, O.x1 - LIN - 0.27, ZF - 0.55, g, oak, M, 180)
  stamp(k, 'skr-bent', bentChairTpl(OM), [{ x: O.x1 - 0.55, z: 1.75, y: y0, turn: -120 }], g)
  const ostDoor = k.group(O.x0 + ON, y0, 1.6, { parent: g, ry: 90 })
  k.box(0.84, 2.0, 0.02, oak, 0, 0, 0.0, { parent: ostDoor, cast: false })
  k.ball(0.026, M.brass, 0.28, 1.0, 0.03, { parent: ostDoor, seg: 8, cast: false })

  // ── белая каюта завхоза ──
  const Z = R.zav
  const whiteWall = k.mat('#f2efe6', { rough: 0.5 })
  room(k, { x0: Z.x0, x1: Z.x1, y0, y1, zb: Z.zb, zf: ZF, wall: whiteWall, floor: k.mat('#cfc6b2', { rough: 0.8 }), ceil: whiteWall, base: k.mat('#d8d2c4', { rough: 0.6 }) }, g)
  // стол завхоза: завхоз сидит у задней стены лицом к +Z (к проёму), посетитель — напротив
  const zx = (Z.x0 + Z.x1) / 2 - 0.2
  stamp(k, 'skr-desk', deskTpl(OM, 1.3, 0.7), [{ x: zx, z: 1.2, y: y0, turn: 180 }], g)
  stamp(k, 'skr-bent', bentChairTpl(OM), [
    { x: zx, z: 0.6, y: y0, turn: 0 },
    { x: zx + 0.98, z: 1.3, y: y0, turn: -90 },
  ], g)
  stamp(k, 'skr-ink', inkstandTpl(OM), [{ x: zx - 0.35, z: 1.15, y: y0 + 0.77, turn: 180 }], g)
  stamp(k, 'skr-abacus', abacusTpl(OM), [{ x: zx + 0.3, z: 1.28, y: y0 + 0.77, turn: 170 }], g)
  stamp(k, 'skr-stack', stackTpl(OM, 0.3, 0.22, 7), [{ x: zx + 0.02, z: 1.05, y: y0 + 0.77, turn: 10 }], g)
  stamp(k, 'skr-shelf', shelfTpl(OM, 0.9, 1.8, 0.32, 4), [{ x: Z.x1 - LIN - 0.17, z: 0.95, y: y0, turn: -90 }], g)
  bunk(k, Z.x0 + LIN + 0.38, 2.2, g, k.mat('#f4f0e6', { rough: 0.9 }), whiteWall, 1.8, 90)

  // ── каюта машинисток ──
  const T = R.typ
  room(k, { x0: T.x0, x1: T.x1, y0, y1, zb: T.zb, zf: ZF, wall: k.mat('#c8d0c0', { rough: 0.7 }), floor: k.mat('#8a7a5e', { rough: 0.8 }), ceil: ceilM, dado: { h: 0.9, m: k.mat('#7a8a72', { rough: 0.6 }) }, base: oak }, g)
  const tdesks = [
    { x: T.x0 + 0.72, z: 0.95, y: y0, turn: 180 },
    { x: T.x1 - 0.72, z: 0.95, y: y0, turn: 180 },
  ]
  stamp(
    k,
    'skr-tdesk',
    (gg) => {
      const top = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.04, 0.6), OM.wood)
      top.position.y = 0.72
      top.castShadow = top.receiveShadow = true
      gg.add(top)
      for (const sx of [-1, 1])
        for (const sz of [-1, 1]) {
          const leg = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.72, 0.04), OM.woodD)
          leg.position.set(sx * 0.4, 0.36, sz * 0.25)
          gg.add(leg)
        }
    },
    tdesks,
    g,
  )
  stamp(k, 'skr-uw', typewriterTpl(OM), tdesks.map((p) => ({ ...p, y: y0 + 0.74 })), g)
  stamp(k, 'skr-bent', bentChairTpl(OM), tdesks.map((p) => ({ x: p.x, z: 1.55, y: y0, turn: 180 })), g)
  stamp(k, 'skr-rack', coatRackTpl(OM), [{ x: T.x1 - LIN - 0.3, z: 2.75, y: y0, turn: -90 }], g)
  stamp(k, 'skr-stack', stackTpl(OM, 0.3, 0.22, 7), [{ x: (T.x0 + T.x1) / 2, z: 0.6, y: y0 + 0.74, turn: 0 }], g)

  // ── тиражный зал: эстрада, колёса, скамьи, плакаты, провода ──
  const Hh = R.hall
  const hallWall = k.mat('#e4dcc8', { rough: 0.8 })
  room(k, { x0: Hh.x0, x1: Hh.x1, y0, y1, zb: Hh.zb, zf: ZF, wall: hallWall, floor: k.tex(planks('#8a7458', { dir: 'h', n: 10, worn: 0.6, key: 'skr-hall' }), [3, 3], { rough: 0.85 }), ceil: ceilM, dado: { h: 1.0, m: k.mat('#7a6a52', { rough: 0.6 }) }, base: oak }, g)
  for (const x of [10.4, 12.5]) inWin(x, Hh.zb + ON, 0)
  for (const z of [-1.8, 1.8]) inWin(Hh.x1 - ON, z, -90)
  // эстрада у носовой стены
  const stageX0 = 13.4
  const stageH = 0.42
  k.box(Hh.x1 - LIN - stageX0, stageH, TW * 2 - 0.26, k.mat('#6a5640', { rough: 0.8 }), (stageX0 + Hh.x1 - LIN) / 2, y0, 0, { parent: g })
  // кумачовая обтяжка края эстрады
  k.box(0.02, stageH - 0.03, TW * 2 - 0.3, M.red, stageX0 - 0.012, y0 + 0.01, 0, { parent: g, cast: false })
  // тиражные колёса на эстраде — поперёк зала, лицом к публике (к −X)
  const lottery = lotteryWheels(k, g, stageX0 + 1.05, y0 + stageH, -0.25, -90)
  // стол комиссии под кумачом
  const tab = k.group(stageX0 + 0.85, y0 + stageH, 2.2, { parent: g, ry: -90 })
  k.box(1.5, 0.76, 0.7, M.red, 0, 0, 0, { parent: tab })
  k.cyl(0.05, 0.06, 0.24, k.mat('#cfe0e0', { rough: 0.05, transparent: true, opacity: 0.55 }), 0.4, 0.76, 0, { parent: tab, seg: 10, cast: false })
  k.box(0.08, 0.32, 0.06, M.brass, -0.4, 0.76, 0, { parent: tab })
  // пианино X. Иванова — на эстраде у правого борта, клавиатурой к залу
  piano(k, Hh.x0 + LIN + 0.34, y0, 2.35, g, 90)
  // табурет у пианино
  k.cyl(0.18, 0.16, 0.46, k.mat('#2a1c14', { rough: 0.4 }), Hh.x0 + LIN + 1.05, y0, 2.35, { parent: g, seg: 12 })
  // скамьи для посетителей — рядами лицом к эстраде
  const benchSpots = []
  for (let row = 0; row < 3; row++) for (const z of [-1.6, 1.2]) benchSpots.push({ x: stageX0 - 0.95 - row * 0.95, z, y: y0, turn: 90 })
  stamp(k, 'skr-hbench', benchTpl(OM, 2.2), benchSpots, g)
  // плакаты и лозунги
  const posterAt = (x: number, z: number, ry: number, n: number) => {
    const pg = k.group(x, DECK + 1.05, z, { parent: g, ry })
    k.plane(0.57, 0.8, k.mat('#ffffff', { map: posterTex(n), rough: 0.85 }), 0, 0.4, 0.004, { parent: pg })
  }
  posterAt(11.45, Hh.zb + ON, 0, 0)
  posterAt(13.6, Hh.zb + ON, 0, 1)
  posterAt(Hh.x0 + ON, -1.7, 90, 2)
  posterAt(Hh.x0 + ON, 1.5, 90, 0)
  k.plane(5.0, 0.36, k.mat('#ffffff', { map: bannerTex('hall', 'ТИРАЖ ВЫИГРЫШНОГО ЗАЙМА', 1024, 84), rough: 0.9 }), 12.4, DECK + 2.07, Hh.zb + ON + 0.004, { parent: g })
  k.plane(3.6, 0.34, k.mat('#ffffff', { map: bannerTex('hall2', 'ОБЛИГАЦИЯ — В КАЖДЫЙ КАРМАН', 1024, 98), rough: 0.9 }), Hh.x1 - ON - 0.004, DECK + 2.07, 0, { parent: g, ry: -90 })
  // провода по потолку к колёсам: «сращивали электропровода с тиражными колесами»
  const wireM = k.mat('#1c1a18', { rough: 0.6 })
  taper(k, [[Hh.x0 + 0.3, y1 - 0.05, -2.9], [11.6, y1 - 0.18, -1.6], [stageX0 + 0.6, y1 - 0.1, -0.6], [stageX0 + 1.05, y0 + stageH + 1.25, -0.25]], 0.012, wireM, { parent: g, seg: 30, sides: 4, cast: false })
  taper(k, [[stageX0 + 1.05, y0 + stageH + 0.5, 1.15], [stageX0 + 0.85, y0 + stageH + 0.05, 1.3], [stageX0 + 1.05, y0 + stageH + 0.25, 1.0]], 0.012, wireM, { parent: g, seg: 16, sides: 4, cast: false })
  // лампочки под потолком
  for (const x of [10.8, 12.8, 14.6]) {
    rod(k, [x, y1, 0], [x, y1 - 0.45, 0], 0.006, wireM, g, 4)
    k.ball(0.06, M.lit, x, y1 - 0.5, 0, { parent: g, seg: 8, cast: false })
  }

  // ── письменные столы личного стола на корме (под свесом верхней палубы) ──
  const sternDesks = [-2.0, 0.0, 2.0].map((z) => ({ x: -20.25, z, y: DECK, turn: 90 }))
  stamp(k, 'skr-desk', deskTpl(OM, 1.3, 0.7), sternDesks, g)
  stamp(k, 'skr-bent', bentChairTpl(OM), sternDesks.map((p) => ({ x: -19.55, z: p.z, y: DECK, turn: -90 })), g)
  stamp(k, 'skr-stack', stackTpl(OM, 0.3, 0.22, 6), [
    { x: -20.4, z: -1.8, y: DECK + 0.77 },
    { x: -20.2, z: 2.2, y: DECK + 0.77 },
  ], g)
  enamel(k, 'ЛИЧНЫЙ СТОЛ', 0.8, 0.2, -19.1 - 0.004, DECK + 2.45, 0, g, -90)

  k.bake(g)

  // лампы (горят вечером и ночью): зал, коридор с каютами, каюта завхоза
  const evening = ['evening', 'sunset', 'dusk', 'night', 'late']
  const lamps = [k.lamp(12.4, CEIL - 0.6, 0.4, '#ffd9a0', 7, 9, evening, root), k.lamp(-10.2, CEIL - 0.5, 1.6, '#ffd9a0', 6, 7, evening, root), k.lamp(5.0, CEIL - 0.5, 1.6, '#ffe2b0', 5, 6, evening, root)]
  return { lottery, chairs, chairSpots, lamps }
}

/** Койка вдоль стены: деревянный ящик, матрац, подушка. */
function bunk(k: Kit, x: number, z: number, parent: THREE.Object3D, blanket: THREE.Material, wood: THREE.Material, len = 1.9, ry = 0): void {
  const g = k.group(x, SK.DECK + 0.02, z, { parent, ry })
  k.box(len, 0.42, 0.72, wood, 0, 0, 0, { parent: g })
  soft(k, len - 0.08, 0.14, 0.66, 0.05, blanket, 0, 0.42, 0, g)
  soft(k, 0.42, 0.12, 0.5, 0.05, k.mat('#f2ece0', { rough: 0.9 }), -len / 2 + 0.3, 0.55, 0, g)
}

/** Умывальник: шкафчик, фаянсовая раковина, зеркальце. */
function washstand(k: Kit, x: number, z: number, parent: THREE.Object3D, wood: THREE.Material, M: ShipMats, ry = 0): void {
  const g = k.group(x, SK.DECK + 0.02, z, { parent, ry })
  k.box(0.5, 0.78, 0.42, wood, 0, 0, 0, { parent: g })
  k.cyl(0.17, 0.12, 0.1, k.mat('#f2efe8', { rough: 0.25 }), 0, 0.78, 0.02, { parent: g, seg: 14 })
  k.cyl(0.015, 0.015, 0.16, M.brass, 0, 0.82, -0.16, { parent: g, seg: 6, cast: false })
  k.box(0.38, 0.46, 0.02, k.mat('#c8d4d8', { rough: 0.08, metal: 0.4 }), 0, 1.1, -0.2, { parent: g, cast: false })
}

/** Пианино: корпус, клавиатура, подсвечники. Лицом к +Z (после поворота ry). */
function piano(k: Kit, x: number, y: number, z: number, parent: THREE.Object3D, ry = 0): THREE.Group {
  const g = k.group(x, y, z, { parent, ry })
  const lac = k.mat('#1a1412', { rough: 0.25 })
  k.box(1.45, 1.28, 0.58, lac, 0, 0, -0.06, { parent: g })
  k.box(1.38, 0.08, 0.34, lac, 0, 0.66, 0.36, { parent: g })
  k.box(1.32, 0.03, 0.2, k.mat('#f2ecdc', { rough: 0.35 }), 0, 0.74, 0.32, { parent: g, cast: false })
  for (let i = 0; i < 18; i++) k.box(0.022, 0.025, 0.11, lac, -0.6 + i * 0.071, 0.77, 0.28, { parent: g, cast: false })
  for (const s of [-1, 1]) {
    k.box(0.06, 0.66, 0.3, lac, s * 0.66, 0, 0.36, { parent: g })
    k.cyl(0.02, 0.03, 0.18, k.mat('#c9a24a', { rough: 0.3, metal: 0.8 }), s * 0.5, 1.0, 0.25, { parent: g, seg: 6, cast: false })
  }
  k.bake(g)
  return g
}

// ───────────── камера: разрез, дымка, тени ─────────────

export interface RigOpt {
  /** Пароходы, которые открываются в разрезе. */
  ships?: Skryabin[]
  /** Ближе какого расстояния (м) до правого борта камера открывает каюты. */
  cutDist?: number
  /** Ослаблять дымку на дальних планах: базовая плотность берётся из времени суток. */
  presets?: Record<string, { fog: { density: number } }>
  refDist?: number
  /** Тени — вслед за кадром: солнце сдвигается за точкой, куда смотрит камера (по плоскости y). */
  shadowY?: number
  /** Границы, в которых может гулять центр теней. */
  shadowBox?: [number, number, number, number]
}

/**
 * Служебная невидимая сетка: раз в кадр (до прохода теней) читает камеру и
 *  · открывает каюты правого борта, в которые смотрит камера (стены, окна и поручни перед ними прячутся);
 *  · ослабляет дымку на дальних планах (как parts/town.ts → cameraRig);
 *  · ведёт карту теней за точкой, куда смотрит камера.
 */
export function shipRig(k: Kit, o: RigOpt): void {
  let base = 0
  if (o.presets) k.timed.push((t) => (base = o.presets![t]?.fog.density ?? 0))
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, 0, 0, 0, 0, 0, 0], 3))
  const probe = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false, depthTest: false }))
  probe.frustumCulled = false
  probe.renderOrder = -1e6
  const fwd = new THREE.Vector3()
  const cam = new THREE.Vector3()
  const dir = new THREE.Vector3()
  const inv = new THREE.Matrix4()
  const target = new THREE.Vector3()
  const lastWritten = new THREE.Vector3(NaN, NaN, NaN)
  const lastD = new THREE.Vector3()
  let sun: THREE.DirectionalLight | null = null
  let installed: THREE.Scene | null = null
  const cutDist = o.cutDist ?? 20

  const cut = (camera: THREE.Camera) => {
    camera.getWorldPosition(cam)
    camera.getWorldDirection(fwd)
    for (const S of o.ships ?? []) {
      S.root.updateMatrixWorld()
      inv.copy(S.root.matrixWorld).invert()
      const c = cam.clone().applyMatrix4(inv)
      const d = fwd.clone().transformDirection(inv)
      const near = c.z > SK.TW + 0.3 && c.z - SK.TW < cutDist && d.z < -0.15
      let hitX = 0
      let half = 0
      if (near) {
        // куда луч взгляда приходит в середине кают (z ≈ 1,6) и сколько видно вширь
        const t = (1.6 - c.z) / d.z
        hitX = c.x + d.x * t
        const hitY = c.y + d.y * t
        half = Math.max(1.2, (c.z - 1.6) * 0.36)
        if (hitY < SK.DECK - 1.5 || hitY > SK.UP + 1.2) half = -1
      }
      const opened = new Set<RoomId>()
      for (const [id, objs] of S.fronts) {
        const r = ROOMS[id]
        const open = near && half > 0 && hitX + half > r.x0 && hitX - half < r.x1
        if (open) opened.add(id)
        for (const ob of objs) ob.visible = !open
      }
      for (const sh of S.shared) sh.obj.visible = !sh.rooms.some((id) => opened.has(id))
    }
  }

  const follow = (scene: THREE.Scene, camera: THREE.Camera) => {
    if (o.shadowY === undefined) return
    if (!sun)
      scene.traverse((ob) => {
        if (!sun && ob instanceof THREE.DirectionalLight && ob.castShadow) sun = ob
      })
    const s = sun as THREE.DirectionalLight | null
    if (!s) return
    camera.getWorldPosition(cam)
    camera.getWorldDirection(dir)
    const t = Math.abs(dir.y) > 0.02 ? (o.shadowY - cam.y) / dir.y : -1
    if (t > 0 && t < 400) target.copy(cam).addScaledVector(dir, t)
    else target.copy(cam).addScaledVector(dir, 30)
    const bx = o.shadowBox
    if (bx) {
      target.x = Math.min(bx[1], Math.max(bx[0], target.x))
      target.z = Math.min(bx[3], Math.max(bx[2], target.z))
    }
    // направление лучей — из пресета (applyPreset ставит солнце от центра сцены); его сдвиг сохраняем
    if (!s.position.equals(lastWritten)) lastD.copy(s.position).sub(s.target.position)
    s.target.position.set(target.x, o.shadowY, target.z)
    s.position.copy(s.target.position).add(lastD)
    lastWritten.copy(s.position)
    s.target.updateMatrixWorld()
    s.updateMatrixWorld()
  }

  probe.onBeforeRender = (_r, scene, camera) => {
    const fog = scene.fog
    if (fog instanceof THREE.FogExp2 && base && o.refDist) {
      camera.getWorldPosition(cam)
      camera.getWorldDirection(dir)
      const t = Math.abs(dir.y) > 0.02 ? Math.max(5, Math.min(300, ((o.shadowY ?? 1) - cam.y) / dir.y)) : 60
      fog.density = base * Math.min(1, o.refDist / Math.max(1, t))
    }
    if (installed !== scene) {
      installed = scene
      const sc = scene
      const prev = sc.onBeforeRender
      sc.onBeforeRender = function (...args: Parameters<THREE.Scene['onBeforeRender']>) {
        if (k.root.parent !== sc) {
          sc.onBeforeRender = prev
          return prev.apply(this, args)
        }
        const camera2 = args[2]
        if ((camera2 as THREE.PerspectiveCamera).isPerspectiveCamera) {
          cut(camera2)
          follow(sc, camera2)
        }
        return prev.apply(this, args)
      }
      if ((camera as THREE.PerspectiveCamera).isPerspectiveCamera) {
        cut(camera)
        follow(scene, camera)
      }
    }
  }
  k.root.add(probe)
}

// ───────────── дым, пар, пена ─────────────

/** Дым из трубы: клубы поднимаются и относятся ветром к корме. power 0…1. */
export function puffSmoke(S: Skryabin, t: number, power: number, wind: V3 = [-1, 0.4, 0.2]): void {
  const F = SK.FUNNEL
  S.smoke.forEach((s, i) => {
    const q = (t * 0.16 + i / S.smoke.length) % 1
    s.position.set(F.x + wind[0] * q * 9, F.top + 0.4 + q * 5 + wind[1] * q * 3, wind[2] * q * 4 + Math.sin(i * 2.3 + t * 0.5) * 0.4)
    s.scale.setScalar(1.2 + q * 4.2)
    s.material.opacity = power * 0.55 * Math.sin(Math.PI * Math.min(1, q * 1.15))
  })
}

/** Пар гудка: p 0…1 — ход эффекта (бьёт струёй вверх и тает). */
export function puffSteam(S: Skryabin, p: number): void {
  const F = SK.FUNNEL
  // гудок ревёт всё время эффекта: клубы бьют из свистка вверх один за другим, под конец тают
  const fade = p < 0.8 ? 1 : (1 - p) / 0.2
  S.steam.forEach((s, i) => {
    const q = (p * 4.5 + i / S.steam.length) % 1
    s.position.set(F.x + F.r + 0.15 - q * 0.9, F.top - 2.6 + q * 4.2, Math.sin(i * 2.1) * 0.25)
    s.scale.setScalar(0.6 + q * 3.0)
    s.material.opacity = p > 0.02 && p < 1 ? 0.8 * (1 - q) * Math.min(1, q * 5) * fade : 0
  })
}

/**
 * Пена из-под колёс и кормы. power 0…1; back — даёт задний ход (пена вперёд). «Черно-зеленая пена вырвалась
 * из-под кормы».
 */
export function churn(S: Skryabin, t: number, power: number, back = false): void {
  S.foam.forEach((s, i) => {
    const side = i % 2 ? 1 : -1
    const q = (t * 0.5 + i * 0.137) % 1
    const fromStern = i >= 8
    const x = fromStern ? SK.X0 - 0.5 - q * 9 : (back ? 1 : -1) * (2.6 + q * 8)
    const z = fromStern ? (i - 11) * 0.8 + side * q * 2 : side * (SK.PZ - 0.4 + q * 1.6)
    s.position.set(x, 0.2 + Math.sin(q * Math.PI) * 0.3, z)
    s.scale.set(1.6 + q * 3.2, 0.8 + q * 0.8, 1)
    s.material.opacity = power * 0.6 * (1 - q)
  })
  for (const p of S.paddles) p.rotation.z -= (back ? -1 : 1) * power * 0.05
}
