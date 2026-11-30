// Театральная площадь у стены Малого театра (глава XXV «Разговор с голым инженером») — в объёме.
// «На Театральной площади великий комбинатор попал под лошадь. Совершенно неожиданно на него налетело робкое
// животное белого цвета и толкнуло его костистой грудью. Бендер упал, обливаясь потом. Было очень жарко. Белая
// лошадь громко просила извинения»; «Он вразвалку подошел к смущенному старику извозчику и треснул его кулаком по
// ватной спине. Старичок терпеливо перенес наказание. Прибежал милиционер»; «И, стоя у стены Малого театра, на том
// самом месте, где впоследствии был сооружен памятник великому русскому драматургу Островскому, Остап подписал
// протокол и дал небольшое интервью набежавшему Персицкому».
//
// Зритель стоит на площади (+Z) и смотрит на восток (−Z), на главный фасад Малого театра: охристая штукатурка, первый
// этаж — руст с арками (посередине три входа), над ним — лоджия на восемь ионических колонн, по сторонам — высокие
// окна с сандриками; на фризе — «МАЛЫЙ ТЕАТР», над входом — красное полотнище «ГОСУДАРСТВЕННЫЙ АКАДЕМИЧЕСКИЙ МАЛЫЙ
// ТЕАТР», у арок — афиши. Середина фасада у входа — то самое место (памятник Островскому поставят здесь в 1929 году).
// Слева, под прямым углом, — Большой театр: восьмиколонный портик лицом к Малому (к +X), над фронтоном — квадрига
// Аполлона. На площади — булыжник, тротуар вдоль театра, фонари, тумба с афишами, трамвайные пути у зрителя, сквер
// с липами за чугунной решёткой.
//
// Время: day (по умолчанию: шестой–седьмой час жаркого летнего дня, солнце за спиной у зрителя — на западе).
// Флаги:
//   ostap   = walk (идёт через площадь, останавливается полюбоваться театром) | fall (сидит на мостовой) | up (живо
//             поднялся) | izv (подходит вразвалку к извозчику) | hit (треснул по ватной спине) | shout («— Требую
//             протокола!») | wall (у стены Малого театра подписывает протокол) | talk (интервью Персицкому) | go
//             (горделиво двинулся в путь, налево вдоль театра);
//   cab     = come (пролётка с белой лошадью накатывает слева и встаёт там, где стоял Остап) | stop (стоит) | go (уехала);
//   horse   = sorry — лошадь кивает и ржёт («громко просила извинения»);
//   mil     = run (бежит к Остапу) | here (стоит у пролётки) | wall (у стены, пишет протокол) | go;
//   persick = run (набегает) | write (записывает в блокнот) | away (помчался далее);
//   crowd   = cab (зеваки вокруг пролётки) | wall (у стены театра); без флага — прохожие идут по своим делам.
// Эффекты: bump (лошадь толкнула), thump (кулак по спине), neigh (лошадь заржала), sweat (Остап «обливаясь потом»).
// Виды: square (вся площадь с Большим театром), wide, bolshoi, maly, afisha, mesto (место у стены, где
//   поставят памятник), zhara, cab, horse, fall, izv, hit, mil, shout, wall, protokol, persick, bloknot, crowd, go;
//   говорящий ostap — следует за куклой (живые виды).
// (Разработка: ?hotdbg — красные бусины на местах меток.)

import * as THREE from 'three'
import type { BeastLook } from '../../../src/stage3d/beast'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Doll, type Pose } from '../../../src/stage3d/doll'
import { type Flags, type Kit, type V3 } from '../../../src/stage3d/kit'
import { canvasTex, plaster, roofTin, signTex, softDisc, speckle, stains } from '../../../src/stage3d/textures'
import { IZV_STARIK, MASTEROVOY, MILITSIONER, NEPMAN_LETO, OSTAP_DANDY, PERSICK, PROHOZHIE } from './cast/ch25'
import { cab, rollCab } from './parts/cab'
import { arch, rep, tm, turnTo, wallX } from './parts/cutaway'
import { seatLegs } from './parts/luggage'
import { rect, rod, type P2 } from './parts/shapes'
import { fitText, SANS, SERIF, slabTex } from './parts/town'

const RED = '#c8321f'
const INK = '#1c1915'
const clamp01 = (x: number) => Math.min(1, Math.max(0, x))
const ease = (t: number) => 1 - Math.pow(1 - clamp01(t), 3)

// ───────────── размеры ─────────────

/** Тротуар (верх), плоскость фасада Малого театра, край тротуара. */
const WALK = 0.15
const MZ = -9.0
const SW = -6.4
/** Фасад: края по X, верх рустованного этажа, карниз, аттик; пролёт оси окон. */
const MX0 = -7.5
const MX1 = 31.5
const G1 = 5.4
const MH = 14.4
const BAY = 3.0
const BAYS = Array.from({ length: 13 }, (_, i) => MX0 + BAY / 2 + i * BAY)
/** Середина фасада (главный вход): лоджия на восемь колонн над тремя входами. */
const MC = 12.0
const LOG = { x0: 5.4, x1: 18.6, d: 1.5 }
/** Большой театр: передний ряд колонн портика (лицом к +X), колонны вдоль Z, стена фасада за портиком. */
const BX = -10.5
const BZ0 = -21.5
const BZ1 = -4.5
const BW = -14.6
/** Пролётка с белой лошадью: где встанет (начало координат пролётки), откуда накатывает. */
const CAB = { x: 2.6, z: 1.6, from: -26 }
/** Где Остапа толкнула лошадь: он стоит, любуясь театром. */
const HIT = { x: 6.05, z: 1.7 }
/** У стены Малого театра: Остап, милиционер с протоколом, Персицкий. */
const WALL = { x: 13.1, z: MZ + 0.5 }
/** Трамвайные пути у зрителя. */
const RAIL_Z = [9.6, 11.0]

const yAt = (z: number) => (z < SW ? WALK : 0)

// ───────────── фактуры ─────────────

/** Сухой булыжник жаркого дня: окатанные камни в пыли. Повтор — около 2 м. */
function cobbleTex(): THREE.CanvasTexture {
  return canvasTex('tea-cobble', 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#7a7062'
    ctx.fillRect(0, 0, w, h)
    const rows = 18
    const rh = h / rows
    for (let r = 0; r < rows; r++) {
      let x = -rnd() * 20
      while (x < w + 20) {
        const cw = 20 + rnd() * 16
        const k = 0.78 + rnd() * 0.4
        const cx = x + cw / 2
        const cy = r * rh + rh / 2 + (rnd() - 0.5) * 3
        const g = ctx.createRadialGradient(cx - cw * 0.15, cy - rh * 0.2, 1, cx, cy, cw * 0.62)
        g.addColorStop(0, `rgb(${Math.round(196 * k)},${Math.round(184 * k)},${Math.round(164 * k)})`)
        g.addColorStop(1, `rgb(${Math.round(110 * k)},${Math.round(102 * k)},${Math.round(90 * k)})`)
        ctx.fillStyle = g
        ctx.beginPath()
        ctx.ellipse(cx, cy, cw / 2 - 1.5, rh / 2 - 1.2, (rnd() - 0.5) * 0.3, 0, Math.PI * 2)
        ctx.fill()
        x += cw + 1 + rnd() * 2
      }
    }
    stains(ctx, w, h, rnd, 14, 0.16, 0.5)
    speckle(ctx, w, h, rnd, 5000, 0.12)
  })
}

