// Буфет Дома народов (глава XXIX «Автор «Гаврилиады»») — в объёме. «Прежде всего Никифор Ляпис пошел в буфет.
// Никелированная касса сыграла матчиш и выбросила три чека. Никифор съел варенец, вскрыв запечатанный бумагой
// стакан, и кремовое пирожное, похожее на клумбочку. Все это он запил чаем».
//
// Кукольный домик в разрезе: передней стены нет, зритель смотрит из +Z в сторону −Z. Буфет — на этаже огромного
// дома: над потолком виден коридор верхнего этажа (двери с табличками), под полом — потолок нижнего.
//   Слева — дверь из коридора (с неё входит Ляпис), вешалка, урна.
//   По задней стене — стойка: на левом конце никелированная касса («National» с вычурным литьём, флажки цифр
//     в окошке, рукоятка, ящик для денег, щель для чеков), за ней — кассирша; посередине — стеклянная витрина:
//     внизу стаканы варенца, «запечатанные бумагой», бутерброды и булки, наверху — кремовые пирожные-«клумбочки»;
//     справа — никелированный самовар с заварным чайником и поднос со стаканами в подстаканниках. За стойкой —
//     буфетчица; на стене — полки с бутылками ситро и стаканами, зеркало, вывеска «БУФЕТ», часы и прейскурант.
//   Справа — мраморные столики на чугунных ножках, венские стулья, два окна во двор, фикус в кадке.
//
// Время: morning — утро, солнце из окон справа; day — день.
// Флаги:
//   lyapis  = vhod (входит и идёт к кассе) | kassa (у кассы) | vitrina (у витрины, берёт) | stol (сел за столик) |
//             est (ест) | open (вскрывает варенец) | chai (пьёт чай) | uhod (встаёт и уходит);
//   cheki   = 1 — три чека на стойке у кассы (эффект matchish их выбрасывает);
//   eda     = stoit (на столике варенец, пирожное, чай) | open (бумага с варенца снята) | syel (варенец и пирожное
//             съедены) | vypil (и чай допит);
//   gosti   = 0 — посетителей за дальним столиком нет.
// Эффект: # fx: matchish — касса «играет»: клавиши, флажки цифр, звонок, выскакивает ящик, выползают три чека.
// Виды: wide, vhod, kassa, vitrina, prilavok, zal, stol, varenec, pirozhnoe, chai, lyapis.
// (Разработка: ?hotdbg — красные бусины меток; window.__bf — куклы.)

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Arm, type Doll, type Pose } from '../../../src/stage3d/doll'
import type { Flags, Kit, V3 } from '../../../src/stage3d/kit'
import { canvasTex, plaster, speckle, stains } from '../../../src/stage3d/textures'
import { BUFETCHICA, KASSIRSHA, LYAPIS, POMSCHET, TELEFONISTKA } from './cast/ch29'
import { hole, picture, rep, room, sashZ, slab, tm, wallX, wallZ } from './parts/cutaway'
import { bentChairTpl, coatRackTpl, officeMats, stamp, urnTpl, type Place } from './parts/office'
import { rod, type P2 } from './parts/shapes'
import { SERIF, say, textTex } from './parts/stanok-paper'

const D2R = Math.PI / 180

// ───────────── размеры ─────────────

/** Буфет: x от −XW до XW, задняя стена ZB, срез ZF, высота H; толщина стен T, перекрытий SL. */
const XW = 4.8
const ZB = -3.6
const ZF = 2.2
const H = 3.6
const T = 0.4
const SL = 0.5
/** Этаж выше и ниже: пол верхнего коридора, потолок нижнего. */
const YUP = H + SL
const YDN = -SL
/** Дверь в левой стене (по z), окна в правой. */
const DOOR = { z0: 0.35, z1: 1.35, h: 2.35 }
const WINS = [-1.9, 0.75]
const WIN = { w: 1.3, y0: 0.9, h: 2.2 }
/** Стойка: x от CX0 до CX1, середина по z, глубина, высота. */
const CX0 = -3.35
const CX1 = 1.35
const CZ = -2.35
const CD = 0.62
const CH = 1.02
/** Касса, витрина, самовар — по x на стойке. */
const KASSA: V3 = [-3.0, CH, -2.36]
const VIT = { x0: -2.3, x1: -0.3, z: -2.4, d: 0.5, h: 0.46 }
const SAMOVAR: P2 = [0.82, -2.42]
/** Столики: [x, z]. T1 — столик Ляписа. */
const T1: P2 = [2.35, 0.35]
const TABLES: P2[] = [T1, [3.95, 1.05], [3.45, -1.75]]
/** Где на столике Ляписа стоят варенец, пирожное, чай. */
const VAR_AT: V3 = [T1[0] - 0.17, 0.745, T1[1] + 0.1]
const PIR_AT: V3 = [T1[0] + 0.12, 0.745, T1[1] + 0.16]
const TEA_AT: V3 = [T1[0] + 0.2, 0.745, T1[1] - 0.06]

// ───────────── фактуры ─────────────

/** Метлахская плитка: шашки и кайма. */
function tileTex(): THREE.CanvasTexture {
  return canvasTex('bf-tile', 256, 256, (ctx, w, h, rnd) => {
    const s = 32
    for (let y = 0; y < h; y += s)
      for (let x = 0; x < w; x += s) {
        const dark = ((x + y) / s) % 2 === 1
        const k = 0.9 + rnd() * 0.14
        ctx.fillStyle = dark ? `rgb(${Math.round(120 * k)},${Math.round(64 * k)},${Math.round(48 * k)})` : `rgb(${Math.round(206 * k)},${Math.round(196 * k)},${Math.round(172 * k)})`
        ctx.fillRect(x, y, s, s)
      }
    ctx.strokeStyle = 'rgba(40,30,24,0.4)'
    ctx.lineWidth = 1.4
    for (let i = 0; i <= w; i += s) {
      ctx.beginPath()
      ctx.moveTo(i, 0)
      ctx.lineTo(i, h)
      ctx.moveTo(0, i)
      ctx.lineTo(w, i)
      ctx.stroke()
    }
    stains(ctx, w, h, rnd, 9, 0.14, 0.4)
    speckle(ctx, w, h, rnd, 2600, 0.1)
  })
}

/** Масляная панель низа стен: тёмная охра, поверху бордюр. */
function dadoTex(): THREE.CanvasTexture {
  return canvasTex('bf-dado', 256, 256, (ctx, w, h, rnd) => {
    const g = ctx.createLinearGradient(0, 0, 0, h)
    g.addColorStop(0, '#7a6448')
    g.addColorStop(1, '#6a563c')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 70; i++) {
      ctx.fillStyle = `rgba(${rnd() < 0.5 ? '255,246,226' : '24,18,10'},${0.03 + rnd() * 0.04})`
      ctx.fillRect(rnd() * w, rnd() * h, 30 + rnd() * 90, 2 + rnd() * 3)
    }
    stains(ctx, w, h, rnd, 6, 0.12, 0.4)
    ctx.fillStyle = '#3a2c1c'
    ctx.fillRect(0, 0, w, 12)
    ctx.fillStyle = 'rgba(236,226,200,0.5)'
    ctx.fillRect(0, 14, w, 3)
  })
}

/** Паркет верхнего коридора. */
function parquetTex(): THREE.CanvasTexture {
  return canvasTex('bf-parquet', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#7a5434'
    ctx.fillRect(0, 0, w, h)
    for (let y = 0; y < h; y += 16)
      for (let x = (y / 16) % 2 ? -32 : 0; x < w; x += 64) {
        const k = 0.8 + rnd() * 0.3
        ctx.fillStyle = `rgb(${Math.round(150 * k)},${Math.round(100 * k)},${Math.round(58 * k)})`
        ctx.fillRect(x, y, 62, 15)
      }
    stains(ctx, w, h, rnd, 6, 0.12, 0.5)
  })
}

