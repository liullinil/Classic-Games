// Открытый автобус двадцатых годов — шарабан на грузовом шасси (глава XXXVIII: «У владикавказского вокзала
// приезжающих ждал большой открытый автобус Закавтопромторга»; пригодится главе XXXIX — автобусы на Военно-Грузинской
// дороге). Длинный открытый кузов без крыши: поперечные скамьи рядами, у каждого ряда — дверца в борту; сзади
// сложен брезентовый верх гармошкой; впереди — капот с медным радиатором, фары, руль слева.
//
// Оси детали: едет в +X (капот — в +X), начало координат — на земле посередине между осями; ближний к зрителю борт —
// +Z. Пассажиры сидят лицом вперёд (поворот куклы 90): места — seats[ряд][место], высота сиденья — CHAR_SEAT.

import * as THREE from 'three'
import type { Kit, V3 } from '../../../../src/stage3d/kit'
import { canvasTex, speckle, stains } from '../../../../src/stage3d/textures'
import { rod, soft } from './shapes'

const SANS = "'Oswald Variable', 'Oswald', 'Arial Narrow', sans-serif"

/** Сиденье скамьи над землёй (для позы куклы: seat). */
export const CHAR_SEAT = 1.22
/** Ряды скамей по X (последний — у руля) и места поперёк. */
const ROWS = [-2.75, -1.8, -0.85, 0.1, 1.05]
const PLACES = [-0.6, 0, 0.6]
const HALF = 1.0
const FLOOR = 0.8

export interface Charabanc {
  root: THREE.Group
  /** Кузов на рессорах — его трясёт сцена. */
  body: THREE.Group
  wheels: { g: THREE.Object3D; r: number }[]
  /** Места: [ряд][место] — точки (x, y = 0, z) в координатах автобуса; ряд 4 — у руля (место 0 — шофёр). */
  seats: V3[][]
}

/** Надпись на борту. */
function sideTex(key: string, text: string): THREE.CanvasTexture {
  return canvasTex(`char-side:${key}`, 1024, 96, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#e8dfc6'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = '#2a2622'
    ctx.lineWidth = 5
    ctx.strokeRect(6, 6, w - 12, h - 12)
    ctx.fillStyle = '#1c1915'
    ctx.font = `700 58px ${SANS}`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    const tw = ctx.measureText(text).width
    const k = Math.min(1, (w * 0.9) / tw)
    ctx.save()
    ctx.translate(w / 2, h / 2 + 3)
    ctx.scale(k, 1)
    ctx.fillText(text, 0, 0)
    ctx.restore()
    stains(ctx, w, h, rnd, 6, 0.16, 0.3)
    speckle(ctx, w, h, rnd, 900, 0.08)
  })
}

/**
 * Собрать открытый автобус. x, z — середина на земле; ry — поворот (градусы; 0 — едет в +X).
 * board — надпись на борту (по умолчанию «ЗАКАВТОПРОМТОРГ»); color — краска кузова.
 */
