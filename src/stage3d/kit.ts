// Набор декоратора: из чего собираются объёмные сцены.
// Единицы — метры; Y — вверх, X — вправо, зритель смотрит из +Z в сторону −Z.
// У «стоящих» тел (box, cyl) координата y — это НИЗ тела.

import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { ensureDrawn, prng, softDisc, type Rnd } from './textures'

export type Flags = Record<string, string>
export type V3 = [number, number, number]

export interface Opt {
  rx?: number
  ry?: number
  rz?: number
  parent?: THREE.Object3D
  cast?: boolean
  receive?: boolean
}

interface Effect {
  dur: number
  run: (p: number) => void
}

export interface MatOpt {
  rough?: number
  metal?: number
  map?: THREE.Texture
  emissive?: string
  emissiveIntensity?: number
  transparent?: boolean
  opacity?: number
  side?: THREE.Side
  flat?: boolean
}

const deg = (d: number) => (d * Math.PI) / 180

const avgCache = new WeakMap<object, string>()
/** Средний цвет фактуры — для «бумажной» манеры, где фактуры заменяются гладкой краской. */
function avgColor(map: THREE.Texture): string {
  ensureDrawn(map)
  const img = map.image as HTMLCanvasElement
  const hit = avgCache.get(img)
  if (hit) return hit
  const c = document.createElement('canvas')
  c.width = c.height = 1
  const ctx = c.getContext('2d')!
  ctx.drawImage(img, 0, 0, 1, 1)
  const d = ctx.getImageData(0, 0, 1, 1).data
  const hex = '#' + [d[0], d[1], d[2]].map((v) => v.toString(16).padStart(2, '0')).join('')
  avgCache.set(img, hex)
  return hex
}

export class Kit {
  readonly root = new THREE.Group()
  /** Что показывать при каких флагах сценария. */
  readonly conds: { test: (f: Flags) => boolean; obj: THREE.Object3D }[] = []
  /** Постоянные движения: маятник, дым, мерцание. */
  readonly anims: ((t: number, dt: number) => void)[] = []
  /** Разовые эффекты по тегу # fx. */
  readonly effects = new Map<string, Effect[]>()
  /** Реакция на время суток: лампы, светящиеся окна. */
  readonly timed: ((time: string, lit: boolean) => void)[] = []
  /** Реакция на флаги (помимо показа/скрытия). */
  readonly flagHooks: ((f: Flags) => void)[] = []
  /** Кто в сцене говорит репликами романа: номер говорящего → куклы (шевелят губами и усами). */
  readonly talkers = new Map<string, { say(sec: number): void }[]>()
  /** Материалы, которые красятся в цвет неба (лужи, стёкла). */
  readonly skyMats: THREE.MeshBasicMaterial[] = []
  readonly rnd: Rnd
  /** «Бумажная» декорация: гладкая краска вместо фактур. */
  readonly flat: boolean

  private mats = new Map<string, THREE.MeshStandardMaterial>()

  constructor(seed = 1, opts: { flat?: boolean } = {}) {
    this.rnd = prng(seed)
    this.flat = !!opts.flat
  }

  // ───────────── материалы ─────────────

  mat(color: string, o: MatOpt = {}): THREE.MeshStandardMaterial {
    const key = o.map || o.emissive || o.transparent ? '' : `${color}:${o.rough ?? 0.9}:${o.metal ?? 0}:${o.side ?? 0}:${o.flat ? 1 : 0}`
    const hit = key ? this.mats.get(key) : undefined
    if (hit) return hit
    const m = new THREE.MeshStandardMaterial({
      color: new THREE.Color(color),
      roughness: o.rough ?? 0.9,
      metalness: o.metal ?? 0,
      map: o.map ?? null,
      emissive: new THREE.Color(o.emissive ?? '#000000'),
      emissiveIntensity: o.emissiveIntensity ?? 1,
      transparent: o.transparent ?? false,
      opacity: o.opacity ?? 1,
      side: o.side ?? THREE.FrontSide,
      flatShading: o.flat ?? false,
    })
    if (key) this.mats.set(key, m)
    return m
  }

