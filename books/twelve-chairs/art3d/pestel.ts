// Пароход «Пестель» и сон Ипполита Матвеевича — в объёме (глава XXXIX «Землетрясение»).
// «Были куплены билеты в Батум и заказаны места во втором классе парохода «Пестель»»; «В ночь с десятого на
// одиннадцатое сентября, когда «Пестель», не заходя в Анапу из-за шторма, повернул в открытое море и взял курс прямо
// на Ялту, Ипполиту Матвеевичу приснился сон»; «Ему снилось, что он в адмиральском костюме стоял на балконе своего
// старгородского дома и знал, что стоящая внизу толпа ждет от него чего-то. Большой подъемный кран опустил к его ногам
// свинью в черных яблочках. Пришел дворник Тихон в пиджачном костюме и, ухватив свинью за задние ноги, сказал…»;
// «В руках Ипполита Матвеевича очутился кинжал. Им он ударил свинью в бок, и из большой широкой раны посыпались
// и заскакали по цементу брильянты»; «Ипполит Матвеевич проснулся от удара волны об иллюминатор»; «К Ялте подошли
// в штилевую погоду, в изнуряющее солнечное утро. Оправившийся от морской болезни предводитель красовался на носу,
// возле колокола, украшенного литой славянской вязью».
//
// Зритель смотрит из +Z в −Z. Три участка вдоль X (тени — за видом):
//   A. Море (x ≈ 0): пароход — чёрный корпус с иллюминаторами, белая надстройка с рубкой, труба, две мачты; нос — к −Z.
//      На полубаке — колокол на кованой стойке (литая вязь по поясу), брашпиль. Ночью — шторм: валы, пароход качает,
//      брызги; утром — штиль, впереди Ялта: горы, белые домики, кипарисы.
//   B. Каюта второго класса (x ≈ 420, в стороне от моря), в разрезе: две койки одна над другой, круглый иллюминатор в медной оправе,
//      столик, лампа на цепочке. Киса спит внизу, Остап — наверху.
//   C. Сон (x ≈ 520): цементная площадь перед старгородским домом Воробьяниновых, балкон над дубовой дверью; внизу —
//      толпа; справа — большой подъёмный кран; свинья в чёрных яблочках, Тихон, кинжал, брильянты по цементу.
//
// Время: night (шторм, каюта) · dream (сон) · morning (Ялта).
// Флаги:
//   storm = 1 — шторм (без него — штиль)
//   cabin = sleep (спят) | wake (Киса проснулся — сел на койке)
//   dream = balcony | crane (кран опускает свинью) | tikhon (Тихон держит свинью за задние ноги) | dagger (в руке
//           кинжал) | stab (удар — из раны сыплются брильянты) | jewels (брильянты скачут всё громче)
//   bow = ipp — Киса на носу у колокола, Остап — у борта
// Эффекты: wave — удар волны об иллюминатор; jewels — брильянты подпрыгивают громче.
// Виды: A — wide, storm, ship, approach, bow, bell, yalta · B — cabin, sleep, porthole · C — dream, house, balcony,
//   crowd, crane, pig, tikhon, dagger, jewels; говорящие ipp, ostap, tikhon — за куклой (liveViews).
// Предметы: bell (колокол со славянской вязью), pig (свинья в чёрных яблочках).
// (Разработка: ?hotdbg — красные бусины на местах меток.)

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Arm, type Doll, type Pose } from '../../../src/stage3d/doll'
import type { Flags, Kit, V3 } from '../../../src/stage3d/kit'
import { canvasTex, plaster, signTex, speckle, stains } from '../../../src/stage3d/textures'
import { IPPOLIT_WHITE, OSTAP_GREY, SAILOR, STARUKHI, TIKHON_SUIT, TOWNSMAN, TOWNSWOMAN } from './cast/ch39'
import { ridge, ridgeTex } from './parts/caucasus'
import { jewelMats } from './parts/jewels'
import { glintSprite, rod } from './parts/shapes'
import { lieGroup } from './parts/summer'
import { Cue, clamp, inHand } from './parts/town'
import { addStains } from './parts/winestains'

const INK = '#1c1915'
const PAPER = '#efe6d0'
const D2R = Math.PI / 180

// ───────────── участки ─────────────

const XA = 0
const XB = 420
const XC = 520
/** Пароход: нос — к −Z; палуба y = DECK; полубак (выше) — от носа до FORE_Z. */
const DECK = 3.2
const FORE = 4.4
const BOW_Z = -27
const STERN_Z = 26
const FORE_Z = -17
const BELL: V3 = [XA + 0.9, FORE, -23.2]
/** Каюта (B): пол y = 0, задняя стена (с иллюминатором) — z0. */
const CAB = { x0: XB - 2.2, x1: XB + 2.2, z0: -2.0, z1: 1.2, h: 2.3 }
const PORT: V3 = [XB + 0.4, 1.45, CAB.z0 + 0.06]
/** Сон (C): фасад дома — z = HOUSE_Z, балкон — над дверью; кран — справа. */
const HOUSE_Z = -8
const BALC = { x: XC, y: 4.2, z: HOUSE_Z + 1.0 }
const CRANE_X = XC + 9

const STAND: Pose = { legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], sit: false, lean: 0, twist: 0, bow: 0, head: [0, 0, 0], armL: ARMS.down, armR: ARMS.down }
const SITP = (seat: number, more: Pose = {}): Pose => ({ ...STAND, sit: true, seat, armL: ARMS.lap, armR: ARMS.lap, ...more })
const HIP: Arm = [-15, 45, 100, -90]
const STAB: Arm = [110, -20, 40, -10]

// ───────────── фактуры ─────────────

/** Пояс колокола — «литая славянская вязь»: высокие сплетённые буквы. */
function viazTex(): THREE.CanvasTexture {
  return canvasTex('pestel-viaz', 512, 96, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#8a6a2a'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#e8c870'
    ctx.font = `700 64px 'Old Standard TT', Georgia, serif`
    ctx.textBaseline = 'middle'
    const text = 'ПЕСТЕЛЬ · ПЕСТЕЛЬ ·'
    ctx.save()
    ctx.translate(10, h / 2 + 4)
    ctx.scale(0.62, 1.45)
    ctx.fillText(text, 0, 0)
    ctx.restore()
    // вязь: сплетающие петли и выносные штрихи
    ctx.strokeStyle = '#e8c870'
    ctx.lineWidth = 2
    for (let x = 18; x < w; x += 22) {
      ctx.beginPath()
      ctx.moveTo(x, 8)
      ctx.quadraticCurveTo(x + 11, -4 + rnd() * 6, x + 22, 8)
      ctx.stroke()
    }
    ctx.fillRect(0, 2, w, 3)
    ctx.fillRect(0, h - 5, w, 3)
    speckle(ctx, w, h, rnd, 600, 0.12)
  })
}

