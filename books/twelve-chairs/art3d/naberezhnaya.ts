// Вечер Ипполита Матвеевича и Лизы — в объёме (глава XX «От Севильи до Гренады»): «Они вышли на улицу, под
// карамельно-зеленое вечернее небо»; «Прошли через весь Пречистенский бульвар и вышли на набережную, к храму
// Христа-спасителя. За Москворецким мостом тянулись черно-бурые лисьи хвосты. Электрические станции Могэса дымили,
// как эскадра. Трамваи перекатывались через мосты. По реке шли лодки. Грустно повествовала гармоника»; «Демоны
// просыпались в нем. Мнился ему замечательный ужин»; «Совершенно разошедшиеся демоны, не торгуясь, посадили парочку
// на извозчика».
//
// Участки стоят по оси X далеко друг от друга; зритель всюду смотрит из +Z в −Z; тени идут за камерой (cameraRig).
//   A. Сивцев Вражек (x ≈ 0): розовый домик с мезонином (тот же, что в сцене shvarts, — с улицы), соседние дома,
//      газовый фонарь, мостовая; над крышами — карамельно-зелёное небо.
//   B. Пречистенский бульвар (x ≈ 70): липовая аллея, чугунная решётка, скамьи, фонари, памятник Гоголю в начале
//      аллеи, в конце — золотой купол храма Христа Спасителя; дома за бульваром со светящимися окнами.
//   C. Набережная (x ≈ 150): гранитный парапет, река с отблесками фонарей, гребные лодки; Большой Каменный мост
//      на быках, по нему идёт трамвай; на том берегу — Могэс с четырьмя трубами, дым «лисьими хвостами»; вдали —
//      Кремль и Москворецкий мост; храм Христа Спасителя — слева, на этом берегу; гармонист на парапете; извозчик.
//   D. Видение (x ≈ 230, время dream): «замечательный ужин» — накрытый стол, шампанское во льду, свечи.
//
// Время: caramel («карамельно-зеленое вечернее небо», по умолчанию) · dream (видение ужина).
// Флаги:
//   pair   = out (у двери розового домика) | boul (идут по аллее) | emb (у парапета) | hold («Ухватившись за руку
//            Ипполита Матвеевича») | cab (сидят в пролётке; cab — пролётка трогается);
//   demons = 1 — красные бесенята скачут вокруг Ипполита Матвеевича | 2 — подсаживают парочку на извозчика;
//   vision = supper — видение ужина.
// Виды: wide (= vrazhek), vrazhek, boulevard, gogol, emb, river, moges, most, boats, garmon, hram, pair, demons,
//   supper, cab; говорящие ipp, liza — следуют за куклами (живые виды).

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Doll, type Pose } from '../../../src/stage3d/doll'
import { type Flags, type Kit, type V3 } from '../../../src/stage3d/kit'
import { canvasTex, mud, plaster, roofTin, signTex, softDisc, stains } from '../../../src/stage3d/textures'
import { IPPOLIT_BALD_HAT, LIZA_CAP } from './cast'
import { IZVOZCHIK16, PROHOZHIE } from './cast/ch16'
import { GARMONIST, LODOCHNIK } from './cast/ch20'
import { CAB_HORSE, cab, rollCab } from './parts/cab'
import { rep, tm } from './parts/cutaway'
import { rod, taper } from './parts/shapes'
import { board, cameraRig, cobbleTex } from './parts/town'
import { tramCar } from './parts/tramcar'

const INK = '#1c1915'
const RED = '#c8321f'

const XA = 0
const XB = 70
const XC = 150
const XD = 230
/** Набережная: парапет, вода; Большой Каменный мост; Могэс. */
const PARA = { z: -1.4, h: 1.0, t: 0.55 }
const WATER_Y = -2.4
const BRIDGE_X = XC - 26
const MOGES = { x: XC + 34, z: -78 }

// ───────────── помощники ─────────────

function point(k: Kit, p: V3, color: string, power: number, dist: number, decay = 1.3, parent?: THREE.Object3D): THREE.PointLight {
  const l = new THREE.PointLight(new THREE.Color(color), power, dist, decay)
  l.position.set(...p)
  ;(parent ?? k.root).add(l)
  return l
}

function puff(color: string, parent: THREE.Object3D, opacity = 0.45): THREE.Sprite {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDisc(color), transparent: true, opacity, depthWrite: false }))
  s.scale.set(1, 1, 1)
  parent.add(s)
  return s
}

/** Фасад вечернего дома: окна (часть светится), карниз. lit — доля горящих окон. */
function houseTex(key: string, base: string, floors: number, cols: number, lit: number): THREE.CanvasTexture {
  return canvasTex('nab-house-' + key, 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = base
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 12, 0.2, 0.35)
    const fh = h / floors
    const cw = w / cols
    ctx.fillStyle = 'rgba(255,250,236,0.4)'
    ctx.fillRect(0, 0, w, 14)
    for (let f = 0; f < floors; f++)
      for (let c = 0; c < cols; c++) {
        const x = c * cw + cw * 0.26
        const y = f * fh + fh * 0.2
        ctx.fillStyle = 'rgba(250,244,230,0.85)'
        ctx.fillRect(x - 4, y - 4, cw * 0.48 + 8, fh * 0.6 + 8)
        const on = rnd() < lit
        ctx.fillStyle = on ? '#f2c66a' : '#2e3236'
        ctx.fillRect(x, y, cw * 0.48, fh * 0.6)
        ctx.fillStyle = 'rgba(250,244,230,0.9)'
        ctx.fillRect(x + cw * 0.23, y, 3, fh * 0.6)
        ctx.fillRect(x, y + fh * 0.22, cw * 0.48, 3)
      }
  })
}

