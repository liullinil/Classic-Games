// Загс уездного города N — в объёме.
// Канцелярия в старом каменном доме на Старопанской площади. Слева — дверь в коридор и перильца,
// за которыми стоят посетители; посередине — часы над лозунгом «Сделал свое дело — и уходи» и стол,
// «походивший на старую надгробную плиту»; справа — окно на площадь и стол трёх сослуживцев.
// Задняя стена — в плоскости z = −3,3; четвёртой стены нет: зритель смотрит из глубины комнаты.
//
// Флаги — те же, что у плоской сцены:
//   cushion — Ипполит Матвеевич сел на синюю войлочную подушечку;
//   couple  — у перилец молодые, за стеклом двери — свидетели;
//   sun     — поднялся во весь рост, солнце лежит на плечах, как эполеты;
//   car     — через площадь ползёт автомобиль Гос. № 1 в фиолетовом дыму;
//   bezwalk — по деревянным мосткам осторожно идёт Безенчук;
//   birds   — с колокольни сыплются галки;  bezdoor — в дверях канцелярии Безенчук.
// Глава IV:
//   reg     — Ипполит Матвеевич «зарегистрировал собственноручно кончину Клавдии Ивановны Петуховой»: пишет
//             в толстую книгу (вместе с cushion); на раскрытой странице — запись о смерти тёщи;
//   vac     — «испросил себе узаконенный двухнедельный отпуск, получил сорок один рубль отпускных»:
//             стоит у стола сослуживцев, старший отсчитывает ему деньги;
//   bye     — «распрощавшись с сослуживцами»: со шляпой в руке у двери, сослуживцы встали из-за стола.
// Флаги в сценарии только прибавляются, поэтому поздние события «гасят» ранние: как только день
// пошёл дальше (car, bezwalk, birds, вечер), молодые ушли, а Ипполит Матвеевич снова сидит.
// Эффекты: stamp — «долго и нежно дышал на квадратные штампы и, привстав, оттискивал их»;
//          bells — на колокольне бьют в колокола, «дрожали стекла».

import * as THREE from 'three'
import type { Scene3D, TimePreset } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Arm, type Doll, type DollLook, type Leg, type Pose } from '../../../src/stage3d/doll'
import { dims, eyeAt } from '../../../src/stage3d/doll-parts'
import { pole, tree, wall, wire, type Flags, type Kit } from '../../../src/stage3d/kit'
import { canvasTex, cloth, mud, planks, plaster, roofTin, signTex, softDisc, speckle, stains } from '../../../src/stage3d/textures'
import { BEZENCHUK, BRIDE, GROOM, IPPOLIT, TOWNSWOMAN, WITNESS } from './cast'

const INK = '#1c1915'
const PAPER = '#efe6d0'
const RED = '#c8321f'
const OCHRE = '#d7a03a'

// ───────────── размеры ─────────────

/** Половина ширины комнаты. */
const RX = 4.3
/** Внутренняя плоскость задней стены. */
const BZ = -3.3
/** Толщина капитальной стены. */
const WT = 0.5
/** Высота потолка: дом старый, купеческий. */
const CH = 4.0
/** Передний срез боковых стен и потолка. */
const FZ = 0.3
/** Окно на Старопанскую площадь. */
const WIN = { x0: 1.8, x1: 3.8, y0: 0.9, y1: 3.25 }
/** Дверь канцелярии в коридор. */
const DOOR = { x0: -3.75, x1: -2.85, h: 2.25 }
/** Ось часов и лозунга. */
const CLX = 0.25
/** Лампочка под потолком. */
const LAMP_X = 0.95
/** Стол регистрации смертей и браков. */
const DESK = { x: 0.3, z: -1.0, w: 1.9, d: 0.85, h: 0.78 }
/** Где сидит Ипполит Матвеевич и где стоит за столом. */
const IPX = 0.45
const SEAT_Z = -1.82
const STAND_Z = -1.7
/** Площадь за окном ниже пола канцелярии: дом стоит на высоком цоколе. */
const GY = -0.5
/** Утреннее солнце — справа и сзади, низко: лучи из окна ложатся ему на плечи. */
const SUN: [number, number, number] = [0.752, 0.361, -0.551]

const rad = (d: number) => (d * Math.PI) / 180
const clamp01 = (x: number) => Math.min(1, Math.max(0, x))
const smooth = (a: number, b: number, x: number) => {
  const t = clamp01((x - a) / (b - a))
  return t * t * (3 - 2 * t)
}
const inOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

/** Плавные перемещения предметов — по часам сцены (их же слушают куклы). */
class Tweens {
  t = 0
  private list: { f: (v: number) => void; a: number; b: number; t0: number; d: number; ok: () => void }[] = []
  go(f: (v: number) => void, a: number, b: number, d: number): Promise<void> {
    return new Promise((ok) => this.list.push({ f, a, b, t0: this.t, d: Math.max(0.001, d), ok }))
  }
  tick(t: number): void {
    this.t = t
    this.list = this.list.filter((w) => {
      const p = Math.min(1, (t - w.t0) / w.d)
      w.f(w.a + (w.b - w.a) * inOut(p))
      if (p >= 1) w.ok()
      return p < 1
    })
  }
}

/** Номер текущей сценки персонажа: смена состояния обрывает прежние «петли» игры. */
class Cue {
  n = 0
  next(): number {
    return ++this.n
  }
  live(id: number): boolean {
    return id === this.n
  }
}

// ───────────── фактуры ─────────────

function dialTex(): THREE.CanvasTexture {
  return canvasTex('zags-dial', 256, 256, (ctx, w, h, rnd) => {
    const c = w / 2
    ctx.fillStyle = '#3a2618'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#efe5ca'
    ctx.beginPath()
    ctx.arc(c, c, 123, 0, Math.PI * 2)
    ctx.fill()
    ctx.strokeStyle = INK
    for (let i = 0; i < 60; i++) {
      const a = (i / 60) * Math.PI * 2
      const big = i % 5 === 0
      ctx.lineWidth = big ? 3.4 : 1.3
      ctx.beginPath()
      ctx.moveTo(c + Math.sin(a) * (big ? 99 : 106), c - Math.cos(a) * (big ? 99 : 106))
      ctx.lineTo(c + Math.sin(a) * 113, c - Math.cos(a) * 113)
      ctx.stroke()
    }
    ctx.fillStyle = INK
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.font = "700 25px 'Old Standard TT', Georgia, serif"
    const R = ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI']
    R.forEach((s, i) => {
      const a = (i / 12) * Math.PI * 2
      ctx.save()
      ctx.translate(c + Math.sin(a) * 80, c - Math.cos(a) * 80)
      ctx.rotate(a)
      ctx.fillText(s, 0, 0)
      ctx.restore()
    })
    // старый «Павелъ Буре» — ещё с ерами
    ctx.font = "italic 700 15px 'Old Standard TT', Georgia, serif"
    ctx.fillText('Павелъ Буре', c, c + 42)
    stains(ctx, w, h, rnd, 7, 0.16, 0.2)
    speckle(ctx, w, h, rnd, 900, 0.08)
  })
}

function calendarTex(): THREE.CanvasTexture {
  return canvasTex('zags-calendar', 160, 220, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#f2e9d2'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = RED
    ctx.fillRect(0, 0, w, 44)
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillStyle = PAPER
    ctx.font = "700 24px 'Oswald Variable', 'Oswald', sans-serif"
    ctx.fillText('АПРЕЛЬ', w / 2, 23)
    ctx.fillStyle = INK
    ctx.font = "700 98px 'Oswald Variable', 'Oswald', sans-serif"
    ctx.fillText('15', w / 2, 112)
    ctx.font = "500 21px 'Oswald Variable', 'Oswald', sans-serif"
    ctx.fillText('ПЯТНИЦА', w / 2, 178)
    ctx.fillStyle = '#5a5248'
    ctx.font = "400 14px 'Oswald Variable', 'Oswald', sans-serif"
    ctx.fillText('1927', w / 2, 204)
    speckle(ctx, w, h, rnd, 500, 0.08)
  })
}

/** Страница толстой книги: графы и фиолетовые строчки «старушечьим почерком». */
function pageTex(): THREE.CanvasTexture {
  return canvasTex('zags-page', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#eee6cf'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = 'rgba(70,60,120,0.35)'
    ctx.lineWidth = 1
    for (let y = 30; y < h; y += 16) {
      ctx.beginPath()
      ctx.moveTo(8, y)
      ctx.lineTo(w - 8, y)
      ctx.stroke()
    }
    ctx.strokeStyle = 'rgba(150,40,30,0.5)'
    for (const x of [50, 150]) {
      ctx.beginPath()
      ctx.moveTo(x, 0)
      ctx.lineTo(x, h)
      ctx.stroke()
    }
    ctx.strokeStyle = 'rgba(64,30,96,0.78)'
    ctx.lineWidth = 1.3
    for (let y = 28; y < h - 30; y += 16) {
      let x = 56 + rnd() * 6
      const end = w - 16 - rnd() * 70
      ctx.beginPath()
      ctx.moveTo(x, y)
      while (x < end) {
        x += 3 + rnd() * 3
        ctx.lineTo(x, y - 2 - rnd() * 6 + (rnd() < 0.15 ? 4 : 0))
      }
      ctx.stroke()
    }
    stains(ctx, w, h, rnd, 4, 0.1, 0.3)
  })
}

/**
 * Запись в книге регистрации смертей — «старушечьим почерком» фиолетовыми чернилами: «кончину Клавдии Ивановны
 * Петуховой, пятидесяти девяти лет, домашней хозяйки, беспартийной, жительство имевшей в уездном городе N
 * и родом происходившей из дворян Старгородской губернии».
 */
function deathPageTex(): THREE.CanvasTexture {
  return canvasTex('zags-death', 256, 336, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#eee6cf'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = 'rgba(70,60,120,0.35)'
    ctx.lineWidth = 1
    for (let y = 30; y < h; y += 18) {
      ctx.beginPath()
      ctx.moveTo(8, y)
      ctx.lineTo(w - 8, y)
      ctx.stroke()
    }
    ctx.strokeStyle = 'rgba(150,40,30,0.5)'
    ctx.beginPath()
    ctx.moveTo(36, 0)
    ctx.lineTo(36, h)
    ctx.stroke()
    ctx.fillStyle = 'rgba(40,30,20,0.85)'
    ctx.font = `700 13px 'Old Standard TT', Georgia, serif`
    ctx.fillText('О СМЕРТИ', 92, 20)
    const ink = 'rgba(64,30,110,0.9)'
    ctx.fillStyle = ink
    ctx.font = `italic 600 13px 'Old Standard TT', Georgia, serif`
    const lines = ['Петухова', 'Клавдия Ивановна', '59 лет, дом. хоз.,', 'беспартийная,', 'жит. г. N,', 'из дворян', 'Старгородской губ.']
    lines.forEach((s, i) => {
      ctx.save()
      ctx.translate(44, 44 + i * 18)
      ctx.rotate((rnd() - 0.5) * 0.03)
      ctx.fillText(s, 0, 0)
      ctx.restore()
    })
    ctx.fillText('№ 31', 6, 44)
    // подпись делопроизводителя с росчерком
    ctx.strokeStyle = ink
    ctx.lineWidth = 1.4
    ctx.beginPath()
    ctx.moveTo(120, 190)
    ctx.bezierCurveTo(140, 170, 150, 205, 170, 186)
    ctx.bezierCurveTo(190, 168, 200, 200, 236, 182)
    ctx.stroke()
    stains(ctx, w, h, rnd, 4, 0.1, 0.3)
  })
}

/** Столешница — «старая надгробная плита»: серый камень, прожилки, чернильные кляксы. */
function slabTex(): THREE.CanvasTexture {
  return canvasTex('zags-slab', 512, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#9a968a'
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 30, 0.22, 0.45)
    for (let i = 0; i < 9; i++) {
      ctx.strokeStyle = `rgba(${rnd() < 0.5 ? '60,58,52' : '222,218,206'},${0.16 + rnd() * 0.2})`
      ctx.lineWidth = 0.8 + rnd() * 1.6
      ctx.beginPath()
      let x = rnd() * w
      let y = rnd() * h
      ctx.moveTo(x, y)
      for (let j = 0; j < 8; j++) {
        x += 20 + rnd() * 50
        y += (rnd() - 0.5) * 40
        ctx.lineTo(x, y)
      }
      ctx.stroke()
    }
    speckle(ctx, w, h, rnd, 7000, 0.16, 2.5)
    for (let i = 0; i < 6; i++) {
      ctx.fillStyle = `rgba(52,30,84,${0.25 + rnd() * 0.3})`
      ctx.beginPath()
      ctx.ellipse(rnd() * w, rnd() * h, 3 + rnd() * 9, 2 + rnd() * 6, rnd() * 3, 0, Math.PI * 2)
      ctx.fill()
    }
  })
}

/** Луч солнца: ярко у окна, мягко гаснет у плеч Ипполита Матвеевича; по краям размыт, внутри — пыльные струи. */
function shaftTex(): THREE.CanvasTexture {
  return canvasTex('zags-shaft', 64, 256, (ctx, w, h) => {
    const img = ctx.createImageData(w, h)
    for (let y = 0; y < h; y++) {
      const v = y / (h - 1)
      const along = (0.42 + 0.58 * (1 - v)) * (1 - smooth(0.86, 1, v))
      for (let x = 0; x < w; x++) {
        const u = x / (w - 1)
        const edge = Math.pow(Math.sin(Math.PI * u), 0.7)
        const streak = 0.72 + 0.28 * Math.sin(u * 37 + Math.sin(u * 11 + v * 3) * 2)
        const i = (y * w + x) * 4
        img.data[i] = 255
        img.data[i + 1] = 238
        img.data[i + 2] = 196
        img.data[i + 3] = Math.round(along * edge * streak * 255)
      }
    }
    ctx.putImageData(img, 0, 0)
  })
}

/** Блик на стёклах пенсне — «белым прожекторным светом». */
function starTex(): THREE.CanvasTexture {
  return canvasTex('zags-star', 128, 128, (ctx, w) => {
    const c = w / 2
    const g = ctx.createRadialGradient(c, c, 0, c, c, c)
    g.addColorStop(0, 'rgba(255,255,255,1)')
    g.addColorStop(0.12, 'rgba(255,252,240,0.85)')
    g.addColorStop(0.4, 'rgba(255,244,214,0.16)')
    g.addColorStop(1, 'rgba(255,244,214,0)')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, w)
    ctx.fillStyle = 'rgba(255,255,255,0.9)'
    for (const a of [0.3, 0.3 + Math.PI / 2]) {
      ctx.save()
      ctx.translate(c, c)
      ctx.rotate(a)
      ctx.beginPath()
      ctx.moveTo(-c, 0)
      ctx.lineTo(0, -2.4)
      ctx.lineTo(c, 0)
      ctx.lineTo(0, 2.4)
      ctx.closePath()
      ctx.fill()
      ctx.restore()
    }
  })
}

/** Небо за площадью — написанный задник (утро, полдень и ледяной вечер). */
function skyTex(key: string, top: string, mid: string, low: string, glow: [number, number, string] | null, cloud: string): THREE.CanvasTexture {
  return canvasTex(key, 512, 256, (ctx, w, h, rnd) => {
    const g = ctx.createLinearGradient(0, 0, 0, h)
    g.addColorStop(0, top)
    g.addColorStop(0.5, mid)
    g.addColorStop(0.74, low)
    g.addColorStop(1, low)
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    if (glow) {
      const [gx, gy, gc] = glow
      const rg = ctx.createRadialGradient(gx * w, gy * h, 0, gx * w, gy * h, w * 0.4)
      rg.addColorStop(0, gc)
      rg.addColorStop(1, 'rgba(255,255,255,0)')
      ctx.fillStyle = rg
      ctx.fillRect(0, 0, w, h)
    }
    for (let i = 0; i < 16; i++) {
      const x = rnd() * w
      const y = h * (0.12 + rnd() * 0.5)
      const rx = 30 + rnd() * 90
      const ry = 5 + rnd() * 12
      const cg = ctx.createRadialGradient(x, y, 0, x, y, rx)
      cg.addColorStop(0, cloud)
      cg.addColorStop(1, 'rgba(255,255,255,0)')
      ctx.save()
      ctx.translate(x, y)
      ctx.scale(1, ry / rx)
      ctx.translate(-x, -y)
      ctx.fillStyle = cg
      ctx.fillRect(x - rx, y - rx, rx * 2, rx * 2)
      ctx.restore()
    }
  })
}

/** Пятна на касторовой шляпе. */
function hatTex(): THREE.CanvasTexture {
  return canvasTex('zags-hat', 128, 64, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#5b4c3e'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 7; i++) {
      ctx.fillStyle = `rgba(30,22,14,${0.25 + rnd() * 0.3})`
      ctx.beginPath()
      ctx.ellipse(rnd() * w, rnd() * h, 4 + rnd() * 9, 3 + rnd() * 6, rnd() * 3, 0, Math.PI * 2)
      ctx.fill()
    }
    speckle(ctx, w, h, rnd, 600, 0.12)
  })
}

/** Плетёная корзина для бумаг. */
function wickerTex(): THREE.CanvasTexture {
  return canvasTex('zags-wicker', 128, 128, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#8a6a3e'
    ctx.fillRect(0, 0, w, h)
    for (let y = 0; y < h; y += 8) {
      for (let x = 0; x < w; x += 16) {
        ctx.fillStyle = (x / 16 + y / 8) % 2 ? '#a07c48' : '#6e5230'
        ctx.fillRect(x, y, 16, 7)
      }
    }
    speckle(ctx, w, h, rnd, 500, 0.15)
  })
}

// ───────────── комната ─────────────

