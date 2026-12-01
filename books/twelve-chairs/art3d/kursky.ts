// Курский вокзал — в объёме (глава XXX «В театре Колумба»): театр Колумба уезжает «ускоренным в Нижний», а с ним —
// четыре гамбсовских стула. «На другой день весь театр Колумба сидел в буфете Курского вокзала. Симбиевич-Синдиевич,
// приняв меры к тому, чтобы вещественное оформление пошло этим же поездом, закусывал за столиком»; «Автор спектакля
// и главный режиссер Ник. Сестрин прогуливался с женою по перрону»; «Концессионеры, пришедшие за два часа до отхода
// поезда, совершили уже пятый рейс вокруг сквера, разбитого перед вокзалом»; «Удлиненные тени лежали на раскаленной
// мостовой. Пыль садилась на мокрые, потные лица. Подкатывали пролетки. Пахло бензином. Наемные машины высаживали
// пассажиров. Навстречу им выбегали Ермаки Тимофеевичи, уносили чемоданы, и овальные бляхи их сияли на солнце»;
// «поодаль Безенчука на земле стоял штабель гробов. Иные были с кистями, иные — так»; «В наступившей темноте его глаза
// горели желтым неугасимым огнем».
//
// Участки вдоль X; зритель смотрит из +Z в −Z.
//   A. Привокзальная площадь (x ≈ 0): длинный двухэтажный вокзал с арками окон, средний павильон с порталом, часами
//      и вывеской «КУРСКИЙ ВОКЗАЛ»; на площади — сквер за чугунной решёткой (липки, клумба, скамьи); пролётки у
//      стоянки, наёмная машина у подъезда, носильщики с бляхами; справа, у багажного подъезда, — Безенчук и штабель
//      гробов (восемь штук, иные с кистями, наверху — большой дубовый с безенчуковской витрины).
//   B. Буфет (x ≈ 60): стойка с самоваром, бутылками и закусками, пальмы в кадках, столики под белыми скатертями,
//      высокие окна на перрон; за столиками — весь театр Колумба.
//   C. Перрон (x ≈ 120): навес на чугунных столбах, состав «ускоренного в Нижний», багажный вагон, куда грузят
//      вещественное оформление: фанерные щиты цветов спектра, гидравлический пресс и четыре гамбсовских стула.
//
// Время: day (под вечер: низкое солнце, длинные тени) · night («В наступившей темноте»).
// Флаги:
//   pair  = skver (концессионеры кружат вокруг сквера) | rest (остановились у сквера) | go (идут к вокзалу) | meet
//           (Ипполит Матвеевич лицом к лицу с Безенчуком) | look (у штабеля гробов) | paris (Остап вмешался);
//   bez   = here (стоит у гробов) | cap (снял шапку, «радостно остолбенел») | talk | wild («дико огляделся») | night
//           (один над гробами в темноте);
//   arrive = 1 — подкатывают пролётки, наёмная машина высаживает пассажира, носильщики бегут за чемоданами;
//   bufet  = simb | agafya | zhorzh — кто говорит в буфете (поза и жесты);  train = go — поезд уходит;
//   load   = 1 — носильщики грузят стулья и пресс в багажный вагон.
// Виды: площадь — wide, vokzal, skver, ten, pyl, proletki, mashina, nosilshchiki, blyakha, muza, para, bez, groby,
//   dubovy, ploshchad, noch, glaza; буфет — bufet, stolik, pivo, agafya, zvuk, zhorzh, okno; перрон — perron, sestrin,
//   bagazh, press, poezd; говорящие ostap, ipp, bez, simbievich, mechnikov, agafya, zvuk, galkin, palkin, zalkind.
// Метки: blyakha, groby, dubovy, pivo, press, stulya.
// (Разработка: ?hotdbg — красные бусины на местах меток.)

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Doll, type DollLook, type Pose } from '../../../src/stage3d/doll'
import { roof, type Flags, type Kit, type V3 } from '../../../src/stage3d/kit'
import { canvasTex, plaster, roofTin, signTex, speckle, stains } from '../../../src/stage3d/textures'
import {
  BARMAN,
  BEZENCHUK,
  DAMA,
  DRIVER,
  IPPOLIT_LAWN_HAT,
  IZVOZCHIK16,
  KOL_ACTOR,
  KOL_AGAFYA,
  KOL_KOCHKAREV,
  KOL_SESTRIN,
  KOL_SIMBIEVICH,
  MECHNIKOV,
  NOSILSHCHIK,
  OSTAP_DANDY,
  PASSAZHIR,
  SESTRINA,
  ZHORZHETTA,
  ZVUK,
} from './cast/ch30'
import { CAB_HORSE, cab, rollCab } from './parts/cab'
import { rep, tm } from './parts/cutaway'
import { chairMats, gambsChair } from './parts/gambs'
import { esmarch, plyPanel, press, SPECTRUM, umbrella } from './parts/kolumb'
import { suitcase, suitcaseInHand } from './parts/luggage'
import { crowdMass, tourer } from './parts/parade'
import { carriage, locomotive, rollCar, rollLoco, track } from './parts/rail'
import { rod, soft, type P2 } from './parts/shapes'
import { cobbleTex, fitText, SERIF, slabTex, turnTo } from './parts/town'

const RED = '#c8321f'
const INK = '#1c1915'
const D2R = Math.PI / 180

// ───────────── размеры ─────────────

const XA = 0
const XB = 60
const XC = 120
/** A. Площадь: фасад вокзала (z), тротуар у вокзала; сквер; стоянка пролёток; штабель гробов. */
const FZ = -16
const WALKZ = -14
const SKVER = { x0: XA - 10, x1: XA + 2, z0: -8.6, z1: -3.6 }
const CABS = { x: XA - 15, z: -10.0 }
const TAXI = { x: XA + 7.5, z: -1.4 }
const GROBY = { x: XA + 15.4, z: -11.6 }
/** Безенчук — у своих гробов; где Ипполит Матвеевич столкнулся с ним лицом к лицу. */
const BEZ = { x: XA + 13.7, z: -10.6 }
/** B. Буфет: задняя стена с окнами на перрон, стойка справа, столики. */
const BUF = { x0: XB - 9, x1: XB + 9, z0: -6.5, z1: 3, h: 7.6 }
const T_SIMB: P2 = [XB - 3.2, -1.2]
const T_AGAF: P2 = [XB + 1.8, -0.6]
const T_ZHOR: P2 = [XB - 1.2, -4.2]
/** C. Перрон: край платформы, путь, состав. */
const PER = { z0: -2.2, z1: 6, y: 0.95 }
const TRACK_Z = -4.0

// ───────────── фактуры ─────────────

/** Фасад вокзала: два этажа арочных окон, рустованный низ, карниз. Развёртка 0…1 на крыло. */
function stationTex(): THREE.CanvasTexture {
  return canvasTex('ks-station', 1024, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#d8c6a2'
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 18, 0.14, 0.4)
    // руст первого этажа
    for (let y = h * 0.55; y < h; y += 22) {
      ctx.fillStyle = 'rgba(70,52,30,0.3)'
      ctx.fillRect(0, y, w, 3)
    }
    ctx.fillStyle = 'rgba(255,248,230,0.6)'
    ctx.fillRect(0, h * 0.5, w, 10)
    ctx.fillRect(0, 0, w, 26)
    const cols = 10
    const cw = w / cols
    for (let c = 0; c < cols; c++) {
      const cx = c * cw + cw / 2
      for (const [y0, y1] of [
        [70, 220],
        [300, 470],
      ]) {
        const ww = cw * 0.5
        ctx.fillStyle = 'rgba(250,244,228,0.9)'
        ctx.beginPath()
        ctx.moveTo(cx - ww / 2 - 6, y1 + 6)
        ctx.lineTo(cx - ww / 2 - 6, y0 + ww / 2)
        ctx.arc(cx, y0 + ww / 2, ww / 2 + 6, Math.PI, 0)
        ctx.lineTo(cx + ww / 2 + 6, y1 + 6)
        ctx.fill()
        ctx.fillStyle = rnd() < 0.2 ? '#5a4a34' : '#2e3438'
        ctx.beginPath()
        ctx.moveTo(cx - ww / 2, y1)
        ctx.lineTo(cx - ww / 2, y0 + ww / 2)
        ctx.arc(cx, y0 + ww / 2, ww / 2, Math.PI, 0)
        ctx.lineTo(cx + ww / 2, y1)
        ctx.fill()
        ctx.fillStyle = 'rgba(250,244,228,0.8)'
        ctx.fillRect(cx - 2, y0 + 10, 4, y1 - y0 - 10)
        ctx.fillRect(cx - ww / 2, y0 + (y1 - y0) * 0.55, ww, 3)
      }
    }
    speckle(ctx, w, h, rnd, 4000, 0.06)
  })
}

