// Комната Щукиных: Варсонофьевский переулок, кв. 17 (глава XXII «Людоедка Эллочка»; квартира — и в гл. XXIII, XXV
// по рассказам) — в объёме. Одна комната в разрезе, как кукольный домик: передней стены нет, зритель смотрит из +Z.
// «Остап прошел в комнату, которая могла быть обставлена только существом с воображением дятла. На стенах висели
// кинооткрыточки, куколки и тамбовские гобелены. На этом пестром фоне, от которого рябило в глазах, трудно было
// заметить маленькую хозяйку комнаты.»
//
// Обстановка (слева направо):
//   левая стена — дверь на лестничную площадку («Остап постучал в дверь»; за ней — тёмная площадка), отрывной
//     календарь («До пятнадцатого осталось десять дней и четыре рубля»), вешалка с «шиншилловым палантином (русский
//     заяц…)» и «голубиной шляпой из аргентинского фетра», гардероб с зеркальной дверцей («гардероб я не возьму,
//     он тебе нужнее»), на его боку — «модный дамский жакет», перешитый из пиджака мужа; над гардеробом — открытки;
//   в комнате — портновский манекен с «вечерним туалетом», отделанным «собачьей шкурой, изображавшей выхухоль»;
//   задняя стена — постель мужа, над ней «фотографии Эллочки Щукиной… (одна — анфас, другая — в профиль)»,
//     туалетный столик (коробка акварели — «Эллочка сама красила мексиканского тушкана зеленой акварелью»), окно
//     (тюль, бархатные шторы, герань; за окном — дом напротив), письменный стол инженера («брал на дом вечернюю
//     работу») с зелёной лампой и старой чертёжной доской («давно лелеявший мечту о покупке новой чертежной доски»);
//   правая стена — тахта под большим тамбовским гобеленом; в тёмном углу у среза — примус на табурете, сковорода,
//     помойное ведро, веник («разводил примус, выносил мусор и даже жарил котлеты»); «Неожиданно осветился темный
//     угол комнаты»;
//   посередине — круглый стол под плюшевой скатертью, французский журнал мод, абажур; «два мягких стула» Гамбса.
//
// Время: day — день (словарь Эллочки); morning — «В десять часов утра» и «Утро другого дня» (солнце в окне —
//   «Видите, как мех играет на солнце!», «Солнце каталось в ситечке, как яйцо»); evening — вечер, «Мужа дома не
//   было»; night — «Оживленная беседа затянулась далеко за полночь» (горит абажур); winter — «морозное дыхание
//   января», вечер четыре года назад (абажур, мороз на стёклах, за окном снег); frost — январское утро.
// Флаги (куклы стоят там, куда их ставит флаг; в той же комнате — идут, в дверь — входят и уходят):
//   ella   = '' (у стола) | mirror | try (у зеркала гардероба) | journal (над журналом) | admire (у манекена) |
//            chairs (у новых стульев) | sit (на стуле А) | sitfima (на стуле А у тахты) | ostap (перед Остапом,
//            на солнце) | moan (тихо стонет) | door (у двери) | словарь: hamite hoho znam mrach mrak zhut parn zhit
//            rebenka kras tolst izv taxo spina podum ulya ogo | 0 — нет;
//   look   = kosa (чёрная коса, крепдешиновая кофточка — четыре года назад) | red (рыжая, в кофточке) | '' — халатик;
//   ernest = stand (рядом с Эллочкой) | desk | sad (за письменным столом) | primus | trash (с ведром) |
//            money (ссуда) | enter (вошёл с портфелем-сундуком) | in | angry | plead (ссора) | out (за ломовиком) |
//            back (вернулся с дворником) | bundle (узел, сапоги в газете) | gone (ушёл);
//   dvornik = in | chair (уносит стул Б);  fima = enter (зимой, с журналом) | sitw (зимой на тахте) | sit | talk;
//   ostap  = in | blind (зажмурился, шаг назад) | talk | flatter | sito (с ситечком) | chair (со стулом) | bow;
//   chairs = 2 | 1 (стулья Гамбса; без флага — их ещё нет);  chairA = fima (стул А повернут к тахте);
//   desk = gone (письменный стол унесён);  era = past (четыре года назад: нет покупок, нет стульев);
//   dress, palantin, hat, jacket = 1 | 0 — покупки (без флага: есть, кроме era=past);
//   journal = table | 0 (журнал на столе);  page = four | florida (страница журнала; без флага — дочь Вандербильда);
//   kosa = cut (отрезанная коса на столике);  cal = 6 (календарь: суббота; без флага — пятница, 5-е);
//   lamp = 1 (лампа на письменном столе);  primus = 1 (горит);  cutlets = 1 (котлеты на сковороде);
//   sito = hand | table (ситечко: в руке у Остапа / на столе);  zai = 1 (зайчики по потолку);  corner = lit;
//   door = open.
// Виды говорящих (ellochka, ernest, ostap, fima) следуют за куклой: кадр пересчитывается по флагам.
// (Разработка: ?hotdbg — красные бусины на местах меток; ?poselab — Эллочка во всех позах словаря.)

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Arm, type Doll, type DollLook, type Pose } from '../../../src/stage3d/doll'
import type { Flags, Kit, V3 } from '../../../src/stage3d/kit'
import { canvasTex, chintz, ensureDrawn, planks, plaster, softDisc, speckle, stains } from '../../../src/stage3d/textures'
import { DVORNIK_V, ELLOCHKA, ELLOCHKA_KOSA, ELLOCHKA_RED, ERNEST, FIMA, FIMA_WINTER, OSTAP_DANDY } from './cast/ch22'
import { hole, room as cutRoom, tm, wallX, wallZ } from './parts/cutaway'
import { chairMats, gambsChair, type GambsParts } from './parts/gambs'
import { newsTex } from './parts/luggage'
import { bentChairTpl, officeMats, stamp } from './parts/office'
import { drape, glintSprite, rect, rod, soft, taper, type P2 } from './parts/shapes'

const D2R = Math.PI / 180
const SERIF = "'Old Standard TT', Georgia, serif"
const SANS = "'Oswald Variable', 'Oswald', 'Arial Narrow', sans-serif"

// ───────────── размеры ─────────────

/** Высота комнаты, толщина стен; внутренние грани стен; задняя стена; срез. */
const H = 3.5
const T = 0.36
const X0 = -3.2
const X1 = 3.2
const ZB = -4.2
const ZF = 1.2
/** Наружные грани стен. */
const XL = X0 - T
const XR = X1 + T
const ZK = ZB - T
/** Лицевые поверхности обшивки (обои): к ним вешаются картинки. */
const WL = X0 + 0.026
const WR = X1 - 0.026
const WB = ZB + 0.026
/** Дверь на площадку (в левой стене), окно (в задней). */
const DOOR = { z0: -0.55, z1: 0.4, h: 2.25 }
const WIN = { x0: 0.15, x1: 1.75, y0: 0.85, y1: 2.75 }
/** Площадка за дверью. */
const LAND = { x0: XL - 2.0, z0: -1.7 }

const BED = { x0: -3.12, x1: -1.12, z0: WB + 0.01, z1: WB + 0.97 }
const PHOTOS = [
  { x: -2.46, y: 1.8, profile: false },
  { x: -1.8, y: 1.8, profile: true },
]
const DRESSER = { x: -0.55, w: 0.8, d: 0.42, h: 0.74 }
const DESK = { x: 2.48, w: 1.28, d: 0.72, h: 0.77 }
const DESK_Z = WB + DESK.d / 2 + 0.01
const DCHAIR = { x: 2.45, z: -3.06 }
const OTT = { z0: -2.62, z1: -0.86, d: 0.78, h: 0.42 }
const STOOL = { x: 2.78, z: 0.3 }
const PAIL = { x: 2.86, z: 0.92 }
const WARD = { z0: -3.0, z1: -1.72, d: 0.62, h: 2.25 }
const HOOKS = { z: -1.3, y: 1.78 }
const CAL = { z: -0.86, y: 1.48 }
const DUMMY = { x: -1.92, z: -0.92 }
const TABLE = { x: 0.35, z: -1.62, r: 0.55, h: 0.74 }
/** Стулья Гамбса: А — Эллочкин (его выменяет Остап), Б — уедет с инженером. */
const CH_A = { x: -0.42, z: -0.92, turn: 28 }
const CH_A_FIMA = { x: 1.42, z: -1.42, turn: 95 }
const CH_B = { x: 1.12, z: -0.82, turn: -30 }
const SEAT = 0.47
/** Где лежит журнал на столе. */
const MAG = { x: 0.18, z: -1.38 }

// ───────────── фактуры ─────────────

type Draw = (ctx: CanvasRenderingContext2D, w: number, h: number) => void

/** Перерисовать холст фактуры (календарь, страница журнала). */
function redraw(tex: THREE.CanvasTexture, draw: Draw): void {
  ensureDrawn(tex)
  const c = tex.image as HTMLCanvasElement
  const ctx = c.getContext('2d')!
  ctx.setTransform(1, 0, 0, 1, 0, 0)
  ctx.clearRect(0, 0, c.width, c.height)
  draw(ctx, c.width, c.height)
  tex.needsUpdate = true
}

