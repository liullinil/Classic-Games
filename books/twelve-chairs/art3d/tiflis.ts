// Тифлис — в объёме (глава XXXIX «Землетрясение»): проспект Шота Руставели, ресторан на горе Давида с фуникулёром,
// большой мавританский номер гостиницы «Ориант».
// «…привез их на арбе в Тифлис к одиннадцати часам вечера, в тот самый час, когда вечерняя свежесть вызывает на улицу
// истомившихся после душного дня жителей грузинской столицы»; «— Городок не плох, — сказал Остап, выйдя на проспект
// Шота Руставели»; «стоял молочно-голубой от страха Кислярский в чесучовом костюме и канотье»; «посадил страшных
// знакомцев в экипаж с посеребренными спицами и подножкой и повез их к горе Давида. На вершину этой ресторанной горы
// поднялись по канатной железной дороге. Тифлис в тысячах огней медленно уползал в преисподнюю. Заговорщики
// поднимались прямо к звездам»; «Ресторанные столы были расставлены на траве. Глухо бубнил кавказский оркестр,
// и маленькая девочка, под счастливыми взглядами родителей, по собственному почину танцевала между столиками
// лезгинку»; «были поданы вино, зелень и соленый грузинский сыр»; «чуть не выпал из вагона фуникулера»; «танцуя со
// стулом в большом мавританском номере гостиницы «Ориант»»; «почитать «Зарю Востока»».
//
// Зритель смотрит из +Z в −Z. Три участка вдоль X (тени — за видом):
//   A. Проспект Руставели (x ≈ 0), ночь: мостовая, тротуары, чинары, фонари; за проспектом — оперный театр
//      в мавританском духе, дома с балконами и освещёнными витринами, телеграф; над городом — тёмная гора Давида
//      с цепочкой огней фуникулёра и ресторана на вершине. Гуляющие тифлисцы, Кислярский; фаэтон с посеребренными
//      спицами, подножкой и парой лошадей.
//   B. Гора Давида (x ≈ 600, подальше от горы участка A), ночь: столы на траве под гирляндами огней, оркестр на помосте, девочка пляшет лезгинку;
//      за балюстрадой — обрыв и «Тифлис в тысячах огней» далеко внизу; слева вниз уходит путь фуникулёра, по нему
//      ходит вагон; верхняя станция.
//   C. Номер «Ориант» (x ≈ 800), в разрезе: подковообразные арки, изразцы, резной потолок, тахта, низкий столик с
//      бутылками, зеркало, венские стулья.
//
// Время: night (A, B) · day (C: новые костюмы, неделя пьянства) · morning (C: «на восьмое утро»).
// Флаги:
//   pair  = arrive | chase (Остап догоняет Кислярского) | back (вернулся, тычет Кису в бок) | meet (подходят
//           к Кислярскому) | phaeton (едут в фаэтоне) · funic (B: в вагоне вверх) | table (за столом) | kick (пинок
//           под столом) | drunk (вниз в вагоне: Остап чуть не выпал) · suits (C: новые костюмы) | dance (Остап
//           танцует со стулом и поёт) | drink (неделя пьянства) | paper (восьмое утро: «Заря Востока»)
//   kisl  = stand | talk | table | pay (передаёт пятьсот рублей) | leave | telegraph (A: отправляет телеграмму)
//   crowd = 1 — гуляющие на проспекте;  band = play — оркестр;  girl = dance — девочка пляшет лезгинку
//   food  = wine (вино, зелень, сыр) | shashlyk (и два шашлыка)
//   stains = 1 — костюмы в «разноцветных винных яблоках»
// Виды: A — wide, avenue, chase, poke, meet, kisl, phaeton, spokes, telegraph, telegram · B — funicular, lights,
//   stars, terrace, tables, band, girl, food, kick, money, drunk · C — room, suits, suit, cap, admiral, dance, drink,
//   stains, paper, newspaper; говорящие ostap, ipp, kisl — за куклой (liveViews).
// Предметы: phaeton (экипаж), food (вино, зелень, сыр), money (пятьсот рублей), telegram (телеграмма), suit (серый
//   в яблоках костюм), cap (морская фуражка), newspaper («Заря Востока»).
// (Разработка: ?hotdbg — красные бусины на местах меток.)

import * as THREE from 'three'
import { beast, type Beast } from '../../../src/stage3d/beast'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Arm, type Doll, type Pose } from '../../../src/stage3d/doll'
import type { Flags, Kit, V3 } from '../../../src/stage3d/kit'
import { canvasTex, plaster, signTex, speckle, stains } from '../../../src/stage3d/textures'
import { IPP_BEGGAR_HAT, IPPOLIT_WHITE, KISL_SUMMER, LEZGIN_GIRL, ORCHESTRA, OSTAP_DUSTY, OSTAP_GREY, PARENTS, PHAETON_DRIVER, TIFLIS_FOLK, WAITER } from './cast/ch39'
import { CAB_HORSE, CAB_HORSE_GREY } from './parts/cab'
import { arch } from './parts/cutaway'
import { rod, soft, type P2 } from './parts/shapes'
import { glass, lampPost, mountain, roundTree, type Lamp } from './parts/summer'
import { Cue, clamp, cobbleTex, inHand, slabTex, smooth } from './parts/town'
import { addStains, type Stains } from './parts/winestains'

const INK = '#1c1915'
const PAPER = '#efe6d0'
const RED = '#c8321f'

// ───────────── участки ─────────────

const XA = 0
const XB = 600
const XC = 800
/** A: фасады — в плоскости z = FAC_Z; мостовая — z ∈ [ROAD0, ROAD1]. */
const FAC_Z = -9
const ROAD0 = -5
const ROAD1 = 1.2
/** Где стоит Кислярский, где — фаэтон, телеграф. */
const KISL_AT: [number, number] = [XA + 6.4, -6.2]
const PHAETON_AT: [number, number] = [XA + 12.5, -1.7]
const TELEGRAPH_X = XA - 21
/** B: терраса на вершине — y = 0; балюстрада над обрывом — z = EDGE_Z; путь фуникулёра — x = TRACK_X. */
const EDGE_Z = -6.5
const TRACK_X = XB - 11
const TRACK_SLOPE = 0.52
/** Столы: [x, z]; первый — концессионеров. */
const TABLES: [number, number][] = [
  [XB + 1, 0.6],
  [XB + 5.4, -2.4],
  [XB + 6.2, 2.8],
]
const BAND_AT: [number, number] = [XB - 4.4, -3.6]
/** C: номер в разрезе — пол y = 0. */
const ROOM = { x0: XC - 6.5, x1: XC + 6.5, z0: -6, z1: 2, h: 4.6 }
const DIVAN: [number, number] = [XC - 4.6, -3.4]
const LOWTABLE: [number, number] = [XC - 2.6, -2.2]
const MIRROR: [number, number] = [XC + 6.4, -2.4]

const STAND: Pose = { legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], sit: false, lean: 0, twist: 0, bow: 0, head: [0, 0, 0], armL: ARMS.down, armR: ARMS.down }
const SITP = (seat: number, more: Pose = {}): Pose => ({ ...STAND, sit: true, seat, armL: ARMS.lap, armR: ARMS.lap, ...more })
const HIP: Arm = [-15, 45, 100, -90]
const POKE: Arm = [60, -30, 30, -10]
const DRINK: Arm = [128, -14, 128, -30]
const READ: Arm = [56, -14, 96, -46]

// ───────────── фактуры ─────────────

/** Изразцы мавританского номера: восьмиконечные звёзды, бордюр. */
function tileTex(): THREE.CanvasTexture {
  return canvasTex('tfl-tiles', 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#e6dcc4'
    ctx.fillRect(0, 0, w, h)
    const n = 4
    const c = w / n
    for (let i = 0; i < n; i++)
      for (let j = 0; j < n; j++) {
        const x = i * c + c / 2
        const y = j * c + c / 2
        ctx.save()
        ctx.translate(x, y)
        for (const [r, col] of [[c * 0.46, '#2e5a7a'], [c * 0.34, '#e6dcc4'], [c * 0.22, '#b8862e']] as const) {
          ctx.fillStyle = col
          ctx.beginPath()
          for (let k = 0; k < 16; k++) {
            const a = (k / 16) * Math.PI * 2
            const rr = k % 2 ? r * 0.72 : r
            ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr)
          }
          ctx.closePath()
          ctx.fill()
        }
        ctx.restore()
        ctx.strokeStyle = 'rgba(40,40,50,0.35)'
        ctx.lineWidth = 2
        ctx.strokeRect(i * c, j * c, c, c)
      }
    stains(ctx, w, h, rnd, 6, 0.08, 0.5)
    speckle(ctx, w, h, rnd, 1500, 0.05)
  })
}

/** Полосатая кладка мавританского фасада: охра и белёсый камень. */
function moorTex(): THREE.CanvasTexture {
  return canvasTex('tfl-moor', 512, 512, (ctx, w, h, rnd) => {
    for (let y = 0; y < h; y += 32) {
      ctx.fillStyle = (y / 32) % 2 ? '#d8c8a4' : '#b8865a'
      ctx.fillRect(0, y, w, 32)
    }
    stains(ctx, w, h, rnd, 14, 0.14, 0.4)
    speckle(ctx, w, h, rnd, 3000, 0.08)
  })
}

/** Резной расписной потолок: кессоны с розетками. */
function ceilTex(): THREE.CanvasTexture {
  return canvasTex('tfl-ceil', 256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#5a3a24'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 4; i++)
      for (let j = 0; j < 4; j++) {
        const x = i * 64 + 32
        const y = j * 64 + 32
        ctx.fillStyle = '#8a2a1e'
        ctx.fillRect(x - 26, y - 26, 52, 52)
        ctx.fillStyle = '#c9a24a'
        ctx.beginPath()
        for (let k = 0; k < 16; k++) {
          const a = (k / 16) * Math.PI * 2
          const r = k % 2 ? 9 : 20
          ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r)
        }
        ctx.fill()
      }
  })
}

