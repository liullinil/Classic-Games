// Домик архивариуса Коробейникова на Гусище — в объёме (глава XI «Алфавит «Зеркало жизни»»).
// Кукольный домик в разрезе: передней стены нет, зритель смотрит из +Z в −Z. Слева направо:
//
//   ДВОР (x < −5,7): крылечко в две ступеньки под козырьком, дверь со звонком «с выпуклыми буквами «прошу крутить»»,
//     забор с калиткой, лужи; вдали — силуэты Гусища: насыпь, бараки, огонёк семафора.
//   ПЕРЕДНЯЯ — «темной, заставленной шкафами передней»: шкафы стоят лабиринтом («голос человека, запутавшегося
//     в лабиринте шкафов»); на шкафах и между ними — вещи, взятые в залог («Варфоломеич брал в залог вещи
//     и назначал людоедские проценты»): самовары, часы, граммофон, швейная машина, шуба, велосипед.
//   СТОЛОВАЯ — «освещенную висячей керосиновой лампой столовую»: обеденный стол на толстых ножках, «покрытый
//     клеенкой в узорах»; на столе — «пепельница, сделанная на манер калоши с красной надписью «Треугольник»»,
//     стакан и графин; буфет с салфеточками, ходики, фикус; хозяин — «чистюля».
//   ТАЙНАЯ КАНЦЕЛЯРИЯ — «кроме кровати, на которой, очевидно, спал хозяин дома, стоял письменный стол, заваленный
//     бухгалтерскими книгами, и длинный канцелярский шкаф с открытыми полками. К ребрам полок были приклеены печатные
//     литеры: А, Б, В и далее, до арьергардной буквы Я. На полках лежали пачки ордеров, перевязанные свежей
//     бечевкой». Кровать — «узенькая девичья постелька»; в углу — божница с лампадкой.
//
// Время: night (по умолчанию: горит висячая лампа), dark (лампа погашена — горит лампадка, светит луна).
// Флаги:
//   ostap  = porch | ring | dark | led | sit | smile | pat | follow | look | take | pocket | receipt | shake | go | door
//            на крыльце / крутит звонок / в тёмной передней / его ведут за руку / сидит у стола / грациозно улыбается /
//            хлопает себя по карману / идёт за свечой / любуется шкафом / тянется за ордерами / прячет ордера / держит
//            расписку двумя пальцами / подаёт руку / идёт к выходу / в дверях передней («Тише, дурак»)
//   korob  = dark | lead | bow | sit | wriggle | titter | candle | tiptoe | bundle | sort | books | write | shake | look |
//            ask | reach | street | fume | kick | rant | fetch | sitf | count | pop | give | laugh | gold | pray | bed
//            дышит в темноте / ведёт за руку / выгнул спину / сидит у стола / спина извивается / дребезжит, виляя
//            позвоночником / со свечой / на цыпочках у шкафа / с пачкой / отбирает ордера / у раскрытых книг / пишет
//            расписку / вяло жмёт руку / смотрит на стол / «А деньги?» / тянет лапку / на улице, на ветерке / горечь /
//            пинает стол / кричит «Шутки?!» / тянет в переднюю чужое пальто / сидит с отцом Федором / пересчитывает /
//            берёт пачку генеральши Поповой / отдаёт ордер / подсмеивается / сидит над пятью кружочками / молится /
//            лежит в постельке (pray, bed — в ночной рубахе)
//   fyodor = porch | hall | led | in | sit | pay | pour | take | shake | run
//            крутит звонок / запутался в шкафах / его тянут за пальто / в столовой, картуз в руке / сидит / рвёт
//            подкладку / вытряс из колбаски желтяки / берёт ордер / трясёт руку / убегает, ударяясь о шкафы
//   door   = open — входная дверь открыта
//   candle = hand | desk — свеча в руке у Коробейникова / на письменном столе
//   books  = open; page = angelov | vorob | popova — раскрытые книги учета, распределения и алфавитная книга
//   orders = bundle | five | given — пачка «В» в руках (на полке пусто) / пять ордеров веером / отданы
//   receipt = write | ostap — расписка пишется / у Остапа;   gold = pile | row — горка монет / пять кружочков в ряд
// Эффекты: bell — звонок крутится; kick — стол подпрыгивает, «стакан чокнулся с графином»; crash — шкафы в передней
//          качаются; slam — входная дверь захлопывается.

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Doll, type Pose } from '../../../src/stage3d/doll'
import { type Kit, type V3 } from '../../../src/stage3d/kit'
import { canvasTex, planks, plaster, softDisc, speckle, stains, wallpaper } from '../../../src/stage3d/textures'
import { FYODOR_COAT, KOROB, OSTAP_VEST } from './cast'
import { KOROB_NIGHT } from './cast/ch11'
import { slab, wallX, wallZ } from './parts/cutaway'
import { bentChairTpl, officeMats, stamp } from './parts/office'
import { drape, rect, rod, soft, type P2 } from './parts/shapes'
import { Cue, fitText, inHand, SERIF, trackView, turnTo } from './parts/town'

const RED = '#c8321f'
const INK = '#1c1915'

// ───────────── размеры ─────────────

/** Высота комнат, срез, задняя стена (внутренняя грань), толщина сруба и перегородок. */
const H = 2.6
const ZF = 1.0
const ZB = -2.9
const T = 0.26
const TI = 0.12
/** Внутренние грани: левая стена передней, перегородки, правая стена канцелярии. */
const XL = -5.4
const XH = -3.2
const XD = 0.9
const XR = 4.4
/** Уровень земли во дворе (пол — на 0). */
const GY = -0.45
/** Входная дверь (левая стена), проём в столовую, проём в канцелярию; окна. */
const EDOOR = { z0: -1.65, z1: -0.75, h: 2.0 }
const HDOOR = { z0: -1.45, z1: -0.65, h: 2.0 }
const BDOOR = { z0: -2.6, z1: -1.8, h: 2.0 }
const WIN_D = { x0: -1.6, x1: -0.6, y0: 0.95, y1: 2.0 }
const WIN_B = { z0: -2.3, z1: -1.4, y0: 1.0, y1: 1.95 }
/** Обеденный стол, лампа над ним, стулья. */
const TABLE = { x: -1.1, z: -0.95, w: 1.4, d: 0.9, h: 0.76 }
const LAMP: V3 = [-1.1, 1.72, -0.95]
const CH_L: [number, number] = [-2.05, -0.95]
const CH_R: [number, number] = [-0.15, -0.95]
const CH_B: [number, number] = [-1.1, -1.75]
/** Шкаф с литерами: семь столбцов по четыре полки. */
const SH = { x0: 1.15, x1: 4.3, z: ZB + 0.2, h: 2.05, d: 0.38, cols: 7, rows: 4, y0: 0.12 }
const SH_CW = (SH.x1 - SH.x0) / SH.cols
const SH_RH = (SH.h - SH.y0 - 0.06) / SH.rows
const LETTERS = ['А', 'Б', 'В', 'Г', 'Д', 'Е', 'Ж', 'З', 'И', 'К', 'Л', 'М', 'Н', 'О', 'П', 'Р', 'С', 'Т', 'У', 'Ф', 'Х', 'Ц', 'Ч', 'Ш', 'Щ', 'Э', 'Ю', 'Я']
/** Ячейка буквы: столбец, ряд (0 — верхний). */
const cell = (ch: string): [number, number] => {
  const i = LETTERS.indexOf(ch)
  return [i % SH.cols, Math.floor(i / SH.cols)]
}
const cellAt = (ch: string): V3 => {
  const [c, r] = cell(ch)
  return [SH.x0 + (c + 0.5) * SH_CW, SH.h - 0.06 - (r + 1) * SH_RH + 0.06, SH.z]
}
/** Письменный стол (боком у перегородки), кровать у правой стены, божница. */
const DESK = { x0: XD + TI + 0.02, x1: XD + TI + 0.74, z0: -1.25, z1: 0.05, h: 0.77 }
const BED = { x0: XR - 0.74, x1: XR - 0.04, z0: -0.95, z1: 0.85, h: 0.48 }
const ICON: V3 = [XR - 0.2, 2.2, ZB + 0.2]
/** Дорога через лабиринт передней: от входной двери до проёма в столовую. */
const PATH_IN: [number, number][] = [
  [XL + 0.35, -1.2],
  [XL + 0.4, -0.5],
  [-4.55, -0.4],
  [-3.85, -0.75],
  [XH + 0.2, -1.05],
]

// ───────────── фактуры ─────────────

/** Клеенка в узорах: клетка с розетками, лоснится. */
function oilclothTex(): THREE.CanvasTexture {
  return canvasTex('ar-oilcloth', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#d8ceb0'
    ctx.fillRect(0, 0, w, h)
    for (let y = 0; y < h; y += 32)
      for (let x = 0; x < w; x += 32) {
        if (((x + y) / 32) % 2 === 0) {
          ctx.fillStyle = '#4a6a5a'
          ctx.fillRect(x, y, 32, 32)
        }
        ctx.fillStyle = ((x + y) / 32) % 2 === 0 ? '#d8ceb0' : '#a8402e'
        ctx.beginPath()
        for (let p = 0; p < 8; p++) {
          const a = (p / 8) * Math.PI * 2
          const r = p % 2 ? 4 : 9
          ctx.lineTo(x + 16 + Math.cos(a) * r, y + 16 + Math.sin(a) * r)
        }
        ctx.fill()
      }
    ctx.strokeStyle = 'rgba(40,30,20,0.35)'
    for (let i = 0; i <= w; i += 32) {
      ctx.beginPath()
      ctx.moveTo(i, 0)
      ctx.lineTo(i, h)
      ctx.moveTo(0, i)
      ctx.lineTo(w, i)
      ctx.stroke()
    }
    stains(ctx, w, h, rnd, 5, 0.12, 0.6)
  })
}

/** Медная тарелка звонка: выпуклые буквы «ПРОШУ КРУТИТЬ» по кругу. */
function bellTex(): THREE.CanvasTexture {
  return canvasTex('ar-bell', 256, 256, (ctx, w, h, rnd) => {
    const g = ctx.createRadialGradient(w * 0.4, h * 0.38, 10, w / 2, h / 2, w / 2)
    g.addColorStop(0, '#f0d890')
    g.addColorStop(0.6, '#c49a46')
    g.addColorStop(1, '#6a4e1e')
    ctx.fillStyle = g
    ctx.beginPath()
    ctx.arc(w / 2, h / 2, w / 2 - 2, 0, Math.PI * 2)
    ctx.fill()
    ctx.strokeStyle = '#5a4018'
    ctx.lineWidth = 4
    ctx.beginPath()
    ctx.arc(w / 2, h / 2, w / 2 - 10, 0, Math.PI * 2)
    ctx.stroke()
    // буквы по кругу: тень и блик — «выпуклые»
    const text = 'ПРОШУ  КРУТИТЬ  ·  '
    const chars = [...text]
    ctx.font = `700 30px ${SERIF}`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    chars.forEach((c, i) => {
      const a = -Math.PI / 2 + (i / chars.length) * Math.PI * 2
      ctx.save()
      ctx.translate(w / 2 + Math.cos(a) * 92, h / 2 + Math.sin(a) * 92)
      ctx.rotate(a + Math.PI / 2)
      ctx.fillStyle = '#4a3410'
      ctx.fillText(c, 2, 2)
      ctx.fillStyle = '#fff2c0'
      ctx.fillText(c, -1, -1)
      ctx.fillStyle = '#d8b060'
      ctx.fillText(c, 0, 0)
      ctx.restore()
    })
    ctx.fillStyle = '#5a4018'
    ctx.beginPath()
    ctx.arc(w / 2, h / 2, 26, 0, Math.PI * 2)
    ctx.fill()
    speckle(ctx, w, h, rnd, 800, 0.12)
  })
}

/** Полоска печатных литер на ребре полки: по букве на ячейку. */
function lettersTex(row: number): THREE.CanvasTexture {
  return canvasTex(`ar-letters-${row}`, 2048, 96, (ctx, w, h, rnd) => {
    ctx.clearRect(0, 0, w, h)
    for (let c = 0; c < SH.cols; c++) {
      const ch = LETTERS[row * SH.cols + c]
      const cx = ((c + 0.5) / SH.cols) * w
      ctx.fillStyle = '#ece4cc'
      ctx.fillRect(cx - 54, 6, 108, h - 12)
      ctx.strokeStyle = 'rgba(40,30,20,0.4)'
      ctx.lineWidth = 3
      ctx.strokeRect(cx - 54, 6, 108, h - 12)
      fitText(ctx, ch, cx, h / 2 + 4, 76, 90, { font: SERIF, color: INK, weight: 700 })
    }
    void rnd
  })
}

/** Ордер с корешком: зелёная бумага, печатный бланк, номер. */
function orderTex(): THREE.CanvasTexture {
  return canvasTex('ar-order', 128, 176, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#9ab48a'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = 'rgba(30,40,24,0.7)'
    ctx.lineWidth = 2
    ctx.strokeRect(5, 5, w - 10, h - 10)
    fitText(ctx, 'ОРДЕР', w / 2, 22, 18, w * 0.7, { font: SERIF, color: '#1e2a18', weight: 700 })
    fitText(ctx, '№ 48 238', w / 2, 42, 13, w * 0.7, { font: SERIF, color: '#1e2a18', weight: 600 })
    ctx.fillStyle = 'rgba(30,40,24,0.6)'
    for (let i = 0; i < 8; i++) ctx.fillRect(14, 60 + i * 12, (w - 28) * (0.5 + rnd() * 0.5), 2)
    ctx.setLineDash([4, 4])
    ctx.beginPath()
    ctx.moveTo(4, h - 34)
    ctx.lineTo(w - 4, h - 34)
    ctx.stroke()
    ctx.setLineDash([])
    stains(ctx, w, h, rnd, 4, 0.14, 0.4)
  })
}

