// Волжская мелочь главы XXXII «Нечистая пара» — утро на реке: «Шли плоты — огромные поля бревен с избами на них.
// Маленький злой буксир, на колесном кожухе которого дугой было выписано его имя — «Повелитель бурь», тащил за собой три
// нефтяных баржи, связанные в ряд. Пробежал снизу быстрый почтовик «Красная Латвия». «Скрябин» обогнал
// землечерпательный караван». Плот с избами, колёсный буксир с именем дугой, нефтяная баржа, землечерпалка с
// черпаковой рамой, шаланда. Всё смотрит носом в +X (кроме плота — у него носа нет); вода — y = 0.

import * as THREE from 'three'
import type { Kit } from '../../../../src/stage3d/kit'
import { canvasTex, planks, softDisc, stains } from '../../../../src/stage3d/textures'
import { rod } from './shapes'

const D2R = Math.PI / 180
const SERIF = "'Old Standard TT', Georgia, serif"

// ───────────── плот ─────────────

export interface Raft {
  root: THREE.Group
  smoke: THREE.Sprite[]
}

/**
 * Плот: «огромное поле бревен» — звенья по 9 м, бревно к бревну; на нём изба-времянка с дымком, шалаш, костерок
 * с котелком, шест с веником-флюгером и потеси (длинные рулевые вёсла) на обоих концах. len — длина вдоль X.
 */
