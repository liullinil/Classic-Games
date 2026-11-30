// Пустырь в глухом переулке — в объёме (глава IX «Где ваши локоны?»).
// «Они шли все быстрее и, завидя в глухом переулке пустырь, засыпанный щебнем и строительными материалами,
// как по команде, повернули туда»; «Стул, никем не поддерживаемый, свалился на битый кирпич»;
// «Во все стороны катились пружины. Ветер носил гнилую шерсть по пустырю. Гнутые ножки лежали в яме».
//
// Зритель стоит в переулке (+Z) и смотрит на пустырь (−Z). Впереди — немощёный переулок с мостками и лужами,
// от забора остались столбы да левое прясло (упавшая секция лежит на щебне). Слева — бревенчатый дом и сарай
// с приставной лестницей; справа — высокий забор чужого двора (за ним дерево и крыша). В глубине — глухой
// кирпичный брандмауэр трёхэтажного дома: на нём следы снесённого соседа (обои комнат, сажа печного борова,
// гнёзда балок, ступени лестницы) и выцветшая дореволюционная реклама. На пустыре — кучи щебня и битого
// кирпича, штабеля нового кирпича на поддонах, доски, брёвна, песок, творило с известью, козлы с бревном
// и пилой, опрокинутая тачка, бочка, яма с мутной водой; бурьян, прошлогодние лопухи, грязный снег в тени забора.
//
// Время: day (по умолчанию — апрельский день после полудня), evening, night.
// Флаг duel — ход драки (обе куклы и стул):
//   in — идут, вцепившись в стул, из переулка на пустырь · tug — рвут стул друг у друга · kick — пинаются ·
//   dance — Ипполит Матвеевич скачет «краковяком» · know — узнал батюшку и снял руки со стула · drop — стул
//   на битом кирпиче · face — стоят друг против друга · leave — Ипполит Матвеевич со стулом под мышкой уходит ·
//   grab — «Была восстановлена первая позиция» · circle — ходят по кругу, «как коты или боксеры» ·
//   kick1 — лягнул батюшку в бедро · kick2 — батюшка пнул его, тот согнулся · hiss — «неистово лягались» ·
//   spit — плюются · push — толкнул врага стулом · ground — «Борьба продолжалась в партере» ·
//   crack — отломились передние ножки · tear — терзают сиденье · done — стул обглодан, пружины, шерсть ·
//   after — перебранка над обломками · exit — Ипполит Матвеевич уходит, чистя рукава.
// Говорящие: ipp, fyodor и neznak (отец Федор, пока его не узнали). Предметы: boots, guts.
// Эффекты: spit, spit2 (плевки), crack (треск ножек), back (спинка отлетает).

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Doll, type Pose } from '../../../src/stage3d/doll'
import { tree, weeds, type Kit, type V3 } from '../../../src/stage3d/kit'
import { canvasTex, planks, roofTin, speckle, stains } from '../../../src/stage3d/textures'
import { follower } from './parts/follow'
import { chairMats, gambsChair } from './parts/gambs'
import { rod, taper } from './parts/shapes'
import { brickTex, cameraRig, clamp, fitText, lerp, roadTex, SERIF, smooth, woodHouse } from './parts/town'
import { FYODOR_COAT, IPPOLIT_BALD_COAT } from './cast'

const D2R = Math.PI / 180
const LIT = ['evening', 'night']

/** Переулок: ось и края дороги. */
const LANE = { z0: 5.3, z1: 9.9 }
/** Линия бывшего забора; проход, которым они свернули на пустырь. */
const FENCE_Z = 4.6
const GAP_X = -2.4
/** Брандмауэр в глубине: лицевая плоскость, края, высота до гребня. */
const WALL = { z: -9.2, x0: -11.2, x1: 8.6, h: 10.4, gable: 2.8 }
/** Высокий забор чужого двора справа. */
const YARD_X = 9.8
/** Яма: центр, полуоси, глубина. */
const PIT = { x: 3.7, z: -2.3, rx: 1.15, rz: 0.78, d: 0.8 }
/** Где дерутся. */
const SPOT = { x: -0.1, z: 1.0 }
/** Куча битого кирпича у их ног — «свалился на битый кирпич». */
const BRICKS = { x: 0.05, z: 1.72 }

const hash3 = (a: number, b: number, c: number) => {
  const s = Math.sin(a * 12.9898 + b * 78.233 + c * 37.719) * 43758.5453
  return s - Math.floor(s)
}

// ───────────── фактуры ─────────────

/** Земля пустыря: щебёнка, кирпичная крошка, прошлогодняя трава. Повтор — 5 м. */
function rubbleTex(): THREE.CanvasTexture {
  return canvasTex('ps-rubble', 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#7b6e60'
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 34, 0.26, 0.4)
    for (let i = 0; i < 900; i++) {
      const x = rnd() * w
      const y = rnd() * h
      const r = 1.1 + rnd() * 3.2
      const g = 118 + rnd() * 44
      const a = rnd() * 3
      ctx.fillStyle = 'rgba(30,24,18,0.16)'
      ctx.beginPath()
      ctx.ellipse(x + 1, y + 1.2, r, r * 0.75, a, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = `rgb(${g | 0},${(g - 6) | 0},${(g - 14) | 0})`
      ctx.beginPath()
      ctx.ellipse(x, y, r, r * 0.75, a, 0, Math.PI * 2)
      ctx.fill()
    }
    for (let i = 0; i < 280; i++) {
      ctx.fillStyle = `rgba(${(118 + rnd() * 24) | 0},${(76 + rnd() * 16) | 0},${(60 + rnd() * 12) | 0},${0.3 + rnd() * 0.3})`
      const s = 2 + rnd() * 5
      ctx.save()
      ctx.translate(rnd() * w, rnd() * h)
      ctx.rotate(rnd() * 3)
      ctx.fillRect(-s, -s * 0.5, s * 2, s)
      ctx.restore()
    }
    for (let i = 0; i < 520; i++) {
      const x = rnd() * w
      const y = rnd() * h
      ctx.strokeStyle = `rgba(${(150 + rnd() * 40) | 0},${(132 + rnd() * 30) | 0},${(84 + rnd() * 20) | 0},0.45)`
      ctx.beginPath()
      ctx.moveTo(x, y)
      ctx.lineTo(x + (rnd() - 0.5) * 8, y - 3 - rnd() * 6)
      ctx.stroke()
    }
    speckle(ctx, w, h, rnd, 5000, 0.16, 2)
  })
}

/** Куча: щебень (серые камни плотно) или битый кирпич (красные обломки с известью). */
function heapTex(kind: 'stone' | 'brick' | 'sand'): THREE.CanvasTexture {
  return canvasTex(`ps-heap:${kind}`, 256, 256, (ctx, w, h, rnd) => {
    const base = kind === 'stone' ? '#8a8378' : kind === 'brick' ? '#7d5848' : '#c4ae84'
    ctx.fillStyle = base
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 14, 0.22, 0.4)
    const n = kind === 'sand' ? 0 : 900
    for (let i = 0; i < n; i++) {
      const x = rnd() * w
      const y = rnd() * h
      const r = 1.5 + rnd() * 4
      let c: string
      if (kind === 'stone') {
        const g = 110 + rnd() * 90
        c = `rgb(${g | 0},${(g - 4) | 0},${(g - 12) | 0})`
      } else c = rnd() < 0.18 ? `rgb(${(200 + rnd() * 30) | 0},${(194 + rnd() * 30) | 0},${(180 + rnd() * 30) | 0})` : `rgb(${(112 + rnd() * 30) | 0},${(70 + rnd() * 18) | 0},${(56 + rnd() * 14) | 0})`
      ctx.fillStyle = 'rgba(20,14,10,0.4)'
      ctx.fillRect(x + 1, y + 1, r * 1.6, r)
      ctx.fillStyle = c
      ctx.save()
      ctx.translate(x, y)
      ctx.rotate(rnd() * 3)
      ctx.fillRect(-r * 0.8, -r * 0.5, r * 1.6, r)
      ctx.restore()
    }
    speckle(ctx, w, h, rnd, 3000, kind === 'sand' ? 0.12 : 0.18, 2)
  })
}

/** Известь в твориле: белая, в комьях и разводах. */
function limeTex(): THREE.CanvasTexture {
  return canvasTex('ps-lime', 128, 128, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#e6e3d8'
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 10, 0.16, 0.6)
    for (let i = 0; i < 60; i++) {
      ctx.fillStyle = `rgba(255,255,250,${0.3 + rnd() * 0.5})`
      ctx.beginPath()
      ctx.ellipse(rnd() * w, rnd() * h, 2 + rnd() * 6, 1.5 + rnd() * 4, rnd() * 3, 0, Math.PI * 2)
      ctx.fill()
    }
  })
}

/** Клок гнилой шерсти из сиденья: волокна, свалявшиеся в комок (спрайт). */
function woolTex(): THREE.CanvasTexture {
  return canvasTex('ps-wool', 64, 64, (ctx, w, h, rnd) => {
    ctx.clearRect(0, 0, w, h)
    for (let i = 0; i < 90; i++) {
      const a = rnd() * Math.PI * 2
      const r = rnd() * 17
      const x = w / 2 + Math.cos(a) * r
      const y = h / 2 + Math.sin(a) * r * 0.8
      ctx.strokeStyle = `rgba(${(176 + rnd() * 40) | 0},${(160 + rnd() * 36) | 0},${(128 + rnd() * 34) | 0},${0.3 + rnd() * 0.45})`
      ctx.lineWidth = 1 + rnd() * 1.8
      ctx.beginPath()
      ctx.moveTo(x, y)
      ctx.quadraticCurveTo(x + (rnd() - 0.5) * 14, y + (rnd() - 0.5) * 14, x + (rnd() - 0.5) * 22, y + (rnd() - 0.5) * 22)
      ctx.stroke()
    }
  })
}

/**
 * Следы снесённого дома на брандмауэре (прозрачная накладка): штукатурка его комнат с обоями, гнёзда балок,
 * сажа печного борова, марши лестницы — и выцветшая дореволюционная реклама на голом кирпиче.
 */
