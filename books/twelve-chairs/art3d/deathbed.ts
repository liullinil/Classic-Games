// Комната тёщи (глава II «Кончина мадам Петуховой») — в объёме.
// Клавдия Ивановна на железной кровати под «стеганым фиолетовым одеялом», голова «в чепце
// интенсивно абрикосового цвета»; у изголовья — тумбочка с керосиновой лампой, в красном углу —
// киот с лампадкой. В задней стене слева — дверь в первую комнату, где горит «чугунная лампа
// с ядром, дробью и пыльными стеклянными цацками» (глава I); у левой стены — изразцовая печь,
// у которой мадам Кузнецова нашла Клавдию Ивановну «в совершенно мертвенном состоянии».
// Четвёртой стены нет: зритель смотрит из +Z.
//
// Время: evening — сумерки за окном, лампа не зажжена; night — горит керосиновая лампа, в окне луна;
//        dusk — сумерки, но лампу уже зажгли; morning — утренний свет.
// Флаги: kl=back|side|rave|up|blue|dead (без флага — back); ipp=stand|sit (без флага его нет);
//        kuz=1 — мадам Кузнецова входит; pince=floor — пенсне на полу (предмет pince).
// Эффекты: tear — слеза «словно ртуть»; pince — пенсне падает, «мелькнув у колен золотой дужкой»;
//          hand — рука «описав полукруг» падает на одеяло; flash и shake (общие) — им вторит лампа.

import * as THREE from 'three'
import type { Scene3D, TimePreset } from '../../../src/stage3d/diorama'
import { ARMS, doll, dollMaterial, type Doll, type DollLook, type Pose } from '../../../src/stage3d/doll'
import { PAT, getManner } from '../../../src/stage3d/doll-parts'
import { wall, type Flags, type Kit, type V3 } from '../../../src/stage3d/kit'
import { canvasTex, plaster, softDisc, speckle, stains, wallpaper } from '../../../src/stage3d/textures'
import { IPPOLIT, KLAVDIA, KUZNETSOVA, ippolit, kuznetsova } from './cast'

const D2R = Math.PI / 180
const clamp01 = (x: number) => Math.min(1, Math.max(0, x))
const smooth = (a: number, b: number, x: number) => {
  const t = clamp01((x - a) / (b - a))
  return t * t * (3 - 2 * t)
}
const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const gauss = (x: number, s: number) => Math.exp(-(x / s) * (x / s))
/** Плавный максимум: одеяло не повторяет каждую впадину. */
const smax = (a: number, b: number, k: number) => {
  const h = Math.max(k - Math.abs(a - b), 0) / k
  return Math.max(a, b) + h * h * k * 0.25
}

// ───────────── размеры ─────────────

const LEFT = -2.4
const RIGHT = 2.4
const BACK = -1.85
const FRONT = 1.25
const CEIL = 2.72
const WT = 0.22

/** Кровать: изножье слева, изголовье справа, задним краем к стене. */
const BED_X0 = -0.82
const BED_X1 = 1.32
const BED_Z0 = BACK + 0.04
const BED_Z1 = BACK + 1.0
/** Верх перины. */
const MATT = 0.6

/** Клавдия Ивановна: ступни, ось тела над периной. */
const KL_X = -0.44
const KL_Z = -1.26
const KL_Y = MATT + 0.12

const WIN = { x: -0.27, y: 1.06, w: 0.66, h: 0.94 }
const DOOR = { x: -2.15, w: 0.76, h: 2.05 }

/** Ипполит Матвеевич у изножья; венский стул (x, z, поворот); куда стул отодвинут «с грохотом». */
const IPP_FOOT: [number, number] = [-1.0, -0.45]
const CHAIR: [number, number, number] = [-0.4, -0.5, 112]
const CHAIR_AWAY: [number, number, number] = [-0.08, 0.02, 150]
const IPP_BLUE: [number, number] = [-0.66, -0.3]
const PINCE_AT: V3 = [-0.47, 0.012, -0.46]
/** Мадам Кузнецова: из первой комнаты — в дверь. */
const KUZ_DOOR: [number, number] = [-1.8, BACK - 0.6]
const KUZ_IN: [number, number] = [-1.58, -1.02]

/** Керосиновая лампа на тумбочке: основание. */
const LAMP: V3 = [1.62, 0.69, BACK + 0.22]
const FLAME: V3 = [LAMP[0], LAMP[1] + 0.25, LAMP[2]]

/** Клавдия Ивановна в постели: ночная кофта вместо платья; чепец — свой, пышный (bonnet). */
const KLAVDIA_BED: DollLook = { ...KLAVDIA, id: 'klav-bed', outfit: { ...KLAVDIA.outfit, coat: '#cfd3d2', shawl: undefined }, hat: undefined }

// ───────────── мелкие помощники ─────────────

function add(geo: THREE.BufferGeometry, m: THREE.Material, parent: THREE.Object3D, x = 0, y = 0, z = 0, rot?: V3, cast = true): THREE.Mesh {
  const ms = new THREE.Mesh(geo, m)
  ms.position.set(x, y, z)
  if (rot) ms.rotation.set(rot[0] * D2R, rot[1] * D2R, rot[2] * D2R)
  ms.castShadow = cast
  ms.receiveShadow = true
  parent.add(ms)
  return ms
}

function ring(R: number, r: number, m: THREE.Material, parent: THREE.Object3D, x: number, y: number, z: number, rot?: V3, arc = Math.PI * 2): THREE.Mesh {
  return add(new THREE.TorusGeometry(R, r, 8, 28, arc), m, parent, x, y, z, rot)
}

function point(k: Kit, p: V3, color: string, power: number, dist: number, decay = 1.7): THREE.PointLight {
  const l = new THREE.PointLight(new THREE.Color(color), power, dist, decay)
  l.position.set(...p)
  k.root.add(l)
  return l
}

/** Сияние вокруг огонька: мягкое пятно, которое всегда смотрит на зрителя. */
function halo(color: string, size: number, opacity: number, parent: THREE.Object3D, p: V3): THREE.Sprite {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDisc(color), transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }))
  s.scale.set(size, size, 1)
  s.position.set(...p)
  parent.add(s)
  return s
}

/** Стекло: ламповое, оконное, аптечное. */
function glass(k: Kit, color = '#dfe8e6', opacity = 0.22): THREE.MeshStandardMaterial {
  return k.mat(color, { rough: 0.06, metal: 0.1, transparent: true, opacity, side: THREE.DoubleSide })
}

/**
 * Покрасить сетку для общего материала кукол: цвет вершин (один или по точке) и номер узора —
 * чепец и подушки тогда ткутся тем же «полотном», что и одежда кукол.
 */
function dollPaint(g: THREE.BufferGeometry, color: string | ((x: number, y: number, z: number) => string), pat: number): THREE.BufferGeometry {
  const pos = g.attributes.position
  const n = pos.count
  const col = new Float32Array(n * 3)
  const c = new THREE.Color()
  for (let i = 0; i < n; i++) {
    c.set(typeof color === 'string' ? color : color(pos.getX(i), pos.getY(i), pos.getZ(i)))
    c.toArray(col, i * 3)
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3))
  g.setAttribute('pat', new THREE.BufferAttribute(new Float32Array(n).fill(pat), 1))
  return g
}

// ───────────── фактуры ─────────────

/** Выцветшие обои: пыльно-розовое поле, двойные полоски, букетики роз со сдвигом на полраппорта. */
function wallpaperTex(): THREE.CanvasTexture {
  return canvasTex('db-wallpaper', 512, 600, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#b9a199'
    ctx.fillRect(0, 0, w, h)
    for (let x = 0; x < w; x += 128) {
      ctx.fillStyle = 'rgba(122,86,82,0.22)'
      ctx.fillRect(x + 60, 0, 2, h)
      ctx.fillRect(x + 67, 0, 2, h)
      ctx.fillStyle = 'rgba(238,224,208,0.2)'
      ctx.fillRect(x + 63.5, 0, 2, h)
    }
    const bouquet = (cx: number, cy: number, sc: number) => {
      ctx.fillStyle = 'rgba(100,112,86,0.72)'
      for (const [dx, dy, a] of [[-15, 7, -0.6], [15, 9, 0.7], [-6, 17, -0.2], [9, -13, 2.4], [-11, -11, -2.3]]) {
        ctx.beginPath()
        ctx.ellipse(cx + dx * sc, cy + dy * sc, 9 * sc, 3.8 * sc, a, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.strokeStyle = 'rgba(92,100,78,0.7)'
      ctx.lineWidth = 1.6 * sc
      ctx.beginPath()
      ctx.moveTo(cx, cy + 4 * sc)
      ctx.quadraticCurveTo(cx + 3 * sc, cy + 19 * sc, cx - 3 * sc, cy + 30 * sc)
      ctx.stroke()
      for (const [dx, dy, r] of [[0, 0, 9], [-12, -3, 6], [11, 2, 6.5]]) {
        const x = cx + dx * sc
        const y = cy + dy * sc
        ctx.fillStyle = 'rgba(148,94,98,0.9)'
        ctx.beginPath()
        ctx.arc(x, y, r * sc, 0, Math.PI * 2)
        ctx.fill()
        ctx.strokeStyle = 'rgba(108,62,68,0.8)'
        ctx.lineWidth = 1.2 * sc
        ctx.beginPath()
        ctx.arc(x + 0.5 * sc, y - 0.5 * sc, r * 0.56 * sc, 0.4, 5.2)
        ctx.stroke()
        ctx.beginPath()
        ctx.arc(x - 0.5 * sc, y + 0.4 * sc, r * 0.28 * sc, 2.4, 7.6)
        ctx.stroke()
        ctx.fillStyle = 'rgba(216,172,166,0.45)'
        ctx.beginPath()
        ctx.arc(x - r * 0.35 * sc, y - r * 0.35 * sc, r * 0.3 * sc, 0, Math.PI * 2)
        ctx.fill()
      }
    }
    for (const [cx, cy] of [[128, 150], [128, 450], [384, 0], [384, 300], [384, 600]]) bouquet(cx, cy, 1.25)
    ctx.fillStyle = 'rgba(116,96,90,0.5)'
    for (const [cx, cy] of [[0, 300], [512, 300], [0, 0], [512, 0], [0, 600], [512, 600], [256, 150], [256, 450]]) {
      for (let i = 0; i < 3; i++) {
        ctx.beginPath()
        ctx.arc(cx + (i - 1) * 6, cy + Math.abs(i - 1) * 5, 2.3, 0, Math.PI * 2)
        ctx.fill()
      }
    }
    // шов между полотнищами
    ctx.fillStyle = 'rgba(58,40,36,0.28)'
    ctx.fillRect(0, 0, 2, h)
    ctx.fillStyle = 'rgba(240,226,210,0.22)'
    ctx.fillRect(2, 0, 2, h)
    stains(ctx, w, h, rnd, 14, 0.2, 0.35)
    speckle(ctx, w, h, rnd, 4000, 0.09)
  })
}

/** Крашеный пол: доски вдоль комнаты, краска стёрта там, где ходят. */
function floorTex(): THREE.CanvasTexture {
  return canvasTex('db-floor', 512, 512, (ctx, w, h, rnd) => {
    const n = 6
    const bw = w / n
    for (let i = 0; i < n; i++) {
      const x = i * bw
      const k = 0.86 + rnd() * 0.22
      ctx.fillStyle = `rgb(${Math.round(112 * k)},${Math.round(64 * k)},${Math.round(42 * k)})`
      ctx.fillRect(x, 0, bw, h)
      for (let j = 0; j < 28; j++) {
        ctx.strokeStyle = `rgba(${rnd() < 0.5 ? '30,16,8' : '200,150,110'},${0.05 + rnd() * 0.08})`
        ctx.lineWidth = 0.6 + rnd() * 1.2
        const xx = x + rnd() * bw
        ctx.beginPath()
        ctx.moveTo(xx, 0)
        ctx.bezierCurveTo(xx + (rnd() - 0.5) * 8, h * 0.3, xx + (rnd() - 0.5) * 8, h * 0.7, xx + (rnd() - 0.5) * 6, h)
        ctx.stroke()
      }
      for (let j = 0; j < 5; j++) {
        ctx.fillStyle = `rgba(166,126,86,${0.12 + rnd() * 0.22})`
        ctx.beginPath()
        ctx.ellipse(x + bw * (0.2 + rnd() * 0.6), rnd() * h, bw * (0.15 + rnd() * 0.25), 20 + rnd() * 90, 0, 0, Math.PI * 2)
        ctx.fill()
      }
      const jy = rnd() * h
      ctx.fillStyle = 'rgba(16,8,4,0.7)'
      ctx.fillRect(x, jy, bw, 2)
      ctx.fillStyle = 'rgba(20,14,10,0.9)'
      for (const yy of [jy - 9, jy + 11]) {
        ctx.beginPath()
        ctx.arc(x + bw * 0.25, yy, 2, 0, 7)
        ctx.arc(x + bw * 0.75, yy, 2, 0, 7)
        ctx.fill()
      }
      ctx.fillStyle = 'rgba(12,6,3,0.85)'
      ctx.fillRect(x, 0, 2.5, h)
      ctx.fillStyle = 'rgba(220,170,120,0.12)'
      ctx.fillRect(x + 2.5, 0, 1.5, h)
    }
    stains(ctx, w, h, rnd, 10, 0.25)
    speckle(ctx, w, h, rnd, 5000, 0.12)
  })
}

/** Тик матраса и перины: полоски вдоль. */
function tickingTex(): THREE.CanvasTexture {
  return canvasTex('db-ticking', 128, 128, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#d6ccb4'
    ctx.fillRect(0, 0, w, h)
    for (let x = 0; x < w; x += 32) {
      ctx.fillStyle = '#7d5a56'
      ctx.fillRect(x + 4, 0, 7, h)
      ctx.fillRect(x + 15, 0, 2, h)
    }
    speckle(ctx, w, h, rnd, 600, 0.1)
  })
}

/** Стёганый атлас: ромбы строчки, в каждом ромбе — отлив. Повтор — 2·QP метра. */
function quiltTex(): THREE.CanvasTexture {
  return canvasTex('db-quilt', 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#563a74'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i <= 4; i++)
      for (let j = 0; j <= 4; j++) {
        if ((i + j) % 2 === 0) continue
        const g = ctx.createRadialGradient(i * 128 - 20, j * 128 - 24, 4, i * 128, j * 128, 120)
        g.addColorStop(0, 'rgba(196,170,228,0.34)')
        g.addColorStop(0.55, 'rgba(150,120,190,0.12)')
        g.addColorStop(1, 'rgba(0,0,0,0)')
        ctx.fillStyle = g
        ctx.fillRect(i * 128 - 128, j * 128 - 128, 256, 256)
      }
    ctx.lineWidth = 3
    ctx.setLineDash([8, 5])
    ctx.strokeStyle = 'rgba(34,18,50,0.85)'
    for (let k = -2; k <= 4; k++) {
      ctx.beginPath()
      ctx.moveTo(k * 256, 0)
      ctx.lineTo(k * 256 - 512, 512)
      ctx.moveTo(k * 256, 0)
      ctx.lineTo(k * 256 + 512, 512)
      ctx.stroke()
    }
    ctx.setLineDash([])
    // «пуговки» на пересечениях строчки
    ctx.fillStyle = 'rgba(150,120,186,0.9)'
    for (let i = 0; i <= 4; i++)
      for (let j = 0; j <= 4; j++) {
        if ((i + j) % 2 === 1) continue
        ctx.beginPath()
        ctx.arc(i * 128, j * 128, 5, 0, 7)
        ctx.fill()
      }
    speckle(ctx, w, h, rnd, 1800, 0.07)
  })
}

