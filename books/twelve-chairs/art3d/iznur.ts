// Дом на Садовой-Спасской у Красных ворот и комната № 41 Авессалома Владимировича Изнуренкова — в объёме
// (глава XXIII «Авессалом Владимирович Изнуренков»; комнату, коридор и улицу до угла дописывает глава XXVI «Два визита»).
// «Высадившись у Красных ворот, он нашел по записанному Остапом адресу нужный дом и принялся ходить вокруг да около.
// Войти он не решался. Это была старая, грязная московская гостиница, превращенная в жилтоварищество, укомплектованное,
// судя по обшарпанному фасаду, злостными неплательщиками»; «затвердил наизусть рукописное объявление с угрозами по
// адресу нерадивых жильцов»; «поднялся на второй этаж. В коридор выходили отдельные комнаты»; «На дверях висела на
// одной кнопке, головой вниз, визитная карточка».
//
// Устройство. Садовая-Спасская идёт вдоль X перед фасадом (фасад — плоскость z = 0, смотрит на улицу, +Z): тротуар,
// булыжная мостовая с трамвайными путями, остановка автобуса № 6 у тротуара. Дом — бывшая гостиница в три этажа,
// облупленная штукатурка с проплешинами кирпича, по поясу — полустёртое «ГОСТИНИЦА», у подъезда — эмалевая табличка
// жилтоварищества и рукописное объявление. Слева — соседний дом с пивной, далеко слева за площадью — Красные ворота
// (красные, с белыми колоннами и золотым ангелом). Справа — угол с переулком; за переулком — дом напротив: из его окна
// на втором этаже глядят две девушки.
// Со двора (−Z) дом вскрыт, как кукольный домик (виды со двора — yaw 180: камера во дворе смотрит на +Z, ось X на
// экране идёт влево): первый этаж — вестибюль с прямым маршем вдоль задней стены (от двери подъезда вглубь, затем
// вверх по маршу вправо от улицы); второй этаж — коридор вдоль двора с дверями № 38, 39, 40 и в торце — дверь № 41
// с визитной карточкой; комната № 41 — угловая, окно в переулок.
// Комната № 41 («По внешнему ее виду никак нельзя было определить наклонностей ее хозяина»): у передней стены — тахта,
// заваленная газетами (под ними — кот); над тахтой — «цветные фотографии котов, котиков и кошечек»; у стены с дверью —
// «маленькая полочка» с пыльными книгами и светлый след на обоях, где стояло прокатное пианино; на подоконнике —
// «бумажка с колбасными шкурками»; у окна — столик с юмористическим журналом и чернильницей; вешалка; посредине —
// ореховый гамбсовский стул, рядом — «грязные, повалившиеся набок ботинки»; на всей мебели болтаются «малиновые
// сургучные печати».
//
// Время: day (среди бела дня, по умолчанию).
// Флаги (куклы стоят там, куда их ставит флаг; в пределах этажа — идут, по лестнице — поднимаются):
//   ipp    = bus (сошёл с автобуса) | stop | pace (ходит «вокруг да около» по тротуару) | across (стоит против подъезда) |
//            porch (у двери, читает объявление) | stairs (входит и поднимается на второй этаж) | corridor | door (у двери
//            № 41) | enter (три шага в комнату) | mid (посреди комнаты) | chair (у стула, держит его) | drag (тащит стул
//            к двери) | hold (стоит на месте со стулом) | release (отпустил стул) | go (двинулся к двери) | cat (кот на
//            руках) | attention (руки по-солдатски) | coin (полтинник в руке) | thanks (кланяется, шляпа в руке) |
//            leave (уходит по коридору) | street (на улице у дома, дрожит);
//   iznur  = door (в дверях: в пальто, с брюками в руке) | jump (подпрыгивает, машет брюками) | dress (натянул брюки,
//            пальто на полу) | calm | shout («Отпустите стул!») | run (бегает по комнате и поёт) | tie (завязывает
//            галстук) | paper (кидает газету) | cat (суёт кота) | window (кланяется девушкам в окно) | fuss (убегает,
//            возвращается, выглядывает в окно) | coin (даёт полтинник) | bye;
//   cat    = out (вышел из-под газет) | wash (умывается лапкой) | ipp (на руках у Ипполита Матвеевича) | floor (на полу);
//            без флага — под газетами;
//   news   = stir (газеты шевелятся) | fall (сползли на пол);  chair = drag (у Ипполита Матвеевича) | door (у двери);
//   door41 = open;  girls = 1 (девушки в окне напротив);  paper = floor (брошенная газета);
//   bus    = come (подходит и встаёт у остановки) | stop (стоит) | go (уходит);  people = 0 (без прохожих);
//   sparrows = 1 — на углу с переулком навозная куча и прыгающие воробьи (гл. XXVI).
// Для главы XXVI: тот же порядок — стул посредине (без флага chair), кот, девушки; добавить куклу Остапа и «смешливую
//   девушку из предместья» (можно DEVUSHKA_A из cast/ch23.ts) — новыми флагами ostap = … , marg = chair; печати трясутся
//   сами, когда Изнуренков бегает (iznur = run | fuss); путь со стулом вниз — ipPath() (обратный путь stairs) и угол
//   с переулком (вид corner: тротуар на углу, место для «навозной кучи» с воробьями — CORNER).
// Виды: wide (дом с улицы), gate (Красные ворота), stop (остановка, автобус), pace (тротуар у дома), facade (обшарпанный
//   фасад), sign (полустёртое «ГОСТИНИЦА»), porch (подъезд), notice (объявление), beer (пивная), stairs (вестибюль и
//   марш — со двора), corridor (коридор второго этажа), door41 (дверь № 41 вдоль коридора), card (карточка), room
//   (комната № 41 со двора), sill, tahta, shelf, cats, chair, seals, cat, journal, piano, window (Изнуренков у окна),
//   girls (из комнаты — окно напротив с девушками), lane (переулок сверху: оба окна), door (дверь изнутри комнаты),
//   legs (лиловые кальсоны), coin (полтинник), corner (угол с переулком);
//   говорящие ipp, iznur — следуют за куклой (liveViews).
// (Разработка: ?hotdbg — красные бусины на местах меток.)

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Doll, type DollLook, type Pose } from '../../../src/stage3d/doll'
import { roof, type Flags, type Kit, type V3 } from '../../../src/stage3d/kit'
import { canvasTex, planks, plaster, speckle, stains } from '../../../src/stage3d/textures'
import { BUS_KONDUKTOR, BUS_SHOFER, DEVUSHKA_A, DEVUSHKA_B, IPPOLIT_LAWN_HAT, IZNUR_COAT, IZNUR_SHIRT, PROHOZHIY_S } from './cast/ch23'
import { BUS, bus as makeBus, rollBus, shakeBus } from './parts/bus'
import { arch, rep, tm, wallX, wallZ } from './parts/cutaway'
import { chairMats, gambsChair } from './parts/gambs'
import { newsTex } from './parts/luggage'
import { stamp } from './parts/office'
import { rect, rod, soft, taper, type P2 } from './parts/shapes'
import { cobbleTex, fitText, slabTex, stoneHouse } from './parts/town'
import { Walker } from './parts/walker'

const D2R = Math.PI / 180
const SANS = "'Oswald Variable', 'Oswald', 'Arial Narrow', sans-serif"
const SERIF = "'Old Standard TT', Georgia, serif"
const HAND = "italic 600 26px 'Old Standard TT', Georgia, serif"

const clamp01 = (x: number) => Math.min(1, Math.max(0, x))

// ───────────── размеры ─────────────

/** Наружные стены: толщина; дом по X — от 0 до BX1, по Z — от задней (BZ0) до фасада (0). */
const T = 0.5
const BX1 = 18.4
const BZ0 = -7.0
/** Внутренние грани наружных стен. */
const IX0 = 0.5
const IX1 = BX1 - T
const IZ0 = BZ0 + T
const IZ1 = -T
/** Тротуар; полы этажей; карниз. Перекрытие — SLAB толщиной. */
const YG = 0.15
const F1 = 0.45
const F2 = 3.85
const F3 = 7.25
const EAVE = 10.45
const SLAB = 0.3
/** Марш с первого этажа на второй — вдоль задней стены, вверх по +X. */
const FL = { x0: 1.0, x1: 6.44, z0: IZ0 + 0.1, z1: -5.1, n: 17 }
const FLZ = (FL.z0 + FL.z1) / 2
/** Коридор второго этажа (вдоль двора), его стена с дверями. */
const COR = { x0: 6.6, x1: 14.4, z1: -4.9 }
const CORZ = (IZ0 + COR.z1) / 2
const CWALL = 0.14
/** Комната № 41: внутренние грани (от торца коридора до стены в переулок; передняя перегородка). */
const R41 = { x0: 14.56, x1: IX1, z0: IZ0, z1: -2.06 }
const R41X = (R41.x0 + R41.x1) / 2
/** Дверь № 41 — в торце коридора (стена x 14.4…14.56). */
const D41 = { z0: -6.3, z1: -5.3, h: 2.2 }
const D41Z = (D41.z0 + D41.z1) / 2
/** Окно комнаты № 41 — в переулок. */
const W41 = { z0: -4.1, z1: -2.9, y0: F2 + 0.85, h: 1.75 }
const W41Z = (W41.z0 + W41.z1) / 2
/** Окна стены в переулок (середина по Z, пол этажа): на втором этаже у комнаты № 41 — своё окно W41. */
const LANE_WINS: [number, number][] = [
  [-1.3, F1 + 0.05],
  [-3.5, F1 + 0.05],
  [-5.6, F1 + 0.05],
  [-1.3, F2],
  [-1.3, F3],
  [-3.5, F3],
  [-5.6, F3],
]
/** Двери в коридоре: № 38, 39, 40 (середины по X). */
const CDOORS = [8.0, 10.3, 12.6]
/** Подъезд — в фасаде. */
const ENT = { x0: 3.4, x1: 4.6, h: 2.65 }
const ENTX = (ENT.x0 + ENT.x1) / 2
/** Окна фасада (середины), высота окна. */
const FWIN = [1.6, 6.4, 8.8, 11.2, 13.6, 16.0]
const FWIN2 = [1.6, 4.0, 6.4, 8.8, 11.2, 13.6, 16.0]
const WINW = 1.1
const WINH = 1.8
/** Переулок и дом напротив. */
const OPP_X = 24.4
const OPP_WIN = { z: W41Z, y0: F2 + 0.75, w: 1.2, h: 1.7 }
/** Улица: бордюр, мостовая, трамвайные пути, дальний тротуар. */
const CURB = 3.2
const ROAD1 = 21
const RAILS = [9.0, 12.2]
/** Остановка автобуса; ось автобуса; где он встаёт (середина; автобус повёрнут к −X). */
const STOP = { x: 11.3, z: CURB - 0.25 }
const BUS_Z = 5.05
const BUS_STOP_X = 6.2
const BUS_FROM_X = 46
/** Красные ворота — за площадью слева. */
const GATE = { x: -44, z: 24 }
/** Угол с переулком (для гл. XXVI: «Авессалом Владимирович бежал за стулом до самого угла»). */
const CORNER: P2 = [20.2, 1.8]

// ───────────── фактуры ─────────────

/** Облупленная штукатурка: пятна, потёки, проплешины с кирпичом, трещины. Повтор — 4 м. */
function shabbyTex(): THREE.CanvasTexture {
  return canvasTex('izn-shabby', 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#c2b394'
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 22, 0.3, 0.3)
    // проплешины: штукатурка отвалилась, видна кладка
    for (let i = 0; i < 9; i++) {
      const cx = rnd() * w
      const cy = rnd() * h
      const rx = 18 + rnd() * 46
      const ry = 12 + rnd() * 34
      ctx.save()
      ctx.beginPath()
      for (let a = 0; a < Math.PI * 2; a += 0.35) {
        const r = 0.7 + rnd() * 0.45
        ctx.lineTo(cx + Math.cos(a) * rx * r, cy + Math.sin(a) * ry * r)
      }
      ctx.closePath()
      ctx.fillStyle = '#6e5a4c'
      ctx.fill()
      ctx.clip()
      for (let y = cy - ry * 1.3; y < cy + ry * 1.3; y += 11) {
        const off = Math.floor(y / 11) % 2 ? 12 : 0
        for (let x = cx - rx * 1.3 - off; x < cx + rx * 1.3; x += 24) {
          ctx.fillStyle = `rgb(${118 + rnd() * 26},${92 + rnd() * 20},${74 + rnd() * 16})`
          ctx.fillRect(x + 1.5, y + 1.5, 21, 8)
        }
      }
      ctx.restore()
      // край отбитой штукатурки
      ctx.strokeStyle = 'rgba(240,230,205,0.5)'
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2)
      ctx.stroke()
    }
    // потёки ржавчины и сырости
    for (let i = 0; i < 16; i++) {
      const x = rnd() * w
      const g = ctx.createLinearGradient(0, 0, 0, h)
      g.addColorStop(0, 'rgba(60,40,24,0)')
      g.addColorStop(0.3, `rgba(70,46,26,${0.12 + rnd() * 0.18})`)
      g.addColorStop(1, 'rgba(60,40,24,0)')
      ctx.fillStyle = g
      ctx.fillRect(x, 0, 3 + rnd() * 9, h)
    }
    ctx.strokeStyle = 'rgba(30,20,12,0.45)'
    ctx.lineWidth = 1.2
    for (let i = 0; i < 10; i++) {
      let x = rnd() * w
      let y = rnd() * h
      ctx.beginPath()
      ctx.moveTo(x, y)
      for (let j = 0; j < 8; j++) {
        x += (rnd() - 0.5) * 30
        y += rnd() * 26
        ctx.lineTo(x, y)
      }
      ctx.stroke()
    }
    speckle(ctx, w, h, rnd, 6000, 0.14)
  })
}

