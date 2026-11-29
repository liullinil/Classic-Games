// Дорожный скарб пассажира 1927 года: плетёная корзинка, «преогромные мешки», узлы, фибровые чемоданы,
// ручной фонарь проводника, чайники, «завернутые в газетные кульки цыплята», крутые яйца.
// И два кукольных помощника: усадить точёную куколку (основание-кегля уходит вперёд, как ноги)
// и чуть перекрасить двойника.

import * as THREE from 'three'
import { dollMaterial, type Doll } from '../../../../src/stage3d/doll'
import type { Kit } from '../../../../src/stage3d/kit'
import { canvasTex, speckle, stains } from '../../../../src/stage3d/textures'

const D2R = Math.PI / 180

/** Плетёнка: косое переплетение ивовой лозы. */
export function wickerTex(): THREE.CanvasTexture {
  return canvasTex('lug-wicker', 128, 128, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#9a7442'
    ctx.fillRect(0, 0, w, h)
    for (let y = 0; y < h; y += 8)
      for (let x = 0; x < w; x += 16) {
        const odd = (x / 16 + y / 8) % 2
        const g = ctx.createLinearGradient(x, y, x, y + 7)
        g.addColorStop(0, odd ? '#d0a868' : '#b08a52')
        g.addColorStop(1, odd ? '#9a7442' : '#7e5e34')
        ctx.fillStyle = g
        ctx.fillRect(x + 1, y, 15, 7)
      }
    ctx.fillStyle = 'rgba(40,26,12,0.5)'
    for (let x = 0; x < w; x += 16) ctx.fillRect(x, 0, 2, h)
    speckle(ctx, w, h, rnd, 400, 0.15)
  })
}

/** Мешковина. */
export function burlapTex(): THREE.CanvasTexture {
  return canvasTex('lug-burlap', 128, 128, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#9a8460'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < w; i += 3) {
      ctx.fillStyle = `rgba(60,44,24,${0.12 + rnd() * 0.12})`
      ctx.fillRect(i, 0, 1, h)
      ctx.fillStyle = `rgba(230,210,170,${0.06 + rnd() * 0.08})`
      ctx.fillRect(0, i, w, 1)
    }
    stains(ctx, w, h, rnd, 6, 0.25, 0.3)
  })
}

/** Газетная бумага: колонки мелкого шрифта и заголовок. */
export function newsTex(): THREE.CanvasTexture {
  return canvasTex('lug-news', 128, 128, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#ddd5bf'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = 'rgba(30,26,22,0.85)'
    ctx.fillRect(6, 6, w - 12, 12)
    for (let c = 0; c < 3; c++)
      for (let y = 24; y < h - 4; y += 4) {
        const len = 30 + rnd() * 6
        ctx.fillStyle = `rgba(40,34,28,${0.35 + rnd() * 0.25})`
        ctx.fillRect(6 + c * 40, y, len, 1.6)
      }
    stains(ctx, w, h, rnd, 5, 0.18, 0.2)
  })
}

/**
 * «С плетеной корзинкой»: ручка-дуга, крышка, корзинка висит под кистью руки (рука вниз — корзинка внизу).
 * parent — кисть куклы (doll.armR.c) или любой узел; s — масштаб роста куклы.
 */
export function basket(k: Kit, parent: THREE.Object3D, s = 1, inHand = true): THREE.Group {
  const g = k.group(0, inHand ? -0.07 * s : 0, inHand ? 0.012 * s : 0, { parent })
  const wick = k.texN(wickerTex(), 2, 1, { rough: 1 })
  const rim = k.mat('#7a5a32', { rough: 0.9 })
  const y0 = inHand ? -0.36 * s : 0
  k.box(0.34 * s, 0.2 * s, 0.22 * s, wick, 0, y0, 0, { parent: g })
  k.box(0.36 * s, 0.035 * s, 0.24 * s, rim, 0, y0 + 0.2 * s, 0, { parent: g })
  k.box(0.35 * s, 0.025 * s, 0.23 * s, wick, 0, y0 + 0.235 * s, 0, { parent: g, rz: 2 })
  const arc = new THREE.Mesh(new THREE.TorusGeometry(0.12 * s, 0.011 * s, 5, 16, Math.PI), rim)
  arc.position.set(0, y0 + 0.235 * s, 0)
  arc.castShadow = true
  g.add(arc)
  return g
}

