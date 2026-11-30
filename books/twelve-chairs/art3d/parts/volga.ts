// Волга главы XXXIV: вода с лунной дорожкой, лодочка концессионеров, большая васюкинская лодка («барка»,
// «васюкинский дредноут»), колёсный пароход у пристани, керосиновый фонарь на столбе. Ими пользуются сцены
// vasyuki (пристань) и boat (погоня на реке); дописывают их главы XXXIII и XXXV.
//
// Лодки смотрят носом в +X; середина днища — в начале координат группы; вода — y = 0.

import * as THREE from 'three'
import type { Kit, V3 } from '../../../../src/stage3d/kit'
import { canvasTex, planks, softDisc, speckle, stains } from '../../../../src/stage3d/textures'
import { fitText } from './town'

const D2R = Math.PI / 180

// ───────────── вода ─────────────

/** Рябь реки: тёмная вода с бликами; повтор — 8 м. */
export function riverTex(): THREE.CanvasTexture {
  return canvasTex('volga-river', 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#44565f'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 900; i++) {
      const x = rnd() * w
      const y = rnd() * h
      const l = 6 + rnd() * 26
      ctx.strokeStyle = rnd() < 0.5 ? `rgba(160,190,200,${0.05 + rnd() * 0.12})` : `rgba(10,20,26,${0.1 + rnd() * 0.15})`
      ctx.lineWidth = 1 + rnd() * 1.6
      ctx.beginPath()
      ctx.moveTo(x, y)
      ctx.quadraticCurveTo(x + l / 2, y - 2, x + l, y)
      ctx.stroke()
    }
  })
}

export interface River {
  mesh: THREE.Mesh
  mat: THREE.MeshStandardMaterial
  tex: THREE.Texture
  path: THREE.Mesh
}

/**
 * Река — плоскость y = 0 (x0…x1, z0…z1) с бегущей рябью и лунной дорожкой: вытянутый светлый след к луне
 * (moonX — где луна по X; дорожка лежит от z0 до z1 и видна только ночью — path.visible).
 */
export function river(k: Kit, x0: number, x1: number, z0: number, z1: number, o: { moonX?: number; color?: string } = {}): River {
  const tex = riverTex().clone()
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping
  tex.repeat.set((x1 - x0) / 8, (z1 - z0) / 8)
  tex.needsUpdate = true
  const mat = k.mat(o.color ?? '#ffffff', { map: tex, rough: 0.55, metal: 0.05 })
  const mesh = k.plane(x1 - x0, z1 - z0, mat, (x0 + x1) / 2, 0, (z0 + z1) / 2, { rx: -90, receive: true })
  mesh.castShadow = false
  // лунная дорожка
  const pathTex = canvasTex('volga-moonpath', 64, 512, (ctx, w, h, rnd) => {
    ctx.clearRect(0, 0, w, h)
    for (let i = 0; i < 260; i++) {
      const y = rnd() * h
      const spread = (0.15 + (1 - y / h) * 0.85) * w * 0.5
      const x = w / 2 + (rnd() - 0.5) * spread * 2
      ctx.fillStyle = `rgba(236,244,255,${0.25 + rnd() * 0.6})`
      ctx.fillRect(x, y, 2 + rnd() * 10, 1 + rnd() * 1.5)
    }
  })
  const pm = new THREE.MeshBasicMaterial({ map: pathTex, transparent: true, opacity: 0.85, depthWrite: false, fog: false, blending: THREE.AdditiveBlending })
  const path = k.plane(14, z1 - z0, pm, o.moonX ?? 0, 0.015, (z0 + z1) / 2, { rx: -90 })
  path.renderOrder = 2
  path.visible = false
  return { mesh, mat, tex, path }
}

// ───────────── лодочка концессионеров ─────────────

