// Приметы отца Федора в главе XXXVII «Зеленый Мыс» — накладками на куклу FYODOR_RAGGED (cast/ch37.ts):
// «в рваной синей косоворотке, опоясанной потертым витым шнурком с густыми кистями»; «В руках он держал пиджак» —
// «попахивающий керосином пиджак булочника»; «Под полою у него за витой шнурок был заткнут топорик».
// Им пользуются сцены dacha, shore и batum.

import * as THREE from 'three'
import type { Doll } from '../../../../src/stage3d/doll'
import type { Kit } from '../../../../src/stage3d/kit'
import { hangPlumb } from './luggage'
import { soft } from './shapes'
import { inHand } from './town'

export interface Ragged {
  /** Пиджак булочника: в руке (hand), на коленях (lap), протянут (offer). */
  jacketAt(where: 'hand' | 'lap' | 'offer' | 'none'): void
  /** Топорик за шнурком, под полой. */
  axe: THREE.Group
  /** Топорик в правой руке (рубит). */
  axeHand: THREE.Group
}

const CLOTH = '#5c4c3c'

/** Пиджак, который держат за воротник: полы свисают складками, рукав болтается. Начало — у пальцев. */
function hangingJacket(k: Kit, parent: THREE.Object3D, s: number): void {
  const cloth = k.mat(CLOTH, { rough: 0.95, side: THREE.DoubleSide })
  const W = 0.4 * s
  const L = 0.62 * s
  const g = new THREE.PlaneGeometry(W, L, 8, 8)
  const p = g.attributes.position as THREE.BufferAttribute
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i)
    const y = p.getY(i)
    const down = (L / 2 - y) / L
    // воротник собран в горсть, полы расходятся книзу складками
    p.setX(i, x * (0.35 + 0.65 * Math.min(1, down * 2.2)))
    p.setZ(i, Math.sin((x / W) * Math.PI * 3.2) * 0.03 * s * down + Math.cos((x / W) * Math.PI) * 0.04 * s)
  }
  g.translate(0, -L / 2, 0)
  g.computeVertexNormals()
  const m = new THREE.Mesh(g, cloth)
  m.castShadow = true
  parent.add(m)
  // рукав
  k.cyl(0.032 * s, 0.04 * s, 0.42 * s, cloth, 0.14 * s, -0.5 * s, 0.02 * s, { parent, rz: 6, seg: 8 })
  // воротник
  k.ball(0.04 * s, cloth, 0, -0.01 * s, 0.01 * s, { parent, scale: [1.6, 0.7, 1], seg: 8 })
}

/** Пиджак, сложенный на коленях: мягкая стопка сукна, рукав свисает. */
function foldedJacket(k: Kit, parent: THREE.Object3D, s: number): void {
  const cloth = k.mat(CLOTH, { rough: 0.95, side: THREE.DoubleSide })
  soft(k, 0.36 * s, 0.07 * s, 0.3 * s, 0.025 * s, cloth, 0, 0, 0, parent)
  soft(k, 0.3 * s, 0.04 * s, 0.24 * s, 0.018 * s, cloth, 0.02 * s, 0.065 * s, -0.01 * s, parent)
  k.cyl(0.03 * s, 0.036 * s, 0.3 * s, cloth, 0.16 * s, 0.0, 0.1 * s, { parent, rz: 70, rx: 20, seg: 8 })
  for (let i = 0; i < 3; i++) k.ball(0.008 * s, k.mat('#1a1612', { rough: 0.4 }), -0.1 * s + i * 0.07 * s, 0.108 * s, 0.1 * s, { parent, seg: 6, cast: false })
}

function axeMesh(k: Kit, parent: THREE.Object3D, s: number): void {
  const wood = k.mat('#8a6a44', { rough: 0.7 })
  const iron = k.mat('#4a4a4c', { rough: 0.35, metal: 0.75 })
  const edge = k.mat('#b8b8b4', { rough: 0.2, metal: 0.9 })
  k.cyl(0.014 * s, 0.016 * s, 0.42 * s, wood, 0, -0.36 * s, 0, { parent, seg: 7 })
  const head = k.group(0, 0.02 * s, 0, { parent })
  k.box(0.035 * s, 0.07 * s, 0.05 * s, iron, -0.005 * s, 0, 0, { parent: head })
  k.extrude(
    [
      [0, 0],
      [0.13 * s, -0.035 * s],
      [0.135 * s, 0.075 * s],
      [0, 0.06 * s],
    ],
    0.016 * s,
    iron,
    0.012 * s,
    0.005 * s,
    0.008 * s,
    { parent: head },
  )
  k.box(0.008 * s, 0.11 * s, 0.018 * s, edge, 0.136 * s, -0.03 * s, 0, { parent: head, cast: false })
}

/** Повесить приметы на куклу отца Федора. */
export function raggedFyodor(k: Kit, d: Doll): Ragged {
  const s = d.h / 1.75
  // кисти витого шнурка — на левом боку, у пояска
  const cord = k.mat('#4a3e30', { rough: 0.9 })
  for (const dx of [0.0, 0.03]) {
    const t = k.group((0.1 + dx) * s, 0.0, 0.1 * s, { parent: d.torso })
    k.cyl(0.006 * s, 0.006 * s, 0.07 * s, cord, 0, -0.07 * s, 0, { parent: t, seg: 5, cast: false })
    k.cyl(0.012 * s, 0.026 * s, 0.075 * s, cord, 0, -0.145 * s, 0, { parent: t, seg: 8 })
  }
  // прорехи на рубахе — тёмные лоскутья
  const torn = k.mat('#1e2838', { rough: 1, side: THREE.DoubleSide })
  for (const [x, y, z, r] of [
    [0.06, 0.33, 0.118, 0.2],
    [-0.08, 0.15, 0.121, -0.5],
  ] as const) {
    const m = new THREE.Mesh(new THREE.CircleGeometry(0.018 * s, 5), torn)
    m.position.set(x * s, y * s, z * s)
    m.rotation.z = r
    m.scale.set(1.4, 0.8, 1)
    d.torso.add(m)
  }
  // пиджак: свисает из руки (отвесно, как ни поверни руку) или лежит на коленях
  const handL = inHand(k, d, 'L', 0, -0.04, 0.03)
  const handR = inHand(k, d, 'R', 0, -0.04, 0.05)
  const plumbL = k.group(0, 0, 0, { parent: handL })
  const plumbR = k.group(0, 0, 0, { parent: handR })
  hangingJacket(k, plumbL, s)
  hangingJacket(k, plumbR, s)
  const lap = k.group(0, 0.0, 0.17 * s, { parent: d.torso })
  foldedJacket(k, lap, s)
  k.anim(() => {
    if (plumbL.visible) hangPlumb(plumbL)
    if (plumbR.visible) hangPlumb(plumbR)
  })
  const jacketAt = (where: 'hand' | 'lap' | 'offer' | 'none') => {
    plumbL.visible = where === 'hand'
    plumbR.visible = where === 'offer'
    lap.visible = where === 'lap'
  }
  jacketAt('hand')
  // топорик за шнурком — топорищем вниз, под полой на правом боку
  const axe = k.group(-0.13 * s, 0.06 * s, 0.05 * s, { parent: d.torso, rz: 8 })
  axeMesh(k, axe, s)
  axe.visible = false
  const axeHand = k.group(0, -0.02 * s, 0.03 * s, { parent: d.armR.c, rx: 80 })
  const ah = k.group(0, 0.3 * s, 0, { parent: axeHand })
  axeMesh(k, ah, s)
  axeHand.visible = false
  return { jacketAt, axe, axeHand }
}
