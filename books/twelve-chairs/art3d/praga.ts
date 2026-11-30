// Ресторан «Прага», образцовая столовая МСПО — в объёме (глава XX «От Севильи до Гренады»).
// «„Прага“ поразила Лизу обилием зеркал, света и цветочных горшков»; «Но зеркальный зал совсем неожиданно поразил
// и Ипполита Матвеевича»; «— Пройдемте туда, в угол, — предложил Воробьянинов, хотя у самой эстрады, где оркестр
// выпиливал дежурное попурри из «Баядерки», были свободные столики»; «несмело стучал пепельницей по столу»;
// «На эстраду вышел сдобный мужчина в визитке и лаковых туфлях»; «куплетист в рубчатой бархатной толстовке»;
// «Кончилось тем, что Ипполита Матвеевича свели вниз, бережно держа под руки. Лиза не могла убежать, потому что
// номерок от гардероба был у великосветского льва».
//
// Участки по оси X; зритель смотрит из +Z в −Z; тени идут за камерой (cameraRig).
//   A. Зеркальный зал (x ≈ 0), в разрезе: зеркала в золочёных рамах по задней и левой стенам, люстры, пальмы и
//      цветочные горшки, столики под белыми скатертями с венскими стульями; справа в глубине — эстрада с бархатным
//      занавесом: рояль, скрипка, виолончель; у входа слева — двери с лестницы; в левом углу — столик Ипполита
//      Матвеевича и Лизы (карточка, пепельница, графин, огурцы, сосиски, счёт).
//   B. Лестница и гардероб (x ≈ 45): мраморная лестница вниз, вестибюль, стойка гардероба с вешалками, номерками
//      и гардеробщиком.
//
// Время: evening (по умолчанию; горят люстры).
// Флаги:
//   ipp      = door (замер у входа) | walk (идёт за Лизой в угол) | pince («стал протирать пенсне») | sit | ashtray
//              (стучит пепельницей) | drink (пьёт водку) | clap (хлопает в такт) | up («Как дворянин…») | sway
//              (раскачивается на стуле над счётом) | led (его сводят вниз под руки, участок B);
//   liza     = door | walk | sit | up | led (ждёт у гардероба, участок B);
//   oficiant = menu (принёс карточку) | stomp («стал топтаться, как конь») | look («посмотрел на беззащитную Лизу
//              прозрачными глазами») | bill (подал счёт);   waiters = fly — официанты пролетают мимо;
//   food     = 1 — графин, огурцы, сосиски на столе;   tsvet = 1 — цветочник у столика;
//   stage    = konf | singer | kuplet — кто на эстраде;   sosedi = 1 — соседние столики зовут «дядю» на пиво.
// Виды: wide (= zal), zal, zerkala, door, sapogi, estrada, corner, table, pepelnitsa, kartochka, grafin, tsvet,
//   konf, singer, kuplet, schet, stairs, garderob, nomerok; говорящие ipp, liza, oficiant, oficianty, konf.

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Arm, type Doll, type Pose } from '../../../src/stage3d/doll'
import { type Flags, type Kit, type V3 } from '../../../src/stage3d/kit'
import { canvasTex, plaster, softDisc, stains, wallpaper } from '../../../src/stage3d/textures'
import { IPPOLIT_BALD, LIZA } from './cast'
import { GARDEROB, GODLEVSKAYA, KONF, KUPLETIST, MUZYKANT1, MUZYKANT2, MUZYKANT3, OFICIANT, OFICIANT2, PUBLIKA20, TSVETOCHNIK } from './cast/ch20'
import { hole, rep, room, tm, wallX, wallZ } from './parts/cutaway'
import { drape, rod, taper } from './parts/shapes'
import { board, cameraRig } from './parts/town'

const D2R = Math.PI / 180
const INK = '#1c1915'
const RED = '#c8321f'
const SERIF = "'Old Standard TT', Georgia, serif"
const SANS = "'Oswald Variable', 'Oswald', 'Arial Narrow', sans-serif"

const XB = 45
/** Зал: внутренние грани стен, высота; эстрада; угловой столик. */
const H = { x0: -11, x1: 11, zb: -10, zf: 2.2, h: 6.4 }
const STAGE = { x0: 4.6, x1: 10.8, z0: -9.8, z1: -5.0, h: 0.7 }
const CORNER = { x: -8.4, z: -7.8 }
const TOP = 0.76
/** Места за угловым столиком. */
const IPP_SEAT = { x: CORNER.x + 0.62, z: CORNER.z + 0.05, turn: -96 }
/** Карточка в его руках — от середины столика (над столешницей). */
const MENU = { x: 0.36, y: 0.32, z: 0.05 }
const LIZA_SEAT = { x: CORNER.x - 0.62, z: CORNER.z + 0.1, turn: 92 }
/** Лестница вниз (участок B): верхняя площадка слева, ступени вдоль X. */
const ST = { x0: XB - 7, x1: XB + 1, z: -3.6, w: 2.4, y0: 3.2, n: 16 }
const stairY = (x: number) => Math.max(0, Math.min(1, (ST.x1 - x) / (ST.x1 - ST.x0))) * ST.y0

function point(k: Kit, p: V3, color: string, power: number, dist: number, decay = 1.3, parent?: THREE.Object3D): THREE.PointLight {
  const l = new THREE.PointLight(new THREE.Color(color), power, dist, decay)
  l.position.set(...p)
  ;(parent ?? k.root).add(l)
  return l
}

function fit(ctx: CanvasRenderingContext2D, text: string, cx: number, cy: number, size: number, maxW: number, o: { color?: string; font?: string; weight?: number; italic?: boolean; align?: CanvasTextAlign } = {}): void {
  ctx.save()
  ctx.font = `${o.italic ? 'italic ' : ''}${o.weight ?? 700} ${size}px ${o.font ?? SERIF}`
  ctx.textAlign = o.align ?? 'center'
  ctx.textBaseline = 'middle'
  const tw = ctx.measureText(text).width
  ctx.translate(cx, cy)
  ctx.scale(Math.min(1, maxW / Math.max(1, tw)), 1)
  ctx.fillStyle = o.color ?? INK
  ctx.fillText(text, 0, 0)
  ctx.restore()
}

// ───────────── фактуры ─────────────

/** Зеркало: тёмное стекло с отражёнными огнями люстр и силуэтами столиков. */
function mirrorTex(key: string): THREE.CanvasTexture {
  return canvasTex('prg-mirror-' + key, 256, 384, (ctx, w, h, rnd) => {
    const g = ctx.createLinearGradient(0, 0, w, h)
    g.addColorStop(0, '#5a6468')
    g.addColorStop(0.5, '#8a969a')
    g.addColorStop(1, '#4a5458')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    // огни люстры
    for (let i = 0; i < 7; i++) {
      const x = w * (0.2 + rnd() * 0.6)
      const y = h * (0.12 + rnd() * 0.12)
      const r = ctx.createRadialGradient(x, y, 0, x, y, 26)
      r.addColorStop(0, 'rgba(255,244,210,0.95)')
      r.addColorStop(1, 'rgba(255,230,180,0)')
      ctx.fillStyle = r
      ctx.fillRect(x - 26, y - 26, 52, 52)
    }
    // силуэты столиков и голов
    ctx.fillStyle = 'rgba(40,40,44,0.55)'
    for (let i = 0; i < 4; i++) {
      const x = rnd() * w
      ctx.fillRect(x - 30, h * 0.66, 60, 6)
      ctx.beginPath()
      ctx.arc(x - 16, h * 0.58, 9, 0, Math.PI * 2)
      ctx.arc(x + 18, h * 0.6, 8, 0, Math.PI * 2)
      ctx.fill()
    }
    // косые блики
    ctx.fillStyle = 'rgba(255,255,255,0.14)'
    for (let i = 0; i < 3; i++) {
      ctx.beginPath()
      const x = rnd() * w
      ctx.moveTo(x, 0)
      ctx.lineTo(x + 40, 0)
      ctx.lineTo(x - 60, h)
      ctx.lineTo(x - 100, h)
      ctx.fill()
    }
  })
}

