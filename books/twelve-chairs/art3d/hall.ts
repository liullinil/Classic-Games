// Дома: сени и первая комната в домике Клавдии Ивановны — вечер пятницы (конец главы I и начало II).
// Слева дощатые сени с вешалкой, вымытыми калошами и распахнутой наружной дверью; за проёмом —
// первая комната: изразцовая печка, окно с подвязанными занавесками, комод с лекарствами,
// стол с опрокинутым на него стулом, дверь во вторую комнату, откуда пробивается свет.
// «Излишняя чистота, новый, режущий глаза беспорядок в расстановке немногочисленной мебели».
// Задняя стена комнаты — в плоскости z = −2,8; четвёртой стены нет.
//
// Флаги (как у плоской сцены):
//   fyodor=1    — отец Федор выбегает из комнаты и проносится к выходу, «подобрав правой рукой рясу»;
//   fyodor=stay — стоит в комнате (на будущее и для проверки);
//   kuz=1       — агрономша Кузнецова: с отцом Федором — глава I (шепчет, машет, показывает на дверь),
//                 без него — глава II («Нате квитанцию и узнайте, почем пузыри для льда»);
//   ipp=0       — убрать Ипполита Матвеевича.
// Эффекты: rush — отец Федор проносится к выходу; moan — стон из-за двери второй комнаты.

import * as THREE from 'three'
import type { Scene3D, TimePreset } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Doll, type Pose } from '../../../src/stage3d/doll'
import { wall, type Flags, type Kit } from '../../../src/stage3d/kit'
import { canvasTex, cloth, planks, speckle, stains, wallpaper } from '../../../src/stage3d/textures'
import { FYODOR, IPPOLIT_HAT, KUZNETSOVA } from './cast'

const INK = '#1c1915'
const RED = '#c8321f'

// ───────────── размеры ─────────────

/** Перегородка между сенями и комнатой. */
const HX0 = -1.95
/** Правая стена комнаты. */
const HX1 = 3.1
/** Левая стена сеней. */
const EX0 = -3.25
/** Задняя стена комнаты. */
const HZB = -2.8
/** Задняя стена сеней — за ней кухня, где «никого». */
const EZB = -1.5
/** Передний срез стен и потолка. */
const HFZ = 0.4
/** Потолок: домик низкий. */
const HCH = 2.85
/** Толщина бревенчатых стен. */
const WT = 0.22
const WIN = { x0: -0.72, x1: 0.02, y0: 0.92, y1: 2.12 }
/** Дверь во вторую комнату — к теще. */
const DOOR2 = { x0: 1.62, x1: 2.46, h: 2.02 }
/** Наружная дверь в левой стене сеней. */
const ODOOR = { z0: -1.28, z1: -0.42, h: 2.0 }
/** Проём из сеней в комнату. */
const PASS = { z0: -1.25, z1: -0.35, h: 2.0 }

const rad = (d: number) => (d * Math.PI) / 180
const clamp01 = (x: number) => Math.min(1, Math.max(0, x))
const smooth = (a: number, b: number, x: number) => {
  const t = clamp01((x - a) / (b - a))
  return t * t * (3 - 2 * t)
}

/** Номер текущей сценки персонажа: смена состояния обрывает прежние «петли» игры. */
class Cue {
  n = 0
  next(): number {
    return ++this.n
  }
  live(id: number): boolean {
    return id === this.n
  }
}

// ───────────── фактуры ─────────────

/** Изразцы голландки: белая глазурь, синий ромб с точкой, швы. */
function tilesTex(): THREE.CanvasTexture {
  return canvasTex('hall-tiles', 256, 256, (ctx, w, h, rnd) => {
    const n = 2
    const s = w / n
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        const x = i * s
        const y = j * s
        const g = ctx.createLinearGradient(x, y, x + s, y + s)
        g.addColorStop(0, '#f5f1e4')
        g.addColorStop(1, '#e4dcc8')
        ctx.fillStyle = g
        ctx.fillRect(x, y, s, s)
        const cx = x + s / 2
        const cy = y + s / 2
        ctx.fillStyle = '#5f86a6'
        ctx.beginPath()
        ctx.moveTo(cx, cy - s * 0.3)
        ctx.lineTo(cx + s * 0.3, cy)
        ctx.lineTo(cx, cy + s * 0.3)
        ctx.lineTo(cx - s * 0.3, cy)
        ctx.closePath()
        ctx.fill()
        ctx.fillStyle = '#f5f1e4'
        ctx.beginPath()
        ctx.moveTo(cx, cy - s * 0.2)
        ctx.lineTo(cx + s * 0.2, cy)
        ctx.lineTo(cx, cy + s * 0.2)
        ctx.lineTo(cx - s * 0.2, cy)
        ctx.closePath()
        ctx.fill()
        ctx.fillStyle = '#3f6688'
        ctx.beginPath()
        ctx.arc(cx, cy, s * 0.07, 0, Math.PI * 2)
        ctx.fill()
        for (const [qx, qy] of [[x, y], [x + s, y], [x, y + s], [x + s, y + s]]) {
          ctx.beginPath()
          ctx.arc(qx, qy, s * 0.12, 0, Math.PI * 2)
          ctx.fill()
        }
        ctx.strokeStyle = 'rgba(120,110,90,0.55)'
        ctx.lineWidth = 4
        ctx.strokeRect(x + 1, y + 1, s - 2, s - 2)
      }
    }
    // сетка трещин в глазури
    ctx.strokeStyle = 'rgba(90,80,60,0.18)'
    ctx.lineWidth = 0.8
    for (let i = 0; i < 26; i++) {
      let x = rnd() * w
      let y = rnd() * h
      ctx.beginPath()
      ctx.moveTo(x, y)
      for (let j = 0; j < 4; j++) {
        x += (rnd() - 0.5) * 30
        y += (rnd() - 0.5) * 30
        ctx.lineTo(x, y)
      }
      ctx.stroke()
    }
    speckle(ctx, w, h, rnd, 900, 0.06)
  })
}

/** Отрывной календарь: та же пятница, 15 апреля. */
function calendarTex(): THREE.CanvasTexture {
  return canvasTex('hall-calendar', 160, 220, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#f2e9d2'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = RED
    ctx.fillRect(0, 0, w, 44)
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillStyle = '#efe6d0'
    ctx.font = "700 24px 'Oswald Variable', 'Oswald', sans-serif"
    ctx.fillText('АПРЕЛЬ', w / 2, 23)
    ctx.fillStyle = INK
    ctx.font = "700 98px 'Oswald Variable', 'Oswald', sans-serif"
    ctx.fillText('15', w / 2, 112)
    ctx.font = "500 21px 'Oswald Variable', 'Oswald', sans-serif"
    ctx.fillText('ПЯТНИЦА', w / 2, 178)
    speckle(ctx, w, h, rnd, 500, 0.08)
  })
}

/** Вязаная салфетка на комоде. */
function laceTex(): THREE.CanvasTexture {
  return canvasTex('hall-lace', 256, 128, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h)
    ctx.fillStyle = 'rgba(248,244,232,0.96)'
    ctx.beginPath()
    for (let i = 0; i <= 40; i++) {
      const t = i / 40
      const x = t * w
      const y = h * 0.82 + Math.sin(t * Math.PI * 14) * 7
      if (i === 0) ctx.moveTo(x, y)
      else ctx.lineTo(x, y)
    }
    ctx.lineTo(w, 0)
    ctx.lineTo(0, 0)
    ctx.closePath()
    ctx.fill()
    ctx.globalCompositeOperation = 'destination-out'
    for (let y = 14; y < h * 0.75; y += 16) {
      for (let x = 10 + ((y / 16) % 2) * 8; x < w; x += 16) {
        ctx.beginPath()
        ctx.arc(x, y, 3.2, 0, Math.PI * 2)
        ctx.fill()
      }
    }
    ctx.globalCompositeOperation = 'source-over'
  })
}

