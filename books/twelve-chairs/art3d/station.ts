// Вокзал уездного города N — в объёме (глава IV «Муза дальних странствий»); та же декорация служит и вокзалом
// Старгорода (флаг sign=star). Два места — далеко друг от друга по оси X; зритель всюду смотрит из +Z в −Z.
//
//  A. Зал третьего класса (кукольный домик в разрезе, x ≈ −31…−17): «стоял в очереди у кассы и боязливо
//     поглядывал на входные двери» — окошко кассы с кассиром, деревянный барьер очереди, входные двери
//     с площадью за стеклом; буфет со стойкой, самоваром и пивной бочкой, где «палаточник Прусис, сидевший
//     в буфете и угощавший пивом финагента»; расписание, часы, лавки, круглая печь, плакат о безбилетниках.
//  B. Перрон и состав (x ≈ −10…60): «Посадка в бесплацкартный поезд носила обычный скандальный характер.
//     Пассажиры, согнувшись под тяжестью преогромных мешков, бегали от головы поезда к хвосту и от хвоста
//     к голове»; проводники с фонарями у подножек, дежурный в красной фуражке, будка «Кипяток» с колоколом,
//     доска с именем станции, фонари; паровоз, тендер и три вагона. «Паровоз закричал полным голосом,
//     и поезд тронулся». Из отступления о полосе отчуждения — «Ермаки Тимофеевичи в белых передниках
//     с никелированными бляхами на сердце», пассажир, грузополучатель и «безбилетный забулдыга».
//
// Время: evening (почтовый поезд, горят фонари) · night · morning · day (отъезд «ускоренным № 7»).
// Флаги:
//   sign    = n (по умолчанию «СТАНЦИЯ N») | star («СТАРГОРОД»)
//   crowd   = queue (очередь в зале) | run (бегут с мешками вдоль состава) | board (толпятся у подножек)
//   train   = stand | go (трогается и уходит вправо; проводники — на подножках) | '' — путь пуст
//   route   = mail («ПОЧТОВЫЙ») | 7 («УСКОРЕННЫЙ № 7») — доска на вагонах
//   fyodor  = queue | run | ask (у подножки упрашивает проводника) | in (сидит у окна вагона)
//   ipp     = board (поднимается в вагон) | in (у окна)
//   buffet  = 1 — Прусис с финагентом за пивом;  porters = 1 — носильщики подхватывают багаж гражданина;
//   types   = 1 — пассажир, грузополучатель и безбилетный забулдыга с контролёром.
// Эффекты: whistle — свисток паровоза (струя пара);  bell — колокол на будке.
// (Разработка: ?hotdbg — красные бусины на местах меток.)

import * as THREE from 'three'
import type { Scene3D, TimePreset } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Doll, type DollLook, type Pose } from '../../../src/stage3d/doll'
import { tree, wall, type Kit, type V3 } from '../../../src/stage3d/kit'
import { canvasTex, mud, planks, plaster, roofTin, signTex, softDisc, speckle, stains } from '../../../src/stage3d/textures'
import { IPPOLIT_DYED_COAT, PRUSIS } from './cast'
import { BARMAN, CASHIER, CITIZEN, FYODOR_COAT_SHORT, CONDUCTOR, CONTROLLER, DRUNK, FINAGENT, PASS_BABA, PASS_LAD, PASS_MUZHIK, PASS_NEPMAN, PASS_WOMAN, PASS_WORKER, PORTER, PORTER2, STATIONMASTER } from './cast/ch04'
import { basket, bundle, hangPlumb, lantern, sack, seatLegs, suitcaseInHand, tintDoll } from './parts/luggage'
import { CAR_FLOOR, CAR_HALF, CAR_PITCH, CAR_STEPS, CAR_WINDOWS, carriage, locomotive, rollCar, rollLoco, routeBoard, track, type Carriage, type Loco } from './parts/rail'

const D2R = Math.PI / 180
const INK = '#1c1915'
const PAPER = '#efe6d0'
const RED = '#c8321f'
const SERIF = "'Old Standard TT', Georgia, serif"
const SANS = "'Oswald Variable', 'Oswald', 'Arial Narrow', sans-serif"

const clamp01 = (x: number) => Math.min(1, Math.max(0, x))
const smooth = (a: number, b: number, x: number) => {
  const t = clamp01((x - a) / (b - a))
  return t * t * (3 - 2 * t)
}
const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const turnTo = (fx: number, fz: number, tx: number, tz: number) => Math.atan2(tx - fx, tz - fz) / D2R

/** Номер затеи: асинхронная цепочка движений жива, пока её номер — последний. */
class Cue {
  n = 0
  next(): number {
    return ++this.n
  }
  live(id: number): boolean {
    return id === this.n
  }
}

// ───────────── A. зал: размеры ─────────────

const HX0 = -31.0
const HX1 = -17.0
const HZB = -6.2
const HZF = 1.4
const HH = 4.6
const HT = 0.35
/** Входные двери (двустворчатые, в левой стене — за спиной у очереди). */
const ENTR = { z0: -1.9, z1: 0.1, h: 3.0 }
/** Окошко кассы — в правой стене: середина по z, низ, размер; передняя панель кассы. */
const KASSA = { z: -2.6, y: 1.12, w: 0.56, h: 0.62 }
const KB = { z0: -4.2, z1: -1.0, h: 2.75, d: 0.16 }
/** Буфетная стойка у задней стены слева (z — середина), столик Прусиса. */
const BUF = { x0: -30.3, x1: -27.1, z: -5.38, d: 0.62, h: 1.02 }
const TBL = { x: -27.3, z: -3.3 }
/** Очередь: место i — x = x0 + i·dx, лицом к окошку; отец Федор — на месте FY_SLOT. */
const Q = { x0: -17.8, dx: -0.66, z: -2.6 }
const FY_SLOT = 5
const FY_Q = { x: Q.x0 + FY_SLOT * Q.dx, z: Q.z }
/** Окно левой стены (за буфетом), дверь к поездам в задней стене, лавка у задней стены. */
const WINL = [{ z0: -4.95, z1: -3.65 }]
const PDOOR = { x0: -23.9, x1: -22.5, h: 2.6 }
const BENCH = { x0: -21.9, x1: -18.5 }

// ───────────── B. перрон: размеры ─────────────

const PZ0 = -3.7
const PZ1 = 1.9
const PY = 0.3
const PX0 = -10
const PX1 = 60
/** Ось пути, высота головки рельса, второй путь. */
const TZ = -5.75
const RY = 0.22
const T2Z = -9.7
/** Состав на стоянке: паровоз и три вагона (x — середины). */
const LOCO_X = 49.6
const CARS_X = [31.0, 31.0 - CAR_PITCH, 31.0 - 2 * CAR_PITCH]
/** Подножки второго вагона (у правой — отец Федор упрашивает проводника, туда же садится Ипполит Матвеевич). */
const C2 = CARS_X[1]
const STEP_R = C2 + CAR_STEPS[1]
/** Окно второго вагона, у которого сидит отец Федор, и Ипполит Матвеевич. */
const FY_WIN = CAR_WINDOWS[7]
const IPP_WIN = CAR_WINDOWS[5]
/** Лампы на перроне. */
const LAMPS_X = [-2.5, 11, 25.5, 40]
const LAMP_Z = 1.35
/** Будка «Кипяток» и доска с именем станции. */
const KIOSK = { x0: -8.8, x1: -5.0, z0: -3.1, z1: -0.7, h: 2.7 }
const SIGN = { x: -1.6, z: -3.3 }

// ───────────── помощники ─────────────

function point(k: Kit, p: V3, color: string, power: number, dist: number, decay = 1.6): THREE.PointLight {
  const l = new THREE.PointLight(new THREE.Color(color), power, dist, decay)
  l.position.set(...p)
  k.root.add(l)
  return l
}

function halo(color: string, size: number, opacity: number, parent: THREE.Object3D, p: V3): THREE.Sprite {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDisc(color), transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }))
  s.scale.set(size, size, 1)
  s.position.set(...p)
  parent.add(s)
  return s
}

/** Доска с надписью: рамка и холст. */
function board(k: Kit, tex: THREE.Texture, w: number, h: number, x: number, y: number, z: number, o: { parent?: THREE.Object3D; ry?: number; frame?: string } = {}): THREE.Group {
  const g = k.group(x, y, z, { parent: o.parent, ry: o.ry })
  k.box(w + 0.08, h + 0.08, 0.05, k.mat(o.frame ?? '#3a2f26', { rough: 0.8 }), 0, -h / 2 - 0.04, -0.03, { parent: g })
  k.plane(w, h, k.mat('#ffffff', { map: tex, rough: 0.85 }), 0, 0, 0.004, { parent: g })
  return g
}

function fitText(ctx: CanvasRenderingContext2D, text: string, cx: number, cy: number, size: number, maxW: number, o: { weight?: number; color?: string; font?: string; italic?: boolean } = {}): void {
  ctx.save()
  ctx.font = `${o.italic ? 'italic ' : ''}${o.weight ?? 700} ${size}px ${o.font ?? SANS}`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  const tw = ctx.measureText(text).width
  const sx = Math.min(1, maxW / Math.max(1, tw))
  ctx.translate(cx, cy)
  ctx.scale(sx, 1)
  ctx.fillStyle = o.color ?? INK
  ctx.fillText(text, 0, 0)
  ctx.restore()
}

// ───────────── фактуры ─────────────

/** Метлахская плитка: терракота и беж шашкой, с бордюром. */
function tileTex(): THREE.CanvasTexture {
  return canvasTex('st-tile', 512, 512, (ctx, w, h, rnd) => {
    const n = 8
    const s = w / n
    for (let i = 0; i < n; i++)
      for (let j = 0; j < n; j++) {
        const k = 0.9 + rnd() * 0.16
        const dark = (i + j) % 2 === 0
        ctx.fillStyle = dark ? `rgb(${Math.round(118 * k)},${Math.round(88 * k)},${Math.round(70 * k)})` : `rgb(${Math.round(214 * k)},${Math.round(200 * k)},${Math.round(172 * k)})`
        ctx.fillRect(i * s, j * s, s, s)
        ctx.strokeStyle = 'rgba(40,30,22,0.5)'
        ctx.lineWidth = 2
        ctx.strokeRect(i * s + 1, j * s + 1, s - 2, s - 2)
      }
    stains(ctx, w, h, rnd, 16, 0.22, 0.25)
    speckle(ctx, w, h, rnd, 4000, 0.12)
  })
}

/** Расписание движения поездов — доска с графами. */
function timetableTex(): THREE.CanvasTexture {
  return canvasTex('st-timetable', 512, 448, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#ece4cc'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = INK
    ctx.lineWidth = 6
    ctx.strokeRect(10, 10, w - 20, h - 20)
    ctx.fillStyle = RED
    ctx.fillRect(20, 20, w - 40, 64)
    fitText(ctx, 'РАСПИСАНИЕ ДВИЖЕНИЯ ПОЕЗДОВ', w / 2, 53, 40, w - 70, { color: PAPER })
    const rows: [string, string, string][] = [
      ['№ 3', 'ПОЧТОВЫЙ', '21.40'],
      ['№ 7', 'УСКОРЕННЫЙ', '16.05'],
      ['№ 11', 'ТОВАРО-ПАССАЖ.', '6.20'],
      ['№ 4', 'ПОЧТОВЫЙ', '9.15'],
      ['№ 8', 'УСКОРЕННЫЙ', '13.30'],
    ]
    ctx.lineWidth = 2
    rows.forEach((r, i) => {
      const y = 112 + i * 62
      ctx.beginPath()
      ctx.moveTo(20, y + 50)
      ctx.lineTo(w - 20, y + 50)
      ctx.stroke()
      fitText(ctx, r[0], 70, y + 24, 30, 90)
      fitText(ctx, r[1], 250, y + 24, 30, 230, { weight: 500 })
      fitText(ctx, r[2], 430, y + 24, 32, 110)
    })
    ctx.beginPath()
    ctx.moveTo(120, 90)
    ctx.lineTo(120, h - 20)
    ctx.moveTo(380, 90)
    ctx.lineTo(380, h - 20)
    ctx.stroke()
    stains(ctx, w, h, rnd, 8, 0.16, 0.3)
  })
}

/** Циферблат вокзальных часов. */
function dialTex(): THREE.CanvasTexture {
  return canvasTex('st-dial', 256, 256, (ctx, w) => {
    const c = w / 2
    ctx.fillStyle = '#2a2018'
    ctx.fillRect(0, 0, w, w)
    ctx.fillStyle = '#f0e8d2'
    ctx.beginPath()
    ctx.arc(c, c, 122, 0, Math.PI * 2)
    ctx.fill()
    ctx.strokeStyle = INK
    for (let i = 0; i < 60; i++) {
      const a = (i / 60) * Math.PI * 2
      const big = i % 5 === 0
      ctx.lineWidth = big ? 4 : 1.4
      ctx.beginPath()
      ctx.moveTo(c + Math.sin(a) * (big ? 98 : 106), c - Math.cos(a) * (big ? 98 : 106))
      ctx.lineTo(c + Math.sin(a) * 114, c - Math.cos(a) * 114)
      ctx.stroke()
    }
    ctx.fillStyle = INK
    ctx.font = `700 26px ${SERIF}`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    for (let i = 1; i <= 12; i++) {
      const a = (i / 12) * Math.PI * 2
      ctx.fillText(String(i), c + Math.sin(a) * 80, c - Math.cos(a) * 80)
    }
  })
}

