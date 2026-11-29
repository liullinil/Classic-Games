// Конторская мебель советского учреждения 1920-х: письменные столы на тумбах, рабочие столы, венские стулья,
// пишущие машинки, телефоны «свечкой», стеллажи с папками, кипы писем и пачки газет, урны, скамьи, вешалки.
// Первой ими обставлена редакция «Станка» (глава XXIV); годятся и редакциям журналов Дома народов.
//
// Повторяющиеся вещи ставятся копиями: stamp(k, ключ, построить, места) строит образец один раз на сцену,
// сливает его по материалам и расставляет InstancedMesh — один вызов отрисовки на материал на все копии.
// Образец смотрит «лицом» к +Z; у стола сидящий — с −Z (за столом), у стула — сидит лицом к +Z.

import * as THREE from 'three'
import type { Kit } from '../../../../src/stage3d/kit'
import { rod, taper } from './shapes'

const D2R = Math.PI / 180

export interface OfficeMats {
  /** Морёный дуб столов, тёмное дерево, лак венских стульев. */
  wood: THREE.MeshStandardMaterial
  woodD: THREE.MeshStandardMaterial
  bent: THREE.MeshStandardMaterial
  /** Зелёное сукно столешниц. */
  baize: THREE.MeshStandardMaterial
  paper: THREE.MeshStandardMaterial
  paperY: THREE.MeshStandardMaterial
  card: THREE.MeshStandardMaterial
  twine: THREE.MeshStandardMaterial
  brass: THREE.MeshStandardMaterial
  black: THREE.MeshStandardMaterial
  steel: THREE.MeshStandardMaterial
  iron: THREE.MeshStandardMaterial
  enamel: THREE.MeshStandardMaterial
  leather: THREE.MeshStandardMaterial
  binders: THREE.MeshStandardMaterial[]
  cloth: THREE.MeshStandardMaterial
}

const matCache = new WeakMap<Kit, OfficeMats>()

/** Материалы конторы — один набор на сцену. */
export function officeMats(k: Kit): OfficeMats {
  let m = matCache.get(k)
  if (!m) {
    m = {
      wood: k.mat('#6a4a2e', { rough: 0.55 }),
      woodD: k.mat('#3e2a1c', { rough: 0.5 }),
      bent: k.mat('#3a2216', { rough: 0.38 }),
      baize: k.mat('#3e5a3e', { rough: 0.95 }),
      paper: k.mat('#ece6d6', { rough: 0.9 }),
      paperY: k.mat('#d8ccae', { rough: 0.95 }),
      card: k.mat('#b9a27a', { rough: 0.9 }),
      twine: k.mat('#8a7450', { rough: 1 }),
      brass: k.mat('#c9a24a', { rough: 0.3, metal: 0.85 }),
      black: k.mat('#161412', { rough: 0.35, metal: 0.1 }),
      steel: k.mat('#8e9092', { rough: 0.35, metal: 0.8 }),
      iron: k.mat('#2e2c2a', { rough: 0.6, metal: 0.4 }),
      enamel: k.mat('#e8e4da', { rough: 0.3 }),
      leather: k.mat('#3a2a22', { rough: 0.55 }),
      binders: ['#5a3a2a', '#3a4a5a', '#6a5a3a', '#4a3a3a', '#5a5a4a', '#2e3a30'].map((c) => k.mat(c, { rough: 0.8 })),
      cloth: k.mat('#4a4642', { rough: 1 }),
    }
    matCache.set(k, m)
  }
  return m
}

// ───────────── копии ─────────────

export interface Place {
  x: number
  z: number
  /** Поворот вокруг вертикали, градусы (0 — лицом к +Z). */
  turn?: number
  y?: number
  /** Масштаб (по умолчанию 1); [sx, sy, sz] — по осям. */
  s?: number | [number, number, number]
}

/** Построить образец в группе g (k — набор сцены: для трубок и прутков). */
export type Build = (g: THREE.Group, k: Kit) => void

const tplCache = new WeakMap<Kit, Map<string, THREE.Mesh[]>>()
const _m = new THREE.Matrix4()
const _q = new THREE.Quaternion()
const _e = new THREE.Euler()
const _p = new THREE.Vector3()
const _s = new THREE.Vector3()

