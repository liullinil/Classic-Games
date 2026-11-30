// Московский автобус двадцатых годов — «карета» на шасси с капотом (глава XXIII: «Ипполит Матвеевич пересек город
// на автобусе № 6. Трясясь на кожаной скамеечке и взлетая под самый лаковый потолок кареты…»). Им пользуются
// сцены bus (салон в разрезе, город за окнами) и iznur (автобус подходит к остановке у Красных ворот).
//
// Оси детали: автобус едет в +X (капот — в +X), начало координат — на земле посередине между осями; правый борт
// (с входом на задней площадке) — +Z, ближний к зрителю. Кузов: тёмно-красный низ, кремовый пояс окон, чёрная
// крыша; на крыше над кабиной и сзади — круглые маршрутные знаки «6». Салон: продольные кожаные скамьи вдоль
// бортов (на ближней сидят лицом к −Z, на дальней — лицом к зрителю), лакированный деревянный потолок с гнутыми
// рёбрами, поручни с ремнями; кабина шофёра за перегородкой с окошком.
//
// body — подрессоренный кузов (сцена его трясёт); wheels — колёса (rollBus крутит их по пройденному пути);
// near — ближний борт, его стёкла и спинка ближней скамьи: спрятать — салон в разрезе (busCut).

import * as THREE from 'three'
import type { Kit, V3 } from '../../../../src/stage3d/kit'
import { canvasTex, planks, speckle, stains } from '../../../../src/stage3d/textures'
import { rect, rod, soft, type P2 } from './shapes'

const SANS = "'Oswald Variable', 'Oswald', 'Arial Narrow', sans-serif"

/** Размеры (м). Салон — от задней площадки до перегородки кабины. */
export const BUS = {
  /** Пол салона над землёй; потолок салона (низ лакового свода посередине). */
  floor: 0.84,
  ceil: 0.84 + 1.98,
  /** Борта (наружные плоскости), толщина борта. */
  half: 1.1,
  wall: 0.05,
  /** Салон по X: задняя стенка, перегородка кабины. */
  x0: -3.55,
  x1: 1.3,
  /** Кабина и капот. */
  cab1: 2.25,
  nose: 3.55,
  /** Задняя площадка (вход справа, +Z) — от x0 назад. */
  rear: -3.95,
  /** Оси колёс. */
  axleR: -2.0,
  axleF: 2.55,
  /** Скамьи: высота сиденья над полом, глубина; середина сиденья от оси по Z. */
  seatH: 0.44,
  seatD: 0.42,
  benchZ: 0.78,
  /** Окна салона: низ и верх над полом. */
  win0: 0.98,
  win1: 1.66,
}
/** Сиденье скамьи — высота над землёй (для посадки куклы: seat). */
export const BUS_SEAT = BUS.floor + BUS.seatH
/** Середины окон салона по X (по пять на борт). */
export const BUS_WINS = [-3.0, -2.06, -1.12, -0.18, 0.76]
const WIN_W = 0.8
/** Боковые окна кабины шофёра. */
const CAB_WIN = { x0: 1.45, w: 0.68 }

export interface Bus {
  root: THREE.Group
  /** Кузов на рессорах — его трясёт сцена (позиция и наклон). */
  body: THREE.Group
  wheels: { g: THREE.Object3D; r: number }[]
  /** Ближний борт, его стёкла, ближняя спинка: прятать для салона в разрезе. */
  near: THREE.Object3D[]
  /** Свет в салоне (лампочки под потолком) — сцена может зажечь. */
  lamps: THREE.Mesh[]
}

// ───────────── фактуры ─────────────

/** Маршрутный знак: красный круг, белая кайма, белая цифра «6». */
function routeTex(): THREE.CanvasTexture {
  return canvasTex('bus-route-6', 128, 128, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h)
    ctx.fillStyle = '#efe8d8'
    ctx.beginPath()
    ctx.arc(w / 2, h / 2, w / 2 - 1, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#c8321f'
    ctx.beginPath()
    ctx.arc(w / 2, h / 2, w / 2 - 9, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#f6f0e2'
    ctx.font = `700 92px ${SANS}`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText('6', w / 2, h / 2 + 5)
  })
}

