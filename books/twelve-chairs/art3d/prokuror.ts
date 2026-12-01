// Губпрокуратура и улица к ней — в объёме (глава XXVII «Замечательная допровская корзинка»).
// «Между тем гражданин Кислярский, медленно прогуливаясь, приближался к губпрокуратуре. По дороге он встретил
// Рубенса и долго с ним говорил»; «— Иду в баню. — Ну, желаю вам легкого пара»; «Потом Кислярский зашел
// в кондитерскую ССПО, бывшую «Бонбон де Варсови», выкушал стакан кофе и съел слоеный пирожок»; «Председатель
// биржевого комитета вступил в приемную губпрокуратуры. Там было пусто. Кислярский подошел к двери, на которой было
// написано: «Губернский прокурор», и вежливо постучал»; «Письменный стол, за которым сидел прокурор, окружали члены
// могучей организации «Меча и орала»»; «Через двадцать минут привезли Чарушникова».
//
// Три участка далеко друг от друга по X; зритель смотрит из +Z в −Z; тени идут за видом (shadowFollow).
//  C. Губпрокуратура в разрезе (x ≈ 0): слева — приемная (пустые скамьи вдоль стен, вешалка, стол секретаря, плакат,
//     часы, дверь с улицы); в перегородке — дверь с табличкой «ГУБЕРНСКИЙ ПРОКУРОР»; справа — кабинет: большой
//     письменный стол под зелёным сукном (чернильный прибор, телефон, папки), за ним — прокурор в кресле; карта
//     губернии на стене, шкаф с томами законов, несгораемый шкаф, окно; перед столом — члены «Меча и орала».
//  B. Кондитерская ССПО (x ≈ 22), в разрезе: мраморные столики, венские стулья, прилавок со стеклянной витриной
//     (пирожные, слоёные пирожки), кофейный бак с краном, продавщица; Кислярский за столиком — стакан кофе в
//     подстаканнике, слоёный пирожок на тарелке, корзинка у ног.
//  A. Улица (x ≈ 40…70): дом с кондитерской — новая вывеска «КОНДИТЕРСКАЯ ССПО», а над ней сквозь побелку
//     проступают старые золочёные буквы «BONBONS DE VARSOVIE»; дальше — двухэтажная губпрокуратура с вывеской
//     и красным флагом; тротуар, мостовая, фонарный столб.
//
// Время: day (по умолчанию).
// Флаги:
//   ks  = walk | talk | bath | shop (A) · coffee | up (B) · enter | door | knock (приемная) · stun | basket | speak |
//         wait (кабинет) — Кислярский в картузе, с допровской корзинкой
//   rub = walk | talk | sus («подозрительно осведомился») | wish (приподнял котелок) | go — Рубенс
//   un  = confess (жесты и «плаксивые голоса») | point (Дядьев указывает на Кислярского) | addr1 | addr2 | addr3
//         («Красноармейская!» — «Номер три!» — «Во двор и налево») | wait — Дядьев, Полесов, Никеша, Владя
//   pro = sit — прокурор за столом;  belly = fall — «животик сразу же опал и сморщился, как финик»
//   ch  = in (агенты вводят) | deny | inform — Чарушников;  ag = bring | stand — двое агентов
// Эффекты: knock — стук в дверь.
// Виды: A — ulitsa, vstrecha, bonbon, vyveska; B — kofe; C — wide, priemnaya, tablichka, dver, kabinet, finik, stol,
//   korzinka. Говорящие: kisl, rubens, prokuror, dyadyev, nikvla, polesov, charush (виды — за куклами).
// Предметы: vyveska, tablichka.
// (Разработка: ?hotdbg — красные бусины на местах меток.)

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Arm } from '../../../src/stage3d/doll'
import { type Flags, type Kit, type V3 } from '../../../src/stage3d/kit'
import { canvasTex, planks, plaster, speckle, stains } from '../../../src/stage3d/textures'
import { DYADYEV, NIKESHA, POLESOV, VLADYA } from './cast'
import { AGENT } from './cast/ch05'
import { CHARUSH_OUT, PRIEMSHCHITSA } from './cast/ch19'
import { AGENT_B, KISL_OUT, PROKUROR, RUBENS } from './cast/ch27'
import { Actor, aimHead, Stage, type Act } from './parts/acts'
import { hole, picture, rep, room, sash, tm, wallX, wallZ } from './parts/cutaway'
import { korzinka } from './parts/korzinka'
import { armChairTpl, benchTpl, bentChairTpl, coatRackTpl, deskTpl, inkstandTpl, officeMats, phoneTpl, safeTpl, shelfTpl, stackTpl, stamp, urnTpl } from './parts/office'
import { rod } from './parts/shapes'
import { board, cameraRig, cobbleTex, SERIF, slabTex, stoneHouse } from './parts/town'

const INK = '#1c1915'
const RED = '#c8321f'

// ───────────── C. губпрокуратура ─────────────

const H = 3.4
const T = 0.4
const TI = 0.14
const X0 = -6.2
const XP = -1.1
const X1 = 6.2
const ZB = -3.6
const ZF = 1.3
/** Дверь «Губернский прокурор» в перегородке; дверь с улицы — в левой стене. */
const PDOOR = { z0: -1.9, z1: -0.95, h: 2.3 }
const SDOOR = { z0: -1.3, z1: -0.3 }
const WINS_C = [
  { x: -3.6, w: 1.1 },
  { x: 2.6, w: 1.2 },
]
const WIN_Y = 1.0
const WIN_H = 1.8
/** Письменный стол прокурора и кресло за ним. */
const DESK = { x: 2.6, z: -2.0 }

// ───────────── B. кондитерская ─────────────

const BX = -24
const B = { x0: BX - 4.4, x1: BX + 4.4, zb: -3.4, zf: 1.2, h: 3.2 }
const CAFE_T = { x: BX + 0.4, z: -0.9 }

// ───────────── A. улица ─────────────

const AX = 46
const FZ = -3.6
const CURB_Z = -1.4
const WALK_H = 0.12
const CONF = { x0: AX - 12, w: 10.5 }
const PROK = { x0: AX - 12 + 10.5 + 0.3, w: 14 }

function point(k: Kit, p: V3, color: string, power: number, dist: number, decay = 1.4): THREE.PointLight {
  const l = new THREE.PointLight(new THREE.Color(color), power, dist, decay)
  l.position.set(...p)
  k.root.add(l)
  return l
}

function fit(ctx: CanvasRenderingContext2D, text: string, cx: number, cy: number, size: number, maxW: number, o: { color?: string; font?: string; weight?: number; italic?: boolean } = {}): void {
  ctx.save()
  ctx.font = `${o.italic ? 'italic ' : ''}${o.weight ?? 700} ${size}px ${o.font ?? SERIF}`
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

/** Табличка на двери: «ГУБЕРНСКИЙ ПРОКУРОР». */
function doorPlateTex(): THREE.CanvasTexture {
  return canvasTex('prok-plate', 512, 192, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#ece4cc'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = INK
    ctx.lineWidth = 6
    ctx.strokeRect(10, 10, w - 20, h - 20)
    fit(ctx, 'ГУБЕРНСКИЙ', w / 2, h * 0.36, 58, w - 60)
    fit(ctx, 'ПРОКУРОР', w / 2, h * 0.68, 64, w - 60)
    stains(ctx, w, h, rnd, 4, 0.12, 0.3)
  })
}

