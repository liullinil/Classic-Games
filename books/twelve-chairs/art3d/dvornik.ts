// Дворницкая Тихона — в объёме (глава V; дальше — VI, VII, XI). Подвал под особняком (sobes.ts): «Кстати, первый
// стул над нашей головой» (гл. VII). Кукольный домик в разрезе: передней стены нет, зритель смотрит из +Z в −Z.
// Сводчатый беленый потолок, толстые стены в побелке с проступившим кирпичом, «теплая до вонючести».
//
// В задней стене (она выходит во двор) — низкая дверь над тремя ступеньками: «над дверью задергался ржавый звонок»,
// «На верхней ступеньке стоял Ипполит Матвеевич» — за дверью приямок с лесенкой наверх, во двор; правее двери —
// два окошка на уровне земли двора. Вдоль левой стены — скамейка («растянулся на скамейке»; Ипполит Матвеевич «сел
// на лавку») и перед ней «шаткий столик» с керосиновой лампой; над столом — «ходики» с «медной цилиндрической гирей»
// (гл. VI: Тихон бьётся о неё картузом). У задней стены — «железная печка» (гл. VI: Остап, «обращаясь к железной
// печке», кричит «Лед тронулся»). Вдоль правой — одна кровать (гл. VI: ночуют вдвоём, одеяла не хватает), у неё
// умывальник с зеркальцем и полотенцем (гл. VII). Валенки, метла, ведро, армяк на гвозде, божница с лампадкой.
// Над сводом — перекрытие особняка, за стенами — земля (разрез). Снаружи за задней стеной — двор: приямок, навес,
// стена дома (вид out — со двора, камера сзади).
//
// Время: evening (по умолчанию: лампа и печка), night, morning (свет из окошек), day.
// Флаги (глава V):
//   ostap  = lie | up | push | aside | lock | talk | boots | pace | stand
//            лежит на скамейке / вскочил и склонился / выставляет дворника / отступил к стене у открытой двери /
//            запирает дверь / говорит / надевает штиблеты / ходит по комнате / стоит перед гостем
//   boots  = floor  — штиблеты на полу у скамейки, Остап босой («голые фиолетовые ступни»)
//   tikhon = sit | door | back | push | out — на табурете у печки / открыл дверь / отступил / его выставляют за дверь /
//            выставлен в приямок, лицом к двери (с рублём; при door=open виден из дворницкой в проёме)
//   ipp    = step | in | go | sit     — на верхней ступеньке за дверью / среди комнаты / к двери / на лавке
//   door   = open
//   dream  = wives | picture | medal  — задумки Остапа (чемодан и серый в яблоках костюм; картина «Большевики пишут
//            письмо Чемберлену») и медаль, обещанная Тихону
// Эффекты: fx bell — звонок дёргается.

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Doll, type Pose } from '../../../src/stage3d/doll'
import { wall, windowUnit, type Kit, type V3 } from '../../../src/stage3d/kit'
import { canvasTex, cloth, planks, plaster, roofTin, softDisc, speckle, stains } from '../../../src/stage3d/textures'
import { drape, rect, rod, soft, taper } from './parts/shapes'
import { cameraRig, Cue, fitText, inHand, marketTex, SERIF, trackView, turnTo } from './parts/town'
import { IPPOLIT_DYED_COAT, OSTAP, TIKHON } from './cast'
import { OSTAP_BARE } from './cast/ch05'

const RED = '#c8321f'

// ───────────── размеры ─────────────

/** Комната: x от X0 до X1, задняя стена ZB, срез ZF; толщина стен T; пята свода SPR, верх свода VA. */
const X0 = -2.7
const X1 = 2.7
const ZB = -2.3
const ZF = 1.0
const T = 0.6
const SPR = 1.95
const VA = 2.6
/** Уровень земли двора над полом дворницкой. */
const GY = 1.25
/** Свод — дуга окружности через (±2.7, SPR) и (0, VA). */
const VR = (X1 * X1 + (VA - SPR) ** 2) / (2 * (VA - SPR))
const VC = VA - VR
const vaultY = (x: number) => VC + Math.sqrt(VR * VR - x * x)
/** Дверь (над ступеньками), окошки (на уровне двора), ступени. */
const DOOR = { x: -1.15, w: 0.82, y: GY - 0.7, h: 1.76 }
const WINS = [-1.15 + 1.7, -1.15 + 3.0]
const WIN = { w: 0.76, y: GY + 0.25, h: 0.6 }
const STEP_W = 1.0
/** Скамейка вдоль левой стены, стол, ходики, печка, табурет, кровать, умывальник. */
const BENCH = { x: X0 + 0.24, z0: -1.25, z1: 0.66, h: 0.45, d: 0.42 }
const TABLE = { x: -1.72, z: -0.42, w: 0.9, d: 0.62, h: 0.72 }
const CLOCK: V3 = [X0 + 0.04, 1.86, -0.38]
const STOVE: V3 = [-0.12, 0, -1.72]
const STOOL: [number, number] = [0.42, -1.12]
const BED = { x0: 1.72, x1: X1 - 0.02, z0: ZB + 0.04, z1: -0.42, h: 0.55 }
const WASH: V3 = [X1 - 0.02, 0, 0.42]
/** Комната наверху (спальня богаделок): уровень её пола и высота. */
const UP_Y = VA + 0.2
const UP_H = 3.6
/** Место «задумок» Остапа — над серединой комнаты. */
const DREAM: V3 = [0.15, 1.72, -0.75]

// ───────────── фактуры ─────────────

/** Побелка по кирпичу: потёки сырости, облупленные пятна, под ними — кирпич; копоть понизу. */
function whitewashTex(key: string, soot = 0): THREE.CanvasTexture {
  return canvasTex(`dv-wash:${key}`, 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#ddd6c6'
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 22, 0.16, 0.25)
    // облупилась побелка — неровными пятнами проступил кирпич
    for (let i = 0; i < 6; i++) {
      const x = rnd() * w
      const y = rnd() * h
      const R = 16 + rnd() * 34
      const pts: [number, number][] = []
      const n = 9 + Math.floor(rnd() * 5)
      for (let j = 0; j < n; j++) {
        const a = (j / n) * Math.PI * 2
        const r = R * (0.55 + rnd() * 0.6)
        pts.push([x + Math.cos(a) * r * 1.4, y + Math.sin(a) * r * 0.8])
      }
      ctx.save()
      ctx.beginPath()
      pts.forEach(([px, py], j) => (j ? ctx.lineTo(px, py) : ctx.moveTo(px, py)))
      ctx.closePath()
      ctx.clip()
      ctx.fillStyle = '#8f6a56'
      ctx.fillRect(x - R * 2, y - R * 2, R * 4, R * 4)
      for (let yy = y - R * 2; yy < y + R * 2; yy += 11) {
        for (let xx = x - R * 2 + ((Math.floor(yy) / 11) % 2) * 12; xx < x + R * 2; xx += 24) {
          ctx.fillStyle = `rgba(${150 + rnd() * 30},${100 + rnd() * 20},${80 + rnd() * 20},0.9)`
          ctx.fillRect(xx + 1.5, yy + 1.5, 21, 8)
        }
      }
      ctx.restore()
      // рваный край штукатурки — светлее, без обводки
      ctx.strokeStyle = 'rgba(236,230,214,0.7)'
      ctx.lineWidth = 3
      ctx.beginPath()
      pts.forEach(([px, py], j) => (j ? ctx.lineTo(px, py) : ctx.moveTo(px, py)))
      ctx.closePath()
      ctx.stroke()
    }
    // потёки
    for (let i = 0; i < 14; i++) {
      const x = rnd() * w
      const g = ctx.createLinearGradient(0, 0, 0, h)
      g.addColorStop(0, `rgba(110,98,70,${0.12 + rnd() * 0.12})`)
      g.addColorStop(1, 'rgba(110,98,70,0)')
      ctx.fillStyle = g
      ctx.fillRect(x, 0, 3 + rnd() * 10, h * (0.3 + rnd() * 0.6))
    }
    if (soot) {
      const g = ctx.createLinearGradient(0, h * 0.4, 0, h)
      g.addColorStop(0, 'rgba(30,26,22,0)')
      g.addColorStop(1, `rgba(30,26,22,${soot})`)
      ctx.fillStyle = g
      ctx.fillRect(0, 0, w, h)
    }
    speckle(ctx, w, h, rnd, 6000, 0.1)
  })
}

/** Разрез земли: бурый суглинок с камнями (по бокам и под полом). */
function soilTex(): THREE.CanvasTexture {
  return canvasTex('dv-soil', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#4a3a2c'
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 30, 0.3, 0.3)
    for (let i = 0; i < 90; i++) {
      ctx.fillStyle = `rgba(${120 + rnd() * 60},${110 + rnd() * 50},${90 + rnd() * 40},0.7)`
      ctx.beginPath()
      ctx.ellipse(rnd() * w, rnd() * h, 2 + rnd() * 6, 1.5 + rnd() * 4, rnd() * 3, 0, Math.PI * 2)
      ctx.fill()
    }
    speckle(ctx, w, h, rnd, 3000, 0.2, 2)
  })
}

/** Пол из широких крашеных досок, стёртых до дерева. */
function floorTex(): THREE.CanvasTexture {
  return canvasTex('dv-floor', 512, 512, (ctx, w, h, rnd) => {
    const n = 7
    const s = w / n
    for (let i = 0; i < n; i++) {
      ctx.fillStyle = `rgb(${Math.round(112 + rnd() * 22)},${Math.round(80 + rnd() * 16)},${Math.round(56 + rnd() * 12)})`
      ctx.fillRect(i * s, 0, s, h)
      // стёртая краска посередине
      const g = ctx.createLinearGradient(i * s, 0, i * s + s, 0)
      g.addColorStop(0, 'rgba(150,120,84,0)')
      g.addColorStop(0.5, `rgba(150,120,84,${0.2 + rnd() * 0.2})`)
      g.addColorStop(1, 'rgba(150,120,84,0)')
      ctx.fillStyle = g
      ctx.fillRect(i * s, 0, s, h)
      for (let j = 0; j < 18; j++) {
        ctx.strokeStyle = `rgba(40,26,14,${0.05 + rnd() * 0.1})`
        ctx.beginPath()
        const x = i * s + rnd() * s
        ctx.moveTo(x, 0)
        ctx.bezierCurveTo(x + 4, h * 0.3, x - 4, h * 0.7, x + 2, h)
        ctx.stroke()
      }
      ctx.fillStyle = 'rgba(20,12,6,0.7)'
      ctx.fillRect(i * s, 0, 2.5, h)
      for (let y = 30 + rnd() * 100; y < h; y += 150 + rnd() * 120) {
        ctx.fillStyle = 'rgba(20,12,6,0.6)'
        ctx.fillRect(i * s, y, s, 2)
        ctx.fillStyle = 'rgba(40,40,40,0.8)'
        ctx.fillRect(i * s + 6, y - 5, 3, 3)
        ctx.fillRect(i * s + s - 9, y - 5, 3, 3)
      }
    }
    stains(ctx, w, h, rnd, 16, 0.3, 0.2)
    speckle(ctx, w, h, rnd, 4000, 0.14)
  })
}

/** Лоскутное одеяло: заплаты, выцветшие ситцы. */
function quiltTex(): THREE.CanvasTexture {
  return canvasTex('dv-quilt', 256, 256, (ctx, w, h, rnd) => {
    const pal = ['#7a5a4a', '#5a6470', '#8a7a5a', '#6a4a40', '#4a5a4a', '#9a8a70', '#a8331f']
    const s = 32
    for (let y = 0; y < h; y += s)
      for (let x = 0; x < w; x += s) {
        ctx.fillStyle = pal[Math.floor(rnd() * pal.length)]
        ctx.fillRect(x, y, s, s)
        ctx.fillStyle = 'rgba(255,240,210,0.15)'
        if (rnd() < 0.5) for (let i = 0; i < 6; i++) ctx.fillRect(x + rnd() * s, y + rnd() * s, 3, 3)
        ctx.strokeStyle = 'rgba(30,20,12,0.5)'
        ctx.strokeRect(x + 0.5, y + 0.5, s - 1, s - 1)
      }
    stains(ctx, w, h, rnd, 8, 0.25, 0.2)
  })
}