/** Образец по ключу: строится один раз на сцену и сливается по материалам. */
function template(k: Kit, key: string, build: Build): THREE.Mesh[] {
  let byKit = tplCache.get(k)
  if (!byKit) tplCache.set(k, (byKit = new Map()))
  let tpl = byKit.get(key)
  if (!tpl) {
    const tmp = new THREE.Group()
    build(tmp, k)
    k.bake(tmp)
    // то, что не слилось (прозрачное стекло), — со своим сдвигом, запечённым в сетку
    tpl = tmp.children
      .filter((c): c is THREE.Mesh => c instanceof THREE.Mesh)
      .map((c) => {
        c.updateMatrix()
        if (c.matrix.equals(new THREE.Matrix4())) return c
        const m = new THREE.Mesh(c.geometry.clone().applyMatrix4(c.matrix), c.material)
        m.castShadow = c.castShadow
        m.receiveShadow = c.receiveShadow
        return m
      })
    byKit.set(key, tpl)
  }
  return tpl
}

/** Поставить копии образца на места (InstancedMesh на каждый материал). */
export function stamp(k: Kit, key: string, build: Build, places: Place[], parent: THREE.Object3D, o: { cast?: boolean } = {}): THREE.InstancedMesh[] {
  if (!places.length) return []
  return template(k, key, build).map((src) => {
    const im = new THREE.InstancedMesh(src.geometry, src.material, places.length)
    places.forEach((p, i) => {
      _e.set(0, (p.turn ?? 0) * D2R, 0)
      _q.setFromEuler(_e)
      const s = p.s ?? 1
      if (typeof s === 'number') _s.setScalar(s)
      else _s.set(s[0], s[1], s[2])
      im.setMatrixAt(i, _m.compose(_p.set(p.x, p.y ?? 0, p.z), _q, _s))
    })
    im.instanceMatrix.needsUpdate = true
    im.castShadow = (o.cast ?? true) && src.castShadow
    im.receiveShadow = true
    im.computeBoundingSphere()
    parent.add(im)
    return im
  })
}

/** Точка позади (−Z образца) на расстоянии dist — где сидит хозяин стола, повёрнутого на turn. */
export function behind(x: number, z: number, turn: number, dist: number): [number, number] {
  const a = turn * D2R
  return [x - Math.sin(a) * dist, z - Math.cos(a) * dist]
}

/** Точка перед образцом (+Z) на расстоянии dist. */
export function ahead(x: number, z: number, turn: number, dist: number): [number, number] {
  return behind(x, z, turn, -dist)
}

// ───────────── столы ─────────────

/** Письменный стол на двух тумбах, столешница с зелёным сукном: 1,4 × 0,75, высота 0,77. Сидят с −Z. */
export function deskTpl(M: OfficeMats, w = 1.4, d = 0.75): Build {
  return (g) => {
    const h = 0.77
    const add = (bw: number, bh: number, bd: number, m: THREE.Material, x: number, y: number, z: number) => {
      const b = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, bd), m)
      b.position.set(x, y + bh / 2, z)
      b.castShadow = b.receiveShadow = true
      g.add(b)
      return b
    }
    add(w, 0.04, d, M.wood, 0, h - 0.04, 0)
    add(w - 0.14, 0.006, d - 0.14, M.baize, 0, h - 0.002, 0)
    const pw = 0.4
    for (const s of [-1, 1]) {
      const px = s * (w / 2 - pw / 2 - 0.02)
      add(pw, h - 0.06, d - 0.06, M.wood, px, 0.02, 0)
      add(pw + 0.02, 0.02, d - 0.04, M.woodD, px, 0, 0)
      // ящики — к сидящему (−Z), с медными ручками
      for (let i = 0; i < 3; i++) {
        const y = 0.06 + i * 0.22
        add(pw - 0.04, 0.19, 0.012, M.woodD, px, y, -d / 2 + 0.024)
        const knob = new THREE.Mesh(new THREE.SphereGeometry(0.012, 8, 6), M.brass)
        knob.position.set(px, y + 0.095, -d / 2 + 0.012)
        g.add(knob)
      }
    }
    // средний ящик и передняя стенка (к посетителю)
    add(w - 2 * pw - 0.08, 0.1, 0.012, M.woodD, 0, h - 0.15, -d / 2 + 0.03)
    add(w - 2 * pw - 0.02, h - 0.3, 0.02, M.wood, 0, 0.24, d / 2 - 0.05)
  }
}

