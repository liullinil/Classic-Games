// Камера старгородского допра — в объёме (глава XXVII «Замечательная допровская корзинка»): «Только в камере,
// переменив белье и растянувшись на допровской корзинке, председатель биржевого комитета почувствовал себя легко
// и спокойно».
//
// Камера в разрезе (передней стены нет, зритель смотрит из +Z в −Z): побелённые каменные стены в потёках, под сводом —
// маленькое зарешеченное окно, в нём косой вечерний свет; слева — дощатые нары, справа — железная дверь с глазком
// и кормушкой, над дверью — лампочка в проволочной сетке; в углу — бак с кружкой на цепи и параша. Посередине —
// допровская корзинка, развёрнутая кроватью; рядом на полу — свёрток с холодным ужином; пиджак и картуз
// Кислярского висят на гвозде.
//
// Время: evening (по умолчанию) — косой луч из окна.
// Флаги: k = change (стоит у корзинки, переменяет белье: свежая рубаха) | lie («растянувшись на допровской корзинке»).
// Виды: wide, kamera, lezhit, kisl (говорящий), okno.

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Pose } from '../../../src/stage3d/doll'
import { type Flags, type Kit, type V3 } from '../../../src/stage3d/kit'
import { canvasTex, planks, speckle, stains } from '../../../src/stage3d/textures'
import { KISL_CELL } from './cast/ch27'
import { hole, rep, room, tm, wallX, wallZ } from './parts/cutaway'
import { KORZ_BED, korzinka } from './parts/korzinka'
import { rod } from './parts/shapes'
import { cameraRig } from './parts/town'

const D2R = Math.PI / 180

/** Камера: внутренние грани стен, задняя стена, срез, высота. */
const R = { x0: -3.2, x1: 3.2, zb: -3.3, zf: 1.3, h: 3.3 }
const T = 0.5
/** Окно под сводом (в задней стене) и дверь (в правой стене). */
const WIN = { x: -0.6, y0: 2.25, w: 0.7, h: 0.55 }
const DOOR = { z: -1.4, w: 0.9, h: 2.0 }
/** Нары вдоль левой стены. */
const NARY = { x0: R.x0, x1: R.x0 + 0.95, z0: -3.25, z1: -0.6, y: 0.55 }
/** Корзинка-кровать: середина, поворот (вдоль X). */
const BED: V3 = [0.55, 0, -1.55]

function point(k: Kit, p: V3, color: string, power: number, dist: number, decay = 1.4): THREE.PointLight {
  const l = new THREE.PointLight(new THREE.Color(color), power, dist, decay)
  l.position.set(...p)
  k.root.add(l)
  return l
}

/** Побелённый камень: известь в потёках, сырые пятна, нацарапанные метки. */
function limeTex(): THREE.CanvasTexture {
  return canvasTex('dopr-lime', 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#d8d0bc'
    ctx.fillRect(0, 0, w, h)
    // проступающая кладка
    ctx.strokeStyle = 'rgba(120,108,88,0.16)'
    ctx.lineWidth = 2
    for (let y = 0; y < h; y += 48) {
      ctx.beginPath()
      ctx.moveTo(0, y + rnd() * 4)
      ctx.lineTo(w, y + rnd() * 4)
      ctx.stroke()
      for (let x = (y / 48) % 2 ? 0 : 60; x < w; x += 120) {
        ctx.beginPath()
        ctx.moveTo(x, y)
        ctx.lineTo(x + rnd() * 4, y + 48)
        ctx.stroke()
      }
    }
    stains(ctx, w, h, rnd, 14, 0.18, 0.22)
    // сырость снизу
    const g = ctx.createLinearGradient(0, h * 0.7, 0, h)
    g.addColorStop(0, 'rgba(90,84,64,0)')
    g.addColorStop(1, 'rgba(90,84,64,0.35)')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    // зарубки — счёт дням
    ctx.strokeStyle = 'rgba(50,40,30,0.5)'
    ctx.lineWidth = 2
    for (let i = 0; i < 9; i++) {
      ctx.beginPath()
      ctx.moveTo(320 + i * 9, 220)
      ctx.lineTo(322 + i * 9, 250)
      ctx.stroke()
    }
    ctx.beginPath()
    ctx.moveTo(314, 245)
    ctx.lineTo(400, 222)
    ctx.stroke()
    speckle(ctx, w, h, rnd, 2500, 0.08)
  })
}

