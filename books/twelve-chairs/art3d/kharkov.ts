// Отец Федор в дороге — в объёме (глава XX «От Севильи до Гренады»): «Говорят, что видели его на станции Попасная,
// Донецких дорог. Бежал он по перрону с чайником кипятку…»; «Едет отец по России. Только письма жене пишет»;
// «писанное им в Харькове, на вокзале, своей жене в уездный город N».
//
// Четыре участка стоят по оси X далеко друг от друга, у каждого свой свет (время); тени идут вслед за камерой
// (parts/town.ts → cameraRig). Зритель всюду смотрит из +Z в −Z; переходы между участками — монтажным стыком (cut).
//   Зал (время day, x ≈ 0): зал ожидания харьковского вокзала в разрезе — высокие арочные окна на перрон,
//     где стоит товаро-пассажирский состав («Выезжаю через час товаро-пассажирским»); окошки кассы «КАСА · КАССА»,
//     расписание, часы, лавки с пассажирами (дядько в брыле — «центр Украинской республики»), буфет с самоваром;
//     за мраморным столиком отец Федор в синей косоворотке пишет письмо: лист, чернильница, стакан чаю,
//     утиный картуз на столе, корзинка у стула.
//   Попасная (время popas, x ≈ −100): степная станция — кирпичный вокзал с именем «ПОПАСНАЯ», будка «КИПЯТОК» с краном,
//     колокол, водокачка, на заднике терриконы и копры Донбасса; на ближнем пути — товаро-пассажирский
//     (зелёный вагон, теплушки, паровоз). Отец Федор набирает кипяток и бежит с чайником к вагону.
//   Площадь (время city, x ≈ 100): привокзальная площадь Харькова — фасад вокзала с башнями и часами, красные флаги,
//     «ХАРКІВ», каштаны, трамвай: «Здесь, в Харькове, совсем лето. Город шумный — центр Украинской республики».
//   Видения письма (время dream, x ≈ 200…290): студии-картинки того, о чём пишет отец Федор.
//
// Время: popas (Попасная, по умолчанию) · day (зал) · city (площадь) · dream (видения).
// Флаги:
//   fyodor = kub (у крана с чайником) | run (бежит по перрону к вагону) | board (на площадке вагона) — в Попасной;
//   train  = go — состав трогается и уходит вправо;
//   frame  = вид — кадр говорящего отца Федора: letter (лист письма крупно), okno, gorod, tram…;
//   vision = vinograd (дом № 34 на Виноградной) | bruns (у дома — подвода с мебелью: «увез с собою всю мебель») |
//            safe (Ипполит Матвеевич в тёмном коридоре у несгораемого шкафа) | zavod («свечной заводик», за ним —
//            Волга и Самара) | home (матушка, столовник Евстигнеев за обедом, летняя ряса на гвозде) |
//            ispoved (Клавдия Ивановна на смертном одре открывается батюшке) | chairs (двенадцать гостиных стульев,
//            в одном — брильянты) | lev («из-за угла с рыканьем человек на меня лезет, как лев»; рядом «бандит») |
//            razlom («Разломали мы стул — ничего там нету») | sram («всю правду в лицо выложил») | varf (Варфоломеич
//            даёт документы) | rostov («Новоросцемент» и главный почтамт) | pochta (окошко «до востребования») |
//            bull («Бык мычит от страсти») | rooster («Петух не находит себе места»).
// Эффекты: bell — третий звонок станционного колокола.
// Виды: wide, crowd, sign, kub, kettle, run, train, step (задник: терриконы); hall, write, letter, clock, okno, bufet,
//   passengers, rozklad, cap; gorod, tram; видения — по имени (vinograd, bruns, safe, zavod, home, ryasa, ispoved,
//   chairs, lev, razlom, sram, varf, rostov, pochta, bull, rooster). Вид fyodor пересчитывается по флагам.
// (Разработка: ?hotdbg — красные бусины на местах меток.)

import * as THREE from 'three'
import { beast, type Beast } from '../../../src/stage3d/beast'
import type { BeastLook } from '../../../src/stage3d/beast-parts'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Doll, type Pose } from '../../../src/stage3d/doll'
import { roof, type Flags, type Kit, type V3 } from '../../../src/stage3d/kit'
import { canvasTex, mud, planks, plaster, roofTin, signTex, softDisc, speckle, stains, wallpaper } from '../../../src/stage3d/textures'
import { FYODOR, FYODOR_COAT, FYODOR_SHIRT, IPPOLIT_BALD_COAT, IPPOLIT_BALD_HAT, KOROB, MATUSHKA, OSTAP_VEST } from './cast'
import { BARMAN, PASS_BABA, PASS_MUZHIK, PASS_NEPMAN, PORTER, STATIONMASTER } from './cast/ch04'
import { DYADKO, EVSTIGNEEV, FYODOR_SHIRT_CAP, KLAV_BED } from './cast/ch20'
import { CAB_HORSE } from './parts/cab'
import { arch, chairSet, hole, rep, room, sash, tm, wallX, wallZ } from './parts/cutaway'
import { chairMats, gambsChair } from './parts/gambs'
import { jewels, twinkle } from './parts/jewels'
import { basket, bundle, kettle } from './parts/luggage'
import { carriage, locomotive, rollCar, rollLoco, routeBoard, track } from './parts/rail'
import { drape, rod, soft, taper } from './parts/shapes'
import { board, cameraRig } from './parts/town'
import { tramCar } from './parts/tramcar'

const D2R = Math.PI / 180
const INK = '#1c1915'
const RED = '#c8321f'
const SERIF = "'Old Standard TT', Georgia, serif"
const SANS = "'Oswald Variable', 'Oswald', 'Arial Narrow', sans-serif"

const norm3 = (v: V3): V3 => {
  const l = Math.hypot(v[0], v[1], v[2])
  return [v[0] / l, v[1] / l, v[2] / l]
}

// ───────────── участки ─────────────

/** Солнце каждого времени. */
const SUN: Record<string, V3> = {
  popas: norm3([-0.55, 0.62, 0.56]),
  day: norm3([0.35, 0.75, -0.55]),
  city: norm3([0.5, 0.62, 0.6]),
  dream: norm3([0.2, 0.75, 0.6]),
}
/** Участки стоят по оси X далеко друг от друга: Попасная, зал (в нуле), площадь, видения. */
const XP = -100
const XS = 100
const XV = 200
const P0: V3 = [XP, 0, 0]
const S0: V3 = [XS, 0, 0]
const wP = (x: number, y: number, z: number): V3 => [P0[0] + x, P0[1] + y, P0[2] + z]
const wS = (x: number, y: number, z: number): V3 => [S0[0] + x, S0[1] + y, S0[2] + z]

// ───────────── Попасная: размеры ─────────────

/** Высота перрона, его края; ось ближнего пути и высота головки рельса. */
const PY = 0.5
const PL = { x0: -22, x1: 20, z0: -5.2, z1: 1.0 }
const TZ = 2.6
const RY = 0.32
/** Середина зелёного вагона в составе (последний вагон); будка «Кипяток»; доска с именем станции. */
const CAR_X = 11
const KUB = { x0: -6.6, x1: -3.4, z0: -5.0, z1: -3.2, h: 2.6, tap: -5.0 }
const NAME = { x: 0.9, z: 0.55 }
/** Отец Федор: у крана — бежит — у подножки вагона. */
const FY_KUB: [number, number] = [KUB.tap - 0.2, KUB.z1 + 0.62]
const FY_STEP: [number, number] = [CAR_X - 6.9, 0.55]

// ───────────── зал харьковского вокзала: размеры ─────────────

const H = { x0: -9, x1: 9, zb: -8, zf: 1.6, h: 7.2 }
const WIN_X = [-5.6, 0, 5.6]
const WIN = { y0: 1.25, w: 2.8, h: 5.0 }
/** Столик отца Федора (середина столешницы), его стул; буфет у правой стены. */
const TBL = { x: 3.4, z: -1.15, y: 0.76 }
const BUF = { x0: 6.6, x1: 7.4, z0: -7.2, z1: -3.0, h: 1.05 }

// ───────────── видения: студии ─────────────

const STUDIO = { w: 6.2, d: 4.2, h: 5.0 }
/** Студии видений — в ряд по оси X, через 9 м. */
const STUDIOS = ['vinograd', 'safe', 'zavod', 'home', 'ispoved', 'chairs', 'lev', 'varf', 'rostov', 'bull', 'rooster']
function studioAt(id: string): V3 {
  return [XV + STUDIOS.indexOf(id) * 9, 0, 0]
}
/** Кадр студии: середина её пола, сдвиг (x, y, z), размер. */
function vframe(id: string, dx = 0, dy = 1.5, dz = 0, w = 4.6, h = 3.4, o: { yaw?: number; pitch?: number } = {}): View3D {
  const a = studioAt(id)
  return { at: [a[0] + dx, a[1] + dy, a[2] + dz], w, h, yaw: o.yaw ?? 0, pitch: o.pitch ?? 6 }
}
/** Какая студия у какого видения (у разных видений бывает одна студия). */
const VISION_STUDIO: Record<string, string> = {
  vinograd: 'vinograd',
  bruns: 'vinograd',
  safe: 'safe',
  zavod: 'zavod',
  home: 'home',
  ispoved: 'ispoved',
  chairs: 'chairs',
  lev: 'lev',
  razlom: 'lev',
  sram: 'lev',
  varf: 'varf',
  rostov: 'rostov',
  pochta: 'rostov',
  bull: 'bull',
  rooster: 'rooster',
}

// ───────────── помощники ─────────────

function point(k: Kit, p: V3, color: string, power: number, dist: number, decay = 1.3, parent?: THREE.Object3D): THREE.PointLight {
  const l = new THREE.PointLight(new THREE.Color(color), power, dist, decay)
  l.position.set(...p)
  ;(parent ?? k.root).add(l)
  return l
}

function fit(ctx: CanvasRenderingContext2D, text: string, cx: number, cy: number, size: number, maxW: number, o: { weight?: number; color?: string; font?: string; italic?: boolean; align?: CanvasTextAlign } = {}): void {
  ctx.save()
  ctx.font = `${o.italic ? 'italic ' : ''}${o.weight ?? 700} ${size}px ${o.font ?? SANS}`
  ctx.textAlign = o.align ?? 'center'
  ctx.textBaseline = 'middle'
  const tw = ctx.measureText(text).width
  ctx.translate(cx, cy)
  ctx.scale(Math.min(1, maxW / Math.max(1, tw)), 1)
  ctx.fillStyle = o.color ?? INK
  ctx.fillText(text, 0, 0)
  ctx.restore()
}

/** Клуб пара или дыма (прозрачный спрайт) — двигает его сцена. */
function puff(color: string, parent: THREE.Object3D, opacity = 0.4): THREE.Sprite {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDisc(color), transparent: true, opacity, depthWrite: false }))
  s.scale.set(0.4, 0.4, 1)
  parent.add(s)
  return s
}

// ───────────── фактуры ─────────────

function brickTex(key: string, base: string): THREE.CanvasTexture {
  return canvasTex('khr-brick-' + key, 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#b8a68a'
    ctx.fillRect(0, 0, w, h)
    const c = new THREE.Color(base)
    for (let y = 0; y < h; y += 16)
      for (let x = (y / 16) % 2 ? -16 : 0; x < w; x += 32) {
        const k2 = 0.82 + rnd() * 0.3
        ctx.fillStyle = `rgb(${Math.round(c.r * 255 * k2)},${Math.round(c.g * 255 * k2)},${Math.round(c.b * 255 * k2)})`
        ctx.fillRect(x + 1, y + 1, 30, 14)
      }
    stains(ctx, w, h, rnd, 10, 0.25, 0.25)
    speckle(ctx, w, h, rnd, 1500, 0.1)
  })
}

/** Задник Попасной: ровная степь, терриконы, копры шахт, дымки, тополя у переезда. */
function steppeTex(): THREE.CanvasTexture {
  return canvasTex('khr-steppe', 2048, 512, (ctx, w, h, rnd) => {
    ctx.clearRect(0, 0, w, h)
    // дальняя степь — дымка
    ctx.fillStyle = 'rgba(168,160,132,0.75)'
    ctx.beginPath()
    ctx.moveTo(0, h)
    for (let x = 0; x <= w; x += 16) ctx.lineTo(x, h * 0.78 - Math.sin(x * 0.004) * 6 - rnd() * 4)
    ctx.lineTo(w, h)
    ctx.fill()
    // терриконы — тёмные конусы
    const cone = (x: number, base: number, wd: number, ht: number, col: string) => {
      ctx.fillStyle = col
      ctx.beginPath()
      ctx.moveTo(x - wd / 2, base)
      ctx.quadraticCurveTo(x - wd * 0.12, base - ht * 0.95, x, base - ht)
      ctx.quadraticCurveTo(x + wd * 0.12, base - ht * 0.95, x + wd / 2, base)
      ctx.fill()
    }
    for (const [x, wd, ht, c] of [
      [w * 0.08, 200, 64, 'rgba(56,50,46,0.9)'],
      [w * 0.27, 150, 46, 'rgba(72,66,58,0.85)'],
      [w * 0.62, 240, 80, 'rgba(48,44,40,0.92)'],
      [w * 0.86, 170, 54, 'rgba(66,60,54,0.88)'],
    ] as const)
      cone(x, h * 0.8, wd, ht, c)
    // копры: решётчатые башни со шкивами
    const kopr = (x: number, base: number, ht: number) => {
      ctx.strokeStyle = 'rgba(40,36,32,0.9)'
      ctx.lineWidth = 3
      ctx.beginPath()
      ctx.moveTo(x - 18, base)
      ctx.lineTo(x - 4, base - ht)
      ctx.lineTo(x + 4, base - ht)
      ctx.lineTo(x + 18, base)
      for (let i = 1; i < 6; i++) {
        const y = base - (ht * i) / 6
        const dx = 18 - (14 * i) / 6
        ctx.moveTo(x - dx, y)
        ctx.lineTo(x + dx, y)
      }
      ctx.moveTo(x - 4, base - ht)
      ctx.lineTo(x + 30, base)
      ctx.stroke()
      ctx.beginPath()
      ctx.arc(x, base - ht - 6, 8, 0, Math.PI * 2)
      ctx.stroke()
      ctx.fillStyle = 'rgba(48,42,38,0.9)'
      ctx.fillRect(x - 26, base - 36, 52, 36)
      ctx.fillRect(x + 30, base - 80, 9, 80)
    }
    kopr(w * 0.44, h * 0.8, 110)
    kopr(w * 0.74, h * 0.8, 90)
    // дымки из труб
    for (const x of [w * 0.44 + 34, w * 0.74 + 34]) {
      for (let i = 0; i < 6; i++) {
        ctx.fillStyle = `rgba(110,104,96,${0.35 - i * 0.05})`
        ctx.beginPath()
        ctx.ellipse(x + i * 22, h * 0.8 - 90 - i * 16, 14 + i * 6, 9 + i * 3, 0, 0, Math.PI * 2)
        ctx.fill()
      }
    }
    // тополя
    for (let i = 0; i < 9; i++) {
      const x = w * (0.15 + rnd() * 0.75)
      ctx.fillStyle = 'rgba(74,82,60,0.8)'
      ctx.beginPath()
      ctx.ellipse(x, h * 0.8 - 40, 9, 42, 0, 0, Math.PI * 2)
      ctx.fill()
    }
    // ближняя полоса степи
    ctx.fillStyle = 'rgba(140,128,96,0.95)'
    ctx.beginPath()
    ctx.moveTo(0, h)
    for (let x = 0; x <= w; x += 24) ctx.lineTo(x, h * 0.86 - rnd() * 5)
    ctx.lineTo(w, h)
    ctx.fill()
  })
}