export function raft(k: Kit, o: { parent?: THREE.Object3D; len?: number; wide?: number; huts?: number } = {}): Raft {
  const root = k.group(0, 0, 0, { parent: o.parent })
  const len = o.len ?? 46
  const wide = o.wide ?? 14
  const nSec = Math.round(len / 9.2)
  const nLog = Math.round(wide / 0.36)
  const logG = new THREE.CylinderGeometry(0.17, 0.19, 8.8, 7)
  logG.rotateZ(Math.PI / 2)
  const bark = k.tex(planks('#5a4632', { dir: 'h', n: 3, worn: 0.95, key: 'rc-logs' }), [2.2, 0.8], { rough: 1 })
  const logs = new THREE.InstancedMesh(logG, bark, nSec * nLog)
  const m = new THREE.Matrix4()
  let n = 0
  for (let s = 0; s < nSec; s++)
    for (let i = 0; i < nLog; i++) {
      const x = -len / 2 + 4.6 + s * 9.2 + Math.sin(i * 7.1 + s) * 0.25
      const z = -wide / 2 + 0.18 + i * 0.36
      m.makeTranslation(x, 0.06 + Math.sin(i * 3.3 + s * 1.7) * 0.02, z)
      logs.setMatrixAt(n++, m)
    }
  logs.instanceMatrix.needsUpdate = true
  logs.castShadow = true
  logs.receiveShadow = true
  logs.computeBoundingSphere()
  root.add(logs)
  const top = k.group(0, 0.2, 0, { parent: root })
  // поперечные связи-«ронжи»
  const tie = k.mat('#4a3a2a', { rough: 1 })
  for (let s = 0; s <= nSec; s++) k.box(0.18, 0.14, wide, tie, -len / 2 + s * 9.2, 0, 0, { parent: top })
  // изба-времянка и шалаш
  const logsM = k.tex(planks('#6a5038', { dir: 'h', n: 7, worn: 0.9, key: 'rc-hut' }), [2.4, 2.4], { rough: 1 })
  const roofM = k.mat('#5e5446', { rough: 1 })
  const hut = (x: number, z: number, ry: number) => {
    const g = k.group(x, 0, z, { parent: top, ry })
    k.box(3.2, 2.1, 2.6, logsM, 0, 0, 0, { parent: g })
    for (const s of [-1, 1]) {
      const r = k.box(3.6, 0.08, 1.7, roofM, 0, 2.6, s * 0.72, { parent: g })
      r.rotation.x = s * 36 * D2R
    }
    k.extrude(
      [
        [-1.3, 0],
        [1.3, 0],
        [0, 0.95],
      ],
      0.05,
      logsM,
      1.61,
      2.1,
      0,
      { parent: g, ry: 90 },
    )
    k.box(0.7, 1.5, 0.04, k.mat('#2a2018', { rough: 1 }), 0.6, 0, 1.31, { parent: g })
    k.plane(0.5, 0.4, k.mat('#2a3038', { rough: 0.2, metal: 0.3 }), -0.8, 1.2, 1.31, { parent: g })
    k.box(0.3, 0.7, 0.3, k.mat('#5a4a3e', { rough: 1 }), -0.9, 2.5, -0.3, { parent: g })
    return g
  }
  const huts = o.huts ?? 1
  hut(-len / 2 + 9, -1.2, 0)
  if (huts > 1) hut(len / 2 - 12, 2.0, 180)
  // шалаш
  const shal = k.group(len / 2 - 5, 0, -3.5, { parent: top })
  for (const s of [-1, 1]) {
    const p = k.box(2.4, 0.06, 1.7, k.mat('#8a7a52', { rough: 1 }), 0, 0, 0, { parent: shal })
    p.geometry.translate(0, 0, (s * 1.7) / 2)
    p.position.set(0, 1.25, 0)
    p.rotation.x = s * 48 * D2R
  }
  // костерок с котелком на тагане
  const fx = -len / 2 + 13
  const fz = 3.0
  k.box(1.2, 0.08, 1.2, k.mat('#8a7a6a', { rough: 1 }), fx, 0, fz, { parent: top })
  for (let i = 0; i < 3; i++) rod(k, [fx + Math.cos(i * 2.1) * 0.5, 0.08, fz + Math.sin(i * 2.1) * 0.5], [fx, 1.1, fz], 0.025, tie, top, 5)
  k.cyl(0.16, 0.12, 0.2, k.mat('#2a2826', { rough: 0.5, metal: 0.4 }), fx, 0.5, fz, { parent: top, seg: 10 })
  // шест с веником и потеси
  rod(k, [-len / 2 + 6, 0.1, 4.6], [-len / 2 + 6, 5.2, 4.6], 0.05, tie, top, 6)
  k.cyl(0.0, 0.25, 0.7, k.mat('#6a6040', { rough: 1 }), -len / 2 + 6, 5.0, 4.6, { parent: top, seg: 6 })
  const oarM = k.mat('#8a7458', { rough: 0.9 })
  for (const s of [-1, 1]) {
    const x0 = s * (len / 2 - 0.6)
    k.box(0.25, 1.1, 0.25, tie, x0, 0, 0, { parent: top })
    rod(k, [x0, 1.0, 0], [x0 + s * 9, -0.2, 0.6], 0.09, oarM, top, 6)
    k.box(1.6, 0.06, 0.5, oarM, x0 + s * 9.3, -0.25, 0.65, { parent: top, ry: 0 })
  }
  k.bake(top)
  // дым из трубы избы
  const smoke: THREE.Sprite[] = []
  const map = softDisc('#b8b4ac', 'rc-smoke')
  for (let i = 0; i < 6; i++) {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map, transparent: true, opacity: 0, depthWrite: false, fog: true }))
    sp.position.set(-len / 2 + 8.1, 3.0, -1.5)
    root.add(sp)
    smoke.push(sp)
  }
  return { root, smoke }
}

/** Дымок над избой плота: клубы поднимаются и тают. */
export function raftSmoke(r: Raft, t: number, x0: number, z0: number): void {
  r.smoke.forEach((s, i) => {
    const q = (t * 0.12 + i / r.smoke.length) % 1
    s.position.set(x0 - q * 3, 3.0 + q * 5, z0 + Math.sin(i * 2 + t * 0.4) * 0.4)
    s.scale.setScalar(0.6 + q * 2.4)
    s.material.opacity = 0.5 * Math.sin(Math.PI * Math.min(1, q * 1.2))
  })
}

// ───────────── буксир с именем дугой ─────────────