/** Карточка «Праги»: «телячьи котлеты — два двадцать пять, филе — два двадцать пять, водка — пять рублей». */
function menuTex(): THREE.CanvasTexture {
  return canvasTex('prg-menu', 256, 384, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#f2ead2'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = '#a8803a'
    ctx.lineWidth = 4
    ctx.strokeRect(8, 8, w - 16, h - 16)
    fit(ctx, '«ПРАГА»', w / 2, 34, 30, w - 40, { font: SANS })
    fit(ctx, 'образцовая столовая МСПО', w / 2, 62, 16, w - 40, { italic: true, weight: 400 })
    ctx.fillStyle = INK
    ctx.fillRect(24, 76, w - 48, 2)
    const rows: [string, string][] = [
      ['Икра свежая', '3 р. 50'],
      ['Семга', '2 р. 40'],
      ['Расстегаи', '0 р. 60'],
      ['Котлеты телячьи', '2 р. 25'],
      ['Филе', '2 р. 25'],
      ['Омлет с ветчиной', '1 р. 10'],
      ['Сосиски', '1 р. 25'],
      ['Огурцы соленые', '0 р. 15'],
      ['Водка (графин)', '5 р. —'],
    ]
    rows.forEach(([a, b], i) => {
      const y = 104 + i * 29
      fit(ctx, a, 26, y, 19, 150, { align: 'left', weight: 400 })
      fit(ctx, b, w - 30, y, 19, 70, { align: 'right', weight: 700, color: i === 8 ? RED : INK })
    })
    stains(ctx, w, h, rnd, 4, 0.12, 0.3)
  })
}

/** Счёт: «Девять рублей двадцать копеек». */
function schetTex(): THREE.CanvasTexture {
  return canvasTex('prg-schet', 192, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#efe8d8'
    ctx.fillRect(0, 0, w, h)
    fit(ctx, 'СЧЕТ № 147', w / 2, 24, 22, w - 30, { font: SANS })
    ctx.fillStyle = 'rgba(30,30,60,0.8)'
    const rows: [string, string][] = [
      ['Сосиски 2', '2.50'],
      ['Водка гр. бол.', '5.—'],
      ['Огурцы 2', '0.30'],
      ['Хлеб', '0.20'],
      ['Чаев. 10%', '1.20'],
    ]
    rows.forEach(([a, b], i) => {
      fit(ctx, a, 16, 62 + i * 28, 18, 110, { align: 'left', weight: 400, italic: true, color: '#2a2a50' })
      fit(ctx, b, w - 16, 62 + i * 28, 18, 60, { align: 'right', weight: 400, italic: true, color: '#2a2a50' })
    })
    ctx.fillStyle = '#2a2a50'
    ctx.fillRect(16, 200, w - 32, 2)
    fit(ctx, 'Итого 9 р. 20 к.', w / 2, 226, 24, w - 30, { italic: true, color: RED })
    stains(ctx, w, h, rnd, 3, 0.1, 0.3)
  })
}

/** Вывеска гардероба и номерок. */
function numTex(n: string): THREE.CanvasTexture {
  return canvasTex('prg-num-' + n, 64, 64, (ctx, w, h) => {
    ctx.fillStyle = '#c9a24a'
    ctx.beginPath()
    ctx.arc(w / 2, h / 2, w / 2 - 1, 0, Math.PI * 2)
    ctx.fill()
    fit(ctx, n, w / 2, h / 2 + 2, 30, w - 14, { font: SANS, color: INK })
  })
}

/** Пол зала: паркет «ёлочкой». */
function parquetTex(): THREE.CanvasTexture {
  return canvasTex('prg-parquet', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#5a3a24'
    ctx.fillRect(0, 0, w, h)
    for (let y = -32; y < h + 32; y += 16)
      for (let x = 0; x < w; x += 32) {
        const v = 80 + rnd() * 40
        ctx.fillStyle = `rgb(${v + 30},${v * 0.72},${v * 0.46})`
        ctx.save()
        ctx.translate(x + ((y / 16) % 2 ? 16 : 0), y)
        ctx.rotate(((y / 16) % 2 ? 1 : -1) * 0.785)
        ctx.fillRect(-15, -3.5, 30, 7)
        ctx.restore()
      }
    stains(ctx, w, h, rnd, 6, 0.12, 0.3)
  })
}

// ───────────── материалы ─────────────

interface Mats {
  gold: THREE.Material
  white: THREE.Material
  cloth: THREE.Material
  wood: THREE.Material
  woodD: THREE.Material
  bent: THREE.Material
  iron: THREE.Material
  velvet: THREE.Material
  pot: THREE.Material
  leaf: THREE.Material
  glass: THREE.Material
  china: THREE.Material
  marble: THREE.Material
}

function mats(k: Kit): Mats {
  return {
    gold: k.mat('#c9a24a', { rough: 0.3, metal: 0.8 }),
    white: k.mat('#ece4d2', { rough: 0.8 }),
    cloth: k.mat('#f6f2e6', { rough: 1 }),
    wood: k.mat('#6a4a30', { rough: 0.6 }),
    woodD: k.mat('#3e2a1c', { rough: 0.6 }),
    bent: k.mat('#3e2618', { rough: 0.45 }),
    iron: k.mat('#2a2826', { rough: 0.45, metal: 0.55 }),
    velvet: k.mat('#8a2420', { rough: 1 }),
    pot: k.mat('#a8603a', { rough: 0.8 }),
    leaf: k.mat('#4a6a3e', { rough: 0.9, side: THREE.DoubleSide }),
    glass: k.mat('#e8eef0', { rough: 0.05, metal: 0.1, transparent: true, opacity: 0.55 }),
    china: k.mat('#f4f0e4', { rough: 0.25 }),
    marble: k.mat('#e2dcd0', { rough: 0.3 }),
  }
}

/** Венский стул (гнутый): сиденье, четыре ножки, спинка-кольцо. */
function bentChair(k: Kit, M: Mats, parent: THREE.Object3D, x: number, z: number, ry: number): void {
  const c = k.group(x, 0, z, { parent, ry })
  k.cyl(0.2, 0.2, 0.03, M.bent, 0, 0.44, 0, { parent: c, seg: 16 })
  for (const a of [45, 135, 225, 315]) {
    const lx = Math.sin(a * D2R) * 0.15
    const lz = Math.cos(a * D2R) * 0.15
    k.tube([[lx, 0.44, lz], [lx * 1.15, 0.2, lz * 1.15], [lx * 1.3, 0, lz * 1.3]], 0.013, M.bent, { parent: c })
  }
  k.tube([[-0.15, 0.45, -0.12], [-0.17, 0.75, -0.17], [0, 0.92, -0.2], [0.17, 0.75, -0.17], [0.15, 0.45, -0.12]], 0.015, M.bent, { parent: c, seg: 24 })
}