  /** Материал с фактурой; tile — сколько метров занимает один повтор рисунка. */
  tex(map: THREE.Texture, tile: [number, number] | null = null, o: MatOpt = {}): THREE.MeshStandardMaterial {
    if (this.flat) return this.mat(avgColor(map), { rough: 1 })
    let t = map
    if (tile) {
      t = map.clone()
      t.wrapS = t.wrapT = THREE.RepeatWrapping
      t.repeat.set(1 / tile[0], 1 / tile[1])
      t.needsUpdate = true
    }
    return this.mat('#ffffff', { ...o, map: t })
  }

  /** Материал с фактурой для тел с развёрткой 0…1 (брус, плоскость): nx, ny — число повторов. */
  texN(map: THREE.Texture, nx: number, ny: number, o: MatOpt = {}): THREE.MeshStandardMaterial {
    if (this.flat) return this.mat(avgColor(map), { rough: 1 })
    const t = map.clone()
    t.wrapS = t.wrapT = THREE.RepeatWrapping
    t.repeat.set(nx, ny)
    t.needsUpdate = true
    return this.mat('#ffffff', { ...o, map: t })
  }

  /** Самосветящаяся краска без теней (небо, огни, блики). */
  glow(color: string, opacity = 1, map?: THREE.Texture): THREE.MeshBasicMaterial {
    return new THREE.MeshBasicMaterial({
      color: new THREE.Color(color),
      transparent: opacity < 1 || !!map,
      opacity,
      map: map ?? null,
      fog: false,
      depthWrite: opacity >= 1 && !map,
      toneMapped: false,
    })
  }

  // ───────────── тела ─────────────

  private place<T extends THREE.Object3D>(obj: T, x: number, y: number, z: number, o: Opt): T {
    obj.position.set(x, y, z)
    if (o.rx) obj.rotation.x = deg(o.rx)
    if (o.ry) obj.rotation.y = deg(o.ry)
    if (o.rz) obj.rotation.z = deg(o.rz)
    if (obj instanceof THREE.Mesh) {
      obj.castShadow = o.cast ?? true
      obj.receiveShadow = o.receive ?? true
    }
    ;(o.parent ?? this.root).add(obj)
    return obj
  }

  group(x = 0, y = 0, z = 0, o: Opt = {}): THREE.Group {
    return this.place(new THREE.Group(), x, y, z, o)
  }

  /** Счётчик брусьев: у каждого свой «усад» (см. box). */
  private boxN = 0

  /**
   * Брус. y — низ.
   * Брусья, сложенные встык, часто выходят гранями в одну плоскость (угол стены, косяк в проёме,
   * обои на стене), и такие грани мерцают. Поэтому каждый брус чуть ужат — всякий раз на свою
   * величину, доли миллиметра: совпавшие грани расходятся, а глазу разницы не видно.
   */
  box(w: number, h: number, d: number, m: THREE.Material, x: number, y: number, z: number, o: Opt = {}): THREE.Mesh {
    const e = 0.0003 + ((this.boxN++ * 0.6180339887) % 1) * 0.0006
    const g = new THREE.BoxGeometry(Math.max(w * 0.5, w - e), Math.max(h * 0.5, h - e), Math.max(d * 0.5, d - e))
    g.translate(0, h / 2, 0)
    return this.place(new THREE.Mesh(g, m), x, y, z, o)
  }

  /** Цилиндр или усечённый конус. y — низ. */
  cyl(rTop: number, rBot: number, h: number, m: THREE.Material, x: number, y: number, z: number, o: Opt & { seg?: number } = {}): THREE.Mesh {
    const g = new THREE.CylinderGeometry(rTop, rBot, h, o.seg ?? 14)
    g.translate(0, h / 2, 0)
    return this.place(new THREE.Mesh(g, m), x, y, z, o)
  }

  /** Шар (или эллипсоид через scale). x, y, z — центр. */
  ball(r: number, m: THREE.Material, x: number, y: number, z: number, o: Opt & { scale?: V3; seg?: number } = {}): THREE.Mesh {
    const mesh = this.place(new THREE.Mesh(new THREE.SphereGeometry(r, o.seg ?? 16, o.seg ? Math.round(o.seg * 0.75) : 12), m), x, y, z, o)
    if (o.scale) mesh.scale.set(...o.scale)
    return mesh
  }