/** Окна буфета на перрон: светлое небо, крыши вагонов. */
function platformViewTex(): THREE.CanvasTexture {
  return canvasTex('ks-platview', 512, 256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h)
    g.addColorStop(0, '#e8dcc4')
    g.addColorStop(1, '#c8b89a')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#4e6e50'
    ctx.fillRect(0, h * 0.5, w, h * 0.32)
    ctx.fillStyle = '#3a3e3a'
    ctx.fillRect(0, h * 0.44, w, h * 0.08)
    for (let x = 20; x < w; x += 44) {
      ctx.fillStyle = '#2a3036'
      ctx.fillRect(x, h * 0.56, 26, 30)
    }
    ctx.fillStyle = '#8a8070'
    ctx.fillRect(0, h * 0.82, w, h * 0.18)
  })
}

/** Овальная медная бляха носильщика с номером. */
function blyakhaTex(): THREE.CanvasTexture {
  return canvasTex('ks-blyakha', 128, 96, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h)
    const g = ctx.createRadialGradient(w * 0.4, h * 0.35, 4, w / 2, h / 2, w / 2)
    g.addColorStop(0, '#fff2b8')
    g.addColorStop(0.5, '#d8b048')
    g.addColorStop(1, '#8a6a20')
    ctx.fillStyle = g
    ctx.beginPath()
    ctx.ellipse(w / 2, h / 2, w / 2 - 2, h / 2 - 2, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.strokeStyle = '#6a4a10'
    ctx.lineWidth = 3
    ctx.stroke()
    fitText(ctx, '№ 17', w / 2, h / 2 + 2, 34, w - 30, { color: '#4a3208', font: SERIF })
  })
}

// ───────────── материалы ─────────────

interface Mats {
  white: THREE.Material
  iron: THREE.Material
  wood: THREE.Material
  woodD: THREE.Material
  glass: THREE.Material
  leaf: THREE.Material
  trunk: THREE.Material
  cloth: THREE.Material
  granite: THREE.Material
  roof: THREE.Material
}

function mats(k: Kit): Mats {
  return {
    white: k.mat('#ece4d0', { rough: 0.75 }),
    iron: k.mat('#2a2826', { rough: 0.45, metal: 0.55 }),
    wood: k.mat('#6a4a30', { rough: 0.65 }),
    woodD: k.mat('#3e2c1e', { rough: 0.6 }),
    glass: k.mat('#3a4246', { rough: 0.12, metal: 0.4 }),
    leaf: k.mat('#56663e', { rough: 1 }),
    trunk: k.mat('#3a2e24', { rough: 1 }),
    cloth: k.mat('#f2ece0', { rough: 0.9 }),
    granite: k.mat('#8a8278', { rough: 0.8 }),
    roof: k.tex(roofTin('#56604e'), [3, 3], { rough: 0.6, metal: 0.3 }),
  }
}

// ───────────── A. площадь ─────────────

interface Square {
  lamps: THREE.Object3D[]
  lampLights: THREE.PointLight[]
  windows: THREE.Object3D[]
}

/** Гроб лёжа: шестигранный в плане (у плеч шире, к ногам уже), крышка, кисти по углам (если tassels). */
function lyingCoffin(k: Kit, parent: THREE.Object3D, x: number, y: number, z: number, L: number, m: THREE.Material, o: { tassels?: THREE.Material; ry?: number } = {}): THREE.Group {
  const g = k.group(x, y, z, { parent, ry: o.ry })
  const h = L * 0.17
  const pts: P2[] = [
    [-L / 2, -0.11 * L],
    [L * 0.18, -0.16 * L],
    [L / 2, -0.1 * L],
    [L / 2, 0.1 * L],
    [L * 0.18, 0.16 * L],
    [-L / 2, 0.11 * L],
  ]
  k.extrude(pts, h, m, 0, 0, 0, { parent: g, rx: -90, bevel: 0.01 })
  // крышка домиком: широкий край и узкий конёк
  k.extrude(
    pts.map(([a, b]) => [a * 1.03, b * 1.08] as P2),
    h * 0.22,
    m,
    0,
    h,
    0,
    { parent: g, rx: -90, bevel: 0.015 },
  )
  k.extrude(
    pts.map(([a, b]) => [a * 0.94, b * 0.62] as P2),
    h * 0.26,
    m,
    0,
    h * 1.22,
    0,
    { parent: g, rx: -90, bevel: 0.012 },
  )
  if (o.tassels)
    for (const [a, b] of [
      [L * 0.18, -0.165 * L],
      [L * 0.18, 0.165 * L],
      [-L / 2 + 0.05, -0.115 * L],
      [-L / 2 + 0.05, 0.115 * L],
    ]) {
      k.cyl(0.004, 0.004, 0.08, o.tassels, a, h * 1.1 - 0.08, -b, { parent: g, seg: 4, cast: false })
      k.cyl(0.03, 0.012, 0.09, o.tassels, a, h * 1.1 - 0.17, -b, { parent: g, seg: 6, cast: false })
    }
  return g
}

