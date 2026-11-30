// Рязанский вокзал и Каланчевская площадь — в объёме (глава XVI). «Это была Москва. Это был Рязанский — самый свежий
// и новый из всех московских вокзалов. Ни на одном из восьми остальных вокзалов Москвы нет таких обширных и высоких
// помещений, как на Рязанском»; «Московские вокзалы — ворота города»; «Концессионеры с трудом пробились к выходу
// и очутились на Каланчевской площади. Справа от них высились геральдические курочки Ярославского вокзала. Прямо
// против них тускло поблескивал Октябрьский вокзал, выкрашенный масляной краской в два цвета. Часы на нем показывали
// пять минут одиннадцатого. На часах Ярославского вокзала было ровно десять. А посмотрев на темно-синий, украшенный
// знаками Зодиака циферблат Рязанского вокзала, путешественники заметили, что часы показывали без пяти десять».
// Каланчевская площадь — и в главах XXX (носильщики, «Ермаки Тимофеевичи») и XL (клуб железнодорожников).
//
// Зритель смотрит из +Z в −Z. Два места — далеко друг от друга по X:
//  A. Зал Рязанского вокзала (кукольный домик в разрезе, x ≈ −48…−24): высокий кессонный свод, три огромных арочных
//     окна, люстры, часы; слева арка к поездам, справа — выход в город; в глубине за аркой — «большой буфет-ресторан»
//     (столики под скатертями, пальмы, стойка), куда «легко может поместиться» весь Ярославский вокзал (флаг yarbuf);
//     на стене — схема «Московские вокзалы»: девять ворот города. Посреди зала проходят пассажиры очерка — по группам.
//  B. Каланчевская площадь (x ≈ −14…66): слева — Рязанский вокзал с башней и «темно-синим, украшенным знаками
//     Зодиака циферблатом» (без пяти десять); прямо — Октябрьский, «выкрашенный масляной краской в два цвета», часовая
//     башня (пять минут одиннадцатого); справа — Ярославский с «псевдорусскими гребешками и геральдическими
//     курочками» (ровно десять); извозчики, носильщики, трамвайные пути, фонари, киоск.
//
// Время: day (утро, по умолчанию) · evening · night (гл. XL — мокрая площадь перед рассветом).
// Флаги:
//   pair  = hall (концессионеры в зале) | exit (пробиваются к выходу) | square (на площади, у выхода) | cab (в пролётке)
//   types = alex | kursk | okt | bryansk | pavel | savel | yar | ryaz — какие пассажиры очерка проходят по залу
//   yarbuf = 1 — весь Ярославский вокзал в буфете-ресторане (в масштабе — как чернильный прибор);
//   cab   = go — пролётка с концессионерами трогается («Извозчик издал губами поцелуйный звук»);
//   crowd = 0 — убрать носильщиков и извозчиков-соседей.
// Эффекты: kiss — извозчик причмокивает: лошадь встряхивает головой.
// Виды мест: wide, hall, buffet, yarbuf, map, types, exit, square, okt, yar, ryaz, oktclock, yarclock, zodiac, cabs, porters.
// Виды говорящих (ostap, ipp) и cab следуют за концессионерами.
// (Разработка: ?hotdbg — красные бусины на местах меток.)

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Doll, type DollLook, type Pose } from '../../../src/stage3d/doll'
import { type Flags, type Kit, type V3 } from '../../../src/stage3d/kit'
import { canvasTex, plaster, roofTin, signTex, speckle, stains } from '../../../src/stage3d/textures'
import { IPPOLIT_BALD_HAT, OSTAP_DANDY } from './cast'
import {
  BASHMACHNIK,
  BUKHARETS,
  DACHNIK,
  DALNEVOST,
  GOLFER,
  IZVOZCHIK16,
  IZVOZCHIKI,
  KAVKAZ,
  KIEVLYANIN,
  NOSILSHCHIK,
  ODESSIT,
  PROHOZHIE,
  ODESSITKA,
  PORTFEL,
  SARATOV,
  TADZHIK,
  TURKMEN,
  UZBEK,
  UZBEK2,
  VOLGAR,
} from './cast/ch16'
import { CAB_HORSE, CAB_HORSE_GREY, cab, rollCab, type Cab } from './parts/cab'
import { basket, sack, seatLegs, suitcase, suitcaseInHand } from './parts/luggage'
import { rod, soft, taper } from './parts/shapes'

const D2R = Math.PI / 180
const INK = '#1c1915'
const RED = '#c8321f'
const GOLD = '#d8b04a'
const SERIF = "'Old Standard TT', Georgia, serif"
const SANS = "'Oswald Variable', 'Oswald', 'Arial Narrow', sans-serif"

// ───────────── размеры ─────────────

/** Зал: внутренние грани, задняя стена, срез, высота свода. */
const HX0 = -48
const HX1 = -24
const HZB = -15
const HZF = 2
const HH = 13
const HXM = (HX0 + HX1) / 2
/** Где проходят пассажиры очерка. */
const TYPES_AT = { x: HXM + 1.0, z: -3.2 }
/** Площадь: Рязанский (слева, фасадом в +X), Октябрьский (в глубине), Ярославский (справа, под углом). */
const RZ = { x: -12, z0: -16, z1: 6, tower: -4 }
const OK = { x: 22, z: -46, w: 40 }
const YR = { x: 54, z: -30, ry: -32 }
/** Точка станции на схеме «Московские вокзалы» (угол — как в mapTex). */
const mapPt = (deg: number): V3 => {
  const a = ((deg - 90) * Math.PI) / 180
  const px = 256 + Math.cos(a) * 128
  const py = 280 + Math.sin(a) * 118
  return [HXM - 7.2 + (px / 512 - 0.5) * 2.4, 2.5 - (py / 512 - 0.5) * 2.4, HZB + 0.66]
}
/** Где концессионеры выходят на площадь; пролётки. */
const EXIT = { x: -9.0, z: -3.6 }
const CAB_US = { x: -4.5, z: 2.2 }

// ───────────── помощники ─────────────

function point(k: Kit, p: V3, color: string, power: number, dist: number, decay = 1.5, parent?: THREE.Object3D): THREE.PointLight {
  const l = new THREE.PointLight(new THREE.Color(color), power, dist, decay)
  l.position.set(...p)
  ;(parent ?? k.root).add(l)
  return l
}

function fitText(ctx: CanvasRenderingContext2D, text: string, cx: number, cy: number, size: number, maxW: number, o: { weight?: number; color?: string; font?: string } = {}): void {
  ctx.save()
  ctx.font = `${o.weight ?? 700} ${size}px ${o.font ?? SANS}`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  const tw = ctx.measureText(text).width
  ctx.translate(cx, cy)
  ctx.scale(Math.min(1, maxW / Math.max(1, tw)), 1)
  ctx.fillStyle = o.color ?? INK
  ctx.fillText(text, 0, 0)
  ctx.restore()
}

const ZODIAC = ['♈', '♉', '♊', '♋', '♌', '♍', '♎', '♏', '♐', '♑', '♒', '♓']

/**
 * Циферблат: h — часы (дробные). zodiac — тёмно-синий, со знаками Зодиака по кругу (Рязанский).
 */
function dialTex(key: string, h: number, zodiac = false): THREE.CanvasTexture {
  return canvasTex('kal-dial-' + key, 256, 256, (ctx, w) => {
    const c = w / 2
    ctx.fillStyle = zodiac ? '#16245a' : '#efe8d6'
    ctx.beginPath()
    ctx.arc(c, c, c - 4, 0, Math.PI * 2)
    ctx.fill()
    ctx.strokeStyle = zodiac ? GOLD : INK
    ctx.lineWidth = 7
    ctx.stroke()
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 - Math.PI / 2
      if (zodiac) {
        ctx.save()
        ctx.translate(c + Math.cos(a) * (c - 34), c + Math.sin(a) * (c - 34))
        ctx.fillStyle = GOLD
        ctx.font = "700 30px 'Segoe UI Symbol', 'DejaVu Sans', serif"
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillText(ZODIAC[(i + 9) % 12], 0, 0)
        ctx.restore()
        ctx.fillStyle = GOLD
        ctx.beginPath()
        ctx.arc(c + Math.cos(a) * (c - 12), c + Math.sin(a) * (c - 12), 4, 0, Math.PI * 2)
        ctx.fill()
      } else {
        ctx.fillStyle = INK
        ctx.save()
        ctx.translate(c + Math.cos(a) * (c - 22), c + Math.sin(a) * (c - 22))
        ctx.rotate(a + Math.PI / 2)
        ctx.fillRect(-3, -12, 6, 24)
        ctx.restore()
      }
    }
    const hand = (len: number, wd: number, ang: number) => {
      ctx.save()
      ctx.translate(c, c)
      ctx.rotate(ang)
      ctx.fillStyle = zodiac ? GOLD : INK
      ctx.fillRect(-wd / 2, -len, wd, len + 14)
      ctx.restore()
    }
    hand(c * 0.5, 10, ((h % 12) / 12) * Math.PI * 2)
    hand(c * 0.78, 6, (h % 1) * Math.PI * 2)
    ctx.fillStyle = zodiac ? GOLD : INK
    ctx.beginPath()
    ctx.arc(c, c, 9, 0, Math.PI * 2)
    ctx.fill()
  })
}

