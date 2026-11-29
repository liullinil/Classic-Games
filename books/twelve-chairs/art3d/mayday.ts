// Центр Старгорода в утро Первого мая — в объёме (глава XIII «Дышите глубже: вы взволнованы!»).
// Зритель стоит на краю мостовой (+Z) и смотрит на ряд каменных домов (−Z); шествие идёт по улице слева направо —
// «к новому трамвайному депо». Ночью (time=night) это та же улица: тёмные дома, фонари, а в тупике между домами —
// арка в проходные дворы, к Перелешинскому переулку.
//
//  Утро: «праздничные трибуны, оберегаемые конными милиционерами, были пусты»; «часам к девяти … засвистали
//  оркестры»; «Из ворот выбегали домашние хозяйки».
//  Шествие (parade=1): «Колонна музработников, в мягких отложных воротничках, каким-то образом втиснулась в середину
//  шествия железнодорожников»; «Грузовик, на который был надет зеленый фанерный паровоз серии „Щ“»; «Грузовики
//  Старкомхоза и Мельстроя развозили детей»; «Стучали пионерские барабаны. Допризывники выгибали груди»;
//  «качали старичков и активистов»; «чучело английского министра Чемберлена, которого рабочий с анатомической
//  мускулатурой бил картонным молотом по цилиндру»; «три комсомольца во фраках и белых перчатках»; «Девушки пели»;
//  «Альхен с большим красным бантом на груди»; «Физкультурники по команде раздельно кричали нечто невнятное».
//
// Флаги:
//   polesov = run | look | shout | push | toss | gone (днём) · follow | greet | lead (ночью)
//   band=1 — оркестр у ворот;  wives=1 — хозяйки выбегают из ворот;  parade=1 — всё шествие на улице
//   toss=old — в заторе качают старичка;  ipp, ostap = walk | stop | step | go (ночью)

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { beast, type BeastLook } from '../../../src/stage3d/beast'
import { ARMS, doll, type Doll, type DollLook, type Pose } from '../../../src/stage3d/doll'
import { roof, tree, wall, windowUnit, wire, type Kit, type V3 } from '../../../src/stage3d/kit'
import { canvasTex, plaster, roofTin, signTex, softDisc, speckle } from '../../../src/stage3d/textures'
import { ALKHEN, IPPOLIT_BALD_COAT, OSTAP_DANDY, POLESOV, TOWNSMAN, TOWNSWOMAN } from './cast'
import {
  ACTIVIST,
  ATHLETE,
  CITIZEN,
  CITIZENESS,
  CONSCRIPT,
  GIRL,
  GIRL_B,
  HOUSEWIFE,
  KID_GIRL,
  KID_SMALL,
  KID_TALL,
  KOMSOMOL,
  MILITIA,
  MUSCLEMAN,
  MUSICIAN,
  MUSICIAN_B,
  OLDMAN,
  PIONEER,
  RAILMAN,
  WORKER,
  WORKER_B,
} from './cast/ch13'
import { RED, bow, crowdMass, drum, flag, flute, helicon, lorry, paperFlag, slogan, stick, texN, texT, tourer, trumpet, wbox } from './parts/parade'
import { rod } from './parts/shapes'

const D2R = Math.PI / 180
const INK = '#1c1915'
const PAPER = '#efe6d0'
const LIT = ['night']

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))
const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const turnTo = (fx: number, fz: number, tx: number, tz: number) => Math.atan2(tx - fx, tz - fz) / D2R

class Cue {
  n = 0
  next(): number {
    return ++this.n
  }
  live(id: number): boolean {
    return id === this.n
  }
}

// ───────────── размеры ─────────────

/** Фасады — в плоскости z = FZ; задний тротуар — от FZ до SZ; мостовая — до передней бровки CZ. */
const FZ = -8
const SZ = -5.6
const CZ = 7.2
/** Тупик между домами (днём Полесов гонит туда музработников, ночью ведёт концессионеров к проходным дворам). */
const LANE = { x0: 5.6, x1: 9.6, z1: -19 }
/** Ворота-арка, из которых выбегают хозяйки. */
const GATE = { x: -1.2, w: 3.0, h: 3.4 }
/** Трибуны. */
const TRIB = { x: -17.2, z: -4.2, w: 6, d: 2.4, h: 1.5 }

// ───────────── фактуры ─────────────

/** Булыжная мостовая: окатанные камни рядами. */
function cobbleTex(): THREE.CanvasTexture {
  return canvasTex('md-cobble', 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#4a443c'
    ctx.fillRect(0, 0, w, h)
    const rows = 16
    const rh = h / rows
    for (let r = 0; r < rows; r++) {
      let x = (r % 2) * 14 - 20
      while (x < w + 20) {
        const sw = 22 + rnd() * 16
        const k = 0.75 + rnd() * 0.5
        const c = Math.round(132 * k)
        ctx.fillStyle = `rgb(${c},${Math.round(c * 0.95)},${Math.round(c * 0.86)})`
        ctx.beginPath()
        ctx.ellipse(x + sw / 2, r * rh + rh / 2, sw / 2 - 1.5, rh / 2 - 2, (rnd() - 0.5) * 0.3, 0, Math.PI * 2)
        ctx.fill()
        ctx.fillStyle = 'rgba(255,248,230,0.12)'
        ctx.beginPath()
        ctx.ellipse(x + sw / 2 - 3, r * rh + rh / 2 - 3, sw / 4, rh / 5, 0, 0, Math.PI * 2)
        ctx.fill()
        x += sw
      }
    }
    speckle(ctx, w, h, rnd, 3000, 0.1)
  })
}

function flagstoneTex(): THREE.CanvasTexture {
  return canvasTex('md-flags', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#8a8478'
    ctx.fillRect(0, 0, w, h)
    for (let y = 0; y < h; y += 64)
      for (let x = 0; x < w; x += 64) {
        const k = 0.86 + rnd() * 0.24
        const c = Math.round(150 * k)
        ctx.fillStyle = `rgb(${c},${Math.round(c * 0.96)},${Math.round(c * 0.9)})`
        ctx.fillRect(x + 2, y + 2, 60, 60)
      }
    speckle(ctx, w, h, rnd, 1500, 0.12)
  })
}