/** Пёстрые обои: полоса с горошком и гирлянды роз — «пестрый фон, от которого рябило в глазах». */
function wallTex(): THREE.CanvasTexture {
  return canvasTex('ell-wall', 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#ddc8a0'
    ctx.fillRect(0, 0, w, h)
    for (let x = 0; x < w; x += 128) {
      ctx.fillStyle = '#ccb083'
      ctx.fillRect(x + 50, 0, 28, h)
      ctx.fillStyle = 'rgba(110,70,40,0.32)'
      ctx.fillRect(x + 48, 0, 2, h)
      ctx.fillRect(x + 78, 0, 2, h)
      ctx.fillStyle = 'rgba(150,60,40,0.55)'
      for (let y = 8; y < h; y += 16) ctx.fillRect(x + 62, y, 4, 4)
    }
    const rose = (cx: number, cy: number, r: number) => {
      ctx.fillStyle = '#5e7a44'
      for (const a of [0.6, 2.4, 4.2]) {
        ctx.beginPath()
        ctx.ellipse(cx + Math.cos(a) * r * 1.3, cy + Math.sin(a) * r * 1.1, r * 0.9, r * 0.4, a, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.fillStyle = '#b4463a'
      ctx.beginPath()
      ctx.arc(cx, cy, r, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = '#d26c5a'
      ctx.beginPath()
      ctx.arc(cx - r * 0.25, cy - r * 0.2, r * 0.55, 0, Math.PI * 2)
      ctx.fill()
      ctx.strokeStyle = 'rgba(90,20,14,0.6)'
      ctx.lineWidth = 1.5
      ctx.beginPath()
      ctx.arc(cx, cy, r * 0.5, 0.3, 4.2)
      ctx.stroke()
    }
    for (let row = 0; row < 4; row++)
      for (let col = 0; col < 4; col++) {
        const cx = col * 128 + 14 + (row % 2) * 64
        const cy = row * 128 + 40
        rose(cx, cy, 15)
        rose(cx + 22, cy + 30, 8)
        ctx.fillStyle = '#7a8a5a'
        ctx.beginPath()
        ctx.arc(cx - 16, cy + 26, 4, 0, Math.PI * 2)
        ctx.fill()
      }
    stains(ctx, w, h, rnd, 12, 0.14, 0.4)
    speckle(ctx, w, h, rnd, 3000, 0.07)
  })
}

/** Ткацкая основа гобелена: частые нити поверх рисунка. */
function weave(ctx: CanvasRenderingContext2D, w: number, h: number, rnd: () => number): void {
  for (let x = 0; x < w; x += 2) {
    ctx.fillStyle = `rgba(0,0,0,${0.05 + rnd() * 0.06})`
    ctx.fillRect(x, 0, 1, h)
  }
  for (let y = 0; y < h; y += 3) {
    ctx.fillStyle = `rgba(255,240,210,${0.03 + rnd() * 0.04})`
    ctx.fillRect(0, y, w, 1)
  }
}

/** Кайма гобелена: тёмно-красная полоса с жёлтым зигзагом. */
function border(ctx: CanvasRenderingContext2D, w: number, h: number, b: number): void {
  ctx.fillStyle = '#7a2a22'
  ctx.fillRect(0, 0, w, b)
  ctx.fillRect(0, h - b, w, b)
  ctx.fillRect(0, 0, b, h)
  ctx.fillRect(w - b, 0, b, h)
  ctx.strokeStyle = '#d8a84a'
  ctx.lineWidth = 2
  const zig = (x0: number, y0: number, x1: number, y1: number) => {
    const n = Math.max(4, Math.round(Math.hypot(x1 - x0, y1 - y0) / 14))
    ctx.beginPath()
    for (let i = 0; i <= n; i++) {
      const t = i / n
      const off = (i % 2 ? 1 : -1) * b * 0.22
      const nx = -(y1 - y0)
      const ny = x1 - x0
      const l = Math.hypot(nx, ny) || 1
      ctx.lineTo(x0 + (x1 - x0) * t + (nx / l) * off, y0 + (y1 - y0) * t + (ny / l) * off)
    }
    ctx.stroke()
  }
  zig(b, b / 2, w - b, b / 2)
  zig(b, h - b / 2, w - b, h - b / 2)
  zig(b / 2, b, b / 2, h - b)
  zig(w - b / 2, b, w - b / 2, h - b)
}

/** Большой тамбовский гобелен: замок на озере, лебеди, олень, закат. */
function gobelenTex(): THREE.CanvasTexture {
  return canvasTex('ell-gobelen', 512, 340, (ctx, w, h, rnd) => {
    const sky = ctx.createLinearGradient(0, 0, 0, h * 0.6)
    sky.addColorStop(0, '#4f6ea8')
    sky.addColorStop(0.7, '#e2a878')
    sky.addColorStop(1, '#f0c890')
    ctx.fillStyle = sky
    ctx.fillRect(0, 0, w, h)
    // горы
    ctx.fillStyle = '#6a5a8a'
    ctx.beginPath()
    ctx.moveTo(0, h * 0.5)
    for (let x = 0; x <= w; x += 32) ctx.lineTo(x, h * (0.38 + 0.1 * Math.sin(x * 0.03) + rnd() * 0.04))
    ctx.lineTo(w, h * 0.6)
    ctx.lineTo(0, h * 0.6)
    ctx.fill()
    // озеро
    const lake = ctx.createLinearGradient(0, h * 0.56, 0, h)
    lake.addColorStop(0, '#5a8ab8')
    lake.addColorStop(1, '#2a4a7a')
    ctx.fillStyle = lake
    ctx.fillRect(0, h * 0.56, w, h * 0.44)
    // замок слева: башни с красными шатрами
    const tower = (x: number, y: number, tw: number, th: number) => {
      ctx.fillStyle = '#c8bca8'
      ctx.fillRect(x, y, tw, th)
      ctx.fillStyle = '#b02a1e'
      ctx.beginPath()
      ctx.moveTo(x - 4, y)
      ctx.lineTo(x + tw / 2, y - tw * 1.4)
      ctx.lineTo(x + tw + 4, y)
      ctx.fill()
      ctx.fillStyle = '#3a3040'
      for (let i = 0; i < 3; i++) ctx.fillRect(x + tw * 0.35, y + 8 + i * 16, tw * 0.3, 8)
    }
    ctx.fillStyle = '#b8ac98'
    ctx.fillRect(40, h * 0.42, 130, h * 0.16)
    tower(36, h * 0.3, 30, h * 0.28)
    tower(96, h * 0.22, 36, h * 0.36)
    tower(150, h * 0.34, 26, h * 0.24)
    // отражение
    ctx.fillStyle = 'rgba(200,190,170,0.28)'
    ctx.fillRect(40, h * 0.6, 130, h * 0.14)
    // деревья справа
    for (let i = 0; i < 6; i++) {
      const x = w * 0.68 + i * 26
      ctx.fillStyle = '#2e5a2e'
      ctx.beginPath()
      ctx.ellipse(x, h * 0.44 - (i % 2) * 14, 22, 40, 0, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = '#4a3020'
      ctx.fillRect(x - 3, h * 0.5, 6, h * 0.08)
    }
    // олень на берегу
    ctx.fillStyle = '#8a5a30'
    ctx.beginPath()
    ctx.ellipse(w * 0.8, h * 0.6, 26, 12, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillRect(w * 0.8 - 20, h * 0.6, 4, 26)
    ctx.fillRect(w * 0.8 + 16, h * 0.6, 4, 26)
    ctx.fillRect(w * 0.8 + 18, h * 0.5, 7, 22)
    ctx.beginPath()
    ctx.ellipse(w * 0.8 + 24, h * 0.49, 9, 6, 0.3, 0, Math.PI * 2)
    ctx.fill()
    ctx.strokeStyle = '#5a3a1e'
    ctx.lineWidth = 3
    ctx.beginPath()
    ctx.moveTo(w * 0.8 + 22, h * 0.46)
    ctx.lineTo(w * 0.8 + 14, h * 0.36)
    ctx.lineTo(w * 0.8 + 8, h * 0.38)
    ctx.moveTo(w * 0.8 + 14, h * 0.36)
    ctx.lineTo(w * 0.8 + 18, h * 0.3)
    ctx.stroke()
    // лебеди
    const swan = (x: number, y: number, s: number) => {
      ctx.fillStyle = '#f6f2ea'
      ctx.beginPath()
      ctx.ellipse(x, y, 22 * s, 10 * s, 0, 0, Math.PI * 2)
      ctx.fill()
      ctx.lineWidth = 5 * s
      ctx.strokeStyle = '#f6f2ea'
      ctx.beginPath()
      ctx.moveTo(x + 14 * s, y - 4 * s)
      ctx.quadraticCurveTo(x + 26 * s, y - 30 * s, x + 14 * s, y - 32 * s)
      ctx.stroke()
      ctx.fillStyle = '#d0601e'
      ctx.fillRect(x + 6 * s, y - 34 * s, 8 * s, 4 * s)
    }
    swan(w * 0.42, h * 0.74, 1)
    swan(w * 0.56, h * 0.82, 0.8)
    // солнце
    ctx.fillStyle = '#f8e0a0'
    ctx.beginPath()
    ctx.arc(w * 0.55, h * 0.42, 18, 0, Math.PI * 2)
    ctx.fill()
    border(ctx, w, h, 18)
    weave(ctx, w, h, rnd)
  })
}

/** Малый гобелен над изголовьем: беседка и лебедь под луной. */
function gobelen2Tex(): THREE.CanvasTexture {
  return canvasTex('ell-gobelen2', 256, 220, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#1e2e5a'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#f2e6b0'
    ctx.beginPath()
    ctx.arc(w * 0.72, h * 0.28, 16, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#2a4a7a'
    ctx.fillRect(0, h * 0.62, w, h * 0.38)
    ctx.fillStyle = 'rgba(242,230,176,0.5)'
    ctx.fillRect(w * 0.7 - 4, h * 0.64, 10, h * 0.3)
    // беседка с колоннами
    ctx.fillStyle = '#e8e0cc'
    for (let i = 0; i < 4; i++) ctx.fillRect(40 + i * 18, h * 0.36, 6, h * 0.26)
    ctx.beginPath()
    ctx.moveTo(32, h * 0.37)
    ctx.quadraticCurveTo(70, h * 0.12, 108, h * 0.37)
    ctx.fill()
    // лебедь
    ctx.fillStyle = '#f6f2ea'
    ctx.beginPath()
    ctx.ellipse(w * 0.5, h * 0.78, 18, 8, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.strokeStyle = '#f6f2ea'
    ctx.lineWidth = 4
    ctx.beginPath()
    ctx.moveTo(w * 0.5 + 12, h * 0.76)
    ctx.quadraticCurveTo(w * 0.5 + 22, h * 0.58, w * 0.5 + 12, h * 0.56)
    ctx.stroke()
    // розы по углам
    for (const [x, y] of [
      [24, 24],
      [w - 24, h - 24],
    ]) {
      ctx.fillStyle = '#c23a2a'
      ctx.beginPath()
      ctx.arc(x, y, 9, 0, Math.PI * 2)
      ctx.fill()
    }
    border(ctx, w, h, 12)
    weave(ctx, w, h, rnd)
  })
}

/** Кинооткрыточки: портреты звёзд экрана, приколотые булавками вкривь и вкось (прозрачный фон). */
function cardsTex(key: string, n: number): THREE.CanvasTexture {
  return canvasTex(`ell-cards:${key}`, 512, 384, (ctx, w, h, rnd) => {
    ctx.clearRect(0, 0, w, h)
    for (let i = 0; i < n; i++) {
      const land = rnd() < 0.25
      const cw = land ? 104 : 72 + rnd() * 14
      const ch = land ? 72 : cw * 1.42
      const x = 8 + rnd() * (w - cw - 16)
      const y = 8 + rnd() * (h - ch - 16)
      ctx.save()
      ctx.translate(x + cw / 2, y + ch / 2)
      ctx.rotate((rnd() - 0.5) * 0.34)
      ctx.fillStyle = 'rgba(0,0,0,0.25)'
      ctx.fillRect(-cw / 2 + 3, -ch / 2 + 3, cw, ch)
      ctx.fillStyle = '#efe6d2'
      ctx.fillRect(-cw / 2, -ch / 2, cw, ch)
      const tone = ['#7a5a40', '#5a4a3e', '#8a6a4a', '#6a4e3a'][i % 4]
      const bg = ['#cdb898', '#d8c8a8', '#bfae92', '#e0cfb0'][(i * 3) % 4]
      ctx.fillStyle = bg
      ctx.fillRect(-cw / 2 + 5, -ch / 2 + 5, cw - 10, ch - 22)
      const pairs = land ? [-cw * 0.18, cw * 0.18] : [0]
      for (const dx of pairs) {
        ctx.fillStyle = tone
        ctx.beginPath()
        ctx.ellipse(dx, ch * 0.24 - 6, cw * (land ? 0.18 : 0.34), ch * 0.2, 0, Math.PI, 0)
        ctx.fill()
        ctx.fillStyle = '#e2ccaa'
        ctx.beginPath()
        ctx.ellipse(dx, -ch * 0.1, cw * (land ? 0.09 : 0.15), cw * (land ? 0.11 : 0.18), 0, 0, Math.PI * 2)
        ctx.fill()
        ctx.fillStyle = i % 3 === 0 ? '#2a1e16' : '#4a3424'
        ctx.beginPath()
        ctx.ellipse(dx, -ch * 0.16, cw * (land ? 0.1 : 0.17), cw * (land ? 0.07 : 0.11), 0, Math.PI, 0)
        ctx.fill()
        if (i % 4 === 1) {
          ctx.fillStyle = '#2a2420'
          ctx.fillRect(dx - cw * 0.2, -ch * 0.26, cw * 0.4, 5)
          ctx.fillRect(dx - cw * 0.12, -ch * 0.36, cw * 0.24, ch * 0.1)
        }
      }
      // подкрашенные губы и щёки на раскрашенных от руки открытках
      if (i % 3 === 2) {
        ctx.fillStyle = 'rgba(200,50,30,0.7)'
        ctx.fillRect(-3, -ch * 0.02, 6, 2)
      }
      ctx.strokeStyle = 'rgba(40,30,20,0.7)'
      ctx.lineWidth = 1.2
      ctx.beginPath()
      ctx.moveTo(-cw * 0.36, ch / 2 - 9)
      for (let j = 0; j < 7; j++) ctx.lineTo(-cw * 0.36 + j * cw * 0.1, ch / 2 - 9 + (j % 2 ? -3 : 2))
      ctx.stroke()
      ctx.restore()
      ctx.fillStyle = '#b8261a'
      ctx.beginPath()
      ctx.arc(x + cw / 2, y + 5, 3, 0, Math.PI * 2)
      ctx.fill()
    }
  })
}

/** Фотографии Эллочки над постелью мужа: анфас и профиль, сепия, «подбородок с маленьким, нарисованным тушью пятнышком». */
function photoTex(profile: boolean): THREE.CanvasTexture {
  return canvasTex(`ell-photo:${profile ? 'p' : 'a'}`, 160, 200, (ctx, w, h, rnd) => {
    const g = ctx.createRadialGradient(w / 2, h * 0.42, 12, w / 2, h / 2, w * 0.75)
    g.addColorStop(0, '#e6d3ae')
    g.addColorStop(1, '#7e6446')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    const hx = w / 2 + (profile ? 6 : 0)
    const hy = h * 0.42
    const r = w * 0.2
    // плечи, меховой воротник
    ctx.fillStyle = '#5a4634'
    ctx.beginPath()
    ctx.ellipse(w / 2, h * 0.98, w * 0.42, h * 0.26, 0, Math.PI, 0)
    ctx.fill()
    ctx.fillStyle = '#3a2e24'
    ctx.beginPath()
    ctx.ellipse(w / 2, h * 0.76, w * 0.3, h * 0.06, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#c4a882'
    ctx.fillRect(hx - r * 0.35, hy + r * 0.6, r * 0.7, r * 0.9)
    // голова — точёный шар
    const hg = ctx.createRadialGradient(hx - r * 0.3, hy - r * 0.35, 2, hx, hy, r * 1.1)
    hg.addColorStop(0, '#f0dcb8')
    hg.addColorStop(1, '#b0926a')
    ctx.fillStyle = hg
    ctx.beginPath()
    ctx.arc(hx, hy, r, 0, Math.PI * 2)
    ctx.fill()
    // стрижка «под мальчика»
    ctx.fillStyle = '#3a2618'
    ctx.beginPath()
    if (!profile) {
      ctx.arc(hx, hy - r * 0.08, r * 1.05, Math.PI * 1.02, Math.PI * 1.98)
      ctx.lineTo(hx + r * 1.05, hy + r * 0.25)
      ctx.lineTo(hx + r * 0.8, hy + r * 0.2)
      ctx.lineTo(hx + r * 0.75, hy - r * 0.3)
      ctx.lineTo(hx - r * 0.75, hy - r * 0.3)
      ctx.lineTo(hx - r * 0.8, hy + r * 0.2)
      ctx.lineTo(hx - r * 1.05, hy + r * 0.25)
    } else {
      ctx.arc(hx - r * 0.1, hy - r * 0.05, r * 1.06, Math.PI * 0.62, Math.PI * 1.9)
      ctx.lineTo(hx + r * 0.3, hy - r * 0.4)
      ctx.lineTo(hx - r * 0.3, hy + r * 0.1)
      ctx.lineTo(hx - r * 0.5, hy + r * 0.62)
    }
    ctx.fill()
    // мушка тушью
    ctx.fillStyle = '#100c08'
    ctx.beginPath()
    ctx.arc(hx + (profile ? r * 0.62 : r * 0.22), hy + r * 0.66, 2.2, 0, Math.PI * 2)
    ctx.fill()
    speckle(ctx, w, h, rnd, 900, 0.08)
    stains(ctx, w, h, rnd, 3, 0.12, 0.3)
  })
}

const CAL_DAY: Record<string, [string, string]> = { '5': ['5', 'ПЯТНИЦА'], '6': ['6', 'СУББОТА'] }

function calDraw(day: string): Draw {
  const [num, wd] = CAL_DAY[day] ?? CAL_DAY['5']
  return (ctx, w, h) => {
    ctx.fillStyle = '#efe9da'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#b8261a'
    ctx.fillRect(0, 0, w, 24)
    ctx.fillStyle = '#efe6d0'
    for (let i = 0; i < 5; i++) ctx.fillRect(14 + i * 22, 9, 10, 6)
    ctx.fillStyle = '#1c1915'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'alphabetic'
    ctx.font = `700 96px ${SANS}`
    ctx.fillText(num, w / 2, 118)
    ctx.font = `600 17px ${SANS}`
    ctx.fillText(wd, w / 2, 146)
    ctx.fillStyle = 'rgba(40,30,20,0.45)'
    for (let y = 156; y < h - 4; y += 5) ctx.fillRect(14, y, w - 28 - ((y * 7) % 23), 1.6)
  }
}

/** Страница французского журнала мод: дочь Вандербильда; она же в четырёх видах; замок во Флориде. */
function magDraw(page: string): Draw {
  return (ctx, w, h) => {
    ctx.fillStyle = '#f2ebdc'
    ctx.fillRect(0, 0, w, h)
    ctx.textAlign = 'center'
    ctx.textBaseline = 'alphabetic'
    ctx.fillStyle = '#b8261a'
    ctx.font = `italic 700 34px ${SERIF}`
    ctx.fillText('La Mode', w / 2, 38)
    ctx.fillStyle = '#1c1915'
    ctx.font = `600 10px ${SANS}`
    ctx.fillText('P A R I S', w / 2, 52)
    ctx.fillRect(16, 58, w - 32, 1.5)
    const photo = (x: number, y: number, pw: number, ph: number) => {
      const g = ctx.createLinearGradient(x, y, x, y + ph)
      g.addColorStop(0, '#d8c4a0')
      g.addColorStop(1, '#a88c66')
      ctx.fillStyle = g
      ctx.fillRect(x, y, pw, ph)
    }
    /** Дама: s — масштаб, cx — середина, top — макушка. */
    const lady = (cx: number, top: number, s: number, gown: string, wide = 1) => {
      ctx.fillStyle = gown
      ctx.beginPath()
      ctx.moveTo(cx - 9 * s, top + 22 * s)
      ctx.lineTo(cx + 9 * s, top + 22 * s)
      ctx.lineTo(cx + 16 * s * wide, top + 96 * s)
      ctx.lineTo(cx - 16 * s * wide, top + 96 * s)
      ctx.fill()
      ctx.fillStyle = '#e4cfae'
      ctx.beginPath()
      ctx.arc(cx, top + 8 * s, 7 * s, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = '#2a1e16'
      ctx.beginPath()
      ctx.arc(cx, top + 6 * s, 7.4 * s, Math.PI, 0)
      ctx.fill()
      ctx.fillStyle = '#e4cfae'
      ctx.fillRect(cx - 2 * s, top + 14 * s, 4 * s, 8 * s)
    }
    if (page === 'four') {
      const cells: [number, number][] = [
        [20, 70],
        [w / 2 + 6, 70],
        [20, 70 + (h - 90) / 2],
        [w / 2 + 6, 70 + (h - 90) / 2],
      ]
      const cw = w / 2 - 26
      const ch = (h - 96) / 2
      cells.forEach(([x, y], i) => {
        photo(x, y, cw, ch)
        const cx = x + cw / 2
        const top = y + 10
        const s = ch / 110
        if (i === 0) {
          // в чернобурых лисах
          lady(cx, top, s, '#3a3430')
          ctx.fillStyle = '#16120e'
          ctx.beginPath()
          ctx.ellipse(cx, top + 26 * s, 20 * s, 10 * s, 0, 0, Math.PI * 2)
          ctx.fill()
          ctx.fillStyle = '#d8d0c4'
          for (let j = 0; j < 9; j++) ctx.fillRect(cx - 18 * s + j * 4.4 * s, top + 22 * s + (j % 2) * 4 * s, 1.4, 1.4)
        } else if (i === 1) {
          // с брильянтовой звездой во лбу
          lady(cx, top, s, '#5a4a5a')
          ctx.fillStyle = '#ffffff'
          ctx.beginPath()
          for (let j = 0; j < 10; j++) {
            const a = (j / 10) * Math.PI * 2 - Math.PI / 2
            const rr = j % 2 ? 2.2 * s : 6 * s
            ctx.lineTo(cx + Math.cos(a) * rr, top + 3 * s + Math.sin(a) * rr)
          }
          ctx.fill()
        } else if (i === 2) {
          // в авиационном костюме: высокие сапожки, зелёная куртка, перчатки с раструбами
          ctx.fillStyle = '#3e6a3a'
          ctx.fillRect(cx - 10 * s, top + 22 * s, 20 * s, 34 * s)
          ctx.fillStyle = '#5a4a3a'
          ctx.fillRect(cx - 9 * s, top + 56 * s, 7 * s, 22 * s)
          ctx.fillRect(cx + 2 * s, top + 56 * s, 7 * s, 22 * s)
          ctx.fillStyle = '#1e1a16'
          ctx.fillRect(cx - 10 * s, top + 74 * s, 9 * s, 22 * s)
          ctx.fillRect(cx + 1 * s, top + 74 * s, 9 * s, 22 * s)
          ctx.fillStyle = '#e4cfae'
          ctx.beginPath()
          ctx.arc(cx, top + 8 * s, 7 * s, 0, Math.PI * 2)
          ctx.fill()
          ctx.fillStyle = '#4a3a2a'
          ctx.beginPath()
          ctx.arc(cx, top + 7 * s, 7.8 * s, Math.PI * 0.9, Math.PI * 2.1)
          ctx.fill()
          ctx.fillStyle = '#9ac0c8'
          ctx.fillRect(cx - 6 * s, top + 3 * s, 12 * s, 3 * s)
          ctx.fillStyle = '#2e5a3a'
          for (const dx of [-14, 14]) {
            ctx.beginPath()
            ctx.moveTo(cx + dx * s - 3 * s, top + 44 * s)
            ctx.lineTo(cx + dx * s + 3 * s, top + 44 * s)
            ctx.lineTo(cx + dx * s + 5 * s, top + 52 * s)
            ctx.lineTo(cx + dx * s - 5 * s, top + 52 * s)
            ctx.fill()
          }
        } else {
          // в бальном туалете: каскады драгоценностей и немножко шелку
          lady(cx, top, s, '#d8c8b8', 1.8)
          ctx.fillStyle = '#ffffff'
          for (let j = 0; j < 40; j++) {
            const t = j / 40
            ctx.beginPath()
            ctx.arc(cx + Math.sin(j * 2.3) * (6 + t * 22) * s, top + (24 + t * 66) * s, 1.3, 0, Math.PI * 2)
            ctx.fill()
          }
        }
        ctx.fillStyle = '#1c1915'
        ctx.font = `700 12px ${SERIF}`
        ctx.fillText(`${i + 1}`, x + 9, y + ch - 6)
      })
    } else if (page === 'florida') {
      photo(20, 70, w - 40, h - 130)
      // море, пальмы, замок
      ctx.fillStyle = '#8aa0a8'
      ctx.fillRect(20, h - 120, w - 40, 60)
      ctx.fillStyle = '#e8dcc4'
      ctx.fillRect(60, h - 190, 130, 80)
      for (const x of [56, 120, 176]) {
        ctx.fillRect(x, h - 236, 22, 130)
        for (let j = 0; j < 4; j++) ctx.fillRect(x - 2 + j * 7, h - 244, 4, 8)
      }
      ctx.fillStyle = '#5a4a3a'
      for (let j = 0; j < 5; j++) ctx.fillRect(74 + j * 24, h - 170, 8, 14)
      for (const x of [34, 214]) {
        ctx.strokeStyle = '#4a3a2a'
        ctx.lineWidth = 4
        ctx.beginPath()
        ctx.moveTo(x, h - 70)
        ctx.quadraticCurveTo(x + 6, h - 140, x - 2, h - 200)
        ctx.stroke()
        ctx.fillStyle = '#3e5a36'
        for (let j = 0; j < 6; j++) {
          ctx.beginPath()
          ctx.ellipse(x - 2 + Math.cos(j) * 18, h - 200 + Math.sin(j * 2) * 6, 22, 5, j, 0, Math.PI * 2)
          ctx.fill()
        }
      }
      ctx.fillStyle = '#1c1915'
      ctx.font = `italic 600 15px ${SERIF}`
      ctx.fillText('Le nouveau château de Miss Vanderbilt', w / 2, h - 34)
      ctx.font = `600 11px ${SERIF}`
      ctx.fillText('Floride', w / 2, h - 18)
    } else {
      // дочь миллиардера в вечернем платье: меха и перья, шелк и жемчуг
      photo(28, 70, w - 56, h - 130)
      const cx = w / 2
      const top = 92
      const s = 2.0
      lady(cx, top, s, '#2a2226', 1.15)
      ctx.fillStyle = '#efe6d6'
      ctx.beginPath()
      ctx.ellipse(cx - 6, top + 34 * s, 30 * s * 0.6, 9 * s, -0.25, 0, Math.PI * 2)
      ctx.fill()
      for (let j = 0; j < 14; j++) {
        ctx.fillStyle = '#ffffff'
        ctx.beginPath()
        ctx.arc(cx - 10 + Math.sin(j * 0.5) * 9, top + 24 * s + j * 4, 2.2, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.strokeStyle = '#b8261a'
      ctx.lineWidth = 4
      ctx.beginPath()
      ctx.moveTo(cx + 6, top + 2)
      ctx.quadraticCurveTo(cx + 30, top - 30, cx + 10, top - 46)
      ctx.stroke()
      ctx.fillStyle = '#1c1915'
      ctx.font = `italic 600 17px ${SERIF}`
      ctx.fillText('Miss Vanderbilt', w / 2, h - 36)
      ctx.font = `500 10px ${SANS}`
      ctx.fillText('en robe du soir', w / 2, h - 20)
    }
  }
}

/** Морозные узоры на стекле (прозрачный фон). */
function frostTex(): THREE.CanvasTexture {
  return canvasTex('ell-frost', 256, 256, (ctx, w, h, rnd) => {
    ctx.clearRect(0, 0, w, h)
    const g = ctx.createRadialGradient(w / 2, h / 2, w * 0.18, w / 2, h / 2, w * 0.74)
    g.addColorStop(0, 'rgba(255,255,255,0)')
    g.addColorStop(1, 'rgba(236,244,255,0.8)')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = 'rgba(250,252,255,0.7)'
    ctx.lineWidth = 1.1
    const fern = (x: number, y: number, a: number, len: number, depth: number): void => {
      const x2 = x + Math.cos(a) * len
      const y2 = y + Math.sin(a) * len
      ctx.beginPath()
      ctx.moveTo(x, y)
      ctx.lineTo(x2, y2)
      ctx.stroke()
      if (depth <= 0) return
      for (let i = 1; i <= 3; i++) {
        const t = i / 4
        const px = x + (x2 - x) * t
        const py = y + (y2 - y) * t
        fern(px, py, a + 0.7, len * 0.4, depth - 1)
        fern(px, py, a - 0.7, len * 0.4, depth - 1)
      }
    }
    for (let i = 0; i < 16; i++) {
      const side = i % 4
      const t = rnd()
      const [x, y, a] =
        side === 0 ? [t * w, 0, Math.PI / 2] : side === 1 ? [w, t * h, Math.PI] : side === 2 ? [t * w, h, -Math.PI / 2] : [0, t * h, 0]
      fern(x, y, a + (rnd() - 0.5) * 0.8, 40 + rnd() * 50, 2)
    }
  })
}

/** Дом напротив (виден в окно). */
function facadeTex(): THREE.CanvasTexture {
  return canvasTex('ell-facade', 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#c9b494'
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 18, 0.2, 0.4)
    for (let row = 0; row < 4; row++) {
      ctx.fillStyle = 'rgba(120,96,70,0.6)'
      ctx.fillRect(0, row * 128 + 4, w, 6)
      for (let col = 0; col < 4; col++) {
        const x = col * 128 + 34
        const y = row * 128 + 28
        ctx.fillStyle = '#e8dcc4'
        ctx.fillRect(x - 6, y - 6, 72, 92)
        ctx.fillStyle = '#3a4448'
        ctx.fillRect(x, y, 60, 80)
        ctx.fillStyle = '#e8dcc4'
        ctx.fillRect(x + 28, y, 4, 80)
        ctx.fillRect(x, y + 26, 60, 4)
      }
    }
    speckle(ctx, w, h, rnd, 3000, 0.1)
  })
}

/** Бухарский ковёр: тёмно-красное поле с гюлями и каймой. */
function rugTex(): THREE.CanvasTexture {
  return canvasTex('ell-rug', 256, 192, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#5a3a2c'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#2a1e18'
    ctx.fillRect(10, 10, w - 20, h - 20)
    ctx.fillStyle = '#6a4232'
    ctx.fillRect(18, 18, w - 36, h - 36)
    for (let r = 0; r < 3; r++)
      for (let c = 0; c < 5; c++) {
        const x = 40 + c * 44
        const y = 46 + r * 50
        ctx.fillStyle = '#3a1612'
        ctx.beginPath()
        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * Math.PI * 2
          ctx.lineTo(x + Math.cos(a) * 16, y + Math.sin(a) * 12)
        }
        ctx.fill()
        ctx.fillStyle = '#d8b880'
        ctx.fillRect(x - 3, y - 3, 6, 6)
      }
    speckle(ctx, w, h, rnd, 1600, 0.12)
  })
}

/** Кружевной подзор (прозрачные просветы). */
function laceTex(): THREE.CanvasTexture {
  return canvasTex('ell-lace', 256, 64, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h)
    ctx.fillStyle = '#f4efe2'
    ctx.fillRect(0, 0, w, h * 0.55)
    for (let x = 0; x < w; x += 32) {
      ctx.beginPath()
      ctx.arc(x + 16, h * 0.55, 16, 0, Math.PI)
      ctx.fill()
    }
    ctx.globalCompositeOperation = 'destination-out'
    for (let x = 0; x < w; x += 16)
      for (let y = 6; y < h * 0.5; y += 12) {
        ctx.beginPath()
        ctx.arc(x + 8 + ((y / 12) % 2) * 8, y, 3, 0, Math.PI * 2)
        ctx.fill()
      }
    for (let x = 0; x < w; x += 32) {
      ctx.beginPath()
      ctx.arc(x + 16, h * 0.62, 6, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.globalCompositeOperation = 'source-over'
  })
}

/** Плитка лестничной площадки. */
function tileTex(): THREE.CanvasTexture {
  return canvasTex('ell-tile', 256, 256, (ctx, w, h, rnd) => {
    const n = 8
    const s = w / n
    for (let i = 0; i < n; i++)
      for (let j = 0; j < n; j++) {
        ctx.fillStyle = (i + j) % 2 ? '#c8bca4' : '#6a5a4a'
        ctx.fillRect(i * s, j * s, s, s)
      }
    stains(ctx, w, h, rnd, 10, 0.2, 0.3)
    speckle(ctx, w, h, rnd, 2000, 0.1)
  })
}

// ───────────── материалы ─────────────

interface Mats {
  core: THREE.Material
  cut: THREE.Material
  wall: THREE.Material
  ceil: THREE.Material
  floor: THREE.Material
  base: THREE.Material
  trim: THREE.Material
  frame: THREE.Material
  glass: THREE.Material
  walnut: THREE.Material
  walnutD: THREE.Material
  pine: THREE.Material
  iron: THREE.Material
  nickel: THREE.Material
  brass: THREE.Material
  gilt: THREE.Material
  linen: THREE.Material
  lace: THREE.Material
  plush: THREE.Material
  mirror: THREE.Material
  black: THREE.Material
  enamel: THREE.Material
  paper: THREE.Material
  rug: THREE.Material
  limeWall: THREE.Material
  tile: THREE.Material
}

function mats(k: Kit): Mats {
  const rep = <T extends THREE.Texture>(t: T, x: number, y = x): T => {
    t.wrapS = t.wrapT = THREE.RepeatWrapping
    t.repeat.set(x, y)
    return t
  }
  return {
    core: k.mat('#b9ab90', { rough: 0.95 }),
    cut: tm(k, rep(plaster('#cbbd9f', { worn: 0.3, key: 'ell-cut' }), 1 / 3), { rough: 0.95 }),
    wall: tm(k, rep(wallTex(), 1 / 0.62), { rough: 0.85 }),
    ceil: tm(k, rep(plaster('#e8e0cc', { worn: 0.25, key: 'ell-ceil' }), 1 / 2.4), { rough: 0.95 }),
    floor: tm(k, rep(planks('#7a5034', { dir: 'h', n: 8, worn: 0.5, key: 'ell-floor' }), 1 / 1.4), { rough: 0.6 }),
    base: k.mat('#4a3020', { rough: 0.55 }),
    trim: k.mat('#e6dcc6', { rough: 0.7 }),
    frame: k.mat('#ece4d2', { rough: 0.6 }),
    glass: new THREE.MeshStandardMaterial({ color: '#d6e2e0', roughness: 0.05, metalness: 0.2, transparent: true, opacity: 0.18, depthWrite: false }),
    walnut: k.mat('#6a4428', { rough: 0.45 }),
    walnutD: k.mat('#3e2616', { rough: 0.5 }),
    pine: k.mat('#b08a5a', { rough: 0.7 }),
    iron: k.mat('#1e1c1a', { rough: 0.45, metal: 0.4 }),
    nickel: k.mat('#d8d8d0', { rough: 0.22, metal: 0.9 }),
    brass: k.mat('#c9a24a', { rough: 0.3, metal: 0.85 }),
    gilt: k.mat('#c8a050', { rough: 0.32, metal: 0.8 }),
    linen: k.mat('#f0ece2', { rough: 0.9 }),
    lace: new THREE.MeshStandardMaterial({ color: '#ffffff', map: laceTex(), roughness: 0.9, alphaTest: 0.5, side: THREE.DoubleSide }),
    plush: k.mat('#2e4a34', { rough: 1 }),
    mirror: k.mat('#c4ced2', { rough: 0.06, metal: 0.55 }),
    black: k.mat('#1a1614', { rough: 0.4 }),
    enamel: k.mat('#e8e6de', { rough: 0.3 }),
    paper: k.mat('#ece6d6', { rough: 0.9 }),
    rug: tm(k, rugTex(), { rough: 1 }),
    limeWall: tm(k, rep(plaster('#d8d2c2', { worn: 0.5, key: 'ell-lime' }), 1 / 2), { rough: 0.95 }),
    tile: tm(k, rep(tileTex(), 1 / 1.6), { rough: 0.5 }),
  }
}

// ───────────── стены, окно, дверь ─────────────

function shell(k: Kit, M: Mats): void {
  const g = k.group()
  // перекрытия: пол (на 4 см ниже обшивки) и потолок
  k.box(XR - LAND.x0, 0.42, ZF - ZK, M.core, (XR + LAND.x0) / 2, -0.46, (ZF + ZK) / 2, { parent: g, cast: false })
  k.box(XR - LAND.x0, 0.5, ZF - ZK, M.core, (XR + LAND.x0) / 2, H + 0.04, (ZF + ZK) / 2, { parent: g })
  // стены: левая — с дверью на площадку, правая, задняя — с окном
  wallZ(k, XL, T, ZK, ZF, -0.04, H + 0.04, M.core, [hole(DOOR.z0, 0, DOOR.z1 - DOOR.z0, DOOR.h)], g)
  wallZ(k, X1, T, ZK, ZF, -0.04, H + 0.04, M.core, [], g)
  wallX(k, XL + 0.01, XR - 0.01, ZB, T, -0.04, H + 0.04, M.core, [hole(WIN.x0, WIN.y0, WIN.x1 - WIN.x0, WIN.y1 - WIN.y0)], g)
  // площадка за дверью: плитка, известковые стены, перила
  const lg = k.group(0, 0, 0, { parent: g })
  k.extrude(rect(LAND.x0, -ZF, XL - LAND.x0, ZF - LAND.z0), 0.03, M.tile, 0, 0, 0, { rx: -90, parent: lg, cast: false })
  wallX(k, LAND.x0, XL, LAND.z0, 0.2, 0, H, M.limeWall, [], lg)
  wallZ(k, LAND.x0 - 0.2, 0.2, LAND.z0 - 0.2, ZF, 0, H, M.limeWall, [], lg)
  for (const z of [-1.3, -0.5, 0.3, 1.0]) rod(k, [LAND.x0 + 0.55, 0, z], [LAND.x0 + 0.55, 0.92, z], 0.012, M.iron, lg, 6)
  rod(k, [LAND.x0 + 0.55, 0.94, LAND.z0 + 0.1], [LAND.x0 + 0.55, 0.94, ZF], 0.03, M.walnut, lg, 8)
  k.bake(g)
  // обшивка комнаты: обои, пол, потолок, плинтус, карниз
  cutRoom(
    k,
    {
      x0: X0,
      x1: X1,
      y0: 0,
      y1: H,
      zb: ZB,
      zf: ZF,
      wall: M.wall,
      floor: M.floor,
      ceil: M.ceil,
      back: [hole(WIN.x0, WIN.y0, WIN.x1 - WIN.x0, WIN.y1 - WIN.y0)],
      left: [hole(DOOR.z0, 0, DOOR.z1 - DOOR.z0, DOOR.h)],
      base: M.base,
      trim: M.trim,
    },
    k.root,
  )
  // срез дома: один лист с проёмом комнаты — швы стен и перекрытий не мерцают; выше и ниже — соседние этажи
  k.extrude(rect(LAND.x0 - 1.4, -2.6, XR - LAND.x0 + 3.0, H + 5.2), 0.05, M.cut, 0, 0, ZF + 0.05, { holes: [rect(X0, 0, X1 - X0, H)], cast: false })
  // перекрытия на срезе — тёмными поясами
  const band = k.mat('#8a7a62', { rough: 0.95 })
  k.box(XR - LAND.x0 + 3.0, 0.5, 0.02, band, (XR + LAND.x0 + 1.6) / 2, H + 0.04, ZF + 0.06, { cast: false })
  k.box(XR - LAND.x0 + 3.0, 0.42, 0.02, band, (XR + LAND.x0 + 1.6) / 2, -0.46, ZF + 0.06, { cast: false })
  // лепная розетка под абажуром
  k.cyl(0.24, 0.3, 0.04, M.trim, TABLE.x, H - 0.07, TABLE.z, { cast: false })
}

/** Окно: двойные рамы, подоконник, тюль и бархатные шторы, герань; за окном — дом напротив; зимой — мороз и вата. */
function windowSet(k: Kit, M: Mats): { winter: THREE.Object3D[] } {
  const g = k.group()
  const xc = (WIN.x0 + WIN.x1) / 2
  const w = WIN.x1 - WIN.x0
  const hh = WIN.y1 - WIN.y0
  const frame = (z: number) => {
    const b = 0.06
    k.box(w, b, 0.06, M.frame, xc, WIN.y0, z, { parent: g })
    k.box(w, b, 0.06, M.frame, xc, WIN.y1 - b, z, { parent: g })
    for (const s of [-1, 1]) k.box(b, hh, 0.06, M.frame, xc + s * (w / 2 - b / 2), WIN.y0, z, { parent: g })
    k.box(b * 0.8, hh * 0.68, 0.05, M.frame, xc, WIN.y0, z, { parent: g })
    k.box(w, b * 0.8, 0.05, M.frame, xc, WIN.y0 + hh * 0.68, z, { parent: g })
    k.box(b * 0.6, hh * 0.32 - 0.05, 0.04, M.frame, xc - w * 0.16, WIN.y0 + hh * 0.68, z, { parent: g })
    k.plane(w - 0.05, hh - 0.05, M.glass, xc, WIN.y0 + hh / 2, z - 0.012, { parent: g })
  }
  frame(ZB - 0.08)
  frame(ZK + 0.08)
  k.box(w + 0.18, 0.04, 0.36, M.frame, xc, WIN.y0 - 0.04, ZB - 0.06, { parent: g })
  // штанга, тюль, шторы
  rod(k, [WIN.x0 - 0.3, 3.04, WB + 0.12], [WIN.x1 + 0.3, 3.04, WB + 0.12], 0.014, M.brass, g, 8)
  const tulle = new THREE.MeshStandardMaterial({ color: '#f4f0e6', roughness: 0.95, transparent: true, opacity: 0.5, side: THREE.DoubleSide, depthWrite: false })
  drape(k, w * 0.56, 2.2, 6, 0.025, tulle, WIN.x0 + w * 0.26, 3.02, WB + 0.11, { parent: g })
  drape(k, w * 0.56, 2.2, 6, 0.025, tulle, WIN.x1 - w * 0.26, 3.02, WB + 0.105, { parent: g })
  const velvet = k.mat('#5a3832', { rough: 0.9, side: THREE.DoubleSide })
  drape(k, 0.5, 2.85, 4, 0.05, velvet, WIN.x0 - 0.12, 3.03, WB + 0.16, { parent: g, gather: 0.35 })
  drape(k, 0.5, 2.85, 4, 0.05, velvet, WIN.x1 + 0.12, 3.03, WB + 0.16, { parent: g, gather: 0.35 })
  // герань на подоконнике
  const pot = k.mat('#a8583a', { rough: 0.9 })
  k.cyl(0.075, 0.055, 0.13, pot, WIN.x1 - 0.3, WIN.y0, ZB - 0.02, { parent: g })
  const leaf = k.mat('#4a6a3a', { rough: 0.9 })
  for (let i = 0; i < 7; i++) {
    const a = i * 2.4
    k.ball(0.055, leaf, WIN.x1 - 0.3 + Math.cos(a) * 0.07, WIN.y0 + 0.2 + (i % 3) * 0.05, ZB - 0.02 + Math.sin(a) * 0.05, { parent: g, scale: [1, 0.6, 1], seg: 8 })
  }
  const red = k.mat('#c8321f', { rough: 0.8 })
  for (let i = 0; i < 3; i++) k.ball(0.035, red, WIN.x1 - 0.32 + (i - 1) * 0.06, WIN.y0 + 0.34 + (i % 2) * 0.04, ZB - 0.03, { parent: g, seg: 8 })
  // дом напротив: виден только в окно (комната его заслоняет)
  const ft = facadeTex()
  ft.wrapS = ft.wrapT = THREE.RepeatWrapping
  ft.repeat.set(6.5 / 4, 5.4 / 4)
  k.plane(6.5, 5.4, tm(k, ft, { rough: 0.95 }), xc, 1.2, ZK - 3.4, { parent: g, receive: false })
  // зима: мороз на стёклах, вата меж рам, снег за окном
  const winter: THREE.Object3D[] = []
  const frost = new THREE.MeshBasicMaterial({ map: frostTex(), transparent: true, depthWrite: false, opacity: 0.95 })
  winter.push(k.plane(w - 0.06, hh - 0.06, frost, xc, WIN.y0 + hh / 2, ZB - 0.098, { parent: g }))
  winter.push(soft(k, w - 0.1, 0.07, T - 0.26, 0.03, k.mat('#f4f2ee', { rough: 1 }), xc, WIN.y0, (ZB + ZK) / 2, g))
  const snowG = k.group(0, 0, 0, { parent: g })
  const flakes: THREE.Sprite[] = []
  for (let i = 0; i < 36; i++) flakes.push(k.puff('#ffffff', 0.04 + (i % 3) * 0.015, 0, 0, 0, 0.9, snowG))
  k.anim((t) => {
    if (!snowG.visible) return
    flakes.forEach((s, i) => {
      const sd = i * 1.618
      const q = (t * (0.08 + (i % 5) * 0.012) + sd * 0.37) % 1
      s.position.set(WIN.x0 - 0.4 + ((sd * 0.73) % 1) * (w + 0.8) + Math.sin(t * 0.7 + sd) * 0.06, WIN.y1 + 0.6 - q * (hh + 1.2), ZK - 0.6 - (i % 4) * 0.5)
    })
  })
  winter.push(snowG)
  return { winter }
}

/** Дверь на площадку: наличник, полотно на петлях (открывается внутрь комнаты), латунная ручка. */
function doorSet(k: Kit, M: Mats): THREE.Group {
  const g = k.group()
  const zc = (DOOR.z0 + DOOR.z1) / 2
  const dw = DOOR.z1 - DOOR.z0
  // наличник
  const casing = M.trim
  k.box(0.03, 0.1, dw + 0.2, casing, WL + 0.015, DOOR.h, zc, { parent: g })
  for (const z of [DOOR.z0 - 0.05, DOOR.z1 + 0.05]) k.box(0.03, DOOR.h, 0.1, casing, WL + 0.015, 0, z, { parent: g })
  // полотно: петли у переднего края, открывается в комнату
  const leaf = k.group(X0 - 0.06, 0, DOOR.z1 - 0.01, { parent: g })
  const L = dw - 0.03
  const paint = k.mat('#8a7458', { rough: 0.6 })
  k.box(0.05, DOOR.h - 0.02, L, paint, 0, 0.01, -L / 2, { parent: leaf })
  for (const [y, hh] of [
    [0.18, 0.75],
    [1.12, 0.95],
  ] as const)
    for (const dz of [-0.24, 0.24]) k.box(0.012, hh, 0.34, k.mat('#7a6448', { rough: 0.6 }), 0.03, y, -L / 2 + dz, { parent: leaf, cast: false })
  k.ball(0.03, M.brass, 0.06, 1.0, -L + 0.08, { parent: leaf, seg: 10 })
  return leaf
}

// ───────────── мебель ─────────────

/** Железная кровать мужа: никелированные шишечки, подзор, гора подушек; над ней — две фотографии Эллочки. */
function bed(k: Kit, M: Mats): void {
  const g = k.group()
  const zc = (BED.z0 + BED.z1) / 2
  const xc = (BED.x0 + BED.x1) / 2
  const end = (x: number, top: number) => {
    for (const z of [BED.z0 + 0.03, BED.z1 - 0.03]) {
      rod(k, [x, 0, z], [x, top, z], 0.02, M.iron, g, 8)
      k.ball(0.036, M.nickel, x, top + 0.02, z, { parent: g, seg: 10 })
    }
    for (const y of [top - 0.08, top - 0.5]) rod(k, [x, y, BED.z0 + 0.03], [x, y, BED.z1 - 0.03], 0.013, M.iron, g, 6)
    for (let i = 1; i < 6; i++) {
      const z = BED.z0 + 0.03 + ((BED.z1 - BED.z0 - 0.06) * i) / 6
      rod(k, [x, top - 0.5, z], [x, top - 0.08, z], 0.007, M.nickel, g, 5)
    }
  }
  end(BED.x0 + 0.05, 1.18)
  end(BED.x1 - 0.05, 0.94)
  for (const z of [BED.z0 + 0.03, BED.z1 - 0.03]) k.box(BED.x1 - BED.x0 - 0.1, 0.05, 0.03, M.iron, xc, 0.32, z, { parent: g })
  soft(k, BED.x1 - BED.x0 - 0.12, 0.22, BED.z1 - BED.z0 - 0.06, 0.05, M.linen, xc, 0.34, zc, g)
  // подушки горкой
  const px = BED.x0 + 0.42
  soft(k, 0.62, 0.17, 0.66, 0.07, M.linen, px, 0.55, zc + 0.02, g)
  soft(k, 0.52, 0.15, 0.56, 0.06, M.linen, px + 0.02, 0.71, zc + 0.02, g)
  soft(k, 0.4, 0.13, 0.44, 0.05, M.linen, px + 0.03, 0.85, zc + 0.03, g)
  k.bake(g)
  // кружевной подзор и накидка (прозрачные просветы — не сливаются)
  k.plane(BED.x1 - BED.x0 - 0.16, 0.3, M.lace, xc, 0.2, BED.z1 + 0.005, {})
  const cover = k.plane(0.46, 0.16, M.lace, px + 0.03, 0.92, zc + 0.26, {})
  cover.rotation.x = -0.4
  // фотографии в овальных рамах
  for (const p of PHOTOS) {
    const fg = k.group(p.x, p.y, WB + 0.004)
    const ring: P2[] = []
    const inner: P2[] = []
    for (let i = 0; i < 40; i++) {
      const a = (i / 40) * Math.PI * 2
      ring.push([Math.cos(a) * 0.19, Math.sin(a) * 0.24])
      inner.push([Math.cos(a) * 0.145, Math.sin(a) * 0.19])
    }
    k.extrude(ring, 0.022, M.gilt, 0, 0, 0.022, { parent: fg, holes: [inner.slice().reverse()], cast: false })
    const ph = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape(inner.map(([x, y]) => new THREE.Vector2(x, y)))), k.mat('#ffffff', { map: photoTex(p.profile), rough: 0.7 }))
    // развёртка овала 0…1
    const uv = ph.geometry.attributes.uv
    const pos = ph.geometry.attributes.position
    for (let i = 0; i < pos.count; i++) uv.setXY(i, pos.getX(i) / 0.29 + 0.5, pos.getY(i) / 0.38 + 0.5)
    ph.position.z = 0.006
    fg.add(ph)
    rod(k, [0, 0.24, 0.01], [0, 0.4, 0.004], 0.003, M.black, fg, 4)
  }
  // малый гобелен над изголовьем (на левой стене)
  k.plane(0.86, 0.74, tm(k, gobelen2Tex(), { rough: 0.95 }), WL + 0.004, 1.72, (BED.z0 + BED.z1) / 2, { ry: 90 })
}

/** Туалетный столик: трельяж, флаконы, пудреница, гребень, коробка акварели; отрезанная коса (флаг kosa). */
function dresser(k: Kit, M: Mats): { kosa: THREE.Object3D } {
  const g = k.group(DRESSER.x, 0, WB + DRESSER.d / 2 + 0.01)
  const { w, d, h } = DRESSER
  for (const sx of [-1, 1])
    for (const sz of [-1, 1]) taper(k, [[sx * (w / 2 - 0.05), 0, sz * (d / 2 - 0.05)], [sx * (w / 2 - 0.04), h * 0.5, sz * (d / 2 - 0.04)], [sx * (w / 2 - 0.045), h - 0.04, sz * (d / 2 - 0.045)]], (t) => 0.014 + t * 0.008, M.walnut, { parent: g, seg: 8, sides: 6 })
  k.box(w, 0.04, d, M.walnut, 0, h - 0.04, 0, { parent: g })
  k.box(w - 0.08, 0.12, d - 0.04, M.walnut, 0, h - 0.16, 0, { parent: g })
  k.ball(0.012, M.brass, 0, h - 0.1, d / 2 - 0.01, { parent: g, seg: 6 })
  // трельяж
  k.box(0.4, 0.58, 0.03, M.walnutD, 0, h, -d / 2 + 0.06, { parent: g })
  k.box(0.34, 0.52, 0.006, M.mirror, 0, h + 0.03, -d / 2 + 0.078, { parent: g, cast: false })
  for (const s of [-1, 1]) {
    const wing = k.group(s * 0.2, h, -d / 2 + 0.06, { parent: g, ry: -s * 28 })
    k.box(0.18, 0.46, 0.025, M.walnutD, s * 0.09, 0, 0, { parent: wing })
    k.box(0.14, 0.4, 0.006, M.mirror, s * 0.09, 0.03, 0.016, { parent: wing, cast: false })
  }
  // флаконы, пудреница, гребень
  const glassC = ['#9a5a6a', '#6a8aa0', '#c8a860']
  glassC.forEach((c, i) => {
    const m = k.mat(c, { rough: 0.15, metal: 0.1 })
    k.cyl(0.022, 0.026, 0.09 + i * 0.02, m, -0.28 + i * 0.07, h, -0.05, { parent: g, cast: false, seg: 10 })
    k.ball(0.014, m, -0.28 + i * 0.07, h + 0.11 + i * 0.02, -0.05, { parent: g, cast: false, seg: 8 })
  })
  k.cyl(0.05, 0.05, 0.035, k.mat('#e8c8b8', { rough: 0.4 }), 0.2, h, -0.04, { parent: g, cast: false, seg: 14 })
  k.box(0.12, 0.008, 0.03, k.mat('#2a2018', { rough: 0.5 }), -0.05, h, 0.12, { parent: g, cast: false, ry: 15 })
  // коробка акварели: краски и кисточка («красила мексиканского тушкана зеленой акварелью»)
  const box = k.group(0.22, h, 0.1, { parent: g, ry: -12 })
  k.box(0.17, 0.014, 0.085, k.mat('#1c2a3a', { rough: 0.4, metal: 0.3 }), 0, 0, 0, { parent: box, cast: false })
  const pans = ['#2e7a3a', '#4a9a4a', '#b8261a', '#2a4a8a', '#d8b030', '#f0ece0']
  pans.forEach((c, i) => k.box(0.022, 0.006, 0.028, k.mat(c, { rough: 0.5 }), -0.066 + (i % 3) * 0.052 + 0.016, 0.014, i < 3 ? -0.016 : 0.018, { parent: box, cast: false }))
  rod(k, [-0.12, 0.012, 0.03], [0.02, 0.012, 0.07], 0.003, k.mat('#c8a050', { rough: 0.4 }), box, 5)
  k.ball(0.006, k.mat('#2e7a3a', { rough: 0.6 }), 0.024, 0.012, 0.072, { parent: box, cast: false, seg: 6 })
  k.bake(g)
  // отрезанная коса (не сливается — показывается флагом)
  const kosa = k.group(DRESSER.x - 0.16, h + 0.012, WB + 0.26)
  const pts: V3[] = []
  for (let i = 0; i <= 12; i++) {
    const t = i / 12
    pts.push([t * 0.34 - 0.17, 0.006, Math.sin(t * Math.PI * 1.6) * 0.06])
  }
  taper(k, pts, (t) => 0.02 - t * 0.012, k.mat('#16120f', { rough: 0.6 }), { parent: kosa, seg: 40, sides: 7 })
  for (let i = 1; i < 12; i += 2) {
    const [x, , z] = pts[i]
    k.ball(0.016 - i * 0.0008, k.mat('#221a14', { rough: 0.6 }), x, 0.012, z, { parent: kosa, scale: [1.2, 0.6, 0.8], seg: 7 })
  }
  k.box(0.04, 0.012, 0.04, k.mat('#c8321f', { rough: 0.7 }), -0.17, 0.006, 0, { parent: kosa, rz: 20 })
  return { kosa }
}

/** Письменный стол инженера: тумбы, сукно, чертежи, рейсшина, чернильница, зелёная лампа; старая чертёжная доска. */
function desk(k: Kit, M: Mats): { desk: THREE.Group; lamp: THREE.Mesh; light: THREE.PointLight } {
  const g = k.group(DESK.x, 0, DESK_Z)
  const { w, d, h } = DESK
  for (const s of [-1, 1]) {
    k.box(0.38, h - 0.04, d - 0.04, M.walnut, s * (w / 2 - 0.2), 0, 0, { parent: g })
    for (let i = 0; i < 3; i++) {
      k.box(0.32, 0.18, 0.012, M.walnutD, s * (w / 2 - 0.2), 0.08 + i * 0.22, d / 2 - 0.016, { parent: g, cast: false })
      k.ball(0.01, M.brass, s * (w / 2 - 0.2), 0.17 + i * 0.22, d / 2 - 0.004, { parent: g, seg: 6, cast: false })
    }
  }
  k.box(w, 0.04, d, M.walnut, 0, h - 0.04, 0, { parent: g })
  k.box(w - 0.12, 0.004, d - 0.12, k.mat('#3e5a3e', { rough: 0.95 }), 0, h, 0, { parent: g, cast: false })
  // бумаги, свёрнутые чертежи, рейсшина, чернильница
  const sheet = M.paper
  k.box(0.32, 0.03, 0.24, sheet, -0.18, h + 0.004, 0.08, { parent: g, ry: 8 })
  k.box(0.42, 0.003, 0.3, k.mat('#c8d8e0', { rough: 0.9 }), 0.16, h + 0.004, 0.06, { parent: g, ry: -6, cast: false })
  for (let i = 0; i < 3; i++) {
    const r = k.cyl(0.025, 0.025, 0.6, k.mat(i % 2 ? '#d8d0bc' : '#bcd0dc', { rough: 0.9 }), 0, 0, 0, { parent: g })
    r.rotation.z = Math.PI / 2
    r.position.set(0.3 - 0.3, h + 0.03 + i * 0.045, -0.24 + i * 0.02)
  }
  k.box(0.7, 0.006, 0.04, k.mat('#c8a878', { rough: 0.6 }), 0.1, h + 0.034, 0.2, { parent: g, ry: 4, cast: false })
  k.box(0.04, 0.012, 0.16, k.mat('#c8a878', { rough: 0.6 }), -0.24, h + 0.034, 0.27, { parent: g, cast: false })
  k.box(0.12, 0.04, 0.08, M.black, 0.4, h, -0.14, { parent: g })
  k.bake(g)
  // зелёная лампа
  const lg = k.group(DESK.x - 0.45, h, DESK_Z - 0.12)
  k.cyl(0.07, 0.08, 0.025, M.brass, 0, 0, 0, { parent: lg, seg: 14 })
  rod(k, [0, 0.02, 0], [0, 0.38, 0.04], 0.008, M.brass, lg, 6)
  const shadeM = new THREE.MeshStandardMaterial({ color: '#2e6a40', roughness: 0.25, metalness: 0.1, emissive: new THREE.Color('#5aa070'), emissiveIntensity: 0, side: THREE.DoubleSide })
  const shade = new THREE.Mesh(new THREE.SphereGeometry(0.12, 18, 8, 0, Math.PI * 2, 0, Math.PI * 0.45), shadeM)
  shade.position.set(0, 0.32, 0.06)
  shade.castShadow = true
  lg.add(shade)
  const light = new THREE.PointLight('#ffd8a0', 0, 4.5, 1.6)
  light.position.set(DESK.x - 0.45, h + 0.28, DESK_Z)
  k.root.add(light)
  lg.parent?.remove(lg)
  g.add(lg)
  lg.position.set(-0.45, h, -0.12)
  // старая чертёжная доска у стены
  const board = k.group(WR - 0.07, 0, -3.1, { rz: 9 })
  k.box(0.03, 0.66, 0.92, M.pine, 0, 0.02, 0, { parent: board })
  k.box(0.006, 0.5, 0.72, M.paper, -0.018, 0.1, 0, { parent: board, cast: false })
  return { desk: g, lamp: shade, light }
}

/** Тахта под большим тамбовским гобеленом; подушки-думки. */
function ottoman(k: Kit, M: Mats): void {
  const g = k.group()
  const xc = WR - OTT.d / 2
  const zc = (OTT.z0 + OTT.z1) / 2
  const len = OTT.z1 - OTT.z0
  k.box(OTT.d, 0.28, len, M.walnutD, xc, 0, zc, { parent: g })
  const cover = tm(k, rugTex(), { rough: 1 })
  soft(k, OTT.d, 0.15, len, 0.05, cover, xc, 0.27, zc, g)
  soft(k, 0.2, 0.32, len - 0.1, 0.08, k.mat('#5a3e5a', { rough: 1 }), WR - 0.12, OTT.h, zc, g)
  const pillow = (z: number, c: string) => {
    const p = soft(k, 0.1, 0.28, 0.32, 0.06, k.mat(c, { rough: 1 }), WR - 0.3, OTT.h, z, g)
    p.rotation.z = 0.25
  }
  pillow(zc - 0.5, '#c8a040')
  pillow(zc + 0.45, '#8a3a4a')
  k.bake(g)
  const gob = gobelenTex()
  k.plane(len + 0.2, 1.3, tm(k, gob, { rough: 0.95 }), WR - 0.004, 1.42, zc, { ry: -90 })
  rod(k, [WR - 0.03, 2.1, zc - len / 2 - 0.16], [WR - 0.03, 2.1, zc + len / 2 + 0.16], 0.014, M.brass, k.root, 6)
  k.box(0.012, 0.06, len + 0.2, k.mat('#7a2a22', { rough: 1 }), WR - 0.01, 0.72, zc, { cast: false })
}

/** Тёмный угол: табурет с примусом, сковорода, котлеты, помойное ведро, веник, полка с посудой. */
function corner(k: Kit, M: Mats): { flame: THREE.Object3D; flameLight: THREE.PointLight; pan: THREE.Group; panWall: THREE.Group; cutlets: THREE.Object3D; pail: THREE.Group } {
  const g = k.group()
  // табурет
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) k.box(0.035, 0.44, 0.035, M.pine, STOOL.x + sx * 0.13, 0, STOOL.z + sz * 0.13, { parent: g })
  k.box(0.34, 0.03, 0.34, M.pine, STOOL.x, 0.44, STOOL.z, { parent: g })
  // примус: латунный бак, ножки, горелка
  const y0 = 0.47
  k.ball(0.1, M.brass, STOOL.x, y0 + 0.08, STOOL.z, { parent: g, scale: [1, 0.75, 1], seg: 16 })
  rod(k, [STOOL.x + 0.07, y0 + 0.12, STOOL.z], [STOOL.x + 0.12, y0 + 0.2, STOOL.z], 0.008, M.brass, g, 5)
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2
    rod(k, [STOOL.x + Math.cos(a) * 0.06, y0 + 0.13, STOOL.z + Math.sin(a) * 0.06], [STOOL.x + Math.cos(a) * 0.1, y0 + 0.3, STOOL.z + Math.sin(a) * 0.1], 0.006, M.iron, g, 5)
  }
  k.cyl(0.03, 0.035, 0.08, M.iron, STOOL.x, y0 + 0.15, STOOL.z, { parent: g, seg: 10 })
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.006, 5, 18), M.iron)
  ring.rotation.x = Math.PI / 2
  ring.position.set(STOOL.x, y0 + 0.3, STOOL.z)
  g.add(ring)
  // ведро, веник
  k.cyl(0.13, 0.11, 0.3, M.enamel, PAIL.x, 0, PAIL.z, { parent: g, seg: 16 })
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.008, 5, 18), k.mat('#2a3a5a', { rough: 0.4 }))
  rim.rotation.x = Math.PI / 2
  rim.position.set(PAIL.x, 0.3, PAIL.z)
  g.add(rim)
  k.cyl(0.11, 0.11, 0.01, k.mat('#4a4038', { rough: 1 }), PAIL.x, 0.26, PAIL.z, { parent: g, seg: 14, cast: false })
  rod(k, [WR - 0.08, 0, 1.08], [WR - 0.12, 1.1, 0.98], 0.012, M.pine, g, 6)
  const broom = k.cyl(0.02, 0.09, 0.3, k.mat('#a8904a', { rough: 1 }), WR - 0.075, 0, 1.09, { parent: g, seg: 8 })
  broom.rotation.z = 0.05
  // полка с посудой
  k.box(0.26, 0.025, 0.7, M.pine, WR - 0.13, 1.36, 0.45, { parent: g })
  k.cyl(0.07, 0.06, 0.12, k.mat('#3a3a3e', { rough: 0.4, metal: 0.4 }), WR - 0.13, 1.385, 0.25, { parent: g, seg: 12 })
  k.ball(0.08, k.mat('#c8c4b8', { rough: 0.3, metal: 0.5 }), WR - 0.13, 1.46, 0.55, { parent: g, scale: [1, 0.8, 1], seg: 12 })
  for (let i = 0; i < 4; i++) k.cyl(0.09, 0.07, 0.012, M.enamel, WR - 0.13, 1.385 + i * 0.014, 0.72, { parent: g, seg: 14, cast: false })
  k.bake(g)
  // пламя примуса
  const flame = k.group(STOOL.x, y0 + 0.24, STOOL.z)
  const blue = k.puff('#7ab0ff', 0.12, 0, 0, 0, 0.75, flame)
  const core = k.puff('#ffd890', 0.06, 0, 0.02, 0, 0.9, flame)
  k.anim((t) => {
    if (!flame.visible) return
    blue.scale.setScalar(0.12 + Math.sin(t * 23) * 0.01)
    core.material.opacity = 0.8 + Math.sin(t * 31) * 0.15
  })
  const flameLight = new THREE.PointLight('#ffb070', 0, 3, 1.6)
  flameLight.position.set(STOOL.x - 0.2, y0 + 0.4, STOOL.z + 0.1)
  k.root.add(flameLight)
  // сковорода с котлетами на примусе — или на гвозде
  const pan = k.group(STOOL.x, y0 + 0.31, STOOL.z)
  const panM = k.mat('#222020', { rough: 0.45, metal: 0.5 })
  k.cyl(0.13, 0.11, 0.035, panM, 0, 0, 0, { parent: pan, seg: 16 })
  rod(k, [0.12, 0.03, 0], [0.34, 0.06, 0], 0.012, panM, pan, 6)
  const cutlets = k.group(0, 0.03, 0, { parent: pan })
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + 0.4
    k.ball(0.04, k.mat('#6a3e22', { rough: 0.9 }), Math.cos(a) * 0.055, 0.012, Math.sin(a) * 0.055, { parent: cutlets, scale: [1.2, 0.45, 0.9], seg: 9 })
  }
  const panWall = k.group(WR - 0.03, 1.12, 0.78, { rz: 90, ry: 90 })
  k.cyl(0.13, 0.11, 0.035, panM, 0, 0, 0, { parent: panWall, seg: 16 })
  rod(k, [0.12, 0.03, 0], [0.34, 0.06, 0], 0.012, panM, panWall, 6)
  // переносное ведро (для «выносил мусор»)
  const pail = k.group()
  k.cyl(0.12, 0.1, 0.28, M.enamel, 0, -0.32, 0, { parent: pail, seg: 14 })
  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.005, 4, 14, Math.PI), M.iron)
  handle.position.y = -0.04
  pail.add(handle)
  pail.visible = false
  return { flame, flameLight, pan, panWall, cutlets, pail }
}