function ghostTex(): THREE.CanvasTexture {
  return canvasTex('ps-ghost2', 1024, 1024, (ctx, w, h, rnd) => {
    ctx.clearRect(0, 0, w, h)
    // контур снесённого двухэтажного дома с двускатной крышей: штукатурка его стен, края осыпались
    const L = w * 0.06
    const R = w * 0.62
    const F = [h * 0.99, h * 0.72, h * 0.47]
    const ridge = h * 0.29
    ctx.fillStyle = 'rgba(196,184,160,0.36)'
    ctx.beginPath()
    ctx.moveTo(L, F[0])
    ctx.lineTo(R, F[0])
    ctx.lineTo(R, F[2])
    ctx.lineTo((L + R) / 2, ridge)
    ctx.lineTo(L, F[2])
    ctx.closePath()
    ctx.fill()
    // осыпь по краям: выщербины, сквозь которые снова виден кирпич
    ctx.globalCompositeOperation = 'destination-out'
    const bite = (x: number, y: number) => {
      ctx.beginPath()
      ctx.ellipse(x, y, 6 + rnd() * 16, 4 + rnd() * 10, rnd() * 3, 0, Math.PI * 2)
      ctx.fill()
    }
    for (let i = 0; i < 70; i++) {
      const t = rnd()
      const side = Math.floor(rnd() * 4)
      if (side === 0) bite(L + (rnd() - 0.5) * 10, F[2] + t * (F[0] - F[2]))
      else if (side === 1) bite(R + (rnd() - 0.5) * 10, F[2] + t * (F[0] - F[2]))
      else if (side === 2) bite(L + t * ((L + R) / 2 - L), F[2] - t * (F[2] - ridge))
      else bite((L + R) / 2 + t * (R - (L + R) / 2), ridge + t * (F[2] - ridge))
    }
    for (let i = 0; i < 26; i++) bite(L + rnd() * (R - L), F[2] + rnd() * (F[0] - F[2]))
    ctx.globalCompositeOperation = 'source-over'
    // комнаты: выцветшие обои разного рисунка, оборванные
    const rooms: [number, number, number, number, string, string][] = [
      [L + 14, F[1] + 10, (R - L) * 0.44, F[0] - F[1] - 34, 'rgba(176,164,136,0.34)', 'rgba(120,98,74,0.18)'],
      [L + (R - L) * 0.52, F[1] + 10, (R - L) * 0.44, F[0] - F[1] - 34, 'rgba(160,166,156,0.34)', 'rgba(84,98,92,0.18)'],
      [L + 14, F[2] + 10, (R - L) * 0.38, F[1] - F[2] - 24, 'rgba(184,160,148,0.34)', 'rgba(130,80,70,0.18)'],
      [L + (R - L) * 0.46, F[2] + 10, (R - L) * 0.5, F[1] - F[2] - 24, 'rgba(172,168,138,0.34)', 'rgba(104,100,70,0.18)'],
    ]
    for (const [x, y, rw, rh, base, ink] of rooms) {
      ctx.save()
      ctx.beginPath()
      ctx.moveTo(x, y)
      for (let i = 0; i <= 12; i++) ctx.lineTo(x + (rw * i) / 12, y + (rnd() - 0.5) * 10)
      for (let i = 0; i <= 10; i++) ctx.lineTo(x + rw + (rnd() - 0.5) * 12, y + (rh * i) / 10)
      for (let i = 12; i >= 0; i--) ctx.lineTo(x + (rw * i) / 12, y + rh - rnd() * 22)
      for (let i = 10; i >= 0; i--) ctx.lineTo(x + (rnd() - 0.5) * 12, y + (rh * i) / 10)
      ctx.closePath()
      ctx.clip()
      ctx.fillStyle = base
      ctx.fillRect(x - 12, y - 12, rw + 24, rh + 24)
      ctx.fillStyle = ink
      for (let sx = x; sx < x + rw; sx += 24) {
        ctx.fillRect(sx, y - 12, 3, rh + 24)
        for (let sy = y + 10; sy < y + rh; sy += 28) {
          ctx.beginPath()
          ctx.arc(sx + 13, sy + ((sx / 24) % 2) * 14, 2.6, 0, Math.PI * 2)
          ctx.fill()
        }
      }
      // светлое невыцветшее пятно, где стоял шкаф или висела картина
      ctx.fillStyle = 'rgba(214,204,182,0.35)'
      ctx.fillRect(x + rw * (0.2 + rnd() * 0.4), y + rh * 0.18, rw * 0.2, rh * 0.45)
      ctx.restore()
    }
    // гнёзда балок по линиям перекрытий — неровные тёмные дыры
    ctx.fillStyle = 'rgba(30,22,16,0.62)'
    for (const fy of [F[1], F[2]])
      for (let x = L + 24; x < R - 16; x += 52 + rnd() * 14) {
        if (rnd() < 0.2) continue
        ctx.fillRect(x, fy - 7 + rnd() * 3, 10 + rnd() * 5, 12 + rnd() * 4)
      }
    // печной боров: сажа полосой от пола до конька, внизу гуще
    const fx = L + (R - L) * 0.5
    for (let i = 0; i < 140; i++) {
      const y = ridge + 30 + rnd() * (F[0] - ridge - 40)
      const g = ctx.createRadialGradient(fx + (rnd() - 0.5) * 12, y, 0, fx, y, 16 + rnd() * 10)
      g.addColorStop(0, `rgba(34,28,24,${0.04 + ((y - ridge) / (F[0] - ridge)) * 0.06})`)
      g.addColorStop(1, 'rgba(34,28,24,0)')
      ctx.fillStyle = g
      ctx.fillRect(fx - 40, y - 40, 80, 80)
    }
    // марши лестницы — ступенчатый след
    ctx.strokeStyle = 'rgba(76,62,50,0.42)'
    ctx.lineWidth = 5
    ctx.beginPath()
    let sx = R - 26
    let sy = F[0] - 8
    ctx.moveTo(sx, sy)
    for (let i = 0; i < 9; i++) {
      sx -= 13
      ctx.lineTo(sx, sy)
      sy -= (F[0] - F[1]) / 9.5
      ctx.lineTo(sx, sy)
    }
    ctx.stroke()
    // выцветшая реклама на голом кирпиче справа вверху (старая орфография)
    ctx.fillStyle = 'rgba(226,216,196,0.34)'
    ctx.fillRect(w * 0.64, h * 0.06, w * 0.33, h * 0.17)
    fitText(ctx, 'ЧАЙ · САХАРЪ', w * 0.805, h * 0.1, 58, w * 0.3, { font: SERIF, color: 'rgba(232,224,206,0.62)', weight: 700, ls: 0.06 })
    fitText(ctx, 'КОФЕ · КОЛОНІАЛЬНЫЕ ТОВАРЫ', w * 0.805, h * 0.155, 30, w * 0.3, { font: SERIF, color: 'rgba(232,224,206,0.55)', weight: 600 })
    fitText(ctx, 'Т-ва Сидорова съ С-ми', w * 0.805, h * 0.2, 28, w * 0.27, { font: SERIF, color: 'rgba(232,224,206,0.5)', weight: 600, italic: true })
    // дождевые потёки и выщербины по всей накладке
    ctx.globalCompositeOperation = 'destination-out'
    for (let i = 0; i < 160; i++) {
      ctx.fillStyle = `rgba(0,0,0,${0.2 + rnd() * 0.5})`
      ctx.fillRect(rnd() * w, rnd() * h, 2 + rnd() * 6, 10 + rnd() * 50)
    }
    ctx.globalCompositeOperation = 'source-over'
  })
}