/** Цемент площади во сне: серые плиты со швами. */
function cementTex(): THREE.CanvasTexture {
  return canvasTex('pestel-cement', 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#b8b4aa'
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 14, 0.12, 0.5)
    ctx.strokeStyle = 'rgba(70,66,60,0.6)'
    ctx.lineWidth = 2
    for (let i = 0; i <= 4; i++) {
      ctx.beginPath()
      ctx.moveTo((i * w) / 4, 0)
      ctx.lineTo((i * w) / 4, h)
      ctx.moveTo(0, (i * h) / 4)
      ctx.lineTo(w, (i * h) / 4)
      ctx.stroke()
    }
    speckle(ctx, w, h, rnd, 4000, 0.08)
  })
}

/** Морская вода: тёмная зыбь с бликами. */
function seaTex(): THREE.CanvasTexture {
  return canvasTex('pestel-sea', 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#4a5c66'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 900; i++) {
      const x = rnd() * w
      const y = rnd() * h
      ctx.strokeStyle = rnd() < 0.5 ? 'rgba(200,214,220,0.22)' : 'rgba(20,30,36,0.25)'
      ctx.lineWidth = 1 + rnd() * 2
      ctx.beginPath()
      ctx.moveTo(x, y)
      ctx.lineTo(x + 6 + rnd() * 18, y + (rnd() - 0.5) * 2)
      ctx.stroke()
    }
    speckle(ctx, w, h, rnd, 2000, 0.06)
  })
}

// ───────────── A. море и пароход ─────────────

interface Sea {
  mesh: THREE.Mesh
  base: Float32Array
  run(t: number, amp: number): void
}

/** Море: сетка, по которой бегут валы (amp — высота волны, м). */
function sea(k: Kit, x: number, z: number, size: number, seg: number): Sea {
  const geo = new THREE.PlaneGeometry(size, size, seg, seg)
  geo.rotateX(-Math.PI / 2)
  const pos = geo.attributes.position as THREE.BufferAttribute
  const base = new Float32Array(pos.array as Float32Array)
  const map = seaTex().clone()
  map.wrapS = map.wrapT = THREE.RepeatWrapping
  map.repeat.set(size / 16, size / 16)
  map.needsUpdate = true
  const mesh = new THREE.Mesh(geo, k.mat('#ffffff', { map, rough: 0.35, metal: 0.15 }))
  mesh.position.set(x, 0, z)
  mesh.receiveShadow = true
  k.root.add(mesh)
  let lastAmp = -1
  return {
    mesh,
    base,
    run(t: number, amp: number) {
      if (amp === 0 && lastAmp === 0) return
      lastAmp = amp
      for (let i = 0; i < pos.count; i++) {
        const bx = base[i * 3]
        const bz = base[i * 3 + 2]
        const y = amp * (Math.sin(bx * 0.11 + t * 1.1) * 0.6 + Math.sin(bz * 0.17 - t * 1.5 + bx * 0.05) * 0.5 + Math.sin((bx + bz) * 0.31 + t * 2.3) * 0.18) + Math.sin(bx * 0.4 + bz * 0.3 + t) * 0.04
        pos.setY(i, y)
      }
      pos.needsUpdate = true
      geo.computeVertexNormals()
    },
  }
}

interface Ship {
  root: THREE.Group
  bellTongue: THREE.Object3D
  spray: THREE.Sprite[]
}

