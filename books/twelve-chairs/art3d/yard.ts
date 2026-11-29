// У дома отца Федора — в объёме (глава III «Зерцало грешного»).
// Одна декорация, три места — далеко друг от друга по оси X; зритель всюду смотрит из +Z в −Z.
//
//  A. Переулок у дома Востриковых (сумерки 1927 года; ночь — для объявлений). Отец Федор «всю дорогу до своей
//     квартиры прошел, рассеянно глядя по сторонам и смущенно улыбаясь»; «чуть было не угодил под
//     уисполкомовский автомобиль Гос. № 1» — машина вылетает из проулка прямо на батюшку (номер виден в лоб)
//     и круто сворачивает вдоль домов; «Выбравшись из фиолетового тумана, напущенного адской машиной…
//     проделал остаток пути фривольным полугалопом». Рядом — кооператив «Плуг и молот», уисполком, телеграфные
//     столбы, в конце проулка — церковь Фрола и Лавра. Ночью батюшка «налепил объявления на всех телеграфных столбах
//     и поблизости советских учреждений» — листки арифметической бумаги, химический карандаш, «Дешево и вкусно».
//  B. Задний двор, «общий с двором отца Федора» (день, воспоминание): мыло «долго потом мокло и разлагалось
//     в сенях»; крольчатники, конура собаки Нерки, выгребная яма, задняя дверь кооператива, веревка со шкурками.
//  C. Сон: «Терзаемый видением больших заводских барабанов, наматывающих толстые восковые канаты».
//
// Флаги сценария:
//   fyodor  = walk | cross | dodge | fog | gallop | glue (в переулке) · yard | count | shock (во дворе) · dream
//   car     = go — автомобиль один раз проносится из проулка мимо батюшки вдоль домов и остаётся за кадром
//   fog     = 1 — фиолетовый туман стоит на перекрёстке
//   ads     = 1 — объявления на столбах и у уисполкома
//   soap    = 1 — мыло в сенях;  mat = soap — матушка плачет над ним
//   nerka   = 1 | run — собака у конуры / сбегает в ворота (без флага — пустая конура, цепь на земле)
//   rabbits = six | many | pit | dead — полдюжины / «неимоверное количество» / у ямы / мор
//   skins   = 1 — шкурки на веревке
//   coop    = closed — задняя дверь кооператива на замке, «ПЕРЕУЧЕТ» (без флага — открыта)
//   barrel  = roll | dump — работники прилавка катят бочку гнилой капусты / свалили в яму
//   factory = 1 — сон о свечном заводе
// Эффекты: fx car — гудок и выхлоп; fx fog — свежий клуб фиолетового тумана.

import * as THREE from 'three'
import type { Scene3D, TimePreset } from '../../../src/stage3d/diorama'
import { ARMS, doll, dollMaterial, type DollLook, type Pose } from '../../../src/stage3d/doll'
import { PAT } from '../../../src/stage3d/doll-parts'
import { fence, roof, tree, wall, windowUnit, wire, type Kit, type V3 } from '../../../src/stage3d/kit'
import { Clay, polygonize, type P3 } from '../../../src/stage3d/sculpt'
import { canvasTex, mud, planks, plaster, prng, roofTin, shade, signTex, softDisc, speckle, stains } from '../../../src/stage3d/textures'
import { marbleTex, rod, taper } from './parts/shapes'
import { COOP_WORKERS, FYODOR, FYODOR_STREET, MATUSHKA } from './cast'

type P2 = [number, number]

const D2R = Math.PI / 180
const INK = '#1c1915'
const PAPER = '#efe6d0'
const OCHRE = '#d7a03a'
const RED = '#c8321f'
/** «Фиолетовый туман, напущенный адской машиной». */
const VIOLET = '#9c62e6'
/** Когда в переулке горят окна и фонарь. */
const LIT = ['dusk', 'night']

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))
const smooth = (a: number, b: number, x: number) => {
  const t = clamp((x - a) / (b - a), 0, 1)
  return t * t * (3 - 2 * t)
}
const lerp = (a: number, b: number, t: number) => a + (b - a) * t

/** Номер очередной затеи: асинхронная цепочка движений жива, пока её номер — последний. */
class Cue {
  n = 0
  next(): number {
    return ++this.n
  }
  live(id: number): boolean {
    return id === this.n
  }
}

// ───────────── A. переулок: фасады — в плоскости z = 0, мостки, дорога; зритель — за дорогой ─────────────

const WALK_Z0 = 0.15
const WALK_Z1 = 1.85
const WALK_H = 0.1
/** Середина мостков — по ней идёт батюшка. */
const SIDE_Z = 1.0
/** Колея автомобиля. */
const CAR_Z = 5.35
/** Где батюшка стоит на дороге, когда мимо проносится автомобиль: у устья проулка. */
const CROSS: P2 = [-8.3, 3.0]
/** Ось проулка между соседским домом и кооперативом — оттуда вылетает автомобиль. */
const SIDE_X = -10.3
/** Перед калиткой Востриковых. */
const GATE: P2 = [1.72, 0.95]
const UIK = { x0: -33.4, w: 11.2 }
const NEIGH = { x0: -20.6, w: 6.8 }
const COOP = { x0: -6.4, w: 7.4 }
const GATE_A = { x0: 1.1, w: 3.4 }
const HOUSE = { x0: 4.6, w: 9.2 }
const POLES = [-35.5, -21.4, -12.4, 1.05, 14.3]
const POLE_Z = 2.05
/** Столб, на который ночью батюшка клеит объявление. */
const GLUE_POLE = -21.4
const POLE_H = 8.1
const CAR_V = 9.5

// ───────────── B. двор: задние стены — в плоскости z = 0, двор — к зрителю ─────────────

const YH = { x0: 30, w: 9.6 }
const SENI = { x0: 33.1, x1: 37.7, d: 3.0, h: 2.45, floor: 0.36 }
const YC = { x0: 43.2, w: 7.6 }
const COOP_DOOR = 46.9
/** Проезд на улицу — калитка в воротах между домом и кооперативом. */
const WICKET_X = 40.3
const PIT: P2 = [49.8, 5.8]
const PIT_W = 1.7
const PIT_D = 1.4
const KENNEL: P2 = [54.4, 3.3]
const KENNEL_RY = -38
const LINE_A: P2 = [31.2, 10.3]
const LINE_B: P2 = [39.4, 11.3]
const FY_YARD: P2 = [41.2, 9.0]
const MAT_FROM: P2 = [33.7, 3.95]
const MAT_TO: P2 = [36.8, 3.95]
const BARREL_FROM: P2 = [46.9, 1.3]
const BARREL_TO: P2 = [48.95, 4.72]

// ───────────── C. сон ─────────────

const XC = 215

/** Шофёр «уисполкомовского автомобиля»: кожаная куртка, картуз, очки-консервы. */
const CHAUFFEUR: DollLook = {
  id: 'chauffeur',
  h: 1.72,
  skin: '#d6b090',
  face: { age: 0.3, cheeks: 0.2 },
  hair: { color: '#2a2018', style: 'crop' },
  brows: '#2a2018',
  stache: { color: '#2a2018', style: 'brush', size: 0.9 },
  eyes: { iris: '#4a4a44' },
  outfit: { top: 'jacket', coat: '#1d1b19', shiny: true, shirt: '#3c3833', buttons: '#7a6a48', legs: '#24211e', boots: '#141210', bootH: 0.34 },
  hat: { type: 'cap', color: '#1b1917', band: '#121010' },
}

// ───────────── фактуры ─────────────

/** Кирпич кооператива — тот же, что на Старопанской площади. */
function brickTex(): THREE.CanvasTexture {
  return canvasTex('yd-brick', 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#8d8270'
    ctx.fillRect(0, 0, w, h)
    const rows = 16
    const bh = h / rows
    const bw = w / 4
    for (let r = 0; r < rows; r++) {
      const off = r % 2 ? bw / 2 : 0
      for (let x = -off; x < w; x += bw) {
        ctx.fillStyle = shade('#8a4630', 0.7 + rnd() * 0.45)
        ctx.fillRect(x + 3, r * bh + 3, bw - 5, bh - 5)
      }
    }
    stains(ctx, w, h, rnd, 16, 0.3, 0.3)
    speckle(ctx, w, h, rnd, 5000, 0.14)
  })
}

/** Бревенчатый сруб: круглые бока брёвен, пакля в пазах, трещины. */
function logTex(): THREE.CanvasTexture {
  return canvasTex('yd-logs', 512, 512, (ctx, w, h, rnd) => {
    const n = 8
    const st = h / n
    const base = '#6f5338'
    for (let i = 0; i < n; i++) {
      const y = i * st
      const k = 0.82 + rnd() * 0.3
      const g = ctx.createLinearGradient(0, y, 0, y + st)
      g.addColorStop(0, shade(base, 0.5 * k))
      g.addColorStop(0.16, shade(base, 0.95 * k))
      g.addColorStop(0.45, shade(base, 1.2 * k))
      g.addColorStop(0.82, shade(base, 0.8 * k))
      g.addColorStop(1, shade(base, 0.36 * k))
      ctx.fillStyle = g
      ctx.fillRect(0, y, w, st)
      for (let j = 0; j < 22; j++) {
        ctx.strokeStyle = `rgba(${rnd() < 0.5 ? '28,18,10' : '255,236,200'},${0.05 + rnd() * 0.1})`
        ctx.lineWidth = 0.6 + rnd() * 1.2
        const yy = y + st * (0.15 + rnd() * 0.7)
        ctx.beginPath()
        ctx.moveTo(0, yy)
        ctx.bezierCurveTo(w * 0.3, yy + (rnd() - 0.5) * 5, w * 0.7, yy + (rnd() - 0.5) * 5, w, yy + (rnd() - 0.5) * 3)
        ctx.stroke()
      }
      ctx.strokeStyle = 'rgba(20,12,6,0.45)'
      ctx.lineWidth = 1.2
      for (let j = 0; j < 3; j++) {
        const x0 = rnd() * w
        const yy = y + st * (0.3 + rnd() * 0.4)
        ctx.beginPath()
        ctx.moveTo(x0, yy)
        ctx.lineTo(x0 + 30 + rnd() * 80, yy + (rnd() - 0.5) * 4)
        ctx.stroke()
      }
      ctx.fillStyle = 'rgba(178,150,104,0.55)'
      for (let x = 0; x < w; x += 5) if (rnd() < 0.55) ctx.fillRect(x, y + st - 4 + rnd() * 2, 3 + rnd() * 7, 2)
    }
    stains(ctx, w, h, rnd, 10, 0.25, 0.3)
    speckle(ctx, w, h, rnd, 3000, 0.12)
  })
}

/** Утоптанная земля двора: солома, травинки, камешки. */
function earthTex(): THREE.CanvasTexture {
  return canvasTex('yd-earth', 1024, 1024, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#7b6a51'
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 70, 0.24, 0.45)
    for (let i = 0; i < 1500; i++) {
      const x = rnd() * w
      const y = rnd() * h
      const a = rnd() * Math.PI
      const l = 6 + rnd() * 16
      ctx.strokeStyle = `rgba(${Math.round(200 + rnd() * 40)},${Math.round(170 + rnd() * 40)},${Math.round(100 + rnd() * 30)},${0.22 + rnd() * 0.3})`
      ctx.lineWidth = 1 + rnd()
      ctx.beginPath()
      ctx.moveTo(x, y)
      ctx.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l)
      ctx.stroke()
    }
    for (let i = 0; i < 2400; i++) {
      const x = rnd() * w
      const y = rnd() * h
      const l = 3 + rnd() * 8
      ctx.strokeStyle = rnd() < 0.5 ? 'rgba(96,104,60,0.5)' : 'rgba(60,66,38,0.45)'
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.moveTo(x, y)
      ctx.lineTo(x + (rnd() - 0.5) * 4, y - l)
      ctx.stroke()
    }
    for (let i = 0; i < 500; i++) {
      ctx.fillStyle = `rgba(${Math.round(150 + rnd() * 60)},${Math.round(140 + rnd() * 50)},${Math.round(120 + rnd() * 40)},0.6)`
      ctx.beginPath()
      ctx.ellipse(rnd() * w, rnd() * h, 1.5 + rnd() * 3, 1 + rnd() * 2, rnd() * 3, 0, Math.PI * 2)
      ctx.fill()
    }
    speckle(ctx, w, h, rnd, 16000, 0.18, 3)
  })
}

/**
 * Объявление: «химическим карандашом на аккуратно нарезанных листках арифметической бумаги»;
 * «Объявление начиналось словами: „Дешево и вкусно“» — о «вкусных домашних обедах, приготовляемых
 * исключительно на свежем коровьем масле». Клетка тетради, красные поля, фиолетовые строки, пятна клейстера.
 */
function adTex(): THREE.CanvasTexture {
  return canvasTex('yd-ad', 360, 480, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#efecdf'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = 'rgba(80,104,140,0.34)'
    ctx.lineWidth = 1
    for (let x = 6; x < w; x += 15) {
      ctx.beginPath()
      ctx.moveTo(x, 0)
      ctx.lineTo(x, h)
      ctx.stroke()
    }
    for (let y = 6; y < h; y += 15) {
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.lineTo(w, y)
      ctx.stroke()
    }
    ctx.strokeStyle = 'rgba(200,50,31,0.65)'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.moveTo(w - 30, 0)
    ctx.lineTo(w - 30, h)
    ctx.stroke()
    // пятна клейстера
    for (let i = 0; i < 5; i++) {
      const x = rnd() * w
      const y = rnd() * h
      const r = 30 + rnd() * 60
      const g = ctx.createRadialGradient(x, y, 0, x, y, r)
      g.addColorStop(0, 'rgba(214,202,168,0.35)')
      g.addColorStop(1, 'rgba(214,202,168,0)')
      ctx.fillStyle = g
      ctx.fillRect(x - r, y - r, r * 2, r * 2)
    }
    const lines: [string, number, number][] = [
      ['Дешево', 94, 96],
      ['и вкусно!', 94, 190],
      ['Домашние обеды', 36, 268],
      ['исключительно', 36, 316],
      ['на свежем', 36, 362],
      ['коровьем масле', 36, 408],
    ]
    ctx.textBaseline = 'alphabetic'
    for (const [text, px, y] of lines) {
      ctx.save()
      ctx.translate(22 + rnd() * 6, y + (rnd() - 0.5) * 4)
      ctx.rotate((rnd() - 0.6) * 0.06)
      ctx.font = `italic ${px > 60 ? 700 : 600} ${px}px 'Old Standard TT', Georgia, serif`
      const tw = ctx.measureText(text).width
      const k = Math.min(1, (w - 70) / tw)
      ctx.scale(k, 1)
      // химический карандаш чуть расплылся от клейстера
      ctx.fillStyle = 'rgba(122,70,190,0.35)'
      ctx.fillText(text, 1.5, 1.5)
      ctx.fillStyle = '#4f2a8c'
      ctx.fillText(text, 0, 0)
      ctx.restore()
    }
    stains(ctx, w, h, rnd, 6, 0.12, 0.6)
  })
}

/** Эмблема кооператива: плуг и молот накрест. */
function emblemTex(): THREE.CanvasTexture {
  return canvasTex('yd-emblem', 256, 256, (ctx, w, h) => {
    ctx.fillStyle = INK
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = OCHRE
    ctx.lineWidth = 9
    ctx.beginPath()
    ctx.arc(128, 128, 112, 0, Math.PI * 2)
    ctx.stroke()
    ctx.fillStyle = PAPER
    ctx.strokeStyle = PAPER
    ctx.lineCap = 'round'
    // молот
    ctx.save()
    ctx.translate(128, 136)
    ctx.rotate(-0.72)
    ctx.fillRect(-7, -22, 14, 104)
    ctx.fillRect(-34, -52, 68, 32)
    ctx.restore()
    // плуг: грядиль, ручки, лемех
    ctx.save()
    ctx.translate(128, 136)
    ctx.rotate(0.72)
    ctx.lineWidth = 12
    ctx.beginPath()
    ctx.moveTo(0, 74)
    ctx.lineTo(0, -40)
    ctx.moveTo(0, -40)
    ctx.lineTo(-24, -80)
    ctx.moveTo(0, -40)
    ctx.lineTo(24, -80)
    ctx.stroke()
    ctx.beginPath()
    ctx.moveTo(-8, 44)
    ctx.quadraticCurveTo(-48, 66, -40, 96)
    ctx.lineTo(10, 80)
    ctx.closePath()
    ctx.fill()
    ctx.restore()
  })
}

/** Проволочная сетка крольчатника (прозрачная). */
function meshTex(): THREE.CanvasTexture {
  return canvasTex('yd-mesh', 128, 128, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h)
    ctx.strokeStyle = 'rgba(58,60,58,0.95)'
    ctx.lineWidth = 2.2
    for (let i = 0; i <= w; i += 16) {
      ctx.beginPath()
      ctx.moveTo(i, 0)
      ctx.lineTo(i, h)
      ctx.stroke()
      ctx.beginPath()
      ctx.moveTo(0, i)
      ctx.lineTo(w, i)
      ctx.stroke()
    }
  })
}

/** Восковой канат: витки наискось. */
function ropeTex(): THREE.CanvasTexture {
  return canvasTex('yd-rope', 128, 64, (ctx, w, h) => {
    ctx.fillStyle = '#f0deb0'
    ctx.fillRect(0, 0, w, h)
    ctx.lineWidth = 7
    for (let x = -h; x < w + h; x += 16) {
      ctx.strokeStyle = 'rgba(150,104,48,0.4)'
      ctx.beginPath()
      ctx.moveTo(x, 0)
      ctx.lineTo(x + h, h)
      ctx.stroke()
      ctx.strokeStyle = 'rgba(255,248,226,0.5)'
      ctx.lineWidth = 3
      ctx.beginPath()
      ctx.moveTo(x + 6, 0)
      ctx.lineTo(x + 6 + h, h)
      ctx.stroke()
      ctx.lineWidth = 7
    }
  })
}

/** Канат, намотанный на барабан: ряды витков. */
function coilTex(): THREE.CanvasTexture {
  return canvasTex('yd-coil', 128, 256, (ctx, w, h) => {
    const rows = 12
    const rh = h / rows
    for (let r = 0; r < rows; r++) {
      const y = r * rh
      const g = ctx.createLinearGradient(0, y, 0, y + rh)
      g.addColorStop(0, '#7a5426')
      g.addColorStop(0.2, '#e2c98e')
      g.addColorStop(0.55, '#f6e6bc')
      g.addColorStop(0.9, '#a8783c')
      g.addColorStop(1, '#5a3a18')
      ctx.fillStyle = g
      ctx.fillRect(0, y, w, rh)
      ctx.strokeStyle = 'rgba(120,80,30,0.35)'
      ctx.lineWidth = 3
      for (let x = -rh; x < w + rh; x += 10) {
        ctx.beginPath()
        ctx.moveTo(x, y)
        ctx.lineTo(x + rh, y + rh)
        ctx.stroke()
      }
    }
  })
}

/** Сотовая решётка радиатора. */
function grilleTex(): THREE.CanvasTexture {
  return canvasTex('yd-grille', 128, 160, (ctx, w, h) => {
    ctx.fillStyle = '#16140f'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = 'rgba(206,190,140,0.55)'
    ctx.lineWidth = 1.4
    for (let y = 0; y < h; y += 7) {
      for (let x = (y / 7) % 2 ? 4 : 0; x < w; x += 8) {
        ctx.beginPath()
        ctx.arc(x, y, 3, 0, Math.PI * 2)
        ctx.stroke()
      }
    }
  })
}

/** Мех шкурки (подкрашивается цветом материала). */
function furTex(): THREE.CanvasTexture {
  return canvasTex('yd-fur', 128, 128, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#f2ede2'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 900; i++) {
      const x = rnd() * w
      const y = rnd() * h
      ctx.strokeStyle = rnd() < 0.5 ? 'rgba(90,80,70,0.22)' : 'rgba(255,255,255,0.35)'
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.moveTo(x, y)
      ctx.lineTo(x + (rnd() - 0.5) * 3, y + 4 + rnd() * 6)
      ctx.stroke()
    }
    const g = ctx.createLinearGradient(0, 0, w, 0)
    g.addColorStop(0, 'rgba(60,50,40,0.25)')
    g.addColorStop(0.5, 'rgba(60,50,40,0)')
    g.addColorStop(1, 'rgba(60,50,40,0.25)')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
  })
}

/** Раскрытый «животноводческий журнал»: колонки строк и гравюра с кроликом. */
function journalTex(): THREE.CanvasTexture {
  return canvasTex('yd-journal', 256, 160, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#e8e0c8'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = 'rgba(40,30,20,0.55)'
    ctx.fillRect(14, 12, 100, 9)
    for (const x0 of [14, 142]) {
      for (let y = 30; y < h - 10; y += 7) {
        if (x0 === 142 && y > 40 && y < 104) continue
        ctx.fillStyle = `rgba(40,30,20,${0.28 + rnd() * 0.2})`
        ctx.fillRect(x0, y, 96 - rnd() * 20, 3)
      }
    }
    // кролик на гравюре
    ctx.fillStyle = 'rgba(40,30,20,0.7)'
    ctx.beginPath()
    ctx.ellipse(192, 84, 26, 15, 0, 0, Math.PI * 2)
    ctx.ellipse(214, 70, 11, 10, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.beginPath()
    ctx.ellipse(212, 50, 4, 14, -0.3, 0, Math.PI * 2)
    ctx.ellipse(220, 52, 4, 14, 0.2, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = 'rgba(30,20,10,0.35)'
    ctx.fillRect(127, 0, 2, h)
  })
}

/** Доска объявлений уисполкома: приколотые бумаги. */
function noticeTex(): THREE.CanvasTexture {
  return canvasTex('yd-notice', 256, 192, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#3a2f26'
    ctx.fillRect(0, 0, w, h)
    const sheets: [number, number, number, number][] = [
      [12, 12, 70, 96],
      [92, 18, 74, 88],
      [176, 10, 68, 108],
      [30, 118, 96, 62],
      [140, 126, 100, 56],
    ]
    for (const [x, y, sw, sh] of sheets) {
      ctx.fillStyle = shade('#e6dcc2', 0.85 + rnd() * 0.15)
      ctx.fillRect(x, y, sw, sh)
      ctx.fillStyle = 'rgba(30,24,18,0.6)'
      ctx.fillRect(x + 8, y + 8, sw - 16, 6)
      for (let yy = y + 20; yy < y + sh - 6; yy += 6) ctx.fillRect(x + 6, yy, sw - 12 - rnd() * 14, 2)
    }
    stains(ctx, w, h, rnd, 8, 0.2, 0.4)
  })
}

// ───────────── помощники ─────────────

const sculpted = new Map<string, THREE.BufferGeometry>()
/** Вылепить тело из глины (как у кукол) и запомнить сетку: цвет и узор — в вершинах. */
function clayGeo(key: string, make: () => { clay: Clay; lo: P3; hi: P3; step: number; pivot?: P3 }): THREE.BufferGeometry {
  let g = sculpted.get(key)
  if (g) return g
  const p = make()
  const m = polygonize(p.clay, p.lo, p.hi, p.step)
  if (p.pivot) for (let i = 0; i < m.pos.length; i += 3) for (let a = 0; a < 3; a++) m.pos[i + a] -= p.pivot[a]
  const pal = p.clay.palette.map((c) => new THREE.Color(c))
  const col = new Float32Array(m.col.length * 3)
  for (let i = 0; i < m.col.length; i++) pal[m.col[i]].toArray(col, i * 3)
  g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.BufferAttribute(m.pos, 3))
  g.setAttribute('normal', new THREE.BufferAttribute(m.nor, 3))
  g.setAttribute('color', new THREE.BufferAttribute(col, 3))
  g.setAttribute('pat', new THREE.BufferAttribute(new Float32Array(m.pat), 1))
  g.setIndex(new THREE.BufferAttribute(m.idx, 1))
  g.computeBoundingSphere()
  sculpted.set(key, g)
  return g
}

/** Доска вывески с текстом. */
function board(k: Kit, tex: THREE.Texture, w: number, h: number, x: number, y: number, z: number, o: { rz?: number; rx?: number; ry?: number; parent?: THREE.Object3D; frame?: string } = {}): THREE.Group {
  const g = k.group(x, y, z, { parent: o.parent, rz: o.rz, rx: o.rx, ry: o.ry })
  k.box(w + 0.1, h + 0.1, 0.06, k.mat(o.frame ?? '#3a2f26'), 0, -h / 2 - 0.05, -0.04, { parent: g })
  k.plane(w, h, k.mat('#ffffff', { map: tex, rough: 0.85 }), 0, 0, 0.005, { parent: g, receive: true })
  return g
}

/** Торец двускатной крыши: треугольник от фасада назад на глубину d. */
function gableEnd(k: Kit, d: number, rise: number, m: THREE.Material, x: number, y: number, z: number, parent: THREE.Object3D): void {
  k.extrude([[0, 0], [d, 0], [d / 2, rise]], 0.25, m, x, y, z, { parent, ry: 90 })
}

/** Мягкое пятно дыма или тумана. */
function sprite(map: THREE.Texture, color: string, opacity: number, additive = false, fog = true): THREE.Sprite {
  return new THREE.Sprite(
    new THREE.SpriteMaterial({ map, color: new THREE.Color(color), transparent: true, opacity, depthWrite: false, fog, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending }),
  )
}