/** Гардероб с зеркальной дверцей (на левой стене); на боку — «модный дамский жакет» на плечиках. */
function wardrobe(k: Kit, M: Mats): { jacket: THREE.Object3D } {
  const g = k.group()
  const x0 = WL
  const x1 = WL + WARD.d
  const zc = (WARD.z0 + WARD.z1) / 2
  const len = WARD.z1 - WARD.z0
  k.box(WARD.d, 0.1, len, M.walnutD, (x0 + x1) / 2, 0, zc, { parent: g })
  k.box(WARD.d - 0.02, WARD.h - 0.2, len - 0.02, M.walnut, (x0 + x1) / 2, 0.1, zc, { parent: g })
  k.box(WARD.d + 0.06, 0.1, len + 0.08, M.walnutD, (x0 + x1) / 2 + 0.03, WARD.h - 0.1, zc, { parent: g })
  k.box(WARD.d + 0.03, 0.06, len + 0.04, M.walnut, (x0 + x1) / 2 + 0.015, WARD.h, zc, { parent: g })
  // дверцы: задняя — филёнка, передняя — зеркало
  const dz = len / 2
  k.box(0.02, WARD.h - 0.34, dz - 0.04, M.walnutD, x1 + 0.006, 0.18, WARD.z0 + dz / 2, { parent: g })
  k.box(0.012, WARD.h - 0.6, dz - 0.18, M.walnut, x1 + 0.02, 0.3, WARD.z0 + dz / 2, { parent: g, cast: false })
  k.box(0.02, WARD.h - 0.34, dz - 0.04, M.walnutD, x1 + 0.006, 0.18, WARD.z1 - dz / 2, { parent: g })
  k.box(0.008, WARD.h - 0.56, dz - 0.14, M.mirror, x1 + 0.019, 0.28, WARD.z1 - dz / 2, { parent: g, cast: false })
  for (const z of [zc - 0.06, zc + 0.06]) k.ball(0.014, M.brass, x1 + 0.03, 1.15, z, { parent: g, seg: 6, cast: false })
  k.bake(g)
  // жакет на плечиках, на боку гардероба
  const jacket = k.group((x0 + x1) / 2 + 0.02, 1.95, WARD.z1 + 0.035)
  const hanger = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.008, 4, 16, Math.PI * 0.8), M.walnut)
  hanger.rotation.z = Math.PI * 0.1
  hanger.position.y = -0.17
  jacket.add(hanger)
  rod(k, [0, -0.02, 0], [0, 0.06, -0.02], 0.004, M.iron, jacket, 4)
  const jm = k.mat('#4a4e58', { rough: 0.85 })
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.22, 0.62, 12, 1, false), jm)
  body.scale.z = 0.35
  body.position.y = -0.52
  body.castShadow = true
  jacket.add(body)
  for (const s of [-1, 1]) {
    const sl = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.055, 0.5, 8), jm)
    sl.position.set(s * 0.2, -0.48, 0)
    sl.rotation.z = s * 0.12
    sl.castShadow = true
    jacket.add(sl)
  }
  k.box(0.02, 0.4, 0.004, k.mat('#2a2a30', { rough: 0.8 }), 0, -0.78, 0.075, { parent: jacket, cast: false })
  for (let i = 0; i < 3; i++) k.ball(0.01, M.black, 0.03, -0.42 - i * 0.1, 0.075, { parent: jacket, seg: 6, cast: false })
  return { jacket }
}

