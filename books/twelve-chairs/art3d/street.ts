// Улица имени товарища Губернского — в объёме.
// Слева «Нимфа» с её вратами, правее — заведение Безенчука с еловыми воротами, цирульня
// «Пьер и Константин», гостиница с парикмахерской и пустырь с палевым телёнком.
// Фасады стоят в плоскости z = 0, зритель смотрит с крыльца Ипполита Матвеевича.

import * as THREE from 'three'
import type { Scene3D, TimePreset } from '../../../src/stage3d/diorama'
import { ARMS, puppet } from '../../../src/stage3d/figure'
import { coffin, fence, pole, roof, tree, wall, weeds, windowUnit, wire, type Kit } from '../../../src/stage3d/kit'
import { canvasTex, mud, planks, plaster, roofTin, signTex } from '../../../src/stage3d/textures'
import { bezenchuk, ippolit, nymph } from './cast'

const INK = '#1c1915'
const PAPER = '#efe6d0'
const OCHRE = '#d7a03a'
const RED = '#c8321f'

/** Доска вывески с текстом. */
function board(k: Kit, tex: THREE.Texture, w: number, h: number, x: number, y: number, z: number, o: { rz?: number; rx?: number; parent?: THREE.Object3D; frame?: string } = {}): THREE.Group {
  const g = k.group(x, y, z, { parent: o.parent, rz: o.rz, rx: o.rx })
  k.box(w + 0.1, h + 0.1, 0.06, k.mat(o.frame ?? '#3a2f26'), 0, -h / 2 - 0.05, -0.04, { parent: g })
  k.plane(w, h, k.mat('#ffffff', { map: tex, rough: 0.85 }), 0, 0, 0.005, { parent: g, receive: true })
  return g
}

/** Торец двускатной крыши. */
function gableEnd(k: Kit, d: number, rise: number, m: THREE.Material, x: number, y: number, z: number, parent: THREE.Object3D): void {
  k.extrude([[0, 0], [d, 0], [d / 2, rise]], 0.25, m, x, y, z, { parent, ry: 90 })
}

// ───────────── земля и дали ─────────────

function ground(k: Kit): void {
  k.plane(220, 90, k.texN(mud(), 22, 9, { rough: 1 }), 0, 0, -12, { rx: -90, receive: true })
  // деревянные мостки вдоль домов
  const walk = k.texN(planks('#a98c62', { dir: 'v', n: 12, worn: 0.8 }), 20, 1, { rough: 0.95 })
  k.box(49.4, 0.14, 1.7, walk, -3, 0, 0.95)
  k.box(49.4, 0.1, 0.12, k.mat('#6d583a'), -3, 0, 1.86)
  k.box(0.5, 0.16, 1.5, k.mat('#2a2119'), 2.4, 0, 0.95) // выбитая доска
  // лужи
  k.puddle(-13, 4.6, 2.6, 0.9)
  k.puddle(-2, 6.4, 3.4, 1.2)
  k.puddle(8, 3.6, 2.1, 0.7)
  k.puddle(17, 6.8, 2.9, 1.0)
  k.puddle(-22, 7.6, 1.9, 0.7)
  weeds(k, 21.5, 31, 1.4, 70, '#6f6a3e', 0.6)
}

function farTown(k: Kit): void {
  const g = k.group()
  const cols = ['#5d5248', '#6a5a4a', '#55504a', '#74654f', '#4f4a44']
  const roofs = ['#3d3530', '#4a3a30', '#3a3d3c']
  for (let i = 0; i < 46; i++) {
    const x = -75 + i * 3.4 + k.rnd() * 2
    const z = -20 - k.rnd() * 46
    const w = 4 + k.rnd() * 5
    const h = 2.6 + k.rnd() * 3.4
    k.box(w, h, 5, k.mat(cols[i % cols.length], { rough: 1 }), x, 0, z, { parent: g })
    const r = k.box(w + 0.8, 0.2, 4.2, k.mat(roofs[i % roofs.length], { rough: 1 }), x, h + 0.7, z + 1.2, { parent: g })
    r.rotation.x = 0.5
    if (i % 4 === 0) k.box(0.5, 1.5, 0.5, k.mat('#4a3c34'), x + 1, h + 0.6, z, { parent: g })
  }
  // жёлтенькая с белым колокольня — над забором между «Нимфой» и Безенчуком
  const bx = -11
  const bz = -46
  const yel = k.mat('#d2ae4a', { rough: 1 })
  const wht = k.mat('#efe6d0', { rough: 1 })
  k.box(5.4, 11, 5.4, yel, bx, 0, bz, { parent: g })
  for (const dx of [-2.7, 2.7]) k.box(0.5, 11, 5.5, wht, bx + dx, 0, bz, { parent: g })
  k.box(6, 0.5, 6, wht, bx, 11, bz, { parent: g })
  k.box(4.2, 4.6, 4.2, yel, bx, 11.5, bz, { parent: g })
  k.box(1.5, 2.6, 4.3, k.mat('#2a2622'), bx, 12.3, bz, { parent: g })
  k.box(4.8, 0.4, 4.8, wht, bx, 16.1, bz, { parent: g })
  k.cyl(0.2, 3.1, 6.5, k.mat('#4f6f5c', { rough: 0.8 }), bx, 16.5, bz, { parent: g, seg: 4, ry: 45 })
  k.ball(0.75, k.mat(OCHRE, { rough: 0.4, metal: 0.6 }), bx, 23.6, bz, { parent: g, scale: [1, 1.25, 1] })
  k.box(0.1, 1.5, 0.1, k.mat(OCHRE, { metal: 0.6, rough: 0.4 }), bx, 24.4, bz, { parent: g })
  k.box(0.8, 0.1, 0.1, k.mat(OCHRE, { metal: 0.6, rough: 0.4 }), bx, 25.2, bz, { parent: g })
  k.bake(g)
  for (const [x, z, h, s] of [[-40, -16, 9, 3], [-18.6, -12, 8, 5], [1.9, -14, 9.5, 7], [22, -15, 8.5, 9], [34, -10, 10, 11], [48, -18, 9, 13]] as const) {
    tree(k, x, z, h, '#3a2f28', s)
  }
  // телеграфные столбы и провода
  pole(k, 2.5, -1.2, 8.4)
  pole(k, 21.2, -1.4, 8.2)
  pole(k, -17.2, -3, 8.6)
  for (const dy of [0, 0.5]) {
    wire(k, [-17.2, 7.9 - dy, -3], [2.5, 7.7 - dy, -1.2], 0.9)
    wire(k, [2.5, 7.7 - dy, -1.2], [21.2, 7.5 - dy, -1.4], 0.9)
    wire(k, [21.2, 7.5 - dy, -1.4], [44, 7.6 - dy, -3], 1.1)
    wire(k, [-40, 7.8 - dy, -4], [-17.2, 7.9 - dy, -3], 1.1)
  }
}