/** Дым из трубы. */
function smoke(k: Kit, at: V3, color: string, rate = 0.2, n = 5): void {
  const ps = Array.from({ length: n }, () => k.puff(color, 0.7, at[0], at[1], at[2], 0.35))
  k.anim((t) => {
    ps.forEach((p, i) => {
      const q = (t * rate + i / n) % 1
      p.position.set(at[0] + q * 1.3 + Math.sin(t * 0.7 + i) * 0.15, at[1] + q * 3.2, at[2] - q * 0.4)
      p.scale.setScalar(0.45 + q * 1.9)
      p.material.opacity = 0.36 * (1 - q) * smooth(0, 0.1, q)
    })
  })
}

/**
 * Дымка FogExp2 задана в метрах, а на узком экране камера отъезжает втрое-вчетверо дальше (кадр обязан
 * вместить ширину) — и декорация тонет в тумане. Сцена ослабляет дымку пропорционально расстоянию
 * от камеры до плоскости фасадов (z ≈ 2) вдоль луча взгляда.
 */
function fogByDistance(k: Kit, presets: Record<string, TimePreset>, ref: number): void {
  let base = 0
  k.timed.push((t) => (base = presets[t]?.fog.density ?? 0))
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, 0, 0, 0, 0, 0, 0], 3))
  const probe = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false, depthTest: false }))
  probe.frustumCulled = false
  probe.renderOrder = -1e6
  const fwd = new THREE.Vector3()
  probe.onBeforeRender = (_r, scene, camera) => {
    const fog = scene.fog
    if (!(fog instanceof THREE.FogExp2) || !base) return
    camera.getWorldDirection(fwd)
    const dist = Math.max(1, (camera.position.z - 2) / Math.max(0.25, -fwd.z))
    fog.density = base * Math.min(1, ref / dist)
  }
  k.root.add(probe)
}

/** Резной наличник с кокошником и распахнутые ставни. x, y — левый нижний угол проёма. */
function casing(k: Kit, parent: THREE.Object3D, x: number, y: number, w: number, h: number, paint: string, shutter?: string): void {
  const m = k.mat(paint, { rough: 0.9 })
  k.box(0.12, h + 0.2, 0.06, m, x - 0.06, y - 0.1, 0.08, { parent })
  k.box(0.12, h + 0.2, 0.06, m, x + w + 0.06, y - 0.1, 0.08, { parent })
  k.box(w + 0.44, 0.1, 0.14, m, x + w / 2, y - 0.22, 0.1, { parent })
  k.extrude(
    [[-0.22, 0], [w + 0.22, 0], [w + 0.16, 0.16], [w / 2 + 0.26, 0.22], [w / 2, 0.42], [w / 2 - 0.26, 0.22], [-0.16, 0.16]],
    0.05,
    m,
    x,
    y + h + 0.05,
    0.13,
    { parent },
  )
  if (!shutter) return
  const sm = k.mat(shutter, { rough: 0.9 })
  for (const s of [-1, 1]) {
    const sx = s < 0 ? x - 0.14 - w / 4 : x + w + 0.14 + w / 4
    k.box(w / 2, h, 0.04, sm, sx, y, 0.07, { parent })
    k.box(0.16, 0.16, 0.02, m, sx, y + h / 2 - 0.08, 0.1, { parent, rz: 45 })
  }
}

/** Концы брёвен на углу сруба. */
function logEnds(k: Kit, parent: THREE.Object3D, x: number, y0: number, n: number, m: THREE.Material): void {
  for (let i = 0; i < n; i++) {
    const y = y0 + 0.18 + i * 0.36
    k.cyl(0.15, 0.15, 0.32, m, x, y, 0.12, { parent, rx: -90, seg: 10 })
    k.cyl(0.14, 0.14, 0.62, m, x - 0.31, y + 0.18, -0.16, { parent, rz: 90, seg: 10 })
  }
}

/** Телеграфный столб: траверсы поперёк переулка, изоляторы; tops — точки подвеса проводов. */
function telePole(k: Kit, x: number, z: number, h: number): { g: THREE.Group; tops: V3[] } {
  const m = k.mat('#3b3129', { rough: 1 })
  const g = k.group(x, 0, z)
  k.cyl(0.095, 0.13, h, m, 0, 0, 0, { parent: g })
  k.cyl(0.1, 0.12, 1.5, m, 0, 0, -0.22, { parent: g }) // пасынок
  k.box(0.08, 0.1, 0.08, k.mat('#2a2622', { rough: 0.6, metal: 0.5 }), 0, 0.5, -0.12, { parent: g })
  k.box(0.1, 0.1, 1.5, m, 0, h - 0.7, 0, { parent: g })
  k.box(0.1, 0.1, 1.1, m, 0, h - 1.2, 0, { parent: g })
  const tops: V3[] = []
  for (const dz of [-0.65, -0.3, 0.3, 0.65]) {
    k.cyl(0.035, 0.045, 0.14, k.mat('#d8d2c2'), 0, h - 0.6, dz, { parent: g, cast: false })
    tops.push([x, h - 0.47, z + dz])
  }
  k.bake(g)
  return { g, tops }
}

/** Лист бумаги, обёрнутый вокруг столба радиуса r: середина листа — к зрителю. */
function wrapSheet(k: Kit, m: THREE.Material, r: number, w: number, h: number, x: number, y: number, z: number, rz = 0): THREE.Mesh {
  const len = w / r
  const geo = new THREE.CylinderGeometry(r, r, h, 18, 1, true, -len / 2, len)
  const mesh = new THREE.Mesh(geo, m)
  mesh.position.set(x, y, z)
  mesh.rotation.z = rz * D2R
  mesh.receiveShadow = true
  k.root.add(mesh)
  return mesh
}

// ───────────── A. переулок ─────────────

function laneGround(k: Kit): void {
  k.plane(240, 190, k.texN(mud(), 24, 19, { rough: 1 }), -12, 0, 25, { rx: -90, receive: true })
  // деревянные мостки вдоль домов
  const walk = k.texN(planks('#9b7f58', { dir: 'v', n: 12, worn: 0.85, key: 'yd' }), 28, 1, { rough: 0.95 })
  k.box(58, WALK_H, WALK_Z1 - WALK_Z0, walk, -10, 0, (WALK_Z0 + WALK_Z1) / 2)
  k.box(58, 0.08, 0.1, k.mat('#5e4c33', { rough: 1 }), -10, 0, WALK_Z1 + 0.04)
  k.box(0.5, WALK_H + 0.006, 1.3, k.mat('#2a2119', { rough: 1 }), -17.6, 0, 1.0)
  k.box(0.32, WALK_H + 0.006, 0.8, k.mat('#2a2119', { rough: 1 }), 8.4, 0, 1.25)
  // лужи и колеи
  const pud: [number, number, number, number][] = [
    [-15.8, 6.2, 1.5, 0.55],
    [-3.8, 7.2, 1.9, 0.65],
    [6.2, 5.6, 1.4, 0.5],
    [-25.5, 5.0, 1.5, 0.55],
    [11.8, 7.6, 1.7, 0.6],
    [-31, 6.8, 1.6, 0.55],
  ]
  for (const [x, z, rx, rz] of pud) k.puddle(x, z, rx, rz)
  // бурьян у края мостков
  const m = k.mat('#55522f', { rough: 1, side: THREE.DoubleSide })
  const g = k.group()
  for (let i = 0; i < 120; i++) {
    const x = -38 + k.rnd() * 56
    if (Math.abs(x - CROSS[0]) < 1.6) continue
    const hh = 0.18 + k.rnd() * 0.45
    k.cyl(0.003, 0.03 + k.rnd() * 0.02, hh, m, x, 0, WALK_Z1 + 0.18 + k.rnd() * 0.35, { parent: g, rz: (k.rnd() - 0.5) * 40, rx: (k.rnd() - 0.5) * 30, seg: 4 })
  }
  k.bake(g)
}

/** Дальний город: крыши, деревья и церковь Фрола и Лавра. */
function farTown(k: Kit): void {
  const g = k.group()
  const cols = ['#5d5248', '#6a5a4a', '#55504a', '#74654f', '#4f4a44']
  const roofs = ['#3d3530', '#4a3a30', '#3a3d3c']
  for (let i = 0; i < 56; i++) {
    const x = -102 + i * 3.6 + k.rnd() * 2
    if (x > 18 && x < 27) continue
    const z = -24 - k.rnd() * 42
    const w = 4 + k.rnd() * 5
    // проулок до самого конца — свободен
    if (Math.abs(x - SIDE_X) < w / 2 + 4.2 && z > -56) continue
    const h = 2.6 + k.rnd() * 3.6
    k.box(w, h, 5, k.mat(cols[i % cols.length], { rough: 1 }), x, 0, z, { parent: g })
    const r = k.box(w + 0.8, 0.2, 4.2, k.mat(roofs[i % roofs.length], { rough: 1 }), x, h + 0.7, z + 1.2, { parent: g })
    r.rotation.x = 0.5
    if (i % 4 === 0) k.box(0.5, 1.5, 0.5, k.mat('#4a3c34'), x + 1, h + 0.6, z, { parent: g })
  }
  k.bake(g)
  church(k, SIDE_X + 0.5, -66, 1)
  church(k, 52, -74, 0.75)
  for (const [x, z, h, s] of [
    [-40, -18, 9, 3], [-26, -15, 8, 5], [-15, -20, 9.5, 7], [9, -19, 8.5, 9], [20.5, -6, 9, 11], [24, -12, 10, 13],
    [33, -20, 9, 15], [46, -17, 10, 17], [60, -16, 9, 19], [-52, -14, 10, 21],
  ] as const) tree(k, x, z, h, '#3a2f28', s)
}

/** Церковь: четверик, барабан, луковка с крестом, колокольня с шатром. */
function church(k: Kit, x: number, z: number, s: number): void {
  const g = k.group(x, 0, z)
  g.scale.setScalar(s)
  const white = k.mat('#e2d9c6', { rough: 1 })
  const dome = k.mat('#475a50', { rough: 0.7, metal: 0.2 })
  const gold = k.mat(OCHRE, { rough: 0.35, metal: 0.65 })
  const dark = k.mat('#2a2622', { rough: 1 })
  k.box(9, 8, 9, white, 0, 0, 0, { parent: g })
  k.box(9.8, 0.5, 9.8, white, 0, 8, 0, { parent: g })
  k.box(8.2, 2.2, 8.2, k.mat('#5a5e58', { rough: 0.9 }), 0, 8.5, 0, { parent: g })
  k.cyl(2.2, 2.2, 3.4, white, 0, 9.6, 0, { parent: g, seg: 16 })
  for (let i = 0; i < 6; i++) k.box(0.4, 1.4, 0.1, dark, Math.sin((i / 6) * Math.PI * 2) * 2.2, 10.4, Math.cos((i / 6) * Math.PI * 2) * 2.2, { parent: g, ry: (i / 6) * 360 })
  k.lathe([[0.01, 0], [2.3, 0.2], [2.95, 1.6], [2.55, 3.0], [1.4, 4.3], [0.4, 5.2], [0.12, 5.8]], dome, 0, 13, 0, { parent: g })
  k.box(0.16, 2.8, 0.16, gold, 0, 18.6, 0, { parent: g })
  k.box(1.4, 0.13, 0.13, gold, 0, 20.4, 0, { parent: g })
  k.box(0.9, 0.11, 0.11, gold, 0, 19.5, 0, { parent: g, rz: -20 })
  for (let i = 0; i < 3; i++) k.box(1.1, 2.6, 0.1, dark, -2.6 + i * 2.6, 2.6, 4.52, { parent: g })
  // колокольня
  k.box(4.2, 12, 4.2, white, 9.6, 0, 3, { parent: g })
  k.box(3.6, 4.2, 3.6, white, 9.6, 12, 3, { parent: g })
  for (const dz of [-1.82, 1.82]) k.box(1.5, 2.6, 0.1, dark, 9.6, 12.8, 3 + dz, { parent: g })
  k.cyl(0.2, 2.3, 6, dome, 9.6, 16.2, 3, { parent: g, seg: 8 })
  k.box(0.12, 1.8, 0.12, gold, 9.6, 22.1, 3, { parent: g })
  k.box(0.9, 0.1, 0.1, gold, 9.6, 23.3, 3, { parent: g })
  k.bake(g)
}

/** Уездный исполнительный комитет: двухэтажный особняк, вывеска, красный флаг, доска объявлений. */
function uispolkom(k: Kit): void {
  const { x0, w } = UIK
  const h = 7.0
  const g = k.group(x0, 0, -0.5)
  const wm = k.tex(plaster('#cdb894', { worn: 0.75, key: 'uik' }), [4, 7], { rough: 0.95 })
  const gw = [0.9, 2.7, 7.4, 9.2]
  const fw = [0.9, 2.7, w / 2 - 0.55, 7.4, 9.2]
  const holes: [number, number, number, number][] = gw.map((x) => [x, 0.95, 1.1, 1.75])
  holes.push([w / 2 - 0.8, 0.3, 1.6, 2.55])
  for (const x of fw) holes.push([x, 4.1, 1.1, 1.9])
  wall(k, w, h, wm, 0, 0, 0, holes, { parent: g, thick: 0.45 })
  const side = k.mat('#b9a37f', { rough: 1 })
  k.box(0.45, h, 9, side, 0.225, 0, -4.5, { parent: g })
  k.box(0.45, h, 9, side, w - 0.225, 0, -4.5, { parent: g })
  k.box(w, h, 0.4, side, w / 2, 0, -9, { parent: g })
  k.box(w - 0.8, 6.6, 0.1, k.mat('#24211e', { rough: 1 }), w / 2, 0.2, -1.4, { parent: g })
  const trim = k.mat('#e6dcc4', { rough: 0.95 })
  k.box(w + 0.5, 0.35, 0.7, trim, w / 2, h - 0.1, 0.1, { parent: g })
  for (const [a, b] of [[0, w / 2 - 2.9], [w / 2 + 2.9, w]]) k.box(b - a + 0.05, 0.22, 0.16, trim, (a + b) / 2, 3.45, 0.05, { parent: g })
  k.box(w + 0.1, 0.6, 0.12, k.mat('#8f7f68', { rough: 1 }), w / 2, 0, 0.04, { parent: g })
  for (const px of [0.25, w - 0.25]) k.box(0.5, h, 0.1, trim, px, 0, 0.03, { parent: g })
  const tin = k.texN(roofTin('#4b4d48'), 5, 2, { rough: 0.7, metal: 0.25 })
  roof(k, w, 9, 2.2, tin, 0, h + 0.2, 0, { parent: g })
  gableEnd(k, 9, 2.2, side, 0.25, h + 0.2, 0, g)
  gableEnd(k, 9, 2.2, side, w, h + 0.2, 0, g)
  const fr = k.mat('#ece2c8', { rough: 0.9 })
  for (const x of gw) windowUnit(k, 1.1, 1.75, x, 0.95, 0, { parent: g, frame: fr, cols: 2, rows: 3 })
  for (const x of fw) {
    windowUnit(k, 1.1, 1.9, x, 4.1, 0, { parent: g, frame: fr, cols: 2, rows: 3 })
    k.box(1.5, 0.14, 0.2, trim, x + 0.55, 6.12, 0.08, { parent: g })
  }
  // парадная дверь, фрамуга, крыльцо под навесом
  const dm = k.mat('#4a2e22', { rough: 0.8 })
  k.box(0.78, 2.0, 0.07, dm, w / 2 - 0.4, 0.3, -0.12, { parent: g })
  k.box(0.78, 2.0, 0.07, dm, w / 2 + 0.4, 0.3, -0.12, { parent: g })
  k.plane(1.5, 0.45, k.mat('#2c3a40', { rough: 0.25, metal: 0.3 }), w / 2, 2.6, -0.1, { parent: g })
  const stone = k.mat('#a49d8c', { rough: 1 })
  k.box(2.8, 0.15, 0.95, stone, w / 2, 0, 0.42, { parent: g })
  k.box(2.4, 0.15, 0.6, stone, w / 2, 0.15, 0.26, { parent: g })
  k.box(2.9, 0.07, 1.15, k.mat('#3c3e3a', { rough: 0.6, metal: 0.3 }), w / 2, 2.98, 0.56, { parent: g, rx: -7 })
  const iron = k.mat('#1e1c1a', { rough: 0.5, metal: 0.5 })
  for (const s of [-1, 1]) rod(k, [w / 2 + s * 1.3, 2.3, 0], [w / 2 + s * 1.3, 3.0, 1.05], 0.025, iron, g)
  // вывеска: красная доска с золотыми буквами
  board(
    k,
    signTex('yd-uik', 6.4, 1.2, [{ text: 'УЕЗДНЫЙ ИСПОЛНИТЕЛЬНЫЙ КОМИТЕТ', size: 0.17, color: '#f2d9b0', weight: 500, ls: 0.12 }, { text: 'УИСПОЛКОМ', size: 0.5, color: '#f6ead2', ls: 0.3 }], { bg: '#80261a', border: '#e9c98a', worn: 0.45 }),
    4.9,
    0.86,
    w / 2,
    3.58,
    0.1,
    { parent: g, frame: '#2a1c14' },
  )
  // доска объявлений справа от двери
  board(k, noticeTex(), 1.3, 0.98, w / 2 + 1.95, 1.62, 0.06, { parent: g, frame: '#2a1c14' })
  k.litPane(1.1, 1.75, 2.7 + 0.55, 0.95 + 0.88, -0.22, ['dusk'], { parent: g })
  k.litPane(1.1, 1.9, 7.4 + 0.55, 4.1 + 0.95, -0.22, LIT, { parent: g })
  k.bake(g)
  // флаг на древке
  const fg = k.group(x0 + w / 2, 5.75, -0.38, { ry: -40 })
  const staff = k.mat('#2a2420', { rough: 0.6 })
  k.cyl(0.03, 0.035, 2.4, staff, 0, 0, 0, { parent: fg, rz: -62 })
  k.ball(0.06, k.mat(OCHRE, { rough: 0.35, metal: 0.6 }), Math.sin(62 * D2R) * 2.42, Math.cos(62 * D2R) * 2.42, 0, { parent: fg })
  const cloth = new THREE.PlaneGeometry(1.45, 0.92, 14, 5)
  cloth.translate(0.725, -0.46, 0)
  const base = Float32Array.from(cloth.attributes.position.array)
  const flag = new THREE.Mesh(cloth, k.mat('#b8261a', { rough: 0.85, side: THREE.DoubleSide }))
  flag.position.set(Math.sin(62 * D2R) * 0.95, Math.cos(62 * D2R) * 0.95 + 0.02, 0)
  flag.castShadow = true
  fg.add(flag)
  const pos = cloth.attributes.position
  let frame = 0
  k.anim((t) => {
    if (frame++ % 2) return
    for (let i = 0; i < pos.count; i++) {
      const x = base[i * 3]
      const y = base[i * 3 + 1]
      pos.setXYZ(i, x, y - (x / 1.45) * 0.12, Math.sin(x * 3.4 - t * 3.1 + y) * 0.1 * (x / 1.45) + Math.sin(t * 1.3) * 0.03 * x)
    }
    pos.needsUpdate = true
    cloth.computeVertexNormals()
  })
}

/** Соседский дом: щипец на улицу, три окна с наличниками. */
function neighbourHouse(k: Kit): void {
  const { x0, w } = NEIGH
  const g = k.group(x0, 0, -0.3)
  const logs = k.tex(logTex(), [3.2, 2.6], { rough: 1 })
  const P = 0.4
  const H = 2.9
  const wx = [0.8, 2.95, 5.1]
  wall(k, w, H, logs, 0, P, 0, wx.map((x) => [x, 0.8, 0.9, 1.25] as [number, number, number, number]), { parent: g, thick: 0.32 })
  k.box(w + 0.1, P, 0.4, k.mat('#7d7262', { rough: 1 }), w / 2, 0, -0.14, { parent: g })
  const logBox = k.texN(logTex(), 3, 1, { rough: 1 })
  k.box(0.32, H + P, 7, logBox, 0.16, 0, -3.5, { parent: g })
  k.box(0.32, H + P, 7, logBox, w - 0.16, 0, -3.5, { parent: g })
  logEnds(k, g, 0, P, 8, k.mat('#6a4e34', { rough: 1 }))
  // щипец со слуховым окошком
  const gable = k.texN(planks('#7b6446', { dir: 'v', n: 14, worn: 0.8, key: 'nb' }), 2, 1, { rough: 1 })
  k.extrude([[-0.35, 0], [w + 0.35, 0], [w / 2, 2.3]], 0.2, gable, 0, P + H, 0.05, { parent: g, holes: [[[w / 2 - 0.3, 0.7], [w / 2 + 0.3, 0.7], [w / 2 + 0.3, 1.3], [w / 2 - 0.3, 1.3]]] })
  k.plane(0.6, 0.6, k.mat('#1c1a17', { rough: 1 }), w / 2, P + H + 1.0, -0.1, { parent: g })
  const tin = k.mat('#4a3f37', { rough: 0.8, metal: 0.2 })
  const half = w / 2 + 0.45
  const L = Math.hypot(half, 2.35)
  const a = Math.atan2(2.35, half)
  for (const s of [-1, 1]) {
    const slab = k.box(L, 0.1, 7.8, tin, 0, 0, 0, { parent: g })
    slab.geometry.translate(-s * L / 2, 0, 0)
    slab.position.set(w / 2, P + H + 2.32, -3.4)
    slab.rotation.z = s * a
  }
  const fr = k.mat('#ddd3bb', { rough: 0.9 })
  for (const x of wx) {
    windowUnit(k, 0.9, 1.25, x, P + 0.8, 0, { parent: g, frame: fr, cols: 2, rows: 3 })
    casing(k, g, x, P + 0.8, 0.9, 1.25, '#cfc3a6', '#6a5a46')
  }
  k.box(0.5, 1.3, 0.5, k.mat('#6a5646', { rough: 1 }), w * 0.7, P + H + 1.6, -4, { parent: g })
  k.litPane(0.9, 1.25, 2.95 + 0.45, P + 0.8 + 0.62, -0.22, LIT, { parent: g })
  k.bake(g)
  // за домом — проход, глухой забор и голое дерево
  const fm = k.mat('#6d5a40', { rough: 1 })
  fence(k, -22.2, -20.6, -0.3, 2.1, fm, { jitter: 0.06 })
  tree(k, -17, -9, 9.5, '#33291f', 37)
}

/** Проулок между соседским домом и кооперативом: заборы, домики с окнами, в конце — дом поперёк, над ним — церковь. */
function sideStreet(k: Kit): void {
  const fm = k.mat('#5e4c36', { rough: 1 })
  sideFence(k, -13.55, -44, -7.3, 2.0, fm)
  sideFence(k, -6.95, -44, -8.1, 2.0, fm)
  const logs = k.texN(logTex(), 3, 1, { rough: 1 })
  const roofM = k.mat('#4a3f37', { rough: 0.8, metal: 0.2 })
  const frame = k.mat('#cfc3a6', { rough: 0.9 })
  const houses: [number, number, number, number, 1 | -1][] = [
    [-17.6, -16, 6.4, 5.5, 1],
    [-17.2, -31, 5.6, 5.0, 1],
    [-3.4, -20, 6.0, 5.5, -1],
    [-3.0, -34, 5.4, 5.0, -1],
  ]
  for (const [x, z, w, d, side] of houses) {
    const g = k.group(x, 0, z)
    k.box(w, 2.8, d, logs, 0, 0, 0, { parent: g })
    for (const sg of [-1, 1]) k.box(w + 0.5, 0.1, d / 2 + 0.7, roofM, 0, 3.55, sg * (d / 4 + 0.12), { parent: g, rx: sg * 34 })
    k.box(0.08, 1.3, 1.0, frame, side * (w / 2 + 0.03), 0.95, 0.3, { parent: g })
    k.litPane(0.8, 1.05, side * (w / 2 + 0.08), 1.6, 0.3, LIT, { parent: g, ry: side * 90 })
    k.box(0.5, 1.2, 0.5, k.mat('#6a5646', { rough: 1 }), -side * w * 0.2, 3.3, 0, { parent: g })
    k.bake(g)
  }
  // дом поперёк проулка — проулок кончается
  const end = k.group(SIDE_X, 0, -47)
  k.box(10, 3.0, 6, logs, 0, 0, -3, { parent: end })
  for (const sg of [-1, 1]) k.box(10.6, 0.1, 3.9, roofM, 0, 3.75, -3 + sg * 1.55, { parent: end, rx: sg * 34 })
  for (const dx of [-2.6, 2.2]) {
    k.box(1.0, 1.3, 0.08, frame, dx, 0.95, 0.04, { parent: end })
    k.litPane(0.8, 1.05, dx, 1.6, 0.1, LIT, { parent: end })
  }
  k.bake(end)
  for (const [x, z, rx, rz] of [[SIDE_X - 0.6, -5.5, 1.4, 0.7], [SIDE_X + 0.8, -16, 1.1, 0.5], [SIDE_X - 0.3, -28, 1.5, 0.6]] as const) k.puddle(x, z, rx, rz)
}