/** Площадь за входными дверями: вечереет, фонарь, извозчик, дома. */
function squareTex(kind: 'lit' | 'day'): THREE.CanvasTexture {
  return canvasTex('st-square-' + kind, 512, 256, (ctx, w, h, rnd) => {
    const g = ctx.createLinearGradient(0, 0, 0, h)
    if (kind === 'lit') {
      g.addColorStop(0, '#0e1828')
      g.addColorStop(0.6, '#2c3a52')
      g.addColorStop(1, '#3a3430')
    } else {
      g.addColorStop(0, '#b8c4c8')
      g.addColorStop(0.6, '#dcd8c8')
      g.addColorStop(1, '#8a7e6a')
    }
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    const ink = kind === 'lit' ? '#0c1018' : 'rgba(70,64,56,0.8)'
    ctx.fillStyle = ink
    // дома площади
    for (let x = 0; x < w; x += 90 + rnd() * 30) {
      const hh = 60 + rnd() * 50
      ctx.fillRect(x, h - 70 - hh, 80, hh + 70)
      ctx.beginPath()
      ctx.moveTo(x - 6, h - 70 - hh)
      ctx.lineTo(x + 40, h - 100 - hh)
      ctx.lineTo(x + 86, h - 70 - hh)
      ctx.fill()
      if (kind === 'lit') {
        ctx.fillStyle = 'rgba(232,170,92,0.75)'
        ctx.fillRect(x + 14, h - 60 - hh * 0.6, 14, 16)
        if (rnd() < 0.6) ctx.fillRect(x + 50, h - 60 - hh * 0.6, 14, 16)
        ctx.fillStyle = ink
      }
    }
    // фонарь
    ctx.fillRect(300, 70, 6, h - 70)
    ctx.fillRect(290, 62, 26, 14)
    if (kind === 'lit') {
      const rg = ctx.createRadialGradient(303, 70, 0, 303, 70, 60)
      rg.addColorStop(0, 'rgba(255,220,150,0.9)')
      rg.addColorStop(1, 'rgba(255,200,120,0)')
      ctx.fillStyle = rg
      ctx.fillRect(240, 10, 126, 120)
      ctx.fillStyle = ink
    }
    // извозчик: пролётка, лошадь, кучер
    ctx.beginPath()
    ctx.ellipse(130, h - 34, 22, 22, 0, 0, Math.PI * 2)
    ctx.ellipse(196, h - 30, 18, 18, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillRect(110, h - 76, 100, 26)
    ctx.fillRect(150, h - 110, 22, 40)
    ctx.beginPath()
    ctx.arc(161, h - 118, 10, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillRect(210, h - 80, 70, 30)
    ctx.fillRect(272, h - 108, 14, 44)
    for (const lx of [216, 232, 256, 272]) ctx.fillRect(lx, h - 52, 6, 40)
    // мостовая
    ctx.fillStyle = kind === 'lit' ? 'rgba(60,50,40,0.6)' : 'rgba(120,100,80,0.5)'
    ctx.fillRect(0, h - 14, w, 14)
  })
}

/** Вид из двери на перрон: фонари, край навеса, вагон. */
function perronTex(kind: 'lit' | 'day'): THREE.CanvasTexture {
  return canvasTex('st-perron-' + kind, 256, 256, (ctx, w, h, rnd) => {
    const g = ctx.createLinearGradient(0, 0, 0, h)
    g.addColorStop(0, kind === 'lit' ? '#101a28' : '#c4ccc8')
    g.addColorStop(1, kind === 'lit' ? '#4a3e30' : '#a89a80')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = kind === 'lit' ? '#1a2a1e' : '#3e5a40'
    ctx.fillRect(0, 90, w, 110)
    for (let x = 10; x < w; x += 44) {
      ctx.fillStyle = kind === 'lit' ? 'rgba(240,180,100,0.85)' : 'rgba(40,50,46,0.7)'
      ctx.fillRect(x, 110, 24, 30)
    }
    ctx.fillStyle = kind === 'lit' ? '#0a0c10' : '#4a4038'
    ctx.fillRect(0, 200, w, 56)
    ctx.fillRect(180, 40, 6, 170)
    if (kind === 'lit') {
      const rg = ctx.createRadialGradient(183, 44, 0, 183, 44, 50)
      rg.addColorStop(0, 'rgba(255,220,150,0.95)')
      rg.addColorStop(1, 'rgba(255,200,120,0)')
      ctx.fillStyle = rg
      ctx.fillRect(130, 0, 110, 100)
    }
    speckle(ctx, w, h, rnd, 300, 0.1)
  })
}

/** Поле, огороды и дальний лес за путями: задник. */
function farTex(kind: 'lit' | 'day'): THREE.CanvasTexture {
  return canvasTex('st-far-' + kind, 1024, 128, (ctx, w, h, rnd) => {
    ctx.clearRect(0, 0, w, h)
    const ink = kind === 'lit' ? '#0d131c' : 'rgba(96,98,88,0.85)'
    ctx.fillStyle = ink
    ctx.beginPath()
    ctx.moveTo(0, h)
    for (let x = 0; x <= w; x += 8) ctx.lineTo(x, 70 + Math.sin(x * 0.013) * 8 - (rnd() < 0.5 ? rnd() * 22 : 0))
    ctx.lineTo(w, h)
    ctx.fill()
    // колокольня и избы
    ctx.fillRect(700, 28, 16, 60)
    ctx.beginPath()
    ctx.moveTo(696, 30)
    ctx.lineTo(708, 8)
    ctx.lineTo(720, 30)
    ctx.fill()
    for (let x = 120; x < 640; x += 46 + rnd() * 30) {
      ctx.fillRect(x, 72, 28, 22)
      ctx.beginPath()
      ctx.moveTo(x - 3, 72)
      ctx.lineTo(x + 14, 60)
      ctx.lineTo(x + 31, 72)
      ctx.fill()
      if (kind === 'lit' && rnd() < 0.5) {
        ctx.fillStyle = 'rgba(232,170,92,0.8)'
        ctx.fillRect(x + 10, 80, 6, 6)
        ctx.fillStyle = ink
      }
    }
  })
}

/** Красное полотнище: лозунг о безбилетниках. */
function bannerTex(): THREE.CanvasTexture {
  return canvasTex('st-banner', 1024, 96, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#b8291c'
    ctx.fillRect(0, 0, w, h)
    for (let x = 0; x < w; x += 4) {
      ctx.fillStyle = `rgba(0,0,0,${0.03 + rnd() * 0.04})`
      ctx.fillRect(x, 0, 2, h)
    }
    fitText(ctx, 'ВСЕ НА БОРЬБУ С БЕЗБИЛЕТНЫМ ПРОЕЗДОМ!', w / 2, h / 2 + 2, 58, w - 40, { color: '#f4ead2' })
  })
}

/** Пивная этикетка-плакат буфета. */
function beerTex(): THREE.CanvasTexture {
  return canvasTex('st-beer', 256, 192, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#e6d6aa'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = RED
    ctx.lineWidth = 6
    ctx.strokeRect(8, 8, w - 16, h - 16)
    fitText(ctx, 'ПИВО', w / 2, 52, 60, w - 40, { color: RED })
    fitText(ctx, 'ВОДЫ · ЧАЙ', w / 2, 112, 30, w - 40)
    fitText(ctx, 'БУТЕРБРОДЫ', w / 2, 150, 26, w - 40, { weight: 500 })
    stains(ctx, w, h, rnd, 6, 0.18, 0.3)
  })
}

/** Окошко кассы: дуга сверху. */
function archHole(x0: number, y0: number, w: number, h: number): [number, number][] {
  const pts: [number, number][] = [
    [x0, y0],
    [x0 + w, y0],
  ]
  const r = w / 2
  for (let i = 0; i <= 10; i++) {
    const a = (i / 10) * Math.PI
    pts.push([x0 + r + Math.cos(a) * r, y0 + h - r + Math.sin(a) * r])
  }
  return pts
}

// ───────────── A. зал ─────────────

interface Hall {
  lamps: { flame: THREE.Mesh; glow: THREE.Sprite; light: THREE.PointLight }[]
  square: THREE.MeshBasicMaterial
  perron: THREE.MeshBasicMaterial
  minute: THREE.Object3D
  hour: THREE.Object3D
  booth: THREE.PointLight
  flag: THREE.Mesh
}

