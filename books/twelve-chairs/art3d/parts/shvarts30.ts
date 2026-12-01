// Общежитие имени Бертольда Шварца — дополнения главы XXX «В театре Колумба» (сцена shvarts).
// «В комнате Иванопуло было так жарко, что высохшие воробьяниновские стулья потрескивали, как дрова в камине. Великий
// комбинатор отдыхал, подложив под голову голубой жилет»; «Ипполит Матвеевич смотрел в окно. Там, по кривым переулкам,
// мимо крошечных московских садов, проносилась гербовая карета. В черном ее лаке попеременно отражались кланяющиеся
// прохожие: кавалергард с медной головой, городские дамы и пухлые белые облачка»; «Карета несла на себе герб МКХ,
// предназначалась для перевозки мусора, и ее дощатые стенки ничего не отражали. На козлах сидел бравый старик
// с пушистой седой бородой»; «Остап стянул через голову рубашку «ковбой»… Между лопатками великого комбинатора
// лиловели и переливались нефтяной радугой синяки странных очертаний»; «Неслышно ступая по комнате босыми ногами,
// технический директор вразумлял покорного Кису».
//
// Флаги (сцена shvarts; вместе с ix = lawn, chairs = 3, ripped = 1, beds = 1):
//   lay30  = 1 — стулья расставлены у стен (посередине комнаты лежит Остап), на газетах — голубой жилет;
//   o30    = rest (лежит на газетах, голова на жилете) | ask (приподнял голову: «как вас звали в детстве?») | sit (сел) |
//            strip (стягивает рубашку через голову) | back (голая спина к Кисе: синяки) | calm («спокойно спросил» через
//            плечо) | pace (ходит босиком, вразумляет) | stand (стоит, говорит) | think (у стены, думает) — свой Остап
//            главы: в рубашке «ковбой» или по пояс голый; флаг ostap при этом не ставится;
//   ipp    = look30 (у окна, смотрит на Остапа) | win30 (смотрит в окно) | turn30 (отвернулся с разочарованием) |
//            kisa30 (усмехается) | peer30 (разглядывает спину) | wow30 («Честное слово, цифра восемь!») | meek30
//            (покорно слушает) | blink30 (трусливо моргает) — места дописываются в таблицу сцены (spots30);
//   kareta = dream (гербовая карета въезжает в переулок и встаёт под окном) | dreamgo (лошади понесли её мимо) |
//            mkh (мусорная карета МКХ под окном) | mkhgo (граф Буланов нахлёстывает лошадей, карета уезжает).
// Эффект crack30 — стулья потрескивают (вздрагивают, из обивки сыплется пыль).
// Виды: room30, ostap30, vest30, chairs30, ipp30, okno30, kareta30, lak30, mkh30, kozly30, back30, sinyak30, pace30,
//   kisa30; говорящий ostap — по месту куклы. Метки: vest30, lak30, mkh30, sinyak30.

import * as THREE from 'three'
import { beast, type Beast } from '../../../../src/stage3d/beast'
import type { View3D } from '../../../../src/stage3d/diorama'
import { ARMS, doll, type Doll, type Pose } from '../../../../src/stage3d/doll'
import type { Flags, Kit, V3 } from '../../../../src/stage3d/kit'
import { canvasTex, planks, softDisc, stains } from '../../../../src/stage3d/textures'
import { EVPL_KUCHER } from '../cast/ch12'
import { OSTAP_BARE, OSTAP_COWBOY } from '../cast/ch30'
import { CAB_HORSE } from './cab'
import type { GambsParts } from './gambs'
import { rod, soft } from './shapes'

const RED = '#c8321f'
const SANS = "'Oswald Variable', 'Oswald', 'Arial Narrow', sans-serif"
const SERIF = "'Old Standard TT', Georgia, serif"
const D2R = Math.PI / 180
const clamp01 = (x: number) => Math.min(1, Math.max(0, x))

/** Что нужно от дома (размеры — из shvarts.ts). */
export interface Shvarts30At {
  YG: number
  F2: number
  iv0: number
  ivMid: number
  xr: number
  zb: number
  ivWin: { x: number; y0: number; w: number; h: number }
}

export const SHVARTS30_CAST = [OSTAP_COWBOY, OSTAP_BARE, EVPL_KUCHER]

/** Место куклы: точка, поворот, поза; lie — лежит на спине; frame — кадр говорящего. */
export interface Spot30 {
  x: number
  z: number
  y: number
  turn: number
  pose?: Pose
  frame?: View3D
  lie?: boolean
  hat?: boolean
}
const sp = (x: number, z: number, y: number, turn: number, pose: Pose = {}, more: Partial<Spot30> = {}): Spot30 => ({ x, z, y, turn, pose, ...more })
const turnTo = (fx: number, fz: number, tx: number, tz: number) => Math.atan2(tx - fx, tz - fz) / D2R

/** Где встаёт карета: наискось под окном Иванопуло (левее фонаря), ось переулка. */
function stopAt(a: Shvarts30At): { x: number; z: number } {
  return { x: a.ivWin.x - 3.4, z: -8.95 }
}

/** Метки главы: голубой жилет, лак дверцы, герб МКХ, синяки. */
export function hot30(a: Shvarts30At): Record<string, V3> {
  const S = stopAt(a)
  return {
    vest30: [a.ivMid + 0.12, a.F2 + 0.09, REST_Z + 1.78],
    lak30: [S.x - 0.5, a.YG + 1.45, S.z + 0.6],
    mkh30: [S.x - 0.5, a.YG + 1.34, S.z + 0.63],
    sinyak30: [a.ivMid + 0.12, a.F2 + 1.24, -2.63],
  }
}

