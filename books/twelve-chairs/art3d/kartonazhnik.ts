// Клуб «Картонажник» — в объёме (глава XXXIV «Междупланетный шахматный конгресс»).
// Касса: «Он уже сидел за кассовым окошечком, но не собрал еще ни одной копейки… Перед ним лежала проволочная зеленая
// корзиночка, предназначенная для сбора»; вечером — «какая очередь стоит!». Зал: «Небольшой клубный зал был увешан
// разноцветными флажками. Неделю тому назад состоялся вечер «Общества спасания на водах», о чем свидетельствовал также
// лозунг на стене: Дело помощи утопающим — дело рук самих утопающих»; «взошел на эстраду»; «Вместе со всеми он
// расставлял столы покоем. Всего против гроссмейстера сели играть тридцать любителей»; «Остап швырнул шахматной доской
// в лампу и, ударяя в наступившей темноте по чьим-то челюстям и лбам, выбежал на улицу».
//
// Устройство. Бревенчатый клуб картонной фабрики в разрезе (передней стены нет, зритель смотрит из +Z). Слева —
// вестибюль: дверь с улицы в левом торце, на задней стене — рукописная афиша и доска объявлений; в заднем левом углу —
// дощатая кабинка кассы: снизу филёнка, сверху стекло, в правой стенке — арочное окошечко с полочкой и надписью
// «КАССА». Справа за перегородкой с двустворчатой дверью — зал: в правом торце — эстрада с кумачовым задником и
// столиком с графином; на задней стене — три окна, лозунг «Общества спасания на водах» (кумач, белые буквы) и
// спасательные круги, через зал — гирлянды сигнальных флажков; посредине висит большая керосиновая лампа «молния».
// Для лекции — шесть рядов венских стульев лицом к эстраде; для сеанса — столы «покоем» (буквой П, открытой к
// зрителю): по десять досок на сторону, белыми внутрь, к гроссмейстеру; любители — снаружи.
//
// Время: day (касса днём) · evening (шесть вечера и дальше: горит лампа) · dark (лампа разбита: только луна в окнах).
// Флаги:
//   ipp   = sit (сидит в кассе, голодный) | sell (бойко торгует) | count (считает деньги) | leave (уходит на пристань);
//           без флага — его нет
//   ostap = window (у окошечка снаружи) | booth (в кассе, за спиной Ипполита Матвеевича) | door (входит в зал) |
//           bow (кланяется, «как бы отвергая не заслуженные им аплодисменты») | stage (на эстраде) | point (указывает
//           в зал) | walk (ходит внутри «покоя», делает ходы) | wave (машет руками на фотографа) | stroll (расхаживает
//           среди столов) | board1 (у первой доски) | throw (швыряет фигуры) | flee (бежит к двери)
//   queue = 1 — очередь к окошечку (любители с досками под мышкой)
//   hall  = session — столы «покоем» вместо рядов стульев
//   crowd = lecture (публика в рядах) | session (играющие и зрители) | close (толпа сомкнулась у первой доски) |
//           panic (в темноте падают друг на друга); без флага — пусто
//   clap  = 1 — рукоплещут · turn = brunet — все обернулись на брюнета · blond = blush — блондин зарделся
//   odno  = stare (не сводит ока с обуви гроссмейстера) | ears (схватил уши руками) | shout | hit (получил фигурами)
//   moves = e4 (на всех досках e2-e4) · game = mid (жертвы направо и налево) | lost1 | lost11 | lost29 (сколько
//           партий проиграно) · rook = gone (чёрная ладья с первой доски — в кармане)
//   photo = up (на стуле, с магнием) | out (выперли) · lamp = out (лампа разбита)
// Эффекты: throw (горсть фигур летит в голову одноглазого), lamp (доска летит в лампу, стекло вдребезги).
// Говорящие: ostap, ipp, odnoglazy, brunet, vasyuk (виды следуют за куклами — liveViews).
// Предметы: basket (корзиночка), afisha, slogan, shoes (обувь гроссмейстера), books (шахматные учебники), notes (запись ходов).

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Doll, type Pose } from '../../../src/stage3d/doll'
import { wall, type Flags, type Kit, type V3 } from '../../../src/stage3d/kit'
import { canvasTex, planks, softDisc, speckle, stains } from '../../../src/stage3d/textures'
import {
  BLONDIN,
  BRYUNET,
  FOTOLYUBITEL,
  IPPOLIT_REGROWN,
  ODNOGLAZY,
  OSTAP_DANDY,
  V_KOMSOMOLETS,
  V_KONTORSHCHIK,
  V_LODOCHNIK,
  V_PAREN,
  V_SCHETOVOD,
  V_STARIK,
  V_TOLSTYAK,
  V_UCHITEL,
} from './cast/ch34'
import { afishaTex, ChessSet, chessMats, movesTex, oneEye, pieceGeo, pinned, type BoardSpot, type PieceKind } from './parts/chess'
import { seatLegs } from './parts/luggage'
import { bentChairTpl, officeMats, stamp, type Place } from './parts/office'
import { crowdMass, RED } from './parts/parade'
import { fitText } from './parts/town'

const D2R = Math.PI / 180
const SANS = "'Oswald Variable', 'Oswald', 'Arial Narrow', sans-serif"
const SERIF = "'Old Standard TT', Georgia, serif"
const clamp01 = (x: number) => Math.min(1, Math.max(0, x))
const smooth = (x: number) => {
  const t = clamp01(x)
  return t * t * (3 - 2 * t)
}
const turnTo = (fx: number, fz: number, tx: number, tz: number) => Math.atan2(tx - fx, tz - fz) / D2R

// ───────────── размеры ─────────────

/** Левый торец (вестибюль), перегородка, правый торец (эстрада). */
const LX0 = -8.6
const PX = -4.4
/** Где висит рассеянный свет: над залом и (вечером) в вестибюле у кассы. */
const FILL_HALL: V3 = [-2.4, 2.9, 2.6]
const FILL_LOBBY: V3 = [-6.4, 2.6, -2.4]
const HX1 = 7.6
const ZB = -6.0
const ZF = 1.6
const H = 3.6
/** Кабинка кассы. */
const BOOTH = { x0: LX0, x1: -6.9, z0: ZB, z1: -4.1, h: 2.4 }
/** Окошечко кассы — в правой стенке кабинки. */
const WIN = { z: -5.0, y: 0.98, w: 0.36, h: 0.36 }
/** Где сидит кассир. */
const CASHIER: [number, number] = [-7.42, -5.0]
/** Дверь в зал (в перегородке) и дверь с улицы (в левом торце). */
const HALL_DOOR = -1.4
const STREET_DOOR = -1.0
/** Эстрада. */
const STAGE = { x0: 5.5, x1: HX1, z0: -5.4, z1: 0.6, h: 0.6 }
/** Лампа «молния». */
const LAMP: V3 = [1.6, 2.45, -1.25]
/** Ряды стульев для лекции: x рядов (1-й — у эстрады) и места в ряду по z. */
const ROWS = [4.4, 3.6, 2.8, 2.0, 1.2, 0.4]
const SEATS = [-5.0, -4.3, -3.6, -2.9, -2.2, -1.5, -0.8]
/** Столы «покоем»: левая, задняя, правая стороны. */
const LT = -1.6
const BT = -4.6
const RT = 4.6
const STEP = 0.55

/** Тридцать досок: 0–9 — левая сторона (0 — первая доска, ближе всех к зрителю), 10–19 — задняя, 20–29 — правая. */
const BOARDS: BoardSpot[] = []
/** Где сидит играющий против доски i, и куда смотрит. */
const PLAYERS: { x: number; z: number; turn: number }[] = []
/** Где стоит гроссмейстер, делая ход на доске i. */
const GM: { x: number; z: number; turn: number }[] = []
for (let i = 0; i < 10; i++) {
  const z = 0.85 - i * STEP
  BOARDS.push({ x: LT, y: 0.76, z, turn: 90 })
  PLAYERS.push({ x: LT - 0.6, z, turn: 90 })
  GM.push({ x: LT + 0.62, z, turn: -90 })
}
for (let i = 0; i < 10; i++) {
  const x = -0.95 + i * STEP
  BOARDS.push({ x, y: 0.76, z: BT, turn: 0 })
  PLAYERS.push({ x, z: BT - 0.6, turn: 0 })
  GM.push({ x, z: BT + 0.62, turn: 180 })
}
for (let i = 0; i < 10; i++) {
  const z = -4.1 + i * STEP
  BOARDS.push({ x: RT, y: 0.76, z, turn: -90 })
  PLAYERS.push({ x: RT + 0.6, z, turn: -90 })
  GM.push({ x: RT - 0.62, z, turn: 90 })
}
/** Чьи доски: первая — одноглазого; брюнет и блондин — на задней стороне, лицом к зрителю. */
const B_ODNO = 0
const B_BRUNET = 14
const B_BLOND = 17
/** Любители-куклы за досками (остальные — дальняя слитая публика). */
const B_DOLLS = [2, 5, 8, 11, 19, 23, 26, 29]
/** Места на лекции: [ряд, место]. */
const L_ODNO: [number, number] = [0, 4]
const L_BLOND: [number, number] = [2, 6]
const L_BRUNET: [number, number] = [4, 6]
const L_DOLLS: [number, number][] = [
  [0, 2],
  [1, 4],
  [1, 1],
  [2, 2],
  [3, 3],
  [3, 5],
  [5, 4],
  [5, 2],
]
/** Очередь к окошечку. */
const QUEUE: [number, number, number][] = [
  [-6.5, -5.0, -90],
  [-5.95, -4.95, -95],
  [-5.4, -4.75, -110],
  [-5.0, -4.2, -160],
  [-4.95, -3.55, 180],
  [-5.0, -2.9, 175],
]
/** Фотограф на стуле. */
const PHOTO: [number, number, number] = [6.15, 0.95, -125]

