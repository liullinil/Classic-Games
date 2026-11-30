// Бесплацкартный вагон — в объёме (глава IV «Муза дальних странствий»); та же декорация — для поездов следующих
// глав (московский поезд XIV–XV, дачный и владикавказский — XXXV, XXXVIII): время суток, пассажиры и вид за окном
// задаются флагами.
// Вагон в разрезе: ближнего к зрителю борта нет; вдоль дальнего борта — отсеки с жёсткими лавками, вторыми полками
// (ночью опущены) и багажными третьими: «на полках бряцают многочисленные чайники и подпрыгивают завернутые
// в газетные кульки цыплята, лишенные ножек». На столиках — «жареный цыпленок», «крутые яйца» и «маслины».
// В окнах — ночь: «темная ночь закрывает поля, из паровозной трубы вылетают вертлявые искры, и тонкие семафоры
// в светящихся зеленых очках щепетильно проносятся мимо, глядя поверх поезда». На торцевой стене — схема железных
// дорог: «Полярный экспресс подымается к Мурманску… «Первый — К»… на Тифлис. Дальневосточный курьер огибает Байкал».
// Мир за окном едет вправо (+X): поезд идёт влево. Вагон покачивается.
//
// Время: night (по умолчанию) · evening · morning · day.
// Флаги:
//   pass   = night (пассажиры главы IV: едят, рассказывают анекдоты) | day (сидят, глядят в окна) | sleep (спят на полках) | '' — пусто
//   fyodor = 1 — отец Федор у окна среднего отсека, корзинка на коленях
//   tell   = velvet («бархатный голос» рассказывает) | teller («новый исполнитель», толкаясь локтями)
//   out    = fields (поля, по умолчанию) | bridge (фермы моста, внизу река) | town (дома и огороды)
//   stop   = 1 — поезд стоит (за окном ничего не движется, искр нет)
// Подход к Москве (глава XVI; мир за окном — parts/approach.ts):
//   out    = dacha (дачи, хвоя, коровы на насыпи, платформа «МАЛАХОВКА») | yard (шлак, пути, стрелки с фонарями-
//            «топориками», семафоры «разевают рты», маневровый паровоз, стрелочник с рожком) | corridor (коридор
//            порожних составов у самого окна) | depot (поворотный круг, паровоз, стойла, деповцы) | perron (асфальтовый
//            перрон Рязанского вокзала, «МОСКВА»; поезд стоит); скорость поезда — по участку, плавно
//   pass   = moscow — пассажиры смотрят в окна «с видом знатоков» (средний отсек свободен)
//   pair   = window (Ипполит Матвеевич и Остап у открытого окна среднего отсека, «напирая друг на друга») |
//            talk (вполоборота друг к другу) | ache («царство зубной боли»)
//   win    = open — окно среднего отсека опущено;   eaten = 1 — на столиках объедки и «Старгородская правда»
//   dream  = museum — мечта о музее мебели: «многоверстный коридор» со стульями (вид dream; время dream)
// Ночь перед Москвой (глава XV: «Концессионеры лежали на верхних полках и еще спали, когда поезд осторожно перешел
// Оку и, усилив ход, стал приближаться к Москве»); время dawn — рассвет, свечи в фонарях догорают:
//   pair   = sleep — концессионеры спят на вторых (верхних) полках среднего отсека головой к проходу: у Остапа
//            кремовая кепка в руке на груди; у Ипполита Матвеевича — шляпа на груди, голова на подушке-думке
//   pass   = dawn — все спят; средний отсек внизу — свои попутчики (мастеровой и баба), лежат на лавках
//   out    = bridge — мост через Оку (фермы у самого окна, внизу река; поля не видны);  slow = 1 — поезд идёт осторожно
// Эффекты: laugh — «весь вагон надсаживается от смеха», чайники бряцают, цыплята летают на верхних полках;
//          switch — поезд «прорезает стрелку»: толчок, чайники бряцают, кульки подпрыгивают;
//          brake — «От резкого торможения хрустнули поездные суставы»: вагон бросает вперёд, всё бряцает.

import * as THREE from 'three'
import type { Scene3D, TimePreset } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Doll, type DollLook, type Pose } from '../../../src/stage3d/doll'
import { wall, type Kit, type V3 } from '../../../src/stage3d/kit'
import { canvasTex, planks, roofTin, softDisc, speckle, stains } from '../../../src/stage3d/textures'
import { IPPOLIT_BALD_HAT, OSTAP_DANDY } from './cast'
import { CONDUCTOR, FYODOR_COAT_SHORT, PASS_BABA, PASS_LAD, PASS_MUZHIK, PASS_NEPMAN, PASS_WOMAN, PASS_WORKER, PORTER, TELLER, VELVET } from './cast/ch04'
import { POPUTCHIK, POPUTCHITSA } from './cast/ch15'
import { approachWorld, COW, COW2, dreamCorridor, pair, remains, rollApproach, setLocoPlace, walkDream, type Approach } from './parts/approach'
import { basket, bundle, chickenCone, egg, kettle, newsTex, seatLegs, suitcase, tintDoll } from './parts/luggage'
import { soft } from './parts/shapes'
import { CAR_FLOOR } from './parts/rail'

const D2R = Math.PI / 180
const INK = '#1c1915'
const RED = '#c8321f'
const SANS = "'Oswald Variable', 'Oswald', 'Arial Narrow', sans-serif"
const SERIF = "'Old Standard TT', Georgia, serif"

const clamp01 = (x: number) => Math.min(1, Math.max(0, x))
const smooth = (a: number, b: number, x: number) => {
  const t = clamp01((x - a) / (b - a))
  return t * t * (3 - 2 * t)
}
const wrap = (x: number, a: number, b: number) => a + ((((x - a) % (b - a)) + (b - a)) % (b - a))

// ───────────── размеры ─────────────

/** Пол вагона — y = 0; потолок; дальний борт (внутренняя грань); срез ближнего борта; торцы. */
const H = 2.72
const ZW = -1.45
const ZN = 1.45
const XE = 6.2
/** Отсеки: середины и полуширина; глубина перегородок (до прохода). */
const BAYS = [-4.24, -2.12, 0, 2.12, 4.24]
const BW = 1.06
const PZ1 = 0.42
/** Высоты: сиденье, вторая полка, третья (багажная) полка, столик; окно. */
const SEAT = 0.46
const SHELF2 = 1.36
const SHELF3 = 2.2
const TABLE = 0.74
const WIN = { w: 0.8, y0: 0.94, h: 0.82 }
/** Головка рельса и земля за окном (ниже пола). */
const RAIL = -CAR_FLOOR
const GROUND = RAIL - 0.3
/** Схема дорог — на дальней стене в торцевом закутке. */
const MAP = { x: 5.72, y: 1.55, w: 0.72, h: 0.62 }
/** Скорость поезда ночью, м/с. */
const SPEED = 13

// ───────────── помощники ─────────────

function point(k: Kit, p: V3, color: string, power: number, dist: number, decay = 1.5, parent?: THREE.Object3D): THREE.PointLight {
  const l = new THREE.PointLight(new THREE.Color(color), power, dist, decay)
  l.position.set(...p)
  ;(parent ?? k.root).add(l)
  return l
}

/** Повторяющаяся копия фактуры, которую можно двигать (offset). */
function scroller(orig: THREE.Texture, rx: number, ry: number): THREE.Texture {
  const t = orig.clone()
  t.wrapS = t.wrapT = THREE.RepeatWrapping
  t.repeat.set(rx, ry)
  t.needsUpdate = true
  return t
}

function sprite(color: string, opacity: number, additive: boolean): THREE.Sprite {
  return new THREE.Sprite(new THREE.SpriteMaterial({ map: softDisc(color), transparent: true, opacity, depthWrite: false, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending, fog: false }))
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

// ───────────── фактуры ─────────────

/** Вагонка: узкие крашеные доски, лак вытерт. */
function boardTex(): THREE.CanvasTexture {
  return planks('#8a6a46', { dir: 'v', n: 14, worn: 0.7, key: 'tr-lining' })
}

/** Поле ночью и днём: борозды, межи, кусты. Тайлится по X — едет. */
function fieldTex(kind: 'night' | 'day'): THREE.CanvasTexture {
  return canvasTex('tr-field-' + kind, 512, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = kind === 'night' ? '#141a1c' : '#7a7058'
    ctx.fillRect(0, 0, w, h)
    for (let y = 0; y < h; y += 6) {
      ctx.fillStyle = kind === 'night' ? `rgba(40,52,56,${0.25 + rnd() * 0.25})` : `rgba(${100 + rnd() * 40},${92 + rnd() * 30},70,0.5)`
      ctx.fillRect(0, y, w, 2)
    }
    for (let i = 0; i < 40; i++) {
      ctx.fillStyle = kind === 'night' ? 'rgba(8,12,12,0.7)' : 'rgba(60,64,40,0.7)'
      ctx.beginPath()
      ctx.ellipse(rnd() * w, rnd() * h, 6 + rnd() * 18, 3 + rnd() * 6, 0, 0, Math.PI * 2)
      ctx.fill()
    }
    stains(ctx, w, h, rnd, 10, 0.25, 0.2)
  })
}