/** Карта губернии на стене кабинета. */
function mapTex(): THREE.CanvasTexture {
  return canvasTex('prok-map', 384, 288, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#e4dcc0'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = 'rgba(60,50,40,0.7)'
    ctx.lineWidth = 3
    ctx.beginPath()
    for (let i = 0; i <= 24; i++) {
      const a = (i / 24) * Math.PI * 2
      const r = 110 + Math.sin(i * 1.7) * 18 + rnd() * 10
      const x = w / 2 + Math.cos(a) * r * 1.3
      const y = h / 2 + 10 + Math.sin(a) * r * 0.8
      if (i === 0) ctx.moveTo(x, y)
      else ctx.lineTo(x, y)
    }
    ctx.closePath()
    ctx.stroke()
    ctx.fillStyle = 'rgba(160,140,100,0.25)'
    ctx.fill()
    ctx.strokeStyle = 'rgba(60,90,140,0.6)'
    ctx.lineWidth = 4
    ctx.beginPath()
    ctx.moveTo(20, 60)
    ctx.bezierCurveTo(120, 120, 220, 90, w - 20, 220)
    ctx.stroke()
    for (let i = 0; i < 9; i++) {
      ctx.fillStyle = RED
      ctx.beginPath()
      ctx.arc(80 + rnd() * 220, 80 + rnd() * 140, 4, 0, Math.PI * 2)
      ctx.fill()
    }
    fit(ctx, 'СТАРГОРОДСКАЯ ГУБЕРНИЯ', w / 2, 24, 26, w - 40)
    stains(ctx, w, h, rnd, 5, 0.15, 0.3)
  })
}

/** Плакат в приемной. */
function posterTex(): THREE.CanvasTexture {
  return canvasTex('prok-poster', 256, 340, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#e8dcc0'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = RED
    ctx.fillRect(0, 0, w, 70)
    fit(ctx, 'ГРАЖДАНЕ!', w / 2, 36, 40, w - 30, { color: '#f2e8d0' })
    fit(ctx, 'ПРИЕМ ЗАЯВЛЕНИЙ', w / 2, 120, 26, w - 30)
    fit(ctx, 'ЕЖЕДНЕВНО', w / 2, 160, 26, w - 30)
    fit(ctx, 'С 10 ДО 3 ЧАС.', w / 2, 200, 26, w - 30)
    fit(ctx, 'КУРИТЬ', w / 2, 270, 30, w - 30, { color: RED })
    fit(ctx, 'ВОСПРЕЩАЕТСЯ', w / 2, 305, 30, w - 30, { color: RED })
    stains(ctx, w, h, rnd, 6, 0.15, 0.3)
  })
}

/** Вывеска кондитерской и проступающие сквозь побелку старые золочёные буквы. */
function confSignTex(): THREE.CanvasTexture {
  return canvasTex('prok-conf-sign', 1024, 384, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#d8cfb8'
    ctx.fillRect(0, 0, w, h)
    // старая надпись — золото под побелкой
    ctx.globalAlpha = 0.42
    fit(ctx, 'BONBONS DE VARSOVIE', w / 2, h * 0.22, 74, w - 80, { color: '#b8902a', italic: true })
    ctx.globalAlpha = 1
    stains(ctx, w, h * 0.42, rnd, 10, 0.18, 0.4)
    // новая вывеска — доска
    ctx.fillStyle = '#2a2420'
    ctx.fillRect(30, h * 0.46, w - 60, h * 0.5)
    ctx.strokeStyle = '#c9a24a'
    ctx.lineWidth = 6
    ctx.strokeRect(40, h * 0.46 + 10, w - 80, h * 0.5 - 20)
    fit(ctx, 'КОНДИТЕРСКАЯ', w / 2, h * 0.6, 70, w - 120, { color: '#ece2c8' })
    fit(ctx, 'С. С. П. О.', w / 2, h * 0.83, 56, w - 120, { color: '#d8a83a' })
  })
}

/** Вывеска губпрокуратуры. */
function prokSignTex(): THREE.CanvasTexture {
  return canvasTex('prok-sign', 1024, 160, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#1e2430'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = '#d8d0b8'
    ctx.lineWidth = 6
    ctx.strokeRect(10, 10, w - 20, h - 20)
    fit(ctx, 'СТАРГОРОДСКАЯ ГУБЕРНСКАЯ ПРОКУРАТУРА', w / 2, h / 2 + 3, 64, w - 80, { color: '#efe8d4' })
    stains(ctx, w, h, rnd, 4, 0.12, 0.3)
  })
}

/** Вид из окна кабинета — двор, крыши. */
function outTex(): THREE.CanvasTexture {
  return canvasTex('prok-out', 256, 256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h)
    g.addColorStop(0, '#a8c0d0')
    g.addColorStop(1, '#e8e4d0')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#8a7e6c'
    ctx.fillRect(0, h * 0.55, w, h)
    ctx.fillStyle = '#6a5e4e'
    ctx.beginPath()
    ctx.moveTo(0, h * 0.55)
    ctx.lineTo(w * 0.3, h * 0.4)
    ctx.lineTo(w * 0.6, h * 0.55)
    ctx.fill()
  })
}

// ───────────── C. губпрокуратура ─────────────

interface Office {
  doorLeaf: THREE.Group
}

