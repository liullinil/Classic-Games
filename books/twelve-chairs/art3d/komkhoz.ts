// Старкомхоз — в объёме (глава XIII; коридор пригодится главе XI: «Я вас встретил в коридоре комхоза»).
// Кукольный домик в разрезе: передней стены нет, зритель смотрит из +Z в сторону −Z.
// Слева — кабинет заведующего: стол под зелёным сукном с чернильным прибором, счётами и телефоном; на столе —
// чертежи Треухова, которые Гаврилин «невнимательно пересмотрел»; план Старгорода на стене, несгораемый шкаф;
// на стене — бухарский ковёр, привезённый новым заведующим «из Самарканда».
// Справа, за перегородкой с дверью («выбежал из кабинета, ударив дверью»), — коридор: двери отделов с табличками,
// скамья для посетителей, бак с кипячёной водой и кружкой на цепочке, доска объявлений, урна-плевательница.
//
// Флаги: gav = sit | look | talk | phone | plan | corridor;  tr = enter | listen | angry | out | corridor | called.
// Эффект: slam — дверь кабинета захлопывается.
//
// Глава XI: «В тот же день концессионеры побывали в Старкомхозе, где получили все необходимые сведения. Оказалось, что
// жилотдел был расформирован в 1921 году и что обширный его архив слит с архивом Старкомхоза». В торце коридора —
// дверь «Архив Старкомхоза», над ней — прежняя надпись «Жилотдел», перечёркнутая мелом; в дверях — архивный служащий.
// Флаги (гл. XI): ostap = ask | address — расспрашивает служащего / записывает адрес архивариуса;
//                 ipp = listen — Ипполит Матвеевич (бритый, в пальто) слушает;  clerk = door — служащий в дверях архива.
// Виды (гл. XI): archive — дверь архива с героями; ostap, ipp — говорящие.

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Pose } from '../../../src/stage3d/doll'
import { wall, windowUnit, type Kit, type V3 } from '../../../src/stage3d/kit'
import { canvasTex, planks, plaster, signTex, speckle } from '../../../src/stage3d/textures'
import { inHand, trackView, turnTo } from './parts/town'
import { IPPOLIT_BALD_COAT, OSTAP } from './cast'
import { ARKHIV } from './cast/ch11'
import { GAVRILIN, TREUKHOV } from './cast/ch13'
import { INK, RED, wbox } from './parts/parade'
import { rod, soft } from './parts/shapes'

const H = 3.1
const X0 = -5.0
const XP = 0.2
const X1 = 8.4
const ZB = -3.0
const ZF = 1.2
const DOOR = { z0: -2.4, z1: -1.4 }
/** Глава XI: дверь архива в правом торце коридора. */
const ARCH = { z0: -2.25, z1: -1.35 }
const PAPER_C = '#efe6d0'

// ───────────── фактуры ─────────────

/** План Старгорода: река, кварталы, вокзал — и карандашом намеченные линии трамвая. */
function cityPlanTex(): THREE.CanvasTexture {
  return canvasTex('kh-plan', 512, 384, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#e4dcc4'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#9ab0b8'
    ctx.beginPath()
    ctx.moveTo(0, h * 0.7)
    ctx.bezierCurveTo(w * 0.3, h * 0.6, w * 0.6, h * 0.95, w, h * 0.78)
    ctx.lineTo(w, h * 0.86)
    ctx.bezierCurveTo(w * 0.6, h * 1.02, w * 0.3, h * 0.68, 0, h * 0.78)
    ctx.fill()
    ctx.fillStyle = 'rgba(80,70,56,0.5)'
    for (let i = 0; i < 70; i++) ctx.fillRect(20 + rnd() * (w - 40), 30 + rnd() * h * 0.5, 10 + rnd() * 18, 8 + rnd() * 14)
    ctx.strokeStyle = RED
    ctx.lineWidth = 3
    ctx.setLineDash([10, 6])
    for (let i = 0; i < 3; i++) {
      ctx.beginPath()
      ctx.moveTo(w * 0.5, h * 0.35)
      ctx.lineTo(w * (0.1 + i * 0.4), h * (0.1 + (i % 2) * 0.55))
      ctx.stroke()
    }
    ctx.setLineDash([])
    ctx.fillStyle = INK
    ctx.font = "700 22px 'Old Standard TT', Georgia, serif"
    ctx.fillText('ПЛАН г. СТАРГОРОДА', 140, 28)
    speckle(ctx, w, h, rnd, 1200, 0.08)
  })
}

