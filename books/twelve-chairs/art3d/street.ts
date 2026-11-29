// Улица имени товарища Губернского — в объёме.
// Слева «Нимфа» с её вратами, правее — заведение Безенчука с еловыми воротами, цирульня
// «Пьер и Константин», гостиница с парикмахерской и пустырь с палевым телёнком.
// Фасады стоят в плоскости z = 0, зритель смотрит с крыльца Ипполита Матвеевича.
// Глава IV: левее «Нимфы» — аптека; флаг ipp=pharmacy — Ипполит Матвеевич идёт по мосткам и сворачивает к её двери.

import * as THREE from 'three'
import type { Scene3D, TimePreset } from '../../../src/stage3d/diorama'
import { beast, type BeastLook } from '../../../src/stage3d/beast'
import { ARMS, doll } from '../../../src/stage3d/doll'
import { coffin, fence, pole, roof, tree, wall, weeds, windowUnit, wire, type Kit } from '../../../src/stage3d/kit'
import { canvasTex, mud, planks, plaster, roofTin, signTex } from '../../../src/stage3d/textures'
import { BEZENCHUK, BEZENCHUK_TULUP, FIREMAN, FYODOR_STREET, IPPOLIT_HAT, NYMPHS, bezenchuk, fireman, ippolit, nymph } from './cast'

/** «Палевый теленок» у вывески и тощие лошади пожарного обоза — лепятся заранее, в фоновых потоках. */
const CALF: BeastLook = { kind: 'calf', coat: '#d8c288', muzzle: '#efe2bf' }
const HORSES: BeastLook[] = [
  { kind: 'horse', coat: '#3a2c22', ribs: 1, mane: '#16110d' },
  { kind: 'horse', coat: '#2e231b', ribs: 1, mane: '#16110d' },
]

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
  k.litPane(1.1, 1.0, 6.65, 1.65, -0.2, ['dusk', 'moon', 'night'], { parent: g })
  k.lamp(-3.3, 1.6, 0.9, '#ffb060', 5, 7, ['dusk', 'moon'])
  // глубокой ночью у мастера ещё теплится окно — свет ложится на мостки
  k.lamp(-3.6, 1.7, 1.6, '#ffb060', 9, 11, ['night'])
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
  // «палевый теленок … нежно лизал поржавевшую вывеску»
  const calf = beast(k, CALF, 26.5, 0.95)
  calf.lick = 0.7
  return calf.root
}

// ───────────── люди ─────────────

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

