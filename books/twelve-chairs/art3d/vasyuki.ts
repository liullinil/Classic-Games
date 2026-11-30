// Васюки — в объёме (глава XXXIV «Междупланетный шахматный конгресс»; пристань ночью дописывает глава XXXIII).
// «На правом высоком берегу — город Васюки» (путеводитель, гл. XXXIII). «С утра по Васюкам ходил высокий, худой
// старик… Он налепливал на стены рукописные афиши»; «Был лунный вечер. Остап несся по серебряной улице… бежать
// пришлось не среди дворцов, а среди бревенчатых домиков с наружными ставнями»; «Остап запрыгал по лестнице, ведущей
// на пристань. Ему предстояло пробежать четыреста ступенек. На шестой площадке его уже поджидали два любителя,
// пробравшиеся сюда окольной тропинкой прямо по склону»; «Испуганные пластуны ухнули, перевалились за перила
// и покатились куда-то в темноту бугров и склонов»; «Преследователи бежали, стуча по деревянной лестнице, как
// падающие кегельные шары»; «Выбежав на берег, Остап уклонился вправо, ища глазами лодку»; «ждите меня на берегу,
// пониже амбара».
//
// Устройство (зритель с реки смотрит в −Z; Волга течёт к −X — «вниз», «вправо» для бегущего к воде — это −X):
//  · Река — y = 0 от берега (z ≈ −1) к зрителю; лунная дорожка ночью.
//  · Берег: песок и галька от подошвы откоса (z = −10,5) до воды; слева (вниз по течению) — бревенчатый амбар,
//    за ним у воды — лодки («пониже амбара» — лодочка концессионеров); справа — пристань-дебаркадер на понтоне,
//    сходни, лавки, керосиновый фонарь; у пристани может стоять пароход.
//  · Откос высотой 40 м (z от −47 до −10,5), бугры, кусты, лощина; по лощине — деревянная лестница зигзагом:
//    16 маршей по 25 ступенек (400 ступенек), площадки на поворотах (площадка 1 — под верхним маршем… площадка 16 —
//    внизу); марши на столбах-опорах, с перилами.
//  · Наверху — город: бульвар вдоль бровки с забором и лавками; улица вдоль бровки (z ≈ −60); на дальней стороне —
//    бревенчатые дома со ставнями, управление коннозаводством (с мезонином и вывеской), клуб «Картонажник»; на стенах
//    и заборах — рукописные афиши сеанса. По краям улицы — дома и с ближней стороны.
//
// Время: morning · day · evening · night (лунный вечер: луна, окна светятся) · midnight (глухая полночь, гл. XXXIII).
// Флаги главы XXXIV:
//   ipp    = paste (наклеивает афишу на стену дома) | boat (сидит в лодочке у берега, пониже амбара)
//   ostap  = club (у дверей клуба) | konno (идёт к управлению коннозаводством) | run (бежит по улице от клуба к лестнице) |
//            stairs (сбегает по маршам до пятой площадки) | look (оглянулся на пятой площадке) | leap (бросается
//            с пятой площадки на шестую) | down (сбегает до низу) | shore (по берегу вправо, к лодке)
//   chase  = street (погоня по улице) | stairs (стая сверху — на верхних маршах) | down (стая ниже, на лестнице)
//   scouts = wait (двое любителей на шестой площадке) | fall (перевалились за перила и катятся по склону)
//   steamer = libknecht — у пристани пароход «Карл Либкнехт»
//   town   = dark — окна погашены (глухая ночь)
// Для главы XXXIII (пристань в полночь): время midnight, виды pier (дебаркадер с лавками и фонарём), bench, lantern,
//   bank (вверх, на тёмный высокий берег), steamer (пароход у пристани: шаблон — steamer() из parts/volga.ts с другим
//   названием, флагом steamer = …); куклы концессионеров можно поставить на пристанские лавки (PIER.benches).
// Говорящие: ostap, ipp, odnoglazy, vasyuk (виды следуют за куклами — liveViews).
// Предметы: poster (рукописная афиша), shutters (наружные ставни), stairs (лестница в четыреста ступенек).

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Doll, type Pose } from '../../../src/stage3d/doll'
import type { Flags, Kit, V3 } from '../../../src/stage3d/kit'
import { canvasTex, planks, roofTin, softDisc, speckle, stains } from '../../../src/stage3d/textures'
import {
  IPPOLIT_REGROWN,
  ODNOGLAZY,
  OSTAP_DANDY,
  V_KOMSOMOLETS,
  V_KONTORSHCHIK,
  V_LODOCHNIK,
  V_PAREN,
  V_SCHETOVOD,
  V_STARIK,
  V_TOLSTYAK,
  V_UCHITEL,
} from './cast/ch34'
import { afishaTex, oneEye } from './parts/chess'
import { seatLegs } from './parts/luggage'
import { fitText, woodHouse } from './parts/town'
import { lanternPost, river, rowboat, sandTex, shipOars, steamer } from './parts/volga'
import { Walker } from './parts/walker'

const D2R = Math.PI / 180
const SANS = "'Oswald Variable', 'Oswald', 'Arial Narrow', sans-serif"
const clamp01 = (x: number) => Math.min(1, Math.max(0, x))

// ───────────── размеры ─────────────

/** Высота города над рекой; бровка откоса; подошва откоса. */
const TOP = 40
const Z_EDGE = -47
const Z_TOE = -10.5
/** Улица: середина и фасады домов дальней стороны. */
const ZS = -60
const Z_NORTH = -66
/** Лестница: марши между XL и XR, 16 маршей по 25 ступенек. */
const XL = 14.5
const XR = 21
const FL = 16
const STEPS = 25
/** Нижняя площадка чуть выше песка. */
const BASE = 0.15
const DROP = (TOP - BASE) / FL
const ZF0 = Z_EDGE + 1.4
const DZ = 2.4
const zf = (i: number) => ZF0 + i * DZ
/** Площадка k (0 — верхняя, 16 — нижняя): середина и высота. */
const landing = (k: number): V3 => {
  const right = k % 2 === 0
  const x = right ? XR + 0.7 : XL - 0.7
  const z = k === 0 ? zf(0) : k === FL ? zf(FL - 1) : (zf(k - 1) + zf(k)) / 2
  return [x, TOP - k * DROP, z]
}
/** Берег: амбар, лодочка концессионеров, пристань. */
const BARN = { x: 8.5, z: -7.0, w: 7, d: 4.6 }
const BOAT: [number, number] = [0.5, -0.4]
const PIER = { x0: 26, x1: 44, z0: 3.2, z1: 8.6, gang: 31, benches: [[30, 6.6], [35, 6.6], [40, 6.6]] as [number, number][] }
/** Клуб «Картонажник» и управление коннозаводством на дальней стороне улицы. */
const CLUB = { x0: -13, w: 12 }
const KONNO = { x0: -40, w: 13 }
/** Дом, на который клеит афишу Ипполит Матвеевич. */
const PASTE: [number, number] = [-21.05, Z_NORTH + 0.42]

// ───────────── откос ─────────────