/** Бухарский ковёр: красное поле, медальоны, кайма. */
function carpetTex(): THREE.CanvasTexture {
  return canvasTex('kh-carpet', 256, 384, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#8a2a1e'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = '#2a1a18'
    ctx.lineWidth = 14
    ctx.strokeRect(10, 10, w - 20, h - 20)
    ctx.strokeStyle = '#d8b878'
    ctx.lineWidth = 3
    ctx.strokeRect(24, 24, w - 48, h - 48)
    for (let r = 0; r < 4; r++)
      for (let c = 0; c < 2; c++) {
        const x = 70 + c * 116
        const y = 70 + r * 82
        ctx.fillStyle = '#2a1a18'
        ctx.beginPath()
        ctx.moveTo(x, y - 30)
        ctx.lineTo(x + 34, y)
        ctx.lineTo(x, y + 30)
        ctx.lineTo(x - 34, y)
        ctx.fill()
        ctx.fillStyle = '#d8b878'
        ctx.beginPath()
        ctx.arc(x, y, 9, 0, Math.PI * 2)
        ctx.fill()
      }
    speckle(ctx, w, h, rnd, 1200, 0.12)
  })
}

/** Доска объявлений: листки, приколотые кнопками. */
function noticesTex(): THREE.CanvasTexture {
  return canvasTex('kh-notices', 384, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#5a4a36'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 7; i++) {
      const x = 16 + (i % 4) * 92 + rnd() * 8
      const y = 16 + Math.floor(i / 4) * 120 + rnd() * 10
      ctx.fillStyle = ['#e8e0c8', '#dcd4bc', '#efe6d0'][i % 3]
      ctx.fillRect(x, y, 78, 100)
      ctx.fillStyle = 'rgba(28,25,21,0.6)'
      for (let l = 0; l < 7; l++) ctx.fillRect(x + 8, y + 16 + l * 11, 60 * (0.5 + rnd() * 0.5), 3)
      ctx.fillStyle = RED
      ctx.beginPath()
      ctx.arc(x + 39, y + 6, 4, 0, Math.PI * 2)
      ctx.fill()
    }
  })
}

/** Синька Треухова на столе заведующего. */
function blueprintTex(): THREE.CanvasTexture {
  return canvasTex('kh-blueprint', 512, 384, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#2c4f86'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = 'rgba(230,240,255,0.9)'
    ctx.lineWidth = 2
    ctx.strokeRect(10, 10, w - 20, h - 20)
    // фасад депо в пять пролётов
    for (let i = 0; i < 5; i++) {
      const x = 40 + i * 86
      ctx.strokeRect(x, 140, 80, 140)
      ctx.beginPath()
      ctx.moveTo(x, 140)
      ctx.lineTo(x + 40, 90)
      ctx.lineTo(x + 80, 140)
      ctx.stroke()
      ctx.strokeRect(x + 16, 200, 48, 80)
    }
    ctx.fillStyle = 'rgba(230,240,255,0.9)'
    ctx.font = "400 18px 'Old Standard TT', Georgia, serif"
    ctx.fillText('ТРАМВАЙНОЕ ДЕПО. ФАСАД. М 1:100', 40, 330)
    speckle(ctx, w, h, rnd, 800, 0.08)
  })
}

// ───────────── кабинет и коридор ─────────────

interface Rig {
  door: THREE.Group
  plans: THREE.Group
  phone: THREE.Group
}