/** Мешок за спиной у сгорбленного пассажира (вешается на корпус куклы). */
export function sack(k: Kit, torso: THREE.Object3D, s = 1, big = 1): THREE.Group {
  const g = k.group(0, 0.3 * s, -0.27 * s * big, { parent: torso })
  const m = k.texN(burlapTex(), 2, 2, { rough: 1 })
  k.ball(0.25 * s * big, m, 0, 0, 0, { parent: g, scale: [1.05, 1.25, 0.82] })
  k.ball(0.17 * s * big, m, 0.05 * s, 0.24 * s * big, 0.02, { parent: g, scale: [1, 0.8, 0.9] })
  k.cyl(0.035 * s, 0.06 * s, 0.1 * s, m, 0.02, 0.33 * s * big, 0.06 * s, { parent: g, rx: 30 })
  const cord = new THREE.Mesh(new THREE.TorusGeometry(0.045 * s, 0.009 * s, 5, 12), k.mat('#4a3a24', { rough: 1 }))
  cord.rotation.x = Math.PI / 2 + 0.5
  cord.position.set(0.02, 0.36 * s * big, 0.07 * s)
  g.add(cord)
  return g
}

/** Узел — платок, завязанный крест-накрест, с поклажей внутри. */
export function bundle(k: Kit, parent: THREE.Object3D, x: number, y: number, z: number, color = '#6a4a3a', r = 0.18): THREE.Group {
  const g = k.group(x, y, z, { parent })
  const m = k.mat(color, { rough: 1 })
  k.ball(r, m, 0, r * 0.75, 0, { parent: g, scale: [1.15, 0.78, 1] })
  k.ball(r * 0.35, m, 0, r * 1.38, 0, { parent: g, scale: [1.4, 0.7, 0.8] })
  for (const a of [-1, 1]) k.box(r * 0.25, r * 0.45, r * 0.12, m, a * r * 0.28, r * 1.38, 0, { parent: g, rz: a * 40 })
  return g
}

/** Фибровый чемодан с ремнями. */
export function suitcase(k: Kit, parent: THREE.Object3D, x: number, y: number, z: number, color = '#5a3e2a', w = 0.62, h = 0.4, d = 0.2): THREE.Group {
  const g = k.group(x, y, z, { parent })
  const m = k.mat(color, { rough: 0.7 })
  const strap = k.mat('#2a1e16', { rough: 0.6 })
  const brass = k.mat('#c9a24a', { rough: 0.3, metal: 0.8 })
  k.box(w, h, d, m, 0, 0, 0, { parent: g })
  for (const s of [-1, 1]) k.box(0.04, h + 0.012, d + 0.012, strap, s * w * 0.28, -0.006, 0, { parent: g })
  k.box(w + 0.01, 0.02, d + 0.01, k.mat('#3a2a1e', { rough: 0.6 }), 0, h * 0.62, 0, { parent: g })
  for (const s of [-1, 1]) k.box(0.04, 0.03, 0.02, brass, s * w * 0.4, h * 0.6, d / 2 + 0.004, { parent: g, cast: false })
  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.012, 5, 12, Math.PI), strap)
  handle.position.set(0, h, 0)
  g.add(handle)
  return g
}

/** Чемодан в руке (вешается на кисть). */
export function suitcaseInHand(k: Kit, hand: THREE.Object3D, s = 1, color = '#5a3e2a'): THREE.Group {
  const g = k.group(0, -0.08 * s, 0.01 * s, { parent: hand })
  suitcase(k, g, 0, -0.42 * s, 0, color, 0.56 * s, 0.38 * s, 0.17 * s)
  g.rotation.y = Math.PI / 2
  return g
}

/** Ручной фонарь проводника: жестяной корпус, стёкла, кольцо. glass — светится вечером. */
export function lantern(k: Kit, parent: THREE.Object3D, s = 1): { g: THREE.Group; glass: THREE.Mesh[] } {
  const g = k.group(0, -0.07 * s, 0.015 * s, { parent })
  const tin = k.mat('#2a2826', { rough: 0.45, metal: 0.5 })
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.035 * s, 0.006 * s, 5, 12), tin)
  ring.position.y = -0.02 * s
  g.add(ring)
  k.cyl(0.03 * s, 0.05 * s, 0.05 * s, tin, 0, -0.1 * s, 0, { parent: g })
  k.box(0.1 * s, 0.13 * s, 0.1 * s, tin, 0, -0.24 * s, 0, { parent: g })
  const lit = k.glow('#ffd88a', 0.95)
  const glass: THREE.Mesh[] = []
  for (const a of [0, 90, 180, 270]) {
    const p = k.plane(0.07 * s, 0.1 * s, lit, Math.sin(a * D2R) * 0.052 * s, -0.175 * s, Math.cos(a * D2R) * 0.052 * s, { parent: g, ry: a })
    glass.push(p)
  }
  return { g, glass }
}

