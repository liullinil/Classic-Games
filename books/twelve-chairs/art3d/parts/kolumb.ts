// Бутафория и «вещественное оформление» театра Колумба (глава XXX; пригодится главам XXXI–XXXIX, где театр едет
// по Волге и Кавказу): «фанерные прямоугольники, выкрашенные в основные цвета солнечного спектра»; «зеленым
// зонтиком с надписью: «Я хочу Подколесина»»; кружки Эсмарха (на них играет звуковое оформление); «Гидравлический
// пресс — под управлением монтера Мечникова»; «большую яичницу на сковороде»; «На моряке была мачта с парусом»;
// «неграми в цилиндрах»; «Кочкарев в балетных пачках»; «одетый в барсову шкуру».
//
// Предметы, которые держат в руке, крепятся к кисти куклы (d.armR.c / d.armL.c): кисть смотрит вниз, ладонь — вперёд
// (+Z). Накладки на куклу (пачка, пятна шкуры, цилиндр, мачта) — к тазу, корпусу или голове.

import * as THREE from 'three'
import type { Doll } from '../../../../src/stage3d/doll'
import type { Kit } from '../../../../src/stage3d/kit'
import { canvasTex, stains } from '../../../../src/stage3d/textures'
import { rod } from './shapes'

const RED = '#c8321f'
const SANS = "'Oswald Variable', 'Oswald', 'Arial Narrow', sans-serif"

/** Основные цвета солнечного спектра — цвета фанерных прямоугольников. */
export const SPECTRUM = ['#c8321f', '#d8862a', '#e0c840', '#4e8a4a', '#5a9ab8', '#3a4a9a', '#7a4a9a']

/**
 * Зелёный зонтик Агафьи Тихоновны с надписью «Я хочу Подколесина»: ручка-крюк, спицы, купол. Крепится к кисти;
 * s — масштаб (рост куклы / 1,75). Возвращает группу (её можно наклонять — «балансируя»).
 */
export function umbrella(k: Kit, hand: THREE.Object3D, s = 1, open = true): THREE.Group {
  const g = k.group(0, -0.05 * s, 0.03 * s, { parent: hand })
  const dark = k.mat('#2a2018', { rough: 0.6 })
  rod(k, [0, -0.06 * s, 0], [0, 0.82 * s, 0.06 * s], 0.008 * s, dark, g, 5)
  const hook = new THREE.Mesh(new THREE.TorusGeometry(0.035 * s, 0.008 * s, 5, 10, Math.PI), dark)
  hook.position.set(0.035 * s, -0.06 * s, 0)
  hook.rotation.z = Math.PI
  g.add(hook)
  const tex = canvasTex('kol-umbrella', 512, 128, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#3e7a3a'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = 'rgba(20,40,20,0.5)'
    ctx.lineWidth = 3
    for (let i = 0; i <= 8; i++) {
      ctx.beginPath()
      ctx.moveTo((i * w) / 8, 0)
      ctx.lineTo((i * w) / 8, h)
      ctx.stroke()
    }
    ctx.font = `700 34px ${SANS}`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillStyle = '#f2ead4'
    ctx.fillText('Я ХОЧУ ПОДКОЛЕСИНА', w / 2, h * 0.68)
    stains(ctx, w, h, rnd, 4, 0.15, 0.2)
  })
  const cone = new THREE.Mesh(
    open ? new THREE.ConeGeometry(0.46 * s, 0.24 * s, 16, 1, true) : new THREE.ConeGeometry(0.08 * s, 0.6 * s, 10, 1, true),
    new THREE.MeshStandardMaterial({ map: tex, roughness: 0.75, side: THREE.DoubleSide }),
  )
  cone.position.set(0, (open ? 0.74 : 0.5) * s, 0.055 * s)
  cone.castShadow = true
  g.add(cone)
  return g
}

/**
 * Кружка Эсмарха — жестяная кружка с носиком у дна и резиновой трубкой с наконечником (звуковое оформление играет
 * на них, как на колоколах). Стоит дном на y = 0.
 */
export function esmarch(k: Kit, parent: THREE.Object3D, x: number, y: number, z: number, s = 1): THREE.Group {
  const g = k.group(x, y, z, { parent })
  const tin = k.mat('#c8c4b8', { rough: 0.35, metal: 0.7 })
  k.cyl(0.1 * s, 0.09 * s, 0.24 * s, tin, 0, 0, 0, { parent: g, seg: 14 })
  const lip = new THREE.Mesh(new THREE.TorusGeometry(0.1 * s, 0.008 * s, 5, 16), tin)
  lip.rotation.x = Math.PI / 2
  lip.position.y = 0.24 * s
  g.add(lip)
  k.cyl(0.012 * s, 0.014 * s, 0.06 * s, tin, 0.1 * s, 0.02 * s, 0, { parent: g, rz: -70, seg: 6 })
  const hose = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(0.15 * s, 0.02 * s, 0), new THREE.Vector3(0.28 * s, -0.04 * s, 0.06 * s), new THREE.Vector3(0.3 * s, -0.22 * s, 0.1 * s), new THREE.Vector3(0.22 * s, -0.34 * s, 0.02 * s)]), 12, 0.009 * s, 5),
    k.mat('#6a3a2a', { rough: 0.6 }),
  )
  g.add(hose)
  return g
}