function build(k: Kit): Rig {
  const g = k.group()
  const pm = k.tex(plaster('#b8b098', { worn: 0.6, key: 'kh-office' }), [3, 3], { rough: 1 })
  const cm = k.tex(plaster('#a8a490', { worn: 0.9, key: 'kh-corr' }), [3, 3], { rough: 1 })
  const fl = k.tex(planks('#7a6248', { dir: 'h', n: 8, worn: 0.7, key: 'kh-floor' }), [1.8, 1.8], { rough: 0.85 })
  wbox(k, X1 - X0, 0.1, ZF - ZB, fl, (X0 + X1) / 2, -0.1, (ZB + ZF) / 2, { parent: g })
  k.box(X1 - X0 + 0.4, 0.16, ZF - ZB + 0.2, k.mat('#d4ccb8', { rough: 1 }), (X0 + X1) / 2, H, (ZB + ZF) / 2, { parent: g })
  // кабинет: задняя стена с окном; коридор — две двери отделов
  wall(k, XP - X0, H, pm, X0, 0, ZB, [[0.8, 1.0, 1.3, 1.6]], { parent: g, thick: 0.2 })
  wall(k, X1 - XP, H, cm, XP, 0, ZB, [[1.6, 0, 1.0, 2.2], [4.6, 0, 1.0, 2.2], [6.9, 1.1, 1.0, 1.4]], { parent: g, thick: 0.2 })
  wbox(k, 0.2, H, ZF - ZB, pm, X0 - 0.1, 0, (ZB + ZF) / 2, { parent: g })
  wbox(k, 0.2, H, ZF - ZB, cm, X1 + 0.1, 0, (ZB + ZF) / 2, { parent: g })
  // перегородка с дверью кабинета
  wall(k, ZF - ZB, H, pm, XP, 0, ZF, [[ZF - DOOR.z1, 0, DOOR.z1 - DOOR.z0, 2.2]], { parent: g, thick: 0.14, ry: 90 })
  // панели масляной краской по низу стен коридора
  k.box(X1 - XP, 1.2, 0.02, k.mat('#5a6a5a', { rough: 0.6 }), (XP + X1) / 2, 0, ZB + 0.11, { parent: g })
  // разрез: перекрытия сверху и снизу
  const sec = k.mat('#4a4036', { rough: 1 })
  k.box(X1 - X0 + 0.6, 0.5, ZF - ZB + 0.3, sec, (X0 + X1) / 2, H + 0.16, (ZB + ZF) / 2 - 0.05, { parent: g })
  // этаж выше: такая же стена с тёмными окнами
  wbox(k, X1 - X0 + 0.6, 2.4, 0.3, cm, (X0 + X1) / 2, H + 0.66, ZB - 0.05, { parent: g })
  for (const wx of [-3.6, -0.8, 2.6, 6.2]) k.box(1.1, 1.3, 0.05, k.mat('#24221e', { rough: 0.4 }), wx, H + 1.2, ZB + 0.12, { parent: g })
  k.box(X1 - X0 + 0.6, 0.5, ZF - ZB + 0.3, sec, (X0 + X1) / 2, -0.6, (ZB + ZF) / 2 - 0.05, { parent: g })
  k.box(X1 - X0 + 0.6, 2.2, 0.3, k.mat('#5c5044', { rough: 1 }), (X0 + X1) / 2, -2.8, ZB - 0.05, { parent: g })
  for (const sx of [X0 - 0.35, X1 + 0.35]) k.box(0.5, 7.6, ZF - ZB + 0.3, sec, sx, -3.0, (ZB + ZF) / 2 - 0.05, { parent: g })
  // двери отделов с табличками
  const doorM = k.mat('#5a4430', { rough: 0.7 })
  for (const [dx, t] of [[2.1, ['ОТДЕЛ', 'БЛАГОУСТРОЙСТВА']], [5.1, ['ЖИЛИЩНЫЙ', 'ПОДОТДЕЛ']]] as const) {
    k.box(1.0, 2.2, 0.05, doorM, XP + dx, 0, ZB + 0.08, { parent: g })
    k.box(0.08, 0.03, 0.05, k.mat('#c9a24a', { metal: 0.8 }), XP + dx + 0.38, 1.0, ZB + 0.13, { parent: g })
    const plate = signTex(`kh-${t[1]}`, 2.4, 0.9, [{ text: t[0], size: 0.26, color: PAPER_C }, { text: t[1], size: 0.22, color: PAPER_C }], { bg: INK, worn: 0.3 })
    k.plane(0.6, 0.22, k.mat('#ffffff', { map: plate, rough: 0.7 }), XP + dx, 1.75, ZB + 0.115, { parent: g })
  }
  const plate = signTex('kh-zav', 3.2, 0.9, [{ text: 'ЗАВЕДУЮЩИЙ', size: 0.26, color: PAPER_C }, { text: 'СТАРКОМХОЗОМ', size: 0.24, color: PAPER_C }], { bg: INK, worn: 0.3 })
  k.plane(0.66, 0.2, k.mat('#ffffff', { map: plate, rough: 0.7 }), XP + 0.6, 2.4, ZB + 0.115, { parent: g })
  windowUnit(k, 1.0, 1.4, XP + 6.9, 1.1, ZB + 0.02, { parent: g, frame: k.mat('#e4dccb'), cols: 2, rows: 2 })
  windowUnit(k, 1.3, 1.6, X0 + 0.8, 1.0, ZB + 0.02, { parent: g, frame: k.mat('#e4dccb'), cols: 2, rows: 3 })
  // скамья, бак с кипячёной водой, доска объявлений, плевательница
  const wood = k.mat('#6a5038', { rough: 0.7 })
  k.box(2.2, 0.05, 0.4, wood, XP + 3.6, 0.45, ZB + 0.35, { parent: g })
  k.box(2.2, 0.4, 0.04, wood, XP + 3.6, 0.55, ZB + 0.15, { parent: g })
  for (const dx of [-1.0, 1.0]) k.box(0.05, 0.45, 0.36, wood, XP + 3.6 + dx, 0, ZB + 0.35, { parent: g })
  k.box(0.5, 0.8, 0.4, wood, XP + 6.2, 0, ZB + 0.3, { parent: g })
  k.cyl(0.2, 0.2, 0.55, k.mat('#8a8a84', { metal: 0.6, rough: 0.4 }), XP + 6.2, 0.8, ZB + 0.3, { parent: g, seg: 14 })
  k.cyl(0.04, 0.035, 0.08, k.mat('#c8c8c0', { metal: 0.6 }), XP + 6.42, 1.0, ZB + 0.3, { parent: g, seg: 8 })
  k.plane(1.1, 0.75, k.mat('#ffffff', { map: noticesTex(), rough: 0.9 }), XP + 0.9, 1.5, ZB + 0.115, { parent: g })
  k.cyl(0.13, 0.1, 0.32, k.mat('#6a6a64', { metal: 0.5, rough: 0.5 }), XP + 1.2, 0, ZB + 0.4, { parent: g, seg: 12 })
  // кабинет: ковёр на стене, план города, несгораемый шкаф, вешалка, стулья
  k.plane(1.3, 1.9, k.mat('#ffffff', { map: carpetTex(), rough: 1 }), X0 + 0.11, 1.55, -1.0, { parent: g, ry: 90 })
  k.box(1.5, 1.05, 0.04, k.mat('#5a4430', { rough: 0.7 }), -1.6, 1.4, ZB + 0.11, { parent: g })
  k.plane(1.4, 0.95, k.mat('#ffffff', { map: cityPlanTex(), rough: 0.9 }), -1.6, 1.925, ZB + 0.14, { parent: g })
  k.box(0.7, 1.4, 0.6, k.mat('#3a3e3a', { rough: 0.4, metal: 0.4 }), -0.3, 0, ZB + 0.45, { parent: g })
  k.ball(0.04, k.mat('#c9a24a', { metal: 0.8 }), -0.3, 0.9, ZB + 0.76, { parent: g, cast: false })
  rod(k, [X0 + 0.4, 0, 0.5], [X0 + 0.4, 1.8, 0.5], 0.03, wood, g)
  for (let i = 0; i < 4; i++) rod(k, [X0 + 0.4, 1.7, 0.5], [X0 + 0.4 + Math.cos(i * 1.57) * 0.18, 1.82, 0.5 + Math.sin(i * 1.57) * 0.18], 0.012, wood, g)
  // письменный стол заведующего
  const desk = k.group(-2.3, 0, -1.4)
  k.box(1.9, 0.06, 0.95, wood, 0, 0.74, 0, { parent: desk })
  k.box(1.92, 0.012, 0.97, k.mat('#2e5a3a', { rough: 0.95 }), 0, 0.8, 0, { parent: desk })
  for (const sx of [-0.65, 0.65]) k.box(0.55, 0.74, 0.88, k.mat('#4e3624', { rough: 0.6 }), sx, 0, 0, { parent: desk })
  // чернильный прибор, счёты, пресс-папье
  const bronze = k.mat('#9a7a3a', { metal: 0.8, rough: 0.35 })
  k.box(0.4, 0.04, 0.2, bronze, 0.55, 0.81, -0.28, { parent: desk })
  for (const sx of [0.45, 0.65]) k.box(0.08, 0.08, 0.08, k.mat('#2a2a2a', { rough: 0.2 }), sx, 0.85, -0.28, { parent: desk })
  const abacus = k.group(-0.55, 0.81, 0.1, { parent: desk, ry: 15 })
  k.box(0.36, 0.02, 0.26, wood, 0, 0, 0, { parent: abacus })
  for (let r = 0; r < 6; r++) for (let b = 0; b < 6; b++) k.ball(0.014, k.mat(b === 3 ? '#c8bea8' : '#2a2420', { rough: 0.5 }), -0.15 + b * 0.04 + (r % 2) * 0.03, 0.02, -0.1 + r * 0.04, { parent: abacus, cast: false })
  k.bake(desk)
  // телефон: аппарат на столе, трубка снимается
  const phone = k.group(0.55, 0.81, 0.2, { parent: desk })
  k.box(0.18, 0.1, 0.16, k.mat('#1e1c1a', { rough: 0.4 }), 0, 0, 0, { parent: phone })
  // чертежи на столе
  const plans = k.group(-0.05, 0.815, 0.05, { parent: desk })
  k.plane(0.86, 0.64, k.mat('#ffffff', { map: blueprintTex(), rough: 0.85, side: THREE.DoubleSide }), 0, 0, 0, { parent: plans, rx: -90, rz: -6 })
  k.cyl(0.03, 0.03, 0.66, k.mat('#2c4f86', { rough: 0.8 }), 0.48, 0.02, 0, { parent: plans, rx: 90, seg: 8 })
  // кресло заведующего и стул посетителя
  const chair = (x: number, z: number, ry: number, arm: boolean) => {
    const c = k.group(x, 0, z, { ry })
    k.box(0.48, 0.05, 0.46, wood, 0, 0.46, 0, { parent: c })
    soft(k, 0.44, 0.06, 0.42, 0.02, k.mat('#5a3a2a', { rough: 0.7 }), 0, 0.5, 0, c)
    for (const [lx, lz] of [[-0.2, -0.2], [0.2, -0.2], [-0.2, 0.2], [0.2, 0.2]] as const) k.box(0.04, 0.46, 0.04, wood, lx, 0, lz, { parent: c })
    k.box(0.48, 0.6, 0.04, wood, 0, 0.5, -0.22, { parent: c })
    if (arm) for (const s of [-1, 1]) k.box(0.05, 0.22, 0.44, wood, s * 0.24, 0.52, 0, { parent: c })
    k.bake(c)
  }
  chair(-2.3, -2.1, 0, true)
  chair(-0.95, -1.25, -100, false)
  archiveDoor(k, g, doorM)
  attic(k, X0 - 0.6, X1 + 0.6, H + 3.06, ZB - 0.2, ZF + 0.1)
  k.bake(g)
  // дверь кабинета — на петлях у задней стороны проёма
  const door = k.group(XP, 0, DOOR.z0)
  k.box(0.05, 2.18, DOOR.z1 - DOOR.z0 - 0.04, doorM, 0, 0, (DOOR.z1 - DOOR.z0) / 2, { parent: door })
  k.ball(0.03, k.mat('#c9a24a', { metal: 0.8 }), 0.05, 1.0, DOOR.z1 - DOOR.z0 - 0.12, { parent: door, cast: false })
  return { door, plans, phone }
}

