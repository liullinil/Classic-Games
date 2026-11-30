// 2-й дом Старсобеса — бывший особняк Воробьянинова — в объёме (глава V; дальше — VI, VII, VIII, IX, XI).
// Тот же дом, что в воспоминании (memory.ts): штукатурка цвета охры, белые тяги, высокие окна бельэтажа с белыми
// рамами и фрамугами (там за ними — гостиная с «утюженным мрамором»). Одна декорация, два места по оси X;
// зритель всюду смотрит из +Z в −Z.
//
//  A. Улица Ленских событий (x ≈ 0): «Подле красивого двухэтажного особняка № 28 с вывеской СССР, РСФСР 2-й ДОМ
//     СОЦИАЛЬНОГО ОБЕСПЕЧЕНИЯ СТАРГУБСТРАХА молодой человек остановился, чтобы прикурить у дворника, который сидел
//     на каменной скамеечке при воротах». Фасад в семь осей, ризалит с фронтоном и пустым картушем, балкон над
//     парадной «тяжелой дубовой дверью» (гл. VIII), руст первого этажа, окошки подвала; труба времянки из окна
//     («временных печей не было» — только в красном уголке, гл. VIII); ворота с калиткой, соседи, тротуар, мостовая.
//  B. Двор (x ≈ 70): тот же дом со двора. «Гость проворно спустился в дворницкую»: приямок, три ступени вниз,
//     низкая дверь с проволокой звонка, два окошка подвала (вечером в них свет); чёрный ход с навесом, поленница,
//     сарай, бочка под водосточной трубой, тополь, скамейка богаделок; справа — проезд к воротам (в нём видна улица).
//     Окошки и дверь стоят так же, как в дворницкой (dvornik.ts): окна — левее двери.
//
//  C. Дом изнутри (x ≈ 146…175, глава VIII) — parts/starsobes.ts: особняк в разрезе, зритель — со стороны двора:
//     вестибюль с дубовой лестницей «двумя маршами», комната кружков с «рыжей фисгармонией», спальни с одеялами
//     «Ноги», кухня, коридор с «Эклером», столовая, квартира завхоза, красный уголок, чердак. Там же — виды, флаги
//     и время inside (солнце с улицы — в окна). Из декорации глав V на улицу и во двор выходят куклы главы VIII.
//
// Время: day (по умолчанию), evening (сумерки, в окнах свет), night (гл. VI: «На его несчастье было новолуние»),
// morning (гл. VI–VII).
// Флаги (глава V):
//   ostap  = come | light | talk | back | yard   — подходит / прикуривает / разговаривает / возвращается с дворником
//            под руку / идёт с ним через двор к дворницкой (yard — во дворе, место B)
//   tikhon = bench | talk | back | yard           — сидит на скамеечке / жестикулирует / возвращается / ведёт гостя
//   gate   = open                                  — калитка открыта
//   old    = 1                                     — богаделки на скамейке во дворе (для следующих глав)
// Говорящие: ostap, tikhon (виды следуют за куклами). Предметы: sign, bench, number.

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Pose } from '../../../src/stage3d/doll'
import { fence, tree, wall, windowUnit, type Kit, type V3 } from '../../../src/stage3d/kit'
import { canvasTex, planks, plaster, roofTin, speckle, stains } from '../../../src/stage3d/textures'
import { oval, rod, type P2 } from './parts/shapes'
import { board, cameraRig, cobbleTex, Cue, fitText, icicles, marketTex, plate, plateTex, rustTex, sagWire, slabTex, stoneHouse, telePole, trackView, turnTo, woodHouse } from './parts/town'
import { OSTAP, STARUKHI, TIKHON } from './cast'
import { buildInside, INSIDE_CAST, INSIDE_HOTSPOTS, INSIDE_TIMES, INSIDE_VIEWS } from './parts/starsobes'

const D2R = Math.PI / 180
const LIT = ['evening', 'night']

// ───────────── дом ─────────────

/** Особняк: левый край, ширина, глубина; высота цоколя (подвал над землёй), первого этажа, бельэтажа. */
const M = { x0: -9, w: 18, d: 16, P: 1.5, h1: 3.8, h2: 4.3 }
const MH = M.P + M.h1 + M.h2
/** Оси окон фасада (центры, от x0) — семь осей; средние три — в ризалите. */
const AX = [1.5, 4.0, 6.5, 9.0, 11.5, 14.0, 16.5]
const RIS = { a: 5.25, b: 12.75, dz: 0.42 }
const WIN1 = { w: 1.15, h: 2.1, y: M.P + 0.75 }
const WIN2 = { w: 1.25, h: 2.6, y: M.P + M.h1 + 0.72 }
const CURB_Z = 2.4
const WALK_H = 0.12
/** Ворота: столбы, проём, калитка в правой створке; каменная скамеечка дворника — у цоколя дома, правее ворот. */
const GATE = { l: -13.95, r: -9.95 }
const BENCH: P2 = [-8.15, 0.45]
const TIKHON_SEAT: P2 = [-8.15, 0.5]

// ───────────── B. двор ─────────────

const YX = 70
/** Задний фасад: x от YX−9 до YX+9 (в плоскости z = 0, лицом к зрителю). Дверь дворницкой и её окошки. */
const YB = { x0: YX - 9, w: 18 }
const CELLAR = { x: YX + 5.9, w: 0.82, h: 1.76, pit: 1.5, depth: 0.7 }
const CELLAR_WINS = [YX + 2.9, YX + 4.2]
const PASS = { x0: YX + 9.4, x1: YX + 13.4 }

// ───────────── фактуры ─────────────

/** Вывеска: красное поле, белые буквы — «СССР, РСФСР 2-й ДОМ СОЦИАЛЬНОГО ОБЕСПЕЧЕНИЯ СТАРГУБСТРАХА». */
function signboardTex(): THREE.CanvasTexture {
  return canvasTex('sb-sign', 1024, 200, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#8a2a1c'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = '#efe2c4'
    ctx.lineWidth = 5
    ctx.strokeRect(10, 10, w - 20, h - 20)
    fitText(ctx, 'С С С Р ,     Р С Ф С Р', w / 2, h * 0.24, 30, w * 0.5, { color: '#efe2c4', weight: 600, ls: 0.1 })
    fitText(ctx, '2-й ДОМ СОЦИАЛЬНОГО ОБЕСПЕЧЕНИЯ', w / 2, h * 0.53, 58, w * 0.9, { color: '#f6ecd6', weight: 700, ls: 0.04 })
    fitText(ctx, 'СТАРГУБСТРАХА', w / 2, h * 0.8, 38, w * 0.5, { color: '#efe2c4', weight: 700, ls: 0.3 })
    // облупилась краска, проступило дерево
    for (let i = 0; i < 26; i++) {
      ctx.fillStyle = `rgba(70,46,28,${0.25 + rnd() * 0.4})`
      ctx.beginPath()
      ctx.ellipse(rnd() * w, rnd() * h, 2 + rnd() * 9, 1 + rnd() * 4, rnd() * 3, 0, Math.PI * 2)
      ctx.fill()
    }
    stains(ctx, w, h, rnd, 10, 0.25, 0.2)
    speckle(ctx, w, h, rnd, 2500, 0.12)
  })
}

/** Номерной знак дома: «№ 28» и улица. */
function numberTex(): THREE.CanvasTexture {
  return canvasTex('sb-number', 256, 200, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#1f3048'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = '#efe9dc'
    ctx.lineWidth = 6
    ctx.strokeRect(9, 9, w - 18, h - 18)
    fitText(ctx, '№ 28', w / 2, h * 0.45, 92, w * 0.8, { color: '#f3eee2', weight: 600 })
    fitText(ctx, 'ул. Ленских событий', w / 2, h * 0.8, 22, w * 0.8, { color: '#d9d3c4', weight: 500 })
    stains(ctx, w, h, rnd, 4, 0.2, 0.3)
  })
}

/** Чугунная решётка балкона: завитки (прозрачное между прутьями). */
function railTex(): THREE.CanvasTexture {
  return canvasTex('sb-rail', 256, 96, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h)
    ctx.strokeStyle = 'rgba(28,24,22,1)'
    ctx.lineWidth = 4
    ctx.strokeRect(2, 2, w - 4, h - 4)
    ctx.lineWidth = 3
    for (let x = 0; x < w; x += 32) {
      ctx.beginPath()
      ctx.moveTo(x + 16, 4)
      ctx.lineTo(x + 16, h - 4)
      ctx.stroke()
      for (const s of [-1, 1]) {
        ctx.beginPath()
        ctx.arc(x + 16 + s * 8, h * 0.5, 7, 0, Math.PI * 2)
        ctx.stroke()
      }
    }
  })
}