function square(k: Kit, M: Mats): Square {
  const g = k.group()
  // площадь — булыжник, тротуар у вокзала, бордюр
  k.box(80, 0.06, 36, k.texN(cobbleTex(), 40, 18, { rough: 0.9 }), XA + 4, -0.06, -6, { parent: g, cast: false })
  k.box(60, 0.15, FZ - WALKZ < 0 ? WALKZ - FZ : 2, k.texN(slabTex(), 30, 1, { rough: 0.95 }), XA, 0, (FZ + WALKZ) / 2, { parent: g, cast: false })
  k.box(60, 0.18, 0.2, k.mat('#9a9284', { rough: 0.9 }), XA, -0.03, WALKZ, { parent: g })
  // вокзал: длинные крылья, средний павильон
  const fac = k.texN(stationTex(), 1, 1, { rough: 0.92 })
  const body = k.mat('#d0bc98', { rough: 0.95 })
  for (const [x0, x1] of [
    [XA - 30, XA - 6],
    [XA + 6, XA + 30],
  ]) {
    const w = x1 - x0
    const x = (x0 + x1) / 2
    k.box(w, 10, 12, body, x, 0.15, FZ - 6, { parent: g })
    k.plane(w, 9.4, fac, x, 0.15 + 4.7, FZ + 0.012, { parent: g })
    k.box(w + 0.4, 0.5, 0.6, M.white, x, 10.15, FZ + 0.15, { parent: g })
  }
  roof(k, 60.4, 12, 2.6, M.roof, XA - 30.2, 10.15, FZ, { parent: g, over: 0.3 })
  // павильон с порталом-аркой, часами, вывеской
  const pav = k.group(XA, 0.15, FZ, { parent: g })
  const pavM = tm(k, rep(plaster('#dccaa6', { worn: 0.4, key: 'ks-pav' }), 1 / 3), { rough: 0.92 })
  const arch: P2[] = [[-2.2, 0], [2.2, 0], [2.2, 5.2]]
  for (let i = 0; i <= 12; i++) {
    const a = (i / 12) * Math.PI
    arch.push([Math.cos(a) * 2.2, 5.2 + Math.sin(a) * 2.2])
  }
  arch.push([-2.2, 5.2])
  k.extrude(
    [
      [-6, 0],
      [6, 0],
      [6, 14],
      [-6, 14],
    ],
    1.0,
    pavM,
    0,
    0,
    0.8,
    { parent: pav, holes: [arch] },
  )
  k.box(12, 14, 8, body, 0, 0, -4.2, { parent: pav })
  k.extrude(arch, 0.1, k.mat('#2a2622', { rough: 0.6 }), 0, 0, -0.1, { parent: pav })
  for (let i = 0; i < 4; i++) k.box(0.08, 7.2, 0.06, M.woodD, -1.6 + i * 1.07, 0, -0.04, { parent: pav })
  k.box(12.8, 0.6, 1.4, M.white, 0, 14, 0.1, { parent: pav })
  for (const sx of [-1, 1]) k.box(0.9, 14, 0.4, M.white, sx * 5.6, 0, 0.9, { parent: pav })
  // шатровая кровля павильона
  k.cyl(0.0, 6.6, 3.0, M.roof, 0, 14.6, -2.5, { parent: pav, seg: 4, ry: 45 })
  k.bake(g)
  // часы и вывеска
  const sg = k.group(XA, 0.15, FZ + 0.82)
  k.cyl(0.95, 0.95, 0.12, M.white, 0, 11.8, 0.0, { parent: sg, rx: 90, seg: 24 })
  k.cyl(0.82, 0.82, 0.12, k.mat('#f4f0e4', { rough: 0.5 }), 0, 11.8, 0.05, { parent: sg, rx: 90, seg: 24 })
  // без десяти семь: часовая на семи, минутная на без десяти
  k.box(0.05, 0.5, 0.02, k.mat(INK), 0, 11.8, 0.13, { parent: sg, rz: 210, cast: false })
  k.box(0.04, 0.68, 0.02, k.mat(INK), 0, 11.8, 0.14, { parent: sg, rz: 60, cast: false })
  const sign = signTex('ks-sign', 10, 1.2, [{ text: 'КУРСКИЙ ВОКЗАЛ', size: 0.7, ls: 0.16, serif: true }], { bg: '#ece6d6', fg: '#2a221a', worn: 0.2 })
  k.plane(9.4, 1.1, k.mat('#ffffff', { map: sign, rough: 0.7 }), 0, 9.6, 0.02, { parent: sg })
  const dor = signTex('ks-dor', 6, 0.7, [{ text: 'МОСКВА — КУРСК — НИЖНИЙ', size: 0.36, ls: 0.1 }], { bg: '#2a3a2e', fg: '#efe2c0', border: '#c9a24a', worn: 0.3 })
  k.plane(5.0, 0.6, k.mat('#ffffff', { map: dor, rough: 0.7 }), 0, 8.2, 0.02, { parent: sg })
  // окна вокзала вечером — тёплые (видны по времени)
  const windows: THREE.Object3D[] = []
  // окна нижнего этажа — по рисунку фасада (десять арок на крыло)
  const lit = k.glow('#e8bc70', 0.62)
  for (const sx of [-1, 1])
    for (let i = 0; i < 10; i++) {
      const x = XA + sx * (7.2 + i * 2.4)
      windows.push(k.plane(1.1, 2.4, lit, x, 2.3, FZ + 0.03, { cast: false }))
    }
  // сквер: гранитный бордюр, чугунная решётка, липки, клумба, скамьи
  const sk = k.group()
  const sw = SKVER.x1 - SKVER.x0
  const sd = SKVER.z1 - SKVER.z0
  const sx = (SKVER.x0 + SKVER.x1) / 2
  const sz = (SKVER.z0 + SKVER.z1) / 2
  k.box(sw, 0.12, sd, k.mat('#6a6a44', { rough: 1 }), sx, 0, sz, { parent: sk, cast: false })
  for (const [x, z, w, d] of [
    [sx, SKVER.z0, sw, 0.3],
    [sx, SKVER.z1, sw, 0.3],
    [SKVER.x0, sz, 0.3, sd],
    [SKVER.x1, sz, 0.3, sd],
  ] as const)
    k.box(w, 0.3, d, M.granite, x, 0, z, { parent: sk })
  const bars = (x0: number, z0: number, x1: number, z1: number) => {
    const n = Math.round(Math.hypot(x1 - x0, z1 - z0) / 0.2)
    for (let i = 0; i <= n; i++) {
      const t = i / n
      if (Math.abs(x0 + (x1 - x0) * t - sx) < 0.6 && z0 === z1 && z0 === SKVER.z1) continue
      k.box(0.025, 0.85, 0.025, M.iron, x0 + (x1 - x0) * t, 0.3, z0 + (z1 - z0) * t, { parent: sk, cast: false })
    }
    rod(k, [x0, 1.12, z0], [x1, 1.12, z1], 0.015, M.iron, sk, 3)
    rod(k, [x0, 0.42, z0], [x1, 0.42, z1], 0.015, M.iron, sk, 3)
  }
  bars(SKVER.x0, SKVER.z0, SKVER.x1, SKVER.z0)
  bars(SKVER.x0, SKVER.z1, SKVER.x1, SKVER.z1)
  bars(SKVER.x0, SKVER.z0, SKVER.x0, SKVER.z1)
  bars(SKVER.x1, SKVER.z0, SKVER.x1, SKVER.z1)
  for (const [x, z] of [
    [SKVER.x0 + 1.4, SKVER.z0 + 1.0],
    [SKVER.x0 + 4.4, SKVER.z1 - 1.0],
    [SKVER.x1 - 4.2, SKVER.z0 + 1.1],
    [SKVER.x1 - 1.3, SKVER.z1 - 1.1],
  ]) {
    k.cyl(0.08, 0.12, 2.4, M.trunk, x, 0.12, z, { parent: sk, seg: 6 })
    k.ball(1.15, M.leaf, x, 3.2, z, { parent: sk, seg: 8, scale: [1, 0.9, 1] })
  }
  k.cyl(1.2, 1.3, 0.3, k.mat('#5a4a36', { rough: 1 }), sx, 0.12, sz, { parent: sk, seg: 20 })
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2
    k.ball(0.14, k.mat(i % 3 === 0 ? RED : i % 3 === 1 ? '#e8d8a0' : '#6a8a4a', { rough: 0.9 }), sx + Math.cos(a) * 0.9, 0.5, sz + Math.sin(a) * 0.9, { parent: sk, seg: 7 })
  }
  for (const bx of [SKVER.x0 + 2.6, SKVER.x1 - 2.6]) {
    k.box(1.6, 0.06, 0.36, M.wood, bx, 0.52, SKVER.z0 + 0.6, { parent: sk })
    k.box(1.6, 0.36, 0.05, M.wood, bx, 0.58, SKVER.z0 + 0.42, { parent: sk })
  }
  k.bake(sk)
  // фонари у сквера
  const lamps: THREE.Object3D[] = []
  const lampLights: THREE.PointLight[] = []
  for (const [x, z] of [
    [SKVER.x0 - 0.8, SKVER.z1 + 0.8],
    [SKVER.x1 + 0.8, SKVER.z0 - 0.8],
    [GROBY.x + 2.8, GROBY.z + 1.6],
  ]) {
    k.cyl(0.07, 0.12, 4.4, M.iron, x, 0, z, { seg: 8 })
    k.box(0.06, 0.06, 0.6, M.iron, x, 4.3, z + 0.25, {})
    lamps.push(k.ball(0.2, k.glow('#fff0b0', 0.95), x, 4.1, z + 0.5, { cast: false, seg: 10 }))
    const l = new THREE.PointLight('#ffe0a0', 0, 12, 1.4)
    l.position.set(x, 3.9, z + 0.5)
    k.root.add(l)
    lampLights.push(l)
  }
  // штабель гробов: восемь штук «один к одному», иные с кистями; наверху — большой дубовый и пыльный
  const gg = k.group(GROBY.x, 0, GROBY.z)
  const pine = k.mat('#b8925a', { rough: 0.85 })
  const pineD = k.mat('#9a7448', { rough: 0.85 })
  const black = k.mat('#2a2624', { rough: 0.6 })
  const gold = k.mat('#c9a24a', { rough: 0.4, metal: 0.7 })
  const L = 1.9
  const H = L * 0.17 * 1.32
  for (let i = 0; i < 3; i++) lyingCoffin(k, gg, 0, 0, -0.75 + i * 0.75, L, i === 1 ? black : pine, { tassels: i === 1 ? gold : undefined, ry: 90 })
  for (let i = 0; i < 3; i++) lyingCoffin(k, gg, 0.05, H, -0.74 + i * 0.74, L * 0.96, i === 0 ? pineD : i === 1 ? pine : black, { tassels: i !== 1 ? gold : undefined, ry: 90 })
  for (let i = 0; i < 1; i++) lyingCoffin(k, gg, 0.0, H * 2, -0.38, L * 0.92, pineD, { ry: 90 })
  // большой дубовый — с витрины, в пыли
  lyingCoffin(k, gg, 0.0, H * 2, 0.42, L * 1.08, k.mat('#8a7a62', { rough: 1 }), { tassels: gold, ry: 90 })
  k.bake(gg)
  return { lamps, lampLights, windows }
}