/** Газета «Заря Востока»: шапка, колонки и та самая заметка о театре Колумба. */
function zaryaTex(): THREE.CanvasTexture {
  return canvasTex('tfl-zarya', 512, 640, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#ece4cc'
    ctx.fillRect(0, 0, w, h)
    const serif = "'Old Standard TT', Georgia, serif"
    ctx.fillStyle = INK
    ctx.textAlign = 'center'
    ctx.font = `700 64px ${serif}`
    ctx.fillText('ЗАРЯ ВОСТОКА', w / 2, 74)
    ctx.fillRect(24, 92, w - 48, 4)
    ctx.font = `400 16px ${serif}`
    ctx.fillText('ТИФЛИС · 4 СЕНТЯБРЯ 1927 г.', w / 2, 116)
    ctx.fillRect(24, 126, w - 48, 2)
    // колонки серого набора
    ctx.fillStyle = 'rgba(40,36,30,0.55)'
    for (let col = 0; col < 3; col++)
      for (let y = 150; y < h - 30; y += 9) if (!(col === 1 && y > 300 && y < 470)) ctx.fillRect(30 + col * 158, y, 140 - (rnd() < 0.1 ? 40 : 0), 4)
    // заметка о театре Колумба — обведена карандашом
    ctx.fillStyle = INK
    ctx.font = `700 13px ${serif}`
    ctx.fillText('ТЕАТРАЛЬНАЯ ХРОНИКА', 258, 318)
    ctx.font = `400 12px ${serif}`
    const lines = ['Вчера, 3 сентября, закончив', 'гастроли в Тифлисе, выехал', 'на гастроли в Ялту Московский', 'театр Колумба. Театр', 'предполагает пробыть в Крыму', 'до начала зимнего сезона', 'в Москве.']
    lines.forEach((l, i) => ctx.fillText(l, 258, 342 + i * 16))
    ctx.strokeStyle = RED
    ctx.lineWidth = 3
    ctx.beginPath()
    ctx.ellipse(258, 388, 92, 92, 0, 0, Math.PI * 2)
    ctx.stroke()
    stains(ctx, w, h, rnd, 6, 0.12, 0.4)
  })
}

/** Бланк телеграммы Кислярского: «Еду твоему совету Крым всякий случай готовь корзинку». */
function telegramTex(): THREE.CanvasTexture {
  return canvasTex('tfl-telegram', 512, 360, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#e8e0c4'
    ctx.fillRect(0, 0, w, h)
    const serif = "'Old Standard TT', Georgia, serif"
    const sans = "'Oswald Variable', 'Oswald', 'Arial Narrow', sans-serif"
    ctx.fillStyle = INK
    ctx.textAlign = 'center'
    ctx.font = `700 34px ${sans}`
    ctx.fillText('ТЕЛЕГРАММА', w / 2, 52)
    ctx.fillRect(30, 66, w - 60, 2)
    ctx.textAlign = 'left'
    ctx.font = `400 16px ${serif}`
    ctx.fillText('Куда: СТАРГОРОД', 40, 98)
    ctx.fillText('Кому: КИСЛЯРСКОЙ Генриетте', 40, 122)
    ctx.fillRect(30, 136, w - 60, 1)
    // наклеенные ленты с текстом
    for (const [y, t] of [[176, 'ЕДУ ТВОЕМУ СОВЕТУ КРЫМ'], [216, 'ВСЯКИЙ СЛУЧАЙ'], [256, 'ГОТОВЬ КОРЗИНКУ']] as const) {
      ctx.fillStyle = '#f6f2e6'
      ctx.fillRect(40, y - 22, w - 80, 30)
      ctx.fillStyle = INK
      ctx.font = `600 22px ${sans}`
      ctx.fillText(t, 54, y)
    }
    ctx.font = `400 14px ${serif}`
    ctx.fillText('Подал: Тифлис, 12 ч. ночи', 40, 318)
    stains(ctx, w, h, rnd, 5, 0.1, 0.5)
  })
}

// ───────────── A. проспект Руставели ─────────────

interface Avenue {
  lamps: Lamp[]
  windows: THREE.Mesh[]
  telegram: THREE.Mesh
}

/** Мавританский фасад: полосатая кладка, подковообразные арки, угловая башенка с куполом. */
function opera(k: Kit, x0: number, x1: number, z: number, windows: THREE.Mesh[]): void {
  const g = k.group()
  const moor = k.tex(moorTex(), [4, 4], { rough: 0.85 })
  const trim = k.mat('#ece2cc', { rough: 0.8 })
  const w = x1 - x0
  const H = 11
  // фасад с арками (подковы — арки чуть сужены книзу)
  const holes: P2[][] = []
  for (let i = 0; i < 5; i++) holes.push(arch(1.4 + i * (w - 2.8) / 5 + 0.3, 0, (w - 2.8) / 5 - 0.6, 4.2, 12))
  for (let i = 0; i < 7; i++) holes.push(arch(1.2 + i * (w - 2.4) / 7 + 0.4, 6.0, (w - 2.4) / 7 - 0.8, 3.2, 10))
  k.extrude([[0, 0], [w, 0], [w, H], [0, H]], 0.6, moor, x0, 0, z, { parent: g, holes })
  k.box(w - 0.6, H - 0.5, 9, k.mat('#2a2420', { rough: 0.9 }), x0 + w / 2, 0, z - 0.6 - 4.6, { parent: g })
  // карниз с зубцами
  k.box(w + 0.6, 0.4, 1.0, trim, x0 + w / 2, H, z - 0.3, { parent: g })
  for (let x = x0 + 0.3; x < x1; x += 0.9) k.box(0.4, 0.5, 0.5, trim, x, H + 0.4, z - 0.1, { parent: g, cast: false })
  // угловые башенки с куполами
  for (const tx of [x0 + 0.9, x1 - 0.9]) {
    k.cyl(1.0, 1.0, 3.4, moor, tx, H, z - 0.4, { parent: g, seg: 12 })
    const dome = new THREE.Mesh(new THREE.SphereGeometry(1.05, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), k.mat('#4a5a52', { rough: 0.6, metal: 0.3 }))
    dome.position.set(tx, H + 3.4, z - 0.4)
    dome.scale.set(1, 1.35, 1)
    g.add(dome)
    k.cyl(0.02, 0.06, 0.8, k.mat('#c9a24a', { rough: 0.3, metal: 0.8 }), tx, H + 4.8, z - 0.4, { parent: g, seg: 6 })
  }
  k.bake(g)
  // в арках — освещённые двери и окна
  for (let i = 0; i < 5; i++) {
    const m = k.plane((w - 2.8) / 5 - 0.8, 3.2, k.mat('#2a2622', { rough: 0.8 }), x0 + 1.4 + i * (w - 2.8) / 5 + 0.3 + ((w - 2.8) / 5 - 0.6) / 2, 1.6, z - 0.5)
    windows.push(m)
  }
  const name = signTex('tfl-opera', 8, 0.9, [{ text: 'ГОСУДАРСТВЕННЫЙ ОПЕРНЫЙ ТЕАТР', size: 0.36, color: INK, serif: true, ls: 0.1 }], { bg: '#ece2cc', worn: 0.2, pad: 0.06 })
  k.plane(Math.min(w - 2, 8), 0.9, k.mat('#ffffff', { map: name, rough: 0.7 }), x0 + w / 2, 4.9, z + 0.02)
}

/** Доходный дом с балконами и витринами первого этажа. */
function house(k: Kit, x0: number, w: number, z: number, floors: number, color: string, key: string, sign: string | null, windows: THREE.Mesh[]): void {
  const g = k.group()
  const wall = k.tex(plaster(color, { worn: 0.5, key }), [3, 3], { rough: 0.9 })
  const trim = k.mat('#ece4d2', { rough: 0.8 })
  const iron = k.mat('#24211e', { rough: 0.5, metal: 0.4 })
  const fh = 3.6
  const H = fh * floors + 0.6
  k.box(w, H, 10, wall, x0 + w / 2, 0, z - 5, { parent: g })
  k.box(w + 0.4, 0.3, 0.6, trim, x0 + w / 2, H, z + 0.1, { parent: g })
  const nw = Math.max(2, Math.floor(w / 2.6))
  for (let f = 0; f < floors; f++)
    for (let i = 0; i < nw; i++) {
      const x = x0 + (w / nw) * (i + 0.5)
      const y = 0.6 + f * fh + (f === 0 ? 0.3 : 0.8)
      const wh = f === 0 ? 2.6 : 1.9
      const win = k.plane(f === 0 ? 1.7 : 1.1, wh, k.mat('#24282a', { rough: 0.3, metal: 0.3 }), x, y + wh / 2, z + 0.02)
      if (f === 0 || (i + f) % 3 !== 0) windows.push(win)
      if (f > 0) {
        // балкон с кованой решёткой
        k.box(1.6, 0.1, 0.7, trim, x, y - 0.15, z + 0.35, { parent: g })
        k.box(1.6, 0.06, 0.04, iron, x, y + 0.75, z + 0.68, { parent: g, cast: false })
        for (let b = -0.75; b <= 0.76; b += 0.15) k.box(0.025, 0.85, 0.025, iron, x + b, y - 0.05, z + 0.68, { parent: g, cast: false })
      }
    }
  k.bake(g)
  if (sign) {
    const t = signTex(`tfl-sign-${key}`, Math.min(w - 1, 7), 0.6, [{ text: sign, size: 0.3, color: PAPER, serif: true, ls: 0.1 }], { bg: '#2a2622', border: '#c9a24a', worn: 0.3, pad: 0.06 })
    k.plane(Math.min(w - 1, 7), 0.6, k.mat('#ffffff', { map: t, rough: 0.6 }), x0 + w / 2, 3.35, z + 0.06)
  }
}

