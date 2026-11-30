// Шахматы главы XXXIV «Междупланетный шахматный конгресс»: доски и фигуры копиями (сеанс на тридцати досках —
// двенадцать InstancedMesh на все фигуры), рукописная афиша сеанса, картонная вывеска «Шахклуб четырех коней»,
// фотографии беговых лошадей, лист с записью ходов — и «единственный глаз» одноглазого с повязкой на другом.
//
// Доска: поля a…h — вдоль своей +X, горизонтали 1…8 — к своей −Z (белые — со стороны +Z). turn — поворот доски
// вокруг вертикали, градусы (как у кукол: 0 — белые к зрителю).

import * as THREE from 'three'
import type { Doll } from '../../../../src/stage3d/doll'
import type { Kit } from '../../../../src/stage3d/kit'
import { canvasTex, speckle, stains } from '../../../../src/stage3d/textures'

const D2R = Math.PI / 180
const SERIF = "'Old Standard TT', Georgia, serif"
export const HAND = "'Old Standard TT', Georgia, serif"

// ───────────── силуэт коня ─────────────

/** Конь в профиль (смотрит влево) в квадрате s×s с левым верхним углом (x, y). */
export function knightPath(ctx: CanvasRenderingContext2D, x: number, y: number, s: number): void {
  const p = (u: number, v: number): [number, number] => [x + u * s, y + v * s]
  ctx.beginPath()
  ctx.moveTo(...p(0.16, 1.0))
  ctx.lineTo(...p(0.86, 1.0))
  ctx.lineTo(...p(0.86, 0.9))
  ctx.quadraticCurveTo(...p(0.88, 0.55), ...p(0.74, 0.3))
  ctx.quadraticCurveTo(...p(0.66, 0.12), ...p(0.56, 0.08))
  ctx.lineTo(...p(0.56, -0.02))
  ctx.lineTo(...p(0.47, 0.07))
  ctx.quadraticCurveTo(...p(0.3, 0.1), ...p(0.2, 0.3))
  ctx.quadraticCurveTo(...p(0.08, 0.42), ...p(0.12, 0.5))
  ctx.quadraticCurveTo(...p(0.18, 0.56), ...p(0.3, 0.5))
  ctx.quadraticCurveTo(...p(0.44, 0.5), ...p(0.46, 0.56))
  ctx.quadraticCurveTo(...p(0.34, 0.7), ...p(0.32, 0.9))
  ctx.lineTo(...p(0.16, 0.9))
  ctx.closePath()
}

/** Контур коня для выдавливания: единичная высота, смотрит в −X. */
const KNIGHT_2D: [number, number][] = (() => {
  const out: [number, number][] = []
  const pts: [number, number][] = [
    [0.86, 0.0],
    [0.88, 0.45],
    [0.74, 0.7],
    [0.64, 0.86],
    [0.56, 0.92],
    [0.56, 1.02],
    [0.47, 0.93],
    [0.33, 0.88],
    [0.22, 0.73],
    [0.1, 0.6],
    [0.11, 0.5],
    [0.18, 0.44],
    [0.3, 0.5],
    [0.42, 0.48],
    [0.46, 0.44],
    [0.36, 0.3],
    [0.32, 0.0],
  ]
  for (const [u, v] of pts) out.push([u - 0.5, v])
  return out
})()

// ───────────── фигуры ─────────────

export type PieceKind = 'p' | 'r' | 'n' | 'b' | 'q' | 'k'

/** Профили точёных фигур: [радиус, высота] в долях поля. */
const PROFILE: Record<Exclude<PieceKind, 'n'>, [number, number][]> = {
  p: [[0, 0], [0.34, 0], [0.34, 0.08], [0.27, 0.14], [0.19, 0.24], [0.12, 0.46], [0.2, 0.51], [0.12, 0.57], [0.19, 0.66], [0.21, 0.77], [0.17, 0.89], [0.08, 0.97], [0, 0.99]],
  r: [[0, 0], [0.36, 0], [0.36, 0.09], [0.28, 0.16], [0.21, 0.3], [0.19, 0.76], [0.27, 0.82], [0.29, 1.06], [0.21, 1.06], [0.21, 0.98], [0, 0.98]],
  b: [[0, 0], [0.35, 0], [0.35, 0.08], [0.27, 0.15], [0.17, 0.3], [0.12, 0.72], [0.21, 0.78], [0.13, 0.84], [0.19, 0.96], [0.19, 1.12], [0.12, 1.25], [0.05, 1.3], [0.07, 1.36], [0, 1.41]],
  q: [[0, 0], [0.38, 0], [0.38, 0.09], [0.29, 0.17], [0.18, 0.36], [0.12, 0.96], [0.23, 1.03], [0.14, 1.09], [0.19, 1.21], [0.26, 1.43], [0.19, 1.49], [0.06, 1.53], [0.08, 1.59], [0, 1.62]],
  k: [[0, 0], [0.4, 0], [0.4, 0.09], [0.3, 0.17], [0.19, 0.37], [0.13, 1.06], [0.24, 1.13], [0.15, 1.19], [0.21, 1.33], [0.25, 1.5], [0.11, 1.56], [0, 1.57]],
}