// ───────────── B. буфет ─────────────

function buffet(k: Kit, M: Mats): void {
  const g = k.group()
  const W = BUF.x1 - BUF.x0
  // пол плиткой, стены, высокие окна на перрон
  k.box(W, 0.1, BUF.z1 - BUF.z0, k.mat('#8a7a64', { rough: 0.7 }), XB, -0.1, (BUF.z0 + BUF.z1) / 2, { parent: g, cast: false })
  const wallM = tm(k, rep(plaster('#c8b48c', { worn: 0.5, key: 'ks-buf' }), 1 / 3), { rough: 0.95 })
  const holes: P2[][] = []
  for (let i = 0; i < 4; i++) {
    const cx = 2.2 + i * 4.5
    const pts: P2[] = [[cx - 1.1, 0.9], [cx + 1.1, 0.9], [cx + 1.1, 4.0]]
    for (let j = 0; j <= 10; j++) {
      const a = (j / 10) * Math.PI
      pts.push([cx + Math.cos(a) * 1.1, 4.0 + Math.sin(a) * 1.1])
    }
    pts.push([cx - 1.1, 4.0])
    holes.push(pts)
  }
  k.extrude(
    [
      [0, 0],
      [W, 0],
      [W, BUF.h],
      [0, BUF.h],
    ],
    0.3,
    wallM,
    BUF.x0,
    0,
    BUF.z0,
    { parent: g, holes },
  )
  // за окнами — перрон и вагоны (задник)
  k.plane(W + 4, 6, k.glow('#ffffff', 1, platformViewTex()), XB, 3, BUF.z0 - 3.0, { parent: g })
  for (const s of [-1, 1]) k.box(0.3, BUF.h, BUF.z1 - BUF.z0, wallM, XB + s * (W / 2 + 0.15), 0, (BUF.z0 + BUF.z1) / 2, { parent: g })
  // стойка буфета справа: прилавок, полки с бутылками, самовар, блюда с закусками
  const cx = XB + 6.4
  k.box(1.0, 1.05, 6.0, M.woodD, cx, 0, -1.6, { parent: g })
  k.box(1.1, 0.06, 6.1, k.mat('#d8d2c2', { rough: 0.4 }), cx, 1.05, -1.6, { parent: g })
  k.box(0.4, 2.6, 6.0, M.wood, XB + 8.6, 1.2, -1.6, { parent: g })
  for (let r = 0; r < 3; r++)
    for (let i = 0; i < 14; i++)
      k.cyl(0.04, 0.045, 0.28, k.mat(i % 3 === 0 ? '#2e4a2a' : i % 3 === 1 ? '#4a3a22' : '#c8c4b0', { rough: 0.15, metal: 0.2 }), XB + 8.42, 1.3 + r * 0.8, -4.2 + i * 0.4, { parent: g, seg: 7 })
  const brass = k.mat('#c9a24a', { rough: 0.3, metal: 0.85 })
  k.lathe(
    [
      [0.001, 0],
      [0.12, 0],
      [0.1, 0.08],
      [0.2, 0.16],
      [0.22, 0.4],
      [0.16, 0.54],
      [0.07, 0.58],
      [0.07, 0.72],
      [0.001, 0.74],
    ],
    brass,
    cx,
    1.11,
    0.6,
    { parent: g },
  )
  for (let i = 0; i < 4; i++) {
    k.cyl(0.22, 0.2, 0.03, k.mat('#ece6d6', { rough: 0.4 }), cx, 1.11, -3.8 + i * 0.9, { parent: g, seg: 14 })
    k.ball(0.09, k.mat(i % 2 ? '#b8823a' : '#c8a070', { rough: 0.8 }), cx, 1.18, -3.8 + i * 0.9, { parent: g, seg: 8, scale: [1.4, 0.6, 1] })
  }
  // пальмы в кадках
  for (const [x, z] of [
    [XB - 8.2, BUF.z0 + 0.8],
    [XB + 4.8, BUF.z0 + 0.8],
  ]) {
    k.cyl(0.36, 0.3, 0.6, M.woodD, x, 0, z, { parent: g, seg: 10 })
    k.cyl(0.05, 0.07, 1.8, M.trunk, x, 0.6, z, { parent: g, seg: 6 })
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2
      const lf = k.box(0.12, 0.02, 1.2, M.leaf, x + Math.cos(a) * 0.4, 2.35, z + Math.sin(a) * 0.4, { parent: g, ry: -a / D2R + 90, cast: false })
      lf.rotation.x = 0.5
    }
  }
  // столики под белыми скатертями (наши три — и ещё два у стены)
  const table = (x: number, z: number) => {
    k.cyl(0.05, 0.08, 0.72, M.woodD, x, 0, z, { parent: g, seg: 8 })
    k.cyl(0.55, 0.55, 0.04, M.woodD, x, 0.72, z, { parent: g, seg: 20 })
    k.cyl(0.6, 0.66, 0.2, k.mat('#f2ece0', { rough: 0.9, side: THREE.DoubleSide }), x, 0.57, z, { parent: g, seg: 20 })
  }
  for (const [x, z] of [T_SIMB, T_AGAF, T_ZHOR, [XB - 6.4, 0.2], [XB - 6.2, -4.2]] as P2[]) table(x, z)
  // люстры
  for (const x of [XB - 3, XB + 3]) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.03, 6, 20), brass)
    ring.rotation.x = Math.PI / 2
    ring.position.set(x, BUF.h - 1.2, -1.5)
    g.add(ring)
    rod(k, [x, BUF.h - 1.2, -1.5], [x, BUF.h, -1.5], 0.02, brass, g, 4)
  }
  k.bake(g)
  // на столиках: пиво у Симбиевича, рюмки у Подколесина с Кочкаревым, чайник у Агафьи
  const tg = k.group()
  for (const [x, z] of [
    [T_SIMB[0] + 0.18, T_SIMB[1] + 0.2],
    [T_SIMB[0] - 0.2, T_SIMB[1] + 0.1],
  ])
    k.cyl(0.06, 0.055, 0.18, k.mat('#c8a040', { rough: 0.2, metal: 0.1, transparent: true, opacity: 0.85 }), x, 0.77, z, { parent: tg, seg: 10 })
  k.cyl(0.22, 0.2, 0.03, k.mat('#ece6d6', { rough: 0.4 }), T_SIMB[0], 0.77, T_SIMB[1] - 0.15, { parent: tg, seg: 14 })
  for (let i = 0; i < 6; i++) k.cyl(0.025, 0.018, 0.07, k.mat('#d8e0e2', { rough: 0.1, transparent: true, opacity: 0.6 }), T_ZHOR[0] - 0.25 + (i % 3) * 0.25, 0.77, T_ZHOR[1] - 0.15 + Math.floor(i / 3) * 0.3, { parent: tg, seg: 8, cast: false })
  k.cyl(0.04, 0.06, 0.32, k.mat('#2e4a2a', { rough: 0.15, metal: 0.2 }), T_ZHOR[0], 0.77, T_ZHOR[1], { parent: tg, seg: 8 })
  // кружки Эсмарха звукового оформления — на столике
  esmarch(k, tg, T_AGAF[0] + 0.25, 0.77, T_AGAF[1] - 0.2, 0.8)
  esmarch(k, tg, T_AGAF[0] - 0.3, 0.77, T_AGAF[1] + 0.1, 0.8)
}