/** Руст первого этажа: охра, глубокие горизонтальные швы. Повтор — 3 м × 1,8 м. */
function rustTex(): THREE.CanvasTexture {
  return canvasTex('tea-rust', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#cfb27a'
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 10, 0.14, 0.45)
    const rows = 4
    for (let r = 0; r < rows; r++) {
      const y = (r * h) / rows
      ctx.fillStyle = 'rgba(70,52,30,0.55)'
      ctx.fillRect(0, y, w, 5)
      ctx.fillStyle = 'rgba(255,246,222,0.35)'
      ctx.fillRect(0, y + 5, w, 3)
    }
    speckle(ctx, w, h, rnd, 2200, 0.08)
  })
}

/** Афиша Малого театра. */
function afishaTex(key: string, lines: { t: string; size: number; color?: string; font?: string; italic?: boolean }[], bg = '#e8dcc0', head = RED): THREE.CanvasTexture {
  return canvasTex('tea-afisha-' + key, 256, 384, (ctx, w, h, rnd) => {
    ctx.fillStyle = bg
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = head
    ctx.fillRect(0, 0, w, 56)
    let y = 28
    for (const [i, l] of lines.entries()) {
      fitText(ctx, l.t, w / 2, y, l.size, w - 24, { color: l.color ?? (i === 0 ? '#efe2c0' : INK), font: l.font ?? (i === 0 ? SANS : SERIF), italic: l.italic })
      y += i === 0 ? 70 : l.size * 1.45
    }
    stains(ctx, w, h, rnd, 6, 0.14, 0.3)
    speckle(ctx, w, h, rnd, 900, 0.06)
  })
}

/** Протокол: лист с печатным заголовком и строками от руки, внизу — росчерк. */
function protokolTex(): THREE.CanvasTexture {
  return canvasTex('tea-protokol', 256, 320, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#f2ecdc'
    ctx.fillRect(0, 0, w, h)
    fitText(ctx, 'ПРОТОКОЛ', w / 2, 30, 26, w - 40, { color: INK, font: SERIF })
    fitText(ctx, '№ ........', w / 2, 56, 14, w - 40, { color: '#3a3028', font: SERIF, weight: 400 })
    ctx.strokeStyle = 'rgba(40,50,90,0.85)'
    ctx.lineWidth = 1.6
    for (let i = 0; i < 9; i++) {
      const y = 86 + i * 20
      ctx.beginPath()
      ctx.moveTo(22, y)
      let x = 22
      while (x < w - 24 - rnd() * (i === 8 ? 90 : 20)) {
        x += 4 + rnd() * 5
        ctx.lineTo(x, y - Math.abs(Math.sin(x * 0.7)) * (3 + rnd() * 3))
      }
      ctx.stroke()
    }
    // росчерк потерпевшего
    ctx.lineWidth = 2.4
    ctx.beginPath()
    ctx.moveTo(120, 286)
    ctx.bezierCurveTo(150, 250, 170, 300, 196, 270)
    ctx.bezierCurveTo(210, 258, 226, 292, 240, 280)
    ctx.stroke()
    stains(ctx, w, h, rnd, 3, 0.08, 0.3)
  })
}

/** Блокнот репортёра: линованная страничка, наспех записанное. */
function bloknotTex(): THREE.CanvasTexture {
  return canvasTex('tea-bloknot', 192, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#ece6d4'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = 'rgba(90,120,160,0.4)'
    ctx.lineWidth = 1
    for (let y = 30; y < h; y += 22) {
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.lineTo(w, y)
      ctx.stroke()
    }
    ctx.strokeStyle = 'rgba(200,60,50,0.5)'
    ctx.beginPath()
    ctx.moveTo(24, 0)
    ctx.lineTo(24, h)
    ctx.stroke()
    fitText(ctx, 'Театр. пл. — под лошадь.', w / 2 + 8, 22, 16, w - 40, { color: '#2a2a3a', font: SERIF, italic: true, weight: 400 })
    fitText(ctx, 'Бендер Остап', w / 2 + 8, 66, 22, w - 40, { color: '#2a2a3a', font: SERIF, italic: true })
    ctx.strokeStyle = 'rgba(40,40,60,0.8)'
    ctx.lineWidth = 1.4
    for (let i = 0; i < 4; i++) {
      const y = 96 + i * 22
      ctx.beginPath()
      ctx.moveTo(32, y)
      let x = 32
      while (x < w - 20 - rnd() * 50) {
        x += 3 + rnd() * 5
        ctx.lineTo(x, y - Math.abs(Math.sin(x)) * 4)
      }
      ctx.stroke()
    }
  })
}

/** Окна верхнего этажа Большого театра (бок, обращённый к площади): ряды окон с наличниками. */
function flankTex(): THREE.CanvasTexture {
  return canvasTex('tea-flank', 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#d8ceb8'
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 14, 0.12, 0.45)
    const cols = 6
    const cw = w / cols
    for (let f = 0; f < 3; f++) {
      const y0 = 40 + f * 150
      for (let c = 0; c < cols; c++) {
        const x = c * cw
        ctx.fillStyle = 'rgba(250,246,234,0.9)'
        ctx.fillRect(x + cw * 0.22, y0 - 10, cw * 0.56, 108)
        ctx.fillStyle = '#353a3c'
        ctx.fillRect(x + cw * 0.28, y0, cw * 0.44, 90)
        ctx.fillStyle = 'rgba(250,246,234,0.9)'
        ctx.fillRect(x + cw * 0.49, y0, cw * 0.02, 90)
      }
      ctx.fillStyle = 'rgba(255,250,240,0.6)'
      ctx.fillRect(0, y0 + 112, w, 8)
    }
    speckle(ctx, w, h, rnd, 3000, 0.08)
  })
}

/** Небо жаркого дня — задник над крышами. */
function skyTex(): THREE.CanvasTexture {
  return canvasTex('tea-sky', 256, 256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h)
    g.addColorStop(0, '#a6b6c0')
    g.addColorStop(0.65, '#e0d8c2')
    g.addColorStop(1, '#f2e6c8')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
  })
}

// ───────────── материалы ─────────────

interface Mats {
  ochre: THREE.Material
  rust: THREE.Material
  white: THREE.Material
  cream: THREE.Material
  dark: THREE.Material
  glass: THREE.Material
  iron: THREE.Material
  wood: THREE.Material
  bronze: THREE.Material
  roof: THREE.Material
  curb: THREE.Material
}

function mats(k: Kit): Mats {
  return {
    ochre: tm(k, rep(plaster('#d6b47a', { worn: 0.45, key: 'tea-ochre' }), 1 / 4), { rough: 0.92 }),
    rust: tm(k, rep(rustTex(), 1 / 3, 1 / 1.8), { rough: 0.92 }),
    white: k.mat('#ece6d6', { rough: 0.8 }),
    cream: tm(k, rep(plaster('#e2d8c2', { worn: 0.4, key: 'tea-cream' }), 1 / 5), { rough: 0.9 }),
    dark: k.mat('#221e1a', { rough: 1 }),
    glass: k.mat('#3a4246', { rough: 0.12, metal: 0.4 }),
    iron: k.mat('#2a2826', { rough: 0.45, metal: 0.55 }),
    wood: k.mat('#5a3e28', { rough: 0.6 }),
    bronze: k.mat('#4a3e2a', { rough: 0.4, metal: 0.6 }),
    roof: k.texN(roofTin('#56604e'), 6, 2, { rough: 0.7, metal: 0.3 }),
    curb: k.mat('#9a9284', { rough: 0.9 }),
  }
}