/** Схема «Московские вокзалы»: девять ворот города вокруг Кремля, у каждого — куда идут поезда. */
function mapTex(): THREE.CanvasTexture {
  return canvasTex('kal-map', 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#e6dcc0'
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 10, 0.16, 0.3)
    ctx.strokeStyle = INK
    ctx.lineWidth = 6
    ctx.strokeRect(10, 10, w - 20, h - 20)
    fitText(ctx, 'МОСКОВСКИЕ ВОКЗАЛЫ', w / 2, 40, 34, w - 60, { font: SERIF })
    const c: [number, number] = [w / 2, h / 2 + 24]
    // Садовое кольцо, Кремль
    ctx.strokeStyle = 'rgba(30,26,22,0.5)'
    ctx.lineWidth = 3
    ctx.beginPath()
    ctx.ellipse(c[0], c[1], 120, 110, 0, 0, Math.PI * 2)
    ctx.stroke()
    ctx.fillStyle = RED
    ctx.beginPath()
    ctx.moveTo(c[0], c[1] - 22)
    ctx.lineTo(c[0] + 22, c[1] + 14)
    ctx.lineTo(c[0] - 22, c[1] + 14)
    ctx.fill()
    fitText(ctx, 'КРЕМЛЬ', c[0], c[1] + 30, 15, 90, { font: SERIF })
    const st: [string, number, string][] = [
      ['Александровский', -150, 'Варшава'],
      ['Октябрьский', -60, 'Ленинград'],
      ['Ярославский', -38, 'Владивосток'],
      ['Рязанский', -20, 'Ташкент'],
      ['Курский', 20, 'Тифлис'],
      ['Павелецкий', 75, 'Саратов'],
      ['Брянский', 140, 'Киев, Одесса'],
      ['Савеловский', -95, 'Талдом'],
      ['Виндавский', -120, 'Рига'],
    ]
    for (const [name, deg, to] of st) {
      const a = (deg * Math.PI) / 180 - Math.PI / 2
      const x = c[0] + Math.cos(a) * 128
      const y = c[1] + Math.sin(a) * 118
      ctx.strokeStyle = INK
      ctx.lineWidth = 4
      ctx.beginPath()
      ctx.moveTo(x, y)
      ctx.lineTo(c[0] + Math.cos(a) * 240, c[1] + Math.sin(a) * 220)
      ctx.stroke()
      ctx.fillStyle = name === 'Рязанский' ? RED : INK
      ctx.fillRect(x - 9, y - 9, 18, 18)
      fitText(ctx, name, x + Math.cos(a) * 40, y + Math.sin(a) * 34 - 6, 15, 120, { font: SERIF, color: name === 'Рязанский' ? RED : INK })
      fitText(ctx, '→ ' + to, x + Math.cos(a) * 40, y + Math.sin(a) * 34 + 10, 11, 120, { weight: 400 })
    }
    speckle(ctx, w, h, rnd, 900, 0.08)
  })
}

/** Кессоны свода: квадратные углубления с розетками. */
function coffersTex(): THREE.CanvasTexture {
  return canvasTex('kal-coffer', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#e2d8c0'
    ctx.fillRect(0, 0, w, h)
    for (let y = 0; y < h; y += 64)
      for (let x = 0; x < w; x += 64) {
        ctx.fillStyle = 'rgba(120,100,70,0.45)'
        ctx.fillRect(x + 6, y + 6, 52, 52)
        ctx.fillStyle = 'rgba(230,220,196,0.9)'
        ctx.fillRect(x + 12, y + 12, 40, 40)
        ctx.fillStyle = 'rgba(184,146,74,0.85)'
        ctx.beginPath()
        ctx.arc(x + 32, y + 32, 8, 0, Math.PI * 2)
        ctx.fill()
      }
    stains(ctx, w, h, rnd, 6, 0.12, 0.3)
  })
}

/** Пол из шашек: светлый и серый камень. */
function floorTex(): THREE.CanvasTexture {
  return canvasTex('kal-floor', 256, 256, (ctx, w, h, rnd) => {
    for (let y = 0; y < 8; y++)
      for (let x = 0; x < 8; x++) {
        ctx.fillStyle = (x + y) % 2 ? '#c8bea8' : '#8a8478'
        ctx.fillRect(x * 32, y * 32, 32, 32)
      }
    stains(ctx, w, h, rnd, 10, 0.2, 0.3)
    speckle(ctx, w, h, rnd, 1500, 0.1)
  })
}

function cobbleTex(): THREE.CanvasTexture {
  return canvasTex('kal-cobble', 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#4a4440'
    ctx.fillRect(0, 0, w, h)
    for (let y = 0; y < h; y += 22) {
      for (let x = (y / 22) % 2 ? -12 : 0; x < w; x += 24) {
        const v = 90 + rnd() * 70
        ctx.fillStyle = `rgb(${v},${v * 0.96},${v * 0.9})`
        ctx.beginPath()
        ctx.ellipse(x + 12 + (rnd() - 0.5) * 4, y + 11, 10 + rnd() * 2, 8.5 + rnd() * 2, rnd(), 0, Math.PI * 2)
        ctx.fill()
      }
    }
    stains(ctx, w, h, rnd, 14, 0.22, 0.2)
  })
}

/** Фасад вокзала: ряды арочных окон в два этажа, пилястры. two — «в два цвета». */
function stationFacade(key: string, wall: string, trim: string, cols: number, floors: number): THREE.CanvasTexture {
  return canvasTex('kal-fac-' + key, 1024, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = wall
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 16, 0.14, 0.35)
    const cw = w / cols
    const fh = h / floors
    for (let f = 0; f < floors; f++) {
      ctx.fillStyle = trim
      ctx.fillRect(0, f * fh + fh - 10, w, 10)
      for (let c = 0; c < cols; c++) {
        const x = c * cw
        ctx.fillStyle = trim
        ctx.fillRect(x, f * fh, 8, fh)
        const ww = cw * 0.46
        const wx = x + (cw - ww) / 2
        const wy = f * fh + fh * 0.2
        const wh = fh * 0.62
        ctx.fillStyle = trim
        ctx.beginPath()
        ctx.moveTo(wx - 5, wy + wh + 4)
        ctx.lineTo(wx - 5, wy + ww / 2)
        ctx.arc(wx + ww / 2, wy + ww / 2, ww / 2 + 5, Math.PI, 0)
        ctx.lineTo(wx + ww + 5, wy + wh + 4)
        ctx.fill()
        ctx.fillStyle = '#2e3236'
        ctx.beginPath()
        ctx.moveTo(wx, wy + wh)
        ctx.lineTo(wx, wy + ww / 2)
        ctx.arc(wx + ww / 2, wy + ww / 2, ww / 2, Math.PI, 0)
        ctx.lineTo(wx + ww, wy + wh)
        ctx.fill()
        ctx.fillStyle = 'rgba(240,232,214,0.5)'
        ctx.fillRect(wx + ww / 2 - 1.5, wy + 4, 3, wh - 4)
      }
    }
    speckle(ctx, w, h, rnd, 3000, 0.1)
  })
}

// ───────────── материалы ─────────────

interface Mats {
  stone: THREE.Material
  white: THREE.Material
  iron: THREE.Material
  brass: THREE.Material
  wood: THREE.Material
  woodD: THREE.Material
  cloth: THREE.Material
  gold: THREE.Material
  green: THREE.Material
  roof: THREE.Material
  glass: THREE.Material
}