/** Вечернее небо за окном: синева, розовая полоса зари, голая ветка и крыша соседей. */
function eveningSkyTex(key: string, top: string, mid: string, low: string): THREE.CanvasTexture {
  return canvasTex(key, 256, 384, (ctx, w, h, rnd) => {
    const g = ctx.createLinearGradient(0, 0, 0, h)
    g.addColorStop(0, top)
    g.addColorStop(0.55, mid)
    g.addColorStop(0.8, low)
    g.addColorStop(1, low)
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    // крыша и труба соседского дома
    ctx.fillStyle = '#25292f'
    ctx.beginPath()
    ctx.moveTo(0, h * 0.86)
    ctx.lineTo(w * 0.35, h * 0.74)
    ctx.lineTo(w * 0.9, h * 0.8)
    ctx.lineTo(w, h * 0.84)
    ctx.lineTo(w, h)
    ctx.lineTo(0, h)
    ctx.closePath()
    ctx.fill()
    ctx.fillRect(w * 0.55, h * 0.68, w * 0.07, h * 0.1)
    ctx.fillStyle = 'rgba(240,200,120,0.85)'
    ctx.fillRect(w * 0.2, h * 0.9, w * 0.06, h * 0.05)
    // голая ветка
    ctx.strokeStyle = '#2b3038'
    ctx.lineCap = 'round'
    const branch = (x: number, y: number, a: number, len: number, wd: number, d: number) => {
      const x2 = x + Math.cos(a) * len
      const y2 = y - Math.sin(a) * len
      ctx.lineWidth = wd
      ctx.beginPath()
      ctx.moveTo(x, y)
      ctx.lineTo(x2, y2)
      ctx.stroke()
      if (d <= 0) return
      branch(x2, y2, a + 0.35 + rnd() * 0.3, len * 0.7, wd * 0.62, d - 1)
      branch(x2, y2, a - 0.4 - rnd() * 0.3, len * 0.66, wd * 0.6, d - 1)
    }
    branch(w * 0.05, h * 0.95, 1.0, h * 0.3, 7, 5)
  })
}

/** Иконка в красном углу: золотой фон, тёмно-красный мафорий, нимб. */
function iconTex(): THREE.CanvasTexture {
  return canvasTex('hall-icon', 96, 128, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#3a2416'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#b38a3e'
    ctx.fillRect(6, 6, w - 12, h - 12)
    ctx.fillStyle = '#d9b45c'
    ctx.beginPath()
    ctx.arc(w / 2, h * 0.36, 22, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#7a2216'
    ctx.beginPath()
    ctx.moveTo(w / 2, h * 0.2)
    ctx.bezierCurveTo(w * 0.8, h * 0.24, w * 0.86, h * 0.7, w * 0.84, h - 10)
    ctx.lineTo(w * 0.16, h - 10)
    ctx.bezierCurveTo(w * 0.14, h * 0.7, w * 0.2, h * 0.24, w / 2, h * 0.2)
    ctx.fill()
    ctx.fillStyle = '#c99a72'
    ctx.beginPath()
    ctx.ellipse(w / 2, h * 0.38, 9, 12, 0, 0, Math.PI * 2)
    ctx.fill()
    stains(ctx, w, h, rnd, 6, 0.3, 0.1)
  })
}

/** Полосатый половик. */
function rugTex(): THREE.CanvasTexture {
  return canvasTex('hall-rug', 128, 128, (ctx, w, h, rnd) => {
    const cols = ['#8e3f30', '#d9c39a', '#5a4a3a', '#a85a40', '#d9c39a', '#3e4a52']
    for (let y = 0; y < h; y += 8) {
      ctx.fillStyle = cols[(y / 8) % cols.length]
      ctx.fillRect(0, y, w, 8)
    }
    speckle(ctx, w, h, rnd, 1200, 0.2)
  })
}

/** Полотенце: белое, с вышитыми красными полосами по концам. */
function towelTex(): THREE.CanvasTexture {
  return canvasTex('hall-towel', 64, 128, (ctx, w, h) => {
    ctx.fillStyle = '#f2ede0'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = RED
    for (const y of [h - 26, h - 16]) ctx.fillRect(0, y, w, 4)
    for (let x = 4; x < w; x += 8) ctx.fillRect(x, h - 10, 4, 6)
  })
}

// ───────────── дом ─────────────

function house(k: Kit): void {
  const g = k.group()
  const wp = wallpaper('#cbbd96', '#bfb089', '#a8986e')
  const wpBack = k.tex(wp, [0.8, 0.8], { rough: 0.95 })
  const boardTex = planks('#927653', { dir: 'v', n: 6, worn: 0.8, key: 'hall-entry' })
  const boardsV = k.tex(boardTex, [1.2, 2.85], { rough: 1 })
  const plinth = k.mat('#6a4d33', { rough: 0.7 })
  const depth = HFZ - HZB

  // пол комнаты: крашеный, «вымытый до блеска», а в сенях — простые доски
  k.plane(HX1 - HX0 + 0.4, 9.8, k.texN(planks('#a9773f', { dir: 'h', n: 8, worn: 0.4, key: 'hall-floor' }), 3, 6.9, { rough: 0.3 }), (HX0 + HX1) / 2, 0, 2.1, { rx: -90, receive: true })
  k.plane(HX0 - EX0 + 0.4, 8.5, k.texN(planks('#7a6247', { dir: 'h', n: 8, worn: 1, key: 'hall-efloor' }), 1, 6, { rough: 0.95 }), (EX0 + HX0) / 2 - 0.2, -0.002, 2.75, { rx: -90, receive: true })
  // задняя стена комнаты: окно и дверь во вторую комнату
  wall(k, HX1 - HX0 + WT, HCH, wpBack, HX0 - WT, 0, HZB, [
    [WIN.x0 - HX0 + WT, WIN.y0, WIN.x1 - WIN.x0, WIN.y1 - WIN.y0],
    [DOOR2.x0 - HX0 + WT, 0.004, DOOR2.x1 - DOOR2.x0, DOOR2.h],
  ], { parent: g, thick: WT })
  // правая стена
  k.box(WT, HCH, depth, k.texN(wp, depth / 0.8, HCH / 0.8, { rough: 0.95 }), HX1 + WT / 2, 0, (HFZ + HZB) / 2, { parent: g })
  // перегородка: со стороны комнаты — обои, со стороны сеней — доски; в ней проём
  const roomSide = (z0: number, z1: number, y0: number, y1: number) => {
    k.box(0.06, y1 - y0, z1 - z0, k.texN(wp, (z1 - z0) / 0.8, (y1 - y0) / 0.8, { rough: 0.95 }), HX0 - 0.03, y0, (z0 + z1) / 2, { parent: g })
    k.box(0.1, y1 - y0, z1 - z0, k.texN(boardTex, (z1 - z0) / 1.2, (y1 - y0) / 2.85, { rough: 1 }), HX0 - 0.11, y0, (z0 + z1) / 2, { parent: g })
  }
  roomSide(HZB - 0.05, PASS.z0, 0, HCH)
  roomSide(PASS.z1, HFZ, 0, HCH)
  roomSide(PASS.z0, PASS.z1, PASS.h, HCH)
  // косяки проёма — чуть выступают в проём, иначе их грани совпадают с гранями стены и мерцают
  const jamb = k.mat('#5d4630', { rough: 0.75 })
  k.box(0.2, PASS.h + 0.08, 0.08, jamb, HX0 - 0.08, 0, PASS.z0 - 0.034, { parent: g })
  k.box(0.2, PASS.h + 0.08, 0.08, jamb, HX0 - 0.08, 0, PASS.z1 + 0.034, { parent: g })
  k.box(0.2, 0.08, PASS.z1 - PASS.z0 + 0.16, jamb, HX0 - 0.08, PASS.h - 0.006, (PASS.z0 + PASS.z1) / 2, { parent: g })
  k.box(0.22, 0.03, PASS.z1 - PASS.z0, jamb, HX0 - 0.08, 0, (PASS.z0 + PASS.z1) / 2, { parent: g })
  // сени: задняя стена и левая — с наружной дверью
  k.box(HX0 - 0.16 - EX0, HCH, WT, boardsV, (EX0 + HX0 - 0.16) / 2, 0, EZB - WT / 2, { parent: g })
  wall(k, HFZ - EZB, HCH, boardsV, EX0, 0, HFZ, [[HFZ - ODOOR.z1, 0.004, ODOOR.z1 - ODOOR.z0, ODOOR.h]], { parent: g, thick: WT, ry: 90 })
  const ojamb = k.mat('#4f3a28', { rough: 0.8 })
  k.box(0.08, ODOOR.h + 0.08, 0.08, ojamb, EX0 + 0.03, 0, ODOOR.z0 - 0.034, { parent: g })
  k.box(0.08, ODOOR.h + 0.08, 0.08, ojamb, EX0 + 0.03, 0, ODOOR.z1 + 0.034, { parent: g })
  k.box(0.08, 0.08, ODOOR.z1 - ODOOR.z0 + 0.16, ojamb, EX0 + 0.03, ODOOR.h - 0.006, (ODOOR.z0 + ODOOR.z1) / 2, { parent: g })
  // потолок: белёные доски и матица
  k.box(HX1 - EX0 + WT * 2, 0.16, depth + 0.3, k.texN(planks('#e4ddcc', { dir: 'v', n: 6, worn: 0.3, key: 'hall-ceil' }), 3.5, 1.6, { rough: 1 }), (EX0 + HX1) / 2, HCH, (HFZ + HZB) / 2 - 0.1, { parent: g })
  k.box(HX1 - EX0, 0.17, 0.2, k.mat('#6a5038', { rough: 0.85 }), (EX0 + HX1) / 2, HCH - 0.17, -1.35, { parent: g })
  // плинтусы
  k.box(HX1 - HX0, 0.11, 0.025, plinth, (HX0 + HX1) / 2, 0, HZB + 0.012, { parent: g })
  k.box(0.025, 0.11, depth, plinth, HX1 - 0.012, 0, (HFZ + HZB) / 2, { parent: g })
  k.bake(g)

  // чердак под тёсовой крышей — разрез дома, виден на узких экранах
  attic(k)

  // крыльцо и вечерняя улица за наружной дверью
  const out = k.group()
  k.box(1.6, 0.06, 1.6, k.texN(planks('#6a5a46', { dir: 'h', n: 6, worn: 1, key: 'hall-porch' }), 1, 1, { rough: 1 }), EX0 - WT - 0.8, -0.04, (ODOOR.z0 + ODOOR.z1) / 2, { parent: out })
  k.box(0.1, 1.0, 0.1, k.mat('#3a3028', { rough: 1 }), EX0 - WT - 1.5, 0, ODOOR.z0 - 0.3, { parent: out })
  k.box(0.08, 0.06, 1.6, k.mat('#3a3028', { rough: 1 }), EX0 - WT - 1.5, 0.9, (ODOOR.z0 + ODOOR.z1) / 2, { parent: out })
  k.bake(out)
  const street = new THREE.MeshBasicMaterial({ map: eveningSkyTex('hall-street', '#1f2c3a', '#3c4c5e', '#6a6f78'), fog: false, toneMapped: false })
  k.plane(5, 4, street, EX0 - 3.2, 1.6, -0.9, { ry: 90, receive: false })
}

