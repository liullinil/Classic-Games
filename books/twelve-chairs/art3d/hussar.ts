// Гусар-схимник — вставной рассказ Остапа (глава XII), первая половина: Петербург графа Буланова и Абиссиния.
// «Блестящий гусар, граф Алексей Буланов… был действительно героем аристократического Петербурга. Имя великолепного
// кавалериста и кутилы не сходило с уст чопорных обитателей дворцов по Английской набережной и со столбцов светской
// хроники»; «Он сидел под большими абиссинскими звездами, закутавшись в белый бурнус, глядя в трехверстную карту
// местности. Свет факелов бросал шатающиеся тени на прилизанные височки графа. У ног его сидел новый друг,
// абиссинский мальчик Васька»; «На запятках графской кареты, пролетавшей по Миллионной, неизменно стоял абиссинец»;
// «У подъезда княгини Белорусско-Балтийской стояли вереницы карет».
//
// Четыре места далеко друг от друга по X (зритель всюду смотрит из +Z в −Z):
//  A. АНГЛИЙСКАЯ НАБЕРЕЖНАЯ (x ≈ −14…14): дворцы с колоннадами, гранитный парапет с фонарями, мостовая.
//  B. МИЛЛИОННАЯ (x ≈ 30…62): узкая улица в дворцах; графская карета на паре с кучером на козлах и Васькой
//     на запятках; подъезд княгини Белорусско-Балтийской под чугунным навесом и вереница карет.
//  C. ГОСТИНАЯ (x ≈ −46…−34): княжеская гостиная в разрезе — штоф, золочёные зеркала, люстра, камин, карточный стол
//     под зелёным сукном, шампанское во льду, иллюстрированный журнал с портретом гусара, газеты, письмо на подносе.
//  D. АБИССИНИЯ (x ≈ 96…126): ночной бивак — шатёр, факелы на шестах, походный стол с трёхвёрстной картой,
//     ружья в козлах, воины у костра, зонтичные акации, плоские горы-амбы под крупными звёздами.
//
// Время: day — петербургский день; evening — гостиная при люстре и свечах; night — абиссинская ночь.
// Флаги:
//   count = walk | hail | salon | cards — гусар идёт по набережной / встречен цветами и шампанским / в гостиной
//           среди дам / за карточным столом
//   folk  = 1 | hail — гуляющие на набережной / толпа с цветами
//   svet=1 — свет в гостиной (дамы, кавалер) · princess = grief | receive — княгиня безутешна / с мужем принимает
//           соболезнования · papers=1 — газеты на столе · letter=1 — письмо из Аверкиевой пустыни на подносе
//   carriage = ride — графская карета пролетает по Миллионной · queue=1 — вереница карет у подъезда княгини
//   burnus = map — граф в белом бурнусе над картой (Абиссиния) · vaska = sit
// Предметы: journal, map, carriage, letter. Говорящих нет — рассказ ведёт голос автора.

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { beast, type Beast } from '../../../src/stage3d/beast'
import { ARMS, doll, type Doll, type Pose } from '../../../src/stage3d/doll'
import { roof, wall, windowUnit, type Kit, type V3 } from '../../../src/stage3d/kit'
import { canvasTex, plaster, roofTin, softDisc, speckle, stains } from '../../../src/stage3d/textures'
import { ABYSSINIAN, BULANOV, BULANOV_BURNUS, KNYAGINYA, KNYAZ, KUCHER_GRAF, PITER, SVET, VASKA, VASKA_LIVERY } from './cast/ch12'
import { CAB_HORSE, CAB_HORSE_GREY } from './parts/cab'
import { picture, room } from './parts/cutaway'
import { rect, rod, soft } from './parts/shapes'
import { cameraRig, cobbleTex, Cue, fitText, inHand, plate, plateTex, SERIF, slabTex } from './parts/town'

const D2R = Math.PI / 180
const RED = '#c8321f'
const INK = '#1c1915'

// ───────────── размеры ─────────────

/** A. Набережная: плоскость фасадов, ось мостовой, парапет. */
const EMB_Z = 0
const PARAPET_Z = 8.6
/** B. Миллионная: середина участка, подъезд княгини. */
const MX = 46
const PORCH_X = MX + 9
/** C. Гостиная. */
const GX = -40
const GH = 3.6
const GX0 = GX - 6
const GX1 = GX + 6
const GZB = -3.6
const GZF = 1.4
/** D. Абиссиния: бивак. */
const AX = 110
const TORCH: V3[] = [
  [AX - 1.7, 0, -0.6],
  [AX + 1.9, 0, -0.9],
]

// ───────────── фактуры ─────────────

/** Портрет гусара в иллюстрированном журнале: «куртка, расшитая бранденбурами и отороченная зернистым каракулем,
 *  высокие прилизанные височки и короткий победительный нос». */
function journalTex(): THREE.CanvasTexture {
  return canvasTex('hs-journal', 512, 360, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#ece4cc'
    ctx.fillRect(0, 0, w, h)
    // левая страница — колонки светской хроники
    ctx.fillStyle = 'rgba(28,25,21,0.7)'
    fitText(ctx, 'СВѢТСКАЯ ХРОНИКА', w * 0.25, 26, 18, w * 0.42, { font: SERIF, color: INK, weight: 700 })
    for (let c = 0; c < 2; c++) for (let i = 0; i < 26; i++) ctx.fillRect(16 + c * 118, 46 + i * 11, 104 * (0.6 + rnd() * 0.4), 3)
    ctx.fillStyle = 'rgba(28,25,21,0.25)'
    ctx.fillRect(w / 2 - 2, 0, 4, h)
    // правая страница — овальный портрет-фотография
    const cx = w * 0.75
    const cy = h * 0.46
    ctx.save()
    ctx.beginPath()
    ctx.ellipse(cx, cy, 86, 118, 0, 0, Math.PI * 2)
    ctx.clip()
    const g = ctx.createRadialGradient(cx, cy - 20, 10, cx, cy, 140)
    g.addColorStop(0, '#d8ccb0')
    g.addColorStop(1, '#6a5a44')
    ctx.fillStyle = g
    ctx.fillRect(cx - 90, cy - 120, 180, 240)
    // ментик, отороченный каракулем, доломан с бранденбурами
    ctx.fillStyle = '#3a2a24'
    ctx.beginPath()
    ctx.moveTo(cx - 90, cy + 120)
    ctx.quadraticCurveTo(cx - 70, cy + 10, cx, cy + 6)
    ctx.quadraticCurveTo(cx + 70, cy + 10, cx + 90, cy + 120)
    ctx.fill()
    ctx.fillStyle = '#1a1412'
    for (let i = 0; i < 40; i++) {
      ctx.beginPath()
      ctx.arc(cx - 70 + (i % 10) * 4 - (i > 19 ? -120 : 0), cy + 20 + Math.floor(i / 10) * 24 + rnd() * 6, 5, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.strokeStyle = '#e8d8a0'
    ctx.lineWidth = 3
    for (let i = 0; i < 5; i++) {
      ctx.beginPath()
      ctx.moveTo(cx - 26, cy + 34 + i * 16)
      ctx.lineTo(cx + 26, cy + 34 + i * 16)
      ctx.stroke()
    }
    // лицо, прилизанные височки, короткий нос
    ctx.fillStyle = '#c8b090'
    ctx.beginPath()
    ctx.ellipse(cx, cy - 46, 30, 40, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#1e1612'
    ctx.beginPath()
    ctx.ellipse(cx, cy - 78, 32, 16, 0, Math.PI, Math.PI * 2)
    ctx.fill()
    ctx.fillRect(cx - 31, cy - 80, 7, 30)
    ctx.fillRect(cx + 24, cy - 80, 7, 30)
    ctx.fillRect(cx - 12, cy - 30, 24, 4)
    ctx.fillStyle = '#a88a6a'
    ctx.fillRect(cx - 3, cy - 52, 6, 12)
    ctx.restore()
    ctx.strokeStyle = '#2a2018'
    ctx.lineWidth = 4
    ctx.beginPath()
    ctx.ellipse(cx, cy, 86, 118, 0, 0, Math.PI * 2)
    ctx.stroke()
    fitText(ctx, 'Графъ А. Булановъ', cx, h - 26, 20, w * 0.42, { font: SERIF, color: INK, weight: 700, italic: true })
    stains(ctx, w, h, rnd, 6, 0.16, 0.3)
  })
}

/** Газеты, полные догадок. */
function paperTex(i: number): THREE.CanvasTexture {
  const heads = ['НОВОЕ ВРЕМЯ', 'ПЕТЕРБУРГСКІЙ ЛИСТОКЪ', 'БИРЖЕВЫЯ ВѢДОМОСТИ']
  const lines = ['ГДѢ ГРАФЪ БУЛАНОВЪ?', 'ИСЧЕЗНОВЕНІЕ ГУСАРА', 'ТАЙНА ГРАФА Б.']
  return canvasTex(`hs-paper-${i}`, 256, 320, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#e8e0c8'
    ctx.fillRect(0, 0, w, h)
    fitText(ctx, heads[i], w / 2, 28, 22, w * 0.9, { font: SERIF, color: INK, weight: 700 })
    ctx.fillStyle = INK
    ctx.fillRect(10, 44, w - 20, 2)
    fitText(ctx, lines[i], w / 2, 70, 20, w * 0.88, { font: SERIF, color: INK, weight: 700 })
    ctx.fillStyle = 'rgba(28,25,21,0.6)'
    for (let c = 0; c < 3; c++) for (let r = 0; r < 18; r++) ctx.fillRect(12 + c * 80, 92 + r * 12, 70 * (0.6 + rnd() * 0.4), 3)
    stains(ctx, w, h, rnd, 5, 0.14, 0.4)
  })
}

/** Письмо из Аверкиевой пустыни: крест вверху, строки уставом. */
function letterTex(): THREE.CanvasTexture {
  return canvasTex('hs-letter', 256, 320, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#e6dcc0'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#5a2a22'
    ctx.fillRect(w / 2 - 3, 18, 6, 34)
    ctx.fillRect(w / 2 - 14, 28, 28, 5)
    ctx.fillRect(w / 2 - 10, 42, 20, 4)
    fitText(ctx, 'Аверкіева пустынь', w / 2, 76, 18, w * 0.8, { font: SERIF, color: '#3a2a22', weight: 700, italic: true })
    ctx.strokeStyle = 'rgba(40,30,30,0.75)'
    ctx.lineWidth = 2
    for (let i = 0; i < 10; i++) {
      ctx.beginPath()
      let x = 22
      ctx.moveTo(x, 104 + i * 18)
      while (x < w - 24 - (i === 9 ? 100 : 0)) {
        x += 5 + rnd() * 7
        ctx.lineTo(x, 104 + i * 18 + Math.sin(x) * 1.5)
      }
      ctx.stroke()
    }
    stains(ctx, w, h, rnd, 6, 0.2, 0.3)
  })
}