/** Стулья главы — у стен: в правом углу у окна и два у левой фанеры (x, z, поворот). */
function layout30(a: Shvarts30At): [number, number, number][] {
  return [
    [a.xr - 0.31, -4.12, -100],
    [a.iv0 + 0.3, -3.02, 90],
    [a.iv0 + 0.3, -2.3, 90],
  ]
}

/** Остап лежит: ступни — у середины комнаты, голова — к срезу (к двору), на голубом жилете. */
const REST_Z = -1.95

/** Кадры главы, которым хватает размеров дома. */
export function views30(a: Shvarts30At): Record<string, View3D> {
  const S = stopAt(a)
  const m = a.ivMid
  return {
    room30: { at: [m - 0.02, a.F2 + 0.75, -1.6], w: 2.3, h: 2.9, pitch: 20 },
    ostap30: { at: [m + 0.1, a.F2 + 0.22, -0.85], w: 1.75, h: 1.5, pitch: 42 },
    vest30: { at: [m + 0.12, a.F2 + 0.1, REST_Z + 1.72], w: 0.85, h: 0.72, pitch: 38 },
    chairs30: { at: [m - 0.05, a.F2 + 0.62, -3.3], w: 1.75, h: 1.6, yaw: -4, pitch: 14 },
    ipp30: { at: [m - 0.12, a.F2 + 1.35, -3.9], w: 1.3, h: 1.45, yaw: 4, pitch: 6 },
    okno30: { at: [a.ivWin.x, a.F2 + 1.5, a.zb + 0.2], w: 1.5, h: 1.8, pitch: 6 },
    // переулок из окна Иванопуло: камера в комнате, ближняя граница срезает комнату и стену
    kareta30: { at: [S.x + 0.9, a.YG + 1.0, S.z], w: 6.2, h: 4.4, yaw: 25, pitch: 33, near: 6.3 },
    lak30: { at: [S.x - 0.5, a.YG + 1.45, S.z + 0.6], w: 2.6, h: 2.0, yaw: 8, pitch: 5 },
    mkh30: { at: [S.x - 0.45, a.YG + 1.4, S.z + 0.6], w: 2.4, h: 1.9, yaw: 6, pitch: 6 },
    kozly30: { at: [S.x + 1.15, a.YG + 2.55, S.z], w: 1.5, h: 1.4, yaw: 12, pitch: 4 },
    back30: { at: [m + 0.04, a.F2 + 1.05, -2.45], w: 1.55, h: 1.8, pitch: 6 },
    sinyak30: { at: [m + 0.1, a.F2 + 1.24, -2.6], w: 0.5, h: 0.42, pitch: 4 },
    pace30: { at: [m, a.F2 + 1.0, -2.0], w: 1.9, h: 2.3, pitch: 8 },
    kisa30: { at: [m - 0.1, a.F2 + 1.35, -3.75], w: 1.2, h: 1.3, yaw: -6, pitch: 4 },
  }
}

/** Места Ипполита Матвеевича (сцена сливает их со своими: Object.assign). */
export function spots30(a: Shvarts30At): { ipp: Record<string, Spot30> } {
  const V = views30(a)
  const m = a.ivMid
  const W = { x: m - 0.12, z: -3.98 }
  const P = { x: a.iv0 + 0.36, z: -1.72 }
  const backAt = { x: m + 0.12, z: -2.78 }
  return {
    ipp: {
      // «Когда он смотрел на Остапа, глаза его приобретали голубой жандармский оттенок»
      look30: sp(W.x, W.z, a.F2, 8, { bow: 7, armL: ARMS.front, armR: [20, -12, 66, -34], head: [4, 22, 0] }, { frame: V.ipp30 }),
      win30: sp(W.x + 0.06, W.z - 0.06, a.F2, 180, { armL: ARMS.back, armR: ARMS.back, head: [0, 14, 0] }, { frame: V.okno30 }),
      turn30: sp(W.x, W.z, a.F2, 24, { bow: 10, armL: ARMS.down, armR: ARMS.back, head: [10, 26, 0] }, { frame: V.ipp30 }),
      kisa30: sp(W.x, W.z, a.F2, 12, { bow: 4, armL: ARMS.front, armR: [20, -12, 66, -34], head: [-6, -4, 10] }, { frame: V.kisa30 }),
      peer30: sp(P.x, P.z, a.F2, turnTo(P.x, P.z, backAt.x, backAt.z), { bow: 18, armL: ARMS.back, armR: [40, -10, 50, -20], head: [0, 12, 0] }, { frame: V.back30 }),
      wow30: sp(P.x, P.z, a.F2, turnTo(P.x, P.z, backAt.x, backAt.z), { bow: 6, armL: [60, -30, 50, -10], armR: [70, 20, 60, 0], head: [0, -2, 0] }, { frame: V.back30 }),
      meek30: sp(a.iv0 + 0.38, -3.92, a.F2, 30, { bow: 14, armL: ARMS.front, armR: [16, -12, 60, -34], head: [0, 28, 0] }, { frame: V.kisa30 }),
      blink30: sp(a.iv0 + 0.38, -3.92, a.F2, 26, { bow: 10, armL: ARMS.chest, armR: [16, -12, 60, -34], head: [8, 18, 8] }, { frame: V.kisa30 }),
    },
  }
}

// ───────────── фактуры ─────────────

