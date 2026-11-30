// Меблированные комнаты «Сорбонна» — в объёме (глава XI «Алфавит «Зеркало жизни»»; дальше — глава XII:
// утро в «Сорбонне», отец Федор в номере 13, карандаш в замочной скважине).
//
// Два участка одной декорации (далеко друг от друга по X, снимаются порознь):
//
// 1. ЭТАЖ В РАЗРЕЗЕ (x ≈ −5,4…5,4). Передней стены нет, зритель смотрит из +Z в −Z. Посередине — коридор,
//    уходящий в глубину (до z = −11): «В концах коридора оба разом поворачивались» (гл. XII); по полу — красная
//    ковровая дорожка («хлопая шнурками по ковру»), по стенам — масляная панель, двери номеров — белые, «в трещинах»,
//    с овальными номерками и замочными скважинами; в конце — окно и рукомойник, под потолком — голые лампочки.
//    Слева от коридора — номер 13 (в главе XI — номера, которые обозревает Остап: флаг nomer):
//      nomer=7 — «семирублевые номера… остался недоволен их меблировкой»: плюшевый диван, кресло, круглый стол
//               с бахромой, пальма в кадке, бархатные шторы, люстра, медные шары на кровати, малиновые обои;
//      nomer=5 — «Убранство… понравилось ему больше, но ковры были какие-то облезшие и возмущал запах»;
//      nomer=3 — «все хорошо за исключением картин»: пейзажи по всем стенам;
//      без nomer — простой номер (кровать, стул, столик): номер 13 отца Федора в главе XII.
//    Справа от коридора — номер концессионеров «за рубль восемьдесят»: «Там не было пейзажей, не было ковров,
//    а меблировка была строго выдержана: две кровати и ночной столик». Между кроватями — «ущелье»; у правой кровати —
//    «разбитый матрац» с вылезшими пружинами. Окно — в правой стене.
// 2. УЛИЦА (x ≈ 20…42). Фасады стена к стене: «Меблированные комнаты «Сорбонна»» и соседние — «Ливадия»
//    («Из соседних номеров «Ливадия»»: клопы набегают оттуда).
//
// Время: day (по умолчанию), evening — «вечер, зеленый и холодный» (горят лампочки), morning — тёплое солнечное
// утро (гл. XII: «За ночь холод был съеден без остатка»), night.
//
// Флаги:
//   ostap   = street | corridor | seven | five | three | room | ask | dress | beat | money | leave | door13 | bed
//             у подъезда / идёт по коридору / в номере слева (семирублевый — недоволен мебелью; пятирублевый — зажал нос;
//             трехрублевый — перед пейзажем) / в своём номере / спрашивает коридорного / облачается в жилет / выбивает
//             пиджак о спинку кровати / требует денег на представительство / уходит в коридор / нагнулся к замочной
//             скважине номера 13 (гл. XII) / сидит на своей кровати (гл. XII)
//   vest=1  — Остап в голубом жилете в любом положении (с money, leave — всегда)
//   ipp     = street | corridor | follow | room | sit | give | pace | fall | toss | bed | walk
//             у подъезда / в коридоре / идёт за Остапом по номерам / стоит в своём номере / сидит на кровати / даёт деньги /
//             ходит в «ущелье между двумя кроватями» / валится на постель / переваливается с боку на бок / лежит /
//             гуляет по коридору взад-вперёд (гл. XII)
//   koridor = lead | door | run   — показывает номера (у двери 13) / в дверях номера концессионеров / бежит по коридору
//   staff   = run     — «переполошил весь небольшой штат отельной прислуги»: горничная с бельём, управляющий с ключами
//   door13  = open    — дверь номера 13 открыта (куклу отца Федора добавит глава XII)
//   dream   = kasha | rose  — «А маслом… каши не испортишь»: горшок каши с маслом / «розовая мечта»
//   bugs=1  — «доисторические животные в матрацах» ползут по матрацу
// Эффекты: springs — «Пружины под ним блеяли»: матрац ходит ходуном; slam — дверь номера концессионеров хлопает.
// Виды: wide; улица — facade, sign, livadia, entrance; коридор — corridor (вглубь), staff, far (конец с окном),
// door13, keyhole, rules; номер слева — nomer, mebel, carpet, pics; свой номер — room, beds, bed2, mattress, table,
// door, window, dream, bugs; говорящие — ostap, ipp, koridor.

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Doll, type Pose } from '../../../src/stage3d/doll'
import { type Kit, type V3 } from '../../../src/stage3d/kit'
import { canvasTex, planks, plaster, speckle, stains, wallpaper } from '../../../src/stage3d/textures'
import { IPPOLIT_BALD, OSTAP, OSTAP_VEST } from './cast'
import { GORNICHNAYA, KORIDOR, OSTAP_SHIRT, UPRAV } from './cast/ch11'
import { picture, slab, wallX, wallZ } from './parts/cutaway'
import { bentChairTpl, officeMats, stamp, tableTpl } from './parts/office'
import { drape, rect, rod, soft, taper, type P2 } from './parts/shapes'
import { board, cameraRig, cobbleTex, Cue, fitText, inHand, SERIF, slabTex, stoneHouse, trackView, turnTo } from './parts/town'

const D2R = Math.PI / 180
const RED = '#c8321f'
const INK = '#1c1915'

// ───────────── размеры ─────────────

/** Этаж: высота, срез, задняя стена передних номеров, конец коридора. */
const H = 3.2
const ZF = 1.0
const ZR = -3.6
const ZE = -11.0
/** Коридор (внутренняя полуширина), перегородки, внешние стены. */
const CX = 0.9
const TI = 0.14
const RX0 = CX + TI
const RX1 = 5.0
const TO = 0.4
/** Двери передних номеров (в стенах коридора), дальних номеров; окна во внешних стенах; окно в конце коридора. */
const DOOR = { z0: -1.3, z1: -0.4, h: 2.2 }
const FAR = [
  { z0: -6.3, z1: -5.4 },
  { z0: -9.6, z1: -8.7 },
]
const WIN = { z0: -2.8, z1: -1.5, y0: 0.95, y1: 2.45 }
const ENDWIN = { x0: -0.55, x1: 0.55, y0: 0.95, y1: 2.6 }
/** Номер концессионеров: кровати (середины по X; изголовья у задней стены), длина, высота сетки, матрац, столик. */
const BEDS = [2.05, 3.95]
const BED_LEN = 2.0
const BED_W = 0.86
const BED_Y = 0.42
const MAT_H = 0.13
const HEAD_Z = ZR + 0.07
const FOOT_Z = HEAD_Z + BED_LEN
const NIGHT: V3 = [3.0, 0, ZR + 0.28]
/** «Ущелье между двумя кроватями». */
const GORGE = { x: 3.0, z0: ZR + 0.85, z1: FOOT_Z + 0.15 }
/** Номер слева: кровать у задней стены. */
const LBED = -3.15
/** Лампочки. */
const BULB_R: V3 = [3.0, H - 0.62, -1.5]
const BULB_L: V3 = [-3.0, H - 0.62, -1.4]
const BULBS_C: V3[] = [
  [0, H - 0.55, -2.6],
  [0, H - 0.55, -7.6],
]
/** Улица: середина фасада «Сорбонны», плоскость фасадов. */
const SX = 30
const SZ = 0

// ───────────── фактуры ─────────────

/** Белая дверь с филёнками, краска в трещинах (гл. XII: «Белая в трещинах дверь № 13»). */
function doorTex(): THREE.CanvasTexture {
  return canvasTex('sb-door', 256, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#e4dfd0'
    ctx.fillRect(0, 0, w, h)
    const panel = (x: number, y: number, pw: number, ph: number) => {
      ctx.fillStyle = 'rgba(90,80,64,0.28)'
      ctx.fillRect(x, y, pw, 6)
      ctx.fillRect(x, y, 6, ph)
      ctx.fillStyle = 'rgba(255,252,240,0.5)'
      ctx.fillRect(x, y + ph - 5, pw, 5)
      ctx.fillRect(x + pw - 5, y, 5, ph)
    }
    panel(30, 34, w - 60, 190)
    panel(30, 268, w - 60, 206)
    // трещины краски
    ctx.strokeStyle = 'rgba(60,50,36,0.45)'
    ctx.lineWidth = 0.9
    for (let i = 0; i < 40; i++) {
      let x = rnd() * w
      let y = rnd() * h
      ctx.beginPath()
      ctx.moveTo(x, y)
      for (let j = 0; j < 6; j++) {
        x += (rnd() - 0.5) * 22
        y += (rnd() - 0.3) * 18
        ctx.lineTo(x, y)
      }
      ctx.stroke()
    }
    // захватанное место у ручки
    const g = ctx.createRadialGradient(w * 0.82, h * 0.5, 4, w * 0.82, h * 0.5, 60)
    g.addColorStop(0, 'rgba(70,56,40,0.35)')
    g.addColorStop(1, 'rgba(70,56,40,0)')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 10, 0.16, 0.3)
    speckle(ctx, w, h, rnd, 1600, 0.1)
  })
}

/** Овальный эмалевый номерок на двери. */
function numTex(n: string): THREE.CanvasTexture {
  return canvasTex(`sb-num-${n}`, 128, 96, (ctx, w, h) => {
    ctx.fillStyle = '#20283a'
    ctx.beginPath()
    ctx.ellipse(w / 2, h / 2, w / 2 - 2, h / 2 - 2, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.strokeStyle = '#e8e2d2'
    ctx.lineWidth = 4
    ctx.beginPath()
    ctx.ellipse(w / 2, h / 2, w / 2 - 9, h / 2 - 9, 0, 0, Math.PI * 2)
    ctx.stroke()
    fitText(ctx, n, w / 2, h / 2 + 3, 54, w * 0.6, { font: SERIF, color: '#f2ede0', weight: 700 })
  })
}

/** Красная ковровая дорожка с каймой (один повтор — 1 м). */
function runnerTex(): THREE.CanvasTexture {
  return canvasTex('sb-runner', 128, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#8e2a20'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#2a1a16'
    ctx.fillRect(0, 0, 14, h)
    ctx.fillRect(w - 14, 0, 14, h)
    ctx.fillStyle = '#c9a25a'
    ctx.fillRect(16, 0, 4, h)
    ctx.fillRect(w - 20, 0, 4, h)
    for (let y = 16; y < h; y += 64) {
      ctx.fillStyle = '#5a1a14'
      ctx.beginPath()
      ctx.moveTo(w / 2, y)
      ctx.lineTo(w / 2 + 26, y + 24)
      ctx.lineTo(w / 2, y + 48)
      ctx.lineTo(w / 2 - 26, y + 24)
      ctx.fill()
      ctx.fillStyle = '#c9a25a'
      ctx.beginPath()
      ctx.arc(w / 2, y + 24, 5, 0, Math.PI * 2)
      ctx.fill()
    }
    // вытерто посередине
    const g = ctx.createLinearGradient(0, 0, w, 0)
    g.addColorStop(0.3, 'rgba(200,170,140,0)')
    g.addColorStop(0.5, 'rgba(200,170,140,0.22)')
    g.addColorStop(0.7, 'rgba(200,170,140,0)')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    speckle(ctx, w, h, rnd, 1500, 0.14)
  })
}

/** Доска «Правила для приезжающих» меблированных комнат «Сорбонна». */
function rulesTex(): THREE.CanvasTexture {
  return canvasTex('sb-rules', 256, 352, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#e8e0c8'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = INK
    ctx.lineWidth = 3
    ctx.strokeRect(8, 8, w - 16, h - 16)
    fitText(ctx, 'МЕБЛИРОВАННЫЕ КОМНАТЫ', w / 2, 34, 17, w * 0.84, { font: SERIF, color: INK, weight: 700 })
    fitText(ctx, '«СОРБОННА»', w / 2, 64, 30, w * 0.8, { font: SERIF, color: RED, weight: 700 })
    fitText(ctx, 'ПРАВИЛА ДЛЯ ПРИЕЗЖАЮЩИХ', w / 2, 98, 14, w * 0.8, { font: SERIF, color: INK, weight: 700 })
    ctx.fillStyle = 'rgba(28,25,21,0.65)'
    for (let i = 0; i < 13; i++) {
      ctx.fillRect(26, 122 + i * 15, 10, 3)
      ctx.fillRect(42, 122 + i * 15, (w - 70) * (0.55 + rnd() * 0.45), 3)
    }
    stains(ctx, w, h, rnd, 6, 0.16, 0.3)
  })
}

