// Пятигорск — в объёме (глава XXXVI «Вид на малахитовую лужу»; дальше её дописывает глава XXXVIII «Под облаками»:
// театр Колумба уезжает, монтёр «содержался взаперти в бутафорской», Киса просит «около «Цветника»» — см. tsvetnik.ts).
// Четыре места вдоль X, зритель всюду смотрит из +Z в −Z; над городом — Машук, «поросший кустами и рощицами».
//
//   A. Вокзал (x ≈ 0): «Белые штаны самого разнообразного свойства мелькали по игрушечному перрону»; станционный дом
//      с часами и доской «ПЯТИГОРСК», вазоны, фонари, колокол; рыжая начальница станции «в красной фуражке с двумя
//      серебряными галунами на околыше» и белом кителе; свеженаклеенная афиша «о гастролях в Пятигорске театра
//      Колумба» на щите; будка «НАРЗАН — 5 коп. стакан»; справа, на привокзальной площади, — трамвай
//      «ВОКЗАЛ — ЦВЕТНИК». Путь — ближе к зрителю (дачный поезд, если train=1, стоит справа).
//   B. Улица (x ≈ 80): белые одноэтажные домики под черепицей, «писчебумажная лавчонка» с витриной и вывеской,
//      «каменная тумба» на углу, акации; улица уходит в гору — к Машуку.
//   C. Летний театр (x ≈ 160): дощатый фасад с афишами «ЖЕНИТЬБА», служебный вход (заперт); рядом — закулисье
//      в разрезе: фанерные щиты всех цветов спектра, зелёный зонтик, тюфяки, где ночует звуковое оформление; дверь
//      «БУТАФОРСКАЯ» (её отпирают в гл. XXXVIII); третий гамбсовский стул, на котором играют в карты.
//   D. Место дуэли Лермонтова (x ≈ 240): поляна у подножья Машука, обелиск с медальоном за оградой с орлами на столбах
//      и цепями; ночью концессионеры спят на траве.
//
// Время: evening (воскресный вечер, приезд) · day (дни на курорте, лавчонка) · night (театр, место дуэли) · morning.
// Флаги:
//   crowd = 1 — курортники в белых штанах ходят по перрону;  nachst = 1 — начальница станции у колокола;
//   train = 1 — дачный поезд у перрона (справа);  tram = go — трамвай отходит к «Цветнику»;
//   bags = 1 — «туристы-середнячки» идут по перрону, концессионеры несут их чемоданы;
//   pair  = perron | gaze | afisha | kiosk | tram | bags (A) · shop | tumba (B, Остап один) · door (C) · sleep (D)
//   theatre = play (фасад освещён, идёт «Женитьба») | sleep (за кулисами спят Галкин, Палкин…) | cards (играют
//             в карты на третьем стуле) | locked (гл. XXXVIII: дверь бутафорской на замке, за ней, в разрезе, —
//             монтёр среди бутафории и бутылок) | gone (гл. XXXVIII: театр уехал — закулисье пусто, мусор)
//   duel = sleep — концессионеры спят у обелиска (то же, что pair=sleep).
// Глава XXXVIII:
//   train = go — дачный поезд уходит вправо; columbus = 1 — к нему прицеплена платформа с бутафорией театра Колумба
//           (щиты цветов спектра, ящики, зелёный зонтик и третий гамбсовский стул на самом верху)
//   conductor = 1 — проводник в тамбуре вагона;  pair = hare — Киса лезет в вагон «зайцем» с полевой стороны, проводник
//           его ссаживает; wait — концессионеры ждут у запертой бутафорской; gone — в пустом закулисье; fuss — Остап
//           суетится.
// Виды: wide, mashuk, perron, crowd, pair, girls, nachst, cap, gaze, afisha, kiosk, tram, bags (A) · street, shop, tumba,
//   book (B) · theatre, door, backstage, cards, props (C) · duel, obelisk, sleep (D); говорящие ostap, ipp — за куклой.
//   Глава XXXVIII: leave, hare (A) · waitdoor, butaf, fuss (C); метка butaf — дверь бутафорской.
// (Разработка: ?hotdbg — красные бусины на местах меток.)

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Arm, type Doll, type DollLook, type Pose } from '../../../src/stage3d/doll'
import { roof, type Flags, type Kit, type V3 } from '../../../src/stage3d/kit'
import { canvasTex, planks, plaster, roofTin, signTex, softDisc, speckle, stains } from '../../../src/stage3d/textures'
import { CONDUCTOR } from './cast/ch04'
import { IPP_BEGGAR_HAT, IPP_RAGGED_HAT, KURORT_M, KURORT_W, MECH_SHABBY, NACHST, OSTAP_DUSTY, TOURISTS, ZVUK } from './cast/ch36'
import { gambsChair } from './parts/gambs'
import { suitcaseInHand } from './parts/luggage'
import { CAR_FLOOR, CAR_HALF, CAR_STEPS, carriage, locomotive, rollCar, rollLoco, track } from './parts/rail'
import { rod } from './parts/shapes'
import { acacia, bench, boulder, bush, faceTo, farGround, glass, grassTex, gravelTex, lampPost, lieGroup, mountain, poplar, roundTree, slopeTex } from './parts/summer'
import { TRAM, tramCar } from './parts/tramcar'
import { Cue, inHand } from './parts/town'

const INK = '#1c1915'
const RED = '#c8321f'
const PAPER = '#efe6d0'

// ───────────── участки ─────────────

const XA = 0
const XB = 80
const XC = 160
const XD = 240
/** A: перрон, путь, станционный дом, площадь с трамваем. */
const PER = { x0: -15, x1: 15, z0: -6.6, z1: -1.4, y: 0.32 }
const TRACK_Z = 0.9
const HOUSE = { x0: -12, x1: 10, z: -7.2, h: 5.2 }
const BELL: V3 = [-3.2, 0, -6.0]
const NACHST_AT: [number, number] = [-2.6, -4.6]
const KIOSK: [number, number] = [9.2, -5.4]
const AFISHA: V3 = [-7.6, 2.0, HOUSE.z + 0.06]
const TRAM_AT: V3 = [24, 0, -5.5]
/** B: лавчонка и тумба. */
const SHOP_X = XB + 2
const TUMBA: [number, number] = [XB + 5.2, -1.6]
/** C: театр, закулисье. */
const STAGE_DOOR: [number, number] = [XC + 6.2, -3.6]
const BACK = { x0: XC + 9, x1: XC + 17, z0: -7, z1: -1, h: 3.6 }
/** D: обелиск. */
const OBEL: [number, number] = [XD, -4]
/** Дачный поезд: где стоит; вагон — серединой в TRAIN_X − 4. Площадка вагона с полевой стороны — у подножки CAR_STEPS[0]. */
const TRAIN_X = XA + 50
const HARE: [number, number] = [TRAIN_X - 4 + CAR_STEPS[0], TRACK_Z + CAR_HALF + 0.9]
/** Бутафорская (гл. XXXVIII) — пристройка за задней стеной закулисья, правее его; спереди — в разрезе. */
const BUTAF = { x0: XC + 14.6, x1: XC + 20.4, z0: -10.6, z1: -7.08, h: 3.2 }

const STAND: Pose = { legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], sit: false, lean: 0, twist: 0, bow: 0, head: [0, 0, 0], armL: ARMS.down, armR: ARMS.down }
const SITP = (seat: number, more: Pose = {}): Pose => ({ ...STAND, sit: true, seat, armL: ARMS.lap, armR: ARMS.lap, ...more })
const HIP: Arm = [-15, 45, 100, -90]
const CARRY: Arm = [6, 6, 6, 0]
const WRITE: Arm = [44, -10, 96, -46]
const DRINK: Arm = [128, -14, 128, -30]

// ───────────── фактуры и надписи ─────────────

function pavingTex(): THREE.CanvasTexture {
  return canvasTex('pya-paving', 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#b8ac98'
    ctx.fillRect(0, 0, w, h)
    const n = 8
    for (let r = 0; r < n * 2; r++)
      for (let c = 0; c < n; c++) {
        const x = c * (w / n) + (r % 2 ? w / n / 2 : 0)
        const y = r * (h / n / 2)
        const v = 0.88 + rnd() * 0.18
        ctx.fillStyle = `rgb(${Math.round(186 * v)},${Math.round(174 * v)},${Math.round(150 * v)})`
        ctx.fillRect(x + 2, y + 2, w / n - 4, h / n / 2 - 4)
      }
    stains(ctx, w, h, rnd, 10, 0.12, 0.5)
    speckle(ctx, w, h, rnd, 2000, 0.07)
  })
}

/** Свеженаклеенная афиша гастролей театра Колумба (состав — по афише гл. XXX). */
function afishaTex(): THREE.CanvasTexture {
  return canvasTex('pya-afisha', 512, 720, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#f2ead6'
    ctx.fillRect(0, 0, w, h)
    const serif = "'Old Standard TT', Georgia, serif"
    const sans = "'Oswald Variable', 'Oswald', 'Arial Narrow', sans-serif"
    ctx.textAlign = 'center'
    ctx.fillStyle = INK
    ctx.font = `600 30px ${sans}`
    ctx.fillText('ГАСТРОЛИ В ПЯТИГОРСКЕ', w / 2, 60)
    ctx.font = `700 46px ${sans}`
    ctx.fillText('ТЕАТР КОЛУМБА', w / 2, 118)
    ctx.fillStyle = RED
    ctx.font = `700 92px ${serif}`
    ctx.fillText('ЖЕНИТЬБА', w / 2, 230)
    ctx.fillStyle = INK
    ctx.font = `400 24px ${serif}`
    const lines = ['Текст — Н. В. Гоголя', 'Стихи — М. Шершеляфамова', 'Литмонтаж — И. Антиохийского', 'Автор спектакля — Ник. Сестрин', 'Вещественное оформление —', 'Симбиевич-Синдиевич', 'Звуковое оформление — Галкина, Палкина,', 'Малкина, Чалкина и Залкинда', 'Гидравлический пресс — под управлением', 'монтера Мечникова']
    lines.forEach((l, i) => ctx.fillText(l, w / 2, 300 + i * 36))
    ctx.fillStyle = RED
    ctx.fillRect(40, 670, w - 80, 6)
    stains(ctx, w, h, rnd, 6, 0.1, 0.7)
    speckle(ctx, w, h, rnd, 800, 0.05)
  })
}