/** Задник за перроном харьковского вокзала: пакгаузы, водокачка, депо, крыши. */
function depotTex(): THREE.CanvasTexture {
  return canvasTex('khr-depot', 2048, 512, (ctx, w, h, rnd) => {
    ctx.clearRect(0, 0, w, h)
    ctx.fillStyle = 'rgba(150,140,124,0.8)'
    ctx.beginPath()
    ctx.moveTo(0, h)
    for (let x = 0; x <= w; x += 40) ctx.lineTo(x, h * 0.62 - rnd() * 40)
    ctx.lineTo(w, h)
    ctx.fill()
    // пакгаузы с двускатными крышами
    for (let i = 0; i < 7; i++) {
      const x = 60 + i * 290 + rnd() * 40
      const ww = 180 + rnd() * 60
      ctx.fillStyle = 'rgba(112,92,76,0.95)'
      ctx.fillRect(x, h * 0.6, ww, h * 0.4)
      ctx.fillStyle = 'rgba(80,84,80,0.95)'
      ctx.beginPath()
      ctx.moveTo(x - 8, h * 0.6)
      ctx.lineTo(x + ww / 2, h * 0.5)
      ctx.lineTo(x + ww + 8, h * 0.6)
      ctx.fill()
      ctx.fillStyle = 'rgba(40,34,30,0.9)'
      for (let d = 0; d < 3; d++) ctx.fillRect(x + 20 + d * (ww / 3), h * 0.72, ww / 5, h * 0.28)
    }
    // водокачка
    const wx = w * 0.7
    ctx.fillStyle = 'rgba(120,80,60,0.95)'
    ctx.fillRect(wx - 34, h * 0.3, 68, h * 0.7)
    ctx.fillStyle = 'rgba(90,70,56,0.95)'
    ctx.fillRect(wx - 46, h * 0.2, 92, h * 0.12)
    ctx.beginPath()
    ctx.moveTo(wx - 52, h * 0.2)
    ctx.lineTo(wx, h * 0.1)
    ctx.lineTo(wx + 52, h * 0.2)
    ctx.fill()
    // заводские трубы с дымом
    for (const x of [w * 0.18, w * 0.42]) {
      ctx.fillStyle = 'rgba(96,70,58,0.95)'
      ctx.fillRect(x, h * 0.18, 22, h * 0.6)
      for (let i = 0; i < 5; i++) {
        ctx.fillStyle = `rgba(120,116,108,${0.4 - i * 0.07})`
        ctx.beginPath()
        ctx.ellipse(x + 11 + i * 26, h * 0.14 - i * 12, 16 + i * 8, 10 + i * 3, 0, 0, Math.PI * 2)
        ctx.fill()
      }
    }
  })
}

/** Задник площади: харьковские дома, колокольня Успенского собора, купола, Госпром в лесах. */
function cityTex(): THREE.CanvasTexture {
  return canvasTex('khr-city', 2048, 512, (ctx, w, h, rnd) => {
    ctx.clearRect(0, 0, w, h)
    ctx.fillStyle = 'rgba(160,150,132,0.75)'
    ctx.beginPath()
    ctx.moveTo(0, h)
    for (let x = 0; x <= w; x += 30) ctx.lineTo(x, h * 0.6 - rnd() * 60 - (x % 150 === 0 ? 30 : 0))
    ctx.lineTo(w, h)
    ctx.fill()
    // колокольня
    const bx = w * 0.3
    ctx.fillStyle = 'rgba(196,186,166,0.95)'
    ctx.fillRect(bx - 26, h * 0.2, 52, h * 0.8)
    ctx.fillRect(bx - 18, h * 0.08, 36, h * 0.14)
    ctx.fillStyle = 'rgba(206,172,90,0.95)'
    ctx.beginPath()
    ctx.ellipse(bx, h * 0.08, 16, 22, 0, Math.PI, 0)
    ctx.fill()
    ctx.fillRect(bx - 1.5, h * 0.0, 3, h * 0.06)
    // купола собора
    for (const [x, r] of [
      [w * 0.52, 30],
      [w * 0.49, 16],
      [w * 0.55, 16],
    ] as const) {
      ctx.fillStyle = 'rgba(190,180,160,0.95)'
      ctx.fillRect(x - r * 0.7, h * 0.4, r * 1.4, h * 0.6)
      ctx.fillStyle = 'rgba(206,172,90,0.95)'
      ctx.beginPath()
      ctx.ellipse(x, h * 0.4, r, r * 1.2, 0, Math.PI, 0)
      ctx.fill()
    }
    // строящийся Госпром: бетонные уступы в лесах
    const gx = w * 0.78
    ctx.fillStyle = 'rgba(170,166,156,0.95)'
    for (const [dx, ht, wd] of [
      [-120, 0.35, 90],
      [-30, 0.18, 80],
      [50, 0.28, 90],
      [130, 0.42, 70],
    ] as const)
      ctx.fillRect(gx + dx, h * ht, wd, h * (1 - ht))
    ctx.strokeStyle = 'rgba(90,80,70,0.7)'
    ctx.lineWidth = 1.5
    for (let x = gx - 120; x < gx + 200; x += 12) {
      ctx.beginPath()
      ctx.moveTo(x, h * 0.18)
      ctx.lineTo(x, h)
      ctx.stroke()
    }
    for (let y = h * 0.2; y < h; y += 16) {
      ctx.beginPath()
      ctx.moveTo(gx - 120, y)
      ctx.lineTo(gx + 200, y)
      ctx.stroke()
    }
    // ближние крыши
    ctx.fillStyle = 'rgba(96,90,80,0.97)'
    ctx.beginPath()
    ctx.moveTo(0, h)
    for (let x = 0; x <= w; x += 44) ctx.lineTo(x, h * 0.8 - rnd() * 30)
    ctx.lineTo(w, h)
    ctx.fill()
  })
}

/** Лист письма: «Голубушка моя, Катерина Александровна!» — строчки рукой отца Федора. */
function letterTex(): THREE.CanvasTexture {
  return canvasTex('khr-letter', 512, 640, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#efe6cc'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = 'rgba(120,140,170,0.35)'
    ctx.lineWidth = 1
    for (let y = 70; y < h - 20; y += 34) {
      ctx.beginPath()
      ctx.moveTo(24, y)
      ctx.lineTo(w - 24, y)
      ctx.stroke()
    }
    const lines = [
      'Голубушка моя,',
      'Катерина Александровна!',
      'Весьма перед тобою виноват.',
      'Бросил тебя, бедную, одну',
      'в такое время. Должен тебе',
      'все рассказать. Ты меня поймешь',
      'и, можно надеяться, согласишься.',
      'Теперь читай внимательно.',
      'Мы скоро заживем иначе…',
      'Помнишь, я тебе говорил',
      'про свечной заводик…',
      'Я ищу клад.',
      '',
      '',
      '',
      '',
    ]
    lines.forEach((t, i) => {
      if (!t) return
      fit(ctx, t, i < 2 ? w / 2 : 40, 62 + i * 34, i < 2 ? 30 : 25, w - 70, { font: SERIF, italic: true, weight: 400, color: '#2a2440', align: i < 2 ? 'center' : 'left' })
    })
    // недописанные строчки — каракули
    ctx.strokeStyle = 'rgba(42,36,64,0.7)'
    ctx.lineWidth = 1.6
    for (let i = 12; i < 16; i++) {
      ctx.beginPath()
      let x = 40
      const y = 60 + i * 34
      ctx.moveTo(x, y)
      while (x < w - 60 - (i === 15 ? 220 : 0)) {
        x += 6 + rnd() * 6
        ctx.lineTo(x, y + (rnd() - 0.5) * 8)
      }
      ctx.stroke()
    }
    // клякса
    ctx.fillStyle = 'rgba(30,26,60,0.85)'
    ctx.beginPath()
    ctx.ellipse(w * 0.72, h * 0.84, 10, 7, 0.4, 0, Math.PI * 2)
    ctx.fill()
    stains(ctx, w, h, rnd, 4, 0.08, 0.3)
  })
}

/** Циферблат вокзальных часов: римские цифры, без десяти пять. */
function clockTex(key: string): THREE.CanvasTexture {
  return canvasTex('khr-clock-' + key, 256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#f2ead2'
    ctx.beginPath()
    ctx.arc(w / 2, h / 2, w / 2 - 2, 0, Math.PI * 2)
    ctx.fill()
    ctx.strokeStyle = INK
    ctx.lineWidth = 6
    ctx.stroke()
    const R = ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI']
    R.forEach((t, i) => {
      const a = (i / 12) * Math.PI * 2 - Math.PI / 2
      fit(ctx, t, w / 2 + Math.cos(a) * 96, h / 2 + Math.sin(a) * 96, 22, 40, { font: SERIF, color: INK })
    })
    const hand = (a: number, len: number, wd: number) => {
      ctx.save()
      ctx.translate(w / 2, h / 2)
      ctx.rotate(a)
      ctx.fillStyle = INK
      ctx.fillRect(-wd / 2, -len, wd, len + 12)
      ctx.restore()
    }
    hand((4.83 / 12) * Math.PI * 2, 58, 8)
    hand((50 / 60) * Math.PI * 2, 88, 5)
    ctx.beginPath()
    ctx.arc(w / 2, h / 2, 8, 0, Math.PI * 2)
    ctx.fill()
  })
}

/** Расписание на двух языках: «РОЗКЛАД РУХУ ПОТЯГІВ · РАСПИСАНИЕ ДВИЖЕНИЯ ПОЕЗДОВ». */
function rozkladTex(): THREE.CanvasTexture {
  return canvasTex('khr-rozklad', 384, 320, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#ece4cc'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = INK
    ctx.lineWidth = 4
    ctx.strokeRect(6, 6, w - 12, h - 12)
    fit(ctx, 'РОЗКЛАД РУХУ ПОТЯГІВ', w / 2, 30, 24, w - 30, { color: INK })
    fit(ctx, 'РАСПИСАНИЕ ДВИЖЕНИЯ ПОЕЗДОВ', w / 2, 56, 18, w - 30, { color: INK, weight: 500 })
    ctx.fillStyle = INK
    ctx.fillRect(14, 70, w - 28, 2)
    const rows: [string, string, boolean][] = [
      ['Москва · скорый № 2', '9-15', false],
      ['Севастополь · почт.', '11-40', false],
      ['Киев · пасс.', '14-05', false],
      ['Ростов-на-Дону · тов.-пасс.', '17-50', true],
      ['Полтава · пасс.', '19-30', false],
      ['Донбасс · Попасная', '22-10', false],
    ]
    rows.forEach(([a, b, mark], i) => {
      const y = 100 + i * 36
      fit(ctx, a, 24, y, 20, 250, { align: 'left', weight: mark ? 700 : 500, color: mark ? RED : INK, font: SERIF })
      fit(ctx, b, w - 50, y, 22, 70, { weight: 700, color: mark ? RED : INK })
    })
    stains(ctx, w, h, rnd, 6, 0.15, 0.3)
  })
}

/** Фасад привокзального здания: ряды арочных окон, руст первого этажа, тяги. */
function facadeTex(key: string, floors: number, cols: number): THREE.CanvasTexture {
  return canvasTex('khr-fac-' + key, 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#d8ccb0'
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 12, 0.18, 0.35)
    const fh = h / floors
    const cw = w / cols
    for (let f = 0; f < floors; f++) {
      const y0 = f * fh
      if (f === floors - 1) {
        // руст
        ctx.fillStyle = 'rgba(80,66,50,0.25)'
        for (let y = y0; y < h; y += 18) ctx.fillRect(0, y, w, 2)
      }
      ctx.fillStyle = 'rgba(255,250,236,0.45)'
      ctx.fillRect(0, y0 + fh - 8, w, 6)
      for (let c = 0; c < cols; c++) {
        const x = c * cw + cw * 0.24
        const ww = cw * 0.52
        const top = y0 + fh * 0.22
        const bot = y0 + fh * 0.86
        ctx.fillStyle = 'rgba(250,244,230,0.9)'
        ctx.beginPath()
        ctx.moveTo(x - 5, bot)
        ctx.lineTo(x - 5, top + ww / 2)
        ctx.arc(x + ww / 2, top + ww / 2, ww / 2 + 5, Math.PI, 0)
        ctx.lineTo(x + ww + 5, bot)
        ctx.fill()
        ctx.fillStyle = rnd() < 0.2 ? '#4a463e' : '#2c3034'
        ctx.beginPath()
        ctx.moveTo(x, bot - 4)
        ctx.lineTo(x, top + ww / 2)
        ctx.arc(x + ww / 2, top + ww / 2, ww / 2, Math.PI, 0)
        ctx.lineTo(x + ww, bot - 4)
        ctx.fill()
        ctx.fillStyle = 'rgba(250,244,230,0.85)'
        ctx.fillRect(x + ww / 2 - 2, top + 4, 4, bot - top - 8)
        ctx.fillRect(x, top + ww * 0.9, ww, 3)
      }
    }
    speckle(ctx, w, h, rnd, 3000, 0.08)
  })
}

/** Пол зала: метлахская плитка «в шахматку» с бордюром. */
function tileTex(): THREE.CanvasTexture {
  return canvasTex('khr-tile', 256, 256, (ctx, w, h, rnd) => {
    const n = 8
    const s = w / n
    for (let y = 0; y < n; y++)
      for (let x = 0; x < n; x++) {
        const dark = (x + y) % 2 === 0
        const v = (dark ? 110 : 200) + rnd() * 14
        ctx.fillStyle = dark ? `rgb(${v},${v * 0.72},${v * 0.6})` : `rgb(${v},${v * 0.95},${v * 0.86})`
        ctx.fillRect(x * s, y * s, s, s)
      }
    ctx.strokeStyle = 'rgba(40,30,20,0.25)'
    for (let i = 0; i <= n; i++) {
      ctx.beginPath()
      ctx.moveTo(i * s, 0)
      ctx.lineTo(i * s, h)
      ctx.moveTo(0, i * s)
      ctx.lineTo(w, i * s)
      ctx.stroke()
    }
    stains(ctx, w, h, rnd, 8, 0.16, 0.3)
  })
}

// ───────────── материалы ─────────────

interface Mats {
  wood: THREE.Material
  woodD: THREE.Material
  iron: THREE.Material
  brass: THREE.Material
  white: THREE.Material
  paper: THREE.Material
  glass: THREE.Material
  red: THREE.Material
  cloth: THREE.Material
}

function mats(k: Kit): Mats {
  return {
    wood: k.mat('#7a5634', { rough: 0.7 }),
    woodD: k.mat('#3e2a1c', { rough: 0.65 }),
    iron: k.mat('#2a2826', { rough: 0.5, metal: 0.5 }),
    brass: k.mat('#c9a24a', { rough: 0.3, metal: 0.85 }),
    white: k.mat('#ece4d2', { rough: 0.85 }),
    paper: k.mat('#efe6cc', { rough: 0.95 }),
    glass: k.mat('#c8d8dc', { rough: 0.08, metal: 0.1, transparent: true, opacity: 0.22 }),
    red: k.mat(RED, { rough: 0.6 }),
    cloth: k.mat('#ece6d6', { rough: 1 }),
  }
}

/** Венский стул: гнутые ножки, круглое сиденье, спинка-кольцо. */
function bentChair(k: Kit, parent: THREE.Object3D, x: number, z: number, ry: number, m: THREE.Material): THREE.Group {
  const c = k.group(x, 0, z, { parent, ry })
  k.cyl(0.2, 0.2, 0.03, m, 0, 0.44, 0, { parent: c, seg: 18 })
  for (const a of [45, 135, 225, 315]) {
    const lx = Math.sin(a * D2R) * 0.15
    const lz = Math.cos(a * D2R) * 0.15
    k.tube([[lx, 0.44, lz], [lx * 1.15, 0.2, lz * 1.15], [lx * 1.3, 0, lz * 1.3]], 0.013, m, { parent: c })
  }
  k.tube([[-0.15, 0.45, -0.12], [-0.17, 0.75, -0.17], [0, 0.92, -0.2], [0.17, 0.75, -0.17], [0.15, 0.45, -0.12]], 0.015, m, { parent: c, seg: 30 })
  return c
}

/** Круглый столик с мраморной доской на чугунной ножке. */
function marbleTable(k: Kit, parent: THREE.Object3D, x: number, z: number, r = 0.38): THREE.Group {
  const t = k.group(x, 0, z, { parent })
  const cast = k.mat('#1e1c1a', { rough: 0.5, metal: 0.4 })
  k.cyl(r, r, 0.04, k.mat('#e4dfd4', { rough: 0.3 }), 0, 0.72, 0, { parent: t, seg: 26 })
  k.cyl(0.04, 0.05, 0.7, cast, 0, 0.02, 0, { parent: t })
  k.cyl(0.24, 0.26, 0.04, cast, 0, 0, 0, { parent: t, seg: 18 })
  return t
}

