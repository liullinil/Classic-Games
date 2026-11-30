// Видения главы XXV «Разговор с голым инженером» — в объёме: то, о чём рассказывают и думают герои.
// Участки стоят по оси X далеко друг от друга; зритель всюду смотрит из +Z в −Z; тени идут за камерой (cameraRig).
//   A. Миргород, девятнадцатый год (x ≈ 0, время mirgorod): «Жил я в семействе одном. Хохлы отчаянные! Типичные
//      собственники: одноэтажный домик и много разного барахла»; «насчет канализации и прочих удобств в Миргороде есть
//      только выгребные ямы»; «выскочил я однажды ночью в одном белье прямо на снег»; «Мороз — градусов двадцать»; «Собаки
//      воют. Стреляют где-то. А я бегаю по сугробам в летних кальсонах»; «Имущество прятали, зашивали керенки в
//      подушку». Белёная хата под снежной крышей, плетень, сугробы, будка во дворе, собачья конура; в окне при
//      лампе хозяева зашивают керенки в подушку; на горизонте — вспышки выстрелов; луна и звёзды.
//   B. Рулетка (x ≈ 100, время roulette): «концессионеры играли в такую рулетку, где зеро приходилось на одиннадцать
//      номеров из двенадцати. Да и самый двенадцатый номер вышел из поля зрения, находился черт знает где и, возможно,
//      хранил в себе чудесный выигрыш». Зелёное сукно, колесо на двенадцать лунок (одиннадцать — «0», одна — «12»),
//      шарик, фишки на «12»; во тьме, далеко, — двенадцатый стул с искрой брильянта.
//   C. Разлив (x ≈ 200, время flood): «Была широко разлившаяся вода, которая небрежно несла на себе Ипполита
//      Матвеевича… то ударяя его о бревно, то сталкивая его со стульями»; «По реке плыли мусор, нефтяные остатки,
//      пробитые курятники, дохлая рыба, чья-то ужасная шляпа» — «утиный картузик» отца Федора; «Его несло в открытое
//      море приключений». Ипполит Матвеевич верхом на бревне посреди реки, вокруг плывут стулья и сор; дальний берег
//      едва виден; за ним — открытое море.
//
// Флаги: mg = house (никого во дворе) | out (выскочил в белье) | slam (дверь захлопнулась) | knock (стучит) | run (бегает
//   по сугробам); dogs = howl; shots = 1 (вспышки выстрелов на горизонте); wheel = spin | away; ice = 1 (мелкие льдины); log = drift | sea.
// Эффекты: slam (дверь хлопнула), shot (вспышка выстрела на горизонте).
// Виды: wide (= mirgorod), mirgorod, dom, yama, dver, okno, podushka, sobaki, vystrel, ostap; ruletka, zero, nomer12;
//   reka, ipp, musor, shlyapa, bereg, more. Говорящий ostap — Остап в Миргороде (следует за куклой).

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Doll, type Pose } from '../../../src/stage3d/doll'
import { type Flags, type Kit, type V3 } from '../../../src/stage3d/kit'
import { canvasTex, planks, plaster, softDisc, speckle, stains } from '../../../src/stage3d/textures'
import { IPPOLIT_LAWN } from './cast'
import { MIRG_HOZYAIN, MIRG_HOZYAYKA, OSTAP_KALSONY } from './cast/ch25'
import { chairMats, gambs } from './parts/gambs'
import { seatLegs } from './parts/luggage'
import { rect, rod, soft } from './parts/shapes'
import { cameraRig, fitText, SERIF } from './parts/town'

const RED = '#c8321f'
const clamp01 = (x: number) => Math.min(1, Math.max(0, x))
const turnTo = (fx: number, fz: number, tx: number, tz: number) => (Math.atan2(tx - fx, tz - fz) * 180) / Math.PI

const XA = 0
const XB = 100
const XC = 200

/** Миргород: хата (x0…x1, z0…z1, высота стен), дверь, окна; плетень; будка, конура. */
const HUT = { x0: -4.2, x1: 4.2, z0: -6.0, z1: -1.0, h: 2.5 }
const DOOR = { x: 1.7, w: 0.9, h: 1.9 }
const WIN = [-2.6, -0.5]
const FENCE_Z = 6.5

// ───────────── фактуры ─────────────

/** Снег: голубоватая белизна с искрами и синими тенями заструг. */
function snowTex(): THREE.CanvasTexture {
  return canvasTex('vid-snow', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#e4e8ee'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 40; i++) {
      ctx.fillStyle = `rgba(150,170,200,${0.05 + rnd() * 0.1})`
      ctx.beginPath()
      ctx.ellipse(rnd() * w, rnd() * h, 20 + rnd() * 40, 4 + rnd() * 8, rnd() * 0.4, 0, Math.PI * 2)
      ctx.fill()
    }
    speckle(ctx, w, h, rnd, 1600, 0.12)
  })
}

/** Керенки: листы неразрезанных двадцаток и сороковок. */
function kerenkiTex(): THREE.CanvasTexture {
  return canvasTex('vid-kerenki', 256, 128, (ctx, w, h, rnd) => {
    for (let i = 0; i < 4; i++)
      for (let j = 0; j < 2; j++) {
        const x = i * 64
        const y = j * 64
        ctx.fillStyle = (i + j) % 2 ? '#b8a06a' : '#8a9a6a'
        ctx.fillRect(x + 2, y + 2, 60, 60)
        ctx.strokeStyle = 'rgba(40,30,20,0.6)'
        ctx.lineWidth = 2
        ctx.strokeRect(x + 6, y + 6, 52, 52)
        fitText(ctx, (i + j) % 2 ? '40' : '20', x + 32, y + 30, 22, 50, { color: '#3a2a1a', font: SERIF })
        fitText(ctx, 'РУБ.', x + 32, y + 50, 10, 50, { color: '#3a2a1a', font: SERIF, weight: 400 })
      }
    stains(ctx, w, h, rnd, 5, 0.12, 0.3)
  })
}

