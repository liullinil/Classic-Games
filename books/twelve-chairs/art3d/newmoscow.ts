// Видение «Нью-Москвы» и междупланетного шахматного конгресса — объёмная диорама-видение (глава XXXIV).
// Не место действия, а «Ослепительные перспективы», развернувшиеся перед васюкинскими любителями: «Пределы комнаты
// расширились. Гнилые стены коннозаводского гнезда рухнули, и вместо них в голубое небо ушел стеклянный
// тридцатитрехэтажный дворец шахматной мысли. В каждом его зале, в каждой комнате и даже в проносящихся пулей лифтах
// сидели вдумчивые люди и играли в шахматы на инкрустированных малахитом досках… Мраморные лестницы ниспадали в синюю
// Волгу. На реке стояли океанские пароходы. По фуникулерам подымались в город мордатые иностранцы…»; «Автомобили
// конвейером двигались среди мраморных отелей»; «Из фешенебельной гостиницы «Проходная пешка» вышел чемпион мира…»;
// «Милиционер, одетый в специальную шахматную форму (галифе в клетку и слоны на петлицах)»; «к аэроплану была подана
// мраморная лестница»; «большой изумрудный парашют»; «Экспрессы подкатывали к двенадцати васюкинским вокзалам»; «Уже небо
// запылало от светящихся реклам, когда по улицам города провели белую лошадь»; «Из Васюков полетят сигналы на Марс,
// Юпитер и Нептун. Сообщение с Венерой сделается таким же легким…»; «первый в истории мироздания междупланетный
// шахматный конгресс».
//
// Устройство (зритель с Волги смотрит в −Z): синяя Волга с океанскими пароходами; мраморная набережная; три мраморные
// лестницы ниспадают к воде (средняя — каскадом), по бокам — фуникулёры с вагончиками. Наверху — площадь, мощённая
// чёрным и белым мрамором, как шахматная доска; на её краю, над лестницей, — «островок» прежней шахсекции: кусок
// дощатого пола, стол под суконкой, запыленная книга — и сами васюкинцы с гроссмейстером, которым всё это видится.
// Проспект вдоль площади: автомобили конвейером. Слева — отель «Проходная пешка» с портиком, справа — отель «Красный
// эндшпиль»; в глубине — стеклянный дворец шахматной мысли в тридцать три этажа: стеклянные шахты лифтов с вагончиками,
// внизу — открытая лоджия-зал с играющими за малахитовыми досками; на шпиле — золотой конь и мачта сверхмощной
// радиостанции. Слева вдали — вокзалы и экспрессы, в небе — дирижабли. Вечером загораются рекламы.
//
// Время: day («в голубое небо», по умолчанию) · neon («небо запылало от светящихся реклам») · cosmos (ночь: планеты).
// Флаги:
//   rise  = 1 — дворец вырастает из площади («ушел в голубое небо»)
//   odno  = island (на островке; по умолчанию) | walk (идёт к чемпиону) | greet (беседа на английском) | wave
//           (мановение руки) | hug (Ласкер в его объятиях) | lead (подводит Ласкера) | cheer («Ура!»)
//   capa  = out (вышел из гостиницы, вокруг дамы) | frown (поморщился) | shake (трясёт руку Ласкеру) · militia = salute
//   cars  = stop — «все остановилось» · plane = land (садится) | stair (подана мраморная лестница) · grig = run
//   para  = dot (чёрная точка на горизонте) | fall (изумрудный парашют снижается) | land (сел, подставлена лестница)
//   crowd = cheer — толпа ликует · horse = walk — ведут белую лошадь · nm = 1 — «НЬЮ-МОСКВА» в огнях
//   part  = cosmos — междупланетное: signal = 1 (сигналы на Марс, Юпитер, Нептун) · venus = 1 (ракета на Венеру) ·
//           congress = 1 (конгресс)
// Говорящие: ostap, odnoglazy, vasyuk (на островке), capa, nmtolpa (толпа) — виды живые.
// Предметы: boards (малахитовые доски), lifts, form (шахматная форма милиционера), socks (зелёные носочки), parachute,
//   horse (белая лошадь).

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { beast, type BeastLook } from '../../../src/stage3d/beast'
import { ARMS, doll, type Doll, type Pose } from '../../../src/stage3d/doll'
import type { Flags, Kit, V3 } from '../../../src/stage3d/kit'
import { canvasTex, softDisc, speckle, stains } from '../../../src/stage3d/textures'
import {
  ALEKHIN,
  CAPABLANCA,
  DAMA_PALE,
  DAMA_RED,
  GRIGORIEV,
  KONYUKH,
  LASKER,
  MILITSIONER_SH,
  ODNOGLAZY,
  OSTAP_DANDY,
  V_STARIK,
  V_TOLSTYAK,
  V_UCHITEL,
} from './cast/ch34'
import { ChessSet, chessMats, oneEye, pieceGeo } from './parts/chess'
import { seatLegs } from './parts/luggage'
import { crowdMass, tourer } from './parts/parade'
import { marbleTex } from './parts/shapes'
import { fitText } from './parts/town'

const D2R = Math.PI / 180
const SANS = "'Oswald Variable', 'Oswald', 'Arial Narrow', sans-serif"
const clamp01 = (x: number) => Math.min(1, Math.max(0, x))
const smooth = (x: number) => {
  const t = clamp01(x)
  return t * t * (3 - 2 * t)
}
const turnTo = (fx: number, fz: number, tx: number, tz: number) => Math.atan2(tx - fx, tz - fz) / D2R

// ───────────── размеры ─────────────

/** Площадь над Волгой. */
const YP = 8
const Z_QUAY = 2
const Z_PLAZA = -8
/** Островок шахсекции. */
const ISLAND: V3 = [0, YP, -11]
/** Проспект. */
const Z_AVE = -17
/** Дворец шахматной мысли: 33 этажа. */
const PAL = { x: 0, z: -44, w: 16, d: 16, floor: 2.2, n: 33 }
const PAL_H = PAL.floor * PAL.n
/** Отели. */
const HOTEL_L = { x: -27, z: -30, w: 16, d: 12, h: 26 }
const HOTEL_R = { x: 27, z: -30, w: 16, d: 12, h: 24 }
/** Где выходит Капабланка, где садится аэроплан и где опустится парашют. */
const CAPA: V3 = [-23, YP, -19.6]
const PLANE: V3 = [14, YP, -25]
const PARA: V3 = [-9, YP, -21]

// ───────────── фактуры ─────────────

/** Стеклянная стена дворца: сетка окон, кое-где играющие за досками. */
function glassTex(): THREE.CanvasTexture {
  return canvasTex('nm-glass', 256, 512, (ctx, w, h, rnd) => {
    const g = ctx.createLinearGradient(0, 0, w, h)
    g.addColorStop(0, '#9ab8c8')
    g.addColorStop(0.5, '#6a8a9c')
    g.addColorStop(1, '#a8c4d0')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    const cols = 8
    const rows = 16
    for (let i = 0; i < cols; i++)
      for (let j = 0; j < rows; j++) {
        const x = (i * w) / cols
        const y = (j * h) / rows
        ctx.fillStyle = `rgba(20,40,52,${0.15 + rnd() * 0.25})`
        ctx.fillRect(x + 2, y + 3, w / cols - 4, h / rows - 6)
        if (rnd() < 0.3) {
          // в окне — шахматная доска на столике
          const q = 3
          for (let u = 0; u < 4; u++)
            for (let v = 0; v < 2; v++) {
              ctx.fillStyle = (u + v) % 2 ? 'rgba(30,90,64,0.8)' : 'rgba(230,224,200,0.75)'
              ctx.fillRect(x + w / cols / 2 - 6 + u * q, y + h / rows - 12 + v * q, q, q)
            }
        }
      }
    ctx.fillStyle = '#e8e4d8'
    for (let i = 0; i <= cols; i++) ctx.fillRect((i * w) / cols - 1, 0, 2, h)
    for (let j = 0; j <= rows; j++) ctx.fillRect(0, (j * h) / rows - 1, w, 2)
  })
}

/** Фасад отеля: мрамор, ряды окон с балкончиками. */
function hotelTex(key: string): THREE.CanvasTexture {
  return canvasTex(`nm-hotel-${key}`, 256, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#e8e2d4'
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 6, 0.08, 0.5)
    const cols = 6
    const rows = 10
    for (let i = 0; i < cols; i++)
      for (let j = 1; j < rows; j++) {
        const x = (i + 0.2) * (w / cols)
        const y = j * (h / rows)
        ctx.fillStyle = '#4a5a64'
        ctx.fillRect(x, y, w / cols - 16, h / rows - 18)
        ctx.fillStyle = '#c8c0b0'
        ctx.fillRect(x - 3, y + h / rows - 18, w / cols - 10, 4)
      }
    ctx.strokeStyle = 'rgba(150,140,120,0.4)'
    for (let y = 0; y < h; y += 8) {
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.lineTo(w, y)
      ctx.stroke()
    }
  })
}