/** Нарисованное колесо паровоза на фанерном боку: красные спицы, обод. */
function locoSideTex(): THREE.CanvasTexture {
  return canvasTex('md-loco-side', 1024, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#5a8a52'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = 'rgba(30,40,26,0.5)'
    ctx.lineWidth = 3
    for (let x = 0; x < w; x += 128) {
      ctx.beginPath()
      ctx.moveTo(x, 0)
      ctx.lineTo(x, h)
      ctx.stroke()
    }
    // три пары движущих колёс с дышлом
    for (let i = 0; i < 3; i++) {
      const cx = 220 + i * 230
      const cy = h * 0.6
      const r = 92
      ctx.fillStyle = '#1e1e1c'
      ctx.beginPath()
      ctx.arc(cx, cy, r, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = RED
      ctx.beginPath()
      ctx.arc(cx, cy, r - 14, 0, Math.PI * 2)
      ctx.fill()
      ctx.strokeStyle = '#1e1e1c'
      ctx.lineWidth = 9
      for (let s = 0; s < 10; s++) {
        const a = (s / 10) * Math.PI * 2
        ctx.beginPath()
        ctx.moveTo(cx, cy)
        ctx.lineTo(cx + Math.cos(a) * (r - 14), cy + Math.sin(a) * (r - 14))
        ctx.stroke()
      }
      ctx.fillStyle = '#d9c896'
      ctx.beginPath()
      ctx.arc(cx, cy, 18, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.fillStyle = '#c9b77e'
    ctx.fillRect(200, h * 0.6 - 8, 500, 16)
    ctx.fillStyle = '#efe6d0'
    ctx.font = "700 46px 'Oswald Variable', 'Arial Narrow', sans-serif"
    ctx.fillText('ДА ЗДРАВСТВУЕТ ТРАНСПОРТ!', 40, 54)
    speckle(ctx, w, h, rnd, 2000, 0.1)
  })
}

// ───────────── дома ─────────────

interface Facade {
  g: THREE.Group
  windows: THREE.Mesh[]
}

/**
 * Каменный дом: оштукатуренный фасад с окнами по этажам, карнизы, кровля. x0 — левый край, w — ширина,
 * floors — этажей; holes — проёмы первого этажа [x, ширина, высота] (ворота, двери лавок).
 */
function house(k: Kit, x0: number, w: number, floors: number, color: string, o: { holes?: [number, number, number][]; sign?: { text: string[]; w: number; x: number }; bal?: boolean; z?: number } = {}): Facade {
  const z = o.z ?? FZ
  const g = k.group(x0, 0, z)
  const fh = 3.3
  const H = floors * fh + 0.6
  const pm = texT(k, plaster(color, { worn: 0.6, key: `md-${color}` }), [4, 4], { rough: 0.95 })
  const holes: [number, number, number, number][] = []
  const winW = 1.1
  const winH = 1.7
  const n = Math.max(2, Math.floor(w / 2.6))
  const step = w / n
  for (let f = 0; f < floors; f++)
    for (let i = 0; i < n; i++) {
      const wx = step * (i + 0.5) - winW / 2
      if (f === 0 && o.holes?.some(([hx, hw]) => Math.abs(hx - (wx + winW / 2)) < hw / 2 + 0.7)) continue
      holes.push([wx, 0.9 + f * fh, winW, winH])
    }
  for (const [hx, hw, hh] of o.holes ?? []) holes.push([hx - hw / 2, 0.12, hw, hh])
  wall(k, w, H, pm, 0, 0, 0, holes, { parent: g, thick: 0.35 })
  // тёмная глубина за проёмами
  k.box(w - 0.2, H - 0.2, 0.1, k.mat('#2a2622', { rough: 1 }), w / 2, 0.1, -0.9, { parent: g })
  const trim = k.mat('#d8cfba', { rough: 0.9 })
  const windows: THREE.Mesh[] = []
  for (const [hx, hy, hw, hh] of holes) {
    if (hy < 0.5) continue
    windowUnit(k, hw, hh, hx, hy, -0.12, { parent: g, frame: trim, cols: 2, rows: 3, depth: 0.08 })
    // наличник-сандрик над окном
    k.box(hw + 0.3, 0.12, 0.16, trim, hx + hw / 2, hy + hh + 0.12, 0.06, { parent: g })
    // ночью светится не всякое окно
    if (k.rnd() < 0.4) windows.push(k.litPane(hw - 0.06, hh - 0.06, hx + hw / 2, hy + hh / 2, -0.14, LIT, { parent: g, color: '#f0c070' }))
  }
  // междуэтажные пояса, карниз, цоколь
  for (let f = 1; f < floors; f++) k.box(w + 0.1, 0.16, 0.2, trim, w / 2, f * fh + 0.2, 0.06, { parent: g })
  k.box(w + 0.4, 0.4, 0.6, trim, w / 2, H - 0.1, 0.1, { parent: g })
  k.box(w + 0.05, 0.6, 0.12, k.mat('#6a645a', { rough: 1 }), w / 2, 0, 0.06, { parent: g })
  // кровля
  const tin = texN(k, roofTin('#56584f'), Math.max(1, w / 6), 1.5, { rough: 0.7, metal: 0.25 })
  roof(k, w, 9, 2.0, tin, 0, H + 0.2, 0.2, { parent: g, over: 0.3 })
  k.box(w, 2.2, 9, k.mat('#4a4640', { rough: 1 }), w / 2, H - 0.2, -4.6, { parent: g })
  if (o.bal) {
    // балкон второго этажа с кованой решёткой
    const bx = w / 2
    k.box(2.4, 0.12, 0.9, trim, bx, fh + 0.85, 0.45, { parent: g })
    const iron = k.mat('#2a2826', { rough: 0.6, metal: 0.4 })
    k.box(2.4, 0.04, 0.04, iron, bx, fh + 1.85, 0.88, { parent: g })
    for (let i = 0; i <= 12; i++) k.box(0.02, 0.9, 0.02, iron, bx - 1.2 + i * 0.2, fh + 0.97, 0.88, { parent: g, cast: false })
  }
  if (o.sign) {
    const tex = signTex(`md-sign-${o.sign.text.join('-')}`, o.sign.w * 1.4, 0.8, o.sign.text.map((t, i) => ({ text: t, size: i === 0 && o.sign!.text.length > 1 ? 0.2 : 0.38, color: PAPER, ls: 0.12 })), { bg: INK, border: '#c8b88a', worn: 0.4 })
    k.box(o.sign.w + 0.1, 0.62, 0.06, k.mat('#3a2f26'), o.sign.x, fh - 0.62, 0.05, { parent: g })
    k.plane(o.sign.w, 0.52, k.mat('#ffffff', { map: tex, rough: 0.85 }), o.sign.x, fh - 0.31, 0.09, { parent: g })
  }
  k.bake(g)
  return { g, windows }
}

/** Улица: дома по заднему краю, тупик, мостовая, тротуары, тумбы, фонари, провода, деревья. */
function street(k: Kit): { lamps: THREE.Mesh[] } {
  // мостовая и тротуары
  const cob = texN(k, cobbleTex(), 120 / 3.2, 40 / 3.2, { rough: 0.9 })
  k.plane(120, 40, cob, 0, 0, 4, { rx: -90, receive: true })
  const fs = flagstoneTex()
  wbox(k, 120, 0.16, FZ - SZ < 0 ? SZ - FZ : 2.4, texT(k, fs, [1.6, 1.6], { rough: 0.95 }), 0, 0, (FZ + SZ) / 2, { cast: false })
  wbox(k, 120, 0.16, 5.6, texT(k, fs, [1.6, 1.6], { rough: 0.95 }), 0, 0, CZ + 2.8, { cast: false })
  const curb = k.mat('#7a7468', { rough: 0.9 })
  k.box(120, 0.2, 0.18, curb, 0, 0, SZ + 0.05, { cast: false })
  k.box(120, 0.2, 0.18, curb, 0, 0, CZ + 0.05, { cast: false })
  // тупик: мостовая уходит между домами, в конце — стена с аркой в проходной двор
  const laneG = k.group()
  k.plane(LANE.x1 - LANE.x0, -LANE.z1 + FZ, texN(k, cobbleTex(), 1.2, 3.4, { rough: 0.9 }), (LANE.x0 + LANE.x1) / 2, 0.012, (FZ + LANE.z1) / 2, { rx: -90, parent: laneG })
  const pm = texT(k, plaster('#9a9082', { worn: 0.9, key: 'md-lane' }), [4, 4], { rough: 1 })
  wall(k, -LANE.z1 + FZ, 6.4, pm, LANE.x0, 0, FZ, [], { parent: laneG, thick: 0.3, ry: 90 })
  wall(k, -LANE.z1 + FZ, 6.4, pm, LANE.x1 + 0.3, 0, FZ, [], { parent: laneG, thick: 0.3, ry: 90 })
  wall(k, LANE.x1 - LANE.x0, 5.2, pm, LANE.x0, 0, LANE.z1, [[1.0, 0, 2.0, 2.8]], { parent: laneG, thick: 0.4 })
  k.extrude(
    Array.from({ length: 13 }, (_, i) => {
      const a = Math.PI * (i / 12)
      return [LANE.x0 + 2.0 + Math.cos(a) * 1.0, 2.8 + Math.sin(a) * 0.5] as [number, number]
    }),
    0.42,
    k.mat('#2a2622', { rough: 1 }),
    0,
    0,
    LANE.z1 + 0.01,
    { parent: laneG },
  )
  // за аркой — двор: сарай, поленница, бельё
  const yd = k.group(LANE.x0 + 2.0, 0, LANE.z1 - 5, { parent: laneG })
  k.box(5, 2.6, 3, k.mat('#5a4a36', { rough: 1 }), -1, 0, -1.6, { parent: yd })
  for (let i = 0; i < 4; i++) k.box(2.2, 0.26, 0.6, k.mat('#8a6a46', { rough: 1 }), 1.6, i * 0.26, 0.4, { parent: yd })
  k.plane(8, 12, k.mat('#3a342c', { rough: 1 }), 0, 0.02, 1, { parent: yd, rx: -90 })
  k.bake(laneG)
  // дома: ворота-арка, лавки, учреждения
  house(k, -32, 9.2, 2, '#b8a88a', { sign: { text: ['ЧАСОВАЯ МАСТЕРСКАЯ'], w: 5, x: 4.6 }, holes: [[4.6, 1.3, 2.4]] })
  house(k, -22.8, 8.4, 3, '#9aa29a', { bal: true, holes: [[2.5, 1.2, 2.4]] })
  house(k, -14.4, 10.6, 2, '#c4b496', { sign: { text: ['СТАРГОРОДСКИЙ', 'ГУБПРОФСОВЕТ'], w: 6.4, x: 5.3 }, holes: [[5.3, 1.4, 2.6]] })
  house(k, -3.8, 9.4, 2, '#b4a88e', { holes: [[GATE.x + 3.8, GATE.w, GATE.h]] })
  house(k, LANE.x1 + 0.3, 9.4, 3, '#c2a07a', { bal: true, sign: { text: ['КООПЕРАТИВ «ТРУДОВИК»'], w: 6.4, x: 4.7 }, holes: [[4.7, 1.4, 2.6]] })
  house(k, LANE.x1 + 9.7, 10, 2, '#bcae92', { sign: { text: ['ПИВНАЯ'], w: 3.4, x: 3 }, holes: [[3, 1.2, 2.4], [7.4, 1.2, 2.4]] })
  house(k, 5.6 - 0.2 - 8.0, 0.01, 1, '#b4a88e')
  // дом слева от тупика (угол)
  house(k, -3.8 + 9.4, LANE.x0 - (-3.8 + 9.4), 2, '#a4988a', {})
  house(k, LANE.x1 + 19.7, 12, 2, '#aaa088', {})
  house(k, LANE.x1 + 31.7, 9, 2, '#b6a07c', { sign: { text: ['ГОСТИНИЦА «СОРБОННА»'], w: 6, x: 4.5 } })
  house(k, LANE.x1 + 40.7, 14, 3, '#9aa094', {})
  house(k, 36, 10, 2, '#b4a486', { z: 18 })
  house(k, 46, 12, 2, '#a8a08c', { z: 18 })
  // ворота-арка с распахнутыми створками
  const gx = GATE.x
  const arch = k.group(gx, 0, FZ + 0.05)
  const leaf = texT(k, plaster('#5a4630', { worn: 1, key: 'md-leaf' }), [2, 2], { rough: 1 })
  for (const s of [-1, 1]) k.box(0.08, GATE.h - 0.1, GATE.w / 2, leaf, s * (GATE.w / 2 + 0.05), 0, GATE.w / 4 + 0.1, { parent: arch, ry: s * 8 })
  k.bake(arch)
  // тумбы с афишами, фонарные столбы
  const iron = k.mat('#2a2826', { rough: 0.55, metal: 0.45 })
  const lamps: THREE.Mesh[] = []
  for (const x of [-26, 3.4, 15.6, 27]) {
    k.cyl(0.08, 0.12, 4.4, iron, x, 0.16, SZ + 0.5, { seg: 10 })
    k.box(0.8, 0.06, 0.06, iron, x + 0.35, 4.4, SZ + 0.5, {})
    k.cyl(0.18, 0.12, 0.42, k.mat('#efe6c8', { rough: 0.3, transparent: true, opacity: 0.85 }), x + 0.7, 4.0, SZ + 0.5, { seg: 8, cast: false })
    const bulb = k.ball(0.12, k.mat('#e8e0c8', { rough: 0.3 }), x + 0.7, 4.18, SZ + 0.5, { cast: false })
    lamps.push(bulb)
  }
  for (const x of [-20.5, 19]) {
    k.cyl(0.55, 0.55, 2.4, k.mat('#8a8070', { rough: 0.9 }), x, 0.16, SZ + 0.9, { seg: 16 })
    const poster = signTex(`md-tumba-${x}`, 4, 2.2, [{ text: 'КИНО «ГИГАНТ»', size: 0.42, color: INK }, { text: '1 МАЯ — ВЕЧЕР', size: 0.3, color: RED }, { text: 'ДЛЯ ВСЕХ ТРУДЯЩИХСЯ', size: 0.24, color: INK }], { bg: '#e8dcc0', worn: 0.4 })
    const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.565, 0.565, 1.5, 20, 1, true, -0.9, 1.8), k.mat('#ffffff', { map: poster, rough: 0.9 }))
    cyl.position.set(x, 1.4, SZ + 0.9)
    k.root.add(cyl)
    k.cyl(0.62, 0.62, 0.12, k.mat('#5a5448'), x, 2.56, SZ + 0.9, { seg: 16 })
  }
  // флаги и полотнища на домах
  for (const [x, y] of [[-27, 5.2], [-18.6, 8.4], [-9.0, 5.2], [1.0, 5.2], [14.6, 8.4], [24.5, 5.2]] as const) flag(k, x, y, FZ + 0.25, { h: 1.6, w: 1.2, fh: 0.8, rz: -35, ry: 90 })
  slogan(k, 'md-1', ['ДА ЗДРАВСТВУЕТ 1 МАЯ!'], 8.6, 0.9, -9.1, 3.6, FZ + 0.3, {})
  slogan(k, 'md-2', ['ПРОЛЕТАРИИ ВСЕХ СТРАН, СОЕДИНЯЙТЕСЬ!'], 9, 0.8, 14.4, 7.6, FZ + 0.3, {})
  // полотнище поперёк улицы на тросе
  const ropeM = k.mat('#3a3630', { rough: 0.9 })
  rod(k, [-30, 7.6, FZ + 0.4], [-30, 7.6, CZ + 2.2], 0.012, ropeM)
  slogan(k, 'md-3', ['ВСЕ — НА ОТКРЫТИЕ ТРАМВАЯ!'], 8, 0.9, 22, 6.2, 1.2, { sag: 0.25, wave: true })
  for (const [x, z] of [[18, SZ + 0.3], [26, SZ + 0.3]] as const) k.cyl(0.06, 0.08, 7, iron, x, 0.16, z, { seg: 8 })
  rod(k, [18, 6.6, SZ + 0.3], [26, 6.6, SZ + 0.3], 0.012, ropeM)
  // провода и деревья
  for (const dy of [0, 0.4]) wire(k, [-60, 8.6 - dy, SZ + 0.2], [60, 8.6 - dy, SZ + 0.2], 1.4)
  for (const [x, z, h, s] of [[-24, SZ + 1.4, 7.5, 3], [10.6, SZ + 1.4, 8, 5], [33, SZ + 1.4, 7, 9]] as const) tree(k, x, z, h, '#3a2f26', s)
  return { lamps }
}

