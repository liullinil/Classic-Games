// Чебоксарский берег — в объёме (глава XXXV «И др.»). Зритель — на реке (+Z), смотрит на берег (−Z).
// «Разговаривая подобным образом, концессионеры приткнулись к чебоксарскому берегу. Вечером, увеличив капитал на
// пять рублей продажей васюкинской лодки, друзья погрузились на теплоход «Урицкий» и поплыли в Сталинград,
// рассчитывая обогнать по дороге медлительный тиражный пароход и встретиться с труппой колумбовцев в Сталинграде».
// Путеводитель: «На чебоксарской пристани и на базаре можно видеть чувашей и черемис, выделяющихся своим внешним видом».
//
// Город на холмах, церкви с синими куполами, пристань-дебаркадер «ЧЕБОКСАРЫ» и базар — parts/chebtown.ts (повёрнут:
// река — к зрителю, вниз по течению — влево, к −X). Правее пристани — песчаный берег, куда «приткнулась» лодочка.
// Вечером у дебаркадера стоит теплоход «УРИЦКИЙ» (низкая труба, без колёсных кожухов), окна светятся.
//
// Время: morning (высадка) · evening (продажа лодки, посадка на «Урицкий»).
// Флаги:
//   boat   = nose (лодочка носом в песке) | sold (в ней — рыбак, отгребает)
//   pair   = boat (сидят в лодке) | land (Остап шагнул на песок) | shore (оба на берегу) | sell (Остап торгуется
//            с рыбаком) | money (пять рублей в руке) | board (на сходнях «Урицкого»)
//   fisher = buy (рыбак-чуваш осматривает лодку) | pay (отсчитывает деньги)
//   bazaar = 1 — чуваши и черемисы на базаре и у пристани;  ship = 1 (у пристани) | go (отходит вниз по реке)
// Виды: wide, town, churches, pier, bazaar, chuvash, landing, sale, money, ship, gangway, depart; ostap, ipp — за куклой.
// Предметы: boat (васюкинская лодка), ship (теплоход «Урицкий»), chuvash (чуваши и черемисы).

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Arm, type Doll, type DollLook, type Pose } from '../../../src/stage3d/doll'
import type { Flags, Kit } from '../../../src/stage3d/kit'
import { signTex } from '../../../src/stage3d/textures'
import { CHUVASH_FISHER, CHUVASH_W, CHUVASH_W2, IPP_RAGGED_HAT, MARI_M, MARI_W, OSTAP_DANDY, PIER_MAN } from './cast/ch35'
import { CHEB_BAZAAR, CHEB_PIER, chebTown, chebY } from './parts/chebtown'
import { seatLegs } from './parts/luggage'
import { Cue, inHand } from './parts/town'
import { river, row, rowboat, shipOars } from './parts/volga'

const RED = '#c8321f'
const INK = '#1c1915'

// ───────────── размеры (сцена: река — к +Z, берег — к −Z; вниз по течению — к −X) ─────────────

/** Пристань и базар в осях сцены (деталь повёрнута на 180°). */
const PIER = { x: -CHEB_PIER.x, z: -CHEB_PIER.z }
const BAZ = { x0: -CHEB_BAZAAR.x1, x1: -CHEB_BAZAAR.x0, z0: -CHEB_BAZAAR.z1, z1: -CHEB_BAZAAR.z0 }
/** Куда приткнулась лодочка: правее пристани, носом в песок. */
const BOAT = { x: 8, z: 1.6 }
/** «Урицкий» у дебаркадера (со стороны реки). */
const SHIP = { x: PIER.x - 2, z: PIER.z + CHEB_PIER.W / 2 + 4.2 }
/** Высота берега в точке сцены. */
const yAt = (x: number, z: number) => Math.max(0, chebY(-x, -z))

const STAND: Pose = { sit: false, legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], bow: 0, lean: 0, twist: 0, head: [0, 0, 0], armL: ARMS.down, armR: ARMS.down }
const HIP: Arm = [-15, 45, 100, -90]

// ───────────── теплоход «Урицкий» ─────────────