function tileRoof(k: Kit): THREE.Material {
  return k.tex(roofTin('#9a5a3e'), [2, 2], { rough: 0.8 })
}

// ───────────── A. вокзал ─────────────

interface Station {
  lamps: THREE.Mesh[]
  tram: THREE.Group
  tramWheels: THREE.Group[]
  train: THREE.Group
  loco: ReturnType<typeof locomotive>
  car: ReturnType<typeof carriage>
  flat: THREE.Group
  clockM: THREE.Object3D
  clockH: THREE.Object3D
}

/**
 * Гл. XXXVIII: «театр Колумба выехал по железной дороге через Махач-Кала и Баку» — платформа с бутафорией:
 * фанерные щиты цветов спектра, ящики, зелёный зонтик, а на самом верху — третий, «последний из колумбовских стульев».
 */
function columbusFlat(k: Kit, parent: THREE.Object3D): THREE.Group {
  const g = k.group(-16.6, 0, 0, { parent })
  const dark = k.mat('#2a2622', { rough: 0.7, metal: 0.3 })
  const wood = k.tex(planks('#7a6448', { dir: 'h', n: 6, worn: 0.6, key: 'pya-flat' }), [1.2, 1.2], { rough: 0.85 })
  // платформа: рама, настил, борта, тележки
  k.box(12, 0.24, 2.6, dark, 0, 0.9, 0, { parent: g })
  k.box(12, 0.1, 2.7, wood, 0, 1.14, 0, { parent: g })
  for (const s of [-1, 1]) k.box(12, 0.35, 0.06, wood, 0, 1.24, s * 1.33, { parent: g })
  for (const bx of [-4, 4]) k.box(2.4, 0.3, 1.6, dark, bx, 0.36, 0, { parent: g })
  for (const bx of [-4.7, -3.3, 3.3, 4.7])
    for (const s of [-1, 1]) {
      const w = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.1, 14), dark)
      w.rotation.x = Math.PI / 2
      w.position.set(bx, 0.45, s * 0.8)
      g.add(w)
    }
  // ящики и щиты всех цветов спектра (гл. XXX)
  const crate = k.mat('#8a6e4c', { rough: 0.8 })
  for (const [x, z, w, h, d] of [[-4.2, -0.4, 1.6, 1.0, 1.4], [-2.4, 0.5, 1.2, 0.8, 1.0], [-2.6, -0.6, 1.4, 1.3, 1.0], [2.8, 0.2, 2.0, 1.1, 1.8], [4.6, -0.3, 1.2, 0.7, 1.4]] as const) k.box(w, h, d, crate, x, 1.24, z, { parent: g })
  const spectrum = ['#c8321f', '#d8862a', '#e0c840', '#4e8a4a', '#5a9ab8', '#3a4a9a', '#7a4a9a']
  spectrum.forEach((c, i) => k.box(2.2, 1.6 - (i % 3) * 0.25, 0.05, k.mat(c, { rough: 0.8 }), -0.6 + i * 0.18, 1.24, -0.9 + i * 0.26, { parent: g, rx: -14 + i * 2, ry: 6 }))
  rod(k, [3.8, 2.3, 0.6], [4.6, 3.6, 0.2], 0.035, k.mat('#3e6a3a', { rough: 0.7 }), g, 6)
  k.bake(g)
  // третий стул — на ящике, привязан
  const ch = gambsChair(k, 2.8, 0.2, 30, { parent: g }).group
  ch.position.y = 1.24 + 1.1
  return g
}

function station(k: Kit): Station {
  const g = k.group()
  // земля, площадь, газоны
  k.plane(110, 60, k.texN(grassTex('pya', '#727c46'), 110 / 4, 60 / 4, { rough: 1 }), XA + 10, 0, -6, { rx: -90, receive: true, parent: g })
  k.plane(26, 16, k.texN(gravelTex('pya-sq', '#b0a48c'), 26 / 2.4, 16 / 2.4, { rough: 1 }), XA + 26, 0.008, -6, { rx: -90, receive: true, parent: g })
  // перрон: мощёный, с бордюром у пути
  const pav = k.texN(pavingTex(), (PER.x1 - PER.x0) / 2.5, (PER.z1 - PER.z0) / 2.5, { rough: 0.9 })
  k.box(PER.x1 - PER.x0, PER.y, PER.z1 - PER.z0, pav, (PER.x0 + PER.x1) / 2, 0, (PER.z0 + PER.z1) / 2, { parent: g })
  k.box(PER.x1 - PER.x0, 0.06, 0.3, k.mat('#ddd6c6', { rough: 0.8 }), (PER.x0 + PER.x1) / 2, PER.y - 0.05, PER.z1 + 0.02, { parent: g })
  // станционный дом: светлая штукатурка, арочные окна, средний павильон с часами, доска «ПЯТИГОРСК»
  const wall = k.tex(plaster('#e8dcc2', { worn: 0.45, key: 'pya-st' }), [2, 2], { rough: 0.85 })
  const trim = k.mat('#f2ece0', { rough: 0.7 })
  const W = HOUSE.x1 - HOUSE.x0
  const hx = (HOUSE.x0 + HOUSE.x1) / 2
  const holes: [number, number][][] = []
  for (let i = 0; i < 9; i++) {
    if (i === 4) continue
    const x0 = 0.9 + i * 2.3
    const pts: [number, number][] = [[x0, 1.0], [x0 + 1.1, 1.0]]
    for (let j = 0; j <= 8; j++) {
      const a = (j / 8) * Math.PI
      pts.push([x0 + 0.55 + Math.cos(a) * 0.55, 3.0 + Math.sin(a) * 0.55])
    }
    holes.push(pts)
  }
  holes.push([[W / 2 - 0.9, 0], [W / 2 + 0.9, 0], [W / 2 + 0.9, 3.4], [W / 2 - 0.9, 3.4]])
  k.extrude([[0, 0], [W, 0], [W, HOUSE.h], [0, HOUSE.h]], 0.4, wall, HOUSE.x0, PER.y, HOUSE.z, { parent: g, holes })
  k.box(W - 0.4, HOUSE.h, 6, k.mat('#cbbfa6', { rough: 0.9 }), hx, PER.y, HOUSE.z - 3.4, { parent: g })
  const glassM = k.mat('#3a4448', { rough: 0.2, metal: 0.3 })
  for (let i = 0; i < 9; i++) {
    if (i === 4) continue
    k.box(1.1, 2.6, 0.04, glassM, HOUSE.x0 + 0.9 + i * 2.3 + 0.55, PER.y + 1.0, HOUSE.z - 0.25, { parent: g })
    k.box(0.06, 2.4, 0.06, trim, HOUSE.x0 + 0.9 + i * 2.3 + 0.55, PER.y + 1.05, HOUSE.z - 0.2, { parent: g, cast: false })
  }
  k.box(1.8, 3.4, 0.05, k.mat('#4a3a2a', { rough: 0.6 }), hx, PER.y, HOUSE.z - 0.3, { parent: g })
  k.box(W + 0.4, 0.3, 0.6, trim, hx, PER.y + HOUSE.h, HOUSE.z - 0.1, { parent: g })
  roof(k, W + 0.2, 6.6, 1.6, k.tex(roofTin('#6f8574'), [2, 2], { rough: 0.5, metal: 0.25 }), HOUSE.x0 - 0.1, PER.y + HOUSE.h + 0.3, HOUSE.z, { parent: g, over: 0.5 })
  // средний павильон с фронтоном и часами
  const pav2 = k.group(hx, PER.y + HOUSE.h, HOUSE.z, { parent: g })
  k.extrude([[-2.4, 0], [2.4, 0], [2.4, 1.8], [0, 3.0], [-2.4, 1.8]], 0.5, wall, 0, 0, 0.12, { parent: pav2 })
  k.cyl(0.55, 0.55, 0.08, trim, 0, 1.5, 0.14, { parent: pav2, rx: 90, seg: 20 })
  k.cyl(0.47, 0.47, 0.08, k.mat('#f6f2e6', { rough: 0.5 }), 0, 1.5, 0.18, { parent: pav2, rx: 90, seg: 20 })
  const hand = k.mat('#1c1915', { rough: 0.5 })
  const clockM = k.group(0, 1.5, 0.24, { parent: pav2 })
  k.box(0.03, 0.4, 0.01, hand, 0, 0, 0, { parent: clockM, cast: false })
  const clockH = k.group(0, 1.5, 0.245, { parent: pav2 })
  k.box(0.04, 0.27, 0.01, hand, 0, 0, 0, { parent: clockH, cast: false })
  const name = signTex('pya-name', 5, 0.7, [{ text: 'ПЯТИГОРСК', size: 0.48, color: PAPER, serif: true, ls: 0.24 }], { bg: '#24325a', border: PAPER, worn: 0.2, pad: 0.06 })
  k.plane(4.4, 0.62, k.mat('#ffffff', { map: name, rough: 0.5 }), hx, PER.y + 3.95, HOUSE.z + 0.02, { parent: g })
  // колокол на кронштейне
  const brass = k.mat('#c49a42', { rough: 0.3, metal: 0.85 })
  k.box(0.08, 0.08, 0.5, k.mat('#2a2622', { rough: 0.5, metal: 0.4 }), BELL[0], PER.y + 2.7, HOUSE.z + 0.25, { parent: g })
  k.lathe([[0.02, 0], [0.12, 0.02], [0.15, 0.2], [0.09, 0.3], [0.02, 0.32]], brass, BELL[0], PER.y + 2.32, HOUSE.z + 0.45, { parent: g })
  // щит с афишей
  k.box(1.5, 2.1, 0.08, k.mat('#5a4430', { rough: 0.7 }), AFISHA[0], PER.y + 0.6, HOUSE.z + 0.02, { parent: g })
  k.plane(1.3, 1.83, k.mat('#ffffff', { map: afishaTex(), rough: 0.8 }), AFISHA[0], PER.y + 0.6 + 1.05, HOUSE.z + 0.07, { parent: g })
  // вазоны с цветами — «игрушечный перрон»
  const vase = k.mat('#e4dccb', { rough: 0.6 })
  const fl = [k.mat(RED, { rough: 0.7 }), k.mat('#f0e8c8', { rough: 0.7 }), k.mat('#e8c450', { rough: 0.7 })]
  for (const x of [-12, -5.5, 2.5, 6.5, 12.5]) {
    k.lathe([[0.06, 0], [0.22, 0.05], [0.26, 0.35], [0.32, 0.5], [0.3, 0.55]], vase, XA + x, PER.y, PER.z0 + 1.0, { parent: g })
    k.ball(0.3, k.mat('#4e6a34', { rough: 0.9 }), XA + x, PER.y + 0.7, PER.z0 + 1.0, { parent: g, scale: [1, 0.6, 1], seg: 10 })
    for (let j = 0; j < 6; j++) k.ball(0.05, fl[j % 3], XA + x + Math.cos(j) * 0.2, PER.y + 0.85, PER.z0 + 1.0 + Math.sin(j) * 0.2, { parent: g, seg: 6, cast: false })
  }
  for (const x of [-9, 0.5, 9]) bench(k, XA + x, PER.z0 + 0.7, 0, { parent: g })
  // будка «НАРЗАН»
  const kg = k.group(KIOSK[0], PER.y, KIOSK[1], { parent: g })
  k.box(1.8, 2.3, 1.2, k.mat('#7a8e6e', { rough: 0.7 }), 0, 0, 0, { parent: kg })
  k.box(2.1, 0.12, 1.5, k.mat('#5a6a52', { rough: 0.7 }), 0, 2.3, 0.1, { parent: kg })
  k.box(1.7, 0.08, 0.42, k.mat('#d8d0c0', { rough: 0.5 }), 0, 1.05, 0.72, { parent: kg })
  const ks = signTex('pya-narzan', 1.8, 0.5, [{ text: 'НАРЗАН', size: 0.22, color: PAPER, ls: 0.24 }, { text: '5 коп. стакан', size: 0.12, color: '#e8d8a0', serif: true }], { bg: '#24325a', border: PAPER, worn: 0.2, pad: 0.08 })
  k.plane(1.6, 0.44, k.mat('#ffffff', { map: ks, rough: 0.5 }), 0, 1.75, 0.61, { parent: kg })
  for (let i = 0; i < 5; i++) glass(k, kg, -0.6 + i * 0.3, 1.13, 0.78)
  // путь (ближе к зрителю) и забор за ним
  track(k, -60, 60, TRACK_Z)
  // фонари
  k.bake(g)
  // трамвай «ВОКЗАЛ — ЦВЕТНИК» на площади, рельсы к городу
  const rails = k.group(0, 0, 0)
  const railM = k.mat('#8a867c', { rough: 0.3, metal: 0.8 })
  for (const dz of [-TRAM.gauge, TRAM.gauge]) k.box(60, 0.05, 0.07, railM, TRAM_AT[0] + 22, 0.012, TRAM_AT[2] + dz, { parent: rails, cast: false })
  k.bake(rails)
  const tc = tramCar(k, 3, { x: TRAM_AT[0], y: 0, z: TRAM_AT[2], route: false, bow: true })
  const board = signTex('pya-tram', 3.2, 0.5, [{ text: 'ВОКЗАЛ — ЦВЕТНИК', size: 0.3, color: INK, ls: 0.08 }], { bg: '#efe6d0', border: INK, worn: 0.2, pad: 0.05 })
  k.plane(1.3, 0.2, k.mat('#ffffff', { map: board, rough: 0.6 }), TRAM.L / 2 + 0.012, TRAM.top - 0.18, 0, { parent: tc.root, ry: 90 })
  k.plane(1.8, 0.28, k.mat('#ffffff', { map: board, rough: 0.6 }), 0, TRAM.top - 0.22, TRAM.W / 2 + 0.03, { parent: tc.root })
  // дачный поезд справа у перрона (гл. XXXVIII — с платформой бутафории театра Колумба)
  const train = k.group(TRAIN_X, 0, TRACK_Z)
  const loco = locomotive(k, train)
  loco.root.position.x = 15
  const car = carriage(k, { parent: train })
  car.root.position.x = -4
  const flat = columbusFlat(k, train)
  // фонари на перроне
  const lamps: THREE.Mesh[] = []
  for (const x of [-13.5, 4.5]) lamps.push(lampPost(k, XA + x, PER.z1 - 0.5, { h: 3.2 }).globe)
  // деревья за станцией, Машук
  for (const [x, z, h, s] of [[-20, -12, 15, 1], [17, -14, 16, 2], [-26, -6, 14, 3]] as const) poplar(k, XA + x, z, h, { seed: s })
  for (const [x, z, h, s] of [[-17, -4, 6, 4], [15, -9.5, 7, 5]] as const) acacia(k, XA + x, z, h, { seed: s })
  // Машук — один на весь город: над вокзалом, улицей, театром и местом дуэли
  mountain(k, XA + 120, -520, 340, 74, { tex: slopeTex('pya'), seed: 7 })
  farGround(k, XA + 120, -250, 1000, 560)
  return { lamps, tram: tc.root, tramWheels: tc.wheels, train, loco, car, flat, clockM, clockH }
}