/** Колесо рулетки: двенадцать лунок — одиннадцать «0» и одна «12». */
function wheelTex(): THREE.CanvasTexture {
  return canvasTex('vid-wheel', 512, 512, (ctx, w, h) => {
    const c = w / 2
    ctx.fillStyle = '#3a2a1c'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 12; i++) {
      const a0 = (i / 12) * Math.PI * 2 - Math.PI / 2
      const a1 = ((i + 1) / 12) * Math.PI * 2 - Math.PI / 2
      ctx.fillStyle = i === 7 ? RED : i % 2 ? '#1c1a18' : '#2e5a3a'
      ctx.beginPath()
      ctx.moveTo(c, c)
      ctx.arc(c, c, 250, a0, a1)
      ctx.fill()
      ctx.save()
      ctx.translate(c, c)
      ctx.rotate((a0 + a1) / 2 + Math.PI / 2)
      fitText(ctx, i === 7 ? '12' : '0', 0, -205, 36, 60, { color: '#efe6d0', font: SERIF })
      ctx.restore()
    }
    ctx.fillStyle = '#c9a24a'
    ctx.beginPath()
    ctx.arc(c, c, 120, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#6a4a2a'
    ctx.beginPath()
    ctx.arc(c, c, 100, 0, Math.PI * 2)
    ctx.fill()
    ctx.strokeStyle = '#c9a24a'
    ctx.lineWidth = 6
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 - Math.PI / 2
      ctx.beginPath()
      ctx.moveTo(c + Math.cos(a) * 120, c + Math.sin(a) * 120)
      ctx.lineTo(c + Math.cos(a) * 250, c + Math.sin(a) * 250)
      ctx.stroke()
    }
  })
}

/** Сукно: ставки «только на номера» — одиннадцать «0» и «12» в углу. */
function feltTex(): THREE.CanvasTexture {
  return canvasTex('vid-felt', 512, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#2e5a3a'
    ctx.fillRect(0, 0, w, h)
    speckle(ctx, w, h, rnd, 3000, 0.08)
    ctx.strokeStyle = '#e8dcc0'
    ctx.lineWidth = 3
    const cw = (w - 120) / 6
    const ch = (h - 60) / 2
    for (let i = 0; i < 6; i++)
      for (let j = 0; j < 2; j++) {
        const x = 100 + i * cw
        const y = 30 + j * ch
        ctx.strokeRect(x, y, cw, ch)
        const twelve = i === 5 && j === 1
        if (twelve) {
          ctx.fillStyle = RED
          ctx.fillRect(x + 4, y + 4, cw - 8, ch - 8)
        }
        fitText(ctx, twelve ? '12' : '0', x + cw / 2, y + ch / 2, 44, cw - 10, { color: '#efe6d0', font: SERIF })
      }
    ctx.strokeRect(20, 30, 70, h - 60)
    fitText(ctx, 'ЗЕРО', 55, h / 2, 22, 60, { color: '#efe6d0', font: SERIF })
  })
}

/** Вода разлива: мутная, с рябью и бликами; сцена гонит рисунок вниз по течению (+X). */
function waterTex(): THREE.CanvasTexture {
  return canvasTex('vid-water', 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#5e6a62'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 220; i++) {
      const x = rnd() * w
      const y = rnd() * h
      const l = 20 + rnd() * 60
      ctx.strokeStyle = rnd() < 0.5 ? `rgba(220,226,214,${0.12 + rnd() * 0.2})` : `rgba(30,36,32,${0.12 + rnd() * 0.2})`
      ctx.lineWidth = 1 + rnd() * 2.5
      ctx.beginPath()
      ctx.moveTo(x, y)
      ctx.quadraticCurveTo(x + l / 2, y + (rnd() - 0.5) * 8, x + l, y)
      ctx.stroke()
    }
  })
}

/** Нефтяные остатки: радужные разводы, рваные края. */
function oilTex(): THREE.CanvasTexture {
  return canvasTex('vid-oil', 128, 128, (ctx, w, h, rnd) => {
    ctx.clearRect(0, 0, w, h)
    const cols = ['200,80,150', '70,120,200', '210,190,70', '70,170,120', '40,36,30']
    for (let i = 0; i < 16; i++) {
      const x = w / 2 + (rnd() - 0.5) * w * 0.5
      const y = h / 2 + (rnd() - 0.5) * h * 0.4
      const r = 10 + rnd() * 26
      const g = ctx.createRadialGradient(x, y, 1, x, y, r)
      const c = cols[i % cols.length]
      g.addColorStop(0, `rgba(${c},0.32)`)
      g.addColorStop(1, `rgba(${c},0)`)
      ctx.fillStyle = g
      ctx.beginPath()
      ctx.ellipse(x, y, r, r * (0.5 + rnd() * 0.5), rnd() * 3, 0, Math.PI * 2)
      ctx.fill()
    }
  })
}

// ───────────── A. Миргород ─────────────

interface Mirg {
  door: THREE.Group
  flashes: THREE.Sprite[]
  dogs: THREE.Group[]
  lamp: THREE.PointLight
}

/** Собака: сидит, морда вверх («Собаки воют»). */
function dog(k: Kit, x: number, z: number, turn: number, color: string): THREE.Group {
  const g = k.group(x, 0, z, { ry: turn })
  const m = k.mat(color, { rough: 0.9 })
  k.ball(0.2, m, 0, 0.32, -0.05, { parent: g, scale: [0.8, 1.15, 1.1] })
  k.ball(0.15, m, 0, 0.18, -0.24, { parent: g, scale: [1.1, 0.7, 1.2] })
  for (const s of [-1, 1]) k.cyl(0.035, 0.035, 0.3, m, s * 0.08, 0, 0.08, { parent: g, seg: 6 })
  const head = k.group(0, 0.58, 0.04, { parent: g, rx: -40 })
  k.ball(0.11, m, 0, 0, 0, { parent: head, scale: [0.9, 0.9, 1.0] })
  k.cyl(0.04, 0.055, 0.14, m, 0, 0.0, 0.08, { parent: head, rx: 90, seg: 8 })
  for (const s of [-1, 1]) k.cyl(0.0, 0.04, 0.09, m, s * 0.06, 0.06, -0.03, { parent: head, rz: s * -20, seg: 5 })
  k.cyl(0.02, 0.03, 0.26, m, 0, 0.05, -0.38, { parent: g, rx: -60, seg: 5 })
  g.userData.head = head
  return g
}

