// Дом вдовы Грицацуевой, Старгород, улица Плеханова, 15 — в объёме.
// Глава XII: ордер «на один стул — т. Грицацуеву, в Старгороде, по улице Плеханова, 15»; Ипполит Матвеевич
// вспоминает визит: «когда вы разговаривали с госпожой Грицацуевой о наводнении, я сел на наш стул, и, честное слово,
// я чувствовал под собой что-то твердое». Глава XIV: «Чертог вдовы Грицацуевой сиял. Во главе свадебного стола
// сидел марьяжный король»; «Ипполит Матвеевич снова сидел на заветном стуле»; «задержался в передней»;
// «Вдовица спит и видит сон»; «А стул я захватил в столовой». Вдова «торговала бакалеей» — при доме лавчонка.
//
// Два участка (далеко друг от друга по X), зритель всюду смотрит из +Z в −Z:
// 1. ДОМ В РАЗРЕЗЕ (x ≈ −6,4…6,4) — кукольный домик без передней стены, на каменном полуподвале, сверху — чердак:
//    слева — передняя: вешалка с пушистой шалью, сундук, обитый жестью, зеркальце, рукомойник, дверь на крыльцо;
//    посередине — столовая: стол под клеёнкой (флаг table=wedding — свадебный стол под белой скатертью с закусками,
//    бутылками и пирогом), гамбсовский стул у стола — «наш стул», буфет с посудой, этажерка с граммофоном, фикус,
//    герань на подоконниках, портрет покойного Грицацуева, «инвалида империалистической войны», с траурной лентой,
//    ходики, висячая лампа с красным абажуром, красный угол с иконой и лампадкой и железная печка-«буржуйка»
//    с трубой в стену («если гражданин Грицацуев не растапливал им буржуйку»);
//    справа — спальня: высокая кровать с горой подушек под кружевной накидкой, комод с зеркалом, сундук.
// 2. УЛИЦА ПЛЕХАНОВА (x ≈ 22…46): деревянный дом с резными наличниками и ставнями, лавочка «Бакалея» с крылечком,
//    номер «15» и табличка «УЛ. ПЛЕХАНОВА», ворота с калиткой и лавочкой, деревянные мостки, береза, соседние дома.
//
// Время: day (по умолчанию), evening — горит лампа под красным абажуром, светятся окна («Чертог… сиял»),
// night — ночь (лампадка теплится), dawn — рассвет (гл. XIV: Остап уносит стул в пять часов утра).
// Флаги:
//   ostap = talk | sit | head | toast | hall | steal — Остап (франт: малиновые башмаки, кремовая кепка):
//           толкует с вдовой посреди столовой (гл. XII) / сидит у стола / во главе свадебного стола / встал с рюмкой —
//           «речи, спичи и тосты» / в передней с Ипполитом Матвеевичем / ночью уносит стул (гл. XIV)
//   widow = listen | sit | bride | sleep — вдова в пушистой шали: слушает / сидит / рядом с Остапом во главе стола /
//           спит в спальне («Вдовица спит и видит сон»)
//   ipp   = chair | bounce | hall — сидит на гамбсовском стуле / подпрыгивает на нём («чтобы почувствовать твердое») /
//           в передней («Так вы не тяните. Они там»)
//   table = wedding — свадебный стол; guests=1 — гости за столом («Гости шумели»)
//   chair = gone — стула в столовой нет (унесён); note=1 — записка «Твой Суслик» на столе
//   out   = ostap | pair — на мостках у калитки: Остап (со стулом в руках при chair=gone) / оба концессионера;
//           перекрывает ostap и ipp
// Гл. XIV: ipp = gorko («неистово начинал кричать «горько»»); drunk=1 — Остап «элегантен и пьян» (покачивается);
//   guests = go — гости встают и уходят через переднюю («гости стали расходиться»); при guests — ещё кум с кумой;
//   rest14=1 — на заре Остап сидит на гамбсовском стуле на мостках у калитки («отдыхал на стуле по пути»).
//   Виды гл. XIV: note (записка «Твой Суслик» на столе), rest14; предмет note.
// Гл. XIX (свои куклы — вдова и три соседки):
//   w19  = sov | light | paper | gloom | rise | gate | wait | night | love — совет за столом / «разглядывали ее на свет» /
//          над тремя номерами газеты / «Чело вдовы омрачалось» / встала («радикальные меры») / у ворот, рука козырьком
//          («Горизонт оставался чистым») / ждёт / ночью смотрит в небо / руки к сердцу («а вдова все любила его»)
//   nb19 = sov | light | bench — соседки за столом / вокруг вдовы у окна / на лавочке у ворот («Соседки судачили»)
//   gaz19=1 — три номера «Старгородской правды» с обведённым объявлением; m19=1 при chair=gone — следы стула на полу.
//   # fx: raketa — «муж мелькнул, как ракета». Виды: sov19, svet19, zapiska, propazha, gazety19, vorota19, gorizont19,
//   lavka19, raketa19. Предметы: zapiska, propazha, gazety.
// Гл. XXVII (свои куклы — вдова, Варфоломеич, Остап видения; они, запасы и видение строятся, когда сцене впервые
// приходят флаги главы: m27=1):
//   zap27=1 — запасы «по меньшей мере на четыре месяца»: мешки муки под оконцем передней, кули по полу, ящики, сахар
//   w27  = stock | sad (в столовой: «снова загрустила») | run (бежит по мосткам и голосит) | in | heart («Тяжелое копыто
//          предчувствия…») | oh | fall («упала на мешки с мукой») | wail | up | ask | attack («Попирая ногами кули…») |
//          stand | faint | listen | pay | cry;  flour27=1 — «замарана мукой» (кукла бледнеет)
//   v27  = wait (сидит на мешке: «два часа жду») | rise | talk | sweet | dry | lower | back | read (две вырезки в руках) |
//          take | go | gate (уходит по мосткам) — Варфоломеич («вертлявый старичок»)
//   vis27=1 — видение (время vision): площадь Свердлова, Остап навзничь, огнедышащая лошадь извозчика № 8974;
//   # fx: kopyto — удар копытом. Виды: zapasy27, begom27, zhdet27, meshki27, kuli27, vyrezki27, dengi27, loshad27,
//   ushel27; говорящий korob. Предметы: zapasy, vyrezki.
// Говорящие: ostap, ipp, gritsa — вдова под тем же id, что в гл. X (виды следуют за куклами).
// Предметы: chair, portrait, stove, plate, shop.
// Виды: дом — wide, room, chair, table, hall, bedroom, portrait, stove, icon, buffet; улица — house, street, gate,
// shop, plate; говорящие — ostap, ipp, gritsa.

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Doll, type Pose } from '../../../src/stage3d/doll'
import { fence, roof, tree, windowUnit, type Kit, type V3 } from '../../../src/stage3d/kit'
import { canvasTex, chintz, planks, plaster, roofTin, signTex, softDisc, speckle, stains, wallpaper } from '../../../src/stage3d/textures'
import { GRITSA, IPPOLIT_BALD, KOROB, OSTAP_DANDY, OSTAP_VEST } from './cast'
import { beast, type Beast } from '../../../src/stage3d/beast'
import { Actor as Actor27, Stage as Stage27 } from './parts/acts'
import { CAB_HORSE } from './parts/cab'
import { dollMaterial } from '../../../src/stage3d/doll'
import { GUESTS } from './cast/ch12'
import { WEDDING_MORE } from './cast/ch14'
import { SOSEDKI } from './cast/ch19'
import { gazetaTex } from './parts/gazeta'
import { cat, catIdle } from './parts/critters'
import { picture, room, wallX, wallZ } from './parts/cutaway'
import { gambsChair } from './parts/gambs'
import { bentChairTpl, officeMats, stamp } from './parts/office'
import { drape, rect, rod, soft } from './parts/shapes'
import { board, cameraRig, clamp, Cue, inHand, plate, plateTex, woodHouse } from './parts/town'

const D2R = Math.PI / 180
const RED = '#c8321f'

// ───────────── размеры ─────────────

/** Высота комнат, пол на полуподвале, наружные стены, перегородки. */
const H = 2.85
const FL = 0.55
const T = 0.32
const TI = 0.12
const X0 = -6.4
const XH = -3.0
const XB = 2.6
const X1 = 6.4
const ZB = -3.3
const ZF = 1.2
/** Окна задней стены: в столовой два, в спальне одно, в передней — оконце. */
const WINS = [
  { x: -1.1, w: 1.0 },
  { x: 1.0, w: 1.0 },
  { x: 4.6, w: 1.0 },
  { x: -4.8, w: 0.7 },
]
const WIN_Y = FL + 0.85
const WIN_H = 1.3
/** Стол столовой и «наш стул» у его левого края. */
const TABLE: V3 = [0.15, FL, -1.15]
const CHAIR: V3 = [-1.0, FL, -1.05]
/** Улица: дом № 15. */
const SX = 34
const HOUSE = { x0: SX - 6.2, w: 10.4 }
const GATE_X = SX + 5.4

// ───────────── фактуры ─────────────

/** Портрет покойного: инвалид империалистической войны в гимнастёрке и фуражке, с Георгием на груди. */
function portraitTex(): THREE.CanvasTexture {
  return canvasTex('gr-portrait', 192, 256, (ctx, w, h, rnd) => {
    const g = ctx.createRadialGradient(w / 2, h * 0.45, 10, w / 2, h / 2, w * 0.8)
    g.addColorStop(0, '#d8ccb0')
    g.addColorStop(1, '#8a7a5e')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#3e3a30'
    ctx.beginPath()
    ctx.moveTo(w * 0.12, h)
    ctx.quadraticCurveTo(w * 0.15, h * 0.58, w / 2, h * 0.56)
    ctx.quadraticCurveTo(w * 0.85, h * 0.58, w * 0.88, h)
    ctx.fill()
    ctx.fillStyle = '#c8b090'
    ctx.beginPath()
    ctx.ellipse(w / 2, h * 0.38, w * 0.15, h * 0.13, 0, 0, Math.PI * 2)
    ctx.fill()
    // фуражка, усы
    ctx.fillStyle = '#2a2620'
    ctx.fillRect(w * 0.32, h * 0.2, w * 0.36, h * 0.07)
    ctx.fillRect(w * 0.3, h * 0.265, w * 0.42, h * 0.025)
    ctx.fillRect(w * 0.4, h * 0.44, w * 0.2, h * 0.02)
    // крест на груди и пуговицы
    ctx.fillStyle = '#e8e0c8'
    ctx.fillRect(w * 0.38, h * 0.7, 8, 8)
    for (let i = 0; i < 3; i++) ctx.fillRect(w * 0.5 - 2, h * 0.64 + i * 18, 4, 4)
    stains(ctx, w, h, rnd, 8, 0.2, 0.3)
    speckle(ctx, w, h, rnd, 1500, 0.12)
  })
}

/** Клеёнка в клетку с цветочками. */
function oilclothTex(): THREE.CanvasTexture {
  return canvasTex('gr-oilcloth', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#e4dcc4'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = 'rgba(140,40,30,0.35)'
    for (let i = 0; i < w; i += 32) {
      ctx.fillRect(i, 0, 10, h)
      ctx.fillRect(0, i, w, 10)
    }
    for (let y = 16; y < h; y += 32)
      for (let x = 16; x < w; x += 32) {
        ctx.fillStyle = '#c8321f'
        ctx.beginPath()
        ctx.arc(x, y, 4, 0, Math.PI * 2)
        ctx.fill()
      }
    stains(ctx, w, h, rnd, 6, 0.14, 0.4)
  })
}

/** Кружевная накидка на подушки и подзор. */
function laceTex(): THREE.CanvasTexture {
  return canvasTex('gr-lace', 256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#f0ebdc'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = 'rgba(150,136,110,0.6)'
    ctx.lineWidth = 2
    for (let y = 12; y < h; y += 24)
      for (let x = 12; x < w; x += 24) {
        ctx.beginPath()
        ctx.arc(x, y, 8, 0, Math.PI * 2)
        ctx.stroke()
      }
  })
}

/** Посуда в горке буфета: тарелки на ребре, чашки, графин. */
function dishesTex(): THREE.CanvasTexture {
  return canvasTex('gr-dishes', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#2a2018'
    ctx.fillRect(0, 0, w, h)
    for (let s = 0; s < 3; s++) {
      const y = 70 + s * 80
      ctx.fillStyle = '#5a4430'
      ctx.fillRect(4, y, w - 8, 6)
      for (let i = 0; i < 6; i++) {
        const x = 24 + i * 40
        if (s === 0) {
          ctx.fillStyle = '#e8e0cc'
          ctx.beginPath()
          ctx.arc(x, y - 30, 20, 0, Math.PI * 2)
          ctx.fill()
          ctx.strokeStyle = '#3a5a8a'
          ctx.lineWidth = 3
          ctx.stroke()
        } else if (s === 1) {
          ctx.fillStyle = '#ece6d6'
          ctx.fillRect(x - 12, y - 22, 24, 22)
          ctx.fillStyle = '#c8321f'
          ctx.fillRect(x - 12, y - 16, 24, 3)
        } else {
          ctx.fillStyle = `rgba(${170 + rnd() * 60},${190 + rnd() * 40},${180 + rnd() * 40},0.8)`
          ctx.fillRect(x - 8, y - 40, 16, 40)
          ctx.fillRect(x - 4, y - 50, 8, 10)
        }
      }
    }
  })
}

/** Записка: «Выезжаю с докладом в Новохоперск. К обеду не жди. Твой Суслик» (гл. XIV) — каракулями. */
function noteTex(): THREE.CanvasTexture {
  return canvasTex('gr-note', 512, 384, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#ece4cc'
    ctx.fillRect(0, 0, w, h)
    // карандашом, наискосок, размашисто
    ctx.fillStyle = 'rgba(40,40,70,0.88)'
    ctx.font = "italic 400 52px 'Old Standard TT', Georgia, serif"
    ctx.textBaseline = 'middle'
    const lines = ['Выезжаю с докладом', 'в Новохоперск.', 'К обеду не жди.', 'Твой Суслик']
    lines.forEach((t, i) => {
      ctx.save()
      ctx.translate(26 + (i === 3 ? 150 : 0), 62 + i * 82)
      ctx.rotate(-0.04 + rnd() * 0.03)
      ctx.fillText(t, 0, 0)
      ctx.restore()
    })
    stains(ctx, w, h, rnd, 4, 0.2, 0.3)
  })
}

// ───────────── дом в разрезе ─────────────

interface House {
  lamp: THREE.Mesh
  lampad: THREE.Mesh
  wedding: THREE.Group
  oilcloth: THREE.Mesh
  chair: THREE.Group
  note: THREE.Mesh
  wins: THREE.MeshBasicMaterial[]
}