/** Задник: силуэт дальних крыш, колоколен и каланчи над стенами. */
function skylineTex(): THREE.CanvasTexture {
  return canvasTex('ps-skyline', 1024, 256, (ctx, w, h, rnd) => {
    ctx.clearRect(0, 0, w, h)
    ctx.fillStyle = 'rgba(96,98,96,0.85)'
    let x = 0
    while (x < w) {
      const bw = 24 + rnd() * 60
      const bh = 26 + rnd() * 46
      ctx.fillRect(x, h - bh, bw, bh)
      ctx.beginPath()
      ctx.moveTo(x - 4, h - bh)
      ctx.lineTo(x + bw / 2, h - bh - 10 - rnd() * 14)
      ctx.lineTo(x + bw + 4, h - bh)
      ctx.fill()
      x += bw + rnd() * 8
    }
    for (const cx of [w * 0.12, w * 0.46, w * 0.9]) {
      ctx.fillRect(cx - 9, h - 168, 18, 168)
      ctx.beginPath()
      ctx.ellipse(cx, h - 170, 14, 18, 0, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillRect(cx - 1.5, h - 212, 3, 26)
      ctx.fillRect(cx - 7, h - 204, 14, 2.5)
    }
    // каланча без бомб
    const kx = w * 0.7
    ctx.fillRect(kx - 14, h - 150, 28, 150)
    ctx.fillRect(kx - 22, h - 156, 44, 6)
    ctx.fillRect(kx - 1.5, h - 196, 3, 40)
  })
}

// ───────────── мелкие общие ─────────────

/** Куча (полусфера с неровной поверхностью): щебень, кирпич, песок. y — земля. */
function heap(k: Kit, x: number, z: number, rx: number, rz: number, hh: number, m: THREE.Material, parent?: THREE.Object3D, rough = 0.2): THREE.Mesh {
  const geo = new THREE.SphereGeometry(1, 22, 9, 0, Math.PI * 2, 0, Math.PI / 2)
  const pos = geo.attributes.position
  for (let i = 0; i < pos.count; i++) {
    const px = pos.getX(i)
    const py = pos.getY(i)
    const pz = pos.getZ(i)
    // одинаковая точка — одинаковый сдвиг (на швах сферы не бывает щелей)
    const n = 1 + (hash3(px * 3.1 + x, py * 2.7, pz * 3.3 + z) - 0.5) * rough
    pos.setXYZ(i, px * n, py * (py > 0.05 ? 1 + (hash3(px, py, pz) - 0.5) * rough * 1.6 : 1), pz * n)
  }
  geo.computeVertexNormals()
  const mesh = new THREE.Mesh(geo, m)
  mesh.scale.set(rx, hh, rz)
  mesh.position.set(x, -0.03, z)
  mesh.castShadow = true
  mesh.receiveShadow = true
  ;(parent ?? k.root).add(mesh)
  return mesh
}

/** Обломки кирпича вокруг точки: брусочки с известью на гранях. */
function brickBits(k: Kit, g: THREE.Object3D, x: number, z: number, r: number, n: number, top: (dx: number, dz: number) => number): void {
  const red = [k.mat('#7e5040', { rough: 0.95 }), k.mat('#74483a', { rough: 0.95 }), k.mat('#86584a', { rough: 0.95 })]
  const lime = k.mat('#cfc8b8', { rough: 1 })
  for (let i = 0; i < n; i++) {
    const a = k.rnd() * Math.PI * 2
    const rr = Math.sqrt(k.rnd()) * r
    const dx = Math.cos(a) * rr
    const dz = Math.sin(a) * rr * 0.75
    const len = 0.06 + k.rnd() * 0.14
    const m = k.rnd() < 0.12 ? lime : red[i % 3]
    k.box(len, 0.055, 0.1, m, x + dx, top(dx, dz) - 0.02, z + dz, { parent: g, rx: (k.rnd() - 0.5) * 50, ry: k.rnd() * 180, rz: (k.rnd() - 0.5) * 50 })
  }
}

// ───────────── земля, яма, переулок ─────────────

function ground(k: Kit): void {
  // земля одним листом с вырезом под яму
  const shape = new THREE.Shape([new THREE.Vector2(-40, -18), new THREE.Vector2(40, -18), new THREE.Vector2(40, 30), new THREE.Vector2(-40, 30)])
  const hole = new THREE.Path()
  hole.absellipse(PIT.x, -PIT.z, PIT.rx, PIT.rz, 0, Math.PI * 2, true, 0)
  shape.holes.push(hole)
  const geo = new THREE.ShapeGeometry(shape, 28)
  const land = new THREE.Mesh(geo, k.tex(rubbleTex(), [5, 5], { rough: 1 }))
  land.rotation.x = -Math.PI / 2
  land.receiveShadow = true
  k.root.add(land)
  // яма: обрывистые стенки, на дне — жидкая грязь и мутная вода, по краю — вынутая земля
  const pit = k.group(PIT.x, 0, PIT.z)
  const wg = new THREE.CylinderGeometry(1, 0.74, PIT.d, 30, 3, true)
  const wp = wg.attributes.position
  for (let i = 0; i < wp.count; i++) {
    const n = 1 + (hash3(wp.getX(i) * 4, wp.getY(i) * 3, wp.getZ(i) * 4) - 0.5) * 0.12
    wp.setXYZ(i, wp.getX(i) * n, wp.getY(i), wp.getZ(i) * n)
  }
  wg.computeVertexNormals()
  wg.translate(0, -PIT.d / 2, 0)
  const walls = new THREE.Mesh(wg, k.mat('#4a3e30', { rough: 1, side: THREE.BackSide }))
  walls.scale.set(PIT.rx, 1, PIT.rz)
  walls.receiveShadow = true
  pit.add(walls)
  const mud = new THREE.Mesh(new THREE.CircleGeometry(1, 24), k.mat('#2e2620', { rough: 0.6 }))
  mud.rotation.x = -Math.PI / 2
  mud.scale.set(PIT.rx * 0.76, PIT.rz * 0.76, 1)
  mud.position.y = -PIT.d + 0.01
  mud.receiveShadow = true
  pit.add(mud)
  const rim = new THREE.Mesh(new THREE.TorusGeometry(1, 0.26, 6, 30), k.mat('#6a5c4a', { rough: 1 }))
  rim.rotation.x = -Math.PI / 2
  rim.scale.set(PIT.rx + 0.16, PIT.rz + 0.16, 0.42)
  rim.position.y = -0.02
  rim.castShadow = true
  rim.receiveShadow = true
  pit.add(rim)
  const water = new THREE.Mesh(new THREE.CircleGeometry(1, 24), k.mat('#3a3a34', { rough: 0.15, metal: 0.3 }))
  water.rotation.x = -Math.PI / 2
  water.scale.set(PIT.rx * 0.52, PIT.rz * 0.48, 1)
  water.position.set(0.08, -PIT.d + 0.05, 0.02)
  pit.add(water)
  // лужи на пустыре и в переулке
  for (const [x, z, rx, rz] of [
    [-1.9, -1.4, 0.8, 0.45],
    [5.4, 2.9, 0.9, 0.4],
    [-4.9, 2.0, 0.7, 0.35],
    [-8.5, 7.6, 1.6, 0.6],
    [1.5, 8.2, 2.2, 0.7],
    [9.0, 6.6, 1.4, 0.5],
  ] as const)
    k.puddle(x, z, rx, rz, 0.024)
}

/** Немощёный переулок с колеями и деревянными мостками вдоль пустыря. */
function lane(k: Kit): void {
  const { z0, z1 } = LANE
  const geo = new THREE.PlaneGeometry(80, z1 - z0, 1, 1)
  const pos = geo.attributes.position
  const uv = geo.attributes.uv
  for (let i = 0; i < pos.count; i++) uv.setXY(i, (pos.getY(i) + (z1 - z0) / 2) / (z1 - z0), (pos.getX(i) + 40) / 5.5)
  const road = new THREE.Mesh(geo, k.texN(roadTex(), 1, 1, { rough: 0.95 }))
  road.rotation.x = -Math.PI / 2
  road.position.set(0, 0.012, (z0 + z1) / 2)
  road.receiveShadow = true
  k.root.add(road)
  // мостки: доски вдоль переулка на поперечных брёвнышках; у прохода на пустырь доски выломаны
  const g = k.group()
  const board = k.mat('#7a6650', { rough: 1 })
  const dark = k.mat('#4e3f30', { rough: 1 })
  for (let x = -26; x < 24; x += 2.0) {
    if (x > GAP_X - 2.2 && x < GAP_X + 0.4) continue
    k.box(0.12, 0.08, 0.8, dark, x, 0, 5.0, { parent: g })
    for (let j = 0; j < 3; j++) k.box(2.02, 0.035, 0.2, board, x + 1.0, 0.08, 4.76 + j * 0.24, { parent: g, ry: (k.rnd() - 0.5) * 1.2 })
  }
  k.bake(g)
}

// ───────────── забор, дома по сторонам ─────────────

/** Остатки забора вдоль переулка: левое прясло, столбы-обломки, упавшая секция; справа — покосившееся прясло. */
function fenceRuins(k: Kit): void {
  const g = k.group()
  const post = k.mat('#4d3d2c', { rough: 1 })
  const boards = [k.mat('#6f5c46', { rough: 1 }), k.mat('#5e4c3a', { rough: 1 }), k.mat('#7d6a52', { rough: 1 })]
  const span = (x0: number, x1: number, h: number, miss: number, parent: THREE.Object3D) => {
    for (let x = x0; x <= x1 + 0.01; x += 2.3) k.box(0.14, h + 0.2, 0.14, post, x, 0, 0, { parent })
    for (const y of [h * 0.25, h * 0.75]) k.box(x1 - x0, 0.08, 0.06, post, (x0 + x1) / 2, y, -0.09, { parent })
    for (let x = x0 + 0.1; x < x1; x += 0.19) {
      if (k.rnd() < miss) continue
      const hh = h * (k.rnd() < 0.14 ? 0.45 + k.rnd() * 0.3 : 0.94 + k.rnd() * 0.08)
      k.box(0.15, hh, 0.03, boards[Math.floor(k.rnd() * 3)], x, 0.04, 0.0, { parent, rz: (k.rnd() - 0.5) * 3 })
    }
  }
  const left = k.group(0, 0, FENCE_Z, { parent: g })
  span(-17, -4.6, 1.75, 0.08, left)
  // столбы-обломки посередине (забор разобран на дрова) и повисшая жердь
  for (const [x, h, rz] of [
    [-3.75, 1.35, 4],
    [-1.05, 1.7, -3],
    [1.45, 0.62, 8],
    [3.95, 1.5, -5],
  ] as const)
    k.box(0.15, h, 0.15, post, x, 0, FENCE_Z, { parent: g, rz })
  rod(k, [3.95, 1.25, FENCE_Z - 0.09], [5.9, 0.05, FENCE_Z - 0.3], 0.035, post, g, 6)
  // упавшая секция лежит плашмя на щебне
  const fallen = k.group(2.7, 0.06, FENCE_Z - 1.15, { parent: g, ry: 8 })
  for (const z of [-0.45, 0.45]) k.box(2.4, 0.06, 0.08, post, 0, 0, z, { parent: fallen })
  for (let x = -1.1; x < 1.15; x += 0.2) if (k.rnd() > 0.15) k.box(0.15, 0.025, 1.6 * (0.8 + k.rnd() * 0.25), boards[Math.floor(k.rnd() * 3)], x, 0.06, 0, { parent: fallen, ry: (k.rnd() - 0.5) * 6 })
  // правое прясло — покосилось в сторону пустыря
  const right = k.group(0, 0, FENCE_Z, { parent: g, rx: -7 })
  span(6.2, 9.6, 1.7, 0.18, right)
  k.bake(g)
}

/** Сарай за бревенчатым домом слева: тёс, дверь на пустырь, приставная лестница. */
function shed(k: Kit): void {
  const x0 = -15.4
  const x1 = -10.6
  const z0 = -8.6
  const z1 = -3.4
  const H = 2.6
  const g = k.group()
  const wallM = k.texN(planks('#6d5a42', { dir: 'v', n: 12, worn: 0.95, key: 'ps-shed' }), 2, 1, { rough: 1 })
  k.box(0.12, H, z1 - z0, wallM, x1, 0, (z0 + z1) / 2, { parent: g })
  k.box(x1 - x0, H, 0.12, wallM, (x0 + x1) / 2, 0, z1, { parent: g })
  k.box(x1 - x0, H, 0.12, wallM, (x0 + x1) / 2, 0, z0, { parent: g })
  // дверь на пустырь: доски потемнее, накладная петля
  const door = k.mat('#4e3f2e', { rough: 1 })
  k.box(0.05, 1.9, 0.95, door, x1 + 0.08, 0.05, -5.4, { parent: g })
  k.box(0.02, 0.06, 0.7, k.mat('#2a2622', { rough: 0.6, metal: 0.4 }), x1 + 0.115, 1.5, -5.5, { parent: g })
  // крыша на два ската, конёк вдоль Z
  const tin = k.texN(roofTin('#4f4740'), 3, 2, { rough: 0.75, metal: 0.2 })
  for (const s of [-1, 1]) k.box((x1 - x0) / 2 + 0.6, 0.08, z1 - z0 + 0.6, tin, (x0 + x1) / 2 + (s * (x1 - x0)) / 4 + s * 0.08, H + 0.55, (z0 + z1) / 2, { parent: g, rz: -s * 24 })
  k.extrude(
    [
      [z0, 0],
      [z1, 0],
      [(z0 + z1) / 2, 0.01],
    ],
    0.01,
    wallM,
    0,
    0,
    0,
    { parent: g },
  )
  // фронтон к пустырю
  k.extrude(
    [
      [-((z1 - z0) / 2), 0],
      [(z1 - z0) / 2, 0],
      [0, 1.05],
    ],
    0.1,
    wallM,
    x1 + 0.06,
    H,
    (z0 + z1) / 2,
    { parent: g, ry: 90 },
  )
  // приставная лестница
  const lad = k.group(x1 + 0.45, 0, -7.4, { parent: g, rz: 14 })
  const wood = k.mat('#8a7458', { rough: 1 })
  for (const s of [-1, 1]) k.box(0.06, 3.0, 0.06, wood, 0, 0, s * 0.22, { parent: lad })
  for (let y = 0.3; y < 2.9; y += 0.32) k.box(0.04, 0.04, 0.44, wood, 0, y, 0, { parent: lad })
  k.bake(g)
}

/**
 * Брандмауэр: глухая кирпичная стена трёхэтажного дома с фронтоном, за ней — скаты железной крыши и трубы.
 * Поверх кирпича — накладка со следами снесённого соседа и старой рекламой (в 6 мм от кладки).
 */
function firewall(k: Kit): void {
  const { z, x0, x1, h, gable } = WALL
  const w = x1 - x0
  const xc = (x0 + x1) / 2
  const g = k.group()
  const brick = k.tex(brickTex('ps-brick', '#8a4630'), [1.0, 1.2], { rough: 0.95 })
  k.extrude(
    [
      [x0, 0],
      [x1, 0],
      [x1, h],
      [xc, h + gable],
      [x0, h],
    ],
    0.6,
    brick,
    0,
    0,
    z,
    { parent: g },
  )
  // цоколь и пояс по верху
  k.box(w + 0.1, 0.7, 0.1, k.mat('#6e6458', { rough: 1 }), xc, 0, z + 0.04, { parent: g })
  // скаты крыши за фронтоном (конёк — вглубь), трубы
  const tin = k.texN(roofTin('#4b4d48'), 6, 3, { rough: 0.7, metal: 0.25 })
  const half = w / 2 + 0.3
  const len = Math.hypot(half, gable)
  const ang = Math.atan2(gable, half) / D2R
  for (const s of [-1, 1]) {
    const r = k.box(len, 0.12, 14, tin, 0, 0, 0, { parent: g })
    r.geometry.translate(-s * (len / 2), 0, 0)
    r.position.set(xc, h + gable + 0.06, z - 7.4)
    r.rotation.z = s * ang * D2R
  }
  for (const [cx, cz] of [
    [xc - 4.5, z - 3],
    [xc + 3.2, z - 8],
  ] as const)
    k.box(0.8, 3.4, 0.8, k.mat('#7a4a36', { rough: 1 }), cx, h - 0.4, cz, { parent: g })
  // за стеной справа — двор: деревянный флигель с крышей
  k.box(6, 3.2, 5, k.mat('#8a7a62', { rough: 1 }), 14.5, 0, -6.5, { parent: g })
  for (const s of [-1, 1]) k.box(3.6, 0.1, 5.6, k.texN(roofTin('#55473c'), 2, 2, { rough: 0.8 }), 14.5 + s * 1.5, 3.85, -6.5, { parent: g, rz: -s * 28 })
  k.bake(g)
  // следы снесённого дома и старая реклама
  const ghost = k.mat('#ffffff', { map: ghostTex(), transparent: true, rough: 1 })
  ghost.depthWrite = false
  k.plane(w - 0.6, h + gable - 0.9, ghost, xc, (h + gable) / 2 + 0.2, z + 0.006, { receive: true })
}

/** Высокий забор чужого двора справа (вдоль Z), калитка; за ним — дерево. */
function yardFence(k: Kit): void {
  const g = k.group(YARD_X, 0, 0)
  const post = k.mat('#4d3d2c', { rough: 1 })
  const boards = [k.mat('#665442', { rough: 1 }), k.mat('#5a4a3a', { rough: 1 }), k.mat('#715e48', { rough: 1 })]
  for (let z = WALL.z + 0.2; z < FENCE_Z + 0.1; z += 2.5) k.box(0.16, 2.5, 0.16, post, 0.1, 0, z, { parent: g })
  for (const y of [0.5, 1.8]) k.box(0.06, 0.08, FENCE_Z - WALL.z, post, 0.14, y, (FENCE_Z + WALL.z) / 2, { parent: g })
  for (let z = WALL.z + 0.3; z < FENCE_Z; z += 0.18) {
    if (z > -3.1 && z < -2.0) continue
    k.box(0.03, 2.3 + k.rnd() * 0.1, 0.16, boards[Math.floor(k.rnd() * 3)], 0, 0.03, z, { parent: g, rx: (k.rnd() - 0.5) * 2 })
  }
  // калитка
  k.box(0.05, 2.0, 1.05, k.mat('#4a3c2e', { rough: 1 }), 0.0, 0.08, -2.55, { parent: g })
  k.box(0.08, 0.1, 1.3, post, 0.04, 2.15, -2.55, { parent: g })
  k.bake(g)
  tree(k, 13.2, -1.5, 9.5, '#33291f', 211)
  tree(k, 16.5, 2.5, 8, '#3a2f28', 213)
}

// ───────────── строительные материалы ─────────────

function materials(k: Kit): void {
  const g = k.group()
  // кучи щебня
  const stone = k.texN(heapTex('stone'), 4, 2, { rough: 1 })
  heap(k, -5.9, -2.9, 2.4, 1.7, 1.0, stone, g, 0.24)
  heap(k, 6.9, 1.4, 1.5, 1.1, 0.55, stone, g, 0.24)
  // битый кирпич: у стены (остатки снесённого дома) и у их ног
  const brick = k.texN(heapTex('brick'), 3, 2, { rough: 1 })
  heap(k, -3.0, -6.3, 1.9, 1.25, 0.72, brick, g, 0.3)
  heap(k, BRICKS.x, BRICKS.z, 0.85, 0.55, 0.17, brick, g, 0.35)
  brickBits(k, g, BRICKS.x, BRICKS.z, 1.0, 38, (dx, dz) => 0.17 * Math.max(0, 1 - Math.hypot(dx / 0.85, dz / 0.55)) + 0.02)
  brickBits(k, g, -3.0, -6.3, 2.2, 46, (dx, dz) => 0.72 * Math.max(0, 1 - Math.hypot(dx / 1.9, dz / 1.25)) + 0.02)
  // песок
  heap(k, 7.4, -3.7, 1.25, 1.0, 0.7, k.texN(heapTex('sand'), 2, 1, { rough: 1 }), g, 0.12)
  // штабеля нового кирпича на поддонах
  const stack = k.texN(brickTex('ps-stack', '#9a4e36'), 1.1, 0.75 / 1.2, { rough: 0.95 })
  const pallet = k.mat('#6a5a46', { rough: 1 })
  for (const [x, z, hh, ry] of [
    [-7.9, 1.2, 0.75, 4],
    [-7.9, 2.2, 0.75, -3],
    [-6.6, 1.5, 0.45, 10],
  ] as const) {
    k.box(1.2, 0.12, 0.62, pallet, x, 0, z, { parent: g, ry })
    k.box(1.1, hh, 0.52, stack, x, 0.12, z, { parent: g, ry })
  }
  // доски на трёх лагах
  const plank = [k.mat('#9a8466', { rough: 1 }), k.mat('#8a7458', { rough: 1 })]
  for (const x of [3.2, 4.8, 6.4]) k.box(0.14, 0.12, 1.1, k.mat('#5a4a38', { rough: 1 }), x, 0, -6.4, { parent: g })
  for (let i = 0; i < 9; i++) k.box(4.0, 0.035, 0.22, plank[i % 2], 4.8 + (k.rnd() - 0.5) * 0.3, 0.12 + Math.floor(i / 4) * 0.036, -6.75 + (i % 4) * 0.23 + (k.rnd() - 0.5) * 0.04, { parent: g, ry: (k.rnd() - 0.5) * 2 })
  // брёвна пирамидой
  const bark = k.mat('#5a4834', { rough: 1 })
  const cut = k.mat('#c8ad84', { rough: 1 })
  for (const [row, n] of [
    [0, 3],
    [1, 2],
    [2, 1],
  ] as const)
    for (let i = 0; i < n; i++) {
      const lz = -7.3 + (i - (n - 1) / 2) * 0.27
      const ly = 0.13 + row * 0.23
      // повёрнутый цилиндр лежит от x − 3,4 до x: бревно — от −3,0 до 0,4; спилы — в 4 мм от торцов
      k.cyl(0.13, 0.13, 3.4, bark, 0.4, ly, lz, { parent: g, rz: 90, seg: 10 })
      k.cyl(0.118, 0.118, 0.006, cut, -3.004, ly, lz, { parent: g, rz: 90, seg: 10, cast: false })
      k.cyl(0.118, 0.118, 0.006, cut, 0.41, ly, lz, { parent: g, rz: 90, seg: 10, cast: false })
    }
  // творило с известью и воткнутой лопатой
  const tw = k.group(-6.6, 0, 3.55, { parent: g, ry: -8 })
  const box = k.mat('#6a5640', { rough: 1 })
  for (const s of [-1, 1]) {
    k.box(1.7, 0.32, 0.05, box, 0, 0, s * 0.45, { parent: tw })
    k.box(0.05, 0.32, 0.9, box, s * 0.83, 0, 0, { parent: tw })
  }
  k.box(1.6, 0.012, 0.86, k.mat('#ffffff', { map: limeTex(), rough: 1 }), 0, 0.24, 0, { parent: tw, cast: false })
  rod(k, [0.35, 0.22, 0.05], [0.62, 1.25, -0.08], 0.018, k.mat('#8a7458', { rough: 0.9 }), tw, 6)
  k.box(0.2, 0.26, 0.012, k.mat('#5a5652', { rough: 0.5, metal: 0.5 }), 0.32, 0.08, 0.06, { parent: tw, rz: -15 })
  // козлы с бревном и двуручной пилой
  const sh = k.group(-3.6, 0, -3.9, { parent: g, ry: 12 })
  const sw = k.mat('#6e5a44', { rough: 1 })
  for (const x of [-0.8, 0.8])
    for (const s of [-1, 1]) k.box(0.07, 1.15, 0.07, sw, x, 0, s * 0.18, { parent: sh, rx: s * 22 })
  k.cyl(0.14, 0.14, 2.6, bark, 0, 0.98, 0, { parent: sh, rz: 90, seg: 10 })
  const saw = k.group(0.2, 1.1, 0.02, { parent: sh, rz: -6 })
  k.box(1.3, 0.12, 0.004, k.mat('#6a6864', { rough: 0.4, metal: 0.6 }), 0, 0, 0, { parent: saw })
  for (const s of [-1, 1]) k.cyl(0.02, 0.02, 0.22, k.mat('#5a4834', { rough: 0.9 }), s * 0.7, -0.05, 0, { parent: saw })
  // опрокинутая тачка
  const wb = k.group(2.0, 0.0, -4.9, { parent: g, ry: 30, rz: 72 })
  const iron = k.mat('#4a4642', { rough: 0.55, metal: 0.45 })
  k.box(0.75, 0.04, 0.55, iron, 0, 0.0, 0, { parent: wb })
  for (const s of [-1, 1]) k.box(0.75, 0.26, 0.04, iron, 0, 0.0, s * 0.27, { parent: wb })
  k.box(0.04, 0.26, 0.55, iron, -0.37, 0.0, 0, { parent: wb })
  for (const s of [-1, 1]) rod(k, [-0.3, 0.02, s * 0.22], [-1.15, 0.12, s * 0.28], 0.02, k.mat('#6a5640', { rough: 0.9 }), wb, 6)
  const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.035, 6, 16), iron)
  wheel.position.set(0.5, -0.05, 0)
  wb.add(wheel)
  // бочка
  k.lathe(
    [
      [0.001, 0],
      [0.27, 0],
      [0.31, 0.2],
      [0.33, 0.45],
      [0.31, 0.7],
      [0.27, 0.9],
      [0.001, 0.9],
    ],
    k.mat('#5e4a36', { rough: 0.95 }),
    8.3,
    0,
    3.5,
    { parent: g },
  )
  for (const y of [0.12, 0.78]) {
    const hoop = new THREE.Mesh(new THREE.TorusGeometry(0.295, 0.012, 5, 22), iron)
    hoop.rotation.x = Math.PI / 2
    hoop.position.set(8.3, y, 3.5)
    g.add(hoop)
  }
  k.bake(g)
  // бурьян и прошлогодние лопухи по краям, у куч и у забора; грязный снег в тени забора
  weeds(k, -11, -4.5, 4.2, 26, '#5a5034', 0.55)
  weeds(k, 4.5, 9.4, 4.0, 18, '#5a5034', 0.5)
  weeds(k, -10.5, 8.5, -8.6, 30, '#4e4630', 0.6)
  weeds(k, 8.6, 9.6, -1, 10, '#5a5034', 0.7)
  const bur = k.group()
  const stalk = k.mat('#5a4a34', { rough: 1 })
  const leaf = k.mat('#6a5a3e', { rough: 1, side: THREE.DoubleSide })
  for (const [x, z] of [
    [-9.6, 3.6],
    [-4.4, -4.9],
    [8.9, -0.6],
    [8.6, 2.2],
    [-10.2, -1.2],
    [5.8, -7.8],
  ] as const) {
    for (let i = 0; i < 4; i++) {
      const hh = 0.6 + k.rnd() * 0.5
      k.cyl(0.008, 0.012, hh, stalk, x + (k.rnd() - 0.5) * 0.4, 0, z + (k.rnd() - 0.5) * 0.4, { parent: bur, rz: (k.rnd() - 0.5) * 20, rx: (k.rnd() - 0.5) * 20, seg: 5 })
      k.ball(0.035, stalk, x + (k.rnd() - 0.5) * 0.4, hh, z + (k.rnd() - 0.5) * 0.4, { parent: bur, seg: 6 })
    }
    for (let i = 0; i < 3; i++) k.ball(0.22, leaf, x + (k.rnd() - 0.5) * 0.6, 0.06, z + (k.rnd() - 0.5) * 0.6, { parent: bur, scale: [1, 0.25, 0.7], seg: 7 })
  }
  k.bake(bur)
  const snow = k.group()
  const sm = k.mat('#d6d5cc', { rough: 0.95 })
  for (const [x, z, sx, sz] of [
    [9.25, -7.4, 0.45, 1.8],
    [9.3, -3.6, 0.4, 1.3],
    [9.2, 0.4, 0.35, 1.1],
    [-10.3, -6.2, 0.4, 1.6],
    [7.6, -8.7, 1.4, 0.35],
  ] as const)
    k.ball(1, sm, x, 0, z, { parent: snow, scale: [sx, 0.16, sz], seg: 10, cast: false })
  k.bake(snow)
}

