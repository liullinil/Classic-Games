// Аукцион в пассаже на Петровке — дополнения главы XXI «Экзекуция» (сцена auction).
//
// • Публика копиями: «Был разгар аукциона. Свободных мест уже не было». Живые куклы сидят только рядом с
//   концессионерами и там, где роман называет торгующихся; остальной зал заполняют копии (InstancedMesh) тех же
//   кукол — по одному вызову отрисовки на внешность. Копии покачиваются, когда «в публике засмеялись», и
//   поворачиваются к концессионерам («Фуражки, кепки, картузы и шляпы пришли в движение»).
// • Грёза под стук молоточка: «Стал виден поезд, приближающийся к Сен-Готарду. На открытой площадке последнего
//   вагона стоял Ипполит Матвеевич Воробьянинов в белых брюках и курил сигару. Эдельвейсы тихо падали на его
//   голову, снова украшенную блестящей алюминиевой сединой. Он катил в Эдем». Студия грёзы — высоко над залом.
// • Квитанция на двести тридцать рублей («Включается пятнадцать процентов комиссионного сбора»), ярлык «№ 43»
//   («они стояли сорок третьим номером»), «полотняные бюстгальтеры» к прочей «гили и дичи».

import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { ARMS, doll, dollMaterial, type Doll, type Pose } from '../../../../src/stage3d/doll'
import type { DollLook } from '../../../../src/stage3d/doll-parts'
import type { Kit, V3 } from '../../../../src/stage3d/kit'
import { canvasTex, planks, softDisc, speckle, stains } from '../../../../src/stage3d/textures'
import { IPP_EDEM } from '../cast/ch21'
import { rep, tm } from './cutaway'
import { rod } from './shapes'

const D2R = Math.PI / 180
const SERIF = "'Old Standard TT', Georgia, serif"
const HAND = "'Old Standard TT', Georgia, serif"
const RED = '#c8321f'

// ───────────── публика копиями ─────────────

/** Место копии: точка, поворот (градусы), внешность (номер в списке). */
export interface CopySeat {
  x: number
  z: number
  turn: number
  look: number
}

export interface Copies {
  /** Сколько первых мест занято (по порядку списка). */
  fill(n: number): void
  /** Покадрово: смех (0…1) и поворот к точке (доля 0…1). */
  tick(t: number, laugh: number, turnTo: number, target: [number, number]): void
}

/**
 * Копии сидящих кукол: каждая внешность лепится один раз (в позе pose), её части сливаются в одну сетку
 * (цвет и узор — из вершин, как у куклы) и расставляются копиями.
 */