/** Мраморная шахматная мостовая: поле 2 м. */
function checkerTex(): THREE.CanvasTexture {
  return canvasTex('nm-checker', 256, 256, (ctx, w, h, rnd) => {
    const q = w / 2
    for (let i = 0; i < 2; i++)
      for (let j = 0; j < 2; j++) {
        ctx.fillStyle = (i + j) % 2 ? '#2a2a2e' : '#ece8de'
        ctx.fillRect(i * q, j * q, q, q)
      }
    for (let i = 0; i < 18; i++) {
      ctx.strokeStyle = `rgba(${rnd() < 0.5 ? '150,150,150' : '60,60,60'},0.25)`
      ctx.lineWidth = 1 + rnd() * 1.5
      ctx.beginPath()
      let x = rnd() * w
      let y = rnd() * h
      ctx.moveTo(x, y)
      for (let k = 0; k < 6; k++) {
        x += (rnd() - 0.5) * 50
        y += (rnd() - 0.5) * 50
        ctx.lineTo(x, y)
      }
      ctx.stroke()
    }
    ctx.strokeStyle = 'rgba(120,110,90,0.5)'
    ctx.strokeRect(0, 0, w, h)
    ctx.strokeRect(q, 0, 0.5, h)
    ctx.strokeRect(0, q, w, 0.5)
  })
}

/** Неоновая вывеска: светящиеся буквы на тёмном. */
function neonTex(key: string, text: string, color: string, w = 1024, h = 160): THREE.CanvasTexture {
  return canvasTex(`nm-neon-${key}`, w, h, (ctx, cw, ch) => {
    ctx.clearRect(0, 0, cw, ch)
    ctx.shadowColor = color
    ctx.shadowBlur = 22
    for (let i = 0; i < 2; i++) fitText(ctx, text, cw / 2, ch / 2 + 2, ch * 0.62, cw - 40, { font: SANS, weight: 700, color, ls: 0.08 })
    ctx.shadowBlur = 0
    fitText(ctx, text, cw / 2, ch / 2 + 2, ch * 0.62, cw - 40, { font: SANS, weight: 700, color: '#fffaf0', ls: 0.08 })
  })
}

function signTexN(key: string, text: string, bg: string, fg: string): THREE.CanvasTexture {
  return canvasTex(`nm-sign-${key}`, 1024, 128, (ctx, w, h, rnd) => {
    ctx.fillStyle = bg
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = '#d8b860'
    ctx.lineWidth = 6
    ctx.strokeRect(8, 8, w - 16, h - 16)
    fitText(ctx, text, w / 2, h / 2 + 2, 70, w - 60, { font: SANS, weight: 700, color: fg, ls: 0.12 })
    speckle(ctx, w, h, rnd, 300, 0.05)
  })
}

/** Клетчатое сукно галифе милиционера. */
function checkTex(): THREE.CanvasTexture {
  return canvasTex('nm-galife', 64, 64, (ctx, w) => {
    const q = w / 4
    for (let i = 0; i < 4; i++)
      for (let j = 0; j < 4; j++) {
        ctx.fillStyle = (i + j) % 2 ? '#1c1c20' : '#eae4d6'
        ctx.fillRect(i * q, j * q, q, q)
      }
  })
}

function planetTex(kind: 'mars' | 'jupiter' | 'neptune' | 'venus'): THREE.CanvasTexture {
  return canvasTex(`nm-planet-${kind}`, 256, 128, (ctx, w, h, rnd) => {
    const base = { mars: '#c0402a', jupiter: '#d8b890', neptune: '#3a6ac0', venus: '#f0e8d0' }[kind]
    ctx.fillStyle = base
    ctx.fillRect(0, 0, w, h)
    if (kind === 'jupiter') {
      for (let y = 0; y < h; y += 6) {
        ctx.fillStyle = `rgba(${rnd() < 0.5 ? '140,90,60' : '240,220,190'},${0.2 + rnd() * 0.4})`
        ctx.fillRect(0, y, w, 3 + rnd() * 6)
      }
      ctx.fillStyle = 'rgba(180,80,50,0.8)'
      ctx.beginPath()
      ctx.ellipse(w * 0.6, h * 0.62, 18, 8, 0, 0, Math.PI * 2)
      ctx.fill()
    } else stains(ctx, w, h, rnd, 30, 0.35, 0.3)
  })
}

// ───────────── город ─────────────

interface City {
  palace: THREE.Group
  lifts: THREE.Group[]
  cars: { g: THREE.Group; lane: number; u: number }[]
  funis: THREE.Group[]
  neon: THREE.Mesh[]
  nm: THREE.Mesh
  dirigibles: THREE.Group[]
  trains: THREE.Group[]
  cosmos: THREE.Group
  signals: THREE.Sprite[]
  rocket: THREE.Group
  congress: THREE.Group
  liners: THREE.Group[]
}

