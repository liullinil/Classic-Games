// Гамбсовский стул — главный предмет романа, один на всю книгу.
// «Ореховый стул с гнутыми ножками, обитый светлым английским ситцем в цветочках» (гл. VIII);
// гарнитур «Диван, дюжина стульев и круглый столик о шести ножках. Мебель была превосходная, гамбсовская…»
//
// Эпоха Александра Второго: передние ножки-кабриоли с коленом и копытцем, задние — саблей, спинка-медальон
// с резным навершием, сиденье с выпуклым передом, обивка на медных гвоздиках. Стул стоит лицом к +Z,
// подушка сиденья — на высоте ~0,43–0,5 м.
//
// Вспоротый стул (концессионеры вскрывают сиденье за сиденьем): ситец рассечён крест-накрест и отвёрнут
// лоскутами, наружу лезут мочало, конский волос и пружины. Собрать: gambsChair(k, x, z, поворот, { ripped })
// — и переключать флагом: k.when((f) => f.chair === 'ripped', c.ripped!) / k.when((f) => f.chair !== 'ripped', c.cushion).

import * as THREE from 'three'
import type { Kit, V3 } from '../../../../src/stage3d/kit'
import { chintz } from '../../../../src/stage3d/textures'
import { rod, soft, taper, type P2 } from './shapes'

export interface ChairMats {
  wood: THREE.Material
  dark: THREE.Material
  cloth: THREE.Material
  brass: THREE.Material
}

const cache = new WeakMap<Kit, ChairMats>()

/** Материалы гарнитура (один набор на сцену — так дешевле для видеокарты). */
export function chairMats(k: Kit): ChairMats {
  let m = cache.get(k)
  if (!m) {
    m = {
      wood: k.mat('#6b4423', { rough: 0.421 }),
      dark: k.mat('#4e301a', { rough: 0.501 }),
      cloth: k.tex(chintz(), [0.4, 0.4], { rough: 0.851 }),
      brass: k.mat('#c9a24a', { rough: 0.301, metal: 0.85 }),
    }
    cache.set(k, m)
  }
  return m
}

export interface GambsParts {
  /** Целая подушка сиденья. */
  cushion: THREE.Mesh
  /** Спинка (группа). */
  back: THREE.Group
  /** Вспоротое сиденье (есть, если просили ripped). */
  ripped?: THREE.Group
}