/** Трёхвёрстная карта: изгибы рек, отметки высот, синие и красные стрелы — итальянцы и войска негуса. */
function mapTex(): THREE.CanvasTexture {
  return canvasTex('hs-map', 512, 384, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#e2d6b4'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = 'rgba(110,90,60,0.45)'
    ctx.lineWidth = 1.2
    for (let r = 0; r < 9; r++) {
      ctx.beginPath()
      const cx = 120 + (r % 3) * 150
      const cy = 100 + Math.floor(r / 3) * 110
      for (let a = 0; a <= 6.3; a += 0.2) {
        const rr = 30 + Math.sin(a * 3 + r) * 8
        ctx.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * 0.7)
      }
      ctx.stroke()
    }
    ctx.strokeStyle = '#5a7a9a'
    ctx.lineWidth = 3
    ctx.beginPath()
    ctx.moveTo(0, h * 0.7)
    ctx.bezierCurveTo(w * 0.3, h * 0.5, w * 0.6, h * 0.9, w, h * 0.6)
    ctx.stroke()
    ctx.strokeStyle = 'rgba(40,36,30,0.5)'
    ctx.lineWidth = 1
    for (let x = 0; x < w; x += 64) {
      ctx.beginPath()
      ctx.moveTo(x, 0)
      ctx.lineTo(x, h)
      ctx.stroke()
    }
    for (let y = 0; y < h; y += 64) {
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.lineTo(w, y)
      ctx.stroke()
    }
    ctx.fillStyle = RED
    for (let i = 0; i < 3; i++) {
      ctx.beginPath()
      ctx.moveTo(140 + i * 90, 260)
      ctx.lineTo(180 + i * 90, 190)
      ctx.lineTo(196 + i * 90, 206)
      ctx.fill()
    }
    ctx.fillStyle = '#3a4a6a'
    for (let i = 0; i < 4; i++) ctx.fillRect(250 + i * 40, 120 - (i % 2) * 14, 22, 9)
    fitText(ctx, 'АДУА', w * 0.62, h * 0.24, 22, 120, { font: SERIF, color: INK, weight: 700 })
    stains(ctx, w, h, rnd, 8, 0.2, 0.3)
  })
}

/** Штоф гостиной — тёмно-красный с золотым узором. */
function damaskTex(): THREE.CanvasTexture {
  return canvasTex('hs-damask', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#6a2622'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = 'rgba(200,160,90,0.4)'
    for (let y = 0; y < h; y += 64)
      for (let x = 0; x < w; x += 64) {
        const ox = (y / 64) % 2 ? 32 : 0
        ctx.beginPath()
        ctx.ellipse(x + ox + 32, y + 32, 10, 20, 0, 0, Math.PI * 2)
        ctx.fill()
        ctx.beginPath()
        ctx.ellipse(x + ox + 32, y + 32, 20, 8, 0, 0, Math.PI * 2)
        ctx.fill()
      }
    speckle(ctx, w, h, rnd, 2000, 0.08)
  })
}

/** Паркет ёлочкой. */
function parquetTex(): THREE.CanvasTexture {
  return canvasTex('hs-parquet', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#7a5434'
    ctx.fillRect(0, 0, w, h)
    for (let y = 0; y < h; y += 32)
      for (let x = 0; x < w; x += 64) {
        ctx.fillStyle = `rgba(${90 + rnd() * 40},${60 + rnd() * 26},${30 + rnd() * 20},0.6)`
        ctx.save()
        ctx.translate(x + ((y / 32) % 2) * 32, y)
        ctx.rotate(((y / 32) % 2 ? 1 : -1) * 0.785)
        ctx.fillRect(0, 0, 44, 14)
        ctx.restore()
      }
    speckle(ctx, w, h, rnd, 2500, 0.08)
  })
}

// ───────────── A. дворцы ─────────────

