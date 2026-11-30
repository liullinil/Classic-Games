// Арбат воскресным днём — в объёме (глава XVII «Уважайте матрацы, граждане!»).
// «Был тот час воскресного дня, когда счастливцы везут по Арбату с рынка матрацы. Молодожены и советские середняки —
// главные покупатели пружинных матрацев. Они везут их стоймя и обнимают обеими руками. Да как им не обнимать голубую,
// в лоснящихся цветочках, основу своего счастья!»
//
// Три участка стоят вдоль оси X далеко друг от друга, у каждого свой задник; зритель смотрит из +Z в −Z.
//   A. Арбат (x ≈ 0): булыжная мостовая с трамвайным путём, ближний тротуар (у зрителя) и дальний; по дальней
//      стороне — дома с лавками: «МОССЕЛЬПРОМ», «ПОЧТА · ТЕЛЕГРАФ» (за большим окном — «высокая конторка телеграфа»,
//      у которой «творит» поэт, «задерживая деловых матрацевладельцев, пришедших отправлять телеграммы»), «ЧАСЫ
//      П. БУРЕ» с уличными часами («Под мягкий звон часов Буре…»), «БУЛОЧНАЯ», «ГАСТРОНОМИЯ», «АПТЕКА»; за домами —
//      колокольня Николы Явленного; в конце улицы — ворота «СМОЛЕНСКИЙ РЫНОК» и ряд матрацев у ворот: продавец,
//      середняк пробует пружины. По мостовой — извозчики с седоками, обнявшими матрацы, и трамвай «4».
//   D. Комната матрацевладельца (x ≈ 90), в разрезе: «Матрац ломает жизнь человеческую». Сперва в ней только
//      матрац; потом «приходит финагент и девушки»; их «заменяет жена и примус «Ювель № 1»»; матрацу «нужна этажерка»,
//      «стол на глупых тумбах», «занавесей, портьер и кухонной посуды», «рубель и скалку», «ковра», «пеленки
//      и колясочку».
//   E. Музей-особняк (x ≈ 180), в разрезе: «Эти люди бродят по ослепительным залам, завистливо рассматривают
//      расписные потолки, трогают руками то, что трогать воспрещено»: парадная лестница «с мраморными изваяниями на
//      площадках», белый зал с расписным плафоном, стеной, «расписанной французом Пюви де Шаванном», камином
//      с фарфором, «столовая, обшитая дубовой панелью» с резным буфетом. Видения «особой категории»: лакеи на лестнице,
//      дрова для камина, «бывший хозяин-купец» за обедом.
//
// Время: sunday (воскресный день, по умолчанию) · night («По ночам он издает звон падающего мяча»).
// Флаги:
//   liza  = run — Лиза бежит по ближнему тротуару Арбата;
//   fcab  = couple | poet — извозчик у тротуара: молодожёны, обнявшие матрац, или поэт с матрацем;
//   poet  = cling («с ужасом прижимаясь к его мягкому брюху») | recoil («отшатываясь») | threat («Я убью тебя, матрац!»);
//   respect = 1 — прохожие приподнимают шляпы перед матрацевладельцами;
//   poor  = 1 — «человек, лишенный матраца»: поэт пешком, девушки смеются, шофер такси кричит вдогонку;
//   tele  = 1 — поэт у конторки телеграфа, за ним — очередь деловых матрацевладельцев;
//   cabs  = 0 — остановить извозчиков на мостовой;   tram = 0 — без трамвая;
//   room  = 1…8 — комната: 1 матрац · 2 финагент и девушки · 3 жена и примус · 4 этажерка и стол на тумбах ·
//           5 занавеси, портьеры, посуда · 6 рубель и скалка · 7 ковёр · 8 дети, пеленки, колясочка;
//   sleep = 1 — матрацевладелец спит на матраце;   fin = out — финагент уходит;   push = 1 — матрац толкает человека;
//   force = 1 — «некая сила, притягательная и до сих пор не исследованная»: матрац светится;
//   kat   = ceil | touch | count | stair | kamin | oak | mid — где «особая категория людей» (и что делает);
//   tour  = 1 — экскурсия марширует по залам;   ghost = lackeys | wood | merchant — видения.
// Эффекты: zvon — пружины звенят (матрацы подпрыгивают, вылетают ноты); ball — «звон падающего мяча».
// Виды мест: wide, arbat, rynok, cab, matrac, respect, lizarun, poor, telegraf, verse, room, roommatrac, sleep, door,
//   juvel, etazherka, rubel, kover, kids, push, museum, hall, plafond, touch, mural, stair, kamin, oak, kupec, tour.
// Виды говорящих (matrac, poet17, lyudi) пересчитываются по флагам. Живые виды (liveViews): кадры cab, matrac, poet17,
// respect идут за подъезжающей пролёткой, lizarun — за бегущей Лизой.
// (Разработка: ?hotdbg — красные бусины на местах меток.)

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, dollMaterial, type Doll, type Pose } from '../../../src/stage3d/doll'
import { type Flags, type Kit, type V3 } from '../../../src/stage3d/kit'
import { canvasTex, planks, plaster, roofTin, signTex, softDisc, speckle, stains, wallpaper } from '../../../src/stage3d/textures'
import { LIZA_CAP } from './cast'
import { IZVOZCHIK16, LOTOCHNIK, PORTFEL, PROHOZHIE } from './cast/ch16'
import { DEVUSHKA, FINAGENT, KUPEC, LAKEI, MOLODAYA, MOLODOY, POET, REBENOK, SEREDNYACHKA, SEREDNYAK, SHOFER } from './cast/ch17'
import { BORODACH, EKSKURS, GID, POSETITELI } from './cast/ch18'
import { CAB_HORSE, CAB_HORSE_GREY, cab, rollCab, type Cab } from './parts/cab'
import { hole, rep, sash, slab, tm, wallX, wallZ } from './parts/cutaway'
import { seatLegs, tintDoll } from './parts/luggage'
import { tourer, type Car } from './parts/parade'
import { drape, marbleTex, rod, soft, taper, type P2 } from './parts/shapes'
import { board, cameraRig, cobbleTex, Cue, slabTex, stoneHouse } from './parts/town'

const D2R = Math.PI / 180
const INK = '#1c1915'
const RED = '#c8321f'
const CREAM = '#efe4c8'
const SERIF = "'Old Standard TT', Georgia, serif"
const SANS = "'Oswald Variable', 'Oswald', 'Arial Narrow', sans-serif"

const clamp01 = (x: number) => Math.min(1, Math.max(0, x))

// ───────────── участки ─────────────

const XA = 0
const XD = 90
const XE = 180

/** Арбат: мостовая z ∈ [−9, −1], ближний тротуар до +3.5, дальний — до фасадов (z = −12). */
const ROAD = { z0: -9, z1: -1 }
const FAC_Z = -12
/** Полосы езды: вправо (+X) — ближняя, влево — дальняя; трамвайный путь посередине. */
const LANE_R = -3.75
const LANE_L = -7.2
const TRACK_Z = -5.0
/** Извозчик у тротуара — с молодожёнами или с поэтом. */
const FCAB = { x: -1.6, z: -1.95 }
/** Телеграф: левый край фасада и ширина. */
const TG = { x0: -20, w: 10 }
/** Ворота рынка. */
const MKT = { x0: 21, x1: 31 }
/** Матрац: длина, ширина, толщина. */
const ML = 1.9
const MW = 0.85
const MH = 0.24

/** Комната матрацевладельца. */
const R = { x0: XD - 3.2, x1: XD + 3.2, zb: -4.4, zf: 1.0, h: 3.3 }
const R_WIN = { x: XD + 2.15, w: 1.2, y0: 0.85, h: 1.6 }
const R_DOOR = { z0: -2.7, z1: -1.7, h: 2.2 }
const R_MAT = { x: XD - 0.3, z: -3.88, legs: 0.16 }

/** Музей-особняк: лестничный зал, белый зал, столовая. */
const E = { zb: -7, zf: 1.2, h: 6.4, s0: XE - 13, s1: XE - 6.2, h0: XE - 5.8, h1: XE + 5.8, d0: XE + 6.2, d1: XE + 13, dh: 4.8 }
/** Лестница: двадцать ступеней вдоль задней стены, слева направо; площадка — справа. */
const ST = { x0: XE - 12.4, n: 20, run: 0.25, rise: 0.15, z0: -6.85, z1: -5.25 }
const ST_TOP = ST.x0 + ST.n * ST.run
const stairY = (x: number) => clamp01((x - ST.x0) / (ST.n * ST.run)) * ST.n * ST.rise
const KAMIN = { x: XE + 3.3, z: E.zb }
const VASE = { x: XE - 1.5, z: -2.7 }

// ───────────── помощники ─────────────

function point(k: Kit, p: V3, color: string, power: number, dist: number, decay = 1.2): THREE.PointLight {
  const l = new THREE.PointLight(new THREE.Color(color), power, dist, decay)
  l.position.set(...p)
  k.root.add(l)
  return l
}

function fit(ctx: CanvasRenderingContext2D, text: string, cx: number, cy: number, size: number, maxW: number, o: { weight?: number; color?: string; font?: string; italic?: boolean } = {}): void {
  ctx.save()
  ctx.font = `${o.italic ? 'italic ' : ''}${o.weight ?? 700} ${size}px ${o.font ?? SANS}`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  const tw = ctx.measureText(text).width
  ctx.translate(cx, cy)
  ctx.scale(Math.min(1, maxW / Math.max(1, tw)), 1)
  ctx.fillStyle = o.color ?? INK
  ctx.fillText(text, 0, 0)
  ctx.restore()
}

/** Полупрозрачный двойник куклы — видение. */
const ghosts = new Map<string, THREE.MeshStandardMaterial>()
function ghostDoll(d: Doll): void {
  const base = dollMaterial()
  let m = ghosts.get(base.uuid)
  if (!m) {
    m = base.clone()
    m.onBeforeCompile = base.onBeforeCompile
    m.customProgramCacheKey = base.customProgramCacheKey
    m.transparent = true
    m.opacity = 0.5
    m.depthWrite = false
    m.color.set('#f6eedc')
    m.emissive.set('#6a6254')
    ghosts.set(base.uuid, m)
  }
  const mm = m
  d.root.traverse((o) => {
    if (o instanceof THREE.Mesh && o.material === base) {
      o.material = mm
      o.castShadow = false
    }
  })
}

// ───────────── фактуры ─────────────

/** «Голубая, в лоснящихся цветочках» дерюга матраца: стёжка ромбом, крупные светлые цветы. Повтор — 0,5 м. */
function matracTex(): THREE.CanvasTexture {
  return canvasTex('arb-matrac', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#5a82bc'
    ctx.fillRect(0, 0, w, h)
    for (let y = 0; y < h; y += 2) {
      ctx.fillStyle = `rgba(16,28,60,${0.05 + rnd() * 0.05})`
      ctx.fillRect(0, y, w, 1)
    }
    // стёжка ромбом
    ctx.strokeStyle = 'rgba(20,34,70,0.45)'
    ctx.lineWidth = 2
    for (let i = -4; i <= 8; i++) {
      ctx.beginPath()
      ctx.moveTo(i * 64, 0)
      ctx.lineTo(i * 64 + h, h)
      ctx.moveTo(i * 64, 0)
      ctx.lineTo(i * 64 - h, h)
      ctx.stroke()
    }
    const flower = (cx: number, cy: number, r: number) => {
      ctx.fillStyle = '#284670'
      for (const a of [0.6, 2.4, 4.2]) {
        ctx.beginPath()
        ctx.ellipse(cx + Math.cos(a) * r * 1.25, cy + Math.sin(a) * r * 1.25, r * 0.75, r * 0.32, a, 0, Math.PI * 2)
        ctx.fill()
      }
      for (let p = 0; p < 5; p++) {
        const a = p * 1.2566 + 0.3
        ctx.fillStyle = '#e2ecf8'
        ctx.beginPath()
        ctx.ellipse(cx + Math.cos(a) * r * 0.55, cy + Math.sin(a) * r * 0.55, r * 0.5, r * 0.32, a, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.fillStyle = '#f4e8b8'
      ctx.beginPath()
      ctx.arc(cx, cy, r * 0.24, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = 'rgba(255,255,255,0.85)'
      ctx.beginPath()
      ctx.ellipse(cx - r * 0.35, cy - r * 0.4, r * 0.22, r * 0.12, -0.6, 0, Math.PI * 2)
      ctx.fill()
    }
    // цветы — в середине ромбов стёжки
    for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) flower(i * 64 + (j % 2) * 32 + 16, j * 64 + 32, 15)
    stains(ctx, w, h, rnd, 4, 0.1, 0.35)
  })
}

/** Матрасный тик в красную полоску (на рынке — для разнообразия). */
function tikTex(): THREE.CanvasTexture {
  return canvasTex('arb-tik', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#e8dfca'
    ctx.fillRect(0, 0, w, h)
    for (let x = 0; x < w; x += 32) {
      ctx.fillStyle = RED
      ctx.fillRect(x + 4, 0, 10, h)
      ctx.fillStyle = '#8a2418'
      ctx.fillRect(x + 18, 0, 3, h)
    }
    stains(ctx, w, h, rnd, 6, 0.18, 0.3)
  })
}

/** Ноты «звона пружин». */
function noteTex(): THREE.CanvasTexture {
  return canvasTex('arb-note', 64, 64, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h)
    fit(ctx, '♪', w / 2, h / 2 + 2, 54, w, { font: SERIF, weight: 700, color: '#2a2018' })
  })
}

/** Задник Арбата: дальние крыши, трубы, купола — в дымке. */
function skylineTex(key: string, domes: number): THREE.CanvasTexture {
  return canvasTex('arb-sky-' + key, 1024, 256, (ctx, w, h, rnd) => {
    const g = ctx.createLinearGradient(0, 0, 0, h)
    g.addColorStop(0, '#b4c0c4')
    g.addColorStop(1, '#e6dfcc')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = 'rgba(150,146,134,0.75)'
    ctx.beginPath()
    ctx.moveTo(0, h)
    for (let x = 0; x <= w; x += 16) ctx.lineTo(x, h * 0.66 - rnd() * 22 - (x % 96 === 0 ? 14 : 0))
    ctx.lineTo(w, h)
    ctx.fill()
    for (let i = 0; i < domes; i++) {
      const x = 40 + rnd() * (w - 80)
      const b = h * (0.6 + rnd() * 0.08)
      const r = 5 + rnd() * 6
      ctx.fillStyle = 'rgba(140,134,120,0.9)'
      ctx.fillRect(x - r * 0.7, b - r * 2.4, r * 1.4, r * 2.4)
      ctx.fillStyle = rnd() < 0.4 ? 'rgba(200,170,96,0.9)' : 'rgba(120,118,108,0.9)'
      ctx.beginPath()
      ctx.moveTo(x - r, b - r * 2.4)
      ctx.quadraticCurveTo(x - r * 1.1, b - r * 3.4, x, b - r * 4.4)
      ctx.quadraticCurveTo(x + r * 1.1, b - r * 3.4, x + r, b - r * 2.4)
      ctx.fill()
    }
    ctx.fillStyle = 'rgba(96,90,80,0.95)'
    ctx.beginPath()
    ctx.moveTo(0, h)
    for (let x = 0; x <= w; x += 28) ctx.lineTo(x, h * 0.84 - rnd() * 18)
    ctx.lineTo(w, h)
    ctx.fill()
    for (let i = 0; i < 40; i++) {
      ctx.fillStyle = 'rgba(70,64,56,0.9)'
      ctx.fillRect(rnd() * w, h * 0.78 - rnd() * 14, 4 + rnd() * 3, 12)
    }
  })
}

/** Двор за окном комнаты: брандмауэр, крыши сараев, бельё. */
function yardTex(): THREE.CanvasTexture {
  return canvasTex('arb-yard', 512, 256, (ctx, w, h, rnd) => {
    const g = ctx.createLinearGradient(0, 0, 0, h)
    g.addColorStop(0, '#c4ccd0')
    g.addColorStop(1, '#e8e0cc')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#a89070'
    ctx.fillRect(0, h * 0.35, w * 0.45, h * 0.65)
    for (let y = h * 0.4; y < h; y += 10)
      for (let x = (y / 10) % 2 ? 0 : 12; x < w * 0.45; x += 24) {
        ctx.fillStyle = `rgba(120,70,50,${0.25 + rnd() * 0.2})`
        ctx.fillRect(x, y, 20, 7)
      }
    ctx.fillStyle = '#6a6458'
    ctx.beginPath()
    ctx.moveTo(w * 0.42, h)
    ctx.lineTo(w * 0.42, h * 0.62)
    ctx.lineTo(w * 0.7, h * 0.5)
    ctx.lineTo(w, h * 0.62)
    ctx.lineTo(w, h)
    ctx.fill()
    ctx.strokeStyle = '#3a3430'
    ctx.lineWidth = 1.5
    ctx.beginPath()
    ctx.moveTo(w * 0.5, h * 0.4)
    ctx.quadraticCurveTo(w * 0.75, h * 0.5, w, h * 0.38)
    ctx.stroke()
    for (const x of [0.58, 0.68, 0.8, 0.9]) {
      ctx.fillStyle = '#efe8d8'
      ctx.fillRect(w * x, h * 0.44 + (x - 0.58) * 20, 18, 24)
    }
    stains(ctx, w, h, rnd, 8, 0.14, 0.3)
  })
}

