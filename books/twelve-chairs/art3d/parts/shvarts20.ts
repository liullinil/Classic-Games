// Общежитие имени Бертольда Шварца — дополнения главы XX «От Севильи до Гренады» (сцена shvarts).
// «Бросив Остапа и студента Иванопуло в трактире, Ипполит Матвеевич пробрался в розовый домик и занял позицию
// у несгораемой кассы»; «Многие люди проходили по коридору мимо Ипполита Матвеевича, но от них пахло табаком, или
// водкой, или аптекой, или суточными щами»; «Кто-то шел по коридору, натыкаясь на его эластичные стены и сладко
// бормоча»; «В пеналах стонали граммофоны»; видения серенады («От Севильи до Гренады…») и «нежнейший запах рисовой
// кашицы или вкусно изготовленного сена, которым госпожа Нордман-Северова так долго кормила знаменитого художника
// Илью Репина».
//
// Флаги (сцена shvarts):
//   pfefer  = walk (идёт по коридору, качаясь) | ask («— Скажите, пожалуйста, где здесь живут Пфеферкорны?») |
//             crawl («не дождавшись его, пополз дальше»);
//   passers = 1 — по тёмному коридору идут жильцы: курильщик, с бутылкой, с аптечным пузырьком, с кастрюлей щей;
//   gram    = 1 — в пеналах граммофоны с трубами;
//   vision  = spain (серенада: балкон, гитара, золотые края Альпухары) | kasha (рисовая кашица и сено) — время dream.
// Виды: smell, pfefer (говорящий), gram, spain, balcony, kasha.

import * as THREE from 'three'
import type { View3D } from '../../../../src/stage3d/diorama'
import { ARMS, doll, type Doll, type Pose } from '../../../../src/stage3d/doll'
import type { Flags, Kit, V3 } from '../../../../src/stage3d/kit'
import { canvasTex, planks, plaster, softDisc, stains, wallpaper } from '../../../../src/stage3d/textures'
import { IPPOLIT_BALD_HAT, LIZA } from '../cast'
import { BEREMENNAYA, EKSHIMIK, IVAN_ANDREEVICH, SOSEDKA } from '../cast/ch16'
import { PFEFER } from '../cast/ch20'
import { rep, tm } from './cutaway'
import { drape, rod, soft } from './shapes'

const RED = '#c8321f'

/** Что нужно от дома: уровни этажей, касса, пеналы, лестницы. */
export interface Shvarts20At {
  /** Пол второго этажа (коридор) и мезонина. */
  F2: number
  FM: number
  /** Касса: x — середина, z — задняя грань. */
  safeX: number
  /** Левые края пеналов мезонина (x) — по порядку. */
  penX: number[]
  /** Дверь комнаты Иванопуло (x) — до неё идут жильцы. */
  ivX: number
  /** Верх парадной лестницы (x) — отсюда входят в коридор. */
  stairX: number
}

/** Студии видений гл. XX — высоко над двором, рядом с видениями гл. XVII (там их освещает солнце dream). */
export const V20: Record<'spain' | 'kasha', V3> = {
  spain: [6.0, 27.0, 16.0],
  kasha: [12.4, 27.0, 16.0],
}

export const SHVARTS20_CAST = [PFEFER]

export const SHVARTS20_VIEWS: Record<string, View3D> = {
  smell: { at: [-0.9, 0, 0.95], w: 6.2, h: 3.0, pitch: 4 },
  gram: { at: [0, 0, -1.45], w: 2.0, h: 1.7, pitch: 56 },
  spain: { at: [V20.spain[0] - 0.1, V20.spain[1] + 2.1, V20.spain[2] - 0.4], w: 6.0, h: 4.8, pitch: 4 },
  balcony: { at: [V20.spain[0] - 0.6, V20.spain[1] + 2.2, V20.spain[2] - 0.3], w: 3.6, h: 3.4, pitch: -2 },
  kasha: { at: [V20.kasha[0] + 0.1, V20.kasha[1] + 1.2, V20.kasha[2] - 0.3], w: 3.4, h: 2.5, pitch: 14 },
  pfefer: { at: [-0.4, 0, 1.1], w: 2.4, h: 2.0, pitch: 4 },
}

