// Сталинград — в объёме (глава XXXV «И др.»). Два места вдоль X; зритель всюду смотрит с берега (+Z) в −Z.
//
//   A. Пристань (x ≈ 0): «Скрябин» пришел в Сталинград в начале июля. Друзья встретили его, прячась за ящиками на
//      пристани. Перед разгрузкой на пароходе состоялся тираж»: каменная набережная с ящиками, тюками и бочками,
//      дебаркадер, сходни; у дебаркадера — агитпароход «СКРЯБИН» (на верхней палубе — тиражные колёса «медью
//      и стеклом» и полотнище займа). «Сначала с парохода повалили колумбовцы и тиражные служащие. Среди них
//      выделялось сияющее лицо Персицкого»; «Персицкий сел в прокатный автомобиль, предварительно осмотрев его со
//      всех сторон и пощупав радиатор, и уехал, провожаемый почему-то криками «ура!»»; «с парохода был выгружен
//      гидравлический пресс»; «Стулья вынесли, когда уже стемнело. Колумбовцы погрузились в пять пароконных фургонов
//      и, весело крича, покатили прямо на вокзал». На улице вдоль набережной — автомобиль и фургоны.
//   B. Вокзал (x ≈ 120): каменный фасад с часами и доской «СТАЛИНГРАД», кассовое окошечко, доска с поездами
//      («театр едет в Пятигорск через Тихорецкую — Минеральные Воды»), фонари; справа у платформы — поезд.
//
// Время: day (приход «Скрябина», тираж, Персицкий) · evening (выгрузка пресса) · night (стулья, фургоны, вокзал).
// Флаги:
//   steamer = arrive — «Скрябин» подходит к пристани (иначе — у дебаркадера);  tirazh = 1 — на палубе крутят колёса
//   crowd   = off (с парохода валят колумбовцы и тиражные служащие) | quay (толпятся на набережной у фургонов)
//   persick = shout (кричит на набережной) | car (обходит автомобиль, щупает радиатор) | drive (уезжает под «ура!»)
//   press   = carry (пресс съезжает по сходням) | done (стоит на набережной);  props = 1 — несут фанерные щиты
//   chairs  = carry — крючники выносят стулья;  wagons = load (пять фургонов у набережной) | go (катят на вокзал)
//   pair    = hide (за ящиками) | peek (выглядывают) | talk (разговор в засаде) | go (идут на вокзал) ·
//             kassa (у кассы) | count (считают деньги) | ticket (у Ипполита Матвеевича — билет) — у вокзала
//   train   = 1 — у платформы поезд на Тихорецкую
// Виды: wide, arrive, steamer, tirazh, gangway, crowd, car, radiator, wagons, wagon, hide, persick, press, props,
//   chairs (A) · station, board, kassa, ticket, train (B); говорящие ostap, ipp, persick — за куклой.
// Предметы: tirazh (тиражные колёса), car (прокатный автомобиль), press (гидравлический пресс), wagons (фургоны),
//   board (доска с поездами), ticket (билет).

import * as THREE from 'three'
import { beast, type Beast, type BeastLook } from '../../../src/stage3d/beast'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Arm, type Doll, type DollLook, type Pose } from '../../../src/stage3d/doll'
import { roof, type Flags, type Kit, type V3 } from '../../../src/stage3d/kit'
import { canvasTex, planks, plaster, roofTin, signTex, softDisc, speckle, stains } from '../../../src/stage3d/textures'
import {
  IPP_RAGGED_HAT,
  KASSIR,
  KOL_ACTOR,
  KOL_AGAFYA,
  KOL_SESTRIN,
  KOL_SIMBIEVICH,
  KRYUCHNIK,
  KRYUCHNIK2,
  OSTAP_DANDY,
  PERSICK,
  SHOFER,
  TIRAZH,
  VOZNICA,
} from './cast/ch35'
import { gambsChair } from './parts/gambs'
import { crowdMass, tourer, type Car } from './parts/parade'
import { carriage, locomotive, track } from './parts/rail'
import { rod } from './parts/shapes'
import { lampPost } from './parts/summer'
import { cobbleTex, Cue, inHand } from './parts/town'
import { river, sandTex, steamer } from './parts/volga'

const D2R = Math.PI / 180
const INK = '#1c1915'
const RED = '#c8321f'
const PAPER = '#efe6d0'
const clamp01 = (x: number) => Math.min(1, Math.max(0, x))
const smooth = (x: number) => {
  const t = clamp01(x)
  return t * t * (3 - 2 * t)
}

// ───────────── размеры ─────────────

/** Набережная: высота, кромка у воды; улица за ней. */
const YQ = 1.2
const Z_EDGE = -9
const Z_ROAD0 = 3
const Z_ROAD1 = 12
/** Дебаркадер и сходни; «Скрябин» — за дебаркадером. */
const STAGE = { x0: -13, x1: 13, z0: -16, z1: -11, y: 0.75 }
const GANG_X = 2
const SHIP: V3 = [0, 0, -23.5]
/** Ящики, за которыми прячутся концессионеры. */
const CRATES: [number, number] = [8.4, -0.2]
const HIDE: [number, number] = [8.6, 2.5]
/** Прокатный автомобиль и пять фургонов на улице. */
const CAR: [number, number] = [-17, 7.4]
const WAGON_Z = 7.6
const WAGON_X = [14, 23, 32, 41, 50]
/** Вокзал. */
const XB = 120
const FACADE_Z = -6
/** Фасад вокзала: ширина; окна — арками, кроме места кассы (2), входа (3, 4) и доски поездов (5). */
const FW = 34
const winX = (i: number) => XB - FW / 2 + 1.6 + i * 4.1
const KASSA: V3 = [winX(2) + 0.8, 1.25, FACADE_Z + 0.25]
const BOARD: V3 = [winX(5) + 0.8, 2.6, FACADE_Z + 0.12]
const TRAIN_X = XB + 34

const HORSE_BAY: BeastLook = { kind: 'horse', coat: '#5a3e2a', mane: '#1e1610' }
const HORSE_GREY: BeastLook = { kind: 'horse', coat: '#8e877c', mane: '#3a3632' }
const HORSE_BLACK: BeastLook = { kind: 'horse', coat: '#2a2420', mane: '#141210' }

const STAND: Pose = { sit: false, legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], bow: 0, lean: 0, twist: 0, head: [0, 0, 0], armL: ARMS.down, armR: ARMS.down }
const WAVE: Arm = [150, 22, 30, 0]
const CARRY_UP: Arm = [168, 10, 40, 0]

// ───────────── фактуры ─────────────