function room(k: Kit): void {
  const g = k.group()
  const wallTex = plaster('#dccfae', { worn: 0.42, key: 'zags-wall' })
  const dadoTex = plaster('#788670', { worn: 0.35, key: 'zags-dado' })
  const upper = k.tex(wallTex, [3.2, 3], { rough: 0.95 })
  const dado = k.texN(dadoTex, 3, 1, { rough: 0.55 })
  const dadoS = k.texN(dadoTex, 1.5, 1, { rough: 0.55 })
  const side = k.texN(wallTex, 1.2, 1.3, { rough: 0.95 })
  const ceil = k.texN(plaster('#e6dfcb', { worn: 0.3, key: 'zags-ceil' }), 3, 1.5, { rough: 1 })
  const rail = k.mat('#4f5c4a', { rough: 0.5 })
  const plinth = k.mat('#3e2c20', { rough: 0.7 })
  const cornice = k.mat('#e9e2cf', { rough: 0.9 })
  const depth = FZ - (BZ - WT)
  const zc = (FZ + BZ - WT) / 2

  // пол: крашеные доски, вытертые у стола и у двери
  k.plane(RX * 2 + 2, 11, k.texN(planks('#6c4a31', { dir: 'h', n: 10, worn: 0.9, key: 'zags-floor' }), 3.4, 7.7, { rough: 0.8 }), 0, 0, 1.8, { rx: -90, receive: true })
  // задняя стена с проёмами двери и окна
  wall(k, RX * 2 + WT * 2, CH, upper, -RX - WT, 0, BZ, [
    [DOOR.x0 + RX + WT, 0.004, DOOR.x1 - DOOR.x0, DOOR.h],
    [WIN.x0 + RX + WT, WIN.y0, WIN.x1 - WIN.x0, WIN.y1 - WIN.y0],
  ], { parent: g, thick: WT })
  // боковые стены и потолок
  k.box(WT, CH, depth, side, -RX - WT / 2, 0, zc, { parent: g })
  k.box(WT, CH, depth, side, RX + WT / 2, 0, zc, { parent: g })
  k.box(RX * 2 + WT * 2, 0.25, depth, ceil, 0, CH, zc, { parent: g })
  // «панель, крашенная масляной краской» — на задней стене по кускам, в обход двери и окна
  const DH = 1.15
  const seg = (x0: number, x1: number, h: number) => {
    k.box(x1 - x0, h, 0.02, dado, (x0 + x1) / 2, 0, BZ + 0.012, { parent: g })
    k.box(x1 - x0, 0.045, 0.035, rail, (x0 + x1) / 2, h, BZ + 0.018, { parent: g })
  }
  seg(-RX, DOOR.x0 - 0.1, DH)
  seg(DOOR.x1 + 0.1, WIN.x0, DH)
  seg(WIN.x1, RX, DH)
  k.box(WIN.x1 - WIN.x0, WIN.y0, 0.02, dado, (WIN.x0 + WIN.x1) / 2, 0, BZ + 0.012, { parent: g })
  for (const sx of [-1, 1]) {
    k.box(0.02, DH, depth - WT, dadoS, sx * (RX - 0.012), 0, (FZ + BZ) / 2, { parent: g })
    k.box(0.035, 0.045, depth - WT, rail, sx * (RX - 0.018), DH, (FZ + BZ) / 2, { parent: g })
    k.box(0.03, 0.13, depth - WT, plinth, sx * (RX - 0.03), 0, (FZ + BZ) / 2, { parent: g })
    k.box(0.12, 0.12, depth - WT, cornice, sx * (RX - 0.06), CH - 0.12, (FZ + BZ) / 2, { parent: g })
  }
  // плинтус и карниз задней стены
  k.box(DOOR.x0 - 0.1 + RX, 0.13, 0.03, plinth, (-RX + DOOR.x0 - 0.1) / 2, 0, BZ + 0.03, { parent: g })
  k.box(RX - DOOR.x1 - 0.1, 0.13, 0.03, plinth, (DOOR.x1 + 0.1 + RX) / 2, 0, BZ + 0.03, { parent: g })
  k.box(RX * 2, 0.12, 0.12, cornice, 0, CH - 0.12, BZ + 0.06, { parent: g })
  // крысиная нора в плинтусе — неподалёку от погрызенного угла стола
  k.extrude(
    [[-0.07, 0], [0.07, 0], [0.07, 0.06], [0.04, 0.1], [0, 0.11], [-0.04, 0.1], [-0.07, 0.06]],
    0.03,
    k.mat('#0c0907', { rough: 1 }),
    -0.85,
    0.002,
    BZ + 0.05,
    { parent: g, cast: false },
  )
  // потолочная розетка
  k.lathe([[0, 0], [0.18, 0], [0.16, -0.02], [0.1, -0.035], [0, -0.04]], cornice, LAMP_X, CH, -1.0, { parent: g })
  k.bake(g)
}

// ───────────── разрез дома: архив над канцелярией, чердак, крыша ─────────────

/**
 * Над канцелярией — архив загса: стеллажи с делами, из которых «можно было почерпнуть все сведения
 * о родословных жителей города N»; выше — чердак под железной крышей. Видно на узких экранах,
 * где лишняя высота кадра уходит вверх.
 */
function upstairs(k: Kit): void {
  const g = k.group()
  const Y1 = CH + 0.25
  const H2 = 3.4
  const Y2 = Y1 + H2
  const depth = FZ - (BZ - WT)
  const zc = (FZ + BZ - WT) / 2
  const archTex = plaster('#c9bc9a', { worn: 0.8, key: 'zags-arch' })
  const wm = k.tex(archTex, [3.2, 3], { rough: 1 })
  const side = k.texN(archTex, 1.2, 1.1, { rough: 1 })
  const sec = k.mat('#3a3029', { rough: 1 })
  // пол архива, стены, потолок
  k.plane(RX * 2, depth - WT, k.texN(planks('#5e4632', { dir: 'h', n: 10, worn: 1, key: 'zags-arch-floor' }), 3, 1.4, { rough: 0.95 }), 0, Y1 + 0.003, (FZ + BZ) / 2, { parent: g, rx: -90, receive: true })
  wall(k, RX * 2 + WT * 2, H2, wm, -RX - WT, Y1, BZ, [[WIN.x0 + 0.15 + RX + WT, 0.9, WIN.x1 - WIN.x0 - 0.3, 1.7]], { parent: g, thick: WT })
  k.box(WT, H2, depth, side, -RX - WT / 2, Y1, zc, { parent: g })
  k.box(WT, H2, depth, side, RX + WT / 2, Y1, zc, { parent: g })
  k.box(RX * 2 + WT * 2, 0.2, depth, k.mat('#6a5a48', { rough: 1 }), 0, Y2, zc, { parent: g })
  // окно архива
  const paint = k.mat('#ddd6c2', { rough: 0.8 })
  const wx0 = WIN.x0 + 0.15
  const wx1 = WIN.x1 - 0.15
  const zf = BZ - 0.3
  for (const [x, y, w, h] of [[(wx0 + wx1) / 2, Y1 + 0.9, wx1 - wx0, 0.07], [(wx0 + wx1) / 2, Y1 + 2.53, wx1 - wx0, 0.07], [wx0 + 0.035, Y1 + 0.9, 0.07, 1.7], [wx1 - 0.035, Y1 + 0.9, 0.07, 1.7], [(wx0 + wx1) / 2, Y1 + 0.9, 0.05, 1.7], [(wx0 + wx1) / 2, Y1 + 1.85, wx1 - wx0, 0.05]] as const) {
    k.box(w, h, 0.1, paint, x, y, zf, { parent: g })
  }
  k.box(wx1 - wx0 + 0.1, 0.04, 0.34, paint, (wx0 + wx1) / 2, Y1 + 0.86, BZ - 0.14, { parent: g })
  // стеллажи с делами табачного цвета
  const wood = k.mat('#4f3626', { rough: 0.8 })
  const tones = ['#a8854e', '#96753f', '#b7955c', '#a07c45', '#8a6a3a', '#6e5a40', '#b08c52', '#c2a272']
  for (const sx of [-3.45, -1.85, -0.25]) {
    k.box(0.05, 2.75, 0.44, wood, sx - 0.72, Y1, BZ + 0.25, { parent: g })
    k.box(0.05, 2.75, 0.44, wood, sx + 0.72, Y1, BZ + 0.25, { parent: g })
    k.box(1.44, 2.75, 0.02, k.mat('#3a2a1e', { rough: 1 }), sx, Y1, BZ + 0.04, { parent: g })
    for (let s = 0; s < 6; s++) {
      const sy = Y1 + 0.06 + s * 0.52
      k.box(1.44, 0.03, 0.44, wood, sx, sy, BZ + 0.25, { parent: g })
      if (s === 5) break
      let x = sx - 0.68
      while (x < sx + 0.62) {
        const fw = 0.05 + k.rnd() * 0.07
        const fh = 0.3 + k.rnd() * 0.14
        if (k.rnd() < 0.12) {
          // стопка, положенная плашмя
          k.box(0.3, fw * 1.4, 0.3, k.mat(tones[Math.floor(k.rnd() * tones.length)], { rough: 0.95 }), x + 0.15, sy + 0.03, BZ + 0.27, { parent: g })
          x += 0.32
        } else {
          k.box(fw, fh, 0.32, k.mat(tones[Math.floor(k.rnd() * tones.length)], { rough: 0.95 }), x + fw / 2, sy + 0.03, BZ + 0.27, { parent: g, rz: (k.rnd() - 0.5) * 7 })
          x += fw + 0.006
        }
      }
    }
  }
  // стремянка, связки дел на полу, эмалированная табличка
  for (const s of [-1, 1]) k.box(0.05, 2.6, 0.05, wood, 1.55 + s * 0.22, Y1, BZ + 0.6, { parent: g, rx: -12 })
  for (let i = 0; i < 5; i++) k.box(0.44, 0.03, 0.08, wood, 1.55, Y1 + 0.4 + i * 0.45, BZ + 0.58 - i * 0.094, { parent: g })
  const string = k.mat('#e4dcc4', { rough: 1 })
  for (const [bx, bz, by] of [[2.6, -1.4, 0], [2.95, -1.3, 0], [2.75, -1.35, 0.22], [-3.6, -1.0, 0]] as const) {
    k.box(0.34, 0.22, 0.26, k.mat('#d8ccaa', { rough: 1 }), bx, Y1 + by, bz, { parent: g, ry: bx * 20 })
    k.box(0.35, 0.225, 0.015, string, bx, Y1 + by, bz, { parent: g, ry: bx * 20 })
  }
  k.plane(0.6, 0.2, k.mat('#ffffff', { map: signTex('zags-archive', 3, 1, [{ text: 'АРХИВ', size: 0.56, color: '#efe6d0', ls: 0.3 }], { bg: '#2e3b48', border: '#efe6d0', worn: 0.4 }), rough: 0.5 }), 1.25, Y1 + 2.45, BZ + 0.01, { parent: g })
  // чердак под железной крышей; посреди хлама — сломанный венский стул
  const Y3 = Y2 + 0.2
  const span = RX + WT + 0.45
  const rise = 2.5
  const len = Math.hypot(span, rise)
  const ang = (Math.atan2(rise, span) * 180) / Math.PI
  const roofM = k.texN(roofTin('#4a4440'), 2, 3, { rough: 0.7, metal: 0.25 })
  for (const s of [-1, 1]) k.box(len + 0.1, 0.14, depth + 0.5, roofM, (s * span) / 2, Y3 + rise / 2 - 0.1, zc + 0.15, { parent: g, rz: -s * ang })
  k.extrude([[-span + 0.45, 0], [span - 0.45, 0], [0, rise - 0.3]], WT, k.mat('#7a6a58', { rough: 1 }), 0, Y3, BZ, { parent: g })
  k.plane(RX * 2, depth - WT, k.texN(planks('#4a3a2c', { dir: 'h', n: 8, worn: 1, key: 'zags-attic' }), 3, 1.4, { rough: 1 }), 0, Y3 + 0.003, (FZ + BZ) / 2, { parent: g, rx: -90, receive: true })
  const beam = k.mat('#4a3a2a', { rough: 0.9 })
  k.box(0.14, rise - 0.3, 0.14, beam, 0, Y3, -1.6, { parent: g })
  k.box(span * 1.2, 0.12, 0.12, beam, 0, Y3 + 1.1, -1.6, { parent: g })
  k.box(0.6, 3.1, 0.6, k.mat('#7a4a36', { rough: 1 }), 2.4, Y3, -2.2, { parent: g })
  k.box(0.7, 0.12, 0.7, k.mat('#5a3a2a', { rough: 1 }), 2.4, Y3 + 3.1, -2.2, { parent: g })
  const bent = k.mat('#3e2618', { rough: 0.6 })
  const ch = k.group(-1.6, Y3, -1.2, { parent: g, rz: 78, ry: 30 })
  const seat = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.02, 6, 24), bent)
  seat.rotation.x = Math.PI / 2
  seat.position.set(0, 0.45, 0)
  ch.add(seat)
  k.tube([[-0.16, 0.45, -0.12], [-0.18, 0.75, -0.17], [0, 0.98, -0.2], [0.18, 0.75, -0.17], [0.16, 0.45, -0.12]], 0.016, bent, { parent: ch })
  k.cyl(0.014, 0.014, 0.45, bent, 0.14, 0, 0.14, { parent: ch })
  k.cyl(0.014, 0.014, 0.45, bent, -0.14, 0, 0.14, { parent: ch })
  k.box(0.7, 0.4, 0.42, k.mat('#5a3e28', { rough: 0.9 }), 1.0, Y3, -2.2, { parent: g })
  // срез стен и перекрытий — как на архитектурном разрезе
  k.box(RX * 2 + WT * 2, 0.25, 0.012, sec, 0, CH, FZ + 0.006, { parent: g })
  k.box(RX * 2 + WT * 2, 0.2, 0.012, sec, 0, Y2, FZ + 0.006, { parent: g })
  for (const sx of [-1, 1]) k.box(WT, Y3, 0.012, sec, sx * (RX + WT / 2), 0, FZ + 0.006, { parent: g })
  k.bake(g)
  k.plane(wx1 - wx0 - 0.08, 1.62, k.mat('#e2ece8', { rough: 0.05, metal: 0.15, transparent: true, opacity: 0.12 }), (wx0 + wx1) / 2, Y1 + 1.75, zf - 0.01, { receive: false })
}

// ───────────── дверь канцелярии и коридор ─────────────

function doorway(k: Kit): void {
  const g = k.group()
  const frameM = k.mat('#4f3626', { rough: 0.7 })
  const cx = (DOOR.x0 + DOOR.x1) / 2
  const dw = DOOR.x1 - DOOR.x0
  // наличник и порог
  k.box(0.1, DOOR.h + 0.1, 0.035, frameM, DOOR.x0 - 0.05, 0, BZ + 0.017, { parent: g })
  k.box(0.1, DOOR.h + 0.1, 0.035, frameM, DOOR.x1 + 0.05, 0, BZ + 0.017, { parent: g })
  k.box(dw + 0.22, 0.11, 0.04, frameM, cx, DOOR.h, BZ + 0.02, { parent: g })
  k.box(dw, 0.03, WT, k.mat('#5a4030', { rough: 0.8 }), cx, 0, BZ - WT / 2, { parent: g })
  // коридор: крашеные стены, лавка для ожидающих, объявление
  const cw = k.texN(plaster('#b9b39a', { worn: 0.8, key: 'zags-corr' }), 2, 1.5, { rough: 1 })
  const cz = BZ - WT - 1.15
  k.box(2.7, 0.02, 2.4, k.texN(planks('#5e4632', { dir: 'h', n: 8, worn: 1, key: 'zags-corr-floor' }), 2, 2, { rough: 1 }), cx, -0.02, cz, { parent: g })
  k.box(2.7, 3.0, 0.1, cw, cx, 0, cz - 1.2, { parent: g })
  k.box(0.1, 3.0, 2.4, cw, cx - 1.35, 0, cz, { parent: g })
  k.box(0.1, 3.0, 2.4, cw, cx + 1.35, 0, cz, { parent: g })
  k.box(2.7, 0.1, 2.4, k.mat('#d8d2bf', { rough: 1 }), cx, 3.0, cz, { parent: g })
  const bench = k.mat('#6b4d33', { rough: 0.9 })
  k.box(0.36, 0.05, 1.6, bench, cx - 1.1, 0.44, cz - 0.1, { parent: g })
  for (const dz of [-0.7, 0.6]) k.box(0.32, 0.44, 0.06, bench, cx - 1.1, 0, cz - 0.1 + dz, { parent: g })
  k.plane(0.5, 0.66, k.mat('#ffffff', {
    map: signTex('zags-notice', 1.5, 2, [
      { text: 'ГРАЖДАНЕ!', size: 0.26, color: RED },
      { text: 'О РОЖДЕНИИ', size: 0.15, color: INK },
      { text: 'И СМЕРТИ', size: 0.15, color: INK },
      { text: 'ЗАЯВЛЯТЬ', size: 0.15, color: INK },
      { text: 'В 3-ДНЕВНЫЙ СРОК', size: 0.13, color: INK },
    ], { bg: '#e8dfc4', worn: 0.8 }),
    rough: 0.9,
  }), cx + 0.55, 1.6, cz - 1.14, { parent: g })
  k.bake(g)
}

/** Полотно двери: филёнки внизу, стекло наверху; на петлях справа, открывается в комнату. */
function doorLeaf(k: Kit): THREE.Group {
  const lw = DOOR.x1 - DOOR.x0 - 0.02
  const leaf = k.group(DOOR.x1 - 0.01, 0, BZ - 0.07)
  const m = k.mat('#6f4c35', { rough: 0.62 })
  const panel = k.mat('#5d3f2c', { rough: 0.66 })
  const H = DOOR.h - 0.01
  const t = 0.045
  k.box(0.1, H, t, m, -0.05, 0.005, 0, { parent: leaf })
  k.box(0.1, H, t, m, -lw + 0.05, 0.005, 0, { parent: leaf })
  k.box(lw - 0.2, 0.2, t, m, -lw / 2, 0.005, 0, { parent: leaf })
  k.box(lw - 0.2, 0.12, t, m, -lw / 2, 1.0, 0, { parent: leaf })
  k.box(lw - 0.2, 0.11, t, m, -lw / 2, H - 0.105, 0, { parent: leaf })
  // филёнки
  for (const [y0, y1] of [[0.2, 0.58], [0.62, 1.0]]) {
    k.box(lw - 0.2, y1 - y0, 0.022, panel, -lw / 2, y0, 0, { parent: leaf })
    k.box(lw - 0.32, y1 - y0 - 0.12, 0.03, m, -lw / 2, y0 + 0.06, 0, { parent: leaf })
  }
  k.box(lw - 0.2, 0.04, t * 0.8, panel, -lw / 2, 0.58, 0, { parent: leaf })
  // стекло с крестом переплёта: за ним — свидетели, «за которыми невеста сбегала во двор»
  const gy0 = 1.12
  const gy1 = H - 0.105
  k.box(0.03, gy1 - gy0, t * 0.7, m, -lw / 2, gy0, 0, { parent: leaf })
  k.box(lw - 0.2, 0.03, t * 0.7, m, -lw / 2, (gy0 + gy1) / 2, 0, { parent: leaf })
  const brass = k.mat('#c7a23c', { rough: 0.3, metal: 0.8 })
  for (const s of [1, -1]) {
    k.ball(0.028, brass, -lw + 0.08, 1.0, s * 0.045, { parent: leaf })
    k.box(0.03, 0.12, 0.008, brass, -lw + 0.08, 0.94, s * 0.026, { parent: leaf })
  }
  for (const y of [0.3, 1.9]) k.box(0.02, 0.1, 0.05, k.mat('#2a2826', { metal: 0.6, rough: 0.5 }), 0.002, y, 0, { parent: leaf })
  k.bake(leaf)
  k.plane(lw - 0.2, gy1 - gy0, k.mat('#dbe6e2', { rough: 0.06, metal: 0.1, transparent: true, opacity: 0.16 }), -lw / 2, (gy0 + gy1) / 2, 0, { parent: leaf, receive: false })
  return leaf
}