function hall(k: Kit): Hall {
  const g = k.group()
  const W = HX1 - HX0
  const D = HZF - HZB
  const CZ = (HZB + HZF) / 2
  // пол: плитка; под ним — цоколь
  k.box(W + 2 * HT, 0.12, D, k.texN(tileTex(), W / 2, D / 2, { rough: 0.55 }), (HX0 + HX1) / 2, -0.1, CZ, { parent: g })
  k.box(W + 2 * HT + 0.2, 0.5, 0.3, k.mat('#5a5046', { rough: 1 }), (HX0 + HX1) / 2, -0.6, HZF + 0.1, { parent: g })
  // стены: низ — масляная панель, верх — охра; панель и стены — разными телами с зазором
  const upper = plaster('#c9b48c', { worn: 0.5, key: 'st-wall' })
  const dado = plaster('#4f6250', { worn: 0.4, key: 'st-dado' })
  const upM = k.tex(upper, [3.2, 3], { rough: 0.95 })
  const dadoM = k.tex(dado, [3.2, 1.5], { rough: 0.5 })
  const DADO = 1.5
  // задняя стена: дверь к поездам
  wall(k, W, HH, upM, HX0, 0, HZB, [[PDOOR.x0 - HX0, 0, PDOOR.x1 - PDOOR.x0, PDOOR.h]], { parent: g, thick: HT })
  // левая стена: входные двери и окно; правая — окошко кассы
  const left = k.group(HX0, 0, HZF, { parent: g, ry: 90 })
  wall(
    k,
    D,
    HH,
    upM,
    0,
    0,
    0,
    [
      [HZF - ENTR.z1, 0, ENTR.z1 - ENTR.z0, ENTR.h],
      ...WINL.map((wn) => [HZF - wn.z1, 1.2, wn.z1 - wn.z0, 2.2] as [number, number, number, number]),
    ],
    { parent: left, thick: HT },
  )
  const right = k.group(HX1, 0, HZB, { parent: g, ry: -90 })
  wall(k, D, HH, upM, 0, 0, 0, [[KASSA.z - KASSA.w / 2 - HZB, KASSA.y, KASSA.w, KASSA.h]], { parent: right, thick: HT })
  // панель масляной краской — накладками на стены, с проёмами
  const dadoBack = (x0: number, x1: number) => k.box(x1 - x0, DADO, 0.02, dadoM, (x0 + x1) / 2, 0, HZB + 0.012, { parent: g })
  dadoBack(HX0 + 0.02, PDOOR.x0 - 0.02)
  dadoBack(PDOOR.x1 + 0.02, HX1 - 0.02)
  const dadoLeft = (z0: number, z1: number) => k.box(0.02, DADO, z1 - z0, dadoM, HX0 + 0.012, 0, (z0 + z1) / 2, { parent: g })
  dadoLeft(HZB + 0.03, ENTR.z0 - 0.02)
  dadoLeft(ENTR.z1 + 0.02, HZF)
  k.box(0.02, DADO, D - 0.03, dadoM, HX1 - 0.012, 0, CZ + 0.015, { parent: g })
  const beltM = k.mat('#2e3a2e', { rough: 0.6 })
  k.box(W - 0.04, 0.05, 0.03, beltM, (HX0 + HX1) / 2, DADO - 0.01, HZB + 0.03, { parent: g, cast: false })
  k.box(0.03, 0.05, D - 0.06, beltM, HX1 - 0.03, DADO - 0.01, CZ + 0.03, { parent: g, cast: false })
  // плинтус
  const skirt = k.mat('#2a2018', { rough: 0.7 })
  k.box(W - 0.04, 0.12, 0.03, skirt, (HX0 + HX1) / 2, 0, HZB + 0.04, { parent: g })
  // потолок, карниз, чердак и крыша с флагом
  // потолок срезан у края: камера, глядящая сверху, видит заднюю стену целиком
  const CF = HZF - 1.1
  k.box(W + 2 * HT, 0.26, CF - HZB, k.mat('#e4dccb', { rough: 1 }), (HX0 + HX1) / 2, HH, (HZB + CF) / 2, { parent: g })
  k.box(W + 2 * HT + 0.1, 0.14, 0.16, k.mat('#c8b890', { rough: 0.9 }), (HX0 + HX1) / 2, HH - 0.14, CF - 0.05, { parent: g })
  const roofM = k.texN(roofTin('#5a3a2e'), 6, 2, { rough: 0.7, metal: 0.25 })
  const rise = 2.3
  const half = (D + 2 * HT) / 2 + 0.4
  const slopeL = Math.hypot(half, rise)
  const ang = Math.atan2(rise, half) / D2R
  for (const s of [-1, 1]) {
    const r = k.box(W + 2 * HT + 0.8, 0.12, slopeL, roofM, (HX0 + HX1) / 2, HH + 0.26, CZ + s * half, { parent: g })
    r.geometry.translate(0, 0, -s * slopeL / 2)
    r.rotation.x = s * ang * D2R
  }
  const raf = k.mat('#4a3a2a', { rough: 1 })
  for (let x = HX0 + 0.6; x < HX1; x += 1.6) {
    k.box(0.08, rise, 0.08, raf, x, HH + 0.26, CZ, { parent: g })
    k.box(0.08, 0.08, D, raf, x, HH + 0.32, CZ, { parent: g })
  }
  for (const s of [-1, 1]) {
    const gab = k.group(s < 0 ? HX0 - HT : HX1 + HT, HH + 0.26, CZ, { parent: g, ry: 90 })
    k.extrude([[-half, 0], [half, 0], [0, rise]], 0.2, k.mat('#8a7458', { rough: 1 }), 0, 0, s < 0 ? 0.2 : 0, { parent: gab })
  }
  k.box(0.7, 1.6, 0.7, k.mat('#6a5040', { rough: 1 }), HX0 + 3.4, HH + 1.8, CZ - 1.2, { parent: g })
  k.cyl(0.04, 0.05, 3.2, k.mat('#2a2826', { rough: 0.5, metal: 0.4 }), HX1 - 3.0, HH + 2.4, CZ, { parent: g })
  const flagGeo = new THREE.PlaneGeometry(1.1, 0.66, 12, 4)
  flagGeo.translate(0.55, 0, 0)
  const flag = new THREE.Mesh(flagGeo, k.mat(RED, { rough: 0.8, side: THREE.DoubleSide }))
  flag.position.set(HX1 - 3.0, HH + 5.25, CZ)
  flag.castShadow = true
  k.root.add(flag)
  // расписание, часы, лозунг, вывески
  board(k, timetableTex(), 1.5, 1.31, -25.5, 2.18, HZB + 0.035, { parent: g, frame: '#4a3424' })
  const clock = k.group(-25.5, 3.62, HZB + 0.02, { parent: g })
  k.cyl(0.36, 0.36, 0.1, k.mat('#3a2818', { rough: 0.5 }), 0, 0, 0, { parent: clock, rx: 90, seg: 26 })
  k.plane(0.6, 0.6, k.mat('#ffffff', { map: dialTex(), rough: 0.6 }), 0, 0, 0.104, { parent: clock })
  board(k, bannerTex(), 10.2, 0.68, -24.0, 4.18, HZB + 0.03, { parent: g, frame: '#6a1a12' })
  board(k, signTex('st-trains', 2.0, 0.4, [{ text: 'ВЫХОД К ПОЕЗДАМ', size: 0.24, color: PAPER, ls: 0.1 }], { bg: '#2a3a30', worn: 0.4 }), 1.8, 0.36, (PDOOR.x0 + PDOOR.x1) / 2, PDOOR.h + 0.36, HZB + 0.035, { parent: g })
  board(k, signTex('st-exit', 2.2, 0.42, [{ text: 'ВЫХОД В ГОРОД', size: 0.26, color: PAPER, ls: 0.12 }], { bg: '#2a3a30', worn: 0.4 }), 1.9, 0.36, HX0 + 0.035, ENTR.h + 0.42, (ENTR.z0 + ENTR.z1) / 2, { parent: g, ry: 90 })
  // круглая печь в железном кожухе — в правом заднем углу
  const stove = k.group(HX1 - 0.62, 0, HZB + 0.62, { parent: g })
  const iron = k.mat('#1e1c1a', { rough: 0.5, metal: 0.45 })
  k.cyl(0.42, 0.42, 3.4, iron, 0, 0, 0, { parent: stove, seg: 22 })
  k.cyl(0.46, 0.46, 0.1, iron, 0, 3.4, 0, { parent: stove, seg: 22 })
  k.cyl(0.46, 0.48, 0.14, iron, 0, 0, 0, { parent: stove, seg: 22 })
  k.box(0.26, 0.2, 0.04, k.mat('#2e2a26', { rough: 0.4, metal: 0.6 }), -0.2, 0.42, 0.36, { parent: stove, ry: -30 })
  k.cyl(0.08, 0.08, 1.0, iron, 0, 3.5, 0, { parent: stove })
  // лавка у задней стены (высокая спинка)
  const benchM = k.mat('#5a3e28', { rough: 0.6 })
  {
    const bx = (BENCH.x0 + BENCH.x1) / 2
    const L = BENCH.x1 - BENCH.x0
    const bz = HZB + 0.48
    k.box(L, 0.06, 0.5, benchM, bx, 0.42, bz, { parent: g })
    k.box(L, 0.5, 0.06, benchM, bx, 0.46, HZB + 0.24, { parent: g })
    k.box(L, 0.06, 0.08, benchM, bx, 0.96, HZB + 0.24, { parent: g })
    for (const x of [BENCH.x0 + 0.1, bx, BENCH.x1 - 0.1]) {
      k.box(0.05, 0.42, 0.44, benchM, x, 0, bz, { parent: g })
      k.box(0.06, 0.56, 0.06, benchM, x, 0.42, bz + 0.21, { parent: g })
    }
  }
  // плевательница у лавки и пожарное ведро на правой стене
  k.lathe([[0.001, 0], [0.12, 0], [0.13, 0.05], [0.08, 0.2], [0.12, 0.26], [0.1, 0.27], [0.06, 0.21]], k.mat('#8a8680', { rough: 0.3, metal: 0.8 }), BENCH.x0 - 0.35, 0, HZB + 0.5, { parent: g })
  const bucket = k.group(HX1 - 0.15, 1.15, -0.4, { parent: g })
  k.cyl(0.16, 0.0, 0.38, k.mat(RED, { rough: 0.5 }), 0, -0.38, 0, { parent: bucket, rx: 180 })
  k.box(0.04, 0.04, 0.04, k.mat('#2a2826', { metal: 0.6 }), 0.04, 0.0, 0, { parent: bucket })
  // барьер очереди — за спинами стоящих
  const rail = k.mat('#6a4a30', { rough: 0.55 })
  const rx0 = HX1 - 0.4
  const rx1 = Q.x0 + 6.6 * Q.dx
  const rz = Q.z - 0.5
  for (let x = rx0; x >= rx1 - 0.01; x -= 1.0) k.box(0.07, 1.0, 0.07, rail, x, 0, rz, { parent: g })
  k.box(rx0 - rx1, 0.06, 0.08, rail, (rx0 + rx1) / 2, 1.0, rz, { parent: g })
  k.box(rx0 - rx1, 0.05, 0.05, rail, (rx0 + rx1) / 2, 0.55, rz, { parent: g })
  k.bake(g)

  // касса: панель с окошком-аркой на правой стене, полочка, табличка; будка кассира за стеной
  const kb = k.group(HX1 - KB.d, 0, KB.z0, { ry: -90 })
  const kw = KB.z1 - KB.z0
  const kassaWood = k.tex(planks('#6a4a30', { dir: 'v', n: 10, worn: 0.5, key: 'st-kassa' }), [1.2, 2.8], { rough: 0.6 })
  // группа повёрнута лицом к залу (−X): её локальная ось x идёт вдоль стены от z0 к z1
  k.extrude(
    [
      [0, 0],
      [kw, 0],
      [kw, KB.h],
      [0, KB.h],
    ],
    KB.d,
    kassaWood,
    0,
    0,
    0,
    { parent: kb, holes: [archHole(KASSA.z - KB.z0 - KASSA.w / 2, KASSA.y, KASSA.w, KASSA.h)] },
  )
  k.box(kw + 0.1, 0.1, KB.d + 0.06, k.mat('#4a3020', { rough: 0.6 }), kw / 2, KB.h, -KB.d / 2, { parent: kb })
  k.box(0.9, 0.05, 0.26, k.mat('#4a3020', { rough: 0.5 }), KASSA.z - KB.z0, KASSA.y - 0.05, 0.08, { parent: kb })
  board(k, signTex('st-kassa', 1.6, 0.42, [{ text: 'КАССА', size: 0.3, color: RED, ls: 0.3 }], { bg: '#efe6d0', border: INK, worn: 0.3 }), 1.3, 0.34, KASSA.z - KB.z0, 2.3, 0.012, { parent: kb, frame: '#2a2018' })
  k.bake(kb)
  const bx0 = HX1 + HT
  const bm = k.mat('#a89068', { rough: 1 })
  k.box(0.06, 2.4, 1.6, bm, bx0 + 1.05, 0, KASSA.z, {})
  k.box(1.05, 2.4, 0.06, bm, bx0 + 0.52, 0, KASSA.z - 0.8, {})
  k.box(1.05, 2.4, 0.06, bm, bx0 + 0.52, 0, KASSA.z + 0.8, {})
  k.box(1.05, 0.06, 1.6, bm, bx0 + 0.52, 2.4, KASSA.z, {})
  k.box(0.5, 0.04, 1.1, k.mat('#5a3e28', { rough: 0.6 }), bx0 + 0.28, 0.98, KASSA.z, {})
  k.plane(0.5, 0.56, k.mat('#c9d6d2', { rough: 0.05, metal: 0.2, transparent: true, opacity: 0.25 }), HX1 + 0.08, KASSA.y + 0.3, KASSA.z, { ry: -90 })
  const booth = point(k, [bx0 + 0.5, 2.0, KASSA.z], '#ffd8a0', 1.4, 2.6)
  // входные двери: створки со стёклами, за ними площадь
  const dg = k.group(HX0 + 0.15, 0, 0, { ry: 90 })
  const leafM = k.mat('#5a3a26', { rough: 0.6 })
  const glassM = k.mat('#aab8bc', { rough: 0.05, metal: 0.3, transparent: true, opacity: 0.22 })
  const lw = (ENTR.z1 - ENTR.z0) / 2
  // в группе: локальный x = −z мира
  for (const s of [0, 1]) {
    const x = -(ENTR.z0 + lw * (s + 0.5))
    k.box(lw - 0.03, 0.9, 0.06, leafM, x, 0, -0.3, { parent: dg })
    k.box(lw - 0.03, 0.12, 0.06, leafM, x, ENTR.h - 0.14, -0.3, { parent: dg })
    for (const dx of [-1, 1]) k.box(0.08, ENTR.h - 0.9, 0.06, leafM, x + dx * (lw / 2 - 0.05), 0.9, -0.3, { parent: dg })
    k.box(lw - 0.1, 0.05, 0.05, leafM, x, 1.9, -0.3, { parent: dg })
    k.ball(0.03, k.mat('#c9a24a', { rough: 0.3, metal: 0.8 }), x + (s ? 1 : -1) * (lw / 2 - 0.12), 1.0, -0.25, { parent: dg })
  }
  k.box(ENTR.z1 - ENTR.z0 + 0.2, 0.12, 0.1, leafM, -(ENTR.z0 + ENTR.z1) / 2, ENTR.h, -0.24, { parent: dg })
  k.bake(dg)
  k.plane(ENTR.z1 - ENTR.z0 - 0.1, ENTR.h - 0.9, glassM, HX0 - 0.17, 0.9 + (ENTR.h - 0.9) / 2, (ENTR.z0 + ENTR.z1) / 2, { ry: 90 })
  const square = k.glow('#ffffff', 1, squareTex('lit'))
  k.plane(5.4, 3.6, square, HX0 - HT - 1.4, 1.8, (ENTR.z0 + ENTR.z1) / 2, { ry: 90 })
  k.box(1.4, 0.02, ENTR.z1 - ENTR.z0 + 0.3, k.mat('#3a3430', { rough: 1 }), HX0 - HT - 0.7, 0, (ENTR.z0 + ENTR.z1) / 2, {})
  // окно левой стены — с площадью за стеклом
  for (const wn of WINL) {
    k.plane(wn.z1 - wn.z0 + 0.6, 3, square, HX0 - HT - 0.8, 2.3, (wn.z0 + wn.z1) / 2, { ry: 90 })
    const fr = k.group(HX0 + 0.01, 1.2, wn.z0, { ry: 90 })
    const frm = k.mat('#e4dccb', { rough: 0.8 })
    const ww = wn.z1 - wn.z0
    k.box(0.06, 2.2, 0.08, frm, -0.03, 0, 0, { parent: fr })
    k.box(0.06, 2.2, 0.08, frm, -ww + 0.03, 0, 0, { parent: fr })
    k.box(ww, 0.06, 0.08, frm, -ww / 2, 1.3, 0, { parent: fr })
    k.box(0.05, 2.2, 0.06, frm, -ww / 2, 0, 0, { parent: fr })
    k.box(ww + 0.12, 0.06, 0.2, frm, -ww / 2, -0.06, 0.08, { parent: fr })
    k.bake(fr)
  }
  // дверь к поездам — приоткрыта, за ней освещённый перрон
  const perron = k.glow('#ffffff', 1, perronTex('lit'))
  k.plane(PDOOR.x1 - PDOOR.x0 + 1.0, 3, perron, (PDOOR.x0 + PDOOR.x1) / 2, 1.5, HZB - HT - 0.9, {})
  const pleaf = k.group(PDOOR.x0 + 0.02, 0, HZB + 0.04, {})
  k.box(PDOOR.x1 - PDOOR.x0 - 0.06, PDOOR.h - 0.04, 0.06, leafM, (PDOOR.x1 - PDOOR.x0) / 2, 0, 0, { parent: pleaf })
  k.plane(PDOOR.x1 - PDOOR.x0 - 0.3, 1.1, glassM, (PDOOR.x1 - PDOOR.x0) / 2, 1.85, 0.035, { parent: pleaf })
  pleaf.rotation.y = -0.6

  // висячие лампы
  const lamps: Hall['lamps'] = []
  for (const [x, z] of [
    [-27.0, -2.9],
    [-20.4, -2.9],
  ]) {
    const lg = k.group(x, HH, z)
    const metal = k.mat('#2a2826', { rough: 0.5, metal: 0.5 })
    k.cyl(0.006, 0.006, 0.9, metal, 0, -0.9, 0, { parent: lg })
    k.lathe([[0.04, 0], [0.32, -0.16], [0.34, -0.2], [0.05, -0.04]], k.mat('#efeadc', { rough: 0.4, side: THREE.DoubleSide }), 0, -0.86, 0, { parent: lg })
    const flame = k.ball(0.06, k.glow('#fff0c8'), 0, -1.0, 0, { parent: lg, cast: false })
    const glow = halo('#ffcf7a', 0.9, 0.55, lg, [0, -1.0, 0])
    const light = point(k, [x, HH - 1.15, z], '#ffc77a', 16, 13, 1.35)
    lamps.push({ flame, glow, light })
  }
  // часы: стрелки
  const hand = (len: number, wdt: number) => {
    const pv = k.group(0, 0, 0.12, { parent: clock })
    k.box(wdt, len, 0.01, k.mat(INK, { rough: 0.6 }), 0, 0, 0, { parent: pv, cast: false })
    return pv
  }
  const minute = hand(0.24, 0.016)
  const hour = hand(0.16, 0.026)
  return { lamps, square, perron, minute, hour, booth, flag }
}

