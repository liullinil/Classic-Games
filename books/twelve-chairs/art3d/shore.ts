// Приморское шоссе от Зеленого Мыса к Батуму и пляж у Махинджаури — в объёме (глава XXXVII «Зеленый Мыс»).
// «Бодрые кони свезли отца Федора и его сокровища вниз, на шоссейную дорогу, мимо ресторанчика «Финал», по бамбуковым
// столам и беседкам которого гулял ветер, мимо туннеля, проглатывавшего последние цистерны нефтяного маршрута, мимо
// фотографа, лишенного в этот хмурый денек обычной своей клиентуры, мимо вывески «Батумский ботанический сад» и
// повлекли не слишком быстро над самой линией прибоя»; «В том месте, где дорога соприкасалась с массивами, отца Федора
// обдавало солеными брызгами»; «стащил стулья с обрыва на небольшой, сухой еще кусок пляжа и вынул топорик».
//
// Зритель смотрит из +Z (с моря) в −Z (на берег). Шоссе идёт вдоль X; Батум — к югу, в +X; Зеленый Мыс — в −X.
//   x ≈ −48  — галечный берег: лодки вытащены на гальку, мачта со штормовым сигналом («Было запрещено купаться
//             и выходить в море на лодках»); сверху спускается проселок с Зеленого Мыса;
//   x ≈ −14  — ресторанчик «Финал» на дощатом помосте над пляжем: бамбуковые столы, беседки под камышом;
//   x ≈ 22   — туннель в скальном отроге, в него уходят цистерны «нефтяного маршрута»;
//   x ≈ 46   — фотограф у расписного задника с пальмами, аппарат на треноге — клиентов нет;
//   x ≈ 64   — вывеска «Батумский ботанический сад» на столбах;
//   x 80…146 — дорога «над самой линией прибоя»: бетонные массивы, волны встают гейзерами;
//   x ≈ 160  — обрыв, под ним «небольшой, сухой еще кусок пляжа»: здесь стулья изрублены и унесены волной;
//   дальше — Махинджаури, ещё дальше в дымке — Батум с маяком и горы Аджарии, долина Чороха.
// Море — живое: волны бегут к берегу, на гребнях белеют барашки, у берега пенится прибой.
// Вдали от берега (x ≈ −160, z ≈ 230) — пароход «Ленин» и фелюга; ещё дальше (x ≈ 1500) — «атлас» вставки:
// рельефная карта Черного моря и глобус («Сердитая вода опоясывала земной шар»).
//
// Время: night (последний автобус, «легкий прибой», шакалы) · storm («Шторм доходил до семи баллов»).
// Флаги:
//   bus = go — автобус летит к Батуму (в нём отец Федор);  jackal = 1 — глаза шакалов в кустах над дорогой
//   van = north (порожняком на Зеленый Мыс) | down | final | tunnel | photo | sign | surf | massif | mahin | stop | leave
//   train = 1 — цистерны уходят в туннель
//   fyodor = bus | ride | unload | axe | hit | chop | stun | flee | trudge  (ride — сам на козлах фургона)
//   chairs = road | beach;  chop = tip | 1 | 4 | 8 | 11 | all | gone;  wave = reach | grab | big
// Эффекты: thunder — гром и зарница над Батумом; spray — брызги через дорогу; chop — удар топорика;
//   bigwave — большая волна накрывает гору обломков.
// (Разработка: ?hotdbg — красные бусины на местах меток.)

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Arm, type Doll, type Pose } from '../../../src/stage3d/doll'
import type { Flags, Kit, V3 } from '../../../src/stage3d/kit'
import { canvasTex, plaster, prng, roofTin, signTex, softDisc, speckle, stains } from '../../../src/stage3d/textures'
import { ADZHAR, BUS_FOLK, CHAUFFEUR, FYODOR_RAGGED, FYODOR_WET, PHOTOGRAPHER } from './cast/ch37'
import { chairSet, chairShow, type ChairSpot } from './parts/cutaway'
import { rollVan, VAN, VAN_HORSES, van, vanSeat } from './parts/furgon'
import { debrisPile, popovaMats } from './parts/popova'
import { raggedFyodor } from './parts/ragged'
import { rod, soft } from './parts/shapes'
import { boulder, bush, mountain, roundTree, slopeTex } from './parts/summer'
import { inHand } from './parts/town'
import { bambooGrove, dracaena, mandarin, phoenix, sway, type Wind } from './parts/tropics'
import { atlas, ATLAS } from './parts/atlas'

const D2R = Math.PI / 180
const INK = '#1c1915'
const RED = '#c8321f'

// ───────────── размеры ─────────────

const ROAD = { x0: -80, x1: 240, z0: -6, z1: -1 }
const SEA_Y = -2.4
const FINAL = { x: -14 }
const TUNNEL = { x: 22, z: -11.5 }
const PHOTO = { x: 52 }
const SIGN = { x: 69 }
const SURF = { x0: 80, x1: 146 }
/** Обрыв и сухой кусок пляжа под ним. */
const BEACH = { x0: 150, x1: 176, y: -2.0 }
const STOP_X = 158
const BOATS = { x: -50 }
const MAHIN = { x: 214 }
/** Пароход «Ленин» и фелюга — далеко в море. */
const STEAMER: V3 = [-150, SEA_Y, 230]
const FELUCCA: V3 = [60, SEA_Y, 58]
/** Долина Чороха — далеко на юге, за Батумом. */
const CHOROKH = { x: 545 }

/** Профиль берега поперёк шоссе (y на расстоянии z от оси дороги) — гальку смывает к морю. */
function beachY(x: number, z: number): number {
  if (x > BEACH.x0 && x < BEACH.x1 && z > 1.3) return BEACH.y - (z - 1.3) * 0.12
  return -0.55 - Math.max(0, z - 1.2) * 0.26
}

/** Где на дороге стоит фургон (по флагу van) и куда он едет. */
const VAN_AT: Record<string, { x: number; turn: number; speed: number }> = {
  north: { x: 100, turn: 180, speed: 1.0 },
  down: { x: -64, turn: 0, speed: 1.4 },
  final: { x: -18, turn: 0, speed: 1.2 },
  tunnel: { x: 16, turn: 0, speed: 1.2 },
  photo: { x: 40, turn: 0, speed: 1.2 },
  sign: { x: 58, turn: 0, speed: 1.2 },
  surf: { x: 86, turn: 0, speed: 1.0 },
  massif: { x: 112, turn: 0, speed: 0.9 },
  mahin: { x: 136, turn: 0, speed: 0.8 },
  stop: { x: STOP_X, turn: 0, speed: 0 },
  leave: { x: STOP_X, turn: 0, speed: 3.2 },
}
const VAN_Z = -3.6

const STAND: Pose = { legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], sit: false, lean: 0, twist: 0, bow: 0, head: [0, 0, 0], armL: ARMS.down, armR: ARMS.down }
const SITP = (seat: number, more: Pose = {}): Pose => ({ ...STAND, sit: true, seat, armL: ARMS.lap, armR: ARMS.lap, ...more })
const CARRY: Arm = [70, -14, 40, -10]
const CHEST: Arm = [26, -18, 128, -70]
const SWING_UP: Arm = [170, -16, 40, 0]

// ───────────── фактуры ─────────────

/** Шоссе: укатанный щебень, колеи, лужи-пятна. */
function macadamTex(): THREE.CanvasTexture {
  return canvasTex('shore-macadam', 512, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#8a8070'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 5000; i++) {
      const v = 0.75 + rnd() * 0.45
      ctx.fillStyle = `rgb(${Math.round(150 * v)},${Math.round(140 * v)},${Math.round(122 * v)})`
      ctx.fillRect(rnd() * w, rnd() * h, 1.5 + rnd() * 2.5, 1.5 + rnd() * 2)
    }
    for (const y of [0.3, 0.7]) {
      ctx.fillStyle = 'rgba(60,52,42,0.22)'
      ctx.fillRect(0, y * h - 10, w, 20)
    }
    stains(ctx, w, h, rnd, 14, 0.2, 0.3)
  })
}

/** Батумская галька — «усыпанный галькой батумский берег» (гл. III). */
function pebbleTex(key: string, wet: boolean): THREE.CanvasTexture {
  return canvasTex(`shore-pebble-${key}`, 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = wet ? '#4e4a44' : '#8a8478'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 2600; i++) {
      const v = (wet ? 0.55 : 0.8) + rnd() * 0.45
      const c = rnd()
      const base = c < 0.4 ? [170, 162, 148] : c < 0.7 ? [140, 136, 128] : [190, 180, 160]
      ctx.fillStyle = `rgb(${Math.round(base[0] * v)},${Math.round(base[1] * v)},${Math.round(base[2] * v)})`
      ctx.beginPath()
      const r = 2.5 + rnd() * 6
      ctx.ellipse(rnd() * w, rnd() * h, r, r * (0.6 + rnd() * 0.4), rnd() * 3, 0, Math.PI * 2)
      ctx.fill()
    }
    speckle(ctx, w, h, rnd, 1500, 0.08)
  })
}

/** Бетон массивов: серый, в потёках и раковинах. */
function concreteTex(): THREE.CanvasTexture {
  return canvasTex('shore-concrete', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#8e8c86'
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 24, 0.25, 0.3)
    for (let i = 0; i < 300; i++) {
      ctx.fillStyle = `rgba(40,38,34,${0.2 + rnd() * 0.3})`
      ctx.beginPath()
      ctx.arc(rnd() * w, rnd() * h, 1 + rnd() * 2.5, 0, Math.PI * 2)
      ctx.fill()
    }
    for (let i = 0; i < 20; i++) {
      ctx.fillStyle = 'rgba(60,70,56,0.25)'
      ctx.fillRect(rnd() * w, 0, 3 + rnd() * 6, h)
    }
  })
}

/** Море: рябь — светлые и тёмные чёрточки; цвет и пену даёт вершинная раскраска. */
function rippleTex(): THREE.CanvasTexture {
  return canvasTex('shore-ripple', 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#d8d8d8'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 2400; i++) {
      ctx.fillStyle = rnd() < 0.5 ? `rgba(255,255,255,${0.2 + rnd() * 0.4})` : `rgba(60,70,70,${0.1 + rnd() * 0.25})`
      ctx.fillRect(rnd() * w, rnd() * h, 4 + rnd() * 18, 1 + rnd() * 1.5)
    }
  })
}

/** Расписной задник фотографа: пальмы, море, гора и подпись «ПРИВЕТ ИЗЪ БАТУМА» в рамке. */
function backdropTex(): THREE.CanvasTexture {
  return canvasTex('shore-backdrop', 512, 384, (ctx, w, h, rnd) => {
    const sky = ctx.createLinearGradient(0, 0, 0, h * 0.6)
    sky.addColorStop(0, '#9ab8c8')
    sky.addColorStop(1, '#e8dcc0')
    ctx.fillStyle = sky
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#6a8a9a'
    ctx.fillRect(0, h * 0.6, w, h * 0.4)
    ctx.fillStyle = '#5a7048'
    ctx.beginPath()
    ctx.moveTo(w * 0.55, h * 0.6)
    ctx.quadraticCurveTo(w * 0.75, h * 0.25, w, h * 0.42)
    ctx.lineTo(w, h * 0.6)
    ctx.fill()
    // пальмы
    for (const [px, ph] of [[0.15, 0.55], [0.85, 0.5]]) {
      const x = px * w
      ctx.strokeStyle = '#5a4630'
      ctx.lineWidth = 10
      ctx.beginPath()
      ctx.moveTo(x, h)
      ctx.quadraticCurveTo(x + 18, h * 0.6, x + 6, h * (1 - ph))
      ctx.stroke()
      ctx.strokeStyle = '#3e5a2a'
      ctx.lineWidth = 6
      for (let i = 0; i < 9; i++) {
        const a = (i / 9) * Math.PI * 2
        ctx.beginPath()
        ctx.moveTo(x + 6, h * (1 - ph))
        ctx.quadraticCurveTo(x + 6 + Math.cos(a) * 40, h * (1 - ph) - 30, x + 6 + Math.cos(a) * 80, h * (1 - ph) + 30 + Math.sin(a) * 10)
        ctx.stroke()
      }
    }
    ctx.fillStyle = '#efe6d0'
    ctx.font = "700 30px 'Old Standard TT', Georgia, serif"
    ctx.textAlign = 'center'
    ctx.fillText('ПРИВЕТ ИЗ БАТУМА', w / 2, h * 0.88)
    ctx.strokeStyle = '#efe6d0'
    ctx.lineWidth = 6
    ctx.strokeRect(10, 10, w - 20, h - 20)
    stains(ctx, w, h, rnd, 10, 0.2, 0.4)
  })
}