function city(k: Kit): City {
  const marble = k.tex(marbleTex('nm-marble', '#ece6da', '#9a9488', 12, 10), [3, 3], { rough: 0.25 })
  const marbleBox = k.mat('#e6e0d4', { rough: 0.3 })
  const g = k.group()
  // Волга — синяя
  const water = k.plane(900, 500, k.mat('#3a6a9a', { rough: 0.25, metal: 0.1 }), 0, 0, 250 + Z_QUAY, { rx: -90 })
  water.castShadow = false
  // набережная, площадь, проспект
  k.box(200, 0.6, 6, marbleBox, 0, 0, Z_QUAY - 3, { parent: g })
  k.box(200, YP, 60, k.mat('#d8d2c4', { rough: 0.6 }), 0, 0, Z_PLAZA - 30, { parent: g })
  const checker = k.tex(checkerTex(), [4, 4], { rough: 0.3 })
  k.plane(200, 60, checker, 0, YP + 0.01, Z_PLAZA - 30, { rx: -90, parent: g })
  k.plane(200, 6, k.mat('#5a5a5e', { rough: 0.5 }), 0, YP + 0.02, Z_AVE, { rx: -90, parent: g })
  // подпорная стена набережной — мрамор
  k.plane(200, YP - 0.6, marble, 0, YP / 2 + 0.3, Z_PLAZA + 0.01, { parent: g })
  // мраморные лестницы: средняя — каскадом в три марша, две боковые
  const stair = (cx: number, w: number) => {
    const n = 26
    for (let i = 0; i < n; i++) {
      const t = i / n
      const y = YP - (i + 1) * ((YP - 0.6) / n)
      const z = Z_PLAZA + t * (Z_QUAY - Z_PLAZA - 0.5) + 0.2
      k.box(w, YP - y, 0.42, marbleBox, cx, y - 0.01, z + 0.2, { parent: g })
    }
    // балюстрада
    for (const s of [-1, 1]) {
      const len = Math.hypot(Z_QUAY - Z_PLAZA, YP)
      const b = k.box(0.4, 1.0, len, marbleBox, cx + (s * (w + 0.4)) / 2, (YP + 0.6) / 2, (Z_PLAZA + Z_QUAY) / 2, { parent: g })
      b.rotation.x = Math.atan2(YP - 0.6, Z_QUAY - Z_PLAZA)
      for (let i = 0; i < 8; i++) k.cyl(0.14, 0.14, 1.0, marbleBox, cx + (s * (w + 0.4)) / 2, YP - (i / 8) * (YP - 0.6) + 0.2, Z_PLAZA + (i / 8) * (Z_QUAY - Z_PLAZA), { parent: g, seg: 8 })
    }
  }
  stair(0, 12)
  stair(-22, 5)
  stair(22, 5)
  // вазы и фонари на площади
  for (const x of [-9, 9, -30, 30]) {
    k.lathe([[0, 0], [0.5, 0.05], [0.3, 0.4], [0.7, 1.1], [0.5, 1.3]], marbleBox, x, YP, Z_PLAZA - 1, { parent: g })
    k.cyl(0.1, 0.12, 5, k.mat('#2a2a2e', { metal: 0.6, rough: 0.4 }), x, YP, Z_AVE + 3.4, { parent: g })
  }
  k.bake(g)
  // ── дворец шахматной мысли ──
  const palace = k.group(PAL.x, YP, PAL.z)
  const glass = k.texN(glassTex(), 2, PAL.n / 8, { rough: 0.12, metal: 0.45 })
  k.box(PAL.w, PAL_H, PAL.d, glass, 0, 0, 0, { parent: palace })
  // уступы и венец
  k.box(PAL.w * 0.7, 6, PAL.d * 0.7, glass, 0, PAL_H, 0, { parent: palace })
  k.box(PAL.w * 0.4, 6, PAL.d * 0.4, glass, 0, PAL_H + 6, 0, { parent: palace })
  for (let i = 0; i <= PAL.n; i += 4) k.box(PAL.w + 0.3, 0.3, PAL.d + 0.3, k.mat('#ece8dc', { rough: 0.4 }), 0, i * PAL.floor, 0, { parent: palace })
  // золотой конь на шпиле
  const knight = new THREE.Mesh(pieceGeo('n'), k.mat('#d8b050', { metal: 0.85, rough: 0.25 }))
  knight.scale.setScalar(5)
  knight.position.set(0, PAL_H + 12, 0)
  knight.rotation.y = Math.PI / 2
  knight.castShadow = true
  palace.add(knight)
  // мачта радиостанции
  const mast = k.mat('#3a3a40', { metal: 0.6, rough: 0.4 })
  for (const s of [-1, 1]) {
    const r = k.box(0.25, 26, 0.25, mast, s * 1.2, PAL_H + 12, -3, { parent: palace })
    r.rotation.z = -s * 0.05
  }
  for (let i = 0; i < 8; i++) k.box(2.4 - i * 0.25, 0.12, 0.12, mast, 0, PAL_H + 14 + i * 3, -3, { parent: palace })
  // лоджия внизу: пол
  k.box(PAL.w - 1, 0.1, 3.5, k.mat('#ece6da', { rough: 0.3 }), 0, 0.05, PAL.d / 2 + 2.2, { parent: palace })
  for (let i = 0; i < 4; i++) k.box(1.0, 0.76, 0.7, k.mat('#2a4a3a', { rough: 0.3 }), -5.4 + i * 3.6, 0, PAL.d / 2 + 2.2, { parent: palace })
  k.bake(palace)
  // стеклянные шахты лифтов по фасаду; вагончики «проносятся пулей» (отдельно от слитого дворца)
  const moving = k.group(0, 0, 0, { parent: palace })
  const lifts: THREE.Group[] = []
  const shaft = k.mat('#c8dce4', { rough: 0.05, metal: 0.3, transparent: true, opacity: 0.35 })
  for (const x of [-5, 0, 5]) {
    k.box(2.2, PAL_H, 0.3, shaft, x, 0, PAL.d / 2 + 0.6, { parent: moving, cast: false })
    const cab = k.group(x, 0, PAL.d / 2 + 0.8, { parent: moving })
    k.box(1.9, 2.0, 1.6, k.mat('#d8b050', { metal: 0.7, rough: 0.3 }), 0, 0, 0, { parent: cab })
    k.box(1.6, 1.4, 0.05, k.mat('#2a3038', { rough: 0.2 }), 0, 0.4, 0.82, { parent: cab })
    crowdMass(k, [[-0.4, 0.95, 1.0], [0.4, 0.95, 1.0]], { coats: ['#2a2a30', '#5a4a3a'], parent: cab })
    lifts.push(cab)
  }
  // лоджия: малахитовые доски и вдумчивые игроки
  const MM = chessMats(k, { malachite: true })
  const lb: { x: number; y: number; z: number; turn: number }[] = []
  for (let i = 0; i < 4; i++) lb.push({ x: PAL.x - 5.4 + i * 3.6, y: YP + 0.76, z: PAL.z + PAL.d / 2 + 2.2, turn: 90 })
  new ChessSet(k, lb, MM, { sq: 0.06 })
  const players: [number, number, number?][] = []
  for (let i = 0; i < 4; i++) {
    players.push([-5.4 + i * 3.6 - 0.75, PAL.d / 2 + 2.2, 1.55])
    players.push([-5.4 + i * 3.6 + 0.75, PAL.d / 2 + 2.2, 1.55])
  }
  const pg = k.group(0, -0.45, 0, { parent: moving })
  crowdMass(k, players, { coats: ['#2a2a30', '#4a3a30', '#e2dccb', '#3a3e46'], parent: pg })
  // ── отели ──
  const hotel = (H: typeof HOTEL_L, key: string, name: string, flip: number) => {
    const hg = k.group(H.x, YP, H.z)
    const fac = k.texN(hotelTex(key), 2, 2.4, { rough: 0.5 })
    k.box(H.w, H.h, H.d, fac, 0, 0, 0, { parent: hg })
    k.box(H.w + 0.6, 0.8, H.d + 0.6, marbleBox, 0, H.h, 0, { parent: hg })
    // портик с колоннами
    for (let i = 0; i < 6; i++) k.cyl(0.35, 0.4, 6, marbleBox, -5 + i * 2, 0, H.d / 2 + 2.2, { parent: hg, seg: 12 })
    k.box(12.4, 1.2, 3.2, marbleBox, 0, 6, H.d / 2 + 1.6, { parent: hg })
    k.extrude(
      [
        [-6.4, 0],
        [6.4, 0],
        [0, 2.2],
      ],
      0.6,
      marbleBox,
      0,
      7.2,
      H.d / 2 + 3.2,
      { parent: hg },
    )
    for (let i = 0; i < 3; i++) k.box(10, 0.18, 1.2 - i * 0.3, marbleBox, 0, i * 0.18, H.d / 2 + 3.4 - i * 0.25, { parent: hg })
    k.bake(hg)
    const sign = k.plane(11, 1.2, k.mat('#ffffff', { map: signTexN(key, name, '#1c1915', '#e8c870'), rough: 0.6 }), H.x, YP + 6.6, H.z + H.d / 2 + 3.22, {})
    void flip
    return sign
  }
  hotel(HOTEL_L, 'peshka', '«ПРОХОДНАЯ ПЕШКА»', -1)
  hotel(HOTEL_R, 'endshpil', '«КРАСНЫЙ ЭНДШПИЛЬ»', 1)
  // ── вокзалы и экспрессы — слева вдали ──
  const vg = k.group(0, YP, 0)
  for (let i = 0; i < 4; i++) {
    const x = -74 + i * 15
    k.box(12, 9, 6, k.mat(i % 2 ? '#d8cfbc' : '#cfc6b2', { rough: 0.6 }), x, 0, -64, { parent: vg })
    k.box(4, 3, 0.4, k.mat('#ece6da', { rough: 0.4 }), x, 9, -61, { parent: vg })
    k.plane(6, 0.9, k.mat('#ffffff', { map: signTexN(`vok${i}`, `ВОКЗАЛ № ${9 + i}`, '#2a2a30', '#ece4cc'), rough: 0.6 }), x, 6.8, -60.95, { parent: vg })
  }
  k.box(120, 0.3, 3, k.mat('#4a4440', { rough: 0.8 }), -40, 0, -56, { parent: vg })
  k.bake(vg)
  const trains: THREE.Group[] = []
  for (let i = 0; i < 2; i++) {
    const tg = k.group(-120, YP, -56 + i * 0.01)
    k.box(6, 3, 2.6, k.mat('#1e1e22', { metal: 0.4, rough: 0.5 }), 0, 0.3, 0, { parent: tg })
    k.cyl(1.2, 1.2, 4, k.mat('#2a2a2e', { metal: 0.5, rough: 0.4 }), 1, 1.8, 0, { parent: tg, rz: 90 })
    for (let c = 1; c <= 4; c++) k.box(8, 3.2, 2.8, k.mat(c % 2 ? '#4a5a7a' : '#3a4a6a', { rough: 0.5 }), -c * 8.6, 0.3, 0, { parent: tg })
    k.bake(tg)
    trains.push(tg)
  }
  // ── автомобили конвейером по проспекту ──
  const cars: City['cars'] = []
  const colors = ['#1e1e22', '#5a1e1a', '#2a3a4a', '#d8d0c0', '#3a4a3a', '#1e1e22', '#6a5a3a', '#2a2a40']
  for (let i = 0; i < 8; i++) {
    const c = tourer(k, { color: colors[i], top: i % 3 === 0 })
    c.root.position.y = YP
    k.bake(c.body)
    cars.push({ g: c.root, lane: i % 2, u: i / 8 })
  }
  // ── фуникулёры по бокам ──
  const funis: THREE.Group[] = []
  for (const x of [-38, 38]) {
    const len = Math.hypot(Z_QUAY - Z_PLAZA + 6, YP)
    const track = k.box(2.4, 0.3, len, k.mat('#4a4440', { rough: 0.7 }), x, YP / 2 - 0.2, (Z_PLAZA - 3 + Z_QUAY) / 2, {})
    track.rotation.x = Math.atan2(YP, Z_QUAY - Z_PLAZA + 6)
    const car = k.group(x, 0, 0)
    k.box(2.2, 2.4, 3.6, k.mat('#5a1e1a', { rough: 0.5 }), 0, 0, 0, { parent: car })
    k.box(2.25, 0.9, 3.0, k.mat('#c8dce4', { rough: 0.1 }), 0, 1.2, 0, { parent: car })
    crowdMass(
      k,
      [
        [-0.5, -0.8, 1.5],
        [0.5, -0.6, 1.6],
        [0, 0.3, 1.55],
        [-0.5, 0.9, 1.6],
        [0.5, 1.1, 1.5],
      ],
      { coats: ['#6a5a44', '#2a2a30', '#e8e2d2', '#8a7a5a', '#3a4a5a'], hats: ['#f4f0e6', '#2a2622', '#c8b070', '#f4f0e6', null], parent: car },
    )
    funis.push(car)
  }
  // ── океанские пароходы на Волге ──
  const liners: THREE.Group[] = []
  for (const [x, z, s] of [
    [-40, 60, 1],
    [45, 90, 0.85],
  ] as const) {
    const lg = k.group(x, 0, z, { ry: 90 })
    lg.scale.setScalar(s)
    k.extrude(
      [
        [-40, -3],
        [34, -3],
        [44, 6],
        [-40, 6],
      ],
      12,
      k.mat('#1c1c20', { rough: 0.5 }),
      0,
      0,
      6,
      { parent: lg },
    )
    k.box(70, 0.4, 12, k.mat('#b8281c', { rough: 0.6 }), 0, -1.2, 0, { parent: lg })
    k.box(56, 4, 10, k.mat('#ece8dc', { rough: 0.5 }), -6, 6, 0, { parent: lg })
    k.box(40, 3.6, 9, k.mat('#ece8dc', { rough: 0.5 }), -6, 10, 0, { parent: lg })
    for (let i = 0; i < 4; i++) {
      k.cyl(1.6, 1.8, 9, k.mat('#d89a40', { rough: 0.5 }), -22 + i * 11, 13.6, 0, { parent: lg, seg: 14 })
      k.cyl(1.62, 1.62, 2, k.mat('#1c1c20', { rough: 0.5 }), -22 + i * 11, 20.6, 0, { parent: lg, seg: 14 })
    }
    k.bake(lg)
    liners.push(lg)
  }
  // ── дирижабли ──
  const dirigibles: THREE.Group[] = []
  for (let i = 0; i < 2; i++) {
    const dg = k.group(-60 + i * 100, 70 + i * 14, -120 - i * 30)
    k.ball(6, k.mat('#c8c4b8', { rough: 0.6 }), 0, 0, 0, { parent: dg, scale: [4, 1, 1] })
    k.box(6, 2, 2.4, k.mat('#5a5a5e', { rough: 0.5 }), 0, -6.6, 0, { parent: dg })
    for (const s of [-1, 1]) k.box(5, 0.3, 5, k.mat('#b8281c', { rough: 0.6 }), -21, 0, s * 3, { parent: dg, rx: s * 90 })
    k.bake(dg)
    dirigibles.push(dg)
  }
  // ── рекламы: загораются вечером ──
  const neon: THREE.Mesh[] = []
  const nmat = (key: string, text: string, color: string) => new THREE.MeshBasicMaterial({ map: neonTex(key, text, color), transparent: true, depthWrite: false, toneMapped: false })
  const ad = (key: string, text: string, color: string, w: number, h: number, x: number, y: number, z: number, ry = 0) => {
    const m = k.plane(w, h, nmat(key, text, color), x, y, z, { ry })
    m.visible = false
    neon.push(m)
    return m
  }
  ad('shah', 'ШАХМАТЫ', '#ff5a3a', 15, 2.4, PAL.x, YP + PAL_H - 6, PAL.z + PAL.d / 2 + 0.25)
  ad('e4', 'e2 — e4', '#5ad8ff', 12, 2.0, PAL.x, YP + 40, PAL.z + PAL.d / 2 + 0.25)
  ad('peshka', 'ПРОХОДНАЯ ПЕШКА', '#ffd25a', 15, 2.2, HOTEL_L.x, YP + HOTEL_L.h - 3, HOTEL_L.z + HOTEL_L.d / 2 + 0.2)
  ad('endsh', 'КРАСНЫЙ ЭНДШПИЛЬ', '#ff4a4a', 15, 2.2, HOTEL_R.x, YP + HOTEL_R.h - 3, HOTEL_R.z + HOTEL_R.d / 2 + 0.2)
  ad('filidor', 'ЗАЩИТА ФИЛИДОРА', '#9aff7a', 12, 1.8, HOTEL_L.x, YP + 14, HOTEL_L.z + HOTEL_L.d / 2 + 0.2)
  const nm = k.plane(36, 6, nmat('nm', 'НЬЮ-МОСКВА', '#ffeaa0'), 0, YP + PAL_H + 26, PAL.z + 2, {})
  nm.visible = false
  // ── космос: планеты, сигналы, ракета на Венеру, конгресс ──
  const cosmos = k.group()
  for (const [kind, x, y, z, r] of [
    ['mars', -130, 70, -260, 16],
    ['jupiter', 120, 110, -300, 30],
    ['neptune', 220, 50, -280, 12],
    ['venus', -40, 140, -260, 9],
  ] as const) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(r, 32, 20), new THREE.MeshBasicMaterial({ map: planetTex(kind), fog: false }))
    m.position.set(x, y, z)
    m.rotation.z = 0.3
    cosmos.add(m)
    if (kind === 'jupiter') {
      const ring = new THREE.Mesh(new THREE.RingGeometry(r * 1.3, r * 1.6, 48), new THREE.MeshBasicMaterial({ color: 0xd8c8a8, side: THREE.DoubleSide, transparent: true, opacity: 0.45, fog: false }))
      ring.position.copy(m.position)
      ring.rotation.x = -1.2
      cosmos.add(ring)
    }
  }
  cosmos.visible = false
  const signals: THREE.Sprite[] = []
  const ringTex = canvasTex('nm-ring', 128, 128, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h)
    ctx.strokeStyle = 'rgba(200,240,255,0.95)'
    ctx.lineWidth = 6
    ctx.beginPath()
    ctx.arc(w / 2, h / 2, w * 0.42, 0, Math.PI * 2)
    ctx.stroke()
  })
  for (let i = 0; i < 12; i++) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: ringTex, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }))
    s.userData.target = [
      [-130, 70, -260],
      [120, 110, -300],
      [220, 50, -280],
    ][i % 3]
    s.userData.ph = i / 12
    k.root.add(s)
    signals.push(s)
  }
  const rocket = k.group(0, YP + PAL_H + 20, PAL.z)
  k.lathe([[0, 0], [1.2, 1], [1.4, 6], [1.0, 10], [0, 13]], k.mat('#c8c4b8', { metal: 0.6, rough: 0.3 }), 0, 0, 0, { parent: rocket })
  for (let i = 0; i < 3; i++) k.box(0.15, 3, 2.5, k.mat('#b8281c'), Math.cos(i * 2.1) * 1.4, 0, Math.sin(i * 2.1) * 1.4, { parent: rocket, ry: -i * 120 })
  const flame = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDisc('#ffb050', 'nm-flame'), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }))
  flame.scale.set(4, 8, 1)
  flame.position.y = -3
  rocket.add(flame)
  rocket.visible = false
  // конгресс: огромная доска в небе над дворцом, фигуры, кресла делегатов вокруг
  const congress = k.group(0, YP + PAL_H + 34, PAL.z - 10)
  const bTex = canvasTex('nm-bigboard', 256, 256, (ctx, w) => {
    const q = w / 8
    for (let i = 0; i < 8; i++)
      for (let j = 0; j < 8; j++) {
        ctx.fillStyle = (i + j) % 2 ? '#1f6a4a' : '#ece4cc'
        ctx.fillRect(i * q, j * q, q, q)
      }
  })
  k.box(24, 1, 24, k.mat('#c8a050', { metal: 0.7, rough: 0.3 }), 0, -1, 0, { parent: congress })
  k.plane(23, 23, k.mat('#ffffff', { map: bTex, rough: 0.3 }), 0, 0.02, 0, { parent: congress, rx: -90 })
  for (const [kind, f, r, white] of [
    ['k', 4, 0, true],
    ['q', 3, 1, true],
    ['k', 4, 7, false],
    ['n', 2, 5, false],
    ['b', 5, 3, true],
    ['p', 4, 4, false],
  ] as const) {
    const m = new THREE.Mesh(pieceGeo(kind), k.mat(white ? '#ece4cc' : '#2a1d16', { rough: 0.3 }))
    m.scale.setScalar(2.8)
    m.position.set((f - 3.5) * 2.9, 0, (3.5 - r) * 2.9)
    congress.add(m)
  }
  const del: [number, number, number?][] = []
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2
    del.push([Math.cos(a) * 15, Math.sin(a) * 15, 1.7])
  }
  crowdMass(k, del, { coats: ['#2a2a30', '#5a3a6a', '#3a6a5a', '#8a3a2a', '#d8d0c0'], hats: ['#d8c070', '#5ad8ff', null, '#ff7a5a'], parent: congress })
  const banner = k.plane(40, 4, nmat('congress', 'МЕЖДУПЛАНЕТНЫЙ ШАХМАТНЫЙ КОНГРЕСС', '#ffeaa0'), 0, 12, 0, { parent: congress })
  void banner
  congress.visible = false
  return { palace, lifts, cars, funis, neon, nm, dirigibles, trains, cosmos, signals, rocket, congress, liners }
}