/** Кружево: полупрозрачный тюль, «соты», розетки; scallop — фестоны по нижнему краю. */
function laceTex(scallop: boolean): THREE.CanvasTexture {
  return canvasTex('db-lace' + (scallop ? '-edge' : ''), 256, 256, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h)
    const bottom = scallop ? h - 40 : h
    ctx.fillStyle = 'rgba(244,240,230,0.34)'
    ctx.fillRect(0, 0, w, bottom)
    ctx.strokeStyle = 'rgba(247,243,234,0.95)'
    ctx.lineWidth = 2.4
    for (let y = 8; y < bottom; y += 16)
      for (let x = 0; x <= w; x += 16) {
        ctx.beginPath()
        ctx.arc(x + ((y - 8) / 16) % 2 * 8, y, 6.5, 0, Math.PI * 2)
        ctx.stroke()
      }
    ctx.fillStyle = 'rgba(248,245,238,1)'
    const rosettes = scallop ? [[64, 96], [192, 96]] : [[64, 64], [192, 192], [192, 64], [64, 192]]
    for (const [cx, cy] of rosettes) {
      for (let a = 0; a < 8; a++) {
        ctx.beginPath()
        ctx.ellipse(cx + Math.cos((a * Math.PI) / 4) * 14, cy + Math.sin((a * Math.PI) / 4) * 14, 9, 4.5, (a * Math.PI) / 4, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.beginPath()
      ctx.arc(cx, cy, 7, 0, 7)
      ctx.fill()
    }
    if (scallop) {
      ctx.lineWidth = 6
      ctx.beginPath()
      for (let x = 0; x <= w; x += 32) ctx.arc(x + 16, bottom + 4, 16, Math.PI, 0, true)
      ctx.stroke()
      ctx.lineWidth = 3
      ctx.beginPath()
      ctx.moveTo(0, bottom - 2)
      ctx.lineTo(w, bottom - 2)
      ctx.stroke()
    }
  })
}

/** Кружевной материал: просвечивает (у окна ещё и светится сам — тюль против неба). */
function laceMat(scallop: boolean, nx: number, ny: number): THREE.MeshStandardMaterial {
  const t = laceTex(scallop).clone()
  t.wrapS = t.wrapT = THREE.RepeatWrapping
  t.repeat.set(nx, ny)
  t.needsUpdate = true
  return new THREE.MeshStandardMaterial({ map: t, transparent: true, alphaTest: 0.08, depthWrite: false, side: THREE.DoubleSide, roughness: 0.95, color: new THREE.Color('#f2ede2'), emissive: new THREE.Color('#e8e4da'), emissiveIntensity: 0 })
}

/** Изразец: белая глазурь, валик рамки, кобальтовый цветок; четвертинки узора по углам. */
function tileTex(): THREE.CanvasTexture {
  return canvasTex('db-tile', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#ebe7dc'
    ctx.fillRect(0, 0, w, h)
    const g = ctx.createRadialGradient(110, 100, 10, 128, 128, 190)
    g.addColorStop(0, 'rgba(255,255,255,0.35)')
    g.addColorStop(1, 'rgba(120,110,96,0.18)')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#8f887c'
    ctx.fillRect(0, 0, w, 5)
    ctx.fillRect(0, 0, 5, h)
    ctx.strokeStyle = 'rgba(255,255,255,0.85)'
    ctx.lineWidth = 4
    ctx.strokeRect(16, 16, w - 30, h - 30)
    ctx.strokeStyle = 'rgba(110,100,88,0.45)'
    ctx.lineWidth = 3
    ctx.strokeRect(22, 22, w - 42, h - 42)
    ctx.fillStyle = '#2c4b86'
    for (let a = 0; a < 4; a++) {
      const ang = (a * Math.PI) / 2
      ctx.beginPath()
      ctx.ellipse(128 + Math.cos(ang) * 30, 128 + Math.sin(ang) * 30, 26, 13, ang, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.fillStyle = '#4f6fa6'
    for (let a = 0; a < 4; a++) {
      const ang = Math.PI / 4 + (a * Math.PI) / 2
      ctx.beginPath()
      ctx.ellipse(128 + Math.cos(ang) * 44, 128 + Math.sin(ang) * 44, 16, 6, ang, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.fillStyle = '#ebe7dc'
    ctx.beginPath()
    ctx.arc(128, 128, 11, 0, 7)
    ctx.fill()
    ctx.fillStyle = '#2c4b86'
    ctx.beginPath()
    ctx.arc(128, 128, 6, 0, 7)
    ctx.fill()
    ctx.strokeStyle = '#2c4b86'
    ctx.lineWidth = 5
    for (const [cx, cy, a0] of [[0, 0, 0], [256, 0, Math.PI / 2], [256, 256, Math.PI], [0, 256, -Math.PI / 2]]) {
      ctx.beginPath()
      ctx.arc(cx, cy, 34, a0, a0 + Math.PI / 2)
      ctx.stroke()
    }
    ctx.strokeStyle = 'rgba(70,60,50,0.18)'
    ctx.lineWidth = 0.8
    for (let i = 0; i < 9; i++) {
      let x = rnd() * w
      let y = rnd() * h
      ctx.beginPath()
      ctx.moveTo(x, y)
      for (let j = 0; j < 6; j++) {
        x += (rnd() - 0.5) * 40
        y += (rnd() - 0.5) * 40
        ctx.lineTo(x, y)
      }
      ctx.stroke()
    }
  })
}

/** Казанская икона в окладе: всё — тиснёный металл, кроме ликов. */
function iconTex(): THREE.CanvasTexture {
  return canvasTex('db-icon', 256, 320, (ctx, w, h, rnd) => {
    const g = ctx.createLinearGradient(0, 0, w, h)
    g.addColorStop(0, '#c9a24c')
    g.addColorStop(0.5, '#a9832f')
    g.addColorStop(1, '#d3b062')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = 'rgba(255,236,170,0.5)'
    for (let x = 10; x < w; x += 12) for (const y of [10, h - 10]) ctx.fillRect(x, y - 2, 4, 4)
    for (let y = 10; y < h; y += 12) for (const x of [10, w - 10]) ctx.fillRect(x - 2, y, 4, 4)
    ctx.strokeStyle = 'rgba(90,60,20,0.6)'
    ctx.lineWidth = 3
    ctx.strokeRect(22, 22, w - 44, h - 44)
    // складки мафория — чеканка
    ctx.strokeStyle = 'rgba(110,76,26,0.55)'
    ctx.lineWidth = 2
    for (let i = 0; i < 14; i++) {
      ctx.beginPath()
      ctx.moveTo(60 + i * 10, 170)
      ctx.quadraticCurveTo(70 + i * 9, 240, 50 + i * 12, 296)
      ctx.stroke()
    }
    const haloAt = (x: number, y: number, r: number) => {
      ctx.fillStyle = '#e2c271'
      ctx.beginPath()
      ctx.arc(x, y, r, 0, Math.PI * 2)
      ctx.fill()
      ctx.strokeStyle = 'rgba(120,84,30,0.7)'
      ctx.lineWidth = 1.5
      for (let a = 0; a < 24; a++) {
        ctx.beginPath()
        ctx.moveTo(x + Math.cos(a / 3.82) * r * 0.6, y + Math.sin(a / 3.82) * r * 0.6)
        ctx.lineTo(x + Math.cos(a / 3.82) * r, y + Math.sin(a / 3.82) * r)
        ctx.stroke()
      }
    }
    haloAt(140, 118, 60)
    haloAt(92, 196, 30)
    const face = (x: number, y: number, rx: number, ry: number, tilt: number) => {
      ctx.fillStyle = '#6a4630'
      ctx.beginPath()
      ctx.ellipse(x, y, rx, ry, tilt, 0, Math.PI * 2)
      ctx.fill()
      ctx.strokeStyle = 'rgba(30,16,8,0.85)'
      ctx.lineWidth = 1.6
      ctx.beginPath()
      ctx.moveTo(x - rx * 0.55, y - ry * 0.12)
      ctx.lineTo(x - rx * 0.15, y - ry * 0.16)
      ctx.moveTo(x + rx * 0.15, y - ry * 0.16)
      ctx.lineTo(x + rx * 0.55, y - ry * 0.12)
      ctx.moveTo(x, y - ry * 0.1)
      ctx.lineTo(x - rx * 0.06, y + ry * 0.35)
      ctx.moveTo(x - rx * 0.2, y + ry * 0.55)
      ctx.lineTo(x + rx * 0.2, y + ry * 0.55)
      ctx.stroke()
    }
    face(142, 126, 24, 32, 0.12)
    face(94, 198, 13, 16, -0.1)
    ctx.fillStyle = '#6a4630'
    ctx.beginPath()
    ctx.ellipse(112, 236, 9, 6, 0.5, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = 'rgba(70,40,16,0.9)'
    ctx.font = 'bold 18px Georgia, serif'
    ctx.fillText('МР', 30, 52)
    ctx.fillText('ѲУ', 196, 52)
    speckle(ctx, w, h, rnd, 1800, 0.18)
  })
}

/** Циферблат ходиков: римские цифры, в середине — роза. */
function dialTex(): THREE.CanvasTexture {
  return canvasTex('db-dial', 128, 128, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#e6ddc6'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = '#2a2420'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.arc(64, 64, 54, 0, 7)
    ctx.stroke()
    ctx.fillStyle = '#2a2420'
    ctx.font = 'bold 13px Georgia, serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    const R = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI']
    R.forEach((s, i) => {
      const a = (i / 12) * Math.PI * 2 - Math.PI / 2
      ctx.fillText(s, 64 + Math.cos(a) * 43, 64 + Math.sin(a) * 43)
    })
    ctx.fillStyle = 'rgba(176,60,52,0.85)'
    ctx.beginPath()
    ctx.arc(64, 82, 8, 0, 7)
    ctx.fill()
    ctx.fillStyle = 'rgba(80,110,70,0.85)'
    ctx.beginPath()
    ctx.ellipse(52, 86, 8, 3, 0.4, 0, 7)
    ctx.ellipse(76, 86, 8, 3, -0.4, 0, 7)
    ctx.fill()
    speckle(ctx, w, h, rnd, 500, 0.12)
  })
}

/** Фотокарточка в чёрной овальной рамке (прозрачна вокруг): дочь или покойный муж. */
function photoTex(who: 'daughter' | 'husband'): THREE.CanvasTexture {
  return canvasTex('db-photo-' + who, 128, 160, (ctx, w, h, rnd) => {
    ctx.clearRect(0, 0, w, h)
    ctx.save()
    ctx.beginPath()
    ctx.ellipse(64, 80, 54, 72, 0, 0, Math.PI * 2)
    ctx.clip()
    const g = ctx.createRadialGradient(64, 70, 10, 64, 80, 80)
    g.addColorStop(0, '#d9c49c')
    g.addColorStop(1, '#6e5a40')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#2e241b'
    ctx.beginPath()
    ctx.ellipse(64, 152, 46, 44, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#c9ad84'
    ctx.beginPath()
    ctx.ellipse(64, 70, 17, 22, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#3a2c20'
    if (who === 'daughter') {
      ctx.beginPath()
      ctx.ellipse(64, 50, 22, 14, 0, Math.PI, 0)
      ctx.fill()
      ctx.beginPath()
      ctx.arc(64, 36, 10, 0, 7)
      ctx.fill()
      ctx.fillStyle = '#efe4cc'
      ctx.fillRect(56, 92, 16, 12)
    } else {
      ctx.beginPath()
      ctx.ellipse(64, 54, 18, 9, 0, Math.PI, 0)
      ctx.fill()
      ctx.beginPath()
      ctx.ellipse(64, 86, 15, 13, 0, 0, Math.PI)
      ctx.fill()
    }
    speckle(ctx, w, h, rnd, 900, 0.2)
    ctx.restore()
    ctx.strokeStyle = '#141110'
    ctx.lineWidth = 12
    ctx.beginPath()
    ctx.ellipse(64, 80, 56, 74, 0, 0, Math.PI * 2)
    ctx.stroke()
    ctx.strokeStyle = 'rgba(210,180,110,0.8)'
    ctx.lineWidth = 1.5
    ctx.beginPath()
    ctx.ellipse(64, 80, 50, 68, 0, 0, Math.PI * 2)
    ctx.stroke()
  })
}

/** Рушник: белёное полотно, на концах — красная вышивка крестом, кружевной край. */
function towelTex(): THREE.CanvasTexture {
  return canvasTex('db-towel', 128, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#ece6d8'
    ctx.fillRect(0, 0, w, h)
    for (let y = 0; y < h; y += 3) {
      ctx.fillStyle = `rgba(0,0,0,${0.02 + rnd() * 0.03})`
      ctx.fillRect(0, y, w, 1)
    }
    const red = '#b3241a'
    const band = (y0: number) => {
      ctx.fillStyle = red
      ctx.fillRect(6, y0, w - 12, 5)
      ctx.fillRect(6, y0 + 52, w - 12, 5)
      for (let x = 8; x < w - 8; x += 28) {
        ctx.beginPath()
        ctx.moveTo(x + 14, y0 + 12)
        ctx.lineTo(x + 26, y0 + 30)
        ctx.lineTo(x + 14, y0 + 48)
        ctx.lineTo(x + 2, y0 + 30)
        ctx.closePath()
        ctx.fill()
        ctx.fillStyle = '#ece6d8'
        ctx.fillRect(x + 11, y0 + 27, 6, 6)
        ctx.fillStyle = red
      }
    }
    band(h - 170)
    band(h - 100)
    ctx.fillStyle = red
    for (let x = 4; x < w; x += 10) ctx.fillRect(x, h - 118, 4, 4)
    ctx.clearRect(0, h - 26, w, 26)
    ctx.fillStyle = '#ece6d8'
    for (let x = 0; x < w; x += 16) {
      ctx.beginPath()
      ctx.moveTo(x, h - 26)
      ctx.lineTo(x + 16, h - 26)
      ctx.lineTo(x + 8, h - 6)
      ctx.closePath()
      ctx.fill()
    }
  })
}

/** Половик-дорожка: полосы поперёк, домотканое переплетение. */
function rugTex(): THREE.CanvasTexture {
  return canvasTex('db-rug', 512, 128, (ctx, w, h, rnd) => {
    const pal = ['#6c2a24', '#9c7a3e', '#4a5560', '#7a4a30', '#c2ad86', '#3a2c26', '#8a3a2e']
    let x = 0
    while (x < w) {
      const bw = 6 + Math.floor(rnd() * 26)
      ctx.fillStyle = pal[Math.floor(rnd() * pal.length)]
      ctx.fillRect(x, 0, bw, h)
      x += bw
    }
    for (let y = 0; y < h; y += 3) {
      ctx.fillStyle = `rgba(0,0,0,${0.06 + rnd() * 0.08})`
      ctx.fillRect(0, y, w, 1)
    }
    for (let i = 0; i < 2500; i++) {
      ctx.fillStyle = `rgba(${rnd() < 0.5 ? '0,0,0' : '255,240,220'},${rnd() * 0.12})`
      ctx.fillRect(rnd() * w, rnd() * h, 3, 1)
    }
    ctx.fillStyle = 'rgba(30,20,16,0.5)'
    ctx.fillRect(0, 0, w, 6)
    ctx.fillRect(0, h - 6, w, 6)
  })
}

/** Небо за окном: сумерки, ночь с луной, утро. */
function skyTex(kind: 'evening' | 'night' | 'dusk' | 'morning'): THREE.CanvasTexture {
  return canvasTex('db-sky-' + kind, 128, 256, (ctx, w, h, rnd) => {
    const stops: Record<typeof kind, string[]> = {
      // «на фоне иссякающей зари»: сверху синеет, у крыш ещё розовато
      evening: ['#2c3c50', '#4f6274', '#8b7e7a', '#b08870'],
      dusk: ['#1c2636', '#3c4658', '#8a5a48', '#b06a40'],
      night: ['#050b12', '#0a1620', '#10222c', '#152c34'],
      morning: ['#9fb3c0', '#c9d3d6', '#e8e2d0', '#f2e6c8'],
    }
    const g = ctx.createLinearGradient(0, 0, 0, h)
    stops[kind].forEach((c, i) => g.addColorStop(i / 3, c))
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    if (kind === 'night') {
      for (let i = 0; i < 40; i++) {
        ctx.fillStyle = `rgba(230,240,230,${0.3 + rnd() * 0.6})`
        ctx.fillRect(rnd() * w, rnd() * h * 0.7, 1.4, 1.4)
      }
      // «мятный свет» луны
      const m = ctx.createRadialGradient(84, 70, 4, 84, 70, 46)
      m.addColorStop(0, 'rgba(200,240,214,0.55)')
      m.addColorStop(1, 'rgba(200,240,214,0)')
      ctx.fillStyle = m
      ctx.fillRect(30, 20, 110, 110)
      ctx.fillStyle = '#d8f2df'
      ctx.beginPath()
      ctx.arc(84, 70, 11, 0, 7)
      ctx.fill()
      ctx.fillStyle = 'rgba(150,190,165,0.6)'
      ctx.beginPath()
      ctx.arc(80, 67, 3, 0, 7)
      ctx.arc(88, 74, 2, 0, 7)
      ctx.fill()
    }
  })
}

/** Силуэты за окном: соседский домик с трубой, голая берёза, забор. */
function outsideTex(): THREE.CanvasTexture {
  return canvasTex('db-outside', 512, 256, (ctx, w, h, rnd) => {
    ctx.clearRect(0, 0, w, h)
    ctx.fillStyle = '#161b22'
    ctx.beginPath()
    ctx.moveTo(40, h)
    ctx.lineTo(40, 170)
    ctx.lineTo(150, 120)
    ctx.lineTo(260, 170)
    ctx.lineTo(260, h)
    ctx.fill()
    ctx.fillRect(196, 112, 22, 40)
    ctx.fillRect(0, 214, w, 42)
    for (let x = 0; x < w; x += 14) ctx.fillRect(x, 200 + rnd() * 6, 10, 20)
    // окошко соседей теплится
    ctx.fillStyle = 'rgba(230,170,90,0.55)'
    ctx.fillRect(120, 188, 18, 20)
    ctx.fillStyle = '#161b22'
    ctx.lineCap = 'round'
    const branch = (x: number, y: number, a: number, len: number, wd: number, depth: number) => {
      const x2 = x + Math.cos(a) * len
      const y2 = y + Math.sin(a) * len
      ctx.strokeStyle = '#161b22'
      ctx.lineWidth = wd
      ctx.beginPath()
      ctx.moveTo(x, y)
      ctx.lineTo(x2, y2)
      ctx.stroke()
      if (depth <= 0) return
      branch(x2, y2, a - 0.35 - rnd() * 0.3, len * 0.72, wd * 0.62, depth - 1)
      branch(x2, y2, a + 0.3 + rnd() * 0.3, len * 0.7, wd * 0.62, depth - 1)
    }
    branch(392, h, -Math.PI / 2, 70, 9, 6)
  })
}

/** Аптечная сигнатура: бумажный ярлык с рецептом. */
function labelTex(): THREE.CanvasTexture {
  return canvasTex('db-label', 64, 160, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#efe8d6'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = 'rgba(40,40,80,0.8)'
    ctx.lineWidth = 1.4
    for (let y = 24; y < h - 10; y += 11) {
      ctx.beginPath()
      ctx.moveTo(6, y)
      for (let x = 6; x < w - 6; x += 5) ctx.lineTo(x, y + (rnd() - 0.5) * 4)
      ctx.stroke()
    }
    ctx.fillStyle = '#b3241a'
    ctx.fillRect(0, 0, w, 8)
  })
}

/** Плетёное («венское») сиденье. */
function caneTex(): THREE.CanvasTexture {
  return canvasTex('db-cane', 128, 128, (ctx, w, h) => {
    ctx.fillStyle = '#b8935a'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#2a1e12'
    for (let y = 0; y < h; y += 16)
      for (let x = 0; x < w; x += 16) {
        ctx.beginPath()
        ctx.arc(x + 8, y + 8, 4.2, 0, 7)
        ctx.fill()
      }
    ctx.strokeStyle = 'rgba(232,206,150,0.6)'
    ctx.lineWidth = 2
    for (let i = -h; i < w; i += 16) {
      ctx.beginPath()
      ctx.moveTo(i, 0)
      ctx.lineTo(i + h, h)
      ctx.moveTo(i + h, 0)
      ctx.lineTo(i, h)
      ctx.stroke()
    }
  })
}

// ───────────── шитые детали ─────────────

const APRICOT = '#f2903c'

/**
 * Чепец «интенсивно абрикосового цвета, который был в какой-то моде в каком-то году, когда дамы
 * носили „шантеклер“»: пышная тулья на сборке, гофрированная оборка вокруг лица, ленты бантом
 * под подбородком. Координаты — головы куклы (лицо смотрит в +Z); s — масштаб куклы.
 */
function bonnet(s: number): THREE.Group {
  const g = new THREE.Group()
  const m = dollMaterial()
  const part = (geo: THREE.BufferGeometry, color: string) => {
    const ms = new THREE.Mesh(dollPaint(geo, color, PAT.cloth), m)
    ms.castShadow = true
    ms.receiveShadow = true
    g.add(ms)
    return ms
  }
  // тулья: «шапка» над теменем, затылком и седым пучком, сборки сбегают к макушке
  const cap = 0.68 * Math.PI
  const crown = new THREE.SphereGeometry(1, 48, 22, 0, Math.PI * 2, 0, cap)
  const cp = crown.attributes.position
  for (let i = 0; i < cp.count; i++) {
    const x = cp.getX(i)
    const y = cp.getY(i)
    const z = cp.getZ(i)
    const polar = Math.acos(Math.max(-1, Math.min(1, y)))
    const f = 1 + Math.sin(Math.atan2(z, x) * 16) * 0.028 * smooth(0.12, 0.85, polar / cap) + 0.03 * smooth(0.75, 1, polar / cap)
    cp.setXYZ(i, x * f, y * f, z * f)
  }
  crown.scale(0.103 * s, 0.114 * s, 0.124 * s)
  crown.computeVertexNormals()
  const cm = part(crown, APRICOT)
  cm.rotation.x = -0.64
  cm.position.set(0, 0.062 * s, -0.036 * s)
  // оборка: трубка по овалу лица от уха до уха, гофре — волнами вдоль
  const pts: THREE.Vector3[] = []
  for (let i = 0; i <= 24; i++) {
    const th = (-116 + (232 * i) / 24) * D2R
    pts.push(new THREE.Vector3(0.097 * Math.sin(th) * s, (-0.006 + 0.103 * Math.cos(th)) * s, (0.016 + 0.074 * Math.cos(th)) * s))
  }
  const TS = 160
  const RS = 8
  const frill = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), TS, 0.0145 * s, RS, false)
  const fp = frill.attributes.position
  const fn = frill.attributes.normal
  for (let i = 0; i <= TS; i++)
    for (let j = 0; j <= RS; j++) {
      const id = i * (RS + 1) + j
      const w = Math.sin((i / TS) * Math.PI * 38) * 0.0055 * s
      fp.setXYZ(id, fp.getX(id) + fn.getX(id) * w, fp.getY(id) + fn.getY(id) * w, fp.getZ(id) + fn.getZ(id) * w)
    }
  frill.computeVertexNormals()
  part(frill, '#f7aa5c')
  // завязки — к банту под подбородком; бант: две петли, узелок, концы
  const RB = '#e07a30'
  const tube = (a: V3, b: V3, c: V3, r: number) =>
    part(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([a, b, c].map(([x, y, z]) => new THREE.Vector3(x * s, y * s, z * s))), 12, r * s, 6, false), RB)
  for (const side of [-1, 1]) {
    tube([side * 0.088, -0.048, -0.016], [side * 0.07, -0.1, 0.03], [side * 0.022, -0.13, 0.068], 0.0072)
    const loop = part(new THREE.TorusGeometry(0.017 * s, 0.0058 * s, 6, 16), RB)
    loop.position.set(side * 0.025 * s, -0.134 * s, 0.078 * s)
    loop.rotation.set(0.1, side * 0.22, side * 0.62)
    loop.scale.set(1.3, 0.7, 0.8)
    tube([side * 0.006, -0.14, 0.08], [side * 0.014, -0.165, 0.078], [side * 0.024, -0.192, 0.072], 0.0055)
  }
  const knot = part(new THREE.SphereGeometry(0.0095 * s, 10, 8), RB)
  knot.position.set(0, -0.133 * s, 0.081 * s)
  return g
}

