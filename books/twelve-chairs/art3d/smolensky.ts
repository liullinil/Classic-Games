// Ночь Ипполита Матвеевича — в объёме (глава XX «От Севильи до Гренады»): «В первом же переулке Ипполит Матвеевич
// навалился на Лизу плечом и стал хватать ее руками»; «Лиза с силой высвободилась и, не примериваясь, ударила
// покорителя женщин кулачком в нос. Сейчас же свалилось пенсне с золотой дужкой и, попав под квадратный носок
// баронских сапог, с хрустом раскрошилось»; «Лиза, захлебываясь слезами, побежала по Серебряному переулку к себе
// домой»; «купил у старушки все ее баранки вместе с корзиной. Он вышел на Смоленский рынок, пустой и темный, и долго
// расхаживал там взад и вперед, разбрасывая баранки, как сеятель бросает семена»; «подружился с лихачом».
//
// Участки по оси X; зритель смотрит из +Z в −Z; тени идут за камерой (cameraRig).
//   A. Серебряный переулок (x ≈ 0): особнячки и доходный дом, ворота, угловая табличка «СЕРЕБРЯНЫЙ ПЕР.», газовый
//      фонарь, за крышами — колокольня Спаса на Песках; мостовая.
//   B. Смоленский рынок (x ≈ 70): пустые торговые ряды с закрытыми ставнями, лабазы, арка «СМОЛЕНСКИЙ РЫНОК»,
//      фонарь; старушка с корзиной баранок; лихач на сером рысаке.
//
// Время: night (по умолчанию).
// Флаги:
//   pair  = grab (навалился, хватает) | punch (удар кулачком в нос) | blind (без пенсне, держится за нос) |
//           run (Лиза бежит по переулку, он стоит) | trot (он трусит в другую сторону: «— Держи вора!»);
//   pince = crush — пенсне под сапогом, осколки;
//   ipp   = cry (плачет у старушки, покупает баранки) | sow («как сеятель бросает семена») | lihach (у пролётки,
//           рассказывает) | ride (сидит в пролётке);   babka = 1 — старушка с корзиной;
//   lihach = 1 — лихач у рынка | go — пролётка с Ипполитом Матвеевичем укатывает.
// Эффекты: punch — удар; crunch — хруст стёкол.
// Виды: wide (= lane), lane, sign, pair, pince, run, babka, baranki, rynok, lihach; говорящие ipp, liza, lihach.

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Pose } from '../../../src/stage3d/doll'
import { type Flags, type Kit, type V3 } from '../../../src/stage3d/kit'
import { canvasTex, planks, roofTin, softDisc, stains } from '../../../src/stage3d/textures'
import { IPPOLIT_BALD_HAT, LIZA_CAP } from './cast'
import { IPP_NOPINCE, LIHACH, STARUSHKA } from './cast/ch20'
import { CAB_HORSE_GREY, cab, rollCab } from './parts/cab'
import { rod } from './parts/shapes'
import { board, cameraRig, cobbleTex, plate } from './parts/town'

const INK = '#1c1915'
const SANS = "'Oswald Variable', 'Oswald', 'Arial Narrow', sans-serif"
const SERIF = "'Old Standard TT', Georgia, serif"

const XA = 0
const XB = 70
/** Пара в переулке; лихач у рынка. */
const PA = { x: XA - 0.6, z: 0.4 }
const CAB_AT = { x: XB + 6.5, z: 1.8 }

function point(k: Kit, p: V3, color: string, power: number, dist: number, decay = 1.3, parent?: THREE.Object3D): THREE.PointLight {
  const l = new THREE.PointLight(new THREE.Color(color), power, dist, decay)
  l.position.set(...p)
  ;(parent ?? k.root).add(l)
  return l
}

function fit(ctx: CanvasRenderingContext2D, text: string, cx: number, cy: number, size: number, maxW: number, o: { color?: string; font?: string } = {}): void {
  ctx.save()
  ctx.font = `700 ${size}px ${o.font ?? SANS}`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  const tw = ctx.measureText(text).width
  ctx.translate(cx, cy)
  ctx.scale(Math.min(1, maxW / Math.max(1, tw)), 1)
  ctx.fillStyle = o.color ?? INK
  ctx.fillText(text, 0, 0)
  ctx.restore()
}