/** Задник набережной: Кремль, колокольня Ивана Великого, Москворецкий мост, крыши Замоскворечья. */
function kremlinTex(): THREE.CanvasTexture {
  return canvasTex('nab-kremlin', 2048, 512, (ctx, w, h, rnd) => {
    ctx.clearRect(0, 0, w, h)
    const GOLD = '#d9b14c'
    // дальние крыши в дымке
    ctx.fillStyle = 'rgba(96,104,96,0.7)'
    ctx.beginPath()
    ctx.moveTo(0, h)
    for (let x = 0; x <= w; x += 20) ctx.lineTo(x, h * 0.72 - rnd() * 20)
    ctx.lineTo(w, h)
    ctx.fill()
    // Кремль: стена с зубцами, башни, дворец, соборы
    const k0 = w * 0.04
    const k1 = w * 0.44
    ctx.fillStyle = '#6a4038'
    ctx.fillRect(k0, h * 0.66, k1 - k0, h * 0.34)
    for (let x = k0; x < k1; x += 11) ctx.fillRect(x, h * 0.64, 6, 10)
    for (const [x, top, wd] of [[k0, 0.5, 26], [k0 + 210, 0.55, 20], [k1 - 140, 0.52, 22], [k1, 0.48, 28]] as const) {
      ctx.fillStyle = '#6a4038'
      ctx.fillRect(x - wd / 2, h * top, wd, h)
      ctx.fillStyle = '#3e4e44'
      ctx.beginPath()
      ctx.moveTo(x - wd * 0.5, h * top)
      ctx.lineTo(x, h * top - wd * 1.8)
      ctx.lineTo(x + wd * 0.5, h * top)
      ctx.fill()
    }
    ctx.fillStyle = '#b8aa88'
    ctx.fillRect(w * 0.12, h * 0.52, 180, h * 0.14)
    ctx.fillStyle = '#c8bca0'
    ctx.fillRect(w * 0.24, h * 0.5, 90, h * 0.16)
    for (const dx of [10, 30, 52, 70]) {
      ctx.fillStyle = GOLD
      ctx.beginPath()
      ctx.ellipse(w * 0.24 + dx, h * 0.5, 9, 12, 0, Math.PI, 0)
      ctx.fill()
    }
    const ix = w * 0.3
    ctx.fillStyle = '#d8ceb8'
    ctx.fillRect(ix - 13, h * 0.26, 26, h * 0.42)
    ctx.fillRect(ix - 10, h * 0.17, 20, h * 0.1)
    ctx.fillStyle = GOLD
    ctx.beginPath()
    ctx.ellipse(ix, h * 0.17, 10, 15, 0, Math.PI, 0)
    ctx.fill()
    // Москворецкий мост — длинный, низкий, на быках
    ctx.fillStyle = '#4a4440'
    ctx.fillRect(w * 0.42, h * 0.74, w * 0.3, 10)
    for (let i = 0; i < 6; i++) ctx.fillRect(w * 0.43 + i * w * 0.05, h * 0.74, 10, 26)
    // Замоскворечье: крыши, колокольни
    ctx.fillStyle = 'rgba(70,72,66,0.95)'
    ctx.beginPath()
    ctx.moveTo(w * 0.44, h)
    for (let x = w * 0.44; x <= w; x += 30) ctx.lineTo(x, h * 0.8 - rnd() * 26)
    ctx.lineTo(w, h)
    ctx.fill()
    for (let i = 0; i < 8; i++) {
      const x = w * (0.5 + rnd() * 0.48)
      ctx.fillStyle = 'rgba(70,72,66,0.95)'
      ctx.fillRect(x, h * 0.64, 12, h * 0.2)
      ctx.fillStyle = rnd() < 0.5 ? GOLD : '#4a5a4a'
      ctx.beginPath()
      ctx.ellipse(x + 6, h * 0.64, 7, 10, 0, Math.PI, 0)
      ctx.fill()
    }
  })
}

/** Вода: тёмная река с полосами отблесков (сама плоскость красится ещё и в цвет неба). */
function waterTex(): THREE.CanvasTexture {
  return canvasTex('nab-water', 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#6a7a72'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 260; i++) {
      const y = rnd() * h
      ctx.fillStyle = rnd() < 0.5 ? 'rgba(40,50,48,0.25)' : 'rgba(255,240,200,0.22)'
      ctx.fillRect(rnd() * w, y, 20 + rnd() * 60, 1.5 + rnd() * 2)
    }
  })
}

// ───────────── материалы ─────────────

interface Mats {
  cob: THREE.Material
  walk: THREE.Material
  iron: THREE.Material
  white: THREE.Material
  gold: THREE.Material
  granite: THREE.Material
  wood: THREE.Material
  woodD: THREE.Material
  leaf: THREE.Material
  trunk: THREE.Material
  roof: THREE.Material
  lampGlass: THREE.Material
}

function mats(k: Kit): Mats {
  return {
    cob: k.texN(cobbleTex(), 14, 4, { rough: 0.9 }),
    walk: k.mat('#8a8478', { rough: 0.95 }),
    iron: k.mat('#2a2826', { rough: 0.45, metal: 0.55 }),
    white: k.mat('#ece4d2', { rough: 0.85 }),
    gold: k.mat('#d8b04a', { rough: 0.3, metal: 0.8 }),
    granite: tm(k, rep(plaster('#8a8278', { worn: 0.6, key: 'nab-granite' }), 1 / 2), { rough: 0.7 }),
    wood: k.mat('#6a4a30', { rough: 0.7 }),
    woodD: k.mat('#3e2a1c', { rough: 0.7 }),
    leaf: k.mat('#4e6644', { rough: 1 }),
    trunk: k.mat('#3a2e24', { rough: 1 }),
    roof: k.texN(roofTin('#4f5a4c'), 3, 2, { rough: 0.7, metal: 0.3 }),
    lampGlass: k.glow('#ffd890'),
  }
}

/** Газовый фонарь на чугунном столбе; горит вечером. */
function gasLamp(k: Kit, M: Mats, parent: THREE.Object3D, x: number, y: number, z: number): THREE.Sprite {
  const g = k.group(x, y, z, { parent })
  k.cyl(0.06, 0.1, 3.4, M.iron, 0, 0, 0, { parent: g, seg: 8 })
  k.cyl(0.13, 0.15, 0.3, M.iron, 0, 0, 0, { parent: g, seg: 8 })
  k.box(0.4, 0.04, 0.04, M.iron, 0, 3.3, 0, { parent: g })
  k.cyl(0.16, 0.1, 0.42, M.lampGlass, 0, 3.4, 0, { parent: g, seg: 6, cast: false })
  k.cyl(0.02, 0.22, 0.16, M.iron, 0, 3.82, 0, { parent: g, seg: 6 })
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDisc('#ffd890'), transparent: true, opacity: 0.5, depthWrite: false }))
  halo.scale.set(1.6, 1.6, 1)
  halo.position.set(0, 3.6, 0)
  g.add(halo)
  return halo
}

/** Липа в листве. */
function linden(k: Kit, M: Mats, parent: THREE.Object3D, x: number, z: number, s = 1): void {
  k.cyl(0.14 * s, 0.22 * s, 3.2 * s, M.trunk, x, 0, z, { parent, seg: 7 })
  k.ball(2.2 * s, M.leaf, x, 4.4 * s, z, { parent, seg: 10, scale: [1, 0.85, 1] })
  k.ball(1.5 * s, M.leaf, x + 0.7 * s, 5.6 * s, z + 0.3, { parent, seg: 8 })
}