/** Кооператив «Плуг и молот»: кирпич, ступенчатый аттик с вывеской, витрины с мылом. */
function coopFront(k: Kit): void {
  const { x0, w } = COOP
  const h = 4.1
  const g = k.group(x0, 0, 0)
  const brick = k.tex(brickTex(), [1.08, 1.2], { rough: 0.95 })
  const brickBox = k.texN(brickTex(), 6, 3.6, { rough: 0.95 })
  const ledge = k.mat('#7c5442', { rough: 1 })
  const winW = 1.55
  const winH = 1.85
  const sill = 0.85
  const doorW = 1.25
  const wins = [0.6, w - 0.6 - winW]
  wall(k, w, h, brick, 0, 0, 0, [...wins.map((x) => [x, sill, winW, winH] as [number, number, number, number]), [w / 2 - doorW / 2, 0.2, doorW, 2.35]], { parent: g, thick: 0.4 })
  wall(k, w, 1.7, brick, 0, h, 0, [], {
    parent: g,
    thick: 0.4,
    top: [[w, 0.9], [w - 0.55, 0.9], [w - 0.55, 1.25], [w / 2 + 1.5, 1.25], [w / 2 + 1.5, 1.7], [w / 2 - 1.5, 1.7], [w / 2 - 1.5, 1.25], [0.55, 1.25], [0.55, 0.9], [0, 0.9]],
  })
  k.box(0.4, h + 1.0, 8, brickBox, 0.2, 0, -4, { parent: g })
  k.box(0.4, h + 1.0, 8, brickBox, w - 0.2, 0, -4, { parent: g })
  k.box(w, h + 0.6, 0.4, brickBox, w / 2, 0, -7.8, { parent: g })
  k.box(w - 0.4, 0.2, 8, k.mat('#3a3430', { rough: 1 }), w / 2, h + 0.4, -4, { parent: g })
  k.box(w - 0.6, h - 0.2, 0.1, k.mat('#2a2420', { rough: 1 }), w / 2, 0.1, -1.6, { parent: g })
  k.box(w + 0.3, 0.18, 0.5, ledge, w / 2, h - 0.06, 0.05, { parent: g })
  for (const px of [0.22, w - 0.22]) k.box(0.48, h, 0.08, ledge, px, 0, 0.03, { parent: g })
  k.box(w + 0.1, 0.5, 0.1, k.mat('#5e4a3e', { rough: 1 }), w / 2, 0, 0.04, { parent: g })
  board(
    k,
    signTex('yd-coop', 6.2, 1.3, [{ text: 'КООПЕРАТИВ', size: 0.26, color: OCHRE, weight: 500, ls: 0.34 }, { text: '«ПЛУГ И МОЛОТ»', size: 0.46, color: PAPER, ls: 0.08 }], { bg: INK, border: OCHRE, worn: 0.5 }),
    5.2,
    1.08,
    w / 2,
    h + 0.66,
    0.08,
    { parent: g },
  )
  // эмблема над дверью: плуг и молот
  k.cyl(0.44, 0.44, 0.06, ledge, w / 2, 3.2, 0.02, { parent: g, rx: 90, seg: 28 })
  const em = new THREE.Mesh(new THREE.CircleGeometry(0.4, 32), k.mat('#ffffff', { map: emblemTex(), rough: 0.7 }))
  em.position.set(w / 2, 3.2, 0.09)
  g.add(em)
  // витрины: мыло пирамидой, банки, сахарная голова, ящики
  const fr = k.mat('#3f3a32', { rough: 0.8 })
  const soap = k.mat('#d8cfb4', { rough: 0.6 })
  const jar = k.mat('#7d8a6a', { rough: 0.25, metal: 0.1 })
  for (const wx of wins) {
    windowUnit(k, winW, winH, wx, sill, 0, { parent: g, frame: fr, cols: 2, rows: 2, glass: k.mat('#9db4b8', { rough: 0.15, transparent: true, opacity: 0.18 }) })
    k.box(winW, 0.06, 0.6, k.mat('#5a4636', { rough: 1 }), wx + winW / 2, sill + 0.02, -0.4, { parent: g })
  }
  const shelfY = sill + 0.08
  {
    // левая витрина — мыло «плуг-и-молотовское»
    const x = wins[0]
    for (let row = 0; row < 4; row++)
      for (let i = 0; i < 6 - row; i++) k.box(0.2, 0.08, 0.12, soap, x + 0.32 + row * 0.11 + i * 0.22, shelfY + row * 0.085, -0.38, { parent: g })
    board(k, signTex('yd-mylo', 1.2, 0.5, [{ text: 'МЫЛО', size: 0.3, color: RED, ls: 0.2 }], { bg: '#efe6d0', worn: 0.4 }), 0.5, 0.21, x + winW / 2, shelfY + 0.62, -0.32, { parent: g, frame: '#cfc3a6' })
    // правая — банки, сахарная голова, ящики
    const y = wins[1]
    for (let i = 0; i < 4; i++) k.cyl(0.07, 0.07, 0.22, jar, y + 0.25 + i * 0.18, shelfY, -0.42, { parent: g })
    k.cyl(0.02, 0.13, 0.45, k.mat('#efeadc', { rough: 0.7 }), y + 1.1, shelfY, -0.4, { parent: g })
    k.box(0.4, 0.24, 0.3, k.mat('#8a6a44', { rough: 1 }), y + 1.25, shelfY, -0.6, { parent: g })
  }
  // дверь и ступени
  const dm = k.mat('#4a3626', { rough: 0.9 })
  k.box(0.6, 2.35, 0.06, dm, w / 2 - 0.31, 0.2, -0.12, { parent: g })
  k.box(0.6, 2.35, 0.06, dm, w / 2 + 0.31, 0.2, -0.12, { parent: g })
  for (const s of [-1, 1]) k.plane(0.38, 0.8, k.mat('#2a3a40', { rough: 0.25 }), w / 2 + s * 0.31, 1.75, -0.08, { parent: g })
  k.box(1.6, 0.1, 0.5, k.mat('#a49d8c', { rough: 1 }), w / 2, WALK_H, 0.25, { parent: g })
  for (const wx of wins) k.litPane(winW, winH, wx + winW / 2, sill + winH / 2, -0.7, ['dusk'], { parent: g, color: '#f0c070' })
  k.lamp(x0 + w / 2, 1.9, 1.6, '#ffc070', 6, 8, ['dusk'])
  k.bake(g)
}

/** Ворота с калиткой между кооперативом и домом Востриковых; возвращает калитку. */
function gateA(k: Kit): THREE.Group {
  const { x0, w } = GATE_A
  const g = k.group(x0, 0, -0.05)
  const post = k.mat('#4d3d2a', { rough: 1 })
  const leafM = k.texN(planks('#7f6544', { dir: 'v', n: 8, worn: 0.8, key: 'gateA' }), 1, 1, { rough: 1 })
  for (const px of [0.1, 1.2, w - 0.1]) k.box(0.22, 2.9, 0.22, post, px, 0, 0, { parent: g })
  k.box(w + 0.3, 0.16, 0.26, post, w / 2, 2.82, 0, { parent: g })
  // двускатный козырёк над воротами
  for (const s of [-1, 1]) k.box(w + 0.6, 0.06, 0.42, k.mat('#3e3a34', { rough: 0.8 }), w / 2, 2.98, s * 0.17, { parent: g, rx: -s * 26 })
  k.box(w - 1.4, 2.25, 0.06, leafM, (1.3 + w - 0.2) / 2, 0.1, 0, { parent: g })
  const br = k.box(2.2, 0.12, 0.04, post, (1.3 + w - 0.2) / 2, 1.1, 0.05, { parent: g })
  br.rotation.z = 0.75
  k.bake(g)
  const wicket = k.group(x0 + 0.2, 0.1, -0.03)
  k.box(0.9, 2.05, 0.06, leafM, 0.45, 0, 0, { parent: wicket })
  k.box(0.9, 0.1, 0.04, post, 0.45, 0.5, 0.05, { parent: wicket })
  k.box(0.9, 0.1, 0.04, post, 0.45, 1.6, 0.05, { parent: wicket })
  k.ball(0.04, k.mat('#2a2622', { rough: 0.5, metal: 0.5 }), 0.8, 1.05, 0.07, { parent: wicket })
  return wicket
}

/** Дом Востриковых с улицы: сруб на цоколе, четыре окна, крылечко; возвращает верх трубы. */
function vostrikovFront(k: Kit): V3 {
  const { x0, w } = HOUSE
  const g = k.group(x0, 0, 0)
  const P = 0.45
  const H = 2.9
  const logs = k.tex(logTex(), [3.2, 2.6], { rough: 1 })
  const wins = [0.55, 2.3, 4.05, 5.8]
  const doorX = 7.55
  const holes: [number, number, number, number][] = wins.map((x) => [x, 0.75, 0.95, 1.3])
  holes.push([doorX, 0.1, 0.95, 2.05])
  wall(k, w, H, logs, 0, P, 0, holes, { parent: g, thick: 0.34 })
  k.box(w + 0.12, P, 0.42, k.mat('#8a7c66', { rough: 1 }), w / 2, 0, -0.13, { parent: g })
  const logBox = k.texN(logTex(), 3, 1, { rough: 1 })
  k.box(0.34, H + P, 7.5, logBox, 0.17, 0, -3.75, { parent: g })
  k.box(0.34, H + P, 7.5, logBox, w - 0.17, 0, -3.75, { parent: g })
  k.box(w, H, 0.3, logBox, w / 2, P, -7.4, { parent: g })
  k.box(w - 0.6, H, 0.1, k.mat('#2b2420', { rough: 1 }), w / 2, P, -1.3, { parent: g })
  const endM = k.mat('#6a4e34', { rough: 1 })
  logEnds(k, g, 0, P, 8, endM)
  logEnds(k, g, w + 0.62, P, 8, endM)
  // резной подзор под свесом
  k.box(w + 0.7, 0.26, 0.08, k.mat('#cdbf9e', { rough: 0.9 }), w / 2, P + H - 0.3, 0.22, { parent: g })
  const tin = k.texN(roofTin('#4f4740'), 5, 2, { rough: 0.75, metal: 0.2 })
  roof(k, w, 7.5, 2.4, tin, 0, P + H, 0, { parent: g, over: 0.5 })
  const gm = k.texN(planks('#76604a', { dir: 'v', n: 10, worn: 0.8, key: 'vgable' }), 2, 1, { rough: 1 })
  gableEnd(k, 7.5, 2.4, gm, 0.25, P + H, 0, g)
  gableEnd(k, 7.5, 2.4, gm, w, P + H, 0, g)
  k.box(0.62, 1.7, 0.62, k.tex(brickTex(), [1.08, 1.2], { rough: 0.95 }), w * 0.64, P + H + 1.1, -3.2, { parent: g })
  // окна: наличники с кокошниками, зелёные ставни, герань, занавески
  const fr = k.mat('#e4dac2', { rough: 0.9 })
  const curtain = k.mat('#f2ecdc', { rough: 1, side: THREE.DoubleSide })
  const pot = k.mat('#8a4a30', { rough: 0.9 })
  const leaf = k.mat('#3e4a30', { rough: 1 })
  for (const x of wins) {
    windowUnit(k, 0.95, 1.3, x, P + 0.75, 0, { parent: g, frame: fr, cols: 2, rows: 3, glass: k.mat('#25323a', { rough: 0.2, metal: 0.3, transparent: true, opacity: 0.45 }) })
    casing(k, g, x, P + 0.75, 0.95, 1.3, '#dacfb3', '#56695b')
    k.plane(0.95, 0.42, curtain, x + 0.475, P + 0.75 + 1.09, -0.14, { parent: g })
    k.cyl(0.07, 0.05, 0.12, pot, x + 0.3, P + 0.78, -0.16, { parent: g })
    k.ball(0.11, leaf, x + 0.3, P + 1.0, -0.16, { parent: g, scale: [1.2, 0.9, 1] })
    k.litPane(0.95, 1.3, x + 0.475, P + 0.75 + 0.65, -0.22, LIT, { parent: g })
  }
  // дверь и крылечко под навесом
  const dm = k.mat('#4a3424', { rough: 0.9 })
  k.box(0.95, 2.05, 0.06, dm, doorX + 0.475, P + 0.1, -0.12, { parent: g })
  k.ball(0.035, k.mat('#2a2622', { rough: 0.5, metal: 0.5 }), doorX + 0.8, P + 1.1, -0.07, { parent: g })
  const boards = k.mat('#7a6446', { rough: 1 })
  k.box(1.45, 0.55, 0.95, boards, doorX + 0.475, 0, 0.5, { parent: g })
  for (let i = 0; i < 3; i++) k.box(0.36, 0.14 * (i + 1), 0.9, boards, doorX - 0.85 + i * 0.36, 0, 0.5, { parent: g })
  for (const px of [doorX - 0.2, doorX + 1.15]) k.box(0.1, 2.5, 0.1, k.mat('#5a4632', { rough: 1 }), px, 0.55, 0.92, { parent: g })
  for (const s of [-1, 1]) k.box(0.95, 0.05, 1.3, k.mat('#3e3a34', { rough: 0.8 }), doorX + 0.475 + s * 0.42, 3.02, 0.45, { parent: g, rz: -s * 28 })
  k.lamp(x0 + 4.2, 1.8, 2.2, '#ffb060', 7, 9, LIT)
  k.bake(g)
  return [x0 + w * 0.64, P + H + 2.9, -3.2]
}

/** Столбы с проводами, фонарь у уисполкома. Возвращает фонарь (качается от гудка). */
function lanePoles(k: Kit): THREE.Group {
  const all = POLES.map((x, i) => telePole(k, x, POLE_Z, POLE_H + (i % 2) * 0.3))
  for (let i = 0; i < all.length - 1; i++) for (let j = 0; j < 4; j++) wire(k, all[i].tops[j], all[i + 1].tops[j], 0.55)
  for (let j = 0; j < 4; j++) {
    const a = all[0].tops[j]
    const b = all[all.length - 1].tops[j]
    wire(k, [a[0] - 16, a[1] + 0.2, a[2]], a, 0.6)
    wire(k, b, [b[0] + 14, b[1] + 0.1, b[2]], 0.6)
  }
  const iron = k.mat('#24211e', { rough: 0.55, metal: 0.45 })
  // фонарь на кронштейне у столба на углу проулка — светит на перекрёсток
  {
    const px = POLES[2]
    const arm = k.group(px, 0, POLE_Z)
    k.box(0.05, 0.05, 0.75, iron, 0, 3.45, 0.38, { parent: arm })
    rod(k, [0, 3.0, 0.08], [0, 3.45, 0.55], 0.018, iron, arm)
    k.cyl(0.015, 0.015, 0.12, iron, 0, 3.33, 0.72, { parent: arm })
    k.cyl(0.15, 0.1, 0.07, iron, 0, 3.26, 0.72, { parent: arm, seg: 4, ry: 45 })
    k.cyl(0.1, 0.075, 0.27, k.glow('#ffd58a'), 0, 2.99, 0.72, { parent: arm, seg: 4, ry: 45 })
    k.cyl(0.085, 0.085, 0.04, iron, 0, 2.95, 0.72, { parent: arm, seg: 4, ry: 45 })
    const h2 = sprite(softDisc('#ffcf80', 'yd-halo'), '#ffffff', 0.5, true, false)
    h2.position.set(0, 3.12, 0.78)
    h2.scale.setScalar(1.2)
    arm.add(h2)
    k.timed.push((_t, lit) => (h2.visible = lit))
    k.lamp(px + 0.4, 2.8, POLE_Z + 1.1, '#ffbe70', 17, 13, LIT)
  }
  // керосиновый фонарь на столбике
  const lx = GLUE_POLE - 2.2
  const post = k.group(lx, 0, 1.95)
  k.cyl(0.06, 0.08, 3.1, iron, 0, 0, 0, { parent: post })
  k.box(0.6, 0.05, 0.05, iron, 0.25, 3.0, 0, { parent: post })
  const lantern = k.group(0.5, 2.98, 0, { parent: post })
  k.cyl(0.02, 0.02, 0.1, iron, 0, -0.1, 0, { parent: lantern })
  k.cyl(0.16, 0.11, 0.08, iron, 0, -0.18, 0, { parent: lantern, seg: 4, ry: 45 })
  k.cyl(0.11, 0.08, 0.3, k.glow('#ffd58a'), 0, -0.48, 0, { parent: lantern, seg: 4, ry: 45 })
  k.cyl(0.09, 0.09, 0.05, iron, 0, -0.53, 0, { parent: lantern, seg: 4, ry: 45 })
  const halo = sprite(softDisc('#ffcf80', 'yd-halo'), '#ffffff', 0.5, true, false)
  halo.position.set(0, -0.35, 0.05)
  halo.scale.setScalar(1.3)
  lantern.add(halo)
  k.timed.push((_t, lit) => (halo.visible = lit))
  k.lamp(lx + 0.5, 2.5, 2.2, '#ffbe70', 16, 13, LIT)
  return lantern
}

/** Объявления: на всех столбах и у уисполкома (ads), и то, что батюшка клеит сейчас (glue). */
function laneAds(k: Kit): void {
  const m = k.mat('#ffffff', { map: adTex(), rough: 0.9, side: THREE.DoubleSide })
  const all = k.group()
  const rAt = (y: number) => 0.13 - (0.035 * y) / POLE_H + 0.006
  for (const x of POLES) {
    if (x === GLUE_POLE) continue
    const s1 = wrapSheet(k, m, rAt(1.6), 0.3, 0.4, x, 1.62, POLE_Z, (k.rnd() - 0.5) * 5)
    all.add(s1)
    if (x !== POLES[0]) all.add(wrapSheet(k, m, rAt(1.1), 0.3, 0.4, x, 1.08, POLE_Z, (k.rnd() - 0.5) * 7))
  }
  // у дверей уисполкома
  const ux = UIK.x0 + UIK.w / 2
  for (const [dx, y, rz] of [[2.95, 1.75, -3], [3.32, 1.6, 4], [-1.55, 1.5, 2]] as const) all.add(k.plane(0.3, 0.4, m, ux + dx, y, -0.43, { rz }))
  // второй лист на «том самом» столбе
  all.add(wrapSheet(k, m, rAt(1.1), 0.3, 0.4, GLUE_POLE, 1.08, POLE_Z, -4))
  k.when((f) => f.ads === '1', all)
  const top = wrapSheet(k, m, rAt(1.62), 0.3, 0.4, GLUE_POLE, 1.62, POLE_Z, 2)
  k.when((f) => f.ads === '1' || f.fyodor === 'glue', top)
}

// ───────────── автомобиль «Гос. № 1» и фиолетовый туман ─────────────

interface CarParts {
  root: THREE.Group
  body: THREE.Group
  wheels: THREE.Group[]
  bulb: THREE.Mesh
}

/** Открытый туристский автомобиль двадцатых годов. Строится носом к +X; колёса — радиус 0,435. */
function buildCar(k: Kit): CarParts {
  const root = k.group()
  const body = k.group(0, 0, 0, { parent: root })
  const paint = k.mat('#3b4a42', { rough: 0.4, metal: 0.35 })
  const paintDS = k.mat('#3b4a42', { rough: 0.4, metal: 0.35, side: THREE.DoubleSide })
  const black = k.mat('#141312', { rough: 0.6 })
  const brass = k.mat('#c9ad6a', { rough: 0.3, metal: 0.75 })
  const leather = k.mat('#3d2b1f', { rough: 0.6 })
  const tyreM = k.mat('#1b1917', { rough: 0.92 })
  const spokeM = k.mat('#6b4c2c', { rough: 0.55 })
  const wheels: THREE.Group[] = []
  const wheel = (parent: THREE.Object3D, x: number, y: number, z: number) => {
    const w = k.group(x, y, z, { parent })
    const tyre = new THREE.Mesh(new THREE.TorusGeometry(0.37, 0.066, 10, 30), tyreM)
    tyre.castShadow = true
    w.add(tyre)
    w.add(new THREE.Mesh(new THREE.TorusGeometry(0.305, 0.022, 6, 30), spokeM))
    k.cyl(0.075, 0.075, 0.17, brass, 0, 0, -0.085, { parent: w, rx: 90 })
    for (let i = 0; i < 12; i++) k.box(0.034, 0.27, 0.032, spokeM, 0, 0, 0, { parent: w, rz: i * 30 })
    return w
  }
  for (const [x, z] of [[1.28, 0.74], [1.28, -0.74], [-1.52, 0.74], [-1.52, -0.74]] as P2[]) wheels.push(wheel(root, x, 0.435, z))
  // рама, подножки, крылья
  k.box(3.9, 0.14, 0.86, black, 0, 0.4, 0, { parent: body })
  for (const s of [-1, 1]) k.box(1.75, 0.04, 0.24, black, -0.12, 0.43, s * 0.84, { parent: body })
  const fender = (x: number, z: number, front: boolean) => {
    const g = new THREE.CylinderGeometry(0.5, 0.5, 0.27, 20, 1, true, front ? 1.22 : 1.57, front ? 3.49 : 3.54)
    const m = new THREE.Mesh(g, paintDS)
    m.rotation.x = Math.PI / 2
    m.position.set(x, 0.435, z)
    m.castShadow = true
    body.add(m)
  }
  for (const s of [-1, 1]) {
    fender(1.28, s * 0.74, true)
    fender(-1.52, s * 0.74, false)
  }
  // радиатор и капот
  k.box(0.14, 0.74, 0.62, brass, 1.89, 0.52, 0, { parent: body })
  k.plane(0.5, 0.6, k.mat('#ffffff', { map: grilleTex(), rough: 0.6, metal: 0.3 }), 1.962, 0.9, 0, { parent: body, ry: 90 })
  k.cyl(0.04, 0.045, 0.08, brass, 1.89, 1.26, 0, { parent: body })
  k.box(1.25, 0.36, 0.54, black, 1.18, 0.54, 0, { parent: body })
  k.extrude([[-0.29, 0], [0.29, 0], [0.3, 0.2], [0.24, 0.3], [0, 0.34], [-0.24, 0.3], [-0.3, 0.2]], 1.3, paint, 1.82, 0.9, 0, { parent: body, ry: 90 })
  for (const s of [-1, 1]) for (let i = 0; i < 6; i++) k.box(0.05, 0.12, 0.012, black, 0.85 + i * 0.12, 0.98, s * 0.302, { parent: body })
  // торпедо, ветровое стекло
  k.box(0.38, 0.72, 0.98, paint, 0.38, 0.56, 0, { parent: body })
  for (const s of [-1, 1]) k.box(0.035, 0.5, 0.035, brass, 0.2, 1.28, s * 0.46, { parent: body })
  k.box(0.035, 0.035, 0.96, brass, 0.2, 1.76, 0, { parent: body })
  k.plane(0.9, 0.46, k.mat('#a8bcc0', { rough: 0.1, metal: 0.3, transparent: true, opacity: 0.25 }), 0.2, 1.52, 0, { parent: body, ry: 90 })
  // кузов-«ванна» с двумя рядами сидений
  const tx0 = -1.88
  const tx1 = 0.2
  k.box(tx1 - tx0, 0.06, 0.96, black, (tx0 + tx1) / 2, 0.52, 0, { parent: body })
  for (const s of [-1, 1]) k.box(tx1 - tx0, 0.66, 0.045, paint, (tx0 + tx1) / 2, 0.56, s * 0.48, { parent: body })
  k.box(0.05, 0.7, 0.96, paint, tx0, 0.56, 0, { parent: body })
  for (const s of [-1, 1]) k.box(tx1 - tx0 + 0.4, 0.035, 0.06, brass, (tx0 + tx1) / 2 + 0.2, 1.2, s * 0.49, { parent: body })
  for (const s of [-1, 1]) for (const dx of [-0.32, -0.95]) k.box(0.014, 0.6, 0.05, black, dx, 0.58, s * 0.487, { parent: body })
  for (const s of [-1, 1]) k.box(0.1, 0.03, 0.03, brass, -0.42, 1.0, s * 0.51, { parent: body })
  k.box(0.55, 0.3, 0.9, leather, -0.18, 0.58, 0, { parent: body })
  k.box(0.14, 0.5, 0.9, leather, -0.52, 0.8, 0, { parent: body, rz: 8 })
  k.box(0.66, 0.34, 0.9, leather, -1.36, 0.58, 0, { parent: body })
  k.box(0.14, 0.55, 0.9, leather, -1.76, 0.85, 0, { parent: body, rz: 10 })
  // сложенный верх
  const canvasM = k.mat('#3a352c', { rough: 0.95 })
  k.cyl(0.16, 0.16, 1.02, canvasM, -1.98, 1.36, -0.51, { parent: body, rx: 90, seg: 12 })
  for (const s of [-1, 1]) rod(k, [-1.86, 1.1, s * 0.5], [-1.98, 1.4, s * 0.52], 0.02, black, body)
  // запасное колесо у капота, фары, клаксон, руль
  const spare = wheel(body, 0.52, 0.62, -0.97)
  spare.rotation.y = 0.12
  for (const s of [-1, 1]) {
    k.cyl(0.11, 0.125, 0.17, brass, 1.98, 1.02, s * 0.42, { parent: body, rz: -90 })
    const lens = new THREE.Mesh(new THREE.CircleGeometry(0.1, 20), k.glow('#ffe7b0'))
    lens.position.set(2.152, 1.02, s * 0.42)
    lens.rotation.y = Math.PI / 2
    body.add(lens)
    const beam = sprite(softDisc('#ffe2a0', 'yd-beam'), '#ffffff', 0.55, true, false)
    beam.position.set(2.32, 1.02, s * 0.42)
    beam.scale.set(0.9, 0.7, 1)
    body.add(beam)
    k.timed.push((_t, lit) => (beam.visible = lit))
  }
  rod(k, [1.98, 1.02, -0.42], [1.98, 1.02, 0.42], 0.018, brass, body)
  // пятно света от фар на дороге
  const pool = new THREE.Mesh(
    new THREE.PlaneGeometry(1, 1),
    new THREE.MeshBasicMaterial({ map: softDisc('#ffd89a', 'yd-pool'), transparent: true, opacity: 0.5, depthWrite: false, blending: THREE.AdditiveBlending }),
  )
  pool.rotation.x = -Math.PI / 2
  pool.position.set(4.4, 0.04, 0)
  pool.scale.set(6, 3.4, 1)
  body.add(pool)
  k.timed.push((_t, lit) => (pool.visible = lit))
  taper(k, [[0.42, 1.27, -0.53], [0.6, 1.3, -0.56], [0.85, 1.25, -0.57], [1.05, 1.18, -0.56]], (t) => 0.012 + t * 0.012, brass, { parent: body })
  k.cyl(0.075, 0.02, 0.14, brass, 1.04, 1.18, -0.56, { parent: body, rz: -90 })
  const bulb = k.ball(0.055, k.mat('#1e1a17', { rough: 0.7 }), 0.4, 1.27, -0.53, { parent: body })
  rod(k, [0.25, 0.75, -0.26], [-0.02, 1.2, -0.26], 0.018, black, body)
  const wheelM = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.016, 6, 24), black)
  wheelM.position.set(-0.03, 1.21, -0.26)
  wheelM.rotation.set(0, Math.PI / 2, 0.62, 'YZX')
  body.add(wheelM)
  // номер «Гос. № 1» — спереди и сзади
  const plate = k.mat('#ffffff', { map: signTex('yd-plate', 2.5, 1.0, [{ text: 'Гос. № 1', size: 0.6, color: INK, ls: 0.06 }], { bg: '#ece6d4', border: INK, worn: 0.3, pad: 0.12 }), rough: 0.7 })
  k.plane(0.5, 0.2, plate, 2.0, 0.36, 0, { parent: body, ry: 90 })
  k.plane(0.5, 0.2, plate, -1.94, 0.62, 0.15, { parent: body, ry: -90 })
  k.box(0.06, 0.09, 0.08, k.mat(RED, { rough: 0.4, emissive: RED, emissiveIntensity: 0.7 }), -1.92, 0.82, 0.42, { parent: body })
  k.cyl(0.03, 0.03, 0.3, black, -1.85, 0.28, 0.35, { parent: body, rz: 90 })
  return { root, body, wheels, bulb }
}