function office(k: Kit): Office {
  const g = k.group()
  const M = officeMats(k)
  const plasterM = tm(k, rep(plaster('#cfc6ae', { worn: 0.6, key: 'prok-wall' }), 1 / 2.4), { rough: 0.95 })
  const plasterK = tm(k, rep(plaster('#c4c8b4', { worn: 0.5, key: 'prok-wallk' }), 1 / 2.4), { rough: 0.95 })
  const floor = tm(k, rep(planks('#6a4a30', { dir: 'h', n: 9, worn: 0.7, key: 'prok-floor' }), 1 / 2.4), { rough: 0.75 })
  const core = k.mat('#a89c84', { rough: 1 })
  const sec = k.mat('#2e2620', { rough: 1 })
  const dado = { h: 1.2, m: k.mat('#5a6a5a', { rough: 0.7 }) }
  const backA = [hole(WINS_C[0].x - WINS_C[0].w / 2, WIN_Y, WINS_C[0].w, WIN_H)]
  const backB = [hole(WINS_C[1].x - WINS_C[1].w / 2, WIN_Y, WINS_C[1].w, WIN_H)]
  const pHoles = [hole(PDOOR.z0, 0, PDOOR.z1 - PDOOR.z0, PDOOR.h)]
  const sHoles = [hole(SDOOR.z0, 0, SDOOR.z1 - SDOOR.z0, 2.3)]
  room(k, { x0: X0, x1: XP - TI / 2, y0: 0, y1: H, zb: ZB, zf: ZF, wall: plasterM, floor, ceil: k.mat('#e4dcc8', { rough: 1 }), back: backA, left: sHoles, right: pHoles, dado, base: M.woodD }, g)
  room(k, { x0: XP + TI / 2, x1: X1, y0: 0, y1: H, zb: ZB, zf: ZF, wall: plasterK, floor, ceil: k.mat('#e4dcc8', { rough: 1 }), back: backB, left: pHoles, base: M.woodD, trim: k.mat('#e8e0cc', { rough: 0.9 }) }, g)
  wallX(k, X0 - T, X1 + T, ZB, T, 0, H + 0.3, core, [...backA, ...backB], g)
  wallZ(k, X0 - T, T, ZB - T, ZF, 0, H + 0.3, core, sHoles, g)
  wallZ(k, X1, T, ZB - T, ZF, 0, H + 0.3, core, [], g)
  wallZ(k, XP - TI / 2, TI, ZB, ZF, 0, H, core, pHoles, g)
  // перекрытие, второй этаж (камень) и подвал — для узкого экрана
  const up = tm(k, rep(plaster('#a89e88', { worn: 0.9, key: 'prok-up' }), 1 / 3), { rough: 1 })
  k.box(X1 - X0 + 2 * T, 0.34, ZF - ZB + T, sec, 0, H + 0.004, (ZB + ZF) / 2 - T / 2, { parent: g })
  // второй этаж — канцелярия (без людей: видна на общем плане, над приемной и кабинетом), над ней — чердак
  {
    const Y2 = H + 0.34
    const H2 = 3.0
    const holes2 = [-4.2, -1.4, 1.4, 4.2].map((x) => hole(x - 0.5, Y2 + 0.9, 1.0, 1.6))
    room(k, { x0: X0, x1: X1, y0: Y2, y1: Y2 + H2, zb: ZB, zf: ZF, wall: plasterM, floor, ceil: k.mat('#ddd6c2', { rough: 1 }), back: holes2, dado, base: M.woodD }, g)
    wallX(k, X0 - T, X1 + T, ZB, T, Y2, Y2 + H2 + 0.3, core, holes2, g)
    wallZ(k, X0 - T, T, ZB - T, ZF, Y2, Y2 + H2 + 0.3, core, [], g)
    wallZ(k, X1, T, ZB - T, ZF, Y2, Y2 + H2 + 0.3, core, [], g)
    const fr = k.mat('#e8e0cc', { rough: 0.7 })
    const out2 = k.mat('#ffffff', { map: outTex(), rough: 1 })
    for (const x of [-4.2, -1.4, 1.4, 4.2]) {
      sash(k, x, Y2 + 0.9, 1.0, 1.6, ZB, T, fr, k.mat('#c8d8dc', { rough: 0.06, metal: 0.2, transparent: true, opacity: 0.25 }), g, { cols: 2, rows: 2 })
      k.plane(1.9, 2.4, out2, x, Y2 + 1.7, ZB - T - 0.5, { parent: g })
    }
    stamp(k, 'prok-desk2', deskTpl(M, 1.2, 0.66), [-4.0, -0.9, 2.4].map((x) => ({ x, z: -2.5, y: Y2, turn: 0 })), g)
    stamp(k, 'prok-chair2', bentChairTpl(M), [-4.0, -0.9, 2.4].map((x) => ({ x, z: -3.05, y: Y2, turn: 0 })), g)
    stamp(k, 'prok-shelf2', shelfTpl(M, 1.4, 2.3, 0.42, 5), [{ x: 5.3, z: -1.2, y: Y2, turn: -90 }], g)
    stamp(k, 'prok-stack2', stackTpl(M, 0.3, 0.22, 7), [-4.2, -1.1, 2.2].map((x) => ({ x, z: -2.45, y: Y2 + 0.77, turn: 6 })), g)
    k.box(X1 - X0 + 2 * T, 0.3, ZF - ZB + T, sec, 0, Y2 + H2 + 0.004, (ZB + ZF) / 2 - T / 2, { parent: g })
    k.box(X1 - X0 + 2 * T, 3.0, ZF - ZB + T, k.mat('#3a322a', { rough: 1 }), 0, Y2 + H2 + 0.3, (ZB + ZF) / 2 - T / 2, { parent: g })
    for (const [a, b] of [
      [X0 - T, X0],
      [X1, X1 + T],
    ] as const)
      k.box(b - a + 0.01, H2 + 0.3, 0.02, sec, (a + b) / 2, Y2, ZF + 0.012, { parent: g, cast: false })
    void up
  }
  k.box(X1 - X0 + 2 * T, 3.6, ZF - ZB + T, tm(k, rep(plaster('#6e665a', { worn: 1, key: 'prok-cellar' }), 1 / 3), { rough: 1 }), 0, -3.604, (ZB + ZF) / 2 - T / 2, { parent: g })
  for (const [a, b] of [
    [X0 - T, X0],
    [X1, X1 + T],
    [XP - TI / 2, XP + TI / 2],
  ] as const)
    k.box(b - a + 0.01, H + 0.34, 0.02, sec, (a + b) / 2, 0, ZF + 0.012, { parent: g, cast: false })
  k.box(X1 - X0 + 2 * T, 0.34, 0.02, sec, 0, H, ZF + 0.012, { parent: g, cast: false })
  // окна и двор за ними
  const frame = k.mat('#e8e0cc', { rough: 0.7 })
  const glass = k.mat('#c8d8dc', { rough: 0.06, metal: 0.2, transparent: true, opacity: 0.25 })
  const out = k.mat('#ffffff', { map: outTex(), rough: 1 })
  for (const w of WINS_C) {
    sash(k, w.x, WIN_Y, w.w, WIN_H, ZB, T, frame, glass, g, { cols: 2, rows: 3 })
    k.plane(w.w + 0.9, WIN_H + 0.8, out, w.x, WIN_Y + WIN_H / 2, ZB - T - 0.5, { parent: g })
  }
  // за дверью с улицы — светлый тамбур
  k.plane(1.4, 2.6, k.glow('#e8e2d0'), X0 - T - 0.3, 1.2, (SDOOR.z0 + SDOOR.z1) / 2, { parent: g, ry: 90 })

  // ── приемная: скамьи вдоль стен, вешалка, стол секретаря, плакат, часы ──
  stamp(k, 'prok-bench', benchTpl(M, 2.0), [
    { x: -4.0, z: ZB + 0.35, turn: 0 },
    { x: X0 + 0.35, z: 0.3, turn: 90 },
  ], g)
  stamp(k, 'prok-rack', coatRackTpl(M), [{ x: X0 + 0.4, z: -2.6 }], g)
  stamp(k, 'prok-sdesk', deskTpl(M, 1.1, 0.62), [{ x: -2.2, z: -2.6, turn: 0 }], g)
  stamp(k, 'prok-schair', bentChairTpl(M), [{ x: -2.2, z: -3.15, turn: 0 }], g)
  stamp(k, 'prok-sstack', stackTpl(M, 0.3, 0.22, 6), [{ x: -2.45, z: -2.55, y: 0.77, turn: 6 }], g)
  stamp(k, 'prok-urn', urnTpl(M), [{ x: XP - 0.45, z: -0.2 }], g)
  board(k, posterTex(), 0.6, 0.8, -5.0, 1.8, ZB + 0.06, { parent: g, frame: '#3a2a1e' })
  const clk = k.group(-2.2, 2.75, ZB + 0.08, { parent: g })
  k.cyl(0.24, 0.24, 0.06, M.woodD, 0, 0, 0, { parent: clk, rx: 90, seg: 22 })
  k.cyl(0.2, 0.2, 0.012, k.mat('#efe6d0', { rough: 0.6 }), 0, 0, 0.07, { parent: clk, rx: 90, seg: 22, cast: false })
  rod(k, [0, 0, 0.08], [0, 0.14, 0.08], 0.006, M.black, clk, 4)
  rod(k, [0, 0, 0.08], [0.1, 0.02, 0.08], 0.007, M.black, clk, 4)

  // ── кабинет: письменный стол, кресло прокурора, стулья для посетителей, шкафы, карта ──
  stamp(k, 'prok-desk', deskTpl(M, 1.9, 0.95), [{ x: DESK.x, z: DESK.z, turn: 0 }], g)
  stamp(k, 'prok-arm', armChairTpl(M), [{ x: DESK.x, z: DESK.z - 0.72, turn: 0 }], g)
  stamp(k, 'prok-vchair', bentChairTpl(M), [
    { x: DESK.x - 1.35, z: DESK.z + 0.1, turn: 70 },
    { x: 5.6, z: -0.2, turn: -90 },
  ], g)
  stamp(k, 'prok-ink', inkstandTpl(M), [{ x: DESK.x + 0.1, z: DESK.z + 0.1, y: 0.77, turn: 0 }], g)
  stamp(k, 'prok-phone', phoneTpl(M), [{ x: DESK.x + 0.72, z: DESK.z - 0.15, y: 0.77 }], g)
  stamp(k, 'prok-stack', stackTpl(M, 0.32, 0.24, 8), [
    { x: DESK.x - 0.6, z: DESK.z - 0.1, y: 0.77, turn: 8 },
    { x: DESK.x - 0.62, z: DESK.z - 0.08, y: 0.85, turn: -4 },
  ], g)
  // протокол допроса перед прокурором
  k.plane(0.21, 0.29, M.paper, DESK.x - 0.08, 0.776, DESK.z + 0.18, { parent: g, rx: -90, rz: 4 })
  stamp(k, 'prok-shelf', shelfTpl(M, 1.4, 2.3, 0.42, 5), [{ x: 5.0, z: ZB + 0.26, turn: 0 }], g)
  stamp(k, 'prok-safe', safeTpl(M), [{ x: X1 - 0.45, z: -1.8, turn: -90 }], g)
  picture(k, mapTex(), 1.3, 0.98, DESK.x - 0.2, 2.45, ZB + 0.04, k.mat('#3a2a1c', { rough: 0.5 }), g)
  // висячая лампа под зелёным абажуром
  rod(k, [DESK.x, H, DESK.z + 0.1], [DESK.x, 2.5, DESK.z + 0.1], 0.006, M.iron, g, 3)
  const sh = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.18, 18, 1, true), k.mat('#3e5a3e', { rough: 0.45, side: THREE.DoubleSide }))
  sh.position.set(DESK.x, 2.46, DESK.z + 0.1)
  g.add(sh)
  // ковровая дорожка от двери к столу
  k.box(3.2, 0.006, 0.9, k.mat('#7a3a2a', { rough: 1 }), 0.9, 0, -1.4, { parent: g, cast: false })
  // табличка на двери (со стороны приемной) — у неё осмотр
  k.bake(g)
  // дверь в кабинет: полотно на петлях (открывается внутрь, в кабинет)
  const doorLeaf = k.group(XP + TI / 2, 0, PDOOR.z0 + 0.02)
  k.box(0.05, PDOOR.h - 0.02, PDOOR.z1 - PDOOR.z0 - 0.04, k.mat('#5a3e2a', { rough: 0.7 }), 0.03, 0, (PDOOR.z1 - PDOOR.z0) / 2 - 0.02, { parent: doorLeaf })
  k.ball(0.025, M.brass, -0.03, 1.0, PDOOR.z1 - PDOOR.z0 - 0.16, { parent: doorLeaf, seg: 8 })
  // «к двери, на которой было написано: «Губернский прокурор»» — табличка на самом полотне (со стороны приемной)
  board(k, doorPlateTex(), 0.46, 0.18, -0.004, 1.85, (PDOOR.z1 - PDOOR.z0) / 2 - 0.02, { parent: doorLeaf, ry: -90, frame: '#2a1e16' })
  return { doorLeaf }
}