/** Деревянная вокзальная скамья с высокой спинкой (длина len, вдоль X, лицом к +Z). */
function bench(k: Kit, parent: THREE.Object3D, x: number, z: number, len: number, M: Mats, ry = 0): THREE.Group {
  const b = k.group(x, 0, z, { parent, ry })
  for (let i = 0; i < 3; i++) k.box(len, 0.035, 0.12, M.wood, 0, 0.44, -0.16 + i * 0.13, { parent: b })
  for (let i = 0; i < 4; i++) k.box(len, 0.1, 0.03, M.wood, 0, 0.55 + i * 0.14, -0.24, { parent: b })
  for (const s of [-1, 0, 1]) {
    const lx = s * (len / 2 - 0.08)
    k.box(0.06, 0.44, 0.42, M.woodD, lx, 0, -0.03, { parent: b })
    k.box(0.06, 0.62, 0.05, M.woodD, lx, 0.44, -0.26, { parent: b, rx: -6 })
    k.box(0.06, 0.04, 0.44, M.woodD, lx, 0.64, -0.03, { parent: b })
  }
  return b
}

// ───────────── Попасная ─────────────

interface Popas {
  g: THREE.Group
  train: THREE.Group
  car: ReturnType<typeof carriage>
  loco: ReturnType<typeof locomotive>
  bell: THREE.Group
  steam: THREE.Sprite[]
  smoke: THREE.Sprite[]
}

/** Теплушка: дощатый кузов на двух осях, раздвижная дверь, крыша. x — середина, y = 0 — головка рельса. */
function teplushka(k: Kit, parent: THREE.Object3D, x: number, body: THREE.Material, roofM: THREE.Material, iron: THREE.Material): void {
  const c = k.group(x, 0, 0, { parent })
  k.box(7.2, 2.6, 2.7, body, 0, 1.05, 0, { parent: c })
  k.box(7.4, 0.12, 2.9, roofM, 0, 3.65, 0, { parent: c })
  k.box(7.3, 0.3, 2.4, iron, 0, 0.75, 0, { parent: c })
  k.box(1.6, 2.1, 0.05, k.mat('#5a3e2c', { rough: 0.85 }), 0.6, 1.25, 1.36, { parent: c })
  k.box(1.7, 0.08, 0.06, iron, 0.6, 3.35, 1.38, { parent: c })
  for (const s of [-1, 1]) k.box(0.18, 2.4, 0.04, k.mat('#4a3220', { rough: 0.8 }), s * 3.4, 1.15, 1.37, { parent: c })
  // окошко-люк под крышей
  k.box(0.5, 0.3, 0.04, k.mat('#1c1814', { rough: 1 }), -2.4, 2.9, 1.37, { parent: c })
  for (const wx of [-2.2, 2.2])
    for (const s of [-1, 1]) {
      const w = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.1, 14), iron)
      w.rotation.x = Math.PI / 2
      w.position.set(wx, 0.46, s * 0.76)
      c.add(w)
    }
  // буфера
  for (const sx of [-1, 1]) for (const sz of [-0.6, 0.6]) k.cyl(0.12, 0.12, 0.22, iron, sx * 3.75, 0.95, sz, { parent: c, rz: 90 })
}

function popasnaya(k: Kit, M: Mats): Popas {
  const g = k.group(P0[0], P0[1], P0[2])
  const st = k.group(0, 0, 0, { parent: g })
  // земля и задник
  k.plane(95, 76, k.texN(mud(), 15, 12, { rough: 1 }), -2, -0.02, -10, { parent: st, rx: -90, receive: true })
  k.plane(95, 40, k.glow('#ffffff', 1, steppeTex()), -2, 12, -48, { parent: g })
  // перрон: дощатый настил, кирпичная стенка к путям, белая кромка
  const plank = k.texN(planks('#8a7458', { dir: 'h', n: 10, worn: 0.8, key: 'khr-perron' }), (PL.x1 - PL.x0) / 3, 2, { rough: 0.95 })
  const brick = k.texN(brickTex('pop', '#86614e'), 14, 0.5, { rough: 1 })
  k.box(PL.x1 - PL.x0, PY, PL.z1 - PL.z0, plank, (PL.x0 + PL.x1) / 2, 0, (PL.z0 + PL.z1) / 2, { parent: st })
  k.box(PL.x1 - PL.x0, PY + 0.02, 0.1, brick, (PL.x0 + PL.x1) / 2, -0.02, PL.z1 + 0.06, { parent: st })
  k.box(PL.x1 - PL.x0, 0.03, 0.3, k.mat('#d8d2c0', { rough: 0.9 }), (PL.x0 + PL.x1) / 2, PY, PL.z1 - 0.15, { parent: st, cast: false })
  // ближний путь
  g.add(track(k, -60, 70, TZ, RY))
  // вокзал: кирпич с белыми тягами, двускатная крыша
  const vg = k.group(-12.5, 0, -8.26, { parent: st })
  const vb = k.texN(brickTex('vok', '#94705a'), 4, 2, { rough: 0.95 })
  k.box(10, 5.0, 6, vb, 0, 0, 0, { parent: vg })
  k.box(10.3, 0.25, 6.3, M.white, 0, 4.9, 0, { parent: vg })
  k.box(10.2, 0.18, 6.2, M.white, 0, 0.0, 0, { parent: vg })
  k.box(10.1, 0.12, 0.08, M.white, 0, 3.2, 3.02, { parent: vg, cast: false })
  roof(k, 10, 6, 2.0, k.texN(roofTin('#6a4a3a'), 3, 2, { rough: 0.7, metal: 0.3 }), -5.0, 5.15, 3.0, { parent: vg })
  // окна с белыми наличниками и полукруглым верхом, дверь
  const winM = k.mat('#2c3236', { rough: 0.25, metal: 0.3 })
  for (const wx of [-3.8, -2.0, 2.0, 3.8]) {
    k.box(1.05, 1.9, 0.08, M.white, wx, 1.3, 3.0, { parent: vg })
    k.box(0.85, 1.7, 0.05, winM, wx, 1.4, 3.04, { parent: vg, cast: false })
    k.box(0.05, 1.7, 0.03, M.white, wx, 1.4, 3.08, { parent: vg, cast: false })
    k.box(0.85, 0.05, 0.03, M.white, wx, 2.4, 3.08, { parent: vg, cast: false })
  }
  k.box(1.5, 2.7, 0.1, M.white, 0, 0, 3.0, { parent: vg })
  k.box(1.25, 2.55, 0.06, k.mat('#4a3a2c', { rough: 0.7 }), 0, 0.0, 3.06, { parent: vg })
  board(k, signTex('khr-popas-big', 4.6, 0.8, [{ text: 'ПОПАСНАЯ', size: 0.52, ls: 0.2, serif: true, color: INK }], { bg: '#ece4cc', border: INK, worn: 0.35 }), 4.2, 0.72, 0, 3.75, 3.08, { parent: vg, frame: '#2a2420' })
  board(k, signTex('khr-donetsk', 3.0, 0.4, [{ text: 'ДОНЕЦКИЕ ЖЕЛ. ДОР.', size: 0.24, ls: 0.12, color: INK }], { bg: '#ece4cc', worn: 0.3 }), 2.4, 0.3, 0, 3.08, 3.06, { parent: vg, frame: '#2a2420' })
  // скамья у стены вокзала
  bench(k, st, -16.0, -4.75, 2.6, M)
  // будка «КИПЯТОК»: кирпич, жестяная крыша, кран, ведро, окошко с медным кубом
  const kg = k.group((KUB.x0 + KUB.x1) / 2, PY, (KUB.z0 + KUB.z1) / 2, { parent: st })
  const kw = KUB.x1 - KUB.x0
  const kd = KUB.z1 - KUB.z0
  k.box(kw, KUB.h, kd, k.texN(brickTex('kub', '#8a6450'), 1.4, 1, { rough: 1 }), 0, 0, 0, { parent: kg })
  k.box(kw + 0.4, 0.12, kd + 0.5, k.texN(roofTin('#5a3a2e'), 2, 1, { rough: 0.7, metal: 0.25 }), 0, KUB.h, 0.1, { parent: kg, rx: 4 })
  board(k, signTex('khr-kipyatok', 2.6, 0.5, [{ text: 'КИПЯТОК', size: 0.36, color: RED, ls: 0.22 }], { bg: '#efe6d0', border: INK, worn: 0.5 }), 2.4, 0.46, 0, KUB.h - 0.32, kd / 2 + 0.05, { parent: kg })
  k.cyl(0.03, 0.03, 0.26, M.brass, KUB.tap - (KUB.x0 + KUB.x1) / 2, 0.86, kd / 2 + 0.12, { parent: kg, rx: 90 })
  k.cyl(0.02, 0.02, 0.12, M.brass, KUB.tap - (KUB.x0 + KUB.x1) / 2, 0.74, kd / 2 + 0.24, { parent: kg })
  k.box(0.22, 0.04, 0.22, M.iron, KUB.tap - (KUB.x0 + KUB.x1) / 2, 0.42, kd / 2 + 0.24, { parent: kg })
  k.box(0.05, 0.42, 0.05, M.iron, KUB.tap - (KUB.x0 + KUB.x1) / 2 - 0.09, 0, kd / 2 + 0.24, { parent: kg })
  const kioskTex = canvasTex('khr-kub-in', 128, 96, (ctx, w, h) => {
    const gr = ctx.createRadialGradient(w * 0.5, h * 0.4, 4, w * 0.5, h * 0.5, w * 0.7)
    gr.addColorStop(0, '#ffe2a8')
    gr.addColorStop(1, '#a8682a')
    ctx.fillStyle = gr
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = 'rgba(60,30,12,0.85)'
    ctx.fillRect(30, 34, 46, 62)
    ctx.beginPath()
    ctx.ellipse(53, 34, 23, 8, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillRect(48, 12, 10, 22)
  })
  k.plane(0.9, 0.62, k.glow('#ffffff', 1, kioskTex), 0.85, 1.35, kd / 2 + 0.006, { parent: kg })
  k.box(0.98, 0.05, 0.06, M.white, 0.85, 1.02, kd / 2 + 0.02, { parent: kg, cast: false })
  // труба будки — из неё пар
  k.cyl(0.12, 0.12, 0.9, M.iron, -0.9, KUB.h, -0.2, { parent: kg })
  // станционный колокол на кронштейне у двери вокзала
  const bellArm = k.group(-10.9, 2.6, -5.1, { parent: g })
  k.box(0.6, 0.05, 0.05, M.iron, 0.3, 0, 0, { parent: bellArm })
  const bell = k.group(0.5, -0.02, 0, { parent: bellArm })
  k.lathe([[0.001, 0], [0.06, 0], [0.09, -0.05], [0.12, -0.18], [0.15, -0.24], [0.001, -0.22]], k.mat('#b8903a', { rough: 0.3, metal: 0.85 }), 0, 0, 0, { parent: bell })
  k.tube([[0, -0.2, 0.02], [0.04, -0.6, 0.06], [0.02, -1.0, 0.08]], 0.006, k.mat('#6a5a40', { rough: 1 }), { parent: bell, cast: false })
  // доска с именем станции на столбах у края перрона
  const sg = k.group(NAME.x, PY, NAME.z, { parent: st })
  for (const dx of [-1.6, 1.6]) k.box(0.1, 3.3, 0.1, M.iron, dx, 0, 0, { parent: sg })
  board(k, signTex('khr-popas-name', 3.4, 0.8, [{ text: 'ПОПАСНАЯ', size: 0.5, color: INK, ls: 0.18, serif: true }], { bg: '#efe6d0', border: INK, worn: 0.4 }), 3.2, 0.76, 0, 2.86, 0.06, { parent: sg, frame: '#1c1915' })
  // фонари на перроне
  for (const x of [-6.5, 3.0, 13.0]) {
    const lg = k.group(x, PY, PL.z0 + 0.6, { parent: st })
    k.cyl(0.07, 0.11, 3.0, M.iron, 0, 0, 0, { parent: lg, seg: 10 })
    k.box(0.5, 0.04, 0.04, M.iron, 0, 2.95, 0, { parent: lg })
    k.cyl(0.13, 0.09, 0.36, k.mat('#e8e0c8', { rough: 0.3 }), 0, 3.04, 0, { parent: lg, seg: 6 })
    k.cyl(0.02, 0.2, 0.18, M.iron, 0, 3.4, 0, { parent: lg, seg: 6 })
  }
  // водокачка за станцией
  const wt = k.group(13, 0, -18, { parent: st })
  k.cyl(2.2, 2.4, 7.0, k.texN(brickTex('wt', '#8e6652'), 4, 3, { rough: 1 }), 0, 0, 0, { parent: wt, seg: 18 })
  k.cyl(2.7, 2.7, 2.4, k.texN(planks('#6a5440', { dir: 'v', n: 30, worn: 0.6, key: 'khr-wt' }), 3, 1, { rough: 0.9 }), 0, 7.0, 0, { parent: wt, seg: 20 })
  k.cyl(0.2, 3.0, 1.4, k.texN(roofTin('#5a4a40'), 2, 1, { rough: 0.7, metal: 0.3 }), 0, 9.4, 0, { parent: wt, seg: 20 })
  // телеграфные столбы вдоль путей
  for (let x = -36; x <= 4; x += 13) {
    k.cyl(0.08, 0.12, 7, k.mat('#3b3129', { rough: 1 }), x, 0, -15, { parent: st, seg: 6 })
    k.box(1.4, 0.1, 0.1, k.mat('#3b3129', { rough: 1 }), x, 6.4, -15, { parent: st })
  }
  // мешки и узлы на перроне
  bundle(k, st, -14.6, PY, -4.1, '#9a8460', 0.26)
  bundle(k, st, -14.0, PY, -3.7, '#6a5a48', 0.22)
  k.bake(st)

  // ── товаро-пассажирский: зелёный вагон (последний), две теплушки, паровоз с тендером ──
  const train = k.group(0, RY, TZ, { parent: g })
  const car = carriage(k, { parent: train, color: '#4e6e50' })
  car.root.position.x = CAR_X
  routeBoard(k, car.root, 'khr-route', 'ХАРЬКОВ — РОСТОВ')
  const teplM = k.texN(planks('#7a4a32', { dir: 'v', n: 24, worn: 0.8, key: 'khr-tepl' }), 3, 1, { rough: 0.9 })
  const roofM = k.texN(roofTin('#4a4440'), 3, 1, { rough: 0.7, metal: 0.3 })
  teplushka(k, train, CAR_X + 11.2, teplM, roofM, M.iron)
  teplushka(k, train, CAR_X + 18.9, teplM, roofM, M.iron)
  const loco = locomotive(k, train)
  loco.root.position.x = CAR_X + 34.3
  // пар над будкой «Кипяток», дым паровоза
  const steam = Array.from({ length: 6 }, () => puff('#f2eee6', g, 0.35))
  const smoke = Array.from({ length: 8 }, () => puff('#4a4440', g, 0.45))
  return { g, train, car, loco, bell, steam, smoke }
}

// ───────────── зал ожидания харьковского вокзала ─────────────

interface Hall {
  sun: THREE.Mesh[]
}

function hall(k: Kit, M: Mats): Hall {
  const g = k.group()
  const wallM = tm(k, rep(plaster('#d8ccb0', { worn: 0.4, key: 'khr-hall' }), 1 / 3, 1 / 3), { rough: 0.95 })
  const core = k.mat('#c8bca0', { rough: 0.95 })
  const backHoles = WIN_X.map((x) => arch(x - WIN.w / 2, WIN.y0, WIN.w, WIN.h))
  const kassaHoles = [hole(-6.2, 1.15, 0.7, 0.7), hole(-4.4, 1.15, 0.7, 0.7)]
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
      floor: tm(k, rep(tileTex(), 1 / 2.4), { rough: 0.6 }),
      ceil: k.mat('#e6dcc6', { rough: 0.95 }),
      back: backHoles,
      left: kassaHoles,
      dado: { h: 1.25, m: k.texN(planks('#5a3e28', { dir: 'v', n: 18, worn: 0.5, key: 'khr-dado' }), 8, 1, { rough: 0.6 }) },
      trim: M.white,
      base: M.woodD,
    },
    g,
  )
  // сердцевина стен с теми же проёмами
  wallX(k, H.x0 - 0.5, H.x1 + 0.5, H.zb, 0.5, 0, H.h + 0.4, core, backHoles, g)
  wallZ(k, H.x0 - 0.5, 0.5, H.zb - 0.5, H.zf, 0, H.h + 0.4, core, kassaHoles, g)
  wallZ(k, H.x1, 0.5, H.zb - 0.5, H.zf, 0, H.h + 0.4, core, [], g)
  // переплёты арочных окон
  const frame = k.mat('#e8e0cc', { rough: 0.7 })
  for (const x of WIN_X) sash(k, x, WIN.y0, WIN.w, WIN.h, H.zb, 0.5, frame, M.glass, g, { arch: true, cols: 3, rows: 4 })
  // пилястры между окнами
  for (const x of [-8.3, -2.8, 2.8, 8.3]) k.box(0.7, H.h - 0.4, 0.14, M.white, x, 0, H.zb + 0.12, { parent: g })
  // за окошками кассы — тёмная комнатка кассира, над ними — «КАСА · КАССА»
  k.box(1.6, 2.6, 4.0, k.mat('#2a2420', { rough: 1 }), H.x0 - 1.4, 0, -5.3, { parent: g })
  for (const z of [-5.85, -4.05]) {
    board(k, signTex('khr-kasa', 1.6, 0.4, [{ text: 'КАСА · КАССА', size: 0.22, ls: 0.1, color: '#efe6d0' }], { bg: '#2a3a2e', border: '#c9a24a', worn: 0.3 }), 1.1, 0.28, H.x0 + 0.06, 2.25, z, { parent: g, ry: 90 })
    k.box(0.12, 0.05, 0.9, M.woodD, H.x0 + 0.06, 1.12, z, { parent: g })
  }
  // расписание на левой стене
  board(k, rozkladTex(), 1.8, 1.5, H.x0 + 0.07, 3.6, -1.6, { parent: g, ry: 90 })
  // часы на задней стене между окнами
  const clk = k.group(-2.8, 4.75, H.zb + 0.22, { parent: g })
  k.cyl(0.52, 0.52, 0.08, M.woodD, 0, 0, 0, { parent: clk, rx: 90, seg: 28 })
  k.plane(0.9, 0.9, k.mat('#ffffff', { map: clockTex('hall'), rough: 0.6 }), 0, 0, 0.086, { parent: clk })
  // плакат на пилястре
  const poster = canvasTex('khr-poster', 192, 288, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#e8dcc0'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = RED
    ctx.fillRect(0, 0, w, 64)
    fit(ctx, 'ГРОМАДЯНИ!', w / 2, 32, 30, w - 20, { color: '#efe2c0' })
    fit(ctx, 'НЕ ЇЗДІТЬ', w / 2, 100, 26, w - 20)
    fit(ctx, 'БЕЗ КВИТКІВ', w / 2, 134, 26, w - 20)
    fit(ctx, 'Не ездите', w / 2, 190, 22, w - 20, { font: SERIF, weight: 400 })
    fit(ctx, 'без билетов', w / 2, 220, 22, w - 20, { font: SERIF, weight: 400 })
    stains(ctx, w, h, rnd, 5, 0.15, 0.3)
  })
  k.plane(0.6, 0.9, k.mat('#ffffff', { map: poster, rough: 0.9 }), 2.8, 2.2, H.zb + 0.21, { parent: g })
  // скамьи с высокими спинками
  bench(k, g, -4.9, -4.3, 5.6, M)
  bench(k, g, -4.9, -5.0, 5.6, M, 180)
  bench(k, g, 0.6, -6.6, 3.4, M)
  // буфет у правой стены: стойка, витрина, самовар, бутылки на полках, вывеска
  const bg = k.group(0, 0, 0, { parent: g })
  k.box(BUF.x1 - BUF.x0, BUF.h, BUF.z1 - BUF.z0, k.texN(planks('#5a3a24', { dir: 'v', n: 12, worn: 0.4, key: 'khr-buf' }), 1, 3, { rough: 0.6 }), (BUF.x0 + BUF.x1) / 2, 0, (BUF.z0 + BUF.z1) / 2, { parent: bg })
  k.box(BUF.x1 - BUF.x0 + 0.1, 0.05, BUF.z1 - BUF.z0 + 0.1, k.mat('#d8d0c0', { rough: 0.3 }), (BUF.x0 + BUF.x1) / 2, BUF.h, (BUF.z0 + BUF.z1) / 2, { parent: bg })
  // витрина с закусками
  k.box(0.6, 0.4, 1.4, M.glass, (BUF.x0 + BUF.x1) / 2, BUF.h + 0.05, -6.2, { parent: bg, cast: false })
  for (let i = 0; i < 5; i++) k.ball(0.07, k.mat(['#c89a5a', '#e8dcc0', '#8a4a2a'][i % 3], { rough: 0.7 }), (BUF.x0 + BUF.x1) / 2, BUF.h + 0.12, -6.7 + i * 0.25, { parent: bg, scale: [1.3, 0.6, 1] })
  // самовар
  const sam = k.group((BUF.x0 + BUF.x1) / 2, BUF.h + 0.05, -4.2, { parent: bg })
  k.lathe([[0.001, 0], [0.12, 0], [0.1, 0.08], [0.16, 0.14], [0.18, 0.32], [0.14, 0.46], [0.07, 0.5], [0.06, 0.62], [0.001, 0.64]], M.brass, 0, 0, 0, { parent: sam })
  k.cyl(0.015, 0.015, 0.12, M.brass, -0.18, 0.18, 0, { parent: sam, rz: 90 })
  k.lathe([[0.001, 0], [0.06, 0], [0.07, 0.06], [0.05, 0.12], [0.001, 0.13]], k.mat('#e8e0d0', { rough: 0.3 }), 0, 0.64, 0, { parent: sam })
  // полки с бутылками
  for (const y of [1.5, 2.1, 2.7]) {
    k.box(0.3, 0.04, 4.0, M.woodD, H.x1 - 0.2, y, -5.1, { parent: bg })
    for (let i = 0; i < 12; i++) k.cyl(0.035, 0.035, 0.26, k.mat(['#2a3a24', '#5a2a1e', '#d8d0b0', '#3a2a18'][(i + Math.round(y * 3)) % 4], { rough: 0.15, metal: 0.1 }), H.x1 - 0.2, y + 0.04, -6.8 + i * 0.3, { parent: bg, seg: 8 })
  }
  board(k, signTex('khr-bufet', 2.2, 0.5, [{ text: 'БУФЕТ', size: 0.36, ls: 0.3, serif: true }], { bg: '#2a2420', fg: '#e8d8a8', border: '#c9a24a', worn: 0.3 }), 2.0, 0.45, H.x1 - 0.07, 3.6, -5.1, { parent: bg, ry: -90 })
  // столик отца Федора: мраморный, венский стул; на столе — письмо, чернильница, стакан чаю, утиный картуз
  marbleTable(k, g, TBL.x, TBL.z)
  bentChair(k, g, TBL.x, TBL.z - 0.66, 0, k.mat('#3e2618', { rough: 0.45 }))
  bentChair(k, g, TBL.x + 0.72, TBL.z + 0.2, -100, k.mat('#3e2618', { rough: 0.45 }))
  k.plane(0.21, 0.27, k.mat('#ffffff', { map: letterTex(), rough: 0.95 }), TBL.x - 0.02, TBL.y + 0.003, TBL.z + 0.02, { parent: g, rx: -90, ry: 0, rz: 6 })
  const ink = k.group(TBL.x + 0.2, TBL.y, TBL.z + 0.17, { parent: g })
  k.box(0.08, 0.05, 0.08, k.mat('#2a2a30', { rough: 0.15, metal: 0.2 }), 0, 0, 0, { parent: ink })
  k.cyl(0.018, 0.022, 0.025, M.brass, 0, 0.05, 0, { parent: ink, seg: 10 })
  // стакан чаю в подстаканнике
  const tea = k.group(TBL.x - 0.26, TBL.y, TBL.z + 0.16, { parent: g })
  k.cyl(0.035, 0.03, 0.1, k.mat('#c87a2a', { rough: 0.1, transparent: true, opacity: 0.75 }), 0, 0.01, 0, { parent: tea, seg: 12 })
  k.cyl(0.042, 0.036, 0.06, M.brass, 0, 0, 0, { parent: tea, seg: 12 })
  // картуз на столе
  const cap = k.group(TBL.x + 0.22, TBL.y, TBL.z - 0.17, { parent: g, ry: 30 })
  k.cyl(0.11, 0.115, 0.07, k.mat('#6b4a30', { rough: 0.9 }), 0, 0.0, 0, { parent: cap, seg: 16 })
  k.box(0.18, 0.012, 0.09, k.mat('#4a3220', { rough: 0.6 }), 0, 0.005, 0.12, { parent: cap })
  // плетёная корзинка у стула
  basket(k, g, 1, false).position.set(TBL.x - 0.55, 0, TBL.z - 0.75)
  // над потолком — срез перекрытия и чердака: заполняет верх кадра на узком экране
  k.box(H.x1 - H.x0 + 1.0, 9.0, H.zf - H.zb + 0.5, k.mat('#4a4036', { rough: 1 }), 0, H.h + 0.02, (H.zb + H.zf) / 2 - 0.25, { parent: g })
  k.box(H.x1 - H.x0 + 1.2, 0.35, 0.3, M.white, 0, H.h + 0.02, H.zf - 0.1, { parent: g })
  // подвесные лампы-шары
  for (const x of [-4.5, 0, 4.5]) {
    rod(k, [x, H.h, -3.2], [x, H.h - 1.6, -3.2], 0.01, M.iron, g, 3)
    k.ball(0.22, k.mat('#efe8d8', { rough: 0.3 }), x, H.h - 1.82, -3.2, { parent: g, cast: false })
  }
  k.bake(g)

  // ── за окнами: перрон, товаро-пассажирский состав, депо ──
  const out = k.group()
  k.plane(95, 60, k.texN(mud(), 14, 9, { rough: 1 }), 0, -0.6, -40, { parent: out, rx: -90 })
  k.box(60, 0.55, 5.6, k.texN(planks('#8a7458', { dir: 'h', n: 10, worn: 0.8, key: 'khr-perron2' }), 20, 2, { rough: 0.95 }), 0, -0.55, -11.3, { parent: out })
  track(k, -60, 60, -15.6, -0.2)
  const train2 = k.group(0, -0.2, -15.6, { parent: out })
  const teplM = k.texN(planks('#7a4a32', { dir: 'v', n: 24, worn: 0.8, key: 'khr-tepl' }), 3, 1, { rough: 0.9 })
  const roofM = k.texN(roofTin('#4a4440'), 3, 1, { rough: 0.7, metal: 0.3 })
  for (const x of [-16.5, -8.8, 6.2, 13.9]) teplushka(k, train2, x, teplM, roofM, M.iron)
  const car2 = carriage(k, { parent: train2, color: '#4e6e50' })
  car2.root.position.x = -1.3
  routeBoard(k, car2.root, 'khr-route2', 'ХАРЬКОВ — РОСТОВ')
  k.plane(95, 40, k.glow('#ffffff', 1, depotTex()), 0, 10, -60, { parent: out })
  // фонари на перроне за окнами
  for (const x of [-10, 0, 10]) {
    k.cyl(0.07, 0.1, 3.2, M.iron, x, 0, -9.2, { parent: out, seg: 8 })
    k.cyl(0.13, 0.09, 0.36, k.mat('#e8e0c8', { rough: 0.3 }), x, 3.1, -9.2, { parent: out, seg: 6 })
  }
  k.bake(out)

  // солнечные столбы из окон — прозрачные косые полосы света
  const sun: THREE.Mesh[] = []
  const beam = k.glow('#fff2d0', 0.05)
  for (const x of WIN_X) {
    const b = k.plane(WIN.w * 0.9, 6.4, beam, x + 0.6, 2.4, -5.0, { parent: g, rx: -52 })
    sun.push(b)
  }
  return { sun }
}