// ───────────── «Нимфа» ─────────────

function nympha(k: Kit): void {
  const g = k.group(-27, 0, 0)
  const wm = k.tex(plaster('#8c9c90', { worn: 0.7, key: 'nym' }), [4, 4.6], { rough: 0.95 })
  wall(k, 10, 4.6, wm, 0, 0, 0, [[0.7, 0.9, 2.9, 2.1], [6.4, 0.9, 2.9, 2.1], [4.45, 0.14, 1.1, 2.3]], { parent: g })
  const side = k.mat('#77867b', { rough: 1 })
  k.box(0.3, 4.6, 7, side, 0.15, 0, -3.5, { parent: g })
  k.box(0.3, 4.6, 7, side, 9.85, 0, -3.5, { parent: g })
  k.box(10, 4.6, 0.3, side, 5, 0, -7, { parent: g })
  k.box(9.4, 4.4, 0.1, k.mat('#27302c', { rough: 1 }), 5, 0, -2.4, { parent: g }) // глубина лавки
  k.box(9.4, 0.1, 2.4, k.mat('#3b3a34', { rough: 1 }), 5, 0.1, -1.2, { parent: g })
  k.box(10.1, 0.55, 0.1, k.mat('#59695e', { rough: 1 }), 5, 0, 0.04, { parent: g })
  const tin = k.texN(roofTin('#454a48'), 5, 2, { rough: 0.7, metal: 0.2 })
  roof(k, 10, 7, 1.8, tin, 0, 4.6, 0, { parent: g })
  gableEnd(k, 7, 1.8, side, 0.25, 4.6, 0, g)
  gableEnd(k, 7, 1.8, side, 10, 4.6, 0, g)
  k.box(0.7, 1.6, 0.7, k.mat('#6a5646', { rough: 1 }), 7.4, 5.4, -3.2, { parent: g })
  // вывеска
  board(
    k,
    signTex('nympha', 7.4, 1.1, [{ text: 'ПОХОРОННОЕ БЮРО', size: 0.2, color: '#c5ccc8', weight: 500, ls: 0.32 }, { text: '«НИМФА»', size: 0.46, color: '#eef2ee', ls: 0.2 }], { bg: INK, border: '#c5ccc8', worn: 0.5 }),
    7.4,
    1.1,
    5,
    3.86,
    0.06,
    { parent: g },
  )
  // волнистые зеленоватые стёкла, за ними серебрятся гробы
  const waves = canvasTex('wavyglass', 256, 256, (ctx, w, h) => {
    ctx.fillStyle = 'rgba(150,196,168,0.42)'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = 'rgba(226,244,230,0.55)'
    ctx.lineWidth = 3
    for (let y = 18; y < h; y += 34) {
      ctx.beginPath()
      for (let x = 0; x <= w; x += 8) ctx.lineTo(x, y + Math.sin((x / w) * Math.PI * 6 + y) * 5)
      ctx.stroke()
    }
  })
  const glass = k.mat('#ffffff', { map: waves, transparent: true, opacity: 0.92, rough: 0.15, metal: 0.1 })
  const silver = k.mat('#c5ccc8', { rough: 0.35, metal: 0.65 })
  const silverD = k.mat('#9aa39e', { rough: 0.4, metal: 0.6 })
  const frame = k.mat('#2d3835', { rough: 0.8 })
  for (const wx of [0.7, 6.4]) {
    windowUnit(k, 2.9, 2.1, wx, 0.9, 0, { parent: g, frame, glass, cols: 2, rows: 1, depth: 0.14 })
    coffin(k, 1.9, silver, wx + 0.8, 0.2, -0.9, { parent: g, trim: k.mat('#f4f7f4', { rough: 0.3, metal: 0.5 }), rz: -4 })
    coffin(k, 1.75, silverD, wx + 2.05, 0.2, -1.1, { parent: g, trim: k.mat('#f4f7f4', { rough: 0.3, metal: 0.5 }), rz: 5 })
  }
  // дверь
  k.box(1.0, 2.2, 0.08, frame, 5, 0.14, -0.12, { parent: g })
  k.plane(0.66, 0.9, k.mat('#8fb39c', { rough: 0.2, transparent: true, opacity: 0.7 }), 5, 1.62, -0.07, { parent: g })
  k.ball(0.045, silver, 5.36, 1.1, -0.04, { parent: g })
  k.box(1.5, 0.14, 0.5, k.mat('#b9b4a4', { rough: 1 }), 5, 0, 0.28, { parent: g })
  k.litPane(2.9, 2.1, 2.15, 1.95, -2.3, ['dusk'], { parent: g, color: '#b8d9b0' })
  k.bake(g)

  // врата
  const gate = k.group(-16.4, 0, 0)
  const dark = k.mat('#343c39', { rough: 0.95 })
  k.box(0.42, 3.3, 0.42, dark, 0.2, 0, -0.1, { parent: gate })
  k.box(0.42, 3.3, 0.42, dark, 3.6, 0, -0.1, { parent: gate })
  k.extrude([[-0.2, 0], [4, 0], [3.7, 0.7], [1.9, 1.25], [0.1, 0.7]], 0.3, dark, 0, 3.3, 0.05, { parent: gate })
  board(k, signTex('nympha-gate', 2.2, 0.5, [{ text: 'НИМФА', size: 0.3, color: '#c5ccc8', ls: 0.34 }], { bg: '#2d3835', worn: 0.5 }), 2.2, 0.5, 1.9, 3.72, 0.08, { parent: gate, frame: '#2d3835' })
  k.box(3.4, 3.3, 0.1, k.mat('#1b2220', { rough: 1 }), 1.9, 0, -2.6, { parent: gate })
  coffin(k, 1.9, k.mat('#5b6661', { rough: 0.6, metal: 0.3 }), 1.2, 0, -1.6, { parent: gate, rz: -5 })
  coffin(k, 1.7, k.mat('#4b5551', { rough: 0.6, metal: 0.3 }), 2.6, 0, -1.9, { parent: gate, rz: 6 })
  k.bake(gate)
}