function people(k: Kit): void {
  // ── «нимфы»: у врат (утро, вечер), на корточках у чугунного горшочка, навытяжку (сумерки) ──
  const nym = [0, 1, 2].map((i) => nymph(k, i, -15.6 + i * 1.1, 1.05, { armL: ARMS.front, armR: ARMS.front }))
  const pot = k.group(5.6, 0, 1.55)
  k.cyl(0.2, 0.14, 0.22, k.mat('#17120f', { rough: 0.7, metal: 0.4 }), 0, 0, 0, { parent: pot })
  k.cyl(0.18, 0.18, 0.02, k.mat('#8a7a55', { rough: 1 }), 0, 0.2, 0, { parent: pot })
  const steel = k.mat('#b9b2a0', { rough: 0.35, metal: 0.7 })
  const spoons = nym.map((d) => {
    const sp = k.group(0, -0.105, 0.035, { parent: d.armR.c })
    k.box(0.01, 0.14, 0.005, steel, 0, -0.07, 0, { parent: sp, rx: -62 })
    k.ball(0.022, steel, 0, -0.075, 0.12, { parent: sp, scale: [1, 0.35, 1.4] })
    return sp
  })
  const SQUAT: [number, number, number][] = [
    [4.85, 1.3, 68],
    [5.6, 0.82, 0],
    [6.35, 1.3, -68],
  ]
  let nymSt = '-'
  k.flagHooks.push((f) => {
    const st = f.nym ?? ''
    if (st === nymSt) return
    nymSt = st
    pot.visible = st === 'squat'
    nym.forEach((d, i) => {
      d.root.visible = st === 'gate' || st === 'squat' || st === 'line'
      spoons[i].visible = st === 'squat'
      if (st === 'gate') d.place(-15.6 + i * 1.1, 1.05).set({ turn: 10 - i * 10, bow: 0, head: [0, 3], armL: ARMS.front, armR: ARMS.front, legL: [0, 3, 0], legR: [0, 3, 0] })
      else if (st === 'squat') {
        const [x, z, turn] = SQUAT[i]
        d.place(x, z).set({ turn, squat: true, armL: ARMS.lap, armR: ARMS.reach, head: [0, 14] })
      } else if (st === 'line') {
        // «при виде Ипполита Матвеевича гробовщики вытянулись, как солдаты»
        d.place(4.6 + i, 1.2).set({ turn: 0, bow: -3, head: [0, -4], armL: [0, 3, 4, 0], armR: [0, 3, 4, 0], legL: [0, 2, 0], legR: [0, 2, 0] })
      }
    })
  })
  // «облизывая ложки, ели из чугунного горшочка гречневую кашу»
  k.anim((t) => {
    if (nymSt !== 'squat') return
    nym.forEach((d, i) => {
      const q = (t * 0.4 + i * 0.37) % 1
      const up = smooth(0.2, 0.42, q) * (1 - smooth(0.78, 0.95, q))
      d.v.armR0 = 52 - up * 6
      d.v.armR1 = -6 - up * 10
      d.v.armR2 = 52 + up * 82
      d.v.headX = 18 - up * 16
      if (q > 0.45 && q < 0.5) d.say(0.6)
    })
  })
  // «враз поклонились»
  k.fx('bow', 3.4, (p) => {
    if (nymSt !== 'gate') return
    nym.forEach((d, i) => {
      const q = Math.min(1, Math.max(0, p * 1.2 - i * 0.07))
      const b = Math.pow(Math.sin(Math.PI * q), 0.7)
      d.v.bow = 42 * b
      d.v.headX = 3 + 12 * b
      d.v.armL2 = 58 - 26 * b
      d.v.armR2 = 58 - 26 * b
    })
  })

  // ── Безенчук ──
  for (const d of nym) k.talker('nym', d)
  const bez = bezenchuk(k, -4.82, 0.72)
  k.talker('bez', bez)
  const bread = k.ball(0.06, k.mat('#c8a058', { rough: 1 }), 0, -0.11, 0.05, { parent: bez.armR.c, scale: [1.4, 0.8, 1] })
  const onion = k.ball(0.035, k.mat('#efe9cf', { rough: 0.6 }), 0, -0.1, 0.04, { parent: bez.armL.c })
  let bezSt = '-'
  let stagger = false
  const stateOf = (f: Record<string, string>) =>
    ['door', 'follow', 'moon', 'away'].includes(f.bez) ? f.bez : f.bez === 'gate' || f.nym === 'line' ? 'gate' : ''
  k.flagHooks.push((f) => {
    const st = stateOf(f)
    if (st === bezSt) return
    const was = bezSt
    bezSt = st
    bez.root.visible = st !== ''
    bread.visible = onion.visible = st === 'gate'
    bez.sway = 0.55
    stagger = false
    if (st !== 'moon' && st !== 'away') bez.hat(false)
    if (st === 'door') {
      // «прислонясь к дверному косяку и скрестив руки»
      bez.place(-4.82, 0.72).set({ turn: 14, lean: 6, bow: 0, armL: ARMS.crossed, armR: ARMS.crossedB, head: [-12, 4] })
    } else if (st === 'follow') {
      bez.place(-11.6, 2.4).set({ turn: -62, lean: 0, armL: ARMS.down, armR: ARMS.wave, head: [24, -4] })
    } else if (st === 'gate') {
      // «прислонясь к еловым воротам, закусывал хлебом и луком»
      bez.place(1.85, 0.8).set({ turn: 16, lean: -7, armR: ARMS.chest, armL: [24, -10, 74, 0], head: [14, 0] })
    } else if (st === 'moon') {
      // «прижимая к груди картуз»
      bez.place(-3.2, 5.6).set({ turn: 0, lean: 0, armR: ARMS.chest, armL: ARMS.down, head: [0, -8] })
      bez.hat(true, 'R')
    } else if (st === 'away') {
      // «балансируя картузом, но все же шатаясь, отправился восвояси»
      if (was !== 'moon') {
        bez.place(-3.2, 5.6)
        bez.hat(true, 'R')
      }
      bez.sway = 2.2
      stagger = true
      void bez.pose({ armR: [30, 62, 24, 0], armL: [10, 34, 20, 0], head: [0, 2] }, 0.6).then(() => (stagger ? bez.walkTo(9, 4.2, 0.85) : undefined))
    }
  })
  k.anim((t) => {
    if (bezSt === 'follow') {
      bez.v.armR0 = 150 + Math.sin(t * 5) * 14
      if (Math.sin(t * 0.9) > 0.6) bez.say(0.8)
    } else if (bezSt === 'gate') {
      const q = (t * 0.33) % 1
      const up = smooth(0.1, 0.3, q) * (1 - smooth(0.55, 0.75, q))
      bez.v.armR0 = 22 + up * 18
      bez.v.armR2 = 124 + up * 18
      if (q > 0.3 && q < 0.33) bez.say(1.4)
    } else if (bezSt === 'away') {
      bez.v.armR1 = 62 + Math.sin(t * 2.3) * 16
      bez.v.armL1 = 34 - Math.sin(t * 2.3) * 12
    }
  })

  // ── глубокая ночь: спутники идут по улице ──
  const walkB = bezenchuk(k, -11.6, 5.9, { turn: 90, armR: ARMS.chest }, { tulup: true })
  const walkI = ippolit(k, -12.8, 6.3, { turn: 90, head: [-24, 0] }, { hat: true })
  k.talker('bez', walkB)
  k.talker('ipp', walkI)
  let walking = false
  k.flagHooks.push((f) => {
    const on = f.bez === 'walk'
    walkB.root.visible = walkI.root.visible = on
    if (on === walking) return
    walking = on
    if (!on) return
    walkB.place(-11.6, 5.9, 90)
    walkI.place(-12.8, 6.3, 90)
    void walkB.walkTo(-5.6, 5.9, 0.8).then(() => walkB.pose({ turn: 70, armR: [40, -10, 90, 0] }, 0.6))
    void walkI.walkTo(-6.9, 6.3, 0.8).then(() => walkI.pose({ turn: 100, head: [-30, 2] }, 0.6))
  })
  k.anim((t) => {
    if (walking && Math.sin(t * 0.7) > 0.2) walkB.say(0.5)
  })
}

