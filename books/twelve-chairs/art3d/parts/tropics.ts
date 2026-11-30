// Субтропики Батума (глава XXXVII «Зеленый Мыс»): «Тропическая флора ластилась к инженеру. Кактусы протягивали к нему
// свои ежовые рукавицы. Драцены гремели листьями. Бананы и саговые пальмы отгоняли мух с лысины инженера. Розы,
// обвивающие веранду, падали к его сандалиям»; «большой пальмой, накрахмаленные листья которой бросали острые и узкие
// тени»; «черно-зеленых бамбуковых зарослей», «ствол араукарии», «тени криптомерий», «мандариновой роще».
//
// Листья — настоящая геометрия, а не картинки с прозрачностью: перо финиковой пальмы — сотня узких листочков на
// гнутом стержне, лист банана — изодранная ветром лопасть, драцена — пучок мечей. Поэтому и тени от них острые и
// узкие, во всякой манере изображения. Неподвижное запекается (k.bake); кроны, которые качает ветер, собраны в
// несколько групп — их покачивает sway() (сила ветра — Wind.amp: штиль, бриз, шторм).

import * as THREE from 'three'
import type { Kit, V3 } from '../../../../src/stage3d/kit'
import { canvasTex, prng, shade, speckle } from '../../../../src/stage3d/textures'
import { barkMat, crown, leafMat, leafTex } from './summer'
import { taper } from './shapes'

const D2R = Math.PI / 180

// ───────────── сборка сетки по треугольникам ─────────────

/** Набор треугольников с нормалями: листья, лепестки, стержни. */
export class Geo {
  pos: number[] = []
  nor: number[] = []
  uv: number[] = []
  /** Четырёхугольник a-b-c-d (против часовой — лицевая сторона). */
  quad(a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3, d: THREE.Vector3, u0 = 0, u1 = 1, v0 = 0, v1 = 1): void {
    this.tri(a, b, c, [u0, v0], [u1, v0], [u1, v1])
    this.tri(a, c, d, [u0, v0], [u1, v1], [u0, v1])
  }
  tri(a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3, ua: [number, number] = [0, 0], ub: [number, number] = [1, 0], uc: [number, number] = [1, 1]): void {
    const n = new THREE.Vector3().subVectors(b, a).cross(new THREE.Vector3().subVectors(c, a)).normalize()
    for (const p of [a, b, c]) {
      this.pos.push(p.x, p.y, p.z)
      this.nor.push(n.x, n.y, n.z)
    }
    this.uv.push(...ua, ...ub, ...uc)
  }
  build(): THREE.BufferGeometry {
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3))
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.nor, 3))
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2))
    return g
  }
  mesh(m: THREE.Material, parent: THREE.Object3D, cast = true): THREE.Mesh {
    const mesh = new THREE.Mesh(this.build(), m)
    mesh.castShadow = cast
    mesh.receiveShadow = true
    parent.add(mesh)
    return mesh
  }
}

const v3 = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z)

/** Материал листвы: двусторонний, матовый (у пальм и драцен — с лёгким глянцем). */
const leafCache = new WeakMap<Kit, Map<string, THREE.MeshStandardMaterial>>()
export function foliage(k: Kit, color: string, rough = 0.8): THREE.MeshStandardMaterial {
  let m = leafCache.get(k)
  if (!m) leafCache.set(k, (m = new Map()))
  const key = color + rough
  let hit = m.get(key)
  if (!hit) {
    hit = k.mat(color, { rough, side: THREE.DoubleSide })
    m.set(key, hit)
  }
  return hit
}

// ───────────── ветер ─────────────

/** Сила ветра на сцене: 0 — штиль, 1 — бриз, 4–5 — шторм «до семи баллов». */
export interface Wind {
  amp: number
}

/** Покачивать группы (крона, пучок листьев): ось — у основания группы; phase — свой для каждой. */
export function sway(k: Kit, wind: Wind, groups: THREE.Object3D[], deg = 2.2, speed = 1): void {
  const base = groups.map((g) => ({ g, x: g.rotation.x, z: g.rotation.z, ph: (g.position.x * 1.7 + g.position.z * 2.3) % 6.28 }))
  k.anim((t) => {
    const a = wind.amp
    if (a <= 0.01) return
    for (const b of base) {
      const s = Math.sin(t * speed * (1.1 + a * 0.18) + b.ph) + 0.4 * Math.sin(t * speed * 2.7 + b.ph * 1.7)
      // шторм не только качает, но и гнёт в одну сторону (ветер — с моря, к −Z)
      b.g.rotation.z = b.z + s * deg * D2R * a * 0.5
      b.g.rotation.x = b.x - (s * 0.5 + (a > 2 ? (a - 2) * 0.9 : 0)) * deg * D2R * 0.5
    }
  })
}

// ───────────── финиковая пальма ─────────────

/** Ствол пальмы: ромбы рубцов от старых листьев. */
export function palmTrunkTex(): THREE.CanvasTexture {
  return canvasTex('tropic-palm-trunk', 128, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#6a5a44'
    ctx.fillRect(0, 0, w, h)
    const rows = 16
    const cols = 4
    for (let r = 0; r < rows; r++)
      for (let c = 0; c <= cols; c++) {
        const x = (c + (r % 2) * 0.5) * (w / cols)
        const y = r * (h / rows)
        ctx.fillStyle = shade('#6a5a44', 0.75 + rnd() * 0.5)
        ctx.beginPath()
        ctx.moveTo(x, y - 2)
        ctx.lineTo(x + w / cols / 2 - 2, y + h / rows / 2)
        ctx.lineTo(x, y + h / rows + 2)
        ctx.lineTo(x - w / cols / 2 + 2, y + h / rows / 2)
        ctx.closePath()
        ctx.fill()
        ctx.strokeStyle = 'rgba(30,22,14,0.5)'
        ctx.lineWidth = 2
        ctx.stroke()
      }
    speckle(ctx, w, h, rnd, 900, 0.12)
  })
}