// ───────────── C. перрон ─────────────

interface Platform {
  train: THREE.Group
  cars: ReturnType<typeof carriage>[]
  loco: ReturnType<typeof locomotive>
  baggage: THREE.Group
}

function platform(k: Kit, M: Mats): Platform {
  const g = k.group()
  // платформа, край, навес на чугунных столбах
  k.box(70, PER.y, PER.z1 - PER.z0, k.texN(slabTex(), 35, 4, { rough: 0.95 }), XC, 0, (PER.z0 + PER.z1) / 2, { parent: g, cast: false })
  k.box(70, 0.12, 0.3, k.mat('#d8d0b8', { rough: 0.8 }), XC, PER.y - 0.06, PER.z0 + 0.15, { parent: g })
  for (let i = 0; i < 8; i++) {
    const x = XC - 28 + i * 8
    k.cyl(0.1, 0.14, 4.2, M.iron, x, PER.y, 3.4, { parent: g, seg: 8 })
    rod(k, [x, PER.y + 4.0, 3.4], [x, PER.y + 4.6, 0.4], 0.05, M.iron, g, 4)
  }
  const can = k.box(70, 0.1, 5.2, M.roof, XC, PER.y + 4.4, 2.4, { parent: g })
  can.rotation.x = -0.08
  // земля между путями
  k.box(80, 0.1, 10, k.mat('#5a5246', { rough: 1 }), XC, -0.1, TRACK_Z - 2, { parent: g, cast: false })
  k.bake(g)
  track(k, XC - 40, XC + 40, TRACK_Z)
  // состав: паровоз и два вагона (багажный — первым за тендером)
  const train = k.group(XC, 0, TRACK_Z)
  const loco = locomotive(k, train)
  loco.root.position.x = 22
  const cars = [0, 1].map((i) => {
    const c = carriage(k, { parent: train, color: i === 0 ? '#6a4a3a' : '#4e6e50' })
    c.root.position.x = 22 - 11.4 - 7.4 - i * 14.45
    return c
  })
  // багажная тележка у вагона: фанерные щиты спектра, пресс, четыре стула
  const baggage = k.group(XC - 4.0, PER.y, -0.9)
  k.box(3.2, 0.1, 1.4, M.wood, 0, 0.32, 0, { parent: baggage })
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const w = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.04, 6, 14), M.iron)
    w.position.set(sx * 1.2, 0.16, sz * 0.7)
    baggage.add(w)
  }
  SPECTRUM.forEach((c, i) => {
    const p = plyPanel(k, baggage, 1.1, 1.6 - (i % 3) * 0.2, c)
    p.position.set(-1.3 + i * 0.07, 2.0, -0.55 + i * 0.05)
    p.rotation.z = 0.05 * (i % 2 ? 1 : -1)
  })
  const pr = press(k, baggage)
  pr.position.set(0.6, 0.42, 0.1)
  pr.scale.setScalar(0.7)
  const CM = chairMats(k)
  for (let i = 0; i < 4; i++) {
    const c = gambsChair(k, -0.9 + (i % 2) * 0.9, 0.35 - Math.floor(i / 2) * 0.5, i % 2 ? 160 : 20, { mats: CM, parent: baggage, y: 0.42 + Math.floor(i / 2) * 0.02 })
    if (i >= 2) {
      c.group.position.y = 0.42 + 0.95
      c.group.rotation.x = Math.PI
    }
  }
  // таблички состава
  const board = signTex('ks-train', 3.0, 0.4, [{ text: 'МОСКВА — НИЖНИЙ НОВГОРОД', size: 0.2, ls: 0.06 }], { bg: '#ece6d6', fg: INK })
  k.plane(2.6, 0.36, k.mat('#ffffff', { map: board, rough: 0.6 }), 22 - 11.4 - 7.4 - 14.45, 3.2, 1.52, { parent: train })
  return { train, cars, loco, baggage }
}

// ───────────── люди ─────────────

type Spot = { x: number; z: number; turn: number; pose?: Pose }
const STAND: Pose = { sit: false, lean: 0, twist: 0, bow: 0, head: [0, 0, 0], armL: ARMS.down, armR: ARMS.down }
const at = (x: number, z: number, turn: number, pose: Pose = {}): Spot => ({ x, z, turn, pose })

/** Обход сквера по тротуару (против часовой). */
const LOOP: P2[] = [
  [SKVER.x0 - 0.9, SKVER.z1 + 0.9],
  [SKVER.x1 + 0.9, SKVER.z1 + 0.9],
  [SKVER.x1 + 0.9, SKVER.z0 - 0.9],
  [SKVER.x0 - 0.9, SKVER.z0 - 0.9],
]
const PAIR: Record<string, { ostap: Spot; ipp: Spot }> = {
  rest: { ostap: at(SKVER.x1 + 1.2, SKVER.z1 + 0.6, -50, { armL: ARMS.back, armR: [40, -10, 70, -30] }), ipp: at(SKVER.x1 + 0.4, SKVER.z1 + 1.3, -70, { bow: 10, head: [0, 16, 0], armL: [20, -10, 30, 0] }) },
  go: { ostap: at(BEZ.x - 3.0, BEZ.z + 1.6, 120, { armL: ARMS.back, armR: ARMS.back }), ipp: at(BEZ.x - 1.4, BEZ.z + 0.4, 120, { head: [0, 6, 0] }) },
  meet: { ostap: at(BEZ.x - 2.6, BEZ.z + 1.8, 110, { armL: ARMS.back, armR: ARMS.back, head: [10, 0, 0] }), ipp: at(BEZ.x - 0.9, BEZ.z + 0.5, 125, { bow: -4, armL: [30, -20, 60, -30], armR: [40, 20, 60, -20], head: [0, -4, 0] }) },
  look: { ostap: at(BEZ.x - 2.4, BEZ.z + 1.6, 100, { armL: ARMS.crossed, armR: ARMS.crossedB, head: [0, 4, 0] }), ipp: at(BEZ.x - 0.7, BEZ.z + 0.1, 100, { bow: 12, head: [20, 20, 0], armL: ARMS.back }) },
  paris: { ostap: at(BEZ.x - 1.6, BEZ.z + 1.4, 120, { armL: [30, -20, 80, -40], armR: [100, 10, 50, -20], head: [0, -4, 0] }), ipp: at(BEZ.x - 0.7, BEZ.z + 0.1, 110, { bow: 6, head: [10, 6, 0], armL: ARMS.back }) },
}
const BEZ_POSE: Record<string, Pose> = {
  here: { armL: ARMS.down, armR: ARMS.back, head: [0, 8, 0] },
  cap: { bow: 10, armL: ARMS.down, armR: [60, 10, 60, -20], head: [0, -4, 0] },
  talk: { armL: [30, -10, 50, -20], armR: [50, 10, 60, -20], head: [0, 4, 0] },
  wild: { lean: 4, armL: [40, -30, 40, -10], armR: [40, 30, 40, 10], head: [0, -12, 0] },
  night: { bow: 6, armL: ARMS.down, armR: ARMS.down, head: [-20, 10, 0] },
}