// ───────────── окно на Старопанскую площадь ─────────────

function windowFrame(k: Kit): THREE.Group {
  const g = k.group()
  const paint = k.mat('#e6e0cc', { rough: 0.7 })
  const zf = BZ - 0.3
  const w = WIN.x1 - WIN.x0
  const cx = (WIN.x0 + WIN.x1) / 2
  // широкий подоконник в глубоком откосе
  k.box(w + 0.1, 0.05, 0.38, paint, cx, WIN.y0 - 0.05, BZ - 0.15, { parent: g })
  k.box(w + 0.24, 0.035, 0.08, paint, cx, WIN.y0 - 0.085, BZ + 0.02, { parent: g })
  // коробка
  k.box(w, 0.08, 0.12, paint, cx, WIN.y0, zf, { parent: g })
  k.box(w, 0.08, 0.12, paint, cx, WIN.y1 - 0.08, zf, { parent: g })
  k.box(0.08, WIN.y1 - WIN.y0, 0.12, paint, WIN.x0 + 0.04, WIN.y0, zf, { parent: g })
  k.box(0.08, WIN.y1 - WIN.y0, 0.12, paint, WIN.x1 - 0.04, WIN.y0, zf, { parent: g })
  k.bake(g)
  // графин с водой и стакан — непременная принадлежность учреждения
  const glass = k.mat('#d6e4e0', { rough: 0.05, metal: 0.1, transparent: true, opacity: 0.32 })
  k.lathe([[0, 0], [0.07, 0], [0.085, 0.05], [0.08, 0.13], [0.03, 0.2], [0.022, 0.27], [0.028, 0.29], [0, 0.29]], glass, WIN.x0 + 0.35, WIN.y0, BZ - 0.12)
  k.cyl(0.035, 0.03, 0.1, glass, WIN.x0 + 0.52, WIN.y0, BZ - 0.08)
  // створки и фрамуга — их трясёт, когда бьют колокола
  const sash = k.group(0, 0, 0)
  const yT = 2.55
  k.box(w - 0.16, 0.07, 0.08, paint, cx, yT, zf, { parent: sash })
  k.box(0.07, yT - WIN.y0 - 0.08, 0.08, paint, cx, WIN.y0 + 0.08, zf, { parent: sash })
  k.box(0.05, WIN.y1 - yT - 0.15, 0.07, paint, cx, yT + 0.07, zf, { parent: sash })
  for (const sx of [-1, 1]) {
    const lx = cx + sx * (w / 4 - 0.02)
    k.box(w / 2 - 0.16, 0.05, 0.06, paint, lx, (WIN.y0 + yT) / 2 - 0.05, zf + 0.01, { parent: sash })
  }
  const brass = k.mat('#c7a23c', { rough: 0.3, metal: 0.8 })
  k.box(0.02, 0.22, 0.02, brass, cx - 0.06, 1.45, zf + 0.06, { parent: sash })
  k.box(0.02, 0.22, 0.02, brass, cx + 0.06, 1.45, zf + 0.06, { parent: sash })
  k.bake(sash)
  const pane = k.mat('#e2ece8', { rough: 0.04, metal: 0.15, transparent: true, opacity: 0.1 })
  k.plane(w - 0.16, WIN.y1 - WIN.y0 - 0.16, pane, cx, (WIN.y0 + WIN.y1) / 2, zf - 0.01, { parent: sash, receive: false })
  return sash
}

// ───────────── площадь за окном ─────────────

interface Outside {
  bell: THREE.Group
  rooster: { head: THREE.Group; beak: THREE.Mesh; wings: THREE.Mesh[] }
  flag: THREE.Mesh
  sky: Record<string, THREE.Texture>
  skyMat: THREE.MeshBasicMaterial
}

/** Деревянный домик с наружными ставнями. */
function house(k: Kit, x: number, z: number, w: number, h: number, wood: string, roofC: string, key: string): void {
  const g = k.group(x, GY, z)
  const wm = k.texN(planks(wood, { dir: 'h', n: 12, worn: 1, key }), w / 3, h / 3, { rough: 1 })
  k.box(w, h, 5, wm, 0, 0, -2.5, { parent: g })
  k.box(w + 0.3, 0.4, 5.2, k.mat('#4a4038', { rough: 1 }), 0, 0, -2.5, { parent: g })
  const roofM = k.texN(roofTin(roofC), 3, 1, { rough: 0.8, metal: 0.2 })
  k.box(w + 0.8, 0.12, 3.4, roofM, 0, h + 0.85, -1.15, { parent: g, rx: 31 })
  k.box(w + 0.8, 0.12, 3.4, roofM, 0, h + 0.85, -3.85, { parent: g, rx: -31 })
  const frame = k.mat('#e7e1cf', { rough: 0.8 })
  const dark = k.mat('#1e2226', { rough: 0.4 })
  const shutter = k.mat('#5b6a5e', { rough: 0.9 })
  const n = Math.max(2, Math.floor(w / 2.2))
  for (let i = 0; i < n; i++) {
    const wx = -w / 2 + (w / n) * (i + 0.5)
    k.box(0.8, 1.1, 0.05, dark, wx, 1.0, 0.01, { parent: g })
    k.box(0.92, 0.08, 0.08, frame, wx, 2.1, 0.03, { parent: g })
    k.box(0.92, 0.07, 0.12, frame, wx, 0.93, 0.05, { parent: g })
    k.box(0.06, 1.1, 0.06, frame, wx, 1.0, 0.04, { parent: g })
    k.box(0.8, 0.05, 0.06, frame, wx, 1.6, 0.04, { parent: g })
    for (const s of [-1, 1]) k.box(0.42, 1.12, 0.04, shutter, wx + s * 0.64, 0.99, 0.06, { parent: g })
  }
  k.box(0.5, 1.4, 0.5, k.mat('#6a5646', { rough: 1 }), w * 0.25, h + 0.8, -3.2, { parent: g })
  k.bake(g)
}

function exterior(k: Kit): Outside {
  const sky: Record<string, THREE.Texture> = {
    morning: skyTex('zags-sky-am', '#c3cdcc', '#e3dfc9', '#f2e8cc', [0.82, 0.45, 'rgba(255,248,222,0.95)'], 'rgba(255,252,240,0.75)'),
    day: skyTex('zags-sky-day', '#b9c7cb', '#dfe1d4', '#efe9d4', [0.6, 0.2, 'rgba(255,250,230,0.7)'], 'rgba(255,255,248,0.8)'),
    // «вечернее небо леденело над опустевшей площадью»
    evening: skyTex('zags-sky-pm', '#5f7f93', '#a8bfc2', '#dfd2bb', [0.15, 0.78, 'rgba(240,210,170,0.45)'], 'rgba(214,226,230,0.5)'),
  }
  const skyMat = new THREE.MeshBasicMaterial({ map: sky.morning, fog: false, toneMapped: false })
  k.plane(320, 120, skyMat, 6, 30, -98, { receive: false })

  // площадь: весенняя грязь, лужи, колеи
  k.plane(170, 94, k.texN(mud(), 36, 20, { rough: 1 }), 6, GY, -51, { rx: -90, receive: true })
  for (const [px, pz, rx, rz] of [[1.2, -9, 1.6, 0.7], [5.4, -12.5, 2.3, 0.9], [-1.8, -19, 2.0, 0.8], [9.5, -11, 1.4, 0.6], [3.6, -23, 2.6, 1.0], [12, -20, 1.8, 0.7]] as const) {
    k.puddle(px, pz, rx, rz, GY + 0.012)
  }
  // деревянные мостки — по ним пройдёт Безенчук
  const wk = k.group(0, 0, -15.5)
  const post = k.mat('#3b3027', { rough: 1 })
  const wy = GY + 0.22
  k.box(34, 0.05, 1.1, k.texN(planks('#9a7c55', { dir: 'v', n: 8, worn: 0.9, key: 'zags-walk' }), 26, 1, { rough: 1 }), 3, wy - 0.05, 0, { parent: wk })
  for (let x = -13.5; x <= 19.5; x += 1.6) for (const dz of [-0.45, 0.45]) k.box(0.1, 0.24, 0.1, post, x, GY, dz, { parent: wk })
  for (const dz of [-0.5, 0.5]) k.box(34, 0.06, 0.08, post, 3, wy - 0.11, dz, { parent: wk })
  k.bake(wk)

  // бюстик поэта Жуковского посреди площади
  const bust = k.group(5.3, GY, -19.5)
  const stone = k.mat('#c9c3b2', { rough: 0.9 })
  const bronze = k.mat('#6f5a3a', { rough: 0.45, metal: 0.55 })
  k.box(0.9, 0.2, 0.9, stone, 0, 0, 0, { parent: bust })
  k.box(0.62, 1.25, 0.62, stone, 0, 0.2, 0, { parent: bust })
  k.box(0.76, 0.12, 0.76, stone, 0, 1.45, 0, { parent: bust })
  k.ball(0.2, bronze, 0, 1.68, 0, { parent: bust, scale: [1.45, 0.75, 0.9] })
  k.cyl(0.07, 0.08, 0.14, bronze, 0, 1.74, 0, { parent: bust })
  k.ball(0.12, bronze, 0, 1.97, 0.01, { parent: bust, scale: [0.9, 1.1, 1] })
  k.bake(bust)

  // дальняя сторона площади
  house(k, -10.5, -28, 5.4, 3.2, '#6e5a44', '#4a3e36', 'zags-h1')
  house(k, 9.4, -28.5, 5, 3.0, '#7a634a', '#3d3a36', 'zags-h2')
  // кооператив «Плуг и молот»: «ровно в полдень запел петух»
  const coop = k.group(1.4, GY, -27)
  const cm = k.texN(plaster('#c6ad86', { worn: 0.7, key: 'zags-coop' }), 2, 1, { rough: 1 })
  k.box(7.4, 3.8, 6, cm, 0, 0, -3, { parent: coop })
  k.box(7.7, 0.5, 6.2, k.mat('#6e5d4c', { rough: 1 }), 0, 0, -3, { parent: coop })
  const tin = k.texN(roofTin('#5a4a40'), 4, 1, { rough: 0.75, metal: 0.25 })
  k.box(8.2, 0.12, 3.5, tin, 0, 4.7, -1.4, { parent: coop, rx: 28.6 })
  k.box(8.2, 0.12, 3.5, tin, 0, 4.7, -4.6, { parent: coop, rx: -28.6 })
  k.plane(5.2, 0.8, k.mat('#ffffff', {
    map: signTex('zags-coop-sign', 5.2, 0.8, [{ text: 'КООПЕРАТИВ', size: 0.2, color: '#d9cfae', weight: 500, ls: 0.3 }, { text: '«ПЛУГ и МОЛОТ»', size: 0.36, color: PAPER, ls: 0.1 }], { bg: INK, border: OCHRE, worn: 0.5 }),
    rough: 0.9,
  }), 0, 3.15, 0.04, { parent: coop })
  const dark = k.mat('#20252a', { rough: 0.4 })
  const fr = k.mat('#e4dcc6', { rough: 0.8 })
  for (const wx of [-2.6, 2.6]) {
    k.box(1.2, 1.3, 0.05, dark, wx, 1.0, 0.02, { parent: coop })
    k.box(1.32, 0.08, 0.1, fr, wx, 2.3, 0.04, { parent: coop })
    k.box(0.06, 1.3, 0.07, fr, wx, 1.0, 0.04, { parent: coop })
  }
  k.box(1.1, 2.2, 0.06, k.mat('#4a2c22', { rough: 0.8 }), 0, 0.5, 0.03, { parent: coop })
  k.box(1.8, 0.5, 0.9, k.mat('#8a7a64', { rough: 1 }), 0, 0, 0.45, { parent: coop })
  k.bake(coop)
  // петух на коньке
  const rg = k.group(2.2, GY + 5.06, -30)
  const rust = k.mat('#7a3a22', { rough: 0.8 })
  const plume = k.mat('#1f2620', { rough: 0.5, metal: 0.2 })
  const red = k.mat(RED, { rough: 0.7 })
  const yel = k.mat('#d9a43a', { rough: 0.6 })
  k.ball(0.16, rust, 0, 0.22, 0, { parent: rg, scale: [1.35, 1, 0.8] })
  for (let i = 0; i < 4; i++) k.box(0.04, 0.34, 0.06, plume, 0.18 + i * 0.03, 0.26, 0, { parent: rg, rz: -28 - i * 16 })
  for (const s of [-1, 1]) k.cyl(0.012, 0.012, 0.12, yel, s * 0.04, 0.0, 0, { parent: rg })
  const head = k.group(-0.17, 0.34, 0, { parent: rg })
  k.cyl(0.05, 0.07, 0.16, rust, 0, 0, 0, { parent: head, rz: 18 })
  k.ball(0.065, rust, -0.03, 0.17, 0, { parent: head })
  for (let i = 0; i < 3; i++) k.ball(0.028, red, -0.03 + (i - 1) * 0.03, 0.24 + (i === 1 ? 0.012 : 0), 0, { parent: head })
  k.ball(0.022, red, -0.09, 0.12, 0, { parent: head, scale: [1, 1.6, 0.6] })
  const beak = k.cyl(0.0, 0.018, 0.06, yel, -0.11, 0.17, 0, { parent: head, rz: 90 })
  const wings = [-1, 1].map((s) => k.ball(0.1, rust, 0.02, 0.24, s * 0.1, { parent: rg, scale: [1.3, 0.7, 0.25] }))

  // уисполком: двухэтажный, с красным флагом — его автомобиль и есть Гос. № 1
  const isp = k.group(16, GY, -27.5)
  const im = k.texN(plaster('#bfb59c', { worn: 0.6, key: 'zags-isp' }), 2, 2, { rough: 1 })
  k.box(7.5, 7, 7, im, 0, 0, -3.5, { parent: isp })
  k.box(7.8, 0.35, 7.3, k.mat('#a89d84', { rough: 1 }), 0, 7, -3.5, { parent: isp })
  for (let i = 0; i < 3; i++) {
    for (const wy2 of [1.2, 4.4]) {
      k.box(1.1, 1.6, 0.05, dark, -2.4 + i * 2.4, wy2, 0.02, { parent: isp })
      k.box(1.25, 0.1, 0.12, fr, -2.4 + i * 2.4, wy2 - 0.1, 0.05, { parent: isp })
    }
  }
  k.plane(4.2, 0.6, k.mat('#ffffff', { map: signTex('zags-isp-sign', 4.2, 0.6, [{ text: 'УИСПОЛКОМ', size: 0.36, color: PAPER, ls: 0.3 }], { bg: '#2d3835', worn: 0.4 }), rough: 0.9 }), 0, 3.35, 0.05, { parent: isp })
  k.cyl(0.04, 0.05, 3.2, k.mat('#2b2724', { rough: 0.6 }), 0, 7.3, -1, { parent: isp })
  k.bake(isp)
  const flagGeo = new THREE.PlaneGeometry(1.5, 0.9, 10, 4)
  flagGeo.translate(0.75, 0, 0)
  const flag = new THREE.Mesh(flagGeo, k.mat('#b8301e', { rough: 0.85, side: THREE.DoubleSide }))
  flag.position.set(16.02, GY + 9.95, -28.5)
  flag.castShadow = true
  k.root.add(flag)

  // «желтенькая с белым колокольня»
  const bt = k.group(8.6, GY, -36.5)
  const yellow = k.texN(plaster('#d4b052', { worn: 0.5, key: 'zags-bell' }), 2, 3, { rough: 1 })
  const white = k.mat('#eee7d6', { rough: 0.95 })
  const green = k.mat('#4f6f5c', { rough: 0.7, metal: 0.2 })
  const gold = k.mat(OCHRE, { rough: 0.35, metal: 0.7 })
  k.box(5.4, 7.2, 5.4, yellow, 0, 0, 0, { parent: bt })
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) k.box(0.55, 7.2, 0.55, white, sx * 2.5, 0, sz * 2.5, { parent: bt })
  k.box(6.0, 0.45, 6.0, white, 0, 7.2, 0, { parent: bt })
  k.extrude([[-0.7, 0], [0.7, 0], [0.7, 2.2], [0, 2.9], [-0.7, 2.2]], 0.1, k.mat('#2e2924', { rough: 1 }), 0, 2.2, 2.75, { parent: bt })
  // ярус звона: четыре столба, арки, тёмная глубина
  const ty = 7.65
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) k.box(0.8, 3.6, 0.8, yellow, sx * 1.6, ty, sz * 1.6, { parent: bt })
  k.box(3.2, 3.4, 3.2, k.mat('#2a2622', { rough: 1 }), 0, ty, 0, { parent: bt })
  for (const s of [-1, 1]) {
    k.box(4.0, 0.7, 0.3, yellow, 0, ty + 2.9, s * 1.85, { parent: bt })
    k.box(0.3, 0.7, 4.0, yellow, s * 1.85, ty + 2.9, 0, { parent: bt })
  }
  k.box(4.6, 0.4, 4.6, white, 0, ty + 3.6, 0, { parent: bt })
  k.cyl(0.25, 2.9, 3.8, green, 0, ty + 4.0, 0, { parent: bt, seg: 4, ry: 45 })
  k.cyl(0.32, 0.32, 0.5, green, 0, ty + 7.6, 0, { parent: bt, seg: 10 })
  k.ball(0.55, gold, 0, ty + 8.45, 0, { parent: bt, scale: [1, 1.2, 1] })
  k.box(0.09, 1.5, 0.09, gold, 0, ty + 8.9, 0, { parent: bt })
  k.box(0.7, 0.08, 0.08, gold, 0, ty + 9.95, 0, { parent: bt })
  k.box(0.45, 0.07, 0.07, gold, 0, ty + 9.6, 0, { parent: bt, rz: -18 })
  k.bake(bt)
  // колокол — раскачивается, когда «что есть мочи забили в колокола»
  const bell = k.group(8.6, GY + ty + 2.9, -36.5 + 1.75)
  k.lathe([[0, 0], [0.08, 0], [0.18, -0.12], [0.24, -0.5], [0.38, -0.82], [0.4, -0.88], [0, -0.88]], k.mat('#b48a3a', { rough: 0.35, metal: 0.75 }), 0, 0, 0, { parent: bell })
  k.box(0.1, 0.16, 0.1, k.mat('#2a2622', { rough: 0.8 }), 0, 0, 0, { parent: bell })

  // деревья, телеграфные столбы, дальние крыши
  for (const [tx, tz, th, ts] of [[-6.5, -24, 7.5, 3], [13.4, -23, 8.6, 5], [-1.5, -34, 9, 7], [20.5, -21, 7.8, 9]] as const) {
    tree(k, tx, tz, th, '#3b3028', ts).position.y = GY
  }
  for (const [px, pz] of [[-8, -16.8], [6.8, -17.2], [21, -17]] as const) pole(k, px, pz, 8).position.y = GY
  for (const dy of [0, 0.5]) {
    wire(k, [-8, GY + 7.3 - dy, -16.8], [6.8, GY + 7.3 - dy, -17.2], 0.7)
    wire(k, [6.8, GY + 7.3 - dy, -17.2], [21, GY + 7.3 - dy, -17], 0.7)
  }
  const far = k.group()
  const cols = ['#6a5f52', '#73665a', '#5d564e', '#7c6e5c']
  for (let i = 0; i < 22; i++) {
    const fx = -26 + i * 3.1 + k.rnd() * 1.5
    const fz = -46 - k.rnd() * 18
    const fw = 3.5 + k.rnd() * 4
    const fh = 2.6 + k.rnd() * 3.5
    k.box(fw, fh, 5, k.mat(cols[i % cols.length], { rough: 1 }), fx, GY, fz, { parent: far })
    k.box(fw + 0.6, 0.2, 3.8, k.mat('#4a3e36', { rough: 1 }), fx, GY + fh + 0.6, fz + 1.1, { parent: far, rx: 28.6 })
  }
  k.bake(far)
  return { bell, rooster: { head, beak, wings }, flag, sky, skyMat }
}