function motorShip(k: Kit, name: string): { root: THREE.Group; lights: THREE.Group } {
  const root = k.group(SHIP.x, 0, SHIP.z, { ry: 180 })
  const g = k.group(0, 0, 0, { parent: root })
  const black = k.mat('#1e1c1a', { rough: 0.6 })
  const white = k.mat('#ece8dc', { rough: 0.6 })
  const deckM = k.mat('#8a7458', { rough: 0.9 })
  const L = 40
  k.extrude(
    [
      [-L / 2, -1.0],
      [L / 2 - 5, -1.0],
      [L / 2 + 1, 1.9],
      [-L / 2 + 0.6, 1.9],
    ],
    7.2,
    black,
    0,
    0,
    3.6,
    { parent: g },
  )
  k.box(L - 1.5, 0.5, 7.24, white, -0.5, 1.4, 0, { parent: g })
  k.box(L - 2, 0.12, 7.4, deckM, -0.6, 1.9, 0, { parent: g })
  // надстройка в два яруса, рубка спереди
  k.box(26, 2.4, 6.0, white, -3, 2.0, 0, { parent: g })
  k.box(23.6, 0.12, 6.8, deckM, -3, 4.4, 0, { parent: g })
  k.box(15, 2.0, 5.0, white, -6, 4.5, 0, { parent: g })
  k.box(16, 0.12, 5.8, k.mat('#5a5650', { rough: 0.8 }), -6, 6.5, 0, { parent: g })
  k.box(3.2, 1.7, 3.8, white, 4.4, 4.5, 0, { parent: g })
  // низкая широкая труба дизеля с красным поясом и мачта
  k.cyl(0.85, 0.9, 2.4, black, -8, 6.6, 0, { parent: g, seg: 16 })
  k.cyl(0.91, 0.91, 0.5, k.mat(RED, { rough: 0.6 }), -8, 8.2, 0, { parent: g, seg: 16 })
  k.cyl(0.07, 0.1, 9, black, 14, 1.9, 0, { parent: g, seg: 8 })
  // поручни
  for (const s of [-1, 1]) {
    k.box(L - 6, 0.05, 0.05, white, -1, 2.9, s * 3.6, { parent: g })
    k.box(23, 0.05, 0.05, white, -3, 5.3, s * 3.3, { parent: g })
  }
  // название — на носу с обоих бортов и на рубке
  const nm = signTex('cheb-ship-' + name, 4.4, 0.7, [{ text: name, size: 0.48, color: INK, ls: 0.14 }], { bg: '#ece8dc', worn: 0.2, pad: 0.06 })
  for (const s of [-1, 1]) k.plane(4.2, 0.66, k.mat('#ffffff', { map: nm, rough: 0.7 }), 12, 1.15, s * 3.63, { parent: g, ry: s > 0 ? 0 : 180 })
  k.plane(3.0, 0.48, k.mat('#ffffff', { map: nm, rough: 0.7 }), 6.03, 5.6, 0, { parent: g, ry: 90 })
  k.bake(g)
  // окна: днём тёмные, вечером светятся
  const lights = k.group(0, 0, 0, { parent: root })
  const dark = k.mat('#2a3038', { rough: 0.2, metal: 0.3 })
  const lit = k.glow('#f2c261', 0.92)
  for (const s of [-1, 1])
    for (let i = 0; i < 10; i++) {
      const x = -15 + i * 2.6
      k.plane(1.0, 0.9, dark, x, 3.1, s * 3.006, { parent: root, ry: s > 0 ? 0 : 180 })
      k.plane(1.0, 0.9, lit, x, 3.1, s * 3.012, { parent: lights, ry: s > 0 ? 0 : 180 })
      if (i < 6) {
        k.plane(0.9, 0.8, dark, x + 3, 5.5, s * 2.506, { parent: root, ry: s > 0 ? 0 : 180 })
        k.plane(0.9, 0.8, lit, x + 3, 5.5, s * 2.512, { parent: lights, ry: s > 0 ? 0 : 180 })
      }
    }
  return { root, lights }
}

// ───────────── люди ─────────────