// ───────────── островок шахсекции ─────────────

function island(k: Kit): void {
  const g = k.group(ISLAND[0], ISLAND[1], ISLAND[2])
  const planksM = k.mat('#7a5e40', { rough: 0.9 })
  k.box(4.2, 0.12, 3.2, planksM, 0, 0, 0, { parent: g })
  // рваная кромка пола
  for (let i = 0; i < 7; i++) k.box(0.5, 0.12, 0.3 + (i % 3) * 0.2, planksM, -1.8 + i * 0.6, 0, 1.7 + (i % 2) * 0.1, { parent: g })
  k.box(2.2, 0.05, 0.84, k.mat('#3f5a3a', { rough: 0.95 }), 0, 0.88, -0.7, { parent: g })
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) k.cyl(0.035, 0.04, 0.76, k.mat('#4a3422'), sx * 1.0, 0.12, -0.7 + sz * 0.32, { parent: g })
  k.box(0.3, 0.05, 0.38, k.mat('#5a3a2a', { rough: 0.9 }), -0.7, 0.93, -0.6, { parent: g })
  k.bake(g)
}

// ───────────── люди ─────────────

const STAND: Pose = { sit: false, legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], bow: 0, lean: 0, twist: 0, armL: ARMS.down, armR: ARMS.down, head: [0, 0, 0] }
const HORSE: BeastLook = { kind: 'horse', coat: '#efebe2', mane: '#dcd6c8', muzzle: '#c8bcae' }