/** Буфет: стойка с самоваром, пивной бочкой, витриной; полки с бутылками; столик Прусиса. */
function buffet(k: Kit): { mugs: THREE.Object3D[]; bottle: THREE.Group } {
  const g = k.group()
  const wood = k.mat('#4a3020', { rough: 0.55 })
  const top = k.mat('#6a4a30', { rough: 0.35 })
  const W = BUF.x1 - BUF.x0
  const cx = (BUF.x0 + BUF.x1) / 2
  k.box(W, BUF.h - 0.06, BUF.d, k.tex(planks('#5a3a26', { dir: 'v', n: 12, worn: 0.4, key: 'st-buf' }), [1.2, 1], { rough: 0.6 }), cx, 0, BUF.z, { parent: g })
  k.box(W + 0.12, 0.06, BUF.d + 0.1, top, cx, BUF.h - 0.06, BUF.z, { parent: g })
  // полки на стене за стойкой
  for (const y of [1.55, 2.0, 2.45]) k.box(W - 0.1, 0.04, 0.26, wood, cx, y, HZB + 0.14, { parent: g })
  const bottles = ['#2a3a24', '#3a2a1a', '#1e2a22', '#5a3a1a']
  for (const y of [1.59, 2.04, 2.49])
    for (let x = BUF.x0 + 0.2; x < BUF.x1 - 0.1; x += 0.16 + k.rnd() * 0.06) {
      const m = k.mat(bottles[Math.floor(k.rnd() * bottles.length)], { rough: 0.15, metal: 0.2 })
      k.cyl(0.035, 0.035, 0.2, m, x, y, HZB + 0.14, { parent: g, seg: 8 })
      k.cyl(0.012, 0.03, 0.08, m, x, y + 0.2, HZB + 0.14, { parent: g, seg: 6 })
    }
  board(k, signTex('st-buffet', 2.0, 0.5, [{ text: 'БУФЕТ', size: 0.34, color: PAPER, ls: 0.34 }], { bg: '#3a2a1e', border: '#c9a24a', worn: 0.4 }), 1.7, 0.42, cx, 3.18, HZB + 0.03, { parent: g, frame: '#2a1e14' })
  board(k, beerTex(), 0.62, 0.46, BUF.x1 - 0.42, 2.98, HZB + 0.03, { parent: g, frame: '#2a1e14' })
  // самовар
  const brass = k.mat('#c9a24a', { rough: 0.25, metal: 0.85 })
  const sx = BUF.x0 + 0.7
  k.lathe([[0.001, 0], [0.12, 0], [0.09, 0.06], [0.16, 0.12], [0.19, 0.3], [0.17, 0.44], [0.08, 0.5], [0.06, 0.58], [0.001, 0.58]], brass, sx, BUF.h, BUF.z, { parent: g })
  k.cyl(0.03, 0.03, 0.16, brass, sx, BUF.h + 0.58, BUF.z, { parent: g })
  k.box(0.1, 0.03, 0.02, brass, sx, BUF.h + 0.16, BUF.z + 0.19, { parent: g })
  k.lathe([[0.001, 0], [0.05, 0], [0.065, 0.06], [0.05, 0.12], [0.001, 0.12]], k.mat('#efe6d6', { rough: 0.3 }), sx, BUF.h + 0.74, BUF.z, { parent: g })
  // пивная бочка с краном
  const bxx = BUF.x1 - 0.42
  k.lathe([[0.001, -0.2], [0.17, -0.2], [0.2, 0], [0.17, 0.2], [0.001, 0.2]], k.mat('#7a5232', { rough: 0.7 }), bxx, BUF.h + 0.2, BUF.z - 0.05, { parent: g, rz: 90 })
  for (const dx of [-0.13, 0, 0.13]) {
    const hoop = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.008, 5, 22), k.mat('#3a3430', { rough: 0.5, metal: 0.5 }))
    hoop.position.set(bxx + dx, BUF.h + 0.2, BUF.z - 0.05)
    hoop.rotation.y = Math.PI / 2
    g.add(hoop)
  }
  k.box(0.18, 0.04, 0.3, wood, bxx, BUF.h, BUF.z - 0.05, { parent: g })
  k.cyl(0.015, 0.015, 0.12, brass, bxx - 0.22, BUF.h + 0.14, BUF.z - 0.05, { parent: g, rz: 90 })
  // витрина с бутербродами
  const gc = k.group(BUF.x0 + 1.6, BUF.h, BUF.z, { parent: g })
  k.box(0.7, 0.03, 0.4, wood, 0, 0, 0, { parent: gc })
  for (let i = 0; i < 6; i++) {
    k.box(0.09, 0.02, 0.06, k.mat('#c8a46a', { rough: 1 }), -0.24 + (i % 3) * 0.24, 0.035, -0.08 + Math.floor(i / 3) * 0.16, { parent: gc })
    k.box(0.08, 0.015, 0.05, k.mat(i % 2 ? '#c87a6a' : '#e8d8b8', { rough: 0.8 }), -0.24 + (i % 3) * 0.24, 0.055, -0.08 + Math.floor(i / 3) * 0.16, { parent: gc })
  }
  // стаканы на стойке
  const glass = k.mat('#d8e2de', { rough: 0.05, metal: 0.1, transparent: true, opacity: 0.4 })
  for (let i = 0; i < 4; i++) k.cyl(0.032, 0.028, 0.1, glass, BUF.x0 + 2.3 + i * 0.09, BUF.h, BUF.z + 0.12, { parent: g })
  k.bake(g)

  // столик Прусиса: мраморная доска на чугунной ножке, два венских стула
  const t = k.group(TBL.x, 0, TBL.z)
  k.cyl(0.38, 0.38, 0.04, k.mat('#e4dfd4', { rough: 0.3 }), 0, 0.74, 0, { parent: t, seg: 26 })
  k.cyl(0.04, 0.05, 0.72, k.mat('#1e1c1a', { rough: 0.5, metal: 0.4 }), 0, 0.02, 0, { parent: t })
  k.cyl(0.24, 0.26, 0.04, k.mat('#1e1c1a', { rough: 0.5, metal: 0.4 }), 0, 0, 0, { parent: t, seg: 18 })
  const bent = k.mat('#3e2618', { rough: 0.45 })
  for (const [cx2, cz, ry] of [
    [-0.66, 0.08, -90],
    [0.66, -0.08, 90],
  ]) {
    const c = k.group(cx2, 0, cz, { parent: t, ry })
    k.cyl(0.2, 0.2, 0.03, bent, 0, 0.44, 0, { parent: c, seg: 20 })
    for (const a of [45, 135, 225, 315]) {
      const lx = Math.sin(a * D2R) * 0.15
      const lz = Math.cos(a * D2R) * 0.15
      k.tube([[lx, 0.44, lz], [lx * 1.15, 0.2, lz * 1.15], [lx * 1.3, 0, lz * 1.3]], 0.013, bent, { parent: c })
    }
    k.tube([[-0.15, 0.45, -0.12], [-0.17, 0.75, -0.17], [0, 0.92, -0.2], [0.17, 0.75, -0.17], [0.15, 0.45, -0.12]], 0.015, bent, { parent: c, seg: 30 })
  }
  // бутылки пива на столе
  for (const [x, z] of [
    [0.1, -0.16],
    [0.2, 0.1],
    [-0.14, 0.18],
  ])
    k.cyl(0.03, 0.03, 0.2, k.mat('#2a3a24', { rough: 0.15, metal: 0.2 }), x, 0.78, z, { parent: t, seg: 8 })
  k.bake(t)
  // кружки (в руках) и бутылка, из которой Прусис подливает
  const mugM = k.mat('#e8dcb0', { rough: 0.2, metal: 0.05, transparent: true, opacity: 0.75 })
  const beer = k.mat('#c88a2a', { rough: 0.3 })
  const mug = () => {
    const m = new THREE.Group()
    k.cyl(0.042, 0.04, 0.13, mugM, 0, 0, 0, { parent: m, seg: 10 })
    k.cyl(0.037, 0.035, 0.1, beer, 0, 0.005, 0, { parent: m, seg: 10 })
    k.cyl(0.041, 0.041, 0.02, k.mat('#f4efe2', { rough: 1 }), 0, 0.11, 0, { parent: m, seg: 10 })
    return m
  }
  const mugs = [mug(), mug()]
  const bottle = new THREE.Group()
  k.cyl(0.03, 0.03, 0.2, k.mat('#2a3a24', { rough: 0.15, metal: 0.2 }), 0, -0.2, 0, { parent: bottle, seg: 8 })
  k.cyl(0.012, 0.028, 0.08, k.mat('#2a3a24', { rough: 0.15, metal: 0.2 }), 0, 0.0, 0, { parent: bottle, seg: 6 })
  return { mugs, bottle }
}

// ───────────── B. перрон ─────────────

interface Perron {
  lamps: { glass: THREE.Mesh; glow: THREE.Sprite; light: THREE.PointLight | null }[]
  far: THREE.MeshBasicMaterial
  bell: THREE.Group
  signN: THREE.Object3D
  signStar: THREE.Object3D
  semGreen: THREE.Mesh
  kioskWin: THREE.Mesh
}