/** Надпись по поясу борта: «АВТОБУС», по краям — тонкие красные линейки. */
function beltTex(): THREE.CanvasTexture {
  return canvasTex('bus-belt', 512, 48, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#e2d6b6'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#8e2a20'
    ctx.fillRect(0, 4, w, 3)
    ctx.fillRect(0, h - 7, w, 3)
    ctx.fillStyle = '#2a201a'
    ctx.font = `600 26px ${SANS}`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    const t = 'А В Т О Б У С'
    ctx.fillText(t, w / 2, h / 2 + 1)
    stains(ctx, w, h, rnd, 6, 0.12, 0.4)
  })
}

/** Кожа скамеек: тёмно-вишнёвая, простёганная, с пуговками и потёртостями. */
function leatherTex(): THREE.CanvasTexture {
  return canvasTex('bus-leather', 256, 128, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#5c2a20'
    ctx.fillRect(0, 0, w, h)
    const s = 32
    for (let y = 0; y <= h; y += s)
      for (let x = (y / s) % 2 ? s / 2 : 0; x <= w; x += s) {
        const g = ctx.createRadialGradient(x, y, 1, x, y, s * 0.7)
        g.addColorStop(0, 'rgba(20,6,4,0.55)')
        g.addColorStop(0.3, 'rgba(20,6,4,0.12)')
        g.addColorStop(1, 'rgba(255,220,200,0.08)')
        ctx.fillStyle = g
        ctx.fillRect(x - s, y - s, s * 2, s * 2)
        ctx.fillStyle = '#2a120c'
        ctx.beginPath()
        ctx.arc(x, y, 2.4, 0, Math.PI * 2)
        ctx.fill()
      }
    // вытертые до блеска места
    for (let i = 0; i < 8; i++) {
      const x = rnd() * w
      const y = rnd() * h
      const g = ctx.createRadialGradient(x, y, 0, x, y, 30)
      g.addColorStop(0, 'rgba(230,170,140,0.22)')
      g.addColorStop(1, 'rgba(230,170,140,0)')
      ctx.fillStyle = g
      ctx.fillRect(x - 30, y - 30, 60, 60)
    }
    speckle(ctx, w, h, rnd, 900, 0.1)
  })
}

// ───────────── материалы ─────────────

interface BusMats {
  red: THREE.Material
  cream: THREE.Material
  black: THREE.Material
  roof: THREE.Material
  lacquer: THREE.Material
  rib: THREE.Material
  leather: THREE.Material
  wood: THREE.Material
  floor: THREE.Material
  brass: THREE.Material
  iron: THREE.Material
  tyre: THREE.Material
  glass: THREE.Material
  lamp: THREE.Material
  belt: THREE.Material
  route: THREE.Material
}

const cache = new WeakMap<Kit, BusMats>()

function mats(k: Kit): BusMats {
  let m = cache.get(k)
  if (m) return m
  const lac = planks('#b07a40', { dir: 'v', n: 14, worn: 0.25, key: 'bus-lacquer' })
  lac.wrapS = lac.wrapT = THREE.RepeatWrapping
  lac.repeat.set(1, 3)
  const fl = planks('#5a4634', { dir: 'h', n: 10, worn: 0.8, key: 'bus-floor' })
  fl.wrapS = fl.wrapT = THREE.RepeatWrapping
  fl.repeat.set(3, 1)
  const lt = leatherTex()
  lt.wrapS = lt.wrapT = THREE.RepeatWrapping
  lt.repeat.set(4, 1)
  m = {
    red: k.mat('#7e2620', { rough: 0.32, metal: 0.1 }),
    cream: k.mat('#dccfae', { rough: 0.4 }),
    black: k.mat('#1c1a1a', { rough: 0.45 }),
    roof: k.mat('#2e2c2a', { rough: 0.7 }),
    lacquer: k.mat('#ffe2b8', { map: lac, rough: 0.3, side: THREE.BackSide, emissive: '#2a1a0c', emissiveIntensity: 0.5 }),
    rib: k.mat('#5a341a', { rough: 0.25, side: THREE.DoubleSide }),
    leather: k.mat('#ffffff', { map: lt, rough: 0.42 }),
    wood: k.mat('#7a5634', { rough: 0.32 }),
    floor: k.mat('#ffffff', { map: fl, rough: 0.85 }),
    brass: k.mat('#c9a24a', { rough: 0.3, metal: 0.85 }),
    iron: k.mat('#2a2826', { rough: 0.5, metal: 0.5 }),
    tyre: k.mat('#151312', { rough: 0.85 }),
    glass: new THREE.MeshStandardMaterial({ color: '#2a3438', roughness: 0.08, metalness: 0.4, transparent: true, opacity: 0.28, depthWrite: false }),
    lamp: k.glow('#fff0c8'),
    belt: k.mat('#ffffff', { map: beltTex(), rough: 0.45 }),
    route: new THREE.MeshStandardMaterial({ map: routeTex(), transparent: true, alphaTest: 0.4, roughness: 0.4 }),
  }
  cache.set(k, m)
  return m
}