// ───────────── привокзальная площадь Харькова ─────────────

interface Square {
  g: THREE.Group
  tram: THREE.Group
}

function square(k: Kit, M: Mats): Square {
  const g = k.group(S0[0], S0[1], S0[2])
  const st = k.group(0, 0, 0, { parent: g })
  const cob = canvasTex('khr-cobble', 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#4a4440'
    ctx.fillRect(0, 0, w, h)
    for (let y = 0; y < h; y += 22)
      for (let x = (y / 22) % 2 ? -12 : 0; x < w; x += 24) {
        const v = 100 + rnd() * 70
        ctx.fillStyle = `rgb(${v},${v * 0.96},${v * 0.9})`
        ctx.beginPath()
        ctx.ellipse(x + 12, y + 11, 10 + rnd() * 2, 8.5 + rnd() * 2, rnd(), 0, Math.PI * 2)
        ctx.fill()
      }
    stains(ctx, w, h, rnd, 10, 0.2, 0.25)
  })
  k.plane(95, 70, k.texN(cob, 26, 19, { rough: 0.9 }), 0, 0, -12, { parent: st, rx: -90, receive: true })
  // фасад вокзала: середина выше и с часами, крылья, четыре башни с шатрами
  const fz = -18
  const facWing = k.texN(facadeTex('wing', 2, 5), 1, 1, { rough: 0.9 })
  const facMid = k.texN(facadeTex('mid', 2, 3), 1, 1, { rough: 0.9 })
  const plain = k.mat('#d4c8ac', { rough: 0.9 })
  for (const s of [-1, 1]) {
    k.box(14, 10, 8, facWing, s * 13.5, 0, fz - 4, { parent: st })
    k.box(14.4, 0.4, 8.4, M.white, s * 13.5, 10, fz - 4, { parent: st })
    for (const tx of [7, 21]) {
      k.box(3.4, 15, 3.4, plain, s * tx, 0, fz - 1.8, { parent: st })
      k.box(3.8, 0.4, 3.8, M.white, s * tx, 15, fz - 1.8, { parent: st })
      k.cyl(0, 2.3, 4.2, k.texN(roofTin('#4a5a4c'), 2, 1, { rough: 0.6, metal: 0.3 }), s * tx, 15.4, fz - 1.8, { parent: st, seg: 4, ry: 45 })
      k.cyl(0.04, 0.04, 1.4, M.brass, s * tx, 19.6, fz - 1.8, { parent: st, seg: 5 })
    }
  }
  k.box(11, 14, 9, facMid, 0, 0, fz - 4.4, { parent: st })
  k.box(11.6, 0.5, 9.6, M.white, 0, 14, fz - 4.4, { parent: st })
  k.extrude([[-5.8, 0], [5.8, 0], [0, 2.6]], 0.5, M.white, 0, 14.5, fz + 0.5, { parent: st })
  // часы и надпись «ХАРКІВ»
  const clk = k.group(0, 12.0, fz + 0.12, { parent: st })
  k.cyl(1.0, 1.0, 0.12, M.woodD, 0, 0, 0, { parent: clk, rx: 90, seg: 28 })
  k.plane(1.8, 1.8, k.mat('#ffffff', { map: clockTex('city'), rough: 0.6 }), 0, 0, 0.126, { parent: clk })
  board(k, signTex('khr-harkiv', 6.0, 0.9, [{ text: 'ХАРКІВ', size: 0.62, ls: 0.4, serif: true }], { bg: '#2a2420', fg: '#e8d8a8', border: '#c9a24a', worn: 0.25 }), 5.6, 0.86, 0, 10.2, fz + 0.14, { parent: st })
  // подъезд: навес на чугунных столбах
  k.box(9, 0.2, 2.6, M.iron, 0, 4.2, fz + 1.4, { parent: st })
  for (const x of [-4, 4]) k.cyl(0.08, 0.1, 4.2, M.iron, x, 0, fz + 2.6, { parent: st, seg: 8 })
  k.box(6, 3.8, 0.1, k.mat('#2a2622', { rough: 0.8 }), 0, 0, fz + 0.12, { parent: st })
  // трамвайный путь поперёк площади
  const railM = k.mat('#8a867e', { rough: 0.3, metal: 0.85 })
  for (const z of [-6.0 - 0.76, -6.0 + 0.76]) k.box(94, 0.03, 0.08, railM, 0, 0.0, z, { parent: st, cast: false })
  // каштаны в листве — «совсем лето»
  const trunk = k.mat('#3a2e24', { rough: 1 })
  const leaf = k.mat('#4e6a3e', { rough: 1 })
  for (const x of [-26, -19, -12, 12, 19, 26]) {
    k.cyl(0.18, 0.26, 3.2, trunk, x, 0, -11.5, { parent: st, seg: 7 })
    k.ball(2.6, leaf, x, 5.0, -11.5, { parent: st, seg: 10, scale: [1, 0.9, 1] })
    k.ball(1.8, leaf, x + 1.0, 6.4, -11.2, { parent: st, seg: 8 })
  }
  // тумба с афишами
  k.cyl(0.6, 0.6, 2.6, k.mat('#d8ccb0', { rough: 0.9 }), -6.5, 0, -2.5, { parent: st, seg: 14 })
  k.cyl(0.0, 0.72, 0.5, k.mat('#4a5a4c', { rough: 0.6 }), -6.5, 2.6, -2.5, { parent: st, seg: 14 })
  k.plane(95, 50, k.glow('#ffffff', 1, cityTex()), 0, 14, -60, { parent: g })
  k.bake(st)
  // красные флаги над серединой
  for (const s of [-1, 1]) {
    const fp = k.group(s * 3.5, 14.5, fz - 1, { parent: g })
    k.cyl(0.04, 0.05, 4.2, M.iron, 0, 0, 0, { parent: fp, seg: 6 })
    drape(k, 1.6, 1.0, 6, 0.08, k.mat(RED, { rough: 0.8, side: THREE.DoubleSide }), 0.82, 3.6, 0, { parent: fp })
  }
  const tram = tramCar(k, 37, { parent: g, x: 0, z: -6.0, route: true, bow: true }).root
  return { g, tram }
}