/** Рабочий стол на четырёх точёных ножках. */
export function tableTpl(M: OfficeMats, w: number, d: number, h = 0.76, top: THREE.Material = M.wood): Build {
  return (g) => {
    const t = new THREE.Mesh(new THREE.BoxGeometry(w, 0.035, d), top)
    t.position.set(0, h - 0.0175, 0)
    t.castShadow = t.receiveShadow = true
    g.add(t)
    const ap = new THREE.Mesh(new THREE.BoxGeometry(w - 0.1, 0.08, d - 0.1), M.woodD)
    ap.position.set(0, h - 0.075, 0)
    ap.castShadow = true
    g.add(ap)
    for (const sx of [-1, 1])
      for (const sz of [-1, 1]) {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.017, h - 0.035, 8), M.woodD)
        leg.position.set(sx * (w / 2 - 0.06), (h - 0.035) / 2, sz * (d / 2 - 0.06))
        leg.castShadow = true
        g.add(leg)
      }
  }
}

/** Чертёжный стол художника: наклонная доска (к сидящему, −Z) на козлах. */
export function draftTpl(M: OfficeMats): Build {
  return (g) => {
    const board = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.03, 0.72), M.wood)
    board.position.set(0, 0.86, 0)
    board.rotation.x = -16 * D2R
    board.castShadow = board.receiveShadow = true
    g.add(board)
    const lip = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.03, 0.03), M.woodD)
    lip.position.set(0, 0.74, -0.35)
    g.add(lip)
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.84, 0.04), M.woodD)
        leg.position.set(sx * 0.44, 0.42, sz * 0.28)
        leg.rotation.x = sz * 4 * D2R
        leg.castShadow = true
        g.add(leg)
      }
      const st = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.03, 0.6), M.woodD)
      st.position.set(sx * 0.44, 0.22, 0)
      g.add(st)
    }
  }
}

// ───────────── стулья ─────────────

/** Венский стул (гнутое дерево): круглое сиденье на 0,46, кольцо-царга, спинка петлёй. Сидят лицом к +Z. */
export function bentChairTpl(M: OfficeMats): Build {
  return (g, k) => {
    const seat = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.03, 20), M.bent)
    seat.position.set(0, 0.445, 0)
    seat.castShadow = seat.receiveShadow = true
    g.add(seat)
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.012, 6, 24), M.bent)
    rim.rotation.x = Math.PI / 2
    rim.position.set(0, 0.425, 0)
    g.add(rim)
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.009, 6, 20), M.bent)
    ring.rotation.x = Math.PI / 2
    ring.position.set(0, 0.2, 0)
    g.add(ring)
    // передние ножки
    for (const s of [-1, 1])
      taper(
        k,
        [
          [s * 0.13, 0.43, 0.12],
          [s * 0.15, 0.2, 0.14],
          [s * 0.17, 0.0, 0.16],
        ],
        (t) => 0.016 - t * 0.004,
        M.bent,
        { parent: g, seg: 8, sides: 6 },
      )
    // задние ножки, переходящие в спинку, и петля спинки
    for (const s of [-1, 1])
      taper(
        k,
        [
          [s * 0.17, 0.0, -0.2],
          [s * 0.15, 0.25, -0.17],
          [s * 0.15, 0.45, -0.18],
          [s * 0.16, 0.7, -0.22],
          [s * 0.14, 0.9, -0.25],
        ],
        (t) => 0.016 - t * 0.004,
        M.bent,
        { parent: g, seg: 14, sides: 6 },
      )
    const loop: [number, number, number][] = []
    for (let i = 0; i <= 16; i++) {
      const a = Math.PI * (i / 16)
      loop.push([-Math.cos(a) * 0.14, 0.62 + Math.sin(a) * 0.29, -0.215 - Math.sin(a) * 0.035])
    }
    taper(k, loop, 0.011, M.bent, { parent: g, seg: 24, sides: 6 })
  }
}

/** Канцелярское полукресло: деревянное, с подлокотниками, на сиденье — кожаная подушка. */
export function armChairTpl(M: OfficeMats): Build {
  return (g) => {
    const box = (bw: number, bh: number, bd: number, m: THREE.Material, x: number, y: number, z: number, rx = 0) => {
      const b = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, bd), m)
      b.position.set(x, y + bh / 2, z)
      b.rotation.x = rx
      b.castShadow = b.receiveShadow = true
      g.add(b)
    }
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) box(0.045, sz < 0 ? 0.92 : 0.66, 0.045, M.woodD, sx * 0.23, 0, sz * 0.21)
      box(0.05, 0.03, 0.5, M.woodD, sx * 0.23, 0.64, 0.0)
    }
    box(0.5, 0.04, 0.46, M.woodD, 0, 0.4, 0)
    box(0.44, 0.06, 0.4, M.leather, 0, 0.44, 0.01)
    box(0.44, 0.3, 0.03, M.leather, 0, 0.56, -0.21, -0.1)
    box(0.5, 0.06, 0.04, M.woodD, 0, 0.86, -0.22)
  }
}