/** Литьё никелированной кассы: завитки и бордюры по серебру (для боков и спинки). */
function nickelTex(): THREE.CanvasTexture {
  return canvasTex('bf-nickel', 256, 256, (ctx, w, h, rnd) => {
    const g = ctx.createLinearGradient(0, 0, w, h)
    g.addColorStop(0, '#e8eaec')
    g.addColorStop(0.45, '#9ea2a6')
    g.addColorStop(0.55, '#f4f4f2')
    g.addColorStop(1, '#8a8e92')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = 'rgba(40,42,46,0.55)'
    ctx.lineWidth = 3
    ctx.strokeRect(10, 10, w - 20, h - 20)
    ctx.lineWidth = 2
    // завитки рокайля
    for (let i = 0; i < 9; i++) {
      const cx = 40 + (i % 3) * 88
      const cy = 46 + Math.floor(i / 3) * 82
      ctx.beginPath()
      for (let a = 0; a < Math.PI * 3.2; a += 0.2) {
        const r = 4 + a * 5
        const x = cx + Math.cos(a + i) * r
        const y = cy + Math.sin(a + i) * r * 0.8
        if (a === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      ctx.stroke()
    }
    ctx.strokeStyle = 'rgba(255,255,255,0.55)'
    ctx.lineWidth = 1
    for (let i = 0; i < 26; i++) {
      ctx.beginPath()
      ctx.moveTo(rnd() * w, rnd() * h)
      ctx.quadraticCurveTo(rnd() * w, rnd() * h, rnd() * w, rnd() * h)
      ctx.stroke()
    }
  })
}

/** Флажок цифры кассы (по флажку на холст): копейки красным по белой эмали, последний — «КОП.» */
function flagTex(i: number): THREE.CanvasTexture {
  const labels = ['6', '12', '15', 'КОП.']
  return textTex(`bf-flag-${i}`, 64, 48, (ctx, w, h) => {
    ctx.fillStyle = i === 3 ? '#1d1813' : '#ece6d4'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = 'rgba(40,34,28,0.6)'
    ctx.lineWidth = 2
    ctx.strokeRect(1, 1, w - 2, h - 2)
    say(ctx, labels[i], w / 2, h / 2 + 1, h * 0.66, w - 8, { color: i === 3 ? '#ece6d4' : '#b8261c' })
  })
}

/** Чек кассы. */
function checkTex(): THREE.CanvasTexture {
  return textTex('bf-check', 64, 128, (ctx, w, h) => {
    ctx.fillStyle = '#f2ecdc'
    ctx.fillRect(0, 0, w, h)
    say(ctx, 'БУФЕТ', w / 2, 16, 13, w - 8, { color: '#1d1813' })
    ctx.fillStyle = 'rgba(40,34,28,0.6)'
    for (let i = 0; i < 5; i++) ctx.fillRect(8, 34 + i * 12, w - 16 - (i % 2) * 14, 3)
    say(ctx, '— 15 к.', w / 2, h - 22, 14, w - 8, { color: '#b8261c' })
  })
}

/** Вывеска над стойкой. */
function signTex(): THREE.CanvasTexture {
  return textTex('bf-sign', 1024, 200, (ctx, w, h) => {
    ctx.fillStyle = '#e8dcc0'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = '#1d1813'
    ctx.lineWidth = 8
    ctx.strokeRect(12, 12, w - 24, h - 24)
    say(ctx, 'БУФЕТ', w / 2, h / 2 + 6, 132, w - 200, { color: '#b8261c' })
  })
}

/** Прейскурант: мелом по чёрной доске. */
function priceTex(): THREE.CanvasTexture {
  return textTex('bf-price', 384, 512, (ctx, w, h) => {
    ctx.fillStyle = '#23241f'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = 'rgba(236,230,212,0.7)'
    ctx.lineWidth = 3
    ctx.strokeRect(14, 14, w - 28, h - 28)
    say(ctx, 'ПРЕЙСКУРАНТ', w / 2, 52, 36, w - 60, { color: '#ece6d4' })
    const rows: [string, string][] = [
      ['Чай с сахаром', '6 к.'],
      ['Чай с лимоном', '8 к.'],
      ['Варенец', '12 к.'],
      ['Простокваша', '10 к.'],
      ['Пирожное кремовое', '15 к.'],
      ['Бутерброд с колбасой', '12 к.'],
      ['Булка сдобная', '5 к.'],
      ['Ситро', '18 к.'],
    ]
    rows.forEach(([a, b], i) => {
      const y = 112 + i * 46
      say(ctx, a, 30, y, 24, w - 150, { color: '#e8e2cc', font: SERIF, weight: 400, align: 'left' })
      say(ctx, b, w - 30, y, 24, 90, { color: '#e8e2cc', font: SERIF, weight: 400, align: 'right' })
      ctx.fillStyle = 'rgba(232,226,204,0.25)'
      for (let x = 230; x < w - 96; x += 9) ctx.fillRect(x, y + 6, 3, 2)
    })
  })
}

/** Плакат у двери: «ДЕНЬГИ ПЛАТИТЬ В КАССУ — ПОЛУЧАТЬ ПО ЧЕКАМ». */
function noticeTex(): THREE.CanvasTexture {
  return textTex('bf-notice', 384, 256, (ctx, w, h) => {
    ctx.fillStyle = '#ece4cc'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = '#b8261c'
    ctx.lineWidth = 8
    ctx.strokeRect(10, 10, w - 20, h - 20)
    say(ctx, 'ДЕНЬГИ ПЛАТИТЬ', w / 2, 66, 40, w - 60, { color: '#1d1813' })
    say(ctx, 'В КАССУ', w / 2, 118, 46, w - 60, { color: '#b8261c' })
    say(ctx, 'ПОЛУЧАТЬ ПО ЧЕКАМ', w / 2, 178, 34, w - 60, { color: '#1d1813' })
  })
}

/** Окна противоположного флигеля за окнами буфета. */
function yardTex(): THREE.CanvasTexture {
  return canvasTex('bf-yard', 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#a89878'
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 16, 0.18, 0.3)
    for (let r = 0; r < 4; r++)
      for (let c = 0; c < 4; c++) {
        const x = 30 + c * 124
        const y = 40 + r * 124
        ctx.fillStyle = '#ddd2b6'
        ctx.fillRect(x - 6, y - 6, 72, 92)
        ctx.fillStyle = rnd() < 0.25 ? '#6a5a40' : '#30343a'
        ctx.fillRect(x, y, 60, 80)
        ctx.fillStyle = '#ddd2b6'
        ctx.fillRect(x + 28, y, 4, 80)
        ctx.fillRect(x, y + 26, 60, 4)
      }
    speckle(ctx, w, h, rnd, 5000, 0.1)
  })
}

/** Лубочная картинка над столиками: натюрморт с самоваром и баранками. */
function stillTex(): THREE.CanvasTexture {
  return canvasTex('bf-still', 256, 192, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h)
    g.addColorStop(0, '#5a4a36')
    g.addColorStop(1, '#2e2418')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#6a3a22'
    ctx.fillRect(0, h * 0.72, w, h * 0.28)
    // самовар
    ctx.fillStyle = '#c9a24a'
    ctx.beginPath()
    ctx.ellipse(w * 0.42, h * 0.52, 34, 40, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillRect(w * 0.42 - 12, h * 0.16, 24, 30)
    ctx.fillRect(w * 0.42 - 26, h * 0.7, 52, 12)
    // баранки
    ctx.strokeStyle = '#b8823e'
    ctx.lineWidth = 8
    for (const [x, y] of [
      [w * 0.72, h * 0.66],
      [w * 0.8, h * 0.62],
      [w * 0.76, h * 0.56],
    ]) {
      ctx.beginPath()
      ctx.arc(x, y, 14, 0, Math.PI * 2)
      ctx.stroke()
    }
    // чашка
    ctx.fillStyle = '#ece6d4'
    ctx.fillRect(w * 0.14, h * 0.6, 30, 24)
    ctx.fillStyle = '#b8261c'
    ctx.fillRect(w * 0.14, h * 0.64, 30, 4)
  })
}

// ───────────── материалы ─────────────

interface Mats {
  core: THREE.MeshStandardMaterial
  wall: THREE.MeshStandardMaterial
  ceil: THREE.MeshStandardMaterial
  dado: THREE.MeshStandardMaterial
  base: THREE.MeshStandardMaterial
  trim: THREE.MeshStandardMaterial
  tile: THREE.MeshStandardMaterial
  parquet: THREE.MeshStandardMaterial
  oak: THREE.MeshStandardMaterial
  oakD: THREE.MeshStandardMaterial
  marble: THREE.MeshStandardMaterial
  nickel: THREE.MeshStandardMaterial
  nickelOrn: THREE.MeshStandardMaterial
  chrome: THREE.MeshStandardMaterial
  brass: THREE.MeshStandardMaterial
  iron: THREE.MeshStandardMaterial
  glass: THREE.MeshStandardMaterial
  glassT: THREE.MeshStandardMaterial
  frame: THREE.MeshStandardMaterial
  door: THREE.MeshStandardMaterial
  doorD: THREE.MeshStandardMaterial
  casing: THREE.MeshStandardMaterial
  paper: THREE.MeshStandardMaterial
  white: THREE.MeshStandardMaterial
  china: THREE.MeshStandardMaterial
  dark: THREE.MeshStandardMaterial
  red: THREE.MeshStandardMaterial
}

function mats(k: Kit): Mats {
  return {
    core: k.mat('#b2a488', { rough: 0.95 }),
    wall: tm(k, rep(plaster('#e2d6b8', { worn: 0.28, key: 'bf-wall' }), 1 / 3), { rough: 0.95 }),
    ceil: tm(k, rep(plaster('#ebe2cc', { worn: 0.1, key: 'bf-ceil' }), 1 / 4), { rough: 1 }),
    dado: tm(k, dadoTex(), { rough: 0.45 }),
    base: k.mat('#33251a', { rough: 0.6 }),
    trim: k.mat('#e4dcc6', { rough: 0.7 }),
    tile: tm(k, rep(tileTex(), 1 / 1.5), { rough: 0.45 }),
    parquet: tm(k, rep(parquetTex(), 1 / 1.4), { rough: 0.45 }),
    oak: k.mat('#5a3e26', { rough: 0.5 }),
    oakD: k.mat('#3e2a1a', { rough: 0.5 }),
    marble: k.mat('#e2ddd2', { rough: 0.25 }),
    nickel: k.mat('#c8ccd0', { rough: 0.22, metal: 0.9 }),
    nickelOrn: tm(k, nickelTex(), { rough: 0.3, metal: 0.75 }),
    chrome: k.mat('#d8dcdf', { rough: 0.3, metal: 0.55 }),
    brass: k.mat('#c9a24a', { rough: 0.3, metal: 0.85 }),
    iron: k.mat('#2a2826', { rough: 0.55, metal: 0.4 }),
    glass: new THREE.MeshStandardMaterial({ color: '#d4e0de', roughness: 0.05, metalness: 0.2, transparent: true, opacity: 0.14, depthWrite: false, side: THREE.DoubleSide }),
    glassT: new THREE.MeshStandardMaterial({ color: '#e8eeea', roughness: 0.08, metalness: 0.1, transparent: true, opacity: 0.32, depthWrite: false }),
    frame: k.mat('#e6e0d0', { rough: 0.55 }),
    door: k.mat('#6a4a30', { rough: 0.5 }),
    doorD: k.mat('#57391f', { rough: 0.5 }),
    casing: k.mat('#e0d8c4', { rough: 0.6 }),
    paper: k.mat('#9fb3c6', { rough: 0.95 }),
    white: k.mat('#f2eee4', { rough: 0.45 }),
    china: k.mat('#f4f0e6', { rough: 0.2 }),
    dark: k.mat('#141210', { rough: 1 }),
    red: k.mat('#b8261c', { rough: 0.5 }),
  }
}