/** Дворец: руст первого этажа, пилястры и колонны на бельэтаже, фронтон или аттик с балюстрадой. */
function palace(k: Kit, parent: THREE.Object3D, x0: number, w: number, z: number, color: string, o: { cols?: boolean; pediment?: boolean; floors?: number } = {}): void {
  const g = k.group(x0, 0, z, { parent })
  const fh = 4.2
  const floors = o.floors ?? 3
  const H = 0.5 + fh * floors
  const skin = k.tex(plaster(color, { worn: 0.35, key: `hs-pal-${color}` }), [4, 4], { rough: 0.9 })
  const n = Math.max(3, Math.floor((w - 1.2) / 2.1))
  const step = (w - 1.2) / n
  const holes: [number, number, number, number][] = []
  for (let f = 0; f < floors; f++) for (let i = 0; i < n; i++) holes.push([0.6 + step * i + step / 2 - 0.6, 0.5 + f * fh + (f === 1 ? 0.7 : 0.95), 1.2, f === 1 ? 2.6 : 2.1])
  wall(k, w, H, skin, 0, 0, 0, holes, { parent: g, thick: 0.5 })
  k.box(0.5, H, 9.5, skin, 0.25, 0, -5.2, { parent: g })
  k.box(0.5, H, 9.5, skin, w - 0.25, 0, -5.2, { parent: g })
  k.box(w - 1, H - 0.2, 0.05, k.mat('#1e1a16', { rough: 1 }), w / 2, 0.1, -1.6, { parent: g })
  const white = k.mat('#ece6d8', { rough: 0.8 })
  // руст первого этажа — горизонтальные тяги
  for (let i = 1; i < 6; i++) k.box(w + 0.04, 0.05, 0.06, white, w / 2, 0.5 + i * 0.7, 0.03, { parent: g, cast: false })
  // междуэтажные пояса, карниз, аттик
  k.box(w + 0.1, 0.22, 0.24, white, w / 2, 0.5 + fh - 0.1, 0.1, { parent: g })
  k.box(w + 0.6, 0.32, 0.6, white, w / 2, H - 0.3, 0.2, { parent: g })
  if (o.pediment) {
    k.extrude(
      [
        [w * 0.25, 0],
        [w * 0.75, 0],
        [w * 0.5, 1.6],
      ],
      0.3,
      white,
      0,
      H,
      0.3,
      { parent: g },
    )
  } else {
    // аттик с балюстрадой
    k.box(w, 0.12, 0.4, white, w / 2, H + 0.02, 0.1, { parent: g })
    for (let i = 0; i < Math.floor(w / 0.32); i++) k.cyl(0.05, 0.06, 0.6, white, 0.2 + i * 0.32, H + 0.14, 0.1, { parent: g, seg: 6 })
    k.box(w, 0.1, 0.4, white, w / 2, H + 0.74, 0.1, { parent: g })
  }
  // колонны или пилястры бельэтажа и третьего этажа
  const colW = o.cols ? 0.42 : 0.3
  for (let i = 0; i <= n; i++) {
    const cx = 0.6 + step * i
    if (o.cols) k.cyl(colW / 2, colW / 2 + 0.03, fh * (floors - 1) - 0.3, white, cx, 0.5 + fh, 0.4, { parent: g, seg: 12 })
    else k.box(colW, fh * (floors - 1) - 0.3, 0.12, white, cx, 0.5 + fh, 0.06, { parent: g })
    k.box(colW + 0.16, 0.2, colW + 0.16, white, cx, 0.5 + fh * floors - 0.5, o.cols ? 0.4 : 0.08, { parent: g })
  }
  // окна с сандриками; парадная дверь посередине
  const frame = k.mat('#e8e2d0', { rough: 0.7 })
  for (const [hx, hy, hw, hh] of holes) {
    windowUnit(k, hw, hh, hx, hy, -0.14, { parent: g, frame, cols: 2, rows: 3, sill: false })
    k.box(hw + 0.3, 0.12, 0.16, white, hx + hw / 2, hy + hh + 0.06, 0.08, { parent: g })
  }
  k.box(1.6, 2.8, 0.1, k.mat('#3a2a1e', { rough: 0.6 }), w / 2, 0.02, -0.2, { parent: g })
  k.box(2.2, 0.3, 0.6, white, w / 2, 2.85, 0.3, { parent: g })
  const tin = k.texN(roofTin('#5a5c58'), Math.max(2, w / 3), 2, { rough: 0.6, metal: 0.3 })
  roof(k, w, 9.5, 1.6, tin, 0, H + 0.05, 0, { parent: g, over: 0.3 })
  k.bake(g)
}

/** Чугунный фонарь на тумбе парапета. */
function lantern(k: Kit, parent: THREE.Object3D, x: number, z: number): THREE.Mesh {
  const iron = k.mat('#1e1c1a', { rough: 0.5, metal: 0.5 })
  k.cyl(0.08, 0.12, 3.6, iron, x, 0.9, z, { parent, seg: 8 })
  k.box(0.36, 0.06, 0.36, iron, x, 4.45, z, { parent })
  const glass = k.box(0.28, 0.44, 0.28, new THREE.MeshStandardMaterial({ color: '#e8dcb0', emissive: new THREE.Color('#ffd890'), emissiveIntensity: 0, roughness: 0.3 }), x, 4.5, z, { cast: false })
  k.cyl(0.0, 0.24, 0.2, iron, x, 4.94, z, { parent, seg: 4 })
  return glass
}

// ───────────── B. карета ─────────────

interface Coach {
  root: THREE.Group
  horses: Beast[]
  wheels: THREE.Group[]
  /** Козлы и запятки — в осях кареты. */
  box: V3
  back: V3
}

/** Карета: кузов с дверцами и стёклами, гербом, красной полосой; козлы, запятки, четыре колеса; пара или одна лошадь. */
function coach(k: Kit, x: number, z: number, o: { pair?: boolean; parent?: THREE.Object3D; grey?: boolean } = {}): Coach {
  const root = k.group(x, 0, z, { parent: o.parent })
  const g = k.group(0, 0, 0, { parent: root })
  const lac = k.mat('#1a1818', { rough: 0.25, metal: 0.15 })
  const red = k.mat(RED, { rough: 0.5 })
  const iron = k.mat('#2a2826', { rough: 0.5, metal: 0.5 })
  const brass = k.mat('#c9a24a', { rough: 0.3, metal: 0.85 })
  soft(k, 1.7, 1.25, 1.24, 0.14, lac, 0, 0.82, 0, g)
  k.box(1.74, 0.07, 1.28, red, 0, 1.35, 0, { parent: g })
  k.box(1.5, 0.08, 1.12, lac, 0, 2.06, 0, { parent: g })
  for (const s of [-1, 1]) {
    k.plane(0.6, 0.48, k.mat('#3a464a', { rough: 0.1, metal: 0.4 }), 0.2, 1.68, s * 0.625, { parent: g, ry: s > 0 ? 0 : 180 })
    k.box(0.04, 1.0, 0.02, brass, -0.25, 0.95, s * 0.626, { parent: g, cast: false })
    k.ball(0.09, brass, -0.55, 1.6, s * 0.63, { parent: g, scale: [1, 1.2, 0.3], seg: 10, cast: false })
  }
  // козлы спереди (+X), запятки сзади
  k.box(0.5, 0.06, 1.0, lac, 1.05, 1.62, 0, { parent: g })
  k.box(0.08, 0.7, 0.9, lac, 0.9, 0.95, 0, { parent: g })
  soft(k, 0.42, 0.12, 0.9, 0.04, k.mat('#3a2a24', { rough: 0.8 }), 1.05, 1.66, 0, g)
  k.box(0.36, 0.05, 1.0, lac, -1.15, 0.78, 0, { parent: g })
  for (const s of [-1, 1]) rod(k, [-1.0, 1.9, s * 0.4], [-1.0, 2.25, s * 0.4], 0.02, brass, g, 5)
  rod(k, [-1.0, 2.25, -0.4], [-1.0, 2.25, 0.4], 0.02, brass, g, 5)
  for (const s of [-1, 1]) k.cyl(0.06, 0.06, 0.2, brass, 1.3, 1.7, s * 0.55, { parent: g, seg: 8 })
  // рессоры, дышло
  for (const s of [-1, 1]) {
    const sp = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.02, 4, 14, Math.PI), iron)
    sp.position.set(-0.75, 0.7, s * 0.45)
    sp.scale.set(1.3, 0.5, 1)
    g.add(sp)
  }
  rod(k, [1.0, 0.55, 0], [3.9, 0.95, 0], 0.035, k.mat('#3a2a1e', { rough: 0.7 }), g, 7)
  k.bake(g)
  const wheels: THREE.Group[] = []
  for (const [wx, r] of [
    [-0.8, 0.6],
    [0.75, 0.46],
  ] as const)
    for (const s of [-1, 1]) {
      const w = k.group(wx, r, s * 0.72, { parent: root })
      w.userData.r = r
      const rim = new THREE.Mesh(new THREE.TorusGeometry(r, 0.03, 6, 28), red)
      rim.castShadow = true
      w.add(rim)
      for (let i = 0; i < 7; i++) {
        const spk = new THREE.Mesh(new THREE.BoxGeometry(0.024, r * 2 - 0.05, 0.024), red)
        spk.rotation.z = (i / 7) * Math.PI
        w.add(spk)
      }
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.14, 10), brass)
      hub.rotation.x = Math.PI / 2
      w.add(hub)
      wheels.push(w)
    }
  const horses: Beast[] = []
  const look = o.grey ? CAB_HORSE_GREY : CAB_HORSE
  for (const dz of o.pair ? [-0.42, 0.42] : [0]) {
    const h = beast(k, look, 3.1, dz, { parent: root })
    h.root.rotation.y = Math.PI
    horses.push(h)
  }
  return { root, horses, wheels, box: [1.05, 1.68, 0], back: [-1.15, 0.83, 0] }
}