// ───────────── стены: часы, лозунг, календарь, вешалка ─────────────

interface WallThings {
  pendulum: THREE.Group
  clockBody: THREE.Group
  hourHand: THREE.Group
  minHand: THREE.Group
  hat: THREE.Group
  hatHome: { pos: THREE.Vector3; rot: THREE.Euler }
  bulbOn: THREE.Mesh
  bulbOff: THREE.Mesh
}

/** Касторовая шляпа — отдельным предметом: висит на вешалке, вечером Ипполит Матвеевич берёт её в руку. */
function hatProp(k: Kit): THREE.Group {
  const g = new THREE.Group()
  const felt = k.mat('#ffffff', { map: hatTex(), rough: 0.95 })
  const band = k.mat('#2c241e', { rough: 0.9 })
  const mk = (geo: THREE.BufferGeometry, m: THREE.Material, y: number) => {
    const ms = new THREE.Mesh(geo, m)
    ms.position.y = y
    ms.castShadow = true
    ms.receiveShadow = true
    g.add(ms)
  }
  mk(new THREE.CylinderGeometry(0.07, 0.08, 0.11, 18), felt, 0.065)
  mk(new THREE.CylinderGeometry(0.155, 0.16, 0.012, 24), felt, 0.006)
  mk(new THREE.CylinderGeometry(0.081, 0.081, 0.026, 18), band, 0.025)
  return g
}

function wallThings(k: Kit): WallThings {
  const g = k.group()
  const walnut = k.mat('#5a3a26', { rough: 0.55 })
  const walnutD = k.mat('#3e2618', { rough: 0.6 })
  const brass = k.mat('#c7a23c', { rough: 0.3, metal: 0.8 })
  const ink = k.mat(INK, { rough: 0.6 })

  // плакат «Сделал свое дело — и уходи»
  const sl = k.group(CLX, 2.22, BZ + 0.03, { parent: g })
  k.box(1.98, 0.66, 0.025, k.mat('#6b4a34', { rough: 0.8 }), 0, -0.33, -0.01, { parent: sl })
  k.plane(1.9, 0.6, k.mat('#ffffff', {
    map: signTex('zags-slogan', 3.8, 1.2, [{ text: 'СДЕЛАЛ СВОЕ ДЕЛО —', size: 0.34, color: INK, ls: 0.06 }, { text: 'И УХОДИ', size: 0.48, color: RED, ls: 0.16 }], { bg: '#efe3c3', border: RED, worn: 0.55 }),
    rough: 0.85,
  }), 0, 0, 0.006, { parent: sl })
  for (const [nx, ny] of [[-0.9, 0.26], [0.9, 0.26], [-0.9, -0.26], [0.9, -0.26]]) k.ball(0.008, ink, nx, ny, 0.012, { parent: sl })

  // отрывной календарь: пятница, 15 апреля
  const cal = k.group(-1.45, 1.62, BZ + 0.02, { parent: g })
  k.box(0.3, 0.46, 0.012, k.mat('#8a6f4c', { rough: 0.9 }), 0, 0, 0, { parent: cal })
  k.box(0.24, 0.33, 0.03, k.mat('#efe7d0', { rough: 1 }), 0, 0.04, 0.012, { parent: cal })
  k.plane(0.24, 0.33, k.mat('#ffffff', { map: calendarTex(), rough: 0.95 }), 0, 0.205, 0.043, { parent: cal })
  k.ball(0.01, brass, 0, 0.42, 0.02, { parent: cal })

  // вешалка: на ней картуз сослуживца, чужое пальто и запятнанная касторовая шляпа
  const rack = k.group(-2.25, 1.86, BZ + 0.02, { parent: g })
  k.box(0.82, 0.1, 0.03, walnut, 0, 0, 0.01, { parent: rack })
  const iron = k.mat('#2a2826', { rough: 0.5, metal: 0.6 })
  for (const hx of [-0.3, 0, 0.3]) k.tube([[hx, 0.05, 0.02], [hx, 0.04, 0.09], [hx, 0.09, 0.12]], 0.007, iron, { parent: rack })
  const coat = k.mat('#3a3631', { rough: 1 })
  k.lathe([[0.04, 0], [0.14, -0.08], [0.2, -0.45], [0.23, -0.95], [0.2, -1.0], [0, -1.0]], coat, 0.3, 0.06, 0.12, { parent: rack })
  const cap = k.mat('#2b2724', { rough: 0.9 })
  k.cyl(0.1, 0.09, 0.06, cap, -0.3, -0.04, 0.12, { parent: rack, rx: 70 })
  k.cyl(0.07, 0.07, 0.008, k.mat('#141210', { rough: 0.4 }), -0.3, -0.02, 0.2, { parent: rack, rx: 70 })
  // полка с бутылями ализариновых чернил
  const sh = k.group(1.35, 1.95, BZ + 0.02, { parent: g })
  k.box(0.6, 0.03, 0.18, walnut, 0, 0, 0.09, { parent: sh })
  for (const s of [-1, 1]) k.box(0.02, 0.12, 0.14, walnutD, s * 0.25, -0.12, 0.07, { parent: sh })
  const vio = k.mat('#2e2550', { rough: 0.15, metal: 0.2 })
  for (const [bx, bh] of [[-0.18, 0.2], [-0.04, 0.26], [0.1, 0.18]] as const) {
    k.cyl(0.04, 0.045, bh, vio, bx, 0.03, 0.09, { parent: sh })
    k.cyl(0.015, 0.018, 0.05, vio, bx, 0.03 + bh, 0.09, { parent: sh })
    k.box(0.05, bh * 0.4, 0.003, k.mat('#e8e0c8', { rough: 1 }), bx, 0.03 + bh * 0.3, 0.134, { parent: sh, cast: false })
  }
  k.box(0.14, 0.05, 0.12, k.mat('#ddd3b8', { rough: 1 }), 0.23, 0.03, 0.08, { parent: sh })
  // плевательница у двери
  k.lathe([[0, 0], [0.11, 0], [0.12, 0.04], [0.07, 0.14], [0.09, 0.2], [0.16, 0.24], [0.15, 0.25], [0.06, 0.19]], k.mat('#d9d4c4', { rough: 0.3, metal: 0.1 }), -2.55, 0, BZ + 0.3, { parent: g })
  k.bake(g)

  // часы над лозунгом: восьмигранная голова с циферблатом, ящик маятника под стеклом
  const clockBody = k.group(CLX, 3.1, BZ + 0.02)
  const oct: [number, number][] = []
  for (let i = 0; i < 8; i++) oct.push([Math.cos(rad(22.5 + i * 45)) * 0.33, Math.sin(rad(22.5 + i * 45)) * 0.33])
  k.extrude(oct, 0.11, walnut, 0, 0.42, 0.13, { parent: clockBody, bevel: 0.01 })
  k.plane(0.48, 0.48, k.mat('#ffffff', { map: dialTex(), rough: 0.6 }), 0, 0.42, 0.146, { parent: clockBody })
  const bezel = new THREE.Mesh(new THREE.TorusGeometry(0.245, 0.014, 8, 40), brass)
  bezel.position.set(0, 0.42, 0.15)
  clockBody.add(bezel)
  k.box(0.42, 0.62, 0.15, walnut, 0, -0.42, -0.015, { parent: clockBody })
  k.box(0.32, 0.5, 0.004, k.mat('#1e140c', { rough: 1 }), 0, -0.36, 0.136, { parent: clockBody })
  for (const [fx, fy, fw, fh] of [[-0.18, -0.38, 0.05, 0.54], [0.18, -0.38, 0.05, 0.54], [0, -0.38, 0.41, 0.04], [0, 0.13, 0.41, 0.04]] as const) {
    k.box(fw, fh, 0.035, walnutD, fx, fy, 0.15, { parent: clockBody })
  }
  k.extrude([[-0.25, 0], [0.25, 0], [0.18, -0.08], [0, -0.12], [-0.18, -0.08]], 0.15, walnutD, 0, -0.42, 0.135, { parent: clockBody })
  k.extrude([[-0.12, 0], [0.12, 0], [0, 0.1]], 0.1, walnutD, 0, 0.74, 0.12, { parent: clockBody })
  k.ball(0.025, brass, 0, 0.86, 0.07, { parent: clockBody })
  k.plane(0.33, 0.5, k.mat('#e0ebe7', { rough: 0.05, metal: 0.1, transparent: true, opacity: 0.18 }), 0, -0.11, 0.168, { parent: clockBody, receive: false })
  // стрелки
  const hand = (len: number, wid: number) => {
    const hg = k.group(0, 0.42, 0.152, { parent: clockBody })
    k.box(wid, len, 0.006, ink, 0, -0.02, 0, { parent: hg, cast: false })
    k.ball(0.012, ink, 0, len - 0.03, 0, { parent: hg, cast: false, scale: [1, 1.6, 0.4] })
    return hg
  }
  const hourHand = hand(0.13, 0.014)
  const minHand = hand(0.2, 0.009)
  k.cyl(0.014, 0.014, 0.012, brass, 0, 0.42, 0.155, { parent: clockBody, rx: 90 })
  // маятник
  const pendulum = k.group(0, 0.11, 0.148, { parent: clockBody })
  k.box(0.012, 0.3, 0.005, brass, 0, -0.3, 0, { parent: pendulum })
  k.cyl(0.05, 0.05, 0.012, brass, 0, -0.33, 0, { parent: pendulum, rx: 90, seg: 20 })

  // лампочка под жестяным абажуром — над правым краем стола, чтобы не заслонять часы
  const lamp = k.group(LAMP_X, CH - 0.04, -1.0)
  k.cyl(0.005, 0.005, 0.8, k.mat('#1a1715', { rough: 0.6 }), 0, -0.8, 0, { parent: lamp, cast: false })
  k.lathe([[0.03, 0], [0.05, -0.02], [0.25, -0.17], [0.26, -0.185], [0.0, -0.06]], k.mat('#e9e4d4', { rough: 0.5, metal: 0.35, side: THREE.DoubleSide }), 0, -0.8, 0, { parent: lamp })
  const bulbOn = k.ball(0.045, k.glow('#fff1cc'), 0, -0.93, 0, { parent: lamp, cast: false })
  const bulbOff = k.ball(0.045, k.mat('#e8e3d4', { rough: 0.2, metal: 0.1 }), 0, -0.93, 0, { parent: lamp, cast: false })

  // шляпа на крюке
  const hat = hatProp(k)
  hat.position.set(-2.25, 1.73, BZ + 0.16)
  hat.rotation.set(rad(72), 0, rad(8))
  k.root.add(hat)
  return {
    pendulum,
    clockBody,
    hourHand,
    minHand,
    hat,
    hatHome: { pos: hat.position.clone(), rot: hat.rotation.clone() },
    bulbOn,
    bulbOff,
  }
}

// ───────────── перильца ─────────────

function railing(k: Kit): void {
  const g = k.group()
  const wood = k.mat('#6b452d', { rough: 0.55 })
  const dark = k.mat('#4a2f1f', { rough: 0.6 })
  const prof: [number, number][] = [[0.02, 0], [0.024, 0.06], [0.015, 0.16], [0.028, 0.36], [0.014, 0.58], [0.022, 0.74], [0.016, 0.84]]
  const H = 0.96
  const XS = -1.12
  const ZF = -0.55
  const ZB = -2.6
  // передняя часть — вдоль комнаты, боковая — между посетителями и столом
  for (let x = -RX + 0.2; x < XS - 0.05; x += 0.17) k.lathe(prof, wood, x, 0.08, ZF, { parent: g })
  for (let z = ZF - 0.17; z > ZB + 0.05; z -= 0.17) k.lathe(prof, wood, XS, 0.08, z, { parent: g })
  k.box(XS + RX, 0.06, 0.09, wood, (XS - RX) / 2, H, ZF, { parent: g })
  k.box(XS + RX, 0.08, 0.07, dark, (XS - RX) / 2, 0, ZF, { parent: g })
  k.box(0.09, 0.06, ZF - ZB, wood, XS, H, (ZF + ZB) / 2, { parent: g })
  k.box(0.07, 0.08, ZF - ZB, dark, XS, 0, (ZF + ZB) / 2, { parent: g })
  for (const [px, pz] of [[XS, ZF], [XS, ZB], [-RX + 0.06, ZF]] as const) {
    k.box(0.1, H + 0.06, 0.1, dark, px, 0, pz, { parent: g })
    k.ball(0.06, dark, px, H + 0.12, pz, { parent: g })
  }
  k.bake(g)
}

// ───────────── стол регистрации смертей и браков ─────────────

interface DeskParts {
  legs: THREE.Group
  chair: THREE.Group
  cushion: THREE.Group
  book: THREE.Group
  folderShut: THREE.Group
  folderOpen: THREE.Group
  stamp: THREE.Group
  stampHome: THREE.Vector3
  passports: THREE.Group
  stampMark: THREE.Mesh
  inkPen: THREE.Group
  /** Запись о смерти Клавдии Ивановны — на правой странице раскрытой книги (глава IV). */
  deathEntry: THREE.Mesh
}

/** Контур столешницы: левый передний угол «уничтожен крысами» — выгрызен зубчатой дугой. */
function slabShape(W: number, D: number): [number, number][] {
  const pts: [number, number][] = [[-W + 0.34, -D], [W, -D], [W, D], [-W, D], [-W, -D + 0.24]]
  const a: [number, number] = [-W, -D + 0.24]
  const b: [number, number] = [-W + 0.34, -D]
  const n = 6
  for (let i = 0; i < n; i++) {
    const p0: [number, number] = [a[0] + ((b[0] - a[0]) * i) / n, a[1] + ((b[1] - a[1]) * i) / n]
    const p1: [number, number] = [a[0] + ((b[0] - a[0]) * (i + 1)) / n, a[1] + ((b[1] - a[1]) * (i + 1)) / n]
    // каждый укус — вогнутая дужка внутрь плиты
    for (let j = 1; j < 4; j++) {
      const t = j / 4
      const bulge = Math.sin(t * Math.PI) * (0.022 + ((i * 37) % 5) * 0.004)
      pts.push([p0[0] + (p1[0] - p0[0]) * t + bulge * 0.6, p0[1] + (p1[1] - p0[1]) * t + bulge * 0.8])
    }
    if (i < n - 1) pts.push(p1)
  }
  return pts
}

