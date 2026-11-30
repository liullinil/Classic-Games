// Вид камеры, следующий за куклой, — с упреждением и с немедленной установкой.
//
// Движок читает вид в момент переключения камеры и летит к нему полторы секунды. Поэтому:
//  · на идущую куклу целимся туда, где она будет к концу перелёта (lead — секунды упреждения по её скорости);
//  · когда флаги переставили куклу на той же строке, где сменилась камера, вид надо поставить сразу (snap),
//    иначе камера улетит туда, где кукла стояла в прошлом кадре.
// snap(t, speed) — скорость (м/с) идущей куклы в сторону, куда она повёрнута: шаг только что начат,
// и по кадрам её ещё не измерить.

import * as THREE from 'three'
import type { View3D } from '../../../../src/stage3d/diorama'
import type { Doll } from '../../../../src/stage3d/doll'
import type { Kit } from '../../../../src/stage3d/kit'

export interface FollowOpt {
  down?: number
  w?: number
  h?: number
  yawMax?: number
  yawK?: number
  pitch?: number
  /** Упреждение, с. */
  lead?: number
}

export interface Follower {
  snap(t: number, speed?: number): void
}

const D2R = Math.PI / 180

export function follower(k: Kit, view: View3D, who: () => Doll | null, o: FollowOpt = {}): Follower {
  const p = new THREE.Vector3()
  const prev = new THREE.Vector3()
  const vel = new THREE.Vector3()
  const raw = new THREE.Vector3()
  let has = false
  const lead = o.lead ?? 1.1
  const apply = (d: Doll) => {
    d.head.getWorldPosition(p)
    view.at = [p.x + vel.x * lead, p.y - (o.down ?? 0.1), p.z + vel.z * lead]
    view.w = o.w ?? 1.35
    view.h = o.h ?? 1.0
    let a = d.v.turn ?? 0
    while (a > 180) a -= 360
    while (a < -180) a += 360
    const m = o.yawMax ?? 35
    view.yaw = Math.max(-m, Math.min(m, a * (o.yawK ?? 0.55)))
    view.pitch = o.pitch ?? 6
  }
  k.anim((_t, dt) => {
    const d = who()
    if (!d || !d.root.visible) {
      has = false
      return
    }
    d.head.getWorldPosition(p)
    if (has && dt > 0) {
      raw.copy(p).sub(prev).divideScalar(dt).setY(0)
      // перестановка куклы — не скорость
      if (raw.length() > 3) raw.set(0, 0, 0)
      vel.lerp(raw, Math.min(1, dt * 4))
    }
    prev.copy(p)
    has = true
    apply(d)
  })
  return {
    snap(t: number, speed = 0) {
      const d = who()
      if (!d || !d.root.visible) return
      d.update(t, 0)
      d.root.updateMatrixWorld(true)
      const a = (d.v.turn ?? 0) * D2R
      vel.set(Math.sin(a) * speed, 0, Math.cos(a) * speed)
      d.head.getWorldPosition(prev)
      has = true
      apply(d)
    },
  }
}