/** Разворот конторской книги: графы, номера и записи от руки. page — чья опись открыта. */
function ledgerTex(page: string): THREE.CanvasTexture {
  return canvasTex(`ar-ledger-${page}`, 512, 352, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#ece2c8'
    ctx.fillRect(0, 0, w, h)
    // корешок посередине
    const g = ctx.createLinearGradient(w / 2 - 20, 0, w / 2 + 20, 0)
    g.addColorStop(0, 'rgba(80,60,30,0)')
    g.addColorStop(0.5, 'rgba(80,60,30,0.45)')
    g.addColorStop(1, 'rgba(80,60,30,0)')
    ctx.fillStyle = g
    ctx.fillRect(w / 2 - 20, 0, 40, h)
    // графы
    ctx.strokeStyle = 'rgba(160,60,50,0.55)'
    ctx.lineWidth = 1.2
    for (const x of [44, 150, w / 2 + 44, w / 2 + 160]) {
      ctx.beginPath()
      ctx.moveTo(x, 20)
      ctx.lineTo(x, h - 14)
      ctx.stroke()
    }
    ctx.strokeStyle = 'rgba(60,80,140,0.3)'
    for (let y = 40; y < h - 10; y += 18) {
      ctx.beginPath()
      ctx.moveTo(10, y)
      ctx.lineTo(w - 10, y)
      ctx.stroke()
    }
    const hand = (t: string, x: number, y: number, px = 14) => {
      ctx.font = `italic 500 ${px}px ${SERIF}`
      ctx.fillStyle = 'rgba(30,26,40,0.9)'
      ctx.textAlign = 'left'
      ctx.textBaseline = 'alphabetic'
      ctx.fillText(t, x, y)
    }
    const rows: Record<string, [string, string][]> = {
      angelov: [
        ['82 742', 'Ангелов, купец 1 г.'],
        ['', 'рояль «Беккер» № 97 012'],
        ['', 'табурет к нему мягкий'],
        ['', 'бюро — 2 шт.'],
        ['', 'гардеробов — 4 (2 кр. дер.)'],
        ['', 'шифоньер — 1'],
      ],
      vorob: [
        ['48 238', 'Воробьянинов, Ип. Матв.'],
        ['', 'рояль «Беккер» № 54 809'],
        ['', 'вазы китайские «Севр» — 4'],
        ['', 'ковров обюссонов — 8'],
        ['', 'гобелен «Пастушка»'],
        ['', 'гобелен «Пастух»'],
        ['', 'чучело медвежье с блюдом'],
        ['', 'гарнитур гостиный — 14 м.'],
        ['', 'ореховый, раб. Гамбса'],
      ],
      popova: [
        ['', 'Попова, генеральша'],
        ['', 'гарнитур гостиный — 12 м.'],
        ['', 'ореховый, ф-ки Гамбса'],
        ['', 'выдано: тов. Брунсу'],
        ['', 'Виноградная, 34'],
      ],
    }
    const list = rows[page] ?? rows.angelov
    list.forEach(([n, t], i) => {
      hand(n, 52, 56 + i * 18, 13)
      hand(t, w / 2 + 52, 56 + i * 18, 14)
      if (n) hand('1918', 160, 56 + i * 18, 12)
    })
    // чужие записи выше и ниже — для густоты
    for (let i = list.length; i < 16; i++) {
      ctx.fillStyle = 'rgba(30,26,40,0.45)'
      ctx.fillRect(52, 50 + i * 18, 40 + rnd() * 40, 2)
      ctx.fillRect(w / 2 + 52, 50 + i * 18, 100 + rnd() * 90, 2)
    }
    fitText(ctx, page === 'popova' ? 'П' : page === 'vorob' ? 'В' : 'А', w - 30, 24, 22, 30, { font: SERIF, color: RED, weight: 700 })
    stains(ctx, w, h, rnd, 6, 0.12, 0.4)
  })
}

/** Расписка каллиграфическим почерком. */
function receiptTex(): THREE.CanvasTexture {
  return canvasTex('ar-receipt', 192, 128, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#eee6d0'
    ctx.fillRect(0, 0, w, h)
    ctx.font = `italic 700 20px ${SERIF}`
    ctx.fillStyle = 'rgba(30,26,40,0.95)'
    ctx.textAlign = 'center'
    ctx.fillText('Расписка', w / 2, 26)
    ctx.strokeStyle = 'rgba(30,26,40,0.7)'
    ctx.lineWidth = 1.4
    for (let i = 0; i < 5; i++) {
      ctx.beginPath()
      let x = 16
      ctx.moveTo(x, 46 + i * 15)
      while (x < w - 16 - (i === 4 ? 70 : 0)) {
        x += 6
        ctx.lineTo(x, 46 + i * 15 + Math.sin(x * 0.7 + i) * 2.5)
      }
      ctx.stroke()
    }
    // росчерк
    ctx.beginPath()
    ctx.moveTo(w - 70, h - 18)
    ctx.bezierCurveTo(w - 50, h - 40, w - 30, h - 4, w - 14, h - 26)
    ctx.stroke()
    stains(ctx, w, h, rnd, 3, 0.1, 0.5)
  })
}

/** Вдали за забором: силуэты Гусища ночью — насыпь с забором, бараки, огонёк семафора, луна. */
function backdropTex(): THREE.CanvasTexture {
  return canvasTex('ar-backdrop', 1024, 384, (ctx, w, h, rnd) => {
    const g = ctx.createLinearGradient(0, 0, 0, h)
    g.addColorStop(0, '#0a1018')
    g.addColorStop(0.7, '#1c2836')
    g.addColorStop(1, '#2a3440')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 60; i++) {
      ctx.fillStyle = `rgba(230,236,240,${0.2 + rnd() * 0.5})`
      ctx.fillRect(rnd() * w, rnd() * h * 0.45, 1.5, 1.5)
    }
    const moon = ctx.createRadialGradient(w * 0.78, h * 0.18, 4, w * 0.78, h * 0.18, 60)
    moon.addColorStop(0, 'rgba(240,236,214,1)')
    moon.addColorStop(0.3, 'rgba(240,236,214,0.9)')
    moon.addColorStop(0.32, 'rgba(200,210,220,0.25)')
    moon.addColorStop(1, 'rgba(200,210,220,0)')
    ctx.fillStyle = moon
    ctx.fillRect(w * 0.78 - 60, h * 0.18 - 60, 120, 120)
    // насыпь с бетонным забором
    ctx.fillStyle = '#121820'
    ctx.beginPath()
    ctx.moveTo(0, h * 0.55)
    ctx.lineTo(w, h * 0.5)
    ctx.lineTo(w, h)
    ctx.lineTo(0, h)
    ctx.fill()
    ctx.fillStyle = '#1a222c'
    for (let x = 0; x < w; x += 40) ctx.fillRect(x, h * 0.5 - 14 - (x / w) * 0 - 0.05 * x * 0, 36, 14)
    // бараки и халупы
    ctx.fillStyle = '#0c1016'
    for (let i = 0; i < 9; i++) {
      const x = i * 120 + rnd() * 40
      const bw = 70 + rnd() * 70
      const bh = 40 + rnd() * 40
      ctx.fillRect(x, h - bh - 40, bw, bh + 40)
      ctx.beginPath()
      ctx.moveTo(x - 6, h - bh - 40)
      ctx.lineTo(x + bw / 2, h - bh - 70)
      ctx.lineTo(x + bw + 6, h - bh - 40)
      ctx.fill()
      if (rnd() < 0.6) {
        ctx.fillStyle = 'rgba(240,190,110,0.85)'
        ctx.fillRect(x + bw * 0.3, h - bh - 10, 12, 14)
        ctx.fillStyle = '#0c1016'
      }
    }
    // семафор с огоньком
    ctx.fillStyle = '#0c1016'
    ctx.fillRect(w * 0.3, h * 0.2, 4, h * 0.32)
    ctx.fillStyle = '#e04a2a'
    ctx.beginPath()
    ctx.arc(w * 0.3 + 2, h * 0.22, 4, 0, Math.PI * 2)
    ctx.fill()
  })
}

/** Пятно света — ореол лампы, огонёк свечи. */
function sprite(color: string, size: number, x: number, y: number, z: number, opacity: number, parent: THREE.Object3D): THREE.Sprite {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDisc(color), transparent: true, opacity, depthWrite: false, fog: false, blending: THREE.AdditiveBlending }))
  s.scale.set(size, size, 1)
  s.position.set(x, y, z)
  parent.add(s)
  return s
}

// ───────────── мебель и вещи ─────────────

interface Mats {
  wood: THREE.MeshStandardMaterial
  woodD: THREE.MeshStandardMaterial
  woodL: THREE.MeshStandardMaterial
  brass: THREE.MeshStandardMaterial
  iron: THREE.MeshStandardMaterial
  copper: THREE.MeshStandardMaterial
  paper: THREE.MeshStandardMaterial
  paperY: THREE.MeshStandardMaterial
  twine: THREE.MeshStandardMaterial
  green: THREE.MeshStandardMaterial
  linen: THREE.MeshStandardMaterial
  glass: THREE.MeshStandardMaterial
}

/** Шкаф (платяной или книжный): корпус, карниз, дверцы с филёнками. */
function cabinet(k: Kit, M: Mats, parent: THREE.Object3D, x: number, z: number, w: number, d: number, h: number, ry = 0, m: THREE.Material = M.wood): THREE.Group {
  const g = k.group(x, 0, z, { parent, ry })
  k.box(w, h - 0.12, d, m, 0, 0.08, 0, { parent: g })
  k.box(w + 0.06, 0.08, d + 0.05, M.woodD, 0, h - 0.04, 0.0, { parent: g })
  k.box(w + 0.02, 0.08, d + 0.02, M.woodD, 0, 0, 0, { parent: g })
  const n = w > 0.8 ? 2 : 1
  for (let i = 0; i < n; i++) {
    const dx = n === 1 ? 0 : (i - 0.5) * (w / 2)
    k.box(w / n - 0.08, h - 0.4, 0.012, M.woodD, dx, 0.22, d / 2 + 0.002, { parent: g })
    k.ball(0.018, M.brass, dx + (n === 1 ? w * 0.3 : (i === 0 ? 1 : -1) * 0.08), 1.0, d / 2 + 0.02, { parent: g, cast: false })
  }
  return g
}

/** Самовар. */
function samovar(k: Kit, M: Mats, parent: THREE.Object3D, x: number, y: number, z: number, s = 1): void {
  const g = k.group(x, y, z, { parent })
  g.scale.setScalar(s)
  k.lathe(
    [
      [0.001, 0],
      [0.09, 0],
      [0.06, 0.04],
      [0.07, 0.08],
      [0.15, 0.12],
      [0.17, 0.26],
      [0.14, 0.38],
      [0.08, 0.42],
      [0.06, 0.46],
      [0.07, 0.48],
      [0.001, 0.5],
    ],
    M.copper,
    0,
    0,
    0,
    { parent: g },
  )
  for (const s2 of [-1, 1]) k.box(0.03, 0.03, 0.08, M.woodD, s2 * 0.19, 0.32, 0, { parent: g, ry: 90 })
  k.cyl(0.012, 0.012, 0.1, M.copper, 0, 0.18, 0.16, { parent: g, rx: 70, seg: 6 })
}

/** Граммофон с трубой. */
function gramophone(k: Kit, M: Mats, parent: THREE.Object3D, x: number, y: number, z: number, ry: number): void {
  const g = k.group(x, y, z, { parent, ry })
  k.box(0.34, 0.14, 0.34, M.woodL, 0, 0, 0, { parent: g })
  k.cyl(0.14, 0.14, 0.01, k.mat('#141210', { rough: 0.3 }), 0, 0.14, 0, { parent: g, seg: 20 })
  k.cyl(0.012, 0.012, 0.22, M.brass, 0.12, 0.14, -0.12, { parent: g, seg: 6 })
  const horn = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.02, 0.42, 20, 1, true), k.mat('#b08a4a', { rough: 0.3, metal: 0.7, side: THREE.DoubleSide }))
  horn.position.set(0.12, 0.5, 0.0)
  horn.rotation.set(-0.9, 0, 0.3)
  horn.castShadow = true
  g.add(horn)
}

/** Швейная машина «Зингер» в футляре. */
function sewing(k: Kit, parent: THREE.Object3D, x: number, y: number, z: number, ry: number): void {
  const g = k.group(x, y, z, { parent, ry })
  const blk = k.mat('#161412', { rough: 0.3 })
  k.box(0.42, 0.04, 0.2, k.mat('#5a3e26', { rough: 0.6 }), 0, 0, 0, { parent: g })
  k.box(0.08, 0.2, 0.1, blk, -0.15, 0.04, 0, { parent: g })
  k.box(0.34, 0.07, 0.09, blk, -0.02, 0.24, 0, { parent: g })
  k.box(0.05, 0.12, 0.06, blk, 0.13, 0.12, 0, { parent: g })
  k.cyl(0.06, 0.06, 0.02, k.mat('#8a8a86', { metal: 0.7, rough: 0.3 }), -0.2, 0.18, 0, { parent: g, rz: 90, seg: 14 })
}