function desk(k: Kit): DeskParts {
  const { x: dx, z: dz, w, d, h } = DESK
  // неподвижное запекаем, а то, что меняется по ходу сцены, держим отдельно
  const g = k.group(dx, 0, dz)
  const dyn = k.group(dx, 0, dz)
  const W = w / 2
  const D = d / 2
  const wood = k.mat('#4f3626', { rough: 0.7 })
  const brass = k.mat('#c7a23c', { rough: 0.3, metal: 0.8 })
  const paperM = k.mat('#ece4cc', { rough: 1 })
  k.extrude(slabShape(W, D), 0.07, k.tex(slabTex(), [w, d], { rough: 0.55 }), 0, h, 0, { parent: g, rx: -90, bevel: 0.01 })
  // царга и ящик (с той стороны, где сидит Ипполит Матвеевич)
  k.box(w - 0.28, 0.12, d - 0.16, wood, 0.05, h - 0.19, 0, { parent: g })
  k.box(0.6, 0.1, 0.02, k.mat('#5d4030', { rough: 0.6 }), 0.15, h - 0.18, -D + 0.07, { parent: g })
  k.ball(0.015, brass, 0.15, h - 0.13, -D + 0.055, { parent: g })
  // крошки камня под погрызенным углом
  const crumbs = k.mat('#9b978b', { rough: 1 })
  for (let i = 0; i < 9; i++) k.box(0.01 + k.rnd() * 0.015, 0.008, 0.01 + k.rnd() * 0.012, crumbs, -W + 0.05 + k.rnd() * 0.3, 0.002, D - 0.1 + k.rnd() * 0.25, { parent: g, cast: false })
  // корзина для бумаг
  k.cyl(0.13, 0.11, 0.32, k.tex(wickerTex(), [0.4, 0.2], { rough: 1 }), W - 0.2, 0, -D - 0.2, { parent: g, seg: 16 })
  for (let i = 0; i < 3; i++) k.ball(0.04, paperM, W - 0.2 + (i - 1) * 0.04, 0.33, -D - 0.2 + (i % 2) * 0.03, { parent: g, scale: [1, 0.8, 1] })
  // табличка «Регистрация смертей и браков» — лицом к посетителям
  const pl = k.group(0.66, h, D - 0.06, { parent: g })
  k.extrude([[0, 0], [0.06, 0], [0.03, 0.09]], 0.36, wood, 0.18, 0, -0.03, { parent: pl, ry: 90 })
  k.plane(0.34, 0.088, k.mat('#ffffff', {
    map: signTex('zags-placard', 3.4, 0.88, [{ text: 'РЕГИСТРАЦИЯ', size: 0.26, color: PAPER, ls: 0.2 }, { text: 'СМЕРТЕЙ И БРАКОВ', size: 0.22, color: PAPER, ls: 0.1 }], { bg: '#26201a', worn: 0.4 }),
    rough: 0.8,
  }), 0, 0.045, -0.04, { parent: pl, rx: -18 })
  // «пухлые папки табачного цвета» с записями о родословных жителей города N
  const tones = ['#a8854e', '#96753f', '#b7955c', '#a07c45', '#b08c52', '#9a7840']
  let py = h + 0.005
  for (let i = 0; i < 6; i++) {
    const ph = 0.045 + k.rnd() * 0.035
    const f = k.group(-0.6 + (k.rnd() - 0.5) * 0.04, py, 0.0 + (k.rnd() - 0.5) * 0.04, { parent: g, ry: (k.rnd() - 0.5) * 9 })
    k.box(0.36, ph, 0.27, k.mat(tones[i], { rough: 0.95 }), 0, 0, 0, { parent: f })
    k.box(0.35, ph * 0.7, 0.262, k.mat('#ddd2b2', { rough: 1 }), 0.006, ph * 0.15, 0.006, { parent: f })
    k.box(0.012, ph + 0.004, 0.03, paperM, 0.1, -0.002, 0.13, { parent: f, cast: false })
    k.ball(0.012, paperM, 0.1, ph * 0.5, 0.15, { parent: f, cast: false, scale: [1.6, 0.6, 0.8] })
    py += ph
  }
  // толстые книги
  const bookAt = (x: number, y: number, z: number, col: string, ry: number) => {
    const b = k.group(x, y, z, { parent: g, ry })
    k.box(0.34, 0.085, 0.25, k.mat('#ffffff', { map: cloth(col, 'zags-' + col), rough: 0.85 }), 0, 0, 0, { parent: b })
    k.box(0.325, 0.07, 0.24, k.mat('#e4dbc0', { rough: 1 }), 0.012, 0.0075, 0.006, { parent: b })
    k.box(0.12, 0.05, 0.002, paperM, -0.04, 0.02, 0.126, { parent: b, cast: false })
  }
  bookAt(0.68, h, 0.18, '#7a2f26', 4)
  bookAt(0.68, h + 0.085, 0.17, '#2f4b46', -3)
  // чернильница, перо в ней, пресс-папье, штемпельная подушка и второй штамп
  const glass = k.mat('#c9d6d2', { rough: 0.05, metal: 0.1, transparent: true, opacity: 0.4 })
  k.box(0.045, 0.03, 0.045, k.mat('#2a1f44', { rough: 0.2 }), -0.27, h + 0.004, -0.24, { parent: g })
  k.cyl(0.02, 0.022, 0.018, brass, -0.27, h + 0.05, -0.24, { parent: g })
  const blot = k.group(0.34, h, 0.27, { parent: g, ry: 20 })
  k.box(0.15, 0.03, 0.065, k.mat('#5a3a26', { rough: 0.6 }), 0, 0.005, 0, { parent: blot })
  k.box(0.15, 0.008, 0.07, k.mat('#c9bfae', { rough: 1 }), 0, 0, 0, { parent: blot })
  k.ball(0.016, brass, 0, 0.045, 0, { parent: blot })
  const tinM = k.mat('#55606b', { rough: 0.4, metal: 0.6 })
  k.box(0.13, 0.018, 0.085, tinM, -0.12, h, 0.08, { parent: g })
  k.box(0.115, 0.004, 0.07, k.mat('#3b2a66', { rough: 0.9 }), -0.12, h + 0.018, 0.08, { parent: g })
  k.box(0.13, 0.006, 0.085, tinM, -0.12, h + 0.03, 0.02, { parent: g, rx: -62 })
  const stampAt = (x: number, z: number, parent: THREE.Object3D) => {
    const st = k.group(x, h, z, { parent })
    k.box(0.05, 0.012, 0.05, k.mat('#1a1715', { rough: 0.8 }), 0, 0, 0, { parent: st })
    k.box(0.046, 0.022, 0.046, k.mat('#8a6a42', { rough: 0.6 }), 0, 0.012, 0, { parent: st })
    k.cyl(0.011, 0.014, 0.06, k.mat('#a8834e', { rough: 0.5 }), 0, 0.034, 0, { parent: st })
    k.ball(0.02, k.mat('#a8834e', { rough: 0.5 }), 0, 0.1, 0, { parent: st })
    return st
  }
  stampAt(-0.36, 0.08, g)
  k.bake(g)
  // стекло чернильницы — прозрачное, не запекается
  k.box(0.065, 0.05, 0.065, glass, -0.27, h, -0.24, { parent: dyn })
  // перо в чернильнице (пока Ипполит Матвеевич не пишет)
  const inkPen = k.group(-0.27, h + 0.04, -0.24, { parent: dyn, rz: -24, rx: 12 })
  k.cyl(0.004, 0.005, 0.17, k.mat('#6b4a34', { rough: 0.5 }), 0, 0, 0, { parent: inkPen })
  k.bake(inkPen)
  // квадратный штамп, на который он «долго и нежно дышал»
  const stamp = stampAt(-0.25, -0.03, dyn)
  k.bake(stamp)
  // раскрытая книга записей — перед ним, когда он пишет
  const pages = k.mat('#ffffff', { map: pageTex(), rough: 0.95 })
  const book = k.group(0.15, h + 0.002, -0.24, { parent: dyn, ry: 4 })
  for (const s of [-1, 1]) {
    k.box(0.27, 0.012, 0.36, k.mat('#6a2a22', { rough: 0.8 }), s * 0.14, 0, 0, { parent: book, rz: s * -3 })
    k.box(0.26, 0.03, 0.34, k.mat('#e8dfc6', { rough: 1 }), s * 0.135, 0.012, 0, { parent: book, rz: s * -3 })
    k.plane(0.25, 0.33, pages, s * 0.135, 0.044, 0, { parent: book, rx: -90, ry: s * -3, cast: false })
  }
  k.bake(book)
  const deathEntry = k.plane(0.256, 0.336, k.mat('#ffffff', { map: deathPageTex(), rough: 0.95 }), 0.135, 0.049, 0, { parent: book, rx: -90, ry: -3, cast: false })
  deathEntry.visible = false
  // скоросшиватель № 2 — закрытый и раскрытый
  const label = canvasTex('zags-no2', 96, 64, (ctx, cw, chh) => {
    ctx.fillStyle = '#ece4cc'
    ctx.fillRect(0, 0, cw, chh)
    ctx.strokeStyle = INK
    ctx.lineWidth = 2
    ctx.strokeRect(4, 4, cw - 8, chh - 8)
    ctx.fillStyle = INK
    ctx.font = "700 30px 'Oswald Variable', 'Oswald', sans-serif"
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText('№ 2', cw / 2, chh / 2 + 2)
  })
  const folderM = k.mat('#55606b', { rough: 0.9 })
  const folderShut = k.group(0.46, h, -0.25, { parent: dyn, ry: -14 })
  k.box(0.25, 0.028, 0.33, folderM, 0, 0, 0, { parent: folderShut })
  k.box(0.24, 0.02, 0.32, k.mat('#e4dbc0', { rough: 1 }), 0.006, 0.004, 0, { parent: folderShut })
  k.box(0.03, 0.03, 0.33, k.mat('#3f4850', { rough: 0.9 }), -0.12, 0.0, 0, { parent: folderShut })
  k.plane(0.1, 0.066, k.mat('#ffffff', { map: label, rough: 1 }), 0.02, 0.0285, 0.02, { parent: folderShut, rx: -90, cast: false })
  k.bake(folderShut)
  const folderOpen = k.group(0.15, h + 0.002, -0.24, { parent: dyn, ry: 4 })
  for (const s of [-1, 1]) k.box(0.25, 0.006, 0.33, folderM, s * 0.13, 0, 0, { parent: folderOpen })
  k.box(0.23, 0.03, 0.31, k.mat('#e9e1c9', { rough: 1 }), 0.13, 0.006, 0, { parent: folderOpen })
  k.plane(0.22, 0.3, pages, 0.13, 0.037, 0, { parent: folderOpen, rx: -90, cast: false })
  k.box(0.02, 0.02, 0.16, k.mat('#9aa0a4', { rough: 0.3, metal: 0.8 }), 0.02, 0.008, 0, { parent: folderOpen })
  k.bake(folderOpen)
  // потрёпанные паспорта молодых — сюда ляжет оттиск
  const passports = k.group(0.13, h, 0.07, { parent: dyn, ry: -8 })
  const pass = k.mat('#b9a57a', { rough: 1 })
  k.box(0.1, 0.012, 0.14, pass, 0.12, 0, 0.02, { parent: passports, ry: 12 })
  k.box(0.2, 0.006, 0.14, pass, -0.04, 0, -0.02, { parent: passports })
  k.box(0.19, 0.004, 0.13, k.mat('#ece2c6', { rough: 1 }), -0.04, 0.006, -0.02, { parent: passports })
  k.bake(passports)
  const stampMark = k.plane(0.05, 0.05, k.mat('#4a3a7e', { rough: 1, transparent: true, opacity: 0.85 }), 0.0, 0.0115, -0.02, { parent: passports, rx: -90, cast: false })
  stampMark.visible = false
  // «хилые его ножки тряслись под тяжестью пухлых папок»
  const legs = k.group(dx, 0, dz)
  const prof: [number, number][] = [[0.02, 0], [0.016, 0.06], [0.022, 0.12], [0.013, 0.32], [0.018, 0.5], [0.012, 0.58], [0.026, 0.6], [0.026, h - 0.19]]
  for (const [lx, lz] of [[-W + 0.16, D - 0.1], [W - 0.1, D - 0.1], [-W + 0.16, -D + 0.1], [W - 0.1, -D + 0.1]]) k.lathe(prof, wood, lx, 0, lz, { parent: legs })
  // под одну ножку подложена сложенная бумажка
  k.box(0.06, 0.01, 0.05, paperM, W - 0.1, 0, D - 0.1, { parent: legs, cast: false })
  k.bake(legs)

  // венский стул с синей войлочной подушечкой
  const chair = k.group(IPX, 0, SEAT_Z - 0.04)
  const bent = k.mat('#3e2618', { rough: 0.45 })
  k.cyl(0.21, 0.21, 0.03, bent, 0, 0.42, 0, { parent: chair, seg: 24 })
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.205, 0.014, 6, 28), bent)
  ring.rotation.x = Math.PI / 2
  ring.position.y = 0.43
  chair.add(ring)
  for (const a of [45, 135, 225, 315]) {
    const lx = Math.sin(rad(a)) * 0.17
    const lz = Math.cos(rad(a)) * 0.17
    k.tube([[lx, 0.42, lz], [lx * 1.12, 0.2, lz * 1.12], [lx * 1.28, 0, lz * 1.28]], 0.014, bent, { parent: chair })
  }
  const low = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.009, 6, 28), bent)
  low.rotation.x = Math.PI / 2
  low.position.y = 0.17
  chair.add(low)
  k.tube([[-0.16, 0.43, -0.12], [-0.19, 0.7, -0.17], [-0.15, 0.95, -0.2], [0, 1.0, -0.21], [0.15, 0.95, -0.2], [0.19, 0.7, -0.17], [0.16, 0.43, -0.12]], 0.016, bent, { parent: chair, seg: 40 })
  k.tube([[-0.13, 0.55, -0.15], [-0.14, 0.75, -0.18], [0, 0.82, -0.19], [0.14, 0.75, -0.18], [0.13, 0.55, -0.15]], 0.01, bent, { parent: chair, seg: 30 })
  k.bake(chair)
  const cushion = k.group(0, 0.45, 0.01, { parent: chair })
  k.ball(0.2, k.mat('#2f5fa8', { rough: 1 }), 0, 0.025, 0, { parent: cushion, scale: [1, 0.14, 0.95] })
  const seam = new THREE.Mesh(new THREE.TorusGeometry(0.175, 0.008, 5, 28), k.mat('#4a74b8', { rough: 1 }))
  seam.rotation.x = Math.PI / 2
  seam.position.y = 0.026
  cushion.add(seam)
  return { legs, chair, cushion, book, folderShut, folderOpen, stamp, stampHome: stamp.position.clone(), passports, stampMark, inkPen, deathEntry }
}

// ───────────── стол сослуживцев ─────────────

function clerksDesk(k: Kit): void {
  const g = k.group(3.3, 0, -1.85)
  const top = k.texN(planks('#6a4a30', { dir: 'h', n: 5, worn: 0.8, key: 'zags-cdesk' }), 1, 2, { rough: 0.6 })
  const wood = k.mat('#4f3626', { rough: 0.7 })
  k.box(0.75, 0.04, 1.9, top, 0, 0.74, 0, { parent: g })
  k.box(0.68, 0.12, 1.8, wood, 0, 0.62, 0, { parent: g })
  for (const [lx, lz] of [[-0.32, 0.88], [0.32, 0.88], [-0.32, -0.88], [0.32, -0.88]]) k.box(0.05, 0.62, 0.05, wood, lx, 0, lz, { parent: g })
  const brass = k.mat('#c7a23c', { rough: 0.3, metal: 0.8 })
  for (const z of [-0.55, 0.0, 0.55]) {
    k.box(0.02, 0.09, 0.4, k.mat('#5d4030', { rough: 0.6 }), 0.34, 0.635, z, { parent: g })
    k.ball(0.012, brass, 0.355, 0.68, z, { parent: g })
  }
  // чернильницы, в которые хрюкают, бумаги, перья
  const paper = k.mat('#ece4cc', { rough: 1 })
  for (const z of [-0.45, 0.1, 0.65]) {
    k.box(0.04, 0.026, 0.04, k.mat('#2a1f44', { rough: 0.2 }), -0.2, 0.784, z, { parent: g })
    k.cyl(0.018, 0.02, 0.015, brass, -0.2, 0.825, z, { parent: g })
    k.box(0.21, 0.004, 0.3, paper, 0.1, 0.78, z - 0.05, { parent: g, ry: (k.rnd() - 0.5) * 16, cast: false })
    k.cyl(0.004, 0.004, 0.16, k.mat('#6b4a34', { rough: 0.5 }), -0.12, 0.79, z + 0.08, { parent: g, rz: 80, ry: 30 })
  }
  // счёты
  const ab = k.group(0.02, 0.78, 0.82, { parent: g, ry: 90 })
  k.box(0.32, 0.02, 0.2, k.mat('#5a3a26', { rough: 0.6 }), 0, 0, 0, { parent: ab })
  for (const s of [-1, 1]) k.box(0.32, 0.03, 0.015, k.mat('#5a3a26', { rough: 0.6 }), 0, 0.01, s * 0.095, { parent: ab })
  const bead = k.mat('#2a1f18', { rough: 0.4 })
  const beadW = k.mat('#e8e0c8', { rough: 0.4 })
  for (let r = 0; r < 7; r++) {
    const z = -0.075 + r * 0.025
    k.box(0.3, 0.003, 0.003, k.mat('#9aa0a4', { metal: 0.7, rough: 0.3 }), 0, 0.022, z, { parent: ab, cast: false })
    for (let b = 0; b < 10; b++) k.ball(0.009, b === 4 || b === 5 ? beadW : bead, -0.12 + b * 0.017 + (b > 6 ? 0.04 : 0), 0.022, z, { parent: ab, cast: false, scale: [0.7, 1, 1] })
  }
  // стопка дел
  for (let i = 0; i < 4; i++) k.box(0.28, 0.04, 0.22, k.mat(['#a8854e', '#96753f', '#b7955c', '#a07c45'][i], { rough: 0.95 }), 0.1, 0.78 + i * 0.04, -0.72, { parent: g, ry: (k.rnd() - 0.5) * 10 })
  k.cyl(0.036, 0.034, 0.055, k.mat('#a8a49a', { rough: 0.3, metal: 0.8 }), -0.05, 0.78, 0.36, { parent: g })
  // три стула
  const chairM = k.mat('#4a3020', { rough: 0.7 })
  for (const z of [-0.45, 0.1, 0.65]) {
    const c = k.group(0.75, 0, z, { parent: g })
    k.box(0.4, 0.04, 0.4, chairM, 0, 0.42, 0, { parent: c })
    for (const [lx, lz] of [[-0.17, -0.17], [0.17, -0.17], [-0.17, 0.17], [0.17, 0.17]]) k.box(0.035, 0.42, 0.035, chairM, lx, 0, lz, { parent: c })
    for (const lz of [-0.17, 0.17]) k.box(0.035, 0.5, 0.035, chairM, 0.18, 0.46, lz, { parent: c })
    k.box(0.035, 0.08, 0.38, chairM, 0.18, 0.86, 0, { parent: c })
    k.box(0.03, 0.06, 0.36, chairM, 0.18, 0.66, 0, { parent: c })
  }
  k.bake(g)
  // стекло: чернильницы и стакан чаю в подстаканнике
  const glass = k.mat('#c9d6d2', { rough: 0.05, metal: 0.1, transparent: true, opacity: 0.4 })
  for (const z of [-0.45, 0.1, 0.65]) k.box(0.055, 0.045, 0.055, glass, 3.1, 0.78, -1.85 + z)
  k.cyl(0.032, 0.028, 0.1, k.mat('#d8e2de', { rough: 0.05, metal: 0.1, transparent: true, opacity: 0.4 }), 3.25, 0.78, -1.49)
  k.cyl(0.029, 0.029, 0.07, k.mat('#6a3a1e', { rough: 0.2, transparent: true, opacity: 0.75 }), 3.25, 0.785, -1.49)
}

// ───────────── автомобиль Гос. № 1 ─────────────

interface Car {
  root: THREE.Group
  body: THREE.Group
  wheels: THREE.Group[]
  puffs: THREE.Sprite[]
  clouds: THREE.Sprite[]
}