/** Праздничные трибуны: дощатые помосты в кумаче. */
function tribunes(k: Kit): THREE.Group {
  const g = k.group(TRIB.x, 0, TRIB.z)
  const wood = k.mat('#7a6446', { rough: 0.9 })
  const cloth = k.mat(RED, { rough: 0.85 })
  const { w, d, h } = TRIB
  for (const sx of [-w / 2 + 0.1, 0, w / 2 - 0.1]) for (const sz of [-d / 2 + 0.1, d / 2 - 0.1]) k.box(0.12, h, 0.12, wood, sx, 0, sz, { parent: g })
  k.box(w, 0.08, d, wood, 0, h, 0, { parent: g })
  k.box(w + 0.04, h - 0.05, 0.03, cloth, 0, 0.02, d / 2 + 0.02, { parent: g })
  for (const s of [-1, 1]) k.box(0.03, h - 0.05, d, cloth, s * (w / 2 + 0.02), 0.02, 0, { parent: g })
  // скамьи для президиума — пустые
  for (const sz of [-0.6, 0.2]) k.box(w - 0.6, 0.06, 0.32, wood, 0, h + 0.45, sz, { parent: g })
  for (const sz of [-0.6, 0.2]) for (const sx of [-2.4, 0, 2.4]) k.box(0.06, 0.45, 0.06, wood, sx, h, sz, { parent: g })
  // перила в кумаче, флаги по углам, лозунг
  k.box(w, 0.06, 0.06, wood, 0, h + 1.0, d / 2 - 0.05, { parent: g })
  k.box(w, 0.9, 0.025, cloth, 0, h + 0.08, d / 2 - 0.03, { parent: g })
  for (const s of [-1, 1]) k.box(0.06, 1.0, d, wood, s * (w / 2 - 0.03), h, 0, { parent: g })
  k.bake(g)
  for (const s of [-1, 1]) flag(k, TRIB.x + s * (w / 2 - 0.1), h + 0.95, TRIB.z + d / 2 - 0.05, { h: 2.2, w: 1.1, fh: 0.7, phase: s })
  slogan(k, 'md-trib', ['МИР ХИЖИНАМ — ВОЙНА ДВОРЦАМ'], w - 0.2, 0.45, TRIB.x, h + 0.55, TRIB.z + d / 2 + 0.03, {})
  // лестница
  for (let i = 0; i < 5; i++) k.box(1.0, 0.05, 0.3, wood, TRIB.x + w / 2 + 0.6, (i + 1) * (h / 5.5), TRIB.z + d / 2 - 0.2 - i * 0.3, {})
  return g
}