/** Ночной фасад: тёмные окна, кое-где огонёк. */
function nightFac(key: string, base: string, floors: number, cols: number, lit: number): THREE.CanvasTexture {
  return canvasTex('smo-fac-' + key, 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = base
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 12, 0.2, 0.3)
    const fh = h / floors
    const cw = w / cols
    for (let f = 0; f < floors; f++)
      for (let c = 0; c < cols; c++) {
        const x = c * cw + cw * 0.26
        const y = f * fh + fh * 0.22
        ctx.fillStyle = 'rgba(240,232,214,0.8)'
        ctx.fillRect(x - 4, y - 4, cw * 0.48 + 8, fh * 0.58 + 8)
        ctx.fillStyle = rnd() < lit ? '#e8b860' : '#1e2226'
        ctx.fillRect(x, y, cw * 0.48, fh * 0.58)
        ctx.fillStyle = 'rgba(240,232,214,0.85)'
        ctx.fillRect(x + cw * 0.23, y, 3, fh * 0.58)
      }
  })
}

function plateSerebr(): THREE.CanvasTexture {
  return canvasTex('smo-plate', 256, 96, (ctx, w, h) => {
    ctx.fillStyle = '#2a3e5e'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = '#efe6d0'
    ctx.lineWidth = 3
    ctx.strokeRect(5, 5, w - 10, h - 10)
    fit(ctx, 'СЕРЕБРЯНЫЙ', w / 2, 34, 30, w - 24, { color: '#efe6d0' })
    fit(ctx, 'ПЕР.', w / 2, 68, 26, w - 24, { color: '#efe6d0' })
  })
}

interface Mats {
  cob: THREE.Material
  walk: THREE.Material
  iron: THREE.Material
  white: THREE.Material
  wood: THREE.Material
  woodD: THREE.Material
  roof: THREE.Material
}

function mats(k: Kit): Mats {
  return {
    cob: k.texN(cobbleTex(), 14, 4, { rough: 0.9 }),
    walk: k.mat('#6a665e', { rough: 0.95 }),
    iron: k.mat('#2a2826', { rough: 0.45, metal: 0.55 }),
    white: k.mat('#d8d0c0', { rough: 0.85 }),
    wood: k.mat('#5a4430', { rough: 0.8 }),
    woodD: k.mat('#3a2a1e', { rough: 0.8 }),
    roof: k.texN(roofTin('#3e4640'), 3, 2, { rough: 0.7, metal: 0.3 }),
  }
}

function gasLamp(k: Kit, M: Mats, x: number, y: number, z: number): THREE.Sprite {
  const g = k.group(x, y, z)
  k.cyl(0.06, 0.1, 3.4, M.iron, 0, 0, 0, { parent: g, seg: 8 })
  k.cyl(0.13, 0.15, 0.3, M.iron, 0, 0, 0, { parent: g, seg: 8 })
  k.cyl(0.16, 0.1, 0.42, k.glow('#ffd890'), 0, 3.4, 0, { parent: g, seg: 6, cast: false })
  k.cyl(0.02, 0.22, 0.16, M.iron, 0, 3.82, 0, { parent: g, seg: 6 })
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDisc('#ffd890'), transparent: true, opacity: 0.55, depthWrite: false }))
  halo.scale.set(1.8, 1.8, 1)
  halo.position.set(0, 3.6, 0)
  g.add(halo)
  return halo
}

// ───────────── A. Серебряный переулок ─────────────