function perron(k: Kit): Perron {
  // земля, дальний задник
  k.plane(320, 220, k.texN(mud(), 30, 22, { rough: 1 }), 10, 0, -40, { rx: -90, receive: true })
  const far = k.glow('#ffffff', 1, farTex('lit'))
  k.plane(260, 18, far, 20, 4.5, -95, {})
  const g = k.group()
  // платформа: кирпичная стенка к путям, дощатый настил, белая кромка
  const brick = canvasTex('st-brick', 256, 128, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#6a4a3a'
    ctx.fillRect(0, 0, w, h)
    for (let y = 0; y < h; y += 16)
      for (let x = (y / 16) % 2 ? -16 : 0; x < w; x += 32) {
        const k2 = 0.8 + rnd() * 0.35
        ctx.fillStyle = `rgb(${Math.round(150 * k2)},${Math.round(84 * k2)},${Math.round(62 * k2)})`
        ctx.fillRect(x + 1, y + 1, 30, 14)
      }
    stains(ctx, w, h, rnd, 8, 0.3, 0.2)
  })
  const L = PX1 - PX0
  k.box(L, PY, PZ1 - PZ0, k.texN(planks('#8a7458', { dir: 'h', n: 10, worn: 0.8, key: 'st-perron' }), L / 3, 2, { rough: 0.95 }), (PX0 + PX1) / 2, 0, (PZ0 + PZ1) / 2, { parent: g })
  k.box(L, PY + 0.02, 0.1, k.texN(brick, L / 2, 0.4, { rough: 1 }), (PX0 + PX1) / 2, -0.02, PZ0 - 0.06, { parent: g })
  k.box(L, 0.04, 0.3, k.mat('#c8c2b0', { rough: 0.9 }), (PX0 + PX1) / 2, PY, PZ0 + 0.15, { parent: g })
  for (const x of [PX0, PX1]) k.box(0.2, PY, PZ1 - PZ0, k.texN(brick, 2, 0.4, { rough: 1 }), x, 0, (PZ0 + PZ1) / 2, { parent: g })
  k.bake(g)
  // пути
  track(k, -13, 130, TZ, RY)
  track(k, -13, 130, T2Z, RY)

  // будка «Кипяток» с колоколом
  const kg = k.group()
  const kw = KIOSK.x1 - KIOSK.x0
  const kd = KIOSK.z1 - KIOSK.z0
  const kwall = k.tex(plaster('#c9b48a', { worn: 0.6, key: 'st-kiosk' }), [2, 2.7], { rough: 0.95 })
  wall(k, kw, KIOSK.h, kwall, KIOSK.x0, PY, KIOSK.z1, [[0.4, 0, 0.9, 2.05], [2.1, 1.0, 1.2, 0.9]], { parent: kg, thick: 0.2 })
  k.box(0.2, KIOSK.h, kd - 0.2, kwall, KIOSK.x0 + 0.1, PY, (KIOSK.z0 + KIOSK.z1) / 2 - 0.1, { parent: kg })
  k.box(0.2, KIOSK.h, kd - 0.2, kwall, KIOSK.x1 - 0.1, PY, (KIOSK.z0 + KIOSK.z1) / 2 - 0.1, { parent: kg })
  k.box(kw, KIOSK.h, 0.2, kwall, (KIOSK.x0 + KIOSK.x1) / 2, PY, KIOSK.z0 + 0.1, { parent: kg })
  k.box(kw + 0.5, 0.14, kd + 0.6, k.texN(roofTin('#5a3a2e'), 3, 2, { rough: 0.7, metal: 0.25 }), (KIOSK.x0 + KIOSK.x1) / 2, PY + KIOSK.h, (KIOSK.z0 + KIOSK.z1) / 2 + 0.15, { parent: kg, rx: 4 })
  k.box(0.9, 2.05, 0.06, k.mat('#4a3a2a', { rough: 0.7 }), KIOSK.x0 + 0.85, PY, KIOSK.z1 - 0.16, { parent: kg })
  board(k, signTex('st-kipyatok', 2.4, 0.5, [{ text: 'КИПЯТОК', size: 0.36, color: RED, ls: 0.22 }], { bg: '#efe6d0', border: INK, worn: 0.5 }), 2.2, 0.46, (KIOSK.x0 + KIOSK.x1) / 2, PY + 2.48, KIOSK.z1 + 0.04, { parent: kg })
  // кран с кипятком и ведро под ним
  const brass = k.mat('#c9a24a', { rough: 0.3, metal: 0.85 })
  k.cyl(0.03, 0.03, 0.25, brass, KIOSK.x0 + 2.7, PY + 0.78, KIOSK.z1 + 0.02, { parent: kg, rx: 90 })
  k.cyl(0.02, 0.02, 0.12, brass, KIOSK.x0 + 2.7, PY + 0.66, KIOSK.z1 + 0.25, { parent: kg })
  k.cyl(0.14, 0.12, 0.28, k.mat('#6a6660', { rough: 0.4, metal: 0.6 }), KIOSK.x0 + 2.7, PY, KIOSK.z1 + 0.3, { parent: kg })
  k.bake(kg)
  // окно будки: внутри — медный куб для кипятка и пар
  const kioskTex = canvasTex('st-kiosk-in', 128, 96, (ctx, w, h) => {
    const gr = ctx.createRadialGradient(w * 0.5, h * 0.4, 4, w * 0.5, h * 0.5, w * 0.7)
    gr.addColorStop(0, '#ffe2a8')
    gr.addColorStop(1, '#a8682a')
    ctx.fillStyle = gr
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = 'rgba(60,30,12,0.85)'
    ctx.fillRect(30, 34, 46, 62)
    ctx.beginPath()
    ctx.ellipse(53, 34, 23, 8, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillRect(48, 12, 10, 22)
    ctx.beginPath()
    ctx.arc(98, 52, 9, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillRect(88, 62, 20, 34)
    ctx.fillStyle = 'rgba(255,248,230,0.5)'
    for (let i = 0; i < 5; i++) {
      ctx.beginPath()
      ctx.arc(54 + Math.sin(i) * 8, 10 - i * 2, 6 + i * 2, 0, Math.PI * 2)
      ctx.fill()
    }
  })
  const kioskWin = k.plane(1.16, 0.86, k.glow('#ffffff', 1, kioskTex), KIOSK.x0 + 2.7, PY + 1.45, KIOSK.z1 - 0.15, {})
  const kfr = k.mat('#e4dccb', { rough: 0.8 })
  k.box(0.05, 0.9, 0.06, kfr, KIOSK.x0 + 2.7, PY + 1.0, KIOSK.z1 - 0.1, {})
  k.box(1.2, 0.05, 0.06, kfr, KIOSK.x0 + 2.7, PY + 1.6, KIOSK.z1 - 0.1, {})
  // станционный колокол на кронштейне
  const bellArm = k.group(KIOSK.x1 + 0.08, PY + 2.25, KIOSK.z1 - 0.1)
  const iron = k.mat('#2a2826', { rough: 0.5, metal: 0.5 })
  k.box(0.6, 0.05, 0.05, iron, 0.3, 0, 0, { parent: bellArm })
  k.box(0.05, 0.4, 0.05, iron, 0.0, -0.3, 0, { parent: bellArm, rz: -45 })
  const bell = k.group(0.5, -0.02, 0, { parent: bellArm })
  k.lathe([[0.001, 0], [0.06, 0], [0.09, -0.05], [0.12, -0.18], [0.15, -0.24], [0.001, -0.22]], k.mat('#b8903a', { rough: 0.3, metal: 0.85 }), 0, 0, 0, { parent: bell })
  k.ball(0.025, iron, 0, -0.22, 0, { parent: bell })
  k.tube([[0, -0.2, 0.02], [0.04, -0.6, 0.06], [0.02, -1.0, 0.08]], 0.006, k.mat('#6a5a40', { rough: 1 }), { parent: bell, cast: false })

  // доска с именем станции на столбах
  const sg = k.group(SIGN.x, PY, SIGN.z)
  const post = k.mat('#2a2826', { rough: 0.6, metal: 0.3 })
  for (const dx of [-1.55, 1.55]) k.box(0.1, 3.3, 0.1, post, dx, 0, 0, { parent: sg })
  const signN = board(k, signTex('st-name-n', 3.4, 0.8, [{ text: 'СТАНЦИЯ  N', size: 0.48, color: INK, ls: 0.18, serif: true }], { bg: '#efe6d0', border: INK, worn: 0.4 }), 3.2, 0.76, 0, 2.86, 0.06, { parent: sg, frame: '#1c1915' })
  const signStar = board(k, signTex('st-name-star', 3.4, 0.8, [{ text: 'СТАРГОРОД', size: 0.46, color: INK, ls: 0.14, serif: true }], { bg: '#efe6d0', border: INK, worn: 0.4 }), 3.2, 0.76, 0, 2.86, 0.06, { parent: sg, frame: '#1c1915' })

  // фонари на чугунных столбах
  const lamps: Perron['lamps'] = []
  LAMPS_X.forEach((x, i) => {
    const lg = k.group(x, PY, LAMP_Z)
    k.cyl(0.07, 0.11, 3.0, post, 0, 0, 0, { parent: lg, seg: 10 })
    k.cyl(0.13, 0.15, 0.3, post, 0, 0, 0, { parent: lg, seg: 10 })
    k.box(0.5, 0.04, 0.04, post, 0.0, 2.95, 0, { parent: lg })
    k.cyl(0.02, 0.2, 0.18, post, 0, 3.4, 0, { parent: lg, seg: 6 })
    const glassM = k.glow('#ffe2a0', 0.95)
    const glass = k.cyl(0.13, 0.09, 0.36, glassM, 0, 3.04, 0, { parent: lg, seg: 6, cast: false })
    const glow = halo('#ffc870', 1.5, 0.5, lg, [0, 3.2, 0])
    const light = i < 3 ? point(k, [x, PY + 3.1, LAMP_Z], '#ffc070', 9, 12, 1.4) : null
    lamps.push({ glass, glow, light })
  })

  // мешки, тачка, ящик — на краю перрона
  const lug = k.group()
  const tw = k.mat('#4a3a2a', { rough: 0.9 })
  const cart = k.group(8.6, PY, 0.9, { parent: lug, ry: -8 })
  k.box(1.5, 0.08, 0.8, tw, 0, 0.42, 0, { parent: cart })
  for (const s of [-1, 1]) {
    const w = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.04, 6, 16), k.mat('#2a2622', { rough: 0.5 }))
    w.position.set(0.3, 0.24, s * 0.44)
    cart.add(w)
    k.box(0.05, 0.05, 0.05, tw, -0.7, 0, s * 0.35, { parent: cart })
    k.box(0.05, 0.42, 0.05, tw, -0.7, 0, s * 0.35, { parent: cart })
  }
  k.box(0.6, 0.04, 0.04, tw, -1.0, 0.7, 0, { parent: cart, rz: -20 })
  bundle(k, cart, -0.3, 0.46, 0.05, '#9a8460', 0.26)
  bundle(k, cart, 0.35, 0.46, -0.05, '#6a5a48', 0.22)
  k.box(0.6, 0.4, 0.45, k.mat('#7a5a38', { rough: 0.9 }), 0.1, 0.86, 0, { parent: cart, ry: 10 })
  for (const [x, z, c, r] of [
    [2.4, 1.1, '#9a8460', 0.3],
    [3.0, 1.3, '#8a7450', 0.26],
    [2.7, 0.6, '#a08a66', 0.28],
    [30.5, 1.2, '#9a8460', 0.28],
    [31.1, 1.0, '#6a4a3a', 0.2],
  ] as [number, number, string, number][])
    bundle(k, lug, x, PY, z, c, r)
  k.bake(lug)

  // водокачка, семафор, телеграфные столбы, деревья — за путями
  const wt = k.group(52, 0, -19)
  k.cyl(2.2, 2.4, 6, k.texN(brick, 6, 3, { rough: 1 }), 0, 0, 0, { parent: wt, seg: 18 })
  k.cyl(2.9, 2.7, 3.2, k.tex(planks('#6a5a46', { dir: 'v', n: 24, worn: 0.8, key: 'st-tank' }), [3, 3.2], { rough: 1 }), 0, 6, 0, { parent: wt, seg: 20 })
  k.cyl(0.2, 3.1, 1.6, k.texN(roofTin('#4a4844'), 4, 1, { rough: 0.7, metal: 0.3 }), 0, 9.2, 0, { parent: wt, seg: 20 })
  k.bake(wt)
  const sem = k.group(64, 0, -8.2)
  k.cyl(0.1, 0.14, 7.2, post, 0, 0, 0, { parent: sem })
  k.box(1.6, 0.22, 0.06, k.mat(RED, { rough: 0.6 }), 0.8, 6.4, 0.12, { parent: sem, rz: 40 })
  k.box(0.3, 0.6, 0.12, post, 0, 5.6, 0.14, { parent: sem })
  const semGreen = k.ball(0.09, k.glow('#7dffb0'), 0, 5.72, 0.22, { parent: sem, cast: false })
  halo('#7dffb0', 0.9, 0.5, sem, [0, 5.72, 0.3])
  for (const x of [-22, 10, 42, 74]) {
    const p = k.group(x, 0, -12.8)
    k.cyl(0.1, 0.14, 7.5, post, 0, 0, 0, { parent: p })
    k.box(1.4, 0.1, 0.1, post, 0, 6.9, 0, { parent: p })
    k.bake(p)
  }
  for (const [x, z, h, s] of [
    [-16, -22, 9, 3],
    [6, -26, 10, 5],
    [26, -24, 8.5, 7],
    [38, -30, 10, 9],
    [70, -20, 9, 11],
  ])
    tree(k, x, z, h, '#2a2420', s)
  return { lamps, far, bell, signN, signStar, semGreen, kioskWin }
}

// ───────────── состав ─────────────

interface Train {
  root: THREE.Group
  loco: Loco
  cars: Carriage[]
  routeMail: THREE.Object3D[]
  route7: THREE.Object3D[]
  puffs: THREE.Sprite[]
  steam: THREE.Sprite[]
}

function train(k: Kit): Train {
  const root = k.group(0, RY, TZ)
  const loco = locomotive(k, root)
  loco.root.position.x = LOCO_X
  const proto = carriage(k, { parent: root })
  const cars: Carriage[] = [proto]
  for (let i = 1; i < CARS_X.length; i++) {
    const c = proto.root.clone()
    root.add(c)
    // в копии ищем колёса и глубь по порядку (у копии та же структура)
    const wheels = proto.wheels.map((w) => ({ g: c.children[proto.root.children.indexOf(w.g)] as THREE.Group, r: w.r }))
    const glow = c.children[proto.root.children.indexOf(proto.glow)] as THREE.Mesh
    const dim = c.children[proto.root.children.indexOf(proto.dim)] as THREE.Mesh
    cars.push({ root: c, wheels, glow, dim })
  }
  cars.forEach((c, i) => (c.root.position.x = CARS_X[i]))
  const routeMail = cars.map((c, i) => routeBoard(k, c.root, 'mail', i === 1 ? 'ПОЧТОВЫЙ · N — СТАРГОРОД' : 'ПОЧТОВЫЙ'))
  const route7 = cars.map((c) => routeBoard(k, c.root, 'no7', 'УСКОРЕННЫЙ № 7 · N — СТАРГОРОД'))
  // дым из трубы и пар свистка
  const puffs = Array.from({ length: 9 }, () => k.puff('#4a4640', 1, 0, 0, 0, 0.4))
  const steam = Array.from({ length: 7 }, () => k.puff('#f4f2ec', 0.5, 0, 0, 0, 0))
  return { root, loco, cars, routeMail, route7, puffs, steam }
}

// ───────────── люди ─────────────