// ───────────── оболочка: стены, перекрытия, этажи выше и ниже ─────────────

function shell(k: Kit, M: Mats): void {
  const g = k.group()
  const zb = ZB - T
  // перекрытия (срез спереди — их торцы)
  k.box(2 * XW + 2 * T, SL - 0.02, ZF - zb, M.core, 0, -SL, (zb + ZF) / 2, { parent: g, cast: false })
  k.box(2 * XW + 2 * T, SL - 0.02, ZF - zb, M.core, 0, H + 0.01, (zb + ZF) / 2, { parent: g })
  k.box(2 * XW + 2 * T, SL - 0.02, ZF - zb, M.core, 0, YUP + H + 0.01, (zb + ZF) / 2, { parent: g })
  // задняя стена во все три этажа
  wallX(k, -XW - T, XW + T, ZB, T, YDN - H, YUP + H + SL, M.core, [], g)
  // левая стена: дверь из коридора
  wallZ(k, -XW - T, T, zb, ZF, YDN - H, YUP + H + SL, M.core, [hole(DOOR.z0, 0, DOOR.z1 - DOOR.z0, DOOR.h)], g)
  // правая стена: окна во двор
  wallZ(k, XW, T, zb, ZF, YDN - H, YUP + H + SL, M.core, WINS.map((z) => hole(z - WIN.w / 2, WIN.y0, WIN.w, WIN.h)), g)
  k.bake(g)
}

/** Отделка буфета: обшивка, плитка, потолок, панели, плинтус, карниз; окна. */
function finish(k: Kit, M: Mats): void {
  const g = k.group()
  room(
    k,
    {
      x0: -XW,
      x1: XW,
      y0: 0,
      y1: H,
      zb: ZB,
      zf: ZF,
      wall: M.wall,
      floor: M.tile,
      ceil: M.ceil,
      left: [hole(DOOR.z0, 0, DOOR.z1 - DOOR.z0, DOOR.h)],
      right: WINS.map((z) => hole(z - WIN.w / 2, WIN.y0, WIN.w, WIN.h)),
      dado: { h: 1.0, m: M.dado },
      trim: M.trim,
      base: M.base,
    },
    g,
  )
  // наличник двери
  const dz = (DOOR.z0 + DOOR.z1) / 2
  for (const s of [-1, 1]) k.box(0.05, DOOR.h + 0.08, 0.09, M.casing, -XW + 0.05, 0, dz + s * ((DOOR.z1 - DOOR.z0) / 2 + 0.045), { parent: g })
  k.box(0.05, 0.09, DOOR.z1 - DOOR.z0 + 0.18, M.casing, -XW + 0.05, DOOR.h, dz, { parent: g })
  // за дверью — тёмный коридор
  k.plane(1.4, 2.6, M.dark, -XW - T - 0.6, 1.3, dz, { parent: g, ry: 90 })
  // розетка и лампа под потолком
  k.cyl(0.2, 0.22, 0.04, M.trim, 0, H - 0.04, -0.6, { parent: g, seg: 20, cast: false })
  k.bake(g)
  for (const z of WINS) sashZ(k, XW + T / 2, z, WIN.y0, WIN.w, WIN.h, T, M.frame, M.glass, k.root)
  // за окнами — флигель напротив
  k.plane(20, 14, tm(k, yardTex(), { rough: 0.95 }), XW + 9, 4, -1, { ry: -90 })
}

/** Этаж выше: коридор с дверями (в разрезе); этаж ниже: потолок с лампой и верх стен. */
function floors(k: Kit, M: Mats): void {
  const g = k.group()
  // выше
  slab(k, -XW, XW, ZB, ZF, YUP, 0.03, M.parquet, g)
  wallX(k, -XW + 0.006, XW - 0.006, ZB + 0.026, 0.02, YUP, YUP + H, M.wall, [], g, false)
  k.box(2 * XW - 0.02, 1.2, 0.012, tm(k, dadoTex(), { rough: 0.45 }), 0, YUP, ZB + 0.052, { parent: g, cast: false })
  for (const x of [-3.2, -0.6, 2.0, 4.0]) {
    k.box(0.9, 2.15, 0.04, M.door, x, YUP, ZB + 0.07, { parent: g })
    k.box(0.64, 0.82, 0.012, M.doorD, x, YUP + 0.16, ZB + 0.096, { parent: g, cast: false })
    k.box(0.64, 0.86, 0.012, M.doorD, x, YUP + 1.16, ZB + 0.096, { parent: g, cast: false })
    for (const s of [-1, 1]) k.box(0.09, 2.24, 0.05, M.casing, x + s * 0.495, YUP, ZB + 0.075, { parent: g, cast: false })
    k.box(1.08, 0.09, 0.05, M.casing, x, YUP + 2.2, ZB + 0.075, { parent: g, cast: false })
    k.box(0.8, 0.1, 0.01, k.mat('#22303e', { rough: 0.3 }), x, YUP + 2.37, ZB + 0.06, { parent: g, cast: false })
  }
  wallZ(k, -XW + 0.006, 0.02, ZB, ZF, YUP, YUP + H, M.wall, [], g, false)
  wallZ(k, XW - 0.026, 0.02, ZB, ZF, YUP, YUP + H, M.wall, [], g, false)
  // ниже
  slab(k, -XW, XW, ZB, ZF, YDN - 0.03, 0.03, M.ceil, g, true)
  wallX(k, -XW + 0.006, XW - 0.006, ZB + 0.026, 0.02, YDN - H, YDN, M.wall, [], g, false)
  wallZ(k, -XW + 0.006, 0.02, ZB, ZF, YDN - H, YDN, M.wall, [], g, false)
  wallZ(k, XW - 0.026, 0.02, ZB, ZF, YDN - H, YDN, M.wall, [], g, false)
  for (const x of [-2.5, 2.5]) {
    rod(k, [x, YDN, -0.6], [x, YDN - 0.5, -0.6], 0.008, M.iron, g, 5)
    k.ball(0.15, M.white, x, YDN - 0.62, -0.6, { parent: g, seg: 12, cast: false })
  }
  k.bake(g)
}

// ───────────── стойка, полки, касса, витрина, самовар ─────────────

interface Kassa {
  g: THREE.Group
  keys: THREE.Mesh[]
  flags: THREE.Mesh[]
  drawer: THREE.Group
  bell: THREE.Mesh
  crank: THREE.Group
  checks: THREE.Mesh[]
}

/**
 * Никелированная касса «National» на левом конце стойки. Внутри группы: кассирша — с −Z (к ней наклонная клавиатура
 * и денежный ящик), покупатель — с +Z (литая вычурная спинка); над всем — застеклённая башенка, где выскакивают
 * флажки цифр, сверху — гребень с завитками. Рукоятка и щель для чеков — на правом боку кассирши (−X группы).
 * Группа повёрнута на 90°: кассирша стоит у торца стойки (слева, −X мира), бок с рукояткой и щелью — к зрителю.
 */