// ───────────── Малый театр ─────────────

/** Ионическая колонна: база, ствол, капитель с волютами. y — низ, h — до верха капители. */
function ionic(k: Kit, parent: THREE.Object3D, x: number, y: number, z: number, h: number, r: number, m: THREE.Material): void {
  k.box(r * 2.6, r * 0.5, r * 2.6, m, x, y, z, { parent })
  k.cyl(r * 1.1, r * 1.25, r * 0.35, m, x, y + r * 0.5, z, { parent, seg: 14 })
  k.cyl(r * 0.86, r, h - r * 1.6, m, x, y + r * 0.85, z, { parent, seg: 14 })
  k.box(r * 2.5, r * 0.32, r * 2.0, m, x, y + h - r * 0.75, z, { parent })
  for (const s of [-1, 1]) k.cyl(r * 0.34, r * 0.34, r * 2.0, m, x + s * r * 1.05, y + h - r * 0.95, z - r, { parent, rx: 90, seg: 10 })
  k.box(r * 2.7, r * 0.22, r * 2.7, m, x, y + h - r * 0.22, z, { parent })
}

interface Maly {
  /** Красное полотнище над входом — колышется. */
  banner: THREE.Mesh
}

function maly(k: Kit, M: Mats): Maly {
  const g = k.group()
  // ── первый этаж: руст, арки (по сторонам — окна, посередине — три входа) ──
  const ground: P2[][] = []
  for (const x of BAYS) {
    const door = Math.abs(x - MC) < BAY * 1.2
    ground.push(door ? arch(x - 0.95, WALK, 1.9, 3.9) : arch(x - 0.8, 1.0, 1.6, 2.9))
  }
  wallX(k, MX0, MX1, MZ, 1.0, 0, G1, M.rust, ground, g)
  // глубина проёмов: тёмные ниши, рамы окон, двери
  for (const x of BAYS) {
    const door = Math.abs(x - MC) < BAY * 1.2
    if (door) {
      k.box(1.9, 3.9, 0.1, M.dark, x, WALK, MZ - 0.95, { parent: g, cast: false })
      // двустворчатые двери с полукруглой фрамугой
      for (const s of [-1, 1]) k.box(0.86, 2.7, 0.08, M.wood, x + s * 0.45, WALK, MZ - 0.62, { parent: g })
      k.box(1.9, 0.08, 0.1, M.wood, x, WALK + 2.72, MZ - 0.62, { parent: g })
      k.box(1.5, 0.9, 0.04, M.glass, x, WALK + 2.82, MZ - 0.66, { parent: g, cast: false })
    } else {
      k.box(1.6, 2.9, 0.06, M.glass, x, 1.0, MZ - 0.62, { parent: g, cast: false })
      k.box(0.07, 2.4, 0.08, M.white, x, 1.0, MZ - 0.58, { parent: g })
      k.box(1.6, 0.07, 0.08, M.white, x, 2.4, MZ - 0.58, { parent: g })
      k.box(1.9, 0.1, 0.32, M.white, x, 0.92, MZ + 0.12, { parent: g })
    }
  }
  // цоколь, тяга над рустом
  k.box(MX1 - MX0 + 0.2, 0.55, 0.14, k.mat('#8e826c', { rough: 0.9 }), (MX0 + MX1) / 2, 0, MZ + 0.06, { parent: g })
  k.box(MX1 - MX0 + 0.3, 0.32, 0.36, M.white, (MX0 + MX1) / 2, G1 - 0.05, MZ + 0.17, { parent: g })
  // ── второй этаж: высокие окна с сандриками; посередине — лоджия ──
  const upper: P2[][] = []
  for (const x of BAYS) upper.push(rect(x - 0.68, G1 + 1.25, 1.36, 3.1))
  wallX(k, MX0, MX1, MZ, 1.0, G1, MH, M.ochre, upper, g)
  for (const x of BAYS) {
    const inLog = x > LOG.x0 && x < LOG.x1
    k.box(1.36, 3.1, 0.06, M.glass, x, G1 + 1.25, MZ - 0.6, { parent: g, cast: false })
    k.box(0.08, 3.1, 0.08, M.white, x, G1 + 1.25, MZ - 0.55, { parent: g })
    k.box(1.36, 0.08, 0.08, M.white, x, G1 + 3.35, MZ - 0.55, { parent: g })
    if (inLog) continue
    // наличник, подоконник, сандрик-карниз
    for (const s of [-1, 1]) k.box(0.14, 3.3, 0.12, M.white, x + s * 0.75, G1 + 1.15, MZ + 0.06, { parent: g })
    k.box(1.7, 0.12, 0.26, M.white, x, G1 + 1.1, MZ + 0.12, { parent: g })
    k.box(1.8, 0.18, 0.3, M.white, x, G1 + 4.5, MZ + 0.14, { parent: g })
    // пилястры между окнами
    k.box(0.5, MH - G1 - 1.0, 0.16, M.white, x + BAY / 2, G1 + 0.27, MZ + 0.07, { parent: g })
  }
  // лоджия: плита-балкон на консолях, балюстрада, восемь колонн, антаблемент
  const logW = LOG.x1 - LOG.x0
  k.box(logW, 0.3, LOG.d, M.white, MC, G1 + 0.27, MZ + LOG.d / 2, { parent: g })
  for (let i = 0; i <= 8; i++) k.box(0.3, 0.42, 0.5, M.white, LOG.x0 + 0.3 + i * ((logW - 0.6) / 8), G1 - 0.2, MZ + 0.25, { parent: g })
  for (let i = 0; i < 44; i++) k.cyl(0.05, 0.065, 0.7, M.white, LOG.x0 + 0.2 + i * ((logW - 0.4) / 43), G1 + 0.57, MZ + LOG.d - 0.12, { parent: g, seg: 7 })
  k.box(logW, 0.1, 0.22, M.white, MC, G1 + 1.27, MZ + LOG.d - 0.12, { parent: g })
  const colH = MH - 1.4 - (G1 + 0.57)
  for (let i = 0; i < 8; i++) ionic(k, g, LOG.x0 + 0.7 + i * ((logW - 1.4) / 7), G1 + 0.57, MZ + LOG.d - 0.55, colH, 0.34, M.white)
  k.box(logW + 0.2, 1.4, LOG.d + 0.1, M.white, MC, MH - 1.4, MZ + LOG.d / 2 - 0.02, { parent: g })
  k.box(logW + 0.9, 0.45, LOG.d + 0.6, M.white, MC, MH, MZ + LOG.d / 2 + 0.12, { parent: g })
  // карниз, аттик, крыша
  k.box(MX1 - MX0 + 0.6, 0.45, 1.1, M.white, (MX0 + MX1) / 2, MH, MZ + 0.15, { parent: g })
  k.box(MX1 - MX0, 1.1, 0.5, M.ochre, (MX0 + MX1) / 2, MH + 0.45, MZ - 0.1, { parent: g })
  k.box(MX1 - MX0 + 0.2, 0.18, 0.62, M.white, (MX0 + MX1) / 2, MH + 1.55, MZ - 0.1, { parent: g })
  const rf = k.box(MX1 - MX0, 0.2, 9, M.roof, (MX0 + MX1) / 2, MH + 1.6, MZ - 5.2, { parent: g })
  rf.rotation.x = 0.12
  // корпус за фасадом
  k.box(MX1 - MX0, MH, 14, k.mat('#c0a676', { rough: 0.95 }), (MX0 + MX1) / 2, 0, MZ - 8.0, { parent: g, cast: false })
  k.bake(g)

  // надпись на фризе лоджии и красное полотнище над входом
  const frieze = signTex('tea-frieze', 9, 0.9, [{ text: 'МАЛЫЙ ТЕАТР', size: 0.6, color: '#3a2e22', ls: 0.3, serif: true }], { bg: '#ece6d6', worn: 0.15 })
  k.plane(9.6, 0.96, k.mat('#ffffff', { map: frieze, rough: 0.7 }), MC, MH - 0.7, MZ + LOG.d + 0.075)
  const flagT = signTex('tea-banner', 10, 1.0, [{ text: 'ГОСУДАРСТВЕННЫЙ АКАДЕМИЧЕСКИЙ МАЛЫЙ ТЕАТР', size: 0.4, color: '#f2e6c8', ls: 0.12 }], { bg: '#b02a1c', worn: 0.15 })
  const banner = k.plane(10.6, 1.06, k.mat('#ffffff', { map: flagT, rough: 0.9, side: THREE.DoubleSide }), MC, G1 - 0.75, MZ + LOG.d + 0.2)
  // афиши между арками и щиты у входа
  const af = [
    afishaTex('yarovaya', [
      { t: 'МАЛЫЙ ТЕАТР', size: 30 },
      { t: 'СЕГОДНЯ', size: 26, color: RED, font: SANS },
      { t: '«ЛЮБОВЬ', size: 40 },
      { t: 'ЯРОВАЯ»', size: 40 },
      { t: 'пьеса К. Тренева', size: 22, italic: true },
      { t: 'нач. в 8 ч. веч.', size: 20, italic: true },
    ]),
    afishaTex('ostrovsky', [
      { t: 'МАЛЫЙ ТЕАТР', size: 30 },
      { t: 'А. Н. ОСТРОВСКИЙ', size: 30 },
      { t: '«ГРОЗА»', size: 46 },
      { t: 'драма в 5 действ.', size: 22, italic: true },
      { t: 'билеты в кассе', size: 20, italic: true },
    ], '#e2d6b6', '#2a3a4e'),
  ]
  const afG = k.group()
  for (const [i, x] of [MC - BAY * 2, MC + BAY * 2, MC - BAY * 4, MC + BAY * 4].entries()) {
    k.box(1.42, 2.06, 0.05, M.wood, x, 0.95, MZ + 0.03, { parent: afG })
    k.plane(1.3, 1.95, k.mat('#ffffff', { map: af[i % 2], rough: 0.85 }), x, 0.95 + 1.03, MZ + 0.062, { parent: afG })
  }
  k.bake(afG)
  return { banner }
}

