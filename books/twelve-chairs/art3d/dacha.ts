// Дача инженера Брунса на Зеленом Мысу под Батумом — в объёме (глава XXXVII «Зеленый Мыс»).
// «Инженер Брунс сидел на каменной веранде дачи на Зеленом Мысу под большой пальмой, накрахмаленные листья которой
// бросали острые и узкие тени на бритый затылок инженера, на белую его рубашку и на гамбсовский стул из гарнитура
// генеральши Поповой»; «Он раздраженно смотрел на перламутровую бухту, на далекий мысик Батума».
//
// Зритель смотрит из +Z (со стороны моря) в −Z (в гору). Дача стоит на уступе склона; море — внизу, за изгородью
// и спуском (+Z); Батум — к югу (+X) за бухтой: «далекий мысик» с маяком и горы Аджарии.
//   Дом (x −2…11, z −10…−3): два этажа, штукатурка, зелёные ставни, жестяная вальмовая крыша. Внизу слева — комнаты
//     («закричал женский голос из комнаты»: двустворчатая дверь на веранду), справа — столовая: стол под скатертью,
//     стулья гарнитура, буфет, лампа; в задней стене — окно, в котором «появилось умоляющее лицо отца Федора».
//   Каменная веранда (x −8,6…11,2, z −3…3) тянется перед домом и дальше влево, под пальму: там сидит Брунс лицом
//     к бухте. Перед домом — пергола в розах; две лестницы в сад; парапет, «Розы, обвивающие веранду».
//   Левый угол веранды: сзади из колодца в плитах растёт араукария («биясь головой о ствол араукарии»), спереди —
//     драцена в каменной вазе, за ней снаружи — большая финиковая пальма; полукресло — в углу у стены дома.
//   Флора у Брунса: опунции («ежовые рукавицы»), драцены, банан, саговые пальмы в кадках.
//   Сад: гравий перед верандой; слева — «черно-зеленые бамбуковые заросли», за ними криптомерии и дорожка
//     «к Ботаническому саду»; справа — «мандариновая роща», ещё правее, на подпорной стене, — дача Думбасова;
//     за домом — «черный двор» с летней кухней, поленницей и бельём. Изгородь с воротами, за ней — проулок,
//     где ждёт фургон.
//
// Время: day (полдень, жара) · evening (к вечеру осады) · night («В наступившей тьме»; звёзды в заливе, светляки) ·
//   storm (через три дня: «Погода была сумрачная… Шторм доходил до семи баллов»).
// Флаги:
//   bruns  = sit | call | yell | turn | up | plead | lift | hold | stand | dodge | dictate | wave | bagration |
//            dine | sulk | shout | in | moan;  red = 1 | 2 — лысина краснеет («покраснел», «багровея»)
//   fyodor = bamboo | ask | kneel | knock | crawl | lifted | chair | try | chase | plead | arau | drac | offer |
//            flee | window | crypto | mandarin | yard | garden | tree | dumbasov | leave | gate | money | load | ride
//   musik  = in | out | talk | side | evening | parapet | money
//   goose  = dream | eat — гусь на столе (видение / за обедом);  room = dine — столовая в разрезе
//   van    = gate | go — фургон с возницей-аджарцем;  chairs = gate — стулья вынесены к воротам;
//   load   = go — «Двенадцать стульев один за другим были погружены в фургон»
// Виды: wide, nape, chair, dacha, flora, cactus, dracaena, banana, roses, bay, goose, room, bamboo, pair, gravel,
//   corner, jacket, trio, araucaria, vase, palm, dine, window, crypto, mandarins, yard, botsad, evening, sky,
//   dumbasov, shout, stars, fireflies, gate, van, load, rep, axe, money, depart; говорящие bruns, musik, fyodor —
//   за куклой (liveViews).
// (Разработка: ?hotdbg — красные бусины на местах меток.)

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, dollMaterial, type Arm, type Doll, type Pose } from '../../../src/stage3d/doll'
import { wall, windowUnit, type Flags, type Kit, type V3 } from '../../../src/stage3d/kit'
import { canvasTex, planks, plaster, prng, roofTin, signTex, softDisc, speckle, stains, wallpaper } from '../../../src/stage3d/textures'
import { ADZHAR, BRUNS, FYODOR_RAGGED, MUSIK } from './cast/ch37'
import { chairSet, chairShow, type ChairSpot } from './parts/cutaway'
import { rollVan, VAN, VAN_HORSES, van, vanSeat } from './parts/furgon'
import { gambsChair } from './parts/gambs'
import { popovaMats } from './parts/popova'
import { raggedFyodor } from './parts/ragged'
import { rod, soft, taper } from './parts/shapes'
import { bush, faceTo, gravelTex, grassTex, mountain, roundTree, slopeTex } from './parts/summer'
import { Cue, inHand } from './parts/town'
import { araucaria, bambooGrove, banana, cryptomeria, cycas, dracaena, farTree, Lumps, mandarin, opuntia, petals, phoenix, roses, sway, type Vine, type Wind } from './parts/tropics'

const D2R = Math.PI / 180
const INK = '#1c1915'

// ───────────── размеры ─────────────

/** Пол веранды и дома. */
const Y = 0.32
const TER = { x0: -8.6, x1: 11.2, z0: -3.0, z1: 3.0 }
/** Лестницы в сад: левая (к Брунсу) и правая (к столовой). */
const STEP_L = { x0: -4.7, x1: -3.1 }
const STEP_R = { x0: 6.8, x1: 8.4 }
const HOUSE = { x0: -2.0, x1: 11.2, z0: -10.2, z1: -3.0, h1: 3.7, h2: 3.2 }
const T = 0.3
/** Перегородка между комнатами и столовой. */
const XP = 4.6
const DOOR_L = { x: 0.7, w: 1.5, h: 2.7 }
const DOOR_D = { x: 7.6, w: 1.5, h: 2.7 }
const BACKWIN = { x: 7.9, y0: 1.0, w: 1.2, h: 1.5 }
const TABLE = { x: 7.5, z: -6.4, h: 0.76 }
/** Стул Брунса за столом — спиной к окну, чуть левее его. */
const DINE_SEAT = { x: 7.15, z: -7.5 }
/** Стул Брунса на веранде, полукресло в углу у стены дома. */
const BR_SEAT = { x: -6.3, z: 0.75, turn: 16 }
const CORNER = { x: -2.6, z: -2.45, turn: -45 }
/** Араукария — из колодца в плитах заднего левого угла; драцена в вазе — в переднем; пальма — снаружи. */
const ARAU = { x: -7.9, z: -2.35 }
const VASE = { x: -7.95, z: 2.35 }
const PALM = { x: -9.5, z: 4.3 }
/** Где отец Федор ночью обхватил ствол пальмы («откуда-то с неба»). */
const PALM_HUG = { x: -8.3, z: 3.93, y: 3.6 }
const FENCE_Z = 9.0
/** Уровень моря в бухте — дача высоко на склоне. */
const SEA_Y = -62
const GATE_X = 6.6
const LANE_Z = 11.0
const VAN_AT = { x: 9.7, z: LANE_Z }
const DUMB = { x: 36, z: -6, y: 1.6 }
const BOTSAD = { x: -25, z: -21 }
/** Столбы перголы перед домом (x) на линии z — камера «трое» обходит их. */
const PERGOLA = { xs: [-1.6, 2.2, 5.6, 9.4, 11.0], z: -0.55 }
/** Сколько стульев за столом (из двенадцати; два — на веранде, Брунсов и полукресло — отдельно). */
const DINE_N = 8

const STAND: Pose = { legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], sit: false, lean: 0, twist: 0, bow: 0, head: [0, 0, 0], armL: ARMS.down, armR: ARMS.down }
const SITP = (seat: number, more: Pose = {}): Pose => ({ ...STAND, sit: true, seat, armL: ARMS.lap, armR: ARMS.lap, ...more })
const HIP: Arm = [-15, 45, 100, -90]
const PLEAD: Arm = [52, 16, 30, 0]
const PRAY: Arm = [48, -26, 96, -60]
const LIFT: Arm = [74, -12, 36, -10]
const MOUTH: Arm = [118, -26, 140, -40]
const BROW: Arm = [128, -30, 140, -20]
const FINGER: Arm = [138, -8, 18, 0]
const KNEEL = 0.42

// ───────────── фактуры ─────────────

/** Каменные плиты веранды: тёсаный известняк вразбежку, тёмные швы. Повтор — 2 м. */
function flagTex(): THREE.CanvasTexture {
  return canvasTex('dacha-flags', 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#5a5246'
    ctx.fillRect(0, 0, w, h)
    const rows = 5
    for (let r = 0; r < rows; r++) {
      let x = -rnd() * 80
      const y = (r * h) / rows
      while (x < w) {
        const pw = 70 + rnd() * 90
        const v = 0.86 + rnd() * 0.2
        ctx.fillStyle = `rgb(${Math.round(196 * v)},${Math.round(184 * v)},${Math.round(160 * v)})`
        ctx.fillRect(x + 3, y + 3, pw - 6, h / rows - 6)
        x += pw
      }
    }
    stains(ctx, w, h, rnd, 16, 0.14, 0.45)
    speckle(ctx, w, h, rnd, 2600, 0.07)
  })
}

/** Бутовый камень подпорных стенок и парапета. */
function rubbleTex(): THREE.CanvasTexture {
  return canvasTex('dacha-rubble', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#8a8070'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 70; i++) {
      const x = rnd() * w
      const y = rnd() * h
      const rx = 14 + rnd() * 22
      const ry = 9 + rnd() * 12
      const v = 0.8 + rnd() * 0.35
      ctx.fillStyle = `rgb(${Math.round(176 * v)},${Math.round(166 * v)},${Math.round(146 * v)})`
      ctx.beginPath()
      ctx.ellipse(x, y, rx, ry, rnd() * 0.5, 0, Math.PI * 2)
      ctx.fill()
      ctx.strokeStyle = 'rgba(40,34,26,0.5)'
      ctx.lineWidth = 2
      ctx.stroke()
    }
    speckle(ctx, w, h, rnd, 900, 0.1)
  })
}

/** Море в бухте: перламутр днём, чернь с отсветами ночью, мутная зелень в шторм. */
function seaTex(kind: 'pearl' | 'night' | 'storm'): THREE.CanvasTexture {
  return canvasTex(`dacha-sea-${kind}`, 512, 512, (ctx, w, h, rnd) => {
    const base = kind === 'pearl' ? '#4a6470' : kind === 'night' ? '#0e161e' : '#3e4e44'
    ctx.fillStyle = base
    ctx.fillRect(0, 0, w, h)
    // перламутр — мягкие полосы сиреневого, голубого, сливочного
    const bands = kind === 'pearl' ? ['rgba(214,196,206,0.35)', 'rgba(170,196,210,0.35)', 'rgba(236,226,204,0.3)'] : kind === 'night' ? ['rgba(40,60,80,0.3)', 'rgba(10,14,20,0.4)'] : ['rgba(90,110,90,0.35)', 'rgba(40,52,44,0.35)']
    for (let i = 0; i < 40; i++) {
      ctx.fillStyle = bands[i % bands.length]
      const y = rnd() * h
      ctx.beginPath()
      ctx.ellipse(rnd() * w, y, 60 + rnd() * 200, 3 + rnd() * 9, 0, 0, Math.PI * 2)
      ctx.fill()
    }
    // рябь
    for (let i = 0; i < 2200; i++) {
      ctx.fillStyle = kind === 'storm' ? `rgba(230,236,226,${rnd() * 0.25})` : `rgba(255,255,255,${rnd() * 0.12})`
      ctx.fillRect(rnd() * w, rnd() * h, 3 + rnd() * 9, 1)
    }
    if (kind === 'storm')
      for (let i = 0; i < 160; i++) {
        // барашки
        ctx.fillStyle = `rgba(236,240,232,${0.35 + rnd() * 0.4})`
        ctx.beginPath()
        ctx.ellipse(rnd() * w, rnd() * h, 6 + rnd() * 16, 1.5 + rnd() * 2, 0, 0, Math.PI * 2)
        ctx.fill()
      }
  })
}

function clothTex(): THREE.CanvasTexture {
  return canvasTex('dacha-tablecloth', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#f2eee4'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = 'rgba(160,150,130,0.35)'
    ctx.lineWidth = 2
    for (let i = 0; i < 4; i++) ctx.strokeRect(10 + i * 6, 10 + i * 6, w - 20 - i * 12, h - 20 - i * 12)
    for (let x = 0; x < w; x += 3) {
      ctx.fillStyle = `rgba(0,0,0,${0.01 + rnd() * 0.02})`
      ctx.fillRect(x, 0, 1, h)
    }
  })
}

function shutterTex(): THREE.CanvasTexture {
  return canvasTex('dacha-shutter', 128, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#5c7258'
    ctx.fillRect(0, 0, w, h)
    for (let y = 8; y < h - 8; y += 9) {
      ctx.fillStyle = 'rgba(0,0,0,0.3)'
      ctx.fillRect(10, y + 5, w - 20, 3)
      ctx.fillStyle = 'rgba(255,255,255,0.12)'
      ctx.fillRect(10, y, w - 20, 2)
    }
    ctx.strokeStyle = 'rgba(30,40,28,0.7)'
    ctx.lineWidth = 6
    ctx.strokeRect(4, 4, w - 8, h - 8)
    stains(ctx, w, h, rnd, 8, 0.2, 0.5)
  })
}

// ───────────── дом ─────────────

interface House {
  /** Передняя стена столовой (её прячет «разрез» room=dine). */
  dineFront: THREE.Group
  lamps: { dine: THREE.PointLight; living: THREE.PointLight; door: THREE.PointLight }
  windows: THREE.Mesh[]
}

/** Вальмовая крыша: прямоугольник x0..x1 × z0..z1 на высоте y, конёк поднят на rise. */
function hipRoof(_k: Kit, x0: number, x1: number, z0: number, z1: number, y: number, rise: number, m: THREE.Material, parent: THREE.Object3D): THREE.Mesh {
  const hw = (z1 - z0) / 2
  const r0: V3 = [x0 + hw, y + rise, (z0 + z1) / 2]
  const r1: V3 = [x1 - hw, y + rise, (z0 + z1) / 2]
  const c = [
    [x0, y, z1],
    [x1, y, z1],
    [x1, y, z0],
    [x0, y, z0],
  ] as V3[]
  const pos: number[] = []
  const uv: number[] = []
  const tri = (a: V3, b: V3, d: V3) => {
    pos.push(...a, ...b, ...d)
    uv.push(a[0] / 2, a[2] / 2 + a[1], b[0] / 2, b[2] / 2 + b[1], d[0] / 2, d[2] / 2 + d[1])
  }
  // перёд, зад (трапеции), бока (треугольники)
  tri(c[0], c[1], r1)
  tri(c[0], r1, r0)
  tri(c[2], c[3], r0)
  tri(c[2], r0, r1)
  tri(c[1], c[2], r1)
  tri(c[3], c[0], r0)
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2))
  g.computeVertexNormals()
  const mesh = new THREE.Mesh(g, m)
  mesh.castShadow = true
  mesh.receiveShadow = true
  parent.add(mesh)
  return mesh
}