// ───────────── заведение Безенчука ─────────────

function bezShop(k: Kit): THREE.Group {
  const g = k.group(-10, 0, 0)
  const wm = k.tex(planks('#6b4a34', { dir: 'h', n: 9, worn: 1, key: 'bez' }), [3.6, 3.3], { rough: 1 })
  wall(k, 8, 3.3, wm, 0, 0, 0, [[3.7, 0.12, 1.2, 2.05], [0.8, 1.15, 1.1, 1.0], [6.1, 1.15, 1.1, 1.0]], { parent: g, thick: 0.25 })
  const side = k.mat('#553a29', { rough: 1 })
  k.box(0.25, 3.3, 6, side, 0.125, 0, -3, { parent: g })
  k.box(0.25, 3.3, 6, side, 7.875, 0, -3, { parent: g })
  k.box(8, 3.3, 0.25, side, 4, 0, -6, { parent: g })
  k.box(7.5, 3.2, 0.1, k.mat('#15100c', { rough: 1 }), 4, 0, -2.6, { parent: g })
  // просевшая крыша, кривая труба
  const tin = k.texN(roofTin('#3b302a'), 4, 2, { rough: 0.85 })
  roof(k, 8, 6, 1.5, tin, 0, 3.3, 0, { parent: g, sag: -1.4 })
  gableEnd(k, 6, 1.45, side, 0.25, 3.3, 0, g)
  gableEnd(k, 6, 1.45, side, 8, 3.25, 0, g)
  k.box(0.5, 1.5, 0.5, k.mat('#6a5646', { rough: 1 }), 5.9, 3.9, -2.6, { parent: g, rz: 5 })
  // дубовые, пыльные и скучные гробы за маленькими окнами с обвалившейся замазкой
  const oak = k.mat('#5c4028', { rough: 0.9 })
  const oldFrame = k.mat('#9c8460', { rough: 1 })
  const dusty = k.mat('#b5a67e', { rough: 0.9, transparent: true, opacity: 0.5 })
  const putty = k.mat('#e6dcc0', { rough: 1 })
  for (const wx of [0.8, 6.1]) {
    windowUnit(k, 1.1, 1.0, wx, 1.15, 0, { parent: g, frame: oldFrame, glass: dusty, depth: 0.1 })
    coffin(k, 1.5, oak, wx + 1.25, 1.22, -0.7, { parent: g, rz: 90, depth: 0.3 })
    coffin(k, 1.3, k.mat('#4d3521', { rough: 0.9 }), wx + 1.2, 1.62, -0.8, { parent: g, rz: 90, depth: 0.28 })
    for (let i = 0; i < 9; i++) {
      const onSide = i % 2 === 0
      k.box(0.05 + k.rnd() * 0.06, 0.03 + k.rnd() * 0.04, 0.03, putty, wx + (onSide ? (i % 4 === 0 ? 0.02 : 1.08) : k.rnd() * 1.1), 1.15 + (onSide ? k.rnd() * 1.0 : i % 3 === 0 ? 0.0 : 0.97), 0.06, { parent: g, cast: false })
    }
  }
  // дверь настежь, в глубине гроб
  k.box(0.1, 2.05, 1.1, k.mat('#4a3324', { rough: 1 }), 4.86, 0.12, -0.65, { parent: g })
  coffin(k, 1.8, k.mat('#3b2a1d', { rough: 0.9 }), 4.1, 0.12, -1.7, { parent: g, trim: k.mat('#6b4d31', { rough: 0.9 }) })
  k.box(1.6, 0.12, 0.45, k.mat('#8a7350', { rough: 1 }), 4.3, 0, 0.24, { parent: g })
  k.litPane(1.1, 1.0, 6.65, 1.65, -0.2, ['dusk', 'moon'], { parent: g })
  k.lamp(-3.3, 1.6, 0.9, '#ffb060', 5, 7, ['dusk', 'moon'])
  k.bake(g)
  // вывеска — висит криво, ночью её треплет ветер
  const sign = board(
    k,
    signTex('bezenchuk', 4.5, 0.82, [{ text: 'ГРОБОВЫХ ДЕЛ МАСТЕР', size: 0.17, color: '#39332b', weight: 500, ls: 0.22 }, { text: 'БЕЗЕНЧУК', size: 0.33, color: INK, ls: 0.24 }], { bg: '#d9caa6', worn: 1 }),
    4.5,
    0.82,
    4.0,
    2.84,
    0.1,
    { parent: g, rz: -2.4, frame: '#6d583a' },
  )
  return sign
}

function spruceGate(k: Kit): void {
  const g = k.group(-1.8, 0, 0)
  const post = k.mat('#55452f', { rough: 1 })
  k.box(0.3, 3.1, 0.3, post, 0.15, 0, -0.1, { parent: g, rz: 1.5 })
  k.box(0.3, 3.0, 0.3, post, 3.25, 0, -0.1, { parent: g, rz: -1 })
  k.box(3.7, 0.24, 0.34, post, 1.7, 3.0, -0.1, { parent: g, rz: 1.2 })
  wall(k, 2.8, 2.5, k.tex(planks('#c4a166', { dir: 'v', n: 9, worn: 0.6, key: 'spruce' }), [2.8, 2.5], { rough: 1 }), 0.3, 0.1, -0.06, [], { parent: g, thick: 0.07 })
  const brace = k.box(3.5, 0.16, 0.05, k.mat('#a8854c', { rough: 1 }), 1.7, 1.2, 0.0, { parent: g })
  brace.rotation.z = 0.68
  k.bake(g)
}

// ───────────── цирульня ─────────────