/** Чинара: толстый пятнистый ствол, широкая крона. */
function plane(k: Kit, x: number, z: number, h: number, seed: number): void {
  roundTree(k, x, z, h, { seed, leaf: '#4e6a3a', bark: '#8a8270' })
}

function avenue(k: Kit): Avenue {
  const g = k.group()
  const windows: THREE.Mesh[] = []
  // мостовая и тротуары
  k.plane(110, ROAD1 - ROAD0, k.texN(cobbleTex(), 110 / 2.2, (ROAD1 - ROAD0) / 2.2, { rough: 0.9 }), XA, 0.005, (ROAD0 + ROAD1) / 2, { rx: -90, receive: true, parent: g })
  const slab = k.texN(slabTex(), 110 / 1.6, 4 / 1.6, { rough: 0.85 })
  k.box(110, 0.16, ROAD0 - FAC_Z, slab, XA, 0, (FAC_Z + ROAD0) / 2, { parent: g })
  k.box(110, 0.16, 5, slab, XA, 0, ROAD1 + 2.5, { parent: g })
  k.plane(110, 30, k.mat('#3a362e', { rough: 1 }), XA, -0.01, ROAD1 + 19, { rx: -90, receive: true, parent: g })
  k.bake(g)
  // за проспектом: опера, дома с витринами, телеграф
  opera(k, XA - 14, XA + 3, FAC_Z, windows)
  house(k, XA + 4, 12, FAC_Z, 3, '#d8ccb0', 'tfl-h1', 'ГАЛАНТЕРЕЯ · ПАРФЮМЕРИЯ', windows)
  house(k, XA + 17, 11, FAC_Z + 0.2, 2, '#cfc2a2', 'tfl-h2', 'ВИНА КАХЕТИИ', windows)
  house(k, XA - 30, 15, FAC_Z, 2, '#d2c6aa', 'tfl-h3', null, windows)
  // телеграф: «Через полчаса он отправил жене в Старгород телеграмму»
  const tg = signTex('tfl-telegraph', 4, 0.6, [{ text: 'ПОЧТА · ТЕЛЕГРАФ', size: 0.32, color: PAPER, ls: 0.12 }], { bg: '#24325a', border: PAPER, worn: 0.3, pad: 0.06 })
  k.plane(4, 0.6, k.mat('#ffffff', { map: tg, rough: 0.6 }), TELEGRAPH_X, 3.35, FAC_Z + 0.06)
  // окошко телеграфа и бланк на прилавке
  k.box(2.4, 0.08, 0.5, k.mat('#5a4430', { rough: 0.7 }), TELEGRAPH_X, 1.0, FAC_Z + 0.25)
  const telegram = k.plane(0.3, 0.21, k.mat('#ffffff', { map: telegramTex(), rough: 0.9 }), TELEGRAPH_X - 0.3, 1.085, FAC_Z + 0.28, { rx: -90 })
  // чинары и фонари вдоль тротуаров
  for (const [x, i] of [[-38, 1], [-25, 2], [9.5, 5], [22, 6], [34, 7]] as const) plane(k, XA + x, FAC_Z + 1.6, 9 + (i % 3), i)
  for (const [x, i] of [[-30, 8], [30, 10]] as const) plane(k, XA + x, ROAD1 + 3.6, 9, i)
  const lamps: Lamp[] = []
  for (const x of [-18, 6]) lamps.push(lampPost(k, XA + x, ROAD0 - 0.4, { h: 4.2, light: true, power: 8 }))
  for (const x of [-30, -6, 18, 30]) lamps.push(lampPost(k, XA + x, ROAD0 - 0.4, { h: 4.2 }))
  // фонарь на ближнем тротуаре — светит на мостовую и в лица
  lamps.push(lampPost(k, XA + 4, ROAD1 + 1.0, { h: 4.2, light: true, power: 9 }))
  // гора Давида над городом: тёмная, с цепочкой огней фуникулёра по склону и рестораном на вершине
  const MT = { x: XA - 6, z: -300, r: 230, h: 150 }
  mountain(k, MT.x, MT.z, MT.r, MT.h, { seed: 7, color: '#2a2e26', groves: 50 })
  const surf = (fr: number) => Math.pow(Math.sqrt(Math.max(0, 1 - fr * fr)), 0.85) * MT.h
  const lights: number[] = []
  for (let i = 0; i <= 44; i++) {
    const fr = 1 - (i / 44) * 0.97
    lights.push(MT.x - 4 + (i / 44) * 8, surf(fr) + 1.2, MT.z + fr * MT.r)
  }
  for (let i = 0; i < 24; i++) lights.push(MT.x - 6 + (i % 12) * 1.4, MT.h + 1.5 + Math.floor(i / 12) * 2, MT.z + 6 + (i % 5))
  const lg = new THREE.BufferGeometry()
  lg.setAttribute('position', new THREE.Float32BufferAttribute(lights, 3))
  const lp = new THREE.Points(lg, new THREE.PointsMaterial({ color: 0xffd890, size: 3.2, sizeAttenuation: true, fog: false, transparent: true, depthWrite: false }))
  k.root.add(lp)
  k.timed.push((_t, lit) => (lp.visible = lit))
  return { lamps, windows, telegram }
}

// ───────────── фаэтон ─────────────

interface Phaeton {
  root: THREE.Group
  wheels: THREE.Group[]
  horses: Beast[]
  /** Места: сзади двое, впереди — откидное сиденье (лицом назад), козлы. */
  seats: V3[]
  box: V3
}

/** Тифлисский фаэтон: лаковый кузов, поднятый верх, колёса с посеребренными спицами, подножка, пара лошадей. */
function phaeton(k: Kit, x: number, z: number): Phaeton {
  const root = k.group(x, 0, z)
  const g = k.group(0, 0, 0, { parent: root })
  const lac = k.mat('#161414', { rough: 0.3, metal: 0.2 })
  const silver = k.mat('#d8dcde', { rough: 0.2, metal: 0.95 })
  const leather = k.mat('#3a2a22', { rough: 0.6 })
  const iron = k.mat('#2a2826', { rough: 0.5, metal: 0.5 })
  const wheels: THREE.Group[] = []
  for (const [wx, r] of [[-0.9, 0.56], [0.75, 0.42]] as const)
    for (const s of [-1, 1]) {
      const w = k.group(wx, r, s * 0.7, { parent: root })
      w.add(new THREE.Mesh(new THREE.TorusGeometry(r, 0.03, 6, 26), lac))
      w.add(new THREE.Mesh(new THREE.TorusGeometry(r + 0.012, 0.012, 4, 26), iron))
      // «посеребренные спицы»
      for (let i = 0; i < 7; i++) {
        const sp = new THREE.Mesh(new THREE.BoxGeometry(0.02, r * 2 - 0.05, 0.02), silver)
        sp.rotation.z = (i / 7) * Math.PI
        w.add(sp)
      }
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.14, 10), silver)
      hub.rotation.x = Math.PI / 2
      w.add(hub)
      wheels.push(w)
    }
  k.box(1.9, 0.05, 1.0, iron, -0.05, 0.6, 0, { parent: g })
  // кузов: корыто с выгнутыми боками, сиденье сзади, поднятый кожаный верх
  k.box(1.5, 0.42, 1.12, lac, -0.4, 0.66, 0, { parent: g })
  k.box(1.54, 0.04, 1.16, silver, -0.4, 1.08, 0, { parent: g })
  soft(k, 0.55, 0.16, 1.0, 0.05, leather, -0.78, 1.04, 0, g)
  soft(k, 0.12, 0.55, 1.04, 0.05, leather, -1.08, 1.12, 0, g)
  const hood = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 1.12, 16, 1, true, Math.PI, Math.PI / 2), k.mat('#1e1a18', { rough: 0.7, side: THREE.DoubleSide }))
  hood.rotation.x = Math.PI / 2
  hood.position.set(-0.55, 1.2, 0)
  hood.castShadow = true
  g.add(hood)
  // откидное сиденье впереди — лицом назад
  soft(k, 0.36, 0.12, 0.9, 0.04, leather, 0.1, 1.0, 0, g)
  // козлы, подножка
  k.box(0.1, 0.6, 0.8, lac, 0.42, 0.92, 0, { parent: g })
  soft(k, 0.34, 0.12, 0.8, 0.04, leather, 0.62, 1.48, 0, g)
  for (const s of [-1, 1]) {
    // «подножка» — блестящая ступенька у дверцы
    k.box(0.3, 0.03, 0.16, silver, -0.2, 0.36, s * 0.66, { parent: g })
    k.box(0.03, 0.28, 0.03, silver, -0.2, 0.37, s * 0.6, { parent: g })
  }
  // дышло
  rod(k, [0.75, 0.5, 0], [3.3, 0.85, 0], 0.035, k.mat('#3a2a1e', { rough: 0.7 }), g, 6)
  k.bake(g)
  const horses = [CAB_HORSE, CAB_HORSE_GREY].map((L, i) => {
    const h = beast(k, L, 2.5, (i ? -1 : 1) * 0.36, { parent: root })
    h.root.rotation.y = Math.PI
    return h
  })
  return { root, wheels, horses, seats: [[-0.72, 0, 0.26], [-0.72, 0, -0.26], [0.12, 0, 0]], box: [0.64, 0, 0] }
}

// ───────────── B. гора Давида ─────────────

interface David {
  car: THREE.Group
  bulbs: THREE.Mesh[]
  food: THREE.Group
  shashlyk: THREE.Group
  money: THREE.Group
  city: THREE.Points
}

