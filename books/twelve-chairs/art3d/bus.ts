// Автобус № 6 на Садовом кольце — в объёме (глава XXIII «Авессалом Владимирович Изнуренков»).
// «Ипполит Матвеевич пересек город на автобусе № 6. Трясясь на кожаной скамеечке и взлетая под самый лаковый
// потолок кареты, он думал о том, как узнать фамилию блеющего гражданина, под каким предлогом к нему войти, что
// сказать первой фразой и как приступить к самой сути.»
//
// Устройство. Автобус (art3d/parts/bus.ts) стоит на месте посреди мостовой и едет «в +X»: мимо него в −X бежит
// улица — дальний тротуар с деревьями и фонарями, дома с вывесками (две одинаковые полосы по 64 м сменяют друг
// друга), булыжник и плиты тротуаров скользят фактурой. Зритель — на ближней стороне (+Z), где бульвар открыт:
// между камерой и автобусом ничего не проносится. Салон в разрезе (флаг cut=1): ближнего борта нет, видны
// кожаные скамьи, лакированный свод с рёбрами, ремни; на дальней скамье лицом к зрителю — Ипполит Матвеевич
// в шляпе, с «серебряным газончиком» под ней; рядом баба с корзиной и мастеровой; на ближней скамье спиной
// к зрителю — нэпман в канотье; на задней площадке — кондуктор с сумкой; в кабине — шофёр.
// Кузов трясёт; каждые несколько секунд — ухаб: Ипполита Матвеевича подбрасывает «под самый лаковый потолок».
//
// Время: day (летний день, по умолчанию).
// Флаги: cut = 1 — салон в разрезе (без флага — целый автобус снаружи);
//        go = 0 — автобус стоит (улица не бежит, не трясёт);
//        ipp = think — Ипполит Матвеевич задумался (рука у подбородка); без флага — держится за скамью.
// Эффекты: bump — сильный ухаб (подбрасывает всех, Ипполита Матвеевича — к потолку).
// Виды: wide (автобус на улице снаружи), side (борт вблизи), front (маршрутный знак «6» над кабиной), street
//   (улица с домами), inside (салон в разрезе), ipp (Ипполит Матвеевич на скамье), ceiling (лаковый потолок и
//   подлетающий к нему Ипполит Матвеевич), bench (кожаная скамеечка), window (улица в окне напротив), driver
//   (шофёр за рулём), conductor (кондуктор на площадке), think (Ипполит Матвеевич крупно, в задумчивости).
// Метки: route (знак «6»), bench (скамеечка), ceiling (потолок).
// (Разработка: ?hotdbg — красные бусины на местах меток.)

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Doll, type Pose } from '../../../src/stage3d/doll'
import type { Flags, Kit, V3 } from '../../../src/stage3d/kit'
import { canvasTex, shade, speckle, stains } from '../../../src/stage3d/textures'
import { BABA_KORZINA, BUS_KONDUKTOR, BUS_SHOFER, IPPOLIT_LAWN_HAT, MASTEROVOY, NEPMAN_LETO } from './cast/ch23'
import { BUS, BUS_SEAT, bus as makeBus, busCut, busSeat, rollBus, shakeBus } from './parts/bus'
import { rod } from './parts/shapes'

const SANS = "'Oswald Variable', 'Oswald', 'Arial Narrow', sans-serif"
const SERIF = "'Old Standard TT', Georgia, serif"

// ───────────── размеры ─────────────

/** Ось движения автобуса (z) и скорость (м/с). */
const LANE = 1.8
const SPEED = 6.5
/** Улица: дальний бордюр, линия деревьев, фасады; ближний бордюр. */
const CURB_FAR = -3.4
const TREES_Z = -4.6
const FACADE_Z = -7.2
const CURB_NEAR = 5.6
/** Длина бегущей полосы улицы. */
const LOOP = 64
/** Где сидит Ипполит Матвеевич (место на дальней скамье). */
const IPP_SEAT = busSeat(3, true)

// ───────────── фактуры ─────────────