// ───────────── B. улица ─────────────

function street(k: Kit): void {
  const g = k.group()
  k.plane(60, 40, k.texN(grassTex('pya-b', '#76804a'), 15, 10, { rough: 1 }), XB, 0.004, -8, { rx: -90, receive: true, parent: g })
  k.plane(60, 7, k.texN(gravelTex('pya-road', '#a89a80'), 60 / 2.4, 7 / 2.4, { rough: 1 }), XB, 0.01, 0.6, { rx: -90, receive: true, parent: g })
  k.plane(60, 2.4, k.texN(gravelTex('pya-walk', '#c0b49c'), 60 / 2.4, 1, { rough: 1 }), XB, 0.016, -3.6, { rx: -90, receive: true, parent: g })
  const wallM = k.tex(plaster('#ece4d2', { worn: 0.5, key: 'pya-house' }), [2, 2], { rough: 0.85 })
  const glassM = k.mat('#33393c', { rough: 0.2, metal: 0.3 })
  const trim = k.mat('#7a6a52', { rough: 0.7 })
  const house = (x: number, w: number, shop?: string) => {
    const hz = -5
    k.box(w, 3.6, 5, wallM, x, 0, hz - 2.5, { parent: g })
    roof(k, w, 5, 1.4, tileRoof(k), x - w / 2, 3.6, hz - 0.0, { parent: g, over: 0.4 })
    const nWin = Math.max(2, Math.floor(w / 2.4))
    for (let i = 0; i < nWin; i++) {
      const wx = x - w / 2 + (i + 0.5) * (w / nWin)
      if (shop && i === 1) continue
      k.box(1.0, 1.4, 0.04, glassM, wx, 1.2, hz + 0.02, { parent: g })
      for (const s of [-1, 1]) k.box(0.4, 1.5, 0.04, k.mat('#6a7a5a', { rough: 0.7 }), wx + s * 0.72, 1.15, hz + 0.05, { parent: g })
      k.box(1.2, 0.08, 0.14, trim, wx, 1.12, hz + 0.08, { parent: g })
    }
    if (shop) {
      // витрина и дверь лавчонки, вывеска
      const sx = x - w / 2 + 1.5 * (w / nWin)
      k.box(1.6, 1.8, 0.05, glassM, sx - 0.3, 0.7, hz + 0.03, { parent: g })
      k.box(0.9, 2.3, 0.05, k.mat('#5a4030', { rough: 0.6 }), sx + 1.0, 0, hz + 0.03, { parent: g })
      const sign = signTex('pya-shop', 4.4, 0.6, [{ text: shop, size: 0.24, color: PAPER, ls: 0.06 }], { bg: '#2a3a2e', border: '#c9a24a', worn: 0.3, pad: 0.05 })
      k.plane(w - 0.6, 0.5, k.mat('#ffffff', { map: sign, rough: 0.6 }), x, 2.95, hz + 0.07, { parent: g })
      // в витрине: тетради, карандаши, квитанционные книжки
      const paper = [k.mat('#e8e0cc', { rough: 0.9 }), k.mat('#8a9aa8', { rough: 0.9 }), k.mat(RED, { rough: 0.9 })]
      for (let i = 0; i < 6; i++) k.box(0.22, 0.3, 0.02, paper[i % 3], sx - 0.9 + i * 0.24, 0.9 + (i % 2) * 0.35, hz - 0.1, { parent: g, rz: (i % 3) * 4 - 4, cast: false })
    }
  }
  house(XB - 14, 7)
  house(SHOP_X - 1, 8, 'ПИСЧЕБУМАЖНЫЕ ТОВАРЫ')
  house(XB + 12, 7.5)
  // каменная тумба на углу
  const stone = k.mat('#b8ae98', { rough: 0.9 })
  k.cyl(0.32, 0.36, 0.55, stone, TUMBA[0], 0, TUMBA[1], { parent: g, seg: 14 })
  k.ball(0.33, stone, TUMBA[0], 0.55, TUMBA[1], { parent: g, scale: [1, 0.45, 1], seg: 14 })
  k.bake(g)
  acacia(k, XB - 7, -3.0, 6, { seed: 21 })
  acacia(k, XB + 8.5, -3.2, 6.6, { seed: 22 })
  poplar(k, XB + 19, -9, 15, { seed: 23 })
  roundTree(k, XB - 20, -9, 8, { seed: 24 })
}