/** Имя дугой над веером лучей от ступицы — по колёсному кожуху. */
function arcNameTex(name: string): THREE.CanvasTexture {
  return canvasTex(`rc-arcname:${name}`, 512, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#e6e0d0'
    ctx.fillRect(0, 0, w, h)
    const cx = w / 2
    const cy = h - 4
    ctx.strokeStyle = '#3a3430'
    for (let i = 0; i <= 14; i++) {
      const a = Math.PI + (i / 14) * Math.PI
      ctx.lineWidth = i % 2 ? 2 : 3
      ctx.beginPath()
      ctx.moveTo(cx + Math.cos(a) * 40, cy + Math.sin(a) * 40)
      ctx.lineTo(cx + Math.cos(a) * 118, cy + Math.sin(a) * 118)
      ctx.stroke()
    }
    ctx.fillStyle = '#2a2420'
    ctx.beginPath()
    ctx.arc(cx, cy, 36, Math.PI, 0)
    ctx.fill()
    ctx.lineWidth = 4
    for (const r of [118, 248]) {
      ctx.beginPath()
      ctx.arc(cx, cy, r, Math.PI, 0)
      ctx.stroke()
    }
    // имя дугой
    const letters = [...name]
    ctx.fillStyle = '#16120f'
    ctx.font = `700 40px ${SERIF}`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    const r = 184
    const span = 2.5
    letters.forEach((ch, i) => {
      const a = -Math.PI / 2 - span / 2 + (span * (i + 0.5)) / letters.length
      ctx.save()
      ctx.translate(cx + Math.cos(a) * r, cy + Math.sin(a) * r)
      ctx.rotate(a + Math.PI / 2)
      ctx.fillText(ch, 0, 0)
      ctx.restore()
    })
    stains(ctx, w, h, rnd, 5, 0.14, 0.3)
  })
}

export interface Tug {
  root: THREE.Group
  /** Гак на корме (к нему — буксирный трос), труба (дым). */
  hook: THREE.Vector3
  funnelTop: THREE.Vector3
  paddles: THREE.Group[]
  smoke: THREE.Sprite[]
}

/**
 * Колёсный буксир: низкий чёрный корпус, белая рубка, высокая труба, кожухи колёс с именем дугой. Длина 22 м.
 * name пустое — кожухи без надписи.
 */
