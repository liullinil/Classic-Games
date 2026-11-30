// Парк «Цветник» в Пятигорске — в объёме (глава XXXVI «Вид на малахитовую лужу»; сюда же вернётся глава XXXVIII:
// «ему пришлось выступить около «Цветника» в качестве бывшего попечителя учебного округа»).
// «За вход в «Цветник» взяли десять копеек. В «Цветнике» было много музыки, много веселых людей и очень мало цветов.
// Симфонический оркестр исполнял в белой раковине «Пляску комаров». В Лермонтовской галерее продавали нарзан.
// Нарзаном торговали в киосках и вразнос»; «Под ногами гуляющих трещал гравий… Тень Лермонтова незримо витала над
// гражданами, вкушавшими мацони на веранде буфета»; «В буфете, освещенном лампами, сидел голубой воришка Альхен».
//
// Зритель смотрит из +Z в −Z; через весь парк вдоль X идёт гравийная аллея (z ≈ 0):
//   слева (x ≈ −19) — вход: белые столбы, чугунная арка с надписью «ЦВЕТНИК», будка кассы «ВХОД 10 КОП.»;
//   в глубине слева (x ≈ −5, z ≈ −13) — белая раковина на эстраде, в ней симфонический оркестр с пюпитрами;
//   в глубине справа (x ≈ 12, z ≈ −13) — Лермонтовская галерея: чугун и стекло, высокие арочные окна,
//     в открытых дверях — стойка с нарзаном;
//   у аллеи — киоск «НАРЗАН», клумбы, в которых «очень мало цветов», скамьи, фонари;
//   впереди слева (x ≈ −6, z ≈ 2.6) — белая акация, под ней просит подаяние Ипполит Матвеевич;
//   впереди справа (x ≈ 15, z ≈ 4.5) — веранда буфета под полосатым тентом, с лампами; за столиком — Альхен и Сашхен;
//   слева впереди — «тощая аллея» (z ≈ 7): по ней ночью Эллочка тащит Эрнеста Павловича; справа — скамья парочки.
//
// Время: evening (воскресный вечер, приезд) · dusk (шестой день, вечер: зажглись фонари) · night (чудный мрак)
//   · day (гл. XXXVIII: Киса просит у «Цветника» с утра до вечера).
// Флаги:
//   pair  = gate | walk | stand        — Остап и Киса при входе, на аллее, у киоска (гл. XXXVI, приезд)
//   ipp   = acacia | up | go            — Киса-нищий под акацией (шляпа в руке, медяки); поднял лицо; побрёл к источнику
//   crowd = 1 — гуляющие (светлая толпа катится по аллее мимо акации и обратно)
//   band  = play | pack — оркестр играет / «музыканты складывали свои пюпитры»
//   iznur = ask | run — Изнуренков прыгает перед Кисой / убегает, мелькая ляжками
//   elka  = walk — Эллочка с Эрнестом Павловичем в аллее; buffet = 1 — Альхен с Сашхен в буфете
//   lovers = 1 — влюблённая парочка в тощей аллее
// Виды: wide, gate, shell, band, pack, gallery, kiosk, pair, acacia, coins, gravel, crowd, veranda, iznurrun, alley,
//   buffet, alkhen, sashkhen, shashlyk, lovers; говорящие ostap, ipp, iznur, ellochka — следуют за куклой (liveViews).
// (Разработка: ?hotdbg — красные бусины на местах меток.)

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Arm, type Doll, type DollLook, type Pose } from '../../../src/stage3d/doll'
import type { Flags, Kit, V3 } from '../../../src/stage3d/kit'
import { canvasTex, plaster, roofTin, signTex, speckle, stains } from '../../../src/stage3d/textures'
import { ALKHEN, ELLOCHKA_OUT, ERNEST } from './cast'
import { SASHKHEN } from './cast/ch08'
import { IPP_BEGGAR, IPP_RAGGED_HAT, IZNUR_WHITE, KASSIRSHA, KURORT_M, KURORT_W, LOVERS, MUSICIAN, NARZAN_GIRL, OSTAP_DUSTY } from './cast/ch36'
import { hangPlumb } from './parts/luggage'
import { rod } from './parts/shapes'
import { acacia, bench, bush, faceTo, farGround, feltHat, glass, grassTex, gravelTex, lampPost, mountain, poplar, roundTree, slopeTex } from './parts/summer'
import { Cue, inHand } from './parts/town'

const INK = '#1c1915'
const RED = '#c8321f'

// ───────────── размеры ─────────────

/** Аллея: от входа до буфета. */
const AL = { x0: -24, x1: 24, z: 0, half: 1.7 }
const GATE = { x: -19 }
const SHELL = { x: -1.6, z: -13.5, r: 4.6, stage: 0.9 }
const GAL = { x: 14.5, z: -14, w: 17, d: 6, h: 6.4 }
const KIOSK = { x: 5.2, z: -3.4 }
const ACACIA = { x: -6.6, z: 3.1 }
/** Где стоит Киса-нищий: в тени акации, у края аллеи. */
const IPP_SPOT: [number, number] = [-6.0, 2.25]
const VER = { x: 14.5, z: 5.0, w: 7.5, d: 4.2, y: 0.42 }
/** Столик Альхена и Сашхен — ближний к аллее, справа. */
const TABLE: V3 = [VER.x + 1.6, VER.y, VER.z - 0.9]
/** Тощая аллея (ночная): по ней идут Эллочка с Эрнестом. */
const SIDE = { z: 7.2, x0: -18, x1: 2 }
const LOVE_BENCH = { x: 6.5, z: 7.6 }

const STAND: Pose = { legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], sit: false, lean: 0, twist: 0, bow: 0, head: [0, 0, 0], armL: ARMS.down, armR: ARMS.down }
const SITP = (seat: number, more: Pose = {}): Pose => ({ ...STAND, sit: true, seat, armL: ARMS.lap, armR: ARMS.lap, ...more })
const HIP: Arm = [-15, 45, 100, -90]
const REACH: Arm = [62, -4, 30, -10]
const BOW_ARM: Arm = [34, 10, 84, -50]

// ───────────── фактуры и надписи ─────────────

function bedTex(): THREE.CanvasTexture {
  // клумба: голая земля и редкие цветы — «очень мало цветов»
  return canvasTex('tsv-bed', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#5a4a38'
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 10, 0.25, 0.3)
    for (let i = 0; i < 1400; i++) {
      ctx.fillStyle = `rgba(${rnd() < 0.5 ? '30,22,14' : '140,120,90'},${rnd() * 0.25})`
      ctx.fillRect(rnd() * w, rnd() * h, 2, 2)
    }
    for (let i = 0; i < 26; i++) {
      ctx.fillStyle = '#4e6a34'
      ctx.beginPath()
      ctx.arc(rnd() * w, rnd() * h, 3 + rnd() * 4, 0, Math.PI * 2)
      ctx.fill()
    }
  })
}

function awningTex(): THREE.CanvasTexture {
  return canvasTex('tsv-awning', 256, 128, (ctx, w, h, rnd) => {
    for (let i = 0; i < 16; i++) {
      ctx.fillStyle = i % 2 ? '#efe8d6' : RED
      ctx.fillRect((i * w) / 16, 0, w / 16 + 1, h)
    }
    // фестоны
    ctx.fillStyle = 'rgba(0,0,0,0)'
    stains(ctx, w, h, rnd, 6, 0.12, 0.6)
    speckle(ctx, w, h, rnd, 300, 0.06)
  })
}

/** Дуга-проём: прямоугольник со скруглённым верхом (окна галереи). */
function archPts(x0: number, y0: number, w: number, h: number): [number, number][] {
  const pts: [number, number][] = [
    [x0, y0],
    [x0 + w, y0],
  ]
  const r = w / 2
  for (let i = 0; i <= 12; i++) {
    const a = (i / 12) * Math.PI
    pts.push([x0 + r + Math.cos(a) * r, y0 + h - r + Math.sin(a) * r])
  }
  return pts
}

// ───────────── вход ─────────────

