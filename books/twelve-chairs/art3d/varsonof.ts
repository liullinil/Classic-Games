// Варсонофьевский переулок: доходный дом, парадное и лестница с площадкой перед квартирой 17 (глава XXII «Людоедка
// Эллочка»; лестницу дописывают главы XXIII и XXV) — в объёме.
// «Эллочка с шиком провезла стулья по Варсонофьевскому переулку»; «В десять часов утра великий комбинатор вошел
// в Варсонофьевский переулок. Впереди бежал давешний беспризорный мальчик. Он указал дом. — …Вот сюда, в парадное»;
// «Остап постучал в дверь»; «— Ого? — спросили из-за двери»; «Инженер лавиной скатился по лестнице».
//
// Устройство. Переулок идёт вдоль X перед фасадом (фасад — плоскость z = 0, смотрит на зрителя): тротуар, булыжная
// мостовая; на углу — синяя табличка «ВАРСОНОФЬЕВСКИЙ ПЕР.», фонарь. Пятиэтажный дом (x 0…13) — слева у него
// лестничная клетка, вскрытая с торца, как кукольный домик: левой стены нет, лестница видна сбоку (виды yaw −90 —
// камера во дворе смотрит на +X; кадр вправо — к улице, влево — в глубь дома). Справа — соседний дом, слева — двор
// с забором.
// Лестница: на каждом этаже — площадка у задней стены (z −6.4…−4.4; двери квартир: в стене вдоль лестницы — лицом
// к зрителю — №№ 1, 5, 9, 13, 17; в задней стене — 2, 6, 10, 14, 18), два марша вдоль Z (ближний A — вверх к улице,
// дальний B — от улицы вверх к следующему этажу), между ними пролёт с чугунными перилами; промежуточные площадки — у
// фасада, против высоких окон с разноцветными стёклами (видны и с улицы — на полэтажа ниже окон квартир).
// Внизу: парадное (двустворчатая дверь под козырьком), тамбур, пять ступеней к площадке первого этажа, под маршем —
// каморка дворника (гл. XXIII: «дворник живет в парадном, под лестницей»).
// Квартира 17 — пятый, верхний этаж; дверь обита клеёнкой с медными гвоздиками, эмалевый номер, звонок,
// «американский замок» (гл. XXIII: «прищелкнула медным язычком американского замка»).
//
// Время: evening — вечер (Эллочка на извозчике со стульями; инженер «лавиной скатился»); morning — «В десять часов
//   утра»; day — день; night — вечером на площадках горят лампочки.
// Флаги:
//   cab     = go (извозчик с Эллочкой и двумя стульями въезжает в переулок и встаёт у парадного) | stop (стоит);
//   ostap   = lane (идёт по переулку) | porch (у парадного) | pay (отдаёт рубль) | climb (поднимается по лестнице) |
//             door (стучит в дверь квартиры 17) | in (входит в дверь);
//   besp    = run (бежит впереди) | point (указывает парадное) | hand (протягивает руку: «Прибавить надо») | away;
//   ernest  = run («лавиной скатился по лестнице» — с узлом и сапогами в газете);
//   dvornik = carry (несёт вниз гамбсовский стул);
//   ella    = door (Эллочка в дверях квартиры 17);  door = open (дверь квартиры 17 открыта);
//   kv      = номер на двери пятого этажа (без флага — 17; гл. XXIII/XXV могут дать свой);
//   doors   = 1 — на площадке пятого этажа одна квартира (дверь в задней стене спрятана: гл. XXIII «На площадке была
//             только одна квартира»);  lamps = 1 — лампочки на площадках горят и днём;  people = 0 — без прохожих.
// Виды: wide (дом и переулок), lane (переулок у фасада), cab (извозчик въезжает и встаёт у парадного), cabstop
//   (пролётка у парадного вблизи), porch (парадное), plate (табличка),
//   stairs (вся лестница сбоку), run (средние этажи), landing (площадка пятого этажа и дверь 17), door (дверь 17),
//   entry (тамбур и каморка дворника), nook (каморка), window (окно с цветными стёклами между 4 и 5 этажами),
//   mid (промежуточная площадка между 4 и 5 этажами), down (пролёт сверху вниз), well (пролёт с площадки пятого);
//   говорящие: ostap, besp, ellochka (из-за двери — сама дверь; в дверях — Эллочка).
// Для глав XXIII и XXV (дописать здесь же): площадки и марши — константы L(k), MID(k), LAND_Z, MID_Z, FA, FB; путь
//   по лестнице — stairPath(); голый инженер у двери, вода из-под двери и «водопадик» с верхней площадки — новыми
//   флагами (ernest = naked…, water = 1).
// (Разработка: ?hotdbg — красные бусины на местах меток; window.__var — куклы и виды; window.__varNoWalk = true —
//  перестановки мгновенно.)

import * as THREE from 'three'
import { beast, type BeastLook } from '../../../src/stage3d/beast'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Arm, type Doll, type DollLook, type Pose } from '../../../src/stage3d/doll'
import { roof, type Flags, type Kit, type V3 } from '../../../src/stage3d/kit'
import { canvasTex, chintz, ensureDrawn, planks, plaster, roofTin, speckle, stains } from '../../../src/stage3d/textures'
import { BESPRIZORNY_V, DVORNIK_V, ELLOCHKA, ELLOCHKA_OUT, ERNEST, IZVOZCHIK, OSTAP_DANDY, PROHOZHAYA, PROHOZHIY } from './cast/ch22'
import { tm, turnTo, wallX, wallZ } from './parts/cutaway'
import { chairMats, gambsChair, type GambsParts } from './parts/gambs'
import { newsTex } from './parts/luggage'
import { stamp } from './parts/office'
import { rect, rod, soft, type P2 } from './parts/shapes'
import { cobbleTex, plate, plateTex, slabTex, stoneHouse } from './parts/town'

const D2R = Math.PI / 180
const SANS = "'Oswald Variable', 'Oswald', 'Arial Narrow', sans-serif"

// ───────────── размеры ─────────────

/** Этажи: высота, уровни площадок этажей (k = 1…5) и промежуточных (k = 1…4). */
const FH = 3.6
const NF = 5
const L = (k: number) => 1.0 + (k - 1) * FH
const MID = (k: number) => L(k) + FH / 2
/** Потолок верхнего этажа, верх карниза. */
const TOP = L(NF) + 3.4
const EAVE = TOP + 0.7
/** Толщина стен; правый край дома и задняя стена дома. */
const TW = 0.36
const HX1 = 13.0
const HZ0 = -12.0
/** Лестничная клетка: x — от среза до внутренней стены; z — от задней стены до фасада (внутренние грани). */
const SX1 = 3.0
const SZ0 = -6.4
const SZ1 = -TW
/** Площадки этажей — у задней стены (до LAND_Z), промежуточные — у фасада (от MID_Z). */
const LAND_Z = -4.4
const MID_Z = -1.66
/** Марши: ближний A (вверх к улице) и дальний B (от улицы вверх). */
const FA = { x0: 0.04, x1: 1.34 }
const FB = { x0: 1.7, x1: 2.98 }
const RISE = FH / 2 / 10
const RUN = (MID_Z - LAND_Z) / 9
const FAc = (FA.x0 + FA.x1) / 2
const FBc = (FB.x0 + FB.x1) / 2
/** Двери квартир: в стене вдоль лестницы (x = SX1) и в задней (z = SZ0). */
const DOOR = { z0: -5.9, z1: -4.9, h: 2.3 }
const BDOOR = { x0: 0.95, x1: 1.95, h: 2.3 }
/** Окна лестницы (у промежуточных площадок), парадное. */
const SWIN = { x0: 0.6, x1: 2.4, y0: 0.45, y1: 2.95 }
const PDOOR = { x0: 0.85, x1: 2.15, y0: 0.3, h: 2.15 }
/** Тамбур, верх входных ступеней, каморка дворника. */
const VEST_Y = 0.3
const ENTRY_Z = MID_Z - 4 * 0.3
const NOOK = { z0: -3.5, z1: MID_Z }
/** Окна квартир на фасаде (левые края). */
const WIN_X = [3.5, 5.4, 7.3, 9.2, 11.1]
const WIN = { w: 1.1, y0: 0.85, h: 1.9 }
/** Улица: тротуар (верх), бордюр, мостовая, ось езды извозчика. */
const WALK_Y = 0.15
const CURB_Z = 2.6
const ROAD_Z1 = 9.0
const CAB_Z = 3.8
const CAB_STOP = 2.6
/** Откуда въезжает извозчик (за левым краем кадра). */
const CAB_FROM = -9.5
/** Табличка улицы на фасаде, между парадным и окнами квартир. */
const PLATE: P2 = [3.06, 2.78]

// ───────────── фактуры ─────────────

type Draw = (ctx: CanvasRenderingContext2D, w: number, h: number) => void

function redraw(tex: THREE.CanvasTexture, draw: Draw): void {
  ensureDrawn(tex)
  const c = tex.image as HTMLCanvasElement
  const ctx = c.getContext('2d')!
  ctx.setTransform(1, 0, 0, 1, 0, 0)
  ctx.clearRect(0, 0, c.width, c.height)
  draw(ctx, c.width, c.height)
  tex.needsUpdate = true
}

/** Метлахская плитка площадок: восьмиугольники с вставками. */
function tileTex(): THREE.CanvasTexture {
  return canvasTex('var-tile', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#c9bca2'
    ctx.fillRect(0, 0, w, h)
    const n = 4
    const s = w / n
    for (let i = 0; i < n; i++)
      for (let j = 0; j < n; j++) {
        const x = i * s
        const y = j * s
        const c = s * 0.29
        ctx.fillStyle = (i + j) % 2 ? '#d6cab0' : '#c4b294'
        ctx.beginPath()
        ctx.moveTo(x + c, y)
        ctx.lineTo(x + s - c, y)
        ctx.lineTo(x + s, y + c)
        ctx.lineTo(x + s, y + s - c)
        ctx.lineTo(x + s - c, y + s)
        ctx.lineTo(x + c, y + s)
        ctx.lineTo(x, y + s - c)
        ctx.lineTo(x, y + c)
        ctx.fill()
        ctx.fillStyle = '#7a3a2a'
        ctx.beginPath()
        ctx.moveTo(x, y + c)
        ctx.lineTo(x + c, y)
        ctx.lineTo(x, y - c)
        ctx.lineTo(x - c, y)
        ctx.fill()
      }
    ctx.strokeStyle = 'rgba(60,40,26,0.35)'
    ctx.lineWidth = 1
    for (let i = 0; i <= n; i++) {
      ctx.beginPath()
      ctx.moveTo(i * s, 0)
      ctx.lineTo(i * s, h)
      ctx.moveTo(0, i * s)
      ctx.lineTo(w, i * s)
      ctx.stroke()
    }
    stains(ctx, w, h, rnd, 10, 0.18, 0.3)
    speckle(ctx, w, h, rnd, 2400, 0.1)
  })
}

