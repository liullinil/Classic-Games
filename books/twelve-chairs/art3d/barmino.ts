// Пристань «Бармино» — в объёме (глава XXXII «Нечистая пара»).
// «На пристань «Бармино» полетела гирька со шпагатом. На этой леске пристанские потащили к себе толстый конец
// причального каната. Винты завертелись в обратную сторону. Полреки облилось шевелящейся пеной. «Скрябин» задрожал
// от резких ударов винта и всем боком пристал к дебаркадеру»; «Готовый и высушенный лозунг концессионеры снесли вниз
// и прикрепили к борту. Толстячок, нанявший Остапа, сбежал на берег и оттуда смотрел работу нового художника»;
// «На берег сошел духовой оркестр… На звуки музыки со всего Бармина сбежались дети, а за ними из яблоневых садов
// двинулись мужики и бабы»; «С крыльца чайной Коробкова полились первые звуки доклада о международном положении»;
// «Колумбовцы глазели на собрание с парохода. Оттуда видны были белые платочки баб, опасливо стоявших поодаль от
// крыльца, недвижимая толпа мужиков, слушавших оратора, и сам оратор, время от времени взмахивавший руками»;
// «Оркестр повернулся и, не переставая играть, двинулся к сходням. За ним повалила толпа»; вечером — увертюра «на
// кружках Эсмарха и пивных батареях», «Зрители разместились на береговых склонах», водевиль о Вавиле, виртуоз-
// балалаечник, «табунчик девушек в сарафанах» Жоржетты Тираспольских; на закате — танцы под духовой оркестр
// («Там на траве танцевали солдатскую польку»), оператор Полкан и председатель комиссии у белой стенки и на корме.
//
// Устройство — parts/barmino.ts (берег, дебаркадер, чайная, сады, село, лозунг). Берег — к −Z, река — к +Z, вверх по
// течению — +X. «Скрябин» (parts/skryabin.ts, без кают) стоит носом вверх по течению, левым бортом к дебаркадеру.
// Народ — копиями (parts/folk.ts), крупные планы — куклами.
//
// Время: morning (причаливание) · day (лозунг, митинг) · evening (концерт) · sunset («мягкий абрикосовый свет») ·
// dusk (гудок) · night (вторая ночь, пароход готов к отходу).
// Флаги:
//   ship  = come (подходит снизу, разворачиваясь к дебаркадеру) | back (винты назад, пена) | moored (у дебаркадера);
//           без флага — тоже у дебаркадера
//   line  = throw (гирька со шпагатом летит на дебаркадер) | pull (пристанские тянут конец каната)
//   slogan = hang (концессионеры привязывают лозунг к поручням левой галереи) | hung (висит) · pair = hang (Остап и Киса)
//   zavkhoz = shore (толстячок на берегу смотрит на лозунг)
//   band  = shore (на берегу у мостков, марши) | rest (в стороне, митинг) | play | march (с музыкой к сходням) |
//           dance (на закате играет танцы на песке)
//   kids  = run | meeting | follow · folk = come | meeting | follow (мужики и бабы — копиями)
//   commission = down (члены комиссии сходят на берег) | porch (оратор на крыльце чайной) | gang (уходят к сходням)
//   columb = rail (колумбовцы глазеют с верхней палубы)
//   zvuk  = play (увертюра на верхней палубе) | rest · audience = 1 (зрители на склонах)
//   stage = vavila (водевиль) | balalaika | fly (балалайка летает) | dance (Жоржетта и девушки в сарафанах)
//   captain = tube (у переговорной трубы на мостике) · stoke = 1 (топки пылают — дым гуще)
//   polka = 1 (польку пляшут на траве) · terraces = 1 (зрители на террасах и съездах)
//   polkan = out | rail | turn | wall | stern | away · ipp = camera | rail | wall | stern · predkom = wall | stern
// Эффекты: shake (пароход задрожал, причалив), gudok (пар из гудка).
// Говорящих нет (говорят на пароходе — сцена steamer); виды ostap и ipp следуют за куклами.
// Предметы: sign (доска «БАРМИНО»), slogan (лозунг на борту), chainaya (вывеска чайной), balalaika, camera.

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Doll, type Pose } from '../../../src/stage3d/doll'
import type { Flags, Kit, V3 } from '../../../src/stage3d/kit'
import { BALALAECHNIK, CAPTAIN, CHLENKOM, CHLENKOM_2, GEORGETTE, KINO, MURA, MUSICIAN, MUSICIAN_2, SIMBIEVICH, ZAVKHOZ, ZVUK } from './cast/ch31'
import { IPPOLIT_REGROWN, OSTAP_BAREFOOT, PAREN, PAREN_2, PREDKOM, PRISTAN, SARAFAN, SARAFAN_2, VAVILA, VAVILA_FRANT } from './cast/ch32'
import { barminoShore, BEACH, BRIDGE_X, G_LOW, G_TOP, groundY, PIER, sloganTex, STAGE, STRIP, SX, SZ, TEA } from './parts/barmino'
import { BABY, DETI, DEVKI, Folk, MUZHIKI, PARNI, type FolkSpec } from './parts/folk'
import { brass, drum, helicon, trumpet } from './parts/parade'
import { rod } from './parts/shapes'
import { bondTex, churn, puffSmoke, puffSteam, SK, skryabin, type Skryabin } from './parts/skryabin'
import { inHand } from './parts/town'
import { river } from './parts/volga'
import { Walker } from './parts/walker'

const D2R = Math.PI / 180
const { DECK, UP, HB } = SK
const clamp01 = (x: number) => Math.min(1, Math.max(0, x))

/** Точка на пароходе (оси парохода → мир, пароход у дебаркадера). */
const on = (lx: number, ly: number, lz: number): V3 => [SX + lx, ly, SZ + lz]

/** Высота опоры в точке (песок, мостки, дебаркадер, сходни). */
function floorY(x: number, z: number): number {
  if (z >= PIER.z0 - 0.05 && z <= PIER.z1 + 0.05 && x >= PIER.x0 && x <= PIER.x1) return PIER.y
  if (Math.abs(x - BRIDGE_X) < 1.0 && z > -0.7 && z < PIER.z0) {
    const y0 = groundY(BRIDGE_X, -0.6) + 0.05
    return y0 + ((PIER.y - y0) * (z + 0.6)) / (PIER.z0 + 0.6)
  }
  if (Math.abs(x - G_LOW[0]) < 0.7 && z > PIER.z1 && z < G_TOP[2] + 0.1) return G_LOW[1] + ((G_TOP[1] - G_LOW[1]) * (z - G_LOW[2])) / (G_TOP[2] - G_LOW[2])
  return groundY(x, z)
}

const STAND: Pose = { sit: false, legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], bow: 0, lean: 0, twist: 0, armL: ARMS.down, armR: ARMS.down, head: [0, 0, 0] }
const WALK: Pose = { ...STAND, bow: 4, armL: [10, 8, 20, 0], armR: [10, 8, 20, 0] }

interface Act {
  d: Doll
  w: Walker
  st: string
}

/** Маршрут с берега на пароход: к мосткам, по мосткам, вдоль дебаркадера, по сходням. */
function toShip(x: number, z: number): V3[] {
  const by = groundY(BRIDGE_X, -0.6) + 0.05
  return [
    [x, floorY(x, z), z],
    [BRIDGE_X, by, -1.2],
    [BRIDGE_X, PIER.y, PIER.z0 + 0.4],
    [G_LOW[0], PIER.y, PIER.z1 - 0.6],
    [G_LOW[0], G_LOW[1], G_LOW[2]],
    [G_TOP[0], G_TOP[1], G_TOP[2] + 0.4],
  ]
}
/** С парохода на берег — к точке (x, z). */
function toShore(x: number, z: number): V3[] {
  return toShip(x, z).reverse()
}

// ───────────── люди ─────────────

