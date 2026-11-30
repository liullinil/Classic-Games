// Батум — в объёме (глава XXXVII «Зеленый Мыс»): почта-телеграф, турецкий базар, вокзал.
// «В этот же вечер отец Федор отправил в город N жене своей Катерине Александровне такую телеграмму…»;
// «На третий день деньги были получены с отчаянной телеграммой»; «нанял фургон и поехал на Зеленый Мыс»;
// «Он вошел в Батум, сослепу ничего не видя вокруг… Отец Федор миновал турецкий базар, на котором ему идеальным
// шепотом советовали купить пудру Коти, шелковые чулки и необандероленный сухумский табак, потащился к вокзалу
// и затерялся в толпе носильщиков».
//
// Зритель смотрит из +Z в −Z; улица идёт вдоль X, мощёная, с тротуарами, пальмами и фонарями.
//   x ≈ 0   — почта-телеграф: зал без передней стены («кукольный домик»), окошко «ТЕЛЕГРАММЫ» с телеграфисткой,
//             конторка для публики с чернильницей и бланками; бланк телеграммы — крупно (рукой Феди или с наклеенной
//             лентой от Кати);
//   x ≈ 14  — у почты ждёт фургон с возницей-аджарцем;
//   x ≈ 34  — турецкий базар: лавки под полосатыми навесами, ткани, табак связками, чулки, пудра «Коти» в коробках;
//             торговцы в красных фесках шепчут, склонившись к прохожему; за базаром — минарет;
//   x ≈ 66  — вокзал: каменный дом с часами и вывеской «БАТУМ», у входа — толпа носильщиков в белых фартуках.
//
// Время: evening (телеграмма: окна и лампы горят) · day (третий день: деньги, фургон) · storm (сумрачный вечер шторма).
// Флаги:
//   fyodor = post | write | money | hire | blind | bazaar | station;  van = wait
//   crowd = 1 — прохожие;  traders = whisper — торговцы шепчут отцу Федору
// Виды: wide, post, telegram, money, van, street, fyodor, bazaar, station (+ minaret).
// (Разработка: ?hotdbg — красные бусины на местах меток.)

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Arm, type Doll, type Pose } from '../../../src/stage3d/doll'
import { wall, windowUnit, type Flags, type Kit } from '../../../src/stage3d/kit'
import { canvasTex, planks, plaster, prng, roofTin, signTex, speckle, stains, wallpaper } from '../../../src/stage3d/textures'
import { ADZHAR, BATUM_FOLK, FYODOR_RAGGED, FYODOR_WET, PORTERS37, TELEGRAPHIST, TRADERS } from './cast/ch37'
import { rollVan, VAN, VAN_HORSES, van, vanSeat } from './parts/furgon'
import { raggedFyodor } from './parts/ragged'
import { rod, soft } from './parts/shapes'
import { faceTo, lampPost } from './parts/summer'
import { cobbleTex, Cue, inHand } from './parts/town'
import { dracaena, phoenix, sway, type Wind } from './parts/tropics'

const INK = '#1c1915'
const RED = '#c8321f'

// ───────────── размеры ─────────────

const POST = { x0: -7, x1: 5, z0: -11, z1: -4.2, h: 4.2 }
const COUNTER = { x: -1.2, z: -8.6 }
const DESK = { x: 2.6, z: -6.0 }
const VAN_AT = { x: 14, z: 1.2 }
const BAZAAR = { x: 34 }
const STATION = { x: 66, z: -10 }

const STAND: Pose = { legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], sit: false, lean: 0, twist: 0, bow: 0, head: [0, 0, 0], armL: ARMS.down, armR: ARMS.down }
const SITP = (seat: number, more: Pose = {}): Pose => ({ ...STAND, sit: true, seat, armL: ARMS.lap, armR: ARMS.lap, ...more })
const WRITE: Arm = [44, -10, 96, -46]
const COUNT: Arm = [50, -14, 100, -50]
const OFFER: Arm = [62, -8, 40, -20]
const CHEST: Arm = [26, -18, 128, -70]

// ───────────── фактуры ─────────────