/** Глава XI: дверь архива в правом торце коридора; над ней — перечёркнутая мелом прежняя надпись «Жилотдел». */
function archiveDoor(k: Kit, g: THREE.Group, doorM: THREE.Material): void {
  const x = X1 - 0.006
  const z = (ARCH.z0 + ARCH.z1) / 2
  const jamb = k.mat('#4a3626', { rough: 0.7 })
  k.box(0.04, 2.2, ARCH.z1 - ARCH.z0, doorM, x - 0.02, 0, z, { parent: g })
  for (const zz of [ARCH.z0 - 0.04, ARCH.z1 + 0.04]) k.box(0.05, 2.28, 0.08, jamb, x - 0.025, 0, zz, { parent: g })
  k.box(0.05, 0.08, ARCH.z1 - ARCH.z0 + 0.16, jamb, x - 0.025, 2.2, z, { parent: g })
  k.ball(0.03, k.mat('#c9a24a', { metal: 0.8 }), x - 0.05, 1.0, ARCH.z1 - 0.12, { parent: g, cast: false })
  const plate = signTex('kh-arch', 3.0, 0.9, [{ text: 'АРХИВ', size: 0.3, color: PAPER_C }, { text: 'СТАРКОМХОЗА', size: 0.22, color: PAPER_C }], { bg: INK, worn: 0.3 })
  k.plane(0.62, 0.2, k.mat('#ffffff', { map: plate, rough: 0.7 }), x - 0.05, 1.72, z, { parent: g, ry: -90 })
  const old = canvasTex('kh-zhilotdel', 512, 128, (ctx, w, h, rnd) => {
    ctx.clearRect(0, 0, w, h)
    ctx.font = "700 74px 'Old Standard TT', Georgia, serif"
    ctx.fillStyle = 'rgba(40,34,26,0.55)'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText('ЖИЛОТДЕЛ', w / 2, h / 2 + 4)
    // перечёркнуто мелом
    ctx.strokeStyle = 'rgba(240,236,224,0.85)'
    ctx.lineWidth = 7
    ctx.beginPath()
    ctx.moveTo(30, h * 0.72)
    ctx.lineTo(w - 26, h * 0.3)
    ctx.moveTo(40, h * 0.34)
    ctx.lineTo(w - 40, h * 0.68)
    ctx.stroke()
    void rnd
  })
  k.plane(1.1, 0.27, k.mat('#ffffff', { map: old, rough: 1, transparent: true }), x - 0.004, 2.6, z, { parent: g, ry: -90 })
}

