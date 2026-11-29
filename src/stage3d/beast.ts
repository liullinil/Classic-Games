// Лепные животные: телёнок, лошадь. Те же приёмы, что у кукол: туловище, голова на шее,
// ноги на суставах, хвост; живут сами (дышат, переступают, машут хвостом).
// Животное смотрит в −X (головой влево); стоит на земле в точке (x, z).

import * as THREE from 'three'
import { SPECS, type BeastLook } from './beast-parts'
import { beastGeometry, dollMaterial } from './doll'
import type { Kit, Opt } from './kit'
import type { P3 } from './sculpt'

export type { BeastLook } from './beast-parts'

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
    mesh(beastGeometry(look, 'body'), this.root)
    const [bx, by] = S.body
    const neckAt: P3 = [-bx * 0.9, S.h - by * 0.25, 0]
    this.head = new THREE.Group()
    this.head.position.set(...neckAt)
    this.root.add(this.head)
    mesh(beastGeometry(look, 'head'), this.head)
    for (const [i, lx] of S.legX.entries()) {
      for (const g of [-1, 1]) {
        const leg = new THREE.Group()
        leg.position.set(lx, S.legLen + by * 0.15, g * S.legZ)
        this.root.add(leg)
        mesh(beastGeometry(look, i === 0 ? 'legF' : 'legH'), leg)
        this.legs.push(leg)
      }
    }
    this.tail = new THREE.Group()
    this.tail.position.set(bx * 1.05, S.h - by * 0.2, 0)
    this.root.add(this.tail)
    mesh(beastGeometry(look, 'tail'), this.tail)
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