// ───────────── фактуры ─────────────

/** Лозунг «Общества спасания на водах» — кумач, белые буквы. */
function sloganTex(): THREE.CanvasTexture {
  return canvasTex('kart-slogan', 1024, 160, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#b8281c'
    ctx.fillRect(0, 0, w, h)
    // складки кумача
    for (let x = 0; x < w; x += 40) {
      const g = ctx.createLinearGradient(x, 0, x + 40, 0)
      g.addColorStop(0, 'rgba(0,0,0,0.08)')
      g.addColorStop(0.5, 'rgba(255,255,255,0.05)')
      g.addColorStop(1, 'rgba(0,0,0,0.08)')
      ctx.fillStyle = g
      ctx.fillRect(x, 0, 40, h)
    }
    fitText(ctx, 'ДЕЛО ПОМОЩИ УТОПАЮЩИМ —', w / 2, h * 0.32, 52, w - 60, { font: SANS, weight: 700, color: '#f4ecd8', ls: 0.06 })
    fitText(ctx, 'ДЕЛО РУК САМИХ УТОПАЮЩИХ', w / 2, h * 0.72, 52, w - 60, { font: SANS, weight: 700, color: '#f4ecd8', ls: 0.06 })
    stains(ctx, w, h, rnd, 6, 0.15, 0.3)
  })
}

/** Сигнальные флажки — восемь рисунков морского свода. */
function flagsTex(): THREE.CanvasTexture {
  return canvasTex('kart-flags', 512, 64, (ctx, w, h) => {
    const q = w / 8
    const R = '#c8321f'
    const Y = '#e8c040'
    const B = '#2a4a8a'
    const W = '#f2ecdc'
    const K = '#1c1915'
    const designs: ((x: number) => void)[] = [
      (x) => {
        ctx.fillStyle = R
        ctx.fillRect(x, 0, q, h)
      },
      (x) => {
        ctx.fillStyle = W
        ctx.fillRect(x, 0, q, h)
        ctx.fillStyle = B
        ctx.fillRect(x + q * 0.25, h * 0.25, q * 0.5, h * 0.5)
      },
      (x) => {
        ctx.fillStyle = Y
        ctx.fillRect(x, 0, q, h)
        ctx.fillStyle = K
        ctx.beginPath()
        ctx.arc(x + q / 2, h / 2, h * 0.28, 0, Math.PI * 2)
        ctx.fill()
      },
      (x) => {
        ctx.fillStyle = B
        ctx.fillRect(x, 0, q, h)
        ctx.fillStyle = W
        ctx.fillRect(x + q * 0.42, 0, q * 0.16, h)
        ctx.fillRect(x, h * 0.42, q, h * 0.16)
      },
      (x) => {
        ctx.fillStyle = R
        ctx.fillRect(x, 0, q / 2, h)
        ctx.fillStyle = W
        ctx.fillRect(x + q / 2, 0, q / 2, h)
      },
      (x) => {
        ctx.fillStyle = Y
        ctx.fillRect(x, 0, q, h)
        ctx.fillStyle = R
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x + q, h)
        ctx.lineTo(x, h)
        ctx.fill()
      },
      (x) => {
        ctx.fillStyle = W
        ctx.fillRect(x, 0, q, h)
        ctx.fillStyle = R
        ctx.fillRect(x + q * 0.38, 0, q * 0.24, h)
      },
      (x) => {
        for (let i = 0; i < 4; i++) {
          ctx.fillStyle = i % 2 ? B : Y
          ctx.fillRect(x, (i * h) / 4, q, h / 4)
        }
      },
    ]
    designs.forEach((d, i) => d(i * q))
  })
}

/** Доска объявлений вестибюля. */
function noticesTex(): THREE.CanvasTexture {
  return canvasTex('kart-notices', 256, 192, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#5a4430'
    ctx.fillRect(0, 0, w, h)
    const papers = [
      ['Кружок', 'ликвидации', 'неграмотности'],
      ['Членские', 'взносы', 'сдавать'],
      ['ОСВОД', 'вечер 15 июня'],
      ['Курить', 'воспрещается'],
    ]
    papers.forEach((lines, i) => {
      const x = 14 + (i % 2) * 120
      const y = 12 + Math.floor(i / 2) * 90
      ctx.save()
      ctx.translate(x + 50, y + 38)
      ctx.rotate((rnd() - 0.5) * 0.1)
      ctx.fillStyle = '#e8e0c8'
      ctx.fillRect(-50, -38, 100, 76)
      lines.forEach((t, j) => fitText(ctx, t, 0, -18 + j * 18, 15, 90, { font: SERIF, italic: true, weight: 600, color: '#2a2420' }))
      ctx.restore()
    })
    speckle(ctx, w, h, rnd, 800, 0.1)
  })
}

/** Надпись «КАССА» над окошечком. */
function kassaTex(): THREE.CanvasTexture {
  return canvasTex('kart-kassa', 256, 64, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#1c1915'
    ctx.fillRect(0, 0, w, h)
    fitText(ctx, 'КАССА', w / 2, h / 2 + 1, 40, w - 30, { font: SANS, weight: 700, color: '#e8dcc0', ls: 0.3 })
    stains(ctx, w, h, rnd, 3, 0.2, 0.3)
  })
}

/** Окна ночью — луна; днём — светлое небо. */
function windowGlow(k: Kit, w: number, h: number, x: number, y: number, z: number): { day: THREE.Mesh; night: THREE.Mesh } {
  const day = k.plane(w, h, k.glow('#f2ead4'), x, y, z, {})
  const night = k.plane(w, h, k.glow('#4a5a74'), x, y, z + 0.001, {})
  return { day, night }
}

// ───────────── здание ─────────────

interface Hall {
  lampLight: THREE.PointLight
  lampGlass: THREE.Mesh
  lampFlame: THREE.Sprite
  lampGroup: THREE.Group
  wins: { day: THREE.Mesh; night: THREE.Mesh }[]
  rows: THREE.Group
  tables: THREE.Group
  basket: THREE.Group
  shards: THREE.Sprite[]
  flags: THREE.Group
  /** Рассеянный свет (второй точечный источник, как в шахсекции): днём — над залом, вечером — где действие
   *  (в вестибюле у кассы, потом в зале), в темноте — лунный. Время пишет timed-обработчик в userData.time. */
  fill: THREE.PointLight
}