/** Чердак в разрезе: треугольник под двускатной крышей над верхним этажом. */
function attic(k: Kit, x0: number, x1: number, y: number, z0: number, z1: number): void {
  const g = k.group()
  const w = x1 - x0
  const rise = Math.min(3.2, w * 0.24)
  k.extrude([[x0, 0], [x1, 0], [(x0 + x1) / 2, rise]], z1 - z0, k.mat('#3e362e', { rough: 1 }), 0, y, z1, { parent: g })
  // скаты кровли — светлее, с напуском
  const len = Math.hypot(w / 2, rise) + 0.4
  const ang = (Math.atan2(rise, w / 2) * 180) / Math.PI
  for (const s of [-1, 1]) {
    const r = k.box(len, 0.16, z1 - z0 + 0.3, k.mat('#5a564e', { rough: 0.8 }), 0, 0, 0, { parent: g })
    r.geometry.translate((s * len) / 2, 0, 0)
    r.position.set(s < 0 ? x1 + 0.2 : x0 - 0.2, y - 0.1, (z0 + z1) / 2)
    r.rotation.z = (s * ang * Math.PI) / 180
  }
  // печные трубы
  for (const cx of [x0 + w * 0.3, x0 + w * 0.72]) k.box(0.5, rise * 0.9, 0.5, k.mat('#6a5446', { rough: 1 }), cx, y + rise * 0.45, (z0 + z1) / 2)
  k.bake(g)
}

