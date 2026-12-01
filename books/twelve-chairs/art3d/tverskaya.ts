// Вечерняя Тверская — по дороге в театр Колумба (глава XXX) — в объёме.
// «Из экономии шли в театр пешком. Еще было совсем светло, но фонари уже сияли лимонным светом. На глазах у всех
// погибала весна. Пыль гнала ее с площадей, жаркий ветерок оттеснял ее в переулок. Там старушки приголубливали
// красавицу и пили с ней чай во двориках, за круглыми столами»; «к памятнику Пушкина, где уже прогуливались молодые
// люди в пестреньких кепках, брюках-дудочках, галстуках «собачья радость» и ботиночках «джимми»»; «Девушки, осыпанные
// лиловой пудрой, циркулировали между храмом МСПО и кооперативом «Коммунар» (между б. Филипповым и б. Елисеевым)»;
// «Московские лошади… нарочно постукивали копытами по торцам мостовой. Велосипедисты бесшумно летели со стадиона
// «Юных пионеров»… Мороженщик катил свой зеленый сундук, полный майского грома, боязливо косясь на милиционера; но
// милиционер, скованный светящимся семафором, которым регулировал уличное движение, был неопасен»; «В крохотных
// обжорочках на виду у всей улицы жарили шашлыки… Горячий и пронзительный дым восходил к светленькому небу. Из пивных,
// ресторанчиков и кино «Великий немой» неслась струнная музыка. У трамвайной остановки горячился громкоговоритель».
//
// Участки вдоль X; зритель всюду стоит на улице (+Z) и смотрит на дальнюю сторону (−Z); тени идут за видом.
//   A. Страстная площадь (x ≈ 0): памятник Пушкину — бронзовая фигура в крылатке на гранитном постаменте, четыре фонаря
//      с цепями на тумбах, за памятником — начало Тверского бульвара (липы, скамьи), дома площади; пыль гонит по площади.
//   B. Тверская (x ≈ 40): «храм МСПО» (б. булочная Филиппова: четыре этажа, зеркальные витрины, вывески) и кооператив
//      «Коммунар» (б. Елисеев: высокие арочные окна в два этажа, лепнина, люстры внутри); между ними — переулок;
//      торцовая мостовая (шестигранные шашки), трамвайные пути; посреди улицы — милиционер на тумбе у светящегося
//      семафора; извозчик, велосипедисты, мороженщик с зелёным сундуком, девушки в лиловой пудре.
//   C. Обжорочки (x ≈ 85): три крохотные шашлычные с мангалами на тротуаре (дым столбом), пивная, ресторанчик, кино
//      «Великий немой» с афишами; трамвайная остановка — столб с табличкой и рупором громкоговорителя.
//   D. Переулок (x ≈ 125): палисадник, дворик под липой, круглый стол с самоваром — старушки пьют чай; сирень.
//
// Время: evening («Еще было совсем светло, но фонари уже сияли лимонным светом»).
// Флаги:
//   pair  = sq (концессионеры идут через площадь) | pushkin (у памятника) | tver (по Тверской, мимо «Коммунара») |
//           eat (у обжорочек) | kino (у кино) | hurry (торопятся дальше) — Остап впереди, Ипполит Матвеевич следом;
//   pyl   = 1 — ветерок гонит пыль по площади;   radio = 1 — громкоговоритель «горячится» (рупор вздрагивает);
//   tram  = 1 — у остановки стоит трамвай.
// Виды: wide, square, fonar, pyl, pereulok, chai, pushkin, molodye, mspo, kommunar, devushki, loshadi, torcy, velo,
//   morozh, semafor, sutoloka, para, obzhorki, shashlyk, dym, kino, muzyka, radio; говорящие ostap, ipp — за куклой.
// Метки: pushkin, mspo, kommunar, semafor, sunduk, shashlyk, kino, radio.
// (Разработка: ?hotdbg — красные бусины на местах меток.)

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Doll, type Pose } from '../../../src/stage3d/doll'
import { type Flags, type Kit, type V3 } from '../../../src/stage3d/kit'
import { canvasTex, plaster, roofTin, signTex, softDisc, speckle, stains } from '../../../src/stage3d/textures'
import {
  FRANT_A,
  FRANT_B,
  IPPOLIT_LAWN_HAT,
  IZVOZCHIK16,
  LILOVAYA_A,
  LILOVAYA_B,
  MILITSIONER,
  MOROZHENSHCHIK,
  OSTAP_DANDY,
  PROHOZHIE,
  SHASHLYCHNIK,
  STARUSHKA,
  STARUSHKA_CHAI,
  VELOSIPEDIST,
} from './cast/ch30'
import { CAB_HORSE, cab, rollCab } from './parts/cab'
import { crowdMass } from './parts/parade'
import { rod, type P2 } from './parts/shapes'
import { fitText, SERIF, slabTex, turnTo } from './parts/town'

const RED = '#c8321f'
const INK = '#1c1915'
const D2R = Math.PI / 180

// ───────────── размеры ─────────────

const XA = 0
const XB = 40
const XC = 85
const XD = 125
/** Дальний тротуар (верх), плоскость фасадов, край дальнего тротуара, ближний край мостовой. */
const WALK = 0.15
const FZ = -8.0
const SW = -5.0
const NZ = 3.0
/** Трамвайные пути (оси колей). */
const TRACKS = [-1.6, 0.6]
/** Фасады участка B: МСПО, переулок, «Коммунар». */
const MSPO = { x0: XB - 14, x1: XB - 2, h: 15.5 }
const LANE_B = { x0: XB - 2, x1: XB + 3 }
const KOMM = { x0: XB + 3, x1: XB + 18, h: 13.5 }
/** Семафор с милиционером — посреди улицы против переулка. */
const SEMA = { x: XB - 4.6, z: -0.4 }
/** Памятник Пушкину. */
const PUSH = { x: XA, z: -3.6 }
/** Обжорочки, пивная, ресторанчик, кино; остановка трамвая. */
const STOP = { x: XC + 7.6, z: SW + 0.5 }
/** Дворик в переулке: круглый стол. */
const TABLE = { x: XD + 0.4, z: -7.3 }

const yAt = (z: number) => (z < SW ? WALK : z > NZ ? WALK : 0)
/** Клубов дыма над каждым мангалом. */
const SMOKE_N = 14

// ───────────── фактуры ─────────────

/** Торцовая мостовая: шестигранные деревянные шашки, торцы с годовыми кольцами. Повтор — около 1,6 м. */
function torcyTex(): THREE.CanvasTexture {
  return canvasTex('tv-torcy', 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#2e2620'
    ctx.fillRect(0, 0, w, h)
    const r = 26
    const dx = r * Math.sqrt(3)
    const dy = r * 1.5
    for (let row = -1; row * dy < h + r; row++)
      for (let col = -1; col * dx < w + r; col++) {
        const cx = col * dx + (row % 2 ? dx / 2 : 0)
        const cy = row * dy
        const k = 0.75 + rnd() * 0.4
        ctx.fillStyle = `rgb(${Math.round(104 * k)},${Math.round(82 * k)},${Math.round(60 * k)})`
        ctx.beginPath()
        for (let i = 0; i < 6; i++) {
          const a = Math.PI / 6 + (i * Math.PI) / 3
          const px = cx + Math.cos(a) * (r - 2)
          const py = cy + Math.sin(a) * (r - 2)
          if (i) ctx.lineTo(px, py)
          else ctx.moveTo(px, py)
        }
        ctx.closePath()
        ctx.fill()
        // годовые кольца торца
        ctx.strokeStyle = `rgba(40,28,18,${0.25 + rnd() * 0.2})`
        ctx.lineWidth = 1
        for (let j = 1; j < 4; j++) {
          ctx.beginPath()
          ctx.arc(cx + (rnd() - 0.5) * 6, cy + (rnd() - 0.5) * 6, j * 5.5, 0, Math.PI * 2)
          ctx.stroke()
        }
      }
    stains(ctx, w, h, rnd, 10, 0.18, 0.3)
    speckle(ctx, w, h, rnd, 3000, 0.1)
  })
}

/** Мощёная площадь: брусчатка рядами. */
function setsTex(): THREE.CanvasTexture {
  return canvasTex('tv-sets', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#6a6256'
    ctx.fillRect(0, 0, w, h)
    const rows = 12
    const rh = h / rows
    for (let r = 0; r < rows; r++) {
      let x = (r % 2) * 10 - 10
      while (x < w) {
        const bw = 18 + rnd() * 6
        const k = 0.8 + rnd() * 0.35
        ctx.fillStyle = `rgb(${Math.round(150 * k)},${Math.round(142 * k)},${Math.round(128 * k)})`
        ctx.fillRect(x + 1, r * rh + 1, bw - 2, rh - 2)
        x += bw
      }
    }
    stains(ctx, w, h, rnd, 8, 0.2, 0.35)
    speckle(ctx, w, h, rnd, 1600, 0.1)
  })
}

/**
 * Фасад доходного дома: ряды окон с наличниками, карниз, первый этаж — витрины. floors × cols окон; lit — окна
 * вечером тёплые (для фасада участка). Развёртка 0…1 на весь фасад.
 */
function facadeTex(key: string, base: string, floors: number, cols: number, o: { shop?: boolean; arch?: boolean } = {}): THREE.CanvasTexture {
  return canvasTex('tv-fac-' + key, 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = base
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 14, 0.16, 0.35)
    const fh = h / (floors + 0.4)
    ctx.fillStyle = 'rgba(255,250,236,0.5)'
    ctx.fillRect(0, 0, w, fh * 0.2)
    ctx.fillStyle = 'rgba(30,24,16,0.35)'
    ctx.fillRect(0, fh * 0.2, w, 4)
    const cw = w / cols
    for (let f = 0; f < floors; f++) {
      const y0 = fh * 0.4 + f * fh
      const ground = f === floors - 1
      for (let c = 0; c < cols; c++) {
        const x0 = c * cw
        if (ground && o.shop) {
          ctx.fillStyle = '#2c2a28'
          ctx.fillRect(x0 + cw * 0.08, y0 + fh * 0.18, cw * 0.84, fh * 0.78)
          ctx.fillStyle = 'rgba(255,214,140,0.35)'
          ctx.fillRect(x0 + cw * 0.12, y0 + fh * 0.22, cw * 0.76, fh * 0.7)
          continue
        }
        // наличник, окно, переплёт
        ctx.fillStyle = 'rgba(250,246,234,0.85)'
        ctx.fillRect(x0 + cw * 0.22, y0 + fh * 0.12, cw * 0.56, fh * 0.66)
        ctx.fillStyle = rnd() < 0.3 ? '#5a4a34' : '#2e3438'
        if (o.arch) {
          ctx.beginPath()
          ctx.moveTo(x0 + cw * 0.27, y0 + fh * 0.74)
          ctx.lineTo(x0 + cw * 0.27, y0 + fh * 0.32)
          ctx.arc(x0 + cw * 0.5, y0 + fh * 0.32, cw * 0.23, Math.PI, 0)
          ctx.lineTo(x0 + cw * 0.73, y0 + fh * 0.74)
          ctx.fill()
        } else ctx.fillRect(x0 + cw * 0.27, y0 + fh * 0.17, cw * 0.46, fh * 0.57)
        ctx.fillStyle = 'rgba(250,246,234,0.85)'
        ctx.fillRect(x0 + cw * 0.49, y0 + fh * 0.17, cw * 0.02, fh * 0.57)
        ctx.fillRect(x0 + cw * 0.27, y0 + fh * 0.4, cw * 0.46, fh * 0.02)
        // подоконник
        ctx.fillStyle = 'rgba(40,30,20,0.4)'
        ctx.fillRect(x0 + cw * 0.2, y0 + fh * 0.78, cw * 0.6, 3)
      }
      ctx.fillStyle = 'rgba(255,250,236,0.25)'
      ctx.fillRect(0, y0 + fh * 0.92, w, 3)
    }
    speckle(ctx, w, h, rnd, 2500, 0.07)
  })
}