/** Точка на пути фуникулёра: s — метры от верхней станции вниз. */
const trackAt = (s: number): V3 => {
  const d = s / Math.hypot(1, TRACK_SLOPE)
  return [TRACK_X, -d * TRACK_SLOPE, EDGE_Z + 1.2 - d]
}

function david(k: Kit): David {
  const g = k.group()
  // терраса на траве; обрыв за балюстрадой
  k.plane(40, 24, k.mat('#4a5638', { rough: 1 }), XB, 0, 4, { rx: -90, receive: true, parent: g })
  const stone = k.mat('#c8bea8', { rough: 0.8 })
  k.box(32, 0.14, 0.4, stone, XB + 4, 0.9, EDGE_Z, { parent: g })
  for (let x = XB - 11.6; x <= XB + 19.6; x += 0.5) k.cyl(0.07, 0.09, 0.9, stone, x, 0, EDGE_Z, { parent: g, seg: 6, cast: false })
  // столы на траве: белые скатерти, венские стулья
  const cloth = k.mat('#f2ece0', { rough: 0.8 })
  const wood = k.mat('#3a2a1e', { rough: 0.6 })
  for (const [x, z] of TABLES) {
    k.cyl(0.6, 0.6, 0.06, cloth, x, 0.72, z, { parent: g, seg: 18 })
    k.cyl(0.62, 0.6, 0.24, cloth, x, 0.5, z, { parent: g, seg: 18 })
    k.cyl(0.05, 0.08, 0.5, wood, x, 0, z, { parent: g, seg: 8 })
  }
  // помост оркестра
  k.box(3.2, 0.3, 2.2, k.mat('#5a4430', { rough: 0.8 }), BAND_AT[0], 0, BAND_AT[1], { parent: g })
  // верхняя станция фуникулёра: аркада под черепицей
  const st = k.group(TRACK_X, 0, EDGE_Z + 2.4)
  const wall = k.tex(plaster('#d8ccb0', { worn: 0.5, key: 'tfl-station' }), [3, 3], { rough: 0.9 })
  for (const dx of [-1.8, 1.8]) k.box(0.4, 3.2, 4.4, wall, dx, 0, 0, { parent: st })
  k.box(4.4, 0.5, 4.6, k.mat('#8a4a30', { rough: 0.8 }), 0, 3.2, 0, { parent: st })
  k.bake(st)
  k.bake(g)
  // путь фуникулёра: рельсы на эстакаде вниз по склону
  const rails = k.group()
  const iron = k.mat('#2a2826', { rough: 0.5, metal: 0.5 })
  const L = 260
  const len = Math.hypot(L, L * TRACK_SLOPE)
  for (const dx of [-0.6, 0.6]) {
    const r = k.box(0.08, 0.1, len, iron, TRACK_X + dx, -0.05, EDGE_Z + 1.2 - L / 2, { parent: rails })
    r.position.y = -(L * TRACK_SLOPE) / 2 - 0.05
    r.rotation.x = Math.atan(TRACK_SLOPE)
  }
  for (let s = 2; s < len; s += 1.4) {
    const [px, py, pz] = trackAt(s)
    k.box(1.6, 0.08, 0.2, k.mat('#3a3028', { rough: 0.9 }), px, py - 0.18, pz, { parent: rails, cast: false })
  }
  for (let s = 10; s < len; s += 12) {
    const [px, py, pz] = trackAt(s)
    k.box(1.2, 6, 0.4, k.mat('#5a5448', { rough: 0.9 }), px, py - 6.2, pz, { parent: rails, cast: false })
  }
  k.bake(rails)
  // вагон фуникулёра: ступенчатый кузов с окнами, на наклонной раме
  const car = k.group(0, 0, 0)
  const body = k.group(0, 0, 0, { parent: car })
  body.rotation.x = -Math.atan(TRACK_SLOPE)
  const paint = k.mat('#6a2a22', { rough: 0.5 })
  const cream = k.mat('#e8dcc0', { rough: 0.6 })
  k.box(2.2, 0.5, 5.4, paint, 0, 0.2, 0, { parent: body })
  for (const [dz, dy] of [[-1.8, 0], [0, 0], [1.8, 0]] as const) {
    k.box(2.2, 0.1, 1.8, cream, 0, 0.7 + dy, dz, { parent: body })
    for (const s of [-1, 1]) k.box(0.08, 1.9, 0.08, paint, s * 1.06, 0.7, dz - 0.86, { parent: body })
  }
  k.box(2.3, 0.12, 5.6, paint, 0, 2.6, 0, { parent: body })
  const winLit = k.glow('#f2c261', 0.85)
  for (const s of [-1, 1]) k.plane(5.2, 0.4, winLit, s * 1.1, 2.3, 0, { parent: body, ry: s * 90 })
  // свет в вагоне
  const inner = new THREE.PointLight(new THREE.Color('#ffd49a'), 6, 7, 1.4)
  inner.position.set(0, 2.2, 0)
  body.add(inner)
  car.visible = false
  // гирлянды огней над столами
  const bulbs: THREE.Mesh[] = []
  const posts: V3[] = [[XB - 6, 3.2, 4], [XB - 6, 3.2, -4.6], [XB + 9, 3.2, -4.6], [XB + 9, 3.2, 5]]
  for (const p of posts) k.cyl(0.05, 0.06, 3.2, wood, p[0], 0, p[2], { cast: false })
  const off = k.mat('#d8d0bc', { rough: 0.3 })
  for (let i = 0; i < 4; i++) {
    const a = posts[i]
    const b = posts[(i + 1) % 4]
    for (let t = 0.1; t < 1; t += 0.11) {
      const sag = Math.sin(t * Math.PI) * 0.5
      bulbs.push(k.ball(0.06, off, a[0] + (b[0] - a[0]) * t, 3.1 - sag, a[2] + (b[2] - a[2]) * t, { seg: 6, cast: false }))
    }
  }
  const fill = new THREE.PointLight(new THREE.Color('#ffd49a'), 0, 18, 1.3)
  fill.position.set(XB + 1, 3, 0)
  k.root.add(fill)
  k.timed.push((_t, lit) => {
    fill.intensity = lit ? 14 : 0
    const m = lit ? k.glow('#ffe2a8') : off
    for (const b of bulbs) b.material = m
  })
  // на столе концессионеров: вино, зелень, соленый сыр; потом — два шашлыка
  const food = k.group(TABLES[0][0], 0.78, TABLES[0][1])
  const bottle = k.mat('#3a1a1e', { rough: 0.2, metal: 0.2 })
  k.cyl(0.045, 0.045, 0.24, bottle, -0.2, 0, -0.15, { parent: food, seg: 10 })
  k.cyl(0.015, 0.03, 0.1, bottle, -0.2, 0.24, -0.15, { parent: food, seg: 8 })
  k.box(0.08, 0.06, 0.005, k.mat('#f0e6c8', { rough: 0.8 }), -0.2, 0.08, -0.105, { parent: food, cast: false })
  for (const [x, z] of [[0.18, 0.2], [-0.3, 0.22], [0.3, -0.12]] as const) glass(k, food, x, 0, z, 1.1)
  // зелень — пучки кинзы и тархуна
  const herb = k.mat('#3e6a2e', { rough: 0.9 })
  for (let i = 0; i < 7; i++) k.ball(0.04, herb, 0.05 + Math.cos(i * 1.7) * 0.07, 0.03, 0.02 + Math.sin(i * 1.7) * 0.05, { parent: food, seg: 6, scale: [1, 0.6, 1.6] })
  k.cyl(0.13, 0.12, 0.015, k.mat('#f0ece2', { rough: 0.5 }), 0.05, 0, 0.02, { parent: food, seg: 14 })
  // соленый грузинский сыр — белые ломти
  for (let i = 0; i < 3; i++) k.box(0.1, 0.05, 0.07, k.mat('#fbf8ee', { rough: 0.6 }), -0.1 + i * 0.07, 0.016, -0.19 + (i % 2) * 0.03, { parent: food, ry: i * 25 })
  k.cyl(0.12, 0.11, 0.015, k.mat('#f0ece2', { rough: 0.5 }), -0.03, 0, -0.18, { parent: food, seg: 14 })
  const shashlyk = k.group(TABLES[0][0], 0.78, TABLES[0][1])
  const meat = k.mat('#6a3a22', { rough: 0.8 })
  for (const dz of [0.25, -0.0]) {
    k.cyl(0.14, 0.13, 0.015, k.mat('#f0ece2', { rough: 0.5 }), 0.32, 0, dz, { parent: shashlyk, seg: 14 })
    rod(k, [0.18, 0.04, dz], [0.46, 0.04, dz + 0.04], 0.004, k.mat('#a8a8a4', { rough: 0.3, metal: 0.8 }), shashlyk, 4)
    for (let i = 0; i < 4; i++) k.ball(0.032, meat, 0.22 + i * 0.065, 0.04, dz + i * 0.01, { parent: shashlyk, seg: 6, cast: false })
  }
  shashlyk.visible = false
  // пятьсот рублей — пачка червонцев
  const money = k.group(TABLES[0][0] + 0.1, 0.785, TABLES[0][1] + 0.3)
  for (let i = 0; i < 6; i++) k.box(0.15, 0.003, 0.075, k.mat('#c8b07a', { rough: 0.9 }), 0, i * 0.003, 0, { parent: money, ry: i * 6, cast: false })
  money.visible = false
  // «Тифлис в тысячах огней» — далеко внизу, за обрывом
  const pts: number[] = []
  let s = 12345
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647)
  for (let i = 0; i < 6400; i++) {
    const zz = -70 - Math.pow(rnd(), 0.7) * 820
    const spread = 120 + (-zz) * 0.9
    // гуще — вдоль «улиц»
    const street = rnd() < 0.45
    const xx = street ? XB + Math.round((rnd() - 0.5) * 14) * (spread / 7) + (rnd() - 0.5) * 4 : XB + (rnd() - 0.5) * 2 * spread
    pts.push(xx, -265 + rnd() * 6, zz)
  }
  const cg = new THREE.BufferGeometry()
  cg.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3))
  const city = new THREE.Points(cg, new THREE.PointsMaterial({ color: 0xffd28a, size: 3.2, sizeAttenuation: true, fog: false, transparent: true, depthWrite: false }))
  k.root.add(city)
  // звёзды над горой (общие звёзды неба стоят над первым участком)
  const sp: number[] = []
  for (let i = 0; i < 700; i++) {
    const a = rnd() * Math.PI * 2
    const e = 0.08 + rnd() * 1.3
    const r = 480
    sp.push(XB + Math.cos(a) * Math.cos(e) * r, Math.sin(e) * r * 0.8 + 20, -60 + Math.sin(a) * Math.cos(e) * r)
  }
  const sg = new THREE.BufferGeometry()
  sg.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3))
  const stars = new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xe8f2e4, size: 1.6, sizeAttenuation: true, fog: false, transparent: true, depthWrite: false }))
  k.root.add(stars)
  k.timed.push((time) => (stars.visible = time === 'night'))
  // тёмная земля под огнями
  k.plane(2400, 1400, k.mat('#141614', { rough: 1 }), XB, -267, -600, { rx: -90 })
  return { car, bulbs, food, shashlyk, money, city }
}