function mirgorod(k: Kit): Mirg {
  const g = k.group(XA, 0, 0)
  const snow = k.texN(snowTex(), 12, 10, { rough: 0.85 })
  const snowM = k.mat('#e8ecf2', { rough: 0.8 })
  k.box(80, 0.1, 70, snow, 0, -0.1, -10, { parent: g, cast: false })
  // сугробы
  for (const [x, z, sx, sz] of [
    [-6, 2.5, 3.2, 1.6],
    [5.5, 3.2, 2.6, 1.4],
    [-1.5, 4.6, 4.2, 1.2],
    [8.5, -4, 2.4, 2.2],
    [-9, -1, 2.2, 3.0],
    [3.2, -7.5, 4.0, 1.6],
  ] as const)
    k.ball(1, snowM, x, 0, z, { parent: g, scale: [sx, 0.55, sz], seg: 14 })
  // хата: белёные стены, проёмы — окна и дверь
  const wall = k.tex(plaster('#e6e0d2', { worn: 0.6, key: 'vid-hut' }), [2, 2], { rough: 0.95 })
  const { x0, x1, z0, z1, h } = HUT
  const holes = [rect(DOOR.x - DOOR.w / 2, 0, DOOR.w, DOOR.h), ...WIN.map((wx) => rect(wx - 0.45, 0.95, 0.9, 0.85))]
  k.extrude(rect(x0, 0, x1 - x0, h), 0.25, wall, 0, 0, z1, { parent: g, holes })
  k.box(0.25, h, z1 - z0, wall, x0 + 0.125, 0, (z0 + z1) / 2, { parent: g })
  k.box(0.25, h, z1 - z0, wall, x1 - 0.125, 0, (z0 + z1) / 2, { parent: g })
  k.box(x1 - x0, h, 0.25, wall, 0, 0, z0 + 0.125, { parent: g })
  // внутри: тёплая комната — пол, стол, лавка, лампа; хозяева зашивают керенки в подушку
  const inside = k.mat('#8a6a4a', { rough: 0.9 })
  k.box(x1 - x0 - 0.5, 0.05, z1 - z0 - 0.5, k.mat('#5a4430', { rough: 1 }), 0, 0, (z0 + z1) / 2, { parent: g, cast: false })
  k.box(x1 - x0 - 0.5, 0.05, z1 - z0 - 0.5, inside, 0, h - 0.05, (z0 + z1) / 2, { parent: g, cast: false })
  const wood = k.mat('#6a4a2e', { rough: 0.7 })
  const tx = WIN[0] + 0.2
  const tz = z1 - 1.35
  k.box(1.2, 0.06, 0.7, wood, tx, 0.72, tz, { parent: g })
  for (const sx of [-0.5, 0.5]) for (const sz of [-0.28, 0.28]) k.box(0.06, 0.72, 0.06, wood, tx + sx, 0, tz + sz, { parent: g })
  // подушка, вспоротая с краю, и пачки керенок
  const pillow = k.mat('#ece2cc', { rough: 1 })
  soft(k, 0.55, 0.14, 0.4, 0.06, pillow, tx - 0.1, 0.78, tz, g)
  const ker = k.mat('#ffffff', { map: kerenkiTex(), rough: 0.9 })
  for (let i = 0; i < 4; i++) k.box(0.2, 0.012, 0.1, ker, tx + 0.32, 0.78 + i * 0.013, tz - 0.12 + i * 0.03, { parent: g, ry: i * 9 })
  k.box(0.22, 0.008, 0.11, ker, tx - 0.05, 0.93, tz + 0.08, { parent: g, ry: -20 })
  // сундук, рушник на стене, иконка в углу — «много разного барахла»
  k.box(0.9, 0.5, 0.45, k.mat('#5a3a24', { rough: 0.7 }), x1 - 1.0, 0, z0 + 0.6, { parent: g })
  k.box(0.8, 0.08, 0.47, k.mat('#c9a24a', { rough: 0.4, metal: 0.7 }), x1 - 1.0, 0.36, z0 + 0.6, { parent: g })
  k.box(0.3, 0.9, 0.01, k.mat('#efe8d8', { rough: 1 }), x0 + 1.2, 1.2, z0 + 0.26, { parent: g, cast: false })
  k.box(0.3, 0.04, 0.012, k.mat(RED, { rough: 1 }), x0 + 1.2, 1.3, z0 + 0.262, { parent: g, cast: false })
  // лампа на столе
  k.cyl(0.05, 0.07, 0.2, k.mat('#b89a5a', { rough: 0.4, metal: 0.6 }), tx + 0.4, 0.78, tz + 0.15, { parent: g, seg: 10 })
  k.ball(0.07, k.glow('#ffd890'), tx + 0.4, 1.03, tz + 0.15, { parent: g, cast: false, seg: 10 })
  const lamp = new THREE.PointLight('#ffc070', 4.5, 6, 1.4)
  lamp.position.set(XA + tx + 0.4, 1.2, tz + 0.2)
  k.root.add(lamp)
  // окна: рамы крест-накрест, стекло в морозных узорах
  const frame = k.mat('#e8e0cc', { rough: 0.6 })
  const glass = new THREE.MeshStandardMaterial({ color: '#d8e4ec', roughness: 0.1, metalness: 0.2, transparent: true, opacity: 0.18, depthWrite: false })
  for (const wx of WIN) {
    k.box(0.92, 0.06, 0.08, frame, wx, 0.92, z1 + 0.02, { parent: g })
    k.box(0.92, 0.06, 0.08, frame, wx, 1.78, z1 + 0.02, { parent: g })
    for (const sx of [-0.43, 0, 0.43]) k.box(0.05, 0.86, 0.08, frame, wx + sx, 0.95, z1 + 0.02, { parent: g })
    k.box(0.9, 0.04, 0.08, frame, wx, 1.36, z1 + 0.02, { parent: g })
    k.plane(0.86, 0.82, glass, wx, 1.37, z1 - 0.02, { parent: g })
    // ставни
    for (const s of [-1, 1]) k.box(0.46, 0.92, 0.04, k.mat('#5a6a7a', { rough: 0.8 }), wx + s * 0.72, 0.92, z1 + 0.05, { parent: g })
  }
  // крыша: двускатная, под снегом; соломенные свесы
  const roofG = k.group(0, h, (z0 + z1) / 2, { parent: g })
  const thatch = k.mat('#7a6440', { rough: 1 })
  for (const s of [-1, 1]) {
    const r = k.box(x1 - x0 + 1.0, 0.25, 3.6, thatch, 0, 0, 0, { parent: roofG, rx: -s * 36 })
    r.position.set(0, 0.95, s * -1.35)
    const sn = k.box(x1 - x0 + 1.05, 0.14, 3.5, snowM, 0, 0.2, 0, { parent: roofG, rx: -s * 36 })
    sn.position.set(0, 1.16, s * -1.5)
  }
  for (const s of [-1, 1]) k.extrude([[-2.6, 0], [2.6, 0], [0, 1.9]], 0.2, wall, s * (x1 - x0) / 2 - (s > 0 ? 0 : -0.2), 0, 0, { parent: roofG, ry: 90 })
  // труба с дымком
  k.box(0.5, 1.6, 0.5, k.mat('#a8a094', { rough: 0.9 }), 2.4, h + 0.6, (z0 + z1) / 2 - 0.6, { parent: g })
  // дверь (сцена хлопает ею) и крылечко
  const door = k.group(XA + DOOR.x - DOOR.w / 2, 0.02, z1 - 0.12)
  k.box(DOOR.w - 0.04, DOOR.h - 0.04, 0.06, k.mat('#6a4a2e', { rough: 0.7 }), DOOR.w / 2, 0, 0, { parent: door })
  k.box(0.05, 0.05, 0.08, k.mat('#2a2622', { rough: 0.5, metal: 0.5 }), DOOR.w - 0.12, 1.0, 0.05, { parent: door })
  k.box(1.6, 0.18, 0.9, k.mat('#6a5a46', { rough: 0.9 }), DOOR.x, 0, z1 + 0.42, { parent: g })
  // будка во дворе — «выгребные ямы»
  const ob = k.group(-7.5, 0, -4.2, { parent: g, ry: 25 })
  const boards = k.tex(planks('#6a5440', { dir: 'v', n: 6, worn: 0.8, key: 'vid-booth' }), [1, 2], { rough: 0.9 })
  k.box(1.0, 2.1, 1.0, boards, 0, 0, 0, { parent: ob })
  k.box(1.25, 0.12, 1.25, snowM, 0, 2.1, 0, { parent: ob })
  k.box(0.7, 1.75, 0.04, k.mat('#4a3a2a', { rough: 0.8 }), 0, 0.1, 0.51, { parent: ob })
  k.box(0.12, 0.08, 0.02, k.mat('#1a1612', { rough: 1 }), 0, 1.6, 0.535, { parent: ob, cast: false })
  // конура с собакой; вторая собака у плетня
  const kn = k.group(6.6, 0, -2.4, { parent: g, ry: -30 })
  k.box(0.9, 0.8, 1.1, k.mat('#5a4430', { rough: 0.9 }), 0, 0, 0, { parent: kn })
  k.box(1.0, 0.12, 1.2, snowM, 0, 0.8, 0, { parent: kn })
  k.box(0.4, 0.45, 0.02, k.mat('#141210', { rough: 1 }), 0, 0.05, 0.56, { parent: kn, cast: false })
  const dogs = [dog(k, XA + 6.0, -0.7, -16, '#6a5a48'), dog(k, XA + 7.7, 0.9, -40, '#a89878')]
  for (const d of dogs) d.scale.setScalar(1.35)
  // плетень вокруг двора, со снежными шапками; калитка — у крыльца
  const fg = k.group(0, 0, 0, { parent: g })
  const twig = k.mat('#4a3a2a', { rough: 1 })
  const fenceRun = (ax: number, az: number, bx: number, bz: number) => {
    const len = Math.hypot(bx - ax, bz - az)
    const n = Math.floor(len / 0.32)
    for (let i = 0; i <= n; i++) {
      const t = i / n
      k.cyl(0.025, 0.03, 1.25 + (i % 3) * 0.06, twig, ax + (bx - ax) * t, 0, az + (bz - az) * t, { parent: fg, seg: 5 })
    }
    const ang = Math.atan2(bz - az, bx - ax)
    for (const y of [0.35, 0.65, 0.95]) {
      const b = k.box(len, 0.12, 0.05, twig, (ax + bx) / 2, y, (az + bz) / 2, { parent: fg })
      b.rotation.y = -ang
    }
    const cap = k.box(len, 0.08, 0.14, snowM, (ax + bx) / 2, 1.08, (az + bz) / 2, { parent: fg })
    cap.rotation.y = -ang
  }
  fenceRun(-11, FENCE_Z, 0.8, FENCE_Z)
  fenceRun(2.9, FENCE_Z, 11, FENCE_Z)
  fenceRun(-11, FENCE_Z, -11, -12)
  fenceRun(11, FENCE_Z, 11, -12)
  // вишни у хаты — голые, в снегу
  const bark = k.mat('#3a2e26', { rough: 1 })
  for (const [x, z] of [
    [-5.6, 1.6],
    [5.0, -6.8],
  ] as const) {
    k.cyl(0.07, 0.12, 1.8, bark, x, 0, z, { parent: g, seg: 6 })
    for (let i = 0; i < 6; i++) {
      const a = i * 1.1
      rod(k, [x, 1.5 + (i % 3) * 0.25, z], [x + Math.cos(a) * 1.0, 2.4 + (i % 2) * 0.4, z + Math.sin(a) * 0.8], 0.03, bark, g, 4)
    }
  }
  // дальние крыши Миргорода, церковка
  const dark = k.mat('#3a3e48', { rough: 1 })
  for (let i = 0; i < 9; i++) k.box(5 + (i % 3) * 2, 2.6 + (i % 2), 4, dark, -36 + i * 9, 0, -38 - (i % 2) * 5, { parent: g, cast: false })
  k.cyl(1.6, 1.6, 6, dark, 14, 0, -48, { parent: g, seg: 10 })
  k.ball(1.7, dark, 14, 7.2, -48, { parent: g, scale: [1, 1.3, 1] })
  k.bake(g)
  // вспышки выстрелов на горизонте
  const flashes: THREE.Sprite[] = []
  for (let i = 0; i < 3; i++) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDisc('#ffd8a0'), transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }))
    s.scale.set(6, 6, 1)
    s.position.set(XA - 18 + i * 17, 3.2 + i, -60)
    k.root.add(s)
    flashes.push(s)
  }
  // зарево над окраиной, откуда стреляют
  const glowS = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDisc('#c87a4a'), transparent: true, opacity: 0.35, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }))
  glowS.scale.set(40, 10, 1)
  glowS.position.set(XA, 2.0, -62)
  k.root.add(glowS)
  return { door, flashes, dogs, lamp }
}