/** Стекло окна с бликом неба и отражением дома напротив. */
function paneMat(k: Kit): THREE.MeshStandardMaterial {
  return k.mat('#2b3438', { rough: 0.15, metal: 0.4, transparent: true, opacity: 0.62 })
}

// ───────────── части дома ─────────────

/** Окно с фрамугой, как в гостиной (memory.ts): переплёт — крестом в нижней части, сплошная фрамуга сверху. */
function tallWindow(k: Kit, parent: THREE.Object3D, w: number, h: number, x: number, y: number, z: number, frame: THREE.Material, glass: THREE.Material): void {
  windowUnit(k, w, h, x, y, z, { parent, frame, glass, cols: 2, rows: 1 })
  // фрамуга
  k.box(w, 0.07, 0.08, frame, x + w / 2, y + h * 0.72, z, { parent })
  k.box(w, 0.045, 0.06, frame, x + w / 2, y + h * 0.36, z, { parent })
}

/** Главный фасад на улицу. */
function frontFacade(k: Kit): void {
  const { x0, w, d, P, h1, h2 } = M
  const H = MH
  const g = k.group(x0, 0, 0)
  const skinT = plaster('#d6c08e', { worn: 0.8, key: 'sb-front' })
  const skin = k.tex(skinT, [4, 4], { rough: 0.95 })
  const white = k.mat('#ece4d2', { rough: 0.85 })
  const frame = k.mat('#efe9da', { rough: 0.7 })
  const glass = paneMat(k)
  // проёмы
  const holes: [number, number, number, number][] = []
  for (const ax of AX) {
    if (ax !== 9.0) holes.push([ax - WIN1.w / 2, WIN1.y, WIN1.w, WIN1.h])
    if (ax !== 9.0) holes.push([ax - WIN2.w / 2, WIN2.y, WIN2.w, WIN2.h])
  }
  // балконная дверь бельэтажа и парадная — по средней оси
  holes.push([9.0 - 0.66, M.P + h1 + 0.12, 1.32, 3.25])
  holes.push([9.0 - 0.95, 0.14, 1.9, 3.2])
  // окошки подвала (не под ризалитом)
  const base = AX.filter((a) => a < RIS.a || a > RIS.b)
  for (const ax of base) holes.push([ax - 0.42, 0.3, 0.84, 0.55])
  const inR = (x: number) => x >= RIS.a - 0.01 && x <= RIS.b
  wall(k, w, H, skin, 0, 0, 0, holes, { parent: g, thick: 0.62 })
  const RW = RIS.b - RIS.a
  wall(
    k,
    RW,
    H,
    skin,
    RIS.a,
    0,
    RIS.dz,
    holes.filter(([hx]) => inR(hx)).map(([hx, hy, hw, hh]) => [hx - RIS.a, hy, hw, hh] as [number, number, number, number]),
    { parent: g, thick: RIS.dz },
  )
  // бока и зад — глухие, темнота за окнами
  const side = k.texN(skinT, d / 4, H / 4, { rough: 1 })
  k.box(0.62, H, d - 0.63, side, 0.31, 0, -0.63 - (d - 0.63) / 2, { parent: g })
  k.box(0.62, H, d - 0.63, side, w - 0.31, 0, -0.63 - (d - 0.63) / 2, { parent: g })
  k.box(w - 1.24, H, 0.5, side, w / 2, 0, -d + 0.25, { parent: g })
  k.box(w - 1.3, H - 0.3, 0.05, k.mat('#1d1814', { rough: 1 }), w / 2, 0.15, -1.8, { parent: g })
  // руст первого этажа — накладкой в обход проёмов (на стене дома и на ризалите)
  const rustAt = (xa: number, xb: number, y0: number, y1: number, z: number) => {
    if (xb - xa < 0.05 || y1 - y0 < 0.05) return
    const m = k.texN(rustTex('sb', '#d6c08e'), (xb - xa) / 2, (y1 - y0) / 1.2, { rough: 0.95 })
    k.box(xb - xa, y1 - y0, 0.03, m, (xa + xb) / 2, y0, z + 0.015, { parent: g })
  }
  const bandTop = P + h1 - 0.15
  const rustBand = (xa: number, xb: number, z: number, cuts: [number, number, number, number][]) => {
    let cx = xa
    for (const [hx, hy, hw, hh] of [...cuts].sort((p, q) => p[0] - q[0])) {
      rustAt(cx, hx - 0.14, P, bandTop, z)
      rustAt(hx - 0.14, hx + hw + 0.14, P, hy - 0.1, z)
      rustAt(hx - 0.14, hx + hw + 0.14, hy + hh + 0.22, bandTop, z)
      cx = hx + hw + 0.14
    }
    rustAt(cx, xb, P, bandTop, z)
  }
  const inBand = holes.filter(([, hy, , hh]) => hy + hh > P + 0.2 && hy < bandTop - 0.2)
  rustBand(0.36, RIS.a, 0, inBand.filter(([hx, , hw]) => hx + hw <= RIS.a))
  rustBand(RIS.b, w - 0.36, 0, inBand.filter(([hx]) => hx >= RIS.b))
  rustBand(RIS.a + 0.02, RIS.b - 0.02, RIS.dz, inBand.filter(([hx]) => inR(hx)))
  // цоколь из тёсаного камня, пояса, карниз с модульонами
  // цоколь крыльев — с окошками подвала; под ризалитом — по сторонам парадной двери
  const stone = k.tex(rustTex('sb-plinth', '#9a9282'), [2, 1.2], { rough: 1 })
  const baseHoles = holes.filter(([, hy]) => hy > 0.2 && hy < 1)
  for (const [a, b] of [
    [-0.04, RIS.a],
    [RIS.b, w + 0.04],
  ] as const)
    wall(k, b - a, P, stone, a, 0, 0.1, baseHoles.filter(([hx]) => hx > a && hx < b).map(([hx, hy, hw, hh]) => [hx - a, hy, hw, hh] as [number, number, number, number]), { parent: g, thick: 0.1 })
  const dl = 9.0 - 0.95
  const plinthM = k.tex(rustTex('sb-plinth', '#9a9282'), [2, 1.2], { rough: 1 })
  k.box(dl - 0.06 - (RIS.a - 0.04), P, 0.1, plinthM, (RIS.a - 0.04 + dl - 0.06) / 2, 0, RIS.dz + 0.05, { parent: g })
  k.box(RIS.b + 0.04 - (dl + 1.96), P, 0.1, plinthM, (dl + 1.96 + RIS.b + 0.04) / 2, 0, RIS.dz + 0.05, { parent: g })
  for (const [z, a, b] of [
    [0, 0, w],
    [RIS.dz, RIS.a, RIS.b],
  ] as const) {
    k.box(b - a + 0.1, 0.24, 0.2, white, (a + b) / 2, P + h1 - 0.12, z + 0.1, { parent: g })
    k.box(b - a + 0.1, 0.12, 0.12, white, (a + b) / 2, P - 0.06, z + 0.06, { parent: g })
    k.box(b - a + 0.5, 0.3, 0.62, white, (a + b) / 2, H - 0.3, z + 0.2, { parent: g })
    k.box(b - a + 0.3, 0.16, 0.36, white, (a + b) / 2, H - 0.46, z + 0.1, { parent: g })
    for (let x = a + 0.3; x < b; x += 0.55) k.box(0.1, 0.16, 0.34, white, x, H - 0.62, z + 0.17, { parent: g })
  }
  // лопатки на углах дома и ризалита, пилястры бельэтажа в ризалите
  for (const x of [0.2, w - 0.2]) k.box(0.4, h2 + 0.2, 0.08, white, x, P + h1, 0.04, { parent: g })
  for (const x of [RIS.a + 0.22, RIS.a + 2.5, RIS.b - 2.5, RIS.b - 0.22]) {
    k.box(0.42, h2 - 0.5, 0.1, white, x, P + h1 + 0.1, RIS.dz + 0.05, { parent: g })
    k.box(0.56, 0.18, 0.16, white, x, P + h1 + h2 - 0.62, RIS.dz + 0.08, { parent: g })
    for (const s of [-1, 1]) k.cyl(0.06, 0.06, 0.16, white, x + s * 0.22, P + h1 + h2 - 0.53, RIS.dz + 0.16, { parent: g, rx: 90, seg: 8 })
  }
  // окна: рамы с фрамугами, наличники; сандрики — прямые, в ризалите — треугольные
  for (const [hx, hy, hw, hh] of holes) {
    const dz = inR(hx) ? RIS.dz : 0
    if (hy < 0.2) continue // парадная
    if (hy < 1) {
      // окошко подвала с решёткой
      windowUnit(k, hw, hh, hx, hy, -0.18 + dz, { parent: g, frame, glass, cols: 2, rows: 1, sill: false })
      for (let i = 1; i < 5; i++) rod(k, [hx + (i * hw) / 5, hy, 0.04 + dz], [hx + (i * hw) / 5, hy + hh, 0.04 + dz], 0.012, k.mat('#1e1c1a', { rough: 0.5, metal: 0.5 }), g, 5)
      continue
    }
    const top = hy > M.P + h1
    if (top && hw > 1.3) {
      // балконная дверь: двустворчатая, с фрамугой
      tallWindow(k, g, hw, hh, hx, hy, -0.2 + dz, frame, glass)
      k.box(hw + 0.4, 0.14, 0.22, white, hx + hw / 2, hy + hh + 0.06, 0.11 + dz, { parent: g })
      continue
    }
    tallWindow(k, g, hw, hh, hx, hy, -0.2 + dz, frame, glass)
    // наличник
    for (const s of [-1, 1]) k.box(0.1, hh + 0.1, 0.06, white, hx + hw / 2 + s * (hw / 2 + 0.05), hy - 0.05, 0.03 + dz, { parent: g })
    k.box(hw + 0.3, 0.1, 0.06, white, hx + hw / 2, hy + hh, 0.03 + dz, { parent: g })
    k.box(hw + 0.4, 0.08, 0.18, white, hx + hw / 2, hy - 0.1, 0.09 + dz, { parent: g })
    if (top) {
      if (dz) {
        k.extrude(
          [
            [-0.1, 0],
            [hw + 0.1, 0],
            [hw / 2, 0.42],
          ],
          0.14,
          white,
          hx,
          hy + hh + 0.16,
          0.16 + dz,
          { parent: g },
        )
      } else {
        k.box(hw + 0.5, 0.13, 0.24, white, hx + hw / 2, hy + hh + 0.24, 0.12 + dz, { parent: g })
        for (const s of [-1, 1]) k.box(0.1, 0.22, 0.18, white, hx + hw / 2 + s * (hw / 2 + 0.12), hy + hh + 0.06, 0.09 + dz, { parent: g })
      }
    } else k.box(0.24, 0.34, 0.12, white, hx + hw / 2, hy + hh - 0.02, 0.06 + dz, { parent: g })
    k.litPane(hw - 0.06, hh - 0.06, hx + hw / 2, hy + hh / 2, -0.3 + dz, LIT, { parent: g, color: '#f2c870' })
  }
  // фронтон с пустым картушем (герб сбит)
  const PH = 1.9
  const PW = RW + 0.4
  k.extrude(
    [
      [0, 0],
      [PW, 0],
      [PW / 2, PH],
    ],
    0.7,
    white,
    RIS.a - 0.2,
    H,
    RIS.dz + 0.62,
    { parent: g },
  )
  k.extrude(
    [
      [0.55, 0.2],
      [PW - 0.55, 0.2],
      [PW / 2, PH - 0.32],
    ],
    0.05,
    skin,
    RIS.a - 0.2,
    H,
    RIS.dz + 0.66,
    { parent: g },
  )
  k.extrude(oval(0, 0, 0.42, 0.52, 20), 0.08, white, RIS.a - 0.2 + PW / 2, H + 0.8, RIS.dz + 0.74, { parent: g })
  // парадная: дубовая дверь с фрамугой, ступени
  const oak = k.mat('#4a3020', { rough: 0.7 })
  const doorX = 9.0 - 0.95
  for (const s of [-1, 1]) {
    k.box(0.92, 2.55, 0.1, oak, doorX + 0.95 + s * 0.47, 0.14, RIS.dz - 0.28, { parent: g })
    for (const y of [0.4, 1.45]) k.box(0.7, 0.85, 0.03, k.mat('#3c2618', { rough: 0.7 }), doorX + 0.95 + s * 0.47, 0.14 + y, RIS.dz - 0.22, { parent: g })
  }
  k.box(1.9, 0.08, 0.1, oak, doorX + 0.95, 2.69, RIS.dz - 0.28, { parent: g })
  k.plane(1.8, 0.56, glass, doorX + 0.95, 3.0, RIS.dz - 0.29, { parent: g })
  k.box(2.4, 0.18, 0.24, white, doorX + 0.95, 3.34, RIS.dz + 0.12, { parent: g })
  const st = k.mat('#9b9384', { rough: 1 })
  k.box(2.8, 0.14, 0.9, st, doorX + 0.95, WALK_H, RIS.dz + 0.45, { parent: g })
  // балкон над парадной: плита на консолях, чугунная решётка
  const by = M.P + h1
  k.box(3.4, 0.16, 1.1, white, 9.0, by - 0.12, RIS.dz + 0.55, { parent: g })
  for (const s of [-1, 1])
    k.extrude(
      [
        [0, 0],
        [0.9, 0],
        [0, -0.7],
      ],
      0.2,
      white,
      9.0 + s * 1.3 - 0.1,
      by - 0.12,
      RIS.dz + 0.02,
      { parent: g, ry: -90 },
    )
  k.bake(g)
  const rail = new THREE.MeshStandardMaterial({ map: railTex(), transparent: true, alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.6, metalness: 0.4 })
  const rg = new THREE.Mesh(new THREE.PlaneGeometry(3.3, 0.85), rail)
  rg.position.set(x0 + 9.0, by + 0.46, RIS.dz + 1.08)
  k.root.add(rg)
  for (const s of [-1, 1]) {
    const sr = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.85), rail)
    sr.position.set(x0 + 9.0 + s * 1.65, by + 0.46, RIS.dz + 0.6)
    sr.rotation.y = Math.PI / 2
    k.root.add(sr)
  }
  k.box(3.4, 0.05, 0.06, k.mat('#1e1c1a', { rough: 0.5, metal: 0.5 }), x0 + 9.0, by + 0.88, RIS.dz + 1.08)
  // вывеска над парадной — между дверью и балконом
  board(k, signboardTex(), 5.0, 0.98, x0 + 9.0, 4.15, RIS.dz + 0.1, { frame: '#2a1c14', rough: 0.85 })
  // крыша: вальмовая, жесть; трубы
  const tin = k.texN(roofTin('#5c6058'), 8, 3, { rough: 0.7, metal: 0.25 })
  const rg2 = k.group(x0, H, 0)
  const rise = 2.6
  const slope = Math.atan2(rise, d / 2) / D2R
  const len = Math.hypot(rise, d / 2 + 0.5)
  for (const s of [-1, 1]) {
    const slab = k.box(w + 0.8, 0.12, len, tin, w / 2, 0, 0, { parent: rg2 })
    slab.geometry.translate(0, 0, -s * len / 2)
    slab.position.set(w / 2, 0.02, s > 0 ? 0.55 : -d - 0.55)
    slab.rotation.x = s * slope * D2R
  }
  for (const gx of [0.3, w - 0.15])
    k.extrude(
      [
        [-0.5, 0],
        [d + 0.5, 0],
        [d / 2, rise],
      ],
      0.15,
      k.mat('#4e5248', { rough: 0.9 }),
      gx,
      0.02,
      0,
      { parent: rg2, ry: 90 },
    )
  const chim = k.mat('#8a5a44', { rough: 1 })
  for (const cx of [3.2, 8.0, 14.6]) {
    k.box(0.6, 1.9, 0.6, chim, cx, 1.0, -d * 0.42, { parent: rg2 })
    k.box(0.74, 0.1, 0.74, k.mat('#5a3a2c', { rough: 1 }), cx, 2.9, -d * 0.42, { parent: rg2 })
  }
  k.bake(rg2)
  icicles(k, x0 + 0.2, x0 + w - 0.2, H - 0.32, 0.7, 34)
  // труба времянки из форточки левого окна бельэтажа — с дымком
  const pipe = k.mat('#2e2c2a', { rough: 0.5, metal: 0.4 })
  const px = x0 + AX[1]
  const py = WIN2.y + WIN2.h * 0.86
  rod(k, [px, py, -0.15], [px, py, 0.55], 0.07, pipe)
  rod(k, [px, py, 0.55], [px, py + 1.0, 0.6], 0.07, pipe)
  k.cyl(0.12, 0.09, 0.14, pipe, px, py + 1.0, 0.6)
  smoke(k, [px, py + 1.15, 0.6], '#cfc8b8', 0.18, 5)
}