// ───────────── видения письма ─────────────

interface Visions {
  sets: Record<string, THREE.Group>
  cart: THREE.Group
  smoke: THREE.Sprite[]
  flame: THREE.Mesh
  jewels: ReturnType<typeof jewels>
  ripped: THREE.Group
  carried: THREE.Group
  rooster: THREE.Group
  bull: Beast
  bullHorns: THREE.Group
  lampada: THREE.Mesh[]
  safeLight: THREE.PointLight
}

/** «Студия» видения: пол, задник и бока; static — для неподвижного (сливается), dolls — для кукол. */
function studio(k: Kit, id: string, floor: THREE.Material, back: THREE.Material): { g: THREE.Group; st: THREE.Group } {
  const a = studioAt(id)
  const g = k.group(a[0], a[1], a[2])
  const st = k.group(0, 0, 0, { parent: g })
  const { w, d, h } = STUDIO
  k.box(w, 0.12, d, floor, 0, -0.12, 0, { parent: st })
  k.box(w, h, 0.12, back, 0, -0.12, -d / 2, { parent: st })
  for (const s of [-1, 1]) k.box(0.12, h, d * 0.7, back, s * (w / 2 - 0.06), -0.12, -d / 2 + d * 0.35, { parent: st })
  return { g, st }
}

/** Расписной задник видения: пейзаж холстом (draw рисует на 1024×768). */
function paintedBack(k: Kit, key: string, draw: (ctx: CanvasRenderingContext2D, w: number, h: number, rnd: () => number) => void): THREE.Material {
  return tm(k, canvasTex('khr-back-' + key, 1024, 768, draw), { rough: 1 })
}

function skyGrad(ctx: CanvasRenderingContext2D, w: number, h: number, top: string, bot: string, horizon = 0.62): void {
  const g = ctx.createLinearGradient(0, 0, 0, h * horizon)
  g.addColorStop(0, top)
  g.addColorStop(1, bot)
  ctx.fillStyle = g
  ctx.fillRect(0, 0, w, h)
}

/** Табличка на доме: «ВИНОГРАДНАЯ УЛ., № 34». */
function plateTex34(): THREE.CanvasTexture {
  return canvasTex('khr-plate34', 256, 128, (ctx, w, h) => {
    ctx.fillStyle = '#2a3e5e'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = '#efe6d0'
    ctx.lineWidth = 4
    ctx.strokeRect(6, 6, w - 12, h - 12)
    fit(ctx, 'ВИНОГРАДНАЯ УЛ.', w / 2, 40, 28, w - 30, { color: '#efe6d0' })
    fit(ctx, '№ 34', w / 2, 88, 46, w - 30, { color: '#efe6d0', font: SERIF })
  })
}