/** Серенада: «Гаснут дальней Альпухары золотистые края»; Гвадалквивир, Гиральда, поезда в Кастилию, пароход. */
function spainTex(): THREE.CanvasTexture {
  return canvasTex('shv20-spain', 1024, 768, (ctx, w, h, rnd) => {
    const g = ctx.createLinearGradient(0, 0, 0, h * 0.7)
    g.addColorStop(0, '#2a3a5a')
    g.addColorStop(0.55, '#a8708a')
    g.addColorStop(1, '#f2c66a')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    // звёзды
    ctx.fillStyle = 'rgba(255,250,230,0.8)'
    for (let i = 0; i < 40; i++) ctx.fillRect(rnd() * w, rnd() * h * 0.3, 2, 2)
    // дальние горы Альпухары с золотыми краями
    const ridge = (base: number, amp: number, col: string, edge: string) => {
      ctx.beginPath()
      ctx.moveTo(0, h)
      const pts: [number, number][] = []
      for (let x = 0; x <= w; x += 32) pts.push([x, base - Math.abs(Math.sin(x * 0.007 + base)) * amp - rnd() * amp * 0.3])
      for (const [x, y] of pts) ctx.lineTo(x, y)
      ctx.lineTo(w, h)
      ctx.fillStyle = col
      ctx.fill()
      ctx.strokeStyle = edge
      ctx.lineWidth = 3
      ctx.beginPath()
      pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)))
      ctx.stroke()
    }
    ridge(h * 0.52, 90, '#6a5a6a', 'rgba(255,214,120,0.9)')
    ridge(h * 0.6, 60, '#4a4250', 'rgba(255,200,110,0.6)')
    // Гиральда
    const gx = w * 0.18
    ctx.fillStyle = '#2e2630'
    ctx.fillRect(gx - 22, h * 0.3, 44, h * 0.4)
    ctx.fillRect(gx - 15, h * 0.22, 30, h * 0.08)
    ctx.fillRect(gx - 9, h * 0.15, 18, h * 0.07)
    ctx.beginPath()
    ctx.moveTo(gx - 9, h * 0.15)
    ctx.lineTo(gx, h * 0.1)
    ctx.lineTo(gx + 9, h * 0.15)
    ctx.fill()
    ctx.fillStyle = 'rgba(255,214,120,0.8)'
    for (let i = 0; i < 4; i++) ctx.fillRect(gx - 4, h * (0.34 + i * 0.08), 8, 14)
    // виадук и поезд в Кастилию — с дымком
    ctx.fillStyle = '#3a3038'
    ctx.fillRect(w * 0.55, h * 0.6, w * 0.4, 10)
    for (let i = 0; i < 7; i++) {
      const x = w * 0.56 + i * w * 0.057
      ctx.beginPath()
      ctx.moveTo(x, h * 0.72)
      ctx.lineTo(x, h * 0.61)
      ctx.arc(x + w * 0.0285, h * 0.61 + 2, w * 0.0285, Math.PI, 0)
      ctx.lineTo(x + w * 0.057, h * 0.72)
      ctx.lineTo(x + w * 0.05, h * 0.72)
      ctx.lineTo(x + w * 0.05, h * 0.64)
      ctx.lineTo(x + 7, h * 0.64)
      ctx.lineTo(x + 7, h * 0.72)
      ctx.fill()
    }
    ctx.fillStyle = '#241e24'
    for (let i = 0; i < 5; i++) ctx.fillRect(w * 0.62 + i * 34, h * 0.585, 30, 14)
    ctx.fillRect(w * 0.62 + 5 * 34, h * 0.575, 26, 24)
    ctx.fillStyle = 'rgba(230,220,210,0.45)'
    for (let i = 0; i < 6; i++) {
      ctx.beginPath()
      ctx.ellipse(w * 0.62 + 5 * 34 + 14 - i * 26, h * 0.55 - i * 8, 12 + i * 5, 7 + i * 2, 0, 0, Math.PI * 2)
      ctx.fill()
    }
    // Гвадалквивир и пароход
    ctx.fillStyle = '#5a5a78'
    ctx.fillRect(0, h * 0.72, w, h * 0.1)
    ctx.fillStyle = 'rgba(255,214,120,0.5)'
    for (let i = 0; i < 26; i++) ctx.fillRect(rnd() * w, h * (0.73 + rnd() * 0.08), 30 + rnd() * 30, 2)
    ctx.fillStyle = '#2a2230'
    ctx.fillRect(w * 0.34, h * 0.735, 120, 18)
    ctx.fillRect(w * 0.36, h * 0.715, 70, 12)
    ctx.fillRect(w * 0.38, h * 0.67, 8, 26)
    ctx.fillStyle = 'rgba(255,224,150,0.9)'
    for (let i = 0; i < 6; i++) ctx.fillRect(w * 0.345 + i * 18, h * 0.742, 6, 5)
    // кипарисы
    ctx.fillStyle = '#2a2a24'
    for (const x of [w * 0.06, w * 0.28, w * 0.5, w * 0.9]) {
      ctx.beginPath()
      ctx.ellipse(x, h * 0.66, 10, 48, 0, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.fillStyle = '#3a3036'
    ctx.fillRect(0, h * 0.82, w, h * 0.18)
  })
}