/** Скамья бульвара. */
function benchB(k: Kit, M: Mats, parent: THREE.Object3D, x: number, z: number, ry = 0): void {
  const b = k.group(x, 0, z, { parent, ry })
  k.box(2.0, 0.05, 0.42, M.wood, 0, 0.42, 0, { parent: b })
  k.box(2.0, 0.42, 0.05, M.wood, 0, 0.5, -0.2, { parent: b })
  for (const s of [-1, 1]) k.box(0.06, 0.45, 0.42, M.iron, s * 0.85, 0, 0, { parent: b })
}

// ───────────── A. Сивцев Вражек ─────────────

function partA(k: Kit, M: Mats): THREE.Sprite[] {
  const g = k.group(XA, 0, 0)
  // мостовая, тротуар у домов
  k.box(60, 0.06, 14, M.cob, 0, -0.06, 4, { parent: g })
  k.box(60, 0.15, 2.4, M.walk, 0, 0, -1.2, { parent: g })
  k.box(60, 0.17, 0.14, k.mat('#7a7468', { rough: 0.9 }), 0, -0.02, 0.0, { parent: g })
  // розовый домик с мезонином (с улицы)
  const pink = tm(k, rep(plaster('#d9a097', { worn: 0.45, key: 'nab-pink' }), 1 / 3.2), { rough: 0.95 })
  const h = k.group(0, 0, -6.4, { parent: g })
  k.box(14.2, 6.6, 8, pink, 0, 0, 0, { parent: h })
  k.box(14.6, 0.25, 8.4, M.white, 0, 6.6, 0, { parent: h })
  k.box(15.0, 0.12, 8.8, M.roof, 0, 6.85, 0, { parent: h })
  k.box(8.6, 3.0, 5, pink, 0, 6.97, -0.6, { parent: h })
  k.extrude([[-4.6, 0], [4.6, 0], [0, 1.7]], 0.3, M.white, 0, 9.97, 2.0, { parent: h })
  // окна: тёмные и светящиеся
  const glassD = k.mat('#2e3236', { rough: 0.25, metal: 0.3 })
  const glassL = k.glow('#f2c66a', 0.95)
  let n = 0
  for (const y of [1.2, 4.2])
    for (const x of [-5.6, -3.7, -1.4, 1.6, 3.7, 5.6]) {
      if (y < 2 && Math.abs(x + 1.4) < 0.1) continue
      k.box(1.0, 1.6, 0.08, M.white, x, y - 0.1, 4.0, { parent: h })
      k.box(0.82, 1.4, 0.05, n++ % 3 === 1 ? glassL : glassD, x, y, 4.06, { parent: h, cast: false })
    }
  for (const x of [-2.2, 0, 2.2]) {
    k.box(1.0, 1.4, 0.08, M.white, x, 7.4, 1.94, { parent: h })
    k.box(0.82, 1.2, 0.05, x === 0 ? glassL : glassD, x, 7.5, 2.0, { parent: h, cast: false })
  }
  // дверь на улицу (на ней — «МЕСТ НЕТ»), крыльцо
  k.box(1.5, 2.8, 0.1, M.white, -1.4, 0, 4.02, { parent: h })
  k.box(1.2, 2.5, 0.06, k.mat('#4a3a2c', { rough: 0.7 }), -1.4, 0.15, 4.08, { parent: h })
  board(k, signTex('nab-mest-net', 1.2, 0.4, [{ text: 'МЕСТ НЕТ', size: 0.24, ls: 0.1 }], { bg: '#efe6d0', fg: INK, worn: 0.5 }), 0.62, 0.2, -1.4, 1.95, 4.14, { parent: h })
  k.box(2.0, 0.15, 1.0, k.mat('#8a8478', { rough: 0.9 }), -1.4, 0, 4.5, { parent: h })
  // соседние дома
  const nb1 = k.texN(houseTex('a1', '#c8b48a', 2, 4, 0.4), 1, 1, { rough: 0.95 })
  const nb2 = k.texN(houseTex('a2', '#b8a890', 3, 5, 0.3), 1, 1, { rough: 0.95 })
  k.box(10, 5.4, 8, nb1, -13, 0, -6.4, { parent: g })
  k.box(10.4, 0.12, 8.4, M.roof, -13, 5.4, -6.4, { parent: g })
  k.box(12, 8.8, 8, nb2, 14, 0, -6.4, { parent: g })
  k.box(12.4, 0.12, 8.4, M.roof, 14, 8.8, -6.4, { parent: g })
  // дальний ряд крыш
  for (let i = 0; i < 7; i++) k.box(9, 9 + (i % 3) * 3, 6, k.mat('#6a645a', { rough: 1 }), -27 + i * 9, 0, -22, { parent: g })
  k.bake(g)
  const halos = [gasLamp(k, M, k.root, XA + 4.2, 0.15, -0.3)]
  return halos
}

// ───────────── B. Пречистенский бульвар ─────────────

function partB(k: Kit, M: Mats): THREE.Sprite[] {
  const g = k.group(XB, 0, 0)
  // проезд у зрителя, аллея за решёткой
  k.box(64, 0.06, 6, M.cob, 0, -0.06, 4, { parent: g })
  k.box(64, 0.04, 12, k.texN(mud(), 8, 2, { rough: 1 }), 0, 0, -6, { parent: g })
  for (let x = -30; x <= 30; x += 0.24) k.box(0.022, 1.0, 0.022, M.iron, x, 0, 0.6, { parent: g, cast: false })
  for (const y of [0.3, 1.0]) k.box(60, 0.03, 0.03, M.iron, 0, y, 0.6, { parent: g, cast: false })
  // липы двумя рядами, скамьи
  for (const z of [-8.4, -12.6]) for (let x = -26; x <= 28; x += 6.5) linden(k, M, g, x + (z < -10 ? 3 : 0), z)
  for (let x = -22; x <= 22; x += 11) benchB(k, M, g, x, -7.4)
  // памятник Гоголю — в начале бульвара
  const mon = k.group(-24, 0, -6, { parent: g })
  const granite = k.mat('#5a564e', { rough: 0.6 })
  const bronze = k.mat('#3e3a2e', { rough: 0.4, metal: 0.6 })
  k.box(3.2, 0.5, 3.2, granite, 0, 0, 0, { parent: mon })
  k.box(2.3, 3.0, 2.3, granite, 0, 0.5, 0, { parent: mon })
  k.box(1.1, 0.5, 0.8, bronze, 0, 3.5, -0.1, { parent: mon })
  taper(k, [[0, 3.6, 0.1], [0, 4.3, 0.2], [0, 5.0, 0.15]], (t) => 0.62 - t * 0.33, bronze, { parent: mon, sides: 12 })
  k.ball(0.25, bronze, 0, 5.25, 0.32, { parent: mon, scale: [1, 1.1, 1] })
  // дома за бульваром — окна светятся
  const f1 = k.texN(houseTex('b1', '#d0c4a8', 3, 5, 0.45), 1, 1, { rough: 0.95 })
  const f2 = k.texN(houseTex('b2', '#c4b8a4', 4, 6, 0.35), 1, 1, { rough: 0.95 })
  for (let x = -28; x <= 28; x += 14) k.box(13, 10 + ((x / 14) & 1) * 3, 8, ((x / 14) & 1) === 0 ? f1 : f2, x, 0, -20, { parent: g })
  // в конце аллеи — храм Христа Спасителя
  const hram = k.group(36, 0, -46, { parent: g })
  hramBody(k, M, hram, 0.8)
  k.bake(g)
  const halos: THREE.Sprite[] = []
  for (let x = -18; x <= 24; x += 12) halos.push(gasLamp(k, M, k.root, XB + x, 0, 0.9))
  return halos
}