/** Медный или эмалированный чайник. */
export function kettle(k: Kit, parent: THREE.Object3D, x: number, y: number, z: number, color = '#b87a3a', ry = 0): THREE.Group {
  const g = k.group(x, y, z, { parent, ry })
  const m = k.mat(color, { rough: 0.3, metal: color === '#b87a3a' ? 0.7 : 0.1 })
  k.lathe(
    [
      [0.001, 0],
      [0.07, 0],
      [0.09, 0.03],
      [0.092, 0.08],
      [0.075, 0.12],
      [0.04, 0.135],
      [0.001, 0.14],
    ],
    m,
    0,
    0,
    0,
    { parent: g },
  )
  k.ball(0.018, m, 0, 0.145, 0, { parent: g })
  k.tube(
    [
      [0.07, 0.04, 0],
      [0.12, 0.08, 0],
      [0.145, 0.13, 0],
    ],
    0.012,
    m,
    { parent: g, cast: false },
  )
  const h = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.007, 5, 12, Math.PI), k.mat('#2a2420', { rough: 0.6 }))
  h.position.y = 0.13
  h.rotation.y = Math.PI / 2
  g.add(h)
  return g
}

/** «Завернутые в газетные кульки цыплята, лишенные ножек»: кулёк и торчащая жареная тушка. */
export function chickenCone(k: Kit, parent: THREE.Object3D, x: number, y: number, z: number, ry = 0, tilt = 0): THREE.Group {
  const g = k.group(x, y, z, { parent, ry, rz: tilt })
  const paper = k.mat('#ffffff', { map: newsTex(), rough: 1, side: THREE.DoubleSide })
  const cone = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.24, 10, 1, true), paper)
  cone.rotation.z = Math.PI / 2
  cone.position.set(0.02, 0.07, 0)
  cone.castShadow = true
  g.add(cone)
  const roast = k.mat('#8e6238', { rough: 0.5 })
  k.ball(0.075, roast, -0.1, 0.07, 0, { parent: g, scale: [1.1, 0.8, 0.95] })
  // культи — «с корнем вырванные» ножки
  for (const s of [-1, 1]) k.ball(0.022, k.mat('#a8804e', { rough: 0.5 }), -0.16, 0.06, s * 0.035, { parent: g, scale: [1, 0.8, 0.8] })
  return g
}

/** Крутое яйцо (с облупленной скорлупой — или целое). */
export function egg(k: Kit, parent: THREE.Object3D, x: number, y: number, z: number, peeled = false): THREE.Mesh {
  return k.ball(0.022, k.mat(peeled ? '#f4efe0' : '#e6d6b8', { rough: peeled ? 0.4 : 0.8 }), x, y + 0.02, z, { parent, scale: [0.82, 1.1, 0.82], cast: false })
}

/**
 * Усадить точёную куколку: у неё нет ног — основание-кегля при посадке уходит вперёд и вниз,
 * как ноги сидящего. deg = 0 — стоит.
 */
export function seatLegs(d: Doll, deg: number): void {
  for (const c of d.pelvis.children) if (c instanceof THREE.LOD) c.rotation.x = -deg * D2R
}

const tinted = new Map<string, THREE.MeshStandardMaterial>()
/** Двойник той же внешности: вся кукла чуть другого тона (кукла — в одном материале). */
export function tintDoll(d: Doll, color: string): void {
  const base = dollMaterial()
  let m = tinted.get(color)
  if (!m) {
    m = base.clone()
    m.onBeforeCompile = base.onBeforeCompile
    m.customProgramCacheKey = base.customProgramCacheKey
    m.color.set(color)
    tinted.set(color, m)
  }
  const mm = m
  d.root.traverse((o) => {
    if (o instanceof THREE.Mesh && o.material === base) o.material = mm
  })
}

/** Повесить предмет на кисть так, чтобы он висел отвесно, как бы ни была повёрнута рука. */
export function hangPlumb(item: THREE.Object3D): void {
  const p = item.parent
  if (!p) return
  p.updateWorldMatrix(true, false)
  const q = new THREE.Quaternion()
  p.getWorldQuaternion(q)
  item.quaternion.copy(q.invert())
}