// ───────────── суша: дорога, берег, склон, железная дорога ─────────────

interface Land {
  wind: Wind
  lamps: THREE.Mesh[]
}

function land(k: Kit): Land {
  const wind: Wind = { amp: 1 }
  const L = ROAD.x1 - ROAD.x0
  const mx = (ROAD.x0 + ROAD.x1) / 2
  // шоссе и обочины
  k.plane(L, ROAD.z1 - ROAD.z0, k.texN(macadamTex(), L / 6, 1, { rough: 0.95 }), mx, 0.005, (ROAD.z0 + ROAD.z1) / 2, { rx: -90, receive: true })
  const shoulder = k.texN(pebbleTex('dry', false), L / 3, 1, { rough: 1 })
  k.plane(L, 2.2, shoulder, mx, 0.0, 0.1, { rx: -90, receive: true })
  k.plane(L, 1.6, k.texN(pebbleTex('dry', false), L / 3, 1, { rough: 1 }), mx, 0.0, -6.8, { rx: -90, receive: true })
  // пляж: галька полосами вдоль берега, у воды — мокрая
  const beach = new THREE.PlaneGeometry(L, 20, 160, 20)
  {
    const p = beach.attributes.position as THREE.BufferAttribute
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i) + mx
      const z = -p.getY(i) + 11.2
      p.setXYZ(i, x, beachY(x, z), z)
    }
    beach.computeVertexNormals()
  }
  const bm = new THREE.Mesh(beach, k.texN(pebbleTex('beach', true), L / 3, 20 / 3, { rough: 0.85 }))
  bm.receiveShadow = true
  k.root.add(bm)
  // уступ дороги над пляжем — обрыв у Махинджаури и подпорная стенка у массивов
  const wallM = k.tex(concreteTex(), [2, 2], { rough: 0.95 })
  const earth = k.mat('#6a5a46', { rough: 1 })
  // обрыв: земляной откос с камнями
  const cliff = new THREE.PlaneGeometry(BEACH.x1 - BEACH.x0 + 4, 2.2, 24, 3)
  {
    const p = cliff.attributes.position as THREE.BufferAttribute
    const rnd = prng(41)
    for (let i = 0; i < p.count; i++) p.setZ(i, (rnd() - 0.5) * 0.25 + (p.getY(i) + 1.1) * 0.12)
    cliff.computeVertexNormals()
  }
  const cm = new THREE.Mesh(cliff, earth)
  cm.position.set((BEACH.x0 + BEACH.x1) / 2, -0.95, 1.3)
  cm.rotation.x = -0.25
  cm.castShadow = cm.receiveShadow = true
  k.root.add(cm)
  // склон горы над шоссе: зелень, чайные кусты, деревья
  const slopeM = k.texN(slopeTex('shore', '#7a8a52'), L / 30, 3, { rough: 1 })
  const HA = 30
  const hill = k.plane(L, 60, slopeM, mx, 14, -30, { receive: true })
  hill.rotation.x = -(90 - HA) * D2R
  hill.position.set(mx, Math.sin(HA * D2R) * 30 - 0.4, -7.6 - Math.cos(HA * D2R) * 30)
  // подпорная стенка у подножия склона
  k.box(L, 1.0, 0.5, wallM, mx, 0, -7.7, { cast: false })
  // насыпь железной дороги — уступ над шоссе (рельсы — до туннеля)
  const rail = k.group(0, 0, 0)
  k.box(TUNNEL.x - ROAD.x0 + 2, 1.6, 4, k.mat('#6a5e4c', { rough: 1 }), (ROAD.x0 + TUNNEL.x) / 2, 0, -10.4, { parent: rail })
  const sleeper = k.mat('#3a2e24', { rough: 1 })
  const railM = k.mat('#6a6660', { rough: 0.35, metal: 0.75 })
  for (let x = ROAD.x0; x < TUNNEL.x + 2; x += 0.7) k.box(0.22, 0.12, 2.4, sleeper, x, 1.6, -10.4, { parent: rail, cast: false })
  for (const s of [-1, 1]) k.box(TUNNEL.x - ROAD.x0 + 2, 0.14, 0.07, railM, (ROAD.x0 + TUNNEL.x) / 2, 1.72, -10.4 + s * 0.76, { parent: rail, cast: false })
  k.bake(rail)
  // растительность склона
  const veg = k.group()
  const rnd = prng(808)
  for (let i = 0; i < 70; i++) {
    const x = ROAD.x0 + 6 + i * 4.4 + rnd() * 3
    if (Math.abs(x - TUNNEL.x - 6) < 12) continue
    const d = 3 + rnd() * 34
    const z = -8.2 - Math.cos(30 * D2R) * d
    const y = Math.sin(30 * D2R) * d - 0.3
    const r = 1.2 + rnd() * 1.8
    const grp = k.group(x, y, z, { parent: veg })
    if (rnd() < 0.5) bush(k, 0, 0, r, { parent: grp, seed: i, leaf: rnd() < 0.5 ? '#6a8648' : '#7a9050', noBake: true })
    else roundTree(k, 0, 0, 5 + rnd() * 5, { parent: grp, seed: i + 9, leaf: '#6a8448', noBake: true })
  }
  k.bake(veg)
  // бамбук и драцены у дороги, пальмы у «Финала»
  const bam = bambooGrove(k, ROAD.x0 + 30, ROAD.x0 + 40, -9.6, -7.9, 30, 7, { seed: 5 })
  const palms = [phoenix(k, FINAL.x - 9, 2.6, 6.2, { lean: 10, dir: -20, seed: 6, y: -0.6 }), phoenix(k, FINAL.x + 10, 2.4, 5.6, { lean: 14, dir: 200, seed: 7, y: -0.6 })]
  const dras = [dracaena(k, SIGN.x + 3, -7.0, 3.0, { stems: 2, seed: 4 }), dracaena(k, PHOTO.x - 4, 1.0, 2.6, { stems: 2, seed: 6, y: -0.3 })]
  for (let i = 0; i < 6; i++) mandarin(k, SIGN.x + 8 + i * 2.6, -9.5 - (i % 2) * 2.2, 2.4, { seed: i })
  sway(k, wind, bam.tops, 1.8, 0.9)
  for (const p of palms) sway(k, wind, p.fronds, 2.8, 0.9)
  for (const d of dras) sway(k, wind, d.tufts, 4, 1.4)
  // телеграфные столбы вдоль шоссе, провода
  const poleM = k.mat('#3b3129', { rough: 1 })
  const tops: V3[] = []
  for (let x = ROAD.x0 + 4; x < ROAD.x1; x += 32) {
    k.cyl(0.09, 0.12, 7, poleM, x, 0, -7.0, { seg: 6 })
    k.box(1.2, 0.08, 0.08, poleM, x, 6.4, -7.0)
    tops.push([x, 6.5, -7.0])
  }
  for (let i = 0; i < tops.length - 1; i++)
    for (const dz of [-0.45, 0.45]) {
      const a = tops[i]
      const b = tops[i + 1]
      const pts: THREE.Vector3[] = []
      for (let j = 0; j <= 10; j++) {
        const t = j / 10
        pts.push(new THREE.Vector3(a[0] + (b[0] - a[0]) * t, a[1] - Math.sin(t * Math.PI) * 0.6, a[2] + dz))
      }
      k.root.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: 0x241d18 })))
    }
  // проселок с Зеленого Мыса спускается к шоссе
  const lane = k.plane(4, 30, k.texN(pebbleTex('dry', false), 1.5, 10, { rough: 1 }), -66, 7, -18, { receive: true })
  lane.rotation.x = -(90 - 30) * D2R
  lane.position.set(-66, Math.sin(30 * D2R) * 15 - 0.2, -7.6 - Math.cos(30 * D2R) * 15)
  // горы за склоном
  mountain(k, -60, -300, 230, 80, { color: '#6a7656', seed: 5 })
  mountain(k, 170, -340, 250, 100, { color: '#707a62', seed: 8 })
  // фонари у «Финала» — ночью светят
  const lamps: THREE.Mesh[] = []
  return { wind, lamps }
}

// ───────────── море ─────────────

interface Sea {
  mesh: THREE.Mesh
  amp: { a: number }
  /** Гейзеры у массивов и брызги через дорогу. */
  geysers: THREE.Sprite[]
  /** Большая волна (fx bigwave). */
  big: THREE.Group
  far: THREE.Mesh
  farMats: { night: THREE.Material; storm: THREE.Material }
}

const SEA = { x0: -90, x1: 250, z0: 1, z1: 90, nx: 170, nz: 44 }