/** Фасад «Коммунара» (б. Елисеев): высокие арочные окна в два этажа, лепные гирлянды, рустованный простенок. */
function kommunarTex(): THREE.CanvasTexture {
  return canvasTex('tv-kommunar', 1024, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#cdbb98'
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 18, 0.14, 0.4)
    // карниз и аттик
    ctx.fillStyle = 'rgba(255,248,230,0.7)'
    ctx.fillRect(0, 0, w, 34)
    ctx.fillStyle = 'rgba(40,30,20,0.35)'
    ctx.fillRect(0, 34, w, 5)
    // верхний ряд окон (третий этаж)
    const cols = 5
    const cw = w / cols
    for (let c = 0; c < cols; c++) {
      const x0 = c * cw
      ctx.fillStyle = 'rgba(250,244,228,0.9)'
      ctx.fillRect(x0 + cw * 0.28, 56, cw * 0.44, 96)
      ctx.fillStyle = '#2e3438'
      ctx.fillRect(x0 + cw * 0.32, 62, cw * 0.36, 84)
      // гирлянды лепнины
      ctx.strokeStyle = 'rgba(255,248,230,0.8)'
      ctx.lineWidth = 5
      ctx.beginPath()
      ctx.arc(x0 + cw * 0.5, 160, cw * 0.24, 0.15 * Math.PI, 0.85 * Math.PI)
      ctx.stroke()
    }
    // большие арочные окна в два этажа: тёмное стекло, тёплые люстры внутри
    for (let c = 0; c < cols; c++) {
      const x0 = c * cw
      const ax = x0 + cw * 0.5
      ctx.fillStyle = 'rgba(250,244,228,0.95)'
      ctx.beginPath()
      ctx.moveTo(x0 + cw * 0.12, h - 10)
      ctx.lineTo(x0 + cw * 0.12, 270)
      ctx.arc(ax, 270, cw * 0.38, Math.PI, 0)
      ctx.lineTo(x0 + cw * 0.88, h - 10)
      ctx.fill()
      const g = ctx.createLinearGradient(0, 200, 0, h)
      g.addColorStop(0, '#3a3228')
      g.addColorStop(1, '#5a4630')
      ctx.fillStyle = g
      ctx.beginPath()
      ctx.moveTo(x0 + cw * 0.17, h - 10)
      ctx.lineTo(x0 + cw * 0.17, 272)
      ctx.arc(ax, 272, cw * 0.33, Math.PI, 0)
      ctx.lineTo(x0 + cw * 0.83, h - 10)
      ctx.fill()
      // люстры
      for (const ly of [300, 390]) {
        const rg = ctx.createRadialGradient(ax, ly, 2, ax, ly, 34)
        rg.addColorStop(0, 'rgba(255,230,160,0.95)')
        rg.addColorStop(1, 'rgba(255,200,120,0)')
        ctx.fillStyle = rg
        ctx.fillRect(ax - 40, ly - 40, 80, 80)
      }
      // переплёт
      ctx.strokeStyle = 'rgba(200,180,140,0.7)'
      ctx.lineWidth = 3
      ctx.beginPath()
      ctx.moveTo(ax, 210)
      ctx.lineTo(ax, h - 10)
      ctx.moveTo(x0 + cw * 0.17, 360)
      ctx.lineTo(x0 + cw * 0.83, 360)
      ctx.stroke()
    }
    speckle(ctx, w, h, rnd, 4000, 0.06)
  })
}

/** Афиша кино «Великий немой». */
function kinoTex(): THREE.CanvasTexture {
  return canvasTex('tv-kino', 256, 384, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#e6dcc0'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#1c1915'
    ctx.fillRect(0, 0, w, 64)
    fitText(ctx, 'КИНО', w / 2, 32, 40, w - 30, { color: '#efe2c0' })
    fitText(ctx, '«ВЕЛИКИЙ', w / 2, 100, 40, w - 26, { color: RED })
    fitText(ctx, 'НЕМОЙ»', w / 2, 144, 40, w - 26, { color: RED })
    // кадр фильмы: профиль в котелке
    ctx.fillStyle = '#3a342c'
    ctx.fillRect(40, 178, w - 80, 120)
    ctx.fillStyle = '#d8ccb0'
    ctx.beginPath()
    ctx.ellipse(w / 2, 252, 26, 32, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#141210'
    ctx.fillRect(w / 2 - 32, 214, 64, 8)
    ctx.fillRect(w / 2 - 20, 194, 40, 22)
    fitText(ctx, 'ежедневно 3 сеанса', w / 2, 324, 22, w - 30, { color: INK, font: SERIF, italic: true, weight: 400 })
    fitText(ctx, 'струнный оркестр', w / 2, 354, 22, w - 30, { color: INK, font: SERIF, italic: true, weight: 400 })
    stains(ctx, w, h, rnd, 6, 0.16, 0.3)
  })
}

/** Задник неба над крышами: «светленькое небо» майского вечера. */
function skyTex(): THREE.CanvasTexture {
  return canvasTex('tv-sky', 256, 256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h)
    g.addColorStop(0, '#b8c4c6')
    g.addColorStop(0.6, '#e6dcc4')
    g.addColorStop(1, '#f2dcb4')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
  })
}

// ───────────── материалы ─────────────

interface Mats {
  iron: THREE.Material
  bronze: THREE.Material
  granite: THREE.Material
  white: THREE.Material
  dark: THREE.Material
  glass: THREE.Material
  wood: THREE.Material
  woodD: THREE.Material
  roof: THREE.Material
  curb: THREE.Material
  lemon: THREE.MeshBasicMaterial
  leaf: THREE.Material
  trunk: THREE.Material
  rail: THREE.Material
}

function mats(k: Kit): Mats {
  return {
    iron: k.mat('#2a2826', { rough: 0.45, metal: 0.55 }),
    bronze: k.mat('#3a4436', { rough: 0.42, metal: 0.62 }),
    granite: k.tex(plaster('#7a6e66', { worn: 0.4, key: 'tv-granite' }), [1.5, 1.5], { rough: 0.6 }),
    white: k.mat('#ece6d6', { rough: 0.8 }),
    dark: k.mat('#221e1a', { rough: 1 }),
    glass: k.mat('#3a4246', { rough: 0.12, metal: 0.4 }),
    wood: k.mat('#6a4a30', { rough: 0.7 }),
    woodD: k.mat('#3e2c1e', { rough: 0.7 }),
    roof: k.tex(roofTin('#56604e'), [3, 3], { rough: 0.6, metal: 0.3 }),
    curb: k.mat('#9a9284', { rough: 0.9 }),
    lemon: k.glow('#ffe65a', 0.95),
    leaf: k.mat('#56663e', { rough: 1 }),
    trunk: k.mat('#3a2e24', { rough: 1 }),
    rail: k.mat('#8a867e', { rough: 0.3, metal: 0.85 }),
  }
}

// ───────────── общее: мостовая, тротуары, фонари ─────────────

/** Чугунный фонарь «лимонного света»: столб, кронштейн, фонарь-шар. Возвращает светящиеся части. */
function lampPost(k: Kit, M: Mats, x: number, z: number, parent: THREE.Object3D, h = 4.6): THREE.Object3D[] {
  const y0 = yAt(z)
  k.cyl(0.07, 0.12, h, M.iron, x, y0, z, { parent, seg: 8 })
  k.cyl(0.16, 0.18, 0.4, M.iron, x, y0, z, { parent, seg: 8 })
  k.box(0.7, 0.05, 0.05, M.iron, x, y0 + h - 0.12, z, { parent })
  const out: THREE.Object3D[] = []
  for (const s of [-1, 1]) {
    k.cyl(0.02, 0.02, 0.2, M.iron, x + s * 0.32, y0 + h - 0.32, z, { parent, seg: 5 })
    out.push(k.ball(0.17, M.lemon, x + s * 0.32, y0 + h - 0.42, z, { parent, cast: false, seg: 12 }))
  }
  return out
}

function streets(k: Kit, M: Mats): void {
  const g = k.group()
  const x0 = -20
  const x1 = 140
  const L = x1 - x0
  const mx = (x0 + x1) / 2
  // мостовая — торцы, тротуары — плиты, бордюры
  k.box(L, 0.06, NZ - SW, k.texN(torcyTex(), L / 1.6, (NZ - SW) / 1.6, { rough: 0.85 }), mx, -0.06, (SW + NZ) / 2, { parent: g, cast: false })
  const walk = k.texN(slabTex(), L / 2, (SW - FZ) / 2, { rough: 0.95 })
  k.box(L, WALK, SW - FZ + 0.4, walk, mx, 0, (FZ + SW) / 2 - 0.2, { parent: g, cast: false })
  k.box(L, WALK, 3.0, k.texN(slabTex(), L / 2, 1.5, { rough: 0.95 }), mx, 0, NZ + 1.5, { parent: g, cast: false })
  // за ближним тротуаром — мостовая до самого края кадра
  k.box(L, 0.06, 40, k.texN(setsTex(), L / 2, 20, { rough: 0.9 }), mx, -0.06, NZ + 3 + 20, { parent: g, cast: false })
  for (const z of [SW + 0.09, NZ - 0.09]) k.box(L, WALK + 0.03, 0.18, M.curb, mx, -0.03, z, { parent: g })
  // трамвайные рельсы
  for (const z of TRACKS) for (const dz of [-0.76, 0.76]) k.box(L, 0.025, 0.07, M.rail, mx, 0.0, z + dz * 0.5, { parent: g, cast: false })
  // провода над путями
  for (const z of TRACKS) k.box(L, 0.012, 0.012, M.iron, mx, 6.0, z, { parent: g, cast: false })
  // задник неба
  k.plane(260, 70, k.glow('#ffffff', 1, skyTex()), 60, 30, -60, { parent: g })
  k.bake(g)
}