/** Каминные часы под колпаком. */
function clock(k: Kit, M: Mats, parent: THREE.Object3D, x: number, y: number, z: number): void {
  const g = k.group(x, y, z, { parent })
  k.box(0.26, 0.05, 0.14, M.woodD, 0, 0, 0, { parent: g })
  k.box(0.18, 0.22, 0.1, M.brass, 0, 0.05, 0, { parent: g })
  k.cyl(0.06, 0.06, 0.01, k.mat('#ece6d6', { rough: 0.5 }), 0, 0.18, 0.05, { parent: g, rx: 90, seg: 16 })
  k.cyl(0.11, 0.11, 0.36, M.glass, 0, 0.05, 0, { parent: g, seg: 16 })
}

/** Шуба на вешалке-стойке. */
function furCoat(k: Kit, M: Mats, parent: THREE.Object3D, x: number, z: number): void {
  const g = k.group(x, 0, z, { parent })
  k.cyl(0.02, 0.03, 1.8, M.woodD, 0, 0, 0, { parent: g, seg: 8 })
  for (let i = 0; i < 3; i++) k.box(0.3, 0.025, 0.04, M.woodD, 0, 0.02, 0, { parent: g, ry: i * 60 })
  const fur = k.mat('#4a3a2c', { rough: 1 })
  k.cyl(0.16, 0.3, 1.15, fur, 0.02, 0.45, 0.06, { parent: g, seg: 12 })
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.06, 8, 16), k.mat('#2e2620', { rough: 1 }))
  collar.rotation.x = Math.PI / 2
  collar.position.set(0.02, 1.58, 0.06)
  g.add(collar)
}

/** Гармонь. */
function accordion(k: Kit, parent: THREE.Object3D, x: number, y: number, z: number, ry: number): void {
  const g = k.group(x, y, z, { parent, ry })
  k.box(0.08, 0.24, 0.16, k.mat('#5a2a20', { rough: 0.5 }), -0.14, 0, 0, { parent: g })
  k.box(0.08, 0.24, 0.16, k.mat('#5a2a20', { rough: 0.5 }), 0.14, 0, 0, { parent: g })
  for (let i = 0; i < 6; i++) k.box(0.025, 0.22, 0.15, k.mat(i % 2 ? '#e8dcc0' : RED, { rough: 0.8 }), -0.08 + i * 0.032, 0.01, 0, { parent: g })
}

/** Висячая керосиновая лампа: обруч на цепях, медный резервуар, стекло, молочный абажур. */
function hangingLamp(k: Kit, M: Mats, p: V3): { flame: THREE.Group; shade: THREE.MeshStandardMaterial; halo: THREE.Sprite } {
  const [lx, ly, lz] = p
  const g = k.group(lx, 0, lz)
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2
    k.tube(
      [
        [0, H - 0.03, 0],
        [Math.cos(a) * 0.06, ly + 0.6, Math.sin(a) * 0.06],
        [Math.cos(a) * 0.14, ly - 0.06, Math.sin(a) * 0.14],
      ],
      0.004,
      M.iron,
      { parent: g, cast: false },
    )
  }
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.006, 6, 24), M.iron)
  ring.rotation.x = Math.PI / 2
  ring.position.set(0, ly - 0.06, 0)
  g.add(ring)
  k.lathe(
    [
      [0.001, -0.16],
      [0.03, -0.155],
      [0.07, -0.11],
      [0.075, -0.06],
      [0.04, -0.03],
      [0.02, -0.02],
      [0.001, -0.02],
    ],
    M.brass,
    0,
    ly,
    0,
    { parent: g },
  )
  const shade = new THREE.MeshStandardMaterial({ color: '#f2ead8', emissive: new THREE.Color('#ffd598'), emissiveIntensity: 0.85, roughness: 0.5, side: THREE.DoubleSide })
  k.lathe(
    [
      [0.045, 0.25],
      [0.09, 0.23],
      [0.17, 0.15],
      [0.22, 0.07],
      [0.23, 0.05],
    ],
    shade,
    0,
    ly,
    0,
    { parent: g },
  )
  k.cyl(0.02, 0.026, 0.2, k.mat('#eef3f0', { rough: 0.08, transparent: true, opacity: 0.3 }), 0, ly, 0, { parent: g, cast: false })
  const flame = k.group(0, ly + 0.005, 0, { parent: g })
  k.lathe(
    [
      [0, 0],
      [0.008, 0.006],
      [0.0095, 0.02],
      [0.006, 0.036],
      [0, 0.052],
    ],
    k.glow('#ffc25a'),
    0,
    0,
    0,
    { parent: flame, cast: false },
  )
  const halo = sprite('#ffc87a', 0.55, lx, ly + 0.04, lz, 0.6, k.root)
  return { flame, shade, halo }
}

/** Подсвечник со свечой (в руке или на столе). */
function candlestick(k: Kit, M: Mats, parent: THREE.Object3D): { g: THREE.Group; flame: THREE.Mesh } {
  const g = k.group(0, 0, 0, { parent })
  k.cyl(0.05, 0.06, 0.012, M.brass, 0, 0, 0, { parent: g, seg: 14 })
  k.cyl(0.012, 0.016, 0.07, M.brass, 0, 0.012, 0, { parent: g, seg: 8 })
  k.cyl(0.011, 0.011, 0.12, k.mat('#efe6cf', { rough: 0.6 }), 0, 0.08, 0, { parent: g, seg: 8 })
  const flame = k.ball(0.009, k.glow('#ffcf70'), 0, 0.215, 0, { parent: g, scale: [1, 2, 1], cast: false })
  return { g, flame }
}

// ───────────── дом ─────────────

interface House {
  door: THREE.Group
  bellKey: THREE.Group
  lamp: ReturnType<typeof hangingLamp>
  lampada: THREE.Mesh
  hallCabs: THREE.Group[]
  bundles: Record<string, THREE.Object3D>
  books: { closed: THREE.Group; open: THREE.Group; pages: THREE.MeshStandardMaterial }
  deskCandle: { g: THREE.Group; flame: THREE.Mesh }
  table: { top: THREE.Group; ashtray: THREE.Group; glass: THREE.Group; carafe: THREE.Group; coinsPile: THREE.Group; coinsRow: THREE.Group; receipt: THREE.Group }
}

