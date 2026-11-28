// Лепные животные: телёнок, лошадь. Те же приёмы, что у кукол: туловище, голова на шее,
// ноги на суставах, хвост; живут сами (дышат, переступают, машут хвостом).
// Животное смотрит в −X (головой влево); стоит на земле в точке (x, z).

import * as THREE from 'three'
import { dollMaterial } from './doll'
import { PAT, mix, shade } from './doll-parts'
import type { Kit, Opt } from './kit'
import { Clay, polygonize, type P3 } from './sculpt'

export interface BeastLook {
  kind: 'calf' | 'horse'
  coat: string
  /** Худоба: проступают рёбра. */
  ribs?: number
  mane?: string
  muzzle?: string
}

interface Spec {
  /** Высота в холке. */
  h: number
  body: P3
  legLen: number
  legX: [number, number]
  legZ: number
}

const SPECS: Record<BeastLook['kind'], Spec> = {
  calf: { h: 0.9, body: [0.47, 0.22, 0.19], legLen: 0.5, legX: [-0.29, 0.32], legZ: 0.1 },
  horse: { h: 1.5, body: [0.66, 0.26, 0.21], legLen: 0.92, legX: [-0.46, 0.5], legZ: 0.13 },
}

const cache = new Map<string, THREE.BufferGeometry>()

function geo(key: string, make: () => { clay: Clay; lo: P3; hi: P3; step: number; pivot?: P3 }): THREE.BufferGeometry {
  let g = cache.get(key)
  if (g) return g
  const p = make()
  const m = polygonize(p.clay, p.lo, p.hi, p.step)
  if (p.pivot) for (let i = 0; i < m.pos.length; i += 3) for (let a = 0; a < 3; a++) m.pos[i + a] -= p.pivot[a]
  const pal = p.clay.palette.map((c) => new THREE.Color(c))
  const col = new Float32Array(m.col.length * 3)
  for (let i = 0; i < m.col.length; i++) pal[m.col[i]].toArray(col, i * 3)
  g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.BufferAttribute(m.pos, 3))
  g.setAttribute('normal', new THREE.BufferAttribute(m.nor, 3))
  g.setAttribute('color', new THREE.BufferAttribute(col, 3))
  g.setAttribute('pat', new THREE.BufferAttribute(new Float32Array(m.pat), 1))
  g.setIndex(new THREE.BufferAttribute(m.idx, 1))
  g.computeBoundingSphere()
  cache.set(key, g)
  return g
}

function bodyClay(L: BeastLook, S: Spec): { clay: Clay; lo: P3; hi: P3; step: number } {
  const c = new Clay(L.coat)
  const [bx, by, bz] = S.body
  const y = S.h - by * 0.7
  c.k = by * 0.35
  const P = { pat: PAT.cloth }
  c.ell([0, y, 0], [bx, by, bz], { op: 'add', ...P })
  c.ell([-bx * 0.62, y + by * 0.12, 0], [bx * 0.42, by * 1.02, bz * 0.95], P) // грудь и холка
  c.ell([bx * 0.66, y + by * 0.1, 0], [bx * 0.38, by * 0.95, bz * 1.02], P) // круп
  c.ell([0, y - by * 0.32, 0], [bx * 0.7, by * 0.6, bz * 0.92], P) // брюхо
  // лопатки и бёдра — переход к ногам
  for (const sx of S.legX)
    for (const sz of [-1, 1]) c.ell([sx, S.legLen + by * 0.2, sz * S.legZ * 0.9], [by * 0.42, by * 0.75, bz * 0.42], { ...P, k: by * 0.4 })
  if (L.ribs) {
    // «тощие»: рёбра под шкурой
    c.bump([-bx * 0.15, y, 0], bx * 0.55, (x, yy) => -Math.max(0, Math.sin((x / bx) * 16)) * 0.006 * L.ribs! * Math.max(0, 1 - Math.abs(yy - y) / by))
  }
  c.bump([0, y, 0], bx * 1.3, (x, yy, z) => Math.sin(x * 160 + z * 90) * Math.sin(yy * 140) * 0.0012)
  const m = Math.max(bx, by, bz) * 1.5
  return { clay: c, lo: [-bx * 1.25, S.legLen - by, -bz * 1.4], hi: [bx * 1.25, S.h + by * 0.6, bz * 1.4], step: Math.max(0.008, m / 52) }
}