/** Ковёр: тёмно-красное поле с узором, медальон, кайма (красное уцелевает в тонированном кадре). */
function kovTex(): THREE.CanvasTexture {
  return canvasTex('arb-kover', 512, 320, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#7c2418'
    ctx.fillRect(0, 0, w, h)
    // кайма
    ctx.fillStyle = '#2a1a16'
    ctx.fillRect(0, 0, w, 34)
    ctx.fillRect(0, h - 34, w, 34)
    ctx.fillRect(0, 0, 34, h)
    ctx.fillRect(w - 34, 0, 34, h)
    for (let x = 10; x < w; x += 24) {
      ctx.fillStyle = '#c8a868'
      ctx.beginPath()
      ctx.moveTo(x, 17)
      ctx.lineTo(x + 8, 9)
      ctx.lineTo(x + 16, 17)
      ctx.lineTo(x + 8, 25)
      ctx.fill()
      ctx.beginPath()
      ctx.moveTo(x, h - 17)
      ctx.lineTo(x + 8, h - 25)
      ctx.lineTo(x + 16, h - 17)
      ctx.lineTo(x + 8, h - 9)
      ctx.fill()
    }
    // мелкий узор поля
    for (let y = 50; y < h - 40; y += 22)
      for (let x = 50 + ((y / 22) % 2) * 11; x < w - 40; x += 22) {
        ctx.fillStyle = rnd() < 0.5 ? 'rgba(220,180,110,0.55)' : 'rgba(30,18,14,0.5)'
        ctx.fillRect(x, y, 6, 6)
      }
    // медальон
    ctx.fillStyle = '#2a1a16'
    ctx.beginPath()
    ctx.ellipse(w / 2, h / 2, 92, 62, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#b8803c'
    ctx.beginPath()
    ctx.ellipse(w / 2, h / 2, 70, 44, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#7c2418'
    for (let a = 0; a < 8; a++) {
      ctx.beginPath()
      ctx.ellipse(w / 2 + Math.cos((a * Math.PI) / 4) * 34, h / 2 + Math.sin((a * Math.PI) / 4) * 22, 14, 7, (a * Math.PI) / 4, 0, Math.PI * 2)
      ctx.fill()
    }
    speckle(ctx, w, h, rnd, 4000, 0.14)
  })
}

/** Расписной плафон: небо с облаками, аллегории в овале, золочёная рама. */
function plafondTex(): THREE.CanvasTexture {
  return canvasTex('arb-plafond', 1024, 640, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#efe6d2'
    ctx.fillRect(0, 0, w, h)
    // золочёная рама и кессоны по углам
    ctx.fillStyle = '#c9a24a'
    ctx.fillRect(40, 40, w - 80, h - 80)
    ctx.fillStyle = '#efe6d2'
    ctx.fillRect(64, 64, w - 128, h - 128)
    for (const [x, y] of [[90, 90], [w - 190, 90], [90, h - 190], [w - 190, h - 190]]) {
      ctx.strokeStyle = '#b8903c'
      ctx.lineWidth = 6
      ctx.strokeRect(x, y, 100, 100)
      ctx.fillStyle = '#d8b860'
      ctx.beginPath()
      ctx.arc(x + 50, y + 50, 22, 0, Math.PI * 2)
      ctx.fill()
    }
    // овал неба
    const g = ctx.createRadialGradient(w / 2, h / 2, 20, w / 2, h / 2, h * 0.42)
    g.addColorStop(0, '#f4ecd4')
    g.addColorStop(0.6, '#b8c8d8')
    g.addColorStop(1, '#8aa0b8')
    ctx.fillStyle = g
    ctx.beginPath()
    ctx.ellipse(w / 2, h / 2, w * 0.36, h * 0.34, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.strokeStyle = '#c9a24a'
    ctx.lineWidth = 14
    ctx.stroke()
    // облака
    for (let i = 0; i < 18; i++) {
      const x = w / 2 + (rnd() - 0.5) * w * 0.6
      const y = h / 2 + (rnd() - 0.5) * h * 0.5
      ctx.fillStyle = `rgba(255,252,240,${0.4 + rnd() * 0.4})`
      ctx.beginPath()
      ctx.ellipse(x, y, 30 + rnd() * 50, 14 + rnd() * 18, rnd(), 0, Math.PI * 2)
      ctx.fill()
    }
    // аллегории: фигуры в развевающихся одеждах, путти
    const fig = (x: number, y: number, s: number, robe: string, a: number) => {
      ctx.save()
      ctx.translate(x, y)
      ctx.rotate(a)
      ctx.fillStyle = robe
      ctx.beginPath()
      ctx.moveTo(-14 * s, -10 * s)
      ctx.quadraticCurveTo(-30 * s, 30 * s, -6 * s, 60 * s)
      ctx.lineTo(26 * s, 54 * s)
      ctx.quadraticCurveTo(22 * s, 10 * s, 12 * s, -10 * s)
      ctx.fill()
      ctx.fillStyle = '#e8c4a0'
      ctx.beginPath()
      ctx.arc(0, -20 * s, 10 * s, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()
    }
    fig(w * 0.42, h * 0.36, 1.3, '#c86a50', -0.3)
    fig(w * 0.58, h * 0.42, 1.2, '#e2d2a0', 0.4)
    fig(w * 0.5, h * 0.58, 1.1, '#6a86a8', 0.1)
    for (let i = 0; i < 4; i++) {
      ctx.fillStyle = '#ecc8a8'
      const x = w * (0.33 + i * 0.11)
      const y = h * (0.3 + (i % 2) * 0.36)
      ctx.beginPath()
      ctx.arc(x, y, 9, 0, Math.PI * 2)
      ctx.arc(x + 4, y + 14, 11, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = 'rgba(255,255,255,0.8)'
      ctx.beginPath()
      ctx.ellipse(x - 12, y + 6, 10, 5, -0.5, 0, Math.PI * 2)
      ctx.fill()
    }
    stains(ctx, w, h, rnd, 10, 0.1, 0.3)
  })
}

/** «Стены расписаны французом Пюви де Шаванном»: бледные пастельные фигуры в просторном пейзаже. */
function puvisTex(): THREE.CanvasTexture {
  return canvasTex('arb-puvis', 1024, 640, (ctx, w, h, rnd) => {
    const sky = ctx.createLinearGradient(0, 0, 0, h * 0.55)
    sky.addColorStop(0, '#c8d0cc')
    sky.addColorStop(1, '#e6e0cc')
    ctx.fillStyle = sky
    ctx.fillRect(0, 0, w, h)
    // море и дальние холмы
    ctx.fillStyle = '#aebcb8'
    ctx.fillRect(0, h * 0.5, w, h * 0.06)
    ctx.fillStyle = '#b8b49c'
    ctx.beginPath()
    ctx.moveTo(0, h * 0.52)
    ctx.quadraticCurveTo(w * 0.25, h * 0.4, w * 0.5, h * 0.5)
    ctx.quadraticCurveTo(w * 0.75, h * 0.44, w, h * 0.52)
    ctx.lineTo(w, h * 0.56)
    ctx.lineTo(0, h * 0.56)
    ctx.fill()
    // луг
    const gr = ctx.createLinearGradient(0, h * 0.56, 0, h)
    gr.addColorStop(0, '#c4c09a')
    gr.addColorStop(1, '#a8a47c')
    ctx.fillStyle = gr
    ctx.fillRect(0, h * 0.56, w, h * 0.44)
    // тонкие деревья
    for (const x of [0.12, 0.17, 0.78, 0.86, 0.9]) {
      ctx.fillStyle = '#7a7a62'
      ctx.fillRect(w * x, h * 0.18, 5, h * 0.5)
      ctx.fillStyle = 'rgba(130,140,110,0.8)'
      ctx.beginPath()
      ctx.ellipse(w * x + 2, h * 0.2, 30, 46, 0, 0, Math.PI * 2)
      ctx.fill()
    }
    // фигуры в хитонах: стоят, сидят, несут кувшин
    const robe = (x: number, y: number, s: number, c: string, sit: boolean) => {
      ctx.fillStyle = c
      ctx.beginPath()
      if (sit) {
        ctx.moveTo(x - 18 * s, y)
        ctx.quadraticCurveTo(x - 26 * s, y - 50 * s, x, y - 70 * s)
        ctx.quadraticCurveTo(x + 22 * s, y - 50 * s, x + 40 * s, y)
      } else {
        ctx.moveTo(x - 14 * s, y)
        ctx.quadraticCurveTo(x - 20 * s, y - 70 * s, x, y - 110 * s)
        ctx.quadraticCurveTo(x + 20 * s, y - 70 * s, x + 16 * s, y)
      }
      ctx.fill()
      ctx.fillStyle = '#e2c8ac'
      ctx.beginPath()
      ctx.arc(x + 1, y - (sit ? 78 : 120) * s, 9 * s, 0, Math.PI * 2)
      ctx.fill()
    }
    robe(w * 0.3, h * 0.86, 1.4, '#e8e2d0', false)
    robe(w * 0.38, h * 0.88, 1.3, '#c8b4a0', true)
    robe(w * 0.5, h * 0.84, 1.45, '#b4c0c4', false)
    robe(w * 0.6, h * 0.9, 1.3, '#d8ccb0', true)
    robe(w * 0.68, h * 0.85, 1.35, '#c0b8a4', false)
    // кувшин на плече
    ctx.fillStyle = '#a8906a'
    ctx.beginPath()
    ctx.ellipse(w * 0.5 + 14, h * 0.84 - 150, 10, 14, 0.3, 0, Math.PI * 2)
    ctx.fill()
    speckle(ctx, w, h, rnd, 9000, 0.06)
    stains(ctx, w, h, rnd, 10, 0.08, 0.4)
  })
}

/** Резная дубовая панель: филёнки, розетки, гирлянды (тени нарисованы). Повтор — 1,2 × 1,4 м. */
function oakTex(): THREE.CanvasTexture {
  return canvasTex('arb-oak', 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#7a5634'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 160; i++) {
      ctx.strokeStyle = `rgba(${rnd() < 0.5 ? '40,24,12' : '120,84,50'},${0.08 + rnd() * 0.12})`
      ctx.lineWidth = 1 + rnd() * 2
      const x = rnd() * w
      ctx.beginPath()
      ctx.moveTo(x, 0)
      ctx.bezierCurveTo(x + (rnd() - 0.5) * 20, h * 0.3, x + (rnd() - 0.5) * 20, h * 0.7, x, h)
      ctx.stroke()
    }
    const panel = (x: number, y: number, pw: number, ph: number) => {
      ctx.fillStyle = 'rgba(30,18,8,0.45)'
      ctx.fillRect(x, y, pw, ph)
      ctx.fillStyle = 'rgba(150,108,64,0.35)'
      ctx.fillRect(x + 8, y + 8, pw - 16, ph - 16)
      ctx.fillStyle = 'rgba(30,18,8,0.3)'
      ctx.fillRect(x + 14, y + ph - 18, pw - 22, 8)
      ctx.fillRect(x + pw - 18, y + 14, 8, ph - 22)
      // розетка и гирлянда
      const cx = x + pw / 2
      const cy = y + ph / 2
      for (let a = 0; a < 8; a++) {
        ctx.fillStyle = a % 2 ? 'rgba(170,124,72,0.7)' : 'rgba(40,24,12,0.6)'
        ctx.beginPath()
        ctx.ellipse(cx + Math.cos((a * Math.PI) / 4) * 14, cy + Math.sin((a * Math.PI) / 4) * 14, 10, 5, (a * Math.PI) / 4, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.fillStyle = 'rgba(190,140,80,0.8)'
      ctx.beginPath()
      ctx.arc(cx, cy, 7, 0, Math.PI * 2)
      ctx.fill()
      ctx.strokeStyle = 'rgba(170,124,72,0.7)'
      ctx.lineWidth = 5
      ctx.beginPath()
      ctx.moveTo(x + 24, y + 30)
      ctx.quadraticCurveTo(cx, y + 70, x + pw - 24, y + 30)
      ctx.stroke()
    }
    panel(16, 16, w / 2 - 24, h * 0.62)
    panel(w / 2 + 8, 16, w / 2 - 24, h * 0.62)
    panel(16, h * 0.68, w / 2 - 24, h * 0.3)
    panel(w / 2 + 8, h * 0.68, w / 2 - 24, h * 0.3)
    stains(ctx, w, h, rnd, 6, 0.12, 0.2)
  })
}

/** Шахматный мраморный пол. Повтор 1,2 м. */
function checkerTex(): THREE.CanvasTexture {
  return canvasTex('arb-checker', 256, 256, (ctx, w, _h, rnd) => {
    const n = 4
    const s = w / n
    for (let i = 0; i < n; i++)
      for (let j = 0; j < n; j++) {
        const dark = (i + j) % 2 === 1
        ctx.fillStyle = dark ? '#3a3632' : '#e8e2d4'
        ctx.fillRect(i * s, j * s, s, s)
        for (let v = 0; v < 3; v++) {
          ctx.strokeStyle = dark ? 'rgba(120,110,100,0.35)' : 'rgba(150,140,124,0.3)'
          ctx.lineWidth = 1
          ctx.beginPath()
          ctx.moveTo(i * s + rnd() * s, j * s)
          ctx.bezierCurveTo(i * s + rnd() * s, j * s + s * 0.4, i * s + rnd() * s, j * s + s * 0.6, i * s + rnd() * s, j * s + s)
          ctx.stroke()
        }
      }
  })
}

/** Паркет «ёлочкой». Повтор 1 м. */
function parquetTex(): THREE.CanvasTexture {
  return canvasTex('arb-parquet', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#8a6036'
    ctx.fillRect(0, 0, w, h)
    const bw = 16
    const bl = 64
    for (let y = -bl; y < h + bl; y += bw * 2)
      for (let x = -bl; x < w + bl; x += bl) {
        for (const s of [0, 1]) {
          ctx.save()
          ctx.translate(x + s * bw, y + s * bw)
          ctx.rotate(s ? Math.PI / 4 : -Math.PI / 4)
          const v = 110 + rnd() * 50
          ctx.fillStyle = `rgb(${v + 30},${v * 0.72},${v * 0.42})`
          ctx.fillRect(0, 0, bl * 0.7, bw - 1.5)
          ctx.restore()
        }
      }
    stains(ctx, w, h, rnd, 6, 0.12, 0.35)
  })
}

/** Бланк телеграммы со стихами поэта. */
function verseTex(): THREE.CanvasTexture {
  return canvasTex('arb-verse', 384, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#ece2c6'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = 'rgba(90,70,40,0.6)'
    ctx.lineWidth = 2
    ctx.strokeRect(8, 8, w - 16, h - 16)
    fit(ctx, 'ТЕЛЕГРАММА', w / 2, 30, 22, w - 60, { font: SANS, color: '#5a4630' })
    ctx.fillStyle = 'rgba(90,70,40,0.5)'
    ctx.fillRect(20, 46, w - 40, 2)
    const lines = ['Под мягкий звон часов Буре', 'приятно отдыхать в качалке.', 'Снежинки вьются на дворе,', 'и, как мечты, летают галки.']
    lines.forEach((l, i) => fit(ctx, l, w / 2, 82 + i * 40, 24, w - 40, { font: SERIF, italic: true, weight: 400, color: '#1e2a4a' }))
    ctx.strokeStyle = 'rgba(30,42,74,0.7)'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.moveTo(60, 98)
    ctx.lineTo(300, 104)
    ctx.stroke()
    stains(ctx, w, h, rnd, 5, 0.14, 0.3)
  })
}

/** Циферблат уличных часов «П. БУРЕ». */
function bureTex(): THREE.CanvasTexture {
  return canvasTex('arb-bure', 256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#f2ecdc'
    ctx.beginPath()
    ctx.arc(w / 2, h / 2, w / 2 - 4, 0, Math.PI * 2)
    ctx.fill()
    ctx.strokeStyle = INK
    ctx.lineWidth = 6
    ctx.stroke()
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2
      ctx.fillStyle = INK
      ctx.save()
      ctx.translate(w / 2 + Math.sin(a) * 100, h / 2 - Math.cos(a) * 100)
      ctx.rotate(a)
      ctx.fillRect(-3, -9, 6, 18)
      ctx.restore()
    }
    fit(ctx, 'П. БУРЕ', w / 2, h * 0.68, 26, 120, { font: SERIF, color: INK })
    ctx.strokeStyle = INK
    ctx.lineCap = 'round'
    ctx.lineWidth = 8
    ctx.beginPath()
    ctx.moveTo(w / 2, h / 2)
    ctx.lineTo(w / 2 + 50, h / 2 - 30)
    ctx.moveTo(w / 2, h / 2)
    ctx.lineTo(w / 2 - 10, h / 2 - 82)
    ctx.stroke()
  })
}

// ───────────── материалы ─────────────

interface Mats {
  matrac: THREE.Material
  tik: THREE.Material
  button: THREE.Material
  piping: THREE.Material
  cob: THREE.Material
  walk: THREE.Material
  curb: THREE.Material
  iron: THREE.Material
  wood: THREE.Material
  woodD: THREE.Material
  brass: THREE.Material
  white: THREE.Material
  glass: THREE.Material
  frame: THREE.Material
  cloth: THREE.Material
  ghost: THREE.Material
  marble: THREE.Material
  gilt: THREE.Material
  porcelain: THREE.Material
  cobalt: THREE.Material
  oak: THREE.Material
  oakD: THREE.Material
  red: THREE.Material
  paper: THREE.Material
}

function mats(k: Kit): Mats {
  return {
    matrac: tm(k, rep(matracTex(), 2), { rough: 0.5 }),
    tik: tm(k, rep(tikTex(), 2), { rough: 0.9 }),
    button: k.mat('#2c4670', { rough: 0.4 }),
    piping: k.mat('#e6e0cc', { rough: 0.6 }),
    cob: k.texN(cobbleTex(), 30, 4, { rough: 0.9 }),
    walk: k.texN(slabTex(), 40, 2, { rough: 0.95 }),
    curb: k.mat('#8a8478', { rough: 0.9 }),
    iron: k.mat('#2a2826', { rough: 0.45, metal: 0.55 }),
    wood: k.mat('#6a4a30', { rough: 0.7 }),
    woodD: k.mat('#3e2a1c', { rough: 0.7 }),
    brass: k.mat('#c9a24a', { rough: 0.3, metal: 0.8 }),
    white: k.mat('#ece4d2', { rough: 0.85 }),
    glass: k.mat('#9fb0b4', { rough: 0.06, metal: 0.4, transparent: true, opacity: 0.16 }),
    frame: k.mat('#e8e0cc', { rough: 0.7 }),
    cloth: k.mat('#ece6d6', { rough: 1, side: THREE.DoubleSide }),
    ghost: k.mat('#f4ecd8', { rough: 0.8, transparent: true, opacity: 0.4 }),
    marble: tm(k, marbleTex('arb-marble', '#ece6da', '#a8a094'), { rough: 0.25 }),
    gilt: k.mat('#c9a24a', { rough: 0.32, metal: 0.75 }),
    porcelain: k.mat('#f4f0e6', { rough: 0.18 }),
    cobalt: k.mat('#2a3e7a', { rough: 0.2, metal: 0.1 }),
    oak: tm(k, rep(oakTex(), 1 / 1.2, 1 / 1.4), { rough: 0.6 }),
    oakD: k.mat('#5e3e26', { rough: 0.55 }),
    red: k.mat(RED, { rough: 0.9 }),
    paper: k.mat('#ece2c6', { rough: 1 }),
  }
}

