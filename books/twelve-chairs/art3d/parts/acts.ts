// Куклы по состояниям (глава XXVII и дальше): у куклы — таблица мест и поз по значениям флага; смена значения —
// переход: если кукла уже в кадре и сцена идёт, она встаёт, доходит через точки пути и принимает позу, иначе
// становится на место сразу. «exit» — дойти и скрыться. Тот же приём, что у гостей гадалки (bour.ts, гл. XIV),
// только отдельной деталью — для сцен главы XXVII (kisl, prokuror, labaz) и дополнений к старым.
//
// Ещё — вид камеры на голову куклы (aimHead): для живых видов (Scene3D.liveViews) звать каждый кадр.

import * as THREE from 'three'
import type { View3D } from '../../../../src/stage3d/diorama'
import { ARMS, type Doll, type Pose } from '../../../../src/stage3d/doll'
import type { Kit } from '../../../../src/stage3d/kit'
import { clamp, Cue, turnTo } from './town'

export type P2 = [number, number]

/** Место куклы: точка, поворот (градусы: 0 — к зрителю, 90 — к +X), высота пола под ней. */
export interface Spot {
  x: number
  z: number
  turn: number
  y?: number
}

export interface Act {
  at: Spot
  pose?: Pose
  /** Сидит на высоте seat (иначе стоит). */
  seat?: number
  /** Если кукла уже видна и сцена идёт — дойти пешком с этой скоростью (м/с) через точки path. */
  walk?: number
  path?: P2[]
  /** Дойти и скрыться. */
  exit?: boolean
}

export const STAND: Pose = { legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], sit: false, lean: 0, twist: 0, bow: 0, head: [0, 0, 0], armL: ARMS.down, armR: ARMS.down }

/** Часы сцены: идёт ли она уже (первый кадр прошёл) — до того переходы делаются сразу, без ходьбы. */
export class Stage {
  ticked = false
  clock = 0
  constructor(k: Kit) {
    k.anim((t) => {
      this.clock = t
      this.ticked = true
    })
  }
}

export class Actor {
  st = ''
  readonly cue = new Cue()
  constructor(
    readonly d: Doll,
    readonly acts: Record<string, Act>,
    private readonly S: Stage,
  ) {
    d.root.visible = false
  }

  get act(): Act | undefined {
    return this.acts[this.st]
  }

  /** Перейти в состояние name (незнакомое или пустое — скрыть). Возвращает true, если состояние сменилось. */
  go(name: string | undefined): boolean {
    const want = name && this.acts[name] ? name : ''
    if (want === this.st) return false
    this.st = want
    const my = this.cue.next()
    const d = this.d
    if (!want) {
      d.root.visible = false
      return true
    }
    const act = this.acts[want]
    const was = d.root.visible
    d.root.visible = true
    const settle = () => {
      d.root.position.y = act.at.y ?? 0
      d.place(act.at.x, act.at.z, act.at.turn).set({ ...(act.seat ? { sit: true, seat: act.seat } : STAND), ...act.pose, turn: act.at.turn })
    }
    const p = d.root.position
    const far = Math.hypot(p.x - act.at.x, p.z - act.at.z) > 0.25
    if (!act.walk || !was || !this.S.ticked || !far) {
      if (act.exit) d.root.visible = false
      else settle()
      return true
    }
    const alive = () => this.cue.live(my)
    void (async () => {
      await d.pose({ ...STAND, bow: 4, head: [0, 0, 0] }, 0.35)
      const pts: P2[] = [...(act.path ?? []), [act.at.x, act.at.z]]
      for (const [px, pz] of pts) {
        if (!alive()) return
        const want = turnTo(d.root.position.x, d.root.position.z, px, pz)
        let dt = want - d.v.turn
        while (dt > 180) dt -= 360
        while (dt < -180) dt += 360
        if (Math.abs(dt) > 30) await d.pose({ turn: d.v.turn + dt }, Math.min(0.5, Math.abs(dt) / 300))
        if (!alive()) return
        await d.walkTo(px, pz, act.walk)
      }
      if (!alive()) return
      if (act.exit) {
        d.root.visible = false
        return
      }
      d.root.position.y = act.at.y ?? d.root.position.y
      await d.pose({ ...(act.seat ? { sit: true, seat: act.seat } : {}), ...act.pose, turn: act.at.turn }, 0.5)
    })()
    return true
  }
}

const hp = new THREE.Vector3()
/**
 * Вид на голову куклы: голова — в верхней части кадра, видны плечи и грудь; поворот камеры — по лицу куклы
 * (не больше yawMax), с поправкой yaw. Для живых видов — звать каждый кадр.
 */
export function aimHead(view: View3D, d: Doll, o: { w?: number; h?: number; yaw?: number; yawK?: number; yawMax?: number; pitch?: number; down?: number; dx?: number; dz?: number } = {}): void {
  if (!d.root.visible) return
  d.head.getWorldPosition(hp)
  view.at = [hp.x + (o.dx ?? 0), hp.y - (o.down ?? 0.12), hp.z + (o.dz ?? 0)]
  view.w = o.w ?? 1.4
  view.h = o.h ?? view.w * 0.76
  let a = d.v.turn ?? 0
  while (a > 180) a -= 360
  while (a < -180) a += 360
  view.yaw = o.yaw ?? clamp(a * (o.yawK ?? 0.5), -(o.yawMax ?? 35), o.yawMax ?? 35)
  view.pitch = o.pitch ?? 6
}

/** Предмет у кисти куклы, висящий отвесно (ведро, корзинка): поправлять каждый кадр. */
export function plumbAt(item: THREE.Object3D): void {
  const p = item.parent
  if (!p) return
  p.updateWorldMatrix(true, false)
  const q = new THREE.Quaternion()
  p.getWorldQuaternion(q)
  item.quaternion.copy(q.invert())
}
