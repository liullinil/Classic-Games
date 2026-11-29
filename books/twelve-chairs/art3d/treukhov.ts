// Квартира инженера Треухова — в объёме (глава XIII «Дышите глубже: вы взволнованы!»).
// Кукольный домик в разрезе: передней стены нет, зритель смотрит из +Z в сторону −Z.
// Слева — комната: письменный стол, из которого Треухов вынимает «напечатанные светописью на синей бумаге чертежи»
// («Тут были планы станции, депо и двенадцати трамвайных линий»), этажерка с выписанной «иностранной технической
// литературой», висячая люлька на пружине — «Он сконструировал и построил люльку для ребенка».
// Справа, за перегородкой, — кухня: плита, дрова и козлы («шел в кухню пилить дрова»), самодельная стиральная машина —
// кадка с мешалкой, маховиком и валиками для отжима.
//
// Флаги: tr = desk | shout | plans | saw | wash | books | write;  wife = 1 | listen.
// Время: evening (горит лампа под абажуром), night (поздняя ночь: стирка, опровержение).

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Pose } from '../../../src/stage3d/doll'
import { wall, windowUnit, type Kit, type V3 } from '../../../src/stage3d/kit'
import { canvasTex, planks, plaster, softDisc, speckle, wallpaper } from '../../../src/stage3d/textures'
import { TREUKHOV_HOME, TREUKHOVA } from './cast/ch13'
import { INK, texT, wbox } from './parts/parade'
import { rod, soft, taper } from './parts/shapes'

const D2R = Math.PI / 180
const H = 2.8
const X0 = -4.4
const XP = 0.6
const X1 = 4.4
const ZB = -2.6
const ZF = 1.1

// ───────────── фактуры ─────────────

/** Синька: белые линии на синей бумаге — план станции, депо и сети линий. */
function blueprintTex(): THREE.CanvasTexture {
  return canvasTex('tk-blueprint', 768, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#2c4f86'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = 'rgba(230,240,255,0.9)'
    ctx.fillStyle = 'rgba(230,240,255,0.9)'
    ctx.lineWidth = 2
    ctx.strokeRect(14, 14, w - 28, h - 28)
    // двенадцать линий, расходящихся от вокзала; три — жирнее
    const cx = w * 0.42
    const cy = h * 0.55
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 + 0.2
      ctx.lineWidth = i % 4 === 0 ? 5 : 1.6
      ctx.setLineDash(i % 4 === 0 ? [] : [8, 6])
      ctx.beginPath()
      ctx.moveTo(cx, cy)
      const r = 150 + rnd() * 80
      ctx.quadraticCurveTo(cx + Math.cos(a + 0.3) * r * 0.5, cy + Math.sin(a + 0.3) * r * 0.5, cx + Math.cos(a) * r, cy + Math.sin(a) * r * 0.8)
      ctx.stroke()
    }
    ctx.setLineDash([])
    // депо: прямоугольник с пятью путями
    ctx.lineWidth = 2
    ctx.strokeRect(w - 230, 40, 180, 120)
    for (let i = 1; i < 5; i++) {
      ctx.beginPath()
      ctx.moveTo(w - 230 + i * 36, 40)
      ctx.lineTo(w - 230 + i * 36, 160)
      ctx.stroke()
    }
    ctx.font = "400 18px 'Old Standard TT', Georgia, serif"
    ctx.fillText('ДЕПО', w - 165, 182)
    ctx.fillText('СТАНЦИЯ', cx - 40, cy + 30)
    ctx.fillText('ПЛАН ТРАМВАЙНОЙ СЕТИ г. СТАРГОРОДА', 40, h - 34)
    ctx.fillText('Инж. Треухов · 1912 — 1926', w - 300, h - 34)
    speckle(ctx, w, h, rnd, 1200, 0.08)
  })
}

/** Корешки выписанных журналов и книг. */
function spinesTex(): THREE.CanvasTexture {
  return canvasTex('tk-spines', 512, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#2a241e'
    ctx.fillRect(0, 0, w, h)
    const titles = ['ENGINEERING', 'Z. VDI', 'ELEKTR. BAHNEN', 'STADTVERKEHR', 'THE TRAMWAY', 'BETON U. EISEN', 'GLASERS ANN.', 'ENG. NEWS']
    let x = 4
    let i = 0
    while (x < w - 10) {
      const bw = 26 + rnd() * 22
      const c = ['#6a4a34', '#3e4a5a', '#5a3a2e', '#4a5a44', '#7a6a4a', '#3a3a40'][i % 6]
      ctx.fillStyle = c
      ctx.fillRect(x, 6 + rnd() * 14, bw - 2, h - 12)
      ctx.save()
      ctx.translate(x + bw / 2, h - 16)
      ctx.rotate(-Math.PI / 2)
      ctx.fillStyle = '#e8dcc0'
      ctx.font = "600 13px 'Oswald Variable', 'Arial Narrow', sans-serif"
      ctx.fillText(titles[i % titles.length], 0, 4)
      ctx.restore()
      x += bw
      i++
    }
    speckle(ctx, w, h, rnd, 800, 0.1)
  })
}