function visions(k: Kit, M: Mats): Visions {
  const sets: Record<string, THREE.Group> = {}
  const floorWood = k.texN(planks('#8a6a48', { dir: 'h', n: 8, worn: 0.6, key: 'khr-v-floor' }), 2, 2, { rough: 0.9 })
  const grass = k.mat('#6a7a4a', { rough: 1 })
  const cobbleM = k.texN(mud(), 3, 2, { rough: 1 })

  // ── дом № 34 на Виноградной (и подвода с мебелью Брунса) ──
  let cart!: THREE.Group
  {
    const back = paintedBack(k, 'vinograd', (ctx, w, h, rnd) => {
      skyGrad(ctx, w, h, '#b8c4c4', '#ece2c8')
      ctx.fillStyle = '#8a8270'
      for (let i = 0; i < 6; i++) ctx.fillRect(i * 180 + rnd() * 40, h * 0.42 - rnd() * 60, 150, h)
      ctx.fillStyle = '#6a7a5a'
      for (let i = 0; i < 10; i++) {
        ctx.beginPath()
        ctx.ellipse(rnd() * w, h * 0.5, 50, 70, 0, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.fillStyle = '#7a6a54'
      ctx.fillRect(0, h * 0.6, w, h * 0.4)
    })
    const { g, st } = studio(k, 'vinograd', cobbleM, back)
    sets.vinograd = g
    // дом: оштукатуренный, в два этажа, с воротами
    const hm = k.texN(plaster('#d8c8a4', { worn: 0.5, key: 'khr-v34' }), 2, 2, { rough: 0.95 })
    k.box(3.8, 4.2, 1.0, hm, -0.6, 0, -1.4, { parent: st })
    k.box(4.0, 0.2, 1.2, M.white, -0.6, 4.2, -1.4, { parent: st })
    const winM = k.mat('#2e3236', { rough: 0.25, metal: 0.3 })
    for (const wx of [-1.8, -0.6, 0.6])
      for (const wy of [0.9, 2.7]) {
        k.box(0.62, 1.0, 0.06, M.white, wx, wy, -0.88, { parent: st })
        k.box(0.5, 0.88, 0.04, winM, wx, wy + 0.06, -0.85, { parent: st, cast: false })
      }
    // ворота и забор справа
    const fenceM = k.texN(planks('#6a5038', { dir: 'v', n: 12, worn: 0.8, key: 'khr-v34f' }), 2, 1, { rough: 0.9 })
    k.box(1.8, 2.2, 0.08, fenceM, 2.3, 0, -1.3, { parent: st })
    k.box(0.2, 2.5, 0.2, M.woodD, 1.35, 0, -1.3, { parent: st })
    k.box(0.2, 2.5, 0.2, M.woodD, 3.1, 0, -1.3, { parent: st })
    // табличка с номером на углу дома
    k.box(0.64, 0.34, 0.02, k.mat('#1a2436', { rough: 0.5 }), 1.0, 2.5, -0.885, { parent: st, cast: false })
    k.plane(0.6, 0.3, k.mat('#ffffff', { map: plateTex34(), rough: 0.4 }), 1.0, 2.67, -0.872, { parent: st })
    // фонарь на кронштейне
    k.box(0.5, 0.04, 0.04, M.iron, -2.6, 3.2, -0.7, { parent: st })
    k.cyl(0.1, 0.07, 0.26, k.mat('#e8e0c8', { rough: 0.3 }), -2.4, 2.9, -0.7, { parent: st, seg: 6 })
    k.bake(st)
    // подвода с гарнитуром (флаг vision=bruns): телега, стулья кверху ножками, стол
    cart = k.group(0.4, 0, 0.6, { parent: g })
    const cw = k.mat('#5a4430', { rough: 0.85 })
    k.box(2.6, 0.1, 1.2, cw, 0, 0.62, 0, { parent: cart })
    for (const s of [-1, 1]) k.box(2.6, 0.3, 0.05, cw, 0, 0.72, s * 0.6, { parent: cart })
    for (const wx of [-0.9, 0.9])
      for (const s of [-1, 1]) {
        const w = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.04, 6, 16), k.mat('#3a2e24', { rough: 0.8 }))
        w.position.set(wx, 0.34, s * 0.66)
        cart.add(w)
      }
    rod(k, [1.3, 0.62, 0.3], [2.4, 0.5, 0.3], 0.03, cw, cart, 5)
    rod(k, [1.3, 0.62, -0.3], [2.4, 0.5, -0.3], 0.03, cw, cart, 5)
    const CM = chairMats(k)
    chairSet(
      k,
      CM,
      [
        { x: -0.8, y: 0.72, z: -0.25, turn: 10 },
        { x: -0.8, y: 0.72, z: 0.3, turn: 190 },
        { x: 0.0, y: 0.72, z: -0.25, turn: -8 },
        { x: 0.0, y: 0.72, z: 0.3, turn: 170 },
        { x: 0.8, y: 0.72, z: -0.25, turn: 4 },
        { x: 0.8, y: 0.72, z: 0.3, turn: 180 },
        { x: -0.45, y: 1.65, z: 0.0, turn: 30, flip: true },
        { x: 0.45, y: 1.65, z: 0.0, turn: -20, flip: true },
      ],
      cart,
    )
    beast(k, CAB_HORSE, 3.2, 0, { parent: cart }).root.rotation.y = Math.PI
  }

  // ── тёмный коридор у несгораемого шкафа ──
  let safeLight!: THREE.PointLight
  {
    const ply = k.texN(planks('#6a5640', { dir: 'v', n: 6, worn: 0.6, key: 'khr-v-ply' }), 3, 1, { rough: 0.9 })
    const { g, st } = studio(k, 'safe', k.mat('#2a2018', { rough: 1 }), ply)
    sets.safe = g
    const green = k.mat('#3e4a3e', { rough: 0.45, metal: 0.45 })
    k.box(0.72, 1.28, 0.56, green, 0.5, 0.0, -1.6, { parent: st })
    k.box(0.62, 1.16, 0.02, k.mat('#34403a', { rough: 0.4, metal: 0.5 }), 0.5, 0.06, -1.31, { parent: st })
    k.cyl(0.05, 0.05, 0.03, M.brass, 0.62, 0.71, -1.29, { parent: st, rx: 90 })
    k.box(0.26, 0.07, 0.01, M.brass, 0.5, 1.1, -1.3, { parent: st, cast: false })
    for (const x of [-1.6, 2.2]) {
      k.box(0.86, 2.0, 0.05, k.mat('#4a3a2a', { rough: 0.8 }), x, 0, -2.02, { parent: st })
      k.box(0.95, 0.06, 0.06, M.woodD, x, 2.0, -2.0, { parent: st })
    }
    k.bake(st)
    safeLight = point(k, [0, 2.4, 1.2], '#9ab0d0', 2.2, 7, 1.4, g)
    const ipp = doll(k, IPPOLIT_BALD_HAT, -0.2, -1.2, { turn: 60, armL: ARMS.chest, armR: [40, 10, 40, -10], head: [-20, 6, 0] }, { parent: g })
    ipp.life = 0.7
  }

  // ── свечной заводик; за ним — Волга и Самара ──
  const smoke: THREE.Sprite[] = []
  let flame!: THREE.Mesh
  {
    const back = paintedBack(k, 'zavod', (ctx, w, h, rnd) => {
      skyGrad(ctx, w, h, '#c4ccc8', '#f2e6c8', 0.55)
      // Волга
      ctx.fillStyle = '#9aaab0'
      ctx.fillRect(0, h * 0.55, w, h * 0.2)
      ctx.fillStyle = 'rgba(255,255,240,0.35)'
      for (let i = 0; i < 30; i++) ctx.fillRect(rnd() * w, h * (0.56 + rnd() * 0.18), 30 + rnd() * 40, 2)
      // Самара на крутом берегу: дома, колокольни
      ctx.fillStyle = '#a89a80'
      ctx.beginPath()
      ctx.moveTo(w * 0.45, h * 0.56)
      ctx.lineTo(w * 0.55, h * 0.4)
      ctx.lineTo(w, h * 0.38)
      ctx.lineTo(w, h * 0.56)
      ctx.fill()
      for (let i = 0; i < 18; i++) {
        ctx.fillStyle = rnd() < 0.5 ? '#c8bca4' : '#b8a888'
        const x = w * (0.55 + rnd() * 0.42)
        ctx.fillRect(x, h * 0.32 - rnd() * 20, 22 + rnd() * 20, 40)
      }
      for (const x of [w * 0.66, w * 0.86]) {
        ctx.fillStyle = '#e0d8c4'
        ctx.fillRect(x, h * 0.18, 14, h * 0.18)
        ctx.fillStyle = '#c8a24a'
        ctx.beginPath()
        ctx.ellipse(x + 7, h * 0.18, 9, 12, 0, Math.PI, 0)
        ctx.fill()
      }
      // пароход с двумя трубами
      ctx.fillStyle = '#efe8d8'
      ctx.fillRect(w * 0.18, h * 0.6, 160, 26)
      ctx.fillRect(w * 0.2, h * 0.57, 110, 14)
      ctx.fillStyle = '#2a2420'
      ctx.fillRect(w * 0.22, h * 0.5, 10, 30)
      ctx.fillRect(w * 0.26, h * 0.5, 10, 30)
      ctx.fillStyle = 'rgba(90,86,80,0.5)'
      for (let i = 0; i < 5; i++) {
        ctx.beginPath()
        ctx.ellipse(w * 0.22 - i * 26, h * 0.47 - i * 8, 14 + i * 5, 8 + i * 2, 0, 0, Math.PI * 2)
        ctx.fill()
      }
      // ближний берег
      ctx.fillStyle = '#8a8a60'
      ctx.fillRect(0, h * 0.75, w, h * 0.25)
    })
    const { g, st } = studio(k, 'zavod', grass, back)
    sets.zavod = g
    const br = k.texN(brickTex('zavod', '#8e6652'), 2, 1.4, { rough: 1 })
    k.box(3.0, 2.2, 1.6, br, -0.6, 0, -1.0, { parent: st })
    roof(k, 3.0, 1.6, 0.7, k.texN(roofTin('#5a4a40'), 2, 1, { rough: 0.7, metal: 0.3 }), -2.1, 2.2, -0.2, { parent: st })
    k.cyl(0.22, 0.3, 4.6, br, 1.3, 0, -1.4, { parent: st, seg: 12 })
    const winM = k.mat('#2e3236', { rough: 0.25, metal: 0.3 })
    for (const wx of [-1.6, -0.6, 0.4]) k.box(0.5, 0.7, 0.04, winM, wx, 1.0, -0.19, { parent: st, cast: false })
    k.box(0.7, 1.4, 0.05, k.mat('#4a3a2a', { rough: 0.8 }), 0.55, 0, -0.18, { parent: st })
    board(k, signTex('khr-zavod', 3.0, 0.5, [{ text: 'СВЕЧНОЙ ЗАВОД', size: 0.3, ls: 0.12, serif: true }], { bg: '#2a2420', fg: '#e8d8a8', border: '#c9a24a', worn: 0.3 }), 2.6, 0.42, -0.6, 2.62, -0.14, { parent: st })
    // ящики свечей и пучки свечей
    const boxM = k.mat('#8a6a48', { rough: 0.9 })
    for (const [x, z, y] of [[-1.9, 0.6, 0], [-1.4, 0.7, 0], [-1.65, 0.65, 0.36]] as const) k.box(0.48, 0.36, 0.34, boxM, x, y, z, { parent: st })
    const wax = k.mat('#efe6c4', { rough: 0.6 })
    for (let i = 0; i < 9; i++) k.cyl(0.02, 0.02, 0.32, wax, -1.82 + (i % 3) * 0.06, 0.72, 0.58 + Math.floor(i / 3) * 0.06, { parent: st, seg: 6 })
    // большая свеча на подсвечнике
    k.cyl(0.08, 0.1, 0.08, M.brass, 1.6, 0, 0.8, { parent: st, seg: 12 })
    k.cyl(0.045, 0.045, 0.7, wax, 1.6, 0.08, 0.8, { parent: st, seg: 10 })
    k.bake(st)
    flame = k.ball(0.04, k.glow('#ffc860'), 1.6, 0.86, 0.8, { parent: g, scale: [0.6, 1.4, 0.6], cast: false })
    for (let i = 0; i < 7; i++) smoke.push(puff('#5a5450', g, 0.4))
  }

  // ── дом в уездном городе N: матушка, столовник Евстигнеев, летняя ряса на гвозде ──
  const lampada: THREE.Mesh[] = []
  {
    const wp = tm(k, rep(wallpaper('#d4c4a0', '#c4b490', '#8a7a5a'), 1 / 1.4), { rough: 0.9 })
    const { g, st } = studio(k, 'home', floorWood, wp)
    sets.home = g
    // печь
    const oven = k.mat('#ece6d8', { rough: 0.9 })
    k.box(1.4, 2.4, 1.3, oven, 2.2, 0, -1.4, { parent: st })
    k.box(0.5, 0.42, 0.04, k.mat('#1c1814', { rough: 1 }), 2.0, 0.7, -0.73, { parent: st })
    for (const x of [1.9, 2.3]) k.cyl(0.13, 0.11, 0.2, k.mat('#5a4a3e', { rough: 0.6 }), x, 1.2, -0.95, { parent: st, seg: 12 })
    // стол под скатертью, лавка, тарелка
    const tbl = k.group(-0.4, 0, -0.3, { parent: st })
    k.box(1.6, 0.06, 0.9, M.wood, 0, 0.72, 0, { parent: tbl })
    k.box(1.7, 0.02, 1.0, M.cloth, 0, 0.78, 0, { parent: tbl, cast: false })
    for (const sx of [-0.7, 0.7]) for (const sz of [-0.38, 0.38]) k.box(0.06, 0.72, 0.06, M.woodD, sx, 0, sz, { parent: tbl })
    k.box(1.4, 0.06, 0.34, M.wood, 0, 0.44, -0.75, { parent: tbl })
    for (const sx of [-0.6, 0.6]) k.box(0.06, 0.44, 0.3, M.woodD, sx, 0, -0.75, { parent: tbl })
    k.cyl(0.14, 0.1, 0.05, k.mat('#f2eee2', { rough: 0.3 }), 0.1, 0.8, 0.05, { parent: tbl, seg: 16 })
    k.cyl(0.12, 0.12, 0.012, k.mat('#b0402a', { rough: 0.5 }), 0.1, 0.84, 0.05, { parent: tbl, seg: 16 })
    k.box(0.2, 0.1, 0.12, k.mat('#a8763a', { rough: 0.8 }), -0.4, 0.8, 0.1, { parent: tbl })
    // летняя ряса на гвозде у задней стены
    const ry = k.group(-2.3, 2.3, -1.98, { parent: st })
    const ryM = k.mat('#6e665a', { rough: 1 })
    k.box(0.04, 0.04, 0.06, M.iron, 0, 0.02, 0.03, { parent: ry })
    rod(k, [-0.24, -0.08, 0.08], [0.24, -0.08, 0.08], 0.012, M.woodD, ry, 6)
    // ряса на плечиках: покатые плечи, широкие рукава, подол колоколом
    k.extrude(
      [
        [-0.07, -0.02],
        [0.07, -0.02],
        [0.24, -0.09],
        [0.44, -0.62],
        [0.31, -0.66],
        [0.25, -0.36],
        [0.36, -1.5],
        [-0.36, -1.5],
        [-0.25, -0.36],
        [-0.31, -0.66],
        [-0.44, -0.62],
        [-0.24, -0.09],
      ],
      0.05,
      ryM,
      0,
      0,
      0.14,
      { parent: ry, bevel: 0.015 },
    )
    // складки по подолу и ворот
    for (const x of [-0.2, -0.07, 0.07, 0.2]) k.box(0.012, 1.05, 0.012, k.mat('#5a5448', { rough: 1 }), x * 0.9, -1.5, 0.152, { parent: ry, cast: false, rz: x * 14 })
    k.box(0.12, 0.05, 0.02, k.mat('#4a443a', { rough: 1 }), 0, -0.06, 0.155, { parent: ry, cast: false })
    // икона с красной лампадой в углу
    const ic = k.group(-2.7, 2.2, -1.86, { parent: st, ry: 30 })
    k.box(0.36, 0.46, 0.04, k.mat('#8a6a2a', { rough: 0.4, metal: 0.4 }), 0, 0, 0, { parent: ic })
    k.box(0.28, 0.36, 0.01, k.mat('#5a3a24', { rough: 0.7 }), 0, 0.05, 0.022, { parent: ic })
    k.cyl(0.04, 0.03, 0.06, k.mat(RED, { rough: 0.3, transparent: true, opacity: 0.85 }), 0, -0.2, 0.12, { parent: ic, seg: 10 })
    k.bake(st)
    lampada.push(k.ball(0.02, k.glow('#ffb070'), -2.6, 2.02, -1.62, { parent: g, scale: [1, 1.6, 1], cast: false }))
    const mat = doll(k, MATUSHKA, 0.85, -0.55, { turn: -80, armL: [50, -10, 40, -10], armR: [60, 10, 70, -20], head: [0, 12, 0] }, { parent: g })
    const ev = doll(k, EVSTIGNEEV, -0.3, -1.05, { sit: true, seat: 0.46, turn: 0, bow: 10, armL: ARMS.lap, armR: [56, -6, 60, -20], head: [0, 18, 0] }, { parent: g })
    // ложка у Евстигнеева
    rod(k, [0, -0.05, 0.02], [0, -0.04, 0.16], 0.008, k.mat('#a8a8a4', { rough: 0.3, metal: 0.7 }), ev.armR.c, 4)
    // половник у матушки
    rod(k, [0, -0.05, 0.02], [0, -0.3, 0.06], 0.01, k.mat('#a8a8a4', { rough: 0.3, metal: 0.7 }), mat.armR.c, 4)
    g.userData.dolls = [mat, ev]
  }

  // ── смертный одр Клавдии Ивановны ──
  {
    const wp = tm(k, rep(wallpaper('#c8b4a0', '#b8a490', '#7a6a5a'), 1 / 1.2), { rough: 0.9 })
    const { g, st } = studio(k, 'ispoved', floorWood, wp)
    sets.ispoved = g
    // кровать с высокими спинками
    const bed = k.group(-0.4, 0, -0.6, { parent: st })
    const bedM = k.mat('#4a3020', { rough: 0.5 })
    k.box(1.1, 0.42, 2.1, bedM, 0, 0.0, 0, { parent: bed })
    soft(k, 1.04, 0.16, 2.0, 0.06, k.mat('#ece6d8', { rough: 1 }), 0, 0.42, 0, bed)
    k.box(1.2, 1.3, 0.08, bedM, 0, 0, -1.08, { parent: bed })
    k.box(1.2, 0.8, 0.08, bedM, 0, 0, 1.08, { parent: bed })
    soft(k, 0.6, 0.18, 0.4, 0.08, k.mat('#f2eee2', { rough: 1 }), 0, 0.58, -0.8, bed)
    soft(k, 1.08, 0.08, 1.2, 0.04, k.mat('#8a6a7a', { rough: 1 }), 0, 0.6, 0.35, bed)
    // столик с пузырьками, свеча
    const nt = k.group(0.75, 0, -1.2, { parent: st })
    k.box(0.5, 0.7, 0.4, M.woodD, 0, 0, 0, { parent: nt })
    for (let i = 0; i < 4; i++) k.cyl(0.025, 0.025, 0.12 + (i % 2) * 0.05, k.mat(['#6a3a2a', '#2a3a4a', '#d8d0b0'][i % 3], { rough: 0.1, transparent: true, opacity: 0.8 }), -0.15 + i * 0.09, 0.7, 0.05, { parent: nt, seg: 8 })
    k.cyl(0.02, 0.02, 0.2, k.mat('#efe6c4', { rough: 0.6 }), 0.18, 0.7, -0.1, { parent: nt, seg: 6 })
    // икона с лампадой
    const ic = k.group(1.6, 2.4, -1.96, { parent: st })
    k.box(0.4, 0.5, 0.04, k.mat('#8a6a2a', { rough: 0.4, metal: 0.4 }), 0, 0, 0, { parent: ic })
    k.box(0.3, 0.4, 0.01, k.mat('#5a3a24', { rough: 0.7 }), 0, 0.05, 0.022, { parent: ic })
    k.cyl(0.04, 0.03, 0.06, k.mat(RED, { rough: 0.3, transparent: true, opacity: 0.85 }), 0, -0.22, 0.12, { parent: ic, seg: 10 })
    k.bake(st)
    lampada.push(k.ball(0.02, k.glow('#ffb070'), 1.6, 2.2, -1.72, { parent: g, scale: [1, 1.6, 1], cast: false }))
    k.ball(0.012, k.glow('#ffd070'), 0.93, 0.93, -1.3, { parent: g, scale: [1, 2, 1], cast: false })
    const kl = doll(k, KLAV_BED, -0.4, 0.75, { armL: [10, -10, 20, 0], armR: [30, 10, 60, -30], head: [0, -10, 0] }, { parent: g })
    kl.root.rotation.x = -Math.PI / 2
    kl.root.position.y = 0.66
    kl.life = 0.3
    doll(k, FYODOR, 0.55, -0.05, { turn: -70, bow: 28, armL: [30, -10, 60, -20], armR: [50, 20, 70, -30], head: [0, 16, 0] }, { parent: g })
  }

  // ── двенадцать гостиных стульев; в одном — брильянты ──
  let jw!: ReturnType<typeof jewels>
  {
    const velvet = k.mat('#3a2a2e', { rough: 1 })
    const { g, st } = studio(k, 'chairs', k.mat('#5a4434', { rough: 0.9 }), velvet)
    sets.chairs = g
    k.bake(st)
    const spots = Array.from({ length: 12 }, (_, i) => {
      const a = (-70 + (i * 140) / 11) * D2R
      return { x: Math.sin(a) * 2.3, y: 0, z: -0.6 + -Math.cos(a) * 0.9 + 0.6, turn: (-a / D2R) * 0.6 }
    })
    chairSet(k, chairMats(k), spots, g)
    // брильянты — на сиденье одного стула (того, что посередине)
    const a = studioAt('chairs')
    jw = jewels(k, a[0] + spots[6].x, a[1] + 0.56, a[2] + spots[6].z + 0.08)
    jw.group.scale.setScalar(1.0)
    g.attach(jw.group)
  }

  // ── «из-за угла с рыканьем человек на меня лезет, как лев» ──
  let ripped!: THREE.Group
  let carried!: THREE.Group
  {
    const back = paintedBack(k, 'lev', (ctx, w, h, rnd) => {
      skyGrad(ctx, w, h, '#a8b4b8', '#e8dcc0')
      ctx.fillStyle = '#9a8e78'
      for (let i = 0; i < 5; i++) ctx.fillRect(i * 220 + rnd() * 50, h * 0.35 - rnd() * 60, 180, h)
      ctx.fillStyle = '#6a604e'
      ctx.fillRect(0, h * 0.68, w, h * 0.32)
    })
    const { g, st } = studio(k, 'lev', cobbleM, back)
    sets.lev = g
    // угол дома: две стены под прямым углом, вывеска «НОМЕРА «СОРБОННА»»
    const hm = k.texN(plaster('#c8b48e', { worn: 0.7, key: 'khr-sorb' }), 2, 2, { rough: 0.95 })
    k.box(2.4, 4.0, 1.4, hm, -1.9, 0, -1.2, { parent: st })
    board(k, signTex('khr-sorbonna', 3.0, 0.6, [{ text: 'НОМЕРА «СОРБОННА»', size: 0.32, ls: 0.06, serif: true }], { bg: '#2a2420', fg: '#e8d8a8', border: '#c9a24a', worn: 0.4 }), 2.1, 0.42, -1.9, 3.1, -0.46, { parent: st })
    const winM = k.mat('#2e3236', { rough: 0.25, metal: 0.3 })
    for (const wy of [0.8, 2.1]) k.box(0.5, 0.8, 0.04, winM, -2.3, wy, -0.48, { parent: st, cast: false })
    // тумба на углу
    k.cyl(0.4, 0.4, 2.0, k.mat('#d8ccb0', { rough: 0.9 }), 2.2, 0, -1.3, { parent: st, seg: 12 })
    k.bake(st)
    // стул в руках у батюшки — и разломанный на мостовой
    carried = gambsChair(k, 0, 0, 0, { parent: g }).group
    const rc = gambsChair(k, 0.2, 0.3, 30, { parent: g, ripped: true, tilt: 80 })
    rc.cushion.visible = false
    ripped = rc.group
    ripped.position.y = 0.25
  }

  // ── Варфоломеич: «Он мне все документы дал» ──
  {
    const wp = tm(k, rep(plaster('#b8ac90', { worn: 0.6, key: 'khr-arch' }), 1 / 2), { rough: 0.95 })
    const { g, st } = studio(k, 'varf', floorWood, wp)
    sets.varf = g
    // стеллажи с папками
    for (const x of [-2.3, -1.3]) {
      k.box(0.9, 2.6, 0.4, M.woodD, x, 0, -1.8, { parent: st })
      for (let r = 0; r < 4; r++)
        for (let i = 0; i < 7; i++) k.box(0.1, 0.42, 0.3, k.mat(['#b8a07a', '#8a7a5a', '#c8b88a', '#7a6a4a'][(i + r) % 4], { rough: 0.9 }), x - 0.36 + i * 0.12, 0.12 + r * 0.62, -1.7, { parent: st })
    }
    // стол с лампой под зелёным абажуром, бумаги, стопка монет
    const dk = k.group(0.6, 0, -0.6, { parent: st })
    k.box(1.4, 0.06, 0.7, M.wood, 0, 0.74, 0, { parent: dk })
    for (const sx of [-0.62, 0.62]) k.box(0.1, 0.74, 0.6, M.woodD, sx, 0, 0, { parent: dk })
    k.cyl(0.02, 0.02, 0.4, M.brass, -0.45, 0.8, -0.18, { parent: dk, seg: 6 })
    k.cyl(0.04, 0.16, 0.12, k.mat('#2a5a3a', { rough: 0.5 }), -0.45, 1.16, -0.18, { parent: dk, seg: 14 })
    for (let i = 0; i < 4; i++) k.box(0.22, 0.004, 0.3, M.paper, 0.1 + i * 0.03, 0.775 + i * 0.004, 0.0, { parent: dk, ry: i * 7, cast: false })
    for (let i = 0; i < 6; i++) k.cyl(0.016, 0.016, 0.004, M.brass, 0.45, 0.78 + i * 0.004, 0.18, { parent: dk, seg: 10 })
    k.bake(st)
    const kor = doll(k, KOROB, 0.75, -1.2, { sit: true, seat: 0.46, turn: 0, bow: 12, armL: ARMS.lap, armR: [60, 10, 40, -10], head: [-20, 10, 0] }, { parent: g })
    k.box(0.2, 0.26, 0.004, M.paper, 0, -0.08, 0.06, { parent: kor.armR.c, cast: false })
    bentChair(k, g, 0.75, -1.25, 0, k.mat('#3e2618', { rough: 0.45 }))
    doll(k, FYODOR_COAT, -0.35, 0.15, { turn: 70, bow: 14, armL: ARMS.down, armR: [60, 10, 40, -10], head: [0, 10, 0] }, { parent: g })
  }

  // ── Ростов: «Новоросцемент» и главный почтамт, окошко «до востребования» ──
  {
    const back = paintedBack(k, 'rostov', (ctx, w, h) => {
      skyGrad(ctx, w, h, '#b0c0c8', '#f0e4c8')
      ctx.fillStyle = '#9a8e78'
      ctx.fillRect(0, h * 0.4, w, h * 0.6)
    })
    const { g, st } = studio(k, 'rostov', cobbleM, back)
    sets.rostov = g
    const hm = k.texN(plaster('#d4c4a0', { worn: 0.5, key: 'khr-rost' }), 2, 2, { rough: 0.95 })
    k.box(3.0, 4.2, 1.0, hm, -1.5, 0, -1.4, { parent: st })
    k.box(3.0, 4.6, 1.0, k.texN(plaster('#c8b8a0', { worn: 0.4, key: 'khr-post' }), 2, 2, { rough: 0.95 }), 1.5, 0, -1.4, { parent: st })
    board(k, signTex('khr-novoros', 3.0, 0.6, [{ text: 'НОВОРОСЦЕМЕНТ', size: 0.34, ls: 0.12 }], { bg: '#2a2420', fg: '#e8d8a8', border: '#c9a24a', worn: 0.3 }), 2.6, 0.5, -1.5, 3.4, -0.84, { parent: st })
    board(k, signTex('khr-pochtamt', 3.0, 0.6, [{ text: 'ГЛАВНЫЙ ПОЧТАМТ', size: 0.32, ls: 0.1, serif: true }], { bg: '#2a3a4e', fg: '#efe6d0', border: '#c9a24a', worn: 0.3 }), 2.6, 0.5, 1.5, 3.8, -0.84, { parent: st })
    const winM = k.mat('#2e3236', { rough: 0.25, metal: 0.3 })
    for (const wx of [-2.3, -0.7]) for (const wy of [0.7, 2.1]) k.box(0.6, 0.9, 0.04, winM, wx, wy, -0.88, { parent: st, cast: false })
    // окошко «ДО ВОСТРЕБОВАНИЯ»
    k.box(1.2, 1.0, 0.08, M.white, 1.5, 0.95, -0.86, { parent: st })
    k.box(0.9, 0.7, 0.05, k.mat('#4a3e32', { rough: 0.8 }), 1.5, 1.1, -0.8, { parent: st })
    board(k, signTex('khr-dovostr', 2.0, 0.4, [{ text: 'ДО ВОСТРЕБОВАНИЯ', size: 0.24, ls: 0.06 }], { bg: '#efe6d0', fg: INK, border: INK, worn: 0.3 }), 1.1, 0.22, 1.5, 2.12, -0.8, { parent: st })
    k.box(1.1, 0.05, 0.3, M.woodD, 1.5, 0.95, -0.7, { parent: st })
    // конверт на прилавке
    k.box(0.22, 0.006, 0.12, M.paper, 1.5, 1.0, -0.66, { parent: st, ry: 10, cast: false })
    k.bake(st)
  }

  // ── «Бык мычит от страсти» ──
  let bull!: Beast
  const bullHorns = k.group()
  {
    const back = paintedBack(k, 'bull', (ctx, w, h, rnd) => {
      skyGrad(ctx, w, h, '#b8c4c0', '#f0e8cc', 0.6)
      ctx.fillStyle = '#8a9a6a'
      ctx.fillRect(0, h * 0.6, w, h * 0.4)
      ctx.fillStyle = '#6a7a50'
      for (let i = 0; i < 8; i++) {
        ctx.beginPath()
        ctx.ellipse(rnd() * w, h * 0.6, 60, 30, 0, Math.PI, 0)
        ctx.fill()
      }
    })
    const { g, st } = studio(k, 'bull', grass, back)
    sets.bull = g
    for (let x = -2.6; x <= 2.6; x += 1.3) k.box(0.1, 1.1, 0.1, M.woodD, x, 0, -1.3, { parent: st })
    for (const y of [0.5, 0.9]) k.box(5.4, 0.08, 0.06, M.wood, 0, y, -1.3, { parent: st })
    k.bake(st)
    const BULL: BeastLook = { kind: 'calf', coat: '#3a2a22', muzzle: '#6a5446' }
    bull = beast(k, BULL, 0.4, -0.2, { parent: g })
    bull.root.scale.setScalar(1.75)
    bull.root.rotation.y = 0.35
    if (bull.tongue) bull.tongue.visible = false
    // рога
    bull.head.add(bullHorns)
    const horn = k.mat('#e8dcc0', { rough: 0.5 })
    for (const s of [-1, 1]) taper(k, [[-0.3, 0.12, s * 0.06], [-0.28, 0.2, s * 0.16], [-0.34, 0.27, s * 0.2]], (t) => 0.028 - t * 0.022, horn, { parent: bullHorns, sides: 8 })
  }

  // ── «Петух не находит себе места» ──
  const rooster = k.group()
  {
    const back = paintedBack(k, 'rooster', (ctx, w, h, rnd) => {
      skyGrad(ctx, w, h, '#c0c8c4', '#f2e8cc', 0.62)
      ctx.fillStyle = '#7a6a50'
      ctx.fillRect(0, h * 0.62, w, h * 0.38)
      ctx.fillStyle = '#5a4a38'
      for (let x = 0; x < w; x += 22) ctx.fillRect(x, h * 0.42 + rnd() * 10, 14, h * 0.2)
    })
    const { g, st } = studio(k, 'rooster', k.texN(mud(), 2, 2, { rough: 1 }), back)
    sets.rooster = g
    // плетень и насест
    for (let x = -2.6; x <= 2.6; x += 0.18) k.cyl(0.03, 0.03, 1.0, M.woodD, x, 0, -1.6, { parent: st, seg: 5 })
    k.box(1.2, 0.06, 0.06, M.wood, -1.8, 0.7, -0.9, { parent: st })
    k.bake(st)
    g.add(rooster)
    const body = k.mat('#c8783a', { rough: 0.7 })
    const dark = k.mat('#2a2a3a', { rough: 0.5 })
    k.ball(0.22, body, 0, 0.42, 0, { parent: rooster, scale: [1.2, 1, 0.85] })
    k.ball(0.11, body, 0.22, 0.66, 0, { parent: rooster })
    k.cyl(0.07, 0.1, 0.22, body, 0.18, 0.5, 0, { parent: rooster, rz: -30 })
    // гребень и бородка — красные
    for (let i = 0; i < 4; i++) k.ball(0.04, k.mat(RED, { rough: 0.6 }), 0.16 + i * 0.04, 0.78 + Math.sin(i * 1.2) * 0.02, 0, { parent: rooster, scale: [0.7, 1.3, 0.4] })
    k.ball(0.035, k.mat(RED, { rough: 0.6 }), 0.32, 0.58, 0, { parent: rooster, scale: [0.6, 1.4, 0.5] })
    k.cyl(0.0, 0.03, 0.08, k.mat('#d8a83a', { rough: 0.5 }), 0.36, 0.66, 0, { parent: rooster, rz: -90, seg: 6 })
    // хвост — тёмные изогнутые перья
    for (let i = 0; i < 6; i++) {
      const a = -0.3 + i * 0.22
      taper(k, [[-0.15, 0.5, (i - 2.5) * 0.02], [-0.32, 0.72 + a * 0.2, (i - 2.5) * 0.03], [-0.42, 0.62 + a * 0.4, (i - 2.5) * 0.04]], (t) => 0.035 * (1 - t * 0.7), i % 2 ? dark : k.mat('#2a4a3a', { rough: 0.4 }), { parent: rooster, sides: 6 })
    }
    for (const s of [-1, 1]) {
      rod(k, [0, 0.25, s * 0.07], [0.02, 0.0, s * 0.08], 0.015, k.mat('#d8a83a', { rough: 0.5 }), rooster, 4)
    }
  }
  return { sets, cart, smoke, flame, jewels: jw, ripped, carried, rooster, bull, bullHorns, lampada, safeLight }
}