function people(k: Kit, P: { views: Record<string, View3D>; S: Square; T: Platform }): void {
  // ── площадь ──
  const ostap = doll(k, OSTAP_DANDY, LOOP[0][0], LOOP[0][1], { ...STAND })
  const ipp = doll(k, IPPOLIT_LAWN_HAT, LOOP[0][0] - 1, LOOP[0][1], { ...STAND })
  const bez = doll(k, BEZENCHUK, BEZ.x, BEZ.z, { ...STAND, turn: -60 })
  k.talker('ostap', ostap)
  k.talker('ipp', ipp)
  k.talker('bez', bez)
  // носильщики — «Ермаки Тимофеевичи» с овальными бляхами
  const bl = blyakhaTex()
  const porters = [0, 1].map((i) => {
    const d = doll(k, NOSILSHCHIK, TAXI.x - 1.7 - i * 1.6, TAXI.z - 1.1, { ...STAND, turn: i ? 0 : 200 })
    k.plane(0.14, 0.1, k.mat('#ffffff', { map: bl, rough: 0.25, metal: 0.8, transparent: true }), 0.05, 0.36, 0.172, { parent: d.torso })
    suitcaseInHand(k, d.armR.c, 1, i ? '#5a3e2a' : '#3a4a5a')
    suitcaseInHand(k, d.armL.c, 0.85, '#6a5a3e')
    return d
  })
  const pas = doll(k, PASSAZHIR, TAXI.x + 0.3, TAXI.z - 1.4, { ...STAND, turn: -120 })
  const dama = doll(k, DAMA, TAXI.x + 1.1, TAXI.z - 1.6, { ...STAND, turn: -140 })
  // наёмная машина у подъезда и пролётка у стоянки
  const car = tourer(k, { color: '#2e3a34', x: TAXI.x, z: TAXI.z, ry: 180 })
  const drv = doll(k, DRIVER, 0, 0, { sit: true, seat: 0.95, turn: -90, armL: [60, -6, 30, -10], armR: [60, 6, 30, -10] }, { parent: car.root })
  drv.root.position.set(0.3, 0, -0.35)
  const C = cab(k, CABS.x, CABS.z, 0)
  const izv = doll(k, IZVOZCHIK16, C.box[0], C.box[2], { sit: true, seat: C.boxY, turn: 90, armL: [40, -6, 50, -10], armR: [40, -6, 50, -10] }, { parent: C.root })
  izv.life = 0.6
  // толпа площади — «люди бодро держались на ногах, и некоторые из них даже смеялись»
  crowdMass(
    k,
    Array.from({ length: 16 }, (_, i) => [XA - 22 + i * 2.6 + (i % 3) * 0.6, WALKZ + 0.8 + (i % 4) * 0.7, 1.6 + (i % 4) * 0.04] as [number, number, number?]).filter(([x]) => x < GROBY.x - 4),
    { coats: ['#ece8dc', '#4a4a46', '#c8bca0', '#5a5a6a', '#d8c8a8', '#6a5a48'], hats: ['#d8d0bc', null, '#2a2622', '#c8321f', null], arms: 5, parent: k.group(0, 0.15, 0) },
  )
  crowdMass(
    k,
    Array.from({ length: 8 }, (_, i) => [XA + 2 + i * 1.9, 2.6 + (i % 3) * 0.9, 1.62 + (i % 3) * 0.05] as [number, number, number?]),
    { coats: ['#ece8dc', '#4a4a46', '#c8bca0', '#5a5a6a'], hats: ['#d8d0bc', null, '#2a2622', null], arms: 3 },
  )

  // ── буфет: весь театр Колумба ──
  const sit = (L: DollLook, x: number, z: number, turn: number, pose: Pose = {}) => doll(k, L, x, z, { sit: true, seat: 0.46, turn, armL: ARMS.lap, armR: ARMS.lap, ...pose })
  const simb = sit(KOL_SIMBIEVICH, T_SIMB[0] - 0.62, T_SIMB[1] + 0.1, 80, { armR: [70, 10, 110, -40], head: [0, 6, 0] })
  const mech = sit(MECHNIKOV, T_SIMB[0] + 0.62, T_SIMB[1] + 0.05, -80, { armL: [50, -10, 60, -20], head: [0, 4, 0] })
  // кружка пива в руке у Симбиевича — «Вымочив в пиве усы»
  k.cyl(0.055, 0.05, 0.16, k.mat('#c8a040', { rough: 0.2, metal: 0.1 }), 0, -0.08, 0.05, { parent: simb.armR.c, seg: 10 })
  const aga = sit(KOL_AGAFYA, T_AGAF[0], T_AGAF[1] - 0.6, 0, { armR: [60, 10, 70, -20], head: [0, -4, 0] })
  umbrella(k, aga.armL.c, KOL_AGAFYA.h / 1.75, false)
  // «Вокруг нее хлопотало звуковое оформление»
  const zvAt: [number, number, number][] = [
    [T_AGAF[0] - 0.95, T_AGAF[1] - 0.55, 40],
    [T_AGAF[0] - 0.55, T_AGAF[1] - 1.25, 20],
    [T_AGAF[0] + 0.05, T_AGAF[1] - 1.55, 0],
    [T_AGAF[0] + 0.65, T_AGAF[1] - 1.25, -20],
    [T_AGAF[0] + 1.0, T_AGAF[1] - 0.55, -40],
  ]
  const zv = ZVUK.map((L, i) => doll(k, L, zvAt[i][0], zvAt[i][1], { ...STAND, turn: zvAt[i][2], bow: 6, armL: [40, -10, 40, -10], armR: [60, 10, 60, -20] }))
  const podk = sit(KOL_ACTOR, T_ZHOR[0] - 0.65, T_ZHOR[1], 80, { armR: [80, 10, 90, -30], head: [0, 0, 0] })
  const koch = sit(KOL_KOCHKAREV, T_ZHOR[0] + 0.65, T_ZHOR[1], -80, { armR: [80, -10, 90, -30] })
  const zhor = sit(ZHORZHETTA, T_ZHOR[0], T_ZHOR[1] + 0.62, 180, { head: [0, -6, 0] })
  const barman = doll(k, BARMAN, XB + 7.4, -1.2, { ...STAND, turn: -90, armL: [40, -10, 50, -20], armR: [50, 10, 60, -20] })
  // ещё колумбовцы — у стойки и у дальних столиков
  crowdMass(
    k,
    [
      [XB + 5.4, -3.6],
      [XB + 5.3, -2.6],
      [XB + 5.5, 0.4],
      [XB - 6.0, -0.4],
      [XB - 6.8, 0.7],
      [XB - 5.6, -3.6],
      [XB - 6.8, -4.6],
    ],
    { coats: ['#5a5a6a', '#c8bca0', '#4a4a46', '#ece8dc', '#6a5a48'], hats: ['#d8d0bc', null, '#2a2622', null], arms: 4 },
  )
  k.talker('simbievich', simb)
  k.talker('mechnikov', mech)
  k.talker('agafya', aga)
  for (const d of zv) k.talker('zvuk', d)
  k.talker('galkin', zv[0])
  k.talker('palkin', zv[1])
  k.talker('zalkind', zv[4])

  // ── перрон: Ник. Сестрин с женою; носильщики у багажа ──
  const sestrin = doll(k, KOL_SESTRIN, XC - 12, 2.6, { ...STAND })
  const sestrina = doll(k, SESTRINA, XC - 12.6, 2.9, { ...STAND })
  for (const d of [sestrin, sestrina]) d.root.position.y = PER.y
  rod(k, [0, -0.04, 0.02], [0, -0.75, 0.12], 0.012, k.mat('#3a2a1e', { rough: 0.6 }), sestrin.armR.c, 4)
  const loaders = [0, 1].map((i) => {
    const d = doll(k, NOSILSHCHIK, XC - 5.6 + i * 3.4, -0.2, { ...STAND, turn: i ? -90 : 90, bow: 20, armL: [70, -10, 40, -10], armR: [70, 10, 40, -10] })
    d.root.position.y = PER.y
    return d
  })

  // ── поведение ──
  let flags: Flags = {}
  let loopI = 0
  let loopOn = false
  let trainGo = false
  let trainT = 0
  let pairKey = '?'
  const placePair = (key: string) => {
    if (key === pairKey) return
    pairKey = key
    loopOn = key === 'skver' || key === ''
    if (loopOn) {
      ostap.root.visible = ipp.root.visible = true
      return
    }
    const pr = PAIR[key]
    if (!pr) return
    for (const [d, sp] of [
      [ostap, pr.ostap],
      [ipp, pr.ipp],
    ] as [Doll, Spot][]) {
      d.root.visible = true
      const pose = { ...STAND, ...(sp.pose ?? {}) }
      const far = Math.hypot(d.root.position.x - sp.x, d.root.position.z - sp.z)
      if (far > 0.1 && far < 12) {
        void d.pose({ ...STAND, turn: turnTo(d.root.position.x, d.root.position.z, sp.x, sp.z) }, 0.2)
        void d.walkTo(sp.x, sp.z, 1.2).then(() => {
          if (pairKey === key) void d.pose({ ...pose, turn: sp.turn }, 0.4)
        })
      } else d.place(sp.x, sp.z, sp.turn).set({ ...pose, turn: sp.turn })
    }
  }
  k.flagHooks.push((f: Flags) => {
    flags = f
    placePair(f.pair ?? '')
    const b = f.bez ?? 'here'
    void bez.pose({ ...STAND, ...(BEZ_POSE[b] ?? BEZ_POSE.here), turn: b === 'night' ? -10 : b === 'wild' ? 20 : -60 }, 0.5)
    bez.hat(b === 'cap' || b === 'talk', 'R')
    const arrive = f.arrive === '1'
    car.root.visible = true
    for (const d of [pas, dama, ...porters]) d.root.visible = arrive
    const go = f.train === 'go'
    if (go && !trainGo) trainT = 0
    trainGo = go
    for (const d of loaders) d.root.visible = f.load === '1'
    // ночью — только Безенчук над гробами
    const night = b === 'night'
    for (const d of [ostap, ipp, izv]) if (night) d.root.visible = false
    C.root.visible = !night
    car.root.visible = !night
    if (night) for (const d of [pas, dama, ...porters]) d.root.visible = false
  })

  const hp = new THREE.Vector3()
  k.anim((t, dt) => {
    // «пятый рейс вокруг сквера»
    if (loopOn) {
      const [x, z] = LOOP[loopI]
      if (Math.hypot(x - ostap.root.position.x, z - ostap.root.position.z) < 0.05) {
        loopI = (loopI + 1) % LOOP.length
        void ostap.walkTo(LOOP[loopI][0], LOOP[loopI][1], 1.0)
      } else if (Math.abs(ostap.v.turn - turnTo(ostap.root.position.x, ostap.root.position.z, x, z)) > 1) void ostap.walkTo(x, z, 1.0)
      // Ипполит Матвеевич — следом, в полутора шагах
      const dx = ostap.root.position.x - ipp.root.position.x
      const dz = ostap.root.position.z - ipp.root.position.z
      const dist = Math.hypot(dx, dz)
      if (dist > 1.3) void ipp.walkTo(ostap.root.position.x - (dx / dist) * 1.2, ostap.root.position.z - (dz / dist) * 1.2, 1.0)
    }
    // носильщик бежит с чемоданами от машины к вокзалу и обратно; второй стоит у машины (бляха сияет)
    if (flags.arrive === '1') {
      const q = (t * 0.12) % 1
      const x = TAXI.x - 3.2 - Math.sin(q * Math.PI) * 4.0
      const z = TAXI.z - 1.6 - Math.sin(q * Math.PI) * 8.0
      porters[0].place(x, z, q < 0.5 ? 205 : 25)
      porters[0].v.armR0 = 4
    }
    // пролётка «подкатывает» к стоянке слева
    const cq = (t * 0.06) % 1
    C.root.position.x = CABS.x - 6 + cq * 6
    rollCab(C, cq * 6, cq < 0.9 ? 1 : 0)
    // Безенчук в темноте: глаза горят — голова чуть поворачивается
    if (flags.bez === 'night') bez.v.headY = Math.sin(t * 0.4) * 18
    if (flags.bez === 'wild') bez.v.headY = Math.sin(t * 1.6) * 50
    // буфет: Симбиевич пьёт пиво и спрашивает; Мечников отвечает; звуковое оформление галдит
    simb.v.armR2 = 110 + Math.max(0, Math.sin(t * 0.8)) * 20
    if (flags.bufet === 'agafya' || flags.bufet === 'zvuk')
      zv.forEach((d, i) => {
        d.v.armR0 = 60 + Math.max(0, Math.sin(t * 4 + i)) * 50
        if (Math.sin(t * 5 + i * 2) > 0.3) d.say(0.15)
      })
    if (flags.bufet === 'zhorzh') {
      podk.v.armR0 = 80 + Math.max(0, Math.sin(t * 1.3)) * 40
      koch.v.armR0 = 80 + Math.max(0, Math.sin(t * 1.3 + 2)) * 40
      zhor.v.headY = Math.sin(t * 0.9) * 40
    }
    barman.v.armR0 = 50 + Math.max(0, Math.sin(t * 1.1)) * 30
    // Сестрин с женою прогуливается по перрону
    const sq = (t * 0.05) % 2
    const sx = XC - 14 + (sq < 1 ? sq : 2 - sq) * 18
    sestrin.place(sx, 2.6, sq < 1 ? 90 : -90)
    sestrina.place(sx - (sq < 1 ? 0.6 : -0.6), 2.95, sq < 1 ? 90 : -90)
    for (const d of [sestrin, sestrina]) d.v.armL0 = 10 + Math.sin(t * 3) * 6
    P.views.sestrin.at = [sx - 0.3, 1.9, 2.8]
    // поезд уходит
    if (trainGo) {
      trainT += dt
      const d = Math.min(120, trainT * trainT * 0.35)
      P.T.train.position.x = XC + d
      rollLoco(P.T.loco, d)
      for (const c of P.T.cars) rollCar(c, d)
    } else P.T.train.position.x = XC
    // кадры говорящих — за куклами
    for (const [id, d, w] of [
      ['ostap', ostap, 2.6],
      ['ipp', ipp, 2.6],
      ['bez', bez, 2.4],
    ] as [string, Doll, number][]) {
      if (!d.root.visible) continue
      d.head.getWorldPosition(hp)
      const v = P.views[id]
      v.at = [hp.x, hp.y - 0.4, hp.z]
      v.w = w
      v.h = w * 0.85
      v.yaw = id === 'bez' ? -20 : 10
      v.pitch = 5
    }
    if (ostap.root.visible) {
      const v = P.views.para
      v.at = [(ostap.root.position.x + ipp.root.position.x) / 2, 1.2, (ostap.root.position.z + ipp.root.position.z) / 2]
    }
  })
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  // под вечер жаркого дня: низкое солнце слева сзади, длинные тени по мостовой
  day: {
    sky: ['#a8b8c0', '#e0d6bc', '#f2deb2'],
    sun: { dir: [-0.78, 0.3, 0.55], color: '#ffd8a0', power: 3.4 },
    hemi: { sky: '#eee2c8', ground: '#7a6448', power: 1.2 },
    fog: { color: '#ead8b8', density: 0.006 },
    exposure: 1.18,
    sat: 0.46,
    clouds: { color: '#fff4e0', opacity: 0.25 },
    ink: '#22160e',
    paper: '#f4e0bc',
    vignette: 0.46,
  },
  // «В наступившей темноте»
  night: {
    sky: ['#04060a', '#0a0e16', '#141a22'],
    sun: { dir: [0.4, 0.6, 0.6], color: '#8aa0c0', power: 0.35 },
    hemi: { sky: '#2a3444', ground: '#0e0c0a', power: 0.6 },
    fog: { color: '#0a0e14', density: 0.01 },
    exposure: 1.6,
    sat: 0.42,
    stars: 0.4,
    lit: true,
    ink: '#06080a',
    paper: '#e2d4bc',
    vignette: 0.72,
  },
}