interface CarRig {
  state: 'off' | 'run' | 'done'
  x: number
  z: number
  /** Автомобиль уже миновал батюшку. */
  passed: boolean
}

/**
 * Путь автомобиля: из глубины проулка — прямо на зрителя (номер «Гос. № 1» виден в лоб), у самого батюшки —
 * круто вправо, вдоль кооператива и дома Востриковых, и прочь из кадра.
 */
const CAR_PATH = new THREE.CatmullRomCurve3(
  [
    new THREE.Vector3(SIDE_X, 0, -44),
    new THREE.Vector3(SIDE_X, 0, -20),
    new THREE.Vector3(SIDE_X + 0.05, 0, -4),
    new THREE.Vector3(SIDE_X + 0.35, 0, 1.4),
    new THREE.Vector3(SIDE_X + 1.5, 0, 4.2),
    new THREE.Vector3(SIDE_X + 4.4, 0, CAR_Z),
    new THREE.Vector3(4, 0, CAR_Z + 0.1),
    new THREE.Vector3(27, 0, CAR_Z),
  ],
  false,
  'centripetal',
)

interface Puffs {
  emit(x: number, y: number, z: number): void
  burst(x: number, y: number, z: number, n: number): void
}

/** Клубы фиолетового выхлопа: растут, расплываются и тают. */
function puffPool(k: Kit, n: number): Puffs {
  const map = softDisc('#ffffff', 'yd-exhaust')
  const rnd = prng(2027)
  const tints = [VIOLET, '#b48be8', '#8a58cc']
  const P = Array.from({ length: n }, (_, i) => {
    const s = sprite(map, tints[i % tints.length], 0)
    s.visible = false
    k.root.add(s)
    return { s, live: false, age: 0, life: 1, vx: 0, vy: 0, vz: 0, s0: 0.3, s1: 2, o: 0.4 }
  })
  let cur = 0
  const spawn = (x: number, y: number, z: number, big: boolean) => {
    const p = P[cur]
    cur = (cur + 1) % n
    p.live = true
    p.age = 0
    p.life = big ? 7 + rnd() * 4 : 5 + rnd() * 3
    p.vx = (rnd() - 0.5) * (big ? 1.6 : 0.5)
    p.vy = 0.1 + rnd() * 0.25
    p.vz = (rnd() - 0.62) * (big ? 1.4 : 0.8)
    p.s0 = big ? 0.8 : 0.35
    p.s1 = big ? 3.4 + rnd() * 1.6 : 1.9 + rnd() * 1.4
    p.o = big ? 0.44 : 0.38
    p.s.position.set(x, y, z)
    p.s.visible = true
  }
  k.anim((_t, dt) => {
    for (const p of P) {
      if (!p.live) continue
      p.age += dt
      const q = p.age / p.life
      if (q >= 1) {
        p.live = false
        p.s.visible = false
        continue
      }
      const damp = Math.exp(-p.age * 0.9)
      p.s.position.x += p.vx * damp * dt
      p.s.position.y += p.vy * (0.35 + damp) * dt
      p.s.position.z += p.vz * damp * dt
      const sz = p.s0 + (p.s1 - p.s0) * (1 - Math.pow(1 - q, 2.4))
      p.s.scale.set(sz * 1.3, sz, 1)
      p.s.material.opacity = p.o * smooth(0, 0.05, q) * Math.pow(1 - q, 1.3)
    }
  })
  return {
    emit: (x, y, z) => spawn(x, y, z, false),
    burst: (x, y, z, cnt) => {
      for (let i = 0; i < cnt; i++) spawn(x + (rnd() - 0.5) * 1.4, y + rnd() * 0.9, z + (rnd() - 0.5) * 1.1, true)
    },
  }
}

/** Автомобиль: проезд по флагу car=go, выхлоп, гудок (fx car). */
function carRig(k: Kit, puffs: Puffs, lantern: THREE.Group): CarRig {
  const car = buildCar(k)
  car.root.visible = false
  const total = CAR_PATH.getLength()
  // где путь ближе всего к батюшке
  let uClose = 0
  {
    let best = 1e9
    const v = new THREE.Vector3()
    for (let i = 0; i <= 400; i++) {
      CAR_PATH.getPointAt(i / 400, v)
      const d = Math.hypot(v.x - CROSS[0], v.z - CROSS[1])
      if (d < best) {
        best = d
        uClose = i / 400
      }
    }
  }
  const at = new THREE.Vector3()
  const tan = new THREE.Vector3()
  const pose = (u: number) => {
    CAR_PATH.getPointAt(u, at)
    CAR_PATH.getTangentAt(u, tan)
    return Math.atan2(-tan.z, tan.x)
  }
  // шофёр за рулём (левый руль — ближе к зрителю)
  const ch = doll(k, CHAUFFEUR, -0.16, -0.26, { sit: true, seat: 0.46, turn: 90, armL: [62, -10, 30, 0], armR: [62, -10, 30, 0], head: [0, -2, 0] }, { parent: car.body })
  ch.root.position.y = 0.4
  ch.life = 0.5
  for (const c of ch.pelvis.children) if (c instanceof THREE.LOD) c.visible = false
  {
    // очки-консервы на картузе
    const s = 1.72 / 1.75
    const gg = k.group(0, 0.112 * s, 0.07 * s, { parent: ch.head, rx: -32 })
    const rim = k.mat('#3a3128', { rough: 0.5, metal: 0.4 })
    const lensM = k.mat('#9fb4b8', { rough: 0.1, metal: 0.5 })
    for (const sx of [-1, 1]) {
      k.cyl(0.026, 0.026, 0.03, rim, sx * 0.034, 0, 0.0, { parent: gg, rx: 90, seg: 14 })
      const l = new THREE.Mesh(new THREE.CircleGeometry(0.021, 14), lensM)
      l.position.set(sx * 0.034, 0, 0.031)
      gg.add(l)
    }
    const strap = new THREE.Mesh(new THREE.TorusGeometry(0.105, 0.007, 5, 28, Math.PI * 1.25), k.mat('#2a241e', { rough: 0.8 }))
    strap.rotation.set(Math.PI / 2, 0, -Math.PI * 0.125)
    strap.position.set(0, 0, -0.09)
    gg.add(strap)
  }
  const rig: CarRig = { state: 'off', x: SIDE_X, z: -44, passed: false }
  let want = false
  let t0 = -1
  let acc = 0
  let yaw0 = pose(0)
  // выхлопная труба — сзади справа; её место в мире при повороте yaw
  const pipe = (yaw: number): V3 => [at.x - 2.2 * Math.cos(yaw) + 0.35 * Math.sin(yaw), 0.32, at.z + 2.2 * Math.sin(yaw) + 0.35 * Math.cos(yaw)]
  k.flagHooks.push((f) => {
    const on = f.car === 'go'
    if (on && !want) {
      rig.state = 'run'
      rig.passed = false
      t0 = -1
      // сразу — в начало пути, в глубину проулка
      yaw0 = pose(0)
      car.root.position.set(at.x, 0, at.z)
      car.root.rotation.y = yaw0
      rig.x = at.x
      rig.z = at.z
    }
    if (!on) rig.state = 'off'
    want = on
    car.root.visible = rig.state === 'run'
  })
  k.anim((t, dt) => {
    if (rig.state !== 'run') return
    if (t0 < 0) {
      t0 = t
      yaw0 = pose(0)
    }
    const s = (t - t0) * CAR_V
    const u = s / total
    if (u >= 1) {
      rig.state = 'done'
      car.root.visible = false
      return
    }
    const yaw = pose(u)
    let dy = yaw - yaw0
    while (dy > Math.PI) dy -= Math.PI * 2
    while (dy < -Math.PI) dy += Math.PI * 2
    const rate = dt > 0 ? dy / dt : 0
    yaw0 = yaw
    rig.x = at.x
    rig.z = at.z
    // мостки поперёк устья проулка: машину встряхивает
    const bump = Math.max(0, 1 - Math.abs(at.z - 1.0) / 1.4) * (u < uClose + 0.05 ? 1 : 0)
    car.root.position.set(at.x, 0.05 * bump, at.z)
    car.root.rotation.y = yaw
    for (const w of car.wheels) w.rotation.z = -s / 0.435
    for (const w of car.wheels.slice(0, 2)) w.rotation.y = clamp(rate * 0.32, -0.55, 0.55)
    car.body.position.y = Math.sin(t * 17) * 0.012 + Math.sin(t * 5.3) * 0.01 + bump * Math.sin(t * 40) * 0.02
    car.body.rotation.x = clamp(-rate * 0.03, -0.06, 0.06) + Math.sin(t * 7.7) * 0.01
    ch.v.headY = clamp(rate * 12, -30, 30) + Math.sin(t * 0.9) * 5
    acc += dt
    while (acc > 0.05) {
      acc -= 0.05
      const [px, py, pz] = pipe(yaw)
      puffs.emit(px, py, pz)
    }
    if (!rig.passed && u > uClose) {
      // мимо батюшки — и клуб фиолетового тумана
      rig.passed = true
      const [px, , pz] = pipe(yaw)
      puffs.burst(px, 0.5, pz, 14)
    }
  })
  // гудок: груша клаксона, фонарь вздрагивает, клуб выхлопа
  let last = 2
  k.fx('car', 1.4, (p) => {
    if (p < last) {
      if (rig.state === 'run') puffs.burst(rig.x, 0.5, rig.z, 8)
      else puffs.burst(CROSS[0] - 0.8, 0.5, CROSS[1] + 1.2, 8)
    }
    last = p
    car.bulb.scale.setScalar(1 - 0.45 * Math.sin(Math.min(1, p * 4) * Math.PI))
    lantern.rotation.z = Math.sin(p * 30) * 0.12 * (1 - p)
  })
  return rig
}

/** Фиолетовый туман, что стоит на перекрёстке (fog=1), и свежий клуб (fx fog). */
function fogCloud(k: Kit, puffs: Puffs, where: () => P2): void {
  const map = softDisc('#ffffff', 'yd-fog')
  const rnd = prng(77)
  const ps = Array.from({ length: 18 }, (_, i) => {
    const s = sprite(map, i % 3 ? VIOLET : '#b994ec', 0)
    const a = rnd() * Math.PI * 2
    const r = 0.3 + rnd() * 2.3
    const base = new THREE.Vector3(CROSS[0] + Math.cos(a) * r * 1.4, 0.3 + rnd() * 1.9, CROSS[1] + 0.5 + Math.sin(a) * r * 0.7)
    const sz = 2.0 + rnd() * 2.4
    s.scale.set(sz * 1.3, sz, 1)
    s.position.copy(base)
    s.visible = false
    k.root.add(s)
    return { s, base, ph: rnd() * 6, o: 0.2 + rnd() * 0.14 }
  })
  let on = false
  let amt = 0
  k.flagHooks.push((f) => (on = f.fog === '1' || f.fyodor === 'fog'))
  k.anim((t, dt) => {
    amt += ((on ? 1 : 0) - amt) * Math.min(1, dt * 1.2)
    for (const p of ps) {
      p.s.visible = amt > 0.01
      if (!p.s.visible) continue
      p.s.position.set(p.base.x + Math.sin(t * 0.21 + p.ph) * 0.7, p.base.y + Math.sin(t * 0.33 + p.ph * 2) * 0.18, p.base.z + Math.cos(t * 0.17 + p.ph) * 0.4)
      p.s.material.opacity = p.o * amt * (0.8 + 0.2 * Math.sin(t * 0.6 + p.ph))
    }
  })
  let last = 2
  k.fx('fog', 2.5, (p) => {
    if (p < last) {
      const [x, z] = where()
      puffs.burst(x + 0.6, 0.4, z + 0.9, 16)
    }
    last = p
  })
}

// ───────────── отец Федор в переулке ─────────────

const LANE = ['walk', 'cross', 'dodge', 'fog', 'gallop', 'glue']
const STROLL: Pose = { bow: 3, lean: 0, twist: 0, head: [0, -2, 0], armL: [8, 8, 20, 0], armR: [8, 8, 20, 0] }

function fyodorLane(k: Kit, car: CarRig, wicket: THREE.Group): () => P2 {
  const fy = doll(k, FYODOR_STREET, -16, SIDE_Z, { turn: 90, ...STROLL })
  k.talker('fyodor', fy)
  fy.root.visible = false
  // эмалированная мисочка с мучным клейстером и кисть
  const bowl = k.group()
  k.lathe([[0, 0], [0.05, 0], [0.085, 0.03], [0.1, 0.066], [0.093, 0.068], [0.078, 0.036], [0.045, 0.013], [0, 0.013]], k.mat('#ebe8dd', { rough: 0.3 }), 0, 0, 0, { parent: bowl })
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.097, 0.006, 6, 24), k.mat('#3e5a7c', { rough: 0.4 }))
  rim.rotation.x = Math.PI / 2
  rim.position.y = 0.067
  bowl.add(rim)
  k.cyl(0.082, 0.082, 0.01, k.mat('#e7dfc8', { rough: 0.5 }), 0, 0.045, 0, { parent: bowl })
  bowl.visible = false
  const brush = k.group(0, -0.05, 0.02, { parent: fy.armR.c, rx: 20 })
  k.cyl(0.011, 0.011, 0.2, k.mat('#a07850', { rough: 0.7 }), 0, -0.2, 0, { parent: brush })
  k.box(0.06, 0.07, 0.025, k.mat('#d8ccb0', { rough: 1 }), 0, -0.27, 0, { parent: brush })
  brush.visible = false

  let st = ''
  let prev = ''
  let rec = 0
  let baseY = 0
  const anchor: P2 = [CROSS[0], CROSS[1]]
  let gal: { path: P2[]; i: number; ph: number; done: boolean } | null = null
  const cue = new Cue()
  const tmp = new THREE.Vector3()
  const ground = (x: number, z: number) => (z > WALK_Z0 - 0.05 && z < WALK_Z1 + 0.05 && x > -39 && x < 19 ? WALK_H : 0)
  const atCross = () => Math.hypot(fy.root.position.x - CROSS[0], fy.root.position.z - CROSS[1]) < 0.6

  const enter = (s: string) => {
    const id = cue.next()
    fy.sway = 0
    bowl.visible = brush.visible = s === 'glue'
    gal = null
    wicket.rotation.y = 0
    const was = LANE.includes(prev) && prev !== 'glue'
    switch (s) {
      case 'walk':
        fy.place(-15, SIDE_Z, 90).set(STROLL)
        void fy.walkTo(-10.2, SIDE_Z, 0.45)
        break
      case 'cross':
        if (!was || Math.hypot(fy.root.position.x + 10.2, fy.root.position.z - SIDE_Z) > 2.5) fy.place(-11.0, SIDE_Z, 90)
        fy.set(STROLL)
        void fy.walkTo(CROSS[0], CROSS[1], 0.45).then(() => {
          if (cue.live(id)) void fy.pose({ turn: 24 }, 0.8)
        })
        break
      case 'dodge':
        rec = 0
        if (!atCross()) fy.place(CROSS[0], CROSS[1])
        else fy.place(fy.root.position.x, fy.root.position.z)
        anchor[0] = fy.root.position.x
        anchor[1] = fy.root.position.z
        fy.set({ ...STROLL, turn: 60 })
        break
      case 'fog':
        if (!atCross()) fy.place(CROSS[0], CROSS[1])
        else fy.place(fy.root.position.x, fy.root.position.z)
        fy.set({ turn: 40, bow: 4, lean: 0, head: [0, -4, 0], armR: ARMS.hat, armL: [58, 22, 24, 0] })
        fy.sway = 1.6
        break
      case 'gallop': {
        const p = fy.root.position
        const from: P2 = was ? [p.x, p.z] : CROSS
        fy.place(from[0], from[1]).set({ ...STROLL, bow: 12 })
        gal = { path: [[-5.6, 2.3], [GATE[0] - 0.2, 1.35], GATE], i: 0, ph: 0, done: false }
        break
      }
      case 'glue':
        // слева-спереди от столба, вполоборота к нему: кисть — в правой руке, ближней к зрителю
        fy.place(GLUE_POLE - 0.55, POLE_Z + 0.44, 128).set({ bow: 6, lean: 0, twist: 0, head: [0, -6, 0], armL: [44, -22, 96, -36], armR: [100, -4, 34, 0] })
        break
    }
    baseY = ground(fy.root.position.x, fy.root.position.z)
  }

  k.flagHooks.push((f) => {
    const s = LANE.includes(f.fyodor) ? f.fyodor : ''
    fy.root.visible = s !== ''
    if (s === st) return
    prev = st
    st = s
    if (s) enter(s)
  })

  k.anim((t, dt) => {
    if (!st) return
    const p = fy.root.position
    let hop = 0
    switch (st) {
      case 'walk':
      case 'cross':
        // «рассеянно глядя по сторонам и смущенно улыбаясь»: голова ходит то вправо, то влево, изредка кивок
        fy.v.headY = Math.sin(t * 0.55) * 36 + Math.sin(t * 1.6) * 5
        fy.v.headX = -3 + Math.pow(Math.max(0, Math.sin(t * 0.37)), 12) * 16
        fy.v.headZ = Math.sin(t * 0.4) * 7
        break
      case 'dodge': {
        // пока автомобиль далеко — ничего не видит, глядит по сторонам; вблизи — отпрянул, руки вверх,
        // корпусом — вполоборота к проулку, головой — вслед машине
        let target = 0.75
        let look = 20
        let head = 0
        if (car.state === 'run' && !car.passed) {
          const dx = car.x - anchor[0]
          const dz = car.z - anchor[1]
          target = smooth(11, 3.2, Math.hypot(dx, dz))
          const w = smooth(0.05, 0.4, target)
          look = lerp(60 + Math.sin(t * 0.55) * 30, -48, w)
          let a = Math.atan2(dx, dz) / D2R - fy.v.turn
          while (a > 180) a -= 360
          while (a < -180) a += 360
          head = clamp(a, -55, 55) * w
        } else if (car.state === 'off') look = 60
        rec += (target - rec) * Math.min(1, dt * (target > rec ? 12 : 3))
        const tr = Math.sin(t * 31) * 0.8 * rec
        let dl = look - fy.v.turn
        while (dl > 180) dl -= 360
        while (dl < -180) dl += 360
        fy.v.turn += dl * Math.min(1, dt * 8)
        fy.v.bow = -15 * rec
        fy.v.lean = -5 * rec
        fy.v.armL0 = lerp(8, 140, rec)
        fy.v.armL1 = lerp(8, 34, rec)
        fy.v.armL2 = lerp(20, 42, rec)
        fy.v.armR0 = lerp(8, 152, rec)
        fy.v.armR1 = lerp(8, 24, rec)
        fy.v.armR2 = lerp(20, 30, rec)
        fy.v.headX = -14 * rec + tr
        fy.v.headY = head
        // отшатнулся прочь от колеи — вправо и назад
        p.x = anchor[0] + 0.26 * rec
        p.z = anchor[1] - 0.2 * rec
        break
      }
      case 'fog':
        // заблудился в тумане: озирается, шарит рукой, держит шляпу
        fy.v.turn = 40 + Math.sin(t * 0.33) * 62
        fy.v.headY = Math.sin(t * 0.8 + 1) * 28
        fy.v.headX = -4 + Math.sin(t * 0.5) * 6
        fy.v.armL0 = 58 + Math.sin(t * 1.1) * 14
        fy.v.armL1 = 22 + Math.sin(t * 0.7) * 12
        break
      case 'gallop': {
        const g = gal
        if (!g) break
        if (!g.done) {
          const [tx, tz] = g.path[g.i]
          const dx = tx - p.x
          const dz = tz - p.z
          const dist = Math.hypot(dx, dz)
          const step = 2.1 * dt
          if (dist <= step) {
            p.x = tx
            p.z = tz
            g.i++
            if (g.i >= g.path.length) {
              g.done = true
              fy.set({ turn: 180, bow: 6, lean: 0, head: [0, -4, 0], armL: [8, 8, 20, 0], armR: [30, 10, 50, 0] })
              wicket.rotation.y = -0.5
            }
          } else {
            p.x += (dx / dist) * step
            p.z += (dz / dist) * step
            fy.v.turn = Math.atan2(dx, dz) / D2R
          }
          if (!g.done) {
            // «фривольным полугалопом»: подскок на каждом шаге, корпус вперёд, руки взлетают
            g.ph += dt * 2.7
            const s = Math.sin(g.ph * Math.PI)
            hop = Math.abs(s) * 0.17
            fy.v.bow = 13 + Math.cos(g.ph * Math.PI * 2) * 6
            fy.v.lean = s * 6
            fy.v.armL0 = 34 + s * 30
            fy.v.armR0 = 34 - s * 30
            fy.v.armL1 = fy.v.armR1 = 22
            fy.v.armL2 = fy.v.armR2 = 44
            fy.v.headX = -4 - Math.abs(s) * 7
          }
        } else {
          // запыхался у калитки
          fy.v.bow = 6 + Math.max(0, Math.sin(t * 5)) * 4
        }
        break
      }
      case 'glue':
        // мажет клейстером и разглаживает листок
        fy.v.armR0 = 100 + Math.sin(t * 3.4) * 14
        fy.v.armR1 = -4 + Math.sin(t * 1.7) * 10
        fy.v.headX = -4 + Math.sin(t * 3.4) * 2
        fy.armL.c.updateWorldMatrix(true, false)
        fy.armL.c.localToWorld(tmp.set(0, -0.06, 0.03))
        bowl.position.copy(tmp)
        bowl.rotation.y = fy.v.turn * D2R
        break
    }
    baseY += (ground(p.x, p.z) - baseY) * Math.min(1, dt * 10)
    p.y = baseY + hop
  })
  return () => [fy.root.position.x, fy.root.position.z]
}

// ───────────── B. двор ─────────────