/** «Старгородская правда» на столе — третья полоса. */
function paperTex(): THREE.CanvasTexture {
  return canvasTex('tk-paper', 512, 680, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#e9e1cc'
    ctx.fillRect(0, 0, w, h)
    const serif = "'Old Standard TT', Georgia, serif"
    ctx.fillStyle = INK
    ctx.textAlign = 'center'
    ctx.font = `700 40px ${serif}`
    ctx.fillText('СТАРГОРОДСКАЯ ПРАВДА', w / 2, 56)
    ctx.fillRect(20, 70, w - 40, 3)
    ctx.textAlign = 'left'
    const heads = ['«15 000 рублей ржавеют»', '«Жилищные комочки»', '«Материал плачет»', '«Курьезы и слезы»']
    let y = 120
    for (const hd of heads) {
      ctx.font = `700 28px ${serif}`
      ctx.fillText(hd, 30, y)
      y += 18
      for (let i = 0; i < 6; i++) {
        ctx.fillStyle = 'rgba(28,25,21,0.5)'
        ctx.fillRect(30, y, (w - 60) * (i === 5 ? 0.6 : 1), 5)
        y += 12
      }
      ctx.fillStyle = INK
      y += 34
    }
    speckle(ctx, w, h, rnd, 1500, 0.08)
  })
}

/** Исписанный лист — опровержение. */
function letterTex(): THREE.CanvasTexture {
  return canvasTex('tk-letter', 384, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#efe8d4'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = 'rgba(40,40,70,0.75)'
    ctx.lineWidth = 1.6
    for (let y = 60; y < h - 40; y += 22) {
      ctx.beginPath()
      let x = 30
      ctx.moveTo(x, y)
      while (x < w - 30) {
        x += 6 + rnd() * 8
        ctx.lineTo(x, y + (rnd() - 0.5) * 4)
      }
      ctx.stroke()
    }
    ctx.fillStyle = 'rgba(40,40,70,0.85)'
    ctx.font = "italic 400 24px 'Old Standard TT', Georgia, serif"
    ctx.fillText('В редакцию «Старгородской правды»', 26, 36)
  })
}

// ───────────── комната и кухня ─────────────