/**
 * Глава III: «Исповедав умирающую Клавдию Ивановну, … отец Федор Востриков, вышел из дома Воробьянинова
 * в полном ажиотаже и всю дорогу до своей квартиры прошел, рассеянно глядя по сторонам и смущенно улыбаясь».
 * Дом Воробьянинова — за спиной зрителя: батюшка выходит с крыльца и уходит по улице влево.
 */
function fyodorLeaves(k: Kit): void {
  const f = doll(k, FYODOR_STREET, -1.4, 9.2, { turn: 200, armL: ARMS.down, armR: ARMS.down })
  k.talker('fyodor', f)
  let on = false
  k.flagHooks.push((fl) => {
    const st = fl.fyodor === 'leave'
    f.root.visible = st
    if (st === on) return
    on = st
    if (!st) return
    f.place(-1.4, 9.2, 200)
    // сперва — пару шагов с крыльца, потом по улице, не разбирая луж
    void f
      .walkTo(-2.6, 7.6, 0.5)
      .then(() => (on ? f.walkTo(-8.5, 6.6, 0.55) : undefined))
      .then(() => (on ? f.walkTo(-10.2, 6.2, 0.55) : undefined))
  })
  k.anim((t) => {
    if (!on) return
    // поглядывает то вправо, то влево, то на небо — и улыбается в бороду
    f.v.headY = Math.sin(t * 0.62) * 42 + Math.sin(t * 1.7) * 6
    f.v.headX = -6 + Math.sin(t * 0.9 + 1) * 5
    f.v.armR2 = 30 + Math.sin(t * 1.1) * 10
  })
}