// ───────────── люди ─────────────

const STAND: Pose = { legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], sit: false, lean: 0, twist: 0, bow: 0 }

function people(k: Kit, R: Rig, def: Scene3D): void {
  const gav = doll(k, GAVRILIN, -2.3, -2.1, STAND)
  const tr = doll(k, TREUKHOV, -2.0, -0.55, STAND)
  k.talker('gavrilin', gav)
  k.talker('treukhov', tr)
  gav.root.visible = tr.root.visible = false
  // рулон чертежей под мышкой у Треухова
  const roll = k.group(0, -0.05, 0.03, { parent: tr.armL.c, rz: 80 })
  k.cyl(0.04, 0.04, 0.7, k.mat('#2c4f86', { rough: 0.8 }), 0, -0.35, 0, { parent: roll, seg: 8, cast: false })
  // телефонная трубка в руке у Гаврилина
  const receiver = k.group(0, -0.05, 0.04, { parent: gav.armR.c })
  k.box(0.04, 0.2, 0.05, k.mat('#1e1c1a', { rough: 0.4 }), 0, -0.05, 0, { parent: receiver, cast: false })
  let gs = ''
  let ts = ''
  let doorTo = 0
  const GV: Record<string, View3D> = {
    sit: { at: [-2.3, 1.15, -1.9], w: 2.8, h: 1.8, pitch: 6 },
    look: { at: [-2.3, 1.05, -1.7], w: 2.6, h: 1.7, pitch: 10 },
    talk: { at: [-2.3, 1.15, -1.9], w: 2.6, h: 1.7, pitch: 6 },
    phone: { at: [-2.3, 1.15, -1.9], w: 2.6, h: 1.7, pitch: 6 },
    plan: { at: [-2.0, 1.25, -1.6], w: 2.8, h: 1.8, pitch: 4 },
    corridor: { at: [3.0, 1.2, -1.3], w: 3.4, h: 2.1, pitch: 4 },
    '': { at: [-2.3, 1.15, -1.9], w: 2.8, h: 1.8, pitch: 6 },
  }
  const TV: Record<string, View3D> = {
    enter: { at: [-0.8, 1.2, -1.6], w: 3.2, h: 2.0, pitch: 4 },
    listen: { at: [-1.1, 1.0, -1.2], w: 2.4, h: 1.6, yaw: -10, pitch: 6 },
    angry: { at: [-1.1, 1.25, -1.0], w: 2.6, h: 1.7, pitch: 4 },
    out: { at: [0.2, 1.3, -1.4], w: 4, h: 2.4, pitch: 4 },
    corridor: { at: [3.6, 1.2, -1.2], w: 3.4, h: 2.1, pitch: 4 },
    called: { at: [-1.1, 1.25, -1.0], w: 2.8, h: 1.8, pitch: 4 },
    '': { at: [-1.1, 1.2, -1.0], w: 2.8, h: 1.8, pitch: 4 },
  }
  const setView = (name: string, v: View3D) => {
    const dv = def.views[name]
    dv.at = [...v.at] as V3
    dv.w = v.w
    dv.h = v.h
    dv.yaw = v.yaw ?? 0
    dv.pitch = v.pitch ?? 4
  }
  k.flagHooks.push((f) => {
    const g = f.gav ?? ''
    const t = f.tr ?? ''
    setView('gavrilin', GV[g] ?? GV[''])
    setView('treukhov', TV[t] ?? TV[''])
    gav.root.visible = g !== ''
    tr.root.visible = t !== ''
    roll.visible = t === 'enter' || t === 'out'
    receiver.visible = g === 'phone'
    R.plans.visible = t === 'listen' || t === 'angry' || g === 'look' || g === 'talk' || t === 'out'
    if (g !== gs) {
      gs = g
      switch (g) {
        case 'sit':
          gav.place(-2.3, -2.1, 0).set({ sit: true, seat: 0.5, armL: [40, -10, 60, -20], armR: [40, -10, 60, -20], head: [0, 6, 0] })
          break
        case 'look':
          gav.place(-2.3, -2.1, 0).set({ sit: true, seat: 0.5, bow: 18, armL: [50, -10, 50, -20], armR: [50, -10, 50, -20], head: [0, 24, 0] })
          break
        case 'talk':
          gav.place(-2.3, -2.1, 0).set({ sit: true, seat: 0.5, bow: 2, armL: ARMS.lap, armR: [70, 10, 50, 0], head: [0, -2, 0] })
          break
        case 'phone':
          gav.place(-2.3, -2.1, 0).set({ sit: true, seat: 0.5, armL: [40, -10, 60, -20], armR: [40, -26, 146, -40], head: [14, 4, 6] })
          break
        case 'plan':
          gav.place(-1.8, -2.0, 20).set({ ...STAND, armL: [40, 20, 40, 0], armR: [70, -6, 30, 0], head: [0, 0, 0] })
          break
        case 'corridor':
          gav.place(2.6, -1.4, 80).set({ ...STAND, armL: ARMS.back, armR: [60, 10, 40, 0], head: [-14, 0, 0] })
          break
      }
    }
    if (t !== ts) {
      ts = t
      doorTo = t === 'enter' || t === 'out' ? 1.4 : 0
      switch (t) {
        case 'enter':
          tr.place(XP - 0.6, -1.9, -100).set({ ...STAND, armL: [30, 8, 60, -10], armR: ARMS.down })
          void tr.walkTo(-1.0, -1.0, 0.5)
          break
        case 'listen':
          tr.place(-0.95, -1.25, -100).set({ sit: true, seat: 0.5, armL: ARMS.lap, armR: [50, -8, 50, -20], head: [0, 8, 0] })
          break
        case 'angry':
          tr.place(-1.0, -1.0, -110).set({ ...STAND, armR: [80, 10, 30, 0], armL: [40, 10, 40, 0], head: [0, -6, 0] })
          break
        case 'out':
          // «выбежал из кабинета, ударив дверью»
          tr.place(-1.0, -1.0, 60).set({ ...STAND, bow: 10, armL: [30, 8, 60, -10], armR: [40, 0, 30, 0] })
          void tr.walkTo(XP - 0.4, -1.85, 1.8).then(() => tr.walkTo(XP + 1.6, -1.6, 1.6))
          break
        case 'corridor':
          tr.place(4.4, -1.2, -80).set({ ...STAND, armL: ARMS.down, armR: ARMS.down, head: [0, 6, 0] })
          break
        case 'called':
          tr.place(-1.0, -1.0, -110).set({ ...STAND, armL: ARMS.front, armR: ARMS.front, head: [0, 4, 0] })
          break
      }
    }
  })
  let doorA = 0
  let slamAt = -10
  let clock = 0
  k.fx('slam', 1.2, (p) => {
    if (p < 0.05) slamAt = clock + 0.6
  })
  k.anim((t, dt) => {
    clock = t
    // дверь: открыта, пока Треухов входит/выбегает; захлопывается от удара
    const target = t > slamAt && t < slamAt + 3 ? 0 : doorTo
    doorA += (target - doorA) * Math.min(1, dt * (target < doorA ? 14 : 3))
    R.door.rotation.y = doorA
    if (gs === 'talk' || gs === 'plan') {
      gav.v.armR0 = 70 + Math.sin(t * 2.2) * 20
      if (Math.sin(t * 2.6) > -0.2) gav.say(0.4)
    } else if (gs === 'corridor') {
      // насмешливо: голова набок, плечи трясутся
      gav.v.headZ = Math.sin(t * 6) * 4
      gav.v.bow = -4 + Math.abs(Math.sin(t * 6)) * 3
    } else if (gs === 'look') {
      gav.v.headY = Math.sin(t * 0.4) * 20
    }
    if (ts === 'angry') {
      tr.v.armR0 = 80 + Math.sin(t * 4) * 25
      if (Math.sin(t * 3) > 0) tr.say(0.4)
    }
  })
}

