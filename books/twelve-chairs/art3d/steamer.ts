// Пароход «Скрябин» на ходу — в объёме (глава XXXI «Волшебная ночь на Волге»; дописывают главы XXXII и XXXIII).
// «Еще слышался ропот работающих ундервудов, а природа и Волга брали свое. Нега охватила всех плывущих на пароходе
// «Скрябин». Члены тиражной комиссии томно прихлебывали чай. На первом заседании месткома, происходившем на носу,
// царила нежность. Так шумно дышал теплый вечер, так мягко полоскалась у бортов водичка, так быстро пролетали по
// бокам парохода темные очертания берегов…»; «Раздавались звуки пианино»; «Виртуоз-балалаечник плелся за
// Мурочкой»; «Симбиевич-Синдиевич, уцепившись за поручни, созерцал небесную бездну»; «расположившиеся на корме
// Галкин, Палкин, Малкин, Чалкин и Залкинд ударили в свои аптекарские и пивные принадлежности»; «В деревнях лаяли
// собаки. Стало свежо»; «В каюте первого класса Остап, лежа на кожаном диване и задумчиво глядя на пробочный пояс,
// обтянутый зеленой парусиной, допрашивал Ипполита Матвеевича».
//
// Устройство. Пароход — parts/skryabin.ts (каюты в разрезе с правого борта: стена каюты исчезает, когда камера
// смотрит в неё вблизи). Он стоит в начале координат носом к +X и «идёт»: бежит рябь, мимо проносятся тёмные берега
// (справа — +Z, слева — −Z; деревни огоньками), крутятся колёса, из-под кожухов и кормы — пена. Оси сцены = оси
// парохода: главная палуба y = SK.DECK, верхняя — SK.UP; помещения — ROOMS (salon, dir, corr, ostap, zav, typ, hall).
//
// Время: evening (сумерки после отплытия) · night (по умолчанию: звёзды) · morning · day (для глав XXXII–XXXIII).
// Флаги главы XXXI:
//   typ = 1 — машинистки печатают в своей каюте · tea = 1 — двое из тиражной комиссии пьют чай на верхней палубе
//   mestkom = speech | sing (председатель поёт, остальные «пророкотали припев») | resolution (снова за резолюцию)
//   piano = 1 — X. Иванов за пианино в тиражном зале
//   mura = walk (Мура и следом виртуоз-балалаечник гуляют по верхней палубе) | sleep (ушла спать, он один)
//   simb = sky (у поручней левого борта, голова к звёздам) | hands (смотрит на свои руки) | calm (успокоился)
//   zvuk = sit (пятеро на кормовой скамье) | play (ударили в свои принадлежности)
//   ostap = sofa (лежит на кожаном диване в каюте первого класса) · ipp = cabin (сидит у изножья дивана на гнутом стуле)
//   sestrin = sleep (режиссёр спит в своей каюте, четыре стула при нём)
//   moving = 0 — пароход стоит (для пристаней глав XXXII–XXXIII); без флага — идёт.
// Эффекты: gudok (пар из гудка).
// Говорящие: ostap, ipp, balalaechnik (виды следуют за куклами — liveViews).
// Предметы: belt (пробочный пояс), sofa (кожаный диван), piano, chairs (четыре стула в каюте режиссёра).
//
// Для глав XXXII–XXXIII (пустое место для их кукол и вещей): верхняя палуба на корме (x от SK.U0 до −11, без скамей
// посредине — полоса кумача, спрятанный стул); коридор первого класса с зеркалом — вид corr (двери: «РЕЖИССЁР
// ТЕАТРА «КОЛУМБА»» — ROOMS.dir; каюта Остапа — ROOMS.ostap); рубка рулевого — вид wheelhouse; капитанский мостик
// с передними поручнями во всю ширину (транспарант привязывают к ним, x = SK.BRIDGE.x1) — вид bridge; пассажирская
// палуба на носу — вид bow; корма главной палубы с кормовой скамьёй — вид stern; виды updeck, upstern, port (левый
// борт целиком), paddle (кожух с именем).

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Doll, type Pose } from '../../../src/stage3d/doll'
import type { Flags, Kit, V3 } from '../../../src/stage3d/kit'
import { canvasTex } from '../../../src/stage3d/textures'
import {
  BALALAECHNIK,
  CAPTAIN,
  CHLENKOM,
  CHLENKOM_2,
  IPPOLIT_LAWN,
  IVANOV,
  MESTKOM,
  MESTKOMETS,
  MURA,
  OSTAP_DANDY,
  SESTRIN,
  SIMBIEVICH,
  TYPIST_A,
  TYPIST_B,
  ZVUK,
} from './cast/ch31'
import { brass } from './parts/parade'
import { churn, puffSmoke, puffSteam, ROOMS, shipRig, SK, skryabin } from './parts/skryabin'
import { lieGroup } from './parts/summer'
import { inHand } from './parts/town'
import { river } from './parts/volga'
import { Walker } from './parts/walker'