// ───────────── сборка ─────────────

/** Колесо: литая резина, диск со спицами-«звездой», ступица. */
function wheel(k: Kit, M: BusMats, parent: THREE.Object3D, x: number, z: number, r: number, twin: boolean): THREE.Group {
  const w = k.group(x, r, z, { parent })
  const tyreGeo = new THREE.TorusGeometry(r - 0.06, 0.07, 8, 26)
  const n = twin ? 2 : 1
  for (let i = 0; i < n; i++) {
    const t = new THREE.Mesh(tyreGeo, M.tyre)
    t.position.z = (i - (n - 1) / 2) * 0.16 * Math.sign(z)
    t.castShadow = true
    w.add(t)
  }
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(r - 0.1, r - 0.1, 0.05, 20), M.red)
  disc.rotation.x = Math.PI / 2
  disc.position.z = Math.sign(z) * (twin ? 0.1 : 0.03)
  w.add(disc)
  for (let i = 0; i < 6; i++) {
    const sp = new THREE.Mesh(new THREE.BoxGeometry(0.05, r * 1.6, 0.03), M.iron)
    sp.rotation.z = (i / 6) * Math.PI
    sp.position.z = disc.position.z + Math.sign(z) * 0.03
    w.add(sp)
  }
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 0.12, 12), M.brass)
  hub.rotation.x = Math.PI / 2
  hub.position.z = disc.position.z + Math.sign(z) * 0.06
  w.add(hub)
  return w
}

/** Гнутая полоса свода: дуга в плоскости YZ радиуса R вокруг оси X (центр — на высоте cy). */
function vault(R: number, len: number, half: number, seg = 18): THREE.CylinderGeometry {
  const a = Math.asin(Math.min(0.999, half / R))
  const g = new THREE.CylinderGeometry(R, R, len, seg, 1, true, Math.PI / 2 - a, 2 * a)
  g.rotateZ(Math.PI / 2)
  return g
}

/**
 * Собрать автобус. x, z — середина на земле; ry — поворот (градусы; 0 — едет в +X).
 * cut — сразу показать салон в разрезе (без ближнего борта).
 */