/** Пролёт фасада (3,2 × 3,4 м): штукатурка, окно с наличником и подоконником, тяга под окном. */
function bayTex(): THREE.CanvasTexture {
  return canvasTex('bus-bay', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#dcd2bc'
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 8, 0.2, 0.35)
    // межэтажная тяга
    ctx.fillStyle = '#b8ad96'
    ctx.fillRect(0, h - 18, w, 10)
    ctx.fillStyle = 'rgba(40,30,20,0.35)'
    ctx.fillRect(0, h - 8, w, 3)
    // окно
    const ww = 88
    const wh = 128
    const x = (w - ww) / 2
    const y = 52
    ctx.fillStyle = '#c4b89e'
    ctx.fillRect(x - 10, y - 16, ww + 20, wh + 24)
    ctx.fillStyle = '#2a2a2c'
    ctx.fillRect(x, y, ww, wh)
    // стёкла: отражение неба
    const g = ctx.createLinearGradient(x, y, x + ww, y + wh)
    g.addColorStop(0, 'rgba(170,190,200,0.55)')
    g.addColorStop(0.5, 'rgba(60,70,80,0.2)')
    g.addColorStop(1, 'rgba(150,170,180,0.4)')
    ctx.fillStyle = g
    ctx.fillRect(x, y, ww, wh)
    ctx.fillStyle = '#e8e2d2'
    ctx.fillRect(x + ww / 2 - 3, y, 6, wh)
    ctx.fillRect(x, y + wh * 0.32, ww, 5)
    ctx.strokeStyle = '#e8e2d2'
    ctx.lineWidth = 5
    ctx.strokeRect(x, y, ww, wh)
    // занавеска в половине окон
    if (rnd() < 0.5) {
      ctx.fillStyle = 'rgba(236,228,210,0.85)'
      ctx.fillRect(x + 4, y + wh * 0.36, ww / 2 - 6, wh * 0.6)
    }
    // подоконник и сандрик
    ctx.fillStyle = '#ece4d0'
    ctx.fillRect(x - 12, y + wh, ww + 24, 7)
    ctx.fillStyle = 'rgba(30,22,14,0.4)'
    ctx.fillRect(x - 12, y + wh + 7, ww + 24, 3)
    ctx.fillStyle = '#ece4d0'
    ctx.fillRect(x - 14, y - 24, ww + 28, 8)
    speckle(ctx, w, h, rnd, 1200, 0.1)
  })
}

/** Первый этаж: витрина или дверь лавки под вывеской. */
function shopTex(): THREE.CanvasTexture {
  return canvasTex('bus-shop', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#a89c84'
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 8, 0.25, 0.3)
    // руст
    ctx.fillStyle = 'rgba(40,30,20,0.3)'
    for (let y = 40; y < h; y += 44) ctx.fillRect(0, y, w, 3)
    // витрина
    ctx.fillStyle = '#3a3026'
    ctx.fillRect(34, 70, w - 68, 150)
    const g = ctx.createLinearGradient(40, 76, w - 40, 214)
    g.addColorStop(0, '#8a9aa4')
    g.addColorStop(0.45, '#2a3034')
    g.addColorStop(1, '#6a7a84')
    ctx.fillStyle = g
    ctx.fillRect(42, 78, w - 84, 134)
    ctx.fillStyle = '#3a3026'
    ctx.fillRect(w / 2 - 3, 78, 6, 134)
    // товар на полках
    for (let i = 0; i < 9; i++) {
      ctx.fillStyle = `rgba(${150 + rnd() * 80},${110 + rnd() * 60},${60 + rnd() * 40},0.7)`
      ctx.fillRect(50 + rnd() * (w - 110), 160 + rnd() * 40, 10 + rnd() * 14, 10 + rnd() * 10)
    }
    speckle(ctx, w, h, rnd, 1500, 0.12)
  })
}

