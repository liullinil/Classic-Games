// Гусар-схимник — вставной рассказ Остапа (глава XII), вторая половина: Аверкиева пустынь, лесная землянка,
// осенний лес и Москва. «Обуянный гордыней, он удалился в лесную землянку и стал жить в дубовом гробу»;
// «Старец лежал в гробу, вытянув руки… Длинная и легкая седая борода закрывала половину гроба»; «по углам его мрачной
// постели быстро перебегали вишневые клопы»; керосин, порошок «Арагац», «Клопин» бр. Глик, лучина; «Он стоял среди
// темного зеленого леса. Была ранняя, сухая осень. У самой землянки выперлось из-под земли целое семейство белых
// грибов-толстобрюшек. Неведомая птаха сидела на ветке и пела соло. Послышался шум проходящего поезда»; «Сейчас он
// служит кучером конной базы Московского коммунального хозяйства».
//
// Четыре места далеко друг от друга по X (зритель смотрит из +Z в −Z):
//  A. ОБИТЕЛЬ (x ≈ −42…−20): белая стена с башнями и Святыми воротами, за ней — храм о пяти главах, сосны.
//  B. ЗЕМЛЯНКА В РАЗРЕЗЕ (x ≈ −4…4): пол ниже земли на метр, стены — земля в бревенчатой обкладке, накат из брёвен
//     под дёрном; слева — дверь и ступени из траншеи; вдоль задней стены — дубовый гроб на чурбаках, крышка у стены;
//     у двери — полка, где старик оставлял сухари; в углу — образок с лампадкой; светец с лучиной.
//  C. ЛЕС (x ≈ 26…58): ели и сосны, берёзы в ранней желтизне, холм землянки с дверью, семейство белых грибов,
//     птаха на ветке, тропа; в глубине — насыпь железной дороги, по которой проходит поезд.
//  D. МОСКВА (x ≈ 96…116): кирпичная стена с воротами и вывеской конной базы МКХ, телега-полок с лошадью
//     и старый кучер.
//
// Время: day (по умолчанию; в лесу — ранняя сухая осень), night — ночь в землянке (лампадка, лучина).
// Флаги:
//   evpl = klobuk | coffin | lie | look | wake | toss | peer | ask | smear | pray | burn | sit | leave | out | go
//          схимник Евпл: в клобуке с козырьком и веригах у обители / у гроба / лежит в гробу, вытянув руки /
//          смотрит на пустую полку / проснулся / ворочается / заглядывает в гроб / просит у старика (у двери) /
//          смазывает гроб керосином / молится / жжёт клопов лучиной / сидит на гробу / выходит из землянки /
//          стоит в лесу / уходит по тропе
//   sukhari = 0 — полка пуста (иначе на ней сухари) · muzhik = door — старик в лаптях в дверях
//   visitors = 1 | go — пришельцы у гроба / уходят · bugs=1 — клопы · kerosene=1 · aragats=1 · klopin=1
//   train = go — поезд проходит по насыпи · kucher=1 — старец на облучке телеги конной базы
// Эффекты: dooropen (дверь землянки растворяется), rumble («Земля задрожала»).
// Предметы: klobuk, coffin, bugs, aragats, mushrooms. Говорящих нет.

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { beast } from '../../../src/stage3d/beast'
import { ARMS, doll, type Doll, type Pose } from '../../../src/stage3d/doll'
import { roof, wall, type Kit, type V3 } from '../../../src/stage3d/kit'
import { canvasTex, planks, plaster, roofTin, softDisc, speckle, stains } from '../../../src/stage3d/textures'
import { EVPL, EVPL_BARE, EVPL_KUCHER, KRESTYANIN, PRISHELEC } from './cast/ch12'
import { bird, birdIdle, type Bird } from './parts/critters'
import { CAB_HORSE } from './parts/cab'
import { carriage as railCar, GAUGE, locomotive, rollCar, rollLoco, track, CAR_PITCH } from './parts/rail'
import { rod } from './parts/shapes'
import { board, cameraRig, cart, Cue, fitText, inHand, SERIF } from './parts/town'

const RED = '#c8321f'
const INK = '#1c1915'

// ───────────── размеры ─────────────

/** B. Землянка: пол, накат, стены, срез. */
const FL = -1.0
const RF = 1.0
const X0 = -2.6
const X1 = 2.6
const ZB = -2.6
const ZF = 1.2
/** Гроб: изголовье (−X) и изножье, высота чурбаков, середина по Z. */
const COF = { x0: -1.05, x1: 1.15, z: -1.75, y: FL + 0.34, h: 0.36 }
/** Дверь — в левой стене. */
const DOOR = { z0: -0.75, z1: 0.1, h: 1.65 }
const SHELF: V3 = [X0 + 0.22, FL + 0.95, -1.45]
/** A. Обитель. */
const OX = -31
/** C. Лес: холм землянки, грибы, птаха, насыпь. */
const FX = 42
const HUT: V3 = [FX - 6, 0, -2.5]
const MUSH: V3 = [FX - 4.2, 0, 0.2]
const BIRD_AT: V3 = [FX + 4.72, 2.95, -2.1]
const RAIL_Z = -17
/** D. Москва. */
const MKX = 106

// ───────────── фактуры ─────────────

/** Земля с прелой листвой и жёлтыми листьями (лес) или с хвоей. */
function leafTex(): THREE.CanvasTexture {
  return canvasTex('zm-leaves', 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#5a4a36'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 900; i++) {
      const c = rnd()
      ctx.fillStyle = c < 0.35 ? `rgba(200,${150 + rnd() * 60},60,0.8)` : c < 0.6 ? `rgba(150,90,40,0.7)` : `rgba(70,60,40,0.6)`
      ctx.save()
      ctx.translate(rnd() * w, rnd() * h)
      ctx.rotate(rnd() * 6.28)
      ctx.beginPath()
      ctx.ellipse(0, 0, 4 + rnd() * 5, 2 + rnd() * 2, 0, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()
    }
    speckle(ctx, w, h, rnd, 4000, 0.12)
  })
}

/** Земляная стена землянки: глина, корешки, камешки. */
function soilTex(): THREE.CanvasTexture {
  return canvasTex('zm-soil', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#4a3c2e'
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 30, 0.3, 0.2)
    ctx.strokeStyle = 'rgba(30,24,18,0.6)'
    for (let i = 0; i < 30; i++) {
      ctx.beginPath()
      let x = rnd() * w
      let y = rnd() * h
      ctx.moveTo(x, y)
      for (let j = 0; j < 4; j++) ctx.lineTo((x += (rnd() - 0.5) * 30), (y += rnd() * 16))
      ctx.stroke()
    }
    speckle(ctx, w, h, rnd, 2500, 0.18)
  })
}

/** Этикетка: «Арагац» или «Клопин» бр. Глик. */
function labelTex(key: string, title: string, sub: string, bg: string): THREE.CanvasTexture {
  return canvasTex(`zm-label-${key}`, 192, 128, (ctx, w, h, rnd) => {
    ctx.fillStyle = bg
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = INK
    ctx.lineWidth = 3
    ctx.strokeRect(6, 6, w - 12, h - 12)
    fitText(ctx, title, w / 2, h * 0.42, 30, w * 0.84, { font: SERIF, color: INK, weight: 700 })
    fitText(ctx, sub, w / 2, h * 0.74, 14, w * 0.84, { font: SERIF, color: INK, weight: 500 })
    stains(ctx, w, h, rnd, 5, 0.2, 0.3)
  })
}

// ───────────── деревья ─────────────