/**
 * Перо пальмы (или саговника) в осях пера: стержень из (0,0,0) идёт вдоль +X дугой вниз; листочки — узкие ланцеты
 * по обе стороны, приподнятые «ёлочкой». len — длина пера, n — листочков на сторону.
 */
export function frond(geo: Geo, len: number, n: number, o: { droop?: number; leaf?: number; width?: number; vee?: number; seed?: number; ragged?: number } = {}): void {
  const rnd = prng(o.seed ?? 7)
  const droop = o.droop ?? 0.55
  const L = o.leaf ?? len * 0.22
  const W = o.width ?? 0.035
  const vee = (o.vee ?? 32) * D2R
  const spine = (t: number) => v3(t * len, Math.sin(t * Math.PI * 0.55) * len * 0.12 - t * t * len * droop, 0)
  const tang = (t: number) => spine(Math.min(1, t + 0.01)).sub(spine(Math.max(0, t - 0.01))).normalize()
  // стержень — тонкий клин (два треугольника на сегмент сверху)
  for (let i = 0; i < 10; i++) {
    const a = spine(i / 10)
    const b = spine((i + 1) / 10)
    const ra = 0.03 * (1 - i / 10) + 0.006
    const rb = 0.03 * (1 - (i + 1) / 10) + 0.006
    geo.quad(v3(a.x, a.y, -ra), v3(b.x, b.y, -rb), v3(b.x, b.y, rb), v3(a.x, a.y, ra))
  }
  for (let i = 0; i < n; i++) {
    const t = 0.12 + (i / n) * 0.86
    if (o.ragged && rnd() < o.ragged) continue
    const p = spine(t)
    const tg = tang(t)
    const ll = L * Math.sin(Math.PI * (0.25 + t * 0.7)) * (0.85 + rnd() * 0.3)
    for (const s of [-1, 1]) {
      // направление листочка: вперёд по стержню и в сторону, приподнят «ёлочкой»
      const side = v3(0, Math.sin(vee), s * Math.cos(vee))
      const dir = side.clone().multiplyScalar(0.82).add(tg.clone().multiplyScalar(0.55)).normalize()
      const tip = p.clone().add(dir.clone().multiplyScalar(ll))
      // листочек свисает к концу
      tip.y -= ll * (0.18 + rnd() * 0.12)
      const wv = tg.clone().multiplyScalar(W * (0.8 + rnd() * 0.4))
      const mid = p.clone().lerp(tip, 0.45)
      geo.quad(p.clone().sub(wv.clone().multiplyScalar(0.3)), mid.clone().sub(wv), tip, mid.clone().add(wv))
    }
  }
}

export interface Palm {
  g: THREE.Group
  /** Группы перьев — их качает ветер. */
  fronds: THREE.Group[]
  /** Вершина ствола (откуда растут перья), в мировых координатах. */
  top: V3
}

/**
 * Финиковая пальма (Phoenix): толстый ствол в ромбах рубцов, «накрахмаленные» жёсткие перья шапкой.
 * lean — наклон ствола (градусы к +X), dir — куда клонится (градусы вокруг Y).
 */
export function phoenix(k: Kit, x: number, z: number, h: number, o: { parent?: THREE.Object3D; lean?: number; dir?: number; n?: number; seed?: number; leaf?: string; y?: number } = {}): Palm {
  const g = k.group(x, o.y ?? 0, z, { parent: o.parent })
  const trunk = k.texN(palmTrunkTex(), 2, Math.max(2, h / 1.6), { rough: 0.95 })
  const lean = (o.lean ?? 6) * D2R
  const dir = (o.dir ?? 0) * D2R
  const topLocal = v3(Math.cos(dir) * Math.sin(lean) * h, h, -Math.sin(dir) * Math.sin(lean) * h)
  const pts: V3[] = []
  for (let i = 0; i <= 6; i++) {
    const t = i / 6
    pts.push([topLocal.x * t * t, h * t, topLocal.z * t * t])
  }
  taper(k, pts, (t) => (0.36 - t * 0.12) * (h / 7) + 0.08, trunk, { parent: g, sides: 12, seg: 18 })
  // «ананас» у вершины — старые основания листьев
  k.ball(0.5 * (h / 7) + 0.12, k.mat('#6e5a3c', { rough: 1 }), topLocal.x, h - 0.15, topLocal.z, { parent: g, scale: [1, 0.9, 1], seg: 10 })
  const leaf = foliage(k, o.leaf ?? '#6e8a3e', 0.6)
  const fronds: THREE.Group[] = []
  const n = o.n ?? 26
  const groups = 6
  const rnd = prng((o.seed ?? 3) * 977)
  const len = h * 0.62
  for (let gi = 0; gi < groups; gi++) {
    const fg = k.group(topLocal.x, h, topLocal.z, { parent: g })
    const geo = new Geo()
    for (let i = gi; i < n; i += groups) {
      const az = (i / n) * Math.PI * 2 + rnd() * 0.2
      // нижние перья — к земле, верхние — торчком
      const tier = (i % 3) / 2
      const up = (-18 + tier * 52 + rnd() * 10) * D2R
      const sub = new Geo()
      frond(sub, len * (0.82 + rnd() * 0.25), 30, { droop: 0.3 + (1 - tier) * 0.25, seed: i + 1, leaf: len * 0.2, width: 0.032 })
      const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, az, up, 'YZX'))
      for (let j = 0; j < sub.pos.length; j += 3) {
        const p = v3(sub.pos[j], sub.pos[j + 1], sub.pos[j + 2]).applyQuaternion(q)
        const nn = v3(sub.nor[j], sub.nor[j + 1], sub.nor[j + 2]).applyQuaternion(q)
        geo.pos.push(p.x, p.y, p.z)
        geo.nor.push(nn.x, nn.y, nn.z)
      }
      geo.uv.push(...sub.uv)
    }
    geo.mesh(leaf, fg)
    fronds.push(fg)
  }
  g.updateMatrixWorld(true)
  const top = v3(topLocal.x, h, topLocal.z).applyMatrix4(g.matrixWorld)
  return { g, fronds, top: [top.x, top.y, top.z] }
}