const hump = (x: number, z: number) => Math.sin(x * 0.31 + z * 0.17) * 0.8 + Math.sin(x * 0.11 - z * 0.23) * 1.2 + Math.sin(x * 0.7 + z * 0.5) * 0.25
/** Высота откоса в точке (x, z): бугры, а под лестницей — лощина. */
function slopeY(x: number, z: number): number {
  if (z <= Z_EDGE) return TOP
  if (z >= Z_TOE) return 0
  const u = (z - Z_TOE) / (Z_EDGE - Z_TOE)
  const gully = clamp01(1 - Math.max(0, Math.abs(x - (XL + XR) / 2) - (XR - XL) / 2 - 1.6) / 4)
  let y = TOP * u + hump(x, z) * Math.sin(u * Math.PI) * (1 - gully)
  y -= 2.6 * gully * clamp01((z - Z_EDGE) / 2) * clamp01(u * 5)
  return Math.max(0, y)
}

// ───────────── фактуры ─────────────

function slopeTex(): THREE.CanvasTexture {
  return canvasTex('vas-slope', 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#626040'
    ctx.fillRect(0, 0, w, h)
    // пятна: травяные и глинистые — мягкие, без резких краёв
    for (let i = 0; i < 26; i++) {
      const x = rnd() * w
      const y = rnd() * h
      const r = 30 + rnd() * 90
      const g = ctx.createRadialGradient(x, y, 0, x, y, r)
      const clay = rnd() < 0.3
      g.addColorStop(0, clay ? 'rgba(126,104,72,0.35)' : rnd() < 0.5 ? 'rgba(74,86,48,0.3)' : 'rgba(120,118,80,0.22)')
      g.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.fillStyle = g
      ctx.fillRect(x - r, y - r, r * 2, r * 2)
    }
    // трава штрихами
    for (let i = 0; i < 9000; i++) {
      const x = rnd() * w
      const y = rnd() * h
      const l = 2 + rnd() * 5
      ctx.strokeStyle = rnd() < 0.55 ? `rgba(44,54,28,${0.18 + rnd() * 0.25})` : `rgba(150,148,100,${0.12 + rnd() * 0.18})`
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.moveTo(x, y)
      ctx.lineTo(x + (rnd() - 0.5) * 2, y - l)
      ctx.stroke()
    }
    speckle(ctx, w, h, rnd, 2500, 0.08)
  })
}

function roadTex(): THREE.CanvasTexture {
  return canvasTex('vas-road', 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#7a6a52'
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 30, 0.3, 0.35)
    // колеи вдоль улицы
    for (const y of [0.3, 0.42, 0.58, 0.7]) {
      ctx.strokeStyle = 'rgba(50,40,28,0.35)'
      ctx.lineWidth = 10
      ctx.beginPath()
      ctx.moveTo(0, y * h + (rnd() - 0.5) * 6)
      for (let x = 0; x <= w; x += 32) ctx.lineTo(x, y * h + (rnd() - 0.5) * 8)
      ctx.stroke()
    }
    speckle(ctx, w, h, rnd, 6000, 0.14)
  })
}

/** Вывеска на тёсе: белые буквы по тёмному. */
function signTexV(key: string, lines: string[], w = 1024, h = 160): THREE.CanvasTexture {
  return canvasTex(`vas-sign-${key}`, w, h, (ctx, cw, ch, rnd) => {
    ctx.fillStyle = '#2a2420'
    ctx.fillRect(0, 0, cw, ch)
    ctx.strokeStyle = '#c8b88a'
    ctx.lineWidth = 4
    ctx.strokeRect(8, 8, cw - 16, ch - 16)
    lines.forEach((t, i) => fitText(ctx, t, cw / 2, (ch / (lines.length + 1)) * (i + 1), (ch / (lines.length + 0.6)) * 0.62, cw - 50, { font: SANS, weight: 700, color: '#ece4cc', ls: 0.08 }))
    stains(ctx, cw, ch, rnd, 6, 0.25, 0.3)
  })
}

function pierTex(): THREE.CanvasTexture {
  return canvasTex('vas-pier-sign', 512, 96, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#ece6d6'
    ctx.fillRect(0, 0, w, h)
    fitText(ctx, 'ВАСЮКИ', w / 2, h / 2 + 2, 62, w - 40, { font: SANS, weight: 700, color: '#1c1915', ls: 0.3 })
    stains(ctx, w, h, rnd, 4, 0.2, 0.3)
  })
}

// ───────────── декорация ─────────────

interface World {
  posterPaste: THREE.Mesh
  river: ReturnType<typeof river>
  steam: { root: THREE.Group; lights: THREE.Group }
  lantern: ReturnType<typeof lanternPost>
  boat: ReturnType<typeof rowboat>
  litPanes: THREE.Object3D[]
}

function slope(k: Kit): void {
  const W = 210
  const X0 = -90
  const D = Z_TOE - Z_EDGE
  const geo = new THREE.PlaneGeometry(W, D, 100, 46)
  geo.rotateX(-Math.PI / 2)
  geo.translate(X0 + W / 2, 0, (Z_EDGE + Z_TOE) / 2)
  const pos = geo.attributes.position as THREE.BufferAttribute
  for (let i = 0; i < pos.count; i++) pos.setY(i, slopeY(pos.getX(i), pos.getZ(i)))
  geo.computeVertexNormals()
  const m = new THREE.Mesh(geo, k.texN(slopeTex(), W / 9, D / 9, { rough: 1 }))
  m.receiveShadow = true
  m.castShadow = false
  k.root.add(m)
  // кусты по откосу (не в лощине)
  const g = k.group()
  const bush = k.mat('#33402a', { rough: 1, flat: true })
  const bush2 = k.mat('#475234', { rough: 1, flat: true })
  for (let i = 0; i < 110; i++) {
    const x = X0 + 4 + k.rnd() * (W - 8)
    if (x > XL - 4 && x < XR + 4) continue
    const z = Z_EDGE + 2 + k.rnd() * (D - 4)
    const r = 0.6 + k.rnd() * 1.1
    const y = slopeY(x, z)
    k.ball(r, i % 3 ? bush : bush2, x, y + r * 0.45, z, { parent: g, scale: [1.3, 0.85, 1.1], seg: 7 })
    if (i % 2) k.ball(r * 0.7, bush2, x + r * 0.8, y + r * 0.35, z + 0.3, { parent: g, scale: [1.2, 0.8, 1.0], seg: 6 })
  }
  k.bake(g)
}

