// Аптека в уездном городе N — в объёме (глава IV «Муза дальних странствий»).
// Кукольный домик в разрезе: передней стены нет, зритель смотрит из +Z в −Z.
// «Провизор Леопольд Григорьевич, которого домашние и друзья называли Липа, стоял за красным лакированным
// прилавком, окруженный молочными банками с ядом» — за его спиной аптечный шкаф с ящичками, подписанными
// по-латыни, полки со склянками и белыми «молочными» банками (на них — череп и «ЯДЪ»), дверь в материальную;
// на прилавке — весы, витринка с косметикой («крем Анго, против загара и веснушек, придает исключительную
// белизну коже», губная помада) и клоповар — «прибор, построенный по принципу самовара, но имеющий внешний вид
// лейки». На правой стене — плакаты-соперники: крем Анго и «пудра Рашель золотистого цвета, придает телу
// ровный, не достижимый в природе загар». В левой стене — витрина с аптечными шарами (красным и зелёным)
// и дверь с колокольчиком; за стеклом — улица. «Ипполит Матвеевич повертел в руках квадратный флакон
// «Титаника», со вздохом посмотрел на этикетку и выложил деньги на прилавок».
//
// Время: day (по умолчанию) · evening (горит лампа).
// Флаги:
//   svoy = angot (спорит: Липа суёт ей крем Анго, она требует пудру Рашель) | buy (Липа продаёт ей помаду и клоповар)
//   ipp  = wait (у двери, ждёт) | ask (у прилавка) | offer (Липа протягивает флакон «Титаника») | titanic (вертит флакон)
//          | pay (флакон куплен — деньги на прилавке)
// Эффекты: bell — колокольчик над дверью.

import * as THREE from 'three'
import type { Scene3D, TimePreset } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Arm, type Pose } from '../../../src/stage3d/doll'
import { wall, type Kit, type V3 } from '../../../src/stage3d/kit'
import { canvasTex, planks, plaster, signTex, speckle, stains } from '../../../src/stage3d/textures'
import { IPPOLIT_HAT } from './cast'
import { LIPA, SVOYACH } from './cast/ch04'

const D2R = Math.PI / 180
const INK = '#1c1915'
const RED = '#c8321f'
const PAPER = '#efe6d0'
const SERIF = "'Old Standard TT', Georgia, serif"
const SANS = "'Oswald Variable', 'Oswald', 'Arial Narrow', sans-serif"

const clamp01 = (x: number) => Math.min(1, Math.max(0, x))
const smooth = (a: number, b: number, x: number) => {
  const t = clamp01((x - a) / (b - a))
  return t * t * (3 - 2 * t)
}
const lerp = (a: number, b: number, t: number) => a + (b - a) * t

// ───────────── размеры ─────────────

const X0 = -3.8
const X1 = 3.8
const ZB = -4.2
const ZF = 1.2
const H = 3.4
const T = 0.25
/** Прилавок: середина по z, глубина, высота, края. */
const CNT = { x0: -2.6, x1: 2.6, z: -1.85, d: 0.62, h: 0.98 }
/** Аптечный шкаф во всю заднюю стену, дверь в материальную посередине. */
const CAB = { x0: -3.5, x1: 3.5, d: 0.42 }
const LAB = { x0: -0.5, x1: 0.5, h: 2.25 }
/** Витрина и дверь в левой стене. */
const SHOP = { z0: -3.5, z1: -1.4, y0: 0.7, y1: 2.6 }
const DOOR = { z0: -0.75, z1: 0.35, h: 2.3 }
/** Где стоят: Липа за прилавком, свояченица у прилавка, Ипполит Матвеевич — у двери и у прилавка. */
const LIPA_AT: [number, number] = [0.15, -2.55]
const SVOY_AT: [number, number] = [-1.25, -1.05]
const IPP_WAIT: [number, number] = [2.75, -0.55]
const IPP_ASK: [number, number] = [2.98, -1.72]
const LIPA_IPP: [number, number] = [2.05, -2.45]

// ───────────── помощники ─────────────

function point(k: Kit, p: V3, color: string, power: number, dist: number, decay = 1.4): THREE.PointLight {
  const l = new THREE.PointLight(new THREE.Color(color), power, dist, decay)
  l.position.set(...p)
  k.root.add(l)
  return l
}

function fitText(ctx: CanvasRenderingContext2D, text: string, cx: number, cy: number, size: number, maxW: number, o: { weight?: number; color?: string; font?: string; italic?: boolean } = {}): void {
  ctx.save()
  ctx.font = `${o.italic ? 'italic ' : ''}${o.weight ?? 700} ${size}px ${o.font ?? SANS}`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  const tw = ctx.measureText(text).width
  ctx.translate(cx, cy)
  ctx.scale(Math.min(1, maxW / Math.max(1, tw)), 1)
  ctx.fillStyle = o.color ?? INK
  ctx.fillText(text, 0, 0)
  ctx.restore()
}

/** Доска с картинкой. */
function board(k: Kit, map: THREE.Texture, w: number, h: number, x: number, y: number, z: number, o: { parent?: THREE.Object3D; ry?: number; frame?: string } = {}): THREE.Group {
  const g = k.group(x, y, z, { parent: o.parent, ry: o.ry })
  k.box(w + 0.06, h + 0.06, 0.03, k.mat(o.frame ?? '#3a2818', { rough: 0.6 }), 0, -h / 2 - 0.03, -0.018, { parent: g })
  k.plane(w, h, k.mat('#ffffff', { map, rough: 0.85 }), 0, 0, 0.003, { parent: g })
  return g
}

// ───────────── фактуры ─────────────

/** Плитка «в шашку» по диагонали: чёрная и белая. */
function tileTex(): THREE.CanvasTexture {
  return canvasTex('ph-tile', 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#d8d0bc'
    ctx.fillRect(0, 0, w, h)
    const n = 8
    const s = w / n
    ctx.fillStyle = '#2a2622'
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if ((i + j) % 2) ctx.fillRect(i * s, j * s, s, s)
    ctx.strokeStyle = 'rgba(120,110,96,0.6)'
    for (let i = 0; i <= n; i++) {
      ctx.beginPath()
      ctx.moveTo(i * s, 0)
      ctx.lineTo(i * s, h)
      ctx.moveTo(0, i * s)
      ctx.lineTo(w, i * s)
      ctx.stroke()
    }
    stains(ctx, w, h, rnd, 12, 0.18, 0.4)
    speckle(ctx, w, h, rnd, 3000, 0.1)
  })
}