function people(k: Kit, S: Skryabin, views: Record<string, View3D>): (t: number, dt: number) => void {
  const mk = (look: Parameters<typeof doll>[1], parent?: THREE.Object3D): Act => {
    const d = doll(k, look, 0, 0, STAND, parent ? { parent } : {})
    d.root.visible = false
    return { d, w: new Walker(d), st: '?' }
  }
  const at = (a: Act, p: V3, turn: number, pose: Pose) => {
    a.w.active = false
    a.d.root.visible = true
    a.d.root.position.set(p[0], p[1], p[2])
    a.d.root.rotation.z = 0
    a.d.v.turn = turn
    a.d.set(pose)
  }
  const go = (a: Act, path: V3[], speed: number, end: { turn?: number; pose?: Pose; hide?: boolean } = {}, pose: Pose = WALK, delay = 0) => {
    a.d.root.visible = true
    a.d.set(pose)
    a.w.start(path, speed, delay, { hop: 0.03, roll: 0.06 })
    a.w.done = () => {
      if (end.turn !== undefined) a.d.v.turn = end.turn
      a.d.set(end.pose ?? STAND)
      if (end.hide) a.d.root.visible = false
    }
  }
  const hide = (a: Act) => {
    a.w.active = false
    a.d.root.visible = false
  }
  const enter = (a: Act, st: string): boolean => {
    if (a.st === st) return false
    a.st = st
    return true
  }

  // ── концессионеры, толстячок ──
  const ostap = mk(OSTAP_BAREFOOT, S.root)
  const ipp = mk(IPPOLIT_REGROWN, S.root)
  k.talker('ostap', ostap.d)
  k.talker('ipp', ipp.d)
  const zav = mk(ZAVKHOZ)
  // съёмочный аппарат — у Кисы на плече (ящик с двумя кассетами)
  const camHeld = inHand(k, ipp.d, 'R', 0, 0.02, 0.0)
  const camBoxM = k.mat('#2a241e', { rough: 0.5, metal: 0.2 })
  k.box(0.24, 0.3, 0.42, camBoxM, 0, 0.1, 0, { parent: camHeld })
  for (const dz of [-0.1, 0.12]) k.cyl(0.13, 0.13, 0.05, camBoxM, 0, 0.46, dz, { parent: camHeld, rz: 90, seg: 14 })
  camHeld.visible = false

  // ── пристанские ──
  const hands = [mk(PRISTAN), mk(PRISTAN)]

  // ── оркестр: геликон, две трубы, барабан, тарелки ──
  const band = [mk(MUSICIAN), mk(MUSICIAN_2), mk(MUSICIAN), mk(MUSICIAN_2), mk(MUSICIAN)]
  helicon(k, band[0].d.torso, 1.03)
  trumpet(k, band[1].d.armR.c, 1.2)
  trumpet(k, band[2].d.armR.c, 1.2)
  drum(k, 0.3, 0.26, { parent: band[3].d.torso, x: 0, y: 0.08, z: 0.28, rx: 90 })
  const plates = [inHand(k, band[4].d, 'L', 0, -0.06, 0.06), inHand(k, band[4].d, 'R', 0, -0.06, 0.06)]
  for (const p of plates) k.cyl(0.16, 0.16, 0.01, brass(k), 0, 0, 0, { parent: p, rz: 90, seg: 18, cast: false })
  // места оркестра на берегу (лицом к селу) и строй на марше
  const bandShore = (i: number): V3 => {
    const x = -3.6 + (i % 3) * 1.25 - (i > 2 ? -0.6 : 0)
    const z = -2.2 - (i > 2 ? 1.2 : 0)
    return [x, floorY(x, z), z]
  }
  const bandRest = (i: number): V3 => {
    const x = -7.5 - (i % 3) * 0.9
    const z = -1.6 - (i > 2 ? 0.9 : 0)
    return [x, floorY(x, z), z]
  }
  const bandDance = (i: number): V3 => {
    const x = -9.6 + (i % 3) * 1.1
    const z = -4.4 - (i > 2 ? 1.1 : 0)
    return [x, floorY(x, z), z]
  }

  // ── члены тиражной комиссии ──
  const orator = mk(CHLENKOM)
  const kom2 = mk(CHLENKOM_2)
  const pred = mk(PREDKOM)
  const commission = [orator, kom2, pred]
  const porchAt = (i: number): V3 => {
    const x = TEA.x0 + TEA.w / 2 + (i === 0 ? 0 : i === 1 ? -0.85 : 0.85)
    const z = TEA.z + (i === 0 ? 1.05 : 0.55)
    return [x, groundY(TEA.x0 + TEA.w / 2, TEA.z - 1) + 0.05 + 0.55, z]
  }
  // председатель с книгой — на пароходе (у белой стенки, на корме)
  const predShip = mk(PREDKOM, S.root)
  const book = inHand(k, predShip.d, 'R', 0, -0.05, 0.05, [-60, 0, 0])
  k.box(0.15, 0.03, 0.21, k.mat('#5a2a22', { rough: 0.7 }), 0, 0, 0, { parent: book, cast: false })
  k.box(0.14, 0.032, 0.2, k.mat('#efe6d0', { rough: 0.9 }), 0.006, 0, 0, { parent: book, cast: false })

  // ── колумбовцы у поручней, звуковое оформление ──
  const columb = [mk(SIMBIEVICH, S.root), mk(MURA, S.root), mk(BALALAECHNIK, S.root), mk(GEORGETTE, S.root)]
  const zvuk = ZVUK.map((L) => mk(L, S.root))
  zvuk.forEach((a, i) => {
    const h = inHand(k, a.d, 'R', 0, -0.07, 0.04)
    if (i === 0 || i === 3) {
      rod(k, [0, 0.12, 0], [0, -0.22, 0.02], 0.022, brass(k), h, 8)
      k.lathe([[0.02, 0], [0.035, 0.05], [0.06, 0.09]], brass(k), 0.0, -0.3, 0.04, { parent: h }).rotation.x = Math.PI * 0.7
    } else if (i === 1) {
      for (const dx of [-0.03, 0.03]) k.cyl(0.026, 0.026, 0.2, k.mat('#3a5a3a', { rough: 0.1, metal: 0.2 }), dx, -0.16, 0.02, { parent: h, seg: 8, cast: false })
    } else {
      k.cyl(0.06, 0.055, 0.14, k.mat('#efece4', { rough: 0.3 }), 0, -0.12, 0.03, { parent: h, seg: 12, cast: false })
      rod(k, [0, -0.12, 0.03], [0.05, -0.36, 0.09], 0.008, k.mat('#b8281c', { rough: 0.5 }), h, 5)
    }
  })

  // ── сцена: Вавила и франт; балалаечник; Жоржетта с девушками ──
  const vavila = mk(VAVILA)
  const frant = mk(VAVILA_FRANT)
  const muraS = mk(MURA)
  const bal = mk(BALALAECHNIK)
  const balG = k.group(0, 0, 0)
  const balBody = k.group(0, 0, 0, { parent: balG })
  k.extrude(
    [
      [-0.15, 0],
      [0.15, 0],
      [0.0, 0.3],
    ],
    0.07,
    k.mat('#a8743a', { rough: 0.5 }),
    0,
    -0.08,
    0.035,
    { parent: balBody },
  )
  k.box(0.035, 0.52, 0.025, k.mat('#3a2418', { rough: 0.5 }), 0, 0.2, 0, { parent: balBody })
  k.box(0.07, 0.07, 0.03, k.mat('#3a2418', { rough: 0.5 }), 0, 0.7, 0, { parent: balBody })
  balG.visible = false
  const geo = mk(GEORGETTE)
  const girls = [mk(SARAFAN), mk(SARAFAN_2)]
  // пляшущие на траве (крупно — две пары)
  const lads = [mk(PAREN), mk(PAREN_2)]
  const maids = [mk(SARAFAN_2), mk(SARAFAN)]

  // ── на пароходе: Полкан, капитан ──
  const polkan = mk(KINO, S.root)
  const capt = mk(CAPTAIN, S.root)
  // аппарат на треноге (для съёмки у белой стенки и на корме)
  const tri = k.group(0, 0, 0, { parent: S.root })
  const triM = k.mat('#3a2e24', { rough: 0.7 })
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2
    rod(k, [Math.cos(a) * 0.38, 0, Math.sin(a) * 0.38], [0, 1.12, 0], 0.02, triM, tri, 5)
  }
  const tcam = k.group(0, 1.14, 0, { parent: tri })
  k.box(0.22, 0.28, 0.4, camBoxM, 0, 0, 0, { parent: tcam })
  for (const dz of [-0.09, 0.11]) k.cyl(0.12, 0.12, 0.05, camBoxM, 0, 0.42, dz, { parent: tcam, rz: 90, seg: 14 })
  k.cyl(0.05, 0.06, 0.12, k.mat('#1a1614', { rough: 0.3, metal: 0.4 }), 0, 0.12, 0.2, { parent: tcam, rx: 90, seg: 12 })
  const crank = k.group(0.13, 0.15, 0, { parent: tcam })
  k.box(0.015, 0.1, 0.015, k.mat('#c9a24a', { rough: 0.3, metal: 0.8 }), 0, -0.05, 0, { parent: crank, cast: false })
  k.cyl(0.012, 0.012, 0.06, k.mat('#1c1816'), 0.02, -0.1, 0, { parent: crank, rz: 90, seg: 6, cast: false })
  tri.visible = false

  // ── народ копиями ──
  const crowd = new Folk(k, 48)
  const audience = new Folk(k, 100)
  const dancers = new Folk(k, 48)
  const crowdSpec: FolkSpec[] = []
  for (let i = 0; i < 22; i++) crowdSpec.push(MUZHIKI[i % MUZHIKI.length])
  for (let i = 0; i < 12; i++) crowdSpec.push(BABY[i % BABY.length])
  for (let i = 0; i < 10; i++) crowdSpec.push(DETI[i % DETI.length])
  const KIDS0 = 34
  // места на митинге: мужики плотно перед крыльцом, бабы поодаль, дети впереди
  const meetAt: [number, number][] = crowdSpec.map((_, i) => {
    if (i < 22) {
      const r = Math.floor(i / 6)
      const c = i % 6
      return [TEA.x0 + 1.2 + c * 1.25 + (r % 2) * 0.5, TEA.z + 3.6 + r * 0.95]
    }
    if (i < 34) {
      const j = i - 22
      return [TEA.x0 - 6.5 + (j % 4) * 0.95 + Math.floor(j / 4) * 0.4, TEA.z + 2.4 + Math.floor(j / 4) * 1.05]
    }
    const j = i - KIDS0
    return [TEA.x0 + 2.0 + j * 0.62, TEA.z + 2.6 + (j % 2) * 0.35]
  })
  // откуда пришли: дети — сверху по склону, мужики и бабы — из садов по съезду
  const fromAt: [number, number][] = crowdSpec.map((_, i) => (i >= KIDS0 ? [-8 + (i - KIDS0) * 1.9, -17 - (i % 3) * 1.4] : [-38 - (i % 5) * 1.6, -15 - Math.floor(i / 5) * 2.2]))
  crowdSpec.forEach((sp, i) => {
    crowd.add(sp, fromAt[i][0], floorY(fromAt[i][0], fromAt[i][1]), fromAt[i][1], 0)
    crowd.hide(i)
  })
  /** Ходоки толпы: точка, очередь путевых точек, скорость, задержка, спрятать в конце. */
  interface Mover {
    x: number
    z: number
    q: [number, number][]
    v: number
    wait: number
    vanish: boolean
    ph: number
  }
  const movers: Mover[] = crowdSpec.map((_, i) => ({ x: fromAt[i][0], z: fromAt[i][1], q: [], v: 1.2, wait: 0, vanish: false, ph: i * 1.7 }))
  const route = (i: number, pts: [number, number][], v: number, wait: number, vanish = false) => {
    const m = movers[i]
    m.q = pts
    m.v = v
    m.wait = wait
    m.vanish = vanish
  }
  const shipPath = (x: number, z: number): [number, number][] => toShip(x, z).map((p) => [p[0], p[2]] as [number, number]).slice(1)

  // зрители на склонах (вечер): сидят рядами на песке и на склоне, лицом к реке
  const audSpec: FolkSpec[] = []
  const audAt: [number, number, number][] = []
  const pushSit = (sp: FolkSpec, x: number, z: number, seat: number) => {
    audSpec.push(sp)
    audAt.push([x, z, seat])
  }
  let ai = 0
  const allA = [...MUZHIKI, ...BABY, ...DEVKI, ...DETI]
  const allB = [...BABY, ...MUZHIKI, ...PARNI, ...DEVKI]
  // на песке перед помостом
  for (let r = 0; r < 4; r++)
    for (let c = 0; c < 12; c++) pushSit(allA[(ai++ * 7) % allA.length], 4.5 + c * 1.35 + (r % 2) * 0.6, -8.2 - r * 1.35, 0.28)
  // на склоне и на первой террасе
  for (let r = 0; r < 5; r++)
    for (let c = 0; c < 9; c++) pushSit(allB[(ai++ * 5) % allB.length], -4 + c * 2.9 + Math.sin(c * 1.7 + r) * 0.6, -15.6 - r * 1.6, 0.28)
  audSpec.forEach((sp, i) => audience.add(sp, audAt[i][0], floorY(audAt[i][0], audAt[i][1]), audAt[i][1], Math.sin(i * 2.1) * 12, audAt[i][2]))
  audience.visible = false

  // пляшущие пары и зрители на террасах (закат)
  const danceSpec: FolkSpec[] = []
  const danceAt: [number, number, number, number][] = []
  const COUPLES: [number, number][] = [
    [-5.6, -6.2],
    [-1.6, -5.6],
    [5.6, -6.4],
    [-4.8, -10.6],
    [0.6, -11.2],
    [5.2, -10.2],
  ]
  COUPLES.forEach(([cx, cz], p) => {
    danceSpec.push(PARNI[p % PARNI.length], DEVKI[p % DEVKI.length])
    danceAt.push([cx, cz, p * 1.3, 0], [cx, cz, p * 1.3, 1])
  })
  for (let i = 0; i < 24; i++) {
    const onRamp = i % 3 === 0
    const t = (i % 8) / 8
    const s = 0.15 + t * 0.6
    const x = onRamp ? 30 - 36 * s : -8 + (i % 12) * 2.6
    const z = onRamp ? BEACH + 1 - 39 * s : i < 12 ? -23.4 : -35
    danceSpec.push([...BABY, ...MUZHIKI, ...DETI][i % 12])
    danceAt.push([x, z, 0, -1])
  }
  danceSpec.forEach((sp, i) => {
    const [x, z] = danceAt[i]
    dancers.add(sp, x, floorY(x, z), z, Math.sin(i) * 20, danceAt[i][3] < 0 && i % 2 ? 0.28 : 0)
  })
  dancers.visible = false

  // ── состояния ──
  let f: Flags = {}
  let clock = 0
  const shipOn = () => (f.ship ?? 'moored') !== 'come'
  const apply = () => {
    // концессионеры вешают лозунг на поручни левой галереи
    const pSt = f.pair === 'hang' ? 'hang' : 'x'
    if (enter(ostap, pSt)) pSt === 'hang' ? at(ostap, [-16.6, DECK, -3.78], 180, { ...STAND, bow: 18, armL: [70, -10, 40, 0], armR: [80, 10, 30, 0], head: [0, 16, 0] }) : hide(ostap)
    const iSt = f.pair === 'hang' ? 'hang' : f.ipp ?? ''
    if (enter(ipp, iSt || 'x')) {
      camHeld.visible = false
      if (iSt === 'hang') at(ipp, [-11.4, DECK, -3.78], 180, { ...STAND, bow: 22, armL: [76, 10, 30, 0], armR: [70, -10, 40, 0], head: [0, 20, 0] })
      else if (iSt === 'camera') {
        camHeld.visible = true
        go(ipp, [[-17.2, DECK, -3.75], [-12.0, DECK, -3.75]], 0.7, { turn: 180, pose: { ...STAND, armR: [150, 10, 60, 0], armL: [20, 10, 30, 0], head: [0, 6, 0] } }, { ...STAND, bow: 10, armR: [150, 10, 60, 0], armL: [20, 10, 30, 0] })
      } else if (iSt === 'rail') {
        camHeld.visible = true
        at(ipp, [-12.6, DECK, -3.75], 160, { ...STAND, bow: 8, armR: [150, 10, 60, 0], armL: [20, 10, 30, 0], head: [-10, 6, 0] })
      } else if (iSt === 'wall') at(ipp, [17.4, DECK, -2.5], -40, { ...STAND, armL: ARMS.front, armR: ARMS.front, head: [0, 8, 0] })
      else if (iSt === 'stern') at(ipp, [-21.0, DECK, -2.4], -30, { ...STAND, armL: ARMS.front, armR: ARMS.front, head: [0, 10, 0] })
      else hide(ipp)
    }
    const zSt = f.zavkhoz === 'shore' ? 'shore' : 'x'
    if (enter(zav, zSt)) {
      if (zSt === 'shore') go(zav, [[BRIDGE_X, PIER.y, PIER.z0 + 0.6], [BRIDGE_X, floorY(BRIDGE_X, -1.0), -1.0], [-15.5, floorY(-15.5, -1.2), -1.2]], 2.4, { turn: 10, pose: { ...STAND, armL: ARMS.back, armR: ARMS.back, head: [0, -12, 0] } }, { ...STAND, bow: 10, armL: [30, 10, 40, 0], armR: [30, 10, 40, 0] })
      else hide(zav)
    }
    // пристанские
    const lSt = f.line ?? (shipOn() ? 'idle' : 'wait')
    hands.forEach((a, i) => {
      if (!enter(a, lSt)) return
      const p: V3 = [9.2 + i * 1.3, PIER.y, 10.6 + i * 0.4]
      if (lSt === 'throw') at(a, p, 160, { ...STAND, armL: [130, 20, 30, 0], armR: [140, -10, 30, 0], head: [0, -20, 0] })
      else if (lSt === 'pull') at(a, [p[0] - 1.6, p[1], p[2] - 2.2], 20, { ...STAND, bow: -14, lean: 0, armL: [70, -6, 20, 0], armR: [64, 6, 26, 0], head: [0, -6, 0] })
      else at(a, [p[0] - 2.8 - i * 1.2, p[1], 7.6], -150 + i * 40, { ...STAND, armL: ARMS.back, armR: ARMS.back })
    })
    // оркестр
    const bSt = f.band ?? ''
    band.forEach((a, i) => {
      if (!enter(a, bSt || 'x')) return
      const playPose: Pose = { ...STAND, armR: i === 4 ? [60, 20, 40, 0] : [80, -10, 40, 0], armL: i === 4 ? [60, -20, 40, 0] : [40, 10, 60, -20] }
      if (bSt === 'shore') go(a, toShore(...(bandShore(i).filter((_, j) => j !== 1) as [number, number])).slice(2), 1.8, { turn: 180, pose: playPose }, WALK, i * 0.5)
      else if (bSt === 'rest') at(a, bandRest(i), 150, { ...STAND, armL: ARMS.back })
      else if (bSt === 'play') at(a, bandShore(i), -150, playPose)
      else if (bSt === 'march') go(a, toShip(bandShore(i)[0], bandShore(i)[2]), 1.1, { hide: true }, playPose, i * 0.7)
      else if (bSt === 'dance') at(a, bandDance(i), 150, playPose)
      else hide(a)
    })
    // комиссия
    const cSt = f.commission ?? ''
    commission.forEach((a, i) => {
      if (!enter(a, cSt || 'x')) return
      const pa = porchAt(i)
      if (cSt === 'down') go(a, toShore(TEA.x0 + TEA.w / 2 + (i - 1) * 0.9, TEA.z + 3.2), 1.0, { turn: 180 }, WALK, i * 1.4)
      else if (cSt === 'porch') at(a, pa, 0, i === 0 ? { ...STAND, armR: [110, -10, 30, 0], armL: [30, 10, 40, 0] } : { ...STAND, armL: ARMS.back, armR: ARMS.back })
      else if (cSt === 'gang') go(a, toShip(pa[0], pa[2] + 1.6), 1.0, { hide: true }, WALK, 2 + i * 1.2)
      else hide(a)
    })
    // колумбовцы у поручней верхней палубы
    const cbSt = f.columb === 'rail' ? 'rail' : 'x'
    columb.forEach((a, i) => {
      if (!enter(a, cbSt)) return
      if (cbSt === 'rail') at(a, [[-4.8, -3.4, 2.4, 3.8][i], UP, -(HB - 0.45)], 180 + (i - 1.5) * 8, { ...STAND, armL: [40, 10, 60, -20], armR: [40, -10, 60, -20], head: [i * 6 - 9, 14, 0] })
      else hide(a)
    })
    // звуковое оформление на верхней палубе — лицом к берегу
    const zvSt = f.zvuk ?? ''
    zvuk.forEach((a, i) => {
      if (!enter(a, zvSt || 'x')) return
      if (zvSt === 'play' || zvSt === 'rest') at(a, [-5.6 + i * 1.1, UP, -(HB - 0.55)], 180, zvSt === 'play' ? { ...STAND, armR: [70, -10, 60, -20], armL: [50, 10, 60, -20] } : { ...STAND, armL: ARMS.back, armR: [30, 0, 60, -20] })
      else hide(a)
    })
    // сцена
    const sSt = f.stage ?? ''
    const sy = floorY(STAGE.x, STAGE.z) + STAGE.h
    const vavSt = sSt === 'vavila' ? 'on' : 'x'
    if (enter(vavila, vavSt)) vavSt === 'on' ? at(vavila, [STAGE.x - 1.4, sy, STAGE.z - 0.1], 160, { ...STAND, armL: [120, 30, 30, 0], armR: [130, -20, 30, 0], head: [0, -10, 0] }) : hide(vavila)
    if (enter(frant, vavSt)) vavSt === 'on' ? at(frant, [STAGE.x + 1.5, sy, STAGE.z + 0.1], 200, { ...STAND, bow: 20, armL: [60, 20, 40, 0], armR: [90, -30, 20, 0] }) : hide(frant)
    if (enter(muraS, vavSt)) vavSt === 'on' ? at(muraS, [STAGE.x + 0.1, sy, STAGE.z - 0.6], 180, { ...STAND, armL: [150, 20, 20, 0], armR: [150, -20, 20, 0], head: [0, -6, 0] }) : hide(muraS)
    const bSt2 = sSt === 'balalaika' || sSt === 'fly' ? sSt : 'x'
    if (enter(bal, bSt2)) {
      if (bSt2 !== 'x') at(bal, [STAGE.x, sy, STAGE.z - 0.3], 180, { ...STAND, armL: [60, -20, 70, -30], armR: [50, 20, 80, -40], head: [0, 10, 0] })
      else hide(bal)
    }
    balG.visible = bSt2 !== 'x'
    const gSt = sSt === 'dance' ? 'dance' : 'x'
    if (enter(geo, gSt)) gSt === 'dance' ? at(geo, [STAGE.x, sy, STAGE.z - 0.5], 180, { ...STAND, armL: [100, 40, 20, 0], armR: [100, -40, 20, 0] }) : hide(geo)
    girls.forEach((a, i) => {
      if (!enter(a, gSt)) return
      gSt === 'dance' ? at(a, [STAGE.x + (i ? 1.6 : -1.6), sy, STAGE.z - 0.2], 180, { ...STAND, armL: [40, 30, 60, -20], armR: [40, -30, 60, -20] }) : hide(a)
    })
    // полька: две пары крупно
    const pSt2 = f.polka === '1' ? 'on' : 'x'
    for (const a of [...lads, ...maids]) if (enter(a, pSt2) && pSt2 === 'x') hide(a)
    // Полкан
    const pkSt = f.polkan ?? ''
    if (enter(polkan, pkSt || 'x')) {
      tri.visible = false
      if (pkSt === 'out') at(polkan, [-16.2, DECK, -3.75], 160, { ...STAND, armL: [160, 20, 40, 0], armR: [150, -20, 50, 0], head: [0, -20, 0] })
      else if (pkSt === 'rail') at(polkan, [-13.8, DECK, -3.9], 180, { ...STAND, armL: ARMS.back, armR: ARMS.back, head: [0, 4, 0] })
      else if (pkSt === 'turn') at(polkan, [-13.8, DECK, -3.75], 40, { ...STAND, armL: ARMS.back, armR: ARMS.back, head: [30, 0, 0] })
      else if (pkSt === 'wall' || pkSt === 'stern') {
        const p: V3 = pkSt === 'wall' ? [18.1, DECK, -0.9] : [-23.4, DECK, -0.7]
        const turn = pkSt === 'wall' ? -57 : 18
        tri.visible = true
        tri.position.set(p[0] + Math.sin(turn * D2R) * 0.35, p[1], p[2] + Math.cos(turn * D2R) * 0.35)
        tri.rotation.y = turn * D2R
        at(polkan, p, turn, { ...STAND, bow: 14, armR: [60, -30, 70, -30], armL: [40, 20, 60, -20], head: [0, 16, 0] })
      } else if (pkSt === 'away') go(polkan, [[-13.8, DECK, -3.75], [-16.2, DECK, -3.5]], 1.1, { hide: true })
      else hide(polkan)
    }
    const prSt = f.predkom ?? ''
    if (enter(predShip, prSt || 'x')) {
      if (prSt === 'wall') at(predShip, [16.4, DECK, 0.2], 90, { ...STAND, armR: [60, -10, 60, -40], armL: ARMS.down, head: [0, 6, 0] })
      else if (prSt === 'stern') at(predShip, [-22.4, DECK, 2.7], 200, { ...STAND, armR: [60, -10, 60, -40], armL: ARMS.down, head: [0, 4, 0] })
      else hide(predShip)
    }
    const capSt = f.captain === 'tube' ? 'tube' : 'x'
    if (enter(capt, capSt)) capSt === 'tube' ? at(capt, [15.05, UP, 0.7], 30, { ...STAND, bow: 22, armR: [90, -10, 80, -20], armL: ARMS.back, head: [0, 18, 0] }) : hide(capt)

    // толпа: куда идти
    const kSt = f.kids ?? ''
    const fSt = f.folk ?? ''
    crowdSpec.forEach((_, i) => {
      const kid = i >= KIDS0
      const st = kid ? kSt : fSt
      const m = movers[i]
      if (!st) {
        crowd.hide(i)
        m.q = []
        return
      }
      const [mx, mz] = meetAt[i]
      if (st === 'run' || st === 'come') {
        if (crowd.slots[i].hidden) {
          m.x = fromAt[i][0]
          m.z = fromAt[i][1]
        }
        crowd.hide(i, false)
        // дети бегут к оркестру, взрослые — к чайной
        const tx = kid ? -2 + (i - KIDS0) * 0.8 - 3 : mx - 3
        const tz = kid ? -4.6 - (i % 2) * 0.6 : mz - 1.5
        route(i, kid ? [[tx, tz]] : [[-34, BEACH + 2.5], [tx, tz]], kid ? 2.4 : 1.1, kid ? (i - KIDS0) * 0.25 : (i % 11) * 0.5)
      } else if (st === 'meeting') {
        if (crowd.slots[i].hidden) {
          m.x = mx
          m.z = mz
        }
        crowd.hide(i, false)
        route(i, [[mx, mz]], kid ? 1.6 : 1.0, 0)
      } else if (st === 'follow') {
        if (crowd.slots[i].hidden) {
          m.x = mx
          m.z = mz
        }
        crowd.hide(i, false)
        route(i, shipPath(m.x, m.z), 1.2, 0.8 + Math.hypot(mx - BRIDGE_X, mz) * 0.12 + (i % 5) * 0.25, true)
      }
    })
    audience.visible = f.audience === '1'
    dancers.visible = f.polka === '1' || f.terraces === '1'
  }
  k.flagHooks.push((fl) => {
    f = fl
    apply()
  })

  // ── кадры, следующие за куклами ──
  const hp = new THREE.Vector3()
  const frame = (d: Doll, id: string, o: { w?: number; h?: number; yaw?: number; dy?: number; pitch?: number } = {}) => {
    if (!d.root.visible) return
    d.head.getWorldPosition(hp)
    const v = views[id]
    v.at = [hp.x, hp.y - (o.dy ?? 0.35), hp.z]
    v.w = o.w ?? 2.8
    v.h = o.h ?? 2.4
    v.yaw = o.yaw ?? 0
    v.pitch = o.pitch ?? 6
  }

  return (t, dt) => {
    clock = t
    for (const a of [ostap, ipp, zav, ...hands, ...band, ...commission, polkan, predShip]) a.w.update(dt)
    // оркестр играет
    const playing = (a: Act) => a.st === 'shore' || a.st === 'play' || a.st === 'march' || a.st === 'dance'
    band.forEach((a, i) => {
      if (!playing(a) || !a.d.root.visible) return
      if (a.w.active && a.st !== 'march') return
      a.d.v.armR0 = 80 + Math.sin(t * 4 + i) * 10
      a.d.v.bow = Math.sin(t * 4 + i) * 3
      if (i === 4) {
        a.d.v.armL0 = a.d.v.armR0 = 60 + Math.max(0, Math.sin(t * 4)) * 40
        a.d.v.armL1 = -30 + Math.sin(t * 4) * 10
        a.d.v.armR1 = 30 - Math.sin(t * 4) * 10
      }
    })
    // оратор «время от времени взмахивал руками»
    if (orator.st === 'porch') {
      const s = Math.sin(t * 0.9)
      orator.d.v.armR0 = 90 + Math.max(0, s) * 60
      orator.d.v.armL0 = 30 + Math.max(0, Math.sin(t * 0.9 + 2)) * 70
      if (Math.sin(t * 2.7) > -0.2) orator.d.say(0.2)
    }
    // звуковое оформление
    if (zvuk[0].st === 'play')
      zvuk.forEach((a, i) => {
        a.d.v.armR0 = 80 + Math.max(0, Math.sin(t * 7 + i * 1.3)) * 50
        a.d.v.armL0 = 60 + Math.max(0, Math.sin(t * 6 + i)) * 30
      })
    // Вавила пляшет и поёт
    if (vavila.st === 'on') {
      vavila.d.v.armR0 = 110 + Math.sin(t * 5) * 30
      vavila.d.v.armL0 = 100 + Math.sin(t * 5 + 1.5) * 30
      vavila.d.root.position.y = floorY(STAGE.x, STAGE.z) + STAGE.h + Math.abs(Math.sin(t * 5)) * 0.06
      vavila.d.say(0.2)
      muraS.d.v.turn = 180 + Math.sin(t * 2.5) * 40
      frant.d.v.bow = 16 + Math.sin(t * 3) * 10
    }
    // балалайка: в руках — или в полёте за спину и в воздух
    if (balG.visible) {
      const hand = new THREE.Vector3()
      bal.d.armL.c.getWorldPosition(hand)
      const sy = floorY(STAGE.x, STAGE.z) + STAGE.h
      if (bal.st === 'fly') {
        const ph = (t * 0.45) % 1
        if (ph < 0.35) {
          // за спиной
          balG.position.set(STAGE.x + Math.sin(t * 3) * 0.05, sy + 1.25, STAGE.z - 0.3 + 0.28)
          balG.rotation.set(0, Math.PI, Math.sin(t * 9) * 0.15)
          bal.d.v.armL0 = 160
          bal.d.v.armR0 = 150
        } else if (ph < 0.7) {
          // в воздухе
          const q = (ph - 0.35) / 0.35
          balG.position.set(STAGE.x, sy + 1.4 + Math.sin(q * Math.PI) * 1.5, STAGE.z - 0.45)
          balG.rotation.set(q * Math.PI * 2, 0, q * Math.PI * 4)
          bal.d.v.armL0 = 130
          bal.d.v.armR0 = 130
        } else {
          balG.position.set(hand.x, hand.y - 0.12, hand.z + 0.05)
          balG.rotation.set(0, 0, 0.9)
          bal.d.v.armL0 = 60
          bal.d.v.armR0 = 50 + Math.sin(t * 14) * 10
        }
      } else {
        balG.position.set(hand.x, hand.y - 0.12, hand.z + 0.05)
        balG.rotation.set(0, 0, 0.9)
        bal.d.v.armR2 = 80 + Math.sin(t * 16) * 14
      }
    }
    // Жоржетта и девушки — пляска
    if (geo.st === 'dance') {
      geo.d.root.position.y = floorY(STAGE.x, STAGE.z) + STAGE.h + Math.abs(Math.sin(t * 4)) * 0.12
      geo.d.v.turn = 180 + Math.sin(t * 2) * 25
      girls.forEach((a, i) => {
        const a0 = t * 1.6 + i * Math.PI
        a.d.root.position.set(STAGE.x + Math.cos(a0) * 1.6, floorY(STAGE.x, STAGE.z) + STAGE.h + Math.abs(Math.sin(t * 4 + i)) * 0.05, STAGE.z - 0.4 + Math.sin(a0) * 0.6)
        a.d.v.turn = (Math.atan2(Math.cos(a0 + 0.1) - Math.cos(a0), Math.sin(a0 + 0.1) - Math.sin(a0)) / D2R) * -1 + 180
      })
    }
    // полька: две пары кружатся на траве
    if (f.polka === '1') {
      ;[0, 1].forEach((p) => {
        const cx = p ? 2.4 : -1.8
        const cz = p ? -8.0 : -8.6
        const a0 = t * 2.2 + p * 2
        const ld = lads[p]
        const md = maids[p]
        for (const [d, s] of [
          [ld, 1],
          [md, -1],
        ] as const) {
          const x = cx + Math.cos(a0) * 0.36 * s
          const z = cz + Math.sin(a0) * 0.36 * s
          d.d.root.visible = true
          d.d.root.position.set(x, floorY(x, z) + (s > 0 ? Math.abs(Math.sin(t * 6 + p)) * 0.08 : 0), z)
          d.d.v.turn = Math.atan2(cx - x, cz - z) / D2R
          d.d.set({ armL: [60, 30, 40, 0], armR: [60, -30, 40, 0] })
        }
      })
      for (let i = 0; i < 12; i++) {
        const [cx, cz, ph, s] = danceAt[i]
        const a0 = t * 2.0 + ph
        const x = cx + Math.cos(a0) * 0.34 * (s ? -1 : 1)
        const z = cz + Math.sin(a0) * 0.34 * (s ? -1 : 1)
        dancers.place(i, x, floorY(x, z) + (s ? 0 : Math.abs(Math.sin(t * 6 + ph)) * 0.08), z, Math.atan2(cx - x, cz - z) / D2R)
      }
      dancers.commit()
    }
    // Полкан крутит ручку
    if (tri.visible) crank.rotation.x = t * 5
    // толпа идёт
    let moved = false
    movers.forEach((m, i) => {
      if (!m.q.length || crowd.slots[i].hidden) return
      if (m.wait > 0) {
        m.wait -= dt
        return
      }
      const [tx, tz] = m.q[0]
      const dx = tx - m.x
      const dz = tz - m.z
      const dist = Math.hypot(dx, dz)
      const step = m.v * dt
      if (dist <= step) {
        m.x = tx
        m.z = tz
        m.q.shift()
        if (!m.q.length && m.vanish) {
          crowd.hide(i)
          moved = true
          return
        }
      } else {
        m.x += (dx / dist) * step
        m.z += (dz / dist) * step
      }
      m.ph += dt * m.v * 6
      const turn = dist > 0.01 ? Math.atan2(dx, dz) / D2R : crowd.slots[i].turn
      crowd.place(i, m.x, floorY(m.x, m.z), m.z, m.q.length ? turn : 180)
      crowd.write(i, m.q.length ? Math.abs(Math.sin(m.ph)) * 0.04 : 0, m.q.length ? Math.sin(m.ph) * 3 : 0)
      moved = true
    })
    if (moved) crowd.commit()
    void clock
    frame(ostap.d, 'ostap', { w: 3.2, h: 2.6, yaw: 196, pitch: 8 })
    frame(ipp.d, 'ipp', { w: 3.0, h: 2.5, yaw: 200, pitch: 8 })
    frame(polkan.d, 'polkan', { w: 3.4, h: 2.8, yaw: polkan.st === 'turn' ? 150 : 200, pitch: 8 })
    frame(ipp.d, 'ippcam', { w: 3.4, h: 2.8, yaw: 210, pitch: 8 })
  }
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  // «Было еще рано»: солнце с востока (вниз по течению) и с реки
  morning: {
    sky: ['#7a96b8', '#d8c8b8', '#f2dcc0'],
    sun: { dir: [-0.85, 0.36, 0.1], color: '#ffe0b8', power: 2.5 },
    hemi: { sky: '#d8d8d8', ground: '#5a5446', power: 1.25 },
    fog: { color: '#e4dccc', density: 0.0024 },
    exposure: 1.3,
    sat: 0.42,
    clouds: { color: '#ffffff', opacity: 0.4 },
  },
  day: {
    sky: ['#6e92b4', '#a8bed0', '#e2e2d6'],
    sun: { dir: [-0.7, 0.62, 0.12], color: '#fff2dc', power: 2.6 },
    hemi: { sky: '#d8e0e8', ground: '#6a6050', power: 1.2 },
    fog: { color: '#d8d8d0', density: 0.002 },
    exposure: 1.12,
    sat: 0.42,
    clouds: { color: '#ffffff', opacity: 0.45 },
  },
  evening: {
    sky: ['#5a76a0', '#c8a888', '#f0c898'],
    sun: { dir: [0.78, 0.34, -0.1], color: '#ffd0a0', power: 2.3 },
    hemi: { sky: '#d8c0a8', ground: '#5a4a38', power: 1.05 },
    fog: { color: '#e0c8a8', density: 0.0024 },
    exposure: 1.16,
    sat: 0.46,
    clouds: { color: '#ffe0c0', opacity: 0.45 },
  },
  // «Закатывающееся солнце посылало мягкий абрикосовый свет»
  sunset: {
    sky: ['#4a5a80', '#d89a78', '#f8b878'],
    sun: { dir: [0.42, 0.12, 0.9], color: '#ffb070', power: 2.2 },
    hemi: { sky: '#e0a888', ground: '#4a3428', power: 0.95 },
    fog: { color: '#e8b088', density: 0.0026 },
    exposure: 1.24,
    sat: 0.52,
    disc: { pos: [170, 16, 380], r: 10, color: '#ff8a48', glow: 0.8 },
    clouds: { color: '#ffb890', opacity: 0.5 },
    lit: true,
    vignette: 0.55,
  },
  // «Снова заревел гудок, и снова солнце в испуге убежало»
  dusk: {
    sky: ['#1a2440', '#56607e', '#c88a6e'],
    sun: { dir: [0.6, 0.1, 0.8], color: '#b89aa0', power: 1.3 },
    hemi: { sky: '#7a80a0', ground: '#24222a', power: 1.1 },
    fog: { color: '#4a4858', density: 0.0026 },
    exposure: 1.8,
    sat: 0.42,
    stars: 0.3,
    lit: true,
    ink: '#06080e',
    paper: '#dcd8d0',
    vignette: 0.6,
  },
  night: {
    sky: ['#03050a', '#0a1220', '#18243a'],
    sun: { dir: [-0.4, 0.62, 0.6], color: '#b8c8e8', power: 1.2 },
    hemi: { sky: '#5a6a88', ground: '#14161c', power: 0.85 },
    fog: { color: '#0a1020', density: 0.004 },
    exposure: 1.95,
    sat: 0.32,
    stars: 1,
    lit: true,
    ink: '#05070c',
    paper: '#d8e0e8',
    vignette: 0.62,
  },
}