/** Даль: лес, деревня с огоньками, колокольня. Тайлится по X. */
function farTex(kind: 'night' | 'day'): THREE.CanvasTexture {
  return canvasTex('tr-far-' + kind, 1024, 128, (ctx, w, h, rnd) => {
    ctx.clearRect(0, 0, w, h)
    const ink = kind === 'night' ? '#0a0e12' : 'rgba(90,92,78,0.9)'
    ctx.fillStyle = ink
    ctx.beginPath()
    ctx.moveTo(0, h)
    for (let x = 0; x <= w; x += 6) ctx.lineTo(x, 80 - (Math.sin(x * 0.02) + Math.sin(x * 0.057)) * 6 - (rnd() < 0.4 ? rnd() * 16 : 0))
    ctx.lineTo(w, h)
    ctx.fill()
    for (let x = 300; x < 560; x += 34 + rnd() * 20) {
      ctx.fillRect(x, 82, 22, 18)
      ctx.beginPath()
      ctx.moveTo(x - 3, 82)
      ctx.lineTo(x + 11, 72)
      ctx.lineTo(x + 25, 82)
      ctx.fill()
      if (kind === 'night' && rnd() < 0.7) {
        ctx.fillStyle = 'rgba(255,196,110,0.95)'
        ctx.fillRect(x + 8, 88, 5, 5)
        ctx.fillStyle = ink
      }
    }
    ctx.fillRect(610, 40, 12, 50)
    ctx.beginPath()
    ctx.moveTo(606, 42)
    ctx.lineTo(616, 22)
    ctx.lineTo(626, 42)
    ctx.fill()
  })
}

/** Схема железных дорог: от Москвы — на Мурманск, на Тифлис, на Тихий океан мимо Байкала; и Старгород с уездным N. */
function mapTex(): THREE.CanvasTexture {
  return canvasTex('tr-map', 512, 448, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#e6dcc0'
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 10, 0.16, 0.3)
    ctx.strokeStyle = INK
    ctx.lineWidth = 5
    ctx.strokeRect(8, 8, w - 16, h - 16)
    fitText(ctx, 'СХЕМА ЖЕЛЕЗНЫХ ДОРОГ', w / 2, 34, 34, w - 50, { font: SERIF })
    // море на севере и Тихий океан на востоке, Байкал
    ctx.fillStyle = 'rgba(120,150,160,0.55)'
    ctx.beginPath()
    ctx.moveTo(14, 56)
    ctx.lineTo(w - 14, 56)
    ctx.lineTo(w - 14, 96)
    ctx.quadraticCurveTo(300, 120, 200, 90)
    ctx.quadraticCurveTo(110, 70, 14, 100)
    ctx.fill()
    ctx.beginPath()
    ctx.moveTo(w - 14, 120)
    ctx.quadraticCurveTo(w - 70, 220, w - 40, 330)
    ctx.lineTo(w - 14, 330)
    ctx.fill()
    ctx.beginPath()
    ctx.ellipse(388, 236, 9, 26, -0.6, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = 'rgba(120,150,160,0.45)'
    ctx.beginPath()
    ctx.ellipse(120, 360, 34, 18, 0.2, 0, Math.PI * 2)
    ctx.fill()
    // дороги
    const M: [number, number] = [118, 230]
    const line = (pts: [number, number][], red = false) => {
      ctx.strokeStyle = red ? RED : INK
      ctx.lineWidth = red ? 5 : 3
      ctx.setLineDash(red ? [] : [9, 4])
      ctx.beginPath()
      ctx.moveTo(...M)
      for (const p of pts) ctx.lineTo(...p)
      ctx.stroke()
      ctx.setLineDash([])
    }
    line([[124, 170], [140, 120], [150, 88]], true)
    line([[100, 290], [96, 340], [108, 392]], true)
    line([[200, 236], [300, 248], [384, 262], [420, 250], [470, 210], [w - 30, 180]], true)
    line([[70, 200], [30, 190]])
    line([[150, 280], [210, 330]])
    line([[60, 262], [30, 300]])
    // Алдан — к северу от Байкала
    ctx.strokeStyle = INK
    ctx.lineWidth = 2
    ctx.setLineDash([4, 4])
    ctx.beginPath()
    ctx.moveTo(420, 250)
    ctx.lineTo(430, 170)
    ctx.stroke()
    ctx.setLineDash([])
    const dot = (p: [number, number], r = 6) => {
      ctx.fillStyle = INK
      ctx.beginPath()
      ctx.arc(p[0], p[1], r, 0, Math.PI * 2)
      ctx.fill()
    }
    dot(M, 9)
    dot([150, 88])
    dot([108, 392])
    dot([w - 30, 180])
    dot([66, 252], 4)
    dot([82, 244], 4)
    dot([430, 170], 4)
    const label = (t: string, x: number, y: number, s = 19) => fitText(ctx, t, x, y, s, 170, { font: SERIF, weight: 700 })
    label('МОСКВА', 118, 210)
    label('МУРМАНСК', 160, 74)
    label('ТИФЛИС', 150, 404)
    label('ТИХИЙ ОКЕАН', 430, 140, 17)
    label('БАЙКАЛ', 360, 290, 16)
    label('АЛДАН', 450, 162, 15)
    label('N', 58, 266, 15)
    label('СТАРГОРОД', 64, 228, 13)
    speckle(ctx, w, h, rnd, 900, 0.08)
  })
}

/** Вода реки (для моста): рябь, блики. */
function riverTex(): THREE.CanvasTexture {
  return canvasTex('tr-river', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#6a7a80'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 300; i++) {
      ctx.fillStyle = `rgba(230,236,232,${0.06 + rnd() * 0.18})`
      ctx.fillRect(rnd() * w, rnd() * h, 6 + rnd() * 26, 1.5)
    }
  })
}

// ───────────── вагон ─────────────

interface Car {
  /** Всё, что качается вместе с вагоном. */
  rock: THREE.Group
  lanterns: { glass: THREE.Mesh[]; light: THREE.PointLight }[]
  wheels: THREE.Group[]
  ballast: THREE.Texture
  /** Стёкла окон по отсекам, перемычки и опущенная рама (видна, когда окно открыто). */
  panes: THREE.Mesh[]
  bars: THREE.Mesh[]
  lowered: THREE.Object3D[]
}

