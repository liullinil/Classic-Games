// Петровка у Петровского пассажа (глава XXI «Экзекуция») — в объёме.
// «Он выбежал на Петровку, направился к ближайшему асфальтовому чану и вступил в деловой разговор с
// беспризорными»; «Беспризорные стояли наготове у входа в аукцион»; «Беспрерывно блея и все время находясь в
// движении, незнакомец погрузил стул на извозчика и укатил. По его следам бежал беспризорный»; «Мало-помалу
// разошлись и разъехались все новые собственники стульев. За ними мчались несовершеннолетние агенты Остапа»;
// «Ушел и он сам. Ипполит Матвеевич боязливо следовал позади»; донесения: стулья «везли на тачке» в театр
// Колумба, мальчишка «стул донес» до Казарменного переулка.
//
// Улица идёт вдоль X; зритель — на ближнем тротуаре (+Z), смотрит на фасад пассажа (−Z). Фасад: высокая арка
// входа под вывеской «ПЕТРОВСКИЙ ПАССАЖ», в глубине — крытая галерея со стеклянным сводом; по сторонам — витрины
// (слева — «машиностроительная выставка» с паровозиком, гл. XXI), у арки — щит «АУКЦИОН ГЛАВНАУКИ». Наверху —
// два этажа окон. На ближнем тротуаре — асфальтовый чан на колёсах: огонь, дым, бочка со смолой, двое
// асфальтовых рабочих и беспризорные.
//
// Время: evening (по умолчанию; седьмой час весеннего вечера, низкое тёплое солнце) · dusk (сумерки, горят фонари).
// Флаги:
//   ostap = run (выбежал из пассажа к чану) | talk (деловой разговор) | in (вернулся в пассаж) | go (уходит по Петровке);
//   ipp   = follow («боязливо следовал позади»);
//   boys  = chan (у чана, по умолчанию) | talk (обступили Остапа) | door («наготове у входа в аукцион») |
//           chase (один бежит за извозчиком, прочие у входа) | go (разбегаются за покупателями);
//   lodz  = cab (незнакомец грузит стул на извозчика) | ride (укатил);
//   buyers = go — тачка с четырьмя стульями (в театр Колумба), покупатель пешком и мальчишка со стулом на голове.
// Виды: wide, passazh, vhod, vitrina, chan, talk, door, cab, ride, street, tachka, go; говорящие ostap, ipp, besp.

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Doll, type Pose } from '../../../src/stage3d/doll'
import { type Flags, type Kit } from '../../../src/stage3d/kit'
import { canvasTex, plaster, roofTin, signTex, softDisc, speckle, stains } from '../../../src/stage3d/textures'
import { IPPOLIT_BALD_HAT, IZNUR, OSTAP_DANDY } from './cast'
import { IZVOZCHIK16 } from './cast/ch16'
import { AGENTY, ASFALTCHIK, ASFALTCHIK2, POKUPATEL, TEATRAL } from './cast/ch21'
import { CAB_HORSE, cab, rollCab } from './parts/cab'
import { arch, rep, tm, turnTo } from './parts/cutaway'
import { chairMats, gambs } from './parts/gambs'
import { rect, rod, type P2 } from './parts/shapes'

const D2R = Math.PI / 180
const RED = '#c8321f'
const SERIF = "'Old Standard TT', Georgia, serif"
const SANS = "'Oswald Variable', 'Oswald', 'Arial Narrow', sans-serif"

// ───────────── размеры ─────────────

/** Мостовая, тротуары (верх — 0,15), фасад пассажа. */
const ROAD = { z0: -6.2, z1: -0.6 }
const WALK = 0.15
const FZ = -8.4
const FW = 26
const FH = 13.5
/** Арка входа (по X — середина 0). */
const ARCH = { w: 4.4, h: 7.0 }
/** Витрины первого этажа: середины по X. */
const SHOPS = [-9.6, -5.2, 5.2, 9.6]
/** Асфальтовый чан на ближнем тротуаре. */
const CHAN = { x: -5.0, z: 1.25 }
/** Извозчик у дальнего тротуара. */
const CAB0 = { x: 5.2, z: -5.25 }

const yAt = (z: number) => (z > ROAD.z1 || z < ROAD.z0 ? WALK : 0)

// ───────────── фактуры ─────────────

function cobbleTex(): THREE.CanvasTexture {
  return canvasTex('ptr-cobble', 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#4a4440'
    ctx.fillRect(0, 0, w, h)
    for (let y = 0; y < h; y += 22)
      for (let x = (y / 22) % 2 ? -12 : 0; x < w; x += 24) {
        const v = 90 + rnd() * 70
        ctx.fillStyle = `rgb(${v},${v * 0.96},${v * 0.9})`
        ctx.beginPath()
        ctx.ellipse(x + 12 + (rnd() - 0.5) * 4, y + 11, 10 + rnd() * 2, 8.5 + rnd() * 2, rnd(), 0, Math.PI * 2)
        ctx.fill()
      }
    stains(ctx, w, h, rnd, 12, 0.22, 0.2)
  })
}

function walkTex(): THREE.CanvasTexture {
  return canvasTex('ptr-walk', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#8a8478'
    ctx.fillRect(0, 0, w, h)
    for (let y = 0; y < h; y += 64)
      for (let x = (y / 64) % 2 ? -32 : 0; x < w; x += 64) {
        const v = 125 + rnd() * 30
        ctx.fillStyle = `rgb(${v},${v * 0.97},${v * 0.9})`
        ctx.fillRect(x + 2, y + 2, 60, 60)
      }
    stains(ctx, w, h, rnd, 8, 0.25, 0.2)
  })
}