/** Глава XI: концессионеры у архива. */
function concessioners(k: Kit, def: Scene3D): void {
  const ostap = doll(k, OSTAP, 6.6, -1.3, STAND)
  const ipp = doll(k, IPPOLIT_BALD_COAT, 5.75, -0.85, STAND)
  const clerk = doll(k, ARKHIV, X1 - 0.35, (ARCH.z0 + ARCH.z1) / 2, STAND)
  for (const d of [ostap, ipp, clerk]) d.root.visible = false
  k.talker('ostap', ostap)
  k.talker('ipp', ipp)
  trackView(k, def.views.ostap, () => (ostap.root.visible ? ostap : null), { yawMax: 40 })
  trackView(k, def.views.ipp, () => (ipp.root.visible ? ipp : null), { yawMax: 40, w: 1.45, h: 1.1 })
  // записная книжка в руке Остапа
  const note = inHand(k, ostap, 'L', 0, -0.06, 0.05, [20, 0, 0])
  k.box(0.08, 0.11, 0.012, k.mat('#5a3a2a', { rough: 0.7 }), 0, 0, 0, { parent: note, cast: false })
  const pencil = inHand(k, ostap, 'R', 0, -0.06, 0.04, [0, 0, 60])
  k.cyl(0.004, 0.004, 0.12, k.mat('#c8a040', { rough: 0.6 }), 0, -0.06, 0, { parent: pencil, cast: false })
  let os = ''
  k.flagHooks.push((f) => {
    const o = f.ostap === 'ask' || f.ostap === 'address' ? f.ostap : ''
    ostap.root.visible = o !== ''
    note.visible = pencil.visible = o === 'address'
    if (o !== os) {
      os = o
      if (o === 'ask') ostap.place(6.65, -1.3, turnTo(6.65, -1.3, X1 - 0.35, -1.8)).set({ ...STAND, armR: [50, -10, 60, -20], armL: ARMS.back, head: [0, 0, 0] })
      if (o === 'address') ostap.place(6.65, -1.25, turnTo(6.65, -1.25, X1, -1.8) - 30).set({ ...STAND, armL: [60, -20, 80, -30], armR: [60, -24, 90, -40], head: [0, 24, 0] })
    }
    ipp.root.visible = f.ipp === 'listen'
    if (f.ipp === 'listen') ipp.place(5.8, -0.85, turnTo(5.8, -0.85, X1 - 0.35, -1.8)).set({ ...STAND, armL: ARMS.front, armR: ARMS.front, head: [0, 6, 0] })
    clerk.root.visible = f.clerk === 'door'
    if (f.clerk === 'door') clerk.place(X1 - 0.35, (ARCH.z0 + ARCH.z1) / 2 + 0.05, -95).set({ ...STAND, bow: 6, armR: [40, -10, 60, -20], armL: ARMS.down, head: [0, 4, 0] })
  })
  k.anim((t) => {
    if (os === 'address') ostap.v.armR2 = 90 + Math.sin(t * 9) * 8
    if (clerk.root.visible) clerk.v.armR0 = 40 + Math.max(0, Math.sin(t * 2)) * 30
  })
}