/** Дымок из трубы. */
function smoke(k: Kit, at: V3, color: string, rate = 0.2, n = 5): void {
  const ps = Array.from({ length: n }, () => k.puff(color, 0.4, at[0], at[1], at[2], 0.3))
  k.anim((t) => {
    ps.forEach((p, i) => {
      const q = (t * rate + i / n) % 1
      p.position.set(at[0] + q * 0.9 + Math.sin(t * 0.7 + i) * 0.1, at[1] + q * 2.2, at[2] - q * 0.3)
      p.scale.setScalar(0.25 + q * 1.2)
      p.material.opacity = 0.32 * (1 - q) * Math.min(1, q * 10)
    })
  })
}

/** Ворота с калиткой; каменная скамеечка у цоколя; номерной знак. Возвращает калитку. */
function gateAndBench(k: Kit): THREE.Group {
  const g = k.group()
  const pillarM = k.tex(plaster('#cbb484', { worn: 0.9, key: 'sb-pillar' }), [1.5, 1.5], { rough: 1 })
  const white = k.mat('#e2dac6', { rough: 0.9 })
  for (const x of [GATE.l, GATE.r]) {
    k.box(0.72, 3.0, 0.72, pillarM, x, 0, -0.1, { parent: g })
    k.box(0.86, 0.14, 0.86, white, x, 3.0, -0.1, { parent: g })
    k.ball(0.22, white, x, 3.36, -0.1, { parent: g, seg: 12 })
    k.box(0.3, 0.14, 0.3, white, x, 3.14, -0.1, { parent: g })
  }
  // стенка между правым столбом и углом дома
  k.box(M.x0 - (GATE.r + 0.36), 2.6, 0.5, pillarM, (M.x0 + GATE.r + 0.36) / 2, 0, -0.1, { parent: g })
  k.box(M.x0 - (GATE.r + 0.36) + 0.1, 0.1, 0.6, white, (M.x0 + GATE.r + 0.36) / 2, 2.6, -0.1, { parent: g })
  // створки ворот: доски, железные полосы
  const leafT = planks('#5d6658', { dir: 'v', n: 10, worn: 0.85, key: 'sb-gate' })
  const leaf = k.tex(leafT, [1.6, 2.4], { rough: 1 })
  const iron = k.mat('#24221f', { rough: 0.5, metal: 0.5 })
  const open = GATE.r - GATE.l - 0.72
  const lw = open / 2
  k.box(lw - 0.02, 2.5, 0.07, leaf, GATE.l + 0.36 + lw / 2, 0.08, -0.12, { parent: g })
  for (const y of [0.45, 1.3, 2.2]) k.box(lw - 0.1, 0.06, 0.02, iron, GATE.l + 0.36 + lw / 2, y, -0.075, { parent: g })
  // правая створка — с проёмом калитки
  const rx0 = GATE.l + 0.36 + lw
  k.box(lw - 0.95, 2.5, 0.07, leaf, rx0 + (lw - 0.95) / 2 + 0.95, 0.08, -0.12, { parent: g })
  k.box(0.95, 0.42, 0.07, leaf, rx0 + 0.475, 2.16, -0.12, { parent: g })
  k.bake(g)
  // калитка (на петлях у левого края проёма; открывается внутрь двора)
  const wk = k.group(rx0 + 0.04, 0.1, -0.12)
  k.box(0.88, 2.02, 0.06, leaf, 0.44, 0, 0, { parent: wk })
  for (const y of [0.4, 1.6]) k.box(0.8, 0.05, 0.02, iron, 0.44, y, 0.04, { parent: wk })
  k.ball(0.035, iron, 0.78, 1.05, 0.06, { parent: wk })
  // каменная скамеечка: плита на двух тумбах у цоколя
  const stone = k.mat('#a49c8a', { rough: 1 })
  const sb = k.group(BENCH[0], WALK_H, BENCH[1])
  for (const s of [-1, 1]) k.box(0.26, 0.36, 0.34, stone, s * 0.5, 0, 0, { parent: sb })
  k.box(1.36, 0.1, 0.44, k.mat('#b2aa98', { rough: 0.95 }), 0, 0.36, 0, { parent: sb })
  k.bake(sb)
  // номерной знак на столбе ворот и табличка улицы на углу
  plate(k, numberTex(), 0.56, 0.44, GATE.r, 2.35, 0.27)
  plate(k, plateTex('sb-lensk', 'УЛ. ЛЕНСКИХ СОБЫТИЙ', 1.2, 0.38, '(бывш. Денисовская)'), 1.2, 0.38, M.x0 + M.w - 0.95, 3.75, 0.015)
  return wk
}

