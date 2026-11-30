// Станция «Минеральные Воды» — в объёме (глава XXXV «И др.»). Зритель смотрит с путей (+Z) на перрон и вокзал (−Z).
// «…бывший предводитель и прибыл на уставленную олеандрами в зеленых кадках станцию «Минеральные Воды»
// Северо-Кавказских железных дорог и, стараясь не попадаться на глаза выгружавшимся из поезда колумбовцам, стал искать
// Остапа. Давно уже театр уехал в Пятигорск, разместясь в новеньких дачных вагончиках, а Остапа все не было. Он приехал
// только вечером и нашел Воробьянинова в полном расстройстве»; Остап — «Это не меня, следовательно, согнали
// с буферов вашего поезда в Тихорецкой? Это, значит, не я сидел там три часа, как дурак, ожидая товарного поезда
// с пустыми нарзанными бутылками?»
//
// Вокзал: южный, белёный, с галереей на столбах вдоль фасада; посредине — двухэтажный павильон с часами и доской
// «МИНЕРАЛЬНЫЕ ВОДЫ / Сев.-Кавк. ж. д.»; колокол у входа. Олеандры в зелёных кадках — двумя рядами по перрону.
// Путь — ближе к зрителю: справа стоит поезд из Тихорецкой, слева — тупик дачной линии на Пятигорск с «новенькими
// дачными вагончиками». За вокзалом — тополя, а над ними, вдали, пятиглавый Бештау.
//
// Время: day (приезд, театр уезжает) · evening (Остап приехал «только вечером») · dusk (отъезд дачным поездом).
// Флаги:
//   train   = 1 — поезд из Тихорецкой у перрона (справа) | freight — товарный с ящиками пустых нарзанных бутылок
//   troupe  = unload (колумбовцы выгружаются с вещами и щитами) | dacha (садятся в дачные вагончики)
//   dacha   = 1 — дачный поезд в тупике слева | go — уходит в Пятигорск
//   ipp     = step (сходит с подножки) | hide (за кадкой с олеандром, выглядывает) | search (идёт вдоль перрона) |
//             bench (на скамье, «в полном расстройстве») | up (вскочил навстречу) | listen | go (к дачному поезду)
//   ostap   = arrive (идёт с товарного, пыльный) | rant (кричит, машет руками) | proud («Я кое-что накропал») | go
//   crowd   = 1 — курортная публика на перроне;  nachst = 1 — дежурный в красной фуражке у колокола
// Виды: wide, sign, oleanders, tub, train, unload, umbrella, dacha, dachago, gallery, bench, freight, bottles,
//   mountains; говорящие ostap, ipp — за куклой; pair — оба.
// Предметы: tub (олеандр в зелёной кадке), sign (вывеска станции), dacha (дачные вагончики), bottles (нарзанные бутылки).

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Arm, type Doll, type DollLook, type Pose } from '../../../src/stage3d/doll'
import { roof, type Flags, type Kit, type V3 } from '../../../src/stage3d/kit'
import { canvasTex, plaster, roofTin, signTex, speckle, stains } from '../../../src/stage3d/textures'
import { DEZHURNY, IPP_RAGGED_HAT, KOL_ACTOR, KOL_AGAFYA, KOL_SESTRIN, KOL_SIMBIEVICH, KURORT_M, KURORT_W, NOSILSHCHIK, OSTAP_DUSTY, ZVUK } from './cast/ch35'
import { DACHA, dachaCar, rollDacha, tankLoco } from './parts/dacha'
import { suitcaseInHand } from './parts/luggage'
import { carriage, locomotive, track } from './parts/rail'
import { rod } from './parts/shapes'
import { bench, crown, farGround, grassTex, gravelTex, leafMat, mountain, poplar, slopeTex } from './parts/summer'
import { Cue, inHand } from './parts/town'

const INK = '#1c1915'
const RED = '#c8321f'
const PAPER = '#efe6d0'
const clamp01 = (x: number) => Math.min(1, Math.max(0, x))

// ───────────── размеры ─────────────

const PER = { x0: -26, x1: 28, z0: -8.4, z1: -1.4, y: 0.32 }
const TRACK_Z = 0.9
const HOUSE = { x0: -17, x1: 17, z: -9.2, h: 5.0 }
const GALLERY_Z = -6.6
/** Олеандры в кадках: ряд у галереи и ряд у края перрона. */
const TUBS: [number, number][] = [
  [-14, -6.0],
  [-8.6, -6.0],
  [-3.4, -6.0],
  [4.6, -6.0],
  [9.8, -6.0],
  [15, -6.0],
  [-21, -2.4],
  [-13, -2.4],
  [-5.5, -2.4],
  [6.5, -2.4],
  [13.5, -2.4],
  [21, -2.4],
]
const HIDE_TUB = 2
const BELL: V3 = [-2.4, 0, HOUSE.z + 0.4]
const BENCH: [number, number] = [-12.3, -8.3]
/** Поезд из Тихорецкой — справа; дачный — в тупике слева (паровоз — к Пятигорску, в −X). */
const TRAIN_X = 20
const DACHA_X = -20

