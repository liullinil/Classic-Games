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
// Глава XXVI («Два визита»). Изнуренков — в костюме и галстуке (кукла IZNUR), ключи свои:
//   iznur  = dash (несётся по тротуару, «как испуганная курица») | rush (бегает по комнате вокруг стула — печати трясутся) |
//            shop (мечется по кондитерской) | buy (у прилавка с коробкой шоколада) | kassa (пританцовывает у кассы,
//            хватаясь за галстук) | pay (бросает трёхрублёвку на стеклянную дощечку) | flee (убегает из магазина) |
//            declaim («Царица голосом и взором…») | kiss (целует королеве руки) | choc (протягивает шоколад) | catgirl
//            (суёт ей кота) | bow (кланяется в окошко, прижав руки к груди) | wit (острит) | alarm (вглядывается в
//            посетителя) | ask («Какого курьера?») | shield (закрывает стул своим телом) | aside (оттёрт от стула) |
//            protest | kissbye (целует руку и бежит за Остапом) | chase (бежит коридором к лестнице) | stairs (вниз
//            по лестнице следом за Остапом) | bee («вился вокруг Остапа, как пчела») | corner (на углу у воробьёв) |
//            laugh («заливаясь смехом») | home (подскакивая, бежит домой) | back (дома, у двери);
//   ostap  = door (в дверях № 41, «вертел в руках клочок бумаги») | enter | demand | grab (схватил стул и трясёт им
//            в воздухе) | out (со стулом в коридор) | stairs (спускается по лестнице и ждёт внизу, в вестибюле) |
//            street (с крыльца тротуаром к углу) | corner (от угла за переулок, к извозчику — там скрывается) |
//            cab (в пролётке, стул рядом);
//   marg   = chair (смешливая девушка на ореховом стуле) | hand (протягивает руку для поцелуя) | up (поднялась с места) |
//            mid (стоит посреди комнаты);
//   chair  = ostap (в руках у Остапа) | cab (в пролётке) | gone (унесён);  cat = sit (на тахте) | iznur (в руках у
//            Изнуренкова) | corner (полетел в угол);  choc = 1 — коробка шоколада на столике (открыта);
//   shop   = 1 — кондитерская в первом этаже: задняя стена снята, приказчики, кассирша в стеклянной будке;
//   trehrub = 1 — «измятая трехрублевка» на стеклянной дощечке;  cab = 1 (пролётка за переулком) | go (уезжает).
//   Эффект: pencil — «из двигающихся рук карандаш вылетал, как стрела».
//   Виды: shop, prikaz, prilavok, shokolad, kassa, trehrub (магазин); stol, pechati, marg, choc, brosh, klochok
//   (комната); vorobi, cab (улица); говорящий ostap — следует за куклой; marg, brosh, klochok, choc, cab — тоже живые.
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
import { DEVUSHKA_MARG, IZNUR, IZVOZCHIK26, KASSIRSHA_K, OSTAP_DANDY, PRIKAZCHIK_A, PRIKAZCHIK_B } from './cast/ch26'
import { BUS, bus as makeBus, rollBus, shakeBus } from './parts/bus'
import { CAB_HORSE, cab as makeCab, rollCab } from './parts/cab'
import { arch, rep, slab, tm, wallX, wallZ } from './parts/cutaway'
import { chairMats, gambsChair } from './parts/gambs'
import { newsTex } from './parts/luggage'
import { stamp, type Place } from './parts/office'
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
/** Навозная куча с воробьями — на мостовой у бордюра, на углу. */
const HEAP: P2 = [CORNER[0] + 1.2, CORNER[1] + 2.1]

/**
 * Гл. XXVI: кондитерская в первом этаже бывшей гостиницы («В магазинах Авессалом Владимирович производил такой
 * сумбур…») — от стены вестибюля до перегородки; задняя стена этого участка снимается флагом shop.
 */
const SHOP = { x0: COR.x0 + 0.14, x1: 14.4, z0: IZ0, z1: IZ1 }
const SHOPX = (SHOP.x0 + SHOP.x1) / 2
/** Окна задней стены в магазине и дальше (в первом этаже). */
const BACK_SHOP_WINS = [9.0, 12.4]
const BACK_REST_WINS = [15.8]
/** Прилавок вдоль фасада (за ним — приказчики), касса — стеклянная будка у вестибюля, дощечка — у окошка кассы. */
const COUNTER = { x0: 8.4, x1: 13.7, z: -1.85, d: 0.62, h: 0.92 }
const BOOTH = { x0: 7.0, x1: 8.2, z0: -4.75, z1: -3.45 }
const BOOTHZ = (BOOTH.z0 + BOOTH.z1) / 2
const PLATE = { x: BOOTH.x1 + 0.1, y: F1 + 1.02, z: BOOTHZ }
/** Дверь в перегородке (Изнуренков «исчезал» за ней). */
const SHOP_DOOR = { z0: -3.65, z1: -2.75 }
/** Пролётка извозчика — на Садовой за переулком (лошадь — головой к +X). */
const CAB = { x: 28.6, z: 4.55 }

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

// ───────────── гл. XXVI: кондитерская, клочок бумаги, трёхрублёвка ─────────────

/** Вывеска над прилавком: золото по тёмному лаку. */
function shopSignTex(): THREE.CanvasTexture {
  return canvasTex('izn-shop-sign', 1024, 160, (ctx, w, h, rnd) => {
    const g = ctx.createLinearGradient(0, 0, 0, h)
    g.addColorStop(0, '#3a2418')
    g.addColorStop(1, '#24160e')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = '#c9a24a'
    ctx.lineWidth = 5
    ctx.strokeRect(10, 10, w - 20, h - 20)
    ctx.lineWidth = 1.5
    ctx.strokeRect(20, 20, w - 40, h - 40)
    fitText(ctx, 'КОНФЕКТЫ · ШОКОЛАД · КАКАО', w / 2, h / 2 + 4, 76, w * 0.86, { font: SERIF, color: '#e0bc62', weight: 700, ls: 0.06 })
    stains(ctx, w, h, rnd, 5, 0.12, 0.3)
  })
}

/** Крышки коробок шоколада: рамка-орнамент, бант наискось, «ШОКОЛАД». */
function chocTex(i: number): THREE.CanvasTexture {
  const bg = ['#6a1a1e', '#26344a', '#e2d6b8'][i]
  const ink = ['#e8c868', '#e0c47a', '#6a1a1e'][i]
  return canvasTex(`izn-choc-${i}`, 256, 176, (ctx, w, h, rnd) => {
    ctx.fillStyle = bg
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = ink
    ctx.lineWidth = 6
    ctx.strokeRect(10, 10, w - 20, h - 20)
    ctx.lineWidth = 2
    for (let k = 0; k < 14; k++) {
      ctx.beginPath()
      ctx.arc(22 + (k * (w - 44)) / 13, 22, 4, 0, Math.PI * 2)
      ctx.arc(22 + (k * (w - 44)) / 13, h - 22, 4, 0, Math.PI * 2)
      ctx.stroke()
    }
    // бант наискось — красный уцелеет в сепии
    ctx.fillStyle = i === 2 ? '#a01c22' : '#c8321f'
    ctx.save()
    ctx.translate(w * 0.24, h * 0.5)
    ctx.rotate(-0.6)
    ctx.fillRect(-120, -9, 240, 18)
    ctx.restore()
    fitText(ctx, 'ШОКОЛАД', w * 0.6, h * 0.5, 38, w * 0.62, { font: SERIF, color: ink, weight: 700, ls: 0.08 })
    speckle(ctx, w, h, rnd, 400, 0.06)
  })
}

/** «КАССА» над окошком будки. */
function kassaTex(): THREE.CanvasTexture {
  return canvasTex('izn-kassa', 256, 80, (ctx, w, h) => {
    ctx.fillStyle = '#1e2430'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = '#c9a24a'
    ctx.lineWidth = 3
    ctx.strokeRect(5, 5, w - 10, h - 10)
    fitText(ctx, 'КАССА', w / 2, h / 2 + 2, 46, w * 0.7, { color: '#eadcb0', weight: 700, ls: 0.2 })
  })
}

/** Прейскурант на стене магазина. */
function priceTex(): THREE.CanvasTexture {
  return canvasTex('izn-price', 256, 340, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#eee6d2'
    ctx.fillRect(0, 0, w, h)
    fitText(ctx, 'ПРЕЙСКУРАНТ', w / 2, 34, 30, w * 0.86, { font: SERIF, color: '#1c1915', weight: 700, ls: 0.06 })
    ctx.fillRect(30, 50, w - 60, 2)
    ctx.font = `500 17px ${SERIF}`
    ctx.fillStyle = '#2a2420'
    const rows: [string, string][] = [
      ['Шоколад «Золотой ярлык»', '1 р. 20'],
      ['Шоколад в коробке', '3 р. —'],
      ['Конфекты «Мишка»', '2 р. 40'],
      ['Карамель в ассорт.', '— 90'],
      ['Монпансье', '— 80'],
      ['Какао, ½ ф.', '1 р. 10'],
      ['Пастила', '1 р. 30'],
    ]
    rows.forEach(([a, b], i) => {
      const y = 86 + i * 34
      ctx.textAlign = 'left'
      ctx.fillText(a, 18, y)
      ctx.textAlign = 'right'
      ctx.fillText(b, w - 16, y)
      ctx.fillStyle = 'rgba(40,30,20,0.35)'
      ctx.fillRect(18, y + 8, w - 34, 1)
      ctx.fillStyle = '#2a2420'
    })
    stains(ctx, w, h, rnd, 6, 0.14, 0.3)
  })
}