/**
 * Отражения в чёрном лаке гербовой кареты: «кланяющиеся прохожие: кавалергард с медной головой, городские дамы
 * и пухлые белые облачка» — сплюснуто, как в выпуклом зеркале; повтор по ширине (отражения бегут по дверце).
 */
function lacquerTex(): THREE.CanvasTexture {
  const t = canvasTex('shv30-lak', 1024, 256, (ctx, w, h, rnd) => {
    const g = ctx.createLinearGradient(0, 0, 0, h)
    g.addColorStop(0, 'rgba(150,170,190,0.55)')
    g.addColorStop(0.42, 'rgba(70,80,92,0.35)')
    g.addColorStop(0.55, 'rgba(20,20,22,0.0)')
    g.addColorStop(1, 'rgba(0,0,0,0.0)')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    // пухлые белые облачка
    for (let i = 0; i < 7; i++) {
      const cx = 60 + i * 150 + rnd() * 40
      const cy = 30 + rnd() * 26
      for (let j = 0; j < 5; j++) {
        ctx.fillStyle = `rgba(255,252,244,${0.55 + rnd() * 0.3})`
        ctx.beginPath()
        ctx.ellipse(cx + (j - 2) * 16 + rnd() * 6, cy + Math.abs(j - 2) * 4, 18 + rnd() * 10, 9 + rnd() * 5, 0, 0, Math.PI * 2)
        ctx.fill()
      }
    }
    // фигуры отражаются вниз головой ниже середины не будут — лак выпуклый: сплюснутые силуэты у горизонта
    const fig = (x: number, bow: number, kind: 'guard' | 'lady' | 'lady2') => {
      ctx.save()
      ctx.translate(x, 196)
      ctx.rotate(bow)
      const body = kind === 'guard' ? 'rgba(236,232,220,0.8)' : kind === 'lady' ? 'rgba(200,170,180,0.75)' : 'rgba(170,180,200,0.75)'
      ctx.fillStyle = body
      if (kind === 'guard') {
        ctx.fillRect(-11, -70, 22, 52)
        ctx.fillStyle = 'rgba(40,40,46,0.75)'
        ctx.fillRect(-10, -20, 20, 30)
        // медная голова: каска с орлом
        ctx.fillStyle = 'rgba(214,140,70,0.95)'
        ctx.beginPath()
        ctx.ellipse(0, -84, 13, 15, 0, 0, Math.PI * 2)
        ctx.fill()
        ctx.fillRect(-2, -112, 4, 18)
        ctx.beginPath()
        ctx.ellipse(0, -114, 7, 5, 0, 0, Math.PI * 2)
        ctx.fill()
      } else {
        ctx.beginPath()
        ctx.moveTo(-26, 10)
        ctx.quadraticCurveTo(-12, -40, -8, -62)
        ctx.lineTo(8, -62)
        ctx.quadraticCurveTo(12, -40, 26, 10)
        ctx.closePath()
        ctx.fill()
        ctx.fillStyle = 'rgba(232,214,196,0.8)'
        ctx.beginPath()
        ctx.ellipse(0, -72, 9, 10, 0, 0, Math.PI * 2)
        ctx.fill()
        // шляпа с полями и зонтик
        ctx.fillStyle = 'rgba(60,40,50,0.8)'
        ctx.beginPath()
        ctx.ellipse(0, -82, 20, 5, 0, 0, Math.PI * 2)
        ctx.fill()
        ctx.strokeStyle = 'rgba(60,40,50,0.7)'
        ctx.lineWidth = 2
        ctx.beginPath()
        ctx.moveTo(18, -40)
        ctx.lineTo(34, -96)
        ctx.stroke()
        ctx.fillStyle = 'rgba(240,230,220,0.7)'
        ctx.beginPath()
        ctx.arc(34, -96, 24, Math.PI, 0)
        ctx.fill()
      }
      ctx.restore()
    }
    fig(120, 0.5, 'guard')
    fig(360, 0.45, 'lady')
    fig(470, 0.5, 'lady2')
    fig(700, 0.55, 'guard')
    fig(880, 0.4, 'lady')
    // блики лака
    for (let i = 0; i < 9; i++) {
      ctx.fillStyle = `rgba(255,255,255,${0.12 + rnd() * 0.18})`
      ctx.fillRect(rnd() * w, 120 + rnd() * 30, 40 + rnd() * 120, 2)
    }
  })
  t.wrapS = THREE.RepeatWrapping
  return t
}

/** Дверца с гербом (золото на чёрном лаке): щит под короной, вензель, золотая рамка. */
function crestTex(): THREE.CanvasTexture {
  return canvasTex('shv30-crest', 256, 256, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h)
    ctx.strokeStyle = '#d8b048'
    ctx.lineWidth = 6
    ctx.strokeRect(10, 10, w - 20, h - 20)
    ctx.fillStyle = '#d8b048'
    ctx.beginPath()
    ctx.moveTo(w / 2 - 50, 80)
    ctx.lineTo(w / 2 + 50, 80)
    ctx.lineTo(w / 2 + 50, 140)
    ctx.quadraticCurveTo(w / 2 + 50, 196, w / 2, 214)
    ctx.quadraticCurveTo(w / 2 - 50, 196, w / 2 - 50, 140)
    ctx.closePath()
    ctx.fill()
    ctx.fillStyle = '#8a1e1a'
    ctx.beginPath()
    ctx.moveTo(w / 2 - 38, 92)
    ctx.lineTo(w / 2 + 38, 92)
    ctx.lineTo(w / 2 + 38, 140)
    ctx.quadraticCurveTo(w / 2 + 38, 186, w / 2, 200)
    ctx.quadraticCurveTo(w / 2 - 38, 186, w / 2 - 38, 140)
    ctx.closePath()
    ctx.fill()
    // корона
    ctx.fillStyle = '#d8b048'
    ctx.fillRect(w / 2 - 34, 62, 68, 12)
    for (const dx of [-28, 0, 28]) {
      ctx.beginPath()
      ctx.arc(w / 2 + dx, 56, 8, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.font = `italic 700 56px ${SERIF}`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillStyle = '#e8c860'
    ctx.fillText('В', w / 2, 146)
  })
}

