// Гарнитур генеральши Поповой (глава XXXVII «Зеленый Мыс»): двенадцать стульев той же гамбсовской работы, что
// и воробьяниновские, — «Они очень походили на воробьяниновские, с тою только разницей, что обивка их была не
// ситцевая, в цветочках, а репсовая, синяя, в розовую полосочку». Стул строится из parts/gambs.ts, обивка — своя.
// Им пользуются сцены dacha (веранда и столовая инженера Брунса), shore (фургон, пляж у Махинджаури) и batum.
//
// Обломки — «гора ножек, спинок и пружин»: кабриоли, сабельные задние ножки, рамы спинок-медальонов, клочья репса
// и пружины — однажды вылепленные заготовки, раскиданные копиями.

import * as THREE from 'three'
import type { Kit, V3 } from '../../../../src/stage3d/kit'
import { canvasTex, prng, speckle } from '../../../../src/stage3d/textures'
import type { ChairMats } from './gambs'
import { taper } from './shapes'

const mats = new WeakMap<Kit, ChairMats>()

/** Репс: плотный рубчик поперёк, синий, в розовую полосочку. */
export function repTex(): THREE.CanvasTexture {
  return canvasTex('popova-rep', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#34507e'
    ctx.fillRect(0, 0, w, h)
    // розовые полоски — узкие, парами
    for (let x = 0; x < w; x += 32) {
      ctx.fillStyle = '#e8a6b0'
      ctx.fillRect(x + 4, 0, 3, h)
      ctx.fillStyle = 'rgba(232,166,176,0.55)'
      ctx.fillRect(x + 10, 0, 1.5, h)
    }
    // рубчик репса: частые поперечные валики со светом и тенью
    for (let y = 0; y < h; y += 4) {
      ctx.fillStyle = 'rgba(255,255,255,0.07)'
      ctx.fillRect(0, y, w, 1.4)
      ctx.fillStyle = 'rgba(0,0,0,0.13)'
      ctx.fillRect(0, y + 2.4, w, 1.2)
    }
    // вытертое — чуть светлее посередине сиденья
    const g = ctx.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, w * 0.6)
    g.addColorStop(0, 'rgba(255,240,230,0.06)')
    g.addColorStop(1, 'rgba(0,0,0,0)')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    speckle(ctx, w, h, rnd, 900, 0.05)
  })
}

/** Материалы гарнитура Поповой: орех как у воробьяниновского, обивка — репс. */
export function popovaMats(k: Kit): ChairMats {
  let m = mats.get(k)
  if (!m) {
    m = {
      wood: k.mat('#6b4423', { rough: 0.421 }),
      dark: k.mat('#4e301a', { rough: 0.501 }),
      cloth: k.tex(repTex(), [0.34, 0.34], { rough: 0.8 }),
      brass: k.mat('#c9a24a', { rough: 0.301, metal: 0.85 }),
    }
    mats.set(k, m)
  }
  return m
}

// ───────────── обломки ─────────────

export interface Debris {
  /** Вся гора одной группой (её уносит волна). */
  root: THREE.Group
  /** Куски по порядку: гора растёт, когда сцена показывает первые n. */
  pieces: THREE.Object3D[]
}

/**
 * Гора обломков: n кусков вокруг (x, z) в радиусе r — ножки-кабриоли, сабли задних ножек, перекладины, рамы спинок,
 * клочья репса с мочалом, пружины. Чем больше номер куска, тем выше он лежит (гора растёт по мере рубки).
 */
export function debrisPile(k: Kit, M: ChairMats, x: number, y: number, z: number, r: number, n: number, parent?: THREE.Object3D): Debris {
  const root = k.group(x, y, z, { parent })
  const rnd = prng(3771)
  const stuff = k.mat('#8a6a44', { rough: 1 })
  const spring = k.mat('#4a4642', { rough: 0.45, metal: 0.7 })
  // заготовки (в своих осях; копии — mesh.clone(), геометрия общая)
  const proto = new THREE.Group()
  const cabriole = taper(
    k,
    [
      [0, 0.43, 0],
      [0.02, 0.37, 0.033],
      [0.017, 0.28, 0.031],
      [-0.01, 0.16, 0.01],
      [-0.017, 0.06, 0.015],
      [-0.005, 0.012, 0.045],
    ],
    (t) => (t < 0.18 ? 0.024 + t * 0.04 : t < 0.8 ? 0.031 - (t - 0.18) * 0.03 : 0.0124 + (t - 0.8) * 0.03),
    M.wood,
    { parent: proto, seg: 18, sides: 7 },
  )
  const sabre = taper(k, [[0, 0.95, -0.02], [0, 0.43, 0], [0.007, 0.26, -0.03], [0.015, 0.0, -0.095]], (t) => 0.02 - t * 0.006, M.dark, { parent: proto, seg: 16, sides: 6 })
  const frame: V3[] = []
  for (let i = 0; i <= 14; i++) {
    const a = Math.PI * (0.08 + (i / 14) * 0.84)
    frame.push([-Math.cos(a) * 0.2, 0.28 + Math.sin(a) * 0.24, 0])
  }
  const arch = taper(k, frame, 0.017, M.wood, { parent: proto, seg: 30, sides: 6 })
  const rail = taper(k, [[-0.22, 0, 0], [0, 0.012, 0.01], [0.22, 0, 0]], 0.02, M.wood, { parent: proto, seg: 8, sides: 6 })
  const clothM = (M.cloth as THREE.MeshStandardMaterial).clone()
  clothM.side = THREE.DoubleSide
  const cloth = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.22, 4, 3), clothM)
  {
    const p = cloth.geometry.attributes.position as THREE.BufferAttribute
    for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 18 + p.getY(i) * 11) * 0.025)
    cloth.geometry.computeVertexNormals()
  }
  const springPts: V3[] = []
  for (let j = 0; j <= 40; j++) {
    const t = j / 40
    const a = t * 4.5 * Math.PI * 2
    springPts.push([Math.cos(a) * (0.034 - t * 0.008), t * 0.13, Math.sin(a) * (0.034 - t * 0.008)])
  }
  const coil = taper(k, springPts, 0.0035, spring, { parent: proto, seg: 70, sides: 4 })
  const tuft = k.ball(0.05, stuff, 0, 0, 0, { parent: proto, scale: [1.3, 0.5, 1], seg: 7 })
  const kinds = [cabriole, sabre, arch, rail, cloth, coil, tuft, cabriole, rail, sabre]
  const pieces: THREE.Object3D[] = []
  for (let i = 0; i < n; i++) {
    const src = kinds[(i * 7 + (i >> 2)) % kinds.length]
    const m = src.clone()
    const t = i / Math.max(1, n - 1)
    // по спирали к середине, выше и выше
    const a = i * 2.39996
    const d = r * (1 - t * 0.75) * (0.55 + rnd() * 0.45)
    m.position.set(Math.cos(a) * d, 0.02 + t * r * 0.5 + rnd() * 0.04, Math.sin(a) * d * 0.8)
    m.rotation.set((rnd() - 0.5) * 2.6, rnd() * 6.28, Math.PI / 2 + (rnd() - 0.5) * 1.6)
    if (src === cloth || src === tuft) m.rotation.set(-Math.PI / 2 + (rnd() - 0.5) * 0.8, rnd() * 6.28, 0)
    m.castShadow = src !== cloth
    m.receiveShadow = true
    root.add(m)
    pieces.push(m)
  }
  proto.clear()
  return { root, pieces }
}