/** Тёсаный камень в разрезе стен: крупные блоки на растворе. */
function stoneTex(): THREE.CanvasTexture {
  return canvasTex('dopr-stone', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#6e665a'
    ctx.fillRect(0, 0, w, h)
    for (let y = 0; y < h; y += 64)
      for (let x = (y / 64) % 2 ? -64 : 0; x < w; x += 128) {
        const c = 96 + Math.floor(rnd() * 30)
        ctx.fillStyle = `rgb(${c + 14},${c + 8},${c - 4})`
        ctx.fillRect(x + 3, y + 3, 122, 58)
      }
    stains(ctx, w, h, rnd, 10, 0.2, 0.2)
    speckle(ctx, w, h, rnd, 1600, 0.12)
  })
}

/** Вечернее небо в окошке, перечёркнутое решёткой (решётку ставит сцена). */
function skyTex(): THREE.CanvasTexture {
  return canvasTex('dopr-sky', 128, 128, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h)
    g.addColorStop(0, '#d8a870')
    g.addColorStop(1, '#f2d8a8')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
  })
}

function cell(k: Kit): void {
  const g = k.group()
  const lime = tm(k, rep(limeTex(), 1 / 2.6), { rough: 1 })
  const core = k.mat('#a49a86', { rough: 1 })
  const floor = tm(k, rep(planks('#5a4632', { dir: 'h', n: 8, worn: 1, key: 'dopr-floor' }), 1 / 2.2), { rough: 0.95 })
  const backHoles = [hole(WIN.x - WIN.w / 2, WIN.y0, WIN.w, WIN.h)]
  const rightHoles = [hole(DOOR.z - DOOR.w / 2, 0, DOOR.w, DOOR.h)]
  room(k, { x0: R.x0, x1: R.x1, y0: 0, y1: R.h, zb: R.zb, zf: R.zf, wall: lime, floor, ceil: k.mat('#cfc6b0', { rough: 1 }), back: backHoles, right: rightHoles, dado: { h: 1.1, m: k.mat('#8a8e78', { rough: 0.8 }) } }, g)
  wallX(k, R.x0 - T, R.x1 + T, R.zb, T, 0, R.h + 0.3, core, backHoles, g)
  wallZ(k, R.x0 - T, T, R.zb - T, R.zf, 0, R.h + 0.3, core, [], g)
  wallZ(k, R.x1, T, R.zb - T, R.zf, 0, R.h + 0.3, core, rightHoles, g)
  const sec = k.mat('#2a2622', { rough: 1 })
  // толща тюремной кладки над сводом и под полом (в разрезе — тёсаный камень): кадр почти квадратный,
  // и на узком экране над камерой и под ней — камень, а не пустота
  const stone = tm(k, rep(stoneTex(), 1 / 1.6), { rough: 1 })
  const W2 = R.x1 - R.x0 + 2 * T + 6
  k.box(W2, 2.6, R.zf - R.zb + T, stone, 0, R.h + 0.004, (R.zb + R.zf) / 2 - T / 2, { parent: g })
  k.box(W2, 2.2, R.zf - R.zb + T, stone, 0, -2.204, (R.zb + R.zf) / 2 - T / 2, { parent: g })
  for (const s of [-1, 1]) k.box(3, R.h + 0.01, R.zf - R.zb + T, stone, s * (R.x1 + T + 1.5), 0, (R.zb + R.zf) / 2 - T / 2, { parent: g })
  // срез стен и перекрытий — тёмной кромкой
  for (const [a, b] of [
    [R.x0 - T, R.x0],
    [R.x1, R.x1 + T],
  ] as const)
    k.box(b - a + 0.01, R.h + 0.4, 0.02, sec, (a + b) / 2, 0, R.zf + 0.012, { parent: g, cast: false })
  k.box(R.x1 - R.x0 + 2 * T, 0.12, 0.02, sec, 0, R.h, R.zf + 0.012, { parent: g, cast: false })
  k.box(R.x1 - R.x0 + 2 * T, 0.12, 0.02, sec, 0, -0.12, R.zf + 0.012, { parent: g, cast: false })
  // окно: глубокий откос, решётка, небо
  const iron = k.mat('#2a2826', { rough: 0.55, metal: 0.5 })
  for (let i = 1; i < 4; i++) rod(k, [WIN.x - WIN.w / 2 + (WIN.w / 4) * i, WIN.y0, R.zb - T * 0.5], [WIN.x - WIN.w / 2 + (WIN.w / 4) * i, WIN.y0 + WIN.h, R.zb - T * 0.5], 0.016, iron, g, 6)
  rod(k, [WIN.x - WIN.w / 2, WIN.y0 + WIN.h / 2, R.zb - T * 0.5], [WIN.x + WIN.w / 2, WIN.y0 + WIN.h / 2, R.zb - T * 0.5], 0.014, iron, g, 6)
  k.plane(WIN.w + 0.3, WIN.h + 0.3, k.glow('#ffffff', 1, skyTex()), WIN.x, WIN.y0 + WIN.h / 2, R.zb - T - 0.05, { parent: g })
  // дверь: обитая железом, с глазком и кормушкой
  const door = k.group(R.x1 + 0.08, 0, DOOR.z, { parent: g })
  const dm = k.mat('#4a4a44', { rough: 0.55, metal: 0.4 })
  k.box(0.08, DOOR.h, DOOR.w, dm, 0, 0, 0, { parent: door })
  for (const y of [0.3, 1.0, 1.7]) k.box(0.1, 0.06, DOOR.w, iron, -0.01, y, 0, { parent: door, cast: false })
  k.box(0.1, 0.22, 0.34, k.mat('#3a3a36', { rough: 0.5, metal: 0.5 }), -0.01, 1.05, 0, { parent: door, cast: false })
  k.cyl(0.03, 0.03, 0.02, iron, -0.06, 1.55, 0, { parent: door, rz: 90, seg: 10, cast: false })
  k.box(0.04, 0.12, 0.05, iron, -0.06, 0.95, -0.34, { parent: door, cast: false })
  // лампочка в проволочной сетке над дверью
  rod(k, [R.x1 - 0.02, 2.55, DOOR.z], [R.x1 - 0.22, 2.55, DOOR.z], 0.01, iron, g, 4)
  const cage = k.group(R.x1 - 0.24, 2.45, DOOR.z, { parent: g })
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2
    rod(k, [Math.cos(a) * 0.08, 0.12, Math.sin(a) * 0.08], [Math.cos(a) * 0.08, -0.04, Math.sin(a) * 0.08], 0.003, iron, cage, 3)
  }
  k.ball(0.045, new THREE.MeshStandardMaterial({ color: '#fff2d0', emissive: new THREE.Color('#ffd890'), emissiveIntensity: 1.1, roughness: 0.3 }), 0, 0.04, 0, { parent: cage, cast: false })
  // нары: доски на брусьях
  const plank = k.mat('#7a5e40', { rough: 0.85 })
  for (let i = 0; i < 6; i++) k.box(NARY.x1 - NARY.x0 - 0.02, 0.04, (NARY.z1 - NARY.z0) / 6 - 0.02, plank, (NARY.x0 + NARY.x1) / 2, NARY.y, NARY.z0 + ((NARY.z1 - NARY.z0) / 6) * (i + 0.5), { parent: g })
  for (const z of [NARY.z0 + 0.1, NARY.z1 - 0.1]) k.box(0.08, NARY.y, 0.08, plank, NARY.x1 - 0.06, 0, z, { parent: g })
  // бак с водой и кружка на цепи; параша
  k.cyl(0.18, 0.18, 0.55, k.mat('#5a6a5e', { rough: 0.5, metal: 0.4 }), R.x1 - 0.35, 0, R.zb + 0.35, { parent: g, seg: 14 })
  k.cyl(0.05, 0.045, 0.09, k.mat('#a8aca8', { rough: 0.35, metal: 0.6 }), R.x1 - 0.22, 0.55, R.zb + 0.5, { parent: g, seg: 10 })
  k.cyl(0.17, 0.2, 0.45, k.mat('#3a3a34', { rough: 0.6, metal: 0.3 }), R.x0 + 0.4, 0, 0.6, { parent: g, seg: 14 })
  k.cyl(0.19, 0.19, 0.03, k.mat('#2e2e2a', { rough: 0.5 }), R.x0 + 0.4, 0.45, 0.6, { parent: g, seg: 14 })
  // гвоздь в стене: на нём уличная толстовка Кислярского с дачным поясом и картуз
  const coat = k.mat('#b4aa92', { rough: 0.95 })
  const hk = k.group(2.2, 0, R.zb + 0.09, { parent: g })
  k.cyl(0.006, 0.006, 0.08, iron, 0, 1.86, -0.04, { parent: hk, rx: 90, seg: 4, cast: false })
  k.extrude(
    [
      [-0.2, 0],
      [0.2, 0],
      [0.18, 0.5],
      [0.07, 0.62],
      [-0.07, 0.62],
      [-0.18, 0.5],
    ],
    0.05,
    coat,
    0,
    1.22,
    0.03,
    { parent: hk },
  )
  for (const s of [-1, 1]) k.cyl(0.045, 0.05, 0.5, coat, s * 0.2, 1.3, 0.0, { parent: hk, rz: s * -6, seg: 8 })
  k.box(0.42, 0.06, 0.012, k.mat('#6a4a2a', { rough: 0.7 }), 0, 1.36, 0.035, { parent: hk, cast: false })
  // картуз — на том же гвозде, поверх
  k.cyl(0.13, 0.12, 0.07, k.mat('#4a4236', { rough: 0.8 }), 0, 1.84, 0.06, { parent: hk, rx: 80, seg: 16 })
  k.box(0.2, 0.012, 0.09, k.mat('#2a2420', { rough: 0.5 }), 0, 1.75, 0.13, { parent: hk, rx: 20, cast: false })
  k.bake(g)
}