/** Чердак: тёсовая крыша, фронтон со слуховым окошком, труба от голландки, сундук, веники, старый стул. */
function attic(k: Kit): void {
  const g = k.group()
  const Y = HCH + 0.16
  const x0 = EX0 - WT - 0.4
  const x1 = HX1 + WT + 0.4
  const cx = (x0 + x1) / 2
  const span = (x1 - x0) / 2
  const rise = 2.1
  const len = Math.hypot(span, rise)
  const ang = (Math.atan2(rise, span) * 180) / Math.PI
  const depth = HFZ - HZB + WT
  const zc = (HFZ + HZB - WT) / 2
  const tes = k.texN(planks('#5a4a3a', { dir: 'v', n: 10, worn: 1, key: 'hall-roof' }), 3, 2, { rough: 1 })
  for (const s of [-1, 1]) k.box(len + 0.1, 0.1, depth + 0.5, tes, cx + (s * span) / 2, Y + rise / 2 - 0.06, zc + 0.15, { parent: g, rz: -s * ang })
  // фронтон сзади со слуховым окошком
  const gableTex = k.tex(planks('#6e5a44', { dir: 'v', n: 8, worn: 1, key: 'hall-gable' }), [1.4, 2.2], { rough: 1 })
  k.extrude([[x0 + 0.4 - cx, 0], [x1 - 0.4 - cx, 0], [0, rise - 0.22]], 0.12, gableTex, cx, Y, HZB - WT, { parent: g, holes: [[[-0.25, 0.7], [0.25, 0.7], [0.25, 1.15], [0, 1.35], [-0.25, 1.15]]] })
  k.plane(0.5, 0.65, new THREE.MeshBasicMaterial({ color: '#4c5c72', fog: false }), cx, Y + 1.02, HZB - WT - 0.16)
  k.plane(HX1 - EX0, HFZ - HZB, k.texN(planks('#4e3e2e', { dir: 'h', n: 8, worn: 1, key: 'hall-attic' }), 3, 2, { rough: 1 }), (EX0 + HX1) / 2, Y + 0.003, (HFZ + HZB) / 2, { parent: g, rx: -90, receive: true })
  // стропила: стойка и затяжка
  const beam = k.mat('#4a3a2a', { rough: 0.9 })
  k.box(0.12, rise - 0.15, 0.12, beam, cx, Y, -1.4, { parent: g })
  k.box(span * 1.1, 0.1, 0.1, beam, cx, Y + 0.95, -1.4, { parent: g })
  // кирпичная труба от изразцовой печки
  const brick = k.mat('#8a4a36', { rough: 1 })
  k.box(0.2, 0.12, 0.2, k.mat('#ece5d2', { rough: 0.6 }), -1.47, HCH - 0.12, -2.38)
  k.box(0.42, 2.25, 0.42, brick, -1.47, Y, -2.38, { parent: g })
  k.box(0.5, 0.1, 0.5, k.mat('#5a3226', { rough: 1 }), -1.47, Y + 2.25, -2.38, { parent: g })
  // сундук, веники на затяжке, старый стул — хлам на чердаке
  const trunk = k.group(1.2, Y, -2.0, { parent: g, ry: -8 })
  k.box(0.8, 0.42, 0.45, k.mat('#6a4a2c', { rough: 0.8 }), 0, 0, 0, { parent: trunk })
  for (const bx of [-0.3, 0, 0.3]) k.box(0.04, 0.43, 0.46, k.mat('#2a2622', { rough: 0.5, metal: 0.6 }), bx, 0, 0, { parent: trunk })
  for (const bx of [0.6, 0.85, 1.1]) {
    k.cyl(0.015, 0.015, 0.1, k.mat('#5a4632', { rough: 1 }), bx, Y + 0.85, -1.4, { parent: g })
    k.cyl(0.02, 0.12, 0.45, k.mat('#6b5a3a', { rough: 1 }), bx, Y + 0.42, -1.4, { parent: g, seg: 8 })
  }
  const old = k.group(-2.5, Y, -1.8, { parent: g, rz: 80, ry: -20 })
  const wood = k.mat('#3d2a1e', { rough: 0.7 })
  k.box(0.4, 0.04, 0.4, wood, 0, 0.44, 0, { parent: old })
  for (const [lx, lz] of [[-0.17, -0.17], [0.17, -0.17], [0.17, 0.17]] as const) k.box(0.035, 0.44, 0.035, wood, lx, 0, lz, { parent: old })
  k.box(0.035, 0.5, 0.035, wood, -0.17, 0.48, -0.18, { parent: old })
  // срез стен и перекрытия — как на архитектурном разрезе
  const sec = k.mat('#2e261f', { rough: 1 })
  k.box(HX1 - EX0 + WT * 2, 0.16, 0.012, sec, (EX0 + HX1) / 2, HCH, HFZ + 0.006, { parent: g })
  k.box(WT, Y, 0.012, sec, EX0 - WT / 2, 0, HFZ + 0.006, { parent: g })
  k.box(WT, Y, 0.012, sec, HX1 + WT / 2, 0, HFZ + 0.006, { parent: g })
  k.box(0.16, HCH, 0.012, sec, HX0 - 0.08, 0, HFZ + 0.006, { parent: g })
  k.bake(g)
}

/** Изразцовая печка — у неё утром нашли Клавдию Ивановну «в совершенно мертвенном состоянии». */
function stove(k: Kit): THREE.Mesh {
  const g = k.group(-1.47, 0, -2.38)
  const W = 0.86
  const D = 0.78
  const H = 2.3
  const tiles = tilesTex()
  k.box(W, H, D, k.texN(tiles, W / 0.42, H / 0.42, { rough: 0.25 }), 0, 0.14, 0, { parent: g })
  const white = k.mat('#ece5d2', { rough: 0.35 })
  k.box(W + 0.12, 0.14, D + 0.12, k.mat('#c9c1a8', { rough: 0.6 }), 0, 0, 0, { parent: g })
  k.box(W + 0.12, 0.08, D + 0.12, white, 0, H + 0.14, 0, { parent: g })
  k.box(W + 0.06, 0.16, D + 0.06, k.texN(tiles, 2, 0.4, { rough: 0.25 }), 0, H + 0.22, 0, { parent: g })
  k.box(W + 0.16, 0.06, D + 0.16, white, 0, H + 0.38, 0, { parent: g })
  // топка и поддувало, латунная ручка, вьюшка
  const iron = k.mat('#2a2522', { rough: 0.5, metal: 0.5 })
  const brass = k.mat('#c7a23c', { rough: 0.3, metal: 0.8 })
  k.box(0.36, 0.3, 0.03, iron, 0, 0.48, D / 2 + 0.01, { parent: g })
  k.box(0.3, 0.24, 0.035, k.mat('#3a332e', { rough: 0.5, metal: 0.5 }), 0, 0.51, D / 2 + 0.02, { parent: g })
  k.ball(0.018, brass, 0.12, 0.63, D / 2 + 0.045, { parent: g })
  k.box(0.26, 0.13, 0.03, iron, 0, 0.22, D / 2 + 0.01, { parent: g })
  k.box(0.1, 0.06, 0.03, brass, 0.12, 1.95, D / 2 + 0.01, { parent: g })
  // лист железа перед топкой
  k.box(0.75, 0.006, 0.5, k.mat('#8d8a80', { rough: 0.45, metal: 0.5 }), 0, 0, D / 2 + 0.25, { parent: g, cast: false })
  k.bake(g)
  // угли тлеют в щели дверцы
  const coals = k.plane(0.22, 0.03, k.glow('#ff8a3c'), -1.47, 0.42, -2.38 + D / 2 + 0.042)
  return coals
}