// ───────────── саговник ─────────────

/** Саговая пальма (Cycas): короткий толстый ствол, розетка тёмных жёстких перьев. y — низ (на кадке). */
export function cycas(k: Kit, x: number, y: number, z: number, s = 1, o: { parent?: THREE.Object3D; seed?: number } = {}): THREE.Group {
  const g = k.group(x, y, z, { parent: o.parent })
  k.cyl(0.13 * s, 0.17 * s, 0.45 * s, k.mat('#5a4a36', { rough: 1 }), 0, 0, 0, { parent: g, seg: 10 })
  const geo = new Geo()
  const rnd = prng((o.seed ?? 5) * 131)
  for (let i = 0; i < 16; i++) {
    const az = (i / 16) * Math.PI * 2 + rnd() * 0.3
    const up = (8 + (i % 2) * 24 + rnd() * 8) * D2R
    const sub = new Geo()
    frond(sub, 0.95 * s * (0.85 + rnd() * 0.25), 22, { droop: 0.35, leaf: 0.17 * s, width: 0.012 * s, vee: 18, seed: i + 3 })
    const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, az, up, 'YZX'))
    for (let j = 0; j < sub.pos.length; j += 3) {
      const p = v3(sub.pos[j], sub.pos[j + 1] + 0.42 * s, sub.pos[j + 2])
      const pp = p.clone().sub(v3(0, 0.42 * s, 0)).applyQuaternion(q).add(v3(0, 0.42 * s, 0))
      const nn = v3(sub.nor[j], sub.nor[j + 1], sub.nor[j + 2]).applyQuaternion(q)
      geo.pos.push(pp.x, pp.y, pp.z)
      geo.nor.push(nn.x, nn.y, nn.z)
    }
    geo.uv.push(...sub.uv)
  }
  geo.mesh(foliage(k, '#3e5a2a', 0.5), g)
  return g
}

// ───────────── драцена ─────────────

/** Пучок «мечей» драцены (кордилины) на конце ствола: верхние торчат, нижние свисают, сухие — бурые. */
function swordTuft(geo: Geo, dead: Geo, r: number, rnd: () => number): void {
  for (let i = 0; i < 46; i++) {
    const az = i * 2.39996
    const up = (75 - (i / 46) * 150 + rnd() * 14) * D2R
    const len = r * (0.75 + rnd() * 0.4)
    const dirOut = v3(Math.cos(az) * Math.cos(up), Math.sin(up), Math.sin(az) * Math.cos(up))
    const side = v3(-Math.sin(az), 0, Math.cos(az))
    const w = 0.028 + rnd() * 0.012
    const target = i > 38 ? dead : geo
    // три отрезка: лист изгибается под своей тяжестью
    let p = v3(0, 0, 0)
    let d = dirOut.clone()
    for (let s = 0; s < 3; s++) {
      const q = p.clone().add(d.clone().multiplyScalar(len / 3))
      const wa = w * (1 - s / 3)
      const wb = w * (1 - (s + 1) / 3) + 0.002
      target.quad(p.clone().add(side.clone().multiplyScalar(-wa)), q.clone().add(side.clone().multiplyScalar(-wb)), q.clone().add(side.clone().multiplyScalar(wb)), p.clone().add(side.clone().multiplyScalar(wa)))
      p = q
      d.y -= 0.22 + (i > 30 ? 0.25 : 0)
      d.normalize()
    }
  }
}

export interface Cordyline {
  g: THREE.Group
  tufts: THREE.Group[]
}

/** Драцена: один-три тонких ствола, на каждом — пучок листьев-мечей. */
export function dracaena(k: Kit, x: number, z: number, h: number, o: { parent?: THREE.Object3D; y?: number; stems?: number; seed?: number } = {}): Cordyline {
  const g = k.group(x, o.y ?? 0, z, { parent: o.parent })
  const rnd = prng((o.seed ?? 2) * 4127)
  const bark = barkMat(k, '#5e4e3c')
  const leaf = foliage(k, '#5f7a3a', 0.55)
  const deadM = foliage(k, '#8a7a50', 0.9)
  const tufts: THREE.Group[] = []
  const stems = o.stems ?? 1
  for (let i = 0; i < stems; i++) {
    const a = i * 2.4 + rnd()
    const hh = h * (stems > 1 ? 0.75 + rnd() * 0.3 : 1)
    const top: V3 = [Math.cos(a) * (stems > 1 ? 0.35 : 0.08), hh, Math.sin(a) * (stems > 1 ? 0.3 : 0.06)]
    taper(k, [[0, 0, 0], [top[0] * 0.4, hh * 0.5, top[2] * 0.4], top], (t) => 0.07 - t * 0.03, bark, { parent: g, sides: 7, seg: 10 })
    const tg = k.group(top[0], top[1], top[2], { parent: g })
    const geo = new Geo()
    const dead = new Geo()
    swordTuft(geo, dead, 0.75 + h * 0.04, rnd)
    geo.mesh(leaf, tg)
    dead.mesh(deadM, tg)
    tufts.push(tg)
  }
  return { g, tufts }
}