// ───────────── A. Страстная площадь и памятник Пушкину ─────────────

/**
 * Памятник Пушкину (Опекушин): гранитные ступени, пьедестал с карнизом и надписью, бронзовая фигура в крылатке —
 * голова чуть склонена, правая рука заложена за борт сюртука, левая с шляпой — за спиной, левая нога выставлена.
 */
function pushkin(k: Kit, M: Mats): THREE.Object3D[] {
  const g = k.group(PUSH.x, WALK, PUSH.z)
  // площадка и ступени
  k.cyl(4.2, 4.3, 0.12, M.granite, 0, 0, 0, { parent: g, seg: 32 })
  for (let i = 0; i < 3; i++) k.box(4.4 - i * 0.6, 0.3, 4.4 - i * 0.6, M.granite, 0, 0.12 + i * 0.3, 0, { parent: g })
  // пьедестал: цоколь, тело с лёгким сужением, карниз
  const py = 1.02
  k.box(2.4, 0.4, 2.4, M.granite, 0, py, 0, { parent: g })
  k.extrude(
    [
      [-0.95, 0],
      [0.95, 0],
      [0.88, 3.6],
      [-0.88, 3.6],
    ],
    1.86,
    M.granite,
    0,
    py + 0.4,
    0.93,
    { parent: g },
  )
  k.box(2.3, 0.36, 2.3, M.granite, 0, py + 4.0, 0, { parent: g })
  k.box(2.0, 0.2, 2.0, M.granite, 0, py + 4.36, 0, { parent: g })
  const plate = canvasTex('tv-push-plate', 256, 128, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h)
    fitText(ctx, 'ПУШКИНУ', w / 2, 46, 54, w - 20, { color: '#c9a24a', font: SERIF, ls: 0.1 })
    fitText(ctx, '1880', w / 2, 100, 34, w - 60, { color: '#c9a24a', font: SERIF })
  })
  k.plane(1.4, 0.7, k.mat('#ffffff', { map: plate, transparent: true, rough: 0.4, metal: 0.5 }), 0, py + 2.9, 0.945 + 0.02, { parent: g })
  // бронзовая фигура (≈ 3,8 м)
  const f = k.group(0, py + 4.56, 0, { parent: g })
  f.scale.setScalar(1.18)
  const B = M.bronze
  // ноги в панталонах; левая выставлена
  k.cyl(0.17, 0.2, 1.7, B, -0.2, 0, 0.12, { parent: f, seg: 10 })
  k.cyl(0.17, 0.2, 1.7, B, 0.22, 0, -0.1, { parent: f, seg: 10 })
  k.box(0.26, 0.12, 0.44, B, -0.2, 0, 0.24, { parent: f })
  k.box(0.26, 0.12, 0.44, B, 0.22, 0, 0.02, { parent: f })
  // крылатка: колокол от плеч до колен и пелерина
  k.lathe(
    [
      [0.001, 3.05],
      [0.34, 3.0],
      [0.56, 2.7],
      [0.62, 2.2],
      [0.7, 1.5],
      [0.78, 0.9],
      [0.74, 0.86],
    ],
    k.mat('#36402f', { rough: 0.45, metal: 0.6, side: THREE.DoubleSide }),
    0,
    0,
    -0.05,
    { parent: f },
  )
  k.lathe(
    [
      [0.001, 3.12],
      [0.4, 3.06],
      [0.74, 2.74],
      [0.84, 2.36],
      [0.8, 2.32],
    ],
    B,
    0,
    0,
    -0.04,
    { parent: f },
  )
  // сюртук спереди, правая рука за бортом
  k.box(0.5, 1.2, 0.2, B, 0, 1.75, 0.5, { parent: f })
  const arm = k.cyl(0.11, 0.12, 0.6, B, -0.32, 2.5, 0.5, { parent: f, seg: 8 })
  arm.rotation.z = 1.1
  arm.rotation.x = -0.4
  k.ball(0.1, B, -0.02, 2.4, 0.6, { parent: f, seg: 8 })
  // шея, голова, кудри, бакенбарды — голова чуть склонена
  const head = k.group(0, 3.15, 0.08, { parent: f })
  head.rotation.x = 0.28
  k.cyl(0.1, 0.12, 0.2, B, 0, 0, 0, { parent: head, seg: 8 })
  k.ball(0.22, B, 0, 0.32, 0.02, { parent: head, seg: 14, scale: [0.92, 1.08, 1] })
  for (let i = 0; i < 9; i++) {
    const a = i * 0.7
    k.ball(0.075, B, Math.cos(a) * 0.17, 0.46 + Math.sin(i * 1.3) * 0.04, -0.04 + Math.sin(a) * 0.15, { parent: head, seg: 7 })
  }
  for (const s of [-1, 1]) k.ball(0.07, B, s * 0.17, 0.22, 0.08, { parent: head, seg: 7, scale: [0.6, 1.4, 1] })
  // за спиной — шляпа в левой руке
  k.cyl(0.13, 0.13, 0.32, B, 0.3, 1.9, -0.72, { parent: f, seg: 12, rx: 70 })
  k.bake(g)
  // четыре фонаря на тумбах и цепи между тумбами
  const glow: THREE.Object3D[] = []
  const lamps = k.group()
  for (const [sx, sz] of [
    [-1, -1],
    [1, -1],
    [-1, 1],
    [1, 1],
  ]) {
    const x = PUSH.x + sx * 3.2
    const z = PUSH.z + sz * 3.2
    k.cyl(0.09, 0.14, 4.3, M.iron, x, WALK, z, { parent: lamps, seg: 8 })
    k.cyl(0.22, 0.26, 0.5, M.iron, x, WALK, z, { parent: lamps, seg: 8 })
    // четырёхрожковый фонарь
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2 + Math.PI / 4
      k.box(0.5, 0.04, 0.04, M.iron, x + Math.cos(a) * 0.22, WALK + 4.1, z + Math.sin(a) * 0.22, { parent: lamps, ry: -a / D2R })
      glow.push(k.ball(0.14, M.lemon, x + Math.cos(a) * 0.42, WALK + 3.96, z + Math.sin(a) * 0.42, { parent: lamps, cast: false, seg: 10 }))
    }
    glow.push(k.ball(0.18, M.lemon, x, WALK + 4.46, z, { parent: lamps, cast: false, seg: 10 }))
  }
  // низкие тумбы и цепи ограды
  const ring: [number, number][] = []
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2
    ring.push([PUSH.x + Math.cos(a) * 3.9, PUSH.z + Math.sin(a) * 3.9])
  }
  ring.forEach(([x, z], i) => {
    k.cyl(0.1, 0.13, 0.62, M.granite, x, WALK, z, { parent: lamps, seg: 8 })
    const [nx, nz] = ring[(i + 1) % ring.length]
    const pts: V3[] = []
    for (let j = 0; j <= 6; j++) {
      const t = j / 6
      pts.push([x + (nx - x) * t, WALK + 0.55 - Math.sin(t * Math.PI) * 0.16, z + (nz - z) * t])
    }
    k.tube(pts, 0.012, M.iron, { parent: lamps, cast: false, seg: 10 })
  })
  k.bake(lamps)
  return glow
}

function squareA(k: Kit, M: Mats): THREE.Object3D[] {
  const g = k.group()
  // площадь — брусчатка (поверх тротуара)
  k.box(34, 0.02, 9.0, k.texN(setsTex(), 17, 4.5, { rough: 0.9 }), XA, WALK, FZ + 4.4, { parent: g, cast: false })
  // начало Тверского бульвара: липы рядами, скамьи
  for (const sx of [-1, 1])
    for (let i = 0; i < 4; i++) {
      const x = XA + sx * 6.2
      const z = FZ - 1.5 - i * 4.2
      k.cyl(0.16, 0.24, 3.0, M.trunk, x, WALK, z, { parent: g, seg: 7 })
      k.ball(2.0, M.leaf, x, WALK + 4.2, z, { parent: g, seg: 9, scale: [1, 0.86, 1] })
      k.ball(1.3, M.leaf, x + 0.6, WALK + 5.3, z + 0.3, { parent: g, seg: 7 })
    }
  for (const sx of [-1, 1]) {
    const x = XA + sx * 4.6
    k.box(1.8, 0.06, 0.4, M.wood, x, WALK + 0.42, FZ - 0.6, { parent: g })
    k.box(1.8, 0.4, 0.05, M.wood, x, WALK + 0.48, FZ - 0.8, { parent: g })
    for (const s of [-1, 1]) k.box(0.06, 0.42, 0.4, M.iron, x + s * 0.8, WALK, FZ - 0.6, { parent: g })
  }
  // дома площади по сторонам бульвара
  const facL = k.texN(facadeTex('sqL', '#d8c8a6', 4, 6, { shop: true }), 1, 1, { rough: 0.95 })
  const facR = k.texN(facadeTex('sqR', '#c8b896', 3, 5, { shop: true, arch: true }), 1, 1, { rough: 0.95 })
  k.box(18, 15, 8, k.mat('#c8b896', { rough: 0.95 }), XA - 18, WALK, FZ - 4, { parent: g })
  k.plane(18, 15, facL, XA - 18, WALK + 7.5, FZ + 0.01, { parent: g })
  k.box(16, 12, 8, k.mat('#c0b090', { rough: 0.95 }), XA + 17.5, WALK, FZ - 4, { parent: g })
  k.plane(16, 12, facR, XA + 17.5, WALK + 6, FZ + 0.01, { parent: g })
  for (const [x, w, h] of [
    [XA - 18, 18.4, 15],
    [XA + 17.5, 16.4, 12],
  ] as const) {
    const r = k.box(w, 0.2, 8.4, M.roof, x, WALK + h, FZ - 4, { parent: g })
    r.rotation.x = 0.08
  }
  // за бульваром — колокольня Страстного монастыря
  const bell = k.group(XA - 2, WALK, FZ - 26, { parent: g })
  const wallM = k.mat('#e6dccb', { rough: 0.9 })
  k.box(5, 9, 5, wallM, 0, 0, 0, { parent: bell })
  k.box(4, 5, 4, wallM, 0, 9, 0, { parent: bell })
  k.box(3, 3.5, 3, wallM, 0, 14, 0, { parent: bell })
  k.cyl(0.9, 1.3, 2.4, k.mat('#3a4a3a', { rough: 0.4, metal: 0.4 }), 0, 17.5, 0, { parent: bell, seg: 12 })
  k.ball(0.9, k.mat('#c9a24a', { rough: 0.3, metal: 0.8 }), 0, 20.3, 0, { parent: bell, seg: 12, scale: [1, 1.3, 1] })
  k.box(34, 4.5, 0.8, wallM, XA - 2, WALK, FZ - 24, { parent: g })
  k.bake(g)
  const glow = pushkin(k, M)
  glow.push(...lampPost(k, M, XA + 13, SW - 0.6, k.root), ...lampPost(k, M, XA - 13, SW - 0.6, k.root))
  return glow
}

