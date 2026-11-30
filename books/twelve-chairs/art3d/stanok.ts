// Редакция газеты «Станок» на втором этаже Дома народов (глава XXIV «Клуб автомобилистов»; дальше — главы XXVI,
// XXVIII, XXIX) — в объёме. Большой пятиэтажный дом, у которого вскрыт один второй этаж: передняя стена
// снята, зритель смотрит из +Z в сторону −Z. Остальные этажи — целый фасад с окнами; внизу — улица и подъезд
// с вывеской «ДОМ НАРОДОВ» и боковой дверью «АМБУЛАТОРИЯ» (через неё входит Ляпис, гл. XXIX); позади дома —
// «физкультурный» сад: «Позади него виднелся сад, в котором возились птицы и городошники».
//
// Второй этаж: вдоль фасада — коридор (z от ZR до ZF), за ним — комнаты редакции окнами в сад
// («все комнаты справа и слева во всю длину коридора заняты редакцией», гл. XXVI). Слева направо:
//   стеклянная дверь на лестницу, над коридором — вывеска «РЕДАКЦИЯ ГАЗЕТЫ «СТАНОК»»;
//   МЕСТКОМ — стол под кумачом, стенгазета (гл. XXVI: «заседание молодых автомобилистов»);
//   ХУДОЖЕСТВЕННЫЙ ОТДЕЛ — чертёжный стол карикатуриста, «иностранные журналы, большие ножницы, баночки
//     с тушью и белилами», на полу «обрезки фотографий: чье-то плечо, чьи-то ноги и кусочки пейзажа»;
//   РЕДАКТОР — за стеклянной перегородкой с дверью на американском замке (гл. XXVI); «красная ручка с пером
//     № 86, которая была прислонена к углу комнаты. Перо почти касалось потолка»; редактор «на воробьяниновском
//     стуле»; диван, портрет, ковёр;
//   СЕКРЕТАРИАТ — стол секретаря с макетом полос и гранкой передовой, два стола «стариков», столик Паши,
//     стенной телефон («Персицкий с грохотом отскочил от телефона»), часы («пять часов»), окно с глубоким
//     подоконником («Суд и быт» индифферентно сидел на подоконнике»);
//   ХРОНИКА · ФЕЛЬЕТОН — комната репортёров (Персицкий; «комната фельетонистов» гл. XXVI, «соседняя комната»
//     гл. XXIX);
//   КОНТОРА — барьер с кассовым окошком, счетовод на счётах, несгораемый шкаф;
//   ЭКСПЕДИЦИЯ — пачки газет, упаковочный стол, весы;
//   ОТДЕЛ РАБКОРОВ — «столы, за которыми работали «читчики»», «кипы корреспонденций»;
//   МАШИННОЕ БЮРО — машинки, над которыми «курился дымок»; в конце коридора — окно («у окна говорил слова любви»).
//
// Время: day — суббота, пять часов, солнце из сада; evening — «В коридорах зажглись несветлые лампы» (гл. XXVIII);
// morning — утро, солнце с улицы (гл. XXIX).
//
// Флаги. Куклы стоят там, куда их ставит флаг (в той же комнате — идут, из комнаты в комнату — коридором):
//   staff = 0 — редакция пуста (вечер, ночь); по умолчанию на местах: секретарь, редактор, художник,
//           старшая машинистка, две машинистки, читчик, счетовод, экспедитор (и городошники в саду днём);
//   beat  = ход главы XXIV (расставляет всех разом): sud | persick | run | desk | artist | art | deleg | semashko |
//           sudbyt | sill | five | poet | window | beg | rabkor | exped | kontora | flee | avd | desks | phone |
//           tour | full | ostap;
//   отдельная кукла — флагом по её имени (перекрывает beat; 0 — убрать). Для следующих глав приготовлены:
//     sek     = desk | up | shout | corridor | rep;
//     persick = room (за своим столом в хронике) | sek (у стола секретаря) | phone | corridor | tour;
//     ostap   = corridor | sek | kabinet (перед столом редактора, гл. XXVI) | door (у двери с американским замком);
//     editor  = desk (по умолчанию: на воробьяниновском стуле, кивает) | phone («трубил в телефонную трубку») | 0;
//     pasha, sud, sudbyt, poet, mash, avd, star1, star2, yunosha, khud, perevod, arno … — см. таблицу ACTORS;
//   chair   = '' (стул у стола редактора) | away (ещё не принесён — у редактора канцелярское кресло) |
//             carry (завхоз тащит его по коридору) | ripped (вспоротый);
//   door    = open — стеклянная дверь кабинета редактора открыта;
//   maket   = semashko | sudbyt — что вычеркнул секретарь на макете третьей полосы;  marks = 1 — пометки в передовой;
//   cartoon = dog | helmet | words | poincare | recipe — карикатура по ходу работы (без флага — готова);
//   list    = full — подписной лист заполнен;  bonds = 1 — облигации на столе юноши;
//   clock   = five — на часах пять;  smoke = 1 — дымок над машинками;
//   packard = 1 — «синий шестицилиндровый «паккард»» на столе у стариков;  gorod = 0 — городошников нет.
// Глава XXVI («Два визита»): Остап обходит редакцию «с простецким видом» и добирается до кабинета редактора.
//   ostap   = obhod (коридором к месткому, руки за спиной) | mest (в дверях месткома) | kont (у барьера конторы:
//             «делал вид, что ожидает резолюции») | rab (у читчиков) | sek (у стола секретаря: «условия подписки») |
//             fel (в комнате фельетонистов) | kabinet | razv («долго разворачивал экземпляр «Станка»») | oglyad
//             («Оглянувшись на дверь») | pokaz (тычет в заметку на столе) | laskovo («ласково смотрел на редактора и на
//             стул») | vyhod (покидает кабинет, коридором направо);
//   editor  = phone (с трубкой в руке: «трубил в телефонную трубку») | beseda (говорит с Остапом) | chit (читает заметку);
//   beat    = avto — «заседание молодых автомобилистов» в месткоме (Авдотьев стоя, за столом под кумачом — Персицкий,
//             голубоглазый юноша, художники); в хронике пишет фельетонист (поэт), в секретариате — старики;
//   gazeta  = desk — развёрнутый «Станок» на столе редактора (отдел «Что случилось за день»).
//   Виды: avto, obhod, kab2 (Остап и редактор вдвоём), zamok (американский замок изнутри), steklo (стекло у замка
//   снаружи), gazeta (заметка); говорящий redaktor.
// Виды для следующих глав: kabinet (кабинет редактора), editor, stul, door (стеклянная дверь с замком),
//   corridor (коридор спереди), hall (коридор вдоль, к окну), entry (дверь на лестницу), sekr (секретариат),
//   rep (комната хроники), mestkom, kontora, rabkor, exped, typing, floor (весь этаж), wide (дом целиком).
// Виды говорящих (sek, sud, persick, reklama, khud, perevod, inostr, sudbyt, mash, poet, avd, stariki, yunosha,
//   ostap, zavkhoz) следуют за куклой: при смене флагов кадр пересчитывается.
// Глава XXVIII («Курочка и тихоокеанский петушок»): в комнате хроники Персицкий «деятельно готовился
//   к двухсотлетнему юбилею великого математика Исаака Ньютона»; входит Степа из «Науки и жизни», за ним — вдова.
//   newton  = 1 — портрет Ньютона над столом Персицкого и книги на столе;  vyrezka = desk — заметка
//             «Попал под лошадь» на столе у Персицкого;
//   persick = room (пишет) | ask (сидя, поднял голову) | read (склонился над заметкой) | up (встал у стола);
//   stepa   = enter | run (убегает коридором, посмеиваясь);  gritsa = enter | stand | paper (протягивает
//             бумажку) | ask (просит).  Виды: newton, vyrezka, botinki (желтые ботинки Персицкого), stepa, gritsa.
// Глава XXIX («Автор «Гаврилиады»»): утро у подъезда и день в редакции.
//   potok   = 1 — к Дому народов стекаются служащие (курьер, барышни, телефонистки, помощник счетовода,
//             бронеподросток): идут тротуаром к главному подъезду, поднимаются по ступеням и скрываются в дверях;
//   gritsa  = uhod — вдова выходит из главного подъезда и уходит тротуаром;
//   lyapis  = ulica (идёт тротуаром среди служащих) | amb (скрывается за дверью амбулатории) |
//             sekr | ask | boast | defend | shout | drag (Персицкий тащит его в соседнюю комнату) | rep | rep_in (сразу
//             в хронике — монтажный стык) | rep_tom (лицом к столу с Брокгаузом) | rep_ask | rep_shout | stul;
//   persick = l_meet | l_mock | l_go (уходит за сотрудниками) | l_back | l_ask | l_drag | l_rep_in | l_kajma |
//             l_tom_go | l_tom (с томом Брокгауза) | l_read | l_face («закрывая лицо руками») | l_rep;
//   beat    = l_0 (секретариат за работой) | l_sek | l_rep — «десяток сотрудников «Станка»» в секретариате / в соседней
//             комнате (хроника);
//   kajma   = 1 — на стене хроники «большая газетная вырезка, обведенная траурной каймой»;
//   tom     = open — двадцать первый том Брокгауза раскрыт на столе.
//   Виды: ulica, potok, vhod, sredi, ambulat, okna5 (улица); sekr2, para, sosed, para2, kajma, tom; говорящие —
//   lyapis, prisut («закричали присутствующие в один голос»).
// Первая расстановка после появления сцены (или подъёма сохранения) — сразу на местах, без хождения.
// (Разработка: ?hotdbg — красные бусины на местах меток; window.__stk — куклы и виды; window.__stkNoWalk = true —
//  все перестановки мгновенно, для снимков.)

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, dollMaterial, type Arm, type Doll, type DollLook, type Pose } from '../../../src/stage3d/doll'
import type { Flags, Kit, V3 } from '../../../src/stage3d/kit'
import { canvasTex, chintz, ensureDrawn, plaster, planks, roofTin, speckle, stains } from '../../../src/stage3d/textures'
import {
  ARNO,
  AVDOTYEV,
  CHITCHIK1,
  CHITCHIK2,
  EKSPEDITOR,
  GORODOSHNIK,
  INOSTRANKA,
  INOSTR_KOTELOK,
  KHUD2,
  KHUD3,
  KHUDOZHNIK,
  MASH2,
  MASHINISTKA,
  OSTAP_DANDY,
  PASHA,
  PERSICK,
  PEREVODCHIK,
  POET,
  REDAKTOR,
  REKLAMA,
  SCHETOVOD,
  SEKRETAR,
  STARIK1,
  STARIK2,
  STARSHAYA,
  SUDEIKIN,
  SUDIBYT,
  YUNOSHA,
  ZAVKHOZ,
} from './cast/ch24'
import { GRITSA, STEPA } from './cast/ch28'
import { BARYSHNYA, BRONEPOD, KURIER, LYAPIS, POMSCHET, TELEFONISTKA } from './cast/ch29'
import { arch, hole, picture, rep, room as cutRoom, sashZ as cutSashZ, slab, tm, turnTo, wallX, wallZ } from './parts/cutaway'
import { chairMats, gambsChair, type GambsParts } from './parts/gambs'
import {
  abacusTpl,
  armChairTpl,
  behind,
  bentChairTpl,
  bundleTpl,
  coatRackTpl,
  deskTpl,
  draftTpl,
  inkstandTpl,
  officeMats,
  paperPackTpl,
  phoneTpl,
  safeTpl,
  shelfTpl,
  stackTpl,
  stamp,
  tableTpl,
  typewriterTpl,
  urnTpl,
  type OfficeMats,
  type Place,
} from './parts/office'
import { rect, rod, soft, type P2 } from './parts/shapes'
import {
  ambulatoryTex,
  bondTex,
  cartoonDraw,
  clockFaceTex,
  domSignTex,
  drugTex,
  facadeWindowTex,
  fingerTex,
  gazetaTex,
  listDraw,
  magTex,
  maketDraw,
  peredovayaDraw,
  photoTex,
  plateTex,
  redraw,
  say,
  SERIF,
  scrapTex,
  stanokSignTex,
  textTex,
  wallNewsTex,
  type CartoonStage,
  type MaketState,
} from './parts/stanok-paper'

const D2R = Math.PI / 180

// ───────────── размеры ─────────────

/** Высота комнат редакции, толщина перекрытий, наружных стен, перегородок. */
const H = 3.7
const SL = 0.5
const T = 0.6
const TP = 0.16
/** Задняя стена (внутренняя грань), линия комнат (граница с коридором), срез — плоскость фасада. */
const ZB = -6.0
const ZR = -0.5
const ZF = 2.0
/** Земля (улица и сад), шаг этажей, верх стен. */
const YG = -4.8
const FL = H + SL
const YT = H + SL + 3 * FL
/** Края дома и вскрытого этажа. */
const XBL = -31.0
const XL = -24.4
const XR = 20.88
const XBR = XR + T

interface RoomX {
  x0: number
  x1: number
  name: string
  win: number[]
}
const RM = {
  mest: { x0: -24.4, x1: -20.8, name: 'МЕСТКОМ', win: [-22.6] },
  art: { x0: -20.64, x1: -15.04, name: 'ХУДОЖЕСТВЕННЫЙ ОТДЕЛ', win: [-19.3, -16.4] },
  red: { x0: -14.88, x1: -9.48, name: 'РЕДАКТОР', win: [-11.6] },
  sek: { x0: -9.32, x1: -2.72, name: 'СЕКРЕТАРИАТ', win: [-7.7, -4.3] },
  rep: { x0: -2.56, x1: 1.64, name: 'ХРОНИКА · ФЕЛЬЕТОН', win: [-0.46] },
  kont: { x0: 1.8, x1: 6.2, name: 'КОНТОРА', win: [4.0] },
  exp: { x0: 6.36, x1: 10.16, name: 'ЭКСПЕДИЦИЯ', win: [8.26] },
  rab: { x0: 10.32, x1: 15.32, name: 'ОТДЕЛ РАБКОРОВ', win: [11.6, 14.1] },
  mash: { x0: 15.48, x1: 20.88, name: 'МАШИННОЕ БЮРО', win: [16.9, 19.5] },
} satisfies Record<string, RoomX>
type RoomId = keyof typeof RM
const ROOM_IDS = Object.keys(RM) as RoomId[]
const mid = (r: RoomX) => (r.x0 + r.x1) / 2
/** Перегородки между комнатами: левая грань. */
const PARTS = ROOM_IDS.slice(0, -1).map((id) => RM[id].x1)

/** Окна в сад: ширина, низ (подоконник), высота. */
const WIN = { w: 1.3, y0: 0.9, h: 2.3 }
/** Стеклянная дверь на лестницу (в левом торце коридора), окно в конце коридора и окно машинного бюро (правый торец). */
const GLASS_DOOR = { z0: -0.25, z1: 1.15, h: 2.7 }
const END_WIN = { z: 0.5, w: 1.3 }
const MASH_WIN = { z: -3.3, w: 1.3 }
/** Окна фасада: оси по X. */
const FWIN_X = Array.from({ length: 17 }, (_, i) => -28.8 + i * 3.0)
const ENTR_X = FWIN_X[9]
const AMB_X = FWIN_X[2]

// секретариат
const SEK_DESK = { x: -6.0, z: -3.3 }
const SEK_SIT: P2 = [-6.0, -3.95]
const DESK_A = { x: -8.35, z: -1.95, turn: 90 }
const DESK_B = { x: -3.85, z: -1.95, turn: -90 }
const PASHA_T = { x: -3.45, z: -4.85 }
const WALL_PHONE: V3 = [-2.83, 1.4, -1.0]
const SILL_X = -7.7
const CLOCK: V3 = [-6.0, 2.85, ZB + 0.06]
// кабинет редактора
const ED_DESK = { x: -11.75, z: -3.8 }
/** Стул редактора — у левого края стола, повёрнут к гостям: виден целиком. */
const ED_CHAIR: P2 = [-12.95, -3.45]
const ED_TURN = 50
/** Гости редактора: товарищ Арно, немец в котелке, делегатка. */
const GUESTS: [number, number, number][] = [
  [-12.1, -2.15, -150],
  [-11.05, -2.0, -155],
  [-10.05, -2.3, -140],
]
const PEN = { base: [-14.43, -5.45] as P2, top: [-14.7, -5.79] as P2, len: 3.58 }
const ED_DOOR = { x0: -10.55, x1: -9.62 }
/** Гл. XXVI: американский замок на двери кабинета (изнутри — латунная коробка у левого края створки). */
const LOCK: V3 = [ED_DOOR.x0 + 0.11, 1.06, ZR - 0.062]
/** Гл. XXVI: развёрнутый «Станок» на левом краю стола редактора. */
const GZ = { x: -12.08, z: -3.7, w: 0.42, h: 0.56, turn: 30 }
/** Где на этой полосе — заметка (центр отдела «Что случилось за день», в мире). */
const GZ_NOTE: V3 = [GZ.x + 0.139, 0.78, GZ.z + 0.111]
// художественный отдел
const DRAFT = { x: -16.3, z: -3.15 }
const ART_TABLE = { x: -18.9, z: -3.4, w: 2.2, d: 0.9 }
// хроника
const D1 = { x: -1.4, z: -3.7 }
const D2 = { x: 0.45, z: -2.5, turn: -90 }
// контора
const BARRIER = { z: -2.4, x0: 1.8, x1: 5.0 }
const SCHET_DESK = { x: 3.0, z: -4.0 }
// экспедиция
const PACK_TABLE = { x: 8.26, z: -3.3 }
// рабкоры
const R1 = { x: 11.55, z: -3.7 }
const R2 = { x: 14.1, z: -3.7 }
const R3 = { x: 12.85, z: -1.85 }
// машинное бюро
const TYPE_T: P2[] = [
  [16.55, -4.45],
  [18.15, -4.45],
  [19.75, -4.45],
  [17.35, -2.6],
  [18.95, -2.6],
]
const STARSH_DESK = { x: 16.35, z: -1.35 }
// сад: городки
const GOROD = { x: -4.5, z: -23.0 }

const clamp01 = (x: number) => Math.min(1, Math.max(0, x))

// ───────────── фактуры ─────────────

/** Масляная панель: серо-зелёная краска, поверху тёмный бордюр. */
function dadoTex(): THREE.CanvasTexture {
  return canvasTex('stk-dado', 256, 256, (ctx, w, h, rnd) => {
    const g = ctx.createLinearGradient(0, 0, 0, h)
    g.addColorStop(0, '#5e6e60')
    g.addColorStop(1, '#4c5a4e')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 70; i++) {
      ctx.fillStyle = `rgba(${rnd() < 0.5 ? '255,255,240' : '20,30,20'},${0.03 + rnd() * 0.04})`
      ctx.fillRect(rnd() * w, rnd() * h, 30 + rnd() * 90, 2 + rnd() * 3)
    }
    stains(ctx, w, h, rnd, 6, 0.1, 0.4)
    ctx.fillStyle = '#2c372e'
    ctx.fillRect(0, 0, w, 14)
    ctx.fillStyle = 'rgba(230,226,210,0.55)'
    ctx.fillRect(0, 16, w, 3)
    speckle(ctx, w, h, rnd, 1800, 0.08)
  })
}

/** Линолеум коридора: клетка, посередине — вытерто. */
function linoTex(): THREE.CanvasTexture {
  return canvasTex('stk-lino', 256, 256, (ctx, w, h, rnd) => {
    const s = 64
    for (let y = 0; y < h; y += s)
      for (let x = 0; x < w; x += s) {
        ctx.fillStyle = ((x + y) / s) % 2 ? '#6a4c36' : '#8e6c4a'
        ctx.fillRect(x, y, s, s)
      }
    ctx.strokeStyle = 'rgba(30,20,12,0.35)'
    ctx.lineWidth = 1
    for (let i = 0; i <= w; i += s) {
      ctx.beginPath()
      ctx.moveTo(i, 0)
      ctx.lineTo(i, h)
      ctx.moveTo(0, i)
      ctx.lineTo(w, i)
      ctx.stroke()
    }
    stains(ctx, w, h, rnd, 10, 0.16, 0.5)
    speckle(ctx, w, h, rnd, 4000, 0.1)
  })
}

/** Паркет «ёлочкой» кабинета редактора. */
function parquetTex(): THREE.CanvasTexture {
  return canvasTex('stk-parquet', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#8a5e36'
    ctx.fillRect(0, 0, w, h)
    const L = 64
    const W = 16
    for (let row = -1; row < h / W + 2; row++)
      for (let col = -1; col < w / L + 2; col++)
        for (const side of [0, 1]) {
          ctx.save()
          ctx.translate(col * L + (side ? L / 2 : 0), row * W * 2 + (side ? W : 0))
          ctx.rotate(side ? -Math.PI / 4 : Math.PI / 4)
          const k = 0.8 + rnd() * 0.3
          ctx.fillStyle = `rgb(${Math.round(156 * k)},${Math.round(104 * k)},${Math.round(60 * k)})`
          ctx.fillRect(0, 0, L * 0.72, W)
          ctx.strokeStyle = 'rgba(40,22,8,0.45)'
          ctx.lineWidth = 0.8
          ctx.strokeRect(0, 0, L * 0.72, W)
          ctx.restore()
        }
    stains(ctx, w, h, rnd, 8, 0.1, 0.7)
  })
}

/** Руст первого этажа: охра с горизонтальными швами (холст — 2 × 2 м). */
function rustTex(): THREE.CanvasTexture {
  return canvasTex('stk-rust', 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#c2a06a'
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 14, 0.18, 0.4)
    const rows = 4
    for (let r = 0; r < rows; r++) {
      const y = (r * h) / rows
      ctx.fillStyle = 'rgba(60,42,24,0.6)'
      ctx.fillRect(0, y, w, 7)
      ctx.fillStyle = 'rgba(255,240,210,0.35)'
      ctx.fillRect(0, y + 8, w, 3)
      const off = r % 2 ? w / 4 : 0
      for (let x = off; x < w; x += w / 2) {
        ctx.fillStyle = 'rgba(60,42,24,0.5)'
        ctx.fillRect(x, y, 5, h / rows)
      }
    }
    speckle(ctx, w, h, rnd, 9000, 0.1)
  })
}

/** Трава сада: пятнами, с проплешинами. */
function grassTex(): THREE.CanvasTexture {
  return canvasTex('stk-grass', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#5e6a3a'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 900; i++) {
      ctx.fillStyle = `rgba(${rnd() < 0.5 ? '40,52,24' : '120,130,70'},${0.15 + rnd() * 0.25})`
      ctx.fillRect(rnd() * w, rnd() * h, 2, 4 + rnd() * 5)
    }
    for (let i = 0; i < 6; i++) {
      ctx.fillStyle = 'rgba(150,130,90,0.25)'
      ctx.beginPath()
      ctx.ellipse(rnd() * w, rnd() * h, 10 + rnd() * 30, 6 + rnd() * 16, rnd() * 3, 0, Math.PI * 2)
      ctx.fill()
    }
  })
}

/** Утоптанный песок дорожек и городошной площадки. */
function sandTex(): THREE.CanvasTexture {
  return canvasTex('stk-sand', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#c4b088'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 10; i++) {
      ctx.fillStyle = `rgba(${rnd() < 0.5 ? '120,100,70' : '230,214,180'},${0.08 + rnd() * 0.1})`
      ctx.beginPath()
      ctx.ellipse(rnd() * w, rnd() * h, 20 + rnd() * 50, 10 + rnd() * 30, rnd() * 3, 0, Math.PI * 2)
      ctx.fill()
    }
    speckle(ctx, w, h, rnd, 6000, 0.14)
  })
}

/** Булыжная мостовая. */
function cobbleTex(): THREE.CanvasTexture {
  return canvasTex('stk-cobble', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#4a463e'
    ctx.fillRect(0, 0, w, h)
    for (let y = 0; y < h; y += 20)
      for (let x = (y / 20) % 2 ? 10 : 0; x < w; x += 22) {
        const k = 0.7 + rnd() * 0.5
        ctx.fillStyle = `rgb(${Math.round(120 * k)},${Math.round(114 * k)},${Math.round(102 * k)})`
        ctx.beginPath()
        ctx.ellipse(x + 10, y + 10, 9 + rnd() * 2, 8, rnd(), 0, Math.PI * 2)
        ctx.fill()
      }
    speckle(ctx, w, h, rnd, 3000, 0.12)
  })
}

/** Перо № 86: сталь, прорезь от дырочки к кончику, выбитый номер. Низ холста — у ручки, верх — кончик. */
function nibTex(): THREE.CanvasTexture {
  return textTex('stk-nib', 128, 384, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, w, 0)
    g.addColorStop(0, '#5a5e62')
    g.addColorStop(0.35, '#c8ccd0')
    g.addColorStop(0.5, '#e8ecee')
    g.addColorStop(0.7, '#9aa0a4')
    g.addColorStop(1, '#4a4e52')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    // прорезь и дырочка
    ctx.fillStyle = '#1a1c1e'
    ctx.fillRect(w / 2 - 1.5, 0, 3, h * 0.42)
    ctx.beginPath()
    ctx.arc(w / 2, h * 0.43, 9, 0, Math.PI * 2)
    ctx.fill()
    // номер, выбитый поперёк — у основания
    ctx.save()
    ctx.translate(w / 2, h * 0.74)
    ctx.font = `700 46px 'Old Standard TT', Georgia, serif`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillStyle = 'rgba(30,32,34,0.75)'
    ctx.fillText('№ 86', 0, 0)
    ctx.restore()
    ctx.strokeStyle = 'rgba(40,40,44,0.5)'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.moveTo(10, h * 0.62)
    ctx.quadraticCurveTo(w / 2, h * 0.58, w - 10, h * 0.62)
    ctx.stroke()
  })
}