/** Двустворчатая застеклённая дверь, створки распахнуты на веранду (ось — в плоскости фасада z). */
function frenchDoor(k: Kit, x: number, z: number, w: number, h: number, frame: THREE.Material, glass: THREE.Material, parent: THREE.Object3D, open = 70): void {
  const leaf = w / 2
  for (const s of [-1, 1]) {
    const hinge = k.group(x + s * leaf, Y, z, { parent, ry: s * open })
    const lx = -s * leaf / 2
    k.box(0.06, h, 0.05, frame, lx - s * (leaf / 2 - 0.03), 0, 0, { parent: hinge })
    k.box(0.06, h, 0.05, frame, lx + s * (leaf / 2 - 0.03), 0, 0, { parent: hinge })
    for (const yy of [0, h * 0.34, h * 0.67, h - 0.06]) k.box(leaf, 0.06, 0.05, frame, lx, yy, 0, { parent: hinge })
    k.box(0.03, h, 0.03, frame, lx, 0, 0, { parent: hinge })
    k.plane(leaf - 0.08, h - 0.12, glass, lx, h / 2, 0.0, { parent: hinge })
  }
  // перемычка над дверью — чуть ниже верха проёма (без общей грани со стеной)
  k.box(w + 0.16, 0.14, 0.34, frame, x, Y + h - 0.03, z - 0.15, { parent })
}

function house(k: Kit): House {
  const g = k.group()
  const wallM = k.tex(plaster('#e8dcc2', { worn: 0.35, key: 'dacha-wall' }), [2.4, 2.4], { rough: 0.9 })
  const trim = k.mat('#f2ecde', { rough: 0.7 })
  const frame = k.mat('#ece4d2', { rough: 0.6 })
  const darkGlass = k.mat('#2c3436', { rough: 0.15, metal: 0.4, transparent: true, opacity: 0.85 })
  const clearGlass = k.mat('#c8d4d4', { rough: 0.08, metal: 0.2, transparent: true, opacity: 0.18 })
  const { x0, x1, z0, z1, h1, h2 } = HOUSE
  const H = h1 + h2
  const W = x1 - x0
  const win = (x: number) => x - 0.55 - x0
  // фасад низа: комнаты (слева) и столовая (справа, прячется)
  wall(k, XP - x0, h1, wallM, x0, Y, z1, [[DOOR_L.x - DOOR_L.w / 2 - x0, 0, DOOR_L.w, DOOR_L.h], [win(3.1), 1.0, 1.1, 1.8]], { thick: T, parent: g })
  const dineFront = k.group(0, 0, 0)
  wall(k, x1 - XP, h1, wallM, XP, Y, z1, [[DOOR_D.x - DOOR_D.w / 2 - XP, 0, DOOR_D.w, DOOR_D.h], [10.0 - 0.55 - XP, 1.0, 1.1, 1.8]], { thick: T, parent: dineFront })
  // верх фасада
  const upWins = [0.7, 3.1, 7.6, 10.0]
  wall(k, W, h2, wallM, x0, Y + h1, z1, upWins.map((x) => [x - 0.5 - x0, 0.85, 1.0, 1.6] as [number, number, number, number]), { thick: T, parent: g })
  // бока и зад
  // боковые стены — между передней и задней (углы не делят граней)
  const D = z1 - z0 - 2 * T
  wall(k, D, H, wallM, x0, Y, z0 + T, [[-5.55 - (z0 + T), 1.0, 1.1, 1.8], [-5.5 - (z0 + T), h1 + 0.85, 1.0, 1.6]], { thick: T, parent: g, ry: -90 })
  wall(k, D, H, wallM, x1, Y, z1 - T, [[2.3, 1.0, 1.1, 1.8], [2.3, h1 + 0.85, 1.0, 1.6]], { thick: T, parent: g, ry: 90 })
  wall(k, W, H, wallM, x1, Y, z0, [[x1 - BACKWIN.x - BACKWIN.w / 2, BACKWIN.y0, BACKWIN.w, BACKWIN.h], [x1 - 1.2 - 0.5, 0, 1.0, 2.3], [x1 - 7.6 - 0.5, h1 + 0.85, 1.0, 1.6], [x1 - 1.2 - 0.5, h1 + 0.85, 1.0, 1.6]], { thick: T, parent: g, ry: 180 })
  // перегородка, пол, потолок первого этажа
  k.box(0.14, h1, z1 - z0 - 2 * T, wallM, XP, Y, (z0 + z1) / 2, { parent: g })
  const floor = k.tex(planks('#8a6a48', { dir: 'h', n: 8, worn: 0.3, key: 'dacha-parquet' }), [2, 2], { rough: 0.6 })
  k.box(W - 2 * T, 0.04, z1 - z0 - 2 * T, floor, (x0 + x1) / 2, Y - 0.035, (z0 + z1) / 2, { parent: g })
  k.box(W - 2 * T - 0.02, 0.2, z1 - z0 - 2 * T - 0.02, trim, (x0 + x1) / 2, Y + h1 - 0.1, (z0 + z1) / 2, { parent: g })
  // цоколь под домом
  const sockle = k.tex(rubbleTex(), [1.6, 1.6], { rough: 0.95 })
  block(k, W + 0.08, Y - 0.002, z1 - z0 - 0.02, sockle, (x0 + x1) / 2, 0, (z0 + z1) / 2 - 0.02, { parent: g })
  // карнизы, цоколь, пояс между этажами
  k.box(W + 0.5, 0.24, z1 - z0 + 0.5, trim, (x0 + x1) / 2, Y + H, (z0 + z1) / 2, { parent: g })
  k.box(W + 0.12, 0.16, 0.14, trim, (x0 + x1) / 2, Y + h1 - 0.05, z1 + 0.06, { parent: g })
  // окна верха: рамы, стёкла, ставни распахнуты
  const shut = k.tex(shutterTex(), null, { rough: 0.8 })
  for (const x of upWins) {
    windowUnit(k, 1.0, 1.6, x - 0.5, Y + h1 + 0.85, z1 - 0.1, { parent: g, frame, glass: darkGlass, cols: 2, rows: 3, depth: 0.08 })
    for (const s of [-1, 1]) k.box(0.52, 1.66, 0.04, shut, x + s * 0.82, Y + h1 + 0.82, z1 + 0.04, { parent: g })
  }
  // окна низа (не двери)
  windowUnit(k, 1.1, 1.8, 3.1 - 0.55, Y + 1.0, z1 - 0.1, { parent: g, frame, glass: darkGlass, cols: 2, rows: 3, depth: 0.08 })
  windowUnit(k, 1.1, 1.8, 10.0 - 0.55, Y + 1.0, z1 - 0.1, { parent: dineFront, frame, glass: darkGlass, cols: 2, rows: 3, depth: 0.08 })
  for (const [x, p] of [[3.1, g], [10.0, dineFront]] as const) for (const s of [-1, 1]) k.box(0.58, 1.86, 0.04, shut, x + s * 0.86, Y + 0.97, z1 + 0.04, { parent: p })
  frenchDoor(k, DOOR_L.x, z1 + 0.02, DOOR_L.w, DOOR_L.h, frame, clearGlass, g, 78)
  frenchDoor(k, DOOR_D.x, z1 + 0.02, DOOR_D.w, DOOR_D.h, frame, clearGlass, dineFront, 74)
  // боковые и задние окна
  windowUnit(k, 1.1, 1.8, x0 + 0.08, Y + 1.0, -5.55, { parent: g, frame, glass: darkGlass, ry: -90, depth: 0.08 })
  windowUnit(k, 1.0, 1.6, x0 + 0.08, Y + h1 + 0.85, -5.5, { parent: g, frame, glass: darkGlass, ry: -90, depth: 0.08 })
  windowUnit(k, 1.1, 1.8, x1 - 0.08, Y + 1.0, z1 - T - 2.3, { parent: g, frame, glass: darkGlass, ry: 90, depth: 0.08 })
  windowUnit(k, 1.0, 1.6, x1 - 0.08, Y + h1 + 0.85, z1 - T - 2.3, { parent: g, frame, glass: darkGlass, ry: 90, depth: 0.08 })
  windowUnit(k, BACKWIN.w, BACKWIN.h, BACKWIN.x + BACKWIN.w / 2, Y + BACKWIN.y0, z0 + 0.12, { parent: g, frame, glass: clearGlass, ry: 180, cols: 2, rows: 2, depth: 0.08 })
  // балкон над дверью столовой
  k.box(2.4, 0.12, 1.0, trim, DOOR_D.x, Y + h1, z1 + 0.5, { parent: g })
  const iron = k.mat('#2a2826', { rough: 0.5, metal: 0.5 })
  k.box(2.4, 0.04, 0.04, iron, DOOR_D.x, Y + h1 + 0.95, z1 + 0.98, { parent: g })
  for (let x = DOOR_D.x - 1.15; x <= DOOR_D.x + 1.16; x += 0.12) k.box(0.018, 0.84, 0.018, iron, x, Y + h1 + 0.12, z1 + 0.98, { parent: g, cast: false })
  // крыша и трубы
  const roofM = k.tex(roofTin('#66766c'), [1.2, 1.2], { rough: 0.55, metal: 0.25 })
  hipRoof(k, x0 - 0.6, x1 + 0.6, z0 - 0.6, z1 + 0.6, Y + H + 0.2, 2.6, roofM, g)
  for (const [cx, cz] of [[1.4, -6.4], [8.6, -7.6]]) {
    k.box(0.6, 3.6, 0.6, wallM, cx, Y + H, cz, { parent: g })
    k.box(0.74, 0.14, 0.74, trim, cx, Y + H + 3.6, cz, { parent: g })
  }
  // табличка на столбе у двери — «Дача инж. А. М. Брунса» — мелочь: эмалевый номер
  const plate = signTex('dacha-plate', 0.5, 0.3, [{ text: '№ 7', size: 0.14, color: '#efe6d0', serif: true }], { bg: '#24325a', border: '#efe6d0', worn: 0.2, pad: 0.1 })
  k.plane(0.3, 0.18, k.mat('#ffffff', { map: plate, rough: 0.4 }), DOOR_L.x + 1.05, Y + 2.0, z1 + 0.006, { parent: g })
  k.bake(g)
  k.root.add(dineFront)
  k.bake(dineFront)
  // свет: столовая, комнаты, полоса света из двери ночью
  const dine = new THREE.PointLight(new THREE.Color('#ffe2b8'), 0, 9, 1.4)
  dine.position.set(TABLE.x, Y + 2.4, TABLE.z + 0.6)
  const living = new THREE.PointLight(new THREE.Color('#ffd49a'), 0, 8, 1.4)
  living.position.set(DOOR_L.x, Y + 2.2, z1 - 1.8)
  const door = new THREE.PointLight(new THREE.Color('#ffd49a'), 0, 9, 1.6)
  door.position.set(DOOR_L.x, Y + 1.9, z1 + 0.6)
  k.root.add(dine, living, door)
  // окна светятся ночью
  const windows: THREE.Mesh[] = []
  const glowM = k.glow('#f2c261')
  for (const x of upWins.slice(1)) {
    const m = k.plane(0.9, 1.5, glowM, x, Y + h1 + 0.85 + 0.8, z1 - 0.115)
    windows.push(m)
  }
  windows.push(k.plane(1.0, 1.7, glowM, 3.1, Y + 1.9, z1 - 0.115))
  return { dineFront, lamps: { dine, living, door }, windows }
}

/** Обстановка комнат: столовая (стол, буфет, лампа, обои) и гостиная (диван, зеркало). */
interface Interior {
  goose: THREE.Group
  gooseLeg: THREE.Mesh
  steam: THREE.Sprite[]
  halo: THREE.Sprite
}