function barber(k: Kit): void {
  const g = k.group(3.2, 0, 0)
  const wm = k.tex(plaster('#d8b796', { worn: 0.5, key: 'barber' }), [4, 4.2], { rough: 0.95 })
  wall(k, 8, 4.2, wm, 0, 0, 0, [[0.7, 0.95, 2.2, 1.7], [3.8, 0.14, 1.1, 2.2]], {
    parent: g,
    top: [[8, 4.2], [5.7, 4.2], [4, 5.55], [2.3, 4.2], [0, 4.2]],
  })
  const side = k.mat('#b99a7a', { rough: 1 })
  k.box(0.3, 4.2, 6.5, side, 0.15, 0, -3.25, { parent: g })
  k.box(0.3, 4.2, 6.5, side, 7.85, 0, -3.25, { parent: g })
  k.box(8, 0.25, 6.6, k.mat('#5a4a40', { rough: 1 }), 4, 4.2, -3.4, { parent: g })
  k.box(8.3, 0.22, 0.36, k.mat('#b18a66', { rough: 1 }), 4, 4.2, 0.02, { parent: g })
  k.box(7.4, 3, 0.1, k.mat('#22323a', { rough: 1 }), 4, 0, -2.2, { parent: g })
  k.box(8.1, 0.5, 0.1, k.mat('#a8825e', { rough: 1 }), 4, 0, 0.04, { parent: g })
  // ножницы в щипце
  const scissors = canvasTex('scissors', 128, 128, (ctx) => {
    ctx.strokeStyle = INK
    ctx.lineWidth = 7
    ctx.lineCap = 'round'
    ctx.beginPath()
    ctx.arc(44, 92, 15, 0, Math.PI * 2)
    ctx.moveTo(84 + 15, 92)
    ctx.arc(84, 92, 15, 0, Math.PI * 2)
    ctx.moveTo(52, 80)
    ctx.lineTo(92, 22)
    ctx.moveTo(76, 80)
    ctx.lineTo(36, 22)
    ctx.stroke()
  })
  k.plane(0.7, 0.7, k.mat('#ffffff', { map: scissors, transparent: true }), 4, 4.72, 0.02, { parent: g })
  board(
    k,
    signTex('barber', 6.4, 1.25, [{ text: 'ЦИРУЛЬНЫЙ МАСТЕР', size: 0.22, color: OCHRE, weight: 500, ls: 0.3 }, { text: 'ПЬЕР и КОНСТАНТИН', size: 0.38, color: PAPER, ls: 0.1 }], { bg: '#22364a', border: OCHRE, worn: 0.45 }),
    6.4,
    1.25,
    4,
    3.44,
    0.06,
    { parent: g },
  )
  // окно: писаная голова и флакон вежеталя
  windowUnit(k, 2.2, 1.7, 0.7, 0.95, 0, { parent: g, frame: k.mat('#5a4636', { rough: 0.9 }), cols: 1, rows: 1, glass: k.mat('#9db4b8', { rough: 0.15, transparent: true, opacity: 0.22 }) })
  const headTex = canvasTex('barber-head', 256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#263c46'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#edd0ae'
    ctx.beginPath()
    ctx.ellipse(128, 140, 58, 74, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = INK
    ctx.beginPath()
    ctx.moveTo(66, 118)
    ctx.bezierCurveTo(60, 40, 196, 40, 190, 118)
    ctx.bezierCurveTo(176, 84, 160, 96, 150, 80)
    ctx.bezierCurveTo(136, 100, 116, 76, 104, 96)
    ctx.bezierCurveTo(90, 84, 76, 100, 66, 118)
    ctx.fill()
    ctx.beginPath()
    ctx.ellipse(104, 132, 6, 6, 0, 0, Math.PI * 2)
    ctx.ellipse(152, 132, 6, 6, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.beginPath()
    ctx.moveTo(128, 168)
    ctx.bezierCurveTo(100, 150, 76, 176, 84, 186)
    ctx.bezierCurveTo(100, 172, 116, 184, 128, 176)
    ctx.bezierCurveTo(140, 184, 156, 172, 172, 186)
    ctx.bezierCurveTo(180, 176, 156, 150, 128, 168)
    ctx.fill()
  })
  k.plane(1.3, 1.3, k.mat('#ffffff', { map: headTex, rough: 0.8 }), 1.6, 1.85, -0.5, { parent: g })
  k.cyl(0.06, 0.07, 0.26, k.mat('#5f9a66', { rough: 0.2, transparent: true, opacity: 0.85 }), 2.55, 0.97, -0.22, { parent: g })
  k.cyl(0.025, 0.03, 0.1, k.mat('#5f9a66', { rough: 0.2 }), 2.55, 1.23, -0.22, { parent: g })
  // маркиза в красную полоску
  const stripes = canvasTex('awning', 256, 64, (ctx, w, h) => {
    for (let i = 0; i < 8; i++) {
      ctx.fillStyle = i % 2 ? RED : PAPER
      ctx.fillRect((i * w) / 8, 0, w / 8, h)
    }
  })
  k.box(2.7, 0.04, 1.0, k.mat('#ffffff', { map: stripes, rough: 0.9, side: THREE.DoubleSide }), 1.8, 2.72, 0.42, { parent: g, rx: 24 })
  // дверь
  k.box(1.0, 2.1, 0.07, k.mat('#6a3729', { rough: 0.8 }), 4.35, 0.14, -0.1, { parent: g })
  k.plane(0.66, 0.8, k.mat('#2a3f49', { rough: 0.2 }), 4.35, 1.62, -0.06, { parent: g })
  k.ball(0.04, k.mat(OCHRE, { metal: 0.7, rough: 0.3 }), 4.72, 1.08, -0.03, { parent: g })
  k.box(1.5, 0.14, 0.45, k.mat('#b9b4a4', { rough: 1 }), 4.35, 0, 0.26, { parent: g })
  // «холя ногтей» и «ондулянсион на дому»
  board(k, signTex('holya', 1.2, 0.76, [{ text: 'ХОЛЯ', size: 0.25, color: RED }, { text: 'НОГТЕЙ', size: 0.22, color: INK }], { bg: PAPER, border: RED, worn: 0.5 }), 1.2, 0.76, 6.3, 2.2, 0.05, { parent: g })
  board(
    k,
    signTex('ondul', 1.2, 1.06, [{ text: 'ОНДУ-', size: 0.2, color: '#22364a' }, { text: 'ЛЯНСИОН', size: 0.2, color: '#22364a', ls: 0.03 }, { text: 'НА ДОМУ', size: 0.19, color: RED, ls: 0.04 }], { bg: PAPER, border: '#22364a', worn: 0.5 }),
    1.2,
    1.06,
    6.3,
    1.16,
    0.05,
    { parent: g },
  )
  k.litPane(2.2, 1.7, 1.8, 1.8, -2.1, ['dusk'], { parent: g })
  k.lamp(5, 1.8, 1.4, '#ffb060', 9, 9, ['dusk'])
  k.bake(g)
}

// ───────────── гостиница ─────────────

function hotel(k: Kit): void {
  const g = k.group(12, 0, 0)
  const holes: [number, number, number, number][] = [[0.9, 0.95, 1.2, 1.8], [3.5, 0.14, 1.6, 2.5], [6.6, 0.14, 1.0, 2.2]]
  for (let i = 0; i < 4; i++) holes.push([0.75 + i * 2.05, 4.7, 1.0, 1.7])
  const wm = k.tex(plaster('#c9a25e', { worn: 0.6, key: 'hotel' }), [4.3, 7.6], { rough: 0.95 })
  wall(k, 8.6, 7.6, wm, 0, 0, 0, holes, { parent: g })
  const side = k.mat('#a8854a', { rough: 1 })
  k.box(0.3, 7.6, 8, side, 0.15, 0, -4, { parent: g })
  k.box(0.3, 7.6, 8, side, 8.45, 0, -4, { parent: g })
  k.box(8, 7.4, 0.1, k.mat('#2a2f33', { rough: 1 }), 4.3, 0, -1.6, { parent: g })
  k.box(9.1, 0.32, 0.6, k.mat('#b08a48', { rough: 1 }), 4.3, 7.6, 0.05, { parent: g })
  k.box(8.7, 0.2, 0.14, k.mat('#b08a48', { rough: 1 }), 4.3, 3.2, 0.03, { parent: g })
  k.box(8.7, 0.55, 0.1, k.mat('#9c773c', { rough: 1 }), 4.3, 0, 0.04, { parent: g })
  roof(k, 8.6, 8, 1.5, k.texN(roofTin('#6c3b2c'), 4, 2, { rough: 0.7, metal: 0.2 }), 0, 7.92, 0, { parent: g })
  gableEnd(k, 8, 1.5, side, 0.25, 7.9, 0, g)
  gableEnd(k, 8, 1.5, side, 8.6, 7.9, 0, g)
  k.box(0.7, 1.4, 0.7, k.mat('#6a5646', { rough: 1 }), 1.6, 8.6, -3, { parent: g })
  k.box(0.7, 1.2, 0.7, k.mat('#6a5646', { rough: 1 }), 6.9, 8.6, -4, { parent: g })
  const fr = k.mat('#ece0bd', { rough: 0.9 })
  const curtain = k.mat('#f4efe0', { rough: 1, side: THREE.DoubleSide })
  for (let i = 0; i < 4; i++) {
    const wx = 0.75 + i * 2.05
    windowUnit(k, 1.0, 1.7, wx, 4.7, 0, { parent: g, frame: fr, cols: 2, rows: 2 })
    k.plane(0.42, 1.5, curtain, wx + 0.22, 5.55, -0.2, { parent: g })
    k.plane(0.42, 1.5, curtain, wx + 0.78, 5.55, -0.2, { parent: g })
  }
  windowUnit(k, 1.2, 1.8, 0.9, 0.95, 0, { parent: g, frame: fr, cols: 2, rows: 2 })
  board(k, signTex('hotel', 5.6, 0.92, [{ text: 'ГОСТИНИЦА', size: 0.5, color: OCHRE, ls: 0.32 }], { bg: INK, worn: 0.5 }), 5.6, 0.92, 4.3, 3.98, 0.06, { parent: g })
  // парадная дверь
  const dm = k.mat('#5a2c22', { rough: 0.8 })
  k.box(0.76, 2.4, 0.07, dm, 3.91, 0.14, -0.1, { parent: g })
  k.box(0.76, 2.4, 0.07, dm, 4.69, 0.14, -0.1, { parent: g })
  for (const dx of [3.91, 4.69]) k.plane(0.42, 0.8, k.mat('#37505c', { rough: 0.2 }), dx, 1.8, -0.06, { parent: g })
  k.box(2.3, 0.14, 0.6, k.mat('#b9b4a4', { rough: 1 }), 4.3, 0, 0.32, { parent: g })
  // парикмахерская при гостинице
  k.box(0.92, 2.1, 0.07, k.mat('#6a3729', { rough: 0.8 }), 7.1, 0.14, -0.1, { parent: g })
  k.plane(0.56, 0.7, k.mat('#37505c', { rough: 0.2 }), 7.1, 1.62, -0.06, { parent: g })
  board(k, signTex('hotel-barber', 1.9, 0.38, [{ text: 'ПАРИКМАХЕРСКАЯ', size: 0.19, color: RED, ls: 0.06 }], { bg: PAPER, worn: 0.5 }), 1.9, 0.38, 7.1, 2.66, 0.05, { parent: g })
  k.litPane(1.0, 1.7, 1.25, 5.55, -0.24, ['dusk', 'moon', 'night'], { parent: g })
  k.litPane(1.0, 1.7, 5.35, 5.55, -0.24, ['dusk'], { parent: g })
  k.litPane(1.2, 1.8, 1.5, 1.85, -0.24, ['dusk'], { parent: g })
  k.lamp(13.3, 5.4, 1.6, '#ffb060', 6, 9, ['dusk', 'moon', 'night'])
  k.bake(g)
}

// ───────────── пустырь ─────────────

function lot(k: Kit): THREE.Group {
  const g = k.group(21.5, 0, 0)
  const post = k.mat('#4f3f2c', { rough: 1 })
  // одиноко торчащие ворота
  k.box(0.32, 4.3, 0.32, post, 1.6, 0, 0, { parent: g, rz: 1.6 })
  k.box(0.32, 4.1, 0.32, post, 6.2, 0, 0, { parent: g, rz: -1.2 })
  k.box(5.4, 0.26, 0.34, post, 3.9, 4.12, 0, { parent: g, rz: -1.6 })
  const br = k.box(1.7, 0.16, 0.16, post, 2.3, 3.5, 0, { parent: g })
  br.rotation.z = -0.7
  k.bake(g)
  // поржавевшая вывеска, прислонённая к воротам
  board(
    k,
    signTex('milosti', 2.5, 1.6, [{ text: 'ПОГРЕБАЛЬНАЯ КОНТОРА', size: 0.15, color: '#ead9b6', weight: 500, ls: 0.08 }, { text: '«МИЛОСТИ', size: 0.33, color: '#f1e3c4', ls: 0.12 }, { text: 'ПРОСИМ»', size: 0.33, color: '#f1e3c4', ls: 0.12 }], { bg: '#8a4526', border: '#d9c39a', worn: 1, rust: true }),
    2.5,
    1.6,
    24.5,
    0.92,
    0.62,
    { rz: 8, rx: -13, frame: '#5e2c16' },
  )
  // палевый телёнок нежно лижет вывеску
  const c = k.group(26.5, 0, 0.95)
  const pale = k.mat('#dcc68a', { rough: 1 })
  const paleD = k.mat('#c9b071', { rough: 1 })
  k.ball(0.3, pale, 0, 0.66, 0, { parent: c, scale: [1.75, 1, 0.9] })
  for (const [lx, lz] of [[-0.36, -0.14], [-0.3, 0.16], [0.36, -0.14], [0.42, 0.16]]) {
    k.cyl(0.055, 0.045, 0.5, lx < 0 ? pale : paleD, lx, 0.02, lz, { parent: c })
    k.box(0.1, 0.05, 0.12, k.mat('#2a2119'), lx, 0, lz, { parent: c })
  }
  k.tube([[0.5, 0.74, 0], [0.62, 0.6, 0], [0.6, 0.34, 0]], 0.018, paleD, { parent: c })
  const head = k.group(-0.46, 0.78, 0, { parent: c })
  k.cyl(0.13, 0.16, 0.36, pale, 0, -0.08, 0, { parent: head, rz: 62 })
  k.ball(0.16, pale, -0.32, 0.08, 0, { parent: head, scale: [1.35, 0.95, 0.9] })
  k.ball(0.09, k.mat('#efe0b4', { rough: 1 }), -0.5, 0.04, 0, { parent: head, scale: [1.1, 0.9, 0.9] })
  k.ball(0.022, k.mat(INK), -0.36, 0.14, 0.13, { parent: head, cast: false })
  k.box(0.1, 0.02, 0.07, paleD, -0.22, 0.2, 0.13, { parent: head, rz: -30 })
  const tongue = k.box(0.14, 0.02, 0.05, k.mat('#d9837a', { rough: 0.6 }), -0.6, 0.0, 0, { parent: head })
  k.anim((t) => {
    head.rotation.z = Math.sin(t * 4.2) * 0.07
    tongue.position.x = -0.6 - Math.max(0, Math.sin(t * 4.2)) * 0.05
  })
  return c
}

// ───────────── люди ─────────────

function people(k: Kit): void {
  // утро и вечер: трое у врат «Нимфы»
  const gateTrio = k.group()
  const trio = [-15.6, -14.5, -13.4].map((x) => nymph(k, x, 1.05, { armL: ARMS.front, armR: ARMS.front }, { parent: gateTrio }))
  k.when((f) => f.nym === 'gate', gateTrio)
  k.fx('bow', 3.2, (p) => {
    trio.forEach((n, i) => {
      const q = Math.max(0, Math.min(1, p * 1.15 - i * 0.05))
      n.torso.rotation.x = Math.sin(q * Math.PI * 2 - Math.PI / 2) * 0.5 * 0.42 + 0.21
      if (p >= 1) n.torso.rotation.x = 0
    })
  })
  // сумерки: на корточках у чугунного горшочка
  const squat = k.group()
  nymph(k, 4.7, 1.25, { sit: true, turn: 60, bow: 24, armR: ARMS.reach, armL: ARMS.lap }, { parent: squat })
  nymph(k, 5.6, 0.75, { sit: true, turn: 0, bow: 24, armR: ARMS.reach, armL: ARMS.lap }, { parent: squat })
  nymph(k, 6.5, 1.25, { sit: true, turn: -60, bow: 24, armL: ARMS.reach, armR: ARMS.lap }, { parent: squat })
  k.cyl(0.2, 0.14, 0.22, k.mat('#17120f', { rough: 0.7, metal: 0.4 }), 5.6, 0.14, 1.5, { parent: squat })
  k.cyl(0.17, 0.17, 0.02, k.mat('#8a7a55', { rough: 1 }), 5.6, 0.34, 1.5, { parent: squat })
  k.when((f) => f.nym === 'squat', squat)
  const line = k.group()
  for (const x of [4.6, 5.6, 6.6]) nymph(k, x, 1.2, {}, { parent: line })
  k.when((f) => f.nym === 'line', line)

  // Безенчук
  const atDoor = bezenchuk(k, -4.82, 0.72, { lean: 7, armL: ARMS.crossed, armR: ARMS.crossedB, head: [-8, 4] })
  k.when((f) => f.bez === 'door', atDoor.root)
  const follow = bezenchuk(k, -11.6, 2.4, { turn: -62, armR: ARMS.wave })
  k.when((f) => f.bez === 'follow', follow.root)
  k.anim((t) => {
    follow.armR.rotation.x = -2.75 + Math.sin(t * 5) * 0.25
  })
  const atGate = bezenchuk(k, 1.85, 0.8, { lean: -8, armR: ARMS.chest, head: [14, 0] })
  k.ball(0.07, k.mat('#c8a058', { rough: 1 }), 0.02, 1.02, 0.36, { parent: atGate.root, scale: [1.5, 0.8, 1] }) // хлеб
  k.ball(0.04, k.mat('#efe9cf', { rough: 0.6 }), -0.24, 0.72, 0.1, { parent: atGate.root }) // лук
  k.when((f) => f.bez === 'gate' || f.nym === 'line', atGate.root)

  // при луне: картуз прижат к груди
  const moon = bezenchuk(k, -3.2, 5.6, { armR: ARMS.chest, head: [0, -8] }, { bare: true })
  k.cyl(0.11, 0.11, 0.07, k.mat('#231e1b', { rough: 1 }), 0, 1.06, 0.2, { parent: moon.root, rx: 80 })
  k.when((f) => f.bez === 'moon' || f.bez === 'away', moon.root)
  let awayT = -1
  k.flagHooks.push((f) => {
    awayT = f.bez === 'away' ? 0 : -1
    if (f.bez !== 'away') {
      moon.root.position.set(-3.2, 0, 5.6)
      moon.root.rotation.set(0, 0, 0)
    }
  })
  k.anim((_t, dt) => {
    if (awayT < 0) return
    awayT += dt
    // «балансируя картузом, но все же шатаясь, отправился восвояси»
    moon.root.rotation.y = Math.min(1.5, awayT * 1.2)
    moon.root.position.x = -3.2 + Math.max(0, awayT - 0.8) * 1.1
    moon.root.position.z = 5.6 - Math.max(0, awayT - 0.8) * 0.5
    moon.root.rotation.z = Math.sin(awayT * 3.4) * 0.12
    moon.root.visible = awayT < 9
  })

  // глубокая ночь: спутники идут по улице
  const walkers = k.group()
  bezenchuk(k, -8.2, 5.8, { turn: 78, armR: ARMS.chest }, { tulup: true }, { parent: walkers })
  ippolit(k, -6.9, 6.2, { turn: 82, head: [-30, 0] }, { hat2: true }, { parent: walkers })
  k.when((f) => f.bez === 'walk', walkers)
}

/** Пожарный обоз на тощих лошадях. */
function fireWagon(k: Kit): void {
  const g = k.group(-46, 0, 7.2)
  const red = k.mat('#8a2c20', { rough: 0.8 })
  const wood = k.mat('#3a2a1c', { rough: 1 })
  const brass = '#c7a23c'
  k.box(3.6, 0.16, 1.5, red, 0, 0.95, 0, { parent: g })
  k.cyl(0.55, 0.55, 1.5, red, -0.5, 1.1, 0.75, { parent: g, rx: -90, seg: 16 }) // бочка
  k.box(0.14, 0.9, 0.14, wood, 0.9, 1.1, 0, { parent: g })
  k.box(1.7, 0.1, 0.1, wood, 0.9, 2.0, 0, { parent: g, rz: 10 }) // коромысло насоса
  for (const [wx, wz] of [[-1.2, 0.82], [1.2, 0.82], [-1.2, -0.82], [1.2, -0.82]]) {
    const w = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.05, 6, 20), wood)
    w.position.set(wx, 0.55, wz)
    w.castShadow = true
    g.add(w)
    for (const a of [0, 60, 120]) k.box(0.95, 0.05, 0.04, wood, wx, 0.525, wz, { parent: g, rz: a })
  }
  for (const fx of [-1.5, -0.2, 1.5]) {
    puppet(k, { h: 1.7, coat: '#56606a', coatLen: 0.3, legs: '#cfc6a8', hat: 'helmet', hatC: brass, skin: '#cbb096', mustache: '#3a2a1e', pose: { sit: true, armL: ARMS.lap, armR: ARMS.lap } }, fx, 0.55, { parent: g }).root.position.y = 0.62
  }
  // лошади
  const horse = (hx: number, col: string) => {
    const m = k.mat(col, { rough: 1 })
    const h = k.group(hx, 0, 0, { parent: g })
    k.ball(0.36, m, 0, 1.32, 0, { parent: h, scale: [2.3, 0.9, 0.72] })
    const legs = [[-0.6, -0.14], [-0.5, 0.14], [0.56, -0.14], [0.66, 0.14]].map(([lx, lz]) => k.cyl(0.06, 0.045, 1.1, m, lx, 0, lz, { parent: h }))
    k.cyl(0.14, 0.2, 0.8, m, 0.86, 1.36, 0, { parent: h, rz: -38 })
    k.ball(0.17, m, 1.5, 2.02, 0, { parent: h, scale: [1.7, 0.85, 0.75] })
    k.tube([[-0.82, 1.4, 0], [-1.04, 1.1, 0], [-1.0, 0.6, 0]], 0.03, m, { parent: h })
    for (const rx of [-0.3, -0.1, 0.1]) k.box(0.02, 0.36, 0.5, k.mat('#77665a', { rough: 1 }), rx, 1.14, 0, { parent: h, cast: false }) // рёбра
    k.anim((t) => legs.forEach((l, i) => (l.rotation.z = Math.sin(t * 9 + i * 1.7) * 0.3)))
  }
  horse(3.6, '#3a2c22')
  horse(5.6, '#2e231b')
  k.box(3.2, 0.06, 0.06, wood, 3.2, 1.05, 0.4, { parent: g })
  // фонарь
  k.ball(0.09, k.glow('#ffd98a'), 1.9, 1.9, 0.6, { parent: g })
  const lantern = new THREE.PointLight(0xffb866, 14, 14, 1.6)
  lantern.position.set(1.9, 1.9, 0.9)
  g.add(lantern)
  k.when((f) => f.fire === '1', g)
  let run = false
  k.flagHooks.push((f) => {
    const on = f.fire === '1'
    if (on && !run) g.position.x = -46
    run = on
  })
  k.anim((_t, dt) => {
    if (run && g.position.x < 60) g.position.x += dt * 7.5
  })
}

