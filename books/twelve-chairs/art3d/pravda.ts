// Контора газеты «Старгородская правда» и улица перед нею — в объёме (глава XIX «Баллотировка по-европейски»).
// «Тогда вдова приняла радикальные меры. Она пошла в контору «Старгородской правды», и там ей живо состряпали
// объявление»; «— Это ваш сын? — участливо осведомились в конторе»; «Провожаемая странными взглядами, вдова ушла».
// По улице мимо конторы ходит трамвай: «К трамваю в Старгороде уже привыкли и садились в него безбоязненно.
// Кондуктора кричали свежими голосами: «Местов нет»»; «Инвалиды всех групп, женщины с детьми и Виктор Михайлович
// Полесов садились в вагоны с передней площадки. На крик: «Получите билеты!» — Полесов важно говорил: «Годовой» —
// и оставался рядом с вагоновожатым».
//
// Два места далеко друг от друга по X; зритель смотрит из +Z в −Z; тени идут за камерой (cameraRig).
//  A. Контора (x ≈ 0), в разрезе. Высокий барьер поперёк комнаты делит её надвое: слева — половина для публики
//     (входная дверь со стеклом, на котором изнутри видна перевёрнутая надпись «КОНТОРА», скамья для посетителей,
//     вешалка, печь-голландка, урна, плакат «Подписывайтесь…», доска «Тариф на объявления»); справа — служащие:
//     приёмщица объявлений за низким столом у самого барьера (бланк объявления, карандаш, чернильница), счетовод
//     со счётами и гроссбухами, машинистка за «Ундервудом»; стеллаж с подшивками газеты, несгораемый шкаф, часы,
//     дверь «Редакция», висячие лампы под зелёными абажурами. В окнах — улица.
//  B. Улица (x ≈ 40): двухэтажный каменный дом редакции — над дверью вывеска «СТАРГОРОДСКАЯ ПРАВДА · РЕДАКЦИЯ И
//     КОНТОРА», «ПРИЕМ ОБЪЯВЛЕНИЙ», витрина со свежими номерами, кумачовая растяжка между этажами; тротуар,
//     булыжная мостовая, трамвайный путь с контактным проводом, столб «ОСТАНОВКА ТРАМВАЯ»; светло-зелёный вагон
//     № 707 — вожатый на передней площадке, кондуктор с сумкой на задней, там же теснятся пассажиры.
//
// Время: day (по умолчанию), morning.
// Флаги:
//   widow  = street (идёт по тротуару к двери конторы) | enter (входит в контору, к барьеру) | counter (стоит у
//            барьера) | ask (наклонилась к приёмщице) | face («закрывая лицо платком») | proud («Законный. А что?»)
//            | fear («Вдова испугалась») | leave (уходит к двери: служащие провожают её взглядами)
//   clerk  = write (живо пишет объявление) | ask («участливо осведомились») | talk | advise («Вы бы в милицию…»)
//   office = look — все служащие смотрят на вдову («странными взглядами»); без флага — работают
//   tram   = stop (вагон у остановки) | go (трогается и уезжает вправо)
//   board  = 1 — инвалид и женщина с мальчиком садятся с передней площадки
//   pol    = board (Полесов поднимается на переднюю площадку) | front (стоит рядом с вагоновожатым) | proud
//            («важно говорил: «Годовой»») | itch (так и подмывает выложить секреты вожатому) | firm («крепился»)
//   kond   = shout («Местов нет») | tickets («Получите билеты!»)
// Виды: A — wide, kontora, okoshko, blank, klerki, dver, tarif; B — ulitsa, fasad, vyveska, vitrina, tram, konduktor,
// front, ploshchadka, godovoy. Говорящие: gritsa, vkontore (приёмщица), polesov — виды следуют за куклами.
// Предметы: obyavlenie (бланк с объявлением), vyveska, godovoy.
// (Разработка: ?hotdbg — красные бусины на местах меток.)

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Arm, type Doll, type Pose } from '../../../src/stage3d/doll'
import { type Flags, type Kit, type V3 } from '../../../src/stage3d/kit'
import { canvasTex, planks, plaster, signTex, speckle, stains } from '../../../src/stage3d/textures'
import { AD_1, AD_2, fitLine as fit, gazetaTex, SANS, wrapLines as wrap } from './parts/gazeta'
import { GRITSA, POLESOV } from './cast'
import { DRIVER } from './cast/ch13'
import { INVALID, KONDUKTOR, MALCHIK, MAMASHA, MASHINISTKA, PASSAZHIRY, PRIEMSHCHITSA, SCHETOVOD } from './cast/ch19'
import { hole, rep, room, sash, tm, wallX, wallZ } from './parts/cutaway'
import { abacusTpl, bentChairTpl, benchTpl, coatRackTpl, deskTpl, inkstandTpl, officeMats, paperPackTpl, phoneTpl, safeTpl, shelfTpl, stackTpl, stamp, tableTpl, typewriterTpl, urnTpl } from './parts/office'
import { rod } from './parts/shapes'
import { board, cameraRig, clamp, cobbleTex, Cue, inHand, lerp, plate, plateTex, SERIF, slabTex, smooth, stoneHouse, turnTo } from './parts/town'
import { TRAM, tramCar } from './parts/tramcar'

type P2 = [number, number]
const INK = '#1c1915'
const RED = '#c8321f'
const PAPER = '#efe6d0'

// ───────────── A. контора: размеры ─────────────

const A = { x0: -5.6, x1: 5.6, zb: -4.2, zf: 1.5, h: 3.4 }
const T = 0.4
/** Высокий барьер поперёк комнаты (вдоль Z): ось, концы, высота, толщина. */
const CNT = { x: -0.9, z0: -3.55, z1: 0.0, h: 1.05, d: 0.46 }
/** Низкий стол приёмщицы, приставленный к барьеру со стороны служащих. */
const LOW = { x0: CNT.x + CNT.d / 2, x1: CNT.x + CNT.d / 2 + 0.52, z0: -2.25, z1: -0.85, h: 0.74 }
/** Входная дверь (в задней стене) и окна на улицу. */
const DOOR = { x: -3.1, w: 0.95, h: 2.25 }
const WINS_A = [
  { x: -4.85, w: 0.9 },
  { x: 1.1, w: 1.15 },
  { x: 3.6, w: 1.15 },
]
const WIN_Y = 1.0
const WIN_H = 1.75
/** Где кто: вдова у барьера, приёмщица, счетовод, машинистка. */
const W_CNT = { x: CNT.x - CNT.d / 2 - 0.36, z: -1.55 }
const W_DOOR: P2 = [DOOR.x, A.zb + 0.5]
const W_OUT: P2 = [DOOR.x, A.zb - 0.5]
const P_SEAT = { x: LOW.x1 + 0.12, z: -1.55, turn: -90 }
const BUH = { x: 2.15, z: -2.75 }
const MASH = { x: 4.05, z: -0.95 }
/** Бланк объявления на столе приёмщицы. */
const BLANK: V3 = [LOW.x0 + 0.24, LOW.h + 0.006, -1.22]

// ───────────── B. улица: размеры ─────────────

const XS = 40
/** Дом редакции: левый край, ширина, высота этажа, цоколь. */
const HOUSE = { x0: XS - 11, w: 22, fh: 3.7, plinth: 0.3 }
const DOOR_B = { x: 7.0, w: 1.7, h: 2.65 }
const CURB_Z = 2.6
const WALK_H = 0.12
const TRACK_Z = 6.6
/** Где останавливается вагон (середина) и где он стоит на остановке. */
const TRAM_X = XS + 2.2
const STOP: P2 = [TRAM_X + 6.2, TRACK_Z + 2.0]

// ───────────── помощники ─────────────

function point(k: Kit, p: V3, color: string, power: number, dist: number, decay = 1.4, parent?: THREE.Object3D): THREE.PointLight {
  const l = new THREE.PointLight(new THREE.Color(color), power, dist, decay)
  l.position.set(...p)
  ;(parent ?? k.root).add(l)
  return l
}

// ───────────── фактуры ─────────────

/** Бланк объявления — приёмщица пишет «живо», чернилами, с сокращениями. */
function blankTex(): THREE.CanvasTexture {
  return canvasTex('pr-blank', 512, 384, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#efe8d4'
    ctx.fillRect(0, 0, w, h)
    fit(ctx, '«СТАРГОРОДСКАЯ ПРАВДА» · КОНТОРА', w / 2, 20, 18, w - 40, { font: SERIF })
    fit(ctx, 'БЛАНК ДЛЯ ОБЪЯВЛЕНИЙ', w / 2, 42, 15, w - 60, { weight: 600 })
    ctx.strokeStyle = 'rgba(60,80,120,0.35)'
    ctx.lineWidth = 1
    for (let y = 74; y < h - 30; y += 30) {
      ctx.beginPath()
      ctx.moveTo(24, y)
      ctx.lineTo(w - 24, y)
      ctx.stroke()
    }
    ctx.font = `italic 400 22px ${SERIF}`
    ctx.fillStyle = 'rgba(30,34,70,0.92)'
    ctx.textBaseline = 'alphabetic'
    let y = 70
    for (const para of [AD_1, AD_2]) {
      for (const ln of wrap(ctx, para, w - 60)) {
        ctx.save()
        ctx.translate(28, y)
        ctx.rotate(-0.01 + rnd() * 0.012)
        ctx.fillText(ln, 0, 0)
        ctx.restore()
        y += 30
      }
    }
    fit(ctx, 'Принято. Три раза.', w - 110, h - 18, 16, 190, { font: SERIF, italic: true, weight: 400, color: 'rgba(30,34,70,0.85)' })
    stains(ctx, w, h, rnd, 3, 0.12, 0.3)
  })
}