export function bus(k: Kit, o: { parent?: THREE.Object3D; x?: number; z?: number; ry?: number; cut?: boolean } = {}): Bus {
  const M = mats(k)
  const root = k.group(o.x ?? 0, 0, o.z ?? 0, { parent: o.parent, ry: o.ry })
  const body = k.group(0, 0, 0, { parent: root })
  const H = BUS.half
  const F = BUS.floor
  const near: THREE.Object3D[] = []

  // колёса и мосты (вне кузова — не трясутся вместе с ним)
  const wheels: Bus['wheels'] = []
  for (const s of [-1, 1]) {
    wheels.push({ g: wheel(k, M, root, BUS.axleR, s * (H - 0.18), 0.5, true), r: 0.5 })
    wheels.push({ g: wheel(k, M, root, BUS.axleF, s * (H - 0.12), 0.46, false), r: 0.46 })
  }
  k.box(0.12, 0.12, H * 2 - 0.3, M.iron, BUS.axleR, 0.44, 0, { parent: root })
  k.box(0.1, 0.1, H * 2 - 0.3, M.iron, BUS.axleF, 0.4, 0, { parent: root })

  // рама, пол салона, подножка
  const chassis = k.group(0, 0, 0, { parent: body })
  for (const s of [-1, 1]) k.box(BUS.nose - BUS.rear - 0.2, 0.16, 0.1, M.iron, (BUS.nose + BUS.rear) / 2 - 0.1, 0.6, s * 0.62, { parent: chassis })
  k.box(BUS.cab1 - BUS.rear, 0.08, H * 2 - 0.04, M.black, (BUS.cab1 + BUS.rear) / 2, F - 0.12, 0, { parent: chassis })
  // крылья над колёсами
  const fender = (x: number, z: number, r: number) => {
    const f = new THREE.Mesh(new THREE.CylinderGeometry(r + 0.1, r + 0.1, 0.26, 16, 1, true, Math.PI / 2, Math.PI), M.black)
    f.material = k.mat('#1c1a1a', { rough: 0.45, side: THREE.DoubleSide })
    f.rotation.x = Math.PI / 2
    f.position.set(x, r, z)
    f.castShadow = true
    chassis.add(f)
  }
  for (const s of [-1, 1]) {
    fender(BUS.axleF, s * (H - 0.12), 0.46)
    k.box(0.9, 0.04, 0.3, M.black, BUS.axleF - 0.95, 0.55, s * (H - 0.1), { parent: chassis })
  }
  // подножка задней площадки (вход справа)
  k.box(0.7, 0.05, 0.32, M.iron, -3.55, 0.42, H - 0.12, { parent: chassis })
  k.bake(chassis)

  // ── салон: борта с окнами ──
  const shell = k.group(0, 0, 0, { parent: body })
  const winHoles: P2[][] = [...BUS_WINS.map((x) => rect(x - WIN_W / 2, F + BUS.win0, WIN_W, BUS.win1 - BUS.win0)), rect(CAB_WIN.x0, F + 0.95, CAB_WIN.w, 0.62)]
  const sideLen = BUS.cab1 - BUS.x0
  const roofY = BUS.ceil + 0.1
  const sidePanel = (z: number, holes: P2[][], parent: THREE.Object3D) =>
    k.extrude(rect(BUS.x0, F - 0.2, sideLen, roofY - (F - 0.2)), BUS.wall, M.red, 0, 0, z, { holes, parent })
  // ближний борт: вход — проём на задней площадке
  const nearG = k.group(0, 0, 0, { parent: body })
  sidePanel(H, winHoles, nearG)
  const farG = k.group(0, 0, 0, { parent: shell })
  sidePanel(-H + BUS.wall, winHoles, farG)
  // изнутри борта обшиты лакированным деревом (окна — те же проёмы)
  const lining = (z: number, g: THREE.Object3D) => k.extrude(rect(BUS.x0 + 0.05, F - 0.04, BUS.x1 - BUS.x0 - 0.06, BUS.ceil - F - 0.02), 0.012, M.wood, 0, 0, z, { holes: winHoles.slice(0, BUS_WINS.length), parent: g, cast: false })
  lining(H - BUS.wall - 0.006, nearG)
  lining(-H + BUS.wall + 0.018, farG)
  const cabLining = (z: number, g: THREE.Object3D) => k.extrude(rect(BUS.x1 + 0.06, F - 0.04, BUS.cab1 - BUS.x1 - 0.08, BUS.ceil - F + 0.2), 0.012, M.wood, 0, 0, z, { holes: [rect(CAB_WIN.x0, F + 0.95, CAB_WIN.w, 0.62)], parent: g, cast: false })
  cabLining(H - BUS.wall - 0.006, nearG)
  cabLining(-H + BUS.wall + 0.018, farG)
  // кремовый пояс окон и надпись — поверх борта (на 4 мм)
  const beltY = F + BUS.win1 + 0.04
  for (const [z, g] of [
    [H + 0.004, nearG],
    [-H - 0.004, farG],
  ] as const) {
    const b = k.plane(sideLen - 0.1, 0.17, M.belt, (BUS.x0 + BUS.cab1) / 2, beltY + 0.085, z, { parent: g, ry: z < 0 ? 180 : 0 })
    b.castShadow = false
    // кремовые филёнки под окнами
    k.box(sideLen - 0.2, 0.06, 0.012, M.cream, (BUS.x0 + BUS.cab1) / 2, F + BUS.win0 - 0.1, z + Math.sign(z) * 0.002, { parent: g, cast: false })
  }
  // задняя стенка (с окошком) и перегородка кабины (с окошком)
  k.extrude(rect(-H, F - 0.2, H * 2, roofY - F + 0.2), BUS.wall, M.red, BUS.x0, 0, 0, { ry: -90, parent: shell, holes: [rect(-0.5, F + BUS.win0, 1.0, 0.58)] })
  k.extrude(rect(-H + 0.06, F, H * 2 - 0.12, BUS.ceil - F), 0.04, M.wood, BUS.x1, 0, 0, { ry: -90, parent: shell, holes: [rect(-0.7, F + 1.0, 0.9, 0.5)] })
  // кабина: передок с ветровым стеклом, крыша кабины
  k.extrude(rect(-H, F - 0.2, H * 2, BUS.ceil - F + 0.3), BUS.wall, M.red, BUS.cab1, 0, 0, { ry: -90, parent: shell, holes: [rect(-0.95, F + 0.95, 1.9, 0.62)] })
  k.plane(1.9, 0.62, M.glass, BUS.cab1 - 0.02, F + 0.95 + 0.31, 0, { parent: shell, ry: 90 })
  // окна задней стенки и перегородки, окна бортов — стёкла
  k.plane(1.0, 0.58, M.glass, BUS.x0 - 0.02, F + BUS.win0 + 0.29, 0, { parent: shell, ry: 90 })
  for (const x of BUS_WINS) {
    k.plane(WIN_W, BUS.win1 - BUS.win0, M.glass, x, F + (BUS.win0 + BUS.win1) / 2, -H + BUS.wall / 2, { parent: farG })
    k.plane(WIN_W, BUS.win1 - BUS.win0, M.glass, x, F + (BUS.win0 + BUS.win1) / 2, H - BUS.wall / 2, { parent: nearG })
  }
  for (const [z, g] of [
    [-H + BUS.wall / 2, farG],
    [H - BUS.wall / 2, nearG],
  ] as const)
    k.plane(CAB_WIN.w, 0.62, M.glass, CAB_WIN.x0 + CAB_WIN.w / 2, F + 0.95 + 0.31, z, { parent: g })
  // переплёты окон: верхняя форточка
  for (const z of [H - 0.02, -H + 0.02])
    for (const x of BUS_WINS) k.box(WIN_W, 0.035, 0.03, M.wood, x, F + BUS.win1 - 0.2, z, { parent: z > 0 ? nearG : farG, cast: false })

  // ── крыша: наружный свод и лаковый потолок с рёбрами ──
  const crown = 0.22
  const R = (H * H + crown * crown) / (2 * crown)
  const roofLen = BUS.cab1 - BUS.rear + 0.15
  const roofX = (BUS.cab1 + BUS.rear) / 2 + 0.05
  const outer = new THREE.Mesh(vault(R, roofLen, H + 0.04, 20), M.roof)
  outer.position.set(roofX, roofY + crown - R, 0)
  outer.castShadow = true
  outer.receiveShadow = true
  body.add(outer)
  const lacLen = BUS.x1 - BUS.x0 - 0.02
  const lac = new THREE.Mesh(vault(R - 0.05, lacLen, H - 0.04, 20), M.lacquer)
  lac.position.set((BUS.x0 + BUS.x1) / 2, roofY + crown - R - 0.06, 0)
  lac.receiveShadow = true
  body.add(lac)
  const ribs = k.group(0, 0, 0, { parent: body })
  for (let x = BUS.x0 + 0.35; x < BUS.x1 - 0.1; x += 0.6) {
    const r = new THREE.Mesh(vault(R - 0.075, 0.05, H - 0.05, 16), M.rib)
    r.position.set(x, roofY + crown - R - 0.06, 0)
    ribs.add(r)
  }
  // карнизы свода вдоль бортов, торцы крыши
  for (const s of [-1, 1]) k.box(roofLen, 0.07, 0.08, M.black, roofX, roofY - 0.03, s * (H + 0.01), { parent: s > 0 ? nearG : shell })
  // плафоны-лампочки
  const lamps: THREE.Mesh[] = []
  const lacTop = roofY + crown - 0.11
  for (const x of [-2.4, -0.6]) {
    lamps.push(k.ball(0.06, M.lamp, x, lacTop - 0.07, 0, { parent: body, cast: false, seg: 10, scale: [1, 0.6, 1] }))
    k.cyl(0.07, 0.07, 0.03, M.brass, x, lacTop - 0.045, 0, { parent: body, cast: false })
  }
  // поручни вдоль потолка с ремнями
  const strapM = k.mat('#3a2418', { rough: 0.7 })
  for (const s of [-1, 1]) {
    rod(k, [BUS.x0 + 0.2, BUS.ceil - 0.12, s * 0.42], [BUS.x1 - 0.15, BUS.ceil - 0.12, s * 0.42], 0.014, M.brass, body, 8)
    for (let x = BUS.x0 + 0.5; x < BUS.x1 - 0.2; x += 0.55) {
      k.box(0.03, 0.2, 0.012, strapM, x, BUS.ceil - 0.32, s * 0.42, { parent: body, cast: false })
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.008, 5, 12), M.brass)
      ring.position.set(x, BUS.ceil - 0.37, s * 0.42)
      body.add(ring)
    }
  }
  // пол салона
  k.box(BUS.x1 - BUS.x0, 0.02, H * 2 - 0.1, M.floor, (BUS.x0 + BUS.x1) / 2, F - 0.04, 0, { parent: shell, cast: false })

  // ── скамьи: сиденья и спинки, обитые кожей ──
  const benchLen = BUS.x1 - BUS.x0 - 0.5
  const benchX = (BUS.x0 + BUS.x1) / 2 + 0.05
  const benchG = k.group(0, 0, 0, { parent: body })
  for (const s of [-1, 1]) {
    const zc = s * (H - BUS.wall - BUS.seatD / 2 - 0.02)
    k.box(benchLen, BUS.seatH - 0.1, BUS.seatD - 0.06, M.wood, benchX, F, zc, { parent: benchG })
    soft(k, benchLen, 0.12, BUS.seatD, 0.04, M.leather, benchX, F + BUS.seatH - 0.12, zc, benchG)
  }
  k.bake(benchG)
  for (const s of [-1, 1]) {
    const back = k.box(benchLen, 0.44, 0.07, M.leather, benchX, F + BUS.seatH + 0.02, s * (H - BUS.wall - 0.05), { parent: s > 0 ? nearG : shell })
    back.rotation.x = s * 0.1
  }
  // задняя площадка: поручень у входа, ящик для билетов
  rod(k, [BUS.x0 - 0.02, F, H - 0.05], [BUS.x0 - 0.02, F + 1.8, H - 0.05], 0.018, M.brass, nearG, 8)
  k.box(0.4, 0.02, H * 2 - 0.06, M.floor, BUS.x0 - 0.2, F - 0.04, 0, { parent: shell, cast: false })
  rod(k, [BUS.rear + 0.04, F + 0.95, -H + 0.08], [BUS.rear + 0.04, F + 0.95, H - 0.4], 0.016, M.brass, shell, 8)
  rod(k, [BUS.rear + 0.04, F, -H + 0.08], [BUS.rear + 0.04, F + 0.95, -H + 0.08], 0.016, M.brass, shell, 8)
  k.extrude(rect(-H, F - 0.2, H * 2, 0.55), 0.04, M.red, BUS.rear, 0, 0, { ry: -90, parent: shell })

  // ── капот, радиатор, фары ──
  const hood = k.group(0, 0, 0, { parent: body })
  k.box(BUS.nose - BUS.cab1, 0.72, 1.12, M.red, (BUS.nose + BUS.cab1) / 2, 0.78, 0, { parent: hood })
  k.box(BUS.nose - BUS.cab1, 0.05, 1.16, M.black, (BUS.nose + BUS.cab1) / 2, 1.5, 0, { parent: hood })
  for (let i = 0; i < 4; i++) k.box(0.12, 0.012, 1.13, M.black, BUS.cab1 + 0.3 + i * 0.22, 1.2, 0, { parent: hood, cast: false })
  k.box(0.06, 0.82, 0.92, M.brass, BUS.nose + 0.03, 0.72, 0, { parent: hood })
  k.box(0.02, 0.66, 0.76, k.mat('#1a1816', { rough: 0.6 }), BUS.nose + 0.065, 0.8, 0, { parent: hood, cast: false })
  k.box(0.14, 0.12, H * 2 - 0.2, M.iron, BUS.nose + 0.1, 0.42, 0, { parent: hood })
  for (const s of [-1, 1]) {
    k.cyl(0.11, 0.1, 0.14, M.brass, BUS.nose - 0.1, 1.35, s * 0.62, { parent: hood, rz: 90 })
    k.cyl(0.085, 0.085, 0.01, k.mat('#f2ead2', { rough: 0.15, emissive: '#3a3020' }), BUS.nose - 0.02, 1.35, s * 0.62, { parent: hood, rz: 90, cast: false })
  }
  k.bake(hood)
  // руль и сиденье шофёра (слева по ходу, −Z)
  const wheelS = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.018, 6, 20), M.black)
  wheelS.position.set(BUS.cab1 - 0.32, F + 0.95, -0.42)
  wheelS.rotation.set(0, Math.PI / 2, 0)
  wheelS.rotateX(-0.5)
  body.add(wheelS)
  rod(k, [BUS.cab1 - 0.32, F + 0.95, -0.42], [BUS.cab1 - 0.05, F + 0.25, -0.42], 0.02, M.iron, body, 6)
  soft(k, 0.44, 0.1, 0.5, 0.03, M.leather, BUS.cab1 - 0.72, F + 0.42, -0.42, body)
  k.box(0.44, 0.42, 0.46, M.wood, BUS.cab1 - 0.72, F, -0.42, { parent: body })

  // маршрутные знаки «6» — над кабиной (вперёд и вбок) и сзади
  const route = (x: number, y: number, z: number, ry: number) => k.plane(0.46, 0.46, M.route, x, y, z, { parent: body, ry })
  route(BUS.cab1 + 0.04, roofY + 0.36, 0, 90)
  route(BUS.rear - 0.03, roofY + 0.05, 0.4, -90)
  for (const s of [-1, 1]) route(BUS.cab1 - 0.45, roofY + 0.36, s * (H - 0.08), s > 0 ? 0 : 180)
  rod(k, [BUS.cab1 + 0.02, roofY, 0], [BUS.cab1 + 0.02, roofY + 0.14, 0], 0.02, M.iron, body, 6)
  for (const s of [-1, 1]) rod(k, [BUS.cab1 - 0.45, roofY, s * (H - 0.08)], [BUS.cab1 - 0.45, roofY + 0.14, s * (H - 0.08)], 0.015, M.iron, body, 6)

  near.push(nearG)
  if (o.cut) busCut({ root, body, wheels, near, lamps }, true)
  return { root, body, wheels, near, lamps }
}