/** Бутылка (на бутылках играет оркестр): тёмное стекло, горлышко. */
export function bottle(k: Kit, parent: THREE.Object3D, x: number, y: number, z: number, s = 1, color = '#2e4a2a'): THREE.Mesh {
  return k.lathe(
    [
      [0.001, 0],
      [0.04 * s, 0],
      [0.042 * s, 0.18 * s],
      [0.016 * s, 0.24 * s],
      [0.014 * s, 0.3 * s],
      [0.001, 0.3 * s],
    ],
    k.mat(color, { rough: 0.15, metal: 0.2 }),
    x,
    y,
    z,
    { parent },
  )
}

/** Саксофон — медный: изогнутая трубка, раструб вверх. Крепится к корпусу (перед грудью). */
export function saxophone(k: Kit, torso: THREE.Object3D, s = 1): THREE.Group {
  const g = k.group(0.02 * s, 0.12 * s, 0.2 * s, { parent: torso })
  const m = k.mat('#c9a24a', { rough: 0.3, metal: 0.85 })
  const body = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0.36 * s, 0.02 * s), new THREE.Vector3(0, 0.1 * s, 0.05 * s), new THREE.Vector3(0.02 * s, -0.12 * s, 0.07 * s), new THREE.Vector3(0.1 * s, -0.16 * s, 0.07 * s), new THREE.Vector3(0.14 * s, -0.02 * s, 0.06 * s)]), 16, 0.028 * s, 8),
    m,
  )
  g.add(body)
  k.lathe([[0.03 * s, 0], [0.05 * s, 0.06 * s], [0.08 * s, 0.1 * s]], m, 0.14 * s, -0.02 * s, 0.06 * s, { parent: g, cast: false })
  return g
}

/** Цилиндр на голову куклы (y — от центра головы-шара). */
export function topHat(k: Kit, head: THREE.Object3D, s = 1): THREE.Group {
  const g = k.group(0, 0.1 * s, -0.005 * s, { parent: head })
  const m = k.mat('#121010', { rough: 0.45 })
  k.cyl(0.19 * s, 0.19 * s, 0.012 * s, m, 0, 0, 0, { parent: g, seg: 18 })
  k.cyl(0.1 * s, 0.095 * s, 0.24 * s, m, 0, 0.01 * s, 0, { parent: g, seg: 16 })
  k.cyl(0.097 * s, 0.097 * s, 0.03 * s, k.mat('#3a2a2a', { rough: 0.6 }), 0, 0.02 * s, 0, { parent: g, seg: 16, cast: false })
  return g
}

/** Балетная пачка — у таза куклы: белый жёсткий воланчик. */
export function tutu(k: Kit, d: Doll, s = 1): THREE.Mesh {
  const g = new THREE.CylinderGeometry(0.17 * s, 0.38 * s, 0.07 * s, 22, 1, true)
  const m = new THREE.Mesh(g, k.mat('#f2ece0', { rough: 0.85, side: THREE.DoubleSide }))
  m.position.set(0, 0.06 * s, 0)
  m.castShadow = true
  d.pelvis.add(m)
  return m
}

/** Пятна барсовой шкуры на корпусе и основании куклы. */
export function leopardSpots(k: Kit, d: Doll, s = 1): void {
  const m = k.mat('#3a2616', { rough: 0.9 })
  const geo = new THREE.SphereGeometry(0.024 * s, 6, 4)
  const put = (parent: THREE.Object3D, n: number, y0: number, y1: number, r: number, zs: number) => {
    for (let i = 0; i < n; i++) {
      // равномерно и без узора — последовательность R2
      const a = ((0.5 + i * 0.7548776662) % 1) * Math.PI * 2
      const y = y0 + ((0.5 + i * 0.5698402910) % 1) * (y1 - y0)
      const sp = new THREE.Mesh(geo, m)
      sp.position.set(Math.cos(a) * r, y, Math.sin(a) * r * zs)
      sp.scale.set(1, 0.8, 0.35)
      sp.lookAt(sp.position.x * 3, y, sp.position.z * 3)
      parent.add(sp)
    }
  }
  put(d.torso, 26, -0.08 * s, 0.4 * s, 0.168 * s, 0.82)
  put(d.pelvis, 22, -0.75 * s, 0.0, 0.155 * s, 0.84)
}