const STAND: Pose = { lean: 0, twist: 0, sit: false }
/** Мешок на спине: корпус согнут, руки держат лямки у плеч. */
const SACK_POSE: Pose = { bow: 30, head: [0, -16, 0], armL: [-8, 14, 30, 0], armR: [150, -12, 132, -20] }
const LANTERN_ARM = [22, 6, 30, 0] as [number, number, number, number]

interface Runner {
  d: Doll
  look: DollLook
  sack: THREE.Group
  bundle: THREE.Group | null
  lane: number
  x0: number
  x1: number
  speed: number
}

function people(k: Kit, H: { mugs: THREE.Object3D[]; bottle: THREE.Group }, T: Train, P: Perron): void {
  let clock = 0
  let ticked = false
  k.anim((t) => {
    clock = t
    ticked = true
  })
  const sOf = (L: DollLook) => L.h / 1.75

  // ── персонал зала ──
  const cashier = doll(k, CASHIER, HX1 + HT + 0.32, KASSA.z + 0.08, { ...STAND, turn: -90, bow: 10, head: [0, 14, 0], armL: ARMS.front, armR: [40, -10, 50, -20] })
  const barman = doll(k, BARMAN, BUF.x0 + 1.5, HZB + 0.45, { ...STAND, turn: 0, bow: 6, head: [0, 8, 0], armL: [44, -8, 70, -30], armR: [44, -8, 70, -30] })
  const towel = k.box(0.05, 0.22, 0.03, k.mat('#f2eee4', { rough: 1 }), 0, -0.25, 0.03, { parent: barman.armR.c, cast: false })
  void towel
  // на лавках — ждущие поезда
  const sitM = doll(k, PASS_MUZHIK, BENCH.x0 + 0.75, HZB + 0.52, { turn: 0, sit: true, seat: 0.46, bow: 10, head: [0, 14, 0], armL: ARMS.lap, armR: ARMS.lap })
  const sitB = doll(k, PASS_BABA, BENCH.x1 - 0.85, HZB + 0.52, { turn: 0, sit: true, seat: 0.46, bow: 8, head: [-18, 6, 0], armL: ARMS.lap, armR: ARMS.lap })
  tintDoll(sitM, '#c8bca8')
  seatLegs(sitM, 62)
  seatLegs(sitB, 62)
  bundle(k, k.root, BENCH.x1 - 0.3, 0.48, HZB + 0.48, '#7a5a48', 0.17)
  basket(k, k.root, 1, false).position.set(BENCH.x0 + 1.4, 0, HZB + 0.95)

  // ── Прусис и финагент за пивом ──
  const prusis = doll(k, PRUSIS, TBL.x - 0.66, TBL.z + 0.08, { turn: 82, sit: true, seat: 0.47, bow: 6, head: [8, 4, 0], armL: [30, -6, 70, -30], armR: [30, -6, 70, -30] })
  const fin = doll(k, FINAGENT, TBL.x + 0.66, TBL.z - 0.08, { turn: -96, sit: true, seat: 0.47, bow: 4, head: [-6, 2, 0], armL: ARMS.lap, armR: [40, -8, 80, -30] })
  for (const d of [prusis, fin]) seatLegs(d, 70)
  k.talker('prusis', prusis)
  const sP = sOf(PRUSIS)
  const sF = sOf(FINAGENT)
  const mugF = H.mugs[1]
  fin.armR.c.add(mugF)
  mugF.position.set(0, -0.11 * sF, 0.03 * sF)
  const mugP = H.mugs[0]
  prusis.armL.c.add(mugP)
  mugP.position.set(0, -0.11 * sP, 0.03 * sP)
  prusis.armR.c.add(H.bottle)
  H.bottle.position.set(0, -0.08 * sP, 0.03 * sP)
  const buffetOn = (on: boolean) => {
    for (const d of [prusis, fin]) d.root.visible = on
  }

  // ── толпа: в зале — очередь, на перроне — бегут с мешками или толпятся у подножек ──
  const CROWD: { look: DollLook; tint?: string; bundle?: string }[] = [
    { look: PASS_MUZHIK, bundle: '#6a5a48' },
    { look: PASS_BABA, bundle: '#8a6a4a' },
    { look: PASS_WORKER },
    { look: PASS_NEPMAN },
    { look: PASS_WOMAN, bundle: '#5a4a5a' },
    { look: PASS_LAD },
    { look: PASS_WORKER, tint: '#c4b8a4' },
    { look: PASS_BABA, tint: '#d4c6b0' },
  ]
  const LANES = [-2.3, -1.6, -0.9, -0.2, 0.5, -1.25, 0.15, -1.95]
  const runners: Runner[] = CROWD.map((c, i) => {
    const d = doll(k, c.look, 0, 0, { ...STAND })
    if (c.tint) tintDoll(d, c.tint)
    d.root.visible = false
    const s = sOf(c.look)
    const sk = sack(k, d.torso, s, i % 3 === 1 ? 0.9 : 1.1)
    const bd = c.bundle ? bundle(k, k.root, 0, 0, 0, c.bundle, 0.17) : null
    if (bd) bd.visible = false
    return { d, look: c.look, sack: sk, bundle: bd, lane: LANES[i], x0: 4 + (i % 3) * 1.5, x1: 33 - (i % 4) * 1.6, speed: 1.9 + (i % 4) * 0.25 }
  })
  const crowdCue = new Cue()
  const runLoop = async (r: Runner, id: number, i: number) => {
    const d = r.d
    d.set({ ...STAND, ...SACK_POSE })
    // начать с разных мест, в разные стороны
    let goRight = i % 2 === 0
    d.place(lerp(r.x0, r.x1, ((i * 0.37) % 1)), r.lane, goRight ? 90 : -90)
    d.root.position.y = PY
    await d.wait((i % 4) * 0.3)
    while (crowdCue.live(id)) {
      const tx = goRight ? r.x1 - (clock * 13 + i * 7) % 3 : r.x0 + (clock * 11 + i * 5) % 3
      await d.walkTo(tx, r.lane + Math.sin(clock + i) * 0.2, r.speed)
      if (!crowdCue.live(id)) return
      // у головы (хвоста) — оглядеться: где же свой вагон?
      await d.pose({ head: [goRight ? -40 : 40, -10, 0] }, 0.35)
      await d.wait(0.25 + (i % 3) * 0.2)
      if (!crowdCue.live(id)) return
      await d.pose({ head: [0, -16, 0] }, 0.25)
      goRight = !goRight
    }
  }
  /** Подножки, у которых толпятся при посадке: между первым и вторым вагоном, у третьего. */
  const DOORS = [CARS_X[0] + CAR_STEPS[0] + 0.6, C2 + CAR_STEPS[0]]
  const boardLoop = async (r: Runner, id: number, i: number) => {
    const d = r.d
    const door = DOORS[i % 2]
    const row = Math.floor(i / 2)
    const x = door + ((i * 0.61) % 1 - 0.5) * 1.6
    const z = PZ0 + 0.45 + row * 0.42
    d.place(x, z, turnTo(x, z, door, PZ0 - 0.3)).set({ ...STAND, ...SACK_POSE, bow: 24 })
    d.root.position.y = PY
    while (crowdCue.live(id)) {
      // толкаются, подаются вперёд и назад
      await d.pose({ lean: Math.sin(clock * 2 + i) * 5, head: [((i * 37) % 60) - 30, -12, 0] }, 0.5 + (i % 3) * 0.2)
      await d.wait(0.3)
    }
  }
  const crowdTo = (st: string, inTrain: boolean) => {
    const id = crowdCue.next()
    runners.forEach((r, i) => {
      const d = r.d
      const inQueue = st === 'queue' && i < FY_SLOT + 1
      const onPerron = (st === 'run' || st === 'board') && !inTrain
      d.root.visible = inQueue || onPerron
      r.sack.visible = onPerron
      if (r.bundle) r.bundle.visible = inQueue
      if (inQueue) {
        // очередь: от окошка назад; место отца Федора пропущено
        const slot = i < FY_SLOT ? i : i + 1
        const x = Q.x0 + slot * Q.dx
        d.place(x, Q.z + Math.sin(i * 2.3) * 0.08, 90).set({ ...STAND, bow: slot === 0 ? 18 : 3, head: [((i * 29) % 40) - 20, slot === 0 ? 10 : 4, 0], armL: ARMS.down, armR: slot === 0 ? [62, -10, 30, 0] : ARMS.down })
        d.root.position.y = 0
        if (r.bundle) r.bundle.position.set(x - 0.05, 0, Q.z + 0.34)
        d.sway = 0
        void (async () => {
          while (crowdCue.live(id)) {
            await d.wait(2.5 + ((i * 1.7) % 3))
            if (!crowdCue.live(id)) return
            await d.pose({ head: [((clock * 31 + i * 17) % 70) - 35, 4, 0] }, 0.8)
          }
        })()
      } else if (onPerron) {
        if (st === 'run') void runLoop(r, id, i)
        else void boardLoop(r, id, i)
      }
    })
  }

  // ── проводники: у подножек; когда поезд трогается — на подножках, с фонарями ──
  const conductors = T.cars.map((c, i) => {
    const d = doll(k, CONDUCTOR, 0, 0, { ...STAND }, { parent: c.root })
    if (i === 2) tintDoll(d, '#bab0a2')
    const lt = lantern(k, d.armR.c, sOf(CONDUCTOR))
    return { d, lt, car: c }
  })
  let condSt = ''
  const conductorsTo = (st: 'stand' | 'go' | '', ask: boolean) => {
    const key = st + ask
    if (key === condSt) return
    condSt = key
    conductors.forEach((c, i) => {
      const d = c.d
      d.root.visible = st !== ''
      const sx = CAR_STEPS[1] - 0.55
      if (st === 'stand') {
        // на перроне, у подножки (координаты — от середины вагона)
        d.place(sx, PZ0 - TZ + 0.35, i === 1 && ask ? -110 : 18 - i * 6)
        d.root.position.y = PY - RY
        d.set({ ...STAND, bow: i === 1 && ask ? -4 : 2, head: [i === 1 && ask ? 0 : -20, -4, 0], armL: i === 1 && ask ? [30, 14, 60, 0] : ARMS.back, armR: LANTERN_ARM })
      } else if (st === 'go') {
        // на нижней ступеньке, держась за поручень
        d.place(CAR_STEPS[1], CAR_HALF + 0.24, 20)
        d.root.position.y = CAR_FLOOR - 0.95
        d.set({ ...STAND, bow: -4, head: [-30, -6, 0], armL: [150, 10, 20, 0], armR: [60, -6, 30, 0] })
      }
    })
  }

  // ── дежурный по станции — в красной фуражке ──
  const master = doll(k, STATIONMASTER, 37.4, -2.6, { ...STAND, turn: -20, armL: ARMS.back, armR: ARMS.back })
  master.root.position.y = PY
  const mLt = lantern(k, master.armR.c, sOf(STATIONMASTER))
  let signalAt = -10

  // ── отец Федор: в штатском, «в коротеньком, чуть ниже колен пальто и с плетеной корзинкой» ──
  const sFy = sOf(FYODOR_COAT_SHORT)
  const fy = doll(k, FYODOR_COAT_SHORT, FY_Q.x, FY_Q.z, { ...STAND, turn: 90 })
  const fyBasket = basket(k, fy.armR.c, sFy)
  fy.root.visible = false
  // он же — у окна вагона, корзинка на коленях
  const fyIn = doll(k, FYODOR_COAT_SHORT, FY_WIN - 0.3, CAR_HALF - 0.62, { turn: 90, sit: true, seat: 0.46, bow: 4, head: [-62, 2, 0], armL: ARMS.lap, armR: ARMS.lap }, { parent: T.cars[1].root })
  fyIn.root.position.y = CAR_FLOOR
  seatLegs(fyIn, 70)
  const lapBasket = basket(k, fyIn.torso, sFy, false)
  lapBasket.position.set(0, -0.02 * sFy, 0.26 * sFy)
  lapBasket.scale.setScalar(0.8)
  fyIn.root.visible = false
  k.talker('fyodor', fy)
  k.talker('fyodor', fyIn)
  const fyCue = new Cue()
  let fySt = ''
  const fyRun = async (id: number) => {
    // «Отец Федор ошеломленно бегал со всеми»
    let goRight = true
    fy.place(14, -2.95, 90).set({ ...STAND, bow: 10, head: [0, -4, 0], armL: [20, 10, 30, 0], armR: ARMS.down })
    fy.root.position.y = PY
    while (fyCue.live(id)) {
      await fy.walkTo(goRight ? 30 + Math.sin(clock) * 2 : 6 + Math.sin(clock * 1.3) * 2, -2.95, 2.2)
      if (!fyCue.live(id)) return
      await fy.pose({ head: [goRight ? -50 : 50, 0, 0] }, 0.3)
      await fy.pose({ head: [goRight ? 40 : -40, 0, 0] }, 0.4)
      await fy.wait(0.2)
      goRight = !goRight
    }
  }
  const fyTo = (st: string) => {
    if (st === fySt) return
    fySt = st
    const id = fyCue.next()
    fy.root.visible = st === 'queue' || st === 'run' || st === 'ask'
    fyIn.root.visible = st === 'in'
    fy.sway = 0
    if (st === 'queue') {
      // стоит в очереди и боязливо оглядывается на входные двери
      fy.place(FY_Q.x, FY_Q.z, 90).set({ ...STAND, bow: 4, head: [-60, 2, 0], armL: [16, -10, 62, -34], armR: ARMS.down })
      fy.root.position.y = 0
    } else if (st === 'run') {
      void fyRun(id)
    } else if (st === 'ask') {
      // «говорил с проводниками искательным голосом»
      const x = C2 + CAR_STEPS[1] - 1.45
      fy.place(x, PZ0 + 0.62, 70).set({ ...STAND, bow: 16, head: [8, 6, 0], armL: [28, -14, 112, -66], armR: ARMS.down })
      fy.root.position.y = PY
    }
  }

  // ── Ипполит Матвеевич: «сел в ускоренный № 7» ──
  const ipp = doll(k, IPPOLIT_DYED_COAT, 12, -1.2, { ...STAND, turn: 90 })
  ipp.root.position.y = PY
  ipp.root.visible = false
  const ippIn = doll(k, IPPOLIT_DYED_COAT, IPP_WIN - 0.3, CAR_HALF - 0.62, { turn: 90, sit: true, seat: 0.46, bow: 2, head: [-58, 0, 0], armL: ARMS.lap, armR: ARMS.lap }, { parent: T.cars[1].root })
  ippIn.root.position.y = CAR_FLOOR
  seatLegs(ippIn, 70)
  ippIn.root.visible = false
  k.talker('ipp', ipp)
  k.talker('ipp', ippIn)
  const ippCue = new Cue()
  let ippSt = ''
  let ippDone = -1
  const ippBoard = async (id: number) => {
    const sx = STEP_R
    ipp.place(sx - 5, -1.2, 90).set({ ...STAND, bow: 2, head: [0, -2, 0], armL: ARMS.down, armR: ARMS.down })
    ipp.root.position.y = PY
    await ipp.walkTo(sx - 0.4, PZ0 + 0.4, 1.0)
    if (!ippCue.live(id)) return
    await ipp.pose({ turn: 180, armR: [130, -6, 30, 0] }, 0.5)
    // по ступенькам вверх — к двери площадки
    const y0 = PY
    const z0 = ipp.root.position.z
    const t0 = clock
    await new Promise<void>((done) => {
      const step = () => {
        if (!ippCue.live(id)) return done()
        const p = clamp01((clock - t0) / 1.8)
        ipp.root.position.y = y0 + (RY + CAR_FLOOR - y0) * smooth(0, 1, p)
        ipp.root.position.z = lerp(z0, TZ + CAR_HALF - 0.1, smooth(0, 1, p))
        ipp.root.position.x = lerp(sx - 0.4, sx + 0.1, p)
        if (p >= 1) return done()
        void ipp.wait(0.03).then(step)
      }
      step()
    })
    if (!ippCue.live(id)) return
    ipp.root.visible = false
    ippIn.root.visible = true
    ippDone = clock
  }
  const ippTo = (st: string) => {
    if (st === ippSt) return
    ippSt = st
    const id = ippCue.next()
    ipp.root.visible = st === 'board'
    ippIn.root.visible = st === 'in'
    ippDone = st === 'in' ? clock : -1
    if (st === 'board') void ippBoard(id)
  }

  // ── носильщики: «подскакивают… и услужливо подхватывают багаж» ──
  const citizen = doll(k, CITIZEN, -9, 0.4, { ...STAND, turn: 90 })
  const sC = sOf(CITIZEN)
  const bagL = suitcaseInHand(k, citizen.armL.c, sC, '#5a3e2a')
  const bagR = suitcaseInHand(k, citizen.armR.c, sC, '#6a5a3a')
  const porters = [PORTER, PORTER2].map((L) => {
    const d = doll(k, L, 0, 0, { ...STAND })
    const s = sOf(L)
    // белый передник до колен и никелированная бляха на сердце
    k.plane(0.3 * s, 0.66 * s, k.mat('#f2efe6', { rough: 0.9, side: THREE.DoubleSide }), 0, -0.3 * s, 0.17 * s, { parent: d.pelvis })
    const badge = k.cyl(0.03 * s, 0.03 * s, 0.008, k.mat('#dcdcd8', { rough: 0.15, metal: 0.95 }), 0.06 * s, 0.31 * s, 0.155 * s, { parent: d.torso, rx: 90, cast: false })
    void badge
    const bag = suitcaseInHand(k, d.armR.c, s, L === PORTER ? '#5a3e2a' : '#6a5a3a')
    bag.visible = false
    return { d, bag }
  })
  const portersCue = new Cue()
  let portersOn = false
  const portersTo = (on: boolean) => {
    if (on === portersOn) return
    portersOn = on
    const id = portersCue.next()
    citizen.root.visible = on
    for (const p of porters) p.d.root.visible = on
    if (!on) return
    for (const d of [citizen, ...porters.map((p) => p.d)]) d.root.position.y = PY
    bagL.visible = bagR.visible = true
    for (const p of porters) p.bag.visible = false
    citizen.place(-9, 0.5, 90).set({ ...STAND, bow: 4, armL: [10, 12, 14, 0], armR: [10, 12, 14, 0] })
    porters[0].d.place(5, -1.4, -100).set({ ...STAND, bow: 10, armL: ARMS.down, armR: ARMS.down })
    porters[1].d.place(3.6, 1.1, -80).set({ ...STAND, bow: 10, armL: ARMS.down, armR: ARMS.down })
    void (async () => {
      const loop = async () => {
        citizen.place(-9, 0.5, 90)
        bagL.visible = bagR.visible = true
        for (const p of porters) p.bag.visible = false
        porters[0].d.place(5, -1.4, -100)
        porters[1].d.place(3.6, 1.1, -80)
        const walk = citizen.walkTo(-1.4, 0.4, 0.8)
        await citizen.wait(1.6)
        if (!portersCue.live(id)) return false
        // подскакивают
        void porters[0].d.walkTo(-0.6, -0.2, 2.4)
        await porters[1].d.walkTo(-0.7, 1.0, 2.4)
        await walk
        if (!portersCue.live(id)) return false
        await porters[0].d.pose({ turn: -110, bow: 28, armR: [60, -6, 20, 0] }, 0.35)
        porters[0].bag.visible = true
        bagR.visible = false
        await porters[1].d.pose({ turn: -70, bow: 28, armR: [60, -6, 20, 0] }, 0.35)
        porters[1].bag.visible = true
        bagL.visible = false
        await citizen.pose({ armL: [40, 20, 60, 0], armR: [40, -20, 60, 0], head: [0, -6, 0] }, 0.4)
        void porters[0].d.pose({ bow: 6, armR: ARMS.down }, 0.4)
        void porters[1].d.pose({ bow: 6, armR: ARMS.down }, 0.4)
        await citizen.wait(0.6)
        if (!portersCue.live(id)) return false
        // и уводят его на перрон: «гражданин уже не принадлежит самому себе»
        void porters[0].d.walkTo(6, -0.6, 1.1)
        void porters[1].d.walkTo(6.4, 0.9, 1.1)
        await citizen.walkTo(5.2, 0.2, 1.0)
        await citizen.wait(1.4)
        return portersCue.live(id)
      }
      while (await loop()) {
        /* снова */
      }
    })()
  }

  // ── пассажир, грузополучатель, безбилетный забулдыга и перронный контролёр ──
  const tPass = doll(k, PASS_NEPMAN, 5.2, 0.6, { ...STAND, turn: 70 })
  const tPassBag = suitcaseInHand(k, tPass.armR.c, sOf(PASS_NEPMAN), '#4a3a2a')
  void tPassBag
  const tCons = doll(k, PASS_WORKER, 9.8, 0.0, { ...STAND, turn: -40, bow: 14, head: [0, 20, 0], armL: [50, -10, 60, -20], armR: [40, -16, 70, -30] })
  tintDoll(tCons, '#d0c4ae')
  const waybill = k.plane(0.16, 0.22, k.mat('#efe6d0', { rough: 1, side: THREE.DoubleSide }), 0, -0.1, 0.05, { parent: tCons.armL.c, rx: -40, cast: false })
  void waybill
  const drunk = doll(k, DRUNK, 13.0, 0.4, { ...STAND, turn: -20, lean: 6, head: [0, 6, 12], armL: [30, 30, 20, 0], armR: [70, -10, 60, -20] })
  drunk.sway = 2.4
  const flask = k.cyl(0.03, 0.03, 0.2, k.mat('#2a3a24', { rough: 0.15, metal: 0.2 }), 0, -0.24, 0.02, { parent: drunk.armR.c, cast: false })
  void flask
  const ctrl = doll(k, CONTROLLER, 14.3, -0.2, { ...STAND, turn: -70, bow: 4, armL: ARMS.back, armR: [80, -6, 10, 0] })
  const types = [tPass, tCons, drunk, ctrl]
  for (const d of types) d.root.position.y = PY
  const typesTo = (on: boolean) => {
    for (const d of types) d.root.visible = on
  }

  // ── флаги ──
  let trainSt = ''
  let trainT0 = -1
  let crowdKey = '-'
  k.flagHooks.push((f) => {
    buffetOn(f.buffet === '1')
    const tr = ['stand', 'go'].includes(f.train) ? f.train : ''
    if (tr !== trainSt) {
      trainSt = tr
      trainT0 = tr === 'go' ? (ticked ? clock : 0) : -1
    }
    T.root.visible = tr !== ''
    const route = f.route === '7' ? '7' : f.route === 'mail' ? 'mail' : ''
    for (const b of T.routeMail) b.visible = route === 'mail'
    for (const b of T.route7) b.visible = route === '7'
    P.signN.visible = f.sign !== 'star'
    P.signStar.visible = f.sign === 'star'
    const fySt2 = ['queue', 'run', 'ask', 'in'].includes(f.fyodor) ? f.fyodor : ''
    fyTo(fySt2)
    ippTo(['board', 'in'].includes(f.ipp) ? f.ipp : '')
    const cr = ['queue', 'run', 'board'].includes(f.crowd) ? f.crowd : ''
    const ck = cr + '|' + (tr === 'go')
    if (ck !== crowdKey) {
      crowdKey = ck
      crowdTo(cr, tr === 'go')
    }
    conductorsTo(tr as 'stand' | 'go' | '', fySt2 === 'ask')
    portersTo(f.porters === '1')
    typesTo(f.types === '1')
  })

  // ── живая игра ──
  const tmp = new THREE.Vector3()
  k.anim((t) => {
    // кассир: перебирает билеты
    cashier.v.armR2 = 50 + Math.sin(t * 2.2) * 14
    cashier.v.headY = Math.sin(t * 0.4) * 10
    // буфетчик трёт стакан
    barman.v.armR0 = 44 + Math.sin(t * 6) * 6
    barman.v.armR1 = -8 + Math.sin(t * 3) * 10
    // Прусис подливает финагенту, тот пьёт
    if (prusis.root.visible) {
      const q = (t * 0.18) % 1
      const pour = smooth(0.05, 0.15, q) * (1 - smooth(0.3, 0.4, q))
      prusis.v.armR0 = 30 + pour * 38
      prusis.v.armR2 = 70 - pour * 30
      prusis.v.armR3 = -30 + pour * 40
      H.bottle.rotation.z = pour * 1.6
      if (q > 0.42 && q < 0.6) prusis.say(0.5)
      const drink = smooth(0.55, 0.65, q) * (1 - smooth(0.8, 0.9, q))
      fin.v.armR0 = 40 + drink * 46
      fin.v.armR2 = 80 + drink * 50
      fin.v.headX = 2 - drink * 22
      const sip = smooth(0.15, 0.22, (q + 0.5) % 1) * (1 - smooth(0.3, 0.38, (q + 0.5) % 1))
      prusis.v.armL0 = 30 + sip * 50
      prusis.v.armL2 = 70 + sip * 48
    }
    // отец Федор
    if (fy.root.visible) {
      if (fySt === 'queue') {
        // «боязливо поглядывал на входные двери» (через правое плечо) — и на свои полосатые брюки
        const look = Math.sin(t * 0.55)
        fy.v.headY = look > 0 ? -72 * smooth(0, 0.3, look) : 4
        fy.v.headX = look > 0 ? 2 : 26 * smooth(0, 0.4, -look)
        fy.v.bow = 4 + (look < 0 ? 9 * smooth(0, 0.4, -look) : 0)
        fy.v.twist = look > 0 ? -14 * smooth(0, 0.3, look) : 0
      } else if (fySt === 'ask') {
        fy.v.bow = 16 + Math.sin(t * 2.6) * 6
        if (Math.sin(t * 1.4) > -0.2) fy.say(0.4)
      }
      hangPlumb(fyBasket)
    }
    if (fyIn.root.visible) {
      // «вернулся к обычному спокойствию и даже повеселел»
      fyIn.v.headY = -62 + Math.sin(t * 0.4) * 22
      fyIn.v.bow = 4 + Math.max(0, Math.sin(t * 1.1)) * 3
    }
    if (ippIn.root.visible) ippIn.v.headY = -58 + Math.sin(t * 0.33) * 14
    // проводники с фонарями; у второго вагона — отказывает и машет рукой
    for (const c of conductors) {
      if (!c.d.root.visible) continue
      hangPlumb(c.lt.g)
    }
    if (condSt === 'standtrue') {
      const d = conductors[1].d
      d.v.armL0 = 30 + Math.sin(t * 3.2) * 18
      d.v.headY = Math.sin(t * 2.4) * 16
      if (Math.sin(t * 1.1) > 0.3) d.say(0.4)
    }
    hangPlumb(mLt.g)
    // дежурный: при свистке поднимает фонарь
    const sg = t - signalAt
    const up = smooth(0, 0.4, sg) * (1 - smooth(2.6, 3.2, sg))
    master.v.armR0 = lerp(22, 150, up)
    master.v.armR1 = lerp(6, 10, up)
    master.v.headY = -20 + up * -20
    // забулдыга шатается, контролёр отчитывает
    if (drunk.root.visible) {
      drunk.v.armR0 = 70 + Math.sin(t * 1.3) * 30
      ctrl.v.armR0 = 80 + Math.sin(t * 3) * 10
      if (Math.sin(t * 1.2) > 0) ctrl.say(0.4)
      tCons.v.headX = 20 + Math.sin(t * 0.7) * 6
      tPass.v.headY = Math.sin(t * 0.5) * 30
    }
    // поезд
    let dx = 0
    if (trainSt === 'go') {
      // если садится Ипполит Матвеевич — поезд ждёт, пока он поднимется в вагон
      const wait = ippSt === 'board' ? (ippDone > 0 ? ippDone + 1.2 : Infinity) : trainT0 + 1.6
      const e = Math.max(0, t - wait)
      dx = 0.5 * 0.42 * e * e
      if (dx > 140) dx = 140
    }
    T.root.position.x = dx
    rollLoco(T.loco, dx)
    for (const c of T.cars) rollCar(c, dx)
    // дым: на ходу гуще и прижат назад
    const L = T.loco
    const moving = trainSt === 'go' && dx > 0.01
    L.root.updateWorldMatrix(true, false)
    tmp.set(...L.stack)
    L.root.localToWorld(tmp)
    T.puffs.forEach((p, i) => {
      const q = (t * (moving ? 0.6 : 0.22) + i / T.puffs.length) % 1
      p.position.set(tmp.x - q * (moving ? 6 : 1.2) + Math.sin(t * 0.7 + i) * 0.2, tmp.y + q * (moving ? 2.2 : 3.4), tmp.z - q * 0.6)
      p.scale.setScalar(0.6 + q * (moving ? 3 : 2.2))
      p.material.opacity = (moving ? 0.5 : 0.32) * (1 - q) * smooth(0, 0.08, q)
    })
  })

  // свисток: «Паровоз закричал полным голосом»
  const wpos = new THREE.Vector3()
  k.fx('whistle', 2.6, (p) => {
    if (p < 0.02) signalAt = clock
    T.loco.root.updateWorldMatrix(true, false)
    wpos.set(...T.loco.whistle)
    T.loco.root.localToWorld(wpos)
    T.steam.forEach((s, i) => {
      const q = clamp01(p * 1.4 - i * 0.06)
      s.visible = q > 0 && q < 1 && p < 1
      s.position.set(wpos.x - q * 1.2, wpos.y + q * 2.4 + i * 0.05, wpos.z)
      s.scale.setScalar(0.3 + q * 1.8)
      s.material.opacity = 0.85 * (1 - q)
    })
  })
  // колокол: третий звонок
  k.fx('bell', 2.0, (p) => {
    P.bell.rotation.z = Math.sin(p * Math.PI * 9) * 0.6 * (1 - p)
  })
}