function building(k: Kit): Hall {
  const logs = planks('#a8885e', { dir: 'h', n: 12, worn: 0.7, key: 'kart-logs' })
  const backM = k.tex(logs, [3.0, 3.0], { rough: 1 })
  const endM = k.tex(logs, [3.0, 3.0], { rough: 1 })
  const floorM = k.tex(planks('#a07c54', { dir: 'v', n: 8, worn: 0.7, key: 'kart-floor' }), [1.6, 1.6], { rough: 0.9 })
  const sec = k.mat('#3a3028', { rough: 1 })
  const paint = k.mat('#7e7c58', { rough: 0.7 })
  const trim = k.mat('#4a3622', { rough: 0.8 })
  const g = k.group()
  // пол, подполье, потолок с перекрытием
  k.extrude(
    [
      [LX0 - 0.3, -ZF],
      [HX1 + 0.3, -ZF],
      [HX1 + 0.3, -(ZB - 0.3)],
      [LX0 - 0.3, -(ZB - 0.3)],
    ],
    0.12,
    floorM,
    0,
    0,
    0,
    { rx: -90, cast: false, parent: g },
  )
  k.box(HX1 - LX0 + 1.2, 1.2, ZF - ZB + 0.3, k.mat('#4a3c2c', { rough: 1 }), (LX0 + HX1) / 2, -1.32, (ZB + ZF) / 2 - 0.15, { parent: g })
  k.box(HX1 - LX0 + 0.6, 0.1, ZF - ZB + 0.3, k.mat('#8a7458', { rough: 1 }), (LX0 + HX1) / 2, H, (ZB + ZF) / 2 - 0.15, { parent: g })
  k.box(HX1 - LX0 + 0.6, 0.5, ZF - ZB + 0.3, sec, (LX0 + HX1) / 2, H + 0.1, (ZB + ZF) / 2 - 0.15, { parent: g })
  // чердак в разрезе: стропила и обрешётка под кровлей, в глубине — тёмный фронтон
  const rise = 1.9
  const raft = k.mat('#5a4430', { rough: 1 })
  const attY = H + 0.6
  k.extrude(
    [
      [LX0 - 0.5, 0],
      [HX1 + 0.5, 0],
      [(LX0 + HX1) / 2, rise],
    ],
    0.15,
    k.mat('#3e3228', { rough: 1 }),
    0,
    attY,
    ZB - 0.2,
    { parent: g },
  )
  const half = (HX1 - LX0) / 2 + 0.5
  // скаты кровли — тонкой кромкой по контуру фронтона
  const edgeM = k.mat('#6a665c', { rough: 0.9 })
  for (const s of [-1, 1]) {
    const len = Math.hypot(half, rise) + 0.3
    const r = k.box(len, 0.16, 0.6, edgeM, 0, 0, 0, { parent: g })
    r.geometry.translate((s * len) / 2, 0, 0)
    r.position.set(s < 0 ? HX1 + 0.6 : LX0 - 0.6, attY + 0.04, ZB + 0.05)
    r.rotation.z = s * Math.atan2(rise, half)
    for (let x = 0.6; x < half; x += 1.5) {
      const cx = s < 0 ? HX1 + 0.5 - x : LX0 - 0.5 + x
      const hh = (x / half) * rise
      k.box(0.12, hh, 0.12, raft, cx, attY, ZB, { parent: g })
    }
  }
  k.box(HX1 - LX0, 0.14, 0.14, raft, (LX0 + HX1) / 2, attY + rise * 0.45, ZB + 0.1, { parent: g })
  // задняя стена с тремя окнами в зале
  const winX = [-1.0, 2.0, 4.6]
  wall(
    k,
    HX1 - LX0 + 0.6,
    H + 0.6,
    backM,
    LX0 - 0.3,
    0,
    ZB,
    winX.map((x) => [x - LX0 + 0.3 - 0.55, 1.1, 1.1, 1.3] as [number, number, number, number]),
    { parent: g, thick: 0.3 },
  )
  // панель масляной краской по низу
  k.box(HX1 - LX0, 1.0, 0.02, paint, (LX0 + HX1) / 2, 0, ZB + 0.016, { parent: g, cast: false })
  k.box(HX1 - LX0, 0.05, 0.04, trim, (LX0 + HX1) / 2, 1.0, ZB + 0.03, { parent: g, cast: false })
  const frame = k.mat('#d8d0bc', { rough: 0.8 })
  const wins: { day: THREE.Mesh; night: THREE.Mesh }[] = []
  for (const x of winX) {
    k.box(1.24, 0.07, 0.12, frame, x, 1.03, ZB + 0.02, { parent: g })
    k.box(1.24, 0.07, 0.12, frame, x, 2.4, ZB + 0.02, { parent: g })
    k.box(0.06, 1.3, 0.08, frame, x, 1.1, ZB + 0.02, { parent: g })
    k.box(1.1, 0.05, 0.08, frame, x, 1.75, ZB + 0.02, { parent: g })
    wins.push(windowGlow(k, 1.1, 1.3, x, 1.75, ZB - 0.25))
  }
  // торцы: левый — с дверью на улицу, правый — глухой (за эстрадой)
  const endShape = (x: number, holes: [number, number][][]) =>
    k.extrude(
      [
        [ZB - 0.3, 0],
        [ZF, 0],
        [ZF, H + 0.6],
        [ZB - 0.3, H + 0.6],
      ],
      0.3,
      endM,
      x,
      0,
      0,
      { parent: g, ry: -90, holes },
    )
  endShape(LX0 - 0.3, [
    [
      [STREET_DOOR - 0.65, 0],
      [STREET_DOOR + 0.65, 0],
      [STREET_DOOR + 0.65, 2.3],
      [STREET_DOOR - 0.65, 2.3],
    ],
  ])
  endShape(HX1, [])
  // уличная дверь: одна створка распахнута внутрь, за проёмом — улица
  const doorM = k.mat('#5a4430', { rough: 0.7 })
  k.box(0.62, 2.26, 0.05, doorM, LX0 + 0.33, 0, STREET_DOOR + 0.68, { parent: g })
  k.box(0.05, 2.26, 0.62, doorM, LX0 + 0.04, 0, STREET_DOOR - 0.32, { parent: g })
  k.plane(1.3, 2.3, k.glow('#c8bc9c'), LX0 - 0.34, 1.15, STREET_DOOR, { parent: g, ry: 90 })
  // перегородка с двустворчатой дверью в зал
  k.extrude(
    [
      [ZB, 0],
      [ZF, 0],
      [ZF, H],
      [ZB, H],
    ],
    0.2,
    k.tex(planks('#8a6e4c', { dir: 'v', n: 10, worn: 0.7, key: 'kart-part' }), [2.0, 2.0], { rough: 0.9 }),
    PX - 0.1,
    0,
    0,
    {
      parent: g,
      ry: -90,
      holes: [
        [
          [HALL_DOOR - 0.75, 0],
          [HALL_DOOR + 0.75, 0],
          [HALL_DOOR + 0.75, 2.3],
          [HALL_DOOR - 0.75, 2.3],
        ],
      ],
    },
  )
  for (const s of [-1, 1]) k.box(0.28, 2.36, 0.1, trim, PX, 0, HALL_DOOR + s * 0.8, { parent: g })
  k.box(0.28, 0.12, 1.7, trim, PX, 2.3, HALL_DOOR, { parent: g })
  // створки двери в зал — распахнуты в зал
  k.box(0.72, 2.26, 0.05, doorM, PX + 0.4, 0, HALL_DOOR - 0.75 - 0.03, { parent: g })
  k.box(0.72, 2.26, 0.05, doorM, PX + 0.4, 0, HALL_DOOR + 0.75 + 0.03, { parent: g })
  // ── вестибюль ──
  pinned(k, afishaTex(), 0.62, 0.9, -6.0, 1.75, ZB + 0.04, { parent: g })
  pinned(k, noticesTex(), 1.0, 0.75, -4.95, 1.75, ZB + 0.04, { parent: g })
  // лавка вдоль левой стены
  k.box(0.38, 0.05, 2.0, trim, LX0 + 0.25, 0.44, 0.4, { parent: g })
  for (const dz of [-0.85, 0.85]) k.box(0.3, 0.44, 0.06, trim, LX0 + 0.25, 0, 0.4 + dz, { parent: g })
  // кабинка кассы: филёнка снизу, стекло сверху, окошечко в правой стенке
  const B = BOOTH
  const boothM = k.mat('#6e5236', { rough: 0.6 })
  const panel = k.mat('#5a4228', { rough: 0.6 })
  k.box(B.x1 - B.x0 - 0.04, 0.82, 0.05, panel, (B.x0 + B.x1) / 2, 0, B.z1, { parent: g })
  k.box(B.x1 - B.x0 - 0.04, 0.12, 0.08, boothM, (B.x0 + B.x1) / 2, 2.28, B.z1, { parent: g })
  for (const x of [B.x0 + 0.06, (B.x0 + B.x1) / 2, B.x1 - 0.06]) k.box(0.06, 1.48, 0.06, boothM, x, 0.82, B.z1, { parent: g })
  k.box(B.x1 - B.x0 - 0.04, 0.05, 0.08, boothM, (B.x0 + B.x1) / 2, 0.82, B.z1, { parent: g })
  k.plane(B.x1 - B.x0 - 0.1, 1.42, k.mat('#c8d4d0', { rough: 0.05, transparent: true, opacity: 0.1 }), (B.x0 + B.x1) / 2, 1.56, B.z1 + 0.01, { parent: g })
  // правая стенка с окошечком (арочный вырез)
  const holes: [number, number][] = []
  for (let i = 0; i <= 12; i++) {
    const a = Math.PI - (i / 12) * Math.PI
    holes.push([WIN.z + Math.cos(a) * (WIN.w / 2), WIN.y + WIN.h - WIN.w / 2 + Math.sin(a) * (WIN.w / 2)])
  }
  holes.push([WIN.z + WIN.w / 2, WIN.y])
  holes.push([WIN.z - WIN.w / 2, WIN.y])
  k.extrude(
    [
      [B.z0, 0],
      [B.z1, 0],
      [B.z1, B.h],
      [B.z0, B.h],
    ],
    0.05,
    boothM,
    B.x1 - 0.05,
    0,
    0,
    { parent: g, ry: -90, holes: [holes.reverse()] },
  )
  k.box(0.32, 0.03, 0.5, boothM, B.x1 + 0.12, WIN.y - 0.03, WIN.z, { parent: g })
  k.box(0.3, 0.03, 1.4, boothM, B.x1 - 0.2, 0.9, (B.z0 + B.z1) / 2, { parent: g })
  pinned(k, kassaTex(), 0.5, 0.13, B.x1 + 0.02, 1.62, WIN.z, { parent: g, ry: 90 })
  k.box(B.x1 - B.x0, 0.05, B.z1 - B.z0, boothM, (B.x0 + B.x1) / 2, B.h, (B.z0 + B.z1) / 2, { parent: g })
  // табурет кассира
  k.cyl(0.18, 0.18, 0.04, boothM, CASHIER[0], 0.6, CASHIER[1], { parent: g })
  for (let i = 0; i < 3; i++) k.cyl(0.018, 0.022, 0.6, boothM, CASHIER[0] + Math.cos(i * 2.1) * 0.12, 0, CASHIER[1] + Math.sin(i * 2.1) * 0.12, { parent: g })
  // «проволочная зеленая корзиночка» на полочке перед кассиром
  const basket = k.group(B.x1 + 0.13, WIN.y - 0.012, WIN.z + 0.08)
  const wire = k.mat('#3a7a3a', { rough: 0.5, metal: 0.4 })
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2
    const r = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.003, 4, 6, Math.PI), wire)
    r.position.set(0, 0.0, 0)
    r.rotation.set(0, a, 0)
    r.scale.set(1.2, 0.85, 1)
    basket.add(r)
  }
  for (const y of [0.0, 0.03, 0.06]) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.09 - y * 0.2, 0.0035, 4, 18), wire)
    ring.rotation.x = Math.PI / 2
    ring.scale.set(1.2, 1, 1)
    ring.position.y = 0.065 - y
    basket.add(ring)
  }
  k.box(0.16, 0.004, 0.11, wire, 0, 0, 0, { parent: basket })
  // ── зал ──
  // эстрада с кумачовым задником и столиком с графином
  const S = STAGE
  const stageM = k.mat('#7a5e40', { rough: 0.8 })
  k.box(S.x1 - S.x0, S.h, S.z1 - S.z0, stageM, (S.x0 + S.x1) / 2, 0, (S.z0 + S.z1) / 2, { parent: g })
  for (let i = 0; i < 3; i++) k.box(0.3, (i + 1) * 0.2, 1.0, stageM, S.x0 - 0.15 - (2 - i) * 0.3 + 0.3 - 0.3, 0, S.z1 - 0.6, { parent: g })
  k.box(0.04, 2.6, S.z1 - S.z0, k.mat(RED, { rough: 0.85 }), HX1 - 0.04, S.h, (S.z0 + S.z1) / 2, { parent: g })
  k.box(0.6, 0.72, 0.9, k.mat(RED, { rough: 0.85 }), 6.8, S.h, -3.6, { parent: g })
  k.lathe(
    [
      [0, 0],
      [0.06, 0.01],
      [0.07, 0.12],
      [0.025, 0.22],
      [0.022, 0.28],
    ],
    k.mat('#cfe0dc', { rough: 0.05, transparent: true, opacity: 0.5 }),
    6.8,
    S.h + 0.72,
    -3.4,
    { parent: g },
  )
  // лозунг на задней стене и спасательные круги
  pinned(k, sloganTex(), 5.0, 0.62, 1.4, 3.15, ZB + 0.05, { parent: g, rough: 0.9 })
  const buoyW = k.mat('#ece4d2', { rough: 0.5 })
  const buoyR = k.mat('#c42a1c', { rough: 0.5 })
  for (const [bx, by] of [
    [-2.4, 2.0],
    [3.4, 2.0],
    [6.6, 2.4],
  ] as const) {
    for (let s = 0; s < 8; s++) {
      const seg = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.08, 8, 6, Math.PI / 4), s % 2 ? buoyR : buoyW)
      seg.rotation.z = (s * Math.PI) / 4
      seg.position.set(bx, by, ZB + 0.12)
      seg.castShadow = true
      g.add(seg)
    }
  }
  // весло крест-накрест под правым кругом
  for (const s of [-1, 1]) k.box(0.06, 1.6, 0.03, trim, 6.6 + s * 0.2, 1.1, ZB + 0.06, { parent: g, rz: s * 30 })
  k.bake(g)
  // гирлянды сигнальных флажков: от углов зала к лампе
  const flags = k.group()
  const fmat = k.mat('#ffffff', { map: flagsTex(), rough: 0.9, side: THREE.DoubleSide })
  const strings: [V3, V3][] = [
    [
      [PX + 0.2, 3.52, ZB + 0.25],
      [LAMP[0], 3.5, LAMP[2]],
    ],
    [
      [HX1 - 0.2, 3.52, ZB + 0.25],
      [LAMP[0], 3.5, LAMP[2]],
    ],
    [
      [PX + 0.2, 3.52, 1.2],
      [LAMP[0], 3.5, LAMP[2]],
    ],
    [
      [HX1 - 0.2, 3.52, 1.2],
      [LAMP[0], 3.5, LAMP[2]],
    ],
  ]
  let n = 0
  for (const [a, b] of strings) {
    const len = Math.hypot(b[0] - a[0], b[2] - a[2])
    const cnt = Math.max(6, Math.round(len / 0.36))
    const pts: THREE.Vector3[] = []
    for (let i = 0; i <= cnt; i++) {
      const t = i / cnt
      pts.push(new THREE.Vector3(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - Math.sin(t * Math.PI) * 0.22, a[2] + (b[2] - a[2]) * t))
    }
    const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: 0x2a2018 }))
    flags.add(line)
    for (let i = 1; i < cnt; i++) {
      const p = pts[i]
      const geo = new THREE.PlaneGeometry(0.15, 0.15)
      const d = n++ % 8
      const uv = geo.attributes.uv as THREE.BufferAttribute
      for (let j = 0; j < uv.count; j++) uv.setX(j, (d + uv.getX(j)) / 8)
      const m = new THREE.Mesh(geo, fmat)
      m.position.set(p.x, p.y - 0.08, p.z)
      m.rotation.y = Math.atan2(b[0] - a[0], b[2] - a[2]) + Math.PI / 2
      flags.add(m)
    }
  }
  k.bake(flags)
  // лампа «молния»: резервуар, стекло, абажур, цепи
  const lampGroup = k.group(LAMP[0], LAMP[1], LAMP[2])
  const brass = k.mat('#c9a24a', { metal: 0.85, rough: 0.3 })
  for (let i = 0; i < 3; i++) k.box(0.01, H - LAMP[1], 0.01, k.mat('#2a2622'), Math.cos(i * 2.1) * 0.14, 0.32, Math.sin(i * 2.1) * 0.14, { parent: lampGroup, cast: false, rz: (Math.cos(i * 2.1) * 12) })
  k.lathe(
    [
      [0.0, 0.32],
      [0.42, 0.18],
      [0.45, 0.15],
      [0.06, 0.28],
    ],
    k.mat('#efe8d6', { rough: 0.5, side: THREE.DoubleSide }),
    0,
    0,
    0,
    { parent: lampGroup, cast: false },
  )
  k.lathe(
    [
      [0.0, -0.2],
      [0.12, -0.18],
      [0.14, -0.08],
      [0.08, 0.0],
      [0.0, 0.02],
    ],
    brass,
    0,
    0,
    0,
    { parent: lampGroup },
  )
  const lampGlass = k.cyl(0.05, 0.06, 0.22, k.mat('#fff4dc', { emissive: '#ffd890', emissiveIntensity: 1.2, transparent: true, opacity: 0.8 }), 0, 0.0, 0, { parent: lampGroup, cast: false })
  const lampFlame = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDisc('#ffd890', 'kart-flame'), transparent: true, opacity: 0.9, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }))
  lampFlame.scale.setScalar(1.4)
  lampFlame.position.set(0, 0.08, 0)
  lampGroup.add(lampFlame)
  const lampLight = new THREE.PointLight(new THREE.Color('#ffd8a0'), 0, 14, 1.3)
  lampLight.position.set(0, 0.0, 0)
  lampGroup.add(lampLight)
  // осколки стекла (эффект lamp)
  const shardMap = softDisc('#f0f6f4', 'kart-shard')
  const shards: THREE.Sprite[] = []
  for (let i = 0; i < 18; i++) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: shardMap, transparent: true, opacity: 0, depthWrite: false, fog: false }))
    s.scale.setScalar(0.05 + k.rnd() * 0.04)
    s.userData.v = [(k.rnd() - 0.5) * 2.2, 0.4 + k.rnd() * 1.6, (k.rnd() - 0.5) * 2.2]
    k.root.add(s)
    shards.push(s)
  }
  // ряды стульев для лекции и столы «покоем» для сеанса — копиями
  const OM = officeMats(k)
  const rows = k.group()
  const chairPlaces: Place[] = []
  for (const x of ROWS) for (const z of SEATS) chairPlaces.push({ x, z, turn: 90 })
  stamp(k, 'kart-bent', bentChairTpl(OM), chairPlaces, rows)
  const tables = k.group()
  const cloth = k.mat('#e8e2d0', { rough: 0.95 })
  const legM = k.mat('#4a3422', { rough: 0.7 })
  const T = (x0: number, x1: number, z0: number, z1: number) => {
    k.box(x1 - x0, 0.04, z1 - z0, cloth, (x0 + x1) / 2, 0.72, (z0 + z1) / 2, { parent: tables })
    k.box(x1 - x0 + 0.02, 0.22, z1 - z0 + 0.02, cloth, (x0 + x1) / 2, 0.52, (z0 + z1) / 2, { parent: tables })
    for (const x of [x0 + 0.06, x1 - 0.06]) for (const z of [z0 + 0.06, z1 - 0.06]) k.box(0.05, 0.52, 0.05, legM, x, 0, z, { parent: tables })
  }
  T(LT - 0.33, LT + 0.33, -4.45, 1.18)
  T(LT + 0.36, RT - 0.36, BT - 0.33, BT + 0.33)
  T(RT - 0.33, RT + 0.33, -4.45, 1.18)
  k.bake(tables)
  const playerChairs: Place[] = PLAYERS.map((p) => ({ x: p.x, z: p.z, turn: p.turn }))
  stamp(k, 'kart-bent', bentChairTpl(OM), playerChairs, tables)
  const fill = new THREE.PointLight(new THREE.Color('#f2ead8'), 6, 22, 1.0)
  fill.position.set(...FILL_HALL)
  k.root.add(fill)
  return { lampLight, lampGlass, lampFlame, lampGroup, wins, rows, tables, basket, shards, flags, fill }
}