function shell(k: Kit): { sky: THREE.MeshBasicMaterial } {
  const g = k.group()
  const wp = texT(k, wallpaper('#cfc6ae', '#bdb294', '#8a7a5a'), [0.8, 0.8], { rough: 1 })
  const kp = texT(k, plaster('#b8b0a0', { worn: 0.7, key: 'tk-kitchen' }), [3, 3], { rough: 1 })
  // пол, потолок
  wbox(k, XP - X0, 0.1, ZF - ZB, texT(k, planks('#8a6e4c', { dir: 'h', n: 8, worn: 0.6, key: 'tk-floor' }), [1.6, 1.6], { rough: 0.85 }), (X0 + XP) / 2, -0.1, (ZB + ZF) / 2, { parent: g })
  wbox(k, X1 - XP, 0.1, ZF - ZB, texT(k, planks('#7a6a56', { dir: 'h', n: 6, worn: 0.9, key: 'tk-kfloor' }), [1.6, 1.6], { rough: 0.9 }), (XP + X1) / 2, -0.1, (ZB + ZF) / 2, { parent: g })
  k.box(X1 - X0 + 0.4, 0.14, ZF - ZB + 0.2, k.mat('#d8d0bc', { rough: 1 }), 0, H, (ZB + ZF) / 2, { parent: g })
  // задняя стена комнаты с окном, кухни — с окошком
  wall(k, XP - X0, H, wp, X0, 0, ZB, [[1.4, 0.95, 1.1, 1.3]], { parent: g, thick: 0.18 })
  wall(k, X1 - XP, H, kp, XP, 0, ZB, [[2.2, 1.1, 0.8, 0.9]], { parent: g, thick: 0.18 })
  // боковые стены
  wbox(k, 0.18, H, ZF - ZB, wp, X0 - 0.09, 0, (ZB + ZF) / 2, { parent: g })
  wbox(k, 0.18, H, ZF - ZB, kp, X1 + 0.09, 0, (ZB + ZF) / 2, { parent: g })
  // перегородка с дверным проёмом
  wall(k, ZF - ZB, H, wp, XP - 0.06, 0, ZF, [[0.6, 0, 0.9, 2.05]], { parent: g, thick: 0.12, ry: 90 })
  // плинтусы
  k.box(XP - X0, 0.1, 0.03, k.mat('#5a4430', { rough: 0.8 }), (X0 + XP) / 2, 0, ZB + 0.105, { parent: g })
  k.bake(g)
  // за окном — вечернее небо и крыши
  const sky = new THREE.MeshBasicMaterial({ color: 0x2a3a52 })
  k.plane(1.2, 1.4, sky, X0 + 1.95, 1.6, ZB - 0.4, {})
  k.plane(0.9, 1.0, sky, XP + 2.6, 1.55, ZB - 0.4, {})
  windowUnit(k, 1.1, 1.3, X0 + 1.4, 0.95, ZB + 0.02, { frame: k.mat('#e4dccb'), cols: 2, rows: 2 })
  // дом в разрезе: перекрытия и соседские этажи сверху и снизу — на узком экране кадр не уходит в пустоту
  const cut = k.group()
  const sec = k.mat('#4a4036', { rough: 1 })
  const secL = k.mat('#5c5044', { rough: 1 })
  k.box(X1 - X0 + 0.6, 0.45, ZF - ZB + 0.3, sec, 0, H + 0.14, (ZB + ZF) / 2 - 0.05, { parent: cut })
  k.box(X1 - X0 + 0.6, 2.4, 0.3, secL, 0, H + 0.59, ZB - 0.05, { parent: cut })
  k.box(X1 - X0 + 0.6, 0.5, ZF - ZB + 0.3, sec, 0, -0.6, (ZB + ZF) / 2 - 0.05, { parent: cut })
  k.box(X1 - X0 + 0.6, 2.2, 0.3, secL, 0, -2.8, ZB - 0.05, { parent: cut })
  for (const sx of [X0 - 0.3, X1 + 0.3]) k.box(0.4, 7.4, ZF - ZB + 0.3, sec, sx, -3.0, (ZB + ZF) / 2 - 0.05, { parent: cut })
  k.bake(cut)
  attic(k, X0 - 0.5, X1 + 0.5, H + 2.99, ZB - 0.2, ZF + 0.1)
  windowUnit(k, 0.8, 0.9, XP + 2.2, 1.1, ZB + 0.02, { frame: k.mat('#e4dccb'), cols: 1, rows: 2 })
  return { sky }
}

