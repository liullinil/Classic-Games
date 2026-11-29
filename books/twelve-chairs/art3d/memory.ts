// Воспоминание: гостиная в старгородском особняке Воробьянинова — в объёме.
// «Он отчетливо вспомнил гостиную в своем особняке, симметрично расставленную ореховую мебель с гнутыми
// ножками, начищенный восковой пол, старинный коричневый рояль и овальные черные рамочки с дагерротипами
// сановных родственников на стенах». Гарнитур «обитый английским ситцем»: «Диван, дюжина стульев и
// круглый столик о шести ножках. Мебель была превосходная, гамбсовская…»
// Из описи Коробейникова (гл. XI): рояль «Беккер», «вазы китайские, маркированные — четыре, французского
// завода "Севр"», гобелен «Пастушка», «диван с гнутой спинкой»; из гл. VIII — стены «утюженного мрамора»
// и «ореховый стул с гнутыми ножками, обитый светлым английским ситцем в цветочках».
// Тот самый стул — «между терракотовой лампой и камином».
//
// Флаг chair=1 — всё, кроме того самого стула, уходит в тень; сквозь ситец сиденья светятся брильянты.
// Свет: day — солнце из окон на улицу (по умолчанию: в сценарии время не задано); evening — свечи и камин.

import * as THREE from 'three'
import type { Scene3D, TimePreset } from '../../../src/stage3d/diorama'
import { type Flags, type Kit, type V3 } from '../../../src/stage3d/kit'
import { canvasTex, chintz, plaster, signTex, softDisc, speckle, stains } from '../../../src/stage3d/textures'
import { drape, glintSprite, marbleTex, oval, rect, rod, soft, taper, type P2 } from './bedroom'

const D2R = Math.PI / 180

// ───────────── размеры ─────────────

/** Комната: x от −XW до XW, задняя стена ZB, срез «четвёртой стены» ZF, высота H, толщина стен T. */
const XW = 5.0
const ZB = -3.2
const ZF = 2.0
const H = 4.1
const T = 0.4
/** Окна на улицу — в левой стене. */
const WINS = [-2.05, 0.55]
const WIN = { w: 1.25, y0: 0.72, y1: 3.32 }
/** Камин у задней стены справа, терракотовая лампа, тот самый стул между ними. */
const HEARTH = { x: 3.85, w: 1.5 }
const LAMP_AT: P2 = [2.12, -2.86]
const HERO: { x: number; z: number; turn: number } = { x: 2.74, z: -2.62, turn: -12 }
const PIANO = { x: -3.15, z: -1.72, turn: 46 }
const TABLE: P2 = [0, -1.72]

// ───────────── фактуры ─────────────

/** Начищенный восковой паркет — квадратами «в шашку». */
function parquetTex(): THREE.CanvasTexture {
  return canvasTex('mem-parquet', 256, 256, (ctx, w, h, rnd) => {
    const s = 64
    for (let y = 0; y < h; y += s)
      for (let x = 0; x < w; x += s) {
        const vert = ((x + y) / s) % 2 === 0
        for (let i = 0; i < 4; i++) {
          const k = 0.86 + rnd() * 0.24
          ctx.fillStyle = `rgb(${Math.round(176 * k)},${Math.round(124 * k)},${Math.round(70 * k)})`
          if (vert) ctx.fillRect(x + i * 16, y, 16, s)
          else ctx.fillRect(x, y + i * 16, s, 16)
          ctx.strokeStyle = 'rgba(40,22,8,0.18)'
          ctx.lineWidth = 0.8
          for (let j = 0; j < 4; j++) {
            ctx.beginPath()
            if (vert) {
              const xx = x + i * 16 + 2 + rnd() * 12
              ctx.moveTo(xx, y)
              ctx.bezierCurveTo(xx + 2, y + 20, xx - 2, y + 44, xx + 1, y + s)
            } else {
              const yy = y + i * 16 + 2 + rnd() * 12
              ctx.moveTo(x, yy)
              ctx.bezierCurveTo(x + 20, yy + 2, x + 44, yy - 2, x + s, yy + 1)
            }
            ctx.stroke()
          }
        }
        ctx.fillStyle = 'rgba(30,16,6,0.55)'
        for (let i = 0; i <= 4; i++) {
          if (vert) ctx.fillRect(x + i * 16 - 0.5, y, 1, s)
          else ctx.fillRect(x, y + i * 16 - 0.5, s, 1)
        }
      }
    // натёртый воском — светлые проходы
    stains(ctx, w, h, rnd, 10, 0.12, 0.7)
  })
}

/**
 * Дагерротип сановного родственника: зеркальная серебристая пластинка, мягкий поясной портрет
 * в три четверти — мундир с эполетами и звездой, бакенбарды, дама в чепце с кружевным воротником.
 */