/** Морской пароход «Пестель»: корпус, полубак с колоколом, надстройка с рубкой, труба, мачты. Нос — к −Z. */
function ship(k: Kit): Ship {
  const root = k.group(XA, 0, 0)
  const g = k.group(0, 0, 0, { parent: root })
  const black = k.mat('#1c1a1a', { rough: 0.55 })
  const red = k.mat('#7a2a22', { rough: 0.7 })
  const white = k.mat('#e8e4d8', { rough: 0.6 })
  const deck = k.mat('#9a8466', { rough: 0.9 })
  const W = 8.6
  // корпус: заострённый нос, скруглённая корма; ниже ватерлинии — суриком
  const hull: [number, number][] = []
  for (let i = 0; i <= 12; i++) {
    const t = i / 12
    hull.push([Math.sin(t * Math.PI * 0.5) * (W / 2), BOW_Z + t * 10])
  }
  hull.push([W / 2, STERN_Z - 3])
  for (let i = 0; i <= 8; i++) {
    const a = (i / 8) * Math.PI * 0.5
    hull.push([Math.cos(a) * (W / 2), STERN_Z - 3 + Math.sin(a) * 3])
  }
  const outline = [...hull.map(([x, z]) => [x, z] as [number, number]), ...hull.slice().reverse().map(([x, z]) => [-x, z] as [number, number])]
  const shape = new THREE.Shape(outline.map(([x, z]) => new THREE.Vector2(x, -z)))
  const hullGeo = new THREE.ExtrudeGeometry(shape, { depth: DECK + 2.2, bevelEnabled: false })
  hullGeo.rotateX(-Math.PI / 2)
  hullGeo.translate(0, -2.2, 0)
  const hm = new THREE.Mesh(hullGeo, black)
  hm.castShadow = true
  g.add(hm)
  const bot = new THREE.Mesh(hullGeo, red)
  bot.scale.set(1.005, 0.3, 1.005)
  bot.position.y = -1.55
  g.add(bot)
  // палуба и полубак
  const deckShape = new THREE.Shape(outline.map(([x, z]) => new THREE.Vector2(x * 0.97, -z * 0.985)))
  const dg = new THREE.ExtrudeGeometry(deckShape, { depth: 0.1, bevelEnabled: false })
  dg.rotateX(-Math.PI / 2)
  const dm = new THREE.Mesh(dg, deck)
  dm.position.y = DECK
  dm.receiveShadow = true
  g.add(dm)
  // полубак: поднятая носовая палуба с фальшбортом
  const foreShape = new THREE.Shape(hull.slice(0, 13).map(([x, z]) => new THREE.Vector2(x, -z)).concat(hull.slice(0, 13).reverse().map(([x, z]) => new THREE.Vector2(-x, -z))))
  const fg = new THREE.ExtrudeGeometry(foreShape, { depth: FORE - DECK, bevelEnabled: false })
  fg.rotateX(-Math.PI / 2)
  const fm = new THREE.Mesh(fg, black)
  fm.position.y = DECK
  fm.castShadow = true
  g.add(fm)
  const fdm = new THREE.Mesh(fg, deck)
  fdm.scale.set(0.95, 0.02, 0.99)
  fdm.position.y = FORE - 0.01
  g.add(fdm)
  k.box(W * 0.9, 1.2, 0.2, black, 0, FORE - 1.2, FORE_Z + 0.1, { parent: g })
  // поручни полубака
  for (const s of [-1, 1]) {
    const pts: V3[] = []
    for (let i = 1; i <= 12; i++) {
      const [x, z] = hull[i]
      pts.push([s * (x - 0.2), FORE + 0.95, z])
    }
    for (let i = 0; i < pts.length - 1; i++) rod(k, pts[i], pts[i + 1], 0.025, white, g, 4)
    for (const p of pts) rod(k, [p[0], FORE, p[2]], p, 0.02, white, g, 4)
  }
  // брашпиль и якорные цепи
  k.box(1.6, 0.6, 0.8, k.mat('#3a3a3a', { rough: 0.5, metal: 0.5 }), 0, FORE, BOW_Z + 5.5, { parent: g })
  // носовая надпись — по обоим бортам
  const name = signTex('pestel-name', 3.2, 0.6, [{ text: 'ПЕСТЕЛЬ', size: 0.42, color: PAPER, serif: true, ls: 0.2 }], { bg: '#1c1a1a', worn: 0.2, pad: 0.04 })
  for (const s of [-1, 1]) {
    const p = k.plane(3.2, 0.6, k.mat('#ffffff', { map: name, rough: 0.7 }), s * 3.62, FORE - 0.7, BOW_Z + 6.2, { parent: g, ry: s * 112 })
    p.castShadow = false
  }
  // иллюминаторы по борту
  const portM = k.mat('#2a3236', { rough: 0.2, metal: 0.4 })
  const lit: THREE.Mesh[] = []
  for (const s of [-1, 1]) for (let z = -12; z < 22; z += 2.2) lit.push(k.cyl(0.18, 0.18, 0.05, portM, s * (W / 2 + 0.01), 1.6, z, { parent: root, rz: 90, seg: 12, cast: false }))
  // надстройка: два яруса, рубка с окнами, крылья мостика
  k.box(6.6, 2.4, 22, white, 0, DECK, 3, { parent: g })
  k.box(7.4, 0.12, 23, deck, 0, DECK + 2.4, 3, { parent: g })
  k.box(5.4, 2.2, 14, white, 0, DECK + 2.52, 5, { parent: g })
  k.box(6.0, 0.12, 14.6, k.mat('#6a6458', { rough: 0.8 }), 0, DECK + 4.72, 5, { parent: g })
  k.box(4.6, 1.8, 3.2, white, 0, DECK + 4.84, -1.4, { parent: g })
  k.box(8.8, 0.12, 1.4, deck, 0, DECK + 4.84, -2.4, { parent: g })
  for (const x of [-1.6, -0.5, 0.6, 1.7]) k.box(0.8, 0.8, 0.05, portM, x, DECK + 5.6, -3.02, { parent: g, cast: false })
  // окна надстройки
  for (const s of [-1, 1]) for (let z = -6.5; z < 13; z += 2) lit.push(k.box(0.05, 0.8, 1.0, portM, s * 3.31, DECK + 1.0, z, { parent: root, cast: false }))
  // топовый огонь на фок-мачте и огни у рубки
  const mastLight = k.ball(0.18, k.glow('#fff2d0'), 0, DECK + 15.2, FORE_Z + 1.5, { parent: root, seg: 8, cast: false })
  k.timed.push((_t, on) => {
    const m = on ? k.glow('#f2c261', 0.95) : portM
    for (const p of lit) p.material = m
    mastLight.visible = on
  })
  // труба: чёрная, с красным поясом и серпом-молотом? — нет: с красной полосой
  k.cyl(0.95, 1.0, 6.5, black, 0, DECK + 4.8, 7, { parent: g, seg: 16 })
  k.cyl(1.02, 1.02, 0.9, k.mat('#b8281c', { rough: 0.6 }), 0, DECK + 9.0, 7, { parent: g, seg: 16 })
  // мачты с реями
  for (const [z, hh] of [[FORE_Z + 1.5, 15], [STERN_Z - 6, 13]] as const) {
    k.cyl(0.14, 0.2, hh, k.mat('#6a5440', { rough: 0.7 }), 0, DECK, z, { parent: g, seg: 8 })
    k.box(5, 0.12, 0.12, k.mat('#6a5440', { rough: 0.7 }), 0, DECK + hh * 0.7, z, { parent: g })
  }
  // шлюпки на шлюпбалках
  for (const s of [-1, 1]) for (const z of [9, 15]) k.ball(0.7, white, s * 3.4, DECK + 3.1, z, { parent: g, scale: [0.9, 0.55, 3.2], seg: 10 })
  k.bake(g)
  // колокол на полубаке: кованая стойка, бронзовый колокол с поясом литой вязи, язык
  const bell = k.group(BELL[0], BELL[1], BELL[2], { parent: root })
  const iron = k.mat('#2a2826', { rough: 0.5, metal: 0.5 })
  for (const s of [-1, 1]) rod(k, [s * 0.45, 0, 0], [s * 0.3, 1.9, 0], 0.035, iron, bell, 5)
  k.box(0.8, 0.08, 0.1, iron, 0, 1.86, 0, { parent: bell })
  const bronze = k.mat('#b88a44', { rough: 0.45, metal: 0.35 })
  k.lathe([[0.02, 0], [0.12, -0.02], [0.17, -0.12], [0.2, -0.32], [0.27, -0.46], [0.3, -0.5]], bronze, 0, 1.85, 0, { parent: bell })
  const band = new THREE.Mesh(new THREE.CylinderGeometry(0.205, 0.235, 0.12, 24, 1, true), k.mat('#ffffff', { map: viazTex(), rough: 0.45, metal: 0.3 }))
  band.position.set(0, 1.85 - 0.3, 0)
  band.scale.set(1.04, 1, 1.04)
  bell.add(band)
  const bellTongue = k.group(0, 1.8, 0, { parent: bell })
  rod(k, [0, 0, 0], [0, -0.42, 0], 0.012, iron, bellTongue, 4)
  k.ball(0.04, iron, 0, -0.44, 0, { parent: bellTongue, seg: 8 })
  // брызги у носа (в шторм)
  const spray: THREE.Sprite[] = []
  for (let i = 0; i < 14; i++) spray.push(k.puff('#dfe6ea', 1.4, 0, -50, BOW_Z, 0.35, root))
  return { root, bellTongue, spray }
}

