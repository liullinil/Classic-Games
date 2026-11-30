// Подход к Москве за окном жёсткого вагона (глава XVI) — дополнение к сцене train: дачи, московский узел, коридор
// порожних составов, депо с поворотным кругом, асфальтовый перрон Рязанского вокзала; у открытого окна — Ипполит
// Матвеевич и Остап; на столиках — объедки трёх дней пути и «Старгородская правда»; мечта о музее мебели.
//
// «…стояли у открытого окна жесткого вагона и внимательно смотрели на коров, медленно сходивших с насыпи, на хвою,
// на дощатые дачные платформы»; «Из реденьких лесочков и рощ подскакивали к насыпи веселенькие дачки. Были среди них
// деревянные дворцы, блещущие стеклом веранд и свежевыкрашенными железными крышами. Были и простые деревянные срубы
// с крохотными квадратными оконцами, настоящие капканы для дачников»; «Поезд прыгал на стрелках. Глядя на него,
// семафоры разевали рты. Пути учащались… Трава исчезла, ее заменил шлак. Свистали маневровые паровозы. Стрелочники
// трубили»; «Поезд вкатился в коридор между порожними составами и, щелкая, как турникет, стал пересчитывать вагоны»;
// «Низко, по самой земле, разбегались стрелочные фонари, похожие на топорики. Валил дым. Паровоз, отдуваясь,
// выпустил белоснежные бакенбарды. На поворотном кругу стоял крик. Деповцы загоняли паровоз в стойло»;
// «Поезд причалил к асфальтовому перрону».
// Мир за окном едет вправо (+X), как и весь вагон главы IV: детали — «движки» с повтором по X.

import * as THREE from 'three'
import { ARMS, doll, type Doll, type Pose } from '../../../../src/stage3d/doll'
import { beast, type BeastLook } from '../../../../src/stage3d/beast'
import type { Kit, V3 } from '../../../../src/stage3d/kit'
import { canvasTex, planks, roofTin, signTex, softDisc, speckle, stains } from '../../../../src/stage3d/textures'
import { IPPOLIT_BALD_HAT, OSTAP_DANDY } from '../cast'
import { CONDUCTOR, PASS_NEPMAN, PASS_WOMAN, PASS_WORKER, PORTER } from '../cast/ch04'
import { chairSet, type ChairSpot } from './cutaway'
import { chairMats } from './gambs'
import { locomotive, rollLoco, track, type Loco } from './rail'
import { rod } from './shapes'

const D2R = Math.PI / 180
const INK = '#1c1915'
const RED = '#c8321f'
const SERIF = "'Old Standard TT', Georgia, serif"

/** Корова: телёнок-кегля покрупнее, пёстрая. */
export const COW: BeastLook = { kind: 'calf', coat: '#7a5a3e', muzzle: '#d8c8b0' }
export const COW2: BeastLook = { kind: 'calf', coat: '#d8ccb4', muzzle: '#8a6a50' }

const wrap = (x: number, a: number, b: number) => a + ((((x - a) % (b - a)) + (b - a)) % (b - a))

/** Размеры вагона (из train.ts) — чтобы поставить людей и мелочь. */
export interface CarDims {
  ZW: number
  BAYS: number[]
  BW: number
  WIN: { w: number; y0: number; h: number }
  TABLE: number
  RAIL: number
  GROUND: number
  /** Полудлина вагона и высота борта. */
  XE: number
  H: number
}

// ───────────── фактуры ─────────────

/** «Старгородская правда» от вторника — прочитана до объявлений и покрыта масляными пятнами. */
export function pravdaTex(): THREE.CanvasTexture {
  return canvasTex('apr-pravda', 256, 320, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#ddd2b8'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = INK
    ctx.font = `700 26px ${SERIF}`
    ctx.textAlign = 'center'
    ctx.fillText('СТАРГОРОДСКАЯ', w / 2, 30)
    ctx.font = `700 34px ${SERIF}`
    ctx.fillText('ПРАВДА', w / 2, 62)
    ctx.fillRect(10, 72, w - 20, 3)
    ctx.font = `400 12px ${SERIF}`
    ctx.fillText('Вторник', 40, 88)
    for (let c = 0; c < 4; c++)
      for (let y = 100; y < h - 60; y += 5) {
        ctx.fillStyle = `rgba(40,34,28,${0.35 + rnd() * 0.3})`
        ctx.fillRect(10 + c * 60, y, 50 + rnd() * 4, 2)
      }
    // объявления — в рамках внизу
    for (let i = 0; i < 4; i++) {
      ctx.strokeStyle = INK
      ctx.lineWidth = 1.5
      ctx.strokeRect(10 + i * 60, h - 54, 54, 44)
      ctx.fillStyle = INK
      ctx.fillRect(16 + i * 60, h - 48, 40, 4)
    }
    // масляные пятна
    for (let i = 0; i < 9; i++) {
      const x = rnd() * w
      const y = rnd() * h
      const r = 12 + rnd() * 30
      const g = ctx.createRadialGradient(x, y, 0, x, y, r)
      g.addColorStop(0, 'rgba(150,110,40,0.45)')
      g.addColorStop(0.7, 'rgba(160,120,50,0.25)')
      g.addColorStop(1, 'rgba(160,120,50,0)')
      ctx.fillStyle = g
      ctx.fillRect(x - r, y - r, r * 2, r * 2)
    }
    stains(ctx, w, h, rnd, 6, 0.16, 0.3)
  })
}