/** Дощатый бок мусорной кареты с гербом МКХ — щит, серп и молот, буквы. */
function mkhTex(): THREE.CanvasTexture {
  return canvasTex('shv30-mkh', 256, 288, (ctx, w, h, rnd) => {
    ctx.clearRect(0, 0, w, h)
    // щит
    ctx.fillStyle = '#e6dcc4'
    ctx.beginPath()
    ctx.moveTo(30, 30)
    ctx.lineTo(w - 30, 30)
    ctx.lineTo(w - 30, 160)
    ctx.quadraticCurveTo(w - 30, 240, w / 2, 270)
    ctx.quadraticCurveTo(30, 240, 30, 160)
    ctx.closePath()
    ctx.fill()
    ctx.strokeStyle = RED
    ctx.lineWidth = 8
    ctx.stroke()
    ctx.fillStyle = RED
    ctx.font = `700 76px ${SANS}`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText('МКХ', w / 2, 100)
    // серп и молот
    ctx.strokeStyle = '#2a2220'
    ctx.lineWidth = 9
    ctx.beginPath()
    ctx.arc(w / 2 + 6, 196, 34, Math.PI * 0.75, Math.PI * 2.15)
    ctx.stroke()
    ctx.beginPath()
    ctx.moveTo(w / 2 - 30, 232)
    ctx.lineTo(w / 2 + 22, 176)
    ctx.stroke()
    ctx.fillStyle = '#2a2220'
    ctx.fillRect(w / 2 + 10, 160, 30, 16)
    stains(ctx, w, h, rnd, 6, 0.2, 0.2)
  })
}

/**
 * Синяки между лопатками: «цифра восемь» и «как будто бы буква Р» — лиловые, с переливом «нефтяной радугой»
 * (зелень и желтизна по краям); на прозрачном фоне.
 */