/** Ковёр: узор; облезлый — вытерт до основы проплешинами. */
function rugTex(key: string, shabby: number): THREE.CanvasTexture {
  return canvasTex(`sb-rug-${key}`, 384, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#7a2a22'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = '#1e1614'
    ctx.lineWidth = 18
    ctx.strokeRect(9, 9, w - 18, h - 18)
    ctx.strokeStyle = '#c8a466'
    ctx.lineWidth = 3
    ctx.strokeRect(26, 26, w - 52, h - 52)
    for (let r = 0; r < 3; r++)
      for (let c = 0; c < 5; c++) {
        const x = 62 + c * 65
        const y = 64 + r * 64
        ctx.fillStyle = (r + c) % 2 ? '#2a3a4a' : '#1e1614'
        ctx.beginPath()
        ctx.moveTo(x, y - 24)
        ctx.lineTo(x + 26, y)
        ctx.lineTo(x, y + 24)
        ctx.lineTo(x - 26, y)
        ctx.fill()
        ctx.fillStyle = '#d8b878'
        ctx.beginPath()
        ctx.arc(x, y, 6, 0, Math.PI * 2)
        ctx.fill()
      }
    for (let i = 0; i < 26 * shabby; i++) {
      const x = 30 + rnd() * (w - 60)
      const y = 30 + rnd() * (h - 60)
      const r = 10 + rnd() * 34
      const g = ctx.createRadialGradient(x, y, 1, x, y, r)
      g.addColorStop(0, 'rgba(176,162,140,0.95)')
      g.addColorStop(0.6, 'rgba(160,146,124,0.6)')
      g.addColorStop(1, 'rgba(160,146,124,0)')
      ctx.fillStyle = g
      ctx.fillRect(x - r, y - r, r * 2, r * 2)
      ctx.strokeStyle = 'rgba(110,98,80,0.5)'
      ctx.lineWidth = 1
      for (let j = 0; j < 5; j++) {
        ctx.beginPath()
        ctx.moveTo(x - r * 0.6, y - r * 0.5 + j * r * 0.25)
        ctx.lineTo(x + r * 0.6, y - r * 0.5 + j * r * 0.25)
        ctx.stroke()
      }
    }
    speckle(ctx, w, h, rnd, 4000, 0.16)
  })
}

/** Пейзажи трехрублевых номеров: мельница, бор, море с парусом, горы, лунное озеро. */
function landscapeTex(i: number): THREE.CanvasTexture {
  return canvasTex(`sb-land-${i}`, 256, 192, (ctx, w, h, rnd) => {
    const sky = ctx.createLinearGradient(0, 0, 0, h * 0.6)
    const skies = [
      ['#9fb6c8', '#e8dcc0'],
      ['#c8d0c0', '#efe2c4'],
      ['#6f9ab8', '#d8e2e0'],
      ['#b8c4d0', '#efd8b8'],
      ['#1c2638', '#4a5a70'],
    ][i % 5]
    sky.addColorStop(0, skies[0])
    sky.addColorStop(1, skies[1])
    ctx.fillStyle = sky
    ctx.fillRect(0, 0, w, h)
    if (i % 5 === 0) {
      ctx.fillStyle = '#5a7a4a'
      ctx.fillRect(0, h * 0.6, w, h * 0.4)
      ctx.fillStyle = '#6a8aa0'
      ctx.fillRect(0, h * 0.78, w, h * 0.12)
      ctx.fillStyle = '#4a3a2a'
      ctx.fillRect(w * 0.55, h * 0.36, 40, 58)
      ctx.beginPath()
      ctx.moveTo(w * 0.55 - 6, h * 0.36)
      ctx.lineTo(w * 0.55 + 20, h * 0.24)
      ctx.lineTo(w * 0.55 + 46, h * 0.36)
      ctx.fill()
      ctx.strokeStyle = '#3a2a1a'
      ctx.lineWidth = 4
      for (let a = 0; a < 4; a++) {
        ctx.beginPath()
        ctx.moveTo(w * 0.55 + 20, h * 0.32)
        ctx.lineTo(w * 0.55 + 20 + Math.cos(a * 1.57 + 0.4) * 44, h * 0.32 + Math.sin(a * 1.57 + 0.4) * 44)
        ctx.stroke()
      }
    } else if (i % 5 === 1) {
      ctx.fillStyle = '#6a7a4a'
      ctx.fillRect(0, h * 0.7, w, h * 0.3)
      for (let t = 0; t < 14; t++) {
        const x = rnd() * w
        const th = 80 + rnd() * 70
        ctx.fillStyle = '#6a4a30'
        ctx.fillRect(x, h * 0.75 - th, 5, th)
        ctx.fillStyle = `rgba(${40 + rnd() * 20},${70 + rnd() * 20},40,0.95)`
        ctx.beginPath()
        ctx.ellipse(x + 2, h * 0.75 - th, 22, 14, 0, 0, Math.PI * 2)
        ctx.fill()
      }
    } else if (i % 5 === 2) {
      ctx.fillStyle = '#2e5a78'
      ctx.fillRect(0, h * 0.55, w, h * 0.45)
      ctx.strokeStyle = 'rgba(240,240,230,0.5)'
      for (let y = h * 0.6; y < h; y += 9) {
        ctx.beginPath()
        ctx.moveTo(rnd() * 40, y)
        ctx.lineTo(w - rnd() * 40, y + 2)
        ctx.stroke()
      }
      ctx.fillStyle = '#f2ead6'
      ctx.beginPath()
      ctx.moveTo(w * 0.4, h * 0.56)
      ctx.lineTo(w * 0.4, h * 0.22)
      ctx.lineTo(w * 0.52, h * 0.56)
      ctx.fill()
      ctx.fillStyle = '#3a2a1a'
      ctx.fillRect(w * 0.34, h * 0.56, 60, 8)
    } else if (i % 5 === 3) {
      ctx.fillStyle = '#7a8a9a'
      ctx.beginPath()
      ctx.moveTo(0, h * 0.7)
      ctx.lineTo(w * 0.25, h * 0.25)
      ctx.lineTo(w * 0.45, h * 0.55)
      ctx.lineTo(w * 0.7, h * 0.18)
      ctx.lineTo(w, h * 0.6)
      ctx.lineTo(w, h)
      ctx.lineTo(0, h)
      ctx.fill()
      ctx.fillStyle = '#f2f0ea'
      ctx.beginPath()
      ctx.moveTo(w * 0.7, h * 0.18)
      ctx.lineTo(w * 0.63, h * 0.3)
      ctx.lineTo(w * 0.77, h * 0.3)
      ctx.fill()
      ctx.fillStyle = '#4a6a3a'
      ctx.fillRect(0, h * 0.78, w, h * 0.22)
    } else {
      ctx.fillStyle = '#f0e8c8'
      ctx.beginPath()
      ctx.arc(w * 0.7, h * 0.22, 16, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = '#18202a'
      ctx.fillRect(0, h * 0.62, w, h * 0.38)
      ctx.fillStyle = 'rgba(240,232,200,0.7)'
      for (let y = h * 0.66; y < h; y += 7) ctx.fillRect(w * 0.7 - 10 + rnd() * 6, y, 16 + rnd() * 10, 2)
      ctx.fillStyle = '#0e1218'
      ctx.beginPath()
      ctx.moveTo(0, h * 0.62)
      ctx.lineTo(w * 0.2, h * 0.4)
      ctx.lineTo(w * 0.36, h * 0.62)
      ctx.fill()
    }
    ctx.strokeStyle = 'rgba(30,22,12,0.18)'
    for (let q = 0; q < 30; q++) {
      ctx.beginPath()
      const x = rnd() * w
      const y = rnd() * h
      ctx.moveTo(x, y)
      ctx.lineTo(x + (rnd() - 0.5) * 20, y + (rnd() - 0.5) * 20)
      ctx.stroke()
    }
    const v = ctx.createRadialGradient(w / 2, h / 2, h * 0.3, w / 2, h / 2, w * 0.7)
    v.addColorStop(0, 'rgba(0,0,0,0)')
    v.addColorStop(1, 'rgba(40,28,14,0.35)')
    ctx.fillStyle = v
    ctx.fillRect(0, 0, w, h)
  })
}

/** Облупленная клеевая краска номера за рубль восемьдесят: из-под серо-зелёного проступают старые слои. */
function peelTex(): THREE.CanvasTexture {
  return canvasTex('sb-peel', 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#a3a894'
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 22, 0.22, 0.35)
    for (let i = 0; i < 16; i++) {
      const x = rnd() * w
      const y = rnd() * h
      const n = 7
      const r = 5 + rnd() * 18
      ctx.fillStyle = rnd() < 0.5 ? '#b4ab90' : '#bdb8a2'
      ctx.beginPath()
      for (let j = 0; j < n; j++) {
        const a = (j / n) * Math.PI * 2
        const rr = r * (0.5 + rnd() * 0.7)
        const px = x + Math.cos(a) * rr
        const py = y + Math.sin(a) * rr * 0.7
        if (j) ctx.lineTo(px, py)
        else ctx.moveTo(px, py)
      }
      ctx.closePath()
      ctx.fill()
      ctx.strokeStyle = 'rgba(40,36,28,0.2)'
      ctx.lineWidth = 1
      ctx.stroke()
    }
    for (let i = 0; i < 12; i++) {
      const x = rnd() * w
      const g = ctx.createLinearGradient(0, 0, 0, h * (0.3 + rnd() * 0.5))
      g.addColorStop(0, `rgba(50,44,30,${0.12 + rnd() * 0.12})`)
      g.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.fillStyle = g
      ctx.fillRect(x, 0, 4 + rnd() * 12, h)
    }
    speckle(ctx, w, h, rnd, 5000, 0.12)
  })
}

/** Тик матраца: серо-синие полосы, пятна. */
function tickTex(): THREE.CanvasTexture {
  return canvasTex('sb-tick', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#d8d4c4'
    ctx.fillRect(0, 0, w, h)
    for (let x = 0; x < w; x += 32) {
      ctx.fillStyle = '#5a6a7e'
      ctx.fillRect(x + 4, 0, 6, h)
      ctx.fillRect(x + 16, 0, 2, h)
    }
    stains(ctx, w, h, rnd, 14, 0.3, 0.15)
    speckle(ctx, w, h, rnd, 1800, 0.12)
  })
}

/** Солдатское одеяло с полосами у края. */
function blanketTex(key: string, base: string): THREE.CanvasTexture {
  return canvasTex(`sb-blanket-${key}`, 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = base
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < w; i += 2) {
      ctx.fillStyle = `rgba(0,0,0,${rnd() * 0.06})`
      ctx.fillRect(i, 0, 1, h)
    }
    ctx.fillStyle = 'rgba(30,26,22,0.55)'
    ctx.fillRect(0, 22, w, 8)
    ctx.fillRect(0, 36, w, 4)
    stains(ctx, w, h, rnd, 6, 0.14, 0.4)
  })
}

/** Кружевное покрывало семирублевого номера. */
function laceTex(): THREE.CanvasTexture {
  return canvasTex('sb-lace', 256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#ece6d6'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = 'rgba(150,136,110,0.55)'
    ctx.lineWidth = 2
    for (let y = 16; y < h; y += 32)
      for (let x = 16; x < w; x += 32) {
        ctx.beginPath()
        ctx.arc(x, y, 10, 0, Math.PI * 2)
        ctx.stroke()
        ctx.beginPath()
        ctx.arc(x, y, 3, 0, Math.PI * 2)
        ctx.stroke()
      }
  })
}

/** Мягкое облако «мечты». */
function haloTex(): THREE.CanvasTexture {
  return canvasTex('sb-halo', 128, 128, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2)
    g.addColorStop(0, 'rgba(255,255,255,0.9)')
    g.addColorStop(0.55, 'rgba(255,255,255,0.4)')
    g.addColorStop(1, 'rgba(255,255,255,0)')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
  })
}

type OutKind = 'yard' | 'street' | 'roofs'

/** За окнами: небо по времени суток, стены и крыши напротив; вечером светятся окна. */
function outsideTex(time: string, kind: OutKind): THREE.CanvasTexture {
  return canvasTex(`sb-out-${kind}-${time}`, 512, 384, (ctx, w, h, rnd) => {
    const skies: Record<string, string[]> = {
      day: ['#9fb4c4', '#c8d2d4', '#e6e4d8'],
      morning: ['#a8c0d0', '#dfe0d0', '#f2e4c4'],
      // «вечер, зеленый и холодный»
      evening: ['#1e3a3a', '#4f7a6c', '#b8cca0'],
      night: ['#06090e', '#0e1620', '#1c2834'],
    }
    const s = skies[time] ?? skies.day
    const g = ctx.createLinearGradient(0, 0, 0, h)
    g.addColorStop(0, s[0])
    g.addColorStop(0.55, s[1])
    g.addColorStop(1, s[2])
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    const dark = time === 'evening' || time === 'night'
    const ink = dark ? '#141c1e' : '#6e665a'
    const ink2 = dark ? '#1e2828' : '#8a8274'
    const lit = (x: number, y: number, ww: number, hh: number) => {
      ctx.fillStyle = dark && rnd() < 0.6 ? `rgba(240,${180 + rnd() * 40},${90 + rnd() * 40},0.85)` : dark ? '#0c1012' : 'rgba(40,44,46,0.75)'
      ctx.fillRect(x, y, ww, hh)
    }
    if (kind === 'yard') {
      ctx.fillStyle = ink2
      ctx.fillRect(0, h * 0.18, w * 0.75, h)
      for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) lit(30 + c * 92, h * 0.26 + r * 92, 42, 58)
      ctx.fillStyle = ink
      ctx.beginPath()
      ctx.moveTo(w * 0.6, h)
      ctx.lineTo(w * 0.6, h * 0.72)
      ctx.lineTo(w * 0.85, h * 0.6)
      ctx.lineTo(w, h * 0.68)
      ctx.lineTo(w, h)
      ctx.fill()
      ctx.strokeStyle = ink
      ctx.lineWidth = 1.5
      ctx.beginPath()
      ctx.moveTo(w * 0.75, h * 0.42)
      ctx.quadraticCurveTo(w * 0.88, h * 0.5, w, h * 0.4)
      ctx.stroke()
    } else if (kind === 'street') {
      ctx.fillStyle = ink2
      ctx.fillRect(0, h * 0.25, w * 0.55, h)
      ctx.fillStyle = ink
      ctx.fillRect(w * 0.55, h * 0.36, w * 0.45, h)
      for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) lit(24 + c * 86, h * 0.33 + r * 84, 40, 56)
      for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) lit(w * 0.6 + c * 70, h * 0.46 + r * 84, 34, 50)
      ctx.fillStyle = dark ? '#2a2018' : '#4a3a2a'
      ctx.fillRect(w * 0.6, h * 0.4, 170, 18)
    } else {
      ctx.fillStyle = ink2
      ctx.beginPath()
      ctx.moveTo(0, h)
      for (let x = 0; x <= w; x += 64) ctx.lineTo(x, h * 0.55 + Math.sin(x * 0.03) * 16 + (Math.floor(x / 128) % 2) * 22)
      ctx.lineTo(w, h)
      ctx.fill()
      ctx.fillStyle = ink
      for (const cx of [90, 260, 410]) ctx.fillRect(cx, h * 0.38 + rnd() * 20, 18, 60)
      ctx.strokeStyle = ink
      ctx.lineWidth = 1.2
      ctx.beginPath()
      ctx.moveTo(0, h * 0.3)
      ctx.quadraticCurveTo(w / 2, h * 0.42, w, h * 0.28)
      ctx.stroke()
    }
    if (time === 'night')
      for (let i = 0; i < 26; i++) {
        ctx.fillStyle = `rgba(230,236,240,${0.3 + rnd() * 0.5})`
        ctx.fillRect(rnd() * w, rnd() * h * 0.3, 1.4, 1.4)
      }
  })
}