function stairs(k: Kit): void {
  const g = k.group()
  const wood = k.mat('#7a6448', { rough: 0.9 })
  const dark = k.mat('#4a3a2a', { rough: 1 })
  const run = (XR - XL) / STEPS
  const rise = DROP / STEPS
  const Wd = 1.3
  const rail = (x0: number, x1: number, y0: number, y1: number, z: number) => {
    // перила: стойки и поручень
    const n = Math.max(2, Math.round(Math.abs(x1 - x0) / 1.3))
    for (let i = 0; i <= n; i++) {
      const t = i / n
      const x = x0 + (x1 - x0) * t
      const y = y0 + (y1 - y0) * t
      k.box(0.07, 1.0, 0.07, dark, x, y, z, { parent: g })
    }
    const len = Math.hypot(x1 - x0, y1 - y0)
    const r = k.box(len, 0.06, 0.07, dark, (x0 + x1) / 2, (y0 + y1) / 2 + 0.95, z, { parent: g })
    r.rotation.z = Math.atan2(y1 - y0, x1 - x0)
  }
  for (let i = 0; i < FL; i++) {
    const dir = i % 2 === 0 ? -1 : 1
    const xa = dir < 0 ? XR : XL
    const ya = TOP - i * DROP
    const z = zf(i)
    for (let s = 0; s < STEPS; s++) {
      const x = xa + dir * (s + 0.5) * run
      k.box(run + 0.02, 0.05, Wd, wood, x, ya - (s + 1) * rise, z, { parent: g, cast: false })
    }
    // тетивы
    const len = Math.hypot(XR - XL, DROP)
    for (const sz of [-1, 1]) {
      const st = k.box(len + 0.2, 0.22, 0.07, dark, (XL + XR) / 2, ya - DROP / 2 - 0.16, z + sz * (Wd / 2 + 0.03), { parent: g })
      st.rotation.z = -dir * Math.atan2(DROP, XR - XL)
    }
    rail(xa, xa + dir * (XR - XL), ya, ya - DROP, z + Wd / 2 + 0.06)
    rail(xa, xa + dir * (XR - XL), ya, ya - DROP, z - Wd / 2 - 0.06)
    // опоры марша — до откоса
    for (const t of [0.2, 0.55, 0.9]) {
      const x = xa + dir * (XR - XL) * t
      const y = ya - DROP * t - 0.2
      for (const sz of [-1, 1]) {
        const ground = slopeY(x, z + sz * 0.6)
        if (y - ground > 0.1) k.box(0.12, y - ground + 0.3, 0.12, dark, x, ground - 0.3, z + sz * 0.6, { parent: g })
      }
    }
  }
  // площадки на поворотах
  for (let kk = 0; kk <= FL; kk++) {
    const [x, y, zc] = landing(kk)
    const z0 = kk === 0 ? zf(0) - Wd / 2 - 1.2 : zf(Math.max(0, kk - 1)) - Wd / 2
    const z1 = kk === FL ? zf(FL - 1) + Wd / 2 : zf(Math.min(FL - 1, kk)) + Wd / 2
    void zc
    k.box(1.4, 0.08, z1 - z0, wood, x, y - 0.08, (z0 + z1) / 2, { parent: g })
    // перила по наружной кромке
    const xo = kk % 2 === 0 ? x + 0.7 : x - 0.7
    for (const z of [z0, (z0 + z1) / 2, z1]) k.box(0.07, 1.0, 0.07, dark, xo, y, z, { parent: g })
    k.box(0.07, 0.06, z1 - z0, dark, xo, y + 0.95, (z0 + z1) / 2, { parent: g })
    // опоры площадки
    for (const [dx, z] of [
      [-0.6, z0 + 0.1],
      [0.6, z0 + 0.1],
      [-0.6, z1 - 0.1],
      [0.6, z1 - 0.1],
    ] as const) {
      const ground = slopeY(x + dx, z)
      if (y - ground > 0.1) k.box(0.14, y - ground + 0.3, 0.14, dark, x + dx, ground - 0.3, z, { parent: g })
    }
  }
  k.bake(g)
}