/** Циферблат ходиков: расписной, с цветочками; стрелки — без четверти восемь. */
function clockFaceTex(): THREE.CanvasTexture {
  return canvasTex('dv-clock', 128, 128, (ctx, w) => {
    const c = w / 2
    ctx.fillStyle = '#efe4c8'
    ctx.fillRect(0, 0, w, w)
    ctx.fillStyle = '#a8331f'
    for (const [x, y] of [
      [14, 14],
      [w - 14, 14],
      [14, w - 14],
      [w - 14, w - 14],
    ]) {
      ctx.beginPath()
      ctx.arc(x, y, 7, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.strokeStyle = '#2a2420'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.arc(c, c, c - 14, 0, Math.PI * 2)
    ctx.stroke()
    ctx.fillStyle = '#1c1915'
    ctx.font = `bold 13px ${SERIF}`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    for (let i = 1; i <= 12; i++) {
      const a = (i / 12) * Math.PI * 2
      ctx.fillText(String(i), c + Math.sin(a) * (c - 24), c - Math.cos(a) * (c - 24))
    }
    ctx.lineCap = 'round'
    ctx.lineWidth = 4
    ctx.beginPath()
    ctx.moveTo(c, c)
    ctx.lineTo(c + Math.sin(7.75 / 12 * Math.PI * 2) * 22, c - Math.cos(7.75 / 12 * Math.PI * 2) * 22)
    ctx.stroke()
    ctx.lineWidth = 2.5
    ctx.beginPath()
    ctx.moveTo(c, c)
    ctx.lineTo(c + Math.sin(0.75 * Math.PI * 2) * 36, c - Math.cos(0.75 * Math.PI * 2) * 36)
    ctx.stroke()
  })
}

/** Икона в божнице: потемневший лик в окладе. */
function iconTex(): THREE.CanvasTexture {
  return canvasTex('dv-icon', 96, 128, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#6a4a22'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#c9a24a'
    ctx.fillRect(6, 6, w - 12, h - 12)
    ctx.fillStyle = '#4a3a24'
    ctx.beginPath()
    ctx.ellipse(w / 2, h * 0.36, 20, 22, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#8a6a44'
    ctx.beginPath()
    ctx.ellipse(w / 2, h * 0.38, 11, 14, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#5a2a1c'
    ctx.beginPath()
    ctx.moveTo(w * 0.22, h * 0.95)
    ctx.quadraticCurveTo(w * 0.5, h * 0.5, w * 0.78, h * 0.95)
    ctx.fill()
    stains(ctx, w, h, rnd, 6, 0.35, 0.1)
  })
}

/** «Серый в яблоках» костюм — серое сукно с яблоками, как у лошади. */
function dappleTex(): THREE.CanvasTexture {
  return canvasTex('dv-dapple', 128, 128, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#7e8288'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 40; i++) {
      const x = rnd() * w
      const y = rnd() * h
      const r = 4 + rnd() * 7
      const g = ctx.createRadialGradient(x, y, 0, x, y, r)
      g.addColorStop(0, 'rgba(214,216,218,0.9)')
      g.addColorStop(1, 'rgba(214,216,218,0)')
      ctx.fillStyle = g
      ctx.fillRect(x - r, y - r, r * 2, r * 2)
    }
  })
}

/**
 * Задуманная картина «Большевики пишут письмо Чемберлену» — «по популярной картине художника Репина: „Запорожцы пишут
 * письмо султану“»: хохочущие вокруг стола, писарь с пером; один «в папахе и белой бурке», другой «голым по пояс».
 * Нарочно эскизом: картина «еще не написанная, но гениально задуманная».
 */
function paintingTex(): THREE.CanvasTexture {
  return canvasTex('dv-painting', 512, 320, (ctx, w, h, rnd) => {
    const g = ctx.createLinearGradient(0, 0, 0, h)
    g.addColorStop(0, '#6a5a40')
    g.addColorStop(1, '#2e2418')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    // небо в просвете
    ctx.fillStyle = 'rgba(200,180,140,0.5)'
    ctx.fillRect(0, 0, w, h * 0.3)
    // стол со свитком
    ctx.fillStyle = '#4a3420'
    ctx.fillRect(w * 0.32, h * 0.62, w * 0.36, h * 0.08)
    ctx.fillStyle = '#e8dcc0'
    ctx.fillRect(w * 0.38, h * 0.58, w * 0.18, h * 0.05)
    // фигуры: [x, y, масштаб, цвет одежды, головной убор, голый торс]
    const figs: [number, number, number, string, string, boolean][] = [
      [0.14, 0.5, 1.15, '#5a2a1c', 'cap', false],
      [0.27, 0.44, 1.0, '#e6dfcc', 'papakha', false],
      [0.42, 0.52, 0.9, '#3a3028', 'none', false],
      [0.55, 0.42, 1.05, '#c99a7a', 'none', true],
      [0.7, 0.47, 1.1, '#2e3640', 'cap', false],
      [0.84, 0.52, 1.2, '#4a3a2a', 'none', false],
      [0.49, 0.36, 0.8, '#6a2a1c', 'cap', false],
    ]
    for (const [fx, fy, s, col, hat, bare] of figs) {
      const x = fx * w
      const y = fy * h
      const r = 22 * s
      // тело — плащ/бурка или торс
      ctx.fillStyle = col
      ctx.beginPath()
      ctx.moveTo(x - r * 1.3, h)
      ctx.quadraticCurveTo(x - r * 1.2, y + r * 0.6, x, y + r * 0.5)
      ctx.quadraticCurveTo(x + r * 1.2, y + r * 0.6, x + r * 1.3, h)
      ctx.closePath()
      ctx.fill()
      if (bare) {
        ctx.fillStyle = 'rgba(90,60,40,0.5)'
        ctx.fillRect(x - 3, y + r, 6, r)
      }
      // голова, запрокинутая от хохота
      ctx.fillStyle = '#d8b490'
      ctx.beginPath()
      ctx.ellipse(x, y, r * 0.42, r * 0.5, (rnd() - 0.5) * 0.6, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = '#2a1e14'
      if (hat === 'papakha') ctx.fillRect(x - r * 0.48, y - r * 0.95, r * 0.96, r * 0.5)
      else if (hat === 'cap') {
        ctx.beginPath()
        ctx.ellipse(x, y - r * 0.42, r * 0.48, r * 0.2, 0, Math.PI, 0)
        ctx.fill()
      }
      // рот хохочет
      ctx.fillStyle = '#5a2a1c'
      ctx.beginPath()
      ctx.ellipse(x, y + r * 0.18, r * 0.14, r * 0.1, 0, 0, Math.PI * 2)
      ctx.fill()
    }
    // мазки — эскиз
    for (let i = 0; i < 400; i++) {
      ctx.strokeStyle = `rgba(${rnd() < 0.5 ? '255,240,210' : '20,12,6'},${0.04 + rnd() * 0.06})`
      ctx.lineWidth = 2 + rnd() * 3
      const x = rnd() * w
      const y = rnd() * h
      ctx.beginPath()
      ctx.moveTo(x, y)
      ctx.lineTo(x + (rnd() - 0.5) * 18, y + (rnd() - 0.5) * 10)
      ctx.stroke()
    }
    fitText(ctx, 'эскиз', w * 0.9, h * 0.93, 14, 60, { font: SERIF, italic: true, weight: 500, color: 'rgba(230,220,200,0.6)' })
  })
}

/** Подпись под картиной. */
function titleTex(): THREE.CanvasTexture {
  return canvasTex('dv-ptitle', 512, 64, (ctx, w, h) => {
    ctx.fillStyle = '#c9a24a'
    ctx.fillRect(0, 0, w, h)
    fitText(ctx, 'БОЛЬШЕВИКИ ПИШУТ ПИСЬМО ЧЕМБЕРЛЕНУ', w / 2, h / 2, 26, w * 0.92, { font: SERIF, weight: 700, color: '#2a1e10', ls: 0.04 })
  })
}

/** Бумажный рубль 1920-х (казначейский билет): бурый узор, цифра «1». */
function rubleTex(): THREE.CanvasTexture {
  return canvasTex('dv-ruble', 128, 64, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#c8b48a'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = '#7a5a34'
    ctx.lineWidth = 3
    ctx.strokeRect(4, 4, w - 8, h - 8)
    ctx.fillStyle = '#6a4a2a'
    ctx.font = `bold 34px ${SERIF}`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText('1', 26, h / 2)
    ctx.fillText('1', w - 26, h / 2)
    fitText(ctx, 'ОДИН РУБЛЬ', w / 2, h / 2, 12, 60, { font: SERIF, weight: 700, color: '#5a3a1a' })
    stains(ctx, w, h, rnd, 4, 0.3, 0.2)
  })
}

// ───────────── оболочка ─────────────

function shell(k: Kit): void {
  const g = k.group()
  const wash = (key: string, soot = 0) => whitewashTex(key, soot)
  const wb = k.tex(wash('back', 0.25), [2.2, 2.2], { rough: 1 })
  const wl = k.tex(wash('left', 0.2), [2.2, 2.2], { rough: 1 })
  const W = X1 - X0
  // задняя стена — люнет под сводом, с дверью и окошками
  const lune: [number, number][] = [
    [X0, 0],
    [X1, 0],
  ]
  for (let i = 0; i <= 24; i++) {
    const x = X1 - (i / 24) * W
    lune.push([x, vaultY(x)])
  }
  const holes = [rect(DOOR.x - DOOR.w / 2, DOOR.y, DOOR.w, DOOR.h), ...WINS.map((cx) => rect(cx - WIN.w / 2, WIN.y, WIN.w, WIN.h))]
  k.extrude(lune, T, wb, 0, 0, ZB, { parent: g, holes })
  // боковые стены (до пяты свода)
  wall(k, ZF - ZB, SPR, wl, X0, 0, ZF, [], { parent: g, thick: T, ry: 90 })
  wall(k, ZF - ZB, SPR, k.tex(wash('right', 0.1), [2.2, 2.2], { rough: 1 }), X1, 0, ZB, [], { parent: g, thick: T, ry: -90 })
  // пол
  k.box(W, 0.08, ZF - ZB, k.texN(floorTex(), W / 1.4, (ZF - ZB) / 1.4, { rough: 0.85 }), 0, -0.08, (ZF + ZB) / 2, { parent: g })
  // половик посередине
  k.box(1.6, 0.006, 0.7, k.tex(cloth('#6a5a48', 'dv-rug'), [0.5, 0.5], { rough: 1 }), 0.25, 0, 0.05, { parent: g, cast: false })
  // плинтус-лежень и карниз у пяты свода
  const dark = k.mat('#3e3428', { rough: 0.9 })
  k.box(0.04, 0.12, ZF - ZB, dark, X0 + 0.02, 0, (ZF + ZB) / 2, { parent: g })
  k.box(0.04, 0.12, ZF - ZB, dark, X1 - 0.02, 0, (ZF + ZB) / 2, { parent: g })
  k.box(W - 0.08, 0.12, 0.04, dark, 0, 0, ZB + 0.02, { parent: g })
  // срез стен и пола — как на архитектурном разрезе
  const sec = k.mat('#2e2620', { rough: 1 })
  k.box(T, SPR, 0.012, sec, X0 - T / 2, 0, ZF + 0.006, { parent: g })
  k.box(T, SPR, 0.012, sec, X1 + T / 2, 0, ZF + 0.006, { parent: g })
  k.box(W + 2 * T, 0.08, 0.012, sec, 0, -0.08, ZF + 0.006, { parent: g })
  k.bake(g)
  // свод: беленая дуга, по срезу — кирпичная арка
  const vaultTex = wash('vault', 0.0)
  const span = Math.asin(X1 / VR)
  const vg = new THREE.CylinderGeometry(VR, VR, ZF - ZB, 28, 1, true, -span, span * 2)
  const vm = new THREE.Mesh(vg, k.texN(vaultTex, (2 * span * VR) / 2.2, (ZF - ZB) / 2.2, { rough: 1, side: THREE.BackSide }))
  // ось цилиндра — вдоль Z
  vm.rotation.x = -Math.PI / 2
  vm.position.set(0, VC, (ZF + ZB) / 2)
  vm.receiveShadow = true
  vm.castShadow = true
  k.root.add(vm)
  // кладка над сводом и перекрытие особняка
  const ring: [number, number][] = []
  for (let i = 0; i <= 24; i++) {
    const x = X0 - T + (i / 24) * (W + 2 * T)
    const xx = Math.max(X0, Math.min(X1, x))
    // чуть выше свода: кладка не должна совпасть с его поверхностью
    ring.push([x, Math.abs(x) <= X1 ? vaultY(xx) + 0.03 : SPR])
  }
  const top = UP_Y - 0.08
  const mass: [number, number][] = [[X0 - T, SPR], ...ring.slice(1, -1), [X1 + T, SPR], [X1 + T, top], [X0 - T, top]]
  k.extrude(mass, ZF - ZB + T, k.mat('#5a4c40', { rough: 1 }), 0, 0, ZF - 0.002, { cast: false })
  k.extrude(mass, 0.012, sec, 0, 0, ZF + 0.012, { cast: false })
  // перекрытие: балки и мытый паркет комнаты наверху
  k.box(W + 2 * T, 0.08, ZF - ZB + T, k.mat('#6b4423', { rough: 0.6 }), 0, top, (ZF + ZB - T) / 2, { cast: false })
  k.box(W + 2 * T, 0.08, 0.012, sec, 0, top, ZF + 0.006, { cast: false })
  // земля по бокам и под полом (разрез)
  const soil = k.texN(soilTex(), 3, 2, { rough: 1 })
  const sd = ZF - (ZB - T - 4)
  for (const s of [-1, 1]) k.box(4, GY + 0.6 - 0.012, sd, soil, s * (X1 + T + 2), -0.6, ZF - sd / 2, { cast: false })
  k.box(W + 2 * T + 8, 0.9, sd, soil, 0, -0.98, ZF - sd / 2, { cast: false })
  // над землёй по бокам — стены особняка в разрезе, до потолка комнаты наверху
  const plinth = k.texN(plaster('#9a9282', { worn: 1, key: 'dv-plinth' }), 2, 2, { rough: 1 })
  for (const s of [-1, 1]) k.box(4, UP_Y + UP_H + 0.3 - GY, 0.4, plinth, s * (X1 + T + 2), GY, ZF - 0.25, { cast: false })
}

/**
 * Комната наверху — спальня богаделок в разрезе («Кстати, первый стул над нашей головой», гл. VII): мытый паркет,
 * беленые стены, окно во двор, железные койки с одеялами, на которых «фабричным способом было выткано слово „Ноги“»,
 * и сундучки, «выдвинутые… ровно на одну треть» (гл. VIII). Полутёмно: свет — с улицы и от ночника.
 */
function upstairs(k: Kit): { light: THREE.PointLight } {
  const g = k.group()
  const y0 = UP_Y
  const xa = X0 - T
  const xb = X1 + T
  const W = xb - xa
  const wallM = k.tex(whitewashTex('up', 0.05), [2.2, 2.2], { rough: 1 })
  // задняя стена с окном во двор (то же окно, что видно со двора, — над дворницкой)
  const wins = [-0.73, -3.23, 1.77].map((x) => ({ x, w: 1.15, y: y0 + 0.7, h: 2.1 }))
  k.extrude(rect(xa, y0, W, UP_H), T, wallM, 0, 0, ZB, { parent: g, holes: wins.map((wn) => rect(wn.x, wn.y, wn.w, wn.h)) })
  for (const s of [-1, 1]) k.box(0.3, UP_H, ZF - ZB, k.tex(whitewashTex('up', 0.05), [2.2, 2.2], { rough: 1 }), s > 0 ? xb - 0.15 : xa + 0.15, y0, (ZF + ZB) / 2, { parent: g })
  k.box(W, 0.1, ZF - ZB + T, k.mat('#cfc8b6', { rough: 1 }), 0, y0 + UP_H, (ZF + ZB - T) / 2, { parent: g, cast: false })
  // срез стен и потолка
  const sec = k.mat('#2e2620', { rough: 1 })
  for (const s of [-1, 1]) k.box(0.3, UP_H + 0.1, 0.012, sec, s > 0 ? xb - 0.15 : xa + 0.15, y0, ZF + 0.006, { parent: g })
  k.box(W, 0.1, 0.012, sec, 0, y0 + UP_H, ZF + 0.006, { parent: g })
  k.box(W - 0.6, 0.1, 0.03, k.mat('#5a4a3a', { rough: 0.8 }), 0, y0, ZB + 0.015, { parent: g })
  // окна во двор
  for (const wn of wins) windowUnit(k, wn.w, wn.h, wn.x, wn.y, ZB - T * 0.5, { parent: g, frame: k.mat('#e6dfcc', { rough: 0.8 }), cols: 2, rows: 3, glass: k.mat('#5a6a78', { rough: 0.1, metal: 0.3, transparent: true, opacity: 0.35 }) })
  // железные койки: изголовьем к стене, в ногах — одеяло со словом «Ноги»
  const iron = k.mat('#2e2c2a', { rough: 0.5, metal: 0.5 })
  const blanket = k.tex(nogiTex(), [1, 1], { rough: 1 })
  const sheet = k.mat('#ddd6c6', { rough: 1 })
  for (const bx of [xa + 1.05, xb - 1.05]) {
    const bz0 = ZB + 0.08
    const L = 1.9
    for (const s of [-1, 1]) {
      rod(k, [bx + s * 0.42, y0, bz0 + 0.02], [bx + s * 0.42, y0 + 0.95, bz0 + 0.02], 0.018, iron, g, 6)
      rod(k, [bx + s * 0.42, y0, bz0 + L], [bx + s * 0.42, y0 + 0.7, bz0 + L], 0.018, iron, g, 6)
      rod(k, [bx + s * 0.42, y0 + 0.42, bz0], [bx + s * 0.42, y0 + 0.42, bz0 + L], 0.014, iron, g, 5)
    }
    for (const [z, hgt] of [
      [bz0 + 0.02, 0.95],
      [bz0 + L, 0.7],
    ] as const) {
      rod(k, [bx - 0.42, y0 + hgt, z], [bx + 0.42, y0 + hgt, z], 0.016, iron, g, 5)
      for (let i = 1; i < 6; i++) rod(k, [bx - 0.42 + i * 0.14, y0 + 0.42, z], [bx - 0.42 + i * 0.14, y0 + hgt, z], 0.008, iron, g, 4)
    }
    soft(k, 0.82, 0.12, L - 0.04, 0.04, sheet, bx, y0 + 0.42, bz0 + L / 2, g)
    soft(k, 0.5, 0.1, 0.32, 0.04, sheet, bx, y0 + 0.54, bz0 + 0.24, g)
    // ворсистое одеяло, свешивается в ногах — слово «Ноги» к зрителю
    soft(k, 0.86, 0.05, L * 0.72, 0.02, blanket, bx, y0 + 0.535, bz0 + L * 0.62, g)
    k.box(0.86, 0.32, 0.03, blanket, bx, y0 + 0.24, bz0 + L + 0.0, { parent: g })
    // сундучок, выдвинутый ровно на одну треть
    k.box(0.5, 0.26, 0.6, k.mat('#5a4430', { rough: 0.8 }), bx - 0.1, y0, bz0 + L - 0.6 + 0.2, { parent: g })
  }
  // ночник на табурете между койками
  k.box(0.32, 0.45, 0.32, k.mat('#6a5440', { rough: 0.9 }), 0.9, y0, ZB + 0.4, { parent: g })
  k.bake(g)
  const lampGlow = new THREE.Mesh(new THREE.SphereGeometry(0.03, 8, 6), k.glow('#ffcf80'))
  lampGlow.position.set(0.9, y0 + 0.55, ZB + 0.4)
  k.root.add(lampGlow)
  const light = new THREE.PointLight('#ffcf90', 0.9, 4.5, 1.4)
  light.position.set(0.6, y0 + 1.4, -0.6)
  k.root.add(light)
  return { light }
}

/** Ворсистое серое одеяло богадельни со словом «Ноги», вытканным в ногах. */
function nogiTex(): THREE.CanvasTexture {
  return canvasTex('dv-nogi', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#8a8680'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 3000; i++) {
      ctx.fillStyle = `rgba(${rnd() < 0.5 ? '60,58,54' : '170,166,160'},0.25)`
      ctx.fillRect(rnd() * w, rnd() * h, 1.5, 3)
    }
    ctx.fillStyle = '#5a5650'
    ctx.fillRect(0, h * 0.7, w, 8)
    fitText(ctx, 'НОГИ', w / 2, h * 0.85, 40, w * 0.6, { font: SERIF, weight: 700, color: '#3a3834', ls: 0.3 })
  })
}