  /** Плоскость лицом к зрителю. x, y, z — центр. */
  plane(w: number, h: number, m: THREE.Material, x: number, y: number, z: number, o: Opt = {}): THREE.Mesh {
    return this.place(new THREE.Mesh(new THREE.PlaneGeometry(w, h), m), x, y, z, { cast: false, ...o })
  }

  /** Плоский контур (точки в плоскости XY), выдавленный на глубину d в сторону −Z. */
  extrude(pts: [number, number][], d: number, m: THREE.Material, x: number, y: number, z: number, o: Opt & { holes?: [number, number][][]; bevel?: number } = {}): THREE.Mesh {
    const shape = new THREE.Shape(pts.map(([px, py]) => new THREE.Vector2(px, py)))
    for (const hole of o.holes ?? []) shape.holes.push(new THREE.Path(hole.map(([px, py]) => new THREE.Vector2(px, py))))
    const g = new THREE.ExtrudeGeometry(shape, {
      depth: d,
      bevelEnabled: !!o.bevel,
      bevelSize: o.bevel ?? 0,
      bevelThickness: o.bevel ?? 0,
      bevelSegments: 2,
      curveSegments: 10,
    })
    g.translate(0, 0, -d)
    return this.place(new THREE.Mesh(g, m), x, y, z, o)
  }

  /** Трубка по точкам: гнутые ножки, провода, ветки. */
  tube(pts: V3[], r: number, m: THREE.Material, o: Opt & { seg?: number } = {}): THREE.Mesh {
    const curve = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)))
    return this.place(new THREE.Mesh(new THREE.TubeGeometry(curve, o.seg ?? Math.max(8, pts.length * 6), r, 7, false), m), 0, 0, 0, o)
  }

  /** Тело вращения: вазы, абажуры, точёные ножки. Профиль — пары [радиус, высота]. */
  lathe(profile: [number, number][], m: THREE.Material, x: number, y: number, z: number, o: Opt = {}): THREE.Mesh {
    const g = new THREE.LatheGeometry(profile.map(([r, h]) => new THREE.Vector2(r, h)), 18)
    return this.place(new THREE.Mesh(g, m), x, y, z, o)
  }

  /**
   * Слить все неподвижные тела группы в одну сетку на материал — чтобы тысяча досок
   * рисовалась одним вызовом. Применять только к группам, которые не анимируются по частям.
   */
  bake(grp: THREE.Object3D): void {
    grp.updateMatrixWorld(true)
    const inv = new THREE.Matrix4().copy(grp.matrixWorld).invert()
    const byMat = new Map<THREE.Material, { geoms: THREE.BufferGeometry[]; cast: boolean; receive: boolean }>()
    const dead: THREE.Mesh[] = []
    grp.traverse((o) => {
      if (!(o instanceof THREE.Mesh) || Array.isArray(o.material)) return
      // размноженные копии (InstancedMesh) не сливаем: слитая — это одна копия вместо всех
      if ((o as THREE.InstancedMesh).isInstancedMesh) return
      const mat = o.material as THREE.Material
      if (mat.transparent || !(mat instanceof THREE.MeshStandardMaterial)) return
      const g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone()
      g.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv, o.matrixWorld))
      for (const name of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(name)) g.deleteAttribute(name)
      const slot = byMat.get(mat) ?? { geoms: [], cast: false, receive: false }
      slot.geoms.push(g)
      slot.cast ||= o.castShadow
      slot.receive ||= o.receiveShadow
      byMat.set(mat, slot)
      dead.push(o)
    })
    for (const m of dead) {
      // потомков-не-сетки (свет, спрайты) сохраняем
      for (const child of [...m.children]) if (!(child instanceof THREE.Mesh) && !(child instanceof THREE.Group)) grp.attach(child)
      m.geometry.dispose()
    }
    for (const m of dead) m.removeFromParent()
    for (const [mat, slot] of byMat) {
      const merged = mergeGeometries(slot.geoms, false)
      for (const g of slot.geoms) g.dispose()
      if (!merged) continue
      const mesh = new THREE.Mesh(merged, mat)
      mesh.castShadow = slot.cast
      mesh.receiveShadow = slot.receive
      grp.add(mesh)
    }
  }

  // ───────────── поведение ─────────────

  /** Показывать объект только при условии на флаги сценария. */
  when(test: (f: Flags) => boolean, obj: THREE.Object3D): THREE.Object3D {
    this.conds.push({ test, obj })
    return obj
  }

  /** Отметить куклу как говорящую за героя id (в сцене может быть несколько — например, три «нимфа»). */
  talker(id: string, who: { say(sec: number): void }): void {
    const list = this.talkers.get(id) ?? []
    list.push(who)
    this.talkers.set(id, list)
  }

  anim(fn: (t: number, dt: number) => void): void {
    this.anims.push(fn)
  }

  /** Разовый эффект: run(p) вызывается с p от 0 до 1 в течение dur секунд. */
  fx(name: string, dur: number, run: (p: number) => void): void {
    const list = this.effects.get(name) ?? []
    list.push({ dur, run })
    this.effects.set(name, list)
  }

  /** Лампа: горит только в указанное время суток (или всегда, если times не задан). */
  lamp(x: number, y: number, z: number, color: string, power: number, dist: number, times?: string[], parent?: THREE.Object3D): THREE.PointLight {
    const light = new THREE.PointLight(new THREE.Color(color), power, dist, 1.6)
    light.position.set(x, y, z)
    ;(parent ?? this.root).add(light)
    this.timed.push((time) => {
      light.intensity = !times || times.includes(time) ? power : 0
    })
    return light
  }

  /** Светящееся окно: тёплый прямоугольник, который «включается» вечером. */
  litPane(w: number, h: number, x: number, y: number, z: number, times: string[], o: Opt & { color?: string } = {}): THREE.Mesh {
    const m = this.glow(o.color ?? '#f2c261', 0.92)
    const mesh = this.plane(w, h, m, x, y, z, o)
    this.timed.push((time) => {
      mesh.visible = times.includes(time)
    })
    return mesh
  }

  /** Лужа: отражает небо. */
  puddle(x: number, z: number, rx: number, rz: number, y = 0.012): THREE.Mesh {
    const m = new THREE.MeshBasicMaterial({ color: 0x8899aa, transparent: true, opacity: 0.82 })
    this.skyMats.push(m)
    const g = new THREE.CircleGeometry(1, 28)
    const pos = g.attributes.position
    for (let i = 1; i < pos.count; i++) {
      const k = 0.8 + this.rnd() * 0.36
      pos.setXY(i, pos.getX(i) * k, pos.getY(i) * k)
    }
    const mesh = new THREE.Mesh(g, m)
    mesh.rotation.x = -Math.PI / 2
    mesh.scale.set(rx, rz, 1)
    mesh.position.set(x, y, z)
    mesh.receiveShadow = false
    this.root.add(mesh)
    return mesh
  }

  /** Клуб дыма или тумана: полупрозрачная плашка, всегда лицом к зрителю. */
  puff(color: string, size: number, x: number, y: number, z: number, opacity = 0.5, parent?: THREE.Object3D): THREE.Sprite {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDisc(color), transparent: true, opacity, depthWrite: false, fog: true }))
    s.scale.set(size, size, 1)
    s.position.set(x, y, z)
    ;(parent ?? this.root).add(s)
    return s
  }
}