/** Верхние этажи пассажа: два ряда высоких окон с наличниками, пилястры, тяги (рисунок на всю ширину фасада). */
function upperTex(): THREE.CanvasTexture {
  return canvasTex('ptr-upper', 1024, 384, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#d6cab0'
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 16, 0.14, 0.4)
    const cols = 13
    const cw = w / cols
    for (let f = 0; f < 2; f++) {
      const y0 = 30 + f * (h / 2 - 6)
      for (let c = 0; c < cols; c++) {
        if (c === 6) continue
        const x = c * cw
        ctx.fillStyle = 'rgba(250,244,230,0.9)'
        ctx.fillRect(x + cw * 0.2, y0, cw * 0.6, h * 0.36)
        ctx.fillStyle = rnd() < 0.2 ? '#5a5248' : '#2e3236'
        ctx.fillRect(x + cw * 0.26, y0 + 8, cw * 0.48, h * 0.36 - 16)
        ctx.fillStyle = 'rgba(250,244,230,0.9)'
        ctx.fillRect(x + cw * 0.49, y0 + 8, cw * 0.02, h * 0.36 - 16)
        ctx.fillRect(x + cw * 0.26, y0 + h * 0.13, cw * 0.48, 4)
        ctx.fillRect(x + cw * 0.16, y0 - 10, cw * 0.68, 8)
      }
      ctx.fillStyle = 'rgba(255,250,236,0.5)'
      ctx.fillRect(0, y0 + h * 0.4, w, 8)
    }
    // средняя ось — над аркой: часы и картуш
    ctx.fillStyle = 'rgba(250,244,230,0.92)'
    ctx.beginPath()
    ctx.arc(w / 2, h * 0.32, 34, 0, Math.PI * 2)
    ctx.fill()
    ctx.strokeStyle = '#2a241c'
    ctx.lineWidth = 3
    ctx.beginPath()
    ctx.arc(w / 2, h * 0.32, 28, 0, Math.PI * 2)
    ctx.moveTo(w / 2, h * 0.32)
    ctx.lineTo(w / 2, h * 0.32 - 20)
    ctx.moveTo(w / 2, h * 0.32)
    ctx.lineTo(w / 2 + 14, h * 0.32 + 4)
    ctx.stroke()
    speckle(ctx, w, h, rnd, 3000, 0.08)
  })
}

/** Фасад соседнего дома: окна рядами, вывеска лавки. */
function houseTex(key: string, base: string, floors: number, cols: number, shop: string, shopBg: string): THREE.CanvasTexture {
  return canvasTex('ptr-house-' + key, 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = base
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 14, 0.18, 0.35)
    const fh = h / (floors + 0.4)
    const cw = w / cols
    for (let f = 0; f < floors; f++) {
      const y0 = fh * 0.4 + f * fh
      for (let c = 0; c < cols; c++) {
        const x0 = c * cw
        if (f === floors - 1) {
          ctx.fillStyle = '#2a2a2c'
          ctx.fillRect(x0 + cw * 0.12, y0 + fh * 0.32, cw * 0.76, fh * 0.6)
          continue
        }
        ctx.fillStyle = 'rgba(250,244,230,0.85)'
        ctx.fillRect(x0 + cw * 0.22, y0 + fh * 0.12, cw * 0.56, fh * 0.66)
        ctx.fillStyle = '#2e3236'
        ctx.fillRect(x0 + cw * 0.27, y0 + fh * 0.17, cw * 0.46, fh * 0.56)
        ctx.fillStyle = 'rgba(250,244,230,0.9)'
        ctx.fillRect(x0 + cw * 0.495, y0 + fh * 0.17, cw * 0.025, fh * 0.56)
      }
    }
    const y = fh * 0.4 + (floors - 1) * fh + fh * 0.04
    ctx.fillStyle = shopBg
    ctx.fillRect(w * 0.06, y, w * 0.88, fh * 0.24)
    ctx.fillStyle = '#efe2c0'
    ctx.font = `700 ${Math.round(fh * 0.15)}px ${SERIF}`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(shop, w / 2, y + fh * 0.12)
    speckle(ctx, w, h, rnd, 3000, 0.1)
  })
}

/** Вечернее небо над крышами. */
function skyTex(): THREE.CanvasTexture {
  return canvasTex('ptr-sky', 256, 256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h)
    g.addColorStop(0, '#8a9eae')
    g.addColorStop(0.6, '#d8c8a8')
    g.addColorStop(1, '#f0d8a8')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
  })
}

// ───────────── материалы ─────────────

interface Mats {
  iron: THREE.Material
  white: THREE.Material
  wood: THREE.Material
  woodD: THREE.Material
  glass: THREE.Material
  dark: THREE.Material
  gilt: THREE.Material
}

function mats(k: Kit): Mats {
  return {
    iron: k.mat('#2a2826', { rough: 0.45, metal: 0.55 }),
    white: k.mat('#ece4d2', { rough: 0.85 }),
    wood: k.mat('#6a4a30', { rough: 0.7 }),
    woodD: k.mat('#3e2a1c', { rough: 0.7 }),
    glass: new THREE.MeshStandardMaterial({ color: '#c8d6d8', roughness: 0.05, metalness: 0.3, transparent: true, opacity: 0.3, depthWrite: false }),
    dark: k.mat('#1e1a16', { rough: 1 }),
    gilt: k.mat('#c9a24a', { rough: 0.32, metal: 0.82 }),
  }
}

// ───────────── улица и пассаж ─────────────

function street(k: Kit, M: Mats): void {
  const g = k.group()
  const len = 60
  const curb = k.mat('#8a8478', { rough: 0.9 })
  k.box(len, 0.06, ROAD.z1 - ROAD.z0, k.texN(cobbleTex(), 24, 2.4, { rough: 0.9 }), 0, -0.06, (ROAD.z0 + ROAD.z1) / 2, { parent: g, cast: false })
  k.box(len, WALK, 5.0, k.texN(walkTex(), 32, 2.6, { rough: 0.95 }), 0, 0, ROAD.z1 + 2.5, { parent: g, cast: false })
  k.box(len, WALK, ROAD.z0 - FZ, k.texN(walkTex(), 32, 1.2, { rough: 0.95 }), 0, 0, (ROAD.z0 + FZ) / 2, { parent: g, cast: false })
  for (const z of [ROAD.z0, ROAD.z1]) k.box(len, WALK + 0.02, 0.14, curb, 0, -0.02, z, { parent: g })
  // фонари вдоль ближнего тротуара (электрические, на чугунных столбах)
  for (const x of [-11.5, 6.6, 15.5]) {
    k.cyl(0.07, 0.12, 4.6, M.iron, x, WALK, ROAD.z1 + 0.35, { parent: g, seg: 8 })
    k.box(0.9, 0.05, 0.05, M.iron, x + 0.4, WALK + 4.5, ROAD.z1 + 0.35, { parent: g })
    k.lathe([[0.001, 0.0], [0.24, 0.0], [0.08, 0.2], [0.001, 0.24]], M.iron, x + 0.8, WALK + 4.28, ROAD.z1 + 0.35, { parent: g })
  }
  // тумба с афишами
  k.cyl(0.55, 0.55, 2.5, k.mat('#d8ccb0', { rough: 0.9 }), -9.4, WALK, 1.9, { parent: g, seg: 14 })
  k.cyl(0.0, 0.65, 0.45, k.mat('#4a6a52', { rough: 0.6, metal: 0.2 }), -9.4, WALK + 2.5, 1.9, { parent: g, seg: 14 })
  const afisha = canvasTex('ptr-afisha', 192, 128, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#e8dcc0'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = RED
    ctx.fillRect(0, 0, w, 34)
    ctx.fillStyle = '#efe2c0'
    ctx.font = `700 24px ${SANS}`
    ctx.textAlign = 'center'
    ctx.fillText('ТЕАТР КОЛУМБА', w / 2, 26)
    ctx.fillStyle = '#1c1915'
    ctx.font = `700 20px ${SERIF}`
    ctx.fillText('«ЖЕНИТЬБА»', w / 2, 70)
    ctx.font = `16px ${SERIF}`
    ctx.fillText('Н. В. Гоголя', w / 2, 98)
    stains(ctx, w, h, rnd, 5, 0.15, 0.3)
  })
  k.plane(1.1, 0.74, k.mat('#ffffff', { map: afisha, rough: 0.9 }), -9.4, WALK + 1.6, 1.9 + 0.56, { parent: g })
  k.bake(g)
}