function kassa(k: Kit, M: Mats): Kassa {
  const [x, y, z] = KASSA
  const g = k.group(x, y, z, { ry: 90 })
  const body = k.group(0, 0, 0, { parent: g })
  const W = 0.46
  // цоколь и коробка денежного ящика
  k.box(W + 0.06, 0.035, 0.5, M.oakD, 0, 0, 0, { parent: body })
  k.box(W, 0.15, 0.05, M.nickelOrn, 0, 0.035, 0.205, { parent: body })
  for (const s of [-1, 1]) k.box(0.04, 0.15, 0.42, M.nickelOrn, s * (W / 2 - 0.02), 0.035, 0.0, { parent: body })
  k.box(W + 0.02, 0.02, 0.46, M.chrome, 0, 0.185, 0, { parent: body, cast: false })
  // корпус: литая спинка к покупателю, верх; бока — скосом к клавиатуре
  k.box(W - 0.02, 0.2, 0.2, M.nickelOrn, 0, 0.205, 0.1, { parent: body })
  k.box(W, 0.02, 0.22, M.chrome, 0, 0.405, 0.1, { parent: body, cast: false })
  for (const s of [-1, 1]) {
    const shape = new THREE.Shape([new THREE.Vector2(-0.2, 0), new THREE.Vector2(0.0, 0), new THREE.Vector2(0.0, 0.2), new THREE.Vector2(-0.04, 0.2)])
    const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.03, bevelEnabled: false })
    geo.rotateY(-Math.PI / 2)
    const side = new THREE.Mesh(geo, M.nickelOrn)
    side.position.set(s > 0 ? W / 2 : -W / 2 + 0.03, 0.205, 0.0)
    side.castShadow = side.receiveShadow = true
    body.add(side)
  }
  // башенка с флажками: стойки по углам, крышка, гребень с завитками
  const TY = 0.425
  const TH = 0.13
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) k.box(0.02, TH, 0.02, M.chrome, sx * 0.19, TY, 0.1 + sz * 0.07, { parent: body })
  k.box(0.42, 0.02, 0.18, M.chrome, 0, TY + TH, 0.1, { parent: body })
  k.box(0.4, 0.03, 0.16, M.nickelOrn, 0, TY - 0.03, 0.1, { parent: body, cast: false })
  const crest = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.025, 22, 1, false, -Math.PI / 2, Math.PI), M.nickelOrn)
  crest.rotation.set(Math.PI / 2, 0, 0)
  crest.position.set(0, TY + TH + 0.02, 0.1)
  crest.castShadow = true
  body.add(crest)
  for (const sx of [-1, 1]) k.ball(0.022, M.chrome, sx * 0.2, TY + TH + 0.03, 0.1, { parent: body, seg: 10 })
  k.ball(0.02, M.brass, 0, TY + TH + 0.14, 0.1, { parent: body, seg: 10 })
  k.bake(body)
  // ложе клавиатуры: наклонная плита от спинки к кассирше
  const kb = k.group(0, 0.3, -0.1, { parent: g, rx: -30 })
  k.box(W - 0.08, 0.025, 0.24, M.nickel, 0, -0.03, 0, { parent: kb })
  // стёкла башенки — со всех четырёх сторон
  const panes: [number, number, number, number, number][] = [
    [0.36, 0, TY + TH / 2, 0.1 + 0.07, 0],
    [0.36, 0, TY + TH / 2, 0.1 - 0.07, 180],
    [0.12, -0.19, TY + TH / 2, 0.1, -90],
    [0.12, 0.19, TY + TH / 2, 0.1, 90],
  ]
  for (const [w, px, py, pz, ry] of panes) {
    const gl = k.plane(w, TH - 0.01, M.glassT, px, py, pz, { parent: g, ry })
    gl.renderOrder = 2
  }
  // флажки: эмалевые плашки — выскакивают в башенку
  const flags: THREE.Mesh[] = []
  for (let i = 0; i < 4; i++) {
    const fm = k.mat('#ffffff', { map: flagTex(i), rough: 0.45 })
    const m = new THREE.Mesh(new THREE.BoxGeometry(0.072, 0.054, 0.072), fm)
    m.position.set(-0.135 + i * 0.09, TY - 0.06, 0.1)
    m.userData.y0 = TY - 0.06
    m.castShadow = true
    g.add(m)
    flags.push(m)
  }
  // клавиши на стерженьках: шесть столбцов по четыре
  const keys: THREE.Mesh[] = []
  const capGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.012, 12)
  capGeo.translate(0, 0.03, 0)
  const stemGeo = new THREE.CylinderGeometry(0.004, 0.004, 0.03, 5)
  stemGeo.translate(0, 0.012, 0)
  const keyGeo = mergeKey(capGeo, stemGeo)
  for (let r = 0; r < 4; r++)
    for (let i = 0; i < 6; i++) {
      const m = new THREE.Mesh(keyGeo, (i + r) % 4 === 0 ? M.red : r === 3 ? M.dark : M.white)
      m.position.set(-0.15 + i * 0.06, -0.02, 0.09 - r * 0.058)
      m.userData.y0 = -0.02
      m.castShadow = true
      kb.add(m)
      keys.push(m)
    }
  // звонок — на боку у рукоятки
  const bell = new THREE.Mesh(new THREE.SphereGeometry(0.03, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), M.brass)
  bell.position.set(-W / 2 - 0.035, 0.3, 0.12)
  bell.rotation.z = Math.PI / 2
  bell.castShadow = true
  g.add(bell)
  // денежный ящик — выдвигается к кассирше
  const drawer = k.group(0, 0.04, 0, { parent: g })
  k.box(W - 0.1, 0.13, 0.38, M.oak, 0, 0, -0.02, { parent: drawer })
  k.box(W - 0.04, 0.14, 0.02, M.nickel, 0, -0.005, -0.215, { parent: drawer })
  k.ball(0.016, M.brass, 0, 0.065, -0.23, { parent: drawer, seg: 8 })
  // рукоятка на правом боку (от кассирши — справа)
  const crank = k.group(-W / 2 - 0.02, 0.27, -0.02, { parent: g })
  k.cyl(0.03, 0.03, 0.025, M.chrome, 0, -0.0125, 0, { parent: crank, rz: 90, seg: 14 })
  rod(k, [-0.015, 0, 0], [-0.03, -0.1, -0.06], 0.008, M.chrome, crank, 6)
  k.cyl(0.013, 0.013, 0.06, k.mat('#1d1813', { rough: 0.4 }), -0.06, -0.11, -0.06, { parent: crank, rz: 90, seg: 8 })
  // щель для чеков — там же, у верха
  k.box(0.012, 0.01, 0.09, M.dark, -W / 2 - 0.004, 0.36, 0.1, { parent: g, cast: false })
  const checkM = k.mat('#ffffff', { map: checkTex(), rough: 0.9, side: THREE.DoubleSide })
  const checks: THREE.Mesh[] = []
  for (let i = 0; i < 3; i++) {
    const c = new THREE.Mesh(new THREE.PlaneGeometry(0.055, 0.11), checkM)
    c.visible = false
    g.add(c)
    checks.push(c)
  }
  return { g, keys, flags, drawer, bell, crank, checks }
}

/** Ножка и чашечка клавиши — одной сеткой. */
function mergeKey(a: THREE.BufferGeometry, b: THREE.BufferGeometry): THREE.BufferGeometry {
  const pa = a.toNonIndexed()
  const pb = b.toNonIndexed()
  const out = new THREE.BufferGeometry()
  for (const name of ['position', 'normal', 'uv']) {
    const x = pa.getAttribute(name) as THREE.BufferAttribute
    const y = pb.getAttribute(name) as THREE.BufferAttribute
    const arr = new Float32Array(x.array.length + y.array.length)
    arr.set(x.array as Float32Array, 0)
    arr.set(y.array as Float32Array, x.array.length)
    out.setAttribute(name, new THREE.BufferAttribute(arr, x.itemSize))
  }
  return out
}

/** Чек на стойке после «матчиша»: i-й из трёх (в осях кассы: −X — к зрителю). */
function checkRest(c: THREE.Mesh, i: number): void {
  c.position.set(-0.3 - (i % 2) * 0.05, 0.004, 0.16 - i * 0.075)
  c.rotation.set(-Math.PI / 2, 0, 1.4 + i * 0.4)
}

function counter(k: Kit, M: Mats): void {
  const g = k.group()
  const w = CX1 - CX0
  const cx = (CX0 + CX1) / 2
  // тумба: филёнки к покупателю, цоколь, столешница-мрамор с латунной кромкой
  k.box(w, 0.1, CD - 0.08, M.oakD, cx, 0, CZ - 0.02, { parent: g })
  k.box(w, CH - 0.14, CD - 0.06, M.oak, cx, 0.1, CZ - 0.01, { parent: g })
  for (let x = CX0 + 0.45; x < CX1 - 0.3; x += 0.75) {
    k.box(0.6, 0.62, 0.012, M.oakD, x + 0.0, 0.2, CZ + CD / 2 - 0.02, { parent: g, cast: false })
    k.box(0.46, 0.48, 0.012, M.oak, x + 0.0, 0.27, CZ + CD / 2 - 0.008, { parent: g, cast: false })
  }
  k.box(w + 0.06, 0.04, CD + 0.06, M.marble, cx, CH - 0.04, CZ, { parent: g })
  k.box(w + 0.07, 0.012, 0.012, M.brass, cx, CH - 0.03, CZ + CD / 2 + 0.032, { parent: g, cast: false })
  // за стойкой — полки по задней стене: бутылки ситро, стаканы, зеркало
  const shelfX0 = -2.7
  const shelfX1 = 1.1
  k.box(shelfX1 - shelfX0 + 0.1, 0.9, 0.34, M.oakD, (shelfX0 + shelfX1) / 2, 0, ZB + 0.2, { parent: g })
  k.box(shelfX1 - shelfX0 + 0.14, 0.03, 0.38, M.oak, (shelfX0 + shelfX1) / 2, 0.9, ZB + 0.21, { parent: g })
  for (const y of [1.55, 1.95, 2.35]) {
    k.box(shelfX1 - shelfX0, 0.025, 0.24, M.oak, (shelfX0 + shelfX1) / 2, y, ZB + 0.15, { parent: g })
    for (const sx of [shelfX0 + 0.05, shelfX1 - 0.05]) k.box(0.02, 0.06, 0.2, M.oakD, sx, y - 0.06, ZB + 0.15, { parent: g, cast: false })
  }
  // зеркало в раме посреди полок
  k.box(0.92, 0.66, 0.02, M.oakD, -0.8, 0.98, ZB + 0.035, { parent: g })
  k.plane(0.82, 0.56, k.mat('#9aa6a8', { rough: 0.06, metal: 0.85 }), -0.8, 1.31, ZB + 0.048, { parent: g })
  k.bake(g)
  // бутылки ситро и стаканы на полках — копиями
  const bottle = (gg: THREE.Group, kk: Kit) => {
    kk.lathe(
      [
        [0, 0],
        [0.035, 0],
        [0.036, 0.16],
        [0.026, 0.2],
        [0.012, 0.25],
        [0.013, 0.28],
        [0, 0.28],
      ],
      kk.mat('#5a7a62', { rough: 0.15, metal: 0.1 }),
      0,
      0,
      0,
      { parent: gg },
    )
    kk.cyl(0.014, 0.014, 0.02, kk.mat('#b8261c', { rough: 0.5 }), 0, 0.275, 0, { parent: gg, seg: 8 })
  }
  const bottles: Place[] = []
  for (const y of [1.575, 1.975]) for (let x = shelfX0 + 0.15; x < shelfX1 - 0.1; x += 0.19) if (y > 1.9 || x < -1.35 || x > -0.25) bottles.push({ x, y, z: ZB + 0.15 })
  stamp(k, 'bf-bottle', bottle, bottles, k.root)
  const glassTpl = (gg: THREE.Group, kk: Kit) => {
    kk.cyl(0.032, 0.028, 0.1, kk.mat('#dfe6e2', { rough: 0.08, metal: 0.1 }), 0, 0, 0, { parent: gg, seg: 10 })
  }
  const glasses: Place[] = []
  for (let x = shelfX0 + 0.12; x < shelfX1 - 0.05; x += 0.09) glasses.push({ x, y: 2.375, z: ZB + 0.15 + (Math.round(x * 10) % 2) * 0.05 })
  stamp(k, 'bf-glass', glassTpl, glasses, k.root)
  // вывеска, часы, прейскурант
  k.box(2.9, 0.62, 0.03, M.oakD, -0.8, 2.72, ZB + 0.03, { parent: k.root })
  k.plane(2.8, 0.54, k.mat('#ffffff', { map: signTex(), rough: 0.6 }), -0.8, 3.03, ZB + 0.05)
  const clk = k.group(1.75, 2.75, ZB + 0.04)
  k.cyl(0.22, 0.22, 0.06, M.oakD, 0, 0, 0, { parent: clk, rx: 90, seg: 24 })
  const face = new THREE.Mesh(new THREE.CircleGeometry(0.18, 28), M.white)
  face.position.set(0, 0, 0.066)
  clk.add(face)
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2
    k.box(0.008, 0.03, 0.002, M.dark, Math.sin(a) * 0.15, Math.cos(a) * 0.15 - 0.015, 0.068, { parent: clk, cast: false, rz: -a / D2R })
  }
  // без десяти девять
  const hh = k.box(0.014, 0.1, 0.003, M.dark, 0, 0, 0.07, { parent: clk, cast: false })
  hh.rotation.z = (9 / 12 + 50 / 720) * Math.PI * 2
  const mm = k.box(0.01, 0.14, 0.003, M.dark, 0, 0, 0.073, { parent: clk, cast: false })
  mm.rotation.z = (50 / 60) * Math.PI * 2
  picture(k, priceTex(), 0.62, 0.82, -3.5, 2.15, ZB + 0.05, M.oakD, k.root)
  // плакат у двери
  picture(k, noticeTex(), 0.6, 0.4, -XW + 0.05, 1.95, -1.75, M.oakD, k.root, 90)
  // картинка над столиками
  picture(k, stillTex(), 0.72, 0.54, XW - 0.05, 2.1, -0.55, M.brass, k.root, -90)
}