// ───────────── B. Тверская: МСПО и «Коммунар» ─────────────

interface PartB {
  glow: THREE.Object3D[]
  sema: { arm: THREE.Group; red: THREE.Mesh; green: THREE.Mesh }
}

function streetB(k: Kit, M: Mats): PartB {
  const g = k.group()
  // «храм МСПО» — б. Филиппов: четыре этажа, зеркальные витрины, вывески
  const mw = MSPO.x1 - MSPO.x0
  const mx = (MSPO.x0 + MSPO.x1) / 2
  k.box(mw, MSPO.h, 10, k.mat('#d6c6a2', { rough: 0.95 }), mx, WALK, FZ - 5, { parent: g })
  k.plane(mw, MSPO.h - 0.4, k.texN(facadeTex('mspo', '#dccca8', 5, 6, { shop: true }), 1, 1, { rough: 0.95 }), mx, WALK + (MSPO.h - 0.4) / 2, FZ + 0.012, { parent: g })
  k.box(mw + 0.6, 0.5, 0.7, M.white, mx, WALK + MSPO.h - 0.4, FZ + 0.15, { parent: g })
  // витрины первого этажа — объёмные: стекло, рамы, полки с хлебом
  for (let i = 0; i < 4; i++) {
    const x = MSPO.x0 + 1.6 + i * 2.95
    k.box(2.3, 2.4, 0.06, M.glass, x, WALK + 0.6, FZ + 0.05, { parent: g, cast: false })
    k.box(2.5, 0.1, 0.12, M.woodD, x, WALK + 3.0, FZ + 0.08, { parent: g })
    k.box(2.5, 0.6, 0.12, M.woodD, x, WALK, FZ + 0.08, { parent: g })
    for (let j = 0; j < 5; j++) k.ball(0.14, k.mat(j % 2 ? '#b8823a' : '#9a6a30', { rough: 0.8 }), x - 0.8 + j * 0.4, WALK + 0.82, FZ - 0.12, { parent: g, seg: 8, scale: [1.6, 0.8, 1] })
  }
  k.box(1.4, 2.8, 0.08, M.woodD, MSPO.x1 - 0.9, WALK, FZ + 0.05, { parent: g })
  // «Коммунар» — б. Елисеев
  const kw = KOMM.x1 - KOMM.x0
  const kx = (KOMM.x0 + KOMM.x1) / 2
  k.box(kw, KOMM.h, 10, k.mat('#cdbb98', { rough: 0.95 }), kx, WALK, FZ - 5, { parent: g })
  k.plane(kw, KOMM.h - 0.6, k.texN(kommunarTex(), 1, 1, { rough: 0.9 }), kx, WALK + (KOMM.h - 0.6) / 2, FZ + 0.012, { parent: g })
  k.box(kw + 0.6, 0.6, 0.8, M.white, kx, WALK + KOMM.h - 0.6, FZ + 0.2, { parent: g })
  for (let i = 0; i <= 5; i++) k.box(0.36, KOMM.h - 1.2, 0.2, M.white, KOMM.x0 + i * (kw / 5), WALK, FZ + 0.08, { parent: g })
  // переулок между ними: в глубине — дома
  k.box(LANE_B.x1 - LANE_B.x0, WALK, 16, k.texN(slabTex(), 2, 8, { rough: 0.95 }), (LANE_B.x0 + LANE_B.x1) / 2, 0, FZ - 8, { parent: g, cast: false })
  k.box(8, 10, 4, k.mat('#c0ae8a', { rough: 0.95 }), (LANE_B.x0 + LANE_B.x1) / 2, WALK, FZ - 18, { parent: g })
  // соседи: дом левее МСПО, дом правее «Коммунара»
  for (const [x0, x1, h, base, key] of [
    [XB - 32, MSPO.x0, 12, '#c4b08a', 'bl'],
    [KOMM.x1, XB + 34, 14, '#d0c0a0', 'br'],
  ] as const) {
    const w = x1 - x0
    const x = (x0 + x1) / 2
    k.box(w, h, 10, k.mat(base, { rough: 0.95 }), x, WALK, FZ - 5, { parent: g })
    k.plane(w, h - 0.3, k.texN(facadeTex(key, base, 4, Math.round(w / 2.6), { shop: true }), 1, 1, { rough: 0.95 }), x, WALK + (h - 0.3) / 2, FZ + 0.012, { parent: g })
    k.box(w + 0.4, 0.3, 0.6, M.white, x, WALK + h - 0.3, FZ + 0.15, { parent: g })
  }
  k.bake(g)
  // вывески (поверх, с зазором)
  const sg = k.group()
  const mspoSign = signTex('tv-mspo', 10, 1.1, [{ text: 'МСПО · ХЛЕБ · БУЛКИ · КОНДИТЕРСКАЯ', size: 0.55, ls: 0.06 }], { bg: '#2a3a2e', fg: '#efe2c0', border: '#c9a24a', worn: 0.3 })
  k.plane(mw - 1.0, 1.0, k.mat('#ffffff', { map: mspoSign, rough: 0.7 }), mx, WALK + 3.6, FZ + 0.06, { parent: sg })
  const mspoRed = signTex('tv-mspo-red', 4.4, 0.9, [{ text: 'МСПО', size: 0.62, ls: 0.3 }], { bg: '#b02a1c', fg: '#f2e6c8', worn: 0.2 })
  k.plane(4.4, 0.9, k.mat('#ffffff', { map: mspoRed, rough: 0.8 }), mx, WALK + MSPO.h - 1.4, FZ + 0.08, { parent: sg })
  const kommSign = signTex('tv-komm', 12, 1.1, [{ text: 'КООПЕРАТИВ «КОММУНАР»', size: 0.62, ls: 0.1 }], { bg: '#1c1915', fg: '#e8c860', border: '#c9a24a', worn: 0.2 })
  k.plane(kw - 2.0, 1.0, k.mat('#ffffff', { map: kommSign, rough: 0.6 }), kx, WALK + KOMM.h - 1.7, FZ + 0.32, { parent: sg })
  const plateL = signTex('tv-laneplate', 1.4, 0.4, [{ text: 'Козицкий пер.', size: 0.2, ls: 0.04 }], { bg: '#1f3048', fg: '#f3eee2', border: '#efe9dc' })
  k.plane(1.0, 0.3, k.mat('#ffffff', { map: plateL, rough: 0.4 }), LANE_B.x1 + 0.05, WALK + 3.2, FZ + 0.03, { parent: sg })
  // фонари вдоль тротуара
  const glow: THREE.Object3D[] = []
  for (const x of [XB - 22, XB - 8, XB + 8, XB + 22]) glow.push(...lampPost(k, M, x, SW - 0.6, sg))
  // семафор: тумба-постамент милиционера, столб с фонарём сигналов и поворотным крылом
  const sm = k.group(SEMA.x, 0, SEMA.z)
  k.cyl(0.6, 0.66, 0.22, k.mat('#d8d2c2', { rough: 0.8 }), 0, 0, 0, { parent: sm, seg: 18 })
  k.cyl(0.62, 0.62, 0.05, k.mat('#2a2826', { rough: 0.8 }), 0, 0.22, 0, { parent: sm, seg: 18 })
  k.cyl(0.05, 0.07, 2.8, k.mat('#ece6d6', { rough: 0.6 }), 0.42, 0.22, 0, { parent: sm, seg: 8 })
  const box = k.group(0.42, 2.95, 0, { parent: sm })
  k.box(0.34, 0.62, 0.34, k.mat('#1c1a18', { rough: 0.5, metal: 0.3 }), 0, 0, 0, { parent: box })
  const red = k.cyl(0.09, 0.09, 0.04, k.glow('#ff4a30', 0.95), 0, 0.44, 0.17, { parent: box, rx: 90, cast: false })
  const green = k.cyl(0.09, 0.09, 0.04, k.glow('#9aff9a', 0.95), 0, 0.18, 0.17, { parent: box, rx: 90, cast: false })
  const arm = k.group(0.42, 2.6, 0, { parent: sm })
  k.box(0.9, 0.12, 0.03, k.mat(RED, { rough: 0.7 }), 0.45, 0, 0.0, { parent: arm })
  k.box(0.3, 0.12, 0.031, k.mat('#ece6d6', { rough: 0.7 }), 0.55, 0, 0.0, { parent: arm })
  return { glow, sema: { arm, red, green } }
}

// ───────────── C. Обжорочки, пивная, кино, остановка ─────────────

interface PartC {
  smoke: THREE.Sprite[]
  horn: THREE.Group
  rings: THREE.Sprite[]
  glow: THREE.Object3D[]
  tram: THREE.Group
}