// ───────────── стул: целый, сломанный, обглоданный ─────────────

interface ChairRig {
  /** Весь стул (двигается целиком, пока цел). */
  chair: THREE.Group
  /** Передние ножки с копытцами — отламываются. */
  legs: THREE.Group[]
  back: THREE.Group
  cushion: THREE.Mesh
  ripped: THREE.Group
  /** Пружины, лоскуты ситца, рогожа с пуговками — разлетаются, когда стул обглодан. */
  springs: THREE.Group[]
  scraps: THREE.Group
  /** Клочья шерсти, носимые ветром. */
  wool: THREE.Sprite[]
}

/** Пружина спиралью (как в сиденье гамбсовского стула): лежит на боку. */
function spring(k: Kit, parent: THREE.Object3D, m: THREE.Material): THREE.Group {
  const g = k.group(0, 0, 0, { parent })
  const pts: V3[] = []
  const turns = 4.5
  for (let j = 0; j <= turns * 10; j++) {
    const t = j / (turns * 10)
    const a = t * turns * Math.PI * 2
    const r = 0.045 - Math.sin(t * Math.PI) * 0.01
    pts.push([Math.cos(a) * r, t * 0.17 - 0.085, Math.sin(a) * r])
  }
  taper(k, pts, 0.0045, m, { parent: g, seg: Math.round(turns * 18), sides: 5 })
  return g
}