// ───────────── матрац ─────────────

/** Пружинный матрац: середина — в начале координат группы; лёжа — длина вдоль X, ширина вдоль Z. */
function matrac(k: Kit, M: Mats, parent: THREE.Object3D, stripe = false): THREE.Group {
  const g = k.group(0, 0, 0, { parent })
  soft(k, ML, MH, MW, 0.07, stripe ? M.tik : M.matrac, 0, -MH / 2, 0, g)
  // кант по рёбрам верхней и нижней грани
  for (const y of [MH / 2 - 0.035, -MH / 2 + 0.035]) {
    const pts: THREE.Vector3[] = []
    const hx = ML / 2 - 0.02
    const hz = MW / 2 - 0.02
    const r = 0.06
    for (const [cx, cz, a0] of [[hx - r, hz - r, 0], [-hx + r, hz - r, 90], [-hx + r, -hz + r, 180], [hx - r, -hz + r, 270]] as const)
      for (let i = 0; i <= 3; i++) {
        const a = (a0 + i * 30) * D2R
        pts.push(new THREE.Vector3(cx + Math.cos(a) * r, y, cz + Math.sin(a) * r))
      }
    const tube = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 48, 0.012, 5, true), M.piping)
    tube.castShadow = false
    g.add(tube)
  }
  // стёжка: пуговицы сверху и снизу
  for (const y of [MH / 2 + 0.002, -MH / 2 - 0.002])
    for (let i = 0; i < 6; i++)
      for (let j = 0; j < 3; j++) k.ball(0.016, M.button, -ML / 2 + 0.22 + i * 0.29, y, -MW / 2 + 0.16 + j * 0.265, { parent: g, scale: [1, 0.35, 1], cast: false, seg: 6 })
  // латунные «душники» на боку
  for (const s of [-1, 1]) for (const x of [-0.4, 0.4]) k.cyl(0.018, 0.018, 0.012, M.brass, x, -0.006, s * (MW / 2 + 0.002), { parent: g, rx: 90, cast: false, seg: 8 })
  return g
}

/** Матрац стоймя: держатель стоит на высоте y0 (низ матраца), поворот ry — вокруг вертикали. */
function uprightMatrac(k: Kit, M: Mats, parent: THREE.Object3D, x: number, y0: number, z: number, ry: number, o: { stripe?: boolean; tilt?: number } = {}): THREE.Group {
  const holder = k.group(x, y0 + ML / 2, z, { parent })
  const inner = k.group(0, 0, 0, { parent: holder })
  inner.rotation.set(0, ry * D2R, Math.PI / 2 + (o.tilt ?? 0) * D2R)
  matrac(k, M, inner, o.stripe)
  return holder
}

// ───────────── A. Арбат ─────────────

interface Street {
  tram: THREE.Group
  telegraphLight: THREE.PointLight
  marketMats: THREE.Group[]
}

function streetA(k: Kit, M: Mats): Street {
  const g = k.group(XA, 0, 0)
  // мостовая, тротуары, бордюры
  const len = 90
  k.box(len, 0.06, ROAD.z1 - ROAD.z0, M.cob, 0, -0.06, (ROAD.z0 + ROAD.z1) / 2, { parent: g })
  k.box(len, 0.15, 4.6, M.walk, 0, 0, ROAD.z1 + 2.3, { parent: g })
  k.box(len, 0.15, ROAD.z0 - FAC_Z, M.walk, 0, 0, (ROAD.z0 + FAC_Z) / 2, { parent: g })
  for (const z of [ROAD.z1, ROAD.z0]) k.box(len, 0.17, 0.14, M.curb, 0, -0.02, z, { parent: g })
  // за ближним тротуаром — земля (вне кадра почти всегда)
  k.box(len, 0.1, 20, k.mat('#6a6052', { rough: 1 }), 0, -0.1, 13.5, { parent: g })
  // трамвайный путь: рельсы, провод на столбах у дальнего тротуара
  const railM = k.mat('#8a867e', { rough: 0.3, metal: 0.85 })
  for (const dz of [-0.76, 0.76]) k.box(len, 0.025, 0.07, railM, 0, 0.0, TRACK_Z + dz, { parent: g, cast: false })
  for (let x = -42; x <= 42; x += 14) {
    k.cyl(0.07, 0.1, 6.4, M.iron, x, 0.15, ROAD.z0 - 0.35, { parent: g, seg: 7 })
    rod(k, [x, 6.1, ROAD.z0 - 0.35], [x, 6.0, TRACK_Z - 0.2], 0.03, M.iron, g, 5)
  }
  // газовые фонари у ближнего бордюра
  for (const x of [-21, -7, 7, 21]) {
    k.cyl(0.06, 0.1, 3.6, M.iron, x, 0.15, ROAD.z1 + 0.35, { parent: g, seg: 8 })
    k.box(0.5, 0.04, 0.04, M.iron, x, 3.5, ROAD.z1 + 0.35, { parent: g })
    k.lathe([[0.001, 0], [0.12, 0], [0.17, 0.32], [0.04, 0.42], [0.001, 0.44]], M.iron, x, 3.62, ROAD.z1 + 0.35, { parent: g })
  }
  // тумба с афишами
  const tumba = canvasTex('arb-afisha', 512, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#e2d6b8'
    ctx.fillRect(0, 0, w, h)
    const bills: [string, string, string][] = [
      ['КИНО «АРС»', 'СЕГОДНЯ', '#c8321f'],
      ['ГОСЦИРК', 'ДНЕМ И ВЕЧЕРОМ', '#2a3a5a'],
      ['МОСДРЕВ', 'КРЕДИТ НА МЕБЕЛЬ', '#3a2a1e'],
      ['ВСЕ В МУЗЕИ!', 'ВОСКРЕСЕНЬЕ', '#5a3a20'],
    ]
    bills.forEach(([a, b, c], i) => {
      const x = i * 128
      ctx.fillStyle = c
      ctx.fillRect(x + 6, 10, 116, 46)
      fit(ctx, a, x + 64, 33, 22, 106, { color: CREAM })
      fit(ctx, b, x + 64, 92, 18, 110, { color: INK, font: SERIF })
      ctx.fillStyle = 'rgba(40,30,20,0.5)'
      for (let y = 120; y < 240; y += 12) ctx.fillRect(x + 14, y, 100 * (0.5 + rnd() * 0.5), 4)
    })
    stains(ctx, w, h, rnd, 10, 0.2, 0.3)
  })
  const tz = 2.0
  k.cyl(0.55, 0.55, 2.5, k.texN(tumba, 1, 1, { rough: 0.9 }), -12, 0.15, tz, { parent: g, seg: 18 })
  k.cyl(0.64, 0.55, 0.22, M.iron, -12, 2.65, tz, { parent: g, seg: 18 })
  k.cyl(0.0, 0.66, 0.5, k.mat('#4a5a4c', { rough: 0.6, metal: 0.2 }), -12, 2.87, tz, { parent: g, seg: 18 })

  // ── дома дальней стороны ──
  const signBoard = (key: string, text: string, w: number, x: number, y: number, bg: string, fg = CREAM, serif = true) => {
    const t = signTex('arb-' + key, w * 1.6, 0.8, [{ text, size: 0.46, ls: 0.1, serif, color: fg }], { bg, border: '#c9a24a', worn: 0.4 })
    board(k, t, w, 0.5, x, y, FAC_Z + 0.17, { parent: g })
  }
  stoneHouse(k, { x0: -31, w: 11, z: FAC_Z, floors: 4, color: '#c9b48c', wins: [0.85, 2.85, 4.85, 6.85, 8.85], door: { x: 4.75, w: 1.4, h: 2.6 }, key: 'arb-h1', rust: true, sandrik: true, parent: g, lit: ['night'] })
  signBoard('mosselprom', 'МОССЕЛЬПРОМ', 7.6, -25.5, 3.55, '#a8301e')
  stoneHouse(k, { x0: -10, w: 11, z: FAC_Z, floors: 4, color: '#bdb0a2', wins: [0.85, 2.85, 4.85, 6.85, 8.85], door: { x: 4.75, w: 1.4, h: 2.6 }, key: 'arb-h3', sandrik: true, parent: g, lit: ['night'] })
  signBoard('bure', 'ЧАСЫ · П. БУРЕ', 4.2, -7.4, 3.55, '#1c1915')
  signBoard('bulka', 'БУЛОЧНАЯ', 3.4, -1.7, 3.55, '#3a2a1e')
  // уличные часы Буре на кронштейне
  const clock = k.group(-5.5, 4.2, FAC_Z + 0.2, { parent: g })
  rod(k, [0, 0, 0], [0, 0, 0.9], 0.03, M.iron, clock, 6)
  rod(k, [0, -0.4, 0], [0, 0, 0.6], 0.02, M.iron, clock, 6)
  k.cyl(0.36, 0.36, 0.16, M.iron, 0, -0.36, 0.95, { parent: clock, rx: 90, seg: 20 })
  for (const s of [-1, 1]) k.plane(0.6, 0.6, k.mat('#ffffff', { map: bureTex(), rough: 0.5, transparent: true }), 0, -0.36, 0.95 + s * 0.082, { parent: clock, ry: s > 0 ? 0 : 180 })
  stoneHouse(k, { x0: 1, w: 9, z: FAC_Z, floors: 2, color: '#d8c8a6', fh: 3.6, wins: [0.9, 2.9, 4.9, 6.9], door: { x: 3.8, w: 1.4, h: 2.7 }, key: 'arb-h4', rust: true, parent: g, lit: ['night'] })
  signBoard('gastr', 'ГАСТРОНОМИЯ · КОЛОНИАЛЬНЫЕ ТОВАРЫ', 7.4, 5.5, 3.65, '#2a3a2e')
  stoneHouse(k, { x0: 10, w: 10, z: FAC_Z, floors: 3, color: '#b9bead', wins: [0.9, 2.65, 4.4, 6.15, 7.9], key: 'arb-h5', sandrik: true, parent: g, lit: ['night'] })
  signBoard('apteka', 'АПТЕКА', 3.2, 15, 3.55, '#1e3a5a')
  const tg = telegraph(k, M, g)

  // ── колокольня Николы Явленного за домами ──
  const bell = k.group(5, 0, -31, { parent: g })
  const wh = k.texN(plaster('#ece2cc', { worn: 0.35, key: 'arb-bell' }), 2, 4, { rough: 0.9 })
  const ochre = k.mat('#d8b878', { rough: 0.9 })
  k.box(7, 14, 7, wh, 0, 0, 0, { parent: bell })
  k.box(7.4, 0.5, 7.4, ochre, 0, 14, 0, { parent: bell })
  k.box(5, 7, 5, wh, 0, 14.5, 0, { parent: bell })
  for (const s of [-1, 1]) k.box(1.4, 3.4, 0.1, k.mat('#2a2622', { rough: 1 }), s * 1.2, 16.4, 2.52, { parent: bell })
  k.box(5.4, 0.4, 5.4, ochre, 0, 21.5, 0, { parent: bell })
  k.cyl(1.9, 2.1, 5, wh, 0, 21.9, 0, { parent: bell, seg: 8 })
  k.cyl(0.0, 2.0, 7.5, k.mat('#4a5a4c', { rough: 0.6, metal: 0.2 }), 0, 26.9, 0, { parent: bell, seg: 8 })
  k.cyl(0.08, 0.08, 1.6, M.gilt, 0, 34.4, 0, { parent: bell, seg: 6 })
  k.box(0.9, 0.08, 0.08, M.gilt, 0, 35.5, 0, { parent: bell })
  // задник: дальние крыши
  k.plane(220, 55, k.glow('#ffffff', 1, skylineTex('a', 18)), 0, 22, -80, { parent: g })

  // ── ворота Смоленского рынка, ряд матрацев у ворот ──
  const brick = k.texN(plaster('#a87a62', { worn: 0.9, key: 'arb-gatebrick' }), 1, 3, { rough: 1 })
  for (const x of [MKT.x0, MKT.x1]) {
    k.box(0.9, 5.2, 0.9, brick, x, 0.15, FAC_Z - 0.2, { parent: g })
    k.box(1.1, 0.3, 1.1, M.white, x, 5.35, FAC_Z - 0.2, { parent: g })
  }
  const gateSign = signTex('arb-rynok', 7.2, 1, [{ text: 'СМОЛЕНСКИЙ РЫНОК', size: 0.56, ls: 0.12 }], { bg: '#2a3a2e', border: '#c9a24a', worn: 0.5 })
  board(k, gateSign, 7.4, 0.9, (MKT.x0 + MKT.x1) / 2, 4.75, FAC_Z + 0.25, { parent: g })
  rod(k, [MKT.x0 + 0.45, 4.6, FAC_Z - 0.2], [MKT.x1 - 0.45, 4.6, FAC_Z - 0.2], 0.05, M.iron, g, 6)
  // за воротами — ряды лавок под навесами
  for (let j = 0; j < 3; j++)
    for (let i = 0; i < 3; i++) {
      const x = MKT.x0 + 1.8 + i * 3.3
      const z = FAC_Z - 3 - j * 4
      k.box(2.6, 1.0, 1.2, M.wood, x, 0.15, z, { parent: g })
      const aw = k.box(3.0, 0.05, 1.8, k.mat(j % 2 ? '#a8402a' : '#d8ccb0', { rough: 0.9 }), x, 2.3, z + 0.3, { parent: g })
      aw.rotation.x = 0.25
      for (const s of [-1, 1]) k.box(0.06, 2.2, 0.06, M.woodD, x + s * 1.3, 0.15, z + 0.9, { parent: g })
      for (let q = 0; q < 5; q++) k.ball(0.12, k.mat(['#c8a040', '#8a3a2a', '#6a8a3a', '#d8c8a0'][(q + i + j) % 4], { rough: 0.8 }), x - 0.9 + q * 0.45, 1.27, z + 0.2, { parent: g, seg: 7 })
    }
  k.plane(40, 18, k.glow('#ffffff', 1, skylineTex('m', 6)), (MKT.x0 + MKT.x1) / 2, 7, -40, { parent: g })
  // стойка с матрацами: стоят стоймя, прислонены к жерди
  const rackZ = FAC_Z + 1.3
  for (const x of [MKT.x0 + 1.4, MKT.x0 + 6.6]) k.box(0.1, 2.1, 0.1, M.woodD, x, 0.15, rackZ - 0.3, { parent: g })
  rod(k, [MKT.x0 + 1.4, 2.0, rackZ - 0.25], [MKT.x0 + 6.6, 2.0, rackZ - 0.25], 0.04, M.woodD, g, 6)
  k.bake(g)
  const marketMats: THREE.Group[] = []
  for (let i = 0; i < 5; i++) {
    const m = uprightMatrac(k, M, k.root, XA + MKT.x0 + 1.9 + i * 1.0, 0.16, rackZ - 0.05, 90 + (i - 2) * 4, { stripe: i === 3, tilt: -8 })
    marketMats.push(m)
  }

  // ── трамвай «4» ──
  const tram = k.group(0, 0, TRACK_Z)
  const tramM = k.mat(RED, { rough: 0.5 })
  k.box(10, 2.3, 2.3, tramM, 0, 0.55, 0, { parent: tram })
  k.box(10.2, 0.2, 2.4, k.mat('#2a2622', { rough: 0.6 }), 0, 2.85, 0, { parent: tram })
  k.box(9.6, 0.75, 2.34, k.mat('#ece6d6', { rough: 0.5 }), 0, 1.55, 0, { parent: tram })
  for (let w = 0; w < 7; w++) k.box(1.0, 0.68, 2.36, k.mat('#2e3236', { rough: 0.2, metal: 0.3 }), -3.9 + w * 1.3, 1.6, 0, { parent: tram })
  rod(k, [0, 3.05, 0], [2.4, 5.95, 0], 0.03, M.iron, tram, 5)
  const tb = signTex('arb-tram4', 1.2, 0.8, [{ text: '4', size: 0.6 }], { bg: '#efe6d0', fg: INK, worn: 0.3 })
  k.plane(0.5, 0.36, k.mat('#ffffff', { map: tb, rough: 0.8 }), -4.4, 2.6, 1.18, { parent: tram })
  for (const wx of [-3.2, 3.2]) for (const s of [-1, 1]) k.cyl(0.36, 0.36, 0.1, M.iron, wx, 0.36, s * 0.76, { parent: tram, rx: 90, seg: 12 })
  k.bake(tram)
  const wireM = new THREE.LineBasicMaterial({ color: 0x241d18 })
  k.root.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-45, 5.95, TRACK_Z), new THREE.Vector3(45, 5.95, TRACK_Z)]), wireM))
  return { tram, telegraphLight: tg, marketMats }
}

/**
 * Почта-телеграф: первый этаж — высокий, с двумя большими окнами и дверью; за левым окном — «высокая конторка
 * телеграфа» вдоль стекла, в глубине — стойка «ПРИЁМ ТЕЛЕГРАММ», стенные часы, плакаты.
 */