/** Столик под белой скатертью: круглый, с приборами; chairs — повороты стульев вокруг. */
function table(k: Kit, M: Mats, parent: THREE.Object3D, x: number, z: number, chairs: number[], set = true): void {
  const t = k.group(x, 0, z, { parent })
  k.cyl(0.05, 0.07, TOP - 0.02, M.woodD, 0, 0, 0, { parent: t, seg: 8 })
  k.cyl(0.44, 0.44, 0.03, M.wood, 0, TOP - 0.03, 0, { parent: t, seg: 22 })
  // скатерть с напуском
  k.cyl(0.47, 0.52, 0.26, M.cloth, 0, TOP - 0.25, 0, { parent: t, seg: 22 })
  k.cyl(0.47, 0.47, 0.012, M.cloth, 0, TOP, 0, { parent: t, seg: 22 })
  if (set)
    for (const a of chairs) {
      const px = Math.sin(a * D2R) * 0.28
      const pz = Math.cos(a * D2R) * 0.28
      k.cyl(0.1, 0.07, 0.018, M.china, px, TOP + 0.012, pz, { parent: t, seg: 14 })
    }
  // цветочек в вазочке
  k.cyl(0.03, 0.04, 0.12, M.glass, 0, TOP + 0.012, 0, { parent: t, seg: 8 })
  k.ball(0.035, k.mat(RED, { rough: 0.8 }), 0, TOP + 0.17, 0, { parent: t, seg: 6 })
  for (const a of chairs) bentChair(k, M, parent, x + Math.sin(a * D2R) * 0.72, z + Math.cos(a * D2R) * 0.72, a + 180)
}

/** Пальма в кадке. */
function palm(k: Kit, M: Mats, parent: THREE.Object3D, x: number, z: number, s = 1): void {
  k.cyl(0.32 * s, 0.24 * s, 0.5 * s, M.woodD, x, 0, z, { parent, seg: 10 })
  k.cyl(0.04 * s, 0.06 * s, 1.6 * s, k.mat('#5a4a32', { rough: 1 }), x, 0.5 * s, z, { parent, seg: 6 })
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2
    const tip: V3 = [x + Math.cos(a) * 1.0 * s, (1.6 + 0.5) * s, z + Math.sin(a) * 1.0 * s]
    taper(k, [[x, 2.05 * s, z], [x + Math.cos(a) * 0.5 * s, 2.35 * s, z + Math.sin(a) * 0.5 * s], tip], (t) => 0.07 * s * (1 - t * 0.8), M.leaf, { parent, sides: 4, seg: 8 })
  }
}

/** Горшок с цветущим кустом на подставке. */
function flowerPot(k: Kit, M: Mats, parent: THREE.Object3D, x: number, z: number, stand = 0.8): void {
  k.cyl(0.12, 0.16, stand, M.woodD, x, 0, z, { parent, seg: 8 })
  k.cyl(0.18, 0.13, 0.24, M.pot, x, stand, z, { parent, seg: 10 })
  k.ball(0.26, M.leaf, x, stand + 0.42, z, { parent, seg: 8, scale: [1, 0.8, 1] })
  for (let i = 0; i < 5; i++) {
    const a = i * 1.3
    k.ball(0.05, k.mat(i % 2 ? RED : '#e8d8c8', { rough: 0.8 }), x + Math.cos(a) * 0.2, stand + 0.5 + (i % 2) * 0.08, z + Math.sin(a) * 0.2, { parent, seg: 6 })
  }
}

/** Люстра: кольцо с лампочками-свечами. */
function chandelier(k: Kit, M: Mats, parent: THREE.Object3D, x: number, y: number, z: number): THREE.Mesh[] {
  const g = k.group(x, y, z, { parent })
  rod(k, [0, 0.9, 0], [0, 0, 0], 0.02, M.gold, g, 4)
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.03, 6, 28), M.gold)
  ring.rotation.x = Math.PI / 2
  g.add(ring)
  k.ball(0.14, M.gold, 0, -0.05, 0, { parent: g, scale: [1, 1.4, 1] })
  const bulbs: THREE.Mesh[] = []
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2
    bulbs.push(k.ball(0.045, k.glow('#fff0c8'), Math.cos(a) * 0.6, 0.08, Math.sin(a) * 0.6, { parent: g, scale: [1, 1.4, 1], cast: false }))
  }
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDisc('#ffe8b0'), transparent: true, opacity: 0.4, depthWrite: false }))
  halo.scale.set(2.4, 2.4, 1)
  g.add(halo)
  return bulbs
}

// ───────────── A. зеркальный зал ─────────────

interface Hall {
  ashtray: THREE.Group
  menu: THREE.Group
  food: THREE.Group
  bill: THREE.Group
  glassI: THREE.Group
  basket: THREE.Group
  beers: THREE.Group
}