/** Вешалка: «шиншилловый палантин (русский заяц, умерщвленный в Тульской губернии)» и «голубиная шляпа из аргентинского фетра». */
function hooks(k: Kit, M: Mats): { palantin: THREE.Object3D; hat: THREE.Object3D } {
  const g = k.group()
  k.box(0.03, 0.08, 0.56, M.walnutD, WL + 0.015, HOOKS.y, HOOKS.z, { parent: g })
  for (const dz of [-0.18, 0, 0.18]) {
    rod(k, [WL + 0.03, HOOKS.y + 0.04, HOOKS.z + dz], [WL + 0.1, HOOKS.y + 0.02, HOOKS.z + dz], 0.007, M.brass, g, 5)
    k.ball(0.012, M.brass, WL + 0.1, HOOKS.y + 0.03, HOOKS.z + dz, { parent: g, seg: 6, cast: false })
  }
  k.bake(g)
  // палантин: мягкий мех полосой через крючок
  const palantin = k.group()
  const fur = k.mat('#a8a4a0', { rough: 1 })
  const pts: V3[] = [
    [WL + 0.07, HOOKS.y - 0.62, HOOKS.z - 0.26],
    [WL + 0.09, HOOKS.y - 0.25, HOOKS.z - 0.22],
    [WL + 0.1, HOOKS.y + 0.02, HOOKS.z - 0.18],
    [WL + 0.09, HOOKS.y - 0.3, HOOKS.z - 0.1],
    [WL + 0.07, HOOKS.y - 0.7, HOOKS.z - 0.06],
  ]
  taper(k, pts, (t) => 0.05 + Math.sin(t * Math.PI) * 0.015, fur, { parent: palantin, seg: 30, sides: 9 })
  for (const p of [pts[0], pts[4]]) for (let i = 0; i < 3; i++) k.ball(0.022, k.mat('#2a2622', { rough: 1 }), p[0] + 0.02, p[1] - 0.04 - i * 0.03, p[2] + (i - 1) * 0.02, { parent: palantin, seg: 6, scale: [1, 1.6, 1] })
  // голубиная шляпа: колокол сизо-голубого фетра с лентой
  const hat = k.group(WL + 0.16, HOOKS.y - 0.08, HOOKS.z + 0.18, { rz: -70 })
  const felt = k.mat('#8a98a8', { rough: 0.95 })
  k.lathe([[0.0, 0.16], [0.07, 0.155], [0.105, 0.12], [0.115, 0.05], [0.14, 0.0], [0.15, -0.01], [0.0, -0.01]], felt, 0, 0, 0, { parent: hat })
  k.cyl(0.118, 0.118, 0.025, k.mat('#4a5a7a', { rough: 0.7 }), 0, 0.03, 0, { parent: hat, seg: 16 })
  return { palantin, hat }
}