/** Ступени от двери вниз, дверь на петлях (открывается внутрь), ржавый звонок над дверью. */
function doorway(k: Kit): { door: THREE.Group; bell: THREE.Group } {
  const g = k.group()
  const wood = k.mat('#5a4834', { rough: 0.95 })
  const tread = k.mat('#6a5640', { rough: 0.9 })
  const sx = DOOR.x
  // площадка у двери и две ступени
  const steps: [number, number, number][] = [
    [DOOR.y, ZB, ZB + 0.42],
    [DOOR.y * (2 / 3), ZB + 0.42, ZB + 0.72],
    [DOOR.y / 3, ZB + 0.72, ZB + 1.02],
  ]
  for (const [y, z0, z1] of steps) {
    k.box(STEP_W, y, z1 - z0, wood, sx, 0, (z0 + z1) / 2, { parent: g })
    k.box(STEP_W + 0.02, 0.03, z1 - z0 + 0.02, tread, sx, y - 0.03, (z0 + z1) / 2, { parent: g })
  }
  // откосы проёма и порог
  const jamb = k.mat('#4a3a2a', { rough: 0.9 })
  for (const s of [-1, 1]) k.box(0.06, DOOR.h, T, jamb, sx + s * (DOOR.w / 2 - 0.03), DOOR.y, ZB - T / 2, { parent: g })
  k.box(DOOR.w, 0.06, T, jamb, sx, DOOR.y + DOOR.h - 0.06, ZB - T / 2, { parent: g })
  k.box(DOOR.w + 0.1, 0.04, T + 0.06, k.mat('#3a2a1e', { rough: 0.8 }), sx, DOOR.y - 0.04, ZB - T / 2, { parent: g })
  // окошки: глубокие откосы, рамы, подоконники (свет — из двора)
  const frame = k.mat('#d8d0bc', { rough: 0.8 })
  for (const cx of WINS) {
    windowUnit(k, WIN.w, WIN.h, cx - WIN.w / 2, WIN.y, ZB - T + 0.12, { parent: g, frame, cols: 2, rows: 1, sill: false, glass: k.mat('#a8b4b0', { rough: 0.1, metal: 0.2, transparent: true, opacity: 0.25 }) })
    k.box(WIN.w + 0.06, 0.04, T - 0.1, k.mat('#cfc8b6', { rough: 0.9 }), cx, WIN.y - 0.04, ZB - T / 2 + 0.05, { parent: g })
  }
  k.bake(g)
  // дверь: доски с планками, обита по краю клеёнкой; петли — у правого края (со стороны комнаты)
  const door = k.group(sx + DOOR.w / 2 - 0.03, DOOR.y + 0.01, ZB - 0.08)
  const dw = DOOR.w - 0.06
  const dm = k.tex(planks('#5d4834', { dir: 'v', n: 5, worn: 1, key: 'dv-door' }), [0.8, 1.9], { rough: 1 })
  k.box(dw, DOOR.h - 0.06, 0.05, dm, -dw / 2, 0, 0, { parent: door })
  // планки «покоем» и раскос — со стороны комнаты
  const batten = k.mat('#4a3826', { rough: 1 })
  for (const y of [0.25, DOOR.h - 0.4]) k.box(dw - 0.06, 0.08, 0.025, batten, -dw / 2, y, 0.035, { parent: door })
  rod(k, [-0.06, 0.33, 0.035], [-dw + 0.06, DOOR.h - 0.42, 0.035], 0.02, batten, door, 5)
  k.ball(0.028, k.mat('#2a2622', { rough: 0.5, metal: 0.5 }), -dw + 0.1, 0.95, 0.05, { parent: door })
  k.box(0.1, 0.03, 0.03, k.mat('#2a2622', { rough: 0.5, metal: 0.5 }), -dw + 0.13, 1.05, 0.05, { parent: door })
  // ржавый звонок: колокольчик на завитой пружине правее двери, проволока уходит в стену
  const rust = k.mat('#6a3e24', { rough: 0.7, metal: 0.5 })
  const bellAt: V3 = [sx + DOOR.w / 2 + 0.24, DOOR.y + DOOR.h - 0.05, ZB + 0.06]
  const bell = k.group(...bellAt)
  const spring: V3[] = []
  for (let i = 0; i <= 18; i++) {
    const a = i * 0.9
    spring.push([Math.cos(a) * 0.03, 0.12 - i * 0.004, 0.05 + Math.sin(a) * 0.03 + i * 0.004])
  }
  taper(k, spring, 0.004, rust, { parent: bell, sides: 5 })
  const cup = k.group(0, 0.04, 0.13, { parent: bell })
  k.lathe(
    [
      [0.001, 0.06],
      [0.03, 0.055],
      [0.045, 0.02],
      [0.055, 0.0],
      [0.05, -0.005],
      [0.001, 0.0],
    ],
    k.mat('#7a5a2a', { rough: 0.45, metal: 0.7, side: THREE.DoubleSide }),
    0,
    -0.03,
    0,
    { parent: cup },
  )
  k.ball(0.012, rust, 0, -0.035, 0, { parent: cup })
  rod(k, [0, 0.12, 0.04], [-(DOOR.w / 2 + 0.2), 0.16, 0.0], 0.003, rust, bell, 4)
  return { door, bell: cup }
}