/** Полотнище займа на борту: «Заем индустриализации». */
function loanTex(): THREE.CanvasTexture {
  return signTex('stal-loan', 8, 0.9, [{ text: 'ВЫИГРЫШНЫЙ ЗАЁМ ИНДУСТРИАЛИЗАЦИИ', size: 0.4, color: PAPER, ls: 0.06 }], { bg: '#a8281c', border: PAPER, worn: 0.25, pad: 0.05 })
}
function stationSignTex(): THREE.CanvasTexture {
  return signTex('stal-name', 6, 0.8, [{ text: 'СТАЛИНГРАД', size: 0.52, color: PAPER, serif: true, ls: 0.24 }], { bg: '#24325a', border: PAPER, worn: 0.25, pad: 0.06 })
}
function kassaSignTex(): THREE.CanvasTexture {
  return signTex('stal-kassa', 1.6, 0.4, [{ text: 'КАССА', size: 0.24, color: INK, ls: 0.2 }], { bg: '#ece4cf', border: INK, worn: 0.3, pad: 0.08 })
}
/** Доска отправления поездов: «театр едет в Пятигорск через Тихорецкую — Минеральные Воды». */
function boardTex(): THREE.CanvasTexture {
  return canvasTex('stal-board', 512, 384, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#1e2420'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = '#c9b88a'
    ctx.lineWidth = 6
    ctx.strokeRect(10, 10, w - 20, h - 20)
    ctx.fillStyle = '#efe6d0'
    ctx.textAlign = 'center'
    const sans = "'Oswald Variable', 'Oswald', 'Arial Narrow', sans-serif"
    ctx.font = `700 36px ${sans}`
    ctx.fillText('ОТПРАВЛЕНИЕ ПОЕЗДОВ', w / 2, 62)
    ctx.fillRect(40, 80, w - 80, 3)
    ctx.textAlign = 'left'
    const rows: [string, string][] = [
      ['Тихорецкая — Мин. Воды', '23.40'],
      ['Лиски — Москва', '6.15'],
      ['Поворино — Балашов', '9.05'],
      ['Астрахань', '14.30'],
    ]
    rows.forEach(([a, b], i) => {
      ctx.font = `${i === 0 ? 700 : 400} 30px ${sans}`
      ctx.fillStyle = i === 0 ? '#f2d27a' : '#d8d0bc'
      ctx.fillText(a, 40, 140 + i * 58)
      ctx.textAlign = 'right'
      ctx.fillText(b, w - 40, 140 + i * 58)
      ctx.textAlign = 'left'
    })
    speckle(ctx, w, h, rnd, 900, 0.08)
    stains(ctx, w, h, rnd, 5, 0.12, 0.6)
  })
}
/** Картонный билет Эдмондсона: «жесткий, бесплацкартный». */
function ticketTex(): THREE.CanvasTexture {
  return canvasTex('stal-ticket', 256, 128, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#c9b46a'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#1c1915'
    ctx.textAlign = 'center'
    const sans = "'Oswald Variable', 'Oswald', 'Arial Narrow', sans-serif"
    ctx.font = `700 22px ${sans}`
    ctx.fillText('СТАЛИНГРАД — МИН. ВОДЫ', w / 2, 34)
    ctx.font = `400 18px ${sans}`
    ctx.fillText('ЖЕСТКИЙ · БЕСПЛАЦКАРТНЫЙ', w / 2, 66)
    ctx.font = `700 26px ${sans}`
    ctx.fillText('№ 04817', w / 2, 104)
    ctx.fillStyle = RED
    ctx.fillRect(0, 76, w, 6)
    speckle(ctx, w, h, rnd, 300, 0.1)
  })
}

// ───────────── A. пристань ─────────────

interface Pier {
  ship: THREE.Group
  shipLights: THREE.Group
  drums: THREE.Group[]
  deckCrowd: THREE.Object3D
  lamps: THREE.Mesh[]
}