/** Вывески лавок: красные буквы по тёмной доске. */
const SIGNS = ['БУЛОЧНАЯ', 'МОЛОКО · МАСЛО', 'ПИВО · ВОДЫ', 'ПАРИКМАХЕРСКАЯ', 'КООПЕРАТИВ', 'ТАБАК', 'ЧАЙНАЯ', 'ОБУВЬ']
function signTexOf(i: number): THREE.CanvasTexture {
  return canvasTex(`bus-sign-${i}`, 512, 96, (ctx, w, h, rnd) => {
    ctx.fillStyle = i % 3 === 1 ? '#1e2a34' : '#22201c'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = '#c9a24a'
    ctx.lineWidth = 4
    ctx.strokeRect(6, 6, w - 12, h - 12)
    ctx.fillStyle = i % 2 ? '#e8dcc0' : '#c8321f'
    ctx.font = `700 54px ${i % 4 === 2 ? SERIF : SANS}`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    const t = SIGNS[i % SIGNS.length]
    const m = ctx.measureText(t).width
    ctx.save()
    ctx.translate(w / 2, h / 2 + 3)
    ctx.scale(Math.min(1, (w - 50) / m), 1)
    ctx.fillText(t, 0, 0)
    ctx.restore()
    stains(ctx, w, h, rnd, 6, 0.25, 0.3)
  })
}

/** Мостовая — свой булыжник (фактура сдвигается: улица бежит). */
function roadTex(): THREE.CanvasTexture {
  return canvasTex('bus-road', 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#6a6256'
    ctx.fillRect(0, 0, w, h)
    const rows = 16
    const rh = h / rows
    for (let r = 0; r < rows; r++) {
      let x = -rnd() * 20
      while (x < w + 20) {
        const cw = 22 + rnd() * 16
        const k = 0.72 + rnd() * 0.45
        const cx = x + cw / 2
        const cy = r * rh + rh / 2
        const g = ctx.createRadialGradient(cx - cw * 0.15, cy - rh * 0.2, 1, cx, cy, cw * 0.6)
        g.addColorStop(0, shade('#a69c8a', k * 1.1))
        g.addColorStop(0.65, shade('#857b6c', k))
        g.addColorStop(1, shade('#4a443c', k))
        ctx.fillStyle = g
        ctx.beginPath()
        ctx.ellipse(cx, cy, cw / 2 - 1.5, rh / 2 - 1.4, 0, 0, Math.PI * 2)
        ctx.fill()
        x += cw + 1 + rnd() * 2
      }
    }
    stains(ctx, w, h, rnd, 14, 0.2, 0.3)
    speckle(ctx, w, h, rnd, 5000, 0.12)
  })
}

/** Тротуар — плиты (сдвигается вместе с улицей). */
function walkTex(): THREE.CanvasTexture {
  return canvasTex('bus-walk', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#8c8476'
    ctx.fillRect(0, 0, w, h)
    const n = 4
    const s = w / n
    for (let i = 0; i < n; i++)
      for (let j = 0; j < n; j++) {
        ctx.fillStyle = shade('#a8a090', 0.84 + rnd() * 0.24)
        ctx.fillRect(i * s + 1.5, j * s + 1.5, s - 3, s - 3)
      }
    stains(ctx, w, h, rnd, 10, 0.22, 0.3)
    speckle(ctx, w, h, rnd, 2000, 0.14)
  })
}

// ───────────── улица ─────────────

/** Плоскость с развёрткой в повторах (nx × ny) — чтобы все фасады с одной фактурой слились в одну сетку. */
function tiled(w: number, h: number, nx: number, ny: number): THREE.PlaneGeometry {
  const g = new THREE.PlaneGeometry(w, h)
  const uv = g.attributes.uv as THREE.BufferAttribute
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * nx, uv.getY(i) * ny)
  return g
}

interface Street {
  strips: THREE.Group[]
  road: THREE.Texture
  walks: THREE.Texture[]
}