// ───────────── D. Абиссиния ─────────────

/** Зонтичная акация: тонкий ствол, плоская крона. */
function acacia(k: Kit, parent: THREE.Object3D, x: number, z: number, s: number): void {
  const bark = k.mat('#3a2e24', { rough: 1 })
  const leaf = k.mat('#4a5a34', { rough: 1 })
  rod(k, [x, 0, z], [x + 0.3 * s, 2.6 * s, z], 0.09 * s, bark, parent, 7)
  rod(k, [x + 0.3 * s, 2.6 * s, z], [x - 0.6 * s, 3.4 * s, z + 0.2], 0.06 * s, bark, parent, 6)
  rod(k, [x + 0.3 * s, 2.6 * s, z], [x + 1.1 * s, 3.3 * s, z - 0.2], 0.06 * s, bark, parent, 6)
  for (let i = 0; i < 5; i++) k.ball(1.0 * s, leaf, x + (i - 2) * 0.55 * s, 3.55 * s + (i % 2) * 0.1, z + ((i * 37) % 5) * 0.08 - 0.15, { parent, scale: [1.2, 0.26, 0.9], seg: 9 })
}

// ───────────── люди ─────────────

const STAND: Pose = { legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], sit: false, lean: 0, twist: 0, bow: 0 }

/** Бранденбуры: золотые шнуры поперёк груди гусара, с узелками по краям (накладкой на корпус). */
function brandenburs(k: Kit, d: Doll): void {
  const gold = k.mat('#e0c070', { rough: 0.35, metal: 0.7 })
  for (let i = 0; i < 6; i++) {
    const y = 0.1 + i * 0.05
    k.box(0.17 - i * 0.008, 0.012, 0.012, gold, 0, y, 0.142, { parent: d.torso, cast: false })
    for (const s of [-1, 1]) k.ball(0.011, gold, s * (0.088 - i * 0.004), y + 0.006, 0.142, { parent: d.torso, seg: 6, cast: false })
  }
  // сабля в ножнах у левого бедра
  const sab = k.group(0.15, 0.1, -0.02, { parent: d.torso, rz: 12, rx: 18 })
  k.tube(
    [
      [0, 0, 0],
      [0.02, -0.4, -0.05],
      [0.03, -0.8, -0.14],
    ],
    0.014,
    k.mat('#2a2826', { rough: 0.4, metal: 0.6 }),
    { parent: sab, seg: 12 },
  )
}