function windowEve(k: Kit): void {
  const g = k.group()
  const paint = k.mat('#efe8d6', { rough: 0.7 })
  const w = WIN.x1 - WIN.x0
  const cx = (WIN.x0 + WIN.x1) / 2
  const zf = HZB - 0.1
  k.box(w, 0.06, 0.1, paint, cx, WIN.y0, zf, { parent: g })
  k.box(w, 0.06, 0.1, paint, cx, WIN.y1 - 0.06, zf, { parent: g })
  k.box(0.06, WIN.y1 - WIN.y0, 0.1, paint, WIN.x0 + 0.03, WIN.y0, zf, { parent: g })
  k.box(0.06, WIN.y1 - WIN.y0, 0.1, paint, WIN.x1 - 0.03, WIN.y0, zf, { parent: g })
  k.box(0.045, WIN.y1 - WIN.y0, 0.07, paint, cx, WIN.y0, zf, { parent: g })
  k.box(w, 0.045, 0.07, paint, cx, WIN.y0 + (WIN.y1 - WIN.y0) * 0.66, zf, { parent: g })
  // подоконник и наличник
  k.box(w + 0.2, 0.04, 0.3, k.mat('#e2d9c0', { rough: 0.7 }), cx, WIN.y0 - 0.04, HZB + 0.02, { parent: g })
  for (const [x, y, ww, hh] of [[WIN.x0 - 0.05, WIN.y0, 0.08, WIN.y1 - WIN.y0], [WIN.x1 + 0.05, WIN.y0, 0.08, WIN.y1 - WIN.y0], [cx, WIN.y1, w + 0.2, 0.09]] as const) {
    k.box(ww, hh, 0.03, paint, x, y, HZB + 0.015, { parent: g })
  }
  // занавески, подвязанные по сторонам красными тесёмками
  const muslin = k.mat('#ffffff', { map: cloth('#f4efe1', 'hall-muslin'), rough: 1, side: THREE.DoubleSide })
  for (const s of [-1, 1]) {
    const x = s < 0 ? WIN.x0 + 0.02 : WIN.x1 - 0.02
    const cur = k.lathe([[0.16, 0], [0.13, 0.28], [0.05, 0.68], [0.07, 0.8], [0.11, 1.08], [0.14, 1.32], [0.0, 1.32]], muslin, x, WIN.y0 - 0.06, HZB + 0.1, { parent: g })
    cur.scale.set(1, 1, 0.28)
    k.box(0.12, 0.03, 0.09, k.mat(RED, { rough: 0.8 }), x, WIN.y0 + 0.62, HZB + 0.1, { parent: g, rz: s * 12 })
  }
  k.cyl(0.012, 0.012, w + 0.5, k.mat('#6a5038', { rough: 0.6 }), cx - (w + 0.5) / 2, WIN.y1 + 0.16, HZB + 0.1, { parent: g, rz: -90 })
  k.bake(g)
  k.plane(w - 0.04, WIN.y1 - WIN.y0 - 0.04, k.mat('#dfe9ec', { rough: 0.05, metal: 0.15, transparent: true, opacity: 0.12 }), cx, (WIN.y0 + WIN.y1) / 2, zf - 0.02, { receive: false })
}

/** Комод с лекарствами: «сильный лекарственный запах». Возвращает точки, откуда поднимается запах. */
function commode(k: Kit): THREE.Vector3[] {
  const g = k.group(-0.36, 0, HZB + 0.26)
  const wood = k.mat('#6e4a2c', { rough: 0.6 })
  const dark = k.mat('#4c3320', { rough: 0.7 })
  const brass = k.mat('#c7a23c', { rough: 0.3, metal: 0.8 })
  k.box(0.76, 0.78, 0.44, wood, 0, 0.06, 0, { parent: g })
  k.box(0.82, 0.04, 0.48, k.mat('#8a6039', { rough: 0.5 }), 0, 0.84, 0, { parent: g })
  for (let i = 0; i < 3; i++) {
    const y = 0.12 + i * 0.235
    k.box(0.68, 0.2, 0.02, dark, 0, y, 0.225, { parent: g })
    for (const s of [-1, 1]) k.box(0.07, 0.02, 0.02, brass, s * 0.2, y + 0.11, 0.24, { parent: g })
  }
  for (const s of [-1, 1]) k.box(0.06, 0.06, 0.06, dark, s * 0.33, 0, 0.18, { parent: g })
  k.bake(g)
  k.plane(0.8, 0.4, k.mat('#ffffff', { map: laceTex(), transparent: true, rough: 1, side: THREE.DoubleSide }), -0.36, 0.884, HZB + 0.27, { rx: -90, receive: true })
  k.plane(0.8, 0.12, k.mat('#ffffff', { map: laceTex(), transparent: true, rough: 1, side: THREE.DoubleSide }), -0.36, 0.83, HZB + 0.505, { receive: false })
  // пузырьки тёмного стекла с аптечными «сигнатурами», рюмка с ложечкой, порошки
  const amber = k.mat('#5a3418', { rough: 0.15, metal: 0.1 })
  const green = k.mat('#3f5a40', { rough: 0.15, metal: 0.1 })
  const paper = k.mat('#f1ead8', { rough: 1 })
  const cork = k.mat('#b98b55', { rough: 0.9 })
  const bottles: [number, number, number, THREE.Material][] = [
    [-0.6, 0.17, 0.034, amber],
    [-0.48, 0.12, 0.03, green],
    [-0.36, 0.2, 0.036, amber],
    [-0.24, 0.1, 0.026, amber],
  ]
  const puffs: THREE.Vector3[] = []
  const bg = k.group()
  const TOP = 0.885
  for (const [bx, bh, br, m] of bottles) {
    const z = HZB + 0.3 + ((bx * 7) % 0.1)
    k.cyl(br, br * 1.05, bh, m, bx, TOP, z, { parent: bg })
    k.cyl(br * 0.4, br * 0.45, 0.04, m, bx, TOP + bh, z, { parent: bg })
    k.cyl(br * 0.42, br * 0.42, 0.025, cork, bx, TOP + bh + 0.035, z, { parent: bg })
    k.box(br * 1.6, bh * 0.4, 0.003, paper, bx, TOP + bh * 0.25, z + br + 0.002, { parent: bg, cast: false })
    // аптечная сигнатура на ниточке
    k.box(0.045, 0.065, 0.002, paper, bx + br + 0.02, TOP + bh - 0.02, z + 0.01, { parent: bg, cast: false, rz: -14 })
    puffs.push(new THREE.Vector3(bx, TOP + bh + 0.08, z))
  }
  k.box(0.09, 0.03, 0.06, paper, -0.12, TOP, HZB + 0.42, { parent: bg, ry: 18 })
  k.bake(bg)
  const glass = k.mat('#dfe9e6', { rough: 0.05, metal: 0.1, transparent: true, opacity: 0.35 })
  k.lathe([[0, 0], [0.025, 0], [0.008, 0.01], [0.006, 0.05], [0.03, 0.09], [0.032, 0.1]], glass, -0.08, TOP, HZB + 0.32)
  k.box(0.004, 0.12, 0.004, k.mat('#b9b6ac', { rough: 0.3, metal: 0.8 }), -0.075, TOP + 0.04, HZB + 0.32, { rz: -12 })
  return puffs
}