// ───────────── B. кондитерская ─────────────

function confectionery(k: Kit): void {
  const g = k.group()
  const M = officeMats(k)
  const wallM = tm(k, rep(plaster('#e0d4b8', { worn: 0.5, key: 'prok-cafe' }), 1 / 2.4), { rough: 0.9 })
  const floor = tm(k, rep(planks('#8a6a48', { dir: 'h', n: 10, worn: 0.6, key: 'prok-cfloor' }), 1 / 2.4), { rough: 0.6 })
  const core = k.mat('#b4a68e', { rough: 1 })
  const sec = k.mat('#2e2620', { rough: 1 })
  const backH = [hole(BX - 2.6, 0.9, 1.6, 1.9)]
  room(k, { x0: B.x0, x1: B.x1, y0: 0, y1: B.h, zb: B.zb, zf: B.zf, wall: wallM, floor, ceil: k.mat('#ece4d0', { rough: 1 }), back: backH, dado: { h: 0.9, m: k.mat('#7a5a3e', { rough: 0.6 }) }, base: M.woodD, trim: k.mat('#ece4d0', { rough: 0.9 }) }, g)
  wallX(k, B.x0 - 0.4, B.x1 + 0.4, B.zb, 0.4, 0, B.h + 0.3, core, backH, g)
  wallZ(k, B.x0 - 0.4, 0.4, B.zb - 0.4, B.zf, 0, B.h + 0.3, core, [], g)
  wallZ(k, B.x1, 0.4, B.zb - 0.4, B.zf, 0, B.h + 0.3, core, [], g)
  k.box(B.x1 - B.x0 + 0.8, 0.3, B.zf - B.zb + 0.4, sec, BX, B.h + 0.004, (B.zb + B.zf) / 2 - 0.2, { parent: g })
  const up = tm(k, rep(plaster('#a89e88', { worn: 0.9, key: 'prok-up2' }), 1 / 3), { rough: 1 })
  k.box(B.x1 - B.x0 + 0.8, 4.4, B.zf - B.zb + 0.4, up, BX, B.h + 0.3, (B.zb + B.zf) / 2 - 0.2, { parent: g })
  k.box(B.x1 - B.x0 + 0.8, 3.6, B.zf - B.zb + 0.4, up, BX, -3.604, (B.zb + B.zf) / 2 - 0.2, { parent: g })
  for (const s of [-1, 1]) k.box(0.41, B.h + 0.3, 0.02, sec, BX + s * (B.x1 - B.x0 + 0.4) / 2, 0, B.zf + 0.012, { parent: g, cast: false })
  // витрина-окно на улицу
  const frame = k.mat('#e8e0cc', { rough: 0.7 })
  sash(k, BX - 1.8, 0.9, 1.6, 1.9, B.zb, 0.4, frame, k.mat('#c8d8dc', { rough: 0.06, metal: 0.2, transparent: true, opacity: 0.25 }), g, { cols: 2, rows: 2 })
  k.plane(2.4, 2.6, k.mat('#ffffff', { map: outTex(), rough: 1 }), BX - 1.8, 1.8, B.zb - 0.9, { parent: g })
  // прилавок со стеклянной витриной: пирожные и слоёные пирожки
  const ct = k.group(BX + 2.4, 0, B.zb + 1.0, { parent: g })
  k.box(3.0, 0.9, 0.6, M.woodD, 0, 0, 0, { parent: ct })
  k.box(3.04, 0.04, 0.64, k.mat('#e8e4dc', { rough: 0.2 }), 0, 0.9, 0, { parent: ct })
  k.box(2.8, 0.36, 0.5, k.mat('#d8e4e4', { rough: 0.05, metal: 0.1, transparent: true, opacity: 0.25 }), 0, 0.94, 0, { parent: ct, cast: false })
  const pastry = k.mat('#c08a48', { rough: 0.6 })
  const cream = k.mat('#f2e8d8', { rough: 0.5 })
  for (let i = 0; i < 12; i++) {
    const px = -1.2 + (i % 6) * 0.48
    const pz = -0.1 + Math.floor(i / 6) * 0.2
    if (i % 2) k.box(0.12, 0.05, 0.08, pastry, px, 0.95, pz, { parent: ct, ry: i * 9, cast: false })
    else {
      k.cyl(0.05, 0.05, 0.05, pastry, px, 0.95, pz, { parent: ct, seg: 10, cast: false })
      k.ball(0.035, cream, px, 1.01, pz, { parent: ct, seg: 8, cast: false })
    }
  }
  // кофейный бак с краном
  k.cyl(0.18, 0.2, 0.6, k.mat('#b88a4a', { rough: 0.3, metal: 0.75 }), 1.2, 0.94, 0.0, { parent: ct, seg: 16 })
  k.box(0.04, 0.04, 0.12, M.brass, 1.2, 1.05, 0.2, { parent: ct, cast: false })
  // мраморные столики с венскими стульями
  const marble = k.mat('#e8e4dc', { rough: 0.15 })
  for (const [x, z] of [
    [CAFE_T.x, CAFE_T.z],
    [BX - 2.6, -1.3],
    [BX - 2.8, 0.3],
  ] as const) {
    k.cyl(0.36, 0.36, 0.03, marble, x, 0.72, z, { parent: g, seg: 22 })
    k.cyl(0.03, 0.05, 0.72, M.iron, x, 0, z, { parent: g, seg: 8 })
    k.cyl(0.2, 0.22, 0.03, M.iron, x, 0, z, { parent: g, seg: 12 })
  }
  stamp(k, 'prok-cchair', bentChairTpl(M), [
    { x: CAFE_T.x - 0.55, z: CAFE_T.z + 0.05, turn: 90 },
    { x: CAFE_T.x + 0.55, z: CAFE_T.z - 0.1, turn: -90 },
    { x: BX - 3.1, z: -1.3, turn: 90 },
    { x: BX - 2.3, z: 0.75, turn: 200 },
  ], g)
  // стакан кофе в подстаканнике и слоёный пирожок на тарелке (на столике Кислярского)
  k.cyl(0.032, 0.03, 0.1, k.mat('#c8d4d0', { rough: 0.05, transparent: true, opacity: 0.45 }), CAFE_T.x - 0.15, 0.75, CAFE_T.z + 0.05, { parent: g, seg: 10, cast: false })
  k.cyl(0.029, 0.027, 0.085, k.mat('#4a2a14', { rough: 0.2 }), CAFE_T.x - 0.15, 0.752, CAFE_T.z + 0.05, { parent: g, seg: 10, cast: false })
  k.cyl(0.035, 0.034, 0.05, M.brass, CAFE_T.x - 0.15, 0.75, CAFE_T.z + 0.05, { parent: g, seg: 10 })
  k.cyl(0.09, 0.08, 0.01, k.mat('#ece6da', { rough: 0.3 }), CAFE_T.x + 0.08, 0.75, CAFE_T.z + 0.1, { parent: g, seg: 16 })
  k.box(0.11, 0.04, 0.07, pastry, CAFE_T.x + 0.08, 0.76, CAFE_T.z + 0.1, { parent: g, ry: 20 })
  // часы и картинка-реклама шоколада
  board(
    k,
    canvasTex('prok-choco', 256, 320, (ctx, w, h, rnd) => {
      ctx.fillStyle = '#e8d8b8'
      ctx.fillRect(0, 0, w, h)
      ctx.fillStyle = '#6a3a1e'
      ctx.fillRect(30, 140, w - 60, 120)
      fit(ctx, 'ШОКОЛАД', w / 2, 60, 40, w - 30, { color: RED })
      fit(ctx, 'И КОНФЕТЫ', w / 2, 100, 30, w - 30)
      fit(ctx, 'ССПО', w / 2, 290, 34, w - 30, { color: RED })
      stains(ctx, w, h, rnd, 5, 0.15, 0.3)
    }),
    0.56,
    0.7,
    BX + 0.4,
    2.0,
    B.zb + 0.06,
    { parent: g, frame: '#3a2a1e' },
  )
  k.bake(g)
}