// ───────────── вещи на столах ─────────────

/** Пишущая машинка «Ундервуд»: клавиатура к машинистке (−Z), каретка с валиком и лист бумаги. */
export function typewriterTpl(M: OfficeMats): Build {
  return (g) => {
    const add = (geo: THREE.BufferGeometry, m: THREE.Material, x: number, y: number, z: number, rx = 0, rz = 0) => {
      const ms = new THREE.Mesh(geo, m)
      ms.position.set(x, y, z)
      ms.rotation.set(rx, 0, rz)
      ms.castShadow = true
      ms.receiveShadow = true
      g.add(ms)
      return ms
    }
    // корпус: трапеция, сужающаяся кверху
    const body = new THREE.CylinderGeometry(0.17, 0.2, 0.11, 4, 1)
    body.rotateY(Math.PI / 4)
    body.scale(1.15, 1, 0.75)
    add(body, M.black, 0, 0.055, 0.02)
    // клавиатура: четыре ряда круглых клавиш уступом
    const key = new THREE.CylinderGeometry(0.009, 0.009, 0.006, 8)
    for (let r = 0; r < 4; r++)
      for (let i = 0; i < 11; i++) add(key, M.enamel, -0.13 + i * 0.026 + (r % 2) * 0.008, 0.035 + r * 0.016, -0.14 + r * 0.022)
    add(new THREE.BoxGeometry(0.16, 0.012, 0.02), M.enamel, 0, 0.022, -0.17)
    // каретка, валик, рычаг перевода строки
    add(new THREE.BoxGeometry(0.42, 0.04, 0.07), M.black, 0, 0.13, 0.09)
    add(new THREE.CylinderGeometry(0.022, 0.022, 0.38, 12), M.iron, 0, 0.165, 0.09, 0, Math.PI / 2)
    for (const s of [-1, 1]) add(new THREE.CylinderGeometry(0.03, 0.03, 0.02, 12), M.black, s * 0.2, 0.165, 0.09, 0, Math.PI / 2)
    add(new THREE.BoxGeometry(0.012, 0.012, 0.09), M.steel, -0.23, 0.18, 0.05)
    // лист бумаги, вставленный в валик
    add(new THREE.BoxGeometry(0.21, 0.24, 0.002), M.paper, 0, 0.27, 0.075, -0.18)
  }
}

/** Настольный телефон «свечкой»: подставка, стойка с раструбом микрофона, трубка на рычаге, шнур. */
export function phoneTpl(M: OfficeMats): Build {
  return (g) => {
    const add = (geo: THREE.BufferGeometry, x: number, y: number, z: number, rz = 0) => {
      const ms = new THREE.Mesh(geo, M.black)
      ms.position.set(x, y, z)
      ms.rotation.z = rz
      ms.castShadow = true
      g.add(ms)
    }
    add(new THREE.CylinderGeometry(0.05, 0.065, 0.03, 16), 0, 0.015, 0)
    add(new THREE.CylinderGeometry(0.012, 0.016, 0.24, 10), 0, 0.15, 0)
    add(new THREE.CylinderGeometry(0.03, 0.015, 0.05, 12), 0, 0.29, 0.012)
    add(new THREE.CylinderGeometry(0.004, 0.004, 0.05, 6), 0.03, 0.24, 0, Math.PI / 2)
    // трубка на рычаге
    add(new THREE.CylinderGeometry(0.012, 0.012, 0.11, 10), 0.06, 0.2, 0)
    add(new THREE.CylinderGeometry(0.025, 0.013, 0.035, 12), 0.06, 0.13, 0)
  }
}

/** Стопка бумаг (листы чуть вкось). */
export function stackTpl(M: OfficeMats, w = 0.3, d = 0.22, n = 6): Build {
  return (g) => {
    for (let i = 0; i < n; i++) {
      const b = new THREE.Mesh(new THREE.BoxGeometry(w, 0.012, d), i % 3 === 1 ? M.paperY : M.paper)
      b.position.set(Math.sin(i * 2.1) * 0.012, 0.006 + i * 0.012, Math.cos(i * 1.7) * 0.01)
      b.rotation.y = Math.sin(i * 1.3) * 0.08
      b.castShadow = i === n - 1
      b.receiveShadow = true
      g.add(b)
    }
  }
}

