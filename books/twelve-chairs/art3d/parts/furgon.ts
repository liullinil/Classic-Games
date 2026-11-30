// Батумский фургон на паре лошадей (глава XXXVII: «Отец Федор пересчитал деньги, истово перекрестился, нанял фургон
// и поехал на Зеленый Мыс»; «Двенадцать стульев один за другим были погружены в фургон»; «Бодрые кони свезли отца
// Федора и его сокровища вниз, на шоссейную дорогу»). Им пользуются сцены dacha, shore и batum.
//
// Оси детали: фургон едет в +X (лошади — головами в +X), начало координат — на земле посередине между осями;
// ближний к зрителю борт — +Z. Кузов — дощатый ящик с высокими бортами на четырёх колёсах (задние выше), впереди
// козлы на двоих, дышло между лошадьми, хомуты. Стулья гарнитура в кузове — копиями (InstancedMesh): шесть стоят
// на полу, шесть — вверх ножками на них; сцена показывает первые n (setLoad).

import * as THREE from 'three'
import { beast, type Beast, type BeastLook } from '../../../../src/stage3d/beast'
import type { Kit, V3 } from '../../../../src/stage3d/kit'
import { planks } from '../../../../src/stage3d/textures'
import { chairSet, chairShow, type ChairSpot } from './cutaway'
import type { ChairMats } from './gambs'
import { rod, soft } from './shapes'

/** Гнедая и вороная — «бодрые кони». */
export const VAN_HORSES: BeastLook[] = [
  { kind: 'horse', coat: '#6a4630', mane: '#1e1610' },
  { kind: 'horse', coat: '#2e2622', mane: '#141010' },
]

/** Высота пола кузова, козел (сиденье), середина козел по X. */
export const VAN = { bed: 0.92, box: 1.46, boxX: 1.02, x0: -2.3, x1: 0.72, half: 0.68 }

export interface Van {
  root: THREE.Group
  horses: Beast[]
  wheels: { g: THREE.Object3D; r: number }[]
  /** Стулья в кузове (копии): показать первые n. */
  setLoad(n: number): void
  /** Место стула № i в кузове — в мировых координатах (куда несут стул). */
  slotWorld(i: number): THREE.Vector3
  /** Вожжи — от рук возницы к удилам. */
  reins: THREE.Line[]
}

/** Места двенадцати стульев в кузове (в осях фургона). */
function slots(): ChairSpot[] {
  const out: ChairSpot[] = []
  const xs = [-1.78, -1.12, -0.46]
  // нижний ряд: по три с каждого борта, спинками к борту
  for (const s of [-1, 1]) for (const x of xs) out.push({ x, y: VAN.bed, z: s * 0.32, turn: s > 0 ? 180 : 0 })
  // верхний: вверх ножками, сиденье на сиденье, спинками внутрь
  for (const s of [-1, 1]) for (const x of xs) out.push({ x: x + 0.04, y: VAN.bed + 0.95, z: s * 0.31, turn: s > 0 ? 0 : 180, flip: true })
  return out
}

/**
 * Фургон: x, z — где стоит, turn — поворот (градусы; 0 — едет в +X). CM — материалы стульев (гарнитур Поповой);
 * без CM — пустой кузов.
 */
