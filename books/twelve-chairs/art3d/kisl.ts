// Дом Кислярского и улица перед ним — в объёме (глава XXVII «Замечательная допровская корзинка»).
// «Мысль о том, что он принадлежит к тайному обществу, не давала Кислярскому покоя»; «Проведя бессонную ночь,
// председатель биржевого комитета решил, что только чистосердечное признание может сократить ему срок»;
// «— Слушай, Генриетта, — сказал он жене, — пора уже переносить мануфактуру к шурину»; «— Может быть, возьмешь
// с собой примус?»; «У Кислярского была специальная допровская корзина»; «И Кислярский степенно вышел на улицу,
// держа за ручку допровскую корзинку»; «Он стоял у телеграфного столба и криками подбадривал рабочего связи,
// который, цепляясь железными когтями за столб, подбирался к изоляторам»; «Виктор Михайлович захлопал крыльями
// и улетел к Дядьеву»; «Дядьев поцеловал жену… и стремглав выбежал на улицу».
//
// Два участка далеко друг от друга по X; зритель смотрит из +Z в −Z; тени идут за видом (shadowFollow).
//  A. Квартира Кислярских в разрезе (x ≈ 0): слева — спальня (никелированная кровать с горой подушек, тумбочка
//     с керосиновой лампой, стул с дачным поясом, ходики, окно с кисеёй); посередине и справа — столовая: круглый стол
//     под скатертью с висячей лампой, венские стулья, буфет, фотография супругов в рамке, на правой стене — полки
//     и стопки мануфактуры (штуки ситца, сатина, драпа), рулоны на полу; у двери в прихожую — столик с примусом
//     и чайником; посреди комнаты — допровская корзинка (шкафом, кроватью, столиком — по флагу korz).
//  B. Улица (x ≈ 30…100): двухэтажный дом Кислярского — внизу бубличная «Московские баранки» с золотым кренделем;
//     телеграфный столб с рабочим связи на «когтях»; забор; деревянный дом Дядьева с крыльцом под навесом
//     и воротами с вывеской «БЫСТРОУПАК»; дальше по улице — дома, деревья, губпрокуратура где-то впереди.
//
// Время: night (по умолчанию: горит лампа, спальня), dawn (рассвет в окнах), morning (утро; улица — тоже).
// Флаги:
//   kd  = bed («бессонная ночь»: сидит на кровати, держится за голову) | think (решает) | talk | shrug | refuse
//         (отмахивается от примуса) | wait | basket (с корзинкой в руке у двери) — Кислярский дома, без картуза
//   gen = listen | ask | wail («Несчастная моя жизнь!») | calm | primus (у примуса) | fetch (несёт корзинку) | pack
//         (укладывает ужин и белье); без флага ночью — спит
//   korz = shkaf | krovat | stol | closed — допровская корзинка посреди столовой (closed + kd=basket — в руке)
//   ks  = exit | stop | answer | answer2 | belly («выставив вперед свой яйцевидный животик») | go | far — на улице,
//         в картузе, корзинка в руке
//   ps  = pole (у столба, задрав голову) | call | listen | ask | mute («лишился языка») | flap («захлопал крыльями»,
//         бежит к Дядьеву) | porch (у крыльца) | hen («завертелся… словно курица»)
//   sv  = climb — рабочий связи лезет на столб;  dy = porch | look | kiss | run;  dw = porch | kissed
// Виды: A — wide, spalnya, stolovaya, manufaktura, primus, korzinka, krovat, stolik, ukladka; B — ulitsa, stolb,
//   svyazist, poyas, ushel, kryltso, vidno, ulitsa2. Говорящие: kisl, genrietta, polesov, dyadyev (виды — за куклами).
// Предметы: manufaktura, primus, korzinka, poyas.
// (Разработка: ?hotdbg — красные бусины на местах меток.)

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Arm } from '../../../src/stage3d/doll'
import { fence, type Flags, type Kit, type V3 } from '../../../src/stage3d/kit'
import { canvasTex, chintz, cloth, planks, plaster, speckle, stains, wallpaper } from '../../../src/stage3d/textures'
import { DYADYEV, KISL, POLESOV } from './cast'
import { DYADYEVA, GENRIETTA, KISL_OUT, SVYAZIST } from './cast/ch27'
import { Actor, aimHead, Stage, type Act } from './parts/acts'
import { hole, picture, rep, room, sash, tm, wallX, wallZ } from './parts/cutaway'
import { korzinka } from './parts/korzinka'
import { bentChairTpl, officeMats, stamp } from './parts/office'
import { drape, rod, soft } from './parts/shapes'
import { roundTree } from './parts/summer'
import { board, cameraRig, cobbleTex, sagWire, SERIF, slabTex, stoneHouse, telePole, woodHouse } from './parts/town'

const INK = '#1c1915'
const RED = '#c8321f'

// ───────────── A. квартира: размеры ─────────────

const H = 3.0
const T = 0.35
const TI = 0.12
const X0 = -6.0
const XM = -1.6
const X1 = 6.0
const ZB = -3.4
const ZF = 1.2
const BED = { x0: -5.45, x1: -3.85, z0: -3.3, z1: -1.3, top: 0.6 }
const WIN_B = { x: -2.75, w: 0.95 }
const WINS_D = [
  { x: 0.75, w: 1.05 },
  { x: 4.05, w: 1.05 },
]
const WIN_Y = 0.95
const WIN_H = 1.55
/** Дверь в перегородке спальня|столовая и дверь в прихожую (правая стена). */
const DOOR_P = { z0: -0.85, z1: 0.05 }
const DOOR_R = { z0: -0.45, z1: 0.5 }
const TABLE = { x: 3.0, z: -1.45, r: 0.62, h: 0.75 }
const SIDEB = { x0: 1.75, x1: 3.15 }
const MANUF = { x0: 5.4, z0: -3.3, z1: -1.3 }
const PRIMUS = { x: 4.95, z: 0.62, h: 0.72 }
/** Где корзинка показывает себя (шкафом, кроватью, столиком). */
const BASK: [number, number] = [-0.25, -1.55]

// ───────────── B. улица: размеры ─────────────

const FZ = -3.6
const CURB_Z = -1.4
const WALK_H = 0.12
const POLE: [number, number] = [50.6, -1.7]
const PORCH = { x: 63.1, z: -3.0, y: 0.62 }
const SV_X = POLE[0] - 0.28