function hall(k: Kit, M: Mats): Hall {
  const g = k.group()
  const wallM = tm(k, rep(wallpaper('#d8c8a0', '#cbb890', '#a8905a'), 1 / 1.6), { rough: 0.9 })
  const core = k.mat('#b8a888', { rough: 0.95 })
  const doorHole = [hole(-1.4, 0, 1.8, 2.8)]
  room(
    k,
    {
      x0: H.x0,
      x1: H.x1,
      y0: 0,
      y1: H.h,
      zb: H.zb,
      zf: H.zf,
      wall: wallM,
      floor: tm(k, rep(parquetTex(), 1 / 1.6), { rough: 0.5 }),
      ceil: k.mat('#ece4cc', { rough: 0.9 }),
      left: doorHole,
      dado: { h: 1.1, m: k.mat('#5a3a24', { rough: 0.5 }) },
      trim: M.gold,
      base: M.woodD,
    },
    g,
  )
  wallX(k, H.x0 - 0.5, H.x1 + 0.5, H.zb, 0.5, 0, H.h + 0.4, core, [], g)
  wallZ(k, H.x0 - 0.5, 0.5, H.zb - 0.5, H.zf, 0, H.h + 0.4, core, doorHole, g)
  wallZ(k, H.x1, 0.5, H.zb - 0.5, H.zf, 0, H.h + 0.4, core, [], g)
  // за дверью — тёмный пролёт лестницы
  k.box(1.6, 3.2, 2.4, k.mat('#1e1814', { rough: 1 }), H.x0 - 1.4, 0, -0.5, { parent: g })
  // над потолком — срез перекрытия (тёмный)
  k.box(H.x1 - H.x0 + 1.0, 9.0, H.zf - H.zb + 0.5, k.mat('#3a3028', { rough: 1 }), 0, H.h + 0.02, (H.zb + H.zf) / 2 - 0.25, { parent: g })
  // зеркала в золочёных рамах: задняя стена (кроме эстрады) и левая стена
  const zm = (key: string) => k.mat('#ffffff', { map: mirrorTex(key), rough: 0.12, metal: 0.35 })
  for (const [i, x] of [-8.6, -5.2, -1.8, 1.6].entries()) {
    k.box(2.5, 3.9, 0.08, M.gold, x, 1.15, H.zb + 0.06, { parent: g })
    k.box(2.2, 3.6, 0.03, zm('b' + i), x, 1.3, H.zb + 0.11, { parent: g, cast: false })
  }
  for (const [i, z] of [-7.0, -3.4].entries()) {
    k.box(0.08, 3.9, 2.5, M.gold, H.x0 + 0.06, 1.15, z, { parent: g })
    k.box(0.03, 3.6, 2.2, zm('l' + i), H.x0 + 0.11, 1.3, z, { parent: g, cast: false })
  }
  // эстрада: помост, бархатный занавес, рояль, пюпитры
  k.box(STAGE.x1 - STAGE.x0, STAGE.h, STAGE.z1 - STAGE.z0, k.mat('#4a3020', { rough: 0.6 }), (STAGE.x0 + STAGE.x1) / 2, 0, (STAGE.z0 + STAGE.z1) / 2, { parent: g })
  k.box(STAGE.x1 - STAGE.x0 + 0.1, 0.12, 0.1, M.gold, (STAGE.x0 + STAGE.x1) / 2, STAGE.h - 0.12, STAGE.z1 + 0.04, { parent: g })
  for (const x of [STAGE.x0 + 0.6, STAGE.x1 - 0.6]) drape(k, 2.0, H.h - 0.4, 6, 0.12, M.velvet, x, H.h - 0.3, H.zb + 0.3, { parent: g })
  drape(k, STAGE.x1 - STAGE.x0, 1.0, 14, 0.08, M.velvet, (STAGE.x0 + STAGE.x1) / 2, H.h - 0.3, H.zb + 0.32, { parent: g })
  const piano = k.group(STAGE.x1 - 1.6, STAGE.h, STAGE.z0 + 1.4, { parent: g, ry: -20 })
  k.extrude([[-0.75, 0], [0.75, 0], [0.75, 1.0], [0.2, 1.9], [-0.75, 1.9]], 0.95, k.mat('#141210', { rough: 0.2, metal: 0.2 }), 0, 0.62, 0.95, { parent: piano, rx: -90 })
  k.box(1.5, 0.12, 0.3, k.mat('#ece6d6', { rough: 0.3 }), 0, 0.62, 1.08, { parent: piano })
  for (const [sx, sz] of [[-0.6, 0.85], [0.6, 0.85], [0.4, -0.85]] as const) k.cyl(0.05, 0.05, 0.62, k.mat('#141210', { rough: 0.3 }), sx, 0, sz, { parent: piano, seg: 8 })
  for (const x of [STAGE.x0 + 1.4, STAGE.x0 + 2.6]) {
    rod(k, [x, STAGE.h, STAGE.z0 + 2.2], [x, STAGE.h + 1.1, STAGE.z0 + 2.2], 0.012, M.iron, g, 4)
    k.box(0.4, 0.3, 0.02, M.iron, x, STAGE.h + 1.0, STAGE.z0 + 2.2, { parent: g, rx: -20 })
  }
  // столики (угловой — с приборами на двоих)
  table(k, M, g, CORNER.x, CORNER.z, [], false)
  for (const [x, z, ch] of [
    [-5.0, -7.4, [90, 270, 0]],
    [-1.6, -7.6, [90, 270]],
    [2.2, -7.2, [60, 300]],
    [-6.2, -3.6, [90, 270, 0]],
    [-2.6, -4.0, [80, 280]],
    [1.2, -3.6, [90, 270, 0]],
    [4.6, -2.6, [70, 290]],
    [-4.4, -0.8, [90, 270]],
    [0.6, -0.6, [90, 270]],
  ] as const)
    table(k, M, g, x, z, [...ch])
  // стулья углового столика
  bentChair(k, M, g, IPP_SEAT.x, IPP_SEAT.z, IPP_SEAT.turn + 180)
  bentChair(k, M, g, LIZA_SEAT.x, LIZA_SEAT.z, LIZA_SEAT.turn + 180)
  // пальмы и цветочные горшки
  palm(k, M, g, H.x0 + 0.7, H.zb + 0.7, 1.1)
  palm(k, M, g, STAGE.x0 - 0.7, H.zb + 0.7, 1.0)
  palm(k, M, g, H.x1 - 0.6, -3.6, 1.1)
  palm(k, M, g, H.x0 + 0.7, -1.6, 0.9)
  for (const [x, z] of [[-6.9, H.zb + 0.4], [-3.5, H.zb + 0.4], [-0.1, H.zb + 0.4], [3.3, H.zb + 0.4], [H.x0 + 0.4, -5.2], [6.4, -3.8], [3.0, -1.4], [-2.2, 1.2]] as const) flowerPot(k, M, g, x, z)
  k.bake(g)

  // ── угловой столик: подвижное ──
  const tg = k.group(CORNER.x, TOP + 0.012, CORNER.z)
  // тарелки на двоих
  for (const px of [0.26, -0.26]) k.cyl(0.11, 0.08, 0.018, M.china, px, 0, 0.04, { parent: tg, seg: 14 })
  // пепельница
  const ashtray = k.group(0.16, 0, 0.22, { parent: tg })
  k.cyl(0.07, 0.06, 0.03, k.mat('#5a6a6a', { rough: 0.2, metal: 0.4 }), 0, 0, 0, { parent: ashtray, seg: 12 })
  // карточка: он держит её перед собой обеими руками — лицом к себе и чуть к зрителю
  const menu = k.group(MENU.x, MENU.y, MENU.z, { parent: tg })
  menu.rotation.set(-20 * D2R, 52 * D2R, 0, 'YXZ')
  k.plane(0.2, 0.3, k.mat('#ffffff', { map: menuTex(), rough: 0.8, side: THREE.DoubleSide }), 0, 0, 0, { parent: menu })
  // еда: большой графин водки, рюмки, два огурца, сосиски
  const food = k.group(0, 0, 0, { parent: tg })
  k.lathe([[0.001, 0], [0.09, 0], [0.1, 0.1], [0.06, 0.2], [0.025, 0.28], [0.03, 0.32], [0.001, 0.32]], k.mat('#e8eef0', { rough: 0.05, metal: 0.1, transparent: true, opacity: 0.55 }), -0.05, 0, -0.18, { parent: food })
  k.cyl(0.085, 0.07, 0.1, k.mat('#f2f6f6', { rough: 0.1, transparent: true, opacity: 0.4 }), -0.05, 0.005, -0.18, { parent: food, seg: 12 })
  k.cyl(0.1, 0.08, 0.015, M.china, 0.05, 0, -0.02, { parent: food, seg: 14 })
  for (const s of [-1, 1]) k.ball(0.022, k.mat('#5a6a2a', { rough: 0.6 }), 0.05 + s * 0.04, 0.025, -0.02, { parent: food, scale: [2.4, 1, 1] })
  for (const px of [0.26, -0.26]) for (const s of [-1, 1]) k.ball(0.016, k.mat('#c87a5a', { rough: 0.5 }), px, 0.03, 0.04 + s * 0.025, { parent: food, scale: [3.4, 1, 1] })
  for (const px of [0.2, -0.2]) k.cyl(0.018, 0.012, 0.05, M.glass, px, 0, -0.08, { parent: food, seg: 8 })
  // стопка в руке у Ипполита Матвеевича
  const glassI = k.group(0, 0, 0)
  k.cyl(0.02, 0.014, 0.06, M.glass, 0, -0.03, 0.04, { parent: glassI, seg: 8 })
  // счёт на подносике
  const bill = k.group(-0.12, 0, 0.18, { parent: tg })
  k.cyl(0.12, 0.12, 0.01, k.mat('#c8c4b8', { rough: 0.3, metal: 0.6 }), 0, 0, 0, { parent: bill, seg: 16 })
  k.plane(0.12, 0.16, k.mat('#ffffff', { map: schetTex(), rough: 0.9 }), 0, 0.012, 0, { parent: bill, rx: -90, rz: 10 })
  // корзина цветочника — красные розы
  const basket = k.group(0, 0, 0)
  k.cyl(0.18, 0.13, 0.18, k.mat('#8a6a3a', { rough: 0.9 }), 0, -0.2, 0, { parent: basket, seg: 10 })
  for (let i = 0; i < 9; i++) k.ball(0.045, k.mat(i % 3 ? RED : '#efe6d6', { rough: 0.8 }), Math.cos(i) * 0.1, -0.0 + (i % 3) * 0.04, Math.sin(i) * 0.1, { parent: basket, seg: 6 })
  // кружки пива у соседей
  const beers = k.group(-5.0, TOP + 0.012, -7.4)
  for (const [x, z] of [[0.15, 0.1], [-0.12, -0.05], [0.0, 0.18]] as const) {
    k.cyl(0.045, 0.04, 0.14, k.mat('#e8c07a', { rough: 0.1, transparent: true, opacity: 0.8 }), x, 0, z, { parent: beers, seg: 10 })
    k.cyl(0.044, 0.044, 0.025, k.mat('#f6f2e6', { rough: 1 }), x, 0.14, z, { parent: beers, seg: 10 })
  }
  return { ashtray, menu, food, bill, glassI, basket, beers }
}

// ───────────── B. лестница и гардероб ─────────────