const D2R = Math.PI / 180
const { DECK, UP } = SK
const R = ROOMS

// ───────────── берега ─────────────

/** Тёмные очертания берега: лес, бугры, колокольня; огоньки деревень. Фактура повторяется вдоль реки. */
function bankTex(key: string, seed: number): THREE.CanvasTexture {
  return canvasTex(`stm-bank:${key}`, 2048, 256, (ctx, w, h, rnd) => {
    ctx.clearRect(0, 0, w, h)
    ctx.fillStyle = '#0e1012'
    ctx.beginPath()
    ctx.moveTo(0, h)
    let y = h * 0.62
    for (let x = 0; x <= w; x += 6) {
      y += (rnd() - 0.5) * 6 + Math.sin((x + seed * 97) * 0.004) * 0.9
      y = Math.max(h * 0.3, Math.min(h * 0.78, y))
      // лес — зубчатый край
      const tree = rnd() < 0.5 ? rnd() * 10 : 0
      ctx.lineTo(x, y - tree)
    }
    ctx.lineTo(w, h)
    ctx.fill()
    // колокольня и избы
    for (let i = 0; i < 3; i++) {
      const cx = ((i * 0.33 + seed * 0.17) % 1) * w
      const base = h * 0.6
      ctx.fillRect(cx - 4, base - 46, 8, 46)
      ctx.beginPath()
      ctx.moveTo(cx - 6, base - 46)
      ctx.lineTo(cx, base - 62)
      ctx.lineTo(cx + 6, base - 46)
      ctx.fill()
      for (let j = 0; j < 9; j++) {
        const hx = cx + 14 + j * 16
        ctx.fillRect(hx, base - 12, 12, 14)
        ctx.beginPath()
        ctx.moveTo(hx - 2, base - 12)
        ctx.lineTo(hx + 6, base - 19)
        ctx.lineTo(hx + 14, base - 12)
        ctx.fill()
        // огонёк в окне
        if ((j + i) % 3 !== 1) {
          ctx.fillStyle = '#f2c261'
          ctx.fillRect(hx + 3, base - 8, 6, 5)
          ctx.fillStyle = '#0e1012'
        }
      }
    }
  })
}

// ───────────── люди ─────────────

const STAND: Pose = { sit: false, legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], bow: 0, lean: 0, twist: 0, armL: ARMS.down, armR: ARMS.down, head: [0, 0, 0] }
const sitP = (seat: number, o: Pose = {}): Pose => ({ sit: true, seat, bow: 4, armL: ARMS.lap, armR: ARMS.lap, head: [0, 0, 0], ...o })

interface Act {
  d: Doll
  w: Walker
  st: string
  t0: number
}