/** Доска «Тариф на объявления». */
function tarifTex(): THREE.CanvasTexture {
  return canvasTex('pr-tarif', 256, 320, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#e8e0ca'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = INK
    ctx.lineWidth = 4
    ctx.strokeRect(8, 8, w - 16, h - 16)
    fit(ctx, 'ТАРИФ', w / 2, 40, 34, w - 40)
    fit(ctx, 'НА ОБЪЯВЛЕНИЯ', w / 2, 72, 20, w - 40, { weight: 500 })
    const rows = [
      ['Строка петита', '30 к.'],
      ['Перед текстом', '60 к.'],
      ['Розыск, утеря', '25 к.'],
      ['Публикации', '50 к.'],
      ['Повторно', 'скидка'],
    ]
    rows.forEach(([a, b], i) => {
      fit(ctx, a, 24, 116 + i * 36, 18, 150, { font: SERIF, weight: 400, align: 'left' })
      fit(ctx, b, w - 24, 116 + i * 36, 18, 70, { font: SERIF, weight: 700, align: 'right' })
    })
    fit(ctx, 'Деньги — вперед', w / 2, h - 30, 18, w - 40, { font: SERIF, italic: true, weight: 400, color: RED })
    stains(ctx, w, h, rnd, 4, 0.16, 0.3)
  })
}

/** Плакат «Подписывайтесь на «Старгородскую правду»». */
function posterTex(): THREE.CanvasTexture {
  return canvasTex('pr-poster', 256, 360, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#e6dcc4'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = RED
    ctx.fillRect(0, 0, w, 110)
    fit(ctx, 'ПОДПИСЫВАЙТЕСЬ', w / 2, 42, 34, w - 26, { color: PAPER })
    fit(ctx, 'на 1927 год', w / 2, 84, 24, w - 60, { color: PAPER, font: SERIF, weight: 400, italic: true })
    fit(ctx, '«СТАРГОРОДСКАЯ', w / 2, 158, 30, w - 24, { font: SERIF })
    fit(ctx, 'ПРАВДА»', w / 2, 196, 34, w - 24, { font: SERIF })
    // рабочий с газетой — условно
    ctx.fillStyle = INK
    ctx.beginPath()
    ctx.arc(w / 2, 246, 18, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillRect(w / 2 - 26, 266, 52, 58)
    ctx.fillStyle = '#efe6d0'
    ctx.fillRect(w / 2 - 44, 276, 50, 36)
    fit(ctx, 'Цена 5 коп.', w / 2, h - 16, 16, w - 40, { font: SERIF, weight: 400 })
    stains(ctx, w, h, rnd, 5, 0.2, 0.3)
  })
}

/** Стекло входной двери: изнутри надпись «КОНТОРА» читается задом наперёд. */
function doorGlassTex(): THREE.CanvasTexture {
  return canvasTex('pr-doorglass', 256, 256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h)
    g.addColorStop(0, '#f2eee2')
    g.addColorStop(1, '#d8d4c4')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    ctx.save()
    ctx.translate(w, 0)
    ctx.scale(-1, 1)
    fit(ctx, 'КОНТОРА', w / 2, h * 0.32, 44, w - 30, { font: SERIF, color: '#b8902e' })
    fit(ctx, '«СТАРГОР. ПРАВДЫ»', w / 2, h * 0.5, 22, w - 30, { font: SERIF, color: '#b8902e', weight: 400 })
    ctx.restore()
  })
}

/** В окнах конторы — улица: дома напротив, столб с проводами. */
function streetOutTex(): THREE.CanvasTexture {
  return canvasTex('pr-out', 512, 256, (ctx, w, h, rnd) => {
    const g = ctx.createLinearGradient(0, 0, 0, h)
    g.addColorStop(0, '#c8d4d8')
    g.addColorStop(1, '#ece6d4')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    const cols = ['#cbbd9c', '#b8a688', '#d4c8ac', '#a89a80']
    let x = -20
    let i = 0
    while (x < w) {
      const bw = 110 + rnd() * 80
      const top = 40 + rnd() * 50
      ctx.fillStyle = cols[i++ % cols.length]
      ctx.fillRect(x, top, bw, h - top)
      ctx.fillStyle = 'rgba(40,44,48,0.55)'
      for (let wy = top + 24; wy < h - 60; wy += 56) for (let wx = x + 16; wx < x + bw - 26; wx += 38) ctx.fillRect(wx, wy, 18, 32)
      x += bw + 4
    }
    ctx.fillStyle = '#8a8478'
    ctx.fillRect(0, h - 46, w, 46)
    ctx.fillStyle = '#3a342c'
    ctx.fillRect(w * 0.7, 10, 6, h - 50)
    ctx.strokeStyle = 'rgba(30,30,30,0.6)'
    ctx.beginPath()
    ctx.moveTo(0, 30)
    ctx.quadraticCurveTo(w / 2, 44, w, 28)
    ctx.stroke()
    speckle(ctx, w, h, rnd, 600, 0.06)
  })
}

/** Циферблат часов конторы: без четверти одиннадцать. */
function clockTex(): THREE.CanvasTexture {
  return canvasTex('pr-clock', 256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#efe8d6'
    ctx.beginPath()
    ctx.arc(w / 2, h / 2, w / 2 - 2, 0, Math.PI * 2)
    ctx.fill()
    ctx.strokeStyle = INK
    ctx.lineWidth = 6
    ctx.stroke()
    for (let i = 1; i <= 12; i++) {
      const a = (i / 12) * Math.PI * 2 - Math.PI / 2
      fit(ctx, String(i), w / 2 + Math.cos(a) * 94, h / 2 + Math.sin(a) * 94, 26, 40, { font: SERIF })
    }
    const hand = (a: number, len: number, wd: number) => {
      ctx.save()
      ctx.translate(w / 2, h / 2)
      ctx.rotate(a)
      ctx.fillStyle = INK
      ctx.fillRect(-wd / 2, -len, wd, len + 10)
      ctx.restore()
    }
    hand((10.75 / 12) * Math.PI * 2, 58, 9)
    hand((45 / 60) * Math.PI * 2, 88, 5)
  })
}

// ───────────── A. контора ─────────────

interface Office {
  /** Карандаш в руке приёмщицы, бланк на столе. */
  blank: THREE.Mesh
  doorLeaf: THREE.Group
}