/** Пуховая подушка: края стянуты к шву, середина взбита, углы-«ушки»; по краю наволочки — светлая прошва. */
function pillowGeo(W: number, Dp: number, T: number): THREE.BufferGeometry {
  const g = new THREE.BoxGeometry(1, 1, 1, 22, 6, 22)
  const pos = g.attributes.position
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i) * 2
    const y = pos.getY(i) * 2
    const z = pos.getZ(i) * 2
    // взбита подушкой: толще всего посередине, к шву сходит на нет
    const puff = Math.pow(Math.max(0, (1 - x * x) * (1 - z * z)), 0.95)
    const ear = Math.pow(Math.abs(x * z), 6)
    // заломы: от углов к середине и мелкая рябь наволочки
    const r = Math.min(1, Math.hypot(x, z) / 1.414)
    const wr = Math.sin(Math.atan2(z, x) * 8) * 0.009 * r * (1 - r) * 4 + Math.sin(x * 9 + Math.sin(z * 5) * 2) * 0.005 + Math.sin(z * 7 + x * 4) * 0.004
    // края стянуты к середине (между «ушками» наволочка провисает), бока чуть оседают
    const sag = 1 - 0.07 * (1 - Math.abs(y)) * (1 - ear)
    const pinchX = 1 - 0.07 * (1 - z * z)
    const pinchZ = 1 - 0.07 * (1 - x * x)
    pos.setXYZ(i, x * (W / 2) * sag * pinchX * (1 + 0.05 * ear), y * T * (0.05 + 0.45 * puff) + wr * Math.sqrt(puff) * Math.sign(y) + 0.012 * ear, z * (Dp / 2) * sag * pinchZ * (1 + 0.05 * ear))
  }
  g.computeVertexNormals()
  return dollPaint(g, (x, _y, z) => (Math.max(Math.abs(x) / (W / 2), Math.abs(z) / (Dp / 2)) > 0.9 ? '#f4f0e6' : '#e4ddcc'), PAT.cloth)
}

// ───────────── комната ─────────────

function room(k: Kit): void {
  const g = k.group()
  const wp = k.tex(wallpaperTex(), [0.53, 0.62], { rough: 0.95 })
  // задняя стена — с дверью и окном; углы перекрыты, чтобы свет не сочился
  wall(k, RIGHT - LEFT + WT * 2, CEIL + 0.1, wp, LEFT - WT, 0, BACK, [
    [DOOR.x - LEFT + WT, 0, DOOR.w, DOOR.h],
    [WIN.x - LEFT + WT, WIN.y, WIN.w, WIN.h],
  ], { parent: g, thick: WT })
  wall(k, FRONT - BACK, CEIL + 0.1, wp, LEFT, 0, FRONT, [], { parent: g, thick: WT, ry: 90 })
  wall(k, FRONT - BACK, CEIL + 0.1, wp, RIGHT, 0, BACK, [], { parent: g, thick: WT, ry: -90 })
  // пол
  k.box(RIGHT - LEFT + WT * 2, 0.12, FRONT - BACK + WT, k.texN(floorTex(), 4, 2.6, { rough: 0.8 }), 0, -0.12, (FRONT + BACK - WT) / 2, { parent: g })
  // потолок: побелка, над лампой — копоть
  const ceil = k.texN(plaster('#ddd6c6', { worn: 0.15, key: 'db-ceil' }), 3, 2, { rough: 1 })
  k.box(RIGHT - LEFT + WT * 2, 0.14, FRONT - BACK + WT, ceil, 0, CEIL, (FRONT + BACK - WT) / 2, { parent: g })
  // плинтус и карниз
  const base = k.mat('#3c2a1e', { rough: 0.7 })
  const cornice = k.mat('#e0d8c6', { rough: 0.9 })
  k.box(DOOR.x - 0.09 - LEFT, 0.11, 0.025, base, (LEFT + DOOR.x - 0.09) / 2, 0, BACK + 0.012, { parent: g })
  k.box(RIGHT - (DOOR.x + DOOR.w + 0.09), 0.11, 0.025, base, (RIGHT + DOOR.x + DOOR.w + 0.09) / 2, 0, BACK + 0.012, { parent: g })
  k.box(0.025, 0.11, FRONT - BACK, base, LEFT + 0.012, 0, (FRONT + BACK) / 2, { parent: g })
  k.box(0.025, 0.11, FRONT - BACK, base, RIGHT - 0.012, 0, (FRONT + BACK) / 2, { parent: g })
  k.box(RIGHT - LEFT, 0.07, 0.06, cornice, 0, CEIL - 0.07, BACK + 0.03, { parent: g })
  k.box(0.06, 0.07, FRONT - BACK, cornice, LEFT + 0.03, CEIL - 0.07, (FRONT + BACK) / 2, { parent: g })
  k.box(0.06, 0.07, FRONT - BACK, cornice, RIGHT - 0.03, CEIL - 0.07, (FRONT + BACK) / 2, { parent: g })
  // половик у кровати
  k.plane(1.95, 0.6, k.texN(rugTex(), 1, 1, { rough: 1 }), 0.25, 0.004, -0.53, { parent: g, rx: -90, receive: true })
  k.bake(g)
  // копоть на потолке над лампой — пятно
  const soot = new THREE.Mesh(new THREE.CircleGeometry(0.42, 24), new THREE.MeshBasicMaterial({ map: softDisc('#000000', 'soot'), transparent: true, opacity: 0.3, depthWrite: false }))
  soot.rotation.x = Math.PI / 2
  soot.position.set(FLAME[0], CEIL - 0.002, FLAME[2] + 0.1)
  k.root.add(soot)
  // рама сцены: тёмный портал вокруг проёма четвёртой стены
  const portal = k.mat('#0c0a08', { rough: 1 })
  const pg = k.group()
  k.box(20, 8, 0.05, portal, 0, CEIL, FRONT + 0.02, { parent: pg, cast: false, receive: false })
  k.box(20, 8, 0.05, portal, 0, -8, FRONT + 0.02, { parent: pg, cast: false, receive: false })
  k.box(8, CEIL, 0.05, portal, LEFT - 4, 0, FRONT + 0.02, { parent: pg, cast: false, receive: false })
  k.box(8, CEIL, 0.05, portal, RIGHT + 4, 0, FRONT + 0.02, { parent: pg, cast: false, receive: false })
  k.bake(pg)
}