export function crowdCopies(k: Kit, looks: DollLook[], seats: CopySeat[], pose: Pose, y = 0): Copies {
  const mat = dollMaterial()
  const meshes: (THREE.InstancedMesh | null)[] = looks.map((look, li) => {
    const mine = seats.filter((s) => s.look === li)
    if (!mine.length) return null
    const d = doll(k, look, 0, 0, { ...pose, turn: 0 })
    d.root.updateMatrixWorld(true)
    const inv = new THREE.Matrix4().copy(d.root.matrixWorld).invert()
    const geoms: THREE.BufferGeometry[] = []
    d.root.traverse((o) => {
      if (!(o instanceof THREE.LOD)) return
      const lvl = o.levels[0]?.object
      if (!(lvl instanceof THREE.Mesh) || lvl.material !== mat || !o.visible) return
      const g = lvl.geometry.clone()
      g.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv, o.matrixWorld))
      geoms.push(g)
    })
    d.root.removeFromParent()
    d.life = 0
    if (!geoms.length) return null
    const merged = mergeGeometries(geoms, false)
    for (const g of geoms) g.dispose()
    if (!merged) return null
    const im = new THREE.InstancedMesh(merged, mat, mine.length)
    im.castShadow = true
    im.receiveShadow = true
    im.userData.seats = mine
    im.userData.order = mine.map((s) => seats.indexOf(s))
    k.root.add(im)
    return im
  })
  const m4 = new THREE.Matrix4()
  const q = new THREE.Quaternion()
  const e = new THREE.Euler()
  const p = new THREE.Vector3()
  const s1 = new THREE.Vector3(1, 1, 1)
  let filled = seats.length
  const place = (t: number, laugh: number, turnK: number, target: [number, number]) => {
    for (const im of meshes) {
      if (!im) continue
      const mine = im.userData.seats as CopySeat[]
      const order = im.userData.order as number[]
      let n = 0
      mine.forEach((s, i) => {
        if (order[i] >= filled) return
        let turn = s.turn
        if (turnK > 0) {
          // повернуться к концессионерам — корпусом, сколько позволяет скамья (не больше 60°)
          let want = Math.atan2(target[0] - s.x, target[1] - s.z) / D2R - s.turn
          while (want > 180) want -= 360
          while (want < -180) want += 360
          turn += Math.max(-60, Math.min(60, want)) * turnK
        }
        const bob = laugh > 0 ? Math.abs(Math.sin(t * 7 + i * 1.7)) * 0.035 * laugh : 0
        const tilt = laugh > 0 ? Math.sin(t * 7 + i * 1.7) * 4 * laugh : 0
        e.set(tilt * D2R * 0.6, turn * D2R, tilt * D2R, 'YXZ')
        q.setFromEuler(e)
        im.setMatrixAt(n++, m4.compose(p.set(s.x, y + bob, s.z), q, s1))
      })
      im.count = n
      im.instanceMatrix.needsUpdate = true
    }
  }
  // сфера границ — по всем местам (иначе копии, появившиеся позже, отсекаются)
  place(0, 0, 0, [0, 0])
  for (const im of meshes) im?.computeBoundingSphere()
  let last = ''
  return {
    fill(n: number) {
      filled = n
      last = ''
    },
    tick(t, laugh, turnK, target) {
      const key = `${filled}:${laugh > 0 ? 'l' : ''}:${turnK.toFixed(2)}`
      if (laugh <= 0 && key === last) return
      last = key
      place(t, laugh, turnK, target)
    },
  }
}

// ───────────── мелочи ─────────────

/** Квитанция аукциона: двести рублей и пятнадцать процентов комиссионного сбора. */
export function receiptTex(): THREE.CanvasTexture {
  return canvasTex('auc21-kvit', 384, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#efe6cc'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = '#4a3a2a'
    ctx.lineWidth = 3
    ctx.strokeRect(8, 8, w - 16, h - 16)
    ctx.fillStyle = '#1c1915'
    ctx.textAlign = 'center'
    ctx.font = `bold 22px ${SERIF}`
    ctx.fillText('АУКЦИОН ГЛАВНАУКИ', w / 2, 40)
    ctx.font = `bold 26px ${SERIF}`
    ctx.fillText('КВИТАНЦИЯ', w / 2, 74)
    ctx.textAlign = 'left'
    ctx.font = `17px ${SERIF}`
    ctx.fillText('№ 43. Стулья ореховые, 10 шт.', 24, 110)
    ctx.fillText('Цена', 24, 140)
    ctx.fillText('Комиссионный сбор 15 %', 24, 166)
    ctx.textAlign = 'right'
    ctx.fillText('200 р.', w - 24, 140)
    ctx.fillText('30 р.', w - 24, 166)
    ctx.fillRect(w - 120, 176, 96, 2)
    ctx.font = `bold 20px ${SERIF}`
    ctx.textAlign = 'left'
    ctx.fillText('Итого', 24, 200)
    ctx.textAlign = 'right'
    ctx.fillStyle = RED
    ctx.font = `bold 26px ${HAND}`
    ctx.fillText('230 р.', w - 24, 202)
    // печать
    ctx.strokeStyle = 'rgba(120,40,40,0.55)'
    ctx.lineWidth = 3
    ctx.beginPath()
    ctx.arc(86, 214, 26, 0, Math.PI * 2)
    ctx.stroke()
    stains(ctx, w, h, rnd, 5, 0.1, 0.3)
    speckle(ctx, w, h, rnd, 500, 0.06)
  })
}