function office(k: Kit): Office {
  const M = officeMats(k)
  const g = k.group()
  const plasterM = tm(k, rep(plaster('#d8d0b8', { worn: 0.55, key: 'pr-wall' }), 1 / 2.4), { rough: 0.95 })
  const outer = k.mat('#c4bca4', { rough: 0.95 })
  const backHoles = [hole(DOOR.x - DOOR.w / 2, 0, DOOR.w, DOOR.h), ...WINS_A.map((w) => hole(w.x - w.w / 2, WIN_Y, w.w, WIN_H))]
  const rightHoles = [hole(-1.1, 0, 0.9, 2.15)]
  room(
    k,
    {
      x0: A.x0,
      x1: A.x1,
      y0: 0,
      y1: A.h,
      zb: A.zb,
      zf: A.zf,
      wall: plasterM,
      floor: tm(k, rep(planks('#6e5034', { dir: 'h', n: 9, worn: 0.85, key: 'pr-floor' }), 1 / 2.2), { rough: 0.85 }),
      ceil: k.mat('#e6e0ce', { rough: 1 }),
      back: backHoles,
      right: rightHoles,
      dado: { h: 1.25, m: k.mat('#4e5e4c', { rough: 0.7 }) },
      base: M.woodD,
      trim: k.mat('#e4dcc6', { rough: 0.9 }),
    },
    g,
  )
  // сердцевина стен, перекрытие сверху и снизу (общий план смотрит из-под потолка)
  wallX(k, A.x0 - T, A.x1 + T, A.zb, T, 0, A.h + 0.3, outer, backHoles, g)
  wallZ(k, A.x0 - T, T, A.zb - T, A.zf, 0, A.h + 0.3, outer, [], g)
  wallZ(k, A.x1, T, A.zb - T, A.zf, 0, A.h + 0.3, outer, rightHoles, g)
  const sec = k.mat('#2e2620', { rough: 1 })
  // перекрытие между этажами, подполье
  k.box(A.x1 - A.x0 + 2 * T, 0.3, A.zf - A.zb + T, sec, 0, A.h + 0.004, (A.zb + A.zf) / 2 - T / 2, { parent: g })
  k.box(A.x1 - A.x0 + 2 * T, 3.0, A.zf - A.zb + T, sec, 0, -3.04, (A.zb + A.zf) / 2 - T / 2, { parent: g })
  // ── второй этаж: редакция (без людей — видна на общем плане, над конторой) ──
  const Y2 = A.h + 0.3
  const H2 = 2.9
  const holes2 = WINS_A.map((w) => hole(w.x - w.w / 2, Y2 + 0.8, w.w, 1.6))
  room(
    k,
    {
      x0: A.x0,
      x1: A.x1,
      y0: Y2,
      y1: Y2 + H2,
      zb: A.zb,
      zf: A.zf,
      wall: tm(k, rep(plaster('#cfc4a8', { worn: 0.6, key: 'pr-wall2' }), 1 / 2.4), { rough: 0.95 }),
      floor: tm(k, rep(planks('#5e4630', { dir: 'h', n: 9, worn: 0.9, key: 'pr-floor2' }), 1 / 2.2), { rough: 0.85 }),
      ceil: k.mat('#ddd6c2', { rough: 1 }),
      back: holes2,
      base: M.woodD,
    },
    g,
  )
  wallX(k, A.x0 - T, A.x1 + T, A.zb, T, Y2, Y2 + H2 + 0.3, outer, holes2, g)
  wallZ(k, A.x0 - T, T, A.zb - T, A.zf, Y2, Y2 + H2 + 0.3, outer, [], g)
  wallZ(k, A.x1, T, A.zb - T, A.zf, Y2, Y2 + H2 + 0.3, outer, [], g)
  // чердак под железной крышей
  k.box(A.x1 - A.x0 + 2 * T, 4.0, A.zf - A.zb + T, sec, 0, Y2 + H2 + 0.004, (A.zb + A.zf) / 2 - T / 2, { parent: g })
  const out2 = k.mat('#ffffff', { map: streetOutTex(), rough: 1 })
  for (const w of WINS_A) {
    sash(k, w.x, Y2 + 0.8, w.w, 1.6, A.zb, T, k.mat('#e8e0cc', { rough: 0.7 }), k.mat('#c8d8dc', { rough: 0.06, metal: 0.2, transparent: true, opacity: 0.25 }), g, { cols: 2, rows: 2 })
    k.plane(w.w + 0.9, 2.4, out2, w.x, Y2 + 1.4, A.zb - T - 0.6, { parent: g })
  }
  // столы редакторов с рукописями, машинка, стеллаж, портрет, плакат
  stamp(k, 'pr-desk2', deskTpl(M, 1.3, 0.7), [
    { x: -3.6, z: -2.6, y: Y2, turn: 0 },
    { x: -0.6, z: -2.4, y: Y2, turn: 0 },
    { x: 2.6, z: -2.6, y: Y2, turn: 0 },
  ], g)
  stamp(k, 'pr-chair2', bentChairTpl(M), [
    { x: -3.6, z: -3.2, y: Y2, turn: 0 },
    { x: -0.6, z: -3.0, y: Y2, turn: 0 },
    { x: 2.6, z: -3.2, y: Y2, turn: 20 },
  ], g)
  stamp(k, 'pr-stack2', stackTpl(M, 0.3, 0.22, 9), [
    { x: -3.85, z: -2.5, y: Y2 + 0.77, turn: 6 },
    { x: -0.3, z: -2.35, y: Y2 + 0.77, turn: -8 },
    { x: 2.35, z: -2.45, y: Y2 + 0.77, turn: 3 },
  ], g)
  stamp(k, 'pr-type2', typewriterTpl(M), [{ x: 2.85, z: -2.6, y: Y2 + 0.77, turn: 0 }], g)
  stamp(k, 'pr-shelf2', shelfTpl(M, 1.6, 2.2, 0.4, 5), [{ x: A.x1 - 0.24, z: -1.6, y: Y2, turn: -90 }], g)
  stamp(k, 'pr-pack2', paperPackTpl(M), [
    { x: -5.0, z: -0.6, y: Y2, turn: 20 },
    { x: -5.02, z: -0.58, y: Y2 + 0.22, turn: 6 },
  ], g)
  board(k, posterTex(), 0.6, 0.84, 0.95, Y2 + 1.7, A.zb + 0.1, { parent: g, frame: '#3a2a1e' })
  // срез стен и перекрытий — тёмной кромкой
  for (const [a, b] of [
    [A.x0 - T, A.x0],
    [A.x1, A.x1 + T],
  ] as const)
    k.box(b - a + 0.01, Y2 + H2 + 0.3, 0.02, sec, (a + b) / 2, 0, A.zf + 0.012, { parent: g, cast: false })
  // окна на улицу и улица за ними
  const frame = k.mat('#e8e0cc', { rough: 0.7 })
  const glass = k.mat('#c8d8dc', { rough: 0.06, metal: 0.2, transparent: true, opacity: 0.25 })
  const out = k.mat('#ffffff', { map: streetOutTex(), rough: 1 })
  for (const w of WINS_A) {
    sash(k, w.x, WIN_Y, w.w, WIN_H, A.zb, T, frame, glass, g, { cols: 2, rows: 3 })
    k.plane(w.w + 0.9, WIN_H + 0.8, out, w.x, WIN_Y + WIN_H / 2, A.zb - T - 0.6, { parent: g })
  }
  // входная дверь: открывается внутрь (полотно на петлях слева)
  const doorLeaf = k.group(DOOR.x - DOOR.w / 2 + 0.03, 0, A.zb + 0.04)
  {
    const dm = k.mat('#5a3e2a', { rough: 0.7 })
    k.box(DOOR.w - 0.06, 0.9, 0.05, dm, (DOOR.w - 0.06) / 2, 0, 0, { parent: doorLeaf })
    k.box(DOOR.w - 0.06, 0.2, 0.05, dm, (DOOR.w - 0.06) / 2, DOOR.h - 0.22, 0, { parent: doorLeaf })
    for (const s of [0.04, DOOR.w - 0.1]) k.box(0.08, DOOR.h - 0.02, 0.05, dm, s, 0, 0, { parent: doorLeaf })
    k.plane(DOOR.w - 0.22, DOOR.h - 1.15, k.mat('#ffffff', { map: doorGlassTex(), rough: 0.2, transparent: true, opacity: 0.85 }), (DOOR.w - 0.06) / 2, 0.9 + (DOOR.h - 1.15) / 2, 0.028, { parent: doorLeaf })
    k.ball(0.025, M.brass, DOOR.w - 0.16, 1.0, 0.05, { parent: doorLeaf, seg: 8 })
  }
  // за дверью — светлая улица
  k.plane(DOOR.w + 0.6, DOOR.h + 0.4, k.glow('#e8e2d0'), DOOR.x, DOOR.h / 2, A.zb - T - 0.3, { parent: g })

  // ── барьер: высокий, тёмного дерева, с филёнками; по нему — полированная доска ──
  {
    const b = k.group(CNT.x, 0, (CNT.z0 + CNT.z1) / 2, { parent: g })
    const len = CNT.z1 - CNT.z0
    k.box(CNT.d - 0.06, CNT.h - 0.05, len, M.woodD, 0, 0, 0, { parent: b })
    k.box(CNT.d + 0.06, 0.05, len + 0.06, M.wood, 0, CNT.h - 0.05, 0, { parent: b })
    // филёнки со стороны публики
    for (let i = 0; i < 5; i++) k.box(0.012, 0.6, len / 5 - 0.14, M.wood, -CNT.d / 2 + 0.024, 0.2, -len / 2 + (i + 0.5) * (len / 5), { parent: b, cast: false })
    k.box(0.04, 0.1, len, M.wood, -CNT.d / 2 + 0.03, 0, 0, { parent: b, cast: false })
  }
  // низкий стол приёмщицы у барьера
  {
    const lw = LOW.x1 - LOW.x0
    const ld = LOW.z1 - LOW.z0
    const t = k.group((LOW.x0 + LOW.x1) / 2, 0, (LOW.z0 + LOW.z1) / 2, { parent: g })
    k.box(lw, 0.035, ld, M.wood, 0, LOW.h - 0.035, 0, { parent: t })
    k.box(lw - 0.08, 0.006, ld - 0.1, M.baize, 0, LOW.h, 0, { parent: t, cast: false })
    k.box(0.36, LOW.h - 0.04, 0.42, M.wood, -0.05, 0, -ld / 2 + 0.24, { parent: t })
    k.box(0.04, LOW.h - 0.04, 0.04, M.woodD, lw / 2 - 0.04, 0, ld / 2 - 0.04, { parent: t })
  }
  // табличка «Прием объявлений» на барьере и над ним
  board(k, signTex('pr-priem', 2.2, 0.5, [{ text: 'ПРИЕМ ОБЪЯВЛЕНИЙ', size: 0.26, color: PAPER, ls: 0.1 }], { bg: '#2a2622', border: '#c9a24a', worn: 0.3 }), 1.1, 0.25, CNT.x, 2.35, -1.55, { parent: g, ry: -90, frame: '#1e1814' })
  for (const s of [-1, 1]) rod(k, [CNT.x, 2.48, -1.55 + s * 0.45], [CNT.x, A.h, -1.55 + s * 0.45], 0.005, M.iron, g, 3)
  // доска тарифа и плакат — на стороне публики
  board(k, tarifTex(), 0.62, 0.78, -2.25, 1.75, A.zb + 0.1, { parent: g, frame: '#3a2a1e' })
  board(k, posterTex(), 0.7, 0.98, A.x0 + 0.1, 1.85, -2.6, { parent: g, ry: 90, frame: '#3a2a1e' })
  // висячие лампы под зелёными абажурами
  const lampM = k.mat('#3e5a3e', { rough: 0.45, side: THREE.DoubleSide })
  const bulb = new THREE.MeshStandardMaterial({ color: '#fff6e0', emissive: new THREE.Color('#ffe6a8'), emissiveIntensity: 1.2, roughness: 0.3 })
  for (const [lx, lz] of [
    [CNT.x + 0.4, -1.55],
    [BUH.x, BUH.z + 0.1],
    [MASH.x, MASH.z],
    [-3.4, -1.5],
  ] as const) {
    rod(k, [lx, A.h, lz], [lx, 2.45, lz], 0.006, M.iron, g, 3)
    const sh = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.16, 18, 1, true), lampM)
    sh.position.set(lx, 2.4, lz)
    g.add(sh)
    k.ball(0.045, bulb, lx, 2.34, lz, { parent: g, cast: false })
  }
  // часы на задней стене
  const clk = k.group(2.15, 2.75, A.zb + 0.08, { parent: g })
  k.cyl(0.26, 0.26, 0.06, M.woodD, 0, 0, 0, { parent: clk, rx: 90, seg: 24 })
  k.plane(0.44, 0.44, k.mat('#ffffff', { map: clockTex(), rough: 0.6 }), 0, 0, 0.066, { parent: clk })
  // дверь «Редакция» в правой стене
  {
    const dm = k.mat('#5a3e2a', { rough: 0.7 })
    k.box(0.05, 2.1, 0.86, dm, A.x1 - 0.06, 0, -0.65, { parent: g })
    k.ball(0.022, M.brass, A.x1 - 0.1, 1.0, -0.32, { parent: g, seg: 8 })
    board(k, signTex('pr-redakciya', 1.6, 0.4, [{ text: 'РЕДАКЦИЯ', size: 0.24, color: INK, ls: 0.2 }], { bg: '#e8e0ca', border: INK, worn: 0.3 }), 0.66, 0.16, A.x1 - 0.1, 2.32, -0.65, { parent: g, ry: -90, frame: '#2a1e16' })
  }
  // печь-голландка в углу (круглая, в железном футляре), урна, вешалка, скамья
  {
    const iron = k.mat('#2a2826', { rough: 0.55, metal: 0.45 })
    k.cyl(0.42, 0.42, 2.6, iron, A.x0 + 0.5, 0, A.zb + 0.5, { parent: g, seg: 20 })
    k.cyl(0.45, 0.45, 0.08, iron, A.x0 + 0.5, 2.6, A.zb + 0.5, { parent: g, seg: 20 })
    k.box(0.22, 0.2, 0.02, k.mat('#141210', { rough: 0.5 }), A.x0 + 0.62, 0.42, A.zb + 0.9, { parent: g, ry: -40 })
  }
  stamp(k, 'pr-bench', benchTpl(M, 1.8), [{ x: A.x0 + 0.3, z: -1.1, turn: 90 }], g)
  stamp(k, 'pr-rack', coatRackTpl(M), [{ x: A.x0 + 0.35, z: 0.45 }], g)
  stamp(k, 'pr-urn', urnTpl(M), [{ x: -1.75, z: -3.55 }], g)
  // столы служащих: счетовод (лицом к нам), машинистка; стулья
  stamp(k, 'pr-desk', deskTpl(M, 1.3, 0.72), [{ x: BUH.x, z: BUH.z + 0.62, turn: 0 }], g)
  stamp(k, 'pr-table', tableTpl(M, 1.0, 0.6), [{ x: MASH.x, z: MASH.z + 0.5, turn: 0 }], g)
  stamp(k, 'pr-chair', bentChairTpl(M), [
    { x: BUH.x, z: BUH.z, turn: 0 },
    { x: MASH.x, z: MASH.z, turn: 0 },
    { x: P_SEAT.x, z: P_SEAT.z, turn: P_SEAT.turn },
  ], g)
  stamp(k, 'pr-abacus', abacusTpl(M), [{ x: BUH.x - 0.3, z: BUH.z + 0.6, y: 0.77, turn: 10 }], g)
  stamp(k, 'pr-ink', inkstandTpl(M), [
    { x: BUH.x + 0.35, z: BUH.z + 0.82, y: 0.77, turn: 0 },
    { x: LOW.x0 + 0.22, z: -2.05, y: LOW.h, turn: -90 },
  ], g)
  stamp(k, 'pr-type', typewriterTpl(M), [{ x: MASH.x, z: MASH.z + 0.52, y: 0.76, turn: 0 }], g)
  stamp(k, 'pr-phone', phoneTpl(M), [{ x: BUH.x + 0.52, z: BUH.z + 0.55, y: 0.77 }], g)
  stamp(k, 'pr-stack', stackTpl(M, 0.3, 0.22, 7), [
    { x: BUH.x + 0.05, z: BUH.z + 0.72, y: 0.77, turn: 8 },
    { x: MASH.x + 0.36, z: MASH.z + 0.55, y: 0.76, turn: -6 },
  ], g)
  // гроссбухи на столе счетовода
  for (let i = 0; i < 3; i++) k.box(0.3, 0.05, 0.22, M.binders[i + 1], BUH.x - 0.05 + i * 0.01, 0.77 + i * 0.05, BUH.z + 0.45, { parent: g, ry: i * 6 - 4 })
  // стеллаж с подшивками газеты, несгораемый шкаф, пачки свежих газет
  stamp(k, 'pr-shelf', shelfTpl(M, 1.4, 2.3, 0.42, 5), [{ x: A.x1 - 0.24, z: -2.65, turn: -90 }], g)
  stamp(k, 'pr-safe', safeTpl(M), [{ x: 4.0, z: A.zb + 0.38 }], g)
  stamp(k, 'pr-pack', paperPackTpl(M), [
    { x: 0.6, z: -3.7, turn: 10 },
    { x: 0.62, z: -3.68, y: 0.22, turn: -4 },
    { x: 0.0, z: -3.75, turn: 2 },
  ], g)
  // подшивка «Старгородской правды» на стене за счетоводом
  const page = k.mat('#ffffff', { map: gazetaTex('wall', { num: 101 }), rough: 0.9 })
  for (const [px, pr] of [
    [2.75, 0],
    [3.35, 2],
  ] as const) {
    const pg = k.plane(0.42, 0.59, page, px - 0.6, 1.95, A.zb + 0.035, { parent: g, rz: pr })
    pg.receiveShadow = true
  }
  k.bake(g)

  // бланк объявления на столе приёмщицы (не сливается: на нём — осмотр)
  const blank = k.plane(0.27, 0.2, k.mat('#ffffff', { map: blankTex(), rough: 0.9 }), BLANK[0], BLANK[1], BLANK[2], { rx: -90, rz: 6 })
  return { blank, doorLeaf }
}