function vestibule(k: Kit, M: Mats): void {
  const g = k.group()
  const wallM = tm(k, rep(plaster('#d8ccb0', { worn: 0.3, key: 'prg-vest' }), 1 / 2.4), { rough: 0.9 })
  room(
    k,
    { x0: XB - 9, x1: XB + 9, y0: 0, y1: 6.0, zb: -7, zf: 1.8, wall: wallM, floor: tm(k, rep(parquetTex(), 1 / 1.6), { rough: 0.5 }), ceil: k.mat('#ece4cc', { rough: 0.9 }), dado: { h: 1.2, m: k.mat('#5a3a24', { rough: 0.5 }) }, trim: M.gold, base: M.woodD },
    g,
  )
  wallX(k, XB - 9.5, XB + 9.5, -7, 0.5, 0, 6.4, k.mat('#b8a888', { rough: 0.95 }), [], g)
  k.box(19, 9, 9.3, k.mat('#3a3028', { rough: 1 }), XB, 6.02, -2.6, { parent: g })
  // верхняя площадка и мраморная лестница с ковровой дорожкой
  k.box(2.6, ST.y0, ST.w + 0.6, M.marble, ST.x0 - 1.3, 0, ST.z, { parent: g })
  const run = (ST.x1 - ST.x0) / ST.n
  const rise = ST.y0 / ST.n
  for (let i = 0; i < ST.n; i++) {
    const x = ST.x0 + (i + 0.5) * run
    const y = ST.y0 - (i + 1) * rise
    k.box(run + 0.01, y + rise, ST.w, M.marble, x, 0, ST.z, { parent: g })
    k.box(run + 0.012, 0.012, ST.w * 0.6, M.velvet, x, y + rise, ST.z, { parent: g, cast: false })
  }
  // перила
  const top: V3 = [ST.x0, ST.y0 + 0.9, ST.z + ST.w / 2]
  const bot: V3 = [ST.x1, 0.9, ST.z + ST.w / 2]
  rod(k, top, bot, 0.035, M.woodD, g, 6)
  for (let i = 0; i <= 8; i++) {
    const x = ST.x0 + ((ST.x1 - ST.x0) * i) / 8
    k.cyl(0.02, 0.02, 0.9, M.gold, x, stairY(x), ST.z + ST.w / 2, { parent: g, seg: 6 })
  }
  // гардероб: стойка, вешалки с пальто, полка со шляпами, номерки на крючках, вывеска
  const cg = k.group(XB + 4.6, 0, -4.4, { parent: g })
  k.box(4.6, 1.05, 0.6, M.woodD, 0, 0, 1.2, { parent: cg })
  k.box(4.7, 0.05, 0.7, M.wood, 0, 1.05, 1.2, { parent: cg })
  rod(k, [-2.2, 2.0, -0.6], [2.2, 2.0, -0.6], 0.03, M.iron, cg, 6)
  const coatC = ['#3a3a3e', '#4a3e32', '#2a2a30', '#5a4a3a', '#3e3a36', '#4a4440']
  for (let i = 0; i < 12; i++) {
    const x = -2.0 + i * 0.36
    k.cyl(0.14, 0.2, 1.1, k.mat(coatC[i % coatC.length], { rough: 1 }), x, 0.88, -0.6 + (i % 2) * 0.05, { parent: cg, seg: 8 })
  }
  k.box(4.4, 0.04, 0.35, M.wood, 0, 2.35, -0.7, { parent: cg })
  for (let i = 0; i < 6; i++) k.cyl(0.13, 0.15, 0.11, k.mat(['#2a2622', '#5b4c3e', '#3a3632'][i % 3], { rough: 0.9 }), -1.8 + i * 0.7, 2.39, -0.7, { parent: cg, seg: 12 })
  // доска с номерками
  k.box(1.4, 0.8, 0.04, M.woodD, -0.4, 1.4, 1.48, { parent: cg })
  for (let i = 0; i < 12; i++) {
    const x = -0.9 + (i % 6) * 0.2
    const y = 1.6 - Math.floor(i / 6) * 0.3
    if (i === 7) continue
    k.cyl(0.04, 0.04, 0.008, k.mat('#ffffff', { map: numTex(String(40 + i)), rough: 0.4, metal: 0.4 }), x, y, 1.51, { parent: cg, rx: 90, seg: 14 })
  }
  board(k, canvasTex('prg-garderob', 512, 96, (ctx, w, h) => {
    ctx.fillStyle = '#2a2420'
    ctx.fillRect(0, 0, w, h)
    fit(ctx, 'ГАРДЕРОБ', w / 2, h / 2 + 2, 60, w - 40, { color: '#e8d8a8', font: SANS })
  }), 2.4, 0.45, 0, 3.0, -0.75, { parent: cg })
  // зеркало и пальма в вестибюле
  k.box(1.6, 2.6, 0.08, M.gold, XB - 2.0, 0.6, -6.94, { parent: g })
  k.box(1.4, 2.4, 0.03, k.mat('#ffffff', { map: mirrorTex('v'), rough: 0.12, metal: 0.35 }), XB - 2.0, 0.7, -6.89, { parent: g, cast: false })
  palm(k, M, g, XB - 7.6, -0.6, 1.0)
  k.bake(g)
}

// ───────────── люди ─────────────

const STAND: Pose = { sit: false, lean: 0, twist: 0, bow: 0, head: [0, 0, 0], armL: ARMS.down, armR: ARMS.down }
const SIT: Pose = { sit: true, seat: 0.46 }
type Spot = { x: number; z: number; y?: number; turn: number; pose: Pose; walk?: [number, number]; speed?: number; frame?: View3D }