function sea(k: Kit): Sea {
  const W = SEA.x1 - SEA.x0
  const D = SEA.z1 - SEA.z0
  const g = new THREE.PlaneGeometry(W, D, SEA.nx, SEA.nz)
  g.rotateX(-Math.PI / 2)
  g.translate((SEA.x0 + SEA.x1) / 2, SEA_Y, (SEA.z0 + SEA.z1) / 2)
  const pos = g.attributes.position as THREE.BufferAttribute
  const n = pos.count
  const base = new Float32Array(n * 2)
  for (let i = 0; i < n; i++) {
    base[i * 2] = pos.getX(i)
    base[i * 2 + 1] = pos.getZ(i)
  }
  const col = new Float32Array(n * 3)
  g.setAttribute('color', new THREE.BufferAttribute(col, 3))
  const m = new THREE.MeshStandardMaterial({ color: 0xffffff, vertexColors: true, roughness: 0.3, metalness: 0.15, map: rippleTex() })
  m.map!.wrapS = m.map!.wrapT = THREE.RepeatWrapping
  m.map!.repeat.set(W / 9, D / 9)
  const mesh = new THREE.Mesh(g, m)
  mesh.receiveShadow = true
  k.root.add(mesh)
  // открытое море до горизонта
  const farMats = {
    night: k.mat('#0e1820', { rough: 0.25, metal: 0.3 }),
    storm: k.tex(canvasTex('shore-farsea', 256, 256, (ctx, w, h, rnd) => {
      ctx.fillStyle = '#3c4c44'
      ctx.fillRect(0, 0, w, h)
      for (let i = 0; i < 260; i++) {
        ctx.fillStyle = `rgba(230,236,226,${0.3 + rnd() * 0.5})`
        ctx.beginPath()
        ctx.ellipse(rnd() * w, rnd() * h, 4 + rnd() * 9, 1 + rnd() * 1.5, 0, 0, Math.PI * 2)
        ctx.fill()
      }
    }), [40, 40], { rough: 0.5, metal: 0.1 }),
  }
  const far = k.plane(1600, 1200, farMats.storm, 80, SEA_Y - 0.6, SEA.z1 + 600 - 2, { rx: -90, receive: false })
  const amp = { a: 1 }
  const water = new THREE.Color()
  const deep = new THREE.Color('#3c5248')
  const shallow = new THREE.Color('#7a9478')
  const nightC = new THREE.Color('#132028')
  const foam = new THREE.Color('#f2f2ea')
  let night = false
  k.timed.push((time) => (night = time === 'night'))
  let frame = 0
  k.anim((t) => {
    // каждый второй кадр хватает — волна медленная
    if (frame++ % 2) return
    const A = amp.a
    for (let i = 0; i < n; i++) {
      const x = base[i * 2]
      const z = base[i * 2 + 1]
      const near = Math.max(0, 1 - (z - 2) / 22)
      // у самого берега волна мельчает (галька её гасит), чуть мористее — вздымается выше всего
      const zs = z - 6
      const a = A * Math.min(1, Math.max(0.14, zs / 9)) * (1 + 0.6 * Math.exp(-Math.pow((zs - 9) / 6, 2)))
      // волны бегут к берегу (к −Z), фронт чуть косой
      const h =
        a *
        (0.5 * Math.sin(0.3 * (z + t * 3.3) + x * 0.03) +
          0.24 * Math.sin(0.58 * (z * 0.9 + x * 0.25) + t * 2.2) +
          0.14 * Math.sin(0.9 * (x * 0.6 - z) + t * 1.7) +
          0.12 * Math.sin(1.7 * z + 0.6 * x + t * 3.4))
      pos.setY(i, SEA_Y + h)
      // гребни белеют барашками, у самого берега — сплошная пена прибоя
      const crest = Math.max(0, Math.min(1, (h / Math.max(0.05, a) - 0.45) * 3.4))
      const surf = Math.max(0, Math.min(1, (near - 0.6) * 2.5)) * (0.5 + 0.5 * Math.sin(z * 1.3 + t * 3.4))
      const f = night ? Math.max(crest * 0.35, surf * 0.95) : Math.min(1, crest * 1.1 + surf)
      water.copy(night ? nightC : deep).lerp(shallow, night ? 0 : near * 0.6).lerp(foam, f)
      col[i * 3] = water.r
      col[i * 3 + 1] = water.g
      col[i * 3 + 2] = water.b
    }
    pos.needsUpdate = true
    ;(g.attributes.color as THREE.BufferAttribute).needsUpdate = true
    g.computeVertexNormals()
  })
  // гейзеры у массивов: волна бьёт в бетон — столб брызг взлетает веером и медленно опадает
  const geysers: THREE.Sprite[] = []
  const spots = 9
  for (let gi = 0; gi < spots; gi++) {
    const gx = SURF.x0 + 5 + gi * ((SURF.x1 - SURF.x0 - 10) / (spots - 1))
    const ph = (gi * 0.41) % 1
    for (let i = 0; i < 9; i++) {
      const s = k.puff('#f2f4f0', 1, 0, -50, 0, 0)
      s.material.depthWrite = false
      s.userData = { x: gx + (i - 4) * 0.35, z: 2.6, ph, k: i, h: 4.5 + (gi % 3) * 1.4 + (i % 3) * 0.8 }
      geysers.push(s)
    }
  }
  k.anim((t) => {
    for (const s of geysers) {
      if (amp.a < 0.6) {
        s.visible = false
        continue
      }
      s.visible = true
      const u = s.userData as { x: number; z: number; ph: number; k: number; h: number }
      const p = (t * 0.2 + u.ph) % 1
      // взлёт — быстро, падение — медленно
      const up = p < 0.25 ? Math.sin((p / 0.25) * Math.PI * 0.5) : 1 - ((p - 0.25) / 0.75) * 0.9
      const spread = (u.k - 4) * (0.15 + p * 0.6)
      s.position.set(u.x + spread, SEA_Y + 1.2 + up * u.h * (0.7 + (u.k % 3) * 0.15), u.z - p * 1.6)
      s.scale.setScalar(1.6 + p * 4.2 + (u.k % 2) * 0.8)
      s.material.opacity = p < 0.04 ? 0 : 0.32 * Math.pow(1 - p, 0.6)
    }
  })
  // большая волна — белый вал с брызгами
  const big = k.group(0, 0, 0)
  big.visible = false
  for (let i = 0; i < 18; i++) {
    const s = k.puff('#f6f6f0', 1.6, (i - 9) * 0.7, 0.6 + (i % 3) * 0.5, (i % 2) * 0.6, 0.7, big)
    s.material.depthWrite = false
  }
  const crestM = k.mat('#e8ece4', { rough: 0.6 })
  const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.7, 13, 14, 1, false, 0, Math.PI * 1.3), crestM)
  tube.rotation.z = Math.PI / 2
  tube.position.y = 0.6
  big.add(tube)
  return { mesh, amp, geysers, big, far, farMats }
}

// ───────────── массивы ─────────────

function massifs(k: Kit): void {
  const g = k.group()
  const m = k.tex(concreteTex(), [1.6, 1.6], { rough: 0.95 })
  const wet = k.mat('#4a4844', { rough: 0.5 })
  const rnd = prng(2727)
  for (let x = SURF.x0; x < SURF.x1; x += 1.7) {
    for (let row = 0; row < 3; row++) {
      const s = 1.2 + rnd() * 0.5
      const y = -2.4 + row * 0.9 - rnd() * 0.3 + (row === 0 ? -0.4 : 0)
      k.box(s, s, s, row === 0 ? wet : m, x + rnd() * 0.6 + row * 0.4, y, 1.6 + row * -0.0 + (2 - row) * 1.25 + rnd() * 0.4, { parent: g, rx: (rnd() - 0.5) * 24, ry: (rnd() - 0.5) * 40, rz: (rnd() - 0.5) * 24 })
    }
  }
  // низкий парапет на краю дороги
  k.box(SURF.x1 - SURF.x0 + 6, 0.55, 0.4, m, (SURF.x0 + SURF.x1) / 2, 0, 0.9, { parent: g })
  k.bake(g)
}

// ───────────── ресторанчик «Финал» ─────────────

interface Final {
  cloths: THREE.Mesh[]
  lanterns: THREE.Group[]
}

function finalCafe(k: Kit): Final {
  const g = k.group(FINAL.x, 0, 0)
  const deck = k.mat('#7a6248', { rough: 0.85 })
  const bamboo = k.mat('#a08a50', { rough: 0.6 })
  const dark = k.mat('#5a4a30', { rough: 0.8 })
  // помост на сваях над галькой
  k.box(16, 0.12, 7.4, deck, 0, -0.12, 5.0, { parent: g })
  for (let x = -7.5; x <= 7.5; x += 2.5) for (const z of [1.6, 5.0, 8.4]) k.cyl(0.09, 0.09, 2.6, dark, x, -2.6, z, { parent: g, seg: 6 })
  // перила из бамбука
  for (let x = -7.8; x <= 7.8; x += 0.6) k.cyl(0.025, 0.025, 0.9, bamboo, x, 0, 8.6, { parent: g, seg: 5, cast: false })
  k.cyl(0.03, 0.03, 15.8, bamboo, 0, 0.9, 8.6, { parent: g, rz: 90, seg: 6 })
  // кухня-павильон с вывеской
  const wall = k.tex(plaster('#e2d8c2', { worn: 0.5, key: 'final-wall' }), [2, 2], { rough: 0.9 })
  k.box(5, 2.8, 2.6, wall, -4.6, 0, 2.6, { parent: g })
  k.box(5.6, 0.16, 3.2, k.tex(roofTin('#6a6a5e'), [1, 1], { rough: 0.6, metal: 0.2 }), -4.6, 2.8, 2.6, { parent: g, rx: -6 })
  k.box(0.9, 1.9, 0.05, dark, -3.4, 0, 3.92, { parent: g })
  const sign = signTex('shore-final', 2.6, 0.7, [{ text: 'ФИНАЛ', size: 0.46, color: RED, serif: true, ls: 0.2 }], { bg: '#efe6d0', border: INK, worn: 0.35, pad: 0.08 })
  k.plane(2.4, 0.64, k.mat('#ffffff', { map: sign, rough: 0.6 }), -4.6, 2.35, 3.93, { parent: g })
  const sub = signTex('shore-final-sub', 2.6, 0.32, [{ text: 'РЕСТОРАН · ВИНА · ШАШЛЫК', size: 0.12, color: INK, ls: 0.1 }], { bg: '#e8dcc4', border: INK, worn: 0.3, pad: 0.06 })
  k.plane(2.3, 0.28, k.mat('#ffffff', { map: sub, rough: 0.6 }), -4.6, 1.85, 3.93, { parent: g })
  // беседки под камышовой крышей
  const reed = k.mat('#9a8a5a', { rough: 1 })
  for (const [bx, bz] of [[2.0, 6.2], [5.6, 4.4]] as const) {
    for (const [dx, dz] of [[-1.1, -1.1], [1.1, -1.1], [-1.1, 1.1], [1.1, 1.1]]) k.cyl(0.05, 0.05, 2.4, bamboo, bx + dx, 0, bz + dz, { parent: g, seg: 6 })
    const r = new THREE.Mesh(new THREE.ConeGeometry(1.9, 1.1, 4), reed)
    r.position.set(bx, 2.9, bz)
    r.rotation.y = Math.PI / 4
    r.castShadow = true
    g.add(r)
  }
  // бамбуковые столы и стулья
  const top = k.mat('#c8b07a', { rough: 0.7 })
  const tables: [number, number][] = [[2.0, 6.2], [5.6, 4.4], [-1.2, 5.4], [0.8, 3.0], [-1.8, 7.4], [4.0, 7.6]]
  for (const [tx, tz] of tables) {
    k.cyl(0.5, 0.5, 0.04, top, tx, 0.74, tz, { parent: g, seg: 12 })
    for (const [dx, dz] of [[-0.3, -0.3], [0.3, -0.3], [-0.3, 0.3], [0.3, 0.3]]) k.cyl(0.025, 0.025, 0.74, bamboo, tx + dx, 0, tz + dz, { parent: g, seg: 5, cast: false })
    for (const a of [0, 2.1, 4.2]) {
      const cx = tx + Math.cos(a) * 0.8
      const cz = tz + Math.sin(a) * 0.8
      k.cyl(0.2, 0.2, 0.03, top, cx, 0.42, cz, { parent: g, seg: 8 })
      for (const [dx, dz] of [[-0.12, -0.12], [0.12, 0.12], [-0.12, 0.12], [0.12, -0.12]]) k.cyl(0.018, 0.018, 0.42, bamboo, cx + dx, 0, cz + dz, { parent: g, seg: 4, cast: false })
    }
  }
  // один стул опрокинут ветром
  k.cyl(0.2, 0.2, 0.03, top, 6.8, 0.15, 6.6, { parent: g, rx: 70, seg: 8 })
  k.bake(g)
  // скатерти треплет ветер, фонарики раскачиваются
  const clothM = k.mat('#f0ece0', { rough: 0.9, side: THREE.DoubleSide })
  const cloths: THREE.Mesh[] = []
  for (const [tx, tz] of tables.slice(0, 3)) {
    const c = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.5, 6, 3), clothM)
    c.geometry.translate(0, -0.25, 0)
    c.position.set(FINAL.x + tx, 0.78, tz - 0.5)
    c.castShadow = true
    k.root.add(c)
    cloths.push(c)
  }
  const lanterns: THREE.Group[] = []
  const paper = k.mat('#e8d8b0', { rough: 0.8 })
  for (let i = 0; i < 5; i++) {
    const l = k.group(FINAL.x - 6 + i * 3, 2.6, 8.6)
    rod(k, [0, 0, 0], [0, -0.3, 0], 0.005, dark, l, 4)
    k.ball(0.14, paper, 0, -0.42, 0, { parent: l, scale: [1, 1.3, 1], seg: 10 })
    lanterns.push(l)
  }
  k.cyl(0.03, 0.03, 13, dark, FINAL.x, 2.62, 8.6, { rz: 90, seg: 5 })
  return { cloths, lanterns }
}

// ───────────── туннель и цистерны ─────────────