function slagTex(): THREE.CanvasTexture {
  return canvasTex('apr-slag', 512, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#3a3634'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 4000; i++) {
      const v = 30 + rnd() * 60
      ctx.fillStyle = `rgb(${v},${v * 0.96},${v * 0.92})`
      ctx.fillRect(rnd() * w, rnd() * h, 2 + rnd() * 3, 2 + rnd() * 2)
    }
    stains(ctx, w, h, rnd, 10, 0.25, 0.1)
  })
}

function asphaltTex(): THREE.CanvasTexture {
  return canvasTex('apr-asph', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#4a4744'
    ctx.fillRect(0, 0, w, h)
    speckle(ctx, w, h, rnd, 6000, 0.18, 2)
    stains(ctx, w, h, rnd, 8, 0.2, 0.25)
  })
}

function sprite(color: string, opacity: number): THREE.Sprite {
  return new THREE.Sprite(new THREE.SpriteMaterial({ map: softDisc(color), transparent: true, opacity, depthWrite: false, fog: true }))
}

// ───────────── объедки на столике ─────────────

/** «Все цыплята, яйца и маслины съедены»: скорлупа, косточки, обглоданные кости — на промасленной газете. */
export function remains(k: Kit, parent: THREE.Object3D, x: number, y: number, z: number, withPaper: boolean): THREE.Group {
  const g = k.group(x, y, z, { parent })
  if (withPaper) k.plane(0.3, 0.38, k.mat('#ffffff', { map: pravdaTex(), rough: 1 }), -0.05, 0.004, 0.02, { parent: g, rx: -90, rz: 14, cast: false })
  const shell = k.mat('#e6d6b8', { rough: 0.8 })
  for (let i = 0; i < 7; i++) {
    const s = k.ball(0.014, shell, 0.06 + (i % 4) * 0.03, 0.008, -0.06 + Math.floor(i / 4) * 0.03, { parent: g, cast: false, seg: 6 })
    s.scale.set(1.3, 0.35, 1.0)
    s.rotation.y = i
  }
  const pit = k.mat('#4a3a24', { rough: 0.6 })
  for (let i = 0; i < 9; i++) k.ball(0.006, pit, -0.12 + (i % 5) * 0.022, 0.006, 0.07 + Math.floor(i / 5) * 0.02, { parent: g, cast: false, seg: 5 })
  const bone = k.mat('#d8c8a8', { rough: 0.6 })
  rod(k, [-0.1, 0.01, -0.06], [-0.02, 0.012, -0.09], 0.007, bone, g, 4)
  rod(k, [0.0, 0.01, 0.0], [0.07, 0.01, 0.04], 0.006, bone, g, 4)
  return g
}

// ───────────── мир за окном ─────────────

export interface Approach {
  dacha: THREE.Group
  yard: THREE.Group
  corridor: THREE.Group
  depot: THREE.Group
  perron: THREE.Group
  /** Движки: повтор по X через span; k — доля скорости (дальнее плывёт медленнее). */
  movers: { o: THREE.Object3D; x0: number; span: number; k?: number }[]
  /** Семафоры: крылья поднимаются, когда семафор у окна («разевали рты»). */
  arms: { arm: THREE.Object3D; arm2: THREE.Object3D; post: THREE.Object3D }[]
  cows: { b: ReturnType<typeof beast>; g: THREE.Object3D }[]
  shunter: Loco
  shunterG: THREE.Group
  table: THREE.Group
  yardHome: THREE.Group
  onTable: boolean
  steam: THREE.Sprite[]
  smoke: THREE.Sprite[]
  strel: Doll
  depovtsy: Doll[]
  perronPeople: Doll[]
}

