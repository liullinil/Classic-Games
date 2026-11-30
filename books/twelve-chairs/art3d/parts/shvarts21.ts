// Общежитие имени Бертольда Шварца — дополнения главы XXI «Экзекуция» (сцена shvarts, время evening).
// «На Сивцевом Вражке рояли, мандолины и гармоники праздновали весну. Окна были распахнуты. Цветники в глиняных
// горшочках заполняли подоконники. Толстый человек, с раскрытой волосатой грудью, в подтяжках, стоял у окна и
// страстно пел. Вдоль стены медленно пробирался кот. В продуктовых палатках пылали керосиновые лампочки»;
// «У розового домика прогуливался Коля»; «Ипполит Матвеевич стоял наискось от дома, прислонясь к чугунной
// посольской ограде»; «— Гражданин Михельсон! — крикнул Остап»; «с улицы донесся свист, и Остап отправился получать
// агентурные сведения от беспризорных»; «Точный адрес его Остап записал в блокнот»; «В запасе имелись: картина
// «Большевики пишут письмо Чемберлену», чайное ситечко…».
//
// Флаги (сцена shvarts):
//   spring  = 1 — весенний вечер: распахнутые створки окон, цветы в глиняных горшочках, вторая палатка с керосиновой
//             лампочкой, гармонист на лавочке у ворот;
//   singer  = 1 — толстяк в подтяжках поёт у окна кухни;   kot = 1 — кот пробирается вдоль стены;
//   ivwin   = open — окно Иванопуло распахнуто (Остап кричит вниз);
//   agents  = whistle (свистят под окном) | 4 (четверо у фонаря) | 6 (прибежали ещё двое) | pay («рубль на гонца»);
//   bloknot = 1 — блокнот с адресами на подоконнике;   zapas = 1 — картина и чайное ситечко у Иванопуло.
//   ostap = walk21 | egg21 (подзадоривает) | window21 | shout21 | room21 | boys21 | pay21 | comb21;
//   ipp   = walk21 | greet21 | hit21 | elbow21 | fence21 | room21 | duel21 | sit21;
//   kolya = pace21 | greet21 | hit21 | slap21 | neck21 | pocket21 | away21.
// Эффекты: punch21 (в ухо), slap21 (по щеке), neck21 (по шее), whistle (свист).
// Виды: vrazhek21, okna21, singer, kot, stall21, kolya21, bit21, ograda, window21, room21, whistle21, boys21,
//   ag0…ag5, bloknot, zapas; говорящие besp, malch, gonets.

import * as THREE from 'three'
import type { View3D } from '../../../../src/stage3d/diorama'
import { ARMS, doll, type Doll, type Pose } from '../../../../src/stage3d/doll'
import type { Flags, Kit, V3 } from '../../../../src/stage3d/kit'
import { canvasTex, softDisc, stains } from '../../../../src/stage3d/textures'
import { AGENTY, TOLSTYAK } from '../cast/ch21'
import { cat, catIdle } from './critters'
import { rod } from './shapes'

const RED = '#c8321f'
const SERIF = "'Old Standard TT', Georgia, serif"
const HAND = "'Old Standard TT', Georgia, serif"

/** Что нужно от дома. */
export interface Shvarts21At {
  YG: number
  F1: number
  F2: number
  ZB: number
  T: number
  /** Комната Иванопуло: середина, окно (x, низ проёма, ширина, высота), дверь (x). */
  ivMid: number
  ivWin: { x: number; y0: number; w: number; h: number }
  iv0: number
  xr: number
  /** Окна первого этажа (x) — у окна кухни поёт толстяк. */
  win1: number[]
  /** Газовый фонарь, палатка, посольская ограда. */
  lamp: { x: number; z: number }
  stall: { x: number; z: number }
  fenceZ: number
  /** Окно Иванопуло: рама со стеклом (прячется, когда окно распахнуто) и вечерний свет в нём. */
  ivSash: THREE.Object3D
  ivLit: THREE.Object3D | null
}

/** Места кукол гл. XXI (сцена shvarts сливает их со своими: Object.assign). */
export interface Spot21 {
  x: number
  z: number
  y: number
  turn: number
  pose?: Pose
  frame?: View3D
  from?: [number, number]
  hat?: boolean
  legs?: number
}

const sp = (x: number, z: number, y: number, turn: number, pose: Pose = {}, more: Partial<Spot21> = {}): Spot21 => ({ x, z, y, turn, pose, ...more })
const turnTo = (fx: number, fz: number, tx: number, tz: number) => (Math.atan2(tx - fx, tz - fz) * 180) / Math.PI