function streetC(k: Kit, M: Mats): PartC {
  const g = k.group()
  // высокий дом позади низких лавчонок
  const back = { x0: XC - 16, x1: XC + 26, h: 10.5 }
  k.box(back.x1 - back.x0, back.h, 8, k.mat('#c8b494', { rough: 0.95 }), (back.x0 + back.x1) / 2, WALK, FZ - 6.5, { parent: g })
  k.plane(back.x1 - back.x0, back.h, k.texN(facadeTex('cback', '#c4b090', 3, 14), 1, 1, { rough: 0.95 }), (back.x0 + back.x1) / 2, WALK + back.h / 2, FZ - 2.49, { parent: g })
  // три обжорочки: низкие лавки с открытым прилавком
  const shopW = 3.4
  const fr = k.mat('#6a5240', { rough: 0.85 })
  for (let i = 0; i < 3; i++) {
    const x = XC - 12 + i * (shopW + 0.3)
    k.box(shopW, 3.0, 2.5, k.mat('#a89272', { rough: 0.95 }), x, WALK, FZ - 1.25, { parent: g })
    k.box(shopW - 0.6, 1.4, 0.1, k.mat('#5a4430', { rough: 1, emissive: '#3a2410' }), x, WALK + 1.0, FZ - 0.6, { parent: g, cast: false })
    for (let j = 0; j < 3; j++) k.box(shopW - 0.8, 0.04, 0.3, M.woodD, x, WALK + 1.3 + j * 0.4, FZ - 0.45, { parent: g })
    k.box(shopW, 0.9, 0.2, fr, x, WALK, FZ + 0.1, { parent: g })
    const aw = k.box(shopW + 0.2, 0.05, 1.0, k.mat(i % 2 ? '#a8402a' : '#d8c8a0', { rough: 0.9 }), x, WALK + 2.75, FZ + 0.5, { parent: g })
    aw.rotation.x = 0.3
  }
  // пивная и ресторанчик
  const pivX = XC - 0.4
  k.box(4.4, 3.4, 2.6, k.mat('#8a7a62', { rough: 0.95 }), pivX, WALK, FZ - 1.3, { parent: g })
  k.box(1.2, 2.3, 0.08, k.mat('#3a2a1e', { rough: 0.7 }), pivX - 1.0, WALK, FZ + 0.01, { parent: g })
  k.box(1.6, 1.4, 0.06, M.glass, pivX + 0.9, WALK + 0.9, FZ + 0.01, { parent: g, cast: false })
  const resX = XC + 4.6
  k.box(5.0, 3.6, 2.6, k.mat('#b4a284', { rough: 0.95 }), resX, WALK, FZ - 1.3, { parent: g })
  k.box(1.2, 2.4, 0.08, k.mat('#3a2a1e', { rough: 0.7 }), resX - 1.4, WALK, FZ + 0.01, { parent: g })
  for (const dx of [0.3, 1.7]) k.box(1.1, 1.6, 0.06, M.glass, resX + dx, WALK + 0.9, FZ + 0.01, { parent: g, cast: false })
  // кино «Великий немой»: портал с козырьком, двери, афиши
  const kinoX = XC + 12.5
  k.box(9, 6.5, 3, k.mat('#d8ccb0', { rough: 0.9 }), kinoX, WALK, FZ - 1.5, { parent: g })
  for (const dx of [-1.2, 0, 1.2]) k.box(1.0, 2.6, 0.08, k.mat('#2a1e16', { rough: 0.6 }), kinoX + dx, WALK, FZ + 0.01, { parent: g })
  const mq = k.box(7.0, 0.12, 1.4, k.mat('#2a2826', { rough: 0.5, metal: 0.4 }), kinoX, WALK + 3.0, FZ + 0.7, { parent: g })
  void mq
  for (const s of [-1, 1]) rod(k, [kinoX + s * 3.3, WALK + 3.06, FZ + 1.35], [kinoX + s * 3.3, WALK + 4.4, FZ + 0.05], 0.02, M.iron, g, 4)
  k.bake(g)
  // вывески и афиши
  const sg = k.group()
  const sh = signTex('tv-shash', 11, 0.7, [{ text: 'ШАШЛЫКИ · КАРСКИЕ · КАВКАЗСКИЕ · ФИЛЕЙНЫЕ', size: 0.4, ls: 0.06 }], { bg: '#e6dcc0', fg: RED, border: '#3a2e22', worn: 0.4 })
  k.plane(10.6, 0.62, k.mat('#ffffff', { map: sh, rough: 0.8 }), XC - 8.2, WALK + 3.3, FZ + 0.3, { parent: sg })
  const piv = signTex('tv-pivo', 4.2, 0.8, [{ text: 'ПИВНАЯ', size: 0.5, ls: 0.2 }], { bg: '#2a3a2e', fg: '#efe2c0', border: '#c9a24a', worn: 0.4 })
  k.plane(4.0, 0.76, k.mat('#ffffff', { map: piv, rough: 0.8 }), pivX, WALK + 2.75, FZ + 0.03, { parent: sg })
  const res = signTex('tv-rest', 4.8, 0.8, [{ text: 'РЕСТОРАН · ОБЕДЫ', size: 0.42, ls: 0.12 }], { bg: '#4a1e1a', fg: '#e8c860', worn: 0.3 })
  k.plane(4.6, 0.76, k.mat('#ffffff', { map: res, rough: 0.8 }), resX, WALK + 2.85, FZ + 0.03, { parent: sg })
  const kin = signTex('tv-kino-sign', 8.6, 1.2, [{ text: 'КИНО «ВЕЛИКИЙ НЕМОЙ»', size: 0.66, ls: 0.12 }], { bg: '#1c1915', fg: '#f2e6c8', border: RED, worn: 0.15 })
  k.plane(8.4, 1.16, k.mat('#ffffff', { map: kin, rough: 0.7, emissive: '#3a2a14' }), kinoX, WALK + 4.9, FZ + 0.03, { parent: sg })
  const af = kinoTex()
  for (const dx of [-3.4, 3.4]) {
    k.box(1.32, 1.98, 0.04, M.woodD, kinoX + dx, WALK + 0.6, FZ + 0.03, { parent: sg })
    k.plane(1.2, 1.8, k.mat('#ffffff', { map: af, rough: 0.85 }), kinoX + dx, WALK + 1.5, FZ + 0.06, { parent: sg })
  }
  // лампочки на козырьке кино
  const glow: THREE.Object3D[] = []
  for (let i = 0; i < 12; i++) glow.push(k.ball(0.05, k.glow('#ffe8a0', 0.95), kinoX - 3.3 + i * 0.6, WALK + 2.98, FZ + 1.38, { parent: sg, cast: false, seg: 6 }))
  for (const x of [XC - 20, XC - 4, XC + 20]) glow.push(...lampPost(k, M, x, SW - 0.6, sg))
  // мангалы на тротуаре: железный ящик на ножках, угли, шампуры
  const smoke: THREE.Sprite[] = []
  for (let i = 0; i < 3; i++) {
    const x = XC - 12 + i * (shopW + 0.3)
    const mg = k.group(x + 0.4, WALK, FZ + 1.3, { parent: sg })
    k.box(1.1, 0.24, 0.36, M.iron, 0, 0.72, 0, { parent: mg })
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) k.cyl(0.015, 0.015, 0.72, M.iron, sx * 0.48, 0, sz * 0.14, { parent: mg, seg: 4 })
    k.box(1.0, 0.04, 0.3, k.glow('#ff7a30', 0.9), 0, 0.92, 0, { parent: mg, cast: false })
    for (let j = 0; j < 5; j++) {
      rod(k, [-0.4 + j * 0.2, 1.0, -0.3], [-0.4 + j * 0.2, 1.0, 0.3], 0.006, M.iron, mg, 3)
      for (let m = 0; m < 4; m++) k.box(0.06, 0.05, 0.06, k.mat('#6a3a22', { rough: 0.7 }), -0.4 + j * 0.2, 1.0, -0.15 + m * 0.1, { parent: mg, cast: false })
    }
    for (let j = 0; j < SMOKE_N; j++) {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDisc('#4e4a44', 'tv-smoke'), transparent: true, opacity: 0.4, depthWrite: false }))
      s.position.set(x + 0.4, WALK + 1.2, FZ + 1.3)
      k.root.add(s)
      smoke.push(s)
    }
  }
  // остановка трамвая: столб с табличкой и рупор громкоговорителя
  const st = k.group(STOP.x, WALK, STOP.z, { parent: sg })
  k.cyl(0.06, 0.09, 4.6, M.iron, 0, 0, 0, { parent: st, seg: 8 })
  const stopT = signTex('tv-stop', 1.0, 0.6, [{ text: 'ОСТАНОВКА', size: 0.18, ls: 0.06 }, { text: 'ТРАМВАЯ', size: 0.18, ls: 0.06 }], { bg: '#ece6d6', fg: INK, border: RED })
  k.plane(0.7, 0.42, k.mat('#ffffff', { map: stopT, rough: 0.6 }), 0, 2.6, 0.08, { parent: st })
  k.plane(0.7, 0.42, k.mat('#ffffff', { map: stopT, rough: 0.6 }), 0, 2.6, -0.08, { parent: st, ry: 180 })
  const horn = k.group(0, 4.1, 0.1, { parent: st })
  const hornM = k.mat('#3a3a36', { rough: 0.4, metal: 0.5 })
  const cone = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.05, 0.7, 16, 1, true), new THREE.MeshStandardMaterial({ color: '#3a3a36', roughness: 0.4, metalness: 0.5, side: THREE.DoubleSide }))
  cone.rotation.x = Math.PI / 2
  cone.position.set(0, 0, 0.35)
  cone.castShadow = true
  horn.add(cone)
  k.cyl(0.08, 0.08, 0.2, hornM, 0, 0, -0.05, { parent: horn, rx: 90, seg: 10 })
  horn.rotation.y = 0.95
  horn.rotation.x = 0.12
  const rings: THREE.Sprite[] = []
  for (let i = 0; i < 4; i++) {
    const r = new THREE.Sprite(new THREE.SpriteMaterial({ map: ringTex(), transparent: true, opacity: 0, depthWrite: false }))
    r.position.set(STOP.x + 0.3, WALK + 4.1, STOP.z + 0.9)
    k.root.add(r)
    rings.push(r)
  }
  // трамвай у остановки — простой вагон (виден по флагу)
  const tram = k.group(STOP.x + 4, 0, TRACKS[0])
  const tg = k.group(0, 0, 0, { parent: tram })
  const tb = k.mat('#c8a040', { rough: 0.5 })
  k.box(9.4, 2.3, 2.2, tb, 0, 0.75, 0, { parent: tg })
  k.box(9.6, 0.2, 2.3, k.mat('#5a4a36', { rough: 0.6 }), 0, 3.05, 0, { parent: tg })
  k.box(9.2, 0.6, 2.24, k.mat(RED, { rough: 0.6 }), 0, 0.75, 0, { parent: tg })
  for (let i = 0; i < 7; i++) k.box(0.9, 0.9, 2.26, M.glass, -3.6 + i * 1.2, 1.8, 0, { parent: tg, cast: false })
  rod(k, [0, 3.25, 0], [2.4, 5.9, 0], 0.03, M.iron, tg, 4)
  k.bake(tg)
  tram.visible = false
  return { smoke, horn, rings, glow, tram }
}