// ───────────── готовые детали ─────────────

/** Стена с проёмами: контур w×h, отверстия — [x, y, ширина, высота] от левого нижнего угла. */
export function wall(
  k: Kit,
  w: number,
  h: number,
  m: THREE.Material,
  x: number,
  y: number,
  z: number,
  holes: [number, number, number, number][] = [],
  o: Opt & { thick?: number; top?: [number, number][] } = {},
): THREE.Mesh {
  const outline: [number, number][] = o.top ? [[0, 0], [w, 0], ...o.top] : [[0, 0], [w, 0], [w, h], [0, h]]
  const hs = holes.map(([hx, hy, hw, hh]) => [[hx, hy], [hx, hy + hh], [hx + hw, hy + hh], [hx + hw, hy]] as [number, number][])
  return k.extrude(outline, o.thick ?? 0.3, m, x, y, z, { ...o, holes: hs })
}

/** Двускатная крыша, конёк вдоль фасада (ось X). x — левый край, y — низ ската, z — передняя кромка стены. */
export function roof(k: Kit, w: number, d: number, rise: number, m: THREE.Material, x: number, y: number, z: number, o: Opt & { over?: number; thick?: number; sag?: number } = {}): THREE.Group {
  const over = o.over ?? 0.45
  const grp = k.group(x, y, z, o)
  const half = d / 2 + over
  const len = Math.hypot(half, rise)
  const ang = (Math.atan2(rise, half) * 180) / Math.PI
  const t = o.thick ?? 0.1
  // передний скат
  const front = k.box(w + over * 2, t, len, m, w / 2, 0, 0, { parent: grp })
  front.geometry.translate(0, 0, -len / 2)
  front.position.set(w / 2, 0, over)
  front.rotation.x = deg(ang)
  // задний скат
  const back = k.box(w + over * 2, t, len, m, w / 2, 0, 0, { parent: grp })
  back.geometry.translate(0, 0, len / 2)
  back.position.set(w / 2, 0, -d - over)
  back.rotation.x = deg(-ang)
  if (o.sag) grp.rotation.z = deg(o.sag)
  return grp
}