/** Витрина: стеклянный ящик на стойке; внизу варенцы и бутерброды, на стеклянной полке — пирожные. */
function vitrina(k: Kit, M: Mats): void {
  const { x0, x1, z, d, h } = VIT
  const cx = (x0 + x1) / 2
  const w = x1 - x0
  const y0 = CH
  const g = k.group()
  // рамы
  k.box(w, 0.04, d, M.oakD, cx, y0, z, { parent: g })
  for (const sx of [x0 + 0.015, x1 - 0.015]) for (const sz of [z - d / 2 + 0.015, z + d / 2 - 0.015]) k.box(0.03, h, 0.03, M.brass, sx, y0, sz, { parent: g })
  for (const sz of [z - d / 2 + 0.015, z + d / 2 - 0.015]) k.box(w, 0.025, 0.03, M.brass, cx, y0 + h - 0.025, sz, { parent: g })
  for (const sx of [x0 + 0.015, x1 - 0.015]) k.box(0.03, 0.025, d, M.brass, sx, y0 + h - 0.025, z, { parent: g })
  // подносы: внизу — жесть, наверху — стекло полки
  k.box(w - 0.08, 0.012, d - 0.08, M.nickel, cx, y0 + 0.04, z, { parent: g, cast: false })
  k.bake(g)
  const glassBox = [
    k.plane(w - 0.03, h - 0.03, M.glass, cx, y0 + h / 2, z + d / 2 - 0.004, { parent: k.root }),
    k.plane(w - 0.03, d - 0.03, M.glass, cx, y0 + h - 0.006, z, { parent: k.root, rx: -90 }),
    k.plane(w - 0.06, d - 0.06, M.glass, cx, y0 + 0.24, z, { parent: k.root, rx: -90 }),
    k.plane(d - 0.03, h - 0.03, M.glass, x0 + 0.004, y0 + h / 2, z, { parent: k.root, ry: 90 }),
    k.plane(d - 0.03, h - 0.03, M.glass, x1 - 0.004, y0 + h / 2, z, { parent: k.root, ry: 90 }),
  ]
  for (const p of glassBox) p.renderOrder = 2
  // варенец: стаканы под бумажными шапочками, перевязанными ниткой
  const vPlaces: Place[] = []
  for (let i = 0; i < 7; i++) vPlaces.push({ x: x0 + 0.16 + i * 0.1, z: z + 0.1 - (i % 2) * 0.13, y: y0 + 0.052 })
  stamp(k, 'bf-varenec', varenecTpl(M, true), vPlaces, k.root)
  // бутерброды с колбасой и сдобные булки
  const bread = k.mat('#d8a868', { rough: 0.8 })
  const sausage = k.mat('#a8504a', { rough: 0.6 })
  for (let i = 0; i < 4; i++) {
    const bx = x1 - 0.65 + i * 0.13
    k.box(0.1, 0.018, 0.07, bread, bx, y0 + 0.052, z + 0.08, { parent: k.root })
    k.cyl(0.026, 0.026, 0.006, sausage, bx - 0.02, y0 + 0.07, z + 0.08, { parent: k.root, seg: 10, cast: false })
    k.cyl(0.026, 0.026, 0.006, sausage, bx + 0.025, y0 + 0.071, z + 0.085, { parent: k.root, seg: 10, cast: false })
  }
  for (let i = 0; i < 3; i++) k.ball(0.045, bread, x1 - 0.55 + i * 0.12, y0 + 0.08, z - 0.1, { parent: k.root, seg: 10, scale: [1.2, 0.7, 1] })
  // кремовые пирожные, «похожие на клумбочку», на верхней полке
  const pPlaces: Place[] = []
  for (let i = 0; i < 8; i++) pPlaces.push({ x: x0 + 0.17 + i * 0.22, z: z + (i % 2 ? -0.08 : 0.08), y: y0 + 0.245, turn: i * 40 })
  stamp(k, 'bf-pirozh', pirozhnoeTpl(), pPlaces, k.root)
}

/** Стакан варенца: стекло, кремовое содержимое с румяной пенкой, бумажная шапочка с ниткой (sealed). */
function varenecTpl(M: Mats, sealed: boolean): (g: THREE.Group, k: Kit) => void {
  return (g, k) => {
    k.cyl(0.03, 0.03, 0.098, k.mat('#e8d4b0', { rough: 0.55 }), 0, 0.002, 0, { parent: g, seg: 12 })
    k.cyl(0.0305, 0.0305, 0.012, k.mat('#a8703e', { rough: 0.6 }), 0, 0.09, 0, { parent: g, seg: 12 })
    k.cyl(0.034, 0.031, 0.108, M.glassT, 0, 0, 0, { parent: g, seg: 12 })
    if (sealed) {
      k.cyl(0.04, 0.038, 0.004, M.paper, 0, 0.108, 0, { parent: g, seg: 12 })
      const skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.039, 0.045, 0.03, 12, 1, true), M.paper)
      skirt.position.set(0, 0.095, 0)
      g.add(skirt)
      const string = new THREE.Mesh(new THREE.TorusGeometry(0.0432, 0.0024, 4, 18), k.mat('#b8261c', { rough: 0.8 }))
      string.rotation.x = Math.PI / 2
      string.position.set(0, 0.095, 0)
      g.add(string)
    }
  }
}

/** Кремовое пирожное — «похожее на клумбочку»: бисквитный корж, по кругу розочки крема и листики. */
function pirozhnoeTpl(): (g: THREE.Group, k: Kit) => void {
  return (g, k) => {
    k.cyl(0.04, 0.042, 0.028, k.mat('#c89a5c', { rough: 0.8 }), 0, 0, 0, { parent: g, seg: 14 })
    k.cyl(0.041, 0.041, 0.012, k.mat('#f2e8d2', { rough: 0.6 }), 0, 0.028, 0, { parent: g, seg: 14 })
    const pink = k.mat('#e8a4a4', { rough: 0.5 })
    const cream = k.mat('#f6efe0', { rough: 0.5 })
    const green = k.mat('#7a9a5a', { rough: 0.5 })
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2
      k.ball(0.011, i % 2 ? pink : cream, Math.cos(a) * 0.026, 0.045, Math.sin(a) * 0.026, { parent: g, seg: 8 })
      k.ball(0.006, green, Math.cos(a + 0.5) * 0.034, 0.042, Math.sin(a + 0.5) * 0.034, { parent: g, seg: 6, scale: [1.6, 0.5, 0.9] })
    }
    k.ball(0.013, k.mat('#d84a4a', { rough: 0.4 }), 0, 0.05, 0, { parent: g, seg: 8 })
  }
}

/** Никелированный самовар с заварным чайником на конфорке; поднос со стаканами в подстаканниках. */
function samovar(k: Kit, M: Mats): void {
  const [x, z] = SAMOVAR
  const g = k.group(x, CH, z)
  k.lathe(
    [
      [0, 0],
      [0.1, 0],
      [0.1, 0.02],
      [0.05, 0.06],
      [0.06, 0.1],
      [0.16, 0.2],
      [0.17, 0.32],
      [0.15, 0.42],
      [0.09, 0.46],
      [0.08, 0.5],
      [0.05, 0.52],
      [0, 0.52],
    ],
    M.nickel,
    0,
    0,
    0,
    { parent: g },
  )
  // ручки и кран
  for (const s of [-1, 1]) {
    const hnd = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.008, 6, 12, Math.PI), M.oakD)
    hnd.position.set(s * 0.17, 0.38, 0)
    hnd.rotation.z = s > 0 ? -Math.PI / 2 : Math.PI / 2
    g.add(hnd)
  }
  rod(k, [0, 0.18, 0.15], [0, 0.17, 0.24], 0.014, M.nickel, g, 8)
  k.cyl(0.012, 0.016, 0.04, M.nickel, 0, 0.12, 0.24, { parent: g, seg: 8 })
  k.box(0.04, 0.012, 0.012, M.oakD, 0, 0.2, 0.23, { parent: g })
  // заварной чайник
  k.lathe(
    [
      [0, 0],
      [0.05, 0],
      [0.075, 0.04],
      [0.07, 0.09],
      [0.03, 0.11],
      [0.012, 0.13],
      [0, 0.13],
    ],
    M.china,
    0,
    0.52,
    0,
    { parent: g },
  )
  rod(k, [0.06, 0.56, 0], [0.12, 0.62, 0], 0.01, M.china, g, 6)
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2
    k.ball(0.012, k.mat('#2e5a8a', { rough: 0.3 }), Math.cos(a) * 0.072, 0.58, Math.sin(a) * 0.072, { parent: g, seg: 6, cast: false })
  }
  // поднос со стаканами в подстаканниках
  const tr = k.group(x - 0.62, CH, z + 0.02)
  k.cyl(0.24, 0.24, 0.012, M.nickel, 0, 0, 0, { parent: tr, seg: 24 })
  k.bake(g)
  const places: Place[] = []
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2
    places.push({ x: x - 0.62 + Math.cos(a) * 0.14, z: z + 0.02 + Math.sin(a) * 0.14, y: CH + 0.012, turn: i * 70 })
  }
  stamp(k, 'bf-tea', teaGlassTpl(M, true), places, k.root)
  // сахарница
  k.lathe(
    [
      [0, 0],
      [0.045, 0],
      [0.06, 0.05],
      [0.055, 0.07],
      [0, 0.07],
    ],
    M.china,
    x - 1.0,
    CH,
    z + 0.12,
  )
}