export interface Rowboat {
  root: THREE.Group
  /** Вёсла: группы у уключин (поворот по Y — гребок, по Z — заглубление). */
  oarL: THREE.Group
  oarR: THREE.Group
  /** Места: банка гребца (середина), корма, нос — точки в осях лодки (y — высота сиденья). */
  seat: V3
  stern: V3
  bow: V3
  /** Брызги из-под вёсел — спрайты. */
  splash: THREE.Sprite[]
}

/** Деревянная лодка-плоскодонка 4,2 м: борта досками, три банки, уключины, два весла. */
export function rowboat(k: Kit, o: { parent?: THREE.Object3D; x?: number; z?: number; ry?: number; color?: string } = {}): Rowboat {
  const root = k.group(o.x ?? 0, 0, o.z ?? 0, { parent: o.parent, ry: o.ry })
  const hull = k.group(0, 0, 0, { parent: root })
  const wood = k.tex(planks(o.color ?? '#6a5238', { dir: 'h', n: 5, worn: 0.9, key: 'volga-boat' }), [1.2, 0.6], { rough: 0.9 })
  const dark = k.mat('#3a2c1e', { rough: 0.9 })
  // корпус: обвод — профиль борта, выдавленный по ширине; нос заострён клином
  const L = 4.2
  const side = (s: number) => {
    const g = new THREE.Shape()
    g.moveTo(-L / 2, 0.05)
    g.lineTo(L / 2 - 0.5, 0.0)
    g.quadraticCurveTo(L / 2 - 0.1, 0.05, L / 2 + 0.1, 0.62)
    g.lineTo(-L / 2 + 0.05, 0.52)
    g.closePath()
    const geo = new THREE.ExtrudeGeometry(g, { depth: 0.04, bevelEnabled: false })
    const m = new THREE.Mesh(geo, wood)
    m.position.set(0, -0.12, s > 0 ? 0.58 : -0.62)
    m.castShadow = true
    m.receiveShadow = true
    hull.add(m)
    return m
  }
  side(1)
  side(-1)
  // днище и транец; нос — сходящиеся доски
  k.box(L - 0.5, 0.05, 1.18, dark, -0.25, -0.12, 0.0, { parent: hull })
  k.box(0.06, 0.6, 1.2, wood, -L / 2 + 0.03, -0.12, 0.0, { parent: hull })
  for (const s of [-1, 1]) k.box(0.6, 0.58, 0.04, wood, L / 2 - 0.22, -0.06, s * 0.3, { parent: hull, ry: s * 52 })
  // банки
  for (const x of [-1.5, -0.25, 1.1]) k.box(0.26, 0.04, 1.14, k.mat('#7a6246', { rough: 0.8 }), x, 0.26, 0.0, { parent: hull })
  // планширь
  for (const s of [-1, 1]) k.box(L - 0.3, 0.04, 0.07, dark, -0.1, 0.4, s * 0.6, { parent: hull })
  // уключины и вёсла: весло — поперёк лодки, валек внутри, лопасть снаружи
  const oar = (sd: number) => {
    const g = k.group(-0.05, 0.44, sd * 0.62, { parent: root })
    const shaft = k.mat('#a8906a', { rough: 0.7 })
    const arm = k.group(0, 0, 0, { parent: g })
    k.box(0.045, 0.045, 2.5, shaft, 0, -0.022, sd * 0.45, { parent: arm })
    k.box(0.16, 0.025, 0.55, shaft, 0, -0.012, sd * 1.8, { parent: arm })
    k.cyl(0.015, 0.015, 0.1, k.mat('#2a2622', { metal: 0.6 }), 0, -0.06, 0, { parent: g })
    return arm
  }
  const oarL = oar(1)
  const oarR = oar(-1)
  k.bake(hull)
  const splash: THREE.Sprite[] = []
  const sm = softDisc('#e8f2f4', 'volga-splash')
  for (let i = 0; i < 6; i++) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: sm, transparent: true, opacity: 0, depthWrite: false, fog: true }))
    s.scale.setScalar(0.22)
    root.add(s)
    splash.push(s)
  }
  return { root, oarL, oarR, seat: [-0.25, 0.3, 0], stern: [-1.5, 0.3, 0], bow: [1.1, 0.3, 0], splash }
}