const IPP_AT: Record<string, Spot> = {
  door: { x: H.x0 + 1.4, z: 0.6, turn: 80, pose: { ...STAND, armL: ARMS.back, head: [0, -4, 0] } },
  walk: { x: H.x0 + 1.4, z: 0.6, turn: 180, pose: { ...STAND, bow: 8 }, walk: [CORNER.x + 0.9, CORNER.z + 0.7], speed: 0.8 },
  pince: { x: CORNER.x + 0.95, z: CORNER.z + 0.75, turn: -50, pose: { ...STAND, bow: 16, armL: [104, -6, 128, -40], armR: [104, 6, 128, -40], head: [0, 16, 0] } },
  sit: { x: IPP_SEAT.x, z: IPP_SEAT.z, turn: IPP_SEAT.turn, pose: { ...SIT, bow: 8, armL: [62, -14, 56, -30], armR: [50, 10, 50, -20], head: [0, 14, 0] } },
  ashtray: { x: IPP_SEAT.x, z: IPP_SEAT.z, turn: IPP_SEAT.turn, pose: { ...SIT, bow: 10, armR: ARMS.lap, armL: [58, -10, 40, -20], head: [0, 18, 0] } },
  drink: { x: IPP_SEAT.x, z: IPP_SEAT.z, turn: IPP_SEAT.turn, pose: { ...SIT, bow: -4, armL: [50, -10, 50, -20], armR: [110, -10, 130, -60], head: [0, -14, 0] } },
  clap: { x: IPP_SEAT.x, z: IPP_SEAT.z, turn: 54, pose: { ...SIT, bow: 2, armL: [70, -20, 70, -50], armR: [70, 20, 70, -50], head: [20, -6, 0] } },
  up: { x: IPP_SEAT.x + 0.15, z: IPP_SEAT.z + 0.2, turn: IPP_SEAT.turn + 30, pose: { ...STAND, lean: 6, armL: ARMS.down, armR: [140, 20, 30, 0], head: [10, -10, 0] } },
  sway: { x: IPP_SEAT.x, z: IPP_SEAT.z, turn: IPP_SEAT.turn, pose: { ...SIT, bow: 22, armL: [60, -10, 40, -20], armR: [60, 10, 40, -20], head: [0, 26, 0] } },
}
const LIZA_AT: Record<string, Spot> = {
  door: { x: H.x0 + 2.1, z: 0.1, turn: 70, pose: { ...STAND, armL: [20, -10, 40, 0], head: [-14, -6, 0] } },
  walk: { x: H.x0 + 1.4, z: -0.2, turn: 180, pose: { ...STAND }, walk: [LIZA_SEAT.x - 0.1, LIZA_SEAT.z + 0.6], speed: 0.95 },
  sit: { x: LIZA_SEAT.x, z: LIZA_SEAT.z, turn: LIZA_SEAT.turn, pose: { ...SIT, armL: ARMS.lap, armR: ARMS.lap, head: [-24, 4, 0] } },
  up: { x: LIZA_SEAT.x - 0.1, z: LIZA_SEAT.z + 0.5, turn: 60, pose: { ...STAND, armL: [30, -10, 40, 0], armR: [20, 10, 30, 0], head: [0, -6, 0] } },
}
// официант стоит за столиком, со стороны стены: сидящих от зрителя не загораживает
const WAITER_AT: Record<string, Spot> = {
  menu: { x: CORNER.x + 0.3, z: CORNER.z - 0.85, turn: 20, pose: { ...STAND, armL: [10, -20, 100, -60], armR: [40, 10, 40, -20], head: [-50, 4, 0] } },
  stomp: { x: CORNER.x + 0.3, z: CORNER.z - 0.85, turn: 20, pose: { ...STAND, armL: [10, -20, 100, -60], armR: ARMS.back, head: [-24, 2, 0] } },
  look: { x: CORNER.x - 0.25, z: CORNER.z - 0.85, turn: -30, pose: { ...STAND, armL: [10, -20, 100, -60], armR: ARMS.back, head: [0, 12, 0] } },
  bill: { x: CORNER.x + 0.3, z: CORNER.z - 0.85, turn: 25, pose: { ...STAND, bow: 10, armL: ARMS.back, armR: [50, 10, 30, 0], head: [0, 10, 0] } },
}
/** Руки, держащие карточку перед лицом. */
const HOLD: Arm = [68, -14, 58, -30]
const PERF = { x: STAGE.x0 + 2.2, z: STAGE.z1 - 0.7 }

interface People {
  hall: Hall
  views: Record<string, View3D>
}