function town(k: Kit, W: { litPanes: THREE.Object3D[] }): THREE.Mesh {
  const g = k.group()
  // плато и улица
  k.plane(280, 100, k.mat('#5e5a3e', { rough: 1 }), 15, TOP, Z_EDGE - 50, { rx: -90, parent: g })
  const road = k.tex(roadTex(), [10, 10], { rough: 1 })
  k.plane(200, 9, road, -15, TOP + 0.012, ZS, { rx: -90, parent: g })
  // мостки вдоль дальней стороны
  k.plane(200, 1.4, k.tex(planks('#6a5a44', { dir: 'v', n: 6, worn: 0.9, key: 'vas-walk' }), [1.4, 1.4], { rough: 1 }), -15, TOP + 0.03, Z_NORTH + 1.2, { rx: -90, parent: g })
  k.bake(g)
  // дома дальней стороны (фасадом к реке) — сруб со ставнями
  const lit = ['evening', 'night']
  const houses: { x0: number; w: number; clap?: boolean; color?: string; mezz?: boolean; wins: number[]; shutter?: string }[] = [
    { x0: -64, w: 9, wins: [1.2, 3.9, 6.6], shutter: '#5a6a5a' },
    { x0: -52, w: 9, wins: [1.0, 3.8, 6.6], shutter: '#7a5038' },
    { x0: KONNO.x0, w: KONNO.w, clap: true, color: '#8a8a76', mezz: true, wins: [1.0, 3.4, 8.6, 11.0] },
    { x0: -24, w: 8, wins: [0.8, 4.2, 6.6], shutter: '#4a5a6a' },
    { x0: CLUB.x0, w: CLUB.w, clap: true, color: '#8a7656', wins: [0.8, 3.0, 8.2, 10.4] },
    { x0: 2, w: 8, wins: [1.0, 3.5, 6.0], shutter: '#6a4a3a' },
    { x0: 13, w: 9, wins: [1.2, 3.9, 6.6], shutter: '#5a6a5a' },
    { x0: 25, w: 8, wins: [1.0, 3.5, 6.0], shutter: '#7a6a4a' },
    { x0: 36, w: 9, wins: [1.2, 3.9, 6.6], shutter: '#4a5a6a' },
  ]
  const hg = k.group(0, TOP, 0)
  houses.forEach((h, i) =>
    woodHouse(k, {
      x0: h.x0,
      w: h.w,
      z: Z_NORTH,
      clap: h.clap,
      color: h.color,
      mezz: h.mezz,
      wins: h.wins,
      key: `vas-h${i}`,
      shutter: h.shutter,
      casing: '#d8ccb0',
      lit,
      parent: hg,
      h: 2.9,
      depth: 7,
    }),
  )
  // за домами — сады, церковь и труба картонной фабрики («государственная картонная фабрика с 320 рабочими»)
  const tg = k.group(0, TOP, 0)
  const leaf = k.mat('#3e4a30', { rough: 1, flat: true })
  const leaf2 = k.mat('#4c5838', { rough: 1, flat: true })
  const bark = k.mat('#3a3028', { rough: 1 })
  for (let i = 0; i < 34; i++) {
    const x = -70 + i * 3.6 + k.rnd() * 2
    const z = Z_NORTH - 9 - k.rnd() * 10
    const h = 5 + k.rnd() * 4
    k.cyl(0.14, 0.2, h * 0.55, bark, x, 0, z, { parent: tg })
    k.ball(h * 0.32, i % 2 ? leaf : leaf2, x, h * 0.62, z, { parent: tg, scale: [1.1, 0.9, 1.1], seg: 8 })
    k.ball(h * 0.24, i % 2 ? leaf2 : leaf, x + 0.8, h * 0.74, z + 0.4, { parent: tg, seg: 7 })
  }
  const church = k.mat('#d8d2c4', { rough: 0.8 })
  k.box(6, 7, 6, church, -30, 0, -96, { parent: tg })
  k.box(3.2, 6, 3.2, church, -30, 7, -96, { parent: tg })
  k.cyl(1.4, 1.6, 1.6, church, -30, 13, -96, { parent: tg, seg: 14 })
  k.ball(1.6, k.mat('#4a5a6a', { rough: 0.5, metal: 0.3 }), -30, 15.2, -96, { parent: tg, scale: [1, 1.3, 1] })
  k.box(0.12, 2.2, 0.12, k.mat('#c8a050', { metal: 0.7, rough: 0.4 }), -30, 16.8, -96, { parent: tg })
  k.cyl(1.0, 1.5, 22, k.mat('#7a4a36', { rough: 1 }), 34, 0, -104, { parent: tg, seg: 12 })
  k.box(18, 8, 10, k.mat('#8a6a52', { rough: 1 }), 44, 0, -108, { parent: tg })
  k.bake(tg)
  // ближняя сторона — только по краям (середину занимает бульвар над откосом)
  for (const [x0, w] of [
    [-74, 9],
    [-62, 8],
    [44, 9],
    [56, 8],
  ] as const) {
    const pg = k.group(x0 + w, TOP, ZS + 5.5, { ry: 180 })
    woodHouse(k, { x0: 0, w, z: 0, wins: [1.0, 3.6, w - 2.2], key: `vas-s${x0}`, shutter: '#6a5a44', casing: '#d8ccb0', lit, parent: pg, h: 2.8, depth: 6 })
  }
  // заборы с воротами между домами
  const fenceM = k.mat('#5a4a36', { rough: 1 })
  const fg = k.group(0, TOP, 0)
  const fence = (x0: number, x1: number, z: number) => {
    for (let x = x0; x < x1; x += 0.19) k.box(0.15, 1.9 - ((x * 7) % 0.2), 0.04, fenceM, x + 0.08, 0, z, { parent: fg, cast: false })
    k.box(x1 - x0, 0.08, 0.05, fenceM, (x0 + x1) / 2, 0.5, z - 0.04, { parent: fg })
    k.box(x1 - x0, 0.08, 0.05, fenceM, (x0 + x1) / 2, 1.5, z - 0.04, { parent: fg })
  }
  for (const [a, b] of [
    [-55, -52],
    [-43, -40],
    [-27, -24],
    [-16, -13],
    [-1, 2],
    [10, 13],
    [22, 25],
    [33, 36],
  ] as const)
    fence(a, b, Z_NORTH - 0.6)
  // бульвар над откосом: штакетник вдоль бровки с проходом к лестнице, лавки, фонарь
  const pick = k.mat('#8a7a62', { rough: 1 })
  for (let x = -40; x < 40; x += 0.24) {
    if (x > XR - 0.1 && x < XR + 1.5) continue
    k.box(0.06, 1.0, 0.03, pick, x, 0, Z_EDGE - 0.6, { parent: fg, cast: false })
  }
  k.box(XR - 0.1 + 40, 0.05, 0.05, pick, (XR - 0.1 - 40) / 2, 0.8, Z_EDGE - 0.62, { parent: fg })
  k.box(40 - XR - 1.5, 0.05, 0.05, pick, (40 + XR + 1.5) / 2, 0.8, Z_EDGE - 0.62, { parent: fg })
  for (const x of [-18, -4, 8]) {
    k.box(1.6, 0.05, 0.4, fenceM, x, 0.45, Z_EDGE - 1.6, { parent: fg })
    for (const dx of [-0.65, 0.65]) k.box(0.06, 0.45, 0.35, fenceM, x + dx, 0, Z_EDGE - 1.6, { parent: fg })
  }
  k.bake(fg)
  // двери с крыльцом и вывески над ними: клуб и управление
  const doorM = k.mat('#4a3826', { rough: 0.8 })
  const stepM = k.mat('#6a5a44', { rough: 1 })
  for (const [x, key, lines, w, h] of [
    [CLUB.x0 + 6, 'club', ['КЛУБ «КАРТОНАЖНИК»'], 3.6, 0.5],
    [KONNO.x0 + 6.5, 'konno', ['УПРАВЛЕНИЕ КОННОЗАВОДСТВОМ'], 4.0, 0.5],
  ] as const) {
    k.box(1.3, 2.3, 0.06, doorM, x, TOP + 0.45, Z_NORTH + 0.03, {})
    k.box(1.5, 0.12, 0.1, k.mat('#d8ccb0', { rough: 0.9 }), x, TOP + 2.75, Z_NORTH + 0.05, {})
    k.box(1.8, 0.22, 0.9, stepM, x, TOP, Z_NORTH + 0.45, {})
    k.box(1.8, 0.22, 0.5, stepM, x, TOP + 0.22, Z_NORTH + 0.25, {})
    const tex = signTexV(key, [...lines], 1024, 140)
    k.plane(w, h, k.mat('#ffffff', { map: tex, rough: 0.8 }), x, TOP + 3.05, Z_NORTH + 0.13, {})
  }
  // рукописные афиши на стенах и заборах
  const af = k.mat('#ffffff', { map: afishaTex(), rough: 0.85 })
  const spots: [number, number, number][] = [
    [-49.4, 1.75, Z_NORTH + 0.05],
    [-25.6, 1.25, Z_NORTH - 0.55],
    [CLUB.x0 + 2.35, 1.85, Z_NORTH + 0.05],
    [-0.2, 1.2, Z_NORTH - 0.55],
    [4.7, 1.8, Z_NORTH + 0.05],
    [11.3, 1.25, Z_NORTH - 0.55],
    [16.0, 1.8, Z_NORTH + 0.05],
    [34.4, 1.25, Z_NORTH - 0.55],
  ]
  for (const [x, y, z] of spots) k.plane(0.62, 0.9, af, x, TOP + y, z + 0.045, { rz: (x * 13) % 4 - 2 })
  const posterPaste = k.plane(0.62, 0.9, af, PASTE[0] - 0.05, TOP + 1.75, Z_NORTH + 0.045, { rz: 1.5 })
  void W
  return posterPaste
}

