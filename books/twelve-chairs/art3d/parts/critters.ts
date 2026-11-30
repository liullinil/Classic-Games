// Мелкая живность из простых тел (без лепки): курица, кот, воробей или лесная птаха.
// Глава XII: «Даже курица, вышедшая из кухни в гостиничный двор, почувствовала прилив сил и попыталась взлететь»;
// «Коты развалились на крыше и, снисходительно сощурясь, глядели на двор»; «Воробьи несли разный вздор»;
// «Неведомая птаха сидела на ветке и пела соло».
//
// Оси: зверёк смотрит в +Z (как куклы), y — земля под лапами. Движения задаёт сцена через возвращаемые части.

import * as THREE from 'three'
import type { Kit } from '../../../../src/stage3d/kit'

export interface Hen {
  root: THREE.Group
  /** Корпус с головой (подпрыгивает при взлёте). */
  body: THREE.Group
  head: THREE.Group
  wings: THREE.Group[]
}

/** Курица: белая или рябая, красный гребешок и бородка (красное уцелевает в сепии), жёлтые ноги. */
export function hen(k: Kit, x: number, z: number, o: { turn?: number; coat?: string; parent?: THREE.Object3D } = {}): Hen {
  const root = k.group(x, 0, z, { parent: o.parent, ry: o.turn ?? 0 })
  const feather = k.mat(o.coat ?? '#e8e0cc', { rough: 0.95 })
  const red = k.mat('#c8321f', { rough: 0.6 })
  const yellow = k.mat('#d8a840', { rough: 0.6 })
  const body = k.group(0, 0.17, 0, { parent: root })
  k.ball(0.13, feather, 0, 0.06, -0.02, { parent: body, scale: [0.82, 0.8, 1.18], seg: 14 })
  // хвост торчком
  k.ball(0.07, feather, 0, 0.17, -0.15, { parent: body, scale: [0.5, 1.3, 0.9], seg: 10 })
  const head = k.group(0, 0.2, 0.12, { parent: body })
  k.ball(0.055, feather, 0, 0.0, 0, { parent: head, seg: 12 })
  k.cyl(0.0, 0.014, 0.04, yellow, 0, -0.006, 0.07, { parent: head, rx: 90, seg: 6 })
  for (let i = 0; i < 4; i++) k.ball(0.016, red, 0, 0.055 - Math.abs(i - 1.5) * 0.008, -0.03 + i * 0.022, { parent: head, seg: 6, cast: false })
  k.ball(0.014, red, 0, -0.04, 0.05, { parent: head, scale: [0.7, 1.3, 0.8], seg: 6, cast: false })
  const wings: THREE.Group[] = []
  for (const s of [-1, 1]) {
    const w = k.group(s * 0.1, 0.1, 0.02, { parent: body })
    k.ball(0.1, feather, s * 0.01, -0.03, -0.04, { parent: w, scale: [0.22, 0.6, 1.1], seg: 10 })
    wings.push(w)
  }
  for (const s of [-1, 1]) {
    k.cyl(0.008, 0.008, 0.13, yellow, s * 0.04, 0.0, 0.0, { parent: root, seg: 5 })
    k.box(0.05, 0.008, 0.06, yellow, s * 0.04, 0.0, 0.015, { parent: root, cast: false })
  }
  return { root, body, head, wings }
}

/** Взмах и подскок курицы: p — фаза (0…1) попытки взлететь; t — часы сцены. */
export function henFlap(h: Hen, t: number, flying: boolean): void {
  if (flying) {
    const c = (t * 0.55) % 1
    const up = c < 0.5 ? Math.sin((c / 0.5) * Math.PI) * 0.42 : 0
    h.body.position.y = 0.17 + up
    const flap = c < 0.55 ? Math.sin(t * 34) * 1.1 : Math.sin(t * 4) * 0.08
    h.wings.forEach((w, i) => (w.rotation.z = (i ? -1 : 1) * (0.25 + Math.abs(flap))))
    h.head.rotation.x = -0.3
  } else {
    h.body.position.y = 0.17
    h.wings.forEach((w) => (w.rotation.z = 0))
    // клюёт землю
    const c = (t * 0.7) % 1
    h.head.rotation.x = c < 0.25 ? Math.sin((c / 0.25) * Math.PI) * 0.9 : 0
  }
}

export interface Cat {
  root: THREE.Group
  head: THREE.Group
  tail: THREE.Group
}

/**
 * Кот, развалившийся на боку (lying) или сидящий; mat — масть. Голова приподнята — «снисходительно сощурясь,
 * глядели на двор»: щёлочки глаз — тёмные чёрточки.
 */