function mats(k: Kit): Mats {
  return {
    stone: k.mat('#d8ccb2', { rough: 0.9 }),
    white: k.mat('#ece6d6', { rough: 0.85 }),
    iron: k.mat('#2a2826', { rough: 0.45, metal: 0.55 }),
    brass: k.mat('#c9a24a', { rough: 0.3, metal: 0.8 }),
    wood: k.mat('#6a4a30', { rough: 0.7 }),
    woodD: k.mat('#3e2a1c', { rough: 0.7 }),
    cloth: k.mat('#f0eadc', { rough: 1 }),
    gold: k.mat(GOLD, { rough: 0.3, metal: 0.8 }),
    green: k.mat('#4a6a52', { rough: 0.55, metal: 0.2 }),
    roof: k.texN(roofTin('#4f5a4c'), 4, 2, { rough: 0.7, metal: 0.3 }),
    glass: k.mat('#9fb0b4', { rough: 0.06, metal: 0.4, transparent: true, opacity: 0.22 }),
  }
}

// ───────────── A. зал Рязанского вокзала ─────────────

interface Hall {
  lamps: THREE.PointLight[]
  glows: THREE.Object3D[]
  yarbuf: THREE.Group
}

function hall(k: Kit, M: Mats): Hall {
  const g = k.group()
  const W = HX1 - HX0
  const D = HZF - HZB
  const wallT = k.texN(plaster('#d8ccb0', { worn: 0.35, key: 'kal-hall' }), 4, 2, { rough: 0.9 })
  // пол, стены, свод
  k.box(W + 1.2, 0.3, D, k.texN(floorTex(), 6, 4.2, { rough: 0.5 }), HXM, -0.3, (HZB + HZF) / 2, { parent: g })
  // задняя стена с тремя огромными арочными окнами
  const winW = 4.4
  const winY = 2.6
  const winH = 8.6
  const xs = [HXM - 7.2, HXM, HXM + 7.2]
  const pts: [number, number][] = [
    [0, 0],
    [W + 0.8, 0],
    [W + 0.8, HH],
    [0, HH],
  ]
  const holes = xs.map((x) => {
    const x0 = x - winW / 2 - (HX0 - 0.4)
    const arc: [number, number][] = [
      [x0, winY],
      [x0 + winW, winY],
      [x0 + winW, winY + winH - winW / 2],
    ]
    for (let i = 1; i < 14; i++) {
      const a = (i / 14) * Math.PI
      arc.push([x0 + winW / 2 + Math.cos(a) * (winW / 2), winY + winH - winW / 2 + Math.sin(a) * (winW / 2)])
    }
    arc.push([x0, winY + winH - winW / 2])
    return arc
  })
  k.extrude(pts, 0.6, wallT, HX0 - 0.4, 0, HZB, { parent: g, holes })
  // переплёты окон: частые рамы
  for (const x of xs) {
    for (let i = 1; i < 6; i++) k.box(0.08, winH - winW / 2, 0.1, M.iron, x - winW / 2 + (winW / 6) * i, winY, HZB - 0.3, { parent: g })
    for (let j = 1; j < 6; j++) k.box(winW, 0.08, 0.1, M.iron, x, winY + j * 1.2, HZB - 0.3, { parent: g })
    k.plane(winW, winH, M.glass, x, winY + winH / 2, HZB - 0.34, { parent: g })
    // за стёклами — светлое небо (перрон)
    k.plane(winW + 1, winH + 1, k.glow('#efe8d8', 1), x, winY + winH / 2, HZB - 2.0, { parent: g })
  }
  // боковые стены: арка к поездам (слева) и выход в город (справа)
  const sideHole = (z0: number, z1: number, hh: number): [number, number][] => {
    const w = z1 - z0
    const arc: [number, number][] = [
      [z0 - HZB, 0],
      [z1 - HZB, 0],
      [z1 - HZB, hh - w / 2],
    ]
    for (let i = 1; i < 12; i++) {
      const a = (i / 12) * Math.PI
      arc.push([z0 - HZB + w / 2 + Math.cos(a) * (w / 2), hh - w / 2 + Math.sin(a) * (w / 2)])
    }
    arc.push([z0 - HZB, hh - w / 2])
    return arc
  }
  for (const [x0, hz] of [[HX0 - 0.6, [-9.5, -4.5]], [HX1, [-7.5, -2.5]]] as [number, number[]][]) {
    k.extrude(
      [
        [0, 0],
        [D, 0],
        [D, HH],
        [0, HH],
      ],
      0.6,
      wallT,
      x0 + 0.6,
      0,
      HZB,
      { parent: g, ry: -90, holes: [sideHole(hz[0], hz[1], 6.5)] },
    )
  }
  // за аркой выхода — площадь (светлая); за аркой к поездам — перрон
  k.plane(6, 7, k.glow('#efe6d2', 1), HX1 + 2.0, 3.5, -5.0, { parent: g, ry: -90 })
  k.plane(6, 7, k.glow('#e8e2d4', 1), HX0 - 2.0, 3.5, -7.0, { parent: g, ry: 90 })
  // кессонный потолок, карниз
  k.box(W + 0.8, 0.4, D + 0.2, k.texN(coffersTex(), 5, 4, { rough: 0.9 }), HXM, HH, (HZB + HZF) / 2, { parent: g })
  for (const z of [HZB + 0.4]) k.box(W, 0.6, 0.6, M.white, HXM, HH - 0.6, z, { parent: g })
  // пилястры между окнами
  for (const x of [HXM - 10.8, HXM - 3.6, HXM + 3.6, HXM + 10.8]) {
    k.box(1.0, HH - 0.6, 0.5, M.white, x, 0, HZB + 0.25, { parent: g })
    k.box(1.3, 0.5, 0.7, M.white, x, HH - 1.3, HZB + 0.35, { parent: g })
  }
  // часы над средним окном
  k.cyl(1.2, 1.2, 0.15, M.brass, HXM, HH - 2.2, HZB + 0.55, { parent: g, rx: 90 })
  k.plane(2.2, 2.2, k.mat('#ffffff', { map: dialTex('hall', 9.92), rough: 0.6, transparent: true }), HXM, HH - 2.2, HZB + 0.72, { parent: g })
  // буфет-ресторан — в глубине справа, за широкой аркой (свой зал-пристройка)
  const bx0 = HXM + 1.5
  const bx1 = HX1 - 0.5
  // столики под скатертями, венские стулья, пальмы, стойка
  for (let i = 0; i < 6; i++) {
    const tx = bx0 + 1.4 + (i % 3) * 2.8
    const tz = -12.0 + Math.floor(i / 3) * 2.4
    k.cyl(0.55, 0.55, 0.04, M.cloth, tx, 0.76, tz, { parent: g, seg: 16 })
    k.cyl(0.6, 0.56, 0.3, M.cloth, tx, 0.47, tz, { parent: g, seg: 16 })
    k.cyl(0.05, 0.05, 0.5, M.woodD, tx, 0, tz, { parent: g, seg: 8 })
    for (const a of [0, 120, 240]) {
      const cx = tx + Math.cos((a + i * 20) * D2R) * 0.85
      const cz = tz + Math.sin((a + i * 20) * D2R) * 0.85
      k.cyl(0.2, 0.2, 0.03, M.woodD, cx, 0.45, cz, { parent: g, seg: 10 })
      taper(k, [[cx, 0.45, cz], [cx, 0.9, cz - 0.04], [cx, 1.0, cz]], 0.015, M.woodD, { parent: g, sides: 5, cast: false })
      for (const s of [-1, 1]) rod(k, [cx + s * 0.12, 0.45, cz], [cx + s * 0.15, 0, cz], 0.012, M.woodD, g, 4)
    }
    k.cyl(0.03, 0.04, 0.2, k.mat('#2a3a24', { rough: 0.2, metal: 0.2 }), tx + 0.15, 0.8, tz, { parent: g, seg: 6 })
  }
  for (const [x, z] of [[bx0 + 0.4, -13.8], [bx1 - 0.6, -13.8], [bx1 - 0.6, -8.0]] as const) {
    k.cyl(0.35, 0.28, 0.6, k.mat('#6a4a30', { rough: 0.8 }), x, 0, z, { parent: g, seg: 10 })
    for (let j = 0; j < 7; j++) {
      const a = j * 0.9
      const leaf = k.box(0.12, 0.02, 1.4, k.mat('#4a5a3a', { rough: 0.9, side: THREE.DoubleSide }), x, 1.3, z, { parent: g })
      leaf.rotation.set(-0.5 - (j % 2) * 0.3, a, 0)
    }
  }
  k.box(5.0, 1.1, 0.7, M.wood, bx0 + 4.4, 0, -14.2, { parent: g })
  k.box(5.1, 0.06, 0.8, k.mat('#e8e2d2', { rough: 0.5 }), bx0 + 4.4, 1.1, -14.2, { parent: g })
  for (let i = 0; i < 9; i++) k.cyl(0.04, 0.04, 0.24, k.mat(i % 2 ? '#2a3a24' : '#5a2a1e', { rough: 0.2, metal: 0.2 }), bx0 + 2.4 + i * 0.5, 1.16, -14.3, { parent: g, seg: 6 })
  const bs = signTex('kal-buf', 4.8, 0.7, [{ text: 'БУФЕТ-РЕСТОРАН', size: 0.42, ls: 0.12, serif: true }], { bg: '#2a1e16', fg: '#e8d8b0', border: '#c9a24a', worn: 0.3 })
  k.plane(4.4, 0.64, k.mat('#ffffff', { map: bs, rough: 0.8 }), bx0 + 4.4, 3.1, HZB + 0.56, { parent: g })
  // схема «Московские вокзалы» на задней стене слева, «ВЫХОД В ГОРОД» над правой аркой
  const mp = k.group(HXM - 7.2, 1.2, HZB + 0.62, { parent: g })
  k.box(2.6, 2.6, 0.08, M.woodD, 0, 0, -0.04, { parent: mp })
  k.plane(2.4, 2.4, k.mat('#ffffff', { map: mapTex(), rough: 0.85 }), 0, 1.3, 0.004, { parent: mp })
  const ex = signTex('kal-exit', 4.0, 0.7, [{ text: 'ВЫХОД В ГОРОД', size: 0.42, ls: 0.12 }], { bg: '#1c1915', fg: '#efe6d0', worn: 0.3 })
  k.plane(3.6, 0.6, k.mat('#ffffff', { map: ex, rough: 0.8 }), HX1 - 0.02, 7.2, -5.0, { parent: g, ry: -90 })
  const tp = signTex('kal-perron', 4.0, 0.7, [{ text: 'К ПОЕЗДАМ', size: 0.42, ls: 0.12 }], { bg: '#1c1915', fg: '#efe6d0', worn: 0.3 })
  k.plane(3.6, 0.6, k.mat('#ffffff', { map: tp, rough: 0.8 }), HX0 + 0.02, 7.2, -7.0, { parent: g, ry: 90 })
  // скамьи посреди зала, носильщичьи тележки с багажом
  for (const [x, z] of [[HXM - 6, -7.5], [HXM - 6, -10.0], [HXM - 1.5, -10.0]] as const) {
    k.box(3.4, 0.08, 0.6, M.wood, x, 0.44, z, { parent: g })
    k.box(3.4, 0.6, 0.08, M.wood, x, 0.5, z - 0.28, { parent: g })
    for (const s of [-1, 1]) k.box(0.08, 0.44, 0.56, M.woodD, x + s * 1.5, 0, z, { parent: g })
  }
  for (const [x, z] of [[HXM - 9.5, -4.0], [HXM + 9.0, -1.4]] as const) {
    k.box(1.4, 0.06, 0.8, M.woodD, x, 0.38, z, { parent: g })
    for (const s of [-1, 1]) k.cyl(0.2, 0.2, 0.05, M.iron, x + s * 0.5, 0.2, z + 0.42, { parent: g, rx: 90, seg: 10 })
    suitcase(k, g, x - 0.2, 0.44, z, '#5a3e2a', 0.6, 0.38, 0.22)
    suitcase(k, g, x + 0.3, 0.44, z + 0.1, '#3a4a5a', 0.5, 0.3, 0.2)
  }
  k.bake(g)
  // люстры: обручи с лампами
  const lamps: THREE.PointLight[] = []
  const glows: THREE.Object3D[] = []
  for (const x of [HXM - 6, HXM + 6]) {
    const lg = k.group(x, HH - 3.6, -6.5)
    rod(k, [0, 0, 0], [0, 3.2, 0], 0.03, M.iron, lg, 4)
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.1, 0.05, 6, 24), M.brass)
    ring.rotation.x = Math.PI / 2
    lg.add(ring)
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2
      const b = k.ball(0.12, k.glow('#fff2d0', 0.95), Math.cos(a) * 1.1, -0.1, Math.sin(a) * 1.1, { parent: lg, cast: false, seg: 8 })
      glows.push(b)
    }
    lamps.push(point(k, [x, HH - 4.2, -6.5], '#ffe2b0', 0, 18, 1.2))
  }
  // «весь Ярославский вокзал… легко может поместиться в большом буфете-ресторане»
  const yarbuf = k.group(bx0 + 4.2, 0, -10.2)
  yaroslavsky(k, M, yarbuf, 0.11, 'buf')
  yarbuf.visible = false
  return { lamps, glows, yarbuf }
}