// ───────────── C. летний театр ─────────────

interface Theatre {
  lamps: THREE.Mesh[]
  light: THREE.PointLight
  chair: THREE.Group
  cards: THREE.Group
  lockSign: THREE.Object3D
  /** Бутафория закулисья (щиты, зонтик, тюфяки) — исчезает, когда театр уехал (гл. XXXVIII). */
  props: THREE.Group
  /** Мусор в опустевшем закулисье и бутафорской. */
  litter: THREE.Group
  /** Бутылки монтёра в бутафорской. */
  bottles: THREE.Group
  butafLight: THREE.PointLight
}

function theatre(k: Kit): Theatre {
  const g = k.group()
  k.plane(60, 40, k.texN(gravelTex('pya-c', '#a89c84'), 25, 16, { rough: 1 }), XC + 6, 0.004, -8, { rx: -90, receive: true, parent: g })
  const boards = k.tex(planks('#c8b898', { dir: 'v', n: 10, worn: 0.5, key: 'pya-th' }), [2, 2], { rough: 0.85 })
  const dark = k.mat('#5a4a3a', { rough: 0.8 })
  // фасад: дощатый, высокий фронтон, вывеска, афиши «ЖЕНИТЬБА»
  const fx0 = XC - 6
  const fx1 = XC + 8
  k.extrude([[0, 0], [fx1 - fx0, 0], [fx1 - fx0, 5.4], [(fx1 - fx0) / 2, 7.6], [0, 5.4]], 0.3, boards, fx0, 0, -6, { parent: g, holes: [[[5.6, 0], [8.4, 0], [8.4, 3.0], [5.6, 3.0]]] })
  k.box(fx1 - fx0, 6, 10, k.mat('#a8987c', { rough: 0.9 }), (fx0 + fx1) / 2, 0, -11.4, { parent: g })
  k.box(2.8, 3.0, 0.06, dark, XC + 1, 0, -6.2, { parent: g })
  const name = signTex('pya-theatre', 6, 0.8, [{ text: 'ЛЕТНИЙ ТЕАТР', size: 0.5, color: PAPER, serif: true, ls: 0.16 }], { bg: '#2a2622', border: '#c9a24a', worn: 0.3, pad: 0.06 })
  k.plane(6, 0.8, k.mat('#ffffff', { map: name, rough: 0.6 }), XC + 1, 4.4, -5.68, { parent: g })
  const af = k.mat('#ffffff', { map: afishaTex(), rough: 0.8 })
  for (const x of [XC - 3.6, XC + 5.6]) {
    k.box(1.6, 2.2, 0.06, dark, x, 0.8, -5.66, { parent: g })
    k.plane(1.4, 1.97, af, x, 1.9, -5.6, { parent: g })
  }
  // служебный вход сбоку — заперт
  k.box(1.0, 2.2, 0.06, dark, STAGE_DOOR[0], 0, STAGE_DOOR[1] - 1.0, { parent: g })
  const sd = signTex('pya-stagedoor', 1.4, 0.36, [{ text: 'СЛУЖЕБНЫЙ ВХОД', size: 0.12, color: INK, ls: 0.06 }], { bg: PAPER, border: INK, worn: 0.3, pad: 0.06 })
  k.plane(0.9, 0.24, k.mat('#ffffff', { map: sd, rough: 0.7 }), STAGE_DOOR[0], 2.4, STAGE_DOOR[1] - 0.94, { parent: g })
  k.box(1.6, 3.4, 4.2, boards, STAGE_DOOR[0], 0, STAGE_DOOR[1] - 3.15, { parent: g })
  // закулисье в разрезе: пол, задняя и боковые стены, фанерные щиты, тюфяки, дверь бутафорской
  const { x0, x1, z0, z1, h } = BACK
  const floor = k.tex(planks('#8a7458', { dir: 'h', n: 8, worn: 0.6, key: 'pya-bfloor' }), [2, 2], { rough: 0.85 })
  k.box(x1 - x0, 0.12, z1 - z0, floor, (x0 + x1) / 2, 0, (z0 + z1) / 2, { parent: g })
  k.box(x1 - x0, h, 0.15, boards, (x0 + x1) / 2, 0.12, z0, { parent: g })
  k.box(0.15, h, z1 - z0, boards, x0, 0.12, (z0 + z1) / 2, { parent: g })
  k.box(0.15, h, z1 - z0, boards, x1, 0.12, (z0 + z1) / 2, { parent: g })
  k.box(x1 - x0 + 0.3, 0.12, z1 - z0 + 0.3, k.mat('#6a5a46', { rough: 0.8 }), (x0 + x1) / 2, h + 0.12, (z0 + z1) / 2 - 0.15, { parent: g })
  // бутафория — отдельной группой (в гл. XXXVIII театр уезжает, и её нет)
  const props = k.group()
  // «фанерные прямоугольники цветов спектра» (гл. XXX)
  const spectrum = ['#c8321f', '#d8862a', '#e0c840', '#4e8a4a', '#5a9ab8', '#3a4a9a', '#7a4a9a']
  spectrum.forEach((c, i) => k.box(1.0, 2.0 - (i % 3) * 0.3, 0.04, k.mat(c, { rough: 0.8 }), x0 + 0.8 + i * 0.32, 0.12, z0 + 0.3 + i * 0.05, { parent: props, rz: (i % 2 ? 1 : -1) * 6, rx: -8 }))
  // зелёный зонтик Агафьи Тихоновны, котелок на гвозде
  rod(k, [x0 + 3.6, 0.15, z0 + 0.4], [x0 + 3.9, 1.6, z0 + 0.25], 0.03, k.mat('#3e6a3a', { rough: 0.7 }), props, 6)
  k.ball(0.11, k.mat('#161414', { rough: 0.5 }), x0 + 5.2, 2.2, z0 + 0.2, { parent: props, scale: [1, 0.7, 1], seg: 10 })
  // тюфяки на полу — здесь ночует звуковое оформление
  const mattress = k.mat('#8a7a68', { rough: 1 })
  for (let i = 0; i < 5; i++) k.box(0.8, 0.14, 1.9, mattress, x0 + 1.0 + i * 1.3, 0.12, z1 - 1.6, { parent: props, ry: (i % 2 ? 1 : -1) * 4 })
  k.bake(props)
  // опустевшее закулисье: обрывки афиш, бумага, окурки, разбитая бутылка
  const litter = k.group()
  const paperM = k.mat('#e8e0cc', { rough: 0.9, side: THREE.DoubleSide })
  for (let i = 0; i < 16; i++) k.box(0.22 + (i % 3) * 0.08, 0.01, 0.16, paperM, x0 + 0.6 + ((i * 1.37) % 7.2), 0.13, z0 + 0.5 + ((i * 0.83) % 5), { parent: litter, ry: i * 47, rz: (i % 4) * 4, cast: false })
  k.box(0.9, 0.01, 0.6, k.mat('#c8321f', { rough: 0.8 }), x0 + 2.6, 0.13, z1 - 1.2, { parent: litter, ry: 20, cast: false })
  for (let i = 0; i < 4; i++) k.box(0.05, 0.02, 0.09, k.mat('#2e4a2a', { rough: 0.2, metal: 0.2 }), x0 + 5.1 + i * 0.08, 0.13, z0 + 1.8 + (i % 2) * 0.1, { parent: litter, ry: i * 70, cast: false })
  k.bake(litter)
  litter.visible = false
  // бутафорская — пристройка за задней стеной, правее закулисья; передняя стена — в разрезе
  {
    const b = BUTAF
    const bw = k.group()
    k.box(b.x1 - b.x0, 0.12, b.z1 - b.z0, floor, (b.x0 + b.x1) / 2, 0, (b.z0 + b.z1) / 2, { parent: bw })
    k.box(b.x1 - b.x0, b.h, 0.15, boards, (b.x0 + b.x1) / 2, 0.12, b.z0, { parent: bw })
    k.box(0.15, b.h, b.z1 - b.z0 + 0.15, boards, b.x1, 0.12, (b.z0 + b.z1) / 2, { parent: bw })
    k.box(b.x1 - b.x0 + 0.3, 0.12, b.z1 - b.z0 + 0.3, k.mat('#6a5a46', { rough: 0.8 }), (b.x0 + b.x1) / 2, b.h + 0.12, (b.z0 + b.z1) / 2, { parent: bw })
    // бутафория: свёрнутый ковёр, щит с нарисованным окном, колесо, ящик, корона из картона
    k.cyl(0.22, 0.22, 2.2, k.mat('#7a3a2a', { rough: 0.9 }), b.x0 + 2.6, 0.34, b.z0 + 0.6, { parent: bw, rz: 90, seg: 10 })
    k.box(1.6, 2.0, 0.05, k.mat('#5a9ab8', { rough: 0.8 }), b.x1 - 0.9, 0.12, b.z0 + 0.4, { parent: bw, ry: -20, rx: -6 })
    const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.04, 6, 18), k.mat('#4a3a2a', { rough: 0.8 }))
    wheel.position.set(b.x1 - 0.35, 0.6, b.z0 + 1.6)
    wheel.rotation.y = Math.PI / 2 - 0.3
    bw.add(wheel)
    k.box(0.9, 0.55, 0.7, k.mat('#8a6e4c', { rough: 0.8 }), b.x1 - 1.6, 0.12, b.z1 - 1.1, { parent: bw, ry: 12 })
    k.bake(bw)
  }
  // бутылки монтёра: «обратил все двадцать рублей на покупку простой водки»
  const bottles = k.group()
  const bottleM = k.mat('#3a5a3a', { rough: 0.15, metal: 0.2 })
  for (const [x, z, lie] of [[BUTAF.x1 - 1.4, BUTAF.z1 - 0.9, 0], [BUTAF.x1 - 1.75, BUTAF.z1 - 1.25, 0], [BUTAF.x0 + 2.0, BUTAF.z1 - 0.7, 1], [BUTAF.x0 + 2.6, BUTAF.z1 - 1.5, 1]] as const) {
    const bt = k.group(x, lie ? 0.17 : 0.12, z, { parent: bottles, rz: lie ? 90 : 0, ry: x * 40 })
    k.cyl(0.04, 0.04, 0.2, bottleM, 0, 0, 0, { parent: bt, seg: 10 })
    k.cyl(0.014, 0.04, 0.09, bottleM, 0, 0.2, 0, { parent: bt, seg: 8 })
  }
  bottles.visible = false
  const butafLight = new THREE.PointLight(new THREE.Color('#ffcf8a'), 0, 6, 1.6)
  butafLight.position.set((BUTAF.x0 + BUTAF.x1) / 2 + 0.8, 2.6, (BUTAF.z0 + BUTAF.z1) / 2)
  k.root.add(butafLight)
  k.ball(0.05, k.glow('#ffe6b0'), butafLight.position.x, 2.7, butafLight.position.z, { cast: false })
  rod(k, [butafLight.position.x, BUTAF.h + 0.1, butafLight.position.z], [butafLight.position.x, 2.75, butafLight.position.z], 0.005, k.mat('#1c1a18', { rough: 0.6 }))
  // дверь бутафорской
  k.box(0.95, 2.2, 0.06, dark, x1 - 1.2, 0.12, z0 + 0.1, { parent: g })
  const bt = signTex('pya-butaf', 1.4, 0.32, [{ text: 'БУТАФОРСКАЯ', size: 0.13, color: INK, ls: 0.06 }], { bg: PAPER, border: INK, worn: 0.3, pad: 0.06 })
  k.plane(0.9, 0.2, k.mat('#ffffff', { map: bt, rough: 0.7 }), x1 - 1.2, 2.5, z0 + 0.16, { parent: g })
  k.bake(g)
  const lockSign = k.box(0.12, 0.16, 0.06, k.mat('#5a5650', { rough: 0.4, metal: 0.7 }), x1 - 0.85, 1.05, z0 + 0.17)
  // третий стул — посередине, на нём карты
  const cx = (x0 + x1) / 2 + 0.6
  const cz = (z0 + z1) / 2 + 0.4
  const chair = gambsChair(k, cx, cz, 0).group
  chair.position.y = 0.12
  const cards = k.group(cx, 0.12 + 0.5, cz + 0.05)
  const cardM = k.mat('#f4efe2', { rough: 0.6 })
  for (let i = 0; i < 7; i++) k.box(0.06, 0.003, 0.09, cardM, Math.sin(i * 1.7) * 0.12, i * 0.003, Math.cos(i * 2.3) * 0.1, { parent: cards, ry: i * 23, cast: false })
  k.box(0.07, 0.03, 0.1, k.mat(RED, { rough: 0.6 }), 0.14, 0, -0.1, { parent: cards, cast: false })
  // лампа под потолком, фонари у фасада
  const lampOff = k.mat('#e8e0c8', { rough: 0.3 })
  const lamps: THREE.Mesh[] = []
  rod(k, [cx, h + 0.1, cz], [cx, 2.6, cz], 0.006, k.mat('#1c1a18', { rough: 0.6 }))
  k.cyl(0.05, 0.26, 0.16, k.mat('#2a3a2a', { rough: 0.5 }), cx, 2.45, cz, { seg: 12 })
  lamps.push(k.ball(0.07, lampOff, cx, 2.43, cz, { seg: 10, cast: false }))
  for (const x of [XC - 5, XC + 7]) lamps.push(lampPost(k, x, -4.6, { h: 3.4 }).globe)
  const light = new THREE.PointLight(new THREE.Color('#ffd49a'), 10, 10, 1.4)
  light.position.set(cx, 2.3, cz)
  k.root.add(light)
  roundTree(k, XC - 11, -5, 8, { seed: 31 })
  poplar(k, XC + 23.5, -9, 15, { seed: 32 })
  return { lamps, light, chair, cards, lockSign, props, litter, bottles, butafLight }
}