const STAND: Pose = { sit: false, legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], bow: 0, lean: 0, twist: 0, head: [0, 0, 0], armL: ARMS.down, armR: ARMS.down }
const HIP: Arm = [-15, 45, 100, -90]
const CARRY: Arm = [6, 6, 6, 0]

// ───────────── фактуры ─────────────

function pavingTex(): THREE.CanvasTexture {
  return canvasTex('mv-paving', 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#c4b8a2'
    ctx.fillRect(0, 0, w, h)
    const n = 8
    for (let r = 0; r < n * 2; r++)
      for (let c = 0; c < n; c++) {
        const x = c * (w / n) + (r % 2 ? w / n / 2 : 0)
        const y = r * (h / n / 2)
        const v = 0.88 + rnd() * 0.18
        ctx.fillStyle = `rgb(${Math.round(196 * v)},${Math.round(184 * v)},${Math.round(160 * v)})`
        ctx.fillRect(x + 2, y + 2, w / n - 4, h / n / 2 - 4)
      }
    stains(ctx, w, h, rnd, 10, 0.12, 0.5)
    speckle(ctx, w, h, rnd, 2000, 0.07)
  })
}

/** Ящик с пустыми нарзанными бутылками — сверху: горлышки рядами. */
function bottlesTex(): THREE.CanvasTexture {
  return canvasTex('mv-bottles', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#8a7050'
    ctx.fillRect(0, 0, w, h)
    for (let r = 0; r < 6; r++)
      for (let c = 0; c < 6; c++) {
        const x = 22 + c * 42
        const y = 22 + r * 42
        ctx.fillStyle = '#2e4a3a'
        ctx.beginPath()
        ctx.arc(x, y, 16, 0, Math.PI * 2)
        ctx.fill()
        ctx.fillStyle = '#6a8a72'
        ctx.beginPath()
        ctx.arc(x - 3, y - 3, 7, 0, Math.PI * 2)
        ctx.fill()
        ctx.fillStyle = '#0e1a14'
        ctx.beginPath()
        ctx.arc(x, y, 4, 0, Math.PI * 2)
        ctx.fill()
      }
    speckle(ctx, w, h, rnd, 400, 0.1)
  })
}

// ───────────── вокзал и перрон ─────────────

interface World {
  lamps: THREE.Mesh[]
  train: THREE.Group
  freight: THREE.Group
  dacha: THREE.Group
  dachaWheels: THREE.Object3D[]
  dachaBodies: THREE.Group[]
}