// ───────────── машины шествия ─────────────

/** Грузовик, на который надет «зеленый фанерный паровоз серии „Щ“». Носом к +X. */
function locoTruck(k: Kit, x: number, z: number): { root: THREE.Group; cab: V3 } {
  const t = lorry(k, { x, z, sides: 0, cab: false })
  const g = k.group(0, 0, 0, { parent: t.root })
  const green = k.mat('#5a8a52', { rough: 0.7 })
  const dark = k.mat('#2a3a28', { rough: 0.7 })
  const side = k.mat('#ffffff', { map: locoSideTex(), rough: 0.8, side: THREE.DoubleSide })
  // фанерные бока до земли — прячут колёса грузовика
  for (const s of [-1, 1]) {
    const p = k.plane(5.6, 1.4, side, 1.4, 0.82, s * 1.0, { parent: g, ry: s < 0 ? 180 : 0 })
    p.castShadow = true
  }
  // котёл, дымовая коробка, труба, сухопарник
  k.cyl(0.62, 0.62, 3.0, green, 2.3, 1.95, 0, { parent: g, rz: 90, seg: 18 })
  for (const bx of [1.3, 2.3, 3.3]) k.cyl(0.64, 0.64, 0.06, k.mat('#c9a24a', { rough: 0.4, metal: 0.6 }), bx, 1.95, 0, { parent: g, rz: 90, seg: 18, cast: false })
  k.cyl(0.66, 0.66, 0.1, dark, 3.86, 1.95, 0, { parent: g, rz: 90, seg: 18 })
  k.cyl(0.18, 0.24, 0.9, dark, 3.4, 2.5, 0, { parent: g, seg: 12 })
  k.cyl(0.28, 0.2, 0.18, dark, 3.4, 3.38, 0, { parent: g, seg: 12 })
  k.ball(0.26, green, 2.3, 2.55, 0, { parent: g, scale: [1, 0.8, 1] })
  // лоб: красная звезда и литера «Щ»
  const star = k.extrude(
    Array.from({ length: 10 }, (_, i) => {
      const r = i % 2 ? 0.14 : 0.34
      const a = Math.PI / 2 + (i / 10) * Math.PI * 2
      return [Math.cos(a) * r, Math.sin(a) * r] as [number, number]
    }),
    0.04,
    k.mat(RED, { rough: 0.5 }),
    3.94,
    1.95,
    0,
    { parent: g, ry: 90 },
  )
  star.castShadow = false
  const plate = signTex('md-sch', 1.2, 1.2, [{ text: 'Щ', size: 0.8, color: PAPER, serif: true }], { bg: INK, border: '#c9a24a', worn: 0.2 })
  k.plane(0.42, 0.42, k.mat('#ffffff', { map: plate, rough: 0.6 }), 3.92, 1.0, 0, { parent: g, ry: 90 })
  // скотосбрасыватель
  k.extrude([[0, 0], [0.7, 0], [0, 0.55]], 1.6, k.mat('#3a3a36', { rough: 0.6, metal: 0.3 }), 3.95, 0.1, 0.8, { parent: g, ry: 90 })
  // будка машиниста с окнами — из неё кричат железнодорожники
  const cabM = k.mat('#4a7a44', { rough: 0.7 })
  k.box(0.08, 2.3, 2.0, cabM, 0.1, 1.15, 0, { parent: g })
  for (const s of [-1, 1]) {
    k.box(1.7, 0.85, 0.06, cabM, -0.75, 1.15, s * 1.0, { parent: g })
    k.box(1.7, 0.55, 0.06, cabM, -0.75, 2.9, s * 1.0, { parent: g })
    k.box(0.3, 0.9, 0.06, cabM, -0.15, 2.0, s * 1.0, { parent: g })
    k.box(0.3, 0.9, 0.06, cabM, -1.45, 2.0, s * 1.0, { parent: g })
  }
  k.box(2.0, 0.08, 2.3, dark, -0.7, 3.45, 0, { parent: g })
  k.box(0.08, 2.3, 2.0, cabM, -1.6, 1.15, 0, { parent: g })
  k.bake(g)
  flag(k, 0, 3.5, 0.85, { parent: t.root, h: 1.4, w: 0.9, fh: 0.55, ry: 180, phase: 2 })
  return { root: t.root, cab: [x - 0.75, 1.4, z] }
}

/** Грузовик с детьми; на бортах — «СТАРКОМХОЗ» или «МЕЛЬСТРОЙ». */
function kidsTruck(k: Kit, x: number, z: number, name: string): { root: THREE.Group; bed: THREE.Group } {
  const t = lorry(k, { x, z, color: name === 'СТАРКОМХОЗ' ? '#4a5246' : '#52504a', sides: 0.5 })
  const board = signTex(`md-${name}`, 3.4, 0.5, [{ text: name, size: 0.34, color: PAPER, ls: 0.24 }], { bg: RED, worn: 0.2 })
  for (const s of [-1, 1]) {
    const p = k.plane(3.0, 0.4, k.mat('#ffffff', { map: board, rough: 0.8 }), 0, 0.27, s * 0.985, { parent: t.bed, ry: s < 0 ? 180 : 0 })
    p.castShadow = false
  }
  // гирлянда флажков на шесте
  rod(k, [-1.7, 0, 0], [-1.7, 1.9, 0], 0.025, k.mat('#5a4632'), t.bed)
  flag(k, -1.7, 1.9, 0, { parent: t.bed, h: 0.9, w: 0.8, fh: 0.5, phase: x })
  return { root: t.root, bed: t.bed }
}

/** «Чучело английского министра Чемберлена»: фрак, монокль, цилиндр — на шесте над толпой. */
function chamberlain(k: Kit, x: number, z: number): { g: THREE.Group; hat: THREE.Group } {
  const g = k.group(x, 0, z)
  const wood = k.mat('#6a5038', { rough: 0.9 })
  rod(k, [0, 0, 0], [0, 2.6, 0], 0.035, wood, g)
  const body = k.group(0, 2.3, 0, { parent: g })
  const black = k.mat('#18171a', { rough: 0.8 })
  // фрак с фалдами, белая манишка, полосатые брюки болтаются
  k.cyl(0.32, 0.26, 1.0, black, 0, 0, 0, { parent: body, seg: 12 })
  k.box(0.22, 0.6, 0.04, k.mat('#efe8d8', { rough: 0.8 }), 0, 0.36, 0.27, { parent: body })
  for (const s of [-1, 1]) {
    k.box(0.16, 0.7, 0.06, black, s * 0.14, -0.6, -0.2, { parent: body, rx: 10 })
    k.cyl(0.07, 0.06, 0.95, k.mat('#5a5a60', { rough: 0.8 }), s * 0.12, -1.05, 0, { parent: body, seg: 8 })
    k.cyl(0.06, 0.05, 0.7, black, s * 0.36, 0.3, 0, { parent: body, rz: s * 110, seg: 8 })
  }
  // голова: длинный нос, монокль, усики
  const head = k.group(0, 1.25, 0, { parent: body })
  k.ball(0.26, k.mat('#e4cdb4', { rough: 0.8 }), 0, 0, 0, { parent: head, scale: [0.9, 1.1, 0.95] })
  k.cyl(0.035, 0.06, 0.24, k.mat('#d8a890', { rough: 0.8 }), 0, -0.02, 0.24, { parent: head, rx: 80, seg: 8 })
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.008, 6, 18), k.mat('#c9a24a', { metal: 0.8, rough: 0.3 }))
  ring.position.set(0.09, 0.06, 0.24)
  head.add(ring)
  k.box(0.16, 0.025, 0.02, black, 0, -0.1, 0.25, { parent: head })
  // цилиндр
  const hat = k.group(0, 0.2, 0, { parent: head })
  k.cyl(0.32, 0.32, 0.03, black, 0, 0, 0, { parent: hat, seg: 18 })
  k.cyl(0.19, 0.2, 0.5, black, 0, 0.02, 0, { parent: hat, seg: 18 })
  k.cyl(0.205, 0.205, 0.07, k.mat('#3a3436', { rough: 0.6 }), 0, 0.06, 0, { parent: hat, seg: 18, cast: false })
  // табличка на шесте
  const plate = signTex('md-chamb', 3, 0.7, [{ text: 'ЧЕМБЕРЛЕН', size: 0.42, color: INK, ls: 0.16 }], { bg: '#e8dcc0', border: INK, worn: 0.3 })
  k.plane(0.9, 0.22, k.mat('#ffffff', { map: plate, rough: 0.8 }), 0, 1.6, 0.05, { parent: g })
  return { g, hat }
}