// ───────────── мебель ─────────────

interface Mats {
  iron: THREE.MeshStandardMaterial
  brass: THREE.MeshStandardMaterial
  wood: THREE.MeshStandardMaterial
  woodD: THREE.MeshStandardMaterial
  tick: THREE.MeshStandardMaterial
  linen: THREE.MeshStandardMaterial
  net: THREE.MeshStandardMaterial
  steel: THREE.MeshStandardMaterial
}

interface BedRig {
  g: THREE.Group
  /** Матрац с подушкой и одеялом — пружинит целиком. */
  soft: THREE.Group
}

/**
 * Железная кровать: спинки из трубок с прутьями, боковые уголки, сетка, матрац (тик), подушка, одеяло.
 * Изголовье — у задней стены (zHead), ноги — к зрителю.
 */
function ironBed(k: Kit, M: Mats, parent: THREE.Object3D, x: number, zHead: number, o: { cover: THREE.Material; broken?: boolean }): BedRig {
  const g = k.group(x, 0, zHead, { parent })
  const hw = BED_W / 2
  const zf = BED_LEN
  for (const [z, top] of [
    [0, 1.06],
    [zf, 0.82],
  ] as const) {
    for (const s of [-1, 1]) {
      k.cyl(0.019, 0.019, top, M.iron, s * hw, 0, z, { parent: g, seg: 8 })
      k.ball(0.026, M.iron, s * hw, top + 0.01, z, { parent: g, seg: 10 })
    }
    for (const y of [top - 0.06, BED_Y + 0.1]) rod(k, [-hw, y, z], [hw, y, z], 0.014, M.iron, g, 6)
    const n = 7
    for (let i = 1; i < n; i++) {
      const bx = -hw + (i / n) * BED_W
      rod(k, [bx, BED_Y + 0.1, z], [bx, top - 0.06, z], 0.007, M.iron, g, 5)
    }
  }
  for (const s of [-1, 1]) k.box(0.04, 0.05, zf - 0.04, M.iron, s * (hw - 0.02), BED_Y - 0.06, zf / 2, { parent: g })
  k.box(BED_W - 0.08, 0.012, zf - 0.1, M.net, 0, BED_Y - 0.03, zf / 2, { parent: g, cast: false })
  k.bake(g)
  const sg = k.group(0, BED_Y - 0.02, zf / 2, { parent: g })
  soft(k, BED_W - 0.06, MAT_H, zf - 0.08, 0.04, M.tick, 0, 0, 0, sg)
  soft(k, 0.62, 0.12, 0.38, 0.05, M.linen, 0, MAT_H - 0.01, -zf / 2 + 0.28, sg)
  // одеяло — две трети матраца, край отвёрнут простынёй
  k.box(BED_W - 0.02, 0.035, zf * 0.62, o.cover, 0, MAT_H - 0.004, zf * 0.16, { parent: sg })
  for (const s of [-1, 1]) k.box(0.02, 0.18, zf * 0.62, o.cover, s * (BED_W / 2), MAT_H - 0.15, zf * 0.16, { parent: sg })
  k.box(BED_W - 0.02, 0.05, 0.1, M.linen, 0, MAT_H + 0.01, -zf * 0.15 + 0.05, { parent: sg })
  if (o.broken) {
    // «разбитый матрац»: пружины вылезли сбоку (к «ущелью») и прорвали тик у изголовья
    const coil = (c: V3, axis: 'x' | 'y', len: number, r: number) => {
      const pts: V3[] = []
      const n = 40
      for (let i = 0; i <= n; i++) {
        const a = (i / n) * Math.PI * 10
        const t = (i / n) * len
        pts.push(axis === 'x' ? [c[0] - t, c[1] + Math.sin(a) * r, c[2] + Math.cos(a) * r] : [c[0] + Math.cos(a) * r, c[1] + t, c[2] + Math.sin(a) * r])
      }
      k.tube(pts, 0.004, M.steel, { parent: sg, seg: 90, cast: false })
    }
    coil([-BED_W / 2 + 0.05, MAT_H * 0.55, -0.44], 'x', 0.09, 0.03)
    coil([-BED_W / 2 + 0.05, MAT_H * 0.45, -0.34], 'x', 0.07, 0.028)
    coil([-0.16, MAT_H - 0.02, -0.42], 'y', 0.07, 0.026)
    // прореха в тике
    k.ball(0.06, k.mat('#5a5040', { rough: 1 }), -0.16, MAT_H + 0.001, -0.42, { parent: sg, scale: [1, 0.12, 0.8], cast: false })
  }
  return { g, soft: sg }
}

/** Ночной столик: тумбочка с ящиком; на ней — эмалированная кружка. */
function nightstand(k: Kit, M: Mats, parent: THREE.Object3D, x: number, z: number): void {
  const g = k.group(x, 0, z, { parent })
  k.box(0.44, 0.62, 0.38, M.wood, 0, 0.06, 0, { parent: g })
  for (const [lx, lz] of [
    [-0.19, -0.16],
    [0.19, -0.16],
    [-0.19, 0.16],
    [0.19, 0.16],
  ] as const)
    k.box(0.03, 0.06, 0.03, M.woodD, lx, 0, lz, { parent: g })
  k.box(0.4, 0.14, 0.012, M.woodD, 0, 0.5, 0.196, { parent: g })
  k.ball(0.014, M.brass, 0, 0.57, 0.21, { parent: g, cast: false })
  k.box(0.38, 0.3, 0.012, M.woodD, 0, 0.12, 0.196, { parent: g })
  k.cyl(0.04, 0.04, 0.09, k.mat('#e8e4da', { rough: 0.35 }), 0.1, 0.68, -0.04, { parent: g, seg: 12 })
  k.bake(g)
}

/** Лампочка на шнуре (shade — с жестяным абажурчиком). Возвращает колбу (её свечение включает время суток). */
function bulb(k: Kit, p: V3, shade: boolean): THREE.Mesh {
  const g = k.group(p[0], 0, p[2])
  k.cyl(0.004, 0.004, H - p[1] - 0.05, k.mat('#1a1614', { rough: 0.8 }), 0, p[1] + 0.05, 0, { parent: g, seg: 5, cast: false })
  k.cyl(0.035, 0.03, 0.03, k.mat('#ddd6c4', { rough: 1 }), 0, H - 0.03, 0, { parent: g, seg: 10, cast: false })
  k.cyl(0.018, 0.02, 0.06, k.mat('#2a2622', { rough: 0.5, metal: 0.4 }), 0, p[1] + 0.02, 0, { parent: g, seg: 8, cast: false })
  if (shade) {
    const sh = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.1, 18, 1, true), k.mat('#3e4a44', { rough: 0.5, metal: 0.4, side: THREE.DoubleSide }))
    sh.position.set(0, p[1] + 0.02, 0)
    g.add(sh)
  }
  const glass = new THREE.MeshStandardMaterial({ color: '#f4ecd8', emissive: new THREE.Color('#ffd890'), emissiveIntensity: 0, roughness: 0.2 })
  const b = new THREE.Mesh(new THREE.SphereGeometry(0.035, 12, 9), glass)
  b.scale.set(1, 1.3, 1)
  b.position.set(0, p[1] - 0.02, 0)
  g.add(b)
  return b
}

/** Плюшевый диван: сиденье, спинка, валики подлокотников, точёные ножки. */
function sofa(k: Kit, parent: THREE.Object3D, plush: THREE.Material, wood: THREE.Material, x: number, z: number, ry: number): void {
  const g = k.group(x, 0, z, { parent, ry })
  soft(k, 1.7, 0.2, 0.66, 0.06, plush, 0, 0.28, 0, g)
  soft(k, 1.7, 0.62, 0.18, 0.07, plush, 0, 0.42, -0.3, g)
  for (const s of [-1, 1]) {
    soft(k, 0.18, 0.4, 0.66, 0.07, plush, s * 0.86, 0.3, 0, g)
    k.cyl(0.085, 0.085, 0.66, plush, s * 0.86, 0.7, 0.33, { parent: g, rx: 90, seg: 14 })
  }
  for (const [lx, lz] of [
    [-0.8, 0.26],
    [0.8, 0.26],
    [-0.8, -0.3],
    [0.8, -0.3],
  ] as const)
    k.cyl(0.03, 0.022, 0.28, wood, lx, 0, lz, { parent: g, seg: 8 })
  k.box(1.5, 0.12, 0.05, wood, 0, 1.03, -0.36, { parent: g })
  k.bake(g)
}

/** Плюшевое кресло. */
function armchair(k: Kit, parent: THREE.Object3D, plush: THREE.Material, wood: THREE.Material, x: number, z: number, ry: number): void {
  const g = k.group(x, 0, z, { parent, ry })
  soft(k, 0.7, 0.2, 0.62, 0.06, plush, 0, 0.28, 0, g)
  soft(k, 0.7, 0.6, 0.16, 0.07, plush, 0, 0.42, -0.28, g)
  for (const s of [-1, 1]) soft(k, 0.14, 0.36, 0.62, 0.06, plush, s * 0.34, 0.3, 0, g)
  for (const [lx, lz] of [
    [-0.3, 0.24],
    [0.3, 0.24],
    [-0.3, -0.26],
    [0.3, -0.26],
  ] as const)
    k.cyl(0.028, 0.02, 0.28, wood, lx, 0, lz, { parent: g, seg: 8 })
  k.bake(g)
}

/** Платяной шкаф с карнизом и двумя дверцами. */
function wardrobe(k: Kit, parent: THREE.Object3D, wood: THREE.Material, woodD: THREE.Material, x: number, z: number): void {
  const g = k.group(x, 0, z, { parent })
  k.box(1.1, 2.0, 0.55, wood, 0, 0.08, 0, { parent: g })
  k.box(1.18, 0.1, 0.62, woodD, 0, 2.08, 0, { parent: g })
  k.box(1.14, 0.08, 0.58, woodD, 0, 0, 0, { parent: g })
  k.box(0.012, 1.86, 0.02, woodD, 0, 0.15, 0.284, { parent: g })
  for (const s of [-1, 1]) k.box(0.03, 0.12, 0.03, k.mat('#c9a24a', { metal: 0.8, rough: 0.3 }), s * 0.05, 1.05, 0.292, { parent: g, cast: false })
  k.bake(g)
}

/** Пальма в кадке. */
function palm(k: Kit, parent: THREE.Object3D, x: number, z: number): void {
  const g = k.group(x, 0, z, { parent })
  k.cyl(0.26, 0.2, 0.42, k.mat('#5a3e28', { rough: 0.8 }), 0, 0, 0, { parent: g, seg: 12 })
  for (const y of [0.08, 0.32]) k.cyl(0.262, 0.262, 0.03, k.mat('#2a2622', { metal: 0.5, rough: 0.5 }), 0, y, 0, { parent: g, seg: 12 })
  k.cyl(0.03, 0.04, 0.9, k.mat('#5a4630', { rough: 1 }), 0, 0.42, 0, { parent: g, seg: 7 })
  const leaf = k.mat('#3e5a32', { rough: 0.8, side: THREE.DoubleSide })
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2
    const pts: V3[] = [
      [0, 1.3, 0],
      [Math.cos(a) * 0.35, 1.55, Math.sin(a) * 0.35],
      [Math.cos(a) * 0.7, 1.35, Math.sin(a) * 0.7],
      [Math.cos(a) * 0.85, 1.05, Math.sin(a) * 0.85],
    ]
    taper(k, pts, (t) => 0.05 * Math.sin(Math.PI * Math.min(1, t * 1.1)) + 0.004, leaf, { parent: g, seg: 12, sides: 4, cast: false })
  }
}