function gate(k: Kit): void {
  const g = k.group(GATE.x, 0, 0)
  const white = k.tex(plaster('#ece6d6', { worn: 0.35, key: 'tsv-white' }), [1.5, 1.5], { rough: 0.85 })
  const cap = k.mat('#ddd6c6', { rough: 0.8 })
  const iron = k.mat('#22201d', { rough: 0.5, metal: 0.5 })
  for (const z of [-AL.half - 0.5, AL.half + 0.5]) {
    k.box(0.7, 3.2, 0.7, white, 0, 0, z, { parent: g })
    k.box(0.86, 0.14, 0.86, cap, 0, 3.2, z, { parent: g })
    k.ball(0.2, cap, 0, 3.5, z, { parent: g, seg: 12 })
  }
  // чугунная арка с надписью
  const span = AL.half * 2 + 1.0
  const pts: V3[] = []
  for (let i = 0; i <= 16; i++) {
    const a = (i / 16) * Math.PI
    pts.push([0, 3.3 + Math.sin(a) * 0.8, -Math.cos(a) * span / 2])
  }
  const curve = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)))
  const arc = new THREE.Mesh(new THREE.TubeGeometry(curve, 30, 0.04, 6), iron)
  g.add(arc)
  const sign = signTex('tsv-gate', 3.2, 0.6, [{ text: 'ЦВЕТНИК', size: 0.38, color: '#efe6d0', serif: true, ls: 0.3 }], { bg: '#1c1915', border: '#c9a24a', worn: 0.2, pad: 0.08 })
  k.plane(3.0, 0.56, k.mat('#ffffff', { map: sign, rough: 0.6, side: THREE.DoubleSide }), 0.06, 3.62, 0, { parent: g, ry: 90 })
  // решётка ограды по обе стороны
  for (const s of [-1, 1]) {
    const z0 = s * (AL.half + 0.85)
    const z1 = s * 14
    const len = Math.abs(z1 - z0)
    const mid = (z0 + z1) / 2
    k.box(0.06, 0.06, len, iron, 0, 1.6, mid, { parent: g })
    k.box(0.06, 0.06, len, iron, 0, 0.3, mid, { parent: g })
    for (let z = Math.min(z0, z1); z < Math.max(z0, z1); z += 0.18) k.box(0.025, 1.7, 0.025, iron, 0, 0.2, z, { parent: g, cast: false })
  }
  // будка кассы — внутри ограды, у входа
  const booth = k.group(GATE.x + 1.6, 0, -AL.half - 1.7)
  const boards = k.mat('#7a8a6a', { rough: 0.8 })
  k.box(1.5, 2.3, 1.3, boards, 0, 0, 0, { parent: booth })
  k.box(1.8, 0.12, 1.6, k.mat('#5a4a3a', { rough: 0.7 }), 0, 2.3, 0, { parent: booth })
  k.box(1.6, 0.35, 1.4, roofish(k), 0, 2.42, 0, { parent: booth })
  k.box(0.6, 0.45, 0.02, k.mat('#2a3036', { rough: 0.2, metal: 0.2 }), 0, 1.2, 0.66, { parent: booth })
  k.box(0.7, 0.05, 0.22, k.mat('#6a5a46', { rough: 0.7 }), 0, 1.15, 0.74, { parent: booth })
  const kassa = signTex('tsv-kassa', 1.4, 0.36, [{ text: 'КАССА', size: 0.13, color: INK, ls: 0.2 }, { text: 'ВХОД 10 КОП.', size: 0.1, color: RED, ls: 0.1 }], { bg: '#efe6d0', border: INK, worn: 0.25, pad: 0.06 })
  k.plane(1.3, 0.34, k.mat('#ffffff', { map: kassa, rough: 0.7 }), 0, 1.85, 0.66, { parent: booth })
  k.bake(g)
  k.bake(booth)
}

function roofish(k: Kit): THREE.Material {
  return k.tex(roofTin('#5a6a5c'), [1, 1], { rough: 0.6, metal: 0.2 })
}

// ───────────── раковина с оркестром ─────────────

interface Shell {
  stands: THREE.Group[]
}

function shell(k: Kit): Shell {
  const g = k.group(SHELL.x, 0, SHELL.z)
  const white = k.mat('#efeae0', { rough: 0.6, side: THREE.DoubleSide })
  const rib = k.mat('#ddd6c8', { rough: 0.6 })
  const boards = k.mat('#8a7458', { rough: 0.8 })
  // эстрада
  k.box(SHELL.r * 2 + 1.2, SHELL.stage, SHELL.r + 1.4, k.mat('#d8d0c0', { rough: 0.9 }), 0, 0, -SHELL.r / 2 + 0.7, { parent: g })
  k.box(SHELL.r * 2 + 0.8, 0.05, SHELL.r + 1.0, boards, 0, SHELL.stage, -SHELL.r / 2 + 0.6, { parent: g })
  for (let i = 0; i < 3; i++) k.box(2.4, 0.3, 0.4, k.mat('#d8d0c0', { rough: 0.9 }), 0, i * 0.3, 1.4 + 0.25 - i * 0.4, { parent: g })
  // раковина: четверть сферы, открытая к зрителю, с рёбрами
  const dome = new THREE.Mesh(new THREE.SphereGeometry(SHELL.r, 36, 14, Math.PI, Math.PI, 0, Math.PI / 2), white)
  dome.position.set(0, SHELL.stage + 0.05, 0)
  dome.scale.set(1, 1.15, 0.9)
  dome.castShadow = true
  dome.receiveShadow = true
  g.add(dome)
  // задняя стенка-полукруг внизу (чтобы раковина «стояла»)
  const back = new THREE.Mesh(new THREE.CylinderGeometry(SHELL.r, SHELL.r, 0.3, 36, 1, true, -Math.PI / 2, Math.PI), white)
  back.position.set(0, SHELL.stage + 0.2, 0)
  back.scale.set(1, 1, 0.9)
  g.add(back)
  for (let i = 1; i <= 4; i++) {
    const r = SHELL.r * (1 - i * 0.16)
    const t = new THREE.Mesh(new THREE.TorusGeometry(r, 0.06, 6, 30, Math.PI), rib)
    t.position.set(0, SHELL.stage + 0.05, -0.02)
    t.scale.set(1, 1.15, 1)
    g.add(t)
  }
  const lip = new THREE.Mesh(new THREE.TorusGeometry(SHELL.r, 0.12, 8, 40, Math.PI), rib)
  lip.position.set(0, SHELL.stage + 0.05, 0)
  lip.scale.set(1, 1.15, 1)
  lip.castShadow = true
  g.add(lip)
  // пюпитры
  const iron = k.mat('#1c1a18', { rough: 0.5, metal: 0.4 })
  const paper = k.mat('#efe8d8', { rough: 0.9 })
  const stands: THREE.Group[] = []
  const spots: [number, number][] = [[-2.6, -0.6], [-1.3, -1.6], [0.2, -2.0], [1.6, -1.5], [2.8, -0.6], [0, -0.2]]
  for (const [x, z] of spots) {
    const s = k.group(x, SHELL.stage + 0.05, z, { parent: g, ry: faceTo(x, z, 0, 1.5) })
    k.cyl(0.012, 0.02, 1.05, iron, 0, 0, 0.25, { parent: s, seg: 5 })
    k.box(0.36, 0.26, 0.02, paper, 0, 1.0, 0.27, { parent: s, rx: -30 })
    stands.push(s)
  }
  k.bake(g)
  return { stands }
}

// ───────────── Лермонтовская галерея ─────────────