// ───────────── люди ─────────────

const STAND: Pose = { legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], sit: false, lean: 0, twist: 0, bow: 0 }
const PLAY: [number, number, number, number] = [60, -18, 90, -30]
const UP: [number, number, number, number] = [150, 14, 26, 0]
const WAVE: [number, number, number, number] = [150, 22, 30, 0]
const DRUM: [number, number, number, number] = [40, -16, 70, -30]
const POINT: [number, number, number, number] = [86, 30, 6, 0]
const HAMMER_UP: [number, number, number, number] = [170, 4, 30, 0]
const HAMMER_DOWN: [number, number, number, number] = [110, 2, 20, 0]

function follow(view: View3D, v: View3D): void {
  view.at = [...v.at] as V3
  view.w = v.w
  view.h = v.h
  view.yaw = v.yaw ?? 0
  view.pitch = v.pitch ?? 4
}

/** Убрать тени у второстепенных кукол (дальний план, дети на грузовиках) — меньше работы видеокарте. */
function noShadow(d: Doll): Doll {
  d.root.traverse((o) => {
    if ((o as THREE.Mesh).isMesh) o.castShadow = false
  })
  return d
}

const HORSE: BeastLook = { kind: 'horse', coat: '#3a2c22', mane: '#16110d' }
const HORSE_B: BeastLook = { kind: 'horse', coat: '#6a5040', mane: '#2a1e14' }