// ───────────── B. Рулетка ─────────────

interface Roul {
  rotor: THREE.Mesh
  ball: THREE.Mesh
  twelve: THREE.Group
  far: THREE.Group
  glint: THREE.Sprite
}

function roulette(k: Kit): Roul {
  const g = k.group(XB, 0, 0)
  const dark = k.mat('#141210', { rough: 1 })
  k.box(30, 0.1, 30, k.mat('#1e1a16', { rough: 1 }), 0, -0.1, -6, { parent: g, cast: false })
  // стол: тумба красного дерева, сукно с полем ставок
  const wood = k.mat('#4a2a1a', { rough: 0.45 })
  k.box(3.4, 0.82, 1.6, wood, 0, 0, 0, { parent: g })
  k.box(3.5, 0.06, 1.7, wood, 0, 0.82, 0, { parent: g })
  k.plane(2.4, 1.3, k.mat('#ffffff', { map: feltTex(), rough: 0.95 }), 0.4, 0.885, 0, { parent: g, rx: -90 })
  // колесо в чаше
  const bowl = k.lathe([[0.001, 0], [0.62, 0], [0.66, 0.1], [0.62, 0.16], [0.56, 0.12]], wood, -1.15, 0.86, 0, { parent: g })
  void bowl
  const rotor = new THREE.Mesh(new THREE.CircleGeometry(0.54, 48), k.mat('#ffffff', { map: wheelTex(), rough: 0.4 }))
  rotor.rotation.x = -Math.PI / 2
  rotor.position.set(XB - 1.15, 0.99, 0)
  k.root.add(rotor)
  const spindle = k.cyl(0.02, 0.05, 0.16, k.mat('#c9a24a', { rough: 0.3, metal: 0.85 }), XB - 1.15, 0.99, 0, { seg: 10 })
  void spindle
  const ball = k.ball(0.022, k.mat('#f2eee6', { rough: 0.2 }), XB - 1.15 + 0.5, 1.02, 0, { seg: 10 })
  // фишки — все на «12»
  const chipCols = ['#c8321f', '#efe6d0', '#2a4a7a']
  for (let i = 0; i < 9; i++) k.cyl(0.04, 0.04, 0.012, k.mat(chipCols[i % 3], { rough: 0.5 }), 1.25 + (i > 5 ? 0.09 : 0), 0.89 + (i % 6) * 0.013, 0.28 + (i > 5 ? 0.05 : 0), { parent: g, seg: 14 })
  // лампа под зелёным абажуром
  k.cyl(0.0, 0.5, 0.3, k.mat('#2e5a3a', { rough: 0.5, side: THREE.DoubleSide }), 0, 2.2, 0, { parent: g, seg: 18 })
  k.ball(0.09, k.glow('#fff0c8'), 0, 2.2, 0, { parent: g, cast: false })
  rod(k, [0, 2.5, 0], [0, 6, 0], 0.01, dark, g, 4)
  const lamp = new THREE.PointLight('#ffe0a8', 6, 7, 1.5)
  lamp.position.set(XB, 2.1, 0)
  k.root.add(lamp)
  k.bake(g)
  // «12», что вышел из поля зрения, и далеко во тьме — двенадцатый стул с искрой
  const twelve = k.group(XB + 1.0, 1.4, -1.0)
  const tt = canvasTex('vid-twelve', 128, 128, (ctx, w, h) => {
    ctx.fillStyle = RED
    ctx.beginPath()
    ctx.arc(w / 2, h / 2, 60, 0, Math.PI * 2)
    ctx.fill()
    ctx.strokeStyle = '#efe6d0'
    ctx.lineWidth = 6
    ctx.stroke()
    fitText(ctx, '12', w / 2, h / 2 + 4, 64, 100, { color: '#efe6d0', font: SERIF })
  })
  k.cyl(0.22, 0.22, 0.04, k.mat('#ffffff', { map: tt, rough: 0.5 }), 0, 0, 0, { parent: twelve, rx: 90, seg: 24 })
  twelve.visible = false
  const far = k.group(XB + 3.0, 0, -14)
  gambs(k, far, chairMats(k))
  far.rotation.y = 0.5
  const glint = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDisc('#ffffff'), transparent: true, opacity: 0.9, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }))
  glint.scale.set(0.5, 0.5, 1)
  glint.position.set(0, 0.5, 0.05)
  far.add(glint)
  const farLight = new THREE.PointLight('#c8d8ff', 6.0, 6, 1.3)
  farLight.position.set(0, 1.6, 1.0)
  far.add(farLight)
  return { rotor, ball, twelve, far, glint }
}