function world(k: Kit): World {
  const g = k.group()
  // земля, перрон с бордюром
  // у путей — утоптанный щебень и пыль; за вокзалом — трава
  k.plane(160, 30, k.texN(gravelTex('mv-yard', '#aca286'), 40, 7.5, { rough: 1 }), 0, 0, 5, { rx: -90, receive: true, parent: g })
  k.plane(160, 50, k.texN(grassTex('mv', '#7a7c4a'), 16, 5, { rough: 1 }), 0, 0, -35, { rx: -90, receive: true, parent: g })
  const pav = k.texN(pavingTex(), (PER.x1 - PER.x0) / 2.5, (PER.z1 - PER.z0) / 2.5, { rough: 0.9 })
  k.box(PER.x1 - PER.x0, PER.y, PER.z1 - PER.z0, pav, (PER.x0 + PER.x1) / 2, 0, (PER.z0 + PER.z1) / 2, { parent: g })
  k.box(PER.x1 - PER.x0, 0.06, 0.3, k.mat('#ddd6c6', { rough: 0.8 }), (PER.x0 + PER.x1) / 2, PER.y - 0.05, PER.z1 + 0.02, { parent: g })
  // вокзал: белёные стены, окна, средний двухэтажный павильон
  const wall = k.tex(plaster('#eee6d4', { worn: 0.45, key: 'mv-st' }), [2, 2], { rough: 0.85 })
  const trim = k.mat('#d8ccb0', { rough: 0.7 })
  const W = HOUSE.x1 - HOUSE.x0
  k.box(W, HOUSE.h, 7, wall, 0, PER.y, HOUSE.z - 3.5, { parent: g })
  const glass = k.mat('#2e3438', { rough: 0.2, metal: 0.3 })
  for (let i = 0; i < 10; i++) {
    const x = HOUSE.x0 + 1.8 + i * 3.4
    if (Math.abs(x) < 4.5) continue
    k.box(1.3, 2.3, 0.05, glass, x, PER.y + 1.1, HOUSE.z + 0.01, { parent: g })
    k.box(1.5, 0.1, 0.12, trim, x, PER.y + 3.42, HOUSE.z + 0.04, { parent: g })
  }
  roof(k, W + 0.2, 7, 1.4, k.tex(roofTin('#9a5a3e'), [2, 2], { rough: 0.7 }), HOUSE.x0 - 0.1, PER.y + HOUSE.h, HOUSE.z, { parent: g, over: 0.5 })
  // павильон
  const pv = k.group(0, PER.y, HOUSE.z, { parent: g })
  k.box(9, 8.6, 7.6, wall, 0, 0, -3.6, { parent: pv })
  k.box(2.4, 3.2, 0.06, k.mat('#4a3a2a', { rough: 0.6 }), 0, 0, 0.22, { parent: pv })
  for (const x of [-2.8, 2.8]) k.box(1.4, 2.4, 0.05, glass, x, 5.4, 0.22, { parent: pv })
  k.box(9.4, 0.3, 0.4, trim, 0, 8.6, 0.05, { parent: pv })
  roof(k, 9.2, 7.6, 1.8, k.tex(roofTin('#9a5a3e'), [2, 2], { rough: 0.7 }), -4.6, 8.9, 0.2, { parent: pv, over: 0.4 })
  const name = signTex('mv-name', 7, 1.2, [
    { text: 'МИНЕРАЛЬНЫЕ ВОДЫ', size: 0.5, color: PAPER, serif: true, ls: 0.16 },
    { text: 'Сев.-Кавк. ж. д.', size: 0.24, color: '#e8d8a0', serif: true, ls: 0.1 },
  ], { bg: '#24325a', border: PAPER, worn: 0.2, pad: 0.06 })
  k.plane(6.6, 1.13, k.mat('#ffffff', { map: name, rough: 0.5 }), 0, 3.9, 0.26, { parent: pv })
  // часы на павильоне
  k.cyl(0.5, 0.5, 0.08, trim, 0, 7.4, 0.24, { parent: pv, rx: 90, seg: 20 })
  k.cyl(0.43, 0.43, 0.08, k.mat('#f6f2e6', { rough: 0.5 }), 0, 7.4, 0.28, { parent: pv, rx: 90, seg: 20 })
  k.box(0.03, 0.34, 0.01, k.mat(INK), 0, 7.4, 0.33, { parent: pv, cast: false, rz: 150 })
  k.box(0.04, 0.24, 0.01, k.mat(INK), 0, 7.4, 0.34, { parent: pv, cast: false, rz: 40 })
  // галерея: навес на точёных столбах вдоль фасада
  const col = k.mat('#f2ece0', { rough: 0.6 })
  for (let x = HOUSE.x0 + 0.6; x <= HOUSE.x1 - 0.5; x += 2.75) {
    if (Math.abs(x) < 4.4) continue
    k.cyl(0.11, 0.13, 3.5, col, x, PER.y, GALLERY_Z, { parent: g, seg: 10 })
  }
  for (const s of [-1, 1]) {
    const x0 = s < 0 ? HOUSE.x0 : 4.5
    const x1 = s < 0 ? -4.5 : HOUSE.x1
    const c = k.box(x1 - x0 + 0.4, 0.12, HOUSE.z - GALLERY_Z - 0.4, k.tex(roofTin('#6f8574'), [2, 2], { rough: 0.5, metal: 0.25 }), (x0 + x1) / 2, PER.y + 3.62, (HOUSE.z + GALLERY_Z) / 2 - 0.1, { parent: g })
    c.rotation.x = -6 * (Math.PI / 180)
    k.box(x1 - x0 + 0.4, 0.22, 0.12, trim, (x0 + x1) / 2, PER.y + 3.5, GALLERY_Z + 0.05, { parent: g })
  }
  // колокол на кронштейне у входа
  const brass = k.mat('#c49a42', { rough: 0.3, metal: 0.85 })
  k.box(0.08, 0.08, 0.5, k.mat('#2a2622', { rough: 0.5, metal: 0.4 }), BELL[0], PER.y + 2.7, HOUSE.z + 0.25, { parent: g })
  k.lathe([[0.02, 0], [0.12, 0.02], [0.15, 0.2], [0.09, 0.3], [0.02, 0.32]], brass, BELL[0], PER.y + 2.32, HOUSE.z + 0.45, { parent: g })
  // скамьи в галерее
  for (const x of [BENCH[0], -6.8, 8.5, 13.5]) bench(k, x, BENCH[1], 0, { parent: g })
  // олеандры в зелёных кадках
  const tubM = k.mat('#3e6a44', { rough: 0.6 })
  const hoop = k.mat('#2a2622', { rough: 0.5, metal: 0.5 })
  const leaf = leafMat(k, '#5a7a4a')
  const pink = k.mat('#e66a8c', { rough: 0.7 })
  const white = k.mat('#f4ece6', { rough: 0.7 })
  for (const [i, [x, z]] of TUBS.entries()) {
    k.box(0.72, 0.62, 0.72, tubM, x, PER.y, z, { parent: g })
    for (const y of [0.1, 0.48]) k.box(0.76, 0.05, 0.76, hoop, x, PER.y + y, z, { parent: g, cast: false })
    crown(k, leaf, x, PER.y + 1.45, z, 0.7, { parent: g, seed: 70 + i, n: 7, flat: 1.1, stretch: [0.9, 1.5, 0.9] })
    for (let j = 0; j < 22; j++) {
      const a = j * 2.4 + i
      const r = 0.48 + ((j * 37) % 10) * 0.02
      k.ball(0.075, j % 4 === 3 ? white : pink, x + Math.cos(a) * r, PER.y + 1.05 + ((j * 13) % 9) * 0.11, z + Math.sin(a) * r * 0.9, { parent: g, seg: 6, cast: false })
    }
  }
  // путь
  track(k, -70, 70, TRACK_Z)
  k.bake(g)
  // тополя за вокзалом, газон; вдали — пятиглавый Бештау
  for (const [x, z, h, s] of [[-24, -18, 17, 1], [-13, -20, 18, 2], [12, -19, 17, 3], [25, -17, 16, 4], [32, -22, 18, 5], [-33, -15, 15, 6]] as const) poplar(k, x, z, h, { seed: s })
  const slope = slopeTex('mv')
  const B = k.group(-90, 0, -440)
  mountain(k, 0, 0, 120, 62, { parent: B, tex: slope, seed: 3 })
  for (const [x, z, r, h] of [[-120, 40, 80, 58], [110, 30, 85, 62], [-60, -60, 70, 52], [70, -70, 75, 56]] as const) mountain(k, x, z, r, h, { parent: B, tex: slope, seed: 11 + x })
  mountain(k, 260, -520, 120, 34, { tex: slope, seed: 23 })
  farGround(k, 0, -300, 1200, 560, '#7a7a4c')
  // фонари на перроне
  const lamps: THREE.Mesh[] = []
  for (const x of [-18, -6, 6, 18]) {
    const p = new THREE.Group()
    p.position.set(x, PER.y, PER.z1 - 0.5)
    k.root.add(p)
    const iron = k.mat('#22201d', { rough: 0.5, metal: 0.5 })
    k.cyl(0.05, 0.08, 3.3, iron, 0, 0, 0, { parent: p, seg: 8 })
    lamps.push(k.ball(0.18, k.mat('#e8e2d2', { rough: 0.25 }), 0, 3.45, 0, { parent: p, seg: 12, cast: false }))
  }
  // поезд из Тихорецкой (справа): паровоз и два вагона
  const train = k.group(TRAIN_X, 0, TRACK_Z)
  {
    const loco = locomotive(k, train)
    loco.root.position.x = 34
    for (const x of [18.6, 4.2]) {
      const car = carriage(k, { parent: train })
      car.root.position.x = x
    }
  }
  // товарный с пустыми нарзанными бутылками: открытая платформа с ящиками
  const freight = k.group(TRAIN_X + 4, 0, TRACK_Z)
  {
    const fg = k.group(0, 0, 0, { parent: freight })
    const dark = k.mat('#2a2420', { rough: 0.8 })
    const wood = k.mat('#6a5440', { rough: 0.9 })
    k.box(9, 0.22, 2.6, dark, 0, 1.0, 0, { parent: fg })
    for (const s of [-1, 1]) k.box(9, 0.5, 0.08, wood, 0, 1.22, s * 1.26, { parent: fg })
    const crateSide = k.mat('#8a7050', { rough: 0.9 })
    const crateTop = k.mat('#ffffff', { map: bottlesTex(), rough: 0.8 })
    for (let i = 0; i < 14; i++) {
      const x = -3.8 + (i % 7) * 1.25
      const z = i < 7 ? -0.6 : 0.6
      const y = 1.22 + (i % 3 === 0 ? 0.42 : 0)
      k.box(1.1, 0.4, 1.0, crateSide, x, y, z, { parent: fg })
      k.plane(1.06, 0.96, crateTop, x, y + 0.405, z, { parent: fg, rx: -90 })
    }
    for (const x of [-3, 3]) for (const s of [-1, 1]) k.cyl(0.42, 0.42, 0.1, k.mat('#2e2c2a', { rough: 0.5, metal: 0.4 }), x, 0.42, s * 0.8, { parent: fg, rx: 90, seg: 16 })
    k.bake(fg)
  }
  // дачный поезд в тупике слева: танк-паровоз и три новеньких вагончика, паровоз — в −X
  const dacha = k.group(DACHA_X, 0, TRACK_Z)
  dacha.rotation.y = Math.PI
  const dachaWheels: THREE.Object3D[] = []
  const dachaBodies: THREE.Group[] = []
  {
    const loco = tankLoco(k, dacha)
    loco.root.position.x = 4.2 + 3 * DACHA.pitch
    dachaWheels.push(...loco.wheels)
    ;['#5e8a5a', '#6a8aa0', '#5e8a5a'].forEach((c, i) => {
      const car = dachaCar(k, { parent: dacha, color: c, key: 'mv' + i })
      car.root.position.x = i * DACHA.pitch
      dachaWheels.push(...car.wheels)
      dachaBodies.push(car.body)
    })
  }
  return { lamps, train, freight, dacha, dachaWheels, dachaBodies }
}