/** Ялта с моря: горы с обрывами, белые домики по склону, кипарисы. */
function yaltaCoast(k: Kit): THREE.Group {
  const g = k.group()
  g.add(ridge(k, { x: XA, z: -520, w: 1400, d: 200, h: 170, peaks: 6, seed: 71, tile: 110, tops: [[-0.05, 0.4, 0.06]], tex: ridgeTex('pestel-aipetri', { rock: '#7a7468', snow: 0.98, grass: 0.45, tongues: 0 }) }).mesh)
  g.add(ridge(k, { x: XA - 40, z: -330, w: 900, d: 120, h: 40, peaks: 9, seed: 73, tile: 60, tex: ridgeTex('pestel-hills', { rock: '#5e6448', snow: 0.99, grass: 0.9, tongues: 0 }) }).mesh)
  const wall = k.tex(plaster('#ece6d6', { worn: 0.3, key: 'pestel-town' }), [3, 3], { rough: 0.9 })
  const roofM = k.mat('#a8644a', { rough: 0.8 })
  const town = k.group(0, 0, 0, { parent: g })
  for (let i = 0; i < 34; i++) {
    const x = XA - 120 + ((i * 47) % 240)
    const z = -262 - ((i * 13) % 26)
    const y = ((i * 7) % 5) * 3 + (z + 262) * -0.4
    const w = 5 + (i % 3) * 2
    k.box(w, 4 + (i % 2) * 3, 5, wall, x, y - 1, z, { parent: town })
    k.box(w + 0.6, 0.4, 5.6, roofM, x, y + 3 + (i % 2) * 3, z, { parent: town })
  }
  // кипарисы
  const cyp = k.mat('#2e3a26', { rough: 1 })
  for (let i = 0; i < 26; i++) {
    const c = new THREE.Mesh(new THREE.ConeGeometry(1.2, 11, 7), cyp)
    c.position.set(XA - 130 + ((i * 53) % 260), 4 + (i % 4) * 2, -255 - ((i * 17) % 30))
    town.add(c)
  }
  k.bake(town)
  // берег
  k.plane(1400, 130, k.mat('#8a8470', { rough: 1 }), XA, 0.2, -290, { rx: -90, parent: g })
  return g
}

// ───────────── B. каюта ─────────────

interface Cabin {
  lamp: THREE.Group
  splash: THREE.Sprite[]
  light: THREE.PointLight
  room: THREE.Group
  /** Ось крена каюты — посреди каюты (а не в начале координат, иначе удар волны уносит её на десятки метров). */
  pivot: THREE.Group
}

function cabin(k: Kit): Cabin {
  const pivot = k.group(XB, 1.2, (CAB.z0 + CAB.z1) / 2)
  const room = k.group(-XB, -1.2, -(CAB.z0 + CAB.z1) / 2, { parent: pivot })
  const g = k.group(0, 0, 0, { parent: room })
  const { x0, x1, z0, z1, h } = CAB
  const panel = k.mat('#7a4e30', { rough: 0.6 })
  const panelL = k.mat('#9a6a44', { rough: 0.6 })
  const floor = k.mat('#5a4a3a', { rough: 0.8 })
  k.box(x1 - x0, 0.1, z1 - z0, floor, XB, -0.1, (z0 + z1) / 2, { parent: g })
  // задняя стена с круглым иллюминатором
  const hole: [number, number][] = []
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2
    hole.push([PORT[0] - x0 + Math.cos(a) * 0.26, PORT[1] + Math.sin(a) * 0.26])
  }
  k.extrude([[0, 0], [x1 - x0, 0], [x1 - x0, h], [0, h]], 0.12, panel, x0, 0, z0, { parent: g, holes: [hole] })
  for (const x of [x0 - 0.06, x1 + 0.06]) k.box(0.12, h, z1 - z0, panel, x, 0, (z0 + z1) / 2, { parent: g })
  k.box(x1 - x0 + 0.24, 0.1, z1 - z0, k.mat('#e8e0cc', { rough: 0.8 }), XB, h, (z0 + z1) / 2, { parent: g })
  // филёнки по стенам
  for (let x = x0 + 0.5; x < x1 - 0.3; x += 0.9) k.box(0.7, 0.9, 0.02, panelL, x + 0.1, 0.15, z0 + 0.02, { parent: g, cast: false })
  // медная оправа иллюминатора
  const brass = k.mat('#c9a24a', { rough: 0.3, metal: 0.85 })
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.04, 8, 28), brass)
  ring.position.set(PORT[0], PORT[1], z0 + 0.04)
  g.add(ring)
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2
    k.ball(0.018, brass, PORT[0] + Math.cos(a) * 0.34, PORT[1] + Math.sin(a) * 0.34, z0 + 0.03, { parent: g, seg: 6, cast: false })
  }
  // койки: нижняя и верхняя, с бортиками
  const wood = k.mat('#6a4428', { rough: 0.6 })
  const sheet = k.mat('#ece6d6', { rough: 0.9 })
  for (const y of [0.42, 1.42]) {
    k.box(1.9, 0.12, 0.8, wood, XB - 0.9, y, z0 + 0.42, { parent: g })
    k.box(1.85, 0.1, 0.72, sheet, XB - 0.9, y + 0.12, z0 + 0.42, { parent: g })
    k.box(1.9, 0.18, 0.05, wood, XB - 0.9, y + 0.12, z0 + 0.82, { parent: g })
  }
  k.box(0.06, 1.9, 0.06, wood, XB + 0.07, 0, z0 + 0.82, { parent: g })
  // столик под иллюминатором, графин
  k.box(0.6, 0.05, 0.4, wood, PORT[0], 0.7, z0 + 0.24, { parent: g })
  k.box(0.05, 0.7, 0.05, wood, PORT[0], 0, z0 + 0.4, { parent: g })
  k.lathe([[0.02, 0], [0.07, 0.02], [0.08, 0.12], [0.03, 0.22], [0.035, 0.27]], k.mat('#b8c8c8', { rough: 0.1, metal: 0.2, transparent: true, opacity: 0.6 }), PORT[0] + 0.12, 0.75, z0 + 0.22, { parent: room })
  k.bake(g)
  // за иллюминатором — ночное море
  k.plane(1.2, 1.2, k.glow('#141e26'), PORT[0], PORT[1], z0 - 0.2, { parent: room })
  // лампа на цепочке
  const lamp = k.group(XB + 0.2, h - 0.02, (z0 + z1) / 2, { parent: room })
  rod(k, [0, 0, 0], [0, -0.32, 0], 0.006, brass, lamp, 4)
  k.cyl(0.08, 0.12, 0.16, brass, 0, -0.48, 0, { parent: lamp, seg: 10 })
  k.ball(0.06, k.glow('#ffe2a8'), 0, -0.46, 0, { parent: lamp, seg: 8, cast: false })
  const light = new THREE.PointLight(new THREE.Color('#ffd49a'), 5, 6, 1.4)
  light.position.set(0, -0.6, 0)
  lamp.add(light)
  // удар волны: брызги по стеклу
  const splash: THREE.Sprite[] = []
  for (let i = 0; i < 6; i++) splash.push(k.puff('#dfe8ec', 0.5, PORT[0], PORT[1], z0 - 0.05, 0, room))
  return { lamp, splash, light, room, pivot }
}

// ───────────── C. сон ─────────────

interface Dream {
  hook: THREE.Group
  pig: THREE.Group
  cable: THREE.Mesh
  jewels: THREE.InstancedMesh
  glints: THREE.Sprite[]
  dagger: THREE.Group
}

