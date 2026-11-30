// Московский извозчик — пролётка с лошадью (глава XVI: «Извозчик издал губами поцелуйный звук. Проехали под
// мостом…»). Ею пользуются сцены kalanch, moscow и shvarts; движение и седоков ставит сама сцена.
//
// Оси детали: пролётка едет в +X (лошадь — головой в +X), начало координат — на земле посередине между осями;
// ближний к зрителю борт — +Z. Седоки сидят лицом вперёд (поворот куклы 90), извозчик — на козлах.

import * as THREE from 'three'
import { beast, type Beast, type BeastLook } from '../../../../src/stage3d/beast'
import type { Kit, V3 } from '../../../../src/stage3d/kit'
import { rod, soft } from './shapes'

/** Лошадь — та же внешность, что у извозчика музея (глава XVIII): вылепленная однажды, она общая. */
export const CAB_HORSE: BeastLook = { kind: 'horse', coat: '#5a3e2a', mane: '#1e1610' }
/** Серая в яблоках — для второй пролётки на площади. */
export const CAB_HORSE_GREY: BeastLook = { kind: 'horse', coat: '#8e877c', mane: '#3a3632' }

export interface Cab {
  root: THREE.Group
  horse: Beast
  wheels: { g: THREE.Object3D; r: number }[]
  /** Места седоков (левое — ближе к зрителю при езде вправо) и козлы — в координатах пролётки. */
  seatNear: V3
  seatFar: V3
  box: V3
  /** Высота сиденья седоков и козел над землёй (для позы куклы). */
  seatY: number
  boxY: number
  /** Вожжи: от рук извозчика к удилам — сцена может их прятать. */
  reins: THREE.Line
}

/**
 * Пролётка: четыре колеса со спицами (задние выше), кузов с откинутым кожаным верхом гармошкой, сиденье на двоих,
 * козлы, подножка, оглобли, расписная дуга и лошадь. turn — поворот всей упряжки (градусы; 0 — едет в +X).
 */