// ───────────── виды ─────────────

const porchV: V3 = [TEA.x0 + TEA.w / 2, 2.2, TEA.z + 0.6]
const views: Record<string, View3D> = {
  wide: { at: [-4, 4.0, 2], w: 30, h: 18, yaw: 128, pitch: 13 },
  // причаливание — с берега, от чайной
  approach: { at: [-14, 3.4, 16], w: 30, h: 16, yaw: 200, pitch: 9 },
  throw: { at: [7, 2.4, 10.5], w: 12, h: 7, yaw: 210, pitch: 12 },
  haul: { at: [8.2, 1.9, 10.4], w: 6.4, h: 4.2, yaw: 150, pitch: 10 },
  foam: { at: [10, 1.4, 22], w: 26, h: 14, yaw: 155, pitch: 16 },
  moor: { at: [0, 3.6, 14], w: 26, h: 15, yaw: 205, pitch: 9 },
  pierhouse: { at: [-8, 3.2, 9], w: 9, h: 6, yaw: 196, pitch: 8 },
  // лозунг на борту и толстячок на берегу
  side: { at: [-14, 2.6, 14.4], w: 12, h: 7, yaw: 192, pitch: 7 },
  slogan: { at: [-14, 2.1, 14.2], w: 10.4, h: 3.0, yaw: 186, pitch: 4 },
  zavkhoz: { at: [-14.5, 2.2, 3.0], w: 7, h: 4.6, yaw: 160, pitch: 6 },
  // оркестр, народ, митинг
  band: { at: [-2.4, 1.7, -2.8], w: 7.4, h: 4.8, yaw: 196, pitch: 7 },
  kids: { at: [-4, 2.0, -9], w: 14, h: 8.4, yaw: 14, pitch: 8 },
  orchards: { at: [-40, 9, -26], w: 32, h: 19, yaw: 18, pitch: 6 },
  gang: { at: [2, 2.2, 8], w: 13, h: 8, yaw: 210, pitch: 12 },
  meeting: { at: [TEA.x0 + 3, 2.4, TEA.z + 2.2], w: 17, h: 10, yaw: 20, pitch: 16 },
  porch: { at: porchV, w: 6.4, h: 4.6, yaw: 8, pitch: 6 },
  teasign: { at: [TEA.x0 + TEA.w / 2, 3.2, TEA.z + 1.6], w: 5.0, h: 3.0, yaw: 4, pitch: 2 },
  // с парохода: колумбовцы глазеют, что «оттуда видны были»
  columb: { at: on(-0.5, UP + 1.2, -3.75), w: 11, h: 6, yaw: 182, pitch: -2 },
  babs: { at: [TEA.x0 - 4.4, 1.4, TEA.z + 3.4], w: 8, h: 5.4, yaw: 22, pitch: 14 },
  muzhiki: { at: [TEA.x0 + 4.4, 1.5, TEA.z + 4.8], w: 9, h: 6, yaw: 8, pitch: 16 },
  orator: { at: [porchV[0], 2.5, porchV[2] + 0.4], w: 4.2, h: 3.0, yaw: 0, pitch: 6 },
  march: { at: [-1, 1.8, 3], w: 14, h: 8, yaw: 232, pitch: 12 },
  follow: { at: [-6, 1.9, 1], w: 22, h: 12, yaw: 238, pitch: 12 },
  // вечер: концерт для берега
  zvuk: { at: on(-3.4, UP + 1.0, -3.65), w: 7, h: 4.2, yaw: 196, pitch: 0 },
  slopes: { at: [9, 3.2, -17], w: 26, h: 14, yaw: 8, pitch: 6 },
  stage: { at: [STAGE.x, 2.0, STAGE.z], w: 9, h: 6, yaw: 196, pitch: 12 },
  actors: { at: [STAGE.x, 1.95, STAGE.z - 0.3], w: 5.4, h: 3.6, yaw: 186, pitch: 6 },
  balalaika: { at: [STAGE.x, 2.3, STAGE.z - 0.3], w: 3.8, h: 3.4, yaw: 190, pitch: 4 },
  georgette: { at: [STAGE.x, 1.95, STAGE.z - 0.4], w: 6.4, h: 4.2, yaw: 188, pitch: 6 },
  dance: { at: [STAGE.x, 2.0, STAGE.z - 1], w: 10, h: 6.4, yaw: 200, pitch: 10 },
  // закат: танцы, Полкан
  captain: { at: on(15.2, UP + 1.4, 0.8), w: 3.6, h: 2.8, yaw: 110, pitch: 10 },
  funnel: { at: on(-0.4, 11.0, 0), w: 14, h: 12, yaw: 200, pitch: 2 },
  polka: { at: [0, 1.6, -8], w: 14, h: 8, yaw: 14, pitch: 10 },
  lads: { at: [-1.8, 1.3, -8.6], w: 4.2, h: 3.0, yaw: 18, pitch: 6 },
  maidens: { at: [2.4, 1.3, -8.0], w: 4.2, h: 3.0, yaw: 350, pitch: 6 },
  terraces: { at: [6, 7.5, -27], w: 30, h: 16, yaw: 12, pitch: 6 },
  wall: { at: on(17.2, DECK + 1.1, -0.35), w: 4.4, h: 3.2, yaw: 64, pitch: 10 },
  camera: { at: on(17.85, DECK + 1.25, -0.6), w: 1.6, h: 1.3, yaw: 40, pitch: 10 },
  sunstern: { at: on(-22.5, DECK + 1.25, 2.2), w: 4.4, h: 3.2, yaw: 200, pitch: 3 },
  whistle: { at: on(0.6, 9.4, 0), w: 12, h: 9, yaw: 200, pitch: 6 },
  // живые
  ostap: { at: on(-16.6, DECK + 1.2, -3.8), w: 3.2, h: 2.6, yaw: 196, pitch: 8 },
  ipp: { at: on(-11.4, DECK + 1.2, -3.8), w: 3.0, h: 2.5, yaw: 200, pitch: 8 },
  polkan: { at: on(-13.8, DECK + 1.2, -3.8), w: 3.4, h: 2.8, yaw: 200, pitch: 8 },
  ippcam: { at: on(-12.6, DECK + 1.2, -3.8), w: 3.4, h: 2.8, yaw: 210, pitch: 8 },
}

