// Допровская корзинка Кислярского (глава XXVII «Замечательная допровская корзинка»): «У Кислярского была
// специальная допровская корзина. Сделанная по особому заказу, она была вполне универсальна. В развернутом виде
// она представляла кровать, в полуразвернутом — столик; кроме того, она заменяла шкаф: в ней были полочки,
// крючки и ящики. Жена положила в универсальную корзину холодный ужин и свежее белье».
// Её берут сцены kisl (дом Кислярского и улица), prokuror (кабинет губернского прокурора) и dopr (камера).
//
// Оси: корзинка стоит на полу, середина основания — в начале координат, длинная сторона — вдоль X, ручка сверху.
// Состояния (set): closed — закрытая корзина на ремнях, с латунным замком и ручкой (на полу или в руке);
//   shkaf — поставлена на торец, крышка распахнута дверцей: полочки с бельём, крючки с полотенцем и кружкой,
//   ящички (нижний выдвинут); stol — полуразвёрнута: на корзине — откинутая крышка со створками, столешница
//   с холодным ужином; krovat — развёрнута: плетёная лежанка на складных ножках, в изголовье — валик белья.
// Корзина в руке: hang(кисть, масштаб) — ручка в кулаке, корзина висит отвесно вдоль хода.

import * as THREE from 'three'
import type { Kit } from '../../../../src/stage3d/kit'
import { canvasTex, speckle } from '../../../../src/stage3d/textures'
import { rod } from './shapes'

/** Размеры закрытой корзины: длина, глубина, высота (без ручки). */
export const KORZ = { w: 0.62, d: 0.38, h: 0.42 }
/** Высота лежанки в развёрнутом виде и её длина. */
export const KORZ_BED = { y: 0.38, len: 1.82, wid: 0.64 }
/** Высота столешницы в полуразвёрнутом виде. */
export const KORZ_TABLE = 0.56

export type KorzState = 'closed' | 'shkaf' | 'stol' | 'krovat'

export interface Korzinka {
  g: THREE.Group
  /** Показать состояние. */
  set(st: KorzState): void
  state(): KorzState
  /** Повесить в руку (кисть куклы) или вернуть на пол (parent, x, z, поворот). */
  hang(hand: THREE.Object3D, s: number): void
  /** Корзина в руке висит отвесно, длинной стороной — вдоль хода (yaw — поворот куклы, градусы); звать каждый кадр. */
  plumb(yawDeg: number): void
  put(parent: THREE.Object3D, x: number, y: number, z: number, ry: number): void
  /** Холодный ужин и свежее бельё (видны в шкафу и на столике) — можно показать отдельно. */
  supper: THREE.Group
}

/** Плетёнка допровской корзины: мелкое частое плетение светлой лозы с тёмными рёбрами. */
function wickTex(): THREE.CanvasTexture {
  return canvasTex('korz-wicker', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#9a7646'
    ctx.fillRect(0, 0, w, h)
    // крупное плетение: лоза в шахматном порядке (клетка ~4 см при повторе в 30 см)
    for (let y = 0; y < h; y += 32)
      for (let x = 0; x < w; x += 32) {
        const odd = (x / 32 + y / 32) % 2
        for (let i = 0; i < 4; i++) {
          const g = odd ? ctx.createLinearGradient(x, y + i * 8, x, y + i * 8 + 7) : ctx.createLinearGradient(x + i * 8, y, x + i * 8 + 7, y)
          g.addColorStop(0, '#e0bc7c')
          g.addColorStop(1, '#a07c48')
          ctx.fillStyle = g
          if (odd) ctx.fillRect(x + 1, y + i * 8 + 0.5, 30, 7)
          else ctx.fillRect(x + i * 8 + 0.5, y + 1, 7, 30)
        }
      }
    ctx.strokeStyle = 'rgba(48,30,14,0.45)'
    ctx.lineWidth = 2
    for (let x = 0; x <= w; x += 32) {
      ctx.beginPath()
      ctx.moveTo(x, 0)
      ctx.lineTo(x, h)
      ctx.stroke()
      ctx.beginPath()
      ctx.moveTo(0, x)
      ctx.lineTo(w, x)
      ctx.stroke()
    }
    speckle(ctx, w, h, rnd, 300, 0.1)
  })
}