/** Окно над кроватью: двойные рамы (зимние ещё не выставлены), вата меж рам, герань на подоконнике. */
function windowWall(k: Kit): { sky: THREE.Mesh; tulle: THREE.MeshStandardMaterial[] } {
  const g = k.group()
  const { x, y, w, h } = WIN
  const frame = k.mat('#e2dac8', { rough: 0.75 })
  const reveal = k.mat('#d8d0bf', { rough: 1 })
  // откосы
  k.box(w, 0.02, WT, reveal, x + w / 2, y + h - 0.02, BACK - WT / 2, { parent: g })
  k.box(0.02, h, WT, reveal, x + 0.01, y, BACK - WT / 2, { parent: g })
  k.box(0.02, h, WT, reveal, x + w - 0.01, y, BACK - WT / 2, { parent: g })
  const sash = (z: number, depth: number) => {
    const b = 0.05
    k.box(w, b, depth, frame, x + w / 2, y, z, { parent: g })
    k.box(w, b, depth, frame, x + w / 2, y + h - b, z, { parent: g })
    k.box(b, h, depth, frame, x + b / 2, y, z, { parent: g })
    k.box(b, h, depth, frame, x + w - b / 2, y, z, { parent: g })
    k.box(0.035, h, depth * 0.8, frame, x + w / 2, y, z, { parent: g })
    k.box(w, 0.035, depth * 0.8, frame, x + w / 2, y + h * 0.64, z, { parent: g })
  }
  sash(BACK - 0.07, 0.05)
  sash(BACK - 0.17, 0.045)
  // вата между рамами
  const wool = k.mat('#efebe2', { rough: 1 })
  for (let i = 0; i < 9; i++) k.ball(0.03 + k.rnd() * 0.012, wool, x + 0.06 + (i * (w - 0.12)) / 8, y + 0.06, BACK - 0.12, { parent: g, scale: [1.6, 0.7, 1], cast: false })
  // подоконник
  k.box(w + 0.14, 0.03, 0.24, k.mat('#ddd4c1', { rough: 0.8 }), x + w / 2, y - 0.03, BACK - 0.06, { parent: g })
  // герань в глиняном горшке — красные шапки цветов
  const potM = k.mat('#9a4e2c', { rough: 0.9 })
  k.lathe([[0, 0], [0.045, 0], [0.06, 0.1], [0.066, 0.11], [0.066, 0.118], [0, 0.118]], potM, x + w * 0.7, y, BACK + 0.0, { parent: g })
  k.cyl(0.075, 0.075, 0.01, k.mat('#7a3e24', { rough: 0.9 }), x + w * 0.7, y, BACK + 0.0, { parent: g })
  const leaf = k.mat('#4c6a3a', { rough: 0.85, side: THREE.DoubleSide })
  const stem = k.mat('#5a6a3a', { rough: 1 })
  const red = k.mat('#d23a2a', { rough: 0.6 })
  const gx = x + w * 0.7
  for (let i = 0; i < 9; i++) {
    const a = i * 2.4
    const rr = 0.03 + (i % 3) * 0.025
    k.ball(0.034, leaf, gx + Math.cos(a) * rr, y + 0.15 + (i % 4) * 0.035, BACK + Math.sin(a) * rr * 0.6, { parent: g, scale: [1, 0.3, 1], rx: (k.rnd() - 0.5) * 40, rz: (k.rnd() - 0.5) * 40 })
  }
  for (const [dx, hh, dz] of [[-0.03, 0.34, 0.01], [0.04, 0.3, -0.02], [0.0, 0.38, 0.02]]) {
    k.tube([[gx, y + 0.12, BACK], [gx + dx * 0.5, y + hh * 0.6, BACK + dz * 0.5], [gx + dx, y + hh, BACK + dz]], 0.004, stem, { parent: g })
    for (let j = 0; j < 9; j++) k.ball(0.011, red, gx + dx + (k.rnd() - 0.5) * 0.04, y + hh + k.rnd() * 0.022, BACK + dz + (k.rnd() - 0.5) * 0.04, { parent: g, cast: false })
  }
  // карниз-палка с шишечками
  const brass = k.mat('#b8954a', { rough: 0.35, metal: 0.8 })
  k.cyl(0.011, 0.011, w + 0.42, k.mat('#5a3c26', { rough: 0.6 }), x - 0.21, y + h + 0.13, BACK + 0.05, { parent: g, rz: -90 })
  k.ball(0.022, brass, x - 0.22, y + h + 0.13, BACK + 0.05, { parent: g })
  k.ball(0.022, brass, x + w + 0.22, y + h + 0.13, BACK + 0.05, { parent: g })
  k.bake(g)
  // стёкла (прозрачные — не сливаются)
  const gl = glass(k, '#cfdcdc', 0.16)
  k.plane(w - 0.06, h - 0.06, gl, x + w / 2, y + h / 2, BACK - 0.07, { parent: k.root })
  k.plane(w - 0.06, h - 0.06, gl, x + w / 2, y + h / 2, BACK - 0.17, { parent: k.root })
  // кружевные занавески со складками и подзор-ламбрекен
  const lace = laceMat(false, 2.2, 6)
  for (const side of [-1, 1]) {
    const cw = 0.3
    const geo = new THREE.PlaneGeometry(cw, h + 0.12, 16, 1)
    const pos = geo.attributes.position
    for (let i = 0; i < pos.count; i++) pos.setZ(i, Math.sin((pos.getX(i) / cw) * Math.PI * 6) * 0.018)
    geo.computeVertexNormals()
    add(geo, lace, k.root, side < 0 ? x + 0.1 : x + w - 0.1, y + h / 2 + 0.03, BACK + 0.04, undefined, false)
  }
  const valance = new THREE.PlaneGeometry(w + 0.36, 0.2, 24, 1)
  const vp = valance.attributes.position
  for (let i = 0; i < vp.count; i++) vp.setZ(i, Math.sin(vp.getX(i) * 40) * 0.012)
  valance.computeVertexNormals()
  const vm = laceMat(true, 3, 1)
  add(valance, vm, k.root, x + w / 2, y + h + 0.04, BACK + 0.06, undefined, false)
  // за окном: небо и силуэты соседского двора
  const skyM = new THREE.MeshBasicMaterial({ map: skyTex('evening'), fog: false })
  const sky = add(new THREE.PlaneGeometry(2.9, 2.6), skyM, k.root, x + w / 2 + 0.55, 1.5, BACK - 1.8, undefined, false)
  sky.receiveShadow = false
  const out = add(new THREE.PlaneGeometry(2.4, 1.2), new THREE.MeshBasicMaterial({ map: outsideTex(), transparent: true, fog: false, depthWrite: false }), k.root, x + w / 2 + 0.3, 1.45, BACK - 1.3, undefined, false)
  out.receiveShadow = false
  return { sky, tulle: [lace, vm] }
}

/** Дверь в первую комнату: наличник, филёнчатое полотно распахнуто в комнату. */
function door(k: Kit): void {
  const g = k.group()
  const paint = k.mat('#d5cbb4', { rough: 0.75 })
  const { x, w, h } = DOOR
  k.box(0.09, h + 0.09, 0.03, paint, x - 0.045, 0, BACK + 0.015, { parent: g })
  k.box(0.09, h + 0.09, 0.03, paint, x + w + 0.045, 0, BACK + 0.015, { parent: g })
  k.box(w + 0.27, 0.11, 0.035, paint, x + w / 2, h, BACK + 0.017, { parent: g })
  k.box(w + 0.33, 0.035, 0.06, paint, x + w / 2, h + 0.11, BACK + 0.03, { parent: g })
  const rev = k.mat('#cfc6b0', { rough: 0.9 })
  k.box(0.02, h, WT, rev, x + 0.01, 0, BACK - WT / 2, { parent: g })
  k.box(0.02, h, WT, rev, x + w - 0.01, 0, BACK - WT / 2, { parent: g })
  k.box(w, 0.02, WT, rev, x + w / 2, h - 0.02, BACK - WT / 2, { parent: g })
  k.box(w, 0.02, WT, k.mat('#3a2a1e', { rough: 0.8 }), x + w / 2, 0, BACK - WT / 2, { parent: g }) // порог
  // полотно на петлях, распахнуто к левой стене
  const leaf = k.group(x + 0.02, 0.01, BACK + 0.02, { parent: g })
  leaf.rotation.y = -100 * D2R
  const lw = w - 0.03
  k.box(lw, h - 0.03, 0.04, paint, lw / 2, 0, 0, { parent: leaf })
  const panel = k.mat('#cbc0a6', { rough: 0.8 })
  for (const side of [-1, 1])
    for (const [py, ph] of [[0.12, 0.78], [1.05, 0.82]]) {
      k.box(lw * 0.36, ph, 0.012, panel, lw * 0.27, py, side * 0.024, { parent: leaf })
      k.box(lw * 0.36, ph, 0.012, panel, lw * 0.73, py, side * 0.024, { parent: leaf })
    }
  const brass = k.mat('#b8954a', { rough: 0.35, metal: 0.8 })
  for (const side of [-1, 1]) k.ball(0.026, brass, lw - 0.07, 1.0, side * 0.045, { parent: leaf })
  for (const hy of [0.22, 1.8]) k.box(0.02, 0.09, 0.05, k.mat('#2a2622', { rough: 0.6, metal: 0.5 }), 0.0, hy, 0, { parent: leaf })
  k.bake(g)
}

/**
 * Первая комната за дверью: «чугунная лампа с ядром, дробью и пыльными стеклянными цацками»
 * над круглым столом, буфет у стены. Её тёплый свет падает в дверь.
 */
function firstRoom(k: Kit): { glow: THREE.Object3D } {
  const g = k.group()
  const z0 = BACK - WT
  const z1 = z0 - 2.4
  const x0 = LEFT - WT
  const x1 = -1.0
  const wp = k.tex(wallpaper('#8f9a86', '#7d8a76', '#a7b39c'), [0.5, 0.5], { rough: 1 })
  k.box(x1 - x0, 0.12, z0 - z1, k.texN(floorTex(), 2, 2, { rough: 0.8 }), (x0 + x1) / 2, -0.12, (z0 + z1) / 2, { parent: g })
  k.box(x1 - x0, 0.14, z0 - z1 + WT, k.mat('#d6cfbf', { rough: 1 }), (x0 + x1) / 2, CEIL, (z0 + z1) / 2, { parent: g })
  wall(k, x1 - x0 + WT, CEIL + 0.1, wp, x0, 0, z1 + 0.001, [], { parent: g, thick: WT })
  wall(k, z0 - z1, CEIL + 0.1, wp, x0 + WT, 0, z0, [], { parent: g, thick: WT, ry: 90 })
  wall(k, z0 - z1, CEIL + 0.1, wp, x1, 0, z1, [], { parent: g, thick: WT, ry: -90 })
  // круглый стол под скатертью
  const tx = -1.86
  const tz = z0 - 1.05
  k.cyl(0.45, 0.47, 0.03, k.mat('#5a3a26', { rough: 0.6 }), tx, 0.72, tz, { parent: g, seg: 24 })
  k.cyl(0.48, 0.56, 0.3, k.mat('#d9cfb6', { rough: 1, side: THREE.DoubleSide }), tx, 0.45, tz, { parent: g, seg: 24 })
  k.cyl(0.05, 0.07, 0.72, k.mat('#3a2618', { rough: 0.7 }), tx, 0, tz, { parent: g })
  // буфет
  const wood = k.mat('#4a2e1e', { rough: 0.6 })
  k.box(0.9, 0.9, 0.5, wood, -1.58, 0, z1 + 0.25, { parent: g })
  k.box(0.82, 0.9, 0.36, wood, -1.58, 1.2, z1 + 0.18, { parent: g })
  k.box(0.94, 0.05, 0.54, wood, -1.58, 0.9, z1 + 0.27, { parent: g })
  k.plane(0.33, 0.7, glass(k, '#c9d6d2', 0.35), -1.78, 1.6, z1 + 0.365, { parent: g })
  k.plane(0.33, 0.7, glass(k, '#c9d6d2', 0.35), -1.38, 1.6, z1 + 0.365, { parent: g })
  k.bake(g)
  // лампа: потолочная розетка, тяги, чугунный обруч; противовес-«ядро» с дробью на цепи через блок
  const lamp = k.group(tx, 0, tz)
  const iron = k.mat('#2a2622', { rough: 0.6, metal: 0.6 })
  const ly = 1.62
  k.cyl(0.07, 0.07, 0.03, iron, 0, CEIL - 0.03, 0, { parent: lamp })
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2
    k.tube([[0, CEIL - 0.03, 0], [Math.cos(a) * 0.08, ly + 0.55, Math.sin(a) * 0.08], [Math.cos(a) * 0.17, ly + 0.1, Math.sin(a) * 0.17]], 0.005, iron, { parent: lamp })
  }
  ring(0.17, 0.009, iron, lamp, 0, ly + 0.1, 0, [90, 0, 0])
  k.tube([[0.06, CEIL - 0.05, 0], [0.18, CEIL - 0.08, 0], [0.24, ly + 0.5, 0]], 0.004, iron, { parent: lamp })
  k.ball(0.065, iron, 0.24, ly + 0.44, 0, { parent: lamp })
  const shadeM = new THREE.MeshStandardMaterial({ color: '#f2e8d4', emissive: new THREE.Color('#ffcf88'), emissiveIntensity: 0.9, roughness: 0.5, side: THREE.DoubleSide })
  k.lathe([[0.03, 0.09], [0.09, 0.08], [0.17, 0.04], [0.2, 0.0], [0.205, -0.015]], shadeM, 0, ly, 0, { parent: lamp })
  k.lathe([[0, -0.12], [0.06, -0.1], [0.07, -0.06], [0.04, -0.02], [0.02, 0.0]], glass(k, '#e6dcc0', 0.4), 0, ly, 0, { parent: lamp })
  // стеклянные цацки по краю абажура
  const drop = new THREE.OctahedronGeometry(0.013, 0)
  const crystal = k.mat('#f4f0e2', { rough: 0.05, metal: 0.2, transparent: true, opacity: 0.75 })
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2
    add(drop, crystal, lamp, Math.cos(a) * 0.2, ly - 0.05, Math.sin(a) * 0.2, [0, 0, 0], false).scale.set(0.7, 1.9, 0.7)
  }
  const glowS = halo('#ffc070', 0.9, 0.55, lamp, [0, ly - 0.03, 0])
  point(k, [tx, ly - 0.08, tz], '#ffb45a', 5.5, 4.4)
  return { glow: glowS }
}

/** Изразцовая печь-«голландка» у левой стены: белые изразцы с кобальтовым цветком, карниз, дверцы. */
function stove(k: Kit): void {
  const g = k.group()
  const x0 = LEFT
  const dx = 0.64
  const z0 = -1.0
  const dz = 0.85
  const H = 2.08
  const plain = k.mat('#e6e1d6', { rough: 0.4 })
  k.box(dx + 0.04, 0.12, dz + 0.04, k.mat('#4a4038', { rough: 0.9 }), x0 + dx / 2, 0, z0 + dz / 2, { parent: g })
  k.box(dx, H, dz, plain, x0 + dx / 2, 0.12, z0 + dz / 2, { parent: g })
  const tileM = (nx: number, ny: number) => k.texN(tileTex(), nx, ny, { rough: 0.32 })
  k.plane(dz, H, tileM(4, H / 0.2125), x0 + dx + 0.002, 0.12 + H / 2, z0 + dz / 2, { parent: g, ry: 90, receive: true })
  k.plane(dx, H, tileM(3, H / 0.2125), x0 + dx / 2, 0.12 + H / 2, z0 + dz + 0.002, { parent: g, receive: true })
  // карниз уступами
  k.box(dx + 0.04, 0.06, dz + 0.04, plain, x0 + dx / 2, 0.12 + H, z0 + dz / 2, { parent: g })
  k.box(dx + 0.09, 0.09, dz + 0.09, plain, x0 + dx / 2, 0.18 + H, z0 + dz / 2, { parent: g })
  k.box(dx + 0.05, 0.05, dz + 0.05, plain, x0 + dx / 2, 0.27 + H, z0 + dz / 2, { parent: g })
  // топочная дверца, поддувало, душник с цепочкой
  const iron = k.mat('#22201e', { rough: 0.55, metal: 0.6 })
  const brass = k.mat('#b8954a', { rough: 0.35, metal: 0.8 })
  const fx = x0 + dx + 0.012
  k.box(0.02, 0.24, 0.3, iron, fx, 0.42, z0 + dz / 2, { parent: g })
  k.box(0.012, 0.18, 0.24, k.mat('#1a1816', { rough: 0.5, metal: 0.6 }), fx + 0.012, 0.45, z0 + dz / 2, { parent: g })
  k.box(0.02, 0.012, 0.07, brass, fx + 0.024, 0.55, z0 + dz / 2 + 0.06, { parent: g })
  k.box(0.02, 0.1, 0.2, iron, fx, 0.2, z0 + dz / 2, { parent: g })
  k.cyl(0.07, 0.07, 0.014, brass, fx + 0.004, 1.98, z0 + dz / 2, { parent: g, rz: 90 })
  k.tube([[fx + 0.02, 1.98, z0 + dz / 2 + 0.05], [fx + 0.03, 1.82, z0 + dz / 2 + 0.07], [fx + 0.025, 1.7, z0 + dz / 2 + 0.06]], 0.003, brass, { parent: g })
  k.bake(g)
}