// ───────────── люди ─────────────

function people(k: Kit, views: Record<string, View3D>, Wd: World): void {
  let clock = 0
  const tmp = new THREE.Vector3()
  const at = (d: Doll, x: number, z: number, turn: number, pose: Pose, y = PER.y) => {
    d.place(x, z, turn).set({ ...STAND, ...pose })
    d.root.position.y = y
    d.update(clock, 0)
  }
  const ipp = doll(k, IPP_RAGGED_HAT, 0, 0, STAND)
  const ostap = doll(k, OSTAP_DUSTY, 0, 0, STAND)
  k.talker('ipp', ipp)
  k.talker('ostap', ostap)
  const sI = IPP_RAGGED_HAT.h / 1.75
  const boss = doll(k, DEZHURNY, BELL[0] + 0.8, HOUSE.z + 1.6, STAND)
  const porter = doll(k, NOSILSHCHIK, 0, 0, STAND)
  const porterCase = suitcaseInHand(k, porter.armR.c, NOSILSHCHIK.h / 1.75, '#5a3e2a')
  // колумбовцы: Агафья Тихоновна с зелёным зонтиком, режиссёр, Симбиевич, актёр; звуковое оформление — двое
  const troupeLooks: DollLook[] = [KOL_AGAFYA, KOL_SESTRIN, KOL_SIMBIEVICH, KOL_ACTOR, ZVUK[0], ZVUK[3]]
  const troupe = troupeLooks.map((L) => doll(k, L, 0, 0, STAND))
  {
    const h = inHand(k, troupe[0], 'R', 0, -0.05, 0.03)
    const s = KOL_AGAFYA.h / 1.75
    rod(k, [0, 0, 0], [0, 0.75 * s, 0.1 * s], 0.008 * s, k.mat('#2a2018', { rough: 0.6 }), h, 5)
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.42 * s, 0.22 * s, 12, 1, true), k.mat('#3e7a3a', { rough: 0.7, side: THREE.DoubleSide }))
    cone.position.set(0, 0.7 * s, 0.09 * s)
    h.add(cone)
  }
  // у Симбиевича — фанерный щит «вещественного оформления», у звукового оформления — чемоданы
  const shield = k.box(0.9, 1.3, 0.03, k.mat(RED, { rough: 0.8 }), 0, -0.7, 0.08, { parent: inHand(k, troupe[2], 'L', 0, -0.05, 0.05) })
  void shield
  suitcaseInHand(k, troupe[4].armR.c, ZVUK[0].h / 1.75, '#3a4a5a')
  suitcaseInHand(k, troupe[5].armR.c, ZVUK[3].h / 1.75, '#6a4a32')
  const kur = [doll(k, KURORT_M[0], 0, 0, STAND), doll(k, KURORT_W[0], 0, 0, STAND)]
  void sI

  // ── флаги ──
  const cueI = new Cue()
  const cueO = new Cue()
  const cueT = new Cue()
  let ippSt = '?'
  let ostSt = '?'
  let trSt = '?'
  let dachaSt = '?'
  let dachaT = 0
  let rant = false
  let crowdOn: boolean | null = null
  const [hx, hz] = TUBS[HIDE_TUB]
  const setIpp = (s: string) => {
    if (s === ippSt) return
    ippSt = s
    const id = cueI.next()
    ipp.root.visible = s !== ''
    ipp.life = s === 'bench' ? 0.4 : 1
    switch (s) {
      case 'step':
        // сходит с подножки жёсткого вагона
        at(ipp, TRAIN_X + 4.2 - 6.58, PER.z1 + 0.2, 180, { bow: 8, head: [0, 10, 0] })
        void ipp.walkTo(TRAIN_X - 4.5, PER.z1 - 1.8, 0.8)
        break
      case 'hide':
        // «стараясь не попадаться на глаза выгружавшимся из поезда колумбовцам» — за кадкой
        at(ipp, hx - 0.35, hz - 0.75, 150, { bow: 26, head: [20, -10, 0], armL: [40, 10, 60, -20], armR: ARMS.front })
        break
      case 'search':
        at(ipp, -2, -4.2, -90, { head: [20, 0, 0] })
        void (async () => {
          for (const [x, z] of [
            [-10, -4.4],
            [-16, -3.8],
          ] as [number, number][]) {
            if (!cueI.live(id)) return
            await ipp.walkTo(x, z, 0.8)
            if (!cueI.live(id)) return
            await ipp.pose({ head: [60, -6, 0] }, 0.6)
            await ipp.wait(0.6)
            await ipp.pose({ head: [-50, -6, 0] }, 0.8)
          }
        })()
        break
      case 'bench':
        // «в полном расстройстве»: на скамье, понурившись
        at(ipp, BENCH[0] - 0.3, BENCH[1] + 0.18, 0, { sit: true, seat: 0.45, bow: 30, head: [0, 30, 0], armL: [50, -10, 120, -40], armR: [50, -10, 120, -40] })
        break
      case 'up':
        at(ipp, BENCH[0] - 0.4, BENCH[1] + 1.0, 50, { bow: -4, head: [0, -6, 0], armL: [50, 20, 70, -30], armR: [50, 20, 70, -30] })
        break
      case 'listen':
        at(ipp, BENCH[0] - 0.4, BENCH[1] + 1.0, 50, { bow: 12, head: [0, 14, 0], armL: ARMS.front, armR: ARMS.front })
        break
      case 'go':
        at(ipp, BENCH[0] - 0.4, BENCH[1] + 1.0, -90, {})
        void ipp.walkTo(DACHA_X + 1.5, PER.z1 - 0.9, 1.0)
        break
      default:
        ipp.root.visible = false
    }
  }
  const setOstap = (s: string) => {
    if (s === ostSt) return
    ostSt = s
    const id = cueO.next()
    ostap.root.visible = s !== ''
    rant = s === 'rant'
    switch (s) {
      case 'arrive':
        // «Он приехал только вечером»: с товарного, по перрону — к скамье
        at(ostap, 16, -3.0, -90, { head: [0, -4, 0] })
        void ostap.walkTo(BENCH[0] + 0.9, BENCH[1] + 2.0, 1.1)
        break
      case 'rant':
        at(ostap, BENCH[0] + 0.9, BENCH[1] + 2.0, -130, { bow: 6, head: [0, -8, 0], armL: HIP, armR: [70, 20, 60, -20] })
        break
      case 'proud':
        at(ostap, BENCH[0] + 0.9, BENCH[1] + 2.0, -130, { bow: -4, head: [0, -12, 0], armL: HIP, armR: ARMS.chest })
        break
      case 'go':
        at(ostap, BENCH[0] + 0.9, BENCH[1] + 2.0, -90, {})
        void (async () => {
          await ostap.walkTo(DACHA_X + 3.0, PER.z1 - 0.8, 1.2)
          if (cueO.live(id)) ostap.v.turn = 180
        })()
        break
      default:
        ostap.root.visible = false
    }
  }
  const setTroupe = (s: string) => {
    if (s === trSt) return
    trSt = s
    const id = cueT.next()
    troupe.forEach((d, i) => {
      d.root.visible = s !== ''
      if (s === 'unload') {
        // выгружаются из вагонов на перрон
        at(d, TRAIN_X + 4.2 - 6.58 + (i % 3) * 0.5, PER.z1 - 0.6 - (i % 3) * 0.6, -90 + (i % 2 ? 20 : -20), { head: [((i * 29) % 50) - 25, -4, 0], armL: i === 0 ? ARMS.down : CARRY })
        void d.walkTo(TRAIN_X - 9 + i * 1.4, PER.z1 - 2.2 - (i % 2) * 0.9, 0.7)
      } else if (s === 'dacha') {
        // садятся в дачные вагончики слева
        at(d, TRAIN_X - 9 + i * 1.4, PER.z1 - 2.2 - (i % 2) * 0.6, -90, {})
        void (async () => {
          await d.walkTo(DACHA_X - 2 - i * 2.4, PER.z1 - 0.6, 1.05 + (i % 3) * 0.1)
          if (cueT.live(id)) d.root.visible = false
        })()
      }
    })
    porter.root.visible = s === 'unload'
    porterCase.visible = s === 'unload'
    if (s === 'unload') {
      at(porter, TRAIN_X - 1, PER.z1 - 1.0, -90, { armR: CARRY, bow: 6 })
      void porter.walkTo(TRAIN_X - 14, PER.z1 - 1.4, 0.9)
    }
  }
  const setDacha = (s: string) => {
    if (s === dachaSt) return
    dachaSt = s
    Wd.dacha.visible = s !== ''
    Wd.dacha.position.x = DACHA_X
    dachaT = 0
  }
  k.flagHooks.push((f: Flags) => {
    setIpp(f.ipp ?? '')
    setOstap(f.ostap ?? '')
    setTroupe(f.troupe ?? '')
    setDacha(f.dacha ?? '')
    Wd.train.visible = f.train === '1'
    Wd.freight.visible = f.train === 'freight'
    boss.root.visible = f.nachst === '1'
    const crowd = f.crowd === '1'
    if (crowd !== crowdOn) {
      crowdOn = crowd
      kur.forEach((d, i) => {
        d.root.visible = crowd
        if (!crowd) return
        at(d, -16 + i * 22, -4.6 + i * 0.8, i ? -90 : 90, {})
        void d.walkTo(i ? -12 : 14, -4.4 + i * 0.6, 0.6)
      })
    }
  })
  at(boss, BELL[0] + 0.8, HOUSE.z + 1.6, 20, { armL: ARMS.back, armR: [20, -10, 60, -40], head: [-10, -4, 0] })

  const follow = (v: View3D, d: Doll, o: { w: number; h: number; yaw?: number; pitch?: number; dy?: number }) => {
    if (!d.root.visible) return
    d.head.getWorldPosition(tmp)
    v.at = [tmp.x, tmp.y - (o.dy ?? 0.2), tmp.z]
    v.w = o.w
    v.h = o.h
    let a = d.v.turn ?? 0
    while (a > 180) a -= 360
    while (a < -180) a += 360
    v.yaw = o.yaw ?? Math.max(-40, Math.min(40, a * 0.5))
    v.pitch = o.pitch ?? 6
  }
  k.anim((t, dt) => {
    clock = t
    // Остап кричит: «Вы — свинья, гражданин предводитель!»
    if (rant) {
      ostap.v.armR0 = 80 + Math.sin(t * 3.4) * 40
      ostap.v.armR1 = 20 + Math.sin(t * 2.1) * 15
      ostap.v.headY = Math.sin(t * 1.3) * 12
    }
    // дачный поезд уходит в Пятигорск (в −X), вагончики дрожат
    if (dachaSt === 'go') {
      dachaT += dt
      const d = Math.max(0, dachaT - 1) ** 2 * 0.5
      Wd.dacha.position.x = DACHA_X - d
      rollDacha(Wd.dachaWheels, d)
    }
    if (dachaSt !== '') Wd.dachaBodies.forEach((b, i) => (b.position.y = dachaSt === 'go' ? Math.abs(Math.sin(t * 13 + i)) * 0.02 : 0))
    if (Wd.dacha.position.x < DACHA_X - 120) Wd.dacha.visible = false
    // живые виды
    follow(views.ipp, ipp, { w: 1.8, h: 1.4, yaw: ippSt === 'hide' ? -36 : undefined })
    follow(views.ostap, ostap, { w: 1.8, h: 1.4 })
    if (ipp.root.visible && ostap.root.visible) {
      ostap.head.getWorldPosition(tmp)
      const ox = tmp.x
      const oz = tmp.z
      ipp.head.getWorldPosition(tmp)
      views.pair.at = [(ox + tmp.x) / 2, PER.y + 1.1, (oz + tmp.z) / 2]
      views.pair.w = Math.max(3.4, Math.abs(ox - tmp.x) + 2.4)
      views.pair.h = views.pair.w * 0.72
    } else if (ipp.root.visible) {
      ipp.head.getWorldPosition(tmp)
      views.pair.at = [tmp.x, PER.y + 1.1, tmp.z]
    }
    if (troupe[0].root.visible) {
      troupe[0].head.getWorldPosition(tmp)
      views.umbrella.at = [tmp.x, tmp.y + 0.1, tmp.z]
    }
    if (dachaSt === 'go') views.dachago.at = [Math.max(DACHA_X - 60, Wd.dacha.position.x - 12), 2.2, TRACK_Z]
    void clamp01
  })
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  // южный июльский день
  day: {
    sky: ['#86a6c4', '#cfd8d8', '#efe6cc'],
    sun: { dir: [0.4, 0.75, 0.55], color: '#fff2d6', power: 3.3 },
    hemi: { sky: '#e6e6dc', ground: '#6a5c44', power: 1.25 },
    fog: { color: '#e0dccc', density: 0.0016 },
    exposure: 1.14,
    sat: 0.48,
    clouds: { color: '#ffffff', opacity: 0.4 },
    vignette: 0.4,
  },
  // «Он приехал только вечером»
  evening: {
    sky: ['#4a5a7a', '#c4a48a', '#f2c088'],
    sun: { dir: [-0.7, 0.3, 0.6], color: '#ffc08a', power: 2.6 },
    hemi: { sky: '#d0b8a4', ground: '#4a3a2c', power: 1.15 },
    fog: { color: '#dcbca0', density: 0.0018 },
    exposure: 1.22,
    sat: 0.5,
    disc: { pos: [-300, 70, -160], r: 8, color: '#ffdca8', glow: 0.6 },
    lit: true,
    vignette: 0.46,
  },
  // сумерки: отъезд дачным поездом
  dusk: {
    sky: ['#232c44', '#7a6a7a', '#d89a74'],
    sun: { dir: [-0.6, 0.2, 0.6], color: '#e8a078', power: 1.6 },
    hemi: { sky: '#8a8a9a', ground: '#2a2420', power: 1.2 },
    fog: { color: '#8a7a7a', density: 0.002 },
    exposure: 1.45,
    sat: 0.44,
    stars: 0.2,
    lit: true,
    vignette: 0.55,
  },
}