function people(k: Kit, P: People): void {
  const V = P.views
  const ipp = doll(k, IPPOLIT_BALD, IPP_AT.door.x, IPP_AT.door.z, IPP_AT.door.pose)
  const liza = doll(k, LIZA, LIZA_AT.door.x, LIZA_AT.door.z, LIZA_AT.door.pose)
  const waiter = doll(k, OFICIANT, WAITER_AT.menu.x, WAITER_AT.menu.z, WAITER_AT.menu.pose)
  k.talker('ipp', ipp)
  k.talker('liza', liza)
  k.talker('oficiant', waiter)
  // салфетка на руке у официанта
  k.box(0.04, 0.3, 0.12, k.mat('#f6f2e6', { rough: 1 }), 0, -0.12, 0.02, { parent: waiter.armL.c, cast: false })
  // пролетающие официанты с подносами
  const flyers = [doll(k, OFICIANT2, -2, -5.4, { ...STAND, turn: 90, armL: [80, -10, 100, -30], armR: ARMS.down }), doll(k, OFICIANT2, 2, -1.8, { ...STAND, turn: -90, armL: ARMS.down, armR: [80, 10, 100, -30] })]
  for (const f of flyers) {
    k.talker('oficianty', f)
    const tray = k.group(0, -0.04, 0.08, { parent: f.armL.c })
    k.cyl(0.2, 0.2, 0.015, k.mat('#c8c4b8', { rough: 0.3, metal: 0.6 }), 0, 0, 0, { parent: tray, seg: 16 })
    k.cyl(0.04, 0.035, 0.12, k.mat('#2a3a24', { rough: 0.1 }), 0.06, 0.01, 0, { parent: tray, seg: 8 })
  }
  // цветочник
  const tsvet = doll(k, TSVETOCHNIK, CORNER.x - 1.1, CORNER.z - 0.5, { ...STAND, turn: 40, bow: 12, armL: [40, -10, 30, 0], armR: [60, 10, 50, -20], head: [0, 16, 0] })
  tsvet.armR.c.add(P.hall.basket)
  P.hall.basket.position.set(0, -0.05, 0.1)
  // публика за столиками
  const pub = [
    doll(k, PUBLIKA20[0], -5.0, -6.68, { ...SIT, turn: 180, armL: ARMS.lap, armR: [50, 10, 60, -20] }),
    doll(k, PUBLIKA20[1], -1.6 - 0.72, -7.6, { ...SIT, turn: 90, armL: ARMS.lap, armR: [40, 10, 70, -30], head: [-20, 0, 0] }),
    doll(k, PUBLIKA20[3], -1.6 + 0.72, -7.6, { ...SIT, turn: -90, armL: [50, -10, 50, -20], armR: ARMS.lap }),
    doll(k, PUBLIKA20[2], 1.2 + 0.72, -3.6, { ...SIT, turn: -90, armL: ARMS.lap, armR: [60, 10, 60, -30], head: [-30, 0, 0] }),
  ]
  // оркестр на эстраде
  const vio = doll(k, MUZYKANT1, STAGE.x0 + 1.4, STAGE.z0 + 1.7, { ...STAND, turn: 30, armL: [90, -60, 120, 0], armR: [60, 30, 80, -40], head: [30, 10, 20] })
  const pia = doll(k, MUZYKANT2, STAGE.x1 - 1.6, STAGE.z0 + 2.6, { ...SIT, seat: 0.5, turn: 160, armL: [60, -10, 50, -20], armR: [60, 10, 50, -20], head: [0, 10, 0] })
  const cel = doll(k, MUZYKANT3, STAGE.x0 + 2.8, STAGE.z0 + 1.2, { ...SIT, seat: 0.5, turn: 20, armL: [50, -20, 60, -20], armR: [40, 30, 40, -10], head: [0, 10, 0] })
  for (const d of [vio, pia, cel]) d.root.position.y = STAGE.h
  // скрипка и смычок, виолончель
  const fiddle = k.group(0, 0.05, 0.05, { parent: vio.head })
  k.ball(0.09, k.mat('#8a4a1e', { rough: 0.4 }), -0.12, -0.12, 0.05, { parent: fiddle, scale: [1, 0.5, 1.4] })
  rod(k, [0, -0.05, 0.05], [0.12, -0.05, 0.6], 0.006, k.mat('#2a1e16', { rough: 0.5 }), vio.armR.c, 3)
  const cello = k.group(0, 0, 0.35, { parent: cel.root })
  k.ball(0.22, k.mat('#7a3e1a', { rough: 0.4 }), 0, 0.55, 0, { parent: cello, scale: [1, 1.6, 0.5] })
  k.box(0.05, 0.7, 0.04, k.mat('#2a1e16', { rough: 0.5 }), 0, 0.9, 0, { parent: cello })
  // исполнители
  const konf = doll(k, KONF, PERF.x, PERF.z, { ...STAND, turn: -20, armL: [40, -30, 30, 0], armR: [80, 30, 40, -10], head: [-10, -4, 0] })
  const singer = doll(k, GODLEVSKAYA, PERF.x, PERF.z, { ...STAND, turn: -20, armL: [70, -40, 30, 0], armR: [70, 40, 30, 0], head: [0, -10, 0] })
  const kuplet = doll(k, KUPLETIST, PERF.x, PERF.z, { ...STAND, turn: -20, armL: [100, -20, 40, 0], armR: [20, 10, 30, 0] })
  for (const d of [konf, singer, kuplet]) d.root.position.y = STAGE.h
  k.talker('konf', konf)
  // в вестибюле: Ипполита Матвеевича сводят под руки; Лиза у гардероба; гардеробщик
  const ippB = doll(k, IPPOLIT_BALD, XB - 2.4, ST.z, { ...STAND, turn: 90, bow: 18, lean: 8, armL: [30, -40, 30, 0], armR: [30, 40, 30, 0], head: [20, 24, 10] })
  ippB.root.position.y = stairY(XB - 2.4)
  const w1 = doll(k, OFICIANT, XB - 2.4, ST.z - 0.55, { ...STAND, turn: 90, armL: [40, 30, 60, -20], armR: ARMS.down })
  w1.root.position.y = stairY(XB - 2.4)
  const w2 = doll(k, OFICIANT2, XB - 2.4, ST.z + 0.55, { ...STAND, turn: 90, armR: [40, -30, 60, -20], armL: ARMS.down })
  w2.root.position.y = stairY(XB - 2.4)
  k.talker('ipp', ippB)
  const lizaB = doll(k, LIZA, XB + 3.2, -2.2, { ...STAND, turn: 150, armL: [30, -10, 50, -20], armR: ARMS.down, head: [-30, 0, 0] })
  k.talker('liza', lizaB)
  const gard = doll(k, GARDEROB, XB + 4.4, -3.9, { ...STAND, turn: 0, armL: [40, -10, 60, -30], armR: [40, 10, 60, -30], head: [-20, 4, 0] })
  void gard

  // ── состояние ──
  let iKey = '?'
  let lKey = '?'
  let wKey = '?'
  let seqI = 0
  let seqL = 0
  let fly = false
  let flyT = 0
  let stage = ''
  let sosedi = false
  let menuKey = false
  const go = (d: Doll, s: Spot | undefined, seq: () => number): void => {
    if (!s) {
      d.root.visible = false
      return
    }
    d.root.visible = true
    d.place(s.x, s.z, s.turn)
    d.root.position.y = s.y ?? 0
    d.set({ ...s.pose, turn: s.turn })
    if (s.walk) {
      const my = seq()
      void d.walkTo(s.walk[0], s.walk[1], s.speed ?? 0.8).then(() => {
        if (my === (d === ipp ? seqI : seqL)) void d.pose({ turn: 200 }, 0.4)
      })
    }
  }
  const frame = (d: Doll, w = 1.8, h = 1.6, yaw = 0): View3D => {
    const p = d.root.position
    return { at: [p.x, (d.root.position.y ?? 0) + (d.v.seat ? 1.0 : 1.4), p.z], w, h, yaw, pitch: 6 }
  }
  k.flagHooks.push((f: Flags) => {
    const ik = f.ipp ?? ''
    if (ik !== iKey) {
      iKey = ik
      go(ipp, IPP_AT[ik], () => ++seqI)
      // пенсне в руках, стопка
    }
    const lk = f.liza ?? ''
    if (lk !== lKey) {
      lKey = lk
      go(liza, LIZA_AT[lk], () => ++seqL)
    }
    const wk = f.oficiant ?? ''
    if (wk !== wKey) {
      wKey = wk
      go(waiter, WAITER_AT[wk], () => 0)
    }
    // участок B: его сводят, она ждёт у гардероба
    const led = ik === 'led'
    for (const d of [ippB, w1, w2]) d.root.visible = led
    lizaB.root.visible = lk === 'led'
    // карточка — у Ипполита Матвеевича в руках, пока официант с карточкой
    const menuOn = (wk === 'menu' || wk === 'stomp' || wk === 'look') && ik === 'sit'
    if (menuOn !== menuKey) {
      menuKey = menuOn
      if (menuOn) void ipp.pose({ armL: HOLD, armR: HOLD, head: [0, 10, 0] }, 0.5)
      else if (ik === 'sit') void ipp.pose(IPP_AT.sit.pose, 0.5)
    }
    P.hall.menu.visible = menuOn
    P.hall.food.visible = f.food === '1'
    P.hall.bill.visible = wk === 'bill' || ik === 'sway'
    // стопка — в руке, когда пьёт
    ipp.armR.c.add(P.hall.glassI)
    P.hall.glassI.visible = ik === 'drink'
    // пепельница — в руке, когда стучит
    if (ik === 'ashtray') {
      ipp.armL.c.add(P.hall.ashtray)
      P.hall.ashtray.position.set(0, -0.07, 0.04)
    } else {
      const tg = P.hall.food.parent!
      tg.add(P.hall.ashtray)
      P.hall.ashtray.position.set(0.16, 0, 0.22)
    }
    tsvet.root.visible = f.tsvet === '1'
    const fl = f.waiters === 'fly'
    if (fl && !fly) flyT = 0
    fly = fl
    for (const d of flyers) d.root.visible = fly
    stage = f.stage ?? ''
    konf.root.visible = stage === 'konf'
    singer.root.visible = stage === 'singer'
    kuplet.root.visible = stage === 'kuplet'
    sosedi = f.sosedi === '1'
    P.hall.beers.visible = true
    // кадры говорящих
    V.ipp = led ? { at: [XB - 2.4, stairY(XB - 2.4) + 1.3, ST.z], w: 3.4, h: 2.6, pitch: 4 } : IPP_AT[ik] ? frame(ipp, 1.8, 1.6, ik === 'door' || ik === 'walk' ? 0 : -36) : V.table
    V.liza = lk === 'led' ? { at: [XB + 3.2, 1.35, -2.2], w: 1.8, h: 1.6, pitch: 4 } : LIZA_AT[lk] ? frame(liza, 1.8, 1.6, lk === 'door' || lk === 'walk' ? 0 : 32) : V.table
    V.oficiant = WAITER_AT[wk] ? { at: [WAITER_AT[wk].x, 1.5, WAITER_AT[wk].z], w: 1.9, h: 1.6, yaw: 10, pitch: 4 } : V.table
    V.oficianty = { at: [0, 1.4, -3.6], w: 7, h: 3.6, pitch: 5 }
  })

  // ── покадрово ──
  k.anim((t, dt) => {
    // стучит пепельницей, хлопает в такт, раскачивается на стуле
    if (iKey === 'ashtray') ipp.v.armL0 = 58 + Math.max(0, Math.sin(t * 5)) * 14
    if (iKey === 'clap') {
      const q = Math.abs(Math.sin(t * 4.2))
      ipp.v.armL1 = -20 + q * 18
      ipp.v.armR1 = 20 - q * 18
      ipp.v.headZ = Math.sin(t * 2.1) * 8
    }
    if (iKey === 'sway') {
      ipp.v.lean = Math.sin(t * 1.4) * 8
      ipp.v.bow = 22 + Math.sin(t * 0.9) * 6
    }
    if (iKey === 'up') ipp.v.lean = 6 + Math.sin(t * 1.6) * 4
    // официант топчется, как конь
    if (wKey === 'stomp') {
      waiter.v.legL0 = Math.max(0, Math.sin(t * 6)) * 18
      waiter.v.legR0 = Math.max(0, Math.sin(t * 6 + Math.PI)) * 18
    }
    // официанты пролетают мимо
    if (fly) {
      flyT += dt
      flyers.forEach((d, i) => {
        const q = ((flyT * 0.35 + i * 0.5) % 1) * 2 - 1
        d.root.position.set((i ? -1 : 1) * q * 9, 0, i ? -1.8 : -5.4)
        d.v.turn = i ? -90 : 90
        d.v.legL0 = Math.sin(flyT * 9 + i) * 22
        d.v.legR0 = -Math.sin(flyT * 9 + i) * 22
        d.v.bow = 10
      })
    }
    // оркестр выпиливает попурри
    vio.v.armR0 = 60 + Math.sin(t * 3.4) * 16
    cel.v.armR1 = 30 + Math.sin(t * 2.6) * 14
    pia.v.armL0 = 60 + Math.abs(Math.sin(t * 5)) * 8
    pia.v.armR0 = 60 + Math.abs(Math.sin(t * 5 + 1)) * 8
    // на эстраде: конферансье развязно разводит руками, певица поёт, куплетист приплясывает
    if (stage === 'konf') konf.v.armR0 = 70 + Math.sin(t * 2) * 20
    if (stage === 'singer') {
      singer.v.armL1 = -40 - Math.sin(t * 1.2) * 15
      singer.v.armR1 = 40 + Math.sin(t * 1.2) * 15
    }
    if (stage === 'kuplet') {
      kuplet.v.legL0 = Math.max(0, Math.sin(t * 4)) * 40
      kuplet.v.armL0 = 100 + Math.sin(t * 4) * 30
      kuplet.root.position.x = PERF.x + Math.sin(t * 1.3) * 0.6
    }
    // соседи поднимают кружки — «приваживали к себе на бокал пива»
    pub[0].v.armR0 = sosedi ? 120 + Math.sin(t * 3) * 10 : 50
    pub[0].v.headY = sosedi ? -40 : 0
  })
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  evening: {
    sky: ['#1c1a1e', '#2e2a2a', '#4a3e34'],
    sun: { dir: [0.3, 0.8, 0.5], color: '#ffe8c8', power: 0.8 },
    hemi: { sky: '#f0e0c0', ground: '#5a4030', power: 1.25 },
    fog: { color: '#3a3028', density: 0.004 },
    exposure: 1.3,
    sat: 0.45,
    lit: true,
    ink: '#16120e',
    paper: '#efe0c0',
    vignette: 0.55,
  },
}