/** Цветные стёкла: ромбы и квадраты — красное, синее, жёлтое, зелёное (полупрозрачные). */
function vitrageTex(): THREE.CanvasTexture {
  return canvasTex('var-vitrage', 256, 128, (ctx, w, h) => {
    const cols = ['rgba(190,40,30,0.85)', 'rgba(40,70,150,0.85)', 'rgba(210,170,40,0.85)', 'rgba(50,120,70,0.85)', 'rgba(230,220,200,0.6)']
    const s = 32
    for (let i = 0; i < w / s; i++)
      for (let j = 0; j < h / s; j++) {
        ctx.fillStyle = cols[(i + j * 2) % 5]
        ctx.fillRect(i * s, j * s, s, s)
        ctx.fillStyle = cols[(i * 3 + j + 2) % 5]
        ctx.beginPath()
        ctx.moveTo(i * s + s / 2, j * s + 3)
        ctx.lineTo(i * s + s - 3, j * s + s / 2)
        ctx.lineTo(i * s + s / 2, j * s + s - 3)
        ctx.lineTo(i * s + 3, j * s + s / 2)
        ctx.fill()
      }
    ctx.strokeStyle = 'rgba(30,24,20,0.9)'
    ctx.lineWidth = 2.5
    for (let x = 0; x <= w; x += s) {
      ctx.beginPath()
      ctx.moveTo(x, 0)
      ctx.lineTo(x, h)
      ctx.stroke()
    }
    for (let y = 0; y <= h; y += s) {
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.lineTo(w, y)
      ctx.stroke()
    }
  })
}

/** Пятна цветного света на полу площадки. */
function patchTex(): THREE.CanvasTexture {
  return canvasTex('var-patch', 128, 64, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h)
    const cols = ['rgba(255,80,60,0.9)', 'rgba(80,120,255,0.9)', 'rgba(255,220,80,0.9)', 'rgba(90,200,110,0.9)']
    for (let i = 0; i < 8; i++)
      for (let j = 0; j < 4; j++) {
        ctx.fillStyle = cols[(i + j * 3) % 4]
        ctx.globalAlpha = 0.55
        ctx.beginPath()
        const cx = 8 + i * 16
        const cy = 8 + j * 16
        ctx.moveTo(cx, cy - 6)
        ctx.lineTo(cx + 6, cy)
        ctx.lineTo(cx, cy + 6)
        ctx.lineTo(cx - 6, cy)
        ctx.fill()
      }
    ctx.globalAlpha = 1
    const g = ctx.createRadialGradient(w / 2, h / 2, 4, w / 2, h / 2, w / 2)
    g.addColorStop(0, 'rgba(0,0,0,0)')
    g.addColorStop(1, 'rgba(0,0,0,1)')
    ctx.globalCompositeOperation = 'destination-out'
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    ctx.globalCompositeOperation = 'source-over'
  })
}

/** Обивка двери: клеёнка, простёганная ромбами, с медными гвоздиками. */
function paddingTex(): THREE.CanvasTexture {
  return canvasTex('var-padding', 128, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#4e2c22'
    ctx.fillRect(0, 0, w, h)
    const s = 32
    ctx.strokeStyle = 'rgba(20,10,6,0.6)'
    ctx.lineWidth = 2
    for (let i = -8; i < 16; i++) {
      ctx.beginPath()
      ctx.moveTo(i * s, 0)
      ctx.lineTo(i * s + h, h)
      ctx.moveTo(i * s + h, 0)
      ctx.lineTo(i * s, h)
      ctx.stroke()
    }
    ctx.fillStyle = 'rgba(255,230,190,0.08)'
    for (let i = 0; i < 40; i++) ctx.fillRect(rnd() * w, rnd() * h, 6, 18)
    for (let y = 0; y <= h; y += s)
      for (let x = (y / s) % 2 ? s / 2 : 0; x <= w; x += s) {
        ctx.fillStyle = '#d8b050'
        ctx.beginPath()
        ctx.arc(x, y, 2.6, 0, Math.PI * 2)
        ctx.fill()
      }
    ctx.strokeStyle = '#d8b050'
    ctx.lineWidth = 3
    ctx.strokeRect(4, 4, w - 8, h - 8)
  })
}

/** Эмалевый номер квартиры. */
function numDraw(num: string): Draw {
  return (ctx, w, h) => {
    ctx.fillStyle = '#efe9dc'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#1f3048'
    ctx.fillRect(4, 4, w - 8, h - 8)
    ctx.fillStyle = '#f3eee2'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.font = `700 ${Math.round(h * 0.62)}px ${SANS}`
    ctx.fillText(num, w / 2, h * 0.54)
  }
}

/** Руст цоколя. */
function rustTex(): THREE.CanvasTexture {
  return canvasTex('var-rust', 256, 128, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#9a8e7a'
    ctx.fillRect(0, 0, w, h)
    for (let y = 0; y < h; y += 32) {
      ctx.fillStyle = 'rgba(40,30,20,0.55)'
      ctx.fillRect(0, y, w, 3)
      for (let x = (y / 32) % 2 ? 0 : 64; x < w; x += 128) ctx.fillRect(x, y, 3, 32)
    }
    stains(ctx, w, h, rnd, 10, 0.2, 0.3)
    speckle(ctx, w, h, rnd, 2000, 0.12)
  })
}

// ───────────── материалы ─────────────

interface Mats {
  facade: THREE.Material
  cut: THREE.Material
  core: THREE.Material
  lime: THREE.Material
  dado: THREE.Material
  stone: THREE.Material
  tile: THREE.Material
  iron: THREE.Material
  rail: THREE.Material
  frame: THREE.Material
  glass: THREE.Material
  vitrage: THREE.Material
  vitrageOut: THREE.Material
  brass: THREE.Material
  wood: THREE.Material
  woodD: THREE.Material
  trim: THREE.Material
  rust: THREE.Material
  padding: THREE.Material
  plank: THREE.Material
}

function mats(k: Kit): Mats {
  const rep = <T extends THREE.Texture>(t: T, x: number, y = x): T => {
    t.wrapS = t.wrapT = THREE.RepeatWrapping
    t.repeat.set(x, y)
    return t
  }
  return {
    facade: tm(k, rep(plaster('#c8b48e', { worn: 0.6, key: 'var-facade' }), 1 / 3.2), { rough: 0.95 }),
    cut: tm(k, rep(plaster('#bcae92', { worn: 0.4, key: 'var-cut' }), 1 / 3), { rough: 0.95 }),
    core: k.mat('#b9ab90', { rough: 0.95 }),
    lime: tm(k, rep(plaster('#dcd6c6', { worn: 0.55, key: 'var-lime' }), 1 / 2.6), { rough: 0.95 }),
    dado: k.mat('#5a6a5e', { rough: 0.55 }),
    stone: k.mat('#b4aea2', { rough: 0.8 }),
    tile: tm(k, rep(tileTex(), 1 / 1.2), { rough: 0.5 }),
    iron: k.mat('#1e1c1a', { rough: 0.45, metal: 0.45 }),
    rail: k.mat('#4a2e1c', { rough: 0.4 }),
    frame: k.mat('#e4dac4', { rough: 0.6 }),
    glass: new THREE.MeshStandardMaterial({ color: '#2a3438', roughness: 0.12, metalness: 0.45, transparent: true, opacity: 0.82, depthWrite: false }),
    vitrage: new THREE.MeshBasicMaterial({ map: vitrageTex(), transparent: true, depthWrite: false, toneMapped: false }),
    vitrageOut: new THREE.MeshStandardMaterial({ map: vitrageTex(), color: '#7a7066', roughness: 0.2, metalness: 0.3 }),
    brass: k.mat('#c9a24a', { rough: 0.3, metal: 0.85 }),
    wood: k.mat('#6a4a2e', { rough: 0.55 }),
    woodD: k.mat('#3e2a1c', { rough: 0.55 }),
    trim: k.mat('#ddd2ba', { rough: 0.8 }),
    rust: tm(k, rep(rustTex(), 1 / 2.4, 1 / 1.2), { rough: 0.95 }),
    padding: tm(k, paddingTex(), { rough: 0.6 }),
    plank: k.mat('#7a5a3a', { rough: 0.85 }),
  }
}

// ───────────── дом ─────────────