/** Окно: рама с переплётом, стекло, подоконник. x, y — левый нижний угол проёма; z — плоскость стены. */
export function windowUnit(
  k: Kit,
  w: number,
  h: number,
  x: number,
  y: number,
  z: number,
  o: Opt & { frame?: THREE.Material; glass?: THREE.Material | null; cols?: number; rows?: number; depth?: number; sill?: boolean; bar?: number } = {},
): THREE.Group {
  const grp = k.group(x, y, z, o)
  const f = o.frame ?? k.mat('#e8dfc8')
  const b = o.bar ?? 0.07
  const d = o.depth ?? 0.1
  k.box(w + b * 2, b, d, f, w / 2, -b, 0, { parent: grp })
  k.box(w + b * 2, b, d, f, w / 2, h, 0, { parent: grp })
  k.box(b, h, d, f, -b / 2, 0, 0, { parent: grp })
  k.box(b, h, d, f, w + b / 2, 0, 0, { parent: grp })
  const cols = o.cols ?? 2
  const rows = o.rows ?? 2
  for (let i = 1; i < cols; i++) k.box(b * 0.7, h, d * 0.7, f, (w / cols) * i, 0, 0, { parent: grp })
  for (let i = 1; i < rows; i++) k.box(w, b * 0.7, d * 0.7, f, w / 2, (h / rows) * i - b * 0.35, 0, { parent: grp })
  if (o.sill ?? true) k.box(w + b * 4, b * 0.8, d * 2.2, f, w / 2, -b * 1.8, d * 0.5, { parent: grp })
  if (o.glass !== null) {
    const glass = o.glass ?? k.mat('#2c3a40', { rough: 0.25, metal: 0.3, transparent: true, opacity: 0.55 })
    k.plane(w, h, glass, w / 2, h / 2, -d * 0.3, { parent: grp })
  }
  return grp
}

/** Забор из штакетника или сплошных досок между x0 и x1. */
export function fence(k: Kit, x0: number, x1: number, z: number, h: number, m: THREE.Material, o: { gap?: number; plank?: number; jitter?: number } = {}): THREE.Group {
  const grp = k.group(0, 0, z)
  const pw = o.plank ?? 0.16
  const gap = o.gap ?? 0.03
  for (let x = x0; x < x1; x += pw + gap) {
    const hh = h * (1 - (o.jitter ?? 0.08) * k.rnd())
    k.box(pw, hh, 0.035, m, x + pw / 2, 0, 0, { parent: grp, rz: (k.rnd() - 0.5) * 3 })
  }
  k.box(x1 - x0, 0.09, 0.05, m, (x0 + x1) / 2, h * 0.28, -0.04, { parent: grp })
  k.box(x1 - x0, 0.09, 0.05, m, (x0 + x1) / 2, h * 0.74, -0.04, { parent: grp })
  k.bake(grp)
  return grp
}