function telegraph(k: Kit, M: Mats, parent: THREE.Object3D): THREE.PointLight {
  const { x0, w } = TG
  const g = k.group(x0, 0, FAC_Z, { parent })
  const G = 4.2
  const fh = 3.3
  const H = G + fh * 2
  const skin = k.tex(plaster('#cfc0a2', { worn: 0.6, key: 'arb-tg' }), [4, 4], { rough: 0.95 })
  const win = (x: number) => [x, 0.6, 3.2, 3.0] as [number, number, number, number]
  const holes: [number, number, number, number][] = [win(0.7), [4.3, 0.15, 1.4, 2.9], win(6.1)]
  for (let f = 0; f < 2; f++) for (const x of [1.0, 3.3, 5.6, 7.9]) holes.push([x, G + f * fh + 0.8, 1.1, 1.75])
  const fw = new THREE.Shape([new THREE.Vector2(0, 0), new THREE.Vector2(w, 0), new THREE.Vector2(w, H), new THREE.Vector2(0, H)])
  for (const [hx, hy, hw, hh] of holes) fw.holes.push(new THREE.Path([new THREE.Vector2(hx, hy), new THREE.Vector2(hx, hy + hh), new THREE.Vector2(hx + hw, hy + hh), new THREE.Vector2(hx + hw, hy)]))
  const fg = new THREE.ExtrudeGeometry(fw, { depth: 0.45, bevelEnabled: false })
  fg.translate(0, 0, -0.45)
  const facade = new THREE.Mesh(fg, skin)
  facade.castShadow = facade.receiveShadow = true
  g.add(facade)
  // бока, задняя стена, крыша
  const side = k.texN(plaster('#cfc0a2', { worn: 0.8, key: 'arb-tg-s' }), 2, 3, { rough: 1 })
  for (const x of [0.225, w - 0.225]) k.box(0.45, H, 8.5, side, x, 0, -0.45 - 4.25, { parent: g })
  k.box(w - 0.9, H, 0.4, side, w / 2, 0, -8.8, { parent: g })
  const trim = k.mat('#e6dcc6', { rough: 0.9 })
  k.box(w + 0.5, 0.24, 0.55, trim, w / 2, H - 0.24, 0.12, { parent: g })
  k.box(w + 0.06, 0.18, 0.14, trim, w / 2, G - 0.1, 0.07, { parent: g })
  k.box(w + 0.06, 0.16, 0.12, trim, w / 2, G + fh - 0.08, 0.06, { parent: g })
  const tin = k.texN(roofTin('#4b4d48'), 3, 2, { rough: 0.7, metal: 0.25 })
  const rf = k.box(w + 1, 0.1, 6, tin, w / 2, H + 0.6, -2.6, { parent: g })
  rf.rotation.x = 0.3
  // окна верхних этажей
  const frame = M.frame
  const dark = k.mat('#1f1a16', { rough: 1 })
  for (const [hx, hy, hw, hh] of holes.slice(3)) {
    k.box(hw, 0.06, 0.08, frame, hx + hw / 2, hy, -0.2, { parent: g })
    k.box(hw, 0.06, 0.08, frame, hx + hw / 2, hy + hh - 0.06, -0.2, { parent: g })
    for (const s of [0, 1]) k.box(0.06, hh, 0.08, frame, hx + 0.03 + s * (hw - 0.06), hy, -0.2, { parent: g })
    k.box(0.04, hh, 0.05, frame, hx + hw / 2, hy, -0.2, { parent: g })
    k.box(hw + 0.2, 0.1, 0.12, trim, hx + hw / 2, hy + hh, 0.06, { parent: g })
    k.plane(hw - 0.04, hh - 0.04, M.glass, hx + hw / 2, hy + hh / 2, -0.24, { parent: g })
    k.box(hw - 0.1, hh - 0.1, 0.04, dark, hx + hw / 2, hy + 0.05, -1.2, { parent: g })
  }
  // большие окна первого этажа: рамы с переплётом, стекло
  for (const x of [0.7, 6.1]) {
    const y0 = 0.6
    const ww = 3.2
    const hh = 3.0
    k.box(ww, 0.08, 0.1, frame, x + ww / 2, y0, -0.22, { parent: g })
    k.box(ww, 0.08, 0.1, frame, x + ww / 2, y0 + hh - 0.08, -0.22, { parent: g })
    k.box(ww, 0.05, 0.08, frame, x + ww / 2, y0 + 2.2, -0.22, { parent: g })
    for (let i = 0; i <= 2; i++) k.box(0.07, hh, 0.1, frame, x + 0.035 + i * ((ww - 0.07) / 2), y0, -0.22, { parent: g })
    k.plane(ww - 0.06, hh - 0.06, M.glass, x + ww / 2, y0 + hh / 2, -0.26, { parent: g })
    k.box(ww + 0.3, 0.12, 0.2, trim, x + ww / 2, y0 + hh, 0.08, { parent: g })
  }
  // дверь
  const dm = k.mat('#4a3426', { rough: 0.7 })
  for (const s of [0, 1]) {
    k.box(0.68, 2.86, 0.07, dm, 4.3 + 0.35 + s * 0.7, 0.15, -0.3, { parent: g })
    k.box(0.44, 0.9, 0.08, M.glass, 4.3 + 0.35 + s * 0.7, 1.6, -0.29, { parent: g, cast: false })
  }
  // вывеска
  const t = signTex('arb-telegraf', 6.4, 0.8, [{ text: 'ПОЧТА · ТЕЛЕГРАФ', size: 0.48, ls: 0.14 }], { bg: '#1e2a3e', border: '#c9a24a', worn: 0.35 })
  board(k, t, 6.4, 0.5, w / 2, 3.98, 0.19, { parent: g })
  // ── зал телеграфа ──
  const ig = k.group(0, 0, 0, { parent: g })
  const zi = -0.45
  const D = 4.4
  k.box(w - 0.9, 0.04, D, k.texN(planks('#6a4e34', { dir: 'h', n: 10, worn: 0.6, key: 'arb-tg-floor' }), 2, 2, { rough: 0.9 }), w / 2, 0, zi - D / 2, { parent: ig })
  const iw = k.texN(plaster('#bfb8a0', { worn: 0.6, key: 'arb-tg-in' }), 3, 1, { rough: 0.95 })
  k.box(w - 0.9, G, 0.1, iw, w / 2, 0, zi - D - 0.05, { parent: ig })
  k.box(w - 0.9, 0.1, D, iw, w / 2, G - 0.1, zi - D / 2, { parent: ig })
  k.box(w - 0.9, 1.0, 0.04, M.woodD, w / 2, 0, zi - D + 0.03, { parent: ig })
  // конторка: длинная, наклонная, на высоких ножках — вдоль окна
  const desk = k.group(2.3, 0, zi - 0.75, { parent: ig })
  const top = k.box(2.9, 0.04, 0.55, M.wood, 0, 1.2, 0, { parent: desk })
  top.rotation.x = 0.22
  k.box(2.9, 0.05, 0.12, M.woodD, 0, 1.3, -0.28, { parent: desk })
  for (const sx of [-1.35, 0, 1.35]) for (const sz of [-0.22, 0.22]) k.box(0.05, 1.18, 0.05, M.woodD, sx, 0, sz, { parent: desk })
  k.box(2.8, 0.03, 0.4, M.woodD, 0, 0.3, 0, { parent: desk })
  // бланки, чернильницы, ручки
  for (const sx of [-0.45, 0.35, 1.05]) {
    k.plane(0.21, 0.15, M.paper, sx, 1.245, 0.02, { parent: desk, rx: -90 + 12.6 })
    k.cyl(0.03, 0.035, 0.05, k.mat('#1e2a3e', { rough: 0.2 }), sx + 0.2, 1.3, -0.22, { parent: desk, seg: 8 })
  }
  // бланк со стихами — у поэта
  k.plane(0.3, 0.2, k.mat('#ffffff', { map: verseTex(), rough: 0.9 }), -0.8, 1.252, 0.03, { parent: desk, rx: -90 + 12.6 })
  // стойка «ПРИЁМ ТЕЛЕГРАММ» в глубине
  const cx = 7.3
  k.box(3.6, 1.1, 0.6, M.wood, cx, 0, zi - D + 0.9, { parent: ig })
  k.box(3.7, 0.05, 0.7, M.woodD, cx, 1.1, zi - D + 0.9, { parent: ig })
  for (let i = 0; i <= 4; i++) k.box(0.05, 1.5, 0.05, M.woodD, cx - 1.8 + i * 0.9, 1.15, zi - D + 0.7, { parent: ig })
  k.box(3.6, 0.05, 0.06, M.woodD, cx, 2.65, zi - D + 0.7, { parent: ig })
  k.plane(3.5, 1.4, M.glass, cx, 1.9, zi - D + 0.68, { parent: ig })
  const priem = signTex('arb-priem', 3.2, 0.5, [{ text: 'ПРИЁМ ТЕЛЕГРАММ', size: 0.3, ls: 0.1 }], { bg: '#1c1915', worn: 0.2 })
  k.plane(1.6, 0.25, k.mat('#ffffff', { map: priem, rough: 0.6 }), cx, 2.85, zi - D + 0.72, { parent: ig })
  // часы Буре и плакаты на стене
  k.cyl(0.32, 0.32, 0.08, M.woodD, 3.2, 3.0, zi - D + 0.06, { parent: ig, rx: 90, seg: 18 })
  k.plane(0.5, 0.5, k.mat('#ffffff', { map: bureTex(), rough: 0.5, transparent: true }), 3.2, 3.0, zi - D + 0.11, { parent: ig })
  const plk = signTex('arb-plakat', 2.0, 1.4, [{ text: 'ПИШИТЕ', size: 0.3, color: INK }, { text: 'ЧЕТКО', size: 0.3, color: RED }, { text: 'И КРАТКО', size: 0.24, color: INK }], { bg: '#e6dcc0', worn: 0.4 })
  k.plane(0.8, 0.56, k.mat('#ffffff', { map: plk, rough: 0.9 }), 1.2, 2.5, zi - D + 0.06, { parent: ig })
  k.bake(g)
  const light = point(k, [x0 + 3, 3.4, FAC_Z - 2.2], '#ffe2b8', 0, 9, 1.4)
  return light
}

// ───────────── D. Комната матрацевладельца ─────────────

interface Room {
  mat: THREE.Group
  door: THREE.Group
  stage: THREE.Object3D[][]
  primusFlame: THREE.Mesh
  glow: THREE.Sprite
  pram: THREE.Group
  yardM: THREE.MeshBasicMaterial
}

function roomD(k: Kit, M: Mats): Room {
  const g = k.group()
  const wp = tm(k, rep(wallpaper('#c8bc9c', '#b4a888', '#7a6a4a'), 1 / 1.3), { rough: 0.95 })
  const core = k.mat('#a89c84', { rough: 1 })
  const floor = tm(k, rep(planks('#7a5a3a', { dir: 'h', n: 12, worn: 0.7, key: 'arb-room-floor' }), 1 / 2.2), { rough: 0.9 })
  const T = 0.25
  // стены: сердцевина и обои
  wallX(k, R.x0 - T, R.x1 + T, R.zb, T, 0, R.h, core, [hole(R_WIN.x - R_WIN.w / 2, R_WIN.y0, R_WIN.w, R_WIN.h)], g)
  wallX(k, R.x0 + 0.006, R.x1 - 0.006, R.zb + 0.026, 0.02, 0, R.h, wp, [hole(R_WIN.x - R_WIN.w / 2, R_WIN.y0, R_WIN.w, R_WIN.h)], g, false)
  wallZ(k, R.x0 - T, T, R.zb - 0.01, R.zf, 0, R.h, core, [], g)
  wallZ(k, R.x0 + 0.006, 0.02, R.zb + 0.006, R.zf, 0, R.h, wp, [], g, false)
  wallZ(k, R.x1, T, R.zb - 0.01, R.zf, 0, R.h, core, [hole(R_DOOR.z0, 0, R_DOOR.z1 - R_DOOR.z0, R_DOOR.h)], g)
  wallZ(k, R.x1 - 0.026, 0.02, R.zb + 0.006, R.zf, 0, R.h, wp, [hole(R_DOOR.z0, 0, R_DOOR.z1 - R_DOOR.z0, R_DOOR.h)], g, false)
  slab(k, R.x0 - T, R.x1 + T, R.zb - T, R.zf, 0, 0.12, floor, g)
  slab(k, R.x0, R.x1, R.zb, R.zf, R.h, 0.03, k.mat('#e4dccb', { rough: 1 }), g, true)
  // плинтус
  k.box(R.x1 - R.x0 - 0.06, 0.12, 0.03, M.woodD, XD, 0, R.zb + 0.06, { parent: g, cast: false })
  // окно и двор за ним
  sash(k, R_WIN.x, R_WIN.y0, R_WIN.w, R_WIN.h, R.zb, T, M.frame, M.glass, g, { cols: 2, rows: 3 })
  const yardM = k.glow('#ffffff', 1, yardTex())
  k.plane(5, 3.2, yardM, R_WIN.x, 1.7, R.zb - 2.2, { parent: g })
  // над срезом — фасад второго этажа: штукатурка, два окна, карниз (дом открыт только снизу)
  const fac = k.tex(plaster('#cbb994', { worn: 0.6, key: 'arb-room-fac' }), [4, 4], { rough: 0.95 })
  const upZ = R.zf + 0.25
  wallX(k, R.x0 - T - 0.3, R.x1 + T + 0.3, upZ, 0.3, R.h, R.h + 3.6, fac, [hole(XD - 2.2, R.h + 0.9, 1.0, 1.6), hole(XD + 1.2, R.h + 0.9, 1.0, 1.6)], g)
  for (const x of [XD - 1.7, XD + 1.7]) {
    k.box(1.0, 1.6, 0.05, k.mat('#1f1a16', { rough: 1 }), x, R.h + 0.9, upZ - 0.5, { parent: g })
    k.box(1.2, 0.1, 0.12, M.white, x, R.h + 2.5, upZ + 0.05, { parent: g })
    k.box(1.2, 0.06, 0.16, M.white, x, R.h + 0.84, upZ + 0.05, { parent: g })
  }
  k.box(R.x1 - R.x0 + 1.4, 0.22, 0.2, M.white, XD, R.h - 0.02, upZ + 0.08, { parent: g })
  k.box(R.x1 - R.x0 + 1.6, 0.24, 0.5, M.white, XD, R.h + 3.6, upZ - 0.1, { parent: g })
  for (const x of [R.x0 - T - 0.15, R.x1 + T + 0.15]) k.box(0.5, R.h + 3.6, 0.5, fac, x, 0, R.zf, { parent: g })
  // голая лампочка на шнуре
  rod(k, [XD, R.h, -1.8], [XD, R.h - 0.7, -1.8], 0.004, M.iron, g, 3)
  k.ball(0.045, k.mat('#f2ead2', { rough: 0.3 }), XD, R.h - 0.76, -1.8, { parent: g, cast: false })
  k.bake(g)
  // дверь — на петлях у z1, открывается внутрь
  const door = k.group(R.x1 + 0.01, 0, R_DOOR.z1, { ry: 90 })
  k.box(R_DOOR.z1 - R_DOOR.z0 - 0.02, R_DOOR.h - 0.02, 0.04, k.mat('#6a5038', { rough: 0.7 }), -(R_DOOR.z1 - R_DOOR.z0) / 2, 0.01, 0, { parent: door })
  k.box(0.04, 0.04, 0.06, M.brass, -(R_DOOR.z1 - R_DOOR.z0) + 0.12, 1.0, 0.03, { parent: door })
  // матрац на коротких ножках у задней стены
  const matG = k.group(R_MAT.x, R_MAT.legs + MH / 2, R_MAT.z)
  matrac(k, M, matG)
  for (const sx of [-0.85, 0.85]) for (const sz of [-0.34, 0.34]) k.cyl(0.03, 0.025, R_MAT.legs, M.woodD, R_MAT.x + sx, 0, R_MAT.z + sz, { seg: 8 })
  // свечение «некой силы»
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDisc('#fff2c8'), transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }))
  glow.scale.set(2.8, 1.3, 1)
  glow.position.set(R_MAT.x, 0.55, R_MAT.z + 0.5)
  k.root.add(glow)

  // ── то, чего требует матрац: по ступеням ──
  const stage: THREE.Object3D[][] = Array.from({ length: 9 }, () => [])
  // 3: примус «Ювель № 1» на табурете
  const pr = k.group(XD + 1.5, 0, -3.55)
  k.box(0.36, 0.04, 0.36, M.wood, 0, 0.46, 0, { parent: pr })
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) k.box(0.04, 0.46, 0.04, M.woodD, sx * 0.14, 0, sz * 0.14, { parent: pr })
  k.lathe([[0.001, 0], [0.09, 0], [0.1, 0.05], [0.095, 0.12], [0.04, 0.15], [0.02, 0.17], [0.001, 0.17]], M.brass, 0, 0.5, 0, { parent: pr })
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + 0.5
    rod(k, [Math.cos(a) * 0.03, 0.67, Math.sin(a) * 0.03], [Math.cos(a) * 0.11, 0.78, Math.sin(a) * 0.11], 0.006, M.iron, pr, 4)
    rod(k, [Math.cos(a) * 0.075, 0.55, Math.sin(a) * 0.075], [Math.cos(a) * 0.12, 0.5, Math.sin(a) * 0.12], 0.006, M.iron, pr, 4)
  }
  k.cyl(0.13, 0.12, 0.14, k.mat('#8a8a86', { rough: 0.4, metal: 0.6 }), 0, 0.78, 0, { parent: pr })
  const juvel = signTex('arb-juvel', 1.6, 0.6, [{ text: 'ЮВЕЛЬ № 1', size: 0.3, ls: 0.06, serif: true }], { bg: '#2a2622', fg: '#e2c46a', worn: 0.2 })
  k.plane(0.12, 0.045, k.mat('#ffffff', { map: juvel, rough: 0.4 }), 0, 0.58, 0.098, { parent: pr })
  const primusFlame = k.cyl(0.0, 0.06, 0.1, k.glow('#ffb24a', 0.85), 0, 0.68, 0, { parent: pr, cast: false, seg: 10 })
  stage[3].push(pr)
  // 4: этажерка в углу, стол на глупых тумбах у левой стены
  const et = k.group(R.x0 + 0.42, 0, R.zb + 0.32)
  for (const sx of [-0.28, 0.28]) for (const sz of [-0.14, 0.14]) taper(k, [[sx, 0, sz], [sx, 0.8, sz], [sx, 1.6, sz]], (t) => 0.018 + 0.008 * Math.sin(t * Math.PI * 6), M.woodD, { parent: et, sides: 6, seg: 24 })
  for (const y of [0.2, 0.62, 1.04, 1.46]) k.box(0.62, 0.025, 0.34, M.wood, 0, y, 0, { parent: et })
  for (let i = 0; i < 7; i++) k.box(0.05, 0.22, 0.17, k.mat(['#5a3a2a', '#3a4a5a', '#6a5a3a', '#4a3a3a', '#2a3a2a'][i % 5], { rough: 0.8 }), -0.22 + i * 0.06, 1.065, 0, { parent: et })
  k.lathe([[0.001, 0], [0.05, 0], [0.07, 0.08], [0.03, 0.18], [0.045, 0.22], [0.001, 0.22]], M.porcelain, 0.1, 1.485, 0, { parent: et })
  k.ball(0.06, k.mat('#c8a040', { rough: 0.5 }), -0.12, 0.7, 0, { parent: et })
  stage[4].push(et)
  const tb = k.group(R.x0 + 0.62, 0, -1.9)
  k.box(0.78, 0.05, 1.5, M.wood, 0, 0.76, 0, { parent: tb })
  for (const sz of [-0.5, 0.5]) {
    k.box(0.66, 0.74, 0.44, M.woodD, 0, 0.02, sz, { parent: tb })
    k.box(0.02, 0.5, 0.36, M.wood, 0.335, 0.14, sz, { parent: tb })
    k.ball(0.02, M.brass, 0.35, 0.42, sz + 0.12, { parent: tb, seg: 6 })
    for (const sx of [-0.25, 0.25]) k.cyl(0.04, 0.03, 0.04, M.woodD, sx, 0, sz + (sz > 0 ? 0.16 : -0.16), { parent: tb, seg: 6 })
  }
  stage[4].push(tb)
  // 5: занавеси на окне, портьеры на двери, кухонная посуда на полке
  const cur = k.group()
  for (const s of [-1, 1]) drape(k, 0.62, 1.95, 3, 0.04, k.mat('#e8e0c8', { rough: 1, side: THREE.DoubleSide }), R_WIN.x + s * 0.55, R_WIN.y0 + R_WIN.h + 0.25, R.zb + 0.1, { parent: cur, gather: 0.35 })
  rod(k, [R_WIN.x - 0.9, R_WIN.y0 + R_WIN.h + 0.27, R.zb + 0.1], [R_WIN.x + 0.9, R_WIN.y0 + R_WIN.h + 0.27, R.zb + 0.1], 0.012, M.brass, cur, 5)
  const portM = k.mat('#6a3a30', { rough: 1, side: THREE.DoubleSide })
  for (const z of [R_DOOR.z0 - 0.08, R_DOOR.z1 + 0.08]) drape(k, 0.5, 2.4, 3, 0.05, portM, R.x1 - 0.1, R_DOOR.h + 0.25, z, { parent: cur, ry: -90, gather: 0.3 })
  rod(k, [R.x1 - 0.1, R_DOOR.h + 0.27, R_DOOR.z0 - 0.4], [R.x1 - 0.1, R_DOOR.h + 0.27, R_DOOR.z1 + 0.4], 0.014, M.brass, cur, 5)
  const shelf = k.group(R.x0 + 0.16, 1.62, -1.9, { parent: cur })
  k.box(0.28, 0.03, 1.2, M.wood, 0, 0, 0, { parent: shelf })
  for (const sz of [-0.5, 0.5]) k.box(0.03, 0.16, 0.03, M.woodD, -0.12, -0.16, sz, { parent: shelf })
  const tin = k.mat('#9a9c98', { rough: 0.35, metal: 0.6 })
  k.cyl(0.1, 0.09, 0.16, tin, 0.02, 0.03, -0.4, { parent: shelf })
  k.cyl(0.08, 0.075, 0.12, k.mat('#c8b48a', { rough: 0.4, metal: 0.3 }), 0.02, 0.03, -0.12, { parent: shelf })
  k.cyl(0.06, 0.07, 0.18, k.mat('#ece4d2', { rough: 0.3 }), 0.02, 0.03, 0.14, { parent: shelf })
  k.cyl(0.12, 0.12, 0.03, M.iron, 0.04, 0.03, 0.42, { parent: shelf })
  rod(k, [0.04, 0.05, 0.42], [0.1, 0.06, 0.62], 0.012, M.iron, shelf, 4)
  stage[5].push(cur)
  // 6: рубель и скалка — на столе
  const rb = k.group(R.x0 + 0.62, 0.785, -1.8)
  k.box(0.1, 0.05, 0.72, M.wood, 0, 0, 0, { parent: rb })
  for (let i = 0; i < 14; i++) k.box(0.1, 0.02, 0.02, M.woodD, 0, 0.05, -0.3 + i * 0.045, { parent: rb, cast: false })
  k.cyl(0.025, 0.025, 0.14, M.woodD, 0, 0.025, 0.42, { parent: rb, rx: 90, seg: 8 })
  k.cyl(0.035, 0.035, 0.36, k.mat('#c8a878', { rough: 0.7 }), 0.18, 0.035, -0.55, { parent: rb, rz: 90, seg: 10 })
  for (const s of [-1, 1]) k.cyl(0.014, 0.014, 0.1, M.woodD, 0.18 + s * 0.23, 0.035, -0.55, { parent: rb, rz: 90, seg: 6 })
  stage[6].push(rb)
  // 7: ковёр над матрацем
  const kov = k.plane(1.9, 1.2, k.mat('#ffffff', { map: kovTex(), rough: 1 }), R_MAT.x, 1.25, R.zb + 0.045)
  stage[7].push(kov)
  // 8: пеленки на верёвке, колясочка
  const kids = k.group()
  rod(k, [XD + 1.0, 2.5, -2.3], [R.x1 - 0.05, 2.5, -1.0], 0.005, M.iron, kids, 3)
  for (let i = 0; i < 4; i++) drape(k, 0.42, 0.5, 2, 0.02, M.cloth, XD + 1.35 + i * 0.5, 2.49, -2.15 + i * 0.27, { parent: kids, ry: -22 })
  stage[8].push(kids)
  const pram = k.group(XD + 1.5, 0, -1.25)
  const wicker = k.mat('#b8a07a', { rough: 0.9 })
  for (const sx of [-0.32, 0.32])
    for (const sz of [-0.26, 0.26]) {
      const wh = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.012, 5, 18), M.iron)
      wh.position.set(sx, 0.17, sz)
      wh.castShadow = true
      pram.add(wh)
    }
  k.box(0.7, 0.04, 0.5, M.iron, 0, 0.32, 0, { parent: pram })
  soft(k, 0.86, 0.36, 0.46, 0.1, wicker, 0, 0.36, 0, pram)
  const hood = new THREE.Mesh(new THREE.SphereGeometry(0.26, 14, 8, 0, Math.PI, 0, Math.PI / 2), k.mat('#3a3430', { rough: 0.9, side: THREE.DoubleSide }))
  hood.rotation.set(0, Math.PI / 2, 0)
  hood.scale.set(1, 1, 0.9)
  hood.position.set(-0.26, 0.68, 0)
  pram.add(hood)
  rod(k, [0.42, 0.62, -0.2], [0.62, 0.95, -0.2], 0.012, M.iron, pram, 5)
  rod(k, [0.42, 0.62, 0.2], [0.62, 0.95, 0.2], 0.012, M.iron, pram, 5)
  rod(k, [0.62, 0.95, -0.22], [0.62, 0.95, 0.22], 0.016, M.woodD, pram, 5)
  stage[8].push(pram)
  return { mat: matG, door, stage, primusFlame, glow, pram, yardM }
}