function gallery(k: Kit): void {
  const g = k.group(GAL.x, 0, GAL.z)
  const iron = k.mat('#d2cdbf', { rough: 0.5, metal: 0.25 })
  const stone = k.tex(plaster('#cfc6b2', { worn: 0.5, key: 'tsv-stone' }), [2, 2], { rough: 0.9 })
  const glassM = k.mat('#9aaeb0', { rough: 0.1, metal: 0.3, transparent: true, opacity: 0.5 })
  const W = GAL.w
  const H = GAL.h
  // цоколь
  k.box(W + 0.4, 0.6, GAL.d + 0.4, stone, 0, 0, 0, { parent: g })
  // фасад из чугуна и стекла: семь арочных пролётов, средний — вход повыше, с фронтоном
  const bays = 7
  const bw = W / bays
  const outline: [number, number][] = [[0, 0], [W, 0], [W, H], [W / 2 + bw / 2, H], [W / 2 + bw / 2, H + 1.2], [W / 2, H + 2.0], [W / 2 - bw / 2, H + 1.2], [W / 2 - bw / 2, H], [0, H]]
  const holes: [number, number][][] = []
  for (let i = 0; i < bays; i++) {
    const mid = i === 3
    holes.push(archPts(i * bw + 0.22, mid ? 0.05 : 0.7, bw - 0.44, mid ? H + 0.4 : H - 1.2))
  }
  const fz = GAL.d / 2
  k.extrude(outline, 0.18, iron, -W / 2, 0.6, fz, { parent: g, holes })
  // переплёты и стёкла в боковых пролётах; в среднем — распахнутые двери
  for (let i = 0; i < bays; i++) {
    const x0 = -W / 2 + i * bw + 0.22
    const w = bw - 0.44
    if (i === 3) continue
    const hh = H - 1.2
    k.plane(w, hh, glassM, x0 + w / 2, 0.6 + 0.7 + hh / 2, fz - 0.12, { parent: g })
    for (let j = 1; j < 3; j++) k.box(0.04, hh - w / 2, 0.06, iron, x0 + (w * j) / 3, 0.6 + 0.7, fz - 0.1, { parent: g })
    for (let j = 1; j < 4; j++) k.box(w, 0.04, 0.06, iron, x0 + w / 2, 0.6 + 0.7 + (j * (hh - w / 2)) / 4, fz - 0.1, { parent: g })
  }
  // стены и кровля: боковые, задняя; двускатная стеклянная крыша с гребнем
  const wallM = k.mat('#c4bfb2', { rough: 0.6, metal: 0.2 })
  k.box(0.18, H, GAL.d, wallM, -W / 2, 0.6, 0, { parent: g })
  k.box(0.18, H, GAL.d, wallM, W / 2, 0.6, 0, { parent: g })
  k.box(W, H, 0.18, k.mat('#8a867a', { rough: 0.8 }), 0, 0.6, -GAL.d / 2 + 0.09, { parent: g })
  const roofM = k.mat('#6f8574', { rough: 0.45, metal: 0.3 })
  for (const s of [-1, 1]) k.box(W + 0.4, 0.08, GAL.d / 2 + 0.6, roofM, 0, 0.6 + H + 0.55, s * (GAL.d / 4 + 0.1), { parent: g, rx: s * 20 })
  const crest = k.mat('#2a2a28', { rough: 0.5, metal: 0.5 })
  for (let x = -W / 2; x <= W / 2 + 0.01; x += 0.5) k.box(0.03, 0.28, 0.03, crest, x, 0.6 + H + 1.05, 0, { parent: g, cast: false })
  // пол внутри и стойка с нарзаном в дверях
  k.box(W - 0.3, 0.02, GAL.d - 0.3, k.mat('#b8ac94', { rough: 0.9 }), 0, 0.6, 0, { parent: g })
  const counter = k.group(0, 0.62, fz - 1.6, { parent: g })
  k.box(2.4, 1.0, 0.6, k.mat('#6a4a32', { rough: 0.6 }), 0, 0, 0, { parent: counter })
  k.box(2.6, 0.05, 0.7, k.mat('#d8d0c0', { rough: 0.4 }), 0, 1.0, 0, { parent: counter })
  const bottle = k.mat('#4a6a5a', { rough: 0.15, metal: 0.2 })
  for (let i = 0; i < 9; i++) {
    k.cyl(0.035, 0.035, 0.24, bottle, -0.9 + i * 0.22, 1.05, -0.12, { parent: counter, seg: 8 })
    k.cyl(0.012, 0.02, 0.08, bottle, -0.9 + i * 0.22, 1.29, -0.12, { parent: counter, seg: 6 })
  }
  for (let i = 0; i < 6; i++) glass(k, counter, -0.7 + i * 0.28, 1.05, 0.18)
  const nz = signTex('tsv-gal-narzan', 1.8, 0.4, [{ text: 'НАРЗАН', size: 0.26, color: '#efe6d0', ls: 0.24 }], { bg: '#24325a', border: '#efe6d0', worn: 0.2, pad: 0.1 })
  k.plane(1.4, 0.32, k.mat('#ffffff', { map: nz, rough: 0.5 }), 0, 0.6 + H - 0.2, fz + 0.12, { parent: g })
  const name = signTex('tsv-gal-name', 6, 0.5, [{ text: 'ЛЕРМОНТОВСКАЯ ГАЛЕРЕЯ', size: 0.3, color: INK, serif: true, ls: 0.12 }], { bg: '#e8e0cc', border: INK, worn: 0.3, pad: 0.05 })
  k.plane(5.6, 0.46, k.mat('#ffffff', { map: name, rough: 0.6 }), 0, 0.6 + H + 0.9, fz + 0.1, { parent: g })
  k.bake(g)
}

// ───────────── киоск, клумбы, буфет ─────────────

function kiosk(k: Kit): void {
  const g = k.group(KIOSK.x, 0, KIOSK.z)
  const green = k.mat('#7a8e6e', { rough: 0.7 })
  const cream = k.mat('#e8e0cc', { rough: 0.7 })
  k.cyl(1.05, 1.1, 1.0, green, 0, 0, 0, { parent: g, seg: 10 })
  k.cyl(1.12, 1.12, 0.06, cream, 0, 1.0, 0, { parent: g, seg: 10 })
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2
    k.box(0.06, 1.2, 0.06, green, Math.sin(a) * 1.02, 1.06, Math.cos(a) * 1.02, { parent: g })
  }
  k.cyl(1.05, 1.05, 0.06, cream, 0, 2.26, 0, { parent: g, seg: 10 })
  const roof = new THREE.Mesh(new THREE.ConeGeometry(1.4, 1.1, 10), k.tex(roofTin('#6a7a6c'), [1, 1], { rough: 0.5, metal: 0.2 }))
  roof.position.set(0, 2.32 + 0.55, 0)
  roof.castShadow = true
  g.add(roof)
  k.ball(0.08, k.mat('#c9a24a', { rough: 0.3, metal: 0.8 }), 0, 3.48, 0, { parent: g, seg: 8 })
  const nz = signTex('tsv-kiosk', 1.4, 0.34, [{ text: 'НАРЗАН', size: 0.22, color: '#efe6d0', ls: 0.22 }], { bg: '#24325a', border: '#efe6d0', worn: 0.2, pad: 0.1 })
  k.plane(1.1, 0.27, k.mat('#ffffff', { map: nz, rough: 0.5 }), 0, 2.0, 1.12, { parent: g })
  // стаканы на прилавке и ящик бутылок
  for (let i = 0; i < 5; i++) glass(k, g, -0.45 + i * 0.22, 1.06, 0.98)
  k.box(0.5, 0.3, 0.35, k.mat('#8a6a46', { rough: 0.8 }), 0.75, 0, 1.25, { parent: g })
  for (let i = 0; i < 6; i++) k.cyl(0.03, 0.03, 0.28, k.mat('#4a6a5a', { rough: 0.15 }), 0.6 + (i % 3) * 0.14, 0.3, 1.18 + Math.floor(i / 3) * 0.14, { parent: g, seg: 6 })
  k.bake(g)
}