/** Стол у стены: на нём ножками вверх стоит стул — в доме мыли пол; сложенная скатерть, мясорубка. */
function table(k: Kit): void {
  const g = k.group(0.72, 0, HZB + 0.4)
  const wood = k.mat('#6a4a30', { rough: 0.6 })
  const top = k.mat('#84593a', { rough: 0.5 })
  k.box(1.12, 0.04, 0.72, top, 0, 0.72, 0, { parent: g })
  k.box(1.0, 0.1, 0.62, wood, 0, 0.62, 0, { parent: g })
  for (const [x, z] of [[-0.48, -0.28], [0.48, -0.28], [-0.48, 0.28], [0.48, 0.28]]) k.box(0.05, 0.62, 0.05, wood, x, 0, z, { parent: g })
  // стул ножками вверх: сиденье на столе, спинка свисает за край
  const ch = k.group(-0.1, 0.76, 0.22, { parent: g, rx: 180, ry: 180 })
  const cw = k.mat('#4a3324', { rough: 0.65 })
  k.box(0.4, 0.04, 0.4, cw, 0, -0.04, 0, { parent: ch })
  for (const [x, z] of [[-0.17, -0.17], [0.17, -0.17], [-0.17, 0.17], [0.17, 0.17]]) k.box(0.035, 0.44, 0.035, cw, x, -0.48, z, { parent: ch })
  for (const x of [-0.17, 0.17]) k.box(0.035, 0.5, 0.035, cw, x, 0, 0.18, { parent: ch })
  k.box(0.38, 0.1, 0.03, cw, 0, 0.36, 0.18, { parent: ch })
  k.box(0.36, 0.05, 0.03, cw, 0, 0.18, 0.18, { parent: ch })
  // сложенная скатерть с красной каймой
  k.box(0.3, 0.06, 0.24, k.mat('#f5f0e2', { rough: 1 }), 0.36, 0.76, -0.12, { parent: g })
  k.box(0.302, 0.01, 0.242, k.mat(RED, { rough: 0.9 }), 0.36, 0.79, -0.12, { parent: g })
  // мясорубка, за которой агрономша приходила утром
  const iron = k.mat('#4a4846', { rough: 0.45, metal: 0.6 })
  const mg = k.group(0.3, 0.76, 0.18, { parent: g, ry: -30 })
  k.cyl(0.05, 0.05, 0.16, iron, 0, 0.12, 0, { parent: mg, rz: 90 })
  k.cyl(0.055, 0.04, 0.08, iron, 0.0, 0.17, 0, { parent: mg })
  k.box(0.04, 0.12, 0.05, iron, 0, 0, 0, { parent: mg })
  k.box(0.12, 0.015, 0.015, iron, -0.1, 0.12, 0, { parent: mg, rz: 60 })
  k.cyl(0.012, 0.012, 0.05, k.mat('#6a4a30', { rough: 0.6 }), -0.14, 0.2, 0, { parent: mg })
  k.bake(g)
}

/** Дверь во вторую комнату — приоткрыта, из щели свет. */
function door2(k: Kit): THREE.Group {
  const frame = k.group()
  const casing = k.mat('#e2d6b6', { rough: 0.7 })
  const dw = DOOR2.x1 - DOOR2.x0
  k.box(0.09, DOOR2.h + 0.09, 0.03, casing, DOOR2.x0 - 0.045, 0, HZB + 0.015, { parent: frame })
  k.box(0.09, DOOR2.h + 0.09, 0.03, casing, DOOR2.x1 + 0.045, 0, HZB + 0.015, { parent: frame })
  k.box(dw + 0.24, 0.12, 0.035, casing, (DOOR2.x0 + DOOR2.x1) / 2, DOOR2.h, HZB + 0.017, { parent: frame })
  // вторая комната: обои потеплее, угол стеганого фиолетового одеяла
  const back = HZB - WT - 1.4
  k.box(dw + 1.6, HCH, 0.1, k.texN(wallpaper('#c9b48c', '#bba67c', '#9c875e'), 3, 3.5, { rough: 0.95 }), (DOOR2.x0 + DOOR2.x1) / 2, 0, back, { parent: frame })
  k.box(dw + 1.6, 0.02, 1.5, k.texN(planks('#9b6c3a', { dir: 'h', n: 8, worn: 0.5, key: 'hall-floor2' }), 1, 1, { rough: 0.5 }), (DOOR2.x0 + DOOR2.x1) / 2, -0.02, HZB - WT - 0.7, { parent: frame })
  k.box(0.1, HCH, 1.5, k.mat('#c9b48c', { rough: 1 }), DOOR2.x0 - 0.7, 0, HZB - WT - 0.7, { parent: frame })
  k.box(0.1, HCH, 1.5, k.mat('#c9b48c', { rough: 1 }), DOOR2.x1 + 0.7, 0, HZB - WT - 0.7, { parent: frame })
  k.box(0.9, 0.5, 0.7, k.mat('#5a3a66', { rough: 1 }), DOOR2.x0 - 0.1, 0, back + 0.45, { parent: frame })
  k.box(0.06, 0.9, 0.06, k.mat('#2a2622', { rough: 0.6, metal: 0.4 }), DOOR2.x0 + 0.32, 0, back + 0.15, { parent: frame })
  k.bake(frame)
  // полотно: на петлях справа, приоткрыто внутрь второй комнаты
  const leaf = k.group(DOOR2.x1 - 0.01, 0, HZB - 0.05)
  const m = k.mat('#d9caa5', { rough: 0.6 })
  const panel = k.mat('#c9b88f', { rough: 0.65 })
  const lw = dw - 0.02
  k.box(lw, DOOR2.h - 0.01, 0.04, m, -lw / 2, 0.005, 0, { parent: leaf })
  for (const [y0, y1] of [[0.12, 0.92], [1.02, 1.9]]) k.box(lw - 0.2, y1 - y0, 0.05, panel, -lw / 2, y0, 0, { parent: leaf })
  k.ball(0.024, k.mat('#c7a23c', { rough: 0.3, metal: 0.8 }), -lw + 0.08, 1.0, 0.035, { parent: leaf })
  k.box(0.03, 0.12, 0.01, k.mat('#b98b3a', { rough: 0.3, metal: 0.8 }), -lw + 0.08, 0.92, 0.025, { parent: leaf })
  k.bake(leaf)
  leaf.rotation.y = rad(-24)
  return leaf
}

function corner(k: Kit): void {
  const g = k.group()
  // свёрнутый половик
  k.cyl(0.12, 0.12, 1.0, k.texN(rugTex(), 1, 2, { rough: 1 }), 2.8, 0, HZB + 0.22, { parent: g, seg: 16, rz: 4 })
  k.cyl(0.12, 0.12, 0.02, k.mat('#7a3628', { rough: 1 }), 2.8 - 0.035, 1.0, HZB + 0.22, { parent: g, seg: 16, rz: 4 })
  // ведро и тряпка
  const zinc = k.mat('#9aa4a6', { rough: 0.35, metal: 0.65 })
  k.lathe([[0, 0], [0.14, 0], [0.15, 0.01], [0.17, 0.3], [0.175, 0.3]], zinc, 2.6, 0, HZB + 0.62, { parent: g })
  k.cyl(0.165, 0.165, 0.01, k.mat('#7d8a8c', { rough: 0.2, metal: 0.3 }), 2.6, 0.24, HZB + 0.62, { parent: g })
  const handle: [number, number, number][] = []
  for (let i = 0; i <= 10; i++) {
    const a = Math.PI * (i / 10)
    handle.push([2.6 + Math.cos(a) * 0.17, 0.3 + Math.sin(a) * 0.14, HZB + 0.62])
  }
  k.tube(handle, 0.006, k.mat('#5a6062', { rough: 0.4, metal: 0.7 }), { parent: g })
  const rag = k.mat('#cfc8b4', { rough: 1 })
  k.ball(0.07, rag, 2.75, 0.3, HZB + 0.62, { parent: g, scale: [1, 0.5, 1.2] })
  k.ball(0.06, rag, 2.8, 0.2, HZB + 0.64, { parent: g, scale: [0.4, 1.4, 1] })
  // мокрые следы мытья на полу
  k.plane(0.9, 0.5, k.mat('#5a3e22', { rough: 0.1, transparent: true, opacity: 0.25 }), 2.4, 0.003, HZB + 1.0, { rx: -90, rz: 18 })
  k.bake(g)
}

/** Стул не на месте: на нём эмалированный таз, на спинке полотенце. */
function strayChair(k: Kit): void {
  const g = k.group(-1.05, 0, -0.95, { ry: 24 })
  const wood = k.mat('#3d2a1e', { rough: 0.6 })
  k.box(0.42, 0.04, 0.42, wood, 0, 0.44, 0, { parent: g })
  for (const [x, z] of [[-0.18, -0.18], [0.18, -0.18], [-0.18, 0.18], [0.18, 0.18]]) k.box(0.035, 0.44, 0.035, wood, x, 0, z, { parent: g })
  for (const x of [-0.18, 0.18]) k.box(0.035, 0.5, 0.035, wood, x, 0.48, -0.19, { parent: g })
  k.box(0.4, 0.1, 0.03, wood, 0, 0.86, -0.19, { parent: g })
  // таз
  k.lathe([[0, 0], [0.13, 0], [0.2, 0.09], [0.22, 0.1], [0.215, 0.105]], k.mat('#f1ecdd', { rough: 0.25, metal: 0.1, side: THREE.DoubleSide }), 0, 0.48, 0.02, { parent: g })
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.218, 0.008, 6, 30), k.mat('#3e5f80', { rough: 0.3 }))
  rim.rotation.x = Math.PI / 2
  rim.position.set(0, 0.585, 0.02)
  g.add(rim)
  k.cyl(0.19, 0.19, 0.005, k.mat('#c7d4d8', { rough: 0.05, metal: 0.2 }), 0, 0.55, 0.02, { parent: g })
  // полотенце на спинке
  k.box(0.28, 0.42, 0.012, k.mat('#ffffff', { map: towelTex(), rough: 1 }), 0, 0.5, -0.215, { parent: g })
  k.box(0.28, 0.2, 0.012, k.mat('#ffffff', { map: towelTex(), rough: 1 }), 0, 0.76, -0.17, { parent: g, rx: 70 })
  k.bake(g)
}