/** Кипа писем, перевязанная бечёвкой крест-накрест. */
export function bundleTpl(M: OfficeMats, w = 0.32, h = 0.2, d = 0.24): Build {
  return (g) => {
    const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), M.paperY)
    b.position.set(0, h / 2, 0)
    b.castShadow = b.receiveShadow = true
    g.add(b)
    // письма торчат из кипы
    for (let i = 0; i < 5; i++) {
      const e = new THREE.Mesh(new THREE.BoxGeometry(w * 0.9, 0.012, d * 0.86), i % 2 ? M.paper : M.card)
      e.position.set(Math.sin(i * 2.7) * 0.02, 0.02 + i * (h / 5), Math.cos(i * 1.9) * 0.02)
      e.rotation.y = Math.sin(i * 3.1) * 0.12
      g.add(e)
    }
    const tw1 = new THREE.Mesh(new THREE.BoxGeometry(w + 0.01, h + 0.01, 0.012), M.twine)
    tw1.position.set(0, h / 2, 0)
    g.add(tw1)
    const tw2 = new THREE.Mesh(new THREE.BoxGeometry(0.012, h + 0.01, d + 0.01), M.twine)
    tw2.position.set(0, h / 2, 0)
    g.add(tw2)
  }
}

/** Пачка свежих газет, увязанная шпагатом. */
export function paperPackTpl(M: OfficeMats): Build {
  return bundleTpl({ ...M, paperY: M.paper, card: M.paperY }, 0.58, 0.22, 0.42)
}

// ───────────── мебель у стен ─────────────

/** Стеллаж с папками-скоросшивателями: w × h, глубина d. */
export function shelfTpl(M: OfficeMats, w = 1.2, h = 2.2, d = 0.4, rows = 5): Build {
  return (g) => {
    const box = (bw: number, bh: number, bd: number, m: THREE.Material, x: number, y: number, z: number, cast = true) => {
      const b = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, bd), m)
      b.position.set(x, y + bh / 2, z)
      b.castShadow = cast
      b.receiveShadow = true
      g.add(b)
    }
    for (const s of [-1, 1]) box(0.04, h, d, M.woodD, s * (w / 2 - 0.02), 0, 0)
    box(w, 0.02, d, M.woodD, 0, h - 0.02, 0)
    box(w - 0.06, h - 0.04, 0.015, M.wood, 0, 0.02, -d / 2 + 0.008, false)
    const step = (h - 0.1) / rows
    let n = 0
    for (let r = 0; r < rows; r++) {
      const y = 0.06 + r * step
      box(w - 0.06, 0.025, d - 0.02, M.woodD, 0, y, 0.005)
      // папки: корешками к нам, разной толщины; кое-где — пачки газет
      let x = -w / 2 + 0.06
      while (x < w / 2 - 0.1) {
        const bw = 0.05 + ((n * 37) % 5) * 0.012
        if ((n * 7 + r) % 11 === 5) {
          box(0.3, 0.1, d - 0.08, M.paperY, x + 0.15, y + 0.025, 0.02, false)
          x += 0.34
        } else {
          box(bw, step * 0.78, d - 0.1, M.binders[n % M.binders.length], x + bw / 2, y + 0.025, 0.02, false)
          x += bw + 0.004
        }
        n++
      }
    }
  }
}

/** Чугунная урна для окурков на ножке. */
export function urnTpl(M: OfficeMats): Build {
  return (g) => {
    const prof: THREE.Vector2[] = [
      [0.0, 0.0],
      [0.12, 0.0],
      [0.12, 0.03],
      [0.05, 0.06],
      [0.04, 0.3],
      [0.1, 0.42],
      [0.15, 0.6],
      [0.16, 0.66],
      [0.13, 0.66],
      [0.12, 0.62],
    ].map(([r, h]) => new THREE.Vector2(r, h))
    const v = new THREE.Mesh(new THREE.LatheGeometry(prof, 14), M.iron)
    v.castShadow = v.receiveShadow = true
    g.add(v)
  }
}