// ───────────── банан ─────────────

/** Лист банана: широкая лопасть на черешке, изодранная ветром поперёк (лоскуты). В осях листа — вдоль +X. */
function bananaLeaf(geo: Geo, len: number, wid: number, droop: number, rnd: () => number): void {
  const seg = 12
  const mid = (t: number) => v3(t * len, Math.sin(t * Math.PI * 0.6) * len * 0.18 - t * t * len * droop, 0)
  for (let i = 0; i < seg; i++) {
    const t0 = i / seg
    const t1 = (i + 1) / seg
    const a = mid(t0)
    const b = mid(t1)
    const w0 = wid * Math.sin(Math.PI * Math.min(1, 0.08 + t0 * 0.95)) * 0.5
    const w1 = wid * Math.sin(Math.PI * Math.min(1, 0.08 + t1 * 0.95)) * 0.5
    for (const s of [-1, 1]) {
      // рвань: лоскут может отстать — уже и ниже
      const torn = rnd() < 0.35
      const k1 = torn ? 0.55 + rnd() * 0.3 : 1
      const sag = torn ? 0.12 : 0.05
      geo.quad(
        v3(a.x, a.y, 0),
        v3(b.x, b.y, 0),
        v3(b.x - 0.02, b.y - w1 * sag - w1 * 0.15, s * w1 * k1),
        v3(a.x + 0.02, a.y - w0 * sag - w0 * 0.15, s * w0 * k1),
      )
    }
  }
}

export interface Banana {
  g: THREE.Group
  leaves: THREE.Group[]
}

/** Куст банана: два-три ложных ствола, на каждом — веер больших листьев (их качает ветер). */
export function banana(k: Kit, x: number, z: number, h: number, o: { parent?: THREE.Object3D; seed?: number; stems?: number } = {}): Banana {
  const g = k.group(x, 0, z, { parent: o.parent })
  const rnd = prng((o.seed ?? 4) * 811)
  const stemM = k.mat('#6e7a46', { rough: 0.8 })
  const leaf = foliage(k, '#7a9a48', 0.55)
  const leaves: THREE.Group[] = []
  const stems = o.stems ?? 3
  for (let s = 0; s < stems; s++) {
    const a = s * 2.2 + rnd()
    const sx = Math.cos(a) * 0.4 * (s ? 1 : 0)
    const sz = Math.sin(a) * 0.4 * (s ? 1 : 0)
    const hh = h * (s ? 0.7 + rnd() * 0.25 : 1)
    k.cyl(0.08, 0.13, hh, stemM, sx, 0, sz, { parent: g, seg: 10 })
    for (let i = 0; i < 6; i++) {
      const lg = k.group(sx, hh - 0.05, sz, { parent: g, ry: (i * 63 + s * 40 + rnd() * 20) })
      lg.rotation.z = (28 + (i % 3) * 14 - rnd() * 10) * D2R
      const geo = new Geo()
      bananaLeaf(geo, h * (0.55 + rnd() * 0.15), 0.42 + rnd() * 0.12, 0.42 + (i % 2) * 0.12, rnd)
      geo.mesh(leaf, lg)
      leaves.push(lg)
    }
  }
  return { g, leaves }
}

// ───────────── кактус-опунция ─────────────

/** Пятна ареол с колючками на лепёшке опунции — «ежовые рукавицы». */
function padTex(): THREE.CanvasTexture {
  return canvasTex('tropic-opuntia', 128, 128, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#7a8f52'
    ctx.fillRect(0, 0, w, h)
    for (let y = 8; y < h; y += 16)
      for (let x = (y / 16) % 2 ? 8 : 16; x < w; x += 16) {
        ctx.fillStyle = '#e8e2c8'
        ctx.beginPath()
        ctx.arc(x, y, 2.2, 0, Math.PI * 2)
        ctx.fill()
        ctx.strokeStyle = 'rgba(240,236,214,0.9)'
        ctx.lineWidth = 1
        for (let s = 0; s < 4; s++) {
          const a = rnd() * 6.28
          ctx.beginPath()
          ctx.moveTo(x, y)
          ctx.lineTo(x + Math.cos(a) * 6, y + Math.sin(a) * 6)
          ctx.stroke()
        }
      }
    speckle(ctx, w, h, rnd, 400, 0.08)
  })
}