function house(k: Kit): House {
  const g = k.group()
  const sec = k.mat('#3a322a', { rough: 1 })
  const logs = k.tex(planks('#7a6046', { dir: 'h', n: 9, worn: 0.9, key: 'gr-logs' }), [2.4, 2.4], { rough: 1 })
  const paperD = k.tex(wallpaper('#c8b48e', '#b8a47e', '#8a3a2e'), [1.0, 1.0], { rough: 0.95 })
  const paperB = k.tex(wallpaper('#b8c0b0', '#a8b0a0', '#6a7a6a'), [1.0, 1.0], { rough: 0.95 })
  const white = k.tex(plaster('#d8d0bc', { worn: 0.7, key: 'gr-white' }), [3, 3], { rough: 1 })
  const floorM = k.tex(planks('#7a4a32', { dir: 'h', n: 8, worn: 0.6, key: 'gr-floor' }), [1.4, 1.4], { rough: 0.6 })
  const ceil = k.mat('#e0d8c4', { rough: 1 })
  const trim = k.mat('#4a3a2a', { rough: 0.8 })
  // полуподвал (камень) и перекрытие пола; чердак под железной крышей
  const stone = k.tex(plaster('#8a8274', { worn: 1, key: 'gr-stone' }), [2, 2], { rough: 1 })
  k.box(X1 - X0 + 2 * T + 0.2, FL - 0.02, ZF - ZB + T, stone, 0, 0, (ZB - T + ZF) / 2 - 0.01, { parent: g })
  k.box(X1 - X0 + 2 * T + 0.24, FL, 0.02, sec, 0, 0, ZF + 0.012, { parent: g, cast: false })
  // наружные стены и перегородки (сердцевина) — с проёмами окон и дверей
  const back = WINS.map((w) => rect(w.x - w.w / 2, WIN_Y, w.w, WIN_H))
  wallX(k, X0 - T, X1 + T, ZB, T, FL, FL + H, logs, back, g)
  wallZ(k, X0 - T, T, ZB, ZF, FL, FL + H, logs, [rect(-1.0, FL, 0.95, 2.05)], g)
  wallZ(k, X1, T, ZB, ZF, FL, FL + H, logs, [], g)
  wallZ(k, XH - TI / 2, TI, ZB, ZF, FL, FL + H, white, [rect(-0.75, FL, 0.9, 2.05)], g)
  wallZ(k, XB - TI / 2, TI, ZB, ZF, FL, FL + H, white, [rect(-1.0, FL, 0.9, 2.05)], g)
  // срез стен
  for (const [a, b] of [
    [X0 - T, X0],
    [XH - TI / 2, XH + TI / 2],
    [XB - TI / 2, XB + TI / 2],
    [X1, X1 + T],
  ] as const)
    k.box(b - a + 0.008, H, 0.02, sec, (a + b) / 2, FL, ZF + 0.012, { parent: g, cast: false })
  // обшивка: передняя — побелка, столовая — обои в цветочек, спальня — зелёные обои
  room(k, { x0: X0, x1: XH - TI / 2, y0: FL, y1: FL + H, zb: ZB, zf: ZF, wall: white, floor: floorM, ceil, back: [back[3]], left: [rect(-1.0, FL, 0.95, 2.05)], right: [rect(-0.75, FL, 0.9, 2.05)], base: trim }, g)
  room(k, { x0: XH + TI / 2, x1: XB - TI / 2, y0: FL, y1: FL + H, zb: ZB, zf: ZF, wall: paperD, floor: floorM, ceil, back: [back[0], back[1]], left: [rect(-0.75, FL, 0.9, 2.05)], right: [rect(-1.0, FL, 0.9, 2.05)], base: trim, trim }, g)
  room(k, { x0: XB + TI / 2, x1: X1, y0: FL, y1: FL + H, zb: ZB, zf: ZF, wall: paperB, floor: floorM, ceil, back: [back[2]], left: [rect(-1.0, FL, 0.9, 2.05)], base: trim, trim }, g)
  // потолок-перекрытие и чердак
  k.box(X1 - X0 + 2 * T + 0.2, 0.3, ZF - ZB + T, sec, 0, FL + H + 0.012, (ZB - T + ZF) / 2, { parent: g })
  const tinM = k.texN(roofTin('#5a5c56'), 4, 2, { rough: 0.7, metal: 0.25 })
  roof(k, X1 - X0 + 2 * T, ZF - ZB + T, 2.0, tinM, X0 - T, FL + H + 0.3, ZF, { parent: g, over: 0.35 })
  k.extrude(
    [
      [X0 - T, 0],
      [X1 + T, 0],
      [0, 1.9],
    ],
    ZF - ZB + T - 0.4,
    k.mat('#2e2822', { rough: 1 }),
    0,
    FL + H + 0.3,
    ZF - 0.2,
    { parent: g },
  )
  k.box(0.5, 1.6, 0.5, k.mat('#7a4a36', { rough: 1 }), -1.6, FL + H + 1.2, (ZB + ZF) / 2 - 0.4, { parent: g })
  // окна: рамы, подоконники, герань; за окнами — двор с соседским домом
  const frame = k.mat('#e4dcc8', { rough: 0.8 })
  const glass = k.mat('#3a464a', { rough: 0.15, metal: 0.3, transparent: true, opacity: 0.3 })
  const wins: THREE.MeshBasicMaterial[] = []
  for (const w of WINS) {
    windowUnit(k, w.w, WIN_H, w.x - w.w / 2, WIN_Y, ZB - T / 2, { parent: g, frame, glass, cols: 2, rows: 2, depth: 0.08, sill: false })
    k.box(w.w + 0.24, 0.05, 0.3, frame, w.x, WIN_Y - 0.05, ZB + 0.1, { parent: g })
    const out = new THREE.MeshBasicMaterial({ color: 0xffffff, fog: false })
    wins.push(out)
    k.plane(w.w + 0.6, WIN_H + 0.6, out, w.x, WIN_Y + WIN_H / 2, ZB - T - 0.25, { parent: g })
  }
  // герань в горшках на подоконниках столовой
  const pot = k.mat('#8a4a34', { rough: 0.9 })
  const leaf = k.mat('#4a6a3a', { rough: 0.9 })
  const flower = k.mat(RED, { rough: 0.7 })
  for (const w of WINS.slice(0, 2))
    for (const dx of [-0.25, 0.25]) {
      k.cyl(0.07, 0.05, 0.12, pot, w.x + dx, WIN_Y, ZB + 0.12, { parent: g, seg: 10 })
      k.ball(0.11, leaf, w.x + dx, WIN_Y + 0.2, ZB + 0.12, { parent: g, scale: [1, 0.8, 1], seg: 10 })
      for (let i = 0; i < 3; i++) k.ball(0.035, flower, w.x + dx + (i - 1) * 0.05, WIN_Y + 0.31, ZB + 0.12 + (i % 2) * 0.03, { parent: g, seg: 6, cast: false })
    }
  // занавески-задергушки (кружево)
  const lace = k.mat('#ffffff', { map: laceTex(), rough: 1, side: THREE.DoubleSide, transparent: true, opacity: 0.88 })
  for (const w of WINS.slice(0, 3)) drape(k, w.w + 0.2, 0.42, 4, 0.02, lace, w.x, WIN_Y + WIN_H + 0.05, ZB + 0.06, { parent: g })

  // ── передняя ──
  // вешалка с пушистой шалью и картузом, сундук, обитый жестью, зеркальце, рукомойник с ведром
  const hooks = k.group(X0 + 0.03, FL + 1.75, -1.9, { parent: g, ry: 90 })
  k.box(1.1, 0.08, 0.03, trim, 0, 0, 0, { parent: hooks })
  drape(k, 0.5, 0.8, 4, 0.04, k.mat('#d8a24a', { rough: 1, side: THREE.DoubleSide }), -0.25, 0.0, 0.08, { parent: hooks })
  k.cyl(0.1, 0.11, 0.07, k.mat('#2a2622', { rough: 0.8 }), 0.3, -0.12, 0.1, { parent: hooks, rx: 80 })
  const chest = k.group(X0 + 0.45, FL, -2.7, { parent: g, ry: 90 })
  k.box(0.9, 0.5, 0.5, k.mat('#6a3a2a', { rough: 0.6 }), 0, 0, 0, { parent: chest })
  for (const dx of [-0.3, 0, 0.3]) k.box(0.04, 0.51, 0.51, k.mat('#a8a49a', { rough: 0.3, metal: 0.7 }), dx, 0, 0, { parent: chest })
  soft(k, 0.92, 0.16, 0.52, 0.06, k.mat('#6a3a2a', { rough: 0.6 }), 0, 0.5, 0, chest)
  picture(k, canvasTex('gr-mirror', 64, 96, (ctx, w, h) => {
    const gr = ctx.createLinearGradient(0, 0, w, h)
    gr.addColorStop(0, '#c8d0d0')
    gr.addColorStop(1, '#6a7478')
    ctx.fillStyle = gr
    ctx.fillRect(0, 0, w, h)
  }), 0.32, 0.46, XH - TI / 2 - 0.03, FL + 1.55, -2.4, k.mat('#5a3a24', { rough: 0.6 }), g, -90)
  const tin = k.mat('#8a8c88', { rough: 0.4, metal: 0.6 })
  k.cyl(0.1, 0.12, 0.26, tin, XH - 0.4, FL + 1.2, ZB + 0.18, { parent: g, seg: 12 })
  k.box(0.36, 0.06, 0.3, tin, XH - 0.4, FL + 0.82, ZB + 0.2, { parent: g })
  k.cyl(0.12, 0.1, 0.32, k.mat('#5a5c58', { rough: 0.5, metal: 0.5 }), XH - 0.4, FL, ZB + 0.22, { parent: g, seg: 12 })
  // половик
  k.box(1.6, 0.008, 0.7, k.mat('#8a5a3a', { rough: 1 }), (X0 + XH) / 2, FL, -0.6, { parent: g, cast: false })
  // дверь на крыльцо (в левой стене) — приоткрыта
  const door = k.group(X0 - T / 2, FL, -1.0, { parent: g, ry: -15 })
  k.box(0.05, 2.0, 0.93, k.mat('#6a4a30', { rough: 0.7 }), 0, 0, 0.465, { parent: door })

  // ── столовая ──
  const OM = officeMats(k)
  // буфет с горкой, этажерка с граммофоном, фикус
  const buf = k.group(XH + 0.75, FL, ZB + 0.3, { parent: g })
  const walnut = k.mat('#5a3a24', { rough: 0.55 })
  k.box(1.1, 0.85, 0.5, walnut, 0, 0, 0, { parent: buf })
  k.box(1.14, 0.05, 0.54, walnut, 0, 0.85, 0, { parent: buf })
  k.box(1.0, 0.95, 0.32, walnut, 0, 0.9, -0.06, { parent: buf })
  k.plane(0.86, 0.8, k.mat('#ffffff', { map: dishesTex(), rough: 0.6 }), 0, 1.35, 0.105, { parent: buf })
  k.plane(0.88, 0.82, glass, 0, 1.35, 0.115, { parent: buf })
  k.box(1.08, 0.12, 0.38, walnut, 0, 1.85, -0.06, { parent: buf })
  for (const dx of [-0.27, 0.27]) k.ball(0.014, k.mat('#c9a24a', { rough: 0.3, metal: 0.8 }), dx, 0.5, 0.26, { parent: buf, cast: false })
  // самовар на буфете
  k.lathe(
    [
      [0.001, 0],
      [0.08, 0],
      [0.1, 0.06],
      [0.14, 0.14],
      [0.13, 0.28],
      [0.07, 0.32],
      [0.04, 0.4],
      [0.001, 0.42],
    ],
    k.mat('#c9a24a', { rough: 0.25, metal: 0.85 }),
    0.25,
    0.9,
    0.08,
    { parent: buf },
  )
  const et = k.group(XB - 0.55, FL, ZB + 0.3, { parent: g })
  for (const y of [0.3, 0.75, 1.2]) k.box(0.6, 0.03, 0.4, walnut, 0, y, 0, { parent: et })
  for (const [dx, dz] of [
    [-0.28, -0.18],
    [0.28, -0.18],
    [-0.28, 0.18],
    [0.28, 0.18],
  ] as const)
    k.cyl(0.015, 0.015, 1.25, walnut, dx, 0, dz, { parent: et, seg: 6 })
  k.box(0.32, 0.12, 0.3, k.mat('#3a2418', { rough: 0.5 }), 0, 1.23, 0, { parent: et })
  const horn = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.42, 16, 1, true), k.mat('#b8963a', { rough: 0.3, metal: 0.8, side: THREE.DoubleSide }))
  horn.position.set(0.05, 1.62, 0.08)
  horn.rotation.set(-0.9, 0, 0.3)
  et.add(horn)
  // нижние полки — книги и коробки
  for (let i = 0; i < 6; i++) k.box(0.06, 0.2, 0.22, k.mat(['#6a2a22', '#2a3a4a', '#5a4a2a'][i % 3], { rough: 0.8 }), -0.22 + i * 0.08, 0.78, 0, { parent: et })
  const FIC: [number, number] = [XH + 0.45, 0.55]
  k.cyl(0.18, 0.14, 0.32, k.mat('#5a4430', { rough: 0.9 }), FIC[0], FL, FIC[1], { parent: g, seg: 12 })
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2
    k.ball(0.17, leaf, FIC[0] + Math.cos(a) * 0.17, FL + 0.9 + (i % 3) * 0.28, FIC[1] + Math.sin(a) * 0.12, { parent: g, scale: [1, 0.35, 0.6], seg: 8 })
  }
  k.cyl(0.02, 0.03, 1.2, k.mat('#5a4630', { rough: 1 }), FIC[0], FL + 0.3, FIC[1], { parent: g, seg: 6 })
  // портрет покойного Грицацуева с траурной лентой; ходики; красный угол с иконой и лампадкой
  picture(k, portraitTex(), 0.5, 0.66, 0.05, FL + 1.85, ZB + 0.03, k.mat('#2a1e16', { rough: 0.5 }), g)
  k.box(0.08, 0.36, 0.01, k.mat('#141210', { rough: 0.9 }), 0.25, FL + 2.0, ZB + 0.07, { parent: g, rz: -45, cast: false })
  const clk = k.group(XB - TI / 2 - 0.03, FL + 1.9, -1.9, { parent: g, ry: -90 })
  k.box(0.26, 0.3, 0.06, walnut, 0, 0, 0, { parent: clk })
  k.cyl(0.1, 0.1, 0.01, k.mat('#ece4cc', { rough: 0.6 }), 0, 0.15, 0.035, { parent: clk, rx: 90, seg: 18 })
  for (const dx of [-0.05, 0.05]) {
    k.cyl(0.003, 0.003, 0.9, k.mat('#2a2622', { rough: 0.5 }), dx, -0.9, 0.02, { parent: clk, seg: 4, cast: false })
    k.cyl(0.02, 0.02, 0.1, k.mat('#5a5048', { rough: 0.4, metal: 0.6 }), dx, -1.0, 0.02, { parent: clk, seg: 8 })
  }
  const icon = k.group(XB - 0.2, FL + 2.1, ZB + 0.2, { parent: g, ry: -40 })
  k.box(0.36, 0.44, 0.03, k.mat('#c9a24a', { rough: 0.3, metal: 0.7 }), 0, 0, 0, { parent: icon })
  k.plane(0.28, 0.36, k.mat('#ffffff', {
    map: canvasTex('gr-icon', 64, 80, (ctx, w, h) => {
      ctx.fillStyle = '#c8a050'
      ctx.fillRect(0, 0, w, h)
      ctx.fillStyle = '#6a2a22'
      ctx.beginPath()
      ctx.moveTo(w * 0.2, h)
      ctx.quadraticCurveTo(w / 2, h * 0.3, w * 0.8, h)
      ctx.fill()
      ctx.fillStyle = '#d8b88a'
      ctx.beginPath()
      ctx.arc(w / 2, h * 0.35, 9, 0, Math.PI * 2)
      ctx.fill()
      ctx.strokeStyle = '#f0e0a0'
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.arc(w / 2, h * 0.35, 14, 0, Math.PI * 2)
      ctx.stroke()
    }),
    rough: 0.6,
  }), 0, 0.22, 0.017, { parent: icon })
  k.box(0.3, 0.02, 0.14, walnut, 0, -0.06, 0.08, { parent: icon })
  const lampad = k.ball(0.035, k.glow('#e84a2a', 0.85), 0, -0.02, 0.1, { parent: icon, cast: false })
  // «буржуйка»: железная печка на ножках, труба коленом в стену
  const stove = k.group(XB - 0.5, FL, -0.75, { parent: g })
  const iron = k.mat('#2a2826', { rough: 0.6, metal: 0.4 })
  k.cyl(0.24, 0.24, 0.55, iron, 0, 0.14, 0, { parent: stove, seg: 16 })
  k.cyl(0.26, 0.26, 0.03, iron, 0, 0.69, 0, { parent: stove, seg: 16 })
  for (let i = 0; i < 3; i++) k.cyl(0.02, 0.02, 0.15, iron, Math.cos(i * 2.1) * 0.17, 0, Math.sin(i * 2.1) * 0.17, { parent: stove, seg: 5 })
  k.box(0.16, 0.12, 0.02, k.mat('#1a1816', { rough: 0.6 }), 0, 0.3, 0.24, { parent: stove })
  rod(k, [0, 0.72, 0], [0, 1.95, 0], 0.06, iron, stove, 10)
  rod(k, [0, 1.95, 0], [0.42, 1.95, 0], 0.06, iron, stove, 10)
  k.cyl(0.075, 0.075, 0.04, iron, 0.4, 1.95, 0, { parent: stove, rz: 90, seg: 10 })
  k.box(0.6, 0.012, 0.6, k.mat('#8a8c88', { rough: 0.4, metal: 0.6 }), 0, 0.006, 0.1, { parent: stove, cast: false })
  // стол: клеёнка (будни) или свадебный (флаг table=wedding); венские стулья вокруг
  const tg = k.group(TABLE[0], TABLE[1], TABLE[2], { parent: g })
  k.box(1.7, 0.04, 0.95, walnut, 0, 0.72, 0, { parent: tg })
  for (const [dx, dz] of [
    [-0.75, -0.4],
    [0.75, -0.4],
    [-0.75, 0.4],
    [0.75, 0.4],
  ] as const)
    k.cyl(0.03, 0.022, 0.72, walnut, dx, 0, dz, { parent: tg, seg: 8 })
  stamp(k, 'gr-bent', bentChairTpl(OM), [
    { x: TABLE[0] + 0.3, z: TABLE[2] - 0.75, y: FL, turn: 0 },
    { x: TABLE[0] + 1.15, z: TABLE[2], y: FL, turn: -90 },
    { x: TABLE[0] - 0.3, z: TABLE[2] - 0.75, y: FL, turn: 10 },
  ], g)
  k.bake(g)
  const oilcloth = k.box(1.78, 0.012, 1.02, k.mat('#ffffff', { map: oilclothTex(), rough: 0.35 }), TABLE[0], TABLE[1] + 0.76, TABLE[2], { cast: false })
  for (const s of [-1, 1]) k.box(1.78, 0.14, 0.01, k.mat('#ffffff', { map: oilclothTex(), rough: 0.35 }), 0, -0.13, s * 0.512, { parent: oilcloth, cast: false })
  // свадебный стол: белая скатерть до пола, закуски, бутылки, рюмки, пирог, букет
  const wedding = k.group(TABLE[0], TABLE[1], TABLE[2])
  {
    const cloth = k.mat('#f2ede0', { rough: 1 })
    k.box(1.84, 0.012, 1.08, cloth, 0, 0.765, 0, { parent: wedding, cast: false })
    for (const s of [-1, 1]) k.box(1.84, 0.4, 0.012, cloth, 0, 0.37, s * 0.546, { parent: wedding, cast: false })
    for (const s of [-1, 1]) k.box(0.012, 0.4, 1.08, cloth, s * 0.926, 0.37, 0, { parent: wedding, cast: false })
    const plateM = k.mat('#ece6d6', { rough: 0.3 })
    for (let i = 0; i < 6; i++) k.cyl(0.1, 0.08, 0.02, plateM, -0.6 + (i % 3) * 0.6, 0.778, i < 3 ? -0.3 : 0.3, { parent: wedding, seg: 16 })
    const glassM = k.mat('#c8d8d0', { rough: 0.05, metal: 0.2, transparent: true, opacity: 0.55 })
    for (let i = 0; i < 6; i++) k.cyl(0.025, 0.018, 0.09, glassM, -0.45 + (i % 3) * 0.6, 0.778, i < 3 ? -0.16 : 0.16, { parent: wedding, seg: 8 })
    const bottle = k.mat('#2a3a2a', { rough: 0.15, metal: 0.3 })
    for (const [dx, dz] of [
      [-0.2, 0.02],
      [0.25, -0.05],
      [0.62, 0.04],
    ] as const) {
      k.cyl(0.04, 0.04, 0.22, bottle, dx, 0.778, dz, { parent: wedding, seg: 10 })
      k.cyl(0.014, 0.02, 0.1, bottle, dx, 0.998, dz, { parent: wedding, seg: 8 })
    }
    // пирог, селёдка на блюде, огурцы, букет в банке
    k.cyl(0.18, 0.18, 0.07, k.mat('#c8944a', { rough: 0.8 }), -0.55, 0.778, 0.0, { parent: wedding, seg: 18 })
    k.box(0.3, 0.02, 0.12, plateM, 0.05, 0.778, 0.1, { parent: wedding })
    k.ball(0.06, k.mat('#8a9aa0', { rough: 0.3, metal: 0.3 }), 0.05, 0.81, 0.1, { parent: wedding, scale: [2.2, 0.5, 0.6], seg: 8 })
    for (let i = 0; i < 5; i++) k.ball(0.025, k.mat('#4a6a3a', { rough: 0.6 }), 0.42 + i * 0.04, 0.795, -0.12, { parent: wedding, scale: [1.6, 1, 1], seg: 6, cast: false })
    k.cyl(0.05, 0.05, 0.14, k.mat('#c8d8d0', { rough: 0.05, transparent: true, opacity: 0.5 }), 0.0, 0.778, -0.05, { parent: wedding, seg: 10 })
    for (let i = 0; i < 7; i++) k.ball(0.04, k.mat(i % 2 ? '#ece6d6' : RED, { rough: 0.7 }), Math.cos(i) * 0.06, 0.96 + (i % 3) * 0.03, -0.05 + Math.sin(i) * 0.06, { parent: wedding, seg: 6, cast: false })
  }
  wedding.visible = false
  // «наш стул» — гамбсовский, «обитый светлым английским ситцем в цветочках»
  const ch = gambsChair(k, CHAIR[0], CHAIR[2], 76, { y: FL })
  // висячая лампа с красным абажуром над столом
  const lg = k.group(TABLE[0], 0, TABLE[2])
  k.cyl(0.006, 0.006, 0.7, k.mat('#2a2622', { rough: 0.6 }), 0, FL + H - 0.72, 0, { parent: lg, seg: 4, cast: false })
  const shade = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.24, 24, 1, true), k.mat(RED, { rough: 0.7, side: THREE.DoubleSide }))
  shade.position.set(0, FL + H - 0.8, 0)
  lg.add(shade)
  const fringe = new THREE.Mesh(new THREE.TorusGeometry(0.41, 0.012, 4, 36), k.mat('#c9a25a', { rough: 0.9 }))
  fringe.rotation.x = Math.PI / 2
  fringe.position.set(0, FL + H - 0.93, 0)
  lg.add(fringe)
  const lamp = k.ball(0.07, new THREE.MeshStandardMaterial({ color: '#f4ecd8', emissive: new THREE.Color('#ffd890'), emissiveIntensity: 0, roughness: 0.3 }), 0, FL + H - 0.86, 0, { parent: lg, cast: false })
  // записка на столе (гл. XIV)
  const note = k.plane(0.15, 0.11, k.mat('#ffffff', { map: noteTex(), rough: 0.9 }), TABLE[0] + 0.4, TABLE[1] + 0.79, TABLE[2] + 0.15, { rx: -90, rz: 18 })
  note.visible = false

  // ── спальня ──
  const bed = k.group(X1 - 1.0, FL, -1.9, { parent: k.root })
  const nickel = k.mat('#c8c8c4', { rough: 0.25, metal: 0.85 })
  const ironB = k.mat('#2e2c2a', { rough: 0.5, metal: 0.5 })
  for (const [dz, top] of [
    [-1.0, 1.25],
    [1.0, 0.95],
  ] as const)
    for (const s of [-1, 1]) {
      k.cyl(0.022, 0.022, top, ironB, s * 0.6, 0, dz, { parent: bed, seg: 8 })
      k.ball(0.05, nickel, s * 0.6, top + 0.03, dz, { parent: bed, seg: 12 })
    }
  for (const dz of [-1.0, 1.0]) for (const y of [0.55, dz < 0 ? 1.15 : 0.85]) rod(k, [-0.6, y, dz], [0.6, y, dz], 0.016, ironB, bed, 6)
  soft(k, 1.2, 0.24, 1.96, 0.06, k.mat('#e8e2d4', { rough: 1 }), 0, 0.45, 0, bed)
  k.box(1.24, 0.03, 1.4, k.mat('#ffffff', { map: chintz(), rough: 0.9 }), 0, 0.69, 0.25, { parent: bed, cast: false })
  k.box(1.25, 0.32, 0.012, k.mat('#ffffff', { map: laceTex(), rough: 1 }), 0, 0.38, 1.0, { parent: bed, cast: false })
  // гора подушек под кружевной накидкой
  for (let i = 0; i < 4; i++) soft(k, 0.62 - i * 0.1, 0.14, 0.42 - i * 0.04, 0.06, k.mat('#f0ebdc', { rough: 1 }), 0, 0.7 + i * 0.13, -0.72, bed)
  k.box(0.5, 0.012, 0.36, k.mat('#ffffff', { map: laceTex(), rough: 1 }), 0, 1.24, -0.72, { parent: bed, cast: false })
  k.bake(bed)
  const com = k.group(XB + 0.55, FL, ZB + 0.3, { parent: k.root })
  k.box(0.9, 0.85, 0.48, walnut, 0, 0, 0, { parent: com })
  for (let i = 0; i < 3; i++) k.box(0.84, 0.24, 0.01, k.mat('#4a2e1c', { rough: 0.5 }), 0, 0.06 + i * 0.27, 0.245, { parent: com, cast: false })
  picture(k, canvasTex('gr-mirror2', 64, 80, (ctx, w, h) => {
    const gr = ctx.createLinearGradient(0, 0, w, h)
    gr.addColorStop(0, '#d0d8d8')
    gr.addColorStop(1, '#707a7e')
    ctx.fillStyle = gr
    ctx.fillRect(0, 0, w, h)
  }), 0.5, 0.62, 0, 1.4, -0.2, walnut, com)
  for (let i = 0; i < 4; i++) k.cyl(0.03, 0.03, 0.08 + i * 0.02, k.mat(['#c8b8e0', '#e0c8a8', '#a8c0c8', '#e8e0d0'][i], { rough: 0.3 }), -0.3 + i * 0.18, 0.85, 0.05, { parent: com, seg: 8 })
  k.bake(com)
  return { lamp, lampad, wedding, oilcloth, chair: ch.group, note, wins }
}