function house(k: Kit, M: Mats): House {
  const g = k.group()
  const OM = officeMats(k)
  const logs = k.tex(planks('#7a6248', { dir: 'h', n: 8, worn: 1, key: 'ar-logs' }), [2.4, 2.4], { rough: 1 })
  const hallWall = k.tex(plaster('#8a8270', { worn: 1, key: 'ar-hall' }), [2.5, 2.5], { rough: 1 })
  const dinWall = k.tex(wallpaper('#b0a284', '#a4967a', '#7a6a50'), [0.9, 0.9], { rough: 1 })
  const bedWall = k.tex(wallpaper('#a8a48e', '#9c9882', '#6e6a58'), [1.0, 1.0], { rough: 1 })
  const fl = k.tex(planks('#5a3e28', { dir: 'h', n: 9, worn: 0.8, key: 'ar-floor' }), [1.5, 1.5], { rough: 0.85 })
  const flP = k.tex(planks('#6e4a30', { dir: 'h', n: 9, worn: 0.5, key: 'ar-floor-p' }), [1.5, 1.5], { rough: 0.6 })
  const ceil = k.mat('#cdc4ae', { rough: 1 })
  const sec = k.mat('#3a3028', { rough: 1 })
  const ground = k.tex(planks('#3e3428', { dir: 'h', n: 3, worn: 1, key: 'ar-ground' }), [4, 4], { rough: 1 })

  // земля двора и под домом, фундамент
  k.box(9.0, 0.05, 9.0, ground, -10.0, GY - 0.05, -0.8, { parent: g, cast: false })
  k.box(XR - XL + 2 * T + 0.2, -GY - 0.03, ZF - ZB + T, k.mat('#5a5048', { rough: 1 }), (XL + XR) / 2, GY, (ZB - T + ZF) / 2, { parent: g })
  // полы (в столовой — крашеные и натёртые: хозяин — чистюля) и потолок
  slab(k, XL, XH, ZB, ZF, 0, 0.02, fl, g)
  slab(k, XH + TI, XD, ZB, ZF, 0, 0.02, flP, g)
  slab(k, XD + TI, XR, ZB, ZF, 0, 0.02, fl, g)
  slab(k, XL - T, XR + T, ZB - T, ZF, H, 0.02, ceil, g, true)
  k.box(XR - XL + 2 * T + 0.3, 0.25, ZF - ZB + T, sec, (XL + XR) / 2, H + 0.025, (ZB - T + ZF) / 2, { parent: g })
  // стены: сруб снаружи, внутри — штукатурка и обои; перегородки с проёмами
  const eHole: P2[] = rect(EDOOR.z0, 0, EDOOR.z1 - EDOOR.z0, EDOOR.h)
  wallZ(k, XL - T, T, ZB - T, ZF, 0, H, logs, [eHole], g)
  wallZ(k, XR, T, ZB - T, ZF, 0, H, logs, [rect(WIN_B.z0, WIN_B.y0, WIN_B.z1 - WIN_B.z0, WIN_B.y1 - WIN_B.y0)], g)
  wallX(k, XL, XR, ZB, T, 0, H, logs, [rect(WIN_D.x0, WIN_D.y0, WIN_D.x1 - WIN_D.x0, WIN_D.y1 - WIN_D.y0)], g)
  wallZ(k, XH, TI, ZB, ZF, 0, H, hallWall, [rect(HDOOR.z0, 0, HDOOR.z1 - HDOOR.z0, HDOOR.h)], g)
  wallZ(k, XD, TI, ZB, ZF, 0, H, dinWall, [rect(BDOOR.z0, 0, BDOOR.z1 - BDOOR.z0, BDOOR.h)], g)
  // обшивка комнат — тонкими слоями с проёмами (развёртка в метрах)
  const skinBack = (x0: number, x1: number, m: THREE.Material, holes: P2[][] = []) => wallX(k, x0 + 0.01, x1 - 0.01, ZB + 0.008, 0.004, 0.02, H - 0.02, m, holes, g, false)
  const skinSide = (x: number, m: THREE.Material, holes: P2[][] = []) => wallZ(k, x, 0.004, ZB + 0.012, ZF - 0.02, 0.02, H - 0.02, m, holes, g, false)
  skinBack(XL, XH, hallWall)
  skinSide(XL + 0.006, hallWall, [rect(EDOOR.z0 - 0.03, 0, EDOOR.z1 - EDOOR.z0 + 0.06, EDOOR.h + 0.03)])
  skinBack(XH + TI, XD, dinWall, [rect(WIN_D.x0 - 0.02, WIN_D.y0 - 0.02, WIN_D.x1 - WIN_D.x0 + 0.04, WIN_D.y1 - WIN_D.y0 + 0.04)])
  skinSide(XH + TI + 0.006, dinWall, [rect(HDOOR.z0 - 0.03, 0, HDOOR.z1 - HDOOR.z0 + 0.06, HDOOR.h + 0.03)])
  skinSide(XD - 0.01, dinWall, [rect(BDOOR.z0 - 0.03, 0, BDOOR.z1 - BDOOR.z0 + 0.06, BDOOR.h + 0.03)])
  skinBack(XD + TI, XR, bedWall)
  skinSide(XD + TI + 0.006, bedWall, [rect(BDOOR.z0 - 0.03, 0, BDOOR.z1 - BDOOR.z0 + 0.06, BDOOR.h + 0.03)])
  skinSide(XR - 0.01, bedWall, [rect(WIN_B.z0 - 0.02, WIN_B.y0 - 0.02, WIN_B.z1 - WIN_B.z0 + 0.04, WIN_B.y1 - WIN_B.y0 + 0.04)])
  // срез: тёмные торцы стен
  for (const [x0, x1] of [
    [XL - T, XL],
    [XH, XH + TI],
    [XD, XD + TI],
    [XR, XR + T],
  ] as const)
    k.box(x1 - x0 + 0.008, H, 0.02, sec, (x0 + x1) / 2, 0, ZF + 0.012, { parent: g, cast: false })
  // плинтусы и наличники проёмов
  const trim = k.mat('#4a3626', { rough: 0.7 })
  for (const x of [XH, XD]) {
    const d = x === XH ? HDOOR : BDOOR
    for (const z of [d.z0, d.z1]) k.box(TI + 0.05, d.h + 0.05, 0.05, trim, x + TI / 2, 0, z, { parent: g })
    k.box(TI + 0.05, 0.07, d.z1 - d.z0 + 0.1, trim, x + TI / 2, d.h, (d.z0 + d.z1) / 2, { parent: g })
  }
  for (const z of [EDOOR.z0, EDOOR.z1]) k.box(T + 0.06, EDOOR.h + 0.05, 0.06, trim, XL - T / 2, 0, z, { parent: g })
  k.box(T + 0.06, 0.08, EDOOR.z1 - EDOOR.z0 + 0.12, trim, XL - T / 2, EDOOR.h, (EDOOR.z0 + EDOOR.z1) / 2, { parent: g })
  // портьера в проёме передней — полузадёрнута
  drape(k, 0.5, 2.0, 3, 0.04, k.mat('#4a2e2a', { rough: 1, side: THREE.DoubleSide }), XH + TI + 0.05, 2.02, HDOOR.z0 + 0.25, { parent: g, ry: 90, gather: 0.2 })
  // окна: столовая (в задней стене) — с занавесками и геранью; канцелярия (в правой) — со ставнями
  const frame = k.mat('#d8ccb0', { rough: 0.8 })
  const night = k.mat('#0e141c', { rough: 0.2, metal: 0.3 })
  {
    const w = WIN_D.x1 - WIN_D.x0
    const hh = WIN_D.y1 - WIN_D.y0
    const cx = (WIN_D.x0 + WIN_D.x1) / 2
    const z = ZB - T / 2
    k.box(w, 0.05, 0.08, frame, cx, WIN_D.y0, z, { parent: g })
    k.box(w, 0.05, 0.08, frame, cx, WIN_D.y1 - 0.05, z, { parent: g })
    for (const s of [-1, 1]) k.box(0.05, hh - 0.1, 0.08, frame, cx + s * (w / 2 - 0.025), WIN_D.y0 + 0.05, z, { parent: g })
    k.box(0.035, hh - 0.1, 0.05, frame, cx, WIN_D.y0 + 0.05, z, { parent: g })
    k.box(w - 0.1, 0.035, 0.05, frame, cx, WIN_D.y0 + hh * 0.62, z, { parent: g })
    k.plane(w - 0.02, hh - 0.02, night, cx, WIN_D.y0 + hh / 2, z - 0.02, { parent: g })
    k.box(w + 0.16, 0.04, 0.26, frame, cx, WIN_D.y0 - 0.04, ZB + 0.06, { parent: g })
    const tulle = k.mat('#ece6d6', { rough: 1, side: THREE.DoubleSide, transparent: true, opacity: 0.85 })
    for (const s of [-1, 1]) drape(k, 0.42, 1.25, 3, 0.02, tulle, cx + s * (w / 2 - 0.1), WIN_D.y1 + 0.12, ZB + 0.07, { parent: g, gather: 0.25 })
    k.cyl(0.08, 0.06, 0.1, k.mat('#8a4a2e', { rough: 0.8 }), cx + 0.3, WIN_D.y0, ZB + 0.1, { parent: g, seg: 10 })
    k.ball(0.12, k.mat('#3a5a32', { rough: 0.9 }), cx + 0.3, WIN_D.y0 + 0.2, ZB + 0.1, { parent: g, scale: [1, 0.8, 1], seg: 9 })
    for (let i = 0; i < 4; i++) k.ball(0.025, k.mat(RED, { rough: 0.7 }), cx + 0.3 + Math.cos(i * 1.6) * 0.07, WIN_D.y0 + 0.29, ZB + 0.1 + Math.sin(i * 1.6) * 0.07, { parent: g, seg: 6, cast: false })
  }
  {
    const w = WIN_B.z1 - WIN_B.z0
    const hh = WIN_B.y1 - WIN_B.y0
    const zc = (WIN_B.z0 + WIN_B.z1) / 2
    const wg = k.group(XR + T / 2, 0, zc, { parent: g, ry: 90 })
    k.box(w, 0.05, 0.08, frame, 0, WIN_B.y0, 0, { parent: wg })
    k.box(w, 0.05, 0.08, frame, 0, WIN_B.y1 - 0.05, 0, { parent: wg })
    for (const s of [-1, 1]) k.box(0.05, hh - 0.1, 0.08, frame, s * (w / 2 - 0.025), WIN_B.y0 + 0.05, 0, { parent: wg })
    k.box(0.035, hh - 0.1, 0.05, frame, 0, WIN_B.y0 + 0.05, 0, { parent: wg })
    k.plane(w - 0.02, hh - 0.02, night, 0, WIN_B.y0 + hh / 2, -0.03, { parent: wg })
    k.box(0.22, 0.04, w + 0.14, frame, XR - 0.06, WIN_B.y0 - 0.04, zc, { parent: g })
  }

  // ── передняя: шкафы лабиринтом и вещи в залог ──
  const hallCabs: THREE.Group[] = []
  const cab = (x: number, z: number, w: number, d: number, h: number, ry = 0, m: THREE.Material = M.wood) => {
    const c = cabinet(k, M, k.root, x, z, w, d, h, ry, m)
    hallCabs.push(c)
    return c
  }
  const c1 = cab(XL + 0.62, ZB + 0.3, 1.1, 0.55, 2.0)
  const c2 = cab(-3.82, ZB + 0.26, 1.0, 0.45, 2.15, 0, M.woodD)
  const c3 = cab(-4.48, -1.38, 0.95, 0.66, 1.95, 90)
  const c4 = cab(XL + 0.62, 0.66, 1.0, 0.48, 0.92)
  const c5 = cab(XH - 0.3, 0.05, 0.75, 0.48, 1.8, -90, M.woodD)
  samovar(k, M, c1, 0.2, 2.0, 0)
  samovar(k, M, c1, -0.25, 2.0, 0.04, 0.8)
  clock(k, M, c2, -0.25, 2.15, 0)
  k.cyl(0.09, 0.09, 0.9, k.mat('#7a3a2a', { rough: 1 }), 0.2, 2.24, 0, { parent: c2, rz: 90, seg: 10 })
  accordion(k, c3, 0, 2.07, 0, 20)
  samovar(k, M, c4, 0.25, 0.92, 0.02, 0.75)
  gramophone(k, M, c5, 0, 1.8, 0, 150)
  sewing(k, g, -3.95, 0, -2.0, 30)
  furCoat(k, M, g, XL + 0.3, -1.95)
  // в книжном шкафу — часы, взятые в залог
  for (let i = 0; i < 3; i++) clock(k, M, c2, -0.3 + i * 0.3, 1.2 + (i % 2) * 0.01, 0.05)
  for (const c of hallCabs) k.bake(c)

  // ── столовая ──
  const tableG = k.group(TABLE.x, 0, TABLE.z, { parent: g })
  // «толстые ножки обеденного стола» — точёные, пузатые
  for (const sx of [-1, 1])
    for (const sz of [-1, 1])
      k.lathe(
        [
          [0.001, 0],
          [0.045, 0],
          [0.05, 0.05],
          [0.07, 0.18],
          [0.075, 0.3],
          [0.05, 0.45],
          [0.06, 0.6],
          [0.045, 0.68],
          [0.001, 0.68],
        ],
        M.woodD,
        sx * (TABLE.w / 2 - 0.12),
        0,
        sz * (TABLE.d / 2 - 0.12),
        { parent: tableG },
      )
  k.box(TABLE.w - 0.12, 0.1, TABLE.d - 0.12, M.woodD, 0, 0.62, 0, { parent: tableG })
  k.box(TABLE.w, 0.04, TABLE.d, M.wood, 0, 0.7, 0, { parent: tableG })
  k.bake(tableG)
  const top = k.group(TABLE.x, 0, TABLE.z)
  // клеенка в узорах — свисает углами
  const oil = k.mat('#ffffff', { map: oilclothTex(), rough: 0.35 })
  k.box(TABLE.w + 0.1, 0.006, TABLE.d + 0.1, oil, 0, 0.742, 0, { parent: top })
  for (const s of [-1, 1]) {
    k.box(TABLE.w + 0.1, 0.12, 0.006, oil, 0, 0.628, s * (TABLE.d / 2 + 0.052), { parent: top })
    k.box(0.006, 0.12, TABLE.d + 0.1, oil, s * (TABLE.w / 2 + 0.052), 0.628, 0, { parent: top })
  }
  // пепельница «на манер калоши» с красной надписью «Треугольник»
  const ashtray = k.group(0.32, 0.748, 0.12, { parent: top, ry: 25 })
  const rubber = k.mat('#141210', { rough: 0.25 })
  k.lathe(
    [
      [0.001, 0],
      [0.05, 0.002],
      [0.062, 0.016],
      [0.064, 0.034],
      [0.058, 0.036],
      [0.052, 0.02],
      [0.001, 0.016],
    ],
    rubber,
    0,
    0,
    0,
    { parent: ashtray },
  ).scale.set(1.75, 1, 0.82)
  k.ball(0.046, k.mat('#9a2018', { rough: 0.8 }), 0, 0.017, 0, { parent: ashtray, scale: [1.65, 0.12, 0.72], cast: false })
  k.box(0.04, 0.05, 0.085, rubber, -0.1, 0.0, 0, { parent: ashtray })
  const brand = canvasTex('ar-brand', 128, 32, (ctx, w, h) => {
    ctx.fillStyle = '#141210'
    ctx.fillRect(0, 0, w, h)
    fitText(ctx, 'ТРЕУГОЛЬНИК', w / 2, h / 2 + 1, 18, w * 0.92, { color: RED, weight: 700 })
  })
  k.plane(0.12, 0.024, k.mat('#ffffff', { map: brand, rough: 0.4 }), 0.0, 0.018, 0.0545, { parent: ashtray })
  // стакан и графин
  const glassM = k.mat('#d8e6e0', { rough: 0.05, metal: 0.2, transparent: true, opacity: 0.45 })
  const glass = k.group(-0.25, 0.748, 0.05, { parent: top })
  k.cyl(0.035, 0.03, 0.1, glassM, 0, 0, 0, { parent: glass, seg: 12 })
  const carafe = k.group(-0.12, 0.748, -0.12, { parent: top })
  k.lathe(
    [
      [0.001, 0],
      [0.07, 0],
      [0.08, 0.08],
      [0.05, 0.17],
      [0.02, 0.23],
      [0.026, 0.27],
      [0.001, 0.28],
    ],
    glassM,
    0,
    0,
    0,
    { parent: carafe },
  )
  k.ball(0.022, glassM, 0, 0.3, 0, { parent: carafe })
  // монеты: горка (пять желтяков и серебро) и пять светлых кружочков в ряд
  const gold = k.mat('#f2c650', { rough: 0.3, metal: 0.35, emissive: '#6a4a10', emissiveIntensity: 0.35 })
  const silver = k.mat('#d8d8d2', { rough: 0.3, metal: 0.3 })
  const coinsPile = k.group(0.05, 0.748, 0.2, { parent: top })
  for (let i = 0; i < 9; i++) k.cyl(0.011, 0.011, 0.003, i < 5 ? gold : silver, Math.sin(i * 2.3) * 0.02, i * 0.0032, Math.cos(i * 1.7) * 0.02, { parent: coinsPile, seg: 12, cast: false, rz: Math.sin(i) * 8 })
  const coinsRow = k.group(-0.05, 0.748, 0.24, { parent: top })
  for (let i = 0; i < 5; i++) k.cyl(0.0115, 0.0115, 0.003, gold, (i - 2) * 0.05, 0, 0, { parent: coinsRow, seg: 14, cast: false })
  coinsPile.visible = coinsRow.visible = false
  // расписка, перо и чернильница
  const receipt = k.group(-0.2, 0.749, 0.15, { parent: top, ry: 12 })
  k.plane(0.16, 0.11, k.mat('#ffffff', { map: receiptTex(), rough: 0.9 }), 0, 0.0, 0, { parent: receipt, rx: -90 })
  k.cyl(0.02, 0.025, 0.04, k.mat('#141210', { rough: 0.2 }), 0.14, 0, -0.08, { parent: receipt, seg: 10 })
  rod(k, [0.12, 0.04, -0.07], [0.04, 0.13, 0.02], 0.004, M.woodD, receipt, 5)
  receipt.visible = false
  // стулья: слева — для гостя, справа — хозяйский, сзади — у окна
  stamp(k, 'ar-chair', bentChairTpl(OM), [
    { x: CH_L[0], z: CH_L[1], turn: 90 },
    { x: CH_R[0], z: CH_R[1], turn: -90 },
    { x: CH_B[0], z: CH_B[1], turn: 0 },
  ], g)
  // буфет с посудой и салфеточками
  const buf = k.group(0.25, 0, ZB + 0.27, { parent: g })
  k.box(1.1, 0.85, 0.5, M.wood, 0, 0, 0, { parent: buf })
  k.box(1.14, 0.04, 0.54, M.woodD, 0, 0.85, 0, { parent: buf })
  k.box(1.0, 0.9, 0.32, M.wood, 0, 0.89, -0.08, { parent: buf })
  k.box(1.06, 0.06, 0.36, M.woodD, 0, 1.79, -0.08, { parent: buf })
  k.box(0.9, 0.7, 0.01, M.glass, 0, 0.98, 0.085, { parent: buf, cast: false })
  for (let i = 0; i < 5; i++) k.cyl(0.07, 0.07, 0.012, k.mat('#ece6da', { rough: 0.3 }), -0.32 + i * 0.16, 1.35, -0.06, { parent: buf, rx: 80, seg: 14 })
  for (let i = 0; i < 4; i++) k.cyl(0.03, 0.025, 0.07, k.mat('#ece6da', { rough: 0.3 }), -0.3 + i * 0.2, 1.0, -0.06, { parent: buf, seg: 10 })
  k.box(0.6, 0.004, 0.3, k.mat('#f2ece0', { rough: 1 }), 0, 0.872, 0.05, { parent: buf, cast: false })
  k.bake(buf)
  // ходики с гирями, фикус в кадке, календарь
  const hod = k.group(-2.5, 1.75, ZB + 0.02, { parent: g })
  k.box(0.24, 0.26, 0.06, M.woodD, 0, 0, 0, { parent: hod })
  k.cyl(0.08, 0.08, 0.01, k.mat('#ece6d6', { rough: 0.5 }), 0, 0.13, 0.03, { parent: hod, rx: 90, seg: 16 })
  for (const s of [-1, 1]) {
    k.cyl(0.002, 0.002, 0.5, M.iron, s * 0.05, -0.5, 0.04, { parent: hod, seg: 3, cast: false })
    k.cyl(0.018, 0.018, 0.1, M.brass, s * 0.05, -0.6, 0.04, { parent: hod, seg: 8 })
  }
  const fikus = k.group(-2.75, 0, ZB + 0.38, { parent: g })
  k.cyl(0.2, 0.15, 0.36, k.mat('#5a3e28', { rough: 0.8 }), 0, 0, 0, { parent: fikus, seg: 12 })
  k.cyl(0.02, 0.025, 1.1, k.mat('#4a3a28', { rough: 1 }), 0, 0.36, 0, { parent: fikus, seg: 6 })
  const leaf = k.mat('#2e4a2a', { rough: 0.5, side: THREE.DoubleSide })
  for (let i = 0; i < 14; i++) k.ball(0.07, leaf, Math.cos(i * 2.4) * 0.12, 0.6 + i * 0.06, Math.sin(i * 2.4) * 0.12, { parent: fikus, scale: [1, 0.25, 0.55], seg: 6 })

  // ── тайная канцелярия: длинный шкаф с литерами, письменный стол с книгами, девичья постелька, божница ──
  const sh = k.group(0, 0, SH.z, { parent: g })
  const shW = SH.x1 - SH.x0
  k.box(shW, SH.h, 0.02, M.woodD, (SH.x0 + SH.x1) / 2, 0, -SH.d / 2 + 0.01, { parent: sh })
  for (let c = 0; c <= SH.cols; c++) k.box(0.035, SH.h, SH.d, M.wood, SH.x0 + c * SH_CW, 0, 0, { parent: sh })
  for (let r = 0; r <= SH.rows; r++) k.box(shW + 0.035, 0.03, SH.d, M.wood, (SH.x0 + SH.x1) / 2, SH.y0 - 0.03 + r * SH_RH, 0, { parent: sh })
  k.box(shW + 0.08, 0.06, SH.d + 0.04, M.woodD, (SH.x0 + SH.x1) / 2, SH.h, 0, { parent: sh })
  k.box(shW + 0.04, SH.y0 - 0.03, SH.d, M.woodD, (SH.x0 + SH.x1) / 2, 0, 0, { parent: sh })
  k.bake(sh)
  // литеры на рёбрах полок — под каждой ячейкой
  for (let r = 0; r < SH.rows; r++) {
    const y = SH.y0 - 0.03 + (SH.rows - 1 - r) * SH_RH + 0.015
    k.plane(shW, 0.058, k.mat('#ffffff', { map: lettersTex(r), rough: 0.9, transparent: true }), (SH.x0 + SH.x1) / 2, y, SH.z + SH.d / 2 + 0.003, { parent: g })
  }
  // пачки ордеров, перевязанные свежей бечевкой
  const bundles: Record<string, THREE.Object3D> = {}
  const pack = (parent: THREE.Object3D, x: number, y: number, z: number, h: number, ry: number) => {
    const p = k.group(x, y, z, { parent, ry })
    k.box(0.3, h, 0.24, M.green, 0, 0, 0, { parent: p })
    k.box(0.28, h * 0.3, 0.22, M.paperY, 0.01, h * 0.25, 0.008, { parent: p })
    k.box(0.31, h + 0.008, 0.012, M.twine, 0, -0.004, 0, { parent: p, cast: false })
    k.box(0.012, h + 0.008, 0.25, M.twine, 0, -0.004, 0, { parent: p, cast: false })
    return p
  }
  const rest = k.group(0, 0, 0, { parent: g })
  LETTERS.forEach((ch, i) => {
    const c = i % SH.cols
    const r = Math.floor(i / SH.cols)
    const x = SH.x0 + (c + 0.5) * SH_CW
    const y = SH.y0 + (SH.rows - 1 - r) * SH_RH
    const own = ch === 'В' || ch === 'П'
    const grp = own ? k.group(0, 0, 0) : rest
    const n = 1 + ((i * 7) % 3)
    for (let j = 0; j < n; j++) pack(grp, x + Math.sin(i + j) * 0.02, y + j * 0.085, SH.z + 0.02, 0.08, Math.sin(i * 3 + j) * 6)
    if (own) {
      k.bake(grp)
      bundles[ch] = grp
    }
  })
  k.bake(rest)
  // письменный стол, заваленный бухгалтерскими книгами
  const desk = k.group((DESK.x0 + DESK.x1) / 2, 0, (DESK.z0 + DESK.z1) / 2, { parent: g, ry: 90 })
  const dw = DESK.z1 - DESK.z0
  const dd = DESK.x1 - DESK.x0
  k.box(dw, 0.04, dd, M.wood, 0, DESK.h - 0.04, 0, { parent: desk })
  k.box(dw - 0.1, 0.006, dd - 0.1, k.mat('#3e5a3e', { rough: 0.95 }), 0, DESK.h - 0.001, 0, { parent: desk })
  for (const s of [-1, 1]) k.box(0.38, DESK.h - 0.06, dd - 0.06, M.woodD, s * (dw / 2 - 0.21), 0.02, 0, { parent: desk })
  k.bake(desk)
  const books = k.group((DESK.x0 + DESK.x1) / 2, DESK.h, (DESK.z0 + DESK.z1) / 2)
  const bindM = [k.mat('#4a2e22', { rough: 0.7 }), k.mat('#2e3a4a', { rough: 0.7 }), k.mat('#4a4232', { rough: 0.7 })]
  const closed = k.group(0, 0, 0, { parent: books })
  for (let i = 0; i < 7; i++) {
    const zz = -0.42 + (i % 3) * 0.36
    const yy = Math.floor(i / 3) * 0.075
    const b = k.box(0.42, 0.07, 0.3, bindM[i % 3], Math.sin(i * 2.1) * 0.06, yy, zz + Math.cos(i) * 0.03, { parent: closed, ry: Math.sin(i * 1.3) * 10 })
    b.castShadow = true
    k.box(0.4, 0.05, 0.005, M.paperY, Math.sin(i * 2.1) * 0.06, yy + 0.01, zz + Math.cos(i) * 0.03 + 0.15, { parent: closed, cast: false })
  }
  // раскрытые: книги учета и распределения, алфавитная книга — «зеркало жизни»
  const open = k.group(0, 0, 0, { parent: books })
  const pages = k.mat('#ffffff', { map: ledgerTex('angelov'), rough: 0.9 })
  for (const [zz, rot] of [
    [-0.36, 4],
    [0.3, -6],
  ] as const) {
    const ob = k.group(0.02, 0, zz, { parent: open, ry: 90 + rot })
    k.box(0.62, 0.02, 0.44, bindM[0], 0, 0, 0, { parent: ob })
    k.box(0.6, 0.012, 0.42, M.paperY, 0, 0.02, 0, { parent: ob })
    k.plane(0.58, 0.4, pages, 0, 0.033, 0, { parent: ob, rx: -90 })
  }
  open.visible = false
  const deskCandle = candlestick(k, M, k.root)
  deskCandle.g.position.set(DESK.x1 - 0.12, DESK.h, DESK.z1 - 0.1)
  deskCandle.g.visible = false
  // узенькая девичья постелька: кружевной подзор, горка подушек под накидкой
  const bed = k.group((BED.x0 + BED.x1) / 2, 0, (BED.z0 + BED.z1) / 2, { parent: g })
  const bl = BED.z1 - BED.z0
  const bw = BED.x1 - BED.x0
  for (const s of [-1, 1]) {
    k.box(bw + 0.04, s < 0 ? 0.95 : 0.7, 0.04, M.wood, 0, 0, (s * bl) / 2, { parent: bed })
    k.ball(0.03, M.woodD, (-bw / 2 - 0.02) * 1, s < 0 ? 0.97 : 0.72, (s * bl) / 2, { parent: bed })
    k.ball(0.03, M.woodD, bw / 2 + 0.02, s < 0 ? 0.97 : 0.72, (s * bl) / 2, { parent: bed })
  }
  k.box(bw, 0.2, bl - 0.04, M.wood, 0, 0.18, 0, { parent: bed })
  soft(k, bw - 0.04, 0.12, bl - 0.06, 0.04, M.linen, 0, 0.38, 0, bed)
  k.box(bw + 0.02, 0.26, bl - 0.04, k.mat('#efe8d8', { rough: 1 }), 0, 0.14, 0, { parent: bed })
  for (let i = 0; i < 3; i++) soft(k, bw - 0.12 - i * 0.08, 0.1, 0.32 - i * 0.04, 0.04, M.linen, 0, 0.5 + i * 0.09, -bl / 2 + 0.24, bed)
  k.box(bw - 0.2, 0.004, 0.3, k.mat('#f4eee2', { rough: 1, transparent: true, opacity: 0.9 }), 0, 0.79, -bl / 2 + 0.24, { parent: bed, cast: false })
  k.bake(bed)
  // божница с лампадкой
  const ic = k.group(ICON[0], ICON[1], ICON[2], { parent: g, ry: -45 })
  k.box(0.32, 0.02, 0.2, M.woodD, 0, -0.02, 0, { parent: ic })
  k.box(0.2, 0.26, 0.02, k.mat('#8a6a2a', { rough: 0.4, metal: 0.5 }), 0, 0, -0.06, { parent: ic })
  k.box(0.14, 0.18, 0.01, k.mat('#3a2a1e', { rough: 0.8 }), 0, 0.04, -0.045, { parent: ic, cast: false })
  k.cyl(0.003, 0.003, 0.22, M.brass, 0, -0.26, 0.05, { parent: ic, seg: 3, cast: false })
  k.cyl(0.03, 0.02, 0.05, k.mat(RED, { rough: 0.3, transparent: true, opacity: 0.85 }), 0, -0.3, 0.05, { parent: ic, seg: 10, cast: false })
  const lampada = k.ball(0.009, k.glow('#ffb060'), 0, -0.25, 0.05, { parent: ic, scale: [1, 1.8, 1], cast: false })

  // ── двор: крыльцо под козырьком, дверь со звонком, забор, задник ──
  const step = k.mat('#5a4a3a', { rough: 1 })
  k.box(0.5, -GY / 2, 1.4, step, XL - T - 0.55, GY, (EDOOR.z0 + EDOOR.z1) / 2, { parent: g })
  k.box(0.32, -GY, 1.4, step, XL - T - 0.16, GY, (EDOOR.z0 + EDOOR.z1) / 2, { parent: g })
  const can = k.group(XL - T, EDOOR.h + 0.32, (EDOOR.z0 + EDOOR.z1) / 2, { parent: g })
  k.box(0.7, 0.05, 1.5, k.mat('#4a4844', { rough: 0.7, metal: 0.3 }), -0.35, 0, 0, { parent: can, rz: -14 })
  for (const s of [-1, 1]) rod(k, [-0.02, -0.3, s * 0.6], [-0.6, -0.06, s * 0.6], 0.02, M.woodD, can, 6)
  // забор с калиткой
  const fenceM = k.mat('#4a4034', { rough: 1 })
  const fg = k.group(0, 0, 0, { parent: g })
  for (let x = -14.2; x < XL - T - 0.05; x += 0.17) {
    if (x > -9.7 && x < -8.7) continue
    k.box(0.13, 1.3 + Math.sin(x * 7) * 0.08, 0.03, fenceM, x, GY, -4.0, { parent: fg, rz: Math.sin(x * 13) * 2 })
  }
  for (const y of [0.3, 1.0]) k.box(XL - T + 14.2, 0.08, 0.05, fenceM, (-14.2 + XL - T) / 2, GY + y, -4.04, { parent: fg })
  k.bake(fg)
  const gate = k.group(-9.7, GY, -4.0, { parent: g, ry: -50 })
  for (let i = 0; i < 6; i++) k.box(0.13, 1.25, 0.03, fenceM, 0.08 + i * 0.165, 0, 0, { parent: gate })
  k.box(1.0, 0.07, 0.04, fenceM, 0.5, 0.4, -0.02, { parent: gate })
  // лужи — отражают небо
  k.puddle(-8.0, 0.4, 0.9, 0.5, GY + 0.004)
  k.puddle(-9.6, -1.8, 0.6, 0.35, GY + 0.004)
  // задник: Гусище ночью
  k.plane(36, 11, new THREE.MeshBasicMaterial({ map: backdropTex(), fog: false }), -6, 3.0, ZB - T - 10, { parent: g })

  // кровля: двускатная, конёк — вдоль глубины (фронтон — в разрезе)
  const rx0 = XL - T - 0.45
  const rx1 = XR + T + 0.45
  const rise = 2.4
  k.extrude(
    [
      [XL - T, 0],
      [XR + T, 0],
      [(XL + XR) / 2, rise],
    ],
    ZF - ZB + T,
    k.mat('#2e2620', { rough: 1 }),
    0,
    H + 0.275,
    ZF,
    { parent: g },
  )
  const len = Math.hypot((rx1 - rx0) / 2, rise + 0.2)
  const ang = Math.atan2(rise + 0.2, (rx1 - rx0) / 2)
  for (const s of [-1, 1]) {
    const r = k.box(len, 0.12, ZF - ZB + T + 0.5, k.texN(planks('#4a4238', { dir: 'v', n: 12, worn: 1, key: 'ar-roof' }), 4, 1, { rough: 0.9 }), 0, 0, 0, { parent: g })
    r.geometry.translate((s * len) / 2, 0, 0)
    r.position.set(s < 0 ? rx1 : rx0, H + 0.1, (ZB - T + ZF) / 2)
    r.rotation.z = s * ang
  }
  k.box(0.45, 1.6, 0.45, k.mat('#6a5040', { rough: 1 }), 1.6, H + 1.2, -1.6, { parent: g })
  k.bake(g)

  // входная дверь — на петлях у задней кромки проёма; на ней снаружи — звонок «прошу крутить»
  const door = k.group(XL - T / 2, 0, EDOOR.z0)
  const doorM = k.tex(planks('#4e3a28', { dir: 'v', n: 6, worn: 0.9, key: 'ar-door' }), [0.9, 2.0], { rough: 0.8 })
  k.box(0.05, EDOOR.h - 0.02, EDOOR.z1 - EDOOR.z0 - 0.03, doorM, 0, 0, (EDOOR.z1 - EDOOR.z0) / 2, { parent: door })
  k.ball(0.022, M.brass, -0.04, 1.0, EDOOR.z1 - EDOOR.z0 - 0.1, { parent: door, cast: false })
  k.ball(0.022, M.brass, 0.04, 1.0, EDOOR.z1 - EDOOR.z0 - 0.1, { parent: door, cast: false })
  const bellG = k.group(-0.03, 1.32, (EDOOR.z1 - EDOOR.z0) / 2, { parent: door, ry: -90 })
  k.cyl(0.08, 0.08, 0.012, M.brass, 0, 0, 0, { parent: bellG, rx: 90, seg: 24 })
  k.plane(0.155, 0.155, k.mat('#ffffff', { map: bellTex(), rough: 0.35, metal: 0.6, transparent: true }), 0, 0, 0.0135, { parent: bellG })
  const bellKey = k.group(0, 0, 0.014, { parent: bellG })
  k.cyl(0.012, 0.012, 0.03, M.brass, 0, 0, 0.015, { parent: bellKey, rx: 90, seg: 8 })
  k.box(0.07, 0.022, 0.012, M.brass, 0, -0.011, 0.034, { parent: bellKey })

  const lamp = hangingLamp(k, M, LAMP)
  return {
    door,
    bellKey,
    lamp,
    lampada,
    hallCabs,
    bundles,
    books: { closed, open, pages },
    deskCandle,
    table: { top, ashtray, glass, carafe, coinsPile, coinsRow, receipt },
  }
}