/** Ярлычки ящиков аптечного шкафа — латынь. */
function drawersTex(): THREE.CanvasTexture {
  const names = ['RAD. VALER.', 'FOL. SENNAE', 'FLOR. CHAM.', 'SAL CARL.', 'MAGN. UST.', 'SULF. DEP.', 'AMYLUM', 'BOR. ACID.', 'HERBA ABS.', 'CORT. CHIN.', 'PULV. LIQ.', 'SEM. LINI', 'TALCUM', 'ZINC. OXYD.', 'BISM. NITR.', 'RHIZ. RHEI', 'FOL. MENTH.', 'NATR. BIC.', 'FL. TILIAE', 'LICHEN ISL.']
  return canvasTex('ph-drawers', 512, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#5a3a24'
    ctx.fillRect(0, 0, w, h)
    const cols = 5
    const rows = 4
    const cw = w / cols
    const rh = h / rows
    for (let i = 0; i < cols; i++)
      for (let j = 0; j < rows; j++) {
        const x = i * cw
        const y = j * rh
        ctx.fillStyle = `rgba(0,0,0,${0.2 + rnd() * 0.1})`
        ctx.fillRect(x + 2, y + 2, cw - 4, rh - 4)
        ctx.fillStyle = '#6e4a2e'
        ctx.fillRect(x + 4, y + 4, cw - 8, rh - 8)
        ctx.fillStyle = '#ece4cc'
        ctx.fillRect(x + cw * 0.2, y + rh * 0.22, cw * 0.6, rh * 0.26)
        fitText(ctx, names[(i + j * cols) % names.length], x + cw / 2, y + rh * 0.35, 13, cw * 0.56, { font: SERIF, weight: 700 })
        ctx.fillStyle = '#c9a24a'
        ctx.beginPath()
        ctx.arc(x + cw / 2, y + rh * 0.7, 5, 0, Math.PI * 2)
        ctx.fill()
      }
    stains(ctx, w, h, rnd, 8, 0.15, 0.3)
  })
}