function interior(k: Kit): Interior {
  const g = k.group()
  const { z0, z1, x1 } = HOUSE
  const zi0 = z0 + T
  const zi1 = z1 - T
  const paper = k.tex(wallpaper('#d8cdb2', '#c6b896', '#9a7a5a'), [0.8, 0.8], { rough: 0.9 })
  const paperL = k.tex(wallpaper('#c8d0c0', '#b4bea8', '#6a7a5a'), [0.8, 0.8], { rough: 0.9 })
  // обои: задняя стена столовой (с проёмом окна), боковая, перегородка; гостиная — задняя стена
  wall(k, x1 - T - (XP + 0.07), HOUSE.h1 - 0.2, paper, XP + 0.07, Y, zi0 + 0.004, [[BACKWIN.x - BACKWIN.w / 2 - (XP + 0.07), BACKWIN.y0, BACKWIN.w, BACKWIN.h]], { thick: 0.01, parent: g })
  k.box(0.01, HOUSE.h1 - 0.2, zi1 - zi0, paper, XP + 0.076, Y, (zi0 + zi1) / 2, { parent: g, cast: false })
  k.box(XP - 0.07 - (HOUSE.x0 + T), HOUSE.h1 - 0.2, 0.01, paperL, (XP - 0.07 + HOUSE.x0 + T) / 2, Y, zi0 + 0.006, { parent: g, cast: false })
  // стол под скатертью
  const cloth = k.tex(clothTex(), null, { rough: 0.85 })
  const wood = k.mat('#5a3a22', { rough: 0.5 })
  const top = k.cyl(0.95, 0.95, 0.04, cloth, TABLE.x, Y + TABLE.h - 0.04, TABLE.z, { parent: g, seg: 28 })
  top.scale.set(1.25, 1, 0.68)
  const skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.96, 1.0, 0.26, 28, 1, true), cloth)
  skirt.position.set(TABLE.x, Y + TABLE.h - 0.17, TABLE.z)
  skirt.scale.set(1.25, 1, 0.68)
  skirt.castShadow = true
  g.add(skirt)
  for (const [dx, dz] of [[-0.8, -0.3], [0.8, -0.3], [-0.8, 0.3], [0.8, 0.3]]) k.cyl(0.035, 0.045, TABLE.h - 0.3, wood, TABLE.x + dx, Y, TABLE.z + dz, { parent: g, seg: 8 })
  // приборы, графин, хлеб
  const china = k.mat('#f4f0e6', { rough: 0.3 })
  const silver = k.mat('#c8c8c2', { rough: 0.25, metal: 0.85 })
  for (const [px, pz] of [[DINE_SEAT.x, TABLE.z - 0.42], [TABLE.x + 0.5, TABLE.z + 0.42], [TABLE.x + 1.15, TABLE.z - 0.05]]) k.cyl(0.12, 0.1, 0.015, china, px, Y + TABLE.h + 0.002, pz, { parent: g, seg: 16, cast: false })
  k.box(0.01, 0.005, 0.18, silver, DINE_SEAT.x - 0.18, Y + TABLE.h + 0.004, TABLE.z - 0.42, { parent: g, cast: false })
  k.box(0.01, 0.005, 0.18, silver, DINE_SEAT.x + 0.18, Y + TABLE.h + 0.004, TABLE.z - 0.42, { parent: g, cast: false })
  const carafe = k.lathe([[0, 0], [0.06, 0], [0.07, 0.08], [0.035, 0.2], [0.02, 0.28], [0.025, 0.3]], k.mat('#d0dcd8', { rough: 0.08, metal: 0.2, transparent: true, opacity: 0.5 }), TABLE.x + 0.55, Y + TABLE.h, TABLE.z + 0.05, { parent: g })
  carafe.castShadow = false
  k.ball(0.09, k.mat('#c8a06a', { rough: 0.9 }), TABLE.x - 0.6, Y + TABLE.h + 0.04, TABLE.z + 0.1, { parent: g, scale: [1.4, 0.6, 0.8], seg: 10 })
  // буфет у перегородки
  const buf = k.group(XP + 0.36, Y, -5.4, { parent: g, ry: 90 })
  const bufM = k.mat('#4a2e1a', { rough: 0.5 })
  k.box(1.6, 0.9, 0.55, bufM, 0, 0, 0, { parent: buf })
  k.box(1.7, 0.05, 0.62, bufM, 0, 0.9, 0.02, { parent: buf })
  k.box(1.5, 1.0, 0.32, bufM, 0, 0.95, -0.1, { parent: buf })
  k.box(1.6, 0.08, 0.4, bufM, 0, 1.95, -0.1, { parent: buf })
  for (const s of [-1, 1]) k.plane(0.6, 0.8, k.mat('#2a3436', { rough: 0.1, metal: 0.4, transparent: true, opacity: 0.6 }), s * 0.36, 1.45, 0.065, { parent: buf })
  for (let i = 0; i < 5; i++) k.cyl(0.09, 0.07, 0.02, china, -0.5 + i * 0.25, 1.06, 0.0, { parent: buf, seg: 12, rx: 75 })
  // висячая лампа с абажуром над столом
  rod(k, [TABLE.x, Y + HOUSE.h1 - 0.2, TABLE.z], [TABLE.x, Y + 2.5, TABLE.z], 0.006, k.mat('#1c1a18', { rough: 0.6 }), g, 4)
  const shade = k.lathe([[0.05, 0.2], [0.12, 0.17], [0.34, 0.0], [0.33, -0.03]], k.mat('#e8d0a0', { rough: 0.8, side: THREE.DoubleSide }), TABLE.x, Y + 2.33, TABLE.z, { parent: g })
  shade.castShadow = false
  // картина над буфетом — морской вид
  const pic = canvasTex('dacha-picture', 128, 96, (ctx, w, h, rnd) => {
    const gr = ctx.createLinearGradient(0, 0, 0, h)
    gr.addColorStop(0, '#c8c0a8')
    gr.addColorStop(0.55, '#a8b0a8')
    gr.addColorStop(0.56, '#5a6a6a')
    gr.addColorStop(1, '#3a4a4a')
    ctx.fillStyle = gr
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#efe6d0'
    ctx.beginPath()
    ctx.moveTo(60, 50)
    ctx.lineTo(70, 20)
    ctx.lineTo(80, 50)
    ctx.fill()
    speckle(ctx, w, h, rnd, 200, 0.1)
  })
  k.plane(0.7, 0.5, k.mat('#ffffff', { map: pic, rough: 0.8 }), XP + 0.097, Y + 2.35, -5.4, { parent: g, ry: 90 })
  k.box(0.03, 0.58, 0.78, k.mat('#8a6a2a', { rough: 0.4, metal: 0.5 }), XP + 0.077, Y + 2.06, -5.4, { parent: g })
  // занавеска тюля у заднего окна
  const tulle = k.mat('#f2eee4', { rough: 0.9, transparent: true, opacity: 0.55, side: THREE.DoubleSide })
  for (const s of [-1, 1]) {
    const c = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 1.9, 6, 1), tulle)
    const p = c.geometry.attributes.position as THREE.BufferAttribute
    for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 40) * 0.03)
    c.position.set(BACKWIN.x + s * (BACKWIN.w / 2 + 0.1), Y + BACKWIN.y0 + 0.75, zi0 + 0.05)
    g.add(c)
  }
  // гостиная: диван, зеркало, кадка с фикусом
  const sofa = k.group(1.6, Y, zi0 + 0.5, { parent: g })
  const plush = k.mat('#6a5a4a', { rough: 0.9 })
  soft(k, 1.9, 0.42, 0.7, 0.06, plush, 0, 0, 0, sofa)
  soft(k, 1.9, 0.5, 0.18, 0.06, plush, 0, 0.4, -0.28, sofa)
  for (const s of [-1, 1]) soft(k, 0.16, 0.3, 0.7, 0.05, plush, s * 0.95, 0.38, 0, sofa)
  k.box(0.9, 1.3, 0.04, k.mat('#8a6a2a', { rough: 0.4, metal: 0.5 }), -0.6, Y + 1.0, zi0 + 0.03, { parent: g })
  k.plane(0.8, 1.2, k.mat('#5a6466', { rough: 0.05, metal: 0.8 }), -0.6, Y + 1.65, zi0 + 0.06, { parent: g })
  k.bake(g)
  // гусь — «большого коричневого гуся с шипящей жирной кожей»
  const goose = k.group(TABLE.x + 0.05, Y + TABLE.h, TABLE.z + 0.02)
  const skin = k.mat('#7e5228', { rough: 0.2, metal: 0.14 })
  const plate = k.mat('#f2eee4', { rough: 0.3 })
  const dish = k.cyl(0.32, 0.26, 0.03, plate, 0, 0, 0, { parent: goose, seg: 24 })
  dish.scale.set(1.3, 1, 0.85)
  k.ball(0.2, skin, 0, 0.13, 0, { parent: goose, scale: [1.3, 0.7, 0.9], seg: 16 })
  k.ball(0.08, skin, 0.24, 0.12, 0, { parent: goose, scale: [0.9, 0.6, 0.8], seg: 10 })
  for (const s of [-1, 1]) k.ball(0.09, skin, -0.02, 0.17, s * 0.15, { parent: goose, scale: [1.5, 0.45, 0.7], seg: 10 })
  // ножки (одной не будет за обедом)
  const legM = k.mat('#74482a', { rough: 0.22, metal: 0.12 })
  const legs: THREE.Mesh[] = []
  for (const s of [-1, 1]) {
    const l = k.ball(0.06, legM, -0.17, 0.1, s * 0.12, { parent: goose, scale: [1.6, 0.8, 0.8], seg: 10 })
    l.rotation.y = s * 0.3
    legs.push(l)
    k.cyl(0.012, 0.012, 0.07, k.mat('#efe8d8', { rough: 0.6 }), -0.27, 0.1, s * 0.15, { parent: goose, rz: 80, seg: 6, cast: false })
  }
  // яблоки и зелень вокруг
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2
    k.ball(0.04, k.mat(i % 2 ? '#a8b45a' : '#c8501f', { rough: 0.5 }), Math.cos(a) * 0.33, 0.06, Math.sin(a) * 0.22, { parent: goose, seg: 8 })
  }
  // пар и сияние «видения»
  const steam: THREE.Sprite[] = []
  for (let i = 0; i < 6; i++) {
    const s = k.puff('#ffffff', 0.25, 0, 0.3, 0, 0.0, goose)
    s.material.depthWrite = false
    steam.push(s)
  }
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDisc('#fff2d0'), transparent: true, opacity: 0.0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }))
  halo.scale.set(1.6, 1.1, 1)
  halo.position.set(0, 0.18, 0)
  goose.add(halo)
  return { goose, gooseLeg: legs[0], steam, halo }
}

// ───────────── веранда ─────────────

function terrace(k: Kit): void {
  const g = k.group()
  const flags = k.tex(flagTex(), [2, 2], { rough: 0.85 })
  const rubble = k.tex(rubbleTex(), [1.0, 1.0], { rough: 0.95 })
  const cap = k.mat('#cfc6b2', { rough: 0.8 })
  const { x0, x1, z0, z1 } = TER
  // подиум: облицовка бутом, плиты сверху
  block(k, x1 - x0, Y - 0.02, z1 - z0, rubble, (x0 + x1) / 2, 0, (z0 + z1) / 2, { parent: g })
  k.extrude(
    [
      [x0, -z1],
      [x1, -z1],
      [x1, -z0],
      [x0, -z0],
    ],
    0.02,
    flags,
    0,
    Y,
    0,
    { parent: g, rx: -90, holes: [circlePts(ARAU.x, -ARAU.z, 0.55)] },
  )
  // колодец араукарии
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.58, 0.07, 6, 24), cap)
  ring.rotation.x = Math.PI / 2
  ring.position.set(ARAU.x, Y + 0.04, ARAU.z)
  ring.castShadow = true
  g.add(ring)
  k.cyl(0.55, 0.55, Y - 0.06, k.mat('#3a2e22', { rough: 1 }), ARAU.x, 0, ARAU.z, { parent: g, seg: 20 })
  // ступени
  for (const st of [STEP_L, STEP_R]) {
    const w = st.x1 - st.x0
    const mx = (st.x0 + st.x1) / 2
    k.box(w, Y * 0.5, 0.36, cap, mx, 0, z1 + 0.54, { parent: g })
    k.box(w, Y - 0.01, 0.36, cap, mx, 0, z1 + 0.18, { parent: g })
  }
  // парапет: спереди (кроме лестниц), слева, сзади слева (до дома)
  const PH = 0.52
  const seg = (ax: number, az: number, bx: number, bz: number) => {
    const len = Math.hypot(bx - ax, bz - az)
    const ry = Math.atan2(-(bz - az), bx - ax) / D2R
    const mx = (ax + bx) / 2
    const mz = (az + bz) / 2
    block(k, len, PH, 0.3, rubble, mx, Y, mz, { parent: g, ry })
    k.box(len + 0.06, 0.07, 0.38, cap, mx, Y + PH, mz, { parent: g, ry })
  }
  const zf = z1 - 0.15
  seg(x0 + 0.15, zf, STEP_L.x0, zf)
  seg(STEP_L.x1, zf, STEP_R.x0, zf)
  seg(STEP_R.x1, zf, x1 - 0.15, zf)
  seg(x0 + 0.15, z0 + 0.15, x0 + 0.15, zf)
  seg(x0 + 0.15, z0 + 0.15, HOUSE.x0 - 0.02, z0 + 0.15)
  seg(x1 - 0.15, z0 + 0.15, x1 - 0.15, zf)
  // столбики-тумбы с вазонами у лестниц
  for (const x of [STEP_L.x0, STEP_L.x1, STEP_R.x0, STEP_R.x1]) {
    block(k, 0.42, PH + 0.18, 0.42, rubble, x + (x === STEP_L.x0 || x === STEP_R.x0 ? -0.06 : 0.06), Y, zf, { parent: g })
    k.box(0.5, 0.07, 0.5, cap, x + (x === STEP_L.x0 || x === STEP_R.x0 ? -0.06 : 0.06), Y + PH + 0.18, zf, { parent: g })
  }
  // пергола перед домом: каменные столбы, деревянные балки
  const post = k.tex(plaster('#e4dac4', { worn: 0.4, key: 'dacha-post' }), [1.5, 1.5], { rough: 0.9 })
  const beam = k.mat('#6a5038', { rough: 0.8 })
  const PX = PERGOLA.xs
  const PZ = PERGOLA.z
  for (const x of PX) k.box(0.32, 2.95, 0.32, post, x, Y, PZ, { parent: g })
  k.box(PX[PX.length - 1] - PX[0] + 0.5, 0.18, 0.14, beam, (PX[0] + PX[PX.length - 1]) / 2, Y + 2.95, PZ, { parent: g })
  for (let x = PX[0]; x <= PX[PX.length - 1] + 0.01; x += 0.9) k.box(0.1, 0.14, 2.9, beam, x, Y + 3.05, -1.6, { parent: g })
  // кадки и вазы
  const tub = k.mat('#8a5a3a', { rough: 0.8 })
  const vase = k.lathe([[0, 0], [0.32, 0], [0.26, 0.12], [0.2, 0.2], [0.34, 0.5], [0.42, 0.72], [0.38, 0.78]], cap, VASE.x, Y, VASE.z, { parent: g })
  vase.castShadow = true
  for (const [x, z] of [[-7.55, -0.45], [-5.0, 1.95], [1.6, 2.35], [5.2, 2.35]]) {
    k.cyl(0.3, 0.24, 0.46, tub, x, Y, z, { parent: g, seg: 12 })
    k.cyl(0.32, 0.32, 0.04, k.mat('#5a3a22', { rough: 0.8 }), x, Y + 0.44, z, { parent: g, seg: 12 })
  }
  k.bake(g)
  // розы: по парапету и вверх по столбам перголы
  const vines: Vine[] = []
  const vine = (pts: V3[], seed: number, density = 4) => vines.push({ pts, seed, density })
  vine([[x0 + 0.2, Y + PH + 0.12, zf], [-6.6, Y + PH + 0.2, zf + 0.05], [STEP_L.x0 - 0.3, Y + PH + 0.1, zf]], 1)
  vine([[x0 + 0.15, Y + PH + 0.12, z0 + 0.3], [x0 + 0.1, Y + PH + 0.2, 0.0], [x0 + 0.15, Y + PH + 0.1, zf - 0.3]], 2, 3)
  vine([[STEP_L.x1 + 0.3, Y + PH + 0.12, zf], [1.0, Y + PH + 0.18, zf], [STEP_R.x0 - 0.3, Y + PH + 0.1, zf]], 3, 3)
  vine([[STEP_R.x1 + 0.3, Y + PH + 0.12, zf], [x1 - 0.3, Y + PH + 0.12, zf]], 4, 3)
  for (const [i, x] of PX.entries()) vine([[x + 0.2, Y + 0.2, PZ + 0.2], [x - 0.1, Y + 1.4, PZ + 0.22], [x + 0.18, Y + 2.6, PZ + 0.2], [x, Y + 3.2, PZ - 0.4]], 10 + i, 5)
  vine([[PX[0], Y + 3.25, PZ - 0.2], [3.8, Y + 3.3, PZ - 0.3], [7.6, Y + 3.25, PZ - 0.1], [PX[4], Y + 3.25, PZ - 0.2]], 20, 3)
  roses(k, vines)
  // «Розы… падали к его сандалиям»
  petals(k, BR_SEAT.x + 0.15, Y, BR_SEAT.z + 0.45, 14, 0.22)
}