function walls(k: Kit): { lampada: THREE.Mesh } {
  const g = k.group()
  // отрывной календарь
  const cal = k.group(1.36, 1.45, HZB + 0.02, { parent: g })
  k.box(0.26, 0.4, 0.012, k.mat('#b3a279', { rough: 0.9 }), 0, 0, 0, { parent: cal })
  k.box(0.2, 0.28, 0.03, k.mat('#efe7d0', { rough: 1 }), 0, 0.04, 0.012, { parent: cal })
  k.plane(0.2, 0.28, k.mat('#ffffff', { map: calendarTex(), rough: 0.95 }), 0, 0.18, 0.043, { parent: cal })
  // фотография в овальной рамке на правой стене
  const ph = k.group(HX1 - 0.02, 1.6, -1.6, { parent: g, ry: -90 })
  k.box(0.32, 0.4, 0.025, k.mat('#2a1e16', { rough: 0.5 }), 0, -0.2, 0, { parent: ph })
  k.plane(0.22, 0.3, k.mat('#ffffff', {
    map: canvasTex('hall-photo', 64, 96, (ctx, w, h) => {
      ctx.fillStyle = '#d9cfb4'
      ctx.fillRect(0, 0, w, h)
      ctx.fillStyle = '#5a4a3a'
      ctx.beginPath()
      ctx.ellipse(w / 2, h * 0.36, 11, 14, 0, 0, Math.PI * 2)
      ctx.fill()
      ctx.beginPath()
      ctx.moveTo(w * 0.15, h)
      ctx.quadraticCurveTo(w / 2, h * 0.44, w * 0.85, h)
      ctx.fill()
      ctx.fillStyle = '#c8b190'
      ctx.beginPath()
      ctx.ellipse(w / 2, h * 0.4, 7, 9, 0, 0, Math.PI * 2)
      ctx.fill()
    }),
    rough: 0.6,
  }), 0, 0, 0.015, { parent: ph })
  // вешалка в сенях: тёплая шаль, пальто, зонт; веник; половик и вымытые калоши
  const peg = k.mat('#5d4630', { rough: 0.8 })
  k.box(1.0, 0.08, 0.03, peg, -2.65, 1.72, EZB + 0.02, { parent: g })
  for (const x of [-3.0, -2.75, -2.5, -2.25]) k.cyl(0.012, 0.015, 0.09, peg, x, 1.74, EZB + 0.04, { parent: g, rx: 80 })
  k.lathe([[0.04, 0], [0.13, -0.1], [0.19, -0.5], [0.22, -1.0], [0.2, -1.06], [0, -1.06]], k.mat('#3e3a34', { rough: 1 }), -2.98, 1.74, EZB + 0.14, { parent: g })
  const shawl = k.lathe([[0.03, 0], [0.16, -0.06], [0.22, -0.35], [0.12, -0.62], [0, -0.66]], k.mat('#6e4b3a', { rough: 1 }), -2.5, 1.74, EZB + 0.12, { parent: g })
  shawl.scale.set(1, 1, 0.45)
  const umb = k.group(-2.2, 0, EZB + 0.12, { parent: g, rz: -6 })
  k.cyl(0.008, 0.008, 0.9, k.mat('#1c1915', { rough: 0.5 }), 0, 0, 0, { parent: umb })
  k.cyl(0.02, 0.07, 0.6, k.mat('#24211e', { rough: 0.7 }), 0, 0.12, 0, { parent: umb })
  k.tube([[0, 0.9, 0], [0, 0.97, 0], [0.04, 1.0, 0], [0.06, 0.95, 0]], 0.01, k.mat('#6a4a30', { rough: 0.5 }), { parent: umb })
  const broom = k.group(-2.08, 0, -0.3, { parent: g, rz: 9 })
  k.cyl(0.015, 0.015, 1.1, k.mat('#a5803f', { rough: 0.8 }), 0, 0.3, 0, { parent: broom })
  k.cyl(0.03, 0.11, 0.34, k.mat('#c9a455', { rough: 1 }), 0, 0, 0, { parent: broom, seg: 10 })
  k.box(1.0, 0.012, 0.55, k.texN(rugTex(), 1, 0.5, { rough: 1 }), -2.62, 0.002, -0.62, { parent: g, cast: false })
  const rubber = k.mat('#141313', { rough: 0.25, metal: 0.1 })
  const lining = k.mat('#9c2a20', { rough: 0.9 })
  for (const [x, z, r] of [[-2.95, -0.75, 8], [-2.83, -0.7, 2], [-2.55, -0.82, -6], [-2.43, -0.76, -12]] as const) {
    const gl = k.group(x, 0, z, { parent: g, ry: r })
    k.ball(0.06, rubber, 0, 0.03, 0, { parent: gl, scale: [0.85, 0.55, 2.0] })
    k.ball(0.045, lining, 0, 0.055, -0.03, { parent: gl, scale: [0.8, 0.15, 1.4] })
  }
  // кадка с водой и ковшом
  k.cyl(0.2, 0.17, 0.5, k.texN(planks('#6a5038', { dir: 'v', n: 10, worn: 1, key: 'hall-tub' }), 2, 1, { rough: 1 }), -3.0, 0, EZB + 0.35, { parent: g, seg: 14 })
  for (const y of [0.08, 0.42]) {
    const hoop = new THREE.Mesh(new THREE.TorusGeometry(0.185 + (y > 0.2 ? 0.012 : -0.008), 0.008, 5, 24), k.mat('#3a3633', { metal: 0.6, rough: 0.5 }))
    hoop.rotation.x = Math.PI / 2
    hoop.position.set(-3.0, y, EZB + 0.35)
    g.add(hoop)
  }
  k.cyl(0.19, 0.19, 0.01, k.mat('#3a4a50', { rough: 0.1, metal: 0.3 }), -3.0, 0.46, EZB + 0.35, { parent: g })
  // красный угол: божница, иконка
  const sh = k.group(HX1 - 0.02, 2.05, HZB + 0.02, { parent: g })
  k.extrude([[0, 0], [-0.36, 0], [0, -0.36]], 0.03, k.mat('#5a3a26', { rough: 0.6 }), 0, 0, 0, { parent: sh, rx: -90 })
  const icon = k.group(HX1 - 0.12, 2.05, HZB + 0.12, { parent: g, ry: -45 })
  k.box(0.22, 0.29, 0.025, k.mat('#3a2416', { rough: 0.6 }), 0, 0, 0, { parent: icon })
  k.plane(0.2, 0.27, k.mat('#ffffff', { map: iconTex(), rough: 0.5 }), 0, 0.145, 0.014, { parent: icon })
  k.bake(g)
  // лампадка: красное стекло на цепочках
  const lampada = k.ball(0.032, k.glow('#e0402a', 0.85), HX1 - 0.32, 1.93, HZB + 0.32, { cast: false, scale: [1, 1.15, 1] })
  for (const a of [0, 2.1, 4.2]) k.cyl(0.002, 0.002, 0.13, k.mat('#c7a23c', { metal: 0.8, rough: 0.3 }), HX1 - 0.32 + Math.cos(a) * 0.025, 1.95, HZB + 0.32 + Math.sin(a) * 0.025, { cast: false })
  return { lampada }
}

/** Висячая керосиновая лампа над столом. */
function hangingLamp(k: Kit): { flame: THREE.Mesh; shade: THREE.Mesh } {
  const g = k.group(0.62, 0, -1.85)
  const brass = k.mat('#c7a23c', { rough: 0.3, metal: 0.8 })
  for (const a of [0, 2.1, 4.2]) k.tube([[Math.cos(a) * 0.15, 2.2, Math.sin(a) * 0.15], [0, HCH - 0.02, 0]], 0.003, k.mat('#3a3028', { metal: 0.6, rough: 0.5 }), { parent: g, cast: false })
  const shade = k.lathe([[0.05, 0.2], [0.18, 0.12], [0.24, 0.02], [0.245, 0.0]], k.mat('#f3ead0', { rough: 0.4, side: THREE.DoubleSide, emissive: '#000000' }), 0, 2.02, 0, { parent: g })
  k.lathe([[0, 0], [0.07, 0.01], [0.085, 0.06], [0.05, 0.11], [0.02, 0.12], [0, 0.12]], brass, 0, 1.94, 0, { parent: g })
  k.cyl(0.022, 0.03, 0.2, k.mat('#e8f0ee', { rough: 0.05, metal: 0.1, transparent: true, opacity: 0.3 }), 0, 2.05, 0, { parent: g })
  const flame = k.ball(0.016, k.glow('#ffcf7a'), 0, 2.11, 0, { parent: g, cast: false, scale: [1, 1.8, 1] })
  return { flame, shade }
}