// ───────────── A. улица ─────────────

function street(k: Kit): void {
  const g = k.group()
  k.plane(56, 14, k.texN(cobbleTex(), 28, 7, { rough: 0.85 }), AX + 7, 0.003, CURB_Z + 7, { rx: -90, receive: true, parent: g })
  k.box(56, WALK_H, CURB_Z - FZ, k.texN(slabTex(), 28, 1.1, { rough: 0.95 }), AX + 7, 0, (FZ + CURB_Z) / 2, { parent: g })
  k.box(56, WALK_H + 0.02, 0.18, k.mat('#8a8478', { rough: 1 }), AX + 7, 0, CURB_Z - 0.09, { parent: g })
  // дом с кондитерской: витрина, дверь; вывеска с проступающими старыми буквами
  stoneHouse(k, { x0: CONF.x0, w: CONF.w, z: FZ, floors: 2, color: '#d0c2a4', trim: '#efe6d0', wins: [0.8, 6.2, 8.6], wins2: [0.8, 3.4, 6.2, 8.6], door: { x: 3.6, w: 1.3, h: 2.4, color: '#5a3a24' }, key: 'prok-conf', rust: true, sandrik: true })
  board(k, confSignTex(), 6.4, 2.4, CONF.x0 + 4.6, 2.85, FZ + 0.14, { parent: g, frame: '#d8cfb8', rough: 0.9 })
  // витрина: торты на подставках
  const cake = k.mat('#e8dcc4', { rough: 0.5 })
  for (let i = 0; i < 3; i++) {
    k.cyl(0.16, 0.16, 0.14, cake, CONF.x0 + 6.45 + i * 0.32, 1.45, FZ - 0.25, { parent: g, seg: 14 })
    k.ball(0.04, k.mat(RED, { rough: 0.5 }), CONF.x0 + 6.45 + i * 0.32, 1.62, FZ - 0.25, { parent: g, seg: 8 })
  }
  // губпрокуратура: два этажа, вывеска, флаг
  stoneHouse(k, { x0: PROK.x0, w: PROK.w, z: FZ, floors: 2, color: '#b4b0a0', trim: '#e4e0d4', wins: [0.8, 3.2, 8.8, 11.2], wins2: [0.8, 3.2, 5.6, 8.0, 10.4, 12.0], door: { x: 5.9, w: 1.8, h: 2.7, color: '#3a2a20' }, key: 'prok-house', rust: true, sandrik: true })
  board(k, prokSignTex(), 6.8, 0.75, PROK.x0 + 6.8, 3.55, FZ + 0.14, { parent: g, frame: '#141210' })
  const pole = k.group(PROK.x0 + 6.8, 4.4, FZ + 0.2, { parent: g, rx: -35 })
  rod(k, [0, 0, 0], [0, 2.0, 0], 0.025, k.mat('#2a2622', { rough: 0.5, metal: 0.5 }), pole, 6)
  k.box(1.1, 0.7, 0.01, k.mat(RED, { rough: 0.8, side: THREE.DoubleSide }), 0.56, 1.25, 0, { parent: pole, cast: false })
  // соседний дом справа и слева — для перспективы
  stoneHouse(k, { x0: PROK.x0 + PROK.w + 0.2, w: 9, z: FZ, floors: 2, color: '#c8b494', wins: [0.8, 3.4, 6.0], key: 'prok-n1' })
  stoneHouse(k, { x0: CONF.x0 - 9.2, w: 9, z: FZ, floors: 2, color: '#bca88a', wins: [0.8, 3.4, 6.0], door: { x: 4.2, w: 1.1, h: 2.3 }, key: 'prok-n2' })
  // фонарный столб
  rod(k, [AX + 1.5, 0, CURB_Z - 0.3], [AX + 1.5, 4.2, CURB_Z - 0.3], 0.06, k.mat('#2a2826', { rough: 0.5, metal: 0.4 }), g, 8)
  k.box(0.3, 0.4, 0.3, k.mat('#e8dcb0', { rough: 0.3 }), AX + 1.5, 4.2, CURB_Z - 0.3, { parent: g })
  k.bake(g)
}