// ───────────── B. улица ─────────────

function street(k: Kit): void {
  const g = k.group()
  // мостовая, тротуар с бордюром
  k.plane(80, 16, k.texN(cobbleTex(), 40, 8, { rough: 0.85 }), XS, 0.003, CURB_Z + 8, { rx: -90, receive: true, parent: g })
  k.box(80, WALK_H, CURB_Z, k.texN(slabTex(), 40, CURB_Z / 2, { rough: 0.95 }), XS, 0, CURB_Z / 2, { parent: g })
  k.box(80, WALK_H + 0.02, 0.18, k.mat('#8a8478', { rough: 1 }), XS, 0, CURB_Z - 0.09, { parent: g })
  k.bake(g)
  // трамвайный путь — рельсы вровень с булыжником
  {
    const rail = k.mat('#7a766e', { rough: 0.3, metal: 0.8 })
    for (const s of [-1, 1]) k.box(80, 0.022, 0.07, rail, XS, 0.0, TRACK_Z + s * TRAM.gauge, { cast: false })
  }
  // дом редакции: два этажа, руст по первому
  stoneHouse(k, {
    x0: HOUSE.x0,
    w: HOUSE.w,
    floors: 2,
    fh: HOUSE.fh,
    plinth: HOUSE.plinth,
    color: '#d0c2a2',
    wins: [1.0, 3.2, 10.0, 12.3, 15.2, 17.5, 19.8],
    wins2: [1.0, 3.2, 5.4, 7.6, 9.8, 12.0, 14.2, 16.4, 18.6],
    winW: 1.2,
    winH: 1.9,
    door: { x: DOOR_B.x, w: DOOR_B.w, h: DOOR_B.h, color: '#4a3426' },
    key: 'pr-house',
    sandrik: true,
    lit: ['evening', 'night'],
  })
  // витрина: за стеклом первого и второго окон — свежие номера газеты
  {
    const gz = k.group(HOUSE.x0, 0, 0)
    const pages = [gazetaTex('vitr-a', { num: 102 }), gazetaTex('vitr-b', { num: 103 }), gazetaTex('vitr-c', { num: 104, ad: true })]
    const back = k.mat('#2a2420', { rough: 1 })
    for (const [wx, n] of [
      [1.0, 0],
      [3.2, 1],
    ] as const) {
      k.box(1.2, 1.9, 0.04, back, wx + 0.6, HOUSE.plinth + 0.85, -0.42, { parent: gz })
      k.plane(0.5, 0.7, k.mat('#ffffff', { map: pages[n], rough: 0.9 }), wx + 0.33, HOUSE.plinth + 1.85, -0.39, { parent: gz })
      k.plane(0.5, 0.7, k.mat('#ffffff', { map: pages[(n + 1) % 3], rough: 0.9 }), wx + 0.87, HOUSE.plinth + 1.75, -0.39, { parent: gz, rz: 2 })
    }
  }
  // вывеска над дверью и «Прием объявлений» сбоку
  const sx = HOUSE.x0 + DOOR_B.x + DOOR_B.w / 2
  board(
    k,
    signTex('pr-vyveska', 7.0, 1.3, [
      { text: '«СТАРГОРОДСКАЯ ПРАВДА»', size: 0.5, color: RED, serif: true, ls: 0.04 },
      { text: 'РЕДАКЦИЯ И КОНТОРА', size: 0.26, color: INK, ls: 0.3 },
    ], { bg: '#ece2c8', border: INK, worn: 0.35 }),
    5.6,
    1.04,
    sx,
    HOUSE.plinth + 2.95,
    0.16,
    { frame: '#2a1e16' },
  )
  board(k, signTex('pr-priem-b', 2.4, 0.9, [{ text: 'ПРИЕМ', size: 0.3, color: PAPER, ls: 0.2 }, { text: 'ОБЪЯВЛЕНИЙ', size: 0.26, color: PAPER, ls: 0.12 }], { bg: '#2a2622', border: '#c9a24a', worn: 0.3 }), 1.1, 0.42, sx + 1.65, 1.75, 0.14, { frame: '#1e1814' })
  // кумачовая растяжка между этажами
  {
    const ban = k.mat('#ffffff', {
      map: canvasTex('pr-banner', 1024, 96, (ctx, w, h, rnd) => {
        ctx.fillStyle = '#b02a1a'
        ctx.fillRect(0, 0, w, h)
        fit(ctx, 'ЧИТАЙТЕ И ВЫПИСЫВАЙТЕ «СТАРГОРОДСКУЮ ПРАВДУ»!', w / 2, h / 2 + 2, 54, w - 60, { color: '#f2e6cc', font: SANS })
        stains(ctx, w, h, rnd, 5, 0.12, 0.2)
      }),
      rough: 0.95,
      side: THREE.DoubleSide,
    })
    const bw = 11.6
    const bx = HOUSE.x0 + DOOR_B.x + DOOR_B.w / 2
    const by = HOUSE.plinth + HOUSE.fh + 0.35
    const bn = k.plane(bw, 0.6, ban, bx, by, 0.22)
    bn.castShadow = true
    for (const s of [-1, 1]) rod(k, [bx + (s * bw) / 2, by + 0.45, 0.06], [bx + (s * bw) / 2, by - 0.3, 0.24], 0.008, k.mat('#2a2622', { rough: 0.6 }), k.root, 3)
  }
  // соседние дома
  stoneHouse(k, { x0: HOUSE.x0 - 12.6, w: 12.2, floors: 2, fh: 3.4, color: '#b8aa8c', wins: [0.8, 3.0, 5.4, 7.8, 10.2], winW: 1.05, door: { x: 5.4, w: 1.3, h: 2.5 }, key: 'pr-left', lit: ['evening', 'night'], plinth: 0.45 })
  board(k, signTex('pr-galant', 4.6, 0.8, [{ text: 'ГАЛАНТЕРЕЯ · ПАРФЮМЕРИЯ', size: 0.34, color: PAPER, ls: 0.08 }], { bg: '#3a2e26', border: '#c9a24a', worn: 0.45 }), 4.4, 0.62, HOUSE.x0 - 12.6 + 6.05, 3.05, 0.16, { frame: '#1e1610' })
  stoneHouse(k, { x0: HOUSE.x0 + HOUSE.w + 0.4, w: 13, floors: 2, fh: 3.3, color: '#c4b496', brick: true, wins: [0.9, 3.3, 5.7, 8.1, 10.5], winW: 1.0, key: 'pr-right', lit: ['evening', 'night'], plinth: 0.4 })
  // контактный провод: столбы на тротуаре, кронштейны над путём
  const iron = k.mat('#2a2826', { rough: 0.5, metal: 0.5 })
  const pg = k.group()
  const tops: V3[] = []
  for (let x = XS - 36; x <= XS + 36; x += 12) {
    k.cyl(0.08, 0.11, 6.6, iron, x, WALK_H, CURB_Z - 0.35, { parent: pg, seg: 10 })
    k.cyl(0.12, 0.12, 0.5, iron, x, WALK_H, CURB_Z - 0.35, { parent: pg, seg: 10 })
    rod(k, [x, 6.2, CURB_Z - 0.35], [x, 6.05, TRACK_Z + 0.3], 0.03, iron, pg, 5)
    rod(k, [x, 5.75, CURB_Z - 0.35], [x, 6.0, TRACK_Z - 0.8], 0.018, iron, pg, 4)
    tops.push([x, TRAM.wire, TRACK_Z])
  }
  k.bake(pg)
  const wireM = new THREE.LineBasicMaterial({ color: 0x1c1a18 })
  const pts: THREE.Vector3[] = []
  for (let i = 0; i < tops.length - 1; i++) {
    const [a, b] = [tops[i], tops[i + 1]]
    for (let j = 0; j <= 8; j++) {
      const t = j / 8
      pts.push(new THREE.Vector3(lerp(a[0], b[0], t), a[1] - Math.sin(t * Math.PI) * 0.08, a[2]))
    }
  }
  k.root.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), wireM))
  // столб «Остановка трамвая»
  {
    const sg = k.group(STOP[0], 0, STOP[1])
    k.cyl(0.04, 0.05, 2.7, iron, 0, 0, 0, { parent: sg, seg: 8 })
    k.cyl(0.14, 0.16, 0.08, iron, 0, 0, 0, { parent: sg, seg: 10 })
    plate(k, plateTex('pr-ostanovka', 'ОСТАНОВКА', 0.7, 0.28, 'трамвая'), 0.7, 0.28, 0, 2.45, 0.05, { parent: sg })
  }
}