function car(k: Kit): Car {
  const rock = k.group(0, 0, 0)
  const g = k.group(0, 0, 0, { parent: rock })
  const lining = boardTex()
  const wallM = k.tex(lining, [1.2, 2.7], { rough: 0.6 })
  const boardM = k.texN(lining, 1, 1, { rough: 0.6 })
  const dark = k.mat('#3a2a1c', { rough: 0.7 })
  const L = 2 * XE
  // пол и плинтус
  k.box(L, 0.08, ZN - ZW + 0.1, k.texN(planks('#5a4430', { dir: 'h', n: 8, worn: 1, key: 'tr-floor' }), 6, 1.5, { rough: 0.95 }), 0, -0.08, (ZW + ZN) / 2, { parent: g })
  // дальний борт с окнами
  const holes = BAYS.map((x) => [x + XE - WIN.w / 2, WIN.y0, WIN.w, WIN.h] as [number, number, number, number])
  wall(k, L, H, wallM, -XE, 0, ZW, holes, { parent: g, thick: 0.08 })
  // торцы с дверями (видны на узком кадре)
  for (const s of [-1, 1]) {
    // левый торец: локальная x идёт от прохода к окнам; правый — наоборот
    const eg = k.group(s * XE, 0, s < 0 ? ZN : ZW, { parent: g, ry: s < 0 ? 90 : -90 })
    const door: [number, number, number, number] = s < 0 ? [0.3, 0, 0.75, 1.95] : [ZN - ZW - 1.05, 0, 0.75, 1.95]
    wall(k, ZN - ZW, H, wallM, 0, 0, 0, [door], { parent: eg, thick: 0.08 })
  }
  // потолок с фонарём (надстройкой)
  k.box(L, 0.06, ZN - ZW, k.mat('#d8cfb8', { rough: 1 }), 0, H, (ZW + ZN) / 2, { parent: g })
  k.box(L - 1.2, 0.36, 1.2, k.mat('#cfc6ae', { rough: 1 }), 0, H + 0.06, -0.1, { parent: g })
  // снаружи: крыша, рама, тележки — видны сверху и снизу на узком экране
  const roofM = k.texN(roofTin('#4a4844'), 6, 1, { rough: 0.7, metal: 0.3 })
  k.box(L + 0.3, 0.1, ZN - ZW + 0.3, roofM, 0, H + 0.42, (ZW + ZN) / 2, { parent: g })
  k.box(L - 1.0, 0.08, 1.5, roofM, 0, H + 0.62, -0.1, { parent: g })
  k.box(L + 1.0, 0.24, 1.9, k.mat('#1e1c1a', { rough: 0.7, metal: 0.2 }), 0, -0.4, 0, { parent: g })
  for (const bx of [-4.6, 4.6]) k.box(2.6, 0.3, 1.7, k.mat('#1e1c1a', { rough: 0.7, metal: 0.2 }), bx, -0.86, 0, { parent: g })
  k.box(L, 0.44, 0.08, dark, 0, H, ZW - 0.04, { parent: g })

  // отсеки
  const bench = k.mat('#7a5634', { rough: 0.55 })
  const benchD = k.mat('#5e4228', { rough: 0.6 })
  const iron = k.mat('#2a2826', { rough: 0.45, metal: 0.5 })
  const winFrame = k.mat('#5a3e26', { rough: 0.55 })
  const blind = k.mat('#4a5a3e', { rough: 0.9 })
  const PL = PZ1 - ZW
  const PC = (ZW + PZ1) / 2
  for (const xc of BAYS) {
    // перегородки по краям отсека
    for (const s of [-1, 1]) {
      const px = xc + s * BW
      if (Math.abs(px) > XE - 0.3) continue
      k.box(0.04, SHELF3 + 0.34, PL, boardM, px, 0, PC, { parent: g })
      k.box(0.06, 0.05, PL, dark, px, SHELF3 + 0.34, PC, { parent: g })
    }
    // лавки, спинки, вторые и третьи полки — вдоль перегородок
    for (const s of [-1, 1]) {
      const bx = xc + s * (BW - 0.27)
      k.box(0.5, 0.05, PL - 0.04, bench, bx, SEAT - 0.05, PC, { parent: g })
      k.box(0.46, SEAT - 0.05, 0.05, benchD, bx, 0, PZ1 - 0.06, { parent: g })
      for (let i = 0; i < 4; i++) k.box(0.03, 0.08, PL - 0.06, bench, xc + s * (BW - 0.035), SEAT + 0.08 + i * 0.13, PC, { parent: g })
      // вторая полка (опущена) и третья, багажная
      k.box(0.54, 0.05, PL - 0.04, bench, xc + s * (BW - 0.29), SHELF2, PC, { parent: g })
      for (let i = 0; i < 3; i++) k.box(0.025, 0.05, PL - 0.06, bench, xc + s * (BW - 0.56 + i * 0.005), SHELF2 + 0.05, PC, { parent: g, cast: false })
      k.box(0.54, 0.04, PL - 0.04, bench, xc + s * (BW - 0.29), SHELF3, PC, { parent: g })
      k.box(0.03, 0.09, PL - 0.06, bench, xc + s * (BW - 0.55), SHELF3 + 0.04, PC, { parent: g })
      // крюки для одежды
      for (const z of [-0.2, 0.15]) k.box(0.05, 0.02, 0.02, iron, xc + s * (BW - 0.04), 1.95, z, { parent: g, cast: false })
    }
    // столик под окном на чугунном кронштейне
    k.box(0.62, 0.035, 0.42, bench, xc, TABLE, ZW + 0.22, { parent: g })
    k.box(0.04, 0.2, 0.3, iron, xc, TABLE - 0.2, ZW + 0.16, { parent: g })
    // рама окна, перемычка, штора
    k.box(WIN.w + 0.12, 0.06, 0.1, winFrame, xc, WIN.y0 - 0.06, ZW + 0.03, { parent: g })
    k.box(WIN.w + 0.12, 0.06, 0.08, winFrame, xc, WIN.y0 + WIN.h, ZW + 0.02, { parent: g })
    for (const s of [-1, 1]) k.box(0.06, WIN.h, 0.08, winFrame, xc + s * (WIN.w / 2 + 0.03), WIN.y0, ZW + 0.02, { parent: g })
    k.box(WIN.w + 0.02, 0.18, 0.04, blind, xc, WIN.y0 + WIN.h - 0.18, ZW + 0.05, { parent: g })
  }
  // торцевой закуток: схема дорог на дальней стене, бачок с водой
  const mp = k.group(MAP.x, MAP.y, ZW + 0.012, { parent: g })
  k.box(MAP.w + 0.06, MAP.h + 0.06, 0.03, k.mat('#3a2818', { rough: 0.6 }), 0, -MAP.h / 2 - 0.03, 0, { parent: mp })
  k.plane(MAP.w, MAP.h, k.mat('#ffffff', { map: mapTex(), rough: 0.85 }), 0, 0, 0.018, { parent: mp })
  k.cyl(0.16, 0.16, 0.5, k.mat('#8a8680', { rough: 0.3, metal: 0.8 }), -5.9, 1.0, -1.15, { parent: g })
  k.cyl(0.02, 0.02, 0.1, k.mat('#c9a24a', { rough: 0.3, metal: 0.8 }), -5.75, 1.05, -1.15, { parent: g, rz: 90 })
  k.bake(g)

  // стёкла окон; у каждого — опущенная рама (верхний брусок у подоконника), видна, когда окно открыто
  const glass = k.mat('#a8b6ba', { rough: 0.05, metal: 0.3, transparent: true, opacity: 0.14 })
  const panes = BAYS.map((xc) => k.plane(WIN.w, WIN.h, glass, xc, WIN.y0 + WIN.h / 2, ZW - 0.04, { parent: rock }))
  const lowered = BAYS.map((xc) => {
    const b = k.box(WIN.w, 0.05, 0.035, winFrame, xc, WIN.y0 + 0.01, ZW - 0.05, { parent: rock })
    b.visible = false
    return b
  })
  // перемычка окна — отдельно (у опущенного окна её нет)
  const winBar = k.mat('#5a3e26', { rough: 0.55 })
  const bars = BAYS.map((xc) => k.box(WIN.w, 0.04, 0.05, winBar, xc, WIN.y0 + WIN.h * 0.55, ZW + 0.01, { parent: rock }))

  // свечные фонари на перегородках у прохода
  const lanterns: Car['lanterns'] = []
  for (const px of [-BW, BW]) {
    const lg = k.group(px, 1.98, PZ1 - 0.02, { parent: rock })
    k.box(0.12, 0.2, 0.1, iron, 0, 0, 0.05, { parent: lg })
    k.cyl(0.04, 0.07, 0.06, iron, 0, 0.2, 0.05, { parent: lg })
    const lit = k.glow('#ffd88a', 0.95)
    const glass2 = [k.plane(0.09, 0.14, lit, 0, 0.1, 0.105, { parent: lg }), k.plane(0.08, 0.14, lit, 0.063, 0.1, 0.05, { parent: lg, ry: 90 }), k.plane(0.08, 0.14, lit, -0.063, 0.1, 0.05, { parent: lg, ry: -90 })]
    const light = point(k, [px, 2.06, PZ1 + 0.18], '#ffc477', 4.2, 6, 1.4, rock)
    lanterns.push({ glass: glass2, light })
  }

  // колёса и рельсы
  const wheels: THREE.Group[] = []
  const wm = k.mat('#2e2c2a', { rough: 0.45, metal: 0.5 })
  for (const bx of [-4.6, 4.6])
    for (const dx of [-0.85, 0.85])
      for (const s of [-1, 1]) {
        const wg = k.group(bx + dx, RAIL + 0.45, s * 0.8, { parent: rock })
        k.cyl(0.45, 0.45, 0.08, wm, 0, 0, -0.04, { parent: wg, rx: 90, seg: 16 })
        for (let i = 0; i < 3; i++) k.box(0.05, 0.8, 0.02, k.mat('#4a4844', { rough: 0.4, metal: 0.6 }), 0, -0.4, 0.045, { parent: k.group(0, 0, 0, { parent: wg, rz: i * 60 }) })
        wheels.push(wg)
      }
  // путь: балласт и шпалы — едут текстурой
  const ballastTex = canvasTex('tr-ballast', 512, 64, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#5a5248'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 1400; i++) {
      const v = 60 + rnd() * 80
      ctx.fillStyle = `rgb(${v},${v * 0.95},${v * 0.86})`
      ctx.fillRect(rnd() * w, rnd() * h, 2 + rnd() * 3, 2 + rnd() * 2)
    }
    ctx.fillStyle = 'rgba(40,30,22,0.95)'
    for (let x = 0; x < w; x += 32) ctx.fillRect(x, 4, 12, h - 8)
  })
  const ballast = scroller(ballastTex, 16, 1)
  k.plane(60, 3.0, k.mat('#ffffff', { map: ballast, rough: 1 }), 0, RAIL - 0.16, 0, { rx: -90 })
  const railM = k.mat('#8a867e', { rough: 0.3, metal: 0.85 })
  for (const s of [-1, 1]) k.box(60, 0.12, 0.07, railM, 0, RAIL - 0.12, s * 0.76, {})
  return { rock, lanterns, wheels, ballast, panes, bars, lowered }
}