// ───────────── люди ─────────────

const SPREAD: Arm = [44, 34, 36, 0]
const SPREAD_R: Arm = [44, -34, 36, 0]
const WRING: Arm = [40, -20, 110, -70]
const POINT: Arm = [96, -6, 16, 0]
const RAISE: Arm = [150, 14, 30, 0]
const KNOCK: Arm = [96, -10, 120, -30]
const HAT: Arm = [128, 14, 120, 0]
const BEARD: Arm = [40, -22, 140, -70]

function people(k: Kit, V: Record<string, View3D>, S: Stage, O: Office): void {
  const ks = doll(k, KISL_OUT, 0, 0)
  const rub = doll(k, RUBENS, 0, 0)
  const pro = doll(k, PROKUROR, 0, 0)
  const dya = doll(k, DYADYEV, 0, 0)
  const pol = doll(k, POLESOV, 0, 0)
  const nik = doll(k, NIKESHA, 0, 0)
  const vla = doll(k, VLADYA, 0, 0)
  const cha = doll(k, CHARUSH_OUT, 0, 0)
  const ag1 = doll(k, AGENT, 0, 0)
  const ag2 = doll(k, AGENT_B, 0, 0)
  const sel = doll(k, PRIEMSHCHITSA, BX + 2.4, B.zb + 0.45, { turn: 0, armL: ARMS.front, armR: ARMS.front })
  sel.root.visible = true
  const korz = korzinka(k)
  korz.hang(ks.armR.c, KISL_OUT.h / 1.75)
  const w = (x: number, z: number, turn: number) => ({ x, z, turn, y: WALK_H })
  const KS: Record<string, Act> = {
    // A. улица: «медленно прогуливаясь»
    walk: { at: w(AX - 5.7, -2.55, 90) },
    talk: { at: w(AX - 4.4, -2.55, 76), pose: { armL: [30, 10, 50, -20], head: [-6, 0, 0] }, walk: 0.7 },
    bath: { at: w(AX - 4.4, -2.55, 76), pose: { armL: [64, 24, 40, 0], head: [-10, -6, 0], bow: -4 } },
    shop: { at: w(CONF.x0 + 4.25, -3.0, 200), walk: 0.5, exit: true },
    // B. кондитерская
    coffee: { at: { x: CAFE_T.x - 0.55, z: CAFE_T.z + 0.05, turn: 90 }, seat: 0.46, pose: { bow: 10, armR: [50, -10, 70, -30], armL: [40, -6, 50, -20], head: [0, 10, 0] } },
    up: { at: { x: CAFE_T.x - 0.7, z: CAFE_T.z + 0.35, turn: 30 }, pose: { head: [0, -4, 0], bow: -6 } },
    // C. приемная и кабинет
    enter: { at: { x: X0 + 1.1, z: -0.8, turn: 90 } },
    door: { at: { x: XP - 0.55, z: (PDOOR.z0 + PDOOR.z1) / 2 + 0.1, turn: 90 }, walk: 0.55, path: [[-3.0, -0.9]] },
    knock: { at: { x: XP - 0.55, z: (PDOOR.z0 + PDOOR.z1) / 2 + 0.1, turn: 90 }, pose: { armL: KNOCK, head: [0, 0, 0] } },
    stun: { at: { x: XP + 0.6, z: -1.35, turn: 80 }, pose: { armL: SPREAD, armR: [20, -16, 20, 0], bow: -8, head: [0, -8, 0] } },
    basket: { at: { x: XP + 0.75, z: -1.3, turn: 70 }, pose: { bow: 30, armR: [40, -6, 10, 0], head: [0, 20, 0] } },
    speak: { at: { x: DESK.x - 0.95, z: -0.95, turn: 40 }, pose: { armL: [70, 20, 30, 0], armR: ARMS.chest, head: [10, -4, 0] }, walk: 0.5 },
    wait: { at: { x: XP + 0.95, z: -0.55, turn: 60 }, pose: { armL: ARMS.front, armR: ARMS.front, head: [10, 4, 0] } },
  }
  const RUB: Record<string, Act> = {
    walk: { at: w(AX - 2.2, -2.45, -92) },
    talk: { at: w(AX - 3.3, -2.5, -104), pose: { armR: [50, -10, 50, -20] }, walk: 0.7 },
    sus: { at: w(AX - 3.3, -2.5, -104), pose: { armR: BEARD, bow: 8, head: [10, 8, 14] } },
    wish: { at: w(AX - 3.3, -2.5, -104), pose: { armR: HAT, head: [0, 6, 0], bow: 10 } },
    go: { at: w(AX + 6, -2.3, 90), walk: 0.8, exit: true },
  }
  // кабинет: прокурор за столом; «Письменный стол, за которым сидел прокурор, окружали члены… «Меча и орала»»
  const PRO: Record<string, Act> = {
    sit: { at: { x: DESK.x, z: DESK.z - 0.72, turn: 0 }, seat: 0.46, pose: { bow: 8, armL: [50, -10, 50, -20], armR: [56, 10, 60, -30], head: [0, 10, 0] } },
  }
  const by = (x: number, z: number, turn: number, pose: Act['pose']): Act => ({ at: { x, z, turn }, pose })
  // «окружали» — по бокам стола, лицом к прокурору: перед столом свободно, прокурор виден
  const DL = { x: DESK.x - 1.3, z: DESK.z + 0.15 }
  const NL = { x: DESK.x - 1.05, z: DESK.z - 0.62 }
  const PR = { x: DESK.x + 1.3, z: DESK.z + 0.2 }
  const VR = { x: DESK.x + 1.05, z: DESK.z - 0.58 }
  const DYA: Record<string, Act> = {
    confess: by(DL.x, DL.z, 80, { armL: WRING, armR: [50, -10, 100, -60], bow: 16, head: [0, 10, 0] }),
    point: by(DL.x, DL.z, -60, { armR: POINT, armL: [30, 20, 40, 0], bow: -4, head: [0, -4, 0] }),
    addr1: by(DL.x, DL.z, 60, { armR: RAISE, armL: [40, 20, 50, 0], bow: -8, head: [0, -10, 0] }),
    addr2: by(DL.x, DL.z, 70, { armL: WRING, armR: [50, -10, 100, -60], bow: 10 }),
    addr3: by(DL.x, DL.z, 70, { armL: WRING, armR: [50, -10, 100, -60], bow: 10 }),
    wait: by(DL.x, DL.z + 0.1, 60, { armL: ARMS.front, armR: ARMS.front, bow: 6 }),
  }
  const POL: Record<string, Act> = {
    confess: by(PR.x, PR.z, -80, { armL: [80, 20, 40, 0], armR: [90, -10, 40, 0], bow: 10, head: [0, -4, 0] }),
    point: by(PR.x, PR.z, -110, { armR: [60, -10, 40, 0], head: [0, -4, 0] }),
    addr1: by(PR.x, PR.z, -80, { armR: [80, -10, 40, 0], bow: 8 }),
    addr2: by(PR.x, PR.z, -80, { armR: [80, -10, 40, 0], bow: 8 }),
    addr3: by(PR.x, PR.z, -60, { armR: POINT, armL: [60, 30, 40, 0], bow: -6, head: [0, -6, 0] }),
    wait: by(PR.x, PR.z + 0.1, -60, { armL: ARMS.front, armR: ARMS.front, bow: 6 }),
  }
  const NIK: Record<string, Act> = {
    confess: by(NL.x, NL.z, 70, { armL: WRING, armR: [40, -20, 110, -70], bow: 22, head: [0, 20, 0] }),
    point: by(NL.x, NL.z, 20, { armL: ARMS.down, armR: ARMS.down, head: [-30, 0, 0] }),
    addr1: by(NL.x, NL.z, 60, { bow: 10 }),
    addr2: by(NL.x, NL.z, 40, { armR: RAISE, armL: [140, 20, 40, 0], bow: -6, head: [0, -10, 0] }),
    addr3: by(NL.x, NL.z, 60, { bow: 10 }),
    wait: by(NL.x, NL.z, 40, { armL: ARMS.front, armR: ARMS.front }),
  }
  const VLA: Record<string, Act> = {
    confess: by(VR.x, VR.z, -70, { armL: [40, 20, 110, -70], armR: WRING, bow: 22, head: [0, 20, 0] }),
    point: by(VR.x, VR.z, -40, { head: [-20, 0, 0] }),
    addr1: by(VR.x, VR.z, -60, { bow: 10 }),
    addr2: by(VR.x, VR.z, -40, { armL: RAISE, armR: [140, -20, 40, 0], bow: -6, head: [0, -10, 0] }),
    addr3: by(VR.x, VR.z, -60, { bow: 10 }),
    wait: by(VR.x, VR.z, -40, { armL: ARMS.front, armR: ARMS.front }),
  }
  const CHA: Record<string, Act> = {
    in: { at: { x: XP + 0.9, z: -0.95, turn: 70 }, pose: { armL: ARMS.down, armR: ARMS.down, bow: -6, head: [0, -10, 0] } },
    // «заявил, что никого из присутствующих… никогда в жизни не видел» — лицом к ним, руки врозь
    deny: { at: { x: DESK.x - 0.2, z: DESK.z + 1.15, turn: -20 }, pose: { armL: SPREAD, armR: SPREAD_R, bow: -6, head: [0, -10, 0] }, walk: 0.55 },
    inform: { at: { x: DESK.x - 0.1, z: DESK.z + 0.95, turn: 175 }, pose: { armR: POINT, armL: ARMS.chest, bow: 16, head: [0, 8, 0] } },
  }
  const AG1: Record<string, Act> = {
    bring: { at: { x: XP + 0.55, z: -0.45, turn: 80 }, pose: { armR: [40, -10, 30, 0] } },
    stand: { at: { x: XP + 0.45, z: -0.35, turn: 70 }, pose: { armL: ARMS.back, armR: ARMS.back } },
  }
  const AG2: Record<string, Act> = {
    bring: { at: { x: XP + 0.6, z: -1.6, turn: 60 }, pose: { armL: [40, 10, 30, 0] } },
    stand: { at: { x: XP + 0.5, z: -1.75, turn: 60 }, pose: { armL: ARMS.back, armR: ARMS.back } },
  }
  const aKs = new Actor(ks, KS, S)
  const aRub = new Actor(rub, RUB, S)
  const aPro = new Actor(pro, PRO, S)
  const aDya = new Actor(dya, DYA, S)
  const aPol = new Actor(pol, POL, S)
  const aNik = new Actor(nik, NIK, S)
  const aVla = new Actor(vla, VLA, S)
  const aCha = new Actor(cha, CHA, S)
  const aAg1 = new Actor(ag1, AG1, S)
  const aAg2 = new Actor(ag2, AG2, S)
  k.talker('kisl', ks)
  k.talker('rubens', rub)
  k.talker('prokuror', pro)
  k.talker('dyadyev', dya)
  k.talker('polesov', pol)
  k.talker('nikvla', nik)
  k.talker('nikvla', vla)
  k.talker('charush', cha)
  // корзинка: в руке — или на полу кабинета, куда её поставил Кислярский
  const FLOOR_K: V3 = [XP + 0.95, 0, -1.0]
  let korzOn = 'hand'
  // «животик сразу же опал и сморщился, как финик»
  const torsoLod = ks.torso.children.find((c) => c instanceof THREE.LOD)
  let belly = 0
  let bellyTo = 0
  let doorTo = 0
  let doorA = 0
  let union = ''
  const hp = new THREE.Vector3()

  k.flagHooks.push((f: Flags) => {
    aKs.go(f.ks)
    aRub.go(f.rub)
    aPro.go(f.pro)
    union = f.un ?? ''
    for (const a of [aDya, aPol, aNik, aVla]) a.go(f.un)
    aCha.go(f.ch)
    aAg1.go(f.ag)
    aAg2.go(f.ag)
    // корзинка: в руке на улице и в дверях; у ножки стула в кондитерской; на полу кабинета — «ставя на пол»
    const st = f.ks ?? ''
    const want = ['basket', 'speak', 'wait'].includes(st) ? 'floor' : ['coffee', 'up'].includes(st) ? 'cafe' : 'hand'
    if (want !== korzOn) {
      korzOn = want
      if (want === 'floor') korz.put(k.root, FLOOR_K[0], 0, FLOOR_K[2], 20)
      else if (want === 'cafe') korz.put(k.root, CAFE_T.x - 0.75, 0, CAFE_T.z + 0.5, 80)
      else korz.hang(ks.armR.c, KISL_OUT.h / 1.75)
    }
    korz.g.visible = ks.root.visible || korzOn === 'floor'
    bellyTo = f.belly === 'fall' ? 1 : 0
    if (!S.ticked) belly = bellyTo
    // дверь в кабинет: открыта, когда Кислярский входит; во время стука — закрыта
    doorTo = ['stun', 'basket', 'speak', 'wait'].includes(f.ks ?? '') || f.ch === 'in' ? 1 : 0
    if (!S.ticked) doorA = doorTo
    aim()
  })

  const aim = () => {
    aimHead(V.kisl, ks, { w: 1.6, h: 1.2, yawMax: 40 })
    aimHead(V.rubens, rub, { w: 1.6, h: 1.2, yawMax: 40 })
    aimHead(V.prokuror, pro, { w: 1.7, h: 1.3, yaw: -22, pitch: 14 })
    aimHead(V.dyadyev, dya, { w: 1.6, h: 1.25, yawMax: 30 })
    aimHead(V.polesov, pol, { w: 1.6, h: 1.25, yawMax: 30 })
    aimHead(V.charush, cha, { w: 1.7, h: 1.3, yaw: 8, pitch: 8 })
    if (nik.root.visible && vla.root.visible) {
      nik.head.getWorldPosition(hp)
      const x1 = hp.x
      vla.head.getWorldPosition(hp)
      V.nikvla = { at: [(x1 + hp.x) / 2, hp.y - 0.15, hp.z], w: 2.0, h: 1.5, yaw: 4, pitch: 6 }
    }
    if (ks.root.visible && ks.root.position.x < 10) {
      // «животик… сморщился»: крупно — живот и пояс
      ks.torso.getWorldPosition(hp)
      V.finik = { at: [hp.x, hp.y - 0.05, hp.z], w: 1.0, h: 0.85, yaw: 50, pitch: 4 }
    }
  }

  k.fx('knock', 1.2, (p) => {
    // три вежливых удара костяшками
    const q = (p * 3) % 1
    ks.v.armL2 = KNOCK[2] + (q < 0.4 ? Math.sin((q / 0.4) * Math.PI) * 30 : 0)
  })

  k.anim((t, dt) => {
    if (korzOn === 'hand') korz.plumb(ks.v.turn)
    belly += (bellyTo - belly) * (1 - Math.exp(-dt * 3))
    const sc = 1 - belly * 0.16
    // сморщивается только сам корпус (руки и голова — на своих местах)
    if (torsoLod) torsoLod.scale.set(sc, 1 - belly * 0.05, sc * 0.96 + 0.04)
    ks.v.bow = aKs.st === 'stun' ? -8 + belly * 14 : ks.v.bow
    doorA += (doorTo - doorA) * (1 - Math.exp(-dt * 4))
    O.doorLeaf.rotation.y = doorA * 1.6
    // «Судя по их жестам и плаксивым голосам, они сознавались во всем»
    if (union === 'confess') {
      const ds = [dya, pol, nik, vla]
      ds.forEach((d, i) => {
        if (!d.root.visible) return
        d.v.headY = Math.sin(t * (1.1 + i * 0.2) + i) * 14
        d.v.armR0 = (i === 1 ? 90 : 50) + Math.sin(t * (2.3 + i * 0.4) + i * 2) * 18
        if (Math.sin(t * (1.7 + i * 0.3) + i * 1.3) > -0.2) d.say(0.3)
      })
    } else if (union === 'addr1' || union === 'addr2' || union === 'addr3') {
      const who = union === 'addr1' ? dya : union === 'addr3' ? pol : null
      if (who && who.root.visible) who.v.lean = Math.sin(t * 13) * 1.2
      if (union === 'addr2') {
        nik.v.armR0 = 150 + Math.sin(t * 5) * 10
        vla.v.armL0 = 150 + Math.sin(t * 5 + 1) * 10
      }
    }
    // прокурор пишет протокол
    if (pro.root.visible) pro.v.armR2 = 60 + Math.sin(t * 3.1) * 8
    // Чарушников: «никого… никогда в жизни не видел» — мотает головой
    if (cha.root.visible && aCha.st === 'deny') cha.v.headY = Math.sin(t * 4) * 30
    // Рубенс подозрительно щурится, оглаживая бороду
    if (rub.root.visible && aRub.st === 'sus') rub.v.headZ = 14 + Math.sin(t * 1.3) * 4
    aim()
  })
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  day: {
    sky: ['#9fb4c4', '#d6dad0', '#efe6cc'],
    sun: { dir: [0.45, 0.7, 0.55], color: '#fff0d4', power: 2.4 },
    hemi: { sky: '#e6e2d4', ground: '#6a5644', power: 1.15 },
    fog: { color: '#dcd4c0', density: 0.004 },
    exposure: 1.3,
    sat: 0.46,
    vignette: 0.45,
  },
}