function spruce(k: Kit, parent: THREE.Object3D, x: number, z: number, h: number, m: THREE.Material, bark: THREE.Material): void {
  k.cyl(0.08 * h * 0.1 + 0.04, 0.12 * h * 0.1 + 0.06, h * 0.3, bark, x, 0, z, { parent, seg: 6 })
  for (let i = 0; i < 4; i++) {
    const r = h * (0.24 - i * 0.045)
    const c = new THREE.Mesh(new THREE.ConeGeometry(r, h * 0.34, 9), m)
    c.position.set(x, h * (0.3 + i * 0.17) + h * 0.17, z)
    c.castShadow = true
    parent.add(c)
  }
}

function birch(k: Kit, parent: THREE.Object3D, x: number, z: number, h: number, leaf: THREE.Material, bark: THREE.Material): void {
  rod(k, [x, 0, z], [x + 0.2, h * 0.7, z], 0.09, bark, parent, 8)
  rod(k, [x + 0.2, h * 0.5, z], [x - 0.6, h * 0.8, z + 0.2], 0.04, bark, parent, 6)
  for (let i = 0; i < 6; i++) k.ball(0.75 + (i % 3) * 0.2, leaf, x + Math.cos(i * 2.1) * 0.6, h * (0.68 + (i % 3) * 0.1), z + Math.sin(i * 2.1) * 0.5, { parent, scale: [1, 0.85, 0.9], seg: 9 })
}

function pine(k: Kit, parent: THREE.Object3D, x: number, z: number, h: number, crown: THREE.Material, bark: THREE.Material): void {
  rod(k, [x, 0, z], [x + 0.1, h, z], 0.16, bark, parent, 8)
  for (let i = 0; i < 4; i++) k.ball(1.1, crown, x + Math.cos(i * 1.7) * 0.7, h * 0.9 + (i % 2) * 0.4, z + Math.sin(i * 1.7) * 0.6, { parent, scale: [1.2, 0.55, 1], seg: 9 })
}

// ───────────── A. обитель ─────────────

function obitel(k: Kit): void {
  const g = k.group()
  const white = k.tex(plaster('#e2dccc', { worn: 0.5, key: 'zm-white' }), [3, 3], { rough: 0.9 })
  const roofM = k.mat('#3e4a44', { rough: 0.6, metal: 0.3 })
  const gold = k.mat('#c9a24a', { rough: 0.3, metal: 0.8 })
  k.box(30, 0.05, 14, k.texN(leafTex(), 8, 4, { rough: 1 }), OX, -0.05, 2, { parent: g, cast: false })
  // стена с зубцами и Святыми воротами
  wall(k, 22, 4.2, white, OX - 11, 0, -2, [[9.6, 0, 2.8, 3.2]], { parent: g, thick: 0.8 })
  for (let i = 0; i < 22; i++) if (i < 9 || i > 12) k.box(0.5, 0.5, 0.8, white, OX - 10.75 + i, 4.2, -2.4, { parent: g })
  for (const tx of [OX - 11.5, OX + 11.5]) {
    k.cyl(1.3, 1.4, 6, white, tx, 0, -2.4, { parent: g, seg: 12 })
    const tr = new THREE.Mesh(new THREE.ConeGeometry(1.5, 2.6, 12), roofM)
    tr.position.set(tx, 7.3, -2.4)
    tr.castShadow = true
    g.add(tr)
  }
  // надвратная церковка с шатром
  k.box(4.2, 2.6, 2.4, white, OX, 4.2, -2.4, { parent: g })
  const tent = new THREE.Mesh(new THREE.ConeGeometry(1.6, 3.2, 8), roofM)
  tent.position.set(OX, 8.4, -2.4)
  g.add(tent)
  k.ball(0.3, gold, OX, 10.1, -2.4, { parent: g, seg: 10 })
  rod(k, [OX, 10.3, -2.4], [OX, 11.1, -2.4], 0.03, gold, g, 5)
  rod(k, [OX - 0.25, 10.85, -2.4], [OX + 0.25, 10.85, -2.4], 0.025, gold, g, 5)
  k.box(2.6, 3.1, 0.1, k.mat('#3a2a1e', { rough: 0.8 }), OX, 0, -2.8, { parent: g })
  // храм о пяти главах за стеной
  k.box(9, 7, 7, white, OX + 1, 0, -10, { parent: g })
  k.cyl(1.6, 1.6, 3.2, white, OX + 1, 7, -10, { parent: g, seg: 14 })
  const dome = (x: number, z: number, y: number, r: number) => {
    k.lathe(
      [
        [0.001, 0],
        [r, 0],
        [r * 1.1, r * 0.4],
        [r * 0.9, r * 1.0],
        [r * 0.4, r * 1.5],
        [0.06, r * 1.9],
        [0.001, r * 1.95],
      ],
      roofM,
      x,
      y,
      z,
      { parent: g },
    )
    rod(k, [x, y + r * 1.95, z], [x, y + r * 1.95 + 0.9, z], 0.03, gold, g, 5)
    rod(k, [x - 0.22, y + r * 1.95 + 0.6, z], [x + 0.22, y + r * 1.95 + 0.6, z], 0.025, gold, g, 5)
  }
  dome(OX + 1, -10, 10.2, 1.5)
  for (const [dx, dz] of [
    [-3, -2.6],
    [3, -2.6],
    [-3, 2.6],
    [3, 2.6],
  ] as const) {
    k.cyl(0.8, 0.8, 1.6, white, OX + 1 + dx, 7, -10 + dz, { parent: g, seg: 12 })
    dome(OX + 1 + dx, -10 + dz, 8.6, 0.8)
  }
  const crown = k.mat('#2e3e2a', { rough: 1 })
  const bark = k.mat('#6a4a34', { rough: 1 })
  for (const [x, z, h] of [
    [OX - 15, -4, 13],
    [OX - 17, 0, 11],
    [OX + 15, -3, 12],
    [OX + 17.5, 1, 10],
    [OX - 6, -16, 14],
    [OX + 9, -17, 13],
  ] as const)
    pine(k, g, x, z, h, crown, bark)
  k.bake(g)
}

// ───────────── B. землянка ─────────────

interface Hut {
  door: THREE.Group
  sukhari: THREE.Group
  kerosene: THREE.Group
  aragats: THREE.Group
  klopin: THREE.Group
  bugs: THREE.Group
  lampad: THREE.Mesh
  lid: THREE.Group
}

/** Дубовый гроб без крышки: днище и стенки, расширенный у плеч; внутри — истлевшая подстилка. */
function coffinBox(k: Kit, parent: THREE.Object3D): void {
  const oak = k.tex(planks('#7a5634', { dir: 'h', n: 3, worn: 0.8, key: 'zm-oak' }), [1, 1], { rough: 0.6 })
  const L = COF.x1 - COF.x0
  const outline: [number, number][] = [
    [COF.x0, -0.31],
    [COF.x0 + 0.45, -0.36],
    [COF.x1, -0.22],
    [COF.x1, 0.22],
    [COF.x0 + 0.45, 0.36],
    [COF.x0, 0.31],
  ]
  // днище
  const bottom = new THREE.Shape(outline.map(([x, z]) => new THREE.Vector2(x, -z)))
  const bg = new THREE.ExtrudeGeometry(bottom, { depth: 0.05, bevelEnabled: false })
  bg.rotateX(-Math.PI / 2)
  const bm = new THREE.Mesh(bg, oak)
  bm.position.set(0, COF.y, COF.z)
  bm.castShadow = bm.receiveShadow = true
  parent.add(bm)
  // стенки: по рёбрам контура
  for (let i = 0; i < outline.length; i++) {
    const [ax, az] = outline[i]
    const [bx, bz] = outline[(i + 1) % outline.length]
    const len = Math.hypot(bx - ax, bz - az)
    const w = k.box(len + 0.04, COF.h, 0.045, oak, (ax + bx) / 2, COF.y, COF.z + (az + bz) / 2, { parent })
    w.rotation.y = -Math.atan2(bz - az, bx - ax)
  }
  // подстилка: истлевшее сено и холст; поверх — соломенный тюфячок и изголовье
  k.box(L - 0.16, 0.05, 0.5, k.mat('#8a7a5a', { rough: 1 }), (COF.x0 + COF.x1) / 2, COF.y + 0.05, COF.z, { parent, cast: false })
  const straw = k.mat('#a8966a', { rough: 1 })
  k.box(L - 0.5, 0.06, 0.3, straw, (COF.x0 + COF.x1) / 2 + 0.06, COF.y + 0.1, COF.z, { parent, cast: false })
  k.ball(0.13, straw, COF.x0 + 0.24, COF.y + 0.15, COF.z, { parent, scale: [0.9, 0.45, 1.3], seg: 10, cast: false })
  // чурбаки
  for (const x of [COF.x0 + 0.3, COF.x1 - 0.3]) k.cyl(0.16, 0.18, COF.y - FL, k.mat('#5a4430', { rough: 1 }), x, FL, COF.z, { parent, rx: 0, seg: 9 })
}