// ───────────── вокзалы площади ─────────────

/**
 * Ярославский вокзал (Шехтель): белые стены с изразцовым фризом, высокая шатровая башня, портал с огромной аркой
 * между двумя башенками, зелёные крутые кровли с «псевдорусскими гребешками» по конькам и «геральдическими
 * курочками» на шпилях. Начало координат — середина фасада у земли, фасад смотрит в +Z.
 */
function yaroslavsky(k: Kit, M: Mats, parent: THREE.Object3D, s: number, key: string): { clock: THREE.Mesh } {
  const g = k.group(0, 0, 0, { parent })
  g.scale.setScalar(s)
  const wall = k.texN(stationFacade('yar-' + key, '#e8e2d2', '#b8a882', 8, 2), 1, 1, { rough: 0.9 })
  const tile = k.mat('#4f6e58', { rough: 0.45, metal: 0.2 })
  const frieze = canvasTex('kal-frieze', 512, 64, (ctx, w, h) => {
    ctx.fillStyle = '#3e5e7a'
    ctx.fillRect(0, 0, w, h)
    for (let x = 0; x < w; x += 32) {
      ctx.fillStyle = '#d8c070'
      ctx.beginPath()
      ctx.moveTo(x + 16, 8)
      ctx.lineTo(x + 28, 32)
      ctx.lineTo(x + 16, 56)
      ctx.lineTo(x + 4, 32)
      ctx.fill()
      ctx.fillStyle = RED
      ctx.beginPath()
      ctx.arc(x + 16, 32, 5, 0, Math.PI * 2)
      ctx.fill()
    }
  })
  const fr = k.mat('#ffffff', { map: frieze, rough: 0.6 })
  // главный корпус
  k.box(24, 12, 12, wall, 0, 0, -6, { parent: g })
  k.box(24.2, 1.0, 0.1, fr, 0, 10.4, 0.02, { parent: g, cast: false })
  // портал: огромная арка входа
  const arch: [number, number][] = []
  for (let i = 0; i <= 16; i++) {
    const a = (i / 16) * Math.PI
    arch.push([Math.cos(a) * 3.2, 5.2 + Math.sin(a) * 3.2])
  }
  k.extrude([[-4.2, 0], [4.2, 0], [4.2, 9.6], [-4.2, 9.6]], 1.0, M.white, 0, 0, 1.0, { parent: g, holes: [[[-3.2, 0], [3.2, 0], ...arch]] })
  k.plane(6.4, 8.2, k.mat('#2a2e30', { rough: 0.4, metal: 0.2 }), 0, 4.1, 0.02, { parent: g })
  // крутой шатёр над порталом и две башенки
  k.cyl(0.0, 4.4, 6.5, tile, 0, 9.6, 0.2, { parent: g, seg: 4, ry: 45 })
  for (const sx of [-1, 1]) {
    k.box(2.0, 12.5, 2.0, k.mat('#e8e2d2', { rough: 0.9 }), sx * 5.2, 0, 0.4, { parent: g })
    k.cyl(0.0, 1.7, 4.0, tile, sx * 5.2, 12.5, 0.4, { parent: g, seg: 4, ry: 45 })
  }
  // высокая башня слева: шатёр, слуховые окна, часы
  const tx = -9.5
  k.box(5.0, 22, 5.0, k.mat('#e8e2d2', { rough: 0.9 }), tx, 0, -1.5, { parent: g })
  k.box(5.4, 1.0, 5.4, fr, tx, 19.0, -1.5, { parent: g })
  k.cyl(0.0, 3.8, 11, tile, tx, 22, -1.5, { parent: g, seg: 4, ry: 45 })
  const clock = k.plane(2.6, 2.6, k.mat('#ffffff', { map: dialTex('yar', 10.0), rough: 0.6, transparent: true }), tx, 16.5, 1.02, { parent: g })
  // кровля корпуса — крутые скаты
  const r1 = k.box(24.4, 0.2, 7.4, tile, 0, 12.0, -3.0, { parent: g })
  r1.rotation.x = 0.9
  const r2 = k.box(24.4, 0.2, 7.4, tile, 0, 12.0, -9.0, { parent: g })
  r2.rotation.x = -0.9
  // гребешки по конькам и курочки на шпилях
  const crest = k.mat('#d8c890', { rough: 0.5, metal: 0.5 })
  for (let x = -11.5; x <= 11.5; x += 0.8) k.cyl(0.0, 0.2, 0.55, crest, x, 15.2, -6.0, { parent: g, seg: 4, cast: false })
  const hen = (x: number, y: number, z: number, sc = 1) => {
    const hg = k.group(x, y, z, { parent: g })
    hg.scale.setScalar(sc)
    k.cyl(0.04, 0.04, 1.2, crest, 0, 0, 0, { parent: hg, seg: 5 })
    k.ball(0.32, crest, 0, 1.45, 0, { parent: hg, scale: [1.3, 0.9, 0.5] })
    k.ball(0.16, crest, 0.32, 1.8, 0, { parent: hg, scale: [1, 1, 0.5] })
    k.box(0.32, 0.4, 0.06, crest, -0.42, 1.6, 0, { parent: hg, rz: 30 })
    k.box(0.1, 0.18, 0.05, k.mat(RED, { rough: 0.6 }), 0.36, 2.0, 0, { parent: hg, cast: false })
  }
  hen(0, 16.1, 0.2, 1.2)
  hen(-5.2, 16.5, 0.4)
  hen(5.2, 16.5, 0.4)
  hen(tx, 33.0, -1.5, 1.6)
  for (const x of [-11.6, 11.6]) hen(x, 13.0, -0.2, 0.9)
  // правое крыло пониже
  k.box(10, 9, 11, wall, 17, 0, -5.5, { parent: g })
  const r3 = k.box(10.4, 0.2, 6.8, tile, 17, 9.0, -3.0, { parent: g })
  r3.rotation.x = 0.8
  return { clock }
}