export function van(k: Kit, x: number, z: number, turn = 0, o: { parent?: THREE.Object3D; CM?: ChairMats } = {}): Van {
  const root = k.group(x, 0, z, { parent: o.parent, ry: turn })
  const g = k.group(0, 0, 0, { parent: root })
  const boards = k.tex(planks('#7a6248', { dir: 'h', n: 4, worn: 0.6, key: 'van-boards' }), [1.4, 0.6], { rough: 0.85 })
  const wood = k.mat('#4e3c2a', { rough: 0.75 })
  const iron = k.mat('#2e2a26', { rough: 0.5, metal: 0.5 })
  const leather = k.mat('#2a2018', { rough: 0.7 })
  const wheels: Van['wheels'] = []
  const wheel = (wx: number, r: number) => {
    for (const s of [-1, 1]) {
      const w = k.group(wx, r, s * (VAN.half + 0.1), { parent: root })
      const rim = new THREE.Mesh(new THREE.TorusGeometry(r, 0.035, 6, 24), wood)
      rim.castShadow = true
      w.add(rim)
      w.add(new THREE.Mesh(new THREE.TorusGeometry(r + 0.016, 0.014, 4, 24), iron))
      for (let i = 0; i < 6; i++) {
        const sp = new THREE.Mesh(new THREE.BoxGeometry(0.028, r * 2 - 0.05, 0.028), wood)
        sp.rotation.z = (i / 6) * Math.PI
        sp.castShadow = true
        w.add(sp)
      }
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.16, 10), iron)
      hub.rotation.x = Math.PI / 2
      w.add(hub)
      wheels.push({ g: w, r })
    }
  }
  wheel(-1.72, 0.56)
  wheel(0.36, 0.44)
  // оси и подушки
  k.box(0.08, 0.07, VAN.half * 2 + 0.36, iron, -1.72, 0.53, 0, { parent: g })
  k.box(0.08, 0.07, VAN.half * 2 + 0.36, iron, 0.36, 0.41, 0, { parent: g })
  k.box(0.14, 0.42, 0.9, wood, 0.36, 0.48, 0, { parent: g })
  k.box(2.4, 0.1, 0.12, wood, -0.7, 0.78, 0, { parent: g })
  // кузов: пол, высокие борта из досок, стойки, верхние брусья
  const L = VAN.x1 - VAN.x0
  const mx = (VAN.x0 + VAN.x1) / 2
  k.box(L, 0.08, VAN.half * 2, boards, mx, VAN.bed - 0.08, 0, { parent: g })
  for (const s of [-1, 1]) {
    k.box(L, 0.56, 0.05, boards, mx, VAN.bed, s * VAN.half, { parent: g })
    k.box(L + 0.06, 0.06, 0.08, wood, mx, VAN.bed + 0.56, s * VAN.half, { parent: g })
    for (const px of [VAN.x0 + 0.04, mx, VAN.x1 - 0.04]) k.box(0.07, 0.62, 0.08, wood, px, VAN.bed - 0.06, s * (VAN.half + 0.02), { parent: g })
  }
  k.box(0.05, 0.56, VAN.half * 2, boards, VAN.x1, VAN.bed, 0, { parent: g })
  // задний борт откинут (стулья грузят сзади)
  k.box(0.05, 0.5, VAN.half * 2 - 0.04, boards, VAN.x0 - 0.18, VAN.bed - 0.36, 0, { parent: g, rz: 70 })
  for (const s of [-1, 1]) rod(k, [VAN.x0, VAN.bed + 0.1, s * (VAN.half - 0.05)], [VAN.x0 - 0.36, VAN.bed - 0.3, s * (VAN.half - 0.05)], 0.008, iron, g, 5)
  // козлы: подставка, мягкое сиденье, подножка, ящик под ноги
  k.box(0.5, 0.44, 1.2, wood, VAN.boxX, VAN.bed - 0.04, 0, { parent: g })
  soft(k, 0.46, 0.1, 1.24, 0.03, leather, VAN.boxX, VAN.box - 0.1, 0, g)
  k.box(0.5, 0.06, 1.2, wood, VAN.boxX + 0.5, VAN.bed - 0.2, 0, { parent: g, rz: -18 })
  for (const s of [-1, 1]) k.box(0.24, 0.03, 0.12, iron, VAN.boxX + 0.1, 0.5, s * (VAN.half + 0.06), { parent: g })
  // дышло и вальки
  const shaft = k.mat('#5a4632', { rough: 0.7 })
  rod(k, [0.5, 0.55, 0], [3.9, 1.0, 0], 0.045, shaft, g, 8)
  k.box(0.08, 0.06, 1.3, shaft, 0.86, 0.6, 0, { parent: g })
  k.bake(g)
  // лошади — головами вперёд (+X), по обе стороны дышла
  const horses = VAN_HORSES.map((L, i) => {
    const h = beast(k, L, 2.62, (i ? -1 : 1) * 0.5, { parent: root })
    h.root.rotation.y = Math.PI
    return h
  })
  // хомуты и постромки
  const collar = k.mat('#2a2018', { rough: 0.6 })
  for (const s of [-1, 1]) {
    const c = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.05, 6, 16), collar)
    c.position.set(3.18, 1.36, s * 0.5)
    c.rotation.y = Math.PI / 2
    c.rotation.x = 0.2
    c.castShadow = true
    root.add(c)
    for (const dz of [-0.13, 0.13]) {
      const tr = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(3.1, 1.22, s * 0.5 + dz), new THREE.Vector3(0.9, 0.66, s * 0.5 * 0.6 + dz)]), new THREE.LineBasicMaterial({ color: 0x1a1410 }))
      root.add(tr)
    }
  }
  // вожжи
  const reins: THREE.Line[] = []
  for (const s of [-1, 1]) {
    const pts = [new THREE.Vector3(VAN.boxX + 0.38, 1.98, 0.02 * s), new THREE.Vector3(2.0, 1.62, s * 0.3), new THREE.Vector3(3.72, 1.52, s * 0.5)]
    const ln = new THREE.Line(new THREE.BufferGeometry().setFromPoints(new THREE.CatmullRomCurve3(pts).getPoints(10)), new THREE.LineBasicMaterial({ color: 0x1a1410 }))
    root.add(ln)
    reins.push(ln)
  }
  // стулья
  const spots = slots()
  const set = o.CM ? chairSet(k, o.CM, spots, root) : []
  const setLoad = (n: number) => {
    for (let i = 0; i < spots.length; i++) chairShow(set, i, i < n)
  }
  setLoad(0)
  const tmp = new THREE.Vector3()
  return {
    root,
    horses,
    wheels,
    setLoad,
    slotWorld(i: number) {
      const s = spots[Math.max(0, Math.min(spots.length - 1, i))]
      root.updateMatrixWorld(true)
      return tmp.set(s.x, s.y + 0.5, s.z).applyMatrix4(root.matrixWorld).clone()
    },
    reins,
  }
}

/** Повернуть колёса на пройденный путь dist (м); walk — шаг лошадей (0…1). */
export function rollVan(v: Van, dist: number, walk: number): void {
  for (const w of v.wheels) w.g.rotation.z = -dist / w.r
  for (const h of v.horses) h.walk = walk
}

/** Где на козлах сидят возница (место 0, ближе к зрителю при езде вправо) и седок рядом (место 1). */
export function vanSeat(i: 0 | 1): V3 {
  return [VAN.boxX, 0, i === 0 ? 0.28 : -0.28]
}