/** Круглый стол под скатертью до пола, с бахромой; на нём графин. */
function roundTable(k: Kit, parent: THREE.Object3D, cloth: THREE.Material, x: number, z: number): void {
  const g = k.group(x, 0, z, { parent })
  k.cyl(0.5, 0.56, 0.74, cloth, 0, 0.02, 0, { parent: g, seg: 24 })
  k.cyl(0.52, 0.52, 0.03, cloth, 0, 0.75, 0, { parent: g, seg: 24 })
  const fringe = new THREE.Mesh(new THREE.TorusGeometry(0.565, 0.012, 5, 40), k.mat('#c9a25a', { rough: 0.9 }))
  fringe.rotation.x = Math.PI / 2
  fringe.position.set(0, 0.04, 0)
  g.add(fringe)
  k.lathe(
    [
      [0.001, 0],
      [0.07, 0],
      [0.08, 0.08],
      [0.05, 0.18],
      [0.02, 0.24],
      [0.025, 0.28],
      [0.001, 0.29],
    ],
    k.mat('#c8d8d0', { rough: 0.05, metal: 0.2, transparent: true, opacity: 0.5 }),
    0.12,
    0.78,
    0.05,
    { parent: g },
  )
}

// ───────────── этаж в разрезе ─────────────

/** Чердак в разрезе: тёмный треугольник под двускатной крышей, печные трубы. */
function attic(k: Kit, x0: number, x1: number, y: number, z0: number, z1: number, parent: THREE.Object3D): void {
  const g = k.group(0, 0, 0, { parent })
  const w = x1 - x0
  const rise = 2.6
  k.extrude(
    [
      [x0, 0],
      [x1, 0],
      [(x0 + x1) / 2, rise],
    ],
    z1 - z0,
    k.mat('#3a322a', { rough: 1 }),
    0,
    y,
    z1,
    { parent: g },
  )
  const len = Math.hypot(w / 2, rise) + 0.4
  const ang = Math.atan2(rise, w / 2)
  for (const s of [-1, 1]) {
    const r = k.box(len, 0.14, z1 - z0 + 0.3, k.mat('#4e4c46', { rough: 0.7, metal: 0.25 }), 0, 0, 0, { parent: g })
    r.geometry.translate((s * len) / 2, 0, 0)
    r.position.set(s < 0 ? x1 + 0.22 : x0 - 0.22, y - 0.1, (z0 + z1) / 2)
    r.rotation.z = s * ang
  }
  for (const cx of [x0 + w * 0.3, x0 + w * 0.7]) k.box(0.5, rise * 0.95, 0.5, k.mat('#6a5446', { rough: 1 }), cx, y + rise * 0.4, (z0 + z1) / 2 - 1.5, { parent: g })
  k.bake(g)
}

interface Floor {
  doorR: THREE.Group
  doorL: THREE.Group
  bulbs: THREE.Mesh[]
  beds: BedRig[]
  wins: THREE.MeshBasicMaterial[]
  winKinds: OutKind[]
  dreamKasha: THREE.Group
  dreamRose: THREE.Group
  halo: THREE.Sprite
  bugs: THREE.Group
}

const DREAM_AT: V3 = [BEDS[1] - 0.15, 1.85, HEAD_Z + 0.9]