/** Ярлык лота «№ 43» на проволочной подставке. */
export function lotTag(k: Kit, x: number, z: number, parent: THREE.Object3D, ry = 0): THREE.Group {
  const g = k.group(x, 0, z, { parent, ry })
  const t = canvasTex('auc21-tag43', 128, 80, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#efe6cc'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = '#4a3a2a'
    ctx.lineWidth = 3
    ctx.strokeRect(4, 4, w - 8, h - 8)
    ctx.fillStyle = '#1c1915'
    ctx.font = `bold 44px ${SERIF}`
    ctx.textAlign = 'center'
    ctx.fillText('№ 43', w / 2, 56)
    stains(ctx, w, h, rnd, 3, 0.1, 0.3)
  })
  const iron = k.mat('#2e2c2a', { rough: 0.5, metal: 0.55 })
  rod(k, [0, 0, 0], [0, 0.62, 0], 0.008, iron, g, 5)
  k.cyl(0.09, 0.1, 0.02, iron, 0, 0, 0, { parent: g, seg: 10 })
  k.box(0.3, 0.19, 0.012, k.mat('#ffffff', { map: t, rough: 0.8 }), 0, 0.6, 0.01, { parent: g, rx: -10, cast: false })
  return g
}

/** «Полотняные бюстгальтеры» — стопка сложенного полотна, перевязанная тесёмкой. */
export function linen(k: Kit, x: number, y: number, z: number, parent: THREE.Object3D): void {
  const cloth = k.mat('#ece6d6', { rough: 0.95 })
  for (let i = 0; i < 4; i++) k.box(0.24 - i * 0.01, 0.022, 0.16, cloth, x + (i % 2) * 0.006, y + i * 0.024, z, { parent, cast: i === 3 })
  k.box(0.012, 0.1, 0.165, k.mat('#a8742a', { rough: 0.8 }), x, y - 0.002, z, { parent, cast: false })
}

// ───────────── грёза: поезд к Сен-Готарду ─────────────

/** Студия грёзы — высоко над залом (её видят только виды edem*). */
export const EDEM_AT: V3 = [0, 40, 30]

export const EDEM_VIEWS = {
  edem: { at: [EDEM_AT[0] + 0.6, EDEM_AT[1] + 2.4, EDEM_AT[2]] as V3, w: 11.5, h: 7.2, pitch: 4 },
  edemipp: { at: [EDEM_AT[0] - 2.3, EDEM_AT[1] + 2.15, EDEM_AT[2] + 0.7] as V3, w: 2.6, h: 2.5, yaw: 10, pitch: 3 },
  edemhead: { at: [EDEM_AT[0] - 2.4, EDEM_AT[1] + 2.95, EDEM_AT[2] + 0.62] as V3, w: 1.2, h: 1.05, yaw: 6, pitch: 6 },
}