/** Храм Христа Спасителя: белый куб с порталами, барабан, золотой шлем, четыре звонницы. */
function hramBody(k: Kit, M: Mats, parent: THREE.Object3D, s: number): void {
  const wh = k.mat('#ece6d8', { rough: 0.85 })
  k.box(24 * s, 20 * s, 24 * s, wh, 0, 0, 0, { parent })
  for (const sx of [-1, 1]) k.box(10 * s, 16 * s, 2.0 * s, wh, sx * 0, 0, 12.6 * s, { parent })
  k.extrude([[-6 * s, 0], [6 * s, 0], [0, 3.2 * s]], 0.6 * s, wh, 0, 16 * s, 13.8 * s, { parent })
  for (let i = 0; i < 5; i++) k.box(0.8 * s, 12 * s, 0.5 * s, k.mat('#d8d0bc', { rough: 0.85 }), (-8 + i * 4) * s, 2 * s, 12.2 * s, { parent })
  k.cyl(8 * s, 8 * s, 8 * s, wh, 0, 20 * s, 0, { parent, seg: 24 })
  k.lathe([[0.001, 0], [8.5 * s, 0], [8.2 * s, 3.4 * s], [6.8 * s, 6.6 * s], [4.0 * s, 9.2 * s], [1.0 * s, 10.4 * s], [0.001, 10.6 * s]], M.gold, 0, 28 * s, 0, { parent })
  k.cyl(0.7 * s, 0.7 * s, 3.4 * s, M.gold, 0, 38.4 * s, 0, { parent, seg: 10 })
  k.box(0.2 * s, 3.4 * s, 0.2 * s, M.gold, 0, 41.6 * s, 0, { parent })
  k.box(1.8 * s, 0.2 * s, 0.2 * s, M.gold, 0, 43.4 * s, 0, { parent })
  for (const [x, z] of [[-9, 9], [9, 9], [-9, -9], [9, -9]] as const) {
    k.cyl(2 * s, 2 * s, 4 * s, wh, x * s, 20 * s, z * s, { parent, seg: 12 })
    k.lathe([[0.001, 0], [2.2 * s, 0], [2.4 * s, 1.2 * s], [1.6 * s, 2.8 * s], [0.4 * s, 3.8 * s], [0.001, 4 * s]], M.gold, x * s, 24 * s, z * s, { parent })
  }
}

// ───────────── C. Набережная ─────────────

interface Emb {
  tram: THREE.Group
  boats: THREE.Group[]
  oars: THREE.Group[]
  smoke: { s: THREE.Sprite; i: number; j: number }[]
  shimmer: THREE.Mesh[]
}