function passage(k: Kit, M: Mats): void {
  const g = k.group()
  // фасад: одна плита с проёмами арки и витрин; верх — рисунок окон
  const holes: P2[][] = [arch(FW / 2 - ARCH.w / 2, WALK, ARCH.w, ARCH.h)]
  for (const x of SHOPS) holes.push(rect(FW / 2 + x - 1.6, 0.75, 3.2, 3.5))
  const wallM = tm(k, rep(plaster('#d6cab0', { worn: 0.35, key: 'ptr-facade' }), 0.25), { rough: 0.9 })
  k.extrude(rect(0, 0, FW, FH), 0.6, wallM, -FW / 2, 0, FZ, { parent: g, holes })
  k.plane(FW - 0.4, FH - 5.6, k.mat('#ffffff', { map: upperTex(), rough: 0.9 }), 0, 5.6 + (FH - 5.6) / 2, FZ + 0.012, { parent: g })
  // карнизы, тяга над первым этажом, цоколь
  k.box(FW + 0.6, 0.3, 0.5, M.white, 0, FH, FZ + 0.1, { parent: g })
  k.box(FW + 0.2, 0.22, 0.3, M.white, 0, 5.3, FZ + 0.12, { parent: g })
  k.box(FW, 0.55, 0.1, k.mat('#8a7e6a', { rough: 0.9 }), 0, 0, FZ + 0.05, { parent: g })
  // корпус за фасадом (за метровой пазухой витрин; над галереей — только верх) и крыша
  const corps = k.mat('#b8ac94', { rough: 0.95 })
  for (const s of [-1, 1]) k.box(FW / 2 - 2.4, FH, 9, corps, s * (FW / 4 + 1.2), 0, FZ - 1.6 - 4.5, { parent: g })
  k.box(4.8, FH - 8.2, 9, corps, 0, 8.2, FZ - 1.6 - 4.5, { parent: g })
  k.box(FW + 0.4, 0.2, 10.6, k.texN(roofTin('#4f5a4c'), 4, 2, { rough: 0.7, metal: 0.3 }), 0, FH + 0.3, FZ - 5.3, { parent: g })
  // витрины: тёмная глубина, рама, стекло; вывески над ними
  const shopNames = ['ГАЛАНТЕРЕЯ', 'МАШИНОСТРОИТЕЛЬНАЯ ВЫСТАВКА', 'ЧАСЫ · ЗОЛОТО', 'ПАРФЮМЕРИЯ']
  SHOPS.forEach((x, i) => {
    k.box(3.2, 3.5, 0.9, M.dark, x, 0.75, FZ - 1.05, { parent: g, cast: false })
    k.box(3.3, 0.12, 0.12, M.woodD, x, 0.7, FZ + 0.06, { parent: g })
    k.box(3.3, 0.12, 0.12, M.woodD, x, 4.2, FZ + 0.06, { parent: g })
    for (const s of [-1, 0, 1]) k.box(0.1, 3.5, 0.1, M.woodD, x + s * 1.6, 0.75, FZ + 0.06, { parent: g })
    const st = signTex('ptr-shop' + i, 6, 0.8, [{ text: shopNames[i], size: 0.36, color: '#e2c46a', ls: 0.1 }], { bg: '#1e2a26', worn: 0.25 })
    k.plane(3.2, 0.42, k.mat('#ffffff', { map: st, rough: 0.5 }), x, 4.62, FZ + 0.03, { parent: g })
  })
  // в витрине выставки — паровозик (тот же, что в лавке, гл. XXI)
  const loco = k.group(-5.2, 0.75, FZ - 0.7, { parent: g, ry: 90 })
  const green = k.mat('#2e4a3a', { rough: 0.35, metal: 0.2 })
  k.box(0.5, 0.1, 1.6, M.woodD, 0, 0, 0, { parent: loco })
  const boiler = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.9, 14), green)
  boiler.rotation.x = Math.PI / 2
  boiler.position.set(0, 0.42, 0.15)
  loco.add(boiler)
  k.box(0.46, 0.55, 0.42, green, 0, 0.12, -0.5, { parent: loco })
  k.cyl(0.05, 0.08, 0.3, M.iron, 0, 0.6, 0.48, { parent: loco, seg: 8 })
  for (const z of [-0.5, 0.0, 0.45]) for (const s of [-1, 1]) k.cyl(0.14, 0.14, 0.04, k.mat('#8a2a1e', { rough: 0.5 }), s * 0.22, 0.24, z, { parent: loco, rz: 90, seg: 12 })
  // вывеска пассажа над аркой; щит аукциона у арки
  const big = signTex('ptr-passazh', 10, 1.2, [{ text: 'ПЕТРОВСКИЙ ПАССАЖ', size: 0.66, color: '#e9dcb4', ls: 0.18, serif: true }], { bg: '#2a2620', border: '#c9a24a', worn: 0.25 })
  k.plane(7.6, 0.92, k.mat('#ffffff', { map: big, rough: 0.5 }), 0, 7.95, FZ + 0.03, { parent: g })
  const auc = signTex('ptr-auc', 3.4, 2.0, [
    { text: 'АУКЦИОН', size: 0.48, color: '#e9dcb4', ls: 0.14, serif: true },
    { text: 'ГЛАВНАУКИ', size: 0.4, color: '#e9dcb4', ls: 0.14, serif: true },
    { text: 'торг с 5 час. веч.', size: 0.24, color: '#e2c46a', serif: true, italic: true, weight: 400 },
  ], { bg: '#5a1a14', border: '#c9a24a', worn: 0.2 })
  k.box(1.72, 1.02, 0.05, M.woodD, 2.95, 2.0, FZ + 0.03, { parent: g })
  k.plane(1.6, 0.94, k.mat('#ffffff', { map: auc, rough: 0.5 }), 2.95, 2.51, FZ + 0.062, { parent: g })
  // полотнище выставки слева от арки
  const vy = signTex('ptr-vyst', 2.4, 3.6, [
    { text: 'МАШИНО-', size: 0.34, color: '#1c1915', ls: 0.08 },
    { text: 'СТРОИТЕЛЬНАЯ', size: 0.28, color: '#1c1915', ls: 0.06 },
    { text: 'ВЫСТАВКА', size: 0.34, color: RED, ls: 0.08 },
    { text: 'вход свободный', size: 0.2, color: '#3a3028', serif: true, italic: true, weight: 400 },
  ], { bg: '#e8dcc0', worn: 0.3 })
  k.plane(1.3, 1.95, k.mat('#ffffff', { map: vy, rough: 0.8, side: THREE.DoubleSide }), -2.95, 3.0, FZ + 0.05, { parent: g })
  for (const s of [-1, 1]) rod(k, [-2.95 + s * 0.65, 4.0, FZ + 0.05], [-2.95 + s * 0.65, 4.2, FZ + 0.08], 0.01, M.iron, g, 4)
  // галерея за аркой: плиточный пол, лавки по сторонам, стеклянный свод, фонари
  const tiles = canvasTex('ptr-tiles', 256, 256, (ctx, w, h, rnd) => {
    const s = 64
    for (let y = 0; y < h; y += s)
      for (let x = 0; x < w; x += s) {
        const kk = ((x + y) / s) % 2 ? 0.62 : 0.86
        ctx.fillStyle = `rgb(${Math.round(220 * kk)},${Math.round(214 * kk)},${Math.round(200 * kk)})`
        ctx.fillRect(x, y, s, s)
      }
    stains(ctx, w, h, rnd, 8, 0.14, 0.5)
  })
  const gw = ARCH.w
  k.box(gw, 0.05, 12.6, k.texN(tiles, 3, 9, { rough: 0.5 }), 0, WALK - 0.05, FZ - 6.3, { parent: g, cast: false })
  for (const s of [-1, 1]) {
    k.box(0.2, 8.0, 12, k.mat('#d8ceb4', { rough: 0.9 }), s * (gw / 2 + 0.1), 0, FZ - 6.6, { parent: g })
    for (let i = 0; i < 4; i++) {
      const zz = FZ - 2.2 - i * 2.8
      k.box(0.05, 2.4, 2.0, k.mat('#3a4446', { rough: 0.3 }), s * (gw / 2 - 0.03), 0.6, zz, { parent: g, cast: false })
      k.box(0.06, 0.4, 2.0, k.mat('#1e2a26', { rough: 0.6 }), s * (gw / 2 - 0.04), 3.1, zz, { parent: g, cast: false })
    }
  }
  k.box(gw + 0.4, 0.1, 12, k.mat('#e8f0ee', { rough: 0.2, emissive: '#6a6a5a' }), 0, 8.0, FZ - 6.6, { parent: g, cast: false })
  k.box(gw + 0.4, 6, 0.2, k.mat('#c8bca4', { rough: 0.9 }), 0, 0, FZ - 12.6, { parent: g })
  k.bake(g)
  for (const z of [FZ - 2.5, FZ - 6.5, FZ - 10.5]) {
    rod(k, [0, 8.0, z], [0, 5.2, z], 0.012, M.iron)
    k.ball(0.16, k.mat('#f2ead2', { rough: 0.2, emissive: '#5a4a30' }), 0, 5.05, z, { cast: false })
  }
}