/** Альпы: снежные вершины, перевал Сен-Готард, ущелье, тоннель — расписной задник. */
function alpsTex(): THREE.CanvasTexture {
  return canvasTex('auc21-alps', 1024, 512, (ctx, w, h, rnd) => {
    const sky = ctx.createLinearGradient(0, 0, 0, h * 0.7)
    sky.addColorStop(0, '#6a8aa8')
    sky.addColorStop(0.6, '#b8cad6')
    sky.addColorStop(1, '#efe6d2')
    ctx.fillStyle = sky
    ctx.fillRect(0, 0, w, h)
    // облачка
    for (let i = 0; i < 9; i++) {
      ctx.fillStyle = 'rgba(255,255,250,0.55)'
      ctx.beginPath()
      ctx.ellipse(rnd() * w, h * (0.08 + rnd() * 0.2), 40 + rnd() * 60, 10 + rnd() * 8, 0, 0, Math.PI * 2)
      ctx.fill()
    }
    const range = (base: number, amp: number, n: number, rock: string, snow: number) => {
      const pts: [number, number][] = []
      for (let i = 0; i <= n; i++) {
        const x = (i / n) * w
        pts.push([x, base - (i % 2 ? amp * (0.6 + rnd() * 0.4) : amp * (0.1 + rnd() * 0.25))])
      }
      ctx.fillStyle = rock
      ctx.beginPath()
      ctx.moveTo(0, h)
      for (const [x, y] of pts) ctx.lineTo(x, y)
      ctx.lineTo(w, h)
      ctx.fill()
      // снег на вершинах
      ctx.fillStyle = 'rgba(250,250,246,0.95)'
      for (let i = 1; i < pts.length - 1; i += 2) {
        const [x, y] = pts[i]
        const [x0, y0] = pts[i - 1]
        const [x1, y1] = pts[i + 1]
        ctx.beginPath()
        ctx.moveTo(x, y)
        ctx.lineTo(x + (x1 - x) * snow, y + (y1 - y) * snow)
        ctx.lineTo(x + (x1 - x) * snow * 0.4, y + (y1 - y) * snow * 0.7 + 8)
        ctx.lineTo(x + (x0 - x) * snow * 0.5, y + (y0 - y) * snow * 0.8 + 6)
        ctx.lineTo(x + (x0 - x) * snow, y + (y0 - y) * snow)
        ctx.closePath()
        ctx.fill()
      }
    }
    range(h * 0.5, h * 0.32, 12, '#8a90a0', 0.42)
    range(h * 0.62, h * 0.26, 9, '#6a7480', 0.32)
    range(h * 0.78, h * 0.18, 7, '#4a5a48', 0.12)
    // ели по склону
    ctx.fillStyle = '#2e3e2e'
    for (let i = 0; i < 70; i++) {
      const x = rnd() * w
      const y = h * (0.74 + rnd() * 0.2)
      ctx.beginPath()
      ctx.moveTo(x, y - 18)
      ctx.lineTo(x + 6, y)
      ctx.lineTo(x - 6, y)
      ctx.fill()
    }
    stains(ctx, w, h, rnd, 6, 0.06, 0.5)
  })
}

/** Шпалы и рельсы — полоса, бегущая под вагоном. */
function trackTex(): THREE.CanvasTexture {
  return canvasTex('auc21-track', 512, 128, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#7a7266'
    ctx.fillRect(0, 0, w, h)
    speckle(ctx, w, h, rnd, 3000, 0.25, 3)
    for (let x = 8; x < w; x += 32) {
      ctx.fillStyle = '#4a3a2a'
      ctx.fillRect(x, 12, 16, h - 24)
    }
    ctx.fillStyle = '#c8c4bc'
    ctx.fillRect(0, 30, w, 6)
    ctx.fillRect(0, h - 36, w, 6)
  })
}

export interface Edem {
  group: THREE.Group
  ipp: Doll
  tick(t: number, dt: number): void
}