// ───────────── E. Музей-особняк ─────────────

interface Museum {
  wood: THREE.Group
  feast: THREE.Group
  fire: THREE.Mesh
}

/** Мраморное изваяние: задрапированная фигура на постаменте; torch — с поднятым светильником. */
function statue(k: Kit, M: Mats, parent: THREE.Object3D, x: number, y: number, z: number, h: number, turn: number, torch: boolean): void {
  const g = k.group(x, y, z, { parent, ry: turn })
  k.box(0.5, 0.9, 0.5, M.marble, 0, 0, 0, { parent: g })
  k.box(0.6, 0.08, 0.6, M.marble, 0, 0.9, 0, { parent: g })
  const s = h / 1.8
  taper(k, [[0, 0.98, 0], [0.02, 0.98 + 0.5 * s, 0.02], [0, 0.98 + 1.1 * s, 0]], (t) => (0.2 - 0.1 * t) * s, M.marble, { parent: g, sides: 12 })
  k.ball(0.17 * s, M.marble, 0, 0.98 + 1.1 * s, 0.01, { parent: g, scale: [1.2, 0.8, 0.9] })
  k.ball(0.1 * s, M.marble, 0, 0.98 + 1.32 * s, 0.02, { parent: g })
  // драпировка через плечо
  taper(k, [[-0.16 * s, 0.98 + 1.15 * s, 0.05], [0.05 * s, 0.98 + 0.7 * s, 0.14 * s], [0.18 * s, 0.98 + 0.25 * s, 0.08]], 0.045 * s, M.marble, { parent: g, sides: 8 })
  if (torch) {
    taper(k, [[0.12 * s, 0.98 + 1.1 * s, 0], [0.2 * s, 0.98 + 1.4 * s, 0.04], [0.22 * s, 0.98 + 1.7 * s, 0.06]], 0.035 * s, M.marble, { parent: g, sides: 8 })
    k.lathe([[0.001, 0], [0.06, 0.04], [0.08, 0.12], [0.001, 0.14]], M.gilt, 0.22 * s, 0.98 + 1.72 * s, 0.06, { parent: g })
  } else taper(k, [[-0.12 * s, 0.98 + 1.1 * s, 0], [-0.16 * s, 0.98 + 0.8 * s, 0.1], [-0.08 * s, 0.98 + 0.6 * s, 0.16 * s]], 0.035 * s, M.marble, { parent: g, sides: 8 })
}

function chandelier(k: Kit, M: Mats, parent: THREE.Object3D, x: number, y: number, z: number, s = 1): void {
  const g = k.group(x, y, z, { parent })
  rod(k, [0, 0, 0], [0, -0.7 * s, 0], 0.012, M.gilt, g, 5)
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.5 * s, 0.02 * s, 6, 24), M.gilt)
  ring.rotation.x = Math.PI / 2
  ring.position.y = -0.95 * s
  g.add(ring)
  k.lathe([[0.001, 0], [0.12 * s, 0.05 * s], [0.06 * s, 0.25 * s], [0.001, 0.3 * s]], M.gilt, 0, -1.05 * s, 0, { parent: g })
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2
    k.cyl(0.012 * s, 0.012 * s, 0.12 * s, k.mat('#f4ecd8', { rough: 0.6 }), Math.cos(a) * 0.5 * s, -0.95 * s, Math.sin(a) * 0.5 * s, { parent: g, cast: false, seg: 5 })
    k.ball(0.02 * s, k.glow('#fff2c8', 0.9), Math.cos(a) * 0.5 * s, -0.8 * s, Math.sin(a) * 0.5 * s, { parent: g, cast: false, seg: 5 })
    rod(k, [0, -0.72 * s, 0], [Math.cos(a) * 0.5 * s, -0.95 * s, Math.sin(a) * 0.5 * s], 0.006, M.gilt, g, 4)
  }
}