function people(k: Kit, hussarView: View3D): void {
  const count = doll(k, BULANOV, 0, 0, STAND)
  brandenburs(k, count)
  const burnus = doll(k, BULANOV_BURNUS, AX, 0, STAND)
  const vaska = doll(k, VASKA, AX, 0, STAND)
  const vaskaL = doll(k, VASKA_LIVERY, 0, 0, STAND)
  const warriors = [doll(k, ABYSSINIAN, AX + 4.2, -3.2, { ...STAND, turn: -40 }), doll(k, ABYSSINIAN, AX + 5.4, -2.8, { ...STAND, turn: -70, sit: true, seat: 0.3 })]
  const kucher = doll(k, KUCHER_GRAF, 0, 0, STAND)
  const knyag = doll(k, KNYAGINYA, 0, 0, STAND)
  const knyaz = doll(k, KNYAZ, 0, 0, STAND)
  const svet = SVET.map((L) => doll(k, L, 0, 0, STAND))
  const piter = [...PITER, ...PITER].map((L) => doll(k, L, 0, 0, STAND))
  const all = [count, burnus, vaska, vaskaL, kucher, knyag, knyaz, ...svet, ...piter]
  for (const d of all) d.root.visible = false
  // копья абиссинцев
  for (const w of warriors) {
    const sp = inHand(k, w, 'R', 0, -0.05, 0.03)
    k.cyl(0.012, 0.012, 2.2, k.mat('#4a3a2a', { rough: 0.8 }), 0, -0.6, 0, { parent: sp, seg: 5 })
    k.cyl(0.0, 0.03, 0.18, k.mat('#a8a49a', { rough: 0.3, metal: 0.7 }), 0, 1.6, 0, { parent: sp, seg: 6 })
  }
  // бокал шампанского у кавалера, букеты у дам, платок у княгини
  const glass = inHand(k, svet[2], 'R', 0, -0.04, 0.04)
  k.cyl(0.03, 0.01, 0.12, k.mat('#d8e8e0', { rough: 0.05, metal: 0.2, transparent: true, opacity: 0.6 }), 0, 0, 0, { parent: glass, seg: 10 })
  const bouquet = (d: Doll) => {
    const b = inHand(k, d, 'R', 0, -0.03, 0.06)
    for (let i = 0; i < 7; i++) k.ball(0.035, k.mat(i % 3 ? '#ece6d6' : RED, { rough: 0.7 }), Math.cos(i) * 0.04, 0.05 + (i % 2) * 0.03, Math.sin(i) * 0.04, { parent: b, seg: 6, cast: false })
    k.cyl(0.01, 0.02, 0.14, k.mat('#4a5a34', { rough: 0.9 }), 0, -0.1, 0, { parent: b, seg: 5 })
    return b
  }
  const bouquets = [bouquet(svet[0]), bouquet(svet[1]), bouquet(piter[0]), bouquet(piter[2])]
  const hanky = inHand(k, knyag, 'R', 0, -0.03, 0.05)
  k.box(0.1, 0.12, 0.01, k.mat('#f4efe4', { rough: 1 }), 0, 0, 0, { parent: hanky, cast: false })
  // граф с картами (выигрыш), с бокалом
  const cards = inHand(k, count, 'L', 0, -0.05, 0.05)
  for (let i = 0; i < 5; i++) k.box(0.05, 0.075, 0.002, k.mat(i % 2 ? '#f2ede2' : '#ece6d6', { rough: 0.8 }), (i - 2) * 0.012, 0.02, 0.003 * i, { parent: cards, rz: (i - 2) * 12, cast: false })
  cards.visible = false

  // кареты: графская на паре с Васькой на запятках; вереница у подъезда княгини
  const carriage = coach(k, MX - 10, 4.2, { pair: true })
  carriage.root.visible = false
  carriage.root.add(kucher.root)
  carriage.root.add(vaskaL.root)
  const queue = [0, 1, 2].map((i) => coach(k, PORCH_X - 1.2 - i * 6.2, 3.2, { grey: i === 1 }))
  for (const q of queue) q.root.visible = false
  // кучера вереницы — копиями-силуэтами (дальний план): тёмные кегли на козлах
  for (const q of queue) {
    const m = k.group(q.box[0], q.box[1], q.box[2], { parent: q.root })
    k.cyl(0.18, 0.24, 0.62, k.mat('#24304a', { rough: 0.9 }), 0, 0, 0, { parent: m, seg: 10 })
    k.ball(0.12, k.mat('#d4a080', { rough: 0.6 }), 0, 0.74, 0, { parent: m, seg: 10 })
    k.cyl(0.14, 0.14, 0.12, k.mat('#141210', { rough: 0.8 }), 0, 0.84, 0, { parent: m, seg: 10 })
  }

  const cue = new Cue()
  let st = ''
  let clock = 0
  let rideT = -1
  const stage = (f: Record<string, string>) => {
    const key = [f.count, f.folk, f.svet, f.princess, f.burnus, f.vaska, f.carriage, f.queue].join('|')
    if (key === st) return
    st = key
    const id = cue.next()
    for (const d of all) d.root.visible = false
    for (const b of bouquets) b.visible = false
    cards.visible = false
    glass.visible = false
    hanky.visible = false
    // A. набережная
    if (f.count === 'walk') {
      count.root.visible = true
      count.place(-6, 4.2, 90).set({ ...STAND, armL: ARMS.back, armR: [20, -6, 30, 0], head: [0, -8, 0] })
      void count.walkTo(6, 4.2, 0.7)
    }
    if (f.folk === '1') {
      piter.forEach((d, i) => {
        d.root.visible = true
        const x = -8 + i * 4.3
        d.place(x, 1.5 + (i % 2) * 1.1, i % 2 ? -90 : 90).set({ ...STAND, armL: ARMS.down, armR: ARMS.down, head: [0, 0, 0] })
        void d.walkTo(x + (i % 2 ? -3 : 3), 1.5 + (i % 2) * 1.1, 0.5).then(() => {
          if (cue.live(id)) d.v.turn = turnTo(d.root.position.x, d.root.position.z, count.root.position.x, 4.2)
        })
      })
    }
    if (f.count === 'return') {
      // «граф вернулся в Петербург вместе с абиссинцем Васькой»: идут по набережной, Васька — в ливрее, на шаг позади
      count.root.visible = true
      vaskaL.root.visible = true
      count.place(-4, 4.2, 90).set({ ...STAND, armL: ARMS.back, armR: [20, -6, 30, 0], head: [0, -8, 0] })
      vaskaL.root.position.y = 0
      vaskaL.place(-4.9, 4.55, 90).set({ ...STAND, armL: ARMS.down, armR: ARMS.down, head: [0, -4, 0] })
      void count.walkTo(5, 4.2, 0.6)
      void vaskaL.walkTo(4.1, 4.55, 0.6)
    }
    if (f.count === 'hail') {
      // «Петербург встретил героя цветами и шампанским»
      count.root.visible = true
      count.place(0, 3.4, 0).set({ ...STAND, bow: -4, armR: [150, 14, 30, 0], armL: ARMS.down, head: [0, -12, 0] })
    }
    if (f.folk === 'hail') {
      const spots: [number, number, number][] = [
        [-2.2, 4.4, 50],
        [-1.2, 5.4, 25],
        [1.3, 5.3, -25],
        [2.3, 4.3, -55],
        [-3.1, 3.2, 70],
        [3.2, 3.1, -70],
      ]
      ;[svet[0], svet[1], svet[2], piter[0], piter[1], piter[2]].forEach((d, i) => {
        d.root.visible = true
        d.place(spots[i][0], spots[i][1], spots[i][2]).set({ ...STAND, armR: i === 2 ? [140, -10, 40, 0] : [100, -10, 60, -20], armL: ARMS.down, head: [0, -8, 0] })
      })
      bouquets.forEach((b) => (b.visible = true))
      glass.visible = true
    }
    // C. гостиная
    if (f.count === 'salon' || f.count === 'cards') {
      count.root.visible = true
      if (f.count === 'salon') count.place(GX - 0.6, -0.9, 20).set({ ...STAND, bow: -4, armL: [24, 40, 96, -40], armR: [60, -20, 50, -20], head: [0, -6, 0] })
      else {
        count.place(GX + 2.15, -1.6, -90).set({ sit: true, seat: 0.48, armL: [50, 10, 60, -20], armR: [40, -10, 50, -20], head: [0, 14, 0] })
        cards.visible = true
      }
    }
    if (f.svet === '1') {
      svet.forEach((d, i) => {
        d.root.visible = true
        const sp: [number, number, number][] = [
          [GX - 1.6, -0.5, 60],
          [GX + 0.3, -0.2, -40],
          [GX + 1.1, -1.9, -20],
        ]
        d.place(sp[i][0], sp[i][1], sp[i][2]).set({ ...STAND, armL: i < 2 ? ARMS.chest : ARMS.back, armR: i === 2 ? [70, -10, 60, 0] : ARMS.front, head: [0, -6, 4] })
      })
      glass.visible = true
    }
    if (f.princess === 'grief') {
      // «Княгиня… была безутешна»: на кушетке, с платком у глаз
      knyag.root.visible = true
      knyag.place(GX - 2.6, -2.4, 30).set({ sit: true, seat: 0.46, bow: 22, armR: [120, -10, 130, -40], armL: ARMS.lap, head: [0, 26, 8] })
      hanky.visible = true
    } else if (f.princess === 'receive') {
      knyag.root.visible = true
      knyaz.root.visible = true
      knyag.place(GX - 1.1, -2.2, 20).set({ ...STAND, armL: ARMS.front, armR: [40, -10, 90, -40], head: [0, 10, 0] })
      knyaz.place(GX - 0.3, -2.4, 10).set({ ...STAND, armL: ARMS.back, armR: ARMS.back, head: [0, 4, 0] })
      svet.forEach((d, i) => {
        d.root.visible = true
        d.place(GX + 0.8 + i * 0.9, -0.6 - (i % 2) * 0.5, -120).set({ ...STAND, bow: 16, armL: ARMS.down, armR: ARMS.down, head: [0, 14, 0] })
      })
    }
    // D. Абиссиния
    if (f.burnus === 'map') {
      burnus.root.visible = true
      burnus.place(AX - 0.1, -0.2, 8).set({ sit: true, seat: 0.45, bow: 14, armL: [50, 10, 50, -20], armR: [54, -10, 50, -20], head: [0, 24, 0] })
    }
    if (f.vaska === 'sit') {
      vaska.root.visible = true
      vaska.place(AX + 0.62, 0.15, -24).set({ sit: true, seat: 0.12, armL: ARMS.lap, armR: ARMS.lap, head: [0, -16, 0] })
    }
    for (const w of warriors) w.root.visible = f.burnus === 'map'
    // B. Миллионная (Васька в ливрее — то на запятках кареты, то пешком на набережной)
    if (f.count === 'return') k.root.add(vaskaL.root)
    else carriage.root.add(vaskaL.root)
    carriage.root.visible = f.carriage === 'ride'
    if (f.carriage === 'ride') {
      kucher.root.visible = vaskaL.root.visible = true
      kucher.place(carriage.box[0], carriage.box[2], 90).set({ sit: true, seat: carriage.box[1], armL: [56, -6, 40, -20], armR: [56, 6, 40, -20], head: [0, -4, 0] })
      vaskaL.place(carriage.back[0] - 0.05, carriage.back[2], 90).set({ ...STAND, armL: [110, 30, 30, 0], armR: [110, -30, 30, 0], head: [0, -6, 0] })
      vaskaL.root.position.y = carriage.back[1]
      rideT = clock
      piter.slice(0, 3).forEach((d, i) => {
        d.root.visible = true
        d.place(MX - 4 + i * 4, 1.4 + (i % 2) * 0.5, i % 2 ? 160 : 200).set({ ...STAND, armL: ARMS.down, armR: i === 1 ? [70, -20, 60, -20] : ARMS.down, head: [i === 1 ? 20 : -20, -6, 0] })
      })
    } else rideT = -1
    for (const q of queue) q.root.visible = f.queue === '1'
  }
  k.flagHooks.push((f) => stage(f))
  const hp = new THREE.Vector3()
  k.anim((t) => {
    clock = t
    // вид на гусара, идущего по набережной (сцена с живыми видами — камера идёт следом)
    if (count.root.visible && count.root.position.x > -20 && count.root.position.x < 20) {
      count.head.getWorldPosition(hp)
      hussarView.at = [hp.x, hp.y - 0.25, hp.z]
    }
    // карета пролетает по Миллионной слева направо и снова
    if (rideT >= 0) {
      // первый проезд начинается уже в кадре; потом карета снова и снова въезжает слева
      const span = 40
      const x = MX - 20 + (((t - rideT) * 3.2 + 14) % span)
      carriage.root.position.x = x
      for (const w of carriage.wheels) w.rotation.z = -x / (w.userData.r as number)
      for (const h of carriage.horses) h.walk = 1
    }
    // Васька держится за поручни, граф над картой чуть кивает
    if (burnus.root.visible) burnus.v.headX = 24 + Math.sin(t * 0.7) * 4
  })
}