export function approachWorld(k: Kit, D: CarDims): Approach {
  const movers: Approach['movers'] = []
  const G = D.GROUND
  const R = D.RAIL
  const post = k.mat('#2a2622', { rough: 0.9 })
  const iron = k.mat('#2a2826', { rough: 0.45, metal: 0.55 })

  // ── дачи: путь идёт по насыпи, луг — на полтора метра ниже ──
  const dacha = k.group()
  const LOW = G - 1.6
  const meadow = canvasTex('apr-meadow', 512, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#6e6a4a'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 2600; i++) {
      ctx.fillStyle = `rgba(${60 + rnd() * 50},${70 + rnd() * 50},${40 + rnd() * 20},0.5)`
      ctx.fillRect(rnd() * w, rnd() * h, 2, 3 + rnd() * 4)
    }
    stains(ctx, w, h, rnd, 20, 0.2, 0.3)
  })
  k.plane(400, 120, k.texN(meadow, 50, 15, { rough: 1 }), 0, LOW, -66, { parent: dacha, rx: -90 })
  // откос насыпи: от края балласта вниз, к лугу
  const slopeLen = Math.hypot(4.4, R - 0.35 - LOW)
  const slopeA = Math.atan2(R - 0.35 - LOW, 4.4)
  const slope = k.box(400, 0.1, slopeLen, k.texN(meadow, 50, 1, { rough: 1 }), 0, 0, 0, { parent: dacha })
  slope.geometry.translate(0, 0, -slopeLen / 2)
  slope.position.set(0, R - 0.36, -1.95)
  slope.rotation.x = -slopeA
  const slopeY = (z: number) => R - 0.35 - ((-1.95 - z) / 4.4) * (R - 0.35 - LOW)
  // хвоя — сосны: стволы и ярусы игл
  const needle = k.mat('#2e3a2a', { rough: 1 })
  const bark = k.mat('#6a4a30', { rough: 1 })
  for (let i = 0; i < 12; i++) {
    const t = k.group(0, LOW, -9 - (i % 4) * 4.5, { parent: dacha })
    const hh = 7 + (i % 3) * 2
    k.cyl(0.12, 0.2, hh, bark, 0, 0, 0, { parent: t, seg: 6 })
    for (let j = 0; j < 4; j++) k.cyl(0.0, 1.5 - j * 0.25, 1.6, needle, 0, hh * 0.45 + j * 1.0, 0, { parent: t, seg: 7 })
    k.bake(t)
    movers.push({ o: t, x0: i * 6.5 + (i % 4) * 1.5, span: 78, k: 0.85 })
  }
  // дачки: деревянные дворцы с верандами и свежевыкрашенными крышами; срубы-капканы с оконцами
  const glass = k.mat('#b8c8cc', { rough: 0.05, metal: 0.5 })
  const white = k.mat('#ece6d6', { rough: 0.7 })
  const logT = k.texN(planks('#7a5a3a', { dir: 'h', n: 14, worn: 0.9, key: 'apr-log' }), 2, 1, { rough: 0.95 })
  const boardT = k.texN(planks('#b89a6a', { dir: 'v', n: 16, worn: 0.4, key: 'apr-board' }), 2, 1, { rough: 0.85 })
  const roofRed = k.texN(roofTin(RED), 2, 1, { rough: 0.5, metal: 0.3 })
  const roofGreen = k.texN(roofTin('#4a6a4a'), 2, 1, { rough: 0.5, metal: 0.3 })
  for (let i = 0; i < 8; i++) {
    const palace = i % 2 === 0
    const z = -15 - (i % 3) * 3.5
    const h = k.group(0, LOW, z, { parent: dacha })
    if (palace) {
      k.box(6, 4.2, 5, boardT, 0, 0, 0, { parent: h })
      // мезонин с балкончиком
      k.box(3, 2.4, 3, boardT, 0, 4.2, -0.5, { parent: h })
      // застеклённая веранда — на фасаде к дороге
      k.box(5.2, 2.6, 1.8, white, 0, 0.5, 3.3, { parent: h })
      for (let w = 0; w < 6; w++) k.box(0.7, 1.6, 0.04, glass, -1.85 + w * 0.74, 1.0, 4.22, { parent: h, cast: false })
      for (let w = 0; w < 4; w++) k.box(0.04, 2.0, 0.6, glass, 2.62, 0.9, 2.7 + w * 0.0, { parent: h, cast: false })
      const r = k.box(6.6, 0.12, 3.6, i % 4 === 0 ? roofRed : roofGreen, 0, 4.4, 1.3, { parent: h })
      r.rotation.x = 0.5
      const r2 = k.box(6.6, 0.12, 3.6, i % 4 === 0 ? roofRed : roofGreen, 0, 4.4, -1.3, { parent: h })
      r2.rotation.x = -0.5
      const r3 = k.box(3.4, 0.1, 2.2, roofRed, 0, 6.6, -0.5, { parent: h })
      r3.rotation.x = 0.4
    } else {
      k.box(4.2, 2.8, 4.0, logT, 0, 0, 0, { parent: h })
      for (const x of [-0.9, 0.9]) k.box(0.36, 0.36, 0.05, k.mat('#1e2226', { rough: 0.3 }), x, 1.4, 2.02, { parent: h, cast: false })
      const r = k.box(4.8, 0.1, 2.9, k.mat('#5a5048', { rough: 1 }), 0, 3.0, 0.9, { parent: h })
      r.rotation.x = 0.6
      const r2 = k.box(4.8, 0.1, 2.9, k.mat('#5a5048', { rough: 1 }), 0, 3.0, -0.9, { parent: h })
      r2.rotation.x = -0.6
    }
    // палисадник
    for (let x = -3.2; x <= 3.2; x += 0.45) k.box(0.07, 0.9, 0.04, k.mat('#d8ccb0', { rough: 0.9 }), x, 0, 5.4, { parent: h, cast: false })
    k.bake(h)
    movers.push({ o: h, x0: i * 10 + 3, span: 80, k: 0.7 })
  }
  // дощатая дачная платформа у самого пути с вывеской
  const pl = k.group(0, 0, 0, { parent: dacha })
  const plank = k.texN(planks('#8a7458', { dir: 'h', n: 6, worn: 0.8, key: 'apr-plat' }), 12, 1, { rough: 0.95 })
  k.box(40, 0.12, 2.8, plank, 0, R - 0.1, -3.4, { parent: pl })
  for (let x = -19; x <= 19; x += 2.5) k.box(0.15, R - 0.1 - LOW, 0.15, post, x, LOW, -4.6, { parent: pl })
  k.box(4.0, 2.4, 1.6, boardT, 6, R, -4.3, { parent: pl })
  const prf = k.box(4.6, 0.1, 2.4, roofGreen, 6, R + 2.5, -4.0, { parent: pl })
  prf.rotation.x = 0.15
  const nm = signTex('apr-malakh', 3.6, 0.6, [{ text: 'МАЛАХОВКА', size: 0.42, ls: 0.12, serif: true }], { bg: '#ece6d6', fg: INK, border: INK, worn: 0.4 })
  k.cyl(0.05, 0.05, 2.0, post, -6, R, -2.8, { parent: pl, seg: 6 })
  k.cyl(0.05, 0.05, 2.0, post, -3.6, R, -2.8, { parent: pl, seg: 6 })
  k.plane(2.6, 0.44, k.mat('#ffffff', { map: nm, rough: 0.8 }), -4.8, R + 1.9, -2.76, { parent: pl })
  k.bake(pl)
  movers.push({ o: pl, x0: 30, span: 160 })
  // коровы, медленно сходящие с насыпи
  const cows: Approach['cows'] = []
  // на откосе — у самого окна; и на лугу, уже сошедшие, — вдали, у дач
  for (let i = 0; i < 6; i++) {
    const onSlope = i < 4
    const cg = k.group(0, 0, 0, { parent: dacha })
    const b = beast(k, i % 2 ? COW2 : COW, 0, 0, { parent: cg })
    cg.scale.setScalar(1.45)
    b.root.rotation.y = -1.25 - (i % 3) * 0.35
    b.walk = onSlope ? 0.35 : 0.15
    const cz = onSlope ? -3.2 - (i % 2) * 1.6 : -10.5 - (i % 2) * 2.4
    cg.position.set(0, onSlope ? slopeY(cz) - 0.05 : LOW, cz)
    if (onSlope) cg.rotation.x = -slopeA
    cows.push({ b, g: cg })
    movers.push(onSlope ? { o: cg, x0: i * 6, span: 24, k: 0.9 } : { o: cg, x0: (i - 4) * 9 + 4, span: 40, k: 0.7 })
  }

  // ── узел: шлак, пути, стрелки с фонарями-«топориками», семафоры, маневровый паровоз, стрелочник ──
  const yard = k.group()
  k.plane(400, 60, k.texN(slagTex(), 60, 9, { rough: 1 }), 0, G + 0.04, -30, { parent: yard, rx: -90 })
  for (const z of [-4.3, -8.4, -12.5]) {
    const tr = track(k, -26, 26, z, G + 0.38)
    yard.add(tr)
    k.bake(tr)
  }
  const arms: Approach['arms'] = []
  for (let i = 0; i < 3; i++) {
    const s = k.group(0, G, -6.3 - (i % 2) * 4.1, { parent: yard })
    k.cyl(0.07, 0.1, 6.2, post, 0, 0, 0, { parent: s, seg: 7 })
    for (let r = 0; r < 12; r++) k.box(0.3, 0.03, 0.03, iron, 0, 0.4 + r * 0.45, 0.08, { parent: s, cast: false })
    const arm = k.group(0, 5.6, 0.12, { parent: s })
    k.box(1.3, 0.18, 0.05, k.mat(RED, { rough: 0.6 }), 0.62, -0.09, 0, { parent: arm })
    k.box(0.16, 0.3, 0.05, k.mat('#ece6d6', { rough: 0.6 }), 1.0, -0.15, 0.03, { parent: arm, cast: false })
    const arm2 = k.group(0, 4.6, 0.12, { parent: s })
    k.box(1.1, 0.16, 0.05, k.mat(RED, { rough: 0.6 }), 0.52, -0.08, 0, { parent: arm2 })
    arms.push({ arm, arm2, post: s })
    movers.push({ o: s, x0: i * 18, span: 54 })
  }
  // стрелочные фонари — «похожие на топорики», низко у самой земли
  const lampHead = k.mat('#e6e0d0', { rough: 0.6 })
  for (let i = 0; i < 12; i++) {
    const f = k.group(0, G + 0.02, -6.1 - (i % 3) * 4.1, { parent: yard })
    f.scale.setScalar(1.7)
    k.cyl(0.04, 0.05, 0.7, iron, 0, 0, 0, { parent: f, seg: 6 })
    k.extrude([[-0.02, 0], [0.26, 0.05], [0.3, 0.22], [0.26, 0.38], [-0.02, 0.42]], 0.05, lampHead, -0.02, 0.62, 0.025, { parent: f })
    k.box(0.08, 0.08, 0.07, k.mat('#141210', { rough: 0.4 }), 0.14, 0.78, 0, { parent: f, cast: false })
    movers.push({ o: f, x0: i * 4 + (i % 3) * 1.2, span: 48 })
  }
  // маневровый паровоз на соседнем пути — медленно тянет вдоль
  const shunterG = k.group(0, G + 0.38, -12.5, { parent: yard })
  const shunter = locomotive(k, shunterG)
  shunterG.position.x = 4
  // стрелочник с рожком у стрелки
  const strelG = k.group(0, G + 0.02, -6.4, { parent: yard })
  const strel = doll(k, CONDUCTOR, 0, 0, { turn: 30, armL: [90, -10, 110, -40], armR: ARMS.down, head: [0, -10, 0] }, { parent: strelG })
  k.cyl(0.005, 0.04, 0.2, k.mat('#c9a24a', { rough: 0.3, metal: 0.8 }), 0, -0.04, 0.08, { parent: strel.armL.c, rx: 80 })
  movers.push({ o: strelG, x0: 4, span: 44 })

  // ── коридор между порожними составами: теплушки у самого окна ──
  const corridor = k.group()
  const carM = k.texN(planks('#8a6a52', { dir: 'v', n: 20, worn: 0.8, key: 'apr-tepl' }), 3, 1, { rough: 0.9 })
  // теплушки стоят на соседнем пути, под ними и вокруг — шлак
  k.plane(140, 40, k.texN(slagTex(), 21, 6, { rough: 1 }), 0, G - 0.02, -21, { parent: corridor, rx: -90 })
  // из окна вдоль коридора путь виден только впереди по ходу (−X)
  const ctr = track(k, -44, 8, -4.2, G + 0.38)
  corridor.add(ctr)
  k.bake(ctr)
  // соседние вагоны своего поезда — вперёд, к паровозу: из открытого окна видны вдоль коридора
  const nb = k.group(0, 0, 0, { parent: corridor })
  const zO = D.ZW - 0.08
  const zI = -D.ZW
  const CL = 2 * D.XE
  const nbM = k.texN(planks('#8a6a46', { dir: 'v', n: 14, worn: 0.7, key: 'tr-lining' }), 10, 1.2, { rough: 0.6 })
  const nbRoof = k.texN(roofTin('#4a4844'), 6, 1, { rough: 0.7, metal: 0.3 })
  const nbDark = k.mat('#1e1c1a', { rough: 0.7, metal: 0.2 })
  const nbWin = k.mat('#2a2e30', { rough: 0.2, metal: 0.4 })
  const nbFrame = k.mat('#5a3e26', { rough: 0.55 })
  for (let i = 0; i < 2; i++) {
    const xc = -D.XE - 0.9 - D.XE - i * (CL + 0.9)
    k.box(CL, D.H + 0.42, zI - zO, nbM, xc, 0, (zO + zI) / 2, { parent: nb })
    k.box(CL + 0.3, 0.1, zI - zO + 0.3, nbRoof, xc, D.H + 0.42, (zO + zI) / 2, { parent: nb })
    k.box(CL - 1.0, 0.18, 1.5, nbRoof, xc, D.H + 0.52, -0.1, { parent: nb })
    k.box(CL + 1.0, 0.24, 1.9, nbDark, xc, -0.4, 0, { parent: nb })
    for (const bx of [-4.6, 4.6]) k.box(2.6, 0.7, 1.7, nbDark, xc + bx, -1.1, 0, { parent: nb })
    for (const bx of D.BAYS) {
      k.box(D.WIN.w + 0.12, D.WIN.h + 0.12, 0.03, nbFrame, xc + bx, D.WIN.y0 - 0.06, zO - 0.015, { parent: nb, cast: false })
      k.box(D.WIN.w - 0.02, D.WIN.h - 0.02, 0.03, nbWin, xc + bx, D.WIN.y0 - 0.01, zO - 0.035, { parent: nb, cast: false })
    }
    // переходная площадка с «гармошкой» — между вагонами
    k.box(0.9, 2.3, 1.3, nbDark, xc + D.XE + 0.45, 0.05, 0, { parent: nb })
  }
  k.bake(nb)
  for (let i = 0; i < 9; i++) {
    const c = k.group(0, G + 0.38, -4.2, { parent: corridor })
    k.box(7.0, 2.8, 2.7, carM, 0, 1.0, 0, { parent: c })
    k.box(7.2, 0.12, 2.9, k.mat('#3a3632', { rough: 0.8 }), 0, 3.8, 0, { parent: c })
    k.box(1.6, 2.2, 0.04, k.mat('#2a1e16', { rough: 0.9 }), 0, 1.2, 1.36, { parent: c })
    k.box(0.5, 0.3, 0.05, k.mat('#1a1612', { rough: 0.6 }), -2.4, 3.0, 1.37, { parent: c, cast: false })
    for (const wx of [-2.6, 2.6]) k.cyl(0.45, 0.45, 0.12, iron, wx, 0.45, 1.0, { parent: c, rx: 90, seg: 10 })
    k.box(7.6, 0.3, 0.3, k.mat('#1e1c1a', { rough: 0.7 }), 0, 0.8, 1.2, { parent: c })
    k.bake(c)
    movers.push({ o: c, x0: i * 8.0, span: 72 })
  }

  // ── депо: поворотный круг, паровоз на нём, стойла; деповцы ──
  const depot = k.group()
  const dg = k.group(0, G, -18, { parent: depot })
  k.cyl(7.0, 7.0, 0.1, k.mat('#2a2826', { rough: 0.9 }), 0, -0.05, 0, { parent: dg, seg: 32 })
  const ring = new THREE.Mesh(new THREE.TorusGeometry(7.0, 0.12, 6, 40), iron)
  ring.rotation.x = Math.PI / 2
  ring.position.y = 0.1
  dg.add(ring)
  const table = k.group(0, 0.1, 0, { parent: dg })
  k.box(14, 0.4, 2.4, iron, 0, 0, 0, { parent: table })
  const ttr = track(k, -7, 7, 0, 0.75)
  table.add(ttr)
  k.bake(ttr)
  // стойла: полукруглое депо с воротами
  const brick = k.mat('#8a5a44', { rough: 0.95 })
  for (let s = 0; s < 6; s++) {
    const a = (-40 + s * 16) * D2R
    const st = k.group(Math.sin(a) * 15, 0, -Math.cos(a) * 15, { parent: dg, ry: -a / D2R })
    k.box(4.4, 6, 9, brick, 0, 0, -3.5, { parent: st })
    k.box(3.2, 4.6, 0.06, k.mat('#2a2018', { rough: 0.9 }), 0, 0, 1.03, { parent: st })
    k.box(4.6, 0.3, 9.4, k.mat('#4a4844', { rough: 0.8 }), 0, 6, -3.5, { parent: st })
  }
  k.cyl(0.6, 0.8, 14, brick, 6, 0, -26, { parent: dg, seg: 10 })
  const depovtsy = [0, 1].map((i) => {
    const d = doll(k, PASS_WORKER, i ? 3.4 : -3.2, i ? 1.6 : 1.4, { turn: i ? -60 : 50, armL: [140, -20, 20, 0], armR: [80, 20, 40, 0], head: [0, -10, 0] }, { parent: dg })
    return d
  })
  // депо стоит: поезд тормозит, круг и стойла — в кадре
  dg.position.x = 3.5

  // ── асфальтовый перрон Рязанского вокзала ──
  const perron = k.group()
  const PT = R + 0.25
  k.box(60, PT - G, 6, k.texN(asphaltTex(), 20, 3, { rough: 0.8 }), 0, G, -5.0, { parent: perron })
  k.box(60, 0.08, 0.2, k.mat('#ece6d6', { rough: 0.7 }), 0, PT, -2.15, { parent: perron, cast: false })
  // навес на чугунных колоннах
  for (let x = -21; x <= 21; x += 6) {
    k.cyl(0.1, 0.12, 4.0, iron, x, PT, -5.4, { parent: perron, seg: 8 })
    k.box(0.08, 0.08, 2.6, iron, x, R + 4.1, -4.2, { parent: perron })
  }
  const canopy = k.box(56, 0.12, 6.2, k.texN(roofTin('#5a5a54'), 12, 1, { rough: 0.6, metal: 0.4 }), 0, R + 4.3, -4.6, { parent: perron })
  canopy.rotation.x = -0.05
  // стена вокзала за перроном: высокие окна в рамах, над ними — вывеска «МОСКВА»
  k.box(60, 9, 0.6, k.mat('#ddd4c0', { rough: 0.9 }), 0, G, -8.4, { parent: perron })
  const sashM = k.mat('#7a6a52', { rough: 0.7 })
  const paneM = k.mat('#4a5458', { rough: 0.2, metal: 0.4 })
  for (let x = -22; x <= 22; x += 5.5) {
    k.box(1.98, 2.0, 0.04, paneM, x, PT + 0.45, -8.08, { parent: perron, cast: false })
    for (const s of [-1, 1]) {
      k.box(2.3, 0.15, 0.07, sashM, x, s < 0 ? PT + 0.3 : PT + 2.45, -8.065, { parent: perron, cast: false })
      k.box(0.15, 2.0, 0.07, sashM, x + s * 1.075, PT + 0.45, -8.065, { parent: perron, cast: false })
    }
    k.box(0.06, 2.0, 0.05, sashM, x, PT + 0.45, -8.06, { parent: perron, cast: false })
    k.box(1.98, 0.06, 0.05, sashM, x, PT + 1.75, -8.06, { parent: perron, cast: false })
  }
  const ms = signTex('apr-moskva', 4.2, 0.8, [{ text: 'МОСКВА', size: 0.56, ls: 0.2, serif: true }], { bg: '#1c1915', fg: '#efe6d0', border: '#c9a24a', worn: 0.3 })
  k.plane(4.2, 0.8, k.mat('#ffffff', { map: ms, rough: 0.8 }), 1.0, PT + 3.05, -8.03, { parent: perron })
  k.bake(perron)
  const perronPeople = [
    doll(k, PORTER, 0.1, -3.7, { turn: 10, armL: ARMS.down, armR: [30, -10, 40, 0] }, { parent: perron }),
    doll(k, PASS_WOMAN, 0.9, -5.5, { turn: 0, armR: ARMS.wave }, { parent: perron }),
    doll(k, PASS_NEPMAN, 1.6, -4.5, { turn: -20 }, { parent: perron }),
  ]
  for (const d of perronPeople) d.root.position.y = PT

  // дым и пар
  const steam: THREE.Sprite[] = []
  for (let i = 0; i < 10; i++) {
    const s = sprite('#f4f0e8', 0.0)
    k.root.add(s)
    steam.push(s)
  }
  const smoke: THREE.Sprite[] = []
  for (let i = 0; i < 8; i++) {
    const s = sprite('#4a4642', 0.0)
    k.root.add(s)
    smoke.push(s)
  }
  return { dacha, yard, corridor, depot, perron, movers, arms, cows, shunter, shunterG, table, steam, smoke, strel, depovtsy, perronPeople, yardHome: yard, onTable: false }
}