/** Медная дощечка на ручке. */
function plaqueTex(): THREE.CanvasTexture {
  return textTex('stk-pen-plaque', 256, 80, (ctx, w, h) => {
    ctx.fillStyle = '#c9a24a'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = '#6a5020'
    ctx.lineWidth = 3
    ctx.strokeRect(4, 4, w - 8, h - 8)
    ctx.font = `700 22px 'Old Standard TT', Georgia, serif`
    ctx.textAlign = 'center'
    ctx.fillStyle = '#3a2810'
    ctx.fillText('РЕДАКЦИИ «СТАНКА»', w / 2, 32)
    ctx.fillText('ОТ СЪЕЗДА РАБКОРОВ', w / 2, 58)
  })
}

/** Ковёр кабинета редактора. */
function rugTex(): THREE.CanvasTexture {
  return canvasTex('stk-rug', 256, 192, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#6a2a22'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = '#c9a26a'
    ctx.lineWidth = 6
    ctx.strokeRect(12, 12, w - 24, h - 24)
    ctx.strokeStyle = '#2a1a16'
    ctx.lineWidth = 10
    ctx.strokeRect(26, 26, w - 52, h - 52)
    ctx.fillStyle = '#9a6a3a'
    for (let i = 0; i < 3; i++) {
      ctx.beginPath()
      ctx.ellipse(w / 2, h / 2, 60 - i * 18, 40 - i * 12, 0, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = i % 2 ? '#9a6a3a' : '#3a2a26'
    }
    speckle(ctx, w, h, rnd, 2000, 0.14)
  })
}

/** Кумач на столе месткома. */
function kumachTex(): THREE.CanvasTexture {
  return canvasTex('stk-kumach', 128, 128, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#b8281c'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < w; i += 2) {
      ctx.fillStyle = `rgba(0,0,0,${0.03 + rnd() * 0.05})`
      ctx.fillRect(i, 0, 1, h)
    }
  })
}

// ───────────── материалы ─────────────

interface Mats {
  core: THREE.MeshStandardMaterial
  wall: THREE.MeshStandardMaterial
  ceil: THREE.MeshStandardMaterial
  dado: THREE.MeshStandardMaterial
  base: THREE.MeshStandardMaterial
  trim: THREE.MeshStandardMaterial
  floor: THREE.MeshStandardMaterial
  parquet: THREE.MeshStandardMaterial
  lino: THREE.MeshStandardMaterial
  frame: THREE.MeshStandardMaterial
  glass: THREE.MeshStandardMaterial
  facade: THREE.MeshStandardMaterial
  rust: THREE.MeshStandardMaterial
  stone: THREE.MeshStandardMaterial
  granite: THREE.MeshStandardMaterial
  oak: THREE.MeshStandardMaterial
  beam: THREE.MeshStandardMaterial
  fwin: THREE.MeshStandardMaterial[]
  kumach: THREE.MeshStandardMaterial
  red: THREE.MeshStandardMaterial
}

function mats(k: Kit): Mats {
  return {
    core: k.mat('#b4a68c', { rough: 0.95 }),
    wall: tm(k, rep(plaster('#e2dac6', { worn: 0.25, key: 'stk-wall' }), 1 / 3), { rough: 0.95 }),
    ceil: tm(k, rep(plaster('#ece6d6', { worn: 0.1, key: 'stk-ceil' }), 1 / 4), { rough: 1 }),
    dado: tm(k, dadoTex(), { rough: 0.45 }),
    base: k.mat('#3a2a1e', { rough: 0.6 }),
    trim: k.mat('#e8e2d2', { rough: 0.7 }),
    floor: tm(k, rep(planks('#7a5a3c', { n: 8, worn: 0.6, key: 'stk-floor' }), 1 / 1.8), { rough: 0.75 }),
    parquet: tm(k, rep(parquetTex(), 1 / 1.4), { rough: 0.4 }),
    lino: tm(k, rep(linoTex(), 1 / 1.2), { rough: 0.6 }),
    frame: k.mat('#e6e0d0', { rough: 0.55 }),
    glass: new THREE.MeshStandardMaterial({ color: '#d6e2e0', roughness: 0.05, metalness: 0.2, transparent: true, opacity: 0.14, depthWrite: false }),
    facade: tm(k, rep(plaster('#c8a66e', { worn: 0.45, key: 'stk-facade' }), 1 / 5), { rough: 0.95 }),
    rust: tm(k, rep(rustTex(), 1 / 2), { rough: 0.95 }),
    stone: k.mat('#e4dccb', { rough: 0.8 }),
    granite: k.mat('#6a6460', { rough: 0.85 }),
    oak: k.mat('#5a3e26', { rough: 0.55 }),
    beam: k.mat('#ddd6c4', { rough: 0.9 }),
    fwin: [0, 1, 2].map((i) => tm(k, facadeWindowTex(i as 0 | 1 | 2), { rough: 0.2, metal: 0.25 })),
    kumach: tm(k, kumachTex(), { rough: 0.95 }),
    red: k.mat('#b8261c', { rough: 0.3 }),
  }
}

// ───────────── оболочка дома ─────────────

/** Сердцевина: перекрытия второго этажа, задняя стена с окнами в сад, торцы, перегородки. */
function shell(k: Kit, M: Mats): void {
  const g = k.group()
  const zb = ZB - T + 0.02
  const zf = ZF - T - 0.01
  const xw = XBR - XBL - 0.04
  k.box(xw, SL - 0.02, zf - zb, M.core, (XBL + XBR) / 2, -SL, (zb + zf) / 2, { parent: g, cast: false })
  k.box(xw, SL, zf - zb, M.core, (XBL + XBR) / 2, H, (zb + zf) / 2, { parent: g })
  const backHoles = ROOM_IDS.flatMap((id) => RM[id].win.map((x) => hole(x - WIN.w / 2, WIN.y0, WIN.w, WIN.h)))
  wallX(k, XBL, XBR, ZB, T, YG, YT, M.core, backHoles, g)
  wallZ(k, XBL, T, ZB - T, ZF - T, YG, YT, M.core, [], g)
  wallZ(k, XR, T, ZB - T, ZF - T, YG, YT, M.core, [hole(END_WIN.z - END_WIN.w / 2, WIN.y0, END_WIN.w, WIN.h), hole(MASH_WIN.z - MASH_WIN.w / 2, WIN.y0, MASH_WIN.w, WIN.h)], g)
  // торец коридора и месткома слева — со стеклянной дверью на лестницу
  wallZ(k, XL - T, T, ZB, ZF - T, -0.02, H, M.core, [hole(GLASS_DOOR.z0, 0, GLASS_DOOR.z1 - GLASS_DOOR.z0, GLASS_DOOR.h)], g)
  for (const xb of PARTS) wallZ(k, xb, TP, ZB, ZR, -0.02, H, M.core, [], g)
  k.bake(g)
}

/**
 * Образец окна фасада (низ проёма — y = 0, лицо фасада — z = 0): рама с переплётом, стекло (с занавесками),
 * подоконный слив, наличник. Ставится копиями (stamp) — по образцу на вариант стекла.
 */
function fwinTpl(M: Mats, glass: THREE.Material, w: number, h: number, archTop = false): (g: THREE.Group, k: Kit) => void {
  return (g, k) => {
    const z = -0.36
    const b = 0.06
    const hh = archTop ? h - w / 2 : h
    k.box(w, b, 0.07, M.frame, 0, 0, z, { parent: g, cast: false })
    for (const s of [-1, 1]) k.box(b, hh, 0.07, M.frame, s * (w / 2 - b / 2), 0, z, { parent: g, cast: false })
    k.box(b * 0.6, hh, 0.05, M.frame, 0, 0, z, { parent: g, cast: false })
    k.box(w, b * 0.6, 0.05, M.frame, 0, hh * 0.7, z, { parent: g, cast: false })
    if (!archTop) k.box(w, b, 0.07, M.frame, 0, h - b, z, { parent: g, cast: false })
    k.plane(w - 0.04, hh - 0.02, glass, 0, hh / 2, z - 0.04, { parent: g })
    if (archTop) {
      const fan = new THREE.Mesh(new THREE.CircleGeometry(w / 2 - 0.02, 16, 0, Math.PI), glass)
      fan.position.set(0, hh, z - 0.04)
      g.add(fan)
      const ring = new THREE.Mesh(new THREE.TorusGeometry(w / 2 - b / 2, b / 2, 5, 16, Math.PI), M.frame)
      ring.position.set(0, hh, z)
      g.add(ring)
    }
    k.box(w + 0.14, 0.05, 0.42, M.stone, 0, -0.05, -0.18, { parent: g, cast: false })
    if (!archTop) {
      for (const s of [-1, 1]) k.box(0.1, h + 0.1, 0.04, M.stone, s * (w / 2 + 0.05), -0.05, 0.02, { parent: g, cast: false })
      k.box(w + 0.36, 0.14, 0.08, M.stone, 0, h + 0.02, 0.04, { parent: g, cast: false })
    }
  }
}

/** Образец окна в сад (как cutaway.sash): рама, переплёт с форточкой, стекло, подоконник в толще стены. */
function bwinTpl(M: Mats): (g: THREE.Group, k: Kit) => void {
  return (g, k) => {
    const z = -T / 2
    const b = 0.06
    const { w, h } = WIN
    k.box(w, b, 0.08, M.frame, 0, 0, z, { parent: g })
    k.box(w, b, 0.08, M.frame, 0, h - b, z, { parent: g })
    for (const s of [-1, 1]) k.box(b, h, 0.08, M.frame, s * (w / 2 - b / 2), 0, z, { parent: g })
    k.box(b * 0.6, h, 0.05, M.frame, 0, 0, z, { parent: g })
    for (let i = 1; i < 3; i++) k.box(w, b * 0.6, 0.05, M.frame, 0, (h / 3) * i, z, { parent: g })
    k.plane(w - 0.02, h - 0.02, M.glass, 0, h / 2, z - 0.01, { parent: g })
    k.box(w + 0.16, 0.05, T + 0.12, M.frame, 0, -0.05, z + 0.04, { parent: g })
  }
}

/** Фасад: целые этажи с окнами и вскрытый второй; руст, пояса, лопатки, карниз, подъезд и вывески. */
function facade(k: Kit, M: Mats): void {
  const g = k.group()
  const W = XBR - XBL
  const fw = (y0: number, h: number, xs: number[]) => xs.map((x) => hole(x - WIN.w / 2, y0, WIN.w, h))
  // первый этаж — руст, полуциркульные окна, главный подъезд и боковая дверь
  const groundWins = FWIN_X.filter((x) => x !== ENTR_X && x !== AMB_X)
  const gHoles = [...groundWins.map((x) => arch(x - 0.7, -3.4, 1.4, 2.6)), arch(ENTR_X - 1.0, YG + 0.35, 2.0, 3.7), hole(AMB_X - 0.55, YG + 0.2, 1.1, 2.4)]
  k.extrude(rect(XBL, YG - 0.3, W, -0.02 - (YG - 0.3)), T, M.rust, 0, 0, ZF, { holes: gHoles, parent: g, cast: false })
  // второй этаж: слева — лестничная клетка с двумя окнами, справа — торец; середина вскрыта
  k.extrude(rect(XBL, -0.02, XL - XBL, H + 0.04), T, M.facade, 0, 0, ZF, { holes: fw(WIN.y0, WIN.h, [-28.8, -25.8]), parent: g, cast: false })
  k.extrude(rect(XR, -0.02, T, H + 0.04), T, M.facade, 0, 0, ZF, { parent: g, cast: false })
  // третий — пятый этажи
  const up = [1, 2, 3].flatMap((f) => fw(f * FL + 0.9, 2.3, FWIN_X))
  k.extrude(rect(XBL, H + 0.02, W, YT - H - 0.02), T, M.facade, 0, 0, ZF, { holes: up, parent: g, cast: false })
  stamp(k, 'stk-fwin-arch', fwinTpl(M, M.fwin[2], 1.4, 2.6, true), groundWins.map((x) => ({ x, y: -3.4, z: ZF })), k.root, { cast: false })
  const upPlaces: Place[][] = [[], [], []]
  let n = 0
  for (const x of [-28.8, -25.8]) upPlaces[n++ % 3].push({ x, y: WIN.y0, z: ZF })
  for (const f of [1, 2, 3]) for (const x of FWIN_X) upPlaces[n++ % 3].push({ x, y: f * FL + 0.9, z: ZF })
  upPlaces.forEach((pl, i) => stamp(k, `stk-fwin-${i}`, fwinTpl(M, M.fwin[i], WIN.w, 2.3), pl, k.root, { cast: false }))
  // цоколь, пояса, лопатки, венчающий карниз
  const cx = (XBL + XBR) / 2
  k.box(W + 0.16, 0.55, 0.1, M.granite, cx, YG, ZF + 0.05, { parent: g })
  k.box(W + 0.2, 0.36, 0.16, M.stone, cx, -0.42, ZF + 0.08, { parent: g })
  k.box(W + 0.2, 0.32, 0.16, M.stone, cx, H + 0.1, ZF + 0.08, { parent: g })
  for (const f of [2, 3]) k.box(W + 0.2, 0.18, 0.1, M.stone, cx, f * FL - 0.2, ZF + 0.05, { parent: g })
  for (let i = 0; i < FWIN_X.length - 1; i++) k.box(0.42, YT - 0.45 - (H + 0.42), 0.06, M.stone, FWIN_X[i] + 1.5, H + 0.42, ZF + 0.03, { parent: g, cast: false })
  k.box(W + 0.6, 0.3, 0.5, M.stone, cx, YT - 0.4, ZF + 0.25, { parent: g })
  k.box(W + 0.9, 0.14, 0.7, M.stone, cx, YT - 0.1, ZF + 0.33, { parent: g })
  // главный подъезд: колонны, антаблемент, вывеска «ДОМ НАРОДОВ», ступени, двери
  for (const s of [-1, 1]) {
    k.cyl(0.16, 0.18, 3.9, M.stone, ENTR_X + s * 1.45, YG + 0.35, ZF + 0.35, { parent: g, seg: 14 })
    k.box(0.5, 0.2, 0.5, M.stone, ENTR_X + s * 1.45, YG + 0.15, ZF + 0.35, { parent: g })
  }
  k.box(3.5, 0.5, 0.6, M.stone, ENTR_X, YG + 4.25, ZF + 0.3, { parent: g })
  for (let i = 0; i < 3; i++) k.box(3.4 - i * 0.2, 0.12 * (i + 1), 1.2 - i * 0.3, M.granite, ENTR_X, YG, ZF + 0.6 - i * 0.15, { parent: g })
  const doorM = k.mat('#3a2a1e', { rough: 0.6 })
  for (const s of [-1, 1]) {
    k.box(0.92, 3.0, 0.06, doorM, ENTR_X + s * 0.47, YG + 0.36, ZF - 0.32, { parent: g })
    k.box(0.6, 1.2, 0.02, M.fwin[1], ENTR_X + s * 0.47, YG + 1.8, ZF - 0.28, { parent: g, cast: false })
  }
  k.plane(2.9, 0.45, k.mat('#ffffff', { map: domSignTex(), rough: 0.7 }), ENTR_X, YG + 4.5, ZF + 0.605, { parent: g })
  // боковая дверь амбулатории
  k.box(1.0, 2.35, 0.06, doorM, AMB_X, YG + 0.2, ZF - 0.32, { parent: g })
  k.box(1.2, 0.1, 0.5, M.granite, AMB_X, YG, ZF + 0.1, { parent: g })
  k.plane(1.1, 0.21, k.mat('#ffffff', { map: ambulatoryTex(), rough: 0.7 }), AMB_X, YG + 2.85, ZF + 0.006, { parent: g })
  const gloom = k.mat('#161412', { rough: 1 })
  k.plane(1.3, 2.7, gloom, AMB_X, YG + 1.45, ZF - 0.45, { parent: g })
  k.plane(2.2, 3.9, gloom, ENTR_X, YG + 2.2, ZF - 0.45, { parent: g })
  k.bake(g)
  // крыша и трубы
  const r = k.group()
  const tin = tm(k, rep(roofTin('#5f6e6b'), 30, 4), { rough: 0.6, metal: 0.2 })
  const run = 6.5
  const roof = k.box(W + 0.8, 0.12, run, tin, 0, 0, 0, { parent: r })
  roof.geometry.translate(0, 0, -run / 2)
  roof.position.set(cx, YT + 0.25, ZF + 0.3)
  roof.rotation.x = 26 * D2R
  k.box(W, 2.6, 6.4, k.mat('#2a2622', { rough: 1 }), cx, YT, ZF - 4.0, { parent: r, cast: false })
  const brick = tm(k, plaster('#8a5a44', { worn: 0.8, key: 'stk-brick' }), { rough: 1 })
  for (const x of [-22, -6, 10]) {
    k.box(0.7, 2.6, 0.7, brick, x, YT + 1.4, -2.2, { parent: r })
    k.box(0.86, 0.14, 0.86, brick, x, YT + 4.0, -2.2, { parent: r })
  }
  k.bake(r)
}

/** Лестничная площадка за стеклянной дверью: пол, стены, марш вниз, перила, лампочка. */
function landing(k: Kit, M: Mats): void {
  const g = k.group()
  const x0 = XBL + T
  const x1 = XL - T
  const stoneF = tm(k, rep(plaster('#9a948a', { worn: 0.5, key: 'stk-landing' }), 1 / 2), { rough: 0.8 })
  slab(k, x0, x1, ZB, ZF - T, 0, 0.03, stoneF, g)
  slab(k, x0, x1, ZB, ZF - T, H - 0.03, 0.03, M.ceil, g, true)
  wallX(k, x0, x1, ZB + 0.026, 0.02, 0, H, M.wall, [], g, false)
  wallZ(k, x1 - 0.026, 0.02, ZB, ZF - T, 0, H, M.wall, [hole(GLASS_DOOR.z0, 0, GLASS_DOOR.z1 - GLASS_DOOR.z0, GLASS_DOOR.h)], g, false)
  wallZ(k, x0 + 0.006, 0.02, ZB, ZF - T, 0, H, M.wall, [], g, false)
  // марш вниз (уходит к задней стене) и чугунные перила
  for (let i = 0; i < 9; i++) k.box(1.6, 0.03, 0.3, stoneF, x0 + 1.1, -0.17 * (i + 1), -1.4 - i * 0.3, { parent: g })
  const iron = k.mat('#2a2826', { rough: 0.5, metal: 0.5 })
  rod(k, [x0 + 1.95, 0.95, -1.2], [x0 + 1.95, 0.95 - 1.53, -4.1], 0.025, iron, g, 6)
  for (let i = 0; i < 9; i++) rod(k, [x0 + 1.95, -0.17 * i, -1.3 - i * 0.3], [x0 + 1.95, 0.95 - 0.17 * i, -1.3 - i * 0.3], 0.01, iron, g, 5)
  k.bake(g)
}

// ───────────── улица и сад ─────────────

interface Garden {
  pins: THREE.Mesh[]
  bat: THREE.Mesh
  birds: THREE.Group[]
}

/** Дерево сада: ствол и шапка листвы из нескольких комьев. */
function tree(k: Kit, g: THREE.Object3D, x: number, z: number, h: number, bark: THREE.Material, leaf: THREE.Material, seed: number): void {
  k.cyl(0.12 * h * 0.1, 0.2 * h * 0.1, h * 0.55, bark, x, YG, z, { parent: g, seg: 7 })
  const n = 4
  for (let i = 0; i < n; i++) {
    const a = seed + i * 2.4
    const r = h * (0.18 + ((i * 37 + seed * 11) % 7) * 0.012)
    const m = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 2), leaf)
    m.position.set(x + Math.cos(a) * h * 0.1, YG + h * (0.62 + (i % 2) * 0.12), z + Math.sin(a) * h * 0.1)
    m.scale.set(1, 0.85, 1)
    m.castShadow = true
    m.receiveShadow = true
    g.add(m)
  }
}

function street(k: Kit): void {
  const g = k.group()
  const walk = tm(k, rep(plaster('#a8a090', { worn: 0.5, key: 'stk-walk' }), 1 / 2.5), { rough: 1 })
  const cobble = tm(k, rep(cobbleTex(), 1 / 1.6), { rough: 1 })
  const x0 = XBL - 16
  const x1 = XBR + 16
  slab(k, x0, x1, ZF, ZF + 4.5, YG, 0.2, walk, g)
  k.box(x1 - x0, 0.22, 0.25, k.mat('#8a8478', { rough: 0.9 }), (x0 + x1) / 2, YG - 0.12, ZF + 4.6, { parent: g, cast: false })
  slab(k, x0, x1, ZF + 4.72, ZF + 22, YG - 0.12, 0.2, cobble, g)
  // фонарь у подъезда
  const iron = k.mat('#2a2826', { rough: 0.5, metal: 0.4 })
  k.cyl(0.06, 0.09, 4.2, iron, ENTR_X + 4.0, YG, ZF + 4.0, { parent: g, seg: 8 })
  k.ball(0.22, k.mat('#e8e4d8', { rough: 0.3 }), ENTR_X + 4.0, YG + 4.35, ZF + 4.0, { parent: g, seg: 10 })
  k.bake(g)
}

function garden(k: Kit): Garden {
  const g = k.group()
  const grass = tm(k, rep(grassTex(), 1 / 4), { rough: 1 })
  slab(k, XBL - 30, XBR + 30, -80, ZF - 0.3, YG - 0.01, 0.2, grass, g)
  const sand = tm(k, rep(sandTex(), 1 / 3), { rough: 1 })
  // дорожки и площадка для городков
  slab(k, XBL, XBR, ZB - T - 3.2, ZB - T - 1.8, YG + 0.005, 0.02, sand, g)
  slab(k, GOROD.x - 9, GOROD.x + 5, GOROD.z - 3, GOROD.z + 7, YG + 0.005, 0.02, sand, g)
  const white = k.mat('#eeeae0', { rough: 0.9 })
  // «город» — квадрат два на два метра, и линия кона
  for (const [w, d, x, z] of [
    [2.0, 0.05, GOROD.x, GOROD.z - 1.0],
    [2.0, 0.05, GOROD.x, GOROD.z + 1.0],
    [0.05, 2.0, GOROD.x - 1.0, GOROD.z],
    [0.05, 2.0, GOROD.x + 1.0, GOROD.z],
    [4.0, 0.05, GOROD.x - 4.2, GOROD.z + 5.6],
  ])
    k.box(w, 0.012, d, white, x, YG + 0.025, z, { parent: g, cast: false })
  const bark = k.mat('#4a3a2c', { rough: 1 })
  const leaf = k.mat('#4a5a30', { rough: 0.95, flat: true })
  const leaf2 = k.mat('#5e6a38', { rough: 0.95, flat: true })
  const trees: [number, number, number][] = [
    [-17, -12.5, 10],
    [-26, -16, 11],
    [-10, -14.5, 9],
    [1.5, -12.8, 10.5],
    [8, -17.5, 11],
    [15, -12.6, 9.5],
    [22, -15.5, 10],
    [-20, -28, 12],
    [-6, -33, 12],
    [6, -30, 11],
    [18, -31, 12],
    [27, -9, 9],
    [26, 0.5, 8],
    [-35, -5, 10],
  ]
  trees.forEach(([x, z, h], i) => tree(k, g, x, z, h, bark, i % 2 ? leaf : leaf2, i * 1.7))
  // скамейки вдоль дорожки
  const benchM = k.mat('#5a4a36', { rough: 0.8 })
  for (const x of [-14, 6, 16]) {
    k.box(1.6, 0.05, 0.4, benchM, x, YG + 0.42, ZB - T - 3.6, { parent: g })
    k.box(1.6, 0.3, 0.05, benchM, x, YG + 0.5, ZB - T - 3.82, { parent: g })
    for (const s of [-1, 1]) k.box(0.05, 0.42, 0.4, benchM, x + s * 0.7, YG, ZB - T - 3.6, { parent: g })
  }
  k.bake(g)
  // рюхи-городки (живые: разлетаются от палки) и палка
  const birch = k.mat('#e6dcc4', { rough: 0.8 })
  const pins: THREE.Mesh[] = []
  const pinGeo = new THREE.CylinderGeometry(0.03, 0.03, 0.2, 8)
  pinGeo.translate(0, 0.1, 0)
  for (let i = 0; i < 5; i++) {
    const m = new THREE.Mesh(pinGeo, birch)
    m.castShadow = true
    k.root.add(m)
    pins.push(m)
  }
  const batGeo = new THREE.CylinderGeometry(0.025, 0.025, 0.8, 8)
  batGeo.rotateZ(Math.PI / 2)
  const bat = new THREE.Mesh(batGeo, birch)
  bat.castShadow = true
  k.root.add(bat)
  // воробьи
  const birdM = k.mat('#2e2620', { rough: 0.9 })
  const birds: THREE.Group[] = []
  for (let i = 0; i < 7; i++) {
    const b = new THREE.Group()
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), birdM)
    body.scale.set(0.8, 0.7, 1.3)
    b.add(body)
    for (const s of [-1, 1]) {
      const wing = new THREE.Mesh(new THREE.PlaneGeometry(0.14, 0.08), birdM)
      wing.position.set(s * 0.08, 0.02, 0)
      wing.rotation.y = s * 0.3
      ;(wing.material as THREE.Material).side = THREE.DoubleSide
      b.add(wing)
    }
    b.userData.seed = i * 1.37
    k.root.add(b)
    birds.push(b)
  }
  return { pins, bat, birds }
}

