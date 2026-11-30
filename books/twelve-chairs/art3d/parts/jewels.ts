// Драгоценности мадам Петуховой — «длинный список драгоценностей, некогда украшавших тещины пальцы, шею, уши,
// грудь и волосы» (гл. VI). Нужны в видении над шатким столиком дворницкой, а дальше — в последней главе.
//
//   «Три нитки жемчуга… Две по сорок бусин, а одна большая — в сто десять. Брильянтовый кулон… старинной работы…»
//   «…кольца: не обручальные кольца, толстые, глупые и дешевые, а тонкие, легкие, с впаянными в них чистыми,
//   умытыми брильянтами; тяжелые, ослепительные подвески, кидающие на маленькое женское ухо разноцветный огонь;
//   браслеты в виде змей с изумрудной чешуей; фермуар, на который ушел урожай с пятисот десятин; жемчужное колье,
//   которое было бы по плечу только знаменитой опереточной примадонне; венцом всему была сорокатысячная диадема».
//
// Вещи вылеплены в «увеличенном» масштабе видения (поперечник всей россыпи — около метра), каждая — своей группой
// (порядок — как в списке). Повторяющееся (жемчуг, камни) — копиями одной сетки (InstancedMesh).

import * as THREE from 'three'
import type { Kit, V3 } from '../../../../src/stage3d/kit'
import { glintSprite } from './shapes'

export interface Jewels {
  /** Вся россыпь. */
  group: THREE.Group
  /** Вещи в порядке списка: жемчуг с кулоном, кольца, подвески, браслеты, фермуар, колье, диадема. */
  items: THREE.Group[]
  /** Блики на камнях — мерцают (анимирует сцена); у каждого — номер вещи. */
  glints: { s: THREE.Sprite; item: number; phase: number }[]
}

export interface JewelMats {
  pearl: THREE.Material
  gold: THREE.Material
  stone: THREE.Material
  emerald: THREE.Material
  ruby: THREE.Material
}

export function jewelMats(k: Kit): JewelMats {
  return {
    pearl: k.mat('#f3eee2', { rough: 0.22, metal: 0.12 }),
    gold: k.mat('#d9a83e', { rough: 0.26, metal: 0.92 }),
    stone: k.mat('#f4f8ff', { rough: 0.04, metal: 0.55, emissive: '#cfe0ff', emissiveIntensity: 0.35 }),
    emerald: k.mat('#1f9a52', { rough: 0.12, metal: 0.4, emissive: '#0c4a24', emissiveIntensity: 0.4 }),
    ruby: k.mat('#c8241a', { rough: 0.1, metal: 0.3, emissive: '#5a0a06', emissiveIntensity: 0.5 }),
  }
}

/** Нитка бусин по замкнутой кривой: n копий одной бусины. */
export function beadLoop(parent: THREE.Object3D, pts: THREE.Vector3[], n: number, r: number, m: THREE.Material, closed = true): THREE.InstancedMesh {
  const curve = new THREE.CatmullRomCurve3(pts, closed, 'centripetal')
  const mesh = new THREE.InstancedMesh(new THREE.SphereGeometry(r, 8, 6), m, n)
  const mx = new THREE.Matrix4()
  for (let i = 0; i < n; i++) {
    const p = curve.getPointAt(closed ? i / n : i / Math.max(1, n - 1))
    mx.makeTranslation(p.x, p.y, p.z)
    mesh.setMatrixAt(i, mx)
  }
  mesh.instanceMatrix.needsUpdate = true
  mesh.castShadow = false
  mesh.receiveShadow = false
  parent.add(mesh)
  return mesh
}

/** Провисшая петля бусин (нитка, подвешенная за два конца). */
function dropLoop(w: number, sag: number, depth = 0.02): THREE.Vector3[] {
  const pts: THREE.Vector3[] = []
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2
    const x = Math.cos(a) * w * 0.5
    // верх петли почти прямой, низ — провисший
    const y = Math.sin(a) < 0 ? Math.sin(a) * sag : Math.sin(a) * sag * 0.18
    pts.push(new THREE.Vector3(x, y, Math.sin(a * 2) * depth))
  }
  return pts
}