const _lp = new THREE.Vector3()

/** Паровоз: маневрирует на путях узла — или стоит на поворотном круге у стойл (депо). */
export function setLocoPlace(A: Approach, onTable: boolean): void {
  if (A.onTable === onTable) return
  A.onTable = onTable
  if (onTable) {
    A.table.add(A.shunterG)
    A.shunterG.position.set(-0.8, 0.75, 0)
    A.shunterG.scale.setScalar(0.9)
  } else {
    A.yardHome.add(A.shunterG)
    A.shunterG.position.set(4, -1.18 + 0.0, -12.5)
    A.shunterG.scale.setScalar(1)
  }
}

/** Сдвинуть мир за окном на путь dist и оживить: семафоры, коровы, пар, деповцы. */
export function rollApproach(A: Approach, dist: number, t: number): void {
  for (const m of A.movers) m.o.position.x = wrap(m.x0 + dist * (m.k ?? 1), -m.span / 2, m.span / 2)
  // семафоры: крыло поднято, пока семафор у окна (x около нуля)
  for (const s of A.arms) {
    const near = Math.max(0, 1 - Math.abs(s.post.position.x) / 12)
    s.arm.rotation.z = near * 0.75
    s.arm2.rotation.z = near * 0.55
  }
  // маневровый паровоз сам ползёт и пыхтит; на круге — поворачивается
  rollLoco(A.shunter, t * 1.5)
  if (!A.onTable) A.shunterG.position.x = 9 + Math.sin(t * 0.2) * 2
  A.table.rotation.y = A.onTable ? Math.sin(t * 0.12) * 0.25 : 0
  // пар — «белоснежные бакенбарды» по обе стороны паровоза, дым из трубы
  A.shunterG.getWorldPosition(_lp)
  const lx = _lp.x
  const ly = _lp.y
  const lz = _lp.z
  A.steam.forEach((s, i) => {
    const q = (t * 0.5 + i / A.steam.length) % 1
    const side = i % 2 ? 1 : -1
    s.position.set(lx + 4.2 + q * 1.2, ly + 0.8 + q * 1.4, lz + side * (1.2 + q * 1.8))
    const sc = 0.8 + q * 2.6
    s.scale.set(sc, sc, 1)
    s.material.opacity = A.yard.visible || A.depot.visible ? 0.65 * (1 - q) : 0
  })
  A.smoke.forEach((s, i) => {
    const q = (t * 0.35 + i / A.smoke.length) % 1
    s.position.set(lx + 4.0 - q * 3, ly + 4.6 + q * 3.5, lz - q)
    const sc = 1 + q * 3.5
    s.scale.set(sc, sc, 1)
    s.material.opacity = A.yard.visible || A.depot.visible ? 0.5 * (1 - q) : 0
  })
  A.depovtsy.forEach((d, i) => {
    d.v.armL0 = 140 + Math.sin(t * 3 + i) * 20
    d.v.headY = Math.sin(t * 2 + i * 2) * 20
    if (Math.sin(t * 4 + i) > 0.3) d.say(0.2)
  })
  A.strel.v.headX = -10 + Math.sin(t * 2) * 4
}