// ───────────── люди ─────────────

const STAND: Pose = { sit: false, lean: 0, twist: 0, bow: 0, head: [0, 0, 0], armL: ARMS.down, armR: ARMS.down }
/** Отец Федор пишет: голова над листом, перо в правой руке. */
const WRITE: Pose = { sit: true, seat: 0.46, turn: 0, bow: 18, armL: [56, -14, 70, -40], armR: [62, 4, 62, -30], head: [0, 22, 0] }

/** Кадры видений (и кадр говорящего отца Федора, когда видение на экране). */
const VISION_FRAMES: Record<string, View3D> = {
  vinograd: vframe('vinograd', -0.2, 2.0, -0.6, 5.6, 4.4),
  bruns: vframe('vinograd', 1.3, 1.5, 0.3, 6.6, 4.4),
  safe: vframe('safe', 0.1, 1.2, -1.2, 3.2, 2.6),
  zavod: vframe('zavod', 0, 1.8, -0.4, 5.8, 4.4),
  home: vframe('home', -0.1, 1.4, -0.6, 5.2, 3.6),
  ryasa: vframe('home', -2.3, 1.45, -1.7, 1.5, 1.9, { yaw: 12 }),
  ispoved: vframe('ispoved', 0.1, 1.0, -0.4, 3.8, 2.8, { pitch: 14 }),
  chairs: vframe('chairs', 0, 0.9, -0.2, 5.8, 3.2, { pitch: 12 }),
  lev: vframe('lev', 0, 1.3, -0.3, 5.0, 3.4),
  razlom: vframe('lev', 0.1, 0.9, 0.0, 3.8, 2.8, { pitch: 14 }),
  sram: vframe('lev', 0, 1.3, -0.3, 5.0, 3.4),
  varf: vframe('varf', 0.1, 1.3, -0.6, 4.2, 3.2),
  rostov: vframe('rostov', 0, 2.2, -0.8, 5.8, 4.6),
  pochta: vframe('rostov', 1.5, 1.45, -0.7, 1.8, 1.5),
  bull: vframe('bull', 0.45, 1.05, -0.2, 3.2, 2.3),
  rooster: vframe('rooster', 0, 0.6, -0.2, 3.0, 2.0, { pitch: 10 }),
}

interface People {
  views: Record<string, View3D>
  pop: Popas
  hall: Hall
  sq: Square
  vis: Visions
}