// ───────────── Большой театр ─────────────

/** Конь квадриги — гладкая бронза: туловище, шея, голова, ноги (передние подняты). */
function bronzeHorse(k: Kit, parent: THREE.Object3D, x: number, y: number, z: number, m: THREE.Material, rear: number): void {
  const h = k.group(x, y, z, { parent })
  k.ball(0.5, m, 0, 1.25, 0, { parent: h, scale: [1.5, 0.75, 0.62] })
  const neck = k.cyl(0.18, 0.3, 0.9, m, 0.55, 1.35, 0, { parent: h, seg: 8 })
  neck.rotation.z = -0.6 - rear * 0.2
  k.ball(0.2, m, 1.05, 2.05 + rear * 0.15, 0, { parent: h, scale: [1.6, 0.8, 0.7] })
  for (const s of [-1, 1]) {
    k.cyl(0.06, 0.09, 1.05, m, -0.5, 0.0, s * 0.18, { parent: h, seg: 6 })
    const f = k.cyl(0.06, 0.09, 1.0, m, 0.5, 0.35 + rear * 0.3, s * 0.18, { parent: h, seg: 6 })
    f.rotation.z = -0.5 - rear * 0.7
  }
  k.cyl(0.04, 0.12, 0.7, m, -0.85, 0.75, 0, { parent: h, rz: 30, seg: 6 })
}

function bolshoi(k: Kit, M: Mats): void {
  const g = k.group()
  // корпус: бок к площади (+Z) — окна в три яруса; фасад за портиком (x = BW) лицом к +X
  const body = { x0: -46, x1: BW, z0: -34, z1: -1.5, h: 22 }
  const flank = k.texN(flankTex(), 4, 1, { rough: 0.92 })
  k.box(body.x1 - body.x0, body.h, body.z1 - body.z0, M.cream, (body.x0 + body.x1) / 2, 0, (body.z0 + body.z1) / 2, { parent: g })
  k.plane(body.x1 - body.x0 - 2, 15, flank, (body.x0 + body.x1) / 2, 2.0 + 7.5, body.z1 + 0.012, { parent: g })
  k.box(body.x1 - body.x0 + 0.8, 0.8, body.z1 - body.z0 + 0.8, M.white, (body.x0 + body.x1) / 2, body.h, (body.z0 + body.z1) / 2, { parent: g })
  // стилобат портика со ступенями к площади (+X)
  const podH = 1.4
  k.box(BX + 1.2 - BW + 0.2, podH, BZ1 - BZ0 + 3.0, M.white, (BW - 0.2 + BX + 1.2) / 2, 0, (BZ0 + BZ1) / 2, { parent: g })
  for (let i = 0; i < 5; i++) k.box(0.4, podH - i * 0.28, BZ1 - BZ0 + 3.0, M.white, BX + 1.4 + i * 0.4, 0, (BZ0 + BZ1) / 2, { parent: g })
  // восемь колонн, антаблемент, фронтон
  const colH = 12.6
  for (let i = 0; i < 8; i++) {
    const z = BZ0 + i * ((BZ1 - BZ0) / 7)
    k.box(1.7, 0.4, 1.7, M.white, BX, podH, z, { parent: g })
    k.cyl(0.62, 0.72, colH - 1.0, M.white, BX, podH + 0.4, z, { parent: g, seg: 16 })
    k.box(1.6, 0.6, 1.6, M.white, BX, podH + colH - 0.6, z, { parent: g })
  }
  const top = podH + colH
  k.box(BX - BW + 1.6, 1.6, BZ1 - BZ0 + 2.4, M.white, (BX + BW) / 2 + 0.2, top, (BZ0 + BZ1) / 2, { parent: g })
  const ped = k.extrude(
    [
      [BZ0 - 1.2, 0],
      [BZ1 + 1.2, 0],
      [(BZ0 + BZ1) / 2, 3.4],
    ].map(([zz, yy]) => [zz, yy] as P2),
    BX - BW + 0.6,
    M.white,
    BW,
    top + 1.6,
    0,
    { parent: g, ry: -90 },
  )
  void ped
  // аттик за фронтоном и квадрига Аполлона
  k.box(2.4, 4.0, BZ1 - BZ0 - 2, M.cream, BW + 0.8, top + 1.6, (BZ0 + BZ1) / 2, { parent: g })
  const q = k.group(BW + 1.6, top + 5.6, (BZ0 + BZ1) / 2, { parent: g })
  k.box(3.2, 0.6, 4.2, M.white, -0.8, 0, 0, { parent: q })
  for (let i = 0; i < 4; i++) bronzeHorse(k, q, 0.2, 0.6, -1.5 + i, M.bronze, i === 1 || i === 2 ? 0.6 : 1)
  k.box(1.0, 1.0, 1.4, M.bronze, -1.4, 0.6, 0, { parent: q })
  k.cyl(0.16, 0.26, 1.3, M.bronze, -1.6, 1.6, 0, { parent: q, seg: 8 })
  k.ball(0.18, M.bronze, -1.6, 3.05, 0, { parent: q })
  k.cyl(0.03, 0.03, 1.4, M.bronze, -1.4, 2.6, 0.32, { parent: q, rz: -40, seg: 5 })
  // крыша
  k.box(body.x1 - body.x0 + 0.4, 0.2, body.z1 - body.z0 + 0.4, M.roof, (body.x0 + body.x1) / 2, body.h + 0.8, (body.z0 + body.z1) / 2, { parent: g })
  k.bake(g)
}