/** «С крохотным радиатором и громоздким кузовом» — едет вправо (+X). */
function car(k: Kit): Car {
  const root = k.group(-2, GY, -10.6)
  const body = k.group(0, 0, 0, { parent: root })
  const paint = k.mat('#2f3d3a', { rough: 0.35, metal: 0.3 })
  const black = k.mat('#151413', { rough: 0.6 })
  const brass = k.mat('#c7a23c', { rough: 0.3, metal: 0.8 })
  const glass = k.mat('#2a3236', { rough: 0.1, metal: 0.3 })
  k.box(3.7, 0.14, 1.1, black, 0, 0.42, 0, { parent: body })
  k.box(2.25, 0.66, 1.5, paint, -0.55, 0.55, 0, { parent: body })
  k.box(1.95, 0.86, 1.44, paint, -0.62, 1.2, 0, { parent: body })
  k.box(2.18, 0.07, 1.58, black, -0.6, 2.06, 0, { parent: body })
  for (const s of [-1, 1]) {
    k.plane(0.62, 0.48, glass, -1.12, 1.66, s * 0.725, { parent: body, ry: s > 0 ? 0 : 180 })
    k.plane(0.62, 0.48, glass, -0.38, 1.66, s * 0.725, { parent: body, ry: s > 0 ? 0 : 180 })
    k.box(0.02, 0.62, 0.01, black, -0.76, 0.6, s * 0.752, { parent: body })
    k.box(0.06, 0.02, 0.02, brass, -0.68, 1.0, s * 0.76, { parent: body })
    // подножка
    k.box(1.9, 0.04, 0.26, black, -0.25, 0.5, s * 0.88, { parent: body })
  }
  k.plane(1.3, 0.5, glass, 0.36, 1.68, 0, { parent: body, ry: 90 })
  // капот и крохотный радиатор
  k.box(0.78, 0.48, 0.6, paint, 1.0, 0.56, 0, { parent: body })
  k.box(0.12, 0.6, 0.52, brass, 1.44, 0.5, 0, { parent: body })
  k.box(0.02, 0.48, 0.4, k.mat('#2a2622', { rough: 0.8 }), 1.505, 0.55, 0, { parent: body })
  k.cyl(0.03, 0.03, 0.06, brass, 1.44, 1.1, 0, { parent: body })
  for (const s of [-1, 1]) {
    k.cyl(0.1, 0.09, 0.14, brass, 1.48, 0.98, s * 0.42, { parent: body, rz: -90 })
    k.cyl(0.085, 0.085, 0.01, k.mat('#f2ead2', { rough: 0.2 }), 1.56, 0.98, s * 0.42, { parent: body, rz: -90 })
  }
  // номер «Гос. № 1»
  k.plane(0.52, 0.15, k.mat('#ffffff', { map: signTex('zags-gos1', 1.4, 0.4, [{ text: 'ГОС. № 1', size: 0.26, color: INK, ls: 0.06 }], { bg: '#e8dfc4', worn: 0.5 }), rough: 0.9 }), -1.25, 0.82, 0.756, { parent: body })
  // крылья над колёсами
  for (const wx of [1.1, -1.25]) {
    for (const s of [-1, 1]) {
      const pts: [number, number, number][] = []
      for (let i = 0; i <= 8; i++) {
        const a = Math.PI * (i / 8)
        pts.push([wx + Math.cos(a) * 0.5, 0.42 + Math.sin(a) * 0.5, s * 0.8])
      }
      k.tube(pts, 0.06, black, { parent: body })
    }
  }
  // шофёр в картузе
  k.box(0.32, 0.5, 0.36, k.mat('#2a2622', { rough: 1 }), 0.05, 1.05, 0.22, { parent: body })
  k.ball(0.11, k.mat('#c9a184', { rough: 0.9 }), 0.05, 1.68, 0.22, { parent: body })
  k.cyl(0.12, 0.11, 0.06, black, 0.05, 1.77, 0.22, { parent: body })
  // запасное колесо
  const spare = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.06, 6, 20), black)
  spare.position.set(-1.78, 1.0, 0)
  spare.rotation.y = Math.PI / 2
  body.add(spare)
  k.bake(body)
  // колёса со спицами
  const wheels: THREE.Group[] = []
  const spoke = k.mat('#6b4a30', { rough: 0.7 })
  for (const wx of [1.1, -1.25]) {
    for (const s of [-1, 1]) {
      const wg = k.group(wx, 0.42, s * 0.78, { parent: root })
      const tire = new THREE.Mesh(new THREE.TorusGeometry(0.37, 0.06, 8, 26), black)
      tire.castShadow = true
      wg.add(tire)
      for (let i = 0; i < 10; i++) k.box(0.025, 0.66, 0.025, spoke, 0, -0.33, 0, { parent: wg, rz: i * 18 })
      k.cyl(0.07, 0.07, 0.08, brass, 0, -0.04, 0, { parent: wg, rx: 90 })
      k.bake(wg)
      wheels.push(wg)
    }
  }
  // «плотный клуб фиолетового дыма» — и дымок из трубы
  const clouds = [0, 1, 2, 3, 4, 5].map(() => k.puff('#7b5aa0', 2, 0, 0, 0, 0))
  const puffs = Array.from({ length: 14 }, () => k.puff('#8a67ad', 1, 0, 0, 0, 0))
  root.visible = false
  return { root, body, wheels, puffs, clouds }
}

// ───────────── галки ─────────────

interface Bird {
  g: THREE.Group
  wl: THREE.Group
  wr: THREE.Group
  s: number
}

function jackdaws(k: Kit, n: number): Bird[] {
  const black = k.mat('#1d1c1e', { rough: 0.7 })
  const grey = k.mat('#55545a', { rough: 0.8 })
  const out: Bird[] = []
  for (let i = 0; i < n; i++) {
    const g = k.group(0, 0, 0)
    k.ball(0.07, black, 0, 0, 0, { parent: g, scale: [1, 0.75, 1.9], cast: false })
    k.ball(0.045, grey, 0, 0.03, 0.12, { parent: g, cast: false })
    k.cyl(0, 0.015, 0.04, black, 0, 0.03, 0.17, { parent: g, rx: 90, cast: false })
    k.box(0.07, 0.01, 0.1, black, 0, 0, -0.15, { parent: g, cast: false })
    const wl = k.group(0.04, 0.01, 0, { parent: g })
    const wr = k.group(-0.04, 0.01, 0, { parent: g })
    k.box(0.24, 0.008, 0.1, black, 0.12, 0, 0, { parent: wl, cast: false })
    k.box(0.24, 0.008, 0.1, black, -0.12, 0, 0, { parent: wr, cast: false })
    g.visible = false
    out.push({ g, wl, wr, s: i * 1.37 + 0.3 })
  }
  return out
}

const BELFRY = new THREE.Vector3(8.6, GY + 9.6, -34.5)
const CIRCLE = new THREE.Vector3(3.6, GY + 7.2, -22)

/** Путь галки: с колокольни — вниз над площадью, круги («помитинговали») — и прочь, вверх и влево. */
function birdAt(s: number, e: number): THREE.Vector3 {
  const t = Math.max(0, e - s * 0.12)
  const r = 3.5 + (s % 2.3)
  const a = s * 2.1 + t * 0.95
  const ring = new THREE.Vector3(CIRCLE.x + Math.cos(a) * r, CIRCLE.y + Math.sin(t * 1.3 + s) * 0.8 + (s % 1.4), CIRCLE.z + Math.sin(a) * r * 0.6)
  const start = BELFRY.clone().add(new THREE.Vector3(Math.sin(s * 3) * 1.2, Math.cos(s * 5) * 0.6, Math.sin(s * 7) * 0.8))
  const away = new THREE.Vector3(-32 + s * 2, GY + 24 + (s % 3) * 2, -46)
  const p = start.clone().lerp(ring, smooth(0, 2.4, t))
  return p.lerp(away, smooth(7.5, 12.5, t))
}

// ───────────── лучи солнца, пылинки ─────────────

interface Sun {
  mat: THREE.MeshBasicMaterial
  dust: THREE.Points
  dustMat: THREE.PointsMaterial
  dustBase: Float32Array
}

/** «Толстые желтые лучи солнца»: от стёкол окна по направлению света до пола. */
function sunShafts(k: Kit): Sun {
  const L = new THREE.Vector3(...SUN).normalize().negate()
  // откосы срезают свет: освещена только часть проёма
  const xMax = WIN.x1 - (WT * -L.x) / L.z
  const yMax = WIN.y1 - (WT * -L.y) / L.z
  const panes: [number, number, number, number][] = [
    [WIN.x0 + 0.08, WIN.x0 + 0.96, 1.0, 1.66],
    [WIN.x0 + 1.04, xMax, 1.0, 1.66],
    [WIN.x0 + 0.08, WIN.x0 + 0.96, 1.74, 2.54],
    [WIN.x0 + 1.04, xMax, 1.74, 2.54],
    [WIN.x0 + 0.08, WIN.x0 + 0.96, 2.62, yMax],
    [WIN.x0 + 1.04, xMax, 2.62, yMax],
  ]
  const pos: number[] = []
  const uv: number[] = []
  const dustBase: number[] = []
  let seed = 7
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)
  // лучи кончаются у него за спиной: «лежали на его плечах», а не застилали его самого
  const zClip = STAND_Z - 0.2
  const reach = (p: THREE.Vector3) => Math.min(p.y / -L.y, (zClip - BZ) / L.z)
  for (const [x0, x1, y0, y1] of panes) {
    if (x1 <= x0 || y1 <= y0) continue
    const c = [new THREE.Vector3(x0, y0, BZ), new THREE.Vector3(x1, y0, BZ), new THREE.Vector3(x1, y1, BZ), new THREE.Vector3(x0, y1, BZ)]
    const e = c.map((p) => p.clone().addScaledVector(L, reach(p)))
    for (let i = 0; i < 4; i++) {
      const a = c[i]
      const b = c[(i + 1) % 4]
      const ea = e[i]
      const eb = e[(i + 1) % 4]
      pos.push(a.x, a.y, a.z, b.x, b.y, b.z, eb.x, eb.y, eb.z, a.x, a.y, a.z, eb.x, eb.y, eb.z, ea.x, ea.y, ea.z)
      uv.push(0, 1, 1, 1, 1, 0, 0, 1, 1, 0, 0, 0)
    }
    // пылинки, пляшущие в луче
    for (let i = 0; i < 9; i++) {
      const p = new THREE.Vector3(x0 + rnd() * (x1 - x0), y0 + rnd() * (y1 - y0), BZ)
      p.addScaledVector(L, (0.15 + rnd() * 0.75) * reach(p))
      dustBase.push(p.x, p.y, p.z)
    }
  }
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2))
  const mat = new THREE.MeshBasicMaterial({ map: shaftTex(), color: '#ffe2a0', transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, fog: false, toneMapped: false })
  const mesh = new THREE.Mesh(geo, mat)
  mesh.renderOrder = 5
  k.root.add(mesh)
  const base = new Float32Array(dustBase)
  const dg = new THREE.BufferGeometry()
  dg.setAttribute('position', new THREE.BufferAttribute(base.slice(), 3))
  const dustMat = new THREE.PointsMaterial({ map: softDisc('#fff4d8'), color: '#fff2cf', size: 0.018, sizeAttenuation: true, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })
  const dust = new THREE.Points(dg, dustMat)
  k.root.add(dust)
  return { mat, dust, dustMat, dustBase: base }
}

// ───────────── люди ─────────────

/** Три сослуживца — «немного возвышаясь над тремя своими сослуживцами». */
const CLERK_A: DollLook = {
  id: 'zags-clerk-a',
  h: 1.69,
  thin: 0.55,
  skin: '#d8b496',
  face: { long: 1.08, cheeks: -0.3, age: 0.72, nose: { len: 1.15 } },
  hair: { color: '#8b877d', style: 'thin' },
  brows: '#7a766c',
  beard: { color: '#8b877d', style: 'spade', size: 0.7 },
  stache: { color: '#8b877d', style: 'brush', size: 0.8 },
  eyes: { iris: '#4a4a44' },
  pince: '#2a2420',
  outfit: { top: 'jacket', coat: '#4d4f4a', vest: '#3a3a36', shirt: '#e6dfcc', tie: '#2a2522', legs: '#3f3e3a', boots: '#211b16', bootH: 0 },
}
const CLERK_B: DollLook = {
  id: 'zags-clerk-b',
  h: 1.72,
  skin: '#dcb593',
  face: { age: 0.15, cheeks: 0.3, jaw: 1.05 },
  hair: { color: '#5a4030', style: 'crop' },
  brows: '#4a3424',
  eyes: { iris: '#4a5a6a' },
  outfit: { top: 'jacket', coat: '#565a4e', kosovorotka: true, shirt: '#d9d4c0', legs: '#3a3c36', boots: '#1d1915', bootH: 0.3 },
}
const CLERK_C: DollLook = {
  id: 'zags-clerk-c',
  h: 1.66,
  belly: 0.6,
  build: 1.04,
  skin: '#d6ad8c',
  face: { cheeks: 0.8, double: 0.6, age: 0.5, nose: { tip: 1.3 } },
  hair: { color: '#3e3226', style: 'bowl' },
  brows: '#3a2e22',
  stache: { color: '#3e3226', style: 'brush', size: 1.1 },
  eyes: { iris: '#4a3b2e' },
  outfit: { top: 'jacket', coat: '#5c5048', vest: '#4a4038', shirt: '#e2dccb', legs: '#3c3630', boots: '#211b16', bootH: 0 },
}
const CLERKS = [CLERK_A, CLERK_B, CLERK_C]

type IppSt = 'arrive' | 'sit' | 'speech' | 'leave' | 'vac' | 'bye'
interface ZState {
  ipp: IppSt
  couple: boolean
  sun: boolean
  car: boolean
  walk: boolean
  birds: boolean
  door: boolean
  clerks: 'desk' | 'window' | 'gone' | 'pay' | 'bye'
  hours: number
  evening: boolean
  reg: boolean
}

function derive(f: Flags, time: string): ZState {
  const evening = time === 'evening'
  const door = !!f.bezdoor
  const day = !!(f.car || f.bezwalk || f.birds) || door || evening
  const bye = !!f.bye && !door
  const vac = !!f.vac && !bye && !door
  const ipp: IppSt = door ? 'leave' : bye ? 'bye' : vac ? 'vac' : !f.cushion ? 'arrive' : f.sun && !day ? 'speech' : 'sit'
  const car = !!f.car && !f.bezwalk && !evening
  // утром — «пять минут десятого», к концу служебного дня — пять
  const hours = door ? 17.12 : evening ? 17.0 : bye ? 11.75 : vac ? 11.3 : f.bezwalk ? 14.3 : f.car ? 12.66 : f.sun ? 9.62 : f.couple ? 9.4 : f.reg ? 9.33 : f.cushion ? 9.17 : 9.083
  return {
    ipp,
    couple: !!f.couple && !day,
    sun: !!f.sun && !day,
    car,
    walk: !!f.bezwalk && !evening,
    birds: !!f.birds,
    door,
    clerks: evening ? 'gone' : bye ? 'bye' : vac ? 'pay' : car ? 'window' : 'desk',
    hours,
    evening,
    reg: !!f.reg && ipp === 'sit',
  }
}

const STAND: Pose = { legL: [0, 2, 0, 0], legR: [0, 2, 0, 0] }
/** Ноги сидящего на венском стуле с подушечкой (сиденье 0,5 м). */
const SIT_LEGS: Leg = [78, 6, 66, 0]
const IPP_SEAT = 0.5

const IPP_POSE: Record<string, Pose> = {
  arrive: { turn: -8, lean: 0, bow: 2, twist: 0, head: [-8, 8, 0], armL: ARMS.down, armR: [10, 4, 24, 0], ...STAND },
  // раскрыв скоросшиватель № 2 и дернув щечкой, «углубился в бумаги»
  read: { turn: -4, lean: 0, bow: 17, twist: 0, head: [-2, 22, 0], armL: [16, 16, 68, 22], armR: [16, -14, 68, -22] },
  // «записал старушечьим почерком имена новобрачных в толстые книги»
  write: { turn: -10, lean: 0, bow: 18, twist: -4, head: [-12, 24, 0], armL: [10, 14, 70, 18], armR: [20, -2, 62, -14] },
  // «поднялся во весь свой прекрасный рост, по привычке выкатив грудь»
  speech: { turn: -20, lean: 0, bow: -7, twist: 0, head: [-16, -7, 0], armL: [4, 7, 10, 0], armR: [8, 5, 14, 0], ...STAND },
  leave: { turn: -58, lean: 0, bow: 0, twist: 0, head: [-12, 2, 0], armL: [14, 8, 34, 10], armR: ARMS.down, ...STAND },
  // у стола сослуживцев: протянул руку за отпускными
  vac: { turn: 76, lean: 0, bow: 10, twist: 0, head: [0, 14, 0], armL: ARMS.down, armR: [58, -6, 34, 0], ...STAND },
  // у двери, шляпа в руке: раскланивается с сослуживцами
  bye: { turn: 92, lean: 0, bow: 14, twist: 0, head: [0, 8, 0], armL: [30, 10, 50, 0], armR: [40, -8, 70, -20], ...STAND },
}

function sitPose(p: Pose): Pose {
  return { ...p, sit: true, seat: IPP_SEAT, legL: SIT_LEGS, legR: SIT_LEGS }
}

/** Нарукавники из чёрного сатина — непременные у конторщиков. */
function oversleeves(k: Kit, d: Doll, look: DollLook): void {
  const D = dims(look)
  const m = k.mat('#1b1a1c', { rough: 0.42 })
  for (const arm of [d.armL, d.armR]) k.cyl(0.049 * D.limb, 0.044 * D.limb, D.fore * 0.68, m, 0, -D.fore * 0.86, 0.002, { parent: arm.b })
}

interface Parts {
  tw: Tweens
  desk: DeskParts
  wt: WallThings
  out: Outside
  door: THREE.Group
  car: Car
  birds: Bird[]
  sun: Sun
}