function daguerreTex(kind: number): THREE.CanvasTexture {
  return canvasTex(`mem-dag:${kind}`, 96, 128, (ctx, w, h, rnd) => {
    const g = ctx.createRadialGradient(w * 0.5, h * 0.4, 4, w / 2, h / 2, w * 0.72)
    g.addColorStop(0, '#d6d3c8')
    g.addColorStop(0.55, '#b3afa3')
    g.addColorStop(1, '#6e6a60')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    ctx.filter = 'blur(1.3px)'
    const coat = '#3e3b35'
    const sk = '#cfcabd'
    const hair = '#55514a'
    const tilt = kind % 2 ? 1 : -1
    // плечи и сюртук (мундир, платье)
    ctx.fillStyle = coat
    ctx.beginPath()
    ctx.moveTo(w * 0.06, h)
    ctx.quadraticCurveTo(w * 0.1, h * 0.7, w * 0.5 + tilt * 3, h * 0.64)
    ctx.quadraticCurveTo(w * 0.9, h * 0.7, w * 0.94, h)
    ctx.closePath()
    ctx.fill()
    // шея и голова — чуть в повороте
    ctx.fillStyle = sk
    ctx.fillRect(w * 0.44 + tilt * 2, h * 0.5, w * 0.12, h * 0.15)
    ctx.beginPath()
    ctx.ellipse(w * 0.5 + tilt * 3, h * 0.43, w * 0.135, h * 0.125, tilt * 0.12, 0, Math.PI * 2)
    ctx.fill()
    // тень под скулой — объём
    ctx.fillStyle = 'rgba(70,66,58,0.35)'
    ctx.beginPath()
    ctx.ellipse(w * 0.5 + tilt * 3 - tilt * w * 0.07, h * 0.46, w * 0.05, h * 0.09, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = hair
    if (kind % 3 === 0) {
      // генерал: седой зачёс, эполеты с бахромой, звезда, воротник-стойка
      ctx.beginPath()
      ctx.ellipse(w * 0.5 + tilt * 3, h * 0.34, w * 0.14, h * 0.06, 0, Math.PI, 0)
      ctx.fill()
      ctx.fillStyle = '#d8d4c6'
      for (const s of [-1, 1]) {
        ctx.beginPath()
        ctx.ellipse(w * 0.5 + s * w * 0.3, h * 0.71, w * 0.08, h * 0.03, s * 0.25, 0, Math.PI * 2)
        ctx.fill()
        for (let i = 0; i < 5; i++) ctx.fillRect(w * 0.5 + s * w * 0.3 - 7 + i * 3.2, h * 0.73, 1.5, 6)
      }
      ctx.beginPath()
      ctx.arc(w * 0.38, h * 0.84, 4.5, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = '#2e2b26'
      ctx.fillRect(w * 0.4, h * 0.6, w * 0.2, h * 0.05)
    } else if (kind % 3 === 1) {
      // сановник с бакенбардами, в белом галстуке
      ctx.beginPath()
      ctx.ellipse(w * 0.5 + tilt * 3, h * 0.35, w * 0.14, h * 0.07, 0, Math.PI, 0)
      ctx.fill()
      ctx.fillStyle = 'rgba(85,81,74,0.85)'
      for (const s of [-1, 1]) {
        ctx.beginPath()
        ctx.ellipse(w * 0.5 + tilt * 3 + s * w * 0.11, h * 0.47, w * 0.045, h * 0.075, 0, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.fillStyle = '#e2ded2'
      ctx.beginPath()
      ctx.moveTo(w * 0.42, h * 0.62)
      ctx.lineTo(w * 0.58, h * 0.62)
      ctx.lineTo(w * 0.5, h * 0.74)
      ctx.closePath()
      ctx.fill()
    } else {
      // дама: гладкий пробор, чепец с лентами, кружевной воротник, брошь
      ctx.beginPath()
      ctx.ellipse(w * 0.5 + tilt * 3, h * 0.37, w * 0.17, h * 0.1, 0, Math.PI * 1.05, -0.05)
      ctx.fill()
      ctx.fillStyle = 'rgba(226,222,210,0.85)'
      ctx.beginPath()
      ctx.ellipse(w * 0.5 + tilt * 3, h * 0.31, w * 0.2, h * 0.06, 0, Math.PI, 0)
      ctx.fill()
      ctx.beginPath()
      ctx.ellipse(w * 0.5, h * 0.66, w * 0.17, h * 0.045, 0, 0, Math.PI)
      ctx.fill()
      ctx.fillStyle = '#2e2b26'
      ctx.beginPath()
      ctx.arc(w * 0.5, h * 0.7, 2.6, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.filter = 'none'
    // серебро тускнеет к краям, мелкие царапины
    const v = ctx.createRadialGradient(w / 2, h / 2, w * 0.3, w / 2, h / 2, w * 0.75)
    v.addColorStop(0, 'rgba(40,36,30,0)')
    v.addColorStop(1, 'rgba(40,36,30,0.55)')
    ctx.fillStyle = v
    ctx.fillRect(0, 0, w, h)
    speckle(ctx, w, h, rnd, 500, 0.1)
    stains(ctx, w, h, rnd, 3, 0.16, 0.4)
  })
}

/** Гобелен «Пастушка»: пастораль в выцветших шерстяных тонах. */
function tapestryTex(): THREE.CanvasTexture {
  return canvasTex('mem-tapestry', 256, 320, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#6c6a4a'
    ctx.fillRect(0, 0, w, h)
    const bx = 18
    const sky = ctx.createLinearGradient(0, bx, 0, h * 0.55)
    sky.addColorStop(0, '#b9b79a')
    sky.addColorStop(1, '#d8cfa8')
    ctx.fillStyle = sky
    ctx.fillRect(bx, bx, w - bx * 2, h * 0.55)
    ctx.fillStyle = '#7f8656'
    ctx.fillRect(bx, h * 0.5, w - bx * 2, h * 0.5 - bx)
    // деревья
    ctx.fillStyle = '#5b6340'
    for (const [x, y, r] of [
      [52, 130, 42],
      [78, 104, 36],
      [206, 120, 40],
      [180, 150, 30],
    ]) {
      ctx.beginPath()
      ctx.arc(x, y, r, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.fillStyle = '#4a3a28'
    ctx.fillRect(60, 150, 8, 60)
    ctx.fillRect(200, 150, 8, 60)
    // пастушка с посохом: розовое платье, белый передник
    ctx.fillStyle = '#c99086'
    ctx.beginPath()
    ctx.moveTo(110, 250)
    ctx.lineTo(150, 250)
    ctx.lineTo(138, 196)
    ctx.lineTo(122, 196)
    ctx.closePath()
    ctx.fill()
    ctx.fillStyle = '#eee6d0'
    ctx.fillRect(124, 206, 12, 40)
    ctx.fillStyle = '#e2c9a8'
    ctx.beginPath()
    ctx.arc(130, 186, 9, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#d8c070'
    ctx.beginPath()
    ctx.ellipse(130, 178, 14, 5, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.strokeStyle = '#5a4430'
    ctx.lineWidth = 3
    ctx.beginPath()
    ctx.moveTo(156, 252)
    ctx.lineTo(160, 176)
    ctx.arc(166, 176, 6, Math.PI, 0)
    ctx.stroke()
    // овечки
    ctx.fillStyle = '#ece6d4'
    for (const [x, y] of [
      [70, 262],
      [92, 274],
      [188, 266],
    ]) {
      ctx.beginPath()
      ctx.ellipse(x, y, 13, 8, 0, 0, Math.PI * 2)
      ctx.fill()
    }
    // кайма с цветами
    ctx.strokeStyle = '#a9824e'
    ctx.lineWidth = 4
    ctx.strokeRect(bx - 6, bx - 6, w - bx * 2 + 12, h - bx * 2 + 12)
    ctx.fillStyle = '#9b4b3c'
    for (let x = 10; x < w; x += 24) {
      ctx.beginPath()
      ctx.arc(x, 8, 3.5, 0, Math.PI * 2)
      ctx.arc(x, h - 8, 3.5, 0, Math.PI * 2)
      ctx.fill()
    }
    for (let i = 0; i < w; i += 2) {
      ctx.fillStyle = `rgba(0,0,0,${0.04 + rnd() * 0.05})`
      ctx.fillRect(i, 0, 1, h)
    }
    stains(ctx, w, h, rnd, 8, 0.18, 0.6)
  })
}

/** Фарфор: белый с кобальтовым цветочным поясом и позолотой. */
function porcelainTex(): THREE.CanvasTexture {
  return canvasTex('mem-porcelain', 128, 128, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#f2efe6'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#c9a24a'
    ctx.fillRect(0, 6, w, 3)
    ctx.fillRect(0, h - 10, w, 3)
    ctx.fillStyle = '#2a4a8a'
    ctx.fillRect(0, 14, w, 4)
    ctx.fillRect(0, h - 22, w, 4)
    for (let x = 8; x < w; x += 32) {
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2
        ctx.beginPath()
        ctx.ellipse(x + 8 + Math.cos(a) * 7, 64 + Math.sin(a) * 7, 5, 3, a, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.strokeStyle = '#2a4a8a'
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.moveTo(x + 16, 72)
      ctx.quadraticCurveTo(x + 28, 92, x + 22, 104)
      ctx.stroke()
    }
    speckle(ctx, w, h, rnd, 200, 0.05)
  })
}

/** Ноты на пюпитре. */
function musicTex(): THREE.CanvasTexture {
  return canvasTex('mem-music', 128, 96, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#efe6cc'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = '#3a342c'
    ctx.lineWidth = 0.8
    for (let s = 0; s < 4; s++)
      for (let l = 0; l < 5; l++) {
        ctx.beginPath()
        ctx.moveTo(8, 12 + s * 21 + l * 2.6)
        ctx.lineTo(w - 8, 12 + s * 21 + l * 2.6)
        ctx.stroke()
      }
    ctx.fillStyle = '#2a241e'
    for (let s = 0; s < 4; s++)
      for (let x = 16; x < w - 10; x += 7 + rnd() * 6) {
        ctx.beginPath()
        ctx.ellipse(x, 12 + s * 21 + rnd() * 10, 1.8, 1.3, -0.4, 0, Math.PI * 2)
        ctx.fill()
      }
  })
}

/** Циферблат каминных часов — римские цифры. */
function clockTex(): THREE.CanvasTexture {
  return canvasTex('mem-clock', 128, 128, (ctx, w) => {
    const c = w / 2
    ctx.fillStyle = '#f4efe2'
    ctx.beginPath()
    ctx.arc(c, c, c - 2, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#1c1915'
    ctx.font = "bold 14px 'Old Standard TT', Georgia, serif"
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    const R = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI']
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2
      ctx.fillText(R[i], c + Math.sin(a) * (c - 16), c - Math.cos(a) * (c - 16))
    }
    ctx.lineCap = 'round'
    ctx.strokeStyle = '#1c1915'
    ctx.lineWidth = 4
    ctx.beginPath()
    ctx.moveTo(c, c)
    ctx.lineTo(c + Math.sin(2.1) * 26, c - Math.cos(2.1) * 26)
    ctx.stroke()
    ctx.lineWidth = 2.5
    ctx.beginPath()
    ctx.moveTo(c, c)
    ctx.lineTo(c + Math.sin(5.6) * 40, c - Math.cos(5.6) * 40)
    ctx.stroke()
  })
}

/** Бахрома абажура (прозрачные промежутки). */
function fringeTex(): THREE.CanvasTexture {
  return canvasTex('mem-fringe', 128, 32, (ctx, w, h) => {
    ctx.fillStyle = '#d9c39a'
    ctx.fillRect(0, 0, w, 6)
    for (let x = 1; x < w; x += 3) ctx.fillRect(x, 6, 1.6, h - 8)
    for (let x = 4; x < w; x += 12) {
      ctx.beginPath()
      ctx.arc(x, h - 3, 2.4, 0, Math.PI * 2)
      ctx.fill()
    }
  })
}

// ───────────── гамбсовский стул ─────────────

interface ChairMats {
  wood: THREE.Material
  dark: THREE.Material
  cloth: THREE.Material
  brass: THREE.Material
}

/**
 * Гамбсовский стул эпохи Александра Второго: «ореховый стул с гнутыми ножками, обитый светлым английским
 * ситцем в цветочках». Передние ножки-кабриоли с коленом и копытцем, задние — саблей, спинка-медальон
 * с резным навершием, сиденье с выпуклым передом, обивка на медных гвоздиках. Лицом к +Z.
 * Возвращает подушку сиденья (у того самого стула она станет прозрачной).
 */
function gambs(k: Kit, g: THREE.Object3D, M: ChairMats): THREE.Mesh {
  // кабриоли: колено вперёд и наружу, тонкая щиколотка, копытце
  for (const s of [-1, 1]) {
    taper(
      k,
      [
        [s * 0.215, 0.43, 0.205],
        [s * 0.236, 0.37, 0.238],
        [s * 0.232, 0.28, 0.236],
        [s * 0.205, 0.16, 0.214],
        [s * 0.198, 0.06, 0.22],
        [s * 0.21, 0.012, 0.25],
      ],
      (t) => (t < 0.18 ? 0.024 + t * 0.04 : t < 0.8 ? 0.031 - (t - 0.18) * 0.03 : 0.0124 + (t - 0.8) * 0.03),
      M.wood,
      { parent: g, seg: 30, sides: 8 },
    )
    k.ball(0.022, M.wood, s * 0.21, 0.016, 0.255, { parent: g, scale: [1, 0.6, 1.25], seg: 10 })
    // задние ножки — саблей назад
    taper(
      k,
      [
        [s * 0.19, 0.43, -0.175],
        [s * 0.197, 0.26, -0.205],
        [s * 0.205, 0.0, -0.27],
      ],
      (t) => 0.02 - t * 0.006,
      M.dark,
      { parent: g, seg: 14, sides: 7 },
    )
  }
  // царга: выпуклый перед, скошенные бока
  const seat: P2[] = []
  for (let i = 0; i <= 12; i++) {
    const t = i / 12
    const x = -0.235 + t * 0.47
    seat.push([x, -0.235 - 0.02 * Math.sin(Math.PI * t)])
  }
  seat.push([0.205, 0.19], [-0.205, 0.19])
  k.extrude(seat, 0.075, M.wood, 0, 0.43, 0, { parent: g, rx: -90 })
  // резная накладка-картуш посреди передней царги
  k.ball(0.022, M.dark, 0, 0.395, 0.256, { parent: g, scale: [1.5, 0.75, 0.35], seg: 10 })
  // мягкое сиденье, обитое ситцем
  const cushion = soft(k, 0.46, 0.07, 0.43, 0.03, M.cloth, 0, 0.428, 0.01, g)
  // медные гвоздики по краю обивки
  for (let i = 0; i <= 14; i++) {
    const t = i / 14
    const x = -0.225 + t * 0.45
    k.ball(0.0055, M.brass, x, 0.432, 0.248 + 0.02 * Math.sin(Math.PI * t), { parent: g, seg: 5 })
  }
  for (const s of [-1, 1])
    for (let i = 1; i < 8; i++) {
      const t = i / 8
      k.ball(0.0055, M.brass, s * (0.232 - t * 0.026), 0.432, 0.23 - t * 0.41, { parent: g, seg: 5 })
    }
  // спинка-медальон: рама и обитая ситцем подушка, чуть откинута назад
  const back = k.group(0, 0.47, -0.19, { parent: g, rx: -8 })
  const frame: V3[] = [
    [-0.185, 0.02, 0],
    [-0.208, 0.14, 0],
    [-0.214, 0.3, 0],
    [-0.19, 0.42, 0],
    [-0.11, 0.49, 0],
    [0, 0.512, 0],
    [0.11, 0.49, 0],
    [0.19, 0.42, 0],
    [0.214, 0.3, 0],
    [0.208, 0.14, 0],
    [0.185, 0.02, 0],
  ]
  taper(k, frame, 0.017, M.wood, { parent: back, seg: 80, sides: 8 })
  rod(k, [-0.19, 0.02, 0], [0.19, 0.02, 0], 0.016, M.wood, back, 8)
  const pad: P2[] = []
  for (let i = 0; i <= 20; i++) {
    const a = Math.PI * (i / 20)
    pad.push([-Math.cos(a) * 0.168, 0.3 + Math.sin(a) * 0.17])
  }
  pad.push([0.17, 0.05], [-0.17, 0.05])
  k.extrude(pad, 0.016, M.cloth, 0, 0, 0.012, { parent: back, bevel: 0.012 })
  k.extrude(pad, 0.01, M.dark, 0, 0, -0.012, { parent: back })
  // резное навершие: раковина-рокайль с завитками
  k.ball(0.034, M.wood, 0, 0.53, 0.004, { parent: back, scale: [1.5, 0.9, 0.55], seg: 12 })
  k.ball(0.016, M.dark, 0, 0.565, 0.006, { parent: back, scale: [1.2, 1, 0.6], seg: 8 })
  for (const s of [-1, 1]) {
    const curl = new THREE.Mesh(new THREE.TorusGeometry(0.016, 0.006, 6, 12, Math.PI * 1.5), M.wood)
    curl.position.set(s * 0.064, 0.51, 0.004)
    curl.rotation.z = s > 0 ? 0 : Math.PI
    curl.castShadow = true
    back.add(curl)
  }
  return cushion
}

// ───────────── зал ─────────────

function room(k: Kit): void {
  const g = k.group()
  const wallTex = marbleTex('mem-wall', '#ddc9a3', '#a98c60', 7, 3)
  const wall = (w: number, h: number) => k.texN(wallTex, w / 1.4, h / 1.4, { rough: 0.36 })
  const dadoTex = marbleTex('mem-dado', '#8c6a46', '#4e3622', 9)
  const W = 2 * XW + 2 * T
  // задняя стена
  k.box(W, H + 0.1, T, wall(W, H), 0, 0, ZB - T / 2, { parent: g })
  // левая стена с двумя окнами на улицу
  const D = ZF - ZB
  // (поворот −90°: контур ложится вдоль Z, толщина уходит к +X — от наружной грани к комнате)
  const holes = WINS.map((z) => rect(z - WIN.w / 2 - (ZB - T), WIN.y0, WIN.w, WIN.y1 - WIN.y0))
  k.extrude(rect(0, 0, D + T, H + 0.1), T, k.tex(wallTex, [1.4, 1.4], { rough: 0.36 }), -XW - T, 0, ZB - T, { parent: g, ry: -90, holes })
  // правая стена
  k.box(T, H + 0.1, D + T, wall(D, H), XW + T / 2, 0, (ZF + ZB - T) / 2, { parent: g })
  // начищенный восковой паркет
  k.box(W, 0.08, D + T, k.texN(parquetTex(), W / 1.28, (D + T) / 1.28, { rough: 0.26 }), 0, -0.08, (ZF + ZB - T) / 2, { parent: g })
  // потолок с карнизом и розеткой
  k.box(W, 0.12, D + T, k.texN(plaster('#efe8d8', { worn: 0.3, key: 'mem-ceil' }), 4, 3, { rough: 1 }), 0, H, (ZF + ZB - T) / 2, { parent: g })
  const white = k.mat('#ece4d0', { rough: 0.7 })
  const gilt = k.mat('#c9a24a', { rough: 0.32, metal: 0.8 })
  const along = (y: number, hgt: number, dep: number, m: THREE.Material) => {
    k.box(2 * XW, hgt, dep, m, 0, y, ZB + dep / 2, { parent: g })
    for (const s of [-1, 1]) k.box(dep, hgt, D, m, s * (XW - dep / 2), y, (ZF + ZB) / 2, { parent: g })
  }
  along(H - 0.14, 0.14, 0.1, white)
  along(H - 0.22, 0.06, 0.15, white)
  along(H - 0.25, 0.03, 0.17, gilt)
  along(H - 0.62, 0.035, 0.03, gilt)
  // панели нижнего пояса тёмного мрамора, поручень и плинтус
  const dado = (w: number) => k.texN(dadoTex, w / 1.2, 1, { rough: 0.3 })
  k.box(2 * XW, 0.86, 0.02, dado(2 * XW), 0, 0, ZB + 0.01, { parent: g })
  k.box(0.02, 0.86, D, dado(D), XW - 0.01, 0, (ZF + ZB) / 2, { parent: g })
  for (const [a, b] of [
    [ZB, WINS[0] - WIN.w / 2],
    [WINS[0] + WIN.w / 2, WINS[1] - WIN.w / 2],
    [WINS[1] + WIN.w / 2, ZF],
  ])
    k.box(0.02, 0.86, b - a, dado(b - a), -XW + 0.01, 0, (a + b) / 2, { parent: g })
  along(0.86, 0.04, 0.05, white)
  along(0, 0.16, 0.04, k.mat('#3e2a1a', { rough: 0.5 }))
  // потолочная розетка
  k.lathe(
    [
      [0.001, 0],
      [0.42, 0],
      [0.4, -0.03],
      [0.3, -0.05],
      [0.18, -0.06],
      [0.08, -0.09],
      [0.001, -0.1],
    ],
    white,
    TABLE[0],
    H,
    TABLE[1],
    { parent: g },
  )
  // окна: глубокие откосы, белые рамы, фрамуги
  const frame = k.mat('#eee8d8', { rough: 0.6 })
  for (const z of WINS) {
    const wg = k.group(-XW, 0, z, { parent: g })
    const hh = WIN.y1 - WIN.y0
    for (const s of [-1, 1]) k.box(T, hh, 0.02, white, -T / 2, WIN.y0, s * (WIN.w / 2 - 0.01), { parent: wg })
    k.box(T, 0.02, WIN.w, white, -T / 2, WIN.y1 - 0.02, 0, { parent: wg })
    k.box(T + 0.1, 0.04, WIN.w + 0.1, white, -T / 2 + 0.05, WIN.y0 - 0.04, 0, { parent: wg })
    const fx = -T * 0.55
    for (const s of [-1, 1]) k.box(0.07, hh, 0.07, frame, fx, WIN.y0, s * (WIN.w / 2 - 0.035), { parent: wg })
    k.box(0.07, 0.07, WIN.w, frame, fx, WIN.y0, 0, { parent: wg })
    k.box(0.07, 0.07, WIN.w, frame, fx, WIN.y1 - 0.07, 0, { parent: wg })
    k.box(0.06, 0.06, WIN.w, frame, fx, WIN.y0 + hh * 0.72, 0, { parent: wg })
    k.box(0.05, hh * 0.72, 0.05, frame, fx, WIN.y0, 0, { parent: wg })
    for (const y of [WIN.y0 + hh * 0.36]) k.box(0.04, 0.04, WIN.w, frame, fx, y, 0, { parent: wg })
    k.plane(WIN.w - 0.04, hh - 0.04, k.mat('#d2dedc', { rough: 0.06, metal: 0.2, transparent: true, opacity: 0.14 }), fx - 0.01, WIN.y0 + hh / 2, 0, { parent: wg, ry: 90 })
  }
  k.bake(g)
  // за окнами — улица: дом напротив и липа (видны мельком)
  const out = k.group(-XW - 7, 0, -1)
  k.box(1, 9, 22, k.mat('#cfc2a4', { rough: 1 }), 0, -1, 0, { parent: out, cast: false })
  for (const z of [-6, -2.5, 1, 4.5]) k.box(0.1, 1.9, 1.1, k.mat('#5a5850', { rough: 0.3 }), 0.5, 1.2, z, { parent: out, cast: false })
  k.box(14, 0.1, 30, k.mat('#8d8270', { rough: 1 }), 4, -1.0, 0, { parent: out, cast: false })
  k.bake(out)
}

/** Тяжёлые малиновые портьеры с кистями, кисея, золочёный карниз — у каждого окна. */
function drapes(k: Kit): void {
  const velvet = k.mat('#7a2a20', { rough: 0.85, side: THREE.DoubleSide })
  const tassel = k.mat('#c9a24a', { rough: 0.4, metal: 0.6 })
  const sheer = new THREE.MeshStandardMaterial({ color: '#f6f1e2', transparent: true, opacity: 0.42, side: THREE.DoubleSide, roughness: 1, depthWrite: false })
  for (const z of WINS) {
    const x = -XW + 0.06
    const hh = WIN.y1 + 0.25
    drape(k, WIN.w + 0.1, WIN.y1 - WIN.y0 + 0.1, 6, 0.012, sheer, x + 0.04, WIN.y1 + 0.08, z, { ry: 90 })
    for (const s of [-1, 1]) {
      const zz = z + s * (WIN.w / 2 + 0.12)
      drape(k, 0.62, hh, 4, 0.05, velvet, x + 0.1, hh + 0.02, zz, { ry: 90, gather: 0.45 })
      k.ball(0.04, tassel, x + 0.17, 1.15, zz - s * 0.06, { scale: [1, 1.6, 1] })
      rod(k, [x + 0.17, 1.25, zz - s * 0.06], [x + 0.17, 1.4, zz - s * 0.16], 0.008, tassel)
    }
    // ламбрекен и карниз
    drape(k, WIN.w + 0.9, 0.42, 5, 0.035, velvet, x + 0.16, WIN.y1 + 0.42, z, { ry: 90 })
    k.box(0.12, 0.12, WIN.w + 1.0, k.mat('#c9a24a', { rough: 0.3, metal: 0.8 }), x + 0.1, WIN.y1 + 0.4, z)
  }
}

/** Диван с гнутой спинкой — посередине у задней стены. */
function sofa(k: Kit, M: ChairMats): void {
  const g = k.group(0, 0, ZB + 0.42)
  const L = 2.0
  for (const x of [-0.92, -0.32, 0.32, 0.92])
    taper(
      k,
      [
        [x, 0.4, 0.27],
        [x * 1.02, 0.33, 0.3],
        [x, 0.18, 0.28],
        [x, 0.06, 0.282],
        [x * 1.01, 0.012, 0.31],
      ],
      (t) => (t < 0.2 ? 0.026 + t * 0.03 : 0.032 - t * 0.02),
      M.wood,
      { parent: g, seg: 24, sides: 8 },
    )
  for (const x of [-0.92, 0.92]) taper(k, [[x, 0.4, -0.24], [x, 0.0, -0.3]], 0.02, M.dark, { parent: g, sides: 7 })
  // царга с выпуклым передом, сиденье, гвоздики
  const front: P2[] = []
  for (let i = 0; i <= 20; i++) {
    const t = i / 20
    front.push([-L / 2 + t * L, -0.3 - 0.03 * Math.sin(Math.PI * t)])
  }
  front.push([L / 2, 0.26], [-L / 2, 0.26])
  k.extrude(front, 0.085, M.wood, 0, 0.42, 0, { parent: g, rx: -90 })
  soft(k, L - 0.04, 0.09, 0.56, 0.035, M.cloth, 0, 0.415, -0.02, g)
  for (let i = 0; i <= 40; i++) {
    const t = i / 40
    k.ball(0.0055, M.brass, -L / 2 + 0.02 + t * (L - 0.04), 0.42, 0.31 + 0.03 * Math.sin(Math.PI * t), { parent: g, seg: 5 })
  }
  // гнутая спинка: подъём к середине, резной гребень
  const back: P2[] = [[-L / 2 + 0.05, 0.0]]
  for (let i = 0; i <= 24; i++) {
    const t = i / 24
    const x = -L / 2 + 0.05 + t * (L - 0.1)
    back.push([x, 0.42 + 0.16 * Math.pow(Math.sin(Math.PI * t), 1.6)])
  }
  back.push([L / 2 - 0.05, 0.0])
  const bg = k.group(0, 0.48, -0.26, { parent: g, rx: -9 })
  k.extrude(back, 0.06, M.cloth, 0, 0, 0.02, { parent: bg, bevel: 0.015 })
  k.extrude(back, 0.03, M.dark, 0, 0, -0.04, { parent: bg })
  const crest: V3[] = back.slice(1, -1).map(([x, y]) => [x, y + 0.03, 0.0] as V3)
  taper(k, crest, 0.02, M.wood, { parent: bg, seg: 90, sides: 8 })
  k.ball(0.045, M.wood, 0, 0.64, 0.01, { parent: bg, scale: [1.6, 0.9, 0.55], seg: 12 })
  // подлокотники-завитки
  for (const s of [-1, 1]) {
    taper(
      k,
      [
        [s * (L / 2 - 0.02), 0.48, -0.24],
        [s * (L / 2 + 0.02), 0.68, -0.12],
        [s * (L / 2 + 0.04), 0.66, 0.12],
        [s * (L / 2 + 0.02), 0.58, 0.28],
        [s * (L / 2 - 0.01), 0.44, 0.3],
      ],
      0.028,
      M.wood,
      { parent: g, seg: 40, sides: 9 },
    )
    k.ball(0.04, M.wood, s * (L / 2 + 0.03), 0.6, 0.3, { parent: g, scale: [0.8, 1, 1], seg: 10 })
    soft(k, 0.12, 0.2, 0.5, 0.04, M.cloth, s * (L / 2 - 0.06), 0.47, 0.0, g)
  }
}

/** «Круглый столик о шести ножках» и ваза с розами. */
function table(k: Kit, M: ChairMats): void {
  const g = k.group(TABLE[0], 0, TABLE[1])
  k.cyl(0.5, 0.5, 0.035, M.wood, 0, 0.72, 0, { parent: g, seg: 40 })
  const edge = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.018, 8, 48), M.wood)
  edge.rotation.x = Math.PI / 2
  edge.position.y = 0.737
  edge.castShadow = true
  g.add(edge)
  k.cyl(0.44, 0.44, 0.09, M.dark, 0, 0.63, 0, { parent: g, seg: 36 })
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + Math.PI / 6
    const c = Math.cos(a)
    const s = Math.sin(a)
    taper(
      k,
      [
        [c * 0.36, 0.64, s * 0.36],
        [c * 0.42, 0.52, s * 0.42],
        [c * 0.38, 0.3, s * 0.38],
        [c * 0.36, 0.08, s * 0.36],
        [c * 0.41, 0.012, s * 0.41],
      ],
      (t) => (t < 0.25 ? 0.026 + t * 0.03 : 0.034 - t * 0.024),
      M.wood,
      { parent: g, seg: 24, sides: 8 },
    )
  }
  // ваза с розами
  const vase = k.mat('#ffffff', { map: porcelainTex(), rough: 0.25 })
  k.lathe(
    [
      [0.001, 0],
      [0.05, 0],
      [0.075, 0.08],
      [0.06, 0.17],
      [0.04, 0.2],
      [0.055, 0.23],
      [0.001, 0.22],
    ],
    vase,
    0,
    0.755,
    0,
    { parent: g },
  )
  const leaf = k.mat('#4d7a52', { rough: 0.8 })
  const rose = k.mat('#c8321f', { rough: 0.7 })
  const pale = k.mat('#e2705a', { rough: 0.7 })
  for (let i = 0; i < 9; i++) {
    const a = i * 2.39
    const r = 0.04 + (i % 3) * 0.03
    const p: V3 = [Math.cos(a) * r, 1.05 + (i % 4) * 0.03, Math.sin(a) * r]
    rod(k, [0, 0.95, 0], p, 0.003, leaf, g, 4)
    k.ball(0.028, i % 3 ? rose : pale, p[0], p[1], p[2], { parent: g, seg: 8 })
    k.ball(0.03, leaf, p[0] * 1.3, p[1] - 0.06, p[2] * 1.3, { parent: g, scale: [1, 0.4, 0.7], seg: 6 })
  }
}

/** Старинный коричневый рояль «Беккер» с поднятой крышкой; стул у клавиатуры ставится отдельно. */
function piano(k: Kit): void {
  const g = k.group(PIANO.x, 0, PIANO.z, { ry: PIANO.turn })
  const body = k.mat('#4a2a18', { rough: 0.22, metal: 0.05 })
  const bodyD = k.mat('#2c180c', { rough: 0.3 })
  const brass = k.mat('#c9a24a', { rough: 0.3, metal: 0.85 })
  // контур корпуса сверху: прямой басовый бок, гнутый дискантовый, круглый хвост
  const W = 1.45
  const top: P2[] = [
    [-W / 2, 0],
    [W / 2, 0],
    [W / 2, 0.36],
    [W / 2 - 0.08, 0.62],
    [W / 2 - 0.3, 0.92],
    [W / 2 - 0.46, 1.2],
    [W / 2 - 0.5, 1.48],
    [W / 2 - 0.6, 1.74],
    [W / 2 - 0.8, 1.9],
    [-W / 2 + 0.3, 1.94],
    [-W / 2 + 0.08, 1.86],
    [-W / 2, 1.7],
  ]
  k.extrude(top, 0.3, body, 0, 0.94, 0, { parent: g, rx: -90, bevel: 0.01 })
  // откинутая на подпорке крышка
  const lid = k.group(-W / 2, 0.955, 0, { parent: g, rz: 38 })
  k.extrude(
    top.map(([x, y]) => [x + W / 2, y] as P2),
    0.02,
    body,
    0,
    0,
    0,
    { parent: lid, rx: -90 },
  )
  rod(k, [W / 2 - 0.25, 0.94, -1.05], [W / 2 - 0.25 - 0.62 * Math.cos(38 * D2R) * 0.55, 0.94 + 0.84, -1.05], 0.008, bodyD, g)
  // клавиатура
  k.box(W, 0.12, 0.3, body, 0, 0.66, 0.15, { parent: g })
  k.box(W - 0.16, 0.025, 0.16, k.mat('#efe6cc', { rough: 0.35 }), 0, 0.78, 0.2, { parent: g })
  for (let i = 0; i < 36; i++) {
    if ([2, 6, 9, 13].includes(i % 14) || i % 14 === 0) continue
    k.box(0.012, 0.016, 0.09, bodyD, -W / 2 + 0.1 + i * 0.035, 0.8, 0.16, { parent: g })
  }
  for (const s of [-1, 1]) k.box(0.08, 0.16, 0.32, body, s * (W / 2 - 0.04), 0.66, 0.15, { parent: g })
  // пюпитр с нотами и надпись на крышке клавиатуры
  const desk = k.group(0, 0.95, -0.06, { parent: g, rx: -16 })
  k.box(0.6, 0.26, 0.02, body, 0, 0, 0, { parent: desk })
  k.plane(0.42, 0.24, k.mat('#ffffff', { map: musicTex(), rough: 0.9 }), 0, 0.13, 0.012, { parent: desk })
  k.plane(0.36, 0.05, k.mat('#ffffff', { map: signTex('mem-becker', 1.4, 0.2, [{ text: 'J. BECKER', size: 0.11, color: '#d7b26a', serif: true, ls: 0.24 }], { bg: '#3a2214', worn: 0.2 }), rough: 0.4 }), 0, 0.84, 0.305, { parent: g, rx: -20 })
  // точёные ножки с медными колёсиками и лира с педалями
  for (const [x, z] of [
    [-W / 2 + 0.12, 0.12],
    [W / 2 - 0.12, 0.12],
    [-W / 2 + 0.35, 1.7],
  ]) {
    k.lathe(
      [
        [0.04, 0.02],
        [0.05, 0.12],
        [0.04, 0.3],
        [0.055, 0.42],
        [0.05, 0.6],
        [0.07, 0.64],
        [0.001, 0.64],
      ],
      body,
      x,
      0,
      -z,
      { parent: g },
    )
    k.ball(0.03, brass, x, 0.025, -z, { parent: g })
  }
  k.box(0.22, 0.48, 0.05, body, 0, 0.12, -0.3, { parent: g })
  for (const x of [-0.05, 0, 0.05]) k.box(0.025, 0.012, 0.1, brass, x, 0.07, -0.24, { parent: g })
  // подсвечник на крышке клавиатуры
  k.cyl(0.03, 0.04, 0.02, brass, W / 2 - 0.2, 0.94, -0.12, { parent: g })
  k.cyl(0.012, 0.012, 0.16, brass, W / 2 - 0.2, 0.96, -0.12, { parent: g })
  k.cyl(0.01, 0.01, 0.1, k.mat('#f1ead6', { rough: 0.6 }), W / 2 - 0.2, 1.12, -0.12, { parent: g })
  k.bake(g)
}

/** Камин белого мрамора, зеркало в золочёной раме, часы и «китайские» вазы «завода Севр». */
function hearth(k: Kit): THREE.Group {
  const g = k.group(HEARTH.x, 0, ZB)
  const marble = k.tex(marbleTex('mem-hearth', '#f0ece2', '#9c968a', 12), [0.7, 0.7], { rough: 0.25 })
  const black = k.mat('#120d0a', { rough: 0.9 })
  const iron = k.mat('#25211e', { rough: 0.5, metal: 0.5 })
  const gilt = k.mat('#c9a24a', { rough: 0.3, metal: 0.85 })
  const w = HEARTH.w
  for (const s of [-1, 1]) k.box(0.24, 1.08, 0.36, marble, s * (w / 2 - 0.12), 0, 0.18, { parent: g })
  k.box(w, 0.3, 0.36, marble, 0, 0.82, 0.18, { parent: g })
  k.box(w + 0.16, 0.06, 0.44, marble, 0, 1.12, 0.22, { parent: g })
  k.ball(0.06, marble, 0, 0.96, 0.37, { parent: g, scale: [1.6, 0.9, 0.4] })
  k.box(w - 0.48, 0.82, 0.3, black, 0, 0, 0.12, { parent: g })
  k.box(w + 0.3, 0.04, 0.55, marble, 0, 0, 0.27, { parent: g })
  // решётка, поленья, медная решётка-экран
  k.box(0.6, 0.12, 0.2, iron, 0, 0.06, 0.18, { parent: g })
  for (const [x, rz] of [
    [-0.08, 8],
    [0.1, -6],
  ])
    k.cyl(0.05, 0.05, 0.5, k.mat('#4a3424', { rough: 1 }), x - 0.25, 0.2, 0.18, { parent: g, rz: 90 + rz })
  rod(k, [-0.55, 0.04, 0.52], [0.55, 0.04, 0.52], 0.012, gilt, g)
  rod(k, [-0.55, 0.18, 0.52], [0.55, 0.18, 0.52], 0.01, gilt, g)
  for (let i = 0; i <= 10; i++) rod(k, [-0.55 + i * 0.11, 0.04, 0.52], [-0.55 + i * 0.11, 0.18, 0.52], 0.004, gilt, g, 5)
  // зеркало в золочёной раме: в нём — смутное отражение светлой гостиной
  k.box(1.24, 1.62, 0.05, gilt, 0, 1.3, 0.025, { parent: g })
  const refl = canvasTex('mem-mirror', 128, 160, (ctx, cw, ch, rnd) => {
    const gr = ctx.createLinearGradient(0, 0, 0, ch)
    gr.addColorStop(0, '#d9d4c2')
    gr.addColorStop(0.55, '#c3b896')
    gr.addColorStop(1, '#9c8a66')
    ctx.fillStyle = gr
    ctx.fillRect(0, 0, cw, ch)
    ctx.filter = 'blur(3px)'
    // отражённые окна и портьеры противоположной стены, люстра
    ctx.fillStyle = 'rgba(255,250,232,0.9)'
    ctx.fillRect(cw * 0.12, ch * 0.18, cw * 0.18, ch * 0.5)
    ctx.fillRect(cw * 0.66, ch * 0.18, cw * 0.18, ch * 0.5)
    ctx.fillStyle = 'rgba(110,40,30,0.6)'
    for (const x of [0.06, 0.3, 0.6, 0.84]) ctx.fillRect(cw * x, ch * 0.12, cw * 0.07, ch * 0.62)
    ctx.fillStyle = 'rgba(120,96,50,0.7)'
    ctx.fillRect(cw * 0.46, 0, cw * 0.03, ch * 0.12)
    ctx.beginPath()
    ctx.ellipse(cw * 0.475, ch * 0.16, cw * 0.14, ch * 0.03, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.filter = 'none'
    // старое серебро
    stains(ctx, cw, ch, rnd, 6, 0.18, 0.2)
    const sh = ctx.createLinearGradient(0, 0, cw, ch)
    sh.addColorStop(0.3, 'rgba(255,255,255,0)')
    sh.addColorStop(0.42, 'rgba(255,255,255,0.35)')
    sh.addColorStop(0.5, 'rgba(255,255,255,0)')
    ctx.fillStyle = sh
    ctx.fillRect(0, 0, cw, ch)
  })
  k.box(1.06, 1.44, 0.01, k.mat('#ffffff', { map: refl, rough: 0.12, metal: 0.1 }), 0, 1.39, 0.054, { parent: g })
  k.ball(0.09, gilt, 0, 2.95, 0.05, { parent: g, scale: [1.8, 0.8, 0.4] })
  // бронзовые часы
  k.box(0.32, 0.26, 0.14, gilt, 0, 1.18, 0.24, { parent: g })
  k.lathe(
    [
      [0.001, 0],
      [0.06, 0],
      [0.04, 0.06],
      [0.05, 0.12],
      [0.001, 0.16],
    ],
    gilt,
    0,
    1.44,
    0.24,
    { parent: g },
  )
  const dial = new THREE.Mesh(new THREE.CircleGeometry(0.075, 24), k.mat('#ffffff', { map: clockTex(), rough: 0.5 }))
  dial.position.set(0, 1.31, 0.312)
  g.add(dial)
  // «вазы китайские, маркированные… французского завода "Севр"»
  const vase = k.mat('#ffffff', { map: porcelainTex(), rough: 0.22 })
  for (const s of [-1, 1])
    k.lathe(
      [
        [0.001, 0],
        [0.06, 0],
        [0.1, 0.12],
        [0.11, 0.2],
        [0.07, 0.32],
        [0.05, 0.36],
        [0.07, 0.42],
        [0.001, 0.41],
      ],
      vase,
      s * 0.6,
      1.18,
      0.22,
      { parent: g },
    )
  k.bake(g)
  // огонь (горит вечером)
  const fire = k.group(HEARTH.x, 0.22, ZB + 0.16)
  const flameM = k.glow('#ffb35a', 0.85)
  for (const [x, hgt] of [
    [-0.14, 0.3],
    [0.02, 0.4],
    [0.16, 0.26],
  ]) {
    const f = new THREE.Mesh(new THREE.ConeGeometry(0.06, hgt, 8), flameM)
    f.position.set(x, hgt / 2, 0)
    fire.add(f)
  }
  return fire
}

/** Терракотовая лампа на высокой ореховой подставке. */
function terracottaLamp(k: Kit, M: ChairMats): THREE.Mesh {
  const g = k.group(LAMP_AT[0], 0, LAMP_AT[1])
  // подставка: колонна на трёх гнутых лапах
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + Math.PI / 2
    taper(
      k,
      [
        [0, 0.24, 0],
        [Math.cos(a) * 0.12, 0.16, Math.sin(a) * 0.12],
        [Math.cos(a) * 0.2, 0.02, Math.sin(a) * 0.2],
      ],
      (t) => 0.026 - t * 0.012,
      M.wood,
      { parent: g, sides: 7 },
    )
  }
  k.lathe(
    [
      [0.05, 0.2],
      [0.04, 0.3],
      [0.03, 0.5],
      [0.045, 0.6],
      [0.03, 0.72],
      [0.028, 0.95],
      [0.05, 1.02],
      [0.15, 1.04],
      [0.15, 1.07],
      [0.001, 1.07],
    ],
    M.wood,
    0,
    0,
    0,
    { parent: g },
  )
  // терракотовое тулово, медная горелка
  const terra = k.mat('#b75a36', { rough: 0.85 })
  k.lathe(
    [
      [0.001, 0],
      [0.07, 0],
      [0.11, 0.08],
      [0.12, 0.17],
      [0.08, 0.27],
      [0.045, 0.31],
      [0.05, 0.34],
      [0.001, 0.34],
    ],
    terra,
    0,
    1.07,
    0,
    { parent: g },
  )
  for (const y of [1.15, 1.26]) {
    const band = new THREE.Mesh(new THREE.TorusGeometry(y < 1.2 ? 0.112 : 0.1, 0.006, 6, 24), k.mat('#8a3f22', { rough: 0.9 }))
    band.rotation.x = Math.PI / 2
    band.position.y = y
    g.add(band)
  }
  k.cyl(0.035, 0.04, 0.05, k.mat('#c9a24a', { rough: 0.3, metal: 0.8 }), 0, 1.41, 0, { parent: g })
  k.bake(g)
  // шёлковый абажур с бахромой
  const shade = k.mat('#efe0c0', { rough: 0.9, side: THREE.DoubleSide })
  k.lathe(
    [
      [0.25, 1.52],
      [0.2, 1.62],
      [0.13, 1.74],
      [0.11, 1.76],
    ],
    shade,
    LAMP_AT[0],
    0,
    LAMP_AT[1],
  )
  const fr = fringeTex().clone()
  fr.wrapS = THREE.RepeatWrapping
  fr.repeat.set(10, 1)
  fr.needsUpdate = true
  const fringe = new THREE.Mesh(new THREE.CylinderGeometry(0.252, 0.256, 0.07, 32, 1, true), new THREE.MeshStandardMaterial({ map: fr, alphaTest: 0.5, side: THREE.DoubleSide, roughness: 1 }))
  fringe.position.set(LAMP_AT[0], 1.485, LAMP_AT[1])
  k.root.add(fringe)
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.045, 12, 10), k.glow('#ffe2a8', 1))
  bulb.position.set(LAMP_AT[0], 1.5, LAMP_AT[1])
  k.root.add(bulb)
  return bulb
}

/** Шесть овальных чёрных рамочек с дагерротипами над диваном — симметрично. */
function daguerreotypes(k: Kit): void {
  const g = k.group()
  const black = k.mat('#0f0c0a', { rough: 0.25, metal: 0.2 })
  const spots: [number, number, number][] = [
    [-1.45, 2.12, 0.17],
    [-0.95, 2.42, 0.2],
    [-0.42, 2.06, 0.16],
    [0.42, 2.06, 0.16],
    [0.95, 2.42, 0.2],
    [1.45, 2.12, 0.17],
  ]
  spots.forEach(([x, y, r], i) => {
    const rx = r
    const ry = r * 1.28
    k.extrude(oval(0, 0, rx + 0.04, ry + 0.045, 28), 0.03, black, x, y, ZB + 0.032, { parent: g, holes: [oval(0, 0, rx, ry, 28)], bevel: 0.006 })
    const plate = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape(oval(0, 0, rx, ry, 28).map(([a, b]) => new THREE.Vector2(a, b)))), k.mat('#ffffff', { map: daguerreTex(i), rough: 0.35, metal: 0.45 }))
    // карта на овал: растягиваем от −r до r
    const uv = plate.geometry.attributes.uv
    const pos = plate.geometry.attributes.position
    for (let j = 0; j < uv.count; j++) uv.setXY(j, (pos.getX(j) + rx) / (2 * rx), (pos.getY(j) + ry) / (2 * ry))
    plate.position.set(x, y, ZB + 0.012)
    g.add(plate)
    taper(
      k,
      [
        [x - rx * 0.6, y + ry * 0.6, ZB + 0.01],
        [x, y + ry + 0.16, ZB + 0.006],
        [x + rx * 0.6, y + ry * 0.6, ZB + 0.01],
      ],
      0.003,
      k.mat('#2a2018'),
      { parent: g, sides: 4 },
    )
  })
  k.bake(g)
}

/** Золочёные тяги-филёнки на задней стене и пара бронзовых бра со свечами; возвращает огоньки бра. */
function wallDecor(k: Kit): THREE.Mesh[] {
  const g = k.group()
  const gilt = k.mat('#c9a24a', { rough: 0.3, metal: 0.8 })
  const z = ZB + 0.012
  const panel = (x0: number, x1: number, y0: number, y1: number) => {
    rod(k, [x0, y0, z], [x1, y0, z], 0.011, gilt, g, 6)
    rod(k, [x0, y1, z], [x1, y1, z], 0.011, gilt, g, 6)
    rod(k, [x0, y0, z], [x0, y1, z], 0.011, gilt, g, 6)
    rod(k, [x1, y0, z], [x1, y1, z], 0.011, gilt, g, 6)
    for (const [x, y] of [
      [x0, y0],
      [x1, y0],
      [x0, y1],
      [x1, y1],
    ])
      k.ball(0.022, gilt, x, y, z, { parent: g, seg: 8 })
  }
  panel(-1.95, 1.95, 1.62, 3.05)
  for (const s of [-1, 1]) panel(s > 0 ? 2.02 : -2.62, s > 0 ? 2.62 : -2.02, 1.18, 3.05)
  // бра: розетка, три изогнутых рожка со свечами
  const wax = k.mat('#f3ecd8', { rough: 0.6 })
  const flames: THREE.Mesh[] = []
  for (const s of [-1, 1]) {
    const x = s * 2.32
    const y = 2.22
    k.ball(0.05, gilt, x, y, z + 0.02, { parent: g, scale: [1, 1.5, 0.5] })
    for (const dx of [-0.13, 0, 0.13]) {
      taper(
        k,
        [
          [x, y - 0.03, z + 0.03],
          [x + dx * 0.6, y - 0.1, z + 0.12],
          [x + dx, y - 0.02, z + 0.18],
          [x + dx, y + 0.06, z + 0.18],
        ],
        0.008,
        gilt,
        { parent: g, sides: 6 },
      )
      k.cyl(0.024, 0.016, 0.03, gilt, x + dx, y + 0.05, z + 0.18, { parent: g })
      k.cyl(0.011, 0.011, 0.1, wax, x + dx, y + 0.08, z + 0.18, { parent: g })
      const f = new THREE.Mesh(new THREE.SphereGeometry(0.011, 8, 6), k.glow('#ffd27a', 1))
      f.scale.set(1, 1.9, 1)
      f.position.set(x + dx, y + 0.2, z + 0.18)
      k.root.add(f)
      flames.push(f)
    }
  }
  k.bake(g)
  return flames
}

/** Гобелен «Пастушка» на правой стене. */
function tapestry(k: Kit): void {
  const g = k.group(XW - 0.02, 2.25, -1.55, { ry: -90 })
  k.plane(1.3, 1.62, k.mat('#ffffff', { map: tapestryTex(), rough: 1 }), 0, 0, 0.012, { parent: g, receive: true })
  rod(k, [-0.72, 0.84, 0.03], [0.72, 0.84, 0.03], 0.016, k.mat('#c9a24a', { rough: 0.3, metal: 0.8 }), g)
  for (const s of [-1, 1]) k.ball(0.03, k.mat('#c9a24a', { rough: 0.3, metal: 0.8 }), s * 0.74, 0.84, 0.03, { parent: g })
  k.bake(g)
}

/** Пьедестал с вазой (пара к терракотовой лампе — по другую сторону дивана). */
function pedestal(k: Kit, M: ChairMats): void {
  const g = k.group(-LAMP_AT[0], 0, LAMP_AT[1])
  k.lathe(
    [
      [0.18, 0],
      [0.18, 0.06],
      [0.12, 0.1],
      [0.09, 0.3],
      [0.08, 0.8],
      [0.11, 0.92],
      [0.17, 0.96],
      [0.17, 1.0],
      [0.001, 1.0],
    ],
    M.wood,
    0,
    0,
    0,
    { parent: g },
  )
  k.lathe(
    [
      [0.001, 0],
      [0.07, 0],
      [0.13, 0.14],
      [0.14, 0.26],
      [0.08, 0.42],
      [0.06, 0.48],
      [0.09, 0.56],
      [0.001, 0.55],
    ],
    k.mat('#ffffff', { map: porcelainTex(), rough: 0.22 }),
    0,
    1.0,
    0,
    { parent: g },
  )
  k.bake(g)
}

interface Chandelier {
  flames: THREE.Mesh[]
  drops: THREE.Group[]
}

/** Бронзовая люстра со свечами и хрустальными подвесками над столиком. */
function chandelier(k: Kit): Chandelier {
  const g = k.group(TABLE[0], H - 0.1, TABLE[1])
  const bronze = k.mat('#b08a42', { rough: 0.35, metal: 0.8 })
  rod(k, [0, 0, 0], [0, -0.55, 0], 0.012, bronze, g)
  k.lathe(
    [
      [0.001, -0.5],
      [0.05, -0.55],
      [0.04, -0.66],
      [0.08, -0.74],
      [0.14, -0.8],
      [0.1, -0.86],
      [0.04, -0.9],
      [0.06, -1.0],
      [0.001, -1.04],
    ],
    bronze,
    0,
    0,
    0,
    { parent: g },
  )
  const flames: THREE.Mesh[] = []
  const wax = k.mat('#f3ecd8', { rough: 0.6 })
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2
    const c = Math.cos(a)
    const s = Math.sin(a)
    taper(
      k,
      [
        [c * 0.1, -0.82, s * 0.1],
        [c * 0.3, -0.9, s * 0.3],
        [c * 0.48, -0.82, s * 0.48],
        [c * 0.52, -0.68, s * 0.52],
      ],
      0.011,
      bronze,
      { parent: g, sides: 6 },
    )
    k.cyl(0.03, 0.02, 0.04, bronze, c * 0.52, -0.69, s * 0.52, { parent: g })
    k.cyl(0.012, 0.012, 0.12, wax, c * 0.52, -0.65, s * 0.52, { parent: g })
    const f = new THREE.Mesh(new THREE.SphereGeometry(0.012, 8, 6), k.glow('#ffd27a', 1))
    f.scale.set(1, 1.9, 1)
    f.position.set(TABLE[0] + c * 0.52, H - 0.1 - 0.5, TABLE[1] + s * 0.52)
    k.root.add(f)
    flames.push(f)
  }
  k.bake(g)
  // хрусталь
  const crystal = k.mat('#e4ecec', { rough: 0.12, metal: 0.25, transparent: true, opacity: 0.75 })
  const drops: THREE.Group[] = []
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2 + 0.2
    const r = i % 2 ? 0.4 : 0.22
    const d = k.group(TABLE[0] + Math.cos(a) * r, H - 0.1 - (i % 2 ? 0.88 : 0.86), TABLE[1] + Math.sin(a) * r)
    const gem = new THREE.Mesh(
      new THREE.LatheGeometry(
        [
          new THREE.Vector2(0.001, 0),
          new THREE.Vector2(0.014, -0.025),
          new THREE.Vector2(0.008, -0.055),
          new THREE.Vector2(0.001, -0.075),
        ],
        6,
      ),
      crystal,
    )
    gem.position.y = -0.02
    d.add(gem)
    drops.push(d)
  }
  return { flames, drops }
}