// ───────────── у открытого окна ─────────────

export interface Pair {
  ostap: Doll
  ipp: Doll
  /** Позы: у окна — напирая друг на друга; в разговоре — вполоборота; «царство зубной боли». */
  set(mode: string): void
}

const STAND: Pose = { sit: false, lean: 0, twist: 0, bow: 0, head: [0, 0, 0], armL: ARMS.down, armR: ARMS.down }

export function pair(k: Kit, parent: THREE.Object3D, D: CarDims): Pair {
  const xc = D.BAYS[2]
  const z = D.ZW + 0.66
  const ostap = doll(k, OSTAP_DANDY, xc + 0.2, z, { ...STAND, turn: 180 }, { parent })
  const ipp = doll(k, IPPOLIT_BALD_HAT, xc - 0.24, z + 0.04, { ...STAND, turn: 180 }, { parent })
  k.talker('ostap', ostap)
  k.talker('ipp', ipp)
  const set = (mode: string) => {
    const on = mode !== ''
    ostap.root.visible = ipp.root.visible = on
    if (!on) return
    if (mode === 'talk') {
      ipp.place(xc - 0.24, z + 0.02, 162).set({ ...STAND, turn: 162, bow: 30, armL: [50, -10, 40, -10], armR: [60, 10, 70, -30], head: [-24, -14, 0] })
      ostap.place(xc + 0.2, z, -166).set({ ...STAND, turn: -166, bow: 30, armL: [50, -4, 40, -10], armR: [60, -10, 60, -20], head: [26, -10, 0] })
    } else if (mode === 'ache') {
      // «Все завизжало, и Ипполиту Матвеевичу показалось, что он попал в царство зубной боли»
      ipp.place(xc - 0.26, z + 0.06, 160).set({ ...STAND, turn: 160, bow: 10, armL: [120, -30, 150, -60], armR: [120, 30, 150, -60], head: [0, 14, 10] })
      ostap.place(xc + 0.24, z - 0.02, 180).set({ ...STAND, turn: 180, lean: 6, armL: [60, -20, 30, 0], armR: [60, 20, 30, 0] })
    } else {
      // «напирая друг на друга, стояли у открытого окна»: наклонились к окну, плечом к плечу
      ipp.place(xc - 0.22, z + 0.04, 186).set({ ...STAND, turn: 186, bow: 36, lean: 5, armL: [36, -10, 20, 0], armR: [40, 4, 30, -10], head: [0, -12, 0] })
      ostap.place(xc + 0.18, z, 174).set({ ...STAND, turn: 174, bow: 38, lean: -6, armL: [40, -4, 30, -10], armR: [36, 10, 20, 0], head: [0, -10, 0] })
    }
  }
  return { ostap, ipp, set }
}