// ───────────── C. Разлив ─────────────

interface Flood {
  water: THREE.Texture
  raft: THREE.Group
  floats: { o: THREE.Object3D; x0: number; z: number; speed: number; bob: number; spin: number }[]
  ice: THREE.Group
}

/** Пробитый курятник: ящик из реек с дырой. */
function coop(k: Kit, parent: THREE.Object3D): THREE.Group {
  const g = k.group(0, 0, 0, { parent })
  const m = k.mat('#8a7050', { rough: 0.9 })
  k.box(0.9, 0.06, 0.6, m, 0, 0, 0, { parent: g })
  for (let i = 0; i < 6; i++) if (i !== 3) k.box(0.04, 0.5, 0.6, m, -0.42 + i * 0.17, 0.06, 0, { parent: g })
  k.box(0.9, 0.04, 0.6, m, 0, 0.56, 0, { parent: g, rz: 8 })
  return g
}

function flood(k: Kit): Flood {
  const g = k.group(XC, 0, 0)
  const water = waterTex()
  water.wrapS = water.wrapT = THREE.RepeatWrapping
  water.repeat.set(40, 40)
  const wm = new THREE.MeshStandardMaterial({ map: water, color: '#d6dace', roughness: 0.32, metalness: 0.18, emissive: new THREE.Color('#2a2c28') })
  const wp = new THREE.Mesh(new THREE.PlaneGeometry(260, 260), wm)
  wp.rotation.x = -Math.PI / 2
  wp.position.set(0, 0, -60)
  wp.receiveShadow = true
  g.add(wp)
  // дальний берег — еле виден: низкая полоса, ивы, крыши
  const bank = k.mat('#4a4a3e', { rough: 1 })
  k.box(160, 0.8, 6, bank, -20, -0.2, -70, { parent: g, cast: false })
  for (let i = 0; i < 14; i++) k.ball(1.6 + (i % 3) * 0.6, k.mat('#3e4436', { rough: 1 }), -70 + i * 9, 1.4, -70, { parent: g, scale: [1.2, 1, 1], seg: 8 })
  for (let i = 0; i < 5; i++) k.box(3, 2, 3, k.mat('#5a5448', { rough: 1 }), -40 + i * 13, 0.4, -72, { parent: g, cast: false })
  // бревно с Ипполитом Матвеевичем верхом
  const raft = k.group(XC - 2, 0, 1.0)
  const logM = k.mat('#6a5038', { rough: 0.9 })
  k.cyl(0.24, 0.26, 3.6, logM, 0, 0.06, 0, { parent: raft, rz: 90, seg: 12 })
  for (const s of [-1, 1]) k.cyl(0.24, 0.24, 0.02, k.mat('#b89a70', { rough: 0.9 }), s * 1.8, 0.06, 0, { parent: raft, rz: 90, seg: 12 })
  // плывущее: стулья, бревно, курятники, рыба, сор, масляные пятна, шляпа
  const floats: Flood['floats'] = []
  const add = (o: THREE.Object3D, x0: number, z: number, speed: number, bob = 0.02, spin = 0.1) => {
    o.position.set(XC + x0, 0, z)
    floats.push({ o, x0, z, speed, bob, spin })
  }
  const CM = chairMats(k)
  for (const [x0, z, tilt] of [
    [3.0, -1.5, 0.5],
    [-5.0, -3.5, -0.9],
    [8.0, 2.4, 1.3],
  ] as const) {
    const c = k.group()
    const inner = k.group(0, -0.25, 0, { parent: c, rz: tilt * 40, rx: tilt * 20 })
    gambs(k, inner, CM)
    add(c, x0, z, 0.5, 0.03, 0.12)
  }
  const log2 = k.group()
  k.cyl(0.18, 0.2, 2.8, logM, 0, 0.0, 0, { parent: log2, rz: 90, seg: 10 })
  add(log2, -1.5, -0.8, 0.55, 0.02, 0.05)
  for (const [x0, z] of [
    [-8, -1.5],
    [6, -5.5],
  ] as const)
    add(coop(k, k.root), x0, z, 0.45, 0.04, 0.2)
  const fishM = k.mat('#d8d6c8', { rough: 0.5 })
  for (const [x0, z] of [
    [1.2, 2.0],
    [-3.0, 3.0],
    [5.0, 0.4],
  ] as const) {
    const f = k.group()
    k.ball(0.14, fishM, 0, 0.02, 0, { parent: f, scale: [1.6, 0.4, 0.6] })
    k.cyl(0.0, 0.08, 0.12, fishM, -0.26, 0.02, 0, { parent: f, rz: 90, seg: 4 })
    add(f, x0, z, 0.5, 0.01, 0.3)
  }
  const junk = k.mat('#7a7468', { rough: 0.9 })
  for (const [x0, z] of [
    [-2.2, -2.2],
    [4.0, -2.8],
    [-6.5, 1.8],
    [9.5, -1.0],
  ] as const) {
    const j = k.group()
    k.box(0.3, 0.12, 0.22, junk, 0, -0.04, 0, { parent: j })
    k.cyl(0.03, 0.04, 0.24, k.mat('#3a4a3a', { rough: 0.2 }), 0.25, 0.0, 0.1, { parent: j, rz: 80, seg: 6 })
    add(j, x0, z, 0.5, 0.02, 0.25)
  }
  const oil = new THREE.MeshBasicMaterial({ map: oilTex(), transparent: true, depthWrite: false, fog: true })
  for (const [x0, z, s] of [
    [-3.5, 0.6, 2.4],
    [2.5, -3.6, 3.2],
    [7.0, 1.2, 2.0],
  ] as const) {
    const p = new THREE.Mesh(new THREE.PlaneGeometry(s, s * 0.7), oil)
    p.rotation.x = -Math.PI / 2
    const o = k.group()
    p.position.y = 0.015
    o.add(p)
    add(o, x0, z, 0.5, 0, 0.02)
  }
  // «чья-то ужасная шляпа»: утиный картузик — коричневая тулья с козырьком
  const hat = k.group()
  const brown = k.mat('#5a3e26', { rough: 0.8 })
  k.ball(0.15, brown, 0, 0.02, 0, { parent: hat, scale: [1.05, 0.55, 1.15] })
  k.box(0.2, 0.012, 0.11, brown, 0, 0.0, 0.16, { parent: hat })
  add(hat, 0.6, 1.9, 0.48, 0.02, 0.35)
  hat.name = 'hat'
  // мелкие льдины
  const ice = k.group(XC, 0, 0)
  const iceM = k.mat('#e6eef2', { rough: 0.4 })
  for (let i = 0; i < 14; i++) k.box(0.5 + (i % 4) * 0.3, 0.08, 0.4 + (i % 3) * 0.3, iceM, -9 + i * 1.4, 0, -4 + ((i * 37) % 9), { parent: ice, ry: i * 23 })
  ice.visible = false
  return { water, raft, floats, ice }
}