/** Соседние дома и вечернее небо. */
function neighbors(k: Kit): void {
  const g = k.group()
  const roof = k.texN(roofTin('#5a4a3e'), 3, 2, { rough: 0.7, metal: 0.3 })
  const list: [number, number, number, string, string, string][] = [
    [-20.5, 15, 11, '#c8b48a', 'МОССЕЛЬПРОМ', '#7a2a20'],
    [20.5, 15, 10, '#bcb4a4', 'КНИГИ · ЖУРНАЛЫ', '#2a3a2e'],
  ]
  list.forEach(([x, w, h, base, shop, bg], i) => {
    const fac = k.mat('#ffffff', { map: houseTex('n' + i, base, 3, 5, shop, bg), rough: 0.95 })
    k.box(w, h, 9, fac, x, 0, FZ - 4.5, { parent: g })
    k.box(w + 0.3, 0.25, 9.3, k.mat('#ddd2bc', { rough: 0.9 }), x, h, FZ - 4.5, { parent: g })
    const r = k.box(w + 0.1, 0.12, 5.6, roof, x, h + 0.25, FZ - 5.6, { parent: g })
    r.rotation.x = 0.22
  })
  k.plane(140, 50, k.glow('#ffffff', 1, skyTex()), 0, 20, -45, { parent: g })
  k.bake(g)
}

// ───────────── асфальтовый чан ─────────────

interface Chan {
  smoke: THREE.Sprite[]
  fire: THREE.Mesh
  light: THREE.PointLight
}