const times: Record<string, TimePreset> = {
  day: {
    sky: ['#9fb0bc', '#cfd3cc', '#ece4cc'],
    sun: { dir: [0.35, 0.62, 0.7], color: '#fff0d4', power: 2.4 },
    hemi: { sky: '#dcdccf', ground: '#6a5644', power: 1.0 },
    fog: { color: '#d6cfbd', density: 0.004 },
    exposure: 1.3,
    sat: 0.46,
    vignette: 0.45,
  },
}

const def: Scene3D = {
  id: 'komkhoz',
  title: 'Старкомхоз',
  fov: 30,
  shadow: { center: [1.6, 1.4, -0.9], size: 7.6 },
  cast: [GAVRILIN, TREUKHOV, OSTAP, IPPOLIT_BALD_COAT, ARKHIV],
  defaultTime: 'day',
  times,
  build(k) {
    const R = build(k)
    people(k, R, def)
    concessioners(k, def)
    // свет из окон и лампочка в коридоре
    k.lamp(-1.5, 2.2, 0.6, '#fff0dc', 5, 8)
    k.lamp(4.6, 2.6, -1.0, '#ffe8c8', 4, 7)
    k.ball(0.05, k.glow('#fff0c8'), 4.6, H - 0.3, -1.0, { cast: false })
    k.plane(1.2, 1.5, new THREE.MeshBasicMaterial({ color: 0xdfe4e0 }), X0 + 1.45, 1.8, ZB - 0.3, {})
    k.plane(1.0, 1.3, new THREE.MeshBasicMaterial({ color: 0xdfe4e0 }), XP + 7.4, 1.8, ZB - 0.3, {})
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(def.hotspots)) k.ball(0.02, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
  },
  views: {
    wide: { at: [1.7, 1.4, -0.9], w: 13.8, h: 4.0, pitch: 4 },
    gavrilin: { at: [-2.3, 1.15, -1.9], w: 2.8, h: 1.8, pitch: 6 },
    treukhov: { at: [-2.0, 1.2, -0.8], w: 2.8, h: 1.8, pitch: 4 },
    plans: { at: [-2.35, 0.84, -1.35], w: 1.2, h: 0.85, pitch: 62 },
    door: { at: [0.4, 1.3, -1.6], w: 3.6, h: 2.4, pitch: 4 },
    corridor: { at: [4.0, 1.4, -1.2], w: 7.4, h: 3.2, pitch: 4 },
    // глава XI
    archive: { at: [7.2, 1.45, -1.5], w: 3.4, h: 2.6, yaw: -38, pitch: 4 },
    ostap: { at: [6.6, 1.6, -1.3], w: 1.35, h: 1.0 },
    ipp: { at: [5.8, 1.7, -0.85], w: 1.45, h: 1.1 },
  },
  hotspots: {
    plans: [-2.35, 0.84, -1.35],
  },
}

export const komkhoz3d: Scene3D = def
void RED