/** Соседи: слева — забор и деревянный дом, справа — палисадник и каменный одноэтажный дом. */
function neighbours(k: Kit): void {
  const fm = k.mat('#5e4c36', { rough: 1 })
  fence(k, -17.6, GATE.l - 0.36, -0.1, 2.3, fm, { jitter: 0.05 })
  woodHouse(k, { x0: -27.4, w: 9.6, wins: [0.7, 2.7, 4.8, 6.9], key: 'sb-nb1', casing: '#d6cbb0', shutter: '#59655a', lit: LIT })
  // палисадник справа
  const g = k.group()
  const iron = k.mat('#1e1c1a', { rough: 0.5, metal: 0.5 })
  for (let x = M.x0 + M.w + 0.4; x < 13.4; x += 0.15) k.box(0.02, 1.3, 0.02, iron, x, WALK_H, 0.1, { parent: g })
  k.box(13.4 - (M.x0 + M.w + 0.4), 0.04, 0.04, iron, (13.4 + M.x0 + M.w + 0.4) / 2, WALK_H + 1.2, 0.1, { parent: g })
  k.bake(g)
  stoneHouse(k, { x0: 13.6, w: 11, floors: 1, fh: 3.8, color: '#a9b0a0', wins: [0.9, 3.1, 6.9, 9.1], door: { x: 5.0, w: 1.2, h: 2.4 }, key: 'sb-nb2', lit: LIT, plinth: 0.5, rise: 1.7 })
  for (const [x, z, h, s] of [
    [11.4, -2.0, 10.5, 201],
    [-15.6, -4.5, 11, 203],
    [-21, -9, 9, 205],
    [4, -20, 12, 207],
  ] as const)
    tree(k, x, z, h, '#33291f', s)
}

/** Улица: мостовая, тротуар из плит, лужи, столб, фонарь; на той стороне — ничего (там зритель). */
function street(k: Kit): void {
  k.plane(84, 30, k.texN(cobbleTex(), 42, 15, { rough: 0.85 }), -12, 0.003, CURB_Z + 15, { rx: -90, receive: true })
  k.plane(84, 60, k.texN(marketTex(), 9, 6, { rough: 1 }), -12, 0, -30, { rx: -90, receive: true })
  k.box(60, WALK_H, CURB_Z, k.texN(slabTex(), 30, CURB_Z / 2, { rough: 0.95 }), 0, 0, CURB_Z / 2)
  k.box(60, WALK_H + 0.02, 0.18, k.mat('#8a8478', { rough: 1 }), 0, 0, CURB_Z - 0.09)
  for (const [x, z, rx, rz] of [
    [-3.5, 4.1, 2.2, 0.7],
    [6.0, 5.6, 1.4, 0.5],
    [-12.5, 3.2, 1.5, 0.45],
  ] as const)
    k.puddle(x, z, rx, rz, 0.016)
  // фонарь на столбе у палисадника
  const lp = k.group(11.0, 0, CURB_Z - 0.35)
  const iron = k.mat('#24221f', { rough: 0.5, metal: 0.5 })
  k.cyl(0.07, 0.1, 3.6, iron, 0, 0, 0, { parent: lp, seg: 10 })
  k.box(0.36, 0.5, 0.36, k.mat('#2a2826', { rough: 0.4, metal: 0.3 }), 0, 3.6, 0, { parent: lp })
  k.cyl(0.0, 0.3, 0.22, iron, 0, 4.1, 0, { parent: lp, seg: 4, ry: 45 })
  const flame = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), k.glow('#ffd890'))
  flame.position.set(11.0, 3.85, CURB_Z - 0.35)
  k.root.add(flame)
  k.timed.push((t) => (flame.visible = LIT.includes(t)))
  k.lamp(11.0, 3.6, CURB_Z + 0.2, '#ffc070', 8, 12, LIT)
  // телеграфная линия
  const pa = telePole(k, -20, CURB_Z - 0.3, 8)
  const pb = telePole(k, 18, CURB_Z - 0.3, 8)
  for (let j = 0; j < 4; j++) sagWire(k, pa.tops[j], pb.tops[j], 0.7)
}