// ───────────── люди ─────────────

interface HState {
  fyodor: '' | 'run' | 'stay'
  kuz: '' | 'ch1' | 'ch2'
  ipp: boolean
}

function derive(f: Flags): HState {
  return {
    fyodor: f.fyodor === 'stay' ? 'stay' : f.fyodor ? 'run' : '',
    // Кузнецова с отцом Федором — глава I; без него — сцена из главы II
    kuz: f.kuz ? (f.fyodor ? 'ch1' : 'ch2') : '',
    ipp: f.ipp !== '0',
  }
}

const STAND: Pose = { legL: [0, 2, 0, 0], legR: [0, 2, 0, 0] }
/** Ипполит Матвеевич только что вошёл в сени — в запятнанной касторовой шляпе. */
const IPP_IN: Pose = { turn: 72, lean: 0, bow: 0, head: [6, 2, 0], armL: ARMS.down, armR: [8, 4, 22, 0], ...STAND }
/** Отец Федор несётся к выходу: «подобрав правой рукой рясу». */
const FY_RUN: Pose = { bow: 14, lean: 0, head: [0, -4, 0], armR: [26, 18, 34, -24], armL: [10, 8, 24, 0] }
const FY_STAY: Pose = { turn: -34, bow: 4, lean: 0, head: [-20, 4, 0], armR: [20, 16, 30, -20], armL: [6, 6, 20, 0], ...STAND }

function skirtOf(d: Doll, side: 1 | -1): THREE.Object3D | null {
  for (const c of d.pelvis.children) {
    if (!(c instanceof THREE.Group) || c === d.legL.a || c === d.legR.a || c === d.torso) continue
    if (Math.sign(c.position.x) === side) return c
  }
  return null
}

interface HallParts {
  leaf2: THREE.Group
  crack: THREE.PointLight
  coals: THREE.Mesh
  lampada: THREE.Mesh
  lamp: { flame: THREE.Mesh; shade: THREE.Mesh }
  smells: THREE.Vector3[]
}

function people(k: Kit, P: HallParts): void {
  // ── Ипполит Матвеевич ──
  const ipp = doll(k, IPPOLIT_HAT, -2.62, 0.05, IPP_IN)
  k.talker('ipp', ipp)
  const ippCue = new Cue()
  let hatOff = false
  const hatTo = (off: boolean) => {
    if (off === hatOff) return
    hatOff = off
    ipp.hat(off, 'L')
  }
  // ── мадам Кузнецова ──
  const kuz = doll(k, KUZNETSOVA, 1.2, -1.15, { turn: -22 })
  k.talker('kuz', kuz)
  // «Нате квитанцию»
  const receipt = k.plane(0.075, 0.11, k.mat('#f1ead8', { rough: 1, side: THREE.DoubleSide }), 0.0, -0.12, 0.035, { parent: kuz.armR.c, rx: -30, cast: false })
  receipt.visible = false
  const kuzCue = new Cue()
  // ── отец Федор ──
  const fy = doll(k, FYODOR, 2.0, -2.35, { turn: -50, ...FY_RUN })
  fy.root.visible = false
  const robe = skirtOf(fy, -1)
  // «пышущий жаром»: над шляпой курится пар
  const steam = [0, 1, 2].map(() => k.puff('#e8e2d4', 0.25, 0, 0, 0, 0))
  let fySt: HState['fyodor'] = ''
  let running = false
  let runT0 = -100
  const fyCue = new Cue()
  const ROUTE: [number, number][] = [[0.5, -1.1], [HX0, -0.78], [-3.0, -0.84], [-3.85, -0.86]]
  const rush = (now: number) => {
    if (now - runT0 < 0.4) return
    runT0 = now
    const id = fyCue.next()
    running = true
    fy.root.visible = true
    fy.place(2.0, -2.35, -50).set({ ...FY_RUN, legL: [0, 2, 0, 0], legR: [0, 2, 0, 0] })
    void (async () => {
      // «вышел из комнаты» — и «пронесся к выходу»
      await fy.wait(0.35)
      for (const [x, z] of ROUTE) {
        if (!fyCue.live(id)) return
        await fy.walkTo(x, z, 2.4)
      }
      if (!fyCue.live(id)) return
      running = false
      fy.root.visible = false
    })()
  }
  let clock = 0
  const fyTo = (st: HState['fyodor']) => {
    if (st === fySt) return
    fySt = st
    if (st === 'run') rush(clock)
    else {
      fyCue.next()
      running = false
      fy.root.visible = st === 'stay'
      if (st === 'stay') fy.place(1.85, -1.95, -34).set(FY_STAY)
    }
  }
  let rushP = 1
  k.fx('rush', 3.2, (p) => {
    // новый запуск эффекта — p снова маленькое
    if (p < rushP && fySt === 'run') rush(clock)
    rushP = p
  })

  // ── состояние ──
  let flags: Flags = {}
  let st: HState | null = null
  let built = -1
  const apply = () => {
    const next = derive(flags)
    const prev = st
    st = next
    const instant = built < 0
    fyTo(next.fyodor)
    ipp.root.visible = next.ipp
    if (!prev || prev.kuz !== next.kuz) {
      const id = ippCue.next()
      const kid = kuzCue.next()
      kuz.root.visible = next.kuz !== ''
      receipt.visible = next.kuz === 'ch2'
      if (next.kuz === '') {
        hatTo(false)
        ipp.place(-2.62, 0.05).set(IPP_IN)
      } else if (next.kuz === 'ch1') {
        // «В первой комнате Ипполита Матвеевича встретила соседка, агрономша Кузнецова»
        kuz.place(1.2, -1.15).set({ turn: -22, lean: 0, bow: 0, head: [-46, 4, 0], armL: ARMS.down, armR: [40, -24, 120, -60] })
        if (instant || prev?.kuz === 'ch2') {
          ipp.place(-1.42, -0.8).set({ ...IPP_IN, turn: 70, head: [8, 4, 0], armL: [14, 8, 34, 10] })
          hatTo(true)
        } else {
          void (async () => {
            await ipp.wait(0.6)
            if (!ippCue.live(id)) return
            await ipp.walkTo(-2.25, -0.78, 1.0)
            if (!ippCue.live(id)) return
            await ipp.walkTo(-1.42, -0.8, 1.0)
            if (!ippCue.live(id)) return
            await ipp.pose({ turn: 70, head: [8, 4, 0] }, 0.5)
            // вежливо снимает шляпу
            await ipp.pose({ armL: ARMS.hat }, 0.5)
            if (!ippCue.live(id)) return
            hatTo(true)
            await ipp.pose({ armL: [14, 8, 34, 10] }, 0.6)
          })()
        }
        // «Она зашептала и замахала руками» — потом «показала рукой на дверь второй комнаты»
        void (async () => {
          await kuz.wait(0.8)
          while (kuzCue.live(kid)) {
            kuz.say(2.2)
            for (let i = 0; i < 4 && kuzCue.live(kid); i++) {
              await kuz.pose({ armL: [60 + (i % 2) * 30, 40, 70, 0], armR: [44, -26, 126, -64], head: [-46, 6, 4] }, 0.28)
            }
            if (!kuzCue.live(kid)) return
            await kuz.pose({ armL: ARMS.down, armR: [40, -24, 120, -60] }, 0.5)
            await kuz.wait(1.4)
            if (!kuzCue.live(kid)) return
            // губы подобраны, рука — на дверь второй комнаты
            kuz.say(1.6)
            await kuz.pose({ twist: 18, armL: [-18, 82, 6, 0], head: [-40, 2, 0] }, 0.7)
            await kuz.wait(2.4)
            if (!kuzCue.live(kid)) return
            await kuz.pose({ twist: 0, armL: ARMS.down }, 0.7)
            await kuz.wait(1.6)
          }
        })()
      } else {
        // глава II: «Вы, голубчик, вот что — сходите в аптеку. Нате квитанцию…»
        kuz.place(1.0, -0.95).set({ turn: -68, lean: 0, bow: 4, twist: 0, head: [-6, 6, 0], armL: ARMS.down, armR: [58, -8, 18, -30] })
        ipp.place(0.1, -0.85).set({ ...IPP_IN, turn: 68, bow: 3, head: [6, 10, 0], armL: [14, 8, 34, 10], armR: [40, -6, 30, -20] })
        hatTo(true)
        void (async () => {
          while (kuzCue.live(kid)) {
            await kuz.wait(2.5)
            if (!kuzCue.live(kid)) return
            kuz.say(2.4)
            await kuz.pose({ armR: [64, -10, 14, -30], head: [-4, 4, 0] }, 0.5)
            await kuz.wait(2.4)
            await kuz.pose({ armR: [58, -8, 18, -30], head: [-8, 8, 0] }, 0.6)
          }
        })()
      }
    }
  }
  k.flagHooks.push((f) => {
    flags = f
    apply()
  })

  // ── стон из соседней комнаты ──
  let moanT = -1
  let moanP = 1
  k.fx('moan', 3.0, (p) => {
    if (p < moanP) moanT = clock
    moanP = p
    // дверь вздрагивает, свет в щели мигает
    const fade = 1 - smooth(0.6, 1, p)
    P.leaf2.rotation.y = rad(-24) + Math.sin(p * 90) * 0.012 * fade
    P.crack.intensity = p >= 1 ? 3.2 : 3.2 * (0.72 + 0.28 * Math.sin(p * 60) * fade)
  })

  // ── каждый кадр ──
  const tmp = new THREE.Vector3()
  const smells = P.smells.map((p) => ({ base: p, s: k.puff('#a9bd98', 0.12, p.x, p.y, p.z, 0) }))
  k.anim((t, dt) => {
    clock = t
    if (built < 0) built = t
    // ряса подобрана правой рукой
    if (robe && fy.root.visible) {
      robe.rotation.x = -0.5
      robe.rotation.z = -0.16
      robe.scale.y = 0.8
    }
    // бег: шаг шире, чем у степенной походки
    if (running) {
      for (const leg of [fy.legL, fy.legR]) {
        leg.a.rotation.x *= 1.55
        leg.b.rotation.x *= 1.3
      }
      fy.head.getWorldPosition(tmp)
    }
    steam.forEach((sp, i) => {
      const q = (t * 0.9 + i / 3) % 1
      sp.visible = running
      if (!running) return
      sp.position.set(tmp.x + Math.sin(t * 3 + i) * 0.05, tmp.y + 0.25 + q * 0.4, tmp.z)
      sp.scale.setScalar(0.12 + q * 0.3)
      sp.material.opacity = 0.35 * (1 - q)
    })
    // Ипполит Матвеевич провожает глазами пронёсшегося мимо священника
    if (running && st?.kuz === '' && ipp.root.visible) {
      const dx = fy.root.position.x - ipp.root.position.x
      const dz = fy.root.position.z - ipp.root.position.z
      const want = (Math.atan2(dx, dz) * 180) / Math.PI - IPP_IN.turn!
      const yaw = Math.max(-75, Math.min(75, ((want + 540) % 360) - 180))
      ipp.v.headY += (yaw - ipp.v.headY) * Math.min(1, dt * 6)
    }
    // на стон оборачиваются к двери
    if (moanT >= 0 && t - moanT < 2.6) {
      const q = smooth(0, 0.3, t - moanT) * (1 - smooth(2.0, 2.6, t - moanT))
      if (kuz.root.visible) kuz.v.headY = -46 + q * 90
      if (st?.kuz === 'ch1') ipp.v.headX = 4 - q * 8
    }
    // лекарственный запах поднимается от пузырьков
    smells.forEach(({ base, s }, i) => {
      const q = (t * 0.22 + i * 0.27) % 1
      s.position.set(base.x + Math.sin(t * 0.8 + i) * 0.04, base.y + q * 0.55, base.z)
      s.scale.setScalar(0.08 + q * 0.22)
      s.material.opacity = 0.32 * Math.sin(q * Math.PI)
    })
    // пламя лампы и лампадки, угли
    P.lamp.flame.scale.set(1, 1.7 + Math.sin(t * 11) * 0.15 + Math.sin(t * 23) * 0.08, 1)
    P.lampada.scale.set(1, 1.1 + Math.sin(t * 7.3) * 0.06, 1)
    ;(P.coals.material as THREE.MeshBasicMaterial).color.setHSL(0.06, 1, 0.5 + Math.sin(t * 1.7) * 0.06 + Math.sin(t * 4.1) * 0.03)
  })
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  // вечер пятницы: в комнате горит лампа, из второй комнаты — свет, с улицы — холодные сумерки
  evening: {
    sky: ['#1e2a3c', '#3a4c62', '#727a88'],
    sun: { dir: [0.25, 0.3, -0.92], color: '#9fb3cc', power: 0.6 },
    hemi: { sky: '#98a6ba', ground: '#4a3c30', power: 1.05 },
    fog: { color: '#2a2a2e', density: 0.004 },
    exposure: 1.5,
    sat: 0.42,
    lit: true,
    vignette: 0.55,
  },
  night: {
    sky: ['#06090f', '#0c121c', '#161e2a'],
    sun: { dir: [0.25, 0.4, -0.88], color: '#6f84a0', power: 0.3 },
    hemi: { sky: '#4c586c', ground: '#221c16', power: 0.6 },
    fog: { color: '#151517', density: 0.004 },
    exposure: 1.55,
    sat: 0.38,
    lit: true,
    ink: '#0c0b0a',
    vignette: 0.64,
  },
  // утром агрономша пришла «за мясорубкой» — и нашла дверь открытой
  morning: {
    sky: ['#a8a596', '#c9c2ad', '#ddd3bb'],
    sun: { dir: [0.35, 0.5, -0.8], color: '#fff0d0', power: 2.6 },
    hemi: { sky: '#e2ddcf', ground: '#6d5e4a', power: 1.0 },
    fog: { color: '#d9d2c0', density: 0.004 },
    exposure: 1.22,
    sat: 0.46,
    vignette: 0.42,
  },
}