function chan(k: Kit, M: Mats): Chan {
  const g = k.group(CHAN.x, WALK, CHAN.z)
  const iron = k.mat('#1e1c1a', { rough: 0.5, metal: 0.5 })
  k.box(1.6, 0.7, 1.0, iron, 0, 0.35, 0, { parent: g })
  for (const s of [-1, 1]) for (const sx of [-0.6, 0.6]) k.cyl(0.3, 0.3, 0.08, k.mat('#2a2622', { rough: 0.6 }), sx, 0.3, s * 0.55, { parent: g, rx: 90, seg: 12 })
  k.cyl(0.62, 0.5, 0.65, iron, 0, 1.05, 0, { parent: g, seg: 16 })
  k.cyl(0.6, 0.6, 0.02, k.mat('#0a0908', { rough: 0.2, metal: 0.3 }), 0, 1.66, 0, { parent: g, seg: 16 })
  k.cyl(0.1, 0.1, 1.6, iron, -0.55, 1.0, -0.3, { parent: g, seg: 8 })
  rod(k, [0.6, 1.5, 0], [1.3, 2.3, 0.2], 0.03, M.wood, g, 5)
  const fire = k.box(0.9, 0.22, 0.02, k.glow('#ff8a3a', 0.9), 0, 0.42, 0.51, { parent: g, cast: false })
  const light = new THREE.PointLight('#ff9a50', 2.4, 4.5, 1.6)
  light.position.set(CHAN.x, 0.9, CHAN.z + 0.8)
  k.root.add(light)
  // свежий асфальт заплатой, бочка со смолой
  k.box(4.4, 0.012, 1.4, k.mat('#141210', { rough: 0.35 }), 2.9, 0.0, -0.4, { parent: g, cast: false })
  k.cyl(0.32, 0.3, 0.85, k.mat('#2a2622', { rough: 0.6 }), -1.4, 0, -0.5, { parent: g })
  const smoke: THREE.Sprite[] = []
  for (let j = 0; j < 9; j++) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDisc('#5a5450'), transparent: true, opacity: 0.4, depthWrite: false }))
    k.root.add(s)
    smoke.push(s)
  }
  return { smoke, fire, light }
}

// ───────────── тачка и стулья ─────────────

/** Стул Гамбса — одна слитая копия, расставляется клонами (сетки общие). */
function chairTemplate(k: Kit): THREE.Group {
  const t = k.group()
  gambs(k, t, chairMats(k))
  k.bake(t)
  t.removeFromParent()
  return t
}

function tachka(k: Kit, M: Mats, chair: THREE.Group): THREE.Group {
  const g = k.group()
  const wood = k.mat('#7a5a3a', { rough: 0.8 })
  k.box(1.1, 0.08, 0.8, wood, 0, 0.42, 0, { parent: g })
  for (const s of [-1, 1]) k.box(1.1, 0.25, 0.04, wood, 0, 0.5, s * 0.4, { parent: g })
  k.box(0.04, 0.25, 0.8, wood, 0.55, 0.5, 0, { parent: g })
  const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.04, 6, 16), M.iron)
  wheel.position.set(0.75, 0.26, 0)
  g.add(wheel)
  for (const s of [-1, 1]) {
    rod(k, [0.75, 0.26, s * 0.2], [-0.4, 0.5, s * 0.36], 0.025, M.woodD, g, 5)
    rod(k, [-0.4, 0.5, s * 0.36], [-1.05, 0.72, s * 0.34], 0.025, M.woodD, g, 5)
    rod(k, [-0.35, 0.45, s * 0.3], [-0.35, 0.0, s * 0.3], 0.02, M.woodD, g, 4)
  }
  // четыре стула: два стоят, два сверху вверх ногами
  const put = (x: number, y: number, z: number, ry: number, flip: boolean) => {
    const c = chair.clone()
    c.position.set(x, y, z)
    c.rotation.set(0, ry * D2R, flip ? Math.PI : 0)
    g.add(c)
  }
  put(-0.22, 0.46, 0.0, 90, false)
  put(0.28, 0.46, 0.0, -90, false)
  put(-0.2, 1.44, 0.0, 90, true)
  put(0.3, 1.44, 0.0, -90, true)
  return g
}

// ───────────── люди ─────────────

type Spot = { x: number; z: number; turn: number; pose?: Pose; path?: P2[]; speed?: number; delay?: number; frame?: View3D }
const STAND: Pose = { sit: false, lean: 0, twist: 0, bow: 0, head: [0, 0, 0], armL: ARMS.down, armR: ARMS.down }
const at = (x: number, z: number, turn: number, pose: Pose = {}, more: Partial<Spot> = {}): Spot => ({ x, z, turn, pose, ...more })

const TALK_F: View3D = { at: [-3.4, 1.05, 1.05], w: 4.0, h: 3.1, yaw: 10, pitch: 12 }
const GO_F: View3D = { at: [-5.0, 1.2, 1.0], w: 7.0, h: 4.4, pitch: 6 }

const OSTAP_AT: Record<string, Spot> = {
  run: at(-2.9, 0.95, -95, { armL: ARMS.back, armR: [60, -10, 40, -10] }, { path: [[0.2, FZ + 0.3], [-1.4, -3.4]], speed: 2.4, frame: TALK_F }),
  talk: at(-2.9, 0.95, -95, { bow: 8, armL: [50, -20, 60, -20], armR: [80, -10, 50, -20], head: [0, 8, 0] }, { frame: TALK_F }),
  in: at(0.3, FZ - 1.4, 180, {}, { path: [[-2.9, 0.95], [-1.0, -3.4], [0.3, FZ + 0.4]], speed: 2.0, frame: { at: [0, 2.2, -6.8], w: 7.4, h: 5.0, pitch: 5 } }),
  go: at(-9.5, 1.1, -90, { armL: ARMS.back, armR: ARMS.back }, { path: [[1.0, FZ + 0.6], [0.0, -3.0], [-1.5, 1.1]], speed: 1.25, frame: GO_F }),
}
const IPP_AT: Record<string, Spot> = {
  follow: at(-6.6, 1.25, -90, { bow: 10, armL: ARMS.down, armR: ARMS.down, head: [0, 12, 0] }, { path: [[0.6, FZ + 0.4], [0.6, -3.0], [-0.6, 1.25]], speed: 0.95, delay: 2.2, frame: GO_F }),
}