// ───────────── люди ─────────────

const snapP = new THREE.Vector3()
/**
 * Вид на говорящего — сразу после перестановки куклы: движок читает вид в момент показа строки, а trackView
 * обновит его только на следующем кадре — без этого камера уезжает на прежнее место куклы.
 */
function snapView(view: View3D, d: Doll, clock: number, o: { down?: number; w?: number; h?: number; yawMax?: number } = {}): void {
  if (!d.root.visible) return
  d.update(clock, 0)
  d.root.updateMatrixWorld(true)
  d.head.getWorldPosition(snapP)
  view.at = [snapP.x, snapP.y - (o.down ?? 0.1), snapP.z]
  view.w = o.w ?? 1.35
  view.h = o.h ?? 1.0
  let a = d.v.turn ?? 0
  while (a > 180) a -= 360
  while (a < -180) a += 360
  const m = o.yawMax ?? 35
  view.yaw = Math.min(m, Math.max(-m, a * 0.55))
  view.pitch = 6
}

const STAND: Pose = { legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], sit: false, lean: 0, twist: 0, bow: 0 }

function people(k: Kit, M: Mats, R: House, views: Record<string, View3D>): void {
  const ostap = doll(k, OSTAP_VEST, 0, 0, STAND)
  const korob = doll(k, KOROB, 0, 0, STAND)
  const korobN = doll(k, KOROB_NIGHT, 0, 0, STAND)
  const fyodor = doll(k, FYODOR_COAT, 0, 0, STAND)
  for (const d of [ostap, korob, korobN, fyodor]) d.root.visible = false
  k.talker('ostap', ostap)
  k.talker('korob', korob)
  k.talker('korob', korobN)
  k.talker('fyodor', fyodor)
  let kd: Doll = korob
  trackView(k, views.ostap, () => (ostap.root.visible ? ostap : null), { yawMax: 40 })
  trackView(k, views.korob, () => (kd.root.visible ? kd : null), { yawMax: 40, w: 1.2, h: 0.9, down: 0.08 })
  trackView(k, views.fyodor, () => (fyodor.root.visible ? fyodor : null), { yawMax: 40 })

  // реквизит: свеча в руке, пачка «В», пять ордеров веером, расписка у Остапа, колбаска с золотыми у отца Федора
  const candleH = inHand(k, korob, 'R', 0, -0.07, 0.03)
  const hc = candlestick(k, M, candleH)
  hc.g.position.y = -0.02
  candleH.visible = false
  const bundleH = inHand(k, korob, 'L', 0.04, -0.07, 0.06)
  k.box(0.3, 0.08, 0.24, M.green, 0, -0.04, 0, { parent: bundleH })
  k.box(0.31, 0.088, 0.012, M.twine, 0, -0.044, 0, { parent: bundleH, cast: false })
  bundleH.visible = false
  const fiveH = inHand(k, korob, 'R', 0, -0.07, 0.05, [0, 0, 0])
  const ordM = k.mat('#ffffff', { map: orderTex(), rough: 0.9, side: THREE.DoubleSide })
  for (let i = 0; i < 5; i++) k.plane(0.09, 0.125, ordM, (i - 2) * 0.025, 0.02, 0.0, { parent: fiveH, rz: (i - 2) * 14 })
  fiveH.visible = false
  const brunsH = inHand(k, korob, 'R', 0, -0.07, 0.05)
  k.plane(0.09, 0.125, ordM, 0, 0.02, 0, { parent: brunsH, rz: 10 })
  brunsH.visible = false
  const receiptH = inHand(k, ostap, 'R', 0, -0.08, 0.05, [0, 0, 20])
  k.plane(0.16, 0.11, k.mat('#ffffff', { map: receiptTex(), rough: 0.9, side: THREE.DoubleSide }), 0, 0.05, 0, { parent: receiptH })
  receiptH.visible = false
  const ordersO = inHand(k, ostap, 'R', 0, -0.07, 0.05)
  for (let i = 0; i < 5; i++) k.plane(0.09, 0.125, ordM, (i - 2) * 0.012, 0.02, 0, { parent: ordersO, rz: (i - 2) * 6 })
  ordersO.visible = false
  const sausage = inHand(k, fyodor, 'R', 0, -0.06, 0.04)
  k.cyl(0.022, 0.022, 0.18, k.mat('#6a5a48', { rough: 1 }), 0, -0.09, 0, { parent: sausage, rz: 80, seg: 8 })
  sausage.visible = false
  // свет свечи — ходит со свечой
  const candleLight = new THREE.PointLight('#ffb05a', 0, 4.6, 1.4)
  k.root.add(candleLight)
  const cHalo = sprite('#ffc070', 0.32, 0, 0, 0, 0.0, k.root)

  const cueO = new Cue()
  const cueK = new Cue()
  const cueF = new Cue()
  let os = ''
  let ks = ''
  let fs = ''
  const walk = async (d: Doll, cue: Cue, id: number, pts: [number, number][], speed: number) => {
    for (const [x, z] of pts) {
      if (!cue.live(id)) return
      await d.walkTo(x, z, speed)
    }
  }
  const SIT_O = { sit: true, seat: 0.46 }
  const enterO = (s: string) => {
    const id = cueO.next()
    ostap.root.rotation.x = 0
    switch (s) {
      case 'porch':
        ostap.place(XL - T - 0.95, (EDOOR.z0 + EDOOR.z1) / 2 + 0.7, turnTo(XL - T - 0.95, -0.5, XL - T, -1.1)).set({ ...STAND, armL: ARMS.down, armR: [30, -10, 40, 0], head: [0, 4, 0] })
        ostap.root.position.y = GY
        break
      case 'ring':
        // «крутнул звонок»: рука — к тарелке звонка на двери
        ostap.place(XL - T - 0.62, (EDOOR.z0 + EDOOR.z1) / 2 + 0.38, 115).set({ ...STAND, armR: [82, -10, 20, 0], armL: ARMS.down, head: [0, 0, 0] })
        ostap.root.position.y = GY / 2
        break
      case 'dark':
        ostap.place(XL + 0.35, -1.25, 50).set({ ...STAND, armL: [30, 10, 30, 0], armR: [30, 10, 30, 0], head: [0, -6, 0] })
        ostap.root.position.y = 0
        break
      case 'led':
        ostap.place(-3.9, -0.8, 90).set({ ...STAND, armR: [50, -10, 20, 0] })
        ostap.root.position.y = 0
        void walk(ostap, cueO, id, [PATH_IN[4], [CH_L[0] - 0.55, CH_L[1] + 0.3]], 0.75)
        break
      case 'sit':
      case 'smile':
      case 'pat':
        ostap.place(CH_L[0] - 0.02, CH_L[1], 90).set({
          ...SIT_O,
          bow: s === 'smile' ? -4 : 2,
          armL: ARMS.lap,
          armR: s === 'pat' ? [20, -20, 60, -20] : [36, -6, 60, -20],
          head: s === 'smile' ? [0, -4, 12] : [0, 2, 0],
        })
        break
      case 'follow':
        ostap.place(XD - 0.6, BDOOR.z0 + 0.4, 90).set({ ...STAND })
        void walk(ostap, cueO, id, [
          [XD + 0.7, (BDOOR.z0 + BDOOR.z1) / 2 + 0.2],
          [3.3, -0.55],
        ], 0.8).then(() => (cueO.live(id) ? ostap.pose({ turn: turnTo(3.3, -0.55, 2.3, SH.z) }, 0.5) : undefined))
        break
      case 'look':
        // «восхищенный Остап»: руки врозь перед шкафом
        ostap.place(3.6, -0.25, turnTo(3.6, -0.25, 2.3, SH.z)).set({ ...STAND, bow: -6, armL: [50, 20, 30, 0], armR: [50, 20, 30, 0], head: [0, -14, 0] })
        break
      case 'take':
        ostap.place(3.0, -0.75, turnTo(3.0, -0.75, 2.1, -1.35)).set({ ...STAND, armR: [70, -6, 20, -10], armL: ARMS.down, head: [0, 10, 0] })
        break
      case 'pocket':
        // «засунул их на самое дно бокового кармана»
        ostap.place(3.0, -0.75, -40).set({ ...STAND, armR: [10, 4, 30, 0], armL: ARMS.down, head: [0, 16, 0] })
        break
      case 'receipt':
        ostap.place(-1.9, -0.25, turnTo(-1.9, -0.25, -1.0, -0.95)).set({ ...STAND, armR: [80, -10, 50, -10], armL: ARMS.back, head: [0, 6, 0] })
        break
      case 'shake':
        ostap.place(-1.55, -0.2, 90).set({ ...STAND, armR: [62, -12, 20, 0], armL: ARMS.back, bow: 10, head: [0, 10, 0] })
        break
      case 'go':
        ostap.place(-2.2, -0.25, -90).set({ ...STAND })
        void walk(ostap, cueO, id, [[XH + 0.35, -1.05]], 0.9)
        break
      case 'door':
        // «Тише, дурак» — в проёме передней, обернулся к хозяину
        ostap.place(XH + 0.42, -0.95, 100).set({ ...STAND, bow: -6, armR: [70, 20, 40, 0], armL: ARMS.down, head: [0, -10, 0] })
        break
    }
  }
  const korShow = (night: boolean) => {
    const want = night ? korobN : korob
    if (want !== kd) {
      kd.root.visible = false
      kd = want
    }
    kd.root.visible = true
  }
  const enterK = (s: string) => {
    const id = cueK.next()
    korShow(s === 'pray' || s === 'bed')
    const d = kd
    d.root.rotation.x = 0
    d.root.position.y = 0
    switch (s) {
      case 'dark':
        // «В темноте кто-то дышал на Остапа»
        d.place(XL + 0.42, -0.5, 200).set({ ...STAND, bow: 20, armL: ARMS.down, armR: ARMS.down, head: [0, 10, 0] })
        break
      case 'lead':
        d.place(XH - 0.1, -1.0, 90).set({ ...STAND, bow: 10, armL: [40, 30, 30, 0], armR: ARMS.down })
        void walk(d, cueK, id, [[XH + 0.5, -1.0], [-1.4, -0.3]], 0.75)
        break
      case 'bow':
        // «Спина старичка пришла в движение и утвердительно выгнулась»
        d.place(CH_R[0] + 0.05, CH_R[1] + 0.45, -100).set({ ...STAND, bow: 38, armL: ARMS.front, armR: ARMS.front, head: [0, -20, 0] })
        break
      case 'sit':
      case 'books_sit':
        d.place(CH_R[0] + 0.02, CH_R[1], -90).set({ sit: true, seat: 0.46, bow: 14, armL: ARMS.lap, armR: [40, -6, 50, -20], head: [0, -6, 0] })
        break
      case 'wriggle':
      case 'titter':
        d.place(CH_R[0] + 0.05, CH_R[1] + 0.45, -100).set({ ...STAND, bow: 18, armL: ARMS.front, armR: ARMS.front, head: [0, 0, 0] })
        break
      case 'candle':
        // «Он зажег свечу и повел Остапа в соседнюю комнату»
        d.place(XD - 0.5, BDOOR.z0 + 0.25, 90).set({ ...STAND, armR: [62, -10, 50, -10], armL: ARMS.down })
        void walk(d, cueK, id, [
          [XD + 0.6, (BDOOR.z0 + BDOOR.z1) / 2],
          [2.05, -1.6],
        ], 0.75).then(() => (cueK.live(id) ? d.pose({ turn: 140 }, 0.5) : undefined))
        break
      case 'tiptoe': {
        // «поднявшись на цыпочки, достал нужную пачку»: ячейка «В» — верхний ряд
        const [cx] = cellAt('В')
        d.place(cx, SH.z + SH.d / 2 + 0.32, 180).set({ ...STAND, armL: [168, 6, 10, 0], armR: [150, -6, 20, 0], head: [0, -26, 0] })
        d.root.position.y = 0.07
        break
      }
      case 'bundle':
        d.place(2.0, -1.45, 50).set({ ...STAND, armL: [52, -10, 60, -20], armR: [30, -10, 60, -20], head: [0, 14, 0] })
        break
      case 'sort':
        // «с любовью стал расправлять пачку зеленых корешков»
        d.place(2.05, -1.4, 50).set({ ...STAND, bow: 10, armL: [52, -14, 70, -30], armR: [56, -10, 64, -20], head: [0, 22, 0] })
        break
      case 'books':
        d.place(DESK.x1 + 0.32, -0.6, -90).set({ ...STAND, bow: 22, armR: [58, -10, 40, -20], armL: [40, 6, 40, 0], head: [0, 20, 0] })
        break
      case 'write':
        d.place(CH_R[0] + 0.02, CH_R[1], -90).set({ sit: true, seat: 0.46, bow: 26, armL: [40, -10, 60, -20], armR: [58, -12, 70, -30], head: [0, 26, 0] })
        break
      case 'shake':
        d.place(-1.05, -0.2, -90).set({ ...STAND, bow: 4, armR: [50, -10, 20, 0], armL: ARMS.down, head: [0, -6, 0] })
        break
      case 'look':
        d.place(-0.5, -0.3, -110).set({ ...STAND, bow: 14, armL: ARMS.down, armR: ARMS.down, head: [0, 26, 0] })
        break
      case 'ask':
        d.place(-1.05, -0.3, -100).set({ ...STAND, bow: 8, armL: ARMS.down, armR: [30, -10, 40, 0], head: [0, 0, 0] })
        break
      case 'reach':
        // «вытянул вперед хилую свою лапку»
        d.place(-1.6, -0.6, -100).set({ ...STAND, bow: 16, armR: [84, -6, 10, 0], armL: ARMS.down, head: [0, -6, 0] })
        break
      case 'street':
        // «постоял на ледяном ветерке минуты две»
        d.place(XL - T - 1.45, -0.3, -120).set({ ...STAND, bow: 8, armL: ARMS.chest, armR: ARMS.crossedB, head: [0, 4, 0] })
        d.root.position.y = GY
        break
      case 'fume':
        d.place(-1.1, -0.15, 20).set({ ...STAND, bow: 18, armL: ARMS.down, armR: ARMS.down, head: [0, 20, 0] })
        break
      case 'kick':
        // «принялся пинать ногою стол»
        d.place(-1.1, -0.18, 180).set({ ...STAND, armL: [40, 30, 20, 0], armR: [40, 30, 20, 0], head: [0, 10, 0] })
        break
      case 'rant':
        d.place(-1.3, -0.2, 160).set({ ...STAND, bow: -6, armR: [140, 10, 30, 0], armL: [60, 20, 40, 0], head: [0, -10, 0] })
        break
      case 'fetch':
        // «потянул к себе чье-то пальто» — в передней
        d.place(XH - 0.25, -0.95, -90).set({ ...STAND, bow: 10, armR: [70, -10, 10, 0], armL: ARMS.down, head: [0, 0, 0] })
        void walk(d, cueK, id, [[XH + 0.3, -1.05], [-1.6, -0.35]], 0.7)
        break
      case 'sitf':
        d.place(CH_R[0] + 0.02, CH_R[1], -90).set({ sit: true, seat: 0.46, bow: 8, armL: ARMS.lap, armR: [40, -6, 50, -20], head: [0, -4, 0] })
        break
      case 'count':
        d.place(CH_R[0] + 0.02, CH_R[1], -90).set({ sit: true, seat: 0.46, bow: 24, armL: [44, -10, 60, -24], armR: [48, -14, 70, -30], head: [0, 26, 0] })
        break
      case 'pop': {
        // «взял с полки пачку ордеров генеральши Поповой»
        const [cx] = cellAt('П')
        d.place(cx, SH.z + SH.d / 2 + 0.34, 180).set({ ...STAND, armL: [92, 6, 20, 0], armR: [88, -6, 20, 0], head: [0, 6, 0] })
        break
      }
      case 'give':
        d.place(-0.45, -0.55, -110).set({ ...STAND, bow: 18, armR: [66, -6, 20, -10], armL: ARMS.down, head: [0, -10, 0] })
        break
      case 'laugh':
        d.place(-0.6, -0.4, 150).set({ ...STAND, bow: 10, armL: ARMS.front, armR: ARMS.front, head: [0, 10, 0] })
        break
      case 'gold':
        // «долго сидел, сонно глядя на пять светлых кружочков»
        d.place(CH_R[0] + 0.02, CH_R[1], -90).set({ sit: true, seat: 0.46, bow: 22, armL: [50, -10, 80, -40], armR: [50, -10, 80, -40], head: [0, 30, 0] })
        break
      case 'pray':
        // «невнимательно помолился богу»: перед божницей
        d.place(ICON[0] - 0.65, ICON[2] + 0.75, 135).set({ ...STAND, bow: 12, armR: [70, -20, 120, -40], armL: ARMS.down, head: [0, -12, 0] })
        break
      case 'bed':
        // «лег в узенькую девичью постельку и озабоченно заснул»
        d.place((BED.x0 + BED.x1) / 2, BED.z0 + 0.12, 0).set({ ...STAND, armL: [10, 6, 30, -10], armR: [10, 6, 30, -10], head: [0, -6, 0] })
        d.root.rotation.x = -Math.PI / 2
        d.root.position.set((BED.x0 + BED.x1) / 2, 0.61, BED.z0 + 0.1 + KOROB.h)
        break
    }
  }
  const enterF = (s: string) => {
    const id = cueF.next()
    fyodor.root.position.y = 0
    fyodor.hat(false)
    switch (s) {
      case 'porch':
        // «Звонок «прошу крутить» давно уже вертела чья-то неуверенная рука»
        fyodor.place(XL - T - 0.62, (EDOOR.z0 + EDOOR.z1) / 2 + 0.4, 115).set({ ...STAND, bow: 6, armR: [80, -10, 20, 0], armL: ARMS.down, head: [0, 4, 0] })
        fyodor.root.position.y = GY / 2
        break
      case 'hall':
        // «запутавшегося в лабиринте шкафов»
        fyodor.place(XL + 0.45, -1.2, 60).set({ ...STAND, bow: 8, armL: [70, 30, 20, 0], armR: [70, 30, 20, 0], head: [0, 6, 0] })
        void walk(fyodor, cueF, id, [
          [XL + 0.4, -0.35],
          [-4.95, -0.9],
          [XL + 0.4, -0.4],
          [-4.55, -0.3],
        ], 0.5)
        break
      case 'led':
        fyodor.place(-4.25, -0.6, 90).set({ ...STAND, bow: 10, armL: [60, 20, 20, 0], armR: ARMS.down, head: [0, 4, 0] })
        void walk(fyodor, cueF, id, [[XH + 0.15, -1.05], [-2.15, -0.35]], 0.7)
        break
      case 'in':
        fyodor.place(-2.25, -0.3, 110).set({ ...STAND, bow: 14, armL: [40, 6, 60, -20], armR: ARMS.down, head: [0, 8, 0] })
        fyodor.hat(true, 'L')
        break
      case 'sit':
      case 'pay':
      case 'pour':
      case 'take':
        fyodor.place(CH_L[0] - 0.02, CH_L[1], 90).set({
          sit: true,
          seat: 0.46,
          bow: s === 'pour' ? 20 : 6,
          armL: s === 'pay' ? [40, -30, 120, -60] : ARMS.lap,
          armR: s === 'pay' ? [44, -24, 110, -40] : s === 'pour' ? [60, -6, 40, -20] : s === 'take' ? [64, -6, 20, -10] : ARMS.lap,
          head: [0, s === 'pour' ? 20 : 4, 0],
        })
        fyodor.hat(true, 'L')
        break
      case 'shake':
        // «долго восторженно тряс руку архивариуса»
        fyodor.place(-1.65, -0.2, 90).set({ ...STAND, bow: 16, armR: [62, -12, 20, 0], armL: [50, 10, 40, 0], head: [0, 4, 0] })
        fyodor.hat(true, 'L')
        break
      case 'run':
        // «ударившись несчетное количество раз о шкафы в передней, убежал в ночную темноту»
        fyodor.place(XH + 0.1, -1.05, -90).set({ ...STAND, bow: 10, armL: [60, 20, 20, 0], armR: [60, 20, 20, 0] })
        void walk(fyodor, cueF, id, [
          [-3.85, -0.75],
          [-4.55, -0.4],
          [XL + 0.4, -0.5],
          [XL + 0.3, -1.2],
          [XL - T - 0.8, -1.2],
          [-9.5, -0.2],
        ], 1.0)
        break
    }
  }
  const O_STATES = ['porch', 'ring', 'dark', 'led', 'sit', 'smile', 'pat', 'follow', 'look', 'take', 'pocket', 'receipt', 'shake', 'go', 'door']
  const K_STATES = ['dark', 'lead', 'bow', 'sit', 'wriggle', 'titter', 'candle', 'tiptoe', 'bundle', 'sort', 'books', 'write', 'shake', 'look', 'ask', 'reach', 'street', 'fume', 'kick', 'rant', 'fetch', 'sitf', 'count', 'pop', 'give', 'laugh', 'gold', 'pray', 'bed']
  const F_STATES = ['porch', 'hall', 'led', 'in', 'sit', 'pay', 'pour', 'take', 'shake', 'run']
  let doorTo = 0
  let page = 'angelov'
  k.flagHooks.push((f) => {
    const o = O_STATES.includes(f.ostap ?? '') ? f.ostap : ''
    ostap.root.visible = o !== ''
    if (o !== os) {
      os = o
      if (o) enterO(o)
      else cueO.next()
    }
    const kk = K_STATES.includes(f.korob ?? '') ? f.korob : ''
    if (!kk) korob.root.visible = korobN.root.visible = false
    if (kk !== ks) {
      ks = kk
      if (kk) enterK(kk)
      else cueK.next()
    } else if (kk) korShow(kk === 'pray' || kk === 'bed')
    const fy = F_STATES.includes(f.fyodor ?? '') ? f.fyodor : ''
    fyodor.root.visible = fy !== ''
    if (fy !== fs) {
      fs = fy
      if (fy) enterF(fy)
      else cueF.next()
    }
    // реквизит
    const c = f.candle ?? ''
    candleH.visible = c === 'hand' && kd === korob && korob.root.visible
    R.deskCandle.g.visible = c === 'desk'
    const ord = f.orders ?? ''
    bundleH.visible = ord === 'bundle' || ks === 'tiptoe' || ks === 'bundle' || ks === 'sort'
    fiveH.visible = ord === 'five' && ks !== 'pop'
    brunsH.visible = ks === 'give' || (ks === 'pop' && ord === 'bruns')
    R.bundles['В'].visible = !(ord === 'bundle' || ord === 'five' || ks === 'tiptoe' || ks === 'bundle' || ks === 'sort')
    R.bundles['П'].visible = ks !== 'pop'
    ordersO.visible = os === 'take' && ord === 'given'
    receiptH.visible = f.receipt === 'ostap' && (os === 'receipt' || os === 'shake' || os === 'go' || os === 'door')
    R.table.receipt.visible = f.receipt === 'write'
    sausage.visible = fs === 'pay' || fs === 'pour'
    R.books.open.visible = f.books === 'open'
    R.books.closed.visible = f.books !== 'open'
    const pg = f.page ?? 'angelov'
    if (pg !== page) {
      page = pg
      R.books.pages.map = ledgerTex(pg)
      R.books.pages.needsUpdate = true
    }
    R.table.coinsPile.visible = f.gold === 'pile'
    R.table.coinsRow.visible = f.gold === 'row'
    doorTo = f.door === 'open' ? -1.5 : 0
    snapView(views.ostap, ostap, clock)
    snapView(views.korob, kd, clock, { w: 1.2, h: 0.9, down: 0.08 })
    snapView(views.fyodor, fyodor, clock)
  })

  let clock = 0
  let kickAt = -10
  let crashAt = -10
  let slamAt = -10
  let bellAt = -10
  k.fx('kick', 2.4, (p) => {
    if (p < 0.03) kickAt = clock
  })
  k.fx('crash', 2.0, (p) => {
    if (p < 0.03) crashAt = clock
  })
  k.fx('slam', 1.2, (p) => {
    if (p < 0.03) slamAt = clock
  })
  k.fx('bell', 1.8, (p) => {
    if (p < 0.03) bellAt = clock
  })
  let doorA = 0
  const cw = new THREE.Vector3()
  k.anim((t, dt) => {
    clock = t
    // дверь: открыта по флагу; захлопывается с треском
    const tgt = t > slamAt && t < slamAt + 1.5 ? 0 : doorTo
    doorA += (tgt - doorA) * Math.min(1, dt * (tgt > doorA ? 14 : 3))
    R.door.rotation.y = doorA
    // звонок крутится
    const bp = t - bellAt
    R.bellKey.rotation.z = bp >= 0 && bp < 1.8 ? Math.sin(bp * 9) * 1.4 * (1 - bp / 1.8) : 0
    if (os === 'ring') ostap.v.armR3 = bp >= 0 && bp < 1.8 ? Math.sin(bp * 9) * 30 : 0
    if (fs === 'porch') fyodor.v.armR3 = Math.sin(t * 6) * 20
    // пинок: стол подпрыгивает, пепельница скачет, стакан чокается с графином
    const kp = t - kickAt
    const jump = kp >= 0 && kp < 2.4 ? Math.abs(Math.sin(kp * 9)) * 0.03 * (1 - kp / 2.4) : 0
    R.table.top.position.y = jump * 0.4
    R.table.ashtray.position.y = 0.748 + jump * 1.6
    R.table.ashtray.rotation.z = jump * 6
    R.table.glass.position.x = -0.25 + Math.sin(kp * 14) * jump * 0.8
    R.table.glass.rotation.z = Math.sin(kp * 14) * jump * 4
    if (ks === 'kick') {
      // нога — кегля: качается вся фигура
      kd.v.lean = Math.sin(t * 9) * 6
      kd.v.bow = -6 + Math.abs(Math.sin(t * 9)) * 10
    }
    // шкафы качаются, когда в них тычется отец Федор
    const cp = t - crashAt
    R.hallCabs.forEach((c, i) => {
      c.rotation.z = cp >= 0 && cp < 2 ? Math.sin(cp * 18 + i) * 0.025 * (1 - cp / 2) : 0
    })
    // повадки: гибкая спина
    if (ks === 'wriggle') kd.v.bow = 18 + Math.sin(t * 2.4) * 16
    else if (ks === 'titter') {
      kd.v.bow = 14 + Math.sin(t * 14) * 4
      kd.v.lean = Math.sin(t * 7) * 5
    } else if (ks === 'bow') kd.v.bow = 34 + Math.sin(t * 1.6) * 6
    else if (ks === 'dark') kd.v.bow = 20 + Math.sin(t * 1.2) * 3
    else if (ks === 'rant') kd.v.armR0 = 140 + Math.sin(t * 6) * 18
    else if (ks === 'street') kd.v.lean = Math.sin(t * 1.7) * 3
    else if (ks === 'write') kd.v.armR2 = 70 + Math.sin(t * 8) * 10
    else if (ks === 'count') kd.v.armR0 = 48 + Math.sin(t * 5) * 8
    else if (ks === 'laugh') {
      kd.v.bow = 10 + Math.abs(Math.sin(t * 8)) * 6
      kd.say(0.3)
    } else if (ks === 'gold') kd.v.headX = 30 + Math.sin(t * 0.4) * 6
    if (os === 'shake' || fs === 'shake') {
      const sh = Math.sin(t * (fs === 'shake' ? 9 : 4)) * (fs === 'shake' ? 14 : 6)
      if (os === 'shake') ostap.v.armR0 = 62 + sh
      if (fs === 'shake') fyodor.v.armR0 = 62 + sh
      kd.v.armR0 = 50 - sh
    }
    if (os === 'door') ostap.v.armR0 = 70 + Math.sin(t * 5) * 12
    if (os === 'pat') ostap.v.armR0 = 20 + Math.abs(Math.sin(t * 6)) * 14
    // свет свечи — за свечой
    const lit = candleH.visible ? hc.flame : R.deskCandle.g.visible ? R.deskCandle.flame : null
    if (lit) {
      lit.getWorldPosition(cw)
      candleLight.position.set(cw.x, cw.y + 0.05, cw.z)
      candleLight.intensity = 2.4 + Math.sin(t * 13) * 0.12 + Math.sin(t * 23) * 0.08
      cHalo.position.copy(cw)
      cHalo.material.opacity = 0.5
      lit.scale.y = 2 + Math.sin(t * 17) * 0.2
    } else {
      candleLight.intensity = 0
      cHalo.material.opacity = 0
    }
  })
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  // ночь: горит висячая лампа; снаружи — луна
  night: {
    sky: ['#05080e', '#0c141e', '#1a2430'],
    sun: { dir: [-0.78, 0.5, -0.38], color: '#a8bce0', power: 2.8 },
    hemi: { sky: '#46546a', ground: '#20180f', power: 0.5 },
    fog: { color: '#0c0e12', density: 0.006 },
    exposure: 1.55,
    sat: 0.44,
    lit: true,
    stars: 0.5,
    ink: '#0d0b09',
    paper: '#efdfc4',
    vignette: 0.62,
  },
  // лампа погашена: лампадка и луна в окне
  dark: {
    sky: ['#03050a', '#080d14', '#121a24'],
    sun: { dir: [-0.78, 0.5, -0.38], color: '#7088a8', power: 1.1 },
    hemi: { sky: '#2a3446', ground: '#140f0a', power: 0.3 },
    fog: { color: '#08090c', density: 0.006 },
    exposure: 2.0,
    sat: 0.4,
    stars: 0.6,
    ink: '#08060a',
    paper: '#e2d4bc',
    vignette: 0.72,
  },
}