/** За окнами: двор, сарай, соседский забор; небо по времени суток. */
function yardOutTex(time: string): THREE.CanvasTexture {
  return canvasTex(`gr-out-${time}`, 256, 192, (ctx, w, h, rnd) => {
    const sk: Record<string, string[]> = {
      day: ['#9fb4c4', '#e6e4d8'],
      evening: ['#2a3a48', '#8a7a68'],
      night: ['#06090e', '#1c2834'],
      dawn: ['#4a5868', '#d8c4a8'],
    }
    const s = sk[time] ?? sk.day
    const gr = ctx.createLinearGradient(0, 0, 0, h)
    gr.addColorStop(0, s[0])
    gr.addColorStop(1, s[1])
    ctx.fillStyle = gr
    ctx.fillRect(0, 0, w, h)
    const dark = time === 'night' || time === 'evening'
    ctx.fillStyle = dark ? '#1a1814' : '#6a5a46'
    ctx.fillRect(0, h * 0.6, w, h * 0.4)
    ctx.fillStyle = dark ? '#24201a' : '#7a6650'
    ctx.beginPath()
    ctx.moveTo(w * 0.5, h * 0.62)
    ctx.lineTo(w * 0.62, h * 0.34)
    ctx.lineTo(w * 0.95, h * 0.34)
    ctx.lineTo(w, h * 0.62)
    ctx.fill()
    if (dark) {
      ctx.fillStyle = 'rgba(240,200,120,0.8)'
      ctx.fillRect(w * 0.7, h * 0.45, 14, 16)
    }
    speckle(ctx, w, h, rnd, 300, 0.08)
  })
}

// ───────────── улица Плеханова ─────────────

