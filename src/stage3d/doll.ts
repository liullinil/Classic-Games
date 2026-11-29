// Лепные куклы — действующие лица объёмных сцен. Каждая кукла вылеплена, как для покадровой съёмки:
// череп, лицо (надбровья, глазницы, нос, губы, уши, морщины), глаза с веками, волосы, усы,
// кисти с пальцами, костюм эпохи с лацканами, карманами и пуговицами, обувь, головной убор.
// Скелет — из суставов; поверх позы идёт живая игра: дыхание, моргание, взгляд, речь, походка.
//
// Кукла стоит на земле в точке (x, z) лицом к зрителю (+Z). Левая сторона куклы — +X.

import * as THREE from 'three'
import { BEAST_PARTS, beastKey, buildBeastPart, type BeastLook, type BeastPart } from './beast-parts'
import type { Kit, Opt } from './kit'
import { polygonize, type MeshData } from './sculpt'
import { PAT, allSpecs, buildPart, coarseSpec, dims, eyeAt, getManner, isSimple, partSpecs, shade, type DollLook, type Dims, type Manner, type PartKind, type PartSpec } from './doll-parts'

export type { DollLook } from './doll-parts'

// ───────────── сетки, материал, кэш ─────────────

const geoCache = new Map<string, THREE.BufferGeometry>()

function toGeometry(m: MeshData, palette: string[]): THREE.BufferGeometry {
  const g = new THREE.BufferGeometry()
  const pal = palette.map((c) => new THREE.Color(c))
  const col = new Float32Array(m.col.length * 3)
  for (let i = 0; i < m.col.length; i++) {
    const c = pal[m.col[i]]
    col[i * 3] = c.r
    col[i * 3 + 1] = c.g
    col[i * 3 + 2] = c.b
  }
  g.setAttribute('position', new THREE.BufferAttribute(m.pos, 3))
  g.setAttribute('normal', new THREE.BufferAttribute(m.nor, 3))
  g.setAttribute('color', new THREE.BufferAttribute(col, 3))
  g.setAttribute('pat', new THREE.BufferAttribute(new Float32Array(m.pat), 1))
  g.setIndex(new THREE.BufferAttribute(m.idx, 1))
  g.computeBoundingSphere()
  return g
}

/** Сетка части куклы: из кэша, а если её ещё нет — вылепить сразу (в этом потоке). */
function partGeometry(look: DollLook, spec: PartSpec): THREE.BufferGeometry {
  let g = geoCache.get(spec.key)
  if (!g) {
    const part = buildPart(look, spec)
    const m = polygonize(part.clay, part.lo, part.hi, part.step)
    if (part.pivot) {
      for (let i = 0; i < m.pos.length; i += 3) {
        m.pos[i] -= part.pivot[0]
        m.pos[i + 1] -= part.pivot[1]
        m.pos[i + 2] -= part.pivot[2]
      }
    }
    g = toGeometry(m, part.clay.palette)
    geoCache.set(spec.key, g)
  }
  return g
}

// ── фоновая лепка ──
// Части лепятся в фоновых потоках. Задания ждут в общей очереди, свободный поток берёт следующее —
// поэтому куклы сцены, которую игрок ждёт прямо сейчас, можно поставить в начало очереди.

interface Job {
  id: number
  key: string
  /** Что отправить потоку: часть куклы или часть животного. */
  msg: { id: number; look: DollLook; spec: PartSpec } | { id: number; key: string; beast: BeastLook; part: BeastPart }
}

let pool: Worker[] | null = null
let jobId = 0
const waiting = new Map<number, (m: MeshData & { key: string; palette: string[] }) => void>()
const inFlight = new Map<string, Promise<void>>()
const queue: Job[] = []
const idle: Worker[] = []

function workers(): Worker[] {
  if (pool) return pool
  pool = []
  try {
    const n = Math.max(1, Math.min(4, (navigator.hardwareConcurrency || 2) - 1))
    for (let i = 0; i < n; i++) {
      const w = new Worker(new URL('./sculpt.worker.ts', import.meta.url), { type: 'module' })
      w.onmessage = (e) => {
        const done = waiting.get(e.data.id)
        waiting.delete(e.data.id)
        done?.(e.data)
        idle.push(w)
        pump()
      }
      pool.push(w)
      idle.push(w)
    }
  } catch {
    pool = []
  }
  return pool
}

function pump(): void {
  while (idle.length && queue.length) {
    const job = queue.shift()!
    idle.pop()!.postMessage(job.msg)
  }
}

/**
 * Заранее вылепить все части кукол в фоновых потоках — пока на экране заставка или прошлая сцена.
 * Потом doll() возьмёт готовые сетки из кэша мгновенно.
 * urgent — эти куклы нужны сейчас: их части встают в начало очереди (и уже ждущие тоже);
 * onProgress(готово, всего) — сколько частей этих кукол уже вылеплено.
 */