/**
 * Брус с развёрткой в метрах (камень и штукатурка не растягиваются по длинным граням): длина len вдоль X,
 * высота h (низ — y), толщина d; середина — (x, z), поворот ry.
 */
function block(k: Kit, len: number, h: number, d: number, m: THREE.Material, x: number, y: number, z: number, o: { ry?: number; parent?: THREE.Object3D } = {}): THREE.Mesh {
  const mesh = k.extrude(
    [
      [-len / 2, 0],
      [len / 2, 0],
      [len / 2, h],
      [-len / 2, h],
    ],
    d,
    m,
    x,
    y,
    z,
    { ry: o.ry, parent: o.parent },
  )
  mesh.geometry.translate(0, 0, d / 2)
  return mesh
}

function circlePts(cx: number, cy: number, r: number, n = 20): [number, number][] {
  const out: [number, number][] = []
  for (let i = 0; i < n; i++) {
    const a = (-i / n) * Math.PI * 2
    out.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r])
  }
  return out
}

// ───────────── сад, двор, соседи, бухта ─────────────

interface Garden {
  wind: Wind
  sea: THREE.Mesh
  seaMats: Record<'pearl' | 'night' | 'storm', THREE.Material>
  stars: THREE.Sprite[]
  dumbLight: THREE.PointLight
  dumbWins: THREE.Mesh[]
  lighthouse: THREE.Mesh
  clouds: THREE.Sprite[]
  smoke: THREE.Sprite[]
}

function garden(k: Kit): Garden {
  const wind: Wind = { amp: 1 }
  // земля уступа, гравий, дорожки, газоны
  const lawn = k.texN(grassTex('dacha', '#6c7e42'), 160 / 4, 120 / 4, { rough: 1 })
  k.plane(160, 120, lawn, 10, 0, -50, { rx: -90, receive: true })
  const grav = (x0: number, x1: number, z0: number, z1: number, i: number) => k.plane(x1 - x0, z1 - z0, k.texN(gravelTex('dacha', '#c4b8a0'), (x1 - x0) / 2.4, (z1 - z0) / 2.4, { rough: 1 }), (x0 + x1) / 2, 0.006 + i * 0.002, (z0 + z1) / 2, { rx: -90, receive: true })
  grav(-11, 14, TER.z1, FENCE_Z, 0)
  grav(TER.x1, 14, -16, TER.z1, 1)
  grav(-11, -8.6, -6, TER.z1, 2)
  // проулок за изгородью — грунтовая дорога
  const lane = canvasTex('dacha-lane', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#9a8a6e'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 1600; i++) {
      ctx.fillStyle = `rgba(${rnd() < 0.5 ? '60,50,36' : '190,176,150'},${rnd() * 0.25})`
      ctx.fillRect(rnd() * w, rnd() * h, 2 + rnd() * 3, 2)
    }
    for (const y of [70, 180]) {
      ctx.fillStyle = 'rgba(70,58,40,0.25)'
      ctx.fillRect(0, y, w, 16)
    }
  })
  k.plane(140, 3.0, k.texN(lane, 140 / 4, 1, { rough: 1 }), 10, 0.01, LANE_Z, { rx: -90, receive: true })
  // спуск к морю за проулком
  // склон 38° от проулка до моря: 100 м по скату
  const SL = 104
  const sl = k.plane(220, SL, k.texN(slopeTex('dacha', '#5e6a3c'), 14, 6, { rough: 1 }), 30, -Math.sin(38 * D2R) * SL / 2, LANE_Z + 1.5 + (Math.cos(38 * D2R) * SL) / 2, { receive: true })
  sl.rotation.x = -(90 - 38) * D2R
  // изгородь: низкая каменная стенка с решёткой, ворота
  const fg = k.group()
  const stone = k.tex(rubbleTex(), [1.6, 1.6], { rough: 0.95 })
  const cap = k.mat('#cfc6b2', { rough: 0.8 })
  const iron = k.mat('#24211e', { rough: 0.55, metal: 0.45 })
  for (const [a, b] of [[-22, GATE_X - 1.1], [GATE_X + 1.1, 28]] as const) {
    block(k, b - a, 0.62, 0.36, stone, (a + b) / 2, 0, FENCE_Z, { parent: fg })
    k.box(b - a, 0.06, 0.42, cap, (a + b) / 2, 0.62, FENCE_Z, { parent: fg })
    // столбики через шесть метров
    for (let x = a + 0.3; x < b - 0.2; x += 6) block(k, 0.4, 1.0, 0.44, stone, x, 0, FENCE_Z, { parent: fg })
  }
  for (const s of [-1, 1]) {
    block(k, 0.5, 1.9, 0.5, stone, GATE_X + s * 1.35, 0, FENCE_Z, { parent: fg })
    k.box(0.6, 0.08, 0.6, cap, GATE_X + s * 1.35, 1.9, FENCE_Z, { parent: fg })
    k.ball(0.16, cap, GATE_X + s * 1.35, 2.1, FENCE_Z, { parent: fg, seg: 10 })
    // створки ворот распахнуты внутрь
    const leaf = k.group(GATE_X + s * 1.08, 0, FENCE_Z, { parent: fg, ry: s * -72 })
    for (let x = 0.06; x < 1.04; x += 0.12) k.box(0.02, 1.4, 0.02, iron, -s * x, 0.12, 0, { parent: leaf, cast: false })
    for (const y of [0.18, 0.8, 1.5]) k.box(1.06, 0.04, 0.03, iron, -s * 0.53, y, 0, { parent: leaf })
  }
  k.bake(fg)
  // растения у веранды
  const palm = phoenix(k, PALM.x, PALM.z, 7.2, { lean: 20, dir: 38, seed: 3 })
  const dra: THREE.Group[] = []
  dra.push(...dracaena(k, VASE.x, VASE.z, 1.25, { y: Y + 0.74, seed: 1 }).tufts)
  dra.push(...dracaena(k, -2.0, 5.3, 3.2, { stems: 2, seed: 2 }).tufts)
  dra.push(...dracaena(k, 4.8, 5.6, 2.8, { stems: 3, seed: 3 }).tufts)
  dra.push(...dracaena(k, -10.6, -1.8, 3.6, { stems: 2, seed: 4 }).tufts)
  const ban = banana(k, -9.5, 0.1, 3.2, { seed: 2 })
  ban.g.rotation.y = -0.4
  opuntia(k, -6.9, 0, 3.95, 1.25, { seed: 3, reach: [0.4, 0.4, -1.3] })
  opuntia(k, -10.1, 0, 3.2, 1.0, { seed: 5 })
  cycas(k, -7.55, Y + 0.46, -0.45, 1.0, { seed: 4 })
  cycas(k, -5.0, Y + 0.46, 1.95, 0.9, { seed: 6 })
  cycas(k, 1.6, Y + 0.46, 2.35, 0.85, { seed: 7 })
  cycas(k, 5.2, Y + 0.46, 2.35, 0.85, { seed: 8 })
  araucaria(k, ARAU.x, ARAU.z, 15, { seed: 3 })
  const bam = bambooGrove(k, -18.5, -11.2, 1.2, 8.6, 110, 8.5, { seed: 2 })
  // криптомерии у бамбука и мандариновая роща рядами: стволы — одной сеткой, кроны — копиями комьев
  const woods = k.group()
  const crowns = new Lumps()
  for (const [x, z, h, s] of [[-14.5, -9, 13, 1], [-17.6, -5.6, 11, 2], [-11.8, -13.4, 14, 3], [-18.4, -13, 12, 4], [-21, -9, 13, 5]] as const) cryptomeria(k, x, z, h, { parent: woods, seed: s, lumps: crowns, noBake: true })
  for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) mandarin(k, 14.6 + r * 2.8 + (c % 2) * 0.6, -10 + c * 2.9, 2.6 + ((r * 7 + c * 3) % 5) * 0.12, { parent: woods, seed: r * 6 + c, noBake: true, lumps: crowns })
  for (const [x, z, r, s] of [[-12.5, 0.6, 1.1, 1], [12.6, 2.6, 1.0, 2], [13, -12, 1.2, 3], [-6, -8, 1.3, 4], [-3.6, -13, 1.2, 5]] as const) bush(k, x, z, r, { seed: s, leaf: '#5e7e44' })
  for (const [x, z, h, s] of [[-26, -4, 11, 1], [26, -18, 12, 2], [-30, -16, 13, 3], [22, -30, 12, 4], [-12, -30, 13, 5], [-2, -34, 15, 6], [14, -40, 14, 7]] as const) roundTree(k, x, z, h, { seed: s, leaf: '#5a7440' })
  // чёрный двор: летняя кухня с трубой, поленница, бельё, бочка
  const yard = k.group()
  const yardWall = k.tex(plaster('#ddd2bc', { worn: 0.6, key: 'dacha-kitchen' }), [2, 2], { rough: 0.95 })
  k.box(4.2, 2.6, 3.2, yardWall, 1.6, 0, -15.2, { parent: yard })
  k.box(4.8, 0.12, 3.8, k.tex(roofTin('#6e6a5e'), [1, 1], { rough: 0.6, metal: 0.2 }), 1.6, 2.6, -15.2, { parent: yard, rx: 6 })
  k.box(0.9, 1.9, 0.06, k.mat('#5a4430', { rough: 0.8 }), 1.6, 0, -13.58, { parent: yard })
  k.box(0.5, 1.4, 0.5, yardWall, 0.4, 2.6, -15.6, { parent: yard })
  const logs = k.mat('#7a5a3a', { rough: 1 })
  for (let i = 0; i < 18; i++) k.cyl(0.09, 0.09, 1.1, logs, 7.2 + (i % 6) * 0.19, 0.09 + Math.floor(i / 6) * 0.17, -15.6, { parent: yard, rx: 90, seg: 7 })
  k.box(1.4, 0.06, 1.3, k.mat('#5a4a36', { rough: 0.9 }), 7.7, 0.62, -15.6, { parent: yard, rx: 8 })
  for (const x of [4.6, 11.2]) k.box(0.08, 2.0, 0.08, k.mat('#5a4a36', { rough: 0.9 }), x, 0, -12.6, { parent: yard })
  k.cyl(0.36, 0.32, 0.9, k.mat('#5a4a36', { rough: 0.8 }), 10.4, 0, -11.2, { parent: yard, seg: 14 })
  const yardGround = canvasTex('dacha-yard', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#7e6e56'
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 18, 0.25, 0.3)
    speckle(ctx, w, h, rnd, 2000, 0.1)
  })
  k.plane(15, 7, k.texN(yardGround, 4, 2, { rough: 1 }), 4.6, 0.008, -13.8, { rx: -90, receive: true, parent: yard })
  k.bake(yard)
  // бельё на верёвке — оно полощется
  const line = k.group(0, 0, -12.6)
  const sheet = k.mat('#f2eee4', { rough: 0.9, side: THREE.DoubleSide })
  const sheets: THREE.Mesh[] = []
  for (let i = 0; i < 4; i++) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.9, 6, 3), sheet)
    m.geometry.translate(0, -0.45, 0)
    m.position.set(5.6 + i * 1.4, 1.98, 0)
    m.castShadow = true
    line.add(m)
    sheets.push(m)
  }
  k.root.add(line)
  k.anim((t) => {
    const a = wind.amp
    sheets.forEach((m, i) => {
      m.rotation.x = -(0.15 + Math.max(0, Math.sin(t * (1.6 + a * 0.4) + i)) * 0.12 * a)
      m.rotation.y = Math.sin(t * 1.3 + i * 2) * 0.05 * a
    })
  })
  // дым из трубы летней кухни (гусь жарится)
  const smoke: THREE.Sprite[] = []
  for (let i = 0; i < 6; i++) {
    const s = k.puff('#d8d4cc', 0.8, 0.4, 4.2, -15.6, 0.0)
    s.material.depthWrite = false
    smoke.push(s)
  }
  k.anim((t) => {
    smoke.forEach((s, i) => {
      const p = (t * 0.25 + i / smoke.length) % 1
      s.position.set(0.4 + p * (1.2 + wind.amp * 1.4), 4.1 + p * 3.2, -15.6 + p * 1.2 * wind.amp)
      s.scale.setScalar(0.6 + p * 1.6)
      s.material.opacity = 0.45 * (1 - p)
    })
  })
  // дача Думбасова — на подпорной стене справа, с табличкой на воротах
  const dg = k.group(DUMB.x, 0, DUMB.z)
  const dwall = k.tex(plaster('#efe6d4', { worn: 0.3, key: 'dumb-wall' }), [2.4, 2.4], { rough: 0.9 })
  block(k, 16, DUMB.y, 12, stone, 0, 0, 0, { parent: dg })
  k.box(16.2, 0.08, 12.2, cap, 0, DUMB.y, 0, { parent: dg })
  k.box(8, 6.4, 6, dwall, 0, DUMB.y, -2, { parent: dg })
  hipRoof(k, -4.5, 4.5, -5.5, 1.5, DUMB.y + 6.4, 2.2, k.tex(roofTin('#7a6a60'), [1.2, 1.2], { rough: 0.55, metal: 0.25 }), dg)
  k.box(8.4, 0.2, 1.6, cap, 0, DUMB.y + 3.0, 1.8, { parent: dg })
  for (const x of [-3, -1, 1, 3]) k.box(0.2, 3.0, 0.2, cap, x * 1.2, DUMB.y, 2.4, { parent: dg })
  const dumbWins: THREE.Mesh[] = []
  const dark = k.mat('#2c3436', { rough: 0.2, metal: 0.3 })
  const lit = k.glow('#f2c261')
  for (const x of [-2.6, 0, 2.6])
    for (const y of [1.0, 4.0]) {
      k.plane(0.9, 1.4, dark, x, DUMB.y + y + 0.7, 1.006, { parent: dg })
      const w = k.plane(0.84, 1.34, lit, x, DUMB.y + y + 0.7, 1.012, { parent: dg })
      dumbWins.push(w)
    }
  // ворота Думбасова: столбы, табличка
  for (const s of [-1, 1]) block(k, 0.4, 1.8, 0.4, stone, -6 + s * 0.9, 0, 6.2, { parent: dg })
  const dplate = signTex('dumb-plate', 1.4, 0.4, [{ text: 'ДАЧА ДУМБАСОВА', size: 0.15, color: INK, serif: true, ls: 0.06 }], { bg: '#e8e0cc', border: INK, worn: 0.3, pad: 0.08 })
  k.plane(0.9, 0.26, k.mat('#ffffff', { map: dplate, rough: 0.6 }), -6 - 0.9, 1.4, 6.41, { parent: dg })
  for (let x = -5.5; x < 8; x += 0.18) k.box(0.02, 0.9, 0.02, iron, x, 0, 6.2, { parent: dg, cast: false })
  k.box(13.5, 0.04, 0.04, iron, 1.25, 0.9, 6.2, { parent: dg })
  k.bake(dg)
  const dumbLight = new THREE.PointLight(new THREE.Color('#ffd49a'), 0, 12, 1.5)
  dumbLight.position.set(DUMB.x - 6.9, 2.4, DUMB.z + 6.8)
  k.root.add(dumbLight)
  const lampGlobe = k.ball(0.14, k.mat('#e8e2d2', { rough: 0.25 }), DUMB.x - 6.9, 2.1, DUMB.z + 6.6, { cast: false })
  const lampOff = lampGlobe.material
  k.timed.push((_t, on) => (lampGlobe.material = on ? lit : lampOff))
  // дорожка к Ботаническому саду: арка с вывеской в лесу
  const bg = k.group(BOTSAD.x, 0, BOTSAD.z, { ry: 30 })
  const bwood = k.mat('#5a4632', { rough: 0.9 })
  for (const s of [-1, 1]) k.box(0.22, 3.2, 0.22, bwood, s * 1.6, 0, 0, { parent: bg })
  k.box(3.8, 0.2, 0.26, bwood, 0, 3.2, 0, { parent: bg })
  const bsign = signTex('dacha-botsad', 3.2, 0.5, [{ text: 'БОТАНИЧЕСКИЙ САД', size: 0.26, color: '#efe6d0', serif: true, ls: 0.1 }], { bg: '#2e3a2a', border: '#c9a24a', worn: 0.3, pad: 0.08 })
  k.plane(3.0, 0.46, k.mat('#ffffff', { map: bsign, rough: 0.6 }), 0, 2.85, 0.14, { parent: bg })
  k.bake(bg)
  grav(-26, -12, -22, -12, 3)
  // за аркой — деревья сада: криптомерии и круглые кроны
  const park = k.group()
  for (const [x, z, h, c] of [[-31, -15, 11, 0], [-33.5, -22, 14, 1], [-29.5, -28, 10, 0], [-37, -17.5, 13, 0], [-38.5, -25.5, 14, 1], [-35, -10.5, 11, 0], [-42, -20.5, 15, 1], [-27.5, -33, 12, 0], [-44, -13, 12, 0], [-41, -30, 11, 0]] as const) {
    if (c) cryptomeria(k, x, z, h, { parent: park, seed: 31 - x, lumps: crowns, noBake: true })
    else farTree(k, x, z, h, crowns, { parent: park, seed: 70 - x, leaf: '#5a7440' })
  }
  k.bake(park)
  // горы Зеленого Мыса за дачей
  // ближние холмы мыса — пониже, дальний хребет — в дымке
  mountain(k, -80, -330, 240, 40, { color: '#62743e', seed: 4 })
  mountain(k, 150, -360, 230, 48, { color: '#66783f', seed: 7 })
  mountain(k, 40, -470, 300, 110, { color: '#7a8478', seed: 13 })
  // лесистый склон за садом: кроны и криптомерии поясом (далеко — грубыми комьями копиями, без теней)
  const belt = k.group()
  const beltCrowns = new Lumps(true)
  const brnd = prng(4242)
  for (let i = 0; i < 46; i++) {
    const x = -70 + i * 3.2 + brnd() * 2
    const z = -48 - brnd() * 26
    if (brnd() < 0.3) cryptomeria(k, x, z, 12 + brnd() * 6, { parent: belt, seed: i, lumps: beltCrowns, noBake: true })
    else farTree(k, x, z, 10 + brnd() * 6, beltCrowns, { parent: belt, seed: i + 50, leaf: brnd() < 0.5 ? '#56703c' : '#4e6634' })
  }
  k.bake(belt)
  beltCrowns.done(belt, { cast: false })
  // бухта: море внизу; дальний берег, мысик Батума с маяком, горы Аджарии
  const seaMats = {
    pearl: k.tex(seaTex('pearl'), [28, 28], { rough: 0.55, metal: 0.08 }),
    night: k.tex(seaTex('night'), [60, 60], { rough: 0.25, metal: 0.5 }),
    storm: k.tex(seaTex('storm'), [40, 40], { rough: 0.6, metal: 0.15 }),
  }
  const sea = k.plane(1200, 900, seaMats.pearl, 120, SEA_Y, 470, { rx: -90, receive: false })
  const far = k.group(0, SEA_Y, 0)
  mountain(k, 110, 60, 80, 22, { parent: far, color: '#5a6a44', seed: 9 })
  mountain(k, 160, 150, 70, 16, { parent: far, color: '#5a6a44', seed: 10 })
  mountain(k, 175, 290, 46, 6, { parent: far, color: '#6a7250', seed: 11 })
  mountain(k, 330, 470, 160, 62, { parent: far, color: '#4e5a5c', seed: 12 })
  mountain(k, 210, 500, 120, 48, { parent: far, color: '#566264', seed: 14 })
  const town = k.group(170, SEA_Y + 4.5, 280)
  const white = k.mat('#ece6d6', { rough: 0.8 })
  const rnd = prng(77)
  for (let i = 0; i < 26; i++) k.box(3 + rnd() * 4, 2 + rnd() * 5, 3 + rnd() * 3, white, (rnd() - 0.5) * 34, -1, (rnd() - 0.5) * 22, { parent: town })
  k.bake(town)
  const lh = k.group(150, SEA_Y, 262)
  k.cyl(0.9, 1.4, 16, white, 0, 2, 0, { parent: lh, seg: 10 })
  k.cyl(1.2, 1.2, 0.5, k.mat('#2a2a28', { rough: 0.5 }), 0, 18, 0, { parent: lh, seg: 10 })
  const lighthouse = k.ball(1.0, k.mat('#e8e0cc', { rough: 0.3, emissive: '#000000' }), 0, 19.2, 0, { parent: lh, seg: 10 })
  // паруса в бухте (в шторм «было запрещено… выходить в море на лодках»)
  const sails = k.group()
  const sailM = k.mat('#f0ece0', { rough: 0.8, side: THREE.DoubleSide })
  const hullM = k.mat('#3a3028', { rough: 0.7 })
  for (const [x, z, r] of [[52, 170, 20], [96, 228, -30], [18, 250, 60], [130, 160, 10]] as const) {
    const b = k.group(x, SEA_Y, z, { parent: sails, ry: r })
    k.box(4.6, 0.8, 1.4, hullM, 0, -0.2, 0, { parent: b })
    k.cyl(0.08, 0.1, 6, hullM, 0.3, 0.5, 0, { parent: b, seg: 5 })
    k.extrude(
      [
        [0.4, 0.9],
        [2.6, 0.9],
        [0.4, 6.3],
      ],
      0.02,
      sailM,
      0,
      0,
      0.01,
      { parent: b },
    )
  }
  k.bake(sails)
  k.timed.push((time) => (sails.visible = time === 'day' || time === 'evening'))
  // звёзды в заливе (ночь)
  const stars: THREE.Sprite[] = []
  const starM = new THREE.SpriteMaterial({ map: softDisc('#e8f0ff'), transparent: true, opacity: 0.9, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })
  const srnd = prng(511)
  for (let i = 0; i < 70; i++) {
    const s = new THREE.Sprite(starM.clone())
    s.position.set(-40 + srnd() * 260, SEA_Y + 1, 110 + srnd() * 240)
    const sc = 2.4 + srnd() * 3.6
    s.scale.set(sc, sc * 0.35, 1)
    s.userData.y = SEA_Y + sc * 0.2
    s.visible = false
    k.root.add(s)
    stars.push(s)
  }
  // тучи с турецкой границы (шторм) — над морем
  const clouds: THREE.Sprite[] = []
  for (let i = 0; i < 9; i++) {
    const c = k.puff('#3a4038', 70 + (i % 3) * 30, -60 + i * 40, 30 + (i % 4) * 9, 220 + (i % 2) * 70, 0.0)
    c.material.depthWrite = false
    c.material.fog = false
    clouds.push(c)
  }
  // ветер качает кроны
  sway(k, wind, palm.fronds, 2.6, 0.9)
  sway(k, wind, dra, 4, 1.4)
  sway(k, wind, ban.leaves, 5, 1.1)
  sway(k, wind, bam.tops, 1.6, 0.8)
  // кроны рощ — копиями, разом
  crowns.done(k.root)
  return { wind, sea, seaMats, stars, dumbLight, dumbWins, lighthouse, clouds, smoke }
}