/** Скамейка вдоль левой стены. */
function bench(k: Kit): void {
  const g = k.group()
  const wood = k.tex(planks('#7a6246', { dir: 'h', n: 3, worn: 1, key: 'dv-bench' }), [1.2, 0.42], { rough: 0.95 })
  const leg = k.mat('#5a4632', { rough: 1 })
  const L = BENCH.z1 - BENCH.z0
  const zc = (BENCH.z0 + BENCH.z1) / 2
  k.box(BENCH.d, 0.06, L, wood, BENCH.x, BENCH.h - 0.06, zc, { parent: g })
  for (const z of [BENCH.z0 + 0.12, BENCH.z1 - 0.12]) {
    k.box(BENCH.d - 0.06, BENCH.h - 0.06, 0.06, leg, BENCH.x, 0, z, { parent: g })
  }
  k.box(0.05, 0.05, L - 0.3, leg, BENCH.x, 0.14, zc, { parent: g })
  // валенки под скамейкой
  const felt = k.mat('#4d4842', { rough: 1 })
  for (const dz of [0, 0.17]) {
    k.cyl(0.06, 0.07, 0.42, felt, BENCH.x + 0.05, 0, 0.2 + dz, { parent: g, rz: 0 })
    k.box(0.12, 0.09, 0.24, felt, BENCH.x + 0.12, 0, 0.2 + dz, { parent: g, ry: 90 })
  }
  k.bake(g)
}

/** «Шаткий столик»: столешница, кривые ножки, клин под одной; на нём — керосиновая лампа, кружка, хлеб. Возвращает огонёк. */
function table(k: Kit): { flame: THREE.Mesh; chimney: THREE.Mesh } {
  const g = k.group(TABLE.x, 0, TABLE.z, { ry: 4 })
  const wood = k.tex(planks('#8a7052', { dir: 'h', n: 4, worn: 1, key: 'dv-table' }), [0.9, 0.62], { rough: 0.9 })
  const leg = k.mat('#6a5440', { rough: 0.95 })
  k.box(TABLE.w, 0.04, TABLE.d, wood, 0, TABLE.h - 0.04, 0, { parent: g, rz: 1.2 })
  k.box(TABLE.w - 0.12, 0.09, TABLE.d - 0.12, leg, 0, TABLE.h - 0.13, 0, { parent: g })
  for (const [x, z, r] of [
    [-1, -1, 2],
    [1, -1, -1.5],
    [-1, 1, -2.5],
    [1, 1, 3],
  ] as const)
    k.box(0.05, TABLE.h - 0.06, 0.05, leg, x * (TABLE.w / 2 - 0.07), x > 0 && z > 0 ? 0.02 : 0, z * (TABLE.d / 2 - 0.07), { parent: g, rz: r, rx: -r * 0.7 })
  // клин под короткой ножкой
  k.box(0.07, 0.02, 0.04, k.mat('#a08060', { rough: 1 }), TABLE.w / 2 - 0.07, 0, TABLE.d / 2 - 0.07, { parent: g })
  // кружка, хлеб, спичечный коробок, жестяной чайник
  const tin = k.mat('#7a7c78', { rough: 0.4, metal: 0.6 })
  k.cyl(0.04, 0.035, 0.09, k.mat('#d8d0bc', { rough: 0.3 }), 0.24, TABLE.h, 0.12, { parent: g, seg: 12 })
  k.ball(0.09, k.mat('#8a6a3e', { rough: 0.9 }), -0.18, TABLE.h + 0.02, 0.1, { parent: g, scale: [1.3, 0.6, 0.8], seg: 10 })
  k.box(0.05, 0.015, 0.035, k.mat('#c8b080', { rough: 0.8 }), 0.06, TABLE.h, -0.15, { parent: g })
  k.lathe(
    [
      [0.001, 0],
      [0.08, 0],
      [0.09, 0.08],
      [0.06, 0.15],
      [0.03, 0.17],
      [0.001, 0.17],
    ],
    tin,
    0.3,
    TABLE.h,
    -0.14,
    { parent: g },
  )
  k.bake(g)
  // керосиновая лампа: жестяной резервуар, стекло, огонёк
  const lx = TABLE.x - 0.08
  const lz = TABLE.z - 0.05
  const lamp = k.group(lx, TABLE.h, lz)
  k.lathe(
    [
      [0.001, 0],
      [0.07, 0],
      [0.06, 0.03],
      [0.03, 0.08],
      [0.075, 0.12],
      [0.07, 0.17],
      [0.03, 0.19],
      [0.001, 0.19],
    ],
    k.mat('#8a7a5a', { rough: 0.3, metal: 0.6 }),
    0,
    0,
    0,
    { parent: lamp },
  )
  k.cyl(0.032, 0.036, 0.03, k.mat('#5a4a2a', { rough: 0.4, metal: 0.6 }), 0, 0.19, 0, { parent: lamp, seg: 10 })
  const chimney = new THREE.Mesh(
    new THREE.LatheGeometry(
      [
        [0.026, 0],
        [0.03, 0.03],
        [0.04, 0.07],
        [0.028, 0.12],
        [0.022, 0.2],
      ].map(([r, y]) => new THREE.Vector2(r, y)),
      14,
    ),
    new THREE.MeshStandardMaterial({ color: '#f4ecd8', transparent: true, opacity: 0.35, roughness: 0.05, side: THREE.DoubleSide, emissive: '#ffcf80', emissiveIntensity: 0.25 }),
  )
  chimney.position.set(lx, TABLE.h + 0.22, lz)
  k.root.add(chimney)
  const flame = new THREE.Mesh(new THREE.SphereGeometry(0.014, 8, 6), k.glow('#ffd27a'))
  flame.scale.set(1, 2.2, 1)
  flame.position.set(lx, TABLE.h + 0.27, lz)
  k.root.add(flame)
  return { flame, chimney }
}

/** Ходики над столом: расписной домик-корпус, маятник, цепочки, медная цилиндрическая гиря. Возвращает маятник. */
function clock(k: Kit): THREE.Group {
  const g = k.group(CLOCK[0], CLOCK[1], CLOCK[2], { ry: 90 })
  const wood = k.mat('#6a4a2e', { rough: 0.7 })
  k.box(0.26, 0.28, 0.07, wood, 0, 0, 0.035, { parent: g })
  k.extrude(
    [
      [-0.16, 0],
      [0.16, 0],
      [0, 0.1],
    ],
    0.06,
    wood,
    0,
    0.28,
    0.07,
    { parent: g },
  )
  k.plane(0.2, 0.2, k.mat('#ffffff', { map: clockFaceTex(), rough: 0.6 }), 0, 0.14, 0.072, { parent: g })
  k.bake(g)
  // цепочки и гиря («медную цилиндрическую гирю»)
  const brass = k.mat('#c9a24a', { rough: 0.3, metal: 0.85 })
  const chain = k.mat('#3a3632', { rough: 0.5, metal: 0.6 })
  rod(k, [CLOCK[0] + 0.03, CLOCK[1], CLOCK[2] - 0.05], [CLOCK[0] + 0.03, CLOCK[1] - 0.62, CLOCK[2] - 0.05], 0.003, chain, undefined, 4)
  rod(k, [CLOCK[0] + 0.03, CLOCK[1], CLOCK[2] + 0.05], [CLOCK[0] + 0.03, CLOCK[1] - 0.3, CLOCK[2] + 0.05], 0.003, chain, undefined, 4)
  k.cyl(0.022, 0.022, 0.12, brass, CLOCK[0] + 0.03, CLOCK[1] - 0.74, CLOCK[2] - 0.05, { seg: 12 })
  k.ball(0.018, chain, CLOCK[0] + 0.03, CLOCK[1] - 0.32, CLOCK[2] + 0.05, { seg: 6 })
  // маятник
  const pend = k.group(CLOCK[0] + 0.06, CLOCK[1] + 0.02, CLOCK[2], { ry: 90 })
  rod(k, [0, 0, 0], [0, -0.36, 0], 0.004, brass, pend, 4)
  k.cyl(0.035, 0.035, 0.008, brass, 0, -0.38, 0, { parent: pend, rx: 90, seg: 14 })
  return pend
}