function headClay(L: BeastLook, S: Spec): { clay: Clay; lo: P3; hi: P3; step: number; pivot: P3 } {
  const s = S.h / 0.86
  const v = (x: number, y: number, z: number): P3 => [x * s, y * s, z * s]
  const r = (n: number) => n * s
  const c = new Clay(L.coat)
  c.k = r(0.03)
  const P = { pat: PAT.cloth }
  const horse = L.kind === 'horse'
  // шея: от холки вперёд и вверх
  c.cone(v(0, 0, 0), v(-0.2, horse ? 0.2 : 0.12, 0), r(0.1), r(0.075), { op: 'add', ...P })
  // голова
  const hx = horse ? -0.3 : -0.27
  const hy = horse ? 0.2 : 0.11
  c.ell(v(hx, hy, 0), v(0.1, 0.08, 0.072), { rot: [0, 0, horse ? 55 : 35], ...P })
  c.ell(v(hx - (horse ? 0.08 : 0.1), hy - (horse ? 0.13 : 0.07), 0), v(horse ? 0.07 : 0.07, horse ? 0.11 : 0.06, 0.06), { rot: [0, 0, horse ? 40 : 30], ...P, col: L.muzzle ?? L.coat })
  const nose: P3 = horse ? v(hx - 0.13, hy - 0.22, 0) : v(hx - 0.155, hy - 0.1, 0)
  c.sphere(nose, r(0.05), { ...P, col: L.muzzle ?? mix(L.coat, '#f2e6cc', 0.4), k: r(0.03) })
  for (const g of [-1, 1]) {
    // ноздри, глаза, уши
    c.sphere([nose[0] - r(0.03), nose[1] - r(0.005), g * r(0.024)], r(0.011), { op: 'scut', k: r(0.006) })
    c.sphere(v(hx + 0.02, hy + 0.03, g * 0.06), r(0.016), { col: '#15110e', pat: PAT.metal, k: r(0.006) })
    c.ell(v(hx + 0.08, hy + 0.06, g * 0.07), v(0.022, 0.05, 0.012), { rot: [g * 50, 0, 20], ...P, k: r(0.01) })
  }
  if (!horse) for (const g of [-1, 1]) c.cone(v(hx + 0.04, hy + 0.08, g * 0.035), v(hx + 0.045, hy + 0.11, g * 0.04), r(0.012), r(0.006), { col: '#d8ccb0', pat: PAT.leather, k: r(0.006) })
  if (L.mane) c.cone(v(0.02, 0.1, 0), v(-0.22, 0.32, 0), r(0.035), r(0.025), { col: L.mane, pat: PAT.hair, k: r(0.015) })
  return { clay: c, lo: v(-0.6, -0.3, -0.16), hi: v(0.12, 0.45, 0.16), step: r(0.0075), pivot: v(0, 0, 0) }
}

function legClay(L: BeastLook, S: Spec, front: boolean): { clay: Clay; lo: P3; hi: P3; step: number } {
  const c = new Clay(L.coat)
  const len = S.legLen
  const r0 = S.body[1] * (L.kind === 'calf' ? 0.42 : 0.36)
  c.k = r0 * 0.4
  const P = { pat: PAT.cloth }
  const knee = front ? 0.5 : 0.45
  c.cone([0, 0, 0], [front ? 0 : r0 * 0.6, -len * knee, 0], r0, r0 * 0.5, { op: 'add', ...P })
  c.cone([front ? 0 : r0 * 0.6, -len * knee, 0], [0, -len + r0 * 0.5, 0], r0 * 0.45, r0 * 0.38, P)
  c.sphere([front ? 0 : r0 * 0.6, -len * knee, 0], r0 * 0.5, P)
  // копыто
  c.frustum([r0 * -0.05, -len + r0 * 0.25, 0], r0 * 0.55, r0 * 0.42, r0 * 0.5, r0 * 0.08, { col: '#1d1814', pat: PAT.leather, k: r0 * 0.15 })
  return { clay: c, lo: [-r0 * 2, -len - r0, -r0 * 1.6], hi: [r0 * 2, r0 * 1.4, r0 * 1.6], step: Math.max(0.006, r0 / 7) }
}

function tailClay(L: BeastLook, S: Spec): { clay: Clay; lo: P3; hi: P3; step: number } {
  const c = new Clay(L.coat)
  const s = S.h / 0.86
  c.k = 0.01 * s
  c.cone([0, 0, 0], [0.06 * s, -0.32 * s, 0], 0.022 * s, 0.012 * s, { op: 'add', pat: PAT.cloth })
  c.ell([0.07 * s, -0.4 * s, 0], [0.03 * s, 0.09 * s, 0.03 * s], { col: L.mane ?? shade(L.coat, 0.7), pat: PAT.hair, k: 0.02 * s })
  return { clay: c, lo: [-0.06 * s, -0.52 * s, -0.06 * s], hi: [0.14 * s, 0.04 * s, 0.06 * s], step: 0.006 * s }
}