/** Опунция: лепёшки-«рукавицы» растут одна из другой веером. y — низ (земля или кадка). */
export function opuntia(k: Kit, x: number, y: number, z: number, s = 1, o: { parent?: THREE.Object3D; seed?: number; reach?: V3 } = {}): THREE.Group {
  const g = k.group(x, y, z, { parent: o.parent })
  const m = k.tex(padTex(), [0.18 * s, 0.18 * s], { rough: 0.7 })
  const rnd = prng((o.seed ?? 9) * 313)
  const grow = (px: number, py: number, pz: number, ang: number, yaw: number, size: number, depth: number) => {
    const pad = k.ball(0.17 * size * s, m, px, py, pz, { parent: g, scale: [1, 1.3, 0.28], seg: 12 })
    pad.rotation.set(0, yaw, ang)
    if (depth <= 0) return
    const kids = 1 + Math.floor(rnd() * 2.2)
    for (let i = 0; i < kids; i++) {
      const a = ang + (rnd() - 0.5) * 1.3
      const up = v3(0, 0.2 * size * s, 0).applyEuler(new THREE.Euler(0, yaw, a))
      grow(px + up.x, py + up.y, pz + up.z, a, yaw + (rnd() - 0.5) * 1.2, size * 0.88, depth - 1)
    }
  }
  for (let i = 0; i < 3; i++) grow((i - 1) * 0.14 * s, 0.2 * s, (rnd() - 0.5) * 0.1 * s, (i - 1) * 0.35, i * 0.9, 1, 3)
  // «протягивали к нему»: отдельная ветка лепёшек в сторону reach
  if (o.reach) {
    const [rx, ry, rz] = o.reach
    const d = Math.hypot(rx, rz)
    const yaw = Math.atan2(-rz, rx)
    for (let i = 0; i < 4; i++) {
      const t = (i + 1) / 4
      const pad = k.ball(0.15 * s, m, rx * t * 0.9, 0.35 * s + ry * t * 0.6 + Math.sin(t * Math.PI) * 0.15, rz * t * 0.9, { parent: g, scale: [1.3, 1, 0.28], seg: 12 })
      pad.rotation.set(0, yaw, (rnd() - 0.5) * 0.5)
      void d
    }
  }
  k.bake(g)
  return g
}

// ───────────── бамбук ─────────────

/** Стебель бамбука: узлы-колена тёмными кольцами. */
function culmTex(): THREE.CanvasTexture {
  return canvasTex('tropic-culm', 64, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#2f3f24'
    ctx.fillRect(0, 0, w, h)
    for (let x = 0; x < w; x += 2) {
      ctx.fillStyle = `rgba(${rnd() < 0.5 ? '0,0,0' : '120,140,90'},${0.05 + rnd() * 0.08})`
      ctx.fillRect(x, 0, 1, h)
    }
    for (let y = 0; y < h; y += 64) {
      ctx.fillStyle = '#1c2616'
      ctx.fillRect(0, y, w, 5)
      ctx.fillStyle = 'rgba(160,170,120,0.35)'
      ctx.fillRect(0, y + 5, w, 2)
    }
  })
}

export interface Bamboo {
  g: THREE.Group
  /** Метёлки листвы по группам — их качает ветер. */
  tops: THREE.Group[]
}

/** «Черно-зеленые бамбуковые заросли»: n стеблей в овале (x0..x1, z0..z1), высота до h. */
export function bambooGrove(k: Kit, x0: number, x1: number, z0: number, z1: number, n: number, h: number, o: { parent?: THREE.Object3D; seed?: number } = {}): Bamboo {
  const g = k.group(0, 0, 0, { parent: o.parent })
  const rnd = prng((o.seed ?? 6) * 2111)
  const culm = k.texN(culmTex(), 1, h / 2.2, { rough: 0.5 })
  const leaf = foliage(k, '#4f6a34', 0.7)
  const stems = k.group(0, 0, 0, { parent: g })
  const groups = 5
  const tops: THREE.Group[] = []
  const geos: Geo[] = []
  for (let i = 0; i < groups; i++) {
    const tg = k.group((x0 + x1) / 2 + (i - 2) * (x1 - x0) * 0.18, 0, (z0 + z1) / 2, { parent: g })
    tops.push(tg)
    geos.push(new Geo())
  }
  const cx = (x0 + x1) / 2
  const cz = (z0 + z1) / 2
  for (let i = 0; i < n; i++) {
    let x = 0
    let z = 0
    do {
      x = rnd() * 2 - 1
      z = rnd() * 2 - 1
    } while (x * x + z * z > 1)
    const px = cx + (x * (x1 - x0)) / 2
    const pz = cz + (z * (z1 - z0)) / 2
    const hh = h * (0.55 + rnd() * 0.45) * (1 - (x * x + z * z) * 0.3)
    const lean = v3((rnd() - 0.5) * 0.12 + x * 0.1, 1, (rnd() - 0.5) * 0.12 + z * 0.08).normalize()
    const top = v3(px, 0, pz).add(lean.clone().multiplyScalar(hh))
    // стебель гнётся к макушке
    const bend = v3(x * 0.6 + (rnd() - 0.5) * 0.5, 0, z * 0.6 + (rnd() - 0.5) * 0.5).multiplyScalar(hh * 0.08)
    taper(
      k,
      [
        [px, 0, pz],
        [px + (top.x - px) * 0.5, hh * 0.5, pz + (top.z - pz) * 0.5],
        [top.x + bend.x, top.y - hh * 0.02, top.z + bend.z],
      ],
      (t) => 0.032 - t * 0.022,
      culm,
      { parent: stems, sides: 5, seg: 6 },
    )
    // листья — узкие ланцеты веерками на веточках по верхней половине, к макушке — гуще
    const gi = Math.min(groups - 1, Math.max(0, Math.floor(((px - x0) / (x1 - x0)) * groups)))
    const tgp = tops[gi].position
    const geo = geos[gi]
    for (let j = 0; j < 12; j++) {
      const t = 0.42 + Math.sqrt(j / 12) * 0.58
      const node = v3(px, 0, pz).add(lean.clone().multiplyScalar(hh * t)).add(bend.clone().multiplyScalar(t * t)).sub(tgp)
      const az0 = rnd() * 6.28
      // веточка — веер из 3–4 листьев
      for (let f = 0; f < 4; f++) {
        const az = az0 + (f - 1.5) * 0.35
        const dir = v3(Math.cos(az), -0.25 - rnd() * 0.5, Math.sin(az)).normalize()
        const len = 0.2 + rnd() * 0.14
        const side = v3(-Math.sin(az), 0, Math.cos(az)).multiplyScalar(0.018)
        const p = node.clone().add(v3(Math.cos(az0), 0, Math.sin(az0)).multiplyScalar(0.08))
        const tip = p.clone().add(dir.clone().multiplyScalar(len))
        const mid = p.clone().lerp(tip, 0.4)
        geo.quad(p, mid.clone().sub(side), tip, mid.clone().add(side))
      }
    }
  }
  geos.forEach((geo, i) => geo.mesh(leaf, tops[i]))
  k.bake(stems)
  return { g, tops }
}