export function korzinka(k: Kit, o: { parent?: THREE.Object3D; x?: number; y?: number; z?: number; ry?: number } = {}): Korzinka {
  const g = k.group(o.x ?? 0, o.y ?? 0, o.z ?? 0, { parent: o.parent, ry: o.ry })
  const { w: W, d: D, h: H } = KORZ
  const wick = k.texN(wickTex(), 3, 2, { rough: 0.95 })
  const wickS = k.texN(wickTex(), 2, 2, { rough: 0.95 })
  const leather = k.mat('#5a3620', { rough: 0.7 })
  const brass = k.mat('#c49a46', { rough: 0.3, metal: 0.85 })
  const linen = k.mat('#efe9dc', { rough: 0.95 })
  const wood = k.mat('#7a5634', { rough: 0.7 })
  const iron = k.mat('#2e2a26', { rough: 0.5, metal: 0.6 })

  // ── закрытая ──
  const closed = k.group(0, 0, 0, { parent: g })
  {
    const bh = H * 0.8
    k.box(W, bh, D, wick, 0, 0, 0, { parent: closed })
    k.box(W + 0.024, H - bh, D + 0.024, wickS, 0, bh, 0, { parent: closed })
    // кромки крышки и дна — кожей
    k.box(W + 0.032, 0.022, D + 0.032, leather, 0, bh - 0.004, 0, { parent: closed })
    k.box(W + 0.012, 0.022, D + 0.012, leather, 0, 0, 0, { parent: closed })
    // два ремня через крышку, с пряжками
    for (const sx of [-0.19, 0.19]) {
      k.box(0.045, H + 0.008, 0.006, leather, sx, 0, D / 2 + 0.014, { parent: closed, cast: false })
      k.box(0.045, H + 0.008, 0.006, leather, sx, 0, -D / 2 - 0.014, { parent: closed, cast: false })
      k.box(0.045, 0.006, D + 0.034, leather, sx, H + 0.002, 0, { parent: closed, cast: false })
      k.box(0.058, 0.04, 0.008, brass, sx, H * 0.62, D / 2 + 0.019, { parent: closed, cast: false })
    }
    // латунный замок и уголки
    k.box(0.07, 0.06, 0.01, brass, 0, H * 0.7, D / 2 + 0.016, { parent: closed, cast: false })
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) k.box(0.04, 0.04, 0.04, brass, sx * (W / 2 - 0.008), 0, sz * (D / 2 - 0.008), { parent: closed, cast: false })
    // ручка: кожаные петли и латунная дуга
    for (const sx of [-1, 1]) k.box(0.03, 0.03, 0.05, leather, sx * 0.09, H, 0, { parent: closed, cast: false })
    const arc = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.012, 6, 18, Math.PI), brass)
    arc.position.set(0, H + 0.02, 0)
    arc.castShadow = true
    closed.add(arc)
    const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.1, 8), leather)
    grip.rotation.z = Math.PI / 2
    grip.position.set(0, H + 0.11, 0)
    closed.add(grip)
  }

  // ── холодный ужин и свежее бельё ──
  const supper = k.group(0, 0, 0)
  {
    // хлеб, свёрток в бумаге, огурцы, бутылка
    k.box(0.16, 0.07, 0.1, k.mat('#a87a44', { rough: 0.9 }), 0, 0, 0, { parent: supper })
    k.box(0.13, 0.05, 0.1, k.mat('#ddd4bc', { rough: 0.95 }), 0.17, 0, 0.01, { parent: supper, ry: 12 })
    for (let i = 0; i < 2; i++) k.ball(0.02, k.mat('#4a5a2e', { rough: 0.7 }), -0.13 + i * 0.03, 0.02, 0.06, { parent: supper, scale: [2, 1, 1], seg: 8 })
    k.cyl(0.026, 0.03, 0.18, k.mat('#3a4a3a', { rough: 0.2, metal: 0.1 }), -0.15, 0, -0.04, { parent: supper, seg: 10 })
    k.cyl(0.012, 0.016, 0.05, k.mat('#3a4a3a', { rough: 0.2 }), -0.15, 0.18, -0.04, { parent: supper, seg: 8, cast: false })
  }
  const linenStack = (parent: THREE.Object3D, x: number, y: number, z: number, n = 3) => {
    for (let i = 0; i < n; i++) k.box(0.2 - i * 0.008, 0.028, 0.16, linen, x + (i % 2) * 0.006, y + i * 0.03, z, { parent, cast: false })
  }

  // ── шкаф: на торце, крышка — дверца ──
  const shkaf = k.group(0, 0, 0, { parent: g })
  {
    const SW = H + 0.02
    const SH = W
    const t = 0.022
    k.box(SW, SH, t, wickS, 0, 0, -D / 2 + t / 2, { parent: shkaf })
    for (const s of [-1, 1]) k.box(t, SH, D - t, wickS, s * (SW / 2 - t / 2), 0, t / 2, { parent: shkaf })
    k.box(SW, t, D, wickS, 0, SH - t, 0, { parent: shkaf })
    k.box(SW, t, D, wickS, 0, 0, 0, { parent: shkaf })
    // полочки
    for (const y of [0.24, 0.42]) k.box(SW - 2 * t, 0.012, D - t - 0.01, wood, 0, y, 0.004, { parent: shkaf, cast: false })
    linenStack(shkaf, -0.02, 0.432, 0.0, 3)
    // кружка и мыльница на нижней полочке
    k.cyl(0.032, 0.03, 0.07, k.mat('#c8ccc8', { rough: 0.35, metal: 0.6 }), -0.09, 0.252, 0.03, { parent: shkaf, seg: 10 })
    k.box(0.08, 0.03, 0.05, k.mat('#d8c8a0', { rough: 0.6 }), 0.08, 0.252, 0.03, { parent: shkaf, cast: false })
    // крючки под верхом с полотенцем
    for (const x of [-0.13, 0, 0.13]) {
      k.box(0.008, 0.035, 0.008, brass, x, SH - 0.07, -D / 2 + t + 0.01, { parent: shkaf, cast: false })
      k.box(0.008, 0.008, 0.03, brass, x, SH - 0.075, -D / 2 + t + 0.025, { parent: shkaf, cast: false })
    }
    k.box(0.1, 0.12, 0.006, k.mat('#e4dccb', { rough: 1 }), 0.13, SH - 0.2, -D / 2 + t + 0.035, { parent: shkaf, cast: false })
    // ящики внизу (правый выдвинут)
    for (const [x, out] of [
      [-0.1, 0],
      [0.1, 0.12],
    ] as const) {
      const dr = k.group(x, t + 0.004, 0.02 + out, { parent: shkaf })
      k.box(0.18, 0.1, D - t - 0.04, wood, 0, 0, 0, { parent: dr })
      k.box(0.18, 0.1, 0.012, k.mat('#8a6440', { rough: 0.6 }), 0, 0, (D - t - 0.04) / 2, { parent: dr, cast: false })
      k.ball(0.009, brass, 0, 0.05, (D - t - 0.04) / 2 + 0.01, { parent: dr, seg: 6, cast: false })
    }
    // дверца — распахнута на петлях слева
    const door = k.group(-SW / 2, 0, D / 2, { parent: shkaf, ry: -108 })
    k.box(SW, SH, 0.02, wickS, SW / 2, 0, 0.01, { parent: door })
    k.box(0.04, SH * 0.9, 0.006, leather, SW * 0.3, SH * 0.05, 0.022, { parent: door, cast: false })
    k.box(0.04, SH * 0.9, 0.006, leather, SW * 0.7, SH * 0.05, 0.022, { parent: door, cast: false })
    k.box(0.05, 0.05, 0.012, brass, SW - 0.04, SH * 0.5, 0.024, { parent: door, cast: false })
  }

  // ── столик: полуразвёрнута ──
  const stol = k.group(0, 0, 0, { parent: g })
  {
    const bh = KORZ_TABLE - 0.04
    k.box(W, bh, D, wick, 0, 0, 0, { parent: stol })
    k.box(W + 0.012, 0.022, D + 0.012, leather, 0, 0, 0, { parent: stol })
    // столешница: крышка и две откинутые створки на латунных кронштейнах
    const top = k.group(0, bh, 0, { parent: stol })
    k.box(W + 0.02, 0.03, D + 0.02, wood, 0, 0, 0, { parent: top })
    for (const s of [-1, 1]) {
      k.box(0.2, 0.024, D + 0.02, wickS, s * (W / 2 + 0.1), 0.006, 0, { parent: top })
      rod(k, [s * (W / 2 + 0.16), 0.004, 0], [s * (W / 2 - 0.004), -0.16, 0], 0.006, brass, top, 4)
    }
    k.box(W + 0.4, 0.004, D - 0.08, k.mat('#e6dfcd', { rough: 1 }), 0, 0.03, 0, { parent: top, cast: false })
    supper.position.set(-0.05, 0.034, 0.0)
    top.add(supper)
    linenStack(stol, 0.0, 0.0, D / 2 + 0.14, 2)
  }

  // ── кровать: развёрнута ──
  const krovat = k.group(0, 0, 0, { parent: g })
  {
    const { y: BY, len: L, wid: BW } = KORZ_BED
    const seg = L / 3
    for (let i = 0; i < 3; i++) {
      const cx = -L / 2 + seg * (i + 0.5)
      // середина — сама корзина, положенная навзничь (с бортами); по бокам — откинутые плетёные створки
      k.box(seg - 0.012, 0.07, BW, wickS, cx, BY - 0.07, 0, { parent: krovat })
      const rim = i === 1 ? 0.14 : 0.05
      for (const s of [-1, 1]) k.box(seg - 0.012, rim, 0.03, i === 1 ? wick : leather, cx, BY - 0.07, s * (BW / 2 - 0.015), { parent: krovat })
      if (i === 1) for (const s of [-1, 1]) k.box(0.03, 0.078, BW - 0.06, wick, cx + s * (seg / 2 - 0.02), BY - 0.07, 0, { parent: krovat })
    }
    // ремни и латунные уголки на середине
    for (const z of [-0.18, 0.18]) k.box(seg + 0.01, 0.006, 0.045, leather, 0, BY + 0.072, z, { parent: krovat, cast: false })
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) k.box(0.045, 0.15, 0.045, brass, sx * (seg / 2 - 0.02), BY - 0.075, sz * (BW / 2 - 0.02), { parent: krovat, cast: false })
    // кожаные петли между створками
    for (const x of [-seg / 2, seg / 2]) for (const z of [-0.2, 0.2]) k.box(0.05, 0.012, 0.06, leather, x, BY - 0.004, z, { parent: krovat, cast: false })
    // складные ножки крест-накрест
    for (const x of [-L / 2 + 0.12, 0, L / 2 - 0.12])
      for (const s of [-1, 1]) {
        rod(k, [x - 0.1, 0, s * (BW / 2 - 0.05)], [x + 0.1, BY - 0.1, s * (BW / 2 - 0.05)], 0.012, wood, krovat, 5)
        rod(k, [x + 0.1, 0, s * (BW / 2 - 0.05)], [x - 0.1, BY - 0.1, s * (BW / 2 - 0.05)], 0.012, wood, krovat, 5)
      }
    for (const x of [-L / 2 + 0.12, 0, L / 2 - 0.12]) k.cyl(0.008, 0.008, BW - 0.1, iron, x, BY * 0.5, -(BW - 0.1) / 2, { parent: krovat, rx: 90, seg: 5, cast: false })
    // в изголовье — валик из свежего белья
    const roll = k.cyl(0.08, 0.08, BW - 0.12, linen, -L / 2 + 0.14, BY + 0.075, -(BW - 0.12) / 2, { parent: krovat, rx: 90, seg: 12 })
    roll.scale.set(1, 1, 0.8)
  }

  let st: KorzState = 'closed'
  const apply = () => {
    closed.visible = st === 'closed'
    shkaf.visible = st === 'shkaf'
    stol.visible = st === 'stol'
    krovat.visible = st === 'krovat'
    supper.visible = st === 'stol'
  }
  apply()
  let gripS = 1
  const qp = new THREE.Quaternion()
  const qw = new THREE.Quaternion()
  const off = new THREE.Vector3()
  const Y = new THREE.Vector3(0, 1, 0)
  return {
    g,
    supper,
    set(s: KorzState) {
      st = s
      apply()
    },
    state: () => st,
    hang(hand: THREE.Object3D, s: number) {
      hand.add(g)
      gripS = s
      g.position.set(0, -0.05 * s - (H + 0.11), 0.02 * s)
      g.rotation.set(0, Math.PI / 2, 0)
    },
    plumb(yawDeg: number) {
      const p = g.parent
      if (!p) return
      p.updateWorldMatrix(true, false)
      p.getWorldQuaternion(qp)
      qw.setFromAxisAngle(Y, ((yawDeg + 90) * Math.PI) / 180)
      g.quaternion.copy(qp.invert()).multiply(qw)
      // ручка — в кулаке: корзина висит под ней отвесно, длинной стороной вдоль хода
      off.set(0, H + 0.11, 0).applyQuaternion(g.quaternion)
      g.position.set(-off.x, -0.05 * gripS - off.y, 0.02 * gripS - off.z)
    },
    put(parent: THREE.Object3D, x: number, y: number, z: number, ry: number) {
      parent.add(g)
      g.position.set(x, y, z)
      g.rotation.set(0, (ry * Math.PI) / 180, 0)
    },
  }
}