function people(k: Kit): void {
  let clock = 0
  k.anim((t) => (clock = t))
  let parade = false

  // ═════ Полесов ═════
  const pol = doll(k, POLESOV, -22, 5, STAND)
  k.talker('polesov', pol)
  pol.root.visible = false
  let polSt = ''
  const polCue = new Cue()
  const PV: Record<string, View3D> = {
    run: { at: [-15.4, 1.2, 3.8], w: 12, h: 5, pitch: 6 },
    look: { at: [-13.6, 1.3, 1.6], w: 6, h: 3.2, pitch: 4 },
    watch: { at: [5.0, 1.3, -4.4], w: 4.2, h: 2.5, pitch: 4 },
    shout: { at: [6.6, 1.3, -4.2], w: 4.2, h: 2.5, pitch: 4 },
    push: { at: [-1.6, 1.3, 3.2], w: 5, h: 2.8, pitch: 4 },
    follow: { at: [-3, 1.4, 2.2], w: 12, h: 5.4, pitch: 6 },
    greet: { at: [6.4, 1.3, -1.2], w: 4.4, h: 2.6, pitch: 4 },
    lead: { at: [7.6, 1.5, -12], w: 6, h: 4, pitch: 6 },
    '': { at: [6.6, 1.3, -4.2], w: 4.2, h: 2.5, pitch: 4 },
  }

  // ═════ конные милиционеры у пустых трибун ═════
  const horses = [HORSE, HORSE_B].map((look, i) => {
    const b = beast(k, look, TRIB.x - 1.6 + i * 3.4, TRIB.z + 2.9)
    b.root.rotation.y = (i ? 200 : -20) * D2R
    const r = doll(k, MILITIA, 0.05, 0, { turn: -90, armL: [40, -10, 40, -10], armR: [40, -10, 40, -10] }, { parent: b.root })
    r.root.position.y = 0.72
    const base = r.pelvis.children[0]
    if (base) base.scale.set(1.05, 0.34, 1.05)
    return b
  })
  void horses

  // ═════ оркестр у ворот (к девяти часам) ═════
  const band = [WORKER, WORKER_B, WORKER, WORKER_B].map((look, i) => {
    const d = doll(k, look, -9.2 + (i % 2) * 0.9, SZ + 0.6 + Math.floor(i / 2) * 0.85, { ...STAND, turn: 10 + i * 5, armL: PLAY, armR: PLAY })
    if (i === 1) helicon(k, d.torso, look.h / 1.75)
    else if (i === 3) {
      drum(k, 0.3, 0.32, { parent: d.torso, y: 0.12, z: 0.3, rx: 90 })
      stick(k, d.armR.c)
    } else trumpet(k, d.armR.c, look.h / 1.75)
    return d
  })

  // ═════ хозяйки из ворот ═════
  const wives = [HOUSEWIFE, TOWNSWOMAN].map((look) => doll(k, look, GATE.x, FZ + 0.6, STAND))
  let wivesOn = false
  const wivesCue = new Cue()

  // ═════ шествие ═════
  const P: Doll[] = []
  const add = (d: Doll) => {
    P.push(d)
    return d
  }
  // железнодорожники и втиснувшиеся между ними музработники
  const rail: Doll[] = []
  for (const [x, z] of [[-5.6, 0.6], [-5.6, 1.6], [-4.6, 1.1], [1.6, 0.8], [1.6, 1.8], [2.6, 1.3]] as const) rail.push(add(doll(k, RAILMAN, x, z, { ...STAND, turn: 90 })))
  const mus: Doll[] = []
  for (const [x, z, flutey] of [[-3.3, 0.6, 1], [-2.4, 1.6, 0], [-1.6, 0.7, 1], [-0.6, 1.5, 0]] as const) {
    const look: DollLook = flutey ? MUSICIAN : MUSICIAN_B
    const d = add(doll(k, look, x, z, { ...STAND, turn: 90 - (flutey ? 0 : 160), armL: [70, -24, 100, -40], armR: [70, -24, 100, -40] }))
    flute(k, d.armR.c, look.h / 1.75, !flutey)
    mus.push(d)
  }
  // паровоз «Щ» на грузовике — наскакивает сзади; в будке — кричащие железнодорожники
  const loco = locoTruck(k, -12.2, 1.1)
  const shouters = [RAILMAN, RAILMAN].map((look, i) => add(doll(k, look, -12.9 + i * 0.8, 1.1 + (i ? 0.35 : -0.35), { ...STAND, turn: 90, armR: i ? [120, -10, 30, 0] : ARMS.down })))
  for (const d of shouters) d.root.position.y = 1.1
  k.talker('loco', shouters[0])
  k.talker('loco', shouters[1])
  // грузовики с детьми
  const truckA = kidsTruck(k, 6.6, 4.2, 'СТАРКОМХОЗ')
  const truckB = kidsTruck(k, 17.6, -0.7, 'МЕЛЬСТРОЙ')
  const kids: Doll[] = []
  const kidFlags: THREE.Group[] = []
  for (const tr of [truckA, truckB]) {
    const spots: [number, number, DollLook][] = [
      [-1.2, 0.68, KID_SMALL],
      [0.0, 0.7, KID_GIRL],
      [1.2, 0.66, KID_SMALL],
      [-1.2, -0.68, KID_GIRL],
      [0.6, -0.66, KID_SMALL],
      [-0.4, 0.0, KID_TALL],
      [0.8, 0.05, KID_TALL],
    ]
    for (const [bx, bz, look] of spots) {
      const d = add(noShadow(doll(k, look, bx, bz, { ...STAND, turn: bz > 0.3 ? 10 : bz < -0.3 ? 170 : 40, armL: ARMS.down, armR: WAVE }, { parent: tr.bed })))
      kidFlags.push(paperFlag(k, d.armR.c, look.h / 1.75))
      kids.push(d)
    }
  }
  // пионеры с барабанами и допризывники
  const pioneers: Doll[] = []
  for (let i = 0; i < 4; i++) {
    const d = add(doll(k, PIONEER, -10.6 + (i % 2) * 0.8, 4.4 + Math.floor(i / 2) * 0.8, { ...STAND, turn: 90, armL: DRUM, armR: DRUM }))
    if (i < 3) {
      drum(k, 0.17, 0.16, { parent: d.torso, y: 0.04, z: 0.24, rx: 70 })
      stick(k, d.armR.c, 0.8)
      stick(k, d.armL.c, 0.8)
    } else flag(k, 0, 0, 0, { parent: d.armR.c, h: 1.2, w: 0.6, fh: 0.4 })
    pioneers.push(d)
  }
  const conscripts: Doll[] = []
  for (let i = 0; i < 4; i++) conscripts.push(add(doll(k, CONSCRIPT, -7.6 + (i % 2) * 0.9, 4.4 + Math.floor(i / 2) * 0.85, { ...STAND, turn: 90, bow: -10, armL: ARMS.down, armR: ARMS.down })))
  // затор: качают старичка (или активиста); потом — Полесова
  const TOSS: V3 = [-2.6, 0, 4.6]
  const tossers = [WORKER, ACTIVIST, WORKER_B, CITIZEN].map((look, i) => {
    const a = (i / 4) * Math.PI * 2 + 0.4
    const x = TOSS[0] + Math.cos(a) * 0.95
    const z = TOSS[2] + Math.sin(a) * 0.62
    return add(doll(k, look, x, z, { ...STAND, turn: turnTo(x, z, TOSS[0], TOSS[2]), armL: UP, armR: UP }))
  })
  const flyer = k.group(TOSS[0], 0, TOSS[2])
  const oldman = doll(k, OLDMAN, 0, 0, { ...STAND, armL: [100, 30, 40, 0], armR: [100, 30, 40, 0] }, { parent: flyer })
  const polFly = doll(k, POLESOV, 0, 0, { ...STAND, armL: WAVE, armR: WAVE }, { parent: flyer })
  // чучело Чемберлена и рабочий с картонным молотом
  const ch = chamberlain(k, 10.2, -0.4)
  ;[WORKER, WORKER_B].map((look, i) => add(doll(k, look, 10.2 + (i ? 0.5 : -0.5), -0.4 + (i ? 0.4 : -0.3), { ...STAND, turn: 90, armL: [150, 6, 10, 0], armR: [150, 6, 10, 0] })))
  const muscle = add(doll(k, MUSCLEMAN, 11.6, 0.4, { ...STAND, turn: -60, armL: [40, 10, 20, 0], armR: HAMMER_UP }))
  const hammer = k.group(0, -0.05, 0.02, { parent: muscle.armR.c })
  k.cyl(0.025, 0.025, 1.0, k.mat('#c8b48a', { rough: 0.8 }), 0, -0.6, 0, { parent: hammer, seg: 6, cast: false })
  k.box(0.32, 0.22, 0.22, k.mat('#a89878', { rough: 0.9 }), 0, -1.1, 0, { parent: hammer })
  // автомобиль с тремя комсомольцами во фраках
  const car = tourer(k, { color: '#3e4440', x: 13.0, z: 3.9, plate: 'СТ-1' })
  const driver = add(doll(k, WORKER_B, 14.9, 3.66, { sit: true, seat: 0.62, turn: 90, armL: [56, -10, 40, -20], armR: [56, -10, 40, -20] }))
  const kom: Doll[] = []
  for (const [x, z] of [[13.2, 3.68], [13.2, 4.15], [14.3, 4.1]] as const) {
    const d = add(doll(k, KOMSOMOL, x, z, { sit: true, seat: 0.66, turn: 90, armL: ARMS.lap, armR: ARMS.lap }))
    // белые перчатки
    for (const hand of [d.armL.c, d.armR.c]) k.ball(0.05, k.mat('#f4f0e6', { rough: 0.6 }), 0, -0.034, 0.006, { parent: hand, cast: false })
    kom.push(d)
  }
  void driver
  // девушки поют; Альхен с бантом среди служащих собеса
  const girls = [GIRL, GIRL_B, GIRL].map((look, i) => add(doll(k, look, 0.9 + i * 0.75, 5.7 + (i % 2) * 0.25, { ...STAND, turn: 100, armL: i ? [20, 30, 20, 0] : ARMS.down, armR: i < 2 ? [20, 30, 20, 0] : ARMS.down })))
  const alkhen = add(doll(k, ALKHEN, 4.4, -0.6, { ...STAND, turn: 110, armL: ARMS.back, armR: ARMS.back, head: [-10, 6, 12] }))
  const s = ALKHEN.h / 1.75
  bow(k, 0, 0.3 * s, 0.13 * s + 0.03, 0.34, alkhen.torso)
  const sobes = [CITIZEN, CITIZENESS].map((look, i) => add(doll(k, look, 3.5 + i * 1.9, -1.1 + i * 0.9, { ...STAND, turn: 95, armL: ARMS.down, armR: ARMS.down })))
  // физкультурники
  const athletes: Doll[] = []
  for (let i = 0; i < 6; i++) athletes.push(add(doll(k, ATHLETE, 19.2 + (i % 3) * 0.9, 3.7 + Math.floor(i / 3) * 0.9, { ...STAND, turn: 90, armL: ARMS.down, armR: ARMS.down })))
  // зрители на тротуаре — кричат комсомольцам
  const watchers = [TOWNSMAN, TOWNSWOMAN, CITIZEN, HOUSEWIFE, TOWNSMAN].map((look, i) => add(doll(k, look, 11.4 + i * 0.8, SZ - 0.9 + (i % 2) * 0.4, { ...STAND, turn: 170 + i * 5, armL: ARMS.down, armR: i === 0 ? WAVE : ARMS.down })))
  k.talker('crowd', watchers[0])
  // дальняя толпа: тротуары, хвост шествия
  const massSpots: [number, number, number?][] = []
  for (let i = 0; i < 30; i++) massSpots.push([-30 + i * 1.1 + Math.sin(i * 2.3) * 0.3, SZ - 1.0 - (i % 3) * 0.55])
  for (let i = 0; i < 30; i++) massSpots.push([-28 + i * 1.7 + Math.sin(i) * 0.4, CZ + 3.0 + (i % 2) * 0.8])
  for (let i = 0; i < 26; i++) massSpots.push([24 + (i % 9) * 1.15 + Math.sin(i) * 0.3, 0.2 + Math.floor(i / 9) * 1.5])
  for (let i = 0; i < 18; i++) massSpots.push([-28 + (i % 6) * 0.9, 0.6 + Math.floor(i / 6) * 1.1])
  const mass = crowdMass(k, massSpots, { coats: ['#4a4a46', '#5a5448', '#6a6458', '#3e3a36', '#7a7268', '#e2dccb'], arms: 6, flags: 1 })
  const procession = [loco.root, truckA.root, truckB.root, ch.g, car.root, flyer, mass]

  // ═════ ночь: концессионеры и Полесов ═════
  const ostap = doll(k, OSTAP_DANDY, -16, 3, STAND)
  const ipp = doll(k, IPPOLIT_BALD_COAT, -16.8, 3.4, STAND)
  k.talker('ostap', ostap)
  k.talker('ipp', ipp)
  ostap.root.visible = ipp.root.visible = false
  let conSt = ''
  const conCue = new Cue()

  // ═════ флаги ═════
  let toss = ''
  let tossT0 = 0
  k.flagHooks.push((f) => {
    parade = f.parade === '1'
    for (const d of P) d.root.visible = parade
    for (const o of procession) o.visible = parade
    for (const d of band) d.root.visible = f.band === '1' || parade
    // хозяйки
    const w = f.wives === '1'
    for (const d of wives) d.root.visible = w
    if (w && !wivesOn) {
      const id = wivesCue.next()
      wives.forEach((d, i) => {
        d.place(GATE.x - 0.4 + i * 0.8, FZ + 0.4, 180).set({ ...STAND, armL: [30, -10, 60, -20], armR: [30, -10, 60, -20], bow: 10 })
        void d.wait(i * 0.6).then(() => (wivesCue.live(id) ? d.walkTo(GATE.x - 2 + i * 3.6, SZ + 1.4, 1.5) : undefined))
      })
    }
    wivesOn = w
    // качают
    const tk = f.polesov === 'toss' ? 'polesov' : f.toss === 'old' ? 'old' : ''
    flyer.visible = parade && tk !== ''
    oldman.root.visible = tk === 'old'
    polFly.root.visible = tk === 'polesov'
    for (const d of tossers) d.root.visible = parade
    if (tk !== toss) tossT0 = clock
    toss = tk
    // Полесов
    const ps = f.polesov ?? ''
    pol.root.visible = ps !== '' && ps !== 'toss' && ps !== 'gone'
    follow(def.views.polesov, PV[ps] ?? PV[''])
    if (ps !== polSt) {
      polSt = ps
      const id = polCue.next()
      const live = () => polCue.live(id)
      switch (ps) {
        case 'run':
          // «выскочил на улицу и помчался к центру»
          pol.place(-20.5, 5.0, 90).set({ ...STAND, bow: 14, armL: [50, -10, 80, -20], armR: [50, -10, 80, -20] })
          void pol.walkTo(-13.8, 2.2, 2.2).then(() => (live() ? pol.pose({ turn: 200, bow: 0, armL: ARMS.down, armR: ARMS.down }, 0.6) : undefined))
          break
        case 'look':
          pol.place(-13.8, 2.2, 200).set({ ...STAND, armL: ARMS.back, armR: ARMS.back, head: [0, -6, 0] })
          break
        case 'watch':
          // у края мостовой возле тупика: смотрит, как музработники путаются среди железнодорожников
          pol.place(5.2, -4.5, -70).set({ ...STAND, armL: ARMS.back, armR: ARMS.back, head: [-10, -4, 0], bow: 4 })
          break
        case 'shout':
          // «Конечно же, вам сюда, в тупик надо сворачивать!»
          pol.place(6.9, -4.4, -110).set({ ...STAND, armR: POINT, armL: [120, -10, 30, 0], bow: 6 })
          break
        case 'push':
          pol.place(-1.4, 3.4, 150).set({ ...STAND, bow: 18, armL: [70, -20, 40, 0], armR: [70, -20, 40, 0] })
          void pol.walkTo(-2.2, 4.0, 0.4)
          break
        case 'follow':
          pol.place(-19, 2.6, 90).set({ ...STAND, armL: ARMS.down, armR: ARMS.down, bow: 6 })
          void pol.walkTo(3.6, 1.0, 0.75)
          break
        case 'greet':
          pol.place(5.6, -1.0, 100).set({ ...STAND, armL: ARMS.down, armR: [40, -6, 30, 0], bow: 8, head: [0, 6, 0] })
          break
        case 'lead':
          pol.place(6.8, -3.2, 180).set({ ...STAND, armL: ARMS.down, armR: [60, 10, 20, 0] })
          void pol.walkTo(7.4, -12, 0.7).then(() => (live() ? pol.walkTo(7.6, LANE.z1 + 0.3, 0.7) : undefined))
          break
      }
    }
    // концессионеры ночью
    const os = f.ostap ?? ''
    ostap.root.visible = ipp.root.visible = os !== ''
    if (os !== conSt) {
      conSt = os
      const id = conCue.next()
      const live = () => conCue.live(id)
      switch (os) {
        case 'walk':
          ostap.place(-15, 1.2, 90).set({ ...STAND, armL: ARMS.down, armR: ARMS.down })
          ipp.place(-15.8, 1.7, 90).set({ ...STAND, armL: ARMS.back, armR: ARMS.back })
          void ostap.walkTo(7.0, -0.4, 0.75)
          void ipp.walkTo(6.4, 0.3, 0.75)
          break
        case 'stop':
          ostap.place(7.6, -0.6, -80).set({ ...STAND, armL: ARMS.down, armR: ARMS.down })
          ipp.place(6.9, -0.1, -100).set({ ...STAND, armL: ARMS.front, armR: ARMS.front, bow: 4 })
          break
        case 'step':
          // «Остап выдвинул правое плечо и подошел к слесарю-интеллигенту»
          ostap.place(7.6, -0.6, -80).set({ ...STAND, armL: ARMS.down, armR: ARMS.down, twist: -18 })
          void ostap.walkTo(6.6, -0.95, 0.5).then(() => (live() ? ostap.pose({ turn: -100, twist: -14, armR: [20, -10, 90, -60] }, 0.5) : undefined))
          ipp.place(6.9, -0.1, -110).set({ ...STAND, armL: ARMS.front, armR: ARMS.front, bow: 6 })
          break
        case 'go':
          ostap.place(6.6, -0.95, 180)
          ipp.place(6.9, -0.1, 180)
          void ostap.wait(1.4).then(() => (live() ? ostap.walkTo(7.2, -12.6, 0.75) : undefined)).then(() => (live() ? ostap.walkTo(7.4, LANE.z1 + 0.6, 0.75) : undefined))
          void ipp.wait(2.2).then(() => (live() ? ipp.walkTo(8.0, -12.8, 0.72) : undefined)).then(() => (live() ? ipp.walkTo(8.0, LANE.z1 + 0.9, 0.72) : undefined))
          break
      }
    }
  })

  // ═════ движения ═════
  let lastT = 0
  k.anim((t) => {
    const dt = t - lastT
    lastT = t
    void dt
    // оркестр
    band.forEach((d, i) => {
      if (!d.root.visible) return
      d.v.bow = -3 + Math.sin(t * 4.5 + i) * 2
      d.v.headX = -6 + Math.sin(t * 3 + i * 0.7) * 3
      if (i === 3) d.v.armR0 = 50 + Math.max(0, Math.sin(t * 7)) * 30
    })
    if (!parade) return
    // музработники дуют, железнодорожники оглядываются
    mus.forEach((d, i) => {
      d.v.headX = -6 + Math.sin(t * 2.4 + i) * 4
      d.v.lean = Math.sin(t * 1.1 + i) * 2
    })
    rail.forEach((d, i) => (d.v.headY = Math.sin(t * 0.5 + i) * 30))
    // паровоз «наскакивает» на музработников
    const jolt = Math.max(0, Math.sin(t * 0.9)) ** 6
    loco.root.position.x = -12.2 + jolt * 0.55
    shouters.forEach((d, i) => {
      d.root.position.x = -12.9 + i * 0.8 + jolt * 0.55
      d.v.armR0 = i ? 120 + Math.sin(t * 6) * 30 : d.v.armR0
      if (Math.sin(t * 2.2 + i) > 0) d.say(0.3)
    })
    // дети машут флажками и подпрыгивают
    kids.forEach((d, i) => {
      d.v.armR0 = 150 + Math.sin(t * 5 + i * 1.7) * 20
      d.v.armR1 = 22 + Math.sin(t * 3 + i) * 10
      d.root.position.y = Math.abs(Math.sin(t * 4 + i * 0.9)) * 0.05
    })
    // пионеры бьют в барабаны
    pioneers.forEach((d, i) => {
      if (i === 3) return
      const q = Math.sin(t * 9 + i)
      d.v.armR0 = DRUM[0] + Math.max(0, q) * 30
      d.v.armL0 = DRUM[0] + Math.max(0, -q) * 30
    })
    // допризывники стараются в ногу: разом переваливаются, грудь колесом
    conscripts.forEach((d) => {
      d.v.lean = Math.sin(t * 4.6) * 5
      d.v.bow = -10 + Math.abs(Math.sin(t * 4.6)) * 2
    })
    // качают
    if (toss) {
      const period = 1.25
      const q = ((t - tossT0) % period) / period
      flyer.position.y = 1.3 + Math.sin(q * Math.PI) * (toss === 'polesov' ? 1.8 : 1.4)
      flyer.rotation.set(-1.2 + Math.sin(t * 1.7) * 0.15, 0, Math.sin(t * 1.3) * 0.25)
      if (toss === 'polesov') {
        // «Полесов дергал ногами, как паяц»
        polFly.v.armL0 = 140 + Math.sin(t * 13) * 40
        polFly.v.armR0 = 140 + Math.sin(t * 13 + 2) * 40
        polFly.v.lean = Math.sin(t * 11) * 14
      } else {
        // «Старички причитали бабьими голосами»
        oldman.v.armL0 = oldman.v.armR0 = 100 + Math.sin(t * 7) * 20
        oldman.say(0.3)
      }
      const c = 1 - Math.sin(q * Math.PI)
      tossers.forEach((p, i) => {
        p.v.armL0 = p.v.armR0 = lerp(110, 165, c) + Math.sin(i) * 4
      })
    }
    // молот бьёт Чемберлена по цилиндру
    const hq = (t * 0.8) % 1
    const down = hq > 0.55 && hq < 0.7 ? (hq - 0.55) / 0.15 : hq >= 0.7 ? 1 - (hq - 0.7) / 0.3 : 0
    for (let c2 = 0; c2 < 4; c2++) muscle.v['armR' + c2] = lerp(HAMMER_UP[c2] ?? 0, HAMMER_DOWN[c2] ?? 0, clamp(down, 0, 1))
    ch.hat.scale.y = hq > 0.68 && hq < 0.8 ? 0.82 : 1
    ch.g.rotation.z = Math.sin(t * 1.4) * 0.04
    // комсомольцы сконфуженно поглядывают на толпу
    kom.forEach((d, i) => {
      d.v.headY = -40 + Math.sin(t * 0.7 + i * 2) * 25
      d.v.headX = 10 + Math.sin(t * 0.5 + i) * 6
    })
    // девушки поют; Альхен гнусит
    girls.forEach((d, i) => {
      d.v.headZ = Math.sin(t * 1.8 + i * 0.6) * 8
      if (Math.sin(t * 2 + i) > -0.4) d.say(0.3)
    })
    alkhen.v.headZ = 12 + Math.sin(t * 0.8) * 4
    if (Math.sin(t * 1.3) > 0) alkhen.say(0.4)
    void sobes
    // физкультурники по команде: разом руки вверх — и кричат
    const cmd = (t * 0.6) % 1
    const up = cmd < 0.45 ? 1 : 0
    athletes.forEach((d) => {
      d.v.armL0 = d.v.armR0 = lerp(4, 170, up)
      d.v.armL1 = d.v.armR1 = up ? 10 : 3.5
      if (up && cmd < 0.25) d.say(0.2)
    })
    // зрители кричат «Васька!»
    watchers[0].v.armR0 = 150 + Math.sin(t * 6) * 20
    watchers.forEach((d, i) => (d.v.headY = Math.sin(t * 0.6 + i) * 20))
  })
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  // раннее утро: низкое солнце слева, длинные тени, пусто
  morning: {
    sky: ['#9ab0c0', '#d4d6cc', '#f2e2c0'],
    sun: { dir: [-0.8, 0.38, 0.46], color: '#ffe2b8', power: 3.0 },
    hemi: { sky: '#c8d4dc', ground: '#6a5a48', power: 1.05 },
    fog: { color: '#e4dac4', density: 0.0085 },
    exposure: 1.25,
    sat: 0.44,
    disc: { pos: [-190, 46, -150], r: 7, color: '#fff2d8', glow: 0.6 },
    clouds: { color: '#fff6e6', opacity: 0.4 },
    vignette: 0.35,
  },
  // «Было тесно, шумно и жарко»
  day: {
    sky: ['#8aa8bc', '#cdd4cc', '#efe4c6'],
    sun: { dir: [-0.42, 0.8, 0.44], color: '#fff0d0', power: 3.5 },
    hemi: { sky: '#d6e0e2', ground: '#7a6a54', power: 1.2 },
    fog: { color: '#ddd6c2', density: 0.007 },
    exposure: 1.25,
    sat: 0.46,
    disc: { pos: [-90, 90, -220], r: 8, color: '#fff7de', glow: 0.55 },
    clouds: { color: '#fffaf0', opacity: 0.5 },
    vignette: 0.32,
  },
  // ночь после праздника: «все закрыто»
  night: {
    sky: ['#03060a', '#0a121a', '#18242e'],
    sun: { dir: [0.4, 0.62, 0.66], color: '#a8bed4', power: 0.75 },
    hemi: { sky: '#3a5064', ground: '#101418', power: 0.9 },
    fog: { color: '#0c141a', density: 0.012 },
    exposure: 1.6,
    sat: 0.32,
    disc: { pos: [70, 60, -220], r: 6, color: '#e6eef4', glow: 0.45 },
    stars: 0.9,
    lit: true,
    ink: '#04070a',
    paper: '#d4dadf',
    vignette: 0.66,
  },
}