// ───────────── араукария, криптомерия, мандарин ─────────────

/** Араукария: прямой стройный ствол, ярусы горизонтальных ветвей-«лап», к вершине — короче. */
export function araucaria(k: Kit, x: number, z: number, h: number, o: { parent?: THREE.Object3D; seed?: number } = {}): THREE.Group {
  const g = k.group(x, 0, z, { parent: o.parent })
  const rnd = prng((o.seed ?? 8) * 1777)
  const bark = barkMat(k, '#5a4a3c')
  k.cyl(0.05, 0.26, h, bark, 0, 0, 0, { parent: g, seg: 10 })
  const leaf = foliage(k, '#3e5634', 0.9)
  const geo = new Geo()
  const twig = k.mat('#4a3e30', { rough: 1 })
  for (let y = h * 0.28; y < h - 0.3; y += 0.85) {
    const t = (y - h * 0.28) / (h * 0.72)
    const len = (1 - t) * h * 0.24 + 0.4
    const arms = 5 + (rnd() < 0.5 ? 1 : 0)
    const off = rnd() * 6.28
    for (let i = 0; i < arms; i++) {
      const az = off + (i / arms) * Math.PI * 2
      const dir = v3(Math.cos(az), 0.08, Math.sin(az))
      const tip = v3(0, y, 0).add(dir.clone().multiplyScalar(len))
      tip.y += len * 0.06
      const tipH = len > 1 ? 0.6 : 0.3
      void tipH
      const arm = k.cyl(0.012, 0.035, len, twig, 0, y, 0, { parent: g, seg: 5 })
      arm.rotation.set(0, -az, -Math.PI / 2 + 0.08)
      // хвоя — «ёршики» вдоль лапы: плоские щётки свисают вниз
      for (let j = 1; j <= 5; j++) {
        const p = v3(0, y, 0).add(dir.clone().multiplyScalar((len * j) / 5.2))
        const side = v3(-Math.sin(az), 0, Math.cos(az)).multiplyScalar(len * 0.14 * (1.1 - j / 6))
        const down = v3(0, -0.16 - j * 0.02, 0)
        geo.quad(p.clone().sub(side), p.clone().add(side), p.clone().add(side).add(down), p.clone().sub(side).add(down))
        geo.quad(p.clone().sub(side).add(v3(0, 0.03, 0)), p.clone().add(side).add(v3(0, 0.03, 0)), p.clone().add(side.clone().multiplyScalar(0.6)).add(v3(0, 0.12, 0)), p.clone().sub(side.clone().multiplyScalar(0.6)).add(v3(0, 0.12, 0)))
      }
    }
  }
  // макушка
  k.cyl(0.0, 0.12, 0.9, leaf, 0, h - 0.4, 0, { parent: g, seg: 6 })
  geo.mesh(leaf, g)
  k.bake(g)
  return g
}

// ───────────── комья листвы копиями (рощи и пояса леса) ─────────────

/** Ком листвы — та же лепка, что у крон summer.ts: икосаэдр с неровной поверхностью (detail 1 — для дальних поясов). */
function lumpGeo(rnd: () => number, detail: number): THREE.BufferGeometry {
  const g = new THREE.IcosahedronGeometry(1, detail)
  const pos = g.attributes.position as THREE.BufferAttribute
  const v = new THREE.Vector3()
  // одинаковые вершины — одинаковый сдвиг (иначе шов рвётся): ключ по координатам
  const jit = new Map<number, number>()
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i)
    const key = Math.round(v.x * 997) * 1e6 + Math.round(v.y * 997) * 1e3 + Math.round(v.z * 997)
    let j = jit.get(key)
    if (j === undefined) {
      j = 0.82 + rnd() * 0.32
      jit.set(key, j)
    }
    v.multiplyScalar(j)
    pos.setXYZ(i, v.x, v.y, v.z)
  }
  g.computeVertexNormals()
  return g
}

/** Заготовки комьев: восемь ближних (как в summer.ts — то же зерно) и четыре грубых дальних; лепятся однажды. */
const LUMPS: { near: THREE.BufferGeometry[]; far: THREE.BufferGeometry[] } = { near: [], far: [] }
function lumpVariant(i: number, far: boolean): THREE.BufferGeometry {
  const list = far ? LUMPS.far : LUMPS.near
  if (!list.length) {
    const rnd = prng(far ? 515151 : 424242)
    for (let n = 0; n < (far ? 4 : 8); n++) list.push(lumpGeo(rnd, far ? 1 : 2))
  }
  return list[i % list.length]
}

/**
 * Комья листвы копиями: на каждую заготовку кома и материал — одна InstancedMesh. Роща в сотню крон строится
 * за миллисекунды (не нужно сливать сотни тысяч вершин, как k.bake) и рисуется десятком вызовов.
 * Координаты — в системе родителя, которому потом отдаются копии (done). far — грубые комья для дальнего леса.
 */