/** Комод у правой стены: три ящика с медными ручками, кружевная дорожка, зеркальце, шкатулка. */
function dresser(k: Kit): void {
  const g = k.group()
  const x1 = RIGHT
  const dx = 0.46
  const z0 = -0.95
  const dz = 0.88
  const H = 0.86
  const wood = k.mat('#4c2c1c', { rough: 0.5 })
  const dark = k.mat('#2e1a10', { rough: 0.6 })
  const brass = k.mat('#c09a4c', { rough: 0.3, metal: 0.85 })
  const xc = x1 - dx / 2
  k.box(dx, 0.08, dz, dark, xc, 0, z0 + dz / 2, { parent: g })
  k.box(dx - 0.02, H - 0.08, dz, wood, xc + 0.01, 0.08, z0 + dz / 2, { parent: g })
  k.box(dx + 0.03, 0.035, dz + 0.04, wood, xc - 0.015, H, z0 + dz / 2, { parent: g })
  const fx = x1 - dx - 0.005
  for (let i = 0; i < 3; i++) {
    const y = 0.14 + i * 0.24
    k.box(0.012, 0.2, dz - 0.08, k.mat('#563424', { rough: 0.45 }), fx, y, z0 + dz / 2, { parent: g })
    for (const s of [-1, 1]) ring(0.028, 0.004, brass, g, fx - 0.01, y + 0.1, z0 + dz / 2 + s * 0.22, [0, 90, 180], Math.PI)
    k.box(0.006, 0.03, 0.02, brass, fx - 0.006, y + 0.13, z0 + dz / 2, { parent: g })
  }
  // зеркальце на подставке, шкатулка, фарфоровая собачка, подсвечник
  k.box(0.04, 0.04, 0.26, dark, x1 - 0.18, H + 0.035, z0 + 0.3, { parent: g })
  k.box(0.02, 0.36, 0.26, wood, x1 - 0.17, H + 0.08, z0 + 0.3, { parent: g, rz: -6 })
  k.plane(0.3, 0.22, k.mat('#7d8786', { rough: 0.1, metal: 0.3 }), x1 - 0.182, H + 0.27, z0 + 0.3, { parent: g, ry: -90, rz: 0 })
  k.box(0.14, 0.07, 0.2, k.mat('#6a3a24', { rough: 0.4 }), x1 - 0.24, H + 0.035, z0 + 0.66, { parent: g })
  k.box(0.15, 0.025, 0.21, k.mat('#7a4a2e', { rough: 0.4 }), x1 - 0.24, H + 0.105, z0 + 0.66, { parent: g })
  k.box(0.152, 0.008, 0.212, brass, x1 - 0.24, H + 0.1, z0 + 0.66, { parent: g })
  k.lathe([[0, 0], [0.03, 0], [0.025, 0.02], [0.018, 0.05], [0.024, 0.07], [0.012, 0.1], [0, 0.11]], k.mat('#efeae0', { rough: 0.25 }), x1 - 0.2, H + 0.035, z0 + 0.82, { parent: g })
  k.lathe([[0, 0], [0.04, 0], [0.03, 0.01], [0.01, 0.04], [0.012, 0.16], [0.022, 0.17], [0, 0.17]], brass, x1 - 0.3, H + 0.035, z0 + 0.12, { parent: g })
  k.cyl(0.011, 0.011, 0.07, k.mat('#efe9da', { rough: 0.7 }), x1 - 0.3, H + 0.2, z0 + 0.12, { parent: g })
  k.bake(g)
  // кружевная дорожка (вырезная — отдельно)
  const runner = new THREE.PlaneGeometry(0.36, dz - 0.1)
  add(runner, laceMat(false, 1.4, 3), k.root, x1 - dx / 2 - 0.01, H + 0.037, z0 + dz / 2, [-90, 0, 0], false)
  const drape = new THREE.PlaneGeometry(dz - 0.1, 0.16)
  add(drape, laceMat(true, 3, 1), k.root, x1 - dx - 0.017, H - 0.04, z0 + dz / 2, [0, -90, 0], false)
}

/** Тумбочка у изголовья: аптечные склянки с сигнатурками, стакан с ложечкой, порошки. */
function nightstand(k: Kit): void {
  const g = k.group()
  const x0 = 1.42
  const x1 = 1.88
  const z0 = BACK + 0.02
  const z1 = BACK + 0.42
  const wood = k.mat('#5a3a26', { rough: 0.55 })
  const dark = k.mat('#3a2418', { rough: 0.6 })
  const xc = (x0 + x1) / 2
  const zc = (z0 + z1) / 2
  for (const [lx, lz] of [[x0 + 0.03, z0 + 0.03], [x1 - 0.03, z0 + 0.03], [x0 + 0.03, z1 - 0.03], [x1 - 0.03, z1 - 0.03]]) k.cyl(0.016, 0.012, 0.09, dark, lx, 0, lz, { parent: g })
  k.box(x1 - x0, 0.57, z1 - z0, wood, xc, 0.09, zc, { parent: g })
  k.box(x1 - x0 + 0.04, 0.03, z1 - z0 + 0.04, wood, xc, LAMP[1] - 0.03, zc, { parent: g })
  k.box(x1 - x0 - 0.06, 0.34, 0.014, k.mat('#64422c', { rough: 0.5 }), xc, 0.13, z1 + 0.004, { parent: g })
  k.box(x1 - x0 - 0.06, 0.12, 0.014, k.mat('#64422c', { rough: 0.5 }), xc, 0.51, z1 + 0.004, { parent: g })
  const brass = k.mat('#c09a4c', { rough: 0.3, metal: 0.85 })
  k.ball(0.014, brass, xc + 0.14, 0.32, z1 + 0.02, { parent: g })
  k.ball(0.012, brass, xc, 0.57, z1 + 0.02, { parent: g })
  const top = LAMP[1]
  // склянки: тёмная с пробкой, светлая с притёртой пробкой
  const brown = k.mat('#4a2a12', { rough: 0.15, metal: 0.1 })
  k.lathe([[0, 0], [0.032, 0], [0.034, 0.01], [0.034, 0.1], [0.02, 0.125], [0.011, 0.13], [0.011, 0.155], [0, 0.155]], brown, x1 - 0.08, top, z0 + 0.3, { parent: g })
  k.cyl(0.012, 0.01, 0.025, k.mat('#a07a50', { rough: 0.9 }), x1 - 0.08, top + 0.15, z0 + 0.3, { parent: g })
  k.lathe([[0, 0], [0.022, 0], [0.024, 0.01], [0.024, 0.075], [0.012, 0.09], [0.008, 0.11], [0, 0.11]], k.mat('#d8e0d8', { rough: 0.1, metal: 0.1 }), x1 - 0.06, top, z0 + 0.12, { parent: g })
  k.ball(0.012, k.mat('#d8e0d8', { rough: 0.1 }), x1 - 0.06, top + 0.12, z0 + 0.12, { parent: g })
  // блюдце
  k.cyl(0.06, 0.045, 0.012, k.mat('#ece6da', { rough: 0.3 }), x0 + 0.1, top, z0 + 0.32, { parent: g, seg: 20 })
  // порошки в бумажках
  k.box(0.05, 0.006, 0.05, k.mat('#efe9da', { rough: 0.9 }), x0 + 0.08, top, z0 + 0.1, { parent: g, ry: 20 })
  k.box(0.05, 0.006, 0.05, k.mat('#efe9da', { rough: 0.9 }), x0 + 0.1, top + 0.006, z0 + 0.13, { parent: g, ry: -12 })
  k.bake(g)
  // сигнатура на нитке — висит с горлышка тёмной склянки
  const sig = k.plane(0.032, 0.09, k.mat('#ffffff', { map: labelTex(), rough: 0.9, side: THREE.DoubleSide }), x1 - 0.08 + 0.03, top + 0.085, z0 + 0.33, { rz: -14, ry: 30 })
  sig.castShadow = true
  // стакан с водой и чайной ложечкой
  const gl = glass(k, '#e4ecea', 0.28)
  k.cyl(0.032, 0.028, 0.1, gl, x0 + 0.1, top + 0.012, z0 + 0.32, { cast: false, seg: 18 })
  k.cyl(0.03, 0.027, 0.07, k.mat('#b9d0d2', { rough: 0.05, transparent: true, opacity: 0.35 }), x0 + 0.1, top + 0.014, z0 + 0.32, { cast: false, seg: 18 })
  const steel = k.mat('#c9c6bc', { rough: 0.25, metal: 0.9 })
  k.box(0.006, 0.13, 0.003, steel, x0 + 0.112, top + 0.03, z0 + 0.33, { rz: -16, rx: 6 })
  // кружевная салфетка под лампой
  add(new THREE.CircleGeometry(0.2, 32), laceMat(false, 1.6, 1.6), k.root, LAMP[0], top + 0.002, LAMP[2] + 0.02, [-90, 0, 0], false)
}

interface LampRefs {
  flame: THREE.Object3D
  glowS: THREE.Sprite
  point: THREE.PointLight
  spot: THREE.SpotLight
}

/** Керосиновая лампа: медная ножка, резервуар зелёного стекла, горелка, пузатое стекло, огонь. */
function kerosene(k: Kit): LampRefs {
  const g = k.group(LAMP[0], LAMP[1], LAMP[2])
  const brass = k.mat('#c49a46', { rough: 0.28, metal: 0.85 })
  k.lathe([[0, 0], [0.065, 0], [0.068, 0.008], [0.06, 0.016], [0.035, 0.03], [0.022, 0.06], [0.02, 0.09], [0, 0.09]], brass, 0, 0, 0, { parent: g })
  k.lathe([[0.0, 0.088], [0.02, 0.09], [0.05, 0.1], [0.068, 0.124], [0.07, 0.14], [0.06, 0.163], [0.03, 0.178], [0, 0.18]], k.mat('#5d8a74', { rough: 0.12, metal: 0.1, transparent: true, opacity: 0.8 }), 0, 0, 0, { parent: g })
  k.cyl(0.032, 0.034, 0.02, brass, 0, 0.176, 0, { parent: g })
  k.cyl(0.03, 0.035, 0.034, brass, 0, 0.194, 0, { parent: g })
  k.cyl(0.008, 0.008, 0.03, brass, 0.03, 0.2, 0, { parent: g, rz: 90 })
  k.lathe([[0.026, 0.226], [0.03, 0.24], [0.043, 0.275], [0.041, 0.302], [0.024, 0.335], [0.02, 0.46]], glass(k, '#f4efe0', 0.2), 0, 0, 0, { parent: g })
  const flame = k.group(0, 0.232, 0, { parent: g })
  k.lathe([[0, 0], [0.008, 0.006], [0.0095, 0.02], [0.006, 0.036], [0, 0.052]], k.glow('#ffc25a'), 0, 0, 0, { parent: flame, cast: false })
  k.lathe([[0, 0.002], [0.004, 0.008], [0.0045, 0.018], [0, 0.03]], k.glow('#fff4d6'), 0, 0, 0.0005, { parent: flame, cast: false })
  const glowS = halo('#ffc87a', 0.5, 0.65, g, [0, 0.26, 0])
  const pl = point(k, [FLAME[0], FLAME[1] + 0.02, FLAME[2]], '#ffb35e', 3.2, 3.2, 1.8)
  // главный свет комнаты — от лампы, с тенями
  const spot = new THREE.SpotLight(new THREE.Color('#ffb768'), 14, 9, 1.18, 0.85, 1.6)
  spot.position.set(FLAME[0] - 0.05, FLAME[1] + 0.03, FLAME[2] + 0.06)
  spot.target.position.set(-0.6, 0.55, -0.5)
  spot.castShadow = true
  spot.shadow.mapSize.set(1024, 1024)
  spot.shadow.bias = -0.0009
  spot.shadow.normalBias = 0.025
  spot.shadow.camera.near = 0.08
  spot.shadow.camera.far = 9
  k.root.add(spot, spot.target)
  return { flame, glowS, point: pl, spot }
}

/** Красный угол: божница, киот с Казанской в окладе, рушник с красной вышивкой, лампадка, прошлогодняя верба. */
function iconCorner(k: Kit): THREE.Object3D {
  const g = k.group()
  const wood = k.mat('#3e2618', { rough: 0.55 })
  const gilt = k.mat('#c4a050', { rough: 0.3, metal: 0.8 })
  const cx = RIGHT - 0.02
  const cz = BACK + 0.02
  const sy = 1.74
  // треугольная полочка-божница с резным краем
  const shelf = k.extrude([[0, 0], [0.46, 0], [0, 0.46]], 0.03, wood, cx, sy, cz, { parent: g, rx: 90, ry: 180 })
  shelf.castShadow = true
  // резной подзор полочки — вдоль её косого края
  k.extrude(
    [[0, 0], [0.65, 0], [0.6, -0.04], [0.5, -0.025], [0.42, -0.06], [0.325, -0.03], [0.23, -0.06], [0.15, -0.025], [0.05, -0.04]],
    0.02,
    wood,
    cx - 0.46,
    sy,
    cz,
    { parent: g, ry: -45 },
  )
  // киот, развёрнутый в комнату
  const kiot = k.group(cx - 0.17, sy, cz + 0.17, { parent: g, ry: -45 })
  k.box(0.38, 0.5, 0.1, wood, 0, 0, -0.03, { parent: kiot })
  k.extrude([[-0.2, 0], [0.2, 0], [0.15, 0.035], [0.06, 0.055], [0, 0.065], [-0.06, 0.055], [-0.15, 0.035]], 0.11, wood, 0, 0.5, 0.025, { parent: kiot })
  k.box(0.4, 0.02, 0.12, gilt, 0, 0.5, -0.03, { parent: kiot })
  k.box(0.4, 0.02, 0.12, gilt, 0, -0.005, -0.03, { parent: kiot })
  for (const sx of [-0.18, 0.18]) k.box(0.025, 0.5, 0.02, gilt, sx, 0, 0.022, { parent: kiot })
  k.box(0.33, 0.44, 0.008, gilt, 0, 0.03, 0.017, { parent: kiot })
  k.plane(0.29, 0.38, k.mat('#ffffff', { map: iconTex(), rough: 0.32, metal: 0.35 }), 0, 0.25, 0.023, { parent: kiot })
  k.ball(0.012, gilt, 0, 0.58, 0.02, { parent: kiot })
  k.bake(g)
  k.plane(0.33, 0.44, glass(k, '#e8eef0', 0.1), 0, 0.25, 0.034, { parent: kiot })
  // рушник через киот: концы с вышивкой свисают по бокам
  const towel = k.mat('#ffffff', { map: towelTex(), rough: 0.95, side: THREE.DoubleSide })
  k.box(0.46, 0.006, 0.15, k.mat('#ece6d8', { rough: 0.95 }), 0, 0.567, -0.025, { parent: kiot })
  for (const s of [-1, 1]) {
    const geo = new THREE.PlaneGeometry(0.12, 0.62, 1, 8)
    const pos = geo.attributes.position
    for (let i = 0; i < pos.count; i++) pos.setZ(i, Math.sin((pos.getY(i) + 0.31) * 9) * 0.008 + 0.012 * s * (pos.getY(i) < 0 ? -pos.getY(i) : 0))
    geo.computeVertexNormals()
    add(geo, towel, kiot, s * 0.235, 0.26, 0.03, [0, s * 8, 0], false)
  }
  // прошлогодняя верба за киотом
  const twig = k.mat('#4a3424', { rough: 1 })
  const fluff = k.mat('#e9e4d6', { rough: 1 })
  for (const [dx, a] of [[-0.12, -14], [0.1, 18], [0.0, 4]]) {
    const top: V3 = [dx + Math.sin(a * D2R) * 0.45, 0.95, -0.06]
    k.tube([[dx * 0.5, 0.35, -0.08], [dx * 0.8, 0.65, -0.07], top], 0.003, twig, { parent: kiot })
    for (let i = 0; i < 6; i++) {
      const t = 0.45 + i * 0.09
      k.ball(0.007, fluff, lerp(dx * 0.8, top[0], t), lerp(0.65, 0.95, t), -0.065, { parent: kiot, scale: [0.8, 1.3, 0.8], cast: false })
    }
  }
  // лампадка красного стекла на трёх цепочках
  const lamp = k.group(cx - 0.3, sy - 0.2, cz + 0.3, { parent: g })
  const red = k.glow('#c92c1c', 0.92)
  k.lathe([[0, 0], [0.018, 0.004], [0.034, 0.03], [0.036, 0.055], [0.032, 0.066], [0, 0.066]], red, 0, 0, 0, { parent: lamp, cast: false })
  ring(0.036, 0.004, gilt, lamp, 0, 0.06, 0, [90, 0, 0])
  k.cyl(0.012, 0.022, 0.03, gilt, 0, -0.025, 0, { parent: lamp })
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2
    k.tube([[Math.cos(a) * 0.034, 0.062, Math.sin(a) * 0.034], [0, 0.2, 0]], 0.0012, gilt, { parent: lamp, cast: false })
  }
  k.tube([[0, 0.2, 0], [0.05, 0.21, -0.05], [0.12, 0.2, -0.12]], 0.0015, gilt, { parent: lamp, cast: false })
  const fl = k.ball(0.007, k.glow('#ffd27a'), 0, 0.072, 0, { parent: lamp, scale: [0.8, 1.6, 0.8], cast: false })
  halo('#ff7a40', 0.2, 0.5, lamp, [0, 0.05, 0])
  // лампадка теплится — свет слабый, на лик и рушник
  point(k, [cx - 0.3, sy - 0.1, cz + 0.3], '#ffaa66', 0.05, 1.0, 2)
  return fl
}