/** Бегущая улица: две одинаковые полосы домов, деревьев и фонарей; мостовая и тротуары. */
function street(k: Kit): Street {
  const bay = bayTex()
  bay.wrapS = bay.wrapT = THREE.RepeatWrapping
  const shop = shopTex()
  shop.wrapS = shop.wrapT = THREE.RepeatWrapping
  const plasters = ['#f0e6d0', '#e8d2b0', '#d8dcd4', '#f2dcc8'].map((c) => k.mat(c, { map: bay, rough: 0.92 }))
  const shopM = k.mat('#e8e0cc', { map: shop, rough: 0.85 })
  const cornice = k.mat('#e2d8c2', { rough: 0.8 })
  const roofM = k.mat('#5a6460', { rough: 0.6, metal: 0.2 })
  const sideM = k.mat('#b8ae98', { rough: 0.95 })
  const bark = k.mat('#4a3e30', { rough: 1 })
  const leaf = k.mat('#55663e', { rough: 1 })
  const leaf2 = k.mat('#4a5a36', { rough: 1 })
  const iron = k.mat('#2a2826', { rough: 0.5, metal: 0.5 })
  const lampGlass = k.mat('#e8e2d0', { rough: 0.25 })

  const strip = k.group()
  // дома: ширины и этажность вперемешку
  const houses: [number, number][] = [
    [9.6, 3],
    [12.8, 4],
    [6.4, 2],
    [9.6, 3],
    [12.8, 3],
    [12.8, 4],
  ]
  let x = -LOOP / 2
  houses.forEach(([w, fl], i) => {
    const H = 3.6 + fl * 3.4
    const z = FACADE_Z
    // объём дома
    k.box(w - 0.04, H, 9, sideM, x + w / 2, 0, z - 4.5 - 0.02, { parent: strip, cast: false })
    // фасад: первый этаж — лавки, выше — пролёты с окнами
    const f = new THREE.Mesh(tiled(w, fl * 3.4, w / 3.2, fl), plasters[i % plasters.length])
    f.position.set(x + w / 2, 3.6 + (fl * 3.4) / 2, z + 0.012)
    f.receiveShadow = true
    strip.add(f)
    const s = new THREE.Mesh(tiled(w, 3.6, w / 3.2, 1), shopM)
    s.position.set(x + w / 2, 1.8, z + 0.012)
    s.receiveShadow = true
    strip.add(s)
    // карниз, пояс над лавками, крыша
    k.box(w + 0.1, 0.36, 0.5, cornice, x + w / 2, H - 0.36, z + 0.2, { parent: strip })
    k.box(w, 0.14, 0.18, cornice, x + w / 2, 3.5, z + 0.08, { parent: strip })
    const roofG = k.box(w, 1.4, 6, roofM, x + w / 2, H, z - 3.4, { parent: strip, rx: 0 })
    roofG.castShadow = false
    x += w
  })
  // вывески над лавками
  let sx = -LOOP / 2 + 0.6
  const signMats = SIGNS.map((_, i) => k.mat('#ffffff', { map: signTexOf(i), rough: 0.6 }))
  let si = 0
  while (sx < LOOP / 2 - 3) {
    const w = 2.6 + (si % 3) * 0.4
    k.plane(w, 0.5, signMats[si % signMats.length], sx + w / 2, 3.15, FACADE_Z + 0.05, { parent: strip })
    k.box(w + 0.08, 0.58, 0.04, iron, sx + w / 2, 2.86, FACADE_Z + 0.02, { parent: strip, cast: false })
    sx += w + 2.4 + (si % 2) * 1.6
    si++
  }
  // деревья и фонари вдоль дальнего тротуара
  for (let i = 0; i < 8; i++) {
    const tx = -LOOP / 2 + 3 + i * 8
    rod(k, [tx, 0, TREES_Z], [tx + 0.15, 3.0, TREES_Z], 0.14, bark, strip, 7)
    for (let j = 0; j < 3; j++)
      k.ball(1.3 - j * 0.2, j % 2 ? leaf2 : leaf, tx + Math.sin(i * 2.1 + j) * 0.5, 3.4 + j * 0.9, TREES_Z + Math.cos(i + j * 1.7) * 0.4, { parent: strip, seg: 9, scale: [1, 0.85, 1] })
    const lx = tx + 4
    rod(k, [lx, 0, TREES_Z + 0.3], [lx, 4.2, TREES_Z + 0.3], 0.06, iron, strip, 8)
    rod(k, [lx, 4.1, TREES_Z + 0.3], [lx, 4.2, TREES_Z + 0.9], 0.03, iron, strip, 6)
    k.cyl(0.14, 0.1, 0.36, lampGlass, lx, 3.82, TREES_Z + 0.9, { parent: strip })
    k.cyl(0.18, 0.04, 0.1, iron, lx, 4.18, TREES_Z + 0.9, { parent: strip })
  }
  k.bake(strip)
  const strip2 = strip.clone()
  k.root.add(strip2)

  // мостовая и тротуары (неподвижны, фактура сдвигается)
  const road = roadTex()
  road.wrapS = road.wrapT = THREE.RepeatWrapping
  road.repeat.set(160 / 2.4, (CURB_NEAR - CURB_FAR) / 2.4)
  k.box(160, 0.06, CURB_NEAR - CURB_FAR, k.mat('#ffffff', { map: road, rough: 0.95 }), 0, -0.06, (CURB_FAR + CURB_NEAR) / 2, { cast: false })
  const walks: THREE.Texture[] = []
  const walkSlab = (z0: number, z1: number) => {
    const t = walkTex().clone()
    t.wrapS = t.wrapT = THREE.RepeatWrapping
    t.repeat.set(160 / 2, (z1 - z0) / 2)
    t.needsUpdate = true
    walks.push(t)
    k.box(160, 0.16, z1 - z0, k.mat('#ffffff', { map: t, rough: 0.9 }), 0, 0, (z0 + z1) / 2, { cast: false })
    k.box(160, 0.18, 0.2, k.mat('#b4aea2', { rough: 0.8 }), 0, 0, z0 < 0 ? z1 - 0.1 : z0 + 0.1, { cast: false })
  }
  walkSlab(FACADE_Z - 0.02, CURB_FAR)
  walkSlab(CURB_NEAR, 22)
  // бульвар за спиной зрителя: газон и решётка
  k.box(160, 0.1, 30, k.mat('#5a6a44', { rough: 1 }), 0, 0.06, 37, { cast: false })
  return { strips: [strip, strip2], road, walks }
}