function hut(k: Kit): Hut {
  const g = k.group()
  const soil = k.tex(soilTex(), [1.5, 1.5], { rough: 1 })
  const logs = k.tex(planks('#6e5638', { dir: 'h', n: 7, worn: 1, key: 'zm-logs' }), [1.6, 1.6], { rough: 1 })
  const turf = k.tex(plaster('#4a5a34', { worn: 1, key: 'zm-turf' }), [2, 2], { rough: 1 })
  const sec = k.mat('#2a2018', { rough: 1 })
  // массив земли вокруг ямы — в разрезе: под полом, за задней стеной, справа и слева (по обе стороны траншеи);
  // сверху — лесная подстилка; передний срез — тёмной каймой. Перед срезом земли нет (разрез «кукольного домика»).
  const leaves = k.texN(leafTex(), 3, 2, { rough: 1 })
  const slabSoil = (x0: number, x1: number, z0: number, z1: number, y0: number) => {
    k.box(x1 - x0, -y0, z1 - z0, soil, (x0 + x1) / 2, y0, (z0 + z1) / 2, { parent: g })
    k.box(x1 - x0, 0.03, z1 - z0, leaves, (x0 + x1) / 2, 0.0, (z0 + z1) / 2, { parent: g, cast: false })
  }
  k.box(X1 - X0 + 4.6, 0.6, ZF - ZB + 1.4, soil, -0.8, FL - 0.6, (ZB - 1.4 + ZF) / 2, { parent: g })
  slabSoil(X0 - 3.2, X1 + 1.6, ZB - 1.4, ZB, FL)
  slabSoil(X1, X1 + 1.6, ZB, ZF, FL)
  slabSoil(X0 - 3.2, X0, ZB, DOOR.z0 - 0.15, FL)
  slabSoil(X0 - 3.2, X0, DOOR.z1 + 0.15, ZF, FL)
  // левая стена с проёмом двери (за ней — траншея со ступенями)
  wall(k, ZF - ZB, -FL + RF, soil, 0, FL, 0, [[DOOR.z0 - ZB, 0, DOOR.z1 - DOOR.z0, DOOR.h]], { parent: k.group(X0, 0, ZB, { parent: g, ry: -90 }), thick: 0.3 })
  k.box(X1 - X0, 0.02, ZF - ZB, k.tex(plaster('#54442f', { worn: 1, key: 'zm-floor' }), [2, 2], { rough: 1 }), 0, FL, (ZB + ZF) / 2, { parent: g, cast: false })
  for (let i = 0; i < 6; i++) k.cyl(0.09, 0.09, -FL + RF, logs, X0 + 0.15 + i * ((X1 - X0 - 0.3) / 5), FL, ZB + 0.12, { parent: g, seg: 7 })
  k.box(X1 - X0, -FL + RF, 0.06, logs, 0, FL, ZB + 0.04, { parent: g })
  k.box(0.06, -FL + RF, ZF - ZB, logs, X1 - 0.03, FL, (ZB + ZF) / 2, { parent: g })
  // стенки над землёй до наката — тоже земля (обвалована)
  k.box(0.5, RF, ZF - ZB, soil, X1 + 0.25, 0, (ZB + ZF) / 2, { parent: g })
  // накат: брёвна поперёк; поверх — земляной бугор с дёрном (в разрезе — ровный срез спереди)
  for (let i = 0; i < 9; i++) k.cyl(0.11, 0.11, X1 - X0 + 0.6, logs, (X1 - X0 + 0.6) / 2, RF, ZB + 0.2 + i * 0.42, { parent: g, rz: 90, seg: 8 })
  const hump = (r: number): [number, number][] => {
    const pts: [number, number][] = []
    for (let i = 0; i <= 16; i++) {
      const u = i / 16
      pts.push([X0 - 0.8 + u * (X1 - X0 + 1.6), RF + 0.2 + Math.sin(u * Math.PI) * r])
    }
    pts.push([X1 + 0.8, RF], [X0 - 0.8, RF])
    return pts
  }
  k.extrude(hump(0.85), ZF - ZB + 0.6, soil, 0, 0, ZF, { parent: g })
  k.extrude(hump(0.9), ZF - ZB + 0.6, turf, 0, 0.05, ZF - 0.12, { parent: g })
  // срез земли — тёмной каймой: под полом во всю ширину и по бокам ямы (проём землянки открыт)
  const SX0 = -0.8 - (X1 - X0 + 4.62) / 2
  const SX1 = -0.8 + (X1 - X0 + 4.62) / 2
  k.box(SX1 - SX0, 0.6, 0.02, sec, (SX0 + SX1) / 2, FL - 0.6, ZF + 0.012, { parent: g, cast: false })
  k.box(X0 - SX0, -FL, 0.02, sec, (SX0 + X0) / 2, FL, ZF + 0.012, { parent: g, cast: false })
  k.box(SX1 - X1, -FL, 0.02, sec, (X1 + SX1) / 2, FL, ZF + 0.012, { parent: g, cast: false })
  // траншея с земляными ступенями слева
  for (let i = 0; i < 4; i++) k.box(0.5, 0.25 * (i + 1), DOOR.z1 - DOOR.z0 + 0.3, soil, X0 - 0.5 - i * 0.5, FL, (DOOR.z0 + DOOR.z1) / 2, { parent: g })
  coffinBox(k, g)
  // крышка гроба — у стены
  const lid = k.group(COF.x1 + 0.55, FL, ZB + 0.25, { parent: g, rz: 6 })
  k.box(0.6, 2.1, 0.06, k.tex(planks('#7a5634', { dir: 'v', n: 3, worn: 0.8, key: 'zm-oak2' }), [1, 1], { rough: 0.6 }), 0, 0, 0, { parent: lid })
  rod(k, [-0.15, 1.5, 0.04], [0.15, 1.5, 0.04], 0.012, k.mat('#2a1e16', { rough: 0.8 }), lid, 4)
  rod(k, [0, 1.3, 0.04], [0, 1.8, 0.04], 0.012, k.mat('#2a1e16', { rough: 0.8 }), lid, 4)
  // образок с лампадкой в углу
  const icon = k.group(X1 - 0.25, FL + 1.5, ZB + 0.2, { parent: g, ry: -40 })
  k.box(0.26, 0.32, 0.03, k.mat('#8a6a3a', { rough: 0.5 }), 0, 0, 0, { parent: icon })
  k.plane(0.2, 0.26, k.mat('#c8a050', { rough: 0.6 }), 0, 0.16, 0.017, { parent: icon })
  const lampad = k.ball(0.03, k.glow('#e84a2a', 0.85), 0, -0.08, 0.1, { parent: icon, cast: false })
  // светец с ведром под лучиной
  const svetec = k.group(X1 - 0.6, FL, -0.4, { parent: g })
  k.cyl(0.14, 0.16, 0.3, k.mat('#5a4430', { rough: 1 }), 0, 0, 0, { parent: svetec, seg: 8 })
  rod(k, [0, 0.3, 0], [0, 1.25, 0], 0.015, k.mat('#2a2622', { rough: 0.5, metal: 0.5 }), svetec, 5)
  rod(k, [0, 1.25, 0], [0.12, 1.32, 0], 0.012, k.mat('#2a2622', { rough: 0.5, metal: 0.5 }), svetec, 5)
  k.cyl(0.12, 0.1, 0.24, k.mat('#5a5c58', { rough: 0.5, metal: 0.5 }), 0.15, 0, 0.25, { parent: svetec, seg: 10 })
  // полка у двери: сухари
  k.box(0.36, 0.04, 0.6, logs, SHELF[0], SHELF[1], SHELF[2], { parent: g })
  k.bake(g)
  const sukhari = k.group(SHELF[0], SHELF[1] + 0.04, SHELF[2])
  for (let i = 0; i < 9; i++) k.box(0.08, 0.035, 0.05, k.mat('#a07a4a', { rough: 0.9 }), ((i % 3) - 1) * 0.085, Math.floor(i / 3) * 0.032, ((i * 7) % 3 - 1) * 0.12, { parent: sukhari, ry: i * 31 })
  k.ball(0.12, k.mat('#8a7a5a', { rough: 1 }), 0.02, 0.05, -0.2, { parent: sukhari, scale: [1, 0.6, 1], seg: 8 })
  // керосин у гроба, «Арагац» и «Клопин» на полке
  const kerosene = k.group(COF.x1 + 0.12, FL, COF.z + 0.55)
  k.lathe(
    [
      [0.001, 0],
      [0.06, 0],
      [0.065, 0.16],
      [0.03, 0.22],
      [0.02, 0.28],
      [0.001, 0.28],
    ],
    k.mat('#b8c8c0', { rough: 0.05, metal: 0.2, transparent: true, opacity: 0.55 }),
    0,
    0,
    0,
    { parent: kerosene },
  )
  k.cyl(0.018, 0.02, 0.04, k.mat('#8a6a4a', { rough: 0.8 }), 0, 0.27, 0, { parent: kerosene, seg: 6 })
  k.box(0.2, 0.02, 0.14, k.mat('#c8bca0', { rough: 1 }), 0.18, 0, 0.05, { parent: kerosene, ry: 20, cast: false })
  const aragats = k.group(SHELF[0], SHELF[1] + 0.04, SHELF[2] + 0.22)
  k.box(0.1, 0.12, 0.16, k.mat('#ffffff', { map: labelTex('aragats', 'АРАГАЦЪ', 'порошокъ противъ клоповъ', '#d8c890'), rough: 0.9 }), 0, 0, 0, { parent: aragats, ry: 90 })
  const klopin = k.group(SHELF[0], SHELF[1] + 0.04, SHELF[2] + 0.08)
  k.lathe(
    [
      [0.001, 0],
      [0.045, 0],
      [0.048, 0.13],
      [0.022, 0.17],
      [0.016, 0.21],
      [0.001, 0.21],
    ],
    k.mat('#e090a8', { rough: 0.05, metal: 0.1, transparent: true, opacity: 0.75 }),
    0,
    0,
    0,
    { parent: klopin },
  )
  k.plane(0.07, 0.06, k.mat('#ffffff', { map: labelTex('klopin', 'КЛОПИНЪ', 'бр. Гликъ', '#ece4cc'), rough: 0.9 }), 0.049, 0.07, 0, { parent: klopin, ry: 90 })
  // клопы — «вишневые»
  const bugs = k.group()
  const bugM = k.mat('#7a1a1a', { rough: 0.35 })
  for (let i = 0; i < 14; i++) k.ball(0.02, bugM, 0, 0, 0, { parent: bugs, scale: [1.3, 0.45, 1], seg: 6, cast: false })
  // дверь землянки (на петлях в левой стене)
  const door = k.group(X0 - 0.05, FL, DOOR.z0)
  k.box(0.05, DOOR.h - 0.04, DOOR.z1 - DOOR.z0 - 0.04, k.tex(planks('#6a5640', { dir: 'v', n: 4, worn: 1, key: 'zm-door' }), [1, 1], { rough: 1 }), 0, 0, (DOOR.z1 - DOOR.z0) / 2, { parent: door })
  return { door, sukhari, kerosene, aragats, klopin, bugs, lampad, lid }
}