export function edem(k: Kit): Edem {
  const [ox, oy, oz] = EDEM_AT
  const g = k.group(ox, oy, oz)
  // задник и земля
  k.plane(26, 13, k.glow('#ffffff', 1, alpsTex()), 0.5, 5.2, -7, { parent: g })
  k.box(26, 0.1, 9, k.mat('#6a7058', { rough: 1 }), 0.5, -0.1, -2.5, { parent: g, cast: false })
  // горы на среднем плане — объёмом
  const rock = k.mat('#6e727a', { rough: 0.95 })
  const snow = k.mat('#f4f2ec', { rough: 0.7 })
  for (const [x, z, r, hh] of [
    [-7.5, -5.0, 2.6, 4.6],
    [6.8, -4.6, 3.0, 5.4],
    [9.8, -5.6, 2.2, 4.0],
  ] as const) {
    const c = new THREE.Mesh(new THREE.ConeGeometry(r, hh, 7), rock)
    c.position.set(x, hh / 2, z)
    c.castShadow = true
    g.add(c)
    const s = new THREE.Mesh(new THREE.ConeGeometry(r * 0.36, hh * 0.36, 7), snow)
    s.position.set(x, hh - hh * 0.18 + 0.02, z)
    g.add(s)
  }
  // портал тоннеля Сен-Готард — каменная арка в склоне справа
  const stone = k.mat('#8a8274', { rough: 0.95 })
  const portal = k.group(5.2, 0, -1.6, { parent: g })
  const arch: [number, number][] = [[-1.6, 0], [1.6, 0], [1.6, 3.4], [-1.6, 3.4]]
  const hole: [number, number][] = [[-1.0, 0], [1.0, 0], [1.0, 1.9]]
  for (let i = 1; i < 12; i++) {
    const a = (i / 12) * Math.PI
    hole.push([Math.cos(a), 1.9 + Math.sin(a)])
  }
  hole.push([-1.0, 1.9])
  k.extrude(arch, 0.6, stone, 0, 0, 0.3, { parent: portal, holes: [hole] })
  k.box(2.0, 2.9, 0.1, k.mat('#141210', { rough: 1 }), 0, 0, -0.32, { parent: portal, cast: false })
  k.box(3.6, 0.28, 0.7, stone, 0, 3.4, 0, { parent: portal })
  const sign = canvasTex('auc21-gotthard', 256, 48, (ctx, w, h) => {
    ctx.fillStyle = '#d8d0bc'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#2a241c'
    ctx.font = `bold 28px ${SERIF}`
    ctx.textAlign = 'center'
    ctx.fillText('ST. GOTTHARD', w / 2, 34)
  })
  k.plane(1.6, 0.3, k.mat('#ffffff', { map: sign, rough: 0.8 }), 0, 3.0, 0.32, { parent: portal })
  // путь: бегущие шпалы
  const tt = trackTex()
  tt.wrapS = tt.wrapT = THREE.RepeatWrapping
  const trackM = k.mat('#ffffff', { map: tt, rough: 0.9 })
  tt.repeat.set(6, 1)
  k.box(26, 0.06, 1.8, trackM, 0.5, 0, 0, { parent: g, cast: false })
  // вагоны: последний (с открытой площадкой) и предпоследний, въезжающий в тоннель
  const train = k.group(0, 0, 0, { parent: g })
  const green = k.mat('#5e8064', { rough: 0.5 })
  const dark = k.mat('#1e1c1a', { rough: 0.5, metal: 0.4 })
  const glass = k.mat('#e8d8a0', { rough: 0.3, emissive: '#5a4a20' })
  const car = (cx: number, len: number) => {
    const c = k.group(cx, 0, 0, { parent: train })
    k.box(len, 2.2, 2.6, green, 0, 0.95, 0, { parent: c })
    k.box(len + 0.2, 0.14, 2.8, dark, 0, 3.15, 0, { parent: c })
    for (let i = 0; i < Math.floor(len / 1.2); i++) k.box(0.7, 0.7, 0.02, glass, -len / 2 + 0.8 + i * 1.2, 1.95, 1.31, { parent: c, cast: false })
    k.box(len - 0.4, 0.1, 0.02, k.mat('#c9a24a', { rough: 0.4, metal: 0.7 }), 0, 1.5, 1.311, { parent: c, cast: false })
    for (const wx of [-len / 2 + 1.0, len / 2 - 1.0]) for (const s of [-1, 1]) k.cyl(0.42, 0.42, 0.1, dark, wx, 0.42, s * 1.05, { parent: c, rx: 90, seg: 14 })
    return c
  }
  car(1.4, 6.4)
  car(8.2, 6.4)
  // открытая площадка последнего вагона: пол, решётка, ступени, красный хвостовой фонарь
  const pl = k.group(-2.35, 0, 0, { parent: train })
  k.box(1.1, 0.12, 2.6, dark, 0, 1.15, 0, { parent: pl })
  for (const zz of [-1.25, 1.25]) {
    rod(k, [-0.5, 1.27, zz], [-0.5, 2.15, zz], 0.02, dark, pl, 6)
    rod(k, [0.5, 1.27, zz], [0.5, 2.15, zz], 0.02, dark, pl, 6)
    rod(k, [-0.5, 2.15, zz], [0.5, 2.15, zz], 0.02, dark, pl, 6)
  }
  rod(k, [-0.5, 2.15, -1.25], [-0.5, 2.15, 1.25], 0.02, dark, pl, 6)
  for (let i = 0; i < 9; i++) rod(k, [-0.5, 1.27, -1.1 + i * 0.275], [-0.5, 2.15, -1.1 + i * 0.275], 0.008, dark, pl, 4)
  k.box(0.3, 0.06, 0.7, dark, -0.3, 0.75, 1.4, { parent: pl })
  k.box(0.3, 0.06, 0.7, dark, -0.3, 0.4, 1.4, { parent: pl })
  k.cyl(0.08, 0.08, 0.16, k.glow(RED), -0.56, 1.5, -1.0, { parent: pl, cast: false })
  k.box(0.08, 2.0, 2.6, green, 0.55, 1.15, 0, { parent: pl })
  k.box(0.6, 1.7, 0.04, k.mat('#2e3a30', { rough: 0.5 }), 0.52, 1.27, 0.0, { parent: pl, ry: 90, cast: false })
  k.bake(train)
  // он — в белых брюках, с сигарой
  const STAND: Pose = { sit: false, lean: 0, twist: 0, bow: 0, head: [0, 0, 0] }
  const ipp = doll(k, IPP_EDEM, ox - 2.4, oz + 0.6, { ...STAND, turn: 20, armL: ARMS.back, armR: [70, -10, 110, -40], head: [10, -10, 0] })
  ipp.root.position.y = oy + 1.27
  const cigar = k.group(0, -0.06, 0.04, { parent: ipp.armR.c })
  k.cyl(0.012, 0.012, 0.14, k.mat('#6a4428', { rough: 0.7 }), 0, 0, 0, { parent: cigar, rx: 90, seg: 6 })
  const ember = k.ball(0.013, k.glow('#ff8a3a'), 0, 0, 0.145, { parent: cigar, cast: false })
  const smoke: THREE.Sprite[] = []
  for (let i = 0; i < 6; i++) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDisc('#e8e4dc'), transparent: true, opacity: 0.35, depthWrite: false }))
    s.scale.set(0.12, 0.12, 1)
    g.add(s)
    smoke.push(s)
  }
  // эдельвейсы: белые звёздочки с жёлтой серединкой, тихо падают на голову
  const petal = new THREE.Shape()
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2
    const r = i % 2 ? 0.016 : 0.045
    if (i === 0) petal.moveTo(Math.cos(a) * r, Math.sin(a) * r)
    else petal.lineTo(Math.cos(a) * r, Math.sin(a) * r)
  }
  const flowerGeo = new THREE.ShapeGeometry(petal)
  const flowerM = new THREE.MeshBasicMaterial({ color: '#f8f6ee', side: THREE.DoubleSide })
  const flowers: THREE.Mesh[] = []
  for (let i = 0; i < 14; i++) {
    const f = new THREE.Mesh(flowerGeo, flowerM)
    const c = new THREE.Mesh(new THREE.CircleGeometry(0.012, 8), new THREE.MeshBasicMaterial({ color: '#d8b040', side: THREE.DoubleSide }))
    c.position.z = 0.002
    f.add(c)
    g.add(f)
    flowers.push(f)
  }
  let ox2 = 0
  return {
    group: g,
    ipp,
    tick(t, dt) {
      if (!g.visible) return
      // шпалы бегут назад, вагон покачивается
      ox2 += dt * 1.4
      tt.offset.x = -ox2
      train.position.y = Math.sin(t * 9) * 0.006
      train.rotation.x = Math.sin(t * 2.3) * 0.004
      ipp.root.position.y = oy + 1.27 + Math.sin(t * 9) * 0.006
      ember.scale.setScalar(1 + 0.35 * Math.sin(t * 4))
      // дымок сигары уносит назад, за поезд
      ember.getWorldPosition(_v)
      smoke.forEach((s, i) => {
        const q = (t * 0.35 + i / smoke.length) % 1
        s.position.set(_v.x - ox - q * 0.9, _v.y - oy + q * 0.5, _v.z - oz + Math.sin(q * 5 + i) * 0.05)
        s.scale.setScalar(0.08 + q * 0.3)
        s.material.opacity = 0.4 * (1 - q)
      })
      // эдельвейсы падают вокруг головы и на неё
      const hx = -2.4
      const hz = 0.6
      flowers.forEach((f, i) => {
        const q = (t * 0.09 + i / flowers.length) % 1
        const a = i * 2.39
        const r = 0.05 + (i % 4) * 0.12
        f.position.set(hx + Math.cos(a) * r + Math.sin(t * 0.7 + i) * 0.05, 3.35 - q * 1.6, hz + Math.sin(a) * r)
        f.rotation.set(t * 0.8 + i, t * 0.5 + i * 2, 0)
      })
    },
  }
}