function point(k: Kit, p: V3, color: string, power: number, dist: number, decay = 1.4, parent?: THREE.Object3D): THREE.PointLight {
  const l = new THREE.PointLight(new THREE.Color(color), power, dist, decay)
  l.position.set(...p)
  ;(parent ?? k.root).add(l)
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

/** Фотография супругов Кислярских в рамке: он сидит, она стоит, положив руку ему на плечо. */
function photoTex(): THREE.CanvasTexture {
  return canvasTex('kisl-photo', 192, 240, (ctx, w, h, rnd) => {
    const g = ctx.createRadialGradient(w / 2, h * 0.45, 10, w / 2, h / 2, w * 0.8)
    g.addColorStop(0, '#d8c8a4')
    g.addColorStop(1, '#7a6a50')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#3a3026'
    // он — сидит, круглый
    ctx.beginPath()
    ctx.ellipse(w * 0.4, h * 0.72, w * 0.2, h * 0.2, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#c8a888'
    ctx.beginPath()
    ctx.arc(w * 0.4, h * 0.44, w * 0.09, 0, Math.PI * 2)
    ctx.fill()
    // она — стоит
    ctx.fillStyle = '#2a2026'
    ctx.beginPath()
    ctx.moveTo(w * 0.58, h)
    ctx.lineTo(w * 0.64, h * 0.42)
    ctx.lineTo(w * 0.82, h * 0.42)
    ctx.lineTo(w * 0.9, h)
    ctx.fill()
    ctx.fillStyle = '#d0b090'
    ctx.beginPath()
    ctx.arc(w * 0.73, h * 0.3, w * 0.08, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#2a1e16'
    ctx.beginPath()
    ctx.arc(w * 0.73, h * 0.25, w * 0.07, Math.PI, 0)
    ctx.fill()
    stains(ctx, w, h, rnd, 6, 0.2, 0.3)
    speckle(ctx, w, h, rnd, 1200, 0.1)
  })
}

/** Окно: ночь (синь), рассвет (бледно-розовый), утро (двор, крыши, небо). */
function outTex(kind: string): THREE.CanvasTexture {
  return canvasTex('kisl-out-' + kind, 256, 256, (ctx, w, h, rnd) => {
    const sky = kind === 'night' ? ['#0a1220', '#1a2638'] : kind === 'dawn' ? ['#6a7890', '#e8c0a0'] : ['#a8c0d0', '#e8e4d0']
    const g = ctx.createLinearGradient(0, 0, 0, h)
    g.addColorStop(0, sky[0])
    g.addColorStop(1, sky[1])
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = kind === 'night' ? '#05080c' : kind === 'dawn' ? '#3a3640' : '#7a6e60'
    ctx.fillRect(0, h * 0.62, w, h)
    for (let i = 0; i < 5; i++) {
      const x = i * 56 + rnd() * 10
      ctx.beginPath()
      ctx.moveTo(x, h * 0.62)
      ctx.lineTo(x + 24, h * 0.48 + rnd() * 10)
      ctx.lineTo(x + 50, h * 0.62)
      ctx.fill()
    }
    if (kind === 'night') {
      ctx.fillStyle = '#f2d890'
      ctx.fillRect(w * 0.3, h * 0.7, 8, 10)
    }
  })
}

/** Штуки мануфактуры: ситец в мелкий цветок, сатин, полосатый тик, клетка. */
function fabricTex(kind: number): THREE.CanvasTexture {
  return canvasTex('kisl-fab' + kind, 128, 128, (ctx, w, h, rnd) => {
    const base = ['#b84a3a', '#3a5a8a', '#d8ccb0', '#5a6a4a', '#8a3a5a', '#c8a050'][kind % 6]
    ctx.fillStyle = base
    ctx.fillRect(0, 0, w, h)
    if (kind % 3 === 0) {
      for (let i = 0; i < 40; i++) {
        ctx.fillStyle = `rgba(255,240,210,${0.4 + rnd() * 0.3})`
        ctx.beginPath()
        ctx.arc(rnd() * w, rnd() * h, 2 + rnd() * 2, 0, Math.PI * 2)
        ctx.fill()
      }
    } else if (kind % 3 === 1) {
      ctx.fillStyle = 'rgba(255,255,255,0.18)'
      for (let x = 0; x < w; x += 16) ctx.fillRect(x, 0, 6, h)
    } else {
      ctx.fillStyle = 'rgba(40,30,20,0.25)'
      for (let x = 0; x < w; x += 20) ctx.fillRect(x, 0, 8, h)
      for (let y = 0; y < h; y += 20) ctx.fillRect(0, y, w, 8)
    }
    speckle(ctx, w, h, rnd, 300, 0.08)
  })
}

/** Вывеска бубличной: «ОДЕССКАЯ БУБЛИЧНАЯ АРТЕЛЬ — «МОСКОВСКИЕ БАРАНКИ»». */
function bublikSignTex(): THREE.CanvasTexture {
  return canvasTex('kisl-bublik-sign', 1024, 160, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#2a2420'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = '#c9a24a'
    ctx.lineWidth = 6
    ctx.strokeRect(8, 8, w - 16, h - 16)
    fit(ctx, 'ОДЕССКАЯ БУБЛИЧНАЯ АРТЕЛЬ', w / 2, h * 0.32, 44, w - 80, { color: '#e8d8a8' })
    fit(ctx, '«МОСКОВСКИЕ БАРАНКИ»', w / 2, h * 0.7, 62, w - 80, { color: '#d8a83a' })
    stains(ctx, w, h, rnd, 6, 0.15, 0.2)
  })
}

/** Вывеска над воротами Дядьева. */
function bystroTex(): THREE.CanvasTexture {
  return canvasTex('kisl-bystro', 768, 192, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#e8e0cc'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = INK
    ctx.lineWidth = 5
    ctx.strokeRect(8, 8, w - 16, h - 16)
    fit(ctx, '«БЫСТРОУПАК»', w / 2, h * 0.38, 70, w - 60, { color: RED })
    fit(ctx, 'УПАКОВКА И ПЕРЕВОЗКА МЕБЕЛИ И ГРУЗОВ', w / 2, h * 0.74, 30, w - 60, { color: INK, weight: 600 })
    stains(ctx, w, h, rnd, 8, 0.2, 0.3)
  })
}

// ───────────── A. квартира ─────────────

interface Flat {
  lamp: THREE.MeshStandardMaterial
  bedLamp: THREE.MeshStandardMaterial
  wins: THREE.MeshBasicMaterial
}

function flat(k: Kit): Flat {
  const g = k.group()
  const M = officeMats(k)
  const paperD = tm(k, rep(wallpaper('#c8b08a', '#b89c74', '#8a5a3a'), 1 / 1.4), { rough: 0.95 })
  const paperB = tm(k, rep(wallpaper('#9aa8a4', '#8a9894', '#5a6a6a'), 1 / 1.4), { rough: 0.95 })
  const floor = tm(k, rep(planks('#7a5232', { dir: 'h', n: 9, worn: 0.6, key: 'kisl-floor' }), 1 / 2.4), { rough: 0.7 })
  const core = k.mat('#a89a84', { rough: 1 })
  const sec = k.mat('#2e2620', { rough: 1 })
  const base = k.mat('#4a3424', { rough: 0.7 })
  const trim = k.mat('#e8dcc4', { rough: 0.9 })
  const bHoles = [hole(WIN_B.x - WIN_B.w / 2, WIN_Y, WIN_B.w, WIN_H)]
  const dHoles = WINS_D.map((w) => hole(w.x - w.w / 2, WIN_Y, w.w, WIN_H))
  const pHoles = [hole(DOOR_P.z0, 0, DOOR_P.z1 - DOOR_P.z0, 2.1)]
  const rHoles = [hole(DOOR_R.z0, 0, DOOR_R.z1 - DOOR_R.z0, 2.1)]
  room(k, { x0: X0, x1: XM - TI / 2, y0: 0, y1: H, zb: ZB, zf: ZF, wall: paperB, floor, ceil: k.mat('#e6dcc8', { rough: 1 }), back: bHoles, right: pHoles, base, trim }, g)
  room(k, { x0: XM + TI / 2, x1: X1, y0: 0, y1: H, zb: ZB, zf: ZF, wall: paperD, floor, ceil: k.mat('#e6dcc8', { rough: 1 }), back: dHoles, left: pHoles, right: rHoles, base, trim }, g)
  wallX(k, X0 - T, X1 + T, ZB, T, 0, H + 0.3, core, [...bHoles, ...dHoles], g)
  wallZ(k, X0 - T, T, ZB - T, ZF, 0, H + 0.3, core, [], g)
  wallZ(k, X1, T, ZB - T, ZF, 0, H + 0.3, core, rHoles, g)
  wallZ(k, XM - TI / 2, TI, ZB, ZF, 0, H, core, pHoles, g)
  // перекрытие, этаж сверху (тёмные окна соседей) и подвал — на узком экране над квартирой и под ней не пусто
  k.box(X1 - X0 + 2 * T, 0.32, ZF - ZB + T, sec, 0, H + 0.004, (ZB + ZF) / 2 - T / 2, { parent: g })
  const up = tm(k, rep(plaster('#9a8e78', { worn: 0.9, key: 'kisl-up' }), 1 / 3), { rough: 1 })
  k.box(X1 - X0 + 2 * T, 4.8, ZF - ZB + T, up, 0, H + 0.32, (ZB + ZF) / 2 - T / 2, { parent: g })
  k.box(X1 - X0 + 2 * T, 3.6, ZF - ZB + T, tm(k, rep(plaster('#6e665a', { worn: 1, key: 'kisl-cellar' }), 1 / 3), { rough: 1 }), 0, -3.604, (ZB + ZF) / 2 - T / 2, { parent: g })
  for (const [a, b] of [
    [X0 - T, X0],
    [X1, X1 + T],
    [XM - TI / 2, XM + TI / 2],
  ] as const)
    k.box(b - a + 0.01, H + 0.3, 0.02, sec, (a + b) / 2, 0, ZF + 0.012, { parent: g, cast: false })
  k.box(X1 - X0 + 2 * T, 0.32, 0.02, sec, 0, H, ZF + 0.012, { parent: g, cast: false })
  // окна и вид из них
  const frame = k.mat('#e8e0cc', { rough: 0.7 })
  const glass = k.mat('#c8d8dc', { rough: 0.06, metal: 0.2, transparent: true, opacity: 0.22 })
  const wins = new THREE.MeshBasicMaterial({ map: outTex('night'), toneMapped: false, fog: false })
  for (const w of [WIN_B, ...WINS_D]) {
    sash(k, w.x, WIN_Y, w.w, WIN_H, ZB, T, frame, glass, g, { cols: 2, rows: 3 })
    k.plane(w.w + 0.9, WIN_H + 0.8, wins, w.x, WIN_Y + WIN_H / 2, ZB - T - 0.5, { parent: g })
    // кисея
    drape(k, w.w * 0.55, WIN_H + 0.15, 4, 0.025, k.mat('#f2ece0', { rough: 1, side: THREE.DoubleSide, transparent: true, opacity: 0.8 }), w.x - w.w * 0.3, WIN_Y + WIN_H + 0.1, ZB + 0.08, { parent: g })
    drape(k, w.w * 0.55, WIN_H + 0.15, 4, 0.025, k.mat('#f2ece0', { rough: 1, side: THREE.DoubleSide, transparent: true, opacity: 0.8 }), w.x + w.w * 0.3, WIN_Y + WIN_H + 0.1, ZB + 0.08, { parent: g })
    // герань на подоконнике
    k.cyl(0.07, 0.055, 0.12, k.mat('#a85a3a', { rough: 0.8 }), w.x + 0.25, WIN_Y + 0.02, ZB + 0.1, { parent: g, seg: 10 })
    k.ball(0.11, k.mat('#4a6a3a', { rough: 0.9 }), w.x + 0.25, WIN_Y + 0.22, ZB + 0.1, { parent: g, seg: 8 })
  }
  // двери: в перегородке открыта; в прихожую — закрыта
  k.box(0.05, 2.08, DOOR_R.z1 - DOOR_R.z0 - 0.04, k.mat('#5a3e2a', { rough: 0.7 }), X1 - 0.05, 0, (DOOR_R.z0 + DOOR_R.z1) / 2, { parent: g })
  k.ball(0.025, M.brass, X1 - 0.1, 1.0, DOOR_R.z1 - 0.12, { parent: g, seg: 8 })
  const leaf = k.group(XM + TI / 2, 0, DOOR_P.z1, { parent: g, ry: 60 })
  k.box(0.04, 2.06, 0.88, k.mat('#5a3e2a', { rough: 0.7 }), 0.02, 0, -0.44, { parent: leaf })

  // ── спальня: никелированная кровать, подушки горой, тумбочка с лампой, стул с поясом, ходики ──
  const nickel = k.mat('#c8ccd0', { rough: 0.25, metal: 0.85 })
  const bw = BED.x1 - BED.x0
  const bd = BED.z1 - BED.z0
  const bx = (BED.x0 + BED.x1) / 2
  const bz = (BED.z0 + BED.z1) / 2
  for (const [z, hh] of [
    [BED.z0 + 0.04, 1.25],
    [BED.z1 - 0.04, 0.9],
  ] as const) {
    for (const x of [BED.x0 + 0.03, BED.x1 - 0.03]) {
      k.cyl(0.022, 0.022, hh, nickel, x, 0, z, { parent: g, seg: 8 })
      k.ball(0.045, nickel, x, hh + 0.02, z, { parent: g, seg: 10 })
    }
    for (const y of [0.4, hh - 0.08]) rod(k, [BED.x0 + 0.03, y, z], [BED.x1 - 0.03, y, z], 0.014, nickel, g, 6)
    for (let i = 1; i < 6; i++) rod(k, [BED.x0 + (bw / 6) * i, 0.4, z], [BED.x0 + (bw / 6) * i, hh - 0.08, z], 0.009, nickel, g, 5)
  }
  k.box(bw - 0.08, 0.14, bd - 0.1, k.mat('#5a4636', { rough: 0.8 }), bx, 0.32, bz, { parent: g })
  soft(k, bw - 0.1, 0.16, bd - 0.12, 0.05, k.mat('#ffffff', { map: chintz(), rough: 0.95 }), bx, 0.44, bz, g)
  for (let i = 0; i < 3; i++) soft(k, bw - 0.4 - i * 0.18, 0.16, 0.42, 0.06, k.mat('#f2ece0', { rough: 1 }), bx, 0.58 + i * 0.13, BED.z0 + 0.3 + i * 0.04, g)
  k.box(0.45, 0.6, 0.4, base, BED.x1 + 0.35, 0, BED.z0 + 0.25, { parent: g })
  // стул у кровати, на спинке — широкий дачный пояс
  stamp(k, 'kisl-chair', bentChairTpl(M), [{ x: XM - 0.55, z: -2.6, turn: -60 }], g)
  k.box(0.04, 0.32, 0.07, k.mat('#6a4a2a', { rough: 0.7 }), XM - 0.4, 0.62, -2.82, { parent: g, ry: -60 })
  // ходики над кроватью
  const clk = k.group(-4.6, 2.35, ZB + 0.06, { parent: g })
  k.box(0.26, 0.3, 0.06, base, 0, 0, 0, { parent: clk })
  k.cyl(0.1, 0.1, 0.012, k.mat('#efe6d0', { rough: 0.6 }), 0, 0.15, 0.04, { parent: clk, rx: 90, seg: 16, cast: false })
  rod(k, [0, -0.01, 0.03], [0, -0.55, 0.03], 0.004, M.iron, clk, 4)
  k.cyl(0.03, 0.03, 0.09, M.brass, -0.06, -0.75, 0.04, { parent: clk, seg: 8, cast: false })
  k.cyl(0.03, 0.03, 0.09, M.brass, 0.06, -0.6, 0.04, { parent: clk, seg: 8, cast: false })
  // коврик у кровати
  k.box(1.2, 0.008, 0.8, k.mat('#8a3a2a', { rough: 1 }), -3.4, 0, -1.1, { parent: g, cast: false })

  // ── столовая: круглый стол под скатертью, венские стулья, буфет, фотография, лампа ──
  k.cyl(0.07, 0.12, TABLE.h - 0.04, M.woodD, TABLE.x, 0, TABLE.z, { parent: g, seg: 10 })
  k.cyl(TABLE.r, TABLE.r, 0.04, M.wood, TABLE.x, TABLE.h - 0.04, TABLE.z, { parent: g, seg: 28 })
  const cloth1 = k.mat('#ffffff', { map: cloth('#ece4d0', 'kisl-cloth'), rough: 1 })
  k.cyl(TABLE.r + 0.08, TABLE.r + 0.14, 0.28, cloth1, TABLE.x, TABLE.h - 0.26, TABLE.z, { parent: g, seg: 28 })
  k.cyl(TABLE.r + 0.08, TABLE.r + 0.08, 0.006, cloth1, TABLE.x, TABLE.h, TABLE.z, { parent: g, seg: 28, cast: false })
  // самовар на столе и сахарница
  const brass = M.brass
  k.lathe(
    [
      [0.001, 0],
      [0.09, 0],
      [0.13, 0.08],
      [0.14, 0.2],
      [0.11, 0.3],
      [0.05, 0.34],
      [0.03, 0.42],
    ],
    brass,
    TABLE.x - 0.1,
    TABLE.h + 0.006,
    TABLE.z - 0.15,
    { parent: g },
  )
  stamp(k, 'kisl-dchair', bentChairTpl(M), [
    { x: TABLE.x - 0.95, z: TABLE.z, turn: 90 },
    { x: TABLE.x + 0.95, z: TABLE.z, turn: -90 },
    { x: TABLE.x, z: TABLE.z - 0.95, turn: 0 },
  ], g)
  // буфет между окнами
  const sb = k.group((SIDEB.x0 + SIDEB.x1) / 2, 0, ZB + 0.3, { parent: g })
  const sw = SIDEB.x1 - SIDEB.x0
  k.box(sw, 0.9, 0.5, M.woodD, 0, 0, 0, { parent: sb })
  k.box(sw + 0.06, 0.04, 0.54, M.wood, 0, 0.9, 0.01, { parent: sb })
  k.box(sw - 0.1, 0.95, 0.32, M.woodD, 0, 0.94, -0.08, { parent: sb })
  k.box(sw, 0.08, 0.4, M.wood, 0, 1.89, -0.06, { parent: sb })
  for (const s of [-1, 1]) k.plane(sw / 2 - 0.12, 0.8, k.mat('#c8d4d0', { rough: 0.1, metal: 0.2, transparent: true, opacity: 0.35 }), s * (sw / 4), 1.38, 0.09, { parent: sb })
  for (let i = 0; i < 5; i++) k.cyl(0.04, 0.035, 0.1, k.mat('#e8e2d4', { rough: 0.3 }), -sw / 2 + 0.2 + i * 0.24, 1.0, -0.12, { parent: sb, seg: 8, cast: false })
  for (const s of [-1, 1]) k.ball(0.018, brass, s * 0.1, 0.6, 0.26, { parent: sb, seg: 6, cast: false })
  picture(k, photoTex(), 0.46, 0.58, 2.45, 2.42, ZB + 0.05, k.mat('#3a2a1c', { rough: 0.5 }), g)

  // ── мануфактура: полки по правой стене, рулоны на полу ──
  const shelf = k.mat('#6a4a30', { rough: 0.8 })
  const sx = MANUF.x0 + 0.27
  const sz = (MANUF.z0 + MANUF.z1) / 2
  const sl = MANUF.z1 - MANUF.z0
  for (const y of [0.05, 0.6, 1.15, 1.7]) k.box(0.55, 0.04, sl, shelf, sx, y, sz, { parent: g })
  for (const z of [MANUF.z0 + 0.03, MANUF.z1 - 0.03]) k.box(0.55, 2.2, 0.04, shelf, sx, 0, z, { parent: g })
  const fabs = [0, 1, 2, 3, 4, 5].map((i) => k.mat('#ffffff', { map: fabricTex(i), rough: 0.95 }))
  let n = 0
  for (const y of [0.09, 0.64, 1.19, 1.74])
    for (let j = 0; j < 5; j++) {
      const pile = 1 + ((j + n) % 3)
      for (let p = 0; p < pile; p++) k.box(0.5, 0.12, 0.33, fabs[(n + p * 2) % 6], sx - 0.01 + (p % 2) * 0.01, y + p * 0.125, MANUF.z0 + 0.22 + j * 0.37, { parent: g })
      n++
    }
  // рулоны на полу, у полок
  for (let i = 0; i < 5; i++) {
    const r = k.cyl(0.085, 0.085, 1.05, fabs[(i + 3) % 6], 4.85 - (i % 2) * 0.05, 0.085 + Math.floor(i / 2) * 0.16, -2.9 + (i % 2) * 0.18, { parent: g, rz: 90, seg: 12 })
    r.position.x -= 0.5
  }
  // ── примус на столике у двери в прихожую ──
  const pt = k.group(PRIMUS.x, 0, PRIMUS.z, { parent: g })
  k.box(0.62, 0.035, 0.46, M.wood, 0, PRIMUS.h - 0.035, 0, { parent: pt })
  for (const [dx, dz] of [
    [-0.27, -0.19],
    [0.27, -0.19],
    [-0.27, 0.19],
    [0.27, 0.19],
  ] as const)
    k.box(0.04, PRIMUS.h - 0.035, 0.04, M.woodD, dx, 0, dz, { parent: pt })
  k.cyl(0.085, 0.085, 0.1, brass, -0.08, PRIMUS.h, 0, { parent: pt, seg: 16 })
  k.cyl(0.012, 0.012, 0.14, brass, -0.08, PRIMUS.h + 0.1, 0, { parent: pt, seg: 6 })
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2
    rod(k, [-0.08 + Math.cos(a) * 0.04, PRIMUS.h + 0.1, Math.sin(a) * 0.04], [-0.08 + Math.cos(a) * 0.1, PRIMUS.h + 0.25, Math.sin(a) * 0.1], 0.006, M.iron, pt, 4)
  }
  k.cyl(0.03, 0.03, 0.02, M.iron, -0.08, PRIMUS.h + 0.23, 0, { parent: pt, seg: 8, cast: false })
  k.box(0.02, 0.06, 0.02, brass, 0.02, PRIMUS.h + 0.05, 0, { parent: pt, rz: -40, cast: false })
  // чайник рядом
  k.lathe(
    [
      [0.001, 0],
      [0.09, 0],
      [0.1, 0.06],
      [0.08, 0.14],
      [0.03, 0.17],
    ],
    k.mat('#8a9ab0', { rough: 0.3, metal: 0.2 }),
    0.17,
    PRIMUS.h,
    0.02,
    { parent: pt },
  )
  // висячая лампа над столом и лампа на тумбочке
  rod(k, [TABLE.x, H, TABLE.z], [TABLE.x, 2.25, TABLE.z], 0.008, M.iron, g, 4)
  const shade = new THREE.Mesh(new THREE.ConeGeometry(0.34, 0.2, 20, 1, true), k.mat('#c8a060', { rough: 0.5, side: THREE.DoubleSide }))
  shade.position.set(TABLE.x, 2.2, TABLE.z)
  g.add(shade)
  const lamp = new THREE.MeshStandardMaterial({ color: '#fff6e0', emissive: new THREE.Color('#ffd890'), emissiveIntensity: 0, roughness: 0.3 })
  k.ball(0.06, lamp, TABLE.x, 2.12, TABLE.z, { parent: g, cast: false })
  const bedLamp = new THREE.MeshStandardMaterial({ color: '#fff6e0', emissive: new THREE.Color('#ffc870'), emissiveIntensity: 0, roughness: 0.3, transparent: true, opacity: 0.85 })
  k.cyl(0.06, 0.07, 0.12, k.mat('#6a7a4a', { rough: 0.4 }), BED.x1 + 0.35, 0.6, BED.z0 + 0.25, { parent: g, seg: 12 })
  k.lathe(
    [
      [0.001, 0],
      [0.045, 0.02],
      [0.06, 0.08],
      [0.03, 0.2],
      [0.02, 0.24],
    ],
    bedLamp,
    BED.x1 + 0.35,
    0.72,
    BED.z0 + 0.25,
    { parent: g },
  )
  k.bake(g)
  return { lamp, bedLamp, wins }
}