/** Стакан чая в подстаканнике: чай янтарный (full) или пустой стакан. */
function teaGlassTpl(M: Mats, full: boolean): (g: THREE.Group, k: Kit) => void {
  return (g, k) => {
    k.lathe(
      [
        [0, 0],
        [0.034, 0],
        [0.036, 0.01],
        [0.03, 0.04],
        [0.036, 0.06],
        [0.034, 0.062],
      ],
      M.nickel,
      0,
      0,
      0,
      { parent: g },
    )
    const hnd = new THREE.Mesh(new THREE.TorusGeometry(0.026, 0.005, 5, 12, Math.PI * 1.1), M.nickel)
    hnd.position.set(0.042, 0.05, 0)
    hnd.rotation.z = -Math.PI / 2
    g.add(hnd)
    k.cyl(0.031, 0.028, 0.105, M.glassT, 0, 0.006, 0, { parent: g, seg: 12 })
    if (full) k.cyl(0.029, 0.027, 0.085, k.mat('#9a4a1a', { rough: 0.15 }), 0, 0.012, 0, { parent: g, seg: 12 })
    rod(k, [0.01, 0.05, 0.0], [0.02, 0.15, 0.01], 0.003, M.nickel, g, 4)
  }
}

// ───────────── зал: столики, стулья, фикус, вешалка ─────────────

interface Table1 {
  varenec: THREE.Group
  cap: THREE.Group
  capOff: THREE.Mesh
  spoon: THREE.Mesh
  content: THREE.Mesh
  crust: THREE.Mesh
  pirozh: THREE.Group
  crumbs: THREE.Group
  plate: THREE.Mesh
  tea: THREE.Group
  teaFull: THREE.Mesh
}

function hall(k: Kit, M: Mats): Table1 {
  const O = officeMats(k)
  const g = k.group()
  // мраморные столики на чугунных ножках
  for (const [x, z] of TABLES) {
    k.cyl(0.36, 0.36, 0.03, M.marble, x, 0.715, z, { parent: g, seg: 28 })
    k.cyl(0.03, 0.04, 0.66, M.iron, x, 0.05, z, { parent: g, seg: 10 })
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2 + 0.4
      const leg = k.box(0.04, 0.03, 0.3, M.iron, x + Math.sin(a) * 0.13, 0.0, z + Math.cos(a) * 0.13, { parent: g })
      leg.rotation.y = a
    }
  }
  // на дальнем столике — стаканы гостей
  k.bake(g)
  // стулья: у столика Ляписа — за ним (лицом к зрителю) и сбоку
  const chairs: Place[] = [
    { x: T1[0], z: T1[1] - 0.55, turn: 0 },
    { x: T1[0] + 0.58, z: T1[1] + 0.05, turn: -90 },
    { x: TABLES[1][0] - 0.55, z: TABLES[1][1], turn: 90 },
    { x: TABLES[1][0], z: TABLES[1][1] - 0.55, turn: 0 },
    { x: TABLES[2][0] - 0.55, z: TABLES[2][1], turn: 90 },
    { x: TABLES[2][0] + 0.55, z: TABLES[2][1], turn: -90 },
  ]
  stamp(k, 'bf-chair', bentChairTpl(O), chairs, k.root)
  stamp(k, 'bf-tea', teaGlassTpl(M, true), [
    { x: TABLES[2][0] - 0.18, z: TABLES[2][1] + 0.05, y: 0.745 },
    { x: TABLES[2][0] + 0.2, z: TABLES[2][1] - 0.04, y: 0.745 },
  ], k.root)
  // фикус в кадке у окна
  const f = k.group(XW - 0.42, 0, -3.1)
  k.cyl(0.24, 0.19, 0.42, M.oak, 0, 0, 0, { parent: f, seg: 12 })
  for (const y of [0.1, 0.32]) k.cyl(0.245, 0.245, 0.03, M.brass, 0, y, 0, { parent: f, seg: 12, cast: false })
  rod(k, [0, 0.4, 0], [0.04, 1.6, 0.02], 0.02, k.mat('#5a4a30', { rough: 0.9 }), f, 6)
  const leaf = k.mat('#3a5a32', { rough: 0.45 })
  for (let i = 0; i < 26; i++) {
    const a = i * 2.4
    const y = 0.7 + (i / 26) * 1.05
    const r = 0.18 + Math.sin(i * 1.3) * 0.06
    const lf = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), leaf)
    lf.scale.set(1.6, 0.25, 0.8)
    lf.position.set(Math.cos(a) * r, y, Math.sin(a) * r)
    lf.rotation.set(0.4, -a, 0.3)
    lf.castShadow = true
    f.add(lf)
  }
  k.bake(f)
  // вешалка и урна у двери
  stamp(k, 'bf-rack', coatRackTpl(O), [{ x: -XW + 0.42, z: -0.55 }], k.root)
  stamp(k, 'bf-urn', urnTpl(O), [{ x: -XW + 0.35, z: 1.75 }], k.root)
  // лампа под потолком: штанга и плафон
  rod(k, [0, H - 0.04, -0.6], [0, H - 0.7, -0.6], 0.008, M.iron, k.root, 5)
  k.ball(0.2, M.white, 0, H - 0.86, -0.6, { cast: false, seg: 16 })
  for (const x of [-2.9, 2.9]) {
    rod(k, [x, H - 0.04, -0.6], [x, H - 0.55, -0.6], 0.008, M.iron, k.root, 5)
    k.ball(0.15, M.white, x, H - 0.68, -0.6, { cast: false, seg: 14 })
  }

  // ── столик Ляписа: варенец, пирожное на тарелочке, чай ──
  const [vx, vy, vz] = VAR_AT
  const varenec = k.group(vx, vy, vz)
  const content = k.cyl(0.03, 0.03, 0.098, k.mat('#e8d4b0', { rough: 0.55 }), 0, 0.002, 0, { parent: varenec, seg: 12 })
  const crust = k.cyl(0.0305, 0.0305, 0.012, k.mat('#a8703e', { rough: 0.6 }), 0, 0.09, 0, { parent: varenec, seg: 12 })
  k.cyl(0.034, 0.031, 0.108, M.glassT, 0, 0, 0, { parent: varenec, seg: 12 })
  const cap = k.group(0, 0, 0, { parent: varenec })
  k.cyl(0.04, 0.038, 0.004, M.paper, 0, 0.108, 0, { parent: cap, seg: 12 })
  const skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.039, 0.045, 0.03, 12, 1, true), M.paper)
  skirt.position.set(0, 0.095, 0)
  skirt.castShadow = true
  cap.add(skirt)
  const string = new THREE.Mesh(new THREE.TorusGeometry(0.0432, 0.0024, 4, 18), k.mat('#b8261c', { rough: 0.8 }))
  string.rotation.x = Math.PI / 2
  string.position.set(0, 0.095, 0)
  cap.add(string)
  // снятая бумажка — смятым кружком рядом
  const capOff = k.ball(0.03, M.paper, vx - 0.08, vy + 0.012, vz + 0.07, { seg: 8, scale: [1.2, 0.35, 1] })
  // ложечка в стакане
  const spoon = rod(k, [0.0, 0.06, 0.0], [0.012, 0.16, 0.02], 0.003, M.nickel, varenec, 4)
  const [px, py, pz] = PIR_AT
  const plate = k.cyl(0.075, 0.06, 0.012, M.china, px, py, pz, { seg: 20 })
  const pirozh = k.group(px, py + 0.012, pz, { ry: 20 })
  pirozhnoeTpl()(pirozh, k)
  const crumbs = k.group(px, py + 0.012, pz)
  for (let i = 0; i < 6; i++) k.ball(0.005, k.mat('#c89a5c', { rough: 0.8 }), Math.sin(i * 2.1) * 0.035, 0.004, Math.cos(i * 1.7) * 0.03, { parent: crumbs, seg: 5, cast: false })
  k.ball(0.008, k.mat('#f6efe0', { rough: 0.5 }), 0.02, 0.005, -0.01, { parent: crumbs, seg: 6, cast: false, scale: [1.5, 0.4, 1] })
  const [tx, ty, tz] = TEA_AT
  const tea = k.group(tx, ty, tz, { ry: -30 })
  teaGlassTpl(M, false)(tea, k)
  const teaFull = k.cyl(0.029, 0.027, 0.085, k.mat('#9a4a1a', { rough: 0.15 }), 0, 0.012, 0, { parent: tea, seg: 12 })
  // блюдце с кусочками сахара
  k.cyl(0.06, 0.05, 0.01, M.china, tx + 0.02, ty, tz + 0.13, { seg: 18 })
  for (let i = 0; i < 3; i++) k.box(0.016, 0.014, 0.016, M.white, tx + 0.0 + i * 0.022, ty + 0.01, tz + 0.13 + (i % 2) * 0.01, { ry: i * 20, cast: false })
  return { varenec, cap, capOff, spoon, content, crust, pirozh, crumbs, plate, tea, teaFull }
}

// ───────────── люди ─────────────

type Act = '' | 'keys' | 'serve' | 'eat' | 'sip' | 'talk' | 'look'