/** Железная печка на ножках, труба коленом в стену; сквозь щели дверцы — огонь. Возвращает свечение. */
function stove(k: Kit): THREE.Mesh[] {
  const [sx, , sz] = STOVE
  const g = k.group(sx, 0, sz)
  const iron = k.mat('#2a2826', { rough: 0.55, metal: 0.55 })
  const rustM = k.mat('#4a3426', { rough: 0.7, metal: 0.4 })
  k.cyl(0.24, 0.24, 0.62, iron, 0, 0.18, 0, { parent: g, seg: 18 })
  k.cyl(0.26, 0.26, 0.04, rustM, 0, 0.78, 0, { parent: g, seg: 18 })
  k.cyl(0.26, 0.26, 0.03, rustM, 0, 0.18, 0, { parent: g, seg: 18 })
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + 0.5
    k.cyl(0.02, 0.025, 0.18, iron, Math.cos(a) * 0.18, 0, Math.sin(a) * 0.18, { parent: g, seg: 6 })
  }
  // дверца топки и поддувало
  k.box(0.2, 0.16, 0.03, rustM, 0, 0.42, 0.235, { parent: g })
  k.box(0.16, 0.06, 0.03, rustM, 0, 0.24, 0.235, { parent: g })
  // чайник на конфорке
  k.lathe(
    [
      [0.001, 0],
      [0.1, 0],
      [0.11, 0.07],
      [0.07, 0.14],
      [0.03, 0.16],
      [0.001, 0.16],
    ],
    k.mat('#3a3a38', { rough: 0.4, metal: 0.6 }),
    -0.05,
    0.8,
    0,
    { parent: g },
  )
  // жестяной лист под печкой
  k.box(0.9, 0.006, 0.9, k.mat('#6a6c68', { rough: 0.5, metal: 0.4 }), 0, 0, 0.08, { parent: g, cast: false })
  // дрова
  for (const [x, z, r] of [
    [0.48, 0.2, 8],
    [0.5, 0.05, -4],
    [0.46, 0.12, 2],
  ] as const)
    k.cyl(0.05, 0.05, 0.45, k.mat('#6a5038', { rough: 1 }), x, 0.05 + (x - 0.46) * 2, z, { parent: g, rx: 90, rz: r, seg: 7 })
  k.bake(g)
  // труба: вверх, коленом назад, в стену
  const pipe = k.mat('#2e2c2a', { rough: 0.5, metal: 0.5 })
  rod(k, [sx + 0.05, 0.8, sz], [sx + 0.05, 2.05, sz], 0.065, pipe, undefined, 12)
  rod(k, [sx + 0.05, 2.05, sz], [sx + 0.05, 2.12, ZB - 0.05], 0.065, pipe, undefined, 12)
  k.ball(0.07, pipe, sx + 0.05, 2.06, sz, { seg: 10 })
  // огонь сквозь щели дверцы и поддувала
  const glowM = k.glow('#ff7a2a', 0.92)
  const out: THREE.Mesh[] = []
  for (const [y, hgt] of [
    [0.42 + 0.04, 0.012],
    [0.42 + 0.08, 0.012],
    [0.42 + 0.12, 0.012],
    [0.24 + 0.03, 0.02],
  ] as const) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(0.16, hgt), glowM)
    m.position.set(sx, y, sz + 0.252)
    k.root.add(m)
    out.push(m)
  }
  return out
}

/** Табурет у печки. */
function stool(k: Kit): void {
  const g = k.group(STOOL[0], 0, STOOL[1])
  const wood = k.mat('#7a6246', { rough: 0.9 })
  k.box(0.34, 0.04, 0.34, wood, 0, 0.44, 0, { parent: g })
  for (const [x, z] of [
    [-1, -1],
    [1, -1],
    [-1, 1],
    [1, 1],
  ] as const)
    k.box(0.04, 0.44, 0.04, wood, x * 0.13, 0, z * 0.13, { parent: g, rz: x * 3, rx: -z * 3 })
  k.bake(g)
}

/** Кровать Тихона: дощатая, сенник, лоскутное одеяло (на двоих не хватает), подушка. */
function bed(k: Kit): void {
  const g = k.group()
  const wood = k.mat('#6a5038', { rough: 0.9 })
  const { x0, x1, z0, z1, h } = BED
  const w = x1 - x0
  const L = z1 - z0
  const cx = (x0 + x1) / 2
  const cz = (z0 + z1) / 2
  k.box(w, 0.08, L, wood, cx, h - 0.2, cz, { parent: g })
  for (const [x, z] of [
    [x0 + 0.04, z0 + 0.04],
    [x1 - 0.04, z0 + 0.04],
    [x0 + 0.04, z1 - 0.04],
    [x1 - 0.04, z1 - 0.04],
  ] as const)
    k.box(0.06, h - 0.2, 0.06, wood, x, 0, z, { parent: g })
  k.box(w, 0.6, 0.05, wood, cx, h - 0.2, z0 + 0.02, { parent: g })
  k.box(w, 0.3, 0.05, wood, cx, h - 0.2, z1 - 0.02, { parent: g })
  soft(k, w - 0.06, 0.12, L - 0.08, 0.04, k.mat('#a89878', { rough: 1 }), cx, h - 0.12, cz, g)
  soft(k, w - 0.25, 0.12, 0.38, 0.05, k.mat('#ddd4c0', { rough: 1 }), cx, h, z0 + 0.3, g)
  // одеяло — короче постели и уже её
  soft(k, w - 0.1, 0.05, L * 0.64, 0.025, k.tex(quiltTex(), [0.6, 0.6], { rough: 1 }), cx - 0.04, h - 0.01, z0 + 0.55 + (L * 0.64) / 2, g)
  k.bake(g)
}

/** Умывальник-рукомойник с тазом на подставке, зеркальце и полотенце; ведро. */
function washstand(k: Kit): void {
  const [wx, , wz] = WASH
  const g = k.group(wx, 0, wz, { ry: -90 })
  const wood = k.mat('#6a5440', { rough: 0.9 })
  const tin = k.mat('#8a8c88', { rough: 0.35, metal: 0.6 })
  // подставка с тазом
  k.box(0.5, 0.7, 0.36, wood, 0, 0, 0.2, { parent: g })
  k.lathe(
    [
      [0.001, 0],
      [0.1, 0],
      [0.18, 0.08],
      [0.19, 0.09],
      [0.18, 0.09],
      [0.09, 0.012],
      [0.001, 0.012],
    ],
    k.mat('#d8d4c8', { rough: 0.3, metal: 0.1, side: THREE.DoubleSide }),
    0,
    0.7,
    0.2,
    { parent: g },
  )
  // рукомойник на стене: бачок с носиком
  k.box(0.22, 0.26, 0.16, tin, 0, 1.1, 0.1, { parent: g })
  k.cyl(0.012, 0.012, 0.08, tin, 0, 1.06, 0.2, { parent: g, seg: 6 })
  k.box(0.26, 0.04, 0.04, wood, 0, 1.37, 0.03, { parent: g })
  // зеркальце в рамке
  k.box(0.24, 0.3, 0.02, k.mat('#4a3626', { rough: 0.7 }), 0, 1.52, 0.012, { parent: g })
  k.plane(0.19, 0.25, k.mat('#c8ccc8', { rough: 0.08, metal: 0.85 }), 0, 1.67, 0.024, { parent: g })
  // полотенце на гвозде
  drape(k, 0.28, 0.62, 3, 0.012, k.mat('#e6dccb', { rough: 1, side: THREE.DoubleSide }), 0.36, 1.48, 0.03, { parent: g })
  k.box(0.28, 0.03, 0.02, k.mat(RED, { rough: 1 }), 0.36, 0.92, 0.035, { parent: g, cast: false })
  // ведро
  k.lathe(
    [
      [0.001, 0],
      [0.12, 0],
      [0.15, 0.3],
      [0.14, 0.3],
      [0.11, 0.012],
      [0.001, 0.012],
    ],
    k.mat('#7a7c78', { rough: 0.4, metal: 0.6, side: THREE.DoubleSide }),
    -0.42,
    0,
    0.25,
    { parent: g },
  )
  k.bake(g)
}

/** Божница в углу над кроватью с красной лампадкой. Возвращает огонёк лампадки. */
function iconCorner(k: Kit): THREE.Mesh {
  const g = k.group(X1 - 0.3, 1.78, ZB + 0.3, { ry: -45 })
  const wood = k.mat('#5a4430', { rough: 0.8 })
  k.box(0.46, 0.04, 0.24, wood, 0, -0.04, 0.1, { parent: g })
  k.box(0.24, 0.32, 0.02, k.mat('#6a4a22', { rough: 0.5 }), 0, 0.0, 0.03, { parent: g })
  k.plane(0.2, 0.27, k.mat('#ffffff', { map: iconTex(), rough: 0.5, metal: 0.2 }), 0, 0.16, 0.042, { parent: g })
  k.box(0.6, 0.02, 0.02, k.mat('#e6dccb', { rough: 1 }), 0, 0.36, 0.05, { parent: g, cast: false })
  // лампадка — красное стекло на цепочках
  const lamp = k.group(0, -0.2, 0.18, { parent: g })
  k.lathe(
    [
      [0.001, 0],
      [0.03, 0.01],
      [0.04, 0.04],
      [0.035, 0.07],
      [0.001, 0.07],
    ],
    k.mat('#b0281a', { rough: 0.2, transparent: true, opacity: 0.85, emissive: '#801808', emissiveIntensity: 0.5 }),
    0,
    0,
    0,
    { parent: lamp },
  )
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2
    rod(k, [Math.cos(a) * 0.035, 0.07, Math.sin(a) * 0.035], [0, 0.2, 0], 0.0015, k.mat('#c9a24a', { rough: 0.4, metal: 0.8 }), lamp, 3)
  }
  const flame = new THREE.Mesh(new THREE.SphereGeometry(0.008, 6, 5), k.glow('#ffb060'))
  flame.scale.set(1, 1.8, 1)
  flame.position.set(0, 0.06, 0)
  lamp.add(flame)
  return flame
}

/** Мелочи: армяк на гвозде, метла у ступенек, полка с жестянками, дрова, дратва. */
function odds(k: Kit): void {
  const g = k.group()
  // армяк на гвозде левее двери
  const coat = k.lathe(
    [
      [0.001, 1.62],
      [0.1, 1.6],
      [0.2, 1.45],
      [0.24, 1.0],
      [0.27, 0.62],
      [0.001, 0.62],
    ],
    k.tex(cloth('#4a4236', 'dv-coat'), [0.4, 0.4], { rough: 1 }),
    X0 + 0.3,
    0,
    ZB + 0.16,
    { parent: g },
  )
  coat.scale.set(1, 1, 0.42)
  k.cyl(0.01, 0.01, 0.06, k.mat('#2a2622', { metal: 0.5, rough: 0.5 }), X0 + 0.3, 1.64, ZB + 0.03, { parent: g, rx: 90 })
  // картуз на том же гвозде — нет: он на Тихоне; на втором гвозде — связка лука
  for (let i = 0; i < 5; i++) k.ball(0.04, k.mat('#b08a4a', { rough: 0.8 }), X0 + 0.7 + (i % 2) * 0.05, 1.5 - i * 0.07, ZB + 0.06, { parent: g, seg: 7 })
  // метла и лопата в углу у ступенек
  k.cyl(0.016, 0.016, 1.3, k.mat('#8a6a46', { rough: 0.8 }), -0.42, 0.32, ZB + 0.1, { parent: g, rz: -9 })
  k.cyl(0.03, 0.12, 0.42, k.mat('#6a5a3a', { rough: 1 }), -0.42, 0, ZB + 0.12, { parent: g, seg: 8 })
  // полочка под окошками: жестянки, бутылка, коробка махорки
  const shelfY = 1.18
  k.box(1.9, 0.03, 0.2, k.mat('#6a5440', { rough: 0.9 }), (WINS[0] + WINS[1]) / 2, shelfY, ZB + 0.1, { parent: g })
  const tinM = k.mat('#8a8c88', { rough: 0.4, metal: 0.5 })
  for (let i = 0; i < 4; i++) k.cyl(0.04, 0.04, 0.09 + (i % 2) * 0.04, tinM, WINS[0] - 0.5 + i * 0.22, shelfY + 0.03, ZB + 0.1, { parent: g, seg: 10 })
  k.cyl(0.03, 0.03, 0.2, k.mat('#3a4a3a', { rough: 0.2, metal: 0.2 }), WINS[1] + 0.3, shelfY + 0.03, ZB + 0.1, { parent: g, seg: 10 })
  k.box(0.12, 0.08, 0.07, k.mat('#a8331f', { rough: 0.8 }), WINS[1], shelfY + 0.03, ZB + 0.1, { parent: g })
  k.bake(g)
}

/** Штиблеты Остапа на полу у скамейки: лак и замшевый верх апельсинного цвета. */
function shoes(k: Kit): THREE.Group {
  const g = k.group(BENCH.x + 0.5, 0, BENCH.z0 + 0.12)
  const lac = k.mat('#1c1816', { rough: 0.15, metal: 0.1 })
  const suede = k.mat('#d27a2a', { rough: 0.95 })
  for (const [dx, dz, ry] of [
    [0, 0, 18],
    [0.17, 0.08, -10],
  ] as const) {
    const s = k.group(dx, 0, dz, { parent: g, ry })
    k.box(0.1, 0.05, 0.26, lac, 0, 0, 0.0, { parent: s })
    k.ball(0.05, lac, 0, 0.03, 0.12, { parent: s, scale: [1, 0.6, 1.2], seg: 10 })
    k.box(0.095, 0.1, 0.13, suede, 0, 0.05, -0.05, { parent: s })
    k.cyl(0.045, 0.045, 0.02, k.mat('#2a1e16', { rough: 1 }), 0, 0.15, -0.05, { parent: s, seg: 10 })
  }
  return g
}