export class Lumps {
  private sets = new Map<THREE.Material, THREE.Matrix4[][]>()
  private q = new THREE.Quaternion()
  private e = new THREE.Euler()
  constructor(readonly far = false) {}

  /** Один ком: центр (x, y, z), полуоси (sx, sy, sz), поворот ry вокруг вертикали (рад), заготовка v. */
  lump(m: THREE.Material, v: number, x: number, y: number, z: number, sx: number, sy: number, sz: number, ry = 0): void {
    let s = this.sets.get(m)
    if (!s) this.sets.set(m, (s = []))
    const i = v % (this.far ? 4 : 8)
    ;(s[i] ??= []).push(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), this.q.setFromEuler(this.e.set(0, ry, 0)), new THREE.Vector3(sx, sy, sz)))
  }

  /** Крона вокруг (x, y, z) радиусом r — та же раскладка комьев по зерну, что у crown() из summer.ts. */
  crown(m: THREE.Material, x: number, y: number, z: number, r: number, o: { seed?: number; n?: number; flat?: number; stretch?: V3 } = {}): void {
    const rnd = prng((o.seed ?? 1) * 7919 + 13)
    const n = o.n ?? 7
    const st = o.stretch ?? [1, 1, 1]
    for (let i = 0; i < n; i++) {
      const a = i * 2.39996 + rnd() * 0.6
      const t = i / Math.max(1, n - 1)
      const rr = r * (0.42 + rnd() * 0.3) * (i === 0 ? 1.25 : 1)
      const d = i === 0 ? 0 : r * (0.45 + rnd() * 0.35)
      const v = Math.floor(rnd() * 8)
      const ry = rnd() * 6.28
      this.lump(m, v, x + Math.cos(a) * d * st[0], y + (t - 0.45) * r * 0.9 * st[1], z + Math.sin(a) * d * st[2], rr, rr * (o.flat ?? 0.78), rr, ry)
    }
  }

  /** Поставить накопленные комья в parent (не в группу, которую потом запекают: k.bake слил бы копии в одну). */
  done(parent: THREE.Object3D, o: { cast?: boolean } = {}): THREE.InstancedMesh[] {
    const out: THREE.InstancedMesh[] = []
    for (const [m, lists] of this.sets)
      lists.forEach((mats, v) => {
        if (!mats?.length) return
        const im = new THREE.InstancedMesh(lumpVariant(v, this.far), m, mats.length)
        mats.forEach((mx, i) => im.setMatrixAt(i, mx))
        im.instanceMatrix.needsUpdate = true
        im.castShadow = o.cast ?? true
        im.receiveShadow = true
        im.computeBoundingSphere()
        parent.add(im)
        out.push(im)
      })
    this.sets.clear()
    return out
  }
}

/**
 * Криптомерия: высокий тёмный конус хвои на рыжем ствольце.
 * lumps — крона копиями комьев (для рощ и поясов леса; координаты — в системе родителя дерева), noBake — не сливать ствол.
 */
export function cryptomeria(k: Kit, x: number, z: number, h: number, o: { parent?: THREE.Object3D; seed?: number; lumps?: Lumps; noBake?: boolean } = {}): THREE.Group {
  const g = k.group(x, 0, z, { parent: o.parent })
  k.cyl(0.08, 0.2, h * 0.3, barkMat(k, '#7a5a40'), 0, 0, 0, { parent: g, seg: 8 })
  const leaf = leafMat(k, '#3a4e30')
  const co = { seed: o.seed ?? 4, n: 10, flat: 1.4, stretch: [0.62, 2.6, 0.62] as V3 }
  if (o.lumps) o.lumps.crown(leaf, x, h * 0.58, z, h * 0.17, co)
  else crown(k, leaf, 0, h * 0.58, 0, h * 0.17, { parent: g, ...co })
  if (!o.noBake) k.bake(g)
  return g
}

/** Глянцевая листва мандарина (одна на сцену — копии крон делят материал). */
const glossy = new WeakMap<Kit, THREE.Material>()
function mandarinLeaf(k: Kit): THREE.Material {
  let m = glossy.get(k)
  if (!m) glossy.set(k, (m = k.texN(leafTex('mandarin', '#587a3c'), 2, 1.5, { rough: 0.6 })))
  return m
}

/** Мандариновое деревце: низкая круглая крона тёмной глянцевой листвы (летом плоды ещё зелёные — их не видно). */
export function mandarin(k: Kit, x: number, z: number, h: number, o: { parent?: THREE.Object3D; seed?: number; noBake?: boolean; lumps?: Lumps } = {}): THREE.Group {
  const g = k.group(x, 0, z, { parent: o.parent })
  k.cyl(0.04, 0.07, h * 0.35, barkMat(k, '#4e4236'), 0, 0, 0, { parent: g, seg: 6 })
  const leaf = mandarinLeaf(k)
  const co = { seed: o.seed ?? 3, n: 6, flat: 0.8 }
  if (o.lumps) o.lumps.crown(leaf, x, h * 0.62, z, h * 0.36, co)
  else crown(k, leaf, 0, h * 0.62, 0, h * 0.36, { parent: g, ...co })
  if (!o.noBake) k.bake(g)
  return g
}

/** Дальнее круглое дерево (пояс леса на склоне): прямой ствол и крона копиями комьев. */
export function farTree(k: Kit, x: number, z: number, h: number, lumps: Lumps, o: { parent?: THREE.Object3D; seed?: number; leaf?: string; bark?: string } = {}): void {
  k.cyl(h * 0.018, h * 0.033, h * 0.56, barkMat(k, o.bark ?? '#4a4036'), x, 0, z, { parent: o.parent, seg: 6, cast: false })
  lumps.crown(leafMat(k, o.leaf ?? '#7c9852'), x, h * 0.68, z, h * 0.3, { seed: o.seed ?? 7, n: 9, flat: 0.8 })
}