const _v = new THREE.Vector3()

// ───────────── фактура пола тачки и т. п. (общая) ─────────────

/** Доски для подставок и полок (своя фактура сцены). */
export function boardsMat(k: Kit): THREE.Material {
  return tm(k, rep(planks('#7a5a3c', { n: 6, worn: 0.5, key: 'auc21-boards' }), 1), { rough: 0.8 })
}

// ───────────── вставка: квитанция крупно ─────────────

/** Натюрморт для осмотра квитанции — тоже высоко над залом: квитанция на скамье, червонцы, карандаш. */
export const KVIT_AT: V3 = [18, 40, 30]

export function kvitStill(k: Kit): THREE.Group {
  const [x, y, z] = KVIT_AT
  const g = k.group(x, y, z)
  k.box(1.2, 0.05, 0.7, boardsMat(k), 0, -0.05, 0, { parent: g })
  k.box(1.2, 0.3, 0.04, k.mat('#5a3e28', { rough: 0.7 }), 0, -0.35, -0.33, { parent: g })
  k.plane(0.3, 0.2, k.mat('#ffffff', { map: receiptTex(), rough: 0.9 }), 0.02, 0.002, 0.02, { parent: g, rx: -90, rz: 6 })
  // два червонца и мелочь
  const note = canvasTex('auc21-chervonec', 128, 64, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#c8b890'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = '#6a5030'
    ctx.lineWidth = 3
    ctx.strokeRect(5, 5, w - 10, h - 10)
    ctx.fillStyle = '#5a3a20'
    ctx.font = `bold 22px ${SERIF}`
    ctx.textAlign = 'center'
    ctx.fillText('10', w / 2, 40)
    stains(ctx, w, h, rnd, 4, 0.12, 0.3)
  })
  const nm = k.mat('#ffffff', { map: note, rough: 0.9 })
  k.plane(0.16, 0.08, nm, -0.24, 0.004, 0.13, { parent: g, rx: -90, rz: -18 })
  k.plane(0.16, 0.08, nm, -0.27, 0.006, 0.08, { parent: g, rx: -90, rz: 9 })
  for (let i = 0; i < 3; i++) k.cyl(0.013, 0.013, 0.003, k.mat('#c8c0a8', { rough: 0.3, metal: 0.8 }), 0.25 + i * 0.03, 0, 0.12 - i * 0.02, { parent: g, seg: 12, cast: false })
  rod(k, [0.12, 0.006, -0.16], [0.3, 0.006, -0.08], 0.005, k.mat('#a8742a', { rough: 0.6 }), g, 6)
  const l = new THREE.PointLight('#ffe6c0', 3.5, 3, 1.4)
  l.position.set(0.2, 0.9, 0.5)
  g.add(l)
  return g
}