function people(k: Kit, C: City, views: Record<string, View3D>): void {
  const IY = ISLAND[1] + 0.12
  const at = (d: Doll, x: number, y: number, z: number, turn: number, p: Pose = STAND) => {
    d.root.position.set(x, y, z)
    d.v.turn = turn
    d.set({ ...p })
  }
  const ostap = doll(k, OSTAP_DANDY, 0, 0)
  at(ostap, ISLAND[0] + 0.4, IY, ISLAND[2] - 0.28, 10, { sit: true, seat: 0.78, armL: [30, 18, 40, 0], armR: [60, -10, 40, 0] })
  seatLegs(ostap, 50)
  const odno = doll(k, ODNOGLAZY, 0, 0)
  const eye = oneEye(k, odno)
  eye.wide(0.4)
  const isl = [V_STARIK, V_UCHITEL, V_TOLSTYAK].map((l, i) => {
    const d = doll(k, l, 0, 0)
    at(d, ISLAND[0] - 1.6 + i * 1.5, IY, ISLAND[2] + 0.7 + (i % 2) * 0.4, 180 + (i - 1) * 30, { ...STAND, head: [0, -30, 0], armL: [30, 30, 30, 0], armR: [24, 26, 20, 0] })
    return d
  })
  const capa = doll(k, CAPABLANCA, 0, 0)
  const ladies = [DAMA_RED, DAMA_PALE].map((l) => doll(k, l, 0, 0))
  const mil = doll(k, MILITSIONER_SH, 0, 0)
  const grig = doll(k, GRIGORIEV, 0, 0)
  const alekh = doll(k, ALEKHIN, 0, 0)
  const lasker = doll(k, LASKER, 0, 0)
  const groom = doll(k, KONYUKH, 0, 0)
  const horse = beast(k, HORSE, 0, 0)
  k.talker('ostap', ostap)
  k.talker('odnoglazy', odno)
  for (const d of isl) k.talker('vasyuk', d)
  k.talker('capa', capa)
  // шахматная форма: клетчатые галифе и слоны на петлицах
  const s = MILITSIONER_SH.h / 1.75
  const galife = new THREE.Mesh(new THREE.CylinderGeometry(0.15 * s, 0.13 * s, 0.42 * s, 16, 1, true), k.tex(checkTex(), [0.12, 0.12], { rough: 0.9, side: THREE.DoubleSide }))
  galife.scale.set(1.25, 1, 1)
  galife.position.y = 0.66 * s
  mil.root.add(galife)
  for (const sx of [-1, 1]) {
    const tab = k.group(sx * 0.06 * s, 0.4 * s, 0.13 * s, { parent: mil.torso })
    k.box(0.05 * s, 0.05 * s, 0.01, k.mat('#b8281c'), 0, 0, 0, { parent: tab, cast: false })
    const b = new THREE.Mesh(pieceGeo('b'), k.mat('#f4f0e6', { rough: 0.4 }))
    b.scale.setScalar(0.025 * s)
    b.position.set(0, 0.005, 0.008)
    tab.add(b)
  }
  // зелёные носочки, чемоданчик и сигара Ласкера; новая шляпа Григорьева — его собственная
  const ls = LASKER.h / 1.75
  const socks = new THREE.Mesh(new THREE.CylinderGeometry(0.128 * ls, 0.13 * ls, 0.05 * ls, 16, 1, true), k.mat('#2a9a4a', { rough: 0.6, side: THREE.DoubleSide }))
  socks.position.y = 0.11 * ls
  lasker.root.add(socks)
  const case_ = k.group(0, -0.12, 0.02, { parent: lasker.armR.c })
  k.box(0.36, 0.24, 0.1, k.mat('#5a3a24', { rough: 0.6 }), 0, -0.24, 0, { parent: case_ })
  k.cyl(0.008, 0.008, 0.12, k.mat('#7a5030'), 0.03, -0.02, 0.06, { parent: lasker.head, rx: 80 })
  // изумрудный парашют
  const chute = k.group(0, 0, 0)
  const canopy = new THREE.Mesh(new THREE.SphereGeometry(3.4, 24, 10, 0, Math.PI * 2, 0, Math.PI / 2.3), k.mat('#1f9a5a', { rough: 0.6, side: THREE.DoubleSide }))
  canopy.scale.set(1, 0.6, 1)
  canopy.position.y = 5.5
  chute.add(canopy)
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2
    const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(Math.cos(a) * 2.9, 5.2, Math.sin(a) * 2.9), new THREE.Vector3(0, 1.86, 0)]), new THREE.LineBasicMaterial({ color: 0x2a3a30 }))
    chute.add(line)
  }
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.25, 0.03, 6, 18), k.mat('#c8a050', { metal: 0.8 }))
  ring.position.y = 1.86
  ring.rotation.x = Math.PI / 2
  chute.add(ring)
  k.root.add(chute)
  const dot = new THREE.Sprite(new THREE.SpriteMaterial({ color: 0x111111, transparent: true, opacity: 0.9, fog: false }))
  dot.scale.setScalar(2.6)
  k.root.add(dot)
  // аэроплан: трёхмоторный высокоплан
  const plane = k.group(PLANE[0], PLANE[1], PLANE[2])
  const alu = k.mat('#b8bcc0', { metal: 0.6, rough: 0.35 })
  k.box(12, 2.2, 2.2, alu, 0, 0.9, 0, { parent: plane })
  k.box(12.1, 0.3, 2.25, k.mat('#b8281c', { rough: 0.5 }), 0, 1.5, 0, { parent: plane })
  for (let i = 0; i < 5; i++) k.box(0.6, 0.5, 2.24, k.mat('#2a3038', { rough: 0.2 }), -3 + i * 1.3, 2.0, 0, { parent: plane })
  k.box(3, 1.4, 1.6, alu, -7, 1.3, 0, { parent: plane })
  k.box(3, 0.3, 22, alu, 1, 3.2, 0, { parent: plane })
  k.box(2, 0.2, 6, alu, -8.3, 2.0, 0, { parent: plane })
  k.box(1.6, 2.2, 0.2, alu, -8.4, 2.0, 0, { parent: plane })
  for (const z of [-5.5, 0, 5.5]) {
    k.cyl(0.6, 0.6, 1.6, k.mat('#3a3a3e', { metal: 0.5 }), z === 0 ? 6.4 : 1.6, z === 0 ? 1.8 : 2.4, z, { parent: plane, rz: 90 })
    k.box(0.1, 3.2, 0.3, k.mat('#2a2622'), z === 0 ? 7.3 : 2.5, z === 0 ? 0.2 : 0.8, z, { parent: plane })
  }
  for (const z of [-1.4, 1.4]) k.cyl(0.4, 0.4, 0.3, k.mat('#1c1c1c'), 2, 0, z, { parent: plane, rx: 90 })
  k.box(1.0, 1.6, 0.06, k.mat('#2a3038'), -2, 0.9, 1.12, { parent: plane })
  k.bake(plane)
  // мраморная лестница к двери (дверь — на борту, обращённом к зрителю)
  const planeStair = k.group(PLANE[0] - 2, PLANE[1], PLANE[2] + 1.4)
  for (let i = 0; i < 6; i++) k.box(1.4, 0.18 * (6 - i), 0.32, k.mat('#ece6da', { rough: 0.3 }), 0, 0, i * 0.32, { parent: planeStair })
  k.bake(planeStair)
  const paraStair = k.group(PARA[0], PARA[1], PARA[2] + 0.6)
  for (let i = 0; i < 5; i++) k.box(1.2, 0.2 * (5 - i), 0.3, k.mat('#ece6da', { rough: 0.3 }), 0, 0, i * 0.3, { parent: paraStair })
  k.bake(paraStair)
  // толпа всего мира: по краям площади и у отелей
  const world: [number, number, number?][] = []
  for (let i = 0; i < 70; i++) {
    const side = i % 2 ? 1 : -1
    world.push([side * (8 + (i % 7) * 2.2 + Math.floor(i / 14) * 0.6), Z_PLAZA - 2 - (Math.floor(i / 7) % 5) * 1.2, 1.55 + (i % 4) * 0.05])
  }
  const crowd = crowdMass(k, world, {
    coats: ['#2a2a30', '#6a5a44', '#e8e2d2', '#5a1e1a', '#3a4a5a', '#8a7a5a', '#d8c8a0'],
    hats: ['#f4f0e6', '#2a2622', null, '#f4f0e6', '#c8b070', null],
    arms: 4,
    flags: 1,
  })
  crowd.position.y = YP
  // пальмовые ветви у почитателей лошади
  const palm = k.mat('#4a6a3a', { rough: 0.8, side: THREE.DoubleSide })
  const fans = k.group(0, YP, 0)
  for (let i = 0; i < 10; i++) {
    const f = k.group(-14 + i * 3, 2.6, Z_AVE + 4.4 + (i % 2) * 0.8, { parent: fans, rz: (i % 2 ? 1 : -1) * 15 })
    k.box(0.04, 1.2, 0.04, k.mat('#6a5a3a'), 0, -0.6, 0, { parent: f })
    for (let j = 0; j < 6; j++) {
      const leaf = k.plane(0.18, 0.7, palm, 0, 0.1 + j * 0.08, 0, { parent: f, rz: (j - 2.5) * 22 })
      leaf.castShadow = false
    }
  }
  fans.visible = false
  // ── флаги ──
  let od = '?'
  let cp = '?'
  let pl = ''
  let pa = ''
  let hs = ''
  let rise = false
  const since = { od: 0, cp: 0, pl: 0, pa: 0, hs: 0, rise: -99 }
  let clock = 0
  let carsStop = false
  let cheer = false
  let part = ''
  let signal = false
  let venus = false
  const odStart = new THREE.Vector3()
  const ODNO_HOME: V3 = [ISLAND[0] - 1.0, IY, ISLAND[2] - 0.1]

  k.flagHooks.push((f: Flags) => {
    const nod = f.odno ?? 'island'
    if (nod !== od) {
      odStart.copy(odno.root.position)
      od = nod
      since.od = clock
      if (od === 'island') at(odno, ...ODNO_HOME, 150, { ...STAND, head: [0, -20, 0] })
    }
    const ncp = f.capa ?? ''
    if (ncp !== cp) {
      cp = ncp
      since.cp = clock
    }
    const show = cp !== ''
    capa.root.visible = show
    for (const d of ladies) d.root.visible = show
    mil.root.visible = show
    if (show) {
      at(capa, CAPA[0], YP, CAPA[2], 160, { ...STAND, armL: ARMS.back, head: [0, -8, 0] })
      at(ladies[0], CAPA[0] - 1.2, YP, CAPA[2] + 0.35, 120, { ...STAND, armL: [40, 10, 70, 0] })
      at(ladies[1], CAPA[0] + 1.15, YP, CAPA[2] + 0.5, 215, { ...STAND, armR: [60, -10, 90, -20] })
      at(mil, CAPA[0] + 2.7, YP, CAPA[2] + 1.3, -110, { ...STAND, armR: f.militia === 'salute' ? ARMS.hat : ARMS.down })
    }
    const npl = f.plane ?? ''
    if (npl !== pl) {
      pl = npl
      since.pl = clock
    }
    plane.visible = pl !== ''
    planeStair.visible = pl === 'stair'
    grig.root.visible = alekh.root.visible = pl === 'stair'
    if (pl === 'stair') {
      at(alekh, PLANE[0] - 2, YP + 1.1, PLANE[2] + 0.9, 0, { ...STAND, armR: [90, 20, 20, 0] })
      at(grig, PLANE[0] - 2, YP + 1.1, PLANE[2] + 1.4, 0, { ...STAND })
      grig.hat(true, 'R')
    }
    const npa = f.para ?? ''
    if (npa !== pa) {
      pa = npa
      since.pa = clock
    }
    chute.visible = pa === 'fall' || pa === 'land'
    dot.visible = pa === 'dot'
    paraStair.visible = pa === 'land'
    lasker.root.visible = pa === 'fall' || pa === 'land'
    const nhs = f.horse ?? ''
    if (nhs !== hs) {
      hs = nhs
      since.hs = clock
    }
    horse.root.visible = groom.root.visible = hs === 'walk'
    fans.visible = hs === 'walk'
    const nr = f.rise === '1'
    if (nr !== rise) {
      rise = nr
      since.rise = clock
    }
    carsStop = f.cars === 'stop'
    cheer = f.crowd === 'cheer'
    part = f.part ?? ''
    signal = f.signal === '1'
    venus = f.venus === '1'
    C.cosmos.visible = part === 'cosmos'
    for (const d of C.dirigibles) d.visible = part !== 'cosmos'
    C.congress.visible = f.congress === '1'
    C.rocket.visible = venus
    C.nm.visible = f.nm === '1'
  })
  k.timed.push((time) => {
    for (const m of C.neon) m.visible = time === 'neon' || time === 'cosmos'
  })

  // кадры говорящих
  const hp = new THREE.Vector3()
  const frame = (d: Doll, id: string, o: { w?: number; h?: number; yaw?: number; dy?: number } = {}) => {
    if (!d.root.visible) return
    d.head.getWorldPosition(hp)
    const v = views[id]
    v.at = [hp.x, hp.y - (o.dy ?? 0.35), hp.z]
    v.w = o.w ?? 3.0
    v.h = o.h ?? 2.6
    v.yaw = o.yaw ?? 0
    v.pitch = 6
  }

  k.anim((t, dt) => {
    clock = t
    // дворец вырастает
    const r = rise ? smooth((t - since.rise) / 3.2) : 1
    C.palace.scale.y = Math.max(0.001, r)
    // лифты «проносятся пулей»
    C.lifts.forEach((l, i) => {
      const q = ((t * (0.18 + i * 0.05) + i * 0.33) % 1) * 2
      l.position.y = (q < 1 ? q : 2 - q) * (PAL_H - 3) + 0.5
    })
    // автомобили конвейером (или «все остановилось»)
    for (const c of C.cars) {
      const x0 = -70 + c.u * 140
      const wx = c.lane ? -x0 : x0
      // «все остановилось» — но поперёк пути одноглазого и у подъезда «Проходной пешки» машины не стоят: доезжают
      const inWay = (wx > -5.5 && wx < 1.5) || (c.lane && wx > -27.5 && wx < -15)
      if (!carsStop || inWay) c.u = (c.u + dt * 0.03) % 1
      const x = -70 + c.u * 140
      c.g.position.set(c.lane ? -x : x, YP, Z_AVE + (c.lane ? -1.4 : 1.4))
      c.g.rotation.y = c.lane ? Math.PI : 0
    }
    // фуникулёры подымаются
    C.funis.forEach((f, i) => {
      const q = ((t * 0.05 + i * 0.5) % 1) * 2
      const u = q < 1 ? q : 2 - q
      f.position.y = 0.6 + u * (YP - 0.6) + 1.2
      f.position.z = Z_QUAY + 1 - u * (Z_QUAY - Z_PLAZA + 4)
    })
    // экспрессы подкатывают
    C.trains.forEach((tr, i) => {
      const q = ((t * 0.04 + i * 0.5) % 1)
      tr.position.x = -150 + smooth(q * 1.3) * 105
    })
    for (const [i, d] of C.dirigibles.entries()) d.position.x = -60 + i * 100 + Math.sin(t * 0.03 + i) * 20
    for (const l of C.liners) l.position.y = Math.sin(t * 0.5 + l.position.x) * 0.1
    // Капабланка: выходит, морщится, трясёт руку
    if (cp === 'out' || cp === 'frown' || cp === 'shake') {
      const q = smooth((t - since.cp) / 2.5)
      if (cp === 'out') capa.root.position.z = CAPA[2] - 2.8 + q * 2.8
      if (cp === 'frown') capa.v.headX = -8 + Math.sin(t * 7) * 2
      if (cp === 'shake') {
        capa.v.turn = turnTo(capa.root.position.x, capa.root.position.z, lasker.root.position.x, lasker.root.position.z)
        capa.v.armR0 = 55 + Math.sin(t * 9) * 12
        capa.v.armR2 = 20
      }
      ladies.forEach((d, i) => (d.v.headY = Math.sin(t * 0.6 + i) * 20))
      if (mil.v.armR0 > 100) mil.v.armR0 = 128 + Math.sin(t * 2) * 2
    }
    // одноглазый: с островка — к чемпиону, мановение руки, Ласкер в объятиях
    const meet: V3 = [CAPA[0] + 1.4, YP, CAPA[2] + 1.6]
    if (od === 'walk' || od === 'greet' || od === 'wave' || od === 'hug' || od === 'lead' || od === 'cheer') {
      if (od === 'walk') {
        // с островка — по свободному проходу между толпами до середины проспекта, потом вдоль него к чемпиону
        const cx = odStart.x - 2.5
        const cz = Z_AVE
        const l1 = Math.hypot(cx - odStart.x, cz - odStart.z)
        const l2 = Math.hypot(meet[0] - cx, meet[2] - cz)
        const qw = smooth(Math.min(1, (t - since.od) / 8))
        const sw = qw * (l1 + l2)
        if (sw < l1) {
          const u = sw / l1
          odno.root.position.set(odStart.x + (cx - odStart.x) * u, YP + (sw < 1.2 ? 0.12 : 0), odStart.z + (cz - odStart.z) * u)
          odno.v.turn = turnTo(odStart.x, odStart.z, cx, cz)
        } else {
          const u = (sw - l1) / l2
          odno.root.position.set(cx + (meet[0] - cx) * u, YP, cz + (meet[2] - cz) * u)
          odno.v.turn = turnTo(cx, cz, meet[0], meet[2])
        }
        odno.root.position.y += Math.abs(Math.sin(qw * 60)) * 0.03
      } else if (od === 'hug' || od === 'lead') {
        const lp = od === 'hug' ? [PARA[0] + 0.5, YP, PARA[2] + 1.0] : [CAPA[0] + 1.2, YP, CAPA[2] + 1.4]
        odno.root.position.set(lp[0] + 0.5, YP, lp[2] + 0.2)
        odno.v.turn = -90
        odno.v.armL0 = odno.v.armR0 = 80
        odno.v.armL1 = odno.v.armR1 = 30
        odno.v.armL2 = odno.v.armR2 = 60
      } else {
        odno.root.position.set(meet[0], YP, meet[2])
        odno.v.turn = turnTo(meet[0], meet[2], CAPA[0], CAPA[2])
        if (od === 'wave') {
          odno.v.armR0 = 150
          odno.v.armR1 = -30 + Math.sin(t * 2) * 20
        } else if (od === 'cheer') odno.v.armR0 = odno.v.armL0 = 150 + Math.sin(t * 8) * 15
        else odno.v.armR0 = 40 + Math.sin(t * 3) * 15
      }
      odno.say(od === 'greet' || od === 'cheer' ? 0.3 : 0)
    }
    // аэроплан садится; Григорьев сбегает, размахивая шляпой
    const lp = smooth((t - since.pl) / 3.5)
    plane.position.set(PLANE[0] - (pl === 'land' ? (1 - lp) * 40 : 0), PLANE[1] + (pl === 'land' ? (1 - lp) * 22 : 0), PLANE[2])
    plane.rotation.z = pl === 'land' ? -(1 - lp) * 0.12 : 0
    if (pl === 'stair') {
      const q = clamp01((t - since.pl) / 2.2)
      grig.root.position.set(PLANE[0] - 2, YP + 1.1 * (1 - q), PLANE[2] + 1.4 + q * 2.0)
      grig.v.turn = 0
      grig.v.armR0 = 150 + Math.sin(t * 10) * 25
      grig.v.armR1 = 20
      grig.say(0.3)
    }
    // чёрная точка → изумрудный парашют → Ласкер на мраморной лестнице
    dot.position.set(PARA[0] + 60, YP + 46, PARA[2] - 150)
    if (pa === 'fall' || pa === 'land') {
      const q = pa === 'land' ? 1 : smooth((t - since.pa) / 10)
      const x = PARA[0] + (1 - q) * 60
      const y = PARA[1] + 1.1 + (1 - q) * 44
      const z = PARA[2] - (1 - q) * 60
      chute.position.set(x, y, z)
      lasker.root.position.set(x, y, z)
      chute.rotation.z = Math.sin(t * 1.2) * 0.08 * (1 - q)
      lasker.v.turn = 180
      lasker.set({ armL: [170, 10, 10, 0] })
      lasker.v.armR0 = 20
      if (pa === 'land') {
        chute.visible = q < 1 || (t - since.pa) < 0.1
        lasker.root.position.set(PARA[0], YP + 1.0, PARA[2] + 0.6)
        lasker.v.armL0 = 60 + Math.sin(t * 3) * 10
        lasker.v.armL1 = 40
        lasker.v.headY = -40
      }
      if (od === 'hug' || od === 'lead') {
        lasker.root.position.set(od === 'hug' ? PARA[0] + 0.6 : CAPA[0] + 0.7, YP, od === 'hug' ? PARA[2] + 1.1 : CAPA[2] + 1.0)
        lasker.v.turn = 90
      }
      if (cp === 'shake') {
        lasker.root.position.set(CAPA[0] + 0.75, YP, CAPA[2] + 0.75)
        lasker.v.turn = turnTo(CAPA[0] + 0.75, CAPA[2] + 0.75, CAPA[0], CAPA[2])
        lasker.v.armR0 = 55 + Math.sin(t * 9) * 12
      }
    }
    // белая лошадь по проспекту; конюх ведёт
    if (hs === 'walk') {
      const q = ((t - since.hs) * 0.9) % 60
      const x = -30 + q
      horse.root.position.set(x, YP, Z_AVE + 2.2)
      horse.root.rotation.y = Math.PI
      horse.walk = 1
      groom.root.position.set(x + 1.6, YP, Z_AVE + 3.0)
      groom.v.turn = 90
      groom.v.armL0 = 30 + Math.sin(t * 6) * 10
      fans.children.forEach((f, i) => (f.rotation.z = Math.sin(t * 3 + i) * 0.4))
    }
    // толпа ликует: сама она неподвижна, ликует свет и знамёна
    void cheer
    // островок: васюкинцы озираются
    isl.forEach((d, i) => {
      d.v.headY = Math.sin(t * 0.4 + i * 2) * 50
      d.sway = 0.6
    })
    ostap.v.armR0 = 60 + Math.sin(t * 2.3) * 30
    ostap.v.headY = Math.sin(t * 0.5) * 30
    // космос: сигналы летят к планетам, ракета — к Венере
    C.signals.forEach((sg) => {
      const q = (t * 0.25 + (sg.userData.ph as number)) % 1
      const [tx, ty, tz] = sg.userData.target as V3
      const from = new THREE.Vector3(0, YP + PAL_H + 30, PAL.z - 3)
      sg.position.set(from.x + (tx - from.x) * q, from.y + (ty - from.y) * q, from.z + (tz - from.z) * q)
      sg.scale.setScalar(4 + q * 30)
      sg.material.opacity = signal ? 0.8 * (1 - q) : 0
    })
    if (venus) {
      const q = ((t * 0.08) % 1)
      C.rocket.position.set(-40 * q, YP + PAL_H + 20 + q * 120, PAL.z - q * 200)
      C.rocket.rotation.set(-0.6, 0, 0.3)
    }
    C.congress.rotation.y = t * 0.05
    // кадры
    frame(ostap, 'ostap', { w: 3.0, h: 2.6, yaw: 10 })
    frame(odno, 'odnoglazy', od === 'walk' ? { w: 3.6, h: 3.0, yaw: 150 } : { w: 3.2, h: 2.8, yaw: od === 'island' ? 10 : 20 })
    if (od === 'walk') views.odnoglazy.pitch = 14
    frame(isl[0], 'vasyuk', { w: 6, h: 4.4, yaw: 0 })
    frame(capa, 'capa', { w: 3.6, h: 3.0, yaw: 18 })
    views.capa.pitch = 20
    frame(lasker, 'lasker', pa === 'fall' ? { w: 12, h: 10, yaw: 10, dy: -1.5 } : { w: 3.4, h: 3.0, yaw: 10 })
    views.lasker.pitch = 16
    frame(grig, 'grig', { w: 4.4, h: 3.8, yaw: 20 })
    const pv = views.plane
    pv.at = [plane.position.x, plane.position.y + 2.5, plane.position.z]
    const hv = views.horse
    hv.at = [horse.root.position.x, YP + 1.4, Z_AVE + 2.2]
    const lv = views.socks
    lv.at = [lasker.root.position.x, lasker.root.position.y + 0.15, lasker.root.position.z]
    const cv = views.parachute
    cv.at = [chute.position.x, chute.position.y + 3, chute.position.z]
  })
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  // «в голубое небо»: ясный день видения
  day: {
    sky: ['#5a8ac8', '#a8c8e8', '#f0ead8'],
    sun: { dir: [-0.45, 0.75, 0.5], color: '#fff4e0', power: 3.6 },
    hemi: { sky: '#e8f0f8', ground: '#c8b898', power: 1.5 },
    fog: { color: '#e0e6ea', density: 0.0018 },
    exposure: 1.18,
    sat: 0.55,
    clouds: { color: '#ffffff', opacity: 0.6 },
    ink: '#1a1814',
    paper: '#f4ecda',
    vignette: 0.35,
  },
  // «Уже небо запылало от светящихся реклам»
  neon: {
    sky: ['#0a0e24', '#2a2450', '#7a4a6a'],
    sun: { dir: [0.6, 0.3, 0.5], color: '#ffb890', power: 1.0 },
    hemi: { sky: '#8a7ab0', ground: '#3a2a3a', power: 1.0 },
    fog: { color: '#2a2040', density: 0.0018 },
    exposure: 1.45,
    sat: 0.6,
    stars: 0.4,
    lit: true,
    ink: '#0a0810',
    paper: '#f0e0d0',
    vignette: 0.45,
  },
  // междупланетное: ночь, звёзды, планеты
  cosmos: {
    sky: ['#010208', '#060a1c', '#141c3a'],
    sun: { dir: [0.2, 0.7, 0.6], color: '#c8d4f0', power: 1.4 },
    hemi: { sky: '#5a6a9a', ground: '#141420', power: 0.9 },
    fog: { color: '#060a18', density: 0.0008 },
    exposure: 1.5,
    sat: 0.6,
    stars: 1,
    lit: true,
    ink: '#03040a',
    paper: '#e0e4f0',
    vignette: 0.5,
  },
}