interface Tunnel {
  cars: THREE.Group
}

function tunnel(k: Kit): Tunnel {
  const g = k.group(TUNNEL.x, 0, TUNNEL.z)
  const stone = k.tex(canvasTex('shore-rock', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#6a6458'
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 30, 0.3, 0.3)
    for (let i = 0; i < 40; i++) {
      ctx.strokeStyle = `rgba(30,26,20,${0.3 + rnd() * 0.3})`
      ctx.lineWidth = 1 + rnd() * 2
      ctx.beginPath()
      ctx.moveTo(rnd() * w, rnd() * h)
      ctx.lineTo(rnd() * w, rnd() * h)
      ctx.stroke()
    }
  }), [3, 3], { rough: 1 })
  // скальный отрог, в который входит дорога
  const rock = k.group(0, 0, 0, { parent: g })
  // отрог накрывает путь за порталом (поезд уходит в гору) и спускается к шоссе
  boulder(k, stone, 8, 1.5, 1.1, 6.5, { parent: rock, seed: 3, scale: [1.3, 0.95, 0.7] })
  boulder(k, stone, 15, 0, -1, 7, { parent: rock, seed: 5, scale: [1.0, 1.1, 0.8] })
  boulder(k, stone, 6, 6, -4, 5, { parent: rock, seed: 7, scale: [1.0, 1.0, 1.0] })
  // портал: тёсаная арка, тёмное жерло
  const portal = k.mat('#8a8070', { rough: 0.9 })
  const pts: [number, number][] = [
    [-3.4, 0],
    [3.4, 0],
    [3.4, 6.4],
    [-3.4, 6.4],
  ]
  const hole: [number, number][] = []
  for (let i = 0; i <= 16; i++) {
    const a = Math.PI * (i / 16)
    hole.push([Math.cos(a) * 2.4, 3.2 + Math.sin(a) * 2.4])
  }
  hole.push([-2.4, 1.6], [2.4, 1.6])
  // портал смотрит навстречу поезду (в −X); путь — по z = −10,4
  const pg = k.group(-0.6, 0, 1.1, { parent: g, ry: -90 })
  k.extrude(pts, 1.2, portal, 0, 1.6, 0, { parent: pg, holes: [hole.reverse()] })
  // жерло — чёрная глубина
  const dark = k.mat('#0a0908', { rough: 1 })
  k.box(4.8, 4.8, 8, dark, 0, 1.6, -4.6, { parent: pg })
  k.box(7.6, 0.4, 1.6, portal, 0, 8.0, -0.6, { parent: pg })
  const date = signTex('shore-tunnel', 1.6, 0.4, [{ text: '1902', size: 0.26, color: '#2a2622', serif: true }], { bg: '#a89c88', worn: 0.4, pad: 0.06 })
  k.plane(1.2, 0.3, k.mat('#ffffff', { map: date, rough: 0.8 }), 0, 7.2, 0.02, { parent: pg })
  k.bake(g)
  // цистерны «нефтяного маршрута» — идут в +X, в туннель (ось пути: z = −10,4)
  const cars = k.group(0, 1.6, -10.4)
  const black = k.mat('#1e1c1a', { rough: 0.55, metal: 0.3 })
  const frameM = k.mat('#2a2622', { rough: 0.7 })
  for (let i = 0; i < 4; i++) {
    const c = k.group(-i * 8.6, 0, 0, { parent: cars })
    k.box(7.6, 0.3, 2.0, frameM, 0, 0.75, 0, { parent: c })
    const tank = k.cyl(1.05, 1.05, 7.0, black, 0, 1.05 + 1.05, 0, { parent: c, rz: 90, seg: 16 })
    tank.position.set(-3.5 + 3.5, 2.1, 0)
    k.cyl(0.4, 0.4, 0.5, black, 0, 3.1, 0, { parent: c, seg: 10 })
    for (const wx of [-2.6, -1.6, 1.6, 2.6]) for (const s of [-1, 1]) k.cyl(0.45, 0.45, 0.12, frameM, wx, 0.45, s * 0.76, { parent: c, rx: 90, seg: 12 })
    for (const s of [-1, 1]) k.cyl(0.12, 0.14, 0.3, frameM, s * 4.0, 0.95, 0, { parent: c, rz: 90, seg: 8 })
  }
  k.bake(cars)
  return { cars }
}

// ───────────── фотограф ─────────────

function photoStand(k: Kit): THREE.Group {
  const g = k.group(PHOTO.x, 0, 0)
  const wood = k.mat('#5a4632', { rough: 0.8 })
  // расписной задник на двух шестах — лицом к морю, к аппарату
  for (const s of [-1, 1]) k.cyl(0.05, 0.06, 3.0, wood, s * 1.7, 0, -0.42, { parent: g, seg: 6 })
  k.plane(3.3, 2.4, k.mat('#ffffff', { map: backdropTex(), rough: 0.9, side: THREE.DoubleSide }), 0, 1.65, -0.4, { parent: g })
  // табурет для клиента — пустой
  k.cyl(0.18, 0.18, 0.04, wood, 0.2, 0.45, 0.35, { parent: g, seg: 10 })
  for (const [dx, dz] of [[-0.1, -0.1], [0.1, 0.1], [-0.1, 0.1], [0.1, -0.1]]) k.cyl(0.015, 0.015, 0.45, wood, 0.2 + dx, 0, 0.35 + dz, { parent: g, seg: 4, cast: false })
  // тренога с аппаратом на краю обочины, чёрное покрывало треплет ветер
  const tri = k.group(0.0, 0, 2.3, { parent: g, ry: 180 })
  const ty = beachY(PHOTO.x, 2.3)
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2
    rod(k, [Math.cos(a) * 0.35, ty, Math.sin(a) * 0.35], [0, 1.35, 0], 0.016, wood, tri, 5)
  }
  const cam = k.mat('#2a1e16', { rough: 0.5 })
  k.box(0.3, 0.28, 0.36, cam, 0, 1.35, 0, { parent: tri })
  k.cyl(0.08, 0.06, 0.16, k.mat('#8a7a5a', { rough: 0.3, metal: 0.7 }), 0, 1.49, 0.24, { parent: tri, rx: 90, seg: 10 })
  const cloth = k.mat('#141210', { rough: 1, side: THREE.DoubleSide })
  const c = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.7, 4, 4), cloth)
  c.position.set(0, 1.3, -0.25)
  c.rotation.x = 0.4
  tri.add(c)
  // вывеска на столбе у дороги
  const sign = signTex('shore-photo', 1.6, 0.4, [{ text: 'ФОТОГРАФ', size: 0.22, color: '#efe6d0', serif: true, ls: 0.12 }], { bg: '#2a2622', border: '#c9a24a', worn: 0.3, pad: 0.08 })
  k.cyl(0.04, 0.04, 2.4, wood, -2.4, 0, -0.5, { parent: g, seg: 5 })
  k.plane(1.2, 0.3, k.mat('#ffffff', { map: sign, rough: 0.6 }), -2.4, 2.05, -0.46, { parent: g })
  return g
}

// ───────────── вывеска ботанического сада ─────────────

function gardenSign(k: Kit): void {
  const g = k.group(SIGN.x, 0, -6.6)
  const wood = k.mat('#4e3c2a', { rough: 0.8 })
  for (const s of [-1, 1]) k.box(0.18, 3.4, 0.18, wood, s * 1.9, 0, 0, { parent: g })
  k.box(4.3, 1.5, 0.1, wood, 0, 2.0, -0.02, { parent: g })
  const t = signTex('shore-botsad', 4.2, 1.4, [
    { text: 'БАТУМСКИЙ', size: 0.36, color: '#efe6d0', serif: true, ls: 0.14 },
    { text: 'БОТАНИЧЕСКИЙ САД', size: 0.3, color: '#efe6d0', serif: true, ls: 0.06 },
    { text: '→ 2 версты', size: 0.18, color: '#e8c070', serif: true },
  ], { bg: '#2e3a2a', border: '#c9a24a', worn: 0.35, pad: 0.08 })
  k.plane(4.1, 1.38, k.mat('#ffffff', { map: t, rough: 0.6 }), 0, 2.75, 0.04, { parent: g })
  k.bake(g)
}

// ───────────── лодки, штормовой сигнал ─────────────

function boats(k: Kit): void {
  const g = k.group(BOATS.x, 0, 0)
  const tar = k.mat('#2e2a26', { rough: 0.7 })
  const white = k.mat('#e8e2d2', { rough: 0.7 })
  const red = k.mat(RED, { rough: 0.6 })
  const wood = k.mat('#7a6248', { rough: 0.8 })
  // корпус: половина эллипсоида килем вниз, белый борт с красной полосой, банки
  const hullGeo = new THREE.SphereGeometry(1, 18, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2)
  for (const [x, z, r, over] of [[-3, 3.0, 20, false], [1.2, 2.7, -10, true], [5, 3.4, 6, false], [8.8, 2.8, -24, true]] as const) {
    const y = beachY(BOATS.x + x, z)
    const b = k.group(x, y + (over ? 0.02 : 0.5), z, { parent: g, ry: r + 90 })
    const hull = new THREE.Mesh(hullGeo, white)
    hull.scale.set(2.3, 0.55, 0.8)
    hull.castShadow = hull.receiveShadow = true
    const keel = new THREE.Mesh(hullGeo, tar)
    keel.scale.set(2.25, 0.42, 0.74)
    keel.position.y = -0.08
    const top = k.group(0, 0, 0, { parent: b })
    top.add(hull, keel)
    const band = new THREE.Mesh(new THREE.TorusGeometry(1, 0.035, 4, 32), red)
    band.rotation.x = Math.PI / 2
    band.scale.set(2.3, 0.8, 1)
    band.position.y = -0.05
    top.add(band)
    for (const bx of [-0.8, 0.3, 1.2]) k.box(0.18, 0.04, 1.4, wood, bx, -0.18, 0, { parent: top })
    // перевёрнутые — килем вверх
    if (over) top.rotation.z = Math.PI
  }
  // вёсла на гальке
  for (const [x, z, r] of [[-1, 4.6, 30], [-0.6, 4.9, 24], [7, 5.0, -10]] as const) k.box(3.0, 0.05, 0.12, wood, x, beachY(BOATS.x + x, z) + 0.03, z, { parent: g, ry: r })
  // мачта со штормовым сигналом: два чёрных конуса вершинами вместе — «шторм»
  const iron = k.mat('#22201c', { rough: 0.6, metal: 0.3 })
  k.cyl(0.08, 0.12, 9, iron, 13, -0.5, 1.4, { parent: g, seg: 8 })
  k.box(3, 0.08, 0.08, iron, 13, 7.6, 1.4, { parent: g })
  const black = k.mat('#141210', { rough: 0.8 })
  const c1 = new THREE.Mesh(new THREE.ConeGeometry(0.55, 0.9, 12), black)
  c1.position.set(14.2, 6.6, 1.4)
  c1.rotation.z = Math.PI
  const c2 = new THREE.Mesh(new THREE.ConeGeometry(0.55, 0.9, 12), black)
  c2.position.set(14.2, 5.5, 1.4)
  for (const c of [c1, c2]) {
    c.castShadow = true
    g.add(c)
  }
  for (const y of [6.15, 7.05]) rod(k, [14.2, y, 1.4], [14.2, y + 0.5, 1.4], 0.01, iron, g, 4)
  // доска с объявлением
  const notice = signTex('shore-notice', 1.4, 1.0, [
    { text: 'ШТОРМ', size: 0.24, color: RED, serif: true, ls: 0.12 },
    { text: 'купаться и выходить', size: 0.09, color: INK, serif: true },
    { text: 'в море на лодках', size: 0.09, color: INK, serif: true },
    { text: 'ВОСПРЕЩАЕТСЯ', size: 0.13, color: INK, serif: true, ls: 0.06 },
  ], { bg: '#ece4d0', border: INK, worn: 0.3, pad: 0.06 })
  k.cyl(0.04, 0.05, 2.0, iron, 11, -0.4, 0.8, { parent: g, seg: 6 })
  k.plane(1.1, 0.8, k.mat('#ffffff', { map: notice, rough: 0.7 }), 11, 1.2, 0.85, { parent: g })
  k.bake(g)
}