/** Переулок: тротуар у дома — z ≈ −5.9; кадры смотрят от посольства на дом (yaw 180). */
const LANE_F = (x: number, y: number, z: number, w = 3.4, pitch = 8): View3D => ({ at: [x, y, z], w, h: w * 0.8, yaw: 180, pitch })

export function spots21(a: { YG: number; F2: number; ivMid: number; ivWinY0: number; iv0: number; ZB: number; lamp: { x: number; z: number }; fenceZ: number }) {
  const W = a.YG + 0.15
  const bit = LANE_F(-2.6, a.YG + 1.15, -5.85, 3.6)
  const win: View3D = { at: [a.ivMid, a.F2 + 1.45, -4.6], w: 2.4, h: 2.2, yaw: 180, pitch: 6 }
  const room: View3D = { at: [a.ivMid, a.F2 + 1.05, -2.0], w: 2.0, h: 2.3, pitch: 8 }
  const fence: View3D = { at: [1.25, a.YG + 1.05, a.fenceZ + 0.4], w: 2.6, h: 2.3, pitch: 6 }
  const boys: View3D = LANE_F(a.lamp.x - 1.8, a.YG + 1.0, -6.0, 3.6, 10)
  const ostap: Record<string, Spot21> = {
    walk21: sp(-4.55, -5.45, W, 62, { armL: ARMS.back, armR: ARMS.back }, { from: [0.6, -5.7], frame: bit }),
    egg21: sp(-4.35, -5.5, W, 70, { bow: 8, armL: [24, 40, 110, 40], armR: [24, 40, 110, 40], head: [0, 6, 0] }, { frame: bit }),
    window21: sp(a.ivMid + 0.05, -4.2, a.F2, 180, { bow: 8, armL: [40, -10, 50, -20], armR: [40, -10, 50, -20], head: [0, 22, 0] }, { frame: win }),
    shout21: sp(a.ivMid + 0.05, -4.3, a.F2, 180, { bow: 14, armL: [50, -10, 40, -20], armR: [150, 20, 30, 0], head: [0, 16, 0] }, { frame: win }),
    room21: sp(a.ivMid + 0.22, -3.85, a.F2, 8, { armL: ARMS.crossed, armR: ARMS.crossedB, head: [-6, 4, 0], lean: -3 }, { frame: room }),
    boys21: sp(a.lamp.x - 2.75, -6.1, W, 92, { armL: ARMS.back, armR: [40, -10, 70, -30], head: [0, 10, 0] }, { from: [2.2, -5.5], frame: boys }),
    pay21: sp(a.lamp.x - 2.75, -6.1, W, 92, { armL: [50, -10, 70, -30], armR: [64, -6, 20, 0], bow: 6 }, { frame: boys }),
    comb21: sp(a.ivMid + 0.42, -1.75, a.F2, 200, { armL: ARMS.back, armR: [60, -10, 110, -50], head: [0, 12, 0], bow: 6 }, { frame: room }),
  }
  const ipp: Record<string, Spot21> = {
    walk21: sp(-1.95, -5.95, W, -90, { armL: ARMS.down, armR: ARMS.down }, { from: [3.4, -5.95], frame: bit, hat: true }),
    greet21: sp(-1.95, -5.95, W, -90, { bow: 10, armL: ARMS.down, armR: [56, -6, 20, 0], head: [0, 8, 0] }, { frame: bit }),
    hit21: sp(-1.85, -5.95, W, -100, { lean: 14, bow: -4, armL: [30, -10, 120, -40], armR: ARMS.down, head: [-30, 0, 18] }, { frame: bit }),
    elbow21: sp(-1.85, -5.95, W, -100, { lean: 8, armL: [100, -40, 110, -20], armR: ARMS.down, head: [-20, 10, 10] }, { frame: bit }),
    fence21: sp(1.25, a.fenceZ + 0.42, W, 6, { lean: -5, bow: 10, armL: ARMS.back, armR: ARMS.back, head: [0, 18, 0] }, { frame: fence, hat: true }),
    room21: sp(a.ivMid - 0.18, -1.95, a.F2, 160, { armL: [60, -14, 60, -20], armR: [90, 10, 70, -20], head: [0, -4, 0] }, { from: [a.iv0 + 0.3, 0.85], frame: room }),
    duel21: sp(a.ivMid - 0.18, -1.95, a.F2, 160, { bow: -6, armL: [40, -14, 60, -20], armR: [140, 10, 30, 0], head: [0, -10, 0] }, { frame: room }),
    sit21: sp(a.ivMid - 0.3, -1.3, a.F2, 172, { sit: true, seat: 0.12, bow: 10, armL: ARMS.lap, armR: ARMS.lap, head: [0, 4, 0] }, { frame: room, legs: 80 }),
  }
  const kolya: Record<string, Spot21> = {
    pace21: sp(-4.8, -6.0, W, 90, { armL: ARMS.back, armR: ARMS.back }, { from: [-6.8, -6.0], frame: LANE_F(-5.6, a.YG + 1.15, -5.95, 3.2) }),
    greet21: sp(-3.95, -6.05, W, turnTo(-3.95, -6.05, -4.55, -5.45), { bow: 26, armL: ARMS.down, armR: ARMS.down, head: [0, 18, 0] }, { frame: bit }),
    hit21: sp(-2.55, -5.98, W, 92, { armL: ARMS.down, armR: [110, 30, 40, 0], bow: 6 }, { frame: bit }),
    slap21: sp(-2.5, -5.98, W, 92, { armL: ARMS.down, armR: [100, 10, 30, 0], head: [0, -14, 0] }, { frame: bit }),
    neck21: sp(-2.45, -5.98, W, 96, { armL: ARMS.down, armR: [150, 20, 60, 0], bow: 4 }, { frame: bit }),
    pocket21: sp(-2.6, -5.98, W, 92, { armL: ARMS.down, armR: [-8, 6, 40, 30], head: [0, -6, 0] }, { frame: bit }),
    away21: sp(-12.0, -6.1, W, -90, { armL: ARMS.down, armR: [-8, 6, 40, 30] }, { frame: LANE_F(-6.0, a.YG + 1.2, -6.0, 6.4) }),
  }
  return { ostap, ipp, kolya }
}