// ───────────── C. лес и D. конная база ─────────────

interface Forest {
  train: THREE.Group
  loco: ReturnType<typeof locomotive>
  cars: ReturnType<typeof railCar>[]
  bird: Bird
  trees: THREE.Group
}

function forest(k: Kit): Forest {
  const g = k.group()
  k.box(40, 0.05, 30, k.texN(leafTex(), 12, 9, { rough: 1 }), FX, -0.05, -6, { parent: g, cast: false })
  const fir = k.mat('#24382a', { rough: 1 })
  const firD = k.mat('#1c2c22', { rough: 1 })
  const bark = k.mat('#4a3a2a', { rough: 1 })
  const bBark = k.mat('#e4e0d8', { rough: 0.9 })
  const gold = k.mat('#c8a040', { rough: 1 })
  const gold2 = k.mat('#a8903a', { rough: 1 })
  const crown = k.mat('#2e3e2a', { rough: 1 })
  for (const [x, z, h, d] of [
    [FX - 14, -6, 9, 0],
    [FX - 11, -10, 11, 1],
    [FX - 9.5, -3.5, 7.5, 0],
    [FX + 9, -5, 10, 1],
    [FX + 12, -9, 12, 0],
    [FX + 14.5, -3, 8, 1],
    [FX - 4, -11, 12, 0],
    [FX + 4, -12, 11, 1],
    [FX + 0.5, -8, 9, 0],
  ] as const)
    spruce(k, g, x, z, h, d ? firD : fir, bark)
  for (const [x, z, h, d] of [
    [FX - 7.5, -1.5, 7, 0],
    [FX + 5.5, -2.5, 8, 1],
    [FX + 7.6, 1.2, 6.5, 0],
    [FX - 12.5, 1.8, 7, 1],
    [FX + 1.8, -4.2, 7.5, 1],
  ] as const)
    birch(k, g, x, z, h, d ? gold2 : gold, bBark)
  for (const [x, z, h] of [
    [FX - 16, -14, 12],
    [FX + 16, -14, 13],
  ] as const)
    pine(k, g, x, z, h, crown, bark)
  // холм землянки с дверью; тропа вправо
  const turf = k.tex(plaster('#4a5a34', { worn: 1, key: 'zm-turf' }), [2, 2], { rough: 1 })
  k.ball(2.6, turf, HUT[0], -0.4, HUT[2], { parent: g, scale: [1.2, 0.55, 0.9], seg: 16 })
  k.box(0.9, 1.5, 0.12, k.tex(planks('#6a5640', { dir: 'v', n: 4, worn: 1, key: 'zm-door' }), [1, 1], { rough: 1 }), HUT[0] + 0.3, 0, HUT[2] + 2.3, { parent: g, ry: -12 })
  k.box(1.3, 0.12, 0.3, k.mat('#5a4632', { rough: 1 }), HUT[0] + 0.3, 1.5, HUT[2] + 2.35, { parent: g, ry: -12 })
  for (let i = 0; i < 10; i++) k.box(0.7, 0.012, 0.5, k.mat('#6a5a42', { rough: 1 }), HUT[0] + 2 + i * 1.3, 0.0, HUT[2] + 3.2 + Math.sin(i * 0.7) * 0.6, { parent: g, ry: (i * 17) % 30, cast: false })
  // насыпь с рельсами
  k.extrude(
    [
      [-30, 0],
      [30, 0],
      [27, 1.6],
      [-27, 1.6],
    ],
    5,
    k.tex(plaster('#6a6050', { worn: 1, key: 'zm-embank' }), [3, 3], { rough: 1 }),
    FX,
    0,
    RAIL_Z + 2.5,
    { parent: g },
  )
  k.bake(g)
  track(k, FX - 30, FX + 30, RAIL_Z, 1.6)
  // белые грибы-толстобрюшки у самой землянки
  const cap = k.mat('#6a4428', { rough: 0.6 })
  const stem = k.mat('#e8e0cc', { rough: 0.9 })
  const mush = k.group(MUSH[0], 0, MUSH[2])
  for (const [dx, dz, s] of [
    [0, 0, 1.2],
    [0.22, 0.1, 0.9],
    [-0.2, 0.14, 0.8],
    [0.1, -0.2, 0.7],
    [-0.12, -0.18, 0.55],
    [0.34, -0.08, 0.5],
  ] as const) {
    k.ball(0.07 * s, stem, dx, 0.06 * s, dz, { parent: mush, scale: [1, 1.3, 1], seg: 10 })
    k.ball(0.085 * s, cap, dx, 0.15 * s, dz, { parent: mush, scale: [1, 0.55, 1], seg: 12 })
  }
  for (let i = 0; i < 5; i++) k.box(0.06, 0.004, 0.03, gold, Math.cos(i) * 0.3, 0.004, Math.sin(i) * 0.25, { parent: mush, ry: i * 40, cast: false })
  // ветка с птахой
  // ветка от ствола берёзы проходит точно под лапками птахи (верх ветки — на высоте BIRD_AT.y − 0,02)
  const tip: V3 = [BIRD_AT[0] - 0.25, BIRD_AT[1] + 0.059, BIRD_AT[2] + 0.106]
  rod(k, [FX + 5.66, 2.5, -2.5], tip, 0.028, bBark, k.root, 6)
  k.ball(0.028, bBark, tip[0], tip[1], tip[2], { seg: 8 })
  rod(k, tip, [tip[0] - 0.24, tip[1] + 0.09, tip[2] + 0.03], 0.012, bBark, k.root, 5)
  rod(k, [BIRD_AT[0] + 0.25, BIRD_AT[1] - 0.155, BIRD_AT[2] - 0.107], [BIRD_AT[0] + 0.43, BIRD_AT[1] + 0.125, BIRD_AT[2] - 0.087], 0.012, bBark, k.root, 5)
  const b = bird(k, BIRD_AT[0], BIRD_AT[1] - 0.02, BIRD_AT[2], { turn: 20, color: '#5a5a4a', breast: '#c8743a', s: 1.6 })
  // поезд: паровоз и два вагона
  const train = k.group(FX - 40, 1.6, RAIL_Z)
  const loco = locomotive(k, train)
  const cars = [0, 1].map((i) => {
    const c = railCar(k, { parent: train })
    c.root.position.x = -11.4 - 7.4 - i * CAR_PITCH
    return c
  })
  train.visible = false
  void GAUGE
  return { train, loco, cars, bird: b, trees: g }
}