// ───────────── люди ─────────────

const SIT: Pose = { sit: true, seat: BUS.seatH, bow: 4, armL: ARMS.lap, armR: ARMS.lap, head: [0, 0, 0] }

interface People {
  ipp: Doll
  riders: { d: Doll; base: number; k: number }[]
}

function people(k: Kit, body: THREE.Group): People {
  const put = (look: typeof IPPOLIT_LAWN_HAT, p: V3, turn: number, pose: Pose) => {
    const d = doll(k, look, p[0], p[2], { ...SIT, ...pose, turn }, { parent: body })
    d.root.position.y = BUS.floor
    return d
  }
  // дальняя скамья — лицом к зрителю
  const ipp = put(IPPOLIT_LAWN_HAT, IPP_SEAT, 14, { armL: [24, 8, 40, -10], armR: [24, 8, 40, -10], head: [-8, 4, 0] })
  const baba = put(BABA_KORZINA, busSeat(5, true), 10, { armL: [40, -10, 80, -40], armR: [40, -10, 80, -40], head: [-14, 6, 0] })
  const worker = put(MASTEROVOY, busSeat(1, true), 18, { armL: ARMS.lap, armR: [20, -6, 30, 0], head: [20, 8, 0], bow: 10 })
  // корзинка на коленях у бабы
  const basket = k.group(0, -0.04, 0.18, { parent: baba.armL.c })
  k.cyl(0.13, 0.1, 0.16, k.mat('#a88a56', { rough: 1 }), 0, -0.08, 0, { parent: basket })
  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.008, 4, 14, Math.PI), k.mat('#8a6e42', { rough: 1 }))
  handle.position.y = 0.08
  basket.add(handle)
  // ближняя скамья — спиной к зрителю (видна в разрезе)
  const nep = put(NEPMAN_LETO, busSeat(4, false), 180, { armL: ARMS.lap, armR: [30, -4, 60, -30], head: [-24, -4, 0] })
  // кондуктор на задней площадке: держится за поручень, сумка с билетами
  const kond = doll(k, BUS_KONDUKTOR, BUS.x0 - 0.2, 0.55, { turn: 80, armL: [150, 10, 20, 0], armR: [30, -10, 70, -30], head: [0, 6, 0] }, { parent: body })
  kond.root.position.y = BUS.floor
  const bag = k.group(0, 0, 0, { parent: kond.torso })
  k.box(0.2, 0.16, 0.07, k.mat('#3a2a1e', { rough: 0.7 }), 0.12, -0.02, 0.1, { parent: bag })
  // шофёр за рулём
  const shof = doll(k, BUS_SHOFER, BUS.cab1 - 0.72, -0.42, { sit: true, seat: 0.5, turn: 90, armL: [70, -14, 30, 0], armR: [70, 14, 30, 0], head: [0, 0, 0] }, { parent: body })
  shof.root.position.y = BUS.floor
  k.talker('ipp', ipp)
  const riders = [
    { d: baba, base: BUS.floor, k: 0.22 },
    { d: worker, base: BUS.floor, k: 0.3 },
    { d: nep, base: BUS.floor, k: 0.18 },
    { d: kond, base: BUS.floor, k: 0.1 },
    { d: shof, base: BUS.floor, k: 0.08 },
  ]
  return { ipp, riders }
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  // жаркий летний день на Садовой
  day: {
    sky: ['#9db8cc', '#d8e0dc', '#f2ead4'],
    sun: { dir: [0.42, 0.74, 0.52], color: '#fff0d4', power: 3.8 },
    hemi: { sky: '#eef0e6', ground: '#6a5a44', power: 1.25 },
    fog: { color: '#e8e2d0', density: 0.006 },
    exposure: 1.12,
    sat: 0.44,
    clouds: { color: '#ffffff', opacity: 0.45 },
    ink: '#20160e',
    paper: '#f2e4c6',
    vignette: 0.44,
  },
}