// ───────────── освещение по времени суток ─────────────

const times: Record<string, TimePreset> = {
  morning: {
    sky: ['#aab8b8', '#dcd6bc', '#f2e6c4'],
    sun: { dir: [0.5, 0.6, 0.62], color: '#fff0cf', power: 3.6 },
    hemi: { sky: '#d5e0e4', ground: '#7a6a56', power: 1.15 },
    fog: { color: '#e0d8c2', density: 0.0105 },
    exposure: 1.3,
    sat: 0.46,
    disc: { pos: [84, 70, -220], r: 8, color: '#fff7de', glow: 0.6 },
    clouds: { color: '#fffaf0', opacity: 0.5 },
    vignette: 0.3,
  },
  evening: {
    sky: ['#7d95a4', '#b5c8c8', '#e8d0b2'],
    sun: { dir: [-0.75, 0.3, 0.55], color: '#ffd4a0', power: 2.2 },
    hemi: { sky: '#a3b8c6', ground: '#4a4038', power: 0.75 },
    fog: { color: '#b7bfbb', density: 0.014 },
    sat: 0.36,
    clouds: { color: '#f3d9c2', opacity: 0.45 },
    vignette: 0.5,
  },
  dusk: {
    sky: ['#17232f', '#3a4756', '#d2683a'],
    sun: { dir: [-0.8, 0.12, -0.55], color: '#ff9a5a', power: 1.1 },
    hemi: { sky: '#40536a', ground: '#1c1814', power: 0.6 },
    fog: { color: '#5b4c4a', density: 0.018 },
    exposure: 1.1,
    sat: 0.42,
    stars: 0.25,
    clouds: { color: '#e0825a', opacity: 0.4 },
    lit: true,
    vignette: 0.6,
  },
  moon: {
    sky: ['#06141a', '#0f2a30', '#1d4a44'],
    sun: { dir: [-0.1, 0.72, 0.62], color: '#a9e6c4', power: 1.5 },
    hemi: { sky: '#215049', ground: '#0a1412', power: 0.6 },
    fog: { color: '#12302d', density: 0.015 },
    exposure: 1.2,
    sat: 0.22,
    disc: { pos: [-22, 37, -220], r: 8.5, color: '#dcf6e3', glow: 0.5 },
    stars: 0.9,
    clouds: { color: '#2e5a52', opacity: 0.35 },
    lit: true,
    ink: '#05110e',
    paper: '#c6efd4',
    vignette: 0.62,
  },
  night: {
    sky: ['#04080b', '#0a1218', '#121d25'],
    sun: { dir: [0.2, 0.8, 0.5], color: '#8fa3b8', power: 0.5 },
    hemi: { sky: '#1c2a36', ground: '#07090a', power: 0.5 },
    fog: { color: '#0b1318', density: 0.019 },
    exposure: 1.25,
    sat: 0.25,
    stars: 0.8,
    lit: true,
    ink: '#04070a',
    paper: '#c9d3da',
    vignette: 0.7,
  },
}