/** Ходики над изножьем: гирьки-шишки на цепочках, маятник. Возвращает маятник и стрелки. */
function clock(k: Kit): { pend: THREE.Object3D; hour: THREE.Object3D; minute: THREE.Object3D } {
  const g = k.group(-0.98, 1.86, BACK + 0.04)
  const wood = k.mat('#4a2e1c', { rough: 0.55 })
  k.box(0.17, 0.18, 0.06, wood, 0, -0.09, 0, { parent: g })
  k.extrude([[-0.1, 0], [0.1, 0], [0, 0.06]], 0.065, wood, 0, 0.09, 0.033, { parent: g })
  k.plane(0.13, 0.13, k.mat('#ffffff', { map: dialTex(), rough: 0.6 }), 0, 0, 0.031, { parent: g })
  const handM = k.mat('#1c1814', { rough: 0.5 })
  const hour = k.group(0, 0, 0.034, { parent: g })
  k.box(0.006, 0.036, 0.003, handM, 0, 0, 0, { parent: hour, cast: false })
  const minute = k.group(0, 0, 0.036, { parent: g })
  k.box(0.004, 0.052, 0.003, handM, 0, 0, 0, { parent: minute, cast: false })
  const brass = k.mat('#b8954a', { rough: 0.35, metal: 0.8 })
  const pend = k.group(0, -0.08, 0.035, { parent: g })
  k.box(0.005, 0.3, 0.004, brass, 0, -0.3, 0, { parent: pend })
  k.cyl(0.028, 0.028, 0.006, brass, 0, -0.3, 0, { parent: pend, rx: 90 })
  // гирьки-«шишки» на цепочках
  const iron = k.mat('#24201c', { rough: 0.6, metal: 0.5 })
  for (const [dx, len] of [[-0.035, 0.52], [0.035, 0.36]]) {
    k.cyl(0.0018, 0.0018, len, iron, dx, -0.09 - len, 0.01, { parent: g, cast: false })
    k.lathe([[0, 0], [0.012, 0.01], [0.016, 0.04], [0.013, 0.07], [0.006, 0.085], [0, 0.09]], iron, dx, -0.09 - len - 0.09, 0.01, { parent: g })
  }
  return { pend, hour, minute }
}

/** Венский гнутый стул: кольцо сиденья с плетёнкой, гнутая спинка-петля, царга-кольцо на ножках. */
function chair(k: Kit): THREE.Group {
  const g = k.group(CHAIR[0], 0, CHAIR[1], { ry: CHAIR[2] })
  const wood = k.mat('#3a2416', { rough: 0.45 })
  ring(0.2, 0.018, wood, g, 0, 0.445, 0, [90, 0, 0])
  k.cyl(0.198, 0.198, 0.012, k.texN(caneTex(), 3, 3, { rough: 0.9 }), 0, 0.438, 0, { parent: g, seg: 28 })
  ring(0.19, 0.009, wood, g, 0, 0.18, 0.005, [90, 0, 0])
  for (const s of [-1, 1]) k.tube([[s * 0.145, 0.44, 0.13], [s * 0.155, 0.22, 0.15], [s * 0.17, 0.0, 0.17]], 0.016, wood, { parent: g })
  k.tube(
    [[-0.17, 0, -0.2], [-0.155, 0.28, -0.16], [-0.15, 0.45, -0.15], [-0.155, 0.64, -0.19], [-0.13, 0.84, -0.22], [0, 0.92, -0.235], [0.13, 0.84, -0.22], [0.155, 0.64, -0.19], [0.15, 0.45, -0.15], [0.155, 0.28, -0.16], [0.17, 0, -0.2]],
    0.017,
    wood,
    { parent: g, seg: 80 },
  )
  k.tube([[-0.12, 0.46, -0.155], [-0.115, 0.6, -0.18], [0, 0.69, -0.198], [0.115, 0.6, -0.18], [0.12, 0.46, -0.155]], 0.011, wood, { parent: g, seg: 40 })
  k.bake(g)
  return g
}

/** Две фотокарточки над изголовьем: покойная дочь и покойный муж. */
function photos(k: Kit): void {
  k.plane(0.2, 0.25, k.mat('#ffffff', { map: photoTex('daughter'), transparent: true, rough: 0.6 }), 0.78, 1.62, BACK + 0.012)
  k.plane(0.16, 0.2, k.mat('#ffffff', { map: photoTex('husband'), transparent: true, rough: 0.6 }), 1.08, 1.68, BACK + 0.012)
  const nail = k.mat('#2a2420', { rough: 0.5, metal: 0.5 })
  k.ball(0.006, nail, 0.78, 1.77, BACK + 0.012)
  k.ball(0.006, nail, 1.08, 1.8, BACK + 0.012)
}

// ───────────── кровать ─────────────

/** Железная кровать с медными шишками: спинки с прутьями, тиковый матрас, перина, подзор, подушки горкой. */
function bed(k: Kit): void {
  const g = k.group()
  const iron = k.mat('#242020', { rough: 0.5, metal: 0.55 })
  const brass = k.mat('#c8a24c', { rough: 0.28, metal: 0.85 })
  const za = BED_Z0 + 0.03
  const zb = BED_Z1 - 0.03
  const zm = (za + zb) / 2
  // стойки, шишки, колёсики
  for (const [px, ph] of [[BED_X0, 1.0], [BED_X1, 1.34]] as const)
    for (const pz of [za, zb]) {
      k.cyl(0.021, 0.021, ph, iron, px, 0.03, pz, { parent: g })
      k.cyl(0.03, 0.026, 0.03, brass, px, 0.03 + ph, pz, { parent: g })
      k.ball(0.04, brass, px, 0.03 + ph + 0.06, pz, { parent: g })
      k.ball(0.022, brass, px, 0.015, pz, { parent: g })
      k.cyl(0.026, 0.026, 0.03, brass, px, MATT + 0.07, pz, { parent: g })
    }
  // спинки: верхняя дуга, средняя и нижняя перекладины, прутья с медными бусинами
  const back = (px: number, yTop: number, rise: number) => {
    k.tube([[px, yTop, za], [px, yTop + rise * 0.8, za + (zb - za) * 0.25], [px, yTop + rise, zm], [px, yTop + rise * 0.8, za + (zb - za) * 0.75], [px, yTop, zb]], 0.016, iron, { parent: g, seg: 40 })
    k.cyl(0.011, 0.011, zb - za, iron, px, MATT + 0.04, za, { parent: g, rx: 90 })
    k.cyl(0.009, 0.009, zb - za, iron, px, yTop - 0.2, za, { parent: g, rx: 90 })
    const n = 8
    for (let i = 1; i < n; i++) {
      const z = za + ((zb - za) * i) / n
      const top = yTop + rise * Math.sin((Math.PI * i) / n) * 0.98
      k.cyl(0.0075, 0.0075, top - (MATT + 0.04), iron, px, MATT + 0.04, z, { parent: g })
      k.ball(0.014, brass, px, yTop - 0.2, z, { parent: g })
    }
    k.ball(0.028, brass, px, yTop + rise - 0.05, zm, { parent: g, scale: [0.5, 1, 1] })
  }
  back(BED_X1, 1.2, 0.12)
  back(BED_X0, 0.9, 0.07)
  // царги
  for (const pz of [za, zb]) k.box(BED_X1 - BED_X0, 0.05, 0.03, iron, (BED_X0 + BED_X1) / 2, 0.34, pz, { parent: g })
  // матрас в полоску и перина
  const tick = k.tex(tickingTex(), [0.2, 0.2], { rough: 0.95 })
  const rr = (w: number, h: number, r: number): [number, number][] => {
    const pts: [number, number][] = []
    for (const [cx, cy, a0] of [[w / 2 - r, r, -90], [w / 2 - r, h - r, 0], [-w / 2 + r, h - r, 90], [-w / 2 + r, r, 180]] as const)
      for (let i = 0; i <= 4; i++) {
        const a = (a0 + i * 22.5) * D2R
        pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r])
      }
    return pts
  }
  const len = BED_X1 - BED_X0 - 0.05
  k.extrude(rr(zb - za + 0.05, 0.13, 0.03), len, tick, BED_X1 - 0.025, 0.37, zm, { parent: g, ry: 90 })
  k.extrude(rr(zb - za + 0.03, 0.1, 0.045), len - 0.02, k.mat('#e9e3d4', { rough: 0.95 }), BED_X1 - 0.035, MATT - 0.1, zm, { parent: g, ry: 90 })
  // туфли под кроватью
  const shoe = k.mat('#5a2e22', { rough: 0.7 })
  for (const [sx, sz, a] of [[-0.3, -0.72, 8], [-0.16, -0.7, -6]]) {
    const sg = k.group(sx, 0, sz, { parent: g, ry: a })
    k.ball(0.05, shoe, 0, 0.03, 0, { parent: sg, scale: [0.75, 0.55, 2.2] })
  }
  k.bake(g)
  // подзор — кружевной, с фестонами, от перины почти до пола
  const vg = new THREE.PlaneGeometry(BED_X1 - BED_X0 - 0.05, 0.36, 40, 1)
  const vp = vg.attributes.position
  for (let i = 0; i < vp.count; i++) vp.setZ(i, Math.sin(vp.getX(i) * 22) * 0.01)
  vg.computeVertexNormals()
  add(vg, laceMat(true, 7, 1), k.root, (BED_X0 + BED_X1) / 2, MATT - 0.26, BED_Z1 + 0.018, undefined, false)
  // простыня по перине
  k.box(BED_X1 - BED_X0 - 0.06, 0.006, BED_Z1 - BED_Z0 - 0.02, k.mat('#efeae0', { rough: 0.95 }), (BED_X0 + BED_X1) / 2, MATT, (BED_Z0 + BED_Z1) / 2, { cast: false })
}

/** Подушка: где лежит и как наклонена. */
interface PillowAt {
  p: V3
  r: V3
}
/** Подушки горкой. Пока Клавдия Ивановна лежит — подпирают голову; потом её «высоко» подсадили. */
// подушка под спиной лежит вдоль линии спины (наклон = поклон корпуса), стоячая — у спинки
const PILLOWS_LOW: PillowAt[] = [
  { p: [0.9, 0.675, KL_Z - 0.02], r: [0, 3, 24] },
  { p: [1.24, 0.98, KL_Z - 0.02], r: [0, -4, 72] },
  { p: [1.07, 0.69, BED_Z0 + 0.18], r: [0, 22, 5] },
]
const PILLOWS_HIGH: PillowAt[] = [
  { p: [0.845, 0.84, KL_Z - 0.02], r: [0, 3, 48] },
  { p: [1.18, 1.06, KL_Z - 0.02], r: [0, -4, 66] },
  { p: [1.07, 0.69, BED_Z0 + 0.18], r: [0, 22, 5] },
]

/** Подушки: большая — под спину и голову, большая — стоймя к спинке, «думка» сбоку. */
function pillows(k: Kit): (high: number) => void {
  const big = pillowGeo(0.64, 0.6, 0.24)
  const small = pillowGeo(0.42, 0.34, 0.15)
  const pm = dollMaterial()
  const ms = [big, big, small].map((g) => add(g, pm, k.root))
  return (m: number) => {
    ms.forEach((mesh, i) => {
      const a = PILLOWS_LOW[i]
      const b = PILLOWS_HIGH[i]
      mesh.position.set(lerp(a.p[0], b.p[0], m), lerp(a.p[1], b.p[1], m), lerp(a.p[2], b.p[2], m))
      mesh.rotation.set(lerp(a.r[0], b.r[0], m) * D2R, lerp(a.r[1], b.r[1], m) * D2R, lerp(a.r[2], b.r[2], m) * D2R)
    })
  }
}

// ───────────── стёганое фиолетовое одеяло ─────────────

const QP = 0.16

/** Холм тела под одеялом (над периной), t — от ступней вдоль тела, c — поперёк (к зрителю +). */
function mound(t: number, c: number, raised: boolean): number {
  let h = 0.27 * gauss(t - 0.9, 0.26) * gauss(c, 0.28)
  if (!raised) h = smax(h, 0.29 * smooth(0.82, 0.98, t) * gauss(c, 0.26), 0.03)
  for (const side of [-1, 1]) {
    const cc = c - side * (0.075 + 0.05 * smooth(0.3, 0.8, t))
    const hl = 0.08 + 0.07 * smooth(0.35, 0.85, t) + 0.065 * gauss(t - 0.03, 0.065)
    h = smax(h, hl * gauss(cc, 0.075 + 0.04 * smooth(0.4, 0.8, t)) * smooth(-0.12, 0.0, t), 0.03)
  }
  return h
}

/** Сетка одеяла: поверх перины, с краем, свисающим к зрителю; lift — для отворота простыни. */
function quiltGeo(xa: number, xb: number, raised: boolean, lift: number, puffs: boolean, hang = 0.22): THREE.BufferGeometry {
  const NU = Math.max(4, Math.round((xb - xa) / 0.03))
  const NB = 3
  const NT = 34
  const NH = 12
  const NJ = NB + NT + NH
  const H: number[][] = []
  for (let i = 0; i <= NU; i++) {
    const row: number[] = []
    const x = lerp(xa, xb, i / NU)
    for (let j = 0; j <= NT; j++) {
      const z = lerp(BED_Z0, BED_Z1, j / NT)
      row.push(mound(x - KL_X, z - KL_Z, raised))
    }
    H.push(row)
  }
  // одеяло жёсткое: сгладить
  for (let pass = 0; pass < 2; pass++) {
    const src = H.map((r) => r.slice())
    for (let i = 0; i <= NU; i++)
      for (let j = 0; j <= NT; j++) {
        let s = 0
        let n = 0
        for (let di = -1; di <= 1; di++)
          for (let dj = -1; dj <= 1; dj++) {
            const a = src[i + di]?.[j + dj]
            if (a === undefined) continue
            s += a
            n++
          }
        H[i][j] = s / n
      }
  }
  const pos: number[] = []
  const uv: number[] = []
  const base = MATT + 0.035 + lift
  for (let i = 0; i <= NU; i++) {
    const x = lerp(xa, xb, i / NU)
    const endDrop = smooth(1, 0, i) * 0.02
    let arc = 0
    let prev: V3 | null = null
    for (let j = 0; j <= NJ; j++) {
      let p: V3
      if (j <= NB) {
        const s = (NB - j) / NB
        p = [x, base + H[i][0] - 0.1 * s, BED_Z0 - 0.01 * s]
      } else if (j <= NB + NT) {
        p = [x, base + H[i][j - NB], lerp(BED_Z0, BED_Z1, (j - NB) / NT)]
      } else {
        const u = (j - NB - NT) / NH
        const phi = Math.min(1, u / 0.3) * Math.PI * 0.5
        const top = base + H[i][NT]
        const down = Math.max(0, u - 0.3) / 0.7
        p = [x, top - 0.05 * (1 - Math.cos(phi)) - down * hang, BED_Z1 + 0.05 * Math.sin(phi) + down * 0.015]
      }
      p[1] -= endDrop
      if (prev) arc += Math.hypot(p[0] - prev[0], p[1] - prev[1], p[2] - prev[2])
      prev = p
      if (puffs) {
        const q = Math.abs(Math.sin((Math.PI * (x + arc)) / QP) * Math.sin((Math.PI * (x - arc)) / QP))
        const d = 0.011 * Math.sqrt(q)
        if (j <= NB + NT) p[1] += d
        else p[2] += d
      }
      pos.push(...p)
      uv.push(x / (2 * QP), arc / (2 * QP))
    }
  }
  const idx: number[] = []
  const W = NJ + 1
  for (let i = 0; i < NU; i++)
    for (let j = 0; j < NJ; j++) {
      const a = i * W + j
      idx.push(a, a + 1, a + W, a + 1, a + W + 1, a + W)
    }
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2))
  geo.setIndex(idx)
  geo.computeVertexNormals()
  return geo
}

/** Одеяло и отворот простыни; set(raised) — укрыта до груди или приподнята на подушках. */
function quilt(k: Kit): (raised: boolean) => void {
  const qm = k.texN(quiltTex(), 1, 1, { rough: 0.55 })
  qm.side = THREE.DoubleSide
  const sheet = k.mat('#f1ece2', { rough: 0.9, side: THREE.DoubleSide })
  const q = new THREE.Mesh(new THREE.BufferGeometry(), qm)
  const s = new THREE.Mesh(new THREE.BufferGeometry(), sheet)
  for (const m of [q, s]) {
    m.castShadow = true
    m.receiveShadow = true
    k.root.add(m)
  }
  let cur: boolean | null = null
  return (raised: boolean) => {
    if (raised === cur) return
    cur = raised
    const top = KL_X + (raised ? 0.96 : 1.08)
    q.geometry.dispose()
    s.geometry.dispose()
    q.geometry = quiltGeo(BED_X0 + 0.05, top, raised, 0, true)
    s.geometry = quiltGeo(top - 0.15, top + 0.02, raised, 0.013, false, 0.04)
  }
}

// ───────────── пенсне ─────────────