function partC(k: Kit, M: Mats): { emb: Emb; halos: THREE.Sprite[] } {
  const g = k.group(XC, 0, 0)
  // мостовая набережной, тротуар у парапета, парапет
  k.box(80, 0.06, 10, M.cob, 0, -0.06, 5.0, { parent: g })
  k.box(80, 0.15, 1.6, M.walk, 0, 0, -0.3, { parent: g })
  k.box(80, PARA.h, PARA.t, M.granite, 0, 0, PARA.z, { parent: g })
  k.box(80.2, 0.12, PARA.t + 0.12, k.mat('#7a7268', { rough: 0.6 }), 0, PARA.h, PARA.z, { parent: g })
  // стенка набережной к воде
  k.box(80, -WATER_Y + 0.1, 0.4, M.granite, 0, WATER_Y - 0.1, PARA.z - 0.45, { parent: g })
  // вода: широкая река, красится в цвет неба
  const water = new THREE.MeshBasicMaterial({ color: 0x8899aa, map: waterTex(), transparent: true, opacity: 0.92, fog: true })
  water.map!.wrapS = water.map!.wrapT = THREE.RepeatWrapping
  water.map!.repeat.set(12, 12)
  k.skyMats.push(water)
  const wPlane = new THREE.Mesh(new THREE.PlaneGeometry(200, 120), water)
  wPlane.rotation.x = -Math.PI / 2
  wPlane.position.set(10, WATER_Y, -62)
  g.add(wPlane)
  // тот берег: стенка, дома, Могэс с четырьмя трубами
  k.box(130, 1.4, 6, M.granite, 10, WATER_Y, -118, { parent: g })
  const far = [k.texN(houseTex('c1', '#b8a888', 3, 6, 0.3), 1, 1, { rough: 1 }), k.texN(houseTex('c2', '#a89c84', 4, 7, 0.25), 1, 1, { rough: 1 })]
  // дома — по сторонам от Могэса, не заходя в его корпус (иначе фасады совпадают и мерцают)
  for (const [i, x] of [-40, -24, -8, 8, 60, 76].entries()) k.box(15, 9 + (i % 3) * 3, 8, far[i % 2], x, -1.0, -126, { parent: g })
  const brick = k.mat('#6a4a3e', { rough: 0.9 })
  const mg = k.group(MOGES.x - XC, -1, MOGES.z - 50, { parent: g })
  k.box(34, 14, 14, brick, 0, 0, 0, { parent: mg })
  k.box(34.6, 0.6, 14.6, k.mat('#4a3a32', { rough: 0.9 }), 0, 14, 0, { parent: mg })
  for (let i = 0; i < 8; i++) k.box(2.2, 6, 0.1, k.mat('#2e3236', { rough: 0.3 }), -14 + i * 4, 4, 7.06, { parent: mg, cast: false })
  for (let i = 0; i < 4; i++) k.cyl(1.0, 1.5, 34, brick, -12 + i * 8, 14, -2, { parent: mg, seg: 12 })
  // Большой Каменный мост: каменные быки, клёпаные арки, решётка
  const bg = k.group(BRIDGE_X - XC, 0, 0, { parent: g })
  const stone = k.mat('#9a9284', { rough: 0.9 })
  const steel = k.mat('#3a3a38', { rough: 0.5, metal: 0.6 })
  for (let z = -10; z >= -110; z -= 25) k.box(5, -WATER_Y + 1.4, 5, stone, 0, WATER_Y - 0.4, z, { parent: bg })
  k.box(12, 0.8, 118, steel, 0, 0.9, -60, { parent: bg })
  for (const sx of [-6, 6]) {
    k.box(0.15, 1.1, 118, M.iron, sx, 1.7, -60, { parent: bg })
    for (let z = -2; z >= -118; z -= 25) {
      const arch = new THREE.Mesh(new THREE.TorusGeometry(12.4, 0.3, 6, 24, Math.PI), steel)
      arch.rotation.y = Math.PI / 2
      arch.position.set(sx, 0.9 - 9.2, z - 12.5)
      arch.scale.set(1, 0.8, 1)
      bg.add(arch)
    }
  }
  // задник: Кремль, Москворецкий мост, Замоскворечье
  k.plane(220, 55, k.glow('#ffffff', 1, kremlinTex()), 10, 18, -175, { parent: g })
  // храм Христа Спасителя — слева, на этом берегу; за набережной — площадь
  k.box(180, 0.06, 32, M.cob, -20, -0.07, 26, { parent: g })
  const hram = k.group(-46, 0, 16, { parent: g })
  hramBody(k, M, hram, 0.9)
  k.bake(g)
  // трамвай на мосту
  const tram = tramCar(k, 4, { parent: bg, x: 0, y: 1.3, z: -40, ry: 90, bow: true }).root
  // лодки с гребцами
  const boats: THREE.Group[] = []
  const oars: THREE.Group[] = []
  const hull = k.mat('#5a4430', { rough: 0.7 })
  for (const [x, z, ry] of [
    [4, -9, 10],
    [-8, -22, -14],
    [22, -30, 6],
  ] as const) {
    const b = k.group(x, WATER_Y + 0.05, z, { parent: g, ry })
    k.box(3.4, 0.4, 1.1, hull, 0, -0.1, 0, { parent: b })
    k.box(3.0, 0.04, 0.9, k.mat('#7a5a3a', { rough: 0.8 }), 0, 0.22, 0, { parent: b })
    const oar = k.group(0.2, 0.4, 0, { parent: b })
    for (const s of [-1, 1]) rod(k, [0, 0, 0], [-0.4, -0.5, s * 1.4], 0.025, k.mat('#8a6a48', { rough: 0.7 }), oar, 5)
    boats.push(b)
    oars.push(oar)
  }
  // дым Могэса — «черно-бурые лисьи хвосты»
  const smoke: Emb['smoke'] = []
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 10; j++) {
      const s = puff(j % 2 ? '#3a3430' : '#5a4a40', k.root, 0.55)
      smoke.push({ s, i, j })
    }
  // отблески фонарей на воде
  const shimmer: THREE.Mesh[] = []
  for (let x = -24; x <= 24; x += 12) {
    const m = k.plane(0.4, 6, k.glow('#ffd890', 0.35), XC + x, WATER_Y + 0.02, PARA.z - 4, { rx: -90 })
    shimmer.push(m)
  }
  const halos: THREE.Sprite[] = []
  for (let x = -24; x <= 24; x += 12) halos.push(gasLamp(k, M, k.root, XC + x, 0.15, PARA.z + 0.5))
  return { emb: { tram, boats, oars, smoke, shimmer }, halos }
}

// ───────────── D. Видение: «замечательный ужин» ─────────────

function partD(k: Kit, M: Mats): { set: THREE.Group; flames: THREE.Mesh[] } {
  const g = k.group(XD, 0, 0)
  const st = k.group(0, 0, 0, { parent: g })
  const W = 6
  const D = 4
  k.box(W, 0.12, D, k.mat('#5a3a2a', { rough: 0.7 }), 0, -0.12, 0, { parent: st })
  const velvet = k.mat('#4a1e1c', { rough: 1 })
  k.box(W, 5, 0.12, velvet, 0, -0.12, -D / 2, { parent: st })
  for (const s of [-1, 1]) k.box(0.12, 5, D * 0.6, velvet, s * (W / 2 - 0.06), -0.12, -D / 2 + D * 0.3, { parent: st })
  // зеркало в золочёной раме на заднике
  k.box(2.2, 2.8, 0.06, M.gold, 0, 1.2, -1.9, { parent: st })
  k.box(1.9, 2.5, 0.04, k.mat('#8a9aa0', { rough: 0.4, metal: 0.5 }), 0, 1.35, -1.85, { parent: st })
  // стол под крахмальной скатертью
  k.box(1.6, 0.06, 1.0, M.wood, 0, 0.72, 0, { parent: st })
  k.box(1.7, 0.36, 1.1, k.mat('#f6f2e6', { rough: 1 }), 0, 0.42, 0, { parent: st })
  // шампанское во льду, бокалы, жаркое, икра, фрукты
  k.cyl(0.12, 0.1, 0.22, k.mat('#c8c4b8', { rough: 0.3, metal: 0.7 }), -0.45, 0.78, -0.15, { parent: st, seg: 14 })
  k.cyl(0.04, 0.045, 0.32, k.mat('#1e2a1e', { rough: 0.1, metal: 0.3 }), -0.45, 0.88, -0.15, { parent: st, seg: 10, rz: 14 })
  k.cyl(0.035, 0.03, 0.05, M.gold, -0.43, 1.2, -0.15, { parent: st, seg: 8 })
  for (const x of [-0.15, 0.25]) {
    k.cyl(0.04, 0.012, 0.09, k.mat('#e8eef0', { rough: 0.05, transparent: true, opacity: 0.6 }), x, 0.88, 0.2, { parent: st, seg: 10 })
    k.cyl(0.004, 0.004, 0.08, k.mat('#e8eef0', { rough: 0.05 }), x, 0.78, 0.2, { parent: st, seg: 5 })
  }
  k.cyl(0.24, 0.2, 0.03, k.mat('#f2eee2', { rough: 0.3 }), 0.25, 0.78, -0.1, { parent: st, seg: 20 })
  k.ball(0.16, k.mat('#8a4a2a', { rough: 0.6 }), 0.25, 0.86, -0.1, { parent: st, scale: [1.3, 0.6, 0.9] })
  k.cyl(0.1, 0.08, 0.06, k.mat('#c8c4b8', { rough: 0.3, metal: 0.6 }), 0.6, 0.78, 0.2, { parent: st, seg: 12 })
  k.ball(0.07, k.mat('#2a1a1a', { rough: 0.3 }), 0.6, 0.85, 0.2, { parent: st, scale: [1.2, 0.4, 1.2] })
  for (let i = 0; i < 5; i++) k.ball(0.05, k.mat(['#c8a040', RED, '#6a8a3a'][i % 3], { rough: 0.6 }), -0.05 + (i % 3) * 0.08, 0.83 + Math.floor(i / 3) * 0.06, -0.32, { parent: st, seg: 8 })
  // два стула
  for (const s of [-1, 1]) {
    const c = k.group(s * 1.1, 0, 0.1, { parent: st, ry: -s * 90 })
    k.box(0.45, 0.05, 0.45, M.woodD, 0, 0.46, 0, { parent: c })
    k.box(0.45, 0.6, 0.05, k.mat('#6a1e1a', { rough: 0.8 }), 0, 0.5, -0.21, { parent: c })
    for (const sx of [-0.18, 0.18]) for (const sz of [-0.18, 0.18]) k.box(0.04, 0.46, 0.04, M.woodD, sx, 0, sz, { parent: c })
  }
  // подсвечники
  const flames: THREE.Mesh[] = []
  for (const x of [-0.7, 0.75]) {
    k.cyl(0.06, 0.08, 0.04, M.gold, x, 0.78, -0.35, { parent: st, seg: 10 })
    k.cyl(0.018, 0.018, 0.26, k.mat('#f2ead2', { rough: 0.6 }), x, 0.82, -0.35, { parent: st, seg: 6 })
  }
  k.bake(st)
  for (const x of [-0.7, 0.75]) flames.push(k.ball(0.018, k.glow('#ffd070'), x, 1.1, -0.35, { parent: g, scale: [1, 2, 1], cast: false }))
  return { set: g, flames }
}