const geoCache = new Map<string, THREE.BufferGeometry>()

/** Сетка фигуры для поля размером 1 (стоит на y = 0). */
export function pieceGeo(kind: PieceKind): THREE.BufferGeometry {
  const hit = geoCache.get(kind)
  if (hit) return hit
  let g: THREE.BufferGeometry
  if (kind === 'n') {
    const base = new THREE.LatheGeometry(
      [[0, 0], [0.36, 0], [0.36, 0.09], [0.27, 0.16], [0.24, 0.25], [0, 0.25]].map(([r, h]) => new THREE.Vector2(r, h)),
      12,
    )
    const shape = new THREE.Shape(KNIGHT_2D.map(([u, v]) => new THREE.Vector2(u * 0.62, v * 1.02)))
    const head = new THREE.ExtrudeGeometry(shape, { depth: 0.22, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 1, curveSegments: 4 })
    head.translate(0, 0.22, -0.11)
    g = merge([base.toNonIndexed(), head.index ? head.toNonIndexed() : head])
  } else {
    const lathe = new THREE.LatheGeometry(PROFILE[kind].map(([r, h]) => new THREE.Vector2(r, h)), 12).toNonIndexed()
    if (kind === 'k') {
      const a = new THREE.BoxGeometry(0.07, 0.26, 0.07).translate(0, 1.68, 0).toNonIndexed()
      const b = new THREE.BoxGeometry(0.2, 0.07, 0.07).translate(0, 1.7, 0).toNonIndexed()
      g = merge([lathe, a, b])
    } else if (kind === 'r') {
      // зубцы ладьи
      const parts = [lathe]
      for (let i = 0; i < 4; i++) {
        const t = new THREE.BoxGeometry(0.1, 0.09, 0.1).translate(Math.cos((i * Math.PI) / 2) * 0.22, 1.1, Math.sin((i * Math.PI) / 2) * 0.22).toNonIndexed()
        parts.push(t)
      }
      g = merge(parts)
    } else g = lathe
  }
  g.computeVertexNormals()
  geoCache.set(kind, g)
  return g
}

function merge(list: THREE.BufferGeometry[]): THREE.BufferGeometry {
  let n = 0
  for (const g of list) n += g.attributes.position.count
  const pos = new Float32Array(n * 3)
  let o = 0
  for (const g of list) {
    pos.set(g.attributes.position.array as Float32Array, o)
    o += g.attributes.position.count * 3
  }
  const out = new THREE.BufferGeometry()
  out.setAttribute('position', new THREE.BufferAttribute(pos, 3))
  return out
}

/** Материалы фигур: белые — самшит, чёрные — эбонит; доска — фактурой. */
export interface ChessMats {
  white: THREE.MeshStandardMaterial
  black: THREE.MeshStandardMaterial
  board: THREE.MeshStandardMaterial
  frame: THREE.MeshStandardMaterial
}

export function chessMats(k: Kit, o: { malachite?: boolean } = {}): ChessMats {
  return {
    white: k.mat('#eadcbc', { rough: 0.38 }),
    black: k.mat('#2a1d16', { rough: 0.34 }),
    board: k.mat('#ffffff', { map: o.malachite ? malachiteBoardTex() : boardTex(), rough: o.malachite ? 0.25 : 0.55, metal: o.malachite ? 0.1 : 0 }),
    frame: k.mat(o.malachite ? '#b89a52' : '#4a3020', { rough: o.malachite ? 0.3 : 0.6, metal: o.malachite ? 0.7 : 0 }),
  }
}