// ───────────── D. место дуэли ─────────────

function duelSite(k: Kit): void {
  const g = k.group()
  k.plane(70, 50, k.texN(grassTex('pya-d', '#6a7442'), 17, 12, { rough: 1 }), XD, 0.004, -8, { rx: -90, receive: true, parent: g })
  const stone = k.tex(plaster('#cfc8b8', { worn: 0.5, key: 'pya-obel' }), [1.5, 1.5], { rough: 0.85 })
  const dark = k.mat('#4a4640', { rough: 0.6 })
  const [ox, oz] = OBEL
  // ступенчатое основание, постамент, обелиск
  k.box(3.6, 0.3, 3.6, stone, ox, 0, oz, { parent: g })
  k.box(2.8, 0.3, 2.8, stone, ox, 0.3, oz, { parent: g })
  k.box(1.6, 1.4, 1.6, stone, ox, 0.6, oz, { parent: g })
  k.box(1.9, 0.18, 1.9, stone, ox, 2.0, oz, { parent: g })
  const ob = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.62, 4.6, 4, 1), stone)
  ob.rotation.y = Math.PI / 4
  ob.position.set(ox, 2.18 + 2.3, oz)
  ob.castShadow = true
  ob.receiveShadow = true
  g.add(ob)
  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.33, 0.5, 4), stone)
  tip.rotation.y = Math.PI / 4
  tip.position.set(ox, 2.18 + 4.6 + 0.25, oz)
  g.add(tip)
  // медальон с профилем — тёмной бронзой
  k.cyl(0.36, 0.36, 0.06, dark, ox, 1.3, oz + 0.81, { parent: g, rx: 90, seg: 20 })
  k.ball(0.16, k.mat('#5a5048', { rough: 0.5, metal: 0.4 }), ox, 1.32, oz + 0.86, { parent: g, scale: [0.8, 1.1, 0.4], seg: 10 })
  // ограда: четыре столба с орлами, цепи
  const iron = k.mat('#2a2826', { rough: 0.5, metal: 0.5 })
  const corners: [number, number][] = [[-2.6, -2.6], [2.6, -2.6], [2.6, 2.6], [-2.6, 2.6]]
  for (const [cx, cz] of corners) {
    k.box(0.34, 1.3, 0.34, stone, ox + cx, 0, oz + cz, { parent: g })
    // орёл: туловище, голова, распахнутые крылья
    const eg = k.group(ox + cx, 1.32, oz + cz, { parent: g, ry: faceTo(cx, cz, 0, 0) + 180 })
    k.ball(0.14, dark, 0, 0.16, 0, { parent: eg, scale: [0.9, 1.2, 1.3], seg: 10 })
    k.ball(0.07, dark, 0, 0.33, 0.1, { parent: eg, seg: 8 })
    for (const s of [-1, 1]) k.box(0.36, 0.04, 0.18, dark, s * 0.2, 0.28, 0, { parent: eg, rz: s * 30 })
  }
  for (let i = 0; i < 4; i++) {
    const [ax, az] = corners[i]
    const [bx, bz] = corners[(i + 1) % 4]
    const pts: THREE.Vector3[] = []
    for (let j = 0; j <= 12; j++) {
      const t = j / 12
      pts.push(new THREE.Vector3(ox + ax + (bx - ax) * t, 1.05 - Math.sin(t * Math.PI) * 0.35, oz + az + (bz - az) * t))
    }
    const chain = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 16, 0.025, 5), iron)
    g.add(chain)
  }
  k.bake(g)
  for (const [x, z, h, s] of [[-9, -9, 9, 41], [8, -10, 10, 42], [-14, -2, 8, 43], [13, -3, 9, 44]] as const) roundTree(k, XD + x, z, h, { seed: s })
  for (const [x, z, h, s] of [[-18, -14, 16, 45], [17, -15, 15, 46]] as const) poplar(k, XD + x, z, h, { seed: s })
  for (let i = 0; i < 7; i++) bush(k, XD - 15 + i * 5, -12 - (i % 2) * 2, 1.2, { seed: 50 + i })
  const rock = k.mat('#9a9080', { rough: 0.95 })
  boulder(k, rock, XD - 5, 0.2, -1.5, 0.6, { seed: 3, scale: [1.3, 0.6, 1] })
}

// ───────────── люди ─────────────

interface Walker {
  d: Doll
  z: number
  x0: number
  x1: number
  speed: number
}