/** Задумки Остапа и медаль Тихона: висят над серединой комнаты в тёплом сиянии. */
function dreams(k: Kit): { wives: THREE.Group; picture: THREE.Group; medal: THREE.Group; halo: THREE.Sprite } {
  const [dx, dy, dz] = DREAM
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDisc('#ffe4a8', 'dv-halo'), transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }))
  halo.position.set(dx, dy, dz - 0.2)
  halo.scale.set(1.8, 1.4, 1)
  k.root.add(halo)
  // чемодан многоженца: открыт, в нём «захваченные у дежурной жены ценные вещи»; рядом — серый в яблоках костюм
  const wives = k.group(dx, dy, dz)
  const leather = k.mat('#6a4428', { rough: 0.5 })
  const brass = k.mat('#c9a24a', { rough: 0.3, metal: 0.85 })
  const case_ = k.group(-0.42, -0.2, 0, { parent: wives, ry: 18 })
  k.box(0.56, 0.16, 0.36, leather, 0, 0, 0, { parent: case_ })
  const lid = k.group(0, 0.16, -0.18, { parent: case_, rx: -70 })
  k.box(0.56, 0.05, 0.36, leather, 0, 0, 0.18, { parent: lid })
  for (const s of [-1, 1]) k.box(0.04, 0.17, 0.37, k.mat('#3a2614', { rough: 0.6 }), s * 0.15, 0, 0, { parent: case_ })
  for (const [x, z] of [
    [-0.27, -0.17],
    [0.27, -0.17],
    [-0.27, 0.17],
    [0.27, 0.17],
  ] as const)
    k.box(0.04, 0.04, 0.04, brass, x, 0.12, z, { parent: case_ })
  // жемчуг, часы, серебряные ложки
  for (let i = 0; i < 9; i++) k.ball(0.012, k.mat('#f0ece2', { rough: 0.2 }), -0.15 + i * 0.03, 0.17, 0.02 + Math.sin(i) * 0.04, { parent: case_, seg: 6 })
  k.cyl(0.035, 0.035, 0.012, brass, 0.12, 0.165, 0.05, { parent: case_, seg: 12 })
  for (let i = 0; i < 3; i++) k.box(0.13, 0.008, 0.02, k.mat('#c8ccd0', { rough: 0.2, metal: 0.9 }), 0.12, 0.17, -0.08 + i * 0.03, { parent: case_, ry: 30 })
  // костюм на плечиках
  const suit = k.group(0.36, 0.25, -0.05, { parent: wives, rz: -6 })
  const dap = k.tex(dappleTex(), [0.3, 0.3], { rough: 0.9 })
  k.lathe(
    [
      [0.001, 0.02],
      [0.17, 0.0],
      [0.2, -0.05],
      [0.16, -0.25],
      [0.15, -0.5],
      [0.001, -0.5],
    ],
    dap,
    0,
    0,
    0,
    { parent: suit },
  ).scale.set(1, 1, 0.35)
  for (const s of [-1, 1]) k.cyl(0.045, 0.04, 0.42, dap, s * 0.2, -0.47, 0, { parent: suit, rz: s * 6, seg: 8 })
  k.box(0.44, 0.02, 0.02, k.mat('#6a4a2a', { rough: 0.7 }), 0, 0.02, 0, { parent: suit })
  rod(k, [0, 0.02, 0], [0, 0.1, 0], 0.004, brass, suit, 4)
  wives.visible = false
  // картина на мольберте
  const picture = k.group(dx, dy - 0.15, dz)
  const gilt = k.mat('#c9a24a', { rough: 0.35, metal: 0.75 })
  k.box(0.86, 0.56, 0.04, gilt, 0, 0, 0, { parent: picture })
  k.plane(0.76, 0.46, k.mat('#ffffff', { map: paintingTex(), rough: 0.9 }), 0, 0.28, 0.022, { parent: picture })
  k.plane(0.5, 0.06, k.mat('#ffffff', { map: titleTex(), rough: 0.5, metal: 0.3 }), 0, -0.05, 0.022, { parent: picture })
  for (const s of [-1, 1]) rod(k, [s * 0.3, -0.1, -0.04], [s * 0.42, -0.62, 0.12], 0.012, k.mat('#6a5038', { rough: 0.9 }), picture, 5)
  rod(k, [0, 0.55, -0.06], [0, -0.62, -0.3], 0.012, k.mat('#6a5038', { rough: 0.9 }), picture, 5)
  picture.visible = false
  // медаль «За усердие» на ленте
  const medal = k.group(dx - 0.45, dy, dz)
  const ribbon = k.group(0, 0.16, 0, { parent: medal })
  k.extrude(
    [
      [-0.05, 0.08],
      [0.05, 0.08],
      [0.05, -0.02],
      [0, -0.06],
      [-0.05, -0.02],
    ],
    0.01,
    k.mat(RED, { rough: 0.8 }),
    0,
    0,
    0.005,
    { parent: ribbon },
  )
  k.box(0.02, 0.1, 0.012, k.mat('#efe6d0', { rough: 0.8 }), 0, 0.0, 0.006, { parent: ribbon })
  k.cyl(0.07, 0.07, 0.012, k.mat('#d7a03a', { rough: 0.35, metal: 0.45 }), 0, 0, 0, { parent: medal, rx: 90, seg: 24 })
  const face = new THREE.Mesh(new THREE.CircleGeometry(0.06, 24), k.mat('#ffffff', { map: medalTex(), rough: 0.35, metal: 0.4 }))
  face.position.set(0, 0, 0.007)
  medal.add(face)
  medal.scale.setScalar(2)
  medal.visible = false
  return { wives, picture, medal, halo }
}

/** Лицо медали: «ЗА УСЕРДИЕ». */
function medalTex(): THREE.CanvasTexture {
  return canvasTex('dv-medal', 128, 128, (ctx, w) => {
    ctx.fillStyle = '#d7a03a'
    ctx.fillRect(0, 0, w, w)
    ctx.strokeStyle = '#8a6020'
    ctx.lineWidth = 4
    ctx.beginPath()
    ctx.arc(w / 2, w / 2, w / 2 - 6, 0, Math.PI * 2)
    ctx.stroke()
    fitText(ctx, 'ЗА', w / 2, w * 0.4, 26, w * 0.6, { font: SERIF, weight: 700, color: '#5a3a10' })
    fitText(ctx, 'УСЕРДИЕ', w / 2, w * 0.62, 20, w * 0.7, { font: SERIF, weight: 700, color: '#5a3a10' })
  })
}

// ───────────── снаружи: двор за задней стеной ─────────────

/** Стена дома со двора, приямок с лесенкой, навес; небо в двери. Видно с камеры out (сзади) и сквозь дверь/окошки. */
function outside(k: Kit): { sky: THREE.MeshBasicMaterial } {
  const g = k.group()
  const zo = ZB - T - 0.006
  const skinT = plaster('#ccb684', { worn: 1, key: 'sb-back' })
  // стена дома: от земли двора до карниза первого этажа, с проёмами двери и окошек
  const W = 12
  const holes: [number, number, number, number][] = [
    [DOOR.x + W / 2 - DOOR.w / 2, DOOR.y, DOOR.w, DOOR.h],
    ...WINS.map((cx) => [cx + W / 2 - WIN.w / 2, WIN.y, WIN.w, WIN.h] as [number, number, number, number]),
    // окна первого этажа особняка
    [DOOR.x + W / 2 - 0.58 + 1.0, GY + 1.5 + 0.75, 1.15, 2.1],
    [DOOR.x + W / 2 - 0.58 - 1.5, GY + 1.5 + 0.75, 1.15, 2.1],
    [DOOR.x + W / 2 - 0.58 + 3.5, GY + 1.5 + 0.75, 1.15, 2.1],
  ]
  // стена — «лицом» к двору (−Z): контур в плоскости XY, выдавлен к −Z от z
  wall(k, W, 7, k.tex(skinT, [4, 4], { rough: 0.95 }), -W / 2, 0, zo, holes, { parent: g, thick: 0.12 })
  // цоколь — в обход двери (её верх заходит в цоколь) и с проёмами окошек дворницкой: иначе изнутри
  // в двери и окошках видна его изнанка, а со двора проём закрыт
  const plinth = k.mat('#8a8272', { rough: 1 })
  const pz = zo - 0.124
  const dl = DOOR.x - DOOR.w / 2
  const dr = DOOR.x + DOOR.w / 2
  const PH = 1.5
  k.box(dl + W / 2, PH, 0.06, plinth, (dl - W / 2) / 2, GY, pz - 0.03, { parent: g })
  k.box(DOOR.w, GY + PH - (DOOR.y + DOOR.h), 0.06, plinth, DOOR.x, DOOR.y + DOOR.h, pz - 0.03, { parent: g })
  wall(k, W / 2 - dr, PH, plinth, dr, GY, pz, WINS.map((cx) => [cx - WIN.w / 2 - dr, WIN.y - GY, WIN.w, WIN.h] as [number, number, number, number]), { parent: g, thick: 0.06 })
  // приямок: дно на уровне порога, стенки кирпичные, ступени наверх
  const pit = { x0: DOOR.x - 0.6, x1: DOOR.x + 0.6, z0: zo - 0.12, z1: zo - 1.62 }
  const brick = k.mat('#7a5240', { rough: 1 })
  const stone = k.mat('#8e8676', { rough: 1 })
  k.box(1.2, 0.06, 1.5, k.mat('#2e2a26', { rough: 1 }), DOOR.x, DOOR.y - 0.06, (pit.z0 + pit.z1) / 2, { parent: g })
  for (const s of [-1, 1]) k.box(0.25, GY - DOOR.y + 0.25, 1.75, brick, DOOR.x + s * 0.725, DOOR.y - 0.05, (pit.z0 + pit.z1) / 2 - 0.12, { parent: g })
  for (let i = 0; i < 3; i++) {
    const top = DOOR.y + ((i + 1) * (GY - DOOR.y)) / 3.5
    k.box(1.2, top - DOOR.y + 0.06, 0.3, stone, DOOR.x, DOOR.y - 0.06, pit.z0 - 0.75 - i * 0.3, { parent: g })
  }
  // земля двора — в обход приямка
  const gm = k.texN(marketTex(), 3, 3, { rough: 1 })
  k.box(16, 0.3, 14, gm, 0, GY - 0.3, zo - 0.14 - 7 - 1.62 - 0.12 + 0.12, { parent: g })
  for (const s of [-1, 1]) k.box(7.3, 0.3, 1.62, gm, DOOR.x + s * (0.85 + 3.65), GY - 0.3, zo - 0.12 - 0.81, { parent: g })
  // навес над приямком
  k.box(1.9, 0.05, 2.0, k.texN(roofTin('#4a4c48'), 1, 1, { rough: 0.7, metal: 0.3 }), DOOR.x, GY + 0.95, zo - 0.95, { parent: g, rx: -9 })
  for (const s of [-1, 1]) rod(k, [DOOR.x + s * 0.8, GY + 0.95, zo - 0.1], [DOOR.x + s * 0.8, GY + 0.35, zo - 0.1], 0.02, k.mat('#24221f', { rough: 0.5, metal: 0.5 }), g, 5)
  // ручка звонка у двери снаружи
  rod(k, [DOOR.x - 0.52, GY - 0.15, zo - 0.08], [DOOR.x - 0.52, GY + 0.2, zo - 0.08], 0.008, k.mat('#3a2a20', { rough: 0.6, metal: 0.5 }), g, 4)
  k.ball(0.03, k.mat('#3a2a20', { rough: 0.6, metal: 0.5 }), DOOR.x - 0.52, GY - 0.17, zo - 0.08, { parent: g })
  // поленница и бочка во дворе
  for (let i = 0; i < 4; i++) k.cyl(0.07, 0.07, 1.5, k.mat('#7a6246', { rough: 1 }), DOOR.x + 2.6, GY + 0.07 + i * 0.14, zo - 2.6, { parent: g, rz: 90, seg: 6 })
  k.bake(g)
  // небо и двор в дверном проёме и окошках (для взгляда изнутри)
  const sky = new THREE.MeshBasicMaterial({ color: '#4a5a6c', fog: false })
  k.plane(14, 12, sky, 0, 4, zo - 12)
  return { sky }
}