function chairRig(k: Kit): ChairRig {
  const M = chairMats(k)
  const c = gambsChair(k, SPOT.x, SPOT.z, 0, { ripped: true })
  c.ripped!.visible = false
  // передние ножки-кабриоли с копытцами: узнаём по месту (спереди, ниже сиденья) — и вешаем на свои шарниры,
  // чтобы отломить «сразу обе передние ножки»
  const legs: THREE.Group[] = []
  const found: { m: THREE.Mesh; side: number }[] = []
  for (const ch of [...c.group.children]) {
    if (!(ch instanceof THREE.Mesh)) continue
    ch.geometry.computeBoundingBox()
    ch.updateMatrix()
    const b = ch.geometry.boundingBox!.clone().applyMatrix4(ch.matrix)
    const cz = (b.min.z + b.max.z) / 2
    const cy = (b.min.y + b.max.y) / 2
    if (cz > 0.16 && cy < 0.3 && (b.max.y - b.min.y > 0.25 || b.max.y < 0.06)) found.push({ m: ch, side: Math.sign((b.min.x + b.max.x) / 2) })
  }
  for (const s of [-1, 1]) {
    const pivot = k.group(s * 0.22, 0.43, 0.21, { parent: c.group })
    for (const f of found) if (f.side === s) pivot.attach(f.m)
    legs.push(pivot)
  }
  // обломки, которые появятся, когда стул обглодан: пружины, лоскуты ситца, рогожа с медными пуговками
  const G = k.mat('#8a8680', { rough: 0.35, metal: 0.75 })
  const springs: THREE.Group[] = []
  for (let i = 0; i < 7; i++) {
    const s = spring(k, k.root, G)
    s.visible = false
    springs.push(s)
  }
  const scraps = k.group()
  scraps.visible = false
  const rag = new THREE.ShapeGeometry(new THREE.Shape([new THREE.Vector2(-0.12, -0.05), new THREE.Vector2(0.1, -0.08), new THREE.Vector2(0.14, 0.06), new THREE.Vector2(-0.02, 0.1), new THREE.Vector2(-0.14, 0.04)]))
  const clothDS = (M.cloth as THREE.MeshStandardMaterial).clone()
  clothDS.side = THREE.DoubleSide
  for (const [x, z, ry, sc] of [
    [0.9, 0.3, 20, 1.3],
    [-1.2, 1.9, -40, 1.0],
    [1.8, 2.4, 70, 1.6],
    [-0.4, -0.9, 10, 1.1],
    [2.6, -0.6, -60, 0.9],
  ] as const) {
    const m = new THREE.Mesh(rag, clothDS)
    m.rotation.set(-Math.PI / 2 + 0.06, 0, ry * D2R)
    m.scale.setScalar(sc)
    m.position.set(SPOT.x + x, 0.03, SPOT.z + z)
    m.receiveShadow = true
    scraps.add(m)
  }
  // рогожа с медными пуговичками
  const burlap = k.mat('#b9a27a', { rough: 1, side: THREE.DoubleSide })
  const bm = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.3, 4, 3), burlap)
  bm.rotation.set(-Math.PI / 2, 0, 0.5)
  bm.position.set(SPOT.x - 0.75, 0.035, SPOT.z + 0.55)
  scraps.add(bm)
  for (let i = 0; i < 6; i++) k.ball(0.009, M.brass, SPOT.x - 0.9 + i * 0.06, 0.045, SPOT.z + 0.5 + (i % 2) * 0.05, { parent: scraps, seg: 6 })
  // шерсть: клочья, которые ветер носит по пустырю
  const wm = new THREE.SpriteMaterial({ map: woolTex(), transparent: true, depthWrite: false, fog: true })
  const wool: THREE.Sprite[] = []
  for (let i = 0; i < 26; i++) {
    const s = new THREE.Sprite(wm)
    s.scale.setScalar(0.24 + (i % 4) * 0.07)
    s.visible = false
    s.userData = { ph: i * 0.618, sp: 0.35 + (i % 5) * 0.12, lane: (i % 7) / 7 }
    k.root.add(s)
    wool.push(s)
  }
  return { chair: c.group, legs, back: c.back, cushion: c.cushion, ripped: c.ripped!, springs, scraps, wool }
}

// ───────────── куклы и драка ─────────────

const STAND: Pose = { legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], sit: false, lean: 0, twist: 0, bow: 0, head: [0, 0, 0] }
const HOLD: [number, number, number, number] = [62, -14, 34, -10]
const HOLD2: [number, number, number, number] = [58, -18, 42, -14]
/** На коленях: куколка-кегля оседает, основание уходит в землю. */
const KNEEL: [number, number, number, number] = [112, 16, 150, 0]
const DUEL = ['in', 'tug', 'kick', 'dance', 'know', 'drop', 'face', 'leave', 'grab', 'circle', 'kick1', 'kick2', 'hiss', 'spit', 'push', 'ground', 'crack', 'tear', 'done', 'after', 'exit']

/** Повернуть угол a к b на долю t (градусы, кратчайшим путём). */
const lerpDeg = (a: number, b: number, t: number) => {
  let d = b - a
  while (d > 180) d -= 360
  while (d < -180) d += 360
  return a + d * t
}