interface Square {
  cabs: Cab[]
  lamps: THREE.Object3D[]
  tram: THREE.Group
}

function square(k: Kit, M: Mats): Square {
  const g = k.group()
  // площадь: булыжник, тротуары у вокзалов, трамвайные пути
  k.box(110, 0.1, 110, k.texN(cobbleTex(), 28, 28, { rough: 0.9 }), 26, -0.1, -18, { parent: g })
  const railM = k.mat('#8a867e', { rough: 0.3, metal: 0.85 })
  for (const z of [-14.0, -15.4, -17.4, -18.8]) k.box(100, 0.03, 0.08, railM, 26, 0.0, z, { parent: g, cast: false })
  const walk = k.mat('#9a9488', { rough: 0.95 })
  k.box(52, 0.15, 5, walk, OK.x, 0, OK.z + 8.5, { parent: g })
  k.box(5, 0.15, 26, walk, RZ.x + 2.6, 0, (RZ.z0 + RZ.z1) / 2, { parent: g })

  // ── Октябрьский вокзал: длинный двухэтажный корпус «в два цвета», часовая башня посередине ──
  const okt = k.group(OK.x, 0, OK.z, { parent: g })
  const oktFac = k.texN(stationFacade('okt', '#c89a6a', '#efe2c4', 14, 2), 1, 1, { rough: 0.6, metal: 0.05 })
  k.box(OK.w, 11, 12, oktFac, 0, 0, 0, { parent: okt })
  k.box(OK.w + 0.6, 0.6, 12.6, k.mat('#efe2c4', { rough: 0.6 }), 0, 11, 0, { parent: okt })
  const tw = k.mat('#c89a6a', { rough: 0.6, metal: 0.05 })
  const twL = k.mat('#efe2c4', { rough: 0.6 })
  k.box(8, 18, 8, tw, 0, 0, 4.4, { parent: okt })
  for (const sx of [-1, 1]) k.box(0.7, 18, 0.7, twL, sx * 3.7, 0, 8.4, { parent: okt })
  k.box(8.8, 0.7, 8.8, twL, 0, 18, 4.4, { parent: okt })
  k.box(5.4, 5.0, 5.4, tw, 0, 18.7, 4.4, { parent: okt })
  k.box(6.0, 0.5, 6.0, twL, 0, 23.7, 4.4, { parent: okt })
  k.cyl(0.0, 1.0, 3.0, M.roof, 0, 24.2, 4.4, { parent: okt, seg: 4, ry: 45 })
  k.cyl(0.04, 0.04, 2.6, M.iron, 0, 27.2, 4.4, { parent: okt, seg: 5 })
  const oktFlag = k.plane(1.6, 0.9, k.mat(RED, { rough: 0.8, side: THREE.DoubleSide }), 0.82, 29.2, 4.4, { parent: okt })
  void oktFlag
  k.cyl(2.0, 2.0, 0.2, M.brass, 0, 21.2, 7.12, { parent: okt, rx: 90 })
  k.plane(3.6, 3.6, k.mat('#ffffff', { map: dialTex('okt', 10.083), rough: 0.6, transparent: true }), 0, 21.2, 7.34, { parent: okt })
  // главный вход под башней
  k.box(4.2, 5.2, 0.1, k.mat('#2a2e30', { rough: 0.4 }), 0, 0, 8.45, { parent: okt })
  const ots = signTex('kal-okt', 6.0, 0.7, [{ text: 'ОКТЯБРЬСКИЙ ВОКЗАЛ', size: 0.4, ls: 0.1, serif: true }], { bg: '#efe2c4', fg: INK, worn: 0.3 })
  k.plane(7.0, 0.82, k.mat('#ffffff', { map: ots, rough: 0.8 }), 0, 6.4, 8.47, { parent: okt })

  // ── Ярославский — справа, под углом к площади ──
  const yar = k.group(YR.x, 0, YR.z, { parent: g, ry: YR.ry })
  yaroslavsky(k, M, yar, 0.85, 'sq')

  // ── Рязанский — слева, фасадом к площади (+X): корпус и башня с Зодиаком ──
  const rz = k.group(RZ.x, 0, 0, { parent: g })
  const rzFac = k.texN(stationFacade('rz', '#e2dccb', '#b8ac8e', 10, 2), 1, 1, { rough: 0.85 })
  k.box(10, 12, RZ.z1 - RZ.z0, rzFac, -5, 0, (RZ.z0 + RZ.z1) / 2, { parent: rz })
  k.box(10.6, 0.7, RZ.z1 - RZ.z0 + 0.6, k.mat('#e2dccb', { rough: 0.85 }), -5, 12, (RZ.z0 + RZ.z1) / 2, { parent: rz })
  // выход на площадь: арка с дверями
  k.box(0.12, 5.0, 4.4, k.mat('#2a2e30', { rough: 0.4 }), 0.02, 0, EXIT.z, { parent: rz })
  // башня: квадрат, восьмерик, ярусный шпиль, флюгер-дракон
  const wh = k.mat('#e8e2d2', { rough: 0.85 })
  const tz = RZ.tower - 8
  k.box(7.0, 18, 7.0, wh, -3.5, 0, tz, { parent: rz })
  k.box(7.6, 0.8, 7.6, k.mat('#b8ac8e', { rough: 0.85 }), -3.5, 18, tz, { parent: rz })
  k.cyl(2.8, 3.2, 6.0, wh, -3.5, 18.8, tz, { parent: rz, seg: 8 })
  k.cyl(2.2, 2.6, 4.0, wh, -3.5, 24.8, tz, { parent: rz, seg: 8 })
  k.cyl(0.0, 2.3, 6.0, M.green, -3.5, 28.8, tz, { parent: rz, seg: 8 })
  k.cyl(0.05, 0.05, 2.0, M.gold, -3.5, 34.8, tz, { parent: rz, seg: 6 })
  // флюгер — крылатый змей
  const drag = k.group(-3.5, 36.6, tz, { parent: rz })
  taper(k, [[-0.7, 0, 0], [-0.2, 0.25, 0], [0.3, 0.1, 0], [0.8, 0.35, 0]], (t) => 0.12 - t * 0.09, M.gold, { parent: drag, sides: 6, cast: false })
  k.box(0.6, 0.5, 0.02, M.gold, -0.1, 0.45, 0, { parent: drag, rz: 30, cast: false })
  // «темно-синий, украшенный знаками Зодиака циферблат» — на грани, обращённой к площади
  k.cyl(2.25, 2.25, 0.2, M.gold, 0.02, 15.0, tz, { parent: rz, rz: 90 })
  k.plane(4.2, 4.2, k.mat('#ffffff', { map: dialTex('ryaz', 9.917, true), rough: 0.5, transparent: true }), 0.14, 15.0, tz, { parent: rz, ry: 90 })
  const rs = signTex('kal-rz', 6.0, 0.7, [{ text: 'РЯЗАНСКИЙ ВОКЗАЛ', size: 0.4, ls: 0.1, serif: true }], { bg: '#e2dccb', fg: INK, worn: 0.3 })
  k.plane(6.2, 0.72, k.mat('#ffffff', { map: rs, rough: 0.8 }), 0.04, 6.8, EXIT.z, { parent: rz, ry: 90 })

  // фонари, киоск «Моссельпром»
  const lamps: THREE.Object3D[] = []
  for (const [x, z] of [[-2, -10], [12, -10], [30, -10], [44, -14]] as const) {
    k.cyl(0.09, 0.14, 5.2, M.iron, x, 0, z, { parent: g, seg: 8 })
    const lit = k.ball(0.28, k.glow('#fff0c8', 0.9), x, 5.5, z, { parent: k.root, cast: false, seg: 10 })
    lamps.push(lit)
  }
  const ki = k.group(2, 0, -24, { parent: g })
  k.cyl(1.2, 1.2, 2.4, k.mat('#c8b890', { rough: 0.9 }), 0, 0, 0, { parent: ki, seg: 8 })
  k.cyl(0.0, 1.6, 1.0, M.green, 0, 2.4, 0, { parent: ki, seg: 8 })
  const ms = signTex('kal-mssp', 3.0, 0.6, [{ text: 'МОССЕЛЬПРОМ', size: 0.38, ls: 0.1 }], { bg: RED, fg: '#efe6d0', worn: 0.3 })
  k.plane(1.8, 0.36, k.mat('#ffffff', { map: ms, rough: 0.8 }), 0, 2.0, 1.22, { parent: ki })
  // дома по краям площади (за Октябрьским — небо)
  k.plane(260, 80, k.glow('#e8e2d0', 1), 26, 30, -90, { parent: g })
  k.bake(g)
  // пролётки: наша (у выхода) и две ждущие седоков
  const cabs = [cab(k, CAB_US.x, CAB_US.z, 180), cab(k, 6, 4.5, 200, { horse: CAB_HORSE_GREY }), cab(k, 14.5, 1.0, 160, { duga: '#3a4a6a' })]
  // трамвай через площадь
  const tram = k.group(0, 0, -16.1)
  k.box(10, 2.4, 2.3, k.mat(RED, { rough: 0.5 }), 0, 0.5, 0, { parent: tram })
  k.box(10.2, 0.2, 2.4, k.mat('#2a2622', { rough: 0.6 }), 0, 2.9, 0, { parent: tram })
  k.box(9.6, 0.8, 2.34, k.mat('#ece6d6', { rough: 0.5 }), 0, 1.55, 0, { parent: tram })
  for (let w = 0; w < 7; w++) k.box(1.0, 0.7, 2.36, k.mat('#2e3236', { rough: 0.2, metal: 0.3 }), -3.9 + w * 1.3, 1.6, 0, { parent: tram })
  rod(k, [0, 3.1, 0], [-2.5, 5.2, 0], 0.03, M.iron, tram, 5)
  for (const wx of [-3.2, 3.2]) for (const s of [-1, 1]) k.cyl(0.38, 0.38, 0.1, M.iron, wx, 0.38, s * 0.75, { parent: tram, rx: 90, seg: 12 })
  k.bake(tram)
  const wire = [new THREE.Vector3(-20, 5.4, -16.1), new THREE.Vector3(76, 5.4, -16.1)]
  k.root.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(wire), new THREE.LineBasicMaterial({ color: 0x241d18 })))
  return { cabs, lamps, tram }
}