/** Стены дома: фасад с окнами (лестничные — на полэтажа ниже квартирных), внутренняя и задняя стены лестницы. */
function house(k: Kit, M: Mats): void {
  const g = k.group()
  // фасад: окна квартир, окна лестницы, парадное, подвальные окна
  const holes: P2[][] = []
  for (let f = 1; f <= NF; f++) for (const x of WIN_X) holes.push(rect(x, L(f) + WIN.y0, WIN.w, WIN.h))
  for (let f = 1; f < NF; f++) holes.push(rect(SWIN.x0, MID(f) + SWIN.y0, SWIN.x1 - SWIN.x0, SWIN.y1 - SWIN.y0))
  holes.push(rect(PDOOR.x0, PDOOR.y0, PDOOR.x1 - PDOOR.x0, PDOOR.h))
  for (const x of WIN_X) holes.push(rect(x + 0.15, 0.32, 0.8, 0.42))
  wallX(k, 0, HX1, 0, TW, 0, EAVE, M.facade, holes, g)
  // торцы: правый — глухой; левый — за лестницей, с окнами (лестничная клетка вскрыта)
  wallZ(k, HX1 - TW, TW, HZ0, -TW, 0, EAVE, M.facade, [], g)
  const sideHoles: P2[][] = []
  for (let f = 1; f <= NF; f++) for (const z of [-8.6, -10.6]) sideHoles.push(rect(z, L(f) + WIN.y0, WIN.w, WIN.h))
  wallZ(k, 0, TW, HZ0, SZ0 - TW, 0, EAVE, M.facade, sideHoles, g)
  wallX(k, 0, HX1, HZ0 + TW, TW, 0, EAVE, M.facade, [], g)
  // внутренние стены лестницы: двери квартир на каждом этаже
  const inner: P2[][] = []
  const back: P2[][] = []
  for (let f = 1; f <= NF; f++) {
    inner.push(rect(DOOR.z0, L(f), DOOR.z1 - DOOR.z0, DOOR.h))
    back.push(rect(BDOOR.x0, L(f), BDOOR.x1 - BDOOR.x0, BDOOR.h))
  }
  wallZ(k, SX1, TW, SZ0 - TW, -TW, 0, TOP, M.core, inner, g)
  wallX(k, 0, SX1 + TW, SZ0, TW, 0, TOP, M.core, back, g)
  // чердачное перекрытие над лестницей
  k.box(SX1 + TW, 0.5, -TW - (SZ0 - TW), M.core, (SX1 + TW) / 2, TOP, (SZ0 - TW - TW) / 2, { parent: g })
  // тело дома (за фасадом): тёмный глухой короб — окна квартир темнеют; за дверью 17 оставлена прихожая
  const dark = k.mat('#1e1a18', { rough: 1 })
  const zc = (HZ0 + TW - TW) / 2
  const dz = -TW - HZ0 - TW - 0.02
  k.box(HX1 - TW - 5.9, EAVE - 0.4, dz, dark, (5.9 + HX1 - TW) / 2, 0.2, zc, { parent: g, cast: false })
  k.box(5.9 - SX1 - TW - 0.02, L(NF) - 0.25, dz, dark, (SX1 + TW + 5.9) / 2, 0.2, zc, { parent: g, cast: false })
  k.box(5.9 - SX1 - TW - 0.02, EAVE - 0.2 - (L(NF) + 3.25), dz, dark, (SX1 + TW + 5.9) / 2, L(NF) + 3.25, zc, { parent: g, cast: false })
  // фундамент под площадкой первого этажа, проходом и маршем
  k.box(SX1 - 0.02, L(1) - 0.02, LAND_Z - SZ0 - 0.02, M.core, SX1 / 2, 0, (SZ0 + LAND_Z) / 2, { parent: g })
  k.box(FB.x1 - FB.x0, L(1) - 0.02, ENTRY_Z - LAND_Z - 0.02, M.core, FBc, 0, (LAND_Z + ENTRY_Z) / 2, { parent: g })
  k.box(FB.x0 - 0.02, L(1) - 0.02, NOOK.z0 - LAND_Z - 0.02, M.core, FB.x0 / 2, 0, (LAND_Z + NOOK.z0) / 2, { parent: g })
  k.box(SX1 - 0.02, VEST_Y, -TW - NOOK.z0 - 0.02, M.core, SX1 / 2, 0, (NOOK.z0 - TW) / 2, { parent: g })
  k.box(HX1, 0.05, -HZ0, M.core, HX1 / 2, -0.05, HZ0 / 2, { parent: g, cast: false })
  k.bake(g)

  // обшивка лестничной клетки: известковые стены с крашеной панелью
  const lg = k.group()
  const s = 0.006
  wallZ(k, SX1 - s - 0.02, 0.02, SZ0 + s, -TW - s, 0, TOP, M.lime, inner, lg, false)
  wallX(k, 0, SX1 - s, SZ0 + s + 0.02, 0.02, 0, TOP, M.lime, back, lg, false)
  // панель по стенам площадок (масляная краска)
  for (let f = 1; f <= NF; f++) {
    k.box(0.012, 1.3, LAND_Z - SZ0 - 1.2, M.dado, SX1 - s - 0.028, L(f), (SZ0 + DOOR.z0 - 0.08) / 2 + 0.02, { parent: lg, cast: false })
    k.box(BDOOR.x0 - 0.12, 1.3, 0.012, M.dado, (BDOOR.x0 - 0.12) / 2 + 0.01, L(f), SZ0 + s + 0.028, { parent: lg, cast: false })
    k.box(SX1 - BDOOR.x1 - 0.14, 1.3, 0.012, M.dado, (SX1 + BDOOR.x1) / 2 + 0.05, L(f), SZ0 + s + 0.028, { parent: lg, cast: false })
  }
  // внутренняя сторона фасада в лестнице
  wallX(k, 0, SX1 - s, -TW - s, 0.02, 0, TOP, M.lime, [...Array.from({ length: NF - 1 }, (_, i) => rect(SWIN.x0, MID(i + 1) + SWIN.y0, SWIN.x1 - SWIN.x0, SWIN.y1 - SWIN.y0)), rect(PDOOR.x0, PDOOR.y0, PDOOR.x1 - PDOOR.x0, PDOOR.h)], lg, false)
  k.bake(lg)

  // срез: один лист по торцу (стены, перекрытие, фундамент) с проёмом лестничной клетки — швы не мерцают
  wallZ(k, -0.04, 0.04, SZ0 - TW, 0, 0, EAVE, M.cut, [rect(SZ0, VEST_Y, SZ1 - SZ0, TOP - VEST_Y)], k.root, false)

  // карнизы, пояса, руст цоколя
  const cg = k.group()
  k.box(HX1 + 0.3, 0.42, 0.5, M.trim, HX1 / 2, EAVE - 0.42, 0.18, { parent: cg })
  for (let f = 2; f <= NF; f++) k.box(HX1 + 0.1, 0.12, 0.08, M.trim, HX1 / 2, L(f) - 0.25, 0.04, { parent: cg })
  k.box(HX1 + 0.06, 0.08, 0.1, M.trim, HX1 / 2, L(1) - 0.04, 0.05, { parent: cg })
  k.bake(cg)
  k.box(HX1, L(1) - 0.06, 0.03, M.rust, HX1 / 2, 0, 0.016, { cast: false })
  // крыша и трубы
  const tin = tm(k, (() => {
    const t = roofTin('#5a6a64')
    t.wrapS = t.wrapT = THREE.RepeatWrapping
    t.repeat.set(4, 2)
    return t
  })(), { rough: 0.6, metal: 0.25 })
  roof(k, HX1, -HZ0, 3.0, tin, 0, EAVE, 0, { over: 0.35 })
  // фронтон над срезом — глухой
  k.extrude(
    [
      [0, EAVE],
      [-HZ0, EAVE],
      [-HZ0 / 2, EAVE + 2.95],
    ],
    0.3,
    M.facade,
    0.02,
    0,
    HZ0,
    { ry: -90 },
  )
  const brick = k.mat('#7a3e2c', { rough: 0.9 })
  for (const [x, z] of [
    [4.5, -3.0],
    [9.5, -7.5],
  ] as const) {
    k.box(0.6, 2.2, 0.6, brick, x, EAVE + 0.8, z)
    k.box(0.7, 0.12, 0.7, brick, x, EAVE + 3.0, z)
  }
}

/** Окна фасада копиями: рама с переплётом, стекло, отлив. */
function facadeWindows(k: Kit, M: Mats): void {
  const tpl = (g: THREE.Group, kk: Kit) => {
    const w = WIN.w
    const h = WIN.h
    const b = 0.06
    kk.box(w, b, 0.06, M.frame, w / 2, 0, -0.2, { parent: g })
    kk.box(w, b, 0.06, M.frame, w / 2, h - b, -0.2, { parent: g })
    for (const x of [b / 2, w - b / 2]) kk.box(b, h, 0.06, M.frame, x, 0, -0.2, { parent: g })
    kk.box(b * 0.7, h * 0.7, 0.05, M.frame, w / 2, 0, -0.2, { parent: g })
    kk.box(w, b * 0.7, 0.05, M.frame, w / 2, h * 0.7, -0.2, { parent: g })
    kk.box(w + 0.16, 0.05, 0.16, M.trim, w / 2, -0.05, 0.03, { parent: g })
    kk.box(w + 0.2, 0.14, 0.06, M.trim, w / 2, h + 0.08, 0.02, { parent: g })
  }
  const places: { x: number; y: number; z: number }[] = []
  for (let f = 1; f <= NF; f++) for (const x of WIN_X) places.push({ x, y: L(f) + WIN.y0, z: 0 })
  stamp(k, 'var-win', tpl, places, k.root)
  // стёкла одним листом на этаж (прозрачное не сливается)
  for (let f = 1; f <= NF; f++) for (const x of WIN_X) k.plane(WIN.w - 0.04, WIN.h - 0.04, M.glass, x + WIN.w / 2, L(f) + WIN.y0 + WIN.h / 2, -0.235)
  // окна торца (за лестницей)
  for (let f = 1; f <= NF; f++)
    for (const z of [-8.6, -10.6]) {
      const gw = k.group(0, L(f) + WIN.y0, z, { ry: -90 })
      k.box(WIN.w + 0.16, 0.05, 0.16, M.trim, WIN.w / 2, -0.05, 0.03, { parent: gw })
      k.plane(WIN.w - 0.04, WIN.h - 0.04, M.glass, WIN.w / 2, WIN.h / 2, -0.2, { parent: gw })
    }
  // подвальные окошки
  for (const x of WIN_X) k.plane(0.76, 0.38, k.mat('#222628', { rough: 0.4 }), x + 0.55, 0.53, -0.2, {})
}