/**
 * Глава IV: «По дороге он завернул в аптеку». Аптека — каменный дом левее «Нимфы»: витрина с аптечными шарами
 * (красным и зелёным), вывеска, дверь с колокольчиком; Ипполит Матвеевич идёт по мосткам и сворачивает к двери.
 */
function pharmacyFront(k: Kit): void {
  const g = k.group(-39.4, 0, 0)
  const wm = k.tex(plaster('#b8ae98', { worn: 0.6, key: 'st-pharm' }), [4, 4.4], { rough: 0.95 })
  wall(k, 10.6, 4.4, wm, 0, 0, 0, [[1.0, 0.9, 3.0, 2.2], [5.2, 0.14, 1.2, 2.4], [7.6, 0.9, 2.2, 2.2]], { parent: g })
  const side = k.mat('#9a907a', { rough: 1 })
  k.box(0.3, 4.4, 7, side, 0.15, 0, -3.5, { parent: g })
  k.box(0.3, 4.4, 7, side, 10.45, 0, -3.5, { parent: g })
  k.box(10.2, 4.2, 0.1, k.mat('#2a2622', { rough: 1 }), 5.3, 0, -1.8, { parent: g })
  k.box(11, 0.3, 0.5, k.mat('#8a8070', { rough: 1 }), 5.3, 4.4, 0.05, { parent: g })
  k.box(10.8, 0.5, 0.1, k.mat('#7a705e', { rough: 1 }), 5.3, 0, 0.04, { parent: g })
  roof(k, 10.6, 7, 1.6, k.texN(roofTin('#4a4844'), 5, 2, { rough: 0.7, metal: 0.2 }), 0, 4.4, 0, { parent: g })
  gableEnd(k, 7, 1.6, side, 0.25, 4.4, 0, g)
  gableEnd(k, 7, 1.6, side, 10.6, 4.4, 0, g)
  const fr = k.mat('#e4dccb', { rough: 0.9 })
  windowUnit(k, 3.0, 2.2, 1.0, 0.9, 0, { parent: g, frame: fr, cols: 3, rows: 2 })
  windowUnit(k, 2.2, 2.2, 7.6, 0.9, 0, { parent: g, frame: fr, cols: 2, rows: 2 })
  // шары с цветной водой в витрине
  for (const [x, c] of [
    [1.9, '#c42a1e'],
    [3.1, '#2e8a5a'],
  ] as [number, string][]) {
    k.cyl(0.03, 0.04, 0.3, k.mat('#c9a24a', { rough: 0.3, metal: 0.8 }), x, 0.92, -0.35, { parent: g })
    k.ball(0.26, k.mat(c, { rough: 0.05, transparent: true, opacity: 0.85 }), x, 1.48, -0.35, { parent: g })
  }
  // дверь и ступень
  k.box(1.2, 2.4, 0.07, k.mat('#3e5a46', { rough: 0.7 }), 5.8, 0.14, -0.12, { parent: g })
  k.plane(0.8, 0.9, k.mat('#37505c', { rough: 0.2 }), 5.8, 1.8, -0.07, { parent: g })
  k.box(1.8, 0.14, 0.6, k.mat('#b9b4a4', { rough: 1 }), 5.8, 0, 0.32, { parent: g })
  board(k, signTex('pharmacy', 6.2, 0.9, [{ text: 'АПТЕКА', size: 0.56, color: PAPER, ls: 0.42 }], { bg: '#2a3a30', border: OCHRE, worn: 0.4 }), 6.2, 0.9, 5.3, 3.72, 0.06, { parent: g })
  // белый крест на вывеске-флажке
  const flag = k.group(10.4, 3.0, 0.4, { parent: g })
  k.box(0.04, 0.6, 0.04, k.mat('#2a2622', { metal: 0.5 }), 0, -0.3, 0, { parent: flag })
  k.box(0.7, 0.7, 0.04, k.mat('#efe6d0', { rough: 0.8 }), 0.4, -0.35, 0.03, { parent: flag })
  k.box(0.42, 0.12, 0.02, k.mat(RED, { rough: 0.6 }), 0.4, -0.06, 0.06, { parent: flag })
  k.box(0.12, 0.42, 0.02, k.mat(RED, { rough: 0.6 }), 0.4, -0.21, 0.06, { parent: flag })
  k.bake(g)
  // мостки перед аптекой
  const walk = k.texN(planks('#a98c62', { dir: 'v', n: 12, worn: 0.8 }), 5, 1, { rough: 0.95 })
  k.box(12.2, 0.14, 1.7, walk, -34.1, 0, 0.95)
}