export const barmino3d: Scene3D = {
  id: 'barmino',
  title: 'Пристань «Бармино»',
  fov: 30,
  shadow: { center: [0, 1, 0], size: 22 },
  shadowFollow: true,
  cast: [OSTAP_BAREFOOT, IPPOLIT_REGROWN, ZAVKHOZ, PRISTAN, MUSICIAN, MUSICIAN_2, CHLENKOM, CHLENKOM_2, PREDKOM, SIMBIEVICH, MURA, BALALAECHNIK, GEORGETTE, ...ZVUK, VAVILA, VAVILA_FRANT, SARAFAN, SARAFAN_2, PAREN, PAREN_2, KINO, CAPTAIN],
  defaultTime: 'day',
  times,
  liveViews: true,
  build(k) {
    const water = river(k, -460, 460, -2, 700, { color: '#b8c4c8' })
    barminoShore(k)
    const S = skryabin(k, { interiors: false, x: SX, z: SZ })
    // лозунг на поручнях левой галереи (лицом к берегу)
    const slogan = k.group(0, 0, 0, { parent: S.root })
    k.plane(STRIP.w, STRIP.h, k.mat('#ffffff', { map: sloganTex('done'), rough: 0.9, side: THREE.DoubleSide }), -14, DECK + 0.62, -(HB + 0.03), { parent: slogan, ry: 180 })
    // верёвочки по углам
    const cord = k.mat('#d8d0bc', { rough: 0.9 })
    for (const x of [-14 - STRIP.w / 2 + 0.05, -14 + STRIP.w / 2 - 0.05])
      for (const y of [DECK + 0.62 + STRIP.h / 2 - 0.04, DECK + 0.62 - STRIP.h / 2 + 0.04]) rod(k, [x, y, -(HB + 0.03)], [x, Math.min(y + 0.15, DECK + 1.0), -(HB - 0.06)], 0.006, cord, slogan, 4)
    // в руках у концессионеров (пока привязывают) лозунг чуть ниже и косо
    k.flagHooks.push((f) => {
      slogan.visible = f.slogan === 'hang' || f.slogan === 'hung'
      slogan.position.y = f.slogan === 'hang' ? -0.18 : 0
      slogan.rotation.x = f.slogan === 'hang' ? 0.06 : 0
    })
    // импровизированная сцена: помост, кумачовые полотнища по бокам, щит с облигацией
    const sg = k.group(STAGE.x, floorY(STAGE.x, STAGE.z), STAGE.z)
    const plank = k.mat('#8a7458', { rough: 0.9 })
    k.box(STAGE.w, STAGE.h, STAGE.d, plank, 0, 0, 0, { parent: sg })
    k.box(STAGE.w + 0.04, STAGE.h - 0.06, 0.02, k.mat('#b8281c', { rough: 0.85 }), 0, 0.02, -STAGE.d / 2 - 0.011, { parent: sg, cast: false })
    for (const s of [-1, 1]) {
      k.box(0.1, 3.4, 0.1, k.mat('#5a4430', { rough: 0.9 }), s * (STAGE.w / 2 - 0.1), STAGE.h, STAGE.d / 2 - 0.15, { parent: sg })
      k.box(1.1, 2.6, 0.03, k.mat('#b8281c', { rough: 0.85 }), s * (STAGE.w / 2 - 0.7), STAGE.h + 0.4, STAGE.d / 2 - 0.22, { parent: sg })
    }
    k.box(STAGE.w, 0.12, 0.12, k.mat('#5a4430', { rough: 0.9 }), 0, STAGE.h + 3.3, STAGE.d / 2 - 0.15, { parent: sg })
    k.box(3.3, 1.5, 0.04, k.mat('#5a4430', { rough: 0.9 }), 0, STAGE.h + 1.3, STAGE.d / 2 - 0.2, { parent: sg })
    k.plane(3.2, 1.4, k.mat('#ffffff', { map: bondTex(2), rough: 0.75 }), 0, STAGE.h + 2.05, STAGE.d / 2 - 0.225, { parent: sg, ry: 180 })
    k.bake(sg)
    k.when((f) => !!f.stage || f.audience === '1' || f.polka === '1', sg)
    // гирька со шпагатом и причальный канат
    const lineM = k.mat('#d8ccb0', { rough: 0.9 })
    const weight = k.ball(0.07, k.mat('#2a2826', { metal: 0.5, rough: 0.5 }), 0, 0, 0, { seg: 8 })
    const lineGeo = new THREE.BufferGeometry().setFromPoints(Array.from({ length: 24 }, () => new THREE.Vector3()))
    const lineObj = new THREE.Line(lineGeo, new THREE.LineBasicMaterial({ color: 0xd8ccb0 }))
    k.root.add(lineObj)
    const hawser = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(), new THREE.Vector3(1, 0, 0)]), 12, 0.04, 6), lineM)
    k.root.add(hawser)
    weight.visible = lineObj.visible = hawser.visible = false
    let line = ''
    let lineT0 = 0
    let hawserKey = ''
    // пароход: подход и причаливание
    let ship = 'moored'
    let back = false
    let shake = 0
    const pos = new THREE.Vector3(SX, 0, SZ)
    const TARGET: Record<string, V3> = { come: [-7, 0, SZ + 2.2], back: [-1.2, 0, SZ + 0.35], moored: [SX, 0, SZ] }
    let inited = false
    let clock = 0
    k.flagHooks.push((f) => {
      const was = ship
      ship = f.ship ?? 'moored'
      back = ship === 'back'
      if (!inited || (ship === 'come' && was !== 'come')) {
        if (ship === 'come') pos.set(-70, 0, SZ + 12)
        else pos.set(...TARGET[ship] ?? TARGET.moored)
        inited = true
      }
      if ((f.line ?? '') !== line) {
        line = f.line ?? ''
        lineT0 = clock
      }
    })
    k.fx('shake', 1.4, (p) => (shake = p < 1 ? 1 - p : 0))
    k.fx('gudok', 6, (p) => puffSteam(S, p))
    // палубные огни ночью
    const pierLamp = k.lamp(-8, PIER.y + 3.6, 10.9, '#ffd9a0', 4, 9, ['dusk', 'night'])
    void pierLamp
    const pierBulb = k.ball(0.08, k.glow('#ffe2b0'), -8, PIER.y + 3.3, 10.8, { cast: false })
    let stoke = false
    k.flagHooks.push((f) => (stoke = f.stoke === '1'))
    k.timed.push((time, lit) => {
      S.lights.visible = lit
      water.path.visible = false
      pierBulb.visible = time === 'dusk' || time === 'night'
    })
    const tick = people(k, S, barmino3d.views)
    const tmpA = new THREE.Vector3()
    const tmpB = new THREE.Vector3()
    k.anim((t, dt) => {
      clock = t
      // пароход идёт к своей точке, замедляясь
      const tg = TARGET[ship] ?? TARGET.moored
      const kk = Math.min(1, dt * (ship === 'come' ? 0.28 : 0.6))
      pos.x += (tg[0] - pos.x) * kk
      pos.z += (tg[2] - pos.z) * kk
      const moving = Math.hypot(tg[0] - pos.x, tg[2] - pos.z) > 0.3
      S.root.position.set(pos.x, Math.sin(t * 0.9) * 0.02, pos.z)
      S.root.rotation.y = ship === 'come' ? Math.min(0.12, (tg[0] - pos.x) * 0.002) : 0
      S.root.rotation.z = Math.sin(t * 23) * 0.006 * shake + Math.sin(t * 0.8) * 0.002
      water.tex.offset.x = -t * 0.02
      puffSmoke(S, t, stoke ? 1 : moving ? 0.8 : 0.4)
      churn(S, t, back ? 1 : moving ? 0.5 : 0, back)
      // гирька летит с бака на дебаркадер, шпагат тянется следом
      const from = tmpA.set(pos.x + 12, UP + 0.6, pos.z - HB + 0.3)
      const to = tmpB.set(9.6, PIER.y + 0.05, 10.3)
      if (line === 'throw' || line === 'pull') {
        const q = line === 'throw' ? clamp01((t - lineT0) / 1.4) : 1
        const w = new THREE.Vector3().lerpVectors(from, to, q)
        w.y += Math.sin(q * Math.PI) * 3.2
        weight.position.copy(w)
        weight.visible = lineObj.visible = true
        const arr = lineGeo.attributes.position as THREE.BufferAttribute
        for (let i = 0; i < 24; i++) {
          const s = (i / 23) * q
          const p = new THREE.Vector3().lerpVectors(from, to, s)
          p.y += Math.sin(s * Math.PI) * 3.2 * (q < 1 ? 1 : 0) - (q >= 1 ? Math.sin((i / 23) * Math.PI) * 0.8 : 0)
          arr.setXYZ(i, p.x, p.y, p.z)
        }
        arr.needsUpdate = true
        lineGeo.computeBoundingSphere()
      } else weight.visible = lineObj.visible = false
      // толстый конец каната — от кнехта на баке к рукам пристанских
      if (line === 'pull' || ship === 'back' || ship === 'moored') {
        const a = new THREE.Vector3(pos.x + 18.0, DECK + 0.35, pos.z - HB + 0.4)
        const b = line === 'pull' ? new THREE.Vector3(8.2, PIER.y + 1.0, 8.6) : new THREE.Vector3(11, PIER.y + 0.3, PIER.z1 - 0.3)
        const key = `${a.x.toFixed(2)},${a.z.toFixed(2)},${line}`
        if (key !== hawserKey) {
          hawserKey = key
          const mid = a.clone().lerp(b, 0.5)
          mid.y -= line === 'pull' ? 0.3 : 0.9
          hawser.geometry.dispose()
          hawser.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([a, mid, b]), 12, 0.045, 6)
        }
        hawser.visible = true
      } else hawser.visible = false
      tick(t, dt)
    })
  },
  views,
  hotspots: {
    sign: [-8, PIER.y + 2.86, 9 - 1.78],
    slogan: on(-14, DECK + 0.62, -(HB + 0.03)),
    chainaya: [TEA.x0 + TEA.w / 2, 3.0 + groundY(TEA.x0 + TEA.w / 2, TEA.z - 1) + 0.05 - 0.25, TEA.z + 1.7],
    balalaika: [STAGE.x, 2.1, STAGE.z - 0.3],
    camera: on(18.0, DECK + 1.3, -0.6),
  },
}