// ───────────── куклы ─────────────

const STAND: Pose = { legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], sit: false, lean: 0, twist: 0, bow: 0, head: [0, 0, 0] }
const O_STATES = ['lie', 'up', 'push', 'aside', 'lock', 'talk', 'boots', 'pace', 'stand']
const T_STATES = ['sit', 'door', 'back', 'push', 'out']
const I_STATES = ['step', 'in', 'go', 'sit']
/** Высота ступени под точкой (x, z): у двери — площадка и две ступени, снаружи — дно приямка. */
function floorAt(x: number, z: number): number {
  if (Math.abs(x - DOOR.x) < STEP_W / 2 + 0.05) {
    if (z < ZB - 0.05) return DOOR.y
    if (z < ZB + 0.42) return DOOR.y
    if (z < ZB + 0.72) return DOOR.y * (2 / 3)
    if (z < ZB + 1.02) return DOOR.y / 3
  }
  return 0
}

interface Props {
  door: THREE.Group
  shoes: THREE.Group
  dream: ReturnType<typeof dreams>
}

function people(k: Kit, views: Record<string, View3D>, P: Props): void {
  const bare = doll(k, OSTAP_BARE, BENCH.x, 0, { ...STAND })
  const shod = doll(k, OSTAP, 0, 0, { ...STAND })
  const tikhon = doll(k, TIKHON, STOOL[0], STOOL[1], { sit: true, seat: 0.48 })
  const ipp = doll(k, IPPOLIT_DYED_COAT, DOOR.x, ZB - 0.85, { ...STAND, turn: 0 })
  for (const d of [bare, shod, tikhon, ipp]) d.root.visible = false
  k.talker('ostap', bare)
  k.talker('ostap', shod)
  k.talker('tikhon', tikhon)
  k.talker('ipp', ipp)
  let ostap: Doll = bare
  trackView(k, views.ostap, () => (ostap.root.visible ? ostap : null), { yawMax: 38 })
  trackView(k, views.tikhon, () => (tikhon.root.visible ? tikhon : null), { yawMax: 38, down: 0.02 })
  trackView(k, views.ipp, () => (ipp.root.visible ? ipp : null), { yawMax: 30, w: 1.45, h: 1.1 })
  // бумажный рубль в левой руке выставленного Тихона
  const ruble = inHand(k, tikhon, 'L', 0, -0.06, 0.04, [70, 0, 10])
  k.plane(0.12, 0.06, k.mat('#ffffff', { map: rubleTex(), rough: 0.9, side: THREE.DoubleSide }), 0, 0, 0, { parent: ruble })
  ruble.visible = false

  const cue = new Cue()
  let os = ''
  let ts = ''
  let is = ''
  let barefoot = true
  const lieDown = (d: Doll) => {
    // навзничь вдоль скамейки, головой к зрителю: ноги — к задней стене, голые ступни — за краем стола
    d.place(BENCH.x, BENCH.z0 + 0.07, 180).set({ ...STAND, armL: [168, 22, 128, 0], armR: [168, 22, 128, 0], head: [0, -14, 0] })
    d.root.rotation.x = -Math.PI / 2
    d.root.position.y = BENCH.h + 0.13
  }
  const stand = (d: Doll) => {
    d.root.rotation.x = 0
    d.root.position.y = floorAt(d.root.position.x, d.root.position.z)
  }
  const enterO = (s: string) => {
    const id = cue.next()
    const d = ostap
    stand(d)
    switch (s) {
      case 'lie':
        lieDown(d)
        break
      case 'up':
        // «живо вскочил и низко склонился перед Ипполитом Матвеевичем»
        d.place(-0.95, -0.95, turnTo(-0.95, -0.95, DOOR.x, ZB)).set({ ...STAND, bow: 42, armR: [70, 50, 10, 0], armL: ARMS.back, head: [0, 10, 0] })
        break
      case 'push':
        // обнял дворника и выставил за дверь
        d.place(DOOR.x + 0.05, ZB + 0.58, 180).set({ ...STAND, bow: 10, armL: [80, -30, 40, 0], armR: [80, -30, 40, 0], head: [0, 4, 0] })
        break
      case 'aside':
        // выставил — и отступил к стене у ступенек: в открытую дверь виден Тихон в приямке, с рублём
        d.place(-1.85, -1.55, turnTo(-1.85, -1.55, DOOR.x, ZB - 0.6)).set({ ...STAND, armR: [40, -10, 30, 0], armL: [20, 10, 20, 0], head: [6, 0, 0] })
        break
      case 'lock':
        d.place(DOOR.x + 0.08, ZB + 0.3, 180).set({ ...STAND, bow: 6, armR: [70, -6, 40, 0], armL: [60, -10, 50, 0], head: [0, 8, 0] })
        break
      case 'talk':
        // запер дверь и встал у ступенек — между гостем и дверью; гость «среди комнаты»
        d.place(-0.75, -1.05, turnTo(-0.75, -1.05, 0.1, -0.45)).set({ ...STAND, armR: [40, -20, 90, -30], armL: [-8, 26, 96, 30], head: [0, 0, 0] })
        break
      case 'boots':
        // «надел на голые ноги апельсинные штиблеты»: сидит на скамейке, нагнулся
        d.place(BENCH.x + 0.08, 0.42, 90).set({ sit: true, seat: BENCH.h + 0.02, bow: 38, armL: [60, 6, 20, 0], armR: [60, 6, 20, 0], head: [0, 20, 0] })
        break
      case 'pace': {
        // «прошелся по комнате и начал»
        const pts: [number, number][] = [
          [-0.75, 0.05],
          [1.1, 0.05],
        ]
        d.place(pts[0][0], pts[0][1], 90).set({ ...STAND, armL: [-8, 26, 96, 30], armR: [40, -20, 90, -30] })
        const loop = async (j: number): Promise<void> => {
          if (!cue.live(id)) return
          const [x, z] = pts[j % 2]
          await d.walkTo(x, z, 0.6)
          if (!cue.live(id)) return
          await d.pose({ turn: turnTo(x, z, BENCH.x, -0.62) }, 0.5)
          await d.wait(1.6)
          return loop(j + 1)
        }
        void loop(1)
        break
      }
      case 'stand':
        d.place(-0.45, -0.25, turnTo(-0.45, -0.25, BENCH.x, -0.62)).set({ ...STAND, armR: [30, -16, 80, -20], armL: [-8, 26, 96, 30], head: [0, 6, 0] })
        break
    }
  }
  const enterT = (s: string) => {
    ruble.visible = s === 'out'
    tikhon.root.position.y = 0
    switch (s) {
      case 'sit':
        tikhon.place(STOOL[0], STOOL[1]).set({ sit: true, seat: 0.48, turn: turnTo(STOOL[0], STOOL[1], BENCH.x, -0.2), bow: 10, armL: ARMS.lap, armR: [40, -10, 60, -10], head: [0, 4, 0] })
        break
      case 'door':
        // поплёлся к двери, открыл
        tikhon.place(DOOR.x - 0.1, ZB + 0.3, 180).set({ ...STAND, bow: 16, armR: [70, -6, 30, 0], armL: ARMS.down, head: [0, -6, 0] })
        tikhon.root.position.y = DOOR.y
        break
      case 'back':
        // «в сильнейшем замешательстве отступил» — со ступенек вбок, к печке: дверь и гость на виду,
        // а вскочивший Остап кланяется гостю, не задевая дворника
        tikhon.place(-0.42, -1.2, turnTo(-0.42, -1.2, DOOR.x, ZB)).set({ ...STAND, bow: -8, lean: 4, armR: [60, 30, 20, 0], armL: [40, 20, 40, 0], head: [0, -14, 0] })
        tikhon.root.position.y = floorAt(-0.42, -1.2)
        break
      case 'push':
        // «нежно обнял очумевшего дворника и выставил его за дверь»: через порог — в приямок
        tikhon.place(DOOR.x - 0.02, ZB + 0.24, 180).set({ ...STAND, bow: 4, armL: ARMS.down, armR: [30, 10, 30, 0], head: [12, -8, 0] })
        tikhon.root.position.y = DOOR.y
        void tikhon.walkTo(DOOR.x + 0.05, ZB - T - 0.42, 0.75)
        break
      case 'out':
        // за дверью, в приямке, лицом к двери (из дворницкой он виден в проёме): в левой руке зажат бумажный рубль
        tikhon.place(DOOR.x + 0.02, ZB - T - 0.5, 0).set({ ...STAND, bow: 12, armL: [62, -8, 72, 0], armR: ARMS.down, head: [22, 22, 0] })
        tikhon.root.position.y = DOOR.y
        break
    }
  }
  const enterI = (s: string) => {
    ipp.root.position.y = 0
    switch (s) {
      case 'step':
        // «На верхней ступеньке стоял Ипполит Матвеевич»: в дверном проёме, на пороге приямка
        ipp.place(DOOR.x, ZB - T - 0.22, 0).set({ ...STAND, bow: 13, armL: ARMS.down, armR: ARMS.down, head: [0, 2, 0] })
        ipp.root.position.y = DOOR.y
        break
      case 'in':
        ipp.place(0.1, -0.45, turnTo(0.1, -0.45, -0.75, -1.05)).set({ ...STAND, armL: ARMS.down, armR: [20, -10, 60, -20], head: [0, 0, 0] })
        break
      case 'go':
        // «я пойду» — шаг к двери, а у двери стоит Остап
        ipp.place(-0.15, -0.75, turnTo(-0.15, -0.75, DOOR.x, ZB)).set({ ...STAND, bow: 4, armL: ARMS.down, armR: ARMS.down, head: [0, -6, 0] })
        break
      case 'sit':
        // «расстегнул пальто… и сел на лавку, недружелюбно глядя на Бендера»
        ipp.place(BENCH.x + 0.05, -0.68, 90).set({ sit: true, seat: BENCH.h + 0.02, bow: 4, armL: ARMS.lap, armR: ARMS.lap, head: [8, -4, 0] })
        break
    }
  }
  k.flagHooks.push((f) => {
    barefoot = f.boots === 'floor'
    P.shoes.visible = barefoot
    const want = barefoot ? bare : shod
    const o = O_STATES.includes(f.ostap) ? f.ostap : ''
    const swapped = want !== ostap
    if (swapped) {
      ostap.root.visible = false
      ostap = want
    }
    bare.root.visible = o !== '' && ostap === bare
    shod.root.visible = o !== '' && ostap === shod
    if (o !== os || swapped) {
      os = o
      if (o) enterO(o)
    }
    const t = T_STATES.includes(f.tikhon) ? f.tikhon : ''
    tikhon.root.visible = t !== ''
    if (t !== ts) {
      ts = t
      if (t) enterT(t)
    }
    const i = I_STATES.includes(f.ipp) ? f.ipp : ''
    ipp.root.visible = i !== ''
    if (i !== is) {
      is = i
      if (i) enterI(i)
    }
    P.door.rotation.y = f.door === 'open' ? 1.75 : 0
    P.dream.wives.visible = f.dream === 'wives'
    P.dream.picture.visible = f.dream === 'picture'
    P.dream.medal.visible = f.dream === 'medal'
  })
  k.anim((t, dt) => {
    // идущая кукла поднимается на ступени
    for (const d of [bare, shod]) if (d.root.visible && d.root.rotation.x === 0) d.root.position.y += (floorAt(d.root.position.x, d.root.position.z) - d.root.position.y) * Math.min(1, dt * 10)
    if (os === 'lie') {
      // лежит, думает: голова поворачивается то к своду, то к дворнику; вид на говорящего — сбоку, как bench
      ostap.v.headY = Math.sin(t * 0.3) * 24
      Object.assign(views.ostap, views.bench)
    }
    if (os === 'pace' || os === 'talk' || os === 'stand') ostap.v.armR0 = 40 + Math.max(0, Math.sin(t * 1.7)) * 34
    if (os === 'talk' && ipp.root.visible) {
      // говорит — и поворачивается к гостю, куда бы тот ни шагнул (к двери — тоже)
      let d = turnTo(ostap.root.position.x, ostap.root.position.z, ipp.root.position.x, ipp.root.position.z) - (ostap.v.turn ?? 0)
      while (d > 180) d -= 360
      while (d < -180) d += 360
      ostap.v.turn = (ostap.v.turn ?? 0) + d * Math.min(1, dt * 2.5)
    }
    // говорящий стоит спиной к зрителю (к двери, к гостю) — кадр «через плечо» на дверь
    if (os === 'up' || os === 'push' || os === 'aside' || os === 'lock') Object.assign(views.ostap, views.door)
    if (ts === 'door' || ts === 'back' || ts === 'push') Object.assign(views.tikhon, views.door)
    if (ts === 'sit') {
      tikhon.v.armR0 = 40 + Math.sin(t * 2.1) * 20
      tikhon.v.headY = Math.sin(t * 0.6) * 14
    }
    if (ts === 'out') tikhon.v.headX = 22 + Math.sin(t * 0.8) * 4
    if (is === 'sit') ipp.v.headY = 8 + Math.sin(t * 0.4) * 6
    // задумки висят и покачиваются
    const any = P.dream.wives.visible || P.dream.picture.visible || P.dream.medal.visible
    P.dream.halo.material.opacity += ((any ? 0.55 : 0) - P.dream.halo.material.opacity) * Math.min(1, dt * 3)
    for (const g of [P.dream.wives, P.dream.picture, P.dream.medal]) {
      if (!g.visible) continue
      g.position.y = DREAM[1] + Math.sin(t * 0.9) * 0.03 - (g === P.dream.picture ? 0.15 : 0)
      g.rotation.y = Math.sin(t * 0.5) * (g === P.dream.medal ? 0.6 : 0.15)
    }
  })
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  // вечер: лампа на столе, печка; в окошках — синие сумерки двора
  evening: {
    sky: ['#0c1424', '#1d2c44', '#3e4e64'],
    sun: { dir: [0.3, 0.55, -0.78], color: '#8ea6c8', power: 0.8 },
    hemi: { sky: '#6a7286', ground: '#3a2c22', power: 0.62 },
    fog: { color: '#1c1a18', density: 0.006 },
    exposure: 1.5,
    sat: 0.46,
    lit: true,
    ink: '#0f0c0a',
    paper: '#efdfc4',
    vignette: 0.62,
  },
  night: {
    sky: ['#03060a', '#080e14', '#141e28'],
    sun: { dir: [0.3, 0.6, -0.74], color: '#6e84a0', power: 0.4 },
    hemi: { sky: '#3a4456', ground: '#1a1410', power: 0.45 },
    fog: { color: '#0e0c0a', density: 0.006 },
    exposure: 1.6,
    sat: 0.4,
    lit: true,
    ink: '#08060a',
    paper: '#e2d4bc',
    vignette: 0.7,
  },
  // утро (гл. VI–VII): свет из окошек, лампа погашена
  morning: {
    sky: ['#a6b4b8', '#d8d6c4', '#f0e4c8'],
    sun: { dir: [0.2, 0.42, -0.88], color: '#fff0d2', power: 2.6 },
    hemi: { sky: '#d6dcdc', ground: '#6a5644', power: 1.0 },
    fog: { color: '#cfc8b8', density: 0.005 },
    exposure: 1.32,
    sat: 0.44,
    vignette: 0.48,
  },
  day: {
    sky: ['#9fb0bc', '#cfd3cc', '#ece4cc'],
    sun: { dir: [-0.3, 0.6, -0.74], color: '#fff0d4', power: 2.8 },
    hemi: { sky: '#dcdccf', ground: '#6a5644', power: 1.05 },
    fog: { color: '#d6cfbd', density: 0.005 },
    exposure: 1.3,
    sat: 0.44,
    vignette: 0.45,
  },
}