function furniture(k: Kit): { plans: THREE.Group; held: THREE.Group; paper: THREE.Group; letter: THREE.Group; cradle: THREE.Group; drum: THREE.Group; saw: THREE.Group; lampShade: THREE.Mesh } {
  const wood = k.mat('#6a4c32', { rough: 0.6 })
  const dark = k.mat('#4a3422', { rough: 0.6 })
  // письменный стол с тумбой ящиков
  const desk = k.group(-2.6, 0, -1.9)
  k.box(1.5, 0.05, 0.75, wood, 0, 0.74, 0, { parent: desk })
  k.box(0.5, 0.74, 0.7, dark, 0.45, 0, 0, { parent: desk })
  for (let i = 0; i < 3; i++) {
    k.box(0.44, 0.2, 0.02, wood, 0.45, 0.06 + i * 0.23, 0.36, { parent: desk })
    k.ball(0.015, k.mat('#c9a24a', { metal: 0.8, rough: 0.3 }), 0.45, 0.16 + i * 0.23, 0.38, { parent: desk, cast: false })
  }
  for (const [lx, lz] of [[-0.68, -0.3], [-0.68, 0.3]] as const) k.box(0.05, 0.74, 0.05, dark, lx, 0, lz, { parent: desk })
  // на столе: чернильница, логарифмическая линейка, стопка бумаг
  k.box(0.12, 0.06, 0.08, k.mat('#2a2a2a', { rough: 0.3 }), -0.4, 0.79, -0.2, { parent: desk })
  k.box(0.3, 0.012, 0.04, k.mat('#e8e0c8', { rough: 0.5 }), 0.52, 0.79, 0.24, { parent: desk })
  k.box(0.26, 0.06, 0.2, k.mat('#ece4cc', { rough: 0.9 }), 0.5, 0.79, -0.18, { parent: desk })
  k.bake(desk)
  // настольная лампа под зелёным абажуром
  k.cyl(0.07, 0.08, 0.03, k.mat('#2a2826', { metal: 0.5, rough: 0.4 }), -3.1, 0.79, -2.1, { seg: 12 })
  rod(k, [-3.1, 0.8, -2.1], [-3.0, 1.15, -2.05], 0.01, k.mat('#2a2826', { metal: 0.5 }))
  const lampShade = k.cyl(0.05, 0.14, 0.1, k.mat('#3a5a3a', { rough: 0.5, emissive: '#3a5a3a', emissiveIntensity: 0 }), -3.0, 1.1, -2.05, { seg: 14 })
  // синие чертежи: развёрнутый лист на столе и лист в руках
  const bp = k.mat('#ffffff', { map: blueprintTex(), rough: 0.85, side: THREE.DoubleSide })
  const plans = k.group(-2.75, 0.795, -1.85)
  k.plane(0.9, 0.6, bp, 0, 0, 0, { parent: plans, rx: -90 })
  for (const s of [-1, 1]) k.cyl(0.02, 0.02, 0.62, k.mat('#2c4f86', { rough: 0.8 }), s * 0.45, 0.02, 0, { parent: plans, rx: 90, seg: 8 })
  const held = k.group(0, 0, 0)
  k.plane(0.9, 0.6, bp, 0, 0, 0, { parent: held })
  // газета и опровержение
  const paper = k.group(-2.4, 0.801, -1.8)
  k.plane(0.38, 0.5, k.mat('#ffffff', { map: paperTex(), rough: 0.9 }), 0, 0, 0, { parent: paper, rx: -90, rz: 12 })
  const letter = k.group(-2.7, 0.806, -1.75)
  k.plane(0.21, 0.29, k.mat('#ffffff', { map: letterTex(), rough: 0.9 }), 0, 0, 0, { parent: letter, rx: -90, rz: -6 })
  // стул и венский стул для жены
  const chair = (x: number, z: number, ry: number) => {
    const c = k.group(x, 0, z, { ry })
    k.box(0.42, 0.04, 0.42, wood, 0, 0.44, 0, { parent: c })
    for (const [lx, lz] of [[-0.18, -0.18], [0.18, -0.18], [-0.18, 0.18], [0.18, 0.18]] as const) k.box(0.035, 0.44, 0.035, dark, lx, 0, lz, { parent: c })
    k.box(0.42, 0.5, 0.03, wood, 0, 0.46, -0.2, { parent: c })
    k.bake(c)
  }
  chair(-2.75, -1.25, 180)
  chair(-1.2, -0.6, -40)
  // этажерка с журналами — «пятая часть жалованья»
  const shelf = k.group(-3.95, 0, -1.0, { ry: 90 })
  const spines = k.mat('#ffffff', { map: spinesTex(), rough: 0.8 })
  for (let i = 0; i < 4; i++) {
    k.box(0.9, 0.03, 0.32, wood, 0, 0.25 + i * 0.42, 0, { parent: shelf })
    k.plane(0.86, 0.32, spines, 0, 0.44 + i * 0.42, 0.155, { parent: shelf })
    k.box(0.86, 0.32, 0.26, dark, 0, 0.28 + i * 0.42, -0.03, { parent: shelf })
  }
  for (const s of [-1, 1]) k.box(0.03, 1.8, 0.32, wood, s * 0.45, 0, 0, { parent: shelf })
  // стопка журналов на полу
  for (let i = 0; i < 6; i++) k.box(0.3, 0.025, 0.22, k.mat(['#d8c8a0', '#c8b890', '#e0d4b0'][i % 3], { rough: 0.9 }), 0, 0.02 + i * 0.026, 0.42, { parent: shelf, ry: i * 7 })
  k.bake(shelf)
  // висячая люлька на пружине — подвешена к потолку
  const cradle = k.group(-0.8, 0, -1.6)
  const steel = k.mat('#8a8a86', { metal: 0.8, rough: 0.35 })
  const coil: V3[] = []
  for (let i = 0; i <= 60; i++) coil.push([Math.cos(i * 0.9) * 0.05, H - 0.1 - i * 0.008, Math.sin(i * 0.9) * 0.05])
  taper(k, coil, 0.006, steel, { parent: cradle, seg: 120, sides: 5, cast: false })
  const basket = k.group(0, 0.85, 0, { parent: cradle })
  for (const s of [-1, 1]) rod(k, [0, H - 0.6 - 0.85, 0], [s * 0.42, 0.36, 0], 0.008, k.mat('#3a3028'), basket)
  const willow = k.mat('#a8885a', { rough: 0.9 })
  k.box(0.86, 0.26, 0.44, willow, 0, 0.1, 0, { parent: basket })
  soft(k, 0.8, 0.12, 0.38, 0.04, k.mat('#ece4d0', { rough: 1 }), 0, 0.26, 0, basket)
  k.ball(0.07, k.mat('#e8c8b0', { rough: 0.8 }), -0.26, 0.38, 0, { parent: basket })
  // кухня: плита с трубой, дрова, козлы с бревном и пилой
  const stove = k.group(3.6, 0, -2.0)
  const brick = k.mat('#c8beac', { rough: 1 })
  k.box(1.1, 0.85, 0.8, brick, 0, 0, 0, { parent: stove })
  k.box(1.14, 0.04, 0.84, k.mat('#2a2826', { metal: 0.5, rough: 0.6 }), 0, 0.85, 0, { parent: stove })
  k.box(0.35, 2.0, 0.35, brick, 0.35, 0.85, -0.2, { parent: stove })
  k.box(0.3, 0.25, 0.02, k.mat('#1a1816', { metal: 0.5 }), -0.2, 0.3, 0.41, { parent: stove })
  k.cyl(0.14, 0.14, 0.2, k.mat('#3a3a3a', { metal: 0.6, rough: 0.4 }), -0.2, 0.88, 0.05, { parent: stove, seg: 12 })
  k.bake(stove)
  const logs = k.group(3.9, 0, -0.7)
  const logM = k.mat('#8a6a46', { rough: 1 })
  const endM = k.mat('#c8a878', { rough: 1 })
  for (let row = 0; row < 3; row++)
    for (let i = 0; i < 5 - row; i++) {
      k.cyl(0.07, 0.07, 0.5, logM, -0.3 + i * 0.15 + row * 0.075, 0.07 + row * 0.13, 0, { parent: logs, rx: 90, seg: 8 })
      k.cyl(0.072, 0.072, 0.01, endM, -0.3 + i * 0.15 + row * 0.075, 0.07 + row * 0.13, 0.25, { parent: logs, rx: 90, seg: 8, cast: false })
    }
  k.bake(logs)
  const horse = k.group(2.95, 0, 0.15)
  for (const s of [-1, 1])
    for (const t of [-1, 1]) rod(k, [s * 0.4, 0, t * 0.25], [s * 0.4, 0.75, -t * 0.12], 0.03, logM, horse)
  k.cyl(0.11, 0.11, 1.3, logM, 0, 0.72, 0, { parent: horse, rz: 90, seg: 10 })
  k.bake(horse)
  const saw = k.group(0, 0, 0)
  k.box(0.6, 0.12, 0.004, k.mat('#a8a8a4', { metal: 0.8, rough: 0.3 }), 0.3, 0, 0, { parent: saw, cast: false })
  k.box(0.12, 0.05, 0.03, k.mat('#6a4c32'), -0.02, 0.02, 0, { parent: saw, cast: false })
  // самодельная стиральная машина: кадка на ножках, мешалка, маховик с рукоятью, валики
  const washer = k.group(1.6, 0, -1.9)
  const tub = k.mat('#8a6e4c', { rough: 0.8 })
  for (const [lx, lz] of [[-0.3, -0.3], [0.3, -0.3], [-0.3, 0.3], [0.3, 0.3]] as const) k.box(0.05, 0.5, 0.05, dark, lx, 0, lz, { parent: washer })
  k.cyl(0.38, 0.33, 0.6, tub, 0, 0.45, 0, { parent: washer, seg: 18 })
  for (const y of [0.55, 0.95]) {
    const hoop = new THREE.Mesh(new THREE.TorusGeometry(0.37, 0.012, 6, 24), k.mat('#3a3834', { metal: 0.6 }))
    hoop.rotation.x = Math.PI / 2
    hoop.position.y = y
    washer.add(hoop)
  }
  k.cyl(0.34, 0.34, 0.02, k.mat('#c8d4d8', { rough: 0.2, metal: 0.2 }), 0, 0.92, 0, { parent: washer, seg: 18, cast: false })
  k.box(0.9, 0.05, 0.08, dark, 0, 1.08, 0, { parent: washer })
  k.box(0.05, 0.6, 0.05, dark, 0.45, 0.5, 0, { parent: washer })
  const drum = k.group(0.5, 1.0, 0, { parent: washer })
  const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.02, 6, 20), k.mat('#3a3834', { metal: 0.6, rough: 0.4 }))
  wheel.rotation.y = Math.PI / 2
  drum.add(wheel)
  for (let i = 0; i < 4; i++) k.box(0.02, 0.42, 0.02, k.mat('#3a3834', { metal: 0.6 }), 0, 0, 0, { parent: drum, rx: i * 45 })
  k.box(0.02, 0.02, 0.18, k.mat('#5a4430'), 0.06, 0.2, 0.09, { parent: drum })
  // валики для отжима
  for (const dy of [0, 0.09]) k.cyl(0.04, 0.04, 0.6, k.mat('#e8e0cc', { rough: 0.6 }), -0.1, 1.15 + dy, 0, { parent: washer, rz: 90, seg: 10 })
  // корзина белья и бельё на верёвке
  k.cyl(0.25, 0.2, 0.3, k.mat('#a8885a', { rough: 1 }), 1.0, 0, -1.2, { seg: 14 })
  soft(k, 0.4, 0.12, 0.4, 0.06, k.mat('#ece6d8', { rough: 1 }), 1.0, 0.25, -1.2)
  rod(k, [XP + 0.1, 2.3, -1.4], [X1 - 0.1, 2.3, -1.4], 0.006, k.mat('#cdbf9a'))
  for (const [bx, bw] of [[1.4, 0.5], [2.3, 0.4], [3.2, 0.6]] as const) k.plane(bw, 0.5, k.mat('#ece6d8', { rough: 1, side: THREE.DoubleSide }), bx, 2.04, -1.39, {})
  return { plans, held, paper, letter, cradle: basket, drum, saw, lampShade }
}