// ───────────── B. улица ─────────────

interface Street {
  pretzel: THREE.Group
}

function street(k: Kit): Street {
  const g = k.group()
  // мостовая и тротуар
  k.plane(110, 14, k.texN(cobbleTex(), 55, 7, { rough: 0.85 }), 60, 0.003, CURB_Z + 7, { rx: -90, receive: true, parent: g })
  const walk = k.texN(slabTex(), 55, 1.1, { rough: 0.95 })
  k.box(110, WALK_H, FZ - CURB_Z < 0 ? CURB_Z - FZ : 2.2, walk, 60, 0, (FZ + CURB_Z) / 2, { parent: g })
  k.box(110, WALK_H + 0.02, 0.18, k.mat('#8a8478', { rough: 1 }), 60, 0, CURB_Z - 0.09, { parent: g })
  // дома: до Кислярского — деревянный; дом Кислярского (бубличная внизу); забор; дом Дядьева; дальше — два дома
  woodHouse(k, { x0: 19, w: 12.5, z: FZ, wins: [1.0, 3.2, 6.4, 8.6, 10.8], key: 'kisl-w1', color: '#6a5440', casing: '#d8ccb0', shutter: '#4a5a4a' })
  stoneHouse(k, {
    x0: 32,
    w: 12.4,
    z: FZ,
    floors: 2,
    color: '#cbb89a',
    trim: '#ece2cc',
    wins: [0.6, 3.4, 6.0, 10.6],
    wins2: [0.6, 3.4, 6.0, 8.3, 10.6],
    door: { x: 8.9, w: 1.1, h: 2.35, color: '#4a3020' },
    key: 'kisl-house',
    rust: true,
    sandrik: true,
  })
  fence(k, 44.8, 57.6, FZ + 0.1, 1.9, k.tex(planks('#6a5a44', { dir: 'v', n: 8, worn: 0.9, key: 'kisl-fence' }), [1.2, 1.2], { rough: 1 }), { gap: 0.02 })
  woodHouse(k, { x0: 58, w: 9.6, z: FZ, wins: [0.7, 2.3, 6.4, 8.0], key: 'kisl-dya', clap: true, color: '#8a7656', casing: '#e8dcc0', shutter: '#3e5a4a', mezz: true })
  stoneHouse(k, { x0: 71.2, w: 13, z: FZ, floors: 2, color: '#b8a888', wins: [0.8, 3.4, 6.0, 8.6, 11.2], door: { x: 4.6, w: 1.2, h: 2.4 }, key: 'kisl-h3' })
  woodHouse(k, { x0: 84.8, w: 11, z: FZ, wins: [0.9, 3.0, 6.8, 9.0], key: 'kisl-w4', color: '#5e4a38', casing: '#d0c4a8', shutter: '#5a4a3a' })
  // бубличная: витрина с баранками, вывеска, золотой крендель на кронштейне
  board(k, bublikSignTex(), 7.4, 1.0, 36.6, 3.35, FZ + 0.12, { parent: g, frame: '#1e1814' })
  const pretzel = k.group(32.6, 3.1, FZ + 0.9, { parent: g })
  rod(k, [0, 0.55, -0.85], [0, 0.55, 0.0], 0.025, k.mat('#2a2622', { rough: 0.5, metal: 0.5 }), pretzel, 6)
  {
    const gold = k.mat('#d8a83a', { rough: 0.35, metal: 0.6 })
    const pts: V3[] = []
    for (let i = 0; i <= 40; i++) {
      const t = (i / 40) * Math.PI * 2
      // крендель — «восьмёрка» с перехлёстом
      pts.push([Math.sin(t) * 0.32, Math.sin(2 * t) * 0.12 - Math.cos(t) * 0.18, 0])
    }
    const curve = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)), true)
    const m = new THREE.Mesh(new THREE.TubeGeometry(curve, 60, 0.05, 8, true), gold)
    m.castShadow = true
    pretzel.add(m)
    rod(k, [0, 0.55, 0], [0, 0.2, 0], 0.012, k.mat('#2a2622', { rough: 0.5, metal: 0.5 }), pretzel, 4)
  }
  // в витрине бубличной — связки баранок
  for (let i = 0; i < 6; i++) {
    const r = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.035, 6, 14), k.mat('#b07a3a', { rough: 0.6 }))
    r.position.set(32.95 + (i % 3) * 0.2, 1.55 + Math.floor(i / 3) * 0.24, FZ - 0.25)
    g.add(r)
  }
  // ворота Дядьева с вывеской «БЫСТРОУПАК»
  const gx = 68.6
  for (const s of [-1, 1]) k.box(0.22, 3.0, 0.22, k.mat('#4a3a2a', { rough: 0.9 }), gx + s * 1.45, 0, FZ + 0.05, { parent: g })
  k.box(2.7, 2.3, 0.08, k.tex(planks('#6a5a44', { dir: 'v', n: 10, worn: 0.9, key: 'kisl-gate' }), [1.4, 1.4], { rough: 1 }), gx, 0.1, FZ + 0.02, { parent: g })
  board(k, bystroTex(), 3.0, 0.75, gx, 3.45, FZ + 0.17, { parent: g, frame: '#2a1e16' })
  // крыльцо Дядьева: площадка, ступени, навес на двух столбах, дверь
  const pw = 1.7
  const wood = k.mat('#7a6448', { rough: 0.9 })
  k.box(pw, PORCH.y, 1.1, wood, PORCH.x, 0, FZ + 0.55, { parent: g })
  for (let i = 0; i < 3; i++) k.box(pw - 0.2, (PORCH.y / 3) * (i + 1), 0.28, wood, PORCH.x, 0, FZ + 1.1 + (2 - i) * 0.28 + 0.14, { parent: g })
  for (const s of [-1, 1]) k.box(0.1, 2.6, 0.1, wood, PORCH.x + s * (pw / 2 - 0.05), PORCH.y, FZ + 1.04, { parent: g })
  k.box(pw + 0.3, 0.08, 1.3, k.mat('#5a5048', { rough: 0.8 }), PORCH.x, PORCH.y + 2.6, FZ + 0.55, { parent: g, rx: 8 })
  k.box(0.92, 2.05, 0.06, k.mat('#5a3e2a', { rough: 0.7 }), PORCH.x, PORCH.y, FZ + 0.04, { parent: g })
  // деревья
  roundTree(k, 29.5, -0.9, 5.2, { seed: 3 })
  roundTree(k, 56.0, -0.8, 5.8, { seed: 5 })
  roundTree(k, 83.0, -0.9, 5.4, { seed: 8 })
  k.bake(g)
  // телеграфный столб и провода
  const tp = telePole(k, POLE[0], POLE[1], 8.2, { along: 'x' })
  for (const top of tp.tops) {
    sagWire(k, top, [top[0] - 30, top[1] - 0.2, top[2]], 0.7)
    sagWire(k, top, [top[0] + 30, top[1] - 0.2, top[2]], 0.7)
  }
  return { pretzel }
}