function people(k: Kit, views: Record<string, View3D>, C: ChairRig): void {
  const ipp = doll(k, IPPOLIT_BALD_COAT, SPOT.x - 0.65, SPOT.z, { ...STAND, turn: 90 })
  const fyo = doll(k, FYODOR_COAT, SPOT.x + 0.65, SPOT.z, { ...STAND, turn: -90 })
  for (const d of [ipp, fyo]) d.root.visible = false
  C.chair.visible = false
  k.talker('ipp', ipp)
  k.talker('fyodor', fyo)
  k.talker('neznak', fyo)
  // говорящий — вполоборота к камере, второй — краем кадра, через плечо
  const tv = { w: 2.1, h: 1.45, yawK: 0.7, yawMax: 52, down: 0.25, lead: 0.6 }
  const follow = [
    follower(k, views.ipp, () => (ipp.root.visible ? ipp : null), tv),
    follower(k, views.fyodor, () => (fyo.root.visible ? fyo : null), tv),
    follower(k, views.neznak, () => (fyo.root.visible ? fyo : null), tv),
  ]

  // подковы на сапогах «незнакомца»: железные полукружья на каблуках
  const shoe = k.mat('#8a8a86', { rough: 0.3, metal: 0.85 })
  for (const s of [-1, 1]) {
    const hs = new THREE.Mesh(new THREE.TorusGeometry(0.036, 0.008, 5, 12, Math.PI), shoe)
    hs.rotation.set(-Math.PI / 2, 0, 0)
    hs.position.set(s * 0.052, 0.012, -0.074)
    fyo.root.add(hs)
  }
  // «весь покрытый клочками шерсти»
  const fluffMat = new THREE.SpriteMaterial({ map: woolTex(), transparent: true, depthWrite: false })
  const stick = (parent: THREE.Object3D, x: number, y: number, z: number, s: number) => {
    const sp = new THREE.Sprite(fluffMat)
    sp.position.set(x, y, z)
    sp.scale.setScalar(s * 1.6)
    parent.add(sp)
    return sp
  }
  const fl: THREE.Sprite[] = []
  for (const [x, y, z, s] of [
    [0.08, 0.32, 0.15, 0.07],
    [-0.1, 0.2, 0.15, 0.06],
    [0.0, 0.05, 0.16, 0.08],
    [0.13, -0.05, 0.1, 0.06],
    [-0.14, 0.38, 0.06, 0.05],
    [0.05, 0.42, -0.12, 0.06],
  ] as const)
    fl.push(stick(fyo.torso, x, y, z, s))
  fl.push(stick(fyo.head, 0.06, 0.16, 0.05, 0.06), stick(fyo.head, -0.07, 0.1, 0.08, 0.05))
  fl.push(stick(fyo.armL.b, 0.02, -0.1, 0.05, 0.05), stick(fyo.armR.b, -0.02, -0.06, 0.05, 0.06), stick(fyo.armR.a, 0.0, -0.12, 0.06, 0.05))
  fl.push(stick(fyo.pelvis, 0.06, -0.3, 0.13, 0.06), stick(fyo.pelvis, -0.08, -0.55, 0.12, 0.05))
  fl.push(stick(ipp.armL.b, 0.02, -0.1, 0.05, 0.04), stick(ipp.torso, -0.08, 0.1, 0.15, 0.045))
  const setFluff = (on: boolean) => {
    for (const s of fl) s.visible = on
  }
  setFluff(false)

  // ── дуэль: две куклы и стул между ними — от общей середины (cx, cz), направления φ (от Ипполита Матвеевича
  //    к батюшке) и полуразноса r ──
  let st = ''
  let t0 = 0
  let now = 0
  let restKey = ''
  let restY = 0
  // путь с переулка на пустырь: середина пары; идут рядом, вцепившись в стул
  const inPath = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-8.6, 0, 7.5),
    new THREE.Vector3(-5.2, 0, 7.4),
    new THREE.Vector3(GAP_X - 0.4, 0, 6.4),
    new THREE.Vector3(GAP_X + 0.2, 0, 4.4),
    new THREE.Vector3(SPOT.x - 0.9, 0, SPOT.z + 1.6),
    new THREE.Vector3(SPOT.x, 0, SPOT.z),
  ])
  const IN_SPEED = 1.35
  const inDur = inPath.getLength() / IN_SPEED
  const P = new THREE.Vector3()
  const T = new THREE.Vector3()
  const ch = C.chair
  // где лежат обломки: передние ножки — сперва у стула, потом в яме
  const legRest: [V3, V3][] = [
    [
      [SPOT.x - 0.5, 0.035, SPOT.z + 0.95],
      [80, 30, 70],
    ],
    [
      [SPOT.x + 0.55, 0.035, SPOT.z + 1.0],
      [-80, -50, 100],
    ],
  ]
  const legPit: [V3, V3][] = [
    [
      [PIT.x - 0.35, -PIT.d + 0.12, PIT.z + 0.12],
      [90, 10, 60],
    ],
    [
      [PIT.x + 0.25, -PIT.d + 0.1, PIT.z - 0.05],
      [-90, 70, 95],
    ],
  ]
  const backHome = { p: C.back.position.clone(), r: C.back.rotation.clone(), parent: C.back.parent! }
  const BACK_AT: V3 = [SPOT.x + 2.6, 0.05, SPOT.z - 1.4]
  const springRest: V3[] = []
  for (let i = 0; i < C.springs.length; i++) {
    const a = (i / C.springs.length) * Math.PI * 2 + 0.4
    const r = 1.0 + (i % 3) * 0.7
    springRest.push([SPOT.x + Math.cos(a) * r, 0.035, SPOT.z + 0.4 + Math.sin(a) * r * 0.7])
  }

  const placeLegsOn = (spots: [V3, V3][]) => {
    C.legs.forEach((lg, i) => {
      k.root.attach(lg)
      lg.position.set(...spots[i][0])
      lg.rotation.set(spots[i][1][0] * D2R, spots[i][1][1] * D2R, spots[i][1][2] * D2R)
    })
  }
  const legsHome = () => {
    C.legs.forEach((lg, i) => {
      ch.add(lg)
      lg.position.set((i ? 1 : -1) * 0.22, 0.43, 0.21)
      lg.rotation.set(0, 0, 0)
    })
  }
  const backOn = (home: boolean) => {
    if (home) {
      backHome.parent.add(C.back)
      C.back.position.copy(backHome.p)
      C.back.rotation.copy(backHome.r)
    } else {
      k.root.attach(C.back)
      C.back.position.set(...BACK_AT)
      C.back.rotation.set(-86 * D2R, 0, 32 * D2R)
    }
  }
  // стул, который лежит: повёрнут как велено и опущен так, чтобы касаться земли (высота ground)
  const box = new THREE.Box3()
  const rest = (key: string, x: number, groundY: number, z: number, r: V3) => {
    ch.rotation.set(r[0] * D2R, r[1] * D2R, r[2] * D2R)
    if (key !== restKey) {
      restKey = key
      ch.position.set(x, 0, z)
      ch.updateMatrixWorld(true)
      box.setFromObject(ch)
      restY = groundY - box.min.y + 0.004
    }
    ch.position.set(x, restY, z)
  }

  const enter = (s: string) => {
    // до первого кадра часов сцены ещё нет — отсчёт начнётся с первого кадра
    t0 = now > 0 ? now : -1
    restKey = ''
    for (const d of [ipp, fyo]) {
      d.root.rotation.x = 0
      d.root.position.y = 0
      d.v.lean = 0
    }
    // стул: целый — до «треска»; потом без ножек; потом без спинки и вспоротый; потом — обломки
    const broken = ['crack', 'tear', 'done', 'after', 'exit'].includes(s)
    const torn = ['tear', 'done', 'after', 'exit'].includes(s)
    const gnawed = ['done', 'after', 'exit'].includes(s)
    if (broken) placeLegsOn(gnawed ? legPit : legRest)
    else legsHome()
    backOn(!torn)
    C.cushion.visible = !torn
    C.ripped.visible = torn
    C.scraps.visible = gnawed
    C.springs.forEach((sp, i) => {
      sp.visible = torn
      if (torn) {
        sp.position.set(...(gnawed ? springRest[i] : ([SPOT.x + (i % 3) * 0.14 - 0.14, 0.05, SPOT.z + 0.75 + Math.floor(i / 3) * 0.1] as V3)))
        sp.rotation.set(Math.PI / 2, i * 0.9, 0)
      }
    })
    setFluff(gnawed)
    for (const w of C.wool) w.visible = torn
    const sIpp: Pose = { ...STAND, armL: HOLD, armR: HOLD2, head: [0, 0, 0] }
    const sFyo: Pose = { ...STAND, armL: HOLD2, armR: HOLD, head: [0, 0, 0] }
    switch (s) {
      case 'in':
        ipp.set({ ...STAND, armL: [44, 26, 40, 0], armR: [10, 4, 20, 0], head: [-14, 0, 0] })
        fyo.set({ ...STAND, armR: [44, 26, 40, 0], armL: [10, 4, 20, 0], head: [14, 0, 0] })
        break
      case 'know':
        // «в удивлении снимая руки со стула»: руки разведены
        void ipp.pose({ ...STAND, armL: [70, 40, 20, 0], armR: [70, 40, 20, 0], head: [0, -6, 0] }, 0.5)
        void fyo.pose(sFyo, 0.4)
        break
      case 'drop':
      case 'face':
      case 'after':
        void ipp.pose({ ...STAND, armL: ARMS.down, armR: s === 'after' ? [40, 10, 70, -20] : ARMS.down, head: [0, -4, 0] }, 0.6)
        void fyo.pose({ ...STAND, armL: ARMS.down, armR: ARMS.down, head: [0, s === 'drop' ? 14 : -2, 0] }, 0.6)
        break
      case 'leave':
        // стул под мышкой (левой), отвернулся к проходу
        void ipp.pose({ ...STAND, armL: [22, 34, 70, 30], armR: [10, 6, 20, 0], head: [0, -10, 0] }, 0.6)
        void fyo.pose({ ...STAND, armL: [40, -6, 30, 0], armR: [56, -10, 20, 0] }, 0.6)
        break
      case 'kick2':
        // «пнул предводителя в пах так, что тот согнулся»
        void ipp.pose({ ...sIpp, bow: 48, head: [0, 20, 0] }, 0.25)
        void fyo.pose(sFyo, 0.3)
        break
      case 'ground':
      case 'crack':
        ipp.set({ ...STAND, armL: [150, 20, 30, 0], armR: [120, -10, 40, 0] })
        fyo.set({ ...STAND, armL: [150, 30, 40, 0], armR: [160, -20, 30, 0] })
        break
      case 'tear':
        ipp.set({ ...STAND, squat: true, legL: KNEEL, legR: KNEEL, bow: 20, armL: [80, -16, 30, 0], armR: [76, -20, 34, 0], head: [0, 20, 0] })
        fyo.set({ ...STAND, squat: true, legL: KNEEL, legR: KNEEL, bow: 20, armL: [76, -20, 34, 0], armR: [80, -16, 30, 0], head: [0, 20, 0] })
        break
      case 'done':
        void ipp.pose({ ...STAND, bow: 12, armL: ARMS.down, armR: [30, 10, 60, -10], head: [0, 6, 0] }, 0.8)
        void fyo.pose({ ...STAND, bow: 14, armL: ARMS.down, armR: ARMS.down, head: [0, 8, 0] }, 0.8)
        break
      case 'exit':
        // «с негодующим «пфуй» покинул пустырь»: к проходу — и в переулок
        ipp.place(SPOT.x - 1.0, SPOT.z + 0.1).set({ ...STAND, armL: [34, -20, 40, -10], armR: [40, -10, 90, -20], head: [0, -6, 0] })
        void fyo.pose({ ...STAND, bow: 8, armL: ARMS.down, armR: ARMS.down, head: [-30, 4, 0] }, 0.8)
        void ipp.walkTo(GAP_X + 0.3, 3.7, 1.0).then(() => {
          if (st === 'exit')
            void ipp.walkTo(GAP_X - 0.6, 6.8, 1.0).then(() => {
              if (st === 'exit') void ipp.walkTo(-12, 7.6, 1.0)
            })
        })
        break
      default:
        void ipp.pose(sIpp, 0.4)
        void fyo.pose(sFyo, 0.4)
    }
  }

  k.flagHooks.push((f) => {
    const s = DUEL.includes(f.duel) ? f.duel : ''
    const on = s !== ''
    ipp.root.visible = on
    fyo.root.visible = on
    C.chair.visible = on
    if (s !== st) {
      st = s
      if (on) {
        enter(s)
        tick(now)
        for (const fw of follow) fw.snap(now)
      }
    }
    if (!on) {
      C.scraps.visible = false
      for (const w of C.wool) w.visible = false
      for (const sp of C.springs) sp.visible = false
    }
  })

  const head = new THREE.Vector3()
  const head2 = new THREE.Vector3()
  // стул под мышкой: оси стула в осях куклы — вверх (спинка) → назад, перёд (сиденье) → влево, бок → вниз
  const UP = new THREE.Vector3(0, 1, 0)
  const UNDER = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3(0, -1, 0), new THREE.Vector3(0, 0, -1), new THREE.Vector3(1, 0, 0)))
  const underArm = new THREE.Quaternion()
  const seat = new THREE.Vector3()
  const armpit = new THREE.Vector3()
  const tick = (t: number) => {
    now = t
    if (!st) return
    if (t0 < 0 && t > 0) t0 = t
    const tau = Math.max(0, t - t0)
    let cx = SPOT.x
    const cz = SPOT.z
    let phi = 0
    let r = 0.66
    let iHop = 0
    let iSide = 0
    let iTilt = 0
    let fTilt = 0
    let fHop = 0
    let chairY = 0.52
    let chairTilt = 0
    let held = true
    // повороты при подходе: от «смотрят вперёд» к «смотрят друг на друга»
    let walkTurn: number | null = null
    let settle = 1
    switch (st) {
      case 'in': {
        const u = clamp(tau / inDur, 0, 1)
        inPath.getPointAt(u, P)
        inPath.getTangentAt(Math.min(u, 0.999), T)
        cx = P.x
        const zc = P.z
        const ang = Math.atan2(T.z, T.x)
        settle = smooth(0, 0.9, tau - inDur)
        phi = (lerpDeg((ang + Math.PI / 2) / D2R, 0, settle) * D2R) as number
        r = lerp(0.6, 0.66, settle)
        walkTurn = Math.atan2(T.x, T.z) / D2R
        if (u < 1) {
          const ph = tau * IN_SPEED * 2.6
          iHop = Math.abs(Math.sin(ph)) * 0.03
          fHop = Math.abs(Math.cos(ph)) * 0.03
          chairY = 0.4
        }
        // середина пары идёт по пути; z — свой
        placePair(cx, zc)
        break
      }
      case 'tug':
      case 'grab': {
        // рывки: то к себе, то к нему
        const f = st === 'tug' ? 1 : 0.35
        const pull = Math.sin(tau * 3.1) * 0.13 * f + Math.sin(tau * 7.3) * 0.03 * f
        cx += pull
        iTilt = -Math.max(0, -pull) * 1.6
        fTilt = -Math.max(0, pull) * 1.6
        chairTilt = Math.sin(tau * 3.1) * 0.12 * f
        break
      }
      case 'kick':
      case 'dance':
      case 'hiss':
      case 'spit': {
        const fast = st === 'hiss' ? 1.7 : 1
        // скачет то направо, то налево — «как будто танцевал краковяк»
        const ph = tau * 4.2 * fast
        iHop = Math.max(0, Math.sin(ph)) * (st === 'dance' ? 0.16 : 0.07)
        iSide = Math.sin(ph * 0.5) * (st === 'dance' ? 0.28 : 0.08)
        // пинки — коротким толчком всем телом к противнику и отскоком
        const kickI = Math.pow(Math.max(0, Math.sin(tau * 2.6 * fast)), 8)
        const kickF = Math.pow(Math.max(0, Math.sin(tau * 2.6 * fast + 2.2)), 8)
        iTilt = -kickI * 0.3 + kickF * 0.18
        // после удара в коленную чашечку батюшка лягается только левой — переваливается на один бок
        fTilt = -kickF * (st === 'dance' ? 0.15 : 0.3) + kickI * 0.2
        if (st === 'dance') fyo.v.lean = 6 + Math.sin(tau * 2.6) * 3
        if (st === 'spit') {
          iTilt = 0
          fTilt = 0
          iHop = 0
          iSide = 0
        }
        chairTilt = (kickI - kickF) * 0.1
        cx += (kickI - kickF) * 0.06
        break
      }
      case 'know':
        r = 0.66 + smooth(0, 0.5, tau) * 0.18
        cx += smooth(0, 0.5, tau) * 0.18
        chairY = 0.52 - smooth(0, 0.5, tau) * 0.05
        break
      case 'drop':
      case 'face':
        held = false
        r = 0.8
        break
      case 'after':
        held = false
        r = 1.05
        fTilt = Math.sin(tau * 2.1) * 0.03
        break
      case 'leave':
        held = false
        r = 0.8
        break
      case 'circle':
        // «как коты или боксеры»: ходят по кругу, приглядываясь
        phi = Math.sin(tau * 0.45) * 0.75
        r = 0.66 + Math.sin(tau * 0.9) * 0.05
        iHop = Math.abs(Math.sin(tau * 2.4)) * 0.03
        fHop = Math.abs(Math.cos(tau * 2.4)) * 0.03
        break
      case 'kick1': {
        const k1 = Math.pow(Math.max(0, Math.sin(Math.min(tau, 1.2) * 2.6)), 3)
        iTilt = -k1 * 0.35
        fTilt = k1 * 0.3
        cx += k1 * 0.08
        break
      }
      case 'kick2': {
        const k2 = Math.pow(Math.max(0, Math.sin(Math.min(tau, 1.2) * 2.6)), 3)
        fTilt = -k2 * 0.35
        iTilt = k2 * 0.15
        cx -= k2 * 0.08
        break
      }
      case 'push': {
        // «изо всей мочи толкнул врага стулом»
        const p = smooth(0, 0.5, tau)
        cx += p * 0.35
        fTilt = p * 0.45
        iTilt = p * 0.25
        break
      }
    }

    function placePair(px: number, pz: number): void {
      const ux = Math.cos(phi)
      const uz = Math.sin(phi)
      const nx = -uz
      const nz = ux
      ipp.place(px - r * ux + nx * iSide, pz - r * uz + nz * iSide)
      fyo.place(px + r * ux, pz + r * uz)
      const faceI = Math.atan2(ux, uz) / D2R
      const faceF = Math.atan2(-ux, -uz) / D2R
      if (walkTurn !== null) {
        ipp.v.turn = lerpDeg(walkTurn, faceI, settle)
        fyo.v.turn = lerpDeg(walkTurn, faceF, settle)
      } else {
        if (st !== 'leave') ipp.v.turn = faceI
        fyo.v.turn = faceF
      }
      ipp.root.position.y = iHop
      fyo.root.position.y = fHop
      ipp.root.rotation.x = iTilt
      fyo.root.rotation.x = fTilt
      if (held) {
        ch.position.set(px, chairY, pz)
        ch.rotation.set(chairTilt + 0.18, -phi, 0)
      }
    }

    if (st === 'ground' || st === 'crack') {
      // батюшка навзничь (головой вправо), Ипполит Матвеевич лицом вниз — головой влево; катаются
      const roll = st === 'ground' ? Math.sin(tau * 2.2) : Math.sin(tau * 0.8) * 0.3
      fyo.place(SPOT.x - 0.75, SPOT.z - 0.1, -90)
      fyo.root.rotation.x = -Math.PI / 2
      fyo.root.position.y = 0.15
      fyo.v.lean = roll * 16
      ipp.place(SPOT.x + 0.95, SPOT.z + 0.22, -90)
      ipp.root.rotation.x = Math.PI / 2
      ipp.root.position.y = 0.36 + Math.abs(roll) * 0.04
      ipp.v.lean = -roll * 22
      if (st === 'ground') rest('ground', SPOT.x + 0.1, 0, SPOT.z + 0.95, [-8, 30, 84])
      else rest('crack', SPOT.x + 0.0, 0, SPOT.z + 0.75, [38, 20, 0])
    } else if (st === 'tear') {
      // на коленях по обе стороны стула, рвут обивку
      ipp.place(SPOT.x - 0.78, SPOT.z + 0.66, 90)
      fyo.place(SPOT.x + 0.74, SPOT.z + 0.74, -90)
      const rip = Math.sin(tau * 6.5)
      ipp.v.armL0 = 80 + rip * 12
      ipp.v.armR0 = 76 - rip * 14
      fyo.v.armL0 = 76 + rip * 13
      fyo.v.armR0 = 80 - rip * 11
      ipp.v.bow = 20 + Math.max(0, rip) * 8
      fyo.v.bow = 20 + Math.max(0, -rip) * 8
      rest('tear', SPOT.x - 0.02, 0, SPOT.z + 0.7, [36 + Math.sin(tau * 9) * 2, 15, 0])
    } else if (st === 'done' || st === 'after' || st === 'exit') {
      // обглоданный остов — вверх ножками
      rest('gnawed', SPOT.x + 0.1, 0, SPOT.z + 0.55, [158, 35, 28])
      const pant = Math.sin(tau * 3.4)
      if (st === 'done') {
        ipp.place(SPOT.x - 0.95, SPOT.z + 0.05, 75)
        fyo.place(SPOT.x + 0.95, SPOT.z + 0.15, -70)
        ipp.v.bow = 12 - pant * 4
        fyo.v.bow = 14 + pant * 4
      } else if (st === 'after') {
        placePair(SPOT.x, SPOT.z)
      } else {
        fyo.place(SPOT.x + 0.95, SPOT.z + 0.15)
        fyo.v.bow = 8 + pant * 3
        // уходит, чистя на ходу рукава пальто
        ipp.v.armR0 = 40 + Math.sin(tau * 5) * 16
        ipp.v.armR2 = 92 + Math.sin(tau * 5) * 20
        ipp.v.armL0 = 34
        ipp.v.armL2 = 40
      }
    } else if (st !== 'in') {
      placePair(cx, cz)
      if (st === 'leave') {
        // отвернулся к проходу, стул под левой мышкой — и шагнул
        const a = smooth(0, 0.6, tau)
        ipp.v.turn = lerp(90, -24, a)
        const ar = ipp.v.turn * D2R
        const go = smooth(0.6, 2.4, tau) * 0.7
        ipp.root.position.x += Math.sin(ar) * go
        ipp.root.position.z += Math.cos(ar) * go
        // стул зажат под левой рукой: сиденье к боку, спинка назад, ножки вперёд
        underArm.setFromAxisAngle(UP, ar).multiply(UNDER)
        ch.quaternion.copy(underArm)
        seat.set(0, 0.47, 0).applyQuaternion(underArm)
        armpit.set(0.3, 1.0, -0.05).applyAxisAngle(UP, ar).add(ipp.root.position)
        ch.position.copy(armpit).sub(seat)
      } else if (!held) {
        // «Стул, никем не поддерживаемый, свалился на битый кирпич»
        rest('bricks', BRICKS.x + 0.05, 0.13, BRICKS.z - 0.05, [0, 25, 82])
      }
    }

    // шерсть: из распоротого сиденья — вверх; потом ветер носит её по пустырю
    if (st === 'tear' || st === 'done' || st === 'after' || st === 'exit') {
      const windy = st !== 'tear'
      for (let i = 0; i < C.wool.length; i++) {
        const w = C.wool[i]
        const u = w.userData as { ph: number; sp: number; lane: number }
        if (!windy) {
          const q = ((tau * 0.6 + u.ph) % 1.6) / 1.6
          w.position.set(SPOT.x + Math.sin(u.ph * 7 + tau) * 0.4 * q, 0.35 + q * 1.4, SPOT.z + 0.7 + Math.cos(u.ph * 5) * 0.3 * q)
        } else {
          const x = ((tau * u.sp * 1.6 + u.ph * 9) % 14) - 7
          w.position.set(x, 0.12 + Math.abs(Math.sin(tau * 1.3 + u.ph * 3)) * (0.25 + u.lane * 1.2), -3.5 + u.lane * 7.5 + Math.sin(tau * 0.7 + u.ph) * 0.6)
        }
      }
    }
    // пружины «во все стороны катились»: первые секунды после того, как стул обглодан
    if (st === 'done') {
      const a = smooth(0, 2.2, tau)
      C.springs.forEach((sp, i) => {
        const to = springRest[i]
        sp.position.set(lerp(SPOT.x, to[0], a), to[1], lerp(SPOT.z + 0.5, to[2], a))
        sp.rotation.z = a * 9 * (i % 2 ? 1 : -1)
      })
    }
    // виды, следующие за драчунами
    ipp.head.getWorldPosition(head)
    fyo.head.getWorldPosition(head2)
    views.duel.at = [(head.x + head2.x) / 2, Math.max(0.55, (head.y + head2.y) / 2 - 0.42), (head.z + head2.z) / 2]
    views.circle.at = [(head.x + head2.x) / 2, Math.max(0.5, (head.y + head2.y) / 2 - 0.5), (head.z + head2.z) / 2]
    views.boots.at = [fyo.root.position.x, 0.12, fyo.root.position.z]
    views.guts.at = [ch.position.x, Math.max(0.2, ch.position.y + 0.15), ch.position.z + 0.05]
  }
  k.anim(tick)

  // ── эффекты ──
  const spitMat = new THREE.SpriteMaterial({ map: woolTex(), color: '#eef4f4', transparent: true, depthWrite: false })
  const spit = new THREE.Sprite(spitMat)
  spit.scale.setScalar(0.03)
  spit.visible = false
  k.root.add(spit)
  const fly = (from: Doll, to: Doll) => (p: number) => {
    from.head.getWorldPosition(head)
    to.head.getWorldPosition(head2)
    spit.visible = p < 1
    spit.position.lerpVectors(head, head2, p)
    spit.position.y += Math.sin(p * Math.PI) * 0.08 - 0.03
  }
  k.fx('spit', 0.35, fly(ipp, fyo))
  k.fx('spit2', 0.35, fly(fyo, ipp))
  k.fx('crack', 0.4, (p) => {
    C.legs.forEach((lg, i) => (lg.rotation.y += Math.sin(p * 40 + i) * 0.01 * (1 - p)))
  })
  k.fx('back', 0.8, (p) => {
    // спинка взлетает и падает дугой
    C.back.position.set(lerp(SPOT.x, BACK_AT[0], p), BACK_AT[1] + Math.sin(p * Math.PI) * 1.4, lerp(SPOT.z + 0.6, BACK_AT[2], p))
    C.back.rotation.z = (32 + (1 - p) * 300) * D2R
  })
}


// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  // апрельский день после полудня: солнце справа-спереди, стена освещена, снег — в тени забора
  day: {
    sky: ['#8ea6b4', '#c8d2cc', '#ece4cc'],
    sun: { dir: [0.5, 0.66, 0.56], color: '#fff0d4', power: 3.5 },
    hemi: { sky: '#dfe6e6', ground: '#7a6a54', power: 1.15 },
    fog: { color: '#dcd8c8', density: 0.012 },
    exposure: 1.24,
    sat: 0.46,
    disc: { pos: [150, 120, -200], r: 8, color: '#fff8e4', glow: 0.5 },
    clouds: { color: '#fffaf0', opacity: 0.5 },
    vignette: 0.34,
  },
  evening: {
    sky: ['#3c4a5c', '#8a8c8a', '#e0a070'],
    sun: { dir: [0.86, 0.24, 0.42], color: '#ffb478', power: 2.2 },
    hemi: { sky: '#8a98aa', ground: '#3a3028', power: 0.8 },
    fog: { color: '#a08a78', density: 0.014 },
    exposure: 1.25,
    sat: 0.5,
    clouds: { color: '#f0a878', opacity: 0.5 },
    lit: true,
    vignette: 0.52,
  },
  night: {
    sky: ['#04080c', '#0c151c', '#1e2c38'],
    sun: { dir: [0.4, 0.62, 0.68], color: '#a8bed4', power: 1.2 },
    hemi: { sky: '#40586e', ground: '#0c1014', power: 0.9 },
    fog: { color: '#0e1820', density: 0.014 },
    exposure: 1.55,
    sat: 0.3,
    disc: { pos: [60, 60, -200], r: 7, color: '#e2ecf2', glow: 0.45 },
    stars: 0.8,
    lit: true,
    ink: '#04070a',
    paper: '#cdd6dc',
    vignette: 0.68,
  },
}