const views: Record<string, View3D> = {
  wide: { at: [-1.6, 1.3, -0.95], w: 11.6, h: 4.2, pitch: 4 },
  // двор и крыльцо (камера — слева спереди)
  porch: { at: [XL - T - 0.2, 1.2, -1.0], w: 3.0, h: 2.6, yaw: -66, pitch: 4 },
  bell: { at: [XL - T - 0.05, 1.32, (EDOOR.z0 + EDOOR.z1) / 2], w: 0.5, h: 0.4, yaw: -84, pitch: 0 },
  street: { at: [XL - T - 1.3, 1.05, -0.5], w: 3.6, h: 2.8, yaw: -56, pitch: 6 },
  // передняя
  hall: { at: [(XL + XH) / 2, 1.1, -1.0], w: 3.0, h: 2.6, pitch: 8 },
  dark: { at: [XL + 0.7, 1.35, -1.15], w: 1.7, h: 1.25, yaw: 16, pitch: 4 },
  pawn: { at: [-4.5, 1.6, -1.8], w: 2.4, h: 1.8, pitch: 10 },
  // столовая
  dining: { at: [-1.1, 1.2, -1.0], w: 4.3, h: 2.7, pitch: 6 },
  table: { at: [TABLE.x, 0.95, TABLE.z], w: 2.4, h: 1.6, pitch: 22 },
  ashtray: { at: [TABLE.x + 0.32, 0.8, TABLE.z + 0.14], w: 0.5, h: 0.36, yaw: -10, pitch: 30 },
  coins: { at: [TABLE.x - 0.05, 0.76, TABLE.z + 0.24], w: 0.5, h: 0.36, pitch: 42 },
  receipt: { at: [TABLE.x - 0.18, 0.78, TABLE.z + 0.15], w: 0.6, h: 0.42, pitch: 50 },
  lamp: { at: [LAMP[0], LAMP[1] + 0.2, LAMP[2]], w: 1.0, h: 0.8, pitch: -6 },
  // тайная канцелярия
  chancery: { at: [2.7, 1.2, -1.0], w: 3.8, h: 2.6, pitch: 6 },
  shelves: { at: [(SH.x0 + SH.x1) / 2, 1.1, SH.z], w: 3.5, h: 2.3, pitch: 2 },
  letters: { at: [cellAt('В')[0], 1.75, SH.z + 0.2], w: 1.3, h: 0.9, pitch: 2 },
  lettersP: { at: [cellAt('П')[0] + 0.2, 1.1, SH.z + 0.2], w: 1.3, h: 0.9, pitch: 2 },
  books: { at: [(DESK.x0 + DESK.x1) / 2, DESK.h + 0.05, (DESK.z0 + DESK.z1) / 2], w: 1.5, h: 1.05, yaw: 30, pitch: 48 },
  desk: { at: [(DESK.x0 + DESK.x1) / 2 + 0.2, 0.95, (DESK.z0 + DESK.z1) / 2], w: 2.2, h: 1.6, yaw: 24, pitch: 16 },
  orders: { at: [2.15, 1.05, -1.3], w: 1.2, h: 0.85, yaw: 30, pitch: 12 },
  icon: { at: [ICON[0] - 0.3, 1.7, ICON[2] + 0.4], w: 1.9, h: 1.5, yaw: -20, pitch: 6 },
  bed: { at: [(BED.x0 + BED.x1) / 2 - 0.2, 0.75, (BED.z0 + BED.z1) / 2], w: 2.3, h: 1.6, yaw: -28, pitch: 20 },
  // говорящие
  ostap: { at: [-2.0, 1.2, -0.9], w: 1.35, h: 1.0 },
  korob: { at: [-0.15, 1.0, -0.9], w: 1.2, h: 0.9 },
  fyodor: { at: [-2.0, 1.2, -0.9], w: 1.35, h: 1.0 },
}