/** «Измятая трехрублевка»: зеленоватый билет, «3» и «ТРИ РУБЛЯ», складки. */
function rubTex(): THREE.CanvasTexture {
  return canvasTex('izn-rub3', 256, 128, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#b8c4a2'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = '#4a6040'
    ctx.lineWidth = 4
    ctx.strokeRect(8, 8, w - 16, h - 16)
    for (let i = 0; i < 40; i++) {
      ctx.strokeStyle = `rgba(60,90,60,${0.15 + rnd() * 0.2})`
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.arc(w * 0.22, h / 2, 10 + i * 0.9, 0, Math.PI * 2)
      ctx.stroke()
    }
    fitText(ctx, '3', w * 0.22, h / 2 + 4, 66, 60, { font: SERIF, color: '#2e4a2e', weight: 700 })
    fitText(ctx, 'ТРИ РУБЛЯ', w * 0.64, h * 0.38, 26, w * 0.6, { font: SERIF, color: '#2e3a2a', weight: 700, ls: 0.06 })
    fitText(ctx, 'ГОСУДАРСТВЕННЫЙ КАЗНАЧЕЙСКИЙ БИЛЕТ', w * 0.64, h * 0.62, 12, w * 0.6, { color: '#3a4a36', weight: 600 })
    // складки и потёртость
    for (let i = 0; i < 9; i++) {
      ctx.strokeStyle = `rgba(30,30,20,${0.12 + rnd() * 0.2})`
      ctx.lineWidth = 1 + rnd() * 1.5
      ctx.beginPath()
      const x = rnd() * w
      ctx.moveTo(x, 0)
      ctx.lineTo(x + (rnd() - 0.5) * 60, h)
      ctx.stroke()
    }
    stains(ctx, w, h, rnd, 6, 0.2, 0.3)
  })
}