/** Построить стул в группе g. */
export function gambs(k: Kit, g: THREE.Object3D, M: ChairMats, o: { ripped?: boolean } = {}): GambsParts {
  // кабриоли: колено вперёд и наружу, тонкая щиколотка, копытце
  for (const s of [-1, 1]) {
    taper(
      k,
      [
        [s * 0.215, 0.43, 0.205],
        [s * 0.236, 0.37, 0.238],
        [s * 0.232, 0.28, 0.236],
        [s * 0.205, 0.16, 0.214],
        [s * 0.198, 0.06, 0.22],
        [s * 0.21, 0.012, 0.25],
      ],
      (t) => (t < 0.18 ? 0.024 + t * 0.04 : t < 0.8 ? 0.031 - (t - 0.18) * 0.03 : 0.0124 + (t - 0.8) * 0.03),
      M.wood,
      { parent: g, seg: 30, sides: 8 },
    )
    k.ball(0.022, M.wood, s * 0.21, 0.016, 0.255, { parent: g, scale: [1, 0.6, 1.25], seg: 10 })
    // задние ножки — саблей назад
    taper(
      k,
      [
        [s * 0.19, 0.43, -0.175],
        [s * 0.197, 0.26, -0.205],
        [s * 0.205, 0.0, -0.27],
      ],
      (t) => 0.02 - t * 0.006,
      M.dark,
      { parent: g, seg: 14, sides: 7 },
    )
  }
  // царга: выпуклый перед, скошенные бока
  const seat: P2[] = []
  for (let i = 0; i <= 12; i++) {
    const t = i / 12
    const x = -0.235 + t * 0.47
    seat.push([x, -0.235 - 0.02 * Math.sin(Math.PI * t)])
  }
  seat.push([0.205, 0.19], [-0.205, 0.19])
  k.extrude(seat, 0.075, M.wood, 0, 0.43, 0, { parent: g, rx: -90 })
  // резная накладка-картуш посреди передней царги
  k.ball(0.022, M.dark, 0, 0.395, 0.256, { parent: g, scale: [1.5, 0.75, 0.35], seg: 10 })
  // мягкое сиденье, обитое ситцем
  const cushion = soft(k, 0.46, 0.07, 0.43, 0.03, M.cloth, 0, 0.428, 0.01, g)
  // медные гвоздики по краю обивки
  for (let i = 0; i <= 14; i++) {
    const t = i / 14
    const x = -0.225 + t * 0.45
    k.ball(0.0055, M.brass, x, 0.432, 0.248 + 0.02 * Math.sin(Math.PI * t), { parent: g, seg: 5 })
  }
  for (const s of [-1, 1])
    for (let i = 1; i < 8; i++) {
      const t = i / 8
      k.ball(0.0055, M.brass, s * (0.232 - t * 0.026), 0.432, 0.23 - t * 0.41, { parent: g, seg: 5 })
    }
  // спинка-медальон: рама и обитая ситцем подушка, чуть откинута назад
  const back = k.group(0, 0.47, -0.19, { parent: g, rx: -8 })
  const frame: V3[] = [
    [-0.185, 0.02, 0],
    [-0.208, 0.14, 0],
    [-0.214, 0.3, 0],
    [-0.19, 0.42, 0],
    [-0.11, 0.49, 0],
    [0, 0.512, 0],
    [0.11, 0.49, 0],
    [0.19, 0.42, 0],
    [0.214, 0.3, 0],
    [0.208, 0.14, 0],
    [0.185, 0.02, 0],
  ]
  taper(k, frame, 0.017, M.wood, { parent: back, seg: 80, sides: 8 })
  rod(k, [-0.19, 0.02, 0], [0.19, 0.02, 0], 0.016, M.wood, back, 8)
  const pad: P2[] = []
  for (let i = 0; i <= 20; i++) {
    const a = Math.PI * (i / 20)
    pad.push([-Math.cos(a) * 0.168, 0.3 + Math.sin(a) * 0.17])
  }
  pad.push([0.17, 0.05], [-0.17, 0.05])
  k.extrude(pad, 0.016, M.cloth, 0, 0, 0.012, { parent: back, bevel: 0.012 })
  k.extrude(pad, 0.01, M.dark, 0, 0, -0.012, { parent: back })
  // резное навершие: раковина-рокайль с завитками
  k.ball(0.034, M.wood, 0, 0.53, 0.004, { parent: back, scale: [1.5, 0.9, 0.55], seg: 12 })
  k.ball(0.016, M.dark, 0, 0.565, 0.006, { parent: back, scale: [1.2, 1, 0.6], seg: 8 })
  for (const s of [-1, 1]) {
    const curl = new THREE.Mesh(new THREE.TorusGeometry(0.016, 0.006, 6, 12, Math.PI * 1.5), M.wood)
    curl.position.set(s * 0.064, 0.51, 0.004)
    curl.rotation.z = s > 0 ? 0 : Math.PI
    curl.castShadow = true
    back.add(curl)
  }
  const parts: GambsParts = { cushion, back }
  if (o.ripped) parts.ripped = rippedSeat(k, g, M)
  return parts
}

/** Мочало, пружины и мешковина распоротого сиденья — по набору на сцену. */
const guts = new WeakMap<Kit, { stuff: THREE.Material; spring: THREE.Material; burlap: THREE.Material }>()

/**
 * Вспоротое сиденье: ситец рассечён крест-накрест и отвёрнут четырьмя лоскутами,
 * в прорехе — бурое мочало комьями и пружины, вылезшие спиралями.
 */