// ───────────── люди ─────────────

function people(k: Kit, views: Record<string, View3D>, H: House, I: Interior, G: Garden): void {
  let clock = 0
  k.anim((t) => (clock = t))
  const CM = popovaMats(k)
  // гарнитур: стул Брунса, полукресло, два у стены, восемь за столом
  const brChair = gambsChair(k, BR_SEAT.x, BR_SEAT.z, BR_SEAT.turn, { mats: CM, y: Y })
  const arm = gambsChair(k, CORNER.x, CORNER.z, CORNER.turn, { mats: CM, y: Y })
  arm.group.scale.set(1.16, 1.0, 1.04)
  for (const s of [-1, 1]) {
    taper(k, [[s * 0.2, 0.47, -0.17], [s * 0.24, 0.66, -0.08], [s * 0.25, 0.65, 0.12], [s * 0.24, 0.6, 0.22], [s * 0.21, 0.43, 0.22]], 0.02, CM.wood, { parent: arm.group, seg: 24, sides: 7 })
    soft(k, 0.06, 0.03, 0.28, 0.01, CM.cloth, s * 0.245, 0.655, 0.02, arm.group)
  }
  k.bake(brChair.group)
  k.bake(arm.group)
  const spots: ChairSpot[] = [
    { x: -4.6, y: Y, z: 0.15, turn: 40 },
    { x: 3.2, y: Y, z: -2.55, turn: 0 },
  ]
  for (let i = 0; i < DINE_N; i++) {
    // вокруг овального стола; первый — Брунсов, у окна
    const a = (i / DINE_N) * Math.PI * 2 + Math.PI * 1.5
    const cx = i === 0 ? DINE_SEAT.x : TABLE.x + Math.cos(a) * 1.55
    const cz = i === 0 ? DINE_SEAT.z : TABLE.z + Math.sin(a) * 1.05
    spots.push({ x: cx, y: Y, z: cz, turn: faceTo(cx, cz, TABLE.x, TABLE.z) })
  }
  const set = chairSet(k, CM, spots, k.root)
  // у ворот (вынесены для погрузки) — двумя рядами
  const gateSpots: ChairSpot[] = []
  for (let i = 0; i < 12; i++) gateSpots.push({ x: 2.6 + (i % 6) * 0.58, y: 0, z: 7.0 + Math.floor(i / 6) * 0.9, turn: 180 + ((i * 37) % 30) - 15 })
  const gateSet = chairSet(k, CM, gateSpots, k.root)
  // фургон в проулке
  const V = van(k, VAN_AT.x, VAN_AT.z, 0, { CM })
  // куклы
  const bruns = doll(k, BRUNS, BR_SEAT.x, BR_SEAT.z, SITP(Y + 0.46, { turn: BR_SEAT.turn }))
  const musik = doll(k, MUSIK, DOOR_L.x, -4.4, STAND)
  const fyo = doll(k, FYODOR_RAGGED, -11.4, 5.2, STAND)
  const adzhar = doll(k, ADZHAR, 0, 0, SITP(VAN.box, { turn: 90, armL: [44, 10, 50, -20], armR: [44, -10, 50, -20] }), { parent: V.root })
  adzhar.place(vanSeat(0)[0], vanSeat(0)[2], 90)
  const fyoRide = doll(k, FYODOR_RAGGED, 0, 0, SITP(VAN.box, { turn: 90 }), { parent: V.root })
  fyoRide.place(vanSeat(1)[0], vanSeat(1)[2], 90)
  k.talker('bruns', bruns)
  k.talker('musik', musik)
  k.talker('fyodor', fyo)
  k.talker('fyodor', fyoRide)
  const R = raggedFyodor(k, fyo)
  const R2 = raggedFyodor(k, fyoRide)
  R2.jacketAt('none')
  R2.axe.visible = true
  // кнут у возницы
  const whip = inHand(k, adzhar, 'R', 0, -0.04, 0.03)
  rod(k, [0, 0, 0], [0.05, 0.9, 0.35], 0.008, k.mat('#2a2018', { rough: 0.6 }), whip, 5)
  // концы башлыка за спиной
  for (const s of [-1, 1]) k.cyl(0.03, 0.05, 0.34, k.mat('#a08a66', { rough: 0.9 }), s * 0.05, 0.5, -0.1, { parent: adzhar.torso, rx: 160, seg: 6 })
  // деньги в руке отца Федора (шторм) и у Мусика
  const notes = k.mat('#9aa07a', { rough: 0.9, side: THREE.DoubleSide })
  const money = inHand(k, fyo, 'R', 0, -0.05, 0.05)
  for (let i = 0; i < 4; i++) k.plane(0.14, 0.075, notes, 0.004 * i, -0.01, 0.03 + i * 0.003, { parent: money, rx: -60 + i * 9, rz: 8 + i * 10 })
  money.visible = false
  // гусиная ножка в папиросной бумаге — у Брунса за обедом
  const leg = inHand(k, bruns, 'R', 0, -0.05, 0.06)
  {
    const s = BRUNS.h / 1.75
    k.ball(0.05 * s, k.mat('#7a3e1a', { rough: 0.25, metal: 0.1 }), 0, 0.02, 0.09, { parent: leg, scale: [0.8, 0.8, 1.6], seg: 10 })
    k.cyl(0.016, 0.02, 0.06, k.mat('#f4f0e6', { rough: 0.9 }), 0, 0.0, -0.01, { parent: leg, rx: 90, seg: 8 })
  }
  leg.visible = false
  // лысина наливается краской: свой материал головы
  const base = dollMaterial()
  const blush = base.clone()
  blush.onBeforeCompile = base.onBeforeCompile
  blush.customProgramCacheKey = base.customProgramCacheKey
  bruns.head.traverse((o) => {
    if (o instanceof THREE.Mesh && o.material === base) o.material = blush
  })
  let redTo = 0
  let red = 0
  const pale = new THREE.Color('#ffffff')
  const crimson = new THREE.Color('#ff6a58')
  // светляки вокруг головы отца Федора
  const flies: THREE.Sprite[] = []
  const flyM = new THREE.SpriteMaterial({ map: softDisc('#c8ff80'), color: new THREE.Color('#d8ff9a'), transparent: true, opacity: 0.95, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })
  for (let i = 0; i < 14; i++) {
    const s = new THREE.Sprite(flyM)
    s.scale.setScalar(0.09)
    s.visible = false
    k.root.add(s)
    flies.push(s)
  }
  const flyLight = new THREE.PointLight(new THREE.Color('#9aff6a'), 0, 3.5, 1.6)
  k.root.add(flyLight)

  // ── поставить куклу ──
  const at = (d: Doll, x: number, z: number, turn: number, pose: Pose, y = 0) => {
    d.place(x, z, turn).set({ ...STAND, ...pose })
    d.root.position.y = y
    d.update(clock, 0)
  }
  const cueB = new Cue()
  const cueF = new Cue()
  const cueM = new Cue()
  const cueV = new Cue()
  let bSt = '-'
  let fSt = '-'
  let mSt = '-'
  let vSt = '-'
  let loadSt = '-'
  let chairsSt = '-'
  let kneelBob = false
  let knock = 0
  let follow: Doll | null = null
  let flyOn = false
  let chase = false
  let dineEat = false
  let dist = 0
  let vanMove = false

  const setBruns = (s: string) => {
    if (s === bSt) return
    bSt = s
    const id = cueB.next()
    bruns.root.visible = s !== '' && s !== 'gone'
    leg.visible = s === 'dine'
    dineEat = s === 'dine'
    const sitHere = (more: Pose) => at(bruns, BR_SEAT.x, BR_SEAT.z, BR_SEAT.turn, SITP(0.46, more), Y)
    switch (s) {
      case 'sit':
        sitHere({ head: [-6, -4, 0] })
        break
      case 'call':
        // «вытянул толстые, наливные губы трубочкой» — голова запрокинута к дому
        sitHere({ head: [-24, -16, 0], armL: ARMS.lap, armR: ARMS.lap, twist: -10 })
        break
      case 'yell':
        sitHere({ bow: -6, head: [-30, -20, 0], armL: [60, 24, 70, -10], armR: [58, -24, 70, -10], twist: -14 })
        break
      case 'turn':
        // «неожиданный шорох заставил его обернуться» — к бамбуку
        sitHere({ twist: -38, head: [-52, 2, 0], armL: [20, 20, 60, -20], armR: ARMS.lap })
        break
      case 'up':
        at(bruns, -3.9, 2.35, 0, { head: [0, 10, 0], armL: [20, 18, 30, 0], armR: [24, -18, 30, 0] }, Y)
        break
      case 'plead':
        at(bruns, -3.9, 2.35, 0, { bow: 12, head: [0, 16, 0], armL: PLEAD, armR: [56, -16, 30, 0] }, Y)
        break
      case 'lift':
        at(bruns, -3.55, 2.05, 10, { bow: 26, head: [0, 14, 0], armL: LIFT, armR: [70, 12, 36, -10] }, Y)
        break
      case 'hold':
        // «придержал отца Федора за плечи» — стоит перед полукреслом
        at(bruns, CORNER.x - 0.52, CORNER.z + 0.52, CORNER.turn + 180, { bow: 20, head: [0, 14, 0], armL: [76, -4, 30, -10], armR: [76, 4, 30, -10] }, Y)
        break
      case 'stand':
        at(bruns, -4.6, -0.6, -70, { head: [0, 4, 0], armL: HIP, armR: [60, -20, 70, -30] }, Y)
        break
      case 'dodge':
        at(bruns, -4.6, -0.3, -60, { head: [0, 6, 0], armL: [40, 30, 30, 0], armR: [40, -30, 30, 0] }, Y)
        break
      case 'dictate':
        at(bruns, -6.35, 1.2, faceTo(-6.35, 1.2, -7.45, 1.95), { head: [0, 14, 0], armL: HIP, armR: FINGER }, Y)
        break
      case 'wave':
        at(bruns, -6.1, 0.9, faceTo(-6.1, 0.9, -7.45, 1.95), { head: [0, 8, 0], armL: HIP, armR: [70, -60, 20, 0] }, Y)
        void bruns.pose({ armR: [40, -10, 20, 0] }, 0.5)
        break
      case 'bagration':
        // «Багратион!» — к дому
        at(bruns, -5.0, 0.6, 150, { head: [0, -8, 0], armL: HIP, armR: MOUTH }, Y)
        break
      case 'dine':
        at(bruns, DINE_SEAT.x, DINE_SEAT.z, 17, SITP(0.46, { bow: 6, head: [-8, 4, 0], armL: [40, -10, 70, -30], armR: MOUTH }), Y)
        break
      case 'sulk':
        sitHere({ bow: 10, head: [10, 18, 6], armL: ARMS.lap, armR: BROW })
        break
      case 'shout':
        at(bruns, 0.6, 1.4, faceTo(0.6, 1.4, -14, 6), { head: [0, -6, 0], armL: [96, 30, 120, -20], armR: [96, -30, 120, -20] }, Y)
        break
      case 'in':
        at(bruns, 0.2, 0.6, 180, { head: [0, 10, 0] }, Y)
        void (async () => {
          await bruns.walkTo(DOOR_L.x, -2.6, 0.7)
          if (cueB.live(id)) await bruns.walkTo(DOOR_L.x, -4.6, 0.7)
          if (cueB.live(id)) bruns.root.visible = false
        })()
        break
      case 'moan':
        at(bruns, -0.4, -1.7, 160, { bow: 8, head: [0, 12, 4], armL: ARMS.down, armR: BROW }, Y)
        break
    }
    // поворот Брунса: покрасневший — повернётся к собеседнику в позах, где это задано выше
    void id
  }

  const kneelAt = (x: number, z: number, turn: number, pose: Pose, onTerrace: boolean) => at(fyo, x, z, turn, { ...pose }, (onTerrace ? Y : 0) - KNEEL)
  const setFyodor = (s: string) => {
    if (s === fSt) return
    fSt = s
    const id = cueF.next()
    fyo.root.visible = s !== '' && s !== 'ride'
    fyoRide.root.visible = s === 'ride'
    kneelBob = false
    knock = 0
    chase = false
    follow = null
    flyOn = false
    money.visible = s === 'money'
    R.axe.visible = s === 'money' || s === 'load' || s === 'rejoice' || s === 'walk'
    R.jacketAt(s === 'chair' || s === 'try' ? 'lap' : s === 'offer' ? 'offer' : s === 'money' || s === 'load' || s === 'tree' || s === 'rejoice' || s === 'walk' ? 'none' : 'hand')
    switch (s) {
      case 'bamboo':
        // «Из черно-зеленых бамбуковых зарослей вышел человек»
        at(fyo, -11.6, 5.4, 110, { head: [0, 6, 0], armR: ARMS.down })
        void fyo.walkTo(-4.6, 4.6, 0.75)
        break
      case 'ask':
        at(fyo, -3.9, 4.5, 180, { head: [0, -10, 0], armL: [30, 10, 60, -20], armR: [20, -6, 40, -10] })
        break
      case 'kneel':
        kneelAt(-3.9, 4.45, 180, { bow: 6, head: [0, -16, 0], armL: [30, 10, 60, -20], armR: [36, -14, 50, -20] }, false)
        follow = bruns
        break
      case 'knock':
        kneelAt(-3.9, 4.45, 180, { bow: 30, head: [0, 10, 0], armL: [50, 20, 30, 0], armR: [50, -20, 30, 0] }, false)
        knock = 1
        break
      case 'crawl':
        // «проворно переполз поближе к ней, поклонился в ноги»
        kneelAt(-3.9, 4.45, 170, { bow: 40, head: [0, -6, 0], armL: [60, 10, 20, 0], armR: [60, -10, 20, 0] }, false)
        void (async () => {
          await fyo.walkTo(-3.6, 3.4, 0.6)
          if (!cueF.live(id)) return
          fyo.root.position.y = Y - KNEEL
          await fyo.walkTo(-3.25, 2.75, 0.5)
          if (!cueF.live(id)) return
          fyo.v.turn = faceTo(-3.25, 2.75, -2.75, 2.15)
          void fyo.pose({ bow: 58, head: [0, 20, 0], armL: [80, 10, 10, 0], armR: [80, -10, 10, 0] }, 0.6)
        })()
        break
      case 'lifted':
        // «схитрил и поджал ноги» — висит, основание поджато, как у сидящего
        at(fyo, -3.35, 2.55, 160, SITP(0.62, { bow: -6, head: [0, -10, 0], armL: [40, 40, 50, -20], armR: [40, -40, 50, -20] }), Y + 0.05)
        break
      case 'chair':
        at(fyo, CORNER.x, CORNER.z, CORNER.turn, SITP(0.46, { bow: 8, head: [0, 4, 0], armL: [30, 4, 60, -30], armR: [30, -4, 60, -30] }), Y)
        break
      case 'try':
        at(fyo, CORNER.x, CORNER.z, CORNER.turn, SITP(0.46, { bow: 34, head: [0, -16, 0], armL: [50, 14, 30, -10], armR: [50, -14, 30, -10] }), Y)
        break
      case 'mutter':
        at(fyo, CORNER.x, CORNER.z, CORNER.turn, SITP(0.46, { bow: 14, head: [10, 0, 0], armL: PRAY, armR: [48, -10, 96, -40] }), Y)
        break
      case 'chase':
        // «стал по-черепашьи гоняться за инженером»
        kneelAt(-3.4, -1.0, -90, { bow: 42, head: [0, -18, 0], armL: [70, 16, 20, 0], armR: [70, -16, 20, 0] }, true)
        chase = true
        break
      case 'plead':
        kneelAt(-5.6, -0.9, faceTo(-5.6, -0.9, -4.6, -0.4), { bow: 18, head: [0, -16, 0], armL: PRAY, armR: [48, -10, 96, -40] }, true)
        follow = bruns
        break
      case 'arau':
        // «осмотрительно биясь головой о ствол араукарии»
        kneelAt(ARAU.x + 0.62, ARAU.z + 0.5, faceTo(ARAU.x + 0.62, ARAU.z + 0.5, ARAU.x, ARAU.z), { bow: 30, head: [0, 10, 0], armL: [70, 20, 40, 0], armR: [70, -20, 40, 0] }, true)
        knock = 0.6
        break
      case 'drac':
        // «Ответом послужил страшный удар головой о драцену»
        kneelAt(VASE.x + 0.55, VASE.z - 0.42, faceTo(VASE.x + 0.55, VASE.z - 0.42, VASE.x, VASE.z), { bow: 30, head: [0, 10, 0], armL: [60, 30, 30, 0], armR: [60, -30, 30, 0] }, true)
        knock = 1.6
        break
      case 'offer':
        // «— Возьмите даром!» — протягивает пиджак
        kneelAt(VASE.x + 0.7, VASE.z - 0.75, faceTo(VASE.x + 0.7, VASE.z - 0.75, -6.35, 1.2), { bow: 10, head: [0, -14, 0], armL: [40, 10, 60, -20], armR: [86, -10, 16, 0] }, true)
        break
      case 'flee':
        at(fyo, -6.4, 1.6, 140, { bow: 12, head: [0, 4, 0], armL: [30, 20, 60, -20], armR: [40, -20, 60, -20] }, Y)
        void (async () => {
          await fyo.walkTo(-4.0, 2.6, 2.6)
          if (!cueF.live(id)) return
          fyo.root.position.y = 0
          await fyo.walkTo(-4.0, 4.4, 2.6)
          if (cueF.live(id)) await fyo.walkTo(-12.5, 6.4, 2.8)
          if (cueF.live(id)) fyo.root.visible = false
        })()
        break
      case 'window':
        // «в окне появилось умоляющее лицо отца Федора»
        at(fyo, BACKWIN.x, HOUSE.z0 - 0.42, 0, { bow: 4, head: [0, -4, 0], armL: PRAY, armR: [48, -10, 96, -40] }, 0.2)
        break
      case 'crypto':
        at(fyo, -14.2, -7.6, 60, { bow: 14, armL: [40, 20, 60, -20], armR: [-20, -10, 40, 0] })
        void fyo.walkTo(-10.8, -5.2, 2.4)
        break
      case 'mandarin':
        at(fyo, 15.8, 1.2, -140, { bow: 10, head: [0, -6, 0], armL: [60, 30, 40, 0], armR: [30, -10, 60, -20] })
        void fyo.walkTo(17.2, -3.0, 1.4)
        break
      case 'yard':
        at(fyo, 11.6, -13.4, -90, { bow: 18, armL: [50, 40, 30, 0], armR: [50, -40, 30, 0] })
        void (async () => {
          await fyo.walkTo(-1.5, -13.8, 3.2)
          if (cueF.live(id)) await fyo.walkTo(-14, -17, 3.2)
        })()
        break
      case 'garden':
        at(fyo, -15.5, -14.5, -130, { bow: 16, armL: [50, 40, 30, 0], armR: [50, -40, 30, 0] })
        void fyo.walkTo(BOTSAD.x + 0.6, BOTSAD.z + 1.2, 2.6)
        break
      case 'tree':
        // «— Сто тридцать восемь! — кричал он откуда-то с неба»: обхватил ствол пальмы под самой кроной
        at(fyo, PALM_HUG.x, PALM_HUG.z, 217, { lean: -6, bow: -4, head: [-60, -16, 0], armL: [92, 34, 64, -20], armR: [96, -10, 60, -20] }, PALM_HUG.y)
        break
      case 'dumbasov':
        at(fyo, DUMB.x - 6.0, DUMB.z + 7.4, 200, { head: [0, -10, 0], armL: [60, 20, 60, -20], armR: MOUTH })
        break
      case 'leave':
        // «Светляки догоняли отца Федора, кружились вокруг головы»
        at(fyo, -11.0, LANE_Z - 0.4, 90, { bow: 14, head: [0, 14, 0], armL: ARMS.down, armR: [20, -10, 40, -10] })
        void fyo.walkTo(14, LANE_Z - 0.2, 0.55)
        flyOn = true
        break
      case 'gate':
        // «издали раскланивался с Мусиком»
        at(fyo, 2.2, 9.9, 180, { bow: 10, head: [0, -6, 0], armL: ARMS.down, armR: ARMS.chest })
        kneelBob = true
        break
      case 'money':
        at(fyo, -1.2, 0.35, -20, { bow: 8, head: [0, -4, 0], armL: [30, 10, 50, -20], armR: [64, -10, 20, 0] }, Y)
        break
      case 'load':
        at(fyo, VAN_AT.x - 2.85, VAN_AT.z + 0.1, -90, { bow: 18, armL: LIFT, armR: LIFT })
        break
      case 'walk':
        // «отправился за мебелью» — от ворот по гравию к веранде
        at(fyo, GATE_X, FENCE_Z + 0.6, 180, { bow: 8, head: [0, -4, 0], armL: [20, 10, 30, 0], armR: [20, -10, 30, 0] })
        void fyo.walkTo(STEP_R.x0 - 0.6, 4.6, 1.2)
        break
      case 'rejoice':
        // «Брильянты сыпались в карманы, как семечки» — руки к карманам, глаз не сводит со стульев
        at(fyo, 4.1, 5.9, 10, { bow: -4, head: [0, 10, 0], armL: [-6, 30, 70, -30], armR: [-6, -30, 70, -30] })
        kneelBob = false
        break
    }
  }

  const setMusik = (s: string) => {
    if (s === mSt) return
    mSt = s
    const id = cueM.next()
    musik.root.visible = s !== ''
    switch (s) {
      case 'in':
        at(musik, DOOR_L.x + 0.2, -4.3, -10, { head: [0, 4, 0], armL: HIP, armR: [40, -20, 90, -40] }, Y)
        break
      case 'out':
        // «На веранду выбежала Мусик»
        at(musik, DOOR_L.x, -3.4, 200, { head: [0, 6, 0], armL: [30, 20, 40, 0], armR: [30, -20, 40, 0] }, Y)
        void musik.walkTo(-2.7, 2.05, 2.4).then(() => {
          if (cueM.live(id)) void musik.pose({ turn: faceTo(-2.7, 2.05, -3.6, 3.3), armL: ARMS.chest, armR: [30, -20, 60, -20], head: [0, 18, 0] }, 0.4)
        })
        break
      case 'talk':
        // «Мусик сразу взяла деловой тон»
        at(musik, -3.75, -2.15, faceTo(-3.75, -2.15, CORNER.x, CORNER.z), { head: [0, 8, 0], armL: HIP, armR: [70, -20, 50, -20] }, Y)
        break
      case 'side':
        // сбоку от погони (не заслоняет её в виде «трое»)
        at(musik, -1.2, -1.8, faceTo(-1.2, -1.8, -4.0, -0.6), { head: [0, 4, 0], armL: ARMS.crossed, armR: ARMS.crossedB }, Y)
        break
      case 'evening':
        at(musik, -4.6, 0.15, 40, SITP(0.46, { bow: 4, head: [-30, 6, 0], armL: ARMS.lap, armR: [40, -10, 60, -30] }), Y)
        break
      case 'parapet':
        at(musik, 2.4, 2.25, 10, { head: [0, -2, 0], armL: ARMS.down, armR: [30, -10, 60, -20] }, Y)
        break
      case 'money':
        at(musik, -1.95, -0.6, 30, { head: [0, 8, 0], armL: HIP, armR: [60, -10, 30, 0] }, Y)
        break
    }
  }

  const setVan = (s: string) => {
    if (s === vSt) return
    vSt = s
    const id = cueV.next()
    V.root.visible = adzhar.root.visible = s !== ''
    vanMove = false
    V.root.position.x = VAN_AT.x
    dist = 0
    rollVan(V, 0, 0)
    if (s === 'go') {
      // «выехал к Батуму»
      vanMove = true
      void id
    }
  }

  const setChairs = (s: string) => {
    if (s === chairsSt) return
    chairsSt = s
    const atGate = s === 'gate'
    for (let i = 0; i < spots.length; i++) chairShow(set, i, !atGate)
    brChair.group.visible = arm.group.visible = !atGate
    for (let i = 0; i < 12; i++) chairShow(gateSet, i, atGate)
  }

  let loadT = 0
  let loaded = -1
  const showLoad = (n: number) => {
    if (n === loaded) return
    loaded = n
    V.setLoad(n)
    if (chairsSt === 'gate') for (let i = 0; i < 12; i++) chairShow(gateSet, i, i >= n)
  }
  const setLoad = (s: string) => {
    if (s === loadSt) return
    loadSt = s
    loadT = 0
    showLoad(s === 'go' ? 0 : s === 'done' ? 12 : 0)
  }

  k.flagHooks.push((f: Flags) => {
    setBruns(f.bruns ?? '')
    setFyodor(f.fyodor ?? '')
    setMusik(f.musik ?? '')
    setVan(f.van ?? '')
    setChairs(f.chairs ?? '')
    setLoad(f.load ?? (f.van === 'go' ? 'done' : ''))
    if (f.van === 'go') showLoad(12)
    redTo = f.red === '2' ? 1 : f.red === '1' ? 0.6 : 0
    const dine = f.room === 'dine'
    H.dineFront.visible = !dine
    H.lamps.dine.intensity = dine ? 7 : 2.2
    I.goose.visible = f.goose === 'dream' || f.goose === 'eat'
    I.gooseLeg.visible = f.goose !== 'eat'
    I.halo.material.opacity = f.goose === 'dream' ? 0.55 : 0
  })

  // ── свет по времени ──
  let lit = false
  let storm = false
  k.timed.push((time, isLit) => {
    lit = isLit
    storm = time === 'storm'
    G.wind.amp = time === 'storm' ? 5 : time === 'night' ? 0.4 : time === 'evening' ? 0.8 : 1
    G.sea.material = time === 'night' ? G.seaMats.night : time === 'storm' ? G.seaMats.storm : G.seaMats.pearl
    for (const s of G.stars) s.visible = time === 'night'
    for (const w of H.windows) w.visible = isLit
    for (const w of G.dumbWins) w.visible = isLit
    G.dumbLight.intensity = isLit ? 8 : 0
    H.lamps.living.intensity = isLit ? 5 : 0
    H.lamps.door.intensity = isLit ? 6 : 0
    for (const c of G.clouds) c.material.opacity = time === 'storm' ? 0.85 : 0
    ;(G.lighthouse.material as THREE.MeshStandardMaterial).emissive.set(isLit ? '#ffe2a0' : '#000000')
  })

  // ── покадрово ──
  const hp = new THREE.Vector3()
  const hq = new THREE.Vector3()
  const followView = (view: View3D, d: Doll, w = 1.6, h = 1.2, yawK = 0.6, pitch = 6) => {
    d.head.getWorldPosition(hp)
    view.at = [hp.x, hp.y - 0.12, hp.z]
    view.w = w
    view.h = h
    let a = d.v.turn ?? 0
    while (a > 180) a -= 360
    while (a < -180) a += 360
    view.yaw = Math.max(-55, Math.min(55, a * yawK))
    view.pitch = pitch
  }
  /** Если кукла block стоит между камерой вида и его целью — камера обходит её стороной. */
  const clearOf = (view: View3D, block: Doll) => {
    block.head.getWorldPosition(hq)
    const yaw = (view.yaw ?? 0) * D2R
    const dx = Math.sin(yaw)
    const dz = Math.cos(yaw)
    const bx = hq.x - view.at[0]
    const bz = hq.z - view.at[2]
    const along = bx * dx + bz * dz
    const side = bx * dz - bz * dx
    if (along > 0.15 && along < 5 && Math.abs(side) < 0.75) view.yaw = (view.yaw ?? 0) + (side > 0 ? -40 : 40)
  }
  const pairView = (view: View3D, a: Doll, b: Doll, minW = 3, yaw = 0, pitch = 6) => {
    a.head.getWorldPosition(hp)
    b.head.getWorldPosition(hq)
    view.at = [(hp.x + hq.x) / 2, (hp.y + hq.y) / 2 - 0.25, (hp.z + hq.z) / 2]
    view.w = Math.max(minW, Math.hypot(hp.x - hq.x, hp.z - hq.z) + 1.8)
    view.h = view.w * 0.72
    view.yaw = yaw
    view.pitch = pitch
  }
  const chaseC = { x: -4.9, z: -0.4, r: 1.25 }
  k.anim((t, dt) => {
    // румянец
    red += (redTo - red) * Math.min(1, dt * 1.5)
    blush.color.copy(pale).lerp(crimson, red)
    // «водя головой за инженером»
    if (follow && follow.root.visible) {
      const a = Math.atan2(follow.root.position.x - fyo.root.position.x, follow.root.position.z - fyo.root.position.z) / D2R
      let d = a - fyo.v.turn
      while (d > 180) d -= 360
      while (d < -180) d += 360
      fyo.v.headY = Math.max(-60, Math.min(60, d))
    }
    // стук головой: о гравий, ствол, драцену
    if (knock > 0) {
      const ph = (t * (1.1 + knock * 0.5)) % 1
      const hit = Math.pow(Math.sin(ph * Math.PI), 3)
      fyo.v.bow = 22 + hit * (24 + knock * 8)
      fyo.v.headX = 6 + hit * 18
    }
    // раскланивается у ворот
    if (kneelBob) fyo.v.bow = 8 + Math.max(0, Math.sin(t * 1.6)) * 30
    // погоня по-черепашьи: Брунс увёртывается по кругу, отец Федор — следом
    if (chase) {
      const a = t * 0.55
      const bx = chaseC.x + Math.cos(a) * chaseC.r
      const bz = chaseC.z + Math.sin(a) * chaseC.r
      if (bSt === 'dodge') {
        bruns.root.position.set(bx, Y, bz)
        bruns.v.turn = (Math.atan2(-Math.sin(a), Math.cos(a)) / D2R) + 180
      }
      const fa = a - 1.3
      const fx = chaseC.x + Math.cos(fa) * chaseC.r
      const fz = chaseC.z + Math.sin(fa) * chaseC.r
      fyo.root.position.set(fx, Y - KNEEL, fz)
      fyo.v.turn = Math.atan2(-Math.sin(fa), Math.cos(fa)) / D2R
      fyo.v.armL0 = 60 + Math.sin(t * 5) * 18
      fyo.v.armR0 = 60 - Math.sin(t * 5) * 18
    }
    // Брунс за обедом — ножка ко рту
    if (dineEat) {
      bruns.v.armR0 = 96 + Math.max(0, Math.sin(t * 1.2)) * 24
      bruns.v.armR2 = 118 + Math.max(0, Math.sin(t * 1.2)) * 22
    }
    // гусь «видения»: пар и сияние
    if (I.goose.visible) {
      I.steam.forEach((s, i) => {
        const p = (t * 0.35 + i / I.steam.length) % 1
        s.position.set(Math.sin(i * 2.1 + t) * 0.06, 0.25 + p * 0.55, Math.cos(i * 1.7) * 0.05)
        s.scale.setScalar(0.12 + p * 0.3)
        s.material.opacity = 0.35 * Math.sin(p * Math.PI)
      })
      I.halo.scale.set(1.6 + Math.sin(t * 2) * 0.05, 1.1, 1)
    }
    // погрузка: стул за стулом
    if (loadSt === 'go') {
      loadT += dt
      showLoad(Math.min(11, Math.floor(loadT / 0.9)))
      if (fSt === 'load') {
        const ph = (loadT / 0.9) % 1
        fyo.v.bow = 14 + Math.sin(ph * Math.PI) * 20
        fyo.v.armL0 = fyo.v.armR0 = 60 + Math.sin(ph * Math.PI) * 60
      }
    }
    // фургон уезжает
    if (vanMove) {
      const step = dt * 1.6
      dist += step
      V.root.position.x = VAN_AT.x + dist
      rollVan(V, dist, 1)
      if (dist > 60) vanMove = false
    }
    // светляки
    if (flyOn && fyo.root.visible) {
      fyo.head.getWorldPosition(hp)
      flies.forEach((s, i) => {
        s.visible = true
        const a = t * (0.8 + (i % 4) * 0.3) + i * 1.9
        const r = 0.25 + (i % 5) * 0.08 + Math.sin(t * 1.7 + i) * 0.06
        s.position.set(hp.x + Math.cos(a) * r - 0.2 * (i % 3), hp.y + Math.sin(t * 2.3 + i * 1.3) * 0.25 + 0.05, hp.z + Math.sin(a) * r)
        s.material.opacity = 0.5 + 0.5 * Math.max(0, Math.sin(t * 6 + i * 2.7))
      })
      flyLight.position.set(hp.x, hp.y + 0.1, hp.z + 0.25)
      flyLight.intensity = 2.2
    } else if (flies[0].visible) {
      for (const s of flies) s.visible = false
      flyLight.intensity = 0
    }
    // звёзды «барахтались» в заливе
    if (G.stars[0].visible)
      G.stars.forEach((s, i) => {
        s.material.opacity = 0.35 + 0.6 * Math.max(0, Math.sin(t * (1.3 + (i % 5) * 0.4) + i * 2.3))
        s.position.y = (s.userData.y as number) + Math.sin(t * 1.7 + i) * 0.15
      })
    // тучи ползут с юга
    if (storm) G.clouds.forEach((c, i) => (c.position.x = -120 + ((t * (2 + (i % 3)) + i * 40) % 300)))
    void lit
    // виды говорящих
    if (bruns.root.visible) followView(views.bruns, bruns, bSt === 'dine' ? 2.0 : 1.7, bSt === 'dine' ? 1.5 : 1.3, 0.55, bSt === 'shout' ? 2 : 6)
    if (musik.root.visible) {
      followView(views.musik, musik, 1.6, 1.2)
      if (mSt === 'in') {
        views.musik.yaw = 0
        views.musik.w = 2.6
        views.musik.h = 2.0
      } else for (const b of [bruns, fyo]) if (b.root.visible) clearOf(views.musik, b)
    }
    if (fyo.root.visible) {
      if (fSt === 'tree') {
        fyo.head.getWorldPosition(hp)
        views.fyodor.at = [hp.x, hp.y - 0.3, hp.z]
        views.fyodor.w = 3.4
        views.fyodor.h = 2.8
        views.fyodor.yaw = 127
        views.fyodor.pitch = -16
      } else if (fSt === 'window') {
        views.fyodor.at = views.window.at
        views.fyodor.w = views.window.w
        views.fyodor.h = views.window.h
        views.fyodor.yaw = 0
        views.fyodor.pitch = views.window.pitch
      } else followView(views.fyodor, fyo, 1.7, 1.3, 0.55, fSt === 'kneel' || fSt === 'knock' || fSt === 'chase' || fSt === 'arau' || fSt === 'drac' || fSt === 'offer' || fSt === 'plead' ? 14 : 6)
      if (fSt === 'leave' || fSt === 'yard' || fSt === 'garden' || fSt === 'crypto' || fSt === 'mandarin') {
        fyo.head.getWorldPosition(hp)
        if (fSt === 'leave') views.fireflies.at = [hp.x, hp.y - 0.25, hp.z]
        else if (fSt === 'crypto') Object.assign(views.crypto, { at: [hp.x - 0.6, hp.y - 0.3, hp.z], w: 4.6, h: 3.4, yaw: -8, pitch: 6 })
        else if (fSt === 'mandarin') Object.assign(views.mandarins, { at: [hp.x, hp.y - 0.3, hp.z], w: 5.4, h: 4.0, yaw: 20, pitch: 30 })
        else if (fSt === 'yard') Object.assign(views.yard, { at: [hp.x, hp.y - 0.2, hp.z], w: 8, h: 5.4, yaw: 180, pitch: 10 })
      }
    } else if (fyoRide.root.visible) followView(views.fyodor, fyoRide, 1.8, 1.3, 0.4)
    if (bruns.root.visible && fyo.root.visible) pairView(views.pair, bruns, fyo, 3.2, 12, 8)
    {
      // трое на веранде: середина и размах — по видимым куклам
      let n = 0
      let x0 = 1e9
      let x1 = -1e9
      let z0 = 1e9
      let z1 = -1e9
      let cy = 0
      for (const d of [bruns, fyo, musik]) {
        if (!d.root.visible) continue
        d.head.getWorldPosition(hp)
        x0 = Math.min(x0, hp.x)
        x1 = Math.max(x1, hp.x)
        z0 = Math.min(z0, hp.z)
        z1 = Math.max(z1, hp.z)
        cy += hp.y
        n++
      }
      if (n >= 2) {
        const span = Math.max(x1 - x0, z1 - z0)
        views.trio.at = [(x0 + x1) / 2, cy / n - 0.35, (z0 + z1) / 2]
        views.trio.w = Math.max(3.4, span + 2.2)
        views.trio.h = views.trio.w * 0.74
        // столб перголы не должен встать между камерой и тремя
        const at = views.trio.at
        const clear = (y: number) =>
          PERGOLA.xs.every((px) => {
            const dx = Math.sin(y * D2R)
            const dz = Math.cos(y * D2R)
            const bx = px - at[0]
            const bz = PERGOLA.z - at[2]
            const along = bx * dx + bz * dz
            return !(along > 0.2 && along < 14 && Math.abs(bx * dz - bz * dx) < 0.6)
          })
        views.trio.yaw = [40, 18, 62, 0].find(clear) ?? 40
        views.trio.pitch = 10
      }
    }
    if (fyo.root.visible && (fSt === 'rejoice' || fSt === 'money')) {
      fyo.torso.getWorldPosition(hq)
      views.axe.at = [hq.x, hq.y + 0.05, hq.z]
      views.axe.yaw = fyo.v.turn - 30
    }
    if (fSt === 'gate') pairView(views.gate, musik, fyo, 8, 8, 8)
    // фургон: вид следует за ним, когда он уезжает
    if (vanMove) views.depart.at = [V.root.position.x + 1.2, 1.6, VAN_AT.z]
    // гусиная ножка: «window» — лицо в окне
    void hq
  })
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  // полдень на Зеленом Мысу: высокое солнце, влажная дымка
  day: {
    sky: ['#6e90ac', '#b9c8c8', '#e8e0c8'],
    sun: { dir: [-0.2, 0.94, 0.28], color: '#fff0d4', power: 3.0 },
    hemi: { sky: '#d6dcd4', ground: '#5a5038', power: 1.2 },
    fog: { color: '#d8d8c8', density: 0.0017 },
    exposure: 1.2,
    sat: 0.5,
    disc: { pos: [60, 300, 120], r: 7, color: '#fff4dc', glow: 0.3 },
    vignette: 0.42,
  },
  // к вечеру осады: солнце над морем, длинные тени к горе
  evening: {
    sky: ['#56708a', '#c0b8a4', '#f0c890'],
    sun: { dir: [0.25, 0.34, 0.9], color: '#ffd4a0', power: 2.6 },
    hemi: { sky: '#cfcabc', ground: '#4e4232', power: 1.1 },
    fog: { color: '#e0cca8', density: 0.0022 },
    exposure: 1.26,
    sat: 0.5,
    disc: { pos: [60, 40, 300], r: 8, color: '#ffe0b0', glow: 0.6 },
    vignette: 0.46,
  },
  // «В наступившей тьме…»; «В заливе барахтались звезды»
  night: {
    sky: ['#060c18', '#111d30', '#26364a'],
    sun: { dir: [0.3, 0.6, 0.7], color: '#a8bcd8', power: 0.9 },
    hemi: { sky: '#3e5070', ground: '#16181c', power: 1.3 },
    fog: { color: '#121a26', density: 0.003 },
    exposure: 1.95,
    sat: 0.36,
    stars: 1,
    lit: true,
    ink: '#04070a',
    paper: '#d8dce0',
    vignette: 0.64,
  },
  // шторм: «Погода была сумрачная. С турецкой границы ветер нагонял тучи»
  storm: {
    sky: ['#2c3230', '#5e6662', '#8a8e84'],
    sun: { dir: [0.5, 0.55, 0.65], color: '#c8ccc0', power: 1.0 },
    hemi: { sky: '#9aa29a', ground: '#3a3a32', power: 1.5 },
    fog: { color: '#7a807a', density: 0.004 },
    exposure: 1.3,
    sat: 0.32,
    clouds: { color: '#4a504a', opacity: 0.85 },
    vignette: 0.6,
  },
}