// ───────────── коридор ─────────────

interface Corridor {
  globes: THREE.MeshStandardMaterial
  edDoor: THREE.Group
}

function corridor(k: Kit, M: Mats, O: OfficeMats): Corridor {
  const g = k.group()
  slab(k, XL, XR, ZR, ZF - 0.01, 0, 0.03, M.lino, g)
  slab(k, XL, XR, ZR, ZF - 0.01, H - 0.03, 0.03, M.ceil, g, true)
  // торцы коридора: слева — стеклянная дверь на лестницу, справа — окно
  const dz0 = GLASS_DOOR.z0
  const dz1 = GLASS_DOOR.z1
  wallZ(k, XL + 0.006, 0.02, ZR, ZF - 0.01, 0, H, M.wall, [hole(dz0, 0, dz1 - dz0, GLASS_DOOR.h)], g, false)
  const wz0 = END_WIN.z - END_WIN.w / 2
  wallZ(k, XR - 0.026, 0.02, ZR, ZF - 0.01, 0, H, M.wall, [hole(wz0, WIN.y0, END_WIN.w, WIN.h)], g, false)
  // масляные панели и плинтус по торцам (с проёмами)
  const panelZ = (x: number, z0: number, z1: number, h: number) => {
    if (z1 - z0 < 0.05) return
    k.box(0.012, h, z1 - z0, M.dado, x, 0, (z0 + z1) / 2, { parent: g, cast: false })
    k.box(0.03, 0.14, z1 - z0, M.base, x, 0, (z0 + z1) / 2, { parent: g, cast: false })
  }
  panelZ(XL + 0.032, ZR + 0.01, dz0 - 0.06, 0.86)
  panelZ(XL + 0.032, dz1 + 0.06, ZF - 0.02, 0.86)
  panelZ(XR - 0.032, ZR + 0.01, ZF - 0.02, 0.86)
  // балка вдоль линии комнат, пилястры — торцы перегородок, пороги
  k.box(XR - XL, 0.3, 0.3, M.beam, (XL + XR) / 2, H - 0.3, ZR, { parent: g })
  for (const xb of PARTS) k.box(TP + 0.1, H - 0.3, 0.06, M.trim, xb + TP / 2, 0, ZR + 0.03, { parent: g })
  for (const id of ROOM_IDS) {
    const r = RM[id]
    k.box(r.x1 - r.x0 - 0.02, 0.016, 0.12, M.oak, mid(r), 0, ZR, { parent: g, cast: false })
  }
  // таблички комнат на балке
  for (const id of ROOM_IDS) {
    const r = RM[id]
    const pw = Math.min(1.9, r.name.length * 0.085 + 0.4)
    k.plane(pw, 0.22, k.mat('#ffffff', { map: plateTex(id, r.name, Math.round(pw * 320), 112), rough: 0.35 }), mid(r), H - 0.16, ZR + 0.156, { parent: g })
  }
  // вывеска над коридором у стеклянной двери
  const sign = k.group(XL + 1.9, H - 0.42, END_WIN.z + 0.2, { parent: g })
  k.box(2.3, 0.44, 0.04, k.mat('#2a2420', { rough: 0.6 }), 0, -0.22, -0.02, { parent: sign })
  k.plane(2.2, 0.38, k.mat('#ffffff', { map: stanokSignTex(), rough: 0.6 }), 0, 0, 0.004, { parent: sign })
  for (const s of [-1, 1]) rod(k, [s * 0.9, 0.2, -0.02], [s * 0.9, 0.42, -0.02], 0.006, O.iron, sign, 5)
  // трафаретные «указующие персты» на торце у двери
  const finger = new THREE.MeshStandardMaterial({ map: fingerTex(), transparent: true, alphaTest: 0.3, roughness: 0.9 })
  const f1 = k.plane(0.5, 0.19, finger, XL + 0.034, 1.55, ZR + 0.2, { parent: g, ry: 90 })
  f1.scale.x = -1
  // плафоны
  const globes = k.mat('#f2eee2', { rough: 0.25, emissive: '#ffe6b0', emissiveIntensity: 0 })
  for (let x = XL + 3.2; x < XR - 1; x += 6.6) {
    rod(k, [x, H - 0.03, END_WIN.z + 0.25], [x, H - 0.45, END_WIN.z + 0.25], 0.01, O.iron, g, 5)
    k.ball(0.17, globes, x, H - 0.6, END_WIN.z + 0.25, { parent: g, seg: 14, cast: false })
  }
  k.bake(g)
  // урны у торцов перегородок
  const urnAt: Place[] = [RM.art.x1, RM.sek.x1, RM.exp.x1].map((x) => ({ x: x + TP / 2, z: ZR + 0.32 }))
  stamp(k, 'urn', urnTpl(O), urnAt, k.root)
  // стеклянная дверь на лестницу — две створки
  const glassDoor = k.group(XL - T / 2, 0, (dz0 + dz1) / 2)
  const oakDoor = k.mat('#4a3424', { rough: 0.55 })
  const leafW = (dz1 - dz0) / 2
  for (const s of [-1, 1]) {
    const lf = k.group(0, 0, s * leafW / 2, { parent: glassDoor })
    k.box(0.05, 0.12, leafW - 0.02, oakDoor, 0, 0, 0, { parent: lf })
    k.box(0.05, 0.1, leafW - 0.02, oakDoor, 0, GLASS_DOOR.h - 0.12, 0, { parent: lf })
    k.box(0.05, 0.6, leafW - 0.02, oakDoor, 0, 0.1, 0, { parent: lf })
    for (const e of [-1, 1]) k.box(0.05, GLASS_DOOR.h - 0.02, 0.06, oakDoor, 0, 0, e * (leafW / 2 - 0.04), { parent: lf })
    k.box(0.05, 0.05, leafW - 0.02, oakDoor, 0, 1.75, 0, { parent: lf })
    const gl = k.plane(leafW - 0.1, GLASS_DOOR.h - 0.84, M.glass, 0, 0.72 + (GLASS_DOOR.h - 0.84) / 2, 0, { parent: lf, ry: 90 })
    gl.renderOrder = 2
    k.cyl(0.012, 0.012, 0.3, O.brass, 0.05, 0.95, -s * (leafW / 2 - 0.12), { parent: lf, seg: 6 })
  }
  // окно в конце коридора и окно машинного бюро
  cutSashZ(k, XR + T / 2, END_WIN.z, WIN.y0, END_WIN.w, WIN.h, T, M.frame, M.glass, k.root)
  cutSashZ(k, XR + T / 2, MASH_WIN.z, WIN.y0, MASH_WIN.w, WIN.h, T, M.frame, M.glass, k.root)
  // стеклянная перегородка кабинета редактора с дверью на американском замке
  const edDoor = editorFront(k, O)
  return { globes, edDoor }
}

/** Стеклянная перегородка кабинета редактора: рамы, переплёт, стекло и дверь (американский замок изнутри). */
function editorFront(k: Kit, O: OfficeMats): THREE.Group {
  const g = k.group()
  const r = RM.red
  const z = ZR - 0.02
  const fr = k.mat('#4a3424', { rough: 0.55 })
  const glass = new THREE.MeshStandardMaterial({ color: '#dce6e4', roughness: 0.05, metalness: 0.2, transparent: true, opacity: 0.07, depthWrite: false })
  const top = H - 0.3
  const posts = [r.x0 + 0.025, ED_DOOR.x0 - 0.025, ED_DOOR.x1 + 0.025, r.x1 - 0.025]
  for (const x of posts) k.box(0.045, top, 0.06, fr, x, 0, z, { parent: g })
  k.box(r.x1 - r.x0, 0.12, 0.06, fr, mid(r), 0, z, { parent: g })
  k.box(ED_DOOR.x1 - ED_DOOR.x0 + 0.1, 0.05, 0.06, fr, (ED_DOOR.x0 + ED_DOOR.x1) / 2, 2.52, z, { parent: g })
  k.bake(g)
  const pane = (a: number, b: number, y0: number, y1: number) => (k.plane(b - a, y1 - y0, glass, (a + b) / 2, (y0 + y1) / 2, z, { parent: k.root }).renderOrder = 2)
  pane(r.x0 + 0.05, ED_DOOR.x0 - 0.05, 0.12, top)
  pane(ED_DOOR.x0, ED_DOOR.x1, 2.57, top)
  pane(ED_DOOR.x1 + 0.05, r.x1 - 0.05, 0.12, top)
  // дверь на петлях у правого косяка: открывается внутрь кабинета
  const door = k.group(ED_DOOR.x1, 0, z)
  const dw = ED_DOOR.x1 - ED_DOOR.x0
  const leaf = k.group(-dw / 2, 0, 0, { parent: door })
  k.box(dw, 0.12, 0.05, fr, 0, 0.02, 0, { parent: leaf })
  k.box(dw, 0.1, 0.05, fr, 0, 2.38, 0, { parent: leaf })
  k.box(dw, 0.75, 0.05, fr, 0, 0.12, 0, { parent: leaf })
  for (const s of [-1, 1]) k.box(0.07, 2.46, 0.05, fr, s * (dw / 2 - 0.035), 0.02, 0, { parent: leaf })
  const gl = k.plane(dw - 0.14, 1.5, glass, 0, 0.87 + 0.75, 0, { parent: leaf })
  gl.renderOrder = 2
  // американский замок: латунная коробка изнутри, цилиндр снаружи, ручка
  k.box(0.09, 0.12, 0.035, O.brass, -dw / 2 + 0.11, 1.0, -0.042, { parent: leaf })
  k.cyl(0.018, 0.018, 0.02, O.brass, -dw / 2 + 0.11, 1.06, 0.035, { parent: leaf, rx: 90, seg: 10 })
  k.ball(0.028, O.brass, -dw / 2 + 0.11, 0.95, 0.05, { parent: leaf, seg: 8 })
  return door
}

// ───────────── комнаты ─────────────

/** Отделка комнаты (обшивка, пол, потолок, панели, плинтус, карниз) и окна в сад. */
function finish(k: Kit, M: Mats, id: RoomId, g: THREE.Object3D, floor = M.floor): void {
  const r = RM[id]
  const back = r.win.map((x) => hole(x - WIN.w / 2, WIN.y0, WIN.w, WIN.h))
  const right = id === 'mash' ? [hole(MASH_WIN.z - MASH_WIN.w / 2, WIN.y0, MASH_WIN.w, WIN.h)] : []
  cutRoom(k, { x0: r.x0, x1: r.x1, y0: 0, y1: H, zb: ZB, zf: ZR, wall: M.wall, floor, ceil: M.ceil, back, right, dado: { h: 0.86, m: M.dado }, trim: M.trim, base: M.base }, g)
}

/** Подвесная лампа под жестяным абажуром (горит вечером). */
function pendant(k: Kit, O: OfficeMats, g: THREE.Object3D, x: number, z: number, shade: THREE.Material, drop = 1.1): void {
  rod(k, [x, H - 0.03, z], [x, H - drop, z], 0.006, O.black, g, 4)
  k.cyl(0.05, 0.24, 0.16, shade, x, H - drop - 0.14, z, { parent: g, seg: 14 })
}

/** Газета, листок, фотография — плашка на столе (чуть выше столешницы). */
function sheet(k: Kit, g: THREE.Object3D, m: THREE.Material, w: number, d: number, x: number, y: number, z: number, turn = 0, tilt = 0): THREE.Mesh {
  const p = k.plane(w, d, m, x, y + 0.004, z, { parent: g, rx: -90 + tilt })
  p.rotation.z = turn * D2R
  p.receiveShadow = true
  return p
}

interface Props {
  maket: THREE.CanvasTexture
  peredovaya: THREE.CanvasTexture
  cartoon: THREE.CanvasTexture
  list: THREE.CanvasTexture
  hands: { hour: THREE.Object3D; minute: THREE.Object3D }
  edChair: GambsParts & { group: THREE.Group }
  edArm: THREE.InstancedMesh[]
  packard: THREE.Group
  bonds: THREE.Group
  deskList: THREE.Mesh
  receiver: THREE.Object3D
  /** Гл. XXVI: трубка на рычаге телефона редактора; развёрнутый «Станок» на его столе. */
  edPhoneRecv: THREE.Object3D[]
  deskGazeta: THREE.Mesh
  smoke: THREE.Sprite[]
  /** Гл. XXVIII: портрет Ньютона и книги, заметка на столе. */
  newton: THREE.Group
  clipDesk: THREE.Mesh
  clipM: THREE.MeshStandardMaterial
  /** Гл. XXIX: вырезка в траурной кайме на стене хроники, раскрытый том Брокгауза на столе, переплёт тома. */
  kajma: THREE.Group
  tom: THREE.Group
  tomCover: THREE.MeshStandardMaterial
}