function partA(k: Kit, M: Mats): THREE.Group {
  const g = k.group(XA, 0, 0)
  k.box(60, 0.06, 10, M.cob, 0, -0.06, 3, { parent: g })
  k.box(60, 0.15, 2.0, M.walk, 0, 0, -1.0, { parent: g })
  // особняк с мезонином, доходный дом, ворота с калиткой
  const f1 = k.texN(nightFac('a1', '#a89a84', 2, 5, 0.15), 1, 1, { rough: 0.95 })
  const f2 = k.texN(nightFac('a2', '#9a8e7e', 4, 6, 0.2), 1, 1, { rough: 0.95 })
  const f3 = k.texN(nightFac('a3', '#b0a08a', 2, 4, 0.1), 1, 1, { rough: 0.95 })
  k.box(11, 6.2, 8, f1, -8, 0, -6, { parent: g })
  k.box(11.4, 0.12, 8.4, M.roof, -8, 6.2, -6, { parent: g })
  k.box(5, 2.6, 4, f3, -8, 6.32, -6.6, { parent: g })
  k.box(10, 11.6, 8, f2, 6.5, 0, -6, { parent: g })
  k.box(10.4, 0.2, 8.4, M.white, 6.5, 11.6, -6, { parent: g })
  k.box(4.6, 2.6, 0.12, k.texN(planks('#4a3a2c', { dir: 'v', n: 14, worn: 0.8, key: 'smo-gate' }), 2, 1, { rough: 0.9 }), -0.4, 0, -2.0, { parent: g })
  for (const x of [-2.7, 1.9]) k.box(0.4, 3.0, 0.4, M.white, x, 0, -2.0, { parent: g })
  // угловая табличка
  plate(k, plateSerebr(), 0.62, 0.24, 1.45, 3.2, -1.99, { parent: g })
  // колокольня Спаса на Песках за крышами
  const bel = k.group(-1, 0, -24, { parent: g })
  const wh = k.mat('#d8d0c0', { rough: 0.85 })
  k.box(4, 15, 4, wh, 0, 0, 0, { parent: bel })
  k.box(3, 4, 3, wh, 0, 15, 0, { parent: bel })
  k.cyl(0, 1.8, 4.6, k.mat('#3e4a40', { rough: 0.6 }), 0, 19, 0, { parent: bel, seg: 8 })
  k.box(0.12, 1.4, 0.12, k.mat('#c9a24a', { rough: 0.3, metal: 0.8 }), 0, 23.6, 0, { parent: bel })
  for (let i = 0; i < 7; i++) k.box(9, 8 + (i % 3) * 3, 6, k.mat('#3a3a38', { rough: 1 }), -27 + i * 9, 0, -16, { parent: g })
  k.bake(g)
  // пенсне под сапогом — оправа и осколки стёкол
  const pince = k.group(PA.x + 0.35, 0.16, PA.z + 0.35)
  const gold = k.mat('#d7a03a', { rough: 0.3, metal: 0.85 })
  for (const s of [-1, 1]) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.022, 0.0025, 5, 16), gold)
    ring.rotation.x = Math.PI / 2
    ring.position.set(s * 0.03, 0.002, 0)
    pince.add(ring)
  }
  rod(k, [-0.01, 0.004, 0], [0.01, 0.004, 0], 0.002, gold, pince, 3)
  const shard = k.mat('#dfeef0', { rough: 0.05, metal: 0.3, transparent: true, opacity: 0.7 })
  for (let i = 0; i < 12; i++) {
    const m = new THREE.Mesh(new THREE.CircleGeometry(0.006 + (i % 3) * 0.003, 3), shard)
    m.rotation.x = -Math.PI / 2
    m.rotation.z = i * 1.7
    m.position.set(Math.cos(i * 2.1) * 0.06, 0.003, Math.sin(i * 1.3) * 0.05)
    pince.add(m)
  }
  return pince
}

// ───────────── B. Смоленский рынок ─────────────