function people(k: Kit, views: Record<string, View3D>, ship: THREE.Group): void {
  let clock = 0
  const tmp = new THREE.Vector3()
  const at = (d: Doll, x: number, z: number, turn: number, pose: Pose, y?: number) => {
    d.place(x, z, turn).set({ ...STAND, ...pose })
    d.root.position.y = y ?? yAt(x, z)
    d.update(clock, 0)
  }
  // лодочка: носом в песок
  const B = rowboat(k, { x: BOAT.x, z: BOAT.z, ry: 90 })
  B.root.rotation.z = 0
  B.root.position.y = 0.05
  shipOars(B)
  const ostap = doll(k, OSTAP_DANDY, 0, 0, STAND)
  const ipp = doll(k, IPP_RAGGED_HAT, 0, 0, STAND)
  const fisher = doll(k, CHUVASH_FISHER, 0, 0, STAND)
  k.talker('ostap', ostap)
  k.talker('ipp', ipp)
  const sO = OSTAP_DANDY.h / 1.75
  const money = inHand(k, ostap, 'R', 0, -0.05, 0.05, [70, 0, 0])
  for (let i = 0; i < 5; i++) k.plane(0.08 * sO, 0.045 * sO, k.mat(i % 2 ? '#b8c4a0' : '#c8b88a', { rough: 0.9, side: THREE.DoubleSide }), (i - 2) * 0.008, i * 0.002, 0, { parent: money, rz: (i - 2) * 9 })
  // чуваши и черемисы: на базаре и у пристани
  const locals: [DollLook, number, number, number, Pose][] = [
    [CHUVASH_W, BAZ.x0 + 4.2, BAZ.z0 + 2.6, 10, { armL: ARMS.front, armR: ARMS.front, head: [10, 6, 0] }],
    [CHUVASH_W2, BAZ.x0 + 5.2, BAZ.z0 + 2.9, -30, { armL: [40, -10, 70, -30], armR: ARMS.down, head: [-20, 0, 0] }],
    [MARI_M, BAZ.x0 + 8.8, BAZ.z0 + 2.2, 20, { armL: HIP, armR: [50, 10, 60, -20] }],
    [MARI_W, BAZ.x0 + 10.0, BAZ.z0 + 2.6, -40, { armL: ARMS.front, armR: ARMS.front, head: [0, 10, 0] }],
    [PIER_MAN, PIER.x + 6, PIER.z + 2.6, 30, { armL: ARMS.back, armR: ARMS.back }],
  ]
  const crowd = locals.map(([L, x, z, turn, pose]) => {
    const d = doll(k, L, 0, 0, STAND)
    at(d, x, z, turn, pose, L === PIER_MAN ? 0.75 : undefined)
    return d
  })

  const cue = new Cue()
  let pairSt = '?'
  let fishSt = '?'
  let boatSt = '?'
  let boatT = 0
  const inBoat = (d: Doll, seatX: number, turn: number) => {
    B.root.add(d.root)
    d.root.position.set(seatX, 0, 0)
    d.v.turn = turn
    d.set({ ...STAND, sit: true, seat: 0.3, armL: ARMS.lap, armR: ARMS.lap })
    seatLegs(d, 70)
  }
  const onShore = (d: Doll) => {
    if (d.root.parent !== k.root) k.root.attach(d.root)
    d.root.rotation.set(0, 0, 0)
    seatLegs(d, 0)
  }
  const setPair = (s: string) => {
    if (s === pairSt) return
    pairSt = s
    const id = cue.next()
    ostap.root.visible = ipp.root.visible = s !== ''
    money.visible = s === 'money'
    const bx = BOAT.x
    const bz = BOAT.z
    switch (s) {
      case 'boat':
        inBoat(ostap, B.stern[0] + 0.05, 90)
        inBoat(ipp, B.seat[0] + 0.05, -90)
        break
      case 'land':
        // Остап шагнул на песок; Ипполит Матвеевич ещё в лодке
        onShore(ostap)
        at(ostap, bx + 0.6, bz - 3.0, 200, { head: [0, -10, 0], armL: HIP, armR: [60, 10, 60, -20] })
        inBoat(ipp, B.seat[0] + 0.05, -90)
        break
      case 'shore':
        onShore(ostap)
        onShore(ipp)
        at(ostap, bx + 0.6, bz - 3.2, 160, { armL: HIP, armR: HIP, head: [0, -6, 0] })
        at(ipp, bx - 0.8, bz - 3.0, 190, { head: [0, -14, 0] })
        break
      case 'sell':
        onShore(ostap)
        onShore(ipp)
        at(ostap, bx + 1.3, bz - 2.0, -60, { armL: HIP, armR: [70, 20, 60, -20], head: [0, -4, 0] })
        at(ipp, bx + 2.4, bz - 3.4, -30, { armL: ARMS.back, armR: ARMS.back, head: [-20, 4, 0] })
        break
      case 'money':
        onShore(ostap)
        onShore(ipp)
        at(ostap, bx + 1.2, bz - 2.4, 20, { armR: [56, -10, 80, -40], armL: HIP, head: [0, 26, 0] })
        at(ipp, bx + 2.1, bz - 2.6, -30, { bow: 10, head: [-20, 20, 0] })
        break
      case 'board': {
        // по сходням дебаркадера — на «Урицкий»
        onShore(ostap)
        onShore(ipp)
        const gx = PIER.x - 4
        at(ostap, gx, PIER.z - 10.5, 0, {})
        at(ipp, gx + 0.3, PIER.z - 11.8, 0, {})
        void (async () => {
          await ostap.walkTo(gx, PIER.z - 2.6, 1.0)
          if (cue.live(id)) await ostap.walkTo(gx + 1.5, PIER.z + 2.6, 1.0)
        })()
        void (async () => {
          await ipp.walkTo(gx + 0.1, PIER.z - 3.4, 0.95)
          if (cue.live(id)) await ipp.walkTo(gx + 2.3, PIER.z + 2.2, 0.95)
        })()
        break
      }
      default:
        ostap.root.visible = ipp.root.visible = false
    }
  }
  const setFisher = (s: string) => {
    if (s === fishSt) return
    fishSt = s
    fisher.root.visible = s !== '' || boatSt === 'sold'
    if (s === 'buy') at(fisher, BOAT.x - 0.9, BOAT.z - 1.6, 120, { bow: 18, head: [0, 20, 0], armR: [60, -10, 30, 0], armL: HIP })
    else if (s === 'pay') at(fisher, BOAT.x + 0.2, BOAT.z - 2.0, 120, { bow: 6, armR: [60, -10, 60, -30], armL: ARMS.front, head: [0, 6, 0] })
  }
  const setBoat = (s: string) => {
    if (s === boatSt) return
    boatSt = s
    B.root.visible = s !== ''
    boatT = 0
    B.root.position.set(BOAT.x, 0.05, BOAT.z)
    B.root.rotation.set(0, Math.PI / 2, 0)
    if (s === 'sold') {
      // рыбак сел на вёсла и отгребает
      inBoat(fisher, B.seat[0] + 0.05, -90)
      fisher.root.visible = true
    } else if (fisher.root.parent === B.root) onShore(fisher)
  }
  k.flagHooks.push((f: Flags) => {
    setBoat(f.boat ?? '')
    setPair(f.pair ?? '')
    setFisher(f.fisher ?? '')
    const baz = f.bazaar === '1'
    for (const d of crowd) d.root.visible = baz
    ship.visible = f.ship === '1' || f.ship === 'go'
    shipGo = f.ship === 'go'
    if (!shipGo) {
      ship.position.x = SHIP.x
      shipT = 0
    }
  })
  let shipGo = false
  let shipT = 0

  const follow = (v: View3D, d: Doll, o: { w: number; h: number; yaw?: number; pitch?: number; dy?: number }) => {
    if (!d.root.visible) return
    d.head.getWorldPosition(tmp)
    v.at = [tmp.x, tmp.y - (o.dy ?? 0.2), tmp.z]
    v.w = o.w
    v.h = o.h
    let a = d.v.turn ?? 0
    if (d.root.parent === B.root) a += 90
    while (a > 180) a -= 360
    while (a < -180) a += 360
    v.yaw = o.yaw ?? Math.max(-40, Math.min(40, a * 0.5))
    v.pitch = o.pitch ?? 6
  }
  k.anim((t, dt) => {
    clock = t
    // проданная лодка уходит вдоль берега: рыбак гребёт
    if (boatSt === 'sold') {
      boatT += dt
      const q = Math.min(1, boatT / 3)
      B.root.position.set(BOAT.x - boatT * 0.9, 0.03 + Math.sin(t * 1.2) * 0.03, BOAT.z + 2.5 * q)
      B.root.rotation.set(0, Math.PI * (1 - 0.5 * q), 0)
      row(B, t * 4.5, 0.8)
    } else B.root.position.y = 0.05 + Math.sin(t * 1.1) * 0.01
    // «Урицкий» отходит вниз по реке
    if (shipGo) {
      shipT += dt
      ship.position.x = SHIP.x - Math.max(0, shipT - 1) ** 2 * 0.35
    }
    follow(views.ostap, ostap, { w: 1.8, h: 1.45 })
    follow(views.ipp, ipp, { w: 1.8, h: 1.45 })
    if (money.visible) {
      money.getWorldPosition(tmp)
      views.money.at = [tmp.x, tmp.y, tmp.z]
    }
    if (boatSt === 'sold') views.landing.at = [B.root.position.x, 0.9, B.root.position.z]
    if (shipGo) views.depart.at = [ship.position.x - 6, 5, SHIP.z]
  })
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  // утро на Волге: солнце с востока (вверх по течению — справа), за спиной зрителя
  morning: {
    sky: ['#86a2c0', '#d2d8d4', '#f2e6cc'],
    sun: { dir: [0.55, 0.45, 0.7], color: '#fff0d6', power: 3.0 },
    hemi: { sky: '#e4e4dc', ground: '#5a5042', power: 1.3 },
    fog: { color: '#e8e2d0', density: 0.0022 },
    exposure: 1.14,
    sat: 0.48,
    clouds: { color: '#ffffff', opacity: 0.4 },
    vignette: 0.4,
  },
  // «Вечером… друзья погрузились на теплоход «Урицкий»»
  evening: {
    sky: ['#3e4a6a', '#b4967e', '#f0bc84'],
    sun: { dir: [-0.75, 0.25, 0.55], color: '#ffb478', power: 2.4 },
    hemi: { sky: '#c4aa98', ground: '#4a3a2c', power: 1.15 },
    fog: { color: '#d6b08e', density: 0.0026 },
    exposure: 1.22,
    sat: 0.5,
    disc: { pos: [-320, 50, 160], r: 8, color: '#ffd8a0', glow: 0.6 },
    lit: true,
    vignette: 0.48,
  },
}