/** Окна лестницы: высокие, с цветными стёклами вверху; пятна цветного света на площадках. */
function stairWindows(k: Kit, M: Mats): { patches: THREE.Mesh[] } {
  const g = k.group()
  const w = SWIN.x1 - SWIN.x0
  const h = SWIN.y1 - SWIN.y0
  const patches: THREE.Mesh[] = []
  const pm = new THREE.MeshBasicMaterial({ map: patchTex(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, opacity: 0.55 })
  for (let f = 1; f < NF; f++) {
    const y0 = MID(f) + SWIN.y0
    const z = -TW / 2
    const b = 0.07
    k.box(w, b, 0.08, M.frame, SWIN.x0 + w / 2, y0, z, { parent: g })
    k.box(w, b, 0.08, M.frame, SWIN.x0 + w / 2, y0 + h - b, z, { parent: g })
    for (const x of [SWIN.x0 + b / 2, SWIN.x1 - b / 2]) k.box(b, h, 0.08, M.frame, x, y0, z, { parent: g })
    k.box(b * 0.7, h, 0.06, M.frame, SWIN.x0 + w / 2, y0, z, { parent: g })
    for (const t of [0.24, 0.48, 0.66]) k.box(w, b * 0.6, 0.06, M.frame, SWIN.x0 + w / 2, y0 + h * t, z, { parent: g })
    k.plane(w - 0.06, h * 0.66 - 0.04, M.glass, SWIN.x0 + w / 2, y0 + h * 0.33, z - 0.01, { parent: g })
    // цветные стёкла: изнутри светятся на просвет, снаружи — тёмные, как настоящий витраж днём
    k.plane(w - 0.06, h * 0.34 - 0.06, M.vitrage, SWIN.x0 + w / 2, y0 + h * 0.83, z - 0.014, { parent: g, ry: 180 })
    k.plane(w - 0.06, h * 0.34 - 0.06, M.vitrageOut, SWIN.x0 + w / 2, y0 + h * 0.83, z - 0.006, { parent: g })
    k.box(w + 0.16, 0.05, 0.18, M.trim, SWIN.x0 + w / 2, y0 - 0.05, 0.03, { parent: g })
    // цветные пятна на полу промежуточной площадки
    const p = k.plane(1.6, 0.8, pm, SWIN.x0 + w / 2, MID(f) + 0.012, (MID_Z + SZ1) / 2 + 0.05, { rx: -90 })
    p.renderOrder = 2
    patches.push(p)
  }
  return { patches }
}

/** Парадное: двустворчатая дверь со стёклами, козырёк на кронштейнах, ступень; табличка улицы; фонарь. */
function porch(k: Kit, M: Mats): void {
  const g = k.group()
  const w = PDOOR.x1 - PDOOR.x0
  const xc = PDOOR.x0 + w / 2
  // коробка и створки
  k.box(w + 0.16, 0.1, 0.12, M.woodD, xc, PDOOR.y0 + PDOOR.h, -0.05, { parent: g })
  for (const s of [-1, 1]) {
    const lx = xc + s * (w / 4)
    k.box(w / 2 - 0.02, PDOOR.h - 0.02, 0.06, M.wood, lx, PDOOR.y0, -0.12, { parent: g })
    k.box(w / 2 - 0.2, 0.8, 0.012, M.glass, lx, PDOOR.y0 + 1.15, -0.085, { parent: g, cast: false })
    k.box(w / 2 - 0.2, 0.6, 0.02, M.woodD, lx, PDOOR.y0 + 0.2, -0.08, { parent: g, cast: false })
    rod(k, [xc + s * 0.06, PDOOR.y0 + 0.95, -0.07], [xc + s * 0.06, PDOOR.y0 + 1.25, -0.07], 0.012, M.brass, g, 6)
  }
  // ступень
  k.box(w + 0.7, VEST_Y - WALK_Y, 0.55, M.stone, xc, WALK_Y, 0.27, { parent: g })
  // козырёк
  const canopy = k.mat('#4a5a56', { rough: 0.55, metal: 0.3 })
  const cz = k.box(w + 0.8, 0.04, 1.0, canopy, xc, PDOOR.y0 + PDOOR.h + 0.32, 0.5, { parent: g, rx: -10 })
  cz.castShadow = true
  for (const s of [-1, 1]) {
    rod(k, [xc + s * (w / 2 + 0.3), PDOOR.y0 + PDOOR.h - 0.2, 0.02], [xc + s * (w / 2 + 0.3), PDOOR.y0 + PDOOR.h + 0.3, 0.9], 0.014, M.iron, g, 6)
    rod(k, [xc + s * (w / 2 + 0.3), PDOOR.y0 + PDOOR.h + 0.35, 0.02], [xc + s * (w / 2 + 0.3), PDOOR.y0 + PDOOR.h + 0.3, 0.9], 0.014, M.iron, g, 6)
  }
  k.bake(g)
  // табличка улицы
  plate(k, plateTex('varsonof', 'ВАРСОНОФЬЕВСКИЙ ПЕР.', 0.78, 0.28), 0.78, 0.28, PLATE[0], PLATE[1], 0.02)
  // фонарь на тротуаре
  const lp = k.group(6.2, WALK_Y, 2.2)
  rod(k, [0, 0, 0], [0, 3.6, 0], 0.07, M.iron, lp, 10)
  k.cyl(0.14, 0.18, 0.4, M.iron, 0, 0, 0, { parent: lp })
  rod(k, [0, 3.5, 0], [0, 3.6, -0.5], 0.03, M.iron, lp, 6)
  k.cyl(0.18, 0.12, 0.42, k.mat('#e8e2d0', { rough: 0.3, transparent: true, opacity: 0.8 }), 0, 3.25, -0.5, { parent: lp })
  k.cyl(0.22, 0.05, 0.12, M.iron, 0, 3.67, -0.5, { parent: lp })
}

/** Улица и двор: тротуар, бордюр, мостовая; двор с забором и воротами; соседний дом справа. */
function street(k: Kit, M: Mats): void {
  const g = k.group()
  const slab = tm(k, (() => {
    const t = slabTex()
    t.wrapS = t.wrapT = THREE.RepeatWrapping
    t.repeat.set(52 / 1.6, CURB_Z / 1.6)
    return t
  })(), { rough: 0.9 })
  k.box(52, WALK_Y, CURB_Z, slab, 4, 0, CURB_Z / 2, { parent: g, cast: false })
  k.box(52, WALK_Y + 0.02, 0.2, M.stone, 4, 0, CURB_Z - 0.1, { parent: g, cast: false })
  const cob = tm(k, (() => {
    const t = cobbleTex()
    t.wrapS = t.wrapT = THREE.RepeatWrapping
    t.repeat.set(52 / 2.2, (ROAD_Z1 - CURB_Z) / 2.2)
    return t
  })(), { rough: 1 })
  k.box(52, 0.06, ROAD_Z1 - CURB_Z, cob, 4, -0.06, (CURB_Z + ROAD_Z1) / 2, { parent: g, cast: false })
  k.box(52, WALK_Y, 2.6, slab, 4, 0, ROAD_Z1 + 1.3, { parent: g, cast: false })
  // двор слева: утоптанная земля
  const yard = tm(k, (() => {
    const t = plaster('#8a7a5c', { worn: 0.8, key: 'var-yard' })
    t.wrapS = t.wrapT = THREE.RepeatWrapping
    t.repeat.set(6, 6)
    return t
  })(), { rough: 1 })
  k.box(24, 0.04, 22, yard, -12, -0.04, -11, { parent: g, cast: false })
  k.box(20, 0.04, 30, yard, 8, -0.08, -27, { parent: g, cast: false })
  k.bake(g)
  // забор и ворота по линии улицы
  const fence = k.group()
  const board = k.mat('#6a5a46', { rough: 0.95 })
  for (let x = -11; x < -0.3; x += 0.2) {
    if (x > -6.2 && x < -3.4) continue
    k.box(0.16, 2.2 + Math.sin(x * 7) * 0.05, 0.04, board, x, 0, -0.1, { parent: fence })
  }
  k.box(10.8, 0.1, 0.06, board, -5.6, 0.5, -0.14, { parent: fence })
  k.box(10.8, 0.1, 0.06, board, -5.6, 1.7, -0.14, { parent: fence })
  for (const x of [-6.25, -3.35]) k.box(0.22, 2.8, 0.22, M.woodD, x, 0, -0.1, { parent: fence })
  k.bake(fence)
  // ворота приоткрыты
  const gate = k.group(-6.15, 0, -0.1, { ry: 30 })
  for (let i = 0; i < 7; i++) k.box(0.18, 2.3, 0.04, board, 0.12 + i * 0.2, 0, 0, { parent: gate })
  k.box(1.4, 0.1, 0.05, board, 0.72, 0.6, -0.03, { parent: gate })
  k.box(1.4, 0.1, 0.05, board, 0.72, 1.8, -0.03, { parent: gate })
  // тополь во дворе
  const bark = k.mat('#4a3e30', { rough: 1 })
  const leaf = k.mat('#4a5a36', { rough: 1 })
  for (const [x, z, s] of [
    [-9.5, -17.0, 1.0],
    [-15, -21, 1.2],
  ] as const) {
    rod(k, [x, 0, z], [x + 0.2, 7 * s, z], 0.2 * s, bark, k.root, 8)
    for (let i = 0; i < 5; i++) k.ball(1.4 * s, leaf, x + Math.sin(i * 2.3) * 0.6, (4.6 + i * 0.9) * s, z + Math.cos(i * 1.7) * 0.6, { scale: [1, 1.3, 1], seg: 10 })
  }
  // соседний дом справа
  stoneHouse(k, { x0: HX1, w: 12, z: 0, floors: 4, fh: 3.9, plinth: 0.8, color: '#b8a888', trim: '#d8ccb0', roof: '#5a6460', wins: [1.0, 3.6, 6.2, 8.8], winW: 1.2, winH: 2.0, key: 'var-next', depth: 11, sandrik: true, rise: 2.6 })
}

/** Лестница: площадки, марши, перила, двери квартир, лампочки, каморка дворника. */
interface Stair {
  door17: THREE.Group
  backDoor5: THREE.Group
  walled: THREE.Mesh
  numTex: THREE.CanvasTexture
  hall: THREE.Group
  bulbs: { mesh: THREE.Mesh; light: THREE.PointLight | null }[]
}

function stairs(k: Kit, M: Mats): Stair {
  const g = k.group()
  // площадки этажей и промежуточные (сверху — плитка, снизу — известь)
  const slab = (x0: number, x1: number, z0: number, z1: number, top: number, tile = true) => {
    k.box(x1 - x0, 0.2, z1 - z0, M.lime, (x0 + x1) / 2, top - 0.22, (z0 + z1) / 2, { parent: g })
    if (tile) k.extrude(rect(x0, -z1, x1 - x0, z1 - z0), 0.02, M.tile, 0, top, 0, { rx: -90, parent: g, cast: false })
    else k.box(x1 - x0, 0.02, z1 - z0, M.stone, (x0 + x1) / 2, top - 0.02, (z0 + z1) / 2, { parent: g })
  }
  for (let f = 1; f <= NF; f++) slab(0, SX1, SZ0, LAND_Z, L(f))
  for (let f = 1; f < NF; f++) slab(0, SX1, MID_Z, SZ1, MID(f))
  // тамбур и проход к площадке первого этажа
  slab(0, SX1, MID_Z, SZ1, VEST_Y)
  slab(FB.x0, FB.x1, LAND_Z, ENTRY_Z, L(1))
  slab(FA.x0, FB.x0 - 0.05, NOOK.z0, MID_Z, VEST_Y)
  // марши: ступени-брусья и наклонная подшивка снизу
  const ang = Math.atan2(FH / 2, MID_Z - LAND_Z) / D2R
  const len = Math.hypot(FH / 2, MID_Z - LAND_Z)
  const flight = (x0: number, x1: number, yBottom: number, up: 1 | -1) => {
    const w = x1 - x0
    const xc = (x0 + x1) / 2
    for (let i = 0; i < 9; i++) {
      const z0 = up > 0 ? LAND_Z + i * RUN : MID_Z - (i + 1) * RUN
      const top = yBottom + (i + 1) * RISE
      k.box(w, RISE + 0.2, RUN + 0.03, M.stone, xc, top - RISE - 0.2, z0 + RUN / 2, { parent: g })
    }
    const zc = (LAND_Z + MID_Z) / 2
    const sof = k.box(w - 0.02, 0.14, len - 0.3, M.lime, xc, yBottom + FH / 4 - 0.33, zc, { parent: g, rx: up > 0 ? -ang : ang })
    sof.castShadow = true
  }
  for (let f = 1; f < NF; f++) {
    flight(FA.x0, FA.x1, L(f), 1)
    flight(FB.x0, FB.x1, MID(f), -1)
  }
  // входные ступени: из тамбура к площадке первого этажа
  for (let i = 0; i < 5; i++) {
    const top = VEST_Y + (i + 1) * ((L(1) - VEST_Y) / 5)
    const z1 = MID_Z - i * 0.3
    k.box(FB.x1 - FB.x0, top - VEST_Y, 0.32, M.stone, FBc, VEST_Y, z1 - 0.16, { parent: g })
  }
  k.bake(g)

  // перила: чугунные балясины по ступеням, деревянный поручень
  const rg = k.group()
  const rail = (x: number, z0: number, y0: number, z1: number, y1: number, n: number) => {
    for (let i = 0; i <= n; i++) {
      const t = i / n
      const z = z0 + (z1 - z0) * t
      const y = y0 + (y1 - y0) * t
      k.box(0.018, 0.88, 0.018, M.iron, x, y, z, { parent: rg })
    }
    rod(k, [x, y0 + 0.9, z0], [x, y1 + 0.9, z1], 0.028, M.rail, rg, 6)
  }
  const wellA = FA.x1 - 0.03
  const wellB = FB.x0 + 0.03
  for (let f = 1; f < NF; f++) {
    rail(wellA, LAND_Z + 0.1, L(f) + RISE, MID_Z - 0.05, MID(f), 9)
    rail(wellB, MID_Z - 0.05, MID(f) + RISE, LAND_Z + 0.1, L(f + 1), 9)
    // ограждение пролёта на площадках
    rod(k, [wellA, MID(f) + 0.9, MID_Z], [wellB, MID(f) + 0.9, MID_Z], 0.028, M.rail, rg, 6)
    k.box(0.018, 0.88, 0.018, M.iron, (wellA + wellB) / 2, MID(f), MID_Z, { parent: rg })
    rod(k, [wellA, L(f + 1) + 0.9, LAND_Z + 0.1], [wellB, L(f + 1) + 0.9, LAND_Z + 0.1], 0.028, M.rail, rg, 6)
    k.box(0.018, 0.88, 0.018, M.iron, (wellA + wellB) / 2, L(f + 1), LAND_Z + 0.1, { parent: rg })
  }
  // верхняя площадка: перила вдоль края над пролётом и над маршем A
  for (let i = 0; i <= 8; i++) k.box(0.018, 0.88, 0.018, M.iron, 0.08 + i * ((FB.x0 - 0.08) / 8), L(NF), LAND_Z + 0.06, { parent: rg })
  rod(k, [0.06, L(NF) + 0.9, LAND_Z + 0.06], [FB.x0, L(NF) + 0.9, LAND_Z + 0.06], 0.028, M.rail, rg, 6)
  // входные ступени — перила
  rail(FB.x0 + 0.03, MID_Z - 0.05, VEST_Y + 0.16, ENTRY_Z + 0.1, L(1), 4)
  k.bake(rg)

  // двери квартир
  const leafTpl = (g2: THREE.Group, kk: Kit) => {
    kk.box(0.06, DOOR.h - 0.02, DOOR.z1 - DOOR.z0 - 0.04, M.padding, 0, 0.01, 0, { parent: g2 })
    kk.box(0.02, 0.06, 0.06, M.brass, -0.04, 1.02, (DOOR.z1 - DOOR.z0) / 2 - 0.14, { parent: g2 })
    kk.cyl(0.022, 0.022, 0.03, M.brass, -0.045, 1.2, (DOOR.z1 - DOOR.z0) / 2 - 0.14, { parent: g2, rz: 90 })
  }
  const casing = k.group()
  const places: { x: number; y: number; z: number; turn: number }[] = []
  for (let f = 1; f <= NF; f++) {
    // в стене вдоль лестницы (лицом к срезу): № 4f−3
    if (f < NF) places.push({ x: SX1 + 0.05, y: L(f), z: (DOOR.z0 + DOOR.z1) / 2, turn: 0 })
    k.box(0.04, 0.1, DOOR.z1 - DOOR.z0 + 0.2, M.woodD, SX1 - 0.03, L(f) + DOOR.h, (DOOR.z0 + DOOR.z1) / 2, { parent: casing })
    for (const z of [DOOR.z0 - 0.05, DOOR.z1 + 0.05]) k.box(0.04, DOOR.h, 0.1, M.woodD, SX1 - 0.03, L(f), z, { parent: casing })
    // в задней стене: № 4f−2
    if (f < NF) places.push({ x: (BDOOR.x0 + BDOOR.x1) / 2, y: L(f), z: SZ0 - 0.05, turn: 90 })
    k.box(BDOOR.x1 - BDOOR.x0 + 0.2, 0.1, 0.04, M.woodD, (BDOOR.x0 + BDOOR.x1) / 2, L(f) + BDOOR.h, SZ0 + 0.03, { parent: casing })
    for (const x of [BDOOR.x0 - 0.05, BDOOR.x1 + 0.05]) k.box(0.1, BDOOR.h, 0.04, M.woodD, x, L(f), SZ0 + 0.03, { parent: casing })
    // звонок у двери в стене вдоль лестницы
    k.cyl(0.03, 0.03, 0.02, M.trim, SX1 - 0.02, L(f) + 1.45, DOOR.z0 - 0.22, { parent: casing, rz: 90 })
  }
  k.bake(casing)
  stamp(k, 'var-leaf', leafTpl, places, k.root)
  // номера на дверях нижних этажей
  for (let f = 1; f < NF; f++) {
    const n1 = canvasTex(`var-num-${4 * f - 3}`, 64, 40, numDraw(String(4 * f - 3)))
    k.plane(0.13, 0.08, k.mat('#ffffff', { map: n1, rough: 0.4 }), SX1 + 0.012, L(f) + 1.62, (DOOR.z0 + DOOR.z1) / 2, { ry: -90 })
    const n2 = canvasTex(`var-num-${4 * f - 2}`, 64, 40, numDraw(String(4 * f - 2)))
    k.plane(0.13, 0.08, k.mat('#ffffff', { map: n2, rough: 0.4 }), (BDOOR.x0 + BDOOR.x1) / 2, L(f) + 1.62, SZ0 + 0.012, {})
  }
  // верхний этаж: дверь квартиры 17 (открывается внутрь), дверь 18
  const door17 = k.group(SX1 + 0.05, L(NF), DOOR.z0 + 0.02)
  const leaf17 = k.group(0, 0, 0, { parent: door17 })
  leafTpl(leaf17, k)
  leaf17.children.forEach((c) => (c.position.z += (DOOR.z1 - DOOR.z0) / 2 - 0.02))
  const numTex = canvasTex('var-num-top', 64, 40, numDraw('17'))
  k.plane(0.13, 0.08, k.mat('#ffffff', { map: numTex, rough: 0.4 }), -0.038, 1.62, (DOOR.z1 - DOOR.z0) / 2 - 0.02, { parent: leaf17, ry: -90 })
  const backDoor5 = k.group((BDOOR.x0 + BDOOR.x1) / 2, L(NF), SZ0 - 0.05, { ry: 90 })
  leafTpl(backDoor5, k)
  const n18 = canvasTex('var-num-18', 64, 40, numDraw('18'))
  k.plane(0.13, 0.08, k.mat('#ffffff', { map: n18, rough: 0.4 }), -0.038, 1.62, 0, { parent: backDoor5, ry: -90 })
  // прихожая за дверью 17 (видна, когда дверь открыта)
  const hall = k.group()
  const parquet = tm(k, (() => {
    const t = planks('#8a6040', { dir: 'h', n: 10, worn: 0.4, key: 'var-parquet' })
    t.wrapS = t.wrapT = THREE.RepeatWrapping
    t.repeat.set(2, 2)
    return t
  })(), { rough: 0.6 })
  k.box(2.2, 0.04, 2.0, parquet, SX1 + TW + 1.1, L(NF) - 0.04, (SZ0 + LAND_Z) / 2, { parent: hall, cast: false })
  wallZ(k, SX1 + TW + 2.2, 0.1, SZ0, LAND_Z, L(NF), L(NF) + 3.2, k.mat('#a89a7a', { rough: 0.9 }), [], hall)
  wallX(k, SX1 + TW, SX1 + TW + 2.3, SZ0, 0.1, L(NF), L(NF) + 3.2, k.mat('#a89a7a', { rough: 0.9 }), [], hall)
  wallX(k, SX1 + TW, SX1 + TW + 2.3, LAND_Z + 0.1, 0.1, L(NF), L(NF) + 3.2, k.mat('#a89a7a', { rough: 0.9 }), [], hall)
  k.box(0.04, 0.9, 0.5, k.mat('#c4ced2', { rough: 0.08, metal: 0.5 }), SX1 + TW + 2.14, L(NF) + 0.9, -5.0, { parent: hall, cast: false })
  hall.visible = false
  // лампочки на шнурах над площадками
  const bulbs: Stair['bulbs'] = []
  const glass = k.glow('#fff2c8')
  for (let f = 1; f <= NF; f++) {
    const y = (f < NF ? L(f + 1) : TOP) - 0.24
    rod(k, [1.5, y + 0.02, -5.4], [1.5, (f < NF ? L(f + 1) : TOP) - 0.02, -5.4], 0.005, M.iron, k.root, 4)
    const mesh = k.ball(0.04, glass, 1.5, y - 0.03, -5.4, { cast: false, seg: 10 })
    const light = f % 2 === 1 || f === NF ? new THREE.PointLight('#ffd8a0', 0, 7, 1.6) : null
    if (light) {
      light.position.set(1.5, y - 0.1, -5.2)
      k.root.add(light)
    }
    bulbs.push({ mesh, light })
  }
  // «На площадке была только одна квартира» (гл. XXIII): проём задней двери заложен
  const walled = k.box(BDOOR.x1 - BDOOR.x0 + 0.02, BDOOR.h, TW + 0.02, M.lime, (BDOOR.x0 + BDOOR.x1) / 2, L(NF), SZ0 - TW / 2 + 0.01, { cast: false })
  walled.visible = false
  nook(k, M)
  return { door17: leaf17, backDoor5, walled, numTex, hall, bulbs }
}

/** Каморка дворника под маршем: дощатая перегородка, топчан, веник, лопата, валенки, лампа, картуз на гвозде. */
function nook(k: Kit, M: Mats): void {
  const g = k.group()
  // перегородка со стороны прохода — по скату марша
  const y0 = VEST_Y
  const yAt = (z: number) => L(1) + ((z - LAND_Z) / (MID_Z - LAND_Z)) * (FH / 2) - 0.32
  const pts: P2[] = [
    [NOOK.z0, y0],
    [NOOK.z1, y0],
    [NOOK.z1, yAt(NOOK.z1)],
    [NOOK.z0, yAt(NOOK.z0)],
  ]
  k.extrude(pts.map(([z, y]) => [z - NOOK.z0, y] as P2), 0.04, M.plank, FB.x0 - 0.09, 0, NOOK.z0, { ry: -90, parent: g })
  k.extrude(rect(0, y0, 1.25, yAt(NOOK.z0) - y0), 0.04, M.plank, FA.x0 + 0.02, 0, NOOK.z0 + 0.04, { parent: g })
  // топчан с одеялом
  k.box(0.7, 0.4, 1.4, M.wood, 0.55, y0, -2.65, { parent: g })
  soft(k, 0.72, 0.1, 1.42, 0.04, k.mat('#6a4a5a', { rough: 1 }), 0.55, y0 + 0.4, -2.65, g)
  soft(k, 0.5, 0.12, 0.3, 0.05, k.mat('#d8d0c0', { rough: 1 }), 0.55, y0 + 0.48, -3.15, g)
  // валенки, веник, лопата, ведро
  for (const dx of [0, 0.14]) k.box(0.1, 0.32, 0.22, k.mat('#3a3430', { rough: 1 }), 1.05 + dx, y0, -1.95, { parent: g })
  rod(k, [1.22, y0, -3.35], [1.28, y0 + 1.25, -3.3], 0.014, M.wood, g, 6)
  k.cyl(0.03, 0.1, 0.3, k.mat('#a8904a', { rough: 1 }), 1.22, y0, -3.35, { parent: g })
  rod(k, [0.12, y0, -1.8], [0.1, y0 + 1.3, -1.9], 0.015, M.wood, g, 6)
  k.box(0.24, 0.3, 0.02, k.mat('#5a5a5a', { rough: 0.5, metal: 0.5 }), 0.12, y0, -1.8, { parent: g })
  // полка с керосиновой лампой, картуз на гвозде
  k.box(0.5, 0.03, 0.2, M.wood, 0.45, y0 + 1.3, NOOK.z0 + 0.15, { parent: g })
  k.cyl(0.05, 0.06, 0.12, M.brass, 0.4, y0 + 1.33, NOOK.z0 + 0.15, { parent: g, seg: 10 })
  k.cyl(0.035, 0.05, 0.14, k.mat('#e8e4d8', { rough: 0.2, transparent: true, opacity: 0.7 }), 0.4, y0 + 1.45, NOOK.z0 + 0.15, { parent: g, seg: 10 })
  k.cyl(0.11, 0.12, 0.06, k.mat('#2a2622', { rough: 0.7 }), 0.95, y0 + 1.5, NOOK.z0 + 0.07, { parent: g, rx: 80 })
  k.bake(g)
}

// ───────────── извозчик ─────────────

const HORSE: BeastLook = { kind: 'horse', coat: '#3e2e22', mane: '#16100c' }

interface Cab {
  group: THREE.Group
  horse: ReturnType<typeof beast>
  wheels: THREE.Object3D[]
}

/** Пролётка: колёса, кузов с откинутым верхом, козлы, оглобли, дуга, лошадь; на сиденье — Эллочка и два стула. */
function cab(k: Kit): Cab {
  const g = k.group(-14, 0, CAB_Z, { ry: 90 })
  const body = k.mat('#1c1a1a', { rough: 0.35 })
  const wood = k.mat('#2a2018', { rough: 0.6 })
  const leather = k.mat('#2a2622', { rough: 0.7 })
  const iron = k.mat('#3a3632', { rough: 0.5, metal: 0.5 })
  const wheels: THREE.Object3D[] = []
  const wheel = (z: number, r: number) => {
    for (const s of [-1, 1]) {
      const w = k.group(s * 0.62, r, z, { parent: g })
      const rim = new THREE.Mesh(new THREE.TorusGeometry(r, 0.03, 6, 24), wood)
      rim.rotation.y = Math.PI / 2
      rim.castShadow = true
      w.add(rim)
      for (let i = 0; i < 5; i++) {
        const sp = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.025, r * 2 - 0.04), wood)
        sp.rotation.x = (i / 5) * Math.PI
        w.add(sp)
      }
      wheels.push(w)
    }
  }
  wheel(-0.85, 0.5)
  wheel(0.75, 0.36)
  const fg = k.group(0, 0, 0, { parent: g })
  k.box(1.36, 0.05, 0.06, iron, 0, 0.48, -0.85, { parent: fg })
  k.box(1.36, 0.05, 0.06, iron, 0, 0.34, 0.75, { parent: fg })
  for (const s of [-1, 1]) k.box(0.05, 0.05, 1.7, iron, s * 0.42, 0.56, -0.05, { parent: fg })
  k.box(1.0, 0.36, 1.3, body, 0, 0.62, -0.5, { parent: fg })
  soft(k, 0.9, 0.16, 0.5, 0.05, leather, 0, 0.98, -0.75, fg)
  soft(k, 0.92, 0.5, 0.12, 0.05, leather, 0, 1.1, -1.06, fg)
  const hoodM = k.mat('#2a2622', { rough: 0.7, side: THREE.DoubleSide })
  for (let i = 0; i < 3; i++) {
    const hood = new THREE.Mesh(new THREE.CylinderGeometry(0.42 - i * 0.04, 0.42 - i * 0.04, 1.0, 14, 1, true, Math.PI, Math.PI / 2), hoodM)
    hood.rotation.z = Math.PI / 2
    hood.position.set(0, 1.2, -1.16 - i * 0.04)
    hood.castShadow = true
    fg.add(hood)
  }
  k.box(0.6, 0.5, 0.08, body, 0, 0.98, 0.18, { parent: fg })
  soft(k, 0.6, 0.12, 0.34, 0.04, leather, 0, 1.48, 0.32, fg)
  k.box(0.08, 0.5, 0.08, iron, 0, 0.98, 0.32, { parent: fg })
  k.box(0.7, 0.05, 0.4, wood, 0, 0.6, 0.75, { parent: fg })
  const shaftM = k.mat('#4a3a2a', { rough: 0.7 })
  for (const s of [-1, 1]) rod(k, [s * 0.34, 0.5, 0.75], [s * 0.36, 0.95, 3.5], 0.035, shaftM, fg, 8)
  const duga = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.04, 8, 20, Math.PI), k.mat('#8a2a1e', { rough: 0.6 }))
  duga.position.set(0, 1.25, 3.0)
  duga.castShadow = true
  fg.add(duga)
  k.bake(fg)
  const horse = beast(k, HORSE, 0, 2.55, { parent: g })
  horse.root.rotation.y = Math.PI / 2
  return { group: g, horse, wheels }
}