/** Свинья «в черных яблочках»: розовая туша, пятачок, уши, хвостик, чёрные пятна. Голова — к +X. */
function pig(k: Kit): THREE.Group {
  const g = k.group(0, 0, 0)
  const pink = k.mat('#e2a494', { rough: 0.7 })
  const dark = k.mat('#1c1616', { rough: 0.7 })
  k.ball(0.42, pink, 0, 0.55, 0, { parent: g, scale: [1.5, 0.95, 1], seg: 16 })
  k.ball(0.25, pink, 0.62, 0.62, 0, { parent: g, scale: [1, 0.95, 0.95], seg: 12 })
  k.cyl(0.11, 0.11, 0.08, k.mat('#c87a6a', { rough: 0.6 }), 0.86, 0.6, 0, { parent: g, rz: 90, seg: 12 })
  for (const s of [-1, 1]) {
    const ear = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.16, 6), pink)
    ear.position.set(0.58, 0.84, s * 0.12)
    ear.rotation.set(s * 0.4, 0, -0.5)
    g.add(ear)
  }
  for (const [dx, dz] of [[-0.35, -0.18], [-0.35, 0.18], [0.35, -0.18], [0.35, 0.18]]) k.cyl(0.06, 0.05, 0.34, pink, dx, 0, dz, { parent: g, seg: 8 })
  const tail = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.015, 5, 12, Math.PI * 1.6), pink)
  tail.position.set(-0.66, 0.7, 0)
  tail.rotation.y = Math.PI / 2
  g.add(tail)
  // чёрные «яблочки»
  for (let i = 0; i < 14; i++) {
    const a = i * 2.3
    const y = 0.55 + Math.sin(i * 1.7) * 0.28
    const x = Math.cos(a) * 0.5
    const zz = Math.sin(a) * 0.36
    const r = Math.hypot(x / 1.5, (y - 0.55) / 0.95, zz)
    const sc = 0.42 / Math.max(0.3, r)
    k.ball(0.06 + (i % 3) * 0.02, dark, x * sc * 0.98, 0.55 + (y - 0.55) * sc * 0.98, zz * sc * 0.98, { parent: g, scale: [1, 1, 0.4], seg: 8, cast: false })
  }
  return g
}

function dream(k: Kit): Dream {
  const g = k.group()
  // цементная площадь
  k.plane(80, 50, k.texN(cementTex(), 80 / 4, 50 / 4, { rough: 0.85 }), XC, 0, 4, { rx: -90, receive: true, parent: g })
  // старгородский дом Воробьяниновых: штукатурка, пилястры, высокие окна, дубовая дверь, балкон над ней
  const wall = k.tex(plaster('#d8c8a6', { worn: 0.4, key: 'pestel-house' }), [3, 3], { rough: 0.9 })
  const trim = k.mat('#efe6d0', { rough: 0.8 })
  const W = 22
  k.box(W, 9, 10, wall, XC, 0, HOUSE_Z - 5, { parent: g })
  k.box(W + 0.6, 0.5, 0.8, trim, XC, 9, HOUSE_Z + 0.1, { parent: g })
  k.box(W + 0.4, 0.25, 0.3, trim, XC, 4.0, HOUSE_Z + 0.1, { parent: g })
  for (let i = 0; i < 6; i++) {
    const x = XC - W / 2 + 1.8 + i * ((W - 3.6) / 5)
    if (Math.abs(x - XC) < 1.6) continue
    for (const [y, hh] of [[0.9, 2.4], [4.8, 2.8]] as const) {
      k.box(1.3, hh, 0.06, k.mat('#24282a', { rough: 0.3, metal: 0.3 }), x, y, HOUSE_Z + 0.03, { parent: g, cast: false })
      k.box(1.6, 0.16, 0.2, trim, x, y + hh, HOUSE_Z + 0.08, { parent: g })
    }
    // пилястра — между окнами, но не поперёк двери и балконной двери
    if (Math.abs(x + 1.55 - XC) > 1.3) k.box(0.4, 9, 0.2, trim, x + 1.55, 0, HOUSE_Z + 0.06, { parent: g })
  }
  k.box(1.8, 3.2, 0.1, k.mat('#5a3a22', { rough: 0.6 }), XC, 0, HOUSE_Z + 0.05, { parent: g })
  // балконная дверь
  k.box(1.4, 2.8, 0.06, k.mat('#3a2a20', { rough: 0.6 }), XC, BALC.y + 0.1, HOUSE_Z + 0.03, { parent: g, cast: false })
  // балкон: плита на консолях, кованая решётка
  k.box(4.4, 0.22, 2.0, trim, XC, BALC.y - 0.2, HOUSE_Z + 1.0, { parent: g })
  const iron = k.mat('#24211e', { rough: 0.5, metal: 0.4 })
  for (const s of [-1, 1]) k.box(0.3, 0.9, 1.8, trim, XC + s * 1.6, BALC.y - 1.1, HOUSE_Z + 0.9, { parent: g })
  k.box(4.4, 0.06, 0.06, iron, XC, BALC.y + 0.95, HOUSE_Z + 1.98, { parent: g, cast: false })
  for (let x = -2.1; x <= 2.1; x += 0.2) k.box(0.025, 0.95, 0.025, iron, XC + x, BALC.y, HOUSE_Z + 1.98, { parent: g, cast: false })
  for (const s of [-1, 1]) k.box(0.06, 0.06, 2.0, iron, XC + s * 2.18, BALC.y + 0.95, HOUSE_Z + 1.0, { parent: g, cast: false })
  // большой подъёмный кран: решётчатая башня, стрела над балконом, противовес
  const steel = k.mat('#3a3632', { rough: 0.5, metal: 0.5 })
  const tower = k.group(CRANE_X, 0, HOUSE_Z + 3)
  for (const [dx, dz] of [[-0.7, -0.7], [0.7, -0.7], [-0.7, 0.7], [0.7, 0.7]]) k.box(0.14, 16, 0.14, steel, dx, 0, dz, { parent: tower })
  for (let y = 1; y < 16; y += 1.4) {
    rod(k, [-0.7, y, 0.7], [0.7, y + 1.4, 0.7], 0.035, steel, tower, 4)
    rod(k, [0.7, y, -0.7], [0.7, y + 1.4, 0.7], 0.035, steel, tower, 4)
  }
  k.box(1.8, 1.2, 1.8, steel, 0, 16, 0, { parent: tower })
  // стрела к балкону (−X) и противовес (+X)
  k.box(12, 0.5, 0.6, steel, -5.0, 17.2, 0, { parent: tower })
  k.box(4, 0.5, 0.6, steel, 3.2, 17.2, 0, { parent: tower })
  k.box(1.6, 1.4, 1.2, k.mat('#5a5650', { rough: 0.9 }), 4.4, 16, 0, { parent: tower })
  for (let x = -10.6; x < -0.5; x += 1.0) rod(k, [x, 17.2, 0], [x + 0.5, 17.7, 0], 0.03, steel, tower, 4)
  k.bake(tower)
  k.bake(g)
  // крюк и трос — опускают свинью к ногам Ипполита Матвеевича
  const hook = k.group(CRANE_X - 9.0, 8, HOUSE_Z + 3)
  const cable = k.cyl(0.015, 0.015, 1, k.mat('#1c1a18', { rough: 0.5, metal: 0.5 }), 0, 0, 0, { parent: hook, seg: 4, cast: false })
  const hk = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.025, 6, 12, Math.PI * 1.4), steel)
  hk.position.y = -0.1
  hook.add(hk)
  const p = pig(k)
  p.scale.setScalar(0.62)
  // кинжал: клинок, гарда, рукоять
  const dagger = k.group(0, 0, 0)
  const blade = k.mat('#d8dcde', { rough: 0.15, metal: 0.95 })
  k.box(0.035, 0.34, 0.008, blade, 0, -0.38, 0, { parent: dagger })
  k.box(0.1, 0.02, 0.03, k.mat('#c9a24a', { rough: 0.3, metal: 0.85 }), 0, -0.06, 0, { parent: dagger })
  k.cyl(0.018, 0.02, 0.12, k.mat('#2a1e16', { rough: 0.6 }), 0, -0.06, 0, { parent: dagger, seg: 8 })
  // брильянты — копиями одной огранки
  const M = jewelMats(k)
  const geo = new THREE.OctahedronGeometry(0.085, 0)
  geo.scale(1, 0.7, 1)
  const N = 60
  const jewels = new THREE.InstancedMesh(geo, M.stone, N)
  jewels.castShadow = false
  const m4 = new THREE.Matrix4()
  for (let i = 0; i < N; i++) {
    m4.makeTranslation(XC, 0.05, HOUSE_Z + 3)
    jewels.setMatrixAt(i, m4)
  }
  jewels.computeBoundingSphere()
  jewels.boundingSphere!.radius = 20
  k.root.add(jewels)
  jewels.visible = false
  const glints: THREE.Sprite[] = []
  for (let i = 0; i < 12; i++) glints.push(glintSprite(k.root, XC, 0.1, HOUSE_Z + 3, 0.5))
  return { hook, pig: p, cable, jewels, glints, dagger }
}