export function tug(k: Kit, name: string, o: { parent?: THREE.Object3D; s?: number } = {}): Tug {
  const root = k.group(0, 0, 0, { parent: o.parent })
  if (o.s) root.scale.setScalar(o.s)
  const g = k.group(0, 0, 0, { parent: root })
  const black = k.mat('#1e1c1a', { rough: 0.6 })
  const white = k.mat('#e6e2d6', { rough: 0.6 })
  const deckM = k.mat('#7a6650', { rough: 0.9 })
  const L = 22
  const B = 2.4
  // корпус: обвод в плане, выдавленный по высоте
  const pts: THREE.Vector2[] = []
  for (let i = 0; i <= 20; i++) {
    const x = -L / 2 + (L * i) / 20
    const hw = x > L / 2 - 6 ? B * Math.max(0.05, 1 - ((x - (L / 2 - 6)) / 6) ** 1.6) : x < -L / 2 + 2 ? B * (0.75 + 0.25 * ((x + L / 2) / 2)) : B
    pts.push(new THREE.Vector2(x, hw))
  }
  for (let i = 20; i >= 0; i--) pts.push(new THREE.Vector2(pts[i].x, -pts[i].y))
  const hullG = new THREE.ExtrudeGeometry(new THREE.Shape(pts), { depth: 2.0, bevelEnabled: false })
  hullG.rotateX(-Math.PI / 2)
  hullG.translate(0, -0.9, 0)
  const hull = new THREE.Mesh(hullG, [deckM, black])
  hull.castShadow = hull.receiveShadow = true
  g.add(hull)
  // рубка, мостик, труба
  k.box(7, 2.0, 3.0, white, -1.5, 1.1, 0, { parent: g })
  k.box(7.6, 0.08, 3.4, k.mat('#4a4a48', { rough: 0.8 }), -1.5, 3.1, 0, { parent: g })
  k.box(2.0, 1.4, 2.2, white, 1.0, 3.18, 0, { parent: g })
  for (const z of [-0.6, 0.6]) k.plane(0.6, 0.5, k.mat('#2a3038', { rough: 0.2, metal: 0.3 }), 2.005, 3.9, z, { parent: g, ry: 90 })
  for (let i = 0; i < 4; i++) for (const s of [-1, 1]) k.plane(0.5, 0.5, k.mat('#2a3038', { rough: 0.2, metal: 0.3 }), -4.2 + i * 1.6, 2.0, s * 1.505, { parent: g, ry: s > 0 ? 0 : 180 })
  k.cyl(0.42, 0.46, 5.2, black, -2.6, 3.1, 0, { parent: g, seg: 14 })
  k.cyl(0.43, 0.43, 0.5, k.mat('#c8321f', { rough: 0.6 }), -2.6, 7.2, 0, { parent: g, seg: 14 })
  // гак на корме
  k.box(0.3, 0.5, 0.3, black, -L / 2 + 1.6, 1.1, 0, { parent: g })
  // кожухи с именем
  const nameM = name ? k.mat('#ffffff', { map: arcNameTex(name), rough: 0.7 }) : white
  for (const s of [-1, 1] as const) {
    const box = new THREE.Mesh(new THREE.CylinderGeometry(2.0, 2.0, 1.0, 22, 1, false, 0, Math.PI), white)
    box.rotation.x = Math.PI / 2
    box.rotation.z = Math.PI / 2
    box.position.set(0, 1.1, s * (B + 0.5))
    box.castShadow = true
    g.add(box)
    const disc = new THREE.Mesh(new THREE.CircleGeometry(1.95, 24, 0, Math.PI), nameM)
    const uv = disc.geometry.attributes.uv as THREE.BufferAttribute
    const pos = disc.geometry.attributes.position as THREE.BufferAttribute
    for (let i = 0; i < uv.count; i++) uv.setXY(i, pos.getX(i) / 3.9 + 0.5, pos.getY(i) / 1.95)
    disc.position.set(0, 1.1, s * (B + 1.006))
    if (s < 0) disc.rotation.y = Math.PI
    g.add(disc)
  }
  k.bake(g)
  const paddles = ([-1, 1] as const).map((s) => {
    const w = k.group(0, 1.1, s * (B + 0.5), { parent: root })
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2
      const p = k.box(0.1, 0.5, 0.9, k.mat('#2a2622', { rough: 0.7 }), 0, 0, 0, { parent: w, cast: false })
      p.position.set(Math.cos(a) * 1.7, Math.sin(a) * 1.7, 0)
      p.rotation.z = a + Math.PI / 2
    }
    return w
  })
  const smoke: THREE.Sprite[] = []
  const map = softDisc('#3e3a38', 'rc-tugsmoke')
  for (let i = 0; i < 7; i++) {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map, transparent: true, opacity: 0, depthWrite: false, fog: true }))
    root.add(sp)
    smoke.push(sp)
  }
  return { root, hook: new THREE.Vector3(-L / 2 + 1.6, 1.5, 0), funnelTop: new THREE.Vector3(-2.6, 8.4, 0), paddles, smoke }
}

/** Ход буксира: колёса крутятся, из трубы валит дым (ветер к корме). */
export function tugTick(t: Tug, time: number, power = 1): void {
  for (const p of t.paddles) p.rotation.z -= 0.06 * power
  t.smoke.forEach((s, i) => {
    const q = (time * 0.2 + i / t.smoke.length) % 1
    s.position.set(t.funnelTop.x - q * 7, t.funnelTop.y + q * 4, Math.sin(i * 1.9 + time * 0.5) * 0.5)
    s.scale.setScalar(1 + q * 3.4)
    s.material.opacity = 0.6 * power * Math.sin(Math.PI * Math.min(1, q * 1.15))
  })
}

// ───────────── нефтяная баржа ─────────────