const views: Record<string, View3D> = {
  wide: { at: [0, 1.28, -0.65], w: 6.9, h: 3.35 },
  room: { at: [0, 1.28, -0.65], w: 6.9, h: 3.35 },
  bench: { at: [BENCH.x + 0.25, 0.68, -0.1], w: 2.7, h: 1.65, yaw: 40, pitch: 14 },
  feet: { at: [BENCH.x + 0.05, 0.52, BENCH.z0 + 0.12], w: 1.3, h: 0.86, yaw: 86, pitch: 14 },
  boots: { at: [BENCH.x + 0.55, 0.06, BENCH.z0 + 0.15], w: 1.0, h: 0.7, yaw: 0, pitch: 70 },
  door: { at: [DOOR.x + 0.15, 1.5, ZB + 0.3], w: 2.7, h: 2.5, yaw: 6 },
  bell: { at: [DOOR.x + DOOR.w / 2 + 0.2, DOOR.y + DOOR.h - 0.05, ZB + 0.15], w: 0.8, h: 0.55, pitch: -4 },
  table: { at: [TABLE.x + 0.1, 0.95, TABLE.z], w: 2.0, h: 1.35, yaw: 24, pitch: 12 },
  stove: { at: [STOVE[0], 1.0, STOVE[2]], w: 1.9, h: 1.7, yaw: -8 },
  clock: { at: [CLOCK[0] + 0.05, 1.6, CLOCK[2]], w: 1.0, h: 1.15, yaw: 62 },
  bed: { at: [(BED.x0 + BED.x1) / 2 - 0.1, 0.8, (BED.z0 + BED.z1) / 2], w: 2.5, h: 1.65, yaw: -34, pitch: 12 },
  washstand: { at: [WASH[0] - 0.2, 1.2, WASH[2]], w: 1.4, h: 1.5, yaw: -55 },
  window: { at: [(WINS[0] + WINS[1]) / 2, 1.65, ZB + 0.2], w: 2.6, h: 1.3 },
  dream: { at: [DREAM[0] - 0.08, DREAM[1] - 0.05, DREAM[2]], w: 1.55, h: 1.1 },
  out: { at: [DOOR.x + 0.2, 1.7, ZB - T - 0.5], w: 2.8, h: 2.3, yaw: 180, pitch: 4 },
  ostap: { at: [BENCH.x, 0.9, 0], w: 1.35, h: 1.0 },
  tikhon: { at: [STOOL[0], 1.0, STOOL[1]], w: 1.35, h: 1.0 },
  ipp: { at: [DOOR.x, 2.0, ZB - T - 0.2], w: 1.45, h: 1.1 },
}

export const dvornik3d: Scene3D = {
  id: 'dvornik',
  title: 'Дворницкая',
  fov: 30,
  shadow: { center: [0, 1.2, -0.7], size: 5.5 },
  cast: [OSTAP_BARE, OSTAP, TIKHON, IPPOLIT_DYED_COAT],
  defaultTime: 'evening',
  times,
  build(k) {
    shell(k)
    const { door, bell } = doorway(k)
    bench(k)
    const lamp = table(k)
    const pend = clock(k)
    const glow = stove(k)
    stool(k)
    bed(k)
    washstand(k)
    const lampada = iconCorner(k)
    odds(k)
    const shoeG = shoes(k)
    const dream = dreams(k)
    const out = outside(k)
    const up = upstairs(k)
    people(k, views, { door, shoes: shoeG, dream })
    // свет: лампа на столе, печка, отсвет беленых стен, лампадка; днём — из окошек и двери
    const lampLight = new THREE.PointLight('#ffc27a', 2.6, 7, 1.4)
    lampLight.position.set(TABLE.x - 0.08, TABLE.h + 0.32, TABLE.z - 0.05)
    k.root.add(lampLight)
    const stoveLight = new THREE.PointLight('#ff8a40', 1.2, 3.2, 1.6)
    stoveLight.position.set(STOVE[0], 0.45, STOVE[2] + 0.4)
    k.root.add(stoveLight)
    const fill = new THREE.PointLight('#ffd8a8', 0.7, 9, 1.0)
    fill.position.set(0.6, 1.9, 0.6)
    k.root.add(fill)
    const winLight = new THREE.PointLight('#c8d4e0', 0, 5, 1.4)
    winLight.position.set((WINS[0] + WINS[1]) / 2, 1.8, ZB + 0.6)
    k.root.add(winLight)
    const lampHalo = k.puff('#ffd890', 0.55, TABLE.x - 0.08, TABLE.h + 0.3, TABLE.z - 0.05, 0.35)
    // снаружи, во дворе, — сумеречный свет неба (только у приямка: в комнату не достаёт)
    const yardLight = new THREE.PointLight('#a8b8d0', 0, 4.6, 1.1)
    yardLight.position.set(DOOR.x - 0.4, GY + 1.7, ZB - T - 1.9)
    k.root.add(yardLight)
    const pitLight = new THREE.PointLight('#b8c4d8', 0, 2.2, 1.2)
    pitLight.position.set(DOOR.x + 0.2, GY + 0.4, ZB - T - 1.0)
    k.root.add(pitLight)
    let lit = true
    k.timed.push((time, isLit) => {
      lit = isLit
      lamp.flame.visible = lit
      lampHalo.visible = lit
      ;(lamp.chimney.material as THREE.MeshStandardMaterial).emissiveIntensity = lit ? 0.35 : 0
      lampLight.intensity = lit ? 2.6 : 0
      fill.intensity = lit ? 0.7 : 0.25
      winLight.intensity = lit ? 0 : 2.4
      out.sky.color.set(time === 'evening' ? '#3e4e64' : time === 'night' ? '#0e1620' : '#c8ccc4')
      yardLight.intensity = time === 'evening' ? 5.5 : time === 'night' ? 2.6 : 0
      up.light.intensity = lit ? (time === 'night' ? 0.5 : 0.9) : 0.35
      pitLight.intensity = time === 'evening' ? 2.2 : time === 'night' ? 1.1 : 0
    })
    // звонок задёргался
    k.fx('bell', 1.6, (p) => {
      bell.rotation.z = Math.sin(p * 40) * 0.6 * (1 - p)
      bell.rotation.x = Math.sin(p * 31 + 1) * 0.3 * (1 - p)
    })
    k.anim((t) => {
      pend.rotation.z = Math.sin(t * 3.4) * 0.22
      const n = 0.5 * Math.sin(t * 13.1) + 0.3 * Math.sin(t * 23.7 + 1.3) + 0.2 * Math.sin(t * 5.3)
      lamp.flame.scale.set(1 - n * 0.05, 2.2 + n * 0.2, 1 - n * 0.05)
      if (lit) lampLight.intensity = 2.6 * (1 + n * 0.04)
      const s = 0.6 + 0.25 * Math.sin(t * 4.3) + 0.15 * Math.sin(t * 9.7)
      stoveLight.intensity = 1.2 * s
      for (const m of glow) m.scale.y = 0.8 + 0.4 * s
      lampada.scale.y = 1.8 * (1 + 0.12 * Math.sin(t * 7.3))
    })
    cameraRig(k, times, { refDist: 9, refZ: ZF })
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(dvornik3d.hotspots)) k.ball(0.025, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
  },
  views,
  hotspots: {
    bell: [DOOR.x + DOOR.w / 2 + 0.24, DOOR.y + DOOR.h - 0.02, ZB + 0.2],
    boots: [BENCH.x + 0.55, 0.1, BENCH.z0 + 0.14],
    stove: [STOVE[0], 0.85, STOVE[2] + 0.2],
    clock: [CLOCK[0] + 0.04, CLOCK[1] + 0.14, CLOCK[2]],
    table: [TABLE.x, TABLE.h + 0.05, TABLE.z + 0.2],
    window: [WINS[0], WIN.y + 0.3, ZB - 0.1],
  },
}