// ───────────── люди ─────────────

function people(k: Kit, views: Record<string, View3D>, S: Ship, C: Cabin, D: Dream): void {
  let clock = 0
  k.anim((t) => (clock = t))
  const at = (d: Doll, x: number, z: number, turn: number, pose: Pose, y = 0) => {
    d.place(x, z, turn).set({ ...STAND, ...pose })
    d.root.position.y = y
    d.update(clock, 0)
  }
  // на пароходе — в адмиральском и сером; костюмы после недели пьянства — в пятнах
  const ipp = doll(k, IPPOLIT_WHITE, 0, 0, STAND)
  const ostap = doll(k, OSTAP_GREY, 0, 0, STAND)
  k.talker('ipp', ipp)
  k.talker('ostap', ostap)
  addStains(k, ipp, IPPOLIT_WHITE, 'apples').set(true)
  addStains(k, ostap, OSTAP_GREY, 'rainbow').set(true)
  // сон: Киса на балконе — «в адмиральском костюме» (во сне — чистом), Тихон, толпа
  const ippD = doll(k, IPPOLIT_WHITE, 0, 0, STAND)
  k.talker('ipp', ippD)
  const tikhon = doll(k, TIKHON_SUIT, 0, 0, STAND)
  k.talker('tikhon', tikhon)
  const crowdLooks = [STARUKHI[0], TOWNSMAN, STARUKHI[1], TOWNSWOMAN, STARUKHI[2], STARUKHI[3]]
  const crowd = crowdLooks.map((L, i) => doll(k, L, XC - 5 + i * 2, -1 + (i % 2) * 1.2, { ...STAND, turn: 180 }))
  const sailor = doll(k, SAILOR, 0, 0, STAND)
  const beds = [lieGroup(k, XB - 0.02, 0.68, CAB.z0 + 0.42, 90, C.room), lieGroup(k, XB - 0.02, 1.68, CAB.z0 + 0.42, 90, C.room)]
  const daggerHand = inHand(k, ippD, 'R', 0, -0.04, 0.04)
  daggerHand.add(D.dagger)
  // свинья сначала на крюке, потом — на балконе у ног
  const pigHook = k.group(0, -1.3, 0, { parent: D.hook })

  const cueD = new Cue()
  let cabinSt = '-'
  let dreamSt = '-'
  let bowSt = '-'
  let storm = false
  let dT = 0
  let jT = 0
  let loud = 1
  const setCabin = (s: string) => {
    if (s === cabinSt) return
    cabinSt = s
    for (const d of [ipp, ostap]) if (d.root.parent !== k.root) k.root.add(d.root)
    if (s === 'sleep' || s === 'wake') {
      ipp.root.visible = ostap.root.visible = true
      beds[1].add(ostap.root)
      at(ostap, 0, 0, 0, { head: [-20, 0, 0], armL: [20, 30, 120, -60], armR: [10, -10, 20, 0] })
      ostap.life = 0.25
      if (s === 'sleep') {
        beds[0].add(ipp.root)
        at(ipp, 0, 0, 0, { head: [16, 0, 0], armL: [30, 10, 60, -40], armR: [30, -10, 60, -40] })
        ipp.life = 0.3
      } else {
        // «проснулся от удара волны об иллюминатор»: сел на койке, держится за край
        at(ipp, XB - 0.5, CAB.z0 + 0.6, 0, SITP(0.6, { bow: -8, armL: [40, 30, 20, 0], armR: [60, -10, 30, 0], head: [-30, -16, 0] }))
        ipp.life = 1
      }
    }
  }
  const setBow = (s: string) => {
    if (s === bowSt) return
    bowSt = s
    if (s !== 'ipp') return
    for (const d of [ipp, ostap]) if (d.root.parent !== S.root) S.root.add(d.root)
    ipp.root.visible = ostap.root.visible = true
    ipp.life = ostap.life = 1
    // «красовался на носу, возле колокола»
    at(ipp, BELL[0] + 1.0, BELL[2] - 0.5, 160, { bow: -10, armL: HIP, armR: [40, -20, 50, -20], head: [0, -6, 0] }, FORE)
    at(ostap, 2.6, FORE_Z - 2.2, -150, { armL: HIP, armR: HIP, head: [0, -4, 0] }, FORE)
    S.root.add(sailor.root)
    at(sailor, -2.2, FORE_Z - 3.4, 160, { armL: ARMS.back, armR: ARMS.back }, FORE)
  }
  const setDream = (s: string) => {
    if (s === dreamSt) return
    dreamSt = s
    const id = cueD.next()
    dT = 0
    const on = s !== ''
    ippD.root.visible = on
    for (const d of crowd) d.root.visible = on
    tikhon.root.visible = ['tikhon', 'dagger', 'stab', 'jewels'].includes(s)
    D.dagger.visible = ['dagger', 'stab', 'jewels'].includes(s)
    D.jewels.visible = s === 'stab' || s === 'jewels'
    for (const gs of D.glints) gs.visible = D.jewels.visible
    jT = 0
    loud = s === 'jewels' ? 1.6 : 1
    if (!on) return
    at(ippD, BALC.x - 0.3, BALC.z + 0.2, 0, { bow: -8, armL: HIP, armR: ARMS.back, head: [0, 10, 0] }, BALC.y)
    crowd.forEach((d, i) => at(d, XC - 5.5 + i * 2.1, 1.2 + (i % 2) * 1.4, 180 + (i - 2.5) * 6, { head: [0, -24, 0], armL: i % 3 === 0 ? [150, 20, 30, 0] : ARMS.down, armR: ARMS.down }))
    // свинья: на крюке — или на балконе у ног
    if (s === 'balcony') {
      D.pig.visible = false
    } else {
      D.pig.visible = true
      if (s === 'crane') {
        pigHook.add(D.pig)
        D.pig.position.set(-0.1, -0.9, 0)
        D.pig.rotation.set(0, 0, 0.1)
      } else {
        k.root.add(D.pig)
        D.pig.position.set(BALC.x + 0.8, BALC.y + 0.02, BALC.z + 0.25)
        D.pig.rotation.set(0, Math.PI, 0)
      }
    }
    if (tikhon.root.visible) {
      // Тихон держит свинью за задние ноги
      at(tikhon, BALC.x + 1.9, BALC.z + 0.1, -90, { bow: 30, armL: [70, 10, 20, 0], armR: [70, -10, 20, 0], head: [0, 20, 0] }, BALC.y)
    }
    if (D.dagger.visible) ippD.set({ armR: s === 'dagger' ? [70, -20, 50, -10] : STAB, bow: s === 'dagger' ? 0 : 20, turn: 40 })
    void id
  }
  k.flagHooks.push((f: Flags) => {
    storm = f.storm === '1'
    const cab = f.cabin ?? ''
    const bw = f.bow ?? ''
    if (cab) setCabin(cab)
    else {
      cabinSt = '-'
      if (!bw) ipp.root.visible = ostap.root.visible = false
    }
    if (bw) setBow(bw)
    else {
      bowSt = '-'
      sailor.root.visible = false
    }
    if (bw) sailor.root.visible = true
    setDream(f.dream ?? '')
  })

  // удар волны об иллюминатор
  k.fx('wave', 2.4, (p) => {
    C.splash.forEach((s, i) => {
      const q = clamp((p - i * 0.04) * 3, 0, 1)
      s.position.set(PORT[0] + Math.cos(i * 1.1) * q * 0.25, PORT[1] + Math.sin(i * 1.7) * q * 0.2, CAB.z0 - 0.05)
      s.scale.setScalar(0.2 + q * 0.5)
      s.material.opacity = q > 0 ? 0.85 * (1 - p) : 0
    })
    C.pivot.rotation.z = Math.sin(p * Math.PI * 3) * (1 - p) * 0.06
  })
  // брильянты стучат громче
  k.fx('jewels', 3, (p) => {
    loud = 1.6 + p * 0.8
  })

  const hp = new THREE.Vector3()
  const pp = new THREE.Vector3()
  const follow = (view: View3D, d: Doll, w = 1.5, h = 1.15) => {
    d.head.getWorldPosition(hp)
    view.at = [hp.x, hp.y - 0.12, hp.z]
    view.w = w
    view.h = h
    let a = d.v.turn ?? 0
    const par = d.root.parent
    if (par && par !== k.root) a += (par.rotation.y * 180) / Math.PI
    while (a > 180) a -= 360
    while (a < -180) a += 360
    view.yaw = Math.max(-60, Math.min(60, a * 0.55))
    view.pitch = 6
  }
  const m4 = new THREE.Matrix4()
  const q4 = new THREE.Quaternion()
  const e4 = new THREE.Euler()
  const v4 = new THREE.Vector3()
  const s4 = new THREE.Vector3(1, 1, 1)
  k.anim((t, dt) => {
    // качка: в шторм — валы и крен, в штиль — едва заметно
    const amp = storm ? 1 : 0.15
    S.root.rotation.z = Math.sin(t * 0.8) * 0.09 * amp
    S.root.rotation.x = Math.sin(t * 0.55 + 1) * 0.05 * amp
    S.root.position.y = Math.sin(t * 0.7) * 0.5 * amp - 0.2
    S.bellTongue.rotation.z = Math.sin(t * 1.6) * 0.35 * amp
    S.spray.forEach((sp, i) => {
      if (!storm) {
        sp.visible = false
        return
      }
      sp.visible = true
      const q = (t * 0.6 + i / S.spray.length) % 1
      sp.position.set((i % 2 ? -1 : 1) * (1.5 + q * 3 + (i % 3) * 0.4), 1.5 + q * 4 - q * q * 5, BOW_Z + 1.5 + q * 2.5 + (i % 4) * 0.4)
      sp.material.opacity = 0.35 * (1 - q) * (1 - q)
      sp.scale.setScalar(0.8 + q * 2.2)
    })
    // каюта качается с пароходом; лампа раскачивается
    if (storm) {
      C.lamp.rotation.z = Math.sin(t * 0.8) * 0.25
      C.lamp.rotation.x = Math.sin(t * 0.55 + 1) * 0.12
    } else C.lamp.rotation.set(0, 0, 0)
    // сон: кран опускает свинью
    dT += dt
    if (dreamSt === 'crane') {
      const y = Math.max(BALC.y + 2.6, 15 - dT * 2.2)
      D.hook.position.y = y
    } else D.hook.position.y = dreamSt ? BALC.y + 4.2 : 15
    // метка «Свинья» — за свиньёй: на крюке крана или у ног Ипполита Матвеевича
    if (D.pig.visible) {
      D.pig.getWorldPosition(pp)
      const hs = pestel3d.hotspots.pig
      hs[0] = pp.x
      hs[1] = pp.y + 0.35
      hs[2] = pp.z
    }
    D.cable.position.y = 0
    D.cable.scale.y = 17 - D.hook.position.y
    // брильянты: сыплются из раны и скачут по цементу — всё выше и чаще
    if (D.jewels.visible) {
      jT += dt * loud
      const N = D.jewels.count
      for (let i = 0; i < N; i++) {
        const seed = i * 2.399
        const start = (i / N) * 2.2
        const life = jT - start
        let x = BALC.x + 0.9
        let y = BALC.y + 0.5
        let z = BALC.z + 0.4
        if (life > 0) {
          const fall = Math.min(1, life / 0.7)
          const r = 0.5 + ((i * 7) % 11) * 0.35
          x = BALC.x + 0.9 + Math.cos(seed) * r * fall
          z = BALC.z + 1.2 + Math.abs(Math.sin(seed)) * r * fall * 1.2
          const hop = Math.abs(Math.sin(life * (5 + loud * 2) + seed)) * (0.25 + loud * 0.25)
          y = fall < 1 ? BALC.y * (1 - fall * fall) + 0.05 : 0.05 + hop
        }
        e4.set(t * 3 + seed, t * 2 + seed, 0)
        q4.setFromEuler(e4)
        v4.set(x, y, z)
        m4.compose(v4, q4, s4)
        D.jewels.setMatrixAt(i, m4)
        if (i < D.glints.length) {
          const g = D.glints[i]
          g.position.set(x, y + 0.04, z)
          g.material.opacity = Math.max(0, Math.sin(t * 7 + seed)) * 0.9
          g.material.rotation = t + seed
        }
      }
      D.jewels.instanceMatrix.needsUpdate = true
    }
    // толпа внизу переминается
    crowd.forEach((d, i) => {
      if (d.root.visible) d.v.headY = Math.sin(t * 0.7 + i) * 10
    })
    if (ipp.root.visible) follow(views.ipp, ipp)
    if (ippD.root.visible) follow(views.ipp, ippD)
    if (ostap.root.visible) follow(views.ostap, ostap)
    if (tikhon.root.visible) follow(views.tikhon, tikhon)
  })
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  // «из-за шторма»: ночь, тучи, ветер
  night: {
    sky: ['#04070c', '#101a26', '#1e2a38'],
    sun: { dir: [-0.5, 0.5, 0.7], color: '#b4c4dc', power: 1.6 },
    hemi: { sky: '#4a5a72', ground: '#18191c', power: 1.1 },
    fog: { color: '#141c26', density: 0.0045 },
    disc: { pos: [-200, 90, 160], r: 7, color: '#e6eef4', glow: 0.5 },
    exposure: 1.85,
    sat: 0.36,
    lit: true,
    ink: '#05070a',
    paper: '#d8dcdc',
    vignette: 0.66,
  },
  // сон: белёсый, без теней, «как в тумане»
  dream: {
    sky: ['#d8d2e2', '#e8e2e8', '#f2ece4'],
    sun: { dir: [0.3, 0.8, 0.5], color: '#fff2f0', power: 2.2 },
    hemi: { sky: '#f2eef4', ground: '#9a9090', power: 1.5 },
    fog: { color: '#ebe4e8', density: 0.012 },
    exposure: 1.2,
    sat: 0.36,
    ink: '#1e1620',
    paper: '#f0e4d8',
    vignette: 0.7,
  },
  // «в штилевую погоду, в изнуряющее солнечное утро»
  morning: {
    sky: ['#7e9cb8', '#d0d8d8', '#f2e8cc'],
    sun: { dir: [0.6, 0.5, 0.6], color: '#fff0d2', power: 3.2 },
    hemi: { sky: '#e0e2dc', ground: '#6a6450', power: 1.2 },
    fog: { color: '#e2e0d4', density: 0.0014 },
    exposure: 1.18,
    sat: 0.46,
    disc: { pos: [300, 160, -400], r: 12, color: '#fff4d8', glow: 0.6 },
    vignette: 0.4,
  },
}