function people(k: Kit, views: Record<string, View3D>): void {
  let clock = 0
  const mk = (look: Parameters<typeof doll>[1], parent?: THREE.Object3D): Act => {
    const d = doll(k, look, 0, 0, STAND, parent ? { parent } : {})
    d.root.visible = false
    return { d, w: new Walker(d), st: '?', t0: 0 }
  }
  const at = (a: Act, p: V3, turn: number, pose: Pose) => {
    a.w.active = false
    a.d.root.visible = true
    a.d.root.position.set(p[0], p[1], p[2])
    a.d.root.rotation.set(0, 0, 0)
    a.d.v.turn = turn
    a.d.set(pose)
  }
  const hide = (a: Act) => {
    a.w.active = false
    a.d.root.visible = false
  }
  const enter = (a: Act, st: string): boolean => {
    if (a.st === st) return false
    a.st = st
    a.t0 = clock
    return true
  }

  // машинистки — в своей каюте за ундервудами
  const tx = (R.typ.x0 + R.typ.x1) / 2
  const typ = [mk(TYPIST_A), mk(TYPIST_B)]
  const typing: Pose = { armL: [62, -14, 96, -40], armR: [62, 14, 96, -40], head: [0, 16, 0] }
  // члены тиражной комиссии — чай на верхней палубе: столик, стаканы в подстаканниках, самовар
  const tea = [mk(CHLENKOM), mk(CHLENKOM_2)]
  const teaG = k.group(-13.2, UP, -2.95)
  const wood = k.mat('#6a4a2e', { rough: 0.6 })
  k.cyl(0.32, 0.32, 0.03, wood, 0, 0.7, 0, { parent: teaG, seg: 16 })
  k.cyl(0.03, 0.05, 0.7, wood, 0, 0, 0, { parent: teaG, seg: 8 })
  const sam = k.group(0.08, 0.73, -0.05, { parent: teaG })
  k.lathe([[0.05, 0], [0.09, 0.03], [0.12, 0.12], [0.13, 0.24], [0.09, 0.3], [0.04, 0.34], [0.03, 0.42]], brass(k), 0, 0, 0, { parent: sam })
  k.cyl(0.035, 0.03, 0.05, brass(k), 0, 0.42, 0, { parent: sam, seg: 8 })
  for (const [x, z] of [
    [-0.16, 0.1],
    [0.14, 0.14],
  ]) {
    k.cyl(0.032, 0.028, 0.09, k.mat('#c8d8d8', { rough: 0.05, transparent: true, opacity: 0.6 }), x, 0.73, z, { parent: teaG, seg: 10, cast: false })
    k.cyl(0.036, 0.032, 0.05, k.mat('#b8b0a0', { rough: 0.3, metal: 0.8 }), x, 0.73, z, { parent: teaG, seg: 10, cast: false })
  }
  // местком на носу: председатель и «суровые участники заседания» на комингсе люка
  const mest = mk(MESTKOM)
  const mesty = MESTKOMETS.map((L) => mk(L))
  const papers = k.group(20.9, DECK + 0.43, -0.4)
  k.box(0.3, 0.01, 0.22, k.mat('#efe6d0', { rough: 0.9 }), 0, 0, 0, { parent: papers, cast: false })
  k.box(0.3, 0.01, 0.22, k.mat('#e8dfc8', { rough: 0.9 }), 0.05, 0.012, 0.04, { parent: papers, cast: false, ry: 12 })
  // X. Иванов за пианино
  const ivan = mk(IVANOV)
  // Мура и виртуоз-балалаечник
  const mura = mk(MURA)
  const bal = mk(BALALAECHNIK)
  k.talker('balalaechnik', bal.d)
  const balal = inHand(k, bal.d, 'L', 0, -0.05, 0.05, [0, 0, -30])
  k.extrude(
    [
      [0, 0],
      [0.2, 0],
      [0.0, 0.26],
    ],
    0.06,
    k.mat('#a8743a', { rough: 0.5 }),
    -0.1,
    -0.2,
    0.03,
    { parent: balal },
  )
  k.box(0.03, 0.5, 0.02, k.mat('#3a2418', { rough: 0.5 }), 0, 0.02, 0, { parent: balal })
  // Симбиевич-Синдиевич у поручней левого борта
  const simb = mk(SIMBIEVICH)
  // звуковое оформление на кормовой скамье — с аптекарскими и пивными принадлежностями
  const zvuk = ZVUK.map((L) => mk(L))
  zvuk.forEach((a, i) => {
    const h = inHand(k, a.d, 'R', 0, -0.07, 0.04)
    if (i === 0 || i === 3) {
      k.cyl(0.022, 0.022, 0.34, brass(k), 0, -0.22, 0.02, { parent: h, seg: 8, cast: false })
      k.lathe([[0.02, 0], [0.035, 0.05], [0.06, 0.09]], brass(k), 0.0, -0.3, 0.04, { parent: h }).rotation.x = Math.PI * 0.7
    } else if (i === 1) {
      for (const dx of [-0.03, 0.03]) k.cyl(0.026, 0.026, 0.2, k.mat('#3a5a3a', { rough: 0.1, metal: 0.2 }), dx, -0.16, 0.02, { parent: h, seg: 8, cast: false })
    } else {
      k.cyl(0.06, 0.055, 0.14, k.mat('#efece4', { rough: 0.3 }), 0, -0.12, 0.03, { parent: h, seg: 12, cast: false })
      const hose = k.cyl(0.008, 0.008, 0.3, k.mat('#b8281c', { rough: 0.5 }), 0.03, -0.38, 0.06, { parent: h, seg: 5, cast: false })
      hose.rotation.z = 0.3
    }
  })
  // Остап на кожаном диване, Ипполит Матвеевич перед ним; режиссёр спит
  const O = R.ostap
  const ostap = mk(OSTAP_DANDY)
  const ipp = mk(IPPOLIT_LAWN)
  k.talker('ostap', ostap.d)
  k.talker('ipp', ipp.d)
  const sofaBed = lieGroup(k, (O.x0 + O.x1) / 2 + 0.78, DECK + 0.02 + 0.44 + 0.13, O.z0 + 0.5, 90)
  const sestrin = mk(SESTRIN)
  const bunkBed = lieGroup(k, R.dir.x0 + 0.12, DECK + 0.02 + 0.56 + 0.13, R.dir.z0 + 0.43, -90)
  // капитан на мостике
  const cap = mk(CAPTAIN)

  const bench = (i: number): [number, number, number] => {
    const a = -Math.PI / 2 + (i / 8) * Math.PI
    const x = -21.8 - Math.cos(a) * 3.05
    const z = Math.sin(a) * 3.05
    return [x, z, Math.atan2(-21.0 - x, -z) / D2R]
  }

  let f: Flags = {}
  const apply = () => {
    const tSt = f.typ === '1' ? 'type' : 'x'
    typ.forEach((a, i) => {
      if (!enter(a, tSt)) return
      if (tSt === 'type') at(a, [tx + (i ? 0.73 : -0.73), DECK + 0.02, 1.6], 180, sitP(0.49, typing))
      else hide(a)
    })
    const teaSt = f.tea === '1' ? 'tea' : 'x'
    tea.forEach((a, i) => {
      if (!enter(a, teaSt)) return
      if (teaSt === 'tea') at(a, [-13.2 + (i ? 0.62 : -0.62), UP, -3.62], i ? -20 : 15, sitP(0.46, i ? { armR: [70, -10, 110, -20], head: [0, 10, 0] } : { armL: [60, 10, 100, -20], head: [-20, 4, 0] }))
      else hide(a)
    })
    teaG.visible = teaSt === 'tea'
    const m = f.mestkom ?? ''
    if (enter(mest, m || 'x')) {
      if (m === 'speech') at(mest, [22.4, DECK, -0.9], -110, { ...STAND, armR: [100, -20, 40, 0], head: [0, -4, 0] })
      else if (m === 'sing') at(mest, [22.4, DECK, -0.9], -110, { ...STAND, armR: [130, -10, 30, 0], armL: [60, 20, 40, 0], head: [0, -24, 0] })
      else if (m === 'resolution') at(mest, [21.7, DECK, -0.4], -95, { ...STAND, bow: 26, armR: ARMS.reach, armL: ARMS.front })
      else hide(mest)
    }
    mesty.forEach((a, i) => {
      if (!enter(a, m || 'x')) return
      if (m) at(a, [20.95, DECK, i ? 0.55 : -0.85], 85 + i * 10, sitP(0.43, m === 'sing' ? { head: [0, -14, 0], armL: [40, 10, 60, -20] } : m === 'resolution' ? { bow: 20, armR: ARMS.reach } : {}))
      else hide(a)
    })
    papers.visible = m === 'resolution'
    const pSt = f.piano === '1' ? 'play' : 'x'
    if (enter(ivan, pSt)) pSt === 'play' ? at(ivan, [R.hall.x0 + 1.08, DECK + 0.02, 2.35], -90, sitP(0.47, { armL: [62, -18, 70, -30], armR: [62, 18, 70, -30], head: [0, 10, 0] })) : hide(ivan)
    const mSt = f.mura ?? ''
    if (enter(mura, mSt || 'x')) {
      if (mSt === 'walk') {
        mura.d.root.visible = true
        mura.d.set({ ...STAND, armL: [20, 20, 30, 0], armR: [30, -10, 50, 0], head: [-30, -10, 0] })
        mura.w.start(
          [
            [-6, UP, 3.0],
            [9, UP, 3.0],
            [9.4, UP, 1.9],
            [-6, UP, 2.0],
            [-6.4, UP, 3.0],
          ],
          0.55,
          0,
          { hop: 0.02, roll: 0.05 },
        )
      } else hide(mura)
    }
    if (enter(bal, mSt || 'x')) {
      if (mSt === 'walk') {
        bal.d.root.visible = true
        bal.d.set({ ...STAND, bow: 8, armL: [40, 10, 70, -20], armR: [60, -20, 70, -20], head: [0, -6, 0] })
        bal.w.start(
          [
            [-7.2, UP, 3.0],
            [7.8, UP, 3.0],
            [9.4, UP, 1.9],
            [-4.8, UP, 2.0],
            [-6.4, UP, 3.0],
          ],
          0.55,
          0.6,
          { hop: 0.02, roll: 0.05 },
        )
      } else if (mSt === 'sleep') at(bal, [1.4, UP, 3.0], 160, { ...STAND, bow: 10, armL: [40, 10, 70, -20], armR: [60, -20, 70, -20], head: [0, 14, 0] })
      else hide(bal)
    }
    const sSt = f.simb ?? ''
    if (enter(simb, sSt || 'x')) {
      const p: V3 = [2.0, UP, -3.55]
      if (sSt === 'sky') at(simb, p, 180, { ...STAND, armL: [70, 20, 40, 0], armR: [70, -20, 40, 0], head: [0, -42, 0] })
      else if (sSt === 'hands') at(simb, p, 180, { ...STAND, armL: [70, -10, 70, -60], armR: [70, 10, 70, -60], head: [0, 26, 0] })
      else if (sSt === 'calm') at(simb, p, 200, { ...STAND, armL: [60, 20, 40, 0], armR: ARMS.back, head: [0, -10, 0] })
      else hide(simb)
    }
    const zSt = f.zvuk ?? ''
    zvuk.forEach((a, i) => {
      if (!enter(a, zSt || 'x')) return
      if (zSt) {
        const [x, z, turn] = bench(i + 2)
        at(a, [x, DECK, z], turn, sitP(0.46, { armR: [70, -10, 60, -20], armL: [50, 10, 60, -20] }))
      } else hide(a)
    })
    const oSt = f.ostap ?? ''
    if (enter(ostap, oSt || 'x')) {
      if (oSt === 'sofa') {
        sofaBed.add(ostap.d.root)
        ostap.d.root.position.set(0, 0, 0)
        ostap.d.root.visible = true
        ostap.w.active = false
        ostap.d.v.turn = 0
        ostap.d.set({ ...STAND, armL: [10, -20, 120, -60], armR: [30, 30, 140, -40], head: [16, 30, 0] })
      } else hide(ostap)
    }
    if (enter(ipp, f.ipp === 'cabin' ? 'cabin' : 'x')) f.ipp === 'cabin' ? at(ipp, [O.x1 - 0.55, DECK + 0.02, 1.75], -120, sitP(0.49, { armL: ARMS.lap, armR: [40, -10, 70, -20], head: [-10, 6, 0] })) : hide(ipp)
    if (enter(sestrin, f.sestrin === 'sleep' ? 'sleep' : 'x')) {
      if (f.sestrin === 'sleep') {
        bunkBed.add(sestrin.d.root)
        sestrin.d.root.position.set(0, 0, 0)
        sestrin.d.root.visible = true
        sestrin.d.v.turn = 0
        sestrin.d.set({ ...STAND, armL: [10, 10, 60, -40], armR: [20, -10, 100, -60], head: [20, 0, 0] })
      } else hide(sestrin)
    }
    if (enter(cap, 'bridge')) at(cap, [15.8, UP, 5.2], 90, { ...STAND, armL: ARMS.back, armR: ARMS.back })
  }
  k.flagHooks.push((fl) => {
    f = fl
    apply()
  })

  // ── кадры, следующие за куклами ──
  const hp = new THREE.Vector3()
  const frame = (d: Doll, id: string, o: { w?: number; h?: number; yaw?: number; dy?: number; pitch?: number } = {}) => {
    if (!d.root.visible) return
    d.head.getWorldPosition(hp)
    const v = views[id]
    v.at = [hp.x, hp.y - (o.dy ?? 0.35), hp.z]
    v.w = o.w ?? 2.8
    v.h = o.h ?? 2.4
    v.yaw = o.yaw ?? 0
    v.pitch = o.pitch ?? 6
  }

  k.anim((t, dt) => {
    clock = t
    for (const a of [mura, bal]) {
      a.w.update(dt)
      // гуляют по кругу
      if (a.st === 'walk' && !a.w.active) a.w.start(a.w.path, 0.55, 0.3, { hop: 0.02, roll: 0.05 })
    }
    // машинистки стучат
    typ.forEach((a, i) => {
      if (a.st !== 'type') return
      a.d.v.armL2 = 96 + Math.max(0, Math.sin(t * 13 + i)) * 14
      a.d.v.armR2 = 96 + Math.max(0, Math.sin(t * 11 + i * 2)) * 14
    })
    // председатель поёт — рука ходит
    if (mest.st === 'sing') {
      mest.d.v.armR0 = 120 + Math.sin(t * 1.6) * 20
      if (Math.sin(t * 2.3) > -0.3) mest.d.say(0.2)
      mesty.forEach((a) => Math.sin(t * 1.4) > 0.4 && a.d.say(0.2))
    }
    // пианист
    if (ivan.st === 'play') {
      ivan.d.v.armL2 = 70 + Math.sin(t * 5) * 10
      ivan.d.v.armR2 = 70 + Math.sin(t * 6.3 + 1) * 10
      ivan.d.v.headZ = Math.sin(t * 0.8) * 8
    }
    // звуковое оформление репетирует
    if (zvuk[0].st === 'play')
      zvuk.forEach((a, i) => {
        a.d.v.armR0 = 80 + Math.max(0, Math.sin(t * 7 + i * 1.3)) * 50
        a.d.v.armL0 = 60 + Math.max(0, Math.sin(t * 6 + i)) * 30
      })
    // виртуоз бормочет
    if (bal.st === 'walk' && Math.sin(t * 1.7) > 0) bal.d.say(0.2)
    frame(bal.d, 'balalaechnik', { w: 3.2, h: 2.6, yaw: 30, pitch: 4 })
    frame(mura.d, 'mura', { w: 5.6, h: 3.8, yaw: 30, pitch: 10 })
    frame(ipp.d, 'ipp', { w: 2.4, h: 2.0, yaw: -24, pitch: 8 })
  })
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  // «Так шумно дышал теплый вечер»: сумерки, за кормой ещё светлая полоса
  evening: {
    sky: ['#121c30', '#3a4868', '#b48a7a'],
    sun: { dir: [-0.8, 0.15, 0.4], color: '#a89cc0', power: 1.2 },
    hemi: { sky: '#7a88a8', ground: '#22202a', power: 1.1 },
    fog: { color: '#4a4858', density: 0.0026 },
    exposure: 1.8,
    sat: 0.38,
    stars: 0.5,
    lit: true,
    ink: '#06080e',
    paper: '#dcd8d0',
    vignette: 0.6,
  },
  // ночь на Волге: звёзды, «небесная бездна»
  night: {
    sky: ['#03050a', '#0a1220', '#18243a'],
    sun: { dir: [-0.4, 0.62, -0.6], color: '#b8c8e8', power: 1.3 },
    hemi: { sky: '#5a6a88', ground: '#14161c', power: 0.85 },
    fog: { color: '#0a1020', density: 0.004 },
    exposure: 1.95,
    sat: 0.32,
    stars: 1,
    lit: true,
    ink: '#05070c',
    paper: '#d8e0e8',
    vignette: 0.62,
  },
  // утро и день — для глав XXXII–XXXIII
  morning: {
    sky: ['#7a96b8', '#d8c8b8', '#f0dcc0'],
    sun: { dir: [0.8, 0.35, 0.4], color: '#ffe0b8', power: 2.3 },
    hemi: { sky: '#d8d8d8', ground: '#5a5446', power: 1.1 },
    fog: { color: '#e0d8cc', density: 0.003 },
    exposure: 1.15,
    sat: 0.42,
    clouds: { color: '#ffffff', opacity: 0.4 },
  },
  day: {
    sky: ['#6e92b4', '#a8bed0', '#e2e2d6'],
    sun: { dir: [0.5, 0.75, 0.45], color: '#fff2dc', power: 2.6 },
    hemi: { sky: '#d8e0e8', ground: '#6a6050', power: 1.2 },
    fog: { color: '#d8d8d0', density: 0.0018 },
    exposure: 1.12,
    sat: 0.4,
    clouds: { color: '#ffffff', opacity: 0.45 },
  },
}