function beds(k: Kit): void {
  const g = k.group()
  const curb = k.mat('#d8d0c0', { rough: 0.9 })
  const soil = k.tex(bedTex(), [3, 3], { rough: 1 })
  const flower = [k.mat(RED, { rough: 0.7 }), k.mat('#e8d860', { rough: 0.7 }), k.mat('#f0ece0', { rough: 0.7 })]
  for (const [x, z, r] of [[-11.5, -5.2, 2.2], [0.5, -7.2, 2.6], [8.2, -4.6, 1.8], [-15, 4.6, 1.6]] as const) {
    k.cyl(r + 0.12, r + 0.12, 0.18, curb, x, 0, z, { parent: g, seg: 28 })
    k.cyl(r, r, 0.2, soil, x, 0.0, z, { parent: g, seg: 28 })
    // «очень мало цветов»: три-четыре кустика
    for (let i = 0; i < 4; i++) {
      const a = i * 2.2 + x
      const fx = x + Math.cos(a) * r * 0.5
      const fz = z + Math.sin(a) * r * 0.5
      k.ball(0.14, k.mat('#4e6a34', { rough: 0.9 }), fx, 0.32, fz, { parent: g, seg: 7 })
      for (let j = 0; j < 3; j++) k.ball(0.04, flower[(i + j) % 3], fx + Math.cos(j * 2) * 0.1, 0.44, fz + Math.sin(j * 2) * 0.1, { parent: g, seg: 6, cast: false })
    }
  }
  k.bake(g)
}

interface Veranda {
  lamps: THREE.Mesh[]
  light: THREE.PointLight
}

function veranda(k: Kit): Veranda {
  const g = k.group(VER.x, 0, VER.z)
  const wood = k.mat('#8a6a48', { rough: 0.7 })
  const paint = k.mat('#e4dcc8', { rough: 0.7 })
  const { w, d, y } = VER
  k.box(w, y, d, wood, 0, 0, 0, { parent: g })
  k.box(w + 0.1, 0.04, d + 0.1, k.mat('#a08060', { rough: 0.8 }), 0, y, 0, { parent: g })
  // столбы, перила, тент в красную полосу
  for (const x of [-w / 2 + 0.1, -w / 6, w / 6, w / 2 - 0.1])
    for (const z of [-d / 2 + 0.1, d / 2 - 0.1]) k.box(0.12, 2.6, 0.12, paint, x, y, z, { parent: g })
  for (const z of [d / 2 - 0.1]) {
    k.box(w, 0.06, 0.08, paint, 0, y + 0.9, z, { parent: g })
    for (let x = -w / 2 + 0.3; x < w / 2; x += 0.22) if (Math.abs(x) > 0.6) k.box(0.03, 0.85, 0.03, paint, x, y + 0.05, z, { parent: g, cast: false })
  }
  for (const x of [-w / 2 + 0.1, w / 2 - 0.1]) {
    k.box(0.08, 0.06, d, paint, x, y + 0.9, 0, { parent: g })
    for (let z = -d / 2 + 0.3; z < d / 2; z += 0.22) k.box(0.03, 0.85, 0.03, paint, x, y + 0.05, z, { parent: g, cast: false })
  }
  const aw = k.texN(awningTex(), 4, 1, { rough: 0.9, side: THREE.DoubleSide })
  k.box(w + 0.5, 0.06, d + 0.5, aw, 0, y + 2.6, 0, { parent: g, rx: -3 })
  k.box(w + 0.5, 0.4, 0.03, aw, 0, y + 2.25, d / 2 + 0.25, { parent: g })
  // столики и стулья
  const tableM = k.mat('#efe9da', { rough: 0.7 })
  const chairM = k.mat('#3a2a1e', { rough: 0.5 })
  const tables: [number, number][] = [[TABLE[0] - VER.x, TABLE[2] - VER.z], [-1.8, -0.9], [-1.8, 0.9], [1.6, 0.9]]
  for (const [tx, tz] of tables) {
    k.cyl(0.42, 0.42, 0.04, tableM, tx, y + 0.72, tz, { parent: g, seg: 16 })
    k.cyl(0.04, 0.04, 0.72, chairM, tx, y, tz, { parent: g, seg: 6 })
    k.cyl(0.2, 0.22, 0.03, chairM, tx, y, tz, { parent: g, seg: 10 })
    for (const s of [-1, 1]) {
      const cx = tx + s * 0.62
      k.cyl(0.19, 0.19, 0.04, chairM, cx, y + 0.44, tz, { parent: g, seg: 12 })
      for (const [lx, lz] of [[-0.12, -0.12], [0.12, -0.12], [-0.12, 0.12], [0.12, 0.12]]) k.cyl(0.015, 0.015, 0.44, chairM, cx + lx, y, tz + lz, { parent: g, seg: 5, cast: false })
      rod(k, [cx + s * 0.16, y + 0.46, tz - 0.14], [cx + s * 0.18, y + 0.95, tz - 0.12], 0.015, chairM, g, 5)
      rod(k, [cx + s * 0.16, y + 0.46, tz + 0.14], [cx + s * 0.18, y + 0.95, tz + 0.12], 0.015, chairM, g, 5)
      rod(k, [cx + s * 0.18, y + 0.95, tz - 0.12], [cx + s * 0.18, y + 0.95, tz + 0.12], 0.015, chairM, g, 5)
    }
  }
  // мацони в стаканчиках на дальних столиках
  for (const [tx, tz] of tables.slice(1)) for (let i = 0; i < 2; i++) k.cyl(0.04, 0.035, 0.08, k.mat('#f2eee2', { rough: 0.6 }), tx - 0.15 + i * 0.3, y + 0.76, tz, { parent: g, seg: 8 })
  // вывеска
  const sign = signTex('tsv-buffet', 2.4, 0.5, [{ text: 'БУФЕТ', size: 0.3, color: '#efe6d0', ls: 0.3 }], { bg: '#2a2622', border: '#c9a24a', worn: 0.3, pad: 0.1 })
  k.plane(2.0, 0.42, k.mat('#ffffff', { map: sign, rough: 0.6 }), 0, y + 2.25, d / 2 + 0.28, { parent: g })
  k.bake(g)
  // лампы под тентом
  const lamps: THREE.Mesh[] = []
  const off = k.mat('#e8e0c8', { rough: 0.3 })
  for (const [lx, lz] of [[-1.8, 0], [1.6, 0], [TABLE[0] - VER.x, TABLE[2] - VER.z]] as const) {
    rod(k, [VER.x + lx, y + 2.6, VER.z + lz], [VER.x + lx, y + 2.1, VER.z + lz], 0.006, k.mat('#1c1a18', { rough: 0.6 }))
    k.cyl(0.05, 0.22, 0.14, k.mat('#2a3a2a', { rough: 0.5 }), VER.x + lx, y + 2.0, VER.z + lz, { seg: 12 })
    lamps.push(k.ball(0.07, off, VER.x + lx, y + 1.98, VER.z + lz, { seg: 10, cast: false }))
  }
  const light = new THREE.PointLight(new THREE.Color('#ffd49a'), 8, 12, 1.4)
  light.position.set(TABLE[0], y + 1.9, TABLE[2])
  k.root.add(light)
  const on = k.glow('#ffe6b0')
  k.timed.push((_t, lit) => {
    for (const l of lamps) l.material = lit ? on : off
    light.intensity = lit ? 8 : 0
  })
  return { lamps, light }
}

// ───────────── сад ─────────────