/** Голое весеннее дерево. */
export function tree(k: Kit, x: number, z: number, h: number, color = '#3a2e25', seed = 1): THREE.Group {
  const rnd = prng(seed * 7919)
  const m = k.mat(color, { rough: 1 })
  const grp = k.group(x, 0, z)
  const branch = (parent: THREE.Object3D, len: number, r: number, depth: number) => {
    const g = new THREE.CylinderGeometry(r * 0.62, r, len, 6)
    g.translate(0, len / 2, 0)
    const mesh = new THREE.Mesh(g, m)
    mesh.castShadow = true
    parent.add(mesh)
    if (depth <= 0) return mesh
    const n = depth > 2 ? 2 : 2 + Math.floor(rnd() * 2)
    for (let i = 0; i < n; i++) {
      const holder = new THREE.Group()
      holder.position.y = len * (0.55 + rnd() * 0.45)
      holder.rotation.z = (rnd() - 0.5) * 1.5
      holder.rotation.x = (rnd() - 0.5) * 1.1
      holder.rotation.y = rnd() * 6.28
      mesh.add(holder)
      branch(holder, len * (0.56 + rnd() * 0.22), r * 0.6, depth - 1)
    }
    return mesh
  }
  branch(grp, h * 0.42, h * 0.028, 4)
  k.bake(grp)
  return grp
}

/** Телеграфный столб с траверсой. */
export function pole(k: Kit, x: number, z: number, h = 8): THREE.Group {
  const m = k.mat('#3b3129', { rough: 1 })
  const grp = k.group(x, 0, z)
  k.cyl(0.09, 0.13, h, m, 0, 0, 0, { parent: grp, rz: 1.2 })
  k.box(1.5, 0.1, 0.1, m, 0, h - 0.7, 0, { parent: grp })
  k.box(1.1, 0.1, 0.1, m, 0, h - 1.2, 0, { parent: grp })
  for (const dx of [-0.65, -0.3, 0.3, 0.65]) k.cyl(0.035, 0.045, 0.14, k.mat('#d8d2c2'), dx, h - 0.6, 0, { parent: grp, cast: false })
  return grp
}

/** Провод, провисающий между двумя точками. */
export function wire(k: Kit, a: V3, b: V3, sag = 0.5): THREE.Line {
  const pts: THREE.Vector3[] = []
  for (let i = 0; i <= 16; i++) {
    const t = i / 16
    pts.push(new THREE.Vector3(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - Math.sin(t * Math.PI) * sag, a[2] + (b[2] - a[2]) * t))
  }
  const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: 0x241d18 }))
  k.root.add(line)
  return line
}

/** Гроб. Стоит на узком конце; h — высота. */
export function coffin(k: Kit, h: number, m: THREE.Material, x: number, y: number, z: number, o: Opt & { trim?: THREE.Material; depth?: number } = {}): THREE.Group {
  const s = h / 2
  const pts: [number, number][] = [
    [-0.2 * s, 0],
    [0.2 * s, 0],
    [0.4 * s, 1.5 * s],
    [0.22 * s, 2 * s],
    [-0.22 * s, 2 * s],
    [-0.4 * s, 1.5 * s],
  ]
  const grp = k.group(x, y, z, o)
  const d = o.depth ?? 0.32 * s
  k.extrude(pts, d, m, 0, 0, 0, { parent: grp, bevel: 0.012 })
  if (o.trim) {
    const inner = pts.map(([px, py]) => [px * 0.66, 0.12 * s + py * 0.84] as [number, number])
    k.extrude(inner, 0.02, o.trim, 0, 0, 0.035, { parent: grp, cast: false })
    k.extrude(
      inner.map(([px, py]) => [px * 0.86, 0.06 * s + py * 0.94] as [number, number]),
      0.02,
      m,
      0,
      0,
      0.045,
      { parent: grp, cast: false },
    )
  }
  return grp
}

/** Комья травы и бурьян по переднему краю. */
export function weeds(k: Kit, x0: number, x1: number, z: number, n: number, color = '#4a4630', h = 0.5): void {
  const m = k.mat(color, { rough: 1, side: THREE.DoubleSide })
  const grp = k.group()
  for (let i = 0; i < n; i++) {
    const x = x0 + k.rnd() * (x1 - x0)
    const hh = h * (0.4 + k.rnd())
    const g = new THREE.ConeGeometry(0.03 + k.rnd() * 0.03, hh, 4)
    g.translate(0, hh / 2, 0)
    const mesh = new THREE.Mesh(g, m)
    mesh.position.set(x, 0, z + (k.rnd() - 0.5) * 0.8)
    mesh.rotation.z = (k.rnd() - 0.5) * 0.7
    mesh.rotation.x = (k.rnd() - 0.5) * 0.5
    mesh.castShadow = true
    grp.add(mesh)
  }
  k.bake(grp)
}