// ───────────── люди ─────────────

const STAND: Pose = { sit: false, lean: 0, twist: 0, bow: 0, head: [0, 0, 0], armL: ARMS.down, armR: ARMS.down }

type TypeKey = 'alex' | 'kursk' | 'okt' | 'bryansk' | 'pavel' | 'savel' | 'yar' | 'ryaz'
const TYPE_LOOKS: Record<TypeKey, DollLook[]> = {
  alex: [GOLFER],
  kursk: [KAVKAZ, VOLGAR],
  okt: [PORTFEL],
  bryansk: [KIEVLYANIN, ODESSIT, ODESSITKA],
  pavel: [SARATOV],
  savel: [BASHMACHNIK, DACHNIK],
  yar: [DALNEVOST],
  ryaz: [UZBEK, UZBEK2, TADZHIK, TURKMEN, BUKHARETS],
}

/** Чалма: белая кисея, намотанная витками. */
function turban(k: Kit, d: Doll, color = '#f4f0e6'): void {
  const s = d.h / 1.75
  const m = k.mat(color, { rough: 1 })
  const g = k.group(0, 0.07 * s, -0.005 * s, { parent: d.head })
  k.ball(0.105 * s, m, 0, 0.03 * s, 0, { parent: g, scale: [1.05, 0.75, 1.05] })
  for (let i = 0; i < 3; i++) {
    const t = new THREE.Mesh(new THREE.TorusGeometry(0.1 * s, 0.03 * s, 6, 18), m)
    t.rotation.x = Math.PI / 2 + (i - 1) * 0.18
    t.position.y = (0.0 + i * 0.03) * s
    t.castShadow = true
    g.add(t)
  }
}

/** Шаровары для гольфа — напуск ниже колен поверх «толстых шерстяных чулок». */
function golfPants(k: Kit, d: Doll, color: string): void {
  const s = d.h / 1.75
  const m = k.mat(color, { rough: 0.95 })
  const g = k.group(0, -0.5 * s, 0, { parent: d.pelvis })
  k.ball(0.17 * s, m, 0, 0, 0, { parent: g, scale: [1.05, 1.4, 0.85] })
}