function pier(k: Kit): Pier {
  const g = k.group()
  // река и дальний низкий левый берег (Заволжье)
  const rv = river(k, -200, 320, -320, Z_EDGE + 0.5, { color: '#c8d0d4' })
  rv.mesh.castShadow = false
  k.plane(700, 10, k.mat('#6a6a52', { rough: 1 }), 60, 1.5, -300, { parent: g })
  // набережная: каменная стенка к воде, мостовая; улица — та же мостовая, дальше от воды
  const stone = k.tex(plaster('#9a948a', { worn: 0.8, key: 'stal-wall' }), [3, 2], { rough: 0.95 })
  const cob = k.texN(cobbleTex(), 80, (Z_ROAD1 - Z_EDGE) / 2.5, { rough: 0.95 })
  k.box(145, YQ + 1.5, Z_ROAD1 - Z_EDGE + 1, stone, 22.5, -1.5, (Z_EDGE + Z_ROAD1 + 1) / 2, { parent: g })
  k.box(145, 0.05, Z_ROAD1 - Z_EDGE, cob, 22.5, YQ, (Z_EDGE + Z_ROAD1) / 2, { parent: g })
  // тротуар и бордюр вдоль улицы, чугунные тумбы-кнехты у воды
  k.box(145, 0.14, 0.3, k.mat('#c8c0b0', { rough: 0.8 }), 22.5, YQ, Z_ROAD0 - 0.15, { parent: g })
  for (let x = -40; x <= 90; x += 9) k.cyl(0.16, 0.2, 0.55, k.mat('#2a2826', { rough: 0.5, metal: 0.5 }), x, YQ, Z_EDGE + 0.35, { parent: g, seg: 10 })
  // за улицей — травяной подъём высокого берега (под камерой общих планов)
  {
    const geo = new THREE.PlaneGeometry(260, 80, 52, 16)
    geo.rotateX(-Math.PI / 2)
    geo.translate(60, 0, Z_ROAD1 + 1 + 40)
    const pos = geo.attributes.position as THREE.BufferAttribute
    for (let i = 0; i < pos.count; i++) {
      const u = clamp01((pos.getZ(i) - Z_ROAD1 - 1) / 80)
      pos.setY(i, YQ - 0.02 + u * 9 + Math.sin(pos.getX(i) * 0.08) * 0.6 * u)
    }
    geo.computeVertexNormals()
    const bank = new THREE.Mesh(geo, k.texN(sandTex(), 40, 12, { rough: 1 }))
    bank.receiveShadow = true
    g.add(bank)
  }
  // дебаркадер: понтон, домик, вывеска; сходни на набережную
  const S = STAGE
  const sg = k.group(0, 0, 0, { parent: g })
  k.box(S.x1 - S.x0, 1.2, S.z1 - S.z0, k.mat('#2a2622', { rough: 0.7 }), 0, -0.45, (S.z0 + S.z1) / 2, { parent: sg })
  k.box(S.x1 - S.x0 + 0.2, 0.08, S.z1 - S.z0 + 0.2, k.mat('#8a7458', { rough: 0.9 }), 0, S.y, (S.z0 + S.z1) / 2, { parent: sg })
  const white = k.mat('#e4dccb', { rough: 0.8 })
  k.box(14, 2.6, 3.2, white, -3.5, S.y, (S.z0 + S.z1) / 2 - 0.4, { parent: sg })
  roof(k, 14.4, 3.4, 1.0, k.tex(roofTin('#5a6a60'), [2, 2], { rough: 0.6, metal: 0.2 }), -10.7, S.y + 2.6, (S.z0 + S.z1) / 2 + 1.3, { parent: sg, over: 0.3 })
  const pierName = signTex('stal-pier', 5.2, 0.8, [{ text: 'СТАЛИНГРАД', size: 0.5, color: INK, ls: 0.22 }], { bg: '#ece4cf', border: INK, worn: 0.35, pad: 0.08 })
  k.plane(4.6, 0.72, k.mat('#ffffff', { map: pierName, rough: 0.8 }), -3.5, S.y + 3.0, (S.z0 + S.z1) / 2 + 1.24, { parent: sg })
  for (let i = 0; i < 4; i++) k.plane(1.0, 1.0, k.mat('#2a3036', { rough: 0.3, metal: 0.2 }), -8.5 + i * 3.2, S.y + 1.6, (S.z0 + S.z1) / 2 + 1.23, { parent: sg })
  const railM = k.mat('#dcd6c6', { rough: 0.7 })
  for (let x = S.x0; x <= S.x1; x += 1.6) k.box(0.05, 0.95, 0.05, railM, x, S.y, S.z1 - 0.1, { parent: sg, cast: false })
  k.box(S.x1 - S.x0, 0.05, 0.05, railM, 0, S.y + 0.92, S.z1 - 0.1, { parent: sg, cast: false })
  // сходни с дебаркадера на набережную
  const gl = Math.hypot(Z_EDGE - S.z1, YQ - S.y)
  const gang = k.group(GANG_X, S.y + 0.05, S.z1, { parent: sg })
  gang.rotation.x = -Math.atan2(YQ - S.y, Z_EDGE - S.z1)
  k.box(2.0, 0.08, gl + 0.2, k.mat('#7a6448', { rough: 0.9 }), 0, 0, gl / 2, { parent: gang })
  for (const sx of [-1, 1]) k.box(0.05, 0.9, gl, railM, sx, 0.06, gl / 2, { parent: gang, cast: false })
  // ящики — штабелем (за ними прячутся концессионеры), тюки хлопка, бочки
  const crateM = k.tex(planks('#9a8462', { dir: 'h', n: 4, worn: 0.6, key: 'stal-crate' }), [1, 1], { rough: 0.9 })
  const crateD = k.tex(planks('#7a6648', { dir: 'v', n: 5, worn: 0.7, key: 'stal-crate2' }), [1, 1], { rough: 0.9 })
  const crate = (x: number, y: number, z: number, s: number, r: number, m: THREE.Material) => k.box(s, s * 0.82, s, m, x, y, z, { parent: g, ry: r })
  const [cx, cz] = CRATES
  crate(cx - 1.3, YQ, cz, 1.2, 4, crateM)
  crate(cx, YQ, cz + 0.1, 1.25, -3, crateD)
  crate(cx + 1.3, YQ, cz - 0.1, 1.15, 6, crateM)
  crate(cx + 1.4, YQ + 0.94, cz - 0.05, 1.05, -8, crateD)
  crate(cx + 2.6, YQ, cz + 0.4, 0.9, 20, crateD)
  crate(cx + 2.5, YQ + 0.74, cz + 0.3, 0.8, 32, crateM)
  crate(cx - 2.5, YQ, cz + 0.3, 1.0, -14, crateD)
  // на чём сидят в засаде — ящик поменьше и тюк
  crate(HIDE[0] - 0.9, YQ, HIDE[1] - 1.0, 0.6, 12, crateD)
  k.box(0.8, 0.5, 0.55, k.mat('#d8d0bc', { rough: 1 }), HIDE[0] + 0.45, YQ, HIDE[1] - 0.95, { parent: g, ry: -8 })
  for (const [x, z, r] of [[-12, -4, 0], [-10.4, -4.2, 12], [-11.2, -3.4, -8], [16, -5, 5], [17.4, -5.2, -10]] as const) {
    const b = k.box(1.4, 0.9, 1.0, k.mat('#d8d0bc', { rough: 1 }), x, YQ, z, { parent: g, ry: r })
    b.castShadow = true
  }
  const barrel = k.mat('#5a4430', { rough: 0.85 })
  for (let i = 0; i < 6; i++) k.cyl(0.34, 0.38, 0.95, barrel, -16 + (i % 3) * 0.8, YQ, -1.5 - Math.floor(i / 3) * 0.85, { parent: g, seg: 12 })
  k.bake(g)
  // фонари на набережной
  const lamps: THREE.Mesh[] = []
  for (const x of [-22, -6, 12, 30, 48, 66]) {
    const L = lampPost(k, x, Z_EDGE + 1.0, { h: 3.6, light: x === -6 || x === 12, power: 9 })
    L.g.position.y = YQ
    lamps.push(L.globe)
  }
  // «Скрябин»: колёсный пароход у дебаркадера; на верхней палубе — тиражные колёса и полотнище займа
  const ship = k.group(SHIP[0], SHIP[1], SHIP[2])
  const st = steamer(k, 'СКРЯБИН', { parent: ship, ry: 180 })
  const loan = k.plane(9, 1.0, k.mat('#ffffff', { map: loanTex(), rough: 0.8 }), 0, 5.2, 3.04, { parent: ship })
  loan.renderOrder = 1
  const drums: THREE.Group[] = []
  const brass = k.mat('#c9a24a', { rough: 0.3, metal: 0.85 })
  const glassM = k.mat('#cfe0e4', { rough: 0.05, metal: 0.2, transparent: true, opacity: 0.35, side: THREE.DoubleSide })
  // рубка на стойках: под ней — будка (иначе она висит над палубой)
  k.box(3.0, 2.1, 3.2, k.mat('#e8e4d8', { rough: 0.6 }), -7.5, 4.2, 0, { parent: ship })
  for (const dx of [-11.0, -13.4]) {
    const stand = k.group(dx, 1.72, 0.9, { parent: ship })
    for (const s of [-1, 1]) k.box(0.08, 1.1, 0.08, k.mat('#3a2a1e', { rough: 0.7 }), 0, 0, s * 0.55, { parent: stand })
    const drum = k.group(0, 1.1, 0, { parent: stand })
    const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 1.0, 16, 1, true), glassM)
    cyl.rotation.x = Math.PI / 2
    drum.add(cyl)
    for (const s of [-1, 1]) {
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.035, 6, 24), brass)
      rim.position.z = s * 0.5
      drum.add(rim)
    }
    for (let i = 0; i < 6; i++) k.box(0.03, 0.03, 1.0, brass, Math.cos(i) * 0.45, Math.sin(i) * 0.45, 0, { parent: drum, cast: false })
    // билетики-номера внутри
    for (let i = 0; i < 14; i++) k.box(0.05, 0.02, 0.03, k.mat('#ece4cf', { rough: 0.9 }), Math.cos(i * 2.3) * 0.3, Math.sin(i * 1.7) * 0.3, Math.sin(i) * 0.4, { parent: drum, cast: false })
    drums.push(drum)
  }
  // стол комиссии и публика на верхней палубе
  k.box(2.4, 0.8, 1.0, k.mat(RED, { rough: 0.8 }), -12.2, 1.72, -1.4, { parent: ship })
  const deckCrowd = crowdMass(
    k,
    Array.from({ length: 12 }, (_, i) => [-14.6 + (i % 6) * 0.9, 2.4 - Math.floor(i / 6) * 4.6 + (i % 2) * 0.3, 1.66] as [number, number, number?]),
    { coats: ['#ece8dc', '#4a4a46', '#6a5a48', '#2e2c30'], arms: 3, parent: k.group(0, 1.72, 0, { parent: ship }) },
  )
  return { ship, shipLights: st.lights, drums, deckCrowd, lamps }
}

// ───────────── фургоны и пресс ─────────────

interface Wagon {
  root: THREE.Group
  wheels: THREE.Object3D[]
  horses: Beast[]
}

/** Пароконный фургон: кузов из досок на четырёх колёсах, полотняный верх на дугах, дышло и пара лошадей. Едет в +X. */
function wagon(k: Kit, x: number, z: number, looks: [BeastLook, BeastLook], seed: number): Wagon {
  const root = k.group(x, YQ, z)
  const g = k.group(0, 0, 0, { parent: root })
  const wood = k.tex(planks('#7a6448', { dir: 'h', n: 4, worn: 0.8, key: 'stal-wagon' }), [1.2, 1.2], { rough: 0.9 })
  const dark = k.mat('#3a2c1e', { rough: 0.9 })
  const canvas = k.mat(seed % 2 ? '#d8d0bc' : '#c8bc9c', { rough: 1, side: THREE.DoubleSide })
  k.box(3.6, 0.1, 1.5, dark, 0, 0.82, 0, { parent: g })
  for (const s of [-1, 1]) k.box(3.6, 0.55, 0.06, wood, 0, 0.9, s * 0.74, { parent: g })
  k.box(0.06, 0.55, 1.5, wood, -1.78, 0.9, 0, { parent: g })
  // верх: полотно на дугах (полуцилиндр вдоль X)
  const top = new THREE.Mesh(new THREE.CylinderGeometry(0.78, 0.78, 1.7, 14, 1, true, 0, Math.PI), canvas)
  top.rotation.z = Math.PI / 2
  top.position.set(-0.9, 1.45, 0)
  top.castShadow = true
  g.add(top)
  // козлы
  k.box(0.5, 0.5, 1.3, dark, 1.6, 0.9, 0, { parent: g })
  k.box(0.4, 0.08, 1.3, wood, 1.6, 1.42, 0, { parent: g })
  // дышло и вальки
  rod(k, [1.8, 0.9, 0], [4.9, 1.0, 0], 0.045, dark, g, 7)
  k.box(0.08, 0.08, 1.6, dark, 2.2, 0.85, 0, { parent: g })
  k.bake(g)
  const wheels: THREE.Object3D[] = []
  for (const [wx, r] of [
    [-1.2, 0.52],
    [1.2, 0.42],
  ] as const)
    for (const s of [-1, 1]) {
      const w = k.group(wx, r, s * 0.82, { parent: root })
      const rim = new THREE.Mesh(new THREE.TorusGeometry(r, 0.035, 6, 20), dark)
      rim.castShadow = true
      w.add(rim)
      for (let i = 0; i < 6; i++) {
        const sp = new THREE.Mesh(new THREE.BoxGeometry(0.03, r * 2 - 0.05, 0.03), dark)
        sp.rotation.z = (i / 6) * Math.PI
        w.add(sp)
      }
      wheels.push(w)
    }
  const horses = [-0.42, 0.42].map((dz, i) => {
    const h = beast(k, looks[i], 3.9, dz, { parent: root })
    h.root.rotation.y = Math.PI
    return h
  })
  return { root, wheels, horses }
}

