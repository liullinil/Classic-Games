// Куклы: объёмные фигуры людей с настоящими пропорциями — как в кукольной мультипликации.
// Стоят на земле в точке (x, z), лицом к зрителю (+Z); поворот — pose.turn.

import * as THREE from 'three'
import type { Kit, Opt } from './kit'

/** Рука: [вынос вперёд, отведение в сторону, сгиб локтя, разворот предплечья внутрь] в градусах. */
export type Arm = [number, number, number, number?]

export interface Pose {
  sit?: boolean
  /** Поворот всей фигуры вокруг вертикали, градусы (0 — лицом к зрителю, 90 — вправо). */
  turn?: number
  /** Наклон всего тела вбок, градусы. */
  lean?: number
  /** Поклон: наклон корпуса вперёд, градусы. */
  bow?: number
  armL?: Arm
  armR?: Arm
  /** Голова: [поворот, наклон]. */
  head?: [number, number]
}

/** Готовые положения рук. */
export const ARMS = {
  down: [4, 5, 10, 0] as Arm,
  /** Скрещены на груди (вторую руку брать crossedB). */
  crossed: [14, 2, 92, 80] as Arm,
  crossedB: [20, 2, 104, 76] as Arm,
  /** Сложены перед собой. */
  front: [14, 0, 46, 62] as Arm,
  /** Прижата к груди. */
  chest: [22, 0, 126, 64] as Arm,
  /** Поднята и машет. */
  wave: [160, 18, 22, 0] as Arm,
  /** Тянется вперёд (с ложкой, с хлебом). */
  reach: [42, 0, 96, 24] as Arm,
  /** На коленях (сидя). */
  lap: [34, 0, 62, 30] as Arm,
}

export interface Puppet {
  /** Рост в метрах. */
  h?: number
  /** Ширина плеч, множитель. */
  build?: number
  /** Полнота, 0…1. */
  belly?: number
  skin?: string
  coat: string
  /** Длина полы от пояса: 0 — куртка, 1 — до щиколоток. */
  coatLen?: number
  /** Цвет жилета, манишки или шарфа в вырезе. */
  front?: string
  legs?: string
  boots?: string
  hat?: 'none' | 'cap' | 'bowler' | 'kerchief' | 'bonnet' | 'helmet' | 'skufia'
  hatC?: string
  hair?: string
  hairStyle?: 'short' | 'bob' | 'long'
  mustache?: string
  /** Размах усов, множитель. */
  mustacheW?: number
  beard?: string
  glasses?: 'pince' | 'round'
  glassesC?: string
  /** Светящиеся глаза (у Безенчука — жёлтые). */
  eyes?: string
  nose?: string
  pose?: Pose
}

export interface PuppetParts {
  root: THREE.Group
  /** Корпус с руками и головой — вращается при поклоне. */
  torso: THREE.Group
  head: THREE.Group
  armL: THREE.Group
  armR: THREE.Group
  /** Рост фигуры. */
  h: number
}

const rad = (d: number) => (d * Math.PI) / 180