function people(k: Kit, P: Parts): void {
  const { tw, desk: D, wt } = P
  // ── Ипполит Матвеевич ──
  const ipp = doll(k, IPPOLIT, IPX, STAND_Z, IPP_POSE.arrive)
  k.talker('ipp', ipp)
  const s = dims(IPPOLIT).s
  // перо в руке, когда пишет
  const pen = k.group(-0.012 * s, -0.1 * s, 0.03 * s, { parent: ipp.armR.c, rx: 40 })
  k.cyl(0.004, 0.005, 0.16, k.mat('#6b4a34', { rough: 0.5 }), 0, -0.04, 0, { parent: pen, cast: false })
  k.cyl(0.0, 0.0035, 0.025, k.mat('#9aa0a4', { rough: 0.25, metal: 0.8 }), 0, -0.065, 0, { parent: pen, cast: false, rx: 180 })
  pen.visible = false
  // гребёнка: вечером он «распушил гребенкой усы»
  const comb = k.group(-0.01 * s, -0.1 * s, 0.035 * s, { parent: ipp.armR.c, rx: 70 })
  k.box(0.012, 0.09, 0.028, k.mat('#2a2420', { rough: 0.5 }), 0, -0.045, 0, { parent: comb, cast: false })
  comb.visible = false
  // стёкла пенсне «лучились белым прожекторным светом»
  const E = eyeAt(s)
  const glintMat = new THREE.SpriteMaterial({ map: starTex(), color: '#fffbea', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })
  const glints = [1, -1].map((g) => {
    const sp = new THREE.Sprite(glintMat)
    sp.position.set(g * E.x, E.y, E.z + 0.026 * s)
    sp.scale.setScalar(0.11)
    ipp.head.add(sp)
    return sp
  })
  const ippCue = new Cue()
  let ippSt: IppSt | '' = ''
  const VAC_AT: [number, number] = [2.52, -1.22]
  const BYE_AT: [number, number] = [-2.45, -2.5]
  let writing = false
  let stampBusy = false

  const chairZ = (z: number, dur: number): Promise<void> => {
    if (dur > 0) return tw.go((v) => (D.chair.position.z = v), D.chair.position.z, z, dur)
    D.chair.position.z = z
    return Promise.resolve()
  }
  const rootZ = (z: number, dur: number): Promise<void> => {
    if (dur > 0) return tw.go((v) => (ipp.root.position.z = v), ipp.root.position.z, z, dur)
    ipp.root.position.z = z
    return Promise.resolve()
  }
  const hatTo = (inHand: boolean) => {
    const h = wt.hat
    if (inHand) {
      ipp.armL.c.add(h)
      h.position.set(-0.02 * s, -0.1 * s, 0.035 * s)
      h.rotation.set(0, 0, -1.45)
    } else {
      k.root.add(h)
      h.position.copy(wt.hatHome.pos)
      h.rotation.copy(wt.hatHome.rot)
    }
  }
  let regOn = false
  const showProps = (st: IppSt, couple: boolean) => {
    comb.visible = false
    D.cushion.visible = st === 'sit' || st === 'speech'
    writing = st === 'sit' && (couple || regOn)
    pen.visible = writing
    D.inkPen.visible = !writing
    D.book.visible = couple || st === 'speech' || regOn
    D.deathEntry.visible = regOn && !couple
    D.folderOpen.visible = st === 'sit' && !couple && !regOn
    D.folderShut.visible = !D.folderOpen.visible
    D.passports.visible = couple
  }

  const ippTo = async (st: IppSt, couple: boolean, instant: boolean) => {
    const was = ippSt
    ippSt = st
    const id = ippCue.next()
    showProps(st, couple)
    hatTo(st === 'leave' || st === 'bye')
    const seated = was === 'sit'
    // глава IV: к столу сослуживцев за отпускными и к двери — прощаться
    if (st === 'vac' || st === 'bye') {
      const to = st === 'vac' ? VAC_AT : BYE_AT
      if (instant || !was) {
        ipp.place(to[0], to[1]).set(IPP_POSE[st])
        void chairZ(SEAT_Z - 0.12, 0)
        return
      }
      if (seated) {
        ipp.set({ sit: false })
        void chairZ(SEAT_Z - 0.12, 0.8)
        void rootZ(STAND_Z, 0.8)
        await ipp.pose(IPP_POSE.arrive, 0.9)
        if (!ippCue.live(id)) return
      }
      const path: [number, number][] = st === 'vac' ? [[1.6, -1.75], VAC_AT] : [[1.6, -2.6], [0.45, -2.62], BYE_AT]
      for (const [x, z] of path) {
        await ipp.walkTo(x, z, 0.9)
        if (!ippCue.live(id)) return
      }
      await ipp.pose(IPP_POSE[st], 0.6)
      return
    }
    if (instant || !was) {
      if (st === 'sit') {
        ipp.place(IPX, SEAT_Z).set(sitPose(couple ? IPP_POSE.write : IPP_POSE.read))
        void chairZ(SEAT_Z - 0.04, 0)
      } else {
        ipp.place(IPX, st === 'leave' ? STAND_Z - 0.05 : STAND_Z).set(IPP_POSE[st])
        void chairZ(st === 'speech' ? SEAT_Z - 0.3 : SEAT_Z - 0.12, 0)
      }
      return
    }
    if (st === 'sit') {
      if (seated) {
        await ipp.pose(couple ? IPP_POSE.write : IPP_POSE.read, 0.8)
        return
      }
      // садится: стул подвигается, колени сгибаются
      void chairZ(SEAT_Z - 0.04, 0.9)
      void rootZ(SEAT_Z, 0.9)
      await ipp.pose({ ...(couple ? IPP_POSE.write : IPP_POSE.read), legL: SIT_LEGS, legR: SIT_LEGS }, 0.9)
      if (!ippCue.live(id)) return
      ipp.set(sitPose(couple ? IPP_POSE.write : IPP_POSE.read))
      return
    }
    // встаёт
    if (seated) {
      ipp.set({ sit: false })
      void chairZ(st === 'speech' ? SEAT_Z - 0.3 : SEAT_Z - 0.12, 0.8)
      void rootZ(st === 'leave' ? STAND_Z - 0.05 : STAND_Z, 0.8)
    }
    await ipp.pose(IPP_POSE[st], seated ? 1.0 : 0.7)
  }

  // ── сценки Ипполита Матвеевича ──
  const ippLife = async (id: number) => {
    await ipp.wait(1.4)
    while (ippCue.live(id)) {
      const st = ippSt
      if (st === 'arrive') {
        // придаёт усам «правильное направление»
        await ipp.pose({ armR: [104, -30, 136, -64], head: [-6, 4] }, 0.7)
        if (!ippCue.live(id)) return
        await ipp.wait(1.4)
        await ipp.pose({ armR: IPP_POSE.arrive.armR, head: IPP_POSE.arrive.head }, 0.7)
        await ipp.wait(3.5)
      } else if (st === 'speech') {
        // «Молодые люди, — заявил Ипполит Матвеевич выспренно…»
        await ipp.wait(1.5)
        if (!ippCue.live(id)) return
        ipp.say(2.4)
        await ipp.pose({ armR: [60, 16, 38, -30], head: [-22, -10] }, 0.8)
        await ipp.wait(1.6)
        if (!ippCue.live(id)) return
        await ipp.pose({ armR: [26, -14, 108, -68], head: [-14, -4] }, 0.9)
        ipp.say(1.6)
        await ipp.wait(2.2)
        if (!ippCue.live(id)) return
        await ipp.pose({ armR: IPP_POSE.speech.armR, head: IPP_POSE.speech.head }, 0.9)
        await ipp.wait(2.5)
      } else if (st === 'sit' && !stampBusy) {
        // поглядывает на перильца, за которыми стоит чета, или водит глазами по строкам
        await ipp.wait(3 + Math.random() * 3)
        if (!ippCue.live(id) || stampBusy) continue
        if (writing) {
          await ipp.pose({ head: [-46, 6] }, 0.6)
          await ipp.wait(1.3)
          if (ippCue.live(id) && !stampBusy) await ipp.pose({ head: IPP_POSE.write.head }, 0.6)
        } else {
          await ipp.pose({ head: [6, 26] }, 1.2)
          await ipp.wait(1.5)
          if (ippCue.live(id) && !stampBusy) await ipp.pose({ head: IPP_POSE.read.head }, 1.2)
        }
      } else if (st === 'vac') {
        // «испросил себе узаконенный двухнедельный отпуск»
        await ipp.wait(1.2)
        if (!ippCue.live(id)) return
        ipp.say(1.4)
        await ipp.pose({ bow: 16, head: [0, 18, 0] }, 0.6)
        await ipp.wait(1.8)
        if (!ippCue.live(id)) return
        await ipp.pose({ bow: 8, head: [0, 10, 0] }, 0.6)
        await ipp.wait(2.5)
      } else if (st === 'bye') {
        // «распрощавшись с сослуживцами» — раскланивается
        await ipp.wait(0.8)
        if (!ippCue.live(id)) return
        ipp.say(1.2)
        await ipp.pose({ bow: 30, head: [0, 20, 0] }, 0.5)
        await ipp.pose({ bow: 10, head: [0, 6, 0] }, 0.6)
        await ipp.wait(2.6)
      } else if (st === 'leave') {
        await ipp.wait(2.5)
        if (!ippCue.live(id)) return
        // «распушил гребенкой усы»
        comb.visible = true
        await ipp.pose({ armR: [106, -32, 138, -66], head: [-14, -4] }, 0.6)
        for (let i = 0; i < 3 && ippCue.live(id); i++) {
          await ipp.pose({ armR: [108, -40, 136, -66] }, 0.22)
          await ipp.pose({ armR: [104, -24, 138, -66] }, 0.22)
        }
        comb.visible = false
        if (!ippCue.live(id)) return
        await ipp.pose({ armR: IPP_POSE.leave.armR, head: IPP_POSE.leave.head }, 0.6)
        await ipp.wait(2)
        if (!ippCue.live(id)) return
        ipp.say(1.2)
        await ipp.wait(4)
      } else await ipp.wait(1)
    }
  }
  // перо бегает по странице
  k.anim((t) => {
    if (ippSt !== 'sit' || !writing || stampBusy) return
    const w = Math.sin(t * 7.3) * 0.5 + Math.sin(t * 13.1) * 0.5
    const line = (t * 0.35) % 1
    const a = IPP_POSE.write.armR!
    ipp.v.armR0 = a[0] + line * 6 + w * 1.2
    ipp.v.armR1 = a[1] - line * 5
    ipp.v.armR2 = a[2] + w * 3
  })

  // ── «долго и нежно дышал на квадратные штампы и, привстав, оттискивал их на потрепанных паспортах» ──
  const stampHome = { parent: D.stamp.parent!, pos: D.stampHome.clone() }
  const putStampBack = () => {
    stampHome.parent.add(D.stamp)
    D.stamp.position.copy(stampHome.pos)
    D.stamp.rotation.set(0, 0, 0)
    P.desk.legs.rotation.z = 0
  }
  k.fx('stamp', 4.6, (p) => {
    if (p >= 1 || ippSt !== 'sit') {
      if (stampBusy) {
        stampBusy = false
        putStampBack()
        if (ippSt === 'sit') ipp.set(sitPose(writing ? IPP_POSE.write : IPP_POSE.read))
      }
      return
    }
    const t = p * 4.6
    stampBusy = true
    pen.visible = false
    const v = ipp.v
    const A = (a: Arm, b: Arm, q: number) => {
      v.armR0 = a[0] + (b[0] - a[0]) * q
      v.armR1 = a[1] + (b[1] - a[1]) * q
      v.armR2 = a[2] + (b[2] - a[2]) * q
      v.armR3 = (a[3] ?? 0) + ((b[3] ?? 0) - (a[3] ?? 0)) * q
    }
    const rest: Arm = IPP_POSE.write.armR!
    const reach: Arm = [34, 16, 46, 10]
    const mouth: Arm = [92, -22, 128, -40]
    const up: Arm = [56, -2, 70, -10]
    const down: Arm = [38, -2, 56, -10]
    if (t < 0.6) A(rest, reach, smooth(0, 0.6, t))
    else if (t < 1.4) {
      if (D.stamp.parent !== ipp.armR.c) {
        ipp.armR.c.add(D.stamp)
        D.stamp.position.set(0.005, -0.13, 0.035)
        D.stamp.rotation.set(Math.PI, 0, 0)
      }
      A(reach, mouth, smooth(0.6, 1.4, t))
      v.headX = 24 - 30 * smooth(0.6, 1.4, t)
    } else if (t < 2.2) {
      A(mouth, mouth, 0)
      if (Math.sin(t * 9) > 0.6) ipp.say(0.2)
    } else if (t < 2.6) {
      const q = smooth(2.2, 2.6, t)
      A(mouth, up, q)
      v.headX = -6 + 32 * q
      v.seat = IPP_SEAT + 0.1 * q
      v.bow = 18 + 14 * q
    } else if (t < 4.0) {
      const q = ((t - 2.6) / 0.47) % 1
      const hit = q < 0.5 ? smooth(0, 0.5, q) : 1 - smooth(0.5, 1, q)
      A(up, down, hit)
      if (hit > 0.95) {
        D.stampMark.visible = true
        P.desk.legs.rotation.z = rad(0.6)
      } else P.desk.legs.rotation.z = 0
    } else {
      const q = smooth(4.0, 4.6, t)
      A(up, rest, q)
      v.seat = IPP_SEAT + 0.1 * (1 - q)
      v.bow = 32 - 14 * q
    }
  })

  // ── молодые ──
  const groom = doll(k, GROOM, -2.0, -1.2, { turn: 58, head: [22, 6], armL: ARMS.front, armR: ARMS.front })
  groom.hat(true, 'R')
  k.talker('groom', groom)
  const bride = doll(k, BRIDE, -1.45, -1.55, { turn: 50, head: [22, 4], armL: ARMS.front, armR: ARMS.front })
  k.talker('bride', bride)
  // свидетели за стеклом двери
  const w1 = doll(k, WITNESS, -3.47, -4.02, { turn: 10, head: [6, -2], armL: ARMS.down, armR: ARMS.down })
  const w2 = doll(k, TOWNSWOMAN, -3.17, -4.12, { turn: 4, head: [-8, 0], armL: ARMS.front, armR: ARMS.front })
  const coupleCue = new Cue()
  const coupleTo = (on: boolean, lambs: boolean) => {
    const id = coupleCue.next()
    for (const d of [groom, bride, w1, w2]) d.root.visible = on
    if (!on) return
    groom.life = bride.life = lambs ? 0.45 : 1
    if (lambs) {
      // «Молодые стояли, как барашки»
      void groom.pose({ turn: 64, bow: 4, head: [26, 12], armL: ARMS.front, armR: ARMS.front }, 0.8)
      void bride.pose({ turn: 56, bow: 3, head: [28, 10], armL: ARMS.front, armR: ARMS.front }, 0.8)
      return
    }
    void (async () => {
      await groom.wait(1)
      while (coupleCue.live(id)) {
        // мужчина в суконном пиджаке мнёт картуз и «растерянно оглянулся по сторонам»
        await groom.pose({ head: [-28, 2], armR: [20, -10, 66, -60] }, 0.7)
        if (!coupleCue.live(id)) return
        await groom.wait(0.9)
        await groom.pose({ head: [40, -10], armR: ARMS.front }, 0.8)
        if (!coupleCue.live(id)) return
        await groom.wait(1.2)
        // косится на строгий плакат
        await groom.pose({ head: [6, -16] }, 0.6)
        await groom.wait(1.5)
        await groom.pose({ head: [22, 6] }, 0.6)
        await groom.wait(2.4)
      }
    })()
    void (async () => {
      await bride.wait(2.2)
      while (coupleCue.live(id)) {
        // пошепталась с мужчиной, «теплея от стыда»
        await bride.pose({ turn: 10, head: [-40, 8] }, 0.7)
        if (!coupleCue.live(id)) return
        bride.say(1.4)
        await bride.wait(1.6)
        await bride.pose({ turn: 50, head: [22, 4] }, 0.8)
        if (!coupleCue.live(id)) return
        await bride.wait(3)
        // «девица прыснула»
        await bride.pose({ armR: [70, -26, 140, -60], head: [10, 14] }, 0.3)
        await bride.wait(0.7)
        await bride.pose({ armR: ARMS.front, head: [22, 4] }, 0.5)
        await bride.wait(3.5)
      }
    })()
    void (async () => {
      while (coupleCue.live(id)) {
        await w1.wait(2.5 + Math.random() * 2)
        if (!coupleCue.live(id)) return
        await w1.pose({ head: [-18 + Math.random() * 40, Math.random() * 8] }, 0.8)
        await w2.pose({ head: [-30 + Math.random() * 30, 4] }, 0.7)
      }
    })()
  }

  // ── сослуживцы ──
  const SEATS: [number, number][] = [[3.98, -2.3], [3.98, -1.75], [3.98, -1.2]]
  const AT_WIN: [number, number, number][] = [[1.42, -2.95, 104], [1.0, -2.6, 112], [4.04, -2.85, -110]]
  const clerkSit = (i: number): Pose => ({
    sit: true,
    seat: 0.46,
    turn: -80,
    lean: 0,
    bow: 12,
    head: [-6 + i * 3, 18, 0],
    armL: i === 2 ? [26, 14, 60, 20] : [18, 12, 66, 18],
    armR: [24, -6, 60, -16],
  })
  const clerks = CLERKS.map((L, i) => {
    const d = doll(k, L, SEATS[i][0], SEATS[i][1], clerkSit(i))
    oversleeves(k, d, L)
    return d
  })
  // «сорок один рубль отпускных»: пачка кредиток в руке у сослуживца и на столе
  const cash = k.group(0, -0.11, 0.03, { parent: clerks[2].armR.c })
  const note = k.mat('#a8b08a', { rough: 1, side: THREE.DoubleSide })
  for (let i = 0; i < 4; i++) k.box(0.1, 0.004, 0.16, note, 0.005 * i, -0.02 - i * 0.004, 0.01 * i, { parent: cash, rz: 80, cast: false })
  cash.visible = false
  const deskCash = k.group(3.08, 0.785, -1.28)
  for (let i = 0; i < 3; i++) k.box(0.15, 0.004, 0.09, note, 0.02 * i, i * 0.004, 0.01 * i, { parent: deskCash, ry: 10 + i * 7, cast: false })
  k.when((f) => !!f.vac && !f.bye, deskCash)
  const seated = [true, true, true]
  const clerkCue = new Cue()
  let clerkSt: ZState['clerks'] | '' = ''
  let snort = false
  const sitDown = (i: number) => {
    clerks[i].place(SEATS[i][0], SEATS[i][1]).set(clerkSit(i))
    seated[i] = true
  }
  const clerksTo = (st: ZState['clerks'], instant: boolean) => {
    cash.visible = st === 'pay'
    const was = clerkSt
    clerkSt = st
    const id = clerkCue.next()
    clerks.forEach((d, i) => {
      d.root.visible = st !== 'gone'
      if (st === 'gone') return
      if (st === 'pay' || st === 'bye') {
        // отпускные — отсчитывает ближний к Ипполиту Матвеевичу; на прощание встают все трое
        const standing = st === 'bye' || i === 2
        cash.visible = st === 'pay'
        if (!standing) {
          sitDown(i)
          return
        }
        seated[i] = false
        const pose: Pose = { turn: -96, bow: st === 'bye' ? 6 : 10, head: [st === 'bye' ? -10 : 0, st === 'bye' ? 0 : 8, 0], armL: ARMS.down, armR: st === 'pay' ? [64, -6, 30, 0] : ARMS.down, ...STAND }
        d.set({ sit: false })
        d.place(SEATS[i][0] + 0.12, SEATS[i][1])
        if (instant) d.set(pose)
        else void d.pose(pose, 0.7)
        return
      }
      if (st === 'desk') {
        if (instant || was !== 'window') sitDown(i)
        else
          void (async () => {
            // возвращаются к столу
            if (i !== 2) {
              await d.walkTo(2.0, -0.78, 0.9)
              if (!clerkCue.live(id)) return
              await d.walkTo(3.98, -0.75, 0.9)
            }
            if (!clerkCue.live(id)) return
            await d.walkTo(SEATS[i][0] + 0.02, SEATS[i][1], 0.7)
            if (clerkCue.live(id)) sitDown(i)
          })()
        return
      }
      // «Служащие долго еще стояли у окна, комментируя происшествие»
      const [wx, wz, turn] = AT_WIN[i]
      const stand: Pose = { turn, bow: 6, head: [0, -2], armL: ARMS.down, armR: ARMS.down, ...STAND }
      seated[i] = false
      if (instant) {
        d.place(wx, wz).set(stand)
        return
      }
      void (async () => {
        await d.wait(0.4 + i * 0.5)
        if (!clerkCue.live(id)) return
        d.set({ sit: false })
        await d.pose({ ...STAND, bow: 0, armL: ARMS.down, armR: ARMS.down }, 0.5)
        if (!clerkCue.live(id)) return
        if (i !== 2) {
          await d.walkTo(3.98, -0.75, 1.0)
          if (!clerkCue.live(id)) return
          await d.walkTo(2.0, -0.78, 1.0)
          if (!clerkCue.live(id)) return
        }
        await d.walkTo(wx, wz, 0.9)
        if (clerkCue.live(id)) await d.pose(stand, 0.6)
      })()
    })
    if (st === 'gone') return
    void (async () => {
      await clerks[0].wait(2)
      while (clerkCue.live(id)) {
        const i = Math.floor(Math.random() * 3)
        const d = clerks[i]
        if (clerkSt === 'window') {
          // спорят, «ставя его в связь с возможным сокращением штата»
          if (seated[i]) {
            await d.wait(1)
            continue
          }
          d.say(1.8)
          await d.pose({ armR: [40, 10, 70, -20], head: [i === 2 ? 30 : -30, 0] }, 0.6)
          await d.wait(1.6)
          if (clerkCue.live(id)) await d.pose({ armR: ARMS.down, head: [0, -2] }, 0.6)
          await d.wait(1 + Math.random())
        } else if (!seated[i]) {
          await d.wait(1)
        } else if (snort) {
          // «За соседним столом служащие хрюкнули в чернильницы»
          await d.pose({ bow: 30, head: [-6, 34] }, 0.25)
          d.sway = 1.6
          await d.wait(0.9)
          d.sway = 0
          if (clerkCue.live(id)) await d.pose({ bow: 12, head: [-14, 4] }, 0.5)
          await d.wait(1.2 + Math.random() * 2)
        } else {
          // поглядывают на стол регистрации
          await d.pose({ head: [-14, 6] }, 0.8)
          await d.wait(1.5)
          if (clerkCue.live(id)) await d.pose({ head: clerkSit(i).head }, 0.8)
          await d.wait(2 + Math.random() * 3)
        }
      }
    })()
  }
  // перья скрипят, счёты щёлкают; на прощание машут, отпускные — отсчитывают
  k.anim((t) => {
    if (clerkSt === 'bye') {
      clerks.forEach((d, i) => {
        if (seated[i] || i === 1) return
        d.v.armR0 = 132 + Math.sin(t * 6 + i) * 18
        d.v.armR1 = 20
        d.v.armR2 = 30
        if (Math.sin(t * 1.3 + i) > 0.4) d.say(0.4)
      })
      clerks[1].v.bow = 6 + Math.max(0, Math.sin(t * 2)) * 12
      return
    }
    if (clerkSt === 'pay') {
      const d = clerks[2]
      d.v.armR0 = 64 + Math.sin(t * 3.2) * 6
      d.v.armL0 = 30 + Math.max(0, Math.sin(t * 3.2)) * 26
      d.v.armL2 = 60
      if (Math.sin(t * 1.4) > 0.2) d.say(0.4)
    }
    if (clerkSt !== 'desk') return
    clerks.forEach((d, i) => {
      if (!seated[i]) return
      const base = clerkSit(i)
      d.v.armR2 = base.armR![2] + Math.sin(t * (6.1 + i) + i) * 3
      if (i === 2) d.v.armL2 = base.armL![2] + Math.max(0, Math.sin(t * 2.6)) * 10
    })
  })

  // ── Безенчук в дверях ──
  const bezPose: Pose = { turn: 38, lean: 0, head: [16, 2], armL: [10, -4, 40, -20], armR: ARMS.chest }
  const bez = doll(k, BEZENCHUK, -3.3, -3.62, bezPose)
  bez.hat(true, 'R')
  bez.sway = 0.9
  k.talker('bez', bez)
  // «дикая рожа мастера и сияла в наступивших сумерках»
  const faceLight = new THREE.PointLight(0xffb468, 0, 1.6, 1.6)
  faceLight.position.set(-3.1, 1.5, -3.15)
  k.root.add(faceLight)
  const bezCue = new Cue()
  const bezTo = (on: boolean) => {
    const id = bezCue.next()
    bez.root.visible = on
    faceLight.intensity = on ? 0.9 : 0
    if (!on) return
    bez.place(-3.3, -3.62).set(bezPose)
    void (async () => {
      while (bezCue.live(id)) {
        await bez.wait(2.5 + Math.random() * 2)
        if (!bezCue.live(id)) return
        bez.say(1.6)
        await bez.pose({ lean: Math.random() * 6 - 3, head: [10 + Math.random() * 14, Math.random() * 6 - 2] }, 0.8)
      }
    })()
  }

  // ── Безенчук на мостках: «осторожно прошел» ──
  const walker = doll(k, BEZENCHUK, 9.5, -15.4, { turn: -90, bow: 8, head: [0, 18], armL: [6, 14, 18, 0], armR: [6, 14, 18, 0] })
  walker.root.position.y = GY + 0.22
  walker.root.visible = false
  let walkOn = false
  const walkerTo = (on: boolean) => {
    if (on === walkOn) return
    walkOn = on
    walker.root.visible = on
    if (!on) return
    walker.place(9.5, -15.4, -90).set({ bow: 8, head: [0, 18], armL: [6, 14, 18, 0], armR: [6, 14, 18, 0] })
    void walker.walkTo(-3.5, -15.55, 0.62).then(() => {
      if (walkOn) walker.root.visible = false
    })
  }

  // ── состояние сцены ──
  let flags: Flags = {}
  let time = 'morning'
  let st: ZState | null = null
  let built = -1
  let clockH = 9.083
  let carOn = false
  let carT0 = -1
  let birdsOn = false
  let birdsT0 = -1
  let sunK = 0
  let sunTo = 0
  const apply = () => {
    const next = derive(flags, time)
    const prev = st
    st = next
    const instant = built < 0
    regOn = next.reg
    if (!prev || prev.ipp !== next.ipp || prev.couple !== next.couple || prev.reg !== next.reg) {
      void ippTo(next.ipp, next.couple, instant)
      void ippLife(ippCue.n)
    }
    if (!prev || prev.couple !== next.couple || prev.sun !== next.sun) coupleTo(next.couple, next.sun)
    if (!prev || prev.clerks !== next.clerks) clerksTo(next.clerks, instant)
    snort = next.sun
    if (!prev || prev.door !== next.door) {
      bezTo(next.door)
      const leaf = P.door
      const target = next.door ? rad(102) : 0
      if (instant) leaf.rotation.y = target
      else void tw.go((v) => (leaf.rotation.y = v), leaf.rotation.y, target, 1.1)
    }
    walkerTo(next.walk)
    if (next.car && !carOn) carT0 = -1
    carOn = next.car
    if (next.birds && !birdsOn) birdsT0 = -1
    birdsOn = next.birds
    sunTo = next.evening ? 0 : next.sun ? 1 : 0.4
    if (instant) {
      clockH = next.hours
      sunK = sunTo
    } else if (!prev || prev.hours !== next.hours) {
      const from = clockH
      void tw.go((v) => (clockH = v), from, next.hours, Math.min(3.5, 0.8 + Math.abs(next.hours - from) * 0.5))
    }
    if (!next.couple) D.stampMark.visible = false
  }
  k.flagHooks.push((f) => {
    flags = f
    apply()
  })
  k.timed.push((t) => {
    time = t
    apply()
  })

  // ── каждый кадр: часы, солнце, автомобиль, галки, петух ──
  const outs = P.out
  k.anim((t, dt) => {
    if (built < 0) built = t
    tw.tick(t)
    // часы, «которые часто и тяжело дышали»
    const sw = Math.sin((t * Math.PI) / 0.82)
    wt.pendulum.rotation.z = sw * 0.17
    wt.clockBody.scale.setScalar(1 + Math.pow(Math.abs(sw), 6) * 0.006)
    wt.minHand.rotation.z = -((clockH % 1) * Math.PI * 2)
    wt.hourHand.rotation.z = -(((clockH % 12) / 12) * Math.PI * 2)
    // лучи и пылинки
    sunK += (sunTo - sunK) * Math.min(1, dt * 1.6)
    P.sun.mat.opacity = 0.3 * sunK
    P.sun.dustMat.opacity = 0.75 * smooth(0.2, 1, sunK)
    P.sun.dust.visible = sunK > 0.05
    if (P.sun.dust.visible) {
      const dp = P.sun.dust.geometry.attributes.position as THREE.BufferAttribute
      const b = P.sun.dustBase
      for (let i = 0; i < dp.count; i++) {
        dp.setXYZ(i, b[i * 3] + Math.sin(t * 0.21 + i * 1.7) * 0.06, b[i * 3 + 1] + Math.sin(t * 0.17 + i * 2.3) * 0.08, b[i * 3 + 2] + Math.cos(t * 0.19 + i * 0.9) * 0.05)
      }
      dp.needsUpdate = true
    }
    glintMat.opacity = ippSt === 'speech' && sunK > 0.5 ? 0.55 + 0.45 * Math.pow(Math.abs(Math.sin(t * 0.9)), 3) : 0
    for (const g of glints) g.scale.setScalar(0.09 + 0.05 * glintMat.opacity)
    // флаг на уисполкоме
    const fp = outs.flag.geometry.attributes.position as THREE.BufferAttribute
    for (let i = 0; i < fp.count; i++) {
      const x = fp.getX(i)
      fp.setZ(i, Math.sin(x * 4 - t * 4.5) * 0.07 * x)
    }
    fp.needsUpdate = true
    // петух в кооперативе: «ровно в полдень запел»
    const cq = (t % 14) / 14
    const crow = smooth(0.05, 0.1, cq) * (1 - smooth(0.2, 0.26, cq))
    outs.rooster.head.rotation.z = -0.5 * crow + Math.sin(t * 1.3) * 0.05
    outs.rooster.beak.scale.set(1, 1, 1 + crow * 0.6)
    outs.rooster.wings.forEach((w, i) => (w.rotation.x = (i ? 1 : -1) * crow * 0.5 * Math.sin(t * 20)))
    // автомобиль «барахтаясь в грязи, пересек Старопанскую площадь и, колыхаясь, исчез в ядовитом дыму»
    const C = P.car
    if (carOn) {
      if (carT0 < 0) carT0 = t
      const e = t - carT0
      const x0 = -1.8
      const x1 = 10.4
      const v = 0.95
      const go = Math.max(0, e - 1.5)
      const x = x0 + go * v
      const tEnd = 1.5 + (x1 - x0) / v
      C.root.visible = e > 1.2 && x < x1
      C.root.position.x = x
      C.body.rotation.x = Math.sin(e * 5.5) * 0.035 + Math.sin(e * 2.3) * 0.02
      C.body.rotation.z = Math.sin(e * 3.1) * 0.02
      C.body.position.y = Math.abs(Math.sin(e * 4.4)) * 0.035
      for (const w of C.wheels) w.rotation.z = -(go * v) / 0.42
      C.clouds.forEach((c, i) => {
        const first = i < 3
        const e2 = first ? e : e - tEnd + 0.8
        const k2 = clamp01(e2 / 9)
        c.visible = e2 > 0 && e2 < 9
        c.position.set((first ? x0 - 0.4 : x1 - 0.4) + (i % 3) * 0.6 + k2 * 3.5, GY + 1.2 + (i % 3) * 0.5 + k2 * 1.6, -10.4 + (i % 2) * 0.6)
        c.scale.setScalar(1.6 + smooth(0, 0.3, k2) * 2.4 + k2 * 2)
        c.material.opacity = 0.85 * smooth(0, 0.08, k2) * (1 - smooth(0.4, 1, k2))
      })
      C.puffs.forEach((p, i) => {
        const age = ((e + i / C.puffs.length) % 1) * 1.6
        const born = e - age
        const bx = x0 + Math.max(0, born - 1.5) * v - 1.9
        p.visible = born > 1.5 && born < tEnd
        p.position.set(bx - age * 0.4, GY + 0.45 + age * 0.9, -10.9 + age * 0.15)
        p.scale.setScalar(0.4 + age * 1.2)
        p.material.opacity = 0.7 * (1 - age / 1.6)
      })
    } else {
      C.root.visible = false
      for (const p of C.puffs) p.visible = false
      for (const c of C.clouds) c.visible = false
    }
    // галки: «посыпались, помитинговали над площадью и унеслись»
    if (birdsOn) {
      if (birdsT0 < 0) birdsT0 = t
      const e = t - birdsT0
      for (const bd of P.birds) {
        bd.g.visible = e > bd.s * 0.12 && e < 13
        if (!bd.g.visible) continue
        bd.g.position.copy(birdAt(bd.s, e))
        bd.g.lookAt(birdAt(bd.s, e + 0.05))
        const flap = Math.sin(t * 19 + bd.s * 5) * 0.9
        bd.wl.rotation.z = flap
        bd.wr.rotation.z = -flap
      }
    } else for (const bd of P.birds) bd.g.visible = false
  })
}