// ───────────── дали: Махинджаури, Батум, Чорох ─────────────

interface Far {
  flash: THREE.Sprite
  flashLight: THREE.PointLight
  mist: THREE.Sprite[]
}

function distance(k: Kit): Far {
  // Махинджаури: домики под черепицей, станционный навес, кипарисы
  const m = k.group(MAHIN.x, 0, -10)
  const wall = k.tex(plaster('#e6dcc6', { worn: 0.4, key: 'mahin-wall' }), [2, 2], { rough: 0.9 })
  const roofM = k.tex(roofTin('#7a6a5e'), [1, 1], { rough: 0.6, metal: 0.2 })
  const rnd = prng(66)
  for (let i = 0; i < 9; i++) {
    const x = i * 6 + rnd() * 2
    const z = -4 - rnd() * 10
    const w = 4 + rnd() * 3
    const h = 3 + rnd() * 3
    k.box(w, h, 4, wall, x, 0, z, { parent: m })
    k.box(w + 0.6, 0.3, 4.6, roofM, x, h, z, { parent: m })
  }
  k.bake(m)
  // берег на юг: холмы вдоль моря до Батума, всё в дымке
  const hillT = slopeTex('shore-far', '#6a7a52')
  for (const [x, z, r, h] of [[300, -120, 90, 40], [370, -130, 80, 46]] as const) mountain(k, x, z, r, h, { tex: hillT, seed: Math.round(x) })
  // Батум на низком мысу: дома, минарет, купол собора, маяк; в порту мачты
  const b = k.group(440, 0, -18)
  const walls = [k.mat('#ddd4c2', { rough: 0.9 }), k.mat('#c8bea8', { rough: 0.9 }), k.mat('#e8e2d2', { rough: 0.9 })]
  const roofs = k.mat('#6a5e54', { rough: 0.8 })
  for (let i = 0; i < 60; i++) {
    const w = 4 + rnd() * 7
    const h = 4 + rnd() * 10
    const x = -50 + rnd() * 90
    const z = -36 + rnd() * 48
    k.box(w, h, 5 + rnd() * 6, walls[i % 3], x, 0, z, { parent: b })
    k.box(w + 0.6, 0.6, 6 + rnd() * 5, roofs, x, h, z, { parent: b })
  }
  k.cyl(0.9, 1.1, 26, walls[2], -24, 0, -12, { parent: b, seg: 10 })
  k.cyl(0.0, 1.0, 3, walls[2], -24, 26, -12, { parent: b, seg: 10 })
  k.cyl(5, 5, 8, walls[0], 6, 0, -20, { parent: b, seg: 16 })
  k.ball(5, walls[1], 6, 8, -20, { parent: b, seg: 16 })
  k.cyl(1.4, 2.0, 22, walls[2], 40, 0, 24, { parent: b, seg: 10 })
  k.cyl(1.6, 1.6, 2, k.mat('#2a2826', { rough: 0.5 }), 40, 22, 24, { parent: b, seg: 10 })
  for (const x of [-10, -4, 2]) k.cyl(0.25, 0.3, 16, k.mat('#3a3028', { rough: 0.8 }), x, 0, 16, { parent: b, seg: 5 })
  k.bake(b)
  // зарница над Батумом (fx thunder)
  const flash = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDisc('#f4f0ff'), transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }))
  flash.position.set(470, 70, -90)
  flash.scale.set(240, 130, 1)
  k.root.add(flash)
  const flashLight = new THREE.PointLight(new THREE.Color('#dce4ff'), 0, 400, 1.0)
  flashLight.position.set(430, 70, 30)
  k.root.add(flashLight)
  // устье Чороха: река выходит к морю, туман поднимается из долины клубами
  const vx = CHOROKH.x
  k.plane(26, 160, k.mat('#8a9a98', { rough: 0.25, metal: 0.25 }), vx, -0.2, -80, { rx: -90 })
  // клубы встают из разрыва хребтов на заднике (там написана долина) и тянутся вверх пологими прядями
  const mist: THREE.Sprite[] = []
  for (let i = 0; i < 18; i++) {
    const s = k.puff('#d8dad4', 1, 652, 30, -148 + (i % 6) * 7 - Math.floor(i / 6) * 3, 0.0)
    s.userData.r = 4 + (i % 4) * 2.2
    s.material.depthWrite = false
    mist.push(s)
  }
  return { flash, flashLight, mist }
}

// ───────────── тучи и голубая прослойка ─────────────

interface Sky {
  clouds: THREE.Sprite[]
  blue: THREE.Mesh
  backdrop: THREE.Mesh
  southBack: THREE.Mesh
}

function sky(k: Kit): Sky {
  const clouds: THREE.Sprite[] = []
  const rnd = prng(1313)
  for (let i = 0; i < 26; i++) {
    const dark = rnd() < 0.6
    const s = k.puff(dark ? '#3a3e3a' : '#6a6e68', 60 + rnd() * 80, -80 + rnd() * 520, i % 3 === 0 ? 112 + rnd() * 20 : 50 + rnd() * 36, -280 + rnd() * 420, 0)
    s.material.depthWrite = false
    s.material.fog = false
    s.scale.set(90 + rnd() * 90, 26 + rnd() * 20, 1)
    s.userData.v = 1.5 + rnd() * 2
    s.userData.x0 = s.position.x
    clouds.push(s)
  }
  // штормовой горизонт над морем — написанный задник: тучи громадами, меж ними узкая голубая полоса
  const horizon = canvasTex('shore-horizon', 1024, 320, (ctx, w, h, rnd2) => {
    const g = ctx.createLinearGradient(0, 0, 0, h)
    g.addColorStop(0, '#2c322e')
    g.addColorStop(0.45, '#4a524c')
    g.addColorStop(0.5, '#9ec0d8')
    g.addColorStop(0.53, '#cfe0ea')
    g.addColorStop(0.57, '#5a625c')
    g.addColorStop(0.85, '#7a807a')
    g.addColorStop(1, '#a4a89e')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    // клочья туч сверху и снизу полосы
    for (let i = 0; i < 160; i++) {
      const up = i % 2 === 0
      const y = up ? rnd2() * h * 0.46 : h * 0.55 + rnd2() * h * 0.3
      const r = 20 + rnd2() * 60
      const cg = ctx.createRadialGradient(0, 0, 0, 0, 0, r)
      const dark = up ? `rgba(36,42,38,${0.35 + rnd2() * 0.4})` : `rgba(60,66,62,${0.3 + rnd2() * 0.4})`
      cg.addColorStop(0, dark)
      cg.addColorStop(1, 'rgba(40,46,42,0)')
      ctx.save()
      ctx.translate(rnd2() * w, y)
      ctx.scale(2.6, 0.7)
      ctx.fillStyle = cg
      ctx.fillRect(-r, -r, r * 2, r * 2)
      ctx.restore()
    }
    // светлая кромка туч над полосой
    for (let i = 0; i < 40; i++) {
      ctx.fillStyle = `rgba(200,206,196,${0.1 + rnd2() * 0.2})`
      ctx.beginPath()
      ctx.ellipse(rnd2() * w, h * (0.44 + rnd2() * 0.04), 20 + rnd2() * 60, 3 + rnd2() * 4, 0, 0, Math.PI * 2)
      ctx.fill()
    }
  })
  const backdrop = k.plane(1500, 340, new THREE.MeshBasicMaterial({ map: horizon, fog: false, transparent: true, opacity: 0 }), 80, 160, 450, { ry: 180 })
  // юг за Батумом — написанный задник: горы Аджарии, долина Чороха в тумане, тучи с турецкой границы
  const south = canvasTex('shore-south', 1024, 384, (ctx, w, h, rnd2) => {
    const g = ctx.createLinearGradient(0, 0, 0, h)
    g.addColorStop(0, '#2a302c')
    g.addColorStop(0.35, '#464e48')
    g.addColorStop(0.62, '#6a706a')
    g.addColorStop(1, '#787c74')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    // тучи
    for (let i = 0; i < 90; i++) {
      const r = 30 + rnd2() * 70
      const cg = ctx.createRadialGradient(0, 0, 0, 0, 0, r)
      cg.addColorStop(0, `rgba(30,34,32,${0.3 + rnd2() * 0.4})`)
      cg.addColorStop(1, 'rgba(30,34,32,0)')
      ctx.save()
      ctx.translate(rnd2() * w, rnd2() * h * 0.45)
      ctx.scale(2.4, 0.6)
      ctx.fillStyle = cg
      ctx.fillRect(-r, -r, r * 2, r * 2)
      ctx.restore()
    }
    // хребты: дальний светлее, ближний темнее; разрыв — долина Чороха
    const ridge = (base: number, amp: number, color: string, gapX: number) => {
      ctx.fillStyle = color
      ctx.beginPath()
      ctx.moveTo(0, h)
      for (let x = 0; x <= w * 0.72; x += 8) {
        const gap = Math.exp(-Math.pow((x - gapX) / 40, 2)) * amp * 0.8
        const y = base - amp * (0.5 + 0.3 * Math.sin(x * 0.013 + base) + 0.2 * Math.sin(x * 0.041)) + gap
        ctx.lineTo(x, y)
      }
      ctx.lineTo(w * 0.74, h * 0.74)
      ctx.lineTo(w * 0.74, h)
      ctx.closePath()
      ctx.fill()
    }
    ridge(h * 0.6, h * 0.28, '#3c443e', w * 0.42)
    ridge(h * 0.7, h * 0.22, '#262e28', w * 0.4)
    // туман в долине — пологими прядями по разрыву хребтов (не сплошным комом)
    for (let i = 0; i < 16; i++) {
      const r = 14 + rnd2() * 12
      const cg = ctx.createRadialGradient(0, 0, 0, 0, 0, r)
      cg.addColorStop(0, `rgba(200,204,198,${0.12 + rnd2() * 0.14})`)
      cg.addColorStop(1, 'rgba(200,204,198,0)')
      ctx.save()
      ctx.translate(w * 0.4 + (rnd2() - 0.5) * 120, h * (0.5 + rnd2() * 0.2))
      ctx.scale(2.6, 0.8)
      ctx.fillStyle = cg
      ctx.fillRect(-r, -r, r * 2, r * 2)
      ctx.restore()
    }
    // море справа до горизонта
    ctx.fillStyle = '#3e4844'
    ctx.fillRect(w * 0.72, h * 0.72, w * 0.28, h * 0.28)
  })
  const southM = new THREE.MeshBasicMaterial({ map: south, fog: false, transparent: true, opacity: 0 })
  const southBack = k.plane(560, 150, southM, 660, 50, -80, { ry: -90 })
  // «Голубая прослойка в небе все уменьшалась» — узкая полоса чистого неба меж туч
  const blue = k.plane(700, 12, new THREE.MeshBasicMaterial({ color: new THREE.Color('#8ab4d4'), fog: false, transparent: true, opacity: 0.9, depthWrite: false }), 120, 96, -280)
  blue.renderOrder = -1
  return { clouds, blue, backdrop, southBack }
}

// ───────────── автобус ─────────────

interface Bus {
  root: THREE.Group
  body: THREE.Group
  wheels: THREE.Group[]
  lights: THREE.PointLight[]
  glow: THREE.Mesh[]
}