/** Доска 8×8 с рамкой и буквами полей. */
export function boardTex(): THREE.CanvasTexture {
  return canvasTex('ch34-board', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#3e2818'
    ctx.fillRect(0, 0, w, h)
    const m = 12
    const q = (w - m * 2) / 8
    for (let f = 0; f < 8; f++)
      for (let r = 0; r < 8; r++) {
        const dark = (f + r) % 2 === 0
        ctx.fillStyle = dark ? '#6e4a2c' : '#d8bf92'
        ctx.fillRect(m + f * q, m + (7 - r) * q, q + 0.5, q + 0.5)
        // волокна
        for (let i = 0; i < 3; i++) {
          ctx.fillStyle = dark ? 'rgba(30,16,6,0.18)' : 'rgba(120,80,40,0.12)'
          ctx.fillRect(m + f * q, m + (7 - r) * q + rnd() * q, q, 1)
        }
      }
    ctx.fillStyle = '#d8bf92'
    ctx.font = `600 8px ${SERIF}`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    for (let f = 0; f < 8; f++) ctx.fillText('abcdefgh'[f], m + f * q + q / 2, h - m / 2)
    speckle(ctx, w, h, rnd, 500, 0.08)
  })
}

/** «…играли в шахматы на инкрустированных малахитом досках» — малахит с золотыми полями. */
export function malachiteBoardTex(): THREE.CanvasTexture {
  return canvasTex('ch34-malachite', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#b8954a'
    ctx.fillRect(0, 0, w, h)
    const m = 12
    const q = (w - m * 2) / 8
    for (let f = 0; f < 8; f++)
      for (let r = 0; r < 8; r++) {
        const x = m + f * q
        const y = m + (7 - r) * q
        if ((f + r) % 2 === 0) {
          ctx.fillStyle = '#1f6a4a'
          ctx.fillRect(x, y, q + 0.5, q + 0.5)
          // кольца малахита
          ctx.save()
          ctx.beginPath()
          ctx.rect(x, y, q, q)
          ctx.clip()
          const cx = x + rnd() * q
          const cy = y + rnd() * q
          for (let i = 0; i < 9; i++) {
            ctx.strokeStyle = i % 2 ? 'rgba(10,50,30,0.7)' : 'rgba(90,190,140,0.55)'
            ctx.lineWidth = 1.2
            ctx.beginPath()
            ctx.ellipse(cx, cy, 2 + i * 3.4, 1.5 + i * 2.6, rnd(), 0, Math.PI * 2)
            ctx.stroke()
          }
          ctx.restore()
        } else {
          ctx.fillStyle = '#e8dcc0'
          ctx.fillRect(x, y, q + 0.5, q + 0.5)
        }
      }
    ctx.strokeStyle = '#e8c870'
    ctx.lineWidth = 2
    ctx.strokeRect(m - 1, m - 1, w - m * 2 + 2, h - m * 2 + 2)
  })
}

// ───────────── сеанс: доски и фигуры копиями ─────────────

export interface BoardSpot {
  x: number
  y: number
  z: number
  /** Поворот доски, градусы: 0 — белые к +Z. */
  turn: number
}

interface Piece {
  board: number
  kind: PieceKind
  white: boolean
  /** Начальное поле: f 0…7 (a…h), r 0…7 (1…8). */
  f0: number
  r0: number
  f: number
  r: number
  alive: boolean
  down: boolean
  mesh: THREE.InstancedMesh
  slot: number
  /** Подъём над доской (фигура в руке), м. */
  lift: number
}

const BACK: PieceKind[] = ['r', 'n', 'b', 'q', 'k', 'b', 'n', 'r']

const _m = new THREE.Matrix4()
const _q = new THREE.Quaternion()
const _e = new THREE.Euler()
const _p = new THREE.Vector3()
const _s = new THREE.Vector3()

/**
 * Тридцать досок с фигурами: доски — копиями одной (рамка и поле), фигуры — по копии на вид и цвет.
 * sq — размер поля (м). Каждой фигуре можно сменить поле, убрать её с доски, уронить короля.
 */
export class ChessSet {
  readonly group: THREE.Group
  readonly spots: BoardSpot[]
  readonly sq: number
  private pieces: Piece[] = []
  private byBoard: Piece[][] = []
  private meshes: THREE.InstancedMesh[] = []
  private dirty = new Set<THREE.InstancedMesh>()