// ───────────── люди ─────────────

type Sp = { x: number; z: number; turn: number; pose: Pose }
const STAND: Pose = { sit: false, lean: 0, twist: 0, bow: 0, head: [0, 0, 0], armL: ARMS.down, armR: ARMS.down }
const MG: Record<string, Sp> = {
  out: { x: DOOR.x, z: HUT.z1 + 0.75, turn: 10, pose: { armL: [30, -10, 90, -30], armR: [30, 10, 90, 30], bow: 6, head: [0, 4, 0] } },
  slam: { x: DOOR.x + 0.1, z: HUT.z1 + 0.95, turn: 170, pose: { armL: [20, -20, 40, 0], armR: [60, 10, 30, 0], lean: 4, head: [0, -6, 0] } },
  knock: { x: DOOR.x + 0.05, z: HUT.z1 + 0.62, turn: 180, pose: { armL: [30, -10, 90, -30], armR: [100, 6, 80, 0], head: [0, -4, 0] } },
}
/** «Стучу и бегаю, стучу и бегаю»: от двери — к окну, вдоль сугробов и назад. */
const RUN: [number, number][] = [
  [DOOR.x + 0.05, HUT.z1 + 0.7],
  [WIN[1], HUT.z1 + 1.2],
  [WIN[0], HUT.z1 + 1.0],
  [-3.6, HUT.z1 + 2.4],
  [0.5, HUT.z1 + 2.8],
  [DOOR.x + 0.4, HUT.z1 + 1.4],
]