function rooms(k: Kit, M: Mats, O: OfficeMats): Props {
  const S = k.group() // неподвижное — сольётся
  const I = k.root // копии (InstancedMesh) — не сливать
  for (const id of ROOM_IDS) finish(k, M, id, S, id === 'red' ? M.parquet : M.floor)
  stamp(k, 'stk-bwin', bwinTpl(M), ROOM_IDS.flatMap((id) => RM[id].win.map((x) => ({ x, y: WIN.y0, z: ZB }))), I)

  const paperM = (t: THREE.Texture, rough = 0.85) => k.mat('#ffffff', { map: t, rough })
  const gazeta = paperM(gazetaTex())
  const stack = stackTpl(O)
  const shadeGreen = k.mat('#3e5a44', { rough: 0.5 })
  const shadeTin = k.mat('#d8d2c2', { rough: 0.45 })

  // ── столы и стулья по всем комнатам ──
  stamp(k, 'desk14', deskTpl(O), [
    { x: DESK_A.x, z: DESK_A.z, turn: DESK_A.turn },
    { x: DESK_B.x, z: DESK_B.z, turn: DESK_B.turn },
    { x: D1.x, z: D1.z },
    { x: SCHET_DESK.x, z: SCHET_DESK.z },
  ], I)
  stamp(k, 'desk16', deskTpl(O, 1.6, 0.85), [{ x: SEK_DESK.x, z: SEK_DESK.z }, { x: ED_DESK.x, z: ED_DESK.z }], I)
  stamp(k, 'desk11', deskTpl(O, 1.1, 0.65), [{ x: STARSH_DESK.x, z: STARSH_DESK.z }], I)
  stamp(k, 'ttype', tableTpl(O, 0.9, 0.6, 0.72), TYPE_T.map(([x, z]) => ({ x, z })), I)
  stamp(k, 'tpasha', tableTpl(O, 0.9, 0.55, 0.74), [{ x: PASHA_T.x, z: PASHA_T.z }], I)
  stamp(k, 'tlong', tableTpl(O, 2.2, 0.9), [{ x: ART_TABLE.x, z: ART_TABLE.z }], I)
  stamp(k, 't16', tableTpl(O, 1.6, 0.9), [{ x: R1.x, z: R1.z }, { x: R2.x, z: R2.z }], I)
  stamp(k, 't20', tableTpl(O, 2.0, 0.85), [{ x: R3.x, z: R3.z }, { x: PACK_TABLE.x, z: PACK_TABLE.z }], I)
  stamp(k, 't12', tableTpl(O, 1.2, 0.7), [{ x: D2.x, z: D2.z, turn: D2.turn }], I)
  stamp(k, 'tmest', tableTpl(O, 1.8, 0.9, 0.76, M.kumach), [{ x: mid(RM.mest), z: -3.2 }], I)
  stamp(k, 'draft', draftTpl(O), [{ x: DRAFT.x, z: DRAFT.z }], I)
  // стулья: у каждого стола сидящему — свой
  const chairAt = (x: number, z: number, turn: number, dist = 0.62): Place => {
    const [cx, cz] = behind(x, z, turn, dist)
    return { x: cx, z: cz, turn }
  }
  const bent: Place[] = [
    chairAt(DESK_A.x, DESK_A.z, DESK_A.turn),
    chairAt(DESK_B.x, DESK_B.z, DESK_B.turn),
    chairAt(D1.x, D1.z, 0),
    chairAt(D2.x, D2.z, D2.turn),
    ...TYPE_T.map(([x, z]) => chairAt(x, z, 0, 0.55)),
    chairAt(PASHA_T.x, PASHA_T.z, 0, 0.57),
    { x: DRAFT.x, z: DRAFT.z - 0.75, turn: 0 },
    { x: ART_TABLE.x - 0.6, z: ART_TABLE.z - 0.75, turn: 0 },
    { x: ART_TABLE.x + 0.6, z: ART_TABLE.z - 0.75, turn: 0 },
    { x: ART_TABLE.x - 1.4, z: ART_TABLE.z, turn: 90 },
    { x: ART_TABLE.x + 1.4, z: ART_TABLE.z - 0.1, turn: -90 },
    chairAt(R1.x, R1.z, 0, 0.72),
    chairAt(R2.x, R2.z, 0, 0.72),
    // гости редактора
    ...GUESTS.map(([x, z, turn]) => ({ x, z, turn })),
    // местком: вокруг стола
    { x: mid(RM.mest) - 0.55, z: -2.45, turn: 180 },
    { x: mid(RM.mest) + 0.55, z: -2.45, turn: 180 },
    { x: mid(RM.mest) - 0.55, z: -3.95, turn: 0 },
    { x: mid(RM.mest) + 0.55, z: -3.95, turn: 0 },
    { x: mid(RM.mest) - 1.2, z: -3.2, turn: 90 },
    // у барьера конторы — для посетителей
    { x: 5.6, z: -0.95, turn: -90 },
  ]
  stamp(k, 'bent', bentChairTpl(O), bent, I)
  stamp(k, 'arm', armChairTpl(O), [{ x: SEK_SIT[0], z: SEK_SIT[1], turn: 0 }, chairAt(SCHET_DESK.x, SCHET_DESK.z, 0), chairAt(STARSH_DESK.x, STARSH_DESK.z, 0, 0.6)], I)
  // кресло редактора — пока не принесли стул с аукциона
  const edArm = stamp(k, 'arm-ed', armChairTpl(O), [{ x: ED_CHAIR[0], z: ED_CHAIR[1], turn: ED_TURN }], I)
  // машинки, телефоны, чернильные приборы, счёты
  const typeAt: Place[] = TYPE_T.map(([x, z]) => ({ x, z: z - 0.05, y: 0.72 }))
  typeAt.push({ x: D1.x + 0.35, z: D1.z - 0.05, y: 0.77 })
  stamp(k, 'typewriter', typewriterTpl(O), typeAt, I)
  stamp(k, 'phone', phoneTpl(O), [
    { x: SEK_DESK.x + 0.65, z: SEK_DESK.z - 0.2, y: 0.77, turn: 200 },
    { x: D1.x - 0.5, z: D1.z - 0.15, y: 0.77, turn: 190 },
  ], I)
  // телефон редактора — своими сетками: трубку (две последние детали) он берёт в руку (гл. XXVI)
  const edPhone = k.group(ED_DESK.x - 0.62, 0.77, ED_DESK.z - 0.18, { ry: 160 })
  phoneTpl(O)(edPhone, k)
  const edPhoneRecv = edPhone.children.slice(-2)
  stamp(k, 'inkstand', inkstandTpl(O), [
    { x: SEK_DESK.x - 0.05, z: SEK_DESK.z - 0.28, y: 0.77, turn: 180 },
    { x: ED_DESK.x, z: ED_DESK.z - 0.25, y: 0.77, turn: 180 },
    { x: SCHET_DESK.x - 0.4, z: SCHET_DESK.z - 0.2, y: 0.77, turn: 180 },
  ], I)
  stamp(k, 'abacus', abacusTpl(O), [{ x: SCHET_DESK.x + 0.1, z: SCHET_DESK.z - 0.05, y: 0.77, turn: 180 }], I)
  // стопки бумаг на столах
  stamp(k, 'stack', stack, [
    { x: SEK_DESK.x - 0.6, z: SEK_DESK.z + 0.15, y: 0.77, turn: 8 },
    { x: DESK_A.x, z: DESK_A.z + 0.35, y: 0.77, turn: 80 },
    { x: DESK_B.x, z: DESK_B.z - 0.4, y: 0.77, turn: -70 },
    { x: ED_DESK.x + 0.55, z: ED_DESK.z, y: 0.77, turn: -10 },
    { x: D1.x - 0.3, z: D1.z + 0.1, y: 0.77, turn: 15 },
    { x: D2.x, z: D2.z + 0.3, y: 0.76, turn: 100 },
    { x: STARSH_DESK.x - 0.3, z: STARSH_DESK.z, y: 0.77, turn: 4 },
    { x: STARSH_DESK.x + 0.25, z: STARSH_DESK.z + 0.05, y: 0.77, turn: -12, s: [1, 2.2, 1] },
    { x: PASHA_T.x + 0.2, z: PASHA_T.z, y: 0.74, turn: 20 },
    { x: SCHET_DESK.x + 0.5, z: SCHET_DESK.z + 0.1, y: 0.77, turn: -6 },
    ...TYPE_T.map(([x, z], i) => ({ x: x + 0.3, z: z + 0.12, y: 0.72, turn: i * 17, s: 0.8 })),
  ], I)
  // стеллажи с папками и подшивками
  stamp(k, 'shelf', shelfTpl(O), [
    { x: RM.sek.x0 + 0.24, z: -4.85, turn: 90 },
    { x: RM.red.x0 + 0.24, z: -2.2, turn: 90 },
    { x: RM.rep.x0 + 0.24, z: -4.6, turn: 90 },
    { x: RM.kont.x0 + 0.24, z: -4.7, turn: 90 },
    { x: RM.exp.x0 + 0.24, z: -4.6, turn: 90 },
    { x: RM.rab.x1 - 0.24, z: -4.5, turn: -90 },
  ], I)
  stamp(k, 'coat', coatRackTpl(O), [
    { x: RM.sek.x0 + 0.4, z: -0.95 },
    { x: RM.rep.x1 - 0.4, z: -0.95, turn: 40 },
    { x: RM.kont.x1 - 0.4, z: -4.9 },
  ], I)
  stamp(k, 'safe', safeTpl(O), [{ x: RM.kont.x1 - 0.5, z: -5.55, turn: -15 }], I)

  // ── секретариат ──
  const maketState = { v: '' as MaketState }
  const maket = textTex('stk-maket', 1024, 720, (ctx, w, h) => maketDraw(maketState.v)(ctx, w, h))
  maket.userData.state = maketState
  sheet(k, S, paperM(maket, 0.9), 0.62, 0.44, SEK_DESK.x - 0.2, 0.777, SEK_DESK.z + 0.05, -4)
  const peredState = { v: false }
  const peredovaya = textTex('stk-peredovaya', 256, 768, (ctx, w, h) => peredovayaDraw(peredState.v)(ctx, w, h))
  peredovaya.userData.state = peredState
  sheet(k, S, paperM(peredovaya, 0.9), 0.17, 0.5, SEK_DESK.x + 0.38, 0.783, SEK_DESK.z + 0.02, 6)
  // гранки на гвозде, подшивки, плакат «Друг детей», газета на стене
  picture(k, gazetaTex(), 0.55, 0.74, RM.sek.x0 + 0.05, 2.25, -2.6, M.base, S, 90)
  picture(k, drugTex(), 0.5, 0.7, RM.sek.x1 - 0.05, 2.05, -2.6, M.base, S, -90)
  for (let i = 0; i < 4; i++) {
    const p = k.plane(0.16, 0.62 - i * 0.05, paperM(peredovaya, 0.9), -5.0 + i * 0.03, 1.95 - i * 0.02, ZB + 0.045 + i * 0.006, { parent: S })
    p.rotation.z = (i - 1.5) * 0.04
  }
  // корзина для бумаг
  k.cyl(0.17, 0.13, 0.36, k.mat('#6a5a3a', { rough: 0.9 }), SEK_DESK.x + 1.05, 0, SEK_DESK.z - 0.2, { parent: S, seg: 12 })
  for (let i = 0; i < 5; i++) k.ball(0.06, O.paper, SEK_DESK.x + 1.05 + Math.sin(i * 2) * 0.08, 0.36 + (i % 2) * 0.03, SEK_DESK.z - 0.2 + Math.cos(i * 2) * 0.08, { parent: S, seg: 6 })
  // подстаканник с чаем
  k.cyl(0.035, 0.03, 0.1, O.paper, SEK_DESK.x + 0.3, 0.77, SEK_DESK.z - 0.28, { parent: S, seg: 10 })
  k.cyl(0.04, 0.035, 0.05, O.brass, SEK_DESK.x + 0.3, 0.77, SEK_DESK.z - 0.28, { parent: S, seg: 10 })
  // стенной телефон: ящик, звонки, рычаг, трубка на крючке
  const ph = k.group(WALL_PHONE[0], WALL_PHONE[1], WALL_PHONE[2], { ry: -90 })
  k.box(0.24, 0.36, 0.11, O.wood, 0, 0, 0, { parent: ph })
  for (const s of [-1, 1]) k.ball(0.04, O.brass, s * 0.055, 0.4, 0.04, { parent: ph, seg: 8, scale: [1, 0.6, 1] })
  k.box(0.02, 0.08, 0.02, O.black, 0.13, 0.12, 0.04, { parent: ph })
  k.cyl(0.03, 0.012, 0.12, O.black, 0, 0.2, 0.1, { parent: ph, rx: 80, seg: 10 })
  const receiver = k.group(-0.15, 0.14, 0.06, { parent: ph })
  k.cyl(0.012, 0.012, 0.14, O.black, 0, 0, 0, { parent: receiver, seg: 8 })
  k.cyl(0.026, 0.013, 0.04, O.black, 0, -0.03, 0, { parent: receiver, seg: 10 })
  // часы на задней стене
  const clk = k.group(CLOCK[0], CLOCK[1], CLOCK[2])
  k.cyl(0.24, 0.24, 0.06, O.woodD, 0, 0, 0, { parent: clk, rx: 90, seg: 24 })
  const face = new THREE.Mesh(new THREE.CircleGeometry(0.2, 28), paperM(clockFaceTex(), 0.6))
  face.position.set(0, 0, 0.066)
  clk.add(face)
  const hour = k.group(0, 0, 0.072, { parent: clk })
  k.box(0.018, 0.12, 0.004, O.black, 0, 0, 0, { parent: hour, cast: false })
  const minute = k.group(0, 0, 0.078, { parent: clk })
  k.box(0.012, 0.17, 0.004, O.black, 0, 0, 0, { parent: minute, cast: false })
  // окно секретариата: глубокий подоконник
  // (cutSash уже поставил подоконник — «Суд и быт» сидит на нём спиной к саду)

  // «паккард» на столе у стариков — видение Авдотьева
  const packard = toyPackard(k, DESK_A.x, 0.77, DESK_A.z - 0.05)
  // ── кабинет редактора ──
  // гл. XXVI: развёрнутый «Станок» с заметкой в отделе «Что случилось за день» — Остап кладёт его перед редактором
  const deskGazeta = sheet(k, k.root, paperM(stanokPageTex(), 0.9), GZ.w, GZ.h, GZ.x, 0.775, GZ.z, GZ.turn)
  deskGazeta.visible = false
  ensureDrawn(chintz())
  const edChair = gambsChair(k, ED_CHAIR[0], ED_CHAIR[1], ED_TURN, { mats: chairMats(k), ripped: true })
  bigPen(k)
  const rug = k.box(3.6, 0.01, 2.6, tm(k, rugTex(), { rough: 0.95 }), -11.9, 0, -3.1, { parent: S, cast: false })
  rug.receiveShadow = true
  picture(k, photoTex(0), 0.5, 0.62, -13.25, 2.25, ZB + 0.05, k.mat('#6a4a22', { rough: 0.4, metal: 0.4 }), S)
  // кожаный диван у правой стены
  const sofa = k.group(RM.red.x1 - 0.45, 0, -3.1, { parent: S, ry: -90 })
  soft(k, 1.9, 0.42, 0.75, 0.08, O.leather, 0, 0.0, 0, sofa)
  soft(k, 1.9, 0.5, 0.2, 0.08, O.leather, 0, 0.4, -0.3, sofa)
  for (const s of [-1, 1]) soft(k, 0.2, 0.3, 0.75, 0.06, O.leather, s * 0.95, 0.38, 0, sofa)
  pendant(k, O, S, ED_DESK.x, ED_DESK.z, shadeGreen, 1.2)
  // ── художественный отдел ──
  const cartState = { v: '' as CartoonStage }
  const cartoon = textTex('stk-cartoon', 768, 576, (ctx, w, h) => cartoonDraw(cartState.v)(ctx, w, h))
  cartoon.userData.state = cartState
  {
    const board = k.group(DRAFT.x, 0.875, DRAFT.z, { parent: S, rx: -16 })
    k.plane(0.62, 0.465, paperM(cartoon, 0.9), 0, 0.006, 0, { parent: board, rx: -90, rz: 180 })
  }
  // на длинном столе: журналы, ножницы, баночки с тушью и белилами, фотографии, ножички «Жиллет»
  const mags = [0, 1, 2].map((i) => paperM(magTex(i as 0 | 1 | 2)))
  sheet(k, S, mags[0], 0.24, 0.32, ART_TABLE.x - 0.75, 0.76, ART_TABLE.z + 0.18, 12)
  sheet(k, S, mags[1], 0.24, 0.32, ART_TABLE.x - 0.45, 0.762, ART_TABLE.z + 0.22, -8)
  sheet(k, S, mags[2], 0.24, 0.32, ART_TABLE.x + 0.85, 0.76, ART_TABLE.z + 0.2, 25)
  const photos = [0, 1].map((i) => paperM(photoTex(i as 0 | 1)))
  sheet(k, S, photos[0], 0.16, 0.2, ART_TABLE.x - 0.6, 0.76, ART_TABLE.z - 0.2, 4)
  sheet(k, S, photos[1], 0.16, 0.2, ART_TABLE.x + 0.6, 0.76, ART_TABLE.z - 0.22, -6)
  sheet(k, S, photos[0], 0.16, 0.2, ART_TABLE.x - 1.0, 0.76, ART_TABLE.z, 85)
  sheet(k, S, photos[1], 0.16, 0.2, ART_TABLE.x + 1.0, 0.76, ART_TABLE.z + 0.05, -80)
  const ink = k.mat('#141210', { rough: 0.2 })
  const white = k.mat('#f2eee4', { rough: 0.5 })
  for (let i = 0; i < 6; i++) {
    const x = ART_TABLE.x - 0.2 + (i % 3) * 0.12
    const z = ART_TABLE.z + 0.25 + Math.floor(i / 3) * 0.1
    k.cyl(0.03, 0.03, 0.06, O.paper, x, 0.76, z, { parent: S, seg: 10 })
    k.cyl(0.032, 0.032, 0.015, i % 2 ? white : ink, x, 0.82, z, { parent: S, seg: 10 })
  }
  // большие ножницы
  const sc = k.group(ART_TABLE.x + 0.3, 0.765, ART_TABLE.z + 0.28, { parent: S, ry: 30 })
  for (const s of [-1, 1]) {
    k.box(0.32, 0.004, 0.02, O.steel, 0.08, 0, s * 0.012, { parent: sc, ry: s * 8 })
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.028, 0.006, 5, 12), O.black)
    ring.rotation.x = Math.PI / 2
    ring.position.set(-0.12, 0.004, s * 0.03)
    sc.add(ring)
  }
  // бритвенные ножички «Жиллет» и кисточки
  for (let i = 0; i < 3; i++) k.box(0.04, 0.002, 0.022, O.steel, ART_TABLE.x - 0.3 + i * 0.5, 0.76, ART_TABLE.z - 0.05, { parent: S, ry: i * 40 })
  for (let i = 0; i < 3; i++) rod(k, [ART_TABLE.x + 0.1 + i * 0.05, 0.765, ART_TABLE.z - 0.3], [ART_TABLE.x + 0.25 + i * 0.05, 0.775, ART_TABLE.z - 0.1], 0.004, O.bent, S, 4)
  // обрезки фотографий на полу: «чье-то плечо, чьи-то ноги и кусочки пейзажа»
  const scraps = (['shoulder', 'legs', 'land', 'river'] as const).map((s) => paperM(scrapTex(s)))
  const scrapAt: [number, number, number, number][] = [
    [-18.6, -2.2, 0, 20],
    [-18.1, -1.85, 1, -35],
    [-19.2, -1.75, 2, 60],
    [-17.8, -2.45, 3, -10],
    [-19.6, -2.35, 0, 140],
    [-18.85, -1.45, 2, -70],
    [-17.4, -1.7, 1, 100],
    [-19.95, -1.95, 3, 30],
  ]
  for (const [x, z, n, a] of scrapAt) sheet(k, S, scraps[n], 0.13, 0.1, x, 0.012, z, a)
  // по стенам — приколотые наброски и журнальные листы
  for (let i = 0; i < 5; i++) {
    const p = k.plane(0.3, 0.4, i % 2 ? mags[i % 3] : paperM(cartoon, 0.9), RM.art.x0 + 0.04, 1.6 + (i % 2) * 0.5, -1.4 - i * 0.65, { parent: S, ry: 90 })
    p.rotation.z = (i % 3) * 0.03
  }
  pendant(k, O, S, ART_TABLE.x, ART_TABLE.z, shadeTin)
  pendant(k, O, S, DRAFT.x, DRAFT.z, shadeTin)
  // ── хроника · фельетон ──
  sheet(k, S, gazeta, 0.38, 0.5, D1.x + 0.15, 0.778, D1.z + 0.1, 70)
  picture(k, gazetaTex(), 0.5, 0.68, RM.rep.x1 - 0.05, 2.0, -2.9, M.base, S, -90)
  const bonds = k.group(D2.x - 0.12, 0.765, D2.z + 0.18)
  sheet(k, bonds, paperM(bondTex()), 0.22, 0.15, 0, 0, 0, 8)
  sheet(k, bonds, paperM(bondTex()), 0.22, 0.15, 0.04, 0.004, 0.05, -10)
  const listState = { v: false }
  const list = textTex('stk-list', 256, 360, (ctx, w, h) => listDraw(listState.v)(ctx, w, h))
  list.userData.state = listState
  const deskList = sheet(k, k.root, paperM(list, 0.9), 0.21, 0.3, D2.x + 0.12, 0.765, D2.z - 0.22, 6)
  pendant(k, O, S, D1.x, D1.z, shadeGreen, 1.2)
  // гл. XXVIII: к двухсотлетию Ньютона — портрет над столом и книги; заметка «Попал под лошадь»
  const newton = k.group()
  picture(k, newtonTex(), 0.46, 0.58, -1.85, 2.3, ZB + 0.05, k.mat('#6a4a22', { rough: 0.4, metal: 0.4 }), newton)
  const bookM = [k.mat('#5a2e24', { rough: 0.7 }), k.mat('#2e3a4a', { rough: 0.7 }), k.mat('#4a4430', { rough: 0.7 })]
  for (let i = 0; i < 3; i++) k.box(0.24 - i * 0.02, 0.045, 0.17 - i * 0.01, bookM[i], D1.x - 0.3 + i * 0.01, 0.842 + i * 0.045, D1.z + 0.1, { parent: newton, ry: 6 - i * 9 })
  const clipM = k.mat('#ffffff', { map: clipTex(), rough: 0.9, side: THREE.DoubleSide })
  const clipDesk = sheet(k, k.root, clipM, 0.2, 0.15, D1.x - 0.2, 0.775, D1.z - 0.18, 8)
  // ── контора: барьер с кассовым окошком ──
  const bw = BARRIER.x1 - BARRIER.x0
  k.box(bw, 1.0, 0.06, O.wood, (BARRIER.x0 + BARRIER.x1) / 2, 0, BARRIER.z, { parent: S })
  k.box(bw + 0.04, 0.04, 0.34, O.woodD, (BARRIER.x0 + BARRIER.x1) / 2, 1.0, BARRIER.z + 0.08, { parent: S })
  const grille = k.group(3.4, 1.04, BARRIER.z, { parent: S })
  k.box(0.9, 0.9, 0.04, O.woodD, 0, 0, 0, { parent: grille })
  for (let i = 0; i < 7; i++) rod(k, [-0.36 + i * 0.12, 0.25, 0.03], [-0.36 + i * 0.12, 0.85, 0.03], 0.005, O.brass, grille, 4)
  k.plane(0.34, 0.3, k.mat('#1a1614', { rough: 0.6 }), 0, 0.1 + 0.15, 0.025, { parent: grille })
  k.plane(0.8, 0.12, k.mat('#ffffff', { map: plateTex('obyav', 'ПРИЕМ ОБЪЯВЛЕНИЙ', 512, 80), rough: 0.4 }), 2.25, 0.78, BARRIER.z + 0.035, { parent: S })
  pendant(k, O, S, SCHET_DESK.x, SCHET_DESK.z, shadeGreen, 1.2)
  // ── экспедиция: пачки газет на полу и на столе, весы ──
  const pack = paperPackTpl(O)
  const packs: Place[] = []
  for (let i = 0; i < 4; i++) packs.push({ x: 7.05, z: -1.6 + (i % 2) * 0.05, y: i * 0.22, turn: (i % 2) * 6 })
  for (let i = 0; i < 3; i++) packs.push({ x: 9.45, z: -1.35, y: i * 0.22, turn: 90 + i * 4 })
  for (let i = 0; i < 2; i++) packs.push({ x: 9.4, z: -5.2, y: i * 0.22, turn: i * 5 })
  packs.push({ x: PACK_TABLE.x - 0.5, z: PACK_TABLE.z + 0.05, y: 0.76, turn: 3 }, { x: PACK_TABLE.x + 0.5, z: PACK_TABLE.z, y: 0.76, turn: -4 }, { x: PACK_TABLE.x + 0.48, z: PACK_TABLE.z + 0.02, y: 0.98, turn: 8 })
  stamp(k, 'pack', pack, packs, I)
  const scale = k.group(9.6, 0, -4.6, { parent: S, ry: -30 })
  k.box(0.6, 0.12, 0.45, O.iron, 0, 0, 0, { parent: scale })
  k.box(0.08, 0.9, 0.08, O.iron, 0, 0.12, -0.18, { parent: scale })
  k.box(0.5, 0.04, 0.06, O.steel, 0, 0.98, -0.18, { parent: scale })
  pendant(k, O, S, PACK_TABLE.x, PACK_TABLE.z, shadeTin)
  // ── рабкоры: кипы корреспонденций, мешки, ящик с ячейками ──
  const bun = bundleTpl(O)
  const kipy: Place[] = []
  for (const t of [R1, R2]) for (let i = 0; i < 3; i++) kipy.push({ x: t.x - 0.5 + i * 0.5, z: t.z + 0.12, y: 0.76, turn: i * 23 - 20 }, { x: t.x - 0.5 + i * 0.5, z: t.z + 0.1, y: 0.96, turn: i * 31 })
  for (let i = 0; i < 5; i++) kipy.push({ x: R3.x - 0.8 + i * 0.4, z: R3.z, y: 0.76, turn: i * 41 })
  for (let i = 0; i < 6; i++) kipy.push({ x: 10.75 + (i % 3) * 0.36, z: -5.45, y: Math.floor(i / 3) * 0.2, turn: i * 17 })
  for (let i = 0; i < 4; i++) kipy.push({ x: 15.0, z: -1.2 - i * 0.38, y: 0, turn: 90 + i * 9 })
  stamp(k, 'bundle', bun, kipy, I)
  const sack = k.mat('#8a7a5a', { rough: 1 })
  for (const [x, z] of [
    [13.2, -5.5],
    [13.75, -5.45],
  ])
    soft(k, 0.5, 0.62, 0.42, 0.18, sack, x, 0, z, S)
  pendant(k, O, S, R1.x, R1.z, shadeTin)
  pendant(k, O, S, R2.x, R2.z, shadeTin)
  // ── машинное бюро ──
  pendant(k, O, S, 17.35, -3.4, shadeTin)
  pendant(k, O, S, 19.0, -3.4, shadeTin)
  // дымок над разогревшимися машинками
  const smoke: THREE.Sprite[] = []
  for (let i = 0; i < TYPE_T.length * 2; i++) {
    const [x, z] = TYPE_T[i % TYPE_T.length]
    const s = k.puff('#f4efe4', 0.2, x, 1.0, z, 0)
    s.userData.seed = i * 0.61
    s.userData.base = [x, z]
    smoke.push(s)
  }
  // ── местком ──
  picture(k, wallNewsTex(), 1.2, 0.75, RM.mest.x0 + 0.05, 1.85, -3.0, M.base, S, 90)
  k.cyl(0.08, 0.06, 0.24, k.mat('#c8d4d0', { rough: 0.1, transparent: true, opacity: 0.5 }), mid(RM.mest) + 0.4, 0.76, -3.2, { parent: k.root, seg: 10 })
  k.cyl(0.025, 0.04, 0.1, O.brass, mid(RM.mest) - 0.5, 0.76, -3.1, { parent: S, seg: 10 })
  pendant(k, O, S, mid(RM.mest), -3.2, shadeTin)
  k.bake(S)
  return {
    maket,
    peredovaya,
    cartoon,
    list,
    hands: { hour, minute },
    edChair,
    edArm,
    packard,
    bonds,
    deskList,
    receiver,
    edPhoneRecv,
    deskGazeta,
    smoke,
    newton,
    clipDesk,
    clipM,
    ...brokgauz(k, M),
  }
}

/** Где на стене хроники висит вырезка и где на столе раскрыт том. */
const KAJMA: V3 = [0.95, 1.95, ZB + 0.05]
const TOM: V3 = [0.38, 0.765, -2.52]

/**
 * Гл. XXIX: «большая газетная вырезка, обведенная траурной каймой» — очерк Ляписа в «Капитанском мостике»
 * («Волны перекатывались через мол и падали вниз стремительным домкратом…»; строка обведена красным карандашом);
 * «двадцать первый том Брокгауза, от Домиций до Евреинова», раскрытый на статье «Домкрат».
 */
function brokgauz(k: Kit, M: Mats): { kajma: THREE.Group; tom: THREE.Group; tomCover: THREE.MeshStandardMaterial } {
  const kajma = picture(k, kajmaTex(), 0.62, 0.86, KAJMA[0], KAJMA[1], KAJMA[2], k.mat('#141210', { rough: 0.6 }), k.root)
  // том: раскрытый разворот на столе, переплёт под ним
  const tomCover = k.mat('#ffffff', { map: tomCoverTex(), rough: 0.6 })
  const tom = k.group(TOM[0], TOM[1], TOM[2])
  const boardM = k.mat('#3a2418', { rough: 0.55 })
  k.box(0.52, 0.012, 0.36, boardM, 0, 0, 0, { parent: tom })
  for (const s of [-1, 1]) {
    const blk = k.box(0.24, 0.035, 0.33, k.mat('#e6dcc2', { rough: 0.9 }), s * 0.125, 0.012, 0, { parent: tom })
    blk.rotation.z = s * -0.05
  }
  const pages = k.plane(0.5, 0.33, k.mat('#ffffff', { map: tomPagesTex(), rough: 0.9 }), 0, 0.05, 0, { parent: tom, rx: -90 })
  pages.receiveShadow = true
  void M
  return { kajma, tom, tomCover }
}

/** Вырезка из «Капитанского мостика» в траурной кайме. */
function kajmaTex(): THREE.CanvasTexture {
  return textTex('stk-kajma', 384, 532, (ctx, w, h) => {
    ctx.fillStyle = '#141210'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#e2d8bc'
    ctx.fillRect(26, 26, w - 52, h - 52)
    ctx.strokeStyle = '#141210'
    ctx.lineWidth = 2
    ctx.strokeRect(34, 34, w - 68, h - 68)
    say(ctx, '«КАПИТАНСКИЙ МОСТИК»', w / 2, 58, 22, w - 90, { color: '#1d1813' })
    ctx.fillStyle = '#1d1813'
    ctx.fillRect(44, 74, w - 88, 2)
    say(ctx, 'ОЧЕРК', w / 2, 96, 18, w - 100, { color: '#1d1813', font: SERIF })
    say(ctx, 'Н. Трубецкой', w / 2, 118, 16, w - 100, { color: '#1d1813', font: SERIF, italic: true, weight: 400 })
    // колонки набора
    ctx.fillStyle = 'rgba(40,34,28,0.5)'
    for (let col = 0; col < 2; col++)
      for (let y = 140; y < h - 60; y += 9) {
        if (y > 300 && y < 352) continue
        const x0 = 46 + col * ((w - 92) / 2 + 4)
        const ww = (w - 92) / 2 - 8 - ((y * 7 + col * 13) % 5 === 0 ? 40 : 0)
        ctx.fillRect(x0, y, ww, 3.6)
      }
    // та самая фраза — набрана жирно и обведена красным карандашом
    ctx.fillStyle = '#1d1813'
    ctx.font = `italic 400 15px ${SERIF}`
    ctx.textAlign = 'center'
    ctx.fillText('…Волны перекатывались через мол', w / 2, 316)
    ctx.fillText('и падали вниз стремительным', w / 2, 334)
    ctx.fillText('домкратом…', w / 2, 352)
    ctx.strokeStyle = '#c8321f'
    ctx.lineWidth = 3
    ctx.beginPath()
    ctx.ellipse(w / 2, 334, 150, 34, -0.03, 0, Math.PI * 2)
    ctx.stroke()
    say(ctx, '!!', w - 56, 300, 30, 40, { color: '#c8321f' })
  })
}

/** Переплёт тома: тёмная кожа, золотое тиснение. */
function tomCoverTex(): THREE.CanvasTexture {
  return textTex('stk-tom-cover', 128, 192, (ctx, w, h) => {
    ctx.fillStyle = '#3a2418'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = '#c9a24a'
    ctx.lineWidth = 2
    ctx.strokeRect(8, 8, w - 16, h - 16)
    say(ctx, 'БРОКГАУЗ', w / 2, 40, 15, w - 24, { color: '#d8b45a' })
    say(ctx, 'и ЕФРОН', w / 2, 58, 13, w - 24, { color: '#d8b45a' })
    say(ctx, 'XXI', w / 2, 100, 30, w - 30, { color: '#d8b45a', font: SERIF })
    say(ctx, 'Домиций —', w / 2, 140, 13, w - 24, { color: '#d8b45a', font: SERIF, italic: true, weight: 400 })
    say(ctx, 'Евреинов', w / 2, 156, 13, w - 24, { color: '#d8b45a', font: SERIF, italic: true, weight: 400 })
  })
}

/** Разворот тома: статьи «Домиций», «Домкрат» (с гравюрой — зубчатая полоса, шестерня, рукоятка), «Доммель». */
function tomPagesTex(): THREE.CanvasTexture {
  return textTex('stk-tom-pages', 768, 512, (ctx, w, h) => {
    ctx.fillStyle = '#ece4cc'
    ctx.fillRect(0, 0, w, h)
    const g = ctx.createLinearGradient(w / 2 - 30, 0, w / 2 + 30, 0)
    g.addColorStop(0, 'rgba(0,0,0,0)')
    g.addColorStop(0.5, 'rgba(60,44,28,0.35)')
    g.addColorStop(1, 'rgba(0,0,0,0)')
    ctx.fillStyle = g
    ctx.fillRect(w / 2 - 30, 0, 60, h)
    const ink = '#1d1813'
    const grey = (x: number, y: number, ww: number, n: number) => {
      ctx.fillStyle = 'rgba(40,34,28,0.55)'
      for (let i = 0; i < n; i++) ctx.fillRect(x, y + i * 9, ww - (i % 6 === 5 ? 50 : 0), 3.4)
    }
    // колонтитулы
    say(ctx, 'Домиций — Домкрат', w * 0.25, 24, 16, 300, { color: ink, font: SERIF, italic: true, weight: 400 })
    say(ctx, 'Домкрат — Доммель', w * 0.75, 24, 16, 300, { color: ink, font: SERIF, italic: true, weight: 400 })
    // левая страница: «Домиций, крепость в великом герцогстве Мекленбург-Шверинском…»
    ctx.textAlign = 'left'
    ctx.fillStyle = ink
    ctx.font = `700 15px ${SERIF}`
    ctx.fillText('Домиций', 34, 56)
    ctx.font = `400 13px ${SERIF}`
    ctx.fillText('— крепость в великом герцогстве', 106, 56)
    ctx.fillText('Мекленбург-Шверинском…', 34, 72)
    grey(34, 84, 320, 10)
    // «Домкрат (нем. Daumkraft) — одна из машин для поднятия значительных тяжестей…»
    ctx.fillStyle = ink
    ctx.font = `700 17px ${SERIF}`
    ctx.fillText('Домкрат', 34, 192)
    ctx.font = `400 13px ${SERIF}`
    ctx.fillText('(нем. Daumkraft) — одна из машин', 112, 192)
    ctx.fillText('для поднятия значительных тяжестей.', 34, 208)
    ctx.fillText('Обыкновенный простой Д., употребляемый', 34, 224)
    ctx.fillText('для поднятия экипажей и т. п., состоит', 34, 240)
    ctx.fillText('из подвижной зубчатой полосы…', 34, 256)
    grey(34, 268, 320, 22)
    // правая страница: гравюра — домкрат
    ctx.strokeStyle = ink
    ctx.lineWidth = 3
    const gx = 470
    ctx.strokeRect(gx, 60, 70, 210)
    ctx.fillStyle = 'rgba(29,24,19,0.15)'
    ctx.fillRect(gx, 60, 70, 210)
    ctx.fillStyle = ink
    ctx.fillRect(gx + 30, 24, 14, 236)
    for (let y = 30; y < 250; y += 10) ctx.fillRect(gx + 44, y, 6, 5)
    ctx.beginPath()
    ctx.arc(gx + 62, 150, 16, 0, Math.PI * 2)
    ctx.stroke()
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2
      ctx.fillRect(gx + 62 + Math.cos(a) * 17 - 2, 150 + Math.sin(a) * 17 - 2, 4, 4)
    }
    ctx.beginPath()
    ctx.moveTo(gx + 62, 150)
    ctx.lineTo(gx + 130, 118)
    ctx.lineTo(gx + 146, 128)
    ctx.stroke()
    ctx.fillRect(gx - 10, 270, 90, 10)
    ctx.font = `italic 400 13px ${SERIF}`
    ctx.textAlign = 'center'
    ctx.fillText('Фиг. 1. Простой домкрат.', gx + 50, 304)
    ctx.textAlign = 'left'
    grey(410, 322, 320, 10)
    ctx.fillStyle = ink
    ctx.font = `700 15px ${SERIF}`
    ctx.fillText('Доммель', 410, 434)
    ctx.font = `400 13px ${SERIF}`
    ctx.fillText('— река в Бельгии и Нидерландах…', 482, 434)
    grey(410, 446, 320, 5)
  })
}