// ───────────── мир за окном ─────────────

interface Outside {
  /** Поле — равнина вровень с путём (на подходе к Москве его заменяют луг под насыпью, шлак, асфальт). */
  groundPlane: THREE.Mesh
  groundM: THREE.MeshStandardMaterial
  ground: { night: THREE.Texture; day: THREE.Texture }
  farM: THREE.MeshBasicMaterial
  far: { night: THREE.Texture; day: THREE.Texture }
  movers: { o: THREE.Object3D; x0: number; span: number }[]
  semLamps: THREE.Mesh[]
  sparks: { s: THREE.Sprite; ph: number; z: number }[]
  bridge: THREE.Group
  town: THREE.Group
  fields: THREE.Group
  river: THREE.Texture
}

function outside(k: Kit): Outside {
  // поле: длинная плоскость, фактура едет
  const ground = { night: scroller(fieldTex('night'), 24, 6), day: scroller(fieldTex('day'), 24, 6) }
  const groundM = k.mat('#ffffff', { map: ground.night, rough: 1 })
  const groundPlane = k.plane(400, 140, groundM, 0, GROUND, -72, { rx: -90, receive: true })
  // даль: лес и деревня на заднике
  const far = { night: scroller(farTex('night'), 2, 1), day: scroller(farTex('day'), 2, 1) }
  const farM = k.glow('#ffffff', 1, far.night)
  k.plane(420, 26, farM, 0, GROUND + 9, -140, {})

  const movers: Outside['movers'] = []
  const post = k.mat('#2a2622', { rough: 0.9 })
  // телеграфные столбы
  const fields = k.group()
  for (let i = 0; i < 4; i++) {
    const p = k.group(0, GROUND, -6.4, { parent: fields })
    k.cyl(0.1, 0.13, 7.2, post, 0, 0, 0, { parent: p })
    k.box(1.3, 0.09, 0.09, post, 0, 6.6, 0, { parent: p })
    k.box(0.9, 0.09, 0.09, post, 0, 6.1, 0, { parent: p })
    k.bake(p)
    movers.push({ o: p, x0: i * 46, span: 184 })
  }
  // семафоры «в светящихся зеленых очках» — у самого пути
  const semLamps: THREE.Mesh[] = []
  for (let i = 0; i < 2; i++) {
    const s = k.group(0, GROUND, -6.8, { parent: fields })
    k.cyl(0.06, 0.09, 4.9, post, 0, 0, 0, { parent: s })
    k.box(1.1, 0.16, 0.05, k.mat(RED, { rough: 0.6 }), 0.52, 4.4, 0.1, { parent: s, rz: 42 })
    k.box(0.26, 0.5, 0.1, post, 0, 3.75, 0.12, { parent: s })
    const lamp = k.glow('#8dffb8')
    for (const dy of [3.86, 4.1]) {
      const l = k.ball(0.07, lamp, 0, dy, 0.19, { parent: s, cast: false })
      semLamps.push(l)
      const h = sprite('#7dffb0', 0.55, true)
      h.scale.set(0.7, 0.7, 1)
      h.position.set(0, dy, 0.3)
      s.add(h)
    }
    movers.push({ o: s, x0: 40 + i * 120, span: 240 })
  }
  // кусты и деревья — дальше от пути
  for (let i = 0; i < 9; i++) {
    const t = k.group(0, GROUND, -14 - (i % 3) * 9, { parent: fields })
    const m = k.mat('#1e2420', { rough: 1 })
    k.cyl(0.12, 0.18, 2.2 + (i % 2), m, 0, 0, 0, { parent: t })
    k.ball(1.5 + (i % 3) * 0.6, m, 0, 3.4 + (i % 2), 0, { parent: t, scale: [1, 1.2, 1] })
    k.bake(t)
    movers.push({ o: t, x0: i * 23 + (i % 3) * 7, span: 210 })
  }
  // мост: фермы проносятся у самого окна, внизу — река
  const bridge = k.group()
  const steel = k.mat('#3a3a38', { rough: 0.5, metal: 0.6 })
  for (let i = 0; i < 4; i++) {
    const seg = k.group(0, 0, -2.25, { parent: bridge })
    k.box(12, 0.25, 0.2, steel, 0, RAIL + 4.6, 0, { parent: seg })
    k.box(12, 0.3, 0.2, steel, 0, RAIL - 0.2, 0, { parent: seg })
    for (let j = 0; j < 4; j++) {
      const d1 = k.box(0.16, 5.6, 0.16, steel, -4.5 + j * 3, RAIL - 0.1, 0, { parent: seg })
      d1.rotation.z = 0.56
      const d2 = k.box(0.16, 4.8, 0.16, steel, -4.5 + j * 3, RAIL - 0.1, 0, { parent: seg })
      d2.rotation.z = 0
    }
    k.bake(seg)
    movers.push({ o: seg, x0: i * 12, span: 48 })
  }
  const riverT = scroller(riverTex(), 30, 8)
  k.plane(400, 140, k.mat('#ffffff', { map: riverT, rough: 0.2, metal: 0.3 }), 0, RAIL - 9, -72, { parent: bridge, rx: -90 })
  // город: дома и заборы
  const town = k.group()
  for (let i = 0; i < 7; i++) {
    const hz = -9 - (i % 2) * 5
    const hg = k.group(0, GROUND, hz, { parent: town })
    const c = ['#6a5a46', '#7a6a50', '#5a5048'][i % 3]
    k.box(5 + (i % 3), 3 + (i % 2), 4, k.mat(c, { rough: 1 }), 0, 0, 0, { parent: hg })
    const r = k.box(5.6 + (i % 3), 0.15, 2.8, k.mat('#3a3430', { rough: 1 }), 0, 3 + (i % 2) + 0.6, 0.9, { parent: hg })
    r.rotation.x = 0.5
    k.bake(hg)
    movers.push({ o: hg, x0: i * 15, span: 105 })
  }
  // искры
  const sparks: Outside['sparks'] = []
  for (let i = 0; i < 26; i++) {
    const s = sprite('#ffb84a', 0.95, true)
    s.scale.set(0.12, 0.12, 1)
    k.root.add(s)
    sparks.push({ s, ph: (i * 0.618) % 1, z: -1.9 - (i % 5) * 0.45 })
  }
  return { groundPlane, groundM, ground, farM, far, movers, semLamps, sparks, bridge, town, fields, river: riverT }
}

// ───────────── скарб на полках и столиках ─────────────

interface Stuff {
  kettles: THREE.Group[]
  cones: THREE.Group[]
  rest: { o: THREE.Object3D; y: number }[]
  /** Снедь на столиках (яйца, маслины, цыплёнок) и объедки трёх дней пути (гл. XVI). */
  food: THREE.Group
  remains: THREE.Group
}