export class Beast {
  readonly root: THREE.Group
  readonly head: THREE.Group
  readonly legs: THREE.Group[] = []
  readonly tail: THREE.Group
  /** Шагает (0…1) — для лошадей обоза. */
  walk = 0
  /** Сколько раз в секунду облизывает (телёнок у вывески), 0 — нет. */
  lick = 0
  readonly tongue: THREE.Mesh | null = null
  private seed: number

  constructor(k: Kit, look: BeastLook, x: number, z: number, o: Opt = {}) {
    const S = SPECS[look.kind]
    const key = JSON.stringify(look)
    const mat = dollMaterial()
    this.seed = (x * 3.1 + z) % 6.28
    this.root = k.group(x, 0, z, o)
    const mesh = (g: THREE.BufferGeometry, parent: THREE.Object3D) => {
      const m = new THREE.Mesh(g, mat)
      m.castShadow = true
      m.receiveShadow = true
      parent.add(m)
      return m
    }
    mesh(geo(key + ':body', () => bodyClay(look, S)), this.root)
    const [bx, by] = S.body
    const neckAt: P3 = [-bx * 0.9, S.h - by * 0.25, 0]
    this.head = new THREE.Group()
    this.head.position.set(...neckAt)
    this.root.add(this.head)
    mesh(geo(key + ':head', () => headClay(look, S)), this.head)
    for (const [i, lx] of S.legX.entries()) {
      for (const g of [-1, 1]) {
        const leg = new THREE.Group()
        leg.position.set(lx, S.legLen + by * 0.15, g * S.legZ)
        this.root.add(leg)
        mesh(geo(key + (i === 0 ? ':legF' : ':legH'), () => legClay(look, S, i === 0)), leg)
        this.legs.push(leg)
      }
    }
    this.tail = new THREE.Group()
    this.tail.position.set(bx * 1.05, S.h - by * 0.2, 0)
    this.root.add(this.tail)
    mesh(geo(key + ':tail', () => tailClay(look, S)), this.tail)
    if (look.kind === 'calf') {
      const s = S.h / 0.86
      const t = new THREE.Mesh(new THREE.CapsuleGeometry(0.018 * s, 0.07 * s, 4, 8), new THREE.MeshStandardMaterial({ color: 0xd9837a, roughness: 0.5 }))
      t.rotation.z = Math.PI / 2
      t.position.set(-0.47 * s, 0.0 * s, 0)
      this.head.add(t)
      ;(this as { tongue: THREE.Mesh | null }).tongue = t
    }
    k.anim((tt) => this.update(tt))
  }

  update(t: number): void {
    const s = this.seed
    // дыхание и хвост
    this.root.scale.set(1, 1 + Math.sin(t * 1.3 + s) * 0.006, 1 + Math.sin(t * 1.3 + s) * 0.01)
    this.tail.rotation.x = Math.sin(t * 2.1 + s) * 0.35 + Math.sin(t * 5.3) * 0.08
    this.tail.rotation.z = 0.12 + Math.sin(t * 1.7) * 0.06
    // голова: облизывает вывеску или просто поводит
    if (this.lick > 0) {
      const q = Math.sin(t * Math.PI * 2 * this.lick)
      this.head.rotation.z = -0.32 + q * 0.07
      this.head.rotation.y = Math.sin(t * 0.7) * 0.05
      if (this.tongue) {
        this.tongue.visible = q > -0.2
        this.tongue.position.x = this.tongue.userData.x0 ?? (this.tongue.userData.x0 = this.tongue.position.x)
        this.tongue.position.x -= Math.max(0, q) * 0.05
      }
    } else {
      this.head.rotation.z = Math.sin(t * 0.5 + s) * 0.05
      this.head.rotation.y = Math.sin(t * 0.31 + s) * 0.12
    }
    // ноги
    this.legs.forEach((leg, i) => {
      const ph = t * 7 + (i % 2 === 0 ? 0 : Math.PI) + (i < 2 ? 0 : Math.PI / 2)
      leg.rotation.z = this.walk * Math.sin(ph) * 0.35
    })
  }
}

export function beast(k: Kit, look: BeastLook, x: number, z: number, o: Opt = {}): Beast {
  return new Beast(k, look, x, z, o)
}