function museumE(k: Kit, M: Mats): Museum {
  const g = k.group()
  const stucco = k.tex(plaster('#e6dcc4', { worn: 0.08, key: 'arb-mus' }), [3, 3], { rough: 0.9 })
  const whiteW = k.mat('#f0ebdc', { rough: 0.85 })
  const T = 0.3
  // задняя стена с окном над лестницей, боковые стены, перегородки с проёмами
  wallX(k, E.s0 - T, E.d1 + T, E.zb, T, 0, E.h, stucco, [hole(XE - 10.6, 3.6, 1.4, 2.3)], g)
  sash(k, XE - 9.9, 3.6, 1.4, 2.3, E.zb, T, M.frame, M.glass, g, { arch: true, rows: 3 })
  wallZ(k, E.s0 - T, T, E.zb - 0.01, E.zf, 0, E.h, stucco, [], g)
  wallZ(k, E.d1, T, E.zb - 0.01, E.zf, 0, E.h, stucco, [hole(-4.6, 1.0, 1.6, 2.4)], g)
  wallZ(k, E.s1, E.h0 - E.s1, E.zb, E.zf, 0, E.h, whiteW, [hole(-3.9, 0, 2.6, 4.0)], g)
  wallZ(k, E.h1, E.d0 - E.h1, E.zb, E.zf, 0, E.h, whiteW, [hole(-3.6, 0, 1.7, 3.0)], g)
  // окно столовой
  const sw = k.group(E.d1 + T / 2, 0, -3.8, { parent: g, ry: 90 })
  k.box(1.6, 0.06, 0.08, M.frame, 0, 1.0, 0, { parent: sw })
  k.box(1.6, 0.06, 0.08, M.frame, 0, 3.34, 0, { parent: sw })
  for (const s of [-1, 1]) k.box(0.06, 2.4, 0.08, M.frame, s * 0.77, 1.0, 0, { parent: sw })
  k.box(0.04, 2.4, 0.05, M.frame, 0, 1.0, 0, { parent: sw })
  k.plane(1.56, 2.36, M.glass, 0, 2.2, -0.01, { parent: sw })
  // полы
  slab(k, E.s0 - T, E.s1, E.zb - T, E.zf, 0, 0.12, tm(k, rep(checkerTex(), 1 / 1.2), { rough: 0.3 }), g)
  slab(k, E.s1, E.d0, E.zb - T, E.zf, 0, 0.12, tm(k, rep(parquetTex(), 1), { rough: 0.45 }), g)
  slab(k, E.d0, E.d1 + T, E.zb - T, E.zf, 0, 0.12, tm(k, rep(planks('#6a4a2c', { dir: 'h', n: 10, worn: 0.4, key: 'arb-dine-floor' }), 1 / 2), { rough: 0.5 }), g)
  // потолки: лестница, белый зал (плафон — отдельно), столовая — ниже, с кессонами
  slab(k, E.s0, E.s1, E.zb, E.zf, E.h, 0.05, stucco, g, true)
  slab(k, E.h0, E.h1, E.zb, E.zf, E.h, 0.05, whiteW, g, true)
  k.plane(E.h1 - E.h0 - 0.2, E.zf - E.zb - 0.4, k.mat('#ffffff', { map: plafondTex(), rough: 0.9 }), XE, E.h - 0.012, (E.zb + E.zf) / 2 - 0.1, { parent: g, rx: 90 })
  k.box(E.d1 - E.d0, 0.1, E.zf - E.zb, M.oakD, (E.d0 + E.d1) / 2, E.dh, (E.zb + E.zf) / 2, { parent: g })
  k.box(E.d1 - E.d0, E.h - E.dh - 0.1, 0.1, stucco, (E.d0 + E.d1) / 2, E.dh + 0.1, E.zf - 0.05, { parent: g })
  for (let x = E.d0 + 0.9; x < E.d1 - 0.5; x += 1.1) k.box(0.14, 0.2, E.zf - E.zb, M.oakD, x, E.dh - 0.2, (E.zb + E.zf) / 2, { parent: g })
  // ── лестница «с мраморными изваяниями на площадках» ──
  const tread = M.marble
  for (let i = 0; i < ST.n; i++) {
    const x = ST.x0 + i * ST.run
    k.box(ST.run + 0.02, ST.rise * (i + 1), ST.z1 - ST.z0, tread, x + ST.run / 2, 0, (ST.z0 + ST.z1) / 2, { parent: g })
    k.box(ST.run - 0.04, 0.012, 0.9, M.red, x + ST.run / 2, ST.rise * (i + 1), (ST.z0 + ST.z1) / 2, { parent: g, cast: false })
  }
  k.box(E.s1 - ST_TOP, ST.n * ST.rise, ST.z1 - ST.z0 + 0.6, tread, (ST_TOP + E.s1) / 2, 0, (ST.z0 + ST.z1 + 0.6) / 2, { parent: g })
  // балюстрада по переднему краю
  for (let i = 0; i <= ST.n + 4; i++) {
    const x = ST.x0 + 0.12 + i * ST.run
    const y = stairY(x)
    k.lathe([[0.001, 0], [0.045, 0], [0.03, 0.12], [0.05, 0.4], [0.025, 0.66], [0.04, 0.76], [0.001, 0.78]], M.marble, x, y, ST.z1 + 0.06, { parent: g })
  }
  taper(k, [[ST.x0, 0.85, ST.z1 + 0.06], [ST_TOP, ST.n * ST.rise + 0.85, ST.z1 + 0.06], [E.s1 - 0.1, ST.n * ST.rise + 0.85, ST.z1 + 0.06]], 0.05, M.marble, { parent: g, sides: 8, seg: 40 })
  statue(k, M, g, ST.x0 - 0.45, 0, ST.z1 + 0.25, 1.7, 30, true)
  statue(k, M, g, E.s1 - 0.5, ST.n * ST.rise, ST.z0 + 0.45, 1.9, -20, false)
  // дверь наверху, на площадке
  k.box(1.2, 2.5, 0.08, M.oakD, E.s1 - 1.7, ST.n * ST.rise, E.zb + 0.05, { parent: g })
  k.box(1.4, 0.12, 0.12, M.gilt, E.s1 - 1.7, ST.n * ST.rise + 2.5, E.zb + 0.08, { parent: g })
  chandelier(k, M, g, XE - 9.6, E.h, -2.6, 0.9)
  // ── белый зал ──
  // побелка задней стены, пилястры и карниз
  wallX(k, E.h0, E.h1, E.zb + 0.02, 0.02, 0, E.h, whiteW, [], g, false)
  for (const x of [E.h0 + 0.4, XE + 1.4, E.h1 - 0.4]) {
    k.box(0.5, E.h - 0.4, 0.12, M.white, x, 0, E.zb + 0.06, { parent: g })
    k.box(0.66, 0.24, 0.2, M.gilt, x, E.h - 0.64, E.zb + 0.1, { parent: g })
  }
  k.box(E.h1 - E.h0, 0.3, 0.3, M.white, XE, E.h - 0.35, E.zb + 0.15, { parent: g })
  // стена Пюви де Шаванна
  const pz = E.zb + 0.04
  k.plane(5.9, 3.7, k.mat('#ffffff', { map: puvisTex(), rough: 0.95 }), XE - 2.45, 3.25, pz)
  for (const y of [5.1, 1.26]) k.box(6.2, 0.14, 0.06, M.gilt, XE - 2.45, y, pz + 0.01, { parent: g })
  for (const x of [XE - 5.47, XE + 0.57]) k.box(0.14, 3.98, 0.06, M.gilt, x, 1.26, pz + 0.01, { parent: g })
  // камин с фарфором
  const km = k.group(KAMIN.x, 0, KAMIN.z + 0.02, { parent: g })
  for (const s of [-1, 1]) k.box(0.32, 1.25, 0.42, M.marble, s * 0.92, 0, 0.21, { parent: km })
  k.box(2.3, 0.14, 0.52, M.marble, 0, 1.25, 0.26, { parent: km })
  k.box(2.1, 0.12, 0.36, M.marble, 0, 1.11, 0.2, { parent: km })
  k.box(1.5, 1.1, 0.06, k.mat('#141210', { rough: 1 }), 0, 0, 0.04, { parent: km })
  k.box(2.4, 0.06, 0.8, M.marble, 0, 0, 0.4, { parent: km })
  for (const [x, r] of [[-0.25, 0.07], [0.15, 0.08], [-0.05, 0.065]] as const) k.cyl(r, r, 0.8, k.mat('#6a4a2a', { rough: 1 }), x, 0.1 + r, 0.32, { parent: km, rz: 90, seg: 8 })
  const fire = k.box(0.9, 0.05, 0.3, k.glow('#ff9a40', 0.7), 0, 0.07, 0.3, { parent: km, cast: false })
  for (const [x, hh] of [[-0.25, 0.32], [0.0, 0.42], [0.22, 0.3]] as const) k.cyl(0.0, 0.08, hh, k.glow('#ffb860', 0.75), x, 0.16, 0.32, { parent: km, cast: false, seg: 8 })
  rod(k, [-0.75, 0.2, 0.62], [0.75, 0.2, 0.62], 0.015, M.brass, km, 5)
  // фарфор на каминной доске: вазы, часы, фигурки
  for (const s of [-1, 1]) {
    k.lathe([[0.001, 0], [0.07, 0], [0.11, 0.1], [0.08, 0.26], [0.05, 0.32], [0.07, 0.38], [0.001, 0.38]], M.cobalt, s * 0.82, 1.39, 0.25, { parent: km })
    k.lathe([[0.001, 0], [0.05, 0], [0.04, 0.1], [0.06, 0.18], [0.02, 0.24], [0.001, 0.25]], M.porcelain, s * 0.45, 1.39, 0.28, { parent: km })
  }
  k.box(0.36, 0.42, 0.18, M.gilt, 0, 1.39, 0.24, { parent: km })
  k.cyl(0.11, 0.11, 0.012, M.porcelain, 0, 1.66, 0.334, { parent: km, rx: 90, seg: 16 })
  // зеркало над камином
  k.box(1.7, 1.9, 0.06, M.gilt, 0, 1.6, 0.03, { parent: km })
  k.plane(1.5, 1.7, k.mat('#c8d0d0', { rough: 0.12, metal: 0.15 }), 0, 2.55, 0.065, { parent: km })
  // большая ваза на тумбе — «трогают руками то, что трогать воспрещено»
  const vg = k.group(VASE.x, 0, VASE.z, { parent: g })
  k.box(0.56, 0.95, 0.56, M.marble, 0, 0, 0, { parent: vg })
  k.lathe([[0.001, 0], [0.16, 0], [0.12, 0.08], [0.26, 0.4], [0.2, 0.72], [0.1, 0.84], [0.14, 0.94], [0.001, 0.94]], M.cobalt, 0, 0.95, 0, { parent: vg })
  for (const y of [1.1, 1.62]) {
    const band = new THREE.Mesh(new THREE.TorusGeometry(y > 1.5 ? 0.21 : 0.2, 0.012, 5, 22), M.gilt)
    band.rotation.x = Math.PI / 2
    band.position.y = y
    vg.add(band)
  }
  const nt = signTex('arb-netrogat', 2.4, 0.6, [{ text: 'РУКАМИ НЕ ТРОГАТЬ', size: 0.3, ls: 0.06 }], { bg: '#efe6d0', fg: INK, border: INK, worn: 0.2 })
  k.plane(0.4, 0.1, k.mat('#ffffff', { map: nt, rough: 0.8 }), 0, 0.72, 0.284, { parent: vg })
  chandelier(k, M, g, XE - 1.4, E.h, -3.0, 1.2)
  chandelier(k, M, g, XE + 3.2, E.h, -3.0, 1.0)
  // ── столовая, обшитая дубовой панелью ──
  const oakH = 3.4
  wallX(k, E.d0 + 0.006, E.d1 - 0.006, E.zb + 0.026, 0.02, 0, oakH, M.oak, [], g, false)
  wallZ(k, E.d1 - 0.026, 0.02, E.zb + 0.006, E.zf, 0, oakH, M.oak, [hole(-4.6, 1.0, 1.6, 2.4)], g, false)
  wallZ(k, E.d0 + 0.006, 0.02, E.zb + 0.006, E.zf, 0, oakH, M.oak, [hole(-3.6, 0, 1.7, 3.0)], g, false)
  for (const [x0, x1, z] of [[E.d0, E.d1, E.zb + 0.06]] as const) {
    k.box(x1 - x0 - 0.04, 0.16, 0.1, M.oakD, (x0 + x1) / 2, oakH, z, { parent: g })
    k.box(x1 - x0 - 0.04, 0.08, 0.14, M.oakD, (x0 + x1) / 2, oakH + 0.16, z, { parent: g })
  }
  // длинный стол и стулья
  const tg = k.group(XE + 9.4, 0, -3.5, { parent: g })
  k.box(4.2, 0.07, 1.2, M.oakD, 0, 0.74, 0, { parent: tg })
  k.box(4.3, 0.02, 1.3, M.cloth, 0, 0.81, 0, { parent: tg, cast: false })
  for (const sx of [-1.9, 0, 1.9]) for (const sz of [-0.48, 0.48]) k.lathe([[0.001, 0], [0.06, 0], [0.04, 0.12], [0.07, 0.36], [0.035, 0.6], [0.05, 0.74], [0.001, 0.74]], M.oakD, sx, 0, sz, { parent: tg })
  const chair = (x: number, z: number, turn: number) => {
    const c = k.group(x, 0, z, { parent: tg, ry: turn })
    k.box(0.46, 0.05, 0.44, M.oakD, 0, 0.46, 0, { parent: c })
    for (const sx of [-0.19, 0.19]) for (const sz of [-0.18, 0.18]) k.box(0.04, 0.46, 0.04, M.oakD, sx, 0, sz, { parent: c })
    k.box(0.46, 0.7, 0.05, M.oakD, 0, 0.5, -0.2, { parent: c })
    k.box(0.36, 0.12, 0.07, M.oakD, 0, 1.18, -0.2, { parent: c })
  }
  for (const sx of [-1.3, 0, 1.3]) {
    chair(sx, -0.85, 0)
    chair(sx, 0.85, 180)
  }
  // резной буфет у задней стены
  const bf = k.group(XE + 9.4, 0, E.zb + 0.36, { parent: g })
  k.box(2.6, 0.95, 0.62, M.oakD, 0, 0, 0, { parent: bf })
  k.box(2.7, 0.06, 0.68, M.oakD, 0, 0.95, 0, { parent: bf })
  k.box(2.5, 1.3, 0.4, M.oakD, 0, 1.4, -0.1, { parent: bf })
  for (const sx of [-1.15, 1.15]) k.lathe([[0.001, 0], [0.05, 0], [0.035, 0.15], [0.06, 0.3], [0.035, 0.42], [0.05, 0.45], [0.001, 0.45]], M.oakD, sx, 1.0, 0.12, { parent: bf })
  for (const sx of [-0.6, 0.6]) k.box(1.0, 1.1, 0.04, M.glass, sx, 1.5, 0.11, { parent: bf, cast: false })
  for (let i = 0; i < 5; i++) k.cyl(0.11, 0.11, 0.02, M.porcelain, -0.9 + i * 0.45, 1.75, 0.0, { parent: bf, rx: 80, seg: 14 })
  k.extrude([[-1.3, 0], [1.3, 0], [0.9, 0.3], [0.3, 0.45], [0, 0.6], [-0.3, 0.45], [-0.9, 0.3]], 0.12, M.oakD, 0, 2.7, 0.05, { parent: bf })
  for (const sx of [-0.6, 0.6]) for (const y of [0.25, 0.65]) k.ball(0.08, k.mat('#5a3a24', { rough: 0.5 }), sx, y, 0.32, { parent: bf, scale: [1, 1, 0.4] })
  chandelier(k, M, g, XE + 9.4, E.dh, -3.5, 0.9)
  // ── фасад «прекрасного здания» над срезом: антаблемент, аттик, фронтон; пилястры по рёбрам залов ──
  const facM = k.tex(plaster('#e2d6bc', { worn: 0.35, key: 'arb-mus-fac' }), [4, 4], { rough: 0.9 })
  const fz = E.zf + 0.3
  k.box(E.d1 - E.s0 + 1.2, 2.6, 0.6, facM, (E.s0 + E.d1) / 2, E.h, fz - 0.3, { parent: g })
  k.box(E.d1 - E.s0 + 1.6, 0.26, 0.9, M.white, (E.s0 + E.d1) / 2, E.h + 0.5, fz - 0.3, { parent: g })
  k.box(E.d1 - E.s0 + 1.8, 0.3, 1.0, M.white, (E.s0 + E.d1) / 2, E.h + 2.6, fz - 0.3, { parent: g })
  for (let x = E.s0 - 0.4; x <= E.d1 + 0.4; x += 0.42) k.box(0.18, 0.16, 0.12, M.white, x, E.h + 2.44, fz + 0.06, { parent: g, cast: false })
  k.extrude([[-6.6, 0], [6.6, 0], [0, 2.4]], 0.5, M.white, XE, E.h + 2.9, fz + 0.1, { parent: g })
  k.extrude([[-5.9, 0.18], [5.9, 0.18], [0, 2.05]], 0.12, facM, XE, E.h + 2.9, fz + 0.16, { parent: g })
  const cart = signTex('arb-cartouche', 2.4, 1.0, [{ text: 'MDCCCXII', size: 0.34, ls: 0.2, serif: true }], { bg: '#e2d6bc', fg: '#6a5a40', worn: 0.3 })
  k.plane(1.8, 0.7, k.mat('#ffffff', { map: cart, rough: 0.9 }), XE, E.h + 3.6, fz + 0.23, { parent: g })
  const roofM = k.texN(roofTin('#55605a'), 6, 2, { rough: 0.7, metal: 0.25 })
  const rf = k.box(E.d1 - E.s0 + 1.4, 0.12, 6, roofM, (E.s0 + E.d1) / 2, E.h + 2.95, -2.6, { parent: g })
  rf.rotation.x = 0.32
  for (const x of [E.s0 - 0.15, (E.s1 + E.h0) / 2, (E.h1 + E.d0) / 2, E.d1 + 0.15]) {
    k.box(0.7, E.h, 0.22, M.white, x, 0, E.zf + 0.1, { parent: g })
    k.box(0.86, 0.3, 0.32, M.white, x, E.h - 0.3, E.zf + 0.12, { parent: g })
    k.box(0.86, 0.3, 0.32, M.white, x, 0, E.zf + 0.12, { parent: g })
  }
  // цоколь со ступенями перед срезом
  k.box(E.d1 - E.s0 + 1.2, 0.3, 1.2, k.mat('#a8a090', { rough: 0.9 }), (E.s0 + E.d1) / 2, -0.18, E.zf + 0.6, { parent: g })
  k.bake(g)

  // ── видения ──
  // дрова: «камин — штука невыгодная: слишком много уходит дров»
  const wood = k.group(KAMIN.x + 1.9, 0, KAMIN.z + 0.9)
  const logM = k.mat('#c8a070', { rough: 0.9, transparent: true, opacity: 0.55 })
  for (let row = 0; row < 7; row++)
    for (let i = 0; i < 6 - (row >> 1); i++) {
      const lg = k.cyl(0.11, 0.11, 0.9, logM, -0.6 + i * 0.23 + (row % 2) * 0.11, 0.11 + row * 0.2, 0, { parent: wood, rx: 90, seg: 7, cast: false })
      lg.renderOrder = 2
    }
  // пир бывшего хозяина-купца
  const feast = k.group(XE + 9.4, 0.83, -3.5)
  const ghostFood = (color: string) => k.mat(color, { rough: 0.6, transparent: true, opacity: 0.55 })
  k.cyl(0.36, 0.3, 0.03, ghostFood('#f2eee2'), 1.2, 0, 0, { parent: feast, seg: 16 })
  k.ball(0.2, ghostFood('#c88a5a'), 1.2, 0.14, 0, { parent: feast, scale: [1.6, 0.8, 0.9] })
  k.ball(0.09, ghostFood('#c88a5a'), 1.5, 0.2, 0, { parent: feast })
  k.lathe([[0.001, 0], [0.16, 0], [0.18, 0.2], [0.1, 0.36], [0.05, 0.4], [0.07, 0.55], [0.001, 0.56]], ghostFood('#d8b060'), 0.4, 0, -0.25, { parent: feast })
  for (const [x, z] of [[0.7, 0.3], [0.0, -0.3], [-0.6, 0.25]] as const) {
    k.cyl(0.04, 0.045, 0.3, ghostFood('#4a5a3a'), x, 0, z, { parent: feast, seg: 8 })
    k.cyl(0.012, 0.02, 0.1, ghostFood('#4a5a3a'), x, 0.3, z, { parent: feast, seg: 6 })
  }
  k.cyl(0.24, 0.2, 0.12, ghostFood('#c8a060'), -0.3, 0, -0.1, { parent: feast, seg: 14 })
  return { wood, feast, fire }
}

// ───────────── люди ─────────────

const STAND: Pose = { sit: false, lean: 0, twist: 0, bow: 0, head: [0, 0, 0], armL: ARMS.down, armR: ARMS.down }
/** Поэт за конторкой — сквозь левое стекло большого окна (переплёт — вне кадра). */
const TELE_POET: View3D = { at: [TG.x0 + 1.5, 1.66, FAC_Z - 1.7], w: 1.3, h: 1.15, pitch: 0 }
/** Обнимает матрац обеими руками (сидя в пролётке). */
const HUG: Pose = { armL: [74, -26, 46, -36], armR: [74, -26, 46, -36] }

/** Седок в пролётке: сидит лицом вперёд (+X пролётки). */
function rider(k: Kit, c: Cab, look: typeof MOLODOY, near: boolean, pose: Pose = {}): Doll {
  const s = near ? c.seatNear : c.seatFar
  const d = doll(k, look, s[0], s[2], { sit: true, seat: c.seatY, turn: 90, ...HUG, ...pose }, { parent: c.root })
  seatLegs(d, 70)
  return d
}

function driver(k: Kit, c: Cab): Doll {
  const d = doll(k, IZVOZCHIK16, c.box[0], c.box[2], { sit: true, seat: c.boxY, turn: 90, armL: [40, -6, 50, -10], armR: [40, -6, 50, -10], head: [0, 6, 0] }, { parent: c.root })
  seatLegs(d, 60)
  d.life = 0.6
  return d
}

interface CabRun {
  c: Cab
  mat: THREE.Group
  z: number
  dir: 1 | -1
  phase: number
}

interface Parts {
  views: Record<string, View3D>
  st: Street
  room: Room
  mus: Museum
}