  constructor(k: Kit, spots: BoardSpot[], M: ChessMats, o: { sq?: number; parent?: THREE.Object3D; frame?: boolean } = {}) {
    this.spots = spots
    this.sq = o.sq ?? 0.05
    this.group = k.group(0, 0, 0, { parent: o.parent })
    const sq = this.sq
    const W = sq * 8 + sq * 0.5
    // доски: рамка (брусок) и поле (плоскость с фактурой) — копиями
    const frameG = new THREE.BoxGeometry(W, sq * 0.36, W).translate(0, sq * 0.18, 0)
    const topG = new THREE.PlaneGeometry(W - sq * 0.08, W - sq * 0.08).rotateX(-Math.PI / 2).translate(0, sq * 0.36 + 0.0015, 0)
    const frames = new THREE.InstancedMesh(frameG, M.frame, spots.length)
    const tops = new THREE.InstancedMesh(topG, M.board, spots.length)
    spots.forEach((b, i) => {
      _e.set(0, b.turn * D2R, 0)
      _q.setFromEuler(_e)
      _m.compose(_p.set(b.x, b.y, b.z), _q, _s.setScalar(1))
      frames.setMatrixAt(i, _m)
      tops.setMatrixAt(i, _m)
    })
    for (const im of [frames, tops]) {
      im.castShadow = im === frames
      im.receiveShadow = true
      im.computeBoundingSphere()
      this.group.add(im)
    }
    // фигуры
    const count: Record<PieceKind, number> = { p: 8, r: 2, n: 2, b: 2, q: 1, k: 1 }
    const mk = new Map<string, THREE.InstancedMesh>()
    const slots = new Map<string, number>()
    for (const kind of ['p', 'r', 'n', 'b', 'q', 'k'] as PieceKind[])
      for (const white of [true, false]) {
        const im = new THREE.InstancedMesh(pieceGeo(kind), white ? M.white : M.black, count[kind] * spots.length)
        im.castShadow = true
        im.receiveShadow = true
        im.frustumCulled = false
        this.group.add(im)
        mk.set(kind + white, im)
        slots.set(kind + white, 0)
        this.meshes.push(im)
      }
    spots.forEach((_b, bi) => {
      const list: Piece[] = []
      const add = (kind: PieceKind, white: boolean, f: number, r: number) => {
        const key = kind + white
        const slot = slots.get(key)!
        slots.set(key, slot + 1)
        const pc: Piece = { board: bi, kind, white, f0: f, r0: r, f, r, alive: true, down: false, mesh: mk.get(key)!, slot, lift: 0 }
        this.pieces.push(pc)
        list.push(pc)
      }
      for (let f = 0; f < 8; f++) {
        add(BACK[f], true, f, 0)
        add('p', true, f, 1)
        add('p', false, f, 6)
        add(BACK[f], false, f, 7)
      }
      this.byBoard.push(list)
    })
    for (const pc of this.pieces) this.write(pc)
    this.flush()
  }

  /** Мировая точка поля (f, r) на доске b. */
  at(b: number, f: number, r: number, out = new THREE.Vector3()): THREE.Vector3 {
    const s = this.spots[b]
    const lx = (f - 3.5) * this.sq
    const lz = (3.5 - r) * this.sq
    const c = Math.cos(s.turn * D2R)
    const sn = Math.sin(s.turn * D2R)
    return out.set(s.x + lx * c + lz * sn, s.y + this.sq * 0.36, s.z - lx * sn + lz * c)
  }

  private write(pc: Piece): void {
    const s = this.spots[pc.board]
    this.at(pc.board, pc.f, pc.r, _p)
    _p.y += pc.lift
    const facing = pc.white ? 180 : 0
    if (pc.down) {
      // поверженный король лежит на доске
      _e.set(0, (s.turn + facing) * D2R, 90 * D2R, 'YXZ')
      _p.y += this.sq * 0.3
    } else _e.set(0, (s.turn + facing + (pc.kind === 'n' ? 90 : 0)) * D2R, 0, 'YXZ')
    _q.setFromEuler(_e)
    _m.compose(_p, _q, _s.setScalar(pc.alive ? this.sq : 0.00001))
    pc.mesh.setMatrixAt(pc.slot, _m)
    this.dirty.add(pc.mesh)
  }

  private flush(): void {
    for (const im of this.dirty) im.instanceMatrix.needsUpdate = true
    this.dirty.clear()
  }

