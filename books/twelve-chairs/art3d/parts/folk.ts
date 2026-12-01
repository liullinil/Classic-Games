// Народ на дальнем и среднем плане — куколки-кегли копиями (глава XXXII: «На звуки музыки со всего Бармина
// сбежались дети, а за ними из яблоневых садов двинулись мужики и бабы»; «Зрители разместились на береговых
// склонах»; «барминцы смотрели и слушали»). В отличие от parts/parade.ts → crowdMass (одна слитая неподвижная сетка)
// каждая фигурка здесь — своя копия: её можно переставить, посадить, повести (толпа повалила за оркестром).
//
// Силуэт — как у кукол сцены: основание (брюки или юбка), точёный корпус с куполом плеч, шар головы натурального
// дерева, картуз или платок. Пять копийных сеток на всю толпу: основание, корпус, голова, платок, картуз.
// Оси: фигурка смотрит в +Z (turn 0), как куклы; y — земля под ней.

import * as THREE from 'three'
import type { Kit } from '../../../../src/stage3d/kit'

const D2R = Math.PI / 180
const PEG_WOOD = '#d8b58c'

export interface FolkSpec {
  coat: string
  legs: string
  /** Платок (у баб и девок) или картуз (у мужиков); null — простоволосый. */
  hat?: string | null
  female?: boolean
  /** Рост, м (ребёнок — около 1,1). */
  h?: number
}

/** Место фигурки: x, y (земля), z, поворот; seat — сидит на такой высоте над землёй (0 — стоит). */
interface Slot {
  x: number
  y: number
  z: number
  turn: number
  seat: number
  hidden: boolean
  s: number
  female: boolean
  hat: 'kerchief' | 'cap' | null
}

const _m = new THREE.Matrix4()
const _l = new THREE.Matrix4()
const _q = new THREE.Quaternion()
const _e = new THREE.Euler()
const _p = new THREE.Vector3()
const _s = new THREE.Vector3()
const ZERO = new THREE.Matrix4().makeScale(0, 0, 0)

export class Folk {
  readonly legs: THREE.InstancedMesh
  readonly body: THREE.InstancedMesh
  readonly head: THREE.InstancedMesh
  readonly kerchief: THREE.InstancedMesh
  readonly cap: THREE.InstancedMesh
  readonly slots: Slot[] = []
  private dirty = false

  constructor(
    k: Kit,
    readonly max: number,
    parent?: THREE.Object3D,
  ) {
    const mat = (c: string) => new THREE.MeshStandardMaterial({ color: new THREE.Color(c), roughness: 0.62 })
    // основание: брюки (у баб — юбка, раздвинутая копией вширь)
    const legsG = new THREE.CylinderGeometry(0.12, 0.135, 0.86, 9)
    legsG.translate(0, 0.43, 0)
    // корпус и купол плеч
    const torso = new THREE.CylinderGeometry(0.15, 0.142, 0.56, 9)
    torso.translate(0, 1.13, 0)
    const sh = new THREE.SphereGeometry(0.15, 9, 5, 0, Math.PI * 2, 0, Math.PI / 2)
    sh.translate(0, 1.41, 0)
    const bodyG = mergeTwo(torso, sh)
    const headG = new THREE.SphereGeometry(0.105, 10, 8)
    headG.translate(0, 1.6, 0)
    // платок: колпачок на голове с концами назад
    const kerG = new THREE.SphereGeometry(0.114, 10, 6, 0, Math.PI * 2, 0, Math.PI * 0.6)
    kerG.translate(0, 1.61, -0.008)
    const capG = new THREE.CylinderGeometry(0.105, 0.112, 0.07, 10)
    capG.translate(0, 1.7, 0)
    const visor = new THREE.BoxGeometry(0.16, 0.012, 0.08)
    visor.translate(0, 1.672, 0.1)
    const capAll = mergeTwo(capG, visor)
    const im = (g: THREE.BufferGeometry, m: THREE.Material) => {
      const x = new THREE.InstancedMesh(g, m, max)
      x.count = 0
      x.castShadow = true
      x.receiveShadow = true
      // толпа ходит по всей сцене — границы не считаем, рисуем всегда
      x.frustumCulled = false
      ;(parent ?? k.root).add(x)
      return x
    }
    this.legs = im(legsG, mat('#ffffff'))
    this.body = im(bodyG, mat('#ffffff'))
    this.head = im(headG, mat(PEG_WOOD))
    this.kerchief = im(kerG, mat('#ffffff'))
    this.cap = im(capAll, mat('#ffffff'))
  }