/** Гидравлический пресс театра: чугунная станина с двумя колоннами, траверса, цилиндр, манометр — на салазках. */
function press(k: Kit): THREE.Group {
  const g = k.group()
  const iron = k.mat('#2e3a32', { rough: 0.45, metal: 0.55 })
  const steel = k.mat('#8a8680', { rough: 0.3, metal: 0.85 })
  const brass = k.mat('#c9a24a', { rough: 0.3, metal: 0.85 })
  const wood = k.mat('#6a5440', { rough: 0.9 })
  for (const s of [-1, 1]) k.box(1.8, 0.14, 0.18, wood, 0, 0, s * 0.45, { parent: g })
  k.box(1.4, 0.3, 1.0, iron, 0, 0.14, 0, { parent: g })
  k.cyl(0.36, 0.38, 0.5, iron, 0, 0.44, 0, { parent: g, seg: 18 })
  k.cyl(0.26, 0.26, 0.24, steel, 0, 0.94, 0, { parent: g, seg: 16 })
  k.box(1.1, 0.08, 0.8, steel, 0, 1.18, 0, { parent: g })
  for (const s of [-1, 1]) k.cyl(0.07, 0.07, 1.5, steel, s * 0.5, 0.44, 0, { parent: g, seg: 10 })
  k.box(1.3, 0.28, 0.5, iron, 0, 1.94, 0, { parent: g })
  k.cyl(0.13, 0.13, 0.04, brass, 0.4, 0.62, 0.52, { parent: g, rx: 90, seg: 16 })
  k.cyl(0.11, 0.11, 0.045, k.mat('#ece6d6', { rough: 0.4 }), 0.4, 0.62, 0.53, { parent: g, rx: 90, seg: 16 })
  k.bake(g)
  return g
}

// ───────────── B. вокзал ─────────────

function station(k: Kit): { train: THREE.Group; lamps: THREE.Mesh[] } {
  const g = k.group()
  const W = FW
  const H = 8
  // своя площадь у вокзала (набережная кончается при x = 95)
  k.box(115, 1.0, 60, k.texN(cobbleTex(), 46, 24, { rough: 0.95 }), 152.5, YQ - 1.0, 0, { parent: g })
  const wall = k.tex(plaster('#d8ccb0', { worn: 0.55, key: 'stal-station' }), [3, 3], { rough: 0.9 })
  const trim = k.mat('#ece6d6', { rough: 0.7 })
  const x0 = XB - W / 2
  // фасад: арки окон, средний вход, окошечко кассы
  const skip = new Set([2, 3, 4, 5])
  const holes: [number, number][][] = []
  for (let i = 0; i < 8; i++) {
    if (skip.has(i)) continue
    const hx = winX(i) - x0
    const pts: [number, number][] = [[hx, 1.1], [hx + 1.6, 1.1]]
    for (let j = 0; j <= 8; j++) {
      const a = (j / 8) * Math.PI
      pts.push([hx + 0.8 + Math.cos(a) * 0.8, 3.6 + Math.sin(a) * 0.8])
    }
    holes.push(pts)
  }
  holes.push([[W / 2 - 1.6, 0], [W / 2 + 1.6, 0], [W / 2 + 1.6, 3.8], [W / 2 - 1.6, 3.8]])
  const kx = KASSA[0] - x0
  holes.push([[kx - 0.5, 0.95], [kx + 0.5, 0.95], [kx + 0.5, 1.95], [kx - 0.5, 1.95]])
  k.extrude([[0, 0], [W, 0], [W, H], [0, H]], 0.5, wall, x0, YQ, FACADE_Z, { parent: g, holes })
  // за фасадом — зал (тёмная глубь), дальше — корпус
  k.box(W - 0.6, H, 7, k.mat('#8a8070', { rough: 0.95 }), XB, YQ, FACADE_Z - 3 - 3.5, { parent: g })
  const glass = k.mat('#20262a', { rough: 0.2, metal: 0.3 })
  for (let i = 0; i < 8; i++) {
    if (skip.has(i)) continue
    k.box(1.6, 3.4, 0.05, glass, winX(i) + 0.8, YQ + 1.1, FACADE_Z - 0.3, { parent: g })
  }
  k.box(3.2, 3.8, 0.06, k.mat('#3a2c20', { rough: 0.6 }), XB, YQ, FACADE_Z - 0.32, { parent: g })
  k.box(W + 0.6, 0.4, 0.7, trim, XB, YQ + H, FACADE_Z - 0.1, { parent: g })
  // средний аттик с часами и доской «СТАЛИНГРАД»
  k.extrude([[-5, 0], [5, 0], [5, 2.4], [0, 4.0], [-5, 2.4]], 0.6, wall, XB, YQ + H + 0.4, FACADE_Z, { parent: g })
  k.cyl(0.8, 0.8, 0.1, trim, XB, YQ + H + 2.2, FACADE_Z + 0.05, { parent: g, rx: 90, seg: 24 })
  k.cyl(0.7, 0.7, 0.1, k.mat('#f4f0e4', { rough: 0.5 }), XB, YQ + H + 2.2, FACADE_Z + 0.1, { parent: g, rx: 90, seg: 24 })
  k.box(0.05, 0.55, 0.02, k.mat(INK), XB, YQ + H + 2.2, FACADE_Z + 0.16, { parent: g, cast: false, rz: 200 })
  k.box(0.06, 0.38, 0.02, k.mat(INK), XB, YQ + H + 2.2, FACADE_Z + 0.17, { parent: g, cast: false, rz: 110 })
  k.plane(5.6, 0.75, k.mat('#ffffff', { map: stationSignTex(), rough: 0.6 }), XB, YQ + 5.0, FACADE_Z + 0.04, { parent: g })
  roof(k, W + 0.4, 9, 2.2, k.tex(roofTin('#5a6a60'), [2, 2], { rough: 0.6, metal: 0.25 }), x0 - 0.2, YQ + H + 0.4, FACADE_Z, { parent: g, over: 0.4 })
  // окошечко кассы: наличник, полочка, надпись
  const frame = k.mat('#5a4430', { rough: 0.7 })
  for (const [dx, dy, w, h] of [
    [0, 0.85, 1.2, 0.1],
    [0, 1.95, 1.2, 0.1],
    [-0.56, 0.95, 0.1, 1.0],
    [0.56, 0.95, 0.1, 1.0],
  ] as const)
    k.box(w, h, 0.1, frame, KASSA[0] + dx, YQ + dy, FACADE_Z + 0.05, { parent: g })
  k.box(1.2, 0.05, 0.36, frame, KASSA[0], YQ + 0.93, FACADE_Z + 0.16, { parent: g })
  k.plane(1.3, 0.32, k.mat('#ffffff', { map: kassaSignTex(), rough: 0.7 }), KASSA[0], YQ + 2.3, FACADE_Z + 0.03, { parent: g })
  // доска поездов
  k.box(2.4, 1.85, 0.08, k.mat('#3a2c20', { rough: 0.7 }), BOARD[0], YQ + 0.85, FACADE_Z + 0.04, { parent: g })
  k.plane(2.2, 1.65, k.mat('#ffffff', { map: boardTex(), rough: 0.7 }), BOARD[0], BOARD[1] + 0.33, FACADE_Z + 0.09, { parent: g })
  // скамьи у стены
  for (const x of [XB - 13, XB + 12.5]) {
    k.box(2.2, 0.06, 0.45, k.mat('#6a5440', { rough: 0.8 }), x, YQ + 0.44, FACADE_Z + 0.6, { parent: g })
    for (const dx of [-0.95, 0.95]) k.box(0.06, 0.44, 0.4, k.mat('#2a2622'), x + dx, YQ, FACADE_Z + 0.6, { parent: g })
  }
  k.bake(g)
  // в кассе свет: светлая стена за окошечком и лампа
  k.litPane(1.6, 1.4, KASSA[0], YQ + 1.5, FACADE_Z - 2.95, ['night', 'evening'], { color: '#f6d28a' })
  k.lamp(KASSA[0], YQ + 2.3, FACADE_Z - 1.4, '#ffd08a', 4, 4, ['night', 'evening'])
  const lamps: THREE.Mesh[] = []
  for (const x of [XB - 15, XB - 4, XB + 5, XB + 16]) {
    const L = lampPost(k, x, FACADE_Z + 3.2, { h: 3.4, light: x === XB - 4, power: 8 })
    L.g.position.y = YQ
    lamps.push(L.globe)
  }
  // поезд на Тихорецкую — правее, у платформы
  track(k, TRAIN_X - 30, TRAIN_X + 40, 1.6, YQ + 0.36)
  const train = k.group(TRAIN_X, YQ + 0.36, 1.6)
  const loco = locomotive(k, train)
  loco.root.position.x = 22
  for (const cxp of [3.5, -11]) {
    const car = carriage(k, { parent: train })
    car.root.position.x = cxp
    car.dim.visible = false
    car.glow.visible = true
  }
  return { train, lamps }
}