/** Поворот к точке (градусы). */
function turnTo(fx: number, fz: number, tx: number, tz: number): number {
  return Math.atan2(tx - fx, tz - fz) / D2R
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  day: {
    sky: ['#9fb4c4', '#cfd6d4', '#ece6d4'],
    sun: { dir: [0.5, 0.55, 0.65], color: '#fff2dc', power: 2.4 },
    hemi: { sky: '#dcdccf', ground: '#6a5a4a', power: 1.0 },
    fog: { color: '#d8d4c8', density: 0.004 },
    exposure: 1.3,
    sat: 0.46,
    clouds: { color: '#fffaf0', opacity: 0.3 },
    vignette: 0.45,
  },
  evening: {
    sky: ['#14202c', '#2e3a48', '#5a5e60'],
    sun: { dir: [0.5, 0.4, 0.7], color: '#8a9ab0', power: 0.4 },
    hemi: { sky: '#4a5464', ground: '#2a2420', power: 0.45 },
    fog: { color: '#1a1c1e', density: 0.005 },
    exposure: 1.55,
    sat: 0.48,
    lit: true,
    ink: '#0e0c0a',
    paper: '#ece2c8',
    vignette: 0.6,
  },
  // «под большими абиссинскими звездами»
  night: {
    sky: ['#02040a', '#0a1020', '#1e2434'],
    sun: { dir: [-0.4, 0.6, 0.5], color: '#7a8aa8', power: 0.32 },
    hemi: { sky: '#2a3448', ground: '#1a1410', power: 0.38 },
    fog: { color: '#0a0c10', density: 0.003 },
    exposure: 1.65,
    sat: 0.44,
    lit: true,
    stars: 1.0,
    disc: { pos: [AX + 40, 60, -200], r: 5, color: '#e8e4d0', glow: 0.25 },
    ink: '#06060a',
    paper: '#e8dcc4',
    vignette: 0.7,
  },
}

const views: Record<string, View3D> = {
  wide: { at: [0, 5.0, 1.5], w: 26, h: 12, pitch: 4 },
  // A. набережная
  embankment: { at: [0, 4.2, 2.5], w: 26, h: 11.5, pitch: 5 },
  palaces: { at: [0, 8.2, 0], w: 22, h: 10.5, pitch: 1 },
  flowers: { at: [0, 1.25, 4.3], w: 5.6, h: 3.0, pitch: 8 },
  hussar: { at: [0, 1.5, 4.2], w: 2.8, h: 1.9 },
  // B. Миллионная
  millionnaya: { at: [MX, 3.0, 2.0], w: 18, h: 8.2, pitch: 5 },
  porch: { at: [PORCH_X - 5, 2.4, 2.4], w: 16, h: 7.4, pitch: 6 },
  carriage: { at: [MX, 1.6, 4.2], w: 7.5, h: 4.0, pitch: 5 },
  // C. гостиная
  salon: { at: [GX, 1.6, -1.2], w: 8.6, h: 4.4, pitch: 5 },
  cards: { at: [GX + 1.6, 1.0, -1.6], w: 2.4, h: 1.7, yaw: -10, pitch: 16 },
  journal: { at: [GX + 3.6, 0.8, -0.2], w: 0.95, h: 0.7, pitch: 52 },
  princess: { at: [GX - 1.6, 1.3, -2.0], w: 3.6, h: 2.5, pitch: 6 },
  newspapers: { at: [GX + 3.6, 0.8, -0.2], w: 1.15, h: 0.85, pitch: 50 },
  letter: { at: [GX - 3.9, 1.1, -2.9], w: 0.75, h: 0.56, pitch: 40 },
  // D. Абиссиния
  bivouac: { at: [AX + 1.2, 1.7, -1.4], w: 10, h: 5.6, pitch: 6 },
  count: { at: [AX - 0.05, 1.05, 0.0], w: 2.0, h: 1.45, yaw: 6, pitch: 9 },
  map: { at: [AX - 0.05, 0.72, 0.42], w: 1.15, h: 0.8, yaw: 4, pitch: 48 },
  vaska: { at: [AX + 0.4, 0.62, 0.1], w: 1.7, h: 1.2, yaw: -8, pitch: 8 },
}