// ───────────── воспоминание о брильянтах ─────────────

interface Hero {
  group: THREE.Group
  cushion: THREE.Mesh
  cloth: THREE.MeshStandardMaterial
  gems: THREE.Group
  sparks: THREE.Sprite[]
  halo: THREE.Sprite
  spot: THREE.SpotLight
}

/** Тот самый стул — свои материалы (его не гасим), внутри сиденья — брильянты. */
function heroChair(k: Kit): Hero {
  // сиденье станет полупрозрачным — у него свой материал, спинка остаётся плотной
  const cloth = k.tex(chintz(), [0.4, 0.4], { rough: 0.85, transparent: true, opacity: 1 })
  const M: ChairMats = {
    wood: k.mat('#6b4423', { rough: 0.421 }),
    dark: k.mat('#4e301a', { rough: 0.501 }),
    cloth: k.tex(chintz(), [0.4, 0.4], { rough: 0.851 }),
    brass: k.mat('#c9a24a', { rough: 0.301, metal: 0.85 }),
  }
  const group = k.group(HERO.x, 0, HERO.z, { ry: HERO.turn })
  const cushion = gambs(k, group, M)
  cushion.removeFromParent()
  k.bake(group)
  cushion.material = cloth
  group.add(cushion)
  // «В сиденье стула я зашила свои брильянты» — сквозь ситец проступают огранённые камни
  const gems = k.group(0, 0.486, 0.02, { parent: group })
  const ice = new THREE.MeshStandardMaterial({ color: '#f4fbff', emissive: '#d8f0ff', emissiveIntensity: 0.0, roughness: 0.04, metalness: 0.3, flatShading: true })
  const cut = new THREE.LatheGeometry(
    [
      new THREE.Vector2(0.001, -0.013),
      new THREE.Vector2(0.016, 0.0),
      new THREE.Vector2(0.0105, 0.006),
      new THREE.Vector2(0.001, 0.0066),
    ],
    8,
  )
  for (let i = 0; i < 13; i++) {
    const a = i * 2.39996
    const r = 0.015 + Math.sqrt(i) * 0.034
    const m = new THREE.Mesh(cut, ice)
    m.position.set(Math.cos(a) * r, (i % 3) * 0.003, Math.sin(a) * r * 0.85)
    m.rotation.set(0.35 * Math.sin(i), a, 0.3 * Math.cos(i * 1.7))
    m.scale.setScalar(0.75 + ((i * 37) % 10) / 13)
    gems.add(m)
  }
  // свечение изнутри сиденья
  const inner = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDisc('#fff4d6'), transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }))
  inner.scale.set(0.42, 0.42, 1)
  inner.position.set(0, 0.03, 0)
  gems.add(inner)
  gems.visible = false
  const sparks = Array.from({ length: 11 }, (_, i) => {
    const s = glintSprite(group, 0, 0.5, 0, 0.06)
    s.renderOrder = 10 + i
    return s
  })
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDisc('#ffe9b0'), transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }))
  halo.position.set(HERO.x, 0.75, HERO.z - 0.25)
  halo.scale.set(2.4, 2.4, 1)
  k.root.add(halo)
  const spot = new THREE.SpotLight('#ffe7b8', 0, 7, 0.36, 0.7, 1.4)
  spot.position.set(HERO.x - 0.9, 3.6, HERO.z + 2.2)
  spot.target.position.set(HERO.x, 0.45, HERO.z)
  k.root.add(spot, spot.target)
  return { group, cushion, cloth, gems, sparks, halo, spot }
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  day: {
    sky: ['#c3cdca', '#ece2c6', '#fbf0d6'],
    sun: { dir: [-0.82, 0.46, -0.34], color: '#ffe2ae', power: 4.6 },
    hemi: { sky: '#efe2c4', ground: '#6a4c30', power: 0.72 },
    fog: { color: '#e4d2ac', density: 0.012 },
    exposure: 1.26,
    sat: 0.5,
    ink: '#24170c',
    paper: '#f3e3c2',
    vignette: 0.56,
  },
  evening: {
    sky: ['#1b2230', '#3a4050', '#7a6250'],
    sun: { dir: [-0.8, 0.2, -0.4], color: '#ffb47a', power: 0.7 },
    hemi: { sky: '#5a5048', ground: '#1e140c', power: 0.4 },
    fog: { color: '#3a2c20', density: 0.012 },
    exposure: 1.3,
    sat: 0.5,
    lit: true,
    ink: '#1a0f06',
    paper: '#f0dcb4',
    vignette: 0.66,
  },
}