// ───────────── люди ─────────────

const SEAT_BED = BED.top
const HEADHOLD: Arm = [96, -22, 150, -54]
const CHIN: Arm = [44, -22, 140, -70]
const TALK: Arm = [62, -10, 46, -20]
const SPREAD: Arm = [44, 34, 36, 0]
const WAVE_OFF: Arm = [70, 30, 20, 0]
const HANDS_UP: Arm = [150, -20, 60, 0]
const REACH: Arm = [70, -6, 24, -10]
const SHADE: Arm = [126, -12, 132, -40]
const CALL: Arm = [118, -16, 60, 0]

function people(k: Kit, V: Record<string, View3D>, S: Stage): void {
  // ── дома ──
  const kd = doll(k, KISL, 0, 0)
  const gen = doll(k, GENRIETTA, 0, 0)
  const sleepCradle = k.group(BED.x0 + 0.55, BED.top + 0.12, BED.z0 + 0.42)
  sleepCradle.rotation.set(-1.25, 0, 0)
  const genSleep = doll(k, GENRIETTA, 0, 0, { turn: 0, armL: ARMS.lap, armR: [20, 10, 40, -20], head: [0, -10, 10] }, { parent: sleepCradle })
  genSleep.life = 0.2
  const KD: Record<string, Act> = {
    bed: { at: { x: BED.x1 - 0.12, z: -1.85, turn: 60 }, seat: SEAT_BED, pose: { bow: 26, head: [0, 30, 0], armL: HEADHOLD, armR: HEADHOLD } },
    think: { at: { x: BED.x1 - 0.12, z: -1.85, turn: 60 }, seat: SEAT_BED, pose: { bow: 2, head: [10, -18, 0], armR: CHIN, armL: ARMS.lap } },
    talk: { at: { x: 1.35, z: -0.4, turn: 72 }, pose: { armR: TALK, head: [0, 2, 0] } },
    shrug: { at: { x: 1.35, z: -0.4, turn: 72 }, pose: { armL: SPREAD, armR: [44, -34, 36, 0], head: [0, -6, 12] } },
    refuse: { at: { x: 1.35, z: -0.4, turn: 80 }, pose: { armR: WAVE_OFF, head: [10, -6, 0], bow: -4 } },
    wait: { at: { x: 1.0, z: -0.5, turn: -60 }, pose: { armL: ARMS.crossed, armR: ARMS.crossedB, bow: -4 } },
    basket: { at: { x: 4.3, z: -0.05, turn: -110 }, pose: { armL: [30, 10, 40, -10], armR: [8, 6, 8, 0], head: [-20, 0, 0] }, walk: 0.6 },
  }
  const GEN: Record<string, Act> = {
    listen: { at: { x: 2.75, z: -0.25, turn: -82 }, pose: { armL: ARMS.front, armR: ARMS.front, head: [0, 4, 0] } },
    ask: { at: { x: 2.75, z: -0.25, turn: -82 }, pose: { armL: [40, 20, 60, -20], armR: [50, -10, 70, -30], head: [0, -6, 8] } },
    wail: { at: { x: 2.75, z: -0.25, turn: -70 }, pose: { armL: HANDS_UP, armR: [150, 20, 60, 0], head: [0, -20, 0], bow: -6 } },
    calm: { at: { x: 2.75, z: -0.25, turn: -82 }, pose: { armL: ARMS.lap, armR: ARMS.lap, head: [0, 0, 0] } },
    primus: { at: { x: 4.4, z: 0.3, turn: 70 }, pose: { armR: REACH, armL: [30, 10, 50, -20], bow: 8, head: [0, 14, 0] }, walk: 0.7 },
    fetch: { at: { x: BASK[0] + 0.75, z: BASK[1] + 0.45, turn: -120 }, pose: { armL: [60, -10, 30, 0], armR: [60, 10, 30, 0], bow: 14, head: [0, 16, 0] }, walk: 0.7, path: [[2.2, 0.1]] },
    pack: { at: { x: BASK[0] + 0.6, z: BASK[1] + 0.4, turn: -125 }, pose: { armL: [74, -10, 24, -10], armR: [74, 10, 24, -10], bow: 34, head: [0, 20, 0] } },
  }
  const aKd = new Actor(kd, KD, S)
  const aGen = new Actor(gen, GEN, S)
  k.talker('kisl', kd)
  k.talker('genrietta', gen)
  // допровская корзинка
  const korz = korzinka(k, { x: BASK[0], z: BASK[1] })
  let korzSt = ''
  // ── на улице ──
  const ks = doll(k, KISL_OUT, 0, 0)
  const ps = doll(k, POLESOV, 0, 0)
  const sv = doll(k, SVYAZIST, SV_X, POLE[1], { turn: 90 })
  const dy = doll(k, DYADYEV, 0, 0)
  const dw = doll(k, DYADYEVA, 0, 0)
  const korzS = korzinka(k)
  korzS.hang(ks.armR.c, KISL_OUT.h / 1.75)
  // на тротуаре (его верх — WALK_H)
  const w = (x: number, z: number, turn: number) => ({ x, z, turn, y: WALK_H })
  const KS: Record<string, Act> = {
    exit: { at: w(41.45, -2.75, 110) },
    stop: { at: w(44.4, -2.55, 104), pose: { head: [-8, 0, 0] }, walk: 0.55 },
    answer: { at: w(44.4, -2.55, 98), pose: { armL: [40, 10, 60, -20], head: [-6, 0, 0], bow: -4 } },
    answer2: { at: w(44.4, -2.55, 98), pose: { armL: [60, 16, 40, 0], head: [-6, 4, 0], bow: -6 } },
    belly: { at: w(44.5, -2.5, 90), pose: { armL: ARMS.back, bow: -12, head: [0, -10, 0] } },
    go: { at: w(62.0, -2.3, 90), walk: 0.5, path: [[46.2, -2.6]] },
    far: { at: w(81.5, -2.45, 90) },
  }
  const PS: Record<string, Act> = {
    pole: { at: w(49.85, -1.6, -20), pose: { head: [10, -34, 0], armR: CALL, armL: [30, 20, 60, -20], bow: -8 } },
    call: { at: w(49.85, -1.6, -96), pose: { armR: CALL, head: [0, -4, 0], bow: -4 } },
    listen: { at: w(49.85, -1.6, -96), pose: { head: [0, 6, 0] } },
    ask: { at: w(49.85, -1.6, -96), pose: { armL: SPREAD, armR: [44, -34, 36, 0], head: [0, -6, 10] } },
    mute: { at: w(49.85, -1.6, -96), pose: { armL: ARMS.down, armR: ARMS.down, bow: -8, head: [0, -10, 0] } },
    flap: { at: w(61.6, -1.75, 90), walk: 2.2 },
    porch: { at: w(64.5, -1.95, -132), pose: { armR: [100, -10, 20, 0], armL: [60, 20, 40, 0], bow: -4, head: [0, -16, 0] } },
    hen: { at: w(65.0, -1.6, -100) },
  }
  const DY: Record<string, Act> = {
    porch: { at: { x: PORCH.x - 0.25, z: FZ + 0.55, turn: 40, y: PORCH.y } },
    look: { at: { x: PORCH.x - 0.25, z: FZ + 0.55, turn: 78, y: PORCH.y }, pose: { armR: SHADE, head: [0, -4, 0], bow: -4 } },
    kiss: { at: { x: PORCH.x - 0.05, z: FZ + 0.55, turn: 95, y: PORCH.y }, pose: { bow: 22, head: [0, 14, 0], armL: [60, 10, 40, 0], armR: [60, -10, 40, 0] } },
    run: { at: w(78, -2.0, 90), walk: 2.4, path: [[PORCH.x + 0.1, -1.7]] },
  }
  const DW: Record<string, Act> = {
    porch: { at: { x: PORCH.x + 0.45, z: FZ + 0.5, turn: -30, y: PORCH.y }, pose: { armL: ARMS.front, armR: ARMS.front } },
    kissed: { at: { x: PORCH.x + 0.4, z: FZ + 0.55, turn: -85, y: PORCH.y }, pose: { armL: ARMS.chest, armR: ARMS.chest, head: [0, -6, 0] } },
  }
  const aKs = new Actor(ks, KS, S)
  const aPs = new Actor(ps, PS, S)
  const aDy = new Actor(dy, DY, S)
  const aDw = new Actor(dw, DW, S)
  sv.root.visible = false
  k.talker('kisl', ks)
  k.talker('polesov', ps)
  k.talker('dyadyev', dy)
  // когти и монтёрский пояс рабочего связи
  const iron = k.mat('#3a3632', { rough: 0.5, metal: 0.6 })
  const belt = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.018, 6, 20), k.mat('#4a3220', { rough: 0.7 }))
  belt.rotation.x = Math.PI / 2
  k.root.add(belt)
  const claws = k.group(0, 0, 0, { parent: sv.root })
  for (const s of [-1, 1]) {
    const c = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.012, 5, 12, Math.PI * 1.2), iron)
    c.position.set(s * 0.07, 0.04, 0.12)
    c.rotation.set(Math.PI / 2, 0, 0)
    claws.add(c)
  }
  let svY = 3.4
  let cue27 = { sv: '' }

  k.flagHooks.push((f: Flags) => {
    // дома
    aKd.go(f.kd)
    aGen.go(f.gen)
    genSleep.root.visible = !f.gen && (f.kd === 'bed' || f.kd === 'think')
    const ksh = f.korz ?? ''
    if (ksh !== korzSt) {
      korzSt = ksh
      if (ksh === 'shkaf' || ksh === 'krovat' || ksh === 'stol') {
        korz.put(k.root, BASK[0], 0, BASK[1], ksh === 'shkaf' ? -20 : 0)
        korz.set(ksh)
      }
    }
    korz.g.visible = !!ksh || !!f.kd
    if (f.kd === 'basket') {
      korz.set('closed')
      korz.hang(kd.armR.c, KISL.h / 1.75)
    } else if (!ksh || ksh === 'closed') {
      korz.put(k.root, BASK[0] - 0.9, 0, BASK[1] - 1.2, 15)
      korz.set('closed')
    }
    // корзинка в руке: свежий ужин виден, только когда она столиком
    // на улице
    aKs.go(f.ks)
    aPs.go(f.ps)
    aDy.go(f.dy)
    aDw.go(f.dw)
    // Дядьев «стремглав выбежал на улицу» — с крыльца прямо на тротуар
    if (f.dy === 'run') dy.root.position.y = WALK_H
    const svOn = f.sv === 'climb'
    if (svOn && cue27.sv !== 'climb') svY = 3.3
    cue27 = { sv: f.sv ?? '' }
    sv.root.visible = svOn
    belt.visible = svOn
    if (svOn) {
      sv.root.position.set(SV_X, svY, POLE[1])
      sv.set({ turn: 90, bow: 10, head: [0, -20, 0], armL: [120, -30, 70, -30], armR: [150, -26, 60, -30], sit: false })
    }
    // виды на героев
    aim()
  })

  const aim = () => {
    // Кислярский: дома или на улице
    if (kd.root.visible) aimHead(V.kisl, kd, { w: 1.5, h: 1.15, yawMax: 30 })
    else if (ks.root.visible) aimHead(V.kisl, ks, { w: 1.6, h: 1.2, yawMax: 40, yawK: 0.6 })
    aimHead(V.genrietta, gen, { w: 1.5, h: 1.15, yawMax: 30 })
    aimHead(V.polesov, ps, { w: 1.6, h: 1.25, yawMax: 35 })
    aimHead(V.dyadyev, dy, { w: 1.6, h: 1.25, yawMax: 30 })
  }

  k.anim((t, dt) => {
    // корзинка в руке — отвесно, вдоль хода
    if (korz.g.parent === kd.armR.c) korz.plumb(kd.v.turn)
    korzS.plumb(ks.v.turn)
    // рабочий связи лезет на столб: переставляет когти, перехватывает руками
    if (sv.root.visible) {
      svY = Math.min(5.6, svY + dt * 0.06)
      const step = Math.sin(t * 2.2)
      sv.root.position.set(SV_X, svY + Math.max(0, step) * 0.04, POLE[1])
      sv.v.armL0 = 120 + step * 16
      sv.v.armR0 = 150 - step * 16
      belt.position.set(POLE[0] - 0.08, svY + 0.82, POLE[1])
    }
    // Полесов: подбадривает, «захлопал крыльями», «завертелся, застонал»
    if (ps.root.visible) {
      const st = aPs.st
      if (st === 'pole') {
        ps.v.armR0 = 118 + Math.sin(t * 6) * 26
        ps.v.headX = -34 + Math.sin(t * 1.3) * 6
        if (Math.sin(t * 2.1) > -0.2) ps.say(0.4)
      } else if (st === 'flap' || st === 'hen') {
        const fl = Math.sin(t * 16)
        ps.v.armL0 = 40 + fl * 40
        ps.v.armR0 = 40 + fl * 40
        ps.v.armL1 = 50
        ps.v.armR1 = -50
        if (st === 'hen' && S.ticked) ps.v.turn = (ps.v.turn + dt * 420) % 360
        ps.say(0.3)
      } else if (st === 'porch') {
        ps.v.armR0 = 100 + Math.sin(t * 5) * 20
        ps.v.lean = Math.sin(t * 13) * 1.2
      } else if (st === 'mute') ps.v.headY = 0
    }
    // Генриетта причитает
    if (gen.root.visible && aGen.st === 'wail') {
      gen.v.armL0 = 150 + Math.sin(t * 3) * 14
      gen.v.armR0 = 150 + Math.sin(t * 3 + 1) * 14
      gen.v.headY = Math.sin(t * 2) * 16
    }
    // Кислярский бессонной ночью раскачивается, держась за голову
    if (kd.root.visible && aKd.st === 'bed') kd.v.bow = 26 + Math.sin(t * 0.9) * 4
    // Дядьев с ужасом смотрит из-под руки
    if (dy.root.visible && aDy.st === 'look') dy.v.lean = Math.sin(t * 11) * 0.6
    aim()
  })
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  night: {
    sky: ['#03060a', '#0a1018', '#141e28'],
    sun: { dir: [0.4, 0.6, 0.6], color: '#6e84a0', power: 0.3 },
    hemi: { sky: '#3a4456', ground: '#1a1410', power: 0.5 },
    fog: { color: '#0e0c0a', density: 0.004 },
    exposure: 1.6,
    sat: 0.42,
    stars: 0.5,
    lit: true,
    ink: '#08060a',
    paper: '#e8d6b8',
    vignette: 0.68,
  },
  dawn: {
    sky: ['#2e3a4c', '#6a7888', '#c8b49a'],
    sun: { dir: [0.75, 0.25, 0.4], color: '#d8c8b0', power: 0.9 },
    hemi: { sky: '#8a96a4', ground: '#3a3028', power: 0.8 },
    fog: { color: '#5a5e62', density: 0.004 },
    exposure: 1.5,
    sat: 0.42,
    lit: true,
    vignette: 0.6,
  },
  morning: {
    sky: ['#9fb4c4', '#d6dad0', '#efe6cc'],
    sun: { dir: [0.55, 0.62, 0.55], color: '#fff0d4', power: 2.5 },
    hemi: { sky: '#e2e0d2', ground: '#6a5644', power: 1.1 },
    fog: { color: '#dcd4c0', density: 0.004 },
    exposure: 1.3,
    sat: 0.46,
    vignette: 0.45,
  },
}