// ───────────── путь по лестнице ─────────────

/** Путь вниз от двери верхнего этажа до парадного (вверх — тот же в обратном порядке). */
function stairPath(fromFloor = NF): V3[] {
  const p: V3[] = [[SX1 - 0.55, L(fromFloor), (DOOR.z0 + DOOR.z1) / 2]]
  for (let f = fromFloor; f > 1; f--) {
    p.push([FBc, L(f), LAND_Z - 0.35], [FBc, L(f), LAND_Z])
    p.push([FBc, MID(f - 1), MID_Z], [FBc, MID(f - 1), MID_Z + 0.45], [FAc, MID(f - 1), MID_Z + 0.45], [FAc, MID(f - 1), MID_Z])
    p.push([FAc, L(f - 1), LAND_Z], [FAc, L(f - 1), LAND_Z - 0.45])
  }
  p.push([FBc, L(1), LAND_Z - 0.45], [FBc, L(1), ENTRY_Z], [FBc, VEST_Y, MID_Z], [FBc, VEST_Y, MID_Z + 0.5], [(PDOOR.x0 + PDOOR.x1) / 2, VEST_Y, -0.6], [(PDOOR.x0 + PDOOR.x1) / 2, VEST_Y, 0.25], [(PDOOR.x0 + PDOOR.x1) / 2 + 0.6, WALK_Y, 1.4])
  return p
}