// ───────────── виды ─────────────

const views: Record<string, View3D> = {
  wide: { at: [0, 4.5, 0], w: 44, h: 26, yaw: 32, pitch: 16 },
  port: { at: [0, 4.5, 0], w: 44, h: 26, yaw: 212, pitch: 12 },
  paddle: { at: [0, 2.6, 6.4], w: 9, h: 6, yaw: 12, pitch: 6 },
  // палубы
  bow: { at: [21.4, DECK + 0.9, -0.2], w: 6.4, h: 5, yaw: 20, pitch: 18 },
  stern: { at: [-22.6, DECK + 0.9, 0], w: 7, h: 5.4, yaw: -52, pitch: 20 },
  updeck: { at: [-6, UP + 0.8, 0], w: 14, h: 9, yaw: 28, pitch: 30 },
  upstern: { at: [-17, UP + 0.6, 0], w: 8, h: 6, yaw: -30, pitch: 34 },
  bridge: { at: [15.6, UP + 1.0, 0], w: 9, h: 6, yaw: 70, pitch: 14 },
  wheelhouse: { at: [13.6, UP + 1.2, 0], w: 3.6, h: 3.0, yaw: 60, pitch: 12 },
  gallery: { at: [-5, DECK + 1.2, 3.8], w: 8, h: 4.5, yaw: 40, pitch: 8 },
  // каюты (в разрезе с правого борта)
  salon: { at: [(R.salon.x0 + R.salon.x1) / 2, DECK + 1.3, 0.2], w: 5.8, h: 3.2, yaw: 4, pitch: 8 },
  dir: { at: [(R.dir.x0 + R.dir.x1) / 2, DECK + 1.1, 1.5], w: 3.2, h: 2.6, yaw: 6, pitch: 12 },
  chairs: { at: [R.dir.x0 + 0.9, DECK + 0.8, 1.9], w: 2.4, h: 2.0, yaw: 10, pitch: 16 },
  corr: { at: [(R.corr.x0 + R.corr.x1) / 2, DECK + 1.3, -1.4], w: 1.8, h: 2.8, yaw: 0, pitch: 4 },
  cabin: { at: [(R.ostap.x0 + R.ostap.x1) / 2, DECK + 1.1, 1.4], w: 3.2, h: 2.7, yaw: 6, pitch: 12 },
  sofa: { at: [(R.ostap.x0 + R.ostap.x1) / 2 - 0.1, DECK + 0.6, 0.6], w: 2.4, h: 1.8, yaw: 4, pitch: 18 },
  belt: { at: [R.ostap.x1 - 0.1, DECK + 1.5, 1.05], w: 1.3, h: 1.1, yaw: -66, pitch: 4 },
  zav: { at: [(R.zav.x0 + R.zav.x1) / 2, DECK + 1.2, 1.4], w: 3.4, h: 2.6, yaw: 4, pitch: 8 },
  typ: { at: [(R.typ.x0 + R.typ.x1) / 2, DECK + 1.25, 1.3], w: 3.2, h: 2.6, yaw: 6, pitch: 8 },
  hall: { at: [(R.hall.x0 + R.hall.x1) / 2 - 0.4, DECK + 1.3, 0.4], w: 6.4, h: 3.4, yaw: -6, pitch: 10 },
  piano: { at: [R.hall.x0 + 0.75, DECK + 1.05, 2.3], w: 2.4, h: 2.1, yaw: -12, pitch: 8 },
  // волшебная ночь
  tea: { at: [-13.2, UP + 0.8, -3.2], w: 4.4, h: 3.6, yaw: 20, pitch: 16 },
  mestkom: { at: [22.4, DECK + 1.4, -0.9], w: 2.8, h: 2.4, yaw: 60, pitch: 6 },
  mestkomtsy: { at: [21.0, DECK + 1.0, -0.1], w: 3.4, h: 2.6, yaw: 120, pitch: 8 },
  banks: { at: [0, 4, 110], w: 60, h: 40, yaw: 180, pitch: 3 },
  water: { at: [6, 1.0, 5.0], w: 9, h: 6, yaw: 32, pitch: 10 },
  simbievich: { at: [2.0, UP + 1.5, -3.55], w: 3.2, h: 3.0, yaw: 196, pitch: -12 },
  sky: { at: [2, 40, -60], w: 44, h: 40, yaw: 0, pitch: -28 },
  zvuk: { at: [-22.6, DECK + 1.0, 0], w: 6.2, h: 4.6, yaw: -44, pitch: 16 },
  village: { at: [-40, 5, 110], w: 34, h: 24, yaw: 170, pitch: 2 },
  dark: { at: [-2, 6, -4], w: 22, h: 14, yaw: 200, pitch: 10 },
  // говорящие (живые)
  ostap: { at: [(R.ostap.x0 + R.ostap.x1) / 2 - 0.4, DECK + 0.75, 0.5], w: 2.4, h: 2.0, yaw: 10, pitch: 14 },
  ipp: { at: [R.ostap.x1 - 0.55, DECK + 1.1, 1.75], w: 2.4, h: 2.0, yaw: -20, pitch: 8 },
  balalaechnik: { at: [0, UP + 1.3, 3.0], w: 3.2, h: 2.6, yaw: 30, pitch: 4 },
  mura: { at: [0, UP + 1.2, 3.0], w: 5.6, h: 3.8, yaw: 30, pitch: 10 },
}