  /** Фигура на поле (f, r) доски b (или null). */
  find(b: number, f: number, r: number): Piece | null {
    return this.byBoard[b].find((p) => p.alive && Math.round(p.f) === f && Math.round(p.r) === r) ?? null
  }

  /** Вернуть все доски в начальную расстановку. */
  reset(): void {
    for (const pc of this.pieces) {
      pc.f = pc.f0
      pc.r = pc.r0
      pc.alive = true
      pc.down = false
      pc.lift = 0
      this.write(pc)
    }
    this.flush()
  }

  /** Поставить фигуру с поля (f, r) на (f2, r2): p — доля пути (для плавного переноса), фигура приподнята. */
  move(b: number, f: number, r: number, f2: number, r2: number, p = 1): void {
    const pc = this.byBoard[b].find((x) => x.alive && x.f0 === f && x.r0 === r) ?? this.find(b, f, r)
    if (!pc) return
    pc.f = f + (f2 - f) * p
    pc.r = r + (r2 - r) * p
    pc.lift = Math.sin(Math.min(1, p) * Math.PI) * this.sq * 0.9
    this.write(pc)
    this.flush()
  }

  /** Убрать (или вернуть) фигуру, стоящую изначально на (f0, r0). */
  take(b: number, f0: number, r0: number, gone = true): void {
    const pc = this.byBoard[b].find((x) => x.f0 === f0 && x.r0 === r0)
    if (!pc) return
    pc.alive = !gone
    this.write(pc)
    this.flush()
  }

  /** Партия на доске b проиграна гроссмейстером: белый король лежит. */
  kingDown(b: number, down = true): void {
    const pc = this.byBoard[b].find((x) => x.kind === 'k' && x.white)
    if (!pc) return
    pc.down = down
    this.write(pc)
    this.flush()
  }

  /**
   * Гроссмейстер «жертвовал пешки, тяжелые и легкие фигуры направо и налево»: на доске b остаётся доля keep
   * белых фигур (короли не трогаются); у чёрных убывает вдвое меньше.
   */
  thin(b: number, keep: number): void {
    this.byBoard[b].forEach((pc, i) => {
      if (pc.kind === 'k') return
      const h = ((i * 37 + b * 11) % 100) / 100
      pc.alive = pc.white ? h < keep : h < 0.5 + keep / 2
      this.write(pc)
    })
    this.flush()
  }
}

// ───────────── афиша, вывеска, фотографии ─────────────

/** Рукописная афиша сеанса: строки — дословно по роману; заглавие — киноварью. */
export function afishaTex(): THREE.CanvasTexture {
  return canvasTex('ch34-afisha', 384, 560, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#ece2c8'
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 5, 0.12, 0.2)
    const ink = '#1c1712'
    const red = '#b8281c'
    const line = (t: string, y: number, px: number, o: { color?: string; align?: CanvasTextAlign; italic?: boolean; weight?: number } = {}) => {
      ctx.font = `${o.italic ?? true ? 'italic ' : ''}${o.weight ?? 600} ${px}px ${HAND}`
      ctx.fillStyle = o.color ?? ink
      ctx.textAlign = o.align ?? 'center'
      ctx.textBaseline = 'middle'
      const x = o.align === 'right' ? w - 26 : o.align === 'left' ? 26 : w / 2
      const mw = w - 40
      const tw = ctx.measureText(t).width
      ctx.save()
      ctx.translate(x, y)
      ctx.rotate((rnd() - 0.5) * 0.02)
      if (tw > mw) ctx.scale(mw / tw, 1)
      ctx.fillText(t, 0, 0)
      ctx.restore()
    }
    line('22 июня 1927 г.', 30, 17, { align: 'right' })
    line('В помещении клуба «Картонажник»', 66, 21)
    line('состоится', 96, 19)
    line('лекция на тему:', 124, 19)
    line('«Плодотворная', 166, 36, { color: red, weight: 700 })
    line('дебютная идея»', 206, 36, { color: red, weight: 700 })
    line('и', 238, 18)
    line('сеанс одновременной игры в шахматы', 268, 21)
    line('на 160 досках', 308, 34, { color: red, weight: 700 })
    line('гроссмейстера (старший мастер)', 346, 21)
    line('О. Бендера', 384, 38, { weight: 700 })
    line('Все приходят со своими досками.', 424, 19)
    line('Плата за игру — 50 коп. Плата за вход — 20 коп.', 456, 16)
    line('Начало ровно в 6 час. вечера', 486, 19)
    line('Администрация К. Михельсон.', 528, 17, { align: 'right' })
    // подтёки клейстера
    for (let i = 0; i < 6; i++) {
      ctx.fillStyle = `rgba(255,250,230,${0.1 + rnd() * 0.12})`
      ctx.fillRect(rnd() * w, 0, 3 + rnd() * 6, h * (0.2 + rnd() * 0.5))
    }
    speckle(ctx, w, h, rnd, 1600, 0.08)
  })
}