/** Портрет Исаака Ньютона: парик, кафтан, шейный платок; подпись — годы к двухсотлетию. */
function newtonTex(): THREE.CanvasTexture {
  return textTex('stk-newton', 256, 320, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w / 2, h * 0.4, 20, w / 2, h * 0.45, w * 0.7)
    g.addColorStop(0, '#5a4630')
    g.addColorStop(1, '#1e1610')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    // кафтан и платок
    ctx.fillStyle = '#2a2018'
    ctx.beginPath()
    ctx.ellipse(w / 2, h * 0.86, 96, 70, 0, Math.PI, 0)
    ctx.fill()
    ctx.fillStyle = '#e8e0cc'
    ctx.beginPath()
    ctx.moveTo(w / 2 - 22, h * 0.66)
    ctx.lineTo(w / 2 + 22, h * 0.66)
    ctx.lineTo(w / 2 + 8, h * 0.8)
    ctx.lineTo(w / 2 - 8, h * 0.8)
    ctx.fill()
    // парик — кудри до плеч
    ctx.fillStyle = '#d8d2c4'
    for (const [x, y, r] of [
      [-44, 70, 30],
      [44, 70, 30],
      [-52, 112, 30],
      [52, 112, 30],
      [-50, 152, 28],
      [50, 152, 28],
      [-30, 40, 30],
      [30, 40, 30],
      [0, 34, 32],
    ])
      for (const k of [0, 1]) {
        ctx.beginPath()
        ctx.arc(w / 2 + x, 30 + y + k * 6, r - k * 6, 0, Math.PI * 2)
        ctx.fill()
        ctx.fillStyle = k ? '#d8d2c4' : '#c4bcac'
      }
    // лицо
    ctx.fillStyle = '#d8b494'
    ctx.beginPath()
    ctx.ellipse(w / 2, 118, 30, 40, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = 'rgba(60,40,24,0.7)'
    ctx.fillRect(w / 2 - 15, 108, 9, 3)
    ctx.fillRect(w / 2 + 6, 108, 9, 3)
    ctx.fillRect(w / 2 - 8, 138, 16, 2)
    say(ctx, 'НЬЮТОН · 1727 — 1927', w / 2, h - 16, 18, w - 30, { color: '#e8d8b0', font: SERIF })
  })
}

/** Вырезка из «Станка»: «Попал под лошадь» — то, что вдова молча протянула репортеру. */
function clipTex(): THREE.CanvasTexture {
  return textTex('stk-clip', 256, 192, (ctx, w, h) => {
    ctx.fillStyle = '#e4dbc2'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = 'rgba(80,64,44,0.5)'
    ctx.lineWidth = 2
    ctx.strokeRect(3, 3, w - 6, h - 6)
    say(ctx, 'ПОПАЛ ПОД ЛОШАДЬ', w / 2, 26, 22, w - 24, { color: '#1d1813' })
    ctx.fillStyle = '#2a221a'
    ctx.font = `400 15px ${SERIF}`
    ctx.textAlign = 'left'
    const lines = ['Вчера на площади Свердлова', 'попал под лошадь извозчика', '№ 8974 гр. О. Бендер.', 'Пострадавший отделался', 'легким испугом.']
    lines.forEach((t, i) => ctx.fillText(t, 14, 58 + i * 24))
  })
}

/**
 * Гл. XXVI: полоса «Станка», сложенная вчетверо: шапка, колонки, разоблачительные отделы «Наши шпильки» и
 * «Злоупотребителей — под суд» и в углу — отдел «Что случилось за день», где «нонпарелью было напечатано:
 * Вчера на площади Свердлова попал под лошадь извозчика № 8974 гр. О. Бендер. Пострадавший отделался легким испугом».
 */
function stanokPageTex(): THREE.CanvasTexture {
  return textTex('stk-page26', 576, 768, (ctx, w, h) => {
    let seed = 2611
    const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646
    ctx.fillStyle = '#e6dcc2'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 18; i++) {
      ctx.fillStyle = `rgba(120,100,70,${0.03 + rnd() * 0.05})`
      ctx.beginPath()
      ctx.ellipse(rnd() * w, rnd() * h, 20 + rnd() * 80, 10 + rnd() * 50, rnd() * 3, 0, Math.PI * 2)
      ctx.fill()
    }
    // шапка
    ctx.fillStyle = '#231e1a'
    ctx.fillRect(18, 16, w - 36, 70)
    say(ctx, 'СТАНОК', w / 2, 52, 60, w - 80, { color: '#ece2cc' })
    say(ctx, 'ЕЖЕДНЕВНАЯ ГАЗЕТА · СУББОТА', w / 2, 102, 16, w - 80, { color: '#3a3028', weight: 500 })
    ctx.fillStyle = 'rgba(30,24,20,0.8)'
    ctx.fillRect(18, 114, w - 36, 3)
    // колонки набора
    const col = (x: number, y: number, cw: number, ch: number) => {
      for (let yy = y; yy < y + ch; yy += 7) {
        const ww = cw * (0.72 + rnd() * 0.28)
        ctx.fillStyle = `rgba(40,32,26,${0.32 + rnd() * 0.2})`
        ctx.fillRect(x, yy, ww, 2.6)
      }
    }
    const head = (t: string, x: number, y: number, cw: number, size = 17) => {
      say(ctx, t, x + cw / 2, y, size, cw - 6, { font: SERIF })
      ctx.fillStyle = 'rgba(30,24,20,0.6)'
      ctx.fillRect(x + 4, y + size * 0.75, cw - 8, 1.5)
    }
    const cw = (w - 44) / 3
    const X = [20, 22 + cw, 24 + cw * 2]
    head('ПЛЕНУМ', X[0], 136, cw)
    col(X[0], 160, cw - 4, 300)
    head('НАШИ ШПИЛЬКИ', X[1], 136, cw, 16)
    col(X[1], 160, cw - 4, 140)
    head('ЗЛОУПОТРЕБИТЕЛЕЙ —', X[1], 320, cw, 14)
    head('ПОД СУД', X[1], 338, cw, 14)
    col(X[1], 360, cw - 4, 100)
    head('ТЕЛЕГРАММЫ', X[2], 136, cw)
    col(X[2], 160, cw - 4, 300)
    col(X[0], 476, cw - 4, h - 500)
    // «Что случилось за день»: в рамке, мелко
    const bx = X[1] - 2
    const by = 478
    const bw = cw * 2 + 6
    const bh = h - by - 22
    ctx.strokeStyle = 'rgba(30,24,20,0.75)'
    ctx.lineWidth = 2
    ctx.strokeRect(bx, by, bw, bh)
    say(ctx, 'ЧТО СЛУЧИЛОСЬ ЗА ДЕНЬ', bx + bw / 2, by + 22, 21, bw - 20, { font: SERIF })
    ctx.fillRect(bx + 10, by + 38, bw - 20, 1.5)
    col(bx + 10, by + 50, bw - 20, 56)
    // та самая заметка — обведена карандашом
    ctx.fillStyle = '#1d1813'
    ctx.font = `500 16px ${SERIF}`
    ctx.textAlign = 'left'
    ctx.textBaseline = 'alphabetic'
    const note = ['Вчера на площади Свердлова попал под', 'лошадь извозчика № 8974 гр. О. Бендер.', 'Пострадавший отделался легким испугом.']
    note.forEach((t, i) => ctx.fillText(t, bx + 14, by + 132 + i * 21))
    ctx.strokeStyle = 'rgba(160,40,30,0.85)'
    ctx.lineWidth = 2.5
    ctx.beginPath()
    ctx.ellipse(bx + bw / 2, by + 140, bw / 2 - 4, 40, -0.02, 0, Math.PI * 2)
    ctx.stroke()
    col(bx + 10, by + 190, bw - 20, bh - 200)
    // сгибы
    ctx.fillStyle = 'rgba(60,50,40,0.18)'
    ctx.fillRect(w / 2 - 1, 0, 2, h)
    ctx.fillRect(0, h / 2 - 1, w, 2)
  })
}

/** «Синий шестицилиндровый «паккард»» — игрушкой на столе стариков (видение Авдотьева). */
function toyPackard(k: Kit, x: number, y: number, z: number): THREE.Group {
  // боком к зрителю, капотом вправо; игрушка в полруки длиной
  const g = k.group(x, y, z, { ry: -8 })
  g.scale.setScalar(1.7)
  const blue = k.mat('#2a4a8a', { rough: 0.25, metal: 0.3 })
  const black = k.mat('#141210', { rough: 0.4 })
  const chrome = k.mat('#c8ccd0', { rough: 0.2, metal: 0.9 })
  // длинный капот (шесть цилиндров!) с решёткой радиатора, кабина с откидным верхом, крылья и подножки
  k.box(0.17, 0.05, 0.075, blue, 0.055, 0.03, 0, { parent: g })
  k.box(0.13, 0.065, 0.09, blue, -0.085, 0.03, 0, { parent: g })
  k.box(0.012, 0.055, 0.07, chrome, 0.145, 0.03, 0, { parent: g })
  const top = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.088, 12, 1, false, 0, Math.PI), black)
  top.rotation.x = Math.PI / 2
  top.position.set(-0.11, 0.095, 0)
  top.castShadow = true
  g.add(top)
  k.box(0.005, 0.04, 0.08, chrome, -0.02, 0.095, 0, { parent: g, rz: 12 })
  const wheel = new THREE.CylinderGeometry(0.03, 0.03, 0.018, 14)
  wheel.rotateX(Math.PI / 2)
  for (const sz of [-1, 1]) {
    k.box(0.2, 0.006, 0.02, black, -0.01, 0.025, sz * 0.055, { parent: g })
    for (const sx of [-1, 1]) {
      const w = new THREE.Mesh(wheel, black)
      w.position.set(sx === 1 ? 0.1 : -0.11, 0.03, sz * 0.05)
      w.castShadow = true
      g.add(w)
      const fender = new THREE.Mesh(new THREE.TorusGeometry(0.033, 0.006, 5, 10, Math.PI), black)
      fender.position.set(sx === 1 ? 0.1 : -0.11, 0.03, sz * 0.058)
      g.add(fender)
    }
    k.ball(0.011, chrome, 0.15, 0.07, sz * 0.026, { parent: g, seg: 8 })
  }
  // запасное колесо сзади
  const spare = new THREE.Mesh(wheel, black)
  spare.rotation.y = Math.PI / 2
  spare.position.set(-0.165, 0.05, 0)
  g.add(spare)
  return g
}

/** Перо № 86 — изогнутая стальная пластинка, сужающаяся к кончику. */
function nibGeometry(L: number, R: number): THREE.BufferGeometry {
  const segU = 26
  const segV = 10
  const pos: number[] = []
  const uv: number[] = []
  const idx: number[] = []
  for (let i = 0; i <= segU; i++) {
    const u = i / segU
    const half = (u < 0.18 ? 0.8 + u : 0.98) * (1 - Math.pow(u, 1.7)) + 0.004
    for (let j = 0; j <= segV; j++) {
      const v = j / segV
      const a = (v * 2 - 1) * half
      pos.push(R * Math.sin(a), u * L, R * Math.cos(a) - R)
      uv.push(v, u)
    }
  }
  for (let i = 0; i < segU; i++)
    for (let j = 0; j < segV; j++) {
      const a = i * (segV + 1) + j
      const c = a + segV + 1
      idx.push(a, c, a + 1, a + 1, c, c + 1)
    }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2))
  g.setIndex(idx)
  g.computeVertexNormals()
  return g
}

/**
 * «Красная ручка с пером № 86, которая была прислонена к углу комнаты. Перо почти касалось потолка, а ручка в своей
 * широкой части была толщиною в туловище среднего человека… перо было самое настоящее, хотя превосходило по
 * величине большую щуку». Подарок съезда рабкоров — с бантом и медной дощечкой.
 */
function bigPen(k: Kit): THREE.Group {
  const [bx, bz] = PEN.base
  const [tx, tz] = PEN.top
  const dir = new THREE.Vector3(tx - bx, PEN.len, tz - bz).normalize()
  const g = k.group(bx, 0, bz)
  g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), 0.55))
  const red = k.mat('#b8261c', { rough: 0.28 })
  const brass = k.mat('#c9a24a', { rough: 0.3, metal: 0.85 })
  const prof: [number, number][] = [
    [0.0, 0.0],
    [0.055, 0.0],
    [0.062, 0.04],
    [0.075, 0.5],
    [0.105, 1.15],
    [0.14, 1.75],
    [0.168, 2.2],
    [0.17, 2.32],
    [0.15, 2.42],
  ]
  const holder = new THREE.Mesh(new THREE.LatheGeometry(prof.map(([r, y]) => new THREE.Vector2(r, y)), 24), red)
  holder.castShadow = holder.receiveShadow = true
  g.add(holder)
  // наконечник-держатель пера
  const ferr: [number, number][] = [
    [0.15, 2.41],
    [0.13, 2.46],
    [0.095, 2.62],
    [0.085, 2.78],
    [0.0, 2.79],
  ]
  const fm = new THREE.Mesh(new THREE.LatheGeometry(ferr.map(([r, y]) => new THREE.Vector2(r, y)), 20), brass)
  fm.castShadow = true
  g.add(fm)
  // перо
  const nibM = new THREE.MeshStandardMaterial({ map: nibTex(), roughness: 0.25, metalness: 0.75, side: THREE.DoubleSide })
  const nib = new THREE.Mesh(nibGeometry(PEN.len - 2.68, 0.088), nibM)
  nib.position.set(0, 2.68, 0.0)
  nib.castShadow = true
  g.add(nib)
  // бант и медная дощечка
  const ribbon = k.mat('#c8321f', { rough: 0.6 })
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.128, 0.018, 6, 24), ribbon)
  ring.rotation.x = Math.PI / 2
  ring.position.y = 1.55
  g.add(ring)
  for (const s of [-1, 1]) {
    const loop = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.016, 6, 14), ribbon)
    loop.position.set(s * 0.07, 1.55, 0.14)
    loop.rotation.y = s * 0.5
    g.add(loop)
    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.36, 0.008), ribbon)
    tail.position.set(s * 0.05, 1.36, 0.135)
    tail.rotation.z = s * 0.18
    g.add(tail)
  }
  const pl = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.065), k.mat('#ffffff', { map: plaqueTex(), rough: 0.3, metal: 0.4 }))
  pl.position.set(0, 1.12, 0.11)
  pl.rotation.x = -0.04
  g.add(pl)
  return g
}

// ───────────── люди ─────────────

type Act = '' | 'read' | 'write' | 'type' | 'draw' | 'scrape' | 'nod' | 'laugh' | 'shout' | 'dictate' | 'tie' | 'abacus' | 'phone' | 'talk' | 'wander'
type Hold = 'chair' | 'sheet' | 'receiver' | 'clip' | 'book' | 'gazeta'

/** Место куклы: точка, поворот, поза; from — откуда войти; act — чем занята; hold — что в руках; frame — кадр говорящего. */
interface Spot {
  x: number
  z: number
  turn: number
  y?: number
  pose?: Pose
  act?: Act
  from?: P2
  speed?: number
  hold?: Hold
  frame?: View3D
  /** Куда сперва шагнуть, уходя с этого места (из-за стола — вбок). */
  out?: P2
  /** Оказаться на месте сразу, без хождения (пока в тексте проходит время). */
  snap?: boolean
  /** Путь сюда через эти точки (мимо маршрута по коридору). */
  via?: P2[]
  /** По приходе — скрыться (за дверью подъезда, в конце коридора). */
  vanish?: boolean
}

interface Actor {
  id: string
  look: DollLook
  talk?: string
  /** Место по умолчанию, пока редакция работает (staff). */
  base?: string
  tint?: string
  spots: Record<string, Spot>
}

const STAND: Pose = { legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], sit: false, lean: 0, twist: 0, bow: 0, head: [0, 0, 0], armL: ARMS.down, armR: ARMS.down }
const SIT: Pose = { sit: true, seat: 0.46, legL: [88, 6, 86, 0], legR: [88, 6, 86, 0], armL: ARMS.lap, armR: ARMS.lap, lean: 0, twist: 0, bow: 0, head: [0, 0, 0] }
const DESK_ARM: Arm = [46, -10, 62, -28]
const AT_DESK: Pose = { ...SIT, bow: 10, head: [0, 22, 0], armL: DESK_ARM, armR: DESK_ARM }
const TYPING: Pose = { ...SIT, seat: 0.44, bow: 8, head: [0, 20, 0], armL: [50, -12, 72, -30], armR: [50, -12, 72, -30] }
const PHONE_ARM: Arm = [120, -36, 150, -52]
const GESTURE: Arm = [56, -14, 44, -12]

const st = (x: number, z: number, turn: number, pose: Pose = {}, more: Partial<Spot> = {}): Spot => ({ x, z, turn, pose: { ...STAND, ...pose }, ...more })
const sit = (x: number, z: number, turn: number, pose: Pose = {}, more: Partial<Spot> = {}): Spot => ({ x, z, turn, pose: { ...SIT, ...pose }, ...more })
const atDesk = (d: { x: number; z: number; turn?: number }, dist: number, pose: Pose = {}, more: Partial<Spot> = {}): Spot => {
  const turn = d.turn ?? 0
  const [x, z] = behind(d.x, d.z, turn, dist)
  return sit(x, z, turn, { ...AT_DESK, ...pose }, more)
}

/** Кадр на бегущих по коридору (секретарь, Персицкий, сотрудник отдела объявлений, завхоз). */
const RUN_FRAME: View3D = { at: [-9.6, 1.25, 0.6], w: 9.6, h: 4.0, pitch: 4 }
/** Кадр у окна в конце коридора. */
const WINDOW_FRAME: View3D = { at: [20.05, 1.35, 0.7], w: 3.0, h: 2.6, yaw: -34, pitch: 4 }
const [SX, SZ] = SEK_SIT
const LEFT_OF_DESK = st(SEK_DESK.x - 1.12, SEK_DESK.z - 0.15, 85, { armL: ARMS.front, armR: [40, -10, 50, -20] })
const RIGHT_OF_DESK = st(SEK_DESK.x + 1.12, SEK_DESK.z - 0.15, -85, { armL: ARMS.down, armR: [36, -8, 58, -22] })
const PEN_LOOK = (x: number, z: number, turn: number): [number, number, number] => {
  let a = turnTo(x, z, PEN.base[0], PEN.base[1]) - turn
  while (a > 180) a -= 360
  while (a < -180) a += 360
  return [Math.max(-70, Math.min(70, a)), -14, 0]
}

/** Гл. XXVI. Кадры: местком (заседание автомобилистов), коридор, контора, рабкоры, хроника; Остап и редактор вдвоём. */
const MEST_X = (-24.4 + -20.8) / 2
const AVTO_FRAME: View3D = { at: [MEST_X + 0.35, 1.2, -2.5], w: 4.2, h: 3.0, pitch: 8 }
const OBHOD_FRAME: View3D = { at: [-7.9, 1.35, 0.7], w: 6.6, h: 3.6, pitch: 4 }
const KONT_FRAME: View3D = { at: [3.8, 1.25, -2.0], w: 3.6, h: 2.7, yaw: 12, pitch: 6 }
const RAB_FRAME: View3D = { at: [11.3, 1.15, -3.4], w: 3.4, h: 2.6, yaw: -8, pitch: 10 }
const FEL_FRAME: View3D = { at: [-1.7, 1.15, -3.6], w: 3.0, h: 2.4, yaw: 8, pitch: 10 }
const KAB2: View3D = { at: [-12.45, 1.2, -3.05], w: 2.9, h: 2.3, yaw: -32, pitch: 8 }
const OGLYAD_FRAME: View3D = { at: [-11.2, 1.3, -1.6], w: 3.4, h: 2.6, yaw: -40, pitch: 4 }
const VYHOD_FRAME: View3D = { at: [-9.75, 1.3, 0.0], w: 4.2, h: 3.0, yaw: 12, pitch: 4 }

/** Гл. XXIX. Кадры: Ляпис с Персицким в секретариате и в хронике; толпа сотрудников. */
const L_PARA: View3D = { at: [-5.95, 1.2, -1.75], w: 3.0, h: 2.3, pitch: 6 }
const L_PARA2: View3D = { at: [0.65, 1.35, -4.3], w: 3.0, h: 2.6, pitch: 24 }
const SEK_CROWD: View3D = { at: [-6.0, 1.4, -2.0], w: 6.0, h: 3.8, pitch: 8 }
const REP_CROWD: View3D = { at: [-0.45, 1.5, -2.4], w: 5.4, h: 4.0, pitch: 12 }
/** Тротуар у подъезда: уровень, высота ступеней главного подъезда и порога амбулатории. */
function stepY(x: number, z: number): number {
  if (Math.abs(x - ENTR_X) < 1.75) return z < 2.6 ? 0.36 : z < 2.9 ? 0.24 : z < 3.2 ? 0.12 : 0
  if (Math.abs(x - AMB_X) < 0.6) return z < 2.0 ? 0.2 : z < 2.35 ? 0.1 : 0
  return 0
}