// ───────────── площадь ─────────────

function square(k: Kit, M: Mats): void {
  const g = k.group()
  // мостовая, тротуар вдоль театра, бордюр; трамвайные пути у зрителя
  k.box(100, 0.06, 36, k.texN(cobbleTex(), 50, 18, { rough: 0.95 }), 6, -0.06, SW + 16, { parent: g, cast: false })
  const walk = k.texN(slabTex(), 40 / 2, (SW - MZ) / 2, { rough: 0.95 })
  k.box(MX1 - MX0 + 6, WALK, SW - MZ, walk, (MX0 + MX1) / 2, 0, (MZ + SW) / 2, { parent: g, cast: false })
  k.box(MX1 - MX0 + 6, WALK + 0.03, 0.18, M.curb, (MX0 + MX1) / 2, -0.03, SW + 0.09, { parent: g })
  const railM = k.mat('#8a867e', { rough: 0.3, metal: 0.85 })
  for (const z of RAIL_Z) for (const dz of [-0.75, 0.75]) k.box(100, 0.03, 0.07, railM, 6, 0.0, z + dz * 0.5, { parent: g, cast: false })
  // фонари на чугунных столбах вдоль тротуара
  for (const x of [MC - 13.6, MC + 9.0]) {
    k.cyl(0.08, 0.13, 5.2, M.iron, x, WALK, SW - 0.4, { parent: g, seg: 8 })
    k.box(1.1, 0.06, 0.06, M.iron, x, WALK + 5.0, SW - 0.4, { parent: g })
    for (const s of [-1, 1]) k.lathe([[0.001, 0], [0.2, 0], [0.07, 0.24], [0.001, 0.28]], M.iron, x + s * 0.5, WALK + 4.72, SW - 0.4, { parent: g })
  }
  // тумба с афишами на углу
  const tx = MC + 15.2
  k.cyl(0.6, 0.6, 2.6, k.mat('#d8ccb0', { rough: 0.9 }), tx, WALK, SW - 0.8, { parent: g, seg: 16 })
  k.cyl(0.0, 0.72, 0.5, k.mat('#4a6a52', { rough: 0.6, metal: 0.2 }), tx, WALK + 2.6, SW - 0.8, { parent: g, seg: 16 })
  const tumba = afishaTex('tumba', [
    { t: 'КИНО', size: 34 },
    { t: '«ПОСЛЕДНИЙ', size: 30 },
    { t: 'ИЗВОЗЧИК', size: 30 },
    { t: 'БЕРЛИНА»', size: 30 },
    { t: 'ежедневно', size: 22, italic: true },
  ])
  k.plane(0.9, 1.35, k.mat('#ffffff', { map: tumba, rough: 0.9 }), tx, WALK + 1.4, SW - 0.8 + 0.61, { parent: g })
  // сквер перед Большим театром: чугунная решётка, липы
  const fz = 4.8
  for (let x = -26; x <= -12.5; x += 0.24) k.box(0.025, 1.1, 0.025, M.iron, x, 0, fz, { parent: g, cast: false })
  for (const y of [0.2, 1.0]) k.box(13.6, 0.035, 0.035, M.iron, -19.25, y, fz, { parent: g, cast: false })
  const lawn = k.mat('#5a6a40', { rough: 1 })
  k.box(14, 0.08, 9, lawn, -19.2, 0, fz - 4.6, { parent: g, cast: false })
  const trunk = k.mat('#3a2e24', { rough: 1 })
  const leaf = k.mat('#56663e', { rough: 1 })
  for (const [x, z] of [
    [-23.5, 2.2],
    [-17.4, 1.6],
    [-14.0, 3.0],
  ] as const) {
    k.cyl(0.17, 0.25, 3.6, trunk, x, 0, z, { parent: g, seg: 7 })
    k.ball(2.4, leaf, x, 5.0, z, { parent: g, seg: 10, scale: [1, 0.85, 1] })
    k.ball(1.6, leaf, x + 0.9, 6.3, z + 0.4, { parent: g, seg: 8 })
  }
  // задник неба за театрами
  k.plane(220, 70, k.glow('#ffffff', 1, skyTex()), 6, 30, -70, { parent: g })
  k.bake(g)
}

// ───────────── люди ─────────────

type Spot = { x: number; z: number; turn: number; pose?: Pose; path?: P2[]; speed?: number; delay?: number; legs?: number }
const STAND: Pose = { sit: false, lean: 0, twist: 0, bow: 0, head: [0, 0, 0], armL: ARMS.down, armR: ARMS.down }
const at = (x: number, z: number, turn: number, pose: Pose = {}, more: Partial<Spot> = {}): Spot => ({ x, z, turn, pose, ...more })