function stuff(k: Kit, rock: THREE.Group): Stuff {
  const kettles: THREE.Group[] = []
  // неподвижное (узлы, чемоданы, снедь на столиках) — запекается одним куском
  const still = k.group(0, 0, 0, { parent: rock })
  const food = k.group(0, 0, 0, { parent: rock })
  const left = k.group(0, 0, 0, { parent: rock })
  const cones: THREE.Group[] = []
  const shelfY = SHELF3 + 0.04
  const kc = ['#b87a3a', '#3a5a7a', '#d8d2c0', '#b87a3a', '#5a6a4a', '#d8d2c0']
  BAYS.forEach((xc, i) => {
    for (const s of [-1, 1]) {
      const sx = xc + s * (BW - 0.3)
      // чайники — по одному-два на третьей полке
      kettles.push(kettle(k, rock, sx + s * 0.04, shelfY, -1.0 + (i % 2) * 0.2, kc[(i * 2 + (s > 0 ? 1 : 0)) % kc.length], s * 30))
      if ((i + (s > 0 ? 1 : 0)) % 2 === 0) kettles.push(kettle(k, rock, sx - s * 0.05, shelfY, 0.05, kc[(i + 3) % kc.length], -s * 50))
      // кульки с цыплятами
      cones.push(chickenCone(k, rock, sx, shelfY, -0.45 + (s > 0 ? 0.1 : -0.05), s > 0 ? 180 + i * 7 : -i * 9, 0))
      // узлы, корзины, чемодан
      bundle(k, still, sx, shelfY, -1.25, ['#7a5a48', '#6a6050', '#8a6a4a', '#5a4a5a'][(i + (s > 0 ? 1 : 0)) % 4], 0.16)
      if (i % 2 === 1 && s > 0) suitcase(k, still, sx, shelfY, 0.28, '#4a3a2a', 0.5, 0.32, 0.22).rotation.y = Math.PI / 2
    }
    // на столике: яйца, маслины на газете, бутылка, кружка
    const tz = ZW + 0.22
    const paper = k.plane(0.34, 0.26, k.mat('#ffffff', { map: newsTex(), rough: 1 }), xc - 0.06, TABLE + 0.037, tz + 0.02, { parent: food, rx: -90, rz: 8 + i * 13, cast: false })
    void paper
    for (let j = 0; j < 3; j++) egg(k, food, xc - 0.12 + j * 0.06, TABLE + 0.035, tz + 0.05 + (j % 2) * 0.04, j === 1)
    for (let j = 0; j < 7; j++) k.ball(0.012, k.mat('#2a2a1c', { rough: 0.3 }), xc + 0.02 + (j % 4) * 0.025, TABLE + 0.05, tz - 0.04 + Math.floor(j / 4) * 0.025, { parent: food, cast: false, scale: [1, 0.8, 1.3] })
    if (i % 2 === 0) k.cyl(0.03, 0.03, 0.22, k.mat('#2a3a24', { rough: 0.15, metal: 0.2 }), xc + 0.2, TABLE + 0.035, tz - 0.06, { parent: still, seg: 8 })
    else k.cyl(0.035, 0.03, 0.09, k.mat('#d8e2de', { rough: 0.05, transparent: true, opacity: 0.45 }), xc + 0.18, TABLE + 0.035, tz - 0.05, { parent: rock })
    // жареный цыплёнок на газете — у среднего отсека
    if (i === 1) k.ball(0.07, k.mat('#8a6440', { rough: 0.5 }), xc - 0.02, TABLE + 0.08, tz + 0.02, { parent: food, scale: [1.2, 0.8, 1] })
    // «Все цыплята, яйца и маслины съедены»; у среднего отсека — «Старгородская правда» в масляных пятнах
    remains(k, left, xc + 0.1, TABLE + 0.037, tz + 0.02, i === 2)
  })
  k.bake(still)
  k.bake(food)
  k.bake(left)
  left.visible = false
  for (const c of cones) c.scale.setScalar(1.25)
  const rest = [...kettles, ...cones].map((o) => ({ o, y: o.position.y }))
  return { kettles, cones, rest, food, remains: left }
}

// ───────────── люди ─────────────

interface Seat {
  look: DollLook
  bay: number
  side: -1 | 1
  z: number
  tint?: string
  role?: 'velvet' | 'teller' | 'eater' | 'peeler' | 'listener'
}

/** Ночные пассажиры: средний отсек (bay 2) — отец Федор и «бархатный голос»; справа — «новый исполнитель». */
const NIGHT: Seat[] = [
  { look: VELVET, bay: 2, side: 1, z: -0.3, role: 'velvet' },
  { look: PASS_BABA, bay: 2, side: 1, z: -1.0, role: 'listener' },
  { look: PASS_LAD, bay: 2, side: -1, z: -1.0, role: 'listener' },
  { look: PASS_MUZHIK, bay: 1, side: -1, z: -1.0, role: 'eater' },
  { look: PASS_WOMAN, bay: 1, side: 1, z: -0.95, role: 'listener' },
  { look: PASS_WORKER, bay: 1, side: 1, z: -0.2, tint: '#c8bca8', role: 'listener' },
  { look: TELLER, bay: 3, side: -1, z: -0.55, role: 'teller' },
  { look: PASS_NEPMAN, bay: 3, side: -1, z: -1.15, role: 'listener' },
  { look: PASS_WORKER, bay: 3, side: 1, z: -0.95, role: 'peeler' },
  { look: PASS_BABA, bay: 3, side: 1, z: -0.2, tint: '#d4c6b0', role: 'listener' },
]
const FY_SEAT = { bay: 2, side: -1 as const, z: -0.3 }

const seatPos = (bay: number, side: -1 | 1, z: number): [number, number, number] => [BAYS[bay] + side * (BW - 0.3), z, side > 0 ? -90 : 90]
const SIT: Pose = { sit: true, seat: SEAT, lean: 0, twist: 0, bow: 6, head: [0, 6, 0], armL: ARMS.lap, armR: ARMS.lap }

interface Person {
  d: Doll
  seat: Seat
  base: Pose
  chicken?: THREE.Object3D
}