function people(k: Kit, P: { views: Record<string, View3D>; mirg: Mirg; roul: Roul; flood: Flood }): { tick(t: number, dt: number): void; flags(f: Flags): void } {
  // Остап в кальсонах; хозяева у стола
  const ostap = doll(k, OSTAP_KALSONY, XA + DOOR.x, HUT.z1 + 0.8, { ...STAND })
  k.talker('ostap', ostap)
  ostap.root.visible = false
  const hoz = doll(k, MIRG_HOZYAIN, XA + WIN[0] + 0.2 - 0.85, HUT.z1 - 1.35, { sit: true, seat: 0.45, turn: 90, bow: 22, armL: [60, -10, 70, -30], armR: [70, 10, 50, -20], head: [0, 24, 0] })
  const hozka = doll(k, MIRG_HOZYAYKA, XA + WIN[0] + 0.2, HUT.z1 - 2.0, { sit: true, seat: 0.45, turn: 0, bow: 24, armL: [60, -10, 70, -30], armR: [80, 10, 40, -20], head: [0, 26, 0] })
  for (const d of [hoz, hozka]) seatLegs(d, 70)
  // лавки под ними
  const bench = k.mat('#5a4030', { rough: 0.8 })
  k.box(0.4, 0.45, 0.9, bench, XA + WIN[0] + 0.2 - 0.9, 0, HUT.z1 - 1.35)
  k.box(0.9, 0.45, 0.4, bench, XA + WIN[0] + 0.2, 0, HUT.z1 - 2.05)
  // иголка с ниткой — в руке хозяйки
  rod(k, [0, -0.04, 0.02], [0, -0.02, 0.12], 0.003, k.mat('#c8c8c0', { rough: 0.3, metal: 0.8 }), hozka.armR.c, 3)
  // Ипполит Матвеевич верхом на бревне
  const ipp = doll(k, IPPOLIT_LAWN, 0, 0, { sit: true, seat: 0.32, turn: 0, bow: 10, armL: [40, -30, 40, -10], armR: [40, 30, 40, 10], head: [0, 10, 0] }, { parent: P.flood.raft })
  seatLegs(ipp, 20)

  let mg = ''
  let runI = 0
  let runSeq = 0
  let howl = false
  let shots = false
  let wheel = ''
  let logMode = ''
  let logT = 0
  const go = (key: string) => {
    if (key === mg) return
    mg = key
    const my = ++runSeq
    ostap.root.visible = !!(MG[key] || key === 'run')
    if (key === 'run') {
      runI = 0
      const step = async (): Promise<void> => {
        if (my !== runSeq) return
        runI = (runI + 1) % RUN.length
        const [x, z] = RUN[runI]
        await ostap.walkTo(XA + x, z, 2.6)
        if (my !== runSeq) return
        if (runI === 0) {
          ostap.set({ ...MG.knock.pose, turn: 180 })
          await ostap.wait(0.9)
          ostap.set({ ...STAND })
        }
        return step()
      }
      ostap.set({ ...STAND, bow: 10, armL: [30, -10, 90, -30], armR: [30, 10, 90, 30] })
      void step()
      return
    }
    const s = MG[key]
    if (!s) return
    ostap.place(XA + s.x, s.z, s.turn).set({ ...STAND, ...s.pose, turn: s.turn })
  }
  let slamAt = -10
  let shotAt = -10
  let clock = 0
  k.fx('slam', 1.0, (p) => {
    if (p < 0.05) slamAt = clock
  })
  k.fx('shot', 1.2, (p) => {
    if (p < 0.05) shotAt = clock
  })
  const flags = (f: Flags) => {
    go(f.mg ?? '')
    howl = f.dogs === 'howl'
    shots = f.shots === '1'
    wheel = f.wheel ?? ''
    P.roul.twelve.visible = wheel === 'away'
    P.flood.ice.visible = f.ice === '1'
    const lm = f.log ?? ''
    if (lm !== logMode) {
      logMode = lm
      logT = 0
    }
  }
  const hp = new THREE.Vector3()
  const tick = (t: number, dt: number) => {
    clock = t
    // дверь хаты: захлопнулась с дрожью
    const sl = t - slamAt
    const shake = sl >= 0 && sl < 1 ? Math.exp(-sl * 5) * Math.sin(sl * 50) : 0
    P.mirg.door.rotation.y = mg === 'out' ? -1.2 : shake * 0.03
    // Остап: стучит; бегает, приплясывая от мороза
    if (mg === 'knock') ostap.v.armR2 = 80 + Math.max(0, Math.sin(t * 9)) * 34
    if (mg === 'out' || mg === 'slam' || mg === 'knock') ostap.root.position.y = Math.abs(Math.sin(t * 6)) * 0.03
    if (mg === 'run') ostap.v.bow = 10 + Math.sin(t * 8) * 4
    // собаки воют, задрав морды
    P.mirg.dogs.forEach((d, i) => {
      const h = d.userData.head as THREE.Group
      h.rotation.x = howl ? -1.0 + Math.sin(t * 1.3 + i) * 0.1 : -0.4 + Math.sin(t * 0.5 + i) * 0.1
    })
    // выстрел: вспышка на горизонте
    // «Стреляют где-то»: вспышки на горизонте — по эффекту и, пока стреляют, через каждые три секунды
    const sg = shots ? (t - shotAt) % 3.1 : t - shotAt
    P.mirg.flashes.forEach((s, i) => {
      const q = sg - i * 0.25
      ;(s.material as THREE.SpriteMaterial).opacity = q >= 0 && q < 0.4 ? Math.sin((q / 0.4) * Math.PI) : 0
    })
    P.mirg.lamp.intensity = 4.5 * (1 + 0.08 * Math.sin(t * 13))
    // рулетка
    const R = P.roul
    if (wheel === 'spin' || wheel === 'away') {
      R.rotor.rotation.z = t * 1.6
      const a = -t * 3.1
      const r = wheel === 'away' ? 0.36 : 0.5 - Math.min(0.14, (t % 6) * 0.03)
      R.ball.position.set(XB - 1.15 + Math.cos(a) * r, 1.02, Math.sin(a) * r)
    }
    if (R.twelve.visible) {
      const q = (t * 0.12) % 1
      R.twelve.position.set(XB + 1.0 + q * 2.2, 1.4 + q * 0.6, -1.0 - q * 12)
      R.twelve.rotation.y = t * 1.5
    }
    R.glint.material.opacity = 0.5 + 0.5 * Math.abs(Math.sin(t * 2.3))
    // разлив: вода течёт, сор плывёт, бревно с предводителем швыряет из стороны в сторону
    const F = P.flood
    F.water.offset.x = -(t * 0.012) % 1
    for (const it of F.floats) {
      const x = ((it.x0 + t * it.speed + 14) % 28) - 14
      it.o.position.set(XC + x, Math.sin(t * 1.7 + it.x0) * it.bob, it.z + Math.sin(t * 0.4 + it.x0) * 0.4)
      it.o.rotation.y = t * it.spin + it.x0
    }
    if (logMode === 'sea') logT += dt
    const lx = logMode === 'sea' ? -2 + Math.min(40, logT * 1.6) : -2 + Math.sin(t * 0.15) * 1.5
    const lz = logMode === 'sea' ? 1.0 - Math.min(60, logT * 2.6) : 1.0 + Math.sin(t * 0.23) * 0.6
    F.raft.position.set(XC + lx, Math.sin(t * 1.3) * 0.04, lz)
    F.raft.rotation.y = Math.sin(t * 0.37) * 0.6 + (logMode === 'drift' ? Math.sin(t * 1.9) * 0.08 : 0)
    F.raft.rotation.z = Math.sin(t * 1.1) * 0.05
    ipp.v.lean = Math.sin(t * 1.1) * -8
    ipp.v.headY = Math.sin(t * 0.6) * 30
    // кадры: Остап в Миргороде, предводитель на бревне
    if (ostap.root.visible) {
      ostap.head.getWorldPosition(hp)
      P.views.ostap = { at: [hp.x, hp.y - 0.45, hp.z], w: 3.0, h: 2.4, yaw: 0, pitch: 6 }
    }
    ipp.head.getWorldPosition(hp)
    P.views.ipp = { at: [hp.x, hp.y - 0.5, hp.z], w: 3.4, h: 2.4, yaw: 8, pitch: 8 }
    P.views.more = { at: [hp.x, 1.5, hp.z - 6], w: 30, h: 14, yaw: 0, pitch: 3 }
  }
  void turnTo
  void clamp01
  return { tick, flags }
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  // «Ночь страшная»: мороз, луна, звёзды, синий снег, тёплое окно
  mirgorod: {
    sky: ['#05080f', '#0e1626', '#1c2838'],
    sun: { dir: [0.35, 0.62, 0.7], color: '#b8c8e8', power: 0.9 },
    hemi: { sky: '#5a6a8a', ground: '#2a3040', power: 1.0 },
    fog: { color: '#141c2a', density: 0.012 },
    exposure: 1.55,
    sat: 0.4,
    disc: { pos: [60, 70, -200], r: 6, color: '#eef2f6', glow: 0.35 },
    stars: 0.8,
    lit: true,
    ink: '#06080c',
    paper: '#e4dccc',
    vignette: 0.7,
  },
  // рулетка — одна лампа над сукном, вокруг — тьма
  roulette: {
    sky: ['#0a0908', '#0e0c0a', '#14110e'],
    sun: { dir: [0.2, 0.9, 0.3], color: '#ffe8c0', power: 0.35 },
    hemi: { sky: '#3a3028', ground: '#100c0a', power: 0.45 },
    fog: { color: '#0c0a08', density: 0.028 },
    exposure: 1.5,
    sat: 0.45,
    lit: true,
    ink: '#080604',
    paper: '#e8dcc0',
    vignette: 0.78,
  },
  // разлив: низкое солнце сквозь тучи над широкой водой
  flood: {
    sky: ['#5a6a78', '#a8aca0', '#e8d4a8'],
    sun: { dir: [-0.5, 0.32, -0.8], color: '#ffe0b0', power: 2.4 },
    hemi: { sky: '#c8ccc4', ground: '#3a3e38', power: 1.1 },
    fog: { color: '#c8c4b0', density: 0.011 },
    exposure: 1.2,
    sat: 0.42,
    disc: { pos: [-90, 26, -230], r: 9, color: '#fff2d0', glow: 0.6 },
    clouds: { color: '#e8e4dc', opacity: 0.55 },
    ink: '#1c1a16',
    paper: '#f0e4c8',
    vignette: 0.55,
  },
}