function street(k: Kit): THREE.Mesh {
  const g = k.group()
  // немощёная улица и деревянные мостки вдоль домов
  k.box(34, 0.05, 12, k.tex(plaster('#7a6c58', { worn: 1, key: 'gr-mud' }), [3, 3], { rough: 1 }), SX, -0.05, 6.5, { parent: g, cast: false })
  const walkM = k.texN(planks('#8a7a62', { dir: 'v', n: 12, worn: 1, key: 'gr-walk' }), 20, 1, { rough: 1 })
  k.box(34, 0.08, 1.4, walkM, SX, 0, 1.05, { parent: g })
  // дом № 15: сруб на каменном полуподвале, резные наличники, ставни, лавочка в торце
  woodHouse(k, { x0: HOUSE.x0, w: HOUSE.w, z: 0, wins: [2.6, 4.6, 6.6, 8.6], plinth: 0.55, h: 2.85, depth: 6.5, key: 'gr-house', casing: '#e2d6b8', shutter: '#5a6a58', roof: '#5a5c56', lit: ['evening', 'night'], parent: g })
  // лавочка «Бакалея»: крылечко, дверь, вывеска, витринка
  const shopM = k.mat('#4a3a2a', { rough: 0.8 })
  k.box(1.0, 2.05, 0.06, shopM, HOUSE.x0 + 1.15, 0.55, 0.05, { parent: g })
  k.box(1.14, 0.08, 0.08, k.mat('#e2d6b8', { rough: 0.9 }), HOUSE.x0 + 1.15, 2.6, 0.07, { parent: g })
  for (let i = 0; i < 3; i++) k.box(1.4 - i * 0.12, 0.18, 0.5 - i * 0.12, k.mat('#8a7a62', { rough: 1 }), HOUSE.x0 + 1.15, i * 0.18, 0.45 - i * 0.06, { parent: g })
  k.ball(0.03, k.mat('#c9a24a', { rough: 0.3, metal: 0.8 }), HOUSE.x0 + 1.5, 1.55, 0.1, { parent: g, cast: false })
  board(k, signTex('gr-bakaleya', 3.0, 0.7, [{ text: 'БАКАЛЕЯ', size: 0.36, color: RED, serif: true, ls: 0.14 }], { bg: '#e8dcc0', worn: 0.6 }), 1.4, 0.3, HOUSE.x0 + 1.15, 2.86, 0.16, { parent: g, frame: '#3a2a1e' })
  // номер дома и табличка улицы
  plate(k, plateTex('gr-15', '15', 0.36, 0.28), 0.36, 0.28, HOUSE.x0 + 2.25, 2.6, 0.18, { parent: g })
  plate(k, plateTex('gr-plekh', 'УЛ. ПЛЕХАНОВА', 1.1, 0.28), 1.1, 0.28, HOUSE.x0 - 0.1, 2.6, 0.18, { parent: g })
  // ворота с калиткой и козырьком, лавочка у ворот
  const gateM = k.mat('#6a5640', { rough: 1 })
  for (const dx of [0, 2.6, 3.6]) k.box(0.18, 2.5, 0.18, gateM, GATE_X + dx, 0, 0.0, { parent: g })
  k.box(3.8, 0.12, 0.6, gateM, GATE_X + 1.8, 2.5, 0.0, { parent: g })
  k.box(4.0, 0.06, 0.8, k.mat('#5a5c56', { rough: 0.6, metal: 0.3 }), GATE_X + 1.8, 2.62, 0.0, { parent: g, rx: -8 })
  const gf = fence(k, GATE_X + 0.1, GATE_X + 2.5, 0, 2.2, gateM, { gap: 0.0, plank: 0.16, jitter: 0.02 })
  g.add(gf)
  const wick = fence(k, GATE_X + 2.7, GATE_X + 3.5, 0.02, 2.0, gateM, { gap: 0.01, plank: 0.13, jitter: 0.01 })
  g.add(wick)
  k.box(1.6, 0.05, 0.34, gateM, GATE_X - 1.1, 0.42, 0.5, { parent: g })
  for (const dx of [-0.6, 0.6]) k.box(0.08, 0.42, 0.3, gateM, GATE_X - 1.1 + dx, 0, 0.5, { parent: g })
  // забор дальше и соседние дома
  const fz = fence(k, GATE_X + 3.8, GATE_X + 8, 0, 2.0, gateM, { plank: 0.15, gap: 0.03 })
  g.add(fz)
  woodHouse(k, { x0: HOUSE.x0 - 9.2, w: 8.4, z: -0.6, clap: true, color: '#8a9a8a', wins: [1.0, 3.6, 6.2], plinth: 0.4, h: 2.7, depth: 6, key: 'gr-left', casing: '#e8e0cc', lit: ['evening', 'night'], parent: g })
  woodHouse(k, { x0: GATE_X + 8.3, w: 8.2, z: -0.4, wins: [0.9, 3.4, 5.9], plinth: 0.45, h: 2.75, depth: 6, key: 'gr-right', casing: '#d8ccb0', shutter: '#6a4a3a', lit: ['evening', 'night'], parent: g })
  k.bake(g)
  // берёза у ворот
  tree(k, GATE_X + 5.6, 1.6, 7.5, '#d8d0c0', 12)
  // фонарь-столб
  const lamp = k.box(0.24, 0.32, 0.24, new THREE.MeshStandardMaterial({ color: '#e8dcb0', emissive: new THREE.Color('#ffd890'), emissiveIntensity: 0, roughness: 0.3 }), HOUSE.x0 - 1.2, 3.4, 1.6, { cast: false })
  k.cyl(0.06, 0.08, 3.4, k.mat('#3a3129', { rough: 1 }), HOUSE.x0 - 1.2, 0, 1.6, { seg: 8 })
  return lamp
}

// ───────────── люди ─────────────

const STAND: Pose = { legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], sit: false, lean: 0, twist: 0, bow: 0 }
const SEAT = 0.47
/** Верх деревянных мостков вдоль улицы. */
const WALK_Y = 0.08

const aimP = new THREE.Vector3()
function aim(view: View3D, d: Doll, o: { w?: number; h?: number } = {}): void {
  if (!d.root.visible) return
  d.head.getWorldPosition(aimP)
  view.at = [aimP.x, aimP.y - 0.1, aimP.z]
  view.w = o.w ?? 1.35
  view.h = o.h ?? 1.0
  let a = d.v.turn ?? 0
  while (a > 180) a -= 360
  while (a < -180) a += 360
  const tan = Math.tan(15 * D2R)
  const dist = Math.max(view.h / 2 / tan, view.w / 2 / (tan * 1.12))
  // внутри дома камера не выходит за стены той комнаты, где кукла
  let lo = -1e9
  let hi = 1e9
  if (Math.abs(aimP.x) < X1 + 0.2) {
    if (aimP.x < XH) [lo, hi] = [X0 + 0.12, XH - 0.12]
    else if (aimP.x < XB) [lo, hi] = [XH + 0.12, XB - 0.12]
    else [lo, hi] = [XB + 0.12, X1 - 0.12]
  }
  const want = clamp(a * 0.55, -40, 40)
  const camX = clamp(aimP.x + Math.sin(want * D2R) * dist, lo, hi)
  view.yaw = Math.asin(clamp((camX - aimP.x) / dist, -1, 1)) / D2R
  view.pitch = 6
}

function people(k: Kit, Hs: House, views: Record<string, View3D>): void {
  const ostap = doll(k, OSTAP_DANDY, 0, 0, STAND)
  const ipp = doll(k, IPPOLIT_BALD, 0, 0, STAND)
  const widow = doll(k, GRITSA, 0, 0, STAND)
  const guests = GUESTS.map((L) => doll(k, L, 0, 0, STAND))
  for (const d of [ostap, ipp, widow, ...guests]) d.root.visible = false
  k.talker('ostap', ostap)
  k.talker('ipp', ipp)
  k.talker('gritsa', widow)
  // рюмка в руке Остапа (тосты), стул в руках (уносит ночью)
  const glass = inHand(k, ostap, 'R', 0, -0.05, 0.04)
  k.cyl(0.02, 0.012, 0.07, k.mat('#c8d8d0', { rough: 0.05, metal: 0.2, transparent: true, opacity: 0.6 }), 0, 0, 0, { parent: glass, seg: 8 })
  glass.visible = false
  const carry = gambsChair(k, 0, 0, 0)
  carry.group.visible = false
  // кошка вдовы на сундуке в передней
  const kitty = cat(k, X0 + 0.45, FL + 0.66, -2.7, { coat: '#d8d0c4', turn: 80 })
  const cueO = new Cue()
  const cueI = new Cue()
  let os = ''
  let is = ''
  let ws = ''
  let gs = ''
  let goCue = 0
  let drunk = false
  let clock = 0
  const sitAt = (d: Doll, x: number, z: number, turn: number, extra: Pose = {}) =>
    d.place(x, z, turn).set({ sit: true, seat: SEAT, bow: 4, armL: ARMS.lap, armR: ARMS.lap, head: [0, 6, 0], ...extra })
  const floor = (d: Doll) => (d.root.position.y = FL)
  const enterO = (s: string) => {
    const id = cueO.next()
    floor(ostap)
    glass.visible = s === 'toast'
    switch (s) {
      case 'talk':
        // «разговаривали с госпожой Грицацуевой о наводнении»: франт посреди столовой, рука — в рассказ
        ostap.place(1.3, -0.55, -72).set({ ...STAND, armR: [70, -20, 50, -20], armL: [24, 40, 96, -40], head: [0, -4, 0] })
        break
      case 'sit':
        sitAt(ostap, TABLE[0] + 0.9, TABLE[2] + 0.1, -90)
        break
      case 'head':
        sitAt(ostap, TABLE[0] + 1.18, TABLE[2], -90, { bow: -2, armR: [40, -10, 50, -20] })
        break
      case 'toast':
        ostap.place(TABLE[0] + 1.25, TABLE[2] + 0.05, -90).set({ ...STAND, bow: -4, armR: [118, -6, 50, 0], armL: [30, 20, 60, -20], head: [0, -10, 0] })
        break
      case 'hall':
        ostap.place(XH - 0.9, -0.9, 70).set({ ...STAND, lean: 4, armL: [30, 10, 40, 0], armR: ARMS.down, head: [-8, 6, 6] })
        break
      case 'out':
        // на мостках у калитки (out=ostap | pair); со стулом в руках — при chair=gone
        ostap.root.position.y = WALK_Y
        ostap.place(GATE_X + 3.1, 1.15, 18).set({ ...STAND, armL: ARMS.down, armR: [20, -10, 30, 0], head: [0, -4, 0] })
        break
      case 'steal': {
        // ночью, на цыпочках, со стулом в руках — через переднюю на крыльцо
        ostap.place(CHAIR[0], CHAIR[2] + 0.4, -100).set({ ...STAND, bow: 10, armL: [60, 20, 60, -20], armR: [60, -20, 60, -20] })
        void (async () => {
          for (const [x, z] of [
            [XH + 0.3, -0.7],
            [XH - 0.6, -0.8],
            [X0 + 0.5, -0.6],
          ] as const) {
            if (!cueO.live(id)) return
            await ostap.walkTo(x, z, 0.5)
          }
        })()
        break
      }
    }
  }
  const enterI = (s: string) => {
    cueI.next()
    floor(ipp)
    switch (s) {
      case 'chair':
        // «я сел на наш стул»
        sitAt(ipp, CHAIR[0] + 0.02, CHAIR[2], 76, { bow: 6, head: [0, 10, 0] })
        break
      case 'bounce':
        sitAt(ipp, CHAIR[0] + 0.02, CHAIR[2], 76, { bow: 10, armL: [40, 16, 40, 0], armR: [40, -16, 40, 0], head: [0, 20, 0] })
        break
      case 'gorko':
        // гл. XIV: «неистово начинал кричать «горько»»
        sitAt(ipp, CHAIR[0] + 0.02, CHAIR[2], 76, { bow: -6, armL: [150, 24, 30, 0], armR: [150, -24, 30, 0], head: [0, -18, 0] })
        break
      case 'hall':
        ipp.place(XH - 0.35, -1.25, -110).set({ ...STAND, bow: 10, armL: ARMS.down, armR: [40, -10, 90, -30], head: [0, 12, 0] })
        break
      case 'out':
        ipp.root.position.y = WALK_Y
        ipp.place(GATE_X + 2.15, 1.2, 34).set({ ...STAND, bow: 4, armL: ARMS.down, armR: ARMS.down, head: [0, 6, 0] })
        break
    }
  }
  const enterW = (s: string) => {
    floor(widow)
    switch (s) {
      case 'listen':
        widow.place(0.45, -0.3, 64).set({ ...STAND, bow: 4, armL: ARMS.chest, armR: [30, -10, 90, -50], head: [0, 6, 6] })
        break
      case 'sit':
        sitAt(widow, TABLE[0] - 0.3, TABLE[2] - 0.72, 10)
        break
      case 'bride':
        sitAt(widow, TABLE[0] + 0.7, TABLE[2] - 0.55, -30, { armL: ARMS.chest, head: [0, 10, 0] })
        break
      case 'sleep': {
        // спит в спальне — лёжа на высокой кровати
        widow.place(X1 - 1.0, -1.9 + 0.95, 180).set({ ...STAND, armL: [2, 6, 8, 0], armR: [30, 10, 60, 0], head: [0, -4, 0] })
        widow.root.position.y = FL + 0.95
        widow.root.rotation.x = 0
        break
      }
    }
  }
  const sleeper = k.group(X1 - 1.0, FL + 0.82, -1.0, { rx: -90 })
  k.flagHooks.push((f) => {
    // out — на улице у калитки; перекрывает ostap/ipp
    const out = f.out === 'ostap' || f.out === 'pair' ? f.out : ''
    const o = out ? 'out' : ['talk', 'sit', 'head', 'toast', 'hall', 'steal'].includes(f.ostap ?? '') ? f.ostap : ''
    ostap.root.visible = o !== ''
    if (o !== os) {
      os = o
      if (o) enterO(o)
      else cueO.next()
    }
    const carrying = o === 'steal' || (o === 'out' && f.chair === 'gone')
    carry.group.visible = carrying
    if (carrying) {
      ostap.torso.add(carry.group)
      carry.group.position.set(0, -0.35, 0.32)
      carry.group.rotation.set(0, Math.PI, 0)
      if (o === 'out') ostap.set({ armL: [60, 20, 60, -20], armR: [60, -20, 60, -20] })
    }
    const i = out === 'pair' ? 'out' : ['chair', 'bounce', 'hall', 'gorko'].includes(f.ipp ?? '') ? f.ipp : ''
    ipp.root.visible = i !== ''
    if (i !== is) {
      is = i
      if (i) enterI(i)
      else cueI.next()
    }
    const w = ['listen', 'sit', 'bride', 'sleep'].includes(f.widow ?? '') ? f.widow : ''
    widow.root.visible = w !== ''
    if (w !== ws) {
      ws = w
      if (w === 'sleep') {
        sleeper.add(widow.root)
        widow.root.position.set(0, 0, 0)
        widow.v.turn = 0
        widow.set({ ...STAND, armL: [2, 6, 8, 0], armR: [40, 20, 70, 0], head: [0, -6, 0] })
      } else {
        if (widow.root.parent === sleeper) k.root.add(widow.root)
        if (w) enterW(w)
      }
    }
    const gst = f.guests === '1' ? '1' : f.guests === 'go' ? 'go' : ''
    drunk = f.drunk === '1'
    if (gst === 'go' && gs === '1') {
      // гл. XIV: «После этого гости стали расходиться» — встают и уходят через переднюю
      gs = gst
      const id = ++goCue
      guests.forEach((d, n) => {
        void (async () => {
          await d.wait(n * 0.7)
          if (id !== goCue) return
          await d.pose({ ...STAND, head: [0, 0, 0], armL: ARMS.down, armR: ARMS.down }, 0.5)
          for (const [x, z] of [
            [d.root.position.x, -0.25],
            [XH + 0.3, -0.3],
            [XH - 0.8, -0.6],
            [X0 + 0.6, -0.6],
          ] as const) {
            if (id !== goCue) return
            await d.walkTo(x, z, 0.8)
          }
          if (id === goCue) d.root.visible = false
        })()
      })
    } else if (gst !== gs) {
      gs = gst
      goCue++
      const spots: [number, number, number][] = [
        [TABLE[0] - 0.3, TABLE[2] - 0.72, 10],
        [TABLE[0] + 0.3, TABLE[2] - 0.75, -6],
        [TABLE[0] - 0.4, TABLE[2] + 0.78, 170],
      ]
      guests.forEach((d, n) => {
        d.root.visible = gst === '1' || gst === 'go'
        if (gst) sitAt(d, spots[n][0], spots[n][1], spots[n][2], { armL: n % 2 ? ARMS.lap : [40, 10, 60, -20], head: [0, -6 + n * 4, 0] })
      })
    }
    const wed = f.table === 'wedding'
    Hs.wedding.visible = wed
    Hs.oilcloth.visible = !wed
    Hs.chair.visible = f.chair !== 'gone'
    Hs.note.visible = f.note === '1'
    kitty.root.visible = f.guests !== '1'
    for (const d of [ostap, ipp, widow]) {
      if (!d.root.visible) continue
      d.update(clock, 0)
      d.root.updateMatrixWorld(true)
    }
    aimAll()
  })
  const aimAll = () => {
    aim(views.ostap, ostap)
    aim(views.ipp, ipp, { w: 1.45, h: 1.1 })
    if (ws === 'sleep') Object.assign(views.gritsa, views.bedroom)
    else aim(views.gritsa, widow)
  }
  k.anim((t) => {
    clock = t
    // «подпрыгивал на нем, чтобы почувствовать твердое»
    if (is === 'bounce') ipp.root.position.y = FL + Math.max(0, Math.sin(t * 6)) * 0.06
    if (os === 'talk') ostap.v.armR1 = -20 + Math.sin(t * 1.4) * 16
    if (os === 'toast') ostap.v.armR0 = 118 + Math.sin(t * 2) * 6
    // гл. XIV: «Он был элегантен и пьян»; «Гости шумели»; «кричать «горько»»
    ostap.sway = drunk ? 4 : 0
    if (gs === '1')
      guests.forEach((d, n) => {
        d.v.headY = Math.sin(t * 1.1 + n * 2.1) * 34
        d.v.armR0 = 40 + Math.max(0, Math.sin(t * 1.7 + n)) * 50
        if (Math.sin(t * 2.3 + n * 1.7) > 0.2) d.say(0.3)
      })
    if (is === 'gorko') {
      ipp.v.armL0 = 150 + Math.sin(t * 6) * 14
      ipp.v.armR0 = 150 + Math.sin(t * 6 + 1) * 14
      ipp.root.position.y = FL + Math.max(0, Math.sin(t * 6)) * 0.05
      ipp.say(0.3)
    }
    if (kitty.root.visible) catIdle(kitty, t, 0.4)
    aimAll()
  })
}

