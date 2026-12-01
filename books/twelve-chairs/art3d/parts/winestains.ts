// Винные пятна на костюме куклы-кегли (глава XXXIX: «Друзья беспробудно пьянствовали целую неделю. Адмиральский
// костюм Воробьянинова покрылся разноцветными винными яблоками, а на костюме Остапа они расплылись в одно большое
// радужное яблоко»). Пятна — плоские линзы на пиджаке (корпус куклы): «яблоки» — россыпью разных вин,
// «радужное яблоко» — одно большое, кольцами разных цветов. Включаются и гаснут: set(true / false).

import * as THREE from 'three'
import type { Doll } from '../../../../src/stage3d/doll'
import { dims, getManner, type DollLook } from '../../../../src/stage3d/doll-parts'
import type { Kit } from '../../../../src/stage3d/kit'

export interface Stains {
  group: THREE.Group
  set(on: boolean): void
}

/** Красное, розовое, белое, лиловое, бурое — «разноцветные». Красное уцелевает в сепии. */
const WINES = ['#7a1424', '#b04656', '#c8a040', '#4a1a3a', '#6a3a1e', '#9a2a2a']

export function addStains(k: Kit, d: Doll, look: DollLook, kind: 'apples' | 'rainbow'): Stains {
  const D = dims(look, getManner())
  const s = D.s
  const zs = 0.8
  const R = D.w * 0.148 + s * (look.belly ?? 0) * 0.05
  const g = new THREE.Group()
  d.torso.add(g)
  const geo = new THREE.SphereGeometry(1, 14, 8)
  /** Пятно на пиджаке: угол вокруг корпуса (0 — грудь), высота от талии (доли роста), радиус. */
  const spot = (a: number, y: number, r: number, color: string, lift = 0) => {
    const x = Math.sin(a) * R
    const z = Math.cos(a) * R * zs
    const n = new THREE.Vector3(Math.sin(a), 0, Math.cos(a) / zs).normalize()
    const m = new THREE.Mesh(geo, k.mat(color, { rough: 0.55 }))
    m.position.set(x + n.x * (0.004 + lift), y * s, z + n.z * (0.004 + lift))
    m.rotation.y = Math.atan2(n.x, n.z)
    m.scale.set(r * s, r * s * 0.9, r * s * 0.22)
    m.castShadow = false
    g.add(m)
  }
  if (kind === 'apples') {
    // россыпь круглых «яблок» по груди, бокам и полам
    const list: [number, number, number][] = [
      [0.25, 0.3, 0.032],
      [-0.4, 0.22, 0.028],
      [0.6, 0.12, 0.03],
      [-0.15, 0.06, 0.036],
      [0.1, -0.06, 0.026],
      [-0.7, -0.02, 0.03],
      [0.95, 0.26, 0.024],
      [-1.0, 0.16, 0.026],
      [0.45, -0.1, 0.028],
    ]
    list.forEach(([a, y, r], i) => spot(a, y, r, WINES[i % WINES.length]))
  } else {
    // одно большое «радужное яблоко» на груди — кольцами
    const rings: [number, string][] = [
      [0.11, '#6a1424'],
      [0.085, '#b8862e'],
      [0.062, '#3e5a6a'],
      [0.04, '#9a2a4a'],
      [0.02, '#c8a040'],
    ]
    rings.forEach(([r, c], i) => spot(0.05, 0.16, r, c, i * 0.0025))
  }
  g.visible = false
  return {
    group: g,
    set(on: boolean) {
      g.visible = on
    },
  }
}