const views: Record<string, View3D> = {
  wide: { at: [0, 2.2, -1.5], w: 21, h: 10.5, pitch: 6 },
  // переулок и проход на пустырь
  lane: { at: [-5.4, 1.3, 6.0], w: 11, h: 5.4, yaw: 10, pitch: 5 },
  // «засыпанный щебнем и строительными материалами»
  lot: { at: [0.4, 1.2, -3.4], w: 17, h: 7.4, pitch: 12 },
  // драка — середина между головами (вид следует за ними)
  duel: { at: [SPOT.x, 1.0, SPOT.z], w: 3.5, h: 2.35, pitch: 6 },
  circle: { at: [SPOT.x, 0.9, SPOT.z], w: 4.4, h: 2.8, pitch: 16 },
  ipp: { at: [SPOT.x - 0.65, 1.4, SPOT.z], w: 2.1, h: 1.45 },
  fyodor: { at: [SPOT.x + 0.65, 1.3, SPOT.z], w: 2.1, h: 1.45 },
  neznak: { at: [SPOT.x + 0.65, 1.3, SPOT.z], w: 2.1, h: 1.45 },
  boots: { at: [SPOT.x + 0.65, 0.12, SPOT.z], w: 1.0, h: 0.66, pitch: 12, yaw: 62 },
  bricks: { at: [BRICKS.x, 0.25, BRICKS.z], w: 2.3, h: 1.45, pitch: 26, yaw: -10 },
  ground: { at: [SPOT.x + 0.05, 0.3, SPOT.z + 0.35], w: 3.3, h: 2.0, pitch: 30 },
  wreck: { at: [SPOT.x - 0.05, 0.25, SPOT.z + 0.6], w: 2.2, h: 1.4, pitch: 32, yaw: 8 },
  tear: { at: [SPOT.x, 0.5, SPOT.z + 0.5], w: 2.9, h: 1.9, pitch: 24 },
  guts: { at: [SPOT.x, 0.4, SPOT.z + 0.5], w: 1.05, h: 0.75, pitch: 42 },
  springs: { at: [SPOT.x + 0.1, 0.2, SPOT.z + 0.6], w: 3.2, h: 1.8, pitch: 30 },
  wool: { at: [0.3, 0.9, 0.6], w: 7, h: 3.8, pitch: 10 },
  pit: { at: [PIT.x, -0.3, PIT.z], w: 2.9, h: 1.9, pitch: 46, yaw: -6 },
  exit: { at: [-1.2, 1.1, 2.2], w: 7.6, h: 4.4, pitch: 6 },
}

export const pustyr3d: Scene3D = {
  id: 'pustyr',
  title: 'Пустырь в глухом переулке',
  fov: 30,
  shadow: { center: [0, 0, -1.5], size: 15 },
  cast: [IPPOLIT_BALD_COAT, FYODOR_COAT],
  defaultTime: 'day',
  times,
  build(k) {
    ground(k)
    lane(k)
    fenceRuins(k)
    // бревенчатый дом слева — лицом в переулок, глухим боком к пустырю
    woodHouse(k, { x0: -18.2, w: 6.4, z: 4.0, wins: [0.7, 2.8, 4.85], key: 'ps-house', casing: '#d6cbb0', shutter: '#5b6a58', lit: LIT })
    shed(k)
    firewall(k)
    yardFence(k)
    materials(k)
    // задник: дальний город над стенами
    const sky = new THREE.MeshBasicMaterial({ map: skylineTex(), transparent: true, opacity: 0.5, fog: false, depthWrite: false })
    k.plane(150, 38, sky, 0, 12, -70)
    const C = chairRig(k)
    people(k, views, C)
    cameraRig(k, times, { refDist: 22, refZ: 1, shadowCenter: [0, 0, -1.5] })
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(pustyr3d.hotspots)) k.ball(0.03, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
  },
  views,
  hotspots: {
    boots: [SPOT.x + 0.66, 0.06, SPOT.z + 0.1],
    guts: [SPOT.x - 0.02, 0.52, SPOT.z + 0.55],
  },
}