interface Spot {
  x: number
  z: number
  turn: number
  pose?: Pose
  act?: Act
  from?: P2
  via?: P2[]
  speed?: number
  snap?: boolean
  vanish?: boolean
  /** Чай в руке. */
  cup?: boolean
}

interface Actor {
  id: string
  look: typeof LYAPIS
  spots: Record<string, Spot>
  /** Место по флагам, если флага с именем куклы нет. */
  auto?: (f: Flags) => string
}

const STAND: Pose = { legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], sit: false, lean: 0, twist: 0, bow: 0, head: [0, 0, 0], armL: ARMS.down, armR: ARMS.down }
const SIT: Pose = { sit: true, seat: 0.46, legL: [88, 6, 86, 0], legR: [88, 6, 86, 0], armL: ARMS.lap, armR: ARMS.lap, lean: 0, twist: 0, bow: 0, head: [0, 0, 0] }
const EAT: Arm = [52, -8, 70, -30]
const CUP: Arm = [62, -26, 128, -40]

const st = (x: number, z: number, turn: number, pose: Pose = {}, more: Partial<Spot> = {}): Spot => ({ x, z, turn, pose: { ...STAND, ...pose }, ...more })
const sit = (x: number, z: number, turn: number, pose: Pose = {}, more: Partial<Spot> = {}): Spot => ({ x, z, turn, pose: { ...SIT, ...pose }, ...more })

const DOOR_IN: P2 = [-XW - 0.6, (DOOR.z0 + DOOR.z1) / 2]
const DOOR_AT: P2 = [-XW + 0.45, (DOOR.z0 + DOOR.z1) / 2]
const L_SEAT: P2 = [T1[0], T1[1] - 0.55]

const ACTORS: Actor[] = [
  {
    id: 'lyapis',
    look: LYAPIS,
    spots: {
      vhod: st(-2.62, -1.45, -150, { armL: ARMS.down, armR: [20, -6, 30, 0], head: [0, -4, 0] }, { from: DOOR_IN, via: [DOOR_AT], speed: 0.95 }),
      kassa: st(-2.62, -1.45, -150, { armR: [64, -10, 30, -10], armL: ARMS.down, head: [0, 6, 0] }, { act: 'look' }),
      vitrina: st(-1.3, -1.48, 180, { armR: [58, -12, 40, -16], armL: [30, -10, 40, -10], head: [0, 10, 0] }, { act: 'look' }),
      stol: sit(L_SEAT[0], L_SEAT[1], 0, { seat: 0.46, armL: [40, -6, 60, -26], armR: [40, -6, 60, -26], head: [0, 14, 0] }, { from: [-1.2, -1.4], via: [[0.6, -0.9], [L_SEAT[0] - 0.6, L_SEAT[1]]] }),
      est: sit(L_SEAT[0], L_SEAT[1], 0, { seat: 0.46, armL: [40, -6, 60, -26], armR: EAT, bow: 10, head: [0, 22, 0] }, { act: 'eat' }),
      open: sit(L_SEAT[0], L_SEAT[1], 0, { seat: 0.46, armL: [56, 8, 74, -20], armR: [58, -12, 78, -30], bow: 12, head: [-8, 26, 0] }),
      chai: sit(L_SEAT[0], L_SEAT[1], 0, { seat: 0.46, armL: [40, -6, 60, -26], armR: CUP, bow: -4, head: [0, -10, 0] }, { act: 'sip', cup: true }),
      uhod: st(DOOR_IN[0], DOOR_IN[1], -90, {}, { via: [[L_SEAT[0] - 0.6, L_SEAT[1]], [0.4, -0.6], DOOR_AT], speed: 0.85, vanish: true }),
    },
  },
  {
    id: 'kassir',
    look: KASSIRSHA,
    spots: { kassa: st(KASSA[0] - 0.62, KASSA[2] - 0.05, 90, { armL: [62, -10, 40, -10], armR: [66, -16, 46, -12], bow: 8, head: [0, 18, 0] }, { act: 'keys' }) },
    auto: () => 'kassa',
  },
  {
    id: 'bufet',
    look: BUFETCHICA,
    spots: {
      stoit: st(-1.2, -2.96, 0, { armL: ARMS.front, armR: ARMS.front, head: [0, 6, 0] }, {}),
      serve: st(-1.3, -2.96, 0, { armL: [40, -10, 50, -20], armR: [70, -10, 30, -10], bow: 10, head: [0, 18, 0] }, { act: 'serve' }),
      samovar: st(0.4, -2.96, 30, { armL: ARMS.down, armR: [70, -6, 30, 0], bow: 6, head: [0, 14, 0] }, {}),
    },
    auto: (f) => (f.lyapis === 'vitrina' ? 'serve' : f.lyapis === 'chai' ? 'samovar' : 'stoit'),
  },
  {
    id: 'gost1',
    look: POMSCHET,
    spots: { tea: sit(TABLES[2][0] - 0.55, TABLES[2][1], 90, { armL: ARMS.lap, armR: [52, -12, 76, -30], bow: 6, head: [0, 8, 0] }, { act: 'sip' }) },
    auto: (f) => (f.gosti === '0' ? '' : 'tea'),
  },
  {
    id: 'gost2',
    look: TELEFONISTKA,
    spots: { tea: sit(TABLES[2][0] + 0.55, TABLES[2][1], -90, { armL: ARMS.lap, armR: [40, -10, 64, -26], head: [0, 4, 0] }, { act: 'talk' }) },
    auto: (f) => (f.gosti === '0' ? '' : 'tea'),
  },
]

interface Live {
  a: Actor
  d: Doll
  cur: string
  seq: number
  act: Act
  ready: boolean
  rest: Record<string, number>
  spot: Spot | null
  phase: number
}

function people(k: Kit, M: Mats, K: Kassa, T: Table1, views: Record<string, View3D>, door: THREE.Group): void {
  const live: Live[] = ACTORS.map((a, i) => {
    const first = Object.values(a.spots)[0]
    const d = doll(k, a.look, first.x, first.z, { ...STAND, ...(first.pose ?? {}), turn: first.turn })
    d.root.visible = false
    return { a, d, cur: '?', seq: 0, act: '', ready: false, rest: {}, spot: null, phase: i * 1.37 }
  })
  k.talker('lyapis', live[0].d)
  const byId = new Map(live.map((l) => [l.a.id, l]))
  if (import.meta.env.DEV) (window as unknown as { __bf: unknown }).__bf = { live, views }
  const ly = byId.get('lyapis')!
  // стакан чая в руке Ляписа
  const cupHand = new THREE.Group()
  {
    const s = ly.d.h / 1.75
    teaGlassTpl(M, true)(cupHand, k)
    cupHand.position.set(0, -0.1 * s, 0.05 * s)
    cupHand.rotation.set(-0.3, 0, 0)
    cupHand.visible = false
    ly.d.armR.c.add(cupHand)
  }
  let doorTarget = 0
  const doorPulse = () => {
    doorTarget = -1.25
    window.setTimeout(() => (doorTarget = 0), 1500)
  }

  const go = (l: Live, key: string, instant: boolean) => {
    if (key === l.cur) return
    const prevVisible = l.d.root.visible && !!l.spot
    l.cur = key
    const my = ++l.seq
    const sp = key && key !== '0' ? (l.a.spots[key] ?? null) : null
    l.spot = sp
    l.ready = false
    l.act = ''
    const d = l.d
    if (l === ly) cupHand.visible = !!sp?.cup
    if (!sp) {
      d.root.visible = false
      return
    }
    const pose = { ...STAND, ...(sp.pose ?? {}) }
    const settle = () => {
      l.rest = { ...d.v }
      l.act = sp.act ?? ''
      l.ready = true
    }
    if (instant || sp.snap || (!prevVisible && !sp.from)) {
      if (sp.vanish) {
        d.root.visible = false
        return
      }
      d.root.visible = true
      d.place(sp.x, sp.z, sp.turn)
      d.set({ ...pose, turn: sp.turn })
      settle()
      return
    }
    const start: P2 = prevVisible ? [d.root.position.x, d.root.position.z] : sp.from!
    if (!prevVisible) d.place(start[0], start[1])
    if (Math.hypot(start[0] - sp.x, start[1] - sp.z) < 0.2 && !sp.via) {
      d.root.visible = true
      void d.pose({ ...pose, turn: sp.turn }, 0.5).then(() => {
        if (l.seq === my) settle()
      })
      return
    }
    d.root.visible = true
    d.set({ ...STAND, turn: d.v.turn })
    const pts: P2[] = [...(sp.via ?? []), [sp.x, sp.z]]
    if (pts.some((p) => p[0] < -XW + 0.6) || start[0] < -XW) doorPulse()
    const step = async (i: number): Promise<void> => {
      if (l.seq !== my) return
      if (i >= pts.length) {
        if (sp.vanish) {
          d.root.visible = false
          return
        }
        await d.pose({ ...pose, turn: sp.turn }, 0.5)
        if (l.seq === my) settle()
        return
      }
      await d.walkTo(pts[i][0], pts[i][1], sp.speed ?? 1.0)
      return step(i + 1)
    }
    void step(0)
  }

  /** Кадр Ляписа — по месту, где он стоит или сидит. */
  const frame = () => {
    const sp = ly.spot
    if (!sp) return
    const seated = !!sp.pose?.sit
    views.lyapis = { at: [sp.x, seated ? 0.95 : 1.2, sp.z + 0.2], w: 2.4, h: 1.8, pitch: seated ? 8 : 4 }
  }

  let first = true
  k.flagHooks.push((f: Flags) => {
    const instant = first || (import.meta.env.DEV && !!(window as unknown as { __bfNoWalk?: boolean }).__bfNoWalk)
    first = false
    for (const l of live) go(l, f[l.a.id] ?? l.a.auto?.(f) ?? '', instant)
    // чеки на стойке
    const ch = f.cheki === '1'
    K.checks.forEach((c, i) => {
      c.visible = ch
      if (ch) checkRest(c, i)
    })
    // столик Ляписа
    const e = f.eda ?? ''
    const on = e !== ''
    T.varenec.visible = on
    T.plate.visible = on
    T.tea.visible = on && f.lyapis !== 'chai'
    T.cap.visible = e === 'stoit'
    T.capOff.visible = on && e !== 'stoit'
    T.spoon.visible = e !== 'stoit'
    const eaten = e === 'syel' || e === 'vypil'
    T.content.scale.y = eaten ? 0.18 : 1
    T.crust.visible = !eaten
    T.pirozh.visible = on && !eaten
    T.crumbs.visible = eaten
    T.teaFull.visible = e !== 'vypil'
    frame()
  })

  // эффект «Никелированная касса сыграла матчиш и выбросила три чека»
  k.fx('matchish', 3.2, (p) => {
    const t = p * 3.2
    // клавиши — в ритме матчиша
    K.keys.forEach((m, i) => {
      const beat = Math.floor(t * 4)
      const hit = t < 1.6 && (beat * 7 + 3) % K.keys.length === i ? Math.sin((t * 4 - beat) * Math.PI) : 0
      m.position.y = (m.userData.y0 as number) - hit * 0.016
    })
    // флажки цифр выскакивают по одному
    K.flags.forEach((m, i) => {
      const q = Math.min(1, Math.max(0, (t - 0.4 - i * 0.25) / 0.2))
      m.position.y = (m.userData.y0 as number) + q * 0.085
    })
    // звонок дрожит, рукоятка проворачивается
    K.bell.rotation.x = t > 1.4 && t < 2.0 ? Math.sin(t * 90) * 0.15 : 0
    K.crank.rotation.x = -Math.min(1, Math.max(0, (t - 1.2) / 0.5)) * Math.PI * 2
    // ящик выскакивает к кассирше
    const dq = Math.min(1, Math.max(0, (t - 1.7) / 0.15))
    K.drawer.position.z = -dq * 0.2
    // три чека выползают из щели и ложатся на стойку
    K.checks.forEach((c, i) => {
      const q = (t - 2.0 - i * 0.35) / 0.35
      if (q < 0) {
        c.visible = false
        return
      }
      c.visible = true
      const u = Math.min(1, q)
      if (u < 0.6) {
        const v = u / 0.6
        c.position.set(-0.24 - v * 0.07, 0.36 - v * 0.06, 0.1 + i * 0.01)
        c.rotation.set(0, Math.PI / 2, 0)
      } else {
        checkRest(c, i)
      }
    })
  })

  k.anim((t, dt) => {
    door.rotation.y += (doorTarget - door.rotation.y) * Math.min(1, dt * 4)
    for (const l of live) {
      if (!l.ready || !l.d.root.visible) continue
      const v = l.d.v
      const r = l.rest
      const p = l.phase
      switch (l.act) {
        case 'keys':
          v.armR2 = r.armR2 + Math.max(0, Math.sin(t * 5 + p)) * 10
          v.armL2 = r.armL2 + Math.max(0, Math.sin(t * 4.3 + p + 1)) * 6
          break
        case 'serve':
          v.armR0 = r.armR0 + Math.sin(t * 1.6 + p) * 10
          v.headY = r.headY + Math.sin(t * 0.8 + p) * 10
          break
        case 'eat': {
          // ложечка — ко рту и обратно
          const q = Math.max(0, Math.sin(t * 2.2 + p))
          v.armR0 = r.armR0 + q * 26
          v.armR2 = r.armR2 + q * 48
          v.headX = r.headX - q * 10
          break
        }
        case 'sip':
          v.armR2 = r.armR2 + Math.max(0, Math.sin(t * 0.9 + p)) * 12
          v.headX = r.headX - Math.max(0, Math.sin(t * 0.9 + p)) * 6
          break
        case 'talk':
          v.armR0 = r.armR0 + Math.sin(t * 1.9 + p) * 8
          v.headY = r.headY + Math.sin(t * 0.7 + p) * 12
          break
        case 'look':
          v.headY = r.headY + Math.sin(t * 0.6 + p) * 14
          break
      }
    }
  })
}