function garden(k: Kit): void {
  const gravel = k.texN(gravelTex('tsv', '#c2b69e'), (AL.x1 - AL.x0) / 2.4, (AL.half * 2) / 2.4, { rough: 1 })
  const lawnTex = grassTex('tsv', '#728048')
  k.plane(80, 60, k.texN(lawnTex, 80 / 4, 60 / 4, { rough: 1 }), 0, 0, -8, { rx: -90, receive: true })
  k.plane(AL.x1 - AL.x0, AL.half * 2, gravel, (AL.x0 + AL.x1) / 2, 0.01, AL.z, { rx: -90, receive: true })
  // тощая аллея и дорожки к раковине, галерее, буфету
  const paths: [number, number, number, number][] = [
    [(SIDE.x0 + SIDE.x1) / 2, SIDE.z, SIDE.x1 - SIDE.x0, 1.2],
    [SHELL.x, -5.5, 2.2, 9.6],
    [GAL.x, -5.6, 2.6, 9.4],
    [VER.x - 3.2, 2.6, 2.0, 3.6],
    [LOVE_BENCH.x - 2, SIDE.z, 9, 1.0],
  ]
  paths.forEach(([x, z, w, d], i) => k.plane(w, d, k.texN(gravelTex('tsv', '#c2b69e'), w / 2.4, d / 2.4, { rough: 1 }), x, 0.006 + i * 0.0015, z, { rx: -90, receive: true }))
  // скамьи вдоль аллеи
  const g = k.group()
  for (const x of [-13, -2.5, 7.5]) bench(k, x, -AL.half - 0.7, 0, { parent: g })
  bench(k, -10, AL.half + 0.7, 180, { parent: g })
  bench(k, LOVE_BENCH.x, LOVE_BENCH.z - 0.05, 0, { parent: g })
  k.bake(g)
  // деревья
  acacia(k, ACACIA.x, ACACIA.z, 7.2, { seed: 4 })
  acacia(k, -14.5, -2.8, 6.2, { seed: 8 })
  acacia(k, 9.5, 2.9, 6.8, { seed: 12 })
  roundTree(k, -12, -9.5, 9, { seed: 2 })
  roundTree(k, 3.5, -10.5, 8.5, { seed: 5 })
  roundTree(k, 23, -8, 10, { seed: 9 })
  roundTree(k, -21, 7.5, 8.5, { seed: 11 })
  poplar(k, -23, -12, 16, { seed: 3 })
  poplar(k, -16, -17, 17, { seed: 6 })
  poplar(k, 22, -17, 17, { seed: 7 })
  poplar(k, 26, -4, 15, { seed: 13 })
  for (const [x, z, r, s] of [[-9, -12, 1.1, 1], [0, -12.5, 1.2, 2], [-20, -4, 1.3, 3], [20, -2.5, 1.1, 4], [-3.5, 8.6, 1.0, 5], [12, 8.8, 1.2, 6]] as const) bush(k, x, z, r, { seed: s })
  // Машук за парком
  mountain(k, -80, -470, 300, 100, { tex: slopeTex('tsv'), seed: 3 })
  farGround(k, 0, -230, 900, 480)
}

// ───────────── люди ─────────────

interface Walker {
  d: Doll
  lane: number
  x0: number
  x1: number
  speed: number
}