function yardGround(k: Kit): void {
  k.plane(40, 84, k.texN(earthTex(), 7, 14, { rough: 1 }), 44, 0.008, 28, { rx: -90, receive: true })
  // утоптанная тропа от сеней к воротам и к яме
  const path = new THREE.MeshStandardMaterial({ color: '#5a4c3a', roughness: 1, transparent: true, opacity: 0.45, depthWrite: false })
  for (const [x, z, sx, sz, r] of [[37.5, 3.6, 2.6, 0.7, -0.4], [43.5, 2.6, 4.4, 0.8, 0.15], [47.6, 3.6, 1.0, 2.2, 0.5]] as const) {
    const m = new THREE.Mesh(new THREE.CircleGeometry(1, 24), path)
    m.rotation.set(-Math.PI / 2, 0, r)
    m.scale.set(sx, sz, 1)
    m.position.set(x, 0.012, z)
    m.receiveShadow = true
    k.root.add(m)
  }
  // бурьян вдоль заборов и стен
  const wm = k.mat('#5a5a36', { rough: 1, side: THREE.DoubleSide })
  const g = k.group()
  const spots: P2[] = []
  for (let i = 0; i < 90; i++) spots.push([29.9 + k.rnd() * 0.6, 0.6 + k.rnd() * 12.5])
  for (let i = 0; i < 90; i++) spots.push([56.2 + k.rnd() * 0.7, 0.6 + k.rnd() * 12.5])
  for (let i = 0; i < 40; i++) spots.push([43.4 + k.rnd() * 2.0, 0.15 + k.rnd() * 0.3])
  for (const [x, z] of spots) {
    const hh = 0.15 + k.rnd() * 0.5
    k.cyl(0.003, 0.025 + k.rnd() * 0.02, hh, wm, x, 0, z, { parent: g, rz: (k.rnd() - 0.5) * 40, rx: (k.rnd() - 0.5) * 30, seg: 4 })
  }
  k.bake(g)
}

/** Забор вдоль оси Z. */
function sideFence(k: Kit, x: number, z0: number, z1: number, h: number, m: THREE.Material): void {
  const g = fence(k, 0, z1 - z0, 0, h, m, { jitter: 0.1, gap: 0.04 })
  g.position.set(x, 0, z0)
  g.rotation.y = -Math.PI / 2
}

/** Задняя стена дома Востриковых и сени с распахнутой дверью; возвращает верх трубы. */
function houseBack(k: Kit): V3 {
  const { x0, w } = YH
  const P = 0.45
  const H = 2.9
  const g = k.group(x0, 0, 0)
  const logs = k.tex(logTex(), [3.2, 2.6], { rough: 1 })
  const wins: P2[] = [[1.35, 0.9], [8.1, 0.9]]
  wall(k, w, H, logs, 0, P, 0, wins.map(([x, ww]) => [x, 1.0, ww, 1.2] as [number, number, number, number]), { parent: g, thick: 0.34 })
  k.box(w + 0.12, P, 0.42, k.mat('#8a7c66', { rough: 1 }), w / 2, 0, 0.13 - 0.21, { parent: g })
  const logBox = k.texN(logTex(), 3, 1, { rough: 1 })
  k.box(0.34, H + P, 7.5, logBox, 0.17, 0, -3.75, { parent: g })
  k.box(0.34, H + P, 7.5, logBox, w - 0.17, 0, -3.75, { parent: g })
  k.box(w - 0.6, H, 0.1, k.mat('#2b2420', { rough: 1 }), w / 2, P, -1.3, { parent: g })
  const endM = k.mat('#6a4e34', { rough: 1 })
  logEnds(k, g, 0, P, 8, endM)
  logEnds(k, g, w + 0.62, P, 8, endM)
  const tin = k.texN(roofTin('#4f4740'), 5, 2, { rough: 0.75, metal: 0.2 })
  roof(k, w, 7.5, 2.4, tin, 0, P + H, 0, { parent: g, over: 0.5 })
  const gm = k.texN(planks('#76604a', { dir: 'v', n: 10, worn: 0.8, key: 'vgable' }), 2, 1, { rough: 1 })
  gableEnd(k, 7.5, 2.4, gm, 0.25, P + H, 0, g)
  gableEnd(k, 7.5, 2.4, gm, w, P + H, 0, g)
  k.box(0.62, 1.7, 0.62, k.tex(brickTex(), [1.08, 1.2], { rough: 0.95 }), w * 0.36, P + H + 1.1, -4.3, { parent: g })
  const fr = k.mat('#d8ccb0', { rough: 0.9 })
  for (const [x, ww] of wins) {
    windowUnit(k, ww, 1.2, x, P + 1.0, 0, { parent: g, frame: fr, cols: 2, rows: 2 })
    casing(k, g, x, P + 1.0, ww, 1.2, '#cdbf9e')
  }
  // кадка для дождевой воды на углу
  const tub = k.texN(planks('#5e4a34', { dir: 'v', n: 12, worn: 1, key: 'tub' }), 2, 1, { rough: 1 })
  k.cyl(0.36, 0.32, 0.8, tub, w - 0.5, 0, 0.55, { parent: g, seg: 16 })
  k.cyl(0.3, 0.3, 0.01, k.mat('#2a3236', { rough: 0.1, metal: 0.3 }), w - 0.5, 0.74, 0.55, { parent: g, seg: 16 })
  // сени: дощатая пристройка, крыша-навес, дверь настежь, крылечко в две ступени
  const s = k.group(SENI.x0 - x0, 0, 0, { parent: g })
  const sw = SENI.x1 - SENI.x0
  const d = SENI.d
  const pl = k.tex(planks('#857052', { dir: 'v', n: 10, worn: 0.9, key: 'seni' }), [2.2, 2.4], { rough: 1 })
  const plBox = k.texN(planks('#7a6648', { dir: 'v', n: 10, worn: 0.9, key: 'seni2' }), 2, 1, { rough: 1 })
  wall(k, sw, SENI.h, pl, 0, 0, d, [[1.5, SENI.floor, 1.35, 2.0], [3.45, 1.2, 0.75, 0.6]], { parent: s, thick: 0.1 })
  k.box(0.1, SENI.h + 0.45, d, plBox, 0.05, 0, d / 2, { parent: s })
  k.box(0.1, SENI.h + 0.45, d, plBox, sw - 0.05, 0, d / 2, { parent: s })
  k.box(sw - 0.2, SENI.floor, d - 0.1, k.texN(planks('#8a7454', { dir: 'h', n: 8, worn: 1, key: 'senifl' }), 1, 2, { rough: 1 }), sw / 2, 0, d / 2, { parent: s })
  const rl = Math.hypot(d + 0.5, 0.8)
  const rf = k.box(sw + 0.5, 0.08, rl, k.mat('#4a443c', { rough: 0.85, metal: 0.15 }), sw / 2, 0, 0, { parent: s })
  rf.geometry.translate(0, 0, rl / 2)
  rf.position.set(sw / 2, SENI.h + 0.82, -0.05)
  rf.rotation.x = Math.atan2(0.8, d + 0.5)
  windowUnit(k, 0.75, 0.6, 3.45, 1.2, d, { parent: s, frame: fr, cols: 2, rows: 2, depth: 0.08 })
  const leaf = k.group(1.5, SENI.floor, d + 0.02, { parent: s, ry: -105 })
  k.box(1.32, 1.98, 0.05, k.texN(planks('#6a5438', { dir: 'v', n: 6, worn: 0.9, key: 'senid' }), 1, 1, { rough: 1 }), 0.66, 0, 0, { parent: leaf })
  k.box(1.25, 0.1, 0.04, k.mat('#4e3e2a', { rough: 1 }), 0.66, 0.4, 0.04, { parent: leaf })
  k.box(1.25, 0.1, 0.04, k.mat('#4e3e2a', { rough: 1 }), 0.66, 1.5, 0.04, { parent: leaf })
  const step = k.mat('#7a6446', { rough: 1 })
  k.box(1.7, 0.18, 0.85, step, 2.175, 0, d + 0.42, { parent: s })
  k.box(1.55, 0.18, 0.45, step, 2.175, 0.18, d + 0.22, { parent: s })
  // в сенях: лавка, ведра, коромысло на стене
  k.box(0.35, 0.45, 2.2, k.mat('#6a5640', { rough: 1 }), 0.32, SENI.floor, 1.4, { parent: s })
  const zinc = k.mat('#8a8d88', { rough: 0.4, metal: 0.6 })
  k.cyl(0.14, 0.11, 0.28, zinc, 0.3, SENI.floor + 0.45, 0.6, { parent: s })
  k.cyl(0.14, 0.11, 0.28, zinc, 0.32, SENI.floor + 0.45, 1.0, { parent: s })
  taper(k, [[0.12, 2.0, 0.4], [0.12, 2.12, 1.2], [0.12, 2.0, 2.0]], 0.025, k.mat('#6a4a2a', { rough: 0.8 }), { parent: s })
  k.bake(g)
  return [x0 + w * 0.36, P + H + 2.9, -4.3]
}

/** Мыло: «мраморное стирочное», пуды его — штабелями в сенях; мокнет, расползается, течёт на крыльцо. */
function soapHeaps(k: Kit): void {
  const g = k.group()
  const tex = marbleTex('yd-soap', '#a8a28f', '#5a5446', 12, 18)
  const fresh = k.mat('#ffffff', { map: tex, rough: 0.32 })
  const rotten = new THREE.MeshStandardMaterial({ map: tex, color: '#cfc7a8', roughness: 0.2 })
  const crust = k.mat('#d6d1bf', { rough: 0.9 })
  const rnd = prng(31)
  const bar = (x: number, y: number, z: number, ry: number, m: THREE.Material, sag = 0) => {
    const b = k.box(0.22 * (1 + sag * 0.25), 0.09 * (1 - sag * 0.25), 0.12 * (1 + sag * 0.25), m, x, y, z, { parent: g, ry, rz: (rnd() - 0.5) * sag * 20 })
    return b
  }
  // штабели клетью
  const stack = (cx: number, cz: number, layers: number, ry: number) => {
    for (let l = 0; l < layers; l++) {
      const rot = l % 2 ? ry + 90 : ry
      for (let i = 0; i < 3; i++) {
        const off = (i - 1) * 0.12
        const a = rot * D2R
        const sag = l < 2 ? 0.6 + rnd() * 0.4 : rnd() * 0.3
        bar(cx + Math.sin(a + Math.PI / 2) * off, SENI.floor + l * 0.072 * (1 - sag * 0.2), cz + Math.cos(a + Math.PI / 2) * off, rot + (rnd() - 0.5) * 6, l < 2 ? rotten : fresh, sag)
      }
    }
  }
  stack(34.85, 1.2, 9, 8)
  stack(35.35, 2.0, 7, -6)
  stack(35.9, 1.15, 10, 2)
  stack(36.6, 1.8, 6, 12)
  stack(34.4, 2.3, 5, -14)
  stack(37.1, 1.0, 8, 4)
  // осевшая куча у порога и на крыльце
  for (let i = 0; i < 26; i++) {
    const x = 34.75 + rnd() * 1.1
    const z = 2.55 + rnd() * 0.42
    bar(x, SENI.floor + rnd() * 0.1, z, rnd() * 180, rnd() < 0.6 ? rotten : fresh, 0.5 + rnd() * 0.5)
  }
  for (let i = 0; i < 9; i++) bar(34.8 + rnd() * 1.0, 0.36, 3.05 + rnd() * 0.3, rnd() * 180, rotten, 0.7 + rnd() * 0.3)
  for (let i = 0; i < 6; i++) bar(34.9 + rnd() * 0.9, 0.18, 3.55 + rnd() * 0.25, rnd() * 180, rotten, 0.9)
  for (let i = 0; i < 8; i++) bar(34.3 + rnd() * 2.2, 0.0, 3.95 + rnd() * 0.6, rnd() * 180, rotten, 0.8 + rnd() * 0.2)
  // белёсые выцветы на верхних кусках
  for (let i = 0; i < 14; i++) k.box(0.1 + rnd() * 0.08, 0.008, 0.06 + rnd() * 0.05, crust, 34.5 + rnd() * 2.6, SENI.floor + 0.5 + rnd() * 0.25, 1.0 + rnd() * 1.2, { parent: g, ry: rnd() * 180 })
  k.bake(g)
  // мыльные лужи: на полу, на ступенях, у крыльца
  const slime = new THREE.MeshStandardMaterial({ color: '#b9b4a0', roughness: 0.08, metalness: 0.15, transparent: true, opacity: 0.55, depthWrite: false })
  const puddles = k.group()
  for (const [x, y, z, sx, sz] of [[35.4, SENI.floor + 0.004, 2.6, 0.9, 0.35], [35.3, 0.364, 3.25, 0.7, 0.2], [35.2, 0.184, 3.6, 0.6, 0.15], [35.4, 0.014, 4.25, 1.3, 0.55], [36.3, 0.014, 4.6, 0.5, 0.3]] as const) {
    const m = new THREE.Mesh(new THREE.CircleGeometry(1, 20), slime)
    m.rotation.x = -Math.PI / 2
    m.scale.set(sx, sz, 1)
    m.position.set(x, y, z)
    puddles.add(m)
  }
  // капли с порога
  for (let i = 0; i < 5; i++) k.cyl(0.006, 0.012, 0.06 + rnd() * 0.08, slime, 34.9 + i * 0.22, 0.24, 3.02, { parent: puddles })
  g.add(puddles)
  k.when((f) => f.soap === '1', g)
}

/** Задняя стена кооператива: дверь (заперта на переучет или открыта), ящики, пустые бочки. */
function coopBack(k: Kit): void {
  const { x0, w } = YC
  const h = 4.0
  const g = k.group(x0, 0, 0)
  const brick = k.tex(brickTex(), [1.08, 1.2], { rough: 0.95 })
  const brickBox = k.texN(brickTex(), 6, 3.6, { rough: 0.95 })
  const dl = COOP_DOOR - x0 - 0.8
  wall(k, w, h, brick, 0, 0, 0, [[dl, 0.22, 1.6, 2.3], [0.7, 1.7, 0.75, 0.85], [w - 1.45, 1.7, 0.75, 0.85]], { parent: g, thick: 0.4 })
  k.box(0.4, h + 0.4, 8, brickBox, 0.2, 0, -4, { parent: g })
  k.box(0.4, h + 0.4, 8, brickBox, w - 0.2, 0, -4, { parent: g })
  k.box(w + 0.3, 0.3, 0.5, k.mat('#6a4a3a', { rough: 1 }), w / 2, h, 0.05, { parent: g })
  k.box(w, 0.2, 8.4, k.mat('#3e3832', { rough: 0.9 }), w / 2, h + 0.3, -4, { parent: g, rx: -4 })
  // нутро склада за дверью: полки, мешки, бочки
  const dark = k.mat('#1e1a16', { rough: 1 })
  k.box(1.8, 2.5, 0.1, dark, COOP_DOOR - x0, 0, -2.6, { parent: g })
  k.box(1.8, 0.05, 2.4, k.mat('#3a3028', { rough: 1 }), COOP_DOOR - x0, 0.2, -1.4, { parent: g })
  const shelf = k.mat('#4a3a2a', { rough: 1 })
  for (const y of [0.9, 1.5, 2.1]) k.box(1.6, 0.04, 0.4, shelf, COOP_DOOR - x0, y, -2.35, { parent: g })
  for (let i = 0; i < 6; i++) k.box(0.18, 0.22, 0.2, k.mat(i % 2 ? '#8a6a44' : '#a08a64', { rough: 1 }), COOP_DOOR - x0 - 0.6 + i * 0.24, 0.94 + (i % 3) * 0.6, -2.35, { parent: g })
  k.ball(0.28, k.mat('#a8987a', { rough: 1 }), COOP_DOOR - x0 + 0.45, 0.45, -1.8, { parent: g, scale: [1, 0.8, 0.9] })
  // решётки на окошках
  const iron = k.mat('#2a2622', { rough: 0.5, metal: 0.5 })
  for (const wx of [0.7, w - 1.45]) {
    k.box(0.75, 0.85, 0.06, k.mat('#2c3438', { rough: 0.3, metal: 0.2 }), wx + 0.375, 1.7, -0.25, { parent: g })
    for (let i = 1; i < 4; i++) k.box(0.025, 0.85, 0.025, iron, wx + i * 0.19, 1.7, 0.02, { parent: g })
  }
  // дверная коробка, приступок-скат для бочек
  const wood = k.mat('#5a4836', { rough: 1 })
  k.box(1.8, 0.12, 0.12, wood, COOP_DOOR - x0, 2.5, 0.04, { parent: g })
  for (const s of [-1, 1]) k.box(0.1, 2.3, 0.1, wood, COOP_DOOR - x0 + s * 0.85, 0.22, 0.04, { parent: g })
  k.box(2.2, 0.22, 0.9, k.texN(planks('#7a6446', { dir: 'h', n: 5, worn: 1, key: 'stoop' }), 1, 1, { rough: 1 }), COOP_DOOR - x0, 0, 0.45, { parent: g })
  const ramp = k.box(1.3, 0.05, 0.9, wood, COOP_DOOR - x0, 0, 1.25, { parent: g })
  ramp.rotation.x = 0.24
  // ящики и пустые бочки у стены
  const crate = k.texN(planks('#9a8058', { dir: 'h', n: 4, worn: 0.9, key: 'crate' }), 1, 1, { rough: 1 })
  for (const [x, y, z, ry] of [[0.6, 0, 0.45, 4], [1.25, 0, 0.5, -6], [0.9, 0.5, 0.48, 10], [1.9, 0, 0.45, 0]] as const) k.box(0.6, 0.5, 0.6, crate, x, y, z, { parent: g, ry })
  k.bake(g)
  const kegs = k.group()
  for (const [x, z] of [[49.0, 0.55], [49.75, 0.5], [50.35, 0.9]] as P2[]) barrelMesh(k, x, 0, z, kegs)
  k.bake(kegs)
  // створки двери — открыты или заперты
  const leafM = k.texN(planks('#5a4430', { dir: 'v', n: 5, worn: 0.9, key: 'coopdoor' }), 1, 1, { rough: 1 })
  const leafL = k.group(COOP_DOOR - 0.8, 0.22, 0.02)
  const leafR = k.group(COOP_DOOR + 0.8, 0.22, 0.02)
  k.box(0.8, 2.28, 0.06, leafM, 0.4, 0, 0, { parent: leafL })
  k.box(0.8, 2.28, 0.06, leafM, -0.4, 0, 0, { parent: leafR })
  for (const [lf, s] of [[leafL, 1], [leafR, -1]] as const) {
    k.box(0.76, 0.1, 0.03, wood, s * 0.4, 0.5, 0.045, { parent: lf })
    k.box(0.76, 0.1, 0.03, wood, s * 0.4, 1.7, 0.045, { parent: lf })
  }
  const closed = k.group(COOP_DOOR, 0, 0.06)
  // засов поперёк створок и висячий замок — медный, чтобы ловил свет
  const lockM = k.mat('#b08a4a', { rough: 0.3, metal: 0.65 })
  k.box(1.1, 0.09, 0.04, k.mat('#5a5048', { rough: 0.45, metal: 0.55 }), 0, 1.3, 0, { parent: closed })
  k.box(0.15, 0.19, 0.06, lockM, 0.0, 1.06, 0.04, { parent: closed })
  const shackle = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.012, 6, 14, Math.PI), lockM)
  shackle.position.set(0, 1.25, 0.04)
  closed.add(shackle)
  // «заперт уже три недели по случаю переучета товаров»
  board(k, signTex('yd-pereuchet', 1.4, 0.8, [{ text: 'ПЕРЕУЧЕТ', size: 0.28, color: INK, ls: 0.08 }, { text: 'ТОВАРОВ', size: 0.17, color: RED, weight: 500, ls: 0.1 }], { bg: '#e8e0c6', worn: 0.8 }), 0.56, 0.32, -0.42, 1.72, 0.03, { parent: closed, rz: -4, frame: '#d8cdb0' })
  // «…открылся, и работники прилавка … выкатили на задний двор … бочку»: с бочкой дверь всегда настежь
  const shut = (f: Record<string, string>) => f.coop === 'closed' && f.barrel !== 'roll' && f.barrel !== 'dump'
  k.when(shut, closed)
  k.flagHooks.push((f) => {
    const s = shut(f)
    leafL.rotation.y = s ? 0 : -1.95
    leafR.rotation.y = s ? 0 : 1.95
  })
}

/** Бочка: клёпки (развёртка доской), обручи. */
function barrelGeo(k: Kit): { body: THREE.LatheGeometry; mat: THREE.Material; hoop: THREE.Material } {
  const prof: [number, number][] = [[0, 0], [0.3, 0], [0.335, 0.2], [0.36, 0.475], [0.335, 0.75], [0.3, 0.95], [0, 0.95]]
  const body = new THREE.LatheGeometry(prof.map(([r, y]) => new THREE.Vector2(r, y)), 22)
  return { body, mat: k.texN(planks('#7a5a36', { dir: 'v', n: 6, worn: 1, key: 'barrel' }), 4, 1, { rough: 0.95 }), hoop: k.mat('#2e2a26', { rough: 0.5, metal: 0.5 }) }
}

/** Бочка стоймя, дном на (x, y, z). */
function barrelMesh(k: Kit, x: number, y: number, z: number, parent?: THREE.Object3D): THREE.Group {
  const { body, mat, hoop } = barrelGeo(k)
  const g = k.group(x, y, z, { parent })
  const m = new THREE.Mesh(body, mat)
  m.castShadow = true
  m.receiveShadow = true
  g.add(m)
  for (const [hy, r] of [[0.08, 0.31], [0.27, 0.345], [0.68, 0.345], [0.87, 0.31]] as const) {
    const t = new THREE.Mesh(new THREE.TorusGeometry(r, 0.012, 5, 26), hoop)
    t.rotation.x = Math.PI / 2
    t.position.y = hy
    g.add(t)
  }
  return g
}

/** Ворота в проезд между домом и кооперативом; возвращает калитку. */
function gateB(k: Kit): THREE.Group {
  const g = k.group()
  const post = k.mat('#4d3d2a', { rough: 1 })
  const leafM = k.texN(planks('#7f6544', { dir: 'v', n: 8, worn: 0.8, key: 'gateB' }), 1, 1, { rough: 1 })
  for (const px of [39.82, 40.98, 43.0]) k.box(0.2, 2.7, 0.2, post, px, 0, -0.25, { parent: g })
  k.box(3.6, 0.14, 0.24, post, 41.4, 2.62, -0.25, { parent: g })
  k.box(1.88, 2.15, 0.06, leafM, 42.0, 0.1, -0.25, { parent: g })
  const br = k.box(2.1, 0.12, 0.04, post, 42.0, 1.1, -0.2, { parent: g })
  br.rotation.z = -0.8
  // проезд на улицу; в его конце — забор той стороны переулка
  k.plane(3.6, 14, k.texN(mud(), 1, 4, { rough: 1 }), 41.4, 0.01, -7.4, { parent: g, rx: -90, receive: true })
  fence(k, 38, 45, -14, 2.2, k.mat('#5e4c36', { rough: 1 }), { jitter: 0.1 })
  k.bake(g)
  const wicket = k.group(WICKET_X - 0.48, 0.1, -0.25)
  k.box(0.98, 2.05, 0.06, leafM, 0.49, 0, 0, { parent: wicket })
  k.box(0.98, 0.1, 0.04, post, 0.49, 0.5, 0.05, { parent: wicket })
  k.box(0.98, 0.1, 0.04, post, 0.49, 1.6, 0.05, { parent: wicket })
  return wicket
}

/** Крольчатник: ярусы клеток с сеткой, ножки, навес. Возвращает середины клеток (мировые). */
function hutch(k: Kit, x: number, z: number, ry: number, cols: number, tiers: number): V3[] {
  const g = k.group(x, 0, z, { ry })
  const W = 0.85 * cols
  const D = 0.72
  const LEG = 0.38
  const TH = 0.56
  const wood = k.mat('#6a563c', { rough: 1 })
  const pl = k.texN(planks('#7a6446', { dir: 'h', n: 6, worn: 1, key: 'hutch' }), cols, tiers, { rough: 1 })
  const hay = k.mat('#b8a062', { rough: 1 })
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) k.box(0.07, LEG, 0.07, wood, sx * (W / 2 - 0.04), 0, sz * (D / 2 - 0.04), { parent: g })
  for (let t = 0; t < tiers; t++) {
    const y = LEG + t * TH
    k.box(W, 0.05, D, pl, 0, y, 0, { parent: g })
    k.box(W - 0.06, 0.02, D - 0.1, hay, 0, y + 0.05, -0.03, { parent: g })
  }
  k.box(W, tiers * TH, 0.04, pl, 0, LEG, -D / 2 + 0.02, { parent: g })
  for (let c = 0; c <= cols; c++) k.box(0.05, tiers * TH, D, pl, -W / 2 + c * 0.85, LEG, 0, { parent: g })
  for (let t = 0; t <= tiers; t++) k.box(W, 0.06, 0.06, wood, 0, LEG + t * TH - 0.02, D / 2 - 0.02, { parent: g })
  const rf = k.box(W + 0.24, 0.05, D + 0.3, k.mat('#3a3632', { rough: 0.9 }), 0, LEG + tiers * TH + 0.03, 0.06, { parent: g })
  rf.rotation.x = 0.12
  const net = k.texN(meshTex(), 3, 2, { transparent: true, side: THREE.DoubleSide })
  const slots: V3[] = []
  g.updateMatrixWorld(true)
  for (let t = 0; t < tiers; t++)
    for (let c = 0; c < cols; c++) {
      const cx = -W / 2 + c * 0.85 + 0.425
      const y = LEG + t * TH
      k.plane(0.72, TH - 0.08, net, cx, y + TH / 2, D / 2 - 0.01, { parent: g })
      k.box(0.05, 0.08, 0.03, k.mat('#2a2622', { rough: 0.5, metal: 0.5 }), cx + 0.3, y + TH / 2, D / 2 + 0.01, { parent: g })
      const p = new THREE.Vector3(cx, y + 0.07, -0.04)
      g.localToWorld(p)
      slots.push([p.x, p.y, p.z])
    }
  // сетки прозрачны и остаются отдельными, всё дерево и щеколды — одной сеткой
  k.bake(g)
  return slots
}