/** Скамья для посетителей: доски сиденья и спинки на чугунных боковинах. */
export function benchTpl(M: OfficeMats, w = 1.6): Build {
  return (g) => {
    const box = (bw: number, bh: number, bd: number, m: THREE.Material, x: number, y: number, z: number, rx = 0) => {
      const b = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, bd), m)
      b.position.set(x, y, z)
      b.rotation.x = rx
      b.castShadow = b.receiveShadow = true
      g.add(b)
    }
    for (let i = 0; i < 3; i++) box(w, 0.03, 0.11, M.wood, 0, 0.44, -0.12 + i * 0.12)
    for (let i = 0; i < 2; i++) box(w, 0.1, 0.025, M.wood, 0, 0.62 + i * 0.16, -0.22, -0.12)
    for (const s of [-1, 1]) {
      box(0.04, 0.44, 0.4, M.iron, s * (w / 2 - 0.1), 0.22, 0)
      box(0.04, 0.5, 0.04, M.iron, s * (w / 2 - 0.1), 0.68, -0.21, -0.12)
    }
  }
}

/** Вешалка-стойка с крючками; на ней — пальто и кепка. */
export function coatRackTpl(M: OfficeMats): Build {
  return (g) => {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.03, 1.85, 10), M.bent)
    pole.position.y = 0.925
    pole.castShadow = true
    g.add(pole)
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.03, 0.32), M.bent)
      leg.position.set(Math.sin(a) * 0.14, 0.02, Math.cos(a) * 0.14)
      leg.rotation.y = a
      g.add(leg)
      const hook = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.008, 6, 10, Math.PI), M.bent)
      hook.position.set(Math.sin(a) * 0.06, 1.74, Math.cos(a) * 0.06)
      hook.rotation.set(0, a + Math.PI / 2, Math.PI / 2)
      g.add(hook)
    }
    const coat = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.2, 1.0, 10, 1, true), M.cloth)
    coat.position.set(0.05, 1.18, 0.1)
    coat.castShadow = true
    g.add(coat)
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), M.cloth)
    cap.position.set(-0.06, 1.8, -0.04)
    cap.scale.set(1.1, 0.5, 1.2)
    g.add(cap)
  }
}

/** Несгораемый шкаф: стальной, с медной ручкой и замочной скважиной. */
export function safeTpl(M: OfficeMats): Build {
  return (g) => {
    const b = new THREE.Mesh(new THREE.BoxGeometry(0.7, 1.3, 0.6), M.iron)
    b.position.y = 0.65 + 0.06
    b.castShadow = b.receiveShadow = true
    g.add(b)
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.06, 0.64), M.black)
    plinth.position.y = 0.03
    g.add(plinth)
    const door = new THREE.Mesh(new THREE.BoxGeometry(0.6, 1.18, 0.02), M.steel)
    door.position.set(0, 0.71, 0.305)
    g.add(door)
    const handle = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.01, 6, 14), M.brass)
    handle.position.set(0.16, 0.78, 0.325)
    g.add(handle)
    const kh = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.01, 10), M.brass)
    kh.rotation.x = Math.PI / 2
    kh.position.set(0.16, 0.95, 0.32)
    g.add(kh)
  }
}

/** Конторские счёты: рама, проволоки, костяшки. */
export function abacusTpl(M: OfficeMats): Build {
  return (g) => {
    const frame = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.016, 0.24), M.wood)
    frame.position.y = 0.008
    g.add(frame)
    const bead = new THREE.CylinderGeometry(0.012, 0.012, 0.016, 8)
    bead.rotateZ(Math.PI / 2)
    for (let r = 0; r < 8; r++) {
      const wire = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.003, 0.003), M.steel)
      wire.position.set(0, 0.026, -0.1 + r * 0.028)
      g.add(wire)
      for (let i = 0; i < 10; i++) {
        const b = new THREE.Mesh(bead, i === 4 || i === 5 ? M.woodD : M.binders[r % 3])
        b.position.set(-0.13 + i * 0.019 + (i > 5 - (r % 3) ? 0.06 : 0), 0.026, -0.1 + r * 0.028)
        g.add(b)
      }
    }
  }
}

/** Чернильный прибор: подставка, две чернильницы с крышками, перо на подставке. */
export function inkstandTpl(M: OfficeMats): Build {
  return (g, k) => {
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.02, 0.14), M.woodD)
    base.position.y = 0.01
    base.castShadow = true
    g.add(base)
    for (const s of [-1, 1]) {
      const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.035, 0.05, 10), M.black)
      pot.position.set(s * 0.07, 0.045, 0.01)
      g.add(pot)
      const lid = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 5, 0, Math.PI * 2, 0, Math.PI / 2), M.brass)
      lid.position.set(s * 0.07, 0.07, 0.01)
      g.add(lid)
    }
    rod(k, [0, 0.03, -0.03], [0.02, 0.17, 0.02], 0.005, M.bent, g, 6)
  }
}