const views: Record<string, View3D> = {
  wide: { at: [-1.5, 2.6, -1.5], w: 25, h: 15, pitch: 9 },
  nape: { at: [BR_SEAT.x, Y + 1.25, BR_SEAT.z], w: 1.5, h: 1.15, yaw: -160, pitch: 30 },
  chair: { at: [BR_SEAT.x, Y + 0.72, BR_SEAT.z], w: 1.8, h: 1.4, yaw: -118, pitch: 14 },
  dacha: { at: [4.6, 3.8, -3.0], w: 17, h: 10.5, yaw: -8, pitch: 6 },
  flora: { at: [-6.6, 1.7, 1.4], w: 7.5, h: 5.2, yaw: -22, pitch: 10 },
  cactus: { at: [-6.1, 0.85, 3.4], w: 2.6, h: 1.9, yaw: 18, pitch: 14 },
  dracaena: { at: [-2.0, 2.6, 5.3], w: 4.2, h: 3.6, yaw: -8, pitch: 4 },
  banana: { at: [-8.0, 2.0, 0.4], w: 4.2, h: 3.2, yaw: 62, pitch: 10 },
  roses: { at: [BR_SEAT.x + 0.1, Y + 0.45, BR_SEAT.z + 0.9], w: 2.4, h: 1.7, yaw: 24, pitch: 26 },
  // «перламутровая бухта, далекий мысик Батума» — так, как видит её Брунс поверх сада (камера — на высоте балкона)
  bay: { at: [67.1, -21.4, 126.4], w: 90, h: 70, yaw: -150, pitch: 10 },
  goose: { at: [TABLE.x + 0.05, Y + TABLE.h + 0.25, TABLE.z], w: 1.5, h: 1.05, yaw: 0, pitch: 24 },
  room: { at: [DOOR_L.x, Y + 1.45, -3.6], w: 3.4, h: 2.9, pitch: 3 },
  bamboo: { at: [-12.2, 2.4, 4.6], w: 9, h: 6, yaw: -16, pitch: 6 },
  pair: { at: [-3.9, 1.0, 3.4], w: 3.4, h: 2.5, yaw: 12, pitch: 8 },
  gravel: { at: [-3.9, 0.45, 4.3], w: 2.2, h: 1.6, yaw: 28, pitch: 20 },
  corner: { at: [CORNER.x - 0.25, Y + 0.85, CORNER.z + 0.2], w: 2.8, h: 2.1, yaw: 0, pitch: 8 },
  jacket: { at: [CORNER.x - 0.15, Y + 0.62, CORNER.z + 0.2], w: 1.2, h: 0.9, yaw: 10, pitch: 24 },
  trio: { at: [-3.3, Y + 0.95, -1.9], w: 4.4, h: 3.2, yaw: 30, pitch: 8 },
  araucaria: { at: [ARAU.x + 0.4, Y + 1.2, ARAU.z + 0.4], w: 3.2, h: 2.8, yaw: 36, pitch: 8 },
  vase: { at: [VASE.x + 0.3, Y + 1.15, VASE.z - 0.25], w: 3.0, h: 2.6, yaw: 90, pitch: 6 },
  palm: { at: [-7.0, 2.0, 1.8], w: 6.2, h: 5.2, yaw: -35, pitch: 6 },
  dine: { at: [TABLE.x, Y + 1.35, -7.3], w: 3.8, h: 2.7, pitch: 6 },
  window: { at: [BACKWIN.x - 0.3, Y + 1.55, -8.6], w: 2.4, h: 1.75, pitch: 4 },
  crypto: { at: [-12.6, 2.6, -6.6], w: 9, h: 6.4, yaw: -10, pitch: 6 },
  mandarins: { at: [16.2, 1.6, -1.0], w: 8, h: 5.4, yaw: 12, pitch: 8 },
  yard: { at: [5, 1.6, -14], w: 12, h: 7.5, yaw: 180, pitch: 12 },
  botsad: { at: [-23, 2.2, -19.5], w: 8, h: 5.6, yaw: 75, pitch: 8 },
  evening: { at: [BR_SEAT.x + 0.5, Y + 1.0, BR_SEAT.z - 0.2], w: 3.4, h: 2.5, yaw: 16, pitch: 8 },
  sky: { at: [PALM_HUG.x, PALM_HUG.y + 1.6, PALM_HUG.z], w: 4.2, h: 3.8, yaw: 127, pitch: -18 },
  dumbasov: { at: [DUMB.x - 3, 3.4, DUMB.z + 3], w: 17, h: 10, yaw: -14, pitch: 6 },
  shout: { at: [0.6, Y + 1.3, 1.4], w: 3.2, h: 2.4, yaw: -36, pitch: 4 },
  stars: { at: [67.1, -21.4, 126.4], w: 90, h: 70, yaw: -150, pitch: 10 },
  fireflies: { at: [-8, 1.3, LANE_Z - 0.3], w: 3.0, h: 2.2, yaw: 10, pitch: 6 },
  gate: { at: [3, 1.4, 6.5], w: 10, h: 6.4, yaw: 6, pitch: 8 },
  van: { at: [VAN_AT.x - 1, 1.6, VAN_AT.z - 1.5], w: 11, h: 6.4, yaw: 10, pitch: 8 },
  load: { at: [VAN_AT.x - 2.4, 1.4, VAN_AT.z - 0.6], w: 4.6, h: 3.2, yaw: -30, pitch: 12 },
  rep: { at: [5.5, 0.62, 7.9], w: 1.2, h: 0.95, yaw: 160, pitch: 24 },
  axe: { at: [-1.2, Y + 0.95, 0.35], w: 1.0, h: 0.8, yaw: 10, pitch: 6 },
  money: { at: [-0.9, Y + 1.15, -0.5], w: 3.2, h: 2.3, yaw: -10, pitch: 6 },
  depart: { at: [VAN_AT.x + 1.2, 1.6, VAN_AT.z], w: 10, h: 6, yaw: 8, pitch: 6 },
  // говорящие — пересчитываются каждый кадр
  bruns: { at: [BR_SEAT.x, Y + 1.1, BR_SEAT.z], w: 1.7, h: 1.3 },
  musik: { at: [DOOR_L.x, Y + 1.4, -4.3], w: 1.6, h: 1.2 },
  fyodor: { at: [-11.4, 1.5, 5.2], w: 1.7, h: 1.3 },
}