/** Конура: двускатная крыша, лаз аркой, солома, миска; возвращает точку крепления цепи. */
function kennel(k: Kit): { ring: V3; loose: THREE.Object3D; taut: THREE.Object3D } {
  const g = k.group(KENNEL[0], 0, KENNEL[1], { ry: KENNEL_RY })
  const pl = k.tex(planks('#6b5538', { dir: 'h', n: 7, worn: 0.9, key: 'kennel' }), [0.9, 0.7], { rough: 1 })
  const plBox = k.texN(planks('#6b5538', { dir: 'h', n: 7, worn: 0.9, key: 'kennel' }), 1, 1, { rough: 1 })
  const out: [number, number][] = [[-0.45, 0], [0.45, 0], [0.45, 0.62], [0, 0.95], [-0.45, 0.62]]
  const arch: [number, number][] = []
  for (let i = 0; i <= 12; i++) {
    const a = (i / 12) * Math.PI
    arch.push([Math.cos(a) * 0.17, 0.34 + Math.sin(a) * 0.17])
  }
  arch.push([-0.17, 0.04], [0.17, 0.04])
  k.extrude(out, 0.04, pl, 0, 0.06, 0.42, { parent: g, holes: [arch.reverse()] })
  k.extrude(out, 0.04, pl, 0, 0.06, -0.36, { parent: g })
  for (const s of [-1, 1]) k.box(0.04, 0.62, 0.78, plBox, s * 0.43, 0.06, 0.02, { parent: g })
  k.box(1.0, 0.06, 0.9, k.mat('#5a4632', { rough: 1 }), 0, 0, 0.02, { parent: g })
  const roofM = k.mat('#3e3a34', { rough: 0.9 })
  const L = Math.hypot(0.52, 0.36)
  for (const s of [-1, 1]) {
    const slab = k.box(L, 0.04, 0.96, roofM, 0, 0, 0, { parent: g })
    slab.geometry.translate(-s * L / 2, 0, 0)
    slab.position.set(0, 1.02, 0.03)
    slab.rotation.z = s * Math.atan2(0.36, 0.52)
  }
  k.plane(0.34, 0.5, k.mat('#0e0c0a', { rough: 1 }), 0, 0.36, 0.36, { parent: g })
  for (let i = 0; i < 12; i++) k.box(0.18, 0.008, 0.012, k.mat('#c2a868', { rough: 1 }), (k.rnd() - 0.5) * 0.5, 0.065, 0.42 + k.rnd() * 0.2, { parent: g, ry: k.rnd() * 180 })
  k.lathe([[0, 0], [0.1, 0], [0.12, 0.05], [0.11, 0.055], [0.09, 0.012], [0, 0.012]], k.mat('#8a8d88', { rough: 0.4, metal: 0.6 }), 0.42, 0, 0.78, { parent: g })
  k.ball(0.022, k.mat('#2a2622', { rough: 0.5, metal: 0.5 }), 0.4, 0.3, 0.44, { parent: g })
  g.updateMatrixWorld(true)
  const ring = new THREE.Vector3(0.4, 0.3, 0.46)
  g.localToWorld(ring)
  k.bake(g)
  const chainM = k.mat('#3a3632', { rough: 0.45, metal: 0.6 })
  // цепь на земле — собаки нет
  const loose = k.group()
  const pts: V3[] = [[ring.x, ring.y, ring.z], [ring.x + 0.1, 0.03, ring.z + 0.25], [ring.x - 0.2, 0.025, ring.z + 0.6], [ring.x + 0.25, 0.025, ring.z + 0.85], [ring.x + 0.05, 0.025, ring.z + 1.15]]
  taper(k, pts, 0.014, chainM, { parent: loose, sides: 6 })
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.018, 6, 18), k.mat('#4a3020', { rough: 0.8 }))
  collar.rotation.x = Math.PI / 2
  collar.position.set(ring.x + 0.05, 0.02, ring.z + 1.22)
  loose.add(collar)
  // цепь натянута к ошейнику
  const taut = k.group()
  return { ring: [ring.x, ring.y, ring.z], loose, taut }
}

/** Выгребная яма: дощатый сруб в земле, крышка на петлях; гнилая капуста. */
function cesspit(k: Kit): void {
  const [px, pz] = PIT
  const g = k.group(px, 0, pz)
  const Hc = 0.26
  const T = 0.1
  const curb = k.texN(planks('#5a4a36', { dir: 'h', n: 3, worn: 1, key: 'pit' }), 2, 1, { rough: 1 })
  for (const s of [-1, 1]) {
    k.box(PIT_W, Hc, T, curb, 0, 0, s * (PIT_D / 2 - T / 2), { parent: g })
    k.box(T, Hc, PIT_D - 2 * T, curb, s * (PIT_W / 2 - T / 2), 0, 0, { parent: g })
  }
  const inner = k.mat('#15120d', { rough: 1 })
  for (const s of [-1, 1]) {
    k.box(PIT_W - 2 * T - 0.01, Hc - 0.02, 0.01, inner, 0, 0.01, s * (PIT_D / 2 - T - 0.006), { parent: g })
    k.box(0.01, Hc - 0.02, PIT_D - 2 * T - 0.01, inner, s * (PIT_W / 2 - T - 0.006), 0.01, 0, { parent: g })
  }
  k.plane(PIT_W - 2 * T, PIT_D - 2 * T, k.mat('#1d1910', { rough: 0.25, metal: 0.1 }), 0, 0.025, 0, { parent: g, rx: -90 })
  // земляной вал вокруг
  const mound = k.mat('#4a3e30', { rough: 1 })
  for (const s of [-1, 1]) {
    k.box(PIT_W + 0.5, 0.045, 0.3, mound, 0, 0, s * (PIT_D / 2 + 0.1), { parent: g })
    k.box(0.3, 0.045, PIT_D + 0.1, mound, s * (PIT_W / 2 + 0.1), 0, 0, { parent: g })
  }
  k.bake(g)
  // крышка: две плахи на петлях у дальнего края
  const lid = k.group(px, Hc, pz - PIT_D / 2 + 0.02)
  const lidM = k.texN(planks('#6a5840', { dir: 'h', n: 4, worn: 1, key: 'lid' }), 1, 1, { rough: 1 })
  k.box(PIT_W + 0.04, 0.05, PIT_D - 0.02, lidM, 0, 0, (PIT_D - 0.02) / 2, { parent: lid })
  for (const dx of [-0.55, 0.55]) k.box(0.1, 0.04, PIT_D - 0.1, k.mat('#4e3e2a', { rough: 1 }), dx, 0.05, (PIT_D - 0.02) / 2, { parent: lid })
  // гнилая капуста
  const cab = k.group(px, 0, pz)
  const rnd = prng(11)
  const cabM = [k.mat('#8a8a58', { rough: 0.9 }), k.mat('#6a6440', { rough: 0.85 }), k.mat('#4f4a2e', { rough: 0.7 }), k.mat('#9a9466', { rough: 0.9 })]
  for (let i = 0; i < 14; i++) {
    const geo = new THREE.IcosahedronGeometry(0.11 + rnd() * 0.07, 1)
    const pos = geo.attributes.position
    for (let v = 0; v < pos.count; v++) {
      const f = 0.82 + rnd() * 0.3
      pos.setXYZ(v, pos.getX(v) * f, pos.getY(v) * f * 0.8, pos.getZ(v) * f)
    }
    geo.computeVertexNormals()
    const m = new THREE.Mesh(geo, cabM[i % cabM.length])
    m.position.set((rnd() - 0.5) * 1.1, 0.06 + rnd() * 0.16, (rnd() - 0.5) * 0.8)
    m.rotation.set(rnd() * 3, rnd() * 3, rnd() * 3)
    m.castShadow = true
    cab.add(m)
  }
  for (let i = 0; i < 26; i++) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 5, 0, Math.PI * 2, 0, Math.PI * 0.35), cabM[(i + 1) % cabM.length])
    m.scale.set(1 + rnd(), 0.5, 0.7 + rnd() * 0.5)
    m.position.set((rnd() - 0.5) * 1.3, 0.05 + rnd() * 0.18, (rnd() - 0.5) * 1.0)
    m.rotation.set(rnd() * 2 - 1, rnd() * 6, rnd() * 2 - 1)
    cab.add(m)
  }
  // «А еще потом мыло выбрасывали в выгребную яму»
  const soap = k.group(px, 0, pz)
  const soapM = new THREE.MeshStandardMaterial({ map: marbleTex('yd-soap', '#a8a28f', '#5a5446', 12, 18), color: '#a7a081', roughness: 0.25 })
  for (let i = 0; i < 18; i++) {
    const b = k.box(0.24, 0.07, 0.11, soapM, (rnd() - 0.5) * 1.2, 0.03 + rnd() * 0.06, (rnd() - 0.5) * 0.9, { parent: soap, ry: rnd() * 180, rz: (rnd() - 0.5) * 30, rx: (rnd() - 0.5) * 20 })
    b.scale.set(1 + rnd() * 0.3, 0.7 + rnd() * 0.4, 1 + rnd() * 0.3)
  }
  for (let i = 0; i < 3; i++) k.box(0.24, 0.07, 0.11, soapM, -PIT_W / 2 + 0.05, 0.26, -0.25 + i * 0.26, { parent: soap, ry: 84 + rnd() * 12 })
  k.bake(soap)
  k.flagHooks.push((f) => {
    const full = f.barrel === 'dump' || f.rabbits === 'pit' || f.rabbits === 'dead'
    cab.visible = full
    soap.visible = f.soap === '1' && !full
    lid.rotation.x = full || soap.visible ? -2.9 : 0
  })
}

/** Веревка между столбами; шкурки на ней (skins). Возвращает шкурки для покачивания. */
function clothesline(k: Kit): void {
  const postM = k.mat('#5a4834', { rough: 1 })
  const top = 1.95
  const posts = k.group()
  for (const [x, z] of [LINE_A, LINE_B]) {
    k.cyl(0.055, 0.07, 2.1, postM, x, 0, z, { parent: posts })
    k.box(0.5, 0.06, 0.06, postM, x, 1.98, z, { parent: posts })
  }
  k.bake(posts)
  const pts: V3[] = []
  const at = (t: number): V3 => [lerp(LINE_A[0], LINE_B[0], t), top - Math.sin(t * Math.PI) * 0.16, lerp(LINE_A[1], LINE_B[1], t)]
  for (let i = 0; i <= 10; i++) pts.push(at(i / 10))
  taper(k, pts, 0.008, k.mat('#c8bc9c', { rough: 1 }), { sides: 5 })
  // шкурки: «С кроликов не успевали сдирать шкурки»
  const grp = k.group()
  const outline: [number, number][] = [[-0.09, 0], [-0.04, -0.035], [0.04, -0.035], [0.09, 0], [0.12, -0.07], [0.14, -0.21], [0.13, -0.34], [0.17, -0.38], [0.12, -0.43], [0.06, -0.48], [0, -0.5], [-0.06, -0.48], [-0.12, -0.43], [-0.17, -0.38], [-0.13, -0.34], [-0.14, -0.21], [-0.12, -0.07]]
  const shape = new THREE.Shape(outline.map(([x, y]) => new THREE.Vector2(x, y)))
  const geo = new THREE.ShapeGeometry(shape, 4)
  const uv = geo.attributes.uv
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 3 + 0.5, uv.getY(i) * 2 + 1)
  const fur = furTex()
  const coats = ['#8f8a82', '#a28e70', '#e8e2d6', '#5e5852', '#c4b294', '#77706a']
  const mats = coats.map((c) => new THREE.MeshStandardMaterial({ map: fur, color: c, roughness: 1, side: THREE.DoubleSide }))
  const pin = k.mat('#9a8460', { rough: 0.9 })
  const skins: { g: THREE.Group; ph: number }[] = []
  const rnd = prng(5)
  for (let i = 0; i < 12; i++) {
    const t = 0.06 + i * 0.08 + (rnd() - 0.5) * 0.02
    const [x, y, z] = at(t)
    const sg = k.group(x, y, z, { parent: grp, ry: -7 })
    const m = new THREE.Mesh(geo, mats[i % mats.length])
    m.scale.setScalar(0.9 + rnd() * 0.3)
    m.castShadow = true
    sg.add(m)
    k.box(0.02, 0.06, 0.025, pin, -0.05, -0.03, 0.01, { parent: sg })
    k.box(0.02, 0.06, 0.025, pin, 0.05, -0.03, 0.01, { parent: sg })
    skins.push({ g: sg, ph: rnd() * 6 })
  }
  // шкурки на правилках у забора
  for (let i = 0; i < 4; i++) {
    const m = new THREE.Mesh(geo, mats[(i + 2) % mats.length])
    m.position.set(29.95, 1.55 - (i % 2) * 0.05, 4.2 + i * 0.42)
    m.rotation.y = Math.PI / 2
    m.scale.set(0.9, 1.1, 1)
    grp.add(m)
  }
  // стол для свежевания: доска, нож
  const tbl = k.group(41.2, 0, 11.9, { parent: grp, ry: 8 })
  const tw = k.mat('#7a6446', { rough: 1 })
  k.box(1.0, 0.06, 0.6, tw, 0, 0.78, 0, { parent: tbl })
  for (const sx of [-0.42, 0.42]) for (const sz of [-0.24, 0.24]) k.box(0.06, 0.78, 0.06, tw, sx, 0, sz, { parent: tbl })
  k.box(0.18, 0.012, 0.03, k.mat('#b8b4ac', { rough: 0.3, metal: 0.8 }), 0.2, 0.845, 0.05, { parent: tbl, ry: 20 })
  k.box(0.09, 0.02, 0.03, k.mat('#3a2a1c', { rough: 0.8 }), 0.06, 0.845, 0.0, { parent: tbl, ry: 20 })
  k.when((f) => f.skins === '1', grp)
  k.anim((t) => {
    if (!grp.visible) return
    for (const s of skins) {
      s.g.rotation.x = Math.sin(t * 1.1 + s.ph) * 0.08
      s.g.rotation.z = Math.sin(t * 0.7 + s.ph * 2) * 0.05
    }
  })
}

/** Мелочи двора: поленница, колода с топором, тележное колесо, корыто. */
function yardProps(k: Kit): void {
  const g = k.group()
  const logM = k.mat('#7a5e40', { rough: 1 })
  const endM = k.mat('#b8986a', { rough: 1 })
  for (let row = 0; row < 5; row++)
    for (let i = 0; i < 12; i++) {
      const z = 6.3 + i * 0.4 + (row % 2) * 0.2
      if (z > 11.2) continue
      k.cyl(0.1, 0.1, 0.9, row % 3 ? logM : endM, 56.4, 0.1 + row * 0.2, z, { parent: g, rz: 90, seg: 7 })
    }
  k.box(1.2, 0.06, 5.4, k.mat('#3e3a34', { rough: 0.9 }), 56.4, 1.15, 8.7, { parent: g, rz: -6 })
  // колода и топор
  k.cyl(0.24, 0.27, 0.5, k.mat('#6a523a', { rough: 1 }), 52.4, 0, 9.6, { parent: g })
  k.cyl(0.22, 0.22, 0.01, endM, 52.4, 0.5, 9.6, { parent: g })
  k.box(0.04, 0.55, 0.04, k.mat('#a08060', { rough: 0.8 }), 52.5, 0.5, 9.6, { parent: g, rz: -30 })
  k.box(0.04, 0.12, 0.16, k.mat('#5a5652', { rough: 0.4, metal: 0.7 }), 52.32, 0.47, 9.6, { parent: g, rz: -30 })
  // тележное колесо у забора
  const wheel = k.group(29.85, 0.62, 11.6, { parent: g, ry: 90, rx: -12 })
  const wm = k.mat('#5a4632', { rough: 1 })
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.58, 0.045, 6, 24), wm)
  wheel.add(rim)
  for (let i = 0; i < 10; i++) k.box(0.04, 0.56, 0.035, wm, 0, 0, 0, { parent: wheel, rz: i * 36 })
  k.cyl(0.09, 0.09, 0.2, wm, 0, 0, -0.1, { parent: wheel, rx: 90 })
  // корыто на козлах
  const tr = k.group(38.6, 0, 1.25, { parent: g })
  k.box(1.1, 0.3, 0.5, k.texN(planks('#6a5640', { dir: 'h', n: 3, worn: 1, key: 'trough' }), 1, 1, { rough: 1 }), 0, 0.5, 0, { parent: tr })
  for (const sx of [-0.4, 0.4]) k.box(0.06, 0.5, 0.45, k.mat('#5a4632', { rough: 1 }), sx, 0, 0, { parent: tr })
  k.bake(g)
}

// ───────────── кролики ─────────────

/** Сидящий кролик — игрушка из точёного дерева; голова — к +Z. */
function rabbitClay(): { clay: Clay; lo: P3; hi: P3; step: number } {
  const c = new Clay('#ece4d4')
  c.k = 0.025
  const P = { pat: PAT.cloth }
  c.ell([0, 0.105, -0.035], [0.088, 0.088, 0.13], { op: 'add', ...P })
  c.sym((g) => c.ell([g * 0.052, 0.078, -0.075], [0.042, 0.062, 0.075], P))
  c.ell([0, 0.13, 0.055], [0.06, 0.075, 0.06], P)
  c.ell([0, 0.205, 0.1], [0.052, 0.05, 0.062], { ...P, k: 0.03 })
  c.sphere([0, 0.183, 0.152], 0.03, { ...P, k: 0.02 })
  c.sym((g) => c.ell([g * 0.025, 0.3, 0.07], [0.02, 0.07, 0.015], { rot: [-18, 0, g * -10], ...P, k: 0.016 }))
  c.sym((g) => c.ell([g * 0.027, 0.305, 0.083], [0.011, 0.05, 0.006], { op: 'paint', col: '#d9a59a', rot: [-18, 0, g * -10] }))
  c.sym((g) => c.sphere([g * 0.036, 0.215, 0.135], 0.0085, { col: '#17120e', pat: PAT.metal, k: 0.004 }))
  c.sphere([0, 0.11, -0.165], 0.03, { col: '#f6f1e6', pat: PAT.fur, k: 0.014 })
  c.sym((g) => c.ell([g * 0.028, 0.025, 0.085], [0.017, 0.025, 0.024], { ...P, k: 0.015 }))
  c.sym((g) => c.ell([g * 0.05, 0.016, -0.045], [0.022, 0.016, 0.062], { ...P, k: 0.015 }))
  c.sphere([0, 0.168, 0.178], 0.009, { col: '#c98a80', k: 0.004 })
  return { clay: c, lo: [-0.13, -0.01, -0.22], hi: [0.13, 0.4, 0.22], step: 0.023 }
}

/** Павший кролик: лежит на боку, вытянувшись; голова — к +Z, спина — к −X. */
function deadRabbitClay(): { clay: Clay; lo: P3; hi: P3; step: number } {
  const c = new Clay('#ece4d4')
  c.k = 0.025
  const P = { pat: PAT.cloth }
  c.ell([0, 0.066, -0.01], [0.085, 0.066, 0.165], { op: 'add', ...P })
  c.ell([-0.01, 0.06, 0.19], [0.05, 0.046, 0.066], { ...P, k: 0.03 })
  c.sphere([0.0, 0.055, 0.25], 0.028, { ...P, k: 0.02 })
  for (const [y, z] of [[0.052, 0.085], [0.086, 0.09]] as const) c.ell([-0.045, y, z], [0.012, 0.016, 0.075], { ...P, k: 0.012 })
  c.ell([0.075, 0.045, 0.18], [0.016, 0.018, 0.06], { ...P, k: 0.015 })
  c.ell([0.072, 0.075, 0.17], [0.016, 0.018, 0.055], { ...P, k: 0.015 })
  c.ell([0.05, 0.04, -0.2], [0.02, 0.022, 0.085], { ...P, k: 0.015 })
  c.ell([0.05, 0.085, -0.19], [0.02, 0.022, 0.08], { ...P, k: 0.015 })
  c.sphere([-0.035, 0.066, -0.175], 0.026, { col: '#f6f1e6', pat: PAT.fur, k: 0.012 })
  return { clay: c, lo: [-0.13, -0.01, -0.31], hi: [0.13, 0.16, 0.33], step: 0.024 }
}

interface Bunny {
  x: number
  y: number
  z: number
  yaw: number
  s: number
  hx: number
  hz: number
  /** Момент следующего прыжка; −1 — в прыжке. */
  next: number
  hop: number
  fx: number
  fz: number
  tx: number
  tz: number
}

/**
 * Кролики — один вылепленный кролик, размноженный InstancedMesh: «полдюжиной производителей»,
 * «неимоверным количеством ушастых существ, заполнивших двор и дом», у ямы и — мор.
 */