const views: Record<string, View3D> = {
  wide: { at: [0, 1.55, -1.1], w: 13.2, h: 5.6, pitch: 4 },
  // A. квартира
  spalnya: { at: [-3.9, 1.25, -1.6], w: 4.4, h: 3.0, pitch: 7 },
  stolovaya: { at: [2.0, 1.3, -1.0], w: 5.4, h: 3.2, pitch: 7 },
  manufaktura: { at: [MANUF.x0 + 0.1, 1.1, -2.2], w: 2.4, h: 2.4, yaw: -32, pitch: 6 },
  primus: { at: [PRIMUS.x - 0.05, PRIMUS.h + 0.15, PRIMUS.z], w: 1.1, h: 0.85, yaw: -20, pitch: 18 },
  korzinka: { at: [BASK[0], 0.45, BASK[1]], w: 1.5, h: 1.15, yaw: 14, pitch: 10 },
  krovat: { at: [BASK[0], 0.4, BASK[1]], w: 2.6, h: 1.7, yaw: 8, pitch: 22 },
  stolik: { at: [BASK[0], 0.55, BASK[1]], w: 1.6, h: 1.25, yaw: 10, pitch: 24 },
  ukladka: { at: [BASK[0] + 0.3, 0.8, BASK[1] + 0.2], w: 2.2, h: 1.7, yaw: 12, pitch: 12 },
  kisl: { at: [1.35, 1.4, -0.4], w: 1.5, h: 1.15 },
  genrietta: { at: [2.75, 1.4, -0.25], w: 1.5, h: 1.15 },
  // B. улица
  ulitsa: { at: [44.4, 2.7, -1.8], w: 14, h: 7.6, pitch: 4 },
  stolb: { at: [50.0, 3.4, -1.5], w: 4.6, h: 7.4, yaw: -6, pitch: 3 },
  svyazist: { at: [SV_X, 4.9, POLE[1]], w: 2.0, h: 2.2, yaw: -10, pitch: -4 },
  poyas: { at: [44.62, 0.92, -2.5], w: 0.95, h: 0.8, yaw: 62, pitch: 4 },
  ushel: { at: [55.5, 1.6, -2.0], w: 14, h: 6.4, yaw: -10, pitch: 4 },
  kryltso: { at: [PORCH.x + 0.4, 1.55, -2.4], w: 4.6, h: 3.4, yaw: -8, pitch: 5 },
  vidno: { at: [77.5, 1.4, -2.4], w: 12.5, h: 6.0, yaw: -30, pitch: 4 },
  ulitsa2: { at: [70.5, 1.5, -2.0], w: 11, h: 5.6, yaw: -6, pitch: 4 },
  polesov: { at: [49.9, 1.5, -1.25], w: 1.6, h: 1.25 },
  dyadyev: { at: [PORCH.x, 2.1, FZ + 0.55], w: 1.6, h: 1.25 },
}