// ───────────── бесенята ─────────────

/** Красный бесёнок: туловище, голова, рожки, хвост с кисточкой. */
function imp(k: Kit, parent: THREE.Object3D): THREE.Group {
  const g = k.group(0, 0, 0, { parent })
  const red = k.mat('#b0281c', { rough: 0.6 })
  const dark = k.mat('#3a1210', { rough: 0.6 })
  k.ball(0.09, red, 0, 0.16, 0, { parent: g, scale: [1, 1.3, 0.9] })
  k.ball(0.065, red, 0, 0.33, 0.01, { parent: g })
  for (const s of [-1, 1]) {
    k.cyl(0.0, 0.014, 0.05, dark, s * 0.035, 0.37, 0, { parent: g, rz: -s * 25, seg: 5 })
    rod(k, [s * 0.06, 0.2, 0], [s * 0.12, 0.12, 0.04], 0.012, red, g, 4)
    rod(k, [s * 0.035, 0.08, 0], [s * 0.045, 0.0, 0.02], 0.014, red, g, 4)
  }
  taper(k, [[0, 0.12, -0.07], [0, 0.08, -0.16], [0.05, 0.16, -0.24]], 0.008, dark, { parent: g, sides: 5 })
  k.ball(0.018, dark, 0.05, 0.17, -0.25, { parent: g })
  return g
}

// ───────────── люди ─────────────

const STAND: Pose = { sit: false, lean: 0, twist: 0, bow: 0, head: [0, 0, 0], armL: ARMS.down, armR: ARMS.down }

type Spot = { x: number; z: number; y: number; turn: number; pose?: Pose; walkTo?: [number, number]; speed?: number }
const IPP_SPOT: Record<string, Spot> = {
  out: { x: XA - 0.8, z: -1.0, y: 0.15, turn: -70, pose: { armL: ARMS.back, armR: [30, 10, 50, -20], head: [0, 6, 0] } },
  boul: { x: XB - 14, z: -5.8, y: 0.04, turn: 90, walkTo: [XB + 10, -5.8], speed: 0.65 },
  emb: { x: XC - 3.4, z: -0.55, y: 0.15, turn: 180, pose: { armL: ARMS.back, armR: ARMS.back, head: [0, 4, 0] } },
  hold: { x: XC - 3.4, z: -0.5, y: 0.15, turn: 120, pose: { armL: [30, -10, 40, 0], armR: ARMS.back, head: [0, 14, 0] } },
}
const LIZA_SPOT: Record<string, Spot> = {
  out: { x: XA - 2.0, z: -0.9, y: 0.15, turn: 70, pose: { armL: [20, -10, 40, 0], armR: ARMS.down, head: [0, -6, 0] } },
  boul: { x: XB - 13.4, z: -5.4, y: 0.04, turn: 90, walkTo: [XB + 10.6, -5.4], speed: 0.65 },
  emb: { x: XC - 2.6, z: -0.6, y: 0.15, turn: 190, pose: { armL: [40, -10, 50, -20], armR: ARMS.down, head: [0, 8, 0] } },
  hold: { x: XC - 2.75, z: -0.4, y: 0.15, turn: -110, pose: { armL: [50, 30, 40, 0], armR: [40, 10, 60, -20], head: [0, -6, 0] } },
}
const CAB_AT = { x: XC + 4.5, z: 3.2 }

