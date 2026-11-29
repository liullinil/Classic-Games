// Общие детали объёмных сцен: трубки переменной толщины (гнутые ножки, дужки, шнуры), прутки, мягкие
// брусья (перины, сиденья), ткань складками, мрамор, блики. Ими пользуются все сцены книги.

import * as THREE from 'three'
import type { Kit, V3 } from '../../../../src/stage3d/kit'
import { canvasTex, speckle, stains } from '../../../../src/stage3d/textures'

const D2R = Math.PI / 180

export type P2 = [number, number]

/** Прямоугольник контуром (для проёмов и мягких брусьев). */
export const rect = (x: number, y: number, w: number, h: number): P2[] => [
  [x, y],
  [x + w, y],
  [x + w, y + h],
  [x, y + h],
]

/** Овал контуром. */
export function oval(cx: number, cy: number, rx: number, ry: number, n = 32): P2[] {
  const out: P2[] = []
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2
    out.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry])
  }
  return out
}

/**
 * Трубка переменной толщины по точкам: гнутые ножки, венский стул, дужки, шнуры.
 * r — радиус или функция от доли длины t ∈ [0, 1].
 */
export function taper(
  k: Kit,
  pts: V3[],
  r: number | ((t: number) => number),
  m: THREE.Material,
  o: { parent?: THREE.Object3D; seg?: number; sides?: number; cast?: boolean } = {},
): THREE.Mesh {
  const rad = typeof r === 'number' ? () => r : r
  const curve = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)))
  const seg = o.seg ?? Math.max(12, pts.length * 7)
  const sides = o.sides ?? 9
  const fr = curve.computeFrenetFrames(seg, false)
  const pos: number[] = []
  const nor: number[] = []
  const uv: number[] = []
  const idx: number[] = []
  const p = new THREE.Vector3()
  for (let i = 0; i <= seg; i++) {
    const t = i / seg
    curve.getPointAt(t, p)
    const n = fr.normals[i]
    const b = fr.binormals[i]
    const rr = rad(t)
    for (let j = 0; j <= sides; j++) {
      const a = (j / sides) * Math.PI * 2
      const c = Math.cos(a)
      const s = Math.sin(a)
      const nx = c * n.x + s * b.x
      const ny = c * n.y + s * b.y
      const nz = c * n.z + s * b.z
      pos.push(p.x + nx * rr, p.y + ny * rr, p.z + nz * rr)
      nor.push(nx, ny, nz)
      uv.push(j / sides, t)
    }
  }
  for (let i = 0; i < seg; i++)
    for (let j = 0; j < sides; j++) {
      const a = i * (sides + 1) + j
      const c = a + sides + 1
      idx.push(a, a + 1, c, c, a + 1, c + 1)
    }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3))
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2))
  g.setIndex(idx)
  const mesh = new THREE.Mesh(g, m)
  mesh.castShadow = o.cast ?? true
  mesh.receiveShadow = true
  ;(o.parent ?? k.root).add(mesh)
  return mesh
}

/** Пруток между двумя точками. */
export function rod(k: Kit, a: V3, b: V3, r: number, m: THREE.Material, parent?: THREE.Object3D, seg = 10): THREE.Mesh {
  const va = new THREE.Vector3(...a)
  const dir = new THREE.Vector3(...b).sub(va)
  const len = dir.length()
  const geo = new THREE.CylinderGeometry(r, r, len, seg)
  geo.translate(0, len / 2, 0)
  const mesh = new THREE.Mesh(geo, m)
  mesh.position.copy(va)
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize())
  mesh.castShadow = true
  mesh.receiveShadow = true
  ;(parent ?? k.root).add(mesh)
  return mesh
}

/** Мягкий брус со скруглёнными рёбрами (перина, подушка, сиденье); x, y, z — середина низа. */
export function soft(k: Kit, w: number, h: number, d: number, r: number, m: THREE.Material, x: number, y: number, z: number, parent?: THREE.Object3D): THREE.Mesh {
  const hw = Math.max(0.002, w / 2 - r)
  const hd = Math.max(0.002, d / 2 - r)
  return k.extrude(rect(-hw, -hd, hw * 2, hd * 2), Math.max(0.002, h - 2 * r), m, x, y + h - r, z, { parent, rx: -90, bevel: r })
}