/** Чердак в разрезе: треугольник под двускатной крышей над верхним этажом. */
function attic(k: Kit, x0: number, x1: number, y: number, z0: number, z1: number): void {
  const g = k.group()
  const w = x1 - x0
  const rise = Math.min(3.2, w * 0.24)
  k.extrude([[x0, 0], [x1, 0], [(x0 + x1) / 2, rise]], z1 - z0, k.mat('#3e362e', { rough: 1 }), 0, y, z1, { parent: g })
  // скаты кровли — светлее, с напуском
  const len = Math.hypot(w / 2, rise) + 0.4
  const ang = (Math.atan2(rise, w / 2) * 180) / Math.PI
  for (const s of [-1, 1]) {
    const r = k.box(len, 0.16, z1 - z0 + 0.3, k.mat('#5a564e', { rough: 0.8 }), 0, 0, 0, { parent: g })
    r.geometry.translate((s * len) / 2, 0, 0)
    r.position.set(s < 0 ? x1 + 0.2 : x0 - 0.2, y - 0.1, (z0 + z1) / 2)
    r.rotation.z = (s * ang * Math.PI) / 180
  }
  // печные трубы
  for (const cx of [x0 + w * 0.3, x0 + w * 0.72]) k.box(0.5, rise * 0.9, 0.5, k.mat('#6a5446', { rough: 1 }), cx, y + rise * 0.45, (z0 + z1) / 2)
  k.bake(g)
}