// ───────────── люди ─────────────

const STAND: Pose = { sit: false, lean: 0, twist: 0, bow: 0, head: [0, 0, 0], armL: ARMS.down, armR: ARMS.down }
const SEAT = 0.46
const WRITE: Arm = [50, -6, 74, -36]
const HANKY: Arm = [74, -26, 142, -52]
const HANKY_L: Arm = [70, -30, 140, -40]
const HIPS: Arm = [26, 34, 96, 40]
const ABACUS: Arm = [48, -6, 62, -26]
const TYPE: Arm = [44, -10, 66, -30]

function people(k: Kit, V: Record<string, View3D>, O: Office): void {
  let clock = 0
  let ticked = false
  k.anim((t) => {
    clock = t
    ticked = true
  })

  // ── вдова ──
  const wid = doll(k, GRITSA, W_CNT.x, W_CNT.z, { ...STAND })
  wid.root.visible = false
  k.talker('gritsa', wid)
  // платок в правой руке
  const hanky = inHand(k, wid, 'R', 0, -0.05, 0.05)
  k.box(0.16, 0.004, 0.2, k.mat('#f2ede0', { rough: 1, side: THREE.DoubleSide }), 0, 0, 0, { parent: hanky, rx: 70, cast: false })
  hanky.visible = false
  let wSt = ''
  const wCue = new Cue()

  // ── служащие ──
  const pri = doll(k, PRIEMSHCHITSA, P_SEAT.x, P_SEAT.z, { sit: true, seat: SEAT, turn: P_SEAT.turn, bow: 14, head: [0, 16, 0], armL: [40, -6, 50, -20], armR: WRITE })
  k.talker('vkontore', pri)
  const pencil = inHand(k, pri, 'R', 0, -0.06, 0.03)
  k.cyl(0.004, 0.004, 0.14, k.mat('#3a4a6a', { rough: 0.5 }), 0, -0.02, 0, { parent: pencil, rx: 60, seg: 6, cast: false })
  const buh = doll(k, SCHETOVOD, BUH.x, BUH.z, { sit: true, seat: SEAT, turn: 0, bow: 16, head: [0, 22, 0], armL: [40, -6, 50, -20], armR: ABACUS })
  const mash = doll(k, MASHINISTKA, MASH.x, MASH.z, { sit: true, seat: SEAT, turn: 0, bow: 10, head: [0, 14, 0], armL: TYPE, armR: TYPE })
  let cSt = ''
  let looking = false

  // ── улица: трамвай и пассажиры ──
  const car = tramCar(k, 707, { x: TRAM_X, z: TRACK_Z, route: true, bow: true })
  car.root.visible = false
  // свет на передней площадке: снаружи, от открытой двери (кукол на площадке видно)
  point(k, [TRAM.S / 2 + 0.8, 2.5, TRAM.W / 2 + 1.4], '#fff0d8', 1.6, 4.5, 1.6, car.root)
  const fl = TRAM.floor
  const inCar = (look: typeof POLESOV, x: number, z: number, pose: Pose): Doll => {
    const d = doll(k, look, x, z, pose, { parent: car.root })
    d.root.position.y = fl
    return d
  }
  // вожатый — за контроллером на передней площадке; кондуктор и пассажиры — на задней
  const FRONT_X = TRAM.L / 2 - 0.62
  const vozh = inCar(DRIVER, FRONT_X - 0.2, -0.05, { ...STAND, turn: 90, bow: 4, armL: [50, -6, 40, -10], armR: [40, -10, 70, -30] })
  const kond = inCar(KONDUKTOR, -TRAM.S / 2 - 0.55, 0.5, { ...STAND, turn: 20, armL: [20, -6, 60, -30], armR: ARMS.down })
  // сумка кондуктора через плечо
  const bag = k.group(0.1, -0.05, 0.1, { parent: kond.torso })
  k.box(0.18, 0.15, 0.06, k.mat('#3a2a1e', { rough: 0.7 }), 0, -0.36, 0.1, { parent: bag })
  rod(k, [-0.12, 0.02, 0.02], [0.08, -0.3, 0.12], 0.008, k.mat('#2a2018', { rough: 0.8 }), bag, 3)
  const passR = PASSAZHIRY.map((L, i) => inCar(L, -TRAM.S / 2 - 0.35 - i * 0.55, -0.45 + i * 0.25, { ...STAND, turn: 60 - i * 30, bow: 4, armR: [150, -10, 40, 0] }))
  // Полесов, инвалид, женщина с мальчиком — у передней двери
  const pol = doll(k, POLESOV, 0, 0, { ...STAND })
  const inv = doll(k, INVALID, 0, 0, { ...STAND })
  const mam = doll(k, MAMASHA, 0, 0, { ...STAND })
  const boy = doll(k, MALCHIK, 0, 0, { ...STAND })
  for (const d of [pol, inv, mam, boy]) d.root.visible = false
  k.talker('polesov', pol)
  // костыль инвалида
  const crutch = inHand(k, inv, 'L', 0, -0.04, 0.02)
  rod(k, [0, 0.04, 0], [0, -1.12, 0.02], 0.018, k.mat('#6a4e34', { rough: 0.8 }), crutch, 4)
  k.box(0.2, 0.04, 0.05, k.mat('#6a4e34', { rough: 0.8 }), 0, 0.06, 0, { parent: crutch })
  let tSt = ''
  let carX = TRAM_X
  let carV = 0
  let carGoal = TRAM_X
  let dist = 0
  let pSt = ''
  let bSt = ''
  let kSt = ''
  const pCue = new Cue()
  const bCue = new Cue()
  let doorA = 0

  /** Дверь передней площадки (снаружи, на мостовой), подножка, место на площадке — в координатах вагона. */
  const DOOR_L: P2 = [TRAM.S / 2 + 0.75, TRAM.W / 2 + 0.55]
  const STEP_L: P2 = [TRAM.S / 2 + 0.75, TRAM.W / 2 - 0.05]
  const P_FRONT: P2 = [FRONT_X - 0.5, 0.5]
  const toWorld = (p: P2): P2 => [carX + p[0], TRACK_Z + p[1]]
  /** На остановке (вагон стоит в TRAM_X). */
  const toStop = (p: P2): P2 => [TRAM_X + p[0], TRACK_Z + p[1]]

  /** Поднять куклу на площадку: подойти к подножке, шагнуть вверх, пройти внутрь. */
  const climb = async (d: Doll, inside: P2, alive: () => boolean, speed = 0.8): Promise<boolean> => {
    const [dx, dz] = toStop(DOOR_L)
    await d.walkTo(dx, dz, speed)
    if (!alive()) return false
    await d.pose({ turn: 180 }, 0.3)
    if (!alive()) return false
    // подножка, потом пол площадки — подъём по высоте
    const y0 = d.root.position.y
    const [sx, sz] = toStop(STEP_L)
    const t0 = clock
    const up = (to: number, dur: number, gx: number, gz: number) =>
      new Promise<void>((res) => {
        const s = clock
        const x0 = d.root.position.x
        const z0 = d.root.position.z
        const yy = d.root.position.y
        const step = () => {
          if (!alive()) return res()
          const q = clamp((clock - s) / dur, 0, 1)
          d.root.position.set(lerp(x0, gx, q), lerp(yy, to, smooth(0, 1, q)), lerp(z0, gz, q))
          if (q >= 1) res()
          else requestAnimationFrame(step)
        }
        step()
      })
    void t0
    await up(y0 + 0.5, 0.45, sx, sz)
    if (!alive()) return false
    const [ix, iz] = toStop(inside)
    await up(fl, 0.45, ix, iz + 0.1)
    return alive()
  }

  const placeOnCar = (d: Doll, p: P2, turn: number) => {
    const [x, z] = toWorld(p)
    d.place(x, z, turn)
    d.root.position.y = fl
  }

  const applyWidow = (st: string) => {
    if (st === wSt) return
    wSt = st
    const my = wCue.next()
    const alive = () => wCue.live(my)
    wid.root.visible = !!st
    hanky.visible = st === 'face'
    if (!st) return
    const atCounter = () => {
      wid.root.position.y = 0
      wid.place(W_CNT.x, W_CNT.z, 90)
    }
    switch (st) {
      case 'street': {
        // по тротуару — к двери конторы
        const dx = HOUSE.x0 + DOOR_B.x + DOOR_B.w / 2
        wid.place(dx - 4.6, 1.3, 90).set({ ...STAND, bow: 2, armL: [20, -10, 60, -30], armR: ARMS.down, head: [0, -4, 0] })
        wid.root.position.y = WALK_H
        void (async () => {
          if (!ticked) await wid.wait(0.2)
          await wid.walkTo(dx - 0.4, 1.3, 0.75)
          if (!alive()) return
          await wid.pose({ turn: 180 }, 0.4)
          if (!alive()) return
          await wid.walkTo(dx, 0.25, 0.6)
        })()
        break
      }
      case 'enter':
        wid.root.position.y = 0
        if (!ticked) {
          atCounter()
          wid.set({ ...STAND, bow: 8, head: [0, 4, 0], armL: [30, -10, 50, -20], armR: [30, -10, 50, -20] })
          break
        }
        wid.place(W_DOOR[0], W_DOOR[1] - 0.6, 0).set({ ...STAND, bow: 4 })
        void (async () => {
          await wid.walkTo(W_DOOR[0], W_DOOR[1] + 0.3, 0.7)
          if (!alive()) return
          await wid.pose({ turn: turnTo(W_DOOR[0], W_DOOR[1] + 0.3, W_CNT.x, W_CNT.z) }, 0.4)
          if (!alive()) return
          await wid.walkTo(W_CNT.x, W_CNT.z, 0.7)
          if (!alive()) return
          await wid.pose({ turn: 90, bow: 8, armL: [30, -10, 50, -20], armR: [30, -10, 50, -20] }, 0.5)
        })()
        break
      case 'counter':
        atCounter()
        wid.set({ ...STAND, bow: 8, head: [0, 4, 0], armL: [30, -10, 50, -20], armR: [30, -10, 50, -20] })
        break
      case 'ask':
        atCounter()
        wid.set({ ...STAND, bow: 16, head: [0, 10, 0], armL: [40, -14, 60, -30], armR: [60, -10, 40, -10] })
        break
      case 'face':
        // «закрывая лицо платком»
        atCounter()
        wid.set({ ...STAND, bow: 10, head: [0, 18, 0], armR: HANKY, armL: HANKY_L })
        break
      case 'proud':
        atCounter()
        wid.set({ ...STAND, bow: -8, head: [0, -14, 0], armL: HIPS, armR: HIPS })
        break
      case 'fear':
        atCounter()
        wid.set({ ...STAND, bow: -4, head: [0, -6, 0], armL: ARMS.chest, armR: ARMS.chest })
        break
      case 'leave':
        // «Провожаемая странными взглядами, вдова ушла»
        wid.root.position.y = 0
        atCounter()
        wid.set({ ...STAND, bow: 6, head: [0, 10, 0], armL: ARMS.chest, armR: ARMS.down })
        void (async () => {
          await wid.wait(ticked ? 0.4 : 0)
          if (!alive()) return
          await wid.pose({ turn: turnTo(W_CNT.x, W_CNT.z, W_DOOR[0], W_DOOR[1] + 0.3) }, 0.5)
          if (!alive()) return
          await wid.walkTo(W_DOOR[0], W_DOOR[1] + 0.3, 0.55)
          if (!alive()) return
          await wid.pose({ turn: 180 }, 0.4)
          if (!alive()) return
          await wid.walkTo(W_OUT[0], W_OUT[1], 0.55)
          if (alive()) wid.root.visible = false
        })()
        break
    }
  }

  const applyClerk = (st: string) => {
    if (st === cSt) return
    cSt = st
    const seat: Pose = { sit: true, seat: SEAT, turn: P_SEAT.turn }
    pencil.visible = st === 'write' || st === '' || st === 'talk'
    switch (st) {
      case 'ask':
        // «участливо»: подняла голову, наклонилась к барьеру
        pri.set({ ...seat, bow: 8, head: [0, -16, 8], armL: [40, -6, 50, -20], armR: [40, -6, 50, -20] })
        break
      case 'talk':
        pri.set({ ...seat, bow: 4, head: [0, -18, 0], armL: [40, -6, 50, -20], armR: WRITE })
        break
      case 'advise':
        pri.set({ ...seat, bow: 2, head: [0, -20, -6], armL: [40, -6, 50, -20], armR: [70, 20, 40, 0] })
        break
      default:
        pri.set({ ...seat, bow: 14, head: [0, 16, 0], armL: [40, -6, 50, -20], armR: WRITE })
    }
  }

  const applyTram = (st: string) => {
    if (st === tSt) return
    const prev = tSt
    tSt = st
    car.root.visible = !!st
    for (const d of [vozh, kond, ...passR]) d.root.visible = !!st
    if (!st) return
    if (st === 'stop') {
      carGoal = TRAM_X
      // вагон въезжает слева (если сцена уже идёт) — или уже стоит
      carX = ticked && !prev ? TRAM_X - 16 : TRAM_X
    } else if (st === 'go') {
      carGoal = TRAM_X + 26
      if (!ticked) carX = TRAM_X + 26
    }
    car.root.position.x = carX
  }

  const applyBoard = (st: string) => {
    if (st === bSt) return
    bSt = st
    const my = bCue.next()
    const alive = () => bCue.live(my)
    const on = st === '1' && !!tSt
    inv.root.visible = mam.root.visible = boy.root.visible = on
    if (!on) return
    const [dx, dz] = toStop(DOOR_L)
    // инвалид — первым, за ним женщина с мальчиком
    inv.place(dx - 1.4, dz + 0.5, 70).set({ ...STAND, bow: 8, armL: [10, 14, 10, 0], armR: [30, -10, 40, -10] })
    mam.place(dx - 2.4, dz + 0.9, 80).set({ ...STAND, bow: 4, armL: [30, 20, 30, 0], armR: [20, -10, 60, -30] })
    boy.place(dx - 2.1, dz + 1.3, 80).set({ ...STAND, armR: [40, -30, 20, 0] })
    for (const d of [inv, mam, boy]) d.root.position.y = 0
    if (!ticked) {
      // открыли сцену на этой строке — уже садятся
      inv.place(dx + 0.05, dz - 0.05, 180)
      mam.place(dx - 0.9, dz + 0.4, 100)
      boy.place(dx - 0.85, dz + 0.85, 100)
      return
    }
    void (async () => {
      const okI = await climb(inv, [FRONT_X - 1.0, 0.0], alive, 0.45)
      if (okI && alive()) {
        await inv.pose({ turn: 90 }, 0.4)
      }
    })()
    void (async () => {
      await mam.wait(1.6)
      if (!alive()) return
      await mam.walkTo(dx - 0.6, dz + 0.3, 0.6)
    })()
    void (async () => {
      await boy.wait(1.6)
      if (!alive()) return
      await boy.walkTo(dx - 0.55, dz + 0.75, 0.62)
    })()
  }

  const polPose = (st: string) => {
    switch (st) {
      case 'proud':
        // «важно говорил: «Годовой»» — через плечо, к задней площадке, подбородок вверх
        pol.set({ ...STAND, turn: -38, bow: -10, head: [-20, -18, 0], armL: ARMS.back, armR: [60, 34, 30, 0] })
        break
      case 'itch':
        // так и подмывает: наклонился к вожатому, рука — к его плечу
        pol.set({ ...STAND, turn: 150, bow: 18, head: [10, 6, 0], armL: [60, 20, 60, 0], armR: [30, -10, 90, -40] })
        break
      case 'firm':
        // «Полесов крепился»: выпрямился, руки по швам, подбородок вверх
        pol.set({ ...STAND, turn: 30, bow: -12, head: [0, -24, 0], armL: [4, 6, 6, 0], armR: [4, -6, 6, 0] })
        break
      default:
        // рядом с вагоновожатым: важно, руки за спиной
        pol.set({ ...STAND, turn: 40, bow: -4, head: [24, -8, 0], armL: ARMS.back, armR: ARMS.back })
    }
  }
  const applyPol = (st: string) => {
    if (st === pSt) return
    const prev = pSt
    pSt = st
    const my = pCue.next()
    const alive = () => pCue.live(my)
    pol.root.visible = !!st && !!tSt
    if (!pol.root.visible) return
    if (st === 'board') {
      const [dx, dz] = toStop(DOOR_L)
      if (!ticked) {
        pol.place(dx, dz, 180).set({ ...STAND })
        pol.root.position.y = 0
        return
      }
      // бежит к передней площадке и поднимается
      pol.place(dx - 4.2, dz + 1.4, 70).set({ ...STAND, bow: 10, armL: [40, 10, 60, 0], armR: [-20, -10, 50, 0] })
      pol.root.position.y = 0
      void (async () => {
        await pol.wait(2.2)
        if (!alive()) return
        const ok = await climb(pol, P_FRONT, alive, 1.3)
        if (!ok) return
        placeOnCar(pol, P_FRONT, 40)
        polPose('front')
      })()
      return
    }
    // на площадке: рядом с вожатым
    if (prev !== 'board' || !ticked || pol.root.position.y < fl - 0.05) placeOnCar(pol, P_FRONT, 40)
    polPose(st)
  }

  k.flagHooks.push((f: Flags) => {
    applyWidow(f.widow ?? '')
    applyClerk(f.clerk ?? '')
    looking = f.office === 'look' || f.widow === 'leave'
    applyTram(f.tram ?? '')
    applyBoard(f.board ?? '')
    applyPol(f.pol ?? '')
    kSt = f.kond ?? ''
    if (kSt) kond.set({ ...STAND, turn: kSt === 'tickets' ? 75 : 20, bow: -6, head: [0, -10, 0], armL: [20, -6, 60, -30], armR: kSt === 'tickets' ? [110, -10, 40, 0] : [140, 20, 60, 0] })
    else kond.set({ ...STAND, turn: 20, armL: [20, -6, 60, -30], armR: ARMS.down })
    if (!ticked) for (const d of [wid, pri, pol]) if (d.root.visible) d.update(clock, 0)
  })

  // ── виды на говорящих и на героев (живые: сцена ведёт их за куклами) ──
  const P = new THREE.Vector3()
  const headView = (d: Doll, name: string, o: { w?: number; h?: number; yaw?: number; dy?: number; pitch?: number } = {}) => {
    if (!d.root.visible) return
    d.head.getWorldPosition(P)
    V[name] = { at: [P.x, P.y - 0.1 + (o.dy ?? 0), P.z], w: o.w ?? 1.4, h: o.h ?? 1.05, yaw: o.yaw ?? 0, pitch: o.pitch ?? 6 }
  }
  k.anim((t, dt) => {
    // вагон подъезжает и трогается
    if (car.root.visible) {
      const dx = carGoal - carX
      const vmax = tSt === 'go' ? 2.4 : 3.2
      const want = Math.abs(dx) < 0.02 ? 0 : Math.sign(dx) * Math.min(vmax, Math.abs(dx) * 0.7 + 0.15)
      carV += (want - carV) * Math.min(1, dt * (tSt === 'go' ? 0.8 : 1.6))
      if (Math.abs(dx) < 0.02) carV = 0
      carX += carV * dt
      car.root.position.x = carX
      dist += Math.abs(carV) * dt
      for (const w of car.wheels) w.rotation.z = -dist / TRAM.wheelR
      // Полесов на площадке едет с вагоном
      if (pol.root.visible && pSt !== 'board' && pol.root.position.y > fl - 0.05) {
        const [x, z] = toWorld(P_FRONT)
        pol.root.position.x = x
        pol.root.position.z = z
      }
    }
    // входная дверь: открыта, пока вдова проходит
    const near = wid.root.visible && Math.hypot(wid.root.position.x - W_DOOR[0], wid.root.position.z - W_DOOR[1]) < 1.4 && wid.root.position.x < 10
    doorA += ((near ? 1 : 0) - doorA) * (1 - Math.exp(-dt * 5))
    O.doorLeaf.rotation.y = -doorA * 1.35
    // вдова у барьера: дышит, вздыхает; «Законный. А что?» — подбоченилась, покачивается
    if (wid.root.visible) {
      if (wSt === 'face') wid.v.bow = 10 + Math.sin(t * 5) * 3
      else if (wSt === 'proud') wid.v.headZ = Math.sin(t * 1.4) * 6
      else if (wSt === 'fear') wid.v.lean = Math.sin(t * 19) * 0.6
    }
    // приёмщица пишет «живо»: рука бегает по бланку
    if (cSt === '' || cSt === 'write') {
      pri.v.armR1 = -6 + Math.sin(t * 7) * 8
      pri.v.armR2 = WRITE[2] + Math.sin(t * 3.3) * 10
    }
    // служащие работают — или все смотрят на вдову
    const wp = wid.root.position
    const gazeTo = (d: Doll, turn: number, rest: number) => {
      if (looking && wid.root.visible) {
        const p = d.root.position
        let a = turnTo(p.x, p.z, wp.x, wp.z) - turn
        while (a > 180) a -= 360
        while (a < -180) a += 360
        d.v.headY = clamp(a, -80, 80)
        d.v.headX = 0
      } else {
        d.v.headY = rest
      }
    }
    gazeTo(buh, 0, Math.sin(t * 0.3) * 6)
    gazeTo(mash, 0, Math.sin(t * 0.4 + 1) * 5)
    if (!looking) {
      buh.v.armR2 = ABACUS[2] + Math.max(0, Math.sin(t * 4.6)) * 14
      buh.v.headX = 22
      mash.v.armL2 = TYPE[2] + Math.abs(Math.sin(t * 11)) * 10
      mash.v.armR2 = TYPE[2] + Math.abs(Math.sin(t * 11 + 1.3)) * 10
      mash.v.headX = 14
    } else {
      buh.v.headX = mash.v.headX = 0
    }
    if (looking && cSt !== 'advise' && wSt === 'leave') {
      const p = pri.root.position
      let a = turnTo(p.x, p.z, wp.x, wp.z) - P_SEAT.turn
      while (a > 180) a -= 360
      while (a < -180) a += 360
      pri.v.headY = clamp(a, -80, 80)
    }
    // кондуктор кричит
    if (kSt) {
      kond.say(0.3)
      kond.v.armR0 = (kSt === 'tickets' ? 110 : 140) + Math.sin(t * 3) * 10
    }
    // пассажиры на задней площадке держатся за поручни, покачиваются
    passR.forEach((d, i) => (d.v.lean = Math.sin(t * 1.3 + i) * 1.5))
    // вожатый крутит рукоять контроллера, когда вагон едет
    vozh.v.armR2 = 70 + (Math.abs(carV) > 0.05 ? Math.sin(t * 2) * 10 : 0)
    if (pol.root.visible && pSt === 'itch') pol.v.bow = 18 + Math.sin(t * 2.2) * 4
    // виды следуют за куклами
    headView(wid, 'gritsa', wid.root.position.x > 20 ? { w: 2.2, h: 1.7, yaw: 10, dy: -0.25 } : wSt === 'leave' ? { yaw: 20, w: 2.0, h: 1.5 } : { yaw: 60, w: 1.45, h: 1.1 })
    headView(pri, 'vkontore', { yaw: -50, w: 1.5, h: 1.1, pitch: 14 })
    headView(pol, 'polesov', { yaw: -16, w: 1.6, h: 1.2 })
    if (car.root.visible) {
      const cx = car.root.position.x
      V.tram = { at: [cx + 0.6, 2.3, TRACK_Z + 0.6], w: 13.5, h: 6.0, pitch: 5 }
      V.konduktor = { at: [cx - FRONT_X + 0.1, 2.25, TRACK_Z + 0.6], w: 2.6, h: 1.9, yaw: 8, pitch: 4 }
      V.front = { at: [cx + TRAM.S / 2 + 0.5, 1.6, TRACK_Z + 1.4], w: 4.6, h: 3.0, yaw: 6, pitch: 5 }
      V.ploshchadka = { at: [cx + FRONT_X - 0.3, 2.35, TRACK_Z + 0.25], w: 2.1, h: 1.55, yaw: -18, pitch: 4 }
      V.godovoy = { at: [cx + FRONT_X - 0.5, 2.15, TRACK_Z + 0.5], w: 1.25, h: 0.95, yaw: -18, pitch: 4 }
    }
  })
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  day: {
    sky: ['#9fb2be', '#d2d6cc', '#ece4cc'],
    sun: { dir: [-0.38, 0.72, 0.58], color: '#fff0d6', power: 3.2 },
    hemi: { sky: '#e2e4dc', ground: '#6a5a46', power: 1.25 },
    fog: { color: '#ddd6c4', density: 0.004 },
    exposure: 1.28,
    sat: 0.44,
    clouds: { color: '#fffaf0', opacity: 0.45 },
    vignette: 0.42,
  },
  morning: {
    sky: ['#a8b8c0', '#dad8c8', '#f0e6cc'],
    sun: { dir: [0.55, 0.45, 0.6], color: '#fff0d2', power: 2.9 },
    hemi: { sky: '#dde2e2', ground: '#6e5e4a', power: 1.2 },
    fog: { color: '#e2dac6', density: 0.006 },
    exposure: 1.3,
    sat: 0.42,
    clouds: { color: '#fffaf0', opacity: 0.4 },
    vignette: 0.42,
  },
}