function floor(k: Kit, M: Mats): Floor {
  const g = k.group()
  const corrUp = k.tex(plaster('#cfc4a2', { worn: 0.7, key: 'sb-corr' }), [3, 3], { rough: 1 })
  const dado = k.mat('#3a5444', { rough: 0.45 })
  const dadoTop = k.mat('#2a3a30', { rough: 0.5 })
  const peel = k.tex(peelTex(), [2.6, 2.6], { rough: 1 })
  const plain = k.tex(plaster('#c4baa0', { worn: 0.6, key: 'sb-plain' }), [3, 3], { rough: 1 })
  const outer = k.tex(plaster('#b8ae94', { worn: 0.8, key: 'sb-outer' }), [3, 3], { rough: 1 })
  const sec = k.mat('#3e352d', { rough: 1 })
  const fl = k.tex(planks('#6a5038', { dir: 'h', n: 9, worn: 0.85, key: 'sb-floor' }), [1.6, 1.6], { rough: 0.85 })
  const flR = k.tex(planks('#7a6650', { dir: 'h', n: 9, worn: 1, key: 'sb-floor-r' }), [1.5, 1.5], { rough: 0.95 })
  const ceil = k.mat('#d8d0bc', { rough: 1 })

  // полы (в номере концессионеров — свои, вытертые доски) и потолок
  slab(k, -RX1, -RX0, ZR, ZF, 0, 0.02, fl, g)
  slab(k, -CX, CX, ZE, ZF, 0, 0.02, fl, g)
  slab(k, RX0, RX1, ZR, ZF, 0, 0.02, flR, g)
  slab(k, -RX1 - TO, RX1 + TO, ZE - TO, ZF, H, 0.02, ceil, g, true)
  // разрез: перекрытия (тёмные) — на 2,5 см ниже пола и выше потолка: грани не совпадают
  const depth = ZF - ZE + TO
  const zc = (ZE - TO + ZF) / 2
  k.box(2 * (RX1 + TO) + 0.3, 0.4, depth, sec, 0, -0.425, zc, { parent: g })
  k.box(2 * (RX1 + TO) + 0.3, 0.4, depth, sec, 0, H + 0.025, zc, { parent: g })
  // соседние этажи в разрезе — пустые, без света: стены коридора и номеров, задняя стена с тёмными окнами;
  // сверху — чердак под железной крышей, снизу — фундамент
  const upper = k.tex(plaster('#a89c84', { worn: 0.9, key: 'sb-upper' }), [3, 3], { rough: 1 })
  const darkGlass = k.mat('#1e1c1a', { rough: 0.4 })
  const UP0 = H + 0.425
  const UP1 = H + 3.3
  const LO0 = -3.1
  const LO1 = -0.425
  const ZB2 = ZR - 0.4
  for (const [y0, y1] of [
    [UP0, UP1],
    [LO0, LO1],
  ] as const) {
    const wins2 = [-3.4, 0, 3.4].filter((_, i) => y0 < 0 || i !== 1)
    wallX(k, -RX1 - TO, RX1 + TO, ZB2, 0.3, y0, y1, upper, wins2.map((wx) => rect(wx - 0.55, y0 + 0.75, 1.1, 1.35)), g)
    for (const wx of wins2) k.plane(1.1, 1.35, darkGlass, wx, y0 + 0.75 + 0.675, ZB2 - 0.22, { parent: g })
    for (const [x0, x1] of [
      [-RX1 - TO, -RX1],
      [-RX0, -CX],
      [CX, RX0],
      [RX1, RX1 + TO],
    ] as const) {
      k.box(x1 - x0, y1 - y0, ZF - ZB2, upper, (x0 + x1) / 2, y0, (ZB2 + ZF) / 2, { parent: g })
      k.box(x1 - x0 + 0.008, y1 - y0, 0.02, sec, (x0 + x1) / 2, y0, ZF + 0.012, { parent: g, cast: false })
    }
  }
  k.box(2 * (RX1 + TO) + 0.3, 0.3, depth, sec, 0, UP1, zc, { parent: g })
  k.box(2 * (RX1 + TO) + 0.3, 0.7, depth, sec, 0, LO0 - 0.7, zc, { parent: g })
  attic(k, -RX1 - TO - 0.15, RX1 + TO + 0.15, UP1 + 0.3, ZE - TO, ZF, g)

  // наружные стены (с окнами), задние стены передних номеров, стены коридора с дверями, торец коридора
  const winHole: P2[] = rect(WIN.z0, WIN.y0, WIN.z1 - WIN.z0, WIN.y1 - WIN.y0)
  wallZ(k, -RX1 - TO, TO, ZR - TI, ZF, 0, H, outer, [winHole], g)
  wallZ(k, RX1, TO, ZR - TI, ZF, 0, H, outer, [winHole], g)
  wallX(k, -RX1, -RX0, ZR, TI, 0, H, plain, [], g)
  wallX(k, RX0, RX1, ZR, TI, 0, H, peel, [], g)
  const doorHole = (z0: number, z1: number): P2[] => rect(z0, 0, z1 - z0, DOOR.h)
  const holes = [doorHole(DOOR.z0, DOOR.z1), ...FAR.map((d) => doorHole(d.z0, d.z1))]
  wallZ(k, -RX0, TI, ZE, ZF, 0, H, corrUp, holes, g)
  wallZ(k, CX, TI, ZE, ZF, 0, H, corrUp, holes, g)
  wallX(k, -CX, CX, ZE, TO, 0, H, corrUp, [rect(ENDWIN.x0, ENDWIN.y0, ENDWIN.x1 - ENDWIN.x0, ENDWIN.y1 - ENDWIN.y0)], g)
  // обшивка своего номера — облупленной краской (тонкие слои с проёмами, развёртка в метрах)
  wallZ(k, RX0 + 0.006, 0.004, ZR, ZF - 0.025, 0.02, H - 0.02, peel, [doorHole(DOOR.z0 - 0.04, DOOR.z1 + 0.04)], g, false)
  wallZ(k, RX1 - 0.01, 0.004, ZR, ZF - 0.025, 0.02, H - 0.02, peel, [rect(WIN.z0 - 0.02, WIN.y0 - 0.02, WIN.z1 - WIN.z0 + 0.04, WIN.y1 - WIN.y0 + 0.04)], g, false)

  // масляная панель по низу стен коридора — в обход дверей; на торце — под окном
  const dadoStrip = (x: number, z0: number, z1: number) => {
    if (z1 - z0 < 0.05) return
    k.box(0.012, 1.25, z1 - z0, dado, x, 0, (z0 + z1) / 2, { parent: g, cast: false })
    k.box(0.02, 0.04, z1 - z0, dadoTop, x + Math.sign(x) * 0.002, 1.25, (z0 + z1) / 2, { parent: g, cast: false })
  }
  const cuts = [{ z0: DOOR.z0, z1: DOOR.z1 }, ...FAR].sort((a, b) => a.z0 - b.z0)
  for (const x of [-CX + 0.008, CX - 0.008]) {
    let z = ZE + 0.02
    for (const c of cuts) {
      dadoStrip(x, z, c.z0 - 0.08)
      z = c.z1 + 0.08
    }
    dadoStrip(x, z, ZF - 0.03)
  }
  k.box(2 * CX - 0.04, 0.9, 0.012, dado, 0, 0, ZE + 0.008, { parent: g, cast: false })
  // срез стен: тёмные торцы, чуть шире стен
  const cap = (x0: number, x1: number) => k.box(x1 - x0 + 0.008, H, 0.02, sec, (x0 + x1) / 2, 0, ZF + 0.012, { parent: g, cast: false })
  cap(-RX1 - TO, -RX1)
  cap(RX1, RX1 + TO)
  cap(-RX0, -CX)
  cap(CX, RX0)
  // плинтусы
  const base = k.mat('#4a3a2c', { rough: 0.8 })
  k.box(RX1 - RX0 - 0.04, 0.1, 0.02, base, (RX0 + RX1) / 2, 0, ZR + 0.02, { parent: g, cast: false })
  k.box(RX1 - RX0 - 0.04, 0.1, 0.02, base, -(RX0 + RX1) / 2, 0, ZR + 0.014, { parent: g, cast: false })

  // окна: рамы, стёкла, подоконники; за ними — плоскости «улицы» (меняются со временем суток)
  const frame = k.mat('#ddd4bc', { rough: 0.8 })
  const glass = k.mat('#3a464a', { rough: 0.15, metal: 0.3, transparent: true, opacity: 0.32 })
  const wins: THREE.MeshBasicMaterial[] = []
  const winKinds: OutKind[] = []
  const outPlane = (kind: OutKind, w: number, h: number, x: number, y: number, z: number, ry: number) => {
    const out = new THREE.MeshBasicMaterial({ color: 0xffffff, fog: false })
    wins.push(out)
    winKinds.push(kind)
    k.plane(w, h, out, x, y, z, { parent: g, ry })
  }
  const sashSide = (xMid: number, kind: OutKind) => {
    const zcw = (WIN.z0 + WIN.z1) / 2
    const w = WIN.z1 - WIN.z0
    const hh = WIN.y1 - WIN.y0
    const wg = k.group(xMid, 0, zcw, { parent: g, ry: 90 })
    const b = 0.06
    k.box(w, b, 0.08, frame, 0, WIN.y0, 0, { parent: wg })
    k.box(w, b, 0.08, frame, 0, WIN.y1 - b, 0, { parent: wg })
    for (const s of [-1, 1]) k.box(b, hh - 2 * b, 0.08, frame, s * (w / 2 - b / 2), WIN.y0 + b, 0, { parent: wg })
    k.box(b * 0.6, hh - 2 * b, 0.05, frame, 0, WIN.y0 + b, 0, { parent: wg })
    k.box(w - 2 * b, b * 0.6, 0.05, frame, 0, WIN.y0 + hh * 0.66, 0, { parent: wg })
    k.plane(w - 0.02, hh - 0.02, glass, 0, WIN.y0 + hh / 2, -0.012, { parent: wg })
    const side = xMid > 0 ? 1 : -1
    // «улица» — сразу за стеной: снаружи её закрывает сама стена
    outPlane(kind, 2.8, 2.5, side * (RX1 + TO + 0.35), WIN.y0 + hh / 2, zcw - 0.25 * side, side > 0 ? -90 : 90)
    // подоконник — внутрь комнаты
    k.box(0.26, 0.05, w + 0.16, frame, xMid - side * (TO / 2 + 0.09), WIN.y0 - 0.05, zcw, { parent: g })
  }
  sashSide(RX1 + TO / 2, 'yard')
  sashSide(-RX1 - TO / 2, 'street')
  {
    const w = ENDWIN.x1 - ENDWIN.x0
    const hh = ENDWIN.y1 - ENDWIN.y0
    const z = ZE - TO / 2
    const b = 0.06
    k.box(w, b, 0.08, frame, 0, ENDWIN.y0, z, { parent: g })
    k.box(w, b, 0.08, frame, 0, ENDWIN.y1 - b, z, { parent: g })
    for (const s of [-1, 1]) k.box(b, hh - 2 * b, 0.08, frame, s * (w / 2 - b / 2), ENDWIN.y0 + b, z, { parent: g })
    k.box(b * 0.6, hh - 2 * b, 0.05, frame, 0, ENDWIN.y0 + b, z, { parent: g })
    k.box(w - 2 * b, b * 0.6, 0.05, frame, 0, ENDWIN.y0 + hh * 0.66, z, { parent: g })
    k.plane(w - 0.02, hh - 0.02, glass, 0, ENDWIN.y0 + hh / 2, z - 0.012, { parent: g })
    k.box(w + 0.2, 0.05, 0.28, frame, 0, ENDWIN.y0 - 0.05, ZE + 0.1, { parent: g })
    outPlane('roofs', 3.4, 3.0, 0, ENDWIN.y0 + hh / 2, ZE - TO - 1.2, 0)
  }

  // ковровая дорожка по коридору (развёртка — по метру на повтор)
  const runLen = ZF - ZE - 0.4
  k.box(1.0, 0.008, runLen, k.texN(runnerTex(), 1, runLen, { rough: 0.95 }), 0, 0.0, (ZE + ZF) / 2 - 0.1, { parent: g, cast: false })
  // рукомойник в конце коридора с полотенцем, ведро; плевательница; доска с правилами
  const tin = k.mat('#8a8c88', { rough: 0.4, metal: 0.6 })
  k.box(0.36, 0.42, 0.04, k.mat('#5a4a38', { rough: 0.8 }), -0.66, 1.2, ZE + 0.034, { parent: g })
  k.cyl(0.11, 0.13, 0.28, tin, -0.66, 1.3, ZE + 0.17, { parent: g, seg: 12 })
  k.cyl(0.015, 0.012, 0.08, tin, -0.66, 1.22, ZE + 0.17, { parent: g, seg: 6 })
  k.box(0.38, 0.06, 0.32, tin, -0.66, 0.84, ZE + 0.21, { parent: g })
  k.cyl(0.12, 0.1, 0.62, k.mat('#4a3e30', { rough: 0.8 }), -0.66, 0.2, ZE + 0.21, { parent: g, seg: 10 })
  k.box(0.08, 0.5, 0.03, k.mat('#ece6d6', { rough: 1 }), -0.42, 0.98, ZE + 0.036, { parent: g, cast: false })
  k.cyl(0.13, 0.1, 0.3, k.mat('#5a5c58', { rough: 0.5, metal: 0.5 }), 0.62, 0, -4.6, { parent: g, seg: 12 })
  const rules = k.group(-CX + 0.012, 1.95, -3.95, { parent: g, ry: 90 })
  k.box(0.58, 0.78, 0.02, k.mat('#3a2a1e', { rough: 0.8 }), 0, -0.39, 0.012, { parent: rules, cast: false })
  k.plane(0.52, 0.72, k.mat('#ffffff', { map: rulesTex(), rough: 0.9 }), 0, 0, 0.026, { parent: rules })

  // двери: дальние — закрыты (запекаются), передние — на петлях у задней кромки проёма
  const doorM = k.mat('#ffffff', { map: doorTex(), rough: 0.6 })
  const knob = k.mat('#b8963a', { rough: 0.3, metal: 0.85 })
  const keyhole = k.mat('#0e0c0a', { rough: 0.6 })
  const jamb = k.mat('#d8d2c0', { rough: 0.7 })
  const doorLeaf = (parent: THREE.Object3D, w: number, side: 1 | -1, num: string) => {
    k.box(0.045, DOOR.h - 0.02, w - 0.03, doorM, 0, 0, w / 2, { parent })
    for (const s of [-1, 1]) {
      k.ball(0.022, knob, s * 0.045, 1.0, w - 0.1, { parent, cast: false })
      // накладка замка со скважиной — под ручкой
      k.box(0.006, 0.08, 0.04, knob, s * 0.026, 0.86, w - 0.1, { parent, cast: false })
      k.box(0.004, 0.026, 0.009, keyhole, s * 0.0305, 0.88, w - 0.1, { parent, cast: false })
    }
    k.plane(0.11, 0.08, k.mat('#ffffff', { map: numTex(num), rough: 0.4 }), side * 0.026, 1.7, w / 2, { parent, ry: side * 90 })
  }
  const jambs = (x: number, z0: number, z1: number) => {
    for (const z of [z0, z1]) k.box(TI + 0.04, DOOR.h + 0.06, 0.06, jamb, x, 0, z, { parent: g })
    k.box(TI + 0.04, 0.08, z1 - z0 + 0.12, jamb, x, DOOR.h, (z0 + z1) / 2, { parent: g })
  }
  const nums = { L: ['15', '17'], R: ['14', '16'] }
  FAR.forEach((d, i) => {
    for (const side of [-1, 1] as const) {
      const x = side < 0 ? -CX - TI / 2 : CX + TI / 2
      jambs(x, d.z0, d.z1)
      // номерок — на стороне коридора: у левых дверей — к +X, у правых — к −X
      const dg = k.group(x, 0, d.z0, { parent: g })
      doorLeaf(dg, d.z1 - d.z0, side < 0 ? 1 : -1, side < 0 ? nums.L[i] : nums.R[i])
    }
  })
  jambs(-CX - TI / 2, DOOR.z0, DOOR.z1)
  jambs(CX + TI / 2, DOOR.z0, DOOR.z1)
  k.bake(g)
  const doorL = k.group(-CX - TI / 2, 0, DOOR.z0)
  doorLeaf(doorL, DOOR.z1 - DOOR.z0, 1, '13')
  const doorR = k.group(CX + TI / 2, 0, DOOR.z0)
  doorLeaf(doorR, DOOR.z1 - DOOR.z0, -1, '12')

  const bulbs = [bulb(k, BULB_R, false), bulb(k, BULB_L, true), ...BULBS_C.map((p) => bulb(k, p, false))]

  // ── номер концессионеров: две кровати и ночной столик ──
  const blanket = k.mat('#ffffff', { map: blanketTex('grey', '#6e6a62'), rough: 1 })
  const blanket2 = k.mat('#ffffff', { map: blanketTex('brown', '#6a5a4a'), rough: 1 })
  const beds = [ironBed(k, M, k.root, BEDS[0], HEAD_Z, { cover: blanket }), ironBed(k, M, k.root, BEDS[1], HEAD_Z, { cover: blanket2, broken: true })]
  nightstand(k, M, k.root, NIGHT[0], NIGHT[2])
  // три крюка у двери; полотенце на гвозде у окна
  const rg = k.group(RX0 + 0.012, 1.7, -2.0, { ry: 90 })
  k.box(0.6, 0.08, 0.02, M.wood, 0, 0, 0.0, { parent: rg })
  for (const dx of [-0.2, 0, 0.2]) k.cyl(0.008, 0.008, 0.07, M.iron, dx, 0.04, 0.04, { parent: rg, rx: 70, seg: 5, cast: false })
  k.bake(rg)
  drape(k, 0.32, 0.6, 2, 0.015, k.mat('#e4dccc', { rough: 1, side: THREE.DoubleSide }), RX1 - 0.04, 1.75, -0.6, { ry: -90 })

  // ── номер слева: шкаф и кровать — общие, остальное — по флагу nomer ──
  const wood = k.mat('#6a4a30', { rough: 0.55 })
  const woodD = k.mat('#3e2a1c', { rough: 0.5 })
  wardrobe(k, k.root, wood, woodD, -RX0 - 0.7, ZR + 0.32)
  ironBed(k, M, k.root, LBED, HEAD_Z, { cover: blanket })
  const OM = officeMats(k)
  /** Обшивка номера слева (обои): тонкие слои с проёмами окна и двери, развёртка в метрах. */
  const skin = (grp: THREE.Group, m: THREE.Material) => {
    wallX(k, -RX1 + 0.01, -RX0 - 0.01, ZR + 0.01, 0.004, 0.02, H - 0.02, m, [], grp, false)
    wallZ(k, -RX1 + 0.006, 0.004, ZR + 0.012, ZF - 0.025, 0.02, H - 0.02, m, [rect(WIN.z0 - 0.02, WIN.y0 - 0.02, WIN.z1 - WIN.z0 + 0.04, WIN.y1 - WIN.y0 + 0.04)], grp, false)
    wallZ(k, -RX0 - 0.01, 0.004, ZR + 0.012, ZF - 0.025, 0.02, H - 0.02, m, [doorHole(DOOR.z0 - 0.04, DOOR.z1 + 0.04)], grp, false)
  }
  // семирублевый
  const v7 = k.group()
  skin(v7, k.tex(wallpaper('#6a2a2a', '#7e3632', '#c9a25a'), [1.2, 1.2], { rough: 0.9 }))
  const plush = k.mat('#8a2a26', { rough: 0.95 })
  sofa(k, v7, plush, woodD, -RX1 + 0.42, -0.05, 90)
  armchair(k, v7, plush, woodD, -2.3, 0.15, -150)
  roundTable(k, v7, k.mat('#5a2420', { rough: 0.95 }), -3.35, -0.25)
  palm(k, v7, -RX1 + 0.42, ZR + 0.42)
  const velvet = k.mat('#7a2222', { rough: 1, side: THREE.DoubleSide })
  for (const zc2 of [WIN.z0 - 0.15, WIN.z1 + 0.15]) drape(k, 0.5, 2.3, 3, 0.05, velvet, -RX1 + 0.1, H - 0.18, zc2, { ry: 90, parent: v7, gather: 0.3 })
  k.cyl(0.015, 0.015, WIN.z1 - WIN.z0 + 1.0, M.brass, -RX1 + 0.12, H - 0.16, WIN.z0 - 0.5, { parent: v7, rx: 90, seg: 6 })
  const ch = k.group(-3.35, 0, -0.25, { parent: v7 })
  k.cyl(0.006, 0.006, 0.7, M.brass, 0, H - 0.7, 0, { parent: ch, seg: 4, cast: false })
  k.cyl(0.32, 0.12, 0.22, k.mat('#c8a06a', { rough: 0.6, side: THREE.DoubleSide }), 0, H - 0.92, 0, { parent: ch, seg: 18 })
  const fr = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.01, 4, 30), k.mat('#8a2a26', { rough: 1 }))
  fr.rotation.x = Math.PI / 2
  fr.position.set(0, H - 0.94, 0)
  ch.add(fr)
  for (const [dz, top] of [
    [0, 1.06],
    [BED_LEN, 0.82],
  ] as const)
    for (const s of [-1, 1]) k.ball(0.046, M.brass, LBED + s * (BED_W / 2), top + 0.035, HEAD_Z + dz, { parent: v7, seg: 12 })
  k.box(BED_W + 0.04, 0.012, BED_LEN * 0.66, k.mat('#ffffff', { map: laceTex(), rough: 1 }), LBED, BED_Y + MAT_H + 0.02, HEAD_Z + BED_LEN * 0.6, { parent: v7, cast: false })
  k.box(2.4, 0.008, 1.7, k.mat('#ffffff', { map: rugTex('good', 0), rough: 1 }), -3.0, 0.0, -0.6, { parent: v7, cast: false })
  k.when((f) => f.nomer === '7', v7)

  // пятирублевый: блёклые обои, облезший ковёр на полу и на стене над кроватью, умывальник, столик со стулом
  const v5 = k.group()
  skin(v5, k.tex(wallpaper('#9a9474', '#8a8466', '#6a6650'), [1.2, 1.2], { rough: 1 }))
  const shabby = k.mat('#ffffff', { map: rugTex('shabby', 1), rough: 1 })
  k.box(2.4, 0.008, 1.6, shabby, -3.0, 0.0, -0.55, { parent: v5, cast: false })
  k.plane(1.6, 1.1, shabby, LBED, 1.78, ZR + 0.02, { parent: v5 })
  const ws = k.group(-RX0 - 0.3, 0, -2.6, { parent: v5, ry: -90 })
  k.box(0.7, 0.78, 0.42, wood, 0, 0, 0, { parent: ws })
  k.box(0.74, 0.04, 0.46, k.mat('#d8d4c8', { rough: 0.3 }), 0, 0.78, 0, { parent: ws })
  k.cyl(0.18, 0.12, 0.1, k.mat('#e8e4da', { rough: 0.3 }), 0, 0.82, 0, { parent: ws, seg: 16 })
  k.lathe(
    [
      [0.001, 0],
      [0.08, 0],
      [0.09, 0.14],
      [0.05, 0.24],
      [0.07, 0.3],
      [0.001, 0.3],
    ],
    k.mat('#e8e4da', { rough: 0.3 }),
    0.22,
    0.82,
    0.05,
    { parent: ws },
  )
  k.bake(ws)
  stamp(k, 'sb-table5', tableTpl(OM, 0.8, 0.6), [{ x: -RX1 + 0.55, z: -2.1, turn: 90 }], v5)
  stamp(k, 'sb-bent5', bentChairTpl(OM), [{ x: -RX1 + 1.15, z: -1.85, turn: -80 }], v5)
  k.cyl(0.12, 0.09, 0.28, k.mat('#5a5c58', { rough: 0.5, metal: 0.5 }), -1.5, 0, 0.2, { parent: v5, seg: 12 })
  k.when((f) => f.nomer === '5', v5)

  // трехрублевый: светлые обои в полоску, стол со скатертью, два стула — и пейзажи по всем стенам
  const v3 = k.group()
  skin(v3, k.tex(wallpaper('#cfc4a4', '#bfb48e', '#8a7a5a'), [1.0, 1.0], { rough: 1 }))
  const gold = k.mat('#b08a40', { rough: 0.35, metal: 0.7 })
  picture(k, landscapeTex(0), 1.1, 0.8, LBED, 1.95, ZR + 0.02, gold, v3)
  picture(k, landscapeTex(1), 0.62, 0.46, -4.45, 1.8, ZR + 0.02, gold, v3)
  picture(k, landscapeTex(2), 0.7, 0.52, -RX1 + 0.016, 1.8, WIN.z1 + 0.85, gold, v3, 90)
  picture(k, landscapeTex(3), 0.66, 0.5, -RX1 + 0.016, 1.8, WIN.z0 - 0.42, gold, v3, 90)
  picture(k, landscapeTex(4), 0.6, 0.46, -RX0 - 0.016, 1.8, -2.4, gold, v3, -90)
  roundTable(k, v3, k.mat('#d8d0b8', { rough: 1 }), -3.2, -0.3)
  stamp(k, 'sb-bent3', bentChairTpl(OM), [
    { x: -3.95, z: -0.2, turn: 80 },
    { x: -2.45, z: -0.25, turn: -80 },
  ], v3)
  k.when((f) => f.nomer === '3', v3)

  // простой номер (без флага): гладкая побелка, столик и стул — номер 13 главы XII
  const v0 = k.group()
  skin(v0, plain)
  stamp(k, 'sb-table0', tableTpl(OM, 0.7, 0.5), [{ x: -RX1 + 0.5, z: -1.2, turn: 90 }], v0)
  stamp(k, 'sb-bent0', bentChairTpl(OM), [{ x: -2.4, z: -0.6, turn: -120 }], v0)
  k.when((f) => !['7', '5', '3'].includes(f.nomer ?? ''), v0)

  // ── «розовая мечта» и каша с маслом — над кроватью Ипполита Матвеевича ──
  const dreamKasha = k.group(...DREAM_AT)
  const pot = k.mat('#3a3430', { rough: 0.5, metal: 0.4 })
  k.lathe(
    [
      [0.001, 0],
      [0.12, 0],
      [0.16, 0.08],
      [0.17, 0.18],
      [0.15, 0.2],
      [0.001, 0.2],
    ],
    pot,
    0,
    -0.1,
    0,
    { parent: dreamKasha },
  )
  k.ball(0.15, k.mat('#d8c08a', { rough: 0.8 }), 0, 0.1, 0, { parent: dreamKasha, scale: [1, 0.38, 1] })
  k.box(0.08, 0.04, 0.06, k.mat('#f2d870', { rough: 0.4 }), 0.02, 0.14, 0.0, { parent: dreamKasha })
  for (const s of [-1, 1]) k.box(0.05, 0.02, 0.02, pot, s * 0.19, 0.06, 0, { parent: dreamKasha })
  const dreamRose = k.group(...DREAM_AT)
  const walnut = k.mat('#6a4a2c', { rough: 0.5 })
  for (let i = 0; i < 5; i++) {
    const a = ((i - 2) / 5) * Math.PI * 0.9
    const c = k.group(Math.sin(a) * 0.5, -0.1 + Math.cos(a) * 0.1, -Math.cos(a) * 0.15, { parent: dreamRose, ry: a / D2R })
    k.box(0.16, 0.025, 0.16, walnut, 0, 0.12, 0, { parent: c })
    k.box(0.16, 0.2, 0.02, walnut, 0, 0.145, -0.07, { parent: c })
    for (const [lx, lz] of [
      [-0.07, 0.07],
      [0.07, 0.07],
      [-0.07, -0.07],
      [0.07, -0.07],
    ] as const)
      k.box(0.015, 0.12, 0.015, walnut, lx, 0, lz, { parent: c })
  }
  const gem = new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: new THREE.Color('#fff2f0'), emissiveIntensity: 0.9, roughness: 0.05, metalness: 0.4 })
  for (let i = 0; i < 9; i++) {
    const m = new THREE.Mesh(new THREE.OctahedronGeometry(0.03, 0), gem)
    m.position.set((i - 4) * 0.11, 0.32 + Math.sin(i * 1.7) * 0.06, 0.05)
    dreamRose.add(m)
  }
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: haloTex(), color: '#ffb8b0', transparent: true, opacity: 0, depthWrite: false, fog: false }))
  halo.scale.set(1.9, 1.2, 1)
  halo.position.set(DREAM_AT[0], DREAM_AT[1] + 0.05, DREAM_AT[2] - 0.05)
  k.root.add(halo)
  dreamKasha.visible = dreamRose.visible = false

  // клопы — «доисторические животные в матрацах»
  const bugs = k.group()
  const bugM = k.mat('#3a1c14', { rough: 0.4 })
  for (let i = 0; i < 7; i++) k.ball(0.012, bugM, 0, 0, 0, { parent: bugs, scale: [1, 0.5, 1.4], seg: 6, cast: false })
  bugs.visible = false

  return { doorR, doorL, bulbs, beds, wins, winKinds, dreamKasha, dreamRose, halo, bugs }
}