/** Полустёртая вывеска «ГОСТИНИЦА» прямо по штукатурке пояса. */
function hotelTex(): THREE.CanvasTexture {
  return canvasTex('izn-hotel', 1024, 96, (ctx, w, h, rnd) => {
    ctx.clearRect(0, 0, w, h)
    ctx.font = `700 74px ${SERIF}`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    const t = 'Г О С Т И Н И Ц А'
    ctx.fillStyle = 'rgba(52,40,32,0.92)'
    ctx.fillText(t, w / 2, h / 2 + 4)
    // стёрто: пятна закраски и облупившиеся буквы
    ctx.globalCompositeOperation = 'destination-out'
    for (let i = 0; i < 34; i++) {
      ctx.fillStyle = `rgba(0,0,0,${0.2 + rnd() * 0.6})`
      ctx.beginPath()
      ctx.ellipse(rnd() * w, rnd() * h, 6 + rnd() * 30, 3 + rnd() * 14, rnd() * 3, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.globalCompositeOperation = 'source-over'
  })
}

/** Эмалевая табличка у подъезда. */
function plaqueTex(): THREE.CanvasTexture {
  return canvasTex('izn-plaque', 256, 96, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#efe9dc'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#1f3048'
    ctx.fillRect(6, 6, w - 12, h - 12)
    fitText(ctx, 'ЖИЛТОВАРИЩЕСТВО', w / 2, h * 0.38, 26, w * 0.86, { color: '#f3eee2', weight: 600, ls: 0.06 })
    fitText(ctx, 'Садовая-Спасская', w / 2, h * 0.7, 18, w * 0.8, { color: '#d9d3c4', weight: 500, ls: 0.04 })
    for (let i = 0; i < 6; i++) {
      ctx.fillStyle = 'rgba(20,16,12,0.6)'
      ctx.beginPath()
      ctx.arc(rnd() < 0.5 ? rnd() * 20 : w - rnd() * 20, rnd() * h, 2 + rnd() * 4, 0, Math.PI * 2)
      ctx.fill()
    }
  })
}

/** «Рукописное объявление с угрозами по адресу нерадивых жильцов»: лист, чернила, подчёркнуто дважды. */
function noticeTex(): THREE.CanvasTexture {
  return canvasTex('izn-notice', 256, 340, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#ece6d4'
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 6, 0.2, 0.2)
    ctx.fillStyle = '#20243a'
    ctx.font = `700 34px ${SERIF}`
    ctx.textAlign = 'center'
    ctx.fillText('ОБЪЯВЛЕНИЕ', w / 2, 46)
    ctx.fillRect(40, 56, w - 80, 2)
    ctx.fillRect(48, 61, w - 96, 1.5)
    ctx.font = HAND
    ctx.textAlign = 'left'
    const lines = ['Граждане жильцы,', 'не внесшие квартплату', 'за три месяца, будут', 'выселены в судебном', 'порядке без всяких', 'разговоров!!', '', '              Правление']
    lines.forEach((l, i) => {
      ctx.save()
      ctx.translate(18, 98 + i * 30)
      ctx.rotate((rnd() - 0.5) * 0.02)
      ctx.fillText(l, 0, 0)
      ctx.restore()
    })
    // кнопки по углам и загнутый угол
    for (const [x, y] of [
      [12, 12],
      [w - 12, 12],
    ]) {
      ctx.fillStyle = '#a8963a'
      ctx.beginPath()
      ctx.arc(x, y, 5, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.fillStyle = 'rgba(0,0,0,0.14)'
    ctx.beginPath()
    ctx.moveTo(w, h)
    ctx.lineTo(w - 30, h)
    ctx.lineTo(w, h - 34)
    ctx.fill()
  })
}

/** Визитная карточка: «Авессалом Владимирович Изнуренков». */
function cardTex(): THREE.CanvasTexture {
  return canvasTex('izn-card', 256, 150, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#f2eee2'
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 4, 0.12, 0.2)
    fitText(ctx, 'АВЕССАЛОМ', w / 2, h * 0.3, 30, w * 0.84, { font: SERIF, color: '#1c1915', weight: 700, ls: 0.08 })
    fitText(ctx, 'ВЛАДИМИРОВИЧ', w / 2, h * 0.52, 30, w * 0.84, { font: SERIF, color: '#1c1915', weight: 700, ls: 0.08 })
    fitText(ctx, 'ИЗНУРЕНКОВ', w / 2, h * 0.76, 34, w * 0.84, { font: SERIF, color: '#1c1915', weight: 700, ls: 0.1 })
  })
}

/** Номер на двери. */
function numTex(n: string): THREE.CanvasTexture {
  return canvasTex(`izn-num-${n}`, 64, 40, (ctx, w, h) => {
    ctx.fillStyle = '#e8e0c8'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#2a2420'
    ctx.font = `700 28px ${SANS}`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(n, w / 2, h / 2 + 1)
  })
}

/** Выцветшие обои в полоску с цветочками (комната № 41). */
function roomPaperTex(): THREE.CanvasTexture {
  return canvasTex('izn-paper', 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#cbbd9a'
    ctx.fillRect(0, 0, w, h)
    for (let x = 0; x < w; x += 64) {
      ctx.fillStyle = 'rgba(120,96,60,0.22)'
      ctx.fillRect(x + 20, 0, 22, h)
      for (let y = (x / 64) % 2 ? 20 : 52; y < h; y += 64) {
        ctx.fillStyle = 'rgba(150,70,60,0.35)'
        ctx.beginPath()
        ctx.arc(x + 52, y, 5, 0, Math.PI * 2)
        ctx.fill()
        ctx.fillStyle = 'rgba(80,100,60,0.3)'
        ctx.beginPath()
        ctx.ellipse(x + 58, y + 6, 6, 3, 0.6, 0, Math.PI * 2)
        ctx.fill()
      }
    }
    stains(ctx, w, h, rnd, 16, 0.24, 0.35)
    speckle(ctx, w, h, rnd, 2500, 0.09)
  })
}