function base(k: Kit): THREE.Group {
  const g = k.group()
  k.box(26, 0.05, 12, k.tex(plaster('#6a665e', { worn: 1, key: 'zm-cobble' }), [2, 2], { rough: 0.95 }), MKX, -0.05, 2, { parent: g, cast: false })
  const brick = k.tex(plaster('#8a4a34', { worn: 0.9, key: 'zm-brick' }), [2, 2], { rough: 1 })
  wall(k, 20, 3.4, brick, MKX - 10, 0, -2.5, [[8.4, 0, 3.2, 3.0]], { parent: g, thick: 0.5 })
  for (const dx of [-1.8, 1.8]) k.box(0.6, 3.8, 0.7, brick, MKX + dx, 0, -2.8, { parent: g })
  k.box(4.6, 0.3, 0.7, brick, MKX, 3.4, -2.8, { parent: g })
  board(
    k,
    canvasTex('zm-mkx', 1024, 160, (ctx, w, h, rnd) => {
      ctx.fillStyle = '#e4dcc4'
      ctx.fillRect(0, 0, w, h)
      ctx.strokeStyle = RED
      ctx.lineWidth = 6
      ctx.strokeRect(8, 8, w - 16, h - 16)
      fitText(ctx, 'КОННАЯ БАЗА', w / 2, h * 0.32, 52, w * 0.8, { font: SERIF, color: RED, weight: 700, ls: 0.1 })
      fitText(ctx, 'МОСКОВСКОГО КОММУНАЛЬНОГО ХОЗЯЙСТВА', w / 2, h * 0.72, 40, w * 0.9, { font: SERIF, color: INK, weight: 700, ls: 0.04 })
      stains(ctx, w, h, rnd, 10, 0.25, 0.3)
    }),
    4.8,
    0.75,
    MKX,
    4.6,
    -2.4,
    { parent: g, frame: '#3a2a1e' },
  )
  // ворота распахнуты, во дворе — конюшня
  for (const s of [-1, 1]) k.box(1.5, 2.9, 0.08, k.mat('#4a5a4a', { rough: 0.8 }), MKX + s * 2.3, 0.05, -1.6, { parent: g, ry: s * 60 })
  k.box(14, 3.2, 5, k.tex(plaster('#a8a090', { worn: 1, key: 'zm-stable' }), [3, 3], { rough: 1 }), MKX + 2, 0, -12, { parent: g })
  const tin = k.texN(roofTin('#5a5c56'), 4, 2, { rough: 0.6, metal: 0.3 })
  roof(k, 14, 5, 1.2, tin, MKX - 5, 3.2, -9.5, { parent: g, over: 0.3 })
  for (let i = 0; i < 4; i++) k.box(1.4, 2.2, 0.06, k.mat('#3a2a1e', { rough: 0.8 }), MKX - 3.5 + i * 3.2, 0, -9.48, { parent: g })
  k.bake(g)
  // телега-полок с лошадью
  const c = cart(k, MKX + 1.0, 1.6, { load: 'none' })
  const horse = beast(k, CAB_HORSE, MKX + 1.0 - 3.3, 1.6)
  horse.root.rotation.y = 0
  const holder = k.group()
  holder.add(c)
  holder.add(horse.root)
  holder.visible = false
  return holder
}

// ───────────── люди ─────────────

const STAND: Pose = { legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], sit: false, lean: 0, twist: 0, bow: 0 }

/** Длинная лёгкая седая борода — накладкой от подбородка по груди («закрывала половину гроба»). */
function longBeard(k: Kit, d: Doll): void {
  const m = k.mat('#ece8e0', { rough: 1 })
  const g = k.group(0, 0.36, 0.15, { parent: d.torso })
  const pts: [number, number][] = [
    [0.0, 0.02],
    [0.085, 0.0],
    [0.075, -0.25],
    [0.05, -0.5],
    [0.02, -0.66],
    [0.0, -0.7],
  ]
  // плоский клин бороды — профиль, выдавленный тонко, с прядями
  const shape: [number, number][] = [...pts, ...pts.slice(1, -1).reverse().map(([x, y]) => [-x, y] as [number, number])]
  k.extrude(shape, 0.05, m, 0, 0, 0.03, { parent: g, bevel: 0.015 })
  const strand = k.mat('#c8c4bc', { rough: 1 })
  for (let i = -2; i <= 2; i++) k.box(0.004, 0.5 - Math.abs(i) * 0.08, 0.004, strand, i * 0.025, -0.58 + Math.abs(i) * 0.08, 0.05, { parent: g, cast: false })
}