// ───────────── улица: «Сорбонна» и «Ливадия» ─────────────

function street(k: Kit): THREE.Mesh {
  const g = k.group()
  k.box(30, 0.05, 10, k.texN(cobbleTex(), 15, 5, { rough: 0.9 }), SX, -0.05, SZ + 7, { parent: g, cast: false })
  k.box(30, 0.14, 2.2, k.texN(slabTex(), 15, 1.1, { rough: 0.95 }), SX, 0, SZ + 1.1, { parent: g })
  k.box(30, 0.16, 0.14, k.mat('#8a8274', { rough: 1 }), SX, -0.02, SZ + 2.27, { parent: g })
  // «Сорбонна»: три этажа, подъезд посередине; «Ливадия» — два этажа, впритык справа
  stoneHouse(k, { x0: SX - 7.2, w: 13.4, z: SZ, floors: 3, fh: 3.3, color: '#c4b08a', trim: '#e2d6bc', wins: [0.9, 2.9, 4.8, 7.6, 9.5, 11.5], door: { x: 5.95, w: 1.5, h: 2.6, color: '#4a3020' }, key: 'sb-sorb', rust: true, sandrik: true, lit: ['evening', 'night'], depth: 8, parent: g })
  stoneHouse(k, { x0: SX + 6.3, w: 9.0, z: SZ - 0.3, floors: 2, fh: 3.4, color: '#a89a80', trim: '#cfc4ac', wins: [0.8, 2.8, 4.8, 6.8], door: { x: 7.4, w: 1.1, h: 2.4 }, key: 'sb-liv', lit: ['evening', 'night'], depth: 8, parent: g })
  // слева — глухой брандмауэр соседнего дома
  k.box(5, 9, 6, k.texN(plaster('#9a9080', { worn: 1, key: 'sb-fire' }), 1.3, 2.2, { rough: 1 }), SX - 9.8, 0, SZ - 3.2, { parent: g })
  // вывески над первым этажом
  const sorbSign = canvasTex('sb-sign-sorb', 1024, 128, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#1e2a24'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = '#c9a25a'
    ctx.lineWidth = 5
    ctx.strokeRect(9, 9, w - 18, h - 18)
    fitText(ctx, 'МЕБЛИРОВАННЫЕ КОМНАТЫ «СОРБОННА»', w / 2, h / 2 + 3, 70, w * 0.9, { font: SERIF, color: '#eadbb0', weight: 700, ls: 0.04 })
    stains(ctx, w, h, rnd, 10, 0.25, 0.3)
  })
  board(k, sorbSign, 8.6, 0.72, SX - 0.5, 4.36, SZ + 0.16, { parent: g, frame: '#2a2018' })
  const livSign = canvasTex('sb-sign-liv', 768, 160, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#e4dcc4'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = RED
    ctx.lineWidth = 6
    ctx.strokeRect(10, 10, w - 20, h - 20)
    fitText(ctx, 'МЕБЛ. КОМНАТЫ', w / 2, h * 0.32, 40, w * 0.6, { font: SERIF, color: INK, weight: 700, ls: 0.1 })
    fitText(ctx, '«ЛИВАДИЯ»', w / 2, h * 0.7, 64, w * 0.8, { font: SERIF, color: RED, weight: 700, ls: 0.06 })
    stains(ctx, w, h, rnd, 12, 0.3, 0.3)
  })
  board(k, livSign, 4.4, 0.92, SX + 10.8, 4.42, SZ - 0.14, { parent: g, frame: '#3a2a1e' })
  // фонарь у подъезда
  const iron = k.mat('#2a2826', { rough: 0.5, metal: 0.5 })
  k.cyl(0.05, 0.08, 3.4, iron, SX - 1.3, 0.14, SZ + 1.95, { parent: g, seg: 8 })
  k.cyl(0.2, 0.05, 0.14, iron, SX - 1.3, 3.9, SZ + 1.95, { parent: g, seg: 8 })
  k.bake(g)
  const lampGlass = new THREE.MeshStandardMaterial({ color: '#e8dcb0', emissive: new THREE.Color('#ffd890'), emissiveIntensity: 0, roughness: 0.3 })
  return k.box(0.26, 0.36, 0.26, lampGlass, SX - 1.3, 3.54, SZ + 1.95, { cast: false })
}

// ───────────── люди ─────────────

const snapP = new THREE.Vector3()
/**
 * Вид на говорящего — сразу после перестановки куклы: движок читает вид в момент показа строки, а trackView
 * обновит его только на следующем кадре — без этого камера уезжает на прежнее место куклы.
 */
function snapView(view: View3D, d: Doll, clock: number, o: { down?: number; w?: number; h?: number; yawMax?: number } = {}): void {
  if (!d.root.visible) return
  d.update(clock, 0)
  d.root.updateMatrixWorld(true)
  d.head.getWorldPosition(snapP)
  view.at = [snapP.x, snapP.y - (o.down ?? 0.1), snapP.z]
  view.w = o.w ?? 1.35
  view.h = o.h ?? 1.0
  let a = d.v.turn ?? 0
  while (a > 180) a -= 360
  while (a < -180) a += 360
  const m = o.yawMax ?? 35
  view.yaw = Math.min(m, Math.max(-m, a * 0.55))
  view.pitch = 6
}

const STAND: Pose = { legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], sit: false, lean: 0, twist: 0, bow: 0 }