export const dacha3d: Scene3D = {
  id: 'dacha',
  title: 'Дача инженера Брунса',
  fov: 30,
  shadow: { center: [-3, 1, -1], size: 17 },
  cast: [BRUNS, MUSIK, FYODOR_RAGGED, ADZHAR],
  beasts: VAN_HORSES,
  defaultTime: 'day',
  times,
  liveViews: true,
  build(k) {
    const H = house(k)
    const I = interior(k)
    terrace(k)
    const G = garden(k)
    people(k, dacha3d.views, H, I, G)
    // лунный свет над левым краем веранды — ночью (араукария, бамбук, отец Федор «с неба»)
    const moon = new THREE.PointLight(new THREE.Color('#9cb4dc'), 0, 20, 1.1)
    moon.position.set(-8, 9.5, 0)
    k.root.add(moon)
    k.timed.push((time) => (moon.intensity = time === 'night' ? 16 : 0))
    // мягкая подсветка спереди
    const fill = new THREE.PointLight(new THREE.Color('#fff0dc'), 1.2, 40, 1.1)
    fill.position.set(-3, 6, 14)
    k.root.add(fill)
    k.timed.push((time) => {
      fill.intensity = time === 'night' ? 0.5 : time === 'storm' ? 1.4 : 1.1
      fill.color.set(time === 'night' ? '#a8b8d8' : '#fff0dc')
    })
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(dacha3d.hotspots)) k.ball(0.05, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
  },
  views,
  hotspots: {
    chair: [BR_SEAT.x - 0.1, Y + 0.95, BR_SEAT.z - 0.25],
    cactus: [-6.1, 0.8, 3.4],
    dracaena: [-2.0, 3.3, 5.3],
    banana: [-9.2, 2.8, 0.6],
    roses: [BR_SEAT.x + 0.15, Y + 0.05, BR_SEAT.z + 0.45],
    bay: [-3.0, Y + 1.2, 2.9],
    goose: [TABLE.x + 0.05, Y + TABLE.h + 0.2, TABLE.z],
    jacket: [CORNER.x + 0.05, Y + 0.6, CORNER.z + 0.2],
    araucaria: [ARAU.x, Y + 1.4, ARAU.z],
    rep: [5.5, 0.7, 7.85],
    axe: [4.05, 0.95, 6.05],
  },
}