function people(k: Kit, views: Record<string, View3D>, P: { emb: Emb; supper: THREE.Group }): void {
  const ipp = doll(k, IPPOLIT_BALD_HAT, IPP_SPOT.out.x, IPP_SPOT.out.z, { ...STAND })
  const liza = doll(k, LIZA_CAP, LIZA_SPOT.out.x, LIZA_SPOT.out.z, { ...STAND })
  k.talker('ipp', ipp)
  k.talker('liza', liza)
  // пролётка на набережной; в ней — те же двое (сидячие куклы)
  const C = cab(k, CAB_AT.x, CAB_AT.z, 0)
  const izv = doll(k, IZVOZCHIK16, C.box[0], C.box[2], { sit: true, seat: C.boxY, turn: 90, armL: [40, -6, 50, -10], armR: [40, -6, 50, -10], head: [0, 6, 0] }, { parent: C.root })
  izv.life = 0.6
  const ippCab = doll(k, IPPOLIT_BALD_HAT, C.seatNear[0], C.seatNear[2], { sit: true, seat: C.seatY, turn: 90, armL: ARMS.lap, armR: [40, -10, 60, -20], head: [-30, -6, 0] }, { parent: C.root })
  const lizaCab = doll(k, LIZA_CAP, C.seatFar[0], C.seatFar[2], { sit: true, seat: C.seatY, turn: 90, armL: ARMS.lap, armR: ARMS.lap, head: [30, 4, 0] }, { parent: C.root })
  k.talker('ipp', ippCab)
  k.talker('liza', lizaCab)
  // гармонист на парапете
  const garm = doll(k, GARMONIST, XC - 7.2, PARA.z + 0.55, { ...STAND, turn: 20, bow: 6, lean: -4, armL: [60, -30, 70, -40], armR: [60, 30, 70, -40], head: [10, 14, 0] })
  garm.root.position.y = 0.15
  const garmonika = k.group(0, 0.32, 0.24, { parent: garm.torso })
  const bellows = k.box(0.34, 0.24, 0.2, k.mat('#6a1e18', { rough: 0.8 }), 0, -0.12, 0, { parent: garmonika })
  for (const s of [-1, 1]) k.box(0.06, 0.26, 0.22, k.mat('#2a1e16', { rough: 0.5 }), s * 0.2, -0.13, 0, { parent: garmonika })
  // гребцы в лодках
  const rowers = P.emb.boats.slice(0, 2).map((b) => doll(k, LODOCHNIK, -0.4, 0, { sit: true, seat: 0.22, turn: -90, bow: 10, armL: [70, -10, 20, 0], armR: [70, 10, 20, 0] }, { parent: b }))
  // прохожие на бульваре
  const walkers = [doll(k, PROHOZHIE[0], XB + 8, -5.0, { ...STAND, turn: -90 }), doll(k, PROHOZHIE[1], XB - 10, -6.6, { ...STAND, turn: 90 })]
  for (const d of walkers) d.root.position.y = 0.04
  const walkLoop = (d: Doll, a: [number, number], b: [number, number], speed: number) => {
    const loop = async (j: number): Promise<void> => {
      const [x, z] = j % 2 ? b : a
      await d.walkTo(x, z, speed)
      await d.wait(1.5 + (j % 3))
      return loop(j + 1)
    }
    void loop(1)
  }
  walkLoop(walkers[0], [XB + 8, -5.0], [XB - 18, -4.9], 0.6)
  walkLoop(walkers[1], [XB - 10, -6.6], [XB + 18, -6.8], 0.55)
  // бесенята
  const imps = [0, 1, 2].map(() => imp(k, k.root))
  for (const m of imps) m.visible = false

  let key = ''
  let seq = 0
  let cabGo = false
  let cabT = 0
  let demons = ''
  const place = (d: Doll, s: Spot, my: number) => {
    d.root.visible = true
    d.place(s.x, s.z, s.turn)
    d.root.position.y = s.y
    d.set({ ...STAND, ...(s.pose ?? {}), turn: s.turn })
    if (s.walkTo)
      void d.walkTo(s.walkTo[0], s.walkTo[1], s.speed ?? 0.8).then(() => {
        if (my === seq) void d.pose({ turn: s.turn }, 0.4)
      })
  }
  k.flagHooks.push((f: Flags) => {
    const p = f.pair ?? ''
    const inCab = p === 'cab'
    if (p !== key) {
      key = p
      const my = ++seq
      const si = IPP_SPOT[p]
      const sl = LIZA_SPOT[p]
      if (si && sl) {
        place(ipp, si, my)
        place(liza, sl, my)
      } else {
        ipp.root.visible = liza.root.visible = false
      }
    }
    ippCab.root.visible = lizaCab.root.visible = inCab
    C.root.visible = inCab
    if (inCab) ipp.root.visible = liza.root.visible = false
    const go = inCab && f.cab !== '0'
    if (go && !cabGo) cabT = 0
    cabGo = go
    if (!go) C.root.position.x = CAB_AT.x
    demons = f.demons ?? ''
    for (const m of imps) m.visible = !!demons
    P.supper.visible = f.vision === 'supper'
  })

  // кадры говорящих — за куклами (живые виды)
  const wp = new THREE.Vector3()
  const frameOn = (d: Doll, w = 2.0, h = 1.8, yaw = 0): View3D => {
    d.root.getWorldPosition(wp)
    return { at: [wp.x, wp.y + 1.35, wp.z], w, h, yaw, pitch: 5 }
  }
  k.anim((t, dt) => {
    // пролётка трогается и катит вправо
    if (cabGo) {
      cabT += dt
      const d = Math.min(40, Math.max(0, cabT - 1.2) ** 2 * 0.5)
      C.root.position.x = CAB_AT.x + d
      rollCab(C, d, cabT > 1.2 ? 1 : 0)
    } else rollCab(C, 0, 0)
    // говорящие
    const inCab = key === 'cab'
    views.ipp = inCab ? frameOn(ippCab, 2.4, 2.0) : frameOn(ipp, 2.0, 1.8, key === 'hold' ? 16 : 0)
    views.liza = inCab ? frameOn(lizaCab, 2.4, 2.0) : frameOn(liza, 2.0, 1.8, key === 'hold' ? -16 : 0)
    // пара на бульваре — кадр идёт следом
    if (key === 'boul') {
      ipp.root.getWorldPosition(wp)
      views.boulevard = { at: [wp.x + 1.2, 1.5, -5.6], w: 9, h: 5, pitch: 2 }
      views.pair = { at: [wp.x + 0.4, 1.3, -5.6], w: 3.2, h: 2.2, pitch: 5 }
    } else if (key === 'out') views.pair = { at: [XA - 1.4, 1.4, -1.0], w: 3.4, h: 2.4, pitch: 5 }
    else if (key === 'emb' || key === 'hold') views.pair = { at: [XC - 3.0, 1.35, -0.5], w: 3.0, h: 2.2, yaw: 8, pitch: 5 }
    else if (inCab) views.pair = views.cab
    views.cab = { at: [C.root.position.x + 0.4, 1.5, CAB_AT.z], w: 7.2, h: 4.4, pitch: 6 }
    // бесенята скачут вокруг Ипполита Матвеевича — или у пролётки
    if (demons) {
      const c = demons === '2' ? new THREE.Vector3(C.root.position.x - 0.6, 0.15, CAB_AT.z) : ipp.root.getWorldPosition(wp).clone()
      imps.forEach((m, i) => {
        const a = t * (demons === '2' ? 2.2 : 1.4) + (i * Math.PI * 2) / 3
        const r = demons === '2' ? 1.6 : 0.75
        m.position.set(c.x + Math.cos(a) * r, (demons === '2' ? 0.3 : c.y) + Math.abs(Math.sin(t * 6 + i)) * 0.3, c.z + Math.sin(a) * r * 0.6)
        m.scale.setScalar(demons === '2' ? 1.6 : 1)
        m.rotation.y = -a
        m.rotation.z = Math.sin(t * 8 + i) * 0.3
      })
      views.demons = demons === '2' ? views.cab : { at: [c.x, 1.0, c.z], w: 2.6, h: 2.0, pitch: 8 }
    }
    // гармонист растягивает мехи, гребцы гребут, лодки идут
    bellows.scale.x = 1 + Math.sin(t * 1.6) * 0.35
    garm.v.armL1 = -30 - Math.sin(t * 1.6) * 12
    garm.v.armR1 = 30 + Math.sin(t * 1.6) * 12
    P.emb.boats.forEach((b, i) => {
      b.position.x = (i === 2 ? 22 : i ? -8 : 4) + Math.sin(t * 0.06 + i * 2) * 6
      b.position.y = WATER_Y + 0.05 + Math.sin(t * 1.3 + i) * 0.03
    })
    P.emb.oars.forEach((o, i) => (o.rotation.z = Math.sin(t * 2 + i) * 0.45))
    rowers.forEach((r, i) => (r.v.bow = 10 + Math.sin(t * 2 + i) * 12))
    // трамвай перекатывается через мост
    P.emb.tram.position.z = -10 - ((t * 3) % 100)
    // дым из четырёх труб — лисьими хвостами по ветру
    for (const { s, i, j } of P.emb.smoke) {
      const q = (t * 0.05 + j / 10) % 1
      s.position.set(MOGES.x - 12 + i * 8 + q * 70, -1 + 14 + 34 + q * 9 + Math.sin(q * 5 + i) * 1.2, MOGES.z - 52 - q * 6)
      const sc = 2.5 + q * 8
      s.scale.set(sc * 2.4, sc, 1)
      s.material.opacity = 0.7 * (1 - q * 0.7)
    }
    P.emb.shimmer.forEach((m, i) => (m.scale.x = 1 + Math.sin(t * 3 + i * 1.7) * 0.4))
  })
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  // «карамельно-зеленое вечернее небо»
  caramel: {
    sky: ['#2e4a46', '#8fae96', '#ecd294'],
    sun: { dir: [-0.62, 0.22, -0.52], color: '#ffc488', power: 1.5 },
    hemi: { sky: '#a8c0a8', ground: '#3a2e24', power: 1.15 },
    fog: { color: '#8aa08a', density: 0.0035 },
    exposure: 1.35,
    sat: 0.5,
    clouds: { color: '#f2dcae', opacity: 0.35 },
    lit: true,
    ink: '#141a16',
    paper: '#eadcbc',
    vignette: 0.55,
  },
  dream: {
    sky: ['#3a1e1c', '#6a3a2e', '#a8683e'],
    sun: { dir: [0.2, 0.75, 0.6], color: '#ffd8a0', power: 1.6 },
    hemi: { sky: '#e8c8a0', ground: '#5a3a2a', power: 1.2 },
    fog: { color: '#5a3a2e', density: 0.003 },
    exposure: 1.3,
    sat: 0.5,
    lit: true,
    vignette: 0.7,
  },
}