  /** Добавить фигурку; вернуть её номер. */
  add(sp: FolkSpec, x = 0, y = 0, z = 0, turn = 0, seat = 0): number {
    const i = this.slots.length
    if (i >= this.max) return -1
    const s = (sp.h ?? 1.68) / 1.75
    this.slots.push({ x, y, z, turn, seat, hidden: false, s, female: !!sp.female, hat: sp.hat ? (sp.female ? 'kerchief' : 'cap') : null })
    const c = new THREE.Color()
    this.legs.setColorAt(i, c.set(sp.female ? sp.coat : sp.legs))
    this.body.setColorAt(i, c.set(sp.coat))
    this.kerchief.setColorAt(i, c.set(sp.hat ?? '#ffffff'))
    this.cap.setColorAt(i, c.set(sp.hat ?? '#ffffff'))
    for (const m of [this.legs, this.body, this.head, this.kerchief, this.cap]) {
      m.count = this.slots.length
      if (m.instanceColor) m.instanceColor.needsUpdate = true
    }
    this.write(i)
    return i
  }

  /** Переставить фигурку. */
  place(i: number, x: number, y: number, z: number, turn?: number): void {
    const s = this.slots[i]
    if (!s) return
    s.x = x
    s.y = y
    s.z = z
    if (turn !== undefined) s.turn = turn
    s.hidden = false
    this.write(i)
  }

  /** Посадить (seat — высота сиденья над землёй) или поднять (0). */
  sit(i: number, seat: number): void {
    const s = this.slots[i]
    if (!s) return
    s.seat = seat
    this.write(i)
  }

  hide(i: number, on = true): void {
    const s = this.slots[i]
    if (!s || s.hidden === on) return
    s.hidden = on
    this.write(i)
  }

  /** Записать матрицы фигурки (bob — подскок на шаге, м; tilt — раскачка, град). */
  write(i: number, bob = 0, tilt = 0): void {
    const s = this.slots[i]
    if (s.hidden) {
      for (const m of [this.legs, this.body, this.head, this.kerchief, this.cap]) m.setMatrixAt(i, ZERO)
      this.dirty = true
      return
    }
    _e.set(0, s.turn * D2R, tilt * D2R)
    _q.setFromEuler(_e)
    _m.compose(_p.set(s.x, s.y + bob, s.z), _q, _s.setScalar(s.s))
    const w = s.female ? 1.45 : 1
    if (s.seat > 0) {
      // сидя: основание уходит вперёд, как ноги; корпус — на сиденье
      const seat = s.seat / s.s
      _l.makeRotationX(Math.PI / 2).premultiply(new THREE.Matrix4().makeTranslation(0, seat - 0.02, -0.08))
      _l.multiply(new THREE.Matrix4().makeScale(w, 0.62, w * 0.9))
      this.legs.setMatrixAt(i, _l.premultiply(_m))
      const down = new THREE.Matrix4().makeTranslation(0, seat - 0.86, 0)
      const top = down.premultiply(_m)
      this.body.setMatrixAt(i, top)
      this.head.setMatrixAt(i, top)
      this.kerchief.setMatrixAt(i, s.hat === 'kerchief' ? top : ZERO)
      this.cap.setMatrixAt(i, s.hat === 'cap' ? top : ZERO)
    } else {
      _l.makeScale(w, 1, w).premultiply(_m)
      this.legs.setMatrixAt(i, _l)
      this.body.setMatrixAt(i, _m)
      this.head.setMatrixAt(i, _m)
      this.kerchief.setMatrixAt(i, s.hat === 'kerchief' ? _m : ZERO)
      this.cap.setMatrixAt(i, s.hat === 'cap' ? _m : ZERO)
    }
    this.dirty = true
  }