// ───────────── виды ─────────────

const views: Record<string, View3D> = {
  wide: { at: [0, 24, -24], w: 64, h: 56, pitch: 6 },
  palace: { at: [PAL.x, YP + PAL_H / 2 + 8, PAL.z], w: 34, h: 92, pitch: 2 },
  lifts: { at: [PAL.x, YP + 22, PAL.z + PAL.d / 2], w: 14, h: 16, pitch: 0 },
  boards: { at: [PAL.x, YP + 1.0, PAL.z + PAL.d / 2 + 2.2], w: 6.4, h: 4.2, pitch: 14 },
  island: { at: [ISLAND[0], YP + 1.2, ISLAND[2]], w: 8, h: 6, yaw: 0, pitch: 12 },
  stairs: { at: [0, 4.4, -3], w: 34, h: 22, pitch: 12 },
  liners: { at: [0, 8, 60], w: 110, h: 40, yaw: 0, pitch: 6 },
  funicular: { at: [-38, 5, -3], w: 18, h: 14, yaw: 20, pitch: 6 },
  cars: { at: [-4, YP + 1.2, Z_AVE], w: 26, h: 12, yaw: 6, pitch: 10 },
  hotel: { at: [HOTEL_L.x, YP + 10, HOTEL_L.z + 4], w: 24, h: 24, yaw: 12, pitch: 4 },
  capaout: { at: [CAPA[0] + 0.8, YP + 1.2, CAPA[2] + 0.8], w: 7, h: 5.2, yaw: 16, pitch: 24 },
  form: { at: [CAPA[0] + 2.7, YP + 1.0, CAPA[2] + 1.3], w: 2.4, h: 2.6, yaw: -30, pitch: 14 },
  plane: { at: [PLANE[0], YP + 2.5, PLANE[2]], w: 24, h: 15, yaw: -10, pitch: 16 },
  sky: { at: [PARA[0] + 60, YP + 36, PARA[2] - 80], w: 70, h: 54, yaw: 0, pitch: -6 },
  crowd: { at: [0, YP + 2, Z_PLAZA - 6], w: 40, h: 18, pitch: 12 },
  vokzal: { at: [-55, YP + 5, -60], w: 54, h: 26, yaw: 10, pitch: 6 },
  neonv: { at: [0, YP + 28, -30], w: 76, h: 66, pitch: 4 },
  nm: { at: [0, YP + PAL_H + 22, PAL.z], w: 60, h: 40, pitch: -4 },
  cosmos: { at: [40, 90, -200], w: 300, h: 220, pitch: -6 },
  signals: { at: [0, YP + PAL_H + 30, PAL.z - 3], w: 120, h: 90, yaw: 0, pitch: -12 },
  venus: { at: [-30, YP + PAL_H + 60, PAL.z - 80], w: 140, h: 110, pitch: -8 },
  congress: { at: [0, YP + PAL_H + 36, PAL.z - 10], w: 56, h: 40, pitch: 22 },
  // живые: говорящие, Ласкер, парашют, лошадь, носочки
  ostap: { at: [ISLAND[0] + 0.4, YP + 1.3, ISLAND[2] - 0.3], w: 3.0, h: 2.6, yaw: 10, pitch: 6 },
  odnoglazy: { at: [ISLAND[0] - 1.0, YP + 1.3, ISLAND[2]], w: 3.2, h: 2.8, yaw: 10, pitch: 6 },
  vasyuk: { at: [ISLAND[0] - 1.6, YP + 1.3, ISLAND[2] + 0.7], w: 6, h: 4.4, pitch: 6 },
  capa: { at: [CAPA[0], YP + 1.3, CAPA[2]], w: 3.4, h: 2.8, yaw: 18, pitch: 6 },
  nmtolpa: { at: [-14, YP + 1.6, Z_PLAZA - 3], w: 16, h: 9, yaw: 8, pitch: 8 },
  lasker: { at: [PARA[0], YP + 1.3, PARA[2]], w: 3.4, h: 3.0, yaw: 10, pitch: 6 },
  grig: { at: [PLANE[0] - 2, YP + 1.3, PLANE[2] + 2], w: 4.4, h: 3.8, yaw: 20, pitch: 6 },
  parachute: { at: [PARA[0], YP + 8, PARA[2]], w: 14, h: 14, yaw: 0, pitch: 0 },
  socks: { at: [PARA[0], YP + 0.3, PARA[2]], w: 1.4, h: 1.2, yaw: 20, pitch: 8 },
  horse: { at: [-30, YP + 1.4, Z_AVE + 2.2], w: 9, h: 6, yaw: 12, pitch: 8 },
}