// ───────────── C. номер «Ориант» ─────────────

interface Oriant {
  chair: THREE.Group
  bottles: THREE.Group
  paper: THREE.Group
  sun: THREE.PointLight
}

/** Венский стул: гнутые ножки, круглое сиденье, спинка-кольцо. Стоит лицом к +Z. */
function viennese(k: Kit, parent: THREE.Object3D, x: number, z: number, ry: number): THREE.Group {
  const g = k.group(x, 0, z, { parent, ry })
  const w = k.mat('#3a2418', { rough: 0.5 })
  k.cyl(0.2, 0.2, 0.04, w, 0, 0.44, 0, { parent: g, seg: 16 })
  for (const [dx, dz] of [[-0.15, 0.13], [0.15, 0.13], [-0.13, -0.14], [0.13, -0.14]] as const) rod(k, [dx * 0.8, 0.44, dz * 0.8], [dx * 1.15, 0, dz * 1.2], 0.014, w, g, 5)
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.014, 6, 20), w)
  ring.position.set(0, 0.24, 0)
  ring.rotation.x = Math.PI / 2
  g.add(ring)
  for (const s of [-1, 1]) rod(k, [s * 0.16, 0.44, -0.14], [s * 0.15, 0.92, -0.2], 0.014, w, g, 5)
  const back = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.014, 6, 20, Math.PI), w)
  back.position.set(0, 0.84, -0.19)
  g.add(back)
  return g
}

function oriant(k: Kit): Oriant {
  const g = k.group()
  const { x0, x1, z0, z1, h } = ROOM
  const W = x1 - x0
  const floor = k.mat('#7a4a30', { rough: 0.7 })
  const wall = k.tex(plaster('#e6dcc2', { worn: 0.35, key: 'tfl-room' }), [3, 3], { rough: 0.9 })
  const tiles = k.tex(tileTex(), [1.2, 1.2], { rough: 0.5 })
  k.box(W, 0.1, z1 - z0, floor, XC, -0.1, (z0 + z1) / 2, { parent: g })
  // ковёр
  k.box(6.4, 0.012, 4.4, k.mat('#8a2a22', { rough: 1 }), XC, 0, -2.4, { parent: g, cast: false })
  k.box(5.8, 0.014, 3.8, k.mat('#c8a050', { rough: 1 }), XC, 0, -2.4, { parent: g, cast: false })
  k.box(5.2, 0.016, 3.2, k.mat('#6a1e1a', { rough: 1 }), XC, 0, -2.4, { parent: g, cast: false })
  // задняя стена: две подковообразные арки-окна и арка двери
  const holes: P2[][] = [arch(1.6, 0.8, 1.8, 2.8, 14), arch(W - 3.4, 0.8, 1.8, 2.8, 14), arch(W / 2 - 0.8, 0, 1.6, 3.2, 14)]
  k.extrude([[0, 0], [W, 0], [W, h], [0, h]], 0.3, wall, x0, 0, z0, { parent: g, holes })
  // изразцовые панели по низу задней стены (с зазором) — между проёмами
  for (const [a, b] of [[0.1, 1.5], [3.5, W / 2 - 0.9], [W / 2 + 0.9, W - 3.5], [W - 1.5, W - 0.1]] as const) k.box(b - a, 1.0, 0.03, tiles, x0 + (a + b) / 2, 0, z0 + 0.02, { parent: g, cast: false })
  // боковые стены с нишами
  for (const [x, s] of [[x0, 1], [x1, -1]] as const) {
    k.box(0.3, h, z1 - z0, wall, x - s * 0.15, 0, (z0 + z1) / 2, { parent: g })
    k.box(0.03, 1.0, z1 - z0 - 0.2, tiles, x + s * 0.02, 0, (z0 + z1) / 2, { parent: g, cast: false })
  }
  // резной потолок
  const ceil = k.tex(ceilTex(), [1.6, 1.6], { rough: 0.8 })
  k.box(W + 0.4, 0.2, z1 - z0 + 0.3, ceil, XC, h, (z0 + z1) / 2 - 0.15, { parent: g })
  // наличники арок — полосатые подковы
  const trimB = k.mat('#b8865a', { rough: 0.7 })
  for (const [cx, w0, y0, hh] of [[x0 + 2.5, 1.8, 0.8, 2.8], [x1 - 2.5, 1.8, 0.8, 2.8], [XC, 1.6, 0, 3.2]] as const) {
    const r = w0 / 2 + 0.12
    const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.07, 6, 18, Math.PI * 1.2), trimB)
    ring.position.set(cx, y0 + hh - w0 / 2, z0 + 0.32)
    ring.rotation.z = -Math.PI * 0.1
    g.add(ring)
  }
  // решётка-машрабия в окнах
  const lattice = k.mat('#4a3020', { rough: 0.7 })
  for (const cx of [x0 + 2.5, x1 - 2.5]) {
    for (let i = -3; i <= 3; i++) k.box(0.03, 2.4, 0.03, lattice, cx + i * 0.24, 0.8, z0 + 0.1, { parent: g, cast: false })
    for (let j = 0; j < 8; j++) k.box(1.8, 0.03, 0.03, lattice, cx, 0.95 + j * 0.3, z0 + 0.1, { parent: g, cast: false })
  }
  // тахта у левой стены с подушками
  k.box(1.2, 0.42, 3.6, k.mat('#5a2a22', { rough: 0.8 }), DIVAN[0], 0, DIVAN[1], { parent: g })
  for (let i = 0; i < 3; i++) soft(k, 0.3, 0.5, 0.9, 0.12, k.mat(['#c8a050', '#2e5a7a', '#8a2a22'][i], { rough: 0.9 }), DIVAN[0] - 0.42, 0.42, DIVAN[1] - 1.1 + i * 1.1, g)
  // низкий восьмигранный столик
  k.cyl(0.55, 0.55, 0.06, k.mat('#4a2e1e', { rough: 0.5 }), LOWTABLE[0], 0.5, LOWTABLE[1], { parent: g, seg: 8 })
  k.cyl(0.4, 0.44, 0.5, k.mat('#3a2418', { rough: 0.6 }), LOWTABLE[0], 0, LOWTABLE[1], { parent: g, seg: 8 })
  // зеркало в раме на правой стене, гардероб
  k.box(0.08, 2.4, 1.3, k.mat('#c9a24a', { rough: 0.3, metal: 0.8 }), MIRROR[0] - 0.05, 0.5, MIRROR[1], { parent: g })
  k.box(0.02, 2.2, 1.1, k.mat('#8a9aa0', { rough: 0.05, metal: 0.9 }), MIRROR[0] - 0.1, 0.6, MIRROR[1], { parent: g, cast: false })
  k.box(0.7, 2.6, 1.6, k.mat('#4a2e1e', { rough: 0.6 }), x1 - 0.5, 0, z0 + 1.2, { parent: g })
  k.bake(g)
  // за окнами — светлое небо и купола
  k.plane(W + 6, h + 4, k.mat('#cfd8dc', { rough: 1 }), XC, h / 2, z0 - 3)
  // стулья: один — тот, с которым танцует Остап
  viennese(k, k.root, XC + 2.0, -3.4, -20)
  viennese(k, k.root, LOWTABLE[0] + 0.9, LOWTABLE[1] + 0.6, -120)
  const chair = viennese(k, k.root, XC + 0.6, -1.2, 30)
  // неделя пьянства: бутылки на столике и на полу
  const bottles = k.group()
  const bm = k.mat('#2e4a2a', { rough: 0.2, metal: 0.2 })
  const bm2 = k.mat('#4a1e22', { rough: 0.2, metal: 0.2 })
  for (const [x, z, lie, m] of [[0.2, 0.1, 0, bm], [-0.15, 0.2, 0, bm2], [0.05, -0.25, 0, bm], [0.9, 0.9, 1, bm2], [1.3, 0.4, 1, bm], [-0.9, 1.2, 1, bm]] as const) {
    const b = k.group(LOWTABLE[0] + x, lie ? 0.06 : 0.56, LOWTABLE[1] + z, { parent: bottles, rz: lie ? 90 : 0, ry: x * 50 })
    k.cyl(0.045, 0.045, 0.24, m, 0, 0, 0, { parent: b, seg: 10 })
    k.cyl(0.015, 0.04, 0.1, m, 0, 0.24, 0, { parent: b, seg: 8 })
  }
  bottles.visible = false
  // «Заря Востока»
  const paper = k.group(0, 0, 0)
  // две полосы спиной к спине: и читающий, и зритель видят набор не в зеркале
  const zm = k.mat('#ffffff', { map: zaryaTex(), rough: 0.9 })
  k.plane(0.42, 0.52, zm, 0, 0, 0, { parent: paper })
  k.plane(0.42, 0.52, zm, 0, 0, 0, { parent: paper, ry: 180 })
  paper.visible = false
  // солнце в окна — тёплый свет
  const sun = new THREE.PointLight(new THREE.Color('#fff0d0'), 0, 16, 1.2)
  sun.position.set(XC, 3.4, -1)
  k.root.add(sun)
  return { chair, bottles, paper, sun }
}