/** Ткань складками: полотнище w×h висит лицом к +Z, верхний край — на высоте y. */
export function drape(
  k: Kit,
  w: number,
  h: number,
  folds: number,
  amp: number,
  m: THREE.Material,
  x: number,
  y: number,
  z: number,
  o: { parent?: THREE.Object3D; ry?: number; gather?: number } = {},
): THREE.Mesh {
  const g = new THREE.PlaneGeometry(w, h, Math.max(6, folds * 6), 8)
  const pos = g.attributes.position
  for (let i = 0; i < pos.count; i++) {
    const px = pos.getX(i)
    const py = pos.getY(i)
    const down = (h / 2 - py) / h
    // складки к низу шире; gather — подхват сбоку (сужение полотнища книзу)
    const a = amp * (0.6 + 0.4 * down)
    pos.setZ(i, Math.sin((px / w + 0.25) * folds * Math.PI * 2) * a)
    if (o.gather) pos.setX(i, px * (1 - o.gather * Math.sin(Math.PI * Math.min(1, down * 1.25))))
  }
  g.computeVertexNormals()
  g.translate(0, -h / 2, 0)
  const mesh = new THREE.Mesh(g, m)
  mesh.position.set(x, y, z)
  if (o.ry) mesh.rotation.y = o.ry * D2R
  mesh.castShadow = false
  mesh.receiveShadow = true
  ;(o.parent ?? k.root).add(mesh)
  return mesh
}

/** Мрамор с прожилками (умывальник; камин и «утюженный мрамор» стен в Старгороде). */
export function marbleTex(key: string, base: string, vein: string, n = 10, blotches = 14): THREE.CanvasTexture {
  return canvasTex(`marble:${key}`, 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = base
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, blotches, 0.12, 0.5)
    for (let i = 0; i < n; i++) {
      let x = rnd() * w
      let y = rnd() * h
      ctx.strokeStyle = vein
      ctx.globalAlpha = 0.16 + rnd() * 0.3
      ctx.lineWidth = 0.6 + rnd() * 1.8
      ctx.beginPath()
      ctx.moveTo(x, y)
      for (let j = 0; j < 14; j++) {
        x += (rnd() - 0.35) * 30
        y += (rnd() - 0.5) * 24
        ctx.lineTo(x, y)
      }
      ctx.stroke()
    }
    ctx.globalAlpha = 1
    speckle(ctx, w, h, rnd, 1200, 0.05)
  })
}

/** Четырёхлучевой блик (пенсне, брильянты). */
export function starTex(): THREE.CanvasTexture {
  return canvasTex('glint-star', 64, 64, (ctx, w, h) => {
    const c = w / 2
    const g = ctx.createRadialGradient(c, c, 0, c, c, c)
    g.addColorStop(0, 'rgba(255,255,255,1)')
    g.addColorStop(0.16, 'rgba(255,250,232,0.55)')
    g.addColorStop(1, 'rgba(255,250,232,0)')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = 'rgba(255,255,255,0.95)'
    ctx.beginPath()
    ctx.moveTo(c, 0)
    ctx.lineTo(c + 2.4, c - 2.4)
    ctx.lineTo(w, c)
    ctx.lineTo(c + 2.4, c + 2.4)
    ctx.lineTo(c, h)
    ctx.lineTo(c - 2.4, c + 2.4)
    ctx.lineTo(0, c)
    ctx.lineTo(c - 2.4, c - 2.4)
    ctx.closePath()
    ctx.fill()
  })
}

/** Блик-спрайт: прибавляет свет, не пишет глубину. */
export function glintSprite(parent: THREE.Object3D, x: number, y: number, z: number, size: number): THREE.Sprite {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: starTex(), transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }))
  s.position.set(x, y, z)
  s.scale.setScalar(size)
  parent.add(s)
  return s
}