// ───────────── глава XIV: ещё гости; «отдыхал на стуле по пути» ─────────────

/**
 * Ещё двое гостей за свадебным столом (кум с кумой — «Гости шумели»), и на заре — Остап со стулом на мостках
 * у калитки: «Трамвая в эти утренние часы нет — отдыхал на стуле по пути» (флаг rest14=1). Свои куклы.
 */
function chapter14(k: Kit, views: Record<string, View3D>): void {
  let clock = 0
  k.anim((t) => (clock = t))
  // кум — за столом с ближней стороны; кума стоит у буфета и бьёт в ладоши
  const kum = doll(k, WEDDING_MORE[0], TABLE[0] + 0.12, TABLE[2] + 0.82, { ...STAND })
  const kuma = doll(k, WEDDING_MORE[1], XH + 0.95, -0.75, { ...STAND })
  const more = [kum, kuma]
  const sitKum = () => kum.place(TABLE[0] + 0.12, TABLE[2] + 0.82, 186).set({ sit: true, seat: SEAT, bow: 4, armL: ARMS.lap, armR: [40, -10, 60, -20], head: [0, 6, 0] })
  const standKuma = () => kuma.place(XH + 0.95, -0.75, 78).set({ ...STAND, armL: [50, -16, 80, -40], armR: [50, -16, 80, -40], head: [0, -6, 0] })
  for (const d of more) {
    d.root.visible = false
    d.root.position.y = FL
  }
  sitKum()
  standKuma()
  // в передней — свеча на вешалке (провожают гостей)
  const hallLight = new THREE.PointLight('#ffc070', 0, 5, 1.5)
  hallLight.position.set(XH - 1.4, FL + 2.0, -0.6)
  // этот свет есть в сцене только на свадьбе главы XIV (невидимый свет не утяжеляет шейдеры главы XII);
  // появившись до «проявки» сцены, он остаётся до её смены — без пересборки шейдеров посреди сцены
  hallLight.visible = false
  k.root.add(hallLight)
  let hallOn = false
  // Остап на заре: сидит на гамбсовском стуле на мостках у калитки
  const rest = doll(k, OSTAP_DANDY, GATE_X + 4.4, 1.3, { ...STAND })
  const chair = gambsChair(k, GATE_X + 4.4, 1.3, -70)
  chair.group.position.y = WALK_Y
  rest.root.position.y = WALK_Y
  rest.place(GATE_X + 4.4, 1.3, -70).set({ sit: true, seat: 0.48, bow: 18, head: [0, 20, 0], armL: ARMS.lap, armR: [30, -10, 70, -40] })
  rest.root.visible = chair.group.visible = false
  k.talker('ostap', rest)
  let gs = ''
  let goCue = 0
  k.flagHooks.push((f) => {
    const g = f.guests === '1' ? '1' : f.guests === 'go' ? 'go' : ''
    if (g === 'go' && gs === '1') {
      gs = g
      const id = ++goCue
      more.forEach((d, n) => {
        void (async () => {
          await d.wait(0.4 + n * 0.8)
          if (id !== goCue) return
          await d.pose({ ...STAND, head: [0, 0, 0], armL: ARMS.down, armR: ARMS.down }, 0.5)
          for (const [x, z] of [
            [d.root.position.x, -0.25],
            [XH + 0.3, -0.3],
            [XH - 0.8, -0.6],
            [X0 + 0.6, -0.6],
          ] as const) {
            if (id !== goCue) return
            await d.walkTo(x, z, 0.8)
          }
          if (id === goCue) d.root.visible = false
        })()
      })
    } else if (g !== gs) {
      gs = g
      goCue++
      for (const d of more) {
        d.root.visible = !!g
        d.root.position.y = FL
      }
      sitKum()
      standKuma()
    }
    hallOn = f.ostap === 'hall' || f.ipp === 'hall'
    if (f.table === 'wedding' || f.guests || f.drunk || hallOn) hallLight.visible = true
    hallLight.intensity = hallOn ? 1.8 : 0
    const r = f.rest14 === '1'
    rest.root.visible = chair.group.visible = r
    if (r) {
      rest.update(clock, 0)
      rest.root.updateMatrixWorld(true)
      const p = new THREE.Vector3()
      rest.head.getWorldPosition(p)
      views.ostap.at = [p.x, p.y - 0.1, p.z]
      views.ostap.w = 1.6
      views.ostap.h = 1.2
      views.ostap.yaw = -30
      views.ostap.pitch = 6
    }
  })
  k.anim((t) => {
    if (gs === '1') {
      kum.v.headY = Math.sin(t * 1.3) * 36
      kum.v.armR0 = 40 + Math.max(0, Math.sin(t * 1.9)) * 60
      if (Math.sin(t * 2.1) > 0.1) kum.say(0.3)
      // кума бьёт в ладоши
      const c = Math.abs(Math.sin(t * 5))
      kuma.v.armL1 = -16 - c * 18
      kuma.v.armR1 = -16 - c * 18
      kuma.v.headY = Math.sin(t * 0.8) * 20
      kuma.say(0.3)
    }
    // в передней: оба в профиль, лицом друг к другу — камера спереди, чтобы один не заслонял другого
    if (hallOn) {
      views.ipp.yaw = 6
      views.ostap.yaw = -6
    }
    // отдыхает: дышит тяжело, поглядывает по сторонам
    if (rest.root.visible) {
      rest.v.headY = Math.sin(t * 0.4) * 30
      rest.v.bow = 18 + Math.sin(t * 1.6) * 3
    }
  })
  views.note = { at: [TABLE[0] + 0.4, FL + 0.8, TABLE[2] + 0.15], w: 0.5, h: 0.38, pitch: 58 }
  views.rest14 = { at: [GATE_X + 3.0, 1.35, 1.5], w: 6.2, h: 3.7, yaw: -4, pitch: 5 }
}

// ───────────── глава XIX: вдова с соседками; три номера газеты; «мелькнул, как ракета» ─────────────

/**
 * Глава XIX «Баллотировка по-европейски»: «двойная вдова Грицацуева, женщина толстая и слабая, совещалась
 * и конспирировала со своими соседками. Все скопом рассматривали оставленную Бендером записку и даже разглядывали
 * ее на свет»; «Горизонт оставался чистым»; «Троекратно прозвучал призыв со страниц «Старгородской правды»»;
 * «Соседки судачили»; «Чело вдовы омрачалось с каждым днем все больше»; «муж мелькнул, как ракета, утащив с собой
 * в черное небо хороший стул и семейное ситечко, а вдова все любила его». Свои куклы (вдова гл. XII/XIV не трогается).
 */