export const street3d: Scene3D = {
  id: 'street',
  title: 'Улица имени товарища Губернского',
  fov: 30,
  shadow: { center: [0, 0, 0], size: 36 },
  defaultTime: 'morning',
  times,
  build(k) {
    ground(k)
    farTown(k)
    nympha(k)
    fence(k, -12.4, -10.15, -0.2, 1.9, k.mat('#7d6848', { rough: 1 }), { jitter: 0.1 })
    tree(k, -11.2, -1.6, 7.6, '#33291f', 21)
    const bezSign = bezShop(k)
    spruceGate(k)
    barber(k)
    hotel(k)
    lot(k)
    people(k)
    fireWagon(k)
    // передний план: забор и деревья у самого крыльца
    fence(k, -36, -24.5, 9.2, 1.5, k.mat('#2b241d', { rough: 1 }), { jitter: 0.25, gap: 0.07 })
    fence(k, 18.5, 34, 9.4, 1.4, k.mat('#2b241d', { rough: 1 }), { jitter: 0.25, gap: 0.07 })
    tree(k, -24.5, 9.6, 8.5, '#241d17', 33)
    tree(k, 19.4, 9.8, 9, '#241d17', 41)
    // дым из трубы Безенчука
    const puffs = [0, 1, 2, 3].map((i) => k.puff('#cfc8b4', 0.8, -4.1, 5.6 + i, -2.6, 0.4))
    k.anim((t) => {
      puffs.forEach((p, i) => {
        const q = (t * 0.22 + i / puffs.length) % 1
        p.position.set(-4.1 + q * 1.6, 5.5 + q * 3.4, -2.6)
        p.scale.setScalar(0.5 + q * 1.8)
        p.material.opacity = 0.42 * (1 - q)
      })
    })
    // ночью ветер дерётся с вывесками
    let windy = false
    k.timed.push((time) => {
      windy = time === 'night'
      if (!windy) bezSign.rotation.z = (-2.4 * Math.PI) / 180
    })
    k.anim((t) => {
      if (windy) bezSign.rotation.z = (-2.4 * Math.PI) / 180 + Math.sin(t * 5.2) * 0.07 + Math.sin(t * 13) * 0.02
    })
  },
  views: {
    wide: { at: [-2, 2.7, 0], w: 26, h: 9.6 },
    town: { at: [0, 3.3, 0], w: 44, h: 11 },
    opening: { at: [1.5, 2.9, 0], w: 24, h: 9, yaw: 5 },
    porch: { at: [-9, 2.7, 0], w: 22, h: 9, yaw: -3 },
    nymph: { at: [-21.4, 2.6, 0], w: 13.5, h: 6.6, yaw: -6 },
    nymphs: { at: [-14.5, 1.75, 1], w: 6.6, h: 4.1 },
    bezshop: { at: [-5.6, 2.3, 0], w: 11, h: 6.2 },
    bezdoor: { at: [-5.1, 1.5, 0.7], w: 5.4, h: 3.5, yaw: 4 },
    follow: { at: [-13.2, 1.8, 1.6], w: 8.6, h: 4.7 },
    barber: { at: [7.2, 2.6, 0], w: 10, h: 6.2, yaw: 4 },
    hotel: { at: [16.3, 4.1, 0], w: 11.5, h: 9.2, yaw: 5 },
    lot: { at: [25.4, 1.7, 0.6], w: 7.6, h: 4.5, yaw: 7 },
    bezgate: { at: [1.4, 1.6, 0.9], w: 6.2, h: 3.9 },
    pot: { at: [5.6, 0.95, 1.2], w: 4.8, h: 2.9 },
    supper: { at: [3.4, 1.8, 1], w: 9.6, h: 4.9 },
    moonbez: { at: [-3.2, 2.9, 3], w: 11, h: 7.4, pitch: 1 },
    walk: { at: [-7.4, 1.7, 6], w: 7.2, h: 4.3 },
  },
  hotspots: {
    nymph: [-19.2, 2.0, 0.2],
    bezshop: [-8.65, 1.7, 0.15],
    barber: [5.0, 1.9, 0.2],
    lot: [24.5, 1.6, 0.9],
  },
}