// ───────────── люди ─────────────

function people(k: Kit, views: Record<string, View3D>, D: David, O: Oriant): void {
  let clock = 0
  k.anim((t) => (clock = t))
  const at = (d: Doll, x: number, z: number, turn: number, pose: Pose, y = 0) => {
    d.place(x, z, turn).set({ ...STAND, ...pose })
    d.root.position.y = y
    d.update(clock, 0)
  }
  // A и B — пропылённые; C — в новых костюмах
  const ostap = doll(k, OSTAP_DUSTY, 0, 0, STAND)
  const ipp = doll(k, IPP_BEGGAR_HAT, 0, 0, STAND)
  const ostapG = doll(k, OSTAP_GREY, 0, 0, STAND)
  const ippW = doll(k, IPPOLIT_WHITE, 0, 0, STAND)
  for (const d of [ostap, ostapG]) k.talker('ostap', d)
  for (const d of [ipp, ippW]) k.talker('ipp', d)
  const kisl = doll(k, KISL_SUMMER, KISL_AT[0], KISL_AT[1], STAND)
  k.talker('kisl', kisl)
  const folk = TIFLIS_FOLK.map((L) => doll(k, L, 0, 0, STAND))
  const driver = doll(k, PHAETON_DRIVER, 0, 0, STAND)
  const band = ORCHESTRA.map((L) => doll(k, L, 0, 0, STAND))
  const girl = doll(k, LEZGIN_GIRL, 0, 0, STAND)
  const parents = PARENTS.map((L) => doll(k, L, 0, 0, STAND))
  const waiter = doll(k, WAITER, 0, 0, STAND)
  // винные пятна на новых костюмах
  const stOstap: Stains = addStains(k, ostapG, OSTAP_GREY, 'rainbow')
  const stIpp: Stains = addStains(k, ippW, IPPOLIT_WHITE, 'apples')
  // инструменты оркестра: зурна, барабан доли, дудук
  const wood = k.mat('#5a3a22', { rough: 0.6 })
  {
    const s = ORCHESTRA[0].h / 1.75
    const z = inHand(k, band[0], 'R', 0, -0.04, 0.05, [80, 0, 0])
    k.cyl(0.012 * s, 0.035 * s, 0.32 * s, wood, 0, 0, 0, { parent: z, seg: 8 })
    const drum = k.cyl(0.16, 0.16, 0.3, k.mat('#c8b48a', { rough: 0.7 }), 0, 0, 0, { parent: band[1].torso, rx: 90, seg: 14 })
    drum.position.set(0, 0.1, 0.22)
    const dd = inHand(k, band[2], 'R', 0, -0.04, 0.05, [80, 0, 0])
    k.cyl(0.014, 0.018, 0.3, wood, 0, 0, 0, { parent: dd, seg: 8 })
  }
  // газета — в руках у Остапа; рука, что держит стул в танце
  const danceHand = inHand(k, ostapG, 'L', 0, -0.05, 0.05)
  const paperHand = inHand(k, ostapG, 'R', 0.08, -0.04, 0.08, [-70, 0, 0])
  // стул в руках у танцующего Остапа
  const chairHome = { p: O.chair.position.clone(), r: O.chair.rotation.y }
  const ph = phaeton(k, PHAETON_AT[0], PHAETON_AT[1])

  const cueP = new Cue()
  let pairSt = '-'
  let kislSt = '-'
  let crowdOn: boolean | null = null
  let phT = 0
  let funT = 0
  let carDir = 0
  const toWorld = (d: Doll) => {
    if (d.root.parent !== k.root) k.root.add(d.root)
  }

  const setCrowd = (on: boolean) => {
    if (on === crowdOn) return
    crowdOn = on
    folk.forEach((d, i) => {
      d.root.visible = on
      if (!on) return
      // гуляющие по тротуару за проспектом — парами туда и обратно
      at(d, XA - 16 + i * 6.5, FAC_Z + 2.6 + (i % 2) * 0.9, i % 2 ? -90 : 90, { armL: i % 2 ? ARMS.back : ARMS.down, armR: ARMS.down })
    })
  }

  const setKisl = (s: string) => {
    if (s === kislSt) return
    kislSt = s
    toWorld(kisl)
    kisl.root.visible = s !== '' && s !== 'leave'
    switch (s) {
      case 'stand':
        // «молочно-голубой от страха»: стоит столбом, руки по швам
        at(kisl, KISL_AT[0], KISL_AT[1], -125, { bow: -4, head: [10, -8, 0] })
        break
      case 'talk':
        at(kisl, KISL_AT[0] - 0.4, KISL_AT[1] + 0.6, -120, { armR: [40, -20, 60, -20], armL: ARMS.down, bow: 8, head: [0, 6, 0] })
        break
      case 'table':
      case 'pay':
        at(kisl, TABLES[0][0], TABLES[0][1] - 0.95, 0, SITP(0.46, { armL: ARMS.lap, armR: s === 'pay' ? [60, -10, 30, 0] : ARMS.lap, bow: 6, head: [0, 6, 0] }))
        break
      case 'telegraph':
        // «Через полчаса он отправил жене в Старгород телеграмму»
        at(kisl, TELEGRAPH_X - 0.2, FAC_Z + 1.0, 180, { armR: [60, -10, 90, -30], armL: [40, 10, 60, -20], bow: 14, head: [0, 20, 0] }, 0.16)
        break
    }
    D.money.visible = s === 'pay'
  }

  const setPair = (s: string) => {
    if (s === pairSt) return
    pairSt = s
    const id = cueP.next()
    for (const d of [ostap, ipp, ostapG, ippW]) {
      toWorld(d)
      d.root.visible = false
      d.root.rotation.x = 0
    }
    const early = ['arrive', 'chase', 'back', 'meet', 'phaeton', 'funic', 'table', 'kick', 'drunk'].includes(s)
    const late = ['suits', 'dance', 'drink', 'paper'].includes(s)
    ostap.root.visible = ipp.root.visible = early
    ostapG.root.visible = ippW.root.visible = late
    D.car.visible = s === 'funic' || s === 'drunk'
    O.chair.position.copy(chairHome.p)
    O.chair.rotation.set(0, chairHome.r, 0)
    if (O.chair.parent !== k.root) k.root.add(O.chair)
    O.paper.visible = s === 'paper'
    if (s === 'paper') {
      paperHand.add(O.paper)
      O.paper.position.set(0, 0, 0)
      // кисть смотрит вниз — газету в ней переворачиваем шапкой вверх
      O.paper.rotation.set(0, 0, Math.PI)
    }
    const sw = 0.16
    switch (s) {
      case 'arrive':
        // «— Городок не плох, — сказал Остап, выйдя на проспект Шота Руставели»
        at(ostap, XA - 6, -0.4 + 0, 90, { armL: HIP, head: [-20, -8, 0] })
        at(ipp, XA - 7.4, 0.3, 90, { bow: 10, head: [0, 6, 0] })
        void ostap.walkTo(XA - 1.4, -0.6, 0.8)
        void ipp.walkTo(XA - 2.8, 0.2, 0.7)
        break
      case 'chase':
        // «бросился за каким-то гражданином, шагов через десять настиг его»
        at(ipp, XA - 2.8, 0.2, 60, { bow: 6, head: [20, 0, 0] })
        at(ostap, XA - 1.4, -0.6, 60, { armL: [60, 10, 40, 0], armR: [20, -10, 30, 0], bow: 10 })
        void (async () => {
          await ostap.walkTo(KISL_AT[0] - 1.0, KISL_AT[1] + 1.2, 2.6)
          if (cueP.live(id)) ostap.set({ turn: 60, armR: [70, -20, 50, -20], armL: HIP, bow: 6 })
        })()
        break
      case 'back':
        // «Потом быстро вернулся и ткнул Ипполита Матвеевича пальцем в бок»
        at(ipp, XA - 2.8, 0.2, 60, { bow: 4, head: [0, 0, 0] })
        at(ostap, XA - 2.0, 0.1, -110, { armR: POKE, armL: HIP, bow: 12, head: [0, 10, 0] })
        break
      case 'meet':
        // «Не забывайте надувать щеки и шевелить усами»: Киса — гоголем, Остап шепчет Кислярскому
        at(ipp, KISL_AT[0] - 2.4, KISL_AT[1] + 1.6, 60, { bow: -8, armL: HIP, armR: ARMS.back, head: [0, -10, 0] })
        at(ostap, KISL_AT[0] - 1.1, KISL_AT[1] + 0.9, 80, { armR: [50, -20, 70, -20], armL: HIP, bow: 8, head: [0, 10, 0] })
        break
      case 'phaeton':
        // в фаэтоне: сзади — Остап и Киса, впереди, лицом к ним, — Кислярский
        ph.root.add(ostap.root, ipp.root, kisl.root)
        at(ostap, ph.seats[0][0], ph.seats[0][2], 90, SITP(1.08, { armL: HIP, head: [-20, 0, 0] }))
        at(ipp, ph.seats[1][0], ph.seats[1][2], 90, SITP(1.08, { bow: -4 }))
        at(kisl, ph.seats[2][0], ph.seats[2][2], -90, SITP(1.06, { armL: ARMS.lap, armR: [40, -10, 60, -20], head: [0, 6, 0] }))
        kisl.root.visible = true
        break
      case 'funic':
        // в вагоне фуникулёра, у окна, — вверх «прямо к звездам»
        D.car.add(ostap.root, ipp.root, kisl.root)
        at(ostap, 0.5, 0.6, 180, { armL: HIP, armR: [60, -10, 40, 0], head: [0, -20, 0] }, 0.9)
        at(ipp, -0.5, 0.2, 180, { bow: -4, head: [0, -24, 0] }, 0.9)
        at(kisl, 0.1, -1.4, 180, { armR: ARMS.chest, head: [0, -10, 0] }, 0.9)
        kisl.root.visible = true
        carDir = -1
        funT = 0
        break
      case 'table':
      case 'kick':
        at(ostap, TABLES[0][0] + 0.9, TABLES[0][1] + 0.15, -90, SITP(0.46, { armL: [40, 10, 70, -20], armR: s === 'kick' ? [30, -20, 60, -20] : [60, -10, 90, -30], bow: 8, head: [0, 6, 0] }))
        at(ipp, TABLES[0][0] - 0.9, TABLES[0][1] + 0.3, 90, SITP(0.46, { bow: -6, armL: ARMS.lap, armR: ARMS.lap, head: [0, -8, 0] }))
        if (s === 'kick') ostap.set({ legR: [60, 0, 10, 0] })
        break
      case 'drunk':
        // «напился на ресторанной горе до столбняка и чуть не выпал из вагона фуникулера»
        D.car.add(ostap.root, ipp.root)
        at(ostap, 1.0, -0.4, 90, { bow: 50, lean: 25, armL: [150, 30, 20, 0], armR: [90, -10, 10, 0], head: [0, 30, 0] }, 0.9)
        at(ipp, 0.2, -0.2, 90, { armL: [80, 10, 20, 0], armR: [80, -10, 20, 0], bow: 10, head: [0, 10, 0] }, 0.9)
        carDir = 1
        funT = 0
        break
      case 'suits':
        // «Стан его выпрямился. Походка сделалась твердой»: Киса — адмиралом у зеркала, Остап любуется
        at(ippW, MIRROR[0] - 1.2, MIRROR[1] + 0.4, 100, { bow: -6, armL: ARMS.back, armR: ARMS.back, head: [0, -8, 0] })
        at(ostapG, MIRROR[0] - 3.2, MIRROR[1] + 1.2, 80, { armL: HIP, armR: [110, 30, 40, 0], head: [0, -4, 0] })
        break
      case 'dance':
        // «танцуя со стулом в большом мавританском номере»
        at(ippW, MIRROR[0] - 1.6, MIRROR[1] + 0.8, -120, { bow: 4, armL: ARMS.back, armR: [60, -10, 60, -20], head: [0, -4, 0] })
        at(ostapG, XC + 0.4, -1.6, 0, { armL: [90, 10, 20, 0], armR: [90, -10, 20, 0], head: [0, -10, 0] })
        // стул — «в объятиях»: стоит перед Остапом, рука держит его за спинку
        danceHand.add(O.chair)
        O.chair.position.set(0, -0.2, -0.92)
        O.chair.rotation.set(Math.PI / 2, 0, 0)
        break
      case 'drink':
        // «Друзья беспробудно пьянствовали целую неделю»
        at(ostapG, DIVAN[0] + 0.1, DIVAN[1] + 0.6, 90, SITP(0.42, { lean: -12, armR: DRINK, armL: ARMS.lap, head: [0, -16, 0] }))
        at(ippW, LOWTABLE[0] + 0.9, LOWTABLE[1] + 0.6, -120, SITP(0.46, { bow: 24, lean: 10, armR: DRINK, head: [0, 20, 8] }))
        break
      case 'paper':
        // «на восьмое утро»: Остап читает «Зарю Востока», Киса — на тахте
        at(ostapG, XC + 0.6, -1.0, 10, { armR: READ, armL: [50, 14, 90, -40], head: [0, 20, 0], bow: 4 })
        at(ippW, DIVAN[0] + 0.1, DIVAN[1] + 0.4, 90, SITP(0.42, { lean: -10, armL: ARMS.lap, armR: ARMS.lap, head: [20, 0, 0] }))
        break
    }
    void sw
  }

  const setBand = (play: boolean, dance: boolean) => {
    band.forEach((d, i) => {
      d.root.visible = play
      at(d, BAND_AT[0] - 1 + i, BAND_AT[1], 20, i === 1 ? { armL: [60, 20, 80, -20], armR: [70, -20, 80, -20] } : { armR: [70, -10, 110, -40], armL: [70, 10, 110, -40], head: [0, -6, 0] }, 0.3)
    })
    girl.root.visible = dance
    parents.forEach((d, i) => {
      d.root.visible = play || dance
      at(d, TABLES[1][0] + (i ? 0.7 : -0.7), TABLES[1][1] - 0.6, i ? -20 : 20, SITP(0.46, { armL: ARMS.lap, armR: i ? [60, -10, 80, -20] : ARMS.lap, head: [i ? 20 : -20, 4, 0] }))
    })
    waiter.root.visible = play
    at(waiter, TABLES[2][0] + 2.2, TABLES[2][1] - 1.4, -80, { armL: [60, 10, 90, -30], armR: ARMS.down })
  }

  k.flagHooks.push((f: Flags) => {
    setCrowd(f.crowd === '1')
    setPair(f.pair ?? '')
    if (f.pair !== 'phaeton' && f.pair !== 'funic') setKisl(f.kisl ?? '')
    else kislSt = '-'
    setBand(f.band === 'play', f.girl === 'dance')
    driver.root.visible = !!f.pair && ['arrive', 'chase', 'back', 'meet', 'phaeton'].includes(f.pair)
    D.food.visible = f.food === 'wine' || f.food === 'shashlyk'
    D.shashlyk.visible = f.food === 'shashlyk'
    const st = f.stains === '1'
    stOstap.set(st)
    stIpp.set(st)
    O.bottles.visible = f.pair === 'drink' || f.pair === 'paper'
    // диваны и столы в разных местах — чьи куклы видны в этом месте
    if (!f.pair || !['phaeton'].includes(f.pair)) {
      ph.root.position.set(PHAETON_AT[0], 0, PHAETON_AT[1])
      phT = 0
    }
  })
  // кучер на козлах
  ph.root.add(driver.root)
  at(driver, ph.box[0], ph.box[2], 90, SITP(1.52, { armL: [60, -6, 50, -20], armR: [60, 6, 50, 20] }))

  const hp = new THREE.Vector3()
  const follow = (view: View3D, d: Doll, w = 1.5, h = 1.15) => {
    d.head.getWorldPosition(hp)
    view.at = [hp.x, hp.y - 0.12, hp.z]
    view.w = w
    view.h = h
    let a = d.v.turn ?? 0
    const p = d.root.parent
    if (p && p !== k.root) a += (p.rotation.y * 180) / Math.PI
    while (a > 180) a -= 360
    while (a < -180) a += 360
    view.yaw = Math.max(-60, Math.min(60, a * 0.55))
    view.pitch = 6
  }
  const cp = new THREE.Vector3()
  k.anim((t, dt) => {
    // гуляющие
    if (crowdOn)
      folk.forEach((d, i) => {
        const x = XA - 26 + ((t * 0.55 * (i % 2 ? -1 : 1) + i * 9.3) % 52 + 52) % 52
        d.root.position.x = x
        d.v.turn = i % 2 ? -90 : 90
      })
    // фаэтон уезжает к горе Давида
    if (pairSt === 'phaeton') {
      phT += dt
      const dist = Math.max(0, phT - 0.8) * 3.2
      ph.root.position.set(PHAETON_AT[0] + dist, 0, PHAETON_AT[1])
      for (const w of ph.wheels) w.rotation.z = -dist / 0.5
      for (const hz of ph.horses) hz.walk = phT > 0.8 ? 1 : 0
      views.phaeton.at = [ph.root.position.x + 0.6, 1.4, PHAETON_AT[1]]
    } else for (const hz of ph.horses) hz.walk = 0
    // вагон фуникулёра: вверх (к террасе) или вниз
    if (D.car.visible) {
      funT += dt
      const s = carDir < 0 ? Math.max(0, 70 - funT * 3.2) : Math.min(120, 4 + funT * 3.2)
      const [x, y, z] = trackAt(s)
      D.car.position.set(x, y + 0.3, z)
      D.car.getWorldPosition(cp)
      views.funicular.at = [cp.x, cp.y + 1.2, cp.z]
      views.drunk.at = [cp.x, cp.y + 1.4, cp.z]
      views.stars.at = [cp.x, cp.y + 2.2, cp.z]
    }
    // девочка пляшет лезгинку между столиками
    if (girl.root.visible) {
      const a = t * 0.7
      girl.root.position.set(XB + 3.2 + Math.sin(a) * 1.0, Math.abs(Math.sin(t * 5.4)) * 0.05, -0.9 + Math.cos(a) * 0.6)
      girl.v.turn = (a * 180) / Math.PI + 90 + Math.sin(t * 2) * 40
      const flip = Math.sin(t * 1.4) > 0
      girl.v.armL0 = flip ? 12 : 90
      girl.v.armL1 = flip ? 84 : 10
      girl.v.armR0 = flip ? 90 : 12
      girl.v.armR1 = flip ? -10 : 84
      views.girl.at = [girl.root.position.x, 0.7, girl.root.position.z]
    }
    // оркестр «глухо бубнил»: качаются
    for (const [i, d] of band.entries()) if (d.root.visible) d.v.bow = Math.sin(t * 3 + i) * 4
    // Остап танцует со стулом, «размахивая бедрами»
    if (pairSt === 'dance') {
      ostapG.v.turn = Math.sin(t * 1.2) * 120
      ostapG.v.lean = Math.sin(t * 6) * 10
      ostapG.root.position.y = Math.abs(Math.sin(t * 6)) * 0.06
      ostapG.root.position.x = XC + 0.4 + Math.sin(t * 0.6) * 1.0
    }
    // пинок под столом
    if (pairSt === 'kick') ostap.v.legR0 = 40 + Math.max(0, Math.sin(t * 3)) * 30
    // говорящие
    if (ostap.root.visible) follow(views.ostap, ostap)
    if (ipp.root.visible) follow(views.ipp, ipp)
    if (ostapG.root.visible) follow(views.ostap, ostapG)
    if (ippW.root.visible) follow(views.ipp, ippW)
    if (kisl.root.visible) follow(views.kisl, kisl)
    if (ippW.root.visible) {
      follow(views.admiral, ippW, 2.0, 2.4)
      views.admiral.at[1] -= 0.55
      // Киса лицом к зеркалу у правой стены — камера сбоку, из комнаты (не из-за стены)
      views.admiral.yaw = 14
      follow(views.cap, ippW, 0.8, 0.6)
      views.cap.at[1] += 0.22
    }
    if (ostapG.root.visible) {
      follow(views.suit, ostapG, 1.8, 2.2)
      views.suit.at[1] -= 0.5
    }
  })
  void clamp
  void smooth
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  // «к одиннадцати часам вечера… вечерняя свежесть»
  night: {
    sky: ['#03060e', '#0c1424', '#1c2634'],
    sun: { dir: [-0.3, 0.6, 0.7], color: '#9ab0d0', power: 0.6 },
    hemi: { sky: '#34405a', ground: '#161412', power: 0.8 },
    fog: { color: '#0c1018', density: 0.0018 },
    exposure: 1.8,
    sat: 0.42,
    stars: 1,
    disc: { pos: [-140, 140, -300], r: 6, color: '#eef2f4', glow: 0.4 },
    lit: true,
    ink: '#06070a',
    paper: '#e2d8c8',
    vignette: 0.6,
  },
  // номер «Ориант» днём
  day: {
    sky: ['#86a0b8', '#d2d6d0', '#efe4c8'],
    sun: { dir: [0.3, 0.7, 0.6], color: '#fff2d6', power: 2.6 },
    hemi: { sky: '#e0ded6', ground: '#6a5038', power: 1.35 },
    fog: { color: '#e0dccc', density: 0.0012 },
    exposure: 1.22,
    sat: 0.48,
    vignette: 0.42,
  },
  // «на восьмое утро» — с похмелья
  morning: {
    sky: ['#8ea6bc', '#d6d8d0', '#f2e2c2'],
    sun: { dir: [0.7, 0.4, 0.55], color: '#ffe8c4', power: 2.4 },
    hemi: { sky: '#dcdcd4', ground: '#6a5038', power: 1.3 },
    fog: { color: '#e0d8c8', density: 0.0012 },
    exposure: 1.24,
    sat: 0.46,
    vignette: 0.46,
  },
}