/** Открытый автобус-шарабан: капот, скамьи рядами, тент на стойках, фары. Едет в +X. */
function bus(k: Kit): Bus {
  const root = k.group(0, 0, -3.4)
  const body = k.group(0, 0, 0, { parent: root })
  const paint = k.mat('#2e3a34', { rough: 0.45, metal: 0.2 })
  const black = k.mat('#161412', { rough: 0.5 })
  const leather = k.mat('#3a2a1e', { rough: 0.7 })
  const brass = k.mat('#c9a24a', { rough: 0.3, metal: 0.85 })
  // рама, кузов, капот с радиатором
  k.box(6.4, 0.3, 1.9, black, 0, 0.62, 0, { parent: body })
  k.box(4.6, 0.5, 2.0, paint, -0.7, 0.9, 0, { parent: body })
  k.box(1.5, 0.75, 1.2, paint, 2.4, 0.9, 0, { parent: body })
  k.box(0.08, 0.8, 1.1, brass, 3.18, 0.88, 0, { parent: body })
  for (const s of [-1, 1]) {
    const fender = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.06, 4, 12, Math.PI), black)
    fender.position.set(2.1, 0.5, s * 0.95)
    body.add(fender)
    const f2 = fender.clone()
    f2.position.set(-1.9, 0.5, s * 0.95)
    body.add(f2)
  }
  // скамьи рядами, спинки
  for (let i = 0; i < 4; i++) {
    const x = 0.9 - i * 1.0
    soft(k, 0.42, 0.12, 1.8, 0.04, leather, x, 1.36, 0, body)
    soft(k, 0.1, 0.45, 1.8, 0.04, leather, x - 0.24, 1.42, 0, body)
  }
  // руль
  const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.02, 6, 16), black)
  wheel.position.set(1.4, 1.95, 0.42)
  wheel.rotation.y = Math.PI / 2
  wheel.rotation.x = 0.5
  body.add(wheel)
  // тент на шести стойках
  for (const x of [1.45, -0.8, -2.9]) for (const s of [-1, 1]) k.cyl(0.03, 0.03, 1.6, black, x, 1.38, s * 0.95, { parent: body, seg: 5 })
  k.box(4.6, 0.06, 2.1, k.mat('#c8bc9a', { rough: 0.9 }), -0.7, 2.98, 0, { parent: body })
  k.bake(body)
  // фары
  const glow: THREE.Mesh[] = []
  const lampM = k.glow('#fff0c0')
  for (const s of [-1, 1]) {
    k.cyl(0.13, 0.13, 0.16, brass, 3.1, 1.25, s * 0.55, { parent: body, rz: 90, seg: 12 })
    const g = k.ball(0.11, lampM, 3.2, 1.33, s * 0.55, { parent: body, seg: 10, cast: false })
    glow.push(g)
  }
  const lights: THREE.PointLight[] = []
  const inner = new THREE.PointLight(new THREE.Color('#ffd8a0'), 0, 7, 1.3)
  inner.position.set(-0.6, 2.6, 0)
  root.add(inner)
  lights.push(inner)
  for (const dx of [6, 14]) {
    const l = new THREE.PointLight(new THREE.Color('#ffe6b0'), 0, 14, 1.4)
    l.position.set(dx, 1.0, 0)
    root.add(l)
    lights.push(l)
  }
  // колёса
  const wheels: THREE.Group[] = []
  for (const x of [2.1, -1.9])
    for (const s of [-1, 1]) {
      const w = k.group(x, 0.48, s * 0.98, { parent: root })
      const tyre = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.11, 8, 18), black)
      w.add(tyre)
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.1, 10), k.mat('#6a6058', { rough: 0.4, metal: 0.6 }))
      hub.rotation.x = Math.PI / 2
      w.add(hub)
      wheels.push(w)
    }
  return { root, body, wheels, lights, glow }
}

// ───────────── шакалы ─────────────

function jackals(k: Kit): THREE.Group {
  const g = k.group()
  const fur = k.mat('#4a3e30', { rough: 1 })
  const eye = k.glow('#e8ff90')
  for (const [x, z, r] of [[57, -13.4, 30], [60.5, -14.6, -30], [54.6, -15.4, 10]] as const) {
    const y = (-z - 7.6) * Math.tan(30 * D2R) - 0.25
    const j = k.group(x, y, z, { parent: g, ry: r })
    k.ball(0.22, fur, 0, 0.42, 0, { parent: j, scale: [0.7, 0.6, 1.4], seg: 8 })
    k.ball(0.12, fur, 0, 0.62, 0.34, { parent: j, scale: [0.8, 0.8, 1.2], seg: 8 })
    k.cyl(0.0, 0.05, 0.16, fur, 0, 0.62, 0.52, { parent: j, rx: 90, seg: 6 })
    for (const s of [-1, 1]) {
      k.cyl(0.0, 0.04, 0.12, fur, s * 0.06, 0.72, 0.3, { parent: j, seg: 4 })
      k.ball(0.03, eye, s * 0.045, 0.66, 0.44, { parent: j, seg: 6, cast: false })
      const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDisc('#e8ff90'), transparent: true, opacity: 0.8, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }))
      halo.position.set(s * 0.045, 0.66, 0.46)
      halo.scale.setScalar(0.16)
      j.add(halo)
      for (const dz of [-0.2, 0.2]) k.cyl(0.025, 0.03, 0.32, fur, s * 0.08, 0.0, dz, { parent: j, seg: 5 })
    }
    k.cyl(0.03, 0.05, 0.3, fur, 0, 0.4, -0.36, { parent: j, rx: -120, seg: 5 })
  }
  return g
}

// ───────────── открытое море: пароход «Ленин», фелюга ─────────────

interface Ships {
  steamer: THREE.Group
  smoke: THREE.Sprite[]
  felucca: THREE.Group
}

function ships(k: Kit): Ships {
  // «Пароход «Ленин», чадя двумя своими трубами и тяжело оседая на корму»
  const steamer = k.group(...STEAMER)
  const hullM = k.mat('#1e1e1c', { rough: 0.6, metal: 0.2 })
  const white = k.mat('#e8e4d8', { rough: 0.7 })
  const red = k.mat(RED, { rough: 0.6 })
  const hull = new THREE.Shape()
  hull.moveTo(-26, 0)
  hull.lineTo(22, 0)
  hull.quadraticCurveTo(29, 0.5, 31, 5)
  hull.lineTo(-27, 5)
  hull.quadraticCurveTo(-29, 2, -26, 0)
  const hg = new THREE.ExtrudeGeometry(hull, { depth: 9, bevelEnabled: false })
  hg.translate(0, -1.5, -4.5)
  const hm = new THREE.Mesh(hg, hullM)
  hm.castShadow = true
  steamer.add(hm)
  k.box(57, 0.6, 9.2, red, 1, -1.6, 0, { parent: steamer })
  k.box(30, 3, 7, white, -3, 3.5, 0, { parent: steamer })
  k.box(14, 2.4, 6, white, 2, 6.5, 0, { parent: steamer })
  for (const x of [-6, 5]) {
    k.cyl(1.2, 1.3, 8, k.mat('#2a2826', { rough: 0.5 }), x, 6.5, 0, { parent: steamer, seg: 12 })
    k.cyl(1.25, 1.25, 1.2, red, x, 12.6, 0, { parent: steamer, seg: 12 })
  }
  for (const x of [-20, 18]) k.cyl(0.25, 0.3, 14, hullM, x, 3.5, 0, { parent: steamer, seg: 6 })
  const name = signTex('shore-lenin', 4, 0.8, [{ text: 'ЛЕНИН', size: 0.5, color: '#efe6d0', ls: 0.2 }], { bg: '#1e1e1c', worn: 0.3, pad: 0.06 })
  k.plane(6, 1.2, k.mat('#ffffff', { map: name, rough: 0.6 }), 20, 2.4, 4.56, { parent: steamer })
  k.bake(steamer)
  const smoke: THREE.Sprite[] = []
  for (let i = 0; i < 16; i++) {
    const s = k.puff('#2a2826', 6, 0, 0, 0, 0)
    s.material.depthWrite = false
    smoke.push(s)
  }
  // фелюга под парусом
  const felucca = k.group(...FELUCCA)
  const wood = k.mat('#4a3a2a', { rough: 0.8 })
  k.ball(1, wood, 0, 0.3, 0, { parent: felucca, scale: [3, 0.6, 1.0] })
  k.cyl(0.07, 0.09, 6, wood, 0.4, 0.4, 0, { parent: felucca, seg: 6 })
  k.extrude(
    [
      [0.5, 1.2],
      [3.0, 1.0],
      [0.5, 6.2],
    ],
    0.03,
    k.mat('#d8ccb0', { rough: 0.9, side: THREE.DoubleSide }),
    0,
    0,
    0.02,
    { parent: felucca },
  )
  return { steamer, smoke, felucca }
}

// ───────────── люди ─────────────