/** Нефтяная баржа: низкий тёмный корпус 36 м, круглые горловины танков на палубе, будка на корме, мачта. */
export function oilBarge(k: Kit, o: { parent?: THREE.Object3D } = {}): THREE.Group {
  const root = k.group(0, 0, 0, { parent: o.parent })
  const L = 36
  const B = 3.8
  const hullM = k.mat('#2a2522', { rough: 0.8 })
  const deckM = k.mat('#4a3e34', { rough: 0.9 })
  const pts: THREE.Vector2[] = []
  for (let i = 0; i <= 16; i++) {
    const x = -L / 2 + (L * i) / 16
    const r = x > L / 2 - 4 ? B * Math.sqrt(Math.max(0.02, 1 - ((x - (L / 2 - 4)) / 4) ** 2)) : x < -L / 2 + 3 ? B * Math.sqrt(Math.max(0.02, 1 - ((x - (-L / 2 + 3)) / 3) ** 2)) : B
    pts.push(new THREE.Vector2(x, r))
  }
  for (let i = 16; i >= 0; i--) pts.push(new THREE.Vector2(pts[i].x, -pts[i].y))
  const hg = new THREE.ExtrudeGeometry(new THREE.Shape(pts), { depth: 1.5, bevelEnabled: false })
  hg.rotateX(-Math.PI / 2)
  hg.translate(0, -0.7, 0)
  const hull = new THREE.Mesh(hg, [deckM, hullM])
  hull.castShadow = hull.receiveShadow = true
  root.add(hull)
  const g = k.group(0, 0.8, 0, { parent: root })
  const iron = k.mat('#3a3634', { rough: 0.6, metal: 0.4 })
  for (let i = 0; i < 8; i++) k.cyl(0.45, 0.45, 0.35, iron, -13 + i * 3.4, 0, 0, { parent: g, seg: 12 })
  k.box(L - 6, 0.08, 0.3, iron, 0, 0.0, 1.6, { parent: g })
  k.box(L - 6, 0.08, 0.3, iron, 0, 0.0, -1.6, { parent: g })
  k.box(3.2, 1.8, 2.8, k.mat('#5a4a3a', { rough: 0.9 }), -L / 2 + 3.4, 0, 0, { parent: g })
  k.box(3.6, 0.1, 3.2, k.mat('#2a2622', { rough: 0.9 }), -L / 2 + 3.4, 1.8, 0, { parent: g })
  k.cyl(0.07, 0.1, 6, k.mat('#3a2e24', { rough: 0.8 }), 6, 0, 0, { parent: g, seg: 6 })
  k.bake(root)
  return root
}

// ───────────── землечерпалка ─────────────

export interface Dredger {
  root: THREE.Group
  /** Черпаки — бегут по раме. */
  buckets: THREE.InstancedMesh
}

/**
 * Землечерпалка: понтон 30 м, посредине — колодец с наклонной черпаковой рамой (цепь черпаков уходит под воду на
 * носу), высокая стальная станина с барабаном, лоток для грунта к шаланде, рубка с трубой на корме.
 */