function rippedSeat(k: Kit, g: THREE.Object3D, M: ChairMats): THREE.Group {
  const r = k.group(0, 0, 0.01, { parent: g })
  let G = guts.get(k)
  if (!G) {
    G = { stuff: k.mat('#8a6a44', { rough: 1 }), spring: k.mat('#4a4642', { rough: 0.45, metal: 0.7 }), burlap: k.mat('#b9a27a', { rough: 1 }) }
    guts.set(k, G)
  }
  const { stuff: stuffMat, spring: springMat, burlap } = G
  // низ подушки — тонкий валик по краю (то, что осталось от обивки)
  for (const [x, z, w, d] of [
    [0, 0.2, 0.46, 0.05],
    [0, -0.19, 0.42, 0.05],
    [-0.205, 0, 0.05, 0.38],
    [0.205, 0, 0.05, 0.38],
  ] as const)
    soft(k, w, 0.055, d, 0.02, M.cloth, x, 0.428, z, r)
  // четыре отвёрнутых лоскута: от середины к краям, наружу и чуть вниз
  const flap = new THREE.ShapeGeometry(new THREE.Shape([new THREE.Vector2(-0.1, 0), new THREE.Vector2(0.1, 0), new THREE.Vector2(0.0, 0.15)]))
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2 + 0.2
    const m = new THREE.Mesh(flap, M.cloth)
    m.position.set(Math.sin(a) * 0.14, 0.49, Math.cos(a) * 0.12)
    m.rotation.set(-Math.PI / 2 + 0.55, a, 0)
    m.castShadow = true
    r.add(m)
    // изнанка лоскута — суровая мешковина
    const back = new THREE.Mesh(flap, burlap)
    back.position.copy(m.position)
    back.rotation.copy(m.rotation)
    back.translateZ(-0.002)
    back.rotateY(Math.PI)
    r.add(back)
  }
  // мочало комьями
  for (let i = 0; i < 9; i++) {
    const a = i * 2.39996
    const rr = 0.03 + Math.sqrt(i) * 0.045
    k.ball(0.045 + (i % 3) * 0.012, stuffMat, Math.cos(a) * rr, 0.475 + (i % 2) * 0.012, Math.sin(a) * rr * 0.85, { parent: r, scale: [1.2, 0.55, 1], seg: 7 })
  }
  // пружины — спиралями наружу
  for (const [x, z, h, lean] of [
    [-0.09, -0.06, 0.13, 0.25],
    [0.08, -0.05, 0.11, -0.2],
    [-0.04, 0.08, 0.1, 0.1],
    [0.1, 0.09, 0.15, -0.35],
  ] as const) {
    const pts: V3[] = []
    const turns = 4.5
    for (let j = 0; j <= turns * 10; j++) {
      const t = j / (turns * 10)
      const ang = t * turns * Math.PI * 2
      const rad = 0.034 - t * 0.008
      pts.push([x + Math.cos(ang) * rad + lean * t * h, 0.45 + t * h, z + Math.sin(ang) * rad])
    }
    taper(k, pts, 0.0035, springMat, { parent: r, seg: Math.round(turns * 18), sides: 5 })
  }
  return r
}

/**
 * Поставить гамбсовский стул: x, z, поворот вокруг вертикали (градусы).
 * tilt — завален набок (градусы вокруг оси Z), например брошенный или разломанный.
 */
export function gambsChair(
  k: Kit,
  x: number,
  z: number,
  turn = 0,
  o: { parent?: THREE.Object3D; mats?: ChairMats; ripped?: boolean; tilt?: number; y?: number } = {},
): GambsParts & { group: THREE.Group } {
  const group = k.group(x, o.y ?? 0, z, { parent: o.parent, ry: turn })
  if (o.tilt) group.rotation.z = (o.tilt * Math.PI) / 180
  const parts = gambs(k, group, o.mats ?? chairMats(k), { ripped: o.ripped })
  return { group, ...parts }
}