// ───────────── люди ─────────────

const STAND: Pose = { sit: false, lean: 0, twist: 0, bow: 0, head: [0, 0, 0], armL: ARMS.down, armR: ARMS.down }

function people(k: Kit, V: Record<string, View3D>): void {
  // корзинка, развёрнутая кроватью
  const korz = korzinka(k, { x: BED[0], z: BED[2] })
  korz.set('krovat')
  // свёрток с ужином — на полу у изголовья
  const sup = korz.supper
  korz.g.parent!.add(sup)
  sup.visible = true
  sup.position.set(BED[0] - KORZ_BED.len / 2 + 0.2, 0, BED[2] + 0.55)
  // стоит: переменяет белье
  const st = doll(k, KISL_CELL, BED[0] + 0.3, BED[2] + 0.75, { ...STAND, turn: -20 })
  // лежит: та же внешность в повёрнутой «люльке» — ногами к правому краю, головой к валику, лицом кверху
  // (чуть к зрителю)
  const cradle = k.group(BED[0] + KORZ_BED.len / 2 - 0.08, KORZ_BED.y + 0.13, BED[2] - 0.02)
  cradle.rotation.set(-58 * D2R, 0, Math.PI / 2)
  const lie = doll(k, KISL_CELL, 0, 0, { turn: 0, armL: [30, 4, 96, -70], armR: [30, -4, 96, -70], head: [0, -14, 0] }, { parent: cradle })
  lie.life = 0.5
  k.talker('kisl', lie)
  k.talker('kisl', st)
  // уличная рубаха висит на краю корзины, пока он переодевается
  const old = k.group(BED[0] + 0.45, KORZ_BED.y, BED[2] + 0.25)
  k.box(0.34, 0.012, 0.26, k.mat('#c8bfa8', { rough: 0.95 }), 0, 0, 0, { parent: old })
  k.box(0.34, 0.2, 0.012, k.mat('#c8bfa8', { rough: 0.95 }), 0, -0.2, 0.13, { parent: old })
  let mode = ''
  k.flagHooks.push((f: Flags) => {
    mode = f.k ?? ''
    st.root.visible = mode === 'change'
    lie.root.visible = mode !== 'change'
    old.visible = mode === 'change'
    if (mode === 'change') {
      st.set({ ...STAND, turn: -20, bow: 6, armL: [150, -20, 140, -40], armR: [150, 20, 140, -40], head: [0, -8, 0] })
      V.kisl = { at: [BED[0] + 0.25, 1.25, BED[2] + 0.75], w: 1.6, h: 1.25, yaw: -6, pitch: 5 }
    } else V.kisl = { at: [BED[0] - 0.45, KORZ_BED.y + 0.25, BED[2] + 0.05], w: 1.5, h: 1.15, yaw: 8, pitch: 22 }
  })
  k.anim((t) => {
    if (mode === 'change') {
      // натягивает свежую рубаху
      st.v.armL0 = 150 + Math.sin(t * 2.4) * 10
      st.v.armR0 = 150 + Math.sin(t * 2.4 + 1) * 10
    } else {
      // «легко и спокойно»: дышит животиком, покачивает ступнёй
      lie.v.bow = Math.sin(t * 0.9) * 1.5
      lie.v.headY = Math.sin(t * 0.3) * 10
    }
  })
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  evening: {
    sky: ['#3a322a', '#4a4036', '#5a4e40'],
    sun: { dir: [0.2, 0.5, -0.84], color: '#ffc890', power: 2.4 },
    hemi: { sky: '#e8dcc4', ground: '#6a5a46', power: 1.35 },
    fog: { color: '#3a3028', density: 0.004 },
    exposure: 1.45,
    sat: 0.42,
    ink: '#1a120c',
    paper: '#efdcb8',
    vignette: 0.62,
  },
}