const views: Record<string, View3D> = {
  wide: { at: [-12, 9, -16], w: 64, h: 36, pitch: 8 },
  town: { at: [-10, 18, -36], w: 84, h: 46, pitch: 4 },
  churches: { at: [-4, 17, -25], w: 28, h: 22, pitch: 3 },
  pier: { at: [PIER.x, 3, PIER.z - 1], w: 28, h: 15, pitch: 6 },
  bazaar: { at: [(BAZ.x0 + BAZ.x1) / 2, 2.0, (BAZ.z0 + BAZ.z1) / 2], w: 18, h: 10, yaw: 6, pitch: 8 },
  chuvash: { at: [BAZ.x0 + 6.5, 1.4, BAZ.z0 + 2.5], w: 7.4, h: 4.4, yaw: 8, pitch: 6 },
  landing: { at: [BOAT.x, 1.0, BOAT.z - 0.6], w: 7, h: 4.8, yaw: 16, pitch: 10 },
  boat: { at: [BOAT.x, 0.7, BOAT.z], w: 5.2, h: 3.8, yaw: 22, pitch: 16 },
  sale: { at: [BOAT.x + 0.4, 1.3, BOAT.z - 1.6], w: 5.2, h: 3.6, yaw: 24, pitch: 8 },
  money: { at: [BOAT.x + 1.2, 1.2, BOAT.z - 2.4], w: 0.8, h: 0.62, yaw: 24, pitch: 24 },
  ship: { at: [SHIP.x, 6, SHIP.z], w: 50, h: 24, yaw: 4, pitch: 6 },
  gangway: { at: [PIER.x - 4, 1.4, PIER.z - 5.5], w: 12, h: 7.6, yaw: 84, pitch: 12 },
  depart: { at: [SHIP.x - 6, 5, SHIP.z], w: 70, h: 30, yaw: -6, pitch: 5 },
  ostap: { at: [BOAT.x, 1.6, BOAT.z - 2], w: 1.8, h: 1.45 },
  ipp: { at: [BOAT.x, 1.6, BOAT.z - 2], w: 1.8, h: 1.45 },
}