// ───────────── люди ─────────────

function people(k: Kit, views: Record<string, View3D>, hots: Record<string, V3>, P: Pier, B: { train: THREE.Group }): void {
  let clock = 0
  const tmp = new THREE.Vector3()
  const at = (d: Doll, x: number, z: number, turn: number, pose: Pose, y = YQ) => {
    d.place(x, z, turn).set({ ...STAND, ...pose })
    d.root.position.y = y
    d.update(clock, 0)
  }
  const ostap = doll(k, OSTAP_DANDY, 0, 0, STAND)
  const ipp = doll(k, IPP_RAGGED_HAT, 0, 0, STAND)
  const pers = doll(k, PERSICK, 0, 0, STAND)
  const shofer = doll(k, SHOFER, 0, 0, STAND)
  const kassir = doll(k, KASSIR, KASSA[0], FACADE_Z - 0.75, STAND)
  kassir.root.position.y = YQ - 0.25
  kassir.v.turn = 0
  k.talker('ostap', ostap)
  k.talker('ipp', ipp)
  k.talker('persick', pers)
  const sO = OSTAP_DANDY.h / 1.75
  const sP = PERSICK.h / 1.75
  const sI = IPP_RAGGED_HAT.h / 1.75
  // цейсовский бинокль на ремешке у Персицкого
  {
    const bin = k.group(0, 0.2 * sP, 0.15 * sP, { parent: pers.torso })
    const black = k.mat('#1a1816', { rough: 0.4, metal: 0.4 })
    for (const s of [-1, 1]) k.cyl(0.022 * sP, 0.026 * sP, 0.1 * sP, black, s * 0.03 * sP, 0, 0, { parent: bin, cast: false })
  }
  // билет в руке Ипполита Матвеевича; монеты на ладони Остапа
  const ticket = inHand(k, ipp, 'R', 0, -0.07, 0.05)
  const ticketCard = k.plane(0.1 * sI, 0.05 * sI, k.mat('#ffffff', { map: ticketTex(), rough: 0.8, side: THREE.DoubleSide }), 0, 0, 0, { parent: ticket })
  const qTicket = new THREE.Quaternion()
  const qWant = new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.35, 20 * (Math.PI / 180), 0, 'YXZ'))
  const coins = inHand(k, ostap, 'R', 0, -0.05, 0.05)
  for (let i = 0; i < 4; i++) k.cyl(0.012 * sO, 0.012 * sO, 0.003, k.mat('#a8a49c', { rough: 0.3, metal: 0.8 }), (i - 1.5) * 0.012 * sO, 0.004 * i, 0, { parent: coins, cast: false })
  // крючники: пресс, стулья, фанерные щиты
  const kr = [doll(k, KRYUCHNIK, 0, 0, STAND), doll(k, KRYUCHNIK2, 0, 0, STAND)]
  const chairsOnBack = kr.map((d) => {
    const c = gambsChair(k, 0, 0, 0, { parent: d.torso })
    c.group.position.set(0, 0.62 * (d.h / 1.75), -0.12)
    c.group.rotation.set(Math.PI, 0, 0)
    return c.group
  })
  const pressG = press(k)
  const propsG = k.group()
  const spectrum = ['#c8321f', '#d8862a', '#e0c840', '#4e8a4a', '#5a9ab8', '#3a4a9a']
  spectrum.forEach((c, i) => k.box(1.2, 1.6, 0.04, k.mat(c, { rough: 0.8 }), (i % 3) * 0.06, 0, (i - 2.5) * 0.06, { parent: propsG, rz: (i % 2 ? 1 : -1) * 3 }))
  // колумбовцы и тиражные служащие
  const troupeLooks: DollLook[] = [KOL_AGAFYA, KOL_SESTRIN, KOL_SIMBIEVICH, KOL_ACTOR, TIRAZH]
  const troupe = troupeLooks.map((L) => doll(k, L, 0, 0, STAND))
  // зелёный зонтик Агафьи Тихоновны — «Я хочу Подколесина»
  {
    const h = inHand(k, troupe[0], 'R', 0, -0.05, 0.03)
    const s = KOL_AGAFYA.h / 1.75
    rod(k, [0, 0, 0], [0, 0.75 * s, 0.1 * s], 0.008 * s, k.mat('#2a2018', { rough: 0.6 }), h, 5)
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.42 * s, 0.22 * s, 12, 1, true), k.mat('#3e7a3a', { rough: 0.7, side: THREE.DoubleSide }))
    cone.position.set(0, 0.7 * s, 0.09 * s)
    h.add(cone)
  }
  // толпа, что валит с парохода (слитые фигурки), и толпа у фургонов с криками «ура»
  const stream = k.group(0, YQ, 0)
  crowdMass(
    k,
    Array.from({ length: 16 }, (_, i) => [GANG_X - 1 + (i % 4) * 0.7 + (i % 3) * 0.2, -7 + Math.floor(i / 4) * 1.6 + (i % 2) * 0.4, 1.62 + (i % 3) * 0.06] as [number, number, number?]),
    { coats: ['#ece8dc', '#4a4a46', '#c8bca0', '#5a5a6a', '#d8c8a8'], arms: 5, parent: stream, hats: ['#d8d0bc', null, '#2a2622', '#3e5a3a', null] },
  )
  const hurrah = crowdMass(
    k,
    Array.from({ length: 10 }, (_, i) => [CAR[0] - 3 + (i % 5) * 1.0, CAR[1] - 3.2 - Math.floor(i / 5) * 0.9, 1.64] as [number, number, number?]),
    { coats: ['#ece8dc', '#4a4a46', '#c8bca0', '#5a5a6a'], arms: 2, parent: k.group(0, YQ, 0) },
  )
  // автомобиль и фургоны
  const car: Car = tourer(k, { color: '#2e3a46', x: CAR[0], z: CAR[1] })
  car.root.position.y = YQ
  const wagons = WAGON_X.map((x, i) => wagon(k, x, WAGON_Z, i % 2 ? [HORSE_GREY, HORSE_BAY] : [HORSE_BAY, HORSE_BLACK], i))
  const riders = wagons.map((w, i) =>
    crowdMass(
      k,
      Array.from({ length: 5 }, (_, j) => [0.05 + (j % 3) * 0.48, -0.42 + (j % 2) * 0.84, 1.22 + (j % 3) * 0.05] as [number, number, number?]),
      { coats: ['#ece8dc', '#5a5a6a', '#c8bca0', '#4a4a46', '#d8c8a8'], arms: 2, parent: k.group(0, 0.85, 0, { parent: w.root }), hats: i === 0 ? ['#3e5a3a', null] : undefined },
    ),
  )
  const voz = doll(k, VOZNICA, 0, 0, { ...STAND, sit: true, seat: 1.42 })
  wagons[0].root.add(voz.root)
  voz.root.position.set(1.6, 0, 0)
  voz.v.turn = 90

  // ── флаги ──
  const cue = new Cue()
  let pairSt = '?'
  let persSt = '?'
  let crowdSt = '?'
  let pressSt = '?'
  let chairsSt = '?'
  let wagonSt = '?'
  let shipSt = '?'
  let carT = 0
  let carGo = false
  let wagonT = 0
  let wagonGo = false
  let shipT = 0
  let pressT = 0
  let streamT = 0
  let chairT = 0

  const setPair = (s: string) => {
    if (s === pairSt) return
    pairSt = s
    const id = cue.next()
    ostap.root.visible = ipp.root.visible = s !== ''
    ticket.visible = s === 'ticket'
    coins.visible = s === 'count'
    const [hx, hz] = HIDE
    switch (s) {
      case 'hide':
        // «прячась за ящиками на пристани», «Сидя в засаде»: сидят за ящиками, пригнувшись
        at(ostap, hx - 0.9, hz - 1.0, 180, { sit: true, seat: 0.6, bow: 26, head: [0, 10, 0], armL: [50, 10, 70, -30], armR: [40, -10, 60, -20] })
        at(ipp, hx + 0.45, hz - 0.95, 186, { sit: true, seat: 0.5, bow: 32, head: [0, 6, 0], armL: ARMS.lap, armR: ARMS.lap })
        break
      case 'peek':
        // выглядывают из-за ящиков
        at(ostap, hx - 0.9, hz - 1.0, 184, { sit: true, seat: 0.6, bow: 10, head: [0, -10, 0], armL: [70, 10, 80, -40], armR: [60, -10, 60, -20] })
        at(ipp, hx + 0.45, hz - 0.95, 176, { sit: true, seat: 0.5, bow: 8, head: [0, -14, 0], armL: [60, 10, 70, -30], armR: ARMS.lap })
        break
      case 'talk':
        at(ostap, hx - 0.9, hz - 1.0, 70, { sit: true, seat: 0.6, bow: 6, head: [10, -4, 0], armL: ARMS.lap, armR: [50, 10, 70, -20] })
        at(ipp, hx + 0.45, hz - 0.95, -75, { sit: true, seat: 0.5, bow: 10, head: [-10, 4, 0], armL: ARMS.lap, armR: ARMS.lap })
        break
      case 'go':
        at(ostap, hx, hz + 1.6, 90, {})
        at(ipp, hx - 1.2, hz + 1.9, 90, {})
        void ostap.walkTo(hx + 22, hz + 3.0, 1.2)
        void (async () => {
          await ipp.wait(0.4)
          if (cue.live(id)) await ipp.walkTo(hx + 20.6, hz + 3.3, 1.1)
        })()
        break
      case 'kassa':
        // у кассового окошечка: Остап наклонился к окошку, Ипполит Матвеевич за ним
        at(ostap, KASSA[0] + 0.15, FACADE_Z + 0.75, 180, { bow: 14, head: [0, 4, 0], armL: [60, -10, 70, -20], armR: ARMS.down })
        at(ipp, KASSA[0] + 1.3, FACADE_Z + 1.5, -150, { bow: 6, head: [0, 6, 0], armL: ARMS.back, armR: ARMS.back })
        break
      case 'count':
        at(ostap, KASSA[0] + 0.9, FACADE_Z + 1.4, 160, { bow: 18, head: [0, 30, 0], armL: [44, -10, 70, -30], armR: [52, -10, 80, -40] })
        at(ipp, KASSA[0] + 1.9, FACADE_Z + 1.6, -140, { bow: 16, head: [-10, 26, 0], armL: ARMS.back, armR: ARMS.front })
        break
      case 'ticket':
        at(ostap, KASSA[0] + 0.3, FACADE_Z + 1.6, 120, { head: [-10, -4, 0], armL: [-15, 45, 100, -90], armR: [-15, 45, 100, -90] })
        at(ipp, KASSA[0] + 1.6, FACADE_Z + 1.7, -40, { bow: 6, head: [0, 22, 0], armL: ARMS.down, armR: [70, -14, 80, -30] })
        break
      case 'vtalk':
        at(ostap, KASSA[0] + 0.6, FACADE_Z + 1.6, 120, { head: [0, -4, 0], armL: [-15, 45, 100, -90], armR: [60, 10, 70, -20] })
        at(ipp, KASSA[0] + 1.8, FACADE_Z + 1.7, -110, { bow: 8, head: [0, 8, 0], armL: ARMS.front, armR: ARMS.front })
        break
      default:
        ostap.root.visible = ipp.root.visible = false
    }
  }
  const setPers = (s: string) => {
    if (s === persSt) return
    persSt = s
    const id = cue.next()
    pers.root.visible = s !== ''
    shofer.root.visible = true
    if (pers.root.parent !== k.root) k.root.attach(pers.root)
    const [cx, cz] = CAR
    // шофёр — у машины, потом за рулём
    if (shofer.root.parent !== car.root) car.root.add(shofer.root)
    at(shofer, 1.45, -0.24, 90, { sit: true, seat: 0.8, armL: [60, -10, 60, -20], armR: [60, -10, 60, -20] }, 0)
    switch (s) {
      case 'shout':
        // «— Да! Моментально еду в Москву!» — на набережной, машет кепкой
        at(pers, GANG_X - 2.2, -5.6, 20, { head: [0, -12, 0], armL: [-15, 45, 100, -90], armR: WAVE })
        break
      case 'car': {
        // «предварительно осмотрев его со всех сторон и пощупав радиатор»
        at(pers, cx - 1.4, cz - 1.5, 90, { head: [0, 14, 0] })
        void (async () => {
          for (const [x, z] of [
            [cx + 1.2, cz - 1.4],
            [cx + 3.9, cz - 0.9],
            [cx + 4.3, cz + 0.2],
          ] as [number, number][]) {
            if (!cue.live(id)) return
            await pers.walkTo(x, z, 0.9)
          }
          if (!cue.live(id)) return
          pers.v.turn = -90
          await pers.pose({ bow: 22, head: [0, 20, 0], armR: [70, -6, 30, 0], armL: ARMS.back }, 0.8)
        })()
        break
      }
      case 'drive':
        // в машине, на заднем сиденье — машет
        car.root.add(pers.root)
        at(pers, 0.15, 0.18, 90, { sit: true, seat: 0.8, head: [-40, -10, 0], armL: WAVE, armR: ARMS.lap }, 0)
        break
      default:
        pers.root.visible = false
    }
    carGo = s === 'drive'
    carT = 0
    void id
  }
  const setCrowd = (s: string) => {
    if (s === crowdSt) return
    crowdSt = s
    streamT = 0
    stream.visible = s === 'off'
    // колумбовцы-куклы: идут со сходней по набережной (off) или стоят у фургонов (quay)
    troupe.forEach((d, i) => {
      d.root.visible = s !== ''
      if (s === 'off') {
        at(d, GANG_X - 0.6 + (i % 2) * 1.0, -6.4 + i * 0.9, 0, { head: [((i * 23) % 40) - 20, -6, 0] })
        void d.walkTo(GANG_X + 4 + i * 1.4, 1.6 + (i % 2) * 0.8, 0.8 + (i % 3) * 0.1)
      } else if (s === 'quay') {
        at(d, WAGON_X[i % 5] - 0.4, WAGON_Z - 2.0 - (i % 2) * 0.4, 0, { head: [0, -10, 0], armL: i % 2 ? WAVE : ARMS.down, armR: ARMS.down })
      }
    })
  }
  const setPress = (s: string) => {
    if (s === pressSt) return
    pressSt = s
    pressT = 0
    pressG.visible = s !== ''
  }
  const setChairs = (s: string) => {
    if (s === chairsSt) return
    chairsSt = s
    chairT = 0
  }
  const setKr = () => {
    // крючники заняты прессом, щитами или стульями
    const busy = chairsSt === 'carry' ? 'chairs' : pressSt === 'carry' ? 'press' : propsG.visible ? 'props' : ''
    kr.forEach((d, i) => {
      d.root.visible = busy !== ''
      chairsOnBack[i].visible = busy === 'chairs'
      if (busy === 'press') at(d, GANG_X - 0.5 + i * 1.0, -4.2, 0, { bow: 30, head: [0, -16, 0], armL: [80, -10, 20, 0], armR: [80, -10, 20, 0] })
      else if (busy === 'chairs') at(d, GANG_X + i * 0.8, -6 + i * 1.2, 0, { bow: 22, head: [0, 10, 0], armL: CARRY_UP, armR: CARRY_UP })
      else if (busy === 'props') at(d, GANG_X - 0.4 + i * 1.6, -3.5 - i * 0.6, 20, { bow: 8, armL: [60, -14, 40, 0], armR: [60, -14, 40, 0] })
    })
  }
  const setWagons = (s: string) => {
    if (s === wagonSt) return
    wagonSt = s
    for (const w of wagons) w.root.visible = s !== ''
    for (const r of riders) r.visible = s !== ''
    voz.root.visible = s !== ''
    wagonGo = s === 'go'
    wagonT = 0
    wagons.forEach((w, i) => (w.root.position.x = WAGON_X[i]))
  }
  const setShip = (s: string) => {
    if (s === shipSt) return
    shipSt = s
    // «Скрябин» подходит сверху по течению; флаг снят — он всё равно доходит до дебаркадера, без скачка
    if (s === 'arrive') {
      P.ship.position.x = 70
      shipT = 0
    }
  }
  let props = false
  let tirazh = false
  k.flagHooks.push((f: Flags) => {
    setPair(f.pair ?? '')
    setPers(f.persick ?? '')
    setCrowd(f.crowd ?? '')
    setPress(f.press ?? '')
    setChairs(f.chairs ?? '')
    props = f.props === '1'
    propsG.visible = props
    setKr()
    setWagons(f.wagons ?? '')
    setShip(f.steamer ?? '')
    tirazh = f.tirazh === '1'
    P.deckCrowd.visible = tirazh
    hurrah.visible = f.persick === 'drive' || f.crowd === 'quay'
    B.train.visible = f.train === '1'
  })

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
    // «Скрябин» подходит к пристани
    if (P.ship.position.x > SHIP[0]) {
      shipT += dt
      P.ship.position.x = Math.max(SHIP[0], Math.min(P.ship.position.x, 70 - 70 * smooth(shipT / 6.5)))
    }
    views.steamer.at = [P.ship.position.x - 2, 4.6, SHIP[2]]
    views.tirazh.at = [P.ship.position.x - 12.2, 3.0, SHIP[2] + 1.0]
    hots.tirazh.splice(0, 3, P.ship.position.x - 12.2, 3.1, SHIP[2] + 0.9)
    // тиражные колёса
    for (const [i, d] of P.drums.entries()) d.rotation.z = tirazh ? t * (2.2 + i * 0.7) : 0
    // поток с парохода: фигурки сползают со сходней на набережную
    if (crowdSt === 'off') {
      streamT += dt
      stream.position.z = Math.min(4, streamT * 0.7)
    }
    // пресс: с дебаркадера по сходням на набережную
    if (pressSt !== '') {
      pressT += dt
      const q = pressSt === 'carry' ? smooth(pressT / 7) : 1
      const z = STAGE.z1 - 1.2 + (-3.2 - (STAGE.z1 - 1.2)) * q
      const y = q < 0.25 ? STAGE.y + 0.05 : STAGE.y + (YQ - STAGE.y) * clamp01((q - 0.25) / 0.45)
      pressG.position.set(GANG_X, y + 0.05, z)
      if (pressSt === 'carry') kr.forEach((d, i) => d.root.position.set(GANG_X - 0.5 + i * 1.0, y + 0.05, z - 1.05))
    }
    // стулья — на головах крючников, к фургонам
    if (chairsSt === 'carry') {
      chairT += dt
      kr.forEach((d, i) => {
        const q = clamp01((chairT - i * 1.2) / 9)
        d.root.position.set(GANG_X + i * 0.8 + q * 10, YQ, -6 + i * 1.2 + q * 11)
        d.v.turn = 40
      })
    }
    // автомобиль Персицкого уезжает
    if (carGo) {
      carT += dt
      const v = Math.max(0, carT - 1.2)
      car.root.position.x = CAR[0] + v * v * 0.9
      for (const w of car.wheels) w.rotation.z = -(v * v * 0.9) / 0.4
    } else if (persSt !== 'drive') car.root.position.x = CAR[0]
    // фургоны катят на вокзал
    if (wagonGo) {
      wagonT += dt
      const d = Math.max(0, wagonT - 0.8) * 2.2
      wagons.forEach((w, i) => {
        w.root.position.x = WAGON_X[i] + d
        for (const wh of w.wheels) wh.rotation.z = -d / 0.47
        for (const h of w.horses) h.walk = 1
      })
    } else for (const w of wagons) for (const h of w.horses) h.walk = 0
    // ветерок по толпе «ура»
    hurrah.position.y = Math.abs(Math.sin(t * 6)) * 0.05
    // живые виды
    follow(views.ostap, ostap, { w: 1.8, h: 1.4 })
    follow(views.ipp, ipp, { w: 1.8, h: 1.4 })
    follow(views.persick, pers, { w: 1.9, h: 1.5, yaw: persSt === 'drive' ? 30 : undefined })
    if (ostap.root.visible && ipp.root.visible) {
      ostap.head.getWorldPosition(tmp)
      const ox = tmp.x
      const oz = tmp.z
      ipp.head.getWorldPosition(tmp)
      const v = pairSt === 'hide' || pairSt === 'peek' || pairSt === 'talk' ? views.hide : views.kassa
      if (v === views.hide) {
        v.at = [(ox + tmp.x) / 2 - 0.2, YQ + 1.0, (oz + tmp.z) / 2 - 0.6]
      } else v.at = [(ox + tmp.x) / 2 - 0.3, YQ + 1.3, (oz + tmp.z) / 2 - 0.4]
    }
    if (ticket.visible) {
      // билет повёрнут к зрителю, как ни держи руку
      ticket.updateWorldMatrix(true, false)
      ticket.getWorldQuaternion(qTicket)
      ticketCard.quaternion.copy(qTicket.invert().multiply(qWant))
      ticket.getWorldPosition(tmp)
      views.ticket.at = [tmp.x, tmp.y, tmp.z]
      hots.ticket.splice(0, 3, tmp.x, tmp.y, tmp.z)
    }
    if (pressG.visible) {
      views.press.at = [pressG.position.x, pressG.position.y + 1.0, pressG.position.z]
      hots.press.splice(0, 3, pressG.position.x, pressG.position.y + 1.2, pressG.position.z)
    }
    if (chairsSt === 'carry') {
      kr[0].head.getWorldPosition(tmp)
      views.chairs.at = [tmp.x + 0.4, tmp.y - 0.2, tmp.z + 0.3]
    }
    if (carGo) views.car.at = [car.root.position.x + 1.5, YQ + 1.0, CAR[1]]
    if (wagonGo) views.wagon.at = [wagons[0].root.position.x + 1, YQ + 1.6, WAGON_Z]
  })
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  // июльский полдень на Волге
  day: {
    sky: ['#86a4c2', '#cdd6d8', '#efe6cc'],
    sun: { dir: [0.35, 0.78, 0.55], color: '#fff2d8', power: 3.2 },
    hemi: { sky: '#e6e6de', ground: '#6a5a42', power: 1.3 },
    fog: { color: '#e4e0d0', density: 0.0026 },
    exposure: 1.12,
    sat: 0.44,
    clouds: { color: '#ffffff', opacity: 0.45 },
    vignette: 0.4,
  },
  // выгрузка тянется к вечеру: «Стульев пришлось ждать часа четыре»
  evening: {
    sky: ['#3e4a66', '#b8967e', '#f0bc84'],
    sun: { dir: [-0.8, 0.25, -0.5], color: '#ffb478', power: 2.3 },
    hemi: { sky: '#c0a898', ground: '#4a3a2c', power: 1.1 },
    fog: { color: '#d4ae8c', density: 0.0032 },
    exposure: 1.2,
    sat: 0.5,
    lit: true,
    vignette: 0.48,
  },
  // «Стулья вынесли, когда уже стемнело»
  night: {
    sky: ['#04070e', '#0c1420', '#1c2838'],
    sun: { dir: [-0.4, 0.6, 0.6], color: '#9cb0cc', power: 1.0 },
    hemi: { sky: '#3a4a62', ground: '#141418', power: 1.25 },
    fog: { color: '#0a1018', density: 0.004 },
    exposure: 1.85,
    sat: 0.36,
    disc: { pos: [-120, 70, -260], r: 5, color: '#e8eef4', glow: 0.4 },
    stars: 0.8,
    lit: true,
    ink: '#04070a',
    paper: '#d6dce0',
    vignette: 0.62,
  },
}