function bruiseTex(): THREE.CanvasTexture {
  return canvasTex('shv30-bruise', 256, 160, (ctx, w, h, rnd) => {
    ctx.clearRect(0, 0, w, h)
    const glyph = (txt: string, x: number, rot: number, size: number, fill: string, blur: number, jitter = 0, n = 1) => {
      for (let i = 0; i < n; i++) {
        ctx.save()
        ctx.filter = `blur(${blur}px)`
        ctx.translate(x + (rnd() - 0.5) * jitter, h / 2 + 8 + (rnd() - 0.5) * jitter)
        ctx.rotate(rot + (rnd() - 0.5) * 0.08)
        ctx.font = `700 ${size}px ${SANS}`
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillStyle = fill
        ctx.fillText(txt, 0, 0)
        ctx.restore()
      }
    }
    const both = (size: number, fill: string, blur: number, jitter = 0, n = 1) => {
      glyph('8', w * 0.32, -0.14, size, fill, blur, jitter, n)
      glyph('Р', w * 0.7, 0.12, size, fill, blur, jitter, n)
    }
    // край синяка — желтизна и зелень, ниже — сине-лиловое, в середине — тёмный кровоподтёк
    both(124, 'rgba(176,176,64,0.5)', 11, 6, 3)
    both(116, 'rgba(70,110,140,0.55)', 6, 5, 3)
    both(104, 'rgba(104,44,120,0.7)', 3, 4, 4)
    both(96, 'rgba(70,24,80,0.55)', 2, 6, 3)
    // «переливались нефтяной радугой»: радужная плёнка поверх
    ctx.save()
    ctx.globalCompositeOperation = 'source-atop'
    const g = ctx.createLinearGradient(0, 0, w, h)
    for (const [t, c] of [
      [0, 'rgba(180,60,160,0.22)'],
      [0.25, 'rgba(60,140,170,0.22)'],
      [0.5, 'rgba(120,180,60,0.2)'],
      [0.75, 'rgba(200,160,60,0.2)'],
      [1, 'rgba(160,60,180,0.22)'],
    ] as const)
      g.addColorStop(t, c)
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    // крапины — кожа местами просвечивает
    ctx.globalCompositeOperation = 'destination-out'
    for (let i = 0; i < 220; i++) {
      ctx.fillStyle = `rgba(0,0,0,${0.15 + rnd() * 0.35})`
      ctx.beginPath()
      ctx.arc(rnd() * w, rnd() * h, 1 + rnd() * 3, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.restore()
  })
}

// ───────────── карета ─────────────

interface Kareta {
  root: THREE.Group
  dream: THREE.Group
  mkh: THREE.Group
  lak: THREE.Mesh
  horses: Beast[]
  wheels: { g: THREE.Object3D; r: number }[]
  kucher: Doll
  whip: THREE.Group
}

/**
 * Одна карета — два кузова на общем ходу: гербовая (чёрный лак, золото, герб на дверце, фонари) — какой её видит
 * Ипполит Матвеевич, и мусорная (дощатый ящик под покатой крышкой, герб МКХ) — какая она на самом деле.
 * Едет в +X; ближний к дому борт — +Z; лошади — парой; на козлах граф Буланов.
 */
function kareta(k: Kit): Kareta {
  const root = k.group()
  const chassis = k.group(0, 0, 0, { parent: root })
  const wood = k.mat('#2a2018', { rough: 0.6 })
  const iron = k.mat('#2e2a26', { rough: 0.5, metal: 0.5 })
  const gold = k.mat('#c9a24a', { rough: 0.3, metal: 0.85 })
  const wheels: Kareta['wheels'] = []
  const wheel = (wx: number, r: number, spokes: THREE.Material) => {
    for (const s of [-1, 1]) {
      const w = k.group(wx, r, s * 0.7, { parent: root })
      const rim = new THREE.Mesh(new THREE.TorusGeometry(r, 0.032, 6, 26), wood)
      rim.castShadow = true
      w.add(rim)
      w.add(new THREE.Mesh(new THREE.TorusGeometry(r + 0.014, 0.013, 4, 26), iron))
      for (let i = 0; i < 7; i++) {
        const spk = new THREE.Mesh(new THREE.BoxGeometry(0.024, r * 2 - 0.05, 0.024), spokes)
        spk.rotation.z = (i / 7) * Math.PI
        w.add(spk)
      }
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.14, 10), iron)
      hub.rotation.x = Math.PI / 2
      w.add(hub)
      wheels.push({ g: w, r })
    }
  }
  const spokeM = k.mat('#5a2a1e', { rough: 0.5 })
  wheel(-0.95, 0.6, spokeM)
  wheel(0.95, 0.44, spokeM)
  // оси, рессоры, козлы, подножка, дышло
  k.box(0.07, 0.06, 1.5, iron, -0.95, 0.57, 0, { parent: chassis })
  k.box(0.07, 0.06, 1.5, iron, 0.95, 0.41, 0, { parent: chassis })
  for (const s of [-1, 1]) {
    k.box(2.3, 0.05, 0.05, iron, 0, 0.66, s * 0.42, { parent: chassis })
    const spring = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.015, 4, 14, Math.PI), iron)
    spring.position.set(-0.95, 0.7, s * 0.42)
    spring.scale.set(1.5, 0.45, 1)
    chassis.add(spring)
  }
  k.box(0.5, 0.06, 1.0, wood, 1.15, 1.5, 0, { parent: chassis })
  for (const s of [-1, 1]) k.box(0.05, 0.84, 0.05, iron, 1.0, 0.68, s * 0.42, { parent: chassis })
  soft(k, 0.4, 0.1, 0.9, 0.03, k.mat('#2a2622', { rough: 0.7 }), 1.15, 1.56, 0, chassis)
  k.box(0.36, 0.05, 0.9, wood, 1.46, 1.06, 0, { parent: chassis, rz: -20 })
  rod(k, [1.1, 0.6, 0], [4.3, 1.0, 0], 0.045, k.mat('#4a3a2a', { rough: 0.7 }), chassis, 8)
  k.box(0.08, 0.06, 1.3, wood, 1.6, 0.66, 0, { parent: chassis })
  k.bake(chassis)

  // ── гербовая: чёрный лак и золото ──
  const dream = k.group(0, 0, 0, { parent: root })
  const lacq = k.mat('#0c0b0c', { rough: 0.1, metal: 0.5 })
  const glass = k.mat('#1e2830', { rough: 0.05, metal: 0.6 })
  const BX = { x0: -1.55, x1: 0.55, y0: 0.78, y1: 2.12, half: 0.58 }
  const bw = BX.x1 - BX.x0
  const bmx = (BX.x0 + BX.x1) / 2
  // кузов с выгнутым низом и крышей
  k.box(bw, BX.y1 - BX.y0, BX.half * 2, lacq, bmx, BX.y0, 0, { parent: dream })
  const belly = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, BX.half * 2, 18, 1, false, Math.PI / 2, Math.PI), lacq)
  belly.rotation.x = Math.PI / 2
  belly.scale.set(bw / 0.68 / 1.05, 1, 0.6)
  belly.position.set(bmx, BX.y0, 0)
  belly.castShadow = true
  dream.add(belly)
  k.box(bw + 0.16, 0.08, BX.half * 2 + 0.14, lacq, bmx, BX.y1, 0, { parent: dream })
  k.box(bw - 0.1, 0.12, BX.half * 2 - 0.1, lacq, bmx, BX.y1 + 0.08, 0, { parent: dream })
  // золотые тяги по краям и окно над дверцей
  for (const y of [BX.y0 + 0.02, BX.y1 - 0.04, BX.y0 + 0.72]) k.box(bw + 0.02, 0.025, 0.015, gold, bmx, y, BX.half + 0.008, { parent: dream, cast: false })
  for (const x of [BX.x0 + 0.01, BX.x1 - 0.01, bmx - 0.42, bmx + 0.42]) k.box(0.025, BX.y1 - BX.y0 - 0.02, 0.015, gold, x, BX.y0 + 0.01, BX.half + 0.008, { parent: dream, cast: false })
  k.box(0.74, 0.5, 0.02, glass, bmx, BX.y0 + 0.82, BX.half + 0.004, { parent: dream, cast: false })
  k.box(0.74, 0.5, 0.02, glass, bmx, BX.y0 + 0.82, -BX.half - 0.004, { parent: dream, cast: false })
  // фонари по углам у козел
  for (const s of [-1, 1]) {
    k.box(0.12, 0.2, 0.12, gold, BX.x1 + 0.06, BX.y1 - 0.36, s * (BX.half + 0.08), { parent: dream })
    k.box(0.08, 0.12, 0.08, k.glow('#fff0c8', 0.9), BX.x1 + 0.06, BX.y1 - 0.32, s * (BX.half + 0.08), { parent: dream, cast: false })
  }
  k.bake(dream)
  // герб на дверце и отражения в лаке — поверх
  const crest = k.plane(0.6, 0.6, k.mat('#ffffff', { map: crestTex(), rough: 0.3, metal: 0.6, transparent: true }), bmx, BX.y0 + 0.4, BX.half + 0.012, { parent: dream })
  void crest
  const lakTex = lacquerTex()
  lakTex.repeat.set(0.5, 1)
  const lak = k.plane(bw - 0.04, BX.y1 - BX.y0 - 0.06, new THREE.MeshBasicMaterial({ map: lakTex, transparent: true, opacity: 0.7, depthWrite: false, fog: false }), bmx, (BX.y0 + BX.y1) / 2, BX.half + 0.018, { parent: dream })

  // ── мусорная: дощатый ящик под покатой крышкой, герб МКХ ──
  const mkh = k.group(0, 0, 0, { parent: root })
  const boards = k.tex(planks('#a89a84', { dir: 'h', n: 6, worn: 1, key: 'shv30-mkh-boards' }), [1.2, 0.8], { rough: 1 })
  const MX = { x0: -1.6, x1: 0.6, y0: 0.74, y1: 1.92, half: 0.6 }
  const mw = MX.x1 - MX.x0
  const mmx = (MX.x0 + MX.x1) / 2
  k.box(mw, MX.y1 - MX.y0, MX.half * 2, boards, mmx, MX.y0, 0, { parent: mkh })
  const lid = k.box(mw + 0.1, 0.06, MX.half + 0.12, boards, mmx, MX.y1 + 0.12, MX.half / 2, { parent: mkh })
  lid.rotation.x = 0.28
  const lid2 = k.box(mw + 0.1, 0.06, MX.half + 0.12, boards, mmx, MX.y1 + 0.12, -MX.half / 2, { parent: mkh })
  lid2.rotation.x = -0.28
  for (const x of [MX.x0 + 0.03, mmx, MX.x1 - 0.03]) for (const s of [-1, 1]) k.box(0.07, MX.y1 - MX.y0 + 0.04, 0.05, wood, x, MX.y0 - 0.02, s * (MX.half + 0.02), { parent: mkh })
  k.box(mw + 0.04, 0.06, 0.05, iron, mmx, MX.y0 + 0.36, MX.half + 0.035, { parent: mkh })
  // задний люк на петлях, ведро на крюке
  k.box(0.04, 0.6, 0.8, k.mat('#5a5248', { rough: 1 }), MX.x0 - 0.02, MX.y0 + 0.3, 0, { parent: mkh })
  k.cyl(0.13, 0.1, 0.26, iron, MX.x0 - 0.16, MX.y0 - 0.28, 0.3, { parent: mkh, seg: 10 })
  k.bake(mkh)
  k.plane(0.62, 0.7, k.mat('#ffffff', { map: mkhTex(), rough: 0.95, transparent: true }), mmx, MX.y0 + 0.6, MX.half + 0.03, { parent: mkh })

  // ── лошади парой, по обе стороны дышла ──
  const horses = [-1, 1].map((s) => {
    const h = beast(k, CAB_HORSE, 3.0, s * 0.5, { parent: root })
    h.root.rotation.y = Math.PI
    return h
  })
  const collar = k.mat('#2a2018', { rough: 0.6 })
  for (const s of [-1, 1]) {
    const c = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.05, 6, 16), collar)
    c.position.set(3.56, 1.36, s * 0.5)
    c.rotation.y = Math.PI / 2
    c.rotation.x = 0.2
    c.castShadow = true
    root.add(c)
  }
  for (const s of [-1, 1]) {
    const pts = [new THREE.Vector3(1.4, 2.0, s * 0.06), new THREE.Vector3(2.4, 1.62, s * 0.3), new THREE.Vector3(4.1, 1.52, s * 0.5)]
    root.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(new THREE.CatmullRomCurve3(pts).getPoints(10)), new THREE.LineBasicMaterial({ color: 0x1a1410 })))
  }

  // ── граф Буланов на козлах, с кнутом ──
  const kucher = doll(k, EVPL_KUCHER, 1.15, 0, { sit: true, seat: 1.56, turn: 90, armL: [44, -6, 50, -12], armR: [50, 6, 40, -10], head: [0, 6, 0] }, { parent: root })
  kucher.life = 0.6
  const whip = k.group(0, -0.05, 0.03, { parent: kucher.armR.c })
  rod(k, [0, 0, 0], [0, 0.55, 1.05], 0.008, k.mat('#2a2018', { rough: 0.6 }), whip, 5)
  const lash = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints(new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0.55, 1.05), new THREE.Vector3(0, 0.3, 1.55), new THREE.Vector3(0, -0.1, 1.8)]).getPoints(10)),
    new THREE.LineBasicMaterial({ color: 0x1a1410 }),
  )
  whip.add(lash)
  return { root, dream, mkh, lak, horses, wheels, kucher, whip }
}