export function cat(k: Kit, x: number, y: number, z: number, o: { turn?: number; coat?: string; lying?: boolean; tilt?: number; parent?: THREE.Object3D } = {}): Cat {
  const root = k.group(x, y, z, { parent: o.parent, ry: o.turn ?? 0 })
  if (o.tilt) root.rotation.x = o.tilt
  const fur = k.mat(o.coat ?? '#6a5a4a', { rough: 1 })
  const dark = k.mat('#1a1612', { rough: 0.8 })
  const lying = o.lying ?? true
  if (lying) {
    k.ball(0.16, fur, 0, 0.09, 0, { parent: root, scale: [1.0, 0.62, 1.55], seg: 12 })
    for (const dz of [-0.14, 0.14]) k.ball(0.04, fur, 0.1, 0.03, dz, { parent: root, scale: [1.6, 0.6, 0.9], seg: 8 })
  } else {
    k.ball(0.13, fur, 0, 0.13, -0.03, { parent: root, scale: [0.9, 1.1, 1.0], seg: 12 })
    for (const s of [-1, 1]) k.cyl(0.025, 0.03, 0.14, fur, s * 0.05, 0, 0.07, { parent: root, seg: 6 })
  }
  const head = k.group(0, lying ? 0.17 : 0.3, lying ? 0.24 : 0.07, { parent: root })
  k.ball(0.075, fur, 0, 0, 0, { parent: head, scale: [1.1, 0.95, 1], seg: 12 })
  for (const s of [-1, 1]) {
    const ear = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.055, 4), fur)
    ear.position.set(s * 0.045, 0.07, -0.01)
    ear.rotation.z = -s * 0.25
    ear.castShadow = true
    head.add(ear)
    // щёлочки глаз
    k.box(0.026, 0.004, 0.004, dark, s * 0.03, 0.012, 0.072, { parent: head, cast: false })
  }
  k.ball(0.012, k.mat('#3a2620', { rough: 0.6 }), 0, -0.012, 0.078, { parent: head, seg: 6, cast: false })
  const tail = k.group(0, lying ? 0.07 : 0.05, lying ? -0.22 : -0.14, { parent: root })
  const curve = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0, 0), new THREE.Vector3(0.06, -0.02, -0.12), new THREE.Vector3(0.16, -0.03, -0.18), new THREE.Vector3(0.26, 0, -0.14)])
  const tm = new THREE.Mesh(new THREE.TubeGeometry(curve, 12, 0.022, 6, false), fur)
  tm.castShadow = true
  tail.add(tm)
  return { root, head, tail }
}

/** Ленивое шевеление кота: голова покачивается, хвост ходит кончиком. */
export function catIdle(c: Cat, t: number, seed: number): void {
  c.tail.rotation.y = Math.sin(t * 0.9 + seed) * 0.35
  c.head.rotation.y = Math.sin(t * 0.23 + seed * 2) * 0.3
}

export interface Bird {
  root: THREE.Group
  body: THREE.Group
  head: THREE.Group
  beak: THREE.Mesh
}

/** Воробей (или лесная птаха): тело, голова, клюв, хвостик; color — оперенье, breast — грудка. */
export function bird(k: Kit, x: number, y: number, z: number, o: { turn?: number; color?: string; breast?: string; s?: number; parent?: THREE.Object3D } = {}): Bird {
  const root = k.group(x, y, z, { parent: o.parent, ry: o.turn ?? 0 })
  if (o.s) root.scale.setScalar(o.s)
  const back = k.mat(o.color ?? '#7a5a40', { rough: 0.9 })
  const front = k.mat(o.breast ?? '#bca88a', { rough: 0.9 })
  const body = k.group(0, 0.035, 0, { parent: root })
  k.ball(0.035, back, 0, 0, -0.005, { parent: body, scale: [0.85, 0.85, 1.25], seg: 10, cast: false })
  k.ball(0.028, front, 0, -0.008, 0.012, { parent: body, scale: [0.9, 0.85, 1.0], seg: 8, cast: false })
  k.box(0.03, 0.006, 0.05, back, 0, 0.004, -0.06, { parent: body, rx: -18, cast: false })
  const head = k.group(0, 0.035, 0.028, { parent: body })
  k.ball(0.022, back, 0, 0, 0, { parent: head, seg: 8, cast: false })
  const beak = new THREE.Mesh(new THREE.ConeGeometry(0.007, 0.018, 5), k.mat('#3a3028', { rough: 0.6 }))
  beak.rotation.x = Math.PI / 2
  beak.position.set(0, -0.003, 0.026)
  head.add(beak)
  for (const s of [-1, 1]) k.cyl(0.002, 0.002, 0.03, k.mat('#5a4a3a', { rough: 0.8 }), s * 0.01, -0.0, 0, { parent: root, seg: 4, cast: false })
  return { root, body, head, beak }
}

/** Птичья суета: подскоки, повороты головы, раскрытый клюв (поёт или «несёт вздор»). */
export function birdIdle(b: Bird, t: number, seed: number, sing: boolean): void {
  const c = (t * 0.8 + seed) % 1
  b.body.position.y = 0.035 + (c < 0.12 ? Math.sin((c / 0.12) * Math.PI) * 0.04 : 0)
  b.head.rotation.y = Math.sin(t * 2.3 + seed * 5) * 0.6
  b.head.rotation.x = sing ? -0.35 + Math.sin(t * 9 + seed) * 0.1 : 0
  b.beak.scale.y = sing ? 1 + Math.abs(Math.sin(t * 14 + seed)) * 0.6 : 1
}