/** Вёсла сушат: лежат вдоль бортов, лопастями к корме. */
export function shipOars(b: Rowboat): void {
  b.oarL.rotation.set(0.06, -1.42, 0)
  b.oarR.rotation.set(-0.06, 1.42, 0)
  for (const s of b.splash) s.material.opacity = 0
}

/** Гребок: фаза ph (рад). Вёсла ходят по кругу; брызги — когда лопасть выходит из воды. */
export function row(b: Rowboat, ph: number, power = 1): void {
  const sweep = Math.sin(ph) * 0.55 * power
  // лопасть в воде (cos > 0) — опущена, на заносе — поднята
  const dip = 0.16 + Math.cos(ph) * 0.14 * power
  b.oarL.rotation.set(dip, sweep, 0)
  b.oarR.rotation.set(-dip, -sweep, 0)
  b.splash.forEach((s, i) => {
    const side = i % 2 ? 1 : -1
    const q = (ph / (Math.PI * 2) + i * 0.17) % 1
    s.position.set(-0.6 - q * 0.8, 0.05 + Math.sin(q * Math.PI) * 0.5 * power, side * (2.0 + q * 0.3))
    s.material.opacity = power > 0.1 && Math.cos(ph) > 0.2 ? 0.35 * (1 - q) : 0
  })
}

// ───────────── большая лодка (барка) ─────────────

export interface Barge {
  root: THREE.Group
  /** Корпус и всё, что в нём (крен и опрокидывание — вращением этой группы вокруг X). */
  body: THREE.Group
  oars: THREE.Group[]
  /** Высота палубного настила (на ней стоят люди). */
  deck: number
}

/** «Большая лодка», барка: 9 м, высокие смолёные борта, шесть пар вёсел. */
export function barge(k: Kit, o: { parent?: THREE.Object3D } = {}): Barge {
  const root = k.group(0, 0, 0, { parent: o.parent })
  const body = k.group(0, 0, 0, { parent: root })
  const hull = k.group(0, 0, 0, { parent: body })
  const tar = k.tex(planks('#3e3226', { dir: 'h', n: 7, worn: 0.9, key: 'volga-barge' }), [2.4, 1.2], { rough: 0.85 })
  const dark = k.mat('#2a2018', { rough: 0.9 })
  const L = 9
  const W = 2.6
  const Hh = 1.1
  for (const s of [-1, 1]) {
    const g = new THREE.Shape()
    g.moveTo(-L / 2, -0.35)
    g.lineTo(L / 2 - 1.0, -0.4)
    g.quadraticCurveTo(L / 2 - 0.1, -0.3, L / 2 + 0.2, Hh)
    g.lineTo(-L / 2 + 0.1, Hh - 0.1)
    g.closePath()
    const m = new THREE.Mesh(new THREE.ExtrudeGeometry(g, { depth: 0.06, bevelEnabled: false }), tar)
    m.position.set(0, 0, s * (W / 2) + (s > 0 ? -0.06 : 0))
    m.castShadow = true
    m.receiveShadow = true
    hull.add(m)
  }
  k.box(L - 1.0, 0.08, W, dark, -0.5, -0.4, 0, { parent: hull })
  k.box(0.08, Hh + 0.35, W, tar, -L / 2 + 0.04, -0.35, 0, { parent: hull })
  for (const s of [-1, 1]) k.box(1.2, Hh + 0.3, 0.06, tar, L / 2 - 0.45, -0.3, s * 0.65, { parent: hull, ry: s * 48 })
  // настил и банки
  k.box(L - 1.6, 0.05, W - 0.2, k.mat('#5a4632', { rough: 0.9 }), -0.6, 0.1, 0, { parent: hull })
  for (let i = 0; i < 6; i++) k.box(0.24, 0.05, W - 0.1, k.mat('#6a5238', { rough: 0.8 }), -3.2 + i * 1.2, 0.55, 0, { parent: hull })
  for (const s of [-1, 1]) k.box(L - 0.8, 0.06, 0.1, dark, -0.2, Hh - 0.08, s * (W / 2 - 0.02), { parent: hull })
  k.bake(hull)
  // вёсла — по шесть на борт
  const oars: THREE.Group[] = []
  const shaft = k.mat('#9a8460', { rough: 0.7 })
  for (let i = 0; i < 6; i++)
    for (const s of [-1, 1]) {
      const g = k.group(-3.2 + i * 1.2, Hh - 0.05, s * (W / 2 + 0.02), { parent: body })
      const a = k.box(3.2, 0.05, 0.05, shaft, 0, 0, 0, { parent: g })
      a.geometry.translate(1.6, 0, 0)
      a.rotation.y = -s * 90 * D2R
      a.rotation.z = -0.32
      oars.push(g)
    }
  return { root, body, oars, deck: 0.15 }
}