const views: Record<string, View3D> = {
  // A. контора — камера ниже потолка, срез перекрытия — тёмной полосой сверху
  wide: { at: [0, 3.2, -1.6], w: 11.8, h: 7.2, pitch: 5 },
  kontora: { at: [-1.0, 1.4, -1.7], w: 6.0, h: 3.6, pitch: 6 },
  okoshko: { at: [CNT.x + 0.15, 1.3, -1.55], w: 3.0, h: 2.0, pitch: 7 },
  blank: { at: [BLANK[0], BLANK[1] + 0.03, BLANK[2] - 0.01], w: 0.5, h: 0.38, yaw: 0, pitch: 56 },
  klerki: { at: [0.6, 1.35, -2.2], w: 9.2, h: 4.2, pitch: 6 },
  dver: { at: [DOOR.x + 0.4, 1.3, -3.2], w: 4.0, h: 2.8, yaw: 14, pitch: 4 },
  tarif: { at: [-2.25, 1.75, A.zb + 0.2], w: 1.3, h: 1.0, pitch: 2 },
  gritsa: { at: [W_CNT.x, 1.45, W_CNT.z], w: 1.45, h: 1.1, yaw: 60 },
  vkontore: { at: [P_SEAT.x, 1.1, P_SEAT.z], w: 1.5, h: 1.1, yaw: -50, pitch: 14 },
  // B. улица
  ulitsa: { at: [XS + 1.5, 2.8, 4.2], w: 25, h: 10, pitch: 5 },
  fasad: { at: [HOUSE.x0 + DOOR_B.x + DOOR_B.w / 2, 3.4, 0.8], w: 13.5, h: 7.2, pitch: 4 },
  vyveska: { at: [HOUSE.x0 + DOOR_B.x + DOOR_B.w / 2, HOUSE.plinth + 2.4, 0.4], w: 6.4, h: 3.6, pitch: 3 },
  vitrina: { at: [HOUSE.x0 + 2.8, HOUSE.plinth + 1.7, 0.2], w: 3.4, h: 2.4, pitch: 2 },
  tram: { at: [TRAM_X + 0.6, 2.3, TRACK_Z + 0.6], w: 13.5, h: 6.0, pitch: 5 },
  konduktor: { at: [TRAM_X - TRAM.L / 2 + 0.7, 2.25, TRACK_Z + 0.6], w: 2.6, h: 1.9, yaw: 8, pitch: 4 },
  front: { at: [TRAM_X + TRAM.S / 2 + 0.5, 1.6, TRACK_Z + 1.4], w: 4.6, h: 3.0, yaw: 6, pitch: 5 },
  ploshchadka: { at: [TRAM_X + TRAM.L / 2 - 0.92, 2.35, TRACK_Z + 0.25], w: 2.1, h: 1.55, yaw: -18, pitch: 4 },
  godovoy: { at: [TRAM_X + TRAM.L / 2 - 1.12, 2.15, TRACK_Z + 0.5], w: 1.25, h: 0.95, yaw: -18, pitch: 4 },
  polesov: { at: [TRAM_X + TRAM.L / 2 - 1.12, 2.6, TRACK_Z + 0.5], w: 1.6, h: 1.2, yaw: -16 },
}