export function charabanc(k: Kit, o: { parent?: THREE.Object3D; x?: number; z?: number; ry?: number; board?: string; color?: string } = {}): Charabanc {
  const root = k.group(o.x ?? 0, 0, o.z ?? 0, { parent: o.parent, ry: o.ry })
  const body = k.group(0, 0, 0, { parent: root })
  const paint = k.mat(o.color ?? '#3e5a48', { rough: 0.5, metal: 0.1 })
  const cream = k.mat('#e2d8bc', { rough: 0.6 })
  const black = k.mat('#1a1918', { rough: 0.55 })
  const iron = k.mat('#2e2c2a', { rough: 0.5, metal: 0.5 })
  const brass = k.mat('#c9a24a', { rough: 0.3, metal: 0.85 })
  const leather = k.mat('#3a2a20', { rough: 0.6 })
  const wood = k.mat('#6a4c30', { rough: 0.7 })

  // колёса: диск, шина, колпак (сзади — двойные)
  const wheels: Charabanc['wheels'] = []
  const tyreGeo = new THREE.TorusGeometry(0.4, 0.085, 8, 22)
  const discGeo = new THREE.CylinderGeometry(0.33, 0.33, 0.06, 18)
  discGeo.rotateX(Math.PI / 2)
  const wheel = (x: number, z: number) => {
    const g = k.group(x, 0.48, z, { parent: root })
    const t = new THREE.Mesh(tyreGeo, black)
    t.castShadow = true
    g.add(t)
    const d = new THREE.Mesh(discGeo, iron)
    d.castShadow = true
    g.add(d)
    for (let i = 0; i < 6; i++) {
      const sp = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.56, 0.02), iron)
      sp.rotation.z = (i / 6) * Math.PI
      sp.position.z = Math.sign(z) * 0.035
      g.add(sp)
    }
    k.cyl(0.07, 0.07, 0.1, brass, 0, 0, Math.sign(z) * 0.05, { parent: g, rx: 90, seg: 10, cast: false })
    wheels.push({ g, r: 0.48 })
  }
  for (const s of [-1, 1]) {
    wheel(-2.1, s * 0.86)
    wheel(2.45, s * 0.82)
  }

  // рама, мосты, подножки, крылья
  const chassis = k.group(0, 0, 0, { parent: body })
  for (const s of [-1, 1]) k.box(6.8, 0.16, 0.1, iron, -0.1, 0.58, s * 0.55, { parent: chassis })
  k.box(0.12, 0.12, 1.6, iron, -2.1, 0.42, 0, { parent: chassis })
  k.box(0.1, 0.1, 1.5, iron, 2.45, 0.42, 0, { parent: chassis })
  for (const s of [-1, 1]) {
    k.box(3.6, 0.04, 0.28, black, 0.2, 0.62, s * (HALF + 0.14), { parent: chassis })
    // переднее крыло дугой
    const f = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.56, 0.26, 16, 1, true, Math.PI / 2, Math.PI), k.mat('#1c1a1a', { rough: 0.45, side: THREE.DoubleSide }))
    f.rotation.x = Math.PI / 2
    f.position.set(2.45, 0.48, s * 0.84)
    f.castShadow = true
    chassis.add(f)
    // заднее крыло — полукруглая полка над двойными колёсами
    const r = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.56, 0.32, 16, 1, true, Math.PI / 2, Math.PI), k.mat('#1c1a1a', { rough: 0.45, side: THREE.DoubleSide }))
    r.rotation.x = Math.PI / 2
    r.position.set(-2.1, 0.48, s * 0.88)
    chassis.add(r)
  }
  k.bake(chassis)

  // кузов: дно, борта с дверцами у каждого ряда, кремовый пояс, задняя стенка
  const shell = k.group(0, 0, 0, { parent: body })
  const x0 = -3.35
  const x1 = 1.75
  k.box(x1 - x0, 0.08, HALF * 2, wood, (x0 + x1) / 2, FLOOR - 0.08, 0, { parent: shell })
  for (const s of [-1, 1]) {
    k.box(x1 - x0, 0.66, 0.05, paint, (x0 + x1) / 2, FLOOR - 0.12, s * (HALF - 0.025), { parent: shell })
    k.box(x1 - x0 + 0.04, 0.06, 0.07, cream, (x0 + x1) / 2, FLOOR + 0.52, s * (HALF - 0.02), { parent: shell })
    // щели дверец и ручки
    for (const rx of ROWS.slice(0, 4)) {
      for (const dx of [-0.38, 0.38]) k.box(0.012, 0.5, 0.012, black, rx + dx, FLOOR - 0.02, s * (HALF + 0.003), { parent: shell, cast: false })
      k.box(0.08, 0.025, 0.03, brass, rx + 0.26, FLOOR + 0.3, s * (HALF + 0.01), { parent: shell, cast: false })
    }
  }
  k.box(0.06, 0.72, HALF * 2, paint, x0, FLOOR - 0.12, 0, { parent: shell })
  // скамьи: сиденья и спинки
  for (const rx of ROWS) {
    soft(k, 0.42, 0.12, HALF * 2 - 0.12, 0.04, leather, rx, FLOOR + 0.3, 0, shell)
    k.box(0.36, 0.3, HALF * 2 - 0.16, wood, rx, FLOOR, 0, { parent: shell })
    soft(k, 0.1, 0.5, HALF * 2 - 0.12, 0.04, leather, rx - 0.26, FLOOR + 0.44, 0, shell)
  }
  // перегородка-приборная доска с ветровым стеклом
  k.box(0.08, 0.5, HALF * 2, paint, x1, FLOOR - 0.1, 0, { parent: shell })
  k.box(0.04, 0.03, HALF * 2, brass, x1 + 0.02, FLOOR + 0.98, 0, { parent: shell, cast: false })
  for (const s of [-1, 1]) rod(k, [x1 + 0.02, FLOOR + 0.4, s * (HALF - 0.05)], [x1 + 0.02, FLOOR + 1.0, s * (HALF - 0.05)], 0.015, brass, shell, 6)
  // сложенный брезентовый верх гармошкой — над задней стенкой
  const canvasM = k.mat('#8a7e66', { rough: 0.9 })
  for (let i = 0; i < 3; i++) k.box(0.16, 0.18, HALF * 2 + 0.06, canvasM, x0 - 0.04 + i * 0.1, FLOOR + 0.62 + i * 0.05, 0, { parent: shell, rz: 8 })
  for (const s of [-1, 1]) rod(k, [x0 + 0.05, FLOOR + 0.5, s * (HALF + 0.02)], [x0 + 0.5, FLOOR + 0.25, s * (HALF + 0.04)], 0.02, iron, shell, 5)
  k.bake(shell)
  // ветровое стекло
  k.plane(HALF * 2 - 0.1, 0.56, k.mat('#a8b8bc', { rough: 0.05, metal: 0.3, transparent: true, opacity: 0.25 }), x1 + 0.02, FLOOR + 0.7, 0, { parent: body, ry: 90 })

  // капот, радиатор, фары
  const hood = k.group(0, 0, 0, { parent: body })
  k.box(1.6, 0.66, 1.0, paint, 2.6, 0.72, 0, { parent: hood })
  k.box(1.6, 0.05, 1.04, black, 2.6, 1.38, 0, { parent: hood })
  for (let i = 0; i < 5; i++) k.box(0.1, 0.012, 1.01, black, 2.1 + i * 0.22, 1.1, 0, { parent: hood, cast: false })
  k.box(0.07, 0.78, 0.86, brass, 3.42, 0.66, 0, { parent: hood })
  k.box(0.02, 0.62, 0.7, k.mat('#1a1816', { rough: 0.6 }), 3.465, 0.74, 0, { parent: hood, cast: false })
  k.box(0.12, 0.1, HALF * 2 - 0.1, iron, 3.55, 0.4, 0, { parent: hood })
  for (const s of [-1, 1]) {
    k.cyl(0.12, 0.11, 0.16, brass, 3.3, 1.12, s * 0.62, { parent: hood, rz: 90, seg: 12 })
    k.cyl(0.09, 0.09, 0.012, k.mat('#f2ead2', { rough: 0.15, emissive: '#3a3020' }), 3.39, 1.12, s * 0.62, { parent: hood, rz: 90, cast: false })
  }
  k.bake(hood)
  // руль — слева по ходу (−Z)
  const wheelS = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.018, 6, 20), black)
  wheelS.position.set(ROWS[4] + 0.42, FLOOR + 0.78, -0.45)
  wheelS.rotation.set(0, Math.PI / 2, 0)
  wheelS.rotateX(-0.6)
  body.add(wheelS)
  rod(k, [ROWS[4] + 0.42, FLOOR + 0.78, -0.45], [x1 - 0.02, FLOOR + 0.2, -0.45], 0.02, iron, body, 6)
  // клаксон-груша у руля
  k.ball(0.05, k.mat('#2a2018', { rough: 0.7 }), x1 + 0.08, FLOOR + 0.72, -0.85, { parent: body, seg: 8, cast: false })

  // надпись на обоих бортах — по кремовой полосе, на 5 мм от борта
  const side = k.mat('#ffffff', { map: sideTex(o.board ?? 'zakavto', o.board ?? 'ЗАКАВТОПРОМТОРГ'), rough: 0.7 })
  for (const s of [-1, 1]) k.plane(3.6, 0.32, side, -0.85, FLOOR + 0.18, s * (HALF + 0.006), { parent: body, ry: s > 0 ? 0 : 180 })

  const seats = ROWS.map((x) => PLACES.map((z) => [x + 0.03, 0, z] as V3))
  return { root, body, wheels, seats }
}

/** Повернуть колёса на пройденный путь (м). */
export function rollCharabanc(c: Charabanc, dist: number): void {
  for (const w of c.wheels) w.g.rotation.z = -dist / w.r
}

/** Тряска кузова на ходу (amp 0…1). */
export function shakeCharabanc(c: Charabanc, t: number, amp: number): void {
  c.body.position.y = amp * (Math.sin(t * 21) * 0.007 + Math.sin(t * 33 + 1) * 0.004)
  c.body.rotation.x = amp * Math.sin(t * 6.1 + 2) * 0.004
}