export const hussar3d: Scene3D = {
  id: 'hussar',
  title: 'Гусар-схимник',
  fov: 30,
  shadow: { center: [0, 1.5, 2], size: 12 },
  liveViews: true,
  cast: [BULANOV, BULANOV_BURNUS, VASKA, VASKA_LIVERY, ABYSSINIAN, KUCHER_GRAF, KNYAGINYA, KNYAZ, ...SVET, ...PITER],
  beasts: [CAB_HORSE, CAB_HORSE_GREY],
  defaultTime: 'day',
  times,
  build(k) {
    const g = k.group()
    // ── A. Английская набережная ──
    k.box(34, 0.05, 12, k.texN(cobbleTex(), 17, 6, { rough: 0.9 }), 0, -0.05, EMB_Z + 5.5, { parent: g, cast: false })
    k.box(34, 0.14, 2.0, k.texN(slabTex(), 17, 1, { rough: 0.95 }), 0, 0, EMB_Z + 1.0, { parent: g })
    palace(k, g, -16.5, 11, EMB_Z, '#d8c08a', { cols: true, pediment: true })
    palace(k, g, -5.4, 9.6, EMB_Z - 0.4, '#b8c4b0', {})
    palace(k, g, 4.3, 12.4, EMB_Z, '#d8b0a0', { cols: true })
    // гранитный парапет с тумбами и фонарями; за ним — Нева (тёмная гладь)
    const granite = k.tex(plaster('#8a8278', { worn: 0.6, key: 'hs-granite' }), [2, 2], { rough: 0.7 })
    k.box(34, 0.9, 0.6, granite, 0, 0, PARAPET_Z, { parent: g })
    k.box(34.2, 0.1, 0.7, granite, 0, 0.9, PARAPET_Z, { parent: g })
    k.box(40, 0.02, 30, k.mat('#3a464e', { rough: 0.15, metal: 0.3 }), 0, -0.6, PARAPET_Z + 15.4, { parent: g, cast: false })
    const lamps: THREE.Mesh[] = []
    for (const x of [-12, -4, 4, 12]) {
      k.box(0.8, 1.1, 0.8, granite, x, 0, PARAPET_Z, { parent: g })
      lamps.push(lantern(k, g, x, PARAPET_Z))
    }
    // ── B. Миллионная: дворцы стена к стене, подъезд княгини под навесом ──
    k.box(36, 0.05, 10, k.texN(cobbleTex(), 18, 5, { rough: 0.9 }), MX, -0.05, 5, { parent: g, cast: false })
    k.box(36, 0.14, 1.8, k.texN(slabTex(), 18, 0.9, { rough: 0.95 }), MX, 0, 0.9, { parent: g })
    palace(k, g, MX - 18, 10, 0, '#c8b896', { floors: 3 })
    palace(k, g, MX - 8, 8.6, -0.3, '#a8b4b8', { floors: 3 })
    palace(k, g, MX + 0.6, 12.8, 0, '#d0bca8', { cols: true, pediment: true, floors: 3 })
    plate(k, plateTex('hs-mill', 'МИЛЛІОННАЯ УЛ.', 1.4, 0.32), 1.4, 0.32, MX - 17.2, 3.4, 0.28, { parent: g })
    // чугунный навес над подъездом
    const iron = k.mat('#1e1c1a', { rough: 0.5, metal: 0.5 })
    k.box(3.6, 0.08, 2.0, iron, PORCH_X, 3.2, 1.0, { parent: g, rx: 6 })
    for (const s of [-1, 1]) k.cyl(0.05, 0.05, 3.2, iron, PORCH_X + s * 1.7, 0, 1.9, { parent: g, seg: 8 })
    for (let i = 0; i < 3; i++) k.box(2.4 - i * 0.2, 0.15, 0.5, granite, PORCH_X, i * 0.15, 0.55 - i * 0.12, { parent: g })
    // ── C. Гостиная в разрезе ──
    const salon = k.group(0, 0, 0, { parent: g })
    const damask = k.tex(damaskTex(), [1.2, 1.2], { rough: 0.85 })
    const parquet = k.tex(parquetTex(), [1.4, 1.4], { rough: 0.5 })
    const white = k.mat('#ece6d8', { rough: 0.7 })
    k.box(GX1 - GX0 + 0.8, GH + 0.6, 0.4, k.mat('#3a322a', { rough: 1 }), GX, -0.3, GZB - 0.2, { parent: salon })
    for (const x of [GX0 - 0.2, GX1 + 0.2]) k.box(0.4, GH + 0.6, GZF - GZB + 0.4, k.mat('#3a322a', { rough: 1 }), x, -0.3, (GZB + GZF) / 2, { parent: salon })
    k.box(GX1 - GX0 + 0.8, 0.3, GZF - GZB + 0.4, k.mat('#3a322a', { rough: 1 }), GX, -0.3, (GZB + GZF) / 2, { parent: salon })
    // этаж над гостиной — тёмный разрез перекрытия и анфилада верхних покоев
    k.box(GX1 - GX0 + 0.8, 0.4, GZF - GZB + 0.4, k.mat('#2a241e', { rough: 1 }), GX, GH, (GZB + GZF) / 2, { parent: salon })
    k.box(GX1 - GX0 + 0.8, 3.2, 0.3, k.mat('#5a4a3e', { rough: 1 }), GX, GH + 0.4, GZB - 0.1, { parent: salon })
    for (const wx of [GX - 3.5, GX, GX + 3.5]) k.plane(1.1, 1.9, k.mat('#1e1a16', { rough: 1 }), wx, GH + 1.9, GZB + 0.06, { parent: salon })
    k.box(GX1 - GX0 + 0.8, 0.3, GZF - GZB + 0.4, k.mat('#2a241e', { rough: 1 }), GX, GH + 3.6, (GZB + GZF) / 2, { parent: salon })
    room(k, { x0: GX0, x1: GX1, y0: 0, y1: GH, zb: GZB, zf: GZF, wall: damask, floor: parquet, ceil: white, back: [rect(GX - 4.2, 0.9, 1.3, 2.3), rect(GX + 2.9, 0.9, 1.3, 2.3)], trim: k.mat('#c9a24a', { rough: 0.4, metal: 0.6 }), base: white, dado: { h: 0.9, m: k.mat('#5a2420', { rough: 0.8 }) } }, salon)
    // окна-занавеси, золочёное зеркало, камин, люстра
    const drapeM = k.mat('#7a2a22', { rough: 1 })
    for (const wx of [GX - 3.55, GX + 3.55]) {
      k.plane(1.3, 2.3, k.mat('#3a4654', { rough: 0.2, metal: 0.3 }), wx, 2.05, GZB + 0.03, { parent: salon })
      for (const s of [-1, 1]) k.box(0.32, 2.7, 0.08, drapeM, wx + s * 0.75, 0.6, GZB + 0.1, { parent: salon })
    }
    picture(k, canvasTex('hs-mirror', 96, 160, (ctx, w, h) => {
      const gr = ctx.createLinearGradient(0, 0, w, h)
      gr.addColorStop(0, '#d8dcd8')
      gr.addColorStop(1, '#6a7076')
      ctx.fillStyle = gr
      ctx.fillRect(0, 0, w, h)
    }), 1.0, 1.7, GX, 2.35, GZB + 0.04, k.mat('#c9a24a', { rough: 0.35, metal: 0.75 }), salon)
    const marble = k.mat('#e4dccc', { rough: 0.3 })
    k.box(1.6, 1.1, 0.5, marble, GX, 0, GZB + 0.26, { parent: salon })
    k.box(0.9, 0.7, 0.04, k.mat('#1a1410', { rough: 1 }), GX, 0.05, GZB + 0.52, { parent: salon })
    k.box(1.8, 0.08, 0.6, marble, GX, 1.1, GZB + 0.28, { parent: salon })
    const ch = k.group(GX, 0, -1.2, { parent: salon })
    const goldM = k.mat('#c9a24a', { rough: 0.35, metal: 0.8 })
    k.cyl(0.01, 0.01, 0.7, goldM, 0, GH - 0.7, 0, { parent: ch, seg: 4, cast: false })
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.025, 6, 32), goldM)
    ring.rotation.x = Math.PI / 2
    ring.position.set(0, GH - 0.95, 0)
    ch.add(ring)
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2
      k.cyl(0.012, 0.012, 0.1, k.mat('#f2ede0', { rough: 0.6 }), Math.cos(a) * 0.5, GH - 0.93, Math.sin(a) * 0.5, { parent: ch, seg: 5, cast: false })
    }
    for (let i = 0; i < 14; i++) k.ball(0.03, k.mat('#e8f0f0', { rough: 0.05, metal: 0.3, transparent: true, opacity: 0.7 }), Math.cos(i) * 0.3, GH - 1.15 - (i % 3) * 0.06, Math.sin(i) * 0.3, { parent: ch, seg: 6, cast: false })
    // карточный стол под зелёным сукном со свечами и деньгами; ведёрко с шампанским; кушетка; столик с журналом
    const baize = k.mat('#2e5a3a', { rough: 0.95 })
    const mahog = k.mat('#4a2a1a', { rough: 0.45 })
    k.box(1.2, 0.04, 0.9, baize, GX + 1.6, 0.72, -1.6, { parent: salon })
    for (const [dx, dz] of [
      [-0.55, -0.4],
      [0.55, -0.4],
      [-0.55, 0.4],
      [0.55, 0.4],
    ] as const)
      k.cyl(0.025, 0.02, 0.72, mahog, GX + 1.6 + dx, 0, -1.6 + dz, { parent: salon, seg: 8 })
    for (const dx of [-0.4, 0.4]) {
      k.cyl(0.04, 0.05, 0.24, goldM, GX + 1.6 + dx, 0.76, -1.9, { parent: salon, seg: 8 })
      k.cyl(0.012, 0.012, 0.14, k.mat('#f2ede0', { rough: 0.6 }), GX + 1.6 + dx, 1.0, -1.9, { parent: salon, seg: 6 })
    }
    for (let i = 0; i < 6; i++) k.box(0.12, 0.012, 0.06, k.mat('#c8b07a', { rough: 0.9 }), GX + 1.3 + (i % 3) * 0.06, 0.745 + Math.floor(i / 3) * 0.012, -1.5 + (i % 2) * 0.03, { parent: salon, ry: i * 20, cast: false })
    for (let i = 0; i < 8; i++) k.cyl(0.018, 0.018, 0.006, goldM, GX + 1.9 + (i % 4) * 0.04, 0.745 + Math.floor(i / 4) * 0.007, -1.45, { parent: salon, seg: 10, cast: false })
    k.cyl(0.12, 0.1, 0.3, k.mat('#b8b8b4', { rough: 0.25, metal: 0.85 }), GX + 2.6, 0.72, -2.1, { parent: salon, seg: 12 })
    k.cyl(0.035, 0.04, 0.32, k.mat('#2a3a2a', { rough: 0.15, metal: 0.3 }), GX + 2.6, 0.95, -2.1, { parent: salon, rz: 14, seg: 8 })
    // кушетка княгини
    soft(k, 1.6, 0.2, 0.7, 0.06, k.mat('#c8b48a', { rough: 0.9 }), GX - 2.6, 0.26, -2.5, salon)
    soft(k, 1.6, 0.55, 0.16, 0.06, k.mat('#c8b48a', { rough: 0.9 }), GX - 2.6, 0.45, -2.82, salon)
    // столик с журналом (и газетами), поднос с письмом
    k.cyl(0.42, 0.42, 0.03, mahog, GX + 3.6, 0.62, -0.2, { parent: salon, seg: 20 })
    k.cyl(0.05, 0.08, 0.62, mahog, GX + 3.6, 0, -0.2, { parent: salon, seg: 8 })
    k.cyl(0.5, 0.5, 0.03, mahog, GX - 3.9, 0.78, -2.9, { parent: salon, seg: 20 })
    k.cyl(0.05, 0.08, 0.78, mahog, GX - 3.9, 0, -2.9, { parent: salon, seg: 8 })
    k.bake(g)
    const journal = k.plane(0.6, 0.42, k.mat('#ffffff', { map: journalTex(), rough: 0.8 }), GX + 3.6, 0.655, -0.2, { rx: -90, rz: 8 })
    const papers = k.group(GX + 3.6, 0.66, -0.2)
    for (let i = 0; i < 3; i++) k.plane(0.4, 0.5, k.mat('#ffffff', { map: paperTex(i), rough: 0.9 }), (i - 1) * 0.18, 0.004 * i, (i % 2) * 0.06, { parent: papers, rx: -90, rz: (i - 1) * 16 })
    papers.visible = false
    const tray = k.group(GX - 3.9, 0.81, -2.9)
    k.cyl(0.22, 0.2, 0.02, k.mat('#c8c8c4', { rough: 0.25, metal: 0.85 }), 0, 0, 0, { parent: tray, seg: 20 })
    k.plane(0.18, 0.24, k.mat('#ffffff', { map: letterTex(), rough: 0.9 }), 0, 0.024, 0.0, { parent: tray, rx: -90, rz: -14 })
    k.ball(0.022, k.mat(RED, { rough: 0.6 }), 0.07, 0.03, 0.08, { parent: tray, scale: [1, 0.4, 1], seg: 8 })
    tray.visible = false

    // ── D. Абиссиния: бивак ──
    const ab = k.group()
    k.box(40, 0.05, 30, k.tex(plaster('#8a7458', { worn: 1, key: 'hs-earth' }), [3, 3], { rough: 1 }), AX, -0.05, -6, { parent: ab, cast: false })
    // амбы на горизонте
    const hills = k.mat('#2a2c34', { rough: 1 })
    for (const [hx, hw, hh] of [
      [AX - 22, 18, 7],
      [AX - 2, 14, 5],
      [AX + 18, 20, 8],
    ] as const)
      k.extrude(
        [
          [-hw / 2, 0],
          [hw / 2, 0],
          [hw / 2 - 3, hh],
          [-hw / 2 + 4, hh],
        ],
        4,
        hills,
        hx,
        0,
        -40,
        { parent: ab },
      )
    // шатёр
    const canvasM = k.mat('#e8dcc4', { rough: 1, side: THREE.DoubleSide })
    const tent = new THREE.Mesh(new THREE.ConeGeometry(2.0, 2.8, 8, 1, true), canvasM)
    tent.position.set(AX - 0.4, 1.4, -2.8)
    tent.castShadow = true
    ab.add(tent)
    k.box(0.9, 1.6, 0.02, k.mat('#2a2018', { rough: 1 }), AX - 0.4, 0, -1.04, { parent: ab, rx: -24 })
    // походный стол с картой и стул графа, ружья в козлах, костёр с камнями, акации
    const wood = k.mat('#6a5038', { rough: 0.8 })
    const TZ = 0.42
    k.box(1.0, 0.03, 0.62, wood, AX - 0.05, 0.62, TZ, { parent: ab })
    for (const s of [-1, 1]) {
      rod(k, [AX - 0.05 - 0.45, 0, TZ + s * 0.26], [AX - 0.05 + 0.45, 0.62, TZ - s * 0.26], 0.02, wood, ab, 5)
      rod(k, [AX - 0.05 + 0.45, 0, TZ + s * 0.26], [AX - 0.05 - 0.45, 0.62, TZ - s * 0.26], 0.02, wood, ab, 5)
    }
    k.plane(0.86, 0.56, k.mat('#ffffff', { map: mapTex(), rough: 0.9 }), AX - 0.05, 0.657, TZ, { parent: ab, rx: -90 })
    k.box(0.36, 0.04, 0.36, k.mat('#5a3a2a', { rough: 0.9 }), AX - 0.1, 0.42, -0.2, { parent: ab })
    for (const s of [-1, 1]) rod(k, [AX - 0.1 - 0.15 * s, 0, -0.35], [AX - 0.1 + 0.15 * s, 0.42, -0.05], 0.015, wood, ab, 5)
    k.box(0.7, 0.02, 0.5, k.mat('#8a4a3a', { rough: 1 }), AX + 0.62, 0.0, 0.15, { parent: ab, cast: false })
    const steel = k.mat('#4a4a48', { rough: 0.4, metal: 0.6 })
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2
      rod(k, [AX + 2.6 + Math.cos(a) * 0.35, 0, -2.2 + Math.sin(a) * 0.35], [AX + 2.6, 1.4, -2.2], 0.02, steel, ab, 5)
    }
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2
      k.ball(0.12, k.mat('#5a5048', { rough: 1 }), AX + 4.6 + Math.cos(a) * 0.5, 0.05, -3.4 + Math.sin(a) * 0.5, { parent: ab, scale: [1, 0.6, 1], seg: 6 })
    }
    for (const [x, z, s] of [
      [AX - 6.5, -5.5, 1.1],
      [AX + 7.5, -7.5, 1.3],
      [AX - 11, -12, 1.5],
      [AX + 13, -4, 1.0],
    ] as const)
      acacia(k, ab, x, z, s)
    // факелы на шестах
    const flames: THREE.Sprite[] = []
    const lights: THREE.PointLight[] = []
    for (const p of TORCH) {
      k.cyl(0.03, 0.04, 2.3, k.mat('#3a2a1e', { rough: 0.9 }), p[0], 0, p[2], { parent: ab, seg: 6 })
      k.cyl(0.07, 0.05, 0.22, k.mat('#2a2018', { rough: 1 }), p[0], 2.3, p[2], { parent: ab, seg: 8 })
      const fl = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDisc('#ffc060', 'torch'), color: '#ffb050', transparent: true, depthWrite: false, fog: false }))
      fl.position.set(p[0], 2.75, p[2])
      fl.scale.set(0.5, 0.8, 1)
      k.root.add(fl)
      flames.push(fl)
      const L = new THREE.PointLight('#ffa850', 0, 9, 1.5)
      L.position.set(p[0], 2.7, p[2] + 0.1)
      k.root.add(L)
      lights.push(L)
    }
    const fire = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDisc('#ff9a40', 'campfire'), color: '#ff9a40', transparent: true, depthWrite: false, fog: false }))
    fire.position.set(AX + 4.6, 0.35, -3.4)
    fire.scale.set(0.8, 0.9, 1)
    k.root.add(fire)
    k.bake(ab)

    people(k, views.hussar)
    // свет: днём солнце; вечером — люстра в гостиной и фонари; ночью — факелы и костёр бивака
    const chL = new THREE.PointLight('#ffd8a0', 0, 12, 1.2)
    chL.position.set(GX, GH - 1.2, -1.2)
    k.root.add(chL)
    const salonFill = new THREE.PointLight('#fff0dc', 0.9, 12, 1.2)
    salonFill.position.set(GX, 2.6, 1.0)
    k.root.add(salonFill)
    let night = false
    k.timed.push((time, lit) => {
      chL.intensity = lit ? 6.5 : 0
      salonFill.intensity = lit ? 1.4 : 1.0
      for (const l of lamps) (l.material as THREE.MeshStandardMaterial).emissiveIntensity = lit ? 1.4 : 0
      night = time === 'night'
      for (const f of flames) f.visible = night
      fire.visible = night
    })
    k.flagHooks.push((f) => {
      journal.visible = f.papers !== '1'
      papers.visible = f.papers === '1'
      tray.visible = f.letter === '1'
    })
    k.anim((t) => {
      // «Свет факелов бросал шатающиеся тени»
      lights.forEach((L, i) => {
        L.intensity = night ? 2.6 + Math.sin(t * 9 + i * 2) * 0.6 + Math.sin(t * 23 + i) * 0.35 : 0
        L.position.x = TORCH[i][0] + Math.sin(t * 5 + i) * 0.06
      })
      flames.forEach((f, i) => f.scale.set(0.45 + Math.sin(t * 11 + i) * 0.06, 0.8 + Math.sin(t * 7 + i * 3) * 0.12, 1))
      fire.scale.set(0.8 + Math.sin(t * 8) * 0.08, 0.9 + Math.sin(t * 13) * 0.12, 1)
    })
    cameraRig(k, times, { refDist: 30, refZ: 2, shadowCenter: [0, 1.5, 2], follow: true, followZ: 1 })
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(hussar3d.hotspots)) k.ball(0.03, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
  },
  views,
  hotspots: {
    journal: [GX + 3.62, 0.67, -0.2],
    map: [AX - 0.05, 0.67, 0.42],
    letter: [GX - 3.9, 0.84, -2.9],
  },
}