/** «Цветные фотографии котов, котиков и кошечек»: восемь карточек на одном листе (4 × 2). */
function catsTex(): THREE.CanvasTexture {
  return canvasTex('izn-cats', 512, 256, (ctx, w, h, rnd) => {
    const bgs = ['#9aa8b8', '#c8a88a', '#a8b89a', '#d0b8a0', '#b8a0b0', '#9ab0a8', '#c8b490', '#a0a0b8']
    const furs = ['#d88a3a', '#3a3632', '#e8e2d6', '#8a7a6a', '#c86a2a', '#5a5a5e', '#f0e8dc', '#b07a4a']
    for (let i = 0; i < 8; i++) {
      const cx0 = (i % 4) * 128
      const cy0 = Math.floor(i / 4) * 128
      const g = ctx.createRadialGradient(cx0 + 64, cy0 + 60, 10, cx0 + 64, cy0 + 64, 90)
      g.addColorStop(0, bgs[i])
      g.addColorStop(1, '#3a3028')
      ctx.fillStyle = g
      ctx.fillRect(cx0, cy0, 128, 128)
      const fur = furs[i]
      const sit = i % 3 !== 1
      ctx.fillStyle = fur
      // тело
      ctx.beginPath()
      if (sit) ctx.ellipse(cx0 + 64, cy0 + 92, 30, 32, 0, 0, Math.PI * 2)
      else ctx.ellipse(cx0 + 64, cy0 + 96, 44, 22, 0, 0, Math.PI * 2)
      ctx.fill()
      // голова и уши
      const hx = cx0 + (sit ? 64 : 40)
      const hy = cy0 + (sit ? 52 : 76)
      ctx.beginPath()
      ctx.arc(hx, hy, 22, 0, Math.PI * 2)
      ctx.fill()
      for (const s of [-1, 1]) {
        ctx.beginPath()
        ctx.moveTo(hx + s * 8, hy - 16)
        ctx.lineTo(hx + s * 20, hy - 34)
        ctx.lineTo(hx + s * 22, hy - 10)
        ctx.fill()
      }
      // глаза
      ctx.fillStyle = i % 2 ? '#7ab84a' : '#d8b03a'
      for (const s of [-1, 1]) {
        ctx.beginPath()
        ctx.ellipse(hx + s * 8, hy - 2, 4, 3, 0, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.fillStyle = '#111'
      for (const s of [-1, 1]) ctx.fillRect(hx + s * 8 - 1, hy - 4.5, 2, 5)
      ctx.fillStyle = '#d88a8a'
      ctx.beginPath()
      ctx.arc(hx, hy + 6, 2.5, 0, Math.PI * 2)
      ctx.fill()
      // хвост
      ctx.strokeStyle = fur
      ctx.lineWidth = 7
      ctx.lineCap = 'round'
      ctx.beginPath()
      ctx.moveTo(cx0 + (sit ? 90 : 104), cy0 + 112)
      ctx.quadraticCurveTo(cx0 + 120, cy0 + (sit ? 100 : 80), cx0 + 110, cy0 + (sit ? 70 : 64))
      ctx.stroke()
      // бантик у каждой третьей
      if (i % 3 === 0) {
        ctx.fillStyle = '#c8321f'
        ctx.beginPath()
        ctx.ellipse(hx - 7, hy + 22, 7, 4, -0.5, 0, Math.PI * 2)
        ctx.ellipse(hx + 7, hy + 22, 7, 4, 0.5, 0, Math.PI * 2)
        ctx.fill()
      }
      // белая кайма фотокарточки
      ctx.strokeStyle = '#efe8d8'
      ctx.lineWidth = 8
      ctx.strokeRect(cx0 + 4, cy0 + 4, 120, 120)
      stains(ctx, w, h, rnd, 1, 0.1, 0.5)
    }
  })
}

/** Юмористический журнал: рисунок с подписью, имя художника — над рисунком; имени острослова нет. */
function journalTex(): THREE.CanvasTexture {
  return canvasTex('izn-journal', 256, 340, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#efe8d6'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#c8321f'
    ctx.fillRect(0, 0, w, 44)
    fitText(ctx, 'САТИРИЧЕСКИЙ ЖУРНАЛ', w / 2, 23, 22, w * 0.88, { color: '#f4ecd8', weight: 700, ls: 0.06 })
    // имя художника — над рисунком
    fitText(ctx, 'Рис. худ. К. Р.', w / 2, 62, 15, w * 0.6, { color: '#3a3028', weight: 500, font: SERIF, italic: true })
    // рисунок: толстый хозяйственник надувает шар «НАКИДКИ»
    ctx.strokeStyle = '#1c1915'
    ctx.lineWidth = 3
    ctx.fillStyle = '#e8e0cc'
    ctx.fillRect(18, 74, w - 36, 186)
    ctx.strokeRect(18, 74, w - 36, 186)
    ctx.beginPath()
    ctx.ellipse(86, 196, 40, 48, 0, 0, Math.PI * 2)
    ctx.stroke()
    ctx.beginPath()
    ctx.arc(86, 132, 20, 0, Math.PI * 2)
    ctx.stroke()
    ctx.beginPath()
    ctx.moveTo(104, 138)
    ctx.lineTo(140, 146)
    ctx.stroke()
    ctx.fillStyle = 'rgba(200,50,31,0.85)'
    ctx.beginPath()
    ctx.ellipse(180, 140, 46, 54, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.stroke()
    fitText(ctx, 'НАКИДКИ', 180, 140, 18, 80, { color: '#f4ecd8', weight: 700 })
    ctx.beginPath()
    ctx.moveTo(52, 260)
    ctx.lineTo(60, 230)
    ctx.moveTo(120, 260)
    ctx.lineTo(112, 230)
    ctx.stroke()
    // подпись — две строчки, без имени
    ctx.fillStyle = '#1c1915'
    ctx.font = `600 15px ${SERIF}`
    ctx.textAlign = 'center'
    ctx.fillText('— Что это вы надуваете?', w / 2, 288)
    ctx.fillText('— Себестоимость!', w / 2, 310)
    speckle(ctx, w, h, rnd, 900, 0.08)
  })
}

/** Вывеска пивной. */
function beerTex(): THREE.CanvasTexture {
  return canvasTex('izn-beer', 512, 112, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#20262e'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = '#c9a24a'
    ctx.lineWidth = 4
    ctx.strokeRect(6, 6, w - 12, h - 12)
    fitText(ctx, 'ПИВНАЯ', w * 0.56, h / 2 + 3, 64, w * 0.6, { color: '#c8321f', weight: 700, ls: 0.12 })
    // кружка
    ctx.fillStyle = '#d8a83a'
    ctx.fillRect(40, 26, 46, 62)
    ctx.fillStyle = '#efe6d0'
    ctx.beginPath()
    ctx.ellipse(63, 26, 26, 10, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.strokeStyle = '#d8a83a'
    ctx.lineWidth = 8
    ctx.beginPath()
    ctx.arc(90, 56, 14, -1.2, 1.2)
    ctx.stroke()
    stains(ctx, w, h, rnd, 6, 0.2, 0.3)
  })
}

/** Остановочный знак автобуса. */
function stopTex(): THREE.CanvasTexture {
  return canvasTex('izn-stop', 128, 160, (ctx, w, h) => {
    ctx.fillStyle = '#efe8d8'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#c8321f'
    ctx.beginPath()
    ctx.arc(w / 2, 52, 40, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#f6f0e2'
    ctx.font = `700 54px ${SANS}`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText('6', w / 2, 56)
    fitText(ctx, 'АВТОБУС', w / 2, 112, 22, w * 0.86, { color: '#1c1915', weight: 700, ls: 0.06 })
    fitText(ctx, 'остановка', w / 2, 138, 17, w * 0.8, { color: '#3a3028', weight: 500, font: SERIF, italic: true })
  })
}

/** Плитка вестибюля. */
function tileTex(): THREE.CanvasTexture {
  return canvasTex('izn-tile', 256, 256, (ctx, w, h, rnd) => {
    const n = 8
    const s = w / n
    for (let i = 0; i < n; i++)
      for (let j = 0; j < n; j++) {
        ctx.fillStyle = (i + j) % 2 ? '#8a6a52' : '#c4b494'
        ctx.fillRect(i * s, j * s, s, s)
      }
    stains(ctx, w, h, rnd, 14, 0.3, 0.2)
    speckle(ctx, w, h, rnd, 2000, 0.12)
  })
}

// ───────────── материалы ─────────────

interface Mats {
  facade: THREE.Material
  side: THREE.Material
  core: THREE.Material
  cut: THREE.Material
  trim: THREE.Material
  frame: THREE.Material
  glass: THREE.Material
  dark: THREE.Material
  corridor: THREE.Material
  dado: THREE.Material
  paper: THREE.Material
  ceil: THREE.Material
  floor: THREE.Material
  tile: THREE.Material
  stone: THREE.Material
  door: THREE.Material
  doorD: THREE.Material
  iron: THREE.Material
  brass: THREE.Material
  wood: THREE.Material
  woodL: THREE.Material
  cloth: THREE.Material
  red: THREE.Material
  white: THREE.Material
  gold: THREE.Material
}

function mats(k: Kit): Mats {
  return {
    facade: tm(k, rep(shabbyTex(), 1 / 4), { rough: 0.95 }),
    side: tm(k, rep(plaster('#b8ab90', { worn: 0.8, key: 'izn-side' }), 1 / 3.5), { rough: 0.95 }),
    core: k.mat('#a89a80', { rough: 0.95 }),
    cut: tm(k, rep(plaster('#b3a68c', { worn: 0.5, key: 'izn-cut' }), 1 / 3), { rough: 0.95 }),
    trim: k.mat('#d6ccb4', { rough: 0.85 }),
    frame: k.mat('#c8bda4', { rough: 0.7 }),
    glass: new THREE.MeshStandardMaterial({ color: '#28323a', roughness: 0.1, metalness: 0.45, transparent: true, opacity: 0.72, depthWrite: false }),
    dark: k.mat('#1a1716', { rough: 1 }),
    corridor: tm(k, rep(plaster('#8e8c6a', { worn: 0.7, key: 'izn-cor' }), 1 / 2.6), { rough: 0.95 }),
    dado: k.mat('#4e5a44', { rough: 0.55 }),
    paper: tm(k, rep(roomPaperTex(), 1 / 2.2), { rough: 0.9 }),
    ceil: tm(k, rep(plaster('#d8d0bc', { worn: 0.5, key: 'izn-ceil' }), 1 / 3), { rough: 0.95 }),
    floor: tm(k, rep(planks('#7a5a3c', { dir: 'h', n: 12, worn: 0.75, key: 'izn-floor' }), 1 / 2.4), { rough: 0.8 }),
    tile: tm(k, rep(tileTex(), 1 / 1.6), { rough: 0.55 }),
    stone: k.mat('#a8a194', { rough: 0.8 }),
    door: k.mat('#5a3e2a', { rough: 0.6 }),
    doorD: k.mat('#3a281c', { rough: 0.6 }),
    iron: k.mat('#22201e', { rough: 0.45, metal: 0.5 }),
    brass: k.mat('#c9a24a', { rough: 0.3, metal: 0.85 }),
    wood: k.mat('#6a4a30', { rough: 0.6 }),
    woodL: k.mat('#8a6a48', { rough: 0.65 }),
    cloth: k.mat('#6a5a3e', { rough: 1 }),
    red: k.mat('#a8302a', { rough: 0.8 }),
    white: k.mat('#ece6d6', { rough: 0.7 }),
    gold: k.mat('#d8b04a', { rough: 0.3, metal: 0.9 }),
  }
}

// ───────────── дом ─────────────

/** Окно копией: рама, переплёт, подоконник снаружи, сандрик (лицом к +Z; ставится поворотом). */
function winTpl(M: Mats) {
  return (g: THREE.Group, kk: Kit) => {
    const w = WINW
    const h = WINH
    const b = 0.07
    kk.box(w, b, 0.08, M.frame, 0, 0, -0.22, { parent: g })
    kk.box(w, b, 0.08, M.frame, 0, h - b, -0.22, { parent: g })
    for (const x of [-w / 2 + b / 2, w / 2 - b / 2]) kk.box(b, h, 0.08, M.frame, x, 0, -0.22, { parent: g })
    kk.box(b * 0.7, h, 0.06, M.frame, 0, 0, -0.22, { parent: g })
    kk.box(w, b * 0.7, 0.06, M.frame, 0, h * 0.68, -0.22, { parent: g })
    kk.box(w + 0.2, 0.05, 0.2, M.trim, 0, -0.06, 0.02, { parent: g })
    kk.box(w + 0.3, 0.12, 0.1, M.trim, 0, h + 0.12, 0.03, { parent: g })
    kk.box(w + 0.16, 0.06, 0.06, M.trim, 0, h + 0.04, 0.02, { parent: g })
  }
}

interface House {
  door41: THREE.Group
  cards: THREE.Mesh[]
  roomLight: THREE.PointLight
}

function house(k: Kit, M: Mats): House {
  const g = k.group()
  // ── фасад на улицу (z = 0): окна трёх этажей, подъезд ──
  const fh: P2[][] = []
  for (const x of FWIN) fh.push(rect(x - WINW / 2, F1 + 0.9, WINW, WINH))
  for (const fl of [F2, F3]) for (const x of FWIN2) fh.push(rect(x - WINW / 2, fl + 0.85, WINW, WINH))
  fh.push(rect(ENT.x0, F1 - 0.3, ENT.x1 - ENT.x0, ENT.h))
  wallX(k, 0, BX1, 0, T, 0, EAVE, M.facade, fh, g)
  // ── стена в переулок (x = BX1): окна; на втором этаже — окно комнаты № 41 ──
  const sh: P2[][] = []
  for (const [z, fl] of LANE_WINS) sh.push(rect(z - WINW / 2, fl + 0.85, WINW, WINH))
  sh.push(rect(W41.z0, W41.y0, W41.z1 - W41.z0, W41.h))
  wallZ(k, IX1, T, BZ0, IZ1, 0, EAVE, M.side, sh, g)
  // ── левая (общая с соседом) стена ──
  wallZ(k, 0, T, BZ0, IZ1, 0, EAVE, M.core, [], g, false)
  // ── задняя стена: первый этаж правее вестибюля и третий этаж; второй этаж и вестибюль — вскрыты ──
  const bh: P2[][] = []
  for (const x of [9.0, 12.4, 15.8]) bh.push(rect(x - 0.5, F1 + 0.9, 1.0, 1.6))
  wallX(k, COR.x0, IX1, IZ0, T, 0, F2 - SLAB, M.side, bh, g)
  const bh3: P2[][] = []
  for (const x of [2.2, 5.6, 9.0, 12.4, 15.8]) bh3.push(rect(x - 0.5, F3 + 0.85, 1.0, 1.6))
  wallX(k, IX0, IX1, IZ0, T, F3, EAVE, M.side, bh3, g)
  // торец второго этажа на срезе: перекрытия, видимые с разреза
  k.box(BX1 - 0.02, SLAB, T + 0.02, M.cut, BX1 / 2, F3 - SLAB, BZ0 + T / 2, { parent: g })
  k.box(BX1 - COR.x0 - 0.02, SLAB, T, M.cut, (COR.x0 + BX1) / 2, F2 - SLAB, BZ0 + T / 2, { parent: g })
  // перекрытия (внутри): второй этаж — кроме проёма над маршем; третий — целиком
  k.box(IX1 - COR.x0, SLAB, IZ1 - IZ0, M.core, (COR.x0 + IX1) / 2, F2 - SLAB, (IZ0 + IZ1) / 2, { parent: g })
  k.box(COR.x0 - IX0, SLAB, IZ1 - (FL.z1 + 0.1), M.core, (IX0 + COR.x0) / 2, F2 - SLAB, (FL.z1 + 0.1 + IZ1) / 2, { parent: g })
  k.box(FL.x0 - IX0, SLAB, FL.z1 + 0.1 - IZ0, M.core, (IX0 + FL.x0) / 2, F2 - SLAB, (IZ0 + FL.z1 + 0.1) / 2, { parent: g })
  k.box(IX1 - IX0, SLAB, IZ1 - IZ0, M.core, (IX0 + IX1) / 2, F3 - SLAB, (IZ0 + IZ1) / 2, { parent: g })
  // пол первого этажа и тёмная глубина за фасадом первого этажа (лавка закрыта)
  k.box(IX1 - IX0, F1, IZ1 - IZ0, M.core, (IX0 + IX1) / 2, 0, (IZ0 + IZ1) / 2, { parent: g, cast: false })
  wallZ(k, COR.x0, 0.14, IZ0, IZ1, F1, F2 - SLAB, M.core, [], g)
  k.bake(g)

  // ── карнизы, пояса, крыша, водосточные трубы ──
  const cg = k.group()
  k.box(BX1 + 0.4, 0.5, 0.7, M.trim, BX1 / 2, EAVE - 0.5, 0.15, { parent: cg })
  k.box(BX1 + 0.1, 0.16, 0.14, M.trim, BX1 / 2, F2 - 0.36, 0.06, { parent: cg })
  k.box(BX1 + 0.1, 0.12, 0.1, M.trim, BX1 / 2, F3 - 0.3, 0.05, { parent: cg })
  k.box(0.7, 0.5, -BZ0 + 0.4, M.trim, BX1 + 0.15, EAVE - 0.5, BZ0 / 2, { parent: cg })
  for (const x of [0.25, BX1 - 0.25]) {
    rod(k, [x, 0.2, 0.18], [x, EAVE - 0.45, 0.18], 0.07, M.iron, cg, 8)
    k.cyl(0.1, 0.07, 0.3, M.iron, x, 0.1, 0.22, { parent: cg })
  }
  k.bake(cg)
  const tin = tm(k, rep(plaster('#5a6460', { worn: 0.4, key: 'izn-roof' }), 1 / 3), { rough: 0.6, metal: 0.25 })
  roof(k, BX1 + 0.3, -BZ0 + 0.3, 2.6, tin, -0.15, EAVE, 0.15, { over: 0.3 })
  // фронтон в переулок
  k.extrude(
    [
      [0, 0],
      [-BZ0 + 0.3, 0],
      [(-BZ0 + 0.3) / 2, 2.55],
    ],
    0.4,
    M.side,
    BX1 - 0.4,
    EAVE,
    0.15,
    { ry: -90 },
  )
  // окна фасада и стены в переулок — копиями
  const places: { x: number; z: number; y: number; turn: number }[] = []
  for (const x of FWIN) places.push({ x, y: F1 + 0.9, z: 0, turn: 0 })
  for (const fl of [F2, F3]) for (const x of FWIN2) places.push({ x, y: fl + 0.85, z: 0, turn: 0 })
  for (const [z, fl] of LANE_WINS) places.push({ x: BX1, y: fl + 0.85, z, turn: 90 })
  for (const x of [9.0, 12.4, 15.8]) places.push({ x, y: F1 + 0.9, z: BZ0, turn: 180 })
  for (const x of [2.2, 5.6, 9.0, 12.4, 15.8]) places.push({ x, y: F3 + 0.85, z: BZ0, turn: 180 })
  stamp(k, 'izn-win', winTpl(M), places, k.root)
  // стёкла и тёмные комнаты за ними
  for (const p of places) {
    const gl = k.group(p.x, p.y, p.z, { ry: p.turn })
    k.plane(WINW - 0.06, (p.turn === 180 ? 1.6 : WINH) - 0.06, M.glass, 0, (p.turn === 180 ? 1.6 : WINH) / 2, -0.24, { parent: gl })
    k.plane(WINW + 0.1, WINH + 0.1, M.dark, 0, WINH / 2, -0.52, { parent: gl })
  }
  // подушка на подоконнике и бельё — жильцы
  soft(k, 0.7, 0.18, 0.3, 0.07, k.mat('#e8e0d0', { rough: 1 }), FWIN2[4], F3 + 0.83, 0.12)
  for (let i = 0; i < 4; i++) k.plane(0.3, 0.42 + (i % 2) * 0.1, k.mat(['#e8e2d4', '#c8b8a0', '#d8c4b0', '#eee6da'][i], { rough: 1, side: THREE.DoubleSide }), BX1 + 0.6, F3 + 2.25 - 0.21, -5.9 + i * 0.38, { ry: 90 })
  rod(k, [BX1 + 0.02, F3 + 2.3, -6.3], [BX1 + 0.02, F3 + 2.3, -4.2], 0.006, M.iron, k.root, 4)

  // ── полустёртая «ГОСТИНИЦА» по поясу, табличка жилтоварищества ──
  const hotel = k.mat('#ffffff', { map: hotelTex(), transparent: true, rough: 0.95 })
  k.plane(11.5, 1.05, hotel, BX1 / 2 + 1.2, F2 - 0.86, 0.012)
  k.plane(0.66, 0.25, k.mat('#ffffff', { map: plaqueTex(), rough: 0.35 }), ENT.x1 + 0.5, 2.25, 0.012)

  // ── подъезд: двустворчатая дверь, ступени, козырёк, фонарь, объявление ──
  const pg = k.group()
  const dw = ENT.x1 - ENT.x0
  for (const s of [-1, 1]) {
    const lx = ENTX + s * (dw / 4)
    k.box(dw / 2 - 0.03, ENT.h - 0.04, 0.07, M.door, lx, F1 - 0.28, -0.32, { parent: pg })
    k.box(dw / 2 - 0.2, 0.9, 0.012, M.doorD, lx, F1 + 0.15, -0.28, { parent: pg, cast: false })
    k.box(dw / 2 - 0.2, 0.7, 0.012, M.doorD, lx, F1 + 1.3, -0.28, { parent: pg, cast: false })
    rod(k, [ENTX + s * 0.07, F1 + 0.95, -0.27], [ENTX + s * 0.07, F1 + 1.3, -0.27], 0.012, M.brass, pg, 6)
  }
  k.box(dw + 0.2, 0.12, 0.14, M.doorD, ENTX, F1 - 0.3 + ENT.h, -0.3, { parent: pg })
  for (let i = 0; i < 2; i++) k.box(dw + 0.9 - i * 0.2, 0.15, 0.7 - i * 0.3, M.stone, ENTX, YG + i * 0.15, 0.32 - i * 0.15, { parent: pg })
  const canopy = k.mat('#3e4a46', { rough: 0.55, metal: 0.3 })
  k.box(dw + 1.0, 0.05, 1.05, canopy, ENTX, F1 + ENT.h + 0.25, 0.48, { parent: pg, rx: -8 })
  for (const s of [-1, 1]) rod(k, [ENTX + s * (dw / 2 + 0.35), F1 + ENT.h - 0.3, 0.02], [ENTX + s * (dw / 2 + 0.35), F1 + ENT.h + 0.22, 0.95], 0.016, M.iron, pg, 6)
  k.bake(pg)
  k.plane(0.42, 0.56, k.mat('#ffffff', { map: noticeTex(), rough: 0.9 }), ENTX + dw / 4, F1 + 1.55, -0.272)
  // фонарь над подъездом
  rod(k, [ENTX, F1 + ENT.h + 0.6, 0.02], [ENTX, F1 + ENT.h + 0.6, 0.5], 0.02, M.iron)
  k.cyl(0.12, 0.09, 0.3, k.mat('#e8e2d0', { rough: 0.3, transparent: true, opacity: 0.85 }), ENTX, F1 + ENT.h + 0.28, 0.5)
  k.cyl(0.15, 0.04, 0.1, M.iron, ENTX, F1 + ENT.h + 0.58, 0.5)

  // ── вестибюль: плитка, марш вдоль задней стены, перила, лампочка ──
  const vg = k.group()
  k.box(COR.x0 - IX0, 0.02, IZ1 - IZ0, M.tile, (IX0 + COR.x0) / 2, F1, (IZ0 + IZ1) / 2, { parent: vg, cast: false })
  // марш: ступени вверх по +X
  const rise = (F2 - F1) / FL.n
  const run = (FL.x1 - FL.x0) / FL.n
  for (let i = 0; i < FL.n; i++) k.box(run + 0.02, rise * (i + 1), FL.z1 - FL.z0, M.stone, FL.x0 + run * (i + 0.5), F1, FLZ, { parent: vg })
  // площадка наверху марша до коридора
  k.box(COR.x0 - FL.x1, 0.02, FL.z1 - FL.z0, M.floor, (FL.x1 + COR.x0) / 2, F2 - 0.02, FLZ, { parent: vg, cast: false })
  // стены вестибюля: левая и фасадная — окраской
  wallZ(k, IX0 + 0.006, 0.02, IZ0, IZ1 - 0.006, F1, F3 - SLAB, M.corridor, [], vg, false)
  wallX(k, IX0 + 0.03, COR.x0 - 0.01, IZ1 - 0.006, 0.02, F1, F3 - SLAB, M.corridor, [rect(ENT.x0, F1 - 0.3, ENT.x1 - ENT.x0, ENT.h), rect(FWIN[0] - WINW / 2, F1 + 0.9, WINW, WINH), ...[1.6, 4.0, 6.4].map((x) => rect(x - WINW / 2, F2 + 0.85, WINW, WINH))], vg, false)
  k.box(0.02, 1.2, IZ1 - IZ0 - 0.04, M.dado, IX0 + 0.03, F1, (IZ0 + IZ1) / 2, { parent: vg, cast: false })
  k.bake(vg)
  // перила марша и ограждение проёма на втором этаже
  const rg = k.group()
  const railZ = FL.z1 + 0.04
  for (let i = 1; i < FL.n; i += 2) {
    const x = FL.x0 + run * (i + 0.5)
    k.box(0.02, 0.9, 0.02, M.iron, x, F1 + rise * (i + 1), railZ, { parent: rg })
  }
  rod(k, [FL.x0 + 0.2, F1 + 0.95, railZ], [FL.x1, F2 + 0.95, railZ], 0.028, M.wood, rg, 6)
  for (let x = FL.x0 + 0.15; x < COR.x0 - 0.1; x += 0.36) k.box(0.02, 0.9, 0.02, M.iron, x, F2, FL.z1 + 0.14, { parent: rg })
  rod(k, [FL.x0, F2 + 0.92, FL.z1 + 0.14], [COR.x0 - 0.1, F2 + 0.92, FL.z1 + 0.14], 0.028, M.wood, rg, 6)
  k.bake(rg)

  // ── коридор второго этажа: пол, потолок, стена с дверями № 38–40, торец с дверью № 41 ──
  const cg2 = k.group()
  k.extrude(rect(COR.x0, -COR.z1, COR.x1 - COR.x0, COR.z1 - IZ0), 0.03, M.floor, 0, F2 + 0.012, 0, { rx: -90, parent: cg2, cast: false })
  k.extrude(rect(IX0, -IZ1, COR.x0 - IX0, IZ1 - FL.z1 - 0.1), 0.03, M.floor, 0, F2 + 0.012, 0, { rx: -90, parent: cg2, cast: false })
  k.box(IX1 - IX0, 0.02, IZ1 - IZ0, M.ceil, (IX0 + IX1) / 2, F3 - SLAB - 0.03, (IZ0 + IZ1) / 2, { parent: cg2, cast: false })
  const cdoorHoles = CDOORS.map((x) => rect(x - 0.45, F2, 0.9, 2.15))
  wallX(k, COR.x0, COR.x1, COR.z1 + CWALL, CWALL, F2, F3 - SLAB, M.corridor, cdoorHoles, cg2)
  k.box(COR.x1 - COR.x0 - 0.02, 1.25, 0.012, M.dado, (COR.x0 + COR.x1) / 2, F2, COR.z1 - 0.008, { parent: cg2, cast: false })
  // стена между коридором и комнатой № 41 — с дверью
  wallZ(k, COR.x1, R41.x0 - COR.x1, IZ0, R41.z1 + 0.16, F2, F3 - SLAB, M.corridor, [rect(D41.z0, F2, D41.z1 - D41.z0, D41.h)], cg2)
  // фасадная сторона холла у лестницы окрашена; задняя у марша — тоже
  k.bake(cg2)
  // двери № 38, 39, 40 — закрыты; номера
  const leaves = k.group()
  for (const [i, x] of CDOORS.entries()) {
    k.box(0.86, 2.12, 0.05, M.door, x, F2 + 0.01, COR.z1 - 0.06, { parent: leaves })
    k.box(0.6, 0.8, 0.012, M.doorD, x, F2 + 1.2, COR.z1 - 0.09, { parent: leaves, cast: false })
    k.box(0.6, 0.7, 0.012, M.doorD, x, F2 + 0.25, COR.z1 - 0.09, { parent: leaves, cast: false })
    k.cyl(0.022, 0.022, 0.05, M.brass, x + 0.32, F2 + 1.0, COR.z1 - 0.1, { parent: leaves, rx: 90 })
    k.box(0.98, 0.08, 0.04, M.doorD, x, F2 + 2.15, COR.z1 - 0.03, { parent: leaves })
    k.plane(0.13, 0.08, k.mat('#ffffff', { map: numTex(String(38 + i)), rough: 0.5 }), x, F2 + 1.75, COR.z1 - 0.092)
  }
  k.bake(leaves)
  // лампочка в коридоре
  rod(k, [10.4, F3 - SLAB - 0.03, CORZ], [10.4, F3 - SLAB - 0.5, CORZ], 0.005, M.iron)
  k.ball(0.045, k.glow('#fff2c8'), 10.4, F3 - SLAB - 0.55, CORZ, { cast: false, seg: 10 })
  const corLight = new THREE.PointLight('#ffdca8', 3.0, 7, 1.6)
  corLight.position.set(10.4, F3 - SLAB - 0.7, CORZ)
  k.root.add(corLight)

  // дверь № 41: открывается внутрь комнаты; на ней — номер и визитная карточка «головой вниз»
  const door41 = k.group((COR.x1 + R41.x0) / 2, F2, D41.z0)
  const leaf = k.group(0, 0, 0, { parent: door41 })
  k.box(0.05, D41.h - 0.02, D41.z1 - D41.z0 - 0.04, M.door, 0, 0.01, (D41.z1 - D41.z0) / 2, { parent: leaf })
  k.box(0.012, 0.8, 0.6, M.doorD, -0.032, 1.2, (D41.z1 - D41.z0) / 2, { parent: leaf, cast: false })
  k.box(0.012, 0.7, 0.6, M.doorD, -0.032, 0.25, (D41.z1 - D41.z0) / 2, { parent: leaf, cast: false })
  k.cyl(0.022, 0.022, 0.06, M.brass, -0.05, 1.0, D41.z1 - D41.z0 - 0.14, { parent: leaf, rz: 90 })
  k.plane(0.13, 0.08, k.mat('#ffffff', { map: numTex('41'), rough: 0.5 }), -0.04, 1.85, (D41.z1 - D41.z0) / 2, { parent: leaf, ry: -90 })
  const card = k.plane(0.09, 0.053, k.mat('#ffffff', { map: cardTex(), rough: 0.6 }), -0.042, 1.58, (D41.z1 - D41.z0) / 2 + 0.03, { parent: leaf, ry: -90 })
  card.rotation.x = 172 * D2R
  // кнопка — одна, у верхнего (бывшего нижнего) края
  k.ball(0.008, M.brass, -0.046, 1.605, (D41.z1 - D41.z0) / 2 + 0.03, { parent: leaf, cast: false, seg: 6 })
  // наличник
  k.box(0.04, 0.1, D41.z1 - D41.z0 + 0.2, M.doorD, -0.07, D41.h, (D41.z1 - D41.z0) / 2, { parent: door41 })

  // свет в комнате № 41 (для вида со двора) — отсвет окна
  const roomLight = new THREE.PointLight('#ffe6c2', 4.0, 9, 1.3)
  roomLight.position.set(R41X, F2 + 2.2, -4.6)
  k.root.add(roomLight)
  return { door41: leaf, cards: [card], roomLight }
}

// ───────────── комната № 41 ─────────────

interface Room {
  newsHeap: THREE.Mesh[]
  newsFrom: { p: THREE.Vector3; r: THREE.Euler }[]
  newsTo: { p: THREE.Vector3; r: THREE.Euler }[]
  thrown: THREE.Mesh
  seals: THREE.Group[]
  coat: THREE.Group
  chair: ReturnType<typeof gambsChair>
}

const TAHTA = { x0: 15.0, x1: 17.1, z1: R41.z1 - 0.03, d: 0.82, h: 0.42 }
const TAHTA_Z = TAHTA.z1 - TAHTA.d / 2
const CHAIR_AT = { x: 16.15, z: -4.15, turn: 160 }
const TABLE = { x: 17.35, z: -4.95 }
const SHELF = { z0: -3.55, z1: -2.6, y: F2 + 1.55 }

/** Сургучная печать на бечёвке: бечёвка от точки подвеса вниз, малиновый кругляш. */
function seal(k: Kit, parent: THREE.Object3D, x: number, y: number, z: number, len = 0.14): THREE.Group {
  const g = k.group(x, y, z, { parent })
  rod(k, [0, 0, 0], [0, -len, 0], 0.0025, k.mat('#b8a888', { rough: 1 }), g, 3)
  const wax = k.cyl(0.026, 0.028, 0.009, k.mat('#a01830', { rough: 0.35 }), 0, -len - 0.026, 0, { parent: g, rx: 90, seg: 12 })
  wax.castShadow = false
  k.ball(0.009, k.mat('#7a1024', { rough: 0.4 }), 0, -len - 0.026, 0.006, { parent: g, cast: false, seg: 6 })
  return g
}

function room41(k: Kit, M: Mats): Room {
  const g = k.group()
  // пол, потолок, обои: передняя перегородка, стена с дверью, стена в переулок
  k.extrude(rect(R41.x0, -R41.z1, R41.x1 - R41.x0, R41.z1 - R41.z0), 0.03, M.floor, 0, F2 + 0.012, 0, { rx: -90, parent: g, cast: false })
  wallX(k, R41.x0, BX1 - T, R41.z1 + 0.16, 0.16, F2, F3 - SLAB, M.core, [], g)
  wallX(k, R41.x0 + 0.01, R41.x1 - 0.01, R41.z1 - 0.006, 0.02, F2, F3 - SLAB, M.paper, [], g, false)
  wallZ(k, R41.x0 + 0.006, 0.02, R41.z0, R41.z1 - 0.03, F2, F3 - SLAB, M.paper, [rect(D41.z0, F2, D41.z1 - D41.z0, D41.h)], g, false)
  wallZ(k, R41.x1 - 0.026, 0.02, R41.z0, R41.z1 - 0.03, F2, F3 - SLAB, M.paper, [rect(W41.z0, W41.y0, W41.z1 - W41.z0, W41.h)], g, false)
  // плинтус
  k.box(R41.x1 - R41.x0 - 0.06, 0.12, 0.025, M.wood, R41X, F2, R41.z1 - 0.04, { parent: g, cast: false })
  // окно в переулок: рама, стекло, подоконник изнутри
  const wz = W41Z
  const ww = W41.z1 - W41.z0
  const fx = BX1 - 0.2
  k.box(0.08, 0.07, ww, M.frame, fx, W41.y0, wz, { parent: g })
  k.box(0.08, 0.07, ww, M.frame, fx, W41.y0 + W41.h - 0.07, wz, { parent: g })
  for (const z of [W41.z0 + 0.035, W41.z1 - 0.035, wz]) k.box(0.08, W41.h, 0.06, M.frame, fx, W41.y0, z, { parent: g })
  k.box(0.06, 0.05, ww, M.frame, fx, W41.y0 + W41.h * 0.68, wz, { parent: g })
  k.box(0.34, 0.05, ww + 0.16, M.trim, R41.x1 + 0.08, W41.y0 - 0.05, wz, { parent: g })
  k.bake(g)
  // стекло: правая створка распахнута наружу (Изнуренков кланяется в окно)
  k.plane(ww / 2 - 0.05, W41.h - 0.1, M.glass, fx, W41.y0 + W41.h / 2, W41.z0 + ww / 4, { ry: 90 })
  const sash = k.group(fx + 0.04, W41.y0, W41.z1 - 0.04, { ry: -70 })
  k.box(0.04, W41.h - 0.04, ww / 2 - 0.04, M.frame, 0.02, 0.02, -(ww / 4), { parent: sash })
  k.plane(ww / 2 - 0.12, W41.h - 0.14, M.glass, 0.045, W41.h / 2, -(ww / 4), { parent: sash, ry: 90 })
  // на подоконнике — «бумажка с колбасными шкурками»
  const sill = k.group(R41.x1 + 0.04, W41.y0, wz - 0.18)
  k.plane(0.26, 0.2, k.mat('#ddd2b8', { rough: 1, side: THREE.DoubleSide }), 0, 0.004, 0, { parent: sill, rx: -90, rz: 12 })
  const skin = k.mat('#8a3a2c', { rough: 0.5 })
  for (const [x, z, r, a] of [
    [-0.05, 0.03, 0.035, 0.4],
    [0.04, -0.03, 0.028, 1.8],
    [0.02, 0.06, 0.03, 3.2],
  ] as const) {
    const t = new THREE.Mesh(new THREE.TorusGeometry(r, 0.006, 5, 12, Math.PI * 1.3), skin)
    t.position.set(x, 0.012, z)
    t.rotation.set(-Math.PI / 2, 0, a)
    sill.add(t)
  }

  // ── тахта у передней стены, заваленная газетами ──
  const tg = k.group()
  k.box(TAHTA.x1 - TAHTA.x0, TAHTA.h - 0.12, TAHTA.d, M.wood, (TAHTA.x0 + TAHTA.x1) / 2, F2, TAHTA_Z, { parent: tg })
  soft(k, TAHTA.x1 - TAHTA.x0 + 0.02, 0.16, TAHTA.d + 0.02, 0.05, k.mat('#5a3a3a', { rough: 1 }), (TAHTA.x0 + TAHTA.x1) / 2, F2 + TAHTA.h - 0.16, TAHTA_Z, tg)
  // ковёр над тахтой
  k.box(TAHTA.x1 - TAHTA.x0 - 0.2, 0.9, 0.012, k.mat('#6a3a30', { rough: 1 }), (TAHTA.x0 + TAHTA.x1) / 2, F2 + 0.5, TAHTA.z1 - 0.01, { parent: tg, cast: false })
  k.bake(tg)
  // газеты кучей
  const news = k.mat('#ffffff', { map: newsTex(), rough: 1, side: THREE.DoubleSide })
  const newsHeap: THREE.Mesh[] = []
  const newsFrom: Room['newsFrom'] = []
  const newsTo: Room['newsTo'] = []
  for (let i = 0; i < 9; i++) {
    const x = TAHTA.x0 + 0.3 + (i % 5) * 0.36 + Math.sin(i * 3.1) * 0.08
    const z = TAHTA_Z + Math.cos(i * 1.9) * 0.18
    const p = k.plane(0.5, 0.36, news, x, F2 + TAHTA.h + 0.02 + i * 0.012, z, { rx: -90 + Math.sin(i) * 10, rz: i * 37 })
    p.castShadow = false
    newsHeap.push(p)
    newsFrom.push({ p: p.position.clone(), r: p.rotation.clone() })
    newsTo.push({ p: new THREE.Vector3(x + Math.sin(i * 2.3) * 0.2, F2 + 0.035 + i * 0.004, TAHTA_Z - 0.75 - (i % 3) * 0.22), r: new THREE.Euler(-Math.PI / 2, 0, i * 0.9) })
  }
  // газета, которую Изнуренков «кинул на пол»
  const thrown = k.plane(0.5, 0.36, news, 15.6, F2 + 0.035, -4.9, { rx: -90, rz: 25 })
  thrown.visible = false

  // ── фотографии котов над тахтой и у окна ──
  const cats = catsTex()
  const frameM = k.mat('#3a2a1e', { rough: 0.6 })
  const photo = (i: number, x: number, y: number, z: number, s: number, ry: number) => {
    const geo = new THREE.PlaneGeometry(s, s)
    const uv = geo.attributes.uv as THREE.BufferAttribute
    const u0 = (i % 4) / 4
    const v0 = 1 - Math.floor(i / 4) / 2 - 0.5
    for (let j = 0; j < uv.count; j++) uv.setXY(j, u0 + uv.getX(j) / 4, v0 + uv.getY(j) / 2)
    const fr = k.group(x, y, z, { ry })
    k.box(s + 0.04, s + 0.04, 0.02, frameM, 0, -s / 2 - 0.02, 0.01, { parent: fr, cast: false })
    const m = new THREE.Mesh(geo, k.mat('#ffffff', { map: cats, rough: 0.5 }))
    m.position.z = 0.024
    fr.add(m)
  }
  const pz = R41.z1 - 0.03
  photo(0, 15.25, F2 + 1.62, pz, 0.26, 180)
  photo(1, 15.75, F2 + 1.78, pz, 0.32, 180)
  photo(2, 16.3, F2 + 1.6, pz, 0.24, 180)
  photo(3, 16.85, F2 + 1.74, pz, 0.3, 180)
  photo(4, 15.5, F2 + 2.18, pz, 0.24, 180)
  photo(5, 16.1, F2 + 2.22, pz, 0.28, 180)
  photo(6, 16.7, F2 + 2.2, pz, 0.24, 180)
  photo(7, R41.x1 - 0.04, F2 + 1.9, -5.4, 0.3, -90)
  photo(2, R41.x1 - 0.04, F2 + 1.85, -1.9 - 0.9, 0.26, -90)

  // ── полочка с пыльными книгами (на стене с дверью) ──
  const sh = k.group(R41.x0 + 0.03, SHELF.y, (SHELF.z0 + SHELF.z1) / 2)
  k.box(0.2, 0.025, SHELF.z1 - SHELF.z0, M.woodL, 0.1, 0, 0, { parent: sh })
  for (const z of [-0.42, 0.42]) k.box(0.18, 0.1, 0.02, M.woodL, 0.09, -0.1, z, { parent: sh })
  const dusty = ['#7a6a5a', '#6a5a48', '#8a7a62', '#5a5048', '#7a705e']
  let bz = SHELF.z0 - (SHELF.z0 + SHELF.z1) / 2 + 0.08
  dusty.forEach((c, i) => {
    const h = 0.2 + (i % 3) * 0.03
    const d = 0.035 + (i % 2) * 0.01
    const b = k.box(0.15, h, d, k.mat(c, { rough: 1 }), 0.09, 0.025, bz, { parent: sh, rx: i === 4 ? -18 : 0 })
    b.castShadow = false
    bz += d + 0.006
  })
  k.box(0.13, 0.05, 0.22, k.mat('#8a8070', { rough: 1 }), 0.09, 0.025, 0.25, { parent: sh, cast: false })

  // ── след от пианино на обоях, вмятины в полу ──
  k.plane(1.4, 1.3, k.mat('#dccfae', { rough: 0.9 }), R41.x0 + 0.03, F2 + 0.68, -4.25, { ry: 90 })
  for (const z of [-4.8, -3.7]) k.cyl(0.03, 0.03, 0.004, k.mat('#3a2a1c', { rough: 1 }), R41.x0 + 0.4, F2 + 0.031, z, { cast: false })

  // ── столик у окна: журнал, чернильница, листки ──
  const tb = k.group(TABLE.x, F2, TABLE.z)
  k.box(0.62, 0.03, 0.5, M.woodL, 0, 0.72, 0, { parent: tb })
  for (const [x, z] of [
    [-0.27, -0.21],
    [0.27, -0.21],
    [-0.27, 0.21],
    [0.27, 0.21],
  ])
    k.box(0.035, 0.72, 0.035, M.wood, x, 0, z, { parent: tb })
  k.bake(tb)
  const jr = k.plane(0.21, 0.28, k.mat('#ffffff', { map: journalTex(), rough: 0.9 }), TABLE.x - 0.08, F2 + 0.756, TABLE.z + 0.02, { rx: -90, rz: 160 })
  void jr
  k.cyl(0.03, 0.035, 0.06, k.mat('#2a3a4a', { rough: 0.2 }), TABLE.x + 0.18, F2 + 0.75, TABLE.z - 0.12)
  for (let i = 0; i < 3; i++) k.plane(0.15, 0.21, k.mat('#ebe4d2', { rough: 1 }), TABLE.x + 0.12 + i * 0.03, F2 + 0.752 + i * 0.002, TABLE.z + 0.1, { rx: -90, rz: 10 + i * 14 })

  // ── вешалка у среза ──
  const hg = k.group(R41.x1 - 0.35, F2, -6.1)
  rod(k, [0, 0, 0], [0, 1.85, 0], 0.025, M.wood, hg, 8)
  for (const a of [0, 120, 240]) rod(k, [0, 0.02, 0], [Math.sin(a * D2R) * 0.3, 0.02, Math.cos(a * D2R) * 0.3], 0.02, M.wood, hg, 6)
  for (const a of [30, 150, 270]) rod(k, [0, 1.72, 0], [Math.sin(a * D2R) * 0.2, 1.82, Math.cos(a * D2R) * 0.2], 0.012, M.wood, hg, 5)
  k.cyl(0.14, 0.16, 0.08, k.mat('#3a3430', { rough: 0.9 }), 0.12, 1.86, 0.06, { parent: hg })

  // ── ореховый стул посредине, рядом — ботинки на боку ──
  const CM = chairMats(k)
  const chair = gambsChair(k, CHAIR_AT.x, CHAIR_AT.z, CHAIR_AT.turn, { mats: CM })
  chair.group.position.y = F2
  const bootM = k.mat('#2a2220', { rough: 0.55 })
  const mud = k.mat('#5a4a36', { rough: 1 })
  for (const [x, z, a] of [
    [15.55, -3.85, 30],
    [15.8, -3.6, 110],
  ] as const) {
    const b = k.group(x, F2 + 0.06, z, { ry: a, rz: 88 })
    k.box(0.1, 0.12, 0.26, bootM, 0, -0.06, 0, { parent: b })
    k.box(0.09, 0.14, 0.11, bootM, 0, 0.06, -0.07, { parent: b })
    k.box(0.105, 0.02, 0.27, mud, 0, -0.072, 0, { parent: b, cast: false })
  }

  // ── сургучные печати: на тахте, полочке, столике, вешалке, стуле ──
  const seals: THREE.Group[] = []
  seals.push(seal(k, k.root, TAHTA.x0 + 0.3, F2 + TAHTA.h - 0.02, TAHTA_Z - TAHTA.d / 2 - 0.01))
  seals.push(seal(k, k.root, TAHTA.x1 - 0.35, F2 + TAHTA.h - 0.02, TAHTA_Z - TAHTA.d / 2 - 0.01, 0.12))
  seals.push(seal(k, sh, 0.2, -0.02, 0.2, 0.12))
  seals.push(seal(k, tb, -0.3, 0.72, -0.24, 0.16))
  seals.push(seal(k, hg, 0.12, 1.5, 0.02, 0.18))
  // на стуле — на спинке
  seals.push(seal(k, chair.back, 0.17, 0.42, 0.02, 0.15))

  // ── пальто Изнуренкова на полу (видно, когда он его сбросил) ──
  const coat = k.group(14.95, F2, -6.0, { ry: 20 })
  const coatM = k.mat('#3e3a36', { rough: 0.95 })
  soft(k, 0.62, 0.09, 0.9, 0.04, coatM, 0, 0, 0, coat)
  soft(k, 0.5, 0.07, 0.4, 0.035, coatM, 0.12, 0.06, -0.2, coat)
  k.box(0.14, 0.06, 0.5, coatM, -0.32, 0.01, 0.1, { parent: coat, ry: 30 })
  coat.visible = false

  return { newsHeap, newsFrom, newsTo, thrown, seals, coat, chair }
}

// ───────────── улица, соседи, Красные ворота ─────────────

interface Street {
  bus: ReturnType<typeof makeBus>
}

function street(k: Kit, M: Mats): Street {
  const g = k.group()
  // тротуары: вдоль дома, вдоль переулка, дальний; мостовая
  const slab = tm(k, rep(slabTex(), 1 / 2), { rough: 0.9 })
  k.extrude(rect(-40, -CURB, 100, CURB), YG, slab, 0, YG, 0, { rx: -90, parent: g, cast: false })
  k.extrude(rect(-40, -(ROAD1 + 3.5), 100, 3.5), YG, slab, 0, YG, 0, { rx: -90, parent: g, cast: false })
  k.box(100, YG + 0.02, 0.22, M.stone, 10, 0, CURB - 0.11, { parent: g, cast: false })
  k.box(100, YG + 0.02, 0.22, M.stone, 10, 0, ROAD1 + 0.11, { parent: g, cast: false })
  const cob = tm(k, rep(cobbleTex(), 1 / 2.2), { rough: 1 })
  k.extrude(rect(-40, -ROAD1, 100, ROAD1 - CURB), 0.05, cob, 0, 0, 0, { rx: -90, parent: g, cast: false })
  // переулок — булыжник между домами, двор за домом — утоптанная земля
  k.extrude(rect(BX1, 0, OPP_X - BX1, 22), 0.05, cob, 0, 0.002, 0, { rx: -90, parent: g, cast: false })
  const yard = tm(k, rep(plaster('#7a6a50', { worn: 0.9, key: 'izn-yard' }), 1 / 4), { rough: 1 })
  k.extrude(rect(-12, 7, BX1 + 12, 26), 0.05, yard, 0, 0, 0, { rx: -90, parent: g, cast: false })
  // трамвайные пути
  const rail = k.mat('#6a6662', { rough: 0.35, metal: 0.7 })
  for (const z of RAILS) for (const d of [-0.76, 0.76]) k.box(100, 0.03, 0.07, rail, 10, 0.01, z + d, { parent: g, cast: false })
  k.bake(g)

  // ── соседний дом слева: пивная в первом этаже ──
  stoneHouse(k, { x0: -13.5, w: 13.5, z: 0, floors: 4, fh: 3.3, plinth: 0.6, color: '#bfae8e', trim: '#d8ccb0', roof: '#5a6460', wins: [1.2, 4.0, 6.8, 9.6, 12.0], winW: 1.1, winH: 1.8, depth: 10, key: 'izn-left', sandrik: true, door: { x: 9.4, w: 1.2, h: 2.4 } })
  const beer = k.mat('#ffffff', { map: beerTex(), rough: 0.6 })
  k.plane(3.6, 0.8, beer, -7.0, 3.05, 0.06)
  k.box(3.7, 0.9, 0.05, M.iron, -7.0, 2.6, 0.02, { cast: false })

  // ── дом за переулком: торец в переулок с окном, где стоят девушки ──
  const og = k.group()
  const oppM = tm(k, rep(plaster('#c8b896', { worn: 0.7, key: 'izn-opp' }), 1 / 3.5), { rough: 0.95 })
  const oh: P2[][] = []
  for (const fl of [F1, F2, F3]) for (const z of [-1.4, -5.6]) oh.push(rect(z - 0.55, fl + 0.85, 1.1, 1.8))
  oh.push(rect(OPP_WIN.z - OPP_WIN.w / 2, OPP_WIN.y0, OPP_WIN.w, OPP_WIN.h))
  for (const fl of [F1, F3]) oh.push(rect(OPP_WIN.z - 0.55, fl + 0.85, 1.1, 1.8))
  // торец в переулок — внутренняя грань x = OPP_X (толщина — в сторону +X)
  wallZ(k, OPP_X, 0.45, -9, -0.45, 0, EAVE - 0.4, oppM, oh, og)
  // фасад на улицу и тёмная глубина
  const ofh: P2[][] = []
  for (const fl of [F1, F2, F3]) for (const x of [26.2, 28.8, 31.4]) ofh.push(rect(x - 0.55, fl + 0.85, 1.1, 1.8))
  wallX(k, OPP_X, 34, 0, 0.45, 0, EAVE - 0.4, oppM, ofh, og)
  k.box(8.4, EAVE - 0.6, 8.2, M.dark, 29.7, 0, -4.6, { parent: og, cast: false })
  k.box(10.2, 0.45, 0.6, M.trim, 29.2, EAVE - 0.85, 0.1, { parent: og })
  k.box(0.6, 0.45, 9.4, M.trim, OPP_X - 0.1, EAVE - 0.85, -4.5, { parent: og })
  k.bake(og)
  roof(k, 10, 9.4, 2.2, tm(k, rep(plaster('#6a5a4a', { worn: 0.4, key: 'izn-oroof' }), 1 / 3), { rough: 0.7 }), 24.2, EAVE - 0.4, 0.2, { over: 0.3 })
  k.extrude(
    [
      [0, 0],
      [9.4, 0],
      [4.7, 2.15],
    ],
    0.4,
    oppM,
    OPP_X,
    EAVE - 0.4,
    0.2,
    { ry: -90 },
  )
  // окна дома напротив: рамы, стёкла
  const oplaces: { x: number; z: number; y: number; turn: number }[] = []
  for (const fl of [F1, F2, F3]) for (const z of [-1.4, -5.6]) oplaces.push({ x: OPP_X, y: fl + 0.85, z, turn: -90 })
  for (const fl of [F1, F3]) oplaces.push({ x: OPP_X, y: fl + 0.85, z: OPP_WIN.z, turn: -90 })
  for (const fl of [F1, F2, F3]) for (const x of [26.2, 28.8, 31.4]) oplaces.push({ x, y: fl + 0.85, z: 0, turn: 0 })
  stamp(k, 'izn-win', winTpl(M), oplaces, k.root)
  for (const p of oplaces) {
    const gl = k.group(p.x, p.y, p.z, { ry: p.turn })
    k.plane(WINW - 0.06, WINH - 0.06, M.glass, 0, WINH / 2, -0.24, { parent: gl })
  }
  // окно с девушками: распахнуто, занавеска, горшок с геранью
  const ow = k.group(OPP_X, OPP_WIN.y0, OPP_WIN.z, { ry: -90 })
  const b = 0.07
  k.box(OPP_WIN.w, b, 0.08, M.frame, 0, 0, -0.2, { parent: ow })
  k.box(OPP_WIN.w, b, 0.08, M.frame, 0, OPP_WIN.h - b, -0.2, { parent: ow })
  for (const x of [-OPP_WIN.w / 2 + b / 2, OPP_WIN.w / 2 - b / 2]) k.box(b, OPP_WIN.h, 0.08, M.frame, x, 0, -0.2, { parent: ow })
  k.box(OPP_WIN.w + 0.22, 0.05, 0.3, M.trim, 0, -0.05, 0.04, { parent: ow })
  k.plane(OPP_WIN.w + 0.2, OPP_WIN.h + 0.2, M.dark, 0, OPP_WIN.h / 2, -0.9, { parent: ow })
  const curtain = k.mat('#ece2cc', { rough: 1, side: THREE.DoubleSide })
  k.plane(0.3, OPP_WIN.h - 0.2, curtain, -OPP_WIN.w / 2 + 0.2, OPP_WIN.h / 2 + 0.05, -0.32, { parent: ow })
  k.cyl(0.07, 0.05, 0.12, k.mat('#a8582a', { rough: 0.9 }), OPP_WIN.w / 2 - 0.16, 0.0, 0.05, { parent: ow })
  k.ball(0.1, k.mat('#4a6a3a', { rough: 1 }), OPP_WIN.w / 2 - 0.16, 0.2, 0.05, { parent: ow, seg: 8 })
  k.ball(0.03, k.mat('#c8321f', { rough: 0.8 }), OPP_WIN.w / 2 - 0.12, 0.28, 0.12, { parent: ow, seg: 6 })
  // створки распахнуты наружу
  for (const s of [-1, 1]) {
    const sg = k.group(s * (OPP_WIN.w / 2), 0, -0.16, { parent: ow, ry: s * 80 })
    k.box(0.05, OPP_WIN.h - 0.05, 0.04, M.frame, -s * 0.28, 0.02, 0, { parent: sg })
    k.plane(0.5, OPP_WIN.h - 0.15, M.glass, -s * 0.28, OPP_WIN.h / 2, 0.02, { parent: sg })
  }

  // ── дальняя сторона Садовой: бульвар, деревья ──
  const bark = k.mat('#4a3e30', { rough: 1 })
  const leaf = k.mat('#55663e', { rough: 1 })
  for (let i = 0; i < 9; i++) {
    const tx = -30 + i * 7.5
    const tz = ROAD1 + 4.8 + (i % 2) * 0.8
    rod(k, [tx, 0, tz], [tx + 0.12, 3.4, tz], 0.16, bark, k.root, 7)
    for (let j = 0; j < 3; j++) k.ball(1.4 - j * 0.25, leaf, tx + Math.sin(i * 2 + j) * 0.5, 3.8 + j * 0.9, tz + Math.cos(i + j) * 0.4, { seg: 9, scale: [1, 0.85, 1] })
  }
  k.extrude(rect(-40, -(ROAD1 + 14), 100, 10.5), 0.08, k.mat('#5a6a44', { rough: 1 }), 0, 0.08, 0, { rx: -90, cast: false })
  // в глубине переулка — дом поперёк (закрывает пустоту)
  stoneHouse(k, { x0: 17.6, w: 8.2, z: -10.6, floors: 3, fh: 3.3, plinth: 0.6, color: '#b4a68a', trim: '#d0c4aa', roof: '#5a6460', wins: [1.2, 3.6, 6.0], depth: 6, key: 'izn-back' })

  // ── Красные ворота: арка, парные колонны, аттик, барабан с ангелом ──
  gate(k, M)

  // ── остановка автобуса и сам автобус № 6 ──
  rod(k, [STOP.x, YG, STOP.z], [STOP.x, YG + 2.6, STOP.z], 0.035, M.iron, k.root, 8)
  k.plane(0.36, 0.45, k.mat('#ffffff', { map: stopTex(), rough: 0.5, side: THREE.DoubleSide }), STOP.x, YG + 2.3, STOP.z + 0.04)
  const bus = makeBus(k, { x: BUS_STOP_X, z: BUS_Z, ry: 180 })
  return { bus }
}

/** Красные ворота (до сноса в 1927 году — стояли на площади): красные стены, белые колонны и тяги, золотой ангел. */
function gate(k: Kit, M: Mats): void {
  const g = k.group(GATE.x, 0, GATE.z, { ry: 120 })
  const W = 13
  const D = 4.4
  const H = 11.5
  // тело с аркой (контур спереди, выдавлен вглубь)
  k.extrude(rect(-W / 2, 0, W, H), D, M.red, 0, 0, D / 2, { parent: g, holes: [arch(-2.7, 0, 5.4, 8.4)] })
  // свод арки изнутри
  const vault = new THREE.Mesh(new THREE.CylinderGeometry(2.7, 2.7, D, 18, 1, true, -Math.PI / 2, Math.PI), k.mat('#8a2a24', { rough: 0.9, side: THREE.BackSide }))
  vault.rotation.x = -Math.PI / 2
  vault.position.set(0, 8.4 - 2.7, 0)
  g.add(vault)
  // цоколь и парные колонны с капителями на постаментах
  k.box(W + 0.4, 1.0, D + 0.4, M.white, 0, 0, 0, { parent: g })
  for (const s of [-1, 1])
    for (const dx of [3.4, 5.4]) {
      const x = s * dx
      k.box(1.0, 1.6, 1.0, M.white, x, 1.0, D / 2 + 0.3, { parent: g })
      k.cyl(0.34, 0.38, 6.6, M.white, x, 2.6, D / 2 + 0.3, { parent: g, seg: 14 })
      k.box(0.9, 0.5, 0.9, M.gold, x, 9.2, D / 2 + 0.3, { parent: g })
    }
  // антаблемент, аттик с картушем, барабан, купол, ангел
  k.box(W + 0.8, 1.2, D + 1.0, M.white, 0, H - 1.6, 0.1, { parent: g })
  k.box(W - 3, 2.6, D - 0.6, M.red, 0, H - 0.4, 0, { parent: g })
  k.box(W - 2.6, 0.3, D - 0.3, M.white, 0, H + 2.2, 0, { parent: g })
  k.ball(0.9, M.white, 0, H + 1.0, D / 2 - 0.25, { parent: g, scale: [1.2, 0.9, 0.3], seg: 14 })
  k.ball(0.55, M.gold, 0, H + 1.0, D / 2 - 0.12, { parent: g, scale: [1.1, 0.85, 0.3], seg: 12 })
  k.box(4.2, 2.4, 2.8, M.red, 0, H + 2.5, 0, { parent: g })
  for (const s of [-1, 1]) k.box(0.4, 2.4, 0.3, M.white, s * 1.7, H + 2.5, 1.45, { parent: g })
  k.box(4.6, 0.3, 3.2, M.white, 0, H + 4.9, 0, { parent: g })
  k.cyl(0.9, 1.3, 1.2, M.red, 0, H + 5.2, 0, { parent: g, seg: 14 })
  k.ball(0.55, M.gold, 0, H + 6.4, 0, { parent: g, seg: 12 })
  // ангел с трубой
  const a = k.group(0, H + 6.9, 0, { parent: g })
  k.cyl(0.14, 0.32, 1.4, M.gold, 0, 0, 0, { parent: a, seg: 10 })
  k.ball(0.15, M.gold, 0, 1.55, 0, { parent: a, seg: 10 })
  for (const s of [-1, 1]) k.box(0.06, 0.9, 0.5, M.gold, s * 0.22, 0.8, -0.2, { parent: a, rz: s * 25, rx: 20 })
  rod(k, [0.1, 1.3, 0.1], [0.55, 2.0, 0.35], 0.04, M.gold, a, 6)
  k.cyl(0.02, 0.1, 0.5, M.gold, 0.55, 2.0, 0.35, { parent: a, rz: -40 })
  k.bake(g)
}

// ───────────── кот ─────────────

interface Cat {
  g: THREE.Group
  head: THREE.Group
  paw: THREE.Group
  tail: THREE.Group
}

/** Котик, «пушист до чрезвычайности»: рыжий, белая грудка, хвост трубой. Сидит лицом к +Z. */
function makeCat(k: Kit): Cat {
  const fur = k.mat('#c8823e', { rough: 1 })
  const white = k.mat('#efe6d6', { rough: 1 })
  const dark = k.mat('#8a5226', { rough: 1 })
  const g = k.group()
  // туловище сидя: пушистый ком
  k.ball(0.11, fur, 0, 0.11, -0.03, { parent: g, scale: [1.0, 1.15, 1.1], seg: 12 })
  k.ball(0.1, fur, 0, 0.07, -0.08, { parent: g, scale: [1.15, 0.8, 1.2], seg: 12 })
  k.ball(0.07, white, 0, 0.13, 0.05, { parent: g, scale: [0.9, 1.25, 0.7], seg: 10 })
  for (const s of [-1, 1]) {
    k.ball(0.06, fur, s * 0.07, 0.04, -0.08, { parent: g, scale: [0.8, 0.8, 1.3], seg: 8 })
    k.ball(0.028, white, s * 0.035, 0.022, 0.07, { parent: g, scale: [1, 0.7, 1.4], seg: 8 })
  }
  // голова с ушами и щёчками
  const head = k.group(0, 0.27, 0.03, { parent: g })
  k.ball(0.075, fur, 0, 0, 0, { parent: head, scale: [1.12, 0.95, 1], seg: 12 })
  for (const s of [-1, 1]) {
    k.ball(0.036, fur, s * 0.06, -0.025, 0.02, { parent: head, scale: [1.1, 0.9, 0.9], seg: 8 })
    const ear = k.cyl(0.0, 0.03, 0.06, fur, s * 0.045, 0.045, -0.01, { parent: head, rz: -s * 18, seg: 4 })
    void ear
  }
  k.ball(0.03, white, 0, -0.022, 0.06, { parent: head, scale: [1.3, 0.8, 0.8], seg: 8 })
  k.ball(0.008, k.mat('#c87a7a', { rough: 0.6 }), 0, -0.005, 0.073, { parent: head, seg: 6 })
  for (const s of [-1, 1]) {
    k.ball(0.011, k.mat('#c8b23a', { rough: 0.3 }), s * 0.028, 0.012, 0.062, { parent: head, seg: 6 })
    k.ball(0.005, k.mat('#141210', { rough: 0.3 }), s * 0.028, 0.012, 0.072, { parent: head, seg: 5, scale: [0.5, 1.4, 0.6] })
  }
  // полоски
  for (let i = 0; i < 3; i++) k.box(0.012, 0.04, 0.06, dark, (i - 1) * 0.022, 0.05, -0.01, { parent: head, cast: false })
  // лапка, которой умывается
  const paw = k.group(0.04, 0.12, 0.06, { parent: g })
  k.cyl(0.022, 0.026, 0.12, fur, 0, -0.12, 0, { parent: paw })
  k.ball(0.026, white, 0, -0.12, 0.004, { parent: paw, seg: 8 })
  // хвост трубой
  const tail = k.group(0, 0.05, -0.17, { parent: g })
  taper(
    k,
    [
      [0, 0, 0],
      [0.04, 0.03, -0.08],
      [0.1, 0.02, -0.12],
      [0.18, 0.04, -0.08],
    ],
    (t) => 0.028 + t * 0.008,
    fur,
    { parent: tail, seg: 14, sides: 7 },
  )
  return { g, head, paw, tail }
}

// ───────────── люди ─────────────

type Spot = { x: number; z: number; y: number; turn: number; pose?: Pose }
const STAND: Pose = { legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], sit: false, lean: 0, twist: 0, bow: 0, head: [0, 0, 0], armL: ARMS.down, armR: ARMS.down }
const sp = (x: number, z: number, y: number, turn: number, pose: Pose = {}): Spot => ({ x, z, y, turn, pose })
const HOLD_CHAIR: Pose = { armL: [52, -14, 40, -10], armR: [52, 14, 40, 10], bow: 10 }

/** Путь с улицы в подъезд, вверх по маршу — до верха лестницы. */
function stairsPath(): V3[] {
  return [
    [ENTX + 0.25, YG, 0.75],
    [ENTX + 0.1, YG + 0.3, 0.2],
    [ENTX, F1, -0.6],
    [ENTX - 0.4, F1, -3.6],
    [FL.x0 - 0.35, F1, FLZ + 0.25],
    [FL.x0 - 0.1, F1, FLZ],
    [FL.x1, F2, FLZ],
    [COR.x0 + 0.6, F2, CORZ],
  ]
}

const IPP_AT: Record<string, Spot> = {
  bus: sp(BUS_STOP_X + 4.7, 2.0, YG, 200, { head: [20, -6, 0] }),
  stop: sp(STOP.x - 0.6, 2.2, YG, 160, { armL: ARMS.back, head: [-30, -10, 0] }),
  across: sp(ENTX + 0.2, 2.6, YG, 180, { armL: ARMS.back, armR: [20, -10, 60, -40], head: [0, -10, 0] }),
  porch: sp(ENTX + 1.0, 0.85, YG + 0.3, -150, { armL: ARMS.back, armR: [24, -8, 90, -50], head: [0, 8, 0], bow: 6 }),
  corridor: sp(10.9, CORZ, F2, 90, { armL: [10, -4, 30, 0], head: [-10, 0, 0] }),
  door: sp(COR.x1 - 0.5, D41Z, F2, 90, { armL: [16, -6, 30, 0], armR: [16, 6, 30, 0], bow: 4, head: [0, -10, 0] }),
  mid: sp(15.35, -5.1, F2, 140, { armL: [20, -10, 40, -10], armR: [20, 10, 40, 10], head: [20, -14, 0] }),
  chair: sp(CHAIR_AT.x + 0.12, CHAIR_AT.z + 0.62, F2, 175, { ...HOLD_CHAIR, bow: 22 }),
  drag: sp(15.15, -5.15, F2, -135, HOLD_CHAIR),
  hold: sp(15.15, -5.15, F2, -120, HOLD_CHAIR),
  release: sp(15.15, -5.15, F2, -130, { armL: [14, -6, 30, 0], armR: [14, 6, 30, 0], bow: 6, head: [0, 10, 0] }),
  go: sp(14.95, -5.5, F2, -125, { armL: [10, -6, 20, 0], head: [-30, 0, 0] }),
  cat: sp(15.05, -5.2, F2, 165, { armL: [50, -24, 92, -40], armR: [50, 24, 92, 40], head: [0, 16, 0] }),
  attention: sp(15.05, -5.25, F2, 160, { armL: [0, 2, 4, 0], armR: [0, 2, 4, 0], head: [-20, -6, 0] }),
  coin: sp(15.05, -5.25, F2, 175, { armL: [0, 2, 4, 0], armR: [40, -8, 50, -60], head: [-10, 14, 0] }),
  thanks: sp(15.05, -5.25, F2, 175, { armL: [0, 2, 4, 0], armR: [40, -6, 60, -40], bow: 22, head: [0, 10, 0] }),
  street: sp(10.6, 1.3, YG, 165, { armL: ARMS.chest, armR: [24, 6, 70, 20], head: [0, -8, 0] }),
}

const IZN_AT: Record<string, Spot> = {
  door: sp(14.5, D41Z, F2, 90, { armL: [6, -4, 20, 0], armR: [30, 8, 40, 0], head: [0, 6, 0] }),
  jump: sp(14.6, D41Z, F2, 100, { armL: [80, -30, 50, -20], armR: [150, 20, 30, 0], head: [0, -10, 0] }),
  dress: sp(14.6, D41Z, F2, 105, { armL: [30, -10, 40, 0], armR: [30, 10, 40, 0], bow: 18, head: [0, 20, 0] }),
  calm: sp(14.95, -5.6, F2, 110, { armL: [40, -16, 70, -30], armR: [40, 16, 70, 30], head: [-6, 0, 0] }),
  shout: sp(15.0, -5.55, F2, 120, { armL: [30, -10, 50, -20], armR: [86, 6, 10, 0], head: [0, -6, 0], lean: -4 }),
  tie: sp(15.75, -5.7, F2, 160, { armL: [40, -36, 140, -60], armR: [40, 36, 140, 60], head: [0, 12, 0] }),
  paper: sp(15.3, -3.15, F2, 160, { armL: [20, -10, 40, 0], armR: [90, 20, 30, 0], head: [10, 10, 0] }),
  cat: sp(15.65, -4.85, F2, -110, { armL: [60, -20, 70, -30], armR: [60, 20, 70, 30], head: [0, 10, 0] }),
  window: sp(17.45, W41Z + 0.15, F2, 90, { armL: [70, -40, 80, -20], armR: [70, 40, 80, 20], head: [0, -6, 0] }),
  coin: sp(15.75, -5.0, F2, -105, { armL: [10, -6, 20, 0], armR: [70, -6, 20, -10], head: [0, 8, 0] }),
  bye: sp(15.8, -4.9, F2, -110, { armL: [20, -6, 30, 0], armR: ARMS.wave, head: [0, -6, 0] }),
}
/** «Он забегал по комнате и запел» — круг по комнате. */
const RUN_LOOP: V3[] = [
  [15.1, F2, -5.4],
  [16.9, F2, -5.6],
  [17.25, F2, -4.4],
  [16.9, F2, -3.2],
  [15.4, F2, -3.15],
  [15.05, F2, -4.3],
  [15.1, F2, -5.4],
]
/** «…убежал, вернулся, ахнул, выглянул из окна, снова убежал и снова вернулся». */
const FUSS_LOOP: V3[] = [
  [15.6, F2, -5.2],
  [14.5, F2, D41Z],
  [13.6, F2, D41Z],
  [14.5, F2, D41Z],
  [15.6, F2, -5.0],
  [17.3, F2, W41Z],
  [16.2, F2, -4.6],
  [14.5, F2, D41Z],
  [13.6, F2, D41Z],
  [14.5, F2, D41Z],
  [15.6, F2, -5.2],
]

function people(k: Kit, P: { views: Record<string, View3D>; H: House; R: Room; S: Street; cat: Cat }): void {
  const mk = (look: DollLook, pose: Pose = {}) => {
    const d = doll(k, look, 0, 0, { ...STAND, ...pose })
    d.root.visible = false
    return d
  }
  const ipp = mk(IPPOLIT_LAWN_HAT)
  const coatD = mk(IZNUR_COAT)
  const shirtD = mk(IZNUR_SHIRT)
  k.talker('ipp', ipp)
  k.talker('iznur', coatD)
  k.talker('iznur', shirtD)
  // брюки в руке у Изнуренкова (в пальто): сложены вдвое, свисают
  const trousers = k.group(0, -0.07, 0.03, { parent: coatD.armR.c })
  const trM = k.mat('#6a4a30', { rough: 0.95, side: THREE.DoubleSide })
  for (const s of [-1, 1]) k.box(0.13, 0.62, 0.03, trM, s * 0.065, -0.62, 0, { parent: trousers, rz: s * 3 })
  k.box(0.27, 0.06, 0.035, trM, 0, -0.04, 0, { parent: trousers })
  // галстук, болтающийся на шее (без пальто)
  const tie = k.group(0, shirtD.h * 0.4, 0.13 * (shirtD.h / 1.75), { parent: shirtD.torso })
  k.box(0.05, 0.3, 0.012, k.mat('#a8742a', { rough: 0.7 }), 0.03, -0.3, 0.012, { parent: tie, rz: 12 })
  k.box(0.04, 0.24, 0.012, k.mat('#a8742a', { rough: 0.7 }), -0.035, -0.24, 0.01, { parent: tie, rz: -16 })
  // полтинник
  const coin = k.cyl(0.016, 0.016, 0.004, k.mat('#d8d4cc', { rough: 0.25, metal: 0.9 }), 0, -0.11, 0.03, { parent: shirtD.armR.c, rx: 90, seg: 14 })
  coin.visible = false
  const coinI = k.cyl(0.016, 0.016, 0.004, k.mat('#d8d4cc', { rough: 0.25, metal: 0.9 }), 0, -0.11, 0.03, { parent: ipp.armR.c, rx: 90, seg: 14 })
  coinI.visible = false
  // девушки в окне напротив: по пояс над подоконником, лицом к комнате № 41
  const girls = [mk(DEVUSHKA_A, { armL: [70, -20, 80, -30], armR: [60, 20, 90, 20], bow: 22 }), mk(DEVUSHKA_B, { armL: [70, -20, 100, -40], armR: [80, 20, 100, 40], bow: 18 })]
  girls[0].place(OPP_X + 0.35, OPP_WIN.z - 0.27, -90)
  girls[1].place(OPP_X + 0.4, OPP_WIN.z + 0.3, -90)
  for (const d of girls) {
    d.root.position.y = OPP_WIN.y0 - 0.85
    d.life = 0.8
  }
  // прохожие на Садовой
  const passer = mk(PROHOZHIY_S)
  passer.root.position.y = YG
  passer.root.visible = true
  const walk = async (j: number): Promise<void> => {
    const x = j % 2 ? 22 : -10
    await passer.walkTo(x, 1.9, 1.0)
    await passer.wait(1.5)
    return walk(j + 1)
  }
  passer.place(-10, 1.9, 90)
  void walk(1)
  // для гл. XXVI: «воробьев, прыгавших вокруг навозной кучи» на углу с переулком (флаг sparrows = 1)
  const heap = k.group(CORNER[0] + 1.2, 0.04, CORNER[1] + 1.4)
  const dung = k.mat('#5a4630', { rough: 1 })
  for (const [x, z, r] of [
    [0, 0, 0.3],
    [0.25, 0.15, 0.22],
    [-0.2, 0.18, 0.2],
    [0.05, -0.2, 0.18],
  ] as const)
    k.ball(r, dung, x, r * 0.35, z, { parent: heap, scale: [1, 0.55, 1], seg: 8 })
  const sparrows: THREE.Group[] = []
  const feather = k.mat('#7a6650', { rough: 1 })
  const beak = k.mat('#3a3028', { rough: 0.6 })
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2
    const b = k.group(Math.cos(a) * 0.7, 0, Math.sin(a) * 0.6, { parent: heap, ry: (-a * 180) / Math.PI })
    k.ball(0.045, feather, 0, 0.05, 0, { parent: b, scale: [1, 0.85, 1.4], seg: 7 })
    k.ball(0.028, feather, 0, 0.09, 0.05, { parent: b, seg: 6 })
    k.cyl(0.0, 0.008, 0.02, beak, 0, 0.088, 0.08, { parent: b, rx: 90, seg: 4 })
    k.box(0.03, 0.008, 0.05, feather, 0, 0.05, -0.07, { parent: b, rx: -20 })
    sparrows.push(b)
  }
  heap.visible = false
  // автобус: шофёр в кабине, кондуктор на площадке
  const B = P.S.bus
  const shof = doll(k, BUS_SHOFER, BUS.cab1 - 0.72, -0.42, { sit: true, seat: 0.5, turn: 90, armL: [70, -14, 30, 0], armR: [70, 14, 30, 0] }, { parent: B.body })
  shof.root.position.y = BUS.floor
  const kond = doll(k, BUS_KONDUKTOR, BUS.x0 - 0.2, 0.55, { turn: 80, armL: [150, 10, 20, 0], armR: [30, -10, 70, -30] }, { parent: B.body })
  kond.root.position.y = BUS.floor

  // ── перестановки ──
  const W = new Map<Doll, Walker>()
  const walker = (d: Doll) => {
    let w = W.get(d)
    if (!w) W.set(d, (w = new Walker(d)))
    return w
  }
  const st = new Map<Doll, { cur: string; seq: number }>()
  const state = (d: Doll) => {
    let s = st.get(d)
    if (!s) st.set(d, (s = { cur: '?', seq: 0 }))
    return s
  }
  /** Поставить в точку: рядом — дойти, далеко — сразу. */
  const goSpot = (d: Doll, s: Spot, instant: boolean, speed = 0.9) => {
    const my = ++state(d).seq
    walker(d).active = false
    d.root.visible = true
    d.root.rotation.z = 0
    const p = d.root.position
    const near = !instant && Math.abs(p.y - s.y) < 0.2 && Math.hypot(p.x - s.x, p.z - s.z) < 7 && Math.hypot(p.x - s.x, p.z - s.z) > 0.04
    const pose: Pose = { ...STAND, ...(s.pose ?? {}) }
    if (near) {
      void d.pose(s === IPP_AT.drag ? { ...STAND, ...HOLD_CHAIR } : { ...STAND }, 0.25)
      void d.walkTo(s.x, s.z, speed).then(() => {
        if (state(d).seq === my) void d.pose({ ...pose, turn: s.turn }, 0.45)
      })
    } else {
      d.place(s.x, s.z, s.turn)
      p.y = s.y
      d.set({ ...pose, turn: s.turn })
    }
  }
  const goPath = (d: Doll, path: V3[], speed: number, instant: boolean, end: Pose, endTurn?: number, hop?: { hop?: number; roll?: number }) => {
    const my = ++state(d).seq
    d.root.visible = true
    d.set({ ...STAND })
    const w = walker(d)
    w.start(path, speed, 0, hop)
    const fin = () => {
      if (state(d).seq !== my) return
      if (endTurn !== undefined) d.v.turn = endTurn
      void d.pose({ ...STAND, ...end, ...(endTurn !== undefined ? { turn: endTurn } : {}) }, 0.4)
    }
    if (instant) {
      w.finish()
      fin()
    } else w.done = fin
  }
  let loopMode: '' | 'run' | 'fuss' | 'pace' = ''
  let loopT = 0

  let first = true
  let busMode = ''
  let busT = 0
  let newsMode = ''
  let newsT = 0
  let catMode = ''
  let lastIpp = ''
  let lastIzn = ''
  let jumping = false
  let sealShake = 0
  const C = P.R.chair

  const update = (f: Flags) => {
    const instant = first
    first = false
    // ── Ипполит Матвеевич ──
    const ik = f.ipp ?? ''
    if (ik !== lastIpp) {
      const prev = lastIpp
      lastIpp = ik
      if (ik === 'pace') {
        state(ipp).seq++
        loopMode = 'pace'
        loopT = 0
        ipp.root.visible = true
        ipp.place(STOP.x - 0.4, 1.6, -90)
        ipp.root.position.y = YG
        ipp.set({ ...STAND, armL: ARMS.back, armR: ARMS.back })
      } else {
        if (loopMode === 'pace') loopMode = ''
        if (ik === 'stairs') goPath(ipp, stairsPath(), 1.1, instant, { armL: [10, -4, 30, 0] }, 90)
        else if (ik === 'corridor') goPath(ipp, [[COR.x0 + 0.6, F2, CORZ], [IPP_AT.corridor.x, F2, CORZ]], 0.9, instant || prev !== 'stairs', IPP_AT.corridor.pose ?? {}, 90)
        else if (ik === 'door') goPath(ipp, [[IPP_AT.corridor.x, F2, CORZ], [IPP_AT.door.x, F2, D41Z]], 0.42, instant || prev !== 'corridor', IPP_AT.door.pose ?? {}, 90)
        else if (ik === 'enter')
          goPath(
            ipp,
            [
              [IPP_AT.door.x, F2, D41Z],
              [14.9, F2, D41Z + 0.05],
              [15.25, F2, -5.5],
              [IPP_AT.mid.x, F2, IPP_AT.mid.z],
            ],
            0.55,
            instant || prev !== 'door',
            IPP_AT.mid.pose ?? {},
            IPP_AT.mid.turn,
            { hop: 0.05, roll: 0.03 },
          )
        else if (ik === 'leave')
          goPath(
            ipp,
            [
              [IPP_AT.attention.x, F2, IPP_AT.attention.z],
              [14.6, F2, D41Z],
              [13.6, F2, D41Z],
              [7.4, F2, CORZ],
            ],
            1.0,
            instant,
            { armL: [10, -4, 30, 0] },
            -90,
          )
        else if (ik === 'drag') goSpot(ipp, IPP_AT.drag, instant, 0.45)
        else if (IPP_AT[ik]) goSpot(ipp, IPP_AT[ik], instant)
        else ipp.root.visible = false
      }
      // шляпу снимает только для поклона
      ipp.hat(ik === 'thanks', 'L')
    }
    coinI.visible = ik === 'coin' || ik === 'thanks'
    // ── стул ──
    const ck = f.chair ?? (['chair', 'drag', 'hold'].includes(ik) ? 'drag' : ['release', 'go', 'cat', 'attention', 'coin', 'thanks', 'leave', 'street'].includes(ik) ? 'door' : '')
    if (ck === 'drag') {
      // в руках: стул перед Ипполитом Матвеевичем, спинкой к нему
      if (C.group.parent !== ipp.root) ipp.root.add(C.group)
      C.group.position.set(0, ik === 'chair' ? 0 : 0.05, 0.48)
      C.group.rotation.set(ik === 'chair' ? 0 : 0.1, 0, 0)
    } else {
      if (C.group.parent !== k.root) k.root.add(C.group)
      C.group.rotation.set(0, (ck === 'door' ? 150 : CHAIR_AT.turn) * D2R, 0)
      if (ck === 'door') C.group.position.set(15.5, F2, -4.6)
      else C.group.position.set(CHAIR_AT.x, F2, CHAIR_AT.z)
    }
    // ── Изнуренков ──
    const zk = f.iznur ?? ''
    if (zk !== lastIzn) {
      lastIzn = zk
      const inCoat = zk === 'door' || zk === 'jump'
      const d = inCoat ? coatD : shirtD
      const other = inCoat ? shirtD : coatD
      other.root.visible = false
      state(other).seq++
      walker(other).active = false
      if (loopMode === 'run' || loopMode === 'fuss') loopMode = ''
      jumping = zk === 'jump'
      if (!zk) {
        d.root.visible = false
        state(d).seq++
      } else if (zk === 'run' || zk === 'fuss') {
        state(d).seq++
        d.root.visible = true
        d.root.position.y = F2
        d.set({ ...STAND, armL: [60, -40, 60, -20], armR: [70, 40, 40, 20] })
        loopMode = zk
        loopT = 0
        const path = zk === 'run' ? RUN_LOOP : FUSS_LOOP
        const w = walker(d)
        w.start(path, zk === 'run' ? 1.6 : 1.9, 0, { hop: 0.06, roll: 0.1 })
      } else {
        const s = IZN_AT[zk] ?? IZN_AT.calm
        if (s === IZN_AT.calm && zk !== 'calm' && !IZN_AT[zk]) {
          d.root.visible = false
        } else goSpot(d, s, instant, 1.1)
      }
    }
    // пальто на полу, когда он в рубашке
    P.R.coat.visible = !!zk && zk !== 'door' && zk !== 'jump'
    coin.visible = zk === 'coin'
    // ── газеты и кот ──
    const nk = f.news ?? ''
    if (nk !== newsMode) {
      newsMode = nk
      newsT = instant ? 9 : 0
    }
    const ck2 = f.cat ?? ''
    catMode = ck2
    catPlace(ck2)
    P.R.thrown.visible = f.paper === 'floor'
    // ── девушки ──
    const gOn = f.girls === '1'
    for (const d of girls) d.root.visible = gOn
    // ── дверь № 41 ──
    doorTo = f.door41 === 'open' || ['enter', 'mid', 'chair', 'drag', 'hold', 'release', 'go', 'cat', 'attention', 'coin', 'thanks', 'leave'].includes(ik) || !!zk ? 1 : 0
    if (instant) doorOpen = doorTo
    // ── автобус ──
    const bk = f.bus ?? ''
    if (bk !== busMode) {
      busMode = bk
      busT = instant ? 99 : 0
    }
    passer.root.visible = f.people !== '0'
    heap.visible = f.sparrows === '1'
  }

  // кот: где и в какой позе
  const cat = P.cat
  const catPlace = (m: string) => {
    const g = cat.g
    g.visible = m !== ''
    cat.paw.rotation.set(0, 0, 0)
    if (m === 'ipp') {
      if (g.parent !== ipp.torso) ipp.torso.add(g)
      const s = ipp.h / 1.75
      g.position.set(0, 0.1 * s, 0.2 * s)
      g.rotation.set(0, 0, 0)
      g.scale.setScalar(1)
    } else {
      if (g.parent !== k.root) k.root.add(g)
      if (m === 'floor') {
        g.position.set(16.75, F2 + 0.03, -3.35)
        g.rotation.set(0, -40 * D2R, 0)
      } else {
        g.position.set(16.35, F2 + TAHTA.h + 0.02, TAHTA_Z - 0.12)
        g.rotation.set(0, 170 * D2R, 0)
      }
    }
  }
  catPlace('')

  // ── живые виды говорящих ──
  /** Камера — со стороны лица куклы, но только оттуда, где нет стен: в доме — со двора, на улице — с мостовой. */
  const yawFor = (turn: number, lo: number, hi: number) => {
    const a = ((turn % 360) + 360) % 360
    const mid = (lo + hi) / 2
    let b = a
    while (b - mid > 180) b -= 360
    while (mid - b > 180) b += 360
    return Math.min(hi, Math.max(lo, b))
  }
  const frameOf = (d: Doll, id: string) => {
    const p = d.root.position
    const v = P.views[id]
    const inside = p.z < -0.6
    if (!d.root.visible) return
    // пока идёт или бегает — ракурс не крутится вслед за поворотами
    const moving = walker(d).active || (d === ipp && loopMode === 'pace') || (d === shirtD && (loopMode === 'run' || loopMode === 'fuss'))
    let lo = inside ? 128 : -55
    let hi = inside ? 232 : 55
    if (inside) {
      // камера со двора не должна упираться в боковые стены: луч до среза (z = IZ0) остаётся между ними
      const up = p.y > F2 - 0.5
      const x0 = (up ? (p.x > COR.x1 ? R41.x0 : IX0) : IX0) + 0.15
      const x1 = (up ? (p.x > COR.x1 ? R41.x1 : COR.x1) : COR.x0) - 0.15
      const dz = Math.max(0.3, p.z - IZ0)
      lo = Math.max(lo, 180 + (Math.atan((p.x - x1) / dz) * 180) / Math.PI + 4)
      hi = Math.min(hi, 180 + (Math.atan((p.x - x0) / dz) * 180) / Math.PI - 4)
      if (lo > hi) lo = hi = (lo + hi) / 2
    }
    const ty = moving ? Math.min(hi, Math.max(lo, inside ? 180 : 10)) : Math.round(yawFor(d.v.turn ?? 0, lo, hi))
    v.at = [p.x, p.y + (inside ? 1.15 : 1.1), p.z]
    v.w = inside ? (moving ? 3.4 : 2.4) : 3.2
    v.h = inside ? (moving ? 3.0 : 2.2) : 2.6
    v.yaw = ty
    v.pitch = inside ? 6 : 5
  }

  // ── покадрово ──
  let doorOpen = 0
  let doorTo = 0
  k.anim((t, dt) => {
    for (const w of W.values()) w.update(dt)
    // ходьба «вокруг да около» — туда-сюда по тротуару
    if (loopMode === 'pace') {
      loopT += dt
      const ph = (loopT * 0.12) % 1
      const a = ph < 0.5 ? ph * 2 : 2 - ph * 2
      const x = 2.6 + a * 9.4
      ipp.root.position.x = x
      ipp.root.position.z = 1.55 + Math.sin(loopT * 0.7) * 0.15
      ipp.v.turn = ph < 0.5 ? 92 : -88
      ipp.root.rotation.z = Math.sin(loopT * 6.5) * 0.06
      ipp.root.position.y = YG + Math.abs(Math.sin(loopT * 6.5)) * 0.03
      ipp.v.headY = Math.sin(loopT * 0.9) * 30
    }
    // Изнуренков бегает: путь по кругу заново
    for (const d of [shirtD]) {
      const w = walker(d)
      if ((loopMode === 'run' || loopMode === 'fuss') && !w.active && d.root.visible) w.start(loopMode === 'run' ? RUN_LOOP : FUSS_LOOP, loopMode === 'run' ? 1.6 : 1.9, 0.4, { hop: 0.06, roll: 0.1 })
      if (loopMode === 'run' && d.root.visible) {
        d.v.armL0 = 60 + Math.sin(t * 7) * 40
        d.v.armR0 = 70 + Math.cos(t * 6) * 50
        if (Math.sin(t * 2.2) > -0.2) d.say(0.2)
      }
    }
    // подпрыгивает и машет брюками
    if (jumping) {
      coatD.root.position.y = F2 + Math.max(0, Math.sin(t * 9)) * 0.14
      coatD.v.armR0 = 150 + Math.sin(t * 9) * 30
      coatD.say(0.2)
    } else if (coatD.root.visible) coatD.root.position.y = F2
    // кланяется в окно — часто и мелко
    if (lastIzn === 'window' && shirtD.root.visible) {
      shirtD.v.bow = 12 + Math.max(0, Math.sin(t * 7)) * 22
      shirtD.v.headX = Math.sin(t * 7) * 10
    }
    // кот: умывается лапкой — «захватывая лапкой ухо, щечку и ус»
    if (catMode === 'wash') {
      const ph = (t * 1.6) % 1
      cat.paw.rotation.x = -1.9 + Math.sin(ph * Math.PI * 2) * 0.35
      cat.paw.position.y = 0.2
      cat.head.rotation.set(0.25 + Math.sin(ph * Math.PI * 2) * 0.12, 0.2, Math.sin(ph * Math.PI * 2) * 0.2)
    } else {
      cat.paw.rotation.x = 0
      cat.paw.position.y = 0.12
      cat.head.rotation.set(0, Math.sin(t * 0.4) * 0.3, 0)
    }
    cat.tail.rotation.y = Math.sin(t * 1.3) * 0.35
    // газеты: шевелятся, сползают
    if (newsMode === 'stir' || newsMode === 'fall') newsT += dt
    P.R.newsHeap.forEach((m, i) => {
      const a = P.R.newsFrom[i]
      const b = P.R.newsTo[i]
      if (newsMode === 'fall') {
        const q = clamp01((newsT - i * 0.07) / 0.9)
        const e = q * q * (3 - 2 * q)
        m.position.lerpVectors(a.p, b.p, e)
        m.position.y += Math.sin(q * Math.PI) * 0.12
        m.rotation.set(a.r.x + (b.r.x - a.r.x) * e, a.r.y + (b.r.y - a.r.y) * e, a.r.z + (b.r.z - a.r.z) * e)
      } else {
        m.position.copy(a.p)
        m.rotation.copy(a.r)
        if (newsMode === 'stir') {
          m.position.y += Math.max(0, Math.sin(t * 9 + i * 1.7)) * 0.025
          m.rotation.z += Math.sin(t * 7 + i) * 0.05
        }
      }
    })
    // кот виден, когда газеты разлетелись (или по флагу)
    if (catMode === '' && newsMode === 'fall' && newsT > 0.6) cat.g.visible = true
    // печати качаются; трясутся, когда хозяин бегает
    sealShake += ((loopMode === 'run' || loopMode === 'fuss' || jumping ? 1 : 0.12) - sealShake) * Math.min(1, dt * 3)
    P.R.seals.forEach((s, i) => {
      s.rotation.z = Math.sin(t * (2.2 + i * 0.3) + i) * 0.08 * sealShake
      s.rotation.x = Math.cos(t * (1.9 + i * 0.4) + i * 2) * 0.06 * sealShake
    })
    // дверь № 41
    doorOpen += (doorTo - doorOpen) * Math.min(1, dt * 3)
    P.H.door41.rotation.y = -doorOpen * 84 * D2R
    // девушки хихикают
    girls.forEach((d, i) => {
      d.v.headZ = Math.sin(t * 2.3 + i * 2) * 8
      d.v.bow = (i ? 18 : 22) + Math.max(0, Math.sin(t * 3.1 + i)) * 6
    })
    // автобус: подходит к остановке, стоит, уходит
    if (heap.visible)
      sparrows.forEach((b, i) => {
        const ph = (t * 1.7 + i * 0.37) % 1
        b.position.y = Math.max(0, Math.sin(ph * Math.PI * 2)) * 0.08
        b.rotation.y += Math.sin(t * 3 + i) * 0.02
      })
    const B = P.S.bus
    busT += dt
    let bx = BUS_STOP_X
    let moving = 0
    if (busMode === 'come') {
      const q = clamp01(busT / 7)
      const e = 1 - Math.pow(1 - q, 2.4)
      bx = BUS_FROM_X + (BUS_STOP_X - BUS_FROM_X) * e
      moving = q < 1 ? 1 : 0
    } else if (busMode === 'go') {
      const d = Math.min(80, busT * busT * 0.9)
      bx = BUS_STOP_X - d
      moving = d < 80 ? 1 : 0
    }
    B.root.visible = busMode !== '' && !(busMode === 'go' && busT > 9)
    B.root.position.x = bx
    rollBus(B, -bx)
    shakeBus(B, t, moving, 0)
    // кадры говорящих
    frameOf(ipp, 'ipp')
    frameOf(coatD.root.visible ? coatD : shirtD, 'iznur')
  })
  k.flagHooks.push(update)
  P.views.ipp = { at: [IPP_AT.stop.x, YG + 1.1, IPP_AT.stop.z], w: 3, h: 2.6, yaw: 12, pitch: 5 }
  P.views.iznur = { at: [14.6, F2 + 1.2, D41Z], w: 2.4, h: 2.1, yaw: 200, pitch: 6 }
  void shof
  void kond
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  // «среди бела дня»: солнце над переулком, бьёт в окно комнаты № 41 и по фасаду наискось
  day: {
    sky: ['#9fb6c8', '#d8dcd6', '#f0e8d2'],
    sun: { dir: [0.62, 0.62, 0.48], color: '#fff0d6', power: 3.6 },
    hemi: { sky: '#eceae0', ground: '#6a5a44', power: 1.25 },
    fog: { color: '#e4dcc8', density: 0.004 },
    exposure: 1.12,
    sat: 0.44,
    clouds: { color: '#ffffff', opacity: 0.4 },
    ink: '#20160e',
    paper: '#f2e4c6',
    vignette: 0.44,
  },
}

// ───────────── виды ─────────────

const views: Record<string, View3D> = {
  wide: { at: [8.0, 5.2, 0], w: 24, h: 14, yaw: 12, pitch: 7 },
  gate: { at: [GATE.x, 8.5, GATE.z], w: 24, h: 22, yaw: 112, pitch: 6 },
  stop: { at: [5.6, 1.7, 3.6], w: 11, h: 6.4, yaw: 14, pitch: 6 },
  pace: { at: [7.0, 1.6, 1.6], w: 11, h: 6.2, yaw: 18, pitch: 6 },
  facade: { at: [9.2, 5.4, 0], w: 20, h: 12.5, yaw: 4, pitch: 5 },
  sign: { at: [BX1 / 2 + 1.2, F2 - 0.9, 0], w: 9, h: 3.2, yaw: 8, pitch: 4 },
  porch: { at: [ENTX + 0.3, 1.8, 0.6], w: 4.6, h: 3.8, yaw: 14, pitch: 4 },
  notice: { at: [ENTX + 0.3, F1 + 1.55, -0.2], w: 0.95, h: 0.95, yaw: 6, pitch: 2 },
  beer: { at: [-6.6, 2.6, 0.6], w: 6.4, h: 4.4, yaw: 14, pitch: 6 },
  corner: { at: [CORNER[0], 1.2, CORNER[1]], w: 8.4, h: 5.4, yaw: -24, pitch: 10 },
  stairs: { at: [3.7, 2.4, -5.0], w: 7.8, h: 5.6, yaw: 196, pitch: 6 },
  corridor: { at: [10.3, F2 + 1.3, -5.6], w: 9.4, h: 4.6, yaw: 188, pitch: 5 },
  door41: { at: [COR.x1 - 0.3, F2 + 1.2, D41Z], w: 2.8, h: 2.8, yaw: -128, pitch: 3 },
  card: { at: [COR.x1 - 0.05, F2 + 1.57, D41Z + 0.03], w: 0.32, h: 0.28, yaw: -90, pitch: 0 },
  room: { at: [16.15, F2 + 1.42, -4.3], w: 4.6, h: 3.9, yaw: 186, pitch: 7 },
  door: { at: [14.6, F2 + 1.15, D41Z], w: 2.6, h: 2.6, yaw: 140, pitch: 5 },
  legs: { at: [14.7, F2 + 0.55, D41Z], w: 1.5, h: 1.4, yaw: 140, pitch: 4 },
  sill: { at: [R41.x1 - 0.05, W41.y0 + 0.15, W41Z - 0.15], w: 0.9, h: 0.75, yaw: 210, pitch: 28 },
  tahta: { at: [(TAHTA.x0 + TAHTA.x1) / 2, F2 + 0.65, TAHTA_Z], w: 2.7, h: 2.0, yaw: 162, pitch: 18 },
  shelf: { at: [R41.x0 + 0.15, SHELF.y + 0.1, (SHELF.z0 + SHELF.z1) / 2], w: 1.3, h: 1.0, yaw: 120, pitch: 6 },
  cats: { at: [16.15, F2 + 1.9, R41.z1], w: 2.4, h: 1.4, yaw: 184, pitch: 3 },
  chair: { at: [CHAIR_AT.x, F2 + 0.6, CHAIR_AT.z], w: 1.9, h: 1.7, yaw: 196, pitch: 16 },
  seals: { at: [CHAIR_AT.x + 0.05, F2 + 0.75, CHAIR_AT.z + 0.1], w: 0.75, h: 0.65, yaw: 200, pitch: 10 },
  cat: { at: [16.35, F2 + TAHTA.h + 0.2, TAHTA_Z - 0.1], w: 1.0, h: 0.85, yaw: 148, pitch: 12 },
  journal: { at: [TABLE.x - 0.08, F2 + 0.76, TABLE.z + 0.02], w: 0.5, h: 0.42, yaw: 200, pitch: 62 },
  piano: { at: [R41.x0 + 0.05, F2 + 1.0, -4.25], w: 2.4, h: 2.0, yaw: 118, pitch: 4 },
  window: { at: [17.3, F2 + 1.3, W41Z], w: 2.6, h: 2.4, yaw: 210, pitch: 5 },
  girls: { at: [21.6, OPP_WIN.y0 + 0.6, OPP_WIN.z], w: 3.2, h: 2.6, yaw: -90, pitch: 2 },
  lane: { at: [21.4, F2 + 1.4, -3.5], w: 7.2, h: 5.8, yaw: 0, pitch: 28 },
  coin: { at: [15.4, F2 + 1.0, -5.1], w: 2.2, h: 1.9, yaw: 186, pitch: 10 },
  // говорящие — живые (следуют за куклой)
  ipp: { at: [IPP_AT.stop.x, YG + 1.1, IPP_AT.stop.z], w: 3, h: 2.6, yaw: 12, pitch: 5 },
  iznur: { at: [14.6, F2 + 1.2, D41Z], w: 2.4, h: 2.1, yaw: 200, pitch: 6 },
}

export const iznur3d: Scene3D = {
  id: 'iznur',
  title: 'Садовая-Спасская, комната № 41',
  fov: 30,
  shadow: { center: [10, 4.0, -2.0], size: 15 },
  cast: [IPPOLIT_LAWN_HAT, IZNUR_COAT, IZNUR_SHIRT, DEVUSHKA_A, DEVUSHKA_B, PROHOZHIY_S, BUS_SHOFER, BUS_KONDUKTOR],
  defaultTime: 'day',
  times,
  liveViews: true,
  build(k) {
    const M = mats(k)
    const H = house(k, M)
    const R = room41(k, M)
    const S = street(k, M)
    const cat = makeCat(k)
    people(k, { views: iznur3d.views, H, R, S, cat })
    // заливающий свет со двора (вскрытый дом) и с улицы
    const fill = (x: number, y: number, z: number, power: number, dist: number, color = '#fff1dc') => {
      const l = new THREE.PointLight(new THREE.Color(color), power, dist, 1.2)
      l.position.set(x, y, z)
      k.root.add(l)
    }
    fill(4, 3.0, -10, 14, 14)
    fill(13, 5.6, -10.5, 16, 14)
    void H.roomLight
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(iznur3d.hotspots)) k.ball(0.03, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
  },
  views,
  hotspots: {
    facade: [5.6, 6.2, 0.05],
    sign: [BX1 / 2 + 1.2, F2 - 0.86, 0.03],
    notice: [ENTX + 0.3, F1 + 1.6, -0.25],
    beer: [-7.0, 3.05, 0.08],
    card: [COR.x1 - 0.05, F2 + 1.58, D41Z + 0.03],
    sill: [R41.x1 + 0.04, W41.y0 + 0.02, W41Z - 0.18],
    tahta: [16.4, F2 + TAHTA.h + 0.06, TAHTA_Z - 0.2],
    shelf: [R41.x0 + 0.1, SHELF.y + 0.12, (SHELF.z0 + SHELF.z1) / 2],
    cats: [15.75, F2 + 1.78, R41.z1 - 0.02],
    chair: [CHAIR_AT.x, F2 + 0.5, CHAIR_AT.z],
    seals: [CHAIR_AT.x + 0.1, F2 + 0.75, CHAIR_AT.z + 0.08],
    journal: [TABLE.x - 0.08, F2 + 0.76, TABLE.z + 0.02],
    piano: [R41.x0 + 0.04, F2 + 1.0, -4.25],
  },
}