/** Отрывной календарь (листок перерисовывается флагом cal). */
function calendar(k: Kit, M: Mats): THREE.CanvasTexture {
  const tex = canvasTex('ell-cal', 128, 176, calDraw('5'))
  const g = k.group(WL + 0.006, CAL.y, CAL.z, { ry: 90 })
  k.box(0.26, 0.36, 0.01, k.mat('#c8b48a', { rough: 0.9 }), 0, -0.2, 0, { parent: g, cast: false })
  k.box(0.17, 0.22, 0.03, M.paper, 0, -0.2, 0.01, { parent: g, cast: false })
  k.plane(0.165, 0.226, k.mat('#ffffff', { map: tex, rough: 0.9 }), 0, -0.09, 0.041, { parent: g })
  k.box(0.05, 0.05, 0.004, M.brass, 0, 0.12, 0.006, { parent: g, cast: false })
  return tex
}

/** Портновский манекен с вечерним туалетом, «отороченным собакой». */
function dummy(k: Kit, M: Mats): { dress: THREE.Object3D } {
  const g = k.group(DUMMY.x, 0, DUMMY.z, { ry: 40 })
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2
    rod(k, [Math.cos(a) * 0.24, 0, Math.sin(a) * 0.24], [0, 0.32, 0], 0.012, M.walnutD, g, 6)
  }
  rod(k, [0, 0.3, 0], [0, 1.02, 0], 0.016, M.walnutD, g, 8)
  const form = k.mat('#3e3a36', { rough: 0.9 })
  k.lathe([[0.0, 0.0], [0.13, 0.0], [0.15, 0.1], [0.12, 0.22], [0.155, 0.36], [0.14, 0.44], [0.06, 0.5], [0.03, 0.54], [0.0, 0.55]], form, 0, 1.0, 0, { parent: g })
  k.ball(0.03, M.walnutD, 0, 1.58, 0, { parent: g, seg: 8 })
  // вечерний туалет: чёрный бархат, по подолу и вороту — «собачья шкура, изображавшая выхухоль»
  const dress = k.group(0, 0, 0, { parent: g })
  const velvet = k.mat('#1e1a20', { rough: 0.8 })
  k.lathe([[0.0, 1.47], [0.075, 1.47], [0.16, 1.38], [0.165, 1.22], [0.14, 1.06], [0.19, 0.8], [0.26, 0.4], [0.3, 0.08], [0.0, 0.08]], velvet, 0, 0, 0, { parent: dress })
  const fur = k.mat('#6a4a32', { rough: 1 })
  const hem = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.035, 8, 24), fur)
  hem.rotation.x = Math.PI / 2
  hem.position.y = 0.1
  hem.castShadow = true
  dress.add(hem)
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.04, 8, 20), fur)
  collar.rotation.x = Math.PI / 2 - 0.15
  collar.position.y = 1.43
  collar.castShadow = true
  dress.add(collar)
  return { dress }
}