function partB(k: Kit, M: Mats): { bagels: THREE.InstancedMesh; basket: THREE.Group } {
  const g = k.group(XB, 0, 0)
  k.box(70, 0.06, 26, M.cob, 0, -0.06, -4, { parent: g })
  // торговые ряды — ларьки с закрытыми ставнями (один образец — повторами)
  const board_ = k.texN(planks('#5a4a38', { dir: 'v', n: 10, worn: 0.9, key: 'smo-stall' }), 1, 1, { rough: 0.95 })
  for (const [x, z, ry] of [
    [-14, -8, 0],
    [-9.5, -8, 0],
    [-5, -8, 0],
    [3, -8, 0],
    [7.5, -8, 0],
    [12, -8, 0],
    [-16, -2.5, 90],
    [16.5, -2.5, -90],
  ] as const) {
    const s = k.group(x, 0, z, { parent: g, ry })
    k.box(4.0, 2.6, 2.4, board_, 0, 0, 0, { parent: s })
    k.box(4.4, 0.12, 2.9, M.roof, 0, 2.6, 0.2, { parent: s, rx: 6 })
    k.box(3.6, 1.2, 0.06, k.mat('#3a2e22', { rough: 0.9 }), 0, 1.1, 1.24, { parent: s })
    k.box(3.8, 0.1, 0.5, M.wood, 0, 0.95, 1.4, { parent: s })
    k.box(0.1, 1.4, 0.1, M.iron, 0.6, 1.0, 1.29, { parent: s, rz: 90 })
  }
  // лабазы в глубине, арка рынка
  const lab = k.texN(nightFac('b1', '#8a7e6a', 2, 7, 0.05), 1, 1, { rough: 0.95 })
  k.box(34, 7, 6, lab, 0, 0, -17, { parent: g })
  k.box(34.4, 0.12, 6.4, M.roof, 0, 7, -17, { parent: g })
  for (const x of [-2.4, 2.4]) k.box(0.6, 4.6, 0.6, M.white, x, 0, -10.5, { parent: g })
  board(
    k,
    canvasTex('smo-rynok', 512, 96, (ctx, w, h) => {
      ctx.fillStyle = '#2a2420'
      ctx.fillRect(0, 0, w, h)
      fit(ctx, 'СМОЛЕНСКИЙ РЫНОК', w / 2, h / 2 + 2, 54, w - 30, { color: '#e8d8a8', font: SERIF })
    }),
    5.0,
    0.8,
    0,
    5.2,
    -10.3,
    { parent: g },
  )
  // брошенные ящики, бочка
  for (const [x, z] of [[-6, -4], [-5.4, -3.6], [9, -5]] as const) k.box(0.6, 0.45, 0.45, M.wood, x, 0, z, { parent: g, ry: x * 13 })
  k.cyl(0.35, 0.32, 0.9, M.woodD, 4, 0, -4.8, { parent: g, seg: 12 })
  k.bake(g)
  // баранки на мостовой (появляются по мере «сева») и корзина
  const ring = new THREE.TorusGeometry(0.065, 0.026, 6, 12)
  const bagels = new THREE.InstancedMesh(ring, k.mat('#c8964a', { rough: 0.7 }), 90)
  const m = new THREE.Matrix4()
  const q = new THREE.Quaternion()
  const rnd = k.rnd
  for (let i = 0; i < 90; i++) {
    q.setFromEuler(new THREE.Euler(-Math.PI / 2 + (rnd() - 0.5) * 0.4, 0, rnd() * 6))
    m.compose(new THREE.Vector3(XB - 5 + rnd() * 10, 0.03, -2.2 + rnd() * 3.6), q, new THREE.Vector3(1, 1, 1))
    bagels.setMatrixAt(i, m)
  }
  // границы — по всем девяноста (иначе при count = 0 сфера пустая и баранки отсекаются навсегда)
  bagels.computeBoundingSphere()
  bagels.count = 0
  bagels.castShadow = true
  k.root.add(bagels)
  const basket = k.group()
  k.cyl(0.22, 0.16, 0.2, k.mat('#8a6a3a', { rough: 0.9 }), 0, -0.24, 0, { parent: basket, seg: 12 })
  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.012, 5, 16, Math.PI), k.mat('#6a4a2a', { rough: 0.9 }))
  handle.position.y = -0.04
  basket.add(handle)
  for (let i = 0; i < 10; i++) {
    const b = new THREE.Mesh(ring, k.mat('#c8964a', { rough: 0.7 }))
    b.position.set(Math.cos(i) * 0.1, -0.04 + (i % 3) * 0.02, Math.sin(i * 1.3) * 0.08)
    b.rotation.set(-Math.PI / 2 + (i % 2) * 0.4, 0, i)
    basket.add(b)
  }
  return { bagels, basket }
}

// ───────────── люди ─────────────

const STAND: Pose = { sit: false, lean: 0, twist: 0, bow: 0, head: [0, 0, 0], armL: ARMS.down, armR: ARMS.down }