function chapter19(k: Kit, views: Record<string, View3D>): void {
  let clock = 0
  let ticked = false
  k.anim((t) => {
    clock = t
    ticked = true
  })
  const wid = doll(k, GRITSA, 0, 0, { ...STAND })
  const nb = SOSEDKI.map((L) => doll(k, L, 0, 0, { ...STAND }))
  for (const d of [wid, ...nb]) d.root.visible = false
  k.talker('gritsa', wid)
  // записка Бендера — в поднятой руке, против света окна (светится насквозь: водяных знаков на ней нет)
  const nt = noteTex()
  const noteM = new THREE.MeshStandardMaterial({ map: nt, emissiveMap: nt, emissive: new THREE.Color('#fff4dc'), emissiveIntensity: 0, roughness: 0.9, side: THREE.DoubleSide })
  const note = k.plane(0.16, 0.12, noteM, 0, 0, 0, { cast: false })
  note.visible = false
  // три номера «Старгородской правды» с обведённым объявлением — на клеёнке
  const gaz = k.group(TABLE[0] + 0.05, TABLE[1] + 0.776, TABLE[2] + 0.05)
  ;[
    [-0.32, 0.02, 8],
    [0.04, -0.04, -5],
    [0.38, 0.05, 14],
  ].forEach(([dx, dz, rz], i) => {
    const pg = k.plane(0.36, 0.5, k.mat('#ffffff', { map: gazetaTex('gr' + i, { ad: true, pencil: true, num: 105 + i * 2 }), rough: 0.9 }), dx, 0.002 + i * 0.002, dz, { parent: gaz, rx: -90, rz })
    pg.receiveShadow = true
  })
  gaz.visible = false
  // где стоял стул: невыцветший квадрат на полу и четыре вмятины от ножек
  const ghost = k.group(CHAIR[0], FL + 0.003, CHAIR[2], { ry: 76 })
  k.box(0.46, 0.002, 0.46, k.mat('#8a5a3e', { rough: 0.7 }), 0, 0, 0, { parent: ghost, cast: false })
  for (const [dx, dz] of [
    [-0.19, -0.19],
    [0.19, -0.19],
    [-0.19, 0.19],
    [0.19, 0.19],
  ] as const)
    k.cyl(0.024, 0.024, 0.003, k.mat('#3a2418', { rough: 0.9 }), dx, 0, dz, { parent: ghost, seg: 10, cast: false })
  ghost.visible = false

  // где кто: у окна столовой (второе окно), за столом, у ворот на мостках, на лавочке у ворот
  const WX = WINS[1].x
  const WZ = ZB + 0.72
  const GATE = { x: GATE_X + 1.0, z: 1.05 }
  const BENCH = { x: GATE_X - 1.1, z: 0.52 }
  const SHADE: [number, number, number, number] = [150, -16, 120, -40]
  const sitAt = (d: Doll, x: number, z: number, turn: number, extra: Pose = {}) => {
    d.root.position.y = FL
    d.place(x, z, turn).set({ ...STAND, sit: true, seat: SEAT, armL: ARMS.lap, armR: ARMS.lap, head: [0, 6, 0], ...extra })
  }
  const standAt = (d: Doll, x: number, z: number, turn: number, y: number, extra: Pose = {}) => {
    d.root.position.y = y
    d.place(x, z, turn).set({ ...STAND, armL: ARMS.down, armR: ARMS.down, head: [0, 0, 0], ...extra })
  }
  let wSt = ''
  let nSt = ''
  const wCue = new Cue()
  const enterW = (st: string) => {
    const my = wCue.next()
    const alive = () => wCue.live(my)
    note.visible = st === 'light'
    switch (st) {
      case 'sov':
        // во главе совета — за столом, записка перед ней
        sitAt(wid, TABLE[0] + 1.15, TABLE[2], -90, { bow: 22, head: [0, 20, 0], armL: [50, -10, 50, -20], armR: [56, 10, 60, -30] })
        break
      case 'light':
        // «разглядывали ее на свет»: подняла записку к окну
        standAt(wid, WX + 0.22, WZ + 0.3, 180, FL, { bow: -8, head: [0, -26, 0], armR: [160, 12, 24, 0], armL: [30, 10, 40, 0] })
        break
      case 'paper':
        sitAt(wid, TABLE[0] + 1.15, TABLE[2], -90, { bow: 24, head: [0, 26, 0], armL: [56, -10, 50, -20], armR: [56, 10, 50, -20] })
        break
      case 'gloom':
        // «Чело вдовы омрачалось»: локоть на столе, щека на ладони
        sitAt(wid, TABLE[0] + 1.15, TABLE[2], -90, { bow: 18, head: [0, 22, 20], armR: [64, -22, 142, -60], armL: ARMS.lap })
        break
      case 'rise':
        // «приняла радикальные меры»: встала, подбоченилась
        standAt(wid, TABLE[0] + 1.3, TABLE[2] + 0.55, -64, FL, { bow: -8, head: [0, -16, 0], armL: [26, 34, 96, 40], armR: [26, -34, 96, 40] })
        if (ticked) {
          sitAt(wid, TABLE[0] + 1.15, TABLE[2], -90, { bow: 10, head: [0, 10, 0] })
          void (async () => {
            await wid.pose({ ...STAND, bow: -8, head: [0, -16, 0], armL: [26, 34, 96, 40], armR: [26, -34, 96, 40] }, 0.9)
            if (!alive()) return
            await wid.walkTo(TABLE[0] + 1.3, TABLE[2] + 0.55, 0.6)
            if (alive()) await wid.pose({ turn: -64 }, 0.4)
          })()
        }
        break
      case 'gate':
        // у ворот, рука козырьком: «Горизонт оставался чистым»
        standAt(wid, GATE.x, GATE.z, 70, WALK_Y, { bow: -2, head: [-30, -8, 0], armR: SHADE, armL: ARMS.down })
        break
      case 'wait':
        standAt(wid, GATE.x, GATE.z, 30, WALK_Y, { bow: 6, head: [-10, 10, 0], armL: ARMS.crossed, armR: ARMS.crossedB })
        break
      case 'night':
        // ночью у ворот — смотрит в чёрное небо
        standAt(wid, GATE.x, GATE.z, 10, WALK_Y, { bow: -10, head: [0, -34, 0], armL: ARMS.chest, armR: ARMS.chest })
        break
      case 'love':
        standAt(wid, GATE.x, GATE.z, 20, WALK_Y, { bow: 4, head: [0, 14, 12], armL: ARMS.chest, armR: [40, -16, 120, -70] })
        break
    }
  }
  const enterN = (st: string) => {
    const [a, b, c] = nb
    switch (st) {
      case 'sov':
        // головы — к середине стола
        sitAt(a, TABLE[0] - 0.3, TABLE[2] - 0.75, 26, { bow: 24, head: [0, 18, 0], armL: [50, -10, 50, -20], armR: [50, 10, 50, -20] })
        sitAt(b, TABLE[0] + 0.3, TABLE[2] - 0.75, -16, { bow: 26, head: [0, 20, 0], armL: [50, -10, 50, -20], armR: [50, 10, 50, -20] })
        standAt(c, TABLE[0] - 1.1, TABLE[2] + 0.05, 84, FL, { bow: 30, head: [0, 20, 0], armL: [60, -6, 30, -10], armR: [60, 6, 30, -10] })
        break
      case 'light':
        // скопом — вокруг вдовы у окна, все задрали головы
        standAt(a, WX - 0.72, WZ + 0.55, 150, FL, { bow: -6, head: [0, -24, 0], armL: ARMS.chest, armR: [40, -10, 60, -30] })
        standAt(b, WX + 0.55, WZ + 0.62, -152, FL, { bow: -8, head: [0, -26, 0], armL: [30, 10, 40, 0], armR: [60, -10, 40, -10] })
        standAt(c, WX + 0.02, WZ + 1.08, 176, FL, { bow: -4, head: [0, -20, 0], armL: [40, 20, 60, 0], armR: [40, -20, 60, 0] })
        break
      case 'bench':
        // «Соседки судачили» — на лавочке у ворот
        for (const [i, d] of nb.entries()) {
          d.root.position.y = 0
          d.place(BENCH.x - 0.55 + i * 0.55, BENCH.z, [24, 0, -24][i]).set({ ...STAND, sit: true, seat: 0.47, armL: ARMS.lap, armR: ARMS.lap, head: [0, 0, 0] })
        }
        break
    }
  }
  // записка — у кисти, лицом к комнате (против окна)
  const hp = new THREE.Vector3()
  const placeNote = () => {
    if (!note.visible) return
    wid.armR.c.updateWorldMatrix(true, false)
    wid.armR.c.localToWorld(hp.set(0, -0.07, 0.02))
    note.position.set(hp.x + 0.02, hp.y + 0.1, hp.z - 0.04)
    note.rotation.set(0, 0, -0.08)
  }
  const aimW = () => {
    if (!wid.root.visible) return
    if (wSt === 'light') Object.assign(views.gritsa, { at: [WX + 0.2, FL + 1.55, WZ + 0.3], w: 1.6, h: 1.2, yaw: 24, pitch: 6 })
    else if (['gate', 'wait', 'night', 'love'].includes(wSt)) {
      wid.head.getWorldPosition(hp)
      Object.assign(views.gritsa, { at: [hp.x, hp.y - 0.1, hp.z], w: 1.5, h: 1.15, yaw: wSt === 'gate' ? 34 : 6, pitch: wSt === 'night' ? 2 : 5 })
    } else aim(views.gritsa, wid, { w: 1.45, h: 1.1 })
    if (note.visible) views.zapiska = { at: [note.position.x, note.position.y - 0.02, note.position.z], w: 0.5, h: 0.38, yaw: 12, pitch: 2 }
  }
  k.flagHooks.push((f) => {
    const w = f.w19 ?? ''
    if (w !== wSt) {
      wSt = w
      wid.root.visible = !!w
      if (w) enterW(w)
      else {
        wCue.next()
        note.visible = false
      }
    }
    const n = f.nb19 ?? ''
    if (n !== nSt) {
      nSt = n
      for (const d of nb) d.root.visible = !!n
      if (n) enterN(n)
    }
    gaz.visible = f.gaz19 === '1'
    if (f.m19 === '1') gateL.visible = true
    gateWant = ['gate', 'wait', 'night', 'love'].includes(f.w19 ?? '')
    applyGate()
    ghost.visible = f.chair === 'gone' && f.m19 === '1'
    noteM.emissiveIntensity = w === 'light' ? 0.75 : 0
    for (const d of [wid, ...nb]) {
      if (!d.root.visible) continue
      d.update(clock, 0)
      d.root.updateMatrixWorld(true)
    }
    placeNote()
    aimW()
  })
  // ночью у ворот вдову освещает окно дома: этот свет есть в сцене только в главе XIX (m19 — с открытия сцены,
  // до «проявки»; невидимый свет не утяжеляет шейдеры прежних глав)
  const gateL = new THREE.PointLight('#ffd6a0', 0, 7, 1.3)
  gateL.position.set(GATE.x - 1.6, 2.4, 2.4)
  gateL.visible = false
  k.root.add(gateL)
  let gateOn = false
  let gateWant = false
  const applyGate = () => (gateL.intensity = gateOn && gateWant ? 2.4 : 0)
  k.timed.push((time) => {
    gateOn = time === 'night' || time === 'evening'
    applyGate()
  })
  // ракета: голова и искристый хвост — из-за крыши дома в чёрное небо (# fx: raketa)
  const sparkM = new THREE.SpriteMaterial({ map: softDisc('#ffc070', 'gr-spark'), transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })
  const headM = new THREE.SpriteMaterial({ map: softDisc('#ff7a3a', 'gr-raketa'), transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })
  const rHead = new THREE.Sprite(headM)
  rHead.scale.setScalar(1.6)
  const trail = Array.from({ length: 16 }, () => {
    const sp = new THREE.Sprite(sparkM.clone())
    sp.scale.setScalar(0.6)
    return sp
  })
  const rocket = k.group()
  rocket.add(rHead, ...trail)
  rocket.visible = false
  const path = (q: number): THREE.Vector3 => {
    // из-за конька крыши — круто вверх и вправо, дугой
    const x = SX - 1.5 + q * 16
    const y = FL + H + 2.6 + Math.sin(Math.min(1, q * 1.3) * Math.PI * 0.5) * 12 - Math.max(0, q - 0.75) * 6
    return new THREE.Vector3(x, y, -4 - q * 6)
  }
  const jit = new THREE.Vector3()
  k.fx('raketa', 2.8, (p) => {
    rocket.visible = p < 1
    const q = Math.min(1, p * 1.15)
    rHead.position.copy(path(q))
    headM.opacity = p < 0.85 ? 1 : (1 - p) / 0.15
    trail.forEach((sp, i) => {
      const qi = Math.max(0, q - (i + 1) * 0.022)
      sp.position.copy(path(qi)).add(jit.set(Math.sin(i * 7.1 + p * 30) * 0.12, -i * 0.03, 0))
      ;(sp.material as THREE.SpriteMaterial).opacity = (q > (i + 1) * 0.022 ? 0.85 * (1 - i / 16) : 0) * (p < 0.9 ? 1 : (1 - p) / 0.1)
    })
  })
  k.anim((t) => {
    if (wid.root.visible) {
      if (wSt === 'light') {
        wid.v.headX = -26 + Math.sin(t * 0.8) * 5
        placeNote()
      } else if (wSt === 'gloom') wid.v.bow = 18 + Math.sin(t * 0.7) * 2
      else if (wSt === 'gate') wid.v.headY = -30 + Math.sin(t * 0.25) * 25
      else if (wSt === 'sov') {
        wid.v.headY = Math.sin(t * 0.6) * 18
        if (Math.sin(t * 1.3) > 0.3) wid.say(0.3)
      }
    }
    if (nSt === 'sov' || nSt === 'bench') {
      // перешёптываются: головы ходят от одной к другой
      nb.forEach((d, i) => {
        d.v.headY = Math.sin(t * (0.9 + i * 0.2) + i * 2.1) * (nSt === 'bench' ? 40 : 22)
        if (Math.sin(t * (1.7 + i * 0.3) + i) > 0.35) d.say(0.3)
        if (nSt === 'bench') d.v.armR0 = 30 + Math.max(0, Math.sin(t * 1.3 + i * 2)) * 40
      })
    } else if (nSt === 'light') nb.forEach((d, i) => (d.v.headY = Math.sin(t * 0.5 + i * 1.7) * 10))
    if (wid.root.visible && ['gate', 'wait', 'night', 'love'].includes(wSt)) aimW()
  })
  views.sov19 = { at: [TABLE[0] - 0.1, FL + 1.05, TABLE[2] - 0.15], w: 3.4, h: 2.4, pitch: 12 }
  views.svet19 = { at: [WX - 0.05, FL + 1.6, WZ + 0.55], w: 3.0, h: 2.3, pitch: 3 }
  views.zapiska = { at: [WX + 0.05, FL + 1.95, WZ + 0.1], w: 0.5, h: 0.38, yaw: 22, pitch: 2 }
  views.propazha = { at: [CHAIR[0] - 0.4, FL + 0.7, CHAIR[2] - 0.55], w: 2.4, h: 1.8, yaw: 8, pitch: 18 }
  views.gazety19 = { at: [TABLE[0] + 0.05, FL + 0.8, TABLE[2] + 0.05], w: 1.2, h: 0.9, pitch: 52 }
  views.vorota19 = { at: [GATE.x - 0.4, 1.6, GATE.z], w: 4.6, h: 3.2, yaw: -6, pitch: 4 }
  views.gorizont19 = { at: [GATE.x + 3.2, 1.9, 1.6], w: 12, h: 6, yaw: -20, pitch: 4 }
  views.lavka19 = { at: [BENCH.x, 1.05, BENCH.z + 0.1], w: 2.9, h: 2.0, yaw: 4, pitch: 6 }
  views.raketa19 = { at: [SX + 3, 8.5, -1], w: 20, h: 14, pitch: 6 }
}

// ───────────── глава XXVII: запасы, Варфоломеич, «огнедышащая извозчичья лошадь» ─────────────

/**
 * Глава XXVII «Замечательная допровская корзинка»: «Мадам Грицацуева-Бендер за время кризиса успела запастись пищевыми
 * продуктами и товарами для своей лавчонки по меньшей мере на четыре месяца»; «Вдова бежала по улице и голосила. А дома
 * ее ждал вертлявый старичок. Это был Варфоломеич»; «Вдова упала на мешки с мукой»; «Вдова поднялась с мешков. Она была
 * замарана мукой»; «Попирая ногами кули, вдова наступала на старичка»; «Варфоломеич достал из записной книжечки две
 * газетных вырезки»; «Муж, ее милый муж в желтых ботинках лежал на далекой московской земле, и огнедышащая
 * извозчичья лошадь била копытом по его голубой гарусной груди». Свои куклы (вдова, Варфоломеич, Остап видения),
 * запасы, вырезки и видение строятся, когда сцене впервые приходят флаги главы (m27=1).
 */
/** Видение — далеко влево от дома: Москва, площадь Свердлова. */
const VX27 = -64
/** Куча мешков в передней (под оконцем), где сидит, дожидаясь, Варфоломеич; куда падает вдова. */
const PILE = { x: -4.55, z: -2.55 }
const VSEAT = { x: -3.62, z: -1.55 }

/** Две газетные вырезки Варфоломеича: объявление вдовы и заметка «Станка» «Попал под лошадь». */
function clipTex(kind: 'ad' | 'stanok'): THREE.CanvasTexture {
  return canvasTex('gr-clip27-' + kind, 256, 320, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#e6dcc0'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#1c1915'
    ctx.textAlign = 'left'
    ctx.textBaseline = 'top'
    const lines =
      kind === 'ad'
        ? ['«Старгородская правда»', '', 'Ушел из дому т. Бендер,', 'лет 25—30. Одет в зеленый', 'костюм, желтые ботинки', 'и голубой жилет. Брюнет.', 'Указавш. прошу сообщ.', 'за приличн. вознагражд.', 'Ул. Плеханова, 15,', 'Грицацуевой.']
        : ['«СТАНОК»', 'ПОПАЛ ПОД ЛОШАДЬ', '', 'Вчера на площади', 'Свердлова попал под', 'лошадь извозчика № 8974', 'гражданин О. Бендер.', 'Пострадавший отделался', 'легким испугом.', '                     Пров.']
    lines.forEach((t, i) => {
      ctx.font = `${i === 0 || (kind === 'stanok' && i === 1) ? 700 : 500} ${i === 0 ? 24 : 22}px 'Old Standard TT', Georgia, serif`
      ctx.fillText(t, 14, 14 + i * 29)
    })
    // рваный край вырезки
    ctx.fillStyle = 'rgba(0,0,0,0)'
    ctx.globalCompositeOperation = 'destination-out'
    for (let x = 0; x < w; x += 8) ctx.fillRect(x, h - 4 - rnd() * 6, 8, 12)
    ctx.globalCompositeOperation = 'source-over'
    stains(ctx, w, h, rnd, 4, 0.15, 0.3)
  })
}