// ───────────── люди ─────────────

const STAND: Pose = { legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], sit: false, lean: 0, twist: 0, bow: 0 }
const HOLD: [number, number, number, number] = [80, -14, 40, -20]

function people(k: Kit, F: ReturnType<typeof furniture>, def: Scene3D): void {
  const tr = doll(k, TREUKHOV_HOME, -2.75, -1.25, STAND)
  const wife = doll(k, TREUKHOVA, -1.2, -0.6, STAND)
  k.talker('treukhov', tr)
  tr.root.visible = false
  wife.root.visible = false
  const s = TREUKHOV_HOME.h / 1.75
  F.held.visible = false
  tr.armR.c.add(F.saw)
  F.saw.position.set(0, -0.05 * s, 0.03)
  F.saw.rotation.set(0, Math.PI / 2, 0)
  let st = ''
  const TV: Record<string, View3D> = {
    desk: { at: [-2.6, 1.1, -1.5], w: 2.6, h: 1.7, pitch: 8 },
    shout: { at: [-2.0, 1.15, -1.0], w: 3.0, h: 1.9, pitch: 4 },
    plans: { at: [-2.4, 1.3, -1.0], w: 2.6, h: 1.7, pitch: 4 },
    saw: { at: [3.0, 1.0, 0.0], w: 2.6, h: 1.7, pitch: 8 },
    wash: { at: [1.4, 1.05, -1.5], w: 2.6, h: 1.7, pitch: 6 },
    books: { at: [-3.5, 1.15, -0.8], w: 2.4, h: 1.6, yaw: 30, pitch: 4 },
    write: { at: [-2.6, 1.05, -1.5], w: 2.4, h: 1.6, pitch: 10 },
    '': { at: [-2.0, 1.15, -1.0], w: 3.0, h: 1.9, pitch: 4 },
  }
  const apply = (f: Record<string, string>) => {
    const ns = f.tr ?? ''
    const v = TV[ns] ?? TV['']
    const tv = def.views.treukhov
    tv.at = [...v.at] as V3
    tv.w = v.w
    tv.h = v.h
    tv.yaw = v.yaw ?? 0
    tv.pitch = v.pitch ?? 4
    tr.root.visible = ns !== ''
    F.held.visible = ns === 'plans'
    F.saw.visible = ns === 'saw'
    F.paper.visible = ns === 'write' || ns === 'desk'
    F.letter.visible = ns === 'write'
    const ws = f.wife ?? ''
    wife.root.visible = ws !== ''
    if (ws === 'listen') wife.place(0.6, -0.9, -60).set({ ...STAND, sit: false, armL: ARMS.front, armR: ARMS.front, head: [10, 6, 0] })
    else if (ws) wife.place(-1.2, -0.6, -40).set({ sit: true, seat: 0.46, armL: ARMS.lap, armR: ARMS.lap, head: [-14, 4, 0] })
    if (ns === st) return
    st = ns
    switch (ns) {
      case 'desk':
        tr.place(-2.75, -1.25, 180).set({ sit: true, seat: 0.46, armL: [46, -10, 60, -20], armR: [46, -10, 60, -20], head: [0, 24, 0] })
        break
      case 'shout':
        tr.place(-2.2, -0.9, 120).set({ ...STAND, armR: [100, 10, 40, 0], armL: [40, 10, 40, 0], head: [10, -4, 0] })
        break
      case 'plans':
        tr.place(-2.3, -1.0, 100).set({ ...STAND, armL: HOLD, armR: HOLD, head: [0, 4, 0] })
        break
      case 'saw':
        tr.place(2.9, 0.6, 180).set({ ...STAND, bow: 22, armR: [50, 10, 30, 0], armL: [40, -20, 30, 0], head: [0, 20, 0] })
        break
      case 'wash':
        tr.place(2.0, -1.5, -110).set({ ...STAND, bow: 10, armR: [70, 6, 30, 0], armL: [30, -10, 40, 0], head: [-20, 6, 0] })
        break
      case 'books':
        tr.place(-3.4, -0.8, -80).set({ ...STAND, armR: [70, -6, 40, -10], armL: ARMS.down, head: [0, -6, 0] })
        break
      case 'write':
        tr.place(-2.75, -1.25, 180).set({ sit: true, seat: 0.46, armL: [40, -10, 60, -20], armR: [50, -14, 70, -30], head: [0, 26, 0] })
        break
    }
  }
  k.flagHooks.push(apply)
  const hand = new THREE.Vector3()
  k.anim((t) => {
    if (st === 'shout') {
      tr.v.armR0 = 100 + Math.sin(t * 4) * 30
      tr.v.armL0 = 40 + Math.sin(t * 3 + 1) * 20
      if (Math.sin(t * 2.5) > -0.3) tr.say(0.4)
    } else if (st === 'plans') {
      // лист — в руках, лицом к жене
      tr.armR.c.updateWorldMatrix(true, false)
      tr.armR.c.getWorldPosition(hand)
      F.held.position.set(hand.x - 0.45, hand.y + 0.05, hand.z + 0.15)
      F.held.rotation.set(0, (tr.v.turn - 90) * D2R + 0.5, 0)
      tr.v.headY = Math.sin(t * 0.8) * 16
    } else if (st === 'saw') {
      const q = Math.sin(t * 6)
      tr.v.armR0 = 50 + q * 22
      tr.v.armR2 = 30 - q * 20
      tr.v.bow = 22 + q * 3
    } else if (st === 'wash') {
      // крутит маховик стиральной машины
      F.drum.rotation.x = t * 3
      tr.v.armR0 = 70 + Math.sin(t * 3) * 20
      tr.v.armR1 = 6 + Math.cos(t * 3) * 10
      if (Math.sin(t * 1.8) > 0) tr.say(0.4)
    } else if (st === 'write') {
      tr.v.armR2 = 70 + Math.sin(t * 8) * 8
    }
    // люлька покачивается на пружине
    F.cradle.position.y = 0.85 + Math.sin(t * 2.1) * 0.03
    F.cradle.rotation.z = Math.sin(t * 1.05) * 0.02
  })
}