/** Дачная стена в Пенатах: обои и окно в сад. */
function penatyTex(): THREE.CanvasTexture {
  return canvasTex('shv20-penaty', 1024, 768, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#d8ccb0'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = 'rgba(120,100,70,0.18)'
    for (let x = 0; x < w; x += 64) ctx.fillRect(x, 0, 6, h)
    // окно в сад
    const wx = w * 0.55
    ctx.fillStyle = '#efe8d8'
    ctx.fillRect(wx - 6, h * 0.12, w * 0.36 + 12, h * 0.5 + 12)
    const g = ctx.createLinearGradient(0, h * 0.12, 0, h * 0.62)
    g.addColorStop(0, '#c8d4c8')
    g.addColorStop(1, '#7a8a5a')
    ctx.fillStyle = g
    ctx.fillRect(wx, h * 0.12 + 6, w * 0.36, h * 0.5)
    ctx.fillStyle = '#5a6a44'
    for (let i = 0; i < 9; i++) {
      ctx.beginPath()
      ctx.ellipse(wx + rnd() * w * 0.36, h * (0.4 + rnd() * 0.15), 30, 40, 0, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.fillStyle = '#efe8d8'
    ctx.fillRect(wx + w * 0.18 - 3, h * 0.12, 6, h * 0.5 + 6)
    ctx.fillRect(wx, h * 0.37, w * 0.36, 6)
    stains(ctx, w, h, rnd, 8, 0.12, 0.3)
  })
}

export interface Shvarts20 {
  /** Обновлять на каждом кадре (часы сцены). */
  tick(t: number, dt: number): void
  /** Реакция на флаги. */
  flags(f: Flags): void
}

export function shvarts20(k: Kit, at: Shvarts20At, views: Record<string, View3D>): Shvarts20 {
  const { F2, FM } = at
  // дописать высоты к общим видам
  views.smell = { ...SHVARTS20_VIEWS.smell, at: [SHVARTS20_VIEWS.smell.at[0], F2 + 1.1, SHVARTS20_VIEWS.smell.at[2]] }
  views.pfefer = { ...SHVARTS20_VIEWS.pfefer, at: [-0.4, F2 + 1.2, 1.1] }
  views.gram = { ...SHVARTS20_VIEWS.gram, at: [at.penX[1] + 1.0, FM + 0.3, -1.45] }
  const iron = k.mat('#2e2c2a', { rough: 0.45, metal: 0.55 })
  const brass = k.mat('#c9a24a', { rough: 0.3, metal: 0.8 })

  // ── граммофоны в пеналах ──
  const grams = k.group()
  const gramAt: V3[] = [
    [at.penX[1] + 1.1, FM, -1.55],
    [at.penX[2] + 0.5, FM + 0.62, -4.15],
  ]
  for (const [x, y, z] of gramAt) {
    const g = k.group(x, y, z, { parent: grams, ry: 20 })
    k.box(0.3, 0.13, 0.3, k.mat('#4a2e1c', { rough: 0.5 }), 0, 0, 0, { parent: g })
    k.cyl(0.13, 0.13, 0.012, k.mat('#141210', { rough: 0.4 }), 0, 0.13, 0, { parent: g, seg: 18 })
    rod(k, [0.1, 0.14, -0.1], [0.1, 0.32, -0.1], 0.012, brass, g, 5)
    // труба — раструб
    const horn = k.lathe(
      [
        [0.015, 0],
        [0.02, 0.08],
        [0.04, 0.2],
        [0.09, 0.32],
        [0.19, 0.4],
        [0.2, 0.41],
      ],
      k.mat('#b8903a', { rough: 0.3, metal: 0.8, side: THREE.DoubleSide }),
      0.1,
      0.3,
      -0.1,
      { parent: g },
    )
    horn.rotation.set(-1.1, 0.4, 0)
  }
  grams.visible = false

  // ── жильцы, пахнущие табаком, водкой, аптекой и щами ──
  const STAND: Pose = { sit: false, lean: 0, twist: 0, bow: 0, head: [0, 0, 0], armL: ARMS.down, armR: ARMS.down }
  const passers = [
    doll(k, EKSHIMIK, at.stairX, 1.35, { ...STAND, turn: 90, armR: [70, -10, 110, -40] }),
    doll(k, IVAN_ANDREEVICH, at.stairX, 1.35, { ...STAND, turn: 90, armR: [20, -6, 30, 0] }),
    doll(k, BEREMENNAYA, at.stairX, 1.35, { ...STAND, turn: 90, armR: [40, -10, 70, -30] }),
    doll(k, SOSEDKA, at.stairX, 1.35, { ...STAND, turn: 90, armL: [50, -10, 60, -20], armR: [50, 10, 60, -20] }),
  ]
  // папироса — огонёк у губ курильщика
  const ember = k.ball(0.012, k.glow('#ff9a40'), 0, -0.05, 0.12, { parent: passers[0].armR.c, cast: false })
  // бутылка, пузырёк, кастрюля щей
  k.cyl(0.03, 0.03, 0.24, k.mat('#2a3a24', { rough: 0.15, metal: 0.2 }), 0, -0.24, 0.02, { parent: passers[1].armR.c, seg: 8 })
  k.cyl(0.018, 0.022, 0.08, k.mat('#5a3a2a', { rough: 0.1, transparent: true, opacity: 0.8 }), 0, -0.1, 0.03, { parent: passers[2].armR.c, seg: 8 })
  const pot = k.group(0, -0.06, 0.2, { parent: passers[3].torso })
  k.cyl(0.15, 0.13, 0.16, k.mat('#5a5a5e', { rough: 0.4, metal: 0.5 }), 0, 0, 0, { parent: pot, seg: 14 })
  const steam = Array.from({ length: 4 }, () => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDisc('#e8e4dc'), transparent: true, opacity: 0.3, depthWrite: false }))
    s.scale.set(0.15, 0.15, 1)
    pot.add(s)
    return s
  })
  for (const d of passers) {
    d.root.position.y = F2
    d.root.visible = false
  }
  let passOn = false
  let passT = 0

  // ── искатель Пфеферкорнов ──
  const pf = doll(k, PFEFER, at.stairX, 1.3, { ...STAND, turn: 90 })
  pf.root.position.y = F2
  pf.root.visible = false
  k.talker('pfefer', pf)
  let pfMode = ''
  let pfSeq = 0

  // ── видения: серенада ──
  const visSets: Record<string, THREE.Group> = {}
  {
    const [x, y, z] = V20.spain
    const g = k.group(x, y, z)
    visSets.spain = g
    const st = k.group(0, 0, 0, { parent: g })
    const W = 6.6
    const D = 3.8
    const HH = 5.6
    const cob = tm(k, rep(plaster('#a8907a', { worn: 0.6, key: 'shv20-cob' }), 1 / 1.6), { rough: 1 })
    k.box(W, 0.12, D, cob, 0, -0.12, 0, { parent: st })
    k.box(W, HH, 0.12, k.mat('#ffffff', { map: spainTex(), rough: 1 }), 0, -0.12, -D / 2, { parent: st })
    for (const s of [-1, 1]) k.box(0.12, HH, D * 0.6, k.mat('#3a3036', { rough: 1 }), s * (W / 2 - 0.06), -0.12, -D / 2 + D * 0.3, { parent: st })
    // белый испанский дом с балконом
    const wallM = tm(k, rep(plaster('#efe6d6', { worn: 0.4, key: 'shv20-casa' }), 1 / 2), { rough: 0.95 })
    k.box(2.8, 4.4, 1.0, wallM, -1.7, 0, -1.2, { parent: st })
    k.box(3.0, 0.18, 1.2, k.mat('#a8502e', { rough: 0.8 }), -1.7, 4.4, -1.2, { parent: st })
    // дверь на балкон — тёмная арка; балкон с решёткой; горшки с красной геранью
    k.box(0.8, 1.7, 0.04, k.mat('#2a2026', { rough: 1 }), -1.4, 2.3, -0.69, { parent: st })
    k.box(1.4, 0.1, 0.62, k.mat('#8a8070', { rough: 0.9 }), -1.4, 2.2, -0.4, { parent: st })
    for (let i = 0; i <= 8; i++) k.cyl(0.012, 0.012, 0.8, iron, -2.05 + i * 0.16, 2.3, -0.1, { parent: st, seg: 5, cast: false })
    for (const zz of [-0.12, -0.68]) rod(k, [-2.1, 3.1, zz], [-0.7, 3.1, zz], 0.018, iron, st, 6)
    for (let i = 0; i <= 3; i++) k.cyl(0.012, 0.012, 0.8, iron, -2.08 + (i % 2) * 1.36, 2.3, -0.2 - Math.floor(i / 2) * 0.4, { parent: st, seg: 5, cast: false })
    for (const px of [-1.95, -0.85]) {
      k.cyl(0.07, 0.05, 0.12, k.mat('#a8603a', { rough: 0.8 }), px, 3.1, -0.15, { parent: st, seg: 8 })
      for (let j = 0; j < 4; j++) k.ball(0.04, k.mat(RED, { rough: 0.8 }), px - 0.04 + (j % 2) * 0.08, 3.26 + Math.floor(j / 2) * 0.05, -0.15, { parent: st, seg: 6 })
    }
    // фонарь на углу
    k.box(0.4, 0.04, 0.04, iron, -0.2, 3.0, -0.7, { parent: st })
    k.ball(0.1, k.glow('#ffd890'), 0.0, 2.85, -0.62, { parent: g, cast: false })
    k.bake(st)
    // она — на балконе; он — внизу, с гитарой, в красном плаще
    const liza = doll(k, LIZA, -1.4, -0.35, { ...STAND, turn: 30, bow: 18, armL: [60, -10, 40, -20], armR: [60, 10, 40, -20], head: [0, 26, 0] }, { parent: g })
    liza.root.position.y = 2.32
    const ipp = doll(k, IPPOLIT_BALD_HAT, 0.9, 0.5, { ...STAND, turn: -125, armL: [50, -30, 80, -40], armR: [40, 20, 60, -20], head: [0, -28, 0] }, { parent: g })
    const gtr = k.group(0, 0.15, 0.2, { parent: ipp.torso })
    const wood = k.mat('#a8743a', { rough: 0.4 })
    k.ball(0.17, wood, 0, 0, 0, { parent: gtr, scale: [1, 1.25, 0.32] })
    k.ball(0.13, wood, 0, 0.26, 0, { parent: gtr, scale: [1, 1.1, 0.32] })
    k.cyl(0.045, 0.045, 0.012, k.mat('#1a1410', { rough: 0.5 }), 0, 0.12, 0.05, { parent: gtr, rx: 90 })
    k.box(0.05, 0.55, 0.03, k.mat('#3a2418', { rough: 0.5 }), 0, 0.36, 0, { parent: gtr })
    k.box(0.08, 0.14, 0.035, k.mat('#3a2418', { rough: 0.5 }), 0, 0.9, 0, { parent: gtr })
    gtr.rotation.set(0, Math.PI / 2, -0.9)
    // плащ — красный, на плечах
    drape(k, 0.62, 1.15, 4, 0.05, k.mat('#a8281c', { rough: 0.8, side: THREE.DoubleSide }), 0, 0.36, -0.17, { parent: ipp.torso, gather: -0.4 })
    g.userData.dolls = [liza, ipp]
  }
  // ── видения: рисовая кашица и сено ──
  {
    const [x, y, z] = V20.kasha
    const g = k.group(x, y, z)
    visSets.kasha = g
    const st = k.group(0, 0, 0, { parent: g })
    const W = 5.0
    const D = 3.4
    k.box(W, 0.12, D, tm(k, rep(planks('#8a6a48', { dir: 'h', n: 8, worn: 0.4, key: 'shv20-penaty-floor' }), 1 / 2), { rough: 0.9 }), 0, -0.12, 0, { parent: st })
    k.box(W, 4.4, 0.12, k.mat('#ffffff', { map: penatyTex(), rough: 1 }), 0, -0.12, -D / 2, { parent: st })
    for (const s of [-1, 1]) k.box(0.12, 4.4, D * 0.6, tm(k, rep(wallpaper('#d8ccb0', '#c8bc9c', '#8a7a5a'), 1 / 1.4), { rough: 0.9 }), s * (W / 2 - 0.06), -0.12, -D / 2 + D * 0.3, { parent: st })
    // круглый стол под скатертью
    const wood = k.mat('#5a3a24', { rough: 0.6 })
    k.cyl(0.6, 0.6, 0.04, wood, -0.4, 0.74, -0.2, { parent: st, seg: 24 })
    k.cyl(0.66, 0.62, 0.3, k.mat('#ece6d6', { rough: 1 }), -0.4, 0.5, -0.2, { parent: st, seg: 24 })
    k.cyl(0.06, 0.08, 0.74, wood, -0.4, 0, -0.2, { parent: st, seg: 8 })
    // миска рисовой кашицы
    k.lathe([[0.001, 0], [0.08, 0], [0.13, 0.04], [0.15, 0.09], [0.145, 0.095]], k.mat('#e8e2d0', { rough: 0.3 }), -0.7, 0.78, -0.1, { parent: st })
    k.ball(0.12, k.mat('#f6f2e6', { rough: 0.9 }), -0.7, 0.86, -0.1, { parent: st, scale: [1, 0.35, 1] })
    // тарелка «вкусно изготовленного сена»
    k.cyl(0.18, 0.14, 0.025, k.mat('#efeadc', { rough: 0.3 }), -0.15, 0.78, -0.3, { parent: st, seg: 20 })
    const hay = k.mat('#c8a85a', { rough: 1 })
    for (let i = 0; i < 26; i++) {
      const a = (i / 26) * Math.PI * 2
      const r = 0.03 + (i % 5) * 0.022
      k.box(0.16, 0.008, 0.008, hay, -0.15 + Math.cos(a) * r, 0.81 + (i % 4) * 0.012, -0.3 + Math.sin(a) * r, { parent: st, ry: (i * 47) % 180, rz: (i % 3) * 8, cast: false })
    }
    // мольберт с холстом, палитра
    const ez = k.group(1.4, 0, -0.6, { parent: st, ry: -20 })
    for (const s of [-1, 1]) rod(k, [s * 0.3, 0, 0.2], [s * 0.05, 1.9, 0], 0.02, wood, ez, 5)
    rod(k, [0, 0, -0.4], [0, 1.7, 0], 0.02, wood, ez, 5)
    k.box(0.7, 0.04, 0.06, wood, 0, 0.8, 0.12, { parent: ez })
    k.box(0.66, 0.84, 0.03, k.mat('#c8b890', { rough: 0.8 }), 0, 0.84, 0.1, { parent: ez })
    soft(k, 0.36, 0.03, 0.26, 0.01, k.mat('#d8c8a0', { rough: 0.6 }), 1.0, 0.78, 0.3, st)
    for (let i = 0; i < 4; i++) k.ball(0.022, k.mat([RED, '#3a5a8a', '#d8b04a', '#4a6a3a'][i], { rough: 0.6 }), 0.92 + i * 0.06, 0.81, 0.28, { parent: st, scale: [1, 0.4, 1] })
    k.bake(st)
  }
  for (const g of Object.values(visSets)) g.visible = false

  // ── флаги ──
  const flags = (f: Flags): void => {
    grams.visible = f.gram === '1'
    for (const [id, g] of Object.entries(visSets)) g.visible = f.vision === id
    const on = f.passers === '1'
    // жильцы уже в пути: первые двое — в коридоре с первого кадра
    if (on && !passOn) passT = 6
    passOn = on
    if (!on) for (const d of passers) d.root.visible = false
    const pm = f.pfefer ?? ''
    if (pm !== pfMode) {
      pfMode = pm
      const my = ++pfSeq
      pf.root.visible = !!pm
      if (pm === 'walk') {
        pf.place(at.stairX + 0.2, 1.25, 90).set({ ...STAND, turn: 90, bow: 8, armL: [40, -30, 30, 0], armR: [60, 30, 40, 0], head: [0, 10, 12] })
        pf.sway = 6
        void pf.walkTo(-0.5, 1.2, 0.45).then(() => {
          if (my === pfSeq) void pf.pose({ turn: 80 }, 0.4)
        })
      } else if (pm === 'ask') {
        pf.place(-0.5, 1.2, 80).set({ ...STAND, turn: 80, bow: 6, lean: 4, armL: [30, -20, 40, 0], armR: [80, 20, 60, -20], head: [-10, 6, 10] })
        pf.sway = 5
      } else if (pm === 'crawl') {
        // «пополз дальше»: на четвереньках вдоль коридора к винтовой лестнице
        pf.place(-0.4, 1.38, 90).set({ ...STAND, squat: true, turn: 90, bow: 62, armL: [70, -10, 10, 0], armR: [70, 10, 10, 0], head: [0, -30, 0] })
        pf.sway = 0
        void pf.walkTo(3.3, 1.38, 0.32)
      }
    }
    if (pm === 'ask') views.pfefer = { at: [-0.35, F2 + 1.3, 1.15], w: 2.0, h: 1.8, yaw: -16, pitch: 4 }
    else views.pfefer = { at: [-0.4, F2 + 1.2, 1.1], w: 2.6, h: 2.1, pitch: 4 }
  }

  // ── покадрово ──
  const tick = (t: number, dt: number): void => {
    if (passOn) {
      passT += dt
      const span = at.ivX - 0.3 - at.stairX
      passers.forEach((d, i) => {
        const q = (passT * 0.75 - i * 3.0) / span
        const run = q - Math.floor(q)
        const started = passT * 0.75 - i * 3.0 > 0
        d.root.visible = started && run < 0.97
        if (!started) return
        d.root.position.set(at.stairX + run * span, F2, 1.32 + Math.sin(i * 2) * 0.05)
        d.v.turn = 90
        const ph = passT * 6 + i
        d.v.legL0 = Math.sin(ph) * 16
        d.v.legR0 = -Math.sin(ph) * 16
      })
      ember.scale.setScalar(1 + 0.4 * Math.sin(t * 5))
      steam.forEach((s, i) => {
        const q = (t * 0.4 + i / steam.length) % 1
        s.position.set(Math.sin(q * 6 + i) * 0.04, 0.18 + q * 0.4, 0)
        s.material.opacity = 0.32 * (1 - q)
      })
    }
    // пьяный бормочет и качается
    if (pfMode) {
      pf.v.headZ = 10 + Math.sin(t * 1.3) * 8
      if (pfMode === 'walk') {
        // натыкается на стены: зигзаг поперёк коридора
        pf.root.position.z = 1.0 + Math.sin(t * 1.6) * 0.32
        pf.v.lean = Math.sin(t * 1.6) * 9
      }
      if (pfMode === 'crawl') {
        const ph = t * 5
        pf.v.armL0 = 70 + Math.sin(ph) * 20
        pf.v.armR0 = 70 - Math.sin(ph) * 20
      }
    }
    // серенада: он перебирает струны, она склоняется с балкона
    if (visSets.spain.visible) {
      const [liza, ipp] = visSets.spain.userData.dolls as Doll[]
      ipp.v.armR0 = 40 + Math.sin(t * 9) * 8
      liza.v.bow = 18 + Math.sin(t * 0.8) * 4
    }
  }
  return { tick, flags }
}