function rabbits(k: Kit, hutchSlots: V3[]): void {
  const mat = dollMaterial()
  const MAXA = 340
  const MAXD = 300
  const alive = new THREE.InstancedMesh(clayGeo('yd-rabbit', rabbitClay), mat, MAXA)
  const dead = new THREE.InstancedMesh(clayGeo('yd-rabbit-dead', deadRabbitClay), mat, MAXD)
  const coats = ['#f2ece0', '#8d8a84', '#a08a6c', '#5d5650', '#c9b89a', '#e6e0d4', '#76706a', '#b0a08a']
  const col = new THREE.Color()
  for (let i = 0; i < MAXA; i++) alive.setColorAt(i, col.set(coats[(i * 7) % coats.length]))
  for (let i = 0; i < MAXD; i++) dead.setColorAt(i, col.set(coats[(i * 5) % coats.length]))
  // сотни кроликов: в проход теней не пускаем (на телефоне он удваивал работу) — тень под каждым и так
  // читается от земли и стен
  for (const m of [alive, dead]) {
    m.castShadow = false
    m.receiveShadow = true
    m.frustumCulled = false
    m.count = 0
    k.root.add(m)
  }
  const rnd = prng(4242)
  // где кролику нельзя сидеть
  const blocked = (x: number, z: number) =>
    (x > SENI.x0 - 0.15 && x < SENI.x1 + 0.15 && z < SENI.d + 0.9) ||
    (x > 30.15 && x < 33.0 && z < 1.1) ||
    (x < 31.0 && z > 7.2 && z < 9.4) ||
    Math.hypot(x - PIT[0], z - PIT[1]) < 1.15 ||
    Math.hypot(x - KENNEL[0], z - KENNEL[1]) < 0.85 ||
    (x > 55.8 && z > 6.0 && z < 11.4) ||
    (x > 45.6 && x < 48.2 && z < 1.0) ||
    (x > 48.6 && x < 50.8 && z < 1.25) ||
    (x > 43.6 && x < 45.0 && z < 0.9) ||
    (x > 38.0 && x < 39.2 && z < 1.6) ||
    Math.hypot(x - 52.4, z - 9.6) < 0.4 ||
    Math.hypot(x - FY_YARD[0] - 0.25, z - FY_YARD[1] - 0.15) < 0.85
  const yardPt = (): P2 => {
    for (;;) {
      const x = 30.3 + rnd() * 26.0
      const z = 0.45 + rnd() * 12.6
      if (!blocked(x, z)) return [x, z]
    }
  }
  // «заполнивших двор и дом»: двор, крыльцо, порог, крыши клеток, проезд, приступок, поленница, подоконник
  const many: V3[] = []
  for (let i = 0; i < 232; i++) {
    const [x, z] = yardPt()
    many.push([x, 0, z])
  }
  for (let i = 0; i < 7; i++) many.push([34.85 + rnd() * 1.4, 0.18 + (i % 2) * 0.18, 3.25 + (i % 2 ? 0 : 0.35) + rnd() * 0.1])
  for (let i = 0; i < 6; i++) many.push([34.8 + rnd() * 1.2, SENI.floor, 2.2 + rnd() * 0.6])
  for (let i = 0; i < 4; i++) many.push([30.6 + i * 0.6, 1.53 + rnd() * 0.02, 0.6])
  for (let i = 0; i < 10; i++) many.push([40.0 + rnd() * 2.8, 0, -0.6 - rnd() * 2.2])
  for (let i = 0; i < 5; i++) many.push([46.1 + rnd() * 1.6, 0.22, 0.35 + rnd() * 0.4])
  for (let i = 0; i < 4; i++) many.push([56.3 + rnd() * 0.2, 1.05, 6.6 + i * 1.2])
  for (const p of hutchSlots) {
    many.push([p[0] - 0.12, p[1], p[2]])
    many.push([p[0] + 0.15, p[1], p[2] + 0.05])
  }
  many.push([31.8, 1.48, 0.15], [38.55, 1.48, 0.15])
  for (let i = 0; i < 6; i++) many.push([29.85, 0, 1.5 + i * 2.0 + rnd()])
  const ring: V3[] = []
  for (let i = 0; i < 170; i++) {
    const a = rnd() * Math.PI * 2
    const r = 1.05 + Math.pow(rnd(), 1.6) * 2.6
    const x = PIT[0] + Math.cos(a) * r * 1.15
    const z = PIT[1] + Math.sin(a) * r * 0.95
    ring.push([x, 0, z])
  }
  const six: V3[] = [
    [hutchSlots[0][0], hutchSlots[0][1], hutchSlots[0][2]],
    [hutchSlots[1][0] + 0.1, hutchSlots[1][1], hutchSlots[1][2]],
    [hutchSlots[3][0], hutchSlots[3][1], hutchSlots[3][2]],
    [31.1, 0, 1.75],
    [32.0, 0, 2.05],
    [32.7, 0, 1.55],
  ]
  const B: Bunny[] = Array.from({ length: MAXA }, () => ({ x: 0, y: 0, z: 0, yaw: 0, s: 1, hx: 0, hz: 0, next: 0, hop: 0, fx: 0, fz: 0, tx: 0, tz: 0 }))
  const sizes = Array.from({ length: MAXA }, (_, i) => (i % 5 === 0 ? 0.55 + rnd() * 0.15 : 0.85 + rnd() * 0.3))
  const m4 = new THREE.Matrix4()
  const q = new THREE.Quaternion()
  const e = new THREE.Euler()
  const p = new THREE.Vector3()
  const sc = new THREE.Vector3()
  const put = (mesh: THREE.InstancedMesh, i: number, x: number, y: number, z: number, yaw: number, pitch: number, s: number, roll = 0) => {
    e.set(pitch, yaw, roll, 'YXZ')
    q.setFromEuler(e)
    m4.compose(p.set(x, y, z), q, sc.set(s, s, s))
    mesh.setMatrixAt(i, m4)
  }
  let mode = ''
  let clock = 0
  let fresh = true
  const goal: P2[] = ring.map(([x, , z]) => [x, z])
  const place = (list: V3[], toPit: boolean) => {
    for (let i = 0; i < list.length; i++) {
      const b = B[i]
      const [x, y, z] = list[i]
      b.hx = x
      b.hz = z
      b.x = x
      b.z = z
      b.y = y
      b.s = sizes[i]
      b.yaw = rnd() * Math.PI * 2
      b.next = clock + rnd() * 6
      b.hop = 0
      if (toPit) b.yaw = Math.atan2(PIT[0] - x, PIT[1] - z) + (rnd() - 0.5) * 0.6
      put(alive, i, b.x, b.y, b.z, b.yaw, 0, b.s)
    }
    alive.count = list.length
    alive.instanceMatrix.needsUpdate = true
  }
  const setMode = (m: string) => {
    if (m === mode) return
    const from = mode
    mode = m
    alive.count = 0
    dead.count = 0
    if (m === 'six') place(six, false)
    else if (m === 'many') place(many, false)
    else if (m === 'pit') {
      // «Привлеченные пикантным запахом, кролики сбежались к яме»: из своих мест — к яме
      const list: V3[] = []
      for (let i = 0; i < 230; i++) list.push(i < ring.length ? ring[i] : many[i])
      const run = from === 'many' && !fresh
      place(run ? many.slice(0, 230) : list, true)
      for (let i = 0; i < ring.length; i++) {
        const b = B[i]
        b.y = 0
        if (run) {
          // каждый бежит к той стороне ямы, что ближе к нему, — не перепрыгивая её
          const a = Math.atan2((b.z - PIT[1]) / 0.95, (b.x - PIT[0]) / 1.15) + (rnd() - 0.5) * 0.5
          const r = 1.05 + Math.pow(rnd(), 1.6) * 2.4
          goal[i][0] = PIT[0] + Math.cos(a) * r * 1.15
          goal[i][1] = PIT[1] + Math.sin(a) * r * 0.95
        } else {
          goal[i][0] = ring[i][0]
          goal[i][1] = ring[i][2]
          b.x = goal[i][0]
          b.z = goal[i][1]
        }
        b.next = clock + rnd() * 0.8
      }
    } else if (m === 'dead') {
      // «уложил двести сорок производителей и не поддающийся учету приплод»
      const r2 = prng(911)
      for (let i = 0; i < MAXD; i++) {
        let x: number
        let z: number
        if (i < 110) {
          const a = r2() * Math.PI * 2
          const r = 1.0 + Math.pow(r2(), 1.4) * 3.2
          x = PIT[0] + Math.cos(a) * r * 1.15
          z = PIT[1] + Math.sin(a) * r * 0.95
        } else {
          ;[x, z] = yardPt()
        }
        const s = i % 4 === 0 ? 0.6 + r2() * 0.15 : 0.85 + r2() * 0.3
        put(dead, i, x, 0, z, r2() * Math.PI * 2, 0, s, (r2() - 0.5) * 0.4)
      }
      dead.count = MAXD
      dead.instanceMatrix.needsUpdate = true
    }
    fresh = false
  }
  k.flagHooks.push((f) => setMode(['six', 'many', 'pit', 'dead'].includes(f.rabbits) ? f.rabbits : ''))
  k.anim((t, dt) => {
    clock = t
    if (mode !== 'six' && mode !== 'many' && mode !== 'pit') return
    const n = alive.count
    let dirty = false
    for (let i = 0; i < n; i++) {
      const b = B[i]
      const toPit = mode === 'pit' && i < ring.length
      if (b.next < 0) {
        // в прыжке
        b.hop += dt / 0.32
        const u = Math.min(1, b.hop)
        b.x = lerp(b.fx, b.tx, u)
        b.z = lerp(b.fz, b.tz, u)
        put(alive, i, b.x, b.y + Math.sin(u * Math.PI) * 0.1 * b.s, b.z, b.yaw, -0.25 * Math.sin(u * Math.PI), b.s)
        dirty = true
        if (u >= 1) b.next = t + (toPit ? 0.15 + rnd() * 0.5 : 2 + rnd() * 7)
      } else if (t > b.next && b.y === 0) {
        // новый прыжок: к яме — или куда глаза глядят, не уходя далеко от своего места
        let dx: number
        let dz: number
        if (toPit) {
          const gx = goal[i][0] - b.x
          const gz = goal[i][1] - b.z
          const d = Math.hypot(gx, gz)
          if (d < 0.05) {
            b.next = t + 2 + rnd() * 4
            continue
          }
          const st = Math.min(d, 0.32)
          dx = (gx / d) * st
          dz = (gz / d) * st
        } else {
          const a = rnd() * Math.PI * 2
          dx = Math.cos(a) * 0.22 + (b.hx - b.x) * 0.4
          dz = Math.sin(a) * 0.22 + (b.hz - b.z) * 0.4
          if (blocked(b.x + dx, b.z + dz)) {
            b.next = t + 1 + rnd() * 3
            continue
          }
        }
        b.fx = b.x
        b.fz = b.z
        b.tx = b.x + dx
        b.tz = b.z + dz
        b.yaw = Math.atan2(dx, dz)
        b.hop = 0
        b.next = -1
      } else if (i % 3 === 0) {
        // щиплет травку
        const nib = Math.max(0, Math.sin(t * 2.3 + i)) * 0.18
        put(alive, i, b.x, b.y, b.z, b.yaw, nib, b.s)
        dirty = true
      }
    }
    if (dirty) alive.instanceMatrix.needsUpdate = true
  })
}

// ───────────── собака Нерка ─────────────

function dogBody(): { clay: Clay; lo: P3; hi: P3; step: number } {
  const c = new Clay('#9a6a40')
  c.k = 0.05
  const P = { pat: PAT.cloth }
  c.ell([0, 0.36, 0], [0.1, 0.105, 0.24], { op: 'add', ...P })
  c.ell([0, 0.37, 0.15], [0.105, 0.125, 0.1], P)
  c.ell([0, 0.36, -0.16], [0.1, 0.11, 0.1], P)
  c.cone([0, 0.41, 0.2], [0, 0.5, 0.27], 0.075, 0.058, P)
  c.ell([0, 0.32, 0.2], [0.075, 0.075, 0.06], { op: 'paint', col: '#e0cba4' })
  return { clay: c, lo: [-0.16, 0.2, -0.32], hi: [0.16, 0.6, 0.36], step: 0.013 }
}

function dogHead(): { clay: Clay; lo: P3; hi: P3; step: number } {
  const c = new Clay('#9a6a40')
  c.k = 0.025
  const P = { pat: PAT.cloth }
  c.ell([0, 0.05, 0.03], [0.068, 0.066, 0.075], { op: 'add', ...P })
  c.cone([0, 0.035, 0.08], [0, 0.018, 0.18], 0.045, 0.028, P)
  c.ell([0, 0.0, 0.12], [0.04, 0.03, 0.06], { op: 'paint', col: '#e0cba4' })
  c.sphere([0, 0.024, 0.19], 0.017, { col: '#17120e', pat: PAT.metal, k: 0.008 })
  c.sym((g) => c.cone([g * 0.035, 0.1, 0.01], [g * 0.05, 0.17, -0.01], 0.028, 0.006, { ...P, k: 0.012 }))
  c.sym((g) => c.sphere([g * 0.034, 0.072, 0.09], 0.009, { col: '#17120e', pat: PAT.metal, k: 0.004 }))
  return { clay: c, lo: [-0.1, -0.06, -0.07], hi: [0.1, 0.2, 0.23], step: 0.009 }
}

function dogTail(): { clay: Clay; lo: P3; hi: P3; step: number } {
  // хвост бубликом
  const c = new Clay('#9a6a40')
  c.k = 0.02
  const P = { pat: PAT.cloth }
  c.cone([0, 0, 0], [0, 0.09, -0.06], 0.03, 0.026, { op: 'add', ...P })
  c.cone([0, 0.09, -0.06], [0, 0.16, 0.0], 0.026, 0.022, P)
  c.cone([0, 0.16, 0.0], [0, 0.15, 0.08], 0.022, 0.018, { ...P, col: '#e0cba4' })
  return { clay: c, lo: [-0.05, -0.04, -0.11], hi: [0.05, 0.2, 0.12], step: 0.009 }
}

function dogLeg(): { clay: Clay; lo: P3; hi: P3; step: number } {
  const c = new Clay('#9a6a40')
  c.k = 0.015
  c.cone([0, 0, 0], [0, -0.27, 0.01], 0.036, 0.024, { op: 'add', pat: PAT.cloth })
  c.ell([0, -0.29, 0.03], [0.03, 0.02, 0.045], { col: '#d8c098', pat: PAT.cloth })
  return { clay: c, lo: [-0.06, -0.33, -0.06], hi: [0.06, 0.05, 0.09], step: 0.009 }
}

/** «Собака Нерка, испуганная неимоверным количеством ушастых существ… сбежала неизвестно куда». */
function nerka(k: Kit, ken: { ring: V3; loose: THREE.Object3D; taut: THREE.Object3D }, wicket: THREE.Group): void {
  const mat = dollMaterial()
  const root = k.group(0, 0, 0)
  root.visible = false
  const mesh = (g: THREE.BufferGeometry, parent: THREE.Object3D) => {
    const m = new THREE.Mesh(g, mat)
    m.castShadow = true
    m.receiveShadow = true
    parent.add(m)
    return m
  }
  const body = k.group(0, 0, 0, { parent: root })
  mesh(clayGeo('yd-dog-body', dogBody), body)
  const head = k.group(0, 0.5, 0.27, { parent: body })
  mesh(clayGeo('yd-dog-head', dogHead), head)
  const tail = k.group(0, 0.43, -0.25, { parent: body })
  mesh(clayGeo('yd-dog-tail', dogTail), tail)
  const legs = ([[0.06, 0.15], [-0.06, 0.15], [0.06, -0.16], [-0.06, -0.16]] as P2[]).map(([x, z]) => {
    const l = k.group(x, 0.31, z, { parent: root })
    mesh(clayGeo('yd-dog-leg', dogLeg), l)
    return l
  })
  // ошейник и натянутая цепь
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.014, 6, 18), k.mat('#4a3020', { rough: 0.8 }))
  collar.rotation.x = Math.PI / 2 - 0.5
  collar.position.set(0, 0.47, 0.24)
  body.add(collar)
  const sitAt: P2 = [KENNEL[0] + Math.sin(KENNEL_RY * D2R) * 0.85, KENNEL[1] + Math.cos(KENNEL_RY * D2R) * 0.85]
  const yaw0 = KENNEL_RY * D2R + 0.3
  {
    const cx = sitAt[0] + Math.sin(yaw0) * 0.24
    const cz = sitAt[1] + Math.cos(yaw0) * 0.24
    const [rx, ry, rz] = ken.ring
    taper(k, [[rx, ry, rz], [(rx + cx) / 2, 0.12, (rz + cz) / 2], [cx, 0.45, cz]], 0.012, k.mat('#3a3632', { rough: 0.45, metal: 0.6 }), { parent: ken.taut, sides: 6 })
  }
  const path: P2[] = [[50.6, 3.3], [46.2, 2.55], [42.2, 1.5], [WICKET_X, 0.35], [WICKET_X, -1.4], [WICKET_X, -5.0]]
  let st = ''
  let leg = 0
  let ph = 0
  let runT = -1
  k.flagHooks.push((f) => {
    const s = f.nerka === '1' || f.nerka === 'run' ? f.nerka : ''
    ken.loose.visible = s !== '1'
    ken.taut.visible = s === '1'
    if (s === st) return
    st = s
    root.visible = s !== ''
    root.position.set(sitAt[0], 0, sitAt[1])
    root.rotation.y = yaw0
    leg = 0
    runT = -1
    wicket.rotation.y = 0
  })
  k.anim((t, dt) => {
    if (!st || !root.visible) return
    if (st === '1') {
      // у конуры: хвост ходит, голова поворачивается, изредка гавкнет
      tail.rotation.y = Math.sin(t * 7) * 0.5
      head.rotation.y = Math.sin(t * 0.4) * 0.5
      const bark = Math.pow(Math.max(0, Math.sin(t * 0.9)), 30)
      head.rotation.x = -bark * 0.3 + Math.sin(t * 0.3) * 0.05
      body.position.y = Math.sin(t * 2.2) * 0.004
      for (const l of legs) l.rotation.x = 0
      return
    }
    // бежит без оглядки — в калитку и прочь
    if (runT < 0) runT = t
    const wait = t - runT
    if (wait < 0.6) {
      head.rotation.y = Math.sin(wait * 20) * 0.4
      return
    }
    wicket.rotation.y = -1.3 * smooth(0, 0.4, wait - 0.6)
    if (leg >= path.length) {
      root.visible = false
      return
    }
    const [tx, tz] = path[leg]
    const dx = tx - root.position.x
    const dz = tz - root.position.z
    const d = Math.hypot(dx, dz)
    const step = 4.4 * dt
    if (d <= step) {
      root.position.x = tx
      root.position.z = tz
      leg++
    } else {
      root.position.x += (dx / d) * step
      root.position.z += (dz / d) * step
      const want = Math.atan2(dx, dz)
      let dy = want - root.rotation.y
      while (dy > Math.PI) dy -= Math.PI * 2
      while (dy < -Math.PI) dy += Math.PI * 2
      root.rotation.y += dy * Math.min(1, dt * 10)
    }
    ph += dt * 9
    legs.forEach((l, i) => (l.rotation.x = Math.sin(ph + (i < 2 ? 0 : 1.6) + (i % 2) * 0.4) * 0.7))
    body.rotation.x = Math.sin(ph) * 0.08
    body.position.y = Math.abs(Math.sin(ph)) * 0.05
    tail.rotation.x = -0.5
    head.rotation.set(0.15, 0, 0)
  })
}

// ───────────── люди во дворе ─────────────

/** Отец Федор в скуфье: во дворе среди кроликов — и во сне перед барабанами. */
function fyodorHome(k: Kit): void {
  const fy = doll(k, FYODOR, FY_YARD[0], FY_YARD[1])
  k.talker('fyodor', fy)
  fy.root.visible = false
  // «прочитав в каком-то животноводческом журнале»
  const mag = k.group()
  const page = k.mat('#ffffff', { map: journalTex(), rough: 0.9, side: THREE.DoubleSide })
  const pg = new THREE.PlaneGeometry(0.42, 0.26)
  const pm = new THREE.Mesh(pg, page)
  pm.rotation.x = -0.9
  mag.add(pm)
  mag.visible = false
  // тень-пятно для сна (там солнце не отбрасывает теней)
  const blob = new THREE.Mesh(new THREE.CircleGeometry(0.42, 24), new THREE.MeshBasicMaterial({ color: '#2a1606', transparent: true, opacity: 0.35, depthWrite: false }))
  blob.rotation.x = -Math.PI / 2
  blob.position.set(XC - 0.8, 0.012, 1.0)
  blob.visible = false
  k.root.add(blob)
  const STATES = ['yard', 'count', 'shock', 'dream']
  let st = ''
  const a = new THREE.Vector3()
  const b = new THREE.Vector3()
  k.flagHooks.push((f) => {
    const s = STATES.includes(f.fyodor) ? f.fyodor : ''
    fy.root.visible = s !== ''
    mag.visible = s === 'yard'
    blob.visible = s === 'dream'
    if (s === st) return
    st = s
    fy.sway = 0
    if (s === 'yard') fy.place(FY_YARD[0], FY_YARD[1], -10).set({ bow: 8, lean: 0, head: [0, 22, 0], armL: [44, -18, 72, -30], armR: [44, -18, 72, -30] })
    else if (s === 'count') fy.place(FY_YARD[0], FY_YARD[1], -18).set({ bow: 6, lean: 0, head: [0, 16, 0], armL: [46, -14, 80, -40], armR: [40, -20, 70, -20] })
    else if (s === 'shock') {
      fy.place(FY_YARD[0] + 0.5, FY_YARD[1] + 0.3, -6).set({ bow: 8, lean: 0, head: [0, 26, 0], armL: [12, 26, 16, 0], armR: [12, 26, 16, 0] })
      fy.sway = 0.8
    } else if (s === 'dream') fy.place(XC - 0.8, 1.0, 200).set({ bow: -4, lean: 0, head: [0, -32, 0], armL: [36, 22, 22, 0], armR: [36, 22, 22, 0] })
  })
  k.anim((t) => {
    if (!st) return
    if (st === 'yard') {
      // читает журнал, поглядывая на кроликов
      const q = (t * 0.16) % 1
      const up = smooth(0.62, 0.72, q) * (1 - smooth(0.9, 0.98, q))
      fy.v.headX = lerp(22, -2, up) + Math.sin(t * 1.3) * 1.5
      fy.v.headY = up * Math.sin(t * 0.7) * 34
      fy.armL.c.updateWorldMatrix(true, false)
      fy.armR.c.updateWorldMatrix(true, false)
      fy.armL.c.localToWorld(a.set(0, -0.04, 0.02))
      fy.armR.c.localToWorld(b.set(0, -0.04, 0.02))
      mag.position.copy(a).add(b).multiplyScalar(0.5)
      mag.position.y += 0.03
      mag.rotation.y = fy.v.turn * D2R
    } else if (st === 'count') {
      // считает по пальцам: сорок съедено — девяносто народилось
      const q = (t * 0.25) % 1
      const tap = q < 0.7 ? Math.pow(Math.max(0, Math.sin(t * 6.2)), 2) : 0
      fy.v.armR0 = 40 + tap * 12
      fy.v.armR1 = -20 - tap * 6
      fy.v.headX = q < 0.7 ? 16 + tap * 4 : lerp(16, -6, smooth(0.7, 0.8, q))
      fy.v.headY = q < 0.7 ? 0 : Math.sin(t * 0.8) * 12
    } else if (st === 'shock') {
      // «Ошеломленный отец Федор»: то стоит столбом, то хватается за голову
      const q = (t * 0.11) % 1
      const up = smooth(0.5, 0.6, q) * (1 - smooth(0.82, 0.92, q))
      fy.v.armL0 = fy.v.armR0 = lerp(12, 136, up)
      fy.v.armL1 = fy.v.armR1 = lerp(26, 22, up)
      fy.v.armL2 = fy.v.armR2 = lerp(16, 118, up)
      fy.v.headX = lerp(26, 12, up) + Math.sin(t * 0.6) * 3
      fy.v.headY = Math.sin(t * 0.3) * 18 * (1 - up)
    } else if (st === 'dream') {
      // запрокинул голову к барабанам, руки тянутся сами
      fy.v.headX = -30 + Math.sin(t * 0.4) * 4
      fy.v.headY = Math.sin(t * 0.23) * 16
      const reach = 0.5 + 0.5 * Math.sin(t * 0.35)
      fy.v.armL0 = fy.v.armR0 = lerp(30, 70, reach)
      fy.v.armL1 = fy.v.armR1 = lerp(24, 14, reach)
    }
  })
}

/** «Катерина Александровна, проходя мимо него, даже всплакивала». */
function matushka(k: Kit): void {
  const m = doll(k, MATUSHKA, MAT_FROM[0], MAT_FROM[1], { turn: 75 })
  k.talker('mat', m)
  m.root.visible = false
  let on = false
  let arrived = false
  const cue = new Cue()
  k.flagHooks.push((f) => {
    const s = f.mat === 'soap'
    m.root.visible = s
    if (s === on) return
    on = s
    if (!s) return
    const id = cue.next()
    arrived = false
    m.place(MAT_FROM[0], MAT_FROM[1], 75).set({ bow: 6, lean: 0, head: [-20, 10, 4], armL: [24, -16, 74, -60], armR: [112, -16, 128, -24] })
    void m.walkTo(MAT_TO[0], MAT_TO[1], 0.32).then(() => {
      if (!cue.live(id)) return
      arrived = true
      void m.pose({ turn: -128 }, 1.4)
    })
  })
  k.anim((t) => {
    if (!on) return
    const sob = Math.pow(Math.max(0, Math.sin(t * 2.1)), 3)
    m.v.headX = 12 + sob * 7 + Math.sin(t * 13) * 1.5 * sob
    m.v.headZ = 5 + sob * 3
    m.v.bow = (arrived ? 10 : 6) + sob * 5
    if (!arrived) m.v.headY = -24
    else m.v.headY = -8 + Math.sin(t * 0.5) * 6
    m.v.armR2 = 128 + Math.sin(t * 9) * 3 * sob
  })
}

/** Работники прилавка «пыхтя от усилий, выкатили на задний двор … бочку гнилой капусты, которую и свалили в выгребную яму». */
function barrelScene(k: Kit): void {
  const w = COOP_WORKERS.map((look, i) => doll(k, look, BARREL_FROM[0] - 0.4 + i * 0.8, BARREL_FROM[1] - 0.6))
  for (const d of w) d.root.visible = false
  const dir = new THREE.Vector2(BARREL_TO[0] - BARREL_FROM[0], BARREL_TO[1] - BARREL_FROM[1])
  const L = dir.length()
  dir.normalize()
  const yaw = Math.atan2(dir.x, dir.y)
  const perp = new THREE.Vector2(dir.y, -dir.x)
  // бочка на боку
  const roller = k.group(BARREL_FROM[0], 0.36, BARREL_FROM[1])
  roller.rotation.y = yaw
  const spin = k.group(0, 0, 0, { parent: roller })
  const bar = barrelMesh(k, 0, 0, 0, spin)
  bar.rotation.z = Math.PI / 2
  bar.position.x = 0.475
  k.cyl(0.3, 0.3, 0.02, k.mat('#6a4e30', { rough: 1 }), 0, 0.93, 0, { parent: bar })
  roller.visible = false
  // опрокинутая у ямы — капуста ползёт в яму
  const tip = k.group(PIT[0] - PIT_W / 2 - 0.12, 0.0, PIT[1] - 0.15)
  const tb = barrelMesh(k, 0, 0, 0, tip)
  tb.rotation.z = -2.05
  tb.position.set(-0.6, 0.55, 0)
  k.cyl(0.3, 0.3, 0.025, k.mat('#6a4e30', { rough: 1 }), -0.9, 0, 0.55, { parent: tip, rz: 6 })
  const rnd = prng(17)
  const leafM = [k.mat('#8a8a58', { rough: 0.9 }), k.mat('#5e5838', { rough: 0.8 }), k.mat('#4a4428', { rough: 0.7 })]
  for (let i = 0; i < 16; i++) {
    const u = rnd()
    const m = new THREE.Mesh(new THREE.SphereGeometry(0.07 + rnd() * 0.05, 8, 6), leafM[i % 3])
    m.scale.set(1.2, 0.55, 1)
    m.position.set(lerp(0.05, 0.75, u), 0.08 + (1 - u) * 0.15 + rnd() * 0.05, (rnd() - 0.5) * 0.4)
    m.castShadow = true
    tip.add(m)
  }
  tip.visible = false
  // пар от дыхания: «пыхтя»
  const puffMap = softDisc('#f2eee6', 'yd-breath')
  const breath = w.map(() =>
    [0, 1].map(() => {
      const s = sprite(puffMap, '#ffffff', 0)
      k.root.add(s)
      return s
    }),
  )
  let st = ''
  let t0 = -1
  const tmp = new THREE.Vector3()
  // согнулись над бочкой: руки — вниз-вперёд, на её бока
  const PUSH: Pose = { bow: 40, lean: 0, head: [0, -26, 0], armL: [6, -10, 16, 0], armR: [6, -10, 16, 0] }
  k.flagHooks.push((f) => {
    const s = f.barrel === 'roll' || f.barrel === 'dump' ? f.barrel : ''
    if (s === st) return
    st = s
    roller.visible = s === 'roll'
    tip.visible = s === 'dump'
    for (const d of w) d.root.visible = s !== ''
    t0 = -1
    if (s === 'roll') {
      roller.position.set(BARREL_FROM[0], 0.36, BARREL_FROM[1])
      w.forEach((d, i) => d.place(BARREL_FROM[0] - dir.x * 0.75 + perp.x * (i ? -0.33 : 0.33), BARREL_FROM[1] - dir.y * 0.75 + perp.y * (i ? -0.33 : 0.33), yaw / D2R).set(PUSH))
    } else if (s === 'dump') {
      w[0].place(PIT[0] - 2.0, PIT[1] - 1.25, 52).set({ bow: -6, lean: 0, head: [0, -8, 0], armL: ARMS.back, armR: ARMS.back })
      w[1].place(PIT[0] - 1.35, PIT[1] - 1.9, 30).set({ bow: 2, lean: 0, head: [0, -4, 0], armL: [4, 4, 12, 0], armR: [128, 12, 124, 0] })
    }
  })
  k.anim((t, dt) => {
    if (!st) return
    if (t0 < 0) t0 = t
    const age = t - t0
    if (st === 'roll') {
      const s = Math.min(L, Math.max(0, age - 0.8) * 0.5)
      const moving = s < L && age > 0.8
      roller.position.set(BARREL_FROM[0] + dir.x * s, 0.36, BARREL_FROM[1] + dir.y * s)
      spin.rotation.x = s / 0.36
      w.forEach((d, i) => {
        d.root.position.x = roller.position.x - dir.x * 0.75 + perp.x * (i ? -0.33 : 0.33)
        d.root.position.z = roller.position.z - dir.y * 0.75 + perp.y * (i ? -0.33 : 0.33)
        const heave = Math.sin(t * 4.4 + i * 1.3)
        d.v.bow = moving ? 40 + heave * 4 : lerp(d.v.bow, 18, Math.min(1, dt * 2))
        d.v.lean = moving ? Math.sin(s * 9 + i * Math.PI) * 4 : 0
        d.v.headX = moving ? -24 : -6
      })
    } else {
      // распрямляются, отдуваются
      w[0].v.bow = -6 + Math.sin(t * 0.8) * 2
      w[1].v.armR0 = 128 + Math.sin(t * 2.2) * 8
    }
    // пар изо рта: часто, пока толкают; реже — когда отдуваются
    const every = st === 'roll' ? 0.9 : 1.6
    w.forEach((d, i) => {
      breath[i].forEach((s, j) => {
        const q = ((t + i * 0.37 + j * every * 0.5) % every) / every
        const pp = q / 0.5
        s.visible = pp < 1
        if (!s.visible) return
        d.head.updateWorldMatrix(true, false)
        d.head.localToWorld(tmp.set(0, -0.02, 0.16))
        s.position.set(tmp.x + Math.sin(d.root.rotation.y) * pp * 0.25, tmp.y + pp * 0.22, tmp.z + Math.cos(d.root.rotation.y) * pp * 0.25)
        s.scale.setScalar(0.08 + pp * 0.32)
        s.material.opacity = 0.22 * Math.sin(pp * Math.PI)
      })
    })
  })
}