const views: Record<string, View3D> = {
  wide: { at: [0, 1.7, -1.2], w: 13.6, h: 6.0, pitch: 4 },
  // C. губпрокуратура
  priemnaya: { at: [-3.6, 1.45, -1.3], w: 5.4, h: 3.6, pitch: 6 },
  tablichka: { at: [XP - 0.1, 1.85, (PDOOR.z0 + PDOOR.z1) / 2], w: 1.0, h: 0.8, yaw: -50, pitch: 2 },
  dver: { at: [XP - 0.5, 1.4, (PDOOR.z0 + PDOOR.z1) / 2 + 0.2], w: 2.4, h: 2.0, yaw: -30, pitch: 4 },
  kabinet: { at: [2.0, 1.4, -1.3], w: 6.0, h: 3.8, yaw: -6, pitch: 6 },
  finik: { at: [XP + 0.6, 0.95, -1.35], w: 1.0, h: 0.85, yaw: 50, pitch: 4 },
  stol: { at: [DESK.x - 0.1, 1.25, DESK.z + 0.3], w: 3.8, h: 2.6, pitch: 10 },
  korzinka: { at: [XP + 0.9, 0.55, -1.0], w: 1.9, h: 1.5, yaw: 20, pitch: 14 },
  // B. кондитерская
  kofe: { at: [CAFE_T.x - 0.2, 0.95, CAFE_T.z], w: 2.2, h: 1.6, yaw: 18, pitch: 10 },
  // A. улица
  ulitsa: { at: [AX + 0.5, 3.0, -2.2], w: 19, h: 9, pitch: 4 },
  vstrecha: { at: [AX - 3.85, 1.35, -2.5], w: 3.0, h: 2.2, pitch: 4 },
  bonbon: { at: [CONF.x0 + 4.8, 2.4, -2.6], w: 8.4, h: 5.4, pitch: 4 },
  vyveska: { at: [CONF.x0 + 4.6, 2.85, FZ + 0.2], w: 6.8, h: 3.0, pitch: 2 },
  // говорящие (следуют за куклами)
  kisl: { at: [AX - 7, 1.45, -2.55], w: 1.6, h: 1.2 },
  rubens: { at: [AX - 2.2, 1.55, -2.45], w: 1.6, h: 1.2 },
  prokuror: { at: [DESK.x, 1.1, DESK.z - 0.72], w: 1.6, h: 1.25, yaw: -22, pitch: 14 },
  dyadyev: { at: [DESK.x - 1.1, 1.5, DESK.z + 0.45], w: 1.6, h: 1.25 },
  polesov: { at: [DESK.x + 1.15, 1.5, DESK.z + 0.5], w: 1.6, h: 1.25 },
  nikvla: { at: [DESK.x + 0.1, 1.5, DESK.z + 0.9], w: 2.0, h: 1.5 },
  charush: { at: [DESK.x - 0.45, 1.5, DESK.z + 1.2], w: 1.7, h: 1.3 },
}