/** Кукла идёт по ломаной (с высотой): позиция, поворот, покачивание. */
class Walker {
  private seg = 0
  private t = 0
  private phase = 0
  active = false
  done: (() => void) | null = null
  constructor(
    readonly d: Doll,
    public path: V3[],
    public speed: number,
  ) {}
  start(path: V3[], speed: number, delay = 0): void {
    this.path = path
    this.speed = speed
    this.seg = 0
    this.t = -delay
    this.active = true
    const [x, y, z] = path[0]
    this.d.root.position.set(x, y, z)
  }
  update(dt: number): void {
    if (!this.active) return
    if (this.t < 0) {
      this.t += dt
      return
    }
    let step = this.speed * dt
    while (step > 0 && this.seg < this.path.length - 1) {
      const a = this.path[this.seg]
      const b = this.path[this.seg + 1]
      const len = Math.max(0.001, Math.hypot(b[0] - a[0], b[2] - a[2], (b[1] - a[1]) * 0.6))
      const left = len * (1 - this.t)
      if (step < left) {
        this.t += step / len
        step = 0
      } else {
        step -= left
        this.seg++
        this.t = 0
      }
    }
    if (this.seg >= this.path.length - 1) {
      const e = this.path[this.path.length - 1]
      this.d.root.position.set(e[0], e[1], e[2])
      this.active = false
      this.done?.()
      return
    }
    const a = this.path[this.seg]
    const b = this.path[this.seg + 1]
    const x = a[0] + (b[0] - a[0]) * this.t
    const y = a[1] + (b[1] - a[1]) * this.t
    const z = a[2] + (b[2] - a[2]) * this.t
    this.phase += dt * this.speed * 5.5
    this.d.root.position.set(x, y + Math.abs(Math.sin(this.phase)) * 0.035, z)
    if (Math.hypot(b[0] - a[0], b[2] - a[2]) > 0.01) this.d.v.turn = turnTo(a[0], a[2], b[0], b[2])
    this.d.root.rotation.z = Math.sin(this.phase) * 0.07
  }
}

// ───────────── люди ─────────────

interface Spot {
  x: number
  z: number
  y?: number
  turn: number
  pose?: Pose
  /** Идти сюда от точки from (по тротуару). */
  from?: P2
  speed?: number
  frame?: View3D
}

const STAND: Pose = { legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], sit: false, lean: 0, twist: 0, bow: 0, head: [0, 0, 0], armL: ARMS.down, armR: ARMS.down }
const PALM: Arm = [70, -8, 20, 60]
const KNOCK: Arm = [96, -12, 96, -20]
const CARRY: Arm = [62, -10, 40, -10]
const DOORX = (PDOOR.x0 + PDOOR.x1) / 2
/** У двери 17 — наискось, с улицы: видны и стучащая рука, и тот, кто открыл. */
const DOOR_FRAME: View3D = { at: [SX1 - 0.35, L(NF) + 1.15, (DOOR.z0 + DOOR.z1) / 2], w: 2.8, h: 2.4, yaw: -55, pitch: 5 }