/** Глава IV: Ипполит Матвеевич в шляпе идёт со службы по мосткам — и заворачивает в аптеку. */
function ippToPharmacy(k: Kit): void {
  const d = ippolit(k, -19, 0.95, { turn: -90, armL: ARMS.down, armR: ARMS.down }, { hat: true })
  k.talker('ipp', d)
  d.root.position.y = 0.14
  d.root.visible = false
  let on = false
  let seq = 0
  k.flagHooks.push((f) => {
    const st = f.ipp === 'pharmacy'
    d.root.visible = st
    if (st === on) return
    on = st
    if (!st) return
    const my = ++seq
    d.place(-19, 0.95, -90).set({ bow: 3, head: [0, 2, 0], armL: ARMS.down, armR: ARMS.down })
    void d
      .walkTo(-33.0, 0.95, 1.0)
      .then(() => (on && my === seq ? d.pose({ turn: 180, head: [0, -4, 0] }, 0.6) : undefined))
      .then(() => (on && my === seq ? d.walkTo(-33.6, 0.3, 0.6) : undefined))
  })
  k.anim((t) => {
    if (!on) return
    d.v.headY = Math.sin(t * 0.5) * 14
  })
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
    const f = fireman(k, fx, 0.4, { sit: true, turn: 90, armL: ARMS.lap, armR: ARMS.lap }, { parent: g })
    f.root.position.y = 0.6
  }
  void brass
  // тощие лошади
  const horses = [3.6, 5.6].map((hx, i) => {
    const hb = beast(k, HORSES[i], hx, 0, { parent: g })
    hb.root.rotation.y = Math.PI
    return hb
  })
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
    for (const hb of horses) hb.walk = run ? 1 : 0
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
    // «Луна давно сгинула. Было по-зимнему холодно» — светает едва-едва
    sky: ['#05090c', '#0d161d', '#22323e'],
    sun: { dir: [0.5, 0.45, 0.75], color: '#a9bdd0', power: 2.6 },
    hemi: { sky: '#46627a', ground: '#10161b', power: 1.5 },
    fog: { color: '#0e1820', density: 0.014 },
    exposure: 2.0,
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
  cast: [BEZENCHUK, BEZENCHUK_TULUP, IPPOLIT_HAT, ...NYMPHS, FIREMAN, FYODOR_STREET],
  beasts: [CALF, ...HORSES],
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
    fyodorLeaves(k)
    pharmacyFront(k)
    ippToPharmacy(k)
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
    // глава III
    fyodor: { at: [-6.4, 1.8, 7.3], w: 9.4, h: 4.9, yaw: -4 },
    // глава IV
    pharmacy: { at: [-33.0, 2.4, 0.4], w: 11, h: 8 },
    ippwalk: { at: [-25.0, 1.7, 0.9], w: 9, h: 6.6 },
  },
  hotspots: {
    nymph: [-19.2, 2.0, 0.2],
    bezshop: [-8.65, 1.7, 0.15],
    barber: [5.0, 1.9, 0.2],
    lot: [24.5, 1.6, 0.9],
    pharmacy: [-33.6, 3.0, 0.2],
  },
}