/** Беспризорные: у чана; вокруг Остапа; у входа в аукцион. Номер — по порядку донесений (AGENTY). */
const BOYS: Record<string, [number, number, number, Pose][]> = {
  chan: [
    [-6.35, 1.85, 60, { sit: true, seat: 0.28, bow: 16, armL: ARMS.lap, armR: ARMS.lap, head: [0, -14, 0] }],
    [-3.7, 2.0, -60, { sit: true, seat: 0.3, bow: 14, armL: [40, -10, 60, -20], armR: ARMS.lap, head: [0, -18, 0] }],
    [-5.0, 2.35, 180, { squat: true, armL: [50, -10, 40, 0], armR: [50, 10, 40, 0], head: [0, -10, 0] }],
    [-6.1, 0.3, 40, { armL: ARMS.back, armR: ARMS.back, head: [0, -6, 0] }],
    [-3.9, 0.25, -30, { armL: ARMS.back, armR: [40, -10, 70, -30] }],
    [-6.9, 1.1, 90, { armL: ARMS.front, armR: ARMS.front, head: [0, -10, 0] }],
  ],
  talk: [
    [-3.85, 0.2, 0, { armL: ARMS.back, armR: ARMS.back }],
    [-3.75, 1.85, 0, { armL: [40, -10, 70, -30], armR: ARMS.down }],
    [-3.2, 2.3, 0, { armL: ARMS.back, armR: ARMS.back, head: [0, -4, 0] }],
    [-3.95, 1.05, 0, { armL: ARMS.down, armR: [60, -10, 40, 0] }],
    [-2.5, 2.15, 0, { armL: ARMS.back, armR: ARMS.back }],
    [-3.05, -0.2, 0, { armL: ARMS.front, armR: ARMS.front }],
  ],
  door: [
    [2.6, -7.05, 0, { armL: ARMS.back, armR: ARMS.back }],
    [3.2, -7.6, 0, { armL: ARMS.down, armR: [40, -10, 70, -30] }],
    [3.75, -7.0, 0, { armL: ARMS.back, armR: ARMS.back }],
    [4.3, -7.55, 0, { armL: ARMS.front, armR: ARMS.front }],
    [2.9, -6.6, 0, { armL: ARMS.down, armR: ARMS.down }],
    [4.75, -6.95, 0, { armL: ARMS.back, armR: ARMS.back }],
  ],
}
/** Куда разбегаются агенты за покупателями (из положения у входа). */
const RUN_OFF: P2[] = [
  [16, -6.8],
  [16, -5.0],
  [16, -4.2],
  [-16, -2.0],
  [16, -7.4],
  [-16, -7.2],
]