function ringTex(): THREE.CanvasTexture {
  return canvasTex('tv-ring', 128, 128, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h)
    ctx.strokeStyle = 'rgba(255,250,236,0.9)'
    ctx.lineWidth = 6
    ctx.beginPath()
    ctx.arc(w / 2, h / 2, w * 0.4, -0.9, 0.9)
    ctx.stroke()
  })
}

// ───────────── D. переулок: дворик, чай за круглым столом ─────────────

function laneD(k: Kit, M: Mats): void {
  const g = k.group()
  // домик в глубине двора, забор с калиткой, палисадник
  k.box(10, 4.2, 5, k.mat('#c8b48c', { rough: 0.95 }), XD + 0.5, WALK, FZ - 3.5, { parent: g })
  k.plane(10, 4.2, k.texN(facadeTex('dvor', '#cdb890', 1, 4), 1, 1, { rough: 0.95 }), XD + 0.5, WALK + 2.1, FZ - 0.99, { parent: g })
  const rf = k.box(10.6, 0.12, 5.6, M.roof, XD + 0.5, WALK + 4.2, FZ - 3.5, { parent: g })
  rf.rotation.x = 0.16
  const fenceM = k.mat('#7a6448', { rough: 0.95 })
  for (let x = XD - 8; x <= XD + 9; x += 0.2) {
    if (x > XD - 2.6 && x < XD - 1.4) continue
    k.box(0.09, 1.0, 0.03, fenceM, x, WALK, SW - 0.9, { parent: g })
  }
  for (const y of [0.3, 0.8]) k.box(17, 0.07, 0.05, fenceM, XD + 0.5, WALK + y, SW - 0.94, { parent: g })
  // липа над столом и сирень
  k.cyl(0.22, 0.32, 3.6, M.trunk, XD + 3.0, WALK, FZ + 1.4, { parent: g, seg: 7 })
  k.ball(2.4, M.leaf, XD + 3.0, WALK + 5.0, FZ + 1.4, { parent: g, seg: 9, scale: [1.1, 0.85, 1] })
  k.ball(1.6, M.leaf, XD + 1.8, WALK + 5.6, FZ + 1.0, { parent: g, seg: 7 })
  for (let i = 0; i < 6; i++) {
    const x = XD - 5.5 + (i % 3) * 0.7
    const z = SW - 1.8 - Math.floor(i / 3) * 0.8
    k.ball(0.55, k.mat('#5a6a40', { rough: 1 }), x, WALK + 0.9, z, { parent: g, seg: 8 })
    k.ball(0.22, k.mat('#9a7ab0', { rough: 0.9 }), x + 0.2, WALK + 1.3, z + 0.3, { parent: g, seg: 7 })
  }
  // круглый стол со скатертью, самовар, чашки, венские стулья
  const t = k.group(TABLE.x, WALK, TABLE.z, { parent: g })
  k.cyl(0.05, 0.08, 0.72, M.woodD, 0, 0, 0, { parent: t, seg: 8 })
  k.cyl(0.6, 0.6, 0.04, M.woodD, 0, 0.72, 0, { parent: t, seg: 24 })
  k.cyl(0.66, 0.72, 0.18, k.mat('#ece6d8', { rough: 0.9, side: THREE.DoubleSide }), 0, 0.6, 0, { parent: t, seg: 24 })
  const brass = k.mat('#c9a24a', { rough: 0.3, metal: 0.85 })
  k.lathe(
    [
      [0.001, 0],
      [0.09, 0],
      [0.07, 0.06],
      [0.14, 0.12],
      [0.16, 0.3],
      [0.12, 0.42],
      [0.05, 0.46],
      [0.05, 0.56],
      [0.001, 0.58],
    ],
    brass,
    0.1,
    0.78,
    -0.1,
    { parent: t },
  )
  k.box(0.14, 0.02, 0.02, brass, 0.2, 0.92, -0.02, { parent: t })
  for (const [x, z] of [
    [-0.35, 0.25],
    [0.35, 0.28],
    [-0.2, -0.38],
  ])
    k.cyl(0.04, 0.035, 0.06, k.mat('#f2eee4', { rough: 0.4 }), x, 0.78, z, { parent: t, seg: 10 })
  k.bake(g)
  lampPost(k, M, XD - 10, SW - 0.6, k.root)
}

// ───────────── люди ─────────────

type Spot = { x: number; z: number; turn: number; pose?: Pose; from?: P2 }
const STAND: Pose = { sit: false, lean: 0, twist: 0, bow: 0, head: [0, 0, 0], armL: ARMS.down, armR: ARMS.down }
const at = (x: number, z: number, turn: number, pose: Pose = {}, from?: P2): Spot => ({ x, z, turn, pose, from })

/** Концессионеры: Остап впереди, Ипполит Матвеевич — на шаг позади, справа. */
const PAIR: Record<string, { ostap: Spot; ipp: Spot }> = {
  sq: { ostap: at(XA - 3.2, -0.8, 90, { armL: ARMS.back, armR: ARMS.back }, [XA - 12, 0.4]), ipp: at(XA - 4.4, -0.2, 90, {}, [XA - 13.2, 1.0]) },
  pushkin: { ostap: at(XA + 4.6, -1.2, -50, { armL: ARMS.back, armR: [40, -10, 70, -30], head: [0, -10, 0] }, [XA - 3.2, -0.8]), ipp: at(XA + 3.7, -0.4, -40, { head: [0, -14, 0] }, [XA - 4.4, -0.2]) },
  tver: { ostap: at(XB + 9.0, SW - 1.2, 90, { armL: ARMS.back, armR: ARMS.back }, [XB - 6, SW - 1.2]), ipp: at(XB + 7.8, SW - 0.8, 90, {}, [XB - 7.4, SW - 0.8]) },
  eat: { ostap: at(XC - 6.5, SW - 1.0, 90, { armL: ARMS.back, armR: [30, -10, 60, -20], head: [-30, 0, 0] }, [XC - 18, SW - 1.0]), ipp: at(XC - 8.6, SW - 1.6, 140, { bow: 6, head: [0, 10, 0], armR: [40, -6, 50, -20] }, [XC - 19, SW - 0.6]) },
  kino: { ostap: at(XC + 9.2, SW - 1.0, 90, { armL: ARMS.back, armR: ARMS.back }, [XC - 2, SW - 1.0]), ipp: at(XC + 8.0, SW - 0.7, 70, { head: [0, -6, 0] }, [XC - 3.2, SW - 0.7]) },
  hurry: { ostap: at(XC + 24, SW - 1.0, 90, { armL: ARMS.back, armR: ARMS.back }, [XC + 9.2, SW - 1.0]), ipp: at(XC + 22.6, SW - 0.7, 90, {}, [XC + 8.0, SW - 0.7]) },
}

interface People {
  ostap: Doll
  ipp: Doll
}