export const cheboksary3d: Scene3D = {
  id: 'cheboksary',
  title: 'Чебоксары',
  fov: 30,
  shadow: { center: [-8, 0.5, -2], size: 26 },
  cast: [OSTAP_DANDY, IPP_RAGGED_HAT, CHUVASH_FISHER, CHUVASH_W, CHUVASH_W2, MARI_M, MARI_W, PIER_MAN],
  defaultTime: 'morning',
  times,
  liveViews: true,
  build(k) {
    const rv = river(k, -300, 300, 0.5, 300, { color: '#c8d0d4' })
    k.anim((t) => (rv.tex.offset.x = t * 0.02))
    chebTown(k, { x: 0, z: 0, ry: 180 })
    const sh = motorShip(k, 'УРИЦКИЙ')
    k.timed.push((_t, lit) => (sh.lights.visible = lit))
    people(k, cheboksary3d.views, sh.root)
    const fill = new THREE.PointLight(new THREE.Color('#fff0dc'), 1.6, 40, 1.1)
    fill.position.set(-4, 6, 14)
    k.root.add(fill)
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(cheboksary3d.hotspots)) k.ball(0.1, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
  },
  views,
  hotspots: {
    boat: [BOAT.x, 0.6, BOAT.z + 0.4],
    ship: [SHIP.x + 8, 3.0, SHIP.z - 3.6],
    chuvash: [BAZ.x0 + 4.6, 1.5, BAZ.z0 + 2.8],
  },
}