/** Бланк телеграммы: «ТЕЛЕГРАММА», графы; текст — рукой Феди (out) или наклеенной лентой (in). */
function formTex(kind: 'out' | 'in'): THREE.CanvasTexture {
  return canvasTex(`batum-form-${kind}`, 512, 360, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#ece4cc'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = '#6a5a40'
    ctx.lineWidth = 3
    ctx.strokeRect(10, 10, w - 20, h - 20)
    ctx.fillStyle = '#4a3a28'
    ctx.textAlign = 'center'
    ctx.font = "700 30px 'Old Standard TT', Georgia, serif"
    ctx.fillText('ТЕЛЕГРАММА', w / 2, 50)
    ctx.font = "400 13px 'Old Standard TT', Georgia, serif"
    ctx.fillText(kind === 'out' ? 'Батум · Почтово-телеграфная контора' : 'Принята из N · Батум до востребования', w / 2, 72)
    ctx.strokeStyle = 'rgba(80,64,40,0.5)'
    ctx.lineWidth = 1
    for (let y = 110; y < h - 30; y += 34) {
      ctx.beginPath()
      ctx.moveTo(30, y)
      ctx.lineTo(w - 30, y)
      ctx.stroke()
    }
    ctx.textAlign = 'left'
    if (kind === 'out') {
      // рукой Феди, химическим карандашом; строка ужимается, чтобы не вылезти за край бланка
      ctx.fillStyle = '#3a3a6a'
      const hand = (text: string, y: number, size: number) => {
        const font = (s: number) => (ctx.font = `italic 400 ${s}px 'Old Standard TT', Georgia, serif`)
        let s = size
        font(s)
        while (s > 12 && ctx.measureText(text).width > w - 36 - 34) font(--s)
        ctx.fillText(text, 36, y)
      }
      hand('N · Катерине Александровне Востриковой', 102, 25)
      hand('Товар нашел вышли двести тридцать', 168, 28)
      hand('телеграфом продай что хочешь Федя', 202, 28)
    } else {
      // ленты с телеграфного аппарата, наклеенные полосками
      const tape = (y: number, text: string) => {
        ctx.fillStyle = '#f4efe2'
        ctx.fillRect(30, y - 22, w - 60, 30)
        ctx.strokeStyle = 'rgba(0,0,0,0.12)'
        ctx.strokeRect(30, y - 22, w - 60, 30)
        ctx.fillStyle = '#1c1915'
        ctx.font = "700 19px 'Oswald Variable', 'Oswald', 'Arial Narrow', sans-serif"
        ctx.fillText(text.toUpperCase(), 40, y)
      }
      tape(140, 'Продала все осталась без одной')
      tape(184, 'копейки целую и жду Евстигнеев все')
      tape(228, 'обедает Катя')
    }
    stains(ctx, w, h, rnd, 8, 0.12, 0.4)
    speckle(ctx, w, h, rnd, 600, 0.06)
  })
}

/** Полосатая парусина базарных навесов — красное уцелевает в сепии. */
function awningTex(): THREE.CanvasTexture {
  return canvasTex('batum-awning', 256, 128, (ctx, w, h, rnd) => {
    for (let i = 0; i < 10; i++) {
      ctx.fillStyle = i % 2 ? '#ece4d0' : RED
      ctx.fillRect((i * w) / 10, 0, w / 10 + 1, h)
    }
    stains(ctx, w, h, rnd, 8, 0.15, 0.5)
    speckle(ctx, w, h, rnd, 300, 0.06)
  })
}

