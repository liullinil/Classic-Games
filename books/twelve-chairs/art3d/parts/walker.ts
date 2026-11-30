// Ходьба куклы по ломаной с высотой — по маршам лестниц, через пороги и коридоры (главы XXIII, XXV, XXVI: сцены
// iznur и ernest). Как Walker сцены varsonof: кукла идёт по точкам [x, y, z], поворачивается по ходу, чуть
// подпрыгивает и переваливается; done — когда дошла. speed — м/с (по горизонтали; подъём считается за 0,6 длины).

import type { Doll } from '../../../../src/stage3d/doll'
import type { V3 } from '../../../../src/stage3d/kit'

const turnTo = (fx: number, fz: number, tx: number, tz: number) => (Math.atan2(tx - fx, tz - fz) * 180) / Math.PI

export class Walker {
  private seg = 0
  private t = 0
  private phase = 0
  path: V3[] = []
  speed = 1
  /** Подпрыгивание на шаге (м) и раскачка (рад) — для бега больше. */
  hop = 0.035
  roll = 0.07
  active = false
  done: (() => void) | null = null

  constructor(readonly d: Doll) {}

  /** Пойти по пути; delay — подождать (с). Кукла сразу встаёт в начало пути. */
  start(path: V3[], speed: number, delay = 0, o: { hop?: number; roll?: number } = {}): void {
    this.path = path
    this.speed = speed
    this.seg = 0
    this.t = -delay
    this.hop = o.hop ?? 0.035
    this.roll = o.roll ?? 0.07
    this.active = path.length > 1
    this.done = null
    const [x, y, z] = path[0]
    this.d.root.position.set(x, y, z)
    if (path.length > 1) this.d.v.turn = turnTo(x, z, path[1][0], path[1][2])
  }

  /** Встать в конец пути сразу (при загрузке посреди главы). */
  finish(): void {
    if (!this.path.length) return
    const e = this.path[this.path.length - 1]
    const p = this.path[this.path.length - 2] ?? e
    this.d.root.position.set(e[0], e[1], e[2])
    if (Math.hypot(e[0] - p[0], e[2] - p[2]) > 0.01) this.d.v.turn = turnTo(p[0], p[2], e[0], e[2])
    this.d.root.rotation.z = 0
    this.active = false
  }

  update(dt: number): void {
    if (!this.active) return
    if (this.t < 0) {
      this.t += dt
      return
    }
    let step = this.speed * dt
    while (step > 0 && this.seg < this.path.length - 1) {
      const a = this.path[this.seg]
      const b = this.path[this.seg + 1]
      const len = Math.max(0.001, Math.hypot(b[0] - a[0], b[2] - a[2], (b[1] - a[1]) * 0.6))
      const left = len * (1 - this.t)
      if (step < left) {
        this.t += step / len
        step = 0
      } else {
        step -= left
        this.seg++
        this.t = 0
      }
    }
    if (this.seg >= this.path.length - 1) {
      this.finish()
      const cb = this.done
      this.done = null
      cb?.()
      return
    }
    const a = this.path[this.seg]
    const b = this.path[this.seg + 1]
    const x = a[0] + (b[0] - a[0]) * this.t
    const y = a[1] + (b[1] - a[1]) * this.t
    const z = a[2] + (b[2] - a[2]) * this.t
    this.phase += dt * this.speed * 5.5
    this.d.root.position.set(x, y + Math.abs(Math.sin(this.phase)) * this.hop, z)
    if (Math.hypot(b[0] - a[0], b[2] - a[2]) > 0.01) this.d.v.turn = turnTo(a[0], a[2], b[0], b[2])
    this.d.root.rotation.z = Math.sin(this.phase) * this.roll
  }
}

/** Длина пути по горизонтали (м). */
export function pathLen(p: V3[]): number {
  let s = 0
  for (let i = 1; i < p.length; i++) s += Math.hypot(p[i][0] - p[i - 1][0], p[i][2] - p[i - 1][2])
  return s
}

/** Обратный путь. */
export const back = (p: V3[]): V3[] => [...p].reverse()