/** Салон в разрезе (true) — или целый автобус. */
export function busCut(b: Bus, cut: boolean): void {
  for (const n of b.near) n.visible = !cut
}

/** Повернуть колёса по пройденному пути (м). */
export function rollBus(b: Bus, dist: number): void {
  for (const w of b.wheels) w.g.rotation.z = -dist / w.r
}

/** Тряска кузова: t — время, amp — сила (0…1); kick — сильный толчок (0…1) — кузов подпрыгивает и клюёт. */
export function shakeBus(b: Bus, t: number, amp: number, kick = 0): void {
  const y = amp * (Math.sin(t * 23) * 0.006 + Math.sin(t * 37 + 1) * 0.004 + Math.sin(t * 7.3) * 0.008) + kick * 0.06
  b.body.position.y = y
  b.body.rotation.z = amp * Math.sin(t * 5.1) * 0.004 - kick * 0.012
  b.body.rotation.x = amp * Math.sin(t * 6.7 + 2) * 0.003
}

/** Где сидит пассажир: i — место по скамье (0 — у кабины), far — дальняя скамья (лицом к зрителю). */
export function busSeat(i: number, far: boolean): V3 {
  const x = BUS.x1 - 0.55 - i * 0.56
  return [x, BUS_SEAT, far ? -BUS.benchZ : BUS.benchZ]
}