function people(k: Kit, views: Record<string, View3D>, S: Shell): void {
  let clock = 0
  k.anim((t) => (clock = t))
  const sOf = (L: DollLook) => L.h / 1.75
  const at = (d: Doll, x: number, z: number, turn: number, pose: Pose, y = 0) => {
    d.place(x, z, turn).set({ ...STAND, ...pose })
    d.root.position.y = y
    d.update(clock, 0)
  }
  // концессионеры при входе (воскресный вечер)
  const ostap = doll(k, OSTAP_DUSTY, GATE.x + 2, 0.4, STAND)
  const ippIn = doll(k, IPP_RAGGED_HAT, GATE.x + 1.2, 0.7, STAND)
  // Киса-нищий под акацией: шляпа тульей вниз — в ней медяки
  const ipp = doll(k, IPP_BEGGAR, IPP_SPOT[0], IPP_SPOT[1], STAND)
  k.talker('ostap', ostap)
  k.talker('ipp', ippIn)
  k.talker('ipp', ipp)
  const sI = sOf(IPP_BEGGAR)
  // шляпа держится тульей вниз, как бы ни была повёрнута рука
  const hatHand = inHand(k, ipp, 'R', 0, -0.08, 0.08)
  const plumb = k.group(0, 0, 0, { parent: hatHand })
  const hat = k.group(0, 0, 0, { parent: plumb, rx: 180 })
  feltHat(k, hat, { s: sI, crumpled: true, color: '#6a5c4e' })
  k.anim(() => hangPlumb(plumb))
  // шляпа тульей вниз: подкладка-«нутро» и медяки поверх неё (в шляпной системе — под полями)
  k.cyl(0.1 * sI, 0.1 * sI, 0.004, k.mat('#2a2018', { rough: 0.9 }), 0, -0.006 * sI, 0, { parent: hat, seg: 14, cast: false })
  const copper = k.mat('#b0703e', { rough: 0.35, metal: 0.75 })
  const silver = k.mat('#c8c8c0', { rough: 0.3, metal: 0.8 })
  for (let i = 0; i < 11; i++) k.cyl(0.014 * sI, 0.014 * sI, 0.004, i % 4 ? copper : silver, Math.sin(i * 2.3) * 0.055 * sI, -0.012 * sI, Math.cos(i * 1.9) * 0.055 * sI, { parent: hat, seg: 8, cast: false, rx: 8 })
  const rubles = k.group(0, -0.016 * sI, 0.02 * sI, { parent: hat })
  k.plane(0.12, 0.06, k.mat('#7a8a5a', { rough: 0.9, side: THREE.DoubleSide }), 0, 0, 0, { parent: rubles, rx: 90, rz: 30 })
  // Изнуренков
  const iznur = doll(k, IZNUR_WHITE, IPP_SPOT[0] + 0.9, IPP_SPOT[1] + 0.3, STAND)
  k.talker('iznur', iznur)
  // Эллочка с Эрнестом Павловичем
  const ella = doll(k, ELLOCHKA_OUT, SIDE.x0, SIDE.z, STAND)
  const ernest = doll(k, ERNEST, SIDE.x0 - 0.9, SIDE.z, STAND)
  k.talker('ellochka', ella)
  // Альхен и Сашхен за столиком
  const alkhen = doll(k, ALKHEN, TABLE[0] - 0.62, TABLE[2], SITP(VER.y + 0.46, { turn: 90 }))
  const sash = doll(k, SASHKHEN, TABLE[0] + 0.62, TABLE[2], SITP(VER.y + 0.46, { turn: -90 }))
  {
    const sS = sOf(SASHKHEN)
    const whisk = k.mat('#3b2a20', { rough: 0.8 })
    for (const s of [-1, 1]) k.ball(0.028 * sS, whisk, s * 0.097 * sS, -0.035 * sS, 0.05 * sS, { parent: sash.head, scale: [0.75, 1.6, 0.9], seg: 10, cast: false })
  }
  // шашлык по-карски, кахетинское № 2, осетрина ещё не подана
  const plate = k.group(TABLE[0] - 0.2, TABLE[1] + 0.76, TABLE[2])
  {
    const china = k.mat('#f2eee6', { rough: 0.3 })
    k.cyl(0.13, 0.1, 0.02, china, 0, 0, 0, { parent: plate, seg: 16 })
    const meat = k.mat('#6a3a22', { rough: 0.6 })
    k.cyl(0.004, 0.004, 0.3, k.mat('#8a8a88', { metal: 0.8, rough: 0.3 }), -0.14, 0.04, 0, { parent: plate, rz: 90, seg: 5, cast: false })
    for (let i = 0; i < 5; i++) k.ball(0.026, meat, -0.1 + i * 0.045, 0.045, 0, { parent: plate, scale: [1, 0.8, 1], seg: 8 })
    k.ball(0.02, k.mat('#e8e0c0', { rough: 0.6 }), 0.05, 0.03, 0.06, { parent: plate, seg: 6 })
    const wine = k.mat('#2a1a1e', { rough: 0.15, metal: 0.2 })
    k.cyl(0.035, 0.035, 0.24, wine, 0.22, 0, -0.1, { parent: plate, seg: 10 })
    k.cyl(0.012, 0.02, 0.09, wine, 0.22, 0.24, -0.1, { parent: plate, seg: 8 })
    const label = signTex('tsv-kaheti', 0.5, 0.36, [{ text: 'КАХЕТИНСКОЕ', size: 0.07, color: INK, serif: true, ls: 0.02 }, { text: '№ 2', size: 0.12, color: RED, serif: true }], { bg: '#efe6d0', border: INK, worn: 0.2, pad: 0.06 })
    k.plane(0.07, 0.07, k.mat('#ffffff', { map: label, rough: 0.7 }), 0.22, 0.1, -0.064, { parent: plate })
    glass(k, plate, 0.1, 0, 0.12, 0.9)
    k.cyl(0.1, 0.08, 0.02, china, 0.5, 0, 0.05, { parent: plate, seg: 16 })
  }
  const skewer = inHand(k, alkhen, 'R', 0, -0.06, 0.05)
  k.cyl(0.004, 0.004, 0.28, k.mat('#8a8a88', { metal: 0.8, rough: 0.3 }), 0, 0.02, 0.08, { parent: skewer, rx: 70, seg: 5, cast: false })
  for (let i = 0; i < 3; i++) k.ball(0.022, k.mat('#6a3a22', { rough: 0.6 }), 0, 0.03 + i * 0.012, 0.12 + i * 0.04, { parent: skewer, seg: 7 })
  // кассирша в окошке будки, продавщица нарзана вразнос
  const kass = doll(k, KASSIRSHA, GATE.x + 1.6, -AL.half - 2.0, { ...STAND, turn: 0, armL: [40, 10, 60, -20], armR: [40, -10, 60, -20] })
  const girl = doll(k, NARZAN_GIRL, KIOSK.x - 2.2, -0.9, { ...STAND, turn: 90, armL: [60, 10, 80, -30], armR: [60, -10, 80, -30] })
  const tray = k.group(0, 0, 0, { parent: girl.torso })
  {
    const s = sOf(NARZAN_GIRL)
    tray.position.set(0, 0.16 * s, 0.32 * s)
    k.box(0.5, 0.03, 0.3, k.mat('#8a6a46', { rough: 0.7 }), 0, 0, 0, { parent: tray })
    for (let i = 0; i < 6; i++) glass(k, tray, -0.18 + (i % 3) * 0.18, 0.03, -0.07 + Math.floor(i / 3) * 0.14, 0.9)
  }
  // оркестр в раковине
  const band: Doll[] = []
  const seats: [number, number][] = [[-2.6, -0.9], [-1.3, -1.9], [0.2, -2.3], [1.6, -1.8], [2.8, -0.9]]
  const fiddle = k.mat('#6a3a1e', { rough: 0.4 })
  seats.forEach(([x, z], i) => {
    const d = doll(k, MUSICIAN, SHELL.x + x, SHELL.z + z, SITP(SHELL.stage + 0.47, { turn: faceTo(x, z, 0, 1.5) }))
    const s = sOf(MUSICIAN)
    if (i === 2) {
      // виолончель между колен
      k.ball(0.22 * s, fiddle, 0, -0.2 * s, 0.28 * s, { parent: d.torso, scale: [0.75, 1.3, 0.45], seg: 10 })
    } else {
      const v = inHand(k, d, 'L', 0, -0.04, 0.04)
      k.ball(0.08 * s, fiddle, 0, 0, 0.08 * s, { parent: v, scale: [0.65, 1.3, 0.35], seg: 8 })
    }
    band.push(d)
  })
  const conductor = doll(k, MUSICIAN, SHELL.x, SHELL.z + 0.3, { ...STAND, turn: 180, armL: [100, 20, 30, 0], armR: [110, -20, 30, 0] })
  conductor.root.position.y = SHELL.stage + 0.05
  band.push(conductor)
  // гуляющие: «светлая толпа, лепеча, катилась мимо старого предводителя и возвращалась вспять»
  const looks: DollLook[] = [KURORT_M[0], KURORT_W[0], KURORT_M[1], KURORT_W[1], KURORT_M[2], KURORT_W[2], KURORT_M[3]]
  const walkers: Walker[] = looks.map((L, i) => ({
    d: doll(k, L, -10 + i * 3, ((i % 3) - 1) * 0.9, { ...STAND, turn: i % 2 ? -90 : 90 }),
    lane: ((i % 3) - 1) * 0.9 + (i % 2 ? 0.25 : -0.25),
    x0: -15 + (i % 3),
    x1: 7 - (i % 4),
    speed: 0.75 + (i % 3) * 0.12,
  }))
  // «гражданами, вкушавшими мацони на веранде буфета»
  const eaters = [
    doll(k, KURORT_M[1], VER.x - 1.8 - 0.62, VER.z - 0.9, SITP(VER.y + 0.46, { turn: 90, bow: 10, armR: [60, -10, 90, -30], head: [0, 14, 0] })),
    doll(k, KURORT_W[1], VER.x - 1.8 + 0.62, VER.z - 0.9, SITP(VER.y + 0.46, { turn: -90, bow: 8, armR: [56, -10, 80, -30], head: [0, 10, 0] })),
    doll(k, KURORT_M[3], VER.x - 1.8 - 0.62, VER.z + 0.9, SITP(VER.y + 0.46, { turn: 90, bow: 12, armL: [60, 10, 90, -30], head: [0, 16, 0] })),
  ]
  // любовная парочка
  const lovers = LOVERS.map((L, i) => doll(k, L, LOVE_BENCH.x - 0.28 + i * 0.56, LOVE_BENCH.z, SITP(0.45, { turn: i ? -24 : 24, lean: i ? 8 : -8, head: [i ? -30 : 30, 6, i ? -10 : 10] })))

  // ── флаги ──
  const cueI = new Cue()
  const cueZ = new Cue()
  const cueE = new Cue()
  const cueC = new Cue()
  let pairSt = '-'
  let ippSt = '-'
  let izSt = '-'
  let crowdOn: boolean | null = null
  let ellaOn: boolean | null = null
  let bandSt = '-'
  let jumping = false
  const setPair = (s: string) => {
    if (s === pairSt) return
    pairSt = s
    ostap.root.visible = ippIn.root.visible = s !== ''
    if (s === 'gate') {
      at(ostap, GATE.x + 1.3, -AL.half - 0.7, faceTo(GATE.x + 1.3, -AL.half - 0.7, GATE.x + 1.6, -AL.half - 1.7), { armR: REACH, head: [0, 6, 0] })
      at(ippIn, GATE.x + 0.4, -0.5, 60, { armL: ARMS.back, armR: ARMS.back, head: [0, 4, 0] })
    } else if (s === 'walk') {
      at(ostap, -12, 0.3, 90, {})
      at(ippIn, -12.8, -0.4, 90, {})
      void ostap.walkTo(-4, 0.3, 0.9)
      void ippIn.walkTo(-4.8, -0.4, 0.9)
    } else if (s === 'stand') {
      // на краю аллеи, у газона: мимо катится праздничная толпа
      at(ostap, 2.6, 2.35, -112, { armL: HIP, armR: HIP, head: [0, 0, 0] })
      at(ippIn, 1.75, 2.55, -100, { armL: ARMS.back, armR: ARMS.back, bow: 6, head: [0, 6, 0] })
    }
  }
  const setIpp = (s: string) => {
    if (s === ippSt) return
    ippSt = s
    const id = cueI.next()
    ipp.root.visible = s !== ''
    const [x, z] = IPP_SPOT
    // «сгорбясь и погрязая в стыде… не глядя на гуляющих»
    if (s === 'acacia') at(ipp, x, z, 25, { bow: 22, armR: BOW_ARM, armL: ARMS.down, head: [0, 26, 0] })
    else if (s === 'up') at(ipp, x, z, 50, { bow: 8, armR: BOW_ARM, armL: ARMS.down, head: [0, -8, 0] })
    else if (s === 'go') {
      at(ipp, x, z, 90, { bow: 24, armR: [10, -6, 30, 0], head: [0, 20, 0] })
      void (async () => {
        await ipp.walkTo(-3, 0.6, 0.55)
        if (cueI.live(id)) await ipp.walkTo(-14, 0.4, 0.55)
      })()
    }
  }
  const setIznur = (s: string) => {
    if (s === izSt) return
    izSt = s
    const id = cueZ.next()
    iznur.root.visible = s !== ''
    jumping = s === 'ask' || s === 'run'
    if (s === 'ask') at(iznur, IPP_SPOT[0] + 1.0, IPP_SPOT[1] - 0.05, -90, { armL: [70, 20, 60, 0], armR: [80, -20, 70, 0], head: [0, -4, 0] })
    else if (s === 'run') {
      at(iznur, IPP_SPOT[0] + 1.2, IPP_SPOT[1] - 0.3, 90, { armL: [50, 30, 40, 0], armR: [60, -30, 40, 0], head: [0, -10, 0] })
      // «мелькали его толстенькие ляжки»: убегает по аллее, петляя
      const pts: [number, number][] = [[0, 0.8], [3, -0.6], [6, 0.5], [9, -0.8], [6, 1.0], [2, -0.4], [-2, 0.7], [-1, -1.0], [3, 0.2]]
      void (async () => {
        for (const [px, pz] of pts) {
          if (!cueZ.live(id)) return
          await iznur.walkTo(px, pz, 2.2)
        }
      })()
    }
  }
  const setCrowd = (on: boolean) => {
    const id = cueC.next()
    crowdOn = on
    walkers.forEach((w, i) => {
      w.d.root.visible = on
      if (!on) return
      const loop = async (j: number): Promise<void> => {
        if (!cueC.live(id)) return
        const right = (i + j) % 2 === 0
        await w.d.walkTo(right ? w.x1 : w.x0, w.lane + Math.sin(j + i) * 0.3, w.speed)
        if (!cueC.live(id)) return
        await w.d.wait(0.6 + ((i * 7 + j * 3) % 5) * 0.3)
        return loop(j + 1)
      }
      at(w.d, w.x0 + ((i * 0.37 + 0.2) % 1) * (w.x1 - w.x0), w.lane, i % 2 ? -90 : 90, { head: [((i * 23) % 40) - 20, 0, 0], armL: i % 3 === 0 ? [30, -20, 80, -40] : ARMS.down })
      void loop(i)
    })
  }
  const setElla = (on: boolean) => {
    if (on === ellaOn) return
    ellaOn = on
    const id = cueE.next()
    ella.root.visible = ernest.root.visible = on
    if (!on) return
    // «волоча за собой покорного, примирившегося с нею Эрнеста Павловича»
    at(ella, SIDE.x0 + 3, SIDE.z - 0.1, 90, { armR: [40, -30, 30, 0], armL: HIP, head: [0, -8, 0] })
    at(ernest, SIDE.x0 + 2.05, SIDE.z + 0.1, 90, { armL: [60, 20, 10, 0], bow: 10, head: [0, 14, 0] })
    void (async () => {
      while (cueE.live(id)) {
        void ernest.walkTo(SIDE.x1 - 1.0, SIDE.z + 0.1, 0.55)
        await ella.walkTo(SIDE.x1, SIDE.z - 0.1, 0.6)
        if (!cueE.live(id)) return
        ella.place(SIDE.x0 + 3, SIDE.z - 0.1, 90)
        ernest.place(SIDE.x0 + 2.05, SIDE.z + 0.1, 90)
      }
    })()
  }
  const setBand = (s: string) => {
    if (s === bandSt) return
    bandSt = s
    const pack = s === 'pack'
    band.forEach((d, i) => {
      if (i === band.length - 1) d.set({ armL: pack ? ARMS.down : [100, 20, 30, 0], armR: pack ? ARMS.down : [110, -20, 30, 0] })
      else d.set({ armL: pack ? ARMS.lap : [70, 30, 90, -40], armR: pack ? ARMS.lap : [60, -30, 50, 0], bow: pack ? 14 : 4 })
      d.update(clock, 0)
    })
    // пюпитры сложены — убраны
    S.stands.forEach((st) => (st.visible = !pack))
  }
  k.flagHooks.push((f: Flags) => {
    setPair(f.pair ?? '')
    setIpp(f.ipp ?? '')
    setIznur(f.iznur ?? '')
    if ((f.crowd === '1') !== crowdOn) setCrowd(f.crowd === '1')
    setElla(f.elka === 'walk')
    alkhen.root.visible = sash.root.visible = plate.visible = f.buffet === '1'
    for (const d of lovers) d.root.visible = f.lovers === '1'
    setBand(f.band ?? 'play')
    girl.root.visible = f.crowd === '1'
    for (const d of eaters) d.root.visible = f.crowd === '1' || f.buffet === '1'
    kass.root.visible = f.pair === 'gate'
  })

  // ── покадрово ──
  const hp = new THREE.Vector3()
  const follow = (view: View3D, d: Doll, w = 1.5, h = 1.15) => {
    d.head.getWorldPosition(hp)
    view.at = [hp.x, hp.y - 0.12, hp.z]
    view.w = w
    view.h = h
    let a = d.v.turn ?? 0
    while (a > 180) a -= 360
    while (a < -180) a += 360
    view.yaw = Math.max(-50, Math.min(50, a * 0.6))
    view.pitch = 6
  }
  k.anim((t) => {
    if (ostap.root.visible) follow(views.ostap, ostap)
    if (ipp.root.visible) follow(views.ipp, ipp, 1.7, 1.3)
    else if (ippIn.root.visible) follow(views.ipp, ippIn)
    if (iznur.root.visible) {
      if (izSt === 'run') {
        follow(views.iznur, iznur, 3.2, 2.4)
        follow(views.iznurrun, iznur, 7, 5)
        views.iznur.yaw = views.iznurrun.yaw = 0
      } else {
        // Изнуренков прыгает перед Кисой: оба в кадре, спереди
        iznur.head.getWorldPosition(hp)
        views.iznur.at = [(hp.x + IPP_SPOT[0]) / 2, hp.y - 0.25, IPP_SPOT[1] + 0.1]
        views.iznur.w = 2.6
        views.iznur.h = 2.0
        views.iznur.yaw = 12
        views.iznur.pitch = 5
      }
    }
    if (ipp.root.visible) {
      hat.getWorldPosition(hp)
      views.coins.at = [hp.x, hp.y, hp.z]
    }
    if (ella.root.visible) {
      follow(views.ellochka, ella, 2.2, 1.6)
      views.ellochka.yaw = 25
      ella.head.getWorldPosition(hp)
      views.alley.at = [hp.x - 0.6, 1.0, SIDE.z]
    }
    if (ostap.root.visible) {
      ostap.head.getWorldPosition(hp)
      const ox = hp.x
      const oz = hp.z
      ippIn.head.getWorldPosition(hp)
      views.pair.at = [(ox + hp.x) / 2, 1.2, (oz + hp.z) / 2]
      views.pair.w = Math.max(3.6, Math.abs(ox - hp.x) + 2.6)
      views.pair.h = views.pair.w * 0.7
    }
    // «прыгал, как воробышек… иной раз подскакивал вершков на пять от земли»
    if (jumping) {
      const ph = (t * (izSt === 'run' ? 2.6 : 1.9)) % 1
      iznur.root.position.y = Math.max(0, Math.sin(ph * Math.PI)) * (izSt === 'run' ? 0.12 : 0.22)
      if (izSt === 'ask') iznur.v.turn = -90 + Math.sin(t * 2.2) * 35
    }
    // оркестр играет: смычки ходят, дирижёр машет
    if (bandSt !== 'pack') {
      band.forEach((d, i) => {
        if (i === band.length - 1) {
          d.v.armR0 = 100 + Math.sin(t * 6) * 25
          d.v.armL0 = 90 + Math.sin(t * 3) * 15
        } else d.v.armR1 = -30 + Math.sin(t * 5 + i) * 18
      })
    }
    // Сашхен поглаживает бакенбарды, Альхен застенчиво ест
    if (sash.root.visible) {
      sash.v.armR0 = 120 + Math.sin(t * 1.3) * 10
      sash.v.armR2 = 130
      alkhen.v.armR0 = 50 + Math.max(0, Math.sin(t * 1.1)) * 50
      alkhen.v.armR2 = 90
      alkhen.v.headX = 14 + Math.sin(t * 0.7) * 4
    }
    // парочка «усиленно дышала»
    lovers.forEach((d, i) => (d.v.lean = (i ? 8 : -8) + Math.sin(t * 2.4) * 2))
  })
  void rubles
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  // гл. XXXVIII: «Два рубля за двенадцать часов тяжелой и унизительной работы» — с утра до вечера под акацией
  day: {
    sky: ['#86a0b8', '#cdd2cc', '#ece2c6'],
    sun: { dir: [0.35, 0.74, 0.55], color: '#fff4e0', power: 3.0 },
    hemi: { sky: '#d8dcd8', ground: '#6a5c46', power: 1.2 },
    fog: { color: '#dad6c8', density: 0.0015 },
    exposure: 1.2,
    sat: 0.46,
    vignette: 0.4,
  },
  // воскресный вечер: низкое тёплое солнце слева, длинные тени
  evening: {
    sky: ['#55708c', '#b8b8a8', '#f0cc98'],
    sun: { dir: [-0.66, 0.36, 0.66], color: '#ffd8a8', power: 2.7 },
    hemi: { sky: '#cfd2cc', ground: '#5a4c3a', power: 1.15 },
    fog: { color: '#d8c8aa', density: 0.0016 },
    exposure: 1.28,
    sat: 0.5,
    disc: { pos: [-240, 70, -140], r: 9, color: '#ffe2b0', glow: 0.6 },
    vignette: 0.45,
  },
  // шестой день, вечер: солнце село, небо догорает, фонари и лампы буфета горят
  dusk: {
    sky: ['#22324a', '#6a6e7a', '#d6a070'],
    sun: { dir: [-0.6, 0.26, 0.7], color: '#e8c0a0', power: 1.5 },
    hemi: { sky: '#8a96a8', ground: '#3a3028', power: 1.25 },
    fog: { color: '#6a6a70', density: 0.003 },
    exposure: 1.5,
    sat: 0.45,
    stars: 0.15,
    lit: true,
    vignette: 0.55,
  },
  // «В чудном мраке пятигорской ночи»
  night: {
    sky: ['#03060c', '#0a121c', '#18222e'],
    sun: { dir: [0.4, 0.6, 0.7], color: '#a8bcd0', power: 0.9 },
    hemi: { sky: '#3a4a62', ground: '#141418', power: 1.1 },
    fog: { color: '#0c121a', density: 0.006 },
    exposure: 1.75,
    sat: 0.36,
    disc: { pos: [90, 80, -250], r: 6, color: '#e6eef4', glow: 0.45 },
    stars: 0.9,
    lit: true,
    ink: '#04070a',
    paper: '#d8dce0',
    vignette: 0.66,
  },
}