export function dredger(k: Kit, o: { parent?: THREE.Object3D } = {}): Dredger {
  const root = k.group(0, 0, 0, { parent: o.parent })
  const g = k.group(0, 0, 0, { parent: root })
  const hullM = k.mat('#2a2826', { rough: 0.7 })
  const white = k.mat('#e2ded2', { rough: 0.6 })
  const steel = k.mat('#4a4a4a', { rough: 0.5, metal: 0.5 })
  k.box(30, 2.0, 9, hullM, 0, -1.0, 0, { parent: g })
  k.box(30.2, 0.1, 9.2, k.mat('#6a5a48', { rough: 0.9 }), 0, 1.0, 0, { parent: g })
  // станина: две пары наклонных стоек, поперечина с барабаном
  for (const s of [-1, 1]) {
    rod(k, [-2, 1.1, s * 1.6], [3.5, 11.0, s * 1.1], 0.18, steel, g, 6)
    rod(k, [8, 1.1, s * 1.6], [3.5, 11.0, s * 1.1], 0.18, steel, g, 6)
  }
  k.cyl(0.6, 0.6, 2.6, steel, 3.5, 11.0, -1.3, { parent: g, rx: 90, seg: 14 })
  // рама черпаков: от барабана вниз к носу, под воду
  const a: [number, number, number] = [3.5, 11.0, 0]
  const b: [number, number, number] = [17.5, -3.5, 0]
  for (const s of [-1, 1]) rod(k, [a[0], a[1], s * 0.6], [b[0], b[1], s * 0.6], 0.16, steel, g, 6)
  // лоток к борту
  const chute = k.box(6, 0.1, 1.0, steel, 0, 0, 0, { parent: g })
  chute.position.set(3.5, 7.5, 3.2)
  chute.rotation.set(-0.5, 0, 0)
  // рубка и труба на корме
  k.box(7, 2.6, 6, white, -10, 1.1, 0, { parent: g })
  k.box(7.4, 0.1, 6.4, k.mat('#4a4a48', { rough: 0.8 }), -10, 3.7, 0, { parent: g })
  k.cyl(0.5, 0.55, 5.5, k.mat('#1e1c1a', { rough: 0.6 }), -12, 3.7, 0, { parent: g, seg: 14 })
  k.cyl(0.52, 0.52, 0.5, k.mat('#c8321f', { rough: 0.6 }), -12, 8.4, 0, { parent: g, seg: 14 })
  for (let i = 0; i < 4; i++) for (const s of [-1, 1]) k.plane(0.6, 0.6, k.mat('#2a3038', { rough: 0.2, metal: 0.3 }), -12.6 + i * 1.6, 2.4, s * 3.006, { parent: g, ry: s > 0 ? 0 : 180 })
  k.bake(g)
  // черпаки по цепи (копиями)
  const bucketG = new THREE.BoxGeometry(0.6, 0.45, 1.0)
  const buckets = new THREE.InstancedMesh(bucketG, steel, 24)
  buckets.castShadow = true
  buckets.frustumCulled = false
  root.add(buckets)
  root.userData.chain = { a, b }
  return { root, buckets }
}

/** Черпаки ползут вверх по раме. */
export function dredgeTick(d: Dredger, t: number): void {
  const { a, b } = d.root.userData.chain as { a: number[]; b: number[] }
  const m = new THREE.Matrix4()
  const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, Math.atan2(a[1] - b[1], a[0] - b[0])))
  for (let i = 0; i < 24; i++) {
    const u = ((i / 24 + t * 0.03) % 1)
    m.compose(new THREE.Vector3(b[0] + (a[0] - b[0]) * u, b[1] + (a[1] - b[1]) * u + 0.3, 0), q, new THREE.Vector3(1, 1, 1))
    d.buckets.setMatrixAt(i, m)
  }
  d.buckets.instanceMatrix.needsUpdate = true
}

/** Шаланда для грунта: открытый трюм, низкие борта. */
export function hopper(k: Kit, o: { parent?: THREE.Object3D } = {}): THREE.Group {
  const root = k.group(0, 0, 0, { parent: o.parent })
  const m = k.mat('#3a332c', { rough: 0.9 })
  k.box(20, 1.6, 6.4, m, 0, -0.8, 0, { parent: root })
  k.box(16, 0.06, 5.0, k.mat('#5a4a36', { rough: 1 }), 0, 0.6, 0, { parent: root })
  for (const s of [-1, 1]) k.box(20, 0.3, 0.3, m, 0, 0.8, s * 3.05, { parent: root })
  k.bake(root)
  return root
}

/** Полосатенькая наметка: шест в чёрно-белых четвертях (фактура вдоль шеста). */
export function poleTex(): THREE.CanvasTexture {
  return canvasTex('rc-pole', 16, 256, (ctx, w, h) => {
    for (let i = 0; i < 16; i++) {
      ctx.fillStyle = i % 2 ? '#1c1a18' : '#efe9dc'
      ctx.fillRect(0, (i * h) / 16, w, h / 16)
    }
  })
}