// ───────────── виды ─────────────

const IX = IPP_SEAT[0]
const IZ = LANE + IPP_SEAT[2]
const views: Record<string, View3D> = {
  wide: { at: [-0.4, 1.9, LANE], w: 11.5, h: 6.6, yaw: 26, pitch: 7 },
  side: { at: [-0.8, 1.6, LANE], w: 8.6, h: 4.6, yaw: 6, pitch: 4 },
  front: { at: [BUS.cab1 + 0.3, 2.6, LANE], w: 2.6, h: 2.2, yaw: 64, pitch: 8 },
  street: { at: [2, 4.0, -4.5], w: 20, h: 11, yaw: 18, pitch: 8 },
  inside: { at: [-1.1, BUS.floor + 1.05, LANE - 0.2], w: 5.6, h: 3.2, yaw: 14, pitch: 9 },
  ipp: { at: [IX, BUS.floor + 0.95, IZ + 0.1], w: 1.8, h: 1.8, yaw: 24, pitch: 8 },
  think: { at: [IX, BUS.floor + 1.18, IZ + 0.1], w: 1.0, h: 1.0, yaw: 16, pitch: 4 },
  ceiling: { at: [IX, BUS.floor + 1.6, IZ + 0.3], w: 2.3, h: 2.3, yaw: 14, pitch: -12 },
  bench: { at: [IX + 0.62, BUS.floor + 0.5, IZ + 0.05], w: 1.5, h: 1.0, yaw: 16, pitch: 26 },
  window: { at: [-1.12, 2.3, -6.0], w: 4.4, h: 3.6, yaw: 0, pitch: 4 },
  driver: { at: [BUS.cab1 - 0.6, BUS.floor + 1.0, LANE - 0.4], w: 1.8, h: 1.6, yaw: 18, pitch: 4 },
  conductor: { at: [BUS.x0 - 0.1, BUS.floor + 1.0, LANE + 0.4], w: 2.0, h: 2.0, yaw: 14, pitch: 4 },
}