// ───────────── люди ─────────────

const STAND: Pose = { sit: false, legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], bow: 0, lean: 0, twist: 0, armL: ARMS.down, armR: ARMS.down, head: [0, 0, 0] }
const SIT: Pose = { sit: true, seat: 0.46, bow: 4, armL: ARMS.lap, armR: ARMS.lap, head: [0, 0, 0] }
/** Над доской: локти на столе. */
const PLAY: Pose = { sit: true, seat: 0.46, bow: 16, armL: [62, -14, 96, -40], armR: [62, -14, 96, -40], head: [0, 20, 0] }

const seatAt = ([r, s]: [number, number]) => ({ x: ROWS[r], z: SEATS[s] })

function people(k: Kit, Hl: Hall, CS: ChessSet, views: Record<string, View3D>): void {
  const ostap = doll(k, OSTAP_DANDY, -6.5, -5.0, { ...STAND, turn: -90 })
  const ipp = doll(k, IPPOLIT_REGROWN, CASHIER[0], CASHIER[1], { ...SIT, turn: 90 })
  const odno = doll(k, ODNOGLAZY, PLAYERS[B_ODNO].x, PLAYERS[B_ODNO].z, { ...PLAY, turn: 90 })
  const eye = oneEye(k, odno)
  const brunet = doll(k, BRYUNET, PLAYERS[B_BRUNET].x, PLAYERS[B_BRUNET].z, { ...PLAY })
  const blond = doll(k, BLONDIN, PLAYERS[B_BLOND].x, PLAYERS[B_BLOND].z, { ...PLAY })
  const photo = doll(k, FOTOLYUBITEL, PHOTO[0], PHOTO[1], { ...STAND, turn: PHOTO[2] })
  const amLooks = [V_STARIK, V_PAREN, V_KONTORSHCHIK, V_TOLSTYAK, V_UCHITEL, V_KOMSOMOLETS, V_SCHETOVOD, V_LODOCHNIK]
  const ams = amLooks.map((l, i) => doll(k, l, PLAYERS[B_DOLLS[i]].x, PLAYERS[B_DOLLS[i]].z, { ...PLAY, turn: PLAYERS[B_DOLLS[i]].turn }))
  k.talker('ostap', ostap)
  k.talker('ipp', ipp)
  k.talker('odnoglazy', odno)
  k.talker('brunet', brunet)
  for (const d of ams) k.talker('vasyuk', d)
  // румянец блондина — красное сохраняется в тонированном снимке
  const blush = new THREE.Mesh(
    new THREE.SphereGeometry((0.116 * BLONDIN.h) / 1.75, 18, 12, Math.PI * 0.18, Math.PI * 0.64, Math.PI * 0.34, Math.PI * 0.42),
    new THREE.MeshBasicMaterial({ color: 0xd8402a, transparent: true, opacity: 0, depthWrite: false }),
  )
  blush.position.set(0, (0.03 * BLONDIN.h) / 1.75, (0.01 * BLONDIN.h) / 1.75)
  blond.head.add(blush)
  // доски под мышкой у очереди, учебники в руках, магний и аппарат у фотографа
  const CMq = chessMats(k)
  const boardUnder = (d: Doll) => {
    const b = k.group(0.02, -0.12, 0.0, { parent: d.armL.c, rz: 90 })
    k.box(0.42, 0.03, 0.42, CMq.frame, 0, 0, 0.12, { parent: b, cast: false })
    return b
  }
  const underArm = ams.map(boardUnder)
  const bookM = k.mat('#5a6a7a', { rough: 0.8 })
  const books = [ams[2], ams[4], blond].map((d) => {
    const b = k.group(0, -0.05, 0.07, { parent: d.armR.c, rx: -40 })
    k.box(0.13, 0.02, 0.19, bookM, 0, 0, 0, { parent: b, cast: false })
    k.box(0.12, 0.022, 0.18, k.mat('#ece6d4', { rough: 0.9 }), 0.005, 0.001, 0, { parent: b, cast: false })
    return b
  })
  const flash = k.group(0, -0.04, 0.02, { parent: photo.armR.c })
  k.box(0.02, 0.02, 0.22, k.mat('#2a2622', { metal: 0.5, rough: 0.4 }), 0, 0, 0, { parent: flash, cast: false })
  k.box(0.16, 0.012, 0.05, k.mat('#8a8a86', { metal: 0.7, rough: 0.3 }), 0, 0.012, 0.1, { parent: flash, cast: false })
  const magnesium = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDisc('#fffaf0', 'kart-mg'), transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }))
  magnesium.scale.setScalar(0.4)
  magnesium.position.set(0, 0.05, 0.1)
  flash.add(magnesium)
  const camBox = k.group(0, -0.06, 0.04, { parent: photo.armL.c })
  k.box(0.14, 0.14, 0.2, k.mat('#1e1b18', { rough: 0.5 }), 0, 0, 0, { parent: camBox, cast: false })
  k.cyl(0.035, 0.04, 0.06, k.mat('#0e0d0c', { rough: 0.2, metal: 0.6 }), 0, 0.07, 0.1, { parent: camBox, rx: 90, cast: false })
  // стул под фотографом
  const stool = k.group(PHOTO[0], 0, PHOTO[1], { ry: PHOTO[2] })
  stamp(k, 'kart-bent', bentChairTpl(officeMats(k)), [{ x: 0, z: 0, turn: 0 }], stool)
  // зелёные носки? нет — листок с записью ходов у одноглазого
  const notes = k.group(0, -0.05, 0.05, { parent: odno.armR.c, rx: -60 })
  pinned(k, movesTex(), 0.14, 0.19, 0, 0, 0, { parent: notes })
  // ладья в руке у Остапа (украдена), фигуры для броска
  const rookInHand = new THREE.Mesh(pieceGeo('r'), CMq.black)
  rookInHand.scale.setScalar(0.05)
  rookInHand.position.set(0, -0.05, 0.03)
  ostap.armR.c.add(rookInHand)
  const thrown: THREE.Mesh[] = (['p', 'n', 'b', 'p', 'k'] as PieceKind[]).map((kind, i) => {
    const m = new THREE.Mesh(pieceGeo(kind), i % 2 ? CMq.white : CMq.black)
    m.scale.setScalar(0.05)
    m.visible = false
    m.castShadow = true
    k.root.add(m)
    return m
  })
  const flyBoard = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.03, 0.42), CMq.frame)
  flyBoard.visible = false
  k.root.add(flyBoard)
  // дальняя публика: сидящие в рядах, сидящие за досками, стоящие зрители
  const coats = ['#4a4a46', '#5a5448', '#6a6458', '#3e3a36', '#7a7268', '#e2dccb', '#4c4c46', '#8a8a72']
  const lectureSpots: [number, number, number?][] = []
  const busy = new Set([L_ODNO, L_BLOND, L_BRUNET, ...L_DOLLS].map(([r, s]) => r * 10 + s))
  ROWS.forEach((x, r) =>
    SEATS.forEach((z, s) => {
      if (busy.has(r * 10 + s) || (r * 7 + s * 3) % 5 === 0) return
      lectureSpots.push([x - 0.05, z, 1.55 + ((r + s) % 4) * 0.04])
    }),
  )
  // слитые фигурки смотрят в +Z своей группы: группу поворачиваем к доскам или к эстраде, места — в её осях
  const facing = (turn: number, spots: [number, number, number?][], y = 0, o: { arms?: number } = {}) => {
    const grp = k.group(0, y, 0, { ry: turn })
    const c = Math.cos(turn * D2R)
    const s = Math.sin(turn * D2R)
    const m = crowdMass(
      k,
      spots.map(([x, z, h]) => [x * c - z * s, x * s + z * c, h] as [number, number, number?]),
      { coats, parent: grp, arms: o.arms, hats: ['#2a2622', null, '#3a3630', '#d8cfb6', null, '#4a4038'] },
    )
    // красные платочки дальней толпы — в приглушённый цвет: красное в кадре оставим лозунгу и кругам
    const col = m.geometry.attributes.color as THREE.BufferAttribute
    // цвета в вершинах — линейные: красный #c8321f ≈ (0,58; 0,03; 0,01)
    for (let i = 0; i < col.count; i++) if (col.getX(i) > 0.35 && col.getY(i) < 0.12 && col.getZ(i) < 0.08) col.setXYZ(i, 0.16, 0.12, 0.09)
    return grp
  }
  const seated = facing(90, lectureSpots, -0.5)
  const sess = (side: number) => {
    const out: [number, number, number?][] = []
    PLAYERS.forEach((p, i) => {
      if (Math.floor(i / 10) !== side || i === B_ODNO || i === B_BRUNET || i === B_BLOND || B_DOLLS.includes(i)) return
      out.push([p.x, p.z, 1.6 + (i % 4) * 0.04])
    })
    return out
  }
  const seated2 = k.group()
  seated2.add(facing(90, sess(0), -0.5), facing(0, sess(1), -0.5), facing(-90, sess(2), -0.5))
  const standL: [number, number, number?][] = []
  const standR: [number, number, number?][] = []
  for (let i = 0; i < 8; i++) standL.push([LT - 1.3 - (i % 2) * 0.5, 0.6 - i * 0.62, 1.62 + (i % 3) * 0.05])
  for (let i = 0; i < 8; i++) standR.push([RT + 1.3 + (i % 2) * 0.4, 0.7 - i * 0.62, 1.6 + (i % 3) * 0.05])
  const standMass = k.group()
  standMass.add(facing(90, standL, 0, { arms: 5 }), facing(-90, standR, 0, { arms: 5 }))
  const queueMass = facing(180, [
    [-5.0, -2.25],
    [-5.05, -1.65],
    [-5.0, -1.0],
    [-5.1, -0.4],
    [-5.0, 0.2],
    [-5.4, 0.75],
  ])

  // ── состояние ──
  let ip = '?'
  let os = '?'
  let cr = '?'
  let hall = '?'
  let q = '?'
  let od = ''
  let ph = ''
  let lampOut = false
  let blushTo = 0
  let turnBrunet = false
  let clap = false
  let since = 0
  let clock = 0
  let movesOn = false
  let movesT = -1
  let game = ''
  let rookGone = false

  const seatDoll = (d: Doll, at: { x: number; z: number }, turn: number, pose: Pose = SIT) => {
    d.root.visible = true
    d.root.position.y = 0
    d.place(at.x, at.z, turn).set({ ...pose })
  }

  const applyCrowd = () => {
    const lecture = cr === 'lecture'
    const session = cr === 'session' || cr === 'close' || cr === 'panic'
    Hl.rows.visible = hall !== 'session'
    Hl.tables.visible = hall === 'session'
    seated.visible = lecture
    seated2.visible = session
    standMass.visible = session && cr !== 'panic'
    queueMass.visible = q === '1'
    const inQueue = q === '1'
    ams.forEach((d, i) => {
      underArm[i].visible = inQueue && i < QUEUE.length
      if (inQueue && i < QUEUE.length) {
        const [x, z, t] = QUEUE[i]
        d.root.visible = true
        d.place(x, z, t).set({ ...STAND, armL: [10, 4, 30, 0] })
        return
      }
      if (lecture) seatDoll(d, seatAt(L_DOLLS[i]), 90)
      else if (session) {
        const p = PLAYERS[B_DOLLS[i]]
        seatDoll(d, p, p.turn, PLAY)
      } else d.root.visible = false
    })
    const inHall = lecture || session
    odno.root.visible = inHall
    brunet.root.visible = inHall
    blond.root.visible = inHall
    photo.root.visible = (lecture || session) && ph !== 'out'
    if (lecture) {
      seatDoll(odno, seatAt(L_ODNO), 90)
      seatDoll(brunet, seatAt(L_BRUNET), 90)
      seatDoll(blond, seatAt(L_BLOND), 90)
    } else if (session) {
      seatDoll(odno, PLAYERS[B_ODNO], 90, PLAY)
      seatDoll(brunet, PLAYERS[B_BRUNET], 0, PLAY)
      seatDoll(blond, PLAYERS[B_BLOND], 0, PLAY)
    }
    books.forEach((b) => (b.visible = session && cr !== 'panic'))
    stool.visible = photo.root.visible
    if (photo.root.visible) {
      const up = ph === 'up'
      photo.root.position.y = up ? 0.47 : 0
      photo.place(PHOTO[0] + (up ? 0 : 0.5), PHOTO[1] + (up ? 0 : 0.15), PHOTO[2]).set({ ...STAND, armR: up ? [168, 12, 20, 0] : ARMS.down, armL: up ? [70, -10, 70, -10] : [40, -10, 70, -10] })
      flash.visible = camBox.visible = true
    }
    if (cr === 'close') {
      // толпа тесно сомкнулась вокруг играющих: любители-куклы встали у первой доски
      const behind: [number, number][] = [
        [LT - 1.35, 0.35],
        [LT - 1.05, -0.35],
        [LT - 1.8, -0.05],
        [LT + 1.4, 0.2],
        [LT + 1.8, -0.4],
      ]
      ams.slice(0, 5).forEach((d, i) => {
        d.root.visible = true
        const [x, z] = behind[i]
        d.place(x, z, turnTo(x, z, LT, 0.85)).set({ ...STAND, head: [0, 14, 0] })
      })
      brunet.place(LT - 1.6, 0.85, 90).set({ ...STAND, head: [0, 10, 0] })
      blond.place(LT + 1.15, 0.75, -90).set({ ...STAND, head: [0, 10, 0] })
    }
  }

  const setIpp = (v: string) => {
    if (v === ip) return
    ip = v
    ipp.root.visible = v !== ''
    Hl.basket.visible = true
    switch (v) {
      case 'leave':
        ipp.place(CASHIER[0], CASHIER[1] + 0.3, 0).set({ ...STAND })
        void ipp.walkTo(-8.05, -3.6, 1.0).then(() => ipp.walkTo(LX0 + 0.3, STREET_DOOR, 1.0))
        break
      case 'sell':
        ipp.place(CASHIER[0], CASHIER[1], 90).set({ ...SIT, bow: 10, armR: [60, -8, 60, -20], armL: [50, -10, 70, -30] })
        break
      case 'count':
        ipp.place(CASHIER[0], CASHIER[1], 90).set({ ...SIT, bow: 18, armR: [50, -20, 90, -40], armL: [50, -20, 90, -40], head: [0, 24, 0] })
        break
      default:
        ipp.place(CASHIER[0], CASHIER[1], 90).set({ ...SIT, bow: 12, armL: [30, -16, 60, -30], armR: [30, -16, 60, -30], head: [0, 14, 8] })
    }
  }

  const setOstap = (v: string) => {
    if (v === os) return
    os = v
    since = clock
    ostap.root.visible = v !== ''
    seatLegs(ostap, 0)
    switch (v) {
      case 'window':
        // у окошечка, чуть в стороне от корзиночки
        ostap.place(BOOTH.x1 + 0.8, WIN.z + 0.42, -70).set({ ...STAND, bow: 6, armR: [30, -12, 40, -10], armL: ARMS.back })
        break
      case 'booth':
        ostap.place(-8.0, -4.55, 120).set({ ...STAND, armL: ARMS.back, armR: [30, -10, 40, 0], bow: 6 })
        break
      case 'door':
        ostap.place(PX - 0.6, HALL_DOOR, 90).set({ ...STAND })
        void ostap.walkTo(PX + 1.6, HALL_DOOR + 0.2, 1.0)
        break
      case 'bow':
        ostap.place(STAGE.x0 - 0.7, -1.0, -90).set({ ...STAND, bow: 26, armL: [70, 20, 10, 0], armR: [70, 20, 10, 0], head: [0, 12, 0] })
        break
      case 'stage':
      case 'point':
        ostap.root.position.y = STAGE.h
        ostap.place(6.3, -2.4, -90).set({ ...STAND })
        break
      case 'walk':
      case 'stroll':
      case 'wave':
        ostap.place(GM[0].x, GM[0].z, -90).set({ ...STAND })
        break
      case 'board1':
      case 'throw':
        ostap.place(GM[B_ODNO].x, GM[B_ODNO].z - 0.1, -100).set({ ...STAND, bow: 12, armR: [40, -10, 50, -10] })
        break
      case 'flee':
        ostap.place(GM[B_ODNO].x, GM[B_ODNO].z, -60).set({ ...STAND })
        void ostap.walkTo(PX + 0.4, HALL_DOOR, 3.2)
        break
    }
    if (v !== 'stage' && v !== 'point') ostap.root.position.y = 0
  }

  const setOdno = (v: string) => {
    od = v
  }

  k.flagHooks.push((f: Flags) => {
    const nh = f.hall ?? ''
    const nc = f.crowd ?? ''
    const nq = f.queue ?? ''
    const nph = f.photo ?? ''
    if (nh !== hall || nc !== cr || nq !== q || nph !== ph) {
      hall = nh
      cr = nc
      q = nq
      ph = nph
      since = clock
      applyCrowd()
    }
    setIpp(f.ipp ?? '')
    setOstap(f.ostap ?? '')
    setOdno(f.odno ?? '')
    blushTo = f.blond === 'blush' ? 0.45 : 0
    turnBrunet = f.turn === 'brunet'
    clap = f.clap === '1'
    const mv = f.moves === 'e4'
    if (mv !== movesOn) {
      movesOn = mv
      movesT = mv ? clock : -1
      if (!mv) CS.reset()
      // первая доска — одноглазого: «передвинул королевскую пешку с клетки e2 на клетку e4»
      else CS.move(B_ODNO, 4, 1, 4, 3)
    }
    const g = f.game ?? ''
    const rg = f.rook === 'gone'
    if (g !== game || rg !== rookGone) {
      game = g
      rookGone = rg
      // ход партий: e2-e4 везде, дальше жертвы и поражения
      CS.reset()
      for (let b = 0; b < BOARDS.length; b++) {
        CS.move(b, 4, 1, 4, 3)
        if (g) {
          CS.move(b, 4, 6, 4, 4)
          CS.thin(b, b === B_ODNO ? 0.75 : 0.45)
        }
      }
      if (g === 'mid' || g === '') CS.take(B_BRUNET, 3, 0)
      const lost = g === 'lost1' ? 1 : g === 'lost11' ? 11 : g === 'lost29' ? 29 : 0
      // проигранные партии: первой — брюнету, потом по кругу, кроме первой доски
      const order = [B_BRUNET, ...Array.from({ length: 30 }, (_, i) => i).filter((i) => i !== B_BRUNET && i !== B_ODNO)]
      order.slice(0, lost).forEach((b) => CS.kingDown(b))
      if (rg) CS.take(B_ODNO, 0, 7)
      if (!g && !mv) CS.reset()
    }
    lampOut = f.lamp === 'out'
  })

  // эффекты: горсть фигур — в голову одноглазого; доска — в лампу
  const from = new THREE.Vector3()
  const to = new THREE.Vector3()
  k.fx('throw', 0.9, (p) => {
    ostap.armR.c.getWorldPosition(from)
    odno.head.getWorldPosition(to)
    thrown.forEach((m, i) => {
      const t = clamp01(p * 1.3 - i * 0.07)
      m.visible = t > 0 && t < 1
      m.position.lerpVectors(from, to, t)
      m.position.y += Math.sin(t * Math.PI) * 0.35
      m.rotation.set(t * 9 + i, t * 7, t * 5)
    })
    if (p > 0.5) odno.v.bow = -18 + Math.sin(p * 20) * 6
  })
  k.fx('lamp', 1.4, (p) => {
    const a = new THREE.Vector3(GM[B_ODNO].x, 1.3, GM[B_ODNO].z)
    const b = new THREE.Vector3(...LAMP)
    const t = clamp01(p / 0.35)
    flyBoard.visible = p < 0.36
    flyBoard.position.lerpVectors(a, b, t)
    flyBoard.position.y += Math.sin(t * Math.PI) * 0.5
    flyBoard.rotation.set(t * 8, t * 3, t * 5)
    const s = clamp01((p - 0.33) / 0.67)
    for (const sh of Hl.shards) {
      const v = sh.userData.v as V3
      sh.position.set(LAMP[0] + v[0] * s, LAMP[1] + v[1] * s - 4.9 * s * s * 1.2, LAMP[2] + v[2] * s)
      sh.position.y = Math.max(0.02, sh.position.y)
      sh.material.opacity = p > 0.33 ? 0.9 * (1 - s * 0.6) : 0
    }
    Hl.lampGroup.rotation.z = p > 0.33 ? Math.sin(p * 30) * 0.3 * (1 - s) : 0
  })

  // кадры говорящих
  const hp = new THREE.Vector3()
  const yawOf = (d: Doll) => {
    let a = d.v.turn ?? 0
    while (a > 180) a -= 360
    while (a < -180) a += 360
    return a
  }
  const frame = (d: Doll, id: string, o: { w?: number; h?: number; dy?: number; yaw?: number; k?: number } = {}) => {
    if (!d.root.visible) return
    d.head.getWorldPosition(hp)
    const v = views[id]
    v.at = [hp.x, hp.y - (o.dy ?? 0.3), hp.z]
    v.w = o.w ?? 2.4
    v.h = o.h ?? 2.0
    v.yaw = o.yaw ?? Math.max(-55, Math.min(55, yawOf(d) * (o.k ?? 0.6)))
    v.pitch = 6
  }
  const eyeP = new THREE.Vector3()
  // путь гроссмейстера вдоль досок: от первой к тридцатой
  const walkPath = GM.map((g) => [g.x, g.z] as [number, number])
  const walkAt = (u: number): { x: number; z: number; turn: number; board: number } => {
    const n = walkPath.length
    const f = ((u % n) + n) % n
    const i = Math.floor(f)
    const j = Math.min(n - 1, i + 1)
    const t = smooth((f - i) * 1.6 - 0.3)
    const [ax, az] = walkPath[i]
    const [bx, bz] = walkPath[j]
    return { x: ax + (bx - ax) * t, z: az + (bz - az) * t, turn: GM[i].turn, board: i }
  }

  const fillTo = new THREE.Vector3()
  let fillInit = false
  k.anim((t, dt) => {
    clock = t
    // рассеянный свет: вечером — в вестибюле, пока там Остап и касса; в зале светит лампа
    const tm = (Hl.fill.userData.time as string | undefined) ?? 'day'
    const lobbyLit = tm === 'evening' && ostap.root.position.x < PX
    fillTo.set(...(lobbyLit ? FILL_LOBBY : FILL_HALL))
    const fi = tm === 'day' ? 12 : tm === 'evening' ? (lobbyLit ? 7.5 : 3.2) : 2.2
    if (!fillInit) {
      Hl.fill.position.copy(fillTo)
      Hl.fill.intensity = fi
      fillInit = true
    }
    Hl.fill.position.lerp(fillTo, Math.min(1, dt * 2))
    Hl.fill.intensity += (fi - Hl.fill.intensity) * Math.min(1, dt * 2)
    Hl.fill.color.set(tm === 'dark' ? '#8aa4d0' : lobbyLit ? '#ffdcb0' : '#f2ead8')
    // лампа: горит вечером, пока не разбита
    const lit = Hl.lampLight.userData.lit as boolean
    const on = lit && !lampOut
    Hl.lampLight.intensity += ((on ? 11 + Math.sin(t * 9) * 0.4 : 0) - Hl.lampLight.intensity) * Math.min(1, dt * 8)
    Hl.lampFlame.visible = Hl.lampGlass.visible = on
    Hl.basket.visible = !(ip === 'count')
    // кассир
    if (ip === 'sell') {
      ipp.v.armR0 = 60 + Math.sin(t * 5) * 18
      ipp.v.headY = Math.sin(t * 2) * 12
      if (Math.sin(t * 2.4) > 0.6) ipp.say(0.3)
    } else if (ip === 'sit' || ip === '') {
      ipp.v.headZ = 8 + Math.sin(t * 0.4) * 4
      ipp.sway = 0.3
    } else if (ip === 'count') ipp.v.armR2 = 90 + Math.sin(t * 6) * 15
    // Остап
    if (os === 'stage' || os === 'point') {
      const point = os === 'point'
      ostap.v.armR0 = point ? 92 : 60 + Math.sin(t * 2.1) * 30
      ostap.v.armR1 = point ? 0 : -10 + Math.sin(t * 1.4) * 14
      ostap.v.armR2 = point ? 6 : 40 + Math.sin(t * 2.7) * 25
      ostap.v.armL0 = 30 + Math.sin(t * 1.7) * 20
      ostap.v.headY = point ? 0 : Math.sin(t * 0.5) * 30
      if (point) ostap.v.turn = turnBrunet ? turnTo(6.3, -2.4, ROWS[L_BRUNET[0]], SEATS[L_BRUNET[1]]) : turnTo(6.3, -2.4, ROWS[L_BLOND[0]], SEATS[L_BLOND[1]])
    }
    if (os === 'bow') ostap.v.bow = 20 + Math.sin(t * 2.2) * 8
    if (os === 'walk' || os === 'stroll') {
      // идёт вдоль досок, у каждой — переставляет фигуру
      const speed = os === 'walk' ? 0.55 : 0.3
      const w = walkAt((t - since) * speed)
      ostap.root.position.x = w.x
      ostap.root.position.z = w.z
      ostap.v.turn = w.turn
      const reach = Math.max(0, Math.sin(((t - since) * speed % 1) * Math.PI * 2))
      ostap.v.armR0 = 20 + reach * 45
      ostap.v.armR2 = 50 - reach * 30
      ostap.v.bow = reach * 18
      if (movesOn && movesT >= 0) {
        // на досках, мимо которых прошёл, — e2-e4
        for (let b = 0; b <= Math.min(29, w.board); b++) CS.move(b, 4, 1, 4, 3, b === w.board ? clamp01(reach * 1.5) : 1)
      }
    }
    if (os === 'wave') {
      ostap.v.turn = turnTo(ostap.root.position.x, ostap.root.position.z, PHOTO[0], PHOTO[1])
      ostap.v.armR0 = 120 + Math.sin(t * 12) * 40
      ostap.v.armL0 = 110 + Math.sin(t * 12 + 1) * 40
      ostap.v.armR1 = 30
      ostap.v.armL1 = 30
    }
    if (os === 'board1' && rookGone) ostap.v.armR0 = 10
    if (os === 'throw') {
      ostap.v.armR0 = 100 + Math.sin(t * 3) * 10
      ostap.v.armR1 = 30
    }
    rookInHand.visible = rookGone && (os === 'board1' || os === 'stroll')
    notes.visible = cr === 'session' || cr === 'close'
    // одноглазый
    eye.wide(od === 'stare' || od === 'shout' ? 0.6 : 0)
    eye.shine(lampOut ? 0.6 : 0)
    if (od === 'ears') {
      odno.v.armL0 = odno.v.armR0 = 150
      odno.v.armL1 = odno.v.armR1 = 40
      odno.v.armL2 = odno.v.armR2 = 120
      odno.v.headX = 18 + Math.sin(t * 1.2) * 4
    } else if (od === 'stare') {
      odno.v.headY = turnTo(odno.root.position.x, odno.root.position.z, ostap.root.position.x, ostap.root.position.z) - (odno.v.turn ?? 0)
      odno.v.headX = 24
    } else if (od === 'shout') {
      odno.v.armR0 = 100 + Math.sin(t * 7) * 30
      odno.v.armR2 = 30
      odno.v.headX = -10
    } else if (od === 'hit') {
      odno.v.armL0 = odno.v.armR0 = 150
      odno.v.armL2 = odno.v.armR2 = 130
      odno.v.bow = -14
    }
    // зал: аплодисменты, все оборачиваются на брюнета, блондин краснеет
    const audience = [...ams, odno, blond]
    if (clap)
      audience.forEach((d, i) => {
        const c = Math.sin(t * 16 + i * 1.3)
        d.v.armL0 = d.v.armR0 = 52
        d.v.armL2 = d.v.armR2 = 70
        d.v.armL1 = d.v.armR1 = c > 0 ? -18 : -4
      })
    if (cr === 'lecture' && !clap)
      audience.forEach((d) => {
        const target = turnBrunet && d !== brunet ? turnTo(d.root.position.x, d.root.position.z, brunet.root.position.x, brunet.root.position.z) - 90 : 0
        d.v.headY += (Math.max(-100, Math.min(100, target)) - d.v.headY) * Math.min(1, dt * 4)
      })
    const bm = blush.material as THREE.MeshBasicMaterial
    bm.opacity += (blushTo - bm.opacity) * Math.min(1, dt * 2)
    blush.visible = bm.opacity > 0.01
    if (blushTo > 0) blond.v.headX = 22
    // сеанс: любители хватаются за волосы, листают учебники
    if (cr === 'session') {
      ;[...ams, brunet, blond].forEach((d, i) => {
        if (i % 3 === 0 && movesOn) {
          d.v.armL0 = 150
          d.v.armL2 = 140
          d.v.armL1 = 30
        }
        d.v.headY = Math.sin(t * 0.5 + i) * 10
      })
      if (od === '' || od === 'play') odno.v.headX = 20 + Math.sin(t * 0.7) * 4
    }
    if (cr === 'panic')
      [...ams, brunet, blond].forEach((d, i) => {
        d.root.rotation.z = Math.sin(t * 2 + i) * 0.4
        d.root.position.x += Math.sin(t * 3 + i) * dt * 0.6
      })
    else [...ams, brunet, blond].forEach((d) => (d.root.rotation.z = 0))
    // фотограф: магний вот-вот вспыхнет
    const mg = magnesium.material
    mg.opacity = ph === 'up' ? 0.35 + Math.max(0, Math.sin(t * 3)) * 0.3 : 0
    if (ph === 'up') photo.v.headY = Math.sin(t * 0.8) * 10
    // кадры
    const inLobby = ostap.root.position.x < PX
    frame(ostap, 'ostap', os === 'stage' || os === 'point' ? { w: 2.6, h: 2.2, k: 0.5 } : inLobby ? { w: 2.6, h: 2.2, yaw: 14 } : { w: 2.8, h: 2.4 })
    if (!inLobby && os !== 'stage' && os !== 'point' && (cr === 'session' || cr === 'close')) views.ostap.pitch = 24
    frame(ipp, 'ipp', ip === 'leave' ? { w: 2.4, h: 2.0, yaw: 0 } : { w: 2.2, h: 1.9, yaw: -12, dy: 0.25 })
    frame(odno, 'odnoglazy', cr === 'lecture' ? { w: 2.2, h: 1.9, yaw: 34 } : { w: 2.2, h: 1.9, yaw: 42 })
    frame(brunet, 'brunet', cr === 'lecture' ? { w: 2.0, h: 1.8, yaw: 50 } : { w: 2.0, h: 1.8, yaw: 0 })
    frame(blond, 'blond', cr === 'lecture' ? { w: 1.6, h: 1.4, yaw: 50, dy: 0.15 } : { w: 1.8, h: 1.6, yaw: 0 })
    eye.eye.getWorldPosition(eyeP)
    views.eye.at = [eyeP.x, eyeP.y - 0.03, eyeP.z]
    ostap.root.updateMatrixWorld()
    const sv = views.shoes
    sv.at = [ostap.root.position.x, ostap.root.position.y + 0.25, ostap.root.position.z]
  })
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  // июньский день: свет из окон и с улицы
  day: {
    sky: ['#8aa0b0', '#c8ccc4', '#e8e0cc'],
    sun: { dir: [-0.4, 0.7, 0.55], color: '#fff0d6', power: 2.2 },
    hemi: { sky: '#ece6d6', ground: '#7a6a52', power: 1.7 },
    fog: { color: '#d8ccb0', density: 0.003 },
    exposure: 1.18,
    sat: 0.4,
    ink: '#1e160e',
    paper: '#f0e2c4',
    vignette: 0.5,
  },
  // шесть вечера и дальше: горит лампа, за окнами смеркается
  evening: {
    sky: ['#2a3444', '#5a6070', '#8a7a6a'],
    sun: { dir: [0.5, 0.35, 0.6], color: '#ffc890', power: 0.7 },
    hemi: { sky: '#8a8070', ground: '#3a2c20', power: 0.75 },
    fog: { color: '#2a2420', density: 0.003 },
    exposure: 1.35,
    sat: 0.46,
    lit: true,
    ink: '#120c08',
    paper: '#f0dcb8',
    vignette: 0.6,
  },
  // лампа разбита: темнота, лунный свет из окон
  dark: {
    sky: ['#04060c', '#0a1220', '#18243a'],
    sun: { dir: [-0.3, 0.6, -0.7], color: '#8aa0c8', power: 0.5 },
    hemi: { sky: '#3a4660', ground: '#0a0a10', power: 0.32 },
    fog: { color: '#05070c', density: 0.004 },
    exposure: 1.6,
    sat: 0.3,
    lit: true,
    ink: '#05060a',
    paper: '#c8d0dc',
    vignette: 0.75,
  },
}