function people(k: Kit, views: Record<string, View3D>, S: Station, T: Theatre): void {
  let clock = 0
  k.anim((t) => (clock = t))
  const sOf = (L: DollLook) => L.h / 1.75
  const at = (d: Doll, x: number, z: number, turn: number, pose: Pose, y = 0) => {
    d.place(x, z, turn).set({ ...STAND, ...pose })
    d.root.position.y = y
    d.update(clock, 0)
  }
  const ostap = doll(k, OSTAP_DUSTY, 0, 0, STAND)
  const ipp = doll(k, IPP_RAGGED_HAT, 0, 0, STAND)
  k.talker('ostap', ostap)
  k.talker('ipp', ipp)
  const sO = sOf(OSTAP_DUSTY)
  const sI = sOf(IPP_RAGGED_HAT)
  // нарзан в руках, чемоданы туристов, квитанционная книжка и карандаш
  const glassO = inHand(k, ostap, 'R', 0, -0.06, 0.04)
  glass(k, glassO, 0, -0.04, 0, sO)
  const glassI = inHand(k, ipp, 'R', 0, -0.06, 0.04)
  glass(k, glassI, 0, -0.04, 0, sI)
  const caseO = suitcaseInHand(k, ostap.armR.c, sO, '#6a4a32')
  const caseO2 = suitcaseInHand(k, ostap.armL.c, sO, '#3a4a5a')
  const caseI = suitcaseInHand(k, ipp.armR.c, sI, '#7a5a3a')
  const bookO = inHand(k, ostap, 'L', 0, -0.05, 0.05, [80, 0, 0])
  k.box(0.1 * sO, 0.015 * sO, 0.15 * sO, k.mat('#8a7a5a', { rough: 0.9 }), 0, 0, 0, { parent: bookO })
  k.box(0.095 * sO, 0.018 * sO, 0.145 * sO, k.mat('#efe8d6', { rough: 0.95 }), 0.002, 0.01, 0, { parent: bookO })
  const pencil = inHand(k, ostap, 'R', 0, -0.05, 0.04)
  k.cyl(0.004, 0.004, 0.12, k.mat('#c8a040', { rough: 0.6 }), 0, 0, 0.02, { parent: pencil, rx: 70, seg: 5, cast: false })
  // начальница станции: два серебряных галуна на околыше красной фуражки
  const boss = doll(k, NACHST, NACHST_AT[0], NACHST_AT[1], STAND)
  {
    const s = sOf(NACHST)
    const silver = k.mat('#d8dce0', { rough: 0.25, metal: 0.9 })
    for (const dy of [0.0, 0.022]) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.128 * s * 1.0, 0.004 * s, 5, 28), silver)
      ring.rotation.x = Math.PI / 2
      ring.scale.set(1, 1.02, 1)
      ring.position.set(0, 0.085 * s + dy * s, -0.004 * s)
      boss.head.add(ring)
    }
  }
  // курортники на перроне
  const looks: DollLook[] = [KURORT_M[0], KURORT_W[0], KURORT_M[1], KURORT_W[1], KURORT_M[2], KURORT_W[2], KURORT_M[3]]
  const walkers: Walker[] = looks.map((L, i) => ({
    d: doll(k, L, -10 + i * 3, -3.5, { ...STAND, turn: i % 2 ? -90 : 90 }),
    z: PER.z0 + 1.9 + (i % 3) * 1.05,
    x0: PER.x0 + 1.5 + (i % 3),
    x1: PER.x1 - 2.5 - (i % 4),
    speed: 0.7 + (i % 3) * 0.12,
  }))
  for (const w of walkers) w.d.root.position.y = PER.y
  // «туристы-середнячки» с концессионерами-носильщиками
  const tourists = [doll(k, TOURISTS[0], 0, 0, STAND), doll(k, TOURISTS[1], 0, 0, STAND)]
  // звуковое оформление: одни и те же пятеро — спят на тюфяках или играют в карты вокруг стула
  const zvuk = ZVUK.map((L) => doll(k, L, 0, 0, STAND))
  const beds = ZVUK.map((_, i) => lieGroup(k, BACK.x0 + 1.0 + i * 1.3, 0.24, BACK.z1 - 1.0, (i % 2 ? 1 : -1) * 6))
  const cx = T.chair.position.x
  const cz = T.chair.position.z
  const spots = ZVUK.map((_, i) => {
    const a = (i / 5) * Math.PI * 2 + 0.6
    return [cx + Math.sin(a) * 0.95, cz + Math.cos(a) * 0.95] as [number, number]
  })
  const crates = k.group()
  spots.forEach(([x, z], i) => {
    if (i % 2) k.box(0.5, 0.42, 0.4, k.mat('#7a6448', { rough: 0.8 }), x, 0.12, z, { parent: crates, ry: i * 30 })
  })
  // гл. XXXVIII: монтёр взаперти в бутафорской; проводник дачного поезда; Киса — уже нищий, в мятой шляпе
  const mech = doll(k, MECH_SHABBY, BUTAF.x1 - 1.9, BUTAF.z1 - 1.4, STAND)
  const cond = doll(k, CONDUCTOR, HARE[0], TRACK_Z + 0.8, STAND)
  const ippB = doll(k, IPP_BEGGAR_HAT, 0, 0, STAND)
  k.talker('ipp', ippB)

  // ── флаги ──
  const cueP = new Cue()
  const cueC = new Cue()
  const cueB = new Cue()
  let pairSt = '-'
  let crowdOn: boolean | null = null
  let bagsOn: boolean | null = null
  let tramGo = false
  let tramT = 0
  let trainGo = false
  let trainT = 0
  let writing = false
  const setPair = (s: string) => {
    if (s === pairSt) return
    pairSt = s
    const id = cueP.next()
    if (s !== 'sleep' && ostap.root.parent !== k.root) {
      k.root.add(ostap.root)
      k.root.add(ipp.root)
      ostap.life = ipp.life = 1
    }
    ostap.root.visible = s !== ''
    // гл. XXXVIII: Киса — нищий (растоптанный пиджак, мятая шляпа)
    const late = s === 'wait' || s === 'gone' || s === 'fuss' || s === 'hare'
    ipp.root.visible = s !== '' && s !== 'shop' && s !== 'tumba' && !late
    ippB.root.visible = late
    glassI.visible = glassO.visible = s === 'kiosk'
    caseO.visible = caseO2.visible = caseI.visible = s === 'bags'
    bookO.visible = s === 'tumba'
    pencil.visible = s === 'tumba'
    writing = s === 'tumba'
    const py = PER.y
    switch (s) {
      case 'perron':
        at(ostap, XA + 1.2, -2.4, -30, { armL: HIP, armR: HIP, head: [0, -4, 0] }, py)
        at(ipp, XA + 0.2, -2.6, -20, { bow: 4, head: [10, 6, 0] }, py)
        break
      case 'gaze':
        // «Налюбовавшись начальницей»
        at(ostap, NACHST_AT[0] + 2.6, NACHST_AT[1] + 1.4, faceTo(NACHST_AT[0] + 2.6, NACHST_AT[1] + 1.4, NACHST_AT[0], NACHST_AT[1]), { armL: HIP, armR: HIP, head: [0, -4, 0] }, py)
        at(ipp, NACHST_AT[0] + 3.4, NACHST_AT[1] + 1.8, faceTo(NACHST_AT[0] + 3.4, NACHST_AT[1] + 1.8, NACHST_AT[0], NACHST_AT[1]), { armL: ARMS.back, armR: ARMS.back, bow: -4, head: [0, -6, 0] }, py)
        break
      case 'afisha':
        at(ostap, AFISHA[0] + 0.5, HOUSE.z + 1.6, 175, { armL: HIP, armR: [70, -10, 30, 0], head: [0, -10, 0] }, py)
        at(ipp, AFISHA[0] - 0.4, HOUSE.z + 1.7, 185, { armL: ARMS.back, armR: ARMS.back, bow: 6, head: [0, -6, 0] }, py)
        break
      case 'kiosk':
        at(ostap, KIOSK[0] - 0.4, KIOSK[1] + 1.4, 170, { armR: DRINK, armL: HIP, head: [0, -20, 0] }, py)
        at(ipp, KIOSK[0] + 0.6, KIOSK[1] + 1.5, -170, { armR: DRINK, armL: ARMS.down, head: [0, -22, 0] }, py)
        break
      case 'tram':
        at(ostap, TRAM_AT[0] - 3, TRAM_AT[2] + 2.0, 60, {}, 0)
        at(ipp, TRAM_AT[0] - 4, TRAM_AT[2] + 2.3, 60, {}, 0)
        void (async () => {
          await ostap.walkTo(TRAM_AT[0] - 1.6, TRAM_AT[2] + 1.25, 1.0)
          if (cueP.live(id)) ostap.root.visible = false
        })()
        void (async () => {
          await ipp.walkTo(TRAM_AT[0] - 2.2, TRAM_AT[2] + 1.25, 0.9)
          if (cueP.live(id)) ipp.root.visible = false
        })()
        break
      case 'bags':
        // «прокармливаясь переноской багажа туристов-середнячков»
        at(ostap, XA - 9, -2.6, 90, { armR: CARRY, armL: CARRY, bow: 6, head: [0, 8, 0] }, py)
        at(ipp, XA - 10.6, -2.9, 90, { armR: CARRY, bow: 14, head: [0, 14, 0] }, py)
        void ostap.walkTo(XA + 10, -2.6, 0.75)
        void ipp.walkTo(XA + 8.4, -2.9, 0.62)
        break
      case 'shop':
        at(ostap, SHOP_X + 1.0, -3.0, 160, { armR: [40, -10, 50, -20], head: [0, 6, 0] })
        break
      case 'tumba':
        // «около часу сидел на каменной тумбе, перенумеровывая квитанции и расписываясь на каждой из них»
        at(ostap, TUMBA[0], TUMBA[1], 20, { sit: true, seat: 0.66, bow: 18, armL: [56, 10, 80, -40], armR: WRITE, head: [0, 28, 0] })
        break
      case 'door':
        at(ostap, STAGE_DOOR[0] - 0.4, STAGE_DOOR[1] + 0.2, 180, { armR: [60, -10, 20, 0], head: [0, -4, 0] })
        at(ipp, STAGE_DOOR[0] - 1.4, STAGE_DOOR[1] + 0.9, 150, { armL: ARMS.back, armR: ARMS.back, head: [0, 6, 0] })
        break
      case 'wait':
        // «ждали от Мечникова третьего… стула»: у запертой двери бутафорской; Остап стучит
        at(ostap, BACK.x1 - 1.45, BACK.z0 + 0.75, 180, { armR: [100, -10, 60, 0], armL: HIP, head: [0, -4, 0] }, 0.12)
        at(ippB, BACK.x1 - 2.6, BACK.z0 + 1.4, 150, { armL: ARMS.back, armR: ARMS.back, bow: 6, head: [0, 4, 0] }, 0.12)
        break
      case 'gone':
        // театр уехал: пустое закулисье
        at(ostap, (BACK.x0 + BACK.x1) / 2 + 0.6, BACK.z0 + 2.6, 200, { armL: HIP, armR: [70, -30, 40, 0], head: [0, -6, 0] }, 0.12)
        at(ippB, (BACK.x0 + BACK.x1) / 2 - 0.8, BACK.z0 + 3.2, 160, { bow: 10, armL: ARMS.back, armR: ARMS.back, head: [0, 10, 0] }, 0.12)
        break
      case 'fuss':
        // «Остап стал гораздо суетливее, чем прежде»: мечется по пустому закулисью
        at(ippB, (BACK.x0 + BACK.x1) / 2 - 0.8, BACK.z0 + 3.2, 160, { bow: 10, armL: ARMS.back, armR: ARMS.back, head: [0, 10, 0] }, 0.12)
        at(ostap, BACK.x0 + 1.5, BACK.z0 + 2.2, 90, { armL: HIP, head: [0, -6, 0] }, 0.12)
        void (async () => {
          for (let i = 0; cueP.live(id) && i < 30; i++) {
            await ostap.walkTo(i % 2 ? BACK.x0 + 1.5 : BACK.x1 - 1.5, BACK.z0 + 2.0 + (i % 3) * 0.6, 1.7)
            if (!cueP.live(id)) return
            await ostap.pose({ turn: 180, armR: i % 2 ? [90, -30, 40, 0] : HIP }, 0.25)
          }
        })()
        break
      case 'hare':
        // «бездарным железнодорожным зайцем»: лезет в тамбур с полевой стороны, проводник ссаживает
        at(ippB, HARE[0] - 0.2, HARE[1] - 0.5, 160, { armR: [120, -10, 40, 0], bow: 8, head: [0, -12, 0] })
        at(ostap, HARE[0] - 2.9, HARE[1] + 1.0, 110, { armL: HIP, armR: HIP, head: [0, -4, 0] })
        break
      case 'sleep':
        // ночуют на траве у обелиска — навзничь
        bedO.add(ostap.root)
        bedI.add(ipp.root)
        at(ostap, 0, 0, 0, { head: [-30, 0, 0], armL: [20, 30, 120, -60], armR: [10, -10, 20, 0] })
        at(ipp, 0, 0, 0, { head: [30, 0, 0], armL: [30, 10, 60, -40], armR: [30, -10, 60, -40] })
        ostap.life = ipp.life = 0.25
        break
      default:
        ostap.root.visible = ipp.root.visible = false
    }
    void id
  }
  const bedO = lieGroup(k, OBEL[0] + 3.6, 0.12, OBEL[1] + 3.2, -70)
  const bedI = lieGroup(k, OBEL[0] + 4.4, 0.12, OBEL[1] + 4.4, -100)

  const setCrowd = (on: boolean) => {
    if (on === crowdOn) return
    crowdOn = on
    const id = cueC.next()
    walkers.forEach((w, i) => {
      w.d.root.visible = on
      if (!on) return
      at(w.d, w.x0 + ((i * 0.41 + 0.15) % 1) * (w.x1 - w.x0), w.z, i % 2 ? -90 : 90, { head: [((i * 23) % 40) - 20, 0, 0], armL: i % 3 === 0 ? [30, -20, 80, -40] : ARMS.down }, PER.y)
      const loop = async (j: number): Promise<void> => {
        if (!cueC.live(id)) return
        const right = (i + j) % 2 === 0
        await w.d.walkTo(right ? w.x1 : w.x0, w.z + Math.sin(i + j) * 0.25, w.speed)
        if (!cueC.live(id)) return
        await w.d.wait(0.8 + ((i * 5 + j * 3) % 4) * 0.4)
        return loop(j + 1)
      }
      void loop(i)
    })
  }
  const setBags = (on: boolean) => {
    if (on === bagsOn) return
    bagsOn = on
    const id = cueB.next()
    tourists.forEach((d, i) => {
      d.root.visible = on
      if (!on) return
      at(d, XA - 7 + i * 0.8, -2.5 - i * 0.4, 90, { armL: i ? [30, -20, 80, -40] : ARMS.down, head: [i ? -20 : 10, 0, 0] }, PER.y)
      void (async () => {
        await d.walkTo(XA + 12 + i * 0.8, -2.5 - i * 0.4, 0.75)
        void id
      })()
    })
  }
  let theatreSt = '-'
  const setTheatre = (s: string) => {
    if (s === theatreSt) return
    theatreSt = s
    zvuk.forEach((d, i) => {
      d.root.visible = s === 'sleep' || s === 'cards'
      if (s === 'sleep') {
        // «За кулисами ночевали Галкин, Палкин, Малкин, Чалкин и Залкинд»
        beds[i].add(d.root)
        at(d, 0, 0, 0, { head: [i % 2 ? 30 : -30, 0, 0], armL: [10, 10, 30, 0], armR: [20, -10, 60, -30] })
        d.life = 0.25
      } else if (s === 'cards') {
        // «На нем звуковое оформление играло в карты»: на корточках и на ящиках вокруг стула
        k.root.add(d.root)
        const [x, z] = spots[i]
        const turn = faceTo(x, z, cx, cz)
        if (i % 2) at(d, x, z, turn, SITP(0.54, { bow: 14, armL: [56, 10, 70, -30], armR: [40, -10, 60, -20], head: [0, 16, 0] }), 0.12)
        else at(d, x, z, turn, { squat: true, bow: 20, armL: [56, 10, 70, -30], armR: [50, -10, 50, -20], head: [0, 20, 0] }, 0.12)
        d.life = 1
      }
    })
    crates.visible = s === 'cards'
    T.cards.visible = s === 'cards'
    T.lockSign.visible = s === 'locked'
    // гл. XXXVIII: монтёр взаперти — среди бутафории и бутылок; театр уехал — всё пусто
    const gone = s === 'gone'
    T.props.visible = !gone
    T.chair.visible = !gone
    T.litter.visible = gone
    T.bottles.visible = s === 'locked'
    T.butafLight.intensity = s === 'locked' ? 9 : 0
    mech.root.visible = s === 'locked'
    if (s === 'locked') {
      at(mech, BUTAF.x1 - 2.1, BUTAF.z1 - 1.0, -160, SITP(0.2, { bow: 24, lean: 14, armR: [60, -10, 70, -30], armL: [10, 30, 10, 0], head: [-10, 34, 12] }), 0.12)
      mech.life = 0.4
    }
  }
  k.flagHooks.push((f: Flags) => {
    setPair(f.duel === 'sleep' ? 'sleep' : f.pair ?? '')
    setCrowd(f.crowd === '1')
    setBags(f.bags === '1')
    boss.root.visible = f.nachst === '1'
    S.train.visible = f.train === '1' || f.train === 'go'
    S.flat.visible = f.columbus === '1'
    if ((f.train === 'go') !== trainGo) {
      trainGo = f.train === 'go'
      trainT = 0
      S.train.position.x = TRAIN_X
    }
    cond.root.visible = f.conductor === '1'
    if (cond.root.visible) at(cond, HARE[0] + 0.05, TRACK_Z + 0.5, 200, { armR: [80, 40, 10, 0], armL: HIP, head: [0, 8, 0] }, CAR_FLOOR)
    if ((f.tram === 'go') !== tramGo) {
      tramGo = f.tram === 'go'
      tramT = 0
      S.tram.position.x = TRAM_AT[0]
    }
    setTheatre(f.theatre ?? '')
  })
  // начальница у колокола: поправляет фуражку, оглядывает перрон
  at(boss, NACHST_AT[0], NACHST_AT[1], 20, { armL: ARMS.back, armR: [20, -10, 60, -40], head: [-10, -4, 0] }, PER.y)

  // ── покадрово ──
  const hp = new THREE.Vector3()
  const follow = (view: View3D, d: Doll, w = 1.5, h = 1.15) => {
    d.head.getWorldPosition(hp)
    view.at = [hp.x, hp.y - 0.12, hp.z]
    view.w = w
    view.h = h
    let a = d.v.turn ?? 0
    while (a > 180) a -= 360
    while (a < -180) a += 360
    view.yaw = Math.max(-45, Math.min(45, a * 0.6))
    view.pitch = 6
  }
  k.anim((t, dt) => {
    if (ostap.root.visible) follow(views.ostap, ostap)
    if (ipp.root.visible) follow(views.ipp, ipp)
    else if (ippB.root.visible) follow(views.ipp, ippB)
    if (ostap.root.visible && (ipp.root.visible || ippB.root.visible)) {
      const ip = ipp.root.visible ? ipp : ippB
      ostap.head.getWorldPosition(hp)
      const ox = hp.x
      const oy = hp.y
      const oz = hp.z
      ip.head.getWorldPosition(hp)
      views.pair.at = [(ox + hp.x) / 2, Math.min(oy, hp.y) - 0.45, (oz + hp.z) / 2]
      views.pair.w = Math.max(3.4, Math.abs(ox - hp.x) + 2.4)
      views.pair.h = views.pair.w * 0.72
      if (pairSt === 'bags') views.bags.at = [(ox + hp.x) / 2 + 1.0, 1.3, -2.8]
    }
    if (boss.root.visible) {
      boss.v.headY = -10 + Math.sin(t * 0.5) * 30
      boss.head.getWorldPosition(hp)
      views.cap.at = [hp.x, hp.y + 0.12, hp.z]
    }
    // Остап пишет в книжке
    if (writing) ostap.v.armR2 = 96 + Math.sin(t * 9) * 6
    // трамвай уходит к «Цветнику»
    if (tramGo) {
      tramT += dt
      const v = Math.min(tramT * 0.8, 4)
      S.tram.position.x = TRAM_AT[0] + Math.max(0, tramT - 1.2) * v
      for (const w of S.tramWheels) w.rotation.z -= dt * (v / TRAM.wheelR) * (tramT > 1.2 ? 1 : 0)
    }
    // гл. XXXVIII: поезд с бутафорией театра уходит вправо — «через Махач-Кала и Баку»
    if (trainGo) {
      trainT += dt
      const v = Math.min(trainT * 0.5, 6)
      const dist = Math.max(0, trainT - 1.5) * v * 0.5
      S.train.position.x = TRAIN_X + dist
      rollLoco(S.loco, dist)
      rollCar(S.car, dist)
    }
    // Киса лезет на подножку — проводник отпихивает, Киса пятится и снова лезет
    if (pairSt === 'hare' && ippB.root.visible) {
      const c = (t * 0.32) % 1
      const push = c > 0.5 && c < 0.75
      ippB.root.position.x = HARE[0] - 0.2 - (push ? (c - 0.5) * 4 : c > 0.75 ? (1 - c) * 4 : 0)
      ippB.v.armR0 = push ? 40 : 120
      ippB.v.bow = push ? -10 : 8
      cond.v.armR0 = push ? 100 : 60
      cond.v.armR1 = push ? 10 : 40
    }
    if (mech.root.visible) mech.v.headZ = 12 + Math.sin(t * 0.6) * 8
    // часы: воскресный вечер, около семи
    S.clockM.rotation.z = -(t * 0.002) % (Math.PI * 2)
  })
  void CAR_HALF
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  // «Был воскресный вечер. Все было чисто и умыто»
  evening: {
    sky: ['#5a7894', '#c0c2b4', '#f2d2a0'],
    sun: { dir: [-0.6, 0.38, 0.7], color: '#ffdcae', power: 2.8 },
    hemi: { sky: '#d2d6d2', ground: '#5a4c3a', power: 1.2 },
    fog: { color: '#d8ccb0', density: 0.0014 },
    exposure: 1.26,
    sat: 0.5,
    disc: { pos: [-260, 80, -120], r: 9, color: '#ffe4b8', glow: 0.6 },
    vignette: 0.44,
  },
  day: {
    sky: ['#8fa6b8', '#cfd6cf', '#ece4ca'],
    sun: { dir: [0.4, 0.68, 0.6], color: '#fff2d8', power: 3.1 },
    hemi: { sky: '#dcdedc', ground: '#6a5c46', power: 1.2 },
    fog: { color: '#d8d6c8', density: 0.0014 },
    exposure: 1.2,
    sat: 0.46,
    vignette: 0.4,
  },
  night: {
    sky: ['#03060c', '#0b131d', '#18242e'],
    sun: { dir: [-0.4, 0.6, 0.7], color: '#a8bcd4', power: 1.0 },
    hemi: { sky: '#3a4c64', ground: '#141418', power: 1.2 },
    fog: { color: '#0c121a', density: 0.004 },
    exposure: 1.8,
    sat: 0.36,
    disc: { pos: [-60, 90, -260], r: 6, color: '#e6eef4', glow: 0.45 },
    stars: 0.9,
    lit: true,
    ink: '#04070a',
    paper: '#d6dce0',
    vignette: 0.66,
  },
  morning: {
    sky: ['#8fa6b8', '#d2d6cc', '#efe0c0'],
    sun: { dir: [0.7, 0.4, 0.6], color: '#ffe8c4', power: 2.9 },
    hemi: { sky: '#d8dcd8', ground: '#6a5e48', power: 1.15 },
    fog: { color: '#dcd8c8', density: 0.0016 },
    exposure: 1.22,
    sat: 0.46,
    vignette: 0.4,
  },
}