const times: Record<string, TimePreset> = {
  evening: {
    sky: ['#0c1424', '#1d2c44', '#3e4e64'],
    sun: { dir: [0.28, 0.5, 0.82], color: '#8ea6c8', power: 0.8 },
    hemi: { sky: '#6a7890', ground: '#3a2c22', power: 0.55 },
    fog: { color: '#1c2028', density: 0.004 },
    exposure: 1.5,
    sat: 0.46,
    lit: true,
    ink: '#0f0c0a',
    paper: '#efdfc4',
    vignette: 0.6,
  },
  night: {
    sky: ['#03060a', '#0a121a', '#18242e'],
    sun: { dir: [0.3, 0.5, 0.8], color: '#7a90b0', power: 0.5 },
    hemi: { sky: '#3a4a60', ground: '#1a1410', power: 0.45 },
    fog: { color: '#0c141a', density: 0.004 },
    exposure: 1.55,
    sat: 0.4,
    lit: true,
    ink: '#06080a',
    paper: '#e4d8c2',
    vignette: 0.66,
  },
}

const def: Scene3D = {
  id: 'treukhov',
  title: 'Квартира инженера Треухова',
  fov: 30,
  shadow: { center: [0, 1.3, -0.7], size: 5.4 },
  cast: [TREUKHOV_HOME, TREUKHOVA],
  defaultTime: 'evening',
  times,
  build(k) {
    const S = shell(k)
    const F = furniture(k)
    people(k, F, def)
    // лампа под абажуром над столом и лампочка в кухне
    const shade = k.lathe([[0.04, 0.0], [0.2, -0.12], [0.34, -0.26], [0.36, -0.3]], k.mat('#d8a860', { rough: 0.6, side: THREE.DoubleSide, emissive: '#d8a860', emissiveIntensity: 0.6 }), -2.0, H - 0.5, -1.3, {})
    rod(k, [-2.0, H, -1.3], [-2.0, H - 0.5, -1.3], 0.006, k.mat('#2a2826'))
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDisc('#ffd890'), transparent: true, opacity: 0.6, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }))
    glow.scale.set(1.2, 1.2, 1)
    glow.position.set(-2.0, H - 0.78, -1.3)
    k.root.add(glow)
    const main = k.lamp(-2.0, H - 0.75, -1.3, '#ffcf8a', 7, 7)
    const kit = k.lamp(2.6, H - 0.4, -1.0, '#ffd8a0', 4, 6)
    k.ball(0.05, k.glow('#fff0c8'), 2.6, H - 0.35, -1.0, { cast: false })
    const fill = k.lamp(0, 1.6, 2.4, '#ffc890', 3, 9, undefined)
    k.timed.push((time) => {
      S.sky.color.set(time === 'night' ? '#0a121a' : '#2a3a52')
      main.intensity = time === 'night' ? 5 : 7
      kit.intensity = time === 'night' ? 4.5 : 4
      fill.intensity = time === 'night' ? 2 : 3
      F.lampShade.material = k.mat('#3a5a3a', { rough: 0.5 })
      void shade
    })
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(def.hotspots)) k.ball(0.02, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
  },
  views: {
    wide: { at: [0, 1.3, -0.6], w: 9.4, h: 3.2, pitch: 4 },
    treukhov: { at: [-2.0, 1.15, -1.0], w: 3.0, h: 1.9, pitch: 4 },
    wife: { at: [-1.2, 0.95, -0.6], w: 2.2, h: 1.5, pitch: 6 },
    desk: { at: [-2.6, 0.95, -1.8], w: 2.0, h: 1.3, pitch: 24 },
    plans: { at: [-2.75, 0.82, -1.85], w: 1.2, h: 0.85, pitch: 62 },
    saw: { at: [3.2, 0.75, -0.3], w: 3.0, h: 1.9, pitch: 10 },
    cradle: { at: [-0.8, 1.1, -1.6], w: 1.5, h: 1.2, pitch: 12 },
    washer: { at: [1.6, 0.95, -1.8], w: 2.0, h: 1.4, pitch: 10 },
    books: { at: [-3.95, 1.0, -1.0], w: 1.6, h: 1.3, yaw: 35, pitch: 4 },
    paper: { at: [-2.4, 0.82, -1.8], w: 0.75, h: 0.55, pitch: 72 },
  },
  hotspots: {
    plans: [-2.75, 0.83, -1.85],
    cradle: [-0.8, 1.15, -1.6],
    books: [-3.8, 1.1, -1.0],
  },
}

export const treukhov3d: Scene3D = def