// ───────────── пароход ─────────────

/** Борт с названием парохода. */
function nameTex(name: string): THREE.CanvasTexture {
  return canvasTex(`volga-name-${name}`, 512, 64, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#ece6d6'
    ctx.fillRect(0, 0, w, h)
    fitText(ctx, name, w / 2, h / 2 + 2, 40, w - 30, { weight: 700, color: '#1c1915', ls: 0.12 })
    stains(ctx, w, h, rnd, 3, 0.15, 0.3)
  })
}

/**
 * Колёсный пассажирский пароход: чёрный корпус, белая надстройка в два яруса с окнами, колёсные кожухи с названием,
 * труба. Носом в +X, длина около 34 м; ватерлиния — y = 0. lit — окна светятся (группа lights).
 */
export function steamer(k: Kit, name: string, o: { parent?: THREE.Object3D; x?: number; z?: number; ry?: number } = {}): { root: THREE.Group; lights: THREE.Group } {
  const root = k.group(o.x ?? 0, 0, o.z ?? 0, { parent: o.parent, ry: o.ry })
  const g = k.group(0, 0, 0, { parent: root })
  const black = k.mat('#1e1c1a', { rough: 0.6 })
  const white = k.mat('#e8e4d8', { rough: 0.6 })
  const deckM = k.mat('#8a7458', { rough: 0.9 })
  const L = 34
  // корпус
  k.extrude(
    [
      [-L / 2, -1.2],
      [L / 2 - 4, -1.2],
      [L / 2 + 1.5, 1.6],
      [-L / 2 + 0.5, 1.6],
    ],
    6.2,
    black,
    0,
    0,
    3.1,
    { parent: g },
  )
  k.box(L - 2, 0.12, 7.2, deckM, -0.6, 1.6, 0, { parent: g })
  // надстройка, два яруса
  k.box(22, 2.4, 6.0, white, -2, 1.7, 0, { parent: g })
  k.box(14, 2.1, 5.2, white, -3, 4.1, 0, { parent: g })
  k.box(23, 0.12, 7.4, deckM, -2, 4.1, 0, { parent: g })
  k.box(15, 0.12, 6.0, k.mat('#5a5650', { rough: 0.8 }), -3, 6.2, 0, { parent: g })
  // рубка и труба
  // рубка — на крыше верхнего яруса (он кончается у x = 4), а не в воздухе за ним
  k.box(3, 1.6, 3.2, white, 2.4, 6.3, 0, { parent: g })
  k.cyl(0.7, 0.75, 6.5, black, -3, 6.3, 0, { parent: g, seg: 16 })
  k.cyl(0.76, 0.76, 0.8, k.mat('#b8281c', { rough: 0.6 }), -3, 11.4, 0, { parent: g, seg: 16 })
  // колёсные кожухи с названием
  for (const s of [-1, 1]) {
    k.cyl(2.6, 2.6, 1.2, white, 0, 2.6, s * 3.7, { parent: g, rx: 90, seg: 22 })
    const n = k.plane(5.6, 0.7, k.mat('#ffffff', { map: nameTex(name), rough: 0.7 }), 0, 4.0, s * 4.33, { parent: g, ry: s > 0 ? 0 : 180 })
    n.castShadow = false
  }
  // поручни
  for (const s of [-1, 1]) k.box(L - 4, 0.05, 0.05, white, -0.5, 2.6, s * 3.55, { parent: g })
  k.bake(g)
  // окна: днём тёмные, вечером светятся
  const lights = k.group(0, 0, 0, { parent: root })
  const dark = k.mat('#2a3038', { rough: 0.2, metal: 0.3 })
  const lit = k.glow('#f2c261', 0.92)
  for (const s of [-1, 1])
    for (let i = 0; i < 9; i++) {
      const x = -12 + i * 2.4
      k.plane(1.0, 0.9, dark, x, 2.95, s * 3.005, { parent: root, ry: s > 0 ? 0 : 180 })
      k.plane(1.0, 0.9, lit, x, 2.95, s * 3.01, { parent: lights, ry: s > 0 ? 0 : 180 })
      if (i < 6) {
        k.plane(0.9, 0.8, dark, x + 1, 5.15, s * 2.605, { parent: root, ry: s > 0 ? 0 : 180 })
        k.plane(0.9, 0.8, lit, x + 1, 5.15, s * 2.61, { parent: lights, ry: s > 0 ? 0 : 180 })
      }
    }
  return { root, lights }
}