/** Клобук с отвесным козырьком, закрывающим лицо, и вериги поверх рясы. */
function klobuk(k: Kit, d: Doll): THREE.Group {
  const g = k.group(0, 0, 0, { parent: d.head })
  const black = k.mat('#141210', { rough: 0.9 })
  k.cyl(0.115, 0.12, 0.2, black, 0, 0.1, -0.005, { parent: g, seg: 16 })
  k.box(0.2, 0.2, 0.012, black, 0, -0.08, 0.13, { parent: g })
  // вериги — цепи крест-накрест по груди
  const iron = k.mat('#3a3836', { rough: 0.5, metal: 0.6 })
  const ch = k.group(0, 0, 0, { parent: d.torso })
  for (let i = 0; i < 9; i++) {
    for (const s of [-1, 1]) {
      const r = new THREE.Mesh(new THREE.TorusGeometry(0.022, 0.006, 4, 8), iron)
      r.position.set(s * (0.12 - i * 0.027), 0.36 - i * 0.04, 0.15)
      r.rotation.set(Math.PI / 2, 0, s * 0.8 + i)
      ch.add(r)
    }
  }
  g.userData.chains = ch
  return g
}

/** Галифе (у кегли ног нет — пузырями по бокам бёдер), маузер в деревянной кобуре, шпоры. */
function prishelecKit(k: Kit, d: Doll): void {
  const khaki = k.mat('#5a5a40', { rough: 0.95 })
  for (const s of [-1, 1]) k.ball(0.16, khaki, s * 0.17, -0.22, 0, { parent: d.torso, scale: [0.85, 1.15, 0.9], seg: 10 })
  const box = k.group(-0.2, -0.08, 0.05, { parent: d.torso, rz: -8 })
  k.box(0.07, 0.3, 0.11, k.mat('#6a3a20', { rough: 0.25, metal: 0.1 }), 0, -0.3, 0, { parent: box })
  k.box(0.012, 0.32, 0.012, k.mat('#2a2018', { rough: 0.6 }), 0.05, -0.05, 0, { parent: box, rz: 30 })
  const spur = k.mat('#a8a49a', { rough: 0.3, metal: 0.8 })
  for (const s of [-1, 1]) {
    const r = new THREE.Mesh(new THREE.TorusGeometry(0.025, 0.006, 4, 10), spur)
    r.position.set(s * 0.06, 0.035, -0.12)
    d.root.add(r)
  }
}