export const praga3d: Scene3D = {
  id: 'praga',
  title: '«Прага»',
  fov: 30,
  shadow: { center: [0, 1, -4], size: 16 },
  cast: [IPPOLIT_BALD, LIZA, OFICIANT, OFICIANT2, TSVETOCHNIK, KONF, GODLEVSKAYA, KUPLETIST, MUZYKANT1, MUZYKANT2, MUZYKANT3, PUBLIKA20[0], PUBLIKA20[1], PUBLIKA20[2], PUBLIKA20[3], GARDEROB],
  defaultTime: 'evening',
  times,
  build(k) {
    const M = mats(k)
    const hl = hall(k, M)
    vestibule(k, M)
    people(k, { hall: hl, views: praga3d.views })
    // люстры: зал и вестибюль; свет — от них
    const bulbs = [...chandelier(k, M, k.root, -6, H.h - 1.0, -4.6), ...chandelier(k, M, k.root, 0, H.h - 1.0, -4.6), ...chandelier(k, M, k.root, 6, H.h - 1.0, -4.6), ...chandelier(k, M, k.root, XB, 5.0, -3.0)]
    void bulbs
    point(k, [-4, 5.0, -4.2], '#ffe2b8', 3.2, 16, 1.1)
    point(k, [5, 5.0, -4.2], '#ffe2b8', 3.0, 16, 1.1)
    point(k, [0, 3.6, 4.5], '#ffe6c8', 2.2, 22, 1.0)
    point(k, [XB, 4.2, -1.0], '#ffe2b8', 3.0, 16, 1.1)
    cameraRig(k, times, { refDist: 20, refZ: 1, shadowCenter: [0, 1, -4], follow: true, followZ: -4 })
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(praga3d.hotspots)) k.ball(0.03, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
  },
  views: {
    wide: { at: [-3.2, 2.2, -5.2], w: 10.5, h: 5.8, yaw: 16, pitch: 6 },
    zal: { at: [-3.2, 2.2, -5.2], w: 10.5, h: 5.8, yaw: 16, pitch: 6 },
    zerkala: { at: [-5.2, 2.6, H.zb + 0.2], w: 6.6, h: 4.4, yaw: 12, pitch: 2 },
    door: { at: [H.x0 + 2.2, 1.5, 0.2], w: 4.2, h: 3.0, yaw: -8, pitch: 4 },
    sapogi: { at: [H.x0 + 1.45, 0.2, 0.75], w: 0.9, h: 0.7, yaw: 20, pitch: 16 },
    estrada: { at: [(STAGE.x0 + STAGE.x1) / 2, 2.0, -7.2], w: 8.4, h: 5.2, yaw: -8, pitch: 4 },
    corner: { at: [CORNER.x + 0.6, 1.4, CORNER.z + 0.6], w: 5.4, h: 3.4, yaw: 12, pitch: 6 },
    table: { at: [CORNER.x, 1.05, CORNER.z + 0.1], w: 2.8, h: 2.0, yaw: 10, pitch: 12 },
    pepelnitsa: { at: [IPP_SEAT.x - 0.3, TOP + 0.12, IPP_SEAT.z + 0.22], w: 1.0, h: 0.8, yaw: -10, pitch: 16 },
    kartochka: { at: [CORNER.x + MENU.x, TOP + 0.012 + MENU.y, CORNER.z + MENU.z], w: 0.4, h: 0.34, yaw: 15, pitch: 30 },
    grafin: { at: [CORNER.x, TOP + 0.18, CORNER.z], w: 1.0, h: 0.8, yaw: 10, pitch: 24 },
    tsvet: { at: [CORNER.x - 0.7, 1.2, CORNER.z - 0.2], w: 2.6, h: 2.0, yaw: 10, pitch: 6 },
    konf: { at: [PERF.x, STAGE.h + 1.3, PERF.z], w: 2.8, h: 2.4, yaw: -14, pitch: 2 },
    singer: { at: [PERF.x + 0.3, STAGE.h + 1.3, PERF.z - 0.6], w: 4.2, h: 3.0, yaw: -14, pitch: 2 },
    kuplet: { at: [PERF.x + 0.3, STAGE.h + 1.2, PERF.z - 0.4], w: 4.0, h: 3.0, yaw: -14, pitch: 2 },
    schet: { at: [CORNER.x - 0.12, TOP + 0.03, CORNER.z + 0.18], w: 0.5, h: 0.42, yaw: 6, pitch: 56 },
    stairs: { at: [XB - 2.4, 2.2, ST.z], w: 5.2, h: 3.6, pitch: 4 },
    garderob: { at: [XB + 3.6, 1.6, -3.2], w: 5.6, h: 3.4, pitch: 4 },
    nomerok: { at: [XB + 4.2, 1.45, -3.0], w: 1.6, h: 1.1, pitch: 4 },
    ipp: { at: [H.x0 + 1.4, 1.4, 0.6], w: 1.8, h: 1.6, pitch: 6 },
    liza: { at: [H.x0 + 1.4, 1.4, -0.2], w: 1.8, h: 1.6, pitch: 6 },
    oficiant: { at: [CORNER.x + 0.3, 1.45, CORNER.z - 0.85], w: 1.9, h: 1.6, yaw: 10, pitch: 6 },
    oficianty: { at: [0, 1.4, -3.6], w: 7, h: 3.6, pitch: 5 },
  },
  hotspots: {
    zerkala: [-5.2, 3.0, H.zb + 0.14],
    sapogi: [H.x0 + 1.45, 0.08, 0.8],
    pepelnitsa: [CORNER.x + 0.16, TOP + 0.03, CORNER.z + 0.22],
    kartochka: [CORNER.x + MENU.x + 0.02, TOP + MENU.y - 0.04, CORNER.z + MENU.z + 0.04],
    grafin: [CORNER.x - 0.05, TOP + 0.2, CORNER.z - 0.18],
    schet: [CORNER.x - 0.12, TOP + 0.03, CORNER.z + 0.18],
    nomerok: [XB + 4.2, 1.45, -2.9],
  },
}