export const hall3d: Scene3D = {
  id: 'hall',
  title: 'Дома',
  fov: 36,
  shadow: { center: [0, 1.2, -1.3], size: 5.2 },
  cast: [IPPOLIT_HAT, KUZNETSOVA, FYODOR],
  defaultTime: 'evening',
  times,
  build(k) {
    house(k)
    const coals = stove(k)
    windowEve(k)
    const smells = commode(k)
    table(k)
    const leaf2 = door2(k)
    corner(k)
    strayChair(k)
    const { lampada } = walls(k)
    const lamp = hangingLamp(k)
    // небо в окне — написанный задник; вечером — синева с полосой зари
    const sky = {
      evening: eveningSkyTex('hall-sky-pm', '#2c3e58', '#6a7f96', '#d9a888'),
      night: eveningSkyTex('hall-sky-night', '#0b1220', '#1a2638', '#2e3a4a'),
      morning: eveningSkyTex('hall-sky-am', '#b9c8cc', '#e0dfd0', '#f2e8cc'),
    } as Record<string, THREE.Texture>
    const skyMat = new THREE.MeshBasicMaterial({ map: sky.evening, fog: false, toneMapped: false })
    k.plane(2.2, 3.2, skyMat, (WIN.x0 + WIN.x1) / 2, 1.55, HZB - WT - 1.2, { receive: false })
    // лампа над столом, свет из второй комнаты, угли, лампадка, холодный свет с улицы
    k.lamp(0.62, 2.06, -1.85, '#ffc070', 9, 8, ['evening', 'night'])
    const crack = new THREE.PointLight(0xffc27a, 3.2, 4.2, 1.6)
    crack.position.set((DOOR2.x0 + DOOR2.x1) / 2 - 0.2, 1.4, HZB - WT - 0.7)
    k.root.add(crack)
    k.lamp(-1.47, 0.5, -1.85, '#ff8a3c', 0.6, 1.8, ['evening', 'night'])
    k.lamp(HX1 - 0.32, 1.9, HZB + 0.42, '#ff5a3a', 0.35, 1.6)
    k.lamp(EX0 - 0.7, 1.5, (ODOOR.z0 + ODOOR.z1) / 2, '#8ea6c8', 3.2, 4.6, ['evening', 'night'])
    k.timed.push((time, lit) => {
      skyMat.map = sky[time] ?? sky.evening
      skyMat.needsUpdate = true
      lamp.flame.visible = lit
      const m = lamp.shade.material as THREE.MeshStandardMaterial
      m.emissive.set(lit ? '#6a5530' : '#000000')
      crack.intensity = time === 'morning' ? 0.8 : 3.2
    })
    people(k, { leaf2, crack, coals, lampada, lamp, smells })
  },
  views: {
    wide: { at: [-0.45, 1.35, -1.0], w: 6.6, h: 3.0 },
    ipp: { at: [-2.3, 1.15, -0.4], w: 2.0, h: 2.4 },
    fyodor: { at: [-0.75, 1.3, -1.0], w: 5.8, h: 2.8 },
    kuz: { at: [1.15, 1.1, -1.35], w: 2.3, h: 2.3 },
    door: { at: [2.02, 1.15, -2.7], w: 1.6, h: 2.4 },
  },
  hotspots: {},
}