const views: Record<string, View3D> = {
  // A. пароход
  wide: { at: [XA, 4, -2], w: 46, h: 30, yaw: 62, pitch: 8, near: 10 },
  storm: { at: [XA, 4.5, -12], w: 26, h: 18, yaw: 38, pitch: 6, near: 6 },
  ship: { at: [XA, 5, 0], w: 40, h: 26, yaw: 55, pitch: 6, near: 8 },
  approach: { at: [XA - 6, 7, -70], w: 84, h: 52, yaw: 32, pitch: 4, near: 15 },
  bow: { at: [XA, FORE + 1.3, BOW_Z + 6], w: 7.5, h: 5, yaw: 160, pitch: 10, near: 2 },
  bell: { at: [BELL[0], BELL[1] + 1.55, BELL[2]], w: 0.9, h: 0.75, yaw: 150, pitch: 8, near: 0.4 },
  yalta: { at: [XA - 10, 40, -300], w: 260, h: 150, yaw: 4, pitch: 3, near: 30 },
  // B. каюта
  cabin: { at: [XB, 1.2, -0.4], w: 4.8, h: 3, pitch: 6 },
  sleep: { at: [XB - 0.9, 0.85, CAB.z0 + 0.5], w: 2.4, h: 1.6, yaw: 10, pitch: 14 },
  porthole: { at: [PORT[0], PORT[1], CAB.z0 + 0.1], w: 1.3, h: 1.0, pitch: 2 },
  // C. сон
  dream: { at: [XC + 2, 5, -3], w: 26, h: 16, pitch: 6 },
  house: { at: [XC, 4.8, HOUSE_Z + 1], w: 16, h: 11, pitch: 4 },
  balcony: { at: [BALC.x, BALC.y + 1.1, BALC.z], w: 5.6, h: 3.8, pitch: -6 },
  // толпа — с высоты балкона, сбоку от него (кадр узкий: камера не уходит в дом и на телефоне)
  crowd: { at: [XC - 3.4, 1.3, 1.9], w: 2.6, h: 5.2, yaw: 180, pitch: 16, near: 1 },
  crane: { at: [CRANE_X - 4, 10, HOUSE_Z + 3], w: 18, h: 18, pitch: -6 },
  pig: { at: [BALC.x + 0.9, BALC.y + 0.6, BALC.z + 0.2], w: 2.4, h: 1.8, yaw: 12, pitch: 8 },
  tikhon: { at: [BALC.x + 1.9, BALC.y + 1.3, BALC.z], w: 1.6, h: 1.2 },
  dagger: { at: [BALC.x + 0.4, BALC.y + 1.0, BALC.z + 0.3], w: 2.6, h: 1.9, yaw: 10, pitch: 4 },
  jewels: { at: [BALC.x + 0.9, 0.3, BALC.z + 2.6], w: 3.8, h: 2.6, yaw: 6, pitch: 28 },
  // говорящие — за куклой
  ipp: { at: [XB, 1.0, 0], w: 1.5, h: 1.15 },
  ostap: { at: [XB, 1.8, 0], w: 1.5, h: 1.15 },
}