// ───────────── сборка ─────────────

export interface Shvarts30 {
  flags(f: Flags): void
  tick(t: number, dt: number): void
}

export function shvarts30(k: Kit, a: Shvarts30At, views: Record<string, View3D>, chairs: (GambsParts & { group: THREE.Group })[]): Shvarts30 {
  const V = views30(a)
  const S = stopAt(a)
  const m = a.ivMid
  const L30 = layout30(a)

  // ── свой Остап главы: в рубашке «ковбой» и по пояс голый ──
  const cowboy = doll(k, OSTAP_COWBOY, 0, 0, {})
  const bare = doll(k, OSTAP_BARE, 0, 0, {})
  for (const d of [cowboy, bare]) {
    d.root.visible = false
    k.talker('ostap', d)
  }
  // синяки — накладкой между лопатками (корпус — эллиптический цилиндр, сплюснутый спереди назад)
  {
    const s = OSTAP_BARE.h / 1.75
    const w = s * (OSTAP_BARE.build ?? 1) * 1.07
    const R = w * 0.148 + 0.004
    const g = new THREE.CylinderGeometry(R, R, 0.15 * s, 18, 1, true, Math.PI - 0.62, 1.24)
    const mesh = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: bruiseTex(), transparent: true, roughness: 0.45, metalness: 0.15, depthWrite: false }))
    mesh.scale.set(1, 1, 0.82)
    mesh.position.set(0, 0.31 * s, 0)
    bare.torso.add(mesh)
  }
  // рубашка «ковбой» в руке, потом — на газетах
  const shirtM = k.mat('#8e2a24', { rough: 1, side: THREE.DoubleSide })
  const shirtHand = k.group(0, -0.08, 0.02, { parent: bare.armR.c })
  soft(k, 0.16, 0.34, 0.08, 0.04, shirtM, 0, -0.14, 0, shirtHand)
  shirtHand.visible = false
  const shirtFloor = k.group(m - 0.22, a.F2 + 0.012, -0.55)
  soft(k, 0.42, 0.05, 0.36, 0.03, shirtM, 0, 0, 0, shirtFloor)
  shirtFloor.rotation.y = 0.5
  shirtFloor.visible = false
  // голубой жилет под головой
  const vest = k.group(m + 0.12, a.F2 + 0.012, REST_Z + 1.78)
  const vestM = k.mat('#3b7bd4', { rough: 0.95 })
  soft(k, 0.38, 0.09, 0.32, 0.04, vestM, 0, 0, 0, vest)
  soft(k, 0.2, 0.07, 0.18, 0.03, vestM, 0.08, 0.06, -0.04, vest)
  for (let i = 0; i < 4; i++) k.ball(0.011, k.mat('#d8d0bc', { rough: 0.6 }), -0.12 + i * 0.07, 0.092, 0.06, { parent: vest, cast: false, seg: 6 })
  vest.rotation.y = 0.15
  vest.visible = false

  const REST: Pose = { armL: [30, 4, 40, -20], armR: [170, -26, 128, 0], head: [0, 0, 0] }
  const O: Record<string, { d: Doll; s: Spot30 }> = {
    rest: { d: cowboy, s: sp(m + 0.12, REST_Z, a.F2 + 0.15, 180, REST, { lie: true, frame: V.ostap30 }) },
    ask: { d: cowboy, s: sp(m + 0.12, REST_Z, a.F2 + 0.15, 180, { ...REST, head: [-14, -26, 0] }, { lie: true, frame: V.ostap30 }) },
    sit: { d: cowboy, s: sp(m + 0.1, -0.85, a.F2, 196, { sit: true, seat: 0.1, bow: 8, armL: [40, -14, 30, -10], armR: [60, -10, 90, -50], head: [0, 6, 0] }, { frame: V.room30 }) },
    strip: { d: cowboy, s: sp(m + 0.12, -2.78, a.F2, 180, { armL: [172, 14, 120, 0], armR: [172, -14, 120, 0], head: [0, 20, 0], bow: 6 }, { frame: V.back30 }) },
    back: { d: bare, s: sp(m + 0.12, -2.78, a.F2, 180, { armL: [16, 14, 30, 0], armR: [20, -12, 40, 0], head: [0, 8, 0] }, { frame: V.back30 }) },
    calm: { d: bare, s: sp(m + 0.12, -2.78, a.F2, 196, { armL: [16, 14, 30, 0], armR: [20, -12, 40, 0], head: [-50, -6, 0] }, { frame: V.back30 }) },
    pace: { d: bare, s: sp(m + 0.16, -0.7, a.F2, 180, { armL: ARMS.back, armR: [50, -10, 70, -30] }, { frame: V.pace30 }) },
    stand: { d: bare, s: sp(m + 0.18, -1.35, a.F2, 196, { bow: -4, armL: [30, -20, 80, -40], armR: [90, -10, 50, -20], head: [-8, -6, 0] }, { frame: { at: [m + 0.1, a.F2 + 1.15, -1.4], w: 1.4, h: 1.6, pitch: 5 } }) },
    think: { d: bare, s: sp(m + 0.42, -1.6, a.F2, 214, { armL: ARMS.crossed, armR: ARMS.crossedB, head: [0, 14, 0] }, { frame: { at: [m + 0.25, a.F2 + 1.15, -1.7], w: 1.4, h: 1.6, pitch: 5 } }) },
  }
  let oKey = ''
  let paceSeq = 0
  const place = (key: string) => {
    if (key === oKey) return
    oKey = key
    const it = O[key]
    for (const d of [cowboy, bare]) if (!it || it.d !== d) d.root.visible = false
    if (!it) return
    const { d, s } = it
    d.root.visible = true
    d.root.rotation.x = s.lie ? -Math.PI / 2 : 0
    d.life = s.lie ? 0.3 : 1
    d.place(s.x, s.z, s.turn)
    d.root.position.y = s.y
    d.set({ sit: false, lean: 0, twist: 0, bow: 0, head: [0, 0, 0], armL: ARMS.down, armR: ARMS.down, ...(s.pose ?? {}), turn: s.turn })
    const my = ++paceSeq
    if (key === 'pace') {
      // ходит босиком от двора к окну и обратно
      const pts: [number, number][] = [
        [m + 0.16, -3.35],
        [m + 0.16, -0.7],
      ]
      const step = async (j: number): Promise<void> => {
        if (my !== paceSeq) return
        const [x, z] = pts[j % 2]
        await d.walkTo(x, z, 0.62)
        if (my !== paceSeq) return
        await d.pose({ turn: j % 2 ? 180 : 0 }, 0.4)
        if (my !== paceSeq) return
        await d.wait(0.5)
        return step(j + 1)
      }
      void d.wait(0.3).then(() => step(0))
    }
  }

  // ── карета ──
  const K = kareta(k)
  K.root.position.set(S.x - 30, a.YG, S.z)
  K.root.visible = false
  let kMode = ''
  let kT = 0
  let kX = S.x - 30

  // ── эффект: стулья потрескивают ──
  let clock = 0
  let crackAt = -10
  k.fx('crack30', 1.4, (p) => {
    if (p < 0.05) crackAt = clock
  })
  const dust: THREE.Sprite[] = []
  for (let i = 0; i < 9; i++) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDisc('#efe2c2'), transparent: true, opacity: 0, depthWrite: false }))
    s.scale.set(0.12, 0.12, 1)
    k.root.add(s)
    dust.push(s)
  }

  return {
    flags(f: Flags) {
      const lay = f.lay30 === '1'
      if (lay)
        chairs.forEach((c, i) => {
          const at = L30[i]
          if (!at) return
          c.group.position.set(at[0], a.F2, at[1])
          c.group.rotation.y = at[2] * D2R
        })
      place(f.o30 ?? '')
      const ok = f.o30 ?? ''
      vest.visible = lay
      shirtHand.visible = ok === 'back' || ok === 'calm'
      shirtFloor.visible = ok === 'pace' || ok === 'stand' || ok === 'think'
      // говорящий Остап главы — по месту куклы
      const it = O[ok]
      if (it?.s.frame) views.ostap = it.s.frame
      // карета
      const km = f.kareta ?? ''
      if (km !== kMode) {
        const was = kMode
        kMode = km
        kT = 0
        if (km === 'dream') kX = S.x - 14
        else if (km === 'mkh') kX = S.x
        else if ((km === 'dreamgo' && was !== 'dream') || (km === 'mkhgo' && was !== 'mkh')) kX = S.x
      }
      K.root.visible = !!km
      const isDream = km === 'dream' || km === 'dreamgo'
      K.dream.visible = isDream
      K.mkh.visible = !isDream
    },
    tick(t: number, dt: number) {
      clock = t
      // карета: въезжает и встаёт под окном; уезжает вправо
      if (kMode) {
        kT += dt
        let walk = 0
        if (kMode === 'dream') {
          const p = clamp01(kT / 3.0)
          const nx = S.x - 14 + 14 * (1 - Math.pow(1 - p, 3))
          walk = p < 1 ? 1 : 0
          kX = nx
        } else if (kMode === 'dreamgo' || kMode === 'mkhgo') {
          kX += dt * Math.min(5.5, 0.6 + kT * 1.6)
          walk = 1
        }
        K.root.position.x = kX
        const dist = kX - (S.x - 30)
        for (const w of K.wheels) w.g.rotation.z = -dist / w.r
        for (const h of K.horses) h.walk = walk
        // отражения бегут по лаку; на месте — едва (прохожие проходят мимо)
        const lm = K.lak.material as THREE.MeshBasicMaterial
        if (lm.map) lm.map.offset.x = (kX * 0.11 + t * 0.012) % 1
        // граф нахлёстывает лошадей
        if (kMode === 'mkhgo' || kMode === 'mkh') {
          const q = kMode === 'mkhgo' ? Math.max(0, Math.sin(t * 5.2)) : Math.max(0, Math.sin(t * 1.3)) * 0.3
          K.kucher.v.armR0 = 50 + q * 70
          K.kucher.v.armR2 = 40 - q * 20
          K.kucher.v.headX = 10 + Math.sin(t * 0.6) * 4
        }
      }
      // стулья потрескивают: вздрагивают, из распоротых сидений сыплется пыль
      const cg = t - crackAt
      chairs.forEach((c, i) => {
        if (!c.group.visible) return
        const ph = cg - i * 0.28
        const on = ph >= 0 && ph < 0.4
        c.group.rotation.z = on ? Math.sin(ph * 60) * 0.012 * (1 - ph / 0.4) : 0
      })
      dust.forEach((s, i) => {
        const ci = i % 3
        const c = chairs[ci]
        const ph = cg - ci * 0.28
        const on = !!c && c.group.visible && ph >= 0 && ph < 1.2
        const mat = s.material as THREE.SpriteMaterial
        mat.opacity = on ? 0.6 * Math.sin((ph / 1.2) * Math.PI) : 0
        if (on && c) {
          const q = ph / 1.2
          s.position.set(c.group.position.x + Math.sin(i * 2.1) * 0.15, a.F2 + 0.5 + q * 0.4, c.group.position.z + Math.cos(i * 1.7) * 0.15)
          const sc = 0.08 + q * 0.18
          s.scale.set(sc, sc, 1)
        }
      })
    },
  }
}

export type { V3 }