export const kisl3d: Scene3D = {
  id: 'kisl',
  title: 'Дом Кислярского',
  fov: 30,
  shadow: { center: [0, 1.2, -1.4], size: 8 },
  shadowFollow: true,
  liveViews: true,
  cast: [KISL, GENRIETTA, KISL_OUT, POLESOV, SVYAZIST, DYADYEV, DYADYEVA],
  defaultTime: 'night',
  times,
  build(k) {
    const S = new Stage(k)
    const F = flat(k)
    street(k)
    people(k, views, S)
    // свет: лампа над столом, лампа у кровати, «зал»
    const lampL = point(k, [TABLE.x, 2.05, TABLE.z], '#ffc878', 0, 9, 1.3)
    const bedL = point(k, [BED.x1 + 0.35, 1.0, BED.z0 + 0.4], '#ffb860', 0, 6, 1.4)
    const fill = point(k, [0, 2.3, 1.0], '#fff0dc', 1.2, 13, 1.1)
    const fillB = point(k, [-3.6, 1.8, 0.4], '#fff0dc', 0.8, 6, 1.3)
    const streetFill = point(k, [55, 4, 6], '#fff4e2', 0, 30, 1.0)
    k.timed.push((time, lit) => {
      lampL.intensity = time === 'night' ? 4.2 : time === 'dawn' ? 2.4 : 0
      F.lamp.emissiveIntensity = time === 'night' || time === 'dawn' ? 1.6 : 0
      bedL.intensity = time === 'night' ? 2.6 : 0
      F.bedLamp.emissiveIntensity = time === 'night' ? 1.4 : 0
      fill.color.set(time === 'night' ? '#6a7890' : time === 'dawn' ? '#c8b8b0' : '#fff0dc')
      fill.intensity = time === 'night' ? 1.1 : time === 'dawn' ? 1.3 : 1.5
      fillB.intensity = time === 'night' ? 0.8 : 0.9
      streetFill.intensity = time === 'morning' ? 1.2 : 0.3
      F.wins.map = outTex(time === 'night' ? 'night' : time === 'dawn' ? 'dawn' : 'day')
      F.wins.needsUpdate = true
      void lit
    })
    cameraRig(k, times, { refDist: 12, refZ: ZF, shadowCenter: [0, 1.2, -1.4], follow: false })
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(kisl3d.hotspots)) k.ball(0.025, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
  },
  views,
  hotspots: {
    manufaktura: [MANUF.x0 + 0.1, 1.25, -2.3],
    primus: [PRIMUS.x - 0.08, PRIMUS.h + 0.12, PRIMUS.z],
    korzinka: [BASK[0], 0.45, BASK[1] + 0.2],
    poyas: [44.75, 0.95, -2.42],
  },
}