function people(k: Kit, views: Record<string, View3D>, P: { pince: THREE.Group; bagels: THREE.InstancedMesh; basket: THREE.Group }): void {
  // до удара — в пенсне; после — без
  const ippP = doll(k, IPPOLIT_BALD_HAT, PA.x + 0.4, PA.z, { ...STAND })
  const ipp = doll(k, IPP_NOPINCE, PA.x + 0.4, PA.z, { ...STAND })
  const liza = doll(k, LIZA_CAP, PA.x - 0.2, PA.z, { ...STAND })
  for (const d of [ippP, ipp, liza]) d.root.position.y = 0.0
  k.talker('ipp', ippP)
  k.talker('ipp', ipp)
  k.talker('liza', liza)
  // старушка с баранками; лихач
  const babka = doll(k, STARUSHKA, XB - 3.2, 0.2, { ...STAND, turn: 60, bow: 14, armL: [40, -10, 60, -20], armR: [50, 10, 70, -30], head: [0, 8, 0] })
  babka.armR.c.add(P.basket)
  P.basket.position.set(0, -0.05, 0.08)
  const C = cab(k, CAB_AT.x, CAB_AT.z, 0, { horse: CAB_HORSE_GREY, duga: '#c8321f' })
  const lih = doll(k, LIHACH, C.box[0], C.box[2], { sit: true, seat: C.boxY, turn: 70, armL: [40, -6, 50, -10], armR: [60, 10, 40, -10], head: [-30, 4, 0] }, { parent: C.root })
  k.talker('lihach', lih)
  const ippCab = doll(k, IPP_NOPINCE, C.seatNear[0], C.seatNear[2], { sit: true, seat: C.seatY, turn: 90, armL: [60, -30, 40, 0], armR: [120, 20, 40, 0], head: [-30, -10, 0] }, { parent: C.root })

  let pair = ''
  let ippM = ''
  let sowT = 0
  let cabGo = false
  let cabT = 0
  let punchAt = -10
  let clock = 0
  k.fx('punch', 0.6, (p) => {
    if (p < 0.05) punchAt = clock
  })
  k.fx('crunch', 0.5, () => {})
  const setPair = (p: string) => {
    pair = p
    const before = p === 'grab' || p === 'punch'
    ippP.root.visible = before
    ipp.root.visible = !before && !!p
    liza.root.visible = ['grab', 'punch', 'blind', 'run'].includes(p)
    if (p === 'grab') {
      ippP.place(PA.x + 0.35, PA.z, -100).set({ ...STAND, turn: -100, bow: 18, lean: -10, armL: [80, -40, 40, 0], armR: [80, 30, 50, -20], head: [0, 10, 0] })
      liza.place(PA.x - 0.25, PA.z + 0.05, 80).set({ ...STAND, turn: 80, lean: -12, armL: [60, -20, 100, -40], armR: [70, 20, 80, -40], head: [-20, -10, 0] })
    } else if (p === 'punch') {
      ippP.place(PA.x + 0.4, PA.z, -100).set({ ...STAND, turn: -100, bow: -6, lean: 8, armL: [30, -40, 30, 0], armR: [30, 40, 30, 0], head: [0, -20, 0] })
      liza.place(PA.x - 0.3, PA.z + 0.05, 80).set({ ...STAND, turn: 80, armL: [20, -10, 40, 0], armR: [90, -6, 10, 0], head: [0, -6, 0] })
    } else if (p === 'blind') {
      ipp.place(PA.x + 0.45, PA.z + 0.05, -110).set({ ...STAND, turn: -110, bow: 10, armL: [110, -10, 130, -40], armR: [40, 30, 40, 0], head: [0, 14, 0] })
      liza.place(PA.x - 0.4, PA.z + 0.1, 100).set({ ...STAND, turn: 100, armL: [80, -20, 120, -40], armR: [80, 20, 120, -40], head: [0, 18, 0] })
    } else if (p === 'run') {
      ipp.place(PA.x + 0.45, PA.z + 0.05, -110).set({ ...STAND, turn: -110, bow: 10, armL: [110, -10, 130, -40], armR: [40, 30, 40, 0], head: [0, 14, 0] })
      liza.place(PA.x - 0.4, PA.z + 0.1, -90).set({ ...STAND, turn: -90, bow: 10, armL: [110, -10, 140, -40], armR: [110, 10, 140, -40], head: [0, 20, 0] })
      void liza.walkTo(XA - 14, PA.z + 0.4, 2.4)
    } else if (p === 'trot') {
      ipp.place(PA.x + 0.6, PA.z + 0.1, 90).set({ ...STAND, turn: 90, bow: 12, armL: [150, 10, 30, 0], armR: [30, 20, 40, 0], head: [0, -10, 0] })
      void ipp.walkTo(XA + 9, PA.z + 0.2, 1.1)
    }
  }
  k.flagHooks.push((f: Flags) => {
    const p = f.pair ?? ''
    const m = f.ipp ?? ''
    if (p !== pair) setPair(p)
    if (m !== ippM) {
      ippM = m
      if (m === 'cry') {
        ipp.root.visible = true
        ipp.place(XB - 2.4, 0.4, -110).set({ ...STAND, turn: -110, bow: 20, armL: [110, -10, 130, -40], armR: [40, -10, 40, -20], head: [0, 24, 0] })
      } else if (m === 'sow') {
        ipp.root.visible = true
        ipp.place(XB - 4, -0.6, 90).set({ ...STAND, turn: 90 })
        sowT = 0
      } else if (m === 'lihach') {
        ipp.root.visible = true
        ipp.place(CAB_AT.x + 0.4, CAB_AT.z + 1.0, 130).set({ ...STAND, turn: 130, bow: 8, armL: [60, -20, 80, -30], armR: [110, 30, 60, -20], head: [-20, -6, 0] })
      } else if (m === 'ride') {
        ipp.root.visible = false
      }
    }
    if (!p && !m) ipp.root.visible = false
    babka.root.visible = f.babka === '1'
    // корзина — у старушки или уже у него
    if (m === 'cry' && f.babka !== '1') ipp.armR.c.add(P.basket)
    else if (f.babka === '1') babka.armR.c.add(P.basket)
    else if (m === 'sow' || m === 'lihach') ipp.armL.c.add(P.basket)
    P.basket.visible = f.babka === '1' || m === 'cry' || m === 'sow'
    P.pince.visible = f.pince === 'crush'
    C.root.visible = !!f.lihach
    ippCab.root.visible = m === 'ride'
    const go = f.lihach === 'go'
    if (go && !cabGo) cabT = 0
    cabGo = go
    if (!go) C.root.position.x = CAB_AT.x
    if (m === 'sow') P.bagels.count = Math.max(P.bagels.count, 10)
    if (!m && p) P.bagels.count = 0
  })

  const wp = new THREE.Vector3()
  k.anim((t, dt) => {
    clock = t
    // удар: голова откидывается
    const pg = t - punchAt
    if (pair === 'punch' && pg >= 0 && pg < 0.6) ippP.v.headX = -20 - Math.sin((pg / 0.6) * Math.PI) * 20
    // «как сеятель бросает семена»: ходит взад и вперёд, правая рука широко забрасывает
    if (ippM === 'sow') {
      sowT += dt
      const ph = (sowT * 0.12) % 2
      const dir = ph < 1 ? 1 : -1
      const q = ph < 1 ? ph : ph - 1
      ipp.root.position.x = XB - 4 + (dir > 0 ? q : 1 - q) * 8
      ipp.v.turn = dir > 0 ? 90 : -90
      const st = Math.sin(sowT * 6)
      ipp.v.legL0 = st * 18
      ipp.v.legR0 = -st * 18
      ipp.v.armR0 = 60 + Math.max(0, Math.sin(sowT * 3)) * 70
      ipp.v.armR1 = 20 + Math.sin(sowT * 3) * 30
      P.bagels.count = Math.min(90, 10 + Math.floor(sowT * 2.5))
    }
    if (ippM === 'cry') ipp.v.headX = 24 + Math.sin(t * 6) * 3
    // лихач укатывает: трогает, разгоняется до лёгкой рыси; камера (вид lihach) едет следом
    if (cabGo) {
      cabT += dt
      const u = Math.max(0, cabT - 0.8)
      const d = Math.min(40, u < 2 ? 0.35 * u * u : 1.4 + (u - 2) * 1.4)
      C.root.position.x = CAB_AT.x + d
      rollCab(C, d, cabT > 0.8 ? 1 : 0)
    } else rollCab(C, 0, 0)
    // кадры говорящих — за куклами
    const vis = ippP.root.visible ? ippP : ippM === 'ride' ? ippCab : ipp
    vis.root.getWorldPosition(wp)
    views.ipp = { at: [wp.x, wp.y + 1.45, wp.z], w: 2.2, h: 1.9, pitch: 4 }
    liza.root.getWorldPosition(wp)
    views.liza = { at: [wp.x, 1.35, wp.z], w: 2.0, h: 1.7, pitch: 4 }
    if (pair === 'run') views.run = { at: [wp.x - 1.5, 1.3, wp.z], w: 6.5, h: 3.6, pitch: 4 }
    views.lihach = { at: [Math.min(C.root.position.x + 0.2, XB + 14), 1.6, CAB_AT.z + 0.4], w: 5.2, h: 3.4, pitch: 5 }
  })
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  night: {
    sky: ['#05080e', '#0e1622', '#1c2630'],
    sun: { dir: [-0.4, 0.6, 0.7], color: '#9ab0c8', power: 0.7 },
    hemi: { sky: '#3a4a60', ground: '#141210', power: 1.25 },
    fog: { color: '#0c1218', density: 0.008 },
    exposure: 1.9,
    sat: 0.4,
    disc: { pos: [60, 70, -220], r: 5, color: '#e6eef2', glow: 0.35 },
    stars: 0.55,
    lit: true,
    ink: '#06080a',
    paper: '#e2d4bc',
    vignette: 0.68,
  },
}