/** Круглый стол под плюшевой скатертью с бахромой; ваза с бумажными цветами; абажур с бахромой над ним. */
function tableSet(k: Kit, M: Mats): { shade: THREE.MeshStandardMaterial; light: THREE.PointLight; bulb: THREE.Mesh } {
  const g = k.group(TABLE.x, 0, TABLE.z)
  k.lathe([[0.0, 0.0], [0.22, 0.0], [0.2, 0.04], [0.07, 0.08], [0.05, 0.3], [0.07, 0.5], [0.05, 0.68], [0.0, 0.7]], M.walnutD, 0, 0, 0, { parent: g })
  k.cyl(TABLE.r, TABLE.r, 0.03, M.walnut, 0, TABLE.h - 0.03, 0, { parent: g, seg: 28 })
  k.cyl(TABLE.r + 0.04, TABLE.r + 0.04, 0.008, M.plush, 0, TABLE.h, 0, { parent: g, seg: 28 })
  const skirt = new THREE.Mesh(new THREE.CylinderGeometry(TABLE.r + 0.045, TABLE.r + 0.08, 0.26, 28, 1, true), k.mat('#2e4a34', { rough: 1, side: THREE.DoubleSide }))
  skirt.position.y = TABLE.h - 0.12
  skirt.castShadow = true
  g.add(skirt)
  const fringe = new THREE.Mesh(new THREE.CylinderGeometry(TABLE.r + 0.082, TABLE.r + 0.086, 0.07, 28, 1, true), k.mat('#8a7a3a', { rough: 1, side: THREE.DoubleSide }))
  fringe.position.y = TABLE.h - 0.28
  g.add(fringe)
  // ваза с бумажными цветами
  k.lathe([[0.0, 0.0], [0.05, 0.0], [0.07, 0.08], [0.04, 0.18], [0.05, 0.22], [0.0, 0.22]], k.mat('#d8d0c0', { rough: 0.3 }), 0.18, TABLE.h + 0.008, -0.18, { parent: g })
  const petal = [k.mat('#c8321f', { rough: 0.8 }), k.mat('#f0e8d8', { rough: 0.8 }), k.mat('#d8a040', { rough: 0.8 })]
  for (let i = 0; i < 6; i++) {
    const a = i * 1.1
    const tip: V3 = [0.18 + Math.cos(a) * 0.08, TABLE.h + 0.38 + (i % 2) * 0.06, -0.18 + Math.sin(a) * 0.07]
    rod(k, [0.18, TABLE.h + 0.2, -0.18], tip, 0.004, k.mat('#4a6a3a', { rough: 0.9 }), g, 4)
    k.ball(0.035, petal[i % 3], tip[0], tip[1], tip[2], { parent: g, seg: 8 })
  }
  k.bake(g)
  // абажур: красный шёлк, бахрома, лампочка
  const ag = k.group(TABLE.x, 2.42, TABLE.z)
  rod(k, [0, 0.4, 0], [0, H - 2.42, 0], 0.006, M.black, ag, 4)
  const shade = new THREE.MeshStandardMaterial({ color: '#c8321f', roughness: 0.8, emissive: new THREE.Color('#ff7a3a'), emissiveIntensity: 0, side: THREE.DoubleSide })
  const sh = new THREE.Mesh(new THREE.LatheGeometry([new THREE.Vector2(0.09, 0.42), new THREE.Vector2(0.16, 0.36), new THREE.Vector2(0.3, 0.2), new THREE.Vector2(0.42, 0.04), new THREE.Vector2(0.44, 0.0)], 24), shade)
  sh.castShadow = true
  ag.add(sh)
  const fr = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.46, 0.1, 24, 1, true), k.mat('#8a2418', { rough: 1, side: THREE.DoubleSide }))
  fr.position.y = -0.05
  ag.add(fr)
  const bulb = k.ball(0.04, k.glow('#fff0c8'), 0, 0.16, 0, { parent: ag, seg: 10, cast: false })
  bulb.visible = false
  const light = new THREE.PointLight('#ffb070', 0, 9, 1.4)
  light.position.set(TABLE.x, 2.5, TABLE.z)
  k.root.add(light)
  return { shade, light, bulb }
}

/** Кинооткрыточки гроздьями и куколки на гвоздиках. */
function walls(k: Kit, M: Mats): void {
  const card = (key: string, n: number) => new THREE.MeshStandardMaterial({ map: cardsTex(key, n), roughness: 0.8, alphaTest: 0.5 })
  // над туалетным столиком, над письменным столом, над гардеробом, над гобеленом, у окна
  k.plane(1.0, 0.75, card('a', 13), DRESSER.x, 1.88, WB + 0.004)
  k.plane(0.9, 0.62, card('b', 10), DESK.x + 0.05, 1.76, WB + 0.004)
  k.plane(1.2, 0.62, card('c', 12), WL + 0.004, 2.78, (WARD.z0 + WARD.z1) / 2, { ry: 90 })
  k.plane(1.6, 0.5, card('d', 13), WR - 0.004, 2.42, (OTT.z0 + OTT.z1) / 2, { ry: -90 })
  k.plane(0.5, 0.9, card('e', 6), WIN.x0 - 0.42, 2.12, WB + 0.004)
  k.plane(0.6, 0.46, card('f', 6), WR - 0.004, 1.62, 0.0, { ry: -90 })
  // куколки — Пьеро, барышни в розовом и в голубом — на ленточках
  const dollTpl = (color: string, white: boolean) => (g: THREE.Group, kk: Kit) => {
    const dress = kk.mat(color, { rough: 0.85 })
    const skin = kk.mat('#efe0cc', { rough: 0.6 })
    kk.lathe([[0.0, 0.0], [0.07, 0.0], [0.05, 0.08], [0.03, 0.15], [0.0, 0.16]], dress, 0, -0.2, 0, { parent: g })
    kk.ball(0.038, skin, 0, -0.01, 0, { parent: g, seg: 10 })
    kk.ball(0.04, kk.mat(white ? '#f4f0e8' : '#3a2a1e', { rough: 0.7 }), 0, 0.005, -0.006, { parent: g, seg: 8, scale: [1.02, 0.7, 1.02] })
    if (white) kk.cyl(0.02, 0.035, 0.06, kk.mat('#1c1915', { rough: 0.6 }), 0, 0.02, 0, { parent: g, seg: 8 })
    for (const s of [-1, 1]) {
      rod(kk, [s * 0.03, -0.06, 0], [s * 0.11, -0.14, 0.01], 0.009, dress, g, 5)
      rod(kk, [s * 0.025, -0.2, 0], [s * 0.035, -0.32, 0.02], 0.01, white ? dress : skin, g, 5)
    }
    rod(kk, [0, 0.03, 0], [0, 0.12, -0.01], 0.002, kk.mat('#c8321f', { rough: 0.8 }), g, 3)
  }
  const back: P2[] = [
    [WIN.x0 - 0.12, 2.42],
    [WIN.x1 + 0.12, 2.3],
    [-2.13, 2.44],
  ]
  const kinds = [dollTpl('#f2eee6', true), dollTpl('#d88a98', false), dollTpl('#7a9ac8', false)]
  const places: { kind: number; x: number; y: number; z: number; turn: number }[] = [
    { kind: 0, x: back[0][0], y: back[0][1], z: WB + 0.05, turn: 0 },
    { kind: 1, x: back[1][0], y: back[1][1], z: WB + 0.05, turn: 0 },
    { kind: 2, x: back[2][0], y: back[2][1], z: WB + 0.05, turn: 0 },
    { kind: 1, x: WR - 0.05, y: 1.95, z: -0.42, turn: -90 },
    { kind: 0, x: WR - 0.05, y: 2.0, z: -3.0, turn: -90 },
    { kind: 2, x: WL + 0.05, y: 2.15, z: -0.86 - 0.42, turn: 90 },
  ]
  kinds.forEach((tpl, i) =>
    stamp(
      k,
      `ell-doll-${i}`,
      tpl,
      places.filter((p) => p.kind === i).map((p) => ({ x: p.x, y: p.y, z: p.z, turn: p.turn })),
      k.root,
      { cast: false },
    ),
  )
  // гвоздики
  for (const p of places) k.ball(0.008, M.brass, p.x - (p.turn === -90 ? -0.03 : p.turn === 90 ? 0.03 : 0), p.y + 0.12, p.z - (p.turn === 0 ? 0.03 : 0), { cast: false, seg: 5 })
  // ковёр под столом
  const rug = k.plane(2.5, 1.8, M.rug, TABLE.x, 0.004, TABLE.z + 0.35, { rx: -90 })
  rug.receiveShadow = true
}

// ───────────── реквизит в руках ─────────────

/** Ситечко: позолоченная чашечка с сеточкой и ручкой. */
function sitechko(k: Kit, parent: THREE.Object3D): { g: THREE.Group; glint: THREE.Sprite } {
  const g = k.group(0, 0, 0, { parent })
  const gold = new THREE.MeshStandardMaterial({ color: '#f2cc66', roughness: 0.25, metalness: 0.5, emissive: new THREE.Color('#7a5a14'), emissiveIntensity: 0.35 })
  const cup = new THREE.Mesh(new THREE.SphereGeometry(0.04, 16, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), gold)
  cup.castShadow = true
  g.add(cup)
  const mesh = new THREE.Mesh(new THREE.CircleGeometry(0.039, 16), k.mat('#8a7040', { rough: 0.5, metal: 0.6, side: THREE.DoubleSide }))
  mesh.rotation.x = -Math.PI / 2
  mesh.position.y = -0.004
  g.add(mesh)
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.041, 0.0035, 6, 20), gold)
  rim.rotation.x = Math.PI / 2
  g.add(rim)
  rod(k, [0.04, 0, 0], [0.13, 0.008, 0], 0.004, gold, g, 5)
  k.ball(0.007, gold, 0.135, 0.009, 0, { parent: g, seg: 6 })
  const glint = glintSprite(g, 0.0, 0.01, 0.03, 0.25)
  return { g, glint }
}

/** Портфель-сундук: раздутый кожаный портфель с ремнями. */
function portfel(k: Kit, parent: THREE.Object3D): THREE.Group {
  const g = k.group(0, 0, 0, { parent })
  const leather = k.mat('#5a3a24', { rough: 0.6 })
  soft(k, 0.44, 0.32, 0.17, 0.05, leather, 0, -0.38, 0, g)
  for (const s of [-1, 1]) k.box(0.035, 0.33, 0.18, k.mat('#2a1e16', { rough: 0.6 }), s * 0.12, -0.385, 0, { parent: g })
  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.01, 5, 12, Math.PI), leather)
  handle.position.y = -0.07
  g.add(handle)
  for (const s of [-1, 1]) k.box(0.03, 0.025, 0.012, k.mat('#c9a24a', { rough: 0.3, metal: 0.8 }), s * 0.12, -0.15, 0.09, { parent: g, cast: false })
  return g
}

/** Узел и сапоги, завёрнутые в газету. */
function bundleSet(k: Kit, hand: THREE.Object3D, arm: THREE.Object3D): { knot: THREE.Group; boots: THREE.Group } {
  const knot = k.group(0, -0.05, 0.02, { parent: hand })
  const m = k.mat('#8a6a5a', { rough: 1 })
  k.ball(0.22, m, 0, -0.26, 0, { parent: knot, scale: [1.15, 0.85, 0.95] })
  k.ball(0.07, m, 0, -0.03, 0, { parent: knot, scale: [1.4, 0.8, 0.8] })
  for (const a of [-1, 1]) k.box(0.05, 0.1, 0.03, m, a * 0.06, -0.02, 0, { parent: knot, rz: a * 40 })
  const boots = k.group(0, -0.12, 0.09, { parent: arm, rx: -70 })
  const news = k.mat('#ffffff', { map: newsTex(), rough: 0.9 })
  soft(k, 0.16, 0.42, 0.22, 0.06, news, 0, -0.1, 0, boots)
  return { knot, boots }
}

// ───────────── люди ─────────────

interface Spot {
  x: number
  z: number
  turn: number
  pose?: Pose
  /** Войти из-за двери (с площадки). */
  enter?: boolean
  /** Уйти за дверь. */
  exit?: boolean
  /** Кадр говорящего вместо расчётного. */
  frame?: View3D
  /** Что в руках. */
  hold?: 'portfel' | 'pail' | 'money' | 'bundle' | 'chairB' | 'chairA' | 'sito' | 'mag'
  /** Облик (у Фимы: w — зимний). */
  look?: string
}

const STAND: Pose = { legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], sit: false, lean: 0, twist: 0, bow: 0, head: [0, 0, 0], armL: ARMS.down, armR: ARMS.down }
const SITP = (seat: number, more: Pose = {}): Pose => ({ ...STAND, sit: true, seat, legL: [88, 6, 86, 0], legR: [88, 6, 86, 0], armL: ARMS.lap, armR: ARMS.lap, ...more })

/** Руки. */
const HIP: Arm = [-15, 45, 100, -90]
const UP: Arm = [138, 26, 34, 0]
const CLASP: Arm = [26, -18, 120, -72]
const FACE: Arm = [64, -22, 140, -44]
const POINT: Arm = [94, -6, 14, 0]
const WAG: Arm = [118, -10, 56, 0]
const OFFER: Arm = [72, -6, 26, 40]
const SHRUG: Arm = [18, 34, 84, 66]
const WIDE: Arm = [74, 58, 14, 0]
const ROUND: Arm = [56, 40, 56, -24]
const FIST: Arm = [150, 8, 70, 0]
const BECKON: Arm = [96, -12, 108, 0]
const CARRY: Arm = [62, -10, 40, -10]
const EYES: Arm = [72, -26, 146, -40]
const MONEY: Arm = [62, -10, 30, 10]