function people(k: Kit, P: { views: Record<string, View3D>; chair: THREE.Group; tachka: THREE.Group }): void {
  const ostap = doll(k, OSTAP_DANDY, 0, FZ - 1, { ...STAND })
  const ipp = doll(k, IPPOLIT_BALD_HAT, 0, FZ - 1, { ...STAND })
  k.talker('ostap', ostap)
  k.talker('ipp', ipp)
  ostap.root.visible = ipp.root.visible = false
  // асфальтовые рабочие: один мешает смолу веслом, другой с трамбовкой
  const w1 = doll(k, ASFALTCHIK, CHAN.x + 0.95, CHAN.z - 0.45, { ...STAND, turn: -70, bow: 14, armL: [70, -10, 40, -20], armR: [80, 10, 50, -20] })
  const w2 = doll(k, ASFALTCHIK2, CHAN.x + 3.2, CHAN.z - 0.9, { ...STAND, turn: -40, bow: 10, armL: [50, -6, 60, -20], armR: [50, 6, 60, -20] })
  for (const d of [w1, w2]) d.root.position.y = WALK
  const paddle = k.group(0, -0.04, 0.05, { parent: w1.armR.c })
  rod(k, [0, 0, 0], [0, -1.1, 0.5], 0.02, k.mat('#5a4430', { rough: 0.7 }), paddle, 5)
  const ram = k.group(0, -0.05, 0.08, { parent: w2.armR.c })
  rod(k, [0, 0.2, 0], [0, -0.9, 0.1], 0.02, k.mat('#5a4430', { rough: 0.7 }), ram, 5)
  k.box(0.22, 0.12, 0.22, k.mat('#2a2622', { rough: 0.6, metal: 0.4 }), 0, -1.0, 0.1, { parent: ram })
  // беспризорные
  const boys = AGENTY.map((look, i) => {
    const [x, z, turn, pose] = BOYS.chan[i]
    const d = doll(k, look, x, z, { ...STAND, ...pose, turn })
    d.root.position.y = WALK
    return d
  })
  k.talker('besp', boys[1])
  // мальчишка, донёсший стул до Казарменного переулка, — несёт его перед собой, обхватив за спинку
  const headChair = P.chair.clone()
  headChair.scale.setScalar(0.8)
  headChair.position.set(0, -0.62, 0.3)
  headChair.rotation.set(0, Math.PI, 0)
  boys[4].torso.add(headChair)
  headChair.visible = false
  // извозчик и незнакомец
  const C = cab(k, CAB0.x, CAB0.z, 0)
  const izv = doll(k, IZVOZCHIK16, C.box[0], C.box[2], { sit: true, seat: C.boxY, turn: 90, armL: [40, -6, 50, -10], armR: [40, -6, 50, -10], head: [0, 6, 0] }, { parent: C.root })
  izv.life = 0.6
  const lodz = doll(k, IZNUR, 4.5, -4.2, { ...STAND, turn: 180 })
  lodz.root.position.y = 0
  lodz.root.visible = false
  k.talker('lodz', lodz)
  const lodzRide = doll(k, IZNUR, C.seatNear[0], C.seatNear[2], { sit: true, seat: C.seatY, turn: 90, armL: [60, -30, 40, 0], armR: [80, 30, 40, 0] }, { parent: C.root })
  lodzRide.root.visible = false
  const cabChair = P.chair.clone()
  cabChair.position.set(-0.62, 1.12, -0.18)
  cabChair.rotation.set(-0.15, Math.PI / 2, 0)
  C.root.add(cabChair)
  cabChair.visible = false
  // тачка: двое рабочих театра Колумба; покупатель, что «пешком шли» до Казарменного
  const T = P.tachka
  T.visible = false
  const t1 = doll(k, TEATRAL, 0, 0, { ...STAND, bow: 14, armL: [40, -14, 20, 0], armR: [40, 14, 20, 0] })
  const t2 = doll(k, TEATRAL, 0, 0, { ...STAND, armL: [60, -10, 50, -20], armR: ARMS.down })
  const pok = doll(k, POKUPATEL, 0, 0, { ...STAND, armL: ARMS.back, armR: ARMS.down })
  for (const d of [t1, t2, pok]) {
    d.root.position.y = WALK
    d.root.visible = false
  }

  // ── маршруты: покадровый обход точек ──
  type Route = { d: Doll; pts: P2[]; i: number; speed: number; delay: number; issued: boolean; done: () => void }
  const routes = new Map<Doll, Route>()
  const route = (d: Doll, pts: P2[], speed: number, delay: number, done: () => void) => routes.set(d, { d, pts, i: 0, speed, delay, issued: false, done })
  const S = new Map<Doll, string>()
  const go = (d: Doll, table: Record<string, Spot>, key: string | undefined, id: string) => {
    const k2 = key && table[key] ? key : ''
    if ((S.get(d) ?? '?') === k2) return
    S.set(d, k2)
    routes.delete(d)
    const sp = k2 ? table[k2] : null
    if (!sp) {
      d.root.visible = false
      return
    }
    d.root.visible = true
    if (sp.frame) P.views[id] = sp.frame
    const pose = { ...STAND, ...(sp.pose ?? {}) }
    const arrive = () => void d.pose({ ...pose, turn: sp.turn }, 0.5)
    if (sp.path) {
      const p0 = sp.path[0]
      const p1 = sp.path[1] ?? [sp.x, sp.z]
      d.place(p0[0], p0[1], turnTo(p0[0], p0[1], p1[0], p1[1])).set({ ...STAND, turn: turnTo(p0[0], p0[1], p1[0], p1[1]) })
      route(d, [...sp.path.slice(1), [sp.x, sp.z]], sp.speed ?? 1.2, sp.delay ?? 0, arrive)
    } else d.place(sp.x, sp.z, sp.turn).set({ ...pose, turn: sp.turn })
  }
  let boysKey = '?'
  const placeBoys = (key: string) => {
    if (key === boysKey) return
    const prev = boysKey
    boysKey = key
    const tab = BOYS[key] ?? BOYS.chan
    boys.forEach((d, i) => {
      routes.delete(d)
      d.root.visible = true
      const [x, z, turn0, pose] = tab[i]
      // к Остапу и к арке — лицом; у чана — как сидят
      const turn = key === 'talk' ? turnTo(x, z, -2.9, 0.95) : key === 'door' ? turnTo(x, z, 0, FZ) : turn0
      // к чану — по местам; «наготове у входа» — уже стоят (прошло пять минут)
      if (prev === '?' || prev === '' || key === 'chan' || key === 'door') d.place(x, z, turn).set({ ...STAND, ...pose, turn })
      else {
        d.set({ ...STAND, turn: turnTo(d.root.position.x, d.root.position.z, x, z) })
        route(d, [[x, z]], 1.6 + (i % 3) * 0.2, i * 0.15, () => void d.pose({ ...STAND, ...pose, turn }, 0.4))
      }
    })
  }
  const runOff = (i: number) => {
    const d = boys[i]
    if (routes.has(d)) return
    d.set({ ...STAND, bow: 14, armL: [40, -10, 60, -20], armR: [40, 10, 60, -20] })
    route(d, [RUN_OFF[i]], 3.0, (i % 3) * 0.3, () => void (d.root.visible = false))
  }

  // ── флаги ──
  let cabMode = ''
  let cabT = 0
  let buyers = false
  let buyT = 0
  k.flagHooks.push((f: Flags) => {
    go(ostap, OSTAP_AT, f.ostap, 'ostap')
    go(ipp, IPP_AT, f.ipp, 'ipp')
    const bk = f.boys ?? 'chan'
    if (bk === 'chan' || bk === 'talk' || bk === 'door') placeBoys(bk)
    else {
      if (boysKey === '?' || boysKey === 'chan' || boysKey === 'talk') placeBoys('door')
      boysKey = bk
      if (bk === 'chase') runOff(2)
      if (bk === 'go') boys.forEach((_, i) => i !== 4 && runOff(i))
    }
    // незнакомец и извозчик
    const lm = f.lodz ?? ''
    if (lm !== cabMode) {
      cabMode = lm
      cabT = 0
    }
    lodz.root.visible = lm === 'cab'
    lodzRide.root.visible = lm === 'ride'
    cabChair.visible = lm === 'cab' || lm === 'ride'
    if (lm !== 'ride') {
      C.root.position.set(CAB0.x, 0, CAB0.z)
      rollCab(C, 0, 0)
    }
    // покупатели расходятся
    const bg = f.buyers === 'go'
    if (bg && !buyers) buyT = 0
    buyers = bg
    T.visible = t1.root.visible = t2.root.visible = pok.root.visible = bg
    headChair.visible = bg
    if (bg) {
      routes.delete(boys[4])
      boys[4].root.visible = true
    }
    P.views.besp = { at: [boys[1].root.position.x, 1.0, boys[1].root.position.z], w: 2.4, h: 2.0, pitch: 8 }
  })

  // ── покадрово ──
  k.anim((t, dt) => {
    // маршруты
    for (const [d, r] of routes) {
      if (r.delay > 0) {
        r.delay -= dt
        continue
      }
      const [x, z] = r.pts[r.i]
      if (!r.issued) {
        r.issued = true
        void d.walkTo(x, z, r.speed)
        continue
      }
      if (Math.hypot(x - d.root.position.x, z - d.root.position.z) < 0.03) {
        r.i++
        if (r.i >= r.pts.length) {
          routes.delete(d)
          r.done()
          continue
        }
        void d.walkTo(r.pts[r.i][0], r.pts[r.i][1], r.speed)
      }
    }
    // кто на тротуаре — тот выше мостовой
    for (const d of [ostap, ipp, ...boys]) if (d.root.visible) d.root.position.y = yAt(d.root.position.z)
    // Остап говорит с беспризорными — жестикулирует
    if (S.get(ostap) === 'talk') {
      ostap.v.armR0 = 70 + Math.sin(t * 2.3) * 22
      ostap.v.headY = Math.sin(t * 0.8) * 25
    }
    // беспризорные у чана вдыхают дым; у входа — переминаются
    boys.forEach((d, i) => {
      if (routes.has(d)) return
      if (boysKey === 'chan') d.v.headX = -14 + Math.sin(t * 0.8 + i * 2) * 6
      else d.v.headY = Math.sin(t * 0.6 + i * 1.7) * 14
    })
    // рабочие: мешают смолу, трамбуют
    w1.v.armR0 = 80 + Math.sin(t * 1.6) * 16
    w1.v.armL0 = 70 + Math.sin(t * 1.6) * 16
    w2.v.bow = 10 + Math.abs(Math.sin(t * 2.2)) * 12
    // незнакомец прыгает у пролётки; пролётка укатывает
    if (cabMode === 'cab') {
      lodz.root.position.y = Math.abs(Math.sin(t * 7.5)) * 0.07
      lodz.v.armR0 = 70 + Math.sin(t * 5) * 50
      lodz.v.armL0 = 60 + Math.sin(t * 5 + 2) * 40
      lodz.v.twist = Math.sin(t * 2.5) * 14
    }
    if (cabMode === 'ride') {
      cabT += dt
      const d = Math.min(26, cabT * cabT * 0.35)
      C.root.position.set(CAB0.x + d, 0, CAB0.z)
      rollCab(C, d, cabT < 9 ? 1 : 0)
      lodzRide.v.armR0 = 80 + Math.sin(t * 5) * 40
    }
    // тачка с четырьмя стульями — налево; покупатель с мальчишкой — направо
    if (buyers) {
      buyT += dt
      const tx = 1.2 - Math.min(18, buyT * 1.0)
      T.position.set(tx, WALK, -7.15)
      T.rotation.y = Math.PI
      t1.root.position.set(tx + 1.35, WALK, -7.15)
      t1.v.turn = -90
      t2.root.position.set(tx + 0.3, WALK, -7.75)
      t2.v.turn = -90
      const px = 1.6 + Math.min(16, buyT * 1.1)
      pok.root.position.set(px, WALK, -6.85)
      pok.v.turn = 90
      boys[4].root.position.set(px - 1.0, WALK, -6.75)
      boys[4].v.turn = 90
      boys[4].v.armL0 = boys[4].v.armR0 = 52
      boys[4].v.armL2 = boys[4].v.armR2 = 50
      for (const [d, ph] of [
        [t1, 0],
        [t2, 1],
        [pok, 2],
        [boys[4], 3],
      ] as [Doll, number][]) {
        d.v.legL0 = Math.sin(t * 7 + ph) * 22
        d.v.legR0 = -Math.sin(t * 7 + ph) * 22
      }
    }
  })
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  // седьмой час весеннего вечера: низкое тёплое солнце слева, длинные тени
  evening: {
    sky: ['#7a8ea0', '#c8bca0', '#f0d4a0'],
    sun: { dir: [-0.62, 0.42, 0.66], color: '#ffd09a', power: 2.6 },
    hemi: { sky: '#e6dcc8', ground: '#5a4a3a', power: 1.05 },
    fog: { color: '#d8c8a8', density: 0.005 },
    exposure: 1.22,
    sat: 0.46,
    ink: '#20160e',
    paper: '#f2e2c0',
    vignette: 0.48,
  },
  dusk: {
    sky: ['#2a3444', '#5a5a64', '#c89068'],
    sun: { dir: [-0.7, 0.2, 0.68], color: '#ffae72', power: 1.2 },
    hemi: { sky: '#7a7a84', ground: '#2a2018', power: 0.8 },
    fog: { color: '#4a4048', density: 0.007 },
    exposure: 1.35,
    sat: 0.46,
    lit: true,
    vignette: 0.56,
  },
}