// ───────────── дверь из коридора ─────────────

function entryDoor(k: Kit, M: Mats): THREE.Group {
  // петли у переднего косяка: полотно открывается внутрь буфета
  const pivot = k.group(-XW - 0.05, 0, DOOR.z1 - 0.02)
  const w = DOOR.z1 - DOOR.z0 - 0.04
  const leaf = k.group(0, 0, 0, { parent: pivot })
  k.box(0.045, DOOR.h - 0.02, w, M.door, 0.0, 0, -w / 2, { parent: leaf })
  // верх застеклён, по стеклу — «БУФЕТ»
  k.box(0.05, 0.05, w - 0.12, M.doorD, 0.0, 1.25, -w / 2, { parent: leaf })
  const gl = k.plane(w - 0.16, 0.85, M.glass, 0.026, 1.75, -w / 2, { parent: leaf, ry: 90 })
  gl.renderOrder = 2
  k.box(0.012, 0.85, 0.06, M.doorD, 0.02, 1.32, -w / 2, { parent: leaf, cast: false })
  k.ball(0.028, M.brass, 0.05, 1.0, -w + 0.1, { parent: leaf, seg: 8 })
  return pivot
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  // утро: низкое солнце из окон во двор (справа), тёплый блик на плитке
  morning: {
    sky: ['#a6bcc8', '#d8dcd4', '#f0e6cc'],
    sun: { dir: [0.86, 0.42, 0.28], color: '#ffe6bc', power: 3.0 },
    hemi: { sky: '#e6dfcc', ground: '#6a5644', power: 1.0 },
    fog: { color: '#ded6c2', density: 0.004 },
    exposure: 1.22,
    sat: 0.46,
    clouds: { color: '#fffaf2', opacity: 0.3 },
    ink: '#1e160e',
    paper: '#f0e2c4',
    vignette: 0.42,
  },
  day: {
    sky: ['#a9bcc6', '#d6d8cc', '#efe6cc'],
    sun: { dir: [0.7, 0.62, 0.3], color: '#fff0d4', power: 3.3 },
    hemi: { sky: '#ece2c8', ground: '#6a5640', power: 1.1 },
    fog: { color: '#e2d8c0', density: 0.0035 },
    exposure: 1.2,
    sat: 0.46,
    clouds: { color: '#fffaf0', opacity: 0.35 },
    ink: '#22160c',
    paper: '#f2e2c0',
    vignette: 0.42,
  },
}

// ───────────── виды ─────────────

const views: Record<string, View3D> = {
  wide: { at: [0.0, 1.45, -0.6], w: 9.8, h: 5.0, pitch: 6 },
  vhod: { at: [-3.6, 1.3, -0.2], w: 3.6, h: 2.9, yaw: 32, pitch: 3 },
  kassa: { at: [KASSA[0] - 0.05, KASSA[1] + 0.3, KASSA[2]], w: 1.2, h: 1.0, yaw: 24, pitch: 12 },
  vitrina: { at: [(VIT.x0 + VIT.x1) / 2, CH + 0.2, VIT.z], w: 2.3, h: 1.4, pitch: 14 },
  prilavok: { at: [-1.6, 1.45, -2.2], w: 5.6, h: 3.4, pitch: 5 },
  zal: { at: [2.9, 1.25, -0.4], w: 4.8, h: 3.3, pitch: 6 },
  stol: { at: [T1[0], 0.82, T1[1] + 0.05], w: 1.1, h: 0.85, pitch: 36 },
  varenec: { at: [VAR_AT[0] + 0.05, VAR_AT[1] + 0.12, VAR_AT[2] - 0.12], w: 0.75, h: 0.6, pitch: 22 },
  pirozhnoe: { at: [PIR_AT[0], PIR_AT[1] + 0.04, PIR_AT[2]], w: 0.34, h: 0.28, pitch: 38 },
  chai: { at: [T1[0], 1.05, T1[1] - 0.1], w: 2.0, h: 1.6, pitch: 8 },
  lyapis: { at: [-2.62, 1.2, -1.25], w: 2.4, h: 1.8, pitch: 4 },
}

export const bufet3d: Scene3D = {
  id: 'bufet',
  title: 'Буфет Дома народов',
  fov: 30,
  shadow: { center: [0, 1.2, -0.8], size: 7 },
  cast: [LYAPIS, KASSIRSHA, BUFETCHICA, POMSCHET, TELEFONISTKA],
  defaultTime: 'morning',
  times,
  build(k) {
    const M = mats(k)
    shell(k, M)
    finish(k, M)
    floors(k, M)
    counter(k, M)
    const K = kassa(k, M)
    vitrina(k, M)
    samovar(k, M)
    const T1s = hall(k, M)
    const door = entryDoor(k, M)
    people(k, M, K, T1s, views, door)
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(bufet3d.hotspots)) k.ball(0.02, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
    // софиты спереди и свет из окон
    const fills = [
      new THREE.PointLight(new THREE.Color('#fff1dc'), 26, 18, 1.2),
      new THREE.PointLight(new THREE.Color('#fff1dc'), 22, 18, 1.2),
    ]
    fills[0].position.set(-3.0, 2.6, 6.0)
    fills[1].position.set(3.0, 2.6, 6.0)
    for (const l of fills) k.root.add(l)
    const win = new THREE.PointLight(new THREE.Color('#ffe8c4'), 10, 9, 1.4)
    win.position.set(XW - 0.6, 2.2, -0.6)
    k.root.add(win)
  },
  views,
  hotspots: {
    kassa: [KASSA[0], KASSA[1] + 0.42, KASSA[2] + 0.1],
    varenec: [VAR_AT[0], VAR_AT[1] + 0.11, VAR_AT[2]],
    pirozhnoe: [PIR_AT[0], PIR_AT[1] + 0.06, PIR_AT[2]],
  },
}