/** Эллочка — по флагу ella; «словарь» — пантомима у стола. */
const PANTO: P2 = [0.15, -0.18]
const panto = (pose: Pose): Spot => ({ x: PANTO[0], z: PANTO[1], turn: 6, pose: { ...STAND, ...pose } })
const ELLA_AT: Record<string, Spot> = {
  '': { x: 0.12, z: -0.3, turn: 10, pose: STAND },
  mirror: { x: -1.72, z: -2.18, turn: -96, pose: { ...STAND, head: [0, -4, 6], armL: HIP, armR: ARMS.down } },
  try: { x: -1.72, z: -2.18, turn: -84, pose: { ...STAND, head: [-10, -6, 10], armL: HIP, armR: HIP, twist: -14 } },
  journal: { x: 0.3, z: -2.42, turn: 4, pose: { ...STAND, bow: 22, head: [0, 26, 0], armL: [38, -8, 40, -20], armR: [38, -8, 40, -20] } },
  admire: { x: -1.3, z: -0.42, turn: -70, pose: { ...STAND, head: [0, -2, 8], armL: CLASP, armR: CLASP } },
  chairs: { x: 0.36, z: -0.38, turn: 160, pose: { ...STAND, bow: 8, head: [0, 12, 0], armL: HIP, armR: [40, -10, 40, -10] } },
  sit: { x: CH_A.x, z: CH_A.z, turn: CH_A.turn, pose: SITP(SEAT, { head: [0, -4, 6], lean: 2 }) },
  sitfima: { x: CH_A_FIMA.x, z: CH_A_FIMA.z, turn: CH_A_FIMA.turn, pose: SITP(SEAT, { head: [0, 0, 4] }) },
  ostap: { x: 0.52, z: -0.42, turn: -74, pose: { ...STAND, head: [0, -6, 8], armL: HIP, armR: ARMS.down } },
  coy: { x: 0.52, z: -0.42, turn: -66, pose: { ...STAND, head: [0, -2, 14], armL: CLASP, armR: HIP, twist: 10 } },
  moan: { x: 0.52, z: -0.42, turn: -70, pose: { ...STAND, bow: 4, head: [0, -8, 10], armL: CLASP, armR: CLASP } },
  door: { x: -1.95, z: -0.42, turn: 60, pose: { ...STAND, armL: HIP } },
  // словарь
  hamite: panto({ head: [0, -10, 6], armL: HIP, armR: HIP, lean: 2 }),
  hoho: panto({ head: [0, -14, 0], armL: UP, armR: UP, bow: -4 }),
  znam: panto({ head: [0, -6, 10], armL: CLASP, armR: CLASP }),
  mrach: panto({ head: [0, 18, 0], bow: 6, armL: ARMS.crossed, armR: ARMS.crossedB }),
  mrak: panto({ head: [0, -12, -8], armR: FACE, armL: ARMS.down, lean: -3 }),
  zhut: panto({ head: [0, 6, 0], bow: 4, armL: FACE, armR: FACE }),
  parn: panto({ head: [0, -4, 12], armR: POINT, armL: HIP, twist: 10 }),
  zhit: panto({ head: [0, -8, -6], armR: WAG, armL: HIP }),
  rebenka: panto({ head: [0, -12, 0], armR: FIST, armL: HIP }),
  kras: panto({ head: [0, -16, 0], armL: WIDE, armR: WIDE, bow: -5 }),
  tolst: panto({ head: [0, -4, 0], armL: ROUND, armR: ROUND }),
  izv: { x: PANTO[0], z: PANTO[1], turn: 40, pose: { ...STAND, head: [-20, -6, 6], armR: POINT, armL: HIP } },
  taxo: panto({ head: [0, -4, 14], armR: BECKON, armL: HIP, twist: 16 }),
  spina: panto({ head: [0, 6, 12], bow: 10, armR: POINT, armL: CLASP }),
  podum: panto({ head: [0, -8, 16], armL: SHRUG, armR: SHRUG }),
  ulya: panto({ head: [0, 6, 18], armR: FACE, armL: CLASP }),
  ogo: panto({ head: [0, -12, 0], armL: [110, 30, 64, 0], armR: [110, 30, 64, 0], lean: -4 }),
}
const ERNEST_AT: Record<string, Spot> = {
  stand: { x: 0.95, z: -0.42, turn: -24, pose: { ...STAND, head: [0, 10, 0] } },
  desk: { x: DCHAIR.x, z: DCHAIR.z, turn: 180, pose: SITP(0.46, { bow: 14, head: [0, 20, 0], armL: [46, -10, 62, -28], armR: [46, -10, 62, -28] }) },
  sad: { x: DCHAIR.x, z: DCHAIR.z, turn: 180, pose: SITP(0.46, { bow: 24, head: [0, 34, 0], armL: ARMS.lap, armR: [60, -20, 130, -40] }) },
  primus: { x: STOOL.x - 0.04, z: STOOL.z - 0.64, turn: 0, pose: { ...STAND, bow: 24, head: [0, 26, 0], armR: [52, -6, 36, -10], armL: [40, 8, 50, -10] } },
  trash: { x: -1.5, z: 0.22, turn: -92, pose: { ...STAND, armR: ARMS.down, armL: ARMS.down }, hold: 'pail' },
  money: { x: -0.62, z: -0.2, turn: 66, pose: { ...STAND, armR: MONEY, head: [0, 6, 0] }, hold: 'money' },
  enter: { x: -2.45, z: -0.08, turn: 96, pose: { ...STAND, armR: ARMS.down }, enter: true, hold: 'portfel' },
  in: { x: -1.3, z: -0.25, turn: 62, pose: { ...STAND, head: [0, 4, 0] } },
  angry: { x: -1.3, z: -0.25, turn: 62, pose: { ...STAND, armL: [74, -10, 40, 0], armR: [80, -14, 30, 10], head: [0, -6, 0] } },
  plead: { x: -1.3, z: -0.25, turn: 62, pose: { ...STAND, armL: OFFER, armR: OFFER, head: [0, 4, -6] } },
  out: { x: -2.4, z: -0.08, turn: -90, exit: true },
  back: { x: -0.95, z: -0.12, turn: 50, pose: { ...STAND, armR: POINT, head: [10, 0, 0] }, enter: true },
  bundle: { x: -1.75, z: -0.2, turn: -84, pose: { ...STAND, armL: ARMS.down, armR: [24, -10, 76, -40] }, hold: 'bundle' },
  gone: { x: -2.4, z: -0.08, turn: -90, exit: true, hold: 'bundle' },
}
const DVORNIK_AT: Record<string, Spot> = {
  in: { x: -1.62, z: 0.34, turn: 60, pose: { ...STAND, armL: ARMS.down, armR: ARMS.down }, enter: true },
  chair: { x: -2.4, z: -0.1, turn: -90, pose: { ...STAND, armL: CARRY, armR: CARRY }, exit: true, hold: 'chairB' },
}
const FIMA_AT: Record<string, Spot> = {
  enter: { x: -2.4, z: -0.1, turn: 100, pose: { ...STAND, armR: CLASP, armL: [30, -16, 100, -60] }, enter: true, look: 'w', hold: 'mag' },
  sitw: { x: WR - 0.44, z: -1.5, turn: -98, pose: SITP(OTT.h + 0.02, { head: [0, 4, 0] }), look: 'w' },
  sit: { x: WR - 0.44, z: -1.5, turn: -98, pose: SITP(OTT.h + 0.02, { head: [0, 2, 0] }) },
  talk: { x: WR - 0.44, z: -1.5, turn: -98, pose: SITP(OTT.h + 0.02, { bow: 16, head: [0, 24, 0], armL: [40, 20, 70, 0], armR: [40, 20, 70, 0] }) },
}
const OSTAP_AT: Record<string, Spot> = {
  in: { x: -1.9, z: -0.02, turn: 96, pose: { ...STAND }, enter: true },
  blind: { x: -2.22, z: 0.02, turn: 92, pose: { ...STAND, lean: -4, bow: -6, head: [0, -10, 0], armR: EYES, armL: [40, 30, 20, 0] } },
  talk: { x: -0.86, z: -0.2, turn: 80, pose: { ...STAND, armR: OFFER, head: [0, 2, 0] } },
  flatter: { x: -0.86, z: -0.2, turn: 80, pose: { ...STAND, armL: WIDE, armR: WIDE, head: [0, -6, 0] } },
  sito: { x: -0.56, z: -0.34, turn: 80, pose: { ...STAND, armR: [86, -12, 18, 0], head: [0, 6, 0] }, hold: 'sito' },
  chair: { x: -0.9, z: -0.3, turn: 80, pose: { ...STAND, bow: 24, armL: [20, 10, 30, 0], armR: [56, -10, 40, 0], head: [0, 10, 0] }, hold: 'chairA' },
  bow: { x: -1.6, z: -0.12, turn: 80, pose: { ...STAND, bow: 32, armL: [30, 10, 40, 0], armR: [56, -10, 40, 0], head: [0, 14, 0] }, hold: 'chairA' },
}
/** Точка за дверью, на площадке. */
const OUTSIDE: P2 = [XL - 0.9, (DOOR.z0 + DOOR.z1) / 2]
const THRESH: P2 = [X0 + 0.4, (DOOR.z0 + DOOR.z1) / 2]

interface Role {
  id: string
  talk?: string
  table: Record<string, Spot>
  dolls: Record<string, Doll>
  cur: string
  curLook: string
  seq: number
  spot: Spot | null
  doll: Doll | null
}

function people(
  k: Kit,
  P: {
    views: Record<string, View3D>
    chairA: GambsParts & { group: THREE.Group }
    chairB: GambsParts & { group: THREE.Group }
    pail: THREE.Group
    portfelBed: THREE.Object3D
    magMat: THREE.Material
  },
): { sitoGlint: THREE.Sprite; sitoTable: THREE.Group } {
  const mk = (look: DollLook, sp: Spot) => {
    const d = doll(k, look, sp.x, sp.z, { ...STAND, ...(sp.pose ?? {}), turn: sp.turn })
    d.root.visible = false
    return d
  }
  const base0 = ELLA_AT['']
  const ella: Role = {
    id: 'ella',
    talk: 'ellochka',
    table: ELLA_AT,
    dolls: { '': mk(ELLOCHKA, base0), kosa: mk(ELLOCHKA_KOSA, base0), red: mk(ELLOCHKA_RED, base0) },
    cur: '?',
    curLook: '',
    seq: 0,
    spot: null,
    doll: null,
  }
  const ernest: Role = { id: 'ernest', talk: 'ernest', table: ERNEST_AT, dolls: { '': mk(ERNEST, ERNEST_AT.in) }, cur: '?', curLook: '', seq: 0, spot: null, doll: null }
  const dvornik: Role = { id: 'dvornik', table: DVORNIK_AT, dolls: { '': mk(DVORNIK_V, DVORNIK_AT.in) }, cur: '?', curLook: '', seq: 0, spot: null, doll: null }
  const fima: Role = { id: 'fima', talk: 'fima', table: FIMA_AT, dolls: { '': mk(FIMA, FIMA_AT.sit), w: mk(FIMA_WINTER, FIMA_AT.enter) }, cur: '?', curLook: '', seq: 0, spot: null, doll: null }
  const ostap: Role = { id: 'ostap', talk: 'ostap', table: OSTAP_AT, dolls: { '': mk(OSTAP_DANDY, OSTAP_AT.in) }, cur: '?', curLook: '', seq: 0, spot: null, doll: null }
  const roles = [ella, ernest, dvornik, fima, ostap]
  for (const r of roles) if (r.talk) for (const d of Object.values(r.dolls)) k.talker(r.talk, d)
  if (import.meta.env.DEV) (window as unknown as { __ell: unknown }).__ell = { roles, views: P.views }

  // ── коса на голове Эллочки четыре года назад ──
  {
    const d = ella.dolls.kosa
    const s = d.h / 1.75
    const pts: V3[] = []
    for (let i = 0; i <= 10; i++) {
      const t = i / 10
      pts.push([Math.sin(t * 5) * 0.008, 0.02 - t * 0.36, -0.13 - Math.sin(t * Math.PI) * 0.03 + t * 0.03])
    }
    const braid = k.group(0, 0, 0, { parent: d.head })
    braid.scale.setScalar(s)
    taper(k, pts, (t) => 0.034 - t * 0.016, k.mat('#16120f', { rough: 0.6 }), { parent: braid, seg: 30, sides: 7 })
    for (let i = 1; i < 10; i++) k.ball(0.026 - i * 0.0015, k.mat('#221a14', { rough: 0.6 }), pts[i][0], pts[i][1], pts[i][2] - 0.004, { parent: braid, seg: 7, scale: [1.1, 0.75, 0.9] })
    k.box(0.05, 0.02, 0.012, k.mat('#c8321f', { rough: 0.7 }), 0, -0.34, -0.11, { parent: braid })
  }

  // ── реквизит в руках ──
  const ern = ernest.dolls['']
  const s = ern.h / 1.75
  const portfelHand = portfel(k, ern.armR.c)
  portfelHand.position.set(0, -0.04 * s, 0.03 * s)
  const pailHand = P.pail
  ern.armL.c.add(pailHand)
  pailHand.position.set(0, -0.04, 0.02)
  const money = k.group(0, -0.08, 0.05, { parent: ern.armR.c })
  for (let i = 0; i < 3; i++) k.box(0.13, 0.002, 0.065, k.mat(i % 2 ? '#a8b088' : '#c8b490', { rough: 0.9 }), 0, -i * 0.004, i * 0.01, { parent: money, rz: 80, cast: false })
  const bund = bundleSet(k, ern.armL.c, ern.armR.b)
  // ситечко держит за ручку чашечкой вверх — крупнее, чтобы «сверкало» и на телефоне
  const sitoHand = sitechko(k, ostap.dolls[''].armR.c)
  sitoHand.g.position.set(0.0, -0.1, 0.1)
  sitoHand.g.rotation.set(Math.PI / 2, 0, Math.PI / 2)
  sitoHand.g.scale.setScalar(1.5)
  const sitoTable = sitechko(k, k.root)
  sitoTable.g.position.set(TABLE.x + 0.18, TABLE.h + 0.05, TABLE.z + 0.28)
  sitoTable.g.rotation.set(0, 0.6, 0)
  sitoTable.glint.visible = false
  // журнал прижат к груди
  const magHand = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.31), P.magMat)
  {
    const fs = fima.dolls.w.h / 1.75
    magHand.position.set(0.02 * fs, 0.24 * fs, 0.15 * fs)
    magHand.rotation.set(-0.12, 0, 0.12)
    fima.dolls.w.torso.add(magHand)
  }

  const props = { portfelHand, pailHand, money, bund, sitoHand }
  const holdFor = (r: Role) => (r.spot?.hold ?? '') as string
  const applyHolds = () => {
    const eh = ernest.spot ? holdFor(ernest) : ''
    props.portfelHand.visible = eh === 'portfel'
    props.pailHand.visible = eh === 'pail'
    props.money.visible = eh === 'money'
    props.bund.knot.visible = props.bund.boots.visible = eh === 'bundle'
    props.sitoHand.g.visible = ostap.spot ? holdFor(ostap) === 'sito' : false
    magHand.visible = fima.spot ? holdFor(fima) === 'mag' : false
    // портфель лежит на постели, пока инженер дома
    P.portfelBed.visible = !!ernest.spot && ['in', 'angry', 'plead', 'out', 'back'].includes(ernest.cur)
  }

  // стулья: на месте, в руках у дворника, в руках у Остапа
  const chairHome = (c: GambsParts & { group: THREE.Group }, x: number, z: number, turn: number) => {
    k.root.add(c.group)
    c.group.position.set(x, 0, z)
    c.group.rotation.set(0, turn * D2R, 0)
  }
  const chairCarry = (c: GambsParts & { group: THREE.Group }, d: Doll, front: boolean) => {
    d.root.add(c.group)
    if (front) {
      c.group.position.set(0, 0.62, 0.38)
      c.group.rotation.set(0, Math.PI, 0)
    } else {
      c.group.position.set(-0.36, 0.08, 0.12)
      c.group.rotation.set(0, Math.PI * 0.5, 0.08)
    }
  }

  const go = (r: Role, key: string, look: string, instant: boolean) => {
    // без флага — место по умолчанию (есть только у Эллочки: у стола); 0 — нет в комнате
    const sp = key === '0' ? null : (r.table[key] ?? null)
    const wantLook = sp?.look ?? look
    if (key === r.cur && wantLook === r.curLook) return
    const prevDoll = r.doll
    const wasVisible = !!prevDoll && prevDoll.root.visible && !!r.spot
    r.cur = key
    r.curLook = wantLook
    r.spot = sp
    const my = ++r.seq
    const d = sp ? (r.dolls[wantLook] ?? r.dolls['']) : null
    for (const x of Object.values(r.dolls)) if (x !== d) x.root.visible = false
    r.doll = d
    if (!sp || !d) return
    const pose: Pose = { ...STAND, ...(sp.pose ?? {}) }
    const arrive = () => {
      if (r.seq !== my) return
      void d.pose({ ...pose, turn: sp.turn }, 0.5)
    }
    const sameDoll = d === prevDoll && wasVisible
    d.root.visible = true
    if (sp.exit) {
      // уйти за дверь: от порога на площадку — и пропасть
      if (instant || !sameDoll) {
        d.root.visible = false
        return
      }
      d.set({ ...STAND, ...(sp.pose ?? {}), turn: d.v.turn, sit: false })
      void d.walkTo(THRESH[0], THRESH[1], 1.1).then(() => {
        if (r.seq !== my) return
        return d.walkTo(OUTSIDE[0], OUTSIDE[1], 1.1).then(() => {
          if (r.seq === my) d.root.visible = false
        })
      })
      return
    }
    if (instant) {
      d.place(sp.x, sp.z, sp.turn)
      d.set({ ...pose, turn: sp.turn })
      return
    }
    if (sameDoll) {
      // в той же комнате — подойти (сидевший сперва встаёт)
      if (Math.hypot(d.root.position.x - sp.x, d.root.position.z - sp.z) < 0.15) {
        arrive()
        return
      }
      void d.pose({ ...STAND, turn: d.v.turn }, 0.3).then(() => {
        if (r.seq !== my) return
        return d.walkTo(sp.x, sp.z, 0.9).then(arrive)
      })
      return
    }
    if (sp.enter && !sameDoll) {
      // войти с площадки
      d.place(OUTSIDE[0], OUTSIDE[1], 90)
      d.set({ ...STAND, ...(sp.pose ?? {}), sit: false, turn: 90 })
      void d.walkTo(THRESH[0], THRESH[1], 1.0).then(() => {
        if (r.seq !== my) return
        return d.walkTo(sp.x, sp.z, 0.9).then(arrive)
      })
      return
    }
    d.place(sp.x, sp.z, sp.turn)
    d.set({ ...pose, turn: sp.turn })
  }

  // кадры говорящих: говорящий и собеседник рядом
  const frameSpeakers = () => {
    for (const r of roles) {
      if (!r.talk || !r.spot || !r.doll) continue
      const sp = r.spot
      if (sp.frame) {
        P.views[r.talk] = sp.frame
        continue
      }
      const others = roles.filter((o) => o !== r && o.spot && o.doll && !o.spot.exit && Math.hypot(o.spot.x - sp.x, o.spot.z - sp.z) < 3.2)
      let cx = sp.x
      let cz = sp.z
      let span = 0
      for (const o of others) {
        cx += (o.spot!.x - sp.x) * 0.32
        cz += (o.spot!.z - sp.z) * 0.32
        span = Math.max(span, Math.hypot(o.spot!.x - sp.x, o.spot!.z - sp.z))
      }
      const sit = !!sp.pose?.sit
      const w = Math.max(1.9, span * 1.15 + 1.25)
      P.views[r.talk] = { at: [cx, sit ? 0.88 : 1.12, cz + 0.1], w, h: w * 0.8, yaw: Math.max(-28, Math.min(28, (cx - 0.3) * -5)), pitch: sit ? 8 : 5 }
    }
  }

  let first = true
  k.flagHooks.push((f: Flags) => {
    const instant = first || (import.meta.env.DEV && !!(window as unknown as { __ellNoWalk?: boolean }).__ellNoWalk)
    first = false
    go(ella, f.ella ?? '', f.look ?? '', instant)
    go(ernest, f.ernest ?? '', '', instant)
    go(dvornik, f.dvornik ?? '', '', instant)
    go(fima, f.fima ?? '', '', instant)
    go(ostap, f.ostap ?? '', '', instant)
    applyHolds()
    // стулья Гамбса
    const n = f.era === 'past' ? 0 : Number(f.chairs ?? 0)
    const aCarry = ostap.spot?.hold === 'chairA'
    const bCarry = dvornik.spot?.hold === 'chairB'
    if (aCarry && ostap.doll) chairCarry(P.chairA, ostap.doll, false)
    else if (f.chairA === 'fima') chairHome(P.chairA, CH_A_FIMA.x, CH_A_FIMA.z, CH_A_FIMA.turn)
    else chairHome(P.chairA, CH_A.x, CH_A.z, CH_A.turn)
    if (bCarry && dvornik.doll) chairCarry(P.chairB, dvornik.doll, true)
    else chairHome(P.chairB, CH_B.x, CH_B.z, CH_B.turn)
    P.chairA.group.visible = n >= 1 || aCarry
    P.chairB.group.visible = n >= 2 || bCarry
    frameSpeakers()
  })

  // пантомима «Кр-р-расота!» — кружится; тихий стон — покачивается
  k.anim((t) => {
    const d = ella.doll
    if (!d || !d.root.visible) return
    if (ella.cur === 'kras') d.v.turn = 6 + Math.sin(t * 1.6) * 40
    if (ella.cur === 'moan') d.v.bow = 4 + Math.sin(t * 2.2) * 3
  })
  return { sitoGlint: sitoHand.glint, sitoTable: sitoTable.g }
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  day: {
    sky: ['#a8b8c0', '#dcdcc8', '#efe6cc'],
    sun: { dir: [-0.22, 0.62, -0.75], color: '#fff0d6', power: 3.4 },
    hemi: { sky: '#f2e6cc', ground: '#6a5038', power: 1.25 },
    fog: { color: '#e6dcc4', density: 0.002 },
    exposure: 1.18,
    sat: 0.44,
    ink: '#22160c',
    paper: '#f2e2c0',
    vignette: 0.44,
  },
  morning: {
    sky: ['#b8c8d0', '#e8e4d0', '#f6ecd0'],
    sun: { dir: [0.21, 0.4, -0.89], color: '#ffe8bc', power: 5.2 },
    hemi: { sky: '#f4e8d0', ground: '#6a5038', power: 1.1 },
    fog: { color: '#ece2c8', density: 0.002 },
    exposure: 1.18,
    sat: 0.46,
    ink: '#22160c',
    paper: '#f4e4c2',
    vignette: 0.42,
  },
  evening: {
    sky: ['#8a90a0', '#d8b890', '#f0c890'],
    sun: { dir: [-0.5, 0.3, -0.81], color: '#ffc88a', power: 3.0 },
    hemi: { sky: '#e8d0b0', ground: '#5a4030', power: 1.05 },
    fog: { color: '#e0c8a8', density: 0.002 },
    exposure: 1.16,
    sat: 0.46,
    ink: '#24160c',
    paper: '#f0dcb8',
    vignette: 0.46,
  },
  night: {
    sky: ['#0e1420', '#1a2232', '#2a3242'],
    sun: { dir: [0.3, 0.6, -0.74], color: '#8aa0c8', power: 0.25 },
    hemi: { sky: '#6a5a4a', ground: '#2a1e16', power: 0.5 },
    fog: { color: '#2a2420', density: 0.002 },
    exposure: 1.3,
    sat: 0.5,
    lit: true,
    ink: '#1a1008',
    paper: '#eed8b0',
    vignette: 0.55,
  },
  winter: {
    sky: ['#0c1424', '#1a2840', '#2a3a58'],
    sun: { dir: [0.3, 0.6, -0.74], color: '#9ab0d8', power: 0.3 },
    hemi: { sky: '#6a5a4a', ground: '#2a1e16', power: 0.55 },
    fog: { color: '#2a2a30', density: 0.002 },
    exposure: 1.3,
    sat: 0.46,
    lit: true,
    ink: '#160e08',
    paper: '#ecd8b4',
    vignette: 0.55,
  },
  frost: {
    sky: ['#c0ccd8', '#e2e6ea', '#f2f2ee'],
    sun: { dir: [0.18, 0.32, -0.93], color: '#fff2e0', power: 3.2 },
    hemi: { sky: '#e8ecf0', ground: '#6a5a4a', power: 1.2 },
    fog: { color: '#e8e8e4', density: 0.002 },
    exposure: 1.16,
    sat: 0.4,
    ink: '#1e1814',
    paper: '#f0e6d0',
    vignette: 0.44,
  },
}