const views: Record<string, View3D> = {
  wide: { at: [0, 1.45, -1.2], w: 7.6, h: 4.6, pitch: 6 },
  kamera: { at: [0.2, 1.2, -1.4], w: 5.4, h: 3.4, pitch: 9 },
  lezhit: { at: [BED[0] - 0.05, 0.75, BED[2] + 0.1], w: 2.8, h: 1.9, yaw: 6, pitch: 16 },
  kisl: { at: [BED[0] - 0.45, KORZ_BED.y + 0.25, BED[2] + 0.05], w: 1.5, h: 1.15, yaw: 8, pitch: 22 },
  okno: { at: [WIN.x, WIN.y0 + 0.2, R.zb + 0.4], w: 1.9, h: 1.5, pitch: -4 },
}

export const dopr3d: Scene3D = {
  id: 'dopr',
  title: 'Старгородский допр',
  fov: 30,
  shadow: { center: [0, 1.2, -1.4], size: 5 },
  cast: [KISL_CELL],
  defaultTime: 'evening',
  times,
  build(k) {
    cell(k)
    people(k, views)
    // косой луч из окошка — на корзинку и на пол
    const beam = new THREE.SpotLight(new THREE.Color('#ffc078'), 14, 7, 0.32, 0.6, 1.2)
    beam.position.set(WIN.x, WIN.y0 + WIN.h / 2, R.zb - 0.2)
    beam.target.position.set(BED[0] + 0.2, 0, BED[2] + 0.6)
    k.root.add(beam, beam.target)
    k.plane(0.75, 3.4, k.glow('#ffd9a0', 0.06), WIN.x + 0.35, 1.5, R.zb + 1.2, { rx: -52, rz: -12 })
    point(k, [R.x1 - 0.3, 2.4, DOOR.z], '#ffd890', 1.6, 5, 1.6)
    point(k, [0, 2.3, 1.2], '#ffe2bc', 3.2, 10, 1.1)
    point(k, [-1.6, 1.2, 0.4], '#ffe2bc', 1.2, 5, 1.4)
    cameraRig(k, times, { refDist: 10, refZ: R.zf, shadowCenter: [0, 1.2, -1.4], follow: false })
    void D2R
  },
  views,
  hotspots: {},
}