export function prepareLooks(
  looks: DollLook[],
  o: { urgent?: boolean; onProgress?: (done: number, total: number) => void; beasts?: BeastLook[] } = {},
): Promise<void> {
  const ws = workers()
  const jobs: Promise<void>[] = []
  const keys = new Set<string>()
  const urgent: Job[] = []
  const want = (key: string, msg: (id: number) => Job['msg'], local: () => void) => {
    if (geoCache.has(key) || keys.has(key)) return
    keys.add(key)
    let p = inFlight.get(key)
    if (!p) {
      if (!ws.length) {
        p = Promise.resolve().then(local)
      } else {
        const id = ++jobId
        p = new Promise<void>((resolve) => {
          waiting.set(id, (m) => {
            geoCache.set(m.key, toGeometry(m, m.palette))
            inFlight.delete(m.key)
            resolve()
          })
        })
        const job: Job = { id, key, msg: msg(id) }
        if (o.urgent) urgent.push(job)
        else queue.push(job)
      }
      inFlight.set(key, p)
    } else if (o.urgent) {
      // уже ждёт в очереди — передвинуть вперёд
      const at = queue.findIndex((j) => j.key === key)
      if (at >= 0) urgent.push(...queue.splice(at, 1))
    }
    jobs.push(p)
  }
  for (const look of looks) for (const spec of allSpecs(look)) want(spec.key, (id) => ({ id, look, spec }), () => void partGeometry(look, spec))
  for (const beast of o.beasts ?? [])
    for (const part of BEAST_PARTS) {
      const key = beastKey(beast, part)
      want(key, (id) => ({ id, key, beast, part }), () => void beastGeometry(beast, part))
    }
  if (urgent.length) queue.unshift(...urgent)
  pump()
  const total = jobs.length
  let done = 0
  o.onProgress?.(0, total)
  for (const p of jobs) void p.then(() => o.onProgress?.(++done, total))
  return Promise.all(jobs).then(() => undefined)
}

/** Все ли части этих кукол (и животных) уже вылеплены. */
export function looksReady(looks: DollLook[], beasts: BeastLook[] = []): boolean {
  return looks.every((l) => allSpecs(l).every((s) => geoCache.has(s.key))) && beasts.every((b) => BEAST_PARTS.every((p) => geoCache.has(beastKey(b, p))))
}

/** Сетка части животного: из кэша, а если её ещё нет — вылепить сразу (в этом потоке). */
export function beastGeometry(look: BeastLook, part: BeastPart): THREE.BufferGeometry {
  const key = beastKey(look, part)
  let g = geoCache.get(key)
  if (!g) {
    const p = buildBeastPart(look, part)
    const m = polygonize(p.clay, p.lo, p.hi, p.step)
    if (p.pivot) for (let i = 0; i < m.pos.length; i += 3) for (let a = 0; a < 3; a++) m.pos[i + a] -= p.pivot[a]
    g = toGeometry(m, p.clay.palette)
    geoCache.set(key, g)
  }
  return g
}

const dollMats = new Map<Manner, THREE.MeshStandardMaterial>()
/**
 * Общий материал всех кукол: цвет — из вершин, узор и блеск — по номеру узора.
 * Манера меняет «вещество»: лак по дереву, матовая краска, гипс.
 */