const ACTORS: Actor[] = [
  {
    id: 'sek',
    look: SEKRETAR,
    talk: 'sek',
    base: 'desk',
    spots: {
      desk: sit(SX, SZ, 0, AT_DESK, { act: 'read', out: [SX - 1.0, SZ] }),
      up: sit(SX, SZ, 0, { ...AT_DESK, bow: 2, head: [0, -2, 0] }, { act: 'talk', out: [SX - 1.0, SZ] }),
      // гл. XXIX: смеётся за своим столом, глядя на Ляписа
      l_laugh: sit(SX, SZ, 0, { ...AT_DESK, bow: 0, head: [-14, -6, 0] }, { act: 'laugh', out: [SX - 1.0, SZ] }),
      shout: st(SX, SZ + 0.15, 0, { armL: [30, -10, 40, -10], armR: [70, -20, 30, 0] }, { act: 'shout', out: [SX - 1.0, SZ] }),
      run: st(-13.25, 0.55, 90, { armL: [30, 10, 40, 0], armR: GESTURE, head: [0, 2, 0] }, { from: [SX, -2.4], speed: 1.8, frame: RUN_FRAME, act: 'talk' }),
      corridor: st(-4.05, 0.75, -90, { armL: ARMS.down, armR: [20, -8, 40, -10], head: [0, -2, 0] }, { from: [-1.4, 0.7], speed: 0.8 }),
      rep: st(-1.2, -1.2, 115, { armL: ARMS.front, armR: ARMS.front }, { from: [-3.0, 0.7] }),
    },
  },
  {
    id: 'sud',
    look: SUDEIKIN,
    talk: 'sud',
    spots: {
      ask: { ...LEFT_OF_DESK, from: [-7.6, 0.6], act: 'talk' },
      pushed: st(-8.2, -2.75, 60, { armL: ARMS.back, armR: ARMS.back, head: [0, 10, 0] }),
      fight: st(-6.95, -2.62, 160, { bow: 18, armL: [56, -10, 40, -10], armR: [60, -10, 50, -10] }, { act: 'talk' }),
      // гл. XXIX — «десяток сотрудников «Станка»»
      l_sek: st(-7.55, -2.5, 115, { armL: ARMS.back, armR: ARMS.back, head: [0, 6, 0] }, { from: [-4.4, 0.6], act: 'laugh' }),
      l_rep: st(-1.9, -2.9, 115, { armL: ARMS.back, armR: ARMS.back, head: [0, 8, 0] }, { speed: 1.4, act: 'laugh' }),
    },
  },
  {
    id: 'persick',
    look: PERSICK,
    talk: 'persick',
    spots: {
      enter: { ...RIGHT_OF_DESK, from: [-4.4, 0.6] },
      run: st(-11.9, 0.95, -90, { armR: [40, -16, 70, -30], head: [-24, 0, 0] }, { from: [-5.2, -2.6], speed: 1.65, frame: RUN_FRAME }),
      semashko: st(SEK_DESK.x + 1.05, SEK_DESK.z - 0.1, -80, { armR: [64, -10, 30, -10] }, { from: [-4.4, 0.6] }),
      phone: st(-3.24, -1.0, 90, { armR: PHONE_ARM, armL: ARMS.down, head: [0, 4, 0] }, { hold: 'receiver', act: 'phone' }),
      jump: st(-3.85, -1.15, -110, { armL: [60, 20, 40, 0], armR: [64, -20, 40, 0], head: [0, -8, 0] }, { act: 'talk' }),
      tour: st(-0.42, -2.3, 92, { armR: GESTURE }, { act: 'talk', from: [-1.6, 0.6] }),
      full: st(-0.35, -1.45, 150, { armL: ARMS.back, armR: [40, -10, 50, -10] }),
      room: atDesk(D1, 0.62, {}, { act: 'write', out: [D1.x - 1.0, D1.z - 0.62] }),
      sek: { ...RIGHT_OF_DESK, from: [-4.4, 0.6] },
      corridor: st(-8.0, 0.8, 90, {}, { from: [-4.4, 0.6] }),
      // гл. XXVIII
      ask: atDesk(D1, 0.62, { bow: 0, head: [30, -6, 0], armL: DESK_ARM, armR: [40, -8, 70, -30] }, { act: 'talk', out: [D1.x + 0.95, D1.z - 0.62] }),
      read: atDesk(D1, 0.62, { bow: 18, head: [-6, 32, 0], armL: [44, -10, 62, -26], armR: [44, -10, 62, -26] }, { out: [D1.x + 0.95, D1.z - 0.62] }),
      up: st(-0.82, -3.12, 66, { armL: ARMS.down, armR: [62, 30, 40, -10] }, { act: 'talk' }),
      // гл. XXIX — экзамен Ляпису
      l_meet: st(-5.3, -1.6, -95, { armL: ARMS.down, armR: [40, -10, 40, -10], head: [0, -2, 0] }, { snap: true, frame: L_PARA }),
      l_mock: st(-5.3, -1.6, -95, { armL: [44, 30, 70, 0], armR: [44, 30, 70, 0], head: [0, -6, 0] }, { act: 'laugh', frame: L_PARA }),
      l_go: st(3.2, 0.72, 90, {}, { speed: 1.5, vanish: true }),
      l_back: st(-5.3, -1.6, -95, { armL: ARMS.back, armR: [56, -14, 44, -12] }, { from: [-1.6, 0.7], speed: 1.3, act: 'talk', frame: L_PARA }),
      l_ask: st(-5.3, -1.6, -100, { armL: ARMS.back, armR: [64, -20, 36, -14], head: [0, 4, 0] }, { act: 'talk', frame: L_PARA }),
      l_drag: st(1.2, -4.0, -140, { armR: [62, 26, 20, 0], armL: ARMS.down, head: [0, 4, 0] }, { speed: 1.6, frame: L_PARA2 }),
      l_kajma: st(1.2, -4.0, -165, { armR: [104, 34, 18, 0], armL: ARMS.back, head: [-10, -8, 0] }, { act: 'talk', frame: L_PARA2 }),
      l_rep: st(1.2, -4.0, -130, { armL: ARMS.back, armR: [64, -20, 36, -14] }, { act: 'talk', frame: L_PARA2 }),
      l_rep_in: st(1.2, -4.0, -130, { armL: ARMS.back, armR: [64, -20, 36, -14] }, { snap: true, act: 'talk', frame: L_PARA2 }),
      l_tom_go: st(2.3, 0.85, 90, {}, { speed: 1.7, vanish: true }),
      l_tom: st(-0.18, -2.52, 90, { armL: [50, -10, 70, -30], armR: [50, -10, 70, -30], head: [0, 12, 0] }, { from: [2.3, 0.85], via: [[-0.3, 0.75], [-0.3, -1.4]], speed: 1.5, hold: 'book', frame: L_PARA2 }),
      l_read: st(-0.18, -2.52, 90, { bow: 22, head: [0, 30, 0], armL: [44, -4, 40, -16], armR: [60, -10, 50, -20] }, { act: 'read', frame: { at: [0.2, 1.1, -2.55], w: 2.6, h: 2.0, pitch: 12 } }),
      l_face: st(1.2, -4.0, -130, { bow: 12, armL: [118, -36, 150, -30], armR: [118, -36, 150, -30], head: [0, 14, 0] }, { act: 'laugh', frame: L_PARA2 }),
      // гл. XXVI: на заседании автомобилистов
      mest: sit(MEST_X + 0.55, -3.95, 0, { head: [-12, 2, 0], armL: ARMS.lap, armR: GESTURE }, { act: 'talk' }),
    },
  },
  {
    id: 'reklama',
    look: REKLAMA,
    talk: 'reklama',
    spots: {
      run: st(-10.55, 0.4, -90, { armL: [116, 20, 40, 0], armR: [104, -20, 40, 0], head: [0, -6, 0] }, { from: [-3.0, 0.6], speed: 1.5, frame: RUN_FRAME, act: 'talk' }),
      l_sek: st(-7.85, -1.3, 95, { armL: ARMS.crossed, armR: ARMS.crossedB, head: [0, 4, 0] }, { from: [-9.6, 0.75] }),
      l_rep: st(-2.12, -1.75, 120, { armL: ARMS.crossed, armR: ARMS.crossedB, head: [0, 6, 0] }, { speed: 1.4 }),
    },
  },
  {
    id: 'zavkhoz',
    look: ZAVKHOZ,
    talk: 'zavkhoz',
    spots: {
      carry: st(-8.75, 1.3, -90, { armL: [-30, 22, 12, 0], armR: ARMS.down, bow: 14, head: [0, 6, 0] }, { from: [-5.6, 1.3], speed: 0.7, hold: 'chair', frame: RUN_FRAME }),
    },
  },
  {
    id: 'khud',
    look: KHUDOZHNIK,
    talk: 'khud',
    base: 'board',
    spots: {
      board: sit(DRAFT.x, DRAFT.z - 0.75, 0, { bow: 24, head: [0, 30, 0], armL: [44, -6, 50, -20], armR: [58, -16, 66, -30] }, { act: 'draw', out: [DRAFT.x - 0.8, DRAFT.z - 0.75] }),
      sek: { ...RIGHT_OF_DESK, from: [-4.4, 0.6], act: 'talk' },
      l_sek: st(-7.85, -3.3, 125, { armL: ARMS.back, armR: [30, -10, 40, -10] }, { from: [-9.6, 0.75], act: 'laugh' }),
      l_rep: st(-0.85, -1.0, 165, { armL: ARMS.back, armR: ARMS.back }, { speed: 1.4, act: 'laugh' }),
    },
  },
  ...[KHUD2, KHUD3, KHUD2, KHUD3].map(
    (look, i): Actor => ({
      id: `art${i + 2}`,
      look,
      tint: i >= 2 ? (i === 2 ? '#d8d0c0' : '#e4d6c0') : undefined,
      spots: {
        table: [
          sit(ART_TABLE.x - 0.6, ART_TABLE.z - 0.75, 0, { bow: 20, head: [0, 30, 0], armL: [50, -8, 50, -20], armR: [54, -12, 60, -28] }, { act: 'scrape' }),
          sit(ART_TABLE.x + 0.6, ART_TABLE.z - 0.75, 0, { bow: 22, head: [0, 28, 0], armL: [50, -8, 50, -20], armR: [54, -12, 60, -28] }, { act: 'scrape' }),
          sit(ART_TABLE.x - 1.4, ART_TABLE.z, 90, { bow: 18, head: [0, 26, 0], armL: [50, -8, 50, -20], armR: [54, -12, 60, -28] }, { act: 'scrape' }),
          sit(ART_TABLE.x + 1.4, ART_TABLE.z - 0.1, -90, { bow: 20, head: [0, 30, 0], armL: [50, -8, 50, -20], armR: [54, -12, 60, -28] }, { act: 'scrape' }),
        ][i],
        // гл. XXVI — «заседание молодых автомобилистов» в месткоме
        mest: [
          sit(MEST_X - 1.2, -3.2, 90, { head: [0, 4, 0], armL: ARMS.lap, armR: [40, -8, 56, -24] }, { act: 'read' }),
          sit(MEST_X + 0.55, -2.45, 180, { head: [-10, 2, 0], armL: [40, -8, 56, -24], armR: ARMS.lap }),
          sit(MEST_X - 0.55, -2.45, 180, { head: [14, 2, 0], armL: ARMS.lap, armR: ARMS.lap }, { act: 'laugh' }),
          sit(MEST_X - 0.55, -2.45, 180, { head: [14, 2, 0], armL: ARMS.lap, armR: ARMS.lap }),
        ][i],
      },
    }),
  ),
  {
    id: 'editor',
    look: REDAKTOR,
    talk: 'redaktor',
    base: 'desk',
    spots: {
      desk: sit(ED_CHAIR[0], ED_CHAIR[1], ED_TURN, { seat: 0.5, armL: [40, -8, 56, -24], armR: [44, -10, 60, -26], head: [0, 18, 0], bow: 6 }, { act: 'read' }),
      explain: sit(ED_CHAIR[0], ED_CHAIR[1], ED_TURN, { seat: 0.5, armL: [40, -8, 56, -24], armR: [44, -10, 60, -26], head: [0, 2, 0] }, { act: 'nod' }),
      phone: sit(ED_CHAIR[0], ED_CHAIR[1], ED_TURN, { seat: 0.5, armL: [40, -8, 56, -24], armR: PHONE_ARM, head: [10, 6, 0] }, { act: 'phone', hold: 'receiver' }),
      // гл. XXVI: говорит с Остапом; читает заметку на столе
      beseda: sit(ED_CHAIR[0], ED_CHAIR[1], ED_TURN, { seat: 0.5, armL: [40, -8, 56, -24], armR: GESTURE, head: [0, 4, 0] }, { act: 'talk', frame: KAB2 }),
      chit: sit(ED_CHAIR[0], ED_CHAIR[1], 74, { seat: 0.5, bow: 20, armL: [44, -10, 60, -26], armR: [44, -10, 60, -26], head: [-6, 26, 0] }, { act: 'read', frame: KAB2 }),
    },
  },
  {
    id: 'perevod',
    look: PEREVODCHIK,
    talk: 'perevod',
    spots: { stand: st(-10.3, -3.55, -100, { armR: [40, -14, 60, -20], head: [24, 2, 0] }, { act: 'talk' }) },
  },
  {
    id: 'arno',
    look: ARNO,
    talk: 'inostr',
    spots: { look: sit(GUESTS[0][0], GUESTS[0][1], GUESTS[0][2], { head: PEN_LOOK(...GUESTS[0]), legL: [80, 10, 80, 0], legR: [70, 4, 60, 0] }, { act: 'laugh' }) },
  },
  {
    id: 'inostr1',
    look: INOSTR_KOTELOK,
    talk: 'inostr',
    spots: { look: sit(GUESTS[1][0], GUESTS[1][1], GUESTS[1][2], { head: PEN_LOOK(...GUESTS[1]), armL: ARMS.lap, armR: ARMS.lap }, { act: 'laugh' }) },
  },
  {
    id: 'inostr2',
    look: INOSTRANKA,
    talk: 'inostr',
    spots: { look: sit(GUESTS[2][0], GUESTS[2][1], GUESTS[2][2], { head: PEN_LOOK(...GUESTS[2]) }, { act: 'laugh' }) },
  },
  {
    id: 'sudbyt',
    look: SUDIBYT,
    talk: 'sudbyt',
    spots: {
      approach: { ...LEFT_OF_DESK, from: [-7.6, 0.6], act: 'talk' },
      other: { ...RIGHT_OF_DESK, act: 'talk' },
      sill: sit(SILL_X, ZB - 0.2, 0, { seat: 0.92, legL: [72, 8, 64, 0], legR: [78, 2, 74, 0], armL: [16, 12, 30, 0], armR: ARMS.lap, head: [-18, -4, 0] }, { snap: true }),
      l_sek: st(-6.95, -2.62, 160, { armL: ARMS.back, armR: ARMS.back, head: [0, 6, 0] }, { from: [-4.4, 0.6], act: 'laugh' }),
      l_rep: st(-1.05, -2.45, 150, { armL: ARMS.back, armR: ARMS.back, head: [0, 6, 0] }, { speed: 1.4, act: 'laugh' }),
    },
  },
  {
    id: 'pasha',
    look: PASHA,
    spots: {
      table: atDesk(PASHA_T, 0.57, {}, { act: 'write', out: [PASHA_T.x - 0.7, PASHA_T.z - 0.57] }),
      go: st(-3.6, 0.55, 90, {}, { speed: 1.2 }),
      l_rep: st(-1.0, 0.45, 175, { armL: ARMS.front, armR: ARMS.front }, { out: [PASHA_T.x - 0.7, PASHA_T.z - 0.57], speed: 1.4 }),
    },
  },
  {
    id: 'mash',
    look: MASHINISTKA,
    talk: 'mash',
    base: 'type',
    spots: {
      type: atDesk({ x: TYPE_T[3][0], z: TYPE_T[3][1] }, 0.55, TYPING, { act: 'type', out: [TYPE_T[3][0] - 0.75, TYPE_T[3][1] - 0.55] }),
      window: st(20.45, 0.8, -95, { armL: ARMS.front, armR: ARMS.front, head: [0, 12, 0] }, { from: [17.35, -1.6], frame: WINDOW_FRAME }),
    },
  },
  {
    id: 'mash2',
    look: MASH2,
    base: 'type',
    spots: { type: atDesk({ x: TYPE_T[1][0], z: TYPE_T[1][1] }, 0.55, TYPING, { act: 'type' }) },
  },
  {
    id: 'mash3',
    look: MASH2,
    tint: '#d6c8b6',
    spots: { type: atDesk({ x: TYPE_T[4][0], z: TYPE_T[4][1] }, 0.55, TYPING, { act: 'type' }) },
  },
  {
    id: 'starsh',
    look: STARSHAYA,
    base: 'desk',
    spots: {
      desk: atDesk(STARSH_DESK, 0.6, {}, { act: 'write', out: [STARSH_DESK.x + 0.8, STARSH_DESK.z - 0.6] }),
      shout: st(17.12, -1.9, 40, { armR: [110, -10, 40, 0], armL: [30, 10, 30, 0] }, { act: 'shout' }),
    },
  },
  {
    id: 'poet',
    look: POET,
    talk: 'poet',
    spots: {
      corridor: st(16.0, 0.95, 90, {}, { act: 'wander', from: [12.0, 1.0] }),
      window: st(19.78, 0.55, 62, { armR: [60, -20, 50, -20], armL: ARMS.chest, head: [0, -4, 0] }, { from: [17.6, 0.9], frame: WINDOW_FRAME }),
      beg: st(14.6, 0.75, -90, { armR: [58, -6, 18, 30], armL: ARMS.down, head: [0, 4, 0] }, { from: [18.6, 0.9] }),
      rabkor: st(12.85, -2.72, 10, { armR: [44, -6, 56, -20], bow: 10, head: [0, 14, 0] }),
      exped: st(8.85, -2.15, -150, { armR: [58, -6, 18, 30] }),
      kontora: st(5.55, -1.3, -95, { armL: ARMS.chest, armR: [58, -6, 18, 30] }),
      flee: st(13.5, 1.2, 90, {}, { speed: 3.2 }),
      l_sek: st(-4.55, -2.3, -125, { armL: ARMS.back, armR: [30, -10, 40, -10] }, { from: [-4.4, 0.6], act: 'laugh' }),
      l_rep: st(-2.25, -0.8, 145, { armL: ARMS.back, armR: ARMS.back }, { speed: 1.4, act: 'laugh' }),
      // гл. XXVI: в комнате фельетонистов — пишет фельетон в стихах
      fel: atDesk(D1, 0.62, { head: [0, 24, 0] }, { act: 'write', out: [D1.x + 0.95, D1.z - 0.62] }),
    },
  },
  {
    id: 'chit1',
    look: CHITCHIK1,
    base: 'read',
    spots: { read: atDesk(R1, 0.72, {}, { act: 'read' }) },
  },
  {
    id: 'chit2',
    look: CHITCHIK2,
    spots: { read: atDesk(R2, 0.72, {}, { act: 'read' }) },
  },
  {
    id: 'exped',
    look: EKSPEDITOR,
    base: 'tie',
    spots: { tie: st(PACK_TABLE.x, PACK_TABLE.z - 0.72, 0, { bow: 22, head: [0, 26, 0], armL: [56, -6, 40, -10], armR: [56, -6, 40, -10] }, { act: 'tie' }) },
  },
  {
    id: 'schet',
    look: SCHETOVOD,
    base: 'desk',
    spots: { desk: atDesk(SCHET_DESK, 0.62, {}, { act: 'abacus' }) },
  },
  {
    id: 'avd',
    look: AVDOTYEV,
    talk: 'avd',
    spots: {
      kontora: st(4.72, -1.55, 80, { armR: [70, -16, 40, -10], armL: [30, -10, 50, -20] }, { act: 'talk', hold: 'sheet' }),
      desk: sit(SEK_DESK.x + 0.55, SEK_DESK.z + 0.1, -115, { seat: 0.82, legL: [80, 6, 64, 0], legR: [66, 10, 50, 0], armL: [12, 12, 20, 0], armR: GESTURE }, { act: 'talk', from: [-4.4, 0.6] }),
      deskA: st(-7.55, -1.3, -122, { armR: [72, -14, 40, -10], armL: [40, -10, 56, -20] }, { act: 'talk', hold: 'sheet' }),
      deskB: st(-4.62, -1.3, 118, { armR: [80, 10, 40, -10], armL: [40, -10, 56, -20] }, { act: 'talk', hold: 'sheet' }),
      tour: st(0.05, -3.35, 40, { armL: [40, -10, 60, -20], armR: ARMS.down }, { from: [-1.6, 0.6] }),
      full: st(-0.7, -2.25, 105, { armR: GESTURE }, { act: 'talk' }),
      l_sek: st(-4.95, -2.78, -165, { armL: [30, -10, 40, -10], armR: [30, -10, 40, -10] }, { from: [-4.4, 0.6], act: 'laugh' }),
      l_rep: st(1.42, -2.85, -150, { armL: ARMS.back, armR: [30, -10, 40, -10] }, { speed: 1.4, act: 'laugh' }),
      // гл. XXVI: ведёт заседание автомобилистов — стоя, во главе стола
      mest: st(MEST_X + 1.32, -3.2, -90, { armR: GESTURE, armL: [30, -10, 50, -20], head: [0, -2, 0] }, { act: 'talk' }),
    },
  },
  {
    id: 'star1',
    look: STARIK1,
    talk: 'stariki',
    spots: {
      desk: atDesk(DESK_A, 0.62, {}, { act: 'write', out: [DESK_A.x - 0.62, DESK_A.z + 0.95] }),
      up: atDesk(DESK_A, 0.62, { bow: 0, head: [-30, -2, 0], armR: GESTURE }, { act: 'talk', out: [DESK_A.x - 0.62, DESK_A.z + 0.95] }),
      five: st(18.92, -4.55, -95, { armR: [50, -10, 40, -10], armL: ARMS.back }, { act: 'dictate', from: [18.9, -1.2] }),
      l_rep: st(-1.9, 0.35, 160, { armL: ARMS.back, armR: ARMS.back }, { speed: 1.4, act: 'laugh' }),
    },
  },
  {
    id: 'star2',
    look: STARIK2,
    talk: 'stariki',
    spots: {
      desk: atDesk(DESK_B, 0.62, {}, { act: 'write', out: [DESK_B.x + 0.62, DESK_B.z + 0.95] }),
      up: atDesk(DESK_B, 0.62, { bow: 0, head: [30, -2, 0], armL: GESTURE }, { act: 'talk', out: [DESK_B.x + 0.62, DESK_B.z + 0.95] }),
      five: st(17.08, -1.02, -112, { armR: [60, -10, 30, -10], bow: 12, head: [0, 10, 0] }, { from: [17.6, 0.4] }),
      l_rep: st(2.15, 0.5, -150, { armL: ARMS.back, armR: ARMS.back }, { speed: 1.4, act: 'laugh' }),
    },
  },
  {
    id: 'yunosha',
    look: YUNOSHA,
    talk: 'yunosha',
    spots: {
      desk: atDesk(D2, 0.62, { bow: 2, head: [0, -4, 0], armL: DESK_ARM, armR: DESK_ARM }, { act: 'talk' }),
      l_sek: st(-4.35, -1.05, -105, { armL: ARMS.back, armR: ARMS.back }, { from: [-4.4, 0.6], act: 'laugh' }),
      l_rep: st(-1.45, -1.35, 140, { armL: ARMS.back, armR: ARMS.back }, { speed: 1.4, act: 'laugh' }),
      mest: sit(MEST_X - 0.55, -3.95, 0, { head: [10, 4, 0], armL: [40, -8, 56, -24], armR: [40, -8, 56, -24] }, { act: 'nod' }),
    },
  },
  {
    id: 'stepa',
    look: STEPA,
    talk: 'stepa',
    spots: {
      enter: st(-0.32, -1.72, -158, { armR: [44, 40, 30, 0], armL: ARMS.down, head: [0, 4, 0] }, { from: [1.9, 0.75], speed: 1.2, act: 'talk' }),
      run: st(9.4, 0.95, 90, { bow: 8, armL: [40, 10, 60, 0], armR: [60, -10, 40, 0] }, { speed: 2.2 }),
    },
  },
  {
    id: 'gritsa',
    look: GRITSA,
    talk: 'gritsa',
    spots: {
      enter: st(0.62, -1.3, -150, { armL: ARMS.front, armR: ARMS.front }, { from: [2.5, 0.75], speed: 1.1 }),
      stand: st(0.1, -2.75, -137, { armL: ARMS.front, armR: ARMS.front }, { speed: 1.1 }),
      paper: st(0.1, -2.75, -137, { armL: ARMS.front, armR: [72, -8, 14, 0], head: [0, -4, 0] }, { hold: 'clip' }),
      ask: st(0.1, -2.75, -137, { armL: [44, -16, 70, -40], armR: [44, -16, 70, -40], head: [0, -6, 0] }, { act: 'talk' }),
      // гл. XXIX: «покидала негостеприимный стан канцелярий» — из главного подъезда тротуаром направо
      uhod: st(12.5, 4.6, 90, { armL: ARMS.front, armR: ARMS.front }, { y: YG, from: [ENTR_X, 1.85], via: [[ENTR_X + 0.4, 3.5]], speed: 0.7, vanish: true }),
    },
  },
  // ── гл. XXIX: Никифор Ляпис-Трубецкой ──
  {
    id: 'lyapis',
    look: LYAPIS,
    talk: 'lyapis',
    spots: {
      ulica: st(-24.7, 4.1, 70, { armL: ARMS.down, armR: [20, -6, 30, 0], head: [0, -6, 0] }, { y: YG, from: [-30.2, 4.45], speed: 0.9, act: 'talk' }),
      amb: st(AMB_X, 1.78, 180, {}, { y: YG, via: [[AMB_X - 0.3, 3.1]], speed: 0.9, vanish: true }),
      sekr: st(-6.65, -1.7, 78, { armL: ARMS.down, armR: [20, -6, 30, 0] }, { from: [-9.6, 0.75], speed: 1.0, frame: L_PARA }),
      ask: st(-6.65, -1.7, 82, { bow: 14, head: [0, 12, 0], armL: ARMS.down, armR: [52, -10, 66, -30] }, { act: 'talk', frame: L_PARA }),
      boast: st(-6.65, -1.7, 80, { bow: -10, head: [0, -14, 0], armL: ARMS.chest, armR: [112, 18, 26, 0] }, { act: 'talk', frame: L_PARA }),
      defend: st(-6.65, -1.7, 80, { armL: [60, 30, 60, 0], armR: [60, 30, 60, 0], head: [0, -4, 0] }, { act: 'shout', frame: L_PARA }),
      shout: st(-6.65, -1.7, 84, { armL: [150, 20, 30, 0], armR: [90, -20, 30, 0], head: [0, -10, 0] }, { act: 'shout', frame: L_PARA }),
      drag: st(0.42, -4.48, 150, { lean: -6, bow: -8, armL: [40, 30, 30, 0], armR: [60, -10, 20, 0], head: [0, -6, 0] }, { speed: 1.55, frame: L_PARA2 }),
      rep: st(0.42, -4.48, 125, { armL: ARMS.down, armR: [30, -10, 40, -10], head: [0, 4, 0] }, { frame: L_PARA2 }),
      rep_in: st(0.42, -4.48, 125, { armL: ARMS.down, armR: [30, -10, 40, -10], head: [0, 4, 0] }, { snap: true, frame: L_PARA2 }),
      rep_tom: st(0.42, -4.48, -25, { armL: ARMS.down, armR: [30, -10, 40, -10], head: [0, 6, 0] }, { frame: L_PARA2 }),
      rep_ask: st(0.42, -4.48, 120, { armL: [44, 20, 60, 0], armR: [50, -20, 60, -10], head: [0, -4, 0] }, { act: 'talk', frame: L_PARA2 }),
      rep_shout: st(0.42, -4.48, 118, { armL: [150, 20, 30, 0], armR: [90, -20, 30, 0], head: [0, -10, 0] }, { act: 'shout', frame: L_PARA2 }),
      stul: st(0.42, -4.48, 112, { bow: 8, head: [0, 6, 0], armL: [56, 10, 70, -10], armR: [70, -14, 50, -20] }, { act: 'talk', frame: L_PARA2 }),
    },
  },
  // утренний поток служащих — к главному подъезду (идут по кругу, см. potokLoop)
  ...([
    [POMSCHET, -36.0, 4.6, 1.25, ''],
    [BARYSHNYA, -40.0, 3.95, 1.05, ''],
    [KURIER, 22.0, 4.2, 1.6, ''],
    [BRONEPOD, -31.0, 5.4, 1.45, ''],
    [TELEFONISTKA, 26.0, 3.85, 1.0, ''],
    [BARYSHNYA, 19.0, 5.0, 1.1, '#c8c0d0'],
    [TELEFONISTKA, -44.0, 4.9, 0.95, '#d8c8b8'],
  ] as [DollLook, number, number, number, string][]).map(
    ([look, x, z, speed, tintC], i): Actor => ({
      id: `potok${i + 1}`,
      look,
      tint: tintC || undefined,
      spots: { go: st(x, z, x < ENTR_X ? 90 : -90, {}, { y: YG, snap: true, speed }) },
    }),
  ),
  {
    id: 'ostap',
    look: OSTAP_DANDY,
    talk: 'ostap',
    spots: {
      corridor: st(-5.3, 0.88, 90, { armR: [24, -6, 40, -10], head: [0, -2, 0] }, { from: [-11.6, 0.45], speed: 1.25 }),
      sek: { ...LEFT_OF_DESK, from: [-7.6, 0.6], snap: true },
      kabinet: st(-12.1, -2.55, -140, { armR: GESTURE, armL: ARMS.down }, { from: [ED_DOOR.x0 + 0.4, 0.6] }),
      door: st(ED_DOOR.x0 + 0.35, -1.0, 170, { head: [0, 8, 0], armL: ARMS.back, armR: ARMS.back }, { from: [ED_DOOR.x0 + 0.4, 0.6] }),
      // гл. XXVI: «напустил на себя простецкий вид и предпринял обход редакционных помещений»
      obhod: st(-9.6, 0.8, -90, { armL: ARMS.back, armR: ARMS.back, head: [0, -4, 0] }, { from: [-5.3, 0.88], speed: 1.3, frame: OBHOD_FRAME }),
      mest: st(-21.15, -0.95, -150, { armL: ARMS.back, armR: ARMS.back, head: [10, 6, 0] }, { snap: true, frame: AVTO_FRAME }),
      kont: st(4.55, -1.55, -110, { armL: ARMS.back, armR: ARMS.back, head: [46, -8, 0] }, { snap: true, frame: KONT_FRAME }),
      rab: st(10.55, -3.35, 122, { armR: GESTURE, armL: ARMS.down, head: [0, 6, 0] }, { snap: true, frame: RAB_FRAME }),
      fel: st(-2.15, -3.4, 136, { armR: GESTURE, armL: ARMS.down, head: [0, 4, 0] }, { snap: true, frame: FEL_FRAME }),
      // в кабинет — сперва у самой двери (оказался сразу), потом к столу редактора
      kabvhod: st(ED_DOOR.x0 - 0.15, -1.55, -150, { armL: ARMS.back, armR: ARMS.back, head: [-20, 0, 0] }, { snap: true }),
      razv: st(-12.1, -2.55, -140, { armL: [66, -26, 48, -30], armR: [66, -26, 48, -30], head: [0, 16, 0] }, { hold: 'gazeta', frame: KAB2 }),
      oglyad: st(-12.1, -2.55, 96, { armL: [60, -24, 48, -30], armR: [60, -24, 48, -30], head: [-58, -4, 0] }, { hold: 'gazeta', frame: OGLYAD_FRAME }),
      pokaz: st(-12.3, -2.98, 178, { bow: 20, armR: [62, -6, 16, 0], armL: ARMS.back, head: [0, 20, 0] }, { frame: KAB2 }),
      laskovo: st(-12.1, -2.62, -142, { armL: ARMS.back, armR: ARMS.back, head: [0, 16, 0] }, { frame: KAB2 }),
      vyhod: st(-8.7, 0.86, 90, { armL: ARMS.back, armR: ARMS.back }, { via: [[-10.7, -1.3], [-10.15, 0.35]], speed: 1.05, frame: VYHOD_FRAME }),
    },
  },
]