/** Где стоит Остап у пролётки — чуть позади козел, со стороны зрителя. */
const IZV_AT = { x: CAB.x - 0.2, z: CAB.z + 0.95 }
const OSTAP_AT: Record<string, Spot> = {
  walk: at(HIT.x, HIT.z, 196, { head: [0, -14, 0], armL: ARMS.back, armR: ARMS.back }, { path: [[1.6, 5.6], [4.4, 3.4]], speed: 1.3 }),
  fall: at(HIT.x + 0.9, HIT.z + 0.35, 60, { sit: true, seat: 0.1, bow: -22, lean: 6, armL: [-50, 24, 10, 0], armR: [-40, 30, 20, 0], head: [-10, -16, 0] }, { legs: 74 }),
  up: at(HIT.x + 0.9, HIT.z + 0.35, -70, { bow: 4, armL: [30, -20, 70, -40], armR: [20, 10, 60, -20], head: [0, 6, 0] }),
  izv: at(IZV_AT.x, IZV_AT.z, 136, { armL: ARMS.back, armR: [20, 10, 30, 0], head: [0, -10, 0] }, { path: [[HIT.x + 0.9, HIT.z + 0.35], [HIT.x + 0.4, CAB.z + 1.7], [IZV_AT.x + 1.0, IZV_AT.z + 0.35]], speed: 0.8 }),
  hit: at(IZV_AT.x, IZV_AT.z, 132, { armL: ARMS.back, armR: [110, 30, 30, 0], twist: 14, head: [0, -16, 0] }),
  shout: at(IZV_AT.x + 0.9, IZV_AT.z + 0.75, 60, { bow: -8, armL: [30, -20, 80, -40], armR: [150, 18, 30, 0], head: [10, -14, 0] }),
  wall: at(WALL.x, WALL.z, 49, { armL: ARMS.back, armR: [56, -12, 52, -30], head: [0, 18, 0] }),
  talk: at(WALL.x, WALL.z, -72, { bow: -4, armL: [30, -20, 80, -40], armR: [80, -10, 50, -20], head: [-10, -6, 0] }),
  go: at(MX0 + 1.0, SW - 0.95, -90, { bow: -6, armL: ARMS.back, armR: ARMS.back, head: [0, -10, 0] }, { path: [[WALL.x, WALL.z], [WALL.x - 1.2, SW - 0.95]], speed: 1.05 }),
}
const MIL_AT: Record<string, Spot> = {
  run: at(IZV_AT.x + 2.2, IZV_AT.z + 1.2, -110, { armL: ARMS.down, armR: [40, -10, 60, -20] }, { path: [[18, 9.6], [9.0, 5.2]], speed: 3.0 }),
  here: at(IZV_AT.x + 2.2, IZV_AT.z + 1.2, -120, { armL: ARMS.back, armR: ARMS.back, head: [0, 6, 0] }),
  wall: at(WALL.x + 0.72, WALL.z + 0.62, -131, { bow: 10, armL: [50, -4, 70, -40], armR: [44, 14, 60, -40], head: [0, 20, 0] }),
  go: at(MX1 + 3, SW + 1.2, 90, {}, { path: [[WALL.x + 0.72, WALL.z + 0.62], [WALL.x + 2, SW + 1.2]], speed: 1.2 }),
}
const PER_AT: Record<string, Spot> = {
  run: at(WALL.x - 1.05, WALL.z + 0.35, 108, { armL: [60, -10, 70, -30], armR: [50, 10, 60, -20], head: [0, 6, 0] }, { path: [[18.5, -3.0], [12.4, -6.2]], speed: 3.2 }),
  write: at(WALL.x - 1.05, WALL.z + 0.35, 108, { bow: 10, armL: [62, -14, 70, -40], armR: [56, 10, 76, -40], head: [0, 26, 0] }),
  away: at(-24, SW + 2.2, -90, { bow: 14, armL: [50, -10, 60, -20], armR: [40, 10, 60, -20] }, { path: [[WALL.x - 1.05, WALL.z + 0.35], [WALL.x - 3, SW + 2.2]], speed: 3.4 }),
}
/** Зеваки: вокруг пролётки, у стены театра; без флага — прохожие. */
const CROWD: Record<string, [number, number][]> = {
  cab: [
    [HIT.x + 2.5, HIT.z - 1.1],
    [HIT.x + 1.1, HIT.z - 2.1],
    [CAB.x + 0.6, CAB.z - 1.7],
    [HIT.x + 3.0, HIT.z + 1.0],
  ],
  wall: [
    [WALL.x - 2.4, SW + 0.9],
    [WALL.x - 1.6, SW + 2.2],
    [WALL.x + 2.1, SW + 1.9],
    [WALL.x + 2.9, SW + 0.6],
  ],
}
const WANDER: [P2, P2][] = [
  [
    [-4, SW - 1.1],
    [24, SW - 1.1],
  ],
  [
    [26, SW - 1.9],
    [-6, SW - 1.9],
  ],
  [
    [20, 14.0],
    [-10, 14.0],
  ],
  [
    [-8, 16.0],
    [22, 16.0],
  ],
]

/** Белая лошадь: «робкое животное белого цвета»; «толкнуло его костистой грудью» — худая, рёбра проступают. */
export const WHITE_HORSE: BeastLook = { kind: 'horse', coat: '#e6e1d4', mane: '#cfc8b6', ribs: 0.75 }