/** Балконы Батума: резной деревянный фасад второго этажа. */
function balconyTex(): THREE.CanvasTexture {
  return canvasTex('batum-balcony', 256, 128, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#7a6a50'
    ctx.fillRect(0, 0, w, h)
    for (let x = 6; x < w; x += 16) {
      ctx.fillStyle = '#5a4a36'
      ctx.fillRect(x, 10, 6, h - 20)
      ctx.beginPath()
      ctx.arc(x + 3, 40, 6, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.fillStyle = '#4a3a2a'
    ctx.fillRect(0, 0, w, 10)
    ctx.fillRect(0, h - 10, w, 10)
    stains(ctx, w, h, rnd, 6, 0.2, 0.4)
  })
}

// ───────────── улица ─────────────

interface Street {
  wind: Wind
  postLight: THREE.PointLight
  lampsOn: THREE.Mesh[]
}

function street(k: Kit): Street {
  const wind: Wind = { amp: 1 }
  // мостовая, тротуары
  k.plane(150, 12, k.texN(cobbleTex(), 150 / 2.4, 12 / 2.4, { rough: 0.9 }), 35, 0.0, 0, { rx: -90, receive: true })
  const pave = k.mat('#a49a88', { rough: 0.9 })
  k.box(150, 0.14, 3.2, pave, 35, 0, -4.4, {})
  k.box(150, 0.14, 2.6, pave, 35, 0, 6.6, {})
  k.plane(220, 120, k.mat('#6a6a58', { rough: 1 }), 35, -0.02, -30, { rx: -90 })
  // дома по дальней стороне улицы — с деревянными балконами
  const houses = k.group()
  const walls = [
    k.tex(plaster('#e4d8c0', { worn: 0.5, key: 'batum-w1' }), [2.4, 2.4], { rough: 0.9 }),
    k.tex(plaster('#d8cdb6', { worn: 0.5, key: 'batum-w2' }), [2.4, 2.4], { rough: 0.9 }),
    k.tex(plaster('#cfc4ac', { worn: 0.6, key: 'batum-w3' }), [2.4, 2.4], { rough: 0.9 }),
  ]
  const balc = k.tex(balconyTex(), null, { rough: 0.8 })
  const roofM = k.tex(roofTin('#6a6258'), [1.2, 1.2], { rough: 0.6, metal: 0.2 })
  const frame = k.mat('#e8e0cc', { rough: 0.6 })
  const glass = k.mat('#2c3436', { rough: 0.15, metal: 0.4 })
  const rnd = prng(311)
  for (const [x0, x1] of [[-24, -8], [6, 22], [46, 54], [80, 110]] as const) {
    let x = x0
    let i = 0
    while (x < x1) {
      const w = 6 + rnd() * 3
      const h = 6.6 + rnd() * 1.6
      const m = walls[(i + Math.floor(x)) % 3]
      wall(k, w, h, m, x, 0.14, -6.2, [[1.0, 1.2, 1.1, 1.8], [w - 2.1, 1.2, 1.1, 1.8], [1.0, 4.4, 1.1, 1.6], [w - 2.1, 4.4, 1.1, 1.6]], { thick: 0.3, parent: houses })
      k.box(w, h, 5.6, m, x + w / 2, 0.14, -9.4, { parent: houses })
      for (const [wx, wy, ww, wh] of [[1.0, 1.2, 1.1, 1.8], [w - 2.1, 1.2, 1.1, 1.8], [1.0, 4.4, 1.1, 1.6], [w - 2.1, 4.4, 1.1, 1.6]]) {
        windowUnit(k, ww, wh, x + wx, 0.14 + wy, -6.28, { parent: houses, frame, glass, depth: 0.06 })
        // тёмная комната за стеклом
        k.box(ww, wh, 0.02, glass, x + wx + ww / 2, 0.14 + wy, -6.46, { parent: houses, cast: false })
      }
      // деревянный балкон второго этажа во всю ширину
      k.box(w - 0.4, 0.12, 1.1, k.mat('#5a4a36', { rough: 0.8 }), x + w / 2, 3.9, -5.6, { parent: houses })
      k.plane(w - 0.4, 1.0, balc, x + w / 2, 4.5, -5.04, { parent: houses })
      k.box(w + 0.6, 0.3, 6.6, roofM, x + w / 2, 0.14 + h, -9.0, { parent: houses })
      x += w + 0.1
      i++
    }
  }
  k.bake(houses)
  // пальмы и драцены вдоль тротуара, фонари
  const palms = [phoenix(k, -12, -3.4, 7.2, { lean: 4, seed: 11 }), phoenix(k, 26, -3.4, 6.8, { lean: 6, dir: 180, seed: 12 }), phoenix(k, 58, -3.4, 7.4, { lean: 5, seed: 13 })]
  const dra = [dracaena(k, 8, -3.6, 3.0, { stems: 2, seed: 7 }), dracaena(k, 44, -3.6, 2.6, { stems: 2, seed: 9 })]
  for (const p of palms) sway(k, wind, p.fronds, 2.6, 0.9)
  for (const d of dra) sway(k, wind, d.tufts, 4, 1.4)
  const lampsOn: THREE.Mesh[] = []
  for (const x of [-6, 10, 30, 50, 72]) lampsOn.push(lampPost(k, x, -3.0, { light: x === 10 || x === 72, power: 6 }).globe)
  // минарет над базаром
  const mg = k.group(BAZAAR.x + 6, 0, -24)
  const white = k.mat('#e8e2d4', { rough: 0.8 })
  k.cyl(1.2, 1.4, 18, white, 0, 0, 0, { parent: mg, seg: 12 })
  k.cyl(1.7, 1.7, 0.4, white, 0, 13, 0, { parent: mg, seg: 12 })
  k.cyl(0, 1.3, 3.5, k.mat('#5a6a64', { rough: 0.6, metal: 0.2 }), 0, 18, 0, { parent: mg, seg: 12 })
  k.box(14, 8, 10, white, -10, 0, 4, { parent: mg })
  k.ball(4.5, k.mat('#6a7a74', { rough: 0.6, metal: 0.2 }), -10, 8, 4, { parent: mg, seg: 16 })
  k.bake(mg)
  const postLight = new THREE.PointLight(new THREE.Color('#ffdca8'), 0, 14, 1.4)
  postLight.position.set((POST.x0 + POST.x1) / 2, 3.2, -7.5)
  k.root.add(postLight)
  return { wind, postLight, lampsOn }
}

// ───────────── почта-телеграф ─────────────

interface Post {
  forms: { out: THREE.Mesh; in: THREE.Mesh }
}

function post(k: Kit): Post {
  const g = k.group()
  const { x0, x1, z0, z1, h } = POST
  const W = x1 - x0
  const facade = k.tex(plaster('#d8ccb0', { worn: 0.4, key: 'batum-post' }), [2.4, 2.4], { rough: 0.9 })
  const inside = k.tex(wallpaper('#c8bea2', '#b8ae92', '#7a6a4a'), [0.8, 0.8], { rough: 0.9 })
  const floor = k.tex(planks('#7a6248', { dir: 'h', n: 8, worn: 0.5, key: 'batum-postfloor' }), [2, 2], { rough: 0.7 })
  // зал без передней стены: задняя, боковые, пол, потолок; фасад — только пилоны и вывеска над залом
  k.box(W, 0.12, z1 - z0, floor, (x0 + x1) / 2, 0.14, (z0 + z1) / 2, { parent: g })
  k.box(W, h, 0.3, facade, (x0 + x1) / 2, 0.14, z0, { parent: g })
  k.box(W - 0.2, h - 0.2, 0.02, inside, (x0 + x1) / 2, 0.26, z0 + 0.17, { parent: g, cast: false })
  for (const x of [x0, x1]) {
    k.box(0.3, h, z1 - z0, facade, x, 0.14, (z0 + z1) / 2, { parent: g })
    k.box(0.02, h - 0.2, z1 - z0 - 0.4, inside, x + (x === x0 ? 0.17 : -0.17), 0.26, (z0 + z1) / 2, { parent: g, cast: false })
  }
  k.box(W + 0.4, 0.3, z1 - z0 + 0.4, facade, (x0 + x1) / 2, 0.14 + h, (z0 + z1) / 2, { parent: g })
  // фасад: пилоны и фриз с вывеской
  for (const x of [x0 + 0.2, x1 - 0.2]) k.box(0.6, h, 0.5, facade, x, 0.14, z1, { parent: g })
  k.box(W + 0.6, 1.2, 0.5, facade, (x0 + x1) / 2, 0.14 + h - 0.9, z1, { parent: g })
  const sign = signTex('batum-post-sign', 6, 0.8, [{ text: 'ПОЧТА · ТЕЛЕГРАФ', size: 0.42, color: '#efe6d0', serif: true, ls: 0.12 }], { bg: '#24325a', border: '#c9a24a', worn: 0.3, pad: 0.06 })
  k.plane(5.6, 0.74, k.mat('#ffffff', { map: sign, rough: 0.6 }), (x0 + x1) / 2, 0.14 + h - 0.3, z1 + 0.26, { parent: g })
  // стойка с окошками, решётка, надписи
  const wood = k.mat('#5a3e26', { rough: 0.6 })
  const c = k.group(COUNTER.x, 0.26, COUNTER.z, { parent: g })
  k.box(7.2, 1.05, 0.7, wood, 0, 0, 0, { parent: c })
  k.box(7.4, 0.06, 0.8, k.mat('#8a6a44', { rough: 0.5 }), 0, 1.05, 0, { parent: c })
  k.box(7.2, 1.3, 0.06, k.mat('#c8c0a8', { rough: 0.2, metal: 0.1, transparent: true, opacity: 0.35 }), 0, 1.11, -0.2, { parent: c })
  for (let x = -3.5; x <= 3.5; x += 1.4) k.box(0.08, 1.4, 0.1, wood, x, 1.11, -0.2, { parent: c })
  const win = signTex('batum-tlg', 1.8, 0.4, [{ text: 'ТЕЛЕГРАММЫ', size: 0.2, color: INK, serif: true, ls: 0.1 }], { bg: '#efe6d0', border: INK, worn: 0.25, pad: 0.06 })
  k.plane(1.3, 0.3, k.mat('#ffffff', { map: win, rough: 0.6 }), 0.7, 2.25, -0.14, { parent: c })
  const win2 = signTex('batum-pkg', 1.8, 0.4, [{ text: 'ПЕРЕВОДЫ', size: 0.2, color: INK, serif: true, ls: 0.1 }], { bg: '#efe6d0', border: INK, worn: 0.25, pad: 0.06 })
  k.plane(1.3, 0.3, k.mat('#ffffff', { map: win2, rough: 0.6 }), -2.1, 2.25, -0.14, { parent: c })
  // телеграфный аппарат за стойкой
  k.box(0.6, 0.18, 0.4, k.mat('#2a2622', { rough: 0.5 }), 0.7, 1.11, -0.5, { parent: c })
  k.cyl(0.08, 0.08, 0.1, k.mat('#c9a24a', { rough: 0.3, metal: 0.8 }), 0.9, 1.29, -0.5, { parent: c, seg: 10 })
  // конторка для публики: наклонная доска, чернильница, бланки
  const d = k.group(DESK.x, 0.26, DESK.z, { parent: g, ry: -20 })
  k.box(1.4, 1.0, 0.6, wood, 0, 0, 0, { parent: d })
  k.box(1.5, 0.05, 0.7, k.mat('#7a5a3a', { rough: 0.5 }), 0, 1.04, 0, { parent: d, rx: 12 })
  k.cyl(0.04, 0.05, 0.07, k.mat('#1a1a2a', { rough: 0.2, metal: 0.4 }), 0.5, 1.1, -0.18, { parent: d, seg: 10 })
  rod(k, [0.52, 1.17, -0.18], [0.62, 1.32, -0.12], 0.005, k.mat('#2a2018', { rough: 0.6 }), d, 4)
  // часы на стене, плакат
  k.cyl(0.36, 0.36, 0.06, k.mat('#efe6d0', { rough: 0.5 }), -5, 3.0, z0 + 0.2, { parent: g, rx: 90, seg: 20 })
  k.bake(g)
  // бланки на конторке (меняются по флагам) — крупно
  const formOut = k.plane(0.42, 0.3, k.mat('#ffffff', { map: formTex('out'), rough: 0.9 }), 0, 0, 0)
  const formIn = k.plane(0.42, 0.3, k.mat('#ffffff', { map: formTex('in'), rough: 0.9 }), 0, 0, 0)
  for (const f of [formOut, formIn]) {
    d.add(f)
    f.position.set(-0.15, 1.102, 0.02)
    f.rotation.set(-Math.PI / 2 + 12 * (Math.PI / 180), 0, 0)
  }
  return { forms: { out: formOut, in: formIn } }
}

// ───────────── турецкий базар ─────────────

interface Bazaar {
  coty: THREE.Group
}

function bazaar(k: Kit): Bazaar {
  const g = k.group(BAZAAR.x, 0, 0)
  const aw = k.texN(awningTex(), 3, 1, { rough: 0.9, side: THREE.DoubleSide })
  const wood = k.mat('#5a4632', { rough: 0.8 })
  const rnd = prng(919)
  const goods = [k.mat('#7a4a3a', { rough: 0.9 }), k.mat('#4a5a6a', { rough: 0.9 }), k.mat('#8a7a4a', { rough: 0.9 }), k.mat('#6a3a4a', { rough: 0.9 })]
  const tobacco = k.mat('#8a6a3a', { rough: 1 })
  for (let i = 0; i < 4; i++) {
    const sx = -7.5 + i * 5
    const sz = -4.6
    // прилавок, стойки, полосатый навес
    k.box(3.6, 0.9, 1.2, wood, sx, 0.14, sz, { parent: g })
    for (const dx of [-1.8, 1.8]) for (const dz of [-0.6, 1.4]) k.cyl(0.05, 0.05, 2.6, wood, sx + dx, 0.14, sz + dz, { parent: g, seg: 6 })
    k.box(4.2, 0.05, 2.6, aw, sx, 2.7, sz + 0.5, { parent: g, rx: -10 })
    // товар: штуки тканей, связки табака, ящики
    for (let j = 0; j < 5; j++) k.cyl(0.12, 0.12, 0.8, goods[(i + j) % 4], sx - 1.4 + j * 0.62, 1.04 + 0.12, sz, { parent: g, rz: 90, seg: 10 })
    for (let j = 0; j < 4; j++) k.ball(0.14, tobacco, sx - 1.2 + j * 0.7, 2.2, sz + 1.2, { parent: g, scale: [0.6, 1.6, 0.6], seg: 7 })
    k.box(0.6, 0.4, 0.5, wood, sx + 2.4, 0.14, sz + 0.8, { parent: g })
  }
  // шелковые чулки на верёвке
  const silk = k.mat('#e2d0c0', { rough: 0.5 })
  for (let j = 0; j < 6; j++) k.cyl(0.03, 0.045, 0.6, silk, -1.2 + j * 0.2, 1.75, -3.4, { parent: g, seg: 6 })
  rod(k, [-1.6, 2.35, -3.4], [0.2, 2.35, -3.4], 0.006, wood, g, 4)
  k.bake(g)
  // пудра «Коти» — круглые коробки на ладони у торговца
  const coty = k.group(0, 0, 0)
  const box = canvasTex('batum-coty', 128, 128, (ctx, w, h) => {
    ctx.fillStyle = '#f0e6d4'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#d8a8a0'
    for (let i = 0; i < 9; i++) {
      ctx.beginPath()
      ctx.arc((i % 3) * 44 + 20, Math.floor(i / 3) * 44 + 20, 12, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.fillStyle = '#2a2018'
    ctx.font = "italic 700 26px 'Old Standard TT', Georgia, serif"
    ctx.textAlign = 'center'
    ctx.fillText('Coty', w / 2, h / 2 + 9)
  })
  k.cyl(0.06, 0.06, 0.03, k.mat('#ffffff', { map: box, rough: 0.5 }), 0, 0, 0, { parent: coty, seg: 14 })
  void rnd
  return { coty }
}

// ───────────── вокзал ─────────────

function station(k: Kit): void {
  const g = k.group(STATION.x, 0, STATION.z)
  const stone = k.tex(plaster('#cdc2aa', { worn: 0.5, key: 'batum-station' }), [2.4, 2.4], { rough: 0.9 })
  const trim = k.mat('#e8e0cc', { rough: 0.7 })
  wall(k, 26, 6, stone, -13, 0.14, 2, [[2, 1.2, 1.6, 2.6], [5.4, 1.2, 1.6, 2.6], [11, 0, 4, 4.4], [18.9, 1.2, 1.6, 2.6], [22.3, 1.2, 1.6, 2.6]], { thick: 0.4, parent: g })
  const glass = k.mat('#2c3436', { rough: 0.15, metal: 0.4 })
  for (const wx of [2, 5.4, 18.9, 22.3]) k.box(1.6, 2.6, 0.04, glass, -13 + wx + 0.8, 1.34, 1.72, { parent: g, cast: false })
  k.box(26, 6, 7, stone, STATION.x, 0.14, STATION.z - 1.9)
  k.box(27, 0.4, 9.4, trim, STATION.x, 6.14, STATION.z - 1.4)
  k.box(7, 2.6, 0.6, stone, STATION.x, 6.4, STATION.z + 2.2)
  // часы и вывеска
  k.cyl(0.7, 0.7, 0.12, k.mat('#efe6d0', { rough: 0.5 }), STATION.x, 7.7, STATION.z + 2.55, { rx: 90, seg: 24 })
  for (const a of [0, 1]) k.box(0.05, 0.5 - a * 0.15, 0.03, k.mat(INK, { rough: 0.5 }), STATION.x, 7.7, STATION.z + 2.62, { rz: a ? 70 : 0 })
  const sign = signTex('batum-station-sign', 6, 0.9, [{ text: 'Б А Т У М', size: 0.56, color: '#efe6d0', serif: true, ls: 0.2 }], { bg: '#2a2622', border: '#c9a24a', worn: 0.3, pad: 0.06 })
  k.plane(5.4, 0.8, k.mat('#ffffff', { map: sign, rough: 0.6 }), STATION.x, 5.4, STATION.z + 2.06)
  // тёмный проём входа
  k.plane(3.8, 4.3, k.mat('#141210', { rough: 1 }), STATION.x, 0.14 + 2.15, STATION.z + 1.62)
  // багажные тележки
  const cart = k.mat('#4a3e30', { rough: 0.8 })
  for (const [x, z] of [[STATION.x - 6, STATION.z + 4.6], [STATION.x + 5, STATION.z + 5.2]]) {
    k.box(1.6, 0.1, 0.9, cart, x, 0.5, z)
    for (const s of [-1, 1]) k.cyl(0.25, 0.25, 0.06, cart, x + s * 0.6, 0.25, z + 0.48, { rx: 90, seg: 10 })
    k.box(0.7, 0.5, 0.5, k.mat('#6a4a2a', { rough: 0.8 }), x - 0.3, 0.6, z)
  }
  void trim
}

// ───────────── люди ─────────────

function people(k: Kit, views: Record<string, View3D>, P: Post, B: Bazaar, S: Street): void {
  let clock = 0
  k.anim((t) => (clock = t))
  const fyo = doll(k, FYODOR_RAGGED, DESK.x, DESK.z + 0.6, STAND)
  const R = raggedFyodor(k, fyo)
  const wet = doll(k, FYODOR_WET, 0, 2, STAND)
  raggedFyodor(k, wet).jacketAt('none')
  k.talker('fyodor', fyo)
  k.talker('fyodor', wet)
  const tg = doll(k, TELEGRAPHIST, COUNTER.x + 0.7, COUNTER.z - 0.75, SITP(0.72, { turn: 0, armL: [40, 10, 80, -30], armR: [40, -10, 80, -30] }))
  tg.root.position.y = 0.26
  // фургон с возницей
  const V = van(k, VAN_AT.x, VAN_AT.z, 0)
  const adzhar = doll(k, ADZHAR, 0, 0, SITP(VAN.box, { turn: 90, armL: [44, 10, 50, -20], armR: [44, -10, 50, -20] }), { parent: V.root })
  adzhar.place(vanSeat(0)[0], vanSeat(0)[2], 90)
  for (const s of [-1, 1]) k.cyl(0.03, 0.05, 0.34, k.mat('#a08a66', { rough: 0.9 }), s * 0.05, 0.5, -0.1, { parent: adzhar.torso, rx: 160, seg: 6 })
  // торговцы базара и носильщики у вокзала
  const traders = TRADERS.map((L, i) => doll(k, L, BAZAAR.x - 7 + i * 5, -2.8, { ...STAND, turn: 0 }))
  const coty = inHand(k, traders[0], 'R', 0, -0.05, 0.06)
  coty.add(B.coty)
  B.coty.rotation.x = Math.PI / 2
  const stockings = inHand(k, traders[1], 'R', 0, -0.05, 0.05)
  for (let j = 0; j < 3; j++) k.cyl(0.02, 0.03, 0.5, k.mat('#e2d0c0', { rough: 0.5 }), j * 0.04, -0.25, 0, { parent: stockings, seg: 6 })
  const tob = inHand(k, traders[2], 'R', 0, -0.05, 0.06)
  k.ball(0.07, k.mat('#8a6a3a', { rough: 1 }), 0, 0, 0.05, { parent: tob, scale: [0.7, 1.4, 0.7], seg: 7 })
  const porters: Doll[] = []
  const pSpots: [number, number, number][] = [[-2.4, 4.6, 30], [-1.2, 5.5, -20], [0.4, 4.9, 200], [1.6, 5.8, 160], [2.6, 4.7, -40], [-0.2, 6.9, 110]]
  pSpots.forEach(([dx, dz, r], i) => {
    const d = doll(k, PORTERS37[i % 3], STATION.x + dx, STATION.z + dz, { ...STAND, turn: r, bow: i % 2 ? 6 : 0, armL: i % 3 === 0 ? [30, 10, 60, -20] : ARMS.down })
    // никелированная бляха на сердце, верёвка через плечо
    const s = d.h / 1.75
    k.cyl(0.03 * s, 0.03 * s, 0.008, k.mat('#dcdcd8', { rough: 0.15, metal: 0.95 }), 0.06 * s, 0.31 * s, 0.155 * s, { parent: d.torso, rx: 90, cast: false })
    porters.push(d)
  })
  const folk = BATUM_FOLK.map((L, i) => doll(k, L, 20 + i * 14, 4.2, { ...STAND, turn: i ? -90 : 90 }))
  // деньги в руках у отца Федора
  const notes = inHand(k, fyo, 'R', 0, -0.05, 0.05)
  for (let i = 0; i < 5; i++) k.plane(0.14, 0.075, k.mat('#9aa07a', { rough: 0.9, side: THREE.DoubleSide }), 0.004 * i, -0.01, 0.03 + i * 0.003, { parent: notes, rx: -60 + i * 9, rz: 8 + i * 10 })

  const cue = new Cue()
  let fSt = '-'
  let whisper = false
  let crowdOn = false
  const put = (d: Doll, x: number, z: number, turn: number, pose: Pose, y = 0.14) => {
    d.place(x, z, turn).set({ ...STAND, ...pose })
    d.root.position.y = y
    d.update(clock, 0)
  }
  const setFyodor = (s: string) => {
    if (s === fSt) return
    fSt = s
    const id = cue.next()
    fyo.root.visible = s !== '' && s !== 'blind' && s !== 'bazaar' && s !== 'station'
    wet.root.visible = s === 'blind' || s === 'bazaar' || s === 'station'
    notes.visible = s === 'money'
    R.jacketAt(s === 'post' || s === 'write' ? 'hand' : 'none')
    P.forms.out.visible = s === 'post' || s === 'write'
    P.forms.in.visible = s === 'money'
    switch (s) {
      case 'post':
      case 'write':
        // пишет телеграмму химическим карандашом за конторкой
        put(fyo, DESK.x - 0.2, DESK.z + 0.62, 160, { bow: 22, head: [0, 22, 0], armL: [30, 10, 60, -20], armR: WRITE }, 0.26)
        break
      case 'money':
        // «пересчитал деньги, истово перекрестился»
        put(fyo, DESK.x - 0.4, DESK.z + 0.7, 170, { bow: 18, head: [0, 26, 0], armL: COUNT, armR: [56, -10, 90, -40] }, 0.26)
        void (async () => {
          await fyo.wait(1.6)
          if (!cue.live(id)) return
          // крестное знамение
          for (let i = 0; i < 2 && cue.live(id); i++) {
            await fyo.pose({ armR: [96, -20, 140, -60], head: [0, -6, 0], bow: 4 }, 0.4)
            await fyo.pose({ armR: [70, -10, 130, -60], bow: 18 }, 0.35)
          }
          if (cue.live(id)) void fyo.pose({ armL: COUNT, armR: [56, -10, 90, -40], bow: 18, head: [0, 26, 0] }, 0.4)
        })()
        break
      case 'hire':
        // нанимает фургон: говорит с возницей у козел
        put(fyo, VAN_AT.x + 0.8, VAN_AT.z + 1.6, -30, { bow: 6, head: [0, -10, 0], armL: [30, 10, 60, -20], armR: OFFER })
        break
      case 'blind':
        // «вошел в Батум, сослепу ничего не видя вокруг»
        put(wet, -14, 2.2, 90, { bow: 26, head: [0, 18, 0], armL: ARMS.down, armR: CHEST })
        wet.sway = 2.4
        void wet.walkTo(6, 2.4, 0.55)
        break
      case 'bazaar':
        put(wet, BAZAAR.x - 9, -1.6, 90, { bow: 24, head: [0, 16, 0], armL: ARMS.down, armR: CHEST })
        wet.sway = 2.4
        void wet.walkTo(BAZAAR.x + 9, -1.4, 0.5)
        break
      case 'station':
        put(wet, STATION.x - 1.2, STATION.z + 7.6, 200, { bow: 22, head: [0, 14, 0], armL: ARMS.down, armR: CHEST })
        wet.sway = 2
        void wet.walkTo(STATION.x - 0.4, STATION.z + 5.6, 0.45)
        break
    }
  }
  k.flagHooks.push((f: Flags) => {
    setFyodor(f.fyodor ?? '')
    V.root.visible = f.van === 'wait'
    whisper = f.traders === 'whisper'
    crowdOn = f.crowd === '1'
    for (const d of folk) d.root.visible = crowdOn
    tg.root.visible = f.fyodor === 'post' || f.fyodor === 'write' || f.fyodor === 'money'
    for (const d of porters) d.root.visible = f.fyodor !== 'post' && f.fyodor !== 'write'
  })

  // ── свет и ветер ──
  k.timed.push((time, lit) => {
    S.wind.amp = time === 'storm' ? 4 : 0.8
    S.postLight.intensity = lit ? 9 : time === 'storm' ? 4 : 2
  })

  // ── покадрово ──
  const hp = new THREE.Vector3()
  const follow = (view: View3D, d: Doll, w = 1.7, h = 1.3, yaw = 20, pitch = 6) => {
    d.head.getWorldPosition(hp)
    view.at = [hp.x, hp.y - 0.15, hp.z]
    view.w = w
    view.h = h
    view.yaw = yaw
    view.pitch = pitch
  }
  k.anim((t) => {
    // торговцы шепчут, склоняясь к прохожему, и протягивают товар
    traders.forEach((d, i) => {
      if (whisper && wet.root.visible) {
        const a = faceTo(d.root.position.x, d.root.position.z, wet.root.position.x, wet.root.position.z)
        d.v.turn = a
        d.v.bow = 18 + Math.sin(t * 2 + i) * 4
        d.v.lean = (i % 2 ? 1 : -1) * 4
        d.v.armR0 = 62 + Math.sin(t * 1.5 + i) * 6
        d.v.armR2 = 40
      } else {
        d.v.bow = 4
        d.v.armR0 = 20
      }
    })
    // носильщики переминаются, кричат
    porters.forEach((d, i) => (d.v.headY = Math.sin(t * 0.6 + i * 1.7) * 30))
    if (fyo.root.visible) follow(views.fyodor, fyo, 1.7, 1.3, fSt === 'hire' ? -20 : 25, 8)
    if (wet.root.visible) {
      follow(views.fyodor, wet, 2.0, 1.5, 25, 6)
      wet.head.getWorldPosition(hp)
      if (fSt === 'blind') views.street.at = [hp.x + 1.5, 1.6, 1.0]
      if (fSt === 'bazaar') views.bazaar.at = [hp.x + 1.2, 1.5, -1.8]
    }
  })
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  // «В этот же вечер…»: закат догорает, почта освещена
  evening: {
    sky: ['#2a3448', '#7a7a80', '#d8a878'],
    sun: { dir: [-0.5, 0.25, 0.8], color: '#f0c090', power: 1.6 },
    hemi: { sky: '#9aa0aa', ground: '#3a3028', power: 1.3 },
    fog: { color: '#6a6a70', density: 0.004 },
    exposure: 1.5,
    sat: 0.45,
    stars: 0.1,
    lit: true,
    vignette: 0.55,
  },
  // третий день: ясное южное утро
  day: {
    sky: ['#6e90ac', '#b9c8c8', '#e8e0c8'],
    sun: { dir: [0.4, 0.8, 0.5], color: '#fff0d4', power: 2.8 },
    hemi: { sky: '#d6dcd4', ground: '#5a5038', power: 1.2 },
    fog: { color: '#d8d8c8', density: 0.003 },
    exposure: 1.22,
    sat: 0.5,
    vignette: 0.42,
  },
  // вечер шторма: сумрак, мокрая мостовая
  storm: {
    sky: ['#2a322e', '#56605a', '#86897e'],
    sun: { dir: [0.4, 0.5, 0.7], color: '#c8ccc0', power: 1.0 },
    hemi: { sky: '#9aa29a', ground: '#3a3a32', power: 1.6 },
    fog: { color: '#6e746e', density: 0.006 },
    exposure: 1.45,
    sat: 0.32,
    lit: true,
    vignette: 0.6,
  },
}

const views: Record<string, View3D> = {
  wide: { at: [24, 3.0, -3], w: 28, h: 17, pitch: 8 },
  post: { at: [(POST.x0 + POST.x1) / 2, 2.6, -6], w: 14.5, h: 9, yaw: 8, pitch: 6 },
  telegram: { at: [DESK.x - 0.14, 1.35, DESK.z - 0.05], w: 0.6, h: 0.46, yaw: -20, pitch: 82 },
  money: { at: [DESK.x - 0.3, 1.4, DESK.z + 0.5], w: 2.6, h: 1.9, yaw: 20, pitch: 10 },
  van: { at: [VAN_AT.x + 0.8, 1.6, VAN_AT.z + 0.6], w: 9, h: 6, yaw: 16, pitch: 8 },
  street: { at: [-10, 1.6, 1.0], w: 9, h: 6, yaw: 26, pitch: 6 },
  bazaar: { at: [BAZAAR.x, 1.5, -2.0], w: 7, h: 5, yaw: 16, pitch: 8 },
  station: { at: [STATION.x - 0.6, 1.9, STATION.z + 6.2], w: 10, h: 6.6, yaw: 10, pitch: 8 },
  minaret: { at: [BAZAAR.x + 6, 10, -24], w: 20, h: 24, pitch: 4 },
  fyodor: { at: [DESK.x, 1.5, DESK.z + 0.6], w: 1.7, h: 1.3, yaw: 25 },
}

export const batum3d: Scene3D = {
  id: 'batum',
  title: 'Батум',
  fov: 30,
  shadow: { center: [26, 1, -4], size: 34 },
  cast: [FYODOR_RAGGED, FYODOR_WET, TELEGRAPHIST, ADZHAR, ...TRADERS, ...PORTERS37, ...BATUM_FOLK],
  beasts: VAN_HORSES,
  defaultTime: 'day',
  times,
  liveViews: true,
  build(k) {
    const S = street(k)
    const P = post(k)
    const B = bazaar(k)
    station(k)
    people(k, batum3d.views, P, B, S)
    const fill = new THREE.PointLight(new THREE.Color('#fff0dc'), 1.2, 50, 1.1)
    fill.position.set(20, 8, 16)
    k.root.add(fill)
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(batum3d.hotspots)) k.ball(0.05, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
    void rollVan
    void soft
  },
  views,
  hotspots: {},
}