function people(k: Kit, P: Parts): void {
  const M = mats(k)
  // ── Лиза бежит по ближнему тротуару ──
  const liza = doll(k, LIZA_CAP, -9, 0.9, { ...STAND, turn: 90 })
  liza.root.position.y = 0.15
  liza.root.visible = false
  k.talker('liza', liza)

  // ── извозчики с матрацами на мостовой ──
  const runs: CabRun[] = []
  const mkRun = (z: number, dir: 1 | -1, phase: number, a: typeof MOLODOY, b: typeof MOLODOY, horse = CAB_HORSE) => {
    const c = cab(k, 0, z, dir > 0 ? 0 : 180, { horse })
    driver(k, c)
    rider(k, c, a, true, { head: [20, -4, 0] })
    rider(k, c, b, false, { head: [-20, -4, 0] })
    const mat = uprightMatrac(k, M, c.root, -0.15, 1.02, 0, -38)
    runs.push({ c, mat, z, dir, phase })
  }
  mkRun(LANE_R, 1, 0.12, SEREDNYAK, SEREDNYACHKA, CAB_HORSE_GREY)
  mkRun(LANE_L, -1, 0.55, MOLODOY, MOLODAYA)
  mkRun(LANE_R, 1, 0.62, MOLODOY, MOLODAYA)

  // ── извозчик у тротуара: молодожёны или поэт ──
  const F = cab(k, FCAB.x, FCAB.z, 0)
  driver(k, F)
  const fMat = uprightMatrac(k, M, F.root, -0.15, 1.02, 0, -38)
  const fHim = rider(k, F, MOLODOY, true, { head: [30, -6, 0] })
  const fHer = rider(k, F, MOLODAYA, false, { head: [-30, -6, 0] })
  const poet = rider(k, F, POET, true, { head: [60, -14, 0], lean: -10 })
  k.talker('poet17', poet)
  // матрац говорит: подпрыгивает, звенит пружинами
  let matTalk = 0
  let matTalkAt = -10
  let clock = 0
  k.talker('matrac', {
    say(sec: number) {
      matTalk = sec
      matTalkAt = clock
    },
  })

  // ── прохожие ──
  const walkers = [doll(k, PROHOZHIE[0], -7, -9.7, { ...STAND, turn: 90 }), doll(k, PROHOZHIE[2], 10, 1.6, { ...STAND, turn: -90 })]
  for (const d of walkers) d.root.position.y = 0.15
  const loop = (d: Doll, a: P2, b: P2, speed: number, pause = 1.5) => {
    const go = async (j: number): Promise<void> => {
      const [x, z] = j % 2 ? b : a
      await d.walkTo(x, z, speed)
      await d.wait(pause + (j % 3) * 0.7)
      return go(j + 1)
    }
    void go(1)
  }
  loop(walkers[0], [-7, -9.7], [18, -9.9], 0.8)
  loop(walkers[1], [10, 1.6], [-16, 1.9], 0.75)
  // перед матрацевладельцами — шляпы долой
  const resp = [doll(k, PROHOZHIE[0], FCAB.x + 3.4, 0.0, { ...STAND, turn: -120 }), doll(k, PROHOZHIE[2], FCAB.x + 4.5, 0.5, { ...STAND, turn: -110 })]
  for (const d of resp) d.root.position.y = 0.15

  // ── «человек, лишенный матраца»: поэт пешком, девушки, такси ──
  const poorPoet = doll(k, POET, 3.0, 0.9, { ...STAND, turn: 90, bow: 10, head: [0, 14, 0], armL: ARMS.back, armR: ARMS.back })
  poorPoet.root.position.y = 0.15
  const girls = [doll(k, DEVUSHKA, 6.6, 1.5, { ...STAND, turn: -110, head: [0, -6, 14], armL: [60, -20, 120, -60], armR: ARMS.down }), doll(k, DEVUSHKA, 7.3, 1.2, { ...STAND, turn: -80, head: [10, -10, -10], armL: ARMS.down, armR: [70, -10, 130, -60] })]
  tintDoll(girls[1], '#e8d4c4')
  for (const d of girls) d.root.position.y = 0.15
  const lender = doll(k, PROHOZHIE[0], 0.2, 1.4, { ...STAND, turn: -120, armL: [30, 40, 30, 0], armR: [30, 40, 30, 0], head: [-30, 0, 0] })
  lender.root.position.y = 0.15
  const taxi: Car = tourer(k, { color: '#2e2a26', top: true, x: -12, z: -2.6 })
  const chk = canvasTex('arb-taxi', 256, 32, (ctx, w) => {
    for (let i = 0; i < w / 16; i++)
      for (let j = 0; j < 2; j++) {
        ctx.fillStyle = (i + j) % 2 ? '#efe6d0' : '#1c1915'
        ctx.fillRect(i * 16, j * 16, 16, 16)
      }
  })
  for (const s of [-1, 1]) k.plane(2.4, 0.12, k.mat('#ffffff', { map: chk, rough: 0.6 }), 0.85, 0.95, s * 0.475, { parent: taxi.body, ry: s > 0 ? 0 : 180 })
  const shofer = doll(k, SHOFER, 1.45, -0.24, { sit: true, seat: 0.8, turn: 90, armL: [50, -6, 40, -10], armR: [150, 20, 40, 0], head: [80, -6, 0] }, { parent: taxi.root })
  seatLegs(shofer, 70)
  const poorGroup = [poorPoet, ...girls, lender]

  // ── телеграф: поэт у конторки, очередь ──
  const tz = FAC_Z - 0.45 - 0.75
  const teleX = TG.x0 + 1.5
  const telePoet = doll(k, POET, teleX, tz - 0.5, { ...STAND, turn: 0, bow: 4, head: [8, -14, 0], armL: [40, -6, 50, -20], armR: [56, -10, 40, -20] })
  const que = [doll(k, PORTFEL, teleX + 1.1, tz - 1.35, { ...STAND, turn: -20, armL: [50, -10, 100, -40], armR: ARMS.down, head: [0, -6, 0] }), doll(k, PROHOZHIE[0], teleX + 0.35, tz - 1.8, { ...STAND, turn: 15, armL: ARMS.back, armR: [40, -10, 60, -20] })]
  const clerk = doll(k, PROHOZHIE[1], TG.x0 + 7.3, FAC_Z - 0.45 - 4.4 + 0.4, { ...STAND, turn: 0, bow: 10, head: [0, 14, 0], armL: [40, -10, 60, -30], armR: [40, -10, 60, -30] })
  const teleGroup = [telePoet, ...que, clerk]

  // ── рынок: продавец, середняк пробует пружины ──
  const seller = doll(k, LOTOCHNIK, MKT.x0 + 0.9, FAC_Z + 2.0, { ...STAND, turn: 40, armR: [80, -20, 30, 0], head: [0, -6, 0] })
  const buyer = doll(k, SEREDNYAK, MKT.x0 + 3.9, FAC_Z + 2.3, { ...STAND, turn: 180, bow: 14, armR: [70, -6, 20, 0], armL: ARMS.back, head: [0, 10, 0] })
  const buyerW = doll(k, SEREDNYACHKA, MKT.x0 + 4.7, FAC_Z + 2.6, { ...STAND, turn: 200, armL: ARMS.front, armR: ARMS.front, head: [0, 6, 0] })
  for (const d of [seller, buyer, buyerW]) d.root.position.y = 0.15

  // ── комната: матрацевладелец, финагент, девушки, жена, дети ──
  const owner = doll(k, MOLODOY, XD - 0.3, -2.0, { ...STAND })
  // дома — без кепки: снять и спрятать
  owner.hat(true, 'L')
  const cap = owner.armL.c.children[owner.armL.c.children.length - 1]
  if (cap) cap.visible = false
  owner.root.visible = false
  const fin = doll(k, FINAGENT, R.x1 - 0.6, R_DOOR.z0 + 0.5, { ...STAND, turn: -90, armL: [40, -10, 90, -30], armR: [60, -10, 30, 0] })
  // портфель под мышкой
  const bag = k.group(0, -0.1, 0.06, { parent: fin.armL.c })
  k.box(0.38, 0.27, 0.07, k.mat('#4a3020', { rough: 0.5 }), 0, -0.14, 0, { parent: bag })
  k.box(0.06, 0.04, 0.08, M.brass, 0, -0.02, 0.01, { parent: bag })
  const rgirls = [doll(k, DEVUSHKA, XD + 0.8, -1.6, { ...STAND, turn: -40 }), doll(k, DEVUSHKA, XD + 1.4, -1.2, { ...STAND, turn: -60 })]
  tintDoll(rgirls[1], '#e8d4c4')
  const wife = doll(k, MOLODAYA, XD + 1.2, -3.0, { ...STAND, turn: 140, bow: 14, armL: [50, -10, 50, -20], armR: [50, -10, 50, -20] })
  const kids = [doll(k, REBENOK, XD - 0.9, -2.5, { ...STAND, turn: 20, armR: ARMS.wave }), doll(k, REBENOK, XD + 0.4, -2.6, { ...STAND, turn: -20 })]
  tintDoll(kids[1], '#ead6c6')
  for (const d of [fin, ...rgirls, wife, ...kids]) d.root.visible = false

  // ── музей: «особая категория людей», экскурсия, видения ──
  const gosp = doll(k, POSETITELI[1], XE - 0.3, -2.4, { ...STAND })
  const dama = doll(k, POSETITELI[0], VASE.x + 0.45, VASE.z + 0.45, { ...STAND })
  const bor = doll(k, BORODACH, XE + 0.6, -1.6, { ...STAND, turn: 10, bow: 6, head: [0, 10, 0], armL: ARMS.back, armR: ARMS.back })
  k.talker('lyudi', gosp)
  k.talker('lyudi', bor)
  const guide = doll(k, GID, XE - 4, -1.2, { ...STAND, armR: [70, -20, 30, 0] })
  const pointer = k.group(0, 0, 0, { parent: guide.armR.c })
  rod(k, [0, -0.06, 0.02], [0, -0.06, 0.62], 0.006, k.mat('#2a2018', { rough: 0.6 }), pointer, 5)
  const tourists = [EKSKURS[0], EKSKURS[1], EKSKURS[4], EKSKURS[2], EKSKURS[0]].map((L, i) => doll(k, L, XE - 5 - i * 0.7, -1.4 + (i % 2) * 0.5, { ...STAND, armL: i % 2 ? ARMS.back : ARMS.down }))
  tintDoll(tourists[4], '#cfc6b4')
  const tour = [guide, ...tourists]
  const lackeys = [4, 10, 16].map((i) => {
    const x = ST.x0 + (i + 0.5) * ST.run
    const d = doll(k, LAKEI, x, (ST.z0 + ST.z1) / 2 + 0.1, { ...STAND, turn: 0, armL: ARMS.down, armR: [20, -10, 90, -40] })
    d.root.position.y = stairY(x + 0.01)
    ghostDoll(d)
    d.root.visible = false
    return d
  })
  const kupec = doll(k, KUPEC, XE + 11.85, -3.5, { sit: true, seat: 0.5, turn: -90, bow: 10, armL: [60, -10, 60, -30], armR: [80, -10, 70, -40], head: [0, 8, 0] })
  seatLegs(kupec, 70)
  ghostDoll(kupec)
  kupec.root.visible = false

  // ── места «особой категории» по флагу kat ──
  type KatSpot = { d: Doll; x: number; z: number; turn: number; pose: Pose; y?: number }
  const KAT: Record<string, KatSpot[]> = {
    ceil: [
      { d: gosp, x: XE - 0.2, z: -2.6, turn: 10, pose: { head: [0, -42, 0], armL: ARMS.back, armR: ARMS.back, lean: 0 } },
      { d: dama, x: XE + 0.6, z: -2.0, turn: -20, pose: { head: [0, -36, 0], armL: ARMS.front, armR: ARMS.front } },
    ],
    touch: [
      { d: dama, x: VASE.x + 0.5, z: VASE.z + 0.42, turn: -130, pose: { bow: 10, armR: [70, -6, 20, -10], armL: ARMS.front, head: [0, 10, 0] } },
      { d: gosp, x: VASE.x + 1.3, z: VASE.z + 0.9, turn: -110, pose: { armL: ARMS.back, armR: [40, -10, 70, -30], head: [0, -10, 0] } },
    ],
    count: [
      { d: gosp, x: XE - 2.0, z: -4.6, turn: 170, pose: { armR: [60, -10, 40, -20], armL: [50, -10, 90, -40], head: [0, -14, 0] } },
      { d: dama, x: XE - 2.9, z: -4.3, turn: 150, pose: { armL: ARMS.front, armR: ARMS.front, head: [0, -10, 0] } },
    ],
    kamin: [
      { d: gosp, x: KAMIN.x - 0.6, z: KAMIN.z + 1.6, turn: 170, pose: { bow: 26, head: [0, 22, 0], armL: ARMS.back, armR: ARMS.back } },
      { d: dama, x: KAMIN.x + 0.9, z: KAMIN.z + 1.9, turn: -160, pose: { armL: ARMS.front, armR: ARMS.front, head: [0, 14, 0] } },
    ],
    oak: [
      { d: gosp, x: XE + 8.2, z: -2.1, turn: 150, pose: { armL: ARMS.back, armR: [50, -10, 60, -20], head: [0, 8, 0] } },
      { d: dama, x: XE + 9.2, z: -1.8, turn: 190, pose: { armL: ARMS.front, armR: ARMS.front, head: [0, 10, 0] } },
    ],
    mid: [{ d: gosp, x: XE - 3.4, z: -3.8, turn: 160, pose: { head: [0, -30, 0], armL: ARMS.back, armR: ARMS.back } }],
  }

  // ── состояние ──
  const cue = new Cue()
  let lizaRun = false
  let cabsOn = true
  let tramOn = true
  let fcabKey = ''
  let fcabT = 0
  let pushT = -1
  let stage = 0
  let finOut = false
  let finT = 0
  let tourOn = false
  let climb = false
  let climbT = 0
  let force = false
  let zvonAt = -10
  let ballAt = -10
  let respectOn = false

  const setPoet = (key: string) => {
    if (key === 'recoil') poet.set({ lean: -18, bow: -10, head: [70, -10, 0], armL: [60, -30, 10, 0], armR: [60, -30, 10, 0] })
    else if (key === 'threat') poet.set({ lean: -6, bow: 0, head: [-20, -6, 0], armL: [74, -26, 46, -36], armR: [140, 10, 120, 0] })
    else poet.set({ lean: -10, bow: 6, head: [60, -14, 0], ...HUG })
  }

  const frame = (f: Flags) => {
    // говорящие: матрац, поэт, «особая категория»
    if (f.fcab === 'poet') {
      P.views.matrac = { at: [FCAB.x - 0.15, 2.0, FCAB.z], w: 1.8, h: 2.1, yaw: 6, pitch: 4 }
      P.views.poet17 = { at: [FCAB.x - 0.55, 1.75, FCAB.z + 0.1], w: 1.5, h: 1.3, yaw: 18, pitch: 4 }
    } else if (f.room) {
      P.views.matrac = { at: [R_MAT.x, 0.75, R_MAT.z + 0.3], w: 2.8, h: 1.7, pitch: 20 }
      P.views.poet17 = TELE_POET
    } else if (f.poor === '1') P.views.poet17 = { at: [3.4, 1.4, 0.9], w: 3.4, h: 2.2, pitch: 4 }
    else if (f.tele === '1') P.views.poet17 = TELE_POET
    const p = bor.root.position
    P.views.lyudi = { at: [p.x, 1.45, p.z], w: 1.8, h: 1.5, pitch: 4 }
  }

  k.flagHooks.push((f: Flags) => {
    const my = cue.next()
    // Лиза
    const run = f.liza === 'run'
    liza.root.visible = run
    if (run && !lizaRun) {
      liza.place(-3.2, 0.9, 90).set({ ...STAND, bow: 8, turn: 90, head: [0, 6, 0] })
      void liza.walkTo(13, 0.9, 1.7)
    }
    lizaRun = run
    // извозчики, трамвай
    cabsOn = f.cabs !== '0'
    tramOn = f.tram !== '0'
    P.st.tram.visible = tramOn
    // пролётка у тротуара
    const fk = f.fcab === 'couple' || f.fcab === 'poet' ? f.fcab : ''
    if (fk !== fcabKey) {
      fcabKey = fk
      fcabT = 0
    }
    F.root.visible = !!fk
    fHim.root.visible = fHer.root.visible = fk === 'couple'
    poet.root.visible = fk === 'poet'
    setPoet(f.poet ?? '')
    // шляпы долой
    respectOn = f.respect === '1'
    resp.forEach((d, i) => {
      d.root.visible = respectOn
      d.hat(respectOn, 'R')
      d.set(respectOn ? { bow: 22, armR: [110, 10, 100, 0], armL: ARMS.down, head: [0, 14, 0], turn: i ? -110 : -120 } : { ...STAND })
    })
    // человек без матраца
    const poor = f.poor === '1'
    for (const d of poorGroup) d.root.visible = poor
    taxi.root.visible = poor
    if (poor) {
      poorPoet.place(1.6, 0.9, 90).set({ ...STAND, turn: 90, bow: 10, head: [0, 14, 0], armL: ARMS.back, armR: ARMS.back })
      void poorPoet.walkTo(4.4, 0.9, 0.5)
    }
    // телеграф
    const tele = f.tele === '1'
    for (const d of teleGroup) d.root.visible = tele
    P.st.telegraphLight.intensity = tele ? 8 : 3
    // комната
    stage = Number(f.room) || 0
    P.room.stage.forEach((list, i) => list.forEach((o) => (o.visible = stage >= i && i > 0)))
    const sleep = f.sleep === '1'
    owner.root.visible = stage > 1 || sleep
    if (sleep) {
      owner.root.rotation.x = -Math.PI / 2
      owner.root.position.set(R_MAT.x + 0.88, R_MAT.legs + MH + 0.13, R_MAT.z + 0.05)
      owner.set({ ...STAND, turn: 90, armL: [20, 10, 30, 0], armR: [150, -20, 120, 0], head: [-24, 0, 0] })
      owner.life = 0.25
    } else {
      owner.root.rotation.x = 0
      owner.root.position.y = 0
      owner.life = 1
      if (stage >= 8) owner.place(XD - 1.5, -1.7, 40).set({ ...STAND, bow: 18, armL: [50, -10, 40, -20], armR: [50, -10, 40, -20], head: [0, 16, 0] })
      else if (stage >= 3) owner.place(XD - 1.75, -2.2, 40).set({ ...STAND, armL: ARMS.back, armR: ARMS.back, head: [0, 6, 0] })
      else owner.place(XD - 0.6, -1.9, 60).set({ ...STAND, armL: [40, 30, 30, 0], armR: [40, 30, 30, 0], head: [10, -4, 0] })
    }
    // финагент и девушки
    fin.root.visible = stage === 2
    for (const d of rgirls) d.root.visible = stage === 2
    if (stage === 2) {
      rgirls[0].place(XD + 0.6, -1.7, -60).set({ ...STAND, turn: -60, head: [0, -6, 12], armL: [60, -20, 120, -60] })
      rgirls[1].place(XD + 1.2, -1.2, -80).set({ ...STAND, turn: -80, head: [0, -4, -12], armR: [50, -10, 100, -40] })
    }
    const fo = f.fin === 'out'
    if (fo && !finOut) finT = 0
    finOut = fo
    if (!fo) fin.place(R.x1 - 0.7, R_DOOR.z0 + 0.5, -90).set({ ...STAND, turn: -90, armL: [40, -10, 90, -30], armR: [60, -10, 30, 0] })
    // жена и дети
    wife.root.visible = stage >= 3
    if (stage >= 8) wife.place(XD + 2.1, -1.6, -100).set({ ...STAND, turn: -100, bow: 16, armL: [50, -10, 50, -20], armR: [60, -10, 30, -10], head: [0, 16, 0] })
    else if (stage >= 6) wife.place(R.x0 + 1.25, -0.9, -60).set({ ...STAND, turn: -60, bow: 10, armL: [50, -10, 50, -20], armR: [50, -10, 50, -20], head: [0, 12, 0] })
    else wife.place(XD + 1.15, -3.0, 150).set({ ...STAND, turn: 150, bow: 14, armL: [50, -10, 50, -20], armR: [50, -10, 50, -20], head: [0, 14, 0] })
    for (const d of kids) d.root.visible = stage >= 8
    // матрац толкает человека
    const push = f.push === '1'
    if (push && pushT < 0) pushT = 0
    if (!push) pushT = -1
    if (push) owner.place(XD - 0.1, -2.6, 20).set({ ...STAND, turn: 20, lean: 4, bow: -6, head: [0, -10, 0], armL: [40, 30, 20, 0], armR: [40, 30, 20, 0] })
    force = f.force === '1'
    // музей
    for (const d of lackeys) d.root.visible = f.ghost === 'lackeys'
    P.mus.wood.visible = f.ghost === 'wood'
    P.mus.feast.visible = kupec.root.visible = f.ghost === 'merchant'
    const kat = f.kat ?? ''
    const spots = KAT[kat] ?? KAT.ceil
    for (const d of [gosp, dama]) {
      const s = spots.find((q) => q.d === d)
      d.root.visible = !!s || kat === 'stair' || kat === ''
      if (s) {
        d.place(s.x, s.z, s.turn).set({ ...STAND, ...s.pose, turn: s.turn })
        d.root.position.y = 0
      }
    }
    if (!KAT[kat] && kat !== 'stair') {
      gosp.place(XE - 0.2, -2.6, 10).set({ ...STAND, turn: 10, head: [0, -20, 0] })
      dama.place(XE + 0.6, -2.0, -20).set({ ...STAND, turn: -20 })
    }
    bor.root.visible = ['', 'ceil', 'touch', 'count', 'mid'].includes(kat)
    const cl = kat === 'stair'
    if (cl && !climb) climbT = 0
    climb = cl
    // экскурсия
    const tOn = f.tour === '1'
    for (const d of tour) d.root.visible = tOn || kat === 'mid'
    if (tOn && !tourOn) {
      const pts: P2[] = [
        [XE - 4.6, -1.2],
        [VASE.x + 0.6, -1.3],
        [KAMIN.x - 0.4, -3.6],
        [XE + 5.0, -2.4],
        [XE - 4.6, -1.2],
      ]
      tour.forEach((d, i) => {
        d.place(XE - 4.6 - i * 0.75, -1.2 + (i % 2) * 0.35, 90).set({ ...STAND, turn: 90, armL: i % 2 ? ARMS.back : ARMS.down, armR: i === 0 ? [70, -20, 30, 0] : ARMS.down })
        const go = async (j: number): Promise<void> => {
          if (!cue.live(my)) return
          const [x, z] = pts[j % pts.length]
          await d.walkTo(x + (i === 0 ? 0 : -0.6 * Math.min(i, 2)), z + (i % 2) * 0.4 - (i > 2 ? 0.4 : 0), 0.9)
          if (!cue.live(my)) return
          await d.wait(i === 0 ? 1.4 : 1.2)
          return go(j + 1)
        }
        void d.wait(i * 0.7).then(() => go(1))
      })
    }
    if (!tOn && kat === 'mid')
      tour.forEach((d, i) => d.place(XE - 4.4 + (i % 3) * 0.6, -0.8 - Math.floor(i / 3) * 0.6, 90).set({ ...STAND, turn: 90 }))
    tourOn = tOn
    frame(f)
  })

  // ── эффекты ──
  k.fx('zvon', 1.8, (p) => {
    if (p < 0.03) zvonAt = clock
  })
  k.fx('ball', 1.4, (p) => {
    if (p < 0.03) ballAt = clock
  })

  // ── ноты звона ──
  const noteM = new THREE.SpriteMaterial({ map: noteTex(), transparent: true, depthWrite: false, opacity: 0 })
  const notes = Array.from({ length: 6 }, () => {
    const s = new THREE.Sprite(noteM.clone())
    s.scale.set(0.22, 0.22, 1)
    s.visible = false
    k.root.add(s)
    return s
  })
  const noteFrom = new THREE.Vector3()

  // ── покадрово ──
  k.anim((t, dt) => {
    clock = t
    // извозчики катят по Арбату
    for (const r of runs) {
      r.c.root.visible = cabsOn
      if (!cabsOn) continue
      const L = 70
      const q = (t * 1.7 / L + r.phase) % 1
      const x = r.dir > 0 ? -35 + q * L : 35 - q * L
      r.c.root.position.set(x, 0, r.z)
      rollCab(r.c, q * L, 1)
      r.mat.position.y = 1.02 + ML / 2 + Math.abs(Math.sin(t * 5.4 + r.phase * 9)) * 0.012
    }
    // трамвай
    if (tramOn) P.st.tram.position.x = 50 - ((t * 2.2) % 100)
    // пролётка у тротуара подъезжает и встаёт
    if (fcabKey) {
      fcabT += dt
      const d = Math.min(2.6, 1.6 * Math.max(0, fcabT - 0.1))
      F.root.position.x = FCAB.x - 2.6 + d
      rollCab(F, d, d < 2.6 ? 1 : 0)
    }
    // живые виды: кадры пролётки у тротуара и бегущей Лизы — следом за ними
    if (fcabKey) {
      const fx = F.root.position.x
      P.views.cab.at = [fx + 1.0, 1.6, FCAB.z]
      P.views.respect.at = [fx + 3.2, 1.4, -1.0]
      if (fcabKey === 'poet' || !stage) P.views.matrac.at = [fx - 0.15, 2.0, FCAB.z]
      if (fcabKey === 'poet') P.views.poet17.at = [fx - 0.55, 1.75, FCAB.z + 0.1]
    }
    if (lizaRun) P.views.lizarun.at = [Math.min(12, Math.max(1, liza.root.position.x + 1.6)), 1.15, 0.5]
    // говорящий матрац: подпрыгивает
    const mt = t - matTalkAt
    const talking = mt >= 0 && mt < matTalk
    const zv = t - zvonAt
    const zvon = zv >= 0 && zv < 1.8
    const bounce = talking ? Math.abs(Math.sin(mt * 9)) * 0.05 : zvon ? Math.abs(Math.sin(zv * 11)) * 0.04 * (1 - zv / 1.8) : 0
    fMat.position.y = 1.02 + ML / 2 + bounce
    fMat.scale.set(1 + bounce * 0.6, 1 - bounce * 0.4, 1 + bounce * 0.6)
    P.room.mat.position.y = R_MAT.legs + MH / 2 + bounce * 0.8
    P.room.mat.scale.set(1, 1 + bounce * 2.2, 1)
    // мяч: матрац подкидывает себя ночью
    const bl = t - ballAt
    if (bl >= 0 && bl < 1.4) {
      const h = Math.abs(Math.sin(bl * Math.PI * 2.2)) * 0.12 * (1 - bl / 1.4)
      P.room.mat.position.y = R_MAT.legs + MH / 2 + h
    }
    // ноты: от говорящего или звенящего матраца
    const noting = talking || zvon || (bl >= 0 && bl < 1.4)
    if (noting) {
      if (fcabKey === 'poet' || (fcabKey && !stage)) noteFrom.set(F.root.position.x - 0.15, 2.4, FCAB.z)
      else if (stage) noteFrom.set(R_MAT.x, 0.6, R_MAT.z + 0.2)
      else noteFrom.set(-1000, 0, 0)
    }
    notes.forEach((s, i) => {
      if (!noting || noteFrom.x < -500) {
        s.visible = false
        return
      }
      const q = (t * 0.7 + i / notes.length) % 1
      s.visible = true
      s.position.set(noteFrom.x + Math.sin(q * 6 + i * 2) * 0.35 + (i - 2.5) * 0.12, noteFrom.y + q * 1.1, noteFrom.z + 0.25)
      ;(s.material as THREE.SpriteMaterial).opacity = Math.sin(q * Math.PI) * 0.85
    })
    // финагент «улетает в свой участковый улей»
    if (finOut) {
      finT += dt
      const p = clamp01(finT / 2.2)
      fin.root.position.set(R.x1 - 0.7 + p * 2.4, 0, R_DOOR.z0 + 0.5 + p * 0.3)
      fin.v.turn = 90
      const ph = finT * 7
      fin.v.legL0 = p < 1 ? Math.sin(ph) * 22 : 0
      fin.v.legR0 = p < 1 ? -Math.sin(ph) * 22 : 0
      fin.v.headX = -10
      fin.root.visible = p < 0.98 && stage === 2
    }
    // дверь комнаты: открыта, пока гости в дверях
    const doorOpen = stage === 2 ? 1.2 : 0
    P.room.door.rotation.y = (90 + doorOpen * 50) * D2R
    // примус горит
    const fl = P.room.primusFlame
    fl.scale.set(1 + 0.15 * Math.sin(t * 31), 1 + 0.3 * Math.sin(t * 23), 1 + 0.15 * Math.sin(t * 29))
    // некая сила
    ;(P.room.glow.material as THREE.SpriteMaterial).opacity = force ? 0.2 + 0.1 * Math.sin(t * 2.4) : 0
    // толчок матраца
    if (pushT >= 0) {
      pushT += dt
      const p = Math.min(1, pushT / 0.5)
      P.room.mat.rotation.x = Math.sin(p * Math.PI) * 0.12
      owner.root.position.z = -2.6 + Math.sin(Math.min(1, pushT / 0.7) * Math.PI * 0.5) * 0.35
    } else P.room.mat.rotation.x = 0
    // девушки смеются
    if (girls[0].root.visible) {
      girls[0].v.headZ = 14 + Math.sin(t * 7) * 6
      girls[1].v.headZ = -10 + Math.sin(t * 6.4 + 1) * 6
      if (Math.sin(t * 5) > 0.3) shofer.say(0.3)
    }
    if (rgirls[0].root.visible) {
      rgirls[0].v.headZ = 12 + Math.sin(t * 5) * 5
      rgirls[1].v.headZ = -12 + Math.sin(t * 4.6 + 1) * 5
    }
    // такси проезжает мимо поэта
    if (taxi.root.visible) {
      const x = -14 + ((t * 3.2) % 34)
      taxi.root.position.x = x
      for (const w of taxi.wheels) w.rotation.z = -x / 0.4
    }
    // поэт за конторкой пишет, очередь томится
    if (telePoet.root.visible) {
      telePoet.v.armR2 = 40 + Math.sin(t * 3.1) * 8
      que[0].v.headY = Math.sin(t * 0.6) * 25
      que[1].v.headX = -6 + Math.sin(t * 1.3) * 4
    }
    // купец ест
    if (kupec.root.visible) {
      kupec.v.armR0 = 80 + Math.sin(t * 2.6) * 18
      kupec.v.headX = 8 + Math.sin(t * 5.2) * 4
    }
    // «особая категория» поднимается по лестнице
    if (climb) {
      climbT += dt
      const path = (d: Doll, delay: number, dz: number) => {
        const s = Math.max(0, climbT - delay)
        const end = ST_TOP + 0.3
        const x = Math.min(end, ST.x0 - 0.4 + s * 0.42)
        const moving = x < end
        d.root.position.set(x, stairY(x), (ST.z0 + ST.z1) / 2 + dz)
        d.v.turn = 90
        d.v.headY = -40
        d.v.headX = -14
        const ph = s * 5.8
        d.v.legL0 = moving ? Math.sin(ph) * 18 : 0
        d.v.legR0 = moving ? -Math.sin(ph) * 18 : 0
        d.v.legL2 = moving ? Math.max(0, Math.sin(ph)) * 30 : 0
        d.v.legR2 = moving ? Math.max(0, -Math.sin(ph)) * 30 : 0
      }
      path(gosp, 0, 0.35)
      path(dama, 0.9, -0.15)
    }
    // огонь в камине
    ;(P.mus.fire.material as THREE.MeshBasicMaterial).opacity = 0.6 + 0.15 * Math.sin(t * 13)
  })
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  // воскресный день: солнце спереди и сверху — фасады дальней стороны освещены
  sunday: {
    sky: ['#9fb4c0', '#d4d8cc', '#eee6d0'],
    sun: { dir: [-0.38, 0.76, 0.52], color: '#fff2d8', power: 3.3 },
    hemi: { sky: '#ebe6d6', ground: '#6a5a46', power: 1.3 },
    fog: { color: '#e2dac6', density: 0.004 },
    exposure: 1.2,
    sat: 0.44,
    clouds: { color: '#fffaf0', opacity: 0.4 },
    ink: '#20160e',
    paper: '#f2e2c0',
    vignette: 0.42,
  },
  // «По ночам он издает звон падающего мяча»
  night: {
    sky: ['#05080e', '#0c1420', '#18242e'],
    sun: { dir: [0.4, 0.6, 0.7], color: '#9ab0c8', power: 0.55 },
    hemi: { sky: '#34445a', ground: '#141210', power: 0.8 },
    fog: { color: '#0c1218', density: 0.008 },
    exposure: 1.6,
    sat: 0.4,
    disc: { pos: [-60, 60, -220], r: 5, color: '#e6eef2', glow: 0.3 },
    stars: 0.5,
    lit: true,
    ink: '#06080a',
    paper: '#e2d4bc',
    vignette: 0.7,
  },
}