// ───────────── виды ─────────────

const views: Record<string, View3D> = {
  // A. площадь
  wide: { at: [XA + 2, 4.5, -8], w: 28, h: 16, pitch: 10 },
  vokzal: { at: [XA, 7.5, FZ], w: 26, h: 17, pitch: 4 },
  skver: { at: [(SKVER.x0 + SKVER.x1) / 2, 1.2, (SKVER.z0 + SKVER.z1) / 2], w: 15, h: 8, pitch: 22 },
  ten: { at: [XA + 2, 0.4, -2], w: 12, h: 6, yaw: -20, pitch: 30 },
  pyl: { at: [TAXI.x - 1.5, 1.5, TAXI.z - 1.6], w: 4.5, h: 3, yaw: 10, pitch: 6 },
  proletki: { at: [CABS.x - 2.0, 1.4, CABS.z], w: 9, h: 4.6, yaw: 8, pitch: 8 },
  mashina: { at: [TAXI.x, 1.2, TAXI.z - 0.6], w: 6.4, h: 3.6, yaw: 14, pitch: 8 },
  nosilshchiki: { at: [TAXI.x - 2.6, 1.3, TAXI.z - 3.2], w: 8, h: 4.4, yaw: 10, pitch: 8 },
  blyakha: { at: [TAXI.x - 1.65, 1.2, TAXI.z - 0.95], w: 1.1, h: 0.9, yaw: 6, pitch: 4 },
  muza: { at: [XA + 4, 2.4, -6], w: 24, h: 12, yaw: 6, pitch: 12 },
  para: { at: [XA, 1.2, -3], w: 5, h: 3.2, pitch: 6 },
  groby: { at: [GROBY.x, 0.9, GROBY.z], w: 4.2, h: 2.8, yaw: -18, pitch: 16 },
  dubovy: { at: [GROBY.x, 1.2, GROBY.z + 0.42], w: 2.6, h: 1.6, yaw: -20, pitch: 22 },
  ploshchad: { at: [XA - 2, 1.6, WALKZ + 2], w: 20, h: 9, pitch: 8 },
  noch: { at: [GROBY.x - 1.0, 1.4, GROBY.z + 0.6], w: 6.4, h: 4.2, yaw: -14, pitch: 8 },
  glaza: { at: [BEZ.x, 1.5, BEZ.z], w: 1.1, h: 0.9, yaw: -10, pitch: 2 },
  // B. буфет
  bufet: { at: [XB, 2.4, -2.0], w: 16, h: 7.4, pitch: 12 },
  stolik: { at: [T_SIMB[0], 1.1, T_SIMB[1]], w: 2.8, h: 2.0, yaw: 6, pitch: 14 },
  pivo: { at: [T_SIMB[0] - 0.5, 1.35, T_SIMB[1] + 0.2], w: 0.9, h: 0.75, yaw: 30, pitch: 8 },
  agafya: { at: [T_AGAF[0], 1.05, T_AGAF[1] - 0.6], w: 2.4, h: 1.9, yaw: -6, pitch: 14 },
  zvuk: { at: [T_AGAF[0], 1.25, T_AGAF[1] - 0.7], w: 3.6, h: 2.5, pitch: 12 },
  zhorzh: { at: [T_ZHOR[0], 1.1, T_ZHOR[1]], w: 3.0, h: 2.2, yaw: 8, pitch: 12 },
  okno: { at: [XB, 2.6, BUF.z0], w: 16, h: 7, pitch: 4 },
  // C. перрон
  perron: { at: [XC - 5, 2.4, -0.5], w: 15, h: 7.5, pitch: 8 },
  sestrin: { at: [XC - 6, 1.9, 2.8], w: 5, h: 3.0, pitch: 6 },
  bagazh: { at: [XC - 4.0, 1.8, -0.9], w: 4.6, h: 3.4, yaw: 10, pitch: 10 },
  press: { at: [XC - 3.4, 1.8, -0.8], w: 2.0, h: 1.8, yaw: 16, pitch: 10 },
  poezd: { at: [XC + 3, 2.0, TRACK_Z + 1], w: 15, h: 6, pitch: 8 },
  // говорящие
  ostap: { at: [XA, 1.5, 0], w: 2.6, h: 2.2, pitch: 5 },
  ipp: { at: [XA, 1.5, 0], w: 2.6, h: 2.2, pitch: 5 },
  bez: { at: [BEZ.x, 1.3, BEZ.z], w: 2.4, h: 2.0, yaw: -20, pitch: 5 },
  simbievich: { at: [T_SIMB[0] - 0.62, 1.15, T_SIMB[1] + 0.1], w: 1.8, h: 1.5, yaw: 40, pitch: 8 },
  mechnikov: { at: [T_SIMB[0] + 0.62, 1.15, T_SIMB[1] + 0.05], w: 1.8, h: 1.5, yaw: -40, pitch: 8 },
  galkin: { at: [T_AGAF[0] - 0.95, 1.5, T_AGAF[1] - 0.55], w: 1.5, h: 1.3, yaw: 30, pitch: 8 },
  palkin: { at: [T_AGAF[0] - 0.55, 1.5, T_AGAF[1] - 1.25], w: 1.5, h: 1.3, yaw: 18, pitch: 8 },
  zalkind: { at: [T_AGAF[0] + 1.0, 1.5, T_AGAF[1] - 0.55], w: 1.5, h: 1.3, yaw: -30, pitch: 8 },
}