function people(k: Kit, F: Floor, views: Record<string, View3D>): void {
  const plain = doll(k, OSTAP, 0, 0, STAND)
  const shirt = doll(k, OSTAP_SHIRT, 0, 0, STAND)
  const vest = doll(k, OSTAP_VEST, 0, 0, STAND)
  const ipp = doll(k, IPPOLIT_BALD, 0, 0, STAND)
  const kor = doll(k, KORIDOR, 0, 0, STAND)
  const maid = doll(k, GORNICHNAYA, 0, 0, STAND)
  const uprav = doll(k, UPRAV, 0, 0, STAND)
  for (const d of [plain, shirt, vest, ipp, kor, maid, uprav]) d.root.visible = false
  for (const d of [plain, shirt, vest]) k.talker('ostap', d)
  k.talker('ipp', ipp)
  k.talker('koridor', kor)
  let ostap: Doll = plain
  trackView(k, views.ostap, () => (ostap.root.visible ? ostap : null), { yawMax: 40 })
  trackView(k, views.ipp, () => (ipp.root.visible ? ipp : null), { yawMax: 40, w: 1.45, h: 1.1 })
  trackView(k, views.koridor, () => (kor.root.visible ? kor : null), { yawMax: 45 })

  // гарусный жилет поверх рубахи «ковбой» — накладкой на корпус куклы без пиджака
  {
    const R = 0.19
    const gap = 0.55
    const m = new THREE.Mesh(new THREE.CylinderGeometry(R, R * 1.03, 0.44, 24, 1, true, gap / 2, Math.PI * 2 - gap), k.mat('#3b7bd4', { rough: 0.9, side: THREE.DoubleSide }))
    m.scale.set(1, 1, 0.82)
    m.position.set(0, 0.155, 0)
    m.castShadow = true
    shirt.torso.add(m)
    for (let i = 0; i < 4; i++) k.ball(0.009, k.mat('#1c1a18', { rough: 0.4 }), 0.04, 0.03 + i * 0.075, R * 0.82 - 0.002, { parent: shirt.torso, cast: false })
  }
  // пиджак в руке
  const jacket = inHand(k, shirt, 'R', 0, -0.05, 0.02)
  {
    const green = k.mat('#4d6a3a', { rough: 0.95, side: THREE.DoubleSide })
    k.box(0.05, 0.04, 0.3, green, 0, -0.03, 0, { parent: jacket })
    drape(k, 0.32, 0.48, 2, 0.025, green, 0, -0.04, 0, { parent: jacket, ry: 90 })
    for (const s of [-1, 1]) k.cyl(0.036, 0.032, 0.36, green, 0.015, -0.42, s * 0.15, { parent: jacket, seg: 8 })
  }
  jacket.visible = false
  // рубль двадцать «на представительство» — в руке Ипполита Матвеевича
  const money = inHand(k, ipp, 'R', 0, -0.07, 0.04, [0, 0, 80])
  k.plane(0.13, 0.065, k.mat('#c8b07a', { rough: 0.9, side: THREE.DoubleSide }), 0, 0, 0, { parent: money })
  money.visible = false
  // бельё у горничной, ключи у управляющего, полотенце на руке коридорного
  const linen = inHand(k, maid, 'L', 0.06, -0.04, 0.1)
  soft(k, 0.36, 0.16, 0.26, 0.05, k.mat('#ece6d6', { rough: 1 }), 0, 0, 0, linen)
  const keys = inHand(k, uprav, 'R', 0, -0.06, 0.03)
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.04, 0.005, 5, 14), k.mat('#b8963a', { metal: 0.8, rough: 0.3 }))
  keys.add(ring)
  for (let i = 0; i < 4; i++) k.box(0.012, 0.08, 0.004, k.mat('#9a8a5a', { metal: 0.8, rough: 0.35 }), Math.sin(i) * 0.03, -0.07, 0, { parent: keys, rz: (i - 1.5) * 18, cast: false })
  const towel = inHand(k, kor, 'L', 0, -0.02, 0.02)
  k.box(0.05, 0.3, 0.16, k.mat('#ece6d6', { rough: 1 }), 0, -0.2, 0, { parent: towel, cast: false })

  // держатель лежачей куклы: на правой кровати, ноги — у изножья; внутри него поворот куклы катает её «с боку на бок»
  const LIE_Y = BED_Y - 0.02 + MAT_H + 0.12
  const lie = k.group(BEDS[1] + 0.02, LIE_Y, FOOT_Z - 0.02, { rx: -90 })

  const cueO = new Cue()
  const cueI = new Cue()
  const cueK = new Cue()
  const cueS = new Cue()
  let os = ''
  let is = ''
  let ks = ''
  let ss = ''
  let lying = false
  let doorTo = 0
  let doorLTo = 0
  const toBed = () => {
    if (lying) return
    lying = true
    lie.add(ipp.root)
    ipp.root.position.set(0, 0, 0)
    ipp.v.turn = 0
  }
  const toFloor = () => {
    if (!lying) return
    lying = false
    k.root.add(ipp.root)
    ipp.root.position.y = 0
  }
  /** Ходить взад-вперёд по точкам, пока жива затея. */
  const loop = (d: Doll, cue: Cue, id: number, pts: [number, number][], speed: number, pause: number) => {
    const step = async (j: number): Promise<void> => {
      if (!cue.live(id)) return
      const [x, z] = pts[j % pts.length]
      await d.walkTo(x, z, speed)
      if (!cue.live(id)) return
      await d.wait(pause)
      return step(j + 1)
    }
    void step(1)
  }
  const enterO = (s: string) => {
    const id = cueO.next()
    const d = ostap
    switch (s) {
      case 'street':
        d.place(SX + 0.2, SZ + 2.9, -170).set({ ...STAND, armL: ARMS.down, armR: [30, -10, 40, 0], head: [0, -8, 0] })
        break
      case 'corridor':
        d.place(0.38, -8.6, 180).set({ ...STAND })
        void d.walkTo(0.38, -2.0, 1.0)
        break
      case 'seven':
        // «недоволен их меблировкой»: руки за спиной, голова покачивается
        d.place(-2.75, -1.25, turnTo(-2.75, -1.25, -3.6, -0.1)).set({ ...STAND, armL: ARMS.back, armR: ARMS.back, head: [0, 10, 0] })
        break
      case 'five':
        // «возмущал запах»: зажал нос
        d.place(-2.6, -1.0, turnTo(-2.6, -1.0, -3.0, -0.4)).set({ ...STAND, bow: -4, armR: [70, -30, 150, -40], armL: ARMS.back, head: [0, -8, 0] })
        break
      case 'three':
        // перед пейзажем над кроватью: руки скрещены
        d.place(-2.4, -1.2, turnTo(-2.4, -1.2, LBED, ZR)).set({ ...STAND, armL: ARMS.crossed, armR: ARMS.crossedB, head: [0, -10, 0] })
        break
      case 'room':
        d.place(3.0, -0.75, 180).set({ ...STAND, armL: ARMS.back, armR: [40, 10, 30, 0], head: [0, -8, 0] })
        break
      case 'ask':
        d.place(2.6, -0.5, turnTo(2.6, -0.5, RX0, -0.85)).set({ ...STAND, armR: [50, -10, 60, -20], armL: ARMS.back, head: [0, 0, 0] })
        break
      case 'dress':
        // «облачился в гарусный жилет»: одёргивает полы
        d.place(2.95, -1.0, -35).set({ ...STAND, armL: [36, -20, 70, -40], armR: [38, -24, 70, -40], head: [0, 20, 0] })
        break
      case 'beat':
        // «выбил о спинку кровати пиджак»: изножье левой кровати — слева от него
        d.place(2.9, -1.2, -60).set({ ...STAND, bow: 6, armL: ARMS.down, head: [0, 10, 0] })
        break
      case 'money':
        d.place(3.0, -0.7, turnTo(3.0, -0.7, BEDS[1], -1.1)).set({ ...STAND, armR: [60, -6, 30, -10], armL: ARMS.back, head: [0, 4, 0] })
        break
      case 'leave':
        d.place(2.6, -0.7, -100).set({ ...STAND })
        void d
          .walkTo(RX0 + 0.25, -0.85, 1.1)
          .then(() => (cueO.live(id) ? d.walkTo(0.1, -0.8, 1.1) : undefined))
          .then(() => (cueO.live(id) ? d.walkTo(0.1, ZF + 0.8, 1.1) : undefined))
        break
      case 'door13':
        d.place(-0.5, -0.5, -90).set({ ...STAND, bow: 26, armR: [40, -10, 90, -30], armL: [30, 10, 40, 0], head: [0, 16, 0] })
        break
      case 'bed':
        d.place(BEDS[0] + 0.32, -2.4, 90).set({ sit: true, seat: BED_Y + MAT_H - 0.02, bow: 8, armL: ARMS.lap, armR: ARMS.lap, head: [0, 14, 0] })
        break
    }
  }
  const enterI = (s: string) => {
    if (s === 'fall' || s === 'toss' || s === 'bed') {
      cueI.next()
      toBed()
      // лежит навзничь: руки вдоль тела, а валясь на постель — закинуты за голову
      ipp.set({ ...STAND, armL: s === 'fall' ? [172, 16, 20, 0] : [2, 6, 8, 0], armR: s === 'fall' ? [172, 16, 20, 0] : [2, 6, 8, 0], head: [0, -4, 0] })
      return
    }
    toFloor()
    const id = cueI.next()
    switch (s) {
      case 'street':
        ipp.place(SX + 1.3, SZ + 3.2, -150).set({ ...STAND, armL: ARMS.down, armR: ARMS.down, head: [0, -10, 0] })
        break
      case 'corridor':
        ipp.place(0.42, -9.6, 180).set({ ...STAND })
        void ipp.walkTo(0.42, -3.2, 0.9)
        break
      case 'follow':
        ipp.place(-1.7, -0.15, turnTo(-1.7, -0.15, -3.0, -1.2)).set({ ...STAND, armL: ARMS.front, armR: ARMS.front, head: [0, 4, 0] })
        break
      case 'room':
        ipp.place(BEDS[1] + 0.15, -0.95, -35).set({ ...STAND, armL: ARMS.down, armR: ARMS.down, head: [0, 6, 0] })
        break
      case 'sit':
        ipp.place(BEDS[1] - 0.3, -2.3, -90).set({ sit: true, seat: BED_Y + MAT_H - 0.02, bow: 6, armL: ARMS.lap, armR: ARMS.lap, head: [0, 10, 0] })
        break
      case 'give':
        ipp.place(BEDS[1] - 0.15, -1.0, turnTo(BEDS[1] - 0.15, -1.0, 3.0, -0.7)).set({ ...STAND, armR: [62, -6, 30, -10], armL: ARMS.down, head: [0, 10, 0] })
        break
      case 'pace':
        // «в волнении стал прохаживаться в ущелье между двумя кроватями»
        ipp.place(GORGE.x, GORGE.z1, 180).set({ ...STAND, armL: ARMS.back, armR: ARMS.back, head: [0, 12, 0] })
        loop(ipp, cueI, id, [
          [GORGE.x, GORGE.z1],
          [GORGE.x, GORGE.z0],
        ], 0.55, 0.8)
        break
      case 'walk':
        ipp.place(0.3, -1.5, 180).set({ ...STAND, armL: ARMS.back, armR: ARMS.back })
        loop(ipp, cueI, id, [
          [0.3, -1.5],
          [0.1, -10.2],
        ], 0.8, 0.6)
        break
    }
  }
  const enterK = (s: string) => {
    const id = cueK.next()
    switch (s) {
      case 'lead':
        // распахнул дверь номера напротив и показывает
        kor.place(-CX + 0.3, DOOR.z0 + 0.95, -60).set({ ...STAND, bow: 10, armR: [70, -20, 20, 0], armL: [30, 10, 60, -20], head: [0, 8, 0] })
        break
      case 'door':
        // «лукавый коридорный» в дверях: голова набок
        kor.place(RX0 - 0.04, (DOOR.z0 + DOOR.z1) / 2, 92).set({ ...STAND, lean: 4, armR: [20, -10, 60, -20], armL: [40, -10, 90, -30], head: [-10, 4, 8] })
        break
      case 'run':
        kor.place(-0.2, -1.4, 180).set({ ...STAND, bow: 8 })
        loop(kor, cueK, id, [
          [-0.2, -1.4],
          [-0.2, -9.8],
        ], 1.6, 0.3)
        break
    }
  }
  const enterS = (s: string) => {
    const id = cueS.next()
    maid.root.visible = uprav.root.visible = s === 'run'
    if (s !== 'run') return
    maid.place(-0.3, -2.4, 180).set({ ...STAND, armL: [40, -12, 80, -30], armR: [40, -12, 80, -30] })
    loop(maid, cueS, id, [
      [-0.3, -2.4],
      [-0.3, -10.0],
    ], 1.3, 0.2)
    uprav.place(-0.55, (FAR[0].z0 + FAR[0].z1) / 2, -90).set({ ...STAND, bow: 18, armR: [50, -6, 40, -10], armL: ARMS.back, head: [0, 10, 0] })
  }
  const O_STATES = ['street', 'corridor', 'seven', 'five', 'three', 'room', 'ask', 'dress', 'beat', 'money', 'leave', 'door13', 'bed']
  const I_STATES = ['street', 'corridor', 'follow', 'room', 'sit', 'give', 'pace', 'fall', 'toss', 'bed', 'walk']
  k.flagHooks.push((f) => {
    const o = O_STATES.includes(f.ostap ?? '') ? f.ostap : ''
    const want = o === 'dress' || o === 'beat' ? shirt : o === 'money' || o === 'leave' || f.vest === '1' ? vest : plain
    const swapped = want !== ostap
    if (swapped) {
      ostap.root.visible = false
      ostap = want
    }
    for (const d of [plain, shirt, vest]) d.root.visible = o !== '' && d === ostap
    jacket.visible = o === 'beat'
    if (o !== os || swapped) {
      os = o
      if (o) enterO(o)
    }
    const i = I_STATES.includes(f.ipp ?? '') ? f.ipp : ''
    ipp.root.visible = i !== ''
    money.visible = i === 'give'
    if (i !== is) {
      is = i
      if (i) enterI(i)
      else {
        cueI.next()
        toFloor()
      }
    }
    const kk = ['lead', 'door', 'run'].includes(f.koridor ?? '') ? f.koridor : ''
    kor.root.visible = kk !== ''
    if (kk !== ks) {
      ks = kk
      if (kk) enterK(kk)
      else cueK.next()
    }
    const st = f.staff === 'run' ? 'run' : ''
    if (st !== ss) {
      ss = st
      enterS(st)
    }
    doorTo = kk === 'door' || o === 'leave' || o === 'ask' ? 1.45 : 0
    doorLTo = kk === 'lead' || o === 'seven' || o === 'five' || o === 'three' || f.door13 === 'open' ? -1.45 : 0
    F.dreamKasha.visible = f.dream === 'kasha'
    F.dreamRose.visible = f.dream === 'rose'
    F.bugs.visible = f.bugs === '1'
    // в семирублевом номере вместо голой лампочки — люстра
    F.bulbs[1].parent!.visible = f.nomer !== '7'
    snapView(views.ostap, ostap, clock, { yawMax: 40 })
    if (lying) Object.assign(views.ipp, views.bed2)
    else snapView(views.ipp, ipp, clock, { w: 1.45, h: 1.1, yawMax: 40 })
    snapView(views.koridor, kor, clock, { yawMax: 45 })
  })

  let springT = -10
  let slamAt = -10
  let clock = 0
  k.fx('springs', 1.6, (p) => {
    if (p < 0.05) springT = clock
  })
  k.fx('slam', 1.0, (p) => {
    if (p < 0.05) slamAt = clock
  })
  let doorA = 0
  let doorLA = 0
  const bugAt = (i: number, t: number): V3 => {
    const u = (t * 0.05 + i * 0.137) % 1
    return [BEDS[1] + 0.34 - u * 0.66 + Math.sin(t * 2 + i) * 0.02, BED_Y - 0.02 + MAT_H + 0.006, HEAD_Z + 0.5 + (i % 3) * 0.08 + Math.sin(t * 1.3 + i * 2) * 0.03]
  }
  k.anim((t, dt) => {
    clock = t
    const tgt = t > slamAt && t < slamAt + 2 ? 0 : doorTo
    doorA += (tgt - doorA) * Math.min(1, dt * (tgt < doorA ? 12 : 3))
    F.doorR.rotation.y = doorA
    doorLA += (doorLTo - doorLA) * Math.min(1, dt * 3)
    F.doorL.rotation.y = doorLA
    // пружины: матрац ходит ходуном; кто ворочается — проминает его
    const sp = t - springT
    const jig = sp >= 0 && sp < 1.6 ? Math.sin(sp * 26) * 0.07 * (1 - sp / 1.6) : 0
    const press = is === 'toss' ? Math.abs(Math.sin(t * 1.3)) * 0.03 : 0
    F.beds[1].soft.scale.y = 1 + jig - press
    lie.position.y = BED_Y - 0.02 + (MAT_H + 0.12) * (1 + jig - press)
    if (lying) {
      // «переваливался на кровати с боку на бок»
      ipp.v.turn = is === 'toss' ? Math.sin(t * 1.3) * 40 : is === 'fall' ? Math.sin(t * 0.7) * 6 : 4
      // говорящий лежит — кадр на кровать
      Object.assign(views.ipp, views.bed2)
    }
    if (os === 'beat') {
      // рука вверх — и вниз, на изножье
      const c = (t * 1.9) % 1
      shirt.v.armR0 = c < 0.35 ? 150 - (c / 0.35) * 110 : 40 + ((c - 0.35) / 0.65) * 110
      shirt.v.armR1 = -20
      shirt.v.armR2 = 20
    } else if (os === 'dress') {
      shirt.v.armL0 = 36 + Math.sin(t * 3) * 10
      shirt.v.armR0 = 38 - Math.sin(t * 3) * 10
    } else if (os === 'seven' || os === 'three') {
      ostap.v.headY = Math.sin(t * 1.4) * 22
    } else if (os === 'room') {
      ostap.v.headY = Math.sin(t * 0.5) * 35
    }
    if (ks === 'door') kor.v.headZ = 8 + Math.sin(t * 0.9) * 5
    if (F.bugs.visible) F.bugs.children.forEach((b, i) => b.position.set(...bugAt(i, t)))
    const any = F.dreamKasha.visible || F.dreamRose.visible
    F.halo.material.opacity += ((any ? 0.6 : 0) - F.halo.material.opacity) * Math.min(1, dt * 3)
    F.halo.material.color.set(F.dreamRose.visible ? '#ffb0b0' : '#f8e2b0')
    for (const grp of [F.dreamKasha, F.dreamRose]) {
      if (!grp.visible) continue
      grp.position.y = DREAM_AT[1] + Math.sin(t * 0.9) * 0.04
      grp.rotation.y = Math.sin(t * 0.5) * 0.25
    }
  })
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  day: {
    sky: ['#9fb0bc', '#cfd3cc', '#ece4cc'],
    sun: { dir: [0.55, 0.6, 0.58], color: '#fff0d4', power: 2.4 },
    hemi: { sky: '#dcdccf', ground: '#6a5644', power: 1.0 },
    fog: { color: '#d6cfbd', density: 0.004 },
    exposure: 1.32,
    sat: 0.46,
    vignette: 0.45,
  },
  // «В этот вечер, зеленый и холодный, решалась судьба всего предприятия»
  evening: {
    sky: ['#132a2a', '#2e5248', '#6e9282'],
    sun: { dir: [0.7, 0.32, 0.6], color: '#9cc4b0', power: 0.7 },
    hemi: { sky: '#5e7c74', ground: '#2a2a22', power: 0.55 },
    fog: { color: '#1c2624', density: 0.005 },
    exposure: 1.5,
    sat: 0.44,
    lit: true,
    ink: '#0d0f0d',
    paper: '#e8e0c8',
    vignette: 0.6,
  },
  // утро главы XII: «Стало так тепло, что у ранних прохожих ныли ноги»
  morning: {
    sky: ['#9fbcd0', '#d8dccc', '#f4e4c0'],
    sun: { dir: [0.75, 0.45, 0.5], color: '#fff0c8', power: 2.9 },
    hemi: { sky: '#e0dcc8', ground: '#6a5644', power: 1.05 },
    fog: { color: '#e0d6bc', density: 0.004 },
    exposure: 1.3,
    sat: 0.48,
    clouds: { color: '#fffaf0', opacity: 0.35 },
    vignette: 0.42,
  },
  night: {
    sky: ['#03060a', '#080e14', '#141e28'],
    sun: { dir: [0.6, 0.6, 0.5], color: '#6e84a0', power: 0.35 },
    hemi: { sky: '#3a4456', ground: '#1a1410', power: 0.4 },
    fog: { color: '#0e0c0a', density: 0.005 },
    exposure: 1.6,
    sat: 0.4,
    lit: true,
    stars: 0.5,
    ink: '#08060a',
    paper: '#e2d4bc',
    vignette: 0.7,
  },
}