export const archive3d: Scene3D = {
  id: 'archive',
  title: 'Домик архивариуса',
  fov: 30,
  shadow: { center: [-1.2, 1.2, -1.0], size: 7.5 },
  cast: [OSTAP_VEST, KOROB, KOROB_NIGHT, FYODOR_COAT],
  defaultTime: 'night',
  times,
  build(k) {
    const M: Mats = {
      wood: k.mat('#6a4a30', { rough: 0.55 }),
      woodD: k.mat('#3e2a1c', { rough: 0.5 }),
      woodL: k.mat('#8a6a48', { rough: 0.5 }),
      brass: k.mat('#c9a24a', { rough: 0.3, metal: 0.85 }),
      iron: k.mat('#2a2622', { rough: 0.55, metal: 0.55 }),
      copper: k.mat('#b06a3a', { rough: 0.3, metal: 0.8 }),
      paper: k.mat('#ece6d6', { rough: 0.9 }),
      paperY: k.mat('#d8ccae', { rough: 0.95 }),
      twine: k.mat('#c8b48a', { rough: 1 }),
      green: k.mat('#7a9a6a', { rough: 0.95 }),
      linen: k.mat('#ece6d8', { rough: 1 }),
      glass: k.mat('#c8d8d4', { rough: 0.05, metal: 0.2, transparent: true, opacity: 0.25 }),
    }
    const R = house(k, M)
    people(k, M, R, views)
    // свет: висячая лампа (вниз — пятно на столе), отсвет стен столовой; в передней и канцелярии — полутьма;
    // лампадка; снаружи — луна
    const spot = new THREE.SpotLight('#ffb768', 14, 7, 1.2, 0.75, 1.5)
    spot.position.set(LAMP[0], LAMP[1] + 0.02, LAMP[2])
    spot.target.position.set(LAMP[0], 0, LAMP[2])
    k.root.add(spot, spot.target)
    const lampP = new THREE.PointLight('#ffb35e', 2.4, 6.5, 1.5)
    lampP.position.set(LAMP[0], LAMP[1] + 0.16, LAMP[2])
    const bounce = new THREE.PointLight('#ffc890', 1.2, 7, 1.2)
    bounce.position.set(-1.1, 2.0, 0.7)
    // передняя: холодная полутьма, у проёма — тёплый отсвет лампы из-за портьеры
    const hallFill = new THREE.PointLight('#c8a888', 0.9, 4.2, 1.3)
    hallFill.position.set(-3.9, 1.7, -0.2)
    const chanFill = new THREE.PointLight('#c8a070', 0.5, 5, 1.3)
    chanFill.position.set(2.7, 2.0, 0.7)
    const lampadaL = new THREE.PointLight('#ff9a50', 0.6, 2.4, 1.4)
    lampadaL.position.set(ICON[0] - 0.15, ICON[1] - 0.25, ICON[2] + 0.25)
    const porchL = new THREE.PointLight('#a8b8d4', 4.2, 8, 1.0)
    porchL.position.set(XL - T - 2.2, 2.4, 0.6)
    k.root.add(lampP, bounce, hallFill, chanFill, porchL, lampadaL)
    let lit = true
    k.timed.push((time, isLit) => {
      lit = isLit
      R.lamp.flame.visible = lit
      R.lamp.halo.visible = lit
      R.lamp.shade.emissiveIntensity = lit ? 0.85 : 0
      spot.intensity = lit ? 14 : 0
      lampP.intensity = lit ? 2.4 : 0
      bounce.intensity = lit ? 1.2 : 0.12
      // лампа погашена: в канцелярию — луна из окна
      chanFill.color.set(lit ? '#c8a070' : '#8ea4cc')
      chanFill.position.set(lit ? 2.7 : XR - 0.6, lit ? 2.0 : 1.6, lit ? 0.7 : (WIN_B.z0 + WIN_B.z1) / 2)
      chanFill.intensity = lit ? 0.5 : 1.4
      hallFill.intensity = lit ? 0.9 : 0.35
      void time
    })
    k.anim((t) => {
      const n = 0.5 * Math.sin(t * 13.1) + 0.3 * Math.sin(t * 23.7 + 1.3) + 0.2 * Math.sin(t * 5.3)
      R.lamp.flame.scale.set(1 - n * 0.03, 1 + n * 0.06, 1 - n * 0.03)
      if (lit) {
        spot.intensity = 14 * (1 + n * 0.035)
        lampP.intensity = 2.4 * (1 + n * 0.035)
      }
      R.lampada.scale.y = 1.8 * (1 + 0.12 * Math.sin(t * 7.3))
      lampadaL.intensity = (lit ? 0.6 : 1.1) * (1 + 0.1 * Math.sin(t * 7.3))
    })
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(archive3d.hotspots)) k.ball(0.02, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
  },
  views,
  hotspots: {
    bell: [XL - T - 0.04, 1.32, (EDOOR.z0 + EDOOR.z1) / 2],
    pawn: [-3.82, 2.3, ZB + 0.3],
    shelves: [cellAt('В')[0], cellAt('В')[1] + 0.1, SH.z + SH.d / 2],
    books: [(DESK.x0 + DESK.x1) / 2, DESK.h + 0.08, (DESK.z0 + DESK.z1) / 2],
    orders: [2.2, 1.1, -1.25],
    ashtray: [TABLE.x + 0.32, 0.8, TABLE.z + 0.12],
    coins: [TABLE.x - 0.05, 0.77, TABLE.z + 0.24],
  },
}