export const prokuror3d: Scene3D = {
  id: 'prokuror',
  title: 'Губпрокуратура',
  fov: 30,
  shadow: { center: [0, 1.2, -1.4], size: 8 },
  shadowFollow: true,
  liveViews: true,
  cast: [KISL_OUT, RUBENS, PROKUROR, DYADYEV, POLESOV, NIKESHA, VLADYA, CHARUSH_OUT, AGENT, AGENT_B, PRIEMSHCHITSA],
  defaultTime: 'day',
  times,
  build(k) {
    const S = new Stage(k)
    const O = office(k)
    confectionery(k)
    street(k)
    people(k, views, S, O)
    // свет: в кабинете — лампа и окно; в приемной — окно; в кондитерской — тёплый
    point(k, [DESK.x, 2.3, DESK.z + 0.4], '#ffe6b8', 1.6, 6, 1.3)
    point(k, [0, 2.4, 1.0], '#fff0dc', 2.4, 13, 1.1)
    point(k, [-3.8, 2.2, 0.4], '#fff0dc', 1.4, 6, 1.2)
    point(k, [BX, 2.4, 1.0], '#ffe8c8', 2.6, 10, 1.1)
    for (const w of WINS_C) {
      const s = new THREE.SpotLight(new THREE.Color('#fff4e2'), 7, 7, 0.9, 0.9, 1.3)
      s.position.set(w.x, WIN_Y + WIN_H - 0.1, ZB + 0.12)
      s.target.position.set(w.x, 0.2, ZB + 2.6)
      k.root.add(s, s.target)
    }
    cameraRig(k, times, { refDist: 12, refZ: ZF, shadowCenter: [0, 1.2, -1.4], follow: false })
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(prokuror3d.hotspots)) k.ball(0.025, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
    void speckle
  },
  views,
  hotspots: {
    vyveska: [CONF.x0 + 4.6, 2.9, FZ + 0.2],
    tablichka: [XP - TI / 2 - 0.02, 1.85, (PDOOR.z0 + PDOOR.z1) / 2],
  },
}