function people(k: Kit, P: { views: Record<string, View3D>; sq: Square; hall: Hall }): void {
  // ── концессионеры ──
  const ostap = doll(k, OSTAP_DANDY, 0, 0, { ...STAND })
  const ipp = doll(k, IPPOLIT_BALD_HAT, 0, 0, { ...STAND })
  k.talker('ostap', ostap)
  k.talker('ipp', ipp)
  const C = P.sq.cabs[0]
  const ostapCab = doll(k, OSTAP_DANDY, C.seatNear[0], C.seatNear[2], { sit: true, seat: C.seatY, turn: 90, armL: ARMS.lap, armR: [40, -10, 60, -20] }, { parent: C.root })
  const ippCab = doll(k, IPPOLIT_BALD_HAT, C.seatFar[0], C.seatFar[2], { sit: true, seat: C.seatY, turn: 90, armL: ARMS.lap, armR: ARMS.lap, head: [-24, -4, 0] }, { parent: C.root })
  for (const d of [ostapCab, ippCab]) seatLegs(d, 70)
  k.talker('ostap', ostapCab)
  k.talker('ipp', ippCab)
  // извозчики на козлах
  const drivers = P.sq.cabs.map((c, i) => {
    const d = doll(k, i === 0 ? IZVOZCHIK16 : IZVOZCHIKI[i - 1], c.box[0], c.box[2], { sit: true, seat: c.boxY, turn: 90, armL: [40, -6, 50, -10], armR: [40, -6, 50, -10], head: [0, i ? 14 : 6, 0] }, { parent: c.root })
    seatLegs(d, 60)
    d.life = 0.6
    return d
  })
  // носильщики с багажом у выхода
  const porters = [doll(k, NOSILSHCHIK, EXIT.x + 3.5, EXIT.z - 3.4, { ...STAND, turn: 120, armL: ARMS.down, armR: ARMS.down })]
  suitcaseInHand(k, porters[0].armR.c, 1, '#4a3a2a')
  suitcaseInHand(k, porters[0].armL.c, 1, '#6a4a30')
  porters[0].root.position.y = 0
  const p2 = doll(k, NOSILSHCHIK, HXM + 9.2, -2.2, { ...STAND, turn: -60, bow: 10, armL: [60, -10, 30, 0], armR: [60, 10, 30, 0] })
  porters.push(p2)
  // толпа на площади: идут от вокзалов к трамваю и к извозчикам
  const walkers = PROHOZHIE.map((look, i) => doll(k, look, 4 + i * 9, -8 - i * 2.5, { ...STAND, turn: 90 }))
  const walkLoop = (d: Doll, a: [number, number], b: [number, number], speed: number) => {
    const loop = async (j: number): Promise<void> => {
      const [x, z] = j % 2 ? b : a
      await d.walkTo(x, z, speed)
      await d.wait(1.2 + (j % 3))
      return loop(j + 1)
    }
    void loop(1)
  }
  walkLoop(walkers[0], [4, -8], [26, -26], 0.9)
  walkLoop(walkers[1], [13, -10.5], [-3, -6], 0.8)
  walkLoop(walkers[2], [22, -13], [36, -6], 1.0)
  porters.push(...walkers)

  // ── пассажиры очерка: группы проходят по залу ──
  const groups = new Map<TypeKey, Doll[]>()
  for (const [key, looks] of Object.entries(TYPE_LOOKS) as [TypeKey, DollLook[]][]) {
    const n = looks.length
    const list = looks.map((look, i) => {
      const x = TYPES_AT.x + (i - (n - 1) / 2) * 0.95
      const z = TYPES_AT.z + (i % 2) * 0.5
      const d = doll(k, look, x, z, { ...STAND, turn: -10 + i * 8 })
      d.root.visible = false
      return d
    })
    groups.set(key, list)
  }
  // приметы: шаровары и трубка, портфель свиной кожи, корзины и коробки скумбрии, мешок, сапоги, сундук, чалмы
  const G = (key: TypeKey, i: number) => groups.get(key)![i]
  golfPants(k, G('alex', 0), '#8a7a5a')
  rod(k, [0, -0.02, 0.02], [0.02, 0.02, 0.18], 0.012, k.mat('#3a2418', { rough: 0.5 }), G('alex', 0).armR.c, 5)
  G('alex', 0).set({ armR: [80, -10, 110, -40] })
  const brief = k.group(0, -0.1, 0.02, { parent: G('okt', 0).armR.c })
  soft(k, 0.42, 0.3, 0.1, 0.03, k.mat('#c88a58', { rough: 0.55 }), 0, -0.34, 0, brief)
  basket(k, G('bryansk', 1).armR.c, 1)
  for (let i = 0; i < 3; i++) k.box(0.5, 0.06, 0.32, k.mat('#a8804e', { rough: 0.8 }), 0, -0.12 - i * 0.07, 0.12, { parent: G('bryansk', 2).armL.c })
  G('bryansk', 2).set({ armL: [60, -10, 60, -30] })
  G('bryansk', 0).set({ head: [0, -10, 0], armL: ARMS.back })
  sack(k, G('pavel', 0).torso, 1, 1)
  G('pavel', 0).set({ bow: 18 })
  const boots = k.group(0, 0.36, -0.1, { parent: G('savel', 0).torso })
  for (const s of [-1, 1]) k.box(0.1, 0.34, 0.22, k.mat('#1d1915', { rough: 0.5 }), s * 0.12, -0.3, -0.12, { parent: boots })
  rod(k, [-0.15, 0.04, -0.1], [0.2, 0.06, 0.14], 0.01, k.mat('#6a5a40', { rough: 1 }), boots, 3)
  suitcaseInHand(k, G('savel', 1).armR.c, 1, '#6a6a5a')
  G('savel', 1).set({ bow: 6, head: [0, 16, 0] })
  suitcase(k, k.root, TYPES_AT.x + 0.6, 0, TYPES_AT.z + 0.4, '#3a2a1e', 0.9, 0.55, 0.5).visible = false
  const trunk = k.group(0, 0, 0)
  suitcase(k, trunk, 0, 0, 0, '#3a2a1e', 0.9, 0.55, 0.5)
  trunk.position.set(TYPES_AT.x + 0.7, 0, TYPES_AT.z + 0.3)
  turban(k, G('ryaz', 0))
  turban(k, G('ryaz', 1))
  turban(k, G('ryaz', 2))
  turban(k, G('ryaz', 4), '#ece2c8')
  G('ryaz', 2).set({ armR: [30, -10, 70, -30], head: [-16, 0, 0] })
  G('ryaz', 3).set({ armL: ARMS.back, armR: ARMS.back })

  // ── места концессионеров ──
  type Sp = { x: number; z: number; turn: number; pose?: Pose; frame: View3D; hat?: boolean }
  const PAIR: Record<string, [Sp, Sp]> = {
    hall: [
      { x: HXM - 3.0, z: -1.6, turn: 150, pose: { armR: [40, -10, 60, -20] }, frame: { at: [HXM - 3.4, 1.4, -1.6], w: 3.4, h: 2.8, pitch: 6 } },
      { x: HXM - 3.9, z: -1.2, turn: 170, pose: { armL: ARMS.back, head: [0, -16, 0] }, frame: { at: [HXM - 3.4, 1.4, -1.6], w: 3.4, h: 2.8, pitch: 6 }, hat: true },
    ],
    exit: [
      { x: HX1 - 2.2, z: -4.6, turn: 90, pose: { bow: 10, armL: [60, -20, 40, 0], armR: [60, 20, 40, 0] }, frame: { at: [HX1 - 2.8, 1.4, -4.8], w: 4.6, h: 3.6, pitch: 6 } },
      { x: HX1 - 3.4, z: -4.9, turn: 80, pose: { bow: 14, armL: ARMS.chest }, frame: { at: [HX1 - 2.8, 1.4, -4.8], w: 4.6, h: 3.6, pitch: 6 }, hat: true },
    ],
    square: [
      { x: EXIT.x + 1.8, z: EXIT.z + 0.4, turn: 60, pose: { armR: [60, -10, 40, -10], head: [0, -10, 0] }, frame: { at: [EXIT.x + 1.6, 1.5, EXIT.z + 0.3], w: 4.2, h: 3.2, pitch: 6 } },
      { x: EXIT.x + 1.2, z: EXIT.z - 0.6, turn: 100, pose: { armL: ARMS.back, head: [-30, -12, 0] }, frame: { at: [EXIT.x + 1.6, 1.5, EXIT.z + 0.3], w: 4.2, h: 3.2, pitch: 6 }, hat: true },
    ],
  }
  const CAB_FRAME: View3D = { at: [CAB_US.x, 1.8, CAB_US.z], w: 6.0, h: 4.2, yaw: 8, pitch: 8 }
  let pairKey = '?'
  let typesKey = ''
  let cabGo = false
  let cabT = 0
  let kissAt = -10
  let clock = 0
  k.fx('kiss', 1.2, (p) => {
    if (p < 0.05) kissAt = clock
  })
  k.flagHooks.push((f: Flags) => {
    const key = PAIR[f.pair ?? ''] ? f.pair! : f.pair === 'cab' ? 'cab' : ''
    if (key !== pairKey) {
      pairKey = key
      const sp = PAIR[key]
      ostap.root.visible = ipp.root.visible = !!sp
      if (sp) {
        const [a, b] = sp
        ostap.place(a.x, a.z, a.turn).set({ ...STAND, ...(a.pose ?? {}), turn: a.turn })
        ipp.place(b.x, b.z, b.turn).set({ ...STAND, ...(b.pose ?? {}), turn: b.turn })
        ipp.hat(!b.hat, 'R')
      }
    }
    ostapCab.root.visible = ippCab.root.visible = key === 'cab'
    const sp = PAIR[key]
    P.views.ostap = sp ? sp[0].frame : key === 'cab' ? CAB_FRAME : P.views.ostap
    P.views.ipp = sp ? sp[1].frame : key === 'cab' ? CAB_FRAME : P.views.ipp
    P.views.cab = CAB_FRAME
    // группы пассажиров
    const tk = (f.types ?? '') as TypeKey
    if (tk !== typesKey) {
      typesKey = tk
      for (const [gk, list] of groups) for (const d of list) d.root.visible = gk === tk
      trunk.visible = tk === 'yar'
    }
    P.hall.yarbuf.visible = f.yarbuf === '1'
    const crowd = f.crowd !== '0'
    for (const p of porters) p.root.visible = crowd
    for (let i = 1; i < P.sq.cabs.length; i++) P.sq.cabs[i].root.visible = crowd
    const go = f.cab === 'go'
    if (go && !cabGo) cabT = 0
    cabGo = go
    if (!go) {
      C.root.position.set(CAB_US.x, 0, CAB_US.z)
      C.root.rotation.y = Math.PI
    }
  })
  k.anim((t, dt) => {
    clock = t
    // пассажиры очерка переминаются, озираются
    for (const [gk, list] of groups) {
      if (gk !== typesKey) continue
      list.forEach((d, i) => {
        d.v.headY = Math.sin(t * 0.5 + i * 1.7) * 25
        if (gk === 'bryansk' && i === 0) d.v.headX = -8
      })
    }
    // «поцелуйный звук» — лошадь встряхивает головой
    const kg = t - kissAt
    C.horse.head.rotation.z = kg >= 0 && kg < 1.2 ? -0.25 * Math.sin(kg * 12) * Math.exp(-kg * 2) : C.horse.head.rotation.z
    drivers[0].v.headX = kg >= 0 && kg < 1.0 ? -10 : 6
    // пролётка трогается и уходит налево, к мосту
    if (cabGo) {
      cabT += dt
      const d = Math.min(40, cabT * cabT * 0.5)
      C.root.position.set(CAB_US.x - d, 0, CAB_US.z)
      rollCab(C, d, cabT < 14 ? 1 : 0)
    } else rollCab(C, 0, 0)
    // носильщик в зале толкает тележку туда-сюда
    p2.root.position.x = HXM + 9.2 + Math.sin(t * 0.25) * 1.2
    // трамвай идёт через площадь
    P.sq.tram.position.x = ((t * 2.6) % 120) - 30
  })
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  // около десяти утра: «Ударило солнце»
  day: {
    sky: ['#a8b8c0', '#d8d8c8', '#f0e6cc'],
    sun: { dir: [0.55, 0.62, 0.56], color: '#fff0d4', power: 3.3 },
    hemi: { sky: '#ece6d4', ground: '#6a5a46', power: 1.35 },
    fog: { color: '#e4dac4', density: 0.003 },
    exposure: 1.2,
    sat: 0.44,
    clouds: { color: '#fffaf0', opacity: 0.4 },
    ink: '#20160e',
    paper: '#f2e2c0',
    vignette: 0.42,
  },
  evening: {
    sky: ['#2c3a50', '#5a6a7a', '#d89a68'],
    sun: { dir: [-0.6, 0.22, 0.76], color: '#ffae72', power: 1.5 },
    hemi: { sky: '#8a96a8', ground: '#3a2e24', power: 1.1 },
    fog: { color: '#5a5258', density: 0.005 },
    exposure: 1.35,
    sat: 0.46,
    lit: true,
    vignette: 0.55,
  },
  night: {
    sky: ['#05080e', '#0c1420', '#18242e'],
    sun: { dir: [0.4, 0.6, 0.7], color: '#9ab0c8', power: 0.5 },
    hemi: { sky: '#34445a', ground: '#141210', power: 0.9 },
    fog: { color: '#0c1218', density: 0.008 },
    exposure: 1.6,
    sat: 0.4,
    stars: 0.4,
    lit: true,
    ink: '#06080a',
    paper: '#e2d4bc',
    vignette: 0.7,
  },
}