const [TX, TZ] = TUBS[HIDE_TUB]
const views: Record<string, View3D> = {
  wide: { at: [0, 3.2, -4.5], w: 28, h: 16, pitch: 7 },
  sign: { at: [0, PER.y + 4.0, HOUSE.z + 0.3], w: 8, h: 4.2, pitch: 2 },
  oleanders: { at: [-6, 1.5, -4.4], w: 13, h: 7, yaw: 10, pitch: 9 },
  tub: { at: [TUBS[1][0], 1.2, TUBS[1][1]], w: 2.6, h: 2.3, yaw: 12, pitch: 10 },
  train: { at: [TRAIN_X + 16, 2.6, TRACK_Z], w: 30, h: 12, pitch: 6 },
  unload: { at: [TRAIN_X - 6, 1.6, -2.8], w: 13, h: 7.4, yaw: -6, pitch: 9 },
  umbrella: { at: [TRAIN_X - 6, 2.0, -3], w: 2.8, h: 2.4, yaw: -10, pitch: 6 },
  hide: { at: [TX - 0.2, 1.3, TZ - 0.4], w: 3.4, h: 2.6, yaw: -38, pitch: 8 },
  dacha: { at: [DACHA_X - 13, 2.2, TRACK_Z], w: 30, h: 11, yaw: 4, pitch: 6 },
  dachago: { at: [DACHA_X - 13, 2.2, TRACK_Z], w: 30, h: 11, yaw: 4, pitch: 6 },
  gallery: { at: [-9, 2.0, -7.2], w: 12, h: 6.5, yaw: 8, pitch: 6 },
  bench: { at: [BENCH[0], 1.0, BENCH[1] + 0.3], w: 3.4, h: 2.6, yaw: 4, pitch: 8 },
  freight: { at: [TRAIN_X + 2, 2.0, TRACK_Z], w: 15, h: 7.4, yaw: 8, pitch: 10 },
  bottles: { at: [TRAIN_X + 4, 1.8, TRACK_Z], w: 3.2, h: 2.4, yaw: 10, pitch: 34 },
  mountains: { at: [-80, 28, -380], w: 300, h: 110, pitch: 2 },
  pair: { at: [BENCH[0] + 0.5, 1.2, BENCH[1] + 1.0], w: 3.6, h: 2.6, pitch: 6 },
  ostap: { at: [BENCH[0] + 1.2, 1.9, BENCH[1] + 1.5], w: 1.8, h: 1.4 },
  ipp: { at: [BENCH[0], 1.4, BENCH[1]], w: 1.8, h: 1.4 },
}