function people(k: Kit, views: Record<string, View3D>, S: Sea, B: Bus, T: Tunnel, F: Far, Sh: Ships, Fi: Final, Sky: Sky, lnd: Land): void {
  let clock = 0
  k.anim((t) => (clock = t))
  const CM = popovaMats(k)
  const V = van(k, VAN_AT.north.x, VAN_Z, 180, { CM })
  const adzhar = doll(k, ADZHAR, 0, 0, SITP(VAN.box, { turn: 90, armL: [44, 10, 50, -20], armR: [44, -10, 50, -20] }), { parent: V.root })
  adzhar.place(vanSeat(0)[0], vanSeat(0)[2], 90)
  const ride = doll(k, FYODOR_RAGGED, 0, 0, SITP(VAN.box, { turn: 90 }), { parent: V.root })
  ride.place(vanSeat(1)[0], vanSeat(1)[2], 90)
  const Rr = raggedFyodor(k, ride)
  Rr.jacketAt('none')
  Rr.axe.visible = true
  for (const s of [-1, 1]) k.cyl(0.03, 0.05, 0.34, k.mat('#a08a66', { rough: 0.9 }), s * 0.05, 0.5, -0.1, { parent: adzhar.torso, rx: 160, seg: 6 })
  const whip = inHand(k, adzhar, 'R', 0, -0.04, 0.03)
  rod(k, [0, 0, 0], [0.05, 0.9, 0.35], 0.008, k.mat('#2a2018', { rough: 0.6 }), whip, 5)
  // отец Федор пешком (на пляже, на шоссе)
  const fyo = doll(k, FYODOR_RAGGED, STOP_X, 0, STAND)
  const R = raggedFyodor(k, fyo)
  R.jacketAt('none')
  const wet = doll(k, FYODOR_WET, STOP_X, -3, STAND)
  const Rw = raggedFyodor(k, wet)
  Rw.jacketAt('none')
  // в автобусе: шофёр, отец Федор с краю (у моря), курортники
  const busRiders: Doll[] = []
  const drv = doll(k, CHAUFFEUR, 1.4, -0.42, SITP(1.48, { turn: 90, armL: [60, 10, 40, -10], armR: [60, -10, 40, -10] }), { parent: B.root })
  const fBus = doll(k, FYODOR_RAGGED, -1.1, 0.55, SITP(1.48, { turn: 90, head: [20, -6, 0] }), { parent: B.root })
  raggedFyodor(k, fBus).jacketAt('lap')
  busRiders.push(drv, fBus)
  BUS_FOLK.forEach((L, i) => busRiders.push(doll(k, L, [0.9, -0.1, -2.1][i], [0.5, -0.5, -0.45][i], SITP(1.48, { turn: 90 }), { parent: B.root })))
  // фотограф у задника
  const photographer = doll(k, PHOTOGRAPHER, PHOTO.x + 1.2, 1.0, { ...STAND, turn: -30, armL: [-10, 20, 50, 30], armR: [-10, -20, 50, 30], head: [0, 6, 0] })
  k.talker('fyodor', fyo)
  k.talker('fyodor', ride)
  k.talker('fyodor', fBus)
  k.talker('fyodor', wet)
  // стулья: на обочине у фургона, потом на пляже
  const roadSpots: ChairSpot[] = []
  const beachSpots: ChairSpot[] = []
  for (let i = 0; i < 12; i++) {
    roadSpots.push({ x: STOP_X - 4.6 + (i % 6) * 0.62, y: 0, z: 0.2 + Math.floor(i / 6) * 0.75 - 0.4, turn: 180 + ((i * 41) % 50) - 25 })
    const bx = STOP_X - 1.9 + (i % 4) * 0.68 + (Math.floor(i / 4) % 2) * 0.3
    const bz = 2.5 + Math.floor(i / 4) * 0.8
    beachSpots.push({ x: bx, y: beachY(bx, bz), z: bz, turn: [20, -30, 160, 40, -150, 10, 70, 200, -20, 130, -60, 30][i] })
  }
  const set = chairSet(k, CM, roadSpots, k.root)
  const debris = debrisPile(k, CM, STOP_X - 3.4, beachY(STOP_X, 4.2) - 0.02, 4.2, 0.95, 54)
  const pileAt = (n: number) => debris.pieces.forEach((p, i) => (p.visible = i < n))
  // вода у ног и пена
  const swash = k.group(STOP_X - 1, 0, 0)
  const foamM = k.mat('#eef0ea', { rough: 0.6, transparent: true, opacity: 0.8 })
  for (let i = 0; i < 6; i++) {
    const f = k.ball(0.9 + (i % 3) * 0.3, foamM, -3 + i * 1.3, beachY(STOP_X, 4.5) + 0.02, 4.4 + (i % 2) * 0.5, { parent: swash, scale: [1.6, 0.06, 0.8], seg: 10, cast: false })
    void f
  }
  swash.visible = false

  // ── флаги ──
  let vSt = '-'
  let vanX = VAN_AT.north.x
  let vanSpeed = 0
  let vanTurn = 180
  let dist = 0
  let fSt = '-'
  let chopSt = '-'
  let chairsSt = '-'
  let busOn = false
  // ночью автобус вступает сразу у полосы прибоя (SURF) — «под самым боком набегал легкий прибой»
  let busX = SURF.x0 + 4
  let trainOn = false
  let trainX = -40
  let swing = false
  const put = (d: Doll, x: number, z: number, turn: number, pose: Pose, y = 0) => {
    d.place(x, z, turn).set({ ...STAND, ...pose })
    d.root.position.y = y
    d.update(clock, 0)
  }
  const setVan = (s: string) => {
    if (s === vSt) return
    vSt = s
    const st = VAN_AT[s]
    V.root.visible = !!st
    if (!st) return
    vanX = st.x
    vanSpeed = st.speed
    vanTurn = st.turn
    V.root.rotation.y = vanTurn * D2R
    V.root.position.set(vanX, 0, VAN_Z)
    V.setLoad(s === 'north' ? 0 : s === 'stop' || s === 'leave' ? 0 : 12)
    ride.root.visible = s !== 'north' && s !== 'stop' && s !== 'leave' ? true : s === 'north'
    if (s === 'stop' || s === 'leave') ride.root.visible = false
    if (s === 'leave') void adzhar.pose({ armR: [150, -20, 30, 0] }, 0.3).then(() => void adzhar.pose({ armR: [44, -10, 50, -20] }, 0.4))
  }
  const setFyodor = (s: string) => {
    if (s === fSt) return
    fSt = s
    fyo.root.visible = s !== '' && s !== 'trudge' && s !== 'bus' && s !== 'ride'
    wet.root.visible = s === 'trudge'
    swing = s === 'chop'
    R.axeHand.visible = s === 'axe' || s === 'hit' || s === 'chop' || s === 'stun'
    R.axe.visible = s === 'unload'
    const by = (x: number, z: number) => beachY(x, z)
    switch (s) {
      case 'unload':
        // «дрожа и спотыкаясь, стал выгружать стулья»
        put(fyo, STOP_X - 3.0, -2.4, 160, { bow: 22, armL: CARRY, armR: CARRY, head: [0, 10, 0] })
        break
      case 'axe':
        put(fyo, STOP_X - 2.9, 3.4, 80, { bow: 6, head: [0, 8, 0], armL: [20, 10, 40, -10], armR: [40, -10, 60, -20] }, by(STOP_X - 2.9, 3.4))
        break
      case 'hit':
        // «зверски ударил топориком по спинке» — третий стул
        put(fyo, STOP_X - 0.55, 1.95, 150, { bow: 30, head: [0, 20, 0], armL: [60, 20, 40, -10], armR: [96, -10, 10, 0] }, by(STOP_X - 0.55, 1.95))
        break
      case 'chop':
        put(fyo, STOP_X - 2.5, 3.3, 90, { bow: 20, head: [0, 16, 0], armL: [50, 20, 40, -10], armR: SWING_UP }, by(STOP_X - 2.5, 3.3))
        break
      case 'stun':
        put(fyo, STOP_X - 2.4, 3.1, 70, { bow: 10, head: [0, 24, 0], armL: ARMS.down, armR: [10, -6, 20, 0] }, by(STOP_X - 2.4, 3.1))
        break
      case 'flee':
        put(fyo, STOP_X - 2.2, 3.2, -20, { bow: 20, armL: [60, 30, 40, 0], armR: [60, -30, 40, 0] }, by(STOP_X - 2.2, 3.2))
        void fyo.walkTo(STOP_X - 0.2, 0.4, 3.0).then(() => {
          if (fSt === 'flee') {
            fyo.root.position.y = 0
            void fyo.walkTo(STOP_X + 2, -3.0, 3.0)
          }
        })
        break
      case 'trudge':
        // «Он брел по шоссе, согнувшись и прижимая к груди мокрый кулак»
        put(wet, STOP_X + 4, -3.2, 90, { bow: 26, head: [0, 14, 0], armL: ARMS.down, armR: CHEST })
        wet.sway = 2
        void wet.walkTo(STOP_X + 60, -3.4, 0.6)
        break
    }
  }
  const setChairs = (s: string) => {
    if (s === chairsSt) return
    chairsSt = s
    for (let i = 0; i < 12; i++) chairShow(set, i, s === 'road' || s === 'beach', s === 'beach' ? beachSpots[i] : s === 'road' ? roadSpots[i] : undefined)
  }
  const CHOP: Record<string, number> = { tip: 0, '1': 1, '4': 4, '8': 8, '11': 11, all: 12, gone: 12 }
  const setChop = (s: string) => {
    if (s === chopSt) return
    chopSt = s
    const n = CHOP[s] ?? -1
    debris.root.visible = n > 0 && s !== 'gone'
    if (n < 0) {
      pileAt(0)
      return
    }
    // третий стул — первый; дальше — по порядку
    const order = [2, 0, 1, 3, 4, 5, 6, 7, 8, 9, 10, 11]
    for (let j = 0; j < 12; j++) {
      const i = order[j]
      const spot = { ...beachSpots[i] }
      if (s === 'tip' && i === 2) {
        // «Стул опрокинулся, не повредившись»
        spot.flip = false
        chairShow(set, i, true, { ...spot, turn: spot.turn + 30 })
        for (const im of set) {
          const sp = (im.userData.spots as ChairSpot[])[i]
          const m = new THREE.Matrix4().compose(new THREE.Vector3(sp.x, sp.y + 0.22, sp.z), new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, sp.turn * D2R, 0)), new THREE.Vector3(1, 1, 1))
          im.setMatrixAt(i, m)
          im.instanceMatrix.needsUpdate = true
        }
        continue
      }
      chairShow(set, i, j >= n && chairsSt === 'beach', spot)
    }
    pileAt(Math.round((n / 12) * 50))
  }
  k.flagHooks.push((f: Flags) => {
    setVan(f.van ?? '')
    setFyodor(f.fyodor ?? '')
    setChairs(f.chairs ?? '')
    setChop(f.chop ?? '')
    busOn = f.bus === 'go'
    B.root.visible = busOn
    trainOn = f.train === '1'
    T.cars.visible = trainOn
    if (trainOn) trainX = TUNNEL.x + 12
    swash.visible = f.wave === 'reach' || f.wave === 'grab'
    jack.visible = f.jackal === '1'
    photographer.root.visible = true
  })
  const jack = jackals(k)
  jack.visible = false

  // ── эффекты ──
  k.fx('thunder', 1.6, (p) => {
    const a = p < 0.1 ? p / 0.1 : p < 0.25 ? 1 - (p - 0.1) / 0.15 * 0.7 : p < 0.35 ? 0.3 + (p - 0.25) * 7 : Math.max(0, 1 - (p - 0.35) / 0.65)
    F.flash.material.opacity = a * 0.9
    F.flashLight.intensity = a * 40000
  })
  const sprayP: THREE.Sprite[] = []
  for (let i = 0; i < 16; i++) {
    const s = k.puff('#f2f4f0', 1.5, 0, -50, 0, 0)
    s.material.depthWrite = false
    sprayP.push(s)
  }
  k.fx('spray', 2.4, (p) => {
    sprayP.forEach((s, i) => {
      const q = Math.min(1, p * 1.4 - (i % 4) * 0.08)
      s.position.set(V.root.position.x - 2 + (i % 8) * 0.6, 0.5 + Math.sin(Math.max(0, q) * Math.PI) * (3 + (i % 3)), 1.8 - Math.max(0, q) * 6)
      s.scale.setScalar(1.2 + q * 2)
      s.material.opacity = q > 0 && q < 1 ? 0.7 * Math.sin(q * Math.PI) : 0
    })
  })
  k.fx('chop', 0.5, (p) => {
    fyo.v.armR0 = 170 - Math.sin(p * Math.PI) * 120
    fyo.v.bow = 20 + Math.sin(p * Math.PI) * 25
  })
  k.fx('bigwave', 3.2, (p) => {
    S.big.visible = p < 1
    S.big.position.set(STOP_X - 3.0, beachY(STOP_X, 4) + 0.1 + Math.sin(p * Math.PI) * 0.8, 9.5 - Math.sin(Math.min(1, p * 1.4) * Math.PI * 0.5) * 5.5)
    S.big.scale.setScalar(0.6 + Math.sin(Math.min(1, p * 1.5) * Math.PI) * 0.6)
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
  k.anim((t, dt) => {
    // фургон ползёт по шоссе
    if (V.root.visible && vanSpeed > 0) {
      const step = vanSpeed * dt
      dist += step
      vanX += vanTurn === 180 ? -step : step
      if (vSt === 'leave' && vanX > STOP_X + 70) V.root.visible = false
      V.root.position.x = vanX
      rollVan(V, dist, 1)
    } else rollVan(V, dist, 0)
    // автобус летит к Батуму
    if (busOn) {
      busX += dt * 6
      if (busX > 190) busX = -40
      B.root.position.x = busX
      for (const w of B.wheels) w.rotation.z = -busX / 0.48
      B.body.position.y = Math.sin(t * 9) * 0.015
      B.body.rotation.z = Math.sin(t * 5.3) * 0.006
    }
    // цистерны уходят в туннель
    if (trainOn) {
      trainX = Math.min(TUNNEL.x + 40, trainX + dt * 1.4)
      T.cars.position.x = trainX
    }
    // рубит сплеча
    if (swing && fyo.root.visible) {
      const ph = (t * 1.5) % 1
      const s = Math.sin(ph * Math.PI * 2)
      fyo.v.armR0 = 100 + s * 70
      fyo.v.armR2 = 40 - s * 30
      fyo.v.bow = 22 + Math.max(0, -s) * 22
    }
    // дым пароходных труб — клочьями по ветру
    Sh.smoke.forEach((s, i) => {
      const p = (t * 0.18 + i / Sh.smoke.length) % 1
      const fx = i % 2 ? -6 : 5
      s.position.set(STEAMER[0] + fx - p * 40, STEAMER[1] + 14 + p * 10, STEAMER[2] - p * 6)
      s.scale.setScalar(4 + p * 16)
      s.material.opacity = 0.6 * (1 - p)
    })
    // пароход и фелюгу качает: «тяжело оседая на корму»
    Sh.steamer.rotation.z = 0.07 + Math.sin(t * 0.7) * 0.04
    Sh.steamer.rotation.x = Math.sin(t * 0.5) * 0.04
    Sh.steamer.position.y = STEAMER[1] + Math.sin(t * 0.9) * 0.6
    Sh.felucca.rotation.z = Math.sin(t * 1.3) * 0.35
    Sh.felucca.rotation.x = Math.sin(t * 0.9) * 0.2
    Sh.felucca.position.y = FELUCCA[1] + Math.sin(t * 1.1) * 0.9
    // скатерти и фонарики «Финала»
    const a = lnd.wind.amp
    Fi.cloths.forEach((c, i) => {
      c.rotation.x = -0.2 - Math.max(0, Math.sin(t * (2 + a * 0.5) + i)) * 0.25 * a
    })
    Fi.lanterns.forEach((l, i) => {
      l.rotation.z = Math.sin(t * 2.4 + i) * 0.1 * a
      l.rotation.x = -0.1 * a
    })
    // тучи ползут с юга
    Sky.clouds.forEach((c) => {
      c.position.x = (c.userData.x0 as number) - ((t * (c.userData.v as number)) % 200)
    })
    // туман над Чорохом
    F.mist.forEach((s, i) => {
      const p = (t * 0.03 + i * 0.13) % 1
      const r = (s.userData.r as number) * (0.7 + p * 0.9)
      s.position.y = 24 + p * 44
      s.scale.set(r * 1.8, r, 1)
      s.material.opacity = 0.34 * Math.sin(p * Math.PI)
    })
    // виды, следящие за куклами и машинами
    if (busOn) {
      views.bus.at = [busX + 0.4, 1.8, -3.4]
      follow(views.fyodor, fBus, 3.2, 2.3, 24, 10)
      // с моря: прибой у самых колёс, автобус с огнями — за ним
      Object.assign(views.surf, { at: [busX + 3, -1.8, 6.5], w: 14, h: 9, yaw: 15, pitch: 26 })
    }
    if (V.root.visible) {
      const vx = V.root.position.x
      if (ride.root.visible) follow(views.fyodor, ride, 1.9, 1.4, 25, 6)
      if (!busOn) Object.assign(views.surf, { at: [vx + 1, 0.2, 1.4], w: 14, h: 9, yaw: 14, pitch: 14 })
      views.van.at = [vx + 1.0, 1.7, VAN_Z]
      views.horses.at = [vx + 2.6, 1.4, VAN_Z + 0.2]
      views.adzhar.at = [vx + 0.6, 1.7, VAN_Z]
      if (vSt === 'down') views.down.at = [vx + 1, 1.8, VAN_Z]
    }
    if (fyo.root.visible) {
      if (fSt !== 'flee') follow(views.fyodor, fyo, 1.8, 1.4, 20, 8)
      else follow(views.fyodor, fyo, 3.0, 2.2, 10, 8)
    }
    if (wet.root.visible) {
      follow(views.fyodor, wet, 2.0, 1.5, 30, 6)
      wet.head.getWorldPosition(hp)
      views.trudge.at = [hp.x, 1.2, -3.2]
    }
  })
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  // поздний вечер: последний автобус, «легкий прибой»
  night: {
    sky: ['#04080e', '#0c1624', '#1e2c3c'],
    sun: { dir: [0.3, 0.6, 0.6], color: '#9cb0cc', power: 0.8 },
    hemi: { sky: '#34445c', ground: '#121416', power: 1.2 },
    fog: { color: '#0e1620', density: 0.004 },
    exposure: 2.0,
    sat: 0.36,
    stars: 0.9,
    lit: true,
    disc: { pos: [-120, 70, 260], r: 5, color: '#e6eef4', glow: 0.4 },
    ink: '#04070a',
    paper: '#d8dce0',
    vignette: 0.62,
  },
  // шторм в семь баллов
  storm: {
    sky: ['#3a4440', '#6e7872', '#a0a49a'],
    sun: { dir: [0.4, 0.55, 0.75], color: '#d8dcd0', power: 1.5 },
    hemi: { sky: '#b4bab2', ground: '#4a4a40', power: 1.8 },
    fog: { color: '#8a908a', density: 0.003 },
    exposure: 1.5,
    sat: 0.32,
    clouds: { color: '#3e443e', opacity: 0.9 },
    vignette: 0.6,
  },
}

const VZ = VAN_Z
const views: Record<string, View3D> = {
  wide: { at: [96, 2.2, -2], w: 28, h: 17, yaw: -12, pitch: 10 },
  // ночь
  bus: { at: [0, 1.8, -3.4], w: 9, h: 6, yaw: 30, pitch: 8 },
  surf: { at: [0, -0.4, 4.5], w: 15, h: 9, yaw: 196, pitch: 7 },
  jackals: { at: [58, 4.0, -14], w: 7, h: 4.6, yaw: 0, pitch: 6 },
  // шторм: погода
  south: { at: [360, 24, -6], w: 80, h: 50, yaw: -96, pitch: -3 },
  chorokh: { at: [560, 30, -110], w: 150, h: 90, yaw: -75, pitch: 2 },
  sky: { at: [100, 90, 300], w: 200, h: 130, yaw: 180, pitch: -12 },
  waves: { at: [100, -1.0, 22], w: 26, h: 16, yaw: 168, pitch: 14 },
  boats: { at: [BOATS.x + 5, 1.6, 2.4], w: 16, h: 10, yaw: 8, pitch: 10 },
  batum: { at: [450, 16, -10], w: 72, h: 46, yaw: -96, pitch: 2 },
  massif: { at: [114, 0.4, 2.6], w: 14, h: 9, yaw: -10, pitch: 10 },
  // шоссе: путь фургона
  down: { at: [-64, 1.8, VZ], w: 12, h: 8, yaw: 20, pitch: 8 },
  final: { at: [FINAL.x + 1, 1.8, 3], w: 18, h: 11, yaw: 10, pitch: 10 },
  tunnel: { at: [TUNNEL.x - 5, 3.2, -8.5], w: 18, h: 11, yaw: -48, pitch: 8 },
  photo: { at: [PHOTO.x, 1.6, 0.4], w: 9, h: 6, yaw: 12, pitch: 8 },
  sign: { at: [SIGN.x, 2.6, -5], w: 9, h: 6, yaw: 6, pitch: 6 },
  geysers: { at: [118, 3.4, 3], w: 22, h: 14, yaw: -6, pitch: 6 },
  horses: { at: [140, 1.4, VZ], w: 6, h: 4, yaw: 40, pitch: 6 },
  foam: { at: [215, -1.2, 6], w: 40, h: 24, yaw: -78, pitch: 10 },
  van: { at: [STOP_X, 1.7, VZ], w: 9, h: 6, yaw: 18, pitch: 8 },
  // пляж
  unload: { at: [STOP_X - 3, 1.0, -1.2], w: 7, h: 4.8, yaw: 14, pitch: 10 },
  adzhar: { at: [STOP_X + 0.6, 1.7, VZ], w: 6, h: 4, yaw: 30, pitch: 6 },
  beach: { at: [STOP_X - 1, -0.8, 3.0], w: 9, h: 6.2, yaw: 12, pitch: 14 },
  chairs: { at: [STOP_X - 1.2, -1.4, 3.4], w: 5.4, h: 3.8, yaw: 10, pitch: 18 },
  hit: { at: [STOP_X - 0.6, -1.1, 1.8], w: 3.4, h: 2.4, yaw: -20, pitch: 16 },
  storm: { at: [STOP_X, 1.5, 10], w: 30, h: 18, yaw: 0, pitch: 6 },
  chop: { at: [STOP_X - 1.3, -1.2, 3.0], w: 4.4, h: 3.1, yaw: -16, pitch: 12 },
  pile: { at: [STOP_X - 3.3, -1.7, 4.2], w: 3.4, h: 2.4, yaw: 10, pitch: 26 },
  trudge: { at: [STOP_X + 6, 1.2, -3.2], w: 4, h: 3, yaw: 40, pitch: 6 },
  // вставка: Черное море и дальше
  blacksea: { at: [40, 2, 60], w: 60, h: 36, yaw: 168, pitch: 10 },
  boat: { at: [FELUCCA[0], 1.6, FELUCCA[2]], w: 14, h: 9, yaw: 200, pitch: 6 },
  lenin: { at: [STEAMER[0] + 2, 6, STEAMER[2]], w: 50, h: 32, yaw: 204, pitch: 5 },
  map: { at: [ATLAS.x, 0, ATLAS.z + 1], w: 31, h: 21, yaw: 0, pitch: 56 },
  bosphorus: { at: [ATLAS.x - 12.5, 0, ATLAS.z + 7.2], w: 13, h: 9, yaw: 0, pitch: 56 },
  gibraltar: { at: [ATLAS.x + ATLAS.globeX, ATLAS.R * 0.588, ATLAS.z + ATLAS.R * 0.809], w: 13, h: 10, yaw: 0, pitch: 36 },
  globe: { at: [ATLAS.x + ATLAS.globeX, 0, ATLAS.z], w: 30, h: 26, yaw: 0, pitch: 18 },
  // говорящий
  fyodor: { at: [STOP_X, 1.5, 0], w: 1.8, h: 1.4, yaw: 20 },
}

export const shore3d: Scene3D = {
  id: 'shore',
  title: 'Приморское шоссе',
  fov: 30,
  shadow: { center: [STOP_X - 30, 1, 0], size: 40 },
  cast: [FYODOR_RAGGED, FYODOR_WET, ADZHAR, PHOTOGRAPHER, CHAUFFEUR, ...BUS_FOLK],
  beasts: VAN_HORSES,
  defaultTime: 'storm',
  times,
  liveViews: true,
  build(k) {
    const lnd = land(k)
    const S = sea(k)
    massifs(k)
    const Fi = finalCafe(k)
    const T = tunnel(k)
    photoStand(k)
    gardenSign(k)
    boats(k)
    const F = distance(k)
    const Sk = sky(k)
    const B = bus(k)
    const Sh = ships(k)
    atlas(k)
    people(k, shore3d.views, S, B, T, F, Sh, Fi, Sk, lnd)
    const fill = new THREE.PointLight(new THREE.Color('#f0f0e8'), 1.2, 60, 1.0)
    fill.position.set(STOP_X - 20, 8, 20)
    k.root.add(fill)
    k.timed.push((time) => {
      const storm = time === 'storm'
      S.amp.a = storm ? 1.25 : 0.16
      lnd.wind.amp = storm ? 5 : 0.6
      S.far.material = storm ? S.farMats.storm : S.farMats.night
      B.lights.forEach((l, i) => (l.intensity = time === 'night' ? (i === 0 ? 12 : 9) : 0))
      for (const c of Sk.clouds) c.material.opacity = storm ? 0.9 : 0
      ;(Sk.backdrop.material as THREE.MeshBasicMaterial).opacity = storm ? 1 : 0
      Sk.backdrop.visible = storm
      ;(Sk.southBack.material as THREE.MeshBasicMaterial).opacity = storm ? 1 : 0
      Sk.southBack.visible = storm
      ;(Sk.blue.material as THREE.MeshBasicMaterial).opacity = storm ? 0.9 : 0
      Sh.steamer.visible = Sh.felucca.visible = storm
      fill.intensity = storm ? 1.2 : 0.4
    })
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(shore3d.hotspots)) k.ball(0.05, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
  },
  views,
  hotspots: {
    sign: [SIGN.x, 2.8, -6.5],
    pile: [STOP_X - 3.4, beachY(STOP_X, 4.2) + 0.4, 4.2],
  },
}