function people(k: Kit, P: { views: Record<string, View3D>; sema: PartB['sema'] }): People {
  const ostap = doll(k, OSTAP_DANDY, 0, 0, { ...STAND })
  const ipp = doll(k, IPPOLIT_LAWN_HAT, 0, 0, { ...STAND })
  k.talker('ostap', ostap)
  k.talker('ipp', ipp)
  for (const d of [ostap, ipp]) d.root.visible = false

  // ── площадь: молодые люди прохаживаются у памятника ──
  const frants = [doll(k, FRANT_A, 0, 0, { ...STAND }), doll(k, FRANT_B, 0, 0, { ...STAND }), doll(k, FRANT_A, 0, 0, { ...STAND })]
  const ringPts = (i: number, n: number, r: number): P2 => {
    const a = (i / n) * Math.PI * 2
    return [PUSH.x + Math.cos(a) * r, PUSH.z + Math.sin(a) * r]
  }
  // ── Тверская: девушки в лиловой пудре, мороженщик, милиционер, извозчик, велосипедисты, прохожие ──
  const girls = [doll(k, LILOVAYA_A, 0, 0, { ...STAND }), doll(k, LILOVAYA_B, 0, 0, { ...STAND })]
  const morozh = doll(k, MOROZHENSHCHIK, XB - 2.6, SW - 1.4, { ...STAND, turn: 90, armL: [40, -6, 30, -10], armR: [40, 6, 30, -10] })
  // зелёный сундук на колёсах — перед мороженщиком
  const chest = k.group(0, 0, 0.72, { parent: morozh.root })
  const greenM = k.mat('#3e6a3e', { rough: 0.6 })
  k.box(0.9, 0.6, 0.6, greenM, 0, 0.42, 0, { parent: chest, ry: 90 })
  k.box(0.94, 0.06, 0.64, k.mat('#2e5230', { rough: 0.6 }), 0, 1.02, 0, { parent: chest, ry: 90 })
  for (const s of [-1, 1]) {
    const wh = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.03, 6, 16), k.mat('#2a2826', { rough: 0.6 }))
    wh.position.set(s * 0.34, 0.22, 0)
    wh.rotation.y = Math.PI / 2
    chest.add(wh)
  }
  const chestSign = signTex('tv-morozh', 1.2, 0.36, [{ text: 'МОРОЖЕНОЕ', size: 0.2, ls: 0.1 }], { bg: '#ece6d6', fg: '#2e5230' })
  k.plane(0.86, 0.26, k.mat('#ffffff', { map: chestSign, rough: 0.7 }), 0.31, 0.75, 0, { parent: chest, ry: 90 })
  const mil = doll(k, MILITSIONER, SEMA.x, SEMA.z, { ...STAND, turn: 0, armL: ARMS.back, armR: [60, -10, 40, -10] })
  mil.root.position.y = 0.27
  // жезл в руке
  rod(k, [0, -0.05, 0], [0, -0.05, 0.4], 0.015, k.mat('#ece6d6', { rough: 0.6 }), mil.armR.c, 4)
  const C = cab(k, XB - 20, -3.4, 0)
  const izv = doll(k, IZVOZCHIK16, C.box[0], C.box[2], { sit: true, seat: C.boxY, turn: 90, armL: [40, -6, 50, -10], armR: [40, -6, 50, -10], head: [0, 6, 0] }, { parent: C.root })
  izv.life = 0.6
  // велосипедисты: велосипед (рама, колёса) и седок
  const bikes = [0, 1, 2, 3].map((i) => {
    const b = k.group(XB + 20 - i * 9, 0, 1.3 + (i % 2) * 0.7)
    const fm = k.mat(i ? '#2a2a2e' : '#4a1e1a', { rough: 0.4, metal: 0.4 })
    const wheels: THREE.Mesh[] = []
    for (const x of [-0.52, 0.52]) {
      const w = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.02, 6, 24), k.mat('#1c1a18', { rough: 0.6 }))
      w.position.set(x, 0.36, 0)
      b.add(w)
      wheels.push(w)
      for (let s = 0; s < 4; s++) {
        const sp = new THREE.Mesh(new THREE.BoxGeometry(0.006, 0.66, 0.006), k.mat('#8a867e', { rough: 0.3, metal: 0.8 }))
        sp.rotation.z = (s * Math.PI) / 4
        w.add(sp)
      }
    }
    rod(k, [-0.52, 0.36, 0], [-0.08, 0.86, 0], 0.016, fm, b, 4)
    rod(k, [-0.08, 0.86, 0], [0.42, 0.86, 0], 0.016, fm, b, 4)
    rod(k, [0.42, 0.86, 0], [0.52, 0.36, 0], 0.016, fm, b, 4)
    rod(k, [-0.08, 0.86, 0], [0.04, 0.36, 0], 0.016, fm, b, 4)
    rod(k, [0.04, 0.36, 0], [-0.52, 0.36, 0], 0.014, fm, b, 4)
    rod(k, [0.42, 0.86, 0], [0.46, 1.06, 0], 0.014, fm, b, 4)
    k.box(0.04, 0.03, 0.5, fm, 0.46, 1.06, 0, { parent: b })
    k.box(0.2, 0.05, 0.1, k.mat('#2a2018', { rough: 0.7 }), -0.1, 0.92, 0, { parent: b })
    const d = doll(k, VELOSIPEDIST, -0.1, 0, { sit: true, seat: 0.95, turn: 90, bow: 18, armL: [70, -6, 20, -10], armR: [70, 6, 20, -10], head: [0, -10, 0] }, { parent: b })
    b.rotation.y = Math.PI
    return { b, wheels, d }
  })
  const walkers = [doll(k, PROHOZHIE[0], XB - 16, SW - 2.2, { ...STAND }), doll(k, PROHOZHIE[2], XB + 14, SW - 2.6, { ...STAND })]
  // ── обжорочки: шашлычник у мангала ──
  const shash = doll(k, SHASHLYCHNIK, XC - 11.0, FZ + 1.9, { ...STAND, turn: 30, armL: [40, -10, 60, -30], armR: [70, 10, 40, -10] })
  // ── дворик: старушки пьют чай ──
  const old1 = doll(k, STARUSHKA, TABLE.x - 0.75, TABLE.z + 0.2, { sit: true, seat: 0.46, turn: 70, armL: ARMS.lap, armR: [70, -10, 110, -40], head: [0, 8, 0] })
  const old2 = doll(k, STARUSHKA_CHAI, TABLE.x + 0.75, TABLE.z + 0.25, { sit: true, seat: 0.46, turn: -80, armL: ARMS.lap, armR: [60, 10, 100, -40], head: [0, 4, 0] })
  for (const d of [old1, old2]) d.root.position.y = WALK
  for (const [d, x] of [
    [old1, TABLE.x - 0.75],
    [old2, TABLE.x + 0.75],
  ] as const) {
    const ch = k.group(x, WALK, TABLE.z + 0.22)
    const wd = k.mat('#3e2c1e', { rough: 0.7 })
    k.cyl(0.2, 0.2, 0.04, wd, 0, 0.44, 0, { parent: ch, seg: 14 })
    for (const [sx, sz] of [
      [-1, -1],
      [1, -1],
      [-1, 1],
      [1, 1],
    ])
      k.cyl(0.015, 0.015, 0.44, wd, sx * 0.14, 0, sz * 0.14, { parent: ch, seg: 4 })
    void d
  }
  // чашка в руке у старушки
  for (const d of [old1, old2]) k.cyl(0.04, 0.035, 0.06, k.mat('#f2eee4', { rough: 0.4 }), 0, -0.05, 0.04, { parent: d.armR.c, seg: 8, cast: false })
  // дальняя толпа на тротуаре — «сутолока»
  crowdMass(
    k,
    Array.from({ length: 18 }, (_, i) => [XB - 26 + i * 3.1 + (i % 3) * 0.5, FZ + 0.9 + (i % 2) * 0.7, 1.6 + (i % 4) * 0.04] as [number, number, number?]),
    { coats: ['#4a4a46', '#c8b8a0', '#5a5448', '#e2dccb', '#6a5a6a', '#3e3a36'], hats: ['#2a2622', null, '#d8cfb6', '#c8321f', null], parent: k.group(0, WALK, 0) },
  )
  crowdMass(
    k,
    Array.from({ length: 10 }, (_, i) => [XC - 18 + i * 3.6 + (i % 2) * 0.6, FZ + 1.2 + (i % 3) * 0.5, 1.6 + (i % 4) * 0.04] as [number, number, number?]),
    { coats: ['#4a4a46', '#c8b8a0', '#5a5448', '#e2dccb'], hats: ['#2a2622', null, '#d8cfb6', null], parent: k.group(0, WALK, 0) },
  )

  // ── ходьба по кругу точек ──
  const loops: { d: Doll; pts: P2[]; i: number; speed: number; wait: number; t: number }[] = []
  const loop = (d: Doll, pts: P2[], speed: number, wait = 0.6, i0 = 0) => {
    d.place(pts[i0][0], pts[i0][1], 0)
    loops.push({ d, pts, i: i0, speed, wait, t: -1 })
  }
  frants.forEach((d, i) => loop(d, Array.from({ length: 8 }, (_, j) => ringPts(j + i * 2.6, 8, 4.7 + i * 0.35)), 0.7 + i * 0.08, 0.2, 0))
  loop(girls[0], [[MSPO.x0 + 5, SW - 0.95], [KOMM.x1 - 5, SW - 0.95]], 0.75, 1.4)
  loop(girls[1], [[KOMM.x1 - 6, SW - 1.6], [MSPO.x0 + 6, SW - 1.6]], 0.7, 1.6, 1)
  loop(morozh, [[XB - 2.6, SW - 1.4], [XB + 2.6, SW - 1.4]], 0.32, 2.2)
  loop(walkers[0], [[XB - 24, SW - 2.6], [XB + 26, SW - 2.6]], 0.9, 0.5)
  loop(walkers[1], [[XB + 26, SW - 3.0], [XB - 24, SW - 3.0]], 0.85, 0.5)

  // ── концессионеры ──
  let pairKey = '?'
  const placePair = (key: string, instant: boolean) => {
    if (key === pairKey) return
    pairKey = key
    const P2_ = PAIR[key]
    for (const [d, sp] of [
      [ostap, P2_?.ostap],
      [ipp, P2_?.ipp],
    ] as [Doll, Spot | undefined][]) {
      if (!sp) {
        d.root.visible = false
        continue
      }
      d.root.visible = true
      const pose = { ...STAND, ...(sp.pose ?? {}) }
      if (sp.from && !instant) {
        d.place(sp.from[0], sp.from[1], turnTo(sp.from[0], sp.from[1], sp.x, sp.z)).set({ ...STAND, turn: turnTo(sp.from[0], sp.from[1], sp.x, sp.z) })
        const my = key
        void d.walkTo(sp.x, sp.z, d === ostap ? 1.25 : 1.15).then(() => {
          if (pairKey === my) void d.pose({ ...pose, turn: sp.turn }, 0.5)
        })
      } else d.place(sp.x, sp.z, sp.turn).set({ ...pose, turn: sp.turn })
    }
  }

  let first = true
  let cabX = XB - 20
  k.flagHooks.push((f: Flags) => {
    const instant = first
    if (Object.keys(f).length) first = false
    // друзья вышли на Тверскую — извозчик только что проехал мороженщика и девушек и уезжает вперёд,
    // не заслоняя их (смена кадра скрывает перестановку); кадр лошадей едет за ним
    if ((f.pair ?? '') === 'tver' && pairKey !== 'tver') cabX = XB + 5
    placePair(f.pair ?? '', instant)
  })

  // ── покадрово ──
  const hp = new THREE.Vector3()
  k.anim((t, dt) => {
    for (const L of loops) {
      const d = L.d
      if (L.t >= 0) {
        L.t -= dt
        if (L.t < 0) {
          L.i = (L.i + 1) % L.pts.length
          void d.walkTo(L.pts[L.i][0], L.pts[L.i][1], L.speed)
        }
        continue
      }
      const [x, z] = L.pts[L.i]
      if (Math.hypot(x - d.root.position.x, z - d.root.position.z) < 0.04) L.t = L.wait
      else if (L.t === -1) {
        L.t = -2
        void d.walkTo(x, z, L.speed)
      }
    }
    // кто на тротуаре — тот выше мостовой
    for (const d of [ostap, ipp, ...frants, ...girls, morozh, ...walkers]) if (d.root.visible) d.root.position.y = yAt(d.root.position.z)
    // мороженщик «боязливо косясь на милиционера»
    morozh.v.headY = 30 + Math.sin(t * 0.8) * 25
    // кадр и метка «зеленого сундука» — за ним (метка двигается вместе с массивом координат)
    chest.getWorldPosition(hp)
    const sunduk = tverskaya3d.hotspots.sunduk
    sunduk[0] = hp.x
    sunduk[1] = hp.y + 1.0
    sunduk[2] = hp.z
    P.views.morozh.at = [morozh.root.position.x + 0.4, 1.0, SW - 1.4]
    // милиционер переводит крыло семафора и вертит головой
    const ph = (t % 12) / 12
    const go = ph < 0.5
    P.sema.arm.rotation.z = (go ? 0 : 90) * D2R * (1 - Math.exp(-((ph % 0.5) * 12) * 3))
    P.sema.red.visible = !go
    P.sema.green.visible = go
    mil.v.headY = Math.sin(t * 0.5) * 40
    mil.v.armR0 = 60 + Math.sin(t * 0.7) * 20
    // извозчик едет по торцам, лошадь «нарочно постукивает копытами»
    cabX += dt * 1.0
    if (cabX > XB + 30) cabX = XB - 30
    C.root.position.x = cabX
    rollCab(C, cabX, 1)
    // «нарочно постукивали копытами по торцам»: кадр лошади — за извозчиком
    P.views.loshadi.at = [Math.min(XB + 28, Math.max(XB - 26, cabX + 1.9)), 1.15, -3.4]
    // велосипедисты летят бесшумно — от стадиона, справа налево
    bikes.forEach((B) => {
      B.b.position.x -= dt * 5.4
      if (B.b.position.x < XB - 16) B.b.position.x += 36
      for (const w of B.wheels) w.rotation.z += dt * 15
    })
    // шашлычник обмахивает угли
    shash.v.armR0 = 70 + Math.sin(t * 6) * 18
    shash.v.armR1 = 10 + Math.sin(t * 6) * 10
    // старушки прихлёбывают чай
    old1.v.armR2 = 110 + Math.max(0, Math.sin(t * 0.9)) * 25
    old2.v.armR2 = 100 + Math.max(0, Math.sin(t * 0.7 + 2)) * 25
    old1.v.headX = 8 - Math.max(0, Math.sin(t * 0.9)) * 6
    // кадры говорящих — за куклами
    for (const [id, d] of [
      ['ostap', ostap],
      ['ipp', ipp],
    ] as [string, Doll][]) {
      if (!d.root.visible) continue
      d.head.getWorldPosition(hp)
      const v = P.views[id]
      v.at = [hp.x, hp.y - 0.4, hp.z]
      v.w = 2.6
      v.h = 2.2
      v.yaw = 8
      v.pitch = 5
    }
    // девушки «циркулировали» — кадр за ними, между МСПО и «Коммунаром»
    {
      const v = P.views.devushki
      // за первой девушкой; вторая идёт навстречу и проходит через кадр
      const gx = girls[0].root.position.x
      v.at = [Math.min(KOMM.x1 - 6, Math.max(MSPO.x0 + 6, gx)), 1.3, SW - 1.3]
    }
    // пара: общий кадр за ними
    if (ostap.root.visible) {
      const v = P.views.para
      v.at = [(ostap.root.position.x + ipp.root.position.x) / 2, 1.2, (ostap.root.position.z + ipp.root.position.z) / 2]
    }
  })
  return { ostap, ipp }
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  // «Еще было совсем светло, но фонари уже сияли лимонным светом»: низкое солнце слева сзади, светлое небо
  evening: {
    sky: ['#b2c0c4', '#e2d8c2', '#f2d8ae'],
    sun: { dir: [-0.62, 0.36, 0.7], color: '#ffd8a0', power: 2.8 },
    hemi: { sky: '#e8dcc4', ground: '#6a5a46', power: 1.25 },
    fog: { color: '#e8d8bc', density: 0.006 },
    exposure: 1.18,
    sat: 0.46,
    clouds: { color: '#fff4e0', opacity: 0.3 },
    lit: true,
    ink: '#22160e',
    paper: '#f4e2be',
    vignette: 0.46,
  },
}