const def: Scene3D = {
  id: 'mayday',
  title: 'Центр Старгорода',
  fov: 30,
  shadow: { center: [0, 1, 0], size: 26 },
  cast: [
    POLESOV, ALKHEN, OSTAP_DANDY, IPPOLIT_BALD_COAT, TOWNSMAN, TOWNSWOMAN, MILITIA, MUSICIAN, MUSICIAN_B, RAILMAN, KID_SMALL, KID_GIRL, KID_TALL,
    PIONEER, CONSCRIPT, OLDMAN, ACTIVIST, WORKER, WORKER_B, CITIZEN, CITIZENESS, MUSCLEMAN, KOMSOMOL, GIRL, GIRL_B, ATHLETE, HOUSEWIFE,
  ],
  beasts: [HORSE, HORSE_B],
  defaultTime: 'day',
  times,
  build(k) {
    const S = street(k)
    tribunes(k)
    people(k)
    // ночные фонари: свет в стекле и два пятна света
    const on = k.glow('#ffe2a0')
    const off = k.mat('#e8e0c8', { rough: 0.3 })
    const halo = new THREE.SpriteMaterial({ map: softDisc('#ffd890'), transparent: true, opacity: 0.6, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })
    const halos = S.lamps.map((b) => {
      const s = new THREE.Sprite(halo)
      s.scale.set(1.8, 1.8, 1)
      s.position.copy(b.position)
      k.root.add(s)
      return s
    })
    k.lamp(4.0, 4.0, SZ + 0.9, '#ffd89a', 34, 18, LIT)
    k.lamp(16.2, 4.0, SZ + 0.9, '#ffd89a', 30, 18, LIT)
    // фонарь над аркой в проходной двор
    const archLamp = k.ball(0.12, off, LANE.x0 + 2.0, 3.8, LANE.z1 + 0.5, { cast: false })
    k.lamp(LANE.x0 + 2.0, 3.6, LANE.z1 + 1.4, '#ffd08a', 16, 12, LIT)
    k.timed.push((_t, lit) => {
      for (const b of S.lamps) b.material = lit ? on : off
      archLamp.material = lit ? on : off
      for (const s of halos) s.visible = lit
    })
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(def.hotspots)) k.ball(0.06, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
  },
  views: {
    wide: { at: [0, 4.2, 0], w: 44, h: 16, pitch: 6 },
    run: { at: [-15.4, 1.2, 3.8], w: 12, h: 5, pitch: 6 },
    tribune: { at: [-16.8, 2.0, -3.4], w: 9, h: 5, pitch: 5 },
    band: { at: [-8.8, 1.3, -4.6], w: 5.4, h: 3.0, pitch: 6 },
    gate: { at: [GATE.x - 0.4, 1.7, -6.4], w: 7.6, h: 4.2, pitch: 6 },
    column: { at: [-2.4, 1.3, 1.2], w: 9.6, h: 4.2, pitch: 8 },
    loco: { at: [-10.0, 1.9, 1.1], w: 8, h: 4.2, pitch: 6 },
    polesov: { at: [4.8, 1.3, -1.9], w: 4.0, h: 2.4, pitch: 4 },
    kids: { at: [8.4, 1.8, 3.6], w: 9.6, h: 4.6, pitch: 8 },
    drums: { at: [-9.2, 1.2, 4.8], w: 6.4, h: 3.2, pitch: 6 },
    jam: { at: [-2.6, 2.0, 4.6], w: 5.4, h: 4.0, pitch: 4 },
    toss: { at: [-2.6, 2.2, 4.6], w: 5, h: 4.2, pitch: 4 },
    chamberlain: { at: [10.6, 2.6, -0.2], w: 5.4, h: 4.8, pitch: 4 },
    komsomol: { at: [14.4, 1.3, 3.9], w: 6.0, h: 3.0, pitch: 6 },
    crowd: { at: [13.0, 1.4, SZ - 0.6], w: 5.0, h: 2.8, pitch: 4 },
    girls: { at: [1.7, 1.35, 5.8], w: 3.6, h: 2.2, pitch: 4 },
    alkhen: { at: [4.4, 1.4, -0.6], w: 3.0, h: 2.0, pitch: 4 },
    bow: { at: [4.42, 1.3, -0.5], w: 1.0, h: 0.7, yaw: 18, pitch: 2 },
    athletes: { at: [20.1, 1.4, 4.1], w: 6.0, h: 3.0, pitch: 6 },
    route: { at: [24, 2.4, 2.4], w: 16, h: 6.6, yaw: -42, pitch: 6 },
    night: { at: [0, 2.6, 0], w: 26, h: 10, pitch: 6 },
    ipp: { at: [6.8, 1.45, -0.1], w: 2.6, h: 1.8, yaw: -12, pitch: 4 },
    ostap: { at: [7.3, 1.45, -0.7], w: 2.6, h: 1.8, yaw: 12, pitch: 4 },
    yards: { at: [7.6, 1.6, -14.5], w: 6, h: 4, pitch: 6 },
  },
  hotspots: {
    tribune: [TRIB.x, TRIB.h + 0.6, TRIB.z + 1.2],
    loco: [-8.3, 1.95, 1.1],
    chamberlain: [10.2, 3.9, -0.4],
    bow: [4.42, 1.3, -0.4],
  },
}

export const mayday3d: Scene3D = def