export const newmoscow3d: Scene3D = {
  id: 'newmoscow',
  title: 'Нью-Москва',
  fov: 30,
  shadow: { center: [-6, YP, -20], size: 34 },
  cast: [OSTAP_DANDY, ODNOGLAZY, V_STARIK, V_UCHITEL, V_TOLSTYAK, CAPABLANCA, DAMA_RED, DAMA_PALE, MILITSIONER_SH, GRIGORIEV, ALEKHIN, LASKER, KONYUKH],
  beasts: [HORSE],
  defaultTime: 'day',
  times,
  liveViews: true,
  build(k) {
    const C = city(k)
    island(k)
    people(k, C, newmoscow3d.views)
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(newmoscow3d.hotspots)) k.ball(0.2, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
  },
  views,
  hotspots: {
    boards: [PAL.x - 1.8, YP + 0.9, PAL.z + PAL.d / 2 + 2.2],
    lifts: [PAL.x, YP + 20, PAL.z + PAL.d / 2 + 0.8],
    form: [CAPA[0] + 2.7, YP + 0.7, CAPA[2] + 1.3],
    socks: [PARA[0], YP + 0.2, PARA[2] + 0.6],
    parachute: [PARA[0], YP + 6, PARA[2]],
    horse: [-12, YP + 1.6, Z_AVE + 2.2],
  },
}