/** Москва, площадь Свердлова — расписной задник: колоннада Большого театра, квадрига, фонари. */
function moscowTex(): THREE.CanvasTexture {
  return canvasTex('gr-moscow27', 1024, 640, (ctx, w, h, rnd) => {
    const g = ctx.createLinearGradient(0, 0, 0, h * 0.7)
    g.addColorStop(0, '#2a0a06')
    g.addColorStop(1, '#a8401a')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    // театр: портик с колоннами и квадрига
    ctx.fillStyle = '#5a2a18'
    ctx.fillRect(w * 0.18, h * 0.32, w * 0.64, h * 0.42)
    ctx.beginPath()
    ctx.moveTo(w * 0.28, h * 0.32)
    ctx.lineTo(w * 0.5, h * 0.18)
    ctx.lineTo(w * 0.72, h * 0.32)
    ctx.fill()
    ctx.fillStyle = '#c87a4a'
    for (let i = 0; i < 8; i++) ctx.fillRect(w * 0.3 + i * w * 0.056, h * 0.34, w * 0.022, h * 0.38)
    ctx.fillStyle = '#2a120a'
    ctx.fillRect(w * 0.46, h * 0.1, w * 0.08, h * 0.08)
    // фонари и дымные клубы
    for (let i = 0; i < 5; i++) {
      ctx.fillStyle = 'rgba(255,200,120,0.8)'
      ctx.beginPath()
      ctx.arc(w * (0.08 + i * 0.21), h * 0.58, 6, 0, Math.PI * 2)
      ctx.fill()
    }
    for (let i = 0; i < 9; i++) {
      ctx.fillStyle = `rgba(30,10,6,${0.25 + rnd() * 0.25})`
      ctx.beginPath()
      ctx.ellipse(rnd() * w, h * 0.1 + rnd() * h * 0.2, 90, 30, 0, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.fillStyle = '#3a2418'
    ctx.fillRect(0, h * 0.74, w, h)
  })
}

/** «Она была замарана мукой. Запорошенные ресницы усиленно моргали» — вся кукла бледнеет, как в муке. */
function flourDoll(d: Doll): void {
  const base = dollMaterial()
  const m = base.clone()
  m.onBeforeCompile = base.onBeforeCompile
  m.customProgramCacheKey = base.customProgramCacheKey
  m.color.set('#f4f0e8')
  m.emissive = new THREE.Color('#8a8478')
  m.emissiveIntensity = 0.55
  d.root.traverse((o) => {
    if (o instanceof THREE.Mesh && o.material === base) o.material = m
  })
}

function chapter27(k: Kit, views: Record<string, View3D>): void {
  const S = new Stage27(k)
  let built = false
  let wid: Doll | null = null
  let aWid: Actor27 | null = null
  let aKor: Actor27 | null = null
  let kor: Doll | null = null
  let goods: THREE.Group | null = null
  let clips: THREE.Group | null = null
  let money: THREE.Group | null = null
  let vis: THREE.Group | null = null
  let horse: Beast | null = null
  let flames: THREE.Sprite[] = []
  let floured = false
  let wSt = ''
  let runT0 = 0
  // свои виды (без кукол — сразу)
  views.zapasy27 = { at: [PILE.x + 0.4, FL + 0.75, PILE.z + 0.3], w: 3.0, h: 2.2, yaw: 6, pitch: 12 }
  views.begom27 = { at: [GATE_X + 4.5, 1.5, 1.3], w: 12, h: 6, pitch: 4 }
  views.zhdet27 = { at: [-4.3, FL + 1.15, -1.5], w: 3.6, h: 2.6, yaw: 8, pitch: 7 }
  views.meshki27 = { at: [PILE.x, FL + 0.85, PILE.z + 0.35], w: 2.4, h: 1.8, yaw: 4, pitch: 12 }
  views.kuli27 = { at: [-4.0, FL + 1.0, -1.2], w: 3.4, h: 2.4, yaw: 6, pitch: 8 }
  views.vyrezki27 = { at: [-3.5, FL + 1.25, -0.85], w: 0.8, h: 0.62, yaw: -20, pitch: 6 }
  views.dengi27 = { at: [-3.95, FL + 1.1, -1.0], w: 1.6, h: 1.25, yaw: 8, pitch: 6 }
  views.loshad27 = { at: [VX27 + 0.1, 1.1, 0.2], w: 5.2, h: 3.6, yaw: 6, pitch: 10 }
  views.ushel27 = { at: [GATE_X + 3.2, 1.45, 1.2], w: 7.5, h: 4.4, pitch: 4 }
  views.korob = { at: [VSEAT.x, FL + 1.05, VSEAT.z], w: 1.6, h: 1.2 }

  const build = () => {
    built = true
    // ── запасы «по меньшей мере на четыре месяца»: мешки муки под оконцем, кули по полу, ящики с чаем, сахарные
    //    головы, мыло, спички — и в столовой у буфета ──
    goods = k.group()
    const burlap = k.mat('#c8b894', { rough: 1 })
    const sackGeo = new THREE.SphereGeometry(0.3, 10, 8)
    sackGeo.scale(1, 0.46, 0.7)
    const sacks: V3[] = []
    for (let l = 0; l < 3; l++)
      for (let i = 0; i < 4 - l; i++) for (let j = 0; j < 2; j++) sacks.push([PILE.x - 0.75 + i * 0.5 + l * 0.25, FL + l * 0.26, PILE.z - 0.25 + j * 0.5])
    // кули на полу — их «попирает» вдова; и пара у столовой
    for (const p of [
      [-5.3, -1.45],
      [-4.85, -0.95],
      [-4.2, -1.75],
      [-3.75, -0.55],
      [-5.0, -0.2],
      [-2.6, -2.6],
      [-2.2, -2.75],
    ] as const)
      sacks.push([p[0], FL, p[1]])
    const sim = new THREE.InstancedMesh(sackGeo, burlap, sacks.length)
    const m4 = new THREE.Matrix4()
    const q = new THREE.Quaternion()
    sacks.forEach((p, i) => {
      q.setFromEuler(new THREE.Euler(0, ((i * 0.618) % 1) * 1.2 - 0.6, ((i * 0.37) % 1) * 0.12 - 0.06))
      const s = i >= sacks.length - 7 ? 0.7 : 1
      sim.setMatrixAt(i, m4.compose(new THREE.Vector3(p[0], p[1] + 0.14 * s, p[2]), q, new THREE.Vector3(s, s, s)))
    })
    sim.castShadow = sim.receiveShadow = true
    sim.computeBoundingSphere()
    goods.add(sim)
    // ящики с чаем, сахарные головы в синей бумаге, бруски мыла, коробки спичек — у перегородки
    const box = k.mat('#8a6a44', { rough: 0.9 })
    for (let i = 0; i < 5; i++) k.box(0.42, 0.3, 0.32, box, XH - 0.35, FL + (i % 3) * 0.3, -2.2 + Math.floor(i / 3) * 0.4, { parent: goods, ry: i * 7 })
    for (let i = 0; i < 4; i++) {
      k.cyl(0.0, 0.11, 0.34, k.mat('#efeae0', { rough: 0.6 }), XH - 0.55 + (i % 2) * 0.22, FL + 0.6, -2.3 + Math.floor(i / 2) * 0.3, { parent: goods, seg: 10 })
      k.cyl(0.112, 0.112, 0.12, k.mat('#2a4a7a', { rough: 0.6 }), XH - 0.55 + (i % 2) * 0.22, FL + 0.6, -2.3 + Math.floor(i / 2) * 0.3, { parent: goods, seg: 10 })
    }
    for (let i = 0; i < 6; i++) k.box(0.14, 0.06, 0.08, k.mat('#c8b880', { rough: 0.6 }), XH - 1.25 + (i % 3) * 0.15, FL + Math.floor(i / 3) * 0.06, -0.15, { parent: goods, cast: false })
    k.bake(goods)
    goods.add(sim)
    goods.visible = false
    // ── вдова и Варфоломеич ──
    wid = doll(k, GRITSA, 0, 0, { ...STAND })
    kor = doll(k, KOROB, 0, 0, { ...STAND })
    k.talker('gritsa', wid)
    k.talker('korob', kor)
    const P = (x: number, z: number, turn: number, y = FL) => ({ x, z, turn, y })
    aWid = new Actor27(
      wid,
      {
        stock: { at: P(-4.2, -1.35, 30), pose: { armL: ARMS.front, armR: [40, -20, 60, -20], head: [-20, 6, 0] } },
        sad: { at: P(-0.9, -0.55, 20), pose: { armR: [64, -22, 142, -60], armL: ARMS.front, bow: 10, head: [0, 22, 18] } },
        // на улице — бежит по мосткам (сама сцена ведёт её от края к калитке)
        run: { at: P(GATE_X + 8.5, 1.1, -90, WALK_Y), pose: { armL: [150, 20, 60, 0], armR: [150, -20, 60, 0], bow: 6, head: [0, -16, 0] } },
        in: { at: P(-5.35, -0.55, 80), pose: { armL: ARMS.chest, armR: [40, -10, 60, -20], head: [0, -6, 0] } },
        heart: { at: P(-5.35, -0.55, 80), pose: { armL: ARMS.chest, armR: ARMS.chest, bow: 12, head: [0, 14, 0] } },
        oh: { at: P(-5.25, -0.6, 70), pose: { armL: [150, 20, 60, 0], armR: [150, -20, 60, 0], bow: -8, head: [0, -18, 0] } },
        fall: { at: P(PILE.x, PILE.z + 0.35, 12), seat: 0.66, pose: { bow: -30, head: [0, -20, 0], armL: [30, 70, 20, 0], armR: [30, -70, 20, 0] } },
        wail: { at: P(PILE.x, PILE.z + 0.35, 12), seat: 0.66, pose: { bow: -14, head: [0, -24, 0], armL: [150, 20, 60, 0], armR: [150, -20, 60, 0] } },
        up: { at: P(PILE.x + 0.15, PILE.z + 1.0, 50), pose: { armL: ARMS.down, armR: ARMS.down, bow: 4, head: [0, 4, 0] } },
        ask: { at: P(PILE.x + 0.15, PILE.z + 1.0, 64), pose: { armL: [40, 20, 60, -20], armR: [40, -20, 60, -20], head: [10, -6, 10] } },
        attack: { at: P(-4.15, -1.3, 72), pose: { armL: [160, 10, 30, 0], armR: [150, -26, 40, 0], bow: -6, head: [0, -20, 0] }, walk: 0.5 },
        stand: { at: P(-4.15, -1.3, 72), pose: { armL: ARMS.lap, armR: ARMS.lap, bow: 4 } },
        faint: { at: P(-4.15, -1.3, 72), pose: { armR: [110, -20, 150, -40], armL: ARMS.down, bow: -8, lean: -4, head: [0, -16, 8] } },
        listen: { at: P(-4.15, -1.3, 72), pose: { armL: ARMS.chest, armR: ARMS.chest, bow: 10, head: [0, 10, 0] } },
        pay: { at: P(-4.1, -1.25, 76), pose: { armR: [74, -6, 20, -10], armL: [64, -22, 142, -60], bow: 6, head: [0, 10, 14] } },
        cry: { at: P(-4.3, -1.4, 40), pose: { armL: [64, -22, 142, -60], armR: [64, 22, 142, -60], bow: 16, head: [0, 22, 0] } },
      },
      S,
    )
    aKor = new Actor27(
      kor,
      {
        // «два часа жду» — сидит на мешке у перегородки
        wait: { at: P(VSEAT.x, VSEAT.z, -60), seat: 0.42, pose: { bow: 6, armL: ARMS.lap, armR: ARMS.lap, head: [-10, 8, 0] } },
        // «вертлявый старичок» — вскочил, кланяется
        rise: { at: P(-3.65, -1.15, -96), pose: { bow: 28, armL: [30, 20, 40, -10], armR: [40, -20, 60, -20], head: [0, -14, 0] } },
        talk: { at: P(-3.65, -1.15, -100), pose: { bow: 12, armR: [70, -10, 40, -20], armL: ARMS.back, head: [0, -4, 0] } },
        sweet: { at: P(-3.65, -1.15, -100), pose: { bow: 18, armL: [50, 20, 70, -40], armR: [50, -20, 70, -40], head: [0, 0, 12] } },
        dry: { at: P(-3.65, -1.15, -100), pose: { bow: -4, armL: ARMS.back, armR: ARMS.back, head: [0, -8, 0] } },
        lower: { at: P(-3.65, -1.15, -100), pose: { bow: 10, armR: [80, -20, 30, 0], head: [0, 0, 10] } },
        back: { at: P(-3.3, -0.85, -120), pose: { bow: -10, armL: [70, 20, 40, 0], armR: [70, -20, 40, 0], head: [0, -10, 0] }, walk: 0.4 },
        read: { at: P(-3.45, -0.95, -108), pose: { bow: 10, armL: [64, 10, 70, -30], armR: [64, -10, 70, -30], head: [0, 20, 0] } },
        take: { at: P(-3.55, -1.0, -104), pose: { bow: 14, armR: [76, -6, 20, -10], armL: ARMS.back, head: [0, 6, 0] } },
        go: { at: P(-5.6, -0.45, -90), pose: { bow: 8, armL: ARMS.down, armR: ARMS.down }, walk: 0.6 },
        // уходит по мосткам улицы Плеханова
        gate: { at: P(GATE_X + 3.6, 1.15, 90, WALK_Y), pose: { bow: 6, armL: ARMS.back, armR: ARMS.down } },
      },
      S,
    )
    // две вырезки в руках Варфоломеича — «не выпуская их из рук»
    clips = k.group()
    const cm = (kind: 'ad' | 'stanok') => k.mat('#ffffff', { map: clipTex(kind), rough: 0.9, transparent: true, side: THREE.DoubleSide })
    k.plane(0.21, 0.26, cm('ad'), -0.12, 0, 0, { parent: clips, rz: 4 })
    k.plane(0.21, 0.26, cm('stanok'), 0.12, 0, 0.004, { parent: clips, rz: -3 })
    clips.visible = false
    // пять рублей — в руке вдовы, потом у Варфоломеича
    money = k.group()
    k.plane(0.13, 0.065, k.mat('#b8a87a', { rough: 0.9, side: THREE.DoubleSide }), 0, 0, 0, { parent: money })
    money.visible = false
    // ── видение: площадь Свердлова, Остап под копытами огнедышащей лошади ──
    vis = k.group(VX27, 0, 0)
    k.box(14, 0.1, 9, k.mat('#5a4a3a', { rough: 0.9 }), 0, -0.1, -1.5, { parent: vis })
    k.plane(16, 10, k.mat('#ffffff', { map: moscowTex(), rough: 1 }), 0, 4.2, -5.5, { parent: vis })
    // Остап навзничь, голубой гарусный жилет кверху
    const cradle = k.group(-1.2, 0.16, 0.3, { parent: vis })
    cradle.rotation.set(-62 * D2R, 0, -Math.PI / 2)
    const ost = doll(k, OSTAP_VEST, 0, 0, { turn: 0, armL: [100, 30, 20, 0], armR: [60, -40, 30, 0], head: [20, -10, 0] }, { parent: cradle })
    ost.life = 0.4
    // лошадь встаёт на дыбы — поворот вокруг задних копыт
    const pivot = k.group(1.0, 0, 0.1, { parent: vis })
    horse = beast(k, CAB_HORSE, -0.5, 0, { parent: pivot })
    pivot.rotation.z = -0.42
    // номер извозчика на дуге
    board(k, canvasTex('gr-8974', 192, 96, (ctx, w, h) => {
      ctx.fillStyle = '#e8dcc0'
      ctx.fillRect(0, 0, w, h)
      ctx.fillStyle = '#1c1915'
      ctx.font = "700 52px 'Old Standard TT', Georgia, serif"
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText('№ 8974', w / 2, h / 2 + 2)
    }), 0.34, 0.17, 1.9, 1.15, 0.42, { parent: vis, frame: '#2a1e16' })
    // огонь из ноздрей
    const fm = new THREE.SpriteMaterial({ map: softDisc('#ff8a3a', 'gr-flame27'), transparent: true, opacity: 0.9, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })
    flames = Array.from({ length: 8 }, () => {
      const s = new THREE.Sprite(fm.clone())
      s.scale.setScalar(0.3)
      vis!.add(s)
      return s
    })
    const fireL = new THREE.PointLight('#ff7a2a', 3.0, 6, 1.4)
    fireL.position.set(-0.6, 2.2, 0.8)
    vis.add(fireL)
    vis.visible = false
  }

  const hp = new THREE.Vector3()
  const np = new THREE.Vector3()
  k.flagHooks.push((f) => {
    if (!built && f.m27 === '1') build()
    if (!built) return
    goods!.visible = f.zap27 === '1'
    const w = f.w27 ?? ''
    if (w === 'run' && wSt !== 'run') runT0 = S.clock
    wSt = w
    aWid!.go(w)
    aKor!.go(f.v27)
    // «Она была замарана мукой»
    if (f.flour27 === '1' && !floured) {
      flourDoll(wid!)
      floured = true
    }
    clips!.visible = f.v27 === 'read'
    money!.visible = f.w27 === 'pay' || f.v27 === 'take'
    vis!.visible = f.vis27 === '1'
    aim()
  })
  const aim = () => {
    if (wid?.root.visible) {
      const a = aWid!.act
      if (a && wSt !== 'run') {
        const head = (a.seat ? a.seat + 0.8 : 1.5) + (a.at.y ?? 0)
        views.gritsa = { at: [a.at.x, head - 0.1, a.at.z], w: 1.7, h: 1.3, yaw: a.at.x < -4.6 ? 26 : 8, pitch: 6 }
      } else if (wSt === 'run') {
        wid.head.getWorldPosition(hp)
        views.gritsa = { at: [hp.x, hp.y - 0.1, hp.z], w: 2.4, h: 1.8, yaw: -10, pitch: 5 }
      }
    }
    if (kor?.root.visible) {
      const a = aKor!.act
      if (a) views.korob = { at: [a.at.x, (a.seat ? a.seat + 0.72 : 1.32) + (a.at.y ?? 0) - 0.08, a.at.z], w: 1.6, h: 1.2, yaw: a.at.x > GATE_X ? 0 : -26, pitch: 6 }
    }
    if (clips?.visible) {
      clips.getWorldPosition(hp)
      views.vyrezki27 = { at: [hp.x, hp.y, hp.z], w: 0.62, h: 0.5, yaw: -24, pitch: 4 }
    }
  }
  k.anim((t) => {
    if (!built) return
    // бежит по мосткам и голосит
    if (wid && wid.root.visible && wSt === 'run') {
      const p = Math.min(1, (S.clock - runT0) / 7)
      wid.root.position.set(GATE_X + 8.5 - p * 7.0, WALK_Y, 1.1)
      wid.v.turn = -90
      wid.v.armL0 = 150 + Math.sin(t * 7) * 15
      wid.v.armR0 = 150 + Math.sin(t * 7 + 1) * 15
      wid.v.bow = 6 + Math.abs(Math.sin(t * 7)) * 4
      wid.say(0.3)
    }
    if (wid && wid.root.visible && (wSt === 'wail' || wSt === 'oh')) wid.say(0.3)
    if (kor && kor.root.visible) {
      // «вертлявый»: всё время вертится
      kor.v.twist = Math.sin(t * 2.6) * 12
      kor.v.headY = Math.sin(t * 1.9) * 18
    }
    // вырезки — в руках Варфоломеича; деньги — у руки вдовы или у него
    if (clips?.visible && kor) {
      kor.armL.c.getWorldPosition(hp)
      kor.armR.c.getWorldPosition(np)
      clips.position.set((hp.x + np.x) / 2, (hp.y + np.y) / 2 + 0.04, (hp.z + np.z) / 2 + 0.06)
      clips.rotation.set(-0.2, 0.35, 0)
    }
    if (money?.visible) {
      const from = aKor!.st === 'take' && kor ? kor : wid
      if (from) {
        from.armR.c.getWorldPosition(hp)
        money.position.set(hp.x, hp.y - 0.03, hp.z + 0.03)
        money.rotation.set(-0.6, from.root.rotation.y, 0.2)
      }
    }
    // огнедышащая лошадь бьёт копытом
    if (vis?.visible && horse) {
      const q = Math.sin(t * 5)
      horse.legs[0].rotation.z = -0.9 + q * 0.5
      horse.legs[1].rotation.z = -0.6 - q * 0.5
      horse.head.rotation.z = 0.35 + Math.sin(t * 3) * 0.08
      horse.head.getWorldPosition(np)
      flames.forEach((s, i) => {
        const a = (t * 1.8 + i / flames.length) % 1
        s.position.set(np.x - 0.25 - a * 0.9 - VX27, np.y - 0.05 - a * 0.35, np.z + Math.sin(i * 2.3) * 0.08)
        s.scale.setScalar(0.18 + a * 0.5)
        ;(s.material as THREE.SpriteMaterial).opacity = 0.9 * (1 - a)
      })
    }
  })
  k.fx('kopyto', 1.4, (p) => {
    if (!horse) return
    // удар копытом — резкий мах передних ног
    const hit = Math.sin(Math.min(1, p * 2) * Math.PI)
    horse.legs[0].rotation.z = -1.3 + hit * 1.1
  })
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  // гл. XXVII: видение вдовы — «огнедышащая извозчичья лошадь»
  vision: {
    sky: ['#0a0406', '#3a1208', '#8a3414'],
    sun: { dir: [-0.5, 0.4, 0.75], color: '#ff9a5a', power: 2.2 },
    hemi: { sky: '#7a3018', ground: '#1a0c08', power: 0.95 },
    fog: { color: '#2a1008', density: 0.008 },
    exposure: 1.45,
    sat: 0.6,
    ink: '#140604',
    paper: '#f2d6b2',
    vignette: 0.75,
  },
  day: {
    sky: ['#9fb0bc', '#cfd3cc', '#ece4cc'],
    sun: { dir: [0.5, 0.7, 0.55], color: '#fff0d4', power: 2.3 },
    hemi: { sky: '#dcdccf', ground: '#6a5644', power: 1.0 },
    fog: { color: '#d6cfbd', density: 0.004 },
    exposure: 1.3,
    sat: 0.46,
    vignette: 0.45,
  },
  // гл. XIV: «Чертог вдовы Грицацуевой сиял»
  evening: {
    sky: ['#14202c', '#2e3e4a', '#6a6a60'],
    sun: { dir: [0.6, 0.35, 0.6], color: '#8a9ab0', power: 0.45 },
    hemi: { sky: '#4a5464', ground: '#2a2420', power: 0.5 },
    fog: { color: '#1a1c1e', density: 0.005 },
    exposure: 1.55,
    sat: 0.46,
    lit: true,
    ink: '#0e0c0a',
    paper: '#ece2c8',
    vignette: 0.6,
  },
  night: {
    sky: ['#03060a', '#080e14', '#141e28'],
    sun: { dir: [0.6, 0.6, 0.5], color: '#6e84a0', power: 0.32 },
    hemi: { sky: '#3a4456', ground: '#1a1410', power: 0.42 },
    fog: { color: '#0e0c0a', density: 0.005 },
    exposure: 1.6,
    sat: 0.4,
    stars: 0.5,
    ink: '#08060a',
    paper: '#e2d4bc',
    vignette: 0.7,
  },
  dawn: {
    sky: ['#2e3a4c', '#6a7888', '#c8b49a'],
    sun: { dir: [0.75, 0.25, 0.4], color: '#d8c8b0', power: 0.9 },
    hemi: { sky: '#8a96a4', ground: '#3a3028', power: 0.75 },
    fog: { color: '#5a5e62', density: 0.004 },
    exposure: 1.5,
    sat: 0.4,
    vignette: 0.6,
  },
}

const views: Record<string, View3D> = {
  wide: { at: [0, FL + 1.45, -1.0], w: 13.6, h: 5.6, pitch: 4 },
  // дом
  room: { at: [-0.15, FL + 1.25, -1.15], w: 5.4, h: 3.1, pitch: 6 },
  chair: { at: [CHAIR[0] + 0.05, FL + 0.78, CHAIR[2]], w: 1.7, h: 1.3, yaw: 18, pitch: 12 },
  table: { at: [TABLE[0], FL + 0.95, TABLE[2]], w: 2.8, h: 1.7, pitch: 24 },
  hall: { at: [(X0 + XH) / 2, FL + 1.35, -1.3], w: 3.4, h: 2.7, pitch: 5 },
  bedroom: { at: [(XB + X1) / 2, FL + 1.25, -1.4], w: 3.8, h: 2.8, pitch: 8 },
  portrait: { at: [0.05, FL + 1.85, ZB + 0.05], w: 1.25, h: 0.95, pitch: 2 },
  stove: { at: [XB - 0.55, FL + 1.0, -0.75], w: 1.8, h: 2.0, yaw: -16, pitch: 6 },
  icon: { at: [XB - 0.2, FL + 2.1, ZB + 0.25], w: 0.9, h: 0.7, yaw: -28, pitch: 2 },
  buffet: { at: [XH + 0.75, FL + 1.2, ZB + 0.4], w: 1.8, h: 1.6, pitch: 4 },
  // улица
  house: { at: [SX + 0.5, 2.1, 0.8], w: 15, h: 6.2, pitch: 4 },
  street: { at: [SX, 2.4, 2.0], w: 24, h: 9, pitch: 5 },
  gate: { at: [GATE_X + 1.4, 1.4, 1.2], w: 4.6, h: 3.2, pitch: 4 },
  shop: { at: [HOUSE.x0 + 1.2, 2.0, 0.8], w: 3.8, h: 3.4, pitch: 4 },
  plate: { at: [HOUSE.x0 + 1.05, 2.55, 0.3], w: 3.0, h: 1.3, pitch: 2 },
  // говорящие (следуют за куклами)
  ostap: { at: [1.3, FL + 1.6, -0.55], w: 1.35, h: 1.0 },
  ipp: { at: [CHAIR[0], FL + 1.2, CHAIR[2]], w: 1.45, h: 1.1 },
  gritsa: { at: [0.45, FL + 1.45, -0.3], w: 1.35, h: 1.0 },
}

export const gritsa3d: Scene3D = {
  id: 'gritsa',
  title: 'Дом вдовы Грицацуевой',
  fov: 30,
  shadow: { center: [0, 1.2, -1.2], size: 8 },
  liveViews: true,
  cast: [OSTAP_DANDY, IPPOLIT_BALD, GRITSA, ...GUESTS, ...WEDDING_MORE, ...SOSEDKI, KOROB, OSTAP_VEST],
  beasts: [CAB_HORSE],
  defaultTime: 'day',
  times,
  build(k) {
    const Hs = house(k)
    const streetLamp = street(k)
    people(k, Hs, views)
    // гл. XIV — после всего прежнего
    chapter14(k, views)
    // гл. XIX
    chapter19(k, views)
    // гл. XXVII (куклы, запасы и видение — когда сцене впервые приходят флаги главы)
    chapter27(k, views)
    // свет: лампа под абажуром (вечер, ночь), отсвет окон днём
    const lampL = new THREE.PointLight('#ffc878', 0, 7, 1.4)
    lampL.position.set(TABLE[0], FL + H - 0.95, TABLE[2])
    k.root.add(lampL)
    const glowL = new THREE.PointLight('#ff6a3a', 0, 2.2, 1.6)
    glowL.position.set(XB - 0.25, FL + 2.0, ZB + 0.4)
    k.root.add(glowL)
    const fill = new THREE.PointLight('#fff0dc', 1.0, 11, 1.2)
    fill.position.set(0, FL + 2.2, 0.4)
    k.root.add(fill)
    k.timed.push((time, lit) => {
      lampL.intensity = lit ? 2.6 : 0
      ;(Hs.lamp.material as THREE.MeshStandardMaterial).emissiveIntensity = lit ? 1.8 : 0
      ;(streetLamp.material as THREE.MeshStandardMaterial).emissiveIntensity = lit || time === 'night' ? 1.4 : 0
      glowL.intensity = time === 'night' || time === 'evening' || time === 'dawn' ? 0.6 : 0.15
      fill.color.set(time === 'dawn' ? '#a8b4c4' : time === 'night' ? '#4a5a6e' : time === 'evening' ? '#c8a888' : '#fff0dc')
      fill.intensity = time === 'night' ? 0.35 : time === 'evening' ? 0.5 : time === 'dawn' ? 0.7 : 1.1
      Hs.wins.forEach((m) => {
        m.map = yardOutTex(time)
        m.needsUpdate = true
      })
    })
    cameraRig(k, times, { refDist: 10, refZ: ZF, shadowCenter: [0, 1.2, -1.2], follow: true, followZ: -1.2 })
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(gritsa3d.hotspots)) k.ball(0.025, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
  },
  views,
  hotspots: {
    chair: [CHAIR[0], FL + 0.5, CHAIR[2] + 0.1],
    portrait: [0.05, FL + 1.85, ZB + 0.06],
    stove: [XB - 0.5, FL + 0.5, -0.52],
    plate: [HOUSE.x0 - 0.1, 2.47, 0.2],
    shop: [HOUSE.x0 + 1.15, 2.9, 0.2],
    // гл. XIV
    note: [TABLE[0] + 0.4, FL + 0.81, TABLE[2] + 0.15],
    // гл. XIX
    zapiska: [WINS[1].x - 0.02, FL + 2.0, ZB + 0.6],
    propazha: [CHAIR[0], FL + 0.06, CHAIR[2]],
    gazety: [TABLE[0] + 0.1, FL + 0.79, TABLE[2] + 0.1],
  },
}