export const pravda3d: Scene3D = {
  id: 'pravda',
  title: 'Контора «Старгородской правды»',
  fov: 30,
  shadow: { center: [0, 1, -1.6], size: 9 },
  liveViews: true,
  cast: [GRITSA, PRIEMSHCHITSA, SCHETOVOD, MASHINISTKA, POLESOV, DRIVER, KONDUKTOR, INVALID, MAMASHA, MALCHIK, ...PASSAZHIRY],
  defaultTime: 'day',
  times,
  build(k) {
    const O = office(k)
    street(k)
    people(k, views, O)
    // контора: тёплый свет ламп и отсвет окон; спереди — мягкий свет «из зала»
    point(k, [CNT.x + 0.4, 2.3, -1.4], '#ffe6b8', 2.2, 7, 1.4)
    point(k, [2.8, 2.3, -1.9], '#ffe6b8', 2.4, 8, 1.4)
    point(k, [-3.6, 2.3, -1.2], '#ffe6b8', 1.8, 7, 1.4)
    point(k, [0, 2.6, 2.2], '#fff0dc', 2.4, 12, 1.2)
    const front = new THREE.DirectionalLight(new THREE.Color('#fff0dc'), 0.7)
    front.position.set(-4, 8, 14)
    front.target.position.set(0, 1, -2)
    k.root.add(front, front.target)
    // косые столбы света из окон
    for (const w of WINS_A.slice(1)) k.plane(w.w * 0.9, 3.2, k.glow('#fff4d8', 0.06), w.x + 0.3, 1.1, A.zb + 1.3, { rx: -60 })
    cameraRig(k, times, { refDist: 14, refZ: 1, shadowCenter: [0, 1, -1.6], follow: true, followZ: -1.6 })
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(pravda3d.hotspots)) k.ball(0.025, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
    void O
  },
  views,
  hotspots: {
    obyavlenie: [BLANK[0], BLANK[1] + 0.01, BLANK[2]],
    vyveska: [HOUSE.x0 + DOOR_B.x + DOOR_B.w / 2 - 1.6, HOUSE.plinth + 2.95, 0.2],
    godovoy: [TRAM_X + TRAM.L / 2 - 1.12, 1.95, TRACK_Z + 0.62],
  },
}