/** Мачта с парусом — на спине жениха-моряка (к корпусу). */
export function mast(k: Kit, torso: THREE.Object3D, s = 1): THREE.Group {
  const g = k.group(0, 0.2 * s, -0.2 * s, { parent: torso })
  const wood = k.mat('#6a4a30', { rough: 0.7 })
  k.cyl(0.018 * s, 0.024 * s, 1.5 * s, wood, 0, 0, 0, { parent: g, seg: 7 })
  k.cyl(0.012 * s, 0.012 * s, 0.7 * s, wood, 0, 0.95 * s, 0.01 * s, { parent: g, rz: 90, seg: 6 })
  const sail = k.extrude(
    [
      [-0.34 * s, 0],
      [0.34 * s, 0],
      [0.3 * s, 0.6 * s],
      [-0.3 * s, 0.6 * s],
    ],
    0.01 * s,
    k.mat('#ece6d6', { rough: 0.9, side: THREE.DoubleSide }),
    0,
    0.33 * s,
    0.03 * s,
    { parent: g },
  )
  sail.rotation.x = -0.12
  const flag = k.plane(0.16 * s, 0.1 * s, k.mat(RED, { rough: 0.9, side: THREE.DoubleSide }), 0.08 * s, 1.44 * s, 0, { parent: g })
  void flag
  return g
}

/** Большая яичница на сковороде — «Вместо него выносили большую яичницу на сковороде». Сковорода на ручке. */
export function eggPan(k: Kit, parent: THREE.Object3D, x: number, y: number, z: number, s = 1): THREE.Group {
  const g = k.group(x, y, z, { parent })
  const iron = k.mat('#1e1c1a', { rough: 0.45, metal: 0.5 })
  k.cyl(0.55 * s, 0.5 * s, 0.08 * s, iron, 0, 0, 0, { parent: g, seg: 24 })
  k.box(0.7 * s, 0.04 * s, 0.07 * s, iron, 0.85 * s, 0.04 * s, 0, { parent: g })
  // белок — неровным блином, два желтка
  const white = new THREE.Mesh(new THREE.CircleGeometry(0.46 * s, 20), k.mat('#f4f0e2', { rough: 0.5 }))
  const pos = white.geometry.attributes.position
  for (let i = 1; i < pos.count; i++) {
    const kk = 0.86 + Math.sin(i * 1.7) * 0.1
    pos.setXY(i, pos.getX(i) * kk, pos.getY(i) * kk)
  }
  white.rotation.x = -Math.PI / 2
  white.position.y = 0.085 * s
  g.add(white)
  for (const [dx, dz] of [
    [-0.14, 0.06],
    [0.16, -0.08],
  ])
    k.ball(0.1 * s, k.mat('#e8a020', { rough: 0.35 }), dx * s, 0.09 * s, dz * s, { parent: g, scale: [1, 0.45, 1], seg: 12 })
  return g
}

/**
 * Гидравлический пресс театра («работает он у нас пять минут, а возить его целое лето придется»): чугунная станина
 * с двумя колоннами, траверса, цилиндр, манометр — на деревянных салазках. Стоит основанием на y = 0.
 */
export function press(k: Kit, parent?: THREE.Object3D): THREE.Group {
  const g = k.group(0, 0, 0, { parent })
  const iron = k.mat('#2e3a32', { rough: 0.45, metal: 0.55 })
  const steel = k.mat('#8a8680', { rough: 0.3, metal: 0.85 })
  const brass = k.mat('#c9a24a', { rough: 0.3, metal: 0.85 })
  const wood = k.mat('#6a5440', { rough: 0.9 })
  for (const s of [-1, 1]) k.box(1.8, 0.14, 0.18, wood, 0, 0, s * 0.45, { parent: g })
  k.box(1.4, 0.3, 1.0, iron, 0, 0.14, 0, { parent: g })
  k.cyl(0.36, 0.38, 0.5, iron, 0, 0.44, 0, { parent: g, seg: 18 })
  k.cyl(0.26, 0.26, 0.24, steel, 0, 0.94, 0, { parent: g, seg: 16 })
  k.box(1.1, 0.08, 0.8, steel, 0, 1.18, 0, { parent: g })
  for (const s of [-1, 1]) k.cyl(0.07, 0.07, 1.5, steel, s * 0.5, 0.44, 0, { parent: g, seg: 10 })
  k.box(1.3, 0.28, 0.5, iron, 0, 1.94, 0, { parent: g })
  k.cyl(0.13, 0.13, 0.04, brass, 0.4, 0.62, 0.52, { parent: g, rx: 90, seg: 16 })
  k.cyl(0.11, 0.11, 0.045, k.mat('#ece6d6', { rough: 0.4 }), 0.4, 0.62, 0.53, { parent: g, rx: 90, seg: 16 })
  rod(k, [-0.6, 0.5, 0.4], [-0.95, 1.2, 0.5], 0.02, steel, g, 4)
  return g
}

/** «Фанерный прямоугольник» спектра — лист фанеры с кромкой, крашеный; висит на двух тросах (длина тросов hang). */
export function plyPanel(k: Kit, parent: THREE.Object3D, w: number, h: number, color: string, hang = 0): THREE.Group {
  const g = k.group(0, 0, 0, { parent })
  k.box(w, h, 0.03, k.mat(color, { rough: 0.85 }), 0, -h, 0, { parent: g })
  if (hang > 0) for (const s of [-1, 1]) k.box(0.01, hang, 0.01, k.mat('#1c1a18', { rough: 0.5 }), s * w * 0.4, 0, 0, { parent: g, cast: false })
  return g
}