function people(k: Kit, P: { views: Record<string, View3D>; maly: Maly }): void {
  const ostap = doll(k, OSTAP_DANDY, HIT.x, HIT.z, { ...STAND })
  k.talker('ostap', ostap)
  ostap.root.visible = false
  // пролётка с белой лошадью и старик извозчик на козлах (с кнутом)
  const C = cab(k, CAB.from, CAB.z, 0, { horse: WHITE_HORSE, duga: '#5a3a2a' })
  const izv = doll(k, IZV_STARIK, C.box[0], C.box[2], { sit: true, seat: C.boxY, turn: 90, armL: [40, -6, 50, -10], armR: [40, -6, 50, -10], head: [0, 6, 0] }, { parent: C.root })
  seatLegs(izv, 60)
  izv.life = 0.6
  rod(k, [0, -0.05, 0], [0, 0.3, 1.1], 0.009, k.mat('#2a2018', { rough: 0.6 }), izv.armR.c, 4)
  // милиционер — с кожаной папкой и протоколом
  const mil = doll(k, MILITSIONER, 18, 9.6, { ...STAND })
  mil.root.visible = false
  // папка с протоколом — перед грудью, листом вверх (видна, когда пишут у стены)
  const folder = k.group(0.0, 0.12, 0.3, { parent: mil.torso })
  k.box(0.34, 0.012, 0.26, k.mat('#3a2a1e', { rough: 0.6 }), 0, 0, 0, { parent: folder })
  k.plane(0.3, 0.23, k.mat('#ffffff', { map: protokolTex(), rough: 0.9 }), 0, 0.014, 0, { parent: folder, rx: -90, rz: 90 })
  folder.visible = false
  // карандаш Остапа — подписать протокол
  const ostapPen = k.group(0, -0.05, 0.03, { parent: ostap.armR.c })
  rod(k, [0, 0, 0], [0, -0.02, 0.14], 0.005, k.mat('#5a6a8a', { rough: 0.5 }), ostapPen, 4)
  ostapPen.visible = false
  rod(k, [0, -0.04, 0.02], [0, 0.1, 0.09], 0.005, k.mat('#5a6a8a', { rough: 0.5 }), mil.armR.c, 4)
  // Персицкий: блокнот и карандаш
  const per = doll(k, PERSICK, 26, 3, { ...STAND })
  per.root.visible = false
  const pad = k.group(0.02, 0.1, 0.27, { parent: per.torso })
  k.box(0.15, 0.01, 0.2, k.mat('#2e3a4a', { rough: 0.7 }), 0, 0, 0, { parent: pad })
  k.plane(0.14, 0.19, k.mat('#ffffff', { map: bloknotTex(), rough: 0.9 }), 0, 0.012, 0, { parent: pad, rx: -90 })
  rod(k, [0, -0.04, 0.02], [0, 0.08, 0.08], 0.004, k.mat('#c8a040', { rough: 0.6 }), per.armR.c, 4)
  // зеваки
  const crowdLooks = [PROHOZHIE[0], PROHOZHIE[1], NEPMAN_LETO, MASTEROVOY]
  const crowd = crowdLooks.map((look, i) => doll(k, look, WANDER[i][0][0], WANDER[i][0][1], { ...STAND, turn: 90 }))

  // ── маршруты: покадровый обход точек ──
  type Route = { pts: P2[]; i: number; speed: number; delay: number; issued: boolean; done: () => void }
  const routes = new Map<Doll, Route>()
  const route = (d: Doll, pts: P2[], speed: number, delay: number, done: () => void) => routes.set(d, { pts, i: 0, speed, delay, issued: false, done })
  const S = new Map<Doll, string>()
  const go = (d: Doll, table: Record<string, Spot>, key: string | undefined, instant: boolean) => {
    const k2 = key && table[key] ? key : ''
    if ((S.get(d) ?? '?') === k2) return
    S.set(d, k2)
    routes.delete(d)
    const sp = k2 ? table[k2] : null
    if (!sp) {
      d.root.visible = false
      return
    }
    d.root.visible = true
    d.root.rotation.set(0, 0, 0)
    const pose = { ...STAND, ...(sp.pose ?? {}) }
    seatLegs(d, sp.legs ?? 0)
    const arrive = () => void d.pose({ ...pose, turn: sp.turn }, 0.45)
    if (sp.path && !instant) {
      const p0 = sp.path[0]
      const p1 = sp.path[1] ?? [sp.x, sp.z]
      const t0 = turnTo(p0[0], p0[1], p1[0], p1[1])
      d.place(p0[0], p0[1], t0).set({ ...STAND, turn: t0 })
      route(d, [...sp.path.slice(1), [sp.x, sp.z]], sp.speed ?? 1.2, sp.delay ?? 0, arrive)
    } else d.place(sp.x, sp.z, sp.turn).set({ ...pose, turn: sp.turn })
  }
  let crowdKey = '?'
  const placeCrowd = (key: string, instant: boolean) => {
    if (key === crowdKey) return
    crowdKey = key
    const tab = CROWD[key]
    crowd.forEach((d, i) => {
      routes.delete(d)
      d.root.visible = true
      if (!tab) {
        const [a, b] = WANDER[i]
        d.place(a[0] + i * 2.5, a[1], turnTo(a[0], a[1], b[0], b[1])).set({ ...STAND })
        return
      }
      const [x, z] = tab[i]
      const look = key === 'cab' ? [HIT.x, HIT.z] : [WALL.x, WALL.z]
      const turn = turnTo(x, z, look[0], look[1])
      const pose: Pose = { ...STAND, turn, head: [0, 4, 0], armL: i % 2 ? ARMS.back : ARMS.down, armR: i === 1 ? [40, -10, 70, -30] : ARMS.down }
      if (instant) d.place(x, z, turn).set(pose)
      else {
        d.set({ ...STAND, turn: turnTo(d.root.position.x, d.root.position.z, x, z) })
        route(d, [[x, z]], 1.5 + i * 0.15, i * 0.25, () => void d.pose(pose, 0.4))
      }
    })
  }

  // ── флаги ──
  let first = true
  let cabMode = ''
  let cabT = 0
  let cabX = CAB.from
  let sorry = false
  k.flagHooks.push((f: Flags) => {
    const instant = first
    if (Object.keys(f).length) first = false
    go(ostap, OSTAP_AT, f.ostap, instant)
    go(mil, MIL_AT, f.mil, instant)
    go(per, PER_AT, f.persick, instant)
    placeCrowd(f.crowd ?? '', instant)
    folder.visible = f.mil === 'wall'
    ostapPen.visible = f.ostap === 'wall'
    const cm = f.cab ?? ''
    if (cm !== cabMode) {
      cabMode = cm
      cabT = instant || cm === 'stop' ? 99 : 0
    }
    C.root.visible = cm === 'come' || cm === 'stop' || cm === 'go'
    sorry = f.horse === 'sorry'
  })

  // ── эффекты ──
  let clock = 0
  let bumpAt = -10
  let thumpAt = -10
  let neighAt = -10
  let sweatAt = -10
  k.fx('bump', 0.8, (p) => {
    if (p < 0.05) bumpAt = clock
  })
  k.fx('thump', 0.7, (p) => {
    if (p < 0.05) thumpAt = clock
  })
  k.fx('neigh', 1.6, (p) => {
    if (p < 0.05) neighAt = clock
  })
  k.fx('sweat', 2.4, (p) => {
    if (p < 0.05) sweatAt = clock
  })
  // капли пота — блики вокруг головы Остапа
  const sweat: THREE.Sprite[] = []
  for (let i = 0; i < 7; i++) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDisc('#fffaf0'), transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }))
    s.scale.set(0.05, 0.07, 1)
    ostap.head.add(s)
    sweat.push(s)
  }

  // ── покадрово ──
  const hp = new THREE.Vector3()
  k.anim((t, dt) => {
    clock = t
    // маршруты
    for (const [d, r] of routes) {
      if (r.delay > 0) {
        r.delay -= dt
        continue
      }
      const [x, z] = r.pts[r.i]
      if (!r.issued) {
        r.issued = true
        void d.walkTo(x, z, r.speed)
        continue
      }
      if (Math.hypot(x - d.root.position.x, z - d.root.position.z) < 0.03) {
        r.i++
        if (r.i >= r.pts.length) {
          routes.delete(d)
          r.done()
          continue
        }
        void d.walkTo(r.pts[r.i][0], r.pts[r.i][1], r.speed)
      }
    }
    // прохожие ходят по своим делам
    if (!CROWD[crowdKey])
      crowd.forEach((d, i) => {
        if (routes.has(d)) return
        const [a, b] = WANDER[i]
        const toB = Math.hypot(d.root.position.x - a[0], d.root.position.z - a[1]) < Math.hypot(d.root.position.x - b[0], d.root.position.z - b[1])
        const p = toB ? b : a
        route(d, [p], 0.85 + i * 0.08, 0.5 + i * 0.3, () => undefined)
      })
    // кто на тротуаре — тот выше мостовой
    for (const d of [ostap, mil, per, ...crowd]) if (d.root.visible && d.root.parent === k.root) d.root.position.y = yAt(d.root.position.z)
    // пролётка: накатывает и встаёт; уезжает
    const walkCab = cabMode === 'come' && cabT < 3.2
    if (cabMode === 'come' || cabMode === 'stop') {
      cabT += dt
      cabX = CAB.from + (CAB.x - CAB.from) * ease(cabT / 3.2)
    } else if (cabMode === 'go') {
      cabT += dt
      cabX = CAB.x + Math.min(40, cabT * cabT * 0.5)
    }
    C.root.position.set(cabX, 0, CAB.z)
    rollCab(C, cabX - CAB.from, walkCab || cabMode === 'go' ? 1 : 0)
    // толчок: Остапа качнуло; кулак по ватной спине; извозчик вжимает голову
    const bg = t - bumpAt
    if (bg >= 0 && bg < 0.8 && S.get(ostap) === 'walk') ostap.v.lean = Math.sin(clamp01(bg / 0.8) * Math.PI) * -14
    const th = t - thumpAt
    if (th >= 0 && th < 0.7) {
      const s = Math.sin(clamp01(th / 0.35) * Math.PI)
      ostap.v.armR0 = 110 - s * 50
      izv.v.bow = 6 + s * 18
      izv.root.position.y = -s * 0.03
    } else if (S.get(ostap) === 'hit' || (S.get(ostap) && ['shout', 'wall', 'talk', 'go'].includes(S.get(ostap)!))) {
      // «Старичок терпеливо перенес наказание»: так и сидит понурясь
      izv.v.bow = 14
      izv.v.headX = 18
    }
    // лошадь просит извинения: кивает, вскидывает голову
    const H = C.horse
    const ng = t - neighAt
    if (ng >= 0 && ng < 1.6) {
      H.head.rotation.z = -0.35 * Math.sin(clamp01(ng / 1.6) * Math.PI * 3)
      H.head.rotation.y = Math.sin(ng * 9) * 0.06
    } else if (sorry) H.head.rotation.z = 0.12 + Math.sin(t * 2.1) * 0.1
    // пот: капли сбегают со лба
    const sw = t - sweatAt
    sweat.forEach((s, i) => {
      const q = (sw * 0.8 + i / sweat.length) % 1
      const on = sw >= 0 && sw < 2.4
      ;(s.material as THREE.SpriteMaterial).opacity = on ? 0.85 * Math.sin(q * Math.PI) : 0
      s.position.set(Math.sin(i * 2.4) * 0.11, 0.1 - q * 0.16, 0.06 + Math.cos(i * 2.4) * 0.05)
    })
    // Остап: в разговоре жестикулирует; на мостовой — утирает пот
    const ok = S.get(ostap)
    if (ok === 'talk') {
      ostap.v.armR0 = 76 + Math.sin(t * 2.4) * 20
      ostap.v.headY = -10 + Math.sin(t * 0.9) * 14
    }
    if (ok === 'shout') ostap.v.armR1 = 18 + Math.sin(t * 5) * 6
    // Персицкий строчит; милиционер пишет протокол
    if (S.get(per) === 'write') per.v.armR2 = 76 + Math.sin(t * 9) * 8
    if (S.get(mil) === 'wall') mil.v.armR2 = 60 + Math.sin(t * 6) * 8
    // красное полотнище колышется на горячем ветерке
    P.maly.banner.rotation.x = Math.sin(t * 0.9) * 0.05
    // кадр говорящего — за Остапом
    if (ostap.root.visible) {
      ostap.head.getWorldPosition(hp)
      let a = ostap.v.turn ?? 0
      while (a > 180) a -= 360
      while (a < -180) a += 360
      const v = P.views.ostap
      const low = ok === 'fall'
      v.at = [hp.x, hp.y - (low ? 0.2 : 0.35), hp.z]
      v.w = low ? 2.4 : 2.6
      v.h = low ? 2.0 : 2.2
      v.yaw = Math.max(-40, Math.min(40, a * 0.45))
      v.pitch = low ? 14 : 6
    }
  })
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  // шестой–седьмой час жаркого летнего дня: солнце на западе, за спиной у зрителя; марево
  day: {
    sky: ['#a2b4be', '#dcd6c2', '#f2e4c2'],
    sun: { dir: [0.42, 0.58, 0.7], color: '#fff0d0', power: 3.6 },
    hemi: { sky: '#f0e8d4', ground: '#7a6a52', power: 1.3 },
    fog: { color: '#eadfc6', density: 0.0055 },
    exposure: 1.16,
    sat: 0.44,
    clouds: { color: '#fffaf0', opacity: 0.3 },
    ink: '#20160e',
    paper: '#f4e4c2',
    vignette: 0.42,
  },
}