/** Ярлык молочной банки с ядом: череп, кости, «ЯДЪ», латынь. */
function poisonTex(name: string): THREE.CanvasTexture {
  return canvasTex('ph-poison-' + name, 128, 128, (ctx, w, h) => {
    ctx.fillStyle = '#f4f1ea'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = INK
    ctx.fillRect(10, 14, w - 20, 70)
    ctx.fillStyle = '#f4f1ea'
    ctx.beginPath()
    ctx.arc(64, 42, 16, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillRect(56, 52, 16, 12)
    ctx.fillStyle = INK
    ctx.beginPath()
    ctx.arc(58, 40, 4, 0, Math.PI * 2)
    ctx.arc(70, 40, 4, 0, Math.PI * 2)
    ctx.fill()
    ctx.strokeStyle = '#f4f1ea'
    ctx.lineWidth = 5
    ctx.beginPath()
    ctx.moveTo(40, 66)
    ctx.lineTo(88, 78)
    ctx.moveTo(88, 66)
    ctx.lineTo(40, 78)
    ctx.stroke()
    fitText(ctx, 'ЯДЪ', 64, 98, 22, 100, { color: RED, font: SERIF })
    fitText(ctx, name, 64, 118, 13, 104, { font: SERIF })
  })
}

/** Плакат «Крем Анго» — дама с белым лицом и надпись из романа. */
function angotTex(): THREE.CanvasTexture {
  return canvasTex('ph-angot', 384, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#e8dcc0'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = INK
    ctx.lineWidth = 6
    ctx.strokeRect(10, 10, w - 20, h - 20)
    fitText(ctx, 'КРЕМ', w / 2, 52, 44, w - 60, { font: SERIF })
    fitText(ctx, 'АНГО', w / 2, 104, 66, w - 60, { font: SERIF, color: RED })
    // дама в профиль: белое лицо, тёмная причёска
    ctx.fillStyle = '#2a221c'
    ctx.beginPath()
    ctx.ellipse(w / 2 + 10, 210, 66, 74, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#fbf8f0'
    ctx.beginPath()
    ctx.ellipse(w / 2 - 6, 226, 48, 60, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#2a221c'
    ctx.fillRect(w / 2 - 40, 300, 80, 40)
    ctx.beginPath()
    ctx.arc(w / 2 - 18, 222, 4, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = RED
    ctx.fillRect(w / 2 - 26, 258, 18, 5)
    const lines = ['против загара', 'и веснушек,', 'придает исключительную', 'белизну коже']
    lines.forEach((s, i) => fitText(ctx, s, w / 2, 372 + i * 32, 26, w - 50, { font: SERIF, italic: true, weight: 600 }))
    stains(ctx, w, h, rnd, 6, 0.12, 0.3)
  })
}

/** Плакат «Пудра Рашель» — золотистая дама и обещание «не достижимого в природе загара». */
function rachelTex(): THREE.CanvasTexture {
  return canvasTex('ph-rachel', 384, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#d8b878'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = '#5a3a1a'
    ctx.lineWidth = 6
    ctx.strokeRect(10, 10, w - 20, h - 20)
    fitText(ctx, 'ПУДРА', w / 2, 52, 44, w - 60, { font: SERIF, color: '#4a2e14' })
    fitText(ctx, 'РАШЕЛЬ', w / 2, 104, 62, w - 60, { font: SERIF, color: '#4a2e14' })
    ctx.fillStyle = '#5a3a1a'
    ctx.beginPath()
    ctx.ellipse(w / 2, 214, 70, 76, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#c8945a'
    ctx.beginPath()
    ctx.ellipse(w / 2, 230, 50, 60, 0, 0, Math.PI * 2)
    ctx.fill()
    // пуховка и коробочка
    ctx.fillStyle = '#f0e2c0'
    ctx.beginPath()
    ctx.arc(w / 2 + 70, 300, 24, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#8a5a2a'
    ctx.fillRect(w / 2 - 100, 300, 50, 24)
    const lines = ['золотистого цвета,', 'придает телу ровный,', 'не достижимый', 'в природе загар']
    lines.forEach((s, i) => fitText(ctx, s, w / 2, 372 + i * 32, 26, w - 50, { font: SERIF, italic: true, weight: 600, color: '#3a2410' }))
    stains(ctx, w, h, rnd, 6, 0.14, 0.3)
  })
}

/** Этикетка «Титаника»: пароход, «радикальный черный цвет». */
function titanicTex(): THREE.CanvasTexture {
  return canvasTex('ph-titanic', 128, 160, (ctx, w, h) => {
    ctx.fillStyle = '#e8dcc0'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = '#8a1e14'
    ctx.lineWidth = 5
    ctx.strokeRect(5, 5, w - 10, h - 10)
    fitText(ctx, '«ТИТАНИКЪ»', w / 2, 28, 20, w - 20, { font: SERIF, color: '#8a1e14' })
    // пароход с четырьмя трубами
    ctx.fillStyle = INK
    ctx.beginPath()
    ctx.moveTo(14, 84)
    ctx.lineTo(114, 84)
    ctx.lineTo(104, 100)
    ctx.lineTo(22, 100)
    ctx.fill()
    ctx.fillRect(28, 72, 72, 12)
    for (let i = 0; i < 4; i++) ctx.fillRect(36 + i * 16, 54, 8, 18)
    ctx.fillStyle = 'rgba(40,60,80,0.6)'
    ctx.fillRect(8, 100, w - 16, 10)
    fitText(ctx, 'краска для волос', w / 2, 124, 13, w - 20, { font: SERIF, italic: true, weight: 600 })
    fitText(ctx, 'черный цвет', w / 2, 142, 13, w - 20, { font: SERIF, weight: 700 })
  })
}

/** Улица за витриной: дома напротив, мостки, телеграфный столб. */
function streetTex(kind: 'day' | 'evening'): THREE.CanvasTexture {
  return canvasTex('ph-street-' + kind, 512, 256, (ctx, w, h, rnd) => {
    const g = ctx.createLinearGradient(0, 0, 0, h)
    g.addColorStop(0, kind === 'day' ? '#c4ccc8' : '#4a5668')
    g.addColorStop(1, kind === 'day' ? '#e6e0cc' : '#8a7a68')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    for (let x = -20; x < w; x += 120 + rnd() * 40) {
      const hh = 70 + rnd() * 50
      ctx.fillStyle = kind === 'day' ? ['#9a8a6a', '#8a7a62', '#a89878'][Math.floor(rnd() * 3)] : '#2a2a30'
      ctx.fillRect(x, h - 60 - hh, 100, hh)
      ctx.fillStyle = kind === 'day' ? '#5a4a3a' : '#1a1a20'
      ctx.beginPath()
      ctx.moveTo(x - 8, h - 60 - hh)
      ctx.lineTo(x + 50, h - 92 - hh)
      ctx.lineTo(x + 108, h - 60 - hh)
      ctx.fill()
      ctx.fillStyle = kind === 'day' ? '#3a3a3a' : 'rgba(240,190,110,0.8)'
      ctx.fillRect(x + 18, h - 50 - hh * 0.7, 18, 22)
      ctx.fillRect(x + 62, h - 50 - hh * 0.7, 18, 22)
    }
    ctx.fillStyle = kind === 'day' ? '#7a6a52' : '#3a3028'
    ctx.fillRect(0, h - 60, w, 60)
    ctx.fillStyle = kind === 'day' ? '#a89070' : '#5a4a3a'
    ctx.fillRect(0, h - 40, w, 10)
    ctx.fillStyle = kind === 'day' ? '#3a2e24' : '#141210'
    ctx.fillRect(380, 20, 7, h - 60)
    ctx.fillRect(360, 30, 46, 5)
  })
}

// ───────────── комната ─────────────

interface Room {
  street: THREE.MeshBasicMaterial
  lamp: { glow: THREE.Mesh; light: THREE.PointLight }
  bell: THREE.Group
}

function room(k: Kit): Room {
  const g = k.group()
  const W = X1 - X0
  const D = ZF - ZB
  const CZ = (ZB + ZF) / 2
  k.box(W + 2 * T, 0.1, D, k.texN(tileTex(), W / 1.6, D / 1.6, { rough: 0.4 }), 0, -0.1, CZ, { parent: g })
  k.box(W + 2 * T + 0.2, 0.5, 0.3, k.mat('#5a5046', { rough: 1 }), 0, -0.6, ZF + 0.1, { parent: g })
  const wallM = k.tex(plaster('#c8c4b4', { worn: 0.35, key: 'ph-wall' }), [3, 3], { rough: 0.9 })
  const panelM = k.tex(planks('#4a5a52', { dir: 'v', n: 10, worn: 0.4, key: 'ph-panel' }), [1.6, 1.1], { rough: 0.5 })
  // задняя стена (за шкафом), левая — витрина и дверь, правая — глухая
  wall(k, W, H, wallM, X0, 0, ZB, [[LAB.x0 - X0, 0, LAB.x1 - LAB.x0, LAB.h]], { parent: g, thick: T })
  const left = k.group(X0, 0, ZF, { parent: g, ry: 90 })
  wall(k, D, H, wallM, 0, 0, 0, [[ZF - SHOP.z1, SHOP.y0, SHOP.z1 - SHOP.z0, SHOP.y1 - SHOP.y0], [ZF - DOOR.z1, 0, DOOR.z1 - DOOR.z0, DOOR.h]], { parent: left, thick: T })
  const right = k.group(X1, 0, ZB, { parent: g, ry: -90 })
  wall(k, D, H, wallM, 0, 0, 0, [], { parent: right, thick: T })
  // деревянная панель по низу боковых стен
  k.box(0.02, 1.05, ZF - ZB - 0.02, panelM, X1 - 0.012, 0, CZ, { parent: g })
  k.box(0.02, 1.05, DOOR.z0 - SHOP.z0 - 0.04, panelM, X0 + 0.012, 0, (DOOR.z0 + SHOP.z0) / 2 - 0.02, { parent: g })
  k.box(0.02, 1.05, SHOP.z0 - ZB - 0.02, panelM, X0 + 0.012, 0, (SHOP.z0 + ZB) / 2, { parent: g })
  k.box(0.02, 1.05, ZF - DOOR.z1 - 0.02, panelM, X0 + 0.012, 0, (DOOR.z1 + ZF) / 2, { parent: g })
  // потолок (срезан у края), карниз
  const CF = ZF - 0.8
  k.box(W + 2 * T, 0.2, CF - ZB, k.mat('#e8e2d4', { rough: 1 }), 0, H, (ZB + CF) / 2, { parent: g })
  k.box(W + 2 * T, 0.1, 0.14, k.mat('#c8bea8', { rough: 0.8 }), 0, H - 0.1, CF - 0.07, { parent: g })
  // крыша над разрезом — для узкого экрана
  k.box(W + 2 * T + 0.6, 0.12, D + 0.8, k.mat('#4a3a30', { rough: 0.9 }), 0, H + 0.6, CZ, { parent: g, rx: 0 })
  k.box(W + 2 * T, 0.6, 0.2, k.mat('#8a7a62', { rough: 1 }), 0, H + 0.0, ZB - T, { parent: g })
  k.bake(g)

  // витрина: рама, аптечные шары на подставке, вывеска «АПТЕКА» наоборот (изнутри)
  const sw = k.group(X0 + 0.02, 0, 0, { ry: 90 })
  const frame = k.mat('#e4dccb', { rough: 0.7 })
  const zc = (SHOP.z0 + SHOP.z1) / 2
  const sh = SHOP.y1 - SHOP.y0
  const swd = SHOP.z1 - SHOP.z0
  for (const dz of [-swd / 2, 0, swd / 2]) k.box(0.07, sh, 0.1, frame, -(zc + dz), SHOP.y0, 0, { parent: sw })
  for (const y of [SHOP.y0, SHOP.y0 + sh * 0.7, SHOP.y1]) k.box(swd + 0.07, 0.07, 0.1, frame, -zc, y - 0.035, 0, { parent: sw })
  k.box(swd + 0.3, 0.06, 0.4, frame, -zc, SHOP.y0 - 0.06, 0.18, { parent: sw })
  k.bake(sw)
  k.plane(swd, sh, k.mat('#c0ccc8', { rough: 0.05, metal: 0.3, transparent: true, opacity: 0.16 }), X0 - 0.08, SHOP.y0 + sh / 2, zc, { ry: 90 })
  const street = k.glow('#ffffff', 1, streetTex('day'))
  k.plane(7, 4, street, X0 - T - 1.6, 1.8, zc + 0.5, { ry: 90 })
  // шары: стеклянные колбы на ножках — красная и зелёная вода
  const glassBall = (z: number, color: string) => {
    const bg = k.group(X0 + 0.32, SHOP.y0, z)
    k.cyl(0.07, 0.12, 0.06, k.mat('#2a2622', { rough: 0.4, metal: 0.5 }), 0, 0, 0, { parent: bg })
    k.cyl(0.03, 0.04, 0.22, k.mat('#c9a24a', { rough: 0.3, metal: 0.8 }), 0, 0.06, 0, { parent: bg })
    k.ball(0.2, k.mat(color, { rough: 0.05, metal: 0.1, transparent: true, opacity: 0.82 }), 0, 0.46, 0, { parent: bg })
    k.cyl(0.04, 0.05, 0.14, k.mat('#c9a24a', { rough: 0.3, metal: 0.8 }), 0, 0.64, 0, { parent: bg })
    k.ball(0.05, k.mat('#c9a24a', { rough: 0.3, metal: 0.8 }), 0, 0.8, 0, { parent: bg })
  }
  glassBall(zc - 0.55, '#c42a1e')
  glassBall(zc + 0.55, '#2e8a5a')
  // дверь с колокольчиком
  const dg = k.group(X0 + 0.04, 0, DOOR.z1)
  k.box(0.05, DOOR.h - 0.04, DOOR.z1 - DOOR.z0 - 0.06, k.mat('#5a3a26', { rough: 0.6 }), 0, 0, -(DOOR.z1 - DOOR.z0) / 2, { parent: dg })
  k.plane(DOOR.z1 - DOOR.z0 - 0.3, 0.8, k.mat('#c0ccc8', { rough: 0.05, metal: 0.3, transparent: true, opacity: 0.25 }), 0.03, 1.6, -(DOOR.z1 - DOOR.z0) / 2, { parent: dg, ry: 90 })
  k.ball(0.03, k.mat('#c9a24a', { rough: 0.3, metal: 0.8 }), 0.06, 1.0, -(DOOR.z1 - DOOR.z0) + 0.12, { parent: dg })
  const bellArm = k.group(X0 + 0.08, DOOR.h + 0.12, DOOR.z0 + 0.2)
  k.box(0.2, 0.02, 0.02, k.mat('#2a2622', { rough: 0.4, metal: 0.6 }), 0.1, 0, 0, { parent: bellArm })
  const bell = k.group(0.18, 0, 0, { parent: bellArm })
  k.lathe([[0.001, 0], [0.03, -0.01], [0.05, -0.06], [0.06, -0.08], [0.001, -0.07]], k.mat('#c9a24a', { rough: 0.25, metal: 0.9 }), 0, 0, 0, { parent: bell })
  // висячая лампа
  const lg = k.group(0.2, H, -1.4)
  k.cyl(0.006, 0.006, 0.8, k.mat('#2a2622', { metal: 0.5 }), 0, -0.8, 0, { parent: lg })
  k.lathe([[0.04, 0], [0.28, -0.14], [0.3, -0.18], [0.05, -0.04]], k.mat('#3e5a46', { rough: 0.4, side: THREE.DoubleSide }), 0, -0.76, 0, { parent: lg })
  const glow = k.ball(0.055, k.glow('#fff0c8'), 0, -0.88, 0, { parent: lg, cast: false })
  const light = point(k, [0.2, H - 1.0, -1.4], '#ffcf8a', 9, 9, 1.3)
  return { street, lamp: { glow, light }, bell }
}

// ───────────── аптечный шкаф ─────────────

function cabinet(k: Kit): void {
  const g = k.group()
  const wood = k.mat('#4a2e1c', { rough: 0.45 })
  const woodL = k.mat('#5e3c24', { rough: 0.45 })
  const zf = ZB + CAB.d
  const drawers = k.mat('#ffffff', { map: drawersTex(), rough: 0.6 })
  for (const [x0, x1] of [
    [CAB.x0, LAB.x0 - 0.12],
    [LAB.x1 + 0.12, CAB.x1],
  ]) {
    const w = x1 - x0
    const cx = (x0 + x1) / 2
    // нижняя часть — ящички
    k.box(w, 1.0, CAB.d, wood, cx, 0, ZB + CAB.d / 2, { parent: g })
    k.plane(w - 0.08, 0.86, drawers, cx, 0.52, zf + 0.004, { parent: g })
    k.box(w + 0.06, 0.05, CAB.d + 0.06, woodL, cx, 1.0, ZB + CAB.d / 2 + 0.02, { parent: g })
    // верх — открытые полки
    k.box(w, 1.95, 0.04, wood, cx, 1.05, ZB + 0.02, { parent: g })
    for (const dx of [-w / 2 + 0.03, w / 2 - 0.03]) k.box(0.06, 1.95, CAB.d - 0.08, wood, cx + dx, 1.05, ZB + (CAB.d - 0.08) / 2, { parent: g })
    for (const y of [1.48, 1.92, 2.36]) k.box(w - 0.1, 0.035, CAB.d - 0.1, woodL, cx, y, ZB + (CAB.d - 0.1) / 2, { parent: g })
    k.box(w + 0.12, 0.16, CAB.d, wood, cx, 3.0, ZB + CAB.d / 2, { parent: g })
    k.box(w + 0.2, 0.06, CAB.d + 0.1, woodL, cx, 3.16, ZB + CAB.d / 2 + 0.03, { parent: g })
  }
  // наличник двери в материальную и вывеска над ней
  for (const s of [-1, 1]) k.box(0.1, LAB.h + 0.1, 0.06, woodL, s > 0 ? LAB.x1 + 0.05 : LAB.x0 - 0.05, 0, ZB + 0.03, { parent: g })
  k.box(LAB.x1 - LAB.x0 + 0.3, 0.1, 0.06, woodL, 0, LAB.h, ZB + 0.03, { parent: g })
  k.bake(g)
  board(k, signTex('ph-mat', 2.2, 0.4, [{ text: 'МАТЕРИАЛЬНАЯ', size: 0.22, color: '#c9a24a', ls: 0.14, serif: true }], { bg: '#2a1e14', worn: 0.3 }), 1.0, 0.18, 0, LAB.h + 0.3, ZB + 0.04)
  board(k, signTex('ph-sign', 4.0, 0.5, [{ text: 'АПТЕКА', size: 0.34, color: PAPER, ls: 0.42, serif: true }], { bg: '#2a3a30', border: '#c9a24a', worn: 0.3 }), 1.9, 0.26, 0, 3.32, ZB + CAB.d + 0.02, { frame: '#1c1915' })
  // занавеска в проёме — за ней полумрак
  const curtain = k.mat('#6a5a46', { rough: 1, side: THREE.DoubleSide })
  k.plane(LAB.x1 - LAB.x0, LAB.h, curtain, 0, LAB.h / 2, ZB - T - 0.04, {})
  // склянки на полках: тёмное и прозрачное стекло, белые «молочные» банки с ядом
  const glassC = ['#3a2a1a', '#2a3a2a', '#5a3a1a', '#7a6a4a']
  const milk = k.mat('#f2efe6', { rough: 0.15, metal: 0.05 })
  const labels = ['ARSEN.', 'STRYCHN.', 'HYDRARG.', 'MORPH.', 'ATROP.', 'SUBLIM.']
  const sg = k.group()
  for (const [x0, x1] of [
    [CAB.x0 + 0.1, LAB.x0 - 0.2],
    [LAB.x1 + 0.2, CAB.x1 - 0.1],
  ])
    [1.48, 1.92, 2.36].forEach((y, row) => {
      for (let x = x0 + 0.06; x < x1 - 0.05; x += 0.13 + k.rnd() * 0.04) {
        const z = ZB + 0.18
        if (row === 1 && Math.floor(x * 7) % 3 === 0) {
          // молочная банка с ядом
          k.cyl(0.055, 0.055, 0.2, milk, x, y + 0.035, z, { parent: sg, seg: 12 })
          k.cyl(0.04, 0.05, 0.03, milk, x, y + 0.235, z, { parent: sg, seg: 12 })
          k.ball(0.022, k.mat('#2a2622', { rough: 0.4 }), x, y + 0.275, z, { parent: sg })
          x += 0.04
        } else {
          const m = k.mat(glassC[Math.floor(k.rnd() * glassC.length)], { rough: 0.1, metal: 0.2 })
          const hh = 0.12 + k.rnd() * 0.1
          k.cyl(0.035, 0.035, hh, m, x, y + 0.035, z, { parent: sg, seg: 8 })
          k.cyl(0.012, 0.025, 0.05, m, x, y + 0.035 + hh, z, { parent: sg, seg: 6 })
        }
      }
    })
  k.bake(sg)
  // ярлыки с черепом на банках среднего ряда — плашками перед банками
  let li = 0
  for (const [x0, x1] of [
    [CAB.x0 + 0.1, LAB.x0 - 0.2],
    [LAB.x1 + 0.2, CAB.x1 - 0.1],
  ]) {
    for (let x = x0 + 0.06; x < x1 - 0.05; x += 0.17) {
      if (Math.floor(x * 7) % 3 !== 0) continue
      k.plane(0.08, 0.08, k.mat('#ffffff', { map: poisonTex(labels[li % labels.length]), rough: 0.6 }), x, 1.92 + 0.14, ZB + 0.18 + 0.057, { cast: false })
      li++
    }
  }
}

// ───────────── прилавок ─────────────

interface Counter {
  klopovar: THREE.Group
  klopHome: { p: THREE.Vector3; parent: THREE.Object3D }
  lipstick: THREE.Group
  flask: THREE.Group
  money: THREE.Group
  angotJar: THREE.Group
}

function counter(k: Kit): Counter {
  const g = k.group()
  const W = CNT.x1 - CNT.x0
  // «красный лакированный прилавок»
  const lacquer = k.mat('#a3261a', { rough: 0.22, metal: 0.05 })
  const lacquerD = k.mat('#7a1c12', { rough: 0.3 })
  const top = k.mat('#5a2e1e', { rough: 0.25 })
  k.box(W, CNT.h - 0.05, CNT.d, lacquer, 0, 0.06, CNT.z, { parent: g })
  k.box(W + 0.04, 0.07, CNT.d + 0.04, lacquerD, 0, 0, CNT.z, { parent: g })
  k.box(W + 0.1, 0.05, CNT.d + 0.12, top, 0, CNT.h, CNT.z + 0.02, { parent: g })
  // филёнки по фасаду
  for (let x = CNT.x0 + 0.45; x < CNT.x1; x += 0.86) k.box(0.62, 0.62, 0.02, lacquerD, x, 0.2, CNT.z + CNT.d / 2 + 0.008, { parent: g })
  // витринка с косметикой на левом краю
  const vc = k.group(CNT.x0 + 0.62, CNT.h + 0.05, CNT.z + 0.02, { parent: g })
  k.box(0.9, 0.04, 0.46, k.mat('#3a2418', { rough: 0.5 }), 0, 0, 0, { parent: vc })
  for (const [x, z] of [
    [-0.43, -0.21],
    [0.43, -0.21],
    [-0.43, 0.21],
    [0.43, 0.21],
  ])
    k.box(0.03, 0.3, 0.03, k.mat('#c9a24a', { rough: 0.3, metal: 0.8 }), x, 0.04, z, { parent: vc })
  k.box(0.9, 0.03, 0.46, k.mat('#c9a24a', { rough: 0.3, metal: 0.8 }), 0, 0.33, 0, { parent: vc })
  // баночки крема Анго, коробочки, помада
  for (let i = 0; i < 5; i++) {
    k.cyl(0.04, 0.04, 0.05, k.mat('#f4f0e6', { rough: 0.2 }), -0.32 + i * 0.15, 0.04, -0.08, { parent: vc, seg: 12 })
    k.cyl(0.042, 0.042, 0.015, k.mat('#c9a24a', { rough: 0.3, metal: 0.8 }), -0.32 + i * 0.15, 0.09, -0.08, { parent: vc, seg: 12 })
  }
  for (let i = 0; i < 3; i++) k.box(0.1, 0.03, 0.08, k.mat('#d8b878', { rough: 0.6 }), -0.25 + i * 0.22, 0.04, 0.12, { parent: vc })
  // весы
  const sc = k.group(1.3, CNT.h + 0.05, CNT.z - 0.12, { parent: g })
  const brass = k.mat('#c9a24a', { rough: 0.25, metal: 0.85 })
  k.box(0.44, 0.05, 0.16, k.mat('#2a1e14', { rough: 0.4 }), 0, 0, 0, { parent: sc })
  k.cyl(0.02, 0.025, 0.36, brass, 0, 0.05, 0, { parent: sc })
  k.box(0.46, 0.015, 0.02, brass, 0, 0.4, 0, { parent: sc })
  for (const s of [-1, 1]) {
    k.tube([[s * 0.22, 0.4, 0], [s * 0.18, 0.2, 0.06], [s * 0.22, 0.14, 0], [s * 0.26, 0.2, -0.06], [s * 0.22, 0.4, 0]], 0.002, brass, { parent: sc, cast: false })
    k.cyl(0.08, 0.06, 0.015, brass, s * 0.22, 0.13, 0, { parent: sc, seg: 16 })
  }
  // рецептурная книга, ступка с пестиком, звонок
  k.box(0.3, 0.05, 0.22, k.mat('#2a3a4a', { rough: 0.6 }), 0.55, CNT.h + 0.05, CNT.z + 0.05, { parent: g, ry: -12 })
  k.lathe([[0.001, 0], [0.07, 0], [0.09, 0.08], [0.08, 0.09], [0.06, 0.03], [0.001, 0.03]], k.mat('#e8e2d6', { rough: 0.3 }), 0.3, CNT.h + 0.05, CNT.z - 0.14, { parent: g })
  k.cyl(0.012, 0.018, 0.16, k.mat('#e8e2d6', { rough: 0.3 }), 0.3, CNT.h + 0.1, CNT.z - 0.14, { parent: g, rz: 20 })
  k.bake(g)
  // стекло витринки
  k.box(0.86, 0.28, 0.42, k.mat('#d8e2de', { rough: 0.05, metal: 0.1, transparent: true, opacity: 0.18 }), CNT.x0 + 0.62, CNT.h + 0.09, CNT.z + 0.02, {})
  // «молочные банки с ядом» и на самом прилавке — вокруг Липы
  const milk = k.mat('#f2efe6', { rough: 0.15, metal: 0.05 })
  for (const [x, z, s] of [
    [-0.25, -2.0, 1.4],
    [0.75, -2.02, 1.3],
    [1.05, -1.98, 1.1],
  ] as [number, number, number][]) {
    const jg = k.group(x, CNT.h + 0.05, z)
    k.cyl(0.055 * s, 0.055 * s, 0.2 * s, milk, 0, 0, 0, { parent: jg, seg: 14 })
    k.cyl(0.04 * s, 0.05 * s, 0.03 * s, milk, 0, 0.2 * s, 0, { parent: jg, seg: 14 })
    k.ball(0.022 * s, k.mat('#2a2622', { rough: 0.4 }), 0, 0.24 * s, 0, { parent: jg })
    k.plane(0.08 * s, 0.08 * s, k.mat('#ffffff', { map: poisonTex(['ARSEN.', 'SUBLIM.', 'STRYCHN.'][Math.round(x * 3) % 3 >= 0 ? Math.abs(Math.round(x * 3)) % 3 : 0]), rough: 0.6 }), 0, 0.11 * s, 0.056 * s, { parent: jg, cast: false })
  }
  // клоповар: «по принципу самовара, но… лейка»: жестяной бак с трубой-топкой, ручка, длинный носик с ситечком
  // носиком влево — прочь от Липы, чтобы не перечёркивать его в кадре
  const kp = k.group(-0.5, CNT.h + 0.05, CNT.z + 0.1, { ry: 180 })
  const tin =k.mat('#a8a294', { rough: 0.3, metal: 0.75 })
  const tinD = k.mat('#6a665e', { rough: 0.4, metal: 0.6 })
  k.lathe([[0.001, 0], [0.11, 0], [0.13, 0.02], [0.13, 0.22], [0.11, 0.26], [0.04, 0.27], [0.001, 0.27]], tin, 0, 0.04, 0, { parent: kp })
  k.cyl(0.07, 0.09, 0.04, tinD, 0, 0, 0, { parent: kp, seg: 14 })
  k.cyl(0.03, 0.03, 0.16, tinD, 0, 0.3, 0, { parent: kp })
  k.cyl(0.05, 0.03, 0.03, tinD, 0, 0.46, 0, { parent: kp })
  k.tube([[0.11, 0.08, 0], [0.24, 0.16, 0], [0.36, 0.3, 0], [0.42, 0.36, 0]], 0.014, tin, { parent: kp })
  k.cyl(0.04, 0.012, 0.05, tin, 0.42, 0.36, 0, { parent: kp, rz: -55 })
  k.tube([[-0.11, 0.22, 0], [-0.2, 0.26, 0], [-0.2, 0.1, 0], [-0.11, 0.08, 0]], 0.012, tinD, { parent: kp })
  // губная помада — продана вместе с клоповаром
  const lipstick = k.group(-1.42, CNT.h + 0.05, CNT.z + 0.22)
  k.cyl(0.012, 0.012, 0.06, k.mat('#c9a24a', { rough: 0.3, metal: 0.8 }), 0, 0, 0, { parent: lipstick })
  k.cyl(0.009, 0.01, 0.025, k.mat(RED, { rough: 0.4 }), 0, 0.06, 0, { parent: lipstick })
  // флакон «Титаника»: квадратный, тёмного стекла, с этикеткой
  const flask = k.group(2.3, CNT.h + 0.05, CNT.z + 0.16)
  const dark = k.mat('#1a1614', { rough: 0.1, metal: 0.3 })
  k.box(0.06, 0.13, 0.06, dark, 0, 0, 0, { parent: flask })
  k.cyl(0.012, 0.02, 0.03, dark, 0, 0.13, 0, { parent: flask })
  k.cyl(0.016, 0.016, 0.02, k.mat('#5a2a1a', { rough: 0.6 }), 0, 0.16, 0, { parent: flask })
  k.plane(0.05, 0.065, k.mat('#ffffff', { map: titanicTex(), rough: 0.7 }), 0, 0.06, 0.031, { parent: flask, cast: false })
  flask.visible = false
  // деньги: «три рубля двенадцать копеек» — трёхрублёвка и медяки
  const money = k.group(2.5, CNT.h + 0.051, CNT.z + 0.12)
  k.plane(0.14, 0.08, k.mat('#8aa070', { rough: 1 }), 0, 0.001, 0, { parent: money, rx: -90, rz: 12, cast: false })
  for (let i = 0; i < 4; i++) k.cyl(0.011, 0.011, 0.004, k.mat('#b07a3a', { rough: 0.3, metal: 0.8 }), 0.1 + i * 0.025, 0, 0.02 * (i % 2), { parent: money, cast: false })
  money.visible = false
  // баночка крема — в руке у Липы, когда он «с нервностью» предлагает его свояченице
  const angotJar = new THREE.Group()
  k.cyl(0.04, 0.04, 0.05, k.mat('#f4f0e6', { rough: 0.2 }), 0, 0, 0, { parent: angotJar, seg: 12 })
  k.cyl(0.042, 0.042, 0.015, k.mat('#c9a24a', { rough: 0.3, metal: 0.8 }), 0, 0.05, 0, { parent: angotJar, seg: 12 })
  return { klopovar: kp, klopHome: { p: kp.position.clone(), parent: k.root }, lipstick, flask, money, angotJar }
}

// ───────────── обстановка у правой стены ─────────────

function rightWall(k: Kit): THREE.Object3D {
  board(k, angotTex(), 0.62, 0.82, X1 - 0.02, 1.85, -2.6, { ry: -90, frame: '#2a1e14' })
  board(k, rachelTex(), 0.62, 0.82, X1 - 0.02, 1.85, -1.2, { ry: -90, frame: '#2a1e14' })
  // диванчик для ждущих
  const g = k.group()
  const wood = k.mat('#4a2e1c', { rough: 0.45 })
  const leather = k.mat('#3a3a32', { rough: 0.6 })
  k.box(0.5, 0.4, 1.4, wood, X1 - 0.3, 0, -0.1, { parent: g })
  k.box(0.48, 0.1, 1.36, leather, X1 - 0.3, 0.4, -0.1, { parent: g })
  k.box(0.1, 0.5, 1.36, leather, X1 - 0.08, 0.48, -0.1, { parent: g })
  // фикус в кадке, часы на стене
  k.cyl(0.18, 0.14, 0.34, k.mat('#6a4a30', { rough: 0.8 }), X1 - 0.4, 0, -3.7, { parent: g })
  k.bake(g)
  const fk = k.group(X1 - 0.4, 0.34, -3.7)
  const leaf = k.mat('#2e3e26', { rough: 0.6 })
  k.cyl(0.015, 0.02, 1.1, k.mat('#4a3a2a', { rough: 1 }), 0, 0, 0, { parent: fk })
  for (let i = 0; i < 14; i++) {
    const a = i * 2.4
    const y = 0.4 + (i / 14) * 0.85
    k.ball(0.09, leaf, Math.cos(a) * 0.14, y, Math.sin(a) * 0.14, { parent: fk, scale: [1, 0.35, 0.55] }).rotation.y = -a
  }
  k.bake(fk)
  const clock = k.group(X1 - 0.03, 2.75, -1.9, { ry: -90 })
  k.cyl(0.2, 0.2, 0.06, k.mat('#3a2818', { rough: 0.5 }), 0, 0, 0, { parent: clock, rx: 90, seg: 20 })
  k.cyl(0.17, 0.17, 0.01, k.mat('#efe8d4', { rough: 0.6 }), 0, 0, 0.06, { parent: clock, rx: 90, seg: 20 })
  const hand = k.box(0.008, 0.13, 0.004, k.mat(INK), 0, 0, 0.072, { parent: clock, rz: 160 })
  return hand
}

// ───────────── люди ─────────────

const STAND: Pose = { lean: 0, twist: 0, sit: false }
const OFFER: Arm = [70, -10, 30, 0]
const HOLD2: Arm = [52, -14, 76, -30]

function people(k: Kit, C: Counter, R: Room): void {
  let clock = 0
  k.anim((t) => (clock = t))
  const sL = LIPA.h / 1.75
  const sI = IPPOLIT_HAT.h / 1.75
  const sS = SVOYACH.h / 1.75

  // ── Липа ──
  const lipa = doll(k, LIPA, LIPA_AT[0], LIPA_AT[1], { ...STAND, turn: -6, armL: ARMS.down, armR: ARMS.down })
  k.talker('lipa', lipa)
  lipa.armR.c.add(C.angotJar)
  C.angotJar.position.set(0, -0.1 * sL, 0.03 * sL)
  C.angotJar.visible = false
  const lipaFlask = C.flask.clone()
  lipa.armR.c.add(lipaFlask)
  lipaFlask.position.set(0, -0.14 * sL, 0.035 * sL)
  lipaFlask.visible = false

  // ── свояченица брандмейстера ──
  const svoy = doll(k, SVOYACH, SVOY_AT[0], SVOY_AT[1], { ...STAND, turn: 150 })
  k.talker('svoyach', svoy)

  // ── Ипполит Матвеевич ──
  const ipp = doll(k, IPPOLIT_HAT, IPP_WAIT[0], IPP_WAIT[1], { ...STAND, turn: 70 })
  k.talker('ipp', ipp)
  const ippFlask = C.flask.clone()
  ipp.armR.c.add(ippFlask)
  ippFlask.position.set(0, -0.12 * sI, 0.04 * sI)
  ippFlask.visible = false

  let svSt = '-'
  let ipSt = '-'
  const apply = (f: Record<string, string>) => {
    const sv = ['angot', 'buy'].includes(f.svoy) ? f.svoy : ''
    const ip = ['wait', 'ask', 'offer', 'titanic', 'pay'].includes(f.ipp) ? f.ipp : ''
    if (sv !== svSt) {
      svSt = sv
      svoy.root.visible = sv !== ''
      // клоповар: на прилавке — или у неё в руках, если купила
      if (sv === 'buy') {
        svoy.armL.c.add(C.klopovar)
        C.klopovar.position.set(0.02, -0.34 * sS, 0.08 * sS)
        C.klopovar.rotation.set(0, -Math.PI / 2, 0)
      } else {
        k.root.add(C.klopovar)
        C.klopovar.position.copy(C.klopHome.p)
        C.klopovar.rotation.set(0, Math.PI, 0)
      }
      C.lipstick.visible = sv !== 'buy'
      if (sv) svoy.place(SVOY_AT[0], SVOY_AT[1], 150).set({ ...STAND, bow: 2, head: [-10, -4, 0], armL: sv === 'buy' ? [30, 6, 40, 0] : ARMS.down, armR: sv === 'buy' ? [60, -14, 90, -30] : [20, -10, 60, -30] })
    }
    if (ip !== ipSt) {
      ipSt = ip
      ipp.root.visible = ip !== ''
      ippFlask.visible = ip === 'titanic'
      lipaFlask.visible = ip === 'offer'
      C.flask.visible = ip === 'pay'
      C.money.visible = ip === 'pay'
      // ждёт у правой стены, разглядывая плакаты-соперники
      if (ip === 'wait') ipp.place(IPP_WAIT[0], IPP_WAIT[1], 70).set({ ...STAND, bow: 2, head: [-20, -6, 0], armL: ARMS.back, armR: ARMS.back })
      else if (ip) {
        const turn = -96
        if (ip === 'titanic') ipp.place(IPP_ASK[0], IPP_ASK[1], turn).set({ ...STAND, bow: 10, head: [0, 26, 0], armL: HOLD2, armR: [48, -16, 84, -40] })
        else if (ip === 'pay') ipp.place(IPP_ASK[0], IPP_ASK[1], turn).set({ ...STAND, bow: 14, head: [0, 22, 0], armL: ARMS.down, armR: OFFER })
        else ipp.place(IPP_ASK[0], IPP_ASK[1], turn).set({ ...STAND, bow: 3, head: [0, 4, 0], armL: ARMS.down, armR: ARMS.down })
      }
    }
    // Липа: кому он отвечает
    C.angotJar.visible = svSt === 'angot'
    const toIpp = !svSt && !!ipSt && ipSt !== 'wait'
    const at = toIpp ? LIPA_IPP : LIPA_AT
    if (Math.hypot(lipa.root.position.x - at[0], lipa.root.position.z - at[1]) > 0.05) lipa.place(at[0], at[1])
    if (svSt === 'angot') lipa.set({ ...STAND, turn: -38, bow: 8, head: [0, 4, 0], armR: OFFER, armL: [30, 10, 50, 0] })
    else if (svSt === 'buy') lipa.set({ ...STAND, turn: -40, bow: 10, head: [0, 8, 0], armR: [60, -10, 40, 0], armL: [60, 10, 40, 0] })
    else if (ipSt === 'offer') lipa.set({ ...STAND, turn: 44, bow: 10, head: [0, 4, 0], armR: OFFER, armL: ARMS.down })
    else if (toIpp) lipa.set({ ...STAND, turn: 40, bow: 4, head: [0, 2, 0], armL: [16, -10, 60, -34], armR: [16, -10, 60, -34] })
    else lipa.set({ ...STAND, turn: -6, bow: 4, head: [0, 10, 0], armL: ARMS.front, armR: ARMS.front })
  }
  k.flagHooks.push(apply)

  // колокольчик
  k.fx('bell', 1.6, (p) => {
    R.bell.rotation.x = Math.sin(p * Math.PI * 8) * 0.5 * (1 - p)
  })

  // ── живая игра ──
  k.anim((t) => {
    // Липа «с нервностью»: переминается, трясёт рукой с кремом, поправляет бородку
    const nerv = Math.sin(t * 5.3) * 0.5 + Math.sin(t * 8.1) * 0.5
    if (svSt === 'angot') {
      lipa.v.armR0 = OFFER[0] + nerv * 8
      lipa.v.headY = Math.sin(t * 1.7) * 10
      if (Math.sin(t * 1.2) > -0.2) lipa.say(0.3)
      // она требует, указывая на плакат с пудрой
      const q = (t * 0.25) % 1
      const point2 = smooth(0.1, 0.2, q) * (1 - smooth(0.55, 0.65, q))
      svoy.v.armR0 = lerp(20, 110, point2)
      svoy.v.armR1 = lerp(-10, -50, point2)
      svoy.v.armR2 = lerp(60, 10, point2)
      svoy.v.headY = lerp(-10, -50, point2)
      svoy.v.turn = lerp(150, 120, point2)
      if (Math.sin(t * 1.5 + 1) > 0) svoy.say(0.3)
    } else if (svSt === 'buy') {
      lipa.v.armR0 = 60 + nerv * 4
      svoy.v.headY = Math.sin(t * 0.6) * 12
    }
    if (ipSt === 'titanic') {
      // «повертел в руках квадратный флакон»
      ippFlask.rotation.y = Math.sin(t * 1.4) * 1.4
      ippFlask.rotation.x = Math.sin(t * 0.9) * 0.4
      ipp.v.headX = 26 + Math.sin(t * 0.7) * 4
    } else if (ipSt === 'offer') {
      lipaFlask.rotation.y = Math.sin(t * 2) * 0.3
      lipa.v.armR0 = OFFER[0] + nerv * 5
    } else if (ipSt === 'wait') {
      ipp.v.headY = -20 + Math.sin(t * 0.3) * 25
    }
    void clock
  })
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  day: {
    sky: ['#9aaab2', '#cdd0c4', '#ebe3cc'],
    sun: { dir: [-0.62, 0.55, 0.56], color: '#fff2d8', power: 2.2 },
    hemi: { sky: '#e8e8e0', ground: '#7d6c56', power: 1.5 },
    fog: { color: '#d9d3c1', density: 0.006 },
    exposure: 1.3,
    sat: 0.46,
    vignette: 0.42,
  },
  evening: {
    sky: ['#3e4e60', '#6c7c8a', '#a9aeac'],
    sun: { dir: [-0.6, 0.25, 0.75], color: '#b9c6d8', power: 0.9 },
    hemi: { sky: '#8a96a4', ground: '#3e3832', power: 1.0 },
    fog: { color: '#8f9aa4', density: 0.01 },
    exposure: 1.45,
    sat: 0.44,
    lit: true,
    vignette: 0.55,
  },
}

export const pharmacy3d: Scene3D = {
  id: 'pharmacy',
  title: 'Аптека',
  fov: 32,
  shadow: { center: [0, 1.4, -1.5], size: 6 },
  cast: [LIPA, SVOYACH, IPPOLIT_HAT],
  defaultTime: 'day',
  times,
  build(k) {
    const R = room(k)
    cabinet(k)
    const C = counter(k)
    const hand = rightWall(k)
    people(k, C, R)
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(pharmacy3d.hotspots)) k.ball(0.02, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
    const fill = point(k, [0.5, 2.2, 2.6], '#fff0dc', 3.2, 12, 1.1)
    const shelfLight = point(k, [0, 2.6, -3.0], '#fff2e0', 2.2, 5, 1.3)
    k.timed.push((time, lit) => {
      R.lamp.glow.visible = R.lamp.light.visible = lit
      fill.intensity = lit ? 2.4 : 3.2
      fill.color.set(lit ? '#ffd6a0' : '#fff0dc')
      shelfLight.intensity = lit ? 1.4 : 2.2
      R.street.map = streetTex(time === 'evening' ? 'evening' : 'day')
      R.street.needsUpdate = true
      hand.rotation.z = (time === 'evening' ? 200 : 160) * D2R
    })
  },
  views: {
    wide: { at: [0, 1.6, -1.6], w: 7.8, h: 6.4 },
    lipa1: { at: [LIPA_AT[0], 1.45, LIPA_AT[1]], w: 1.9, h: 1.8, yaw: -12 },
    lipa: { at: [LIPA_IPP[0] + 0.4, 1.4, LIPA_IPP[1] + 0.3], w: 2.6, h: 2.2, yaw: 8 },
    counter: { at: [0, 1.0, CNT.z], w: 4.6, h: 3.4, pitch: 10 },
    jars: { at: [0.4, 1.6, -2.6], w: 2.6, h: 2.2 },
    angot: { at: [X1, 1.8, -2.6], w: 1.4, h: 1.4, yaw: -60, pitch: 0 },
    rachel: { at: [X1, 1.8, -1.2], w: 1.4, h: 1.4, yaw: -60, pitch: 0 },
    klopovar: { at: [-0.62, CNT.h + 0.25, CNT.z + 0.1], w: 1.1, h: 1.0, yaw: 15 },
    svoy: { at: [SVOY_AT[0] - 0.2, 1.3, SVOY_AT[1] - 0.2], w: 2.4, h: 2.2, yaw: -28 },
    svoyach: { at: [SVOY_AT[0] - 0.2, 1.3, SVOY_AT[1] - 0.2], w: 2.4, h: 2.2, yaw: -28 },
    ipp: { at: [IPP_ASK[0] - 0.5, 1.4, IPP_ASK[1] - 0.2], w: 2.4, h: 2.3, yaw: 10 },
    titanic: { at: [IPP_ASK[0] - 0.3, 1.3, IPP_ASK[1]], w: 1.0, h: 0.9, yaw: 10 },
    money: { at: [2.4, CNT.h + 0.1, CNT.z + 0.1], w: 1.2, h: 1.0, pitch: 30 },
    window: { at: [X0, 1.5, (SHOP.z0 + SHOP.z1) / 2], w: 2.8, h: 2.6, yaw: 55 },
    door: { at: [X0 + 0.6, 1.4, 0.0], w: 3.2, h: 2.9, yaw: 30 },
    wait: { at: [IPP_WAIT[0] + 0.3, 1.45, IPP_WAIT[1] - 0.5], w: 2.6, h: 2.4, yaw: -24 },
  },
  hotspots: {
    jars: [-0.25, CNT.h + 0.25, -2.0],
    angot: [X1 - 0.03, 1.85, -2.6],
    rachel: [X1 - 0.03, 1.85, -1.2],
    klopovar: [-0.58, CNT.h + 0.35, CNT.z + 0.1],
    counter: [-0.9, CNT.h - 0.2, CNT.z + CNT.d / 2],
    titanic: [IPP_ASK[0] - 0.3, 1.2, IPP_ASK[1]],
    window: [X0 + 0.32, SHOP.y0 + 0.5, (SHOP.z0 + SHOP.z1) / 2 - 0.55],
  },
}