const views: Record<string, View3D> = {
  wide: { at: [-2, 2.6, -4], w: 28, h: 16, pitch: 8 },
  gate: { at: [GATE.x + 1.2, 1.9, -0.6], w: 7.5, h: 5.2, yaw: 22, pitch: 4 },
  shell: { at: [SHELL.x, 2.8, SHELL.z + 0.5], w: 12, h: 7.5, yaw: -6, pitch: 5 },
  band: { at: [SHELL.x, 1.8, SHELL.z - 0.8], w: 7.5, h: 4.4, pitch: 6 },
  pack: { at: [SHELL.x + 1.5, 2.2, -6], w: 16, h: 9.5, pitch: 7 },
  gallery: { at: [GAL.x, 3.8, GAL.z + 2], w: 19, h: 10, pitch: 5 },
  kiosk: { at: [KIOSK.x - 1.0, 1.6, KIOSK.z + 1.5], w: 6, h: 4, pitch: 5 },
  pair: { at: [-7, 1.2, 0], w: 4.2, h: 2.9, pitch: 5 },
  acacia: { at: [ACACIA.x + 0.9, 2.4, ACACIA.z - 0.4], w: 7.5, h: 5.6, yaw: 8, pitch: 6 },
  coins: { at: [IPP_SPOT[0] + 0.25, 0.95, IPP_SPOT[1] + 0.25], w: 0.9, h: 0.75, yaw: 15, pitch: 22 },
  gravel: { at: [-4, 0.45, 0.4], w: 5, h: 3, yaw: 10, pitch: 18 },
  crowd: { at: [-4, 1.4, 0.3], w: 12, h: 6.5, pitch: 5 },
  veranda: { at: [VER.x - 0.2, 1.6, VER.z], w: 8.5, h: 5, yaw: -12, pitch: 6 },
  iznurrun: { at: [2, 1.2, 0], w: 9, h: 6 },
  alley: { at: [SIDE.x0 + 6, 1.1, SIDE.z], w: 7, h: 4.6, pitch: 6 },
  buffet: { at: [TABLE[0], TABLE[1] + 1.0, TABLE[2]], w: 3.2, h: 2.3, yaw: -10, pitch: 8 },
  alkhen: { at: [TABLE[0] - 0.6, TABLE[1] + 1.15, TABLE[2]], w: 1.6, h: 1.2, yaw: 35, pitch: 6 },
  sashkhen: { at: [TABLE[0] + 0.6, TABLE[1] + 1.2, TABLE[2]], w: 1.4, h: 1.1, yaw: -40, pitch: 6 },
  shashlyk: { at: [TABLE[0] - 0.05, TABLE[1] + 0.84, TABLE[2]], w: 0.95, h: 0.75, yaw: -10, pitch: 30 },
  lovers: { at: [LOVE_BENCH.x, 0.9, LOVE_BENCH.z], w: 3.4, h: 2.4, pitch: 8 },
  // говорящие — пересчитываются каждый кадр
  ostap: { at: [GATE.x + 2, 1.6, 0], w: 1.5, h: 1.15 },
  ipp: { at: [IPP_SPOT[0], 1.5, IPP_SPOT[1]], w: 1.7, h: 1.3 },
  iznur: { at: [IPP_SPOT[0] + 0.9, 1.4, IPP_SPOT[1]], w: 2.2, h: 1.7 },
  ellochka: { at: [SIDE.x0 + 3, 1.3, SIDE.z], w: 2.2, h: 1.6, yaw: 25 },
}