// ───────────── розы ─────────────

/** Плеть розы: ломаная pts, зерно, цветков на метр, толщина листвы. */
export interface Vine {
  pts: V3[]
  seed?: number
  density?: number
  r?: number
}

/** Шары листвы и цветка единичного радиуса — общие на все плети (копии лишь масштабируются). */
const ROSE_GEO: { leaf?: THREE.BufferGeometry; bloom?: THREE.BufferGeometry } = {}

/**
 * Плетистые розы вдоль ломаных («Розы, обвивающие веранду»): листва комочками и красные цветки.
 * Сотни комочков — копиями шара (InstancedMesh на материал: строятся мгновенно, рисуются четырьмя вызовами),
 * стебли — одной сеткой.
 */
export function roses(k: Kit, vines: Vine[], parent?: THREE.Object3D): THREE.Group {
  const g = k.group(0, 0, 0, { parent })
  // листва двух оттенков, цветки красные и розовые
  const mats = [k.mat('#4a6030', { rough: 0.85 }), k.mat('#5a7038', { rough: 0.85 }), k.mat('#c8321f', { rough: 0.55 }), k.mat('#d8503c', { rough: 0.55 })]
  const stem = k.mat('#4a3a28', { rough: 0.9 })
  const stems = k.group(0, 0, 0, { parent: g })
  const put: THREE.Matrix4[][] = [[], [], [], []]
  const q = new THREE.Quaternion()
  const at = (i: number, r: number, x: number, y: number, z: number, sy: number) => put[i].push(new THREE.Matrix4().compose(v3(x, y, z), q, v3(r, r * sy, r)))
  const p = new THREE.Vector3()
  for (const vine of vines) {
    const rnd = prng((vine.seed ?? 12) * 733)
    const R = vine.r ?? 0.11
    taper(k, vine.pts, 0.012, stem, { parent: stems, sides: 5, seg: vine.pts.length * 6, cast: false })
    const curve = new THREE.CatmullRomCurve3(vine.pts.map((pt) => v3(...pt)))
    const len = curve.getLength()
    const nLeaf = Math.round(len * 16)
    for (let i = 0; i < nLeaf; i++) {
      curve.getPointAt(Math.min(1, (i + rnd()) / nLeaf), p)
      // листва клочьями: то гуще, то реже, побеги свешиваются
      const hang = rnd() < 0.25 ? -R * (1 + rnd() * 2.5) : 0
      const r = R * (0.45 + rnd() * 0.55)
      const m = rnd() < 0.5 ? 0 : 1
      const x = p.x + (rnd() - 0.5) * R * 2.4
      const y = p.y + (rnd() - 0.5) * R * 1.6 + hang
      const z = p.z + (rnd() - 0.5) * R * 2.4
      at(m, r, x, y, z, 0.6 + rnd() * 0.3)
    }
    const nb = Math.round(len * (vine.density ?? 4))
    for (let i = 0; i < nb; i++) {
      curve.getPointAt((i + rnd() * 0.6) / nb, p)
      const r = 0.045 + rnd() * 0.02
      const m = rnd() < 0.7 ? 2 : 3
      const x = p.x + (rnd() - 0.5) * R * 1.8
      const y = p.y + (rnd() - 0.3) * R * 1.4
      const z = p.z + (rnd() - 0.5) * R * 1.8
      at(m, r, x, y, z, 0.8)
    }
  }
  k.bake(stems)
  const leafGeo = (ROSE_GEO.leaf ??= new THREE.SphereGeometry(1, 5, 4))
  const bloomGeo = (ROSE_GEO.bloom ??= new THREE.SphereGeometry(1, 7, 5))
  put.forEach((list, i) => {
    if (!list.length) return
    const im = new THREE.InstancedMesh(i < 2 ? leafGeo : bloomGeo, mats[i], list.length)
    list.forEach((mx, j) => im.setMatrixAt(j, mx))
    im.instanceMatrix.needsUpdate = true
    im.castShadow = true
    im.receiveShadow = true
    im.computeBoundingSphere()
    g.add(im)
  })
  return g
}

/** Сорванная роза и лепестки на полу («падали к его сандалиям»): горсть красных пятнышек вокруг (x, y, z). */
export function petals(k: Kit, x: number, y: number, z: number, n: number, r: number, parent?: THREE.Object3D): THREE.Group {
  const g = k.group(x, y, z, { parent })
  const rnd = prng(919)
  const red = k.mat('#c8321f', { rough: 0.6, side: THREE.DoubleSide })
  const geo = new THREE.CircleGeometry(0.022, 7)
  for (let i = 0; i < n; i++) {
    const m = new THREE.Mesh(geo, red)
    m.position.set((rnd() - 0.5) * r * 2, 0.004 + i * 0.0004, (rnd() - 0.5) * r * 2)
    m.rotation.set(-Math.PI / 2 + (rnd() - 0.5) * 0.4, 0, rnd() * 6.28)
    m.scale.set(1, 0.7 + rnd() * 0.5, 1)
    m.receiveShadow = true
    g.add(m)
  }
  // две целые розы
  for (let i = 0; i < 2; i++) k.ball(0.04, k.mat('#c8321f', { rough: 0.55 }), (i - 0.5) * r, 0.03, (rnd() - 0.5) * r, { parent: g, seg: 8, scale: [1, 0.75, 1] })
  k.bake(g)
  return g
}