export const steamer3d: Scene3D = {
  id: 'steamer',
  title: 'Пароход «Скрябин»',
  fov: 30,
  shadow: { center: [0, DECK, 0], size: 16 },
  cast: [TYPIST_A, TYPIST_B, CHLENKOM, CHLENKOM_2, MESTKOM, ...MESTKOMETS, IVANOV, MURA, BALALAECHNIK, SIMBIEVICH, ...ZVUK, OSTAP_DANDY, IPPOLIT_LAWN, SESTRIN, CAPTAIN],
  defaultTime: 'night',
  times,
  liveViews: true,
  build(k) {
    const S = skryabin(k, { interiors: true })
    // река и берега
    const water = river(k, -420, 420, -420, 420, { color: '#b8c2c8' })
    const banks = (['r', 'l'] as const).map((side, i) => {
      const tex = bankTex(side, i + 1)
      tex.wrapS = THREE.RepeatWrapping
      tex.repeat.set(4, 1)
      const m = new THREE.MeshBasicMaterial({ map: tex, transparent: true, fog: true, depthWrite: false, color: 0xffffff })
      const p = k.plane(1400, 16, m, 0, 6.2, side === 'r' ? 112 : -118, { ry: side === 'r' ? 180 : 0 })
      p.castShadow = false
      return { tex, p }
    })
    // низкий тёмный берег под силуэтами
    k.plane(1400, 40, k.mat('#141614', { rough: 1 }), 0, 0.3, 132, { rx: -90 })
    k.plane(1400, 40, k.mat('#141614', { rough: 1 }), 0, 0.3, -138, { rx: -90 })
    // свет палубных ламп ночью (кроме кают — у парохода свои)
    const deckLamps = [k.lamp(21.0, UP - 0.4, 0, '#ffd9a0', 5, 9, ['evening', 'night']), k.lamp(-22, UP - 0.35, 0, '#ffd9a0', 4, 9, ['evening', 'night']), k.lamp(-13.75, UP + 2.0, -3.4, '#ffd9a0', 3.5, 7, ['evening', 'night'])]
    k.cyl(0.03, 0.035, 2.12, k.mat('#2a2826', { rough: 0.5, metal: 0.5 }), -13.75, UP, -3.62, { seg: 8 })
    k.box(0.04, 0.04, 0.26, k.mat('#2a2826', { rough: 0.5, metal: 0.5 }), -13.75, UP + 2.1, -3.5, { cast: false })
    void deckLamps
    for (const [x, y, z] of [
      [21.0, DECK + 2.6, 0],
      [-22, UP - 0.25, 0],
      [-13.75, UP + 2.0, -3.4],
    ]) {
      const b = k.ball(0.1, k.glow('#ffe2b0'), x, y, z, { cast: false })
      k.timed.push((time) => (b.visible = time === 'evening' || time === 'night'))
    }
    people(k, steamer3d.views)
    shipRig(k, { ships: [S], presets: times, refDist: 30, shadowY: DECK, shadowBox: [-30, 30, -8, 8] })
    let moving = true
    k.flagHooks.push((f) => (moving = f.moving !== '0'))
    k.fx('gudok', 6, (p) => puffSteam(S, p))
    k.timed.push((time, lit) => {
      S.lights.visible = lit
      water.path.visible = false
      for (const b of banks) (b.p.material as THREE.MeshBasicMaterial).color.set(time === 'day' || time === 'morning' ? '#7a8068' : '#ffffff')
    })
    k.anim((t) => {
      const sp = moving ? 1 : 0
      water.tex.offset.x = t * 0.06 * sp
      for (const b of banks) b.tex.offset.x = (t * 0.012 * sp) % 1
      puffSmoke(S, t, moving ? 1 : 0.35)
      churn(S, t, moving ? 0.75 : 0)
      // лёгкая качка
      S.root.rotation.x = Math.sin(t * 0.7) * 0.006 * sp
      S.root.position.y = Math.sin(t * 0.9) * 0.03 * sp
    })
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(steamer3d.hotspots)) k.ball(0.05, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
  },
  views,
  hotspots: {
    belt: [R.ostap.x1 - 0.12, DECK + 1.55, 1.05],
    sofa: [(R.ostap.x0 + R.ostap.x1) / 2 - 0.1, DECK + 0.7, 0.5],
    piano: [R.hall.x0 + 0.4, DECK + 1.2, 2.35],
    chairs: [R.dir.x0 + 0.5, DECK + 1.1, 1.6],
  },
}