// ───────────── C. сон о свечном заводе ─────────────

function factoryDream(k: Kit): void {
  const g = k.group(XC, 0, 0)
  k.when((f) => f.factory === '1', g)
  const floorM = k.texN(planks('#8a6a40', { dir: 'h', n: 10, worn: 0.6, key: 'dream' }), 18, 26, { rough: 0.8 })
  k.plane(90, 130, floorM, 0, 0.002, 20, { parent: g, rx: -90, receive: true })
  // зал: кирпичная стена с высокими арочными окнами, чугунные колонны, фермы под крышей
  const brick = k.tex(brickTex(), [1.08, 1.2], { rough: 0.95 })
  const holes: [number, number][][] = []
  const winX = [-21, -15.75, -10.5, -5.25, 0, 5.25, 10.5, 15.75, 21]
  for (const x of winX) {
    const pts: [number, number][] = [[x - 1.1, 1.6], [x + 1.1, 1.6]]
    for (let i = 0; i <= 10; i++) {
      const a = (i / 10) * Math.PI
      pts.push([x + Math.cos(a) * 1.1, 6.4 + Math.sin(a) * 1.1])
    }
    holes.push(pts.reverse())
  }
  k.extrude([[-25, 0], [25, 0], [25, 10.5], [-25, 10.5]], 0.5, brick, 0, 0, -13, { parent: g, holes })
  // боковые стены зала — тоже с окнами
  for (const sx of [-1, 1]) {
    const sideHoles: [number, number][][] = []
    // при повороте на ±90° местная ось X стены идёт вдоль мировой Z (со знаком −sx)
    for (const zc of [-8, -2.5, 3]) {
      const lx = -sx * zc
      const pts: [number, number][] = [[lx - 1.0, 1.6], [lx + 1.0, 1.6]]
      for (let i = 0; i <= 10; i++) {
        const a = (i / 10) * Math.PI
        pts.push([lx + Math.cos(a) * 1.0, 6.2 + Math.sin(a) * 1.0])
      }
      sideHoles.push(pts.reverse())
      k.plane(2.0, 5.8, k.glow('#ffe2a0'), sx * 25.4, 4.4, zc, { parent: g, ry: -sx * 90 })
    }
    const [a0, a1] = sx > 0 ? [-9, 13] : [-13, 9]
    k.extrude([[a0, 0], [a1, 0], [a1, 10.5], [a0, 10.5]], 0.5, brick, sx * 25, 0, 0, { parent: g, holes: sideHoles, ry: sx * 90 })
  }
  for (const x of winX) {
    k.plane(2.2, 6, k.glow('#ffe2a0'), x, 4.6, -13.4, { parent: g })
    for (const dx of [-0.37, 0.37]) k.box(0.06, 6.0, 0.06, k.mat('#3a2a18', { rough: 0.8 }), x + dx, 1.6, -13.2, { parent: g })
    for (const y of [3.2, 4.8, 6.4]) k.box(2.2, 0.06, 0.06, k.mat('#3a2a18', { rough: 0.8 }), x, y, -13.2, { parent: g })
  }
  const iron = k.mat('#3a3028', { rough: 0.5, metal: 0.55 })
  for (const x of [-18, -12.5, -7.8, 7.8, 12.5, 18]) for (const z of [-9.5, -2]) k.cyl(0.18, 0.22, 10.4, iron, x, 0, z, { parent: g, seg: 12 })
  for (const z of [-9.5, -2]) k.box(48, 0.35, 0.3, iron, 0, 10.2, z, { parent: g })
  for (let i = 0; i < 13; i++) {
    const x = -24 + i * 4
    k.box(0.25, 0.25, 12.4, iron, x, 10.6, -6.6, { parent: g })
    rod(k, [x, 10.6, -12.6], [x, 13.4, -6.6], 0.1, iron, g)
    rod(k, [x, 13.4, -6.6], [x, 10.6, -0.6], 0.1, iron, g)
  }
  // трубы завода над крышей
  const chim = k.tex(brickTex(), [1.08, 1.2], { rough: 0.95 })
  for (const [x, z, h] of [[-9, -30, 30], [3, -36, 34], [12, -28, 26]] as const) {
    k.cyl(1.0, 1.6, h, chim, x, 0, z, { parent: g, seg: 14 })
    k.cyl(1.2, 1.2, 0.8, iron, x, h - 0.4, z, { parent: g, seg: 14 })
  }
  k.bake(g)
  // барабаны — две огромные катушки (оси поперёк зала), на них витками — толстые восковые канаты;
  // канаты веером сходят с барабанов в длинный чан с расплавленным воском
  const coil = coilTex().clone()
  coil.wrapS = coil.wrapT = THREE.RepeatWrapping
  coil.repeat.set(14, 2.6)
  coil.needsUpdate = true
  const coilM = new THREE.MeshStandardMaterial({ map: coil, roughness: 0.42, emissive: new THREE.Color('#5a3a12'), emissiveIntensity: 0.75 })
  const flange = k.mat('#4a3a2c', { rough: 0.45, metal: 0.6 })
  const dark = k.mat('#2c241c', { rough: 0.5, metal: 0.6 })
  const brass = k.mat(OCHRE, { rough: 0.35, metal: 0.7 })
  const DY = 3.4
  const DZ = -7.0
  const R = 1.95
  const drums: THREE.Group[] = []
  for (const dx of [-4.3, 4.3]) {
    const d = k.group(dx, DY, DZ, { parent: g })
    const core = new THREE.Mesh(new THREE.CylinderGeometry(R, R, 3.0, 64, 1, true), coilM)
    core.rotation.z = Math.PI / 2
    core.castShadow = true
    d.add(core)
    for (const sx of [-1, 1]) {
      const fl = new THREE.Mesh(new THREE.CylinderGeometry(2.35, 2.35, 0.14, 48), flange)
      fl.rotation.z = Math.PI / 2
      fl.position.x = sx * 1.57
      fl.castShadow = true
      d.add(fl)
      for (let i = 0; i < 4; i++) {
        const sp = k.box(0.06, 4.5, 0.18, dark, sx * 1.66, 0, 0, { parent: d })
        sp.geometry.translate(0, -2.25, 0)
        sp.rotation.x = (i * Math.PI) / 4
      }
      k.cyl(0.36, 0.36, 0.3, brass, sx * 1.62, 0, 0, { parent: d, rz: sx * -90, seg: 16 })
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2
        k.ball(0.05, brass, sx * 1.66, Math.cos(a) * 2.2, Math.sin(a) * 2.2, { parent: d })
      }
    }
    drums.push(d)
    // козлы и вал
    const stand = k.group(dx, 0, DZ, { parent: g })
    for (const sx of [-1, 1]) {
      rod(k, [sx * 1.95, 0, -1.3], [sx * 1.95, DY, 0], 0.12, iron, stand)
      rod(k, [sx * 1.95, 0, 1.3], [sx * 1.95, DY, 0], 0.12, iron, stand)
      k.cyl(0.22, 0.22, 0.34, iron, sx * 1.95 - 0.17, DY, 0, { parent: stand, rz: -90 })
    }
    k.cyl(0.13, 0.13, 4.4, iron, -2.2, DY, 0, { parent: stand, rz: -90 })
  }
  // канаты: с каждого барабана — вниз-вперёд, под валик в чане
  const rope = ropeTex().clone()
  rope.wrapS = rope.wrapT = THREE.RepeatWrapping
  rope.repeat.set(10, 1)
  rope.needsUpdate = true
  const ropeM = new THREE.MeshStandardMaterial({ map: rope, roughness: 0.5, emissive: new THREE.Color('#5a3a14'), emissiveIntensity: 0.6 })
  const tz = DZ + R * Math.cos(1.1)
  const ty = DY - R * Math.sin(1.1)
  for (const dx of [-4.3, 4.3])
    for (let i = 0; i < 6; i++) {
      const x = dx - 1.15 + i * 0.46
      const c = new THREE.CatmullRomCurve3([
        new THREE.Vector3(x, DY - R * Math.sin(0.5), DZ + R * Math.cos(0.5)),
        new THREE.Vector3(x, ty, tz),
        new THREE.Vector3(x, 1.25, -4.55),
        new THREE.Vector3(x, 0.95, -4.25),
        new THREE.Vector3(x, 1.25, -3.95),
      ])
      const m = new THREE.Mesh(new THREE.TubeGeometry(c, 30, 0.075, 8, false), ropeM)
      m.castShadow = true
      g.add(m)
    }
  // длинный чан с расплавленным воском, огонь под ним
  const vat = k.group(0, 0, -4.3, { parent: g })
  const vm = k.mat('#2e2620', { rough: 0.5, metal: 0.5 })
  k.box(12.6, 0.12, 1.3, vm, 0, 0.62, 0, { parent: vat })
  for (const sv of [-1, 1]) {
    k.box(12.6, 0.62, 0.08, vm, 0, 0.62, sv * 0.65, { parent: vat })
    k.box(0.08, 0.62, 1.3, vm, sv * 6.3, 0.62, 0, { parent: vat })
  }
  for (const sx of [-6, -2, 2, 6]) for (const sz of [-0.55, 0.55]) k.box(0.12, 0.62, 0.12, vm, sx, 0, sz, { parent: vat })
  k.plane(12.45, 1.15, k.glow('#ffcf72'), 0, 1.12, 0, { parent: vat, rx: -90 })
  k.box(10, 0.4, 0.9, k.mat('#ff9a3a', { emissive: '#ff8a2a', emissiveIntensity: 1.4, rough: 1 }), 0, 0.05, 0, { parent: vat })
  k.cyl(0.1, 0.1, 12.2, iron, -6.1, 0.95, 0, { parent: vat, rz: -90 })
  k.lamp(XC, 1.9, -2.6, '#ffb050', 34, 22, ['dream'])
  // свечи пучками на вешалах
  const candle = k.mat('#f2e6c4', { rough: 0.5, emissive: '#5a4420', emissiveIntensity: 0.25 })
  const rack = k.group(0, 0, 0, { parent: g })
  for (const rx of [-9, 9]) {
    for (const dz of [-0.9, 0.9]) k.box(0.12, 2.6, 0.12, k.mat('#5a4430', { rough: 1 }), rx, 0, 0.6 + dz, { parent: rack })
    k.box(0.08, 0.08, 2.0, k.mat('#5a4430', { rough: 1 }), rx, 2.55, 0.6, { parent: rack })
    for (let b = 0; b < 7; b++) {
      const bz = -0.2 + b * 0.27
      for (let c = 0; c < 6; c++) {
        const a = (c / 6) * Math.PI * 2
        k.cyl(0.022, 0.026, 0.62, candle, rx + Math.cos(a) * 0.05, 1.86, 0.6 + bz + Math.sin(a) * 0.05, { parent: rack, rz: Math.cos(a) * 4, seg: 6 })
      }
    }
  }
  k.bake(rack)
  // золотая дымка и пылинки в лучах
  const mist = softDisc('#ffe6b0', 'yd-mist')
  const rnd = prng(808)
  const clouds = Array.from({ length: 22 }, (_, i) => {
    const s = sprite(mist, '#ffffff', 0.22)
    const base = new THREE.Vector3(XC + (rnd() - 0.5) * 30, 0.6 + rnd() * 9, -12 + rnd() * 16)
    const sz = 4 + rnd() * 6
    s.scale.set(sz * 1.6, sz, 1)
    s.position.copy(base)
    k.root.add(s)
    return { s, base, ph: rnd() * 6, i }
  })
  const motes = Array.from({ length: 40 }, () => {
    const s = sprite(softDisc('#fff6d8', 'yd-mote'), '#ffffff', 0.7, true, false)
    s.scale.setScalar(0.06 + rnd() * 0.08)
    const base = new THREE.Vector3(XC + (rnd() - 0.5) * 18, 0.5 + rnd() * 8, -9 + rnd() * 12)
    s.position.copy(base)
    k.root.add(s)
    return { s, base, ph: rnd() * 6 }
  })
  const steam = Array.from({ length: 6 }, () => {
    const s = sprite(mist, '#ffffff', 0)
    k.root.add(s)
    return s
  })
  k.anim((t) => {
    const on = g.visible
    for (const c of clouds) {
      c.s.visible = on
      c.s.position.set(c.base.x + Math.sin(t * 0.06 + c.ph) * 2.5, c.base.y + Math.sin(t * 0.11 + c.ph) * 0.4, c.base.z)
      c.s.material.opacity = 0.16 + 0.08 * Math.sin(t * 0.3 + c.ph)
    }
    for (const m of motes) {
      m.s.visible = on
      m.s.position.set(m.base.x + Math.sin(t * 0.2 + m.ph) * 0.6, m.base.y + ((t * 0.12 + m.ph) % 1.5) - 0.75, m.base.z + Math.cos(t * 0.17 + m.ph) * 0.4)
      m.s.material.opacity = 0.5 * Math.pow(Math.max(0, Math.sin(t * 1.3 + m.ph * 3)), 3)
    }
    steam.forEach((s, i) => {
      s.visible = on
      const q = (t * 0.18 + i / steam.length) % 1
      s.position.set(XC + (i - 2.5) * 2.2, 1.3 + q * 3.5, -4.3)
      s.scale.setScalar(0.6 + q * 2.4)
      s.material.opacity = 0.3 * Math.sin(q * Math.PI)
    })
    if (!on) return
    // барабаны медленно вращаются, канаты ползут
    for (const d of drums) d.rotation.x = -t * 0.2
    rope.offset.x = t * 0.32
  })
}

// ───────────── свет по времени суток ─────────────

const times: Record<string, TimePreset> = {
  // переулок: последняя оранжевая полоса зари, горят окна
  dusk: {
    sky: ['#17232f', '#3a4756', '#d2683a'],
    // последние лучи — низко слева, вдоль переулка: фасады и прохожие ещё различимы
    sun: { dir: [-0.82, 0.2, 0.55], color: '#ff9a5a', power: 1.6 },
    hemi: { sky: '#56698a', ground: '#2a231c', power: 1.1 },
    fog: { color: '#5b4c4a', density: 0.017 },
    exposure: 1.2,
    sat: 0.48,
    stars: 0.25,
    clouds: { color: '#e0825a', opacity: 0.4 },
    lit: true,
    vignette: 0.6,
  },
  // поздний вечер: объявления клеят при фонаре и луне
  night: {
    sky: ['#04080c', '#0b141b', '#1b2a35'],
    sun: { dir: [0.45, 0.6, 0.66], color: '#9fb6cc', power: 0.85 },
    hemi: { sky: '#3c566e', ground: '#0c1115', power: 0.8 },
    fog: { color: '#0d1820', density: 0.016 },
    exposure: 1.5,
    sat: 0.3,
    disc: { pos: [-60, 48, -220], r: 7, color: '#dfe9f0', glow: 0.4 },
    stars: 0.85,
    lit: true,
    ink: '#04070a',
    paper: '#cdd6dc',
    vignette: 0.7,
  },
  // двор: мягкий пасмурный день
  day: {
    sky: ['#9aa9ad', '#cfcdbd', '#e9e1c9'],
    sun: { dir: [-0.42, 0.78, 0.47], color: '#fff2d8', power: 2.3 },
    hemi: { sky: '#dbe2e2', ground: '#7d6c56', power: 1.25 },
    fog: { color: '#d9d3c1', density: 0.009 },
    exposure: 1.22,
    sat: 0.42,
    clouds: { color: '#fffaf0', opacity: 0.55 },
    vignette: 0.35,
  },
  // «на другое утро»: холодный ранний свет, низкое солнце, туман
  morning: {
    sky: ['#8796a0', '#c3c7c1', '#e4dac4'],
    sun: { dir: [0.75, 0.3, 0.6], color: '#f3e2c6', power: 2.0 },
    hemi: { sky: '#b9c6cf', ground: '#5a5048', power: 1.05 },
    fog: { color: '#c7cbc7', density: 0.016 },
    exposure: 1.22,
    sat: 0.28,
    disc: { pos: [150, 22, -220], r: 7, color: '#fff3dc', glow: 0.55 },
    clouds: { color: '#f4efe6', opacity: 0.4 },
    ink: '#14171a',
    paper: '#e7e6dc',
    vignette: 0.45,
  },
  // сон: тёплая золотая мгла
  dream: {
    sky: ['#4a2e14', '#a8712f', '#f2c46e'],
    sun: { dir: [0.15, 0.55, 0.82], color: '#ffd994', power: 1.7 },
    hemi: { sky: '#ffe2a6', ground: '#6a4420', power: 1.15 },
    fog: { color: '#d7a55c', density: 0.024 },
    exposure: 1.3,
    sat: 0.55,
    disc: { pos: [XC, 30, -220], r: 13, color: '#fff2c4', glow: 0.85 },
    clouds: { color: '#ffd994', opacity: 0.35 },
    ink: '#2a1606',
    paper: '#f7dfa6',
    vignette: 0.72,
  },
}

export const yard3d: Scene3D = {
  id: 'yard',
  title: 'Двор отца Федора',
  fov: 30,
  shadow: { center: [8, 0, 1], size: 52 },
  cast: [FYODOR_STREET, FYODOR, MATUSHKA, COOP_WORKERS[0], COOP_WORKERS[1], CHAUFFEUR],
  defaultTime: 'dusk',
  times,
  build(k) {
    // A. переулок
    laneGround(k)
    farTown(k)
    uispolkom(k)
    neighbourHouse(k)
    sideStreet(k)
    coopFront(k)
    const wicketA = gateA(k)
    smoke(k, vostrikovFront(k), '#cfc8b4', 0.2)
    fence(k, 13.9, 22, -0.15, 2.2, k.mat('#6d5a40', { rough: 1 }), { jitter: 0.08 })
    tree(k, 17.6, -2.6, 8.6, '#33291f', 43)
    const lantern = lanePoles(k)
    laneAds(k)
    const puffs = puffPool(k, 72)
    const car = carRig(k, puffs, lantern)
    const where = fyodorLane(k, car, wicketA)
    fogCloud(k, puffs, where)
    // B. двор
    yardGround(k)
    smoke(k, houseBack(k), '#d8d2c2', 0.16)
    soapHeaps(k)
    coopBack(k)
    const wicketB = gateB(k)
    const fm = k.mat('#6d5a40', { rough: 1 })
    sideFence(k, 29.65, 0.1, 13.2, 2.0, fm)
    sideFence(k, 57.05, 0.1, 13.2, 2.0, fm)
    // сарай в правом углу двора, за ним — соседские крыши и деревья
    {
      const g = k.group(53.8, 0, -1.6)
      const pl = k.tex(planks('#6e5a40', { dir: 'v', n: 12, worn: 1, key: 'shed' }), [2.4, 2.6], { rough: 1 })
      wall(k, 6.2, 2.6, pl, -3.1, 0, 1.55, [[2.2, 0.0, 1.4, 2.0]], { parent: g, thick: 0.12 })
      k.box(1.4, 2.0, 0.06, k.mat('#2a2218', { rough: 1 }), -0.2, 0, 1.2, { parent: g })
      k.box(6.6, 0.1, 3.8, k.mat('#3e3a34', { rough: 0.9 }), 0, 2.7, -0.2, { parent: g, rx: -9 })
      k.box(6.2, 2.6, 2.4, k.mat('#5e4c36', { rough: 1 }), 0, 0, -0.5, { parent: g })
      k.bake(g)
    }
    tree(k, 26.5, 4, 9, '#33291f', 51)
    tree(k, 59.5, 6, 8.5, '#33291f', 53)
    const slots1 = hutch(k, 31.55, 0.55, 0, 3, 2)
    const slots2 = hutch(k, 30.25, 8.3, 90, 2, 2)
    const ken = kennel(k)
    nerka(k, ken, wicketB)
    cesspit(k)
    clothesline(k)
    yardProps(k)
    rabbits(k, [...slots1, ...slots2])
    fyodorHome(k)
    matushka(k)
    barrelScene(k)
    // C. сон
    factoryDream(k)
    fogByDistance(k, times, 30)
  },
  views: {
    wide: { at: [-4.0, 2.7, 1.5], w: 27, h: 10.5 },
    lane: { at: [-4.0, 2.7, 1.5], w: 27, h: 10.5 },
    car: { at: [-9.4, 1.6, 1.6], w: 9.2, h: 5.2, yaw: -6 },
    fog: { at: [-8.3, 1.35, 3.0], w: 7, h: 4.2, yaw: -6 },
    gallop: { at: [-3.4, 1.7, 2.2], w: 16.5, h: 6.8 },
    house: { at: [7.6, 2.9, 0.5], w: 14.5, h: 7.5 },
    coop: { at: [-2.7, 3.0, 0.5], w: 10, h: 6.8 },
    pole: { at: [GLUE_POLE, 1.55, POLE_Z], w: 1.25, h: 1.5 },
    glue: { at: [GLUE_POLE - 0.3, 1.45, POLE_Z + 0.3], w: 4.2, h: 3.0, yaw: 16 },
    yard: { at: [43.4, 2.6, 5], w: 28, h: 11.5 },
    porch: { at: [35.4, 1.5, 3.2], w: 6.2, h: 3.9 },
    hutch: { at: [31.5, 0.95, 1.3], w: 4.4, h: 2.8 },
    kennel: { at: [54.0, 0.75, 3.8], w: 4.4, h: 2.7 },
    pit: { at: [49.6, 0.45, 5.6], w: 4.8, h: 3.2, pitch: 28 },
    barrel: { at: [48.1, 1.3, 2.9], w: 8.6, h: 4.9 },
    skins: { at: [35.4, 1.5, 10.8], w: 9.2, h: 4.2 },
    dead: { at: [43.6, 1.0, 6.4], w: 24, h: 9, pitch: 16 },
    factory: { at: [XC, 3.6, -2.6], w: 19, h: 11.4, yaw: 14 },
  },
  hotspots: {
    car: [SIDE_X + 0.6, 1.0, 2.6],
    pole: [GLUE_POLE, 1.62, POLE_Z + 0.16],
    coop: [COOP.x0 + COOP.w / 2, 4.75, 0.1],
    soap: [35.3, 0.7, 2.4],
    hutch: [31.55, 1.0, 1.0],
    kennel: [KENNEL[0], 0.65, KENNEL[1] + 0.2],
    pit: [PIT[0], 0.35, PIT[1]],
    barrel: [BARREL_FROM[0] + 0.6, 0.7, BARREL_FROM[1] + 0.9],
    skins: [(LINE_A[0] + LINE_B[0]) / 2, 1.6, (LINE_A[1] + LINE_B[1]) / 2],
    drums: [XC - 4.3, 3.4, -5.0],
  },
}