// ───────────── виды ─────────────

const views: Record<string, View3D> = {
  wide: { at: [XB + 1, 4.5, -3.0], w: 26, h: 15, pitch: 6 },
  square: { at: [XA, 4.0, -3.0], w: 26, h: 15, pitch: 6 },
  fonar: { at: [PUSH.x + 3.2, 3.9, PUSH.z + 3.2], w: 3.2, h: 3.0, yaw: -10, pitch: -4 },
  pyl: { at: [XA - 2, 1.6, 0.5], w: 18, h: 9, yaw: 10, pitch: 8 },
  pereulok: { at: [XD, 1.8, -6.0], w: 12, h: 7, pitch: 14 },
  chai: { at: [TABLE.x, 1.0, TABLE.z + 0.2], w: 3.0, h: 2.3, pitch: 20 },
  pushkin: { at: [PUSH.x, 6.4, PUSH.z], w: 9, h: 11, pitch: 2, near: 2 },
  molodye: { at: [PUSH.x + 1.5, 1.3, PUSH.z + 3.0], w: 7.5, h: 4.4, pitch: 6 },
  mspo: { at: [(MSPO.x0 + MSPO.x1) / 2, 7.8, FZ], w: 14, h: 17, pitch: 4 },
  kommunar: { at: [(KOMM.x0 + KOMM.x1) / 2, 6.2, FZ], w: 17, h: 14, pitch: 4 },
  devushki: { at: [XB + 1, 1.3, SW - 1.3], w: 7.5, h: 4.2, yaw: 6, pitch: 20 },
  // за извозчиком (пересчитывается каждый кадр)
  loshadi: { at: [XB - 8, 1.15, -3.4], w: 7.2, h: 4.2, yaw: -8, pitch: 8 },
  torcy: { at: [XB - 4, 0.4, -2.6], w: 3.6, h: 2.4, pitch: 26 },
  velo: { at: [XB + 2, 1.0, 1.6], w: 11, h: 5.5, pitch: 7 },
  morozh: { at: [XB, 1.0, SW - 1.4], w: 5.6, h: 3.2, yaw: 8, pitch: 8 },
  semafor: { at: [SEMA.x + 0.2, 2.0, SEMA.z], w: 4.0, h: 3.8, yaw: -14, pitch: 4 },
  sutoloka: { at: [XB + 2, 2.0, -2.0], w: 20, h: 10, pitch: 8 },
  para: { at: [XA, 1.2, 0], w: 5, h: 3.2, pitch: 6 },
  obzhorki: { at: [XC - 7.5, 2.0, FZ + 1.6], w: 13, h: 6.4, pitch: 6 },
  shashlyk: { at: [XC - 11.6, 1.25, FZ + 1.4], w: 3.4, h: 2.4, pitch: 14 },
  dym: { at: [XC - 7.0, 7.0, FZ + 1.3], w: 12, h: 14, pitch: -6 },
  kino: { at: [XC + 7.5, 3.0, FZ + 0.5], w: 18, h: 8.5, pitch: 4 },
  muzyka: { at: [XC + 6.5, 2.0, FZ + 0.5], w: 12, h: 5.5, pitch: 4 },
  radio: { at: [STOP.x, 3.7, STOP.z], w: 3.6, h: 3.0, yaw: 14, pitch: 2 },
  // говорящие — пересчитываются каждый кадр
  ostap: { at: [XA, 1.5, 0], w: 2.6, h: 2.2, pitch: 5 },
  ipp: { at: [XA, 1.5, 0], w: 2.6, h: 2.2, pitch: 5 },
}

export const tverskaya3d: Scene3D = {
  id: 'tverskaya',
  title: 'Тверская',
  fov: 30,
  shadow: { center: [XB, 1, -3], size: 17 },
  shadowFollow: true,
  liveViews: true,
  cast: [OSTAP_DANDY, IPPOLIT_LAWN_HAT, FRANT_A, FRANT_B, LILOVAYA_A, LILOVAYA_B, MOROZHENSHCHIK, MILITSIONER, IZVOZCHIK16, VELOSIPEDIST, PROHOZHIE[0], PROHOZHIE[2], SHASHLYCHNIK, STARUSHKA, STARUSHKA_CHAI],
  beasts: [CAB_HORSE],
  defaultTime: 'evening',
  times,
  build(k) {
    const M = mats(k)
    streets(k, M)
    const glowA = squareA(k, M)
    const B = streetB(k, M)
    const C = streetC(k, M)
    laneD(k, M)
    people(k, { views, sema: B.sema })
    let loud = false
    k.flagHooks.push((f) => (loud = f.radio === '1'))
    // лимонный свет фонарей и тёплые окна
    const glow = [...glowA, ...B.glow, ...C.glow]
    const lights = [XA, XB - 8, XB + 8, XC - 4, XC + 12, XD].map((x) => {
      const l = new THREE.PointLight('#fff0a0', 0, 12, 1.5)
      l.position.set(x, 4.2, SW - 0.4)
      k.root.add(l)
      return l
    })
    k.timed.push((_time, lit) => {
      for (const o of glow) o.visible = lit
      for (const l of lights) l.intensity = lit ? 3.0 : 0
    })
    // дым мангалов восходит к светленькому небу; рупор горячится
    let ringAt = 0
    k.anim((t, dt) => {
      // плотный столб над мангалом, к небу расползается и светлеет
      C.smoke.forEach((s, i) => {
        const q = (t * 0.13 + (i % SMOKE_N) / SMOKE_N) % 1
        const base = Math.floor(i / SMOKE_N)
        const x0 = XC - 12 + base * 3.7 + 0.4
        s.position.set(x0 + Math.sin(q * 4 + i) * 0.35 + q * 2.4, WALK + 1.15 + q * 13, FZ + 1.3 + Math.cos(q * 3 + i) * 0.25)
        const sc = 0.5 + q * 3.4
        s.scale.set(sc, sc, 1)
        ;(s.material as THREE.SpriteMaterial).opacity = 0.95 * Math.min(1, q * 5) * (1 - q * 0.7)
      })
      C.horn.position.x = loud ? Math.sin(t * 40) * 0.008 : 0
      ringAt += dt
      C.rings.forEach((r, i) => {
        const q = (ringAt * 0.7 + i / C.rings.length) % 1
        ;(r.material as THREE.SpriteMaterial).opacity = loud ? 0.7 * (1 - q) : 0
        const sc = 0.3 + q * 1.4
        r.scale.set(sc, sc, 1)
        r.position.set(STOP.x + 0.5 + q * 1.3, WALK + 4.12, STOP.z + 0.5 + q * 0.9)
      })
    })
    // пыль гонит по площади
    const dust: THREE.Sprite[] = []
    for (let i = 0; i < 10; i++) {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDisc('#e8dcc0'), transparent: true, opacity: 0, depthWrite: false }))
      k.root.add(s)
      dust.push(s)
    }
    let pylOn = false
    k.flagHooks.push((f) => (pylOn = f.pyl === '1'))
    k.anim((t) => {
      dust.forEach((s, i) => {
        const q = (t * 0.12 + i / dust.length) % 1
        s.position.set(XA - 12 + q * 24, WALK + 0.4 + Math.sin(q * 6 + i) * 0.3 + q * 0.6, -2 + Math.sin(i * 2.3) * 2.5)
        const sc = 0.8 + q * 2.2
        s.scale.set(sc, sc * 0.6, 1)
        ;(s.material as THREE.SpriteMaterial).opacity = pylOn ? 0.35 * Math.sin(q * Math.PI) : 0
      })
    })
    k.flagHooks.push((f) => (C.tram.visible = f.tram === '1'))
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(tverskaya3d.hotspots)) k.ball(0.06, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
  },
  views,
  hotspots: {
    pushkin: [PUSH.x, 9.0, PUSH.z + 0.6],
    mspo: [(MSPO.x0 + MSPO.x1) / 2, MSPO.h - 1.2, FZ + 0.1],
    kommunar: [(KOMM.x0 + KOMM.x1) / 2, KOMM.h - 1.5, FZ + 0.35],
    semafor: [SEMA.x + 0.42, 3.2, SEMA.z + 0.2],
    sunduk: [XB, 1.0, SW - 1.4],
    shashlyk: [XC - 11.6, 1.2, FZ + 1.3],
    kino: [XC + 12.5, WALK + 4.9, FZ + 0.05],
    radio: [STOP.x, WALK + 4.1, STOP.z + 0.3],
  },
}

export type { V3 }