// ───────────── виды ─────────────

const views: Record<string, View3D> = {
  // A. пристань
  wide: { at: [2, 3.6, -8], w: 30, h: 18, pitch: 8 },
  arrive: { at: [34, 4.5, SHIP[2]], w: 64, h: 28, yaw: -6, pitch: 6 },
  steamer: { at: [-2, 4.6, SHIP[2]], w: 38, h: 20, yaw: 6, pitch: 8 },
  tirazh: { at: [-12.2, 3.0, SHIP[2] + 1.0], w: 8, h: 5.4, yaw: -8, pitch: 12 },
  gangway: { at: [GANG_X, 2.0, -10], w: 12, h: 8, yaw: 10, pitch: 10 },
  crowd: { at: [GANG_X + 1, 2.2, -4], w: 14, h: 9, yaw: 4, pitch: 8 },
  car: { at: [CAR[0] + 1.5, YQ + 1.0, CAR[1]], w: 7, h: 4.6, yaw: 18, pitch: 10 },
  radiator: { at: [CAR[0] + 3.3, YQ + 0.9, CAR[1]], w: 2.4, h: 2.0, yaw: 64, pitch: 8 },
  wagons: { at: [30, YQ + 1.8, WAGON_Z], w: 34, h: 16, yaw: 8, pitch: 12 },
  wagon: { at: [WAGON_X[0] + 1, YQ + 1.6, WAGON_Z], w: 10, h: 6.5, yaw: 22, pitch: 8 },
  hide: { at: [HIDE[0], YQ + 1.0, HIDE[1] - 1.4], w: 5.0, h: 3.6, yaw: 58, pitch: 10 },
  press: { at: [GANG_X, YQ + 1.0, -4], w: 7.5, h: 5, yaw: 30, pitch: 14 },
  props: { at: [GANG_X + 0.6, YQ + 1.2, -4], w: 7, h: 4.6, yaw: 14, pitch: 8 },
  chairs: { at: [GANG_X + 2, YQ + 1.6, -3], w: 5.2, h: 3.8, yaw: -24, pitch: 8 },
  // B. вокзал
  station: { at: [XB, YQ + 5, FACADE_Z], w: 32, h: 17, pitch: 6 },
  board: { at: [BOARD[0], BOARD[1] + 0.35, FACADE_Z + 0.1], w: 2.8, h: 2.2, pitch: 2 },
  kassa: { at: [KASSA[0] + 0.8, YQ + 1.3, FACADE_Z + 1.0], w: 4.6, h: 3.2, yaw: 18, pitch: 6 },
  ticket: { at: [KASSA[0] + 1.5, YQ + 1.1, FACADE_Z + 1.9], w: 0.7, h: 0.58, yaw: 20, pitch: 14 },
  train: { at: [TRAIN_X + 4, YQ + 2.4, 1.6], w: 26, h: 11, yaw: -8, pitch: 6 },
  // говорящие — за куклой
  ostap: { at: [HIDE[0], YQ + 1.4, HIDE[1]], w: 1.8, h: 1.4 },
  ipp: { at: [HIDE[0], YQ + 1.4, HIDE[1]], w: 1.8, h: 1.4 },
  persick: { at: [GANG_X - 2, YQ + 1.6, -5.6], w: 1.9, h: 1.5 },
}