export const bus3d: Scene3D = {
  id: 'bus',
  title: 'Автобус № 6',
  fov: 30,
  shadow: { center: [0, 1.6, LANE], size: 9 },
  cast: [IPPOLIT_LAWN_HAT, BABA_KORZINA, MASTEROVOY, NEPMAN_LETO, BUS_KONDUKTOR, BUS_SHOFER],
  defaultTime: 'day',
  times,
  build(k) {
    const S = street(k)
    const B = makeBus(k, { x: 0, z: LANE })
    const P = people(k, B.body)
    // свет в салоне (под сводом — тень от крыши) и отсвет на бок автобуса
    const fill = new THREE.PointLight('#ffe6c4', 2.2, 7, 1.4)
    fill.position.set(-1.0, BUS.floor + 1.5, LANE + 0.9)
    k.root.add(fill)
    const sideFill = new THREE.PointLight('#fff2dc', 6, 16, 1.2)
    sideFill.position.set(0, 3.5, LANE + 7)
    k.root.add(sideFill)

    let going = true
    let cut = false
    let think = false
    k.flagHooks.push((f: Flags) => {
      going = f.go !== '0'
      cut = f.cut === '1'
      busCut(B, cut)
      fill.intensity = cut ? 2.2 : 0.4
      think = f.ipp === 'think'
    })
    // ухаб: подбрасывает
    let bumpAt = -10
    let clock = 0
    k.fx('bump', 1.2, (p) => {
      if (p < 0.05) bumpAt = clock
    })
    const ippPose = (lift: number) => {
      const up = Math.min(1, lift / 0.4)
      const ipp = P.ipp
      ipp.v.armL0 = 24 + up * 110
      ipp.v.armR0 = 24 + up * 90
      ipp.v.armL1 = 8 + up * 20
      ipp.v.armR1 = 8 + up * 30
      ipp.v.headX = 4 - up * 16
    }
    let dist = 0
    k.anim((t, dt) => {
      clock = t
      const v = going ? SPEED : 0
      dist += v * dt
      // улица бежит назад
      const off = ((dist % LOOP) + LOOP) % LOOP
      S.strips[0].position.x = -off
      S.strips[1].position.x = -off + LOOP
      S.road.offset.x = (dist / 2.4) % 1
      for (const w of S.walks) w.offset.x = (dist / 2) % 1
      rollBus(B, dist)
      // тряска и ухабы: свои — каждые 3,3 с, и по эффекту bump
      const ph = (t % 3.3) / 3.3
      const own = going ? Math.max(0, 1 - Math.abs(ph - 0.08) / 0.08) : 0
      const fxk = Math.max(0, 1 - Math.abs(t - bumpAt - 0.1) / 0.12)
      const kick = Math.max(own, fxk)
      shakeBus(B, t, going ? 1 : 0, kick)
      // полёт Ипполита Матвеевича: после толчка взлетает и падает обратно
      const since = Math.min(t % 3.3, t - bumpAt < 1.2 ? t - bumpAt : 99)
      const air = going || t - bumpAt < 1.2 ? Math.max(0, Math.sin(Math.min(1, since / 0.62) * Math.PI)) : 0
      const lift = air * 0.46
      P.ipp.root.position.y = BUS.floor + lift
      if (think && lift < 0.02) {
        P.ipp.v.armR0 = 60
        P.ipp.v.armR1 = -10
        P.ipp.v.armR2 = 140
        P.ipp.v.headX = 14
      } else {
        ippPose(lift)
        P.ipp.v.armR2 = 40
      }
      for (const r of P.riders) r.d.root.position.y = r.base + air * 0.06 * r.k * 2
    })
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(bus3d.hotspots)) k.ball(0.03, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
    void BUS_SEAT
  },
  views,
  hotspots: {
    route: [BUS.cab1 + 0.06, BUS.ceil + 0.46, LANE],
    bench: [IX - 0.7, BUS.floor + BUS.seatH + 0.04, IZ - 0.02],
    ceiling: [IX + 0.3, BUS.ceil + 0.12, LANE - 0.2],
  },
}