export const memory3d: Scene3D = {
  id: 'memory',
  title: 'Старгород. Гостиная в особняке',
  fov: 34,
  shadow: { center: [0, 1.6, -0.8], size: 8.5 },
  defaultTime: 'day',
  times,
  build(k) {
    room(k)
    wallDecor(k)
    drapes(k)
    // тьма над потолком и под полом: воспоминание выплывает из темноты
    const dark = k.mat('#140d08', { rough: 1 })
    k.box(2 * XW + 3, 30, ZF - ZB + 2, dark, 0, H + 0.12, (ZF + ZB) / 2 - 0.6, { cast: false })
    k.box(2 * XW + 3, 12, ZF - ZB + 2, dark, 0, -12.08, (ZF + ZB) / 2 - 0.6, { cast: false })

    // ореховый гарнитур: двенадцать стульев (один из них — тот самый), диван, столик
    const chintzMat = k.tex(chintz(), [0.4, 0.4], { rough: 0.85 })
    const M: ChairMats = {
      wood: k.mat('#6b4423', { rough: 0.42 }),
      dark: k.mat('#4e301a', { rough: 0.5 }),
      cloth: chintzMat,
      brass: k.mat('#c9a24a', { rough: 0.3, metal: 0.85 }),
    }
    const all = k.group()
    const px = PIANO.x + Math.sin(PIANO.turn * D2R) * 0.62
    const pz = PIANO.z + Math.cos(PIANO.turn * D2R) * 0.62
    const spots: [number, number, number][] = [
      // у задней стены, по бокам дивана
      [-1.58, ZB + 0.36, 0],
      [1.58, ZB + 0.36, 0],
      // у столика
      [-0.92, TABLE[1] + 0.12, 76],
      [0.92, TABLE[1] + 0.12, -76],
      // у рояля
      [px, pz, PIANO.turn + 180],
      // вдоль стен, между окнами и под гобеленом
      [-XW + 0.4, -0.75, 90],
      [XW - 0.4, -0.85, -90],
      // ближний ряд
      [-3.2, 0.55, 22],
      [-1.55, 0.95, 8],
      [1.55, 0.95, -8],
      [3.2, 0.55, -22],
    ]
    for (const [x, z, turn] of spots) gambs(k, k.group(x, 0, z, { parent: all, ry: turn }), M)
    sofa(k, M)
    table(k, M)
    k.bake(all)
    piano(k)
    const fire = hearth(k)
    const bulb = terracottaLamp(k, M)
    pedestal(k, M)
    daguerreotypes(k)
    tapestry(k)
    const ch = chandelier(k)
    const hero = heroChair(k)

    // солнечные столбы с пылинками от окон на улицу
    const rayTex = canvasTex('mem-ray', 64, 64, (ctx, w, h) => {
      const g = ctx.createLinearGradient(0, 0, w, 0)
      g.addColorStop(0, 'rgba(255,240,200,0)')
      g.addColorStop(0.5, 'rgba(255,240,200,1)')
      g.addColorStop(1, 'rgba(255,240,200,0)')
      ctx.fillStyle = g
      ctx.fillRect(0, 0, w, h)
      const v = ctx.createLinearGradient(0, 0, 0, h)
      v.addColorStop(0, 'rgba(0,0,0,0)')
      v.addColorStop(0.2, 'rgba(0,0,0,1)')
      v.addColorStop(1, 'rgba(0,0,0,0.1)')
      ctx.globalCompositeOperation = 'destination-in'
      ctx.fillStyle = v
      ctx.fillRect(0, 0, w, h)
    })
    const sunDir = new THREE.Vector3(0.82, -0.46, 0.34).normalize()
    const rays: THREE.Mesh[] = []
    for (const z of WINS) {
      const len = 5.4
      const m = new THREE.Mesh(new THREE.PlaneGeometry(WIN.w * 0.9, len), new THREE.MeshBasicMaterial({ map: rayTex, transparent: true, opacity: 0.1, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false }))
      const start = new THREE.Vector3(-XW + 0.05, (WIN.y0 + WIN.y1) / 2 + 0.3, z)
      m.position.copy(start).addScaledVector(sunDir, len / 2)
      // полоса вдоль луча, развёрнута как можно ближе лицом к зрителю
      const ay = sunDir.clone().negate()
      const az = new THREE.Vector3(0, 0, 1).addScaledVector(sunDir, -sunDir.z).normalize()
      const ax = new THREE.Vector3().crossVectors(ay, az)
      m.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(ax, ay, az))
      k.root.add(m)
      rays.push(m)
    }
    const motes = Array.from({ length: 26 }, (_, i) => {
      const s = k.puff('#fff6dc', 0.025, 0, 0, 0, 0.7)
      s.userData.seed = i * 1.618
      return s
    })

    // свет: отражённый от пола у окон, мягкий спереди, вечером — свечи, лампа и камин
    k.lamp(-3.4, 1.4, -0.7, '#ffe8c4', 3.2, 9, ['day'])
    k.lamp(0.6, 3.2, 1.6, '#f4e6cc', 3.4, 11)
    // свет от солнечного пола — на потолок и карниз
    k.lamp(-1.2, 2.6, -0.4, '#ffeccc', 4.5, 10, ['day'])
    k.lamp(TABLE[0], H - 0.9, TABLE[1], '#ffc070', 9, 9, ['evening'])
    k.lamp(LAMP_AT[0], 1.5, LAMP_AT[1], '#ffc27a', 4, 5, ['evening'])
    const fireLight = k.lamp(HEARTH.x, 0.5, ZB + 0.8, '#ff9a4a', 5, 6, ['evening'])
    k.timed.push((time) => {
      const lit = time === 'evening'
      fire.visible = lit
      bulb.visible = lit
      for (const f of ch.flames) f.visible = lit
      for (const r of rays) r.visible = !lit
      for (const s of motes) s.visible = !lit
    })

    // ── chair=1: гаснет всё, кроме того самого стула ──
    const keep = new Set<THREE.Material>()
    hero.group.traverse((o) => {
      if (o instanceof THREE.Mesh || o instanceof THREE.Sprite) keep.add(o.material as THREE.Material)
    })
    keep.add(hero.halo.material)
    const dimmable: { m: THREE.Material & { color: THREE.Color }; base: THREE.Color }[] = []
    const seen = new Set<THREE.Material>()
    k.root.traverse((o) => {
      if (!(o instanceof THREE.Mesh || o instanceof THREE.Sprite)) return
      const list = Array.isArray(o.material) ? o.material : [o.material]
      for (const m of list) {
        if (seen.has(m) || keep.has(m) || !('color' in m)) continue
        seen.add(m)
        const cm = m as THREE.Material & { color: THREE.Color }
        dimmable.push({ m: cm, base: cm.color.clone() })
      }
    })
    const lights: { l: THREE.Light; base: number }[] = []
    k.root.traverse((o) => {
      if (o instanceof THREE.PointLight) lights.push({ l: o, base: o.intensity })
    })
    // после смены времени суток запоминаем силу ламп заново
    k.timed.push(() => {
      for (const L of lights) L.base = L.l.intensity
      applied = -1
    })
    let want = 0
    let dim = 0
    let applied = -1
    k.flagHooks.push((f: Flags) => {
      want = f.chair ? 1 : 0
    })
    k.anim((t, dt) => {
      dim += (want - dim) * Math.min(1, dt * 1.6)
      if (Math.abs(want - dim) < 0.002) dim = want
      if (Math.abs(dim - applied) > 0.001) {
        applied = dim
        const f = 1 - 0.74 * dim
        for (const d of dimmable) d.m.color.copy(d.base).multiplyScalar(f)
        for (const L of lights) L.l.intensity = L.base * (1 - 0.8 * dim)
        for (const r of rays) (r.material as THREE.MeshBasicMaterial).opacity = 0.1 * (1 - dim)
        hero.cloth.opacity = 1 - 0.62 * dim
        hero.cloth.depthWrite = dim < 0.5
        hero.halo.material.opacity = 0.42 * dim
        hero.spot.intensity = 26 * dim
        hero.gems.visible = dim > 0.02
      }
      // брильянты переливаются, над сиденьем — «брильянтовый дым»
      if (dim > 0.02) {
        hero.gems.rotation.y = t * 0.25
        const ice = (hero.gems.children[0] as THREE.Mesh).material as THREE.MeshStandardMaterial
        ice.emissiveIntensity = dim * (1.2 + 0.5 * Math.sin(t * 2.4))
        const glow = hero.gems.children[hero.gems.children.length - 1] as THREE.Sprite
        glow.material.opacity = dim * (0.5 + 0.15 * Math.sin(t * 1.7))
        hero.sparks.forEach((s, i) => {
          const q = (t * 0.2 + i / hero.sparks.length) % 1
          const a = i * 2.4 + t * 0.3
          s.position.set(Math.cos(a) * (0.04 + q * 0.14), 0.5 + q * 0.62, 0.02 + Math.sin(a) * (0.04 + q * 0.1))
          s.material.opacity = dim * Math.pow(Math.sin(q * Math.PI), 1.2) * (0.7 + 0.3 * Math.sin(t * 9 + i * 2))
          s.material.rotation = t * 0.8 + i
          s.scale.setScalar(0.05 + 0.11 * Math.sin(q * Math.PI))
        })
      } else for (const s of hero.sparks) s.material.opacity = 0
      // пылинки в солнечных столбах
      motes.forEach((s, i) => {
        const sd = s.userData.seed as number
        const q = (t * 0.03 + sd * 0.37) % 1
        const z = WINS[i % 2] + Math.sin(sd * 3.1) * 0.45
        s.position.set(-XW + 0.4 + q * 3.2, 2.3 - q * 1.6 + Math.sin(t * 0.4 + sd) * 0.1, z + Math.sin(t * 0.3 + sd * 2) * 0.12)
        s.material.opacity = 0.75 * Math.sin(q * Math.PI) * (1 - dim)
      })
      // хрусталь чуть дрожит, огонь в камине пляшет
      ch.drops.forEach((d, i) => (d.rotation.z = Math.sin(t * 0.8 + i) * 0.03))
      if (fire.visible) {
        fire.children.forEach((f, i) => (f.scale.y = 0.85 + 0.25 * Math.sin(t * (7 + i) + i * 2)))
        fireLight.intensity = (5 + Math.sin(t * 9) * 0.8 + Math.sin(t * 13.7) * 0.5) * (1 - 0.8 * dim)
      }
    })
  },
  views: {
    wide: { at: [0, 1.62, -0.95], w: 9.0, h: 5.0, pitch: 3 },
    chair: { at: [HERO.x - 0.15, 0.92, HERO.z + 0.1], w: 2.3, h: 2.0, yaw: -12, pitch: 4 },
    piano: { at: [-3.3, 1.05, -1.9], w: 3.0, h: 2.1, yaw: 12, pitch: 5 },
  },
  hotspots: {},
}