// ───────────── виды ─────────────

const views: Record<string, View3D> = {
  wide: { at: [0.0, 1.5, -1.4], w: 7.6, h: 5.0, pitch: 6 },
  room: { at: [0.1, 1.4, -1.6], w: 6.4, h: 4.2, pitch: 7 },
  // предметы
  photos: { at: [-2.13, 1.78, WB + 0.4], w: 1.7, h: 1.1, pitch: 2 },
  mirror: { at: [-2.0, 1.35, -2.0], w: 2.6, h: 2.3, yaw: 34, pitch: 4 },
  desk: { at: [DESK.x - 0.1, 1.05, DESK_Z + 0.6], w: 2.4, h: 1.9, yaw: -16, pitch: 10 },
  corner: { at: [2.7, 0.9, 0.4], w: 2.0, h: 2.0, yaw: -24, pitch: 10 },
  primus: { at: [STOOL.x - 0.05, 0.85, STOOL.z], w: 0.9, h: 0.8, yaw: -30, pitch: 24 },
  door: { at: [-2.5, 1.3, -0.1], w: 3.0, h: 2.6, yaw: 40, pitch: 4 },
  journal: { at: [MAG.x, 0.85, MAG.z + 0.25], w: 1.3, h: 1.0, pitch: 34 },
  page: { at: [MAG.x, 0.76, MAG.z], w: 0.48, h: 0.44, pitch: 72 },
  dress: { at: [DUMMY.x, 0.95, DUMMY.z], w: 1.5, h: 1.9, yaw: 10, pitch: 4 },
  hooks: { at: [WL + 0.1, 1.45, HOOKS.z], w: 1.4, h: 1.2, yaw: 62, pitch: 4 },
  calendar: { at: [WL + 0.02, CAL.y - 0.18, CAL.z], w: 0.62, h: 0.56, yaw: 72, pitch: 2 },
  chairs: { at: [0.35, 0.62, -0.9], w: 2.6, h: 1.5, pitch: 12 },
  chair: { at: [CH_A.x, 0.62, CH_A.z], w: 1.4, h: 1.2, pitch: 12 },
  portfel: { at: [-2.35, 0.95, -0.05], w: 2.0, h: 1.9, yaw: 30, pitch: 6 },
  walls: { at: [1.4, 1.75, -1.9], w: 3.8, h: 2.6, yaw: -38, pitch: 3 },
  halat: { at: [0.52, 1.0, -0.42], w: 1.3, h: 1.3, yaw: -20, pitch: 6 },
  kraski: { at: [DRESSER.x + 0.22, 0.8, WB + 0.42], w: 0.6, h: 0.5, pitch: 40 },
  kosa: { at: [DRESSER.x - 0.1, 0.82, WB + 0.4], w: 0.8, h: 0.6, pitch: 34 },
  sito: { at: [-0.02, 1.28, -0.22], w: 1.6, h: 1.15, yaw: -6, pitch: 4 },
  ceiling: { at: [0.3, 3.0, -1.5], w: 3.6, h: 2.5, pitch: -26 },
  table: { at: [TABLE.x, 0.95, TABLE.z + 0.4], w: 1.6, h: 1.2, pitch: 22 },
  window: { at: [(WIN.x0 + WIN.x1) / 2, 1.8, WB + 0.5], w: 2.4, h: 2.4, pitch: 2 },
  // говорящие (пересчитываются по флагам)
  ellochka: { at: [0.12, 1.12, -0.2], w: 2.0, h: 1.6 },
  ernest: { at: [-1.3, 1.15, -0.2], w: 2.0, h: 1.6 },
  ostap: { at: [-0.9, 1.15, -0.2], w: 2.0, h: 1.6 },
  fima: { at: [WR - 0.44, 0.9, -1.5], w: 2.0, h: 1.6 },
}

export const ellochka3d: Scene3D = {
  id: 'ellochka',
  title: 'Комната Щукиных',
  fov: 30,
  shadow: { center: [0, 1.5, -1.5], size: 5.5 },
  cast: [ELLOCHKA, ELLOCHKA_KOSA, ELLOCHKA_RED, ERNEST, FIMA, FIMA_WINTER, DVORNIK_V, OSTAP_DANDY],
  defaultTime: 'day',
  times,
  build(k) {
    // ситец стульев Гамбса клонируется в chairMats — холст должен быть нарисован до клона
    ensureDrawn(chintz())
    const M = mats(k)
    shell(k, M)
    const win = windowSet(k, M)
    const leaf = doorSet(k, M)
    bed(k, M)
    const dr = dresser(k, M)
    const dk = desk(k, M)
    ottoman(k, M)
    const cn = corner(k, M)
    const wd = wardrobe(k, M)
    const hk = hooks(k, M)
    const calTex = calendar(k, M)
    const dm = dummy(k, M)
    const tb = tableSet(k, M)
    walls(k, M)
    // венский стул у письменного стола
    stamp(k, 'ell-bent', bentChairTpl(officeMats(k)), [{ x: DCHAIR.x, z: DCHAIR.z, turn: 180 }], k.root)
    // стулья Гамбса
    const CM = chairMats(k)
    const chairA = gambsChair(k, CH_A.x, CH_A.z, CH_A.turn, { mats: CM })
    const chairB = gambsChair(k, CH_B.x, CH_B.z, CH_B.turn, { mats: CM })
    // журнал мод на столе (страница перерисовывается флагом page)
    const magTex = canvasTex('ell-mag', 256, 352, magDraw('vand'))
    const magMat = new THREE.MeshStandardMaterial({ map: magTex, roughness: 0.6, side: THREE.DoubleSide })
    const magTable = k.group(MAG.x, TABLE.h + 0.012, MAG.z, { ry: -14 })
    k.box(0.27, 0.012, 0.35, M.paper, 0, 0, 0, { parent: magTable, cast: false })
    k.plane(0.26, 0.34, magMat, 0, 0.0135, 0, { parent: magTable, rx: -90 })
    // портфель-сундук на постели
    const portfelBed = k.group(-1.7, 0.6, BED.z1 - 0.35, { rx: 0, ry: 20, rz: 80 })
    portfel(k, portfelBed).position.set(0, 0.42, 0)
    const { sitoGlint, sitoTable } = people(k, { views, chairA, chairB, pail: cn.pail, portfelBed, magMat })

    // зайчики по потолку от ситечка
    const zaiM = new THREE.MeshBasicMaterial({ map: softDisc('#fff6d8', 'ell-zai'), color: '#fff0b0', transparent: true, opacity: 0.0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, toneMapped: false })
    const zai = Array.from({ length: 11 }, (_, i) => {
      const m = new THREE.Mesh(new THREE.CircleGeometry(0.16 + (i % 3) * 0.06, 18), zaiM)
      m.rotation.x = Math.PI / 2
      m.position.set(0, H - 0.035, 0)
      m.renderOrder = 2
      k.root.add(m)
      return m
    })
    // луч на тёмный угол
    const spot = new THREE.SpotLight('#ffe8b0', 0, 7, 0.55, 0.6, 1.0)
    spot.position.set(-0.3, 1.3, -0.4)
    spot.target.position.set(STOOL.x + 0.1, 0.7, STOOL.z + 0.2)
    k.root.add(spot, spot.target)
    const cornerGlow = k.plane(1.7, 1.5, new THREE.MeshBasicMaterial({ map: softDisc('#ffe8b0', 'ell-glow'), transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }), WR - 0.01, 1.0, 0.5, { ry: -90 })
    // «темный угол»: мягкая тень на стене и на полу, пока его не осветит отблеск ситечка
    const gloomM = new THREE.MeshBasicMaterial({ map: softDisc('#000000', 'ell-gloom'), transparent: true, opacity: 0.6, depthWrite: false, fog: false })
    const gloom = [k.plane(2.6, 2.8, gloomM, WR - 0.006, 0.9, 0.5, { ry: -90 }), k.plane(2.4, 2.4, gloomM, 2.75, 0.006, 0.55, { rx: -90 })]
    for (const g of gloom) g.renderOrder = 1
    let zaiOn = false
    let cornerOn = false
    let primusOn = false
    let sitoOn = false
    let sitoT = 0
    k.anim((t, dt) => {
      const z = zaiOn ? 1 : Math.max(0, zaiM.opacity - dt * 2)
      zaiM.opacity = z
      zai.forEach((m, i) => {
        m.visible = z > 0.01
        m.position.x = TABLE.x + Math.sin(t * (0.9 + i * 0.13) + i * 1.7) * (0.9 + (i % 3) * 0.35)
        m.position.z = TABLE.z + 0.2 + Math.cos(t * (0.7 + i * 0.11) + i) * (0.7 + (i % 2) * 0.4)
      })
      // угол вспыхивает сразу (иначе строка пролетит раньше, чем он осветится) и чуть дрожит, как отблеск
      spot.intensity = cornerOn ? 90 + Math.sin(t * 7) * 10 : Math.max(0, spot.intensity - dt * 120)
      const lit = spot.intensity / 90
      ;(cornerGlow.material as THREE.MeshBasicMaterial).opacity = lit * 0.8
      gloomM.opacity = (primusOn ? 0.22 : 0.6) * (1 - Math.min(1, lit))
      // ситечко в руке «сверкает»: «Солнце каталось в ситечке, как яйцо»
      if (sitoOn) {
        sitoT += dt
        sitoGlint.material.opacity = 0.35 + (0.5 + 0.5 * Math.sin(sitoT * 5.0)) * 0.65
        sitoGlint.material.rotation = sitoT * 0.8
      } else sitoGlint.material.opacity = 0
    })

    // флаги обстановки
    let calKey = ''
    let pageKey = ''
    k.flagHooks.push((f: Flags) => {
      const past = f.era === 'past'
      const has = (v: string | undefined) => v === '1' || (v !== '0' && !past)
      dm.dress.visible = has(f.dress)
      hk.palantin.visible = has(f.palantin)
      hk.hat.visible = has(f.hat)
      wd.jacket.visible = has(f.jacket)
      dk.desk.visible = f.desk !== 'gone'
      const lampOn = f.lamp === '1'
      dk.light.intensity = lampOn ? 3.2 : 0
      ;(dk.lamp.material as THREE.MeshStandardMaterial).emissiveIntensity = lampOn ? 0.6 : 0
      dr.kosa.visible = f.kosa === 'cut'
      magTable.visible = f.journal === 'table'
      const cal = f.cal === '6' ? '6' : '5'
      if (cal !== calKey) {
        calKey = cal
        redraw(calTex, calDraw(cal))
      }
      const page = f.page === 'four' || f.page === 'florida' ? f.page : 'vand'
      if (page !== pageKey) {
        pageKey = page
        redraw(magTex, magDraw(page))
      }
      const lit = f.primus === '1'
      primusOn = lit
      cn.flame.visible = lit
      cn.flameLight.intensity = lit ? 1.4 : 0
      const cut = f.cutlets === '1'
      cn.pan.visible = cut
      cn.panWall.visible = !cut
      cn.cutlets.visible = cut
      leaf.rotation.y = f.door === 'open' ? -72 * D2R : 0
      sitoTable.visible = f.sito === 'table'
      sitoOn = f.sito === 'hand'
      zaiOn = f.zai === '1'
      cornerOn = f.corner === 'lit'
    })
    k.timed.push((time, lit) => {
      const lamp = lit
      tb.light.intensity = lamp ? 5.5 : 0
      tb.bulb.visible = lamp
      tb.shade.emissiveIntensity = lamp ? 0.85 : 0
      for (const o of win.winter) o.visible = time === 'winter' || time === 'frost'
    })

    // заливающий свет спереди — как софиты над кукольным домиком
    const fill = (x: number, y: number, z: number, power: number, dist: number, color = '#fff1dc') => {
      const l = new THREE.PointLight(new THREE.Color(color), power, dist, 1.2)
      l.position.set(x, y, z)
      k.root.add(l)
      return l
    }
    // правый передний угол остаётся в тени: «Неожиданно осветился темный угол комнаты»
    const fills = [fill(-2.2, 2.9, 3.6, 22, 12), fill(-0.2, 3.0, 4.2, 18, 7.6), fill(0, 2.2, -2.6, 6, 6, '#ffe6c8')]
    k.timed.push((_time, lit) => {
      fills[0].intensity = lit ? 7 : 22
      fills[1].intensity = lit ? 6 : 18
      fills[2].intensity = lit ? 2 : 6
    })
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(ellochka3d.hotspots)) k.ball(0.03, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('poselab')) poseLab(k)
  },
  views,
  hotspots: {
    photos: [-2.13, 1.8, WB + 0.03],
    journal: [MAG.x, TABLE.h + 0.04, MAG.z],
    dress: [DUMMY.x, 1.15, DUMMY.z + 0.22],
    hooks: [WL + 0.12, 1.5, HOOKS.z - 0.12],
    calendar: [WL + 0.05, CAL.y - 0.12, CAL.z],
    chairs: [0.35, 0.55, -0.86],
    portfel: [-2.42, 0.62, 0.12],
    walls: [WR - 0.02, 1.5, -1.74],
    halat: [0.5, 1.15, -0.36],
    kraski: [DRESSER.x + 0.22, DRESSER.h + 0.03, WB + 0.32],
    sito: [-0.04, 1.4, -0.14],
    primus: [STOOL.x, 0.62, STOOL.z],
  },
}

/** Лаборатория поз (только при разработке): Эллочка во всех позах словаря в один ряд. */
function poseLab(k: Kit): void {
  const keys = ['hamite', 'hoho', 'znam', 'mrach', 'mrak', 'zhut', 'parn', 'zhit', 'rebenka', 'kras', 'tolst', 'izv', 'taxo', 'spina', 'podum', 'ulya', 'ogo', 'mirror', 'try', 'journal', 'admire', 'chairs', 'ostap', 'coy', 'moan']
  // в ряд перед срезом дома; у каждой позы — свой вид lab-<поза>
  keys.forEach((key, i) => {
    const sp = ELLA_AT[key]
    const x = -9 + i * 0.75
    doll(k, ELLOCHKA, x, 2.6, { ...STAND, ...(sp.pose ?? {}), turn: 0 })
    views[`lab-${key}`] = { at: [x, 0.95, 2.6], w: 1.0, h: 1.75, pitch: 2 }
  })
}