export const tsvetnik3d: Scene3D = {
  id: 'tsvetnik',
  title: '«Цветник»',
  fov: 30,
  shadow: { center: [-2, 1, -2], size: 26 },
  cast: [OSTAP_DUSTY, IPP_RAGGED_HAT, IPP_BEGGAR, IZNUR_WHITE, ELLOCHKA_OUT, ERNEST, ALKHEN, SASHKHEN, KASSIRSHA, NARZAN_GIRL, MUSICIAN, ...KURORT_M, ...KURORT_W, ...LOVERS],
  defaultTime: 'evening',
  times,
  liveViews: true,
  build(k) {
    garden(k)
    gate(k)
    const S = shell(k)
    gallery(k)
    kiosk(k)
    beds(k)
    veranda(k)
    // фонари вдоль аллеи (два — с настоящим светом: у акации и у киоска)
    lampPost(k, ACACIA.x + 1.6, AL.half + 0.25, { light: true, power: 7 })
    lampPost(k, KIOSK.x - 3.6, -AL.half - 0.25, { light: true, power: 6 })
    lampPost(k, -15.5, -AL.half - 0.25)
    lampPost(k, 9.5, AL.half + 0.25)
    lampPost(k, SIDE.x0 + 7, SIDE.z + 0.9, { light: true, power: 5 })
    people(k, tsvetnik3d.views, S)
    // мягкая подсветка спереди
    const fill = new THREE.PointLight(new THREE.Color('#fff0dc'), 1.4, 40, 1.1)
    fill.position.set(-2, 5, 12)
    k.root.add(fill)
    k.timed.push((time, lit) => {
      fill.intensity = time === 'night' ? 0.7 : lit ? 1.0 : 1.5
      fill.color.set(time === 'night' ? '#a8b8d8' : '#fff0dc')
    })
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(tsvetnik3d.hotspots)) k.ball(0.05, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
  },
  views,
  hotspots: {
    shell: [SHELL.x, SHELL.stage + 2.5, SHELL.z - 1],
    gallery: [GAL.x, 3.5, GAL.z + GAL.d / 2 + 0.2],
    coins: [IPP_SPOT[0] + 0.2, 0.9, IPP_SPOT[1] + 0.35],
    shashlyk: [TABLE[0] - 0.2, TABLE[1] + 0.8, TABLE[2]],
  },
}