const OSTAP_AT: Record<string, Spot> = {
  lane: { x: DOORX + 1.5, z: 1.25, y: WALK_Y, turn: -100, pose: { ...STAND }, from: [9.5, 1.3], speed: 1.3 },
  porch: { x: DOORX + 1.3, z: 1.05, y: WALK_Y, turn: -120, pose: { ...STAND, head: [0, 8, 0] } },
  pay: { x: DOORX + 1.3, z: 1.05, y: WALK_Y, turn: -120, pose: { ...STAND, armR: PALM, head: [0, 14, 0] } },
  door: { x: SX1 - 0.62, z: (DOOR.z0 + DOOR.z1) / 2, y: L(NF), turn: 90, pose: { ...STAND, armR: KNOCK }, frame: DOOR_FRAME },
  wait: { x: SX1 - 0.62, z: (DOOR.z0 + DOOR.z1) / 2, y: L(NF), turn: 90, pose: { ...STAND, armL: ARMS.back, armR: ARMS.back }, frame: DOOR_FRAME },
}
const BESP_AT: Record<string, Spot> = {
  run: { x: DOORX + 0.3, z: 0.95, y: WALK_Y, turn: -110, pose: { ...STAND }, from: [8.0, 1.0], speed: 2.6 },
  point: { x: DOORX + 0.55, z: 1.0, y: WALK_Y, turn: 35, pose: { ...STAND, armR: [-18, 82, 8, 0], head: [-48, -4, 0] } },
  hand: { x: DOORX + 0.45, z: 0.95, y: WALK_Y, turn: 70, pose: { ...STAND, armL: PALM, head: [0, -16, 0] } },
}

function people(k: Kit, P: { views: Record<string, View3D>; S: Stair; C: Cab }): { update: (f: Flags) => void } {
  const mk = (look: DollLook, x: number, z: number, pose: Pose = {}) => {
    const d = doll(k, look, x, z, { ...STAND, ...pose })
    d.root.visible = false
    return d
  }
  const ostap = mk(OSTAP_DANDY, OSTAP_AT.porch.x, OSTAP_AT.porch.z)
  const boy = mk(BESPRIZORNY_V, BESP_AT.point.x, BESP_AT.point.z)
  const ernest = mk(ERNEST, 0, 0)
  const dvornik = mk(DVORNIK_V, 0, 0, { armL: CARRY, armR: CARRY })
  const ella = mk(ELLOCHKA, SX1 + TW + 0.3, (DOOR.z0 + DOOR.z1) / 2, { turn: -90, armL: [-15, 45, 100, -90] })
  ella.root.position.y = L(NF)
  k.talker('ostap', ostap)
  k.talker('besp', boy)
  k.talker('ellochka', ella)
  // в пролётке: извозчик на козлах, Эллочка «с шиком», два стула
  const izv = doll(k, IZVOZCHIK, 0, 0.3, { ...STAND, sit: true, seat: 1.48, armL: [40, -6, 50, -10], armR: [40, -6, 50, -10], head: [0, 6, 0] }, { parent: P.C.group })
  izv.life = 0.6
  const ellaCab = doll(k, ELLOCHKA_OUT, -0.22, -0.78, { ...STAND, sit: true, seat: 1.12, head: [-8, -8, 6], armL: [-15, 45, 100, -90], armR: [30, 10, 70, -40] }, { parent: P.C.group })
  k.talker('ellochka', ellaCab)
  const CM = chairMats(k)
  gambsChair(k, 0.24, -0.8, 0, { parent: P.C.group, mats: CM, y: 1.12 })
  gambsChair(k, 0.0, -0.12, 180, { parent: P.C.group, mats: CM, y: 0.98 })
  // реквизит: узел и сапоги у инженера, стул у дворника
  const s = ernest.h / 1.75
  const knot = k.group(0, -0.05 * s, 0.02, { parent: ernest.armL.c })
  k.ball(0.2, k.mat('#8a6a5a', { rough: 1 }), 0, -0.24, 0, { parent: knot, scale: [1.15, 0.85, 0.95] })
  const boots = k.group(0, -0.12, 0.09, { parent: ernest.armR.b, rx: -70 })
  soft(k, 0.16, 0.42, 0.22, 0.06, k.mat('#ffffff', { map: newsTex(), rough: 0.9 }), 0, -0.1, 0, boots)
  ernest.set({ armL: ARMS.down, armR: [24, -10, 76, -40] })
  const carried: GambsParts & { group: THREE.Group } = gambsChair(k, 0, 0, 0, { mats: CM })
  dvornik.root.add(carried.group)
  carried.group.position.set(0, 0.66, 0.4)
  carried.group.rotation.set(0, Math.PI, 0)

  // прохожие утром
  const passers = [mk(PROHOZHIY, 18, 1.8), mk(PROHOZHAYA, -2, 10.0)]
  const loops: [P2, P2][] = [
    [
      [20, 1.9],
      [-6, 1.9],
    ],
    [
      [-8, 10.2],
      [22, 10.2],
    ],
  ]
  passers.forEach((d, i) => {
    d.root.position.y = WALK_Y
    const go = async (j: number): Promise<void> => {
      const [x, z] = loops[i][j % 2]
      await d.walkTo(x, z, 0.9 + i * 0.15)
      await d.wait(1.5 + i)
      return go(j + 1)
    }
    void go(1)
  })

  const walkers = new Map<Doll, Walker>()
  const W = (d: Doll) => {
    let w = walkers.get(d)
    if (!w) walkers.set(d, (w = new Walker(d, [], 1)))
    return w
  }
  k.anim((_t, dt) => {
    for (const w of walkers.values()) w.update(dt)
  })
  if (import.meta.env.DEV) (window as unknown as { __var: unknown }).__var = { ostap, boy, ernest, dvornik, ella, views: P.views }

  type St = { cur: string; seq: number }
  const S = new Map<Doll, St>()
  const go = (d: Doll, table: Record<string, Spot>, key: string, instant: boolean) => {
    const st = S.get(d) ?? { cur: '?', seq: 0 }
    S.set(d, st)
    if (key === st.cur) return
    const prev = st.cur
    st.cur = key
    const my = ++st.seq
    const sp = table[key] ?? null
    W(d).active = false
    if (!sp) {
      d.root.visible = false
      return
    }
    d.root.visible = true
    d.root.rotation.z = 0
    d.root.position.y = sp.y ?? 0
    const pose: Pose = { ...STAND, ...(sp.pose ?? {}) }
    const arrive = () => {
      if (st.seq !== my) return
      void d.pose({ ...pose, turn: sp.turn }, 0.45)
    }
    const near = prev && table[prev] && Math.hypot(table[prev].x - sp.x, table[prev].z - sp.z) < 1.5 && (table[prev].y ?? 0) === (sp.y ?? 0)
    if (instant || (!sp.from && !near)) {
      d.place(sp.x, sp.z, sp.turn)
      d.set({ ...pose, turn: sp.turn })
      return
    }
    if (near) {
      void d.walkTo(sp.x, sp.z, 0.9).then(arrive)
      return
    }
    const [fx, fz] = sp.from!
    d.place(fx, fz, turnTo(fx, fz, sp.x, sp.z))
    d.set({ ...STAND, turn: turnTo(fx, fz, sp.x, sp.z) })
    void d.walkTo(sp.x, sp.z, sp.speed ?? 1.1).then(arrive)
  }

  const frame = (id: string, d: Doll, sp: Spot | null, partner: Doll | null) => {
    if (!sp || !d.root.visible) return
    if (sp.frame) {
      P.views[id] = sp.frame
      return
    }
    let cx = sp.x
    let cz = sp.z
    if (partner && partner.root.visible) {
      cx = cx * 0.65 + partner.root.position.x * 0.35
      cz = cz * 0.65 + partner.root.position.z * 0.35
    }
    P.views[id] = { at: [cx, (sp.y ?? 0) + 1.05, cz], w: 3.0, h: 2.5, yaw: -6, pitch: 5 }
  }

  let first = true
  let cabT = -1
  let cabMode = ''
  const update = (f: Flags) => {
    const instant = first || (import.meta.env.DEV && !!(window as unknown as { __varNoWalk?: boolean }).__varNoWalk)
    first = false
    // Остап: по переулку, у парадного; по лестнице — вверх; у двери 17
    const ok = f.ostap ?? ''
    if (ok === 'climb') {
      const st = S.get(ostap) ?? { cur: '?', seq: 0 }
      S.set(ostap, st)
      if (st.cur !== 'climb') {
        st.cur = 'climb'
        st.seq++
        ostap.root.visible = true
        ostap.set({ ...STAND })
        const path = stairPath(NF).reverse()
        const up = path.slice(path.findIndex((p) => p[1] >= L(3) - 0.01))
        if (instant) {
          const e = up[up.length - 1]
          ostap.place(e[0], e[2], 90)
          ostap.root.position.y = e[1]
        } else W(ostap).start(up, 1.3)
      }
    } else if (ok === 'in') {
      const st = S.get(ostap) ?? { cur: '?', seq: 0 }
      S.set(ostap, st)
      if (st.cur !== 'in') {
        st.cur = 'in'
        st.seq++
        ostap.root.visible = true
        ostap.root.position.y = L(NF)
        if (instant) ostap.root.visible = false
        else
          W(ostap).start(
            [
              [SX1 - 0.62, L(NF), (DOOR.z0 + DOOR.z1) / 2],
              [SX1 + TW + 0.4, L(NF), (DOOR.z0 + DOOR.z1) / 2],
              [SX1 + TW + 1.4, L(NF), (DOOR.z0 + DOOR.z1) / 2 + 0.3],
            ],
            1.0,
          )
        W(ostap).done = () => {
          if (S.get(ostap)?.cur === 'in') ostap.root.visible = false
        }
      }
    } else go(ostap, OSTAP_AT, ok, instant)
    // мальчик: бежит впереди, указывает, протягивает руку, убегает
    const bk = f.besp ?? ''
    if (bk === 'away') {
      const st = S.get(boy) ?? { cur: '?', seq: 0 }
      S.set(boy, st)
      if (st.cur !== 'away') {
        st.cur = 'away'
        st.seq++
        if (instant || !boy.root.visible) boy.root.visible = false
        else {
          void boy.walkTo(18, 1.6, 2.6).then(() => {
            if (S.get(boy)?.cur === 'away') boy.root.visible = false
          })
        }
      }
    } else go(boy, BESP_AT, bk, instant)
    // инженер «лавиной» и дворник со стулом — по лестнице вниз
    const run = f.ernest === 'run'
    if (run !== ernest.root.visible) {
      ernest.root.visible = run
      if (run) {
        if (instant) {
          const p = stairPath(3)
          ernest.place(p[4][0], p[4][2], 0)
          ernest.root.position.y = p[4][1]
        } else W(ernest).start(stairPath(NF), 3.6)
        W(ernest).done = () => {
          ernest.root.visible = false
        }
      } else W(ernest).active = false
    }
    const carry = f.dvornik === 'carry'
    if (carry !== dvornik.root.visible) {
      dvornik.root.visible = carry
      if (carry) {
        if (instant) {
          const p = stairPath(4)
          dvornik.place(p[2][0], p[2][2], 180)
          dvornik.root.position.y = p[2][1]
        } else W(dvornik).start(stairPath(NF), 1.7, 1.2)
        W(dvornik).done = () => {
          dvornik.root.visible = false
        }
      } else W(dvornik).active = false
    }
    // Эллочка в дверях
    ella.root.visible = f.ella === 'door'
    // извозчик
    const cm = f.cab === 'go' ? 'go' : f.cab === 'stop' ? 'stop' : ''
    if (cm !== cabMode) {
      cabMode = cm
      P.C.group.visible = !!cm
      cabT = cm === 'go' && !instant ? 0 : -1
      if (cm === 'stop' || (cm === 'go' && instant)) P.C.group.position.x = CAB_STOP
      if (cm === 'go' && !instant) P.C.group.position.x = CAB_FROM
    }
    // кадры говорящих
    frame('ostap', ostap, OSTAP_AT[ok] ?? null, boy)
    frame('besp', boy, BESP_AT[bk] ?? null, ostap)
    if (ok === 'climb') P.views.ostap = { at: [1.5, L(4) + 0.9, -3.1], w: 6.6, h: 9.6, yaw: -90, pitch: 4 }
    P.views.ellochka = f.ella === 'door' ? { ...DOOR_FRAME, at: [SX1 + 0.05, L(NF) + 1.1, (DOOR.z0 + DOOR.z1) / 2] } : P.views.door
    for (const p of passers) p.root.visible = f.people !== '0'
  }
  // пролётка едет — покадрово
  k.anim((_t, dt) => {
    if (cabT < 0) {
      P.C.horse.walk = 0
      return
    }
    cabT += dt
    const dur = 7.0
    const q = Math.min(1, cabT / dur)
    const e = 1 - Math.pow(1 - q, 2.2)
    const x = CAB_FROM + (CAB_STOP - CAB_FROM) * e
    const dx = x - P.C.group.position.x
    P.C.group.position.x = x
    P.C.horse.walk = q < 1 ? 1 : 0
    for (const w of P.C.wheels) w.rotation.x += dx / 0.45
    if (q >= 1) cabT = -1
  })
  return { update }
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  evening: {
    sky: ['#7a86a0', '#d8b08a', '#f2c88e'],
    sun: { dir: [-0.72, 0.36, 0.6], color: '#ffc488', power: 3.6 },
    hemi: { sky: '#e8cca8', ground: '#5a4430', power: 1.1 },
    fog: { color: '#e2c4a0', density: 0.004 },
    exposure: 1.14,
    sat: 0.46,
    clouds: { color: '#ffe0c0', opacity: 0.4 },
    ink: '#24160c',
    paper: '#f0dcb8',
    vignette: 0.44,
  },
  morning: {
    sky: ['#9ab4c8', '#dce2dc', '#f2ecd8'],
    sun: { dir: [-0.42, 0.62, 0.66], color: '#fff0d6', power: 4.0 },
    hemi: { sky: '#eef0e8', ground: '#6a5a44', power: 1.2 },
    fog: { color: '#e6e2d4', density: 0.0035 },
    exposure: 1.14,
    sat: 0.44,
    clouds: { color: '#ffffff', opacity: 0.4 },
    ink: '#20160e',
    paper: '#f2e4c6',
    vignette: 0.42,
  },
  day: {
    sky: ['#a8bcc8', '#dcdcd0', '#f0e8d0'],
    sun: { dir: [-0.5, 0.7, 0.5], color: '#fff2dc', power: 4.0 },
    hemi: { sky: '#f0e8d4', ground: '#6a5a44', power: 1.2 },
    fog: { color: '#e6dcc8', density: 0.0035 },
    exposure: 1.14,
    sat: 0.44,
    clouds: { color: '#ffffff', opacity: 0.35 },
    ink: '#20160e',
    paper: '#f2e4c6',
    vignette: 0.42,
  },
  night: {
    sky: ['#0c1220', '#18202e', '#26303e'],
    sun: { dir: [-0.4, 0.7, 0.5], color: '#8a9cc0', power: 0.5 },
    hemi: { sky: '#4a4a5a', ground: '#1a1612', power: 0.55 },
    fog: { color: '#1e2028', density: 0.006 },
    exposure: 1.3,
    sat: 0.4,
    stars: 0.5,
    lit: true,
    ink: '#120c08',
    paper: '#e8d4b0',
    vignette: 0.55,
  },
}