/**
 * «Гроссмейстер собственноручно, пользуясь уроками «Скрябина», художественно выполнил на листе картона вывеску
 * с четырьмя конями и соответствующей надписью». draft — недописанная (два коня и половина надписи).
 */
export function fourKnightsTex(draft = false): THREE.CanvasTexture {
  return canvasTex(`ch34-4kon${draft ? '-draft' : ''}`, 512, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#a89070'
    ctx.fillRect(0, 0, w, h)
    // гофра картона и пятна
    for (let x = 0; x < w; x += 5) {
      ctx.fillStyle = `rgba(60,40,20,${0.04 + rnd() * 0.04})`
      ctx.fillRect(x, 0, 2, h)
    }
    stains(ctx, w, h, rnd, 8, 0.16, 0.3)
    const n = draft ? 2 : 4
    for (let i = 0; i < n; i++) {
      const s = 78
      const x = 34 + i * 116
      ctx.save()
      // кони смотрят друг на друга попарно
      if (i % 2 === 1) {
        ctx.translate(x + s, 0)
        ctx.scale(-1, 1)
        knightPath(ctx, 0, 30, s)
      } else knightPath(ctx, x, 30, s)
      ctx.fillStyle = i % 2 ? '#efe6d0' : '#1c1712'
      ctx.fill()
      ctx.lineWidth = 3
      ctx.strokeStyle = '#1c1712'
      ctx.stroke()
      ctx.restore()
    }
    ctx.fillStyle = '#b8281c'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.font = `700 36px 'Oswald Variable', 'Oswald', 'Arial Narrow', sans-serif`
    const t = draft ? 'ШАХКЛУБ ЧЕТ' : 'ШАХКЛУБ ЧЕТЫРЕХ КОНЕЙ'
    ctx.fillText(t, draft ? w * 0.32 : w / 2, 158)
    ctx.font = `italic 600 18px ${HAND}`
    ctx.fillStyle = '#1c1712'
    if (!draft) ctx.fillText('гор. Васюки', w / 2, 200)
    // мазки кисти по краю
    ctx.strokeStyle = 'rgba(28,23,18,0.5)'
    ctx.lineWidth = 6
    ctx.strokeRect(8, 8, w - 16, h - 16)
    speckle(ctx, w, h, rnd, 900, 0.1)
  })
}

/** «Шахсекция» — прежняя бумажная табличка над столом. */
export function sekciyaTex(): THREE.CanvasTexture {
  return canvasTex('ch34-sekciya', 256, 96, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#e4dac0'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#2a2420'
    ctx.font = `italic 700 34px ${HAND}`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText('Шахсекция', w / 2, h / 2)
    stains(ctx, w, h, rnd, 4, 0.2, 0.2)
    speckle(ctx, w, h, rnd, 400, 0.08)
  })
}