function people(k: Kit, C: Car, S: Stuff): Person[] {
  let clock = 0
  let stopped = false
  k.anim((t) => (clock = t))
  const rock = C.rock
  const sOf = (L: DollLook) => L.h / 1.75

  // ── пассажиры ──
  const persons: Person[] = NIGHT.map((st) => {
    const [x, z, turn] = seatPos(st.bay, st.side, st.z)
    const d = doll(k, st.look, x, z, { ...SIT, turn }, { parent: rock })
    if (st.tint) tintDoll(d, st.tint)
    seatLegs(d, 55)
    if (st.role === 'velvet') k.talker('velvet', d)
    if (st.role === 'teller') k.talker('teller', d)
    const p: Person = { d, seat: st, base: { ...SIT, turn } }
    if (st.role === 'eater') {
      // «Ест он жареного цыпленка» — ножка в руке
      const ch = k.group(0, -0.08 * sOf(st.look), 0.03, { parent: d.armR.c })
      k.cyl(0.012, 0.02, 0.12, k.mat('#8e6238', { rough: 0.5 }), 0, -0.1, 0, { parent: ch })
      k.ball(0.03, k.mat('#8e6238', { rough: 0.5 }), 0, -0.12, 0, { parent: ch, scale: [1, 1.3, 1] })
      p.chicken = ch
    }
    if (st.role === 'peeler') egg(k, d.armR.c, 0, -0.1, 0.02, true)
    return p
  })
  // спящий на второй полке: лежит на спине, головой к окну
  const sleeper = doll(k, PASS_MUZHIK, BAYS[0] + BW - 0.3, PZ1 - 0.12, { turn: 0, armL: [10, 8, 20, 0], armR: [60, -20, 120, -60] }, { parent: rock })
  tintDoll(sleeper, '#b8ae9c')
  sleeper.root.position.y = SHELF2 + 0.16
  sleeper.root.rotation.x = -Math.PI / 2
  sleeper.life = 0.3
  const sleepers = [sleeper]
  // дальние отсеки: соседи у окон (днём и ночью)
  const extra = [
    doll(k, PASS_LAD, ...pos3(0, 1, -0.9), { parent: rock }),
    doll(k, PASS_WOMAN, ...pos3(4, -1, -0.95), { parent: rock }),
    doll(k, PASS_NEPMAN, ...pos3(4, 1, -0.4), { parent: rock }),
  ]
  for (const d of extra) seatLegs(d, 55)
  function pos3(bay: number, side: -1 | 1, z: number): [number, number, Pose] {
    const [x, zz, turn] = seatPos(bay, side, z)
    return [x, zz, { ...SIT, turn, head: [side > 0 ? 40 : -40, 4, 0] }]
  }

  // ── отец Федор: «впущенный наконец в вагон вернулся к обычному спокойствию и даже повеселел» ──
  const [fx, fz, fturn] = seatPos(FY_SEAT.bay, FY_SEAT.side, FY_SEAT.z)
  const fy = doll(k, FYODOR_COAT_SHORT, fx, fz, { ...SIT, turn: fturn, head: [-30, 4, 0] }, { parent: rock })
  seatLegs(fy, 55)
  k.talker('fyodor', fy)
  const sFy = sOf(FYODOR_COAT_SHORT)
  const lap = basket(k, fy.torso, sFy, false)
  lap.position.set(0, -0.06 * sFy, 0.24 * sFy)
  lap.scale.setScalar(0.82)

  // ── флаги ──
  let pass = '-'
  let tell = ''
  const show = (mode: string) => {
    const on = mode !== ''
    const daylike = mode === 'day' || mode === 'moscow'
    // «dawn» (гл. XV) — как «sleep», но средний отсек внизу занят своими попутчиками (upper15)
    const asleep = mode === 'sleep' || mode === 'dawn'
    // «moscow» (гл. XVI): средний отсек свободен — там у окна концессионеры; остальные смотрят в окна
    for (const p of persons) p.d.root.visible = on && (!daylike || p.seat.role !== 'eater') && !((mode === 'moscow' || mode === 'dawn') && p.seat.bay === 2)
    for (const d of extra) d.root.visible = on
    // на рассвете у дальнего окна никого: в кадре не больше четырнадцати кукол
    if (mode === 'dawn') extra[0].root.visible = false
    for (const d of extra) d.set(mode === 'dawn' ? { bow: 24, head: [d.v.headY > 0 ? 30 : -30, 30, 12] } : { bow: SIT.bow, head: [d.v.headY > 0 ? 40 : -40, 4, 0] })
    for (const d of sleepers) d.root.visible = mode === 'night' || asleep
    for (const p of persons) {
      p.d.set(p.base)
      p.d.life = asleep ? 0.2 : 1
      if (asleep) p.d.set({ bow: 22, head: [0, 30, 10] })
      if (mode === 'moscow') p.d.set({ head: [p.seat.side > 0 ? -50 : 50, -4, 0] })
      if (p.chicken) p.chicken.visible = mode === 'night'
    }
  }
  k.flagHooks.push((f) => {
    const mode = ['night', 'day', 'sleep', 'moscow', 'dawn'].includes(f.pass) ? f.pass : ''
    if (mode !== pass) {
      pass = mode
      show(mode)
    }
    fy.root.visible = f.fyodor === '1'
    tell = ['velvet', 'teller'].includes(f.tell) ? f.tell : ''
    const out = ['bridge', 'town', 'dacha', 'yard', 'corridor', 'depot', 'perron'].includes(f.out) ? f.out : 'fields'
    O.fields.visible = out === 'fields'
    O.bridge.visible = out === 'bridge'
    O.town.visible = out === 'town'
    stopped = f.stop === '1'
  })

  // ── смех и стрелка ──
  let laughAt = -10
  let jolt = -10
  k.fx('laugh', 2.6, (p) => {
    if (p < 0.03) laughAt = clock
  })
  k.fx('switch', 1.4, (p) => {
    if (p < 0.03) jolt = clock
  })
  let brakeAt = -10
  k.fx('brake', 2.2, (p) => {
    if (p < 0.03) brakeAt = clock
  })

  // ── живая игра ──
  const rockRest = rock.position.clone()
  k.anim((t) => {
    const lg = t - laughAt
    const laugh = lg >= 0 && lg < 2.6 ? Math.pow(Math.sin((lg / 2.6) * Math.PI), 0.6) : 0
    const jg = t - jolt
    const bg = t - brakeAt
    // торможение: вагон бросает вперёд и трясёт сильнее, чем на стрелке
    const jk = (jg >= 0 && jg < 1.4 ? Math.exp(-jg * 3) * Math.sin(jg * 26) : 0) + (bg >= 0 && bg < 2.2 ? 2.2 * Math.exp(-bg * 2) * Math.sin(bg * 18) : 0)
    // вагон качается; на стрелке — толчок
    const moving = stopped ? 0 : 1
    rock.rotation.z = moving * (Math.sin(t * 1.3) * 0.004 + Math.sin(t * 3.1) * 0.0015) + jk * 0.012
    rock.position.y = rockRest.y + moving * Math.abs(Math.sin(t * 6.5)) * 0.004 + Math.abs(jk) * 0.01
    rock.position.x = jk * 0.02
    // чайники бряцают, кульки подпрыгивают — от смеха и на стрелке; цыплята «летают» на верхних полках
    const rattle = Math.max(laugh, Math.abs(jk) * 1.4)
    S.kettles.forEach((kt, i) => {
      const r0 = S.rest[i]
      kt.position.y = r0.y + rattle * Math.abs(Math.sin(t * 23 + i * 1.7)) * 0.03
      kt.rotation.z = rattle * Math.sin(t * 19 + i) * 0.12
    })
    S.cones.forEach((c, i) => {
      const r0 = S.rest[S.kettles.length + i]
      const fly = laugh * Math.abs(Math.sin(t * 7 + i * 2.1))
      c.position.y = r0.y + fly * 0.22 + Math.abs(jk) * Math.abs(Math.sin(t * 17 + i)) * 0.06
      c.rotation.x = fly * Math.sin(t * 5 + i) * 0.6
    })
    // пассажиры
    for (const p of persons) {
      if (!p.d.root.visible) continue
      const v = p.d.v
      const b = p.base
      const i = persons.indexOf(p)
      const role = p.seat.role
      // общий смех: корпус вперёд-назад, головы запрокинуты
      const lb = laugh * (0.7 + 0.3 * Math.sin(i * 1.3))
      v.bow = (b.bow ?? 0) + lb * (14 * Math.sin(t * 9 + i) - 4)
      v.headX = (b.head?.[1] ?? 0) - lb * 18
      if (lb > 0.2 && Math.sin(t * 6 + i) > 0) p.d.say(0.3)
      if (pass !== 'night') continue
      if (role === 'velvet') {
        const on = tell === 'velvet'
        v.armR0 = 30 + (on ? 30 + Math.sin(t * 2.2) * 20 : 0)
        v.armR2 = 50 + (on ? 30 + Math.sin(t * 2.2 + 1) * 20 : 0)
        v.headY = on ? Math.sin(t * 0.7) * 20 : 0
      } else if (role === 'teller') {
        // «толкая локтем соседей и умоляюще крича»
        const on = tell === 'teller'
        const nudge = on ? Math.max(0, Math.sin(t * 3.4)) : 0
        v.armL1 = 10 + nudge * 50
        v.armL2 = 60 + nudge * 30
        v.armR0 = on ? 60 + Math.sin(t * 2.6) * 22 : 20
        v.armR2 = on ? 80 + Math.sin(t * 2.6 + 1) * 20 : 40
        v.twist = on ? Math.sin(t * 3.4) * 10 : 0
        v.headX = (b.head?.[1] ?? 0) - (on ? 12 : 0) - lb * 18
      } else if (role === 'eater') {
        const q = (t * 0.32 + i * 0.2) % 1
        const up = smooth(0.1, 0.3, q) * (1 - smooth(0.55, 0.75, q))
        v.armR0 = 30 + up * 60
        v.armR2 = 50 + up * 80
        v.headX = 6 - up * 4
      } else if (role === 'peeler') {
        v.armR0 = 40 + Math.sin(t * 3) * 6
        v.armL0 = 44 + Math.sin(t * 3 + 1) * 6
        v.armL2 = 70
        v.armR2 = 70
        v.headX = 20
      } else if (tell) {
        // слушают: головы — к рассказчику
        const who = tell === 'velvet' ? persons.find((x) => x.seat.role === 'velvet') : persons.find((x) => x.seat.role === 'teller')
        if (who && who !== p) {
          const dx = who.d.root.position.x - p.d.root.position.x
          const dz = who.d.root.position.z - p.d.root.position.z
          let a = Math.atan2(dx, dz) / D2R - v.turn
          while (a > 180) a -= 360
          while (a < -180) a += 360
          v.headY = Math.max(-70, Math.min(70, a)) * (1 - laugh)
        }
      }
    }
    // отец Федор: спокоен, весел, поглядывает в окно
    if (fy.root.visible) {
      fy.v.headY = -30 - Math.max(0, Math.sin(t * 0.3)) * 40
      fy.v.bow = 6 + laugh * 10 * Math.sin(t * 8)
      fy.v.headX = 6 - laugh * 14
    }
  })
  return persons
}

// ───────────── глава XV: «Концессионеры лежали на верхних полках и еще спали» ─────────────

interface Upper {
  set(f: Record<string, string>): void
}

/**
 * Средний отсек в последнюю ночь перед Москвой. На вторых (верхних) полках — концессионеры, головой к проходу:
 * Остап спит, держа кремовую кепку на груди; Ипполит Матвеевич — на подушке-думке, «которую возил
 * с собой» (гл. XVI), касторовая шляпа — в руке на груди. Внизу на лавках — свои попутчики: мастеровой в ватнике
 * и баба с узелком под головой. Концессионеры — при pair=sleep, попутчики — при pass=dawn.
 */