const views: Record<string, View3D> = {
  wide: { at: [0, 1.45, -1.6], w: 11.6, h: 4.4, pitch: 4 },
  // улица
  facade: { at: [SX + 1.8, 5.4, SZ], w: 24, h: 13, pitch: 3 },
  sign: { at: [SX - 0.5, 4.3, SZ + 0.2], w: 9.4, h: 4.2, pitch: 2 },
  livadia: { at: [SX + 8.4, 4.2, SZ + 0.2], w: 11.5, h: 6.5, yaw: -8, pitch: 3 },
  entrance: { at: [SX + 0.4, 1.6, SZ + 2.2], w: 5.6, h: 3.6, pitch: 4 },
  // коридор
  corridor: { at: [0, 1.5, -5.6], w: 2.9, h: 3.0, pitch: 1 },
  staff: { at: [0, 1.3, -4.6], w: 3.2, h: 2.6, pitch: 4 },
  far: { at: [0, 1.55, ZE + 1.4], w: 2.2, h: 2.4, pitch: 0 },
  door13: { at: [-CX + 0.02, 1.25, (DOOR.z0 + DOOR.z1) / 2], w: 1.9, h: 2.2, yaw: 26, pitch: 2 },
  keyhole: { at: [-CX - 0.02, 0.92, DOOR.z1 - 0.12], w: 0.6, h: 0.55, yaw: 80, pitch: 2 },
  rules: { at: [-CX + 0.02, 1.95, -3.95], w: 1.2, h: 1.0, yaw: 55, pitch: 0 },
  // номер слева (обзор номеров)
  nomer: { at: [-3.05, 1.35, -1.3], w: 4.5, h: 2.95, pitch: 6 },
  mebel: { at: [-3.4, 0.9, -0.6], w: 3.2, h: 2.0, yaw: 10, pitch: 10 },
  carpet: { at: [-3.05, 0.6, -1.2], w: 3.2, h: 2.4, pitch: 26 },
  pics: { at: [LBED, 1.85, ZR + 0.05], w: 2.1, h: 1.45, pitch: 2 },
  // номер концессионеров
  room: { at: [3.05, 1.35, -1.3], w: 4.5, h: 2.95, pitch: 6 },
  beds: { at: [3.0, 0.8, -2.1], w: 3.1, h: 2.0, pitch: 18 },
  bed2: { at: [BEDS[1], 0.75, HEAD_Z + 1.0], w: 2.4, h: 1.6, yaw: -24, pitch: 28 },
  mattress: { at: [BEDS[1] - 0.3, BED_Y + 0.08, HEAD_Z + 0.58], w: 1.1, h: 0.8, yaw: -40, pitch: 24 },
  table: { at: [NIGHT[0], 0.6, NIGHT[2] + 0.1], w: 1.4, h: 1.0, pitch: 16 },
  door: { at: [RX0 + 0.1, 1.3, (DOOR.z0 + DOOR.z1) / 2], w: 2.2, h: 2.3, yaw: 40, pitch: 3 },
  window: { at: [RX1 - 0.05, 1.7, (WIN.z0 + WIN.z1) / 2], w: 2.0, h: 1.9, yaw: -62, pitch: 2 },
  dream: { at: [DREAM_AT[0], 1.8, DREAM_AT[2]], w: 1.6, h: 1.15, pitch: 4 },
  bugs: { at: [BEDS[1], BED_Y + MAT_H, HEAD_Z + 0.6], w: 0.8, h: 0.56, yaw: -26, pitch: 42 },
  // говорящие (следуют за куклами)
  ostap: { at: [3.0, 1.6, -0.7], w: 1.35, h: 1.0 },
  ipp: { at: [3.9, 1.7, -1.1], w: 1.45, h: 1.1 },
  koridor: { at: [RX0, 1.5, -0.85], w: 1.35, h: 1.0 },
}

export const sorbonne3d: Scene3D = {
  id: 'sorbonne',
  title: 'Меблированные комнаты «Сорбонна»',
  fov: 30,
  shadow: { center: [0, 1.4, -1.5], size: 8 },
  cast: [OSTAP, OSTAP_SHIRT, OSTAP_VEST, IPPOLIT_BALD, KORIDOR, GORNICHNAYA, UPRAV],
  defaultTime: 'day',
  times,
  build(k) {
    const M: Mats = {
      iron: k.mat('#2e2c2a', { rough: 0.5, metal: 0.5 }),
      brass: k.mat('#c9a24a', { rough: 0.28, metal: 0.85 }),
      wood: k.mat('#6a4a30', { rough: 0.6 }),
      woodD: k.mat('#3a281a', { rough: 0.55 }),
      tick: k.tex(tickTex(), [1, 1], { rough: 1 }),
      linen: k.mat('#e6e0d0', { rough: 1 }),
      net: k.mat('#3a3836', { rough: 0.6, metal: 0.4 }),
      steel: k.mat('#9a9a96', { rough: 0.3, metal: 0.8 }),
    }
    const F = floor(k, M)
    const lampGlass = street(k)
    people(k, F, views)
    // свет: лампочки (вечером и ночью), отсвет стен; днём — из окон
    const lights = [
      { p: BULB_R, c: '#ffcf88', pw: 2.4, d: 7 },
      { p: BULB_L, c: '#ffcf88', pw: 2.0, d: 6.5 },
      { p: BULBS_C[0], c: '#ffd8a0', pw: 1.6, d: 6 },
      { p: BULBS_C[1], c: '#ffd8a0', pw: 1.6, d: 6 },
    ].map((L) => {
      const l = new THREE.PointLight(L.c, 0, L.d, 1.4)
      l.position.set(L.p[0], L.p[1] - 0.08, L.p[2])
      k.root.add(l)
      return { l, pw: L.pw }
    })
    const fill = (x: number, y: number, z: number, pw: number, d: number) => {
      const l = new THREE.PointLight('#fff0dc', pw, d, 1.2)
      l.position.set(x, y, z)
      k.root.add(l)
      return l
    }
    const fillR = fill(3.4, 2.1, 0.2, 0.9, 9)
    const fillL = fill(-3.4, 2.1, 0.2, 0.9, 9)
    const fillC = fill(0, 2.2, -6.5, 0.8, 10)
    k.timed.push((time, lit) => {
      for (const L of lights) L.l.intensity = lit ? L.pw : 0
      for (const b of F.bulbs) (b.material as THREE.MeshStandardMaterial).emissiveIntensity = lit ? 1.6 : 0
      ;(lampGlass.material as THREE.MeshStandardMaterial).emissiveIntensity = lit ? 1.4 : 0
      const eve = time === 'evening'
      const night = time === 'night'
      // днём — светлый отсвет окон; вечером — зеленоватый холод из окна и тёплая лампочка
      const wc = eve ? '#8ab4a2' : night ? '#4a5a6e' : '#fff0dc'
      for (const w of [fillR, fillL, fillC]) w.color.set(wc)
      fillR.intensity = fillL.intensity = night ? 0.3 : eve ? 0.7 : 1.5
      fillC.intensity = night ? 0.2 : eve ? 0.45 : 0.9
      F.wins.forEach((m, i) => {
        m.map = outsideTex(time, F.winKinds[i])
        m.needsUpdate = true
      })
    })
    cameraRig(k, times, { refDist: 10, refZ: ZF, shadowCenter: [0, 1.4, -1.5], follow: true, followZ: -1.5 })
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(sorbonne3d.hotspots)) k.ball(0.025, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
  },
  views,
  hotspots: {
    sign: [SX - 0.5, 4.36, SZ + 0.2],
    livadia: [SX + 10.8, 4.42, SZ - 0.1],
    mebel: [-3.35, 0.95, -0.25],
    carpet: [-3.2, 0.02, -0.7],
    pics: [LBED, 1.95, ZR + 0.05],
    mattress: [BEDS[1] - 0.36, BED_Y + 0.1, HEAD_Z + 0.58],
    table: [NIGHT[0], 0.7, NIGHT[2]],
    rules: [-CX + 0.04, 1.95, -3.95],
  },
}