export const petrovka3d: Scene3D = {
  id: 'petrovka',
  title: 'Петровка у пассажа',
  fov: 30,
  shadow: { center: [-1, 1.5, -3], size: 16 },
  cast: [OSTAP_DANDY, IPPOLIT_BALD_HAT, ...AGENTY, ASFALTCHIK, ASFALTCHIK2, IZNUR, IZVOZCHIK16, TEATRAL, POKUPATEL],
  beasts: [CAB_HORSE],
  defaultTime: 'evening',
  times,
  build(k) {
    const M = mats(k)
    street(k, M)
    passage(k, M)
    neighbors(k)
    const C = chan(k, M)
    const chair = chairTemplate(k)
    const T = tachka(k, M, chair)
    people(k, { views: petrovka3d.views, chair, tachka: T })
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(petrovka3d.hotspots)) k.ball(0.06, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
    // подсветка улицы спереди; вечером — фонари
    const fill = new THREE.PointLight('#fff0dc', 1.6, 40, 1.0)
    fill.position.set(0, 6, 12)
    k.root.add(fill)
    const lamps = [-11.5, 6.6, 15.5].map((x) => {
      const l = new THREE.PointLight('#ffd89a', 0, 9, 1.5)
      l.position.set(x + 0.8, WALK + 4.1, ROAD.z1 + 0.35)
      k.root.add(l)
      return l
    })
    k.timed.push((_time, lit) => {
      for (const l of lamps) l.intensity = lit ? 6 : 0
    })
    // дым и огонь чана
    k.anim((t) => {
      C.smoke.forEach((s, i) => {
        const q = (t * 0.18 + i / C.smoke.length) % 1
        s.position.set(CHAN.x + Math.sin(q * 6 + i) * 0.4 + q * 1.2, WALK + 1.8 + q * 4.5, CHAN.z - q * 0.8)
        const sc = 0.6 + q * 2.4
        s.scale.set(sc, sc, 1)
        s.material.opacity = 0.42 * (1 - q)
      })
      C.light.intensity = 2.4 * (1 + 0.15 * Math.sin(t * 13) + 0.1 * Math.sin(t * 29))
      ;(C.fire.material as THREE.MeshBasicMaterial).opacity = 0.8 + 0.15 * Math.sin(t * 17)
    })
  },
  views: {
    wide: { at: [0, 3.2, -3.0], w: 24, h: 14, pitch: 6 },
    passazh: { at: [0, 5.6, FZ], w: 17, h: 13, pitch: 3 },
    vhod: { at: [0.6, 2.6, FZ + 0.8], w: 7.6, h: 5.4, pitch: 4 },
    vitrina: { at: [-5.2, 2.4, FZ], w: 4.6, h: 3.6, pitch: 3 },
    chan: { at: [CHAN.x + 0.2, 1.0, CHAN.z + 0.1], w: 4.6, h: 3.4, pitch: 14 },
    talk: TALK_F,
    door: { at: [2.6, 1.2, -7.0], w: 6.4, h: 4.2, pitch: 7 },
    cab: { at: [CAB0.x - 0.3, 1.25, -5.0], w: 4.8, h: 3.4, yaw: 12, pitch: 8 },
    ride: { at: [CAB0.x + 4.5, 1.4, -5.3], w: 11, h: 6.0, pitch: 6 },
    street: { at: [0.5, 1.6, -5.0], w: 14, h: 7.2, pitch: 7 },
    tachka: { at: [-2.4, 1.0, -7.1], w: 5.0, h: 3.4, pitch: 7 },
    go: GO_F,
    // говорящие — пересчитываются по флагам
    ostap: TALK_F,
    ipp: GO_F,
    besp: { at: [-3.75, 1.0, 1.85], w: 2.4, h: 2.0, pitch: 8 },
    lodz: { at: [CAB0.x - 0.5, 1.25, -4.8], w: 3.4, h: 2.6, yaw: 12, pitch: 8 },
  },
  hotspots: {
    chan: [CHAN.x, WALK + 1.6, CHAN.z],
    vhod: [2.95, 2.5, FZ + 0.1],
    vitrina: [-5.2, 1.6, FZ],
  },
}
