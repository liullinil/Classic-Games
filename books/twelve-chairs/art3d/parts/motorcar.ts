// Открытый легковой автомобиль двадцатых годов — фаэтон с откинутым верхом (глава XXXVIII: отец Федор «сатанински
// хохотал над пробегавшими внизу автомобилями»; пригодится главе XXXIX — автомобили на Военно-Грузинской дороге).
// Капот с медным радиатором, высокие крылья с подножками, два ряда сидений, руль слева, запаска сзади.
//
// Оси: едет в +X, начало — на земле посередине между осями; ближний борт — +Z. Седоки сидят лицом вперёд (90).

import * as THREE from 'three'
import type { Kit, V3 } from '../../../../src/stage3d/kit'
import { rod, soft } from './shapes'

/** Высота сиденья над землёй. */
export const CAR_SEAT = 0.98

export interface Motorcar {
  root: THREE.Group
  body: THREE.Group
  wheels: { g: THREE.Object3D; r: number }[]
  /** Места: шофёр (слева спереди), рядом с ним, сзади — два. */
  seats: V3[]
}

export function motorcar(k: Kit, o: { parent?: THREE.Object3D; x?: number; z?: number; ry?: number; color?: string } = {}): Motorcar {
  const root = k.group(o.x ?? 0, 0, o.z ?? 0, { parent: o.parent, ry: o.ry })
  const body = k.group(0, 0, 0, { parent: root })
  const paint = k.mat(o.color ?? '#2a3038', { rough: 0.35, metal: 0.2 })
  const black = k.mat('#161514', { rough: 0.5 })
  const brass = k.mat('#c9a24a', { rough: 0.3, metal: 0.85 })
  const leather = k.mat('#4a2e22', { rough: 0.6 })
  const wheels: Motorcar['wheels'] = []
  const tyre = new THREE.TorusGeometry(0.33, 0.07, 8, 20)
  for (const [x, z] of [[-1.3, 0.72], [-1.3, -0.72], [1.45, 0.72], [1.45, -0.72]]) {
    const g = k.group(x, 0.4, z, { parent: root })
    const t = new THREE.Mesh(tyre, black)
    t.castShadow = true
    g.add(t)
    for (let i = 0; i < 6; i++) {
      const sp = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.62, 0.025), k.mat('#c8bca0', { rough: 0.6 }))
      sp.rotation.z = (i / 6) * Math.PI
      g.add(sp)
    }
    k.cyl(0.06, 0.06, 0.08, brass, 0, 0, Math.sign(z) * 0.03, { parent: g, rx: 90, seg: 8, cast: false })
    wheels.push({ g, r: 0.4 })
  }
  const g = k.group(0, 0, 0, { parent: body })
  // рама и подножки, крылья
  k.box(3.8, 0.12, 0.9, black, 0.1, 0.42, 0, { parent: g })
  for (const s of [-1, 1]) {
    k.box(1.6, 0.04, 0.26, black, 0.05, 0.5, s * 0.8, { parent: g })
    for (const fx of [-1.3, 1.45]) {
      const f = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.22, 14, 1, true, Math.PI / 2, Math.PI), k.mat('#141312', { rough: 0.4, side: THREE.DoubleSide }))
      f.rotation.x = Math.PI / 2
      f.position.set(fx, 0.4, s * 0.72)
      f.castShadow = true
      g.add(f)
    }
  }
  // кузов-«ванна» с двумя рядами сидений
  k.box(2.4, 0.5, 1.36, paint, -0.4, 0.5, 0, { parent: g })
  soft(k, 0.6, 0.14, 1.2, 0.04, leather, -1.05, 0.84, 0, g)
  soft(k, 0.14, 0.44, 1.24, 0.05, leather, -1.36, 0.9, 0, g)
  soft(k, 0.5, 0.14, 1.2, 0.04, leather, 0.12, 0.84, 0, g)
  soft(k, 0.12, 0.4, 1.24, 0.05, leather, -0.16, 0.9, 0, g)
  // откинутый верх гармошкой сзади
  const hoodM = k.mat('#2a2622', { rough: 0.8 })
  for (let i = 0; i < 3; i++) k.box(0.14, 0.14, 1.32, hoodM, -1.62 - i * 0.06, 1.12 + i * 0.03, 0, { parent: g, rz: 12 })
  // капот, радиатор, фары, ветровое стекло
  k.box(1.15, 0.5, 0.82, paint, 1.4, 0.55, 0, { parent: g })
  k.box(0.08, 0.6, 0.78, brass, 2.0, 0.5, 0, { parent: g })
  for (const s of [-1, 1]) k.cyl(0.1, 0.09, 0.14, brass, 2.05, 0.86, s * 0.48, { parent: g, rz: 90, seg: 10 })
  k.box(0.04, 0.04, 1.2, brass, 0.8, 1.38, 0, { parent: g, cast: false })
  for (const s of [-1, 1]) rod(k, [0.8, 1.0, s * 0.58], [0.8, 1.4, s * 0.58], 0.014, brass, g, 5)
  // запасное колесо сзади
  const spare = new THREE.Mesh(tyre, black)
  spare.position.set(-1.72, 0.74, 0)
  spare.rotation.y = Math.PI / 2
  g.add(spare)
  k.bake(g)
  k.plane(1.12, 0.36, k.mat('#a8b8bc', { rough: 0.05, metal: 0.3, transparent: true, opacity: 0.25 }), 0.8, 1.2, 0, { parent: body, ry: 90 })
  // руль слева (−Z)
  const sw = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.016, 6, 18), black)
  sw.position.set(0.42, 1.18, -0.32)
  sw.rotation.set(0, Math.PI / 2, 0)
  sw.rotateX(-0.7)
  body.add(sw)
  return { root, body, wheels, seats: [[0.12, 0, -0.32], [0.12, 0, 0.32], [-1.05, 0, -0.34], [-1.05, 0, 0.34]] }
}

export function rollMotorcar(c: Motorcar, dist: number): void {
  for (const w of c.wheels) w.g.rotation.z = -dist / w.r
}