export const stalingrad3d: Scene3D = {
  id: 'stalingrad',
  title: 'Сталинград',
  fov: 30,
  shadow: { center: [6, YQ, -4], size: 26 },
  cast: [OSTAP_DANDY, IPP_RAGGED_HAT, PERSICK, SHOFER, KASSIR, KRYUCHNIK, KRYUCHNIK2, KOL_AGAFYA, KOL_SESTRIN, KOL_SIMBIEVICH, KOL_ACTOR, TIRAZH, VOZNICA],
  beasts: [HORSE_BAY, HORSE_GREY, HORSE_BLACK],
  defaultTime: 'day',
  times,
  liveViews: true,
  build(k) {
    const P = pier(k)
    const B = station(k)
    people(k, stalingrad3d.views, stalingrad3d.hotspots, P, B)
    k.timed.push((time, lit) => {
      const on = k.glow('#ffe6b0')
      for (const m of [...P.lamps, ...B.lamps]) m.material = lit ? on : k.mat('#e8e2d2', { rough: 0.25 })
      P.shipLights.visible = time !== 'day'
    })
    const fill = new THREE.PointLight(new THREE.Color('#fff0dc'), 0, 40, 1.1)
    fill.position.set(6, 7, 10)
    k.root.add(fill)
    const fillB = new THREE.PointLight(new THREE.Color('#ffe2b0'), 0, 30, 1.2)
    fillB.position.set(XB - 4, 6, 6)
    k.root.add(fillB)
    k.timed.push((time) => {
      fill.intensity = time === 'night' ? 6 : 1.2
      fillB.intensity = time === 'night' ? 8 : 0
    })
    void softDisc
    void sandTex
    void D2R
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(stalingrad3d.hotspots)) k.ball(0.06, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
  },
  views,
  hotspots: {
    tirazh: [-12.2, 3.1, SHIP[2] + 0.9],
    car: [CAR[0] + 3.35, YQ + 0.85, CAR[1]],
    press: [GANG_X, YQ + 1.2, -3.2],
    wagons: [WAGON_X[2], YQ + 1.6, WAGON_Z + 0.8],
    board: [BOARD[0], BOARD[1] + 0.4, FACADE_Z + 0.12],
    ticket: [KASSA[0] + 1.5, YQ + 1.05, FACADE_Z + 1.9],
  },
}