const views: Record<string, View3D> = {
  // A. вокзал
  wide: { at: [XA, 2.8, -4], w: 26, h: 15, pitch: 7 },
  mashuk: { at: [XA + 30, 28, -230], w: 150, h: 100, pitch: 5 },
  perron: { at: [XA, 1.6, -3.8], w: 16, h: 9, pitch: 7 },
  crowd: { at: [XA - 1, 0.9, -3.4], w: 7, h: 4.2, pitch: 10 },
  pair: { at: [XA + 0.7, 1.4, -2.5], w: 3.6, h: 2.6, pitch: 5 },
  girls: { at: [XA + 2, 1.3, -3.6], w: 8, h: 4.6, pitch: 6 },
  nachst: { at: [NACHST_AT[0], PER.y + 1.25, NACHST_AT[1]], w: 2.2, h: 1.9, yaw: 12, pitch: 5 },
  cap: { at: [NACHST_AT[0], PER.y + 1.62, NACHST_AT[1]], w: 0.75, h: 0.6, yaw: 15, pitch: 6 },
  gaze: { at: [NACHST_AT[0] + 1.6, PER.y + 1.1, NACHST_AT[1] + 1.0], w: 5.6, h: 3.4, yaw: 30, pitch: 6 },
  afisha: { at: [AFISHA[0], PER.y + 1.7, HOUSE.z + 0.2], w: 2.4, h: 2.4, pitch: 2 },
  kiosk: { at: [KIOSK[0], PER.y + 1.3, KIOSK[1] + 0.9], w: 4.2, h: 3, yaw: -6, pitch: 5 },
  tram: { at: [TRAM_AT[0] + 2, 2.0, TRAM_AT[2] + 0.5], w: 15, h: 8, pitch: 5 },
  bags: { at: [XA, 1.3, -2.8], w: 9, h: 5.4, pitch: 6 },
  // B. улица
  street: { at: [XB, 2.4, -3], w: 22, h: 12, pitch: 6 },
  shop: { at: [SHOP_X, 1.9, -3.4], w: 9, h: 5.6, pitch: 4 },
  tumba: { at: [TUMBA[0] - 0.2, 0.95, TUMBA[1]], w: 2.6, h: 2.0, yaw: 10, pitch: 8 },
  book: { at: [TUMBA[0], 1.05, TUMBA[1] + 0.2], w: 0.9, h: 0.7, yaw: 15, pitch: 30 },
  // C. театр
  theatre: { at: [XC + 1, 3.4, -5], w: 18, h: 11, pitch: 5 },
  door: { at: [STAGE_DOOR[0] - 0.8, 1.4, STAGE_DOOR[1]], w: 4.4, h: 3.2, pitch: 5 },
  backstage: { at: [(BACK.x0 + BACK.x1) / 2, 1.6, (BACK.z0 + BACK.z1) / 2], w: 9.5, h: 5.6, pitch: 10 },
  cards: { at: [(BACK.x0 + BACK.x1) / 2 + 0.6, 0.9, (BACK.z0 + BACK.z1) / 2 + 0.4], w: 3.4, h: 2.4, pitch: 18 },
  props: { at: [BACK.x1 - 1.4, 1.4, BACK.z0 + 0.8], w: 4, h: 3, pitch: 6 },
  // D. место дуэли
  duel: { at: [XD + 1.5, 2.4, -2.5], w: 12, h: 8, pitch: 6 },
  obelisk: { at: [OBEL[0], 2.8, OBEL[1] + 0.8], w: 5.4, h: 6.4, pitch: 4 },
  sleep: { at: [OBEL[0] + 4, 0.6, OBEL[1] + 3.8], w: 4.4, h: 3, pitch: 24 },
  // гл. XXXVIII
  leave: { at: [TRAIN_X - 6, 2.6, TRACK_Z], w: 30, h: 15, pitch: 5 },
  hare: { at: [HARE[0] - 1.6, 1.6, HARE[1]], w: 7.5, h: 5, yaw: 10, pitch: 6 },
  waitdoor: { at: [BACK.x1 + 0.4, 1.5, BACK.z0 + 0.2], w: 9.4, h: 5.2, yaw: -6, pitch: 9 },
  butaf: { at: [BUTAF.x0 + 3.5, 1.0, BUTAF.z1 - 1.1], w: 5.2, h: 3.6, yaw: 18, pitch: 10 },
  fuss: { at: [(BACK.x0 + BACK.x1) / 2, 1.4, BACK.z0 + 2.6], w: 8.6, h: 5, pitch: 8 },
  // говорящие — за куклой
  ostap: { at: [XA, 1.9, -2.5], w: 1.5, h: 1.15 },
  ipp: { at: [XA, 1.9, -2.5], w: 1.5, h: 1.15 },
}