// ───────────── мечта о музее мебели ─────────────

export interface Dream {
  group: THREE.Group
  walker: Doll
  /** Длина коридора и его начало по Z (камера смотрит вдоль −Z). */
  z0: number
}

/**
 * «Музей представлялся ему в виде многоверстного коридора, по стенам которого шпалерами стояли стулья.
 * Воробьянинов видел себя быстро идущим между ними». Коридор вынесен далеко за спину зрителя (z > 30):
 * обычные виды вагона его не видят.
 */
export function dreamCorridor(k: Kit): Dream {
  const z0 = 34
  const len = 110
  const group = k.group(0, 0, 0)
  const wall = k.mat('#e8dcc0', { rough: 0.95 })
  const floor = k.texN(planks('#7a5a3c', { dir: 'h', n: 10, worn: 0.4, key: 'apr-dream-floor' }), 2, 40, { rough: 0.6 })
  const W = 3.2
  k.box(W + 0.4, 0.1, len, floor, 0, -0.1, z0 + len / 2, { parent: group })
  for (const s of [-1, 1]) k.box(0.2, 4.2, len, wall, s * (W / 2 + 0.1), 0, z0 + len / 2, { parent: group })
  k.box(W + 0.4, 0.2, len, k.mat('#f0e8d4', { rough: 1 }), 0, 4.2, z0 + len / 2, { parent: group })
  k.box(W, 4.2, 0.2, wall, 0, 0, z0 - 0.1, { parent: group })
  // красная ковровая дорожка
  k.box(1.1, 0.012, len, k.mat(RED, { rough: 1 }), 0, 0.0, z0 + len / 2, { parent: group, cast: false })
  // пилястры и картины в рамах
  for (let z = z0 + 2; z < z0 + len; z += 9)
    for (const s of [-1, 1]) {
      k.box(0.12, 4.2, 0.4, k.mat('#d8ccb0', { rough: 0.9 }), s * (W / 2 - 0.06), 0, z, { parent: group })
      k.box(0.04, 0.7, 0.9, k.mat('#8a6a3a', { rough: 0.5, metal: 0.3 }), s * (W / 2 - 0.02), 2.4, z + 3, { parent: group })
    }
  k.bake(group)
  // стулья шпалерами вдоль стен
  const spots: ChairSpot[] = []
  for (let z = z0 + 1; z < z0 + len - 1; z += 0.95) {
    spots.push({ x: -(W / 2 - 0.36), y: 0, z, turn: 90 })
    spots.push({ x: W / 2 - 0.36, y: 0, z, turn: -90 })
  }
  chairSet(k, chairMats(k), spots, group)
  // светлые плафоны под потолком (свет — от дымки мечты, без ламп: лампы удорожили бы всю сцену)
  for (let z = z0 + 8; z < z0 + len; z += 9) k.box(0.9, 0.04, 0.9, k.glow('#fff6e2'), 0, 4.16, z, { parent: group, cast: false })
  // идущий Воробьянинов — быстро, в глубь коридора
  const walker = doll(k, IPPOLIT_BALD_HAT, 0, z0 + len - 10, { ...STAND, turn: 180 })
  return { group, walker, z0 }
}

/** Камера мечты: из начала коридора — в его «многоверстную» глубь. */
export function dreamView(D: Dream): { at: V3; w: number; h: number; pitch: number } {
  return { at: [0, 1.6, D.z0 + 100], w: 3.0, h: 2.6, pitch: 3 }
}

export function walkDream(D: Dream, t: number): void {
  const len = 110
  // идёт и идёт: путь повторяется
  const p = (t * 1.6) % (len - 30)
  D.walker.root.position.z = D.z0 + len - 14 - p
  const ph = t * 1.6 * 1.5
  D.walker.v.legL0 = Math.sin(ph * Math.PI) * 26
  D.walker.v.legR0 = -Math.sin(ph * Math.PI) * 26
  D.walker.v.armL0 = -Math.sin(ph * Math.PI) * 18
  D.walker.v.armR0 = Math.sin(ph * Math.PI) * 18
  D.walker.v.headY = Math.sin(t * 0.9) * 30
}