/** «Клочок бумаги» в руках у Остапа: оборванный листок, чернильные строчки, будто казённая бумага. */
function scrapTex(): THREE.CanvasTexture {
  return canvasTex('izn-scrap', 192, 160, (ctx, w, h, rnd) => {
    ctx.clearRect(0, 0, w, h)
    ctx.fillStyle = '#ece4cc'
    ctx.beginPath()
    ctx.moveTo(6, 8)
    for (let x = 6; x <= w - 6; x += 12) ctx.lineTo(x, 6 + rnd() * 9)
    ctx.lineTo(w - 6, h - 8)
    for (let x = w - 6; x >= 6; x -= 10) ctx.lineTo(x, h - 6 - rnd() * 8)
    ctx.closePath()
    ctx.fill()
    ctx.strokeStyle = '#2a2a48'
    ctx.lineWidth = 2
    for (let i = 0; i < 6; i++) {
      ctx.beginPath()
      let x = 18
      const y = 30 + i * 20
      ctx.moveTo(x, y)
      while (x < w - 24 - (i === 5 ? 60 : 0)) {
        x += 6 + rnd() * 8
        ctx.lineTo(x, y + (rnd() - 0.5) * 5)
      }
      ctx.stroke()
    }
    ctx.fillStyle = 'rgba(120,40,60,0.55)'
    ctx.beginPath()
    ctx.arc(w - 40, h - 36, 16, 0, Math.PI * 2)
    ctx.fill()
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
  // ── задняя стена: первый этаж правее вестибюля и третий этаж; второй этаж и вестибюль — вскрыты.
  //    Участок первого этажа у кондитерской (гл. XXVI) — отдельной сеткой: флаг shop его снимает. Обе части
  //    в одной развёртке (от COR.x0) — штукатурка без шва ──
  const backHoles = (xs: number[]) => xs.map((x) => rect(x - 0.5 - COR.x0, F1 + 0.9, 1.0, 1.6))
  k.extrude(rect(SHOP.x1 - COR.x0, 0, IX1 - SHOP.x1, F2 - SLAB), T, M.side, COR.x0, 0, IZ0, { holes: backHoles(BACK_REST_WINS), parent: g })
  const backShop = k.group()
  k.extrude(rect(0, 0, SHOP.x1 - COR.x0, F2 - SLAB), T, M.side, COR.x0, 0, IZ0, { holes: backHoles(BACK_SHOP_WINS), parent: backShop })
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
  for (const x of BACK_REST_WINS) places.push({ x, y: F1 + 0.9, z: BZ0, turn: 180 })
  for (const x of [2.2, 5.6, 9.0, 12.4, 15.8]) places.push({ x, y: F3 + 0.85, z: BZ0, turn: 180 })
  stamp(k, 'izn-win', winTpl(M), places, k.root)
  // окна снимаемого участка задней стены (гл. XXVI) — своими копиями, вместе со стеной
  const shopWins = BACK_SHOP_WINS.map((x) => ({ x, y: F1 + 0.9, z: BZ0, turn: 180 }))
  stamp(k, 'izn-win', winTpl(M), shopWins, backShop)
  // стёкла и тёмные комнаты за ними; за окнами кондитерской темнота убирается, когда магазин открыт
  for (const p of [...places, ...shopWins]) {
    const back = shopWins.includes(p)
    const gl = k.group(p.x, p.y, p.z, { ry: p.turn, parent: back ? backShop : k.root })
    k.plane(WINW - 0.06, (p.turn === 180 ? 1.6 : WINH) - 0.06, M.glass, 0, (p.turn === 180 ? 1.6 : WINH) / 2, -0.24, { parent: gl })
    const dark = k.plane(WINW + 0.1, WINH + 0.1, M.dark, 0, WINH / 2, -0.52, { parent: gl })
    if (p.turn === 0 && p.y < F2 && p.x > COR.x0 - 0.6 && p.x < SHOP.x1) k.when((f) => f.shop !== '1', dark)
  }
  // (копии окон — InstancedMesh: группу со стеной не сливаем)
  k.when((f) => f.shop !== '1', backShop)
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

// ───────────── гл. XXVI: кондитерская в первом этаже ─────────────

interface Shop {
  /** Трёхрублёвка на стеклянной дощечке. */
  note: THREE.Group
}

/** Коробка шоколада: короб и крышка с рисунком (лежит — крышкой вверх; стоит — крышкой к +Z). */
function chocBox(k: Kit, g: THREE.Object3D, i: number, stand: boolean, open = false): void {
  const body = k.mat(['#4a1416', '#1e2a3a', '#cfc2a0'][i], { rough: 0.55 })
  const lid = k.mat('#ffffff', { map: chocTex(i), rough: 0.45 })
  if (stand) {
    k.box(0.24, 0.16, 0.045, body, 0, 0, 0, { parent: g })
    k.plane(0.236, 0.156, lid, 0, 0.08, 0.0232, { parent: g })
    return
  }
  k.box(0.24, 0.045, 0.16, body, 0, 0, 0, { parent: g })
  if (!open) {
    k.plane(0.236, 0.156, lid, 0, 0.0462, 0, { parent: g, rx: -90 })
    return
  }
  // открытая: внутри — ряды конфет в гофрированных бумажках, крышка откинута назад
  const paper = k.mat('#e8dcc4', { rough: 0.8 })
  const candy = k.mat('#3a2014', { rough: 0.4 })
  k.box(0.22, 0.004, 0.14, paper, 0, 0.042, 0, { parent: g, cast: false })
  for (let a = 0; a < 5; a++)
    for (let b = 0; b < 3; b++) k.ball(0.016, candy, -0.088 + a * 0.044, 0.056, -0.044 + b * 0.044, { parent: g, cast: false, seg: 7, scale: [1, 0.7, 1] })
  const hinge = k.group(0, 0.045, -0.08, { parent: g, rx: -105 })
  k.box(0.24, 0.006, 0.16, body, 0, 0, 0.08, { parent: hinge })
  k.plane(0.236, 0.156, lid, 0, 0.0065, 0.08, { parent: hinge, rx: -90 })
}

/**
 * «В магазинах Авессалом Владимирович производил такой сумбур, так быстро появлялся и исчезал на глазах пораженных
 * приказчиков, так экспансивно покупал коробку шоколада, что кассирша ожидала получить с него по крайней мере рублей
 * тридцать. Но Изнуренков, пританцовывая у кассы и хватаясь за галстук, как будто его душили, бросал на стеклянную
 * дощечку измятую трехрублевку и, благодарно блея, убегал». Кондитерская — в первом этаже той же бывшей гостиницы:
 * вдоль фасада прилавок со стеклянной витриной, за ним полки с коробками и банками; в окнах — коробки на показ;
 * у стены вестибюля — касса: стеклянная будка с окошком и «стеклянной дощечкой» для денег; над прилавком вывеска.
 * Видна со двора, когда флаг shop снимает заднюю стену.
 */
function shop(k: Kit, M: Mats): Shop {
  const sg = k.group()
  k.when((f) => f.shop === '1', sg)
  const wallM = tm(k, rep(plaster('#d8cbae', { worn: 0.45, key: 'izn-shopwall' }), 1 / 2.5), { rough: 0.9 })
  const dado = k.mat('#5a4232', { rough: 0.5 })
  const woodD = k.mat('#4a3020', { rough: 0.5 })
  const woodL = k.mat('#8a6440', { rough: 0.45 })
  const glass = new THREE.MeshStandardMaterial({ color: '#dfe8e6', roughness: 0.05, metalness: 0.2, transparent: true, opacity: 0.16, depthWrite: false })
  const Y1 = F2 - SLAB
  const st = k.group(0, 0, 0, { parent: sg }) // неподвижное — сольётся
  // пол — плитка, потолок — побелка
  k.extrude(rect(SHOP.x0, -SHOP.z1, SHOP.x1 - SHOP.x0, SHOP.z1 - SHOP.z0), 0.03, M.tile, 0, F1 + 0.012, 0, { rx: -90, parent: st, cast: false })
  slab(k, SHOP.x0, SHOP.x1, SHOP.z0, SHOP.z1, Y1 - 0.012, 0.02, M.ceil, st, true)
  // обшивка: фасадная стена с окнами-витринами, стена вестибюля, перегородка с дверью
  const winHoles = [8.8, 11.2, 13.6].map((x) => rect(x - WINW / 2, F1 + 0.9, WINW, WINH))
  winHoles.push(rect(SHOP.x0 + 0.02, F1 + 0.9, 6.4 + WINW / 2 - SHOP.x0 - 0.02, WINH))
  wallX(k, SHOP.x0 + 0.006, SHOP.x1 - 0.006, IZ1 - 0.006, 0.02, F1, Y1, wallM, winHoles, st, false)
  wallZ(k, SHOP.x0 + 0.006, 0.02, SHOP.z0, SHOP.z1 - 0.03, F1, Y1, wallM, [], st, false)
  const doorHole = [rect(SHOP_DOOR.z0, F1, SHOP_DOOR.z1 - SHOP_DOOR.z0, 2.2)]
  wallZ(k, SHOP.x1, 0.14, SHOP.z0, SHOP.z1, F1, Y1, M.core, doorHole, st)
  wallZ(k, SHOP.x1 - 0.026, 0.02, SHOP.z0, SHOP.z1 - 0.03, F1, Y1, wallM, doorHole, st, false)
  // за дверью в перегородке — тёмная подсобка
  k.box(0.04, 2.3, SHOP_DOOR.z1 - SHOP_DOOR.z0 + 0.4, M.dark, SHOP.x1 + 0.5, F1, (SHOP_DOOR.z0 + SHOP_DOOR.z1) / 2, { parent: st, cast: false })
  k.box(0.06, 0.08, SHOP_DOOR.z1 - SHOP_DOOR.z0 + 0.16, woodD, SHOP.x1 - 0.03, F1 + 2.2, (SHOP_DOOR.z0 + SHOP_DOOR.z1) / 2, { parent: st })
  // панели нижнего пояса и карниз
  const panelH = 0.82
  for (const [x0, x1] of [
    [SHOP.x0 + 0.03, 8.24],
    [9.36, 10.64],
    [11.76, 13.04],
  ])
    k.box(x1 - x0, panelH, 0.014, dado, (x0 + x1) / 2, F1, IZ1 - 0.034, { parent: st, cast: false })
  k.box(0.014, panelH, SHOP.z1 - SHOP.z0 - 0.08, dado, SHOP.x0 + 0.034, F1, (SHOP.z0 + SHOP.z1) / 2, { parent: st, cast: false })
  k.box(0.014, panelH, SHOP_DOOR.z0 - SHOP.z0 - 0.06, dado, SHOP.x1 - 0.034, F1, (SHOP.z0 + SHOP_DOOR.z0) / 2, { parent: st, cast: false })
  k.box(0.014, panelH, SHOP.z1 - SHOP_DOOR.z1 - 0.08, dado, SHOP.x1 - 0.034, F1, (SHOP_DOOR.z1 + SHOP.z1) / 2 - 0.01, { parent: st, cast: false })
  k.box(SHOP.x1 - SHOP.x0 - 0.06, 0.1, 0.06, M.trim, SHOPX, Y1 - 0.12, IZ1 - 0.056, { parent: st, cast: false })

  // ── прилавок вдоль фасада: тёмный короб с филёнками, светлая доска; на левом краю — стеклянная витрина ──
  const cx = (COUNTER.x0 + COUNTER.x1) / 2
  const len = COUNTER.x1 - COUNTER.x0
  const front = COUNTER.z - COUNTER.d / 2
  const topY = F1 + COUNTER.h
  k.box(len, COUNTER.h - 0.05, COUNTER.d, woodD, cx, F1, COUNTER.z, { parent: st })
  k.box(len + 0.08, 0.05, COUNTER.d + 0.1, woodL, cx, topY - 0.05, COUNTER.z + 0.02, { parent: st })
  for (let i = 0; i < 6; i++) k.box(len / 6 - 0.14, COUNTER.h - 0.36, 0.012, woodL, COUNTER.x0 + (i + 0.5) * (len / 6), F1 + 0.16, front - 0.007, { parent: st, cast: false })
  k.box(len, 0.1, 0.03, k.mat('#2a1a10', { rough: 0.6 }), cx, F1, front + 0.01, { parent: st, cast: false })
  // витрина на прилавке (x 11.5…13.6): рама и стёкла, внутри — коробки
  const vit = { x0: 11.5, x1: 13.6, d: 0.42, h: 0.3 }
  const vz = COUNTER.z - 0.06
  for (const x of [vit.x0, vit.x1]) for (const z of [vz - vit.d / 2, vz + vit.d / 2]) k.box(0.025, vit.h, 0.025, M.brass, x, topY, z, { parent: st })
  for (const z of [vz - vit.d / 2, vz + vit.d / 2]) k.box(vit.x1 - vit.x0, 0.022, 0.025, M.brass, (vit.x0 + vit.x1) / 2, topY + vit.h - 0.02, z, { parent: st })
  const vg = k.group(0, 0, 0, { parent: sg })
  k.plane(vit.x1 - vit.x0, vit.h, glass, (vit.x0 + vit.x1) / 2, topY + vit.h / 2, vz - vit.d / 2 - 0.004, { parent: vg, ry: 180 })
  k.plane(vit.x1 - vit.x0, vit.d, glass, (vit.x0 + vit.x1) / 2, topY + vit.h + 0.004, vz, { parent: vg, rx: -90 })
  for (const x of [vit.x0, vit.x1]) k.plane(vit.d, vit.h, glass, x, topY + vit.h / 2, vz, { parent: vg, ry: 90 })
  // весы с гирьками, рулон обёрточной бумаги, бечёвка
  const scale = k.group(9.25, topY, COUNTER.z - 0.05, { parent: st })
  k.box(0.34, 0.06, 0.16, k.mat('#2a2622', { rough: 0.5 }), 0, 0, 0, { parent: scale })
  k.box(0.03, 0.22, 0.03, M.brass, 0, 0.06, 0, { parent: scale })
  k.box(0.3, 0.015, 0.02, M.brass, 0, 0.27, 0, { parent: scale })
  for (const s of [-1, 1]) k.cyl(0.075, 0.06, 0.02, M.brass, s * 0.15, 0.08, 0, { parent: scale, seg: 14 })
  for (let i = 0; i < 3; i++) k.cyl(0.018 - i * 0.004, 0.02 - i * 0.004, 0.04 - i * 0.008, M.brass, 0.15 + (i - 1) * 0.04, 0.1, 0.0, { parent: scale, seg: 8 })
  k.cyl(0.07, 0.07, 0.5, k.mat('#c8b896', { rough: 0.9 }), 10.15, topY + 0.07, COUNTER.z + 0.12, { parent: st, rz: 90, seg: 12 })
  k.box(0.5, 0.004, 0.32, k.mat('#d8cba8', { rough: 0.9 }), 10.4, topY, COUNTER.z - 0.12, { parent: st, cast: false, ry: 8 })

  // ── полки за прилавком (в простенках фасада) и коробки на показ ──
  const shelfAt: [number, number][] = [
    [SHOP.x0 + 0.08, 8.16],
    [9.42, 10.58],
    [11.82, 12.98],
  ]
  const boards = [F1 + 0.95, F1 + 1.42, F1 + 1.89, F1 + 2.36]
  const SZ0 = IZ1 - 0.04
  const SD = 0.32
  const flatBoxes: Record<number, Place[]> = { 0: [], 1: [], 2: [] }
  const standBoxes: Record<number, Place[]> = { 0: [], 1: [], 2: [] }
  const jars: Place[] = []
  shelfAt.forEach(([x0, x1], u) => {
    const w = x1 - x0
    const mx = (x0 + x1) / 2
    k.box(w, boards[3] + 0.4 - F1, 0.02, woodD, mx, F1, SZ0 - 0.01, { parent: st, cast: false })
    for (const x of [x0 + 0.02, x1 - 0.02]) k.box(0.04, boards[3] + 0.42 - F1, SD, woodD, x, F1, SZ0 - SD / 2, { parent: st })
    k.box(w, 0.88, SD, woodD, mx, F1, SZ0 - SD / 2, { parent: st })
    for (const y of boards) k.box(w - 0.06, 0.025, SD - 0.02, woodL, mx, y, SZ0 - SD / 2, { parent: st })
    boards.forEach((y, b) => {
      if ((b + u) % 3 === 2) {
        // банки с монпансье
        for (let j = 0; j < 3; j++) jars.push({ x: x0 + 0.2 + j * ((w - 0.4) / 2), y: y + 0.025, z: SZ0 - SD / 2 - 0.02 })
        return
      }
      const n = w > 1.1 ? 4 : 3
      for (let j = 0; j < n; j++) {
        const c = (j + b + u) % 3
        const x = x0 + 0.17 + j * ((w - 0.34) / (n - 1))
        if (b % 2) standBoxes[c].push({ x, y: y + 0.025, z: SZ0 - SD + 0.08, turn: 180 + (j - 1) * 6 })
        else for (let s = 0; s < 3; s++) flatBoxes[c].push({ x, y: y + 0.025 + s * 0.046, z: SZ0 - SD / 2, turn: (s % 2) * 6 - 3 })
      }
    })
  })
  // коробки в окнах — на показ улице (и в витрине на прилавке)
  for (const x of [8.8, 11.2, 13.6])
    for (let j = 0; j < 3; j++) standBoxes[(j + Math.round(x)) % 3].push({ x: x + (j - 1) * 0.3, y: F1 + 0.9, z: IZ1 + 0.13, turn: (j - 1) * 14 })
  for (let j = 0; j < 6; j++) flatBoxes[j % 3].push({ x: vit.x0 + 0.22 + (j % 3) * 0.6 + Math.floor(j / 3) * 0.12, y: topY + Math.floor(j / 3) * 0.046, z: vz + (j % 2 ? 0.06 : -0.05), turn: j * 7 - 10 })
  for (const c of [0, 1, 2]) {
    stamp(k, `izn-choc-f${c}`, (g, kk) => chocBox(kk, g, c, false), flatBoxes[c], sg)
    stamp(k, `izn-choc-s${c}`, (g, kk) => chocBox(kk, g, c, true), standBoxes[c], sg)
  }
  const jarGlass = new THREE.MeshStandardMaterial({ color: '#e8f0ec', roughness: 0.05, metalness: 0.1, transparent: true, opacity: 0.3, depthWrite: false })
  stamp(
    k,
    'izn-jar',
    (g, kk) => {
      kk.cyl(0.065, 0.065, 0.2, kk.mat('#c8321f', { rough: 0.35 }), 0, 0.005, 0, { parent: g, seg: 12 })
      kk.cyl(0.075, 0.075, 0.26, jarGlass, 0, 0, 0, { parent: g, seg: 14 })
      kk.cyl(0.05, 0.05, 0.04, kk.mat('#8a7a5a', { rough: 0.4, metal: 0.5 }), 0, 0.26, 0, { parent: g, seg: 12 })
    },
    jars,
    sg,
  )

  // ── вывеска над прилавком, прейскурант, лампы ──
  const sign = k.group(cx + 0.1, Y1 - 0.62, COUNTER.z + 0.1, { parent: sg })
  k.box(2.9, 0.42, 0.04, woodD, 0, 0, 0, { parent: sign })
  k.plane(2.82, 0.36, k.mat('#ffffff', { map: shopSignTex(), rough: 0.5 }), 0, 0.21, -0.022, { parent: sign, ry: 180 })
  for (const s of [-1, 1]) rod(k, [s * 1.2, 0.42, 0], [s * 1.2, 0.62, 0], 0.008, M.iron, sign, 5)
  k.plane(0.5, 0.66, k.mat('#ffffff', { map: priceTex(), rough: 0.8 }), SHOP.x0 + 0.044, F1 + 1.75, -2.45, { parent: sg, ry: 90 })
  const shade = k.mat('#3e5a44', { rough: 0.5 })
  for (const x of [9.7, 12.4]) {
    rod(k, [x, Y1 - 0.02, -3.0], [x, Y1 - 0.62, -3.0], 0.006, M.iron, st, 4)
    k.cyl(0.05, 0.24, 0.16, shade, x, Y1 - 0.78, -3.0, { parent: st, seg: 14 })
    k.ball(0.05, k.glow('#fff0c8'), x, Y1 - 0.74, -3.0, { parent: sg, cast: false, seg: 8 })
  }
  const lamp = new THREE.PointLight('#ffe2b0', 9, 10, 1.4)
  lamp.position.set(SHOPX, Y1 - 0.9, -3.2)
  sg.add(lamp)
  const fill = new THREE.PointLight('#fff1dc', 10, 13, 1.2)
  fill.position.set(SHOPX, F1 + 1.8, -9.0)
  sg.add(fill)

  // ── касса: стеклянная будка с окошком к прилавку, «стеклянная дощечка» для денег ──
  const bx = (BOOTH.x0 + BOOTH.x1) / 2
  const bw = BOOTH.x1 - BOOTH.x0
  const bd = BOOTH.z1 - BOOTH.z0
  const B0 = F1 + 0.95
  const B1 = F1 + 2.15
  k.box(bw, 0.95, bd, woodD, bx, F1, BOOTHZ, { parent: st })
  for (const x of [BOOTH.x0 + 0.03, BOOTH.x1 - 0.03]) for (const z of [BOOTH.z0 + 0.03, BOOTH.z1 - 0.03]) k.box(0.05, B1 - B0, 0.05, woodD, x, B0, z, { parent: st })
  k.box(bw + 0.12, 0.07, bd + 0.12, woodD, bx, B1, BOOTHZ, { parent: st })
  k.box(bw + 0.04, 0.05, bd + 0.04, woodL, bx, B1 + 0.07, BOOTHZ, { parent: st })
  k.box(bw - 0.04, 0.04, bd - 0.04, woodL, bx, B0 - 0.04, BOOTHZ, { parent: st })
  // стёкла будки: со двора, с фасада, у вестибюля — целые; к прилавку (+X) — с окошком
  const bg = k.group(0, 0, 0, { parent: sg })
  const gh = B1 - B0
  k.plane(bw - 0.06, gh, glass, bx, B0 + gh / 2, BOOTH.z0 + 0.03, { parent: bg, ry: 180 })
  k.plane(bw - 0.06, gh, glass, bx, B0 + gh / 2, BOOTH.z1 - 0.03, { parent: bg })
  k.plane(bd - 0.06, gh, glass, BOOTH.x0 + 0.03, B0 + gh / 2, BOOTHZ, { parent: bg, ry: -90 })
  const ow = 0.3
  const oh = 0.32
  k.plane(bd - 0.06, gh - oh, glass, BOOTH.x1 - 0.03, B0 + oh + (gh - oh) / 2, BOOTHZ, { parent: bg, ry: 90 })
  const side = (bd - 0.06 - ow) / 2
  for (const s of [-1, 1]) k.plane(side, oh, glass, BOOTH.x1 - 0.03, B0 + oh / 2, BOOTHZ + s * (ow / 2 + side / 2), { parent: bg, ry: 90 })
  k.box(0.04, 0.03, ow + 0.06, woodD, BOOTH.x1 - 0.03, B0 + oh, BOOTHZ, { parent: st })
  // «КАССА»
  k.plane(0.52, 0.16, k.mat('#ffffff', { map: kassaTex(), rough: 0.4 }), BOOTH.x1 + 0.065, B1 + 0.18, BOOTHZ, { parent: sg, ry: 90 })
  k.box(0.04, 0.2, 0.56, woodD, BOOTH.x1 + 0.04, B1 + 0.08, BOOTHZ, { parent: st })
  // внутри: доска у окошка, никелированный кассовый аппарат, высокий табурет
  k.box(0.36, 0.035, bd - 0.1, woodL, BOOTH.x1 - 0.22, B0 - 0.02, BOOTHZ, { parent: st })
  const nickel = k.mat('#cfcac0', { rough: 0.22, metal: 0.85 })
  const reg = k.group(BOOTH.x1 - 0.27, B0 + 0.015, BOOTH.z0 + 0.3, { parent: st, ry: 90 })
  k.box(0.26, 0.16, 0.2, nickel, 0, 0, 0, { parent: reg })
  k.box(0.26, 0.05, 0.12, nickel, 0, 0.16, -0.04, { parent: reg, rx: -18 })
  k.box(0.2, 0.08, 0.02, k.mat('#1c1915', { rough: 0.5 }), 0, 0.2, -0.1, { parent: reg })
  const stool = k.group(7.42, F1, BOOTHZ, { parent: st })
  k.cyl(0.16, 0.16, 0.04, woodL, 0, 0.7, 0, { parent: stool, seg: 14 })
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2
    rod(k, [Math.cos(a) * 0.12, 0, Math.sin(a) * 0.12], [Math.cos(a) * 0.08, 0.7, Math.sin(a) * 0.08], 0.014, woodD, stool, 5)
  }
  // стеклянная дощечка на медных кронштейнах — за окошком, к покупателю
  k.box(0.22, 0.012, 0.3, glass, PLATE.x, PLATE.y - 0.012, PLATE.z, { parent: bg })
  for (const s of [-1, 1]) rod(k, [BOOTH.x1, PLATE.y - 0.12, PLATE.z + s * 0.12], [PLATE.x + 0.08, PLATE.y - 0.014, PLATE.z + s * 0.12], 0.006, M.brass, st, 4)
  // измятая трёхрублёвка — на дощечке (флаг trehrub)
  const note = k.group(PLATE.x + 0.02, PLATE.y + 0.002, PLATE.z + 0.075, { parent: sg, ry: 18 })
  const rubM = k.mat('#ffffff', { map: rubTex(), rough: 0.9, side: THREE.DoubleSide })
  const geo = new THREE.PlaneGeometry(0.15, 0.075, 6, 3)
  const pos = geo.attributes.position as THREE.BufferAttribute
  for (let i = 0; i < pos.count; i++) pos.setZ(i, Math.sin(pos.getX(i) * 60) * 0.006 + Math.cos(pos.getY(i) * 70) * 0.004 + 0.006)
  geo.computeVertexNormals()
  const nm = new THREE.Mesh(geo, rubM)
  nm.rotation.x = -Math.PI / 2
  note.add(nm)
  k.when((f) => f.trehrub === '1', note)
  k.bake(st)
  return { note }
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
  /** Гл. XXVI: открытая коробка шоколада на столике. */
  choc: THREE.Group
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

  // ── гл. XXVI: «Ну, ешьте шоколад, ну, я вас прошу!..» — открытая коробка на столике ──
  const choc = k.group(TABLE.x - 0.14, F2 + 0.752, TABLE.z - 0.13, { ry: 204 })
  chocBox(k, choc, 0, false, true)
  choc.visible = false

  return { newsHeap, newsFrom, newsTo, thrown, seals, coat, chair, choc }
}

// ───────────── улица, соседи, Красные ворота ─────────────

interface Street {
  bus: ReturnType<typeof makeBus>
  /** Гл. XXVI: извозчик, на котором Остап отвёз стул. */
  cab: ReturnType<typeof makeCab>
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
  // гл. XXVI: «Остап отвез стул на извозчике» — пролётка ждёт за переулком, у дома напротив
  const cab = makeCab(k, CAB.x, CAB.z, 0)
  cab.root.visible = false
  return { bus, cab }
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

// ── гл. XXVI ──

/** Изнуренков в костюме: места (на том же этаже — идёт, на другом — оказывается сразу). */
const IZN26: Record<string, Spot> = {
  // кондитерская
  buy: sp(10.75, -2.6, F1, 18, { armL: [148, 26, 30, 0], armR: [148, 26, 30, 0], head: [-12, -10, 0] }),
  kassa: sp(8.84, BOOTHZ + 0.04, F1, -90, { armL: [30, -10, 74, -30], armR: [26, -14, 148, -70], head: [0, -8, 0] }),
  pay: sp(8.8, BOOTHZ + 0.02, F1, -90, { armL: [30, -10, 74, -30], armR: [78, -4, 14, 0], bow: 10, head: [0, 14, 0] }),
  // комната № 41, у ореховой спинки
  declaim: sp(15.3, -4.5, F2, 68, { armL: [128, 30, 30, 0], armR: [128, 30, 30, 0], head: [0, -10, 0] }),
  kiss: sp(15.6, -4.36, F2, 72, { bow: 36, armL: [46, 6, 30, 0], armR: [46, 6, 30, 0], head: [0, 10, 0] }),
  choc: sp(15.42, -4.48, F2, 70, { armL: [64, -12, 30, 0], armR: [64, -12, 30, 0], bow: 10, head: [0, 10, 0] }),
  catgirl: sp(15.5, -4.46, F2, 70, { armL: [72, -16, 40, -10], armR: [72, -16, 40, -10], bow: 14, head: [0, 10, 0] }),
  bow: sp(17.42, W41Z + 0.15, F2, 90, { armL: ARMS.chest, armR: ARMS.chest, head: [0, -6, 0] }),
  wit: sp(16.86, -4.64, F2, -58, { armL: [40, 10, 60, -20], armR: [100, 24, 40, -10], head: [0, -4, 0] }),
  alarm: sp(16.72, -4.8, F2, -118, { armL: [30, -6, 50, -10], armR: [30, -6, 50, -10], head: [0, -6, 0], lean: -3 }),
  ask: sp(16.66, -4.84, F2, -120, { armL: [112, 34, 60, -10], armR: [112, 34, 60, -10], head: [0, -12, 0] }),
  shield: sp(15.8, -4.68, F2, -140, { armL: [84, 72, 10, 0], armR: [84, 72, 10, 0], head: [0, -6, 0] }),
  aside: sp(16.62, -4.78, F2, -128, { armL: [146, 20, 30, 0], armR: [120, 30, 40, 0], head: [0, -10, 0] }),
  protest: sp(15.92, -5.12, F2, -112, { armL: [92, 20, 40, 0], armR: [134, 24, 30, 0], head: [0, -8, 0] }),
  kissbye: sp(16.38, -4.12, F2, 40, { bow: 34, armL: [40, 6, 30, 0], armR: [46, 6, 30, 0], head: [0, 10, 0] }),
  // улица
  corner: sp(20.35, 2.45, YG, 36, { armL: [70, 20, 90, -40], armR: [70, 20, 90, -40], head: [0, 18, 0] }),
  laugh: sp(20.35, 2.45, YG, 28, { armL: [104, 30, 60, -20], armR: [104, 30, 60, -20], head: [-10, -12, 0] }),
  // дома: стула нет, девушка посреди комнаты
  back: sp(14.92, D41Z + 0.12, F2, 100, { armL: ARMS.down, armR: [30, 6, 40, 0], head: [12, 2, 0] }),
}
/** Ключи Изнуренкова в костюме, у которых нет одного места: бег по кругу, пути, «пчела». */
const JACK_MODES = new Set(['rush', 'shop', 'dash', 'chase', 'stairs', 'home', 'flee', 'bee'])
/** Носится по комнате вокруг девушки на стуле. */
const RUSH_LOOP = RUN_LOOP
/** Мечется по кондитерской: от прилавка к кассе, исчезает за перегородкой и появляется снова. */
const DOORZ = (SHOP_DOOR.z0 + SHOP_DOOR.z1) / 2
const SHOP_LOOP: V3[] = [
  [12.9, F1, -2.75],
  [9.4, F1, -2.8],
  [9.1, F1, -3.8],
  [10.8, F1, -4.7],
  [13.6, F1, DOORZ],
  [14.95, F1, DOORZ],
  [15.05, F1, DOORZ - 0.3],
  [14.95, F1, DOORZ],
  [13.6, F1, DOORZ],
  [12.9, F1, -2.75],
]
/** «…несясь по улице, как испуганная курица»: туда и сюда по тротуару. */
const DASH_LOOP: V3[] = [
  [2.2, YG, 1.35],
  [9.0, YG, 1.9],
  [15.6, YG, 1.45],
  [9.4, YG, 1.15],
  [2.2, YG, 1.35],
]
/** Остап со стулом: из комнаты в коридор; вниз по лестнице в вестибюль; на улицу и к углу; за угол к извозчику. */
const OST_OUT: V3[] = [
  [15.95, F2, -4.62],
  [15.05, F2, -5.5],
  [14.55, F2, D41Z],
  [13.7, F2, D41Z],
  [12.2, F2, CORZ],
]
const OST_STAIRS: V3[] = [
  [COR.x0 + 1.1, F2, CORZ],
  [FL.x1 + 0.05, F2, FLZ],
  [FL.x0 - 0.1, F1, FLZ],
  [FL.x0 - 0.3, F1, FLZ + 0.6],
  [1.8, F1, -3.4],
]
/** «Таким манером оба очутились на улице» — с крыльца тротуаром направо (сразу на крыльце: монтажный стык). */
const OST_STREET: V3[] = [
  [ENTX + 0.15, YG + 0.3, 0.2],
  [ENTX + 0.4, YG, 0.95],
  [9.0, YG, 1.45],
  [14.0, YG, 1.55],
]
/** «…бежал за стулом до самого угла» — от угла дальше, за переулок, к извозчику (там Остап скрывается). */
const OST_CORNER: V3[] = [
  [16.6, YG, 1.6],
  [20.2, YG, 1.75],
  [23.4, YG, 1.7],
  [26.6, YG, 2.3],
  [27.5, YG, 3.1],
]
/** Изнуренков за Остапом: из комнаты к лестнице, вниз; домой — подскакивая. */
const IZN_CHASE: V3[] = [
  [16.38, F2, -4.12],
  [15.1, F2, -5.45],
  [14.55, F2, D41Z],
  [13.6, F2, D41Z],
  [COR.x0 + 1.4, F2, CORZ],
]
const IZN_STAIRS: V3[] = [
  [COR.x0 + 1.4, F2, CORZ],
  [FL.x1 + 0.05, F2, FLZ],
  [FL.x0 - 0.1, F1, FLZ],
  [FL.x0 + 0.1, F1, FLZ + 0.95],
]
const IZN_HOME: V3[] = [
  [20.35, YG, 2.45],
  [17.0, YG, 1.95],
  [10.0, YG, 1.75],
  [ENTX + 0.35, YG, 0.95],
  [ENTX + 0.1, YG + 0.3, 0.2],
  [ENTX, F1, -0.55],
]
const IZN_FLEE: V3[] = [
  [8.8, F1, BOOTHZ + 0.02],
  [11.0, F1, -3.5],
  [13.7, F1, DOORZ],
  [15.1, F1, DOORZ],
]
/** Девушка из предместья: на стуле; протянула руку; встала; посреди комнаты, где был стул. */
const MARG_AT: Record<string, Spot> = {
  chair: sp(CHAIR_AT.x, CHAIR_AT.z, F2, CHAIR_AT.turn, { sit: true, seat: 0.5, armL: ARMS.lap, armR: ARMS.lap, head: [0, 4, 0] }),
  hand: sp(CHAIR_AT.x, CHAIR_AT.z, F2, CHAIR_AT.turn, { sit: true, seat: 0.5, armL: [54, 42, 16, 0], armR: ARMS.lap, head: [-24, 2, 0] }),
  up: sp(16.78, -3.68, F2, 205, { armL: ARMS.front, armR: ARMS.front, head: [-22, 0, 0] }),
  mid: sp(16.1, -4.3, F2, -150, { armL: ARMS.front, armR: ARMS.front, head: [0, 2, 0] }),
}
/** Остап в комнате № 41: в дверях с клочком бумаги, перед стулом, со стулом в руках. */
const PAPER_ARMS: Pose = { armR: [64, -14, 66, -40], armL: [56, -18, 70, -40], head: [0, 8, 0] }
const OST26: Record<string, Spot> = {
  door: sp(14.8, D41Z + 0.06, F2, 96, PAPER_ARMS),
  enter: sp(15.28, -5.32, F2, 52, { ...PAPER_ARMS, head: [0, -2, 0] }),
  demand: sp(15.3, -5.26, F2, 46, { armR: [74, 16, 30, 0], armL: [60, -18, 70, -40], head: [0, -4, 0] }),
  grab: sp(15.95, -4.62, F2, -138, { armL: [112, -6, 30, 0], armR: [112, -6, 30, 0], bow: -4, head: [-8, -4, 0] }),
  hall: sp(1.8, -3.4, F1, 125, { armL: [52, -14, 40, -10], armR: [52, -14, 40, -10], bow: 4 }),
}
/** Со стулом в руках — на ходу. */
const CARRY: Pose = { armL: [54, -16, 42, -10], armR: [54, -16, 42, -10], bow: 5 }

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

  // ── гл. XXVI: Изнуренков в костюме, Остап, «королева из предместья», приказчики, кассирша, извозчик ──
  const jack = mk(IZNUR)
  k.talker('iznur', jack)
  const ostap = mk(OSTAP_DANDY)
  k.talker('ostap', ostap)
  const marg = mk(DEVUSHKA_MARG)
  // стеклянная брошка на груди
  const ms = marg.h / 1.75
  const brooch = k.group(0, marg.h * 0.25, 0.13 * ms, { parent: marg.torso })
  const bead = new THREE.MeshStandardMaterial({ color: '#e8f2f0', roughness: 0.04, metalness: 0.3, emissive: '#3a4644', emissiveIntensity: 0.4 })
  k.ball(0.012, bead, 0, 0, 0.004, { parent: brooch, seg: 10, scale: [1, 1.25, 0.55], cast: false })
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.0135, 0.0025, 5, 16), k.mat('#c9a24a', { rough: 0.3, metal: 0.85 }))
  rim.scale.y = 1.25
  rim.position.z = 0.004
  brooch.add(rim)
  // «клочок бумаги» в руке у Остапа
  const os = ostap.h / 1.75
  const scrap = k.plane(0.13, 0.108, k.mat('#ffffff', { map: scrapTex(), rough: 0.9, transparent: true, side: THREE.DoubleSide }), 0, -0.11 * os, 0.05 * os, { parent: ostap.armR.c, rx: -70 })
  scrap.visible = false
  // коробка шоколада у Изнуренкова: закрытая (из магазина) и открытая (угощает королеву)
  const js = jack.h / 1.75
  const boxShut = k.group(0, 0, 0, { parent: jack.torso })
  chocBox(k, boxShut, 0, false)
  const boxOpen = k.group(0, 0.27 * js, 0.36 * js, { parent: jack.torso, rx: 8 })
  chocBox(k, boxOpen, 0, false, true)
  boxShut.visible = boxOpen.visible = false
  // карандаш, вылетающий из рук «как стрела» (эффект pencil)
  const pencil = k.group()
  k.cyl(0.0045, 0.0045, 0.16, k.mat('#c8321f', { rough: 0.5 }), 0, -0.08, 0, { parent: pencil, cast: false, seg: 6 })
  k.cyl(0.0, 0.0045, 0.022, k.mat('#d8c098', { rough: 0.7 }), 0, 0.08, 0, { parent: pencil, cast: false, seg: 6 })
  pencil.visible = false
  // кондитерская: приказчики за прилавком, кассирша в будке
  const prk = [doll(k, PRIKAZCHIK_A, 10.05, -1.18, { ...STAND, turn: 180, armL: [30, -10, 50, -20], armR: [30, -10, 50, -20] }), doll(k, PRIKAZCHIK_B, 12.8, -1.15, { ...STAND, turn: 192, armL: ARMS.front, armR: ARMS.front })]
  const kass = doll(k, KASSIRSHA_K, 7.44, BOOTHZ, { sit: true, seat: 0.72, turn: 90, armL: [40, -10, 56, -24], armR: [44, -10, 60, -26], head: [0, 6, 0] })
  for (const d of [...prk, kass]) {
    d.root.position.y = F1
    d.root.visible = false
    k.when((f) => f.shop === '1', d.root)
  }
  // извозчик на козлах; Остап в пролётке (дальнее место), стул — на ближнем, как второй седок
  const CB = P.S.cab
  const izv = doll(k, IZVOZCHIK26, CB.box[0], CB.box[2], { sit: true, seat: CB.boxY, turn: 90, armL: [40, -6, 50, -10], armR: [40, -6, 50, -10], head: [0, 6, 0] }, { parent: CB.root })
  izv.life = 0.6
  const ostapCab = doll(k, OSTAP_DANDY, CB.seatFar[0], CB.seatFar[2], { sit: true, seat: CB.seatY, turn: 90, armL: ARMS.lap, armR: [40, -24, 60, -30], head: [24, 0, 0] }, { parent: CB.root })
  ostapCab.root.visible = false
  k.talker('ostap', ostapCab)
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
  const heap = k.group(HEAP[0], 0.04, HEAP[1])
  // куча: невысокий ком из конских «яблок» вперемешку с соломой
  const dung = k.mat('#4e3c28', { rough: 1 })
  const dung2 = k.mat('#6a5236', { rough: 1 })
  for (let i = 0; i < 26; i++) {
    const a = i * 2.39996
    const r = Math.sqrt(i / 26) * 0.34
    const x = Math.cos(a) * r
    const z = Math.sin(a) * r * 0.85
    const rr = 0.06 + ((i * 7) % 5) * 0.008
    k.ball(rr, i % 3 ? dung : dung2, x, (0.34 - r) * 0.42 + rr * 0.3, z, { parent: heap, scale: [1, 0.75, 1.1], seg: 7, cast: i % 4 === 0 })
  }
  const straw = k.mat('#b89a5a', { rough: 1 })
  for (let i = 0; i < 18; i++) {
    const a = i * 1.7
    const r = 0.08 + ((i * 5) % 7) * 0.045
    const x0 = Math.cos(a) * r
    const z0 = Math.sin(a) * r * 0.85
    const y0 = Math.max(0.02, (0.34 - r) * 0.42)
    rod(k, [x0, y0, z0], [x0 + Math.cos(a + 1.2) * 0.16, y0 * 0.5 + 0.012, z0 + Math.sin(a + 1.2) * 0.16], 0.004, straw, heap, 3)
  }
  const sparrows: THREE.Group[] = []
  const feather = k.mat('#7a6650', { rough: 1 })
  const featherD = k.mat('#4a3a2c', { rough: 1 })
  const beak = k.mat('#3a3028', { rough: 0.6 })
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2 + 0.3
    const b = k.group(Math.cos(a) * (0.55 + (i % 2) * 0.18), 0, Math.sin(a) * (0.5 + (i % 3) * 0.1), { parent: heap, ry: (-a * 180) / Math.PI + (i % 2 ? 160 : 0) })
    k.ball(0.045, feather, 0, 0.05, 0, { parent: b, scale: [1, 0.85, 1.4], seg: 7 })
    k.ball(0.03, featherD, 0, 0.095, 0.05, { parent: b, seg: 6 })
    k.cyl(0.0, 0.008, 0.02, beak, 0, 0.092, 0.084, { parent: b, rx: 90, seg: 4 })
    k.box(0.03, 0.008, 0.06, featherD, 0, 0.055, -0.075, { parent: b, rx: -24 })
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
  /** Пройти путь (с высотами); o.walk — поза на ходу (стул в руках), o.vanish — по приходе скрыться. */
  const goPath = (d: Doll, path: V3[], speed: number, instant: boolean, end: Pose, endTurn?: number, hop?: { hop?: number; roll?: number }, o: { walk?: Pose; vanish?: boolean } = {}) => {
    const my = ++state(d).seq
    d.root.visible = true
    d.set({ ...STAND, ...(o.walk ?? {}) })
    const w = walker(d)
    w.start(path, speed, 0, hop)
    const fin = () => {
      if (state(d).seq !== my) return
      if (o.vanish) {
        d.root.visible = false
        return
      }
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
  // гл. XXVI
  let lastOst = ''
  let lastMarg = ''
  let lastMargSeat = false
  let chairShake = false
  let cabMode = ''
  let cabT = 0
  /** Изнуренков в костюме: чем занят (ключ флага), петля бега (если бегает по кругу), угол «пчелы». */
  let jackMode = ''
  let jackLoop: { path: V3[]; speed: number; hop: number; roll: number } | null = null
  let beeA = 0
  const JACK_LOOPS: Record<string, { path: V3[]; speed: number; hop: number; roll: number }> = {
    rush: { path: RUSH_LOOP, speed: 1.75, hop: 0.07, roll: 0.11 },
    shop: { path: SHOP_LOOP, speed: 2.0, hop: 0.07, roll: 0.1 },
    dash: { path: DASH_LOOP, speed: 2.7, hop: 0.09, roll: 0.15 },
  }
  const jackGo = (zk: string, prev: string, instant: boolean) => {
    jackMode = zk
    jackLoop = null
    if (!zk) {
      state(jack).seq++
      walker(jack).active = false
      jack.root.visible = false
      return
    }
    const L = JACK_LOOPS[zk]
    if (L) {
      state(jack).seq++
      jack.root.visible = true
      jack.root.rotation.z = 0
      jack.set({ ...STAND, armL: [60, 40, 60, -20], armR: [70, 40, 40, 20] })
      jackLoop = L
      walker(jack).start(L.path, L.speed, 0, { hop: L.hop, roll: L.roll })
      return
    }
    const fast = { hop: 0.08, roll: 0.1 }
    if (zk === 'chase') return goPath(jack, IZN_CHASE, 2.2, instant, { armL: [60, 30, 40, 0], armR: [80, 30, 40, 0] }, -90, fast)
    if (zk === 'stairs') return goPath(jack, IZN_STAIRS, 1.15, instant, { armL: [90, 40, 50, -10], armR: [110, 40, 40, 0] }, 160, fast)
    if (zk === 'home') return goPath(jack, IZN_HOME, 1.9, instant, {}, 180, { hop: 0.15, roll: 0.12 }, { vanish: true })
    if (zk === 'flee') return goPath(jack, IZN_FLEE, 2.3, instant, {}, 90, fast, { vanish: true })
    if (zk === 'bee') {
      state(jack).seq++
      walker(jack).active = false
      jack.root.visible = true
      jack.set({ ...STAND, armL: [90, 40, 50, -10], armR: [110, 40, 40, 0] })
      const o = ostap.root.position
      const p = jack.root.position
      beeA = Math.atan2(p.z - o.z, p.x - o.x)
      if (prev !== 'stairs' || instant) {
        p.set(o.x + Math.cos(beeA) * 0.8, o.y, o.z + Math.sin(beeA) * 0.8)
      }
      return
    }
    const s = IZN26[zk]
    if (s) goSpot(jack, s, instant, 1.3)
  }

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
    // ── Остап (гл. XXVI) ──
    const ok = f.ostap ?? ''
    if (ok !== lastOst) {
      const prev = lastOst
      lastOst = ok
      ostapCab.root.visible = ok === 'cab'
      if (ok === 'door') goPath(ostap, [[13.3, F2, D41Z], [OST26.door.x, F2, OST26.door.z]], 0.95, instant || !!prev, OST26.door.pose ?? {}, OST26.door.turn)
      else if (ok === 'out') goPath(ostap, OST_OUT, 0.95, instant, CARRY, -90, undefined, { walk: CARRY })
      else if (ok === 'stairs') goPath(ostap, OST_STAIRS, 1.25, instant, OST26.hall.pose ?? {}, OST26.hall.turn, undefined, { walk: CARRY })
      else if (ok === 'street') goPath(ostap, OST_STREET, 1.5, instant, CARRY, 92, undefined, { walk: CARRY })
      else if (ok === 'corner') goPath(ostap, OST_CORNER, 1.5, instant, CARRY, 140, undefined, { walk: CARRY, vanish: true })
      else if (OST26[ok]) goSpot(ostap, OST26[ok], instant, 0.9)
      else {
        state(ostap).seq++
        walker(ostap).active = false
        ostap.root.visible = false
      }
    }
    scrap.visible = ['door', 'enter'].includes(ok)
    // ── стул ──
    const ck = f.chair ?? (['chair', 'drag', 'hold'].includes(ik) ? 'drag' : ['release', 'go', 'cat', 'attention', 'coin', 'thanks', 'leave', 'street'].includes(ik) ? 'door' : '')
    C.group.visible = ck !== 'gone'
    chairShake = ck === 'ostap' && ok === 'grab'
    if (ck === 'drag') {
      // в руках: стул перед Ипполитом Матвеевичем, спинкой к нему
      if (C.group.parent !== ipp.root) ipp.root.add(C.group)
      C.group.position.set(0, ik === 'chair' ? 0 : 0.05, 0.48)
      C.group.rotation.set(ik === 'chair' ? 0 : 0.1, 0, 0)
    } else if (ck === 'ostap') {
      // гл. XXVI: у Остапа — «схватил стул и потряс им в воздухе», потом несёт перед собой
      if (C.group.parent !== ostap.root) ostap.root.add(C.group)
      if (ok === 'grab') C.group.position.set(0, 0.78, 0.5)
      else C.group.position.set(0, 0.3, 0.44)
      C.group.rotation.set(0.08, 0, 0)
    } else if (ck === 'cab') {
      // в пролётке — на сиденье рядом с Остапом, как второй седок
      if (C.group.parent !== CB.root) CB.root.add(C.group)
      C.group.position.set(CB.seatNear[0] + 0.03, CB.seatY + 0.02, CB.seatNear[2] + 0.04)
      C.group.rotation.set(0, Math.PI / 2, 0)
    } else {
      if (C.group.parent !== k.root) k.root.add(C.group)
      C.group.rotation.set(0, (ck === 'door' ? 150 : CHAIR_AT.turn) * D2R, 0)
      if (ck === 'door') C.group.position.set(15.5, F2, -4.6)
      else C.group.position.set(CHAIR_AT.x, F2, CHAIR_AT.z)
    }
    // ── девушка из предместья ──
    const mk2 = f.marg ?? ''
    if (mk2 !== lastMarg) {
      const wasSeat = lastMargSeat
      lastMarg = mk2
      const s = MARG_AT[mk2]
      lastMargSeat = mk2 === 'chair' || mk2 === 'hand'
      if (!s) marg.root.visible = false
      else if (wasSeat && lastMargSeat && marg.root.visible) void marg.pose({ ...STAND, ...(s.pose ?? {}), turn: s.turn }, 0.45)
      else goSpot(marg, s, instant || lastMargSeat, 0.7)
    }
    // ── Изнуренков ──
    const zk = f.iznur ?? ''
    if (zk !== lastIzn) {
      const prevZ = lastIzn
      lastIzn = zk
      if (IZN26[zk] || JACK_MODES.has(zk)) {
        // гл. XXVI — в костюме; прежние куклы (в пальто, в рубашке) убраны
        for (const d of [coatD, shirtD]) {
          d.root.visible = false
          state(d).seq++
          walker(d).active = false
        }
        if (loopMode === 'run' || loopMode === 'fuss') loopMode = ''
        jumping = false
        jackGo(zk, prevZ, instant)
      } else {
        jackGo('', prevZ, instant)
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
    }
    // пальто на полу, когда он в рубашке (гл. XXIII)
    P.R.coat.visible = !!zk && zk !== 'door' && zk !== 'jump' && !IZN26[zk] && !JACK_MODES.has(zk)
    coin.visible = zk === 'coin'
    // коробка шоколада: закрытая — в магазине; открытая — в руках у королевы на виду, потом на столике
    boxShut.visible = ['buy', 'kassa', 'pay', 'flee'].includes(zk)
    if (zk === 'buy') {
      boxShut.position.set(0, 0.62 * js, 0.2 * js)
      boxShut.rotation.set(-0.5, 0, 0)
    } else {
      boxShut.position.set(0.16 * js, 0.22 * js, 0.1 * js)
      boxShut.rotation.set(0, 0, 1.25)
    }
    boxOpen.visible = zk === 'choc'
    P.R.choc.visible = f.choc === '1' && zk !== 'choc'
    // ── пролётка ──
    const cbk = f.cab ?? ''
    if (cbk !== cabMode) {
      cabMode = cbk
      cabT = instant && cbk === 'go' ? 99 : 0
    }
    CB.root.visible = !!cbk || ok === 'cab'
    // ── газеты и кот ──
    const nk = f.news ?? ''
    if (nk !== newsMode) {
      newsMode = nk
      newsT = instant ? 9 : 0
    }
    const ck2 = f.cat ?? ''
    // гл. XXVI: «Потом кот полетел в угол» — из рук Изнуренкова
    if (ck2 === 'corner' && catMode === 'iznur' && !instant) {
      jack.root.updateMatrixWorld(true)
      catFly = { t: 0, from: cat.g.getWorldPosition(new THREE.Vector3()) }
    } else if (ck2 !== 'corner') catFly = null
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
  /** Кот летит в угол: откуда (в мире) и сколько прошло. */
  let catFly: { t: number; from: THREE.Vector3 } | null = null
  const CAT_CORNER = new THREE.Vector3(17.5, F2 + 0.03, -2.42)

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
    } else if (m === 'iznur') {
      // гл. XXVI: «совал ей кота» — на вытянутых руках
      if (g.parent !== jack.torso) jack.torso.add(g)
      g.position.set(0, 0.1 * js, 0.36 * js)
      g.rotation.set(0, 0, 0)
    } else {
      if (g.parent !== k.root) k.root.add(g)
      if (m === 'floor') {
        g.position.set(16.75, F2 + 0.03, -3.35)
        g.rotation.set(0, -40 * D2R, 0)
      } else if (m === 'corner') {
        if (catFly) g.position.copy(catFly.from)
        else g.position.copy(CAT_CORNER)
        g.rotation.set(0, -150 * D2R, 0)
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
    const moving = walker(d).active || (d === ipp && loopMode === 'pace') || (d === shirtD && (loopMode === 'run' || loopMode === 'fuss')) || (d === jack && (!!jackLoop || jackMode === 'bee'))
    let lo = inside ? 128 : -55
    let hi = inside ? 232 : 55
    if (inside) {
      // камера со двора не должна упираться в боковые стены: луч до среза (z = IZ0) остаётся между ними
      const up = p.y > F2 - 0.5
      // первый этаж: вестибюль — или кондитерская за его стеной (гл. XXVI)
      const shopSide = !up && p.x > COR.x0
      const x0 = (up ? (p.x > COR.x1 ? R41.x0 : IX0) : shopSide ? SHOP.x0 : IX0) + 0.15
      const x1 = (up ? (p.x > COR.x1 ? R41.x1 : COR.x1) : shopSide ? SHOP.x1 : COR.x0) - 0.15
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
    // печати качаются; трясутся, когда хозяин бегает («как серьги у танцующей цыганки»)
    const jackRuns = jack.root.visible && (jackMode === 'rush' || jackMode === 'chase')
    sealShake += ((loopMode === 'run' || loopMode === 'fuss' || jumping || jackRuns ? 1 : 0.12) - sealShake) * Math.min(1, dt * 3)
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
    // ── гл. XXVI ──
    anim26(t, dt)
    // кадры говорящих
    frameOf(ipp, 'ipp')
    frameOf(jack.root.visible ? jack : coatD.root.visible ? coatD : shirtD, 'iznur')
    if (ostap.root.visible) frameOf(ostap, 'ostap')
    else if (ostapCab.root.visible) P.views.ostap = { ...P.views.cab }
    frameOf(marg, 'marg')
    liveSpots()
  })
  k.flagHooks.push(update)
  P.views.ipp = { at: [IPP_AT.stop.x, YG + 1.1, IPP_AT.stop.z], w: 3, h: 2.6, yaw: 12, pitch: 5 }
  P.views.iznur = { at: [14.6, F2 + 1.2, D41Z], w: 2.4, h: 2.1, yaw: 200, pitch: 6 }

  // ── гл. XXVI: покадрово ──
  const _v = new THREE.Vector3()
  /** Высота пола в точке: на марше — по ступеням, иначе — как у ведущего. */
  const floorAt = (x: number, z: number, y: number) => {
    if (Math.abs(z - FLZ) < 0.75 && x > FL.x0 - 0.05 && x < FL.x1 + 0.05 && y > F1 - 0.2 && y < F2 + 0.2) return F1 + clamp01((x - FL.x0) / (FL.x1 - FL.x0)) * (F2 - F1)
    return y
  }
  const ang = (fx: number, fz: number, tx: number, tz: number) => (Math.atan2(tx - fx, tz - fz) * 180) / Math.PI
  const wrap = (a: number) => {
    while (a > 180) a -= 360
    while (a < -180) a += 360
    return a
  }
  // карандаш вылетает из руки «как стрела» и падает на пол
  let pencilFrom: THREE.Vector3 | null = null
  const pencilTo = new THREE.Vector3()
  const pencilDir = new THREE.Vector3()
  const UP = new THREE.Vector3(0, 1, 0)
  const arc = (u: number) => Math.sin(u * Math.PI) * 0.35 * (1 - u * 0.6)
  k.fx('pencil', 0.9, (p) => {
    if (!jack.root.visible) return
    if (!pencilFrom) {
      jack.root.updateMatrixWorld(true)
      pencilFrom = jack.armR.c.getWorldPosition(new THREE.Vector3())
      const a = ((jack.v.turn ?? 0) + 25) * D2R
      const y0 = jack.root.position.y
      const floorY = y0 > F2 - 0.5 ? F2 : y0 < F1 - 0.1 ? YG : F1
      pencilTo.set(pencilFrom.x + Math.sin(a) * 2.3, floorY + 0.012, pencilFrom.z + Math.cos(a) * 2.3)
      if (floorY === F2) {
        pencilTo.x = Math.min(R41.x1 - 0.2, Math.max(R41.x0 + 0.2, pencilTo.x))
        pencilTo.z = Math.min(R41.z1 - 0.2, Math.max(R41.z0 + 0.25, pencilTo.z))
      }
      if (pencil.parent !== k.root) k.root.add(pencil)
    }
    pencil.visible = true
    const q = Math.min(1, p)
    pencil.position.lerpVectors(pencilFrom, pencilTo, q)
    pencil.position.y += arc(q)
    if (q < 1) {
      const q2 = Math.min(1, q + 0.02)
      _v.lerpVectors(pencilFrom, pencilTo, q2)
      _v.y += arc(q2)
      pencilDir.subVectors(_v, pencil.position).normalize()
      pencil.quaternion.setFromUnitVectors(UP, pencilDir)
    } else {
      pencilDir.subVectors(pencilTo, pencilFrom).setY(0).normalize()
      pencil.quaternion.setFromUnitVectors(UP, pencilDir)
      pencilFrom = null
    }
  })
  /** Изнуренков, «пчела», девушка, Остап со стулом, кот, приказчики, пролётка. */
  const anim26 = (t: number, dt: number) => {
    const jv = jack.v
    if (jack.root.visible) {
      // по кругу — заново; руки — «как испуганная курица»
      if (jackLoop) {
        const w = walker(jack)
        if (!w.active) w.start(jackLoop.path, jackLoop.speed, 0.12, { hop: jackLoop.hop, roll: jackLoop.roll })
        const fl = jackMode === 'dash' ? 1.35 : 1
        jv.armL0 = 64 + Math.sin(t * 9 * fl) * 46 * fl
        jv.armR0 = 70 + Math.cos(t * 8 * fl) * 52 * fl
        jv.armL1 = 36 + Math.sin(t * 9 * fl) * 22
        jv.armR1 = 36 + Math.cos(t * 8 * fl) * 22
        if (Math.sin(t * 2.6) > -0.3) jack.say(0.2)
      }
      // «вился вокруг Остапа, как пчела»; в дверях — следом
      if (jackMode === 'bee') {
        const o = ostap.root.position
        beeA += dt * 2.7
        const inDoor = o.z > -1.4 && o.z < 1.2 && Math.abs(o.x - ENTX) < 1.6
        const onStairs = o.y > F1 + 0.05 && o.y < F2 - 0.05
        let tx = o.x + Math.cos(beeA) * 0.82
        let tz = o.z + Math.sin(beeA) * 0.82
        if (inDoor || onStairs) {
          const a = (ostap.v.turn ?? 0) * D2R
          tx = o.x - Math.sin(a) * 0.9
          tz = o.z - Math.cos(a) * 0.9
        }
        const p = jack.root.position
        const kk = Math.hypot(tx - p.x, tz - p.z) > 3 ? 1 : Math.min(1, dt * 7)
        p.x += (tx - p.x) * kk
        p.z += (tz - p.z) * kk
        p.y = floorAt(p.x, p.z, o.y) + Math.abs(Math.sin(t * 11)) * 0.06
        jv.turn = ang(p.x, p.z, o.x, o.z)
        jack.root.rotation.z = Math.sin(t * 11) * 0.08
        jv.armL0 = 90 + Math.sin(t * 8) * 30
        jv.armR0 = 110 + Math.cos(t * 7) * 30
        jack.say(0.2)
      }
      // у кассы пританцовывает, хватаясь за галстук, «как будто его душили»
      if (jackMode === 'kassa' || jackMode === 'pay') {
        jack.root.position.y = F1 + Math.abs(Math.sin(t * 7.5)) * 0.05
        jv.headZ = Math.sin(t * 5) * 9
        if (jackMode === 'kassa') jv.turn = -90 + Math.sin(t * 3.6) * 14
      }
      if (jackMode === 'buy') {
        jv.armL0 = 148 + Math.sin(t * 4) * 10
        jv.armR0 = 148 + Math.sin(t * 4 + 0.4) * 10
        jack.say(0.2)
      }
      // «поминутно целовал королеве руки»
      if (jackMode === 'kiss' || jackMode === 'kissbye') jv.bow = 24 + Math.max(0, Math.sin(t * 3.2)) * 20
      // прижав руки к груди, раскланивается в окошко
      if (jackMode === 'bow') {
        jv.bow = 10 + Math.max(0, Math.sin(t * 6)) * 24
        jv.headX = Math.sin(t * 6) * 8
      }
      // острит, ахает, протестует — руки в ходу
      const sp26 = IZN26[jackMode]
      if (sp26 && ['declaim', 'wit', 'ask', 'protest', 'aside', 'laugh', 'corner'].includes(jackMode)) {
        const fast = jackMode === 'laugh' || jackMode === 'corner' ? 2 : 1
        const r = sp26.pose?.armR ?? ARMS.down
        jv.armR0 = r[0] + Math.sin(t * 3.4 * fast) * 14
        jv.armR2 = r[2] + Math.sin(t * 2.7 * fast) * 12
        if (jackMode === 'laugh') {
          jv.bow = 8 + Math.abs(Math.sin(t * 7)) * 14
          jv.armL1 = 30 + Math.sin(t * 6) * 26
          jv.armR1 = 30 + Math.sin(t * 6) * 26
        }
        if (jackMode === 'corner') {
          // всплеснул руками
          jv.armL1 = 20 + Math.max(0, Math.sin(t * 5)) * 30
          jv.armR1 = 20 + Math.max(0, Math.sin(t * 5)) * 30
        }
      }
    }
    // девушка смеётся («смешливая»)
    if (marg.root.visible) {
      const seat = lastMarg === 'chair' || lastMarg === 'hand'
      marg.v.headZ = Math.sin(t * 2.3) * (seat ? 8 : 4)
      if (seat) marg.v.bow = 4 + Math.max(0, Math.sin(t * 3.1)) * 7
    }
    // Остап вертит в руках клочок бумаги; стул трясётся «в воздухе»
    if (scrap.visible) scrap.rotation.z = Math.sin(t * 1.7) * 0.5
    if (chairShake) {
      C.group.rotation.z = Math.sin(t * 15) * 0.1
      C.group.position.y = 0.78 + Math.abs(Math.sin(t * 15)) * 0.05
    } else if (C.group.parent === ostap.root) C.group.rotation.z = 0
    // кот летит в угол
    if (catFly) {
      catFly.t += dt
      const q = Math.min(1, catFly.t / 0.75)
      cat.g.position.lerpVectors(catFly.from, CAT_CORNER, q)
      cat.g.position.y += Math.sin(q * Math.PI) * 0.7
      cat.g.rotation.set(q * Math.PI * 2, -150 * D2R, 0)
      if (q >= 1) {
        catFly = null
        cat.g.position.copy(CAT_CORNER)
        cat.g.rotation.set(0, -150 * D2R, 0)
      }
    }
    // приказчики (и кассирша), поражённые, следят за покупателем
    if (prk[0].root.visible && jack.root.visible)
      for (const d of [...prk, kass]) {
        const p = d.root.position
        const a = wrap(ang(p.x, p.z, jack.root.position.x, jack.root.position.z) - (d.v.turn ?? 0))
        d.v.headY += (Math.max(-75, Math.min(75, a)) - d.v.headY) * Math.min(1, dt * 5)
      }
    // пролётка: стоит; уезжает — вправо, всё быстрее
    if (CB.root.visible) {
      let dist = 0
      if (cabMode === 'go') {
        cabT += dt
        dist = Math.min(60, cabT * cabT * 0.35)
      }
      CB.root.position.x = CAB.x + dist
      rollCab(CB, dist, cabMode === 'go' && dist < 60 ? 1 : 0)
    }
  }
  /** Живые виды: брошка, клочок бумаги, коробка шоколада, пролётка. */
  const liveSpots = () => {
    const v = P.views
    if (boxOpen.visible) {
      boxOpen.getWorldPosition(_v)
      v.choc = { at: [_v.x, _v.y + 0.05, _v.z], w: 0.9, h: 0.8, yaw: v.iznur.yaw, pitch: 22 }
    } else v.choc = CHOC_VIEW
    if (marg.root.visible) {
      brooch.getWorldPosition(_v)
      v.brosh = { at: [_v.x, _v.y, _v.z], w: 0.5, h: 0.44, yaw: v.marg.yaw, pitch: 4 }
    }
    if (scrap.visible) {
      scrap.getWorldPosition(_v)
      v.klochok = { at: [_v.x, _v.y, _v.z], w: 0.62, h: 0.54, yaw: v.ostap.yaw, pitch: 8 }
    }
    const cx = CB.root.position.x
    v.cab = { at: [Math.min(cx, CAB.x + 3.5) - 0.2, 1.5, CAB.z - 0.2], w: 4.8, h: 3.3, yaw: 10, pitch: 6 }
  }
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

/** Гл. XXVI: открытая коробка шоколада на столике. */
const CHOC_VIEW: View3D = { at: [TABLE.x - 0.14, F2 + 0.8, TABLE.z - 0.13], w: 0.62, h: 0.52, yaw: 200, pitch: 40 }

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
  // гл. XXVI: кондитерская (со двора, задняя стена снята)
  shop: { at: [SHOPX + 0.1, F1 + 1.35, -3.0], w: 6.8, h: 3.6, yaw: 184, pitch: 9 },
  prikaz: { at: [11.4, F1 + 1.3, -1.4], w: 3.6, h: 2.3, yaw: 182, pitch: 6 },
  prilavok: { at: [11.0, F1 + 1.15, -2.2], w: 2.6, h: 2.0, yaw: 204, pitch: 12 },
  kassa: { at: [8.3, F1 + 1.3, BOOTHZ], w: 2.5, h: 2.1, yaw: 176, pitch: 6 },
  trehrub: { at: [PLATE.x + 0.02, PLATE.y + 0.02, PLATE.z + 0.07], w: 0.42, h: 0.36, yaw: 14, pitch: 42 },
  // гл. XXVI: комната № 41
  stol: { at: [TABLE.x - 0.05, F2 + 0.85, TABLE.z], w: 1.5, h: 1.3, yaw: 206, pitch: 16 },
  pechati: { at: [16.05, F2 + 0.45, TAHTA_Z - TAHTA.d / 2], w: 2.2, h: 1.3, yaw: 178, pitch: 10 },
  choc: CHOC_VIEW,
  shokolad: { at: [11.1, F1 + 1.55, -0.75], w: 2.8, h: 2.1, yaw: 180, pitch: 3 },
  // гл. XXVI: улица
  vorobi: { at: [HEAP[0], 0.22, HEAP[1]], w: 1.5, h: 1.15, yaw: -16, pitch: 24 },
  // живые: девушка, брошка, клочок бумаги, пролётка (пересчитываются каждый кадр)
  marg: { at: [CHAIR_AT.x, F2 + 1.0, CHAIR_AT.z], w: 2.4, h: 2.2, yaw: 160, pitch: 6 },
  brosh: { at: [CHAIR_AT.x, F2 + 0.95, CHAIR_AT.z - 0.15], w: 0.5, h: 0.44, yaw: 160, pitch: 4 },
  klochok: { at: [15.15, F2 + 1.05, D41Z], w: 0.62, h: 0.54, yaw: 160, pitch: 8 },
  cab: { at: [CAB.x - 0.2, 1.5, CAB.z - 0.2], w: 4.8, h: 3.3, yaw: 10, pitch: 6 },
  // говорящие — живые (следуют за куклой)
  ipp: { at: [IPP_AT.stop.x, YG + 1.1, IPP_AT.stop.z], w: 3, h: 2.6, yaw: 12, pitch: 5 },
  iznur: { at: [14.6, F2 + 1.2, D41Z], w: 2.4, h: 2.1, yaw: 200, pitch: 6 },
  ostap: { at: [14.8, F2 + 1.2, D41Z], w: 2.4, h: 2.1, yaw: 200, pitch: 6 },
}

export const iznur3d: Scene3D = {
  id: 'iznur',
  title: 'Садовая-Спасская, комната № 41',
  fov: 30,
  shadow: { center: [10, 4.0, -2.0], size: 15 },
  cast: [IPPOLIT_LAWN_HAT, IZNUR_COAT, IZNUR_SHIRT, DEVUSHKA_A, DEVUSHKA_B, PROHOZHIY_S, BUS_SHOFER, BUS_KONDUKTOR, IZNUR, OSTAP_DANDY, PRIKAZCHIK_A, PRIKAZCHIK_B, KASSIRSHA_K, IZVOZCHIK26],
  beasts: [CAB_HORSE],
  defaultTime: 'day',
  times,
  liveViews: true,
  build(k) {
    const M = mats(k)
    const H = house(k, M)
    const R = room41(k, M)
    const S = street(k, M)
    shop(k, M)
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
    // гл. XXVI
    shokolad: [11.1, F1 + 1.08, -0.68],
    kassa: [BOOTH.x1 + 0.06, F1 + 1.15, BOOTHZ],
    trehrub: [PLATE.x + 0.02, PLATE.y + 0.01, PLATE.z + 0.075],
    pechati: [TAHTA.x0 + 0.3, F2 + TAHTA.h - 0.18, TAHTA_Z - TAHTA.d / 2 - 0.03],
    choc: [TABLE.x - 0.14, F2 + 0.8, TABLE.z - 0.13],
    brosh: [CHAIR_AT.x + 0.03, F2 + 0.98, CHAIR_AT.z - 0.12],
    klochok: [15.12, F2 + 1.05, D41Z],
    vorobi: [HEAP[0], 0.12, HEAP[1]],
    cab: [CAB.x - 0.6, 1.5, CAB.z],
  },
}