/** Ход главы XXIV: кто где. 0 — убрать; базовый состав редакции стоит на местах, если не сказано иное. */
const BEATS: Record<string, Record<string, string>> = {
  sud: { sud: 'ask', sek: 'up', pasha: 'table' },
  persick: { sud: 'pushed', persick: 'enter', sek: 'up', pasha: 'table' },
  run: { sek: 'run', persick: 'run', reklama: 'run', zavkhoz: 'carry', pasha: 'table' },
  desk: { pasha: 'table' },
  artist: { khud: 'sek', sek: 'up', pasha: 'table' },
  art: { art2: 'table', art3: 'table', art4: 'table', art5: 'table', gor1: '0', gor2: '0' },
  deleg: { editor: 'explain', perevod: 'stand', arno: 'look', inostr1: 'look', inostr2: 'look', gor1: '0', gor2: '0' },
  semashko: { persick: 'semashko', sud: 'fight', sek: 'shout', pasha: 'table' },
  sudbyt: { sudbyt: 'approach', sud: 'pushed', pasha: 'table' },
  sill: { sudbyt: 'sill', sek: 'up', pasha: 'go', persick: 'enter' },
  five: { mash3: 'type', star1: 'five', star2: 'five', starsh: 'shout' },
  poet: { poet: 'corridor', mash3: 'type' },
  window: { poet: 'window', mash: 'window', mash3: 'type' },
  beg: { poet: 'beg', mash3: 'type' },
  rabkor: { poet: 'rabkor', chit2: 'read' },
  exped: { poet: 'exped', chit2: 'read' },
  kontora: { poet: 'kontora', avd: 'kontora' },
  flee: { poet: 'flee', avd: 'kontora' },
  avd: { avd: 'desk', sek: 'up' },
  desks: { avd: 'deskA', star1: 'up', star2: 'desk', gor1: '0', gor2: '0' },
  phone: { avd: 'deskB', star1: 'desk', star2: 'up', persick: 'phone', gor1: '0', gor2: '0' },
  tour: { persick: 'tour', avd: 'tour', yunosha: 'desk', star1: 'desk', star2: 'desk', schet: '0', gor1: '0', gor2: '0' },
  full: { persick: 'full', avd: 'full', yunosha: 'desk', sek: 'rep', star1: 'desk', star2: 'desk', schet: '0', gor1: '0', gor2: '0' },
  ostap: { sek: 'corridor', ostap: 'corridor' },
  // гл. XXVI: «уже шло заседание молодых автомобилистов»; в хронике пишет фельетонист, в секретариате — старики
  avto: { avd: 'mest', yunosha: 'mest', persick: 'mest', art2: 'mest', art3: 'mest', art4: 'mest', poet: 'fel', chit2: 'read', star1: 'desk', star2: 'desk', pasha: 'table' },
  // гл. XXIX: секретариат за работой; «десяток сотрудников «Станка»» — в секретариате и в соседней комнате (хроника)
  l_0: { sek: 'desk', star1: 'desk', star2: 'desk', pasha: 'table', gor1: '0', gor2: '0' },
  l_sek: { sud: 'l_sek', sudbyt: 'l_sek', reklama: 'l_sek', khud: 'l_sek', poet: 'l_sek', avd: 'l_sek', yunosha: 'l_sek', sek: 'l_laugh', star1: 'up', star2: 'up', pasha: 'table', gor1: '0', gor2: '0' },
  l_rep: { sud: 'l_rep', sudbyt: 'l_rep', reklama: 'l_rep', khud: 'l_rep', poet: 'l_rep', avd: 'l_rep', yunosha: 'l_rep', star1: 'l_rep', star2: 'l_rep', pasha: 'l_rep', sek: 'desk', gor1: '0', gor2: '0' },
}
/** Кто из толпы кричит «в один голос» (говорящий prisut). */
const CROWD = ['sud', 'sudbyt', 'reklama', 'khud', 'poet', 'avd', 'yunosha', 'star1', 'star2', 'pasha']

/** Комната, где стоит точка (для ходьбы коридором). */
function roomAt(x: number, z: number): string {
  if (z > ZR + 0.05) return 'corr'
  for (const id of ROOM_IDS) if (x >= RM[id].x0 - 0.1 && x <= RM[id].x1 + 0.1) return id
  return 'corr'
}

const tintCache = new Map<string, THREE.MeshStandardMaterial>()
/** Ещё одна кукла той же внешности: чуть другой тон (вся кукла — в одном материале). */
function tint(d: Doll, color: string): void {
  const base = dollMaterial()
  let m = tintCache.get(color)
  if (!m) {
    m = base.clone()
    m.onBeforeCompile = base.onBeforeCompile
    m.customProgramCacheKey = base.customProgramCacheKey
    m.color.set(color)
    tintCache.set(color, m)
  }
  const mm = m
  d.root.traverse((o) => {
    if (o instanceof THREE.Mesh && o.material === base) o.material = mm
  })
}

interface Live {
  a: Actor
  d: Doll
  cur: string
  seq: number
  act: Act
  ready: boolean
  rest: Record<string, number>
  spot: Spot | null
  phase: number
}

function people(k: Kit, P: Props, G: Garden, C: Corridor, views: Record<string, View3D>): void {
  // ── куклы ──
  const live: Live[] = ACTORS.map((a, i) => {
    const first = a.spots[a.base ?? Object.keys(a.spots)[0]]
    const d = doll(k, a.look, first.x, first.z, { ...STAND, ...(first.pose ?? {}), turn: first.turn })
    d.root.visible = false
    if (a.tint) tint(d, a.tint)
    if (a.talk) k.talker(a.talk, d)
    return { a, d, cur: '?', seq: 0, act: '', ready: false, rest: {}, spot: null, phase: i * 1.37 }
  })
  const byId = new Map(live.map((l) => [l.a.id, l]))
  if (import.meta.env.DEV) (window as unknown as { __stk: unknown }).__stk = { live, views }
  // реквизит в руках: подписной лист, телефонная трубка, стул с аукциона
  const sheetM = k.mat('#ffffff', { map: P.list, rough: 0.9 })
  const sheets = new Map<Live, THREE.Mesh>()
  for (const id of ['avd', 'persick']) {
    const l = byId.get(id)!
    const s = l.d.h / 1.75
    const m = new THREE.Mesh(new THREE.PlaneGeometry(0.21 * s, 0.3 * s), sheetM)
    m.position.set(0, -0.12 * s, 0.06 * s)
    m.rotation.set(-1.1, 0, 0)
    ;(m.material as THREE.Material).side = THREE.DoubleSide
    m.visible = false
    l.d.armR.c.add(m)
    sheets.set(l, m)
  }
  const persick = byId.get('persick')!
  for (const id of CROWD) k.talker('prisut', byId.get(id)!.d)
  // гл. XXIX: том Брокгауза в руках Персицкого
  const bookHand = new THREE.Group()
  {
    const s = persick.d.h / 1.75
    const blk = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.06, 0.18), [P.tomCover, P.tomCover, k.mat('#3a2418', { rough: 0.55 }), k.mat('#3a2418', { rough: 0.55 }), k.mat('#e6dcc2', { rough: 0.9 }), k.mat('#3a2418', { rough: 0.55 })])
    blk.castShadow = true
    bookHand.add(blk)
    bookHand.position.set(0.0, -0.1 * s, 0.1 * s)
    bookHand.rotation.set(-1.0, 0, 0.2)
    bookHand.visible = false
    persick.d.armR.c.add(bookHand)
  }
  // гл. XXVIII: бумажка в руке вдовы
  const clipHand = new THREE.Mesh(new THREE.PlaneGeometry(0.17, 0.13), P.clipM)
  {
    const gr = byId.get('gritsa')!
    const s = gr.d.h / 1.75
    clipHand.position.set(0, -0.11 * s, 0.05 * s)
    clipHand.rotation.set(-0.5, 0.3, 0)
    clipHand.visible = false
    gr.d.armR.c.add(clipHand)
  }
  const recvHand = new THREE.Group()
  {
    const s = persick.d.h / 1.75
    const blk = k.mat('#141210', { rough: 0.35 })
    const c1 = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.14, 8), blk)
    const c2 = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.013, 0.04, 10), blk)
    c2.position.y = -0.07
    recvHand.add(c1, c2)
    recvHand.position.set(0, -0.08 * s, 0.03 * s)
    recvHand.visible = false
    persick.d.armR.c.add(recvHand)
  }
  // гл. XXVI: развёрнутый «Станок» в руках у Остапа; телефонная трубка в руке у редактора
  const ostapL = byId.get('ostap')!
  const gazetaHand = new THREE.Group()
  {
    const s = ostapL.d.h / 1.75
    const src = P.deskGazeta.material as THREE.MeshStandardMaterial
    const gm = k.mat('#ffffff', { map: src.map ?? undefined, rough: 0.9, side: THREE.DoubleSide })
    for (const side of [-1, 1]) {
      const page = new THREE.Mesh(new THREE.PlaneGeometry(0.3 * s, 0.42 * s), gm)
      page.position.set(side * 0.145 * s, 0, side * -0.02 * s)
      page.rotation.y = side * -0.22
      page.castShadow = true
      gazetaHand.add(page)
    }
    gazetaHand.position.set(0, 0.36 * s, 0.36 * s)
    gazetaHand.rotation.set(-0.25, 0, 0)
    gazetaHand.visible = false
    ostapL.d.torso.add(gazetaHand)
  }
  const editorL = byId.get('editor')!
  const edRecv = new THREE.Group()
  {
    const s = editorL.d.h / 1.75
    const blk = k.mat('#141210', { rough: 0.35 })
    const c1 = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.14, 8), blk)
    const c2 = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.013, 0.04, 10), blk)
    c2.position.y = -0.07
    edRecv.add(c1, c2)
    edRecv.position.set(0, -0.08 * s, 0.03 * s)
    edRecv.visible = false
    editorL.d.armR.c.add(edRecv)
  }
  const zav = byId.get('zavkhoz')!
  const chair = P.edChair
  const chairHome = () => {
    k.root.add(chair.group)
    chair.group.position.set(ED_CHAIR[0], 0, ED_CHAIR[1])
    chair.group.rotation.set(0, ED_TURN * D2R, 0)
  }
  const chairCarry = () => {
    zav.d.root.add(chair.group)
    chair.group.position.set(0.42, 0.09, -0.32)
    chair.group.rotation.set(-0.34, Math.PI * 0.85, 0)
  }

  // ── городошники в саду ──
  const gor: Doll[] = [
    doll(k, GORODOSHNIK, GOROD.x - 6.2, GOROD.z + 5.4, { ...STAND, turn: 120, armR: [150, -10, 20, 0], armL: [40, 20, 30, 0] }),
    doll(k, GORODOSHNIK, GOROD.x - 7.6, GOROD.z + 6.2, { ...STAND, turn: 125, armL: ARMS.back, armR: ARMS.back }),
  ]
  for (const d of gor) d.root.position.y = YG
  tint(gor[1], '#dcd2c2')
  let dayTime = true
  let smokeOn = false
  // поэт бродит по коридору
  const wanderPts: P2[] = [
    [13.4, 0.95],
    [18.4, 1.05],
    [16.2, 0.6],
    [19.4, 0.8],
  ]
  let wanderI = 0
  let wanderBusy = false

  // ── расстановка ──
  const walkPose: Pose = { ...STAND }
  /** Дойти от точки a до точки b: из комнаты в комнату — через коридор. */
  const route = (ax: number, az: number, bx: number, bz: number): P2[] => {
    const ra = roomAt(ax, az)
    const rb = roomAt(bx, bz)
    const lane = 0.7
    if (ra === rb) return [[bx, bz]]
    const pts: P2[] = []
    if (ra !== 'corr') pts.push([ax, lane])
    if (rb !== 'corr') pts.push([bx, lane])
    pts.push([bx, bz])
    return pts
  }

  const go = (l: Live, key: string, instant: boolean) => {
    if (key === l.cur) return
    const prev = l.spot
    const sp = key && key !== '0' ? l.a.spots[key] ?? null : null
    l.cur = key
    const my = ++l.seq
    l.ready = false
    l.act = ''
    l.spot = sp
    const d = l.d
    const sh = sheets.get(l)
    if (sh) sh.visible = sp?.hold === 'sheet'
    if (l.a.id === 'gritsa') clipHand.visible = sp?.hold === 'clip'
    if (l === persick) {
      recvHand.visible = sp?.hold === 'receiver'
      bookHand.visible = sp?.hold === 'book'
    }
    if (l === ostapL) gazetaHand.visible = sp?.hold === 'gazeta'
    if (l === editorL) {
      edRecv.visible = sp?.hold === 'receiver'
      for (const o of P.edPhoneRecv) o.visible = !edRecv.visible
    }
    if (!sp) {
      d.root.visible = false
      return
    }
    const pose = { ...STAND, ...(sp.pose ?? {}) }
    const arrive = () => {
      if (l.seq !== my) return
      if (sp.vanish) {
        d.root.visible = false
        return
      }
      void d.pose({ ...pose, turn: sp.turn }, 0.45).then(() => {
        if (l.seq !== my) return
        l.rest = { ...d.v }
        l.act = sp.act ?? ''
        l.ready = true
      })
    }
    const wasVisible = d.root.visible && !!prev
    d.root.visible = true
    d.root.position.y = sp.y ?? 0
    if (l.a.id === 'poet') wanderBusy = false
    const start: P2 | null = instant || sp.snap ? null : wasVisible ? [d.root.position.x, d.root.position.z] : sp.from ?? null
    if (!start) {
      // сразу на место
      if (sp.vanish) {
        d.root.visible = false
        return
      }
      d.place(sp.x, sp.z, sp.turn)
      d.set({ ...pose, turn: sp.turn })
      l.rest = { ...d.v }
      l.act = sp.act ?? ''
      l.ready = true
      return
    }
    if (Math.hypot(start[0] - sp.x, start[1] - sp.z) < 0.3 && !sp.via) {
      // на том же месте — только сменить позу (сидящий не встаёт)
      d.place(sp.x, sp.z)
      arrive()
      return
    }
    const out = wasVisible ? prev?.out : undefined
    const path = sp.via ? [...(out ? [out] : []), ...sp.via, [sp.x, sp.z] as P2] : out ? [out, ...route(out[0], out[1], sp.x, sp.z)] : route(start[0], start[1], sp.x, sp.z)
    if (!wasVisible) d.place(start[0], start[1], turnTo(start[0], start[1], path[0][0], path[0][1]))
    d.set({ ...walkPose, turn: d.v.turn })
    const speed = sp.speed ?? 1.0
    const step = async (i: number): Promise<void> => {
      if (l.seq !== my) return
      if (i >= path.length) return arrive()
      await d.walkTo(path[i][0], path[i][1], speed)
      return step(i + 1)
    }
    void step(0)
  }

  const frameSpeakers = (f: Flags) => {
    const speakers = new Map<string, Live[]>()
    for (const l of live) if (l.a.talk && l.d.root.visible && l.spot) speakers.set(l.a.talk, [...(speakers.get(l.a.talk) ?? []), l])
    for (const [id, ls] of speakers) {
      const own = ls.find((l) => l.spot?.frame)
      if (own) {
        views[id] = own.spot!.frame!
        continue
      }
      // говорящий и собеседники рядом — в кадр
      const sps = ls.map((l) => l.spot!)
      const near = live.filter((o) => o.d.root.visible && o.spot && !ls.includes(o) && sps.some((s) => Math.hypot(o.spot!.x - s.x, o.spot!.z - s.z) < 2.0))
      const all = [...sps, ...near.map((o) => o.spot!)]
      let x0 = Infinity
      let x1 = -Infinity
      let z0 = Infinity
      let z1 = -Infinity
      for (const s of all) {
        x0 = Math.min(x0, s.x)
        x1 = Math.max(x1, s.x)
        z0 = Math.min(z0, s.z)
        z1 = Math.max(z1, s.z)
      }
      const cx = sps.reduce((a, s) => a + s.x, 0) / sps.length * 0.6 + (x0 + x1) / 2 * 0.4
      const cz = sps.reduce((a, s) => a + s.z, 0) / sps.length * 0.6 + (z0 + z1) / 2 * 0.4
      const span = Math.max(x1 - x0, (z1 - z0) * 0.5)
      const seated = sps.every((s) => s.pose?.sit)
      const w = Math.max(2.1, span * 1.25 + 1.3)
      views[id] = { at: [cx, (sps[0].y ?? 0) + (seated ? 0.95 : 1.2), cz + 0.15], w, h: w * 0.72, pitch: seated ? 9 : 5 }
    }
    // «закричали присутствующие в один голос» — вся толпа сотрудников
    views.prisut = f.beat === 'l_rep' ? REP_CROWD : SEK_CROWD
  }

  // первая расстановка (сцена только что появилась, поднято сохранение) — все сразу на местах
  let first = true
  k.flagHooks.push((f: Flags) => {
    const staff = f.staff !== '0'
    const beat = BEATS[f.beat ?? ''] ?? {}
    const instant = first || (import.meta.env.DEV && !!(window as unknown as { __stkNoWalk?: boolean }).__stkNoWalk)
    first = false
    for (const l of live) {
      const id = l.a.id
      const key = id.startsWith('potok') ? (f.potok === '1' ? 'go' : '') : (f[id] ?? beat[id] ?? (staff && l.a.base ? l.a.base : ''))
      go(l, key, instant)
    }
    // стул с аукциона
    const ch = f.chair ?? ''
    if (ch === 'carry') chairCarry()
    else chairHome()
    chair.group.visible = ch !== 'away'
    const ripped = ch === 'ripped'
    chair.cushion.visible = !ripped
    if (chair.ripped) chair.ripped.visible = ripped
    for (const im of P.edArm) im.visible = ch === 'away' || ch === 'carry'
    // реквизит и бумаги
    P.packard.visible = f.packard === '1'
    P.bonds.visible = f.bonds === '1' || f.beat === 'tour' || f.beat === 'full'
    P.deskList.visible = f.beat === 'tour' || f.beat === 'full' || f.list === 'full'
    P.receiver.visible = !recvHand.visible
    P.newton.visible = f.newton === '1'
    P.clipDesk.visible = f.vyrezka === 'desk'
    P.kajma.visible = f.kajma === '1'
    P.tom.visible = f.tom === 'open'
    P.deskGazeta.visible = f.gazeta === 'desk'
    const setState = <T>(tex: THREE.CanvasTexture, v: T, draw: (v: T) => (ctx: CanvasRenderingContext2D, w: number, h: number) => void) => {
      const s = tex.userData.state as { v: T }
      if (s.v === v) return
      s.v = v
      redraw(tex, draw(v))
    }
    setState(P.maket, (f.maket ?? '') as MaketState, maketDraw)
    setState(P.peredovaya, f.marks === '1', peredovayaDraw)
    setState(P.cartoon, (f.cartoon ?? '') as CartoonStage, cartoonDraw)
    setState(P.list, f.list === 'full', listDraw)
    // часы: обычно без двадцати пять, «Наступило самое горячее редакционное время — пять часов»
    const [hh, mm] = f.clock === 'five' ? [5, 0] : [4, 38]
    P.hands.minute.rotation.z = -(mm / 60) * Math.PI * 2
    P.hands.hour.rotation.z = -((hh % 12) / 12 + mm / 720) * Math.PI * 2
    // дверь кабинета редактора
    C.edDoor.rotation.y = f.door === 'open' ? -1.25 : 0
    smokeOn = f.smoke === '1'
    const gorOn = dayTime && f.gorod !== '0' && staff
    gor[0].root.visible = gorOn && (beat.gor1 ?? f.gor1) !== '0'
    gor[1].root.visible = gorOn && (beat.gor2 ?? f.gor2) !== '0'
    frameSpeakers(f)
  })
  k.timed.push((time) => {
    dayTime = time !== 'evening'
  })

  // ── гл. XXIX: утренний поток служащих — тротуаром к главному подъезду, по ступеням, в двери ──
  const potok = live.filter((l) => l.a.id.startsWith('potok'))
  const busy = new Map<Live, number>()
  const potokLoop = (l: Live, i: number) => {
    if (busy.get(l) === l.seq || !l.ready || !l.d.root.visible || l.cur !== 'go') return
    busy.set(l, l.seq)
    const my = l.seq
    const sp = l.spot!
    const side = sp.x < ENTR_X ? -1 : 1
    const lane = sp.z
    const path: P2[] = [
      [ENTR_X + side * (1.3 + (i % 3) * 0.25), lane - 0.3],
      [ENTR_X + side * 0.35, 2.4],
      [ENTR_X + side * 0.12, 1.78],
    ]
    const speed = sp.speed ?? 1.2
    const run = async () => {
      for (const p of path) {
        if (l.seq !== my) return
        await l.d.walkTo(p[0], p[1], p === path[2] ? 0.7 : speed)
      }
      if (l.seq !== my) return
      l.d.root.visible = false
      await l.d.wait(1.5 + (i % 4) * 0.9)
      if (l.seq !== my) return
      l.d.place(sp.x, lane, sp.turn)
      l.d.root.visible = true
      busy.delete(l)
    }
    void run()
  }
  /** «Среди них двигался Никифор Ляпис»: двое-трое служащих идут тротуаром рядом с ним. */
  const escort = () => {
    const near: [string, number, number][] = [
      ['potok2', -29.0, 3.85],
      ['potok7', -31.2, 5.0],
      ['potok4', -27.4, 5.35],
    ]
    for (const [id, x, z] of near) {
      const l = byId.get(id)!
      if (!l.d.root.visible || l.cur !== 'go') continue
      l.seq++
      l.d.place(x, z, 90)
    }
  }
  let lastLy = ''
  k.flagHooks.push((f: Flags) => {
    const ly = f.lyapis ?? ''
    if (ly === 'ulica' && lastLy !== 'ulica') escort()
    lastLy = ly
  })
  /** Первая расстановка потока: каждый — уже на полпути, чтобы поток шёл сразу. */
  let potokSeeded = false
  const seedPotok = () => {
    potok.forEach((l, i) => {
      const sp = l.spot
      if (!sp) return
      const frac = [0.55, 0.3, 0.6, 0.75, 0.25, 0.45, 0.15][i % 7]
      l.d.place(sp.x + (ENTR_X - sp.x) * frac, sp.z, sp.turn)
    })
  }

  // ── живая игра: занятия кукол, дымок, городки, воробьи ──
  k.anim((t, dt) => {
    if (potok.some((l) => l.ready && l.d.root.visible)) {
      if (!potokSeeded) {
        potokSeeded = true
        seedPotok()
      }
      potok.forEach((l, i) => potokLoop(l, i))
    } else potokSeeded = false
    // на улице: ступени главного подъезда и порог амбулатории
    for (const l of live) {
      if (!l.d.root.visible || !l.spot || l.spot.y !== YG) continue
      const p = l.d.root.position
      p.y = YG + stepY(p.x, p.z)
    }
    for (const l of live) {
      if (!l.ready || !l.d.root.visible) continue
      const v = l.d.v
      const r = l.rest
      const p = l.phase
      switch (l.act) {
        case 'type': {
          const a = Math.sin(t * 17 + p) * 7
          const b = Math.sin(t * 15.3 + p * 2) * 7
          v.armL2 = r.armL2 + a
          v.armR2 = r.armR2 + b
          v.headY = r.headY + Math.sin(t * 0.7 + p) * 6
          break
        }
        case 'read':
          v.headX = r.headX + Math.sin(t * 0.5 + p) * 3
          v.headY = r.headY + Math.sin(t * 0.23 + p) * 8
          break
        case 'write':
          v.armR2 = r.armR2 + Math.sin(t * 6 + p) * 6
          v.armR1 = r.armR1 + Math.sin(t * 3 + p) * 4
          break
        case 'draw':
          v.armR1 = r.armR1 + Math.sin(t * 2.2 + p) * 10
          v.armR2 = r.armR2 + Math.sin(t * 3.1 + p) * 8
          v.headY = r.headY + Math.sin(t * 0.6 + p) * 5
          break
        case 'scrape':
          v.armR2 = r.armR2 + Math.sin(t * 11 + p) * 5
          v.armR1 = r.armR1 + Math.sin(t * 5.5 + p) * 3
          break
        case 'nod': {
          // «быстро кивая головой то на ручку, то на гостей»
          const s = Math.sin(t * 0.9 + p)
          v.headY = r.headY + (s > 0 ? 38 : -6) * Math.min(1, Math.abs(s) * 3)
          v.headX = r.headX + Math.max(0, Math.sin(t * 7 + p)) * 9
          v.armR0 = r.armR0 + (s > 0 ? 14 : 0)
          break
        }
        case 'laugh':
          v.bow = r.bow + Math.max(0, Math.sin(t * 6 + p)) * 7
          v.headX = r.headX - Math.max(0, Math.sin(t * 6 + p)) * 6
          break
        case 'shout':
          v.armR0 = r.armR0 + Math.sin(t * 4.5 + p) * 22
          v.armR2 = r.armR2 + Math.sin(t * 4.5 + p) * 16
          v.headX = r.headX + Math.sin(t * 9 + p) * 4
          break
        case 'dictate':
          v.armR0 = r.armR0 + Math.sin(t * 2.4 + p) * 16
          v.headY = r.headY + Math.sin(t * 1.1 + p) * 8
          break
        case 'tie':
          v.armL1 = r.armL1 + Math.sin(t * 3 + p) * 10
          v.armR1 = r.armR1 - Math.sin(t * 3 + p) * 10
          v.bow = r.bow + Math.sin(t * 1.5 + p) * 3
          break
        case 'abacus':
          v.armR1 = r.armR1 + (Math.sin(t * 5 + p) > 0.6 ? 6 : 0)
          v.headX = r.headX + Math.sin(t * 0.4 + p) * 3
          break
        case 'phone':
          v.headY = r.headY + Math.sin(t * 0.8 + p) * 6
          break
        case 'talk':
          v.armR0 = r.armR0 + Math.sin(t * 1.9 + p) * 8
          v.armR2 = r.armR2 + Math.sin(t * 2.3 + p) * 6
          break
        case 'wander':
          if (!wanderBusy) {
            wanderBusy = true
            const my = l.seq
            const [x, z] = wanderPts[wanderI++ % wanderPts.length]
            void l.d.walkTo(x, z, 0.6).then(() => l.d.wait(1.6)).then(() => {
              wanderBusy = false
              if (l.seq !== my) l.ready = false
            })
          }
          break
      }
    }
    // дымок над машинками
    for (const s of P.smoke) {
      const sd = s.userData.seed as number
      const [x, z] = s.userData.base as P2
      const q = (t * 0.22 + sd) % 1
      s.visible = smokeOn
      if (!smokeOn) continue
      s.position.set(x + Math.sin(t * 0.8 + sd * 5) * 0.06, 0.95 + q * 0.75, z + 0.02)
      s.scale.setScalar(0.12 + q * 0.35)
      s.material.opacity = 0.45 * Math.sin(q * Math.PI)
    }
    // городки: замах, палка летит, рюхи разлетаются
    {
      const cyc = 5.2
      const q = (t % cyc) / cyc
      const thrower = gor[0]
      thrower.v.armR0 = q < 0.25 ? 150 - q * 200 : q < 0.32 ? 100 - (q - 0.25) * 1400 : 30
      const [sx, sz] = [GOROD.x - 6.0, GOROD.z + 5.2]
      const flying = q > 0.3 && q < 0.55
      G.bat.visible = gor[0].root.visible
      if (flying) {
        const u = (q - 0.3) / 0.25
        G.bat.position.set(sx + (GOROD.x - sx) * u, YG + 1.4 - u * 1.25 + Math.sin(u * Math.PI) * 0.9, sz + (GOROD.z - sz) * u)
        G.bat.rotation.y = u * 14
      } else if (q <= 0.3) {
        G.bat.position.set(sx + 0.3, YG + 1.6, sz - 0.1)
        G.bat.rotation.y = 0.4
      } else G.bat.position.set(GOROD.x + 0.4, YG + 0.03, GOROD.z - 0.3)
      const hit = q > 0.55 ? clamp01((q - 0.55) / 0.2) : 0
      G.pins.forEach((m, i) => {
        const a = (i / 5) * Math.PI * 2
        const bx = GOROD.x + Math.cos(a) * 0.18
        const bz = GOROD.z + Math.sin(a) * 0.18
        const fly = hit * (0.6 + i * 0.25)
        m.position.set(bx - fly * 0.8, YG + Math.sin(hit * Math.PI) * 0.35 * (i % 2 ? 1 : 0.6), bz - fly * (i - 2) * 0.3)
        m.rotation.z = hit * (1.5 + i * 0.3)
        m.visible = gor[0].root.visible || true
      })
    }
    // воробьи прыгают по дорожке, вспархивают
    G.birds.forEach((b) => {
      const sd = b.userData.seed as number
      const c = (t * 0.25 + sd) % 1
      const hop = Math.abs(Math.sin(t * 6 + sd * 3)) * 0.08
      const flying = c > 0.82
      const x = GOROD.x - 7 + ((sd * 7.3) % 6) + Math.sin(t * 0.3 + sd) * 1.2
      const z = GOROD.z + 2.5 + Math.sin(sd * 3.1) * 1.4
      b.position.set(x, YG + 0.07 + (flying ? Math.sin(((c - 0.82) / 0.18) * Math.PI) * 2.5 : hop), z)
      b.rotation.y = sd * 2 + Math.sin(t + sd)
      const flap = flying ? Math.sin(t * 40) * 0.8 : 0
      ;(b.children[1] as THREE.Mesh).rotation.z = flap
      ;(b.children[2] as THREE.Mesh).rotation.z = -flap
    })
    void dt
  })
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  // суббота, пять часов: тёплое солнце из сада, через окна — на столы и полы
  day: {
    sky: ['#a9bcc6', '#d6d8cc', '#efe6cc'],
    sun: { dir: [0.38, 0.52, -0.76], color: '#ffe0aa', power: 3.8 },
    hemi: { sky: '#ece2c8', ground: '#6a5640', power: 1.15 },
    fog: { color: '#e2d8c0', density: 0.0035 },
    exposure: 1.22,
    sat: 0.46,
    clouds: { color: '#fffaf0', opacity: 0.35 },
    ink: '#22160c',
    paper: '#f2e2c0',
    vignette: 0.42,
  },
  // вечер: «В коридорах зажглись несветлые лампы. Все лампы, все коридоры и все двери были одинаковы»
  evening: {
    sky: ['#0e1626', '#1e2c44', '#3a4a60'],
    sun: { dir: [0.3, 0.45, -0.84], color: '#7e94b8', power: 0.7 },
    hemi: { sky: '#5a6a84', ground: '#2e2620', power: 0.45 },
    fog: { color: '#1a1e26', density: 0.006 },
    exposure: 1.45,
    sat: 0.44,
    stars: 0.3,
    lit: true,
    ink: '#0f0c0a',
    paper: '#efdfc4',
    vignette: 0.58,
  },
  // утро: солнце с улицы, низкое, в коридор и комнаты
  morning: {
    sky: ['#b6c4cc', '#dcdcd0', '#f0e4c8'],
    sun: { dir: [-0.45, 0.36, 0.82], color: '#ffe8c4', power: 3.2 },
    hemi: { sky: '#e0dccc', ground: '#5e5244', power: 1.0 },
    fog: { color: '#dcd6c6', density: 0.004 },
    exposure: 1.2,
    sat: 0.44,
    clouds: { color: '#fffaf2', opacity: 0.3 },
    ink: '#1e160e',
    paper: '#f0e2c4',
    vignette: 0.42,
  },
}