export const naberezhnaya3d: Scene3D = {
  id: 'naberezhnaya',
  title: 'Набережная у храма Христа Спасителя',
  fov: 30,
  shadow: { center: [XA, 1, -2], size: 18 },
  cast: [IPPOLIT_BALD_HAT, LIZA_CAP, IZVOZCHIK16, GARMONIST, LODOCHNIK, PROHOZHIE[0], PROHOZHIE[1]],
  beasts: [CAB_HORSE],
  defaultTime: 'caramel',
  times,
  liveViews: true,
  build(k) {
    const M = mats(k)
    const halos = [...partA(k, M), ...partB(k, M)]
    const c = partC(k, M)
    halos.push(...c.halos)
    const sup = partD(k, M)
    people(k, naberezhnaya3d.views, { emb: c.emb, supper: sup.set })
    // свет фонарей и подсветка участков
    const fills = [point(k, [XA - 1, 4, 8], '#ffe2b8', 2.6, 22, 1.1), point(k, [XB, 4.5, 6], '#ffe2b8', 2.4, 30, 1.0), point(k, [XC - 3, 4, 6], '#ffe2b8', 2.6, 26, 1.0), point(k, [XD, 3, 4], '#ffd8a0', 2.4, 12, 1.2)]
    k.timed.push((time) => {
      const dream = time === 'dream'
      fills[3].intensity = dream ? 2.4 : 0
      for (const h of halos) h.visible = !dream
    })
    k.anim((t) => sup.flames.forEach((f, i) => f.scale.set(1, 2 + Math.sin(t * 13 + i) * 0.3, 1)))
    cameraRig(k, times, { refDist: 22, refZ: 1, shadowCenter: [XA, 1, -2], follow: true, followZ: -2 })
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(naberezhnaya3d.hotspots)) k.ball(0.1, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
  },
  views: {
    wide: { at: [XA - 1, 3.2, -2.5], w: 16, h: 10, pitch: 4 },
    vrazhek: { at: [XA - 1, 3.2, -2.5], w: 16, h: 10, pitch: 4 },
    boulevard: { at: [XB - 12.8, 1.5, -5.6], w: 9, h: 5, pitch: 2 },
    gogol: { at: [XB - 24, 3.4, -6], w: 5.2, h: 6.0, pitch: 6 },
    emb: { at: [XC - 1.5, 2.8, -6], w: 15, h: 8.4, pitch: 5 },
    river: { at: [XC + 10, 12, -110], w: 90, h: 46, pitch: 2 },
    moges: { at: [MOGES.x + 6, 34, MOGES.z - 50], w: 56, h: 46, pitch: 3 },
    most: { at: [BRIDGE_X, 3, -40], w: 34, h: 16, yaw: -8, pitch: 4 },
    boats: { at: [XC, WATER_Y + 0.3, -14], w: 16, h: 8.4, pitch: 18 },
    garmon: { at: [XC - 7.1, 1.4, PARA.z + 0.5], w: 2.4, h: 2.0, pitch: 6 },
    hram: { at: [XC - 46, 21, 16], w: 46, h: 44, pitch: 3 },
    pair: { at: [XA - 1.4, 1.4, -1.0], w: 3.4, h: 2.4, pitch: 5 },
    demons: { at: [XC - 3.4, 1.0, -0.5], w: 2.6, h: 2.0, pitch: 8 },
    supper: { at: [XD, 1.2, -0.2], w: 3.4, h: 2.4, pitch: 12 },
    cab: { at: [CAB_AT.x + 0.4, 1.5, CAB_AT.z], w: 7.2, h: 4.4, pitch: 6 },
    ipp: { at: [XA - 0.8, 1.4, -1.0], w: 2.0, h: 1.8, pitch: 5 },
    liza: { at: [XA - 2.0, 1.4, -0.9], w: 2.0, h: 1.8, pitch: 5 },
  },
  hotspots: {
    hram: [XC - 46, 30, 28],
    moges: [MOGES.x, 30, MOGES.z - 50],
  },
}