// ───────────── B. двор ─────────────

/** Дом со двора: штукатурка, окна, вход в дворницкую, чёрный ход, водосточные трубы. */
function backFacade(k: Kit): { cellarDoor: THREE.Group } {
  const { x0, w } = YB
  const H = MH
  const g = k.group(x0, 0, 0)
  const skinT = plaster('#ccb684', { worn: 1, key: 'sb-back' })
  const skin = k.tex(skinT, [4, 4], { rough: 0.95 })
  const white = k.mat('#e2dac6', { rough: 0.9 })
  const frame = k.mat('#e6dfcc', { rough: 0.75 })
  const glass = paneMat(k)
  const axes = [1.5, 4.0, 6.5, 9.0, 11.5, 14.0, 16.5]
  const holes: [number, number, number, number][] = []
  for (const ax of axes) {
    if (ax !== 4.0) holes.push([ax - WIN1.w / 2, WIN1.y, WIN1.w, WIN1.h])
    holes.push([ax - WIN2.w / 2, WIN2.y, WIN2.w, WIN2.h])
  }
  // чёрный ход (с площадки на высоте пола первого этажа)
  holes.push([4.0 - 0.5, M.P - 0.05, 1.0, 2.25])
  // окошки дворницкой — левее двери; ещё два — подвальные кладовые
  for (const cx of CELLAR_WINS) holes.push([cx - x0 - 0.38, 0.25, 0.76, 0.6])
  for (const cx of [1.5, 9.0]) holes.push([cx - 0.38, 0.25, 0.76, 0.6])
  // дверь дворницкой — внизу приямка
  holes.push([CELLAR.x - x0 - CELLAR.w / 2, -CELLAR.depth, CELLAR.w, CELLAR.h])
  wall(k, w, H + CELLAR.depth, skin, 0, -CELLAR.depth, 0, holes.map(([a, b, c, d]) => [a, b + CELLAR.depth, c, d] as [number, number, number, number]), { parent: g, thick: 0.62 })
  k.box(0.62, H, M.d - 0.63, k.texN(skinT, 4, 2.5, { rough: 1 }), 0.31, 0, -0.63 - (M.d - 0.63) / 2, { parent: g })
  k.box(0.62, H, M.d - 0.63, k.texN(skinT, 4, 2.5, { rough: 1 }), w - 0.31, 0, -0.63 - (M.d - 0.63) / 2, { parent: g })
  k.box(w - 1.3, H - 0.3, 0.05, k.mat('#1d1814', { rough: 1 }), w / 2, 0.15, -1.8, { parent: g })
  // цоколь — с проёмами окошек подвала
  const stone = k.tex(rustTex('sb-plinth', '#9a9282'), [2, 1.2], { rough: 1 })
  const baseHoles = holes.filter(([, hy, , hh]) => hy > 0.1 && hh < 1).map(([hx, hy, hw, hh]) => [hx + 0.03, hy, hw, hh] as [number, number, number, number])
  wall(k, w + 0.06, M.P, stone, -0.03, 0, 0.08, baseHoles, { parent: g, thick: 0.08 })
  k.box(w + 0.1, 0.2, 0.16, white, w / 2, M.P + M.h1 - 0.1, 0.08, { parent: g })
  k.box(w + 0.4, 0.28, 0.5, white, w / 2, H - 0.28, 0.16, { parent: g })
  for (const [hx, hy, hw, hh] of holes) {
    // дверь дворницкой и чёрный ход ставятся отдельно
    if (hy < 0 || hw === 1.0) continue
    if (hh < 1) {
      // окошко подвала
      windowUnit(k, hw, hh, hx, hy, -0.2, { parent: g, frame, glass, cols: 2, rows: 1, sill: false })
      continue
    }
    tallWindow(k, g, hw, hh, hx, hy, -0.2, frame, glass)
    k.box(hw + 0.3, 0.09, 0.16, white, hx + hw / 2, hy - 0.08, 0.08, { parent: g })
    k.box(hw + 0.24, 0.1, 0.08, white, hx + hw / 2, hy + hh, 0.04, { parent: g })
    k.litPane(hw - 0.06, hh - 0.06, hx + hw / 2, hy + hh / 2, -0.3, LIT, { parent: g, color: '#f2c870' })
  }
  // свет в окошках дворницкой — вечером и ночью (лампа на столе)
  for (const cx of CELLAR_WINS) k.litPane(0.7, 0.54, cx - x0, 0.25 + 0.3, -0.3, LIT, { parent: g, color: '#f0b860' })
  // и на двор: из окошек и двери дворницкой — тёплый свет на приямок и тропку к нему
  k.lamp(CELLAR.x - 0.6, 0.8, 1.3, '#f0b060', 4, 7, LIT)
  // отсвет окон первого этажа — на тропку от проезда
  k.lamp(YX + 8.6, 2.3, 2.0, '#f2c870', 3, 8, LIT)
  // чёрный ход: дверь, площадка, ступени, навес
  const wood = k.mat('#5a4834', { rough: 0.95 })
  k.box(0.92, 2.15, 0.07, k.mat('#4a3626', { rough: 0.85 }), 4.0, M.P, -0.2, { parent: g })
  k.box(1.8, 0.12, 1.3, wood, 4.0, M.P - 0.12, 0.65, { parent: g })
  for (let i = 0; i < 5; i++) k.box(1.4, 0.22, 0.3, wood, 4.0, (i * (M.P - 0.12)) / 5, 1.3 + (4 - i) * 0.3 + 0.15, { parent: g })
  for (const s of [-1, 1]) k.box(0.08, 2.4, 0.08, wood, 4.0 + s * 0.85, M.P, 1.25, { parent: g })
  k.box(2.1, 0.06, 1.6, k.texN(roofTin('#4a4c48'), 1, 1, { rough: 0.7, metal: 0.3 }), 4.0, M.P + 2.42, 0.62, { parent: g, rx: 12 })
  // водосточные трубы и бочка
  const pipe = k.mat('#3a3c3a', { rough: 0.5, metal: 0.5 })
  for (const x of [0.25, w - 0.25]) {
    k.cyl(0.07, 0.07, H - 0.4, pipe, x, 0.3, 0.12, { parent: g, seg: 8 })
    k.cyl(0.1, 0.07, 0.3, pipe, x, H - 0.45, 0.12, { parent: g, seg: 8 })
  }
  k.bake(g)
  // бочка под трубой
  const barrel = k.group(x0 + 0.55, 0, 0.62)
  k.lathe(
    [
      [0.001, 0],
      [0.3, 0],
      [0.36, 0.42],
      [0.3, 0.86],
      [0.001, 0.86],
    ],
    k.mat('#5a4430', { rough: 0.95 }),
    0,
    0,
    0,
    { parent: barrel },
  )
  for (const y of [0.14, 0.72]) {
    const hoop = new THREE.Mesh(new THREE.TorusGeometry(y < 0.4 ? 0.33 : 0.33, 0.012, 5, 22), k.mat('#2a2622', { rough: 0.6, metal: 0.4 }))
    hoop.rotation.x = Math.PI / 2
    hoop.position.y = y
    barrel.add(hoop)
  }
  k.cyl(0.29, 0.29, 0.01, k.mat('#5a6a70', { rough: 0.1, metal: 0.3 }), 0, 0.8, 0, { parent: barrel })
  // приямок дворницкой: три ступени вниз, кирпичные стенки, навес на кронштейнах
  const cg = k.group(CELLAR.x, 0, 0)
  const brick = k.mat('#7a5240', { rough: 1 })
  const step = k.mat('#8e8676', { rough: 1 })
  const pw = 1.2
  const D = CELLAR.pit
  k.box(pw + 0.5, 0.06, D + 0.25, k.mat('#2a2622', { rough: 1 }), 0, -CELLAR.depth - 0.06, D / 2, { parent: cg })
  for (const s of [-1, 1]) k.box(0.25, CELLAR.depth + 0.25, D + 0.25, brick, s * (pw / 2 + 0.125), -CELLAR.depth, D / 2 + 0.125, { parent: cg })
  // ступени — вдоль приямка от земли вниз к двери (спускаются к стене дома)
  for (let i = 0; i < 3; i++) {
    const hTop = -CELLAR.depth + ((3 - i) * CELLAR.depth) / 3.5
    k.box(pw, hTop + CELLAR.depth, 0.3, step, 0, -CELLAR.depth, D - 0.15 - i * 0.3, { parent: cg })
  }
  // навес
  const canopy = k.texN(roofTin('#4a4c48'), 1, 1, { rough: 0.7, metal: 0.3 })
  k.box(pw + 0.7, 0.05, D + 0.5, canopy, 0, 2.15, D / 2, { parent: cg, rx: 9 })
  for (const s of [-1, 1]) rod(k, [s * (pw / 2 + 0.2), 2.2, 0.05], [s * (pw / 2 + 0.2), 1.6, 0.05], 0.02, k.mat('#24221f', { rough: 0.5, metal: 0.5 }), cg, 5)
  for (const s of [-1, 1]) rod(k, [s * (pw / 2 + 0.2), 1.6, 0.05], [s * (pw / 2 + 0.2), 2.15, D + 0.1], 0.02, k.mat('#24221f', { rough: 0.5, metal: 0.5 }), cg, 5)
  // ручка звонка и проволока в стену над дверью
  const iron = k.mat('#3a2a20', { rough: 0.6, metal: 0.5 })
  rod(k, [pw / 2 - 0.05, 1.1, 0.06], [pw / 2 - 0.05, 1.45, 0.06], 0.008, iron, cg, 4)
  k.ball(0.03, iron, pw / 2 - 0.05, 1.08, 0.06, { parent: cg })
  rod(k, [pw / 2 - 0.05, 1.45, 0.06], [0.05, 1.45, 0.02], 0.004, iron, cg, 4)
  k.bake(cg)
  // дверь дворницкой: низкая, дощатая, обитая клеёнкой по краю
  const door = k.group(CELLAR.x - CELLAR.w / 2 + 0.02, -CELLAR.depth, -0.24)
  k.box(CELLAR.w - 0.04, CELLAR.h - 0.05, 0.06, k.tex(planks('#5a4632', { dir: 'v', n: 6, worn: 1, key: 'sb-cdoor' }), [0.8, 1.9], { rough: 1 }), (CELLAR.w - 0.04) / 2, 0, 0, { parent: door })
  k.ball(0.03, k.mat('#2a2622', { rough: 0.5, metal: 0.5 }), CELLAR.w - 0.14, 0.95, 0.05, { parent: door })
  // метла дворника у двери
  const broom = k.group(CELLAR.x + 0.8, 0, 0.22, { rz: 8 })
  k.cyl(0.018, 0.018, 1.4, k.mat('#8a6a46', { rough: 0.8 }), 0, 0.3, 0, { parent: broom })
  k.cyl(0.03, 0.12, 0.42, k.mat('#6a5a3a', { rough: 1 }), 0, 0, 0, { parent: broom, seg: 8 })
  return { cellarDoor: door }
}