// ───────────── виды ─────────────

const views: Record<string, View3D> = {
  wide: { at: [1.9, 1.6, -2.2], w: 10.6, h: 8.6, pitch: 14 },
  lobby: { at: [-6.5, 1.5, -2.6], w: 4.8, h: 4.3, yaw: -6, pitch: 6 },
  booth: { at: [-7.4, 1.3, -5.0], w: 2.8, h: 2.5, yaw: -10, pitch: 6 },
  basket: { at: [BOOTH.x1 + 0.13, WIN.y + 0.03, WIN.z + 0.08], w: 0.8, h: 0.7, yaw: 8, pitch: 32 },
  window: { at: [BOOTH.x1 + 0.1, 1.3, WIN.z], w: 2.2, h: 1.8, yaw: 24, pitch: 4 },
  queue: { at: [-6.0, 1.3, -3.4], w: 4.6, h: 4.1, yaw: -8, pitch: 8 },
  afisha: { at: [-6.0, 1.75, ZB], w: 1.1, h: 1.1, pitch: 0 },
  door: { at: [PX + 0.6, 1.3, HALL_DOOR], w: 3.8, h: 3.4, yaw: 28, pitch: 6 },
  hall: { at: [2.6, 1.6, -2.4], w: 9.6, h: 8.4, pitch: 14 },
  flags: { at: [1.6, 2.6, -2.4], w: 8, h: 7.2, pitch: -6 },
  slogan: { at: [1.4, 3.05, ZB], w: 5.8, h: 5.2, pitch: 0 },
  stage: { at: [6.4, 1.7, -2.4], w: 4.2, h: 3.8, yaw: -26, pitch: 6 },
  rows: { at: [2.4, 1.0, -2.9], w: 6.2, h: 5.6, yaw: -32, pitch: 16 },
  books: { at: [PLAYERS[11].x + 0.4, 1.0, PLAYERS[11].z + 0.4], w: 2.6, h: 1.9, pitch: 18 },
  session: { at: [1.5, 1.0, -1.9], w: 9.6, h: 8.6, pitch: 24 },
  board1: { at: [BOARDS[B_ODNO].x - 0.15, 0.95, BOARDS[B_ODNO].z], w: 1.6, h: 1.25, yaw: -18, pitch: 26 },
  boards: { at: [LT, 0.85, -1.6], w: 3.6, h: 2.6, yaw: 40, pitch: 22 },
  notes: { at: [PLAYERS[B_ODNO].x + 0.15, 1.05, PLAYERS[B_ODNO].z + 0.1], w: 0.8, h: 0.7, yaw: 30, pitch: 20 },
  photo: { at: [PHOTO[0], 2.0, PHOTO[1]], w: 2.8, h: 2.6, yaw: -20, pitch: 6 },
  lamp: { at: [LAMP[0], LAMP[1] - 0.2, LAMP[2]], w: 2.4, h: 2.2, pitch: -6 },
  close: { at: [LT - 0.4, 1.3, 0.5], w: 3.8, h: 3.4, yaw: 20, pitch: 10 },
  dark: { at: [-0.5, 1.4, -1.0], w: 9, h: 8, pitch: 8 },
  // живые: говорящие, глаз одноглазого, обувь гроссмейстера
  ostap: { at: [-6.0, 1.3, -5.0], w: 2.4, h: 2.0, pitch: 6 },
  ipp: { at: [CASHIER[0], 1.2, CASHIER[1]], w: 2.2, h: 1.9, yaw: 30, pitch: 6 },
  odnoglazy: { at: [PLAYERS[B_ODNO].x, 1.15, PLAYERS[B_ODNO].z], w: 2.2, h: 1.9, yaw: 40, pitch: 6 },
  brunet: { at: [PLAYERS[B_BRUNET].x, 1.15, PLAYERS[B_BRUNET].z], w: 2.0, h: 1.8, pitch: 6 },
  blond: { at: [PLAYERS[B_BLOND].x, 1.15, PLAYERS[B_BLOND].z], w: 1.8, h: 1.6, pitch: 6 },
  vasyuk: { at: [LT - 1.1, 1.3, -0.8], w: 4.4, h: 3.0, yaw: 30, pitch: 8 },
  eye: { at: [PLAYERS[B_ODNO].x, 1.3, PLAYERS[B_ODNO].z], w: 0.55, h: 0.48, yaw: 70, pitch: 6 },
  shoes: { at: [6.3, 0.85, -2.4], w: 1.1, h: 0.9, yaw: -40, pitch: 12 },
}