function shore(k: Kit, W: { litPanes: THREE.Object3D[] }): Omit<World, 'posterPaste' | 'litPanes'> {
  // песок и галька — от подошвы откоса к воде
  const sand = k.tex(sandTex(), [6, 6], { rough: 1 })
  const geo = new THREE.PlaneGeometry(210, 10, 42, 4)
  geo.rotateX(-Math.PI / 2)
  geo.translate(15, 0, (Z_TOE - 1.2) / 2)
  const pos = geo.attributes.position as THREE.BufferAttribute
  for (let i = 0; i < pos.count; i++) {
    const z = pos.getZ(i)
    pos.setY(i, Math.max(-0.05, 0.12 * clamp01((-1.0 - z) / 4)) + Math.sin(pos.getX(i) * 0.7) * 0.02)
  }
  geo.computeVertexNormals()
  const beach = new THREE.Mesh(geo, sand)
  beach.receiveShadow = true
  k.root.add(beach)
  const rv = river(k, -140, 160, -1.6, 260, { moonX: -20, color: '#b8c4c8' })
  // амбар — бревенчатый, двускатная крыша, ворота
  const bg = k.group(BARN.x, 0.25, BARN.z)
  const logM = k.tex(planks('#6a5038', { dir: 'h', n: 10, worn: 0.9, key: 'vas-barn' }), [2.6, 2.6], { rough: 1 })
  k.box(BARN.w, 3.2, BARN.d, logM, 0, 0, 0, { parent: bg })
  for (const sx of [-1, 1]) for (let y = 0.15; y < 3.1; y += 0.32) k.cyl(0.14, 0.14, 0.3, k.mat('#5a4430', { rough: 1 }), sx * (BARN.w / 2 + 0.05), y, BARN.d / 2 - 0.05, { parent: bg, rx: 90, seg: 8 })
  const roofM = k.texN(roofTin('#5a5650'), 3, 2, { rough: 0.8, metal: 0.2 })
  for (const sz of [-1, 1]) {
    const r = k.box(BARN.w + 0.8, 0.1, BARN.d / 2 + 0.6, roofM, 0, 3.2, sz * (BARN.d / 4 + 0.15), { parent: bg })
    r.rotation.x = sz * 28 * D2R
  }
  k.box(2.4, 2.4, 0.08, k.mat('#4a3826', { rough: 0.8 }), -1.0, 0, BARN.d / 2 + 0.04, { parent: bg })
  k.box(0.08, 0.08, 2.4, k.mat('#2a2018'), -1.0, 1.2, BARN.d / 2 + 0.1, { parent: bg, rz: 90, ry: 90 })
  k.bake(bg)
  // перевёрнутые лодки на песке и лодочка у воды
  const hullM = k.mat('#3a3028', { rough: 0.9 })
  for (const [x, z, r] of [
    [4.2, -3.8, 12],
    [13.0, -4.6, -20],
  ] as const) k.ball(1.0, hullM, x, 0.25, z, { scale: [2.0, 0.45, 0.6], ry: r })
  const boat = rowboat(k, { x: BOAT[0], z: BOAT[1], ry: 170 })
  // пристань-дебаркадер: понтон, домик, лавки, сходни, фонарь
  const P = PIER
  const pg = k.group(0, 0, 0)
  k.box(P.x1 - P.x0, 1.1, P.z1 - P.z0, k.mat('#2a2622', { rough: 0.7 }), (P.x0 + P.x1) / 2, -0.4, (P.z0 + P.z1) / 2, { parent: pg })
  k.box(P.x1 - P.x0 + 0.2, 0.08, P.z1 - P.z0 + 0.2, k.mat('#8a7458', { rough: 0.9 }), (P.x0 + P.x1) / 2, 0.7, (P.z0 + P.z1) / 2, { parent: pg })
  const houseM = k.mat('#e2dccb', { rough: 0.8 })
  k.box(9, 2.6, 3.0, houseM, 38, 0.78, (P.z0 + P.z1) / 2 + 0.6, { parent: pg })
  const roofP = k.mat('#4e5a5a', { rough: 0.7, metal: 0.2 })
  for (const sz of [-1, 1]) {
    const r = k.box(9.6, 0.08, 2.0, roofP, 38, 3.4, (P.z0 + P.z1) / 2 + 0.6 + sz * 0.85, { parent: pg })
    r.rotation.x = sz * 20 * D2R
  }
  // окна и вывеска «ВАСЮКИ» — к реке (к пароходам) и к берегу
  const zr = (P.z0 + P.z1) / 2 + 0.6 + 1.5
  const zs = (P.z0 + P.z1) / 2 + 0.6 - 1.5
  for (const [z, ry] of [
    [zr + 0.012, 0],
    [zs - 0.012, 180],
  ] as const) {
    k.plane(4.0, 0.7, k.mat('#ffffff', { map: pierTex(), rough: 0.8 }), 38, 3.0, z + (ry ? -0.01 : 0.01), { parent: pg, ry })
    for (let i = 0; i < 4; i++) {
      const x = 34.6 + i * 2.2
      k.plane(0.9, 1.0, k.mat('#2a3038', { rough: 0.2, metal: 0.3 }), x, 2.1, z, { parent: pg, ry })
      const pane = k.litPane(0.9, 1.0, x, 2.1, z + (ry ? -0.006 : 0.006), ['evening', 'night', 'midnight'], { ry })
      W.litPanes.push(pane)
    }
  }
  // поручни
  const railM = k.mat('#dcd6c6', { rough: 0.7 })
  for (let x = P.x0; x <= P.x1; x += 1.5) k.box(0.05, 1.0, 0.05, railM, x, 0.78, P.z0 - 0.05, { parent: pg })
  k.box(P.x1 - P.x0, 0.05, 0.05, railM, (P.x0 + P.x1) / 2, 1.75, P.z0 - 0.05, { parent: pg })
  // пристанские лавки
  for (const [x, z] of P.benches) {
    k.box(1.8, 0.05, 0.42, k.mat('#6a5640', { rough: 0.8 }), x, 1.22, z, { parent: pg })
    for (const dx of [-0.75, 0.75]) k.box(0.06, 0.44, 0.38, k.mat('#3a2e22'), x + dx, 0.78, z, { parent: pg })
  }
  // сходни
  const gang = k.box(1.4, 0.08, 4.6, k.mat('#7a6448', { rough: 0.9 }), P.gang, 0.3, 1.0, { parent: pg })
  gang.rotation.x = -6 * D2R
  for (const sx of [-0.7, 0.7]) k.box(0.05, 0.9, 4.6, railM, P.gang + sx, 0.4, 1.0, { parent: pg, cast: false })
  // кнехты и сваи
  for (const x of [P.x0 + 0.5, P.x1 - 0.5]) k.cyl(0.12, 0.12, 0.5, k.mat('#1a1816', { metal: 0.6 }), x, 0.78, P.z1 - 0.3, { parent: pg })
  k.bake(pg)
  const lantern = lanternPost(k, P.x0 + 1.8, 0.78, P.z0 + 0.5, 3.0)
  const steam = steamer(k, 'КАРЛ ЛИБКНЕХТ', { x: 36, z: 14.6, ry: 180 })
  return { river: rv, steam, lantern, boat }
}

// ───────────── люди ─────────────

const STAND: Pose = { sit: false, legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], bow: 0, lean: 0, twist: 0, armL: ARMS.down, armR: ARMS.down, head: [0, 0, 0] }
const RUN: Pose = { ...STAND, bow: 14, armL: [40, 12, 70, 0], armR: [-20, 12, 70, 0] }

/** Путь по лестнице от площадки a до площадки b (точки по маршам и площадкам). */
function stairPath(a: number, b: number): V3[] {
  const out: V3[] = []
  for (let kk = a; kk <= b; kk++) {
    const [x, y] = landing(kk)
    const zIn = kk === 0 ? zf(0) : zf(Math.min(FL - 1, kk - 1))
    const zOut = zf(Math.min(FL - 1, kk))
    if (kk === a) out.push([x, y, zOut])
    else {
      out.push([x, y, zIn])
      if (kk < FL) out.push([x, y, zOut])
    }
    if (kk < b) {
      const i = kk
      const dir = i % 2 === 0 ? -1 : 1
      const xa = dir < 0 ? XR : XL
      // по ступеням — с перебором высоты (кукла «стучит» по лестнице)
      for (let s = 1; s <= 4; s++) out.push([xa + dir * (XR - XL) * (s / 4), y - DROP * (s / 4), zOut])
    }
  }
  return out
}