export function puppet(k: Kit, p: Puppet, x: number, z: number, o: Opt = {}): PuppetParts {
  const H = p.h ?? 1.72
  const b = p.build ?? 1
  const belly = p.belly ?? 0
  const pose = p.pose ?? {}
  const skin = k.mat(p.skin ?? '#d9b697', { rough: 0.7 })
  const coat = k.mat(p.coat, { rough: 0.95 })
  const coatD = k.mat('#' + new THREE.Color(p.coat).multiplyScalar(0.72).getHexString(), { rough: 0.95 })
  const legsM = k.mat(p.legs ?? '#3a3531', { rough: 0.95 })
  const bootsM = k.mat(p.boots ?? '#1c1713', { rough: 0.55 })

  const root = k.group(x, 0, z, o)
  if (pose.turn) root.rotation.y = rad(pose.turn)
  if (pose.lean) root.rotation.z = rad(-pose.lean)

  const capsule = (r: number, len: number, m: THREE.Material, parent: THREE.Object3D, y: number, px = 0, pz = 0) => {
    const g = new THREE.CapsuleGeometry(r, Math.max(0.001, len - r * 2), 4, 10)
    const mesh = new THREE.Mesh(g, m)
    mesh.position.set(px, y, pz)
    mesh.castShadow = true
    mesh.receiveShadow = true
    parent.add(mesh)
    return mesh
  }

  const hipY = pose.sit ? 0.27 * H : 0.48 * H
  const legR = 0.05 * H * (0.9 + 0.1 * b)
  const hipW = 0.088 * H * b

  // ноги
  for (const s of [-1, 1]) {
    const lx = s * hipW * 0.62
    if (pose.sit) {
      const thigh = capsule(legR, 0.26 * H, legsM, root, hipY, lx, 0.1 * H)
      thigh.rotation.x = Math.PI / 2
      capsule(legR * 0.86, hipY, legsM, root, hipY / 2, lx, 0.24 * H)
      k.box(legR * 2.2, 0.05 * H, 0.16 * H, bootsM, lx, 0, 0.27 * H, { parent: root })
    } else {
      capsule(legR, hipY - 0.02 * H, legsM, root, 0.04 * H + (hipY - 0.02 * H) / 2, lx, 0)
      const boot = k.box(legR * 2.3, 0.055 * H, 0.165 * H, bootsM, lx, 0, 0.035 * H, { parent: root })
      boot.rotation.y = s * 0.12
    }
  }

  // корпус (вращается в бёдрах)
  const torso = k.group(0, hipY, 0, { parent: root })
  if (pose.bow) torso.rotation.x = rad(pose.bow)
  const shW = 0.112 * H * b
  const torsoH = 0.335 * H
  const depth = 0.62 + belly * 0.5
  const waist = hipW * (1.06 + belly * 0.7)
  const body = k.lathe(
    [
      [waist * 1.02, 0],
      [waist * (1.0 + belly * 0.25), torsoH * 0.3],
      [shW * 1.04, torsoH * 0.72],
      [shW * 0.98, torsoH * 0.9],
      [shW * 0.62, torsoH * 1.0],
      [0.04 * H, torsoH * 1.05],
    ],
    coat,
    0,
    0,
    0,
    { parent: torso },
  )
  body.scale.z = depth
  // пола
  const len = p.coatLen ?? 0.15
  if (len > 0.02) {
    const skirtH = len * (hipY - 0.07 * H)
    const flare = waist * (1.04 + len * (pose.sit ? 0.25 : 0.42))
    const skirt = k.cyl(waist * 1.02, flare, skirtH, coat, 0, -skirtH, pose.sit ? 0.05 * H : 0, { parent: torso, seg: 18 })
    skirt.scale.z = depth * (pose.sit ? 1.6 : 1.04)
  }
  // вырез: жилет, манишка или шарф
  if (p.front) {
    const fm = k.mat(p.front, { rough: 0.8 })
    const w = shW * 0.5
    const v = k.extrude(
      [
        [-w, 0],
        [w, 0],
        [w * 0.18, -torsoH * 0.6],
        [-w * 0.18, -torsoH * 0.6],
      ],
      0.012,
      fm,
      0,
      torsoH * 0.97,
      shW * depth * 0.985,
      { parent: torso, cast: false, rx: -5 },
    )
    void v
  }
  // воротник
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.047 * H, 0.014 * H, 6, 16), coatD)
  collar.rotation.x = Math.PI / 2
  collar.position.set(0, torsoH * 1.02, 0)
  collar.scale.set(1.15, 1, 1)
  torso.add(collar)

  // руки
  const armLen = 0.168 * H
  const armR_ = 0.036 * H * (0.92 + 0.08 * b)
  const mkArm = (s: number, a: Arm) => {
    const shoulder = k.group(s * (shW + armR_ * 0.35), torsoH * 0.9, 0, { parent: torso })
    shoulder.rotation.order = 'ZXY'
    shoulder.rotation.z = rad(s * a[1])
    shoulder.rotation.x = rad(-a[0])
    k.ball(armR_ * 1.2, coat, 0, 0, 0, { parent: shoulder })
    capsule(armR_, armLen, coat, shoulder, -armLen / 2)
    const elbow = k.group(0, -armLen, 0, { parent: shoulder })
    elbow.rotation.order = 'YXZ'
    elbow.rotation.y = rad(-s * (a[3] ?? 0))
    elbow.rotation.x = rad(-a[2])
    capsule(armR_ * 0.9, armLen * 0.92, coat, elbow, -armLen * 0.46)
    k.ball(armR_ * 1.0, skin, 0, -armLen * 0.98, 0, { parent: elbow, scale: [0.9, 1.15, 0.8] })
    return shoulder
  }
  const armL = mkArm(-1, pose.armL ?? ARMS.down)
  const armR = mkArm(1, pose.armR ?? ARMS.down)

  // шея и голова
  const hr = 0.066 * H
  k.cyl(hr * 0.46, hr * 0.52, 0.045 * H, skin, 0, torsoH * 1.02, 0, { parent: torso })
  const head = k.group(0, torsoH * 1.02 + 0.04 * H + hr * 0.98, 0, { parent: torso })
  if (pose.head) {
    head.rotation.y = rad(pose.head[0])
    head.rotation.x = rad(pose.head[1])
  }
  k.ball(hr, skin, 0, 0, 0, { parent: head, scale: [0.9, 1.12, 0.98], seg: 22 })
  // подбородок и щёки
  k.ball(hr * 0.62, skin, 0, -hr * 0.52, hr * 0.2, { parent: head, scale: [1.05, 0.8, 1], cast: false })
  // нос
  k.ball(hr * 0.19, p.nose ? k.mat(p.nose, { rough: 0.6 }) : skin, 0, -hr * 0.1, hr * 0.96, { parent: head, scale: [0.85, 1.3, 1.15], cast: false })
  // глаза и брови
  const eyeM = p.eyes ? k.glow(p.eyes) : k.mat('#17130f', { rough: 0.4 })
  for (const s of [-1, 1]) {
    k.ball(hr * (p.eyes ? 0.16 : 0.08), eyeM, s * hr * 0.34, hr * 0.18, hr * 0.84, { parent: head, cast: false })
    if (p.eyes) k.ball(hr * 0.06, k.mat('#17130f'), s * hr * 0.34, hr * 0.18, hr * 0.99, { parent: head, cast: false })
    const brow = k.box(hr * 0.34, hr * 0.06, hr * 0.06, k.mat(p.hair ?? p.mustache ?? '#3a2e25', { rough: 1 }), s * hr * 0.36, hr * 0.36, hr * 0.82, { parent: head, cast: false })
    brow.rotation.z = s * -0.14
  }
  // уши
  for (const s of [-1, 1]) k.ball(hr * 0.2, skin, s * hr * 0.88, hr * 0.02, 0, { parent: head, scale: [0.5, 1, 0.8], cast: false })

  // волосы
  if (p.hair) {
    const hm = k.mat(p.hair, { rough: 1 })
    const capMesh = new THREE.Mesh(new THREE.SphereGeometry(hr * 1.03, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.52), hm)
    capMesh.scale.set(0.93, 1.14, 1.02)
    capMesh.position.set(0, hr * 0.05, -hr * 0.06)
    capMesh.rotation.x = rad(-16)
    capMesh.castShadow = true
    head.add(capMesh)
    if (p.hairStyle === 'bob' || p.hairStyle === 'long') {
      const drop = p.hairStyle === 'long' ? 1.5 : 0.8
      for (const s of [-1, 1]) k.box(hr * 0.28, hr * drop, hr * 1.4, hm, s * hr * 0.82, -hr * (drop - 0.4), -hr * 0.8, { parent: head })
      k.box(hr * 1.64, hr * drop, hr * 0.3, hm, 0, -hr * (drop - 0.4), -hr * 0.98, { parent: head })
    }
  }
  // усы и борода
  if (p.mustache) {
    const mm = k.mat(p.mustache, { rough: 1 })
    const w = p.mustacheW ?? 1
    for (const s of [-1, 1]) {
      const half = k.ball(hr * 0.2, mm, s * hr * 0.3 * w, -hr * 0.36, hr * 0.9, { parent: head, scale: [2.1 * w, 0.6, 0.7], cast: false })
      half.rotation.z = rad(s * -7)
    }
  } else {
    k.box(hr * 0.4, hr * 0.035, hr * 0.03, k.mat('#6b3a30', { rough: 1 }), 0, -hr * 0.46, hr * 0.9, { parent: head, cast: false })
  }
  if (p.beard) {
    const beard = new THREE.Mesh(new THREE.ConeGeometry(hr * 0.78, hr * 1.5, 12), k.mat(p.beard, { rough: 1 }))
    beard.rotation.x = Math.PI
    beard.scale.z = 0.7
    beard.position.set(0, -hr * 1.1, hr * 0.42)
    beard.castShadow = true
    head.add(beard)
  }
  // пенсне, очки
  if (p.glasses) {
    const gm = k.mat(p.glassesC ?? (p.glasses === 'pince' ? '#d7a03a' : '#17130f'), { rough: 0.3, metal: 0.8 })
    const lens = k.mat('#dfeef0', { rough: 0.1, metal: 0.2, transparent: true, opacity: 0.35 })
    for (const s of [-1, 1]) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(hr * 0.24, hr * 0.035, 6, 18), gm)
      ring.position.set(s * hr * 0.34, hr * 0.18, hr * 0.95)
      head.add(ring)
      const glass = new THREE.Mesh(new THREE.CircleGeometry(hr * 0.24, 16), lens)
      glass.position.copy(ring.position)
      head.add(glass)
    }
    k.box(hr * 0.24, hr * 0.045, hr * 0.03, gm, 0, hr * 0.2, hr * 0.96, { parent: head, cast: false })
  }

  // головной убор
  const hc = k.mat(p.hatC ?? '#1f1b18', { rough: 0.95 })
  switch (p.hat ?? 'none') {
    case 'cap': {
      k.cyl(hr * 1.0, hr * 0.96, hr * 0.46, hc, 0, hr * 0.54, -hr * 0.04, { parent: head })
      k.cyl(hr * 1.14, hr * 1.02, hr * 0.14, hc, 0, hr * 0.96, -hr * 0.04, { parent: head })
      const visor = k.cyl(hr * 0.9, hr * 0.9, hr * 0.05, k.mat('#0f0d0b', { rough: 0.4 }), 0, hr * 0.52, hr * 0.6, { parent: head })
      visor.scale.z = 0.75
      visor.rotation.x = rad(14)
      break
    }
    case 'bowler':
      k.cyl(hr * 1.5, hr * 1.5, hr * 0.06, hc, 0, hr * 0.58, 0, { parent: head })
      k.cyl(hr * 0.9, hr * 1.0, hr * 0.62, hc, 0, hr * 0.62, 0, { parent: head })
      k.ball(hr * 0.9, hc, 0, hr * 1.22, 0, { parent: head, scale: [1, 0.42, 1] })
      break
    case 'kerchief': {
      const m = new THREE.Mesh(new THREE.SphereGeometry(hr * 1.1, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.62), hc)
      m.scale.set(0.98, 1.14, 1.06)
      m.position.set(0, hr * 0.02, -hr * 0.1)
      m.rotation.x = rad(-22)
      m.castShadow = true
      head.add(m)
      k.ball(hr * 0.24, hc, 0, -hr * 1.02, hr * 0.5, { parent: head, cast: false })
      break
    }
    case 'bonnet': {
      const m = new THREE.Mesh(new THREE.SphereGeometry(hr * 1.12, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.6), hc)
      m.scale.set(1, 1.16, 1.1)
      m.position.set(0, hr * 0.04, -hr * 0.12)
      m.rotation.x = rad(-26)
      m.castShadow = true
      head.add(m)
      const frill = new THREE.Mesh(new THREE.TorusGeometry(hr * 1.0, hr * 0.13, 6, 22), hc)
      frill.position.set(0, hr * 0.34, hr * 0.2)
      frill.rotation.x = rad(64)
      head.add(frill)
      break
    }
    case 'helmet':
      k.ball(hr * 1.08, hc, 0, hr * 0.42, 0, { parent: head, scale: [1, 0.9, 1.05] })
      k.cyl(hr * 1.4, hr * 1.4, hr * 0.05, hc, 0, hr * 0.34, 0, { parent: head })
      k.box(hr * 0.12, hr * 0.5, hr * 1.4, hc, 0, hr * 1.2, 0, { parent: head })
      break
    case 'skufia':
      k.cyl(hr * 1.0, hr * 0.98, hr * 0.8, hc, 0, hr * 0.42, 0, { parent: head })
      break
  }

  return { root, torso, head, armL, armR, h: H }
}