function people(k: Kit, Hu: Hut, Fo: Forest, Base: THREE.Group, views: Record<string, View3D>): void {
  const evpl = doll(k, EVPL, 0, 0, STAND)
  const bare = doll(k, EVPL_BARE, 0, 0, STAND)
  const kucher = doll(k, EVPL_KUCHER, 0, 0, STAND)
  const muzhik = doll(k, KRESTYANIN, 0, 0, STAND)
  const visitors = [0, 1, 2].map(() => doll(k, PRISHELEC, 0, 0, STAND))
  for (const d of [evpl, bare, kucher, muzhik, ...visitors]) d.root.visible = false
  longBeard(k, evpl)
  longBeard(k, bare)
  const kl = klobuk(k, evpl)
  for (const v of visitors) prishelecKit(k, v)
  // мешок с сухарями и бутылочка у старика
  const sack = inHand(k, muzhik, 'L', 0.04, -0.12, 0.06)
  k.ball(0.15, k.mat('#a8946a', { rough: 1 }), 0, -0.12, 0, { parent: sack, scale: [1, 1.2, 0.8], seg: 9 })
  const bottle = inHand(k, muzhik, 'R', 0, -0.05, 0.05)
  k.cyl(0.035, 0.035, 0.16, k.mat('#b8c8c0', { rough: 0.05, transparent: true, opacity: 0.6 }), 0, -0.08, 0, { parent: bottle, seg: 8 })
  // лучина в руке схимника — горит
  const lu = inHand(k, evpl, 'R', 0, -0.06, 0.05, [0, 0, 70])
  k.box(0.012, 0.32, 0.012, k.mat('#c8a878', { rough: 0.9 }), 0, 0.08, 0, { parent: lu })
  const flame = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDisc('#ffc060', 'luchina'), color: '#ffb050', transparent: true, depthWrite: false, fog: false }))
  flame.position.set(0, 0.28, 0)
  flame.scale.set(0.12, 0.2, 1)
  lu.add(flame)
  lu.visible = false
  const luL = new THREE.PointLight('#ffa850', 0, 5, 1.5)
  lu.add(luL)
  // тряпица с керосином
  const rag = inHand(k, evpl, 'R', 0, -0.07, 0.05)
  k.box(0.1, 0.03, 0.08, k.mat('#c8bca0', { rough: 1 }), 0, -0.02, 0, { parent: rag, cast: false })
  rag.visible = false
  // лежит в гробу: изголовье — у COF.x0, изножье — у COF.x1
  const lieOuter = k.group(COF.x1 - 0.12, COF.y + 0.24, COF.z, { ry: 90 })
  const lie = k.group(0, 0, 0, { parent: lieOuter, rx: -90 })
  let lying = false
  const toCoffin = () => {
    if (lying) return
    lying = true
    lie.add(evpl.root)
    evpl.root.position.set(0, 0, 0)
    evpl.v.turn = 0
  }
  const toFloor = () => {
    if (!lying) return
    lying = false
    k.root.add(evpl.root)
    evpl.root.position.y = FL
  }
  const cueE = new Cue()
  const cueV = new Cue()
  let es = ''
  let vs = ''
  let clock = 0
  const floorAt = (d: Doll) => (d.root.position.y = FL)
  const enterE = (s: string) => {
    const id = cueE.next()
    lu.visible = s === 'burn'
    rag.visible = s === 'smear'
    kl.visible = s === 'klobuk'
    ;(kl.userData.chains as THREE.Object3D).visible = s === 'klobuk'
    if (s === 'lie' || s === 'wake' || s === 'toss') {
      toCoffin()
      evpl.set({ ...STAND, bow: s === 'wake' ? 34 : 0, armL: [2, 6, 8, 0], armR: [2, 6, 8, 0], head: [0, s === 'wake' ? 10 : -6, 0] })
      return
    }
    toFloor()
    switch (s) {
      case 'klobuk':
        // у Святых ворот обители: клобук с отвесным козырьком, ряса, вериги
        evpl.root.position.y = 0
        evpl.place(OX, 2.2, 0).set({ ...STAND, bow: 4, armL: [10, 4, 30, 0], armR: [10, -4, 30, 0], head: [0, 6, 0] })
        break
      case 'coffin':
        floorAt(evpl)
        evpl.place(-0.1, -0.6, -20).set({ ...STAND, bow: 10, armL: ARMS.front, armR: ARMS.front, head: [0, 18, 0] })
        break
      case 'look':
        floorAt(evpl)
        evpl.place(X0 + 0.95, -1.0, -110).set({ ...STAND, bow: 8, armL: ARMS.down, armR: [30, -10, 30, 0], head: [0, 12, 0] })
        break
      case 'peer':
        floorAt(evpl)
        evpl.place(COF.x0 - 0.35, -1.45, 100).set({ ...STAND, bow: 38, armL: [40, 10, 30, 0], armR: [40, -10, 30, 0], head: [0, 26, 0] })
        break
      case 'ask':
        floorAt(evpl)
        evpl.place(X0 + 1.0, -0.3, -100).set({ ...STAND, bow: 6, armR: [50, -10, 60, -20], armL: ARMS.down, head: [0, 6, 0] })
        break
      case 'smear':
        floorAt(evpl)
        evpl.place(0.3, -1.0, 180).set({ ...STAND, bow: 44, armR: [44, -10, 20, 0], armL: [30, 10, 30, 0], head: [0, 26, 0] })
        break
      case 'pray':
        // на коленях перед образком (кегля «опускается»)
        floorAt(evpl)
        evpl.place(0.95, -0.85, 140).set({ ...STAND, bow: 14, armL: ARMS.chest, armR: [70, -14, 130, -60], head: [0, -10, 0] })
        evpl.root.position.y = FL - 0.45
        break
      case 'burn':
        floorAt(evpl)
        evpl.place(-0.3, -1.0, 175).set({ ...STAND, bow: 36, armR: [64, -10, 30, 0], armL: [30, 10, 30, 0], head: [0, 26, 0] })
        break
      case 'sit':
        floorAt(evpl)
        evpl.place(0.2, -1.32, 0).set({ sit: true, seat: COF.y + COF.h - FL, bow: 22, armL: [70, 20, 120, -60], armR: [70, -20, 120, -60], head: [0, 30, 0] })
        break
      case 'leave':
        floorAt(evpl)
        evpl.place(0.0, -0.9, -90).set({ ...STAND, armL: ARMS.down, armR: ARMS.down })
        void evpl.walkTo(X0 + 0.45, (DOOR.z0 + DOOR.z1) / 2, 0.9).then(() => (cueE.live(id) ? evpl.walkTo(X0 - 1.6, (DOOR.z0 + DOOR.z1) / 2, 0.9) : undefined))
        break
    }
  }
  const enterB = (s: string) => {
    if (s === 'out') bare.place(HUT[0] + 0.6, HUT[2] + 3.0, 15).set({ ...STAND, bow: -6, armL: ARMS.down, armR: ARMS.down, head: [0, -14, 0] })
    if (s === 'go') {
      bare.place(HUT[0] + 0.8, HUT[2] + 3.1, 80).set({ ...STAND, armL: ARMS.down, armR: ARMS.down, head: [0, -4, 0] })
      void bare.walkTo(HUT[0] + 14, HUT[2] + 3.4, 0.6)
    }
  }
  const enterV = (s: string) => {
    const id = cueV.next()
    const spots: [number, number, number][] = [
      [COF.x0 - 0.42, -1.45, 96],
      [COF.x1 + 0.42, -1.35, -96],
      [2.05, -1.05, -112],
    ]
    visitors.forEach((v, i) => {
      v.root.visible = s !== ''
      if (!s) return
      floorAt(v)
      if (s === '1') v.place(spots[i][0], spots[i][1], spots[i][2]).set({ ...STAND, bow: 14, armL: i === 1 ? [30, 30, 90, -40] : ARMS.back, armR: ARMS.down, head: [0, 26, 0] })
      else {
        v.set({ ...STAND, bow: 18 })
        void v.wait(i * 0.6).then(() => (cueV.live(id) ? v.walkTo(X0 + 0.4, (DOOR.z0 + DOOR.z1) / 2, 1.0) : undefined)).then(() => (cueV.live(id) ? v.walkTo(X0 - 2.0, (DOOR.z0 + DOOR.z1) / 2, 1.0) : undefined))
      }
    })
  }
  let bs = ''
  let trainT = -1
  let doorTo = 0
  k.flagHooks.push((f) => {
    const IN = ['klobuk', 'coffin', 'lie', 'look', 'wake', 'toss', 'peer', 'ask', 'smear', 'pray', 'burn', 'sit', 'leave']
    const e = IN.includes(f.evpl ?? '') ? f.evpl : ''
    evpl.root.visible = e !== ''
    if (e !== es) {
      es = e
      if (e) enterE(e)
      else {
        cueE.next()
        toFloor()
      }
    }
    const b = f.evpl === 'out' || f.evpl === 'go' ? f.evpl : ''
    bare.root.visible = b !== ''
    if (b !== bs) {
      bs = b
      if (b) enterB(b)
    }
    kucher.root.visible = f.kucher === '1'
    Base.visible = f.kucher === '1'
    if (f.kucher === '1') kucher.place(MKX + 0.2, 1.6, -90).set({ sit: true, seat: 1.0, armL: [56, -6, 40, -20], armR: [56, 6, 40, -20], head: [0, -6, 0] })
    muzhik.root.visible = f.muzhik === 'door'
    if (f.muzhik === 'door') {
      floorAt(muzhik)
      muzhik.place(X0 + 0.3, (DOOR.z0 + DOOR.z1) / 2 + 0.1, 70).set({ ...STAND, bow: 10, armL: [30, 10, 40, 0], armR: [40, -10, 50, -20], head: [0, 14, 0] })
    }
    const v = f.visitors === '1' || f.visitors === 'go' ? f.visitors : ''
    if (v !== vs) {
      vs = v
      enterV(v)
    }
    Hu.sukhari.visible = f.sukhari !== '0'
    Hu.kerosene.visible = f.kerosene === '1'
    Hu.aragats.visible = f.aragats === '1'
    Hu.klopin.visible = f.klopin === '1'
    Hu.bugs.visible = f.bugs === '1'
    doorTo = f.muzhik === 'door' || f.visitors === '1' || f.visitors === 'go' || f.evpl === 'leave' ? -1.3 : 0
    if (f.train === 'go') {
      if (trainT < 0) trainT = clock
    } else trainT = -1
    Fo.train.visible = trainT >= 0
    for (const d of [evpl, bare]) {
      if (!d.root.visible) continue
      d.update(clock, 0)
      d.root.updateMatrixWorld(true)
    }
    aimAll()
  })
  const aimP = new THREE.Vector3()
  const aimAll = () => {
    const d = bare.root.visible ? bare : evpl
    if (lying && d === evpl) {
      Object.assign(views.evpl, views.coffin)
      return
    }
    if (!d.root.visible) return
    d.head.getWorldPosition(aimP)
    const close = es === 'klobuk' || bare.root.visible
    views.evpl.at = [aimP.x, aimP.y - (close ? 0.25 : 0.15), aimP.z]
    views.evpl.w = close ? 1.9 : 1.6
    views.evpl.h = close ? 1.5 : 1.2
    views.evpl.yaw = 0
    views.evpl.pitch = 6
  }
  let doorA = 0
  let rumbleT = -10
  k.fx('rumble', 3, (p) => {
    if (p < 0.05) rumbleT = clock
  })
  k.fx('dooropen', 1, () => undefined)
  const bugPath = (i: number, t: number): V3 => {
    const u = (t * 0.08 + i * 0.071) % 1
    const corner = i % 4
    // по углам тюфячка (его верх — COF.y + 0,16): у изголовья и в изножье
    const x = corner < 2 ? COF.x0 + 0.38 + u * 0.4 : COF.x1 - 0.24 - u * 0.4
    const z = COF.z + (corner % 2 ? 0.13 : -0.13) * (1 - u * 0.3)
    return [x, COF.y + 0.17 + Math.sin(t * 3 + i) * 0.002, z]
  }
  k.anim((t, dt) => {
    clock = t
    doorA += (doorTo - doorA) * Math.min(1, dt * 3)
    Hu.door.rotation.y = doorA
    if (Hu.bugs.visible) Hu.bugs.children.forEach((m, i) => m.position.set(...bugPath(i, t)))
    if (es === 'toss') evpl.v.turn = Math.sin(t * 1.4) * 30
    else if (es === 'smear') evpl.v.armR1 = -10 + Math.sin(t * 4) * 18
    else if (es === 'burn') {
      evpl.v.armR1 = -10 + Math.sin(t * 1.2) * 14
      luL.intensity = 1.6 + Math.sin(t * 13) * 0.4
      flame.scale.set(0.11 + Math.sin(t * 17) * 0.015, 0.2 + Math.sin(t * 11) * 0.03, 1)
    }
    // поезд идёт по насыпи
    if (trainT >= 0) {
      const dist = (t - trainT) * 9
      Fo.train.position.x = FX - 40 + dist
      rollLoco(Fo.loco, dist)
      for (const c of Fo.cars) rollCar(c, dist)
      if (Fo.train.position.x > FX + 70) trainT = t
    }
    // «Земля задрожала»: деревья вздрагивают
    const r = t - rumbleT
    Fo.trees.position.y = r >= 0 && r < 3 ? Math.sin(r * 47) * 0.012 * (1 - r / 3) : 0
    birdIdle(Fo.bird, t, 0.3, true)
    aimAll()
  })
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  // «Была ранняя, сухая осень»
  day: {
    sky: ['#a8b8c0', '#d8d8c8', '#ece0c4'],
    sun: { dir: [0.55, 0.5, 0.6], color: '#ffe8c4', power: 2.2 },
    hemi: { sky: '#d8d4c4', ground: '#5a4a38', power: 1.0 },
    fog: { color: '#d4ccb8', density: 0.006 },
    exposure: 1.32,
    sat: 0.5,
    clouds: { color: '#fffaf0', opacity: 0.3 },
    vignette: 0.5,
  },
  night: {
    sky: ['#03060a', '#080e14', '#141e28'],
    sun: { dir: [0.5, 0.6, 0.5], color: '#6e84a0', power: 0.25 },
    hemi: { sky: '#2a3446', ground: '#140e0a', power: 0.32 },
    fog: { color: '#0a0806', density: 0.005 },
    exposure: 1.7,
    sat: 0.42,
    lit: true,
    stars: 0.5,
    ink: '#08060a',
    paper: '#e2d4bc',
    vignette: 0.72,
  },
}