function upper15(k: Kit, rock: THREE.Group): Upper {
  const xc = BAYS[2]
  const top = SHELF2 + 0.05
  const zEnd = ZW + 0.03
  const lie = (d: Doll, y: number, life: number) => {
    d.root.rotation.x = -Math.PI / 2
    d.root.position.y = y
    d.life = life
  }
  // Остап — на левой полке (от прохода): одна рука вдоль тела, на другой, на груди, — кремовая кепка
  const ostap = doll(k, OSTAP_DANDY, xc - (BW - 0.29), zEnd, { turn: 180, armL: [8, 4, 14, 0], armR: [22, -14, 118, -70], head: [-18, -6, 0] }, { parent: rock })
  lie(ostap, top + 0.15, 0.25)
  ostap.hat(true, 'R')
  // Ипполит Матвеевич — на правой; шляпа — в правой руке на груди
  const ipp = doll(k, IPPOLIT_BALD_HAT, xc + (BW - 0.29), zEnd, { turn: 180, armL: [16, -14, 108, -66], armR: [26, -18, 118, -74], head: [22, 6, 0] }, { parent: rock })
  lie(ipp, top + 0.125, 0.22)
  ipp.hat(true, 'R')
  // подушка-думка с вышитым цветком — под головой Ипполита Матвеевича
  const dumka = k.group(xc + (BW - 0.29), top, zEnd + IPPOLIT_BALD_HAT.h - 0.17, { parent: rock })
  const pillow = k.mat('#e6d8c4', { rough: 0.9 })
  soft(k, 0.34, 0.1, 0.24, 0.045, pillow, 0, 0, 0, dumka)
  // вышивка — красный цветок
  k.ball(0.03, k.mat(RED, { rough: 0.8 }), 0.09, 0.098, 0.05, { parent: dumka, scale: [1.2, 0.25, 1], seg: 8, cast: false })
  for (const s of [-1, 1]) k.ball(0.022, k.mat('#5a6a3a', { rough: 0.8 }), 0.09 + s * 0.035, 0.096, 0.035, { parent: dumka, scale: [1.4, 0.2, 0.7], seg: 6, cast: false })
  // попутчики внизу
  const p1 = doll(k, POPUTCHIK, xc - (BW - 0.27), zEnd + 0.04, { turn: 180, armL: [14, -10, 96, -60], armR: [8, 4, 14, 0], head: [30, 0, 0] }, { parent: rock })
  lie(p1, SEAT + 0.15, 0.2)
  const p2 = doll(k, POPUTCHITSA, xc + (BW - 0.27), zEnd + 0.05, { turn: 180, armL: [150, 20, 130, 0], armR: [24, -10, 90, -40], head: [-30, 4, 10] }, { parent: rock })
  lie(p2, SEAT + 0.15, 0.2)
  const knot = bundle(k, rock, xc + (BW - 0.27), SEAT - 0.02, zEnd + 0.05 + POPUTCHITSA.h - 0.12, '#8a6a4a', 0.13)
  const all15 = [ostap.root, ipp.root, dumka]
  const low = [p1.root, p2.root, knot]
  return {
    set(f) {
      const on = f.pair === 'sleep'
      for (const o of all15) o.visible = on
      const dawn = f.pass === 'dawn'
      for (const o of low) o.visible = dawn
    },
  }
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  // «темная ночь закрывает поля»: в вагоне — свечи в фонарях
  night: {
    sky: ['#03070c', '#08111a', '#132029'],
    sun: { dir: [0.3, 0.6, -0.74], color: '#a9bdd0', power: 0.6 },
    hemi: { sky: '#3a4c60', ground: '#1a1410', power: 1.15 },
    fog: { color: '#0a1116', density: 0.012 },
    exposure: 1.6,
    sat: 0.4,
    disc: { pos: [80, 46, -230], r: 6, color: '#e6eef2', glow: 0.35 },
    stars: 0.9,
    lit: true,
    ink: '#06080a',
    paper: '#ead8bc',
    vignette: 0.66,
  },
  evening: {
    sky: ['#1a2638', '#3c4c62', '#c27a52'],
    sun: { dir: [-0.6, 0.18, -0.78], color: '#ffa86a', power: 1.6 },
    hemi: { sky: '#7a88a0', ground: '#2a221c', power: 1.2 },
    fog: { color: '#4a4448', density: 0.01 },
    exposure: 1.4,
    sat: 0.46,
    stars: 0.2,
    lit: true,
    vignette: 0.6,
  },
  // «на рассвете»: верхние полки, переезд через Оку (главы XIV–XV)
  morning: {
    sky: ['#8796a0', '#c3c7c1', '#e8dcc4'],
    sun: { dir: [0.72, 0.28, -0.64], color: '#f6e2c4', power: 2.4 },
    hemi: { sky: '#c4ccd0', ground: '#5a5048', power: 1.35 },
    fog: { color: '#cdd0c8', density: 0.008 },
    exposure: 1.3,
    sat: 0.34,
    disc: { pos: [180, 24, -230], r: 7, color: '#fff3dc', glow: 0.5 },
    clouds: { color: '#f4efe6', opacity: 0.4 },
    vignette: 0.42,
  },
  day: {
    sky: ['#9aaab2', '#cdd0c4', '#ebe3cc'],
    sun: { dir: [-0.4, 0.62, -0.68], color: '#fff2d8', power: 3.0 },
    hemi: { sky: '#dfe4e2', ground: '#7d6c56', power: 1.45 },
    fog: { color: '#d9d3c1', density: 0.006 },
    exposure: 1.26,
    sat: 0.44,
    clouds: { color: '#fffaf0', opacity: 0.5 },
    vignette: 0.36,
  },
  // гл. XVI: утро последнего часа перед Москвой — солнце сбоку-спереди, дачи освещены
  forenoon: {
    sky: ['#9eb0ba', '#d2d6ca', '#eee6ce'],
    sun: { dir: [0.5, 0.7, 0.5], color: '#fff2d8', power: 3.0 },
    hemi: { sky: '#e2e6e2', ground: '#7d6c56', power: 1.45 },
    fog: { color: '#dcd6c4', density: 0.005 },
    exposure: 1.26,
    sat: 0.44,
    clouds: { color: '#fffaf0', opacity: 0.5 },
    vignette: 0.36,
  },
  // «коридор между порожними составами»: солнце заслонено
  shade: {
    sky: ['#7e8a90', '#a6a8a0', '#c4bea8'],
    sun: { dir: [0.5, 0.7, 0.5], color: '#d8d4c8', power: 0.9 },
    hemi: { sky: '#c4c6c0', ground: '#7a705c', power: 2.4 },
    fog: { color: '#9a9890', density: 0.02 },
    exposure: 1.6,
    sat: 0.38,
    vignette: 0.45,
  },
  // гл. XV: рассвет перед Окой — низкое солнце бьёт в окна сзади-справа, в фонарях догорают свечи
  dawn: {
    sky: ['#5e6e80', '#bcaea4', '#ecc49a'],
    sun: { dir: [0.78, 0.18, -0.6], color: '#ffc28a', power: 2.0 },
    hemi: { sky: '#9ea8b4', ground: '#4a4038', power: 1.3 },
    fog: { color: '#d6c0a2', density: 0.009 },
    exposure: 1.55,
    sat: 0.38,
    disc: { pos: [210, 16, -230], r: 8, color: '#ffe2b4', glow: 0.75 },
    clouds: { color: '#f6d6b8', opacity: 0.45 },
    lit: true,
    vignette: 0.5,
  },
  // мечта о музее мебели (гл. XVI): светлая дымка, «многоверстный» коридор тает вдали
  dream: {
    sky: ['#e8dcc4', '#efe4cc', '#f4ead4'],
    sun: { dir: [-0.3, 0.8, 0.5], color: '#fff6e4', power: 1.6 },
    hemi: { sky: '#f6eedc', ground: '#a89070', power: 1.6 },
    fog: { color: '#efe4cc', density: 0.022 },
    exposure: 1.3,
    sat: 0.38,
    vignette: 0.62,
  },
}

let O: Outside