const views: Record<string, View3D> = {
  // A. проспект
  wide: { at: [XA - 2, 7.5, -7], w: 26, h: 18, pitch: 0 },
  avenue: { at: [XA - 2, 3.2, -4], w: 18, h: 11, pitch: 5 },
  chase: { at: [XA + 2.6, 1.3, -3.2], w: 10, h: 6, pitch: 6 },
  poke: { at: [XA - 2.4, 1.4, 0.2], w: 3.4, h: 2.4, yaw: 10, pitch: 6 },
  meet: { at: [KISL_AT[0] - 1.2, 1.4, KISL_AT[1] + 1.0], w: 5.4, h: 3.6, yaw: 10, pitch: 6 },
  kisl: { at: [KISL_AT[0], 1.4, KISL_AT[1]], w: 1.6, h: 1.25 },
  phaeton: { at: [PHAETON_AT[0] + 0.6, 1.4, PHAETON_AT[1]], w: 7, h: 4.6, yaw: 6, pitch: 7 },
  spokes: { at: [PHAETON_AT[0] - 0.9, 0.7, PHAETON_AT[1] + 0.7], w: 2.2, h: 1.6, yaw: 15, pitch: 8 },
  telegraph: { at: [TELEGRAPH_X, 1.6, FAC_Z + 1.2], w: 5, h: 3.4, pitch: 6 },
  telegram: { at: [TELEGRAPH_X - 0.3, 1.1, FAC_Z + 0.3], w: 0.5, h: 0.38, pitch: 62 },
  // B. гора Давида
  funicular: { at: [TRACK_X, -20, EDGE_Z - 40], w: 12, h: 8, yaw: 18, pitch: 36, near: 2 },
  lights: { at: [XB, -210, -250], w: 280, h: 190, pitch: 36, near: 20 },
  stars: { at: [TRACK_X, -10, -30], w: 22, h: 16, yaw: 172, pitch: -24, near: 2 },
  terrace: { at: [XB + 2, 1.8, -1], w: 18, h: 10, pitch: 8 },
  tables: { at: [XB + 3, 1.0, 0], w: 11, h: 6.6, pitch: 10 },
  band: { at: [BAND_AT[0], 1.3, BAND_AT[1]], w: 4.4, h: 3, yaw: 10, pitch: 6 },
  girl: { at: [XB + 3.2, 0.7, -0.9], w: 3.6, h: 2.6, yaw: 6, pitch: 8 },
  food: { at: [TABLES[0][0], 0.85, TABLES[0][1]], w: 1.4, h: 1.0, yaw: 6, pitch: 40 },
  kick: { at: [TABLES[0][0], 0.45, TABLES[0][1] + 0.2], w: 2.6, h: 1.8, yaw: 4, pitch: 4 },
  money: { at: [TABLES[0][0] + 0.1, 0.85, TABLES[0][1] + 0.2], w: 1.2, h: 0.9, yaw: 10, pitch: 44 },
  drunk: { at: [TRACK_X, -10, EDGE_Z - 20], w: 6.4, h: 4.4, yaw: 30, pitch: 22, near: 1.5 },
  // C. «Ориант»
  room: { at: [XC, 2.3, -2.2], w: 13, h: 6.4, pitch: 5 },
  suits: { at: [MIRROR[0] - 2.2, 1.3, MIRROR[1] + 0.8], w: 5, h: 3.4, yaw: -10, pitch: 5 },
  suit: { at: [MIRROR[0] - 3.2, 1.2, MIRROR[1] + 1.2], w: 1.8, h: 2.2, yaw: 20, pitch: 4 },
  cap: { at: [MIRROR[0] - 1.2, 1.92, MIRROR[1] + 0.4], w: 0.8, h: 0.6, yaw: 40, pitch: 8 },
  admiral: { at: [MIRROR[0] - 1.2, 1.2, MIRROR[1] + 0.4], w: 2.0, h: 2.4, yaw: 30, pitch: 4 },
  dance: { at: [XC + 0.4, 1.3, -1.6], w: 5.4, h: 3.6, pitch: 6 },
  drink: { at: [XC - 3.2, 1.0, -2.4], w: 5.6, h: 3.6, pitch: 12 },
  stains: { at: [XC - 3.2, 0.9, -2.2], w: 3.6, h: 2.4, yaw: 20, pitch: 10 },
  paper: { at: [XC + 0.6, 1.3, -1.0], w: 3.2, h: 2.2, yaw: 10, pitch: 6 },
  newspaper: { at: [XC + 0.6, 1.3, -0.6], w: 0.8, h: 0.62, yaw: 10, pitch: 10 },
  // говорящие — за куклой
  ostap: { at: [XA, 1.8, 0], w: 1.5, h: 1.15 },
  ipp: { at: [XA, 1.7, 0], w: 1.5, h: 1.15 },
}