function people(k: Kit, W: World, views: Record<string, View3D>): void {
  const ostap = doll(k, OSTAP_DANDY, CLUB.x0 + 5, Z_NORTH + 1.4, { ...STAND })
  const ipp = doll(k, IPPOLIT_REGROWN, PASTE[0], PASTE[1] + 0.5, { ...STAND, turn: 180 })
  ostap.root.position.y = TOP
  ipp.root.position.y = TOP
  const odno = doll(k, ODNOGLAZY, 0, 0, { ...RUN })
  const eye = oneEye(k, odno)
  eye.shine(0.5)
  const packLooks = [V_STARIK, V_KONTORSHCHIK, V_TOLSTYAK, V_UCHITEL, V_KOMSOMOLETS, V_SCHETOVOD]
  const pack = [odno, ...packLooks.map((l) => doll(k, l, 0, 0, { ...RUN }))]
  const scouts = [V_PAREN, V_LODOCHNIK].map((l) => doll(k, l, 0, 0, { ...STAND }))
  k.talker('ostap', ostap)
  k.talker('ipp', ipp)
  k.talker('odnoglazy', odno)
  for (const d of pack.slice(1)) k.talker('vasyuk', d)
  for (const d of scouts) k.talker('vasyuk', d)
  // краска на сапогах Ипполита Матвеевича: «испачканных красками сапогах»
  const s = IPPOLIT_REGROWN.h / 1.75
  for (const [c, a] of [
    ['#b8281c', 0.3],
    ['#e8c040', 1.9],
    ['#3a6ab0', 3.6],
    ['#2a6a3a', 5.0],
  ] as const)
    k.ball(0.018 * s, k.mat(c, { rough: 0.6 }), Math.cos(a) * 0.12 * s, 0.06 * s, Math.sin(a) * 0.1 * s + 0.02, { parent: ipp.root, scale: [1.3, 0.5, 1], cast: false })
  // пачка афиш и кисть с клейстером
  const sheaf = k.group(0, -0.08, 0.06, { parent: ipp.armL.c, rx: -70 })
  k.box(0.3, 0.03, 0.42, k.mat('#e8e0c8', { rough: 0.9 }), 0, 0, 0, { parent: sheaf, cast: false })
  const brush = k.group(0, -0.05, 0.04, { parent: ipp.armR.c })
  k.cyl(0.012, 0.012, 0.22, k.mat('#6a4a2a'), 0, 0, 0, { parent: brush, rx: 70, cast: false })
  k.box(0.08, 0.06, 0.03, k.mat('#d8d0b8'), 0, -0.02, 0.1, { parent: brush, cast: false })
  // ходоки
  const wOstap = new Walker(ostap)
  const wPack = pack.map((d) => new Walker(d))
  const wScouts = scouts.map((d) => new Walker(d))
  let os = '?'
  let ch = '?'
  let sc = '?'
  let ip = '?'
  let clock = 0
  let scT = 0

  const streetRun: V3[] = [
    [CLUB.x0 + 6, TOP, Z_NORTH + 1.2],
    [CLUB.x0 + 6.5, TOP, ZS + 0.6],
    [XR + 0.7, TOP, ZS + 0.6],
    [XR + 0.7, TOP, Z_EDGE - 1.2],
    [XR + 0.7, TOP, Z_EDGE + 0.4],
  ]
  const down5 = [...streetRun.slice(-2), ...stairPath(0, 5)]
  const setOstap = (v: string) => {
    if (v === os) return
    os = v
    ostap.root.visible = v !== ''
    seatLegs(ostap, 0)
    ostap.root.rotation.z = 0
    const go = (path: V3[], speed: number, o: { hop?: number; roll?: number } = {}) => {
      wOstap.start(path, speed, 0, o)
      ostap.set({ ...RUN })
    }
    switch (v) {
      case 'club':
        wOstap.active = false
        ostap.place(CLUB.x0 + 5.2, Z_NORTH + 1.25, 20).set({ ...STAND, armR: [30, -10, 40, 0] })
        ostap.root.position.y = TOP
        break
      case 'konno':
        ostap.set({ ...STAND })
        wOstap.start(
          [
            [CLUB.x0 + 5.2, TOP, Z_NORTH + 1.25],
            [CLUB.x0 + 2, TOP, Z_NORTH + 1.7],
            [KONNO.x0 + 7, TOP, Z_NORTH + 1.5],
            [KONNO.x0 + 6.5, TOP + 0.22, Z_NORTH + 0.5],
          ],
          1.3,
          0,
          { hop: 0.02, roll: 0.04 },
        )
        break
      case 'run':
        go(streetRun, 4.2, { hop: 0.06, roll: 0.1 })
        break
      case 'stairs':
        go(down5, 3.8, { hop: 0.08, roll: 0.12 })
        break
      case 'look':
        wOstap.start(down5, 1)
        wOstap.finish()
        ostap.set({ ...STAND, head: [0, -28, 0], twist: -30 })
        ostap.v.turn = 180
        break
      case 'leap':
        go(stairPath(5, 6), 6.5, { hop: 0.22, roll: 0.15 })
        ostap.set({ ...RUN, armL: [120, 30, 30, 0], armR: [120, 30, 30, 0] })
        break
      case 'down':
        go(stairPath(6, FL), 5.0, { hop: 0.09, roll: 0.12 })
        break
      case 'shore': {
        const [x, y, z] = landing(FL)
        go(
          [
            [x, y, z],
            [x - 1.6, 0.25, Z_TOE + 1.4],
            [BARN.x + BARN.w / 2 + 1.0, 0.2, -3.8],
            [BARN.x - 2, 0.15, -3.0],
            [BOAT[0] + 1.6, 0.1, BOAT[1] - 1.6],
          ],
          3.6,
          { hop: 0.07, roll: 0.1 },
        )
        break
      }
      default:
        wOstap.active = false
    }
  }

  const setChase = (v: string) => {
    if (v === ch) return
    ch = v
    pack.forEach((d, i) => {
      d.root.visible = v !== ''
      const lag = 1.2 + i * 0.55
      const w = wPack[i]
      const dx = ((i % 3) - 1) * 0.5
      if (v === 'street') {
        w.start(
          streetRun.map(([x, y, z], j) => [x + (j > 1 ? -lag * 2 : 0) + (j > 1 ? 0 : dx), y, z + (j > 1 ? dx : 0)] as V3),
          4.0,
          lag,
          { hop: 0.07, roll: 0.12 },
        )
      } else if (v === 'stairs') {
        // «Сверху катилась собачьей стаей тесная группа»: стая — на верхних маршах
        w.start(stairPath(0, 3).map(([x, y, z]) => [x, y, z + dx * 0.4] as V3), 3.0, i * 0.35, { hop: 0.14, roll: 0.2 })
      } else if (v === 'down') {
        w.start(stairPath(3, 12).map(([x, y, z]) => [x, y, z + dx * 0.4] as V3), 4.2, i * 0.4, { hop: 0.18, roll: 0.25 })
      } else w.active = false
      d.set({ ...RUN })
    })
  }

  const setScouts = (v: string) => {
    if (v === sc) return
    sc = v
    scT = clock
    scouts.forEach((d, i) => {
      d.root.visible = v !== ''
      d.root.rotation.set(0, 0, 0)
      const [x, y, z] = landing(6)
      if (v === 'wait') {
        d.root.position.set(x + (i ? 0.3 : -0.3), y, z + (i ? 0.5 : -0.4))
        d.v.turn = -90 + (i ? 20 : -20)
        d.set({ ...STAND, bow: 10, armL: [50, 20, 60, 0], armR: [50, 20, 60, 0] })
      }
      wScouts[i].active = false
    })
  }

  const setIpp = (v: string) => {
    if (v === ip) return
    ip = v
    ipp.root.visible = v !== ''
    seatLegs(ipp, 0)
    if (v === 'paste') {
      ipp.root.position.y = TOP
      ipp.place(PASTE[0], PASTE[1] + 0.55, 180).set({ ...STAND, armR: [150, -6, 30, 0], armL: [70, -20, 60, -20], head: [0, -12, 0] })
    } else if (v === 'boat') {
      // в лодочке, на кормовой банке
      const b = W.boat.root
      b.updateMatrixWorld(true)
      const p = new THREE.Vector3(...W.boat.stern).applyMatrix4(b.matrixWorld)
      ipp.root.position.set(p.x, p.y - 0.3, p.z)
      ipp.v.turn = -100
      ipp.set({ sit: true, seat: 0.3, armL: ARMS.lap, armR: ARMS.lap, head: [0, 8, 0] })
      seatLegs(ipp, 60)
    }
  }

  k.flagHooks.push((f: Flags) => {
    setIpp(f.ipp ?? '')
    setOstap(f.ostap ?? '')
    setChase(f.chase ?? '')
    setScouts(f.scouts ?? '')
    W.steam.root.visible = f.steamer === 'libknecht'
    const dark = f.town === 'dark'
    for (const p of W.litPanes) p.userData.off = dark
  })

  // кадры
  const hp = new THREE.Vector3()
  const frame = (d: Doll, id: string, o: { w?: number; h?: number; yaw?: number } = {}) => {
    if (!d.root.visible) return
    d.head.getWorldPosition(hp)
    const v = views[id]
    v.at = [hp.x, hp.y - 0.35, hp.z]
    v.w = o.w ?? 3.2
    v.h = o.h ?? 2.8
    v.yaw = o.yaw ?? 0
    v.pitch = 8
  }

  k.anim((t, dt) => {
    clock = t
    wOstap.update(dt)
    for (const w of wPack) w.update(dt)
    // Ипполит Матвеевич мажет клейстером и прихлопывает афишу
    if (ip === 'paste') {
      ipp.v.armR0 = 140 + Math.sin(t * 3) * 20
      ipp.v.armR1 = -6 + Math.sin(t * 1.5) * 14
    }
    // бегущий машет руками
    const running = (d: Doll, on: boolean, ph = 0) => {
      if (!on) return
      d.v.armL0 = 40 + Math.sin(t * 10 + ph) * 40
      d.v.armR0 = 40 - Math.sin(t * 10 + ph) * 40
      d.v.bow = 14
    }
    running(ostap, wOstap.active && os !== 'konno')
    if (os === 'konno' && wOstap.active) {
      ostap.v.armL0 = Math.sin(t * 6) * 18
      ostap.v.armR0 = -Math.sin(t * 6) * 18
    }
    pack.forEach((d, i) => {
      running(d, wPack[i].active, i)
      if (!wPack[i].active && d.root.visible) {
        // добежали: потрясают кулаками
        d.v.armR0 = 130 + Math.sin(t * 7 + i) * 30
        if (Math.sin(t * 2 + i * 1.7) > 0.4) d.say(0.3)
      }
    })
    // пластуны: ждут, потом переваливаются за перила и катятся по склону в темноту
    if (sc === 'fall') {
      const q = t - scT
      scouts.forEach((d, i) => {
        const [x, y, z] = landing(6)
        const ox = x + 0.9 + i * 0.6
        const oz = z + (i ? 0.4 : -0.4)
        if (q < 0.6) {
          // переваливаются через перила
          const e = q / 0.6
          d.root.position.set(x + (i ? 0.3 : -0.3) + e * 1.0, y + Math.sin(e * Math.PI) * 0.6, oz)
          d.root.rotation.z = -e * 1.6
        } else {
          const u = q - 0.6
          const zz = oz + u * 2.6 + i * 0.4
          const xx = ox + u * (0.6 + i * 0.3)
          d.root.position.set(xx, slopeY(xx, zz) + 0.15, zz)
          d.root.rotation.z = -1.6 - u * 6
          d.root.rotation.x = u * 3
          d.root.visible = u < 6
        }
      })
    } else if (sc === 'wait')
      scouts.forEach((d, i) => {
        d.v.headY = Math.sin(t * 0.8 + i) * 20
        d.v.armR0 = 50 + Math.sin(t * 2 + i) * 10
      })
    // река: бежит рябь; лодочка покачивается
    W.river.tex.offset.x = -t * 0.02
    W.boat.root.rotation.z = Math.sin(t * 0.9) * 0.02
    W.boat.root.position.y = Math.sin(t * 1.1) * 0.02
    shipOars(W.boat)
    // фонарь мигает
    W.lantern.flame.scale.setScalar(1.2 + Math.sin(t * 9) * 0.06)
    // кадры говорящих
    frame(ostap, 'ostap', os === 'club' ? { yaw: 10 } : wOstap.active ? { w: 5, h: 4.2, yaw: 18 } : {})
    frame(ostap, 'run', { w: 6.5, h: 5.2, yaw: os === 'run' ? 50 : 15 })
    frame(ipp, 'ipp', ip === 'paste' ? { w: 3.4, h: 3.0, yaw: 22 } : { w: 3.0, h: 2.4, yaw: -20 })
    frame(odno, 'odnoglazy', { w: 4.6, h: 3.8, yaw: ch === 'street' ? 50 : 10 })
    const lead = pack[1].root.visible ? pack[1] : scouts[0]
    frame(lead, 'vasyuk', { w: 6.5, h: 5.0, yaw: ch === 'street' ? 50 : 10 })
    frame(pack[0], 'chase', { w: 9, h: 7, yaw: ch === 'street' ? 55 : 8 })
    void dt
  })
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  // июньское утро: солнце над рекой слева, длинные тени
  morning: {
    sky: ['#8ca4b8', '#c8d0cc', '#efe4c8'],
    sun: { dir: [-0.55, 0.5, 0.65], color: '#ffe8c4', power: 3.0 },
    hemi: { sky: '#e4e2d6', ground: '#6a5a40', power: 1.3 },
    fog: { color: '#e2dac4', density: 0.0035 },
    exposure: 1.12,
    sat: 0.4,
    clouds: { color: '#ffffff', opacity: 0.45 },
    ink: '#1e160e',
    paper: '#f0e2c4',
    vignette: 0.45,
  },
  day: {
    sky: ['#8aa6c0', '#ccd6d6', '#ece6d2'],
    sun: { dir: [0.3, 0.8, 0.5], color: '#fff2dc', power: 3.2 },
    hemi: { sky: '#e8e6dc', ground: '#6a5a40', power: 1.35 },
    fog: { color: '#e6e0cc', density: 0.003 },
    exposure: 1.1,
    sat: 0.42,
    clouds: { color: '#ffffff', opacity: 0.5 },
    vignette: 0.4,
  },
  evening: {
    sky: ['#3a4660', '#a8907a', '#e8b880'],
    sun: { dir: [0.8, 0.25, -0.4], color: '#ffb070', power: 2.2 },
    hemi: { sky: '#b8a090', ground: '#4a3a2c', power: 1.0 },
    fog: { color: '#c8a888', density: 0.004 },
    exposure: 1.2,
    sat: 0.46,
    lit: true,
    vignette: 0.5,
  },
  // «Был лунный вечер. Остап несся по серебряной улице»
  night: {
    sky: ['#060a14', '#122036', '#30425e'],
    sun: { dir: [-0.5, 0.62, 0.45], color: '#c4d2ec', power: 2.3 },
    hemi: { sky: '#7a8aa8', ground: '#22242c', power: 1.0 },
    fog: { color: '#141e30', density: 0.0038 },
    exposure: 1.75,
    sat: 0.34,
    disc: { pos: [-200, 62, -150], r: 6, color: '#f4f4e8', glow: 0.6 },
    stars: 0.8,
    lit: true,
    ink: '#05070c',
    paper: '#d8e0e8',
    vignette: 0.62,
  },
  // «мрак уездной полночи» (гл. XXXIII)
  midnight: {
    sky: ['#020306', '#060a12', '#101824'],
    sun: { dir: [-0.3, 0.6, 0.4], color: '#8090b0', power: 0.9 },
    hemi: { sky: '#4a5670', ground: '#0e0e12', power: 0.6 },
    fog: { color: '#05070c', density: 0.005 },
    exposure: 1.6,
    sat: 0.3,
    stars: 1,
    lit: true,
    ink: '#040508',
    paper: '#c8d0d8',
    vignette: 0.7,
  },
}