export const train3d: Scene3D = {
  id: 'train',
  title: 'Бесплацкартный вагон',
  fov: 32,
  shadow: { center: [0, 1.0, -0.6], size: 8 },
  cast: [FYODOR_COAT_SHORT, VELVET, TELLER, PASS_BABA, PASS_LAD, PASS_MUZHIK, PASS_WOMAN, PASS_WORKER, PASS_NEPMAN, OSTAP_DANDY, IPPOLIT_BALD_HAT, CONDUCTOR, PORTER, POPUTCHIK, POPUTCHITSA],
  beasts: [COW, COW2],
  defaultTime: 'night',
  times,
  build(k) {
    const C = car(k)
    O = outside(k)
    const S = stuff(k, C.rock)
    const persons = people(k, C, S)
    void persons
    // ── глава XVI: подход к Москве ──
    const D = { ZW, BAYS, BW, WIN, TABLE, RAIL, GROUND, XE, H }
    const A: Approach = approachWorld(k, D)
    const P2 = pair(k, C.rock, D)
    const DR = dreamCorridor(k)
    let speedTo = SPEED
    let outMode = ''
    k.flagHooks.push((f) => {
      outMode = f.out ?? ''
      A.dacha.visible = outMode === 'dacha'
      // после коридора порожних составов — и пути узла, и депо с поворотным кругом; паровоз — на круге
      A.yard.visible = outMode === 'yard' || outMode === 'depot'
      setLocoPlace(A, outMode === 'depot')
      A.corridor.visible = outMode === 'corridor'
      A.depot.visible = outMode === 'depot'
      A.perron.visible = outMode === 'perron'
      O.groundPlane.visible = !['dacha', 'yard', 'depot', 'perron', 'corridor'].includes(outMode)
      // скорость: на дачах — ходко, у узла — тише, у перрона — стоп
      speedTo = f.stop === '1' || outMode === 'perron' ? 0 : ({ dacha: 6, yard: 5, corridor: 5, depot: 3.5 } as Record<string, number>)[outMode] ?? SPEED
      P2.set(['window', 'talk', 'ache'].includes(f.pair ?? '') ? f.pair! : '')
      const open = f.win === 'open'
      C.panes[2].visible = C.bars[2].visible = !open
      C.lowered[2].visible = open
      const eaten = f.eaten === '1'
      S.food.visible = !eaten
      S.remains.visible = eaten
      const dream = f.dream === 'museum'
      DR.group.visible = DR.walker.root.visible = dream
    })
    k.anim((t) => {
      if (DR.group.visible) walkDream(DR, t)
    })
    void outMode
    // ── глава XV: концессионеры на верхних полках, мост через Оку ──
    const U = upper15(k, C.rock)
    k.flagHooks.push((f) => {
      U.set(f)
      // «поезд осторожно перешел Оку»: на мосту не видно полей — внизу река
      if (f.out === 'bridge') O.groundPlane.visible = false
      if (f.slow === '1') speedTo = 4.5
    })
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(train3d.hotspots)) k.ball(0.025, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
    const fill = point(k, [0, 1.9, 3.4], '#ffd6a8', 2.6, 12, 1.1)
    let lit = true
    let night = true
    let stopped = false
    k.flagHooks.push((f) => (stopped = f.stop === '1'))
    k.timed.push((time, isLit) => {
      lit = isLit
      night = time === 'night'
      for (const L of C.lanterns) {
        L.light.visible = lit
        for (const g of L.glass) g.visible = lit
      }
      fill.intensity = lit ? 2.6 : 3.4
      fill.color.set(lit ? '#ffd6a8' : '#f0ece2')
      const kind = night || time === 'evening' ? 'night' : 'day'
      O.groundM.map = O.ground[kind]
      O.groundM.needsUpdate = true
      O.farM.map = O.far[kind]
      O.farM.needsUpdate = true
      for (const l of O.semLamps) l.visible = kind === 'night'
    })
    let dist = 0
    let speed = SPEED
    k.anim((t, dt) => {
      const target = stopped ? 0 : speedTo
      speed += (target - speed) * Math.min(1, dt * 0.8)
      dist += speed * dt
      rollApproach(A, dist, t)
      // поле и даль едут; ближе — быстрее
      // мир едет вправо: узор смещается к +X, значит сдвиг фактуры убывает
      O.ground.night.offset.x = O.ground.day.offset.x = -(dist / (400 / 24)) % 1
      O.far.night.offset.x = O.far.day.offset.x = -((dist * 0.02) / 210) % 1
      O.river.offset.x = -(dist / (400 / 30)) % 1
      C.ballast.offset.x = -(dist / (60 / 16)) % 1
      for (const m of O.movers) m.o.position.x = wrap(m.x0 + dist, -m.span / 2, m.span / 2)
      for (const w of C.wheels) w.rotation.z = dist / 0.45
      // искры: «из паровозной трубы вылетают вертлявые искры»
      const sp = night && !stopped && speed > 1
      for (const s of O.sparks) {
        const q = (t * 0.9 + s.ph) % 1
        s.s.visible = sp && q < 0.85
        if (!s.s.visible) continue
        s.s.position.set(-7 + q * 15, 1.85 + Math.sin(q * 14 + s.ph * 20) * 0.25 - q * 0.8 + s.ph * 0.4, s.z)
        s.s.material.opacity = 0.95 * (1 - q)
        const sc = 0.07 + 0.06 * Math.abs(Math.sin(t * 20 + s.ph * 40))
        s.s.scale.set(sc, sc, 1)
      }
      // свечи дрожат
      if (lit) C.lanterns.forEach((L, i) => (L.light.intensity = 4.2 * (1 + 0.08 * Math.sin(t * 13 + i * 3) + 0.05 * Math.sin(t * 29 + i))))
    })
  },
  views: {
    wide: { at: [0, 1.25, -0.3], w: 7.4, h: 5.6 },
    bay: { at: [0, 1.15, -0.5], w: 3.3, h: 2.9 },
    fyodor: { at: [BAYS[2] - BW + 0.3, 1.15, -0.3], w: 1.7, h: 1.6, yaw: 32 },
    velvet: { at: [BAYS[2] + BW - 0.3, 1.18, -0.3], w: 1.7, h: 1.6, yaw: -32 },
    teller: { at: [BAYS[3] - BW + 0.3, 1.18, -0.6], w: 2.0, h: 1.8, yaw: 26 },
    kettles: { at: [BAYS[2] + BW - 0.3, SHELF3 + 0.14, -0.6], w: 1.3, h: 1.1, pitch: 10 },
    chickens: { at: [BAYS[2] - BW + 0.3, SHELF3 + 0.12, -0.5], w: 1.3, h: 1.1, pitch: 10 },
    upper: { at: [0, SHELF3, -0.6], w: 4.6, h: 3.2, pitch: 6 },
    food: { at: [BAYS[1], TABLE + 0.1, ZW + 0.25], w: 1.2, h: 1.0, pitch: 30 },
    window: { at: [BAYS[2], WIN.y0 + WIN.h / 2, ZW], w: 1.5, h: 1.5, pitch: -9 },
    map: { at: [MAP.x, MAP.y, ZW], w: 1.1, h: 1.0, pitch: 0 },
    basket: { at: [BAYS[2] - BW + 0.42, 0.72, -0.3], w: 1.2, h: 1.0, yaw: 24 },
    // глава XVI: у открытого окна; лица — снаружи, через окно
    pair: { at: [BAYS[2], 1.3, ZW + 0.5], w: 2.3, h: 2.1, pitch: 6 },
    ostap: { at: [BAYS[2] + 0.05, 1.32, ZW + 0.5], w: 1.4, h: 1.2, yaw: 180, pitch: 2 },
    ipp: { at: [BAYS[2] - 0.05, 1.32, ZW + 0.5], w: 1.4, h: 1.2, yaw: 180, pitch: 2 },
    paper: { at: [BAYS[2] + 0.06, TABLE + 0.04, ZW + 0.24], w: 0.62, h: 0.5, yaw: -18, pitch: 58 },
    pass: { at: [BAYS[3], 1.05, -0.55], w: 2.7, h: 2.2, pitch: 6 },
    land: { at: [0, -1.6, -26], w: 14, h: 8.5, pitch: 3 },
    junction: { at: [0, -0.4, -22], w: 12, h: 7.5, pitch: 3 },
    // коридор между порожними составами — из открытого окна вдоль поезда: слева свой вагон и соседние,
    // справа «щелкают» теплушки
    teplushki: { at: [-2.0, 1.15, -2.19], w: 1.6, h: 1.4, yaw: 90, pitch: 3 },
    depot: { at: [0, 0.4, -24], w: 15, h: 9, pitch: 5 },
    perron: { at: [0.6, 0.17, -8.0], w: 5.0, h: 3.6, pitch: 5 },
    dream: { at: [0, 1.6, 134], w: 3.0, h: 2.6, pitch: 3 },
    // глава XV: верхние полки среднего отсека — с прохода, чуть сверху; Ока — в окно, вниз на реку
    sleepers: { at: [BAYS[2], 1.55, -0.5], w: 2.5, h: 1.8, pitch: 10 },
    ostapsleep: { at: [BAYS[2] - (BW - 0.29), 1.58, -0.45], w: 1.6, h: 1.1, pitch: 12, yaw: 50 },
    ippsleep: { at: [BAYS[2] + (BW - 0.29), 1.56, -0.45], w: 1.6, h: 1.1, pitch: 12, yaw: -50 },
    dumka: { at: [BAYS[2] + (BW - 0.29), 1.5, ZW + 0.03 + IPPOLIT_BALD_HAT.h - 0.17], w: 0.7, h: 0.55, pitch: 26, yaw: -10 },
    lower: { at: [BAYS[2], 0.75, -0.5], w: 2.6, h: 1.7, pitch: 14 },
    oka: { at: [BAYS[2], 0.82, -2.21], w: 1.93, h: 1.7, pitch: 35 },
  },
  hotspots: {
    kettles: [BAYS[2] + BW - 0.3, SHELF3 + 0.12, -0.95],
    chickens: [BAYS[2] - BW + 0.3, SHELF3 + 0.1, -0.5],
    food: [BAYS[1], TABLE + 0.06, ZW + 0.25],
    window: [BAYS[2], WIN.y0 + 0.6, ZW - 0.05],
    map: [MAP.x, MAP.y, ZW + 0.03],
    basket: [BAYS[2] - BW + 0.5, 0.66, -0.3],
    paper: [BAYS[2] + 0.06, TABLE + 0.05, ZW + 0.24],
    dumka: [BAYS[2] + (BW - 0.29), SHELF2 + 0.12, ZW + 0.03 + IPPOLIT_BALD_HAT.h - 0.17],
    shelves: [BAYS[2] - (BW - 0.29), SHELF2 + 0.3, -0.5],
    oka: [BAYS[2], WIN.y0 + 0.3, ZW - 0.05],
  },
}