/** Двор: земля, поленница, сарай, тополь, скамейка, забор; проезд к воротам с видом на улицу. */
function yardSet(k: Kit): void {
  // земля двора — в обход приямка дворницкой
  const gm = (w: number, d: number) => k.texN(marketTex(), w / 7, d / 7, { rough: 1 })
  const px0 = CELLAR.x - 0.86
  const px1 = CELLAR.x + 0.86
  const pz1 = CELLAR.pit + 0.25
  const gx0 = YX - 30
  const gx1 = YX + 30
  k.plane(px0 - gx0, 40, gm(px0 - gx0, 40), (gx0 + px0) / 2, 0.004, 20, { rx: -90, receive: true })
  k.plane(gx1 - px1, 40, gm(gx1 - px1, 40), (px1 + gx1) / 2, 0.004, 20, { rx: -90, receive: true })
  k.plane(px1 - px0, 40 - pz1, gm(px1 - px0, 40 - pz1), CELLAR.x, 0.004, pz1 + (40 - pz1) / 2, { rx: -90, receive: true })
  for (const [x, z, rx, rz] of [
    [YX - 2.5, 4.5, 1.6, 0.6],
    [YX + 4.2, 6.5, 1.2, 0.5],
    [YX + 10.5, 3.0, 1.0, 0.45],
  ] as const)
    k.puddle(x, z, rx, rz, 0.018)
  // тропинка к дворницкой
  const path = new THREE.MeshStandardMaterial({ color: '#5a4c3a', roughness: 1, transparent: true, opacity: 0.5, depthWrite: false })
  for (const [x, z, sx, sz, r] of [
    [YX + 8.2, 2.6, 2.4, 0.6, 0.6],
    [YX + 10.8, 1.2, 1.6, 0.5, -0.3],
  ] as const) {
    const m = new THREE.Mesh(new THREE.CircleGeometry(1, 20), path)
    m.rotation.set(-Math.PI / 2, 0, r)
    m.scale.set(sx, sz, 1)
    m.position.set(x, 0.012, z)
    k.root.add(m)
  }
  // забор слева, поленница вдоль него
  const fm = k.mat('#5e4c36', { rough: 1 })
  const fg = k.group(YX - 11.5, 0, 0)
  for (let z = 0.2; z < 13; z += 0.2) k.box(0.035, 2.2 * (1 - 0.06 * k.rnd()), 0.17, fm, 0, 0, z, { parent: fg })
  k.box(0.05, 0.09, 13, fm, 0.04, 0.6, 6.5, { parent: fg })
  k.box(0.05, 0.09, 13, fm, 0.04, 1.6, 6.5, { parent: fg })
  k.bake(fg)
  const wood = k.group(YX - 10.9, 0, 2.0)
  const logM = k.mat('#7a6246', { rough: 1 })
  const endM = k.mat('#c9a878', { rough: 1 })
  for (let row = 0; row < 7; row++)
    for (let i = 0; i < 22; i++) {
      k.cyl(0.07, 0.07, 0.62, logM, 0.02, 0.07 + row * 0.135, i * 0.15 + (row % 2) * 0.07, { parent: wood, rz: 90, seg: 6 })
      k.cyl(0.066, 0.066, 0.005, endM, 0.335, 0.07 + row * 0.135, i * 0.15 + (row % 2) * 0.07, { parent: wood, rz: 90, seg: 6 })
    }
  k.box(0.8, 0.05, 3.6, k.mat('#4a4c48', { rough: 0.8 }), 0.0, 1.05, 1.6, { parent: wood, rz: -8 })
  k.bake(wood)
  // сарай в левом углу
  const sh = k.group(YX - 8.2, 0, -0.4)
  const pl = k.tex(planks('#6e5a40', { dir: 'v', n: 12, worn: 1, key: 'sb-shed' }), [2.4, 2.6], { rough: 1 })
  wall(k, 4.4, 2.5, pl, -2.2, 0, 1.6, [[1.4, 0, 1.3, 2.0]], { parent: sh, thick: 0.1 })
  k.box(1.3, 2.0, 0.05, k.mat('#2a2218', { rough: 1 }), -0.15, 0, 1.4, { parent: sh })
  k.box(4.8, 0.1, 2.6, k.mat('#3e3a34', { rough: 0.9 }), 0, 2.55, 0.3, { parent: sh, rx: 8 })
  k.box(4.4, 2.5, 1.5, k.mat('#5e4c36', { rough: 1 }), 0, 0, 0.75, { parent: sh })
  k.bake(sh)
  // скамейка богаделок под тополем
  const bg = k.group(YX - 1.8, 0, 3.8)
  const bw = k.mat('#6a5a46', { rough: 0.9 })
  for (const s of [-1, 1]) k.box(0.08, 0.42, 0.4, bw, s * 0.8, 0, 0, { parent: bg })
  k.box(1.8, 0.06, 0.42, bw, 0, 0.42, 0, { parent: bg })
  k.box(1.8, 0.3, 0.05, bw, 0, 0.55, -0.2, { parent: bg })
  k.bake(bg)
  tree(k, YX - 3.4, 4.6, 13, '#3a2f28', 211)
  tree(k, YX - 9.5, 10.5, 9, '#33291f', 213)
  // проезд к воротам справа: стена соседа, ворота изнутри, за ними — улица
  const pg = k.group()
  const nb = k.tex(plaster('#b9ae94', { worn: 1, key: 'sb-nbwall' }), [3, 3], { rough: 1 })
  k.box(0.4, 3.0, 18, nb, PASS.x1 + 0.2, 0, -7, { parent: pg })
  k.box(0.4, 3.0, 14, nb, PASS.x1 + 0.2, 0, 9, { parent: pg })
  k.plane(PASS.x1 - PASS.x0, 18, k.texN(cobbleTex(), 2, 9, { rough: 0.85 }), (PASS.x0 + PASS.x1) / 2, 0.006, -7, { parent: pg, rx: -90 })
  const gl = k.tex(planks('#5d6658', { dir: 'v', n: 10, worn: 0.85, key: 'sb-gate' }), [1.6, 2.4], { rough: 1 })
  k.box(1.7, 2.5, 0.07, gl, PASS.x0 + 0.85, 0.08, -15.6, { parent: pg })
  k.box(1.0, 2.5, 0.07, gl, PASS.x1 - 0.5, 0.08, -15.6, { parent: pg })
  for (const x of [PASS.x0 - 0.1, PASS.x1 + 0.1]) k.box(0.7, 3.0, 0.7, nb, x, 0, -15.7, { parent: pg })
  k.bake(pg)
  // в калитку видна улица — светлая
  const sky = new THREE.MeshBasicMaterial({ color: '#d8d2c0', fog: true })
  k.plane(1.2, 2.1, sky, PASS.x0 + 2.25, 1.15, -15.75, {})
  // крыши за забором слева
  const rg = k.group()
  for (let i = 0; i < 4; i++) {
    const x = YX - 22 + i * 5.5
    k.box(5, 4 + (i % 2), 6, k.mat(['#9a8e7c', '#8a8070'][i % 2], { rough: 1 }), x, 0, 4 + i * 2, { parent: rg })
    for (const s of [-1, 1]) k.box(5.6, 0.12, 3.6, k.mat('#4a443e', { rough: 1 }), x, 4.8 + (i % 2), 4 + i * 2 + s * 1.4, { parent: rg, rx: s * 30 })
  }
  k.bake(rg)
}