/** Виды гл. XXI, которым не нужны размеры дома (прочие дописывает shvarts21). */
export const SHVARTS21_VIEWS: Record<string, View3D> = {
  vrazhek21: { at: [-1.0, 1.4, -6.6], w: 10, h: 6.4, yaw: 180, pitch: 14 },
}

export const SHVARTS21_CAST = [TOLSTYAK, ...AGENTY]

/** Блокнот Остапа: адреса покупателей стульев. */
function bloknotTex(): THREE.CanvasTexture {
  return canvasTex('shv21-bloknot', 512, 320, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#ece4cc'
    ctx.fillRect(0, 0, w, h)
    // разворот: две страницы в линейку, корешок
    ctx.strokeStyle = 'rgba(80,110,140,0.35)'
    ctx.lineWidth = 1
    for (let y = 30; y < h; y += 22) {
      ctx.beginPath()
      ctx.moveTo(10, y)
      ctx.lineTo(w - 10, y)
      ctx.stroke()
    }
    ctx.fillStyle = 'rgba(60,40,20,0.35)'
    ctx.fillRect(w / 2 - 2, 0, 4, h)
    ctx.fillStyle = '#2a2a4a'
    ctx.font = `italic 19px ${HAND}`
    const L = [
      '1) Театр Колумба — 4 ст.',
      '    (артистич. ход)',
      '2) Варсонофьевский пер.,',
      '    д. ?, кв. 17 — 2 ст.',
      '    «шикарная чмара»',
      '3) Садовая-Спасская —',
      '    блеющий гражданин',
      '4) Дом народов, «Станок» —',
      '    завхоз',
    ]
    const R = ['5) Казарменный пер.,', '    д. 9, кв. 9', '    (татары во дворе)', '6) Октябрьский вокзал,', '    товарный двор — ?', '', '  10-й стул!', '  Играю 9 против 1']
    L.forEach((s, i) => ctx.fillText(s, 18, 26 + i * 22))
    R.forEach((s, i) => ctx.fillText(s, w / 2 + 14, 26 + i * 22))
    ctx.strokeStyle = RED
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.ellipse(w / 2 + 70, 26 + 6 * 22 - 6, 64, 14, 0, 0, Math.PI * 2)
    ctx.stroke()
    stains(ctx, w, h, rnd, 4, 0.08, 0.3)
  })
}