/** «На стенах висели фотографии беговых лошадей» — рысак в беговой качалке, наездник, номер и кличка. */
export function trotterTex(i: number): THREE.CanvasTexture {
  const names = ['Крепыш', 'Барчук', 'Удалой', 'Лесок', 'Петушок', 'Гранит']
  return canvasTex(`ch34-trotter-${i}`, 192, 144, (ctx, w, h, rnd) => {
    const g = ctx.createLinearGradient(0, 0, 0, h)
    g.addColorStop(0, '#d8ccb0')
    g.addColorStop(1, '#a89878')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    // беговая дорожка
    ctx.fillStyle = '#8a7a60'
    ctx.fillRect(0, h * 0.74, w, h * 0.26)
    const dark = '#33261b'
    ctx.fillStyle = dark
    ctx.strokeStyle = dark
    const dir = i % 2 ? -1 : 1
    ctx.save()
    ctx.translate(w / 2 + dir * 8, h * 0.74)
    ctx.scale(dir * 0.92, 0.92)
    // рысак: туловище, грудь и круп, шея с головой, хвост по ветру
    ctx.beginPath()
    ctx.moveTo(-34, -40)
    ctx.bezierCurveTo(-30, -56, 14, -54, 26, -46)
    ctx.bezierCurveTo(36, -40, 34, -26, 24, -24)
    ctx.bezierCurveTo(10, -22, -20, -22, -30, -26)
    ctx.closePath()
    ctx.fill()
    ctx.beginPath()
    ctx.moveTo(-26, -44)
    ctx.bezierCurveTo(-36, -60, -44, -72, -50, -78)
    ctx.lineTo(-54, -84)
    ctx.lineTo(-56, -78)
    ctx.bezierCurveTo(-64, -74, -70, -66, -72, -60)
    ctx.lineTo(-66, -56)
    ctx.bezierCurveTo(-58, -60, -50, -60, -44, -52)
    ctx.bezierCurveTo(-40, -44, -38, -36, -32, -30)
    ctx.closePath()
    ctx.fill()
    ctx.beginPath()
    ctx.moveTo(30, -42)
    ctx.bezierCurveTo(44, -40, 50, -30, 56, -22)
    ctx.lineTo(52, -20)
    ctx.bezierCurveTo(46, -28, 40, -34, 30, -36)
    ctx.fill()
    // ноги рысью: диагональные пары
    ctx.lineCap = 'round'
    const leg = (x: number, y: number, k1: number, k2: number) => {
      ctx.lineWidth = 4.2
      ctx.beginPath()
      ctx.moveTo(x, y)
      const kx = x + Math.sin(k1) * 15
      const ky = y + Math.cos(k1) * 15
      ctx.lineTo(kx, ky)
      ctx.lineWidth = 3
      ctx.lineTo(kx + Math.sin(k2) * 15, ky + Math.cos(k2) * 15)
      ctx.stroke()
    }
    leg(-24, -26, -0.7, 0.4)
    leg(-16, -26, 0.25, 0.05)
    leg(16, -27, 0.5, -0.2)
    leg(22, -27, -0.15, 0.7)
    // беговая качалка: колесо, оглобли, наездник с вожжами
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.arc(58, -15, 15, 0, Math.PI * 2)
    ctx.stroke()
    for (let a = 0; a < 6; a++) {
      ctx.beginPath()
      ctx.moveTo(58, -15)
      ctx.lineTo(58 + Math.cos(a) * 15, -15 + Math.sin(a) * 15)
      ctx.stroke()
    }
    ctx.beginPath()
    ctx.moveTo(-18, -36)
    ctx.lineTo(60, -24)
    ctx.stroke()
    ctx.beginPath()
    ctx.ellipse(62, -40, 7, 13, 0.25, 0, Math.PI * 2)
    ctx.fill()
    ctx.beginPath()
    ctx.arc(60, -58, 6, 0, Math.PI * 2)
    ctx.fill()
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.moveTo(56, -44)
    ctx.lineTo(-52, -66)
    ctx.stroke()
    ctx.restore()
    ctx.fillStyle = '#efe6d0'
    ctx.fillRect(0, h - 20, w, 20)
    ctx.fillStyle = '#2a2420'
    ctx.font = `italic 600 13px ${HAND}`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(`«${names[i % names.length]}» · 2.${12 + i * 3}`, w / 2, h - 10)
    // старое серебро снимка
    stains(ctx, w, h, rnd, 6, 0.25, 0.3)
    speckle(ctx, w, h, rnd, 900, 0.12)
  })
}

/** «У меня все ходы записаны!» — листок с записью партии одноглазого. */
export function movesTex(): THREE.CanvasTexture {
  return canvasTex('ch34-moves', 160, 220, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#ece6d4'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = 'rgba(60,80,120,0.35)'
    for (let y = 26; y < h; y += 14) {
      ctx.beginPath()
      ctx.moveTo(6, y)
      ctx.lineTo(w - 6, y)
      ctx.stroke()
    }
    ctx.fillStyle = '#1c1915'
    ctx.font = `italic 600 11px ${HAND}`
    ctx.textBaseline = 'alphabetic'
    const moves = ['e2-e4  e7-e5', 'Кg1-f3  d7-d6', 'Сf1-c4  Кb8-c6', 'd2-d4  Сc8-g4', 'Фd1-d3  Кg8-f6', 'Кb1-c3  Сf8-e7', 'Сc4×f7+  Кр×f7', 'Кf3-g5+  Крg8', 'Фd3-c4+  d6-d5', '…']
    moves.forEach((m, i) => ctx.fillText(`${i + 1}. ${m}`, 10, 22 + i * 14))
    stains(ctx, w, h, rnd, 4, 0.18, 0.2)
  })
}