function people(k: Kit, P: People): void {
  const V = P.views
  // ── Попасная: отец Федор с чайником, мужик с чайником у крана, баба на узлах, дежурный у колокола ──
  const fy = doll(k, FYODOR_SHIRT_CAP, FY_KUB[0], FY_KUB[1], { ...STAND, turn: 180 }, { parent: P.pop.g })
  fy.root.position.y = PY
  kettle(k, fy.armR.c, 0, -0.27, 0.03, '#d2cfc4', 90).scale.setScalar(1.35)
  k.talker('fyodor', fy)
  const muzhik = doll(k, PASS_MUZHIK, KUB.tap - 1.0, KUB.z1 + 0.9, { ...STAND, turn: 160, armR: [30, -6, 30, 0] }, { parent: P.pop.g })
  muzhik.root.position.y = PY
  kettle(k, muzhik.armR.c, 0, -0.24, 0.03, '#5a6a7a', 90)
  const baba = doll(k, PASS_BABA, -16.3, -4.75, { sit: true, seat: 0.46, turn: 10, armL: ARMS.lap, armR: ARMS.lap, head: [10, 8, 0] }, { parent: P.pop.g })
  baba.root.position.y = PY
  const dezh = doll(k, STATIONMASTER, -11.4, -4.6, { ...STAND, turn: 30, armR: [100, 10, 60, -10] }, { parent: P.pop.g })
  dezh.root.position.y = PY

  // ── Харьков: отец Федор пишет; пассажиры на лавках; носильщик; буфетчик ──
  const fyW = doll(k, FYODOR_SHIRT, TBL.x, TBL.z - 0.66, WRITE)
  k.talker('fyodor', fyW)
  // перо в правой руке
  rod(k, [0, -0.06, 0.02], [0.02, -0.02, 0.15], 0.005, k.mat('#2a2420', { rough: 0.5 }), fyW.armR.c, 4)
  const pb = doll(k, PASS_BABA, -6.9, -4.05, { sit: true, seat: 0.46, turn: 0, armL: ARMS.lap, armR: ARMS.lap, head: [-10, 10, 0] })
  bundle(k, k.root, -7.6, 0, -3.7, '#9a8460', 0.24)
  void pb
  const dy = doll(k, DYADKO, -4.6, -4.05, { sit: true, seat: 0.46, turn: 0, armL: ARMS.lap, armR: [70, -10, 110, -40], head: [10, -4, 0] })
  // люлька у дядька
  rod(k, [0, -0.05, 0.02], [0.02, 0.02, 0.12], 0.008, k.mat('#3a2a1e', { rough: 0.6 }), dy.armR.c, 4)
  const np = doll(k, PASS_NEPMAN, -2.6, -4.05, { sit: true, seat: 0.46, turn: 0, armL: [60, -20, 70, -30], armR: [60, 20, 70, -30], head: [0, 20, 0] })
  k.plane(0.42, 0.3, k.mat('#ffffff', { map: canvasTex('khr-gazeta', 128, 96, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#e8e0cc'
    ctx.fillRect(0, 0, w, h)
    fit(ctx, 'ВІСТІ', w / 2, 12, 14, w - 10)
    ctx.fillStyle = 'rgba(30,24,16,0.5)'
    for (let y = 26; y < h - 4; y += 5) ctx.fillRect(6 + rnd() * 4, y, w - 14, 1.6)
  }), rough: 1, side: THREE.DoubleSide }), 0, -0.1, 0.16, { parent: np.armR.c, rx: -20, ry: -20 })
  const porter = doll(k, PORTER, -7.6, -1.4, { ...STAND, turn: 40, armL: ARMS.back, armR: ARMS.down })
  void porter
  const barman = doll(k, BARMAN, H.x1 - 0.8, -5.4, { ...STAND, turn: -90, armL: [40, -10, 70, -30], armR: [40, 10, 70, -30], head: [0, 8, 0] })

  // ── площадь: прохожие ──
  const walkers = [doll(k, DYADKO, -8, 1.5, { ...STAND, turn: 90 }, { parent: P.sq.g }), doll(k, PASS_NEPMAN, 6, 3, { ...STAND, turn: -90 }, { parent: P.sq.g })]
  const walkLoop = (d: Doll, a: [number, number], b: [number, number], speed: number) => {
    const loop = async (j: number): Promise<void> => {
      const [x, z] = j % 2 ? b : a
      await d.walkTo(x, z, speed)
      await d.wait(1.2 + (j % 3))
      return loop(j + 1)
    }
    void loop(1)
  }
  walkLoop(walkers[0], [-8, 1.5], [9, 1.0], 0.8)
  walkLoop(walkers[1], [6, 3], [-10, 3.4], 0.7)

  // ── видения: куклы «Льва» ──
  const lev = P.vis.sets.lev
  const fyL = doll(k, FYODOR_COAT, 0.6, 0.3, { ...STAND, turn: -60, armL: [70, -20, 60, -20], armR: [70, 20, 60, 20] }, { parent: lev })
  const ippL = doll(k, IPPOLIT_BALD_COAT, -0.9, 0.2, { ...STAND, turn: 70, bow: 18, armL: [110, -30, 30, 0], armR: [110, 30, 30, 0], head: [0, -10, 0] }, { parent: lev })
  const ostL = doll(k, OSTAP_VEST, -1.9, -0.5, { ...STAND, turn: 40, armL: ARMS.crossed, armR: ARMS.crossedB }, { parent: lev })
  const home = P.vis.sets.home.userData.dolls as Doll[]

  // ── флаги ──
  let fyKey = ''
  let fySeq = 0
  let trainGo = false
  let trainT = 0
  let vis = ''
  let bellT = -10
  let clock = 0
  let tramIn = false
  let tramFrom = 0
  const setLev = (mode: string) => {
    P.vis.carried.visible = mode === 'lev'
    P.vis.ripped.visible = mode === 'razlom'
    if (mode === 'lev') {
      fyL.place(0.6, 0.3, -60).set({ ...STAND, armL: [70, -20, 60, -20], armR: [70, 20, 60, 20], head: [-20, 0, 0] })
      ippL.place(-0.7, 0.2, 70).set({ ...STAND, bow: 22, armL: [115, -30, 30, 0], armR: [115, 30, 30, 0], head: [0, -14, 0] })
      ostL.root.visible = true
    } else if (mode === 'razlom') {
      fyL.place(0.8, 0.2, -80).set({ ...STAND, bow: 30, armL: [40, -10, 40, 0], armR: [50, 10, 50, 0], head: [0, 20, 0] })
      ippL.place(-0.5, 0.3, 80).set({ ...STAND, bow: 26, armL: [50, -10, 40, 0], armR: [40, 10, 40, 0], head: [0, 22, 0] })
      ostL.root.visible = false
    } else {
      // «я этому развратнику всю правду в лицо выложил»: батюшка грозит пальцем, предводитель уходит прочь
      fyL.place(0.4, 0.3, -70).set({ ...STAND, armL: ARMS.down, armR: [120, 10, 20, 0], head: [-10, -6, 0] })
      ippL.place(-1.4, 0.6, -110).set({ ...STAND, bow: 10, armL: ARMS.down, armR: ARMS.down, head: [30, 6, 0] })
      ostL.root.visible = false
    }
  }
  // стул «несу я мою мебель» — у батюшки в руках
  fyL.torso.add(P.vis.carried)
  P.vis.carried.position.set(0, -0.15, 0.32)
  P.vis.carried.rotation.set(0, Math.PI, 0)

  k.fx('bell', 1.4, (p) => {
    if (p < 0.05) bellT = clock
  })

  const fyFrame = (f: Flags): View3D => {
    if (f.vision && VISION_FRAMES[f.vision]) return VISION_FRAMES[f.vision]
    if (f.frame && V[f.frame]) return V[f.frame]
    if (f.fyodor === 'kub') return V.kub
    if (f.fyodor === 'run' || f.fyodor === 'board') return { ...V.run }
    return V.write
  }

  k.flagHooks.push((f: Flags) => {
    // отец Федор в Попасной
    const fk = ['kub', 'run', 'board'].includes(f.fyodor ?? '') ? f.fyodor! : ''
    if (fk !== fyKey) {
      fyKey = fk
      const my = ++fySeq
      fy.root.visible = !!fk
      if (fk === 'kub') {
        P.pop.g.add(fy.root)
        fy.place(FY_KUB[0], FY_KUB[1], 180).set({ ...STAND, turn: 180, bow: 18, armL: [20, -10, 30, 0], armR: [40, -6, 10, 0], head: [0, 20, 0] })
        fy.root.position.y = PY
      } else if (fk === 'run') {
        P.pop.g.add(fy.root)
        if (Math.abs(fy.root.position.x - FY_KUB[0]) > 0.5) fy.place(FY_KUB[0], FY_KUB[1], 90)
        fy.root.position.y = PY
        fy.set({ ...STAND, bow: 14, armL: [-30, -10, 60, 0], armR: [20, -14, 30, 0], head: [0, -6, 0] })
        void fy.walkTo(FY_STEP[0], FY_STEP[1], 2.6).then(() => {
          if (my === fySeq) void fy.pose({ turn: 90, bow: 4 }, 0.4)
        })
      } else if (fk === 'board') {
        // на открытой площадке вагона: уезжает вместе с составом
        P.pop.car.root.add(fy.root)
        fy.place(-6.58, 0, -30)
        fy.root.position.y = 1.26
        fy.set({ ...STAND, turn: -30, armL: [80, -30, 40, 0], armR: [40, 10, 30, 0], head: [-30, -4, 0] })
      }
    }
    const tg = f.train === 'go'
    if (tg && !trainGo) trainT = 0
    trainGo = tg
    if (!tg) {
      P.pop.train.position.x = 0
      rollCar(P.pop.car, 0)
      rollLoco(P.pop.loco, 0)
    }
    // видения
    vis = f.vision ?? ''
    const studioId = VISION_STUDIO[vis] ?? ''
    for (const [id, g] of Object.entries(P.vis.sets)) g.visible = id === studioId
    P.vis.cart.visible = vis === 'bruns'
    if (studioId === 'lev') setLev(vis)
    // кадр «город шумный» — трамвай подкатывает к подъезду и встаёт
    const ti = f.frame === 'tram'
    if (ti && !tramIn) tramFrom = clock
    tramIn = ti
    V.fyodor = fyFrame(f)
  })

  // ── покадрово ──
  const steamBase: V3 = [-10.9, PY + KUB.h + 0.9, KUB.z0 + 0.7]
  k.anim((t, dt) => {
    clock = t
    // пар над будкой
    P.pop.steam.forEach((s, i) => {
      const q = (t * 0.22 + i / P.pop.steam.length) % 1
      s.position.set(steamBase[0] + Math.sin(q * 5 + i) * 0.3 + q * 1.4, steamBase[1] + q * 3.2, steamBase[2] - q * 0.6)
      const sc = 0.4 + q * 1.8
      s.scale.set(sc, sc, 1)
      s.material.opacity = 0.4 * (1 - q)
    })
    // отъезд состава: трогается и набирает ход
    let tx = 0
    if (trainGo) {
      trainT += dt
      const T = Math.max(0, trainT - 0.6)
      tx = 0.5 * 0.9 * T * T
      P.pop.train.position.x = tx
      rollCar(P.pop.car, tx)
      rollLoco(P.pop.loco, tx)
    }
    // дым паровоза
    const lx = CAR_X + 34.3 + 4.0 + tx
    P.pop.smoke.forEach((s, i) => {
      const q = (t * (trainGo ? 0.5 : 0.2) + i / P.pop.smoke.length) % 1
      s.position.set(lx - q * (trainGo ? 6 : 2), RY + 4.7 + q * 4, TZ - q * 0.8)
      const sc = 0.6 + q * 2.6
      s.scale.set(sc, sc, 1)
      s.material.opacity = 0.5 * (1 - q)
    })
    // кадр «состав» идёт за последним вагоном (недолго)
    V.train.at = wP(Math.min(CAR_X + 1 + tx, CAR_X + 9), 2.6, TZ - 1.2)
    // бегущий отец Федор — кадры следуют за ним; чайник качается
    if (fyKey === 'run' || fyKey === 'board') {
      const wpos = new THREE.Vector3()
      fy.root.getWorldPosition(wpos)
      V.run.at = [wpos.x + 0.8, wpos.y + 1.1, wpos.z - 0.4]
      if (V.fyodor !== V.letter && (fyKey === 'run' || fyKey === 'board')) V.fyodor = V.run
    }
    // колокол
    const bg = t - bellT
    P.pop.bell.rotation.z = bg >= 0 && bg < 1.4 ? Math.sin(bg * 22) * 0.5 * (1 - bg / 1.4) : 0
    // пишет: рука с пером ходит по строке, голова кивает
    fyW.v.armR1 = 4 + Math.sin(t * 2.1) * 6
    fyW.v.armR2 = 62 + Math.sin(t * 4.3) * 4
    fyW.v.headY = Math.sin(t * 0.5) * 6
    // буфетчик перетирает стаканы
    barman.v.armR0 = 40 + Math.sin(t * 3.2) * 10
    // видения
    if (vis === 'zavod') {
      P.vis.smoke.forEach((s, i) => {
        const q = (t * 0.2 + i / P.vis.smoke.length) % 1
        const a = studioAt('zavod')
        s.position.set(1.3 + q * 0.8, 4.6 + q * 2.0, -1.4 - q * 0.3)
        void a
        const sc = 0.3 + q * 1.4
        s.scale.set(sc, sc, 1)
        s.material.opacity = 0.45 * (1 - q)
      })
      P.vis.flame.scale.set(0.6 + Math.sin(t * 17) * 0.08, 1.4 + Math.sin(t * 23) * 0.2, 0.6)
    }
    if (vis === 'chairs') twinkle(P.vis.jewels, t, 99, 1)
    if (vis === 'rooster') {
      // мечется по двору взад и вперёд
      const ph = (t * 0.45) % 2
      const dir = ph < 1 ? 1 : -1
      const q = ph < 1 ? ph : ph - 1
      P.vis.rooster.position.set(-1.4 + (dir > 0 ? q : 1 - q) * 2.8, Math.abs(Math.sin(t * 9)) * 0.03, 0.2 + Math.sin(t * 1.3) * 0.3)
      P.vis.rooster.rotation.y = dir > 0 ? 0 : Math.PI
      P.vis.rooster.rotation.z = Math.sin(t * 9) * 0.06
    }
    if (vis === 'bull') {
      // мычит: голова поднимается, морда вперёд
      const q = Math.max(0, Math.sin(t * 1.1))
      P.vis.bull.head.rotation.z = -0.1 - q * 0.45
    }
    if (vis === 'home') {
      home[1].v.armR0 = 56 + Math.max(0, Math.sin(t * 2.4)) * 30
      home[1].v.headX = 18 - Math.max(0, Math.sin(t * 2.4)) * 6
    }
    if (vis === 'lev') ippL.v.bow = 22 + Math.sin(t * 5) * 4
    P.vis.lampada.forEach((l, i) => l.scale.set(1, 1.6 + 0.25 * Math.sin(t * 7 + i), 1))
    // трамвай на площади: подкатывает, подолгу стоит у подъезда, укатывает;
    // на кадре «город шумный» — въезжает в кадр и останавливается
    if (tramIn) {
      const q = Math.min(1, (t - tramFrom) / 3)
      P.sq.tram.position.x = -16 * (1 - q) * (1 - q)
    } else {
      const u = ((t / 36) % 1) * 2 - 1
      P.sq.tram.position.x = 34 * u * u * u
    }
  })
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  // Попасная: степной полдень, солнце слева
  popas: {
    sky: ['#9fb4c0', '#d8dccc', '#f2e8cc'],
    sun: { dir: SUN.popas, color: '#fff0d4', power: 3.4 },
    hemi: { sky: '#efe8d4', ground: '#7a6a50', power: 1.3 },
    fog: { color: '#e8dec4', density: 0.0035 },
    exposure: 1.18,
    sat: 0.42,
    clouds: { color: '#fffaf0', opacity: 0.4 },
    ink: '#20160e',
    paper: '#f2e2c0',
    vignette: 0.44,
  },
  // зал ожидания: солнце бьёт сзади, в арочные окна
  day: {
    sky: ['#a8bcc8', '#dcdfd0', '#f2e8cc'],
    sun: { dir: SUN.day, color: '#fff2d8', power: 3.0 },
    hemi: { sky: '#eee6d2', ground: '#6a5a46', power: 1.2 },
    fog: { color: '#e6dcc6', density: 0.003 },
    exposure: 1.25,
    sat: 0.42,
    ink: '#20160e',
    paper: '#f2e2c0',
    vignette: 0.46,
  },
  // площадь: «совсем лето»
  city: {
    sky: ['#94b0c4', '#d4dcd0', '#f0e6c8'],
    sun: { dir: SUN.city, color: '#fff4dc', power: 3.5 },
    hemi: { sky: '#f0ead6', ground: '#7a6a50', power: 1.3 },
    fog: { color: '#e6dcc4', density: 0.0035 },
    exposure: 1.2,
    sat: 0.46,
    clouds: { color: '#fffaf0', opacity: 0.45 },
    vignette: 0.42,
  },
  // видения: тёплая дымка
  dream: {
    sky: ['#e8dcc4', '#efe4cc', '#f4ead4'],
    sun: { dir: SUN.dream, color: '#fff6e4', power: 2.4 },
    hemi: { sky: '#f6eedc', ground: '#a89070', power: 1.4 },
    fog: { color: '#efe4cc', density: 0.003 },
    exposure: 1.22,
    sat: 0.4,
    ink: '#20160e',
    paper: '#f2e2c0',
    vignette: 0.64,
  },
}

const views: Record<string, View3D> = {
  // Попасная
  wide: { at: wP(-3, 2.6, -2.2), w: 26, h: 13, pitch: 6 },
  crowd: { at: wP(-12.2, 1.5, -3.9), w: 10, h: 5.4, pitch: 6 },
  sign: { at: wP(NAME.x, PY + 2.7, NAME.z), w: 4.6, h: 3.2, pitch: 4 },
  kub: { at: wP(KUB.tap + 0.2, PY + 1.15, KUB.z1 + 0.4), w: 3.4, h: 2.6, yaw: 32, pitch: 6 },
  kettle: { at: wP(KUB.tap, PY + 0.72, KUB.z1 + 0.3), w: 1.0, h: 0.8, yaw: 58, pitch: 12 },
  run: { at: wP(FY_KUB[0], PY + 1.1, FY_KUB[1]), w: 6.4, h: 3.8, pitch: 6 },
  train: { at: wP(CAR_X + 1, 2.6, TZ - 1.2), w: 18, h: 9, pitch: 6 },
  step: { at: wP(-4, 6, -40), w: 60, h: 26, pitch: 2 },
  // зал харьковского вокзала
  hall: { at: [0, 3.3, -3.2], w: 19.5, h: 10, pitch: 5 },
  write: { at: [TBL.x, 1.15, TBL.z - 0.3], w: 2.6, h: 2.0, pitch: 10 },
  letter: { at: [TBL.x - 0.02, TBL.y + 0.02, TBL.z + 0.03], w: 0.4, h: 0.33, pitch: 62 },
  cap: { at: [TBL.x + 0.1, TBL.y + 0.1, TBL.z - 0.05], w: 1.2, h: 0.9, pitch: 30 },
  clock: { at: [-2.8, 4.75, H.zb + 0.3], w: 2.0, h: 1.6, pitch: 2 },
  okno: { at: [0, 2.8, -12], w: 10, h: 6, pitch: 3 },
  bufet: { at: [7.2, 1.6, -5.2], w: 4.6, h: 3.2, yaw: -28, pitch: 6 },
  passengers: { at: [-4.7, 1.25, -4.3], w: 6.8, h: 3.8, pitch: 6 },
  rozklad: { at: [H.x0 + 0.1, 3.6, -1.6], w: 2.4, h: 2.0, yaw: 64, pitch: 2 },
  // площадь
  gorod: { at: wS(0, 7.5, -12), w: 30, h: 19, pitch: 5 },
  tram: { at: wS(0, 2.2, -6), w: 13, h: 6.4, pitch: 6 },
  // видения
  ...VISION_FRAMES,
  // говорящий — по флагам
  fyodor: { at: [TBL.x, 1.15, TBL.z - 0.3], w: 2.6, h: 2.0, pitch: 10 },
}

export const kharkov3d: Scene3D = {
  id: 'kharkov',
  title: 'Харьков, вокзал',
  fov: 30,
  shadow: { center: [0, 0, 0], size: 22 },
  cast: [FYODOR_SHIRT_CAP, FYODOR_SHIRT, PASS_MUZHIK, PASS_BABA, STATIONMASTER, PASS_NEPMAN, DYADKO, PORTER, BARMAN, IPPOLIT_BALD_HAT, MATUSHKA, EVSTIGNEEV, KLAV_BED, FYODOR, FYODOR_COAT, IPPOLIT_BALD_COAT, OSTAP_VEST, KOROB],
  beasts: [CAB_HORSE, { kind: 'calf', coat: '#3a2a22', muzzle: '#6a5446' }],
  defaultTime: 'popas',
  times,
  liveViews: true,
  build(k) {
    const M = mats(k)
    const pop = popasnaya(k, M)
    const hl = hall(k, M)
    const sq = square(k, M)
    const vis = visions(k, M)
    people(k, { views: kharkov3d.views, pop, hall: hl, sq, vis })
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(kharkov3d.hotspots)) k.ball(0.03, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
    // подсветка участков спереди
    const fills = [point(k, wP(-6, 6, 14), '#fff0dc', 2.2, 40, 1.0), point(k, [-3, 5, 7], '#ffe8cc', 3.2, 22, 1.1), point(k, [4, 4, 5], '#ffe8cc', 2.0, 14, 1.2), point(k, wS(0, 8, 14), '#fff0dc', 2.2, 40, 1.0)]
    const outFill = point(k, [0, 4.5, -10], '#fff0dc', 2.4, 16, 1.2)
    cameraRig(k, times, { refDist: 24, refZ: 1, shadowCenter: [0, 1, -3], follow: true, followZ: -3 })
    k.timed.push((time) => {
      fills[0].intensity = time === 'popas' ? 2.2 : 0
      fills[1].intensity = time === 'day' ? 3.2 : 0
      fills[2].intensity = time === 'day' ? 2.0 : 0
      fills[3].intensity = time === 'city' ? 2.2 : 0
      outFill.intensity = time === 'day' ? 2.4 : 0
      for (const b of hl.sun) b.visible = time === 'day'
      vis.safeLight.intensity = time === 'dream' ? 2.2 : 0
    })
  },
  views,
  hotspots: {
    kettle: wP(KUB.tap, PY + 0.78, KUB.z1 + 0.3),
    letter: [TBL.x, TBL.y + 0.02, TBL.z + 0.02],
    cap: [TBL.x + 0.22, TBL.y + 0.06, TBL.z - 0.17],
    clock: [-2.8, 4.75, H.zb + 0.26],
    rozklad: [H.x0 + 0.1, 3.6, -1.6],
    chairs: [studioAt('chairs')[0], studioAt('chairs')[1] + 0.6, studioAt('chairs')[2] - 0.0],
    ryasa: [studioAt('home')[0] - 2.3, studioAt('home')[1] + 1.6, studioAt('home')[2] - 1.85],
    pochta: [studioAt('rostov')[0] + 1.5, studioAt('rostov')[1] + 1.5, studioAt('rostov')[2] - 0.78],
  },
}