const ALL_TYPES = Object.values(TYPE_LOOKS).flat()

export const kalanch3d: Scene3D = {
  id: 'kalanch',
  title: 'Каланчевская площадь',
  fov: 30,
  shadow: { center: [10, 2, -12], size: 40 },
  cast: [OSTAP_DANDY, IPPOLIT_BALD_HAT, IZVOZCHIK16, IZVOZCHIKI[0], IZVOZCHIKI[1], NOSILSHCHIK, ...PROHOZHIE, ...ALL_TYPES],
  beasts: [CAB_HORSE, CAB_HORSE_GREY],
  defaultTime: 'day',
  times,
  build(k) {
    const M = mats(k)
    const h = hall(k, M)
    const sq = square(k, M)
    people(k, { views: kalanch3d.views, sq, hall: h })
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(kalanch3d.hotspots)) k.ball(0.1, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
    // зал: свет из окон и подсветка спереди; площадь — заливка
    const fills = [point(k, [HXM, 6, 6], '#fff0dc', 3.4, 30, 1.0), point(k, [HXM, 9, -8], '#fff4e0', 2.2, 20, 1.0), point(k, [20, 10, 20], '#fff0dc', 1.6, 60, 0.9)]
    k.timed.push((time, lit) => {
      for (const l of h.lamps) l.intensity = lit ? 6 : 0
      for (const o of h.glows) o.visible = lit
      for (const o of sq.lamps) o.visible = lit
      fills[0].intensity = lit ? 2.4 : 3.4
      fills[2].intensity = time === 'night' ? 0.6 : 1.6
    })
  },
  views: {
    wide: { at: [18, 7, -20], w: 50, h: 28, pitch: 7 },
    hall: { at: [HXM, 5.8, -6], w: 24, h: 14, pitch: 4 },
    buffet: { at: [HXM + 6.2, 1.8, -11.2], w: 9.4, h: 5.4, pitch: 8 },
    yarbuf: { at: [HXM + 5.7, 1.4, -10.4], w: 6.2, h: 3.8, pitch: 10 },
    map: { at: [HXM - 7.2, 2.5, HZB + 0.62], w: 3.2, h: 2.9, pitch: 0 },
    types: { at: [TYPES_AT.x, 1.15, TYPES_AT.z + 0.2], w: 5.4, h: 3.0, pitch: 5 },
    exit: { at: [HX1 - 3.2, 2.4, -4.8], w: 7.0, h: 5.0, yaw: -14, pitch: 6 },
    square: { at: [16, 5.5, -18], w: 40, h: 22, pitch: 7 },
    okt: { at: [OK.x, 12, OK.z + 8], w: 44, h: 30, pitch: 4 },
    yar: { at: [YR.x - 3, 14, YR.z], w: 34, h: 30, yaw: -24, pitch: 4 },
    ryaz: { at: [RZ.x - 3, 15, RZ.tower - 6], w: 22, h: 34, yaw: 70, pitch: 4 },
    oktclock: { at: [OK.x, 21.2, OK.z + 7.3], w: 7, h: 6, pitch: 2 },
    yarclock: { at: [YR.x - 9.5 * 0.85 * Math.cos(YR.ry * D2R), 16.5 * 0.85, YR.z + 9.5 * 0.85 * Math.sin(YR.ry * D2R) + 1.0], w: 6, h: 5.5, yaw: YR.ry, pitch: 2 },
    zodiac: { at: [RZ.x + 0.1, 15.0, RZ.tower - 8], w: 6.5, h: 6.0, yaw: 90, pitch: 2 },
    cabs: { at: [5, 1.8, 2], w: 18, h: 8, pitch: 8 },
    porters: { at: [EXIT.x + 3.0, 1.4, EXIT.z - 2.6], w: 5.6, h: 3.8, pitch: 6 },
    cab: { at: [CAB_US.x, 1.8, CAB_US.z], w: 6.0, h: 4.2, yaw: 8, pitch: 8 },
    ostap: { at: [HXM - 3.4, 1.4, -1.6], w: 3.4, h: 2.8, pitch: 6 },
    ipp: { at: [HXM - 3.4, 1.4, -1.6], w: 3.4, h: 2.8, pitch: 6 },
  },
  hotspots: {
    map: [HXM - 7.2, 2.6, HZB + 0.66],
    buffet: [HXM + 6.2, 1.2, -12.0],
    oktclock: [OK.x, 21.2, OK.z + 7.3],
    yarclock: [YR.x - 9.5 * 0.85 * Math.cos(YR.ry * D2R), 16.5 * 0.85, YR.z + 9.5 * 0.85 * Math.sin(YR.ry * D2R) + 0.9],
    zodiac: [RZ.x + 0.2, 15.0, RZ.tower - 8],
    // станции на схеме — пассажиры какого вокзала пройдут по залу
    alex: mapPt(-150),
    kursk: mapPt(20),
    oktv: mapPt(-60),
    bryansk: mapPt(140),
    pavel: mapPt(75),
    savel: mapPt(-95),
    yarv: mapPt(-38),
  },
}