// ───────────── виды ─────────────

const roomView = (id: RoomId, w?: number): View3D => {
  const r = RM[id]
  const ww = w ?? r.x1 - r.x0 + 1.0
  return { at: [mid(r), 1.5, -3.0], w: ww, h: Math.max(3.9, ww * 0.6), pitch: 4 }
}

const views: Record<string, View3D> = {
  wide: { at: [(XBL + XBR) / 2, 6.6, -2.0], w: 56, h: 26, pitch: 3 },
  floor: { at: [-5.0, 1.7, -2.4], w: 25, h: 7.6, pitch: 3 },
  // секретариат
  sekr: roomView('sek'),
  sekdesk: { at: [SEK_DESK.x, 0.95, SEK_DESK.z - 0.1], w: 2.4, h: 1.5, pitch: 20 },
  maket: { at: [SEK_DESK.x - 0.2, 0.78, SEK_DESK.z + 0.05], w: 0.62, h: 0.5, pitch: 55 },
  peredovaya: { at: [SEK_DESK.x + 0.38, 0.78, SEK_DESK.z + 0.02], w: 0.5, h: 0.6, pitch: 70 },
  clock: { at: CLOCK, w: 0.9, h: 0.75, pitch: 2 },
  sill: { at: [SILL_X, 1.45, ZB - 0.1], w: 2.2, h: 2.6, pitch: 3 },
  garden: { at: [GOROD.x - 2.2, YG + 0.7, GOROD.z + 2.8], w: 4.0, h: 8.6, pitch: 26, yaw: 4 },
  phone: { at: [-3.15, 1.4, -1.1], w: 2.4, h: 2.0, yaw: -24, pitch: 4 },
  desks: { at: [SEK_DESK.x, 1.15, -2.3], w: 6.6, h: 3.4, pitch: 6 },
  packard: { at: [DESK_A.x, 0.86, DESK_A.z - 0.05], w: 0.9, h: 0.6, pitch: 16 },
  // коридор
  corridor: { at: [-6.0, 1.45, 0.6], w: 12.0, h: 4.4, pitch: 4 },
  run: RUN_FRAME,
  carry: { at: [-8.55, 1.0, 1.45], w: 2.8, h: 2.1, pitch: 6 },
  hall: { at: [17.2, 1.5, 0.6], w: 7.0, h: 3.6, yaw: -40, pitch: 4 },
  window: WINDOW_FRAME,
  entry: { at: [XL + 1.2, 1.5, 0.6], w: 3.6, h: 3.2, yaw: 52, pitch: 3 },
  // художественный отдел
  art: roomView('art'),
  cartoon: { at: [DRAFT.x, 0.9, DRAFT.z], w: 0.76, h: 0.6, yaw: 180, pitch: 58 },
  tables: { at: [ART_TABLE.x - 0.1, 0.55, ART_TABLE.z + 0.7], w: 3.0, h: 1.9, pitch: 26 },
  scraps: { at: [-18.7, 0.05, -1.95], w: 1.3, h: 0.9, pitch: 40 },
  artists: { at: [ART_TABLE.x + 0.2, 1.05, ART_TABLE.z - 0.3], w: 3.8, h: 2.2, pitch: 12 },
  // кабинет редактора
  kabinet: { at: [mid(RM.red), 1.85, -3.1], w: 6.4, h: 4.2, pitch: 4 },
  pen: { at: [-14.4, 1.9, -5.35], w: 1.9, h: 4.0, yaw: 14, pitch: 3 },
  nib: { at: [-14.62, 3.1, -5.66], w: 1.0, h: 0.95, yaw: 16, pitch: -6 },
  editor: { at: [ED_CHAIR[0] + 0.3, 1.0, ED_CHAIR[1] + 0.2], w: 2.4, h: 1.7, pitch: 7 },
  stul: { at: [ED_CHAIR[0] + 0.05, 0.7, ED_CHAIR[1] + 0.05], w: 1.5, h: 1.3, yaw: 18, pitch: 9 },
  guests: { at: [-11.6, 1.15, -2.9], w: 4.0, h: 2.4, pitch: 9 },
  door: { at: [(ED_DOOR.x0 + ED_DOOR.x1) / 2, 1.3, ZR], w: 1.8, h: 2.8, yaw: -18, pitch: 2 },
  // остальные комнаты
  rep: roomView('rep'),
  tour: { at: [0.1, 1.15, -2.3], w: 3.6, h: 2.4, pitch: 8 },
  list: { at: [D2.x + 0.05, 0.78, D2.z - 0.15], w: 0.8, h: 0.6, pitch: 60 },
  bonds: { at: [D2.x - 0.12, 0.78, D2.z + 0.18], w: 0.6, h: 0.45, pitch: 60 },
  kontora: roomView('kont'),
  exped: roomView('exp'),
  rabkor: roomView('rab'),
  kipy: { at: [R1.x, 0.95, R1.z + 0.05], w: 1.8, h: 1.1, pitch: 20 },
  typing: roomView('mash'),
  mestkom: roomView('mest'),
  // говорящие (пересчитываются по флагам)
  sek: { at: [SX, 0.95, SZ + 0.3], w: 2.2, h: 1.6, pitch: 8 },
  sud: { at: [SEK_DESK.x - 0.6, 1.2, -3.2], w: 2.4, h: 1.8 },
  persick: { at: [SEK_DESK.x + 0.6, 1.2, -3.2], w: 2.4, h: 1.8 },
  reklama: RUN_FRAME,
  zavkhoz: RUN_FRAME,
  khud: { at: [DRAFT.x, 1.0, DRAFT.z - 0.5], w: 2.2, h: 1.6 },
  perevod: { at: [-11.2, 1.2, -3.1], w: 3.6, h: 2.2 },
  inostr: { at: [-11.1, 1.0, -2.3], w: 3.6, h: 2.1, pitch: 8 },
  sudbyt: { at: [SEK_DESK.x - 0.6, 1.2, -3.2], w: 2.4, h: 1.8 },
  mash: WINDOW_FRAME,
  poet: { at: [16.0, 1.2, 0.9], w: 2.4, h: 1.8 },
  avd: { at: [SEK_DESK.x + 0.3, 1.1, -3.1], w: 2.4, h: 1.8 },
  stariki: { at: [SEK_DESK.x, 1.1, -2.0], w: 6.4, h: 3.0, pitch: 6 },
  yunosha: { at: [0.6, 1.0, -2.4], w: 2.4, h: 1.7, pitch: 8 },
  ostap: { at: [-4.7, 1.25, 0.8], w: 2.6, h: 1.9 },
  // гл. XXIX: утро у подъезда
  ulica: { at: [-12.6, YG + 3.6, 3.0], w: 25, h: 11, pitch: 3 },
  potok: { at: [-5.6, YG + 1.55, 4.1], w: 11, h: 5.6, pitch: 3 },
  vhod: { at: [ENTR_X, YG + 2.3, 3.5], w: 7.8, h: 5.6, pitch: 3 },
  sredi: { at: [-26.3, YG + 1.35, 4.0], w: 7.4, h: 4.2, pitch: 3 },
  ambulat: { at: [AMB_X + 0.35, YG + 1.65, 3.3], w: 4.4, h: 3.6, pitch: 3 },
  okna5: { at: [-12.6, 3 * FL + 1.6, ZF], w: 19, h: 11, pitch: -9 },
  // гл. XXIX: секретариат и соседняя комната
  sekr2: { at: [-6.0, 1.45, -2.25], w: 6.4, h: 4.2, pitch: 8 },
  para: L_PARA,
  sosed: { at: [-0.45, 1.55, -2.7], w: 5.4, h: 4.2, pitch: 12 },
  para2: L_PARA2,
  kajma: { at: [KAJMA[0], KAJMA[1], KAJMA[2] + 0.1], w: 1.0, h: 1.15, pitch: 2 },
  tom: { at: [TOM[0], TOM[1] + 0.06, TOM[2]], w: 0.66, h: 0.5, pitch: 60 },
  lyapis: L_PARA,
  prisut: SEK_CROWD,
  // гл. XXVI: обход редакции и кабинет редактора
  avto: AVTO_FRAME,
  obhod: OBHOD_FRAME,
  kab2: KAB2,
  zamok: { at: [LOCK[0] + 0.08, 1.28, LOCK[2]], w: 0.95, h: 0.9, yaw: 162, pitch: -4 },
  steklo: { at: [LOCK[0] + 0.12, 1.2, ZR], w: 0.9, h: 0.8, yaw: -12, pitch: 2 },
  gazeta: { at: GZ_NOTE, w: 0.4, h: 0.32, yaw: 30, pitch: 60 },
  redaktor: KAB2,
  // гл. XXVIII
  newton: { at: [-1.62, 1.55, -4.2], w: 2.5, h: 2.4, pitch: 6 },
  vyrezka: { at: [D1.x - 0.2, 0.79, D1.z - 0.18], w: 0.46, h: 0.38, pitch: 58 },
  botinki: { at: [-0.82, 0.14, -2.95], w: 1.1, h: 0.8, pitch: 14 },
  stepa: { at: [0.0, 1.2, -1.6], w: 2.6, h: 1.9 },
  gritsa: { at: [0.1, 1.2, -2.6], w: 2.6, h: 1.9 },
}

export const stanok3d: Scene3D = {
  id: 'stanok',
  title: 'Редакция газеты «Станок»',
  fov: 30,
  shadow: { center: [-5, 1.5, -3], size: 30 },
  cast: [
    SEKRETAR,
    SUDEIKIN,
    PERSICK,
    REKLAMA,
    ZAVKHOZ,
    KHUDOZHNIK,
    KHUD2,
    KHUD3,
    REDAKTOR,
    PEREVODCHIK,
    ARNO,
    INOSTR_KOTELOK,
    INOSTRANKA,
    SUDIBYT,
    PASHA,
    MASHINISTKA,
    MASH2,
    STARSHAYA,
    POET,
    CHITCHIK1,
    CHITCHIK2,
    EKSPEDITOR,
    SCHETOVOD,
    AVDOTYEV,
    STARIK1,
    STARIK2,
    YUNOSHA,
    OSTAP_DANDY,
    STEPA,
    GRITSA,
    GORODOSHNIK,
    LYAPIS,
    POMSCHET,
    BARYSHNYA,
    KURIER,
    BRONEPOD,
    TELEFONISTKA,
  ],
  defaultTime: 'day',
  times,
  build(k) {
    const M = mats(k)
    const O = officeMats(k)
    shell(k, M)
    facade(k, M)
    landing(k, M)
    street(k)
    const G = garden(k)
    const C = corridor(k, M, O)
    const P = rooms(k, M, O)
    people(k, P, G, C, views)
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(stanok3d.hotspots)) k.ball(0.03, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
    // софиты над кукольным домиком: заливающий свет спереди; вечером — тёплый, как лампы
    const fills = [-17, -4, 10].map((x) => {
      const l = new THREE.PointLight(new THREE.Color('#fff1dc'), 46, 26, 1.2)
      l.position.set(x, 2.6, 7.5)
      k.root.add(l)
      return l
    })
    // гл. XXVI: отсвет у двери кабинета изнутри — американский замок виден, а не чернеет
    const doorGlow = new THREE.PointLight(new THREE.Color('#fff0d8'), 2.2, 2.6, 1.6)
    doorGlow.position.set(LOCK[0] + 0.25, 1.5, LOCK[2] - 0.9)
    k.root.add(doorGlow)
    const lamps = [-12.3, -2.2, 12.0].map((x) => {
      const l = new THREE.PointLight(new THREE.Color('#ffc884'), 0, 9, 1.6)
      l.position.set(x, H - 0.8, -2.0)
      k.root.add(l)
      return l
    })
    k.timed.push((time, lit) => {
      for (const l of fills) {
        l.color.set(lit ? '#ffcf96' : '#fff1dc')
        l.intensity = lit ? 22 : time === 'morning' ? 36 : 46
      }
      for (const l of lamps) l.intensity = lit ? 7 : 0
      C.globes.emissiveIntensity = lit ? 0.9 : 0
    })
  },
  views,
  hotspots: {
    maket: [SEK_DESK.x - 0.2, 0.8, SEK_DESK.z + 0.05],
    peredovaya: [SEK_DESK.x + 0.38, 0.8, SEK_DESK.z + 0.02],
    chair: [-8.45, 0.75, 1.72],
    cartoon: [DRAFT.x, 0.95, DRAFT.z],
    tables: [ART_TABLE.x - 0.2, 0.84, ART_TABLE.z + 0.25],
    scraps: [-18.6, 0.04, -1.9],
    pen: [-14.55, 2.3, -5.6],
    stul: [ED_CHAIR[0] - 0.12, 1.0, ED_CHAIR[1] - 0.15],
    garden: [SILL_X, 2.2, ZB - 0.3],
    clock: CLOCK,
    kipy: [R1.x + 0.1, 1.0, R1.z + 0.1],
    list: [D2.x + 0.05, 0.8, D2.z - 0.25],
    bonds: [D2.x - 0.12, 0.8, D2.z + 0.18],
    packard: [DESK_A.x, 0.85, DESK_A.z - 0.05],
    door: [ED_DOOR.x0 + 0.11, 1.0, ZR + 0.02],
    vyrezka: [D1.x - 0.2, 0.8, D1.z - 0.18],
    botinki: [-0.82, 0.06, -3.12],
    ambulat: [AMB_X, YG + 2.85, ZF + 0.03],
    kajma: [KAJMA[0], KAJMA[1], KAJMA[2] + 0.03],
    tom: [TOM[0], TOM[1] + 0.06, TOM[2]],
    // гл. XXVI
    zamok: [LOCK[0], LOCK[1], LOCK[2] - 0.03],
    gazeta: GZ_NOTE,
  },
}