export const minvody3d: Scene3D = {
  id: 'minvody',
  title: 'Минеральные Воды',
  fov: 30,
  shadow: { center: [0, 1, -4], size: 24 },
  cast: [IPP_RAGGED_HAT, OSTAP_DUSTY, DEZHURNY, NOSILSHCHIK, KOL_AGAFYA, KOL_SESTRIN, KOL_SIMBIEVICH, KOL_ACTOR, ZVUK[0], ZVUK[3], KURORT_M[0], KURORT_W[0]],
  defaultTime: 'day',
  times,
  liveViews: true,
  build(k) {
    const W = world(k)
    people(k, minvody3d.views, W)
    k.timed.push((_t, lit) => {
      const on = k.glow('#ffe6b0')
      for (const m of W.lamps) m.material = lit ? on : k.mat('#e8e2d2', { rough: 0.25 })
    })
    const fill = new THREE.PointLight(new THREE.Color('#fff0dc'), 1.4, 40, 1.1)
    fill.position.set(0, 6, 10)
    k.root.add(fill)
    k.timed.push((time) => (fill.intensity = time === 'dusk' ? 5 : time === 'evening' ? 2.4 : 1.2))
    void farGround
    void TX
    void TZ
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(minvody3d.hotspots)) k.ball(0.05, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
  },
  views,
  hotspots: {
    tub: [TUBS[1][0], 1.5, TUBS[1][1] + 0.3],
    sign: [0, PER.y + 4.0, HOUSE.z + 0.3],
    dacha: [DACHA_X - 9, 2.2, TRACK_Z + 1.3],
    bottles: [TRAIN_X + 4, 1.7, TRACK_Z + 0.5],
  },
}