// ───────────── фонарь ─────────────

/** Керосиновый фонарь на столбе: «При свете дрянного керосинового фонаря» (гл. XXXIII). */
export function lanternPost(k: Kit, x: number, y: number, z: number, h = 3.0): { root: THREE.Group; flame: THREE.Sprite; light: THREE.PointLight } {
  const root = k.group(x, y, z)
  const wood = k.mat('#3a2e24', { rough: 1 })
  k.cyl(0.07, 0.09, h, wood, 0, 0, 0, { parent: root })
  k.box(0.5, 0.06, 0.06, wood, 0.2, h - 0.1, 0, { parent: root })
  const lamp = k.group(0.4, h - 0.12, 0, { parent: root })
  const iron = k.mat('#222020', { metal: 0.6, rough: 0.5 })
  k.cyl(0.13, 0.09, 0.32, k.mat('#efe0b8', { emissive: '#ffc870', emissiveIntensity: 0.6, transparent: true, opacity: 0.85 }), 0, -0.42, 0, { parent: lamp })
  k.cyl(0.02, 0.16, 0.12, iron, 0, -0.1, 0, { parent: lamp })
  k.cyl(0.1, 0.1, 0.04, iron, 0, -0.46, 0, { parent: lamp })
  const flame = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDisc('#ffd08a', 'volga-lantern'), transparent: true, opacity: 0.9, depthWrite: false, blending: THREE.AdditiveBlending }))
  flame.scale.setScalar(1.3)
  flame.position.set(0, -0.26, 0)
  lamp.add(flame)
  const light = new THREE.PointLight(new THREE.Color('#ffc880'), 0, 12, 1.4)
  light.position.set(0, -0.3, 0)
  lamp.add(light)
  return { root, flame, light }
}

/** Песок и галька берега. */
export function sandTex(): THREE.CanvasTexture {
  return canvasTex('volga-sand', 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#9a8a6a'
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 20, 0.25, 0.4)
    for (let i = 0; i < 600; i++) {
      const c = 90 + rnd() * 80
      ctx.fillStyle = `rgba(${c},${c - 8},${c - 20},0.8)`
      ctx.beginPath()
      ctx.ellipse(rnd() * w, rnd() * h, 1 + rnd() * 4, 1 + rnd() * 3, rnd() * 3, 0, Math.PI * 2)
      ctx.fill()
    }
    speckle(ctx, w, h, rnd, 6000, 0.15)
  })
}