export const kursky3d: Scene3D = {
  id: 'kursky',
  title: 'Курский вокзал',
  fov: 30,
  shadow: { center: [XA, 1, -6], size: 16 },
  shadowFollow: true,
  liveViews: true,
  cast: [OSTAP_DANDY, IPPOLIT_LAWN_HAT, BEZENCHUK, NOSILSHCHIK, PASSAZHIR, DAMA, DRIVER, IZVOZCHIK16, KOL_SIMBIEVICH, MECHNIKOV, KOL_AGAFYA, ...ZVUK, KOL_ACTOR, KOL_KOCHKAREV, ZHORZHETTA, BARMAN, KOL_SESTRIN, SESTRINA],
  beasts: [CAB_HORSE],
  defaultTime: 'day',
  times,
  build(k) {
    const M = mats(k)
    const S = square(k, M)
    buffet(k, M)
    const T = platform(k, M)
    people(k, { views, S, T })
    // ночью: фонари, окна вокзала; днём — чемодан у ног Безенчука? (нет: «Свой товар»)
    k.timed.push((_time, lit) => {
      for (const o of S.lamps) o.visible = lit
      for (const l of S.lampLights) l.intensity = lit ? 7 : 0
      for (const o of S.windows) o.visible = lit
    })
    // подсветка интерьера буфета спереди (отражённый свет)
    const fill = new THREE.PointLight('#fff0d8', 3.0, 22, 1.1)
    fill.position.set(XB, 4.5, 6)
    k.root.add(fill)
    void suitcase
    void soft
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(kursky3d.hotspots)) k.ball(0.05, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
  },
  views,
  hotspots: {
    blyakha: [TAXI.x - 1.65, 1.26, TAXI.z - 0.93],
    groby: [GROBY.x, 1.1, GROBY.z],
    dubovy: [GROBY.x, 1.35, GROBY.z + 0.42],
    pivo: [T_SIMB[0] - 0.5, 1.3, T_SIMB[1] + 0.2],
    press: [XC - 3.4, PER.y + 1.4, -0.8],
    stulya: [XC - 4.4, PER.y + 1.0, -0.9],
  },
}

export type { V3 }