export const smolensky3d: Scene3D = {
  id: 'smolensky',
  title: 'Серебряный переулок',
  fov: 30,
  shadow: { center: [XA, 1, -1], size: 14 },
  cast: [IPPOLIT_BALD_HAT, IPP_NOPINCE, LIZA_CAP, STARUSHKA, LIHACH],
  beasts: [CAB_HORSE_GREY],
  defaultTime: 'night',
  times,
  liveViews: true,
  build(k) {
    const M = mats(k)
    const pince = partA(k, M)
    const b = partB(k, M)
    people(k, smolensky3d.views, { pince, bagels: b.bagels, basket: b.basket })
    gasLamp(k, M, XA + 2.6, 0.15, -1.6)
    gasLamp(k, M, XB + 1, 0, -6.5)
    gasLamp(k, M, XB + 8.6, 0, -0.4)
    point(k, [XA + 2.6, 3.6, -1.4], '#ffc878', 5, 12, 1.4)
    point(k, [XB + 1, 3.6, -5.6], '#ffc878', 6, 16, 1.2)
    point(k, [XB + 8.6, 3.6, -0.2], '#ffc878', 4, 10, 1.3)
    point(k, [XA, 4, 6], '#8aa0c0', 1.2, 20, 1.0)
    point(k, [XB, 4, 6], '#8aa0c0', 1.2, 20, 1.0)
    cameraRig(k, times, { refDist: 16, refZ: 1, shadowCenter: [XA, 1, -1], follow: true, followZ: -1 })
  },
  views: {
    wide: { at: [XA - 0.5, 2.2, -1.4], w: 12, h: 7, pitch: 6 },
    lane: { at: [XA - 0.5, 2.2, -1.4], w: 12, h: 7, pitch: 6 },
    sign: { at: [XA + 1.45, 3.1, -1.8], w: 1.6, h: 1.2, pitch: 2 },
    pair: { at: [PA.x, 1.35, PA.z], w: 2.6, h: 2.0, pitch: 5 },
    pince: { at: [PA.x + 0.4, 0.12, PA.z + 0.4], w: 0.8, h: 0.6, yaw: 10, pitch: 40 },
    run: { at: [PA.x - 3, 1.3, PA.z], w: 7, h: 3.8, pitch: 4 },
    babka: { at: [XB - 2.8, 1.25, 0.3], w: 2.8, h: 2.1, pitch: 5 },
    baranki: { at: [XB - 3.0, 0.85, 0.55], w: 1.0, h: 0.8, yaw: 20, pitch: 48 },
    rynok: { at: [XB, 1.8, -1.6], w: 11, h: 6.2, pitch: 12 },
    lihach: { at: [CAB_AT.x + 0.2, 1.6, CAB_AT.z + 0.4], w: 5.2, h: 3.4, pitch: 5 },
    ipp: { at: [PA.x + 0.4, 1.45, PA.z], w: 2.2, h: 1.9, pitch: 4 },
    liza: { at: [PA.x - 0.2, 1.35, PA.z], w: 2.0, h: 1.7, pitch: 4 },
  },
  hotspots: {
    baranki: [XB - 3.0, 0.95, 0.5],
    pince: [PA.x + 0.35, 0.18, PA.z + 0.35],
    sign: [XA + 1.45, 3.1, -1.97],
  },
}