// ───────────── виды ─────────────

const L5 = landing(5)
const L6 = landing(6)
const L16 = landing(FL)
const views: Record<string, View3D> = {
  wide: { at: [-14, TOP + 3.2, ZS - 2], w: 28, h: 15, pitch: 14 },
  street: { at: [-12, TOP + 2.2, ZS - 3], w: 18, h: 10, pitch: 10 },
  paste: { at: [PASTE[0], TOP + 1.5, PASTE[1] + 0.3], w: 3.6, h: 3.2, yaw: 20, pitch: 4 },
  poster: { at: [-49.4, TOP + 1.75, Z_NORTH + 0.1], w: 1.25, h: 1.15, pitch: 0 },
  club: { at: [CLUB.x0 + CLUB.w / 2, TOP + 2.8, Z_NORTH], w: 14, h: 9, pitch: 6 },
  konno: { at: [KONNO.x0 + KONNO.w / 2, TOP + 3.4, Z_NORTH], w: 15, h: 10, pitch: 6 },
  houses: { at: [-24, TOP + 2.2, Z_NORTH], w: 10, h: 7, yaw: -14, pitch: 4 },
  shutters: { at: [-19.35, TOP + 1.85, Z_NORTH], w: 2.6, h: 2.2, yaw: -10, pitch: 2 },
  moon: { at: [2, TOP + 3.5, ZS], w: 26, h: 16, yaw: 70, pitch: 6 },
  stairtop: { at: [XR - 2, TOP - 1.5, Z_EDGE + 2.5], w: 12, h: 10, yaw: -14, pitch: 22 },
  stairs: { at: [(XL + XR) / 2, TOP / 2 + 1, -28], w: 34, h: 46, pitch: 3 },
  landing6: { at: [L6[0] - 1.6, L6[1] + 0.8, L6[2] - 1], w: 9, h: 7.5, yaw: 22, pitch: 12 },
  up: { at: [XR - 2.5, TOP - 6, zf(1)], w: 13, h: 11, yaw: 10, pitch: -8 },
  tumble: { at: [L6[0] + 3, L6[1] - 4, L6[2] + 4], w: 12, h: 10, yaw: 20, pitch: 14 },
  pack: { at: [(XL + XR) / 2, L5[1] + 4, zf(3)], w: 14, h: 12, yaw: 6, pitch: 6 },
  shore: { at: [10, 2.2, -5], w: 22, h: 14, pitch: 8 },
  barn: { at: [BARN.x - 1, 2.0, BARN.z], w: 12, h: 8, yaw: -14, pitch: 6 },
  boat: { at: [BOAT[0], 0.9, BOAT[1]], w: 4.6, h: 3.6, yaw: -10, pitch: 10 },
  pier: { at: [(PIER.x0 + PIER.x1) / 2, 2.6, PIER.z0], w: 20, h: 12, yaw: -6, pitch: 8 },
  bench: { at: [PIER.benches[0][0], 1.6, PIER.benches[0][1]], w: 4, h: 3, yaw: -8, pitch: 8 },
  lantern: { at: [PIER.x0 + 2.2, 2.6, PIER.z0 + 0.5], w: 3.2, h: 3.6, yaw: -20, pitch: 4 },
  bank: { at: [16, 20, -26], w: 34, h: 46, pitch: -6 },
  steamer: { at: [36, 5, 14], w: 40, h: 22, yaw: -12, pitch: 8 },
  // живые: говорящие и бегущие
  ostap: { at: [CLUB.x0 + 4.4, TOP + 1.2, Z_NORTH + 1.3], w: 3.2, h: 2.8, pitch: 8 },
  run: { at: [CLUB.x0 + 6, TOP + 1.2, Z_NORTH + 1.2], w: 6.5, h: 5.2, pitch: 8 },
  ipp: { at: [PASTE[0], TOP + 1.2, PASTE[1] + 0.5], w: 3.4, h: 3.0, yaw: 22, pitch: 8 },
  odnoglazy: { at: [CLUB.x0 + 6, TOP + 1.2, ZS], w: 4.6, h: 3.8, pitch: 8 },
  vasyuk: { at: [CLUB.x0 + 6, TOP + 1.2, ZS], w: 6.5, h: 5.0, pitch: 8 },
  chase: { at: [CLUB.x0 + 6, TOP + 1.2, ZS], w: 9, h: 7, pitch: 8 },
}
void L16