// ───────────── куклы ─────────────

const STAND: Pose = { legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], sit: false, lean: 0, twist: 0, bow: 0, head: [0, 0, 0] }
const SMOKE: [number, number, number, number] = [44, -18, 128, -40]
const O_STATES = ['come', 'light', 'talk', 'back', 'yard']
const T_STATES = ['bench', 'talk', 'back', 'yard']

/** Папироса (у Остапа) или самокрутка «козья ножка» (у Тихона) — в пальцах, с огоньком. */
function cigarette(k: Kit, parent: THREE.Object3D, goat = false): { g: THREE.Group; ember: THREE.Mesh } {
  const g = k.group(0.0, -0.05, 0.05, { parent })
  const paper = k.mat('#ece6d6', { rough: 0.8 })
  if (goat) {
    k.cyl(0.006, 0.009, 0.07, paper, 0, 0, 0, { parent: g, rx: 70 })
    k.cyl(0.012, 0.006, 0.05, paper, 0, 0.022, 0.065, { parent: g, rx: -10 })
  } else k.cyl(0.0045, 0.0045, 0.08, paper, 0, 0, 0, { parent: g, rx: 80 })
  const ember = new THREE.Mesh(new THREE.SphereGeometry(0.007, 6, 5), k.glow('#ff8a3a'))
  ember.position.set(0, goat ? 0.05 : 0.014, goat ? 0.085 : 0.078)
  g.add(ember)
  return { g, ember }
}