// ───────────── единственный глаз одноглазого ─────────────

export interface OneEye {
  eye: THREE.Group
  white: THREE.Mesh
  glow: THREE.Sprite
  /** «Единственный глаз… раскрылся до пределов, дозволенных природой»: 0 — обычно, 1 — во всю ширь. */
  wide(v: number): void
  /** «Единственное его око сверкало в ночи, как маяк»: сила сияния 0…1. */
  shine(v: number): void
}

function eyeGlowTex(): THREE.CanvasTexture {
  return canvasTex('ch34-eye-glow', 128, 128, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2)
    g.addColorStop(0, 'rgba(255,252,236,1)')
    g.addColorStop(0.12, 'rgba(255,246,210,0.9)')
    g.addColorStop(0.4, 'rgba(255,236,180,0.25)')
    g.addColorStop(1, 'rgba(255,236,180,0)')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    // лучи маяка
    ctx.strokeStyle = 'rgba(255,248,220,0.5)'
    ctx.lineWidth = 2
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 4
      ctx.beginPath()
      ctx.moveTo(w / 2 - Math.cos(a) * w * 0.48, h / 2 - Math.sin(a) * h * 0.48)
      ctx.lineTo(w / 2 + Math.cos(a) * w * 0.48, h / 2 + Math.sin(a) * h * 0.48)
      ctx.stroke()
    }
  })
}

/**
 * Одноглазый: на правом (от него) глазу — чёрная повязка с тесёмкой через голову, на левом — единственный глаз-бусина.
 * Точёная голова-шар: центр (0; 0,03·s; 0,004·s) от шеи, радиус 0,112·s (s = рост / 1,75).
 */
export function oneEye(k: Kit, d: Doll): OneEye {
  const s = d.h / 1.75
  const black = k.mat('#141210', { rough: 0.6 })
  // повязка — сплюснутый шарик, приложенный к шару головы плоской стороной (по нормали от центра головы)
  const at = new THREE.Vector3(-0.034 * s, 0.047 * s, 0.103 * s)
  const patch = k.ball(0.024 * s, black, at.x, at.y, at.z, { parent: d.head, scale: [1, 0.82, 0.42], cast: false })
  const normal = at.clone().sub(new THREE.Vector3(0, 0.03 * s, 0.004 * s)).normalize()
  patch.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), normal)
  // тесёмка: кольцо вокруг головы, наклонённое так, что слева (над глазом) оно выше
  const tilt = k.group(0, 0.0595 * s, 0.002 * s, { parent: d.head, rz: 26 })
  const strap = new THREE.Mesh(new THREE.TorusGeometry(0.1135 * s, 0.0035 * s, 5, 40), black)
  strap.rotation.x = Math.PI / 2
  tilt.add(strap)
  const eye = k.group(0.032 * s, 0.046 * s, 0.107 * s, { parent: d.head })
  const white = k.ball(0.0115 * s, k.mat('#f2ecdc', { rough: 0.25 }), 0, 0, 0, { parent: eye, cast: false })
  white.scale.z = 0.7
  k.ball(0.0062 * s, k.mat('#18120c', { rough: 0.15 }), 0, 0, 0.0068 * s, { parent: eye, cast: false })
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: eyeGlowTex(), transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }))
  glow.position.set(0, 0, 0.02 * s)
  glow.scale.setScalar(0.5)
  eye.add(glow)
  return {
    eye,
    white,
    glow,
    wide(v) {
      eye.scale.setScalar(1 + v * 0.9)
    },
    shine(v) {
      glow.material.opacity = v
      glow.visible = v > 0.01
    },
  }
}

/** Брусок-«плита» для текстур на стене: плоскость с зазором от стены (без мерцания). */
export function pinned(k: Kit, tex: THREE.Texture, w: number, h: number, x: number, y: number, z: number, o: { ry?: number; parent?: THREE.Object3D; rough?: number; rz?: number } = {}): THREE.Mesh {
  return k.plane(w, h, k.mat('#ffffff', { map: tex, rough: o.rough ?? 0.85 }), x, y, z, { parent: o.parent, ry: o.ry, rz: o.rz })
}