export const kartonazhnik3d: Scene3D = {
  id: 'kartonazhnik',
  title: 'Клуб «Картонажник»',
  fov: 30,
  shadow: { center: [0, 1.4, -2.4], size: 9.5 },
  cast: [OSTAP_DANDY, IPPOLIT_REGROWN, ODNOGLAZY, BRYUNET, BLONDIN, FOTOLYUBITEL, V_STARIK, V_PAREN, V_KONTORSHCHIK, V_TOLSTYAK, V_UCHITEL, V_KOMSOMOLETS, V_SCHETOVOD, V_LODOCHNIK],
  defaultTime: 'day',
  times,
  liveViews: true,
  build(k) {
    const Hl = building(k)
    const CS = new ChessSet(k, BOARDS, chessMats(k), { sq: 0.048, parent: Hl.tables })
    people(k, Hl, CS, kartonazhnik3d.views)
    k.timed.push((time) => {
      Hl.lampLight.userData.lit = time === 'evening' || time === 'dark'
      for (const w of Hl.wins) {
        w.day.visible = time === 'day'
        w.night.visible = time !== 'day'
      }
    })
    // два точечных источника, как в шахсекции (лампа и рассеянный), — шейдеры общие, сцена проявляется быстрее;
    // рассеянный свет переставляет анимация (см. Hall.fill)
    k.timed.push((time) => {
      Hl.fill.userData.time = time
    })
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(kartonazhnik3d.hotspots)) k.ball(0.02, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
  },
  views,
  hotspots: {
    basket: [BOOTH.x1 + 0.13, WIN.y + 0.05, WIN.z + 0.08],
    afisha: [-6.0, 1.8, ZB + 0.06],
    slogan: [1.4, 3.05, ZB + 0.07],
    shoes: [6.3, STAGE.h + 0.08, -2.25],
    books: [PLAYERS[11].x + 0.05, 0.95, PLAYERS[11].z + 0.2],
    notes: [PLAYERS[B_ODNO].x + 0.2, 1.0, PLAYERS[B_ODNO].z + 0.12],
  },
}