function people(k: Kit, views: Record<string, View3D>): void {
  const ostap = doll(k, OSTAP, 4, 1.2, { ...STAND, turn: -90 })
  const tikhon = doll(k, TIKHON, TIKHON_SEAT[0], TIKHON_SEAT[1], { sit: true, seat: 0.48 + WALK_H, turn: 8 })
  ostap.root.visible = tikhon.root.visible = false
  k.talker('ostap', ostap)
  k.talker('tikhon', tikhon)
  trackView(k, views.ostap, () => (ostap.root.visible ? ostap : null), { yawK: 0.72, yawMax: 65 })
  trackView(k, views.tikhon, () => (tikhon.root.visible ? tikhon : null), { down: 0.0, yawK: 0.72, yawMax: 65 })
  const oc = cigarette(k, ostap.armR.c)
  const tc = cigarette(k, tikhon.armR.c, true)
  // огонёк от самокрутки к папиросе — когда прикуривает
  const spark = k.puff('#ffb060', 0.12, 0, 0, 0, 0)
  // дымок
  const puffs = Array.from({ length: 4 }, () => k.puff('#e8e2d4', 0.12, 0, -10, 0, 0))
  const tmp = new THREE.Vector3()

  // богаделки во дворе (для следующих глав; флаг old=1)
  const old = STARUKHI.slice(0, 3).map((look, i) => {
    const d = doll(k, look, YX - 2.4 + i * 0.6, 3.85, { sit: true, seat: 0.45, turn: 0, armL: ARMS.lap, armR: ARMS.lap })
    d.root.visible = false
    return d
  })

  const cue = new Cue()
  let os = ''
  let ts = ''
  const enterO = (s: string) => {
    const id = cue.next()
    ostap.sway = 0
    oc.g.visible = s === 'light' || s === 'talk'
    switch (s) {
      case 'come':
        ostap.place(6.5, 1.25, -90).set({ ...STAND, armL: ARMS.back, armR: ARMS.back, head: [16, -6, 0] })
        void ostap.walkTo(BENCH[0] + 1.05, 1.15, 0.95).then(() => cue.live(id) && void ostap.pose({ turn: turnTo(BENCH[0] + 1.05, 1.15, TIKHON_SEAT[0], TIKHON_SEAT[1]) + 10, head: [0, 6, 0] }, 0.7))
        break
      case 'light':
        // «чтобы прикурить у дворника»: нагнулся к самокрутке Тихона
        ostap.place(BENCH[0] + 0.62, 0.98).set({ ...STAND, turn: -128, bow: 30, armR: [62, -18, 118, -40], armL: [-8, 26, 96, 30], head: [0, 14, 0] })
        break
      case 'talk':
        ostap.place(BENCH[0] + 1.0, 0.95).set({ ...STAND, turn: -96, armR: SMOKE, armL: [-8, 26, 96, 30], head: [-6, 8, 0] })
        break
      case 'back':
        // под руку с дворником, нетвёрдо
        ostap.place(4.5, 1.35, -90).set({ ...STAND, armL: [30, -30, 60, -30], armR: [10, 6, 30, 0], head: [10, -8, 6] })
        ostap.sway = 2.2
        void ostap.walkTo(GATE.r + 1.3, 1.35, 0.7)
        break
      case 'yard':
        ostap.place(PASS.x0 + 1.9, 1.0, -64).set({ ...STAND, armL: [30, -30, 60, -30], armR: [10, 6, 30, 0], head: [-6, -4, 6] })
        ostap.sway = 1.8
        void ostap.walkTo(CELLAR.x + 0.9, 1.9, 0.6)
        break
    }
  }
  const enterT = (s: string) => {
    tc.g.visible = s === 'bench' || s === 'talk'
    tikhon.sway = 0
    switch (s) {
      case 'bench':
        tikhon.place(TIKHON_SEAT[0], TIKHON_SEAT[1]).set({ sit: true, seat: 0.48 + WALK_H, turn: 8, bow: 8, armL: ARMS.lap, armR: [40, -14, 118, -40], head: [0, 6, 0] })
        break
      case 'talk':
        tikhon.place(TIKHON_SEAT[0], TIKHON_SEAT[1]).set({ sit: true, seat: 0.48 + WALK_H, turn: 34, bow: 6, armL: [40, 10, 60, -10], armR: [40, -14, 118, -40], head: [16, 2, 0] })
        break
      case 'back':
        tikhon.place(3.9, 1.3, -90).set({ ...STAND, bow: 12, armR: [30, -30, 60, -30], armL: [10, 6, 30, 0], head: [-10, 4, 0] })
        tikhon.sway = 2.6
        void tikhon.walkTo(GATE.r + 0.7, 1.3, 0.7)
        break
      case 'yard':
        tikhon.place(PASS.x0 + 1.3, 1.25, -64).set({ ...STAND, bow: 14, armR: [30, -30, 60, -30], armL: [10, 6, 30, 0], head: [6, 4, 0] })
        tikhon.sway = 2.4
        void tikhon.walkTo(CELLAR.x + 0.25, 1.75, 0.6)
        break
    }
  }
  k.flagHooks.push((f) => {
    const o = O_STATES.includes(f.ostap) ? f.ostap : ''
    ostap.root.visible = o !== ''
    if (o !== os) {
      os = o
      if (o) enterO(o)
    }
    const t = T_STATES.includes(f.tikhon) ? f.tikhon : ''
    tikhon.root.visible = t !== ''
    if (t !== ts) {
      ts = t
      if (t) enterT(t)
    }
    for (const d of old) d.root.visible = f.old === '1'
  })
  k.anim((t) => {
    // прикуривает: огонёк вспыхивает между самокруткой и папиросой
    if (os === 'light' && ts) {
      tc.ember.getWorldPosition(tmp)
      spark.position.copy(tmp).add(new THREE.Vector3(0.03, 0.02, 0.02))
      spark.material.opacity = 0.55 + 0.35 * Math.sin(t * 9)
      spark.scale.setScalar(0.1 + 0.04 * Math.sin(t * 7))
    } else spark.material.opacity = 0
    // затяжка и дымок
    const src = os === 'talk' ? oc.ember : ts === 'bench' || ts === 'talk' ? tc.ember : null
    if (src) {
      src.getWorldPosition(tmp)
      puffs.forEach((p, i) => {
        const q = (t * 0.25 + i / puffs.length) % 1
        p.position.set(tmp.x + q * 0.25 + Math.sin(t + i) * 0.05, tmp.y + q * 0.7, tmp.z - q * 0.1)
        p.scale.setScalar(0.06 + q * 0.3)
        p.material.opacity = 0.35 * (1 - q)
      })
    } else for (const p of puffs) p.material.opacity = 0
    if (os === 'talk') {
      ostap.v.armR0 = SMOKE[0] + Math.max(0, Math.sin(t * 0.4)) * 30
      ostap.v.headY = Math.sin(t * 0.5) * 10
    }
    if (ts === 'talk') {
      tikhon.v.armL0 = 40 + Math.sin(t * 2.2) * 18
      tikhon.v.headY = 12 + Math.sin(t * 0.8) * 8
    }
    for (const [i, d] of old.entries()) if (d.root.visible) d.v.headY = Math.sin(t * 0.3 + i * 2) * 25
  })
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  // день: солнце слева-спереди, фасад в тёплом свете
  day: {
    sky: ['#8ea6b4', '#c8d2cc', '#ece4cc'],
    sun: { dir: [-0.5, 0.64, 0.58], color: '#fff0d2', power: 3.4 },
    hemi: { sky: '#dfe6e6', ground: '#7a6a54', power: 1.15 },
    fog: { color: '#dcd8c8', density: 0.006 },
    exposure: 1.24,
    sat: 0.46,
    clouds: { color: '#fffaf0', opacity: 0.5 },
    vignette: 0.34,
  },
  // «На час оба исчезли, а когда вернулись назад…» — закат, окна зажигаются
  evening: {
    sky: ['#2c3a4c', '#7c7c7a', '#d8946a'],
    sun: { dir: [-0.85, 0.2, 0.5], color: '#ffad70', power: 1.8 },
    hemi: { sky: '#7a8aa0', ground: '#2e2620', power: 0.8 },
    fog: { color: '#8a7466', density: 0.01 },
    exposure: 1.3,
    sat: 0.5,
    stars: 0.15,
    clouds: { color: '#e8986a', opacity: 0.45 },
    lit: true,
    vignette: 0.55,
  },
  // новолуние: «На его несчастье было новолуние»
  night: {
    sky: ['#03060a', '#080e14', '#141e28'],
    sun: { dir: [0.3, 0.6, 0.74], color: '#8ea4ba', power: 0.7 },
    hemi: { sky: '#344a5e', ground: '#0a0d10', power: 0.75 },
    fog: { color: '#0a1218', density: 0.012 },
    exposure: 1.7,
    sat: 0.28,
    stars: 0.9,
    lit: true,
    ink: '#04070a',
    paper: '#cdd6dc',
    vignette: 0.7,
  },
  morning: {
    sky: ['#a6b4b8', '#d8d6c4', '#f0e4c8'],
    sun: { dir: [0.6, 0.38, 0.6], color: '#fff0d2', power: 2.8 },
    hemi: { sky: '#d5e0e4', ground: '#7a6a56', power: 1.1 },
    fog: { color: '#e2dac6', density: 0.01 },
    exposure: 1.26,
    sat: 0.42,
    clouds: { color: '#fffaf0', opacity: 0.45 },
    vignette: 0.34,
  },
  ...INSIDE_TIMES,
}

const views: Record<string, View3D> = {
  wide: { at: [-2.2, 5.2, 0.5], w: 27, h: 12.2 },
  facade: { at: [-2.2, 5.2, 0.5], w: 27, h: 12.2 },
  sign: { at: [0, 4.6, 0.6], w: 6.2, h: 2.6, pitch: 2 },
  gate: { at: [-9.8, 1.35, 1.0], w: 6.4, h: 3.5, yaw: 8 },
  bench: { at: [BENCH[0] + 0.1, 0.85, BENCH[1] + 0.3], w: 2.6, h: 1.8, yaw: 6, pitch: 8 },
  number: { at: [GATE.r, 2.35, 0.3], w: 1.6, h: 1.1 },
  ostap: { at: [BENCH[0] + 1, 1.5, 1.1], w: 1.35, h: 1.0 },
  tikhon: { at: [TIKHON_SEAT[0], 1.1, TIKHON_SEAT[1]], w: 1.35, h: 1.0 },
  street: { at: [2, 3, 2], w: 34, h: 13, yaw: -18 },
  door: { at: [0, 2.4, 1.4], w: 7, h: 4.6 },
  // B. двор
  yard: { at: [YX + 3, 2.6, 2.5], w: 22, h: 9.5 },
  cellar: { at: [CELLAR.x - 1.0, 0.55, 1.2], w: 5.4, h: 3.0, pitch: 5 },
  pass: { at: [PASS.x0 + 2, 1.6, -4], w: 7, h: 4.4, yaw: -10 },
  // C. дом изнутри (глава VIII)
  ...INSIDE_VIEWS,
}

export const sobes3d: Scene3D = {
  id: 'sobes',
  title: '2-й дом Старсобеса',
  fov: 30,
  shadow: { center: [-2, 0, -1], size: 24 },
  cast: [OSTAP, TIKHON, ...STARUKHI.slice(0, 3), ...INSIDE_CAST],
  defaultTime: 'day',
  times,
  build(k) {
    street(k)
    frontFacade(k)
    const wicket = gateAndBench(k)
    neighbours(k)
    const { cellarDoor } = backFacade(k)
    yardSet(k)
    people(k, views)
    buildInside(k, views)
    k.flagHooks.push((f) => {
      wicket.rotation.y = f.gate === 'open' ? -1.2 : 0
      // во двор идут — дверь дворницкой приоткрыта
      cellarDoor.rotation.y = f.ostap === 'yard' ? 0.9 : 0
    })
    cameraRig(k, times, { refDist: 28, refZ: 1, shadowCenter: [-2, 0, -1], follow: true, followZ: -1 })
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(sobes3d.hotspots)) k.ball(0.03, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
  },
  views,
  hotspots: {
    sign: [0, 4.4, RIS.dz + 0.2],
    bench: [BENCH[0] + 0.4, WALK_H + 0.5, BENCH[1] + 0.1],
    number: [GATE.r, 2.35, 0.3],
    ...INSIDE_HOTSPOTS,
  },
}