/** «Большевики пишут письмо Чемберлену» — по «Запорожцам» Репина: хохочущие у стола, писарь с пером. */
function paintingTex(): THREE.CanvasTexture {
  return canvasTex('shv21-chamberlain', 512, 352, (ctx, w, h, rnd) => {
    const g = ctx.createLinearGradient(0, 0, 0, h)
    g.addColorStop(0, '#7a6a48')
    g.addColorStop(1, '#2e2418')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = 'rgba(210,190,150,0.5)'
    ctx.fillRect(0, 0, w, h * 0.28)
    ctx.fillStyle = '#4a3420'
    ctx.fillRect(w * 0.3, h * 0.62, w * 0.4, h * 0.08)
    ctx.fillStyle = '#e8dcc0'
    ctx.fillRect(w * 0.38, h * 0.57, w * 0.2, h * 0.06)
    const figs: [number, number, number, string, string][] = [
      [0.12, 0.5, 1.15, '#3a3028', 'cap'],
      [0.26, 0.44, 1.0, '#5a2a1c', 'none'],
      [0.41, 0.52, 0.95, '#2a2a2e', 'cap'],
      [0.55, 0.42, 1.05, '#c99a7a', 'none'],
      [0.7, 0.47, 1.1, '#3a3640', 'budyonovka'],
      [0.86, 0.52, 1.2, '#4a3a2a', 'none'],
      [0.48, 0.34, 0.8, '#6a2a1c', 'cap'],
    ]
    for (const [fx, fy, s, col, hat] of figs) {
      const x = fx * w
      const y = fy * h
      const r = 24 * s
      ctx.fillStyle = col
      ctx.beginPath()
      ctx.moveTo(x - r * 1.3, h)
      ctx.quadraticCurveTo(x - r * 1.2, y + r * 0.6, x, y + r * 0.5)
      ctx.quadraticCurveTo(x + r * 1.2, y + r * 0.6, x + r * 1.3, h)
      ctx.closePath()
      ctx.fill()
      ctx.fillStyle = '#d8b490'
      ctx.beginPath()
      ctx.ellipse(x, y, r * 0.42, r * 0.5, (rnd() - 0.5) * 0.6, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = '#2a1e14'
      if (hat === 'cap') {
        ctx.beginPath()
        ctx.ellipse(x, y - r * 0.42, r * 0.48, r * 0.2, 0, Math.PI, 0)
        ctx.fill()
      } else if (hat === 'budyonovka') {
        ctx.beginPath()
        ctx.moveTo(x - r * 0.48, y - r * 0.3)
        ctx.lineTo(x, y - r * 1.2)
        ctx.lineTo(x + r * 0.48, y - r * 0.3)
        ctx.fill()
        ctx.fillStyle = RED
        ctx.fillRect(x - 3, y - r * 0.7, 6, 6)
      }
      ctx.fillStyle = '#5a2a1c'
      ctx.beginPath()
      ctx.ellipse(x, y + r * 0.18, r * 0.14, r * 0.1, 0, 0, Math.PI * 2)
      ctx.fill()
    }
    for (let i = 0; i < 400; i++) {
      ctx.strokeStyle = `rgba(${rnd() < 0.5 ? '255,240,210' : '20,12,6'},${0.04 + rnd() * 0.06})`
      ctx.lineWidth = 2 + rnd() * 3
      const x = rnd() * w
      const y = rnd() * h
      ctx.beginPath()
      ctx.moveTo(x, y)
      ctx.lineTo(x + (rnd() - 0.5) * 18, y + (rnd() - 0.5) * 10)
      ctx.stroke()
    }
    // подпись на раме
    ctx.fillStyle = 'rgba(20,14,8,0.75)'
    ctx.fillRect(w * 0.18, h - 30, w * 0.64, 24)
    ctx.fillStyle = '#e2c46a'
    ctx.font = `14px ${SERIF}`
    ctx.textAlign = 'center'
    ctx.fillText('«Большевики пишут письмо Чемберлену»', w / 2, h - 13)
  })
}

export interface Shvarts21 {
  tick(t: number, dt: number): void
  flags(f: Flags): void
  /** Подключить кукол дома (для ударов, крика из окна). */
  attach(d: { ostap: Doll; ipp: Doll; kolya: Doll }): void
}

export function shvarts21(k: Kit, at: Shvarts21At, views: Record<string, View3D>): Shvarts21 {
  const { YG, F1, F2, ZB, T } = at
  const W = YG + 0.15
  const zo = ZB - T
  const frameM = k.mat('#ece6d6', { rough: 0.6 })
  const glass = k.mat('#9fb0b4', { rough: 0.06, metal: 0.4, transparent: true, opacity: 0.22, side: THREE.DoubleSide })
  const clay = k.mat('#a8583a', { rough: 0.9 })

  // ── виды, которым нужны размеры дома ──
  const kitchenX = at.win1[4]
  views.bit21 = { at: [-2.6, YG + 1.15, -5.85], w: 3.6, h: 2.9, yaw: 180, pitch: 8 }
  views.okna21 = { at: [3.0, YG + 1.7, -5.3], w: 7.2, h: 4.6, yaw: 180, pitch: 12 }
  views.singer = { at: [kitchenX, 1.55, ZB - 0.2], w: 2.2, h: 1.9, yaw: 180, pitch: 2 }
  views.kot = { at: [1.4, YG + 0.45, zo - 0.25], w: 3.4, h: 2.2, yaw: 180, pitch: 10 }
  views.stall21 = { at: [at.stall.x - 2.6, YG + 1.25, at.stall.z + 0.3], w: 6.6, h: 3.6, pitch: 8 }
  views.ograda = { at: [1.25, YG + 1.05, at.fenceZ + 0.4], w: 2.6, h: 2.3, pitch: 6 }
  views.window21 = { at: [at.ivMid, F2 + 1.45, -4.6], w: 2.4, h: 2.2, yaw: 180, pitch: 6 }
  views.room21 = { at: [at.ivMid, F2 + 1.05, -2.0], w: 2.0, h: 2.3, pitch: 8 }
  views.whistle21 = { at: [at.lamp.x - 1.6, YG + 1.0, -6.2], w: 3.4, h: 2.6, yaw: 180, pitch: 6 }
  views.boys21 = { at: [at.lamp.x - 1.8, YG + 1.0, -6.0], w: 3.6, h: 2.9, yaw: 180, pitch: 10 }
  views.bloknot = { at: [at.ivWin.x - 0.12, at.ivWin.y0 + 0.04, ZB + 0.2], w: 0.46, h: 0.36, pitch: 58 }
  views.zapas = { at: [at.ivMid, F2 + 0.62, ZB + 0.35], w: 1.4, h: 1.15, pitch: 10 }

  // ── весна: распахнутые створки, цветы на подоконниках, вторая палатка, гармонист ──
  const spring = k.group()
  // створки окон первого этажа розового домика — распахнуты наружу; горшки с геранью на наружных подоконниках
  for (const x of [...at.win1.slice(0, 4), at.win1[5]]) {
    for (const s of [-1, 1]) {
      const hinge = k.group(x + s * 0.45, 0, zo - 0.02, { parent: spring, ry: -s * 72 })
      k.box(0.44, 1.48, 0.04, frameM, -s * 0.22, 0.86, 0, { parent: hinge, cast: false })
      k.plane(0.36, 1.36, glass, -s * 0.22, 0.86 + 0.74, 0.025, { parent: hinge })
    }
    k.box(1.0, 0.04, 0.2, k.mat('#ece4d2', { rough: 0.85 }), x, 0.78, zo - 0.1, { parent: spring })
    for (const dx of [-0.32, 0.0, 0.3]) {
      k.cyl(0.075, 0.055, 0.13, clay, x + dx, 0.82, zo - 0.11, { parent: spring, seg: 8 })
      k.ball(0.1, k.mat(dx === 0 ? '#5a7a40' : '#4a6a3a', { rough: 1 }), x + dx, 1.03, zo - 0.11, { parent: spring, seg: 8 })
      if (dx !== 0) for (let j = 0; j < 3; j++) k.ball(0.028, k.mat(RED, { rough: 0.8 }), x + dx - 0.04 + j * 0.04, 1.1 + (j % 2) * 0.03, zo - 0.16, { parent: spring, seg: 6, cast: false })
    }
  }
  // вторая продуктовая палатка с керосиновой лампочкой
  const st2 = k.group(at.stall.x - 5.2, YG, at.stall.z - 0.1, { parent: spring })
  k.box(1.6, 1.0, 1.0, k.mat('#5a4a36', { rough: 0.9 }), 0, 0, 0, { parent: st2 })
  k.box(1.7, 0.06, 0.6, k.mat('#c9b88a', { rough: 0.9 }), 0, 1.0, 0.2, { parent: st2 })
  k.box(1.6, 0.9, 0.06, k.mat('#5a4a36', { rough: 0.9 }), 0, 1.06, -0.47, { parent: st2 })
  const aw = k.box(1.9, 0.05, 0.9, k.mat('#d8ccb0', { rough: 0.9 }), 0, 2.05, 0.15, { parent: st2 })
  aw.rotation.x = 0.25
  for (const s of [-1, 1]) k.box(0.05, 2.0, 0.05, k.mat('#3e2a1c', { rough: 0.7 }), s * 0.8, 0, 0.45, { parent: st2 })
  for (let i = 0; i < 5; i++) k.ball(0.07, k.mat(['#c8a040', '#d8c8a0', '#8a4a2a'][i % 3], { rough: 0.8 }), -0.45 + i * 0.22, 1.1, 0.25, { parent: st2, seg: 8 })
  // керосиновые лампочки: в обеих палатках — стеклянный пузырь с огоньком
  const kero: THREE.Object3D[] = []
  for (const [px, pz] of [
    [at.stall.x, at.stall.z],
    [at.stall.x - 5.2, at.stall.z - 0.1],
  ] as [number, number][]) {
    const lg = k.group(px + 0.45, YG + 1.06, pz + 0.3, { parent: spring })
    k.cyl(0.06, 0.07, 0.06, k.mat('#8a7040', { rough: 0.4, metal: 0.6 }), 0, 0, 0, { parent: lg, seg: 10 })
    k.lathe([[0.001, 0], [0.04, 0.0], [0.07, 0.08], [0.05, 0.18], [0.03, 0.22], [0.001, 0.22]], k.mat('#f2e8c8', { rough: 0.1, transparent: true, opacity: 0.5 }), 0, 0.06, 0, { parent: lg })
    const fl = k.ball(0.025, k.glow('#ffc060'), 0, 0.13, 0, { parent: lg, cast: false, scale: [1, 1.6, 1] })
    const h = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDisc('#ffc070'), transparent: true, opacity: 0.6, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }))
    h.scale.set(0.7, 0.7, 1)
    h.position.set(0, 0.14, 0)
    lg.add(h)
    const pl = new THREE.PointLight('#ffb860', 1.8, 3.2, 1.6)
    pl.position.set(0, 0.25, 0.2)
    lg.add(pl)
    kero.push(fl, h)
  }
  // мягкий тёплый свет в переулке — из распахнутых окон; у Иванопуло горит лампочка
  const laneFill = new THREE.PointLight('#ffd8b0', 6, 14, 1.2)
  laneFill.position.set(-1.0, YG + 3.2, -8.6)
  spring.add(laneFill)
  const ivLamp = new THREE.PointLight('#ffd49a', 3.2, 6, 1.4)
  ivLamp.position.set(at.ivMid, F2 + 2.3, -1.8)
  spring.add(ivLamp)
  spring.visible = false

  // ── толстяк в подтяжках поёт у окна кухни ──
  const singer = doll(k, TOLSTYAK, kitchenX, ZB + 0.42, { sit: false, turn: 180, bow: -8, armL: [110, -40, 40, 0], armR: [120, 40, 30, 0], head: [0, -18, 0] })
  singer.root.position.y = F1
  // подтяжки и раскрытая волосатая грудь (спереди — к переулку)
  const braceM = k.mat('#5a2a22', { rough: 0.7 })
  for (const s of [-1, 1]) k.box(0.035, 0.42, 0.012, braceM, s * 0.075, 0.02, 0.165, { parent: singer.torso, cast: false, rz: s * 6 })
  k.ball(0.07, k.mat('#c89878', { rough: 0.95 }), 0, 0.34, 0.15, { parent: singer.torso, scale: [1, 1.3, 0.35], cast: false })
  for (let i = 0; i < 9; i++) k.box(0.004, 0.022, 0.004, k.mat('#2a1e14', { rough: 1 }), -0.035 + (i % 3) * 0.035, 0.29 + Math.floor(i / 3) * 0.045, 0.176, { parent: singer.torso, cast: false, rz: (i * 37) % 40 - 20 })
  singer.root.visible = false

  // ── кот вдоль стены ──
  const kot = cat(k, -2, W, zo - 0.22, { lying: false, turn: 90, coat: '#5a4a3a' })
  kot.root.visible = false

  // ── окно Иванопуло: распахнутые створки ──
  const ivOpen = k.group()
  for (const s of [-1, 1]) {
    const hinge = k.group(at.ivWin.x + s * (at.ivWin.w / 2), at.ivWin.y0, zo - 0.02, { parent: ivOpen, ry: -s * 72 })
    k.box(at.ivWin.w / 2 - 0.02, at.ivWin.h, 0.04, frameM, -s * (at.ivWin.w / 4), 0, 0, { parent: hinge, cast: false })
    k.plane(at.ivWin.w / 2 - 0.12, at.ivWin.h - 0.12, glass, -s * (at.ivWin.w / 4), at.ivWin.h / 2, 0.025, { parent: hinge })
  }
  ivOpen.visible = false

  // ── агенты Остапа у газового фонаря ──
  const AG: [number, number][] = [
    [at.lamp.x - 1.95, -5.6],
    [at.lamp.x - 1.9, -6.45],
    [at.lamp.x - 1.3, -5.95],
    [at.lamp.x - 1.25, -6.8],
    [at.lamp.x - 0.6, -5.55],
    [at.lamp.x - 0.55, -6.45],
  ]
  const ostapAt: [number, number] = [at.lamp.x - 2.75, -6.1]
  const agents = AGENTY.map((look, i) => {
    const [x, z] = AG[i]
    const d = doll(k, look, x, z, { turn: turnTo(x, z, ...ostapAt), armL: ARMS.back, armR: ARMS.back })
    d.root.position.y = W
    d.root.visible = false
    return d
  })
  k.talker('besp', agents[1])
  k.talker('malch', agents[4])
  k.talker('gonets', agents[5])
  views.besp = { at: [AG[1][0] - 0.3, YG + 1.0, AG[1][1]], w: 2.2, h: 1.9, yaw: 180, pitch: 8 }
  views.malch = { at: [AG[4][0] - 0.5, YG + 1.0, AG[4][1]], w: 2.6, h: 2.1, yaw: 180, pitch: 8 }
  views.gonets = { at: [AG[5][0] - 0.5, YG + 1.0, AG[5][1]], w: 2.6, h: 2.1, yaw: 180, pitch: 8 }
  AG.forEach(([x, z], i) => (views['ag' + i] = { at: [x - 0.35, YG + 0.95, z], w: 2.0, h: 1.7, yaw: 180, pitch: 8 }))

  // ── блокнот на подоконнике; картина и ситечко ──
  const bl = k.group(at.ivWin.x - 0.12, at.ivWin.y0 + 0.006, ZB + 0.2)
  k.box(0.27, 0.012, 0.17, k.mat('#3a2a1e', { rough: 0.7 }), 0, 0, 0, { parent: bl, cast: false })
  k.plane(0.26, 0.16, k.mat('#ffffff', { map: bloknotTex(), rough: 0.9 }), 0, 0.0135, 0, { parent: bl, rx: -90, rz: 4 })
  rod(k, [0.16, 0.012, -0.04], [0.26, 0.012, 0.03], 0.004, k.mat('#a8742a', { rough: 0.6 }), bl, 6)
  bl.visible = false
  const zapas = k.group()
  // картина прислонена к стене под окном, сырым холстом к комнате
  const pg = k.group(at.ivMid - 0.05, F2 + 0.02, ZB + 0.16, { parent: zapas })
  pg.rotation.x = -0.16
  k.box(0.96, 0.7, 0.04, k.mat('#6a4a2a', { rough: 0.6 }), 0, 0, 0, { parent: pg })
  k.plane(0.86, 0.6, k.mat('#ffffff', { map: paintingTex(), rough: 0.85 }), 0, 0.35, 0.022, { parent: pg })
  // чайное ситечко: сеточка-чашечка на ручке — на подоконнике
  const sito = k.group(at.ivWin.x + 0.3, at.ivWin.y0 + 0.01, ZB + 0.16, { parent: zapas, ry: 30 })
  k.lathe([[0.001, 0.0], [0.03, 0.005], [0.045, 0.025], [0.048, 0.03]], k.mat('#d8d4c8', { rough: 0.25, metal: 0.85, side: THREE.DoubleSide }), 0, 0, 0, { parent: sito })
  rod(k, [0.045, 0.03, 0], [0.13, 0.035, 0], 0.004, k.mat('#c8c4b8', { rough: 0.3, metal: 0.8 }), sito, 4)
  zapas.visible = false

  // ── флаги ──
  let agMode = ''
  let litNow = false
  k.timed.push((_time, lit) => {
    litNow = lit
    if (at.ivLit && ivOpen.visible) at.ivLit.visible = false
  })
  let agT = 0
  let D: { ostap: Doll; ipp: Doll; kolya: Doll } | null = null
  const flags = (f: Flags) => {
    spring.visible = f.spring === '1'
    singer.root.visible = f.singer === '1'
    kot.root.visible = f.kot === '1'
    const open = f.ivwin === 'open'
    ivOpen.visible = open
    at.ivSash.visible = !open
    if (at.ivLit) at.ivLit.visible = !open && litNow
    bl.visible = f.bloknot === '1'
    zapas.visible = f.zapas === '1'
    const am = f.agents ?? ''
    if (am !== agMode) {
      const was = agMode
      agMode = am
      agT = am === '6' && was === '4' ? 0 : 99
    }
    agents.forEach((d, i) => {
      const on = am === 'whistle' ? i < 2 : am === '4' ? i < 4 : am === '6' || am === 'pay'
      d.root.visible = on
      if (!on) return
      const [x, z] = AG[i]
      d.place(x, z, turnTo(x, z, ...ostapAt)).set({ turn: turnTo(x, z, ...ostapAt), armL: ARMS.back, armR: ARMS.back, bow: 0, head: [0, 0, 0] })
      d.root.position.y = W
      if (am === 'whistle' && i === 0) d.set({ turn: 160, armR: [150, 10, 150, -20], head: [0, -20, 0] })
      if (am === 'pay') d.set({ armR: [56, -6, 30, 0] })
    })
  }
  // свист: «с улицы донесся свист»
  let whistleAt = -10
  let clock = 0
  k.fx('whistle', 1.2, (p) => {
    if (p < 0.05) whistleAt = clock
  })
  // удары Коли: в ухо, по щеке, по шее
  const hits: Record<string, number> = { punch21: -10, slap21: -10, neck21: -10 }
  for (const name of Object.keys(hits)) k.fx(name, 0.5, (p) => {
    if (p < 0.05) hits[name] = clock
  })

  const tick = (t: number, dt: number) => {
    clock = t
    // окно распахнуто — вечернего «света в окне» нет (его включает время суток, поэтому — каждый кадр)
    if (ivOpen.visible && at.ivLit) at.ivLit.visible = false
    // толстяк поёт — раскачивается и разводит руками
    if (singer.root.visible) {
      singer.v.armL0 = 110 + Math.sin(t * 1.4) * 14
      singer.v.armR0 = 120 + Math.sin(t * 1.4 + 0.6) * 14
      singer.v.headY = Math.sin(t * 0.7) * 12
      singer.v.lean = Math.sin(t * 0.9) * 4
      if (Math.sin(t * 3.1) > -0.6) singer.say(0.2)
    }
    // кот пробирается вдоль стены: медленно, от угла до двери, и снова
    if (kot.root.visible) {
      const q = (t * 0.22) % 1
      kot.root.position.x = 4.2 - q * 5.6
      kot.root.position.y = W + Math.abs(Math.sin(t * 6)) * 0.012
      kot.root.rotation.y = -Math.PI / 2
      catIdle(kot, t, 1.3)
    }
    // лампочки мигают
    for (const o of kero) o.scale.setScalar(1 + 0.12 * Math.sin(t * 11 + o.id))
    // агенты: прибежали ещё двое — «запыхавшиеся и утомленные»
    if (agMode === '6' && agT < 1.6) {
      agT += dt
      for (const i of [4, 5]) {
        const [x, z] = AG[i]
        const p = Math.min(1, agT / 1.6)
        agents[i].root.position.set(x + (1 - p) * 9, W, z)
        agents[i].v.turn = p < 1 ? -90 : turnTo(x, z, ...ostapAt)
        agents[i].v.legL0 = p < 1 ? Math.sin(t * 14) * 30 : 0
        agents[i].v.legR0 = p < 1 ? -Math.sin(t * 14) * 30 : 0
        agents[i].v.bow = p < 1 ? 16 : 12 + Math.sin(t * 5 + i) * 6
      }
    } else if (agMode === '6' || agMode === 'pay') for (const i of [4, 5]) agents[i].v.bow = 10 + Math.sin(t * 5 + i) * 6
    // свистун
    const wg = t - whistleAt
    if (wg >= 0 && wg < 1.2 && agents[0].root.visible) agents[0].say(0.1)
    if (!D) return
    // Коля бьёт; Ипполит Матвеевич трясёт головой
    for (const [name, at0] of Object.entries(hits)) {
      const g = t - at0
      if (g < 0 || g > 0.5) continue
      const s = Math.sin((g / 0.5) * Math.PI)
      if (name === 'punch21') D.kolya.v.armR0 = 110 - s * 60
      if (name === 'slap21') {
        D.kolya.v.armR1 = 10 + s * 50
        D.kolya.root.position.y = W + s * 0.06
      }
      if (name === 'neck21') D.kolya.v.armR0 = 150 - s * 70
      D.ipp.v.headY = -30 + s * 30
      D.ipp.v.headZ = 18 - s * 20
    }
    // Остап кричит из окна — машет рукой
    if (D.ostap.root.visible && D.ostap.root.position.y > F2 - 0.1 && D.ostap.root.position.z < -4.2 && D.ostap.v.armR0 > 120) {
      D.ostap.v.armR1 = 20 + Math.sin(t * 6) * 16
    }
  }
  return {
    tick,
    flags,
    attach(d) {
      D = d
    },
  }
}

export type { V3 }