  /** Отдать изменения видеокарте (раз в кадр). */
  commit(): void {
    if (!this.dirty) return
    for (const m of [this.legs, this.body, this.head, this.kerchief, this.cap]) m.instanceMatrix.needsUpdate = true
    this.dirty = false
  }

  set visible(on: boolean) {
    for (const m of [this.legs, this.body, this.head, this.kerchief, this.cap]) m.visible = on
  }
}

function mergeTwo(a: THREE.BufferGeometry, b: THREE.BufferGeometry): THREE.BufferGeometry {
  const A = a.index ? a.toNonIndexed() : a
  const B = b.index ? b.toNonIndexed() : b
  const g = new THREE.BufferGeometry()
  for (const name of ['position', 'normal'] as const) {
    const x = A.getAttribute(name) as THREE.BufferAttribute
    const y = B.getAttribute(name) as THREE.BufferAttribute
    const arr = new Float32Array(x.array.length + y.array.length)
    arr.set(x.array as Float32Array, 0)
    arr.set(y.array as Float32Array, x.array.length)
    g.setAttribute(name, new THREE.BufferAttribute(arr, 3))
  }
  return g
}

// ───────────── одежда барминцев ─────────────

/** Мужики: рубахи-косоворотки, жилеты, картузы; брюки — в сапоги. */
export const MUZHIKI: FolkSpec[] = [
  { coat: '#d8d0bc', legs: '#3a3632', hat: '#2a2622' },
  { coat: '#8a5a44', legs: '#45423b', hat: '#3a342c' },
  { coat: '#5e6a72', legs: '#2e2c2a', hat: null },
  { coat: '#e6e0d2', legs: '#4a4238', hat: '#2a2622' },
  { coat: '#3e4a5a', legs: '#3a3632', hat: '#4a4640' },
  { coat: '#9a3a2c', legs: '#2e2c2a', hat: '#2a2622' },
  { coat: '#6a6250', legs: '#45423b', hat: null },
]
/** Бабы: «белые платочки баб». */
export const BABY: FolkSpec[] = [
  { coat: '#4a4048', legs: '#4a4048', hat: '#f2eee4', female: true, h: 1.6 },
  { coat: '#6a4a3a', legs: '#6a4a3a', hat: '#f4f0e8', female: true, h: 1.58 },
  { coat: '#3a4a5a', legs: '#3a4a5a', hat: '#eeeae0', female: true, h: 1.62 },
  { coat: '#7a3a34', legs: '#7a3a34', hat: '#f2eee4', female: true, h: 1.56 },
  { coat: '#5a5a48', legs: '#5a5a48', hat: '#f6f2ea', female: true, h: 1.6 },
]
/** Девки и молодухи — в сарафанах, в цветных платках. */
export const DEVKI: FolkSpec[] = [
  { coat: '#b8402e', legs: '#b8402e', hat: '#e8d8a8', female: true, h: 1.6 },
  { coat: '#3e5a8a', legs: '#3e5a8a', hat: '#c8321f', female: true, h: 1.58 },
  { coat: '#d8c8a0', legs: '#d8c8a0', hat: '#c8321f', female: true, h: 1.62 },
  { coat: '#6a7a4a', legs: '#6a7a4a', hat: '#f0e8d8', female: true, h: 1.57 },
]
/** Парни — рубахи навыпуск, босые. */
export const PARNI: FolkSpec[] = [
  { coat: '#efe9dc', legs: '#3a3a42', hat: null, h: 1.74 },
  { coat: '#c8321f', legs: '#2e2c2a', hat: '#2a2622', h: 1.76 },
  { coat: '#8aa0b8', legs: '#3a3632', hat: null, h: 1.72 },
]
/** Ребятишки. */
export const DETI: FolkSpec[] = [
  { coat: '#efe9dc', legs: '#5a5446', hat: null, h: 1.05 },
  { coat: '#c8a878', legs: '#c8a878', hat: '#f2eee4', female: true, h: 1.0 },
  { coat: '#8a9aa8', legs: '#4a4238', hat: null, h: 1.15 },
  { coat: '#b8402e', legs: '#b8402e', hat: '#e8d8a8', female: true, h: 0.95 },
]