// ───────────── виды ─────────────

const views: Record<string, View3D> = {
  square: { at: [1.0, 10.0, -9.0], w: 29, h: 23, yaw: 16, pitch: 4 },
  wide: { at: [7.0, 2.6, -1.0], w: 19, h: 11, pitch: 8 },
  bolshoi: { at: [BX - 1.0, 11.0, (BZ0 + BZ1) / 2], w: 16, h: 25, yaw: 52, pitch: 2 },
  maly: { at: [MC, 7.6, MZ], w: 27, h: 18, pitch: 4 },
  afisha: { at: [MC - BAY * 2, 2.0, MZ + 0.1], w: 2.6, h: 2.4, pitch: 2 },
  mesto: { at: [MC + 0.6, 3.0, MZ + 1.5], w: 8.0, h: 6.4, yaw: -8, pitch: 4 },
  zhara: { at: [MC - 2.0, 6.0, -6.0], w: 22, h: 14, yaw: 6, pitch: -8 },
  cab: { at: [CAB.x + 2.0, 1.5, CAB.z + 0.4], w: 10, h: 5.4, yaw: 10, pitch: 6 },
  horse: { at: [HIT.x - 0.5, 1.45, HIT.z], w: 3.0, h: 2.3, yaw: 34, pitch: 4 },
  fall: { at: [HIT.x + 0.4, 0.75, HIT.z + 0.25], w: 3.4, h: 2.4, yaw: 14, pitch: 14 },
  izv: { at: [CAB.x + 0.3, 2.1, CAB.z], w: 2.5, h: 2.1, yaw: -46, pitch: 2 },
  hit: { at: [IZV_AT.x + 0.2, 1.65, IZV_AT.z - 0.4], w: 3.2, h: 2.5, yaw: -16, pitch: 4 },
  mil: { at: [IZV_AT.x + 2.6, 1.3, IZV_AT.z + 1.0], w: 8.0, h: 4.4, yaw: 6, pitch: 6 },
  shout: { at: [IZV_AT.x + 1.9, 1.55, IZV_AT.z + 0.9], w: 3.6, h: 2.6, yaw: -10, pitch: 4 },
  wall: { at: [WALL.x + 0.35, 1.35, WALL.z + 0.4], w: 3.4, h: 2.6, pitch: 4 },
  protokol: { at: [WALL.x + 0.5, 1.2, WALL.z + 0.42], w: 0.8, h: 0.65, yaw: -35, pitch: 66 },
  persick: { at: [WALL.x - 0.75, 1.45, WALL.z + 0.3], w: 2.6, h: 2.1, yaw: 32, pitch: 4 },
  bloknot: { at: [WALL.x - 0.78, 1.2, WALL.z + 0.4], w: 0.6, h: 0.5, yaw: 24, pitch: 64 },
  crowd: { at: [HIT.x + 0.5, 1.4, HIT.z + 1.6], w: 7.5, h: 4.4, yaw: 8, pitch: 8 },
  go: { at: [WALL.x - 6.0, 1.6, SW - 0.6], w: 12, h: 6.2, yaw: -6, pitch: 5 },
  // говорящий — пересчитывается каждый кадр
  ostap: { at: [HIT.x, 1.5, HIT.z], w: 2.6, h: 2.2, pitch: 6 },
}

export const teatralnaya3d: Scene3D = {
  id: 'teatralnaya',
  title: 'Театральная площадь',
  fov: 30,
  shadow: { center: [8, 1, -2], size: 16 },
  cast: [OSTAP_DANDY, IZV_STARIK, MILITSIONER, PERSICK, PROHOZHIE[0], PROHOZHIE[1], NEPMAN_LETO, MASTEROVOY],
  beasts: [WHITE_HORSE],
  defaultTime: 'day',
  times,
  liveViews: true,
  build(k) {
    const M = mats(k)
    const m = maly(k, M)
    bolshoi(k, M)
    square(k, M)
    people(k, { views, maly: m })
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(teatralnaya3d.hotspots)) k.ball(0.05, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
    // подсветка площади спереди (отражённый свет мостовой и домов той стороны)
    const fill = new THREE.PointLight('#fff0d8', 2.2, 60, 1.0)
    fill.position.set(8, 7, 16)
    k.root.add(fill)
  },
  views,
  hotspots: {
    horse: [HIT.x - 0.1, 1.5, HIT.z],
    afisha: [MC - BAY * 2, 2.1, MZ + 0.1],
    mesto: [WALL.x - 0.2, 2.4, MZ + 0.05],
    protokol: [WALL.x + 0.5, 1.2, WALL.z + 0.42],
    bloknot: [WALL.x - 0.78, 1.2, WALL.z + 0.38],
  },
}

export type { V3 }