/** Пенсне с золотой дужкой и шнурком (как у куклы): кольца смотрят в +Z. */
function pinceNez(k: Kit, s: number): THREE.Group {
  const g = new THREE.Group()
  const gold = k.mat('#d7a03a', { rough: 0.25, metal: 0.9 })
  const lens = glass(k, '#e8f2f4', 0.35)
  const ex = 0.031 * s
  for (const side of [-1, 1]) {
    ring(0.0128 * s, 0.0012 * s, gold, g, side * ex, 0, 0)
    add(new THREE.CircleGeometry(0.0128 * s, 20), lens, g, side * ex, 0, 0, undefined, false)
  }
  const bridge = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(-0.0185 * s, 0.002 * s, 0), new THREE.Vector3(0, 0.009 * s, 0.006 * s), new THREE.Vector3(0.0185 * s, 0.002 * s, 0)]), 10, 0.0013 * s, 5)
  add(bridge, gold, g)
  const cord = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(0.045 * s, -0.004 * s, 0), new THREE.Vector3(0.07 * s, -0.03 * s, 0.01 * s), new THREE.Vector3(0.1 * s, -0.02 * s, 0.03 * s), new THREE.Vector3(0.12 * s, -0.05 * s, 0.02 * s)]), 14, 0.0008 * s, 4)
  add(cord, k.mat('#1a1612', { rough: 0.8 }), g, 0, 0, 0, undefined, false)
  return g
}

/** Группа пенсне на голове куклы (по золотым кольцам). */
function findPince(d: Doll): THREE.Object3D | null {
  for (const c of d.head.children) {
    if (!(c instanceof THREE.Group)) continue
    const hit = { ring: false }
    c.traverse((m) => {
      if (m instanceof THREE.Mesh && m.geometry instanceof THREE.TorusGeometry) hit.ring = true
    })
    if (hit.ring) return c
  }
  return null
}

// ───────────── люди ─────────────

type KlState = 'back' | 'side' | 'rave' | 'up' | 'blue' | 'dead'
type Arm4 = [number, number, number, number]
interface KlPose {
  bow: number
  twist: number
  head: [number, number, number]
  armL: Arm4
  armR: Arm4
  lids: number
  brow: number
}

/** Позы Клавдии Ивановны в постели — в осях куклы, уложенной на спину (лицом вверх, головой к +X). */
// Руки посчитаны по суставам куклы и по высоте одеяла: дальняя (правая) — подсунута под голову,
// локоть у изголовья, пальцы выглядывают из-под затылка; лежащая на одеяле — локоть сбоку, кисть на животе.
const ARM_LAP: Arm4 = [12, 18, 96, -58]
const ARM_QUILT: Arm4 = [5, 16, 102, -60]
const ARM_HEAD: Arm4 = [201, 9.5, 117, -78]
const KL: Record<KlState, KlPose> = {
  // «лежала на спине, подсунув одну руку под голову»; «глаза смотрели в потолок»
  back: { bow: 24, twist: 0, head: [0, -18, 0], armL: ARM_LAP, armR: ARM_HEAD, lids: 0, brow: 0 },
  // «закрыла глаза и слегка завалилась на бок»
  side: { bow: 22, twist: 24, head: [24, -8, 10], armL: [32, 13, 84, -84], armR: ARM_HEAD, lids: 1, brow: 0 },
  // «то просила пить, то говорила, что ей нужно встать и сходить за … штиблетами»
  rave: { bow: 26, twist: 0, head: [0, -10, 0], armL: [50, 25, 40, -30], armR: ARM_LAP, lids: 0, brow: 0.8 },
  // «высоко лежа на подушках, она посматривала … вполне осмысленно и … даже строго»
  up: { bow: 48, twist: 6, head: [34, 6, 4], armL: ARM_QUILT, armR: ARM_QUILT, lids: 0.2, brow: -0.9 },
  // «лицо ее медленно стало покрываться купоросным цветом»
  blue: { bow: 48, twist: 6, head: [34, 4, 2], armL: ARM_QUILT, armR: ARM_QUILT, lids: 0, brow: 0.5 },
  // рука «тотчас же упала на стеганое фиолетовое одеяло»
  dead: { bow: 44, twist: 24, head: [30, 16, 22], armL: [15, 27, 25, 18], armR: ARM_QUILT, lids: 1, brow: 0 },
}

const asPose = (p: KlPose): Pose => ({ turn: -90, bow: p.bow, twist: p.twist, head: p.head, armL: p.armL, armR: p.armR })

/** Переопределить каналы куклы из строки адреса (только при разработке: ?kp=bow:20,armL0:40). */
function debugChannels(d: Doll, key: string): void {
  if (!import.meta.env.DEV) return
  const q = new URLSearchParams(location.search).get(key)
  if (!q) return
  for (const pair of q.split(',')) {
    const [c, v] = pair.split(':')
    if (c && v !== undefined && !Number.isNaN(+v)) d.v[c] = +v
  }
}

function people(k: Kit, ch: THREE.Group, setQuilt: (raised: boolean) => void, setPillows: (high: number) => void): void {
  // ── Клавдия Ивановна ──
  const kl = doll(k, KLAVDIA_BED, KL_X, KL_Z, asPose(KL.back))
  kl.root.position.y = KL_Y
  kl.root.rotation.x = -Math.PI / 2
  k.talker('kl', kl)
  // ноги и подол — под одеялом: не видно, а сквозь одеяло они бы проступили
  for (const c of kl.pelvis.children) if (c !== kl.torso) c.visible = false
  const s = KLAVDIA_BED.h / 1.75
  const capMesh = bonnet(s)
  kl.head.add(capMesh)
  // точёная куколка лежит под одеялом целиком: видна голова в чепце, рука — лишь когда нужна
  const peg = getManner() === 'peg'
  if (peg) {
    capMesh.scale.multiplyScalar(1.24)
    capMesh.position.y -= 0.004 * s
    // завязки и бант под подбородком у шара-головы торчали бы палочкой — их нет
    capMesh.traverse((o) => {
      if (!(o instanceof THREE.Mesh)) return
      const m = o.material as THREE.MeshStandardMaterial
      if (m.color?.getHexString() === 'e07a30') o.visible = false
    })
    for (const c of kl.torso.children) if (c instanceof THREE.LOD) c.visible = false
  }
  // своя краска для лица и рук: «купоросный цвет», потом мертвенная бледность
  const base = dollMaterial()
  const skinMat = base.clone()
  skinMat.onBeforeCompile = base.onBeforeCompile
  skinMat.customProgramCacheKey = base.customProgramCacheKey
  const take = (o: THREE.Object3D) =>
    o.traverse((m) => {
      if (m instanceof THREE.Mesh && m.material === base) m.material = skinMat
    })
  for (const c of kl.head.children) if (c !== capMesh && (c instanceof THREE.LOD || (c instanceof THREE.Mesh && c.material === base))) take(c)
  take(kl.armL.c)
  take(kl.armR.c)
  const TINT = [new THREE.Color('#ffffff'), new THREE.Color('#8fc0b6'), new THREE.Color('#c6cbc6')]
  let tint = 0

  // слеза: бусина ртутного блеска на щеке
  const tear = add(new THREE.SphereGeometry(0.0034, 12, 8), new THREE.MeshStandardMaterial({ color: '#eef3f4', metalness: 0.9, roughness: 0.08, emissive: new THREE.Color('#9aa8ae'), emissiveIntensity: 0.7 }), kl.head, 0, 0, 0, undefined, false)
  tear.scale.set(1, 1.35, 0.8)
  tear.visible = false
  const tearGlint = halo('#ffffff', 0.022, 0.9, kl.head, [0, 0, 0])
  tearGlint.visible = false
  const tearPath = new THREE.CatmullRomCurve3(
    [[0.044, 0.024, 0.085], [0.056, 0.016, 0.073], [0.066, 0.008, 0.055], [0.074, 0.002, 0.033], [0.08, -0.002, 0.01]].map(([x, y, z]) => new THREE.Vector3(x * s, y * s, z * s)),
  )

  let klSt: KlState | '' = ''
  let stT0 = 0
  let now = 0
  let handFx = false
  let pillowTo = 0
  let pillowAt = 0
  const applyKl = (st: KlState) => {
    const first = klSt === ''
    klSt = st
    stT0 = now
    const P = KL[st]
    if (first) kl.set(asPose(P))
    else void kl.pose(asPose(P), 1.1)
    void kl.to({ lids: P.lids, brow: P.brow }, first ? 0.001 : 0.8)
    kl.life = st === 'dead' ? 0 : st === 'side' ? 0.55 : 1
    if (peg) {
      kl.armL.a.visible = st === 'rave' || st === 'dead'
      kl.armR.a.visible = false
    }
    kl.root.position.z = KL_Z
    const raised = st === 'up' || st === 'blue' || st === 'dead'
    setQuilt(raised)
    pillowTo = raised ? 1 : 0
    if (first) setPillows((pillowAt = pillowTo))
    tint = st === 'blue' ? 1 : st === 'dead' ? 2 : 0
    if (first) skinMat.color.copy(TINT[tint])
    debugChannels(kl, 'kp')
  }

  // ── Ипполит Матвеевич ──
  const ipp = ippolit(k, IPP_FOOT[0], IPP_FOOT[1], { turn: 104 })
  k.talker('ipp', ipp)
  const nose = findPince(ipp)
  let ippMode: 'none' | 'calm' | 'pace' | 'agitated' | 'blind' | 'fright' | 'sit' = 'none'
  let pace = 0
  const startPacing = () => {
    const my = ++pace
    const pts: [number, number][] = [
      [-0.22, -0.16],
      [-1.68, -0.24],
    ]
    ipp.place(-1.0, -0.2, 96)
    ipp.set({ bow: 10, head: [0, 22], armL: ARMS.back, armR: ARMS.back, legL: [0, 3, 0], legR: [0, 3, 0] })
    const loop = async (i: number): Promise<void> => {
      if (my !== pace) return
      const [x, z] = pts[i % 2]
      const p = ipp.root.position
      await ipp.pose({ turn: (Math.atan2(x - p.x, z - p.z) * 180) / Math.PI }, 0.8)
      if (my !== pace) return
      await ipp.walkTo(x, z, 0.5)
      if (my !== pace) return
      await ipp.wait(1.6)
      return loop(i + 1)
    }
    void loop(0)
  }
  // стул: у кровати или отодвинут «с грохотом»
  let chairAt: [number, number, number] | null = null
  const placeChair = (to: [number, number, number], instant: boolean) => {
    if (chairAt === to) return
    const from = chairAt
    chairAt = to
    if (instant || !from) {
      ch.position.set(to[0], 0, to[1])
      ch.rotation.y = to[2] * D2R
      return
    }
    const t0 = now
    chairMove = (t) => {
      const q = smooth(0, 0.45, t - t0)
      ch.position.set(lerp(from[0], to[0], q), 0, lerp(from[1], to[1], q))
      ch.rotation.y = lerp(from[2], to[2], q) * D2R
      return q < 1
    }
  }
  let chairMove: ((t: number) => boolean) | null = null

  let ippKey = ''
  let ippT0 = 0
  const applyIpp = (f: Flags) => {
    const st = f.ipp ?? ''
    const kls = (f.kl || 'back') as KlState
    const blind = f.pince === 'floor'
    const kuzOn = f.kuz === '1'
    const key = `${st}|${kls}|${blind}|${kuzOn}`
    if (key === ippKey) return
    const first = ippKey === ''
    ippKey = key
    ippT0 = now
    pace++
    ipp.root.visible = st === 'stand' || st === 'sit'
    if (nose) nose.visible = !blind
    const pushed = st === 'stand' && (kls === 'blue' || kls === 'dead')
    placeChair(pushed ? CHAIR_AWAY : CHAIR, first)
    void ipp.to({ lids: blind ? 0.42 : 0, brow: 0 }, 0.3)
    if (!ipp.root.visible) {
      ippMode = 'none'
      return
    }
    const go = (x: number, z: number, p: Pose, dur = 0.7) => {
      ipp.place(x, z)
      if (first) ipp.set(p)
      else void ipp.pose(p, dur)
    }
    const stand: Pose = { legL: [0, 3, 0], legR: [0, 3, 0], sit: false }
    if (st === 'sit') {
      // «с неудовольствием сел, вглядываясь в похудевшее усатое лицо тещи»
      ippMode = 'sit'
      go(CHAIR[0], CHAIR[1], { turn: CHAIR[2], sit: true, seat: 0.46, bow: 14, head: [6, 14, 0], armL: ARMS.lap, armR: ARMS.lap })
    } else if (kls === 'rave') {
      // «ходил по комнате. В голову ему лезли неприятные хозяйственные мысли»
      ippMode = 'pace'
      startPacing()
    } else if (kls === 'back' || kls === 'side') {
      ippMode = 'calm'
      if (kuzOn) go(IPP_FOOT[0], IPP_FOOT[1], { ...stand, turn: 214, bow: 4, head: [0, 6, 0], armL: ARMS.down, armR: [34, -4, 16, 0] })
      // «— Клавдия Ивановна! — позвал Воробьянинов»
      else go(IPP_FOOT[0], IPP_FOOT[1], { ...stand, turn: 104, bow: 8, head: [4, 20, 0], armL: ARMS.front, armR: ARMS.front })
    } else if (kls === 'up') {
      ippMode = 'calm'
      go(-0.95, -0.42, { ...stand, turn: 112, bow: 4, head: [4, 18, 0], armL: ARMS.down, armR: ARMS.down })
    } else if (blind) {
      // пенсне на полу: щурится, шарит руками
      ippMode = 'blind'
      go(IPP_BLUE[0], IPP_BLUE[1], { ...stand, turn: 118, bow: 16, head: [-8, 30, 0], armL: [44, 12, 34, 0], armR: [48, -2, 30, 0] })
    } else if (kls === 'dead') {
      // «повизгивая от страха»
      ippMode = 'fright'
      go(IPP_BLUE[0], IPP_BLUE[1], { ...stand, turn: 122, bow: -8, head: [4, 10, 0], armL: [70, 24, 80, -20], armR: [66, 18, 84, -20] })
    } else {
      // «Ипполит Матвеевич вскочил … Сердце его с шумом рассылало потоки крови по всему телу»
      ippMode = 'agitated'
      go(IPP_BLUE[0], IPP_BLUE[1], { ...stand, turn: 116, bow: 6, head: [0, 14, 0], armL: [30, 10, 50, -10], armR: [40, -6, 60, -10] })
    }
    debugChannels(ipp, 'ip')
  }

  // ── мадам Кузнецова: «тихо вошла … и увела его за руку, как мальчика» ──
  const kuz = kuznetsova(k, KUZ_DOOR[0], KUZ_DOOR[1], { turn: 168 })
  k.talker('kuz', kuz)
  const receipt = k.plane(0.06, 0.085, k.mat('#efe8d6', { rough: 0.9, side: THREE.DoubleSide }), 0.012, -0.11, 0.035, { parent: kuz.armL.c, ry: 90, rz: 10 })
  receipt.castShadow = true
  let kuzOn = false
  const applyKuz = (f: Flags) => {
    const on = f.kuz === '1'
    kuz.root.visible = on
    if (on === kuzOn) return
    kuzOn = on
    if (!on) return
    kuz.place(KUZ_DOOR[0], KUZ_DOOR[1], 168)
    kuz.set({ armL: ARMS.down, armR: ARMS.down, head: [0, 4, 0] })
    void kuz.walkTo(KUZ_IN[0], KUZ_IN[1], 0.75).then(() =>
      kuz.pose({ turn: 36, head: [-6, 6, 0], armR: [44, -24, 150, -70], armL: [56, 6, 22, -10] }, 0.8),
    )
    debugChannels(kuz, 'zp')
  }

  k.flagHooks.push((f) => {
    const st = (['back', 'side', 'rave', 'up', 'blue', 'dead'].includes(f.kl) ? f.kl : 'back') as KlState
    if (st !== klSt) applyKl(st)
    applyIpp(f)
    applyKuz(f)
  })

  // (разработка) ?dbg=1 — напечатать, где лицо и чепец: по ним стоят метки предметов
  let dbgAt = import.meta.env.DEV && new URLSearchParams(location.search).has('dbg') ? 0 : -1
  // ── живая игра ──
  k.anim((t, dt) => {
    now = t
    if (dbgAt >= 0 && t > 5 && dbgAt < 3) {
      dbgAt++
      const f = kl.head.localToWorld(new THREE.Vector3(0, 0.03 * s, 0.1 * s))
      const c = kl.head.localToWorld(new THREE.Vector3(0, 0.15 * s, -0.03 * s))
      const p = (v: THREE.Vector3) => `[${v.x.toFixed(3)}, ${v.y.toFixed(3)}, ${v.z.toFixed(3)}]`
      console.warn(`face ${p(f)} cap ${p(c)} st ${klSt}`)
    }
    chairMove = chairMove && chairMove(t) ? chairMove : null
    if (pillowAt !== pillowTo) {
      pillowAt = Math.abs(pillowTo - pillowAt) < 0.01 ? pillowTo : lerp(pillowAt, pillowTo, 1 - Math.exp(-dt * 2.4))
      setPillows(pillowAt)
    }
    // лицо медленно меняет цвет
    skinMat.color.lerp(TINT[tint], 1 - Math.exp(-dt * (tint === 1 ? 0.75 : 2)))
    const v = kl.v
    if (klSt === 'rave') {
      // мечется по подушке, тянет руку — «просила пить»
      const a = smooth(stT0 + 1.1, stT0 + 2.4, t)
      const P = KL.rave
      v.headY = P.head[0] + a * (24 * Math.sin(t * 2.3) + 7 * Math.sin(t * 5.1))
      v.twist = P.twist + a * 9 * Math.sin(t * 2.3 + 0.6)
      v.armL0 = P.armL[0] + a * (30 + 32 * Math.sin(t * 1.8))
      v.armL2 = P.armL[2] + a * (-14 + 20 * Math.sin(t * 1.8 + 1.2))
      if (a > 0.5 && Math.sin(t * 1.25) > 0.35) kl.say(0.35)
    } else if (klSt === 'dead' && !handFx) {
      const m = (kl as unknown as { mouth?: THREE.Object3D | null }).mouth
      if (m) m.scale.y = 0.32
    }
    // Ипполит Матвеевич
    const iv = ipp.v
    if (ippMode === 'agitated') {
      const a = smooth(0.8, 1.6, t - ippT0)
      iv.armR0 = 40 + a * 34 * Math.max(0, Math.sin(t * 2.2))
      iv.armR1 = -6 + a * 18 * Math.sin(t * 1.3)
      iv.armR2 = 60 + a * 34 * Math.sin(t * 2.6 + 1)
      iv.armL0 = 30 + a * 22 * Math.max(0, Math.sin(t * 1.7 + 2))
      iv.armL2 = 50 + a * 26 * Math.sin(t * 2.1)
      iv.bow = 6 + a * 4 * Math.sin(t * 1.1)
    } else if (ippMode === 'blind') {
      iv.armL1 = 12 + 10 * Math.sin(t * 0.9)
      iv.armR1 = -2 + 10 * Math.sin(t * 0.9 + 1.5)
      iv.headY = -8 + 14 * Math.sin(t * 0.6)
    }
  })

  // ── эффекты ──
  // «Блестящая слеза неожиданно быстро выкатилась из глаза и, словно ртуть, скользнула по лицу»
  k.fx('tear', 2.4, (p) => {
    const on = p > 0.05 && p < 0.97
    tear.visible = tearGlint.visible = on
    if (p < 0.08) kl.say(1.1)
    const q = Math.pow(smooth(0.1, 0.88, p), 1.5)
    tearPath.getPointAt(q, tear.position)
    tearGlint.position.copy(tear.position)
    tearGlint.material.opacity = 0.55 + 0.45 * Math.abs(Math.sin(p * 40))
  })

  // «свалилось с носа пенсне и, мелькнув у колен золотой дужкой, грянулось об пол»
  const flyer = pinceNez(k, IPPOLIT.h / 1.75)
  k.root.add(flyer)
  flyer.visible = false
  const lying = pinceNez(k, IPPOLIT.h / 1.75)
  k.root.add(lying)
  lying.position.set(...PINCE_AT)
  lying.rotation.set(-Math.PI / 2, 0, -16 * D2R)
  const glint = halo('#ffe6a0', 0.16, 0, k.root, [0, 0, 0])
  let floorFlag = false
  let fxOn = false
  const start = new THREE.Vector3()
  let yaw0 = 0
  let lastP = 1
  flyer.rotation.order = 'YXZ'
  k.fx('pince', 1.7, (p) => {
    if (p <= lastP) {
      // новый бросок: от носа Ипполита Матвеевича, стёклами — куда он смотрел
      if (nose) nose.getWorldPosition(start)
      else ipp.head.getWorldPosition(start).add(new THREE.Vector3(0, 0.03, 0))
      if (nose) nose.visible = false
      yaw0 = ipp.v.turn * D2R
    }
    lastP = p
    fxOn = p < 0.97
    flyer.visible = fxOn
    lying.visible = floorFlag && !fxOn
    const E = PINCE_AT
    const P = flyer.position
    const yaw1 = yaw0 + 2.2
    if (p < 0.45) {
      // падает, кувыркаясь (с четвертью оборота — и ложится стёклами вверх)
      const q = p / 0.45
      P.set(lerp(start.x, E[0], q * 0.75), lerp(start.y, E[1] + 0.012, q * q), lerp(start.z, E[2], q * 0.75))
      flyer.rotation.set(-q * Math.PI * 2.5, lerp(yaw0, yaw1, q), Math.sin(q * Math.PI * 3) * 0.5)
    } else if (p < 0.62) {
      const q = (p - 0.45) / 0.17
      P.set(lerp(start.x, E[0], 0.75 + 0.18 * q), E[1] + 0.012 + 0.07 * Math.sin(Math.PI * q), lerp(start.z, E[2], 0.75 + 0.18 * q))
      flyer.rotation.set(-Math.PI * 2.5 + Math.sin(q * Math.PI) * 1.4, lerp(yaw1, yaw1 * 0.3, q), lerp(0, -0.3, q))
    } else if (p < 0.74) {
      const q = (p - 0.62) / 0.12
      P.set(lerp(start.x, E[0], 0.93 + 0.07 * q), E[1] + 0.006 + 0.022 * Math.sin(Math.PI * q), lerp(start.z, E[2], 0.93 + 0.07 * q))
      flyer.rotation.set(-Math.PI * 2.5 + Math.sin(q * Math.PI) * 0.5, lerp(yaw1 * 0.3, 0, q), lerp(-0.3, -16 * D2R, q))
    } else {
      P.set(E[0], E[1], E[2])
      flyer.rotation.set(-Math.PI / 2, 0, -16 * D2R)
    }
    // «мелькнув у колен золотой дужкой» — и блик при ударе
    const kneeQ = Math.sqrt(Math.max(0, (start.y - 0.55) / Math.max(0.1, start.y - E[1])))
    const knee = Math.max(0, 1 - Math.abs(p / 0.45 - kneeQ) * 9)
    const hit = Math.max(0, 1 - Math.abs(p - 0.46) * 22)
    glint.position.copy(P)
    glint.material.opacity = Math.max(knee, hit) * 0.95
    glint.scale.setScalar(0.08 + 0.12 * Math.max(knee, hit))
  })

  // «Тут Клавдия Ивановна всхлипнула и подалась всем корпусом к краю кровати. Рука ее, описав
  // полукруг, пыталась ухватить Ипполита Матвеевича, но тотчас же упала на стеганое фиолетовое одеяло»
  // вверх — дугой к Ипполиту Матвеевичу (он слева, ближе к зрителю) — дрожит — падает на одеяло
  const keys: [number, Arm4][] = [
    [0, KL.blue.armL],
    [0.24, [110, 20, 22, 0]],
    [0.44, [50, 36, 12, 0]],
    [0.5, [54, 33, 16, 0]],
    [0.56, [48, 38, 10, 0]],
    [0.66, [30, 44, 10, 0]],
    [1, KL.dead.armL],
  ]
  k.fx('hand', 2.0, (p) => {
    if (klSt !== 'blue' && klSt !== 'up') return
    handFx = p < 1
    const v = kl.v
    const P = KL[klSt]
    const lunge = smooth(0, 0.22, p) * (1 - smooth(0.62, 1, p))
    v.twist = P.twist + 26 * lunge
    v.bow = P.bow + 9 * lunge
    v.headX = P.head[1] - 10 * lunge
    kl.root.position.z = KL_Z + 0.07 * lunge
    if (p < 0.06) kl.say(0.7)
    let i = 0
    while (i < keys.length - 2 && keys[i + 1][0] < p) i++
    const [p0, a0] = keys[i]
    const [p1, a1] = keys[i + 1]
    const q = smooth(0, 1, (p - p0) / (p1 - p0))
    for (let c = 0; c < 4; c++) v['armL' + c] = lerp(a0[c], a1[c], q)
  })

  // флаг пенсне: лежит на полу, пока не нашарят
  k.flagHooks.push((f) => {
    floorFlag = f.pince === 'floor'
    lying.visible = floorFlag && !fxOn
  })
}