// ───────────── время суток ─────────────

const times: Record<string, TimePreset> = {
  // «За час до прихода вечернего почтового поезда»: синие сумерки, тёплая полоса над полями, горят фонари
  evening: {
    sky: ['#0b1424', '#1f3350', '#7a5e54'],
    sun: { dir: [-0.62, 0.3, 0.72], color: '#d8b8b0', power: 1.9 },
    hemi: { sky: '#7484a4', ground: '#3a3028', power: 1.55 },
    fog: { color: '#2a2c34', density: 0.008 },
    exposure: 1.6,
    sat: 0.46,
    stars: 0.3,
    lit: true,
    vignette: 0.6,
  },
  night: {
    sky: ['#03070c', '#0a1219', '#17232e'],
    sun: { dir: [0.45, 0.55, 0.7], color: '#9fb6cc', power: 1.1 },
    hemi: { sky: '#3c526a', ground: '#0c1014', power: 1.0 },
    fog: { color: '#0b1218', density: 0.008 },
    exposure: 1.6,
    sat: 0.32,
    disc: { pos: [-70, 52, -230], r: 6, color: '#dfe9f0', glow: 0.4 },
    stars: 0.85,
    lit: true,
    ink: '#04070a',
    paper: '#d4dce0',
    vignette: 0.7,
  },
  morning: {
    sky: ['#8796a0', '#c3c7c1', '#e4dac4'],
    sun: { dir: [0.72, 0.3, 0.62], color: '#f3e2c6', power: 2.3 },
    hemi: { sky: '#b9c6cf', ground: '#5a5048', power: 1.1 },
    fog: { color: '#c7cbc7', density: 0.012 },
    exposure: 1.25,
    sat: 0.3,
    disc: { pos: [160, 26, -230], r: 7, color: '#fff3dc', glow: 0.5 },
    clouds: { color: '#f4efe6', opacity: 0.4 },
    vignette: 0.42,
  },
  // отъезд Ипполита Матвеевича: после обеда, ровный дневной свет
  day: {
    sky: ['#9aaab2', '#cdd0c4', '#ebe3cc'],
    sun: { dir: [-0.5, 0.68, 0.53], color: '#fff2d8', power: 2.9 },
    hemi: { sky: '#dfe4e2', ground: '#7d6c56', power: 1.3 },
    fog: { color: '#d9d3c1', density: 0.007 },
    exposure: 1.24,
    sat: 0.44,
    clouds: { color: '#fffaf0', opacity: 0.5 },
    vignette: 0.36,
  },
}