export const pyatigorsk3d: Scene3D = {
  id: 'pyatigorsk',
  title: 'Пятигорск',
  fov: 30,
  shadow: { center: [XA, 1, -3], size: 22 },
  cast: [OSTAP_DUSTY, IPP_RAGGED_HAT, IPP_BEGGAR_HAT, NACHST, ...KURORT_M, ...KURORT_W, TOURISTS[0], TOURISTS[1], ...ZVUK, MECH_SHABBY, CONDUCTOR],
  defaultTime: 'evening',
  times,
  liveViews: true,
  build(k) {
    const S = station(k)
    street(k)
    const T = theatre(k)
    duelSite(k)
    people(k, pyatigorsk3d.views, S, T)
    // ночью — фонари, лампа за кулисами, огни станции
    k.timed.push((_t, lit) => {
      const on = k.glow('#ffe6b0')
      for (const m of [...S.lamps, ...T.lamps]) m.material = lit ? on : k.mat('#e8e2d2', { rough: 0.25 })
      T.light.intensity = lit ? 10 : 0
    })
    const fill = new THREE.PointLight(new THREE.Color('#fff0dc'), 1.4, 40, 1.1)
    fill.position.set(XA, 6, 12)
    k.root.add(fill)
    const fillD = new THREE.PointLight(new THREE.Color('#9ab0d0'), 2.2, 30, 1.1)
    fillD.position.set(XD + 3, 6, 6)
    k.root.add(fillD)
    k.timed.push((time) => {
      fillD.intensity = time === 'night' ? 2.2 : 0
    })
    void softDisc
    void CARRY
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(pyatigorsk3d.hotspots)) k.ball(0.05, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
  },
  views,
  hotspots: {
    cap: [NACHST_AT[0], PER.y + 1.75, NACHST_AT[1]],
    afisha: [AFISHA[0], PER.y + 1.8, HOUSE.z + 0.1],
    kiosk: [KIOSK[0], PER.y + 1.7, KIOSK[1] + 0.62],
    tumba: [TUMBA[0], 0.5, TUMBA[1] + 0.3],
    obelisk: [OBEL[0], 1.3, OBEL[1] + 0.85],
    props: [BACK.x0 + 1.6, 1.2, BACK.z0 + 0.5],
    butaf: [BACK.x1 - 1.2, 1.4, BACK.z0 + 0.25],
  },
}