export function cab(k: Kit, x: number, z: number, turn = 0, o: { parent?: THREE.Object3D; horse?: BeastLook; duga?: string } = {}): Cab {
  const root = k.group(x, 0, z, { parent: o.parent, ry: turn })
  const g = k.group(0, 0, 0, { parent: root })
  const body = k.mat('#1c1a1a', { rough: 0.35 })
  const wood = k.mat('#2a2018', { rough: 0.6 })
  const leather = k.mat('#2a2622', { rough: 0.7 })
  const iron = k.mat('#3a3632', { rough: 0.5, metal: 0.5 })
  const brass = k.mat('#b8963a', { rough: 0.35, metal: 0.7 })
  const wheels: Cab['wheels'] = []
  const wheel = (wx: number, r: number) => {
    for (const s of [-1, 1]) {
      const w = k.group(wx, r, s * 0.62, { parent: root })
      const rim = new THREE.Mesh(new THREE.TorusGeometry(r, 0.028, 6, 26), wood)
      rim.castShadow = true
      w.add(rim)
      const tyre = new THREE.Mesh(new THREE.TorusGeometry(r + 0.012, 0.012, 4, 26), iron)
      w.add(tyre)
      for (let i = 0; i < 6; i++) {
        const sp = new THREE.Mesh(new THREE.BoxGeometry(0.022, r * 2 - 0.04, 0.022), wood)
        sp.rotation.z = (i / 6) * Math.PI
        sp.castShadow = true
        w.add(sp)
      }
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.12, 10), iron)
      hub.rotation.x = Math.PI / 2
      w.add(hub)
      wheels.push({ g: w, r })
    }
  }
  wheel(-0.85, 0.52)
  wheel(0.72, 0.37)
  // оси и рессоры
  k.box(0.06, 0.05, 1.36, iron, -0.85, 0.5, 0, { parent: g })
  k.box(0.06, 0.05, 1.36, iron, 0.72, 0.35, 0, { parent: g })
  for (const s of [-1, 1]) {
    k.box(1.72, 0.05, 0.05, iron, -0.06, 0.58, s * 0.4, { parent: g })
    // эллиптическая рессора под кузовом
    const spring = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.014, 4, 14, Math.PI), iron)
    spring.position.set(-0.85, 0.62, s * 0.4)
    spring.scale.set(1.5, 0.45, 1)
    g.add(spring)
  }
  // кузов с крыльями, сиденье седоков (спинкой назад)
  k.box(1.3, 0.38, 1.02, body, -0.5, 0.64, 0, { parent: g })
  k.box(1.34, 0.045, 1.06, brass, -0.5, 1.02, 0, { parent: g })
  for (const s of [-1, 1]) {
    const wing = new THREE.Mesh(new THREE.TorusGeometry(0.58, 0.02, 4, 16, Math.PI * 0.55), body)
    wing.position.set(-0.85, 0.52, s * 0.66)
    wing.rotation.z = Math.PI * 0.22
    g.add(wing)
  }
  soft(k, 0.5, 0.15, 0.92, 0.05, leather, -0.68, 0.99, 0, g)
  soft(k, 0.12, 0.48, 0.94, 0.05, leather, -1.02, 1.1, 0, g)
  // откинутый верх гармошкой — за спинами седоков
  const hoodM = k.mat('#2a2622', { rough: 0.75, side: THREE.DoubleSide })
  for (let i = 0; i < 3; i++) {
    const hood = new THREE.Mesh(new THREE.CylinderGeometry(0.44 - i * 0.04, 0.44 - i * 0.04, 1.0, 14, 1, true, Math.PI * 1.5, Math.PI / 2), hoodM)
    hood.rotation.x = Math.PI / 2
    hood.position.set(-1.14 - i * 0.045, 1.2, 0)
    hood.castShadow = true
    g.add(hood)
  }
  // козлы и подножка
  k.box(0.08, 0.5, 0.62, body, 0.12, 0.98, 0, { parent: g })
  soft(k, 0.34, 0.12, 0.62, 0.04, leather, 0.3, 1.46, 0, g)
  k.box(0.08, 0.52, 0.08, iron, 0.3, 0.96, 0, { parent: g })
  k.box(0.4, 0.05, 0.72, wood, 0.72, 0.6, 0, { parent: g })
  for (const s of [-1, 1]) k.box(0.22, 0.03, 0.12, iron, -0.2, 0.38, s * 0.58, { parent: g })
  // оглобли и дуга
  const shaftM = k.mat('#4a3a2a', { rough: 0.7 })
  for (const s of [-1, 1]) rod(k, [0.72, 0.5, s * 0.34], [3.5, 0.95, s * 0.36], 0.033, shaftM, g, 7)
  const duga = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.04, 8, 20, Math.PI), k.mat(o.duga ?? '#8a2a1e', { rough: 0.6 }))
  duga.rotation.y = Math.PI / 2
  duga.position.set(3.02, 1.24, 0)
  duga.castShadow = true
  g.add(duga)
  k.bake(g)
  // лошадь — головой вперёд (+X)
  const horse = beast(k, o.horse ?? CAB_HORSE, 2.55, 0, { parent: root })
  horse.root.rotation.y = Math.PI
  // вожжи — от козел к морде лошади
  const pts = [new THREE.Vector3(0.62, 1.82, 0.12), new THREE.Vector3(2.0, 1.42, 0.16), new THREE.Vector3(3.64, 1.46, 0.12)]
  const reins = new THREE.Line(new THREE.BufferGeometry().setFromPoints(new THREE.CatmullRomCurve3(pts).getPoints(10)), new THREE.LineBasicMaterial({ color: 0x1a1410 }))
  root.add(reins)
  return {
    root,
    horse,
    wheels,
    seatNear: [-0.6, 0, 0.24],
    seatFar: [-0.6, 0, -0.24],
    box: [0.3, 0, 0],
    seatY: 1.02,
    boxY: 1.5,
    reins,
  }
}

/** Повернуть колёса на пройденный путь dist (м) и шагать лошадью (walk 0…1). */
export function rollCab(c: Cab, dist: number, walk: number): void {
  for (const w of c.wheels) w.g.rotation.z = -dist / w.r
  c.horse.walk = walk
}