// ───────────── виды ─────────────

const DOORZ = (DOOR.z0 + DOOR.z1) / 2
const views: Record<string, View3D> = {
  wide: { at: [4.6, 9.2, -2.6], w: 25, h: 23, yaw: -36, pitch: 8 },
  lane: { at: [4.6, 2.4, 1.4], w: 15, h: 8.4, yaw: -8, pitch: 4 },
  // извозчик въезжает в кадр слева и встаёт у парадного (вид читается при переключении — кадр неподвижен)
  cab: { at: [0.6, 1.6, CAB_Z - 0.6], w: 14, h: 6.6, yaw: -8, pitch: 5 },
  cabstop: { at: [CAB_STOP - 0.4, 1.3, CAB_Z - 0.2], w: 6.4, h: 4.0, yaw: -12, pitch: 5 },
  porch: { at: [DOORX + 0.6, 1.5, 0.8], w: 4.8, h: 3.8, yaw: -10, pitch: 4 },
  plate: { at: [PLATE[0], PLATE[1], 0.4], w: 1.6, h: 1.1, yaw: -14, pitch: 2 },
  stairs: { at: [1.5, 9.8, -3.2], w: 9.0, h: 20.6, yaw: -90, pitch: 3 },
  run: { at: [1.5, 8.2, -3.2], w: 7.0, h: 9.6, yaw: -90, pitch: 5 },
  landing: { at: [1.7, L(NF) + 1.4, -4.4], w: 5.4, h: 3.8, yaw: -90, pitch: 4 },
  door: { at: [SX1 - 0.1, L(NF) + 1.2, DOORZ], w: 2.3, h: 2.6, yaw: -52, pitch: 3 },
  entry: { at: [1.5, 1.6, -2.6], w: 6.6, h: 4.2, yaw: -90, pitch: 6 },
  nook: { at: [0.7, 1.2, -2.6], w: 2.8, h: 2.2, yaw: -90, pitch: 6 },
  window: { at: [1.5, MID(NF - 1) + 1.9, -0.6], w: 3.2, h: 3.4, yaw: -140, pitch: 4 },
  mid: { at: [1.4, MID(NF - 1) + 1.3, -1.4], w: 4.4, h: 3.8, yaw: -112, pitch: 5 },
  down: { at: [1.5, 8.0, -3.0], w: 7, h: 16, yaw: -90, pitch: 38 },
  well: { at: [1.2, L(NF) - 1.0, -3.4], w: 4.4, h: 6.0, yaw: -76, pitch: 32 },
  // говорящие (пересчитываются по флагам)
  ostap: { at: [DOORX + 1.0, 1.2, 1.0], w: 3.0, h: 2.5, yaw: -6, pitch: 5 },
  besp: { at: [DOORX + 0.5, 1.0, 1.0], w: 3.0, h: 2.5, yaw: -6, pitch: 5 },
  ellochka: { at: [SX1 - 0.1, L(NF) + 1.25, DOORZ], w: 1.9, h: 2.5, yaw: -90, pitch: 2 },
}

export const varsonof3d: Scene3D = {
  id: 'varsonof',
  title: 'Варсонофьевский переулок',
  fov: 30,
  shadow: { center: [3.5, 8, -3], size: 16 },
  cast: [OSTAP_DANDY, BESPRIZORNY_V, ERNEST, DVORNIK_V, ELLOCHKA, ELLOCHKA_OUT, IZVOZCHIK, PROHOZHIY, PROHOZHAYA],
  beasts: [HORSE],
  defaultTime: 'day',
  times,
  build(k) {
    ensureDrawn(chintz())
    const Mt = mats(k)
    house(k, Mt)
    facadeWindows(k, Mt)
    const sw = stairWindows(k, Mt)
    porch(k, Mt)
    street(k, Mt)
    const S = stairs(k, Mt)
    const C = cab(k)
    C.group.visible = false
    const P = people(k, { views, S, C })

    // заливающий свет: перед срезом лестницы (во дворе) и на фасад
    const fill = (x: number, y: number, z: number, power: number, dist: number, color = '#fff1dc') => {
      const l = new THREE.PointLight(new THREE.Color(color), power, dist, 1.2)
      l.position.set(x, y, z)
      k.root.add(l)
      return l
    }
    const fills = [fill(-5, 4, -3, 40, 16), fill(-5, 13, -3, 40, 16), fill(-4, 18, -4.5, 22, 10)]
    let bulbsOn = false
    let lit = false
    const applyBulbs = () => {
      const on = lit || bulbsOn
      for (const b of S.bulbs) {
        ;(b.mesh.material as THREE.MeshBasicMaterial).color.set(on ? '#fff2c8' : '#c8c0b0')
        if (b.light) b.light.intensity = on ? 3.0 : 0
      }
    }
    k.timed.push((time, l) => {
      lit = l
      for (const f of fills) f.intensity = l ? 8 : 40
      fills[2].intensity = l ? 5 : 22
      for (const p of sw.patches) p.visible = time !== 'night'
      applyBulbs()
    })
    let kvKey = ''
    k.flagHooks.push((f: Flags) => {
      P.update(f)
      const open = f.door === 'open'
      S.door17.rotation.y = open ? 75 * D2R : 0
      S.hall.visible = open
      S.backDoor5.visible = f.doors !== '1'
      S.walled.visible = f.doors === '1'
      const kv = f.kv && /^\d{1,3}$/.test(f.kv) ? f.kv : '17'
      if (kv !== kvKey) {
        kvKey = kv
        redraw(S.numTex, numDraw(kv))
      }
      bulbsOn = f.lamps === '1'
      applyBulbs()
    })
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(varsonof3d.hotspots)) k.ball(0.05, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
  },
  views,
  hotspots: {
    plate: [PLATE[0], PLATE[1], 0.05],
    porch: [DOORX, 1.4, 0.05],
    door: [SX1 - 0.02, L(NF) + 1.5, DOORZ],
    window: [1.5, MID(NF - 1) + 2.6, -0.4],
    nook: [0.6, 0.9, -2.6],
  },
}