// ───────────── виды ─────────────

const views: Record<string, View3D> = {
  // A. Арбат
  wide: { at: [XA - 1, 4.4, -7], w: 26, h: 14.5, pitch: 6 },
  arbat: { at: [XA + 2, 3.2, -6], w: 20, h: 11, pitch: 6 },
  rynok: { at: [MKT.x0 + 3.6, 1.9, FAC_Z + 1.6], w: 8.6, h: 5.4, pitch: 5 },
  cab: { at: [FCAB.x + 1.0, 1.6, FCAB.z], w: 6.2, h: 3.6, pitch: 5 },
  matrac: { at: [FCAB.x - 0.15, 2.0, FCAB.z], w: 1.8, h: 2.1, yaw: 6, pitch: 4 },
  respect: { at: [FCAB.x + 1.6, 1.4, -1.0], w: 7.4, h: 4.0, pitch: 6 },
  lizarun: { at: [XA + 4, 1.15, 0.5], w: 10, h: 5.2, pitch: 5 },
  poor: { at: [XA + 3.4, 1.3, -0.6], w: 9.4, h: 5.0, pitch: 6 },
  telegraf: { at: [TG.x0 + 2.3, 1.6, FAC_Z - 1.2], w: 4.6, h: 3.0, pitch: 4 },
  verse: { at: [TG.x0 + 1.5, 1.27, FAC_Z - 1.17], w: 0.6, h: 0.45, pitch: 36 },
  // D. Комната
  room: { at: [XD, 1.55, -1.8], w: 7.0, h: 4.0, pitch: 6 },
  roommatrac: { at: [R_MAT.x, 0.75, R_MAT.z + 0.3], w: 2.8, h: 1.7, pitch: 20 },
  sleep: { at: [R_MAT.x, 0.7, R_MAT.z + 0.4], w: 2.8, h: 1.8, pitch: 28 },
  door: { at: [R.x1 - 1.2, 1.3, -1.9], w: 3.8, h: 2.6, yaw: -24, pitch: 4 },
  juvel: { at: [XD + 1.5, 0.66, -3.5], w: 0.9, h: 0.7, pitch: 14 },
  etazherka: { at: [R.x0 + 1.0, 1.1, -2.6], w: 2.8, h: 2.2, yaw: 18, pitch: 8 },
  rubel: { at: [R.x0 + 0.62, 0.84, -1.95], w: 1.2, h: 0.9, yaw: 40, pitch: 52 },
  kover: { at: [R_MAT.x, 1.2, R_MAT.z + 0.6], w: 3.2, h: 2.4, pitch: 6 },
  kids: { at: [XD + 0.2, 1.0, -1.9], w: 5.2, h: 3.0, pitch: 8 },
  push: { at: [R_MAT.x + 0.3, 0.95, -3.1], w: 3.4, h: 2.2, pitch: 10 },
  // E. Музей-особняк
  museum: { at: [XE, 3.1, -2.8], w: 26, h: 9.0, pitch: 4 },
  hall: { at: [XE, 3.0, -3.0], w: 12, h: 6.8, pitch: 3 },
  plafond: { at: [XE + 0.2, 5.6, -3.2], w: 6.4, h: 4.4, pitch: -36 },
  touch: { at: [VASE.x + 0.4, 1.25, VASE.z + 0.3], w: 2.6, h: 2.0, pitch: 6 },
  mural: { at: [XE - 2.4, 3.1, E.zb], w: 6.2, h: 4.4, pitch: 0 },
  stair: { at: [XE - 9.6, 2.7, -5.2], w: 7.6, h: 6.0, pitch: 6 },
  kamin: { at: [KAMIN.x + 0.6, 1.4, KAMIN.z + 0.9], w: 4.0, h: 3.0, pitch: 6 },
  oak: { at: [XE + 9.6, 1.9, -3.8], w: 7.4, h: 4.2, pitch: 6 },
  kupec: { at: [XE + 11.0, 1.15, -3.5], w: 2.8, h: 2.0, yaw: -32, pitch: 8 },
  tour: { at: [XE - 0.4, 1.3, -1.8], w: 10, h: 4.4, pitch: 6 },
  // говорящие — пересчитываются по флагам
  poet17: { at: [FCAB.x - 0.55, 1.75, FCAB.z + 0.1], w: 1.5, h: 1.3, yaw: 18, pitch: 4 },
  lyudi: { at: [XE - 0.2, 1.45, -2.6], w: 1.8, h: 1.5, pitch: 4 },
}

export const arbat3d: Scene3D = {
  id: 'arbat',
  title: 'Арбат',
  fov: 30,
  shadow: { center: [XA, 1.5, -5], size: 16 },
  cast: [LIZA_CAP, IZVOZCHIK16, SEREDNYAK, SEREDNYACHKA, MOLODOY, MOLODAYA, POET, PROHOZHIE[0], PROHOZHIE[1], PROHOZHIE[2], DEVUSHKA, SHOFER, PORTFEL, LOTOCHNIK, FINAGENT, REBENOK, POSETITELI[0], POSETITELI[1], BORODACH, GID, EKSKURS[0], EKSKURS[1], EKSKURS[2], EKSKURS[4], LAKEI, KUPEC],
  beasts: [CAB_HORSE, CAB_HORSE_GREY],
  defaultTime: 'sunday',
  times,
  liveViews: true,
  build(k) {
    const M = mats(k)
    const st = streetA(k, M)
    const room = roomD(k, M)
    const mus = museumE(k, M)
    people(k, { views: arbat3d.views, st, room, mus })
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(arbat3d.hotspots)) k.ball(0.04, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
    cameraRig(k, times, { refDist: 30, refZ: 1, shadowCenter: [XA, 1.5, -5], follow: true, followZ: -4 })
    // подсветка комнаты и музея спереди — как софиты над кукольным домиком
    const fills = [point(k, [XD, 2.6, 5.5], '#fff0dc', 10, 16), point(k, [XE - 8, 4.2, 7], '#fff0dc', 22, 22), point(k, [XE + 4, 4.2, 7], '#fff0dc', 22, 22), point(k, [XE + 9.5, 3.4, -1.0], '#ffe6c0', 6, 9)]
    const moon = point(k, [R_WIN.x - 0.2, 2.0, R.zb + 0.6], '#b8cce0', 0, 7, 1.3)
    k.timed.push((time, lit) => {
      const night = time === 'night'
      fills[0].intensity = night ? 0.8 : 10
      moon.intensity = night ? 5.5 : 0
      room.yardM.color.set(night ? '#36404e' : '#ffffff')
      fills[1].intensity = fills[2].intensity = lit ? 12 : 22
      fills[3].intensity = lit ? 4 : 6
    })
  },
  views,
  hotspots: {
    matrac: [FCAB.x - 0.2, 2.2, FCAB.z + 0.3],
    rynok: [MKT.x0 + 3.0, 1.8, FAC_Z + 1.3],
    verse: [TG.x0 + 1.5, 1.28, FAC_Z - 1.15],
    juvel: [XD + 1.5, 0.62, -3.45],
    etazherka: [R.x0 + 0.42, 1.2, R.zb + 0.4],
    rubel: [R.x0 + 0.62, 0.86, -1.8],
    kover: [R_MAT.x, 1.6, R.zb + 0.06],
    kolyaska: [XD + 1.5, 0.75, -1.25],
    plafond: [XE + 0.2, 6.3, -3.0],
    vase: [VASE.x, 1.6, VASE.z + 0.25],
    mural: [XE - 2.4, 3.1, E.zb + 0.06],
    kamin: [KAMIN.x, 1.5, KAMIN.z + 0.3],
    statue: [E.s1 - 0.5, ST.n * ST.rise + 2.0, ST.z0 + 0.45],
    oak: [XE + 9.4, 2.0, E.zb + 0.1],
  },
}