const views: Record<string, View3D> = {
  wide: { at: [0, 0.4, -0.7], w: 7.4, h: 4.4, pitch: 6 },
  // A. обитель
  obitel: { at: [OX + 1, 5.0, -2], w: 24, h: 12, pitch: 4 },
  klobuk: { at: [OX, 1.68, 2.2], w: 0.8, h: 0.62, pitch: 2 },
  // B. землянка
  // h ≈ w / 1,12 — кадр почти квадратный, и движок не поднимает его к накату
  dugout: { at: [-0.45, 0.1, -1.0], w: 4.1, h: 3.66, pitch: 6 },
  // в гроб — сверху-спереди, камера под накатом (выше — брёвна закроют кадр)
  coffin: { at: [0, COF.y + 0.36, COF.z + 0.05], w: 2.4, h: 2.14, pitch: 18 },
  shelf: { at: [SHELF[0] + 0.25, SHELF[1] + 0.1, SHELF[2]], w: 1.3, h: 1.0, yaw: 38, pitch: 8 },
  door: { at: [X0 + 0.8, FL + 1.0, -0.4], w: 2.6, h: 2.1, yaw: 18, pitch: 6 },
  visitors: { at: [0.35, FL + 1.05, -1.1], w: 4.4, h: 3.9, pitch: 10 },
  bugs: { at: [COF.x1 - 0.45, COF.y + 0.15, COF.z - 0.02], w: 0.8, h: 0.62, yaw: -30, pitch: 55 },
  luchina: { at: [-0.1, FL + 0.95, -1.4], w: 2.4, h: 1.5, pitch: 8 },
  aragats: { at: [SHELF[0] + 0.08, SHELF[1] + 0.12, SHELF[2] + 0.18], w: 0.8, h: 0.6, yaw: 36, pitch: 12 },
  klopin: { at: [SHELF[0] + 0.08, SHELF[1] + 0.14, SHELF[2] + 0.12], w: 0.8, h: 0.6, yaw: 36, pitch: 10 },
  // C. лес
  forest: { at: [FX - 2, 2.6, -1.5], w: 17, h: 8, pitch: 4 },
  mushrooms: { at: [MUSH[0], 0.12, MUSH[2]], w: 1.0, h: 0.72, pitch: 22 },
  bird: { at: [BIRD_AT[0], BIRD_AT[1] + 0.06, BIRD_AT[2]], w: 0.9, h: 0.65, pitch: 2 },
  train: { at: [FX, 3.0, RAIL_Z + 3], w: 24, h: 9, pitch: 3 },
  path: { at: [HUT[0] + 7, 1.4, HUT[2] + 3.4], w: 14, h: 6, pitch: 5 },
  // D. Москва
  base: { at: [MKX - 0.4, 1.7, 1.2], w: 10, h: 4.8, pitch: 5 },
  // герой (следует за куклой)
  evpl: { at: [OX, 1.5, 2.2], w: 1.9, h: 1.5 },
}

export const zemlyanka3d: Scene3D = {
  id: 'zemlyanka',
  title: 'Аверкиева пустынь',
  fov: 30,
  shadow: { center: [0, 0, -1], size: 10 },
  liveViews: true,
  cast: [EVPL, EVPL_BARE, EVPL_KUCHER, KRESTYANIN, PRISHELEC],
  beasts: [CAB_HORSE],
  defaultTime: 'day',
  times,
  build(k) {
    obitel(k)
    const Hu = hut(k)
    const Fo = forest(k)
    const Base = base(k)
    people(k, Hu, Fo, Base, views)
    // свет в землянке: днём — из дверей и сквозь накат; ночью — лампадка
    const fill = new THREE.PointLight('#fff0dc', 4.2, 9, 1.0)
    fill.position.set(0.2, FL + 1.6, 0.5)
    k.root.add(fill)
    // над гробом — мягкий свет сквозь щели наката
    const top = new THREE.PointLight('#f4e8d4', 2.8, 4.5, 1.2)
    top.position.set(0.1, FL + 1.75, COF.z + 0.5)
    k.root.add(top)
    // свет из распахнутой двери и сквозь щели наката
    const doorL = new THREE.PointLight('#f8ecd8', 1.4, 5, 1.3)
    doorL.position.set(X0 + 0.6, FL + 1.4, (DOOR.z0 + DOOR.z1) / 2)
    k.root.add(doorL)
    const lampL = new THREE.PointLight('#ff7a4a', 0, 3, 1.6)
    lampL.position.set(X1 - 0.3, FL + 1.4, ZB + 0.5)
    k.root.add(lampL)
    k.timed.push((time) => {
      const night = time === 'night'
      fill.intensity = night ? 7.5 : 4.2
      fill.color.set(night ? '#8a94aa' : '#fff0dc')
      top.intensity = night ? 3.4 : 2.8
      doorL.intensity = night ? 0 : 1.4
      lampL.intensity = night ? 5 : 0.3
      lampL.distance = night ? 6 : 3
    })
    cameraRig(k, times, { refDist: 12, refZ: 1, shadowCenter: [0, 0, -1], follow: true, followZ: -1 })
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(zemlyanka3d.hotspots)) k.ball(0.03, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
  },
  views,
  hotspots: {
    klobuk: [OX, 1.72, 2.32],
    coffin: [COF.x1 - 0.45, COF.y + COF.h, COF.z + 0.3],
    bugs: [COF.x1 - 0.42, COF.y + 0.17, COF.z - 0.1],
    aragats: [SHELF[0], SHELF[1] + 0.12, SHELF[2] + 0.22],
    mushrooms: [MUSH[0], 0.18, MUSH[2]],
  },
}