export const pestel3d: Scene3D = {
  id: 'pestel',
  title: 'Пароход «Пестель»',
  fov: 30,
  shadow: { center: [XA, 4, -8], size: 24 },
  shadowFollow: true,
  cast: [IPPOLIT_WHITE, OSTAP_GREY, TIKHON_SUIT, SAILOR, STARUKHI[0], STARUKHI[1], STARUKHI[2], STARUKHI[3], TOWNSMAN, TOWNSWOMAN],
  defaultTime: 'night',
  times,
  liveViews: true,
  build(k) {
    const water = sea(k, XA, -60, 340, 64)
    const S = ship(k)
    const coast = yaltaCoast(k)
    const C = cabin(k)
    const D = dream(k)
    people(k, pestel3d.views, S, C, D)
    let storm = false
    k.flagHooks.push((f) => (storm = f.storm === '1'))
    k.anim((t) => water.run(t, storm ? 1.8 : 0.12))
    k.timed.push((time) => {
      coast.visible = time === 'morning'
    })
    void INK
    void D2R
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(pestel3d.hotspots)) k.ball(0.04, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
  },
  views,
  hotspots: {
    bell: [BELL[0], BELL[1] + 1.5, BELL[2]],
    pig: [BALC.x + 0.9, BALC.y + 0.7, BALC.z + 0.2],
  },
}