// ───────────── время суток ─────────────

const times: Record<string, TimePreset> = {
  evening: {
    sky: ['#0d0b0a', '#141110', '#1a1614'],
    sun: { dir: [0.42, 0.6, -0.68], color: '#bccbe0', power: 2.8 },
    hemi: { sky: '#8796ab', ground: '#4a3c31', power: 1.35 },
    fog: { color: '#2b2c31', density: 0.03 },
    exposure: 1.6,
    sat: 0.44,
    ink: '#100e0d',
    paper: '#e7dfcd',
    vignette: 0.55,
  },
  dusk: {
    sky: ['#0d0b0a', '#141110', '#1a1614'],
    sun: { dir: [0.5, 0.42, -0.76], color: '#e0a07a', power: 1.0 },
    hemi: { sky: '#5d6478', ground: '#2a211b', power: 0.4 },
    fog: { color: '#221c1a', density: 0.032 },
    exposure: 1.4,
    sat: 0.46,
    lit: true,
    ink: '#0f0b09',
    paper: '#efdfc4',
    vignette: 0.62,
  },
  night: {
    sky: ['#0d0b0a', '#141110', '#1a1614'],
    sun: { dir: [0.38, 0.58, -0.72], color: '#9fd4bd', power: 0.42 },
    hemi: { sky: '#2a343c', ground: '#120d0a', power: 0.3 },
    fog: { color: '#130e0b', density: 0.034 },
    exposure: 1.45,
    sat: 0.46,
    lit: true,
    ink: '#0d0806',
    paper: '#f1dfbf',
    vignette: 0.68,
  },
  morning: {
    sky: ['#0d0b0a', '#141110', '#1a1614'],
    sun: { dir: [0.35, 0.7, -0.62], color: '#fff0d4', power: 2.6 },
    hemi: { sky: '#d4dde2', ground: '#6a5a4a', power: 0.95 },
    fog: { color: '#cfc8b8', density: 0.02 },
    exposure: 1.3,
    sat: 0.45,
    vignette: 0.4,
  },
}

export const deathbed3d: Scene3D = {
  id: 'deathbed',
  title: 'Комната тещи',
  fov: 30,
  shadow: { center: [0, 1.1, -0.6], size: 3.6 },
  cast: [KLAVDIA_BED, IPPOLIT, KUZNETSOVA],
  defaultTime: 'evening',
  times,
  build(k) {
    room(k)
    const win = windowWall(k)
    door(k)
    const first = firstRoom(k)
    stove(k)
    dresser(k)
    nightstand(k)
    const lamp = kerosene(k)
    const lampada = iconCorner(k)
    const clk = clock(k)
    photos(k)
    bed(k)
    const setPillows = pillows(k)
    const setQuilt = quilt(k)
    const ch = chair(k)
    people(k, ch, setQuilt, setPillows)

    // пылинки в свете лампы
    const motes = Array.from({ length: 9 }, () => k.puff('#ffe2a8', 0.02, FLAME[0], FLAME[1], FLAME[2], 0.6))
    // отсвет лампы от стен и потолка — мягкая подсветка спереди
    const bounce = point(k, [0.1, 2.0, 0.5], '#ffb46e', 1.3, 7, 1.1)
    const BOUNCE: Record<string, [string, number]> = { night: ['#ffb46e', 1.3], dusk: ['#ffb46e', 1.1], evening: ['#a9b6c8', 0.9], morning: ['#fff0dc', 0.8] }
    // свет и небо по времени суток
    let lit = false
    const skyM = win.sky.material as THREE.MeshBasicMaterial
    k.timed.push((time) => {
      lit = time === 'night' || time === 'dusk'
      lamp.flame.visible = lamp.glowS.visible = lamp.spot.visible = lamp.point.visible = lit
      const [bc, bp] = BOUNCE[time] ?? BOUNCE.evening
      bounce.color.set(bc)
      bounce.intensity = bp
      for (const m of motes) m.visible = lit
      for (const m of win.tulle) m.emissiveIntensity = time === 'evening' ? 0.32 : time === 'morning' ? 0.5 : time === 'dusk' ? 0.16 : 0.03
      first.glow.visible = time !== 'morning'
      skyM.map = skyTex(time === 'night' ? 'night' : time === 'dusk' ? 'dusk' : time === 'morning' ? 'morning' : 'evening')
      skyM.needsUpdate = true
      // ходики: вечером — без двадцати девять, ночью — четверть двенадцатого
      const [hh, mm] = time === 'night' ? [11, 15] : time === 'morning' ? [7, 5] : [8, 40]
      clk.minute.rotation.z = -(mm / 60) * Math.PI * 2
      clk.hour.rotation.z = -((hh % 12) / 12 + mm / 720) * Math.PI * 2
    })
    let flare = 0
    let shakeUntil = 0
    let tNow = 0
    k.fx('flash', 1.4, (p) => (flare = 1 - p))
    k.fx('shake', 0.8, () => (shakeUntil = tNow + 0.2))
    k.anim((t) => {
      tNow = t
      const n = 0.5 * Math.sin(t * 13.1) + 0.3 * Math.sin(t * 23.7 + 1.3) + 0.2 * Math.sin(t * 5.3)
      const amp = 0.06 + (t < shakeUntil ? 0.4 : 0)
      lamp.flame.scale.set(1 - n * amp * 0.5, 1 + n * amp + flare * 0.5, 1 - n * amp * 0.5)
      const f = 1 + n * amp * 0.5 + flare * 0.8
      lamp.spot.intensity = 14 * f
      lamp.point.intensity = 3.2 * f
      lamp.glowS.material.opacity = 0.6 + 0.1 * n + flare * 0.3
      lampada.scale.y = 1 + 0.12 * Math.sin(t * 7.3) + 0.06 * Math.sin(t * 17)
      clk.pend.rotation.z = Math.sin((t * Math.PI * 2) / 1.1) * 0.2
      if (lit)
        motes.forEach((m, i) => {
          const q = (t * 0.05 + i / motes.length) % 1
          m.position.set(FLAME[0] - 0.25 + ((i * 0.37) % 0.5) + Math.sin(t * 0.3 + i) * 0.05, FLAME[1] + 0.15 + q * 0.9, FLAME[2] + 0.1 + ((i * 0.53) % 0.4))
          m.material.opacity = 0.5 * Math.sin(Math.PI * q)
        })
    })
  },
  views: {
    wide: { at: [0, 1.28, -0.62], w: 4.9, h: 3.05 },
    bed: { at: [0.28, 0.8, -0.95], w: 2.6, h: 1.65, pitch: 8 },
    kl: { at: [0.82, 0.86, -1.18], w: 1.9, h: 1.4, pitch: 16 },
    lamp: { at: [1.62, 0.84, -1.55], w: 1.05, h: 1.3, pitch: 6 },
    kuz: { at: [-1.52, 1.05, -0.95], w: 1.8, h: 2.35 },
    ipp: { at: [-0.86, 1.0, -0.42], w: 1.55, h: 2.3 },
    cap: { at: [0.96, 0.95, -1.22], w: 1.0, h: 0.72, pitch: 20 },
    face: { at: [0.9, 0.97, -1.22], w: 0.85, h: 0.62, pitch: 22 },
    pince: { at: [-0.5, 0.25, -0.42], w: 1.1, h: 0.8, pitch: 30 },
    icons: { at: [2.08, 1.82, -1.62], w: 0.95, h: 0.95, yaw: -14, pitch: -4 },
  },
  hotspots: {
    // по положению головы в позе kl=back (лицо — у кончика носа, чепец — тулья к изголовью)
    cap: [1.03, 0.95, -1.22],
    face: [0.9, 1.03, -1.24],
    pince: PINCE_AT,
  },
}