// ───────────── свет по времени суток ─────────────

const times: Record<string, TimePreset> = {
  morning: {
    sky: ['#a8a596', '#c9c2ad', '#ddd3bb'],
    sun: { dir: SUN, color: '#ffe2ae', power: 3.8 },
    hemi: { sky: '#f2ecdc', ground: '#8d7c62', power: 1.9 },
    fog: { color: '#e6dcc2', density: 0.011 },
    exposure: 1.36,
    sat: 0.46,
    vignette: 0.38,
  },
  day: {
    sky: ['#a4a89f', '#c8c8b8', '#dedac8'],
    sun: { dir: [0.3, 0.78, -0.55], color: '#fff2d6', power: 3.6 },
    hemi: { sky: '#f2eee2', ground: '#8f7e64', power: 2.0 },
    fog: { color: '#e4dfcf', density: 0.01 },
    exposure: 1.32,
    sat: 0.44,
    vignette: 0.36,
  },
  // «Служебный день подходил к концу… Вечернее небо леденело над опустевшей площадью»
  evening: {
    sky: ['#3e4e60', '#6c7c8a', '#a9aeac'],
    sun: { dir: [-0.6, 0.2, -0.78], color: '#b9c6d8', power: 1.0 },
    hemi: { sky: '#a4b2c2', ground: '#3e3832', power: 1.0 },
    fog: { color: '#8f9aa4', density: 0.014 },
    exposure: 1.45,
    sat: 0.4,
    lit: true,
    ink: '#141720',
    vignette: 0.55,
  },
}

export const zags3d: Scene3D = {
  id: 'zags',
  title: 'Загс',
  fov: 36,
  shadow: { center: [0.3, 1.6, -1.6], size: 7.5 },
  cast: [IPPOLIT, GROOM, BRIDE, WITNESS, TOWNSWOMAN, BEZENCHUK, ...CLERKS],
  defaultTime: 'morning',
  times,
  build(k) {
    const tw = new Tweens()
    room(k)
    upstairs(k)
    doorway(k)
    const door = doorLeaf(k)
    const sash = windowFrame(k)
    const out = exterior(k)
    const wt = wallThings(k)
    railing(k)
    const dk = desk(k)
    clerksDesk(k)
    const cr = car(k)
    const birds = jackdaws(k, 16)
    const sun = sunShafts(k)
    // лампочка горит вечером; в коридоре днём светло, вечером — сумерки
    k.lamp(LAMP_X, 2.95, -1.0, '#ffc77a', 6, 8, ['evening'])
    k.lamp(-3.3, 2.5, -4.1, '#ffe6bd', 2.4, 4.5, ['morning', 'day'])
    k.lamp(-3.3, 2.4, -5.4, '#9fb2c8', 0.9, 4, ['evening'])
    k.timed.push((time, lit) => {
      wt.bulbOn.visible = lit
      wt.bulbOff.visible = !lit
      out.skyMat.map = out.sky[time] ?? out.sky.morning
      // задник чуть приглушён, чтобы площадь в окне не выгорала добела
      out.skyMat.color.set(time === 'evening' ? '#d0d4d6' : '#cfc6b2')
      out.skyMat.needsUpdate = true
    })
    people(k, { tw, desk: dk, wt, out, door, car: cr, birds, sun })
    // «На соседней желтенькой с белым колокольне что есть мочи забили в колокола. Дрожали стекла»
    k.fx('bells', 3.4, (p) => {
      const fade = 1 - smooth(0.75, 1, p)
      out.bell.rotation.z = Math.sin(p * Math.PI * 11) * 0.5 * fade
      sash.position.x = Math.sin(p * 260) * 0.004 * fade
      sash.position.y = Math.cos(p * 310) * 0.002 * fade
      if (p >= 1) {
        out.bell.rotation.z = 0
        sash.position.set(0, 0, 0)
      }
    })
  },
  views: {
    wide: { at: [0.0, 1.9, -0.9], w: 8.0, h: 4.1 },
    clock: { at: [CLX, 2.95, BZ], w: 1.7, h: 2.25, pitch: -6 },
    desk: { at: [0.32, 0.92, -1.1], w: 2.5, h: 1.45, pitch: 24 },
    ipp: { at: [IPX - 0.05, 1.2, -1.6], w: 1.7, h: 2.35 },
    couple: { at: [-1.7, 1.12, -1.35], w: 2.3, h: 2.25, yaw: 6 },
    groom: { at: [-2.0, 1.47, -1.2], w: 0.95, h: 0.95, yaw: 12 },
    bride: { at: [-1.45, 1.37, -1.5], w: 0.9, h: 0.9, yaw: 12 },
    window: { at: [2.8, 2.08, BZ], w: 2.7, h: 2.75, pitch: -6 },
    door: { at: [-3.15, 1.3, BZ], w: 2.3, h: 2.75, yaw: -4 },
    bez: { at: [-3.25, 1.2, -3.5], w: 1.3, h: 2.0 },
    witness: { at: [-3.3, 1.65, BZ], w: 1.25, h: 0.95 },
    // глава IV
    reg: { at: [IPX, 1.05, -1.42], w: 1.7, h: 1.6, pitch: 24 },
    entry: { at: [0.47, 0.8, -1.24], w: 0.5, h: 0.46, pitch: 68 },
    vac: { at: [3.05, 1.2, -1.45], w: 2.8, h: 2.5, yaw: 12 },
    bye: { at: [-2.2, 1.3, -2.6], w: 2.6, h: 2.5, yaw: 18 },
    clerks: { at: [3.85, 1.25, -1.75], w: 2.6, h: 2.4, yaw: -22 },
  },
  hotspots: {
    desk: [-0.5, 0.83, -0.62],
    books: [0.98, 0.98, -0.82],
    stamps: [0.05, 0.9, -1.0],
    folder: [0.76, 0.84, -1.25],
    window: [2.8, 2.3, BZ - 0.3],
    witness: [-3.3, 1.7, BZ - 0.07],
  },
}