export const vasyuki3d: Scene3D = {
  id: 'vasyuki',
  title: 'Васюки',
  fov: 30,
  shadow: { center: [0, TOP, ZS], size: 30 },
  cast: [OSTAP_DANDY, IPPOLIT_REGROWN, ODNOGLAZY, V_STARIK, V_KONTORSHCHIK, V_TOLSTYAK, V_UCHITEL, V_KOMSOMOLETS, V_SCHETOVOD, V_PAREN, V_LODOCHNIK],
  defaultTime: 'morning',
  times,
  liveViews: true,
  build(k) {
    const litPanes: THREE.Object3D[] = []
    slope(k)
    stairs(k)
    const posterPaste = town(k, { litPanes })
    // окна домов (их зажигает woodHouse) — чтобы гасить по флагу town = dark
    k.root.traverse((o) => {
      if (o instanceof THREE.Mesh && o.material instanceof THREE.MeshBasicMaterial && o.material.color.getHexString() === 'f2c261') litPanes.push(o)
    })
    const sh = shore(k, { litPanes })
    const W: World = { ...sh, posterPaste, litPanes }
    people(k, W, vasyuki3d.views)
    // ночью: лунная дорожка, фонарь пристани; окна гаснут по флагу town = dark
    k.timed.push((time) => {
      const night = time === 'night' || time === 'midnight'
      W.river.path.visible = night
      W.lantern.light.intensity = night || time === 'evening' ? 6 : 0
      W.lantern.flame.visible = night || time === 'evening'
      W.steam.lights.visible = time !== 'morning' && time !== 'day'
    })
    k.anim(() => {
      for (const p of litPanes) if (p.userData.off) p.visible = false
    })
    // тени — вслед за камерой: декорация длинная (улица наверху, лестница, берег внизу)
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDisc('#ffe0a0', 'vas-glow'), transparent: true, opacity: 0.35, depthWrite: false, blending: THREE.AdditiveBlending }))
    glow.scale.setScalar(1.6)
    glow.position.set(PIER.x0 + 2.2, 3.4, PIER.z0 + 0.5)
    k.root.add(glow)
    k.timed.push((time) => (glow.visible = time === 'night' || time === 'midnight' || time === 'evening'))
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(vasyuki3d.hotspots)) k.ball(0.06, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
  },
  views,
  hotspots: {
    poster: [-49.4, TOP + 1.8, Z_NORTH + 0.1],
    shutters: [-19.0, TOP + 1.9, Z_NORTH + 0.1],
    stairs: [XR - 3, TOP - 5, zf(1)],
  },
}