// ───────────── виды ─────────────

const views: Record<string, View3D> = {
  wide: { at: [XA, 1.8, -2.0], w: 16, h: 9.5, pitch: 6 },
  mirgorod: { at: [XA, 1.8, -2.0], w: 16, h: 9.5, pitch: 6 },
  dom: { at: [XA, 2.0, HUT.z1], w: 10, h: 6.0, yaw: -10, pitch: 6 },
  yama: { at: [XA - 7.5, 1.1, -4.2], w: 3.2, h: 2.8, yaw: 18, pitch: 6 },
  dver: { at: [XA + DOOR.x, 1.2, HUT.z1 + 0.5], w: 2.8, h: 2.4, yaw: -14, pitch: 4 },
  okno: { at: [XA + WIN[0], 1.25, HUT.z1 - 0.4], w: 1.4, h: 1.2, pitch: 4 },
  podushka: { at: [XA + WIN[0] + 0.2, 0.9, HUT.z1 - 1.35], w: 1.2, h: 1.0, pitch: 26 },
  sobaki: { at: [XA + 6.8, 0.75, -0.3], w: 3.6, h: 2.6, yaw: -12, pitch: 8 },
  vystrel: { at: [XA, 4.0, -50], w: 46, h: 20, pitch: 2 },
  ostap: { at: [XA + DOOR.x, 1.4, HUT.z1 + 0.8], w: 3.0, h: 2.4, pitch: 6 },
  ruletka: { at: [XB - 0.2, 0.95, 0], w: 3.8, h: 2.6, yaw: 14, pitch: 34 },
  zero: { at: [XB - 1.15, 1.0, 0], w: 1.3, h: 1.1, yaw: 10, pitch: 52 },
  nomer12: { at: [XB + 2.7, 0.9, -11.8], w: 5.0, h: 3.2, yaw: 8, pitch: 4 },
  reka: { at: [XC, 1.4, -1.0], w: 22, h: 10, pitch: 8 },
  ipp: { at: [XC - 2, 1.0, 1.0], w: 3.4, h: 2.4, yaw: 8, pitch: 8 },
  musor: { at: [XC + 1.0, 0.3, -0.5], w: 9.0, h: 4.6, yaw: 6, pitch: 20 },
  shlyapa: { at: [XC + 0.6, 0.1, 1.9], w: 1.1, h: 0.9, yaw: 6, pitch: 30 },
  bereg: { at: [XC - 10, 1.6, -60], w: 60, h: 18, pitch: 2 },
  more: { at: [XC, 1.5, -10], w: 30, h: 14, pitch: 3 },
}

export const videniya3d: Scene3D = {
  id: 'videniya',
  title: 'Видения',
  fov: 30,
  shadow: { center: [XA, 1, -2], size: 14 },
  cast: [OSTAP_KALSONY, MIRG_HOZYAIN, MIRG_HOZYAYKA, IPPOLIT_LAWN],
  defaultTime: 'mirgorod',
  times,
  liveViews: true,
  build(k) {
    const mirg = mirgorod(k)
    const roul = roulette(k)
    const fl = flood(k)
    const P = { views, mirg, roul, flood: fl }
    const pp = people(k, P)
    k.flagHooks.push(pp.flags)
    k.anim(pp.tick)
    // шляпа: «чья-то ужасная шляпа» — кадр следует за ней
    const hat = fl.floats.find((f) => f.o.name === 'hat')!.o
    const hv = new THREE.Vector3()
    k.anim(() => {
      hat.getWorldPosition(hv)
      views.shlyapa = { at: [hv.x, hv.y + 0.08, hv.z], w: 1.1, h: 0.9, yaw: 6, pitch: 30 }
    })
    cameraRig(k, times, { refDist: 20, refZ: 1, shadowCenter: [XA, 1, -2], follow: true, followZ: -2 })
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(videniya3d.hotspots)) k.ball(0.05, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
  },
  views,
  hotspots: {
    okno: [XA + WIN[0], 1.4, HUT.z1 + 0.05],
    shlyapa: [XC + 0.6, 0.1, 1.9],
  },
}

export type { Doll, V3 }