export const station3d: Scene3D = {
  id: 'station',
  title: 'Вокзал',
  fov: 30,
  shadow: { center: [12, 1, -2.5], size: 46 },
  cast: [FYODOR_COAT_SHORT, IPPOLIT_DYED_COAT, PRUSIS, FINAGENT, CASHIER, BARMAN, PASS_MUZHIK, PASS_BABA, PASS_WORKER, PASS_NEPMAN, PASS_WOMAN, PASS_LAD, CONDUCTOR, STATIONMASTER, CITIZEN, PORTER, PORTER2, DRUNK, CONTROLLER],
  defaultTime: 'evening',
  times,
  build(k) {
    const H = hall(k)
    const bf = buffet(k)
    const P = perron(k)
    const T = train(k)
    people(k, bf, T, P)
    // (разработка) ?hotdbg — красные бусины на местах меток
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(station3d.hotspots)) k.ball(0.03, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
    // мягкая подсветка спереди — в зале и на перроне
    const hallFill = point(k, [-24, 2.8, 2.2], '#ffd2a0', 3.2, 16, 1.1)
    const bounces = [-27.5, -20.5].map((x) => point(k, [x, 3.9, -1.2], '#ffc890', 3.4, 13, 1.0))
    const perFill = point(k, [20, 3.2, 6], '#c8d0e0', 1.2, 30, 1.0)
    let lit = true
    k.timed.push((time, isLit) => {
      lit = isLit
      for (const L of H.lamps) L.flame.visible = L.glow.visible = L.light.visible = lit
      H.booth.intensity = lit ? 1.4 : 0.6
      hallFill.intensity = lit ? 3.2 : 3.6
      for (const b of bounces) b.intensity = lit ? 3.4 : 1.2
      hallFill.color.set(lit ? '#ffd2a0' : '#f4ecdc')
      perFill.intensity = lit ? 1.2 : 0.4
      for (const L of P.lamps) {
        L.glow.visible = lit
        ;(L.glass.material as THREE.MeshBasicMaterial).color.set(lit ? '#ffe2a0' : '#8a8478')
        if (L.light) L.light.visible = lit
      }
      P.kioskWin.visible = lit
      const kind = lit ? 'lit' : 'day'
      H.square.map = squareTex(kind)
      H.square.needsUpdate = true
      H.perron.map = perronTex(kind)
      H.perron.needsUpdate = true
      P.far.map = farTex(kind)
      P.far.needsUpdate = true
      for (const c of T.cars) {
        c.glow.visible = lit
        c.dim.visible = !lit
      }
      for (const m of T.loco.lamps) m.visible = lit
      T.loco.fire.visible = lit
      P.semGreen.visible = time !== 'day'
      // стрелки часов: вечером — без двадцати девять, днём — четверть пятого
      const hrs = time === 'evening' ? 20.67 : time === 'night' ? 23.2 : time === 'morning' ? 6.1 : 16.25
      H.minute.rotation.z = -((hrs % 1) * Math.PI * 2)
      H.hour.rotation.z = -(((hrs % 12) / 12) * Math.PI * 2)
    })
    // флаг на крыше вокзала
    const fp = H.flag.geometry.attributes.position as THREE.BufferAttribute
    const fx0 = Float32Array.from(fp.array as Float32Array)
    k.anim((t) => {
      for (let i = 0; i < fp.count; i++) {
        const x = fx0[i * 3]
        fp.setZ(i, Math.sin(x * 5 - t * 4.2) * 0.08 * x)
        fp.setY(i, fx0[i * 3 + 1] - Math.sin(x * 3 - t * 3) * 0.02 * x)
      }
      fp.needsUpdate = true
    })
    k.anim((t) => {
      const n = 0.5 * Math.sin(t * 11.3) + 0.3 * Math.sin(t * 23.1 + 1.3) + 0.2 * Math.sin(t * 4.7)
      if (lit) {
        for (const L of H.lamps) L.light.intensity = 16 * (1 + n * 0.03)
        P.lamps.forEach((L, i) => {
          if (L.light) L.light.intensity = 9 * (1 + 0.04 * Math.sin(t * 9 + i * 2))
        })
      }
    })
  },
  views: {
    // A. зал
    wide: { at: [-24.0, 2.0, -2.4], w: 14.4, h: 9 },
    hall: { at: [-24.0, 2.0, -2.4], w: 14.4, h: 9 },
    queue: { at: [-19.7, 1.25, -2.8], w: 5.8, h: 4.4 },
    fyodor: { at: [FY_Q.x - 0.1, 1.38, FY_Q.z], w: 1.7, h: 1.9, yaw: -24, pitch: 2 },
    door: { at: [HX0 + 0.1, 1.85, (ENTR.z0 + ENTR.z1) / 2], w: 4.0, h: 4.2, yaw: 52 },
    buffet: { at: [-28.2, 1.35, -4.2], w: 5.2, h: 4.2 },
    prusis: { at: [TBL.x, 1.15, TBL.z], w: 2.8, h: 2.4 },
    kassa: { at: [HX1 - 0.1, 1.5, KASSA.z], w: 2.4, h: 2.4, yaw: -38 },
    trousers: { at: [FY_Q.x, 0.5, FY_Q.z], w: 1.5, h: 1.4 },
    basket: { at: [FY_Q.x, 0.55, FY_Q.z + 0.25], w: 1.3, h: 1.2 },
    timetable: { at: [-25.5, 2.6, HZB], w: 2.2, h: 2.6, pitch: 0 },
    slogan: { at: [-24.0, 3.3, HZB], w: 10.6, h: 6.0, pitch: -2 },
    // B. перрон и состав
    perron: { at: [17, 2.0, -1.6], w: 18, h: 12 },
    crowd: { at: [17, 1.5, -1.2], w: 10, h: 8 },
    sacks: { at: [18, 1.2, -1.0], w: 8, h: 6.5 },
    vagon: { at: [STEP_R - 1.0, 1.6, -3.0], w: 4.8, h: 4.2 },
    window: { at: [C2 + FY_WIN, 2.75, TZ + CAR_HALF], w: 2.2, h: 2.0 },
    ippwin: { at: [C2 + IPP_WIN, 2.75, TZ + CAR_HALF], w: 2.2, h: 2.0 },
    loco: { at: [LOCO_X - 3, 2.6, -4.2], w: 14, h: 10 },
    train: { at: [30, 2.6, -3.5], w: 26, h: 16 },
    porters: { at: [-0.6, 1.4, 0], w: 7.5, h: 6.2 },
    types: { at: [9.6, 1.4, -0.4], w: 10, h: 8 },
    sign: { at: [SIGN.x, 2.9, SIGN.z], w: 4.4, h: 3.6 },
    kiosk: { at: [-6.6, 1.9, -0.8], w: 6, h: 5 },
  },
  hotspots: {
    door: [HX0 + 0.1, 1.75, (ENTR.z0 + ENTR.z1) / 2],
    buffet: [TBL.x, 1.05, TBL.z],
    trousers: [FY_Q.x, 0.4, FY_Q.z + 0.14],
    basket: [FY_Q.x + 0.05, 0.42, FY_Q.z + 0.3],
    kassa: [HX1 - 0.12, 1.45, KASSA.z],
    timetable: [-25.5, 2.2, HZB + 0.05],
    sacks: [17.5, 1.3, -0.8],
    loco: [LOCO_X - 1, 2.8, TZ + 1.4],
    sign: [SIGN.x, 2.5, SIGN.z + 0.08],
    porters: [-1.0, 1.6, 0.2],
  },
}