export const tiflis3d: Scene3D = {
  id: 'tiflis',
  title: 'Тифлис',
  fov: 30,
  shadow: { center: [XA, 1, -3], size: 18 },
  shadowFollow: true,
  cast: [OSTAP_DUSTY, IPP_BEGGAR_HAT, OSTAP_GREY, IPPOLIT_WHITE, KISL_SUMMER, ...TIFLIS_FOLK, PHAETON_DRIVER, ...ORCHESTRA, LEZGIN_GIRL, ...PARENTS, WAITER],
  beasts: [CAB_HORSE, CAB_HORSE_GREY],
  defaultTime: 'night',
  times,
  liveViews: true,
  build(k) {
    const A = avenue(k)
    const D = david(k)
    const O = oriant(k)
    people(k, tiflis3d.views, D, O)
    k.timed.push((time, lit) => {
      const on = k.glow('#b8904a', 0.9)
      const off = k.mat('#24282a', { rough: 0.3, metal: 0.3 })
      for (const m of A.windows) m.material = lit ? on : off
      O.sun.intensity = time === 'night' ? 0 : 6
    })
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(tiflis3d.hotspots)) k.ball(0.05, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
  },
  views,
  hotspots: {
    phaeton: [PHAETON_AT[0] - 0.9, 0.9, PHAETON_AT[1] + 0.75],
    food: [TABLES[0][0] - 0.05, 0.86, TABLES[0][1] - 0.05],
    money: [TABLES[0][0] + 0.1, 0.82, TABLES[0][1] + 0.3],
    telegram: [TELEGRAPH_X - 0.3, 1.1, FAC_Z + 0.3],
    suit: [MIRROR[0] - 3.2, 1.3, MIRROR[1] + 1.35],
    cap: [MIRROR[0] - 1.2, 1.95, MIRROR[1] + 0.4],
    newspaper: [XC + 0.6, 1.35, -0.7],
  },
}