/** Огранённый камень: восьмигранник, вытянутый вниз. */
function gem(_k: Kit, parent: THREE.Object3D, r: number, m: THREE.Material, x: number, y: number, z: number, stretch = 1.25): THREE.Mesh {
  const g = new THREE.OctahedronGeometry(r, 0)
  const mesh = new THREE.Mesh(g, m)
  mesh.scale.set(1, stretch, 1)
  mesh.position.set(x, y, z)
  mesh.castShadow = false
  parent.add(mesh)
  return mesh
}

/** Россыпь драгоценностей: x, y, z — середина. */
export function jewels(k: Kit, x: number, y: number, z: number, M: JewelMats = jewelMats(k)): Jewels {
  const group = k.group(x, y, z)
  const items: THREE.Group[] = []
  const glints: Jewels['glints'] = []
  const glint = (item: number, parent: THREE.Object3D, p: V3, size = 0.07) => {
    const s = glintSprite(parent, p[0], p[1], p[2], size)
    glints.push({ s, item, phase: (glints.length * 2.39) % 6.28 })
  }
  const item = (px: number, py: number, pz = 0) => {
    const g = k.group(px, py, pz, { parent: group })
    items.push(g)
    return g
  }

  // 1. Три нитки жемчуга (40, 40 и 110 бусин) и брильянтовый кулон старинной работы
  {
    const g = item(-0.34, 0.2)
    beadLoop(g, dropLoop(0.26, 0.16), 40, 0.0105, M.pearl)
    beadLoop(g, dropLoop(0.3, 0.2).map((p) => p.add(new THREE.Vector3(0.01, -0.012, 0.02))), 40, 0.0105, M.pearl)
    beadLoop(g, dropLoop(0.4, 0.3).map((p) => p.add(new THREE.Vector3(0, -0.02, 0.04))), 110, 0.0092, M.pearl)
    // кулон: оправа-капля, большой камень, цепочка
    const p = k.group(0.27, -0.06, 0.03, { parent: g })
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.034, 0.006, 6, 20), M.gold)
    ring.scale.set(0.85, 1.15, 1)
    p.add(ring)
    gem(k, p, 0.026, M.stone, 0, 0, 0.004)
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2
      gem(k, p, 0.006, M.stone, Math.cos(a) * 0.034 * 0.85, Math.sin(a) * 0.034 * 1.15, 0.006, 1)
    }
    beadLoop(p, [new THREE.Vector3(-0.08, 0.16, -0.01), new THREE.Vector3(-0.03, 0.08, 0), new THREE.Vector3(0, 0.04, 0), new THREE.Vector3(0.03, 0.08, 0), new THREE.Vector3(0.08, 0.16, -0.01)], 40, 0.003, M.gold, false)
    glint(0, p, [0.006, 0.01, 0.03], 0.11)
    glint(0, g, [-0.05, -0.16, 0.05], 0.05)
  }

  // 2. Кольца — тонкие, лёгкие, с впаянными чистыми, умытыми брильянтами
  {
    const g = item(0.06, 0.24)
    for (let i = 0; i < 3; i++) {
      const r = k.group(-0.07 + i * 0.07, (i % 2) * 0.02, 0, { parent: g, rx: 60 + i * 12, ry: -20 + i * 25 })
      r.add(new THREE.Mesh(new THREE.TorusGeometry(0.024, 0.003, 6, 22), M.gold))
      gem(k, r, 0.009, M.stone, 0, 0.028, 0, 1.1)
      glint(1, r, [0, 0.03, 0.01], 0.06)
    }
  }

  // 3. Подвески — тяжёлые, ослепительные, «разноцветный огонь»
  {
    const g = item(0.33, 0.2)
    for (const s of [-1, 1]) {
      const e = k.group(s * 0.045, 0, 0, { parent: g })
      e.add(new THREE.Mesh(new THREE.TorusGeometry(0.012, 0.0025, 5, 14, Math.PI * 1.3), M.gold))
      gem(k, e, 0.01, M.stone, 0, -0.022, 0, 1)
      gem(k, e, 0.007, M.ruby, 0, -0.042, 0, 1)
      gem(k, e, 0.02, M.stone, 0, -0.075, 0, 1.6)
      glint(2, e, [0, -0.075, 0.02], 0.09)
    }
  }

  // 4. Браслеты в виде змей с изумрудной чешуей (глаза — рубиновые)
  {
    const g = item(-0.3, -0.12)
    for (const s of [-1, 1]) {
      const pts: THREE.Vector3[] = []
      for (let i = 0; i <= 40; i++) {
        const a = (i / 40) * Math.PI * 4.2
        pts.push(new THREE.Vector3(Math.cos(a) * 0.05, -0.03 + (i / 40) * 0.06, Math.sin(a) * 0.05))
      }
      const b = k.group(s * 0.07, 0, 0, { parent: g, rx: 70, rz: s * 12 })
      const tube = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, 0.0085, 6, false), M.emerald)
      b.add(tube)
      // головка змеи с рубиновыми глазками
      const end = pts[pts.length - 1]
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.013, 10, 8), M.emerald)
      head.scale.set(1.5, 0.8, 1)
      head.position.copy(end)
      b.add(head)
      for (const e of [-1, 1]) gem(k, b, 0.0035, M.ruby, end.x + 0.006, end.y + 0.006, end.z + e * 0.006, 1)
      glint(3, b, [end.x, end.y, end.z], 0.05)
    }
  }

  // 5. Фермуар — застёжка с большим камнем в венке мелких, «урожай с пятисот десятин»
  {
    const g = item(0.02, -0.08)
    const frame = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.008, 6, 26), M.gold)
    frame.scale.set(1.3, 0.85, 1)
    g.add(frame)
    gem(k, g, 0.034, M.stone, 0, 0, 0.006, 1)
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2
      gem(k, g, 0.007, i % 2 ? M.emerald : M.stone, Math.cos(a) * 0.055 * 1.3, Math.sin(a) * 0.055 * 0.85, 0.008, 1)
    }
    // замочки по бокам
    for (const s of [-1, 1]) {
      const c = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.022, 0.01), M.gold)
      c.position.set(s * 0.09, 0, 0)
      g.add(c)
    }
    glint(4, g, [0, 0.004, 0.04], 0.12)
  }

  // 6. Жемчужное колье примадонны — пять провисших нитей с аграфом посередине
  {
    const g = item(0.32, -0.14)
    for (let i = 0; i < 5; i++) beadLoop(g, dropLoop(0.22 + i * 0.03, 0.08 + i * 0.026, 0.01).map((p) => p.add(new THREE.Vector3(0, -i * 0.006, i * 0.004))), 34 + i * 6, 0.0085, M.pearl)
    gem(k, g, 0.02, M.stone, 0, -0.15, 0.03, 1.4)
    glint(5, g, [0, -0.15, 0.05], 0.09)
  }

  // 7. Венцом всему — сорокатысячная диадема: золотой обруч, зубцы с брильянтами
  {
    const g = item(0, 0.46)
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.009, 6, 32, Math.PI), M.gold)
    band.rotation.x = -0.35
    g.add(band)
    for (let i = 0; i <= 8; i++) {
      const a = (i / 8) * Math.PI
      const bx = Math.cos(a) * 0.16
      const by = Math.sin(a) * 0.16 * Math.cos(0.35)
      const h = 0.05 + Math.sin(a) * 0.05
      const spike = new THREE.Mesh(new THREE.ConeGeometry(0.012, h, 5), M.gold)
      spike.position.set(bx, by + h / 2, -Math.sin(a) * 0.16 * Math.sin(0.35))
      g.add(spike)
      gem(k, g, i === 4 ? 0.024 : 0.011, i === 4 ? M.stone : i % 2 ? M.ruby : M.stone, bx, by + h + 0.01, -Math.sin(a) * 0.16 * Math.sin(0.35) + 0.01, 1.2)
      if (i % 2 === 0) glint(6, g, [bx, by + h + 0.01, -Math.sin(a) * 0.055 + 0.03], i === 4 ? 0.14 : 0.07)
    }
  }
  return { group, items, glints }
}

/** Мерцание бликов: вызывать на каждом кадре (shown — сколько вещей списка видно). */
export function twinkle(j: Jewels, t: number, shown: number, k = 1): void {
  for (const g of j.glints) {
    const on = g.item < shown
    const w = Math.max(0, Math.sin(t * 2.3 + g.phase)) ** 6
    ;(g.s.material as THREE.SpriteMaterial).opacity = on ? (0.25 + 0.75 * w) * k : 0
  }
}