export function dollMaterial(manner: Manner = getManner()): THREE.MeshStandardMaterial {
  const hit = dollMats.get(manner)
  if (hit) return hit
  const wood = manner === 'wood' || manner === 'puppet' || manner === 'peg'
  const plaster = manner === 'plaster'
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: manner === 'wood' ? 0.42 : manner === 'peg' ? 0.46 : manner === 'puppet' ? 0.58 : manner === 'minimal' ? 0.82 : 0.9, metalness: 0 })
  m.onBeforeCompile = (sh) => {
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float pat;\nvarying float vPat;\nvarying vec3 vObj;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvPat = pat;\nvObj = position;')
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying float vPat;\nvarying vec3 vObj;')
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        float dPat = floor(vPat + 0.5);
        vec3 dO = vObj;
        if (dPat >= 1.0 && dPat <= 4.0) {
          float wv = sin(dO.x * 1500.0) * sin(dO.y * 1500.0) + 0.6 * sin((dO.y + dO.z) * 820.0);
          diffuseColor.rgb *= 1.0 + wv * 0.03;
        }
        if (dPat == 2.0) {
          vec2 gr = dO.xy / 0.0135;
          vec2 cell = floor(gr);
          vec2 f = fract(gr + vec2(0.5 * mod(cell.y, 2.0), 0.0)) - 0.5;
          float star = 1.0 - smoothstep(0.07, 0.15, length(f) * (1.0 + 3.0 * abs(f.x * f.y) * 10.0));
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.97, 0.97, 0.94), star * 0.85);
        }
        if (dPat == 3.0) {
          float a = atan(dO.z, dO.x);
          diffuseColor.rgb *= 0.8 + 0.2 * step(0.45, fract(a * 2.4));
        }
        if (dPat == 5.0) diffuseColor.rgb *= 1.0 + 0.025 * sin(dO.x * 620.0) * sin(dO.y * 570.0) * sin(dO.z * 650.0);
        if (dPat == 7.0) diffuseColor.rgb *= 0.88 + 0.2 * (0.5 + 0.5 * sin(dO.x * 2600.0 + sin(dO.y * 700.0) * 3.0));
        if (dPat == 9.0) diffuseColor.rgb *= 0.85 + 0.25 * fract(sin(dot(floor(dO * 900.0), vec3(12.9898, 78.233, 37.719))) * 43758.5453);
        ${wood ? 'if (dPat != 6.0) diffuseColor.rgb *= 0.93 + 0.07 * sin(dO.y * 260.0 + sin(dO.x * 70.0 + dO.z * 50.0) * 2.5);' : ''}
        ${plaster ? 'if (dPat != 6.0) diffuseColor.rgb = mix(vec3(0.86, 0.83, 0.76), diffuseColor.rgb, 0.1);' : ''}`,
      )
      .replace(
        '#include <roughnessmap_fragment>',
        `#include <roughnessmap_fragment>
        ${wood || plaster ? '' : 'if (dPat == 4.0) roughnessFactor *= 0.45;\n        if (dPat == 5.0) roughnessFactor *= ' + (manner === 'film' ? '0.6' : '0.68') + ';'}
        if (dPat == 6.0) roughnessFactor *= 0.38;
        if (dPat == 8.0) roughnessFactor *= 0.5;`,
      )
      .replace(
        '#include <metalnessmap_fragment>',
        `#include <metalnessmap_fragment>
        if (dPat == 6.0) metalnessFactor = 0.75;
        if (dPat == 4.0) metalnessFactor = 0.12;`,
      )
  }
  m.customProgramCacheKey = () => 'doll-v2-' + manner
  dollMats.set(manner, m)
  return m
}

/** Насколько крупнее голова у куклы в этой манере. */
const HEAD_SCALE: Record<Manner, number> = { detailed: 1, film: 1.3, wood: 1.26, puppet: 1.28, plaster: 1.26, minimal: 1.24, peg: 1 }

const eyeMats = new Map<string, THREE.MeshStandardMaterial>()
/** Глазное яблоко: белок, радужка, зрачок, блик. Радужка смотрит в +Z. */
function eyeMaterial(iris: string, glow?: string, big = false): THREE.MeshStandardMaterial {
  const key = iris + (glow ?? '') + (big ? ':big' : '')
  const hit = eyeMats.get(key)
  if (hit) return hit
  const draw = (emissive: boolean) => {
    const cv = document.createElement('canvas')
    cv.width = 256
    cv.height = 128
    const x = cv.getContext('2d')!
    x.fillStyle = emissive ? '#000000' : '#ece6da'
    x.fillRect(0, 0, 256, 128)
    const cx = 64
    const cy = 64
    const ir = big ? 29 : 21
    const g = x.createRadialGradient(cx, cy, 2, cx, cy, ir)
    g.addColorStop(0, iris)
    g.addColorStop(0.75, iris)
    g.addColorStop(1, emissive ? '#000000' : shade(iris, 0.45))
    x.fillStyle = g
    x.beginPath()
    x.arc(cx, cy, ir, 0, Math.PI * 2)
    x.fill()
    x.fillStyle = '#0d0b09'
    x.beginPath()
    if (glow) x.ellipse(cx, cy, big ? 4.5 : 3.2, big ? 16 : 12, 0, 0, Math.PI * 2)
    else x.arc(cx, cy, big ? 13 : 8.5, 0, Math.PI * 2)
    x.fill()
    if (!emissive) {
      x.fillStyle = 'rgba(255,255,255,0.85)'
      x.beginPath()
      x.arc(cx - (big ? 9 : 6), cy - (big ? 9 : 6), big ? 5 : 3.4, 0, Math.PI * 2)
      x.fill()
    }
    const t = new THREE.CanvasTexture(cv)
    t.colorSpace = THREE.SRGBColorSpace
    return t
  }
  const m = new THREE.MeshStandardMaterial({ map: draw(false), roughness: 0.25, metalness: 0 })
  if (glow) {
    m.emissive = new THREE.Color(glow)
    m.emissiveMap = draw(true)
    m.emissiveIntensity = 1.6
  }
  eyeMats.set(key, m)
  return m
}

/** Сфера с цветом вершин и номером узора — для век и мелочей из общего материала. */
function tinted(g: THREE.BufferGeometry, color: string, pat: number): THREE.BufferGeometry {
  const n = g.attributes.position.count
  const c = new THREE.Color(color)
  const col = new Float32Array(n * 3)
  for (let i = 0; i < n; i++) {
    col[i * 3] = c.r
    col[i * 3 + 1] = c.g
    col[i * 3 + 2] = c.b
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3))
  g.setAttribute('pat', new THREE.BufferAttribute(new Float32Array(n).fill(pat), 1))
  return g
}

// ───────────── поза и игра ─────────────

/** Рука: [вынос вперёд, отведение в сторону, сгиб локтя, разворот], градусы. */
export type Arm = [number, number, number, number?]
/** Нога: [вынос вперёд, отведение, сгиб колена, стопа носком вверх]. */
export type Leg = [number, number, number, number?]

export interface Pose {
  /** Поворот всей фигуры вокруг вертикали (0 — лицом к зрителю, 90 — вправо от зрителя... то есть к +X). */
  turn?: number
  /** Наклон всего тела вбок. */
  lean?: number
  /** Поклон: наклон корпуса вперёд. */
  bow?: number
  /** Поворот корпуса. */
  twist?: number
  /** Голова: [поворот, кивок вниз, наклон набок]. */
  head?: [number, number, number?]
  armL?: Arm
  armR?: Arm
  legL?: Leg
  legR?: Leg
  /** Сидит (на стуле высотой seat) или на корточках. */
  sit?: boolean
  seat?: number
  squat?: boolean
}

/** Готовые положения рук. */
export const ARMS = {
  down: [4, 3.5, 11, 0] as Arm,
  /** Скрещены на груди (вторая рука — crossedB). */
  crossed: [16, -10, 104, -80] as Arm,
  crossedB: [22, -13, 114, -86] as Arm,
  /** Сложены перед собой. */
  front: [16, -12, 60, -34] as Arm,
  /** Прижата к груди. */
  chest: [20, -14, 122, -72] as Arm,
  /** Поднята и машет. */
  wave: [150, 22, 30, 0] as Arm,
  /** Тянется вперёд (с ложкой, с хлебом). */
  reach: [48, -6, 64, -24] as Arm,
  /** На коленях (сидя). */
  lap: [30, 2, 50, -24] as Arm,
  /** За спиной. */
  back: [-18, 6, 40, 30] as Arm,
  /** Рука у полей шляпы. */
  hat: [128, 14, 120, 0] as Arm,
}

interface Tween {
  key: string
  from: number
  to: number
  t0: number
  dur: number
  ease: (t: number) => number
  done?: () => void
}

const D2R = Math.PI / 180
/** С какого расстояния (м) кукла показывается облегчённой. */
const LOD_FAR = 12
const inOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))

type Limb = { a: THREE.Group; b: THREE.Group; c: THREE.Group }

/** Каналы позы (градусы, метры): из них каждый кадр собирается положение суставов. */
const CHANNELS = [
  'turn', 'lean', 'seat', 'bow', 'twist', 'side', 'headY', 'headX', 'headZ',
  'armL0', 'armL1', 'armL2', 'armL3', 'armR0', 'armR1', 'armR2', 'armR3',
  'legL0', 'legL1', 'legL2', 'legL3', 'legR0', 'legR1', 'legR2', 'legR3',
  'talk', 'gazeX', 'gazeY', 'lids', 'brow',
] as const

export class Doll {
  readonly root: THREE.Group
  readonly pelvis: THREE.Group
  readonly torso: THREE.Group
  readonly head: THREE.Group
  readonly armL: Limb
  readonly armR: Limb
  readonly legL: Limb
  readonly legR: Limb
  readonly h: number
  /** Текущие значения каналов. */
  readonly v: Record<string, number> = {}
  /** Покачивание на месте, градусы (нетвёрдо стоит на ногах). */
  sway = 0
  /** Сила дыхания и мелких движений, 0…1. */
  life = 1

  private readonly D: Dims
  private readonly skirts: { g: THREE.Group; side: 1 | -1 }[] = []
  /** Основание куклы-кегли (ног у неё нет): сидя оно уходит вперёд, как ноги, или подол ложится на сиденье. */
  private pegBase: THREE.Object3D | null = null
  /** Долгополая одежда (платье, ряса): сидя подол ложится на сиденье. */
  private pegLong = false
  /** Угол основания, выставленный куклой сама; другой — значит, сцена усаживает её своим способом. */
  private pegAngle = 0
  private pegManual = false
  private readonly eyes: THREE.Mesh[] = []
  private readonly lids: THREE.Mesh[] = []
  private stache: THREE.Object3D | null = null
  private brows: THREE.Object3D | null = null
  /** Условные глаза (бусинки, нарисованные) — моргают сплющиванием. */
  private readonly dots: THREE.Object3D[] = []
  private lidRest = -12
  /** Куколка-кегля переваливается с боку на бок. */
  private waddle = false
  private mouth: THREE.Mesh | null = null
  private hatObj: THREE.Object3D | null = null
  private hatHome = new THREE.Matrix4()
  private tweens: Tween[] = []
  private t = 0
  private seed: number
  private blinkAt = 1
  private blinkUntil = 0
  private sacAt = 0.6
  private sac = new THREE.Vector2()
  private walk: { phase: number; amp: number } = { phase: 0, amp: 0 }
  private moveTo: { x: number; z: number; speed: number; done: () => void } | null = null
  private talkUntil = 0
  private torsoMesh: THREE.Object3D | null = null
  private timers: { at: number; done: () => void }[] = []

  constructor(k: Kit, look: DollLook, x: number, z: number, pose: Pose = {}, o: Opt = {}) {
    const D = dims(look, getManner())
    this.D = D
    this.h = look.h
    this.seed = (x * 7.13 + z * 3.7 + look.h * 11) % 6.28
    this.blinkAt = 0.5 + ((this.seed * 13) % 3)
    const mat = dollMaterial()
    const specs = partSpecs(look)
    const geo = (kind: PartKind, g?: 1 | -1) => {
      const spec = specs.find((s) => s.kind === kind && (g === undefined || s.g === g))
      return spec ? { hi: partGeometry(look, spec), lo: partGeometry(look, coarseSpec(spec)) } : null
    }
    // вблизи — подробная сетка, на общих планах — облегчённая
    const mesh = (pair: { hi: THREE.BufferGeometry; lo: THREE.BufferGeometry } | null, parent: THREE.Object3D, m: THREE.Material = mat) => {
      if (!pair) return null
      const lod = new THREE.LOD()
      for (const [g, far] of [
        [pair.hi, 0],
        [pair.lo, LOD_FAR * D.s],
      ] as const) {
        const ms = new THREE.Mesh(g, m)
        ms.castShadow = true
        ms.receiveShadow = true
        lod.addLevel(ms, far)
      }
      parent.add(lod)
      return lod
    }
    const grp = (parent: THREE.Object3D, px = 0, py = 0, pz = 0, order: THREE.EulerOrder = 'XYZ') => {
      const g = new THREE.Group()
      g.position.set(px, py, pz)
      g.rotation.order = order
      parent.add(g)
      return g
    }

    this.root = k.group(x, 0, z, o)
    this.root.name = 'doll:' + look.id
    this.root.rotation.order = 'YXZ'
    this.pelvis = grp(this.root, 0, D.hipY, 0)
    const pelvisMesh = mesh(geo('pelvis'), this.pelvis)
    if (getManner() === 'peg') {
      this.pegBase = pelvisMesh
      this.pegLong = (look.outfit.len ?? 0) > 0.3 || look.outfit.top === 'dress'
    }
    // ноги
    const leg = (g: 1 | -1): Limb => {
      const a = grp(this.pelvis, g * D.hipX, 0, 0, 'XZY')
      mesh(geo('thigh'), a)
      const b = grp(a, 0, -D.thigh, 0)
      mesh(geo('shin'), b)
      const c = grp(b, 0, -D.shin, 0)
      mesh(geo('foot'), c)
      return { a, b, c }
    }
    this.legL = leg(1)
    this.legR = leg(-1)
    // долгие полы
    for (const g of [1, -1] as const) {
      const sg = geo('skirt', g)
      if (!sg) continue
      const sk = grp(this.pelvis, g * D.hipX, 0, 0)
      mesh(sg, sk)
      this.skirts.push({ g: sk, side: g })
    }
    // корпус
    this.torso = grp(this.pelvis, 0, D.waist, 0, 'YXZ')
    this.torsoMesh = mesh(geo('torso'), this.torso)
    const arm = (g: 1 | -1): Limb => {
      const a = grp(this.torso, g * D.shX, D.shY, -0.012 * D.s, 'XZY')
      mesh(geo('upper'), a)
      const b = grp(a, 0, -D.upper, 0, 'XYZ')
      mesh(geo('fore'), b)
      const c = grp(b, 0, -D.fore, 0.004 * D.s, 'XYZ')
      mesh(geo('hand', g), c)
      return { a, b, c }
    }
    this.armL = arm(1)
    this.armR = arm(-1)
    // голова
    this.head = grp(this.torso, 0, D.headY, 0.01 * D.s, 'YXZ')
    mesh(geo('head'), this.head)
    if (look.brows) {
      const bg = grp(this.head, 0, 0.048 * D.s, 0.09 * D.s)
      mesh(geo('brows'), bg)
      this.brows = bg
    }
    const man = getManner()
    const simpleM = isSimple(man)
    this.head.scale.setScalar(HEAD_SCALE[man])
    this.waddle = man === 'peg'
    const E = eyeAt(D.s)
    if (!simpleM) {
      // настоящие глаза с веками; у «кукольного фильма» — крупнее
      const big = man === 'film' ? 1.4 : 1
      const ex = man === 'film' ? 0.034 * D.s : E.x
      const ez = man === 'film' ? 0.072 * D.s : E.z
      const eyeGeo = new THREE.SphereGeometry(E.r * big, 20, 14) // радужка нарисована там, где u = 0,25, — это +Z
      const lidGeo = tinted(new THREE.SphereGeometry(E.r * big * 1.13, 18, 9, 0, Math.PI * 2, 0, Math.PI * 0.5), look.skin, PAT.skin)
      const eyeM = eyeMaterial(look.eyes?.iris ?? '#5a4a3a', look.eyes?.glow, man === 'film')
      for (const g of [1, -1]) {
        const e = new THREE.Mesh(eyeGeo, eyeM)
        e.position.set(g * ex, E.y, ez)
        e.rotation.order = 'YXZ'
        this.head.add(e)
        this.eyes.push(e)
        const lid = new THREE.Mesh(lidGeo, mat)
        lid.position.copy(e.position)
        lid.castShadow = false
        this.head.add(lid)
        this.lids.push(lid)
      }
      if (man === 'film') this.lidRest = -22
    } else if (man === 'wood' || ((man === 'minimal' || man === 'peg') && look.eyes?.glow)) {
      // глаза-бусинки; у Безенчука — «ярко-желтые, как у кота» (в минимальной манере — только у него)
      const glow = look.eyes?.glow
      const dotM = glow
        ? new THREE.MeshBasicMaterial({ color: new THREE.Color(glow) })
        : new THREE.MeshStandardMaterial({ color: 0x15110e, roughness: 0.2, metalness: 0.1 })
      const dotG = new THREE.SphereGeometry((glow ? (man === 'minimal' ? 0.0098 : 0.0074) : 0.0058) * D.s, 12, 8)
      for (const g of [1, -1]) {
        const dot = new THREE.Mesh(dotG, dotM)
        if (man === 'peg') dot.position.set(g * 0.032 * D.s, 0.044 * D.s, 0.1115 * D.s)
        else dot.position.set(g * 0.03 * D.s, 0.03 * D.s, 0.0865 * D.s)
        dot.scale.z = 0.6
        this.head.add(dot)
        this.dots.push(dot)
      }
    } else if (man === 'puppet') {
      // нарисованное лицо: белки, зрачки, брови, румянец
      const flat = (color: string | number, opacity = 1) => new THREE.MeshBasicMaterial({ color: new THREE.Color(color), transparent: opacity < 1, opacity, depthWrite: opacity >= 1 })
      const glow = look.eyes?.glow
      for (const g of [1, -1]) {
        const eye = new THREE.Group()
        eye.position.set(g * 0.03 * D.s, 0.031 * D.s, 0.0868 * D.s)
        eye.rotation.y = g * 0.32
        this.head.add(eye)
        const white = new THREE.Mesh(new THREE.CircleGeometry(0.0105 * D.s, 20), flat('#f1ead8'))
        white.scale.set(1.3, 0.95, 1)
        eye.add(white)
        const pupil = new THREE.Mesh(new THREE.CircleGeometry(0.0048 * D.s, 16), flat(glow ?? '#17120e'))
        pupil.position.set(-g * 0.0016 * D.s, -0.0005 * D.s, 0.0006 * D.s)
        if (glow) pupil.scale.set(0.55, 1.25, 1)
        eye.add(pupil)
        this.dots.push(eye)
        const brow = new THREE.Mesh(new THREE.PlaneGeometry(0.026 * D.s, 0.0042 * D.s), flat(look.brows ?? '#3a2e25'))
        brow.position.set(g * 0.031 * D.s, 0.05 * D.s, 0.0852 * D.s)
        brow.rotation.set(-0.25, g * 0.3, g * -0.18)
        this.head.add(brow)
        const cheek = new THREE.Mesh(new THREE.CircleGeometry(0.014 * D.s, 20), flat('#d9826e', 0.45))
        cheek.position.set(g * 0.047 * D.s, -0.008 * D.s, 0.079 * D.s)
        cheek.rotation.y = g * 0.62
        this.head.add(cheek)
      }
      if (!look.stache && !look.beard) {
        const lip = new THREE.Mesh(new THREE.PlaneGeometry(0.02 * D.s, 0.0035 * D.s), flat('#8a3a2e'))
        lip.position.set(0, -0.036 * D.s, 0.0905 * D.s)
        this.head.add(lip)
      }
    }
    // рот (виден при разговоре)
    const mouth = new THREE.Mesh(new THREE.CircleGeometry(0.0125 * D.s, 14), new THREE.MeshBasicMaterial({ color: 0x2a0f0b }))
    mouth.position.set(0, -0.0405 * D.s, (simpleM ? 0.0915 : 0.1068) * D.s)
    mouth.scale.set(1, 0.05, 1)
    this.head.add(mouth)
    this.mouth = mouth
    // без лица нет и рта: в разговоре играют голова и усы
    if (man === 'minimal' || man === 'peg') mouth.visible = false
    if (look.stache) {
      const sg = man === 'peg' ? grp(this.head, 0, -0.022 * D.s, 0.104 * D.s) : grp(this.head, 0, -0.027 * D.s, (simpleM ? 0.092 : 0.104) * D.s)
      mesh(geo('stache'), sg)
      this.stache = sg
    }
    if (look.pince) this.pinceNez(look.pince, man === 'peg' ? { x: 0.034, y: 0.042, z: 0.117 } : undefined)
    if (look.hat) {
      const soft = look.hat.type === 'bonnet' || look.hat.type === 'kerchief'
      const ty = look.hat.type
      const pegY = soft ? -0.012 : ty === 'cap' || ty === 'kepka' ? 0.074 : ty === 'cloche' ? 0.058 : 0.088
      const hg = grp(this.head, 0, (man === 'peg' ? pegY : soft ? 0 : look.hat.type === 'cap' ? 0.086 : look.hat.type === 'skufia' ? 0.095 : 0.098) * D.s, -0.004 * D.s)
      if (man === 'peg') hg.scale.setScalar(1.22)
      hg.rotation.x = soft ? 0 : -4 * D2R
      mesh(geo('hat'), hg)
      this.hatObj = hg
      this.hatHome.compose(hg.position, hg.quaternion, hg.scale)
    }

    for (const c of CHANNELS) this.v[c] = 0
    this.set({ armL: ARMS.down, armR: ARMS.down, ...pose })
    k.anim((t, dt) => this.update(t, dt))
    this.update(0, 0)
  }

  private pinceNez(color: string, at?: { x: number; y: number; z: number }): void {
    const s = this.D.s
    const E = at ? { x: at.x * s, y: at.y * s, z: at.z * s - 0.022 * s, r: 0 } : eyeAt(s)
    const gold = new THREE.MeshStandardMaterial({ color: new THREE.Color(color), metalness: 0.85, roughness: 0.3 })
    const glass = new THREE.MeshStandardMaterial({ color: 0xdfeef0, metalness: 0.3, roughness: 0.05, transparent: true, opacity: 0.32 })
    const g = new THREE.Group()
    g.position.set(0, E.y, E.z + 0.022 * s)
    this.head.add(g)
    for (const side of [1, -1]) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.0128 * s, 0.0011 * s, 6, 24), gold)
      ring.position.set(side * E.x, 0, 0)
      g.add(ring)
      const lens = new THREE.Mesh(new THREE.CircleGeometry(0.0128 * s, 20), glass)
      lens.position.copy(ring.position)
      g.add(lens)
    }
    const bridge = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(-0.0185 * s, 0.002 * s, 0), new THREE.Vector3(0, 0.009 * s, 0.009 * s), new THREE.Vector3(0.0185 * s, 0.002 * s, 0)]), 10, 0.0011 * s, 5),
      gold,
    )
    g.add(bridge)
    // шнурок пенсне
    const cord = new THREE.Mesh(
      new THREE.TubeGeometry(
        new THREE.CatmullRomCurve3([new THREE.Vector3(0.044 * s, -0.004 * s, 0), new THREE.Vector3(0.062 * s, -0.05 * s, -0.03 * s), new THREE.Vector3(0.056 * s, -0.12 * s, -0.04 * s), new THREE.Vector3(0.05 * s, -0.17 * s, -0.01 * s)]),
        16,
        0.0008 * s,
        4,
      ),
      new THREE.MeshStandardMaterial({ color: 0x1a1612, roughness: 0.8 }),
    )
    g.add(cord)
  }

  // ── поза ──

  private flat(p: Pose): Record<string, number> {
    const out: Record<string, number> = {}
    if (p.turn !== undefined) out.turn = p.turn
    if (p.lean !== undefined) out.lean = p.lean
    if (p.bow !== undefined) out.bow = p.bow
    if (p.twist !== undefined) out.twist = p.twist
    if (p.head) {
      out.headY = p.head[0]
      out.headX = p.head[1]
      out.headZ = p.head[2] ?? 0
    }
    const put = (key: string, a?: readonly (number | undefined)[]) => {
      if (!a) return
      for (let i = 0; i < 4; i++) out[key + i] = a[i] ?? 0
    }
    put('armL', p.armL)
    put('armR', p.armR)
    if (p.sit) {
      put('legL', p.legL ?? [88, 6, 86, 0])
      put('legR', p.legR ?? [88, 6, 86, 0])
      out.seat = p.seat ?? 0.46
    } else if (p.squat) {
      put('legL', p.legL ?? [112, 16, 150, 0])
      put('legR', p.legR ?? [112, 16, 150, 0])
      out.seat = 0
      if (p.bow === undefined) out.bow = 24
    } else {
      put('legL', p.legL)
      put('legR', p.legR)
      if (p.legL || p.legR || p.sit === false) out.seat = 0
    }
    return out
  }

  /** Мгновенно принять позу. */
  set(p: Pose): this {
    for (const [k, val] of Object.entries(this.flat(p))) {
      this.tweens = this.tweens.filter((t) => t.key !== k)
      this.v[k] = val
    }
    return this
  }

  /** Плавно перейти в позу. */
  pose(p: Pose, dur = 0.6, ease = inOut): Promise<void> {
    const f = this.flat(p)
    return this.to(f, dur, ease)
  }

  /** Плавно изменить каналы. */
  to(vals: Record<string, number>, dur: number, ease = inOut): Promise<void> {
    return new Promise((resolve) => {
      const keys = Object.keys(vals)
      keys.forEach((k, i) => {
        this.tweens = this.tweens.filter((t) => t.key !== k)
        this.tweens.push({ key: k, from: this.v[k] ?? 0, to: vals[k], t0: this.t, dur: Math.max(0.001, dur), ease, done: i === keys.length - 1 ? resolve : undefined })
      })
      if (!keys.length) resolve()
    })
  }

  /** Говорить dur секунд: шевелятся рот и усы, голова чуть кивает. */
  say(dur: number): void {
    this.talkUntil = this.t + dur
  }

  /** Подождать по часам сцены. */
  wait(sec: number): Promise<void> {
    return new Promise((done) => this.timers.push({ at: this.t + sec, done }))
  }

  /** Перевести взгляд (градусы: вправо-влево, вверх-вниз от прямого). */
  gaze(x: number, y = 0, dur = 0.25): void {
    void this.to({ gazeX: x, gazeY: y }, dur)
  }

  /** Снять головной убор рукой side ('L' | 'R') — он остаётся в руке — или надеть обратно. */
  hat(off: boolean, side: 'L' | 'R' = 'R'): void {
    const h = this.hatObj
    if (!h) return
    this.root.updateMatrixWorld(true)
    if (off) {
      const hand = side === 'L' ? this.armL.c : this.armR.c
      hand.add(h)
      // убор — в пальцах: тульей к ладони
      h.position.set((side === 'L' ? -1 : 1) * 0.02 * this.D.s, -0.09 * this.D.s, 0.03 * this.D.s)
      h.rotation.set(0, 0, (side === 'L' ? -1 : 1) * 1.45)
    } else {
      this.head.add(h)
      this.hatHome.decompose(h.position, h.quaternion, h.scale)
    }
  }

  /** Мгновенно переставить куклу (и прервать ходьбу). */
  place(x: number, z: number, turn?: number): this {
    this.moveTo = null
    this.walk.amp = 0
    this.root.position.set(x, this.root.position.y, z)
    if (turn !== undefined) this.v.turn = turn
    return this
  }

  /** Дойти до точки (x, z) — кукла поворачивается и идёт, переставляя ноги. */
  walkTo(x: number, z: number, speed = 1.1): Promise<void> {
    return new Promise((done) => {
      const dx = x - this.root.position.x
      const dz = z - this.root.position.z
      if (Math.hypot(dx, dz) < 0.02) return done()
      this.v.turn = (Math.atan2(dx, dz) * 180) / Math.PI
      this.moveTo = { x, z, speed, done }
    })
  }

  // ── кадр ──

  update(t: number, dt: number): void {
    this.t = t
    if (this.timers.length) {
      const due = this.timers.filter((x) => x.at <= t)
      if (due.length) {
        this.timers = this.timers.filter((x) => x.at > t)
        for (const x of due) x.done()
      }
    }
    this.tweens = this.tweens.filter((tw) => {
      const p = Math.min(1, (t - tw.t0) / tw.dur)
      this.v[tw.key] = tw.from + (tw.to - tw.from) * tw.ease(p)
      if (p >= 1) tw.done?.()
      return p < 1
    })
    const v = this.v
    const D = this.D
    const life = this.life

    // перемещение
    let moving = false
    const mv = this.moveTo
    if (mv && dt > 0) {
      const p = this.root.position
      const dx = mv.x - p.x
      const dz = mv.z - p.z
      const dist = Math.hypot(dx, dz)
      const step = Math.min(dist, mv.speed * dt * clamp(this.walk.amp * 1.5, 0.15, 1))
      if (dist < 0.01) {
        this.moveTo = null
        mv.done()
      } else {
        p.x += (dx / dist) * step
        p.z += (dz / dist) * step
        moving = true
        this.walk.phase += step / (D.s * 1.32)
      }
    }
    this.walk.amp += ((moving ? 1 : 0) - this.walk.amp) * Math.min(1, dt * 5)
    const wa = this.walk.amp
    const ph = this.walk.phase * Math.PI * 2

    // корень
    this.root.rotation.y = v.turn * D2R
    this.root.rotation.z = -(v.lean + (this.sway ? (Math.sin(t * 0.9 + this.seed) + Math.sin(t * 0.37) * 0.6) * this.sway : 0)) * D2R

    // ноги: поза плюс шаг (фаза шага считается от пройденного пути — ступни не скользят)
    const legs: [Limb, string, number][] = [
      [this.legL, 'legL', 0],
      [this.legR, 'legR', Math.PI],
    ]
    let reach = 0
    for (const [limb, key, off] of legs) {
      let fwd = v[key + '0']
      let knee = v[key + '2']
      let foot = v[key + '3']
      if (wa > 0.001) {
        const s = Math.sin(ph + off)
        const c = Math.cos(ph + off) // > 0 — нога в переносе, < 0 — опорная
        fwd += wa * 23 * s
        knee += wa * (c > 0 ? 6 + 56 * Math.pow(c, 1.4) : 6 * Math.max(0, s))
        foot += wa * (c > 0 ? 8 * c : -16 * Math.max(0, -s - 0.35))
      }
      limb.a.rotation.set(-fwd * D2R, 0, (key === 'legL' ? 1 : -1) * v[key + '1'] * D2R)
      limb.b.rotation.x = knee * D2R
      // стопа держится параллельно земле, если не велено иное
      limb.c.rotation.x = (fwd - knee - foot) * D2R
      reach = Math.max(reach, D.thigh * Math.cos(fwd * D2R) + D.shin * Math.cos((fwd - knee) * D2R))
    }
    const breath = Math.sin(t * 1.55 + this.seed)
    // таз: на стуле — на высоте сиденья; стоя — так, чтобы опорная ступня касалась земли
    const pelvisY = v.seat > 0.05 ? v.seat + 0.085 * D.s : D.ankle + reach
    this.pelvis.position.set(Math.sin(t * 0.31 + this.seed) * 0.006 * life * (1 - wa), pelvisY, 0)
    if (this.pegBase && !this.pegManual) {
      // кегля сидит (seat — высота опоры: стул, подоконник, край стола, земля). Иначе основание во весь рост
      // уходит сквозь сиденье и пол. Брюки — основание уходит вперёд и вниз, как ноги сидящего (на высоком —
      // свешиваются, на земле — вытянуты); долгополая одежда — подол ложится на сиденье.
      const b = this.pegBase
      if (Math.abs(b.rotation.x - this.pegAngle) > 1e-6) this.pegManual = true
      else {
        let ang = 0
        let sy = 1
        let py = 0
        if (v.seat > 0.05) {
          if (this.pegLong) {
            const top = 0.07 * D.s
            sy = Math.min(1, (top + 0.085 * D.s) / (top + D.hipY))
            py = top * (1 - sy)
          } else {
            ang = Math.acos(Math.min(0.9, Math.max(0.17, pelvisY / D.hipY)))
            sy = 0.88
          }
        }
        b.rotation.x = this.pegAngle = -ang
        b.scale.y = sy
        b.position.y = py
      }
    }
    this.pelvis.rotation.y = wa * Math.sin(ph) * 5 * D2R
    this.pelvis.rotation.z = (Math.sin(t * 0.31 + this.seed) * 0.6 * life * (1 - wa) + wa * Math.cos(ph) * (this.waddle ? 7 : 2.5)) * D2R

    // полы — за ногами
    for (const sk of this.skirts) {
      const limb = sk.side === 1 ? this.legL : this.legR
      sk.g.rotation.x = limb.a.rotation.x * 0.55
      sk.g.rotation.z = limb.a.rotation.z * 0.5
    }

    // корпус
    this.torso.rotation.set((v.bow + wa * 4 + breath * 0.6 * life) * D2R, (v.twist - wa * Math.sin(ph) * 6) * D2R, v.side * D2R)
    if (this.torsoMesh) {
      const sc = 1 + breath * 0.009 * life
      this.torsoMesh.scale.set(1 + (sc - 1) * 0.5, 1, sc)
    }

    // руки
    const arms: [Limb, string, number][] = [
      [this.armL, 'armL', 1],
      [this.armR, 'armR', -1],
    ]
    for (const [limb, key, g] of arms) {
      let fwd = v[key + '0']
      let bend = v[key + '2']
      const busy = Math.min(1, Math.abs(fwd) / 40 + Math.abs(bend) / 90)
      if (wa > 0.001) {
        const s = Math.sin(ph + (g === 1 ? Math.PI : 0))
        fwd += wa * 20 * s * (1 - busy)
        bend += wa * (10 + 12 * Math.max(0, s)) * (1 - busy)
      }
      fwd += Math.sin(t * 1.55 + this.seed + g) * 1.2 * life * (1 - wa)
      limb.a.rotation.set(-fwd * D2R, v[key + '3'] * g * D2R, g * v[key + '1'] * D2R)
      limb.b.rotation.set(-bend * D2R, 0, 0)
    }

    // голова: поза, мелкие движения, речь
    v.talk += ((t < this.talkUntil ? 1 : 0) - v.talk) * Math.min(1, dt * 12)
    const talk = v.talk
    const nodT = talk > 0.02 ? Math.sin(t * 7.1) * 1.6 * talk : 0
    this.head.rotation.set(
      (v.headX + Math.sin(t * 0.73 + this.seed * 2) * 1.1 * life + nodT - breath * 0.4 * life - wa * 3) * D2R,
      (v.headY + Math.sin(t * 0.41 + this.seed) * 1.6 * life) * D2R,
      (v.headZ + Math.sin(t * 0.53 + this.seed * 3) * 0.8 * life) * D2R,
    )

    // глаза: взгляд и мелкие скачки
    if (t > this.sacAt) {
      this.sacAt = t + 0.7 + ((this.seed * 31 + t * 17) % 2.3)
      this.sac.set(((t * 97.1 + this.seed) % 1) * 10 - 5, ((t * 51.7 + this.seed) % 1) * 6 - 3)
    }
    for (const e of this.eyes) e.rotation.set((-v.gazeY - this.sac.y) * D2R, (v.gazeX + this.sac.x) * D2R, 0)
    // моргание
    if (t > this.blinkAt) {
      this.blinkUntil = t + 0.13
      this.blinkAt = t + 2 + ((this.seed * 7 + t * 3.3) % 4)
    }
    const closed = Math.max(v.lids, t < this.blinkUntil ? 1 : 0)
    for (const lid of this.lids) lid.rotation.x = (this.lidRest + closed * (92 - this.lidRest) - v.gazeY * 0.4) * D2R
    for (const dot of this.dots) dot.scale.y = closed > 0.5 ? 0.12 : 1
    // речь: рот, усы
    if (this.mouth) this.mouth.scale.y = 0.05 + talk * (0.35 + 0.45 * Math.abs(Math.sin(t * 13.3)))
    if (this.stache) this.stache.rotation.x = talk * Math.sin(t * 14) * 0.08
    // брови: подняты (v.brow > 0) или сведены; в разговоре чуть играют
    if (this.brows) {
      this.brows.position.y = (0.048 + (v.brow + talk * 0.3 * Math.max(0, Math.sin(t * 2.3))) * 0.0045) * D.s
      this.brows.rotation.x = -v.brow * 0.05
    }
  }
}

/** Вылепить и поставить куклу. */
export function doll(k: Kit, look: DollLook, x: number, z: number, pose: Pose = {}, o: Opt = {}): Doll {
  return new Doll(k, look, x, z, pose, o)
}

/** Заранее вылепить части (например, пока показывается заставка). */
export function prepareDoll(look: DollLook): void {
  void look
}
