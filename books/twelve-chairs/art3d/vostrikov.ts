// Квартира отца Федора (глава III «Зерцало грешного») — в объёме. Уездный город N, 15 апреля 1927 года, вечер.
// Кукольный домик в разрезе: передней стены нет, зритель смотрит из +Z в сторону −Z.
// Слева — столовая: дверь из сеней в левой стене, вешалка, где остаются шляпа и «теплая, на ватине, ряса»,
// стол, накрытый к ужину («Матушка Катерина Александровна накрывала к ужину»), висячая керосиновая лампа,
// буфет с самоваром, божница с красной лампадкой, отрывной календарь.
// Справа, за перегородкой с дверью, — спальня: «стенное зеркало в поцарапанной черной раме», рядом —
// «старинная народная картинка „Зерцало грешного“, печатанная с медной доски и приятно раскрашенная рукой»,
// кровать с «сундучком, обитым жестью» под нею, комод с «конфетной коробкой» и керосиновой лампочкой.
// Зеркало отражает по-настоящему (портальная камера за стеклом): отец Федор стоит к зрителю спиной,
// а из зеркала глядит его лицо — с благообразной бородой, со скошенной, с «небольшой дикой бородкой
// и нелепо длинными усами».
// Над потолком — чердак под тёсовой крышей, под полом — лаги и фундамент: так домик смотрится и на узком экране.
//
// Время: evening — сумерки за окнами, горят лампы; day — дневной свет (воспоминание о домашних обедах).
// Флаги:
//   fyodor = enter | in | peek | mirror | help | pace | knock | trunk | dresser  (и host — хозяин на обедах);
//   beard  = '' | skew | wild | trim — какая кукла отца Федора;
//   mat    = table | sit | door | scissors | back | help | cry | away;
//   door   = '' | ajar | open — дверь спальни;   hair=1 — состриженные волосы под зеркалом;
//   trunk  = '' | out | open;  books=1;  kapor=1;  gold=1;  box=1;
//   diners = 7 | 14 — домашние обеды «Дешево и вкусно».
// Сочетания (под сценарий главы):
//   fyodor=mirror|help + mat=back — отец Федор поворачивается к матушке: протягивает ножницы / объявляет об отъезде;
//   fyodor=peek + mat=door — матушка перестаёт стучать и смотрит в щель; при peek и mat=scissors дверь сама приоткрыта;
//   mat=cry — всегда на стуле у стола (крупный план — cam: mat);
//   diners — отец Федор (при прежней бороде) стоит в красном углу, матушка носит блюда с буфета, по полу скачут
//   кролики — независимо от fyodor и mat (флаги сцены при её смене сбрасываются);
//   mat=away, застигнутый при загрузке сцены, — матушки уже нет; дверь, сундучок и крышка при загрузке
//   сразу встают на место, а по ходу сцены — двигаются.
// Эффекты: knock — кулак по столу, посуда подпрыгивает; snip — из-под ножниц сыплются волосы.
// (Разработка: ?hotdbg — красные бусины на местах меток.)

import * as THREE from 'three'
import type { Scene3D, TimePreset } from '../../../src/stage3d/diorama'
import { ARMS, doll, dollMaterial, type Arm, type Doll, type DollLook, type Pose } from '../../../src/stage3d/doll'
import { wall, type Flags, type Kit, type V3 } from '../../../src/stage3d/kit'
import { canvasTex, cloth, mud, planks, plaster, prng, softDisc, speckle, stains, wallpaper } from '../../../src/stage3d/textures'
import { drape, oval, rect, soft, taper } from './parts/shapes'
import { BENDIN, DINERS, FYODOR_HOME, FYODOR_SKEW, FYODOR_STREET, FYODOR_TRIM, FYODOR_WILD, KOZLOV, MATUSHKA, MATUSHKA_OUT, TOWNSWOMAN } from './cast'

const D2R = Math.PI / 180
const INK = '#1d1813'
const RED = '#c8321f'
const SERIF = "'Old Standard TT', Georgia, serif"

// ───────────── размеры ─────────────

/** Высота комнат, толщина сруба и перегородки. */
const H = 2.75
const T = 0.2
const TI = 0.14
const CEIL_T = 0.16
/** Левая стена столовой, ось перегородки, правая стена спальни (внутренние грани). */
const X0 = -4.2
const XI = -0.05
const XA = XI - TI / 2
const XB = XI + TI / 2
const X1 = 3.3
const OUT = X0 - T
/** Задняя стена и срез «четвёртой стены». */
const ZB = -2.3
const ZF = 1.0

/** Дверь из сеней (в левой стене) и дверь спальни (в перегородке; петли — у задней стороны). */
const EDOOR = { z0: -2.02, z1: -1.2, h: 2.02 }
const BDOOR = { z0: -1.05, z1: -0.25, h: 2.0 }
const WIN_D = { x0: -3.42, x1: -2.62, y0: 0.95, y1: 2.15 }
const WIN_B = { x0: 2.58, x1: 3.12, y0: 1.36, y1: 2.24 }

/** Стол к ужину, раздвинутый стол для обедов, буфет, лампа над столом (огонёк), вешалка. */
const TABLE = { x: -2.15, z: -0.95, w: 1.2, d: 0.8, h: 0.76 }
const BIG = { x: -2.15, z: -0.95, w: 2.6, d: 0.95, h: 0.76 }
const SIDE = { x: -1.42, w: 1.0, d: 0.44, h: 0.86 }
const LAMP_D: V3 = [TABLE.x, 1.86, TABLE.z]
const HANG = { z0: -0.84, z1: -0.1, y: 1.74 }

/** Зеркало (стекло), его плоскость; лубок; кровать; комод; лампочка и конфетная коробка на комоде. */
const MIR = { x: 1.2, y: 1.5, w: 0.56, h: 0.78 }
const ZM = ZB + 0.032
const LUB = { x: 1.98, y: 1.52, w: 0.62, h: 0.5 }
const BED = { x0: 2.36, x1: 3.26, z0: -2.26, z1: -0.32, top: 0.55 }
const DRS = { x0: 0.08, x1: 0.86, d: 0.46, h: 0.88 }
const LAMP_B: V3 = [0.24, DRS.h, ZB + 0.2]
const CANDY: V3 = [0.6, DRS.h, ZB + 0.21]

/** Сундучок: под кроватью (лицом к комнате) и вытянутый на пол (лицом к зрителю). */
const TRK = { w: 0.56, d: 0.34, h: 0.22, lid: 0.06 }
const TR_IN = { x: 2.5, z: -1.18, ry: -90 }
const TR_OUT = { x: 1.95, z: -0.9, ry: -6 }
const LID_OPEN = 104

// где стоят герои
type Spot = { x: number; z: number; turn: number }
const F_ENTER: Spot = { x: -3.72, z: -1.28, turn: 38 }
const F_IN: Spot = { x: 1.62, z: -0.98, turn: -16 }
const F_PEEK: Spot = { x: 0.3, z: -0.12, turn: -127 }
const F_MIR: Spot = { x: 1.17, z: -1.8, turn: 180 }
const F_KNOCK: Spot = { x: -3.0, z: -0.95, turn: 90 }
const F_TRUNK: Spot = { x: 1.42, z: -0.86, turn: 90 }
const F_DRS: Spot = { x: 0.36, z: -1.46, turn: 162 }
const F_HOST: Spot = { x: -0.55, z: -1.8, turn: -48 }
const PACE: [number, number][] = [
  [-3.3, -0.12],
  [-0.85, -0.12],
]
const M_SIT: Spot = { x: -2.45, z: -1.6, turn: 0 }
const M_SIDE: Spot = { x: -1.42, z: -1.66, turn: 180 }
const M_TAB: Spot = { x: -1.86, z: -1.56, turn: 0 }
const M_DOOR: Spot = { x: XA - 0.42, z: -0.8, turn: 90 }
const M_SCI: Spot = { x: XA - 0.4, z: -0.64, turn: 90 }
const M_BACK: Spot = { x: 0.5, z: -1.4, turn: 0 }
const M_HELP: Spot = { x: 0.8, z: -1.55, turn: 0 }
const M_AWAY: [number, number][] = [
  [-3.5, -1.5],
  [-3.95, -1.6],
  [-4.95, -1.62],
]

/** Слой, который видит только зеркало: «четвёртая стена» спальни. */
const REFL = 5

// ───────────── помощники ─────────────

const clamp01 = (x: number) => Math.min(1, Math.max(0, x))
const smooth = (a: number, b: number, x: number) => {
  const t = clamp01((x - a) / (b - a))
  return t * t * (3 - 2 * t)
}
const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const turnTo = (fx: number, fz: number, tx: number, tz: number) => Math.atan2(tx - fx, tz - fz) / D2R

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

function halo(color: string, size: number, opacity: number, parent: THREE.Object3D, p: V3): THREE.Sprite {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDisc(color), transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }))
  s.scale.set(size, size, 1)
  s.position.set(...p)
  parent.add(s)
  return s
}

function point(k: Kit, p: V3, color: string, power: number, dist: number, decay = 1.7): THREE.PointLight {
  const l = new THREE.PointLight(new THREE.Color(color), power, dist, decay)
  l.position.set(...p)
  k.root.add(l)
  return l
}

function glass(k: Kit, color = '#dfe8e6', opacity = 0.22): THREE.MeshStandardMaterial {
  return k.mat(color, { rough: 0.06, metal: 0.1, transparent: true, opacity, side: THREE.DoubleSide })
}

/** Материал с картинкой на всю грань, без повтора (и без копии фактуры — её можно перерисовать). */
function pic(k: Kit, tex: THREE.Texture, rough = 0.85, metal = 0): THREE.MeshStandardMaterial {
  return k.mat('#ffffff', { map: tex, rough, metal })
}

/** Перерисовать надписи, когда догрузится шрифт (холст рисуется сразу, шрифт может прийти позже). */
function onFont(tex: THREE.CanvasTexture, draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void): void {
  const fonts = typeof document !== 'undefined' ? document.fonts : undefined
  if (!fonts) return
  const spec = `700 40px ${SERIF}`
  if (fonts.check(spec, 'ЗЕРЦАЛО')) return
  fonts
    .load(spec, 'ЗЕРЦАЛО грешного')
    .then(() => {
      const c = tex.image as HTMLCanvasElement
      draw(c.getContext('2d')!, c.width, c.height)
      tex.needsUpdate = true
    })
    .catch(() => undefined)
}

/** Текст, сжатый по ширине до maxW (и вытянутый вверх — «вязь»). */
function fitText(ctx: CanvasRenderingContext2D, text: string, cx: number, cy: number, size: number, maxW: number, opts: { weight?: number; color?: string; stretch?: number; italic?: boolean; stroke?: string; sx?: number } = {}): void {
  ctx.save()
  ctx.font = `${opts.italic ? 'italic ' : ''}${opts.weight ?? 700} ${size}px ${SERIF}`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  const tw = ctx.measureText(text).width
  const sx = Math.min(opts.sx ?? 1, maxW / Math.max(1, tw))
  ctx.translate(cx, cy)
  ctx.scale(sx, opts.stretch ?? 1)
  if (opts.stroke) {
    ctx.lineWidth = 3 / sx
    ctx.strokeStyle = opts.stroke
    ctx.strokeText(text, 0, 0)
  }
  ctx.fillStyle = opts.color ?? INK
  ctx.fillText(text, 0, 0)
  ctx.restore()
}

// SVG-контуры для рисунков на холсте
const circ = (x: number, y: number, r: number) => `M${x + r} ${y}A${r} ${r} 0 1 1 ${x - r} ${y}A${r} ${r} 0 1 1 ${x + r} ${y}Z`
const ellp = (x: number, y: number, rx: number, ry: number) => `M${x + rx} ${y}A${rx} ${ry} 0 1 1 ${x - rx} ${y}A${rx} ${ry} 0 1 1 ${x + rx} ${y}Z`
const rod2 = (x1: number, y1: number, x2: number, y2: number, r: number) => {
  const L = Math.hypot(x2 - x1, y2 - y1) || 1
  const nx = (-(y2 - y1) / L) * r
  const ny = ((x2 - x1) / L) * r
  return `M${x1 + nx} ${y1 + ny}L${x2 + nx} ${y2 + ny}L${x2 - nx} ${y2 - ny}L${x1 - nx} ${y1 - ny}Z`
}

// ───────────── фактуры ─────────────

/** Крашеный пол: доски вдоль комнаты, краска стёрта там, где ходят. */
function floorTex(): THREE.CanvasTexture {
  return canvasTex('vos-floor', 512, 512, (ctx, w, h, rnd) => {
    const n = 6
    const bw = w / n
    for (let i = 0; i < n; i++) {
      const x = i * bw
      const k = 0.84 + rnd() * 0.24
      ctx.fillStyle = `rgb(${Math.round(112 * k)},${Math.round(66 * k)},${Math.round(42 * k)})`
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
      for (let j = 0; j < 4; j++) {
        ctx.fillStyle = `rgba(160,118,82,${0.1 + rnd() * 0.2})`
        ctx.beginPath()
        ctx.ellipse(x + bw * (0.2 + rnd() * 0.6), rnd() * h, bw * (0.15 + rnd() * 0.25), 20 + rnd() * 90, 0, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.fillStyle = 'rgba(16,8,4,0.7)'
      ctx.fillRect(x, rnd() * h, bw, 2)
      ctx.fillStyle = 'rgba(12,6,3,0.85)'
      ctx.fillRect(x, 0, 2.5, h)
      ctx.fillStyle = 'rgba(220,170,120,0.12)'
      ctx.fillRect(x + 2.5, 0, 1.5, h)
    }
    stains(ctx, w, h, rnd, 10, 0.24)
    speckle(ctx, w, h, rnd, 5000, 0.12)
  })
}

/** Обои спальни: мелкая сетка с цветочками на перекрестьях. */
function bedPaperTex(): THREE.CanvasTexture {
  return canvasTex('vos-paper-bed', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#c6b594'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = 'rgba(122,98,68,0.3)'
    ctx.lineWidth = 1.4
    ctx.beginPath()
    for (let i = -h; i <= w + h; i += 32) {
      ctx.moveTo(i, 0)
      ctx.lineTo(i + h, h)
      ctx.moveTo(i, 0)
      ctx.lineTo(i - h, h)
    }
    ctx.stroke()
    for (let y = 16; y < h; y += 32)
      for (let x = 16; x < w; x += 32) {
        ctx.fillStyle = 'rgba(150,78,62,0.5)'
        for (let a = 0; a < 4; a++) {
          ctx.beginPath()
          ctx.arc(x + Math.cos((a * Math.PI) / 2) * 3.4, y + Math.sin((a * Math.PI) / 2) * 3.4, 2.4, 0, 7)
          ctx.fill()
        }
        ctx.fillStyle = 'rgba(200,170,90,0.7)'
        ctx.beginPath()
        ctx.arc(x, y, 1.6, 0, 7)
        ctx.fill()
      }
    stains(ctx, w, h, rnd, 8, 0.14, 0.4)
    speckle(ctx, w, h, rnd, 1800, 0.08)
  })
}

/** Скатерть: белёное полотно, по краю — красная вышивка крестом. */
function clothTex(key: string, w: number, h: number): THREE.CanvasTexture {
  return canvasTex('vos-cloth-' + key, w, h, (ctx, W, Hh, rnd) => {
    ctx.fillStyle = '#ebe5d6'
    ctx.fillRect(0, 0, W, Hh)
    for (let i = 0; i < Math.max(W, Hh); i += 3) {
      ctx.fillStyle = `rgba(0,0,0,${0.02 + rnd() * 0.03})`
      ctx.fillRect(i, 0, 1, Hh)
      ctx.fillStyle = `rgba(255,255,255,${0.03 + rnd() * 0.04})`
      ctx.fillRect(0, i, W, 1)
    }
    // заглаженные складки
    ctx.fillStyle = 'rgba(120,108,88,0.1)'
    ctx.fillRect(W / 2 - 1, 0, 2, Hh)
    ctx.fillRect(0, Hh / 2 - 1, W, 2)
    // кайма: две строчки и ромбики крестом
    const m = 22
    ctx.strokeStyle = RED
    ctx.lineWidth = 2
    ctx.strokeRect(m, m, W - 2 * m, Hh - 2 * m)
    ctx.strokeRect(m + 16, m + 16, W - 2 * m - 32, Hh - 2 * m - 32)
    ctx.fillStyle = RED
    const dia = (x: number, y: number) => {
      ctx.beginPath()
      ctx.moveTo(x, y - 5)
      ctx.lineTo(x + 5, y)
      ctx.lineTo(x, y + 5)
      ctx.lineTo(x - 5, y)
      ctx.closePath()
      ctx.fill()
    }
    for (let x = m + 14; x < W - m - 8; x += 14) {
      dia(x, m + 8)
      dia(x, Hh - m - 8)
    }
    for (let y = m + 14; y < Hh - m - 8; y += 14) {
      dia(m + 8, y)
      dia(W - m - 8, y)
    }
    stains(ctx, W, Hh, rnd, 4, 0.08, 0.5)
  })
}

/** Свисающий край скатерти: кайма у подола. */
function clothEdgeTex(): THREE.CanvasTexture {
  return canvasTex('vos-cloth-edge', 256, 64, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#e9e3d4'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < w; i += 3) {
      ctx.fillStyle = `rgba(0,0,0,${0.02 + rnd() * 0.03})`
      ctx.fillRect(i, 0, 1, h)
    }
    ctx.fillStyle = RED
    ctx.fillRect(0, h - 22, w, 2)
    ctx.fillRect(0, h - 8, w, 2)
    for (let x = 6; x < w; x += 14) {
      ctx.beginPath()
      ctx.moveTo(x, h - 20)
      ctx.lineTo(x + 5, h - 15)
      ctx.lineTo(x, h - 10)
      ctx.lineTo(x - 5, h - 15)
      ctx.closePath()
      ctx.fill()
    }
  })
}

/** Кружево: полупрозрачный тюль с розетками; scallop — фестоны по нижнему краю. */
function laceTex(scallop: boolean): THREE.CanvasTexture {
  return canvasTex('vos-lace' + (scallop ? '-edge' : ''), 256, 256, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h)
    const bottom = scallop ? h - 40 : h
    ctx.fillStyle = 'rgba(244,240,230,0.3)'
    ctx.fillRect(0, 0, w, bottom)
    ctx.strokeStyle = 'rgba(247,243,234,0.9)'
    ctx.lineWidth = 2.2
    for (let y = 8; y < bottom; y += 16)
      for (let x = 0; x <= w; x += 16) {
        ctx.beginPath()
        ctx.arc(x + (((y - 8) / 16) % 2) * 8, y, 6.5, 0, Math.PI * 2)
        ctx.stroke()
      }
    ctx.fillStyle = 'rgba(248,245,238,1)'
    const ros = scallop
      ? [
          [64, 96],
          [192, 96],
        ]
      : [
          [64, 64],
          [192, 192],
          [192, 64],
          [64, 192],
        ]
    for (const [cx, cy] of ros) {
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
    }
  })
}

function laceMat(scallop: boolean, nx: number, ny: number): THREE.MeshStandardMaterial {
  const t = laceTex(scallop).clone()
  t.wrapS = t.wrapT = THREE.RepeatWrapping
  t.repeat.set(nx, ny)
  t.needsUpdate = true
  return new THREE.MeshStandardMaterial({ map: t, transparent: true, alphaTest: 0.08, depthWrite: false, side: THREE.DoubleSide, roughness: 0.95, color: new THREE.Color('#f2ede2'), emissive: new THREE.Color('#e8e4da'), emissiveIntensity: 0 })
}

/** Половик: полосы поперёк, домотканое переплетение. */
function rugTex(): THREE.CanvasTexture {
  return canvasTex('vos-rug', 512, 128, (ctx, w, h, rnd) => {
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
    speckle(ctx, w, h, rnd, 2500, 0.12)
    ctx.fillStyle = 'rgba(30,20,16,0.5)'
    ctx.fillRect(0, 0, w, 6)
    ctx.fillRect(0, h - 6, w, 6)
  })
}

/** Лоскутное одеяло. */
function quiltTex(): THREE.CanvasTexture {
  return canvasTex('vos-quilt', 512, 512, (ctx, w, h, rnd) => {
    const pal = ['#7a5a48', '#9a8a6a', '#5a6458', '#8a5a48', '#c2b08a', '#6a4a3e', '#8a7a5a', '#4e5560', '#b9a27c']
    const n = 8
    const s = w / n
    for (let i = 0; i < n; i++)
      for (let j = 0; j < n; j++) {
        const c = pal[Math.floor(rnd() * pal.length)]
        ctx.fillStyle = c
        ctx.fillRect(i * s, j * s, s, s)
        const kind = Math.floor(rnd() * 4)
        ctx.fillStyle = 'rgba(240,230,210,0.35)'
        ctx.strokeStyle = 'rgba(30,20,14,0.25)'
        if (kind === 0) for (let a = 6; a < s; a += 12) for (let b = 6; b < s; b += 12) ctx.fillRect(i * s + a, j * s + b, 3, 3)
        else if (kind === 1) for (let a = 4; a < s; a += 10) ctx.fillRect(i * s + a, j * s, 3, s)
        else if (kind === 2) {
          ctx.beginPath()
          for (let a = 0; a < s; a += 16) {
            ctx.moveTo(i * s + a, j * s)
            ctx.lineTo(i * s + a, j * s + s)
            ctx.moveTo(i * s, j * s + a)
            ctx.lineTo(i * s + s, j * s + a)
          }
          ctx.stroke()
        }
        ctx.setLineDash([5, 4])
        ctx.strokeStyle = 'rgba(236,226,200,0.7)'
        ctx.lineWidth = 1.5
        ctx.strokeRect(i * s + 2, j * s + 2, s - 4, s - 4)
        ctx.setLineDash([])
      }
    stains(ctx, w, h, rnd, 6, 0.12, 0.5)
  })
}

/** Небо за окнами: синие сумерки или день. */
function skyTex(kind: 'evening' | 'day'): THREE.CanvasTexture {
  return canvasTex('vos-sky-' + kind, 128, 256, (ctx, w, h, rnd) => {
    const stops = kind === 'evening' ? ['#15223a', '#263a56', '#4c5e76', '#8a8a86'] : ['#9fb4c4', '#c4d0d4', '#e2e4dc', '#efe9d6']
    const g = ctx.createLinearGradient(0, 0, 0, h)
    stops.forEach((c, i) => g.addColorStop(i / 3, c))
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    if (kind === 'evening')
      for (let i = 0; i < 18; i++) {
        ctx.fillStyle = `rgba(230,236,240,${0.3 + rnd() * 0.5})`
        ctx.fillRect(rnd() * w, rnd() * h * 0.45, 1.2, 1.2)
      }
  })
}

/** За окнами: соседская крыша с трубой, забор, телеграфный столб с проводами, голая берёза. */
function outsideTex(kind: 'evening' | 'day'): THREE.CanvasTexture {
  return canvasTex('vos-out-' + kind, 1024, 256, (ctx, w, h, rnd) => {
    ctx.clearRect(0, 0, w, h)
    const ink = kind === 'evening' ? '#121722' : 'rgba(98,90,78,0.75)'
    const far = kind === 'evening' ? '#1b2230' : 'rgba(150,142,128,0.55)'
    // дальние крыши
    ctx.fillStyle = far
    ctx.beginPath()
    ctx.moveTo(0, h)
    for (let x = 0; x <= w; x += 64) ctx.lineTo(x, 150 + Math.sin(x * 0.02) * 10 + (Math.floor(x / 128) % 2) * 18)
    ctx.lineTo(w, h)
    ctx.fill()
    // соседский дом с трубой
    ctx.fillStyle = ink
    ctx.beginPath()
    ctx.moveTo(90, h)
    ctx.lineTo(90, 178)
    ctx.lineTo(210, 120)
    ctx.lineTo(330, 178)
    ctx.lineTo(330, h)
    ctx.fill()
    ctx.fillRect(262, 112, 22, 44)
    if (kind === 'evening') {
      ctx.fillStyle = 'rgba(232,170,92,0.6)'
      ctx.fillRect(150, 196, 22, 24)
      ctx.fillRect(250, 196, 22, 24)
    }
    // забор
    ctx.fillStyle = ink
    ctx.fillRect(0, 222, w, 34)
    for (let x = 0; x < w; x += 13) ctx.fillRect(x, 206 + rnd() * 8, 9, 30)
    // телеграфный столб с проводами — на таких отец Федор клеил объявления
    ctx.fillRect(612, 40, 9, 200)
    ctx.fillRect(588, 58, 58, 6)
    ctx.strokeStyle = ink
    ctx.lineWidth = 1.2
    for (const dy of [0, 8]) {
      ctx.beginPath()
      ctx.moveTo(0, 70 + dy)
      ctx.quadraticCurveTo(300, 100 + dy, 590, 60 + dy)
      ctx.quadraticCurveTo(820, 96 + dy, w, 66 + dy)
      ctx.stroke()
    }
    // берёза
    ctx.lineCap = 'round'
    const branch = (x: number, y: number, a: number, len: number, wd: number, depth: number) => {
      const x2 = x + Math.cos(a) * len
      const y2 = y + Math.sin(a) * len
      ctx.strokeStyle = ink
      ctx.lineWidth = wd
      ctx.beginPath()
      ctx.moveTo(x, y)
      ctx.lineTo(x2, y2)
      ctx.stroke()
      if (depth <= 0) return
      branch(x2, y2, a - 0.32 - rnd() * 0.3, len * 0.72, wd * 0.62, depth - 1)
      branch(x2, y2, a + 0.3 + rnd() * 0.3, len * 0.7, wd * 0.62, depth - 1)
    }
    branch(860, h, -Math.PI / 2, 70, 9, 6)
  })
}

/** Чёрная лаковая рама — поцарапанная, с осыпями до дерева. */
function frameTex(): THREE.CanvasTexture {
  return canvasTex('vos-frame', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#17130f'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 90; i++) {
      ctx.strokeStyle = `rgba(${200 + Math.round(rnd() * 40)},${178 + Math.round(rnd() * 30)},150,${0.12 + rnd() * 0.38})`
      ctx.lineWidth = 0.5 + rnd() * 0.9
      const x = rnd() * w
      const y = rnd() * h
      const a = rnd() * Math.PI
      const l = 6 + rnd() * 46
      ctx.beginPath()
      ctx.moveTo(x, y)
      ctx.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l)
      ctx.stroke()
    }
    for (let i = 0; i < 14; i++) {
      ctx.fillStyle = `rgba(120,86,56,${0.5 + rnd() * 0.3})`
      ctx.beginPath()
      ctx.ellipse(rnd() * w, rnd() * h, 2 + rnd() * 5, 1 + rnd() * 2, rnd() * 3, 0, Math.PI * 2)
      ctx.fill()
    }
  })
}

/** Старое зеркало: амальгама по краям потемнела, точки, волосок царапины. */
function dirtTex(): THREE.CanvasTexture {
  return canvasTex('vos-mirror-dirt', 256, 356, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, w, h)
    const g = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.32, w / 2, h / 2, Math.max(w, h) * 0.72)
    g.addColorStop(0, 'rgba(255,255,255,0)')
    g.addColorStop(1, 'rgba(70,58,44,0.55)')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 34; i++) {
      const edge = rnd() < 0.7
      const x = edge ? (rnd() < 0.5 ? rnd() * 22 : w - rnd() * 22) : rnd() * w
      const y = edge ? rnd() * h : rnd() < 0.5 ? rnd() * 22 : h - rnd() * 22
      ctx.fillStyle = `rgba(60,50,40,${0.12 + rnd() * 0.25})`
      ctx.beginPath()
      ctx.arc(x, y, 1 + rnd() * 3.5, 0, 7)
      ctx.fill()
    }
    ctx.strokeStyle = 'rgba(255,255,255,0.0)'
    ctx.fillStyle = 'rgba(90,80,70,0.25)'
    ctx.fillRect(w * 0.62, h * 0.08, 1, h * 0.3)
  })
}

/** Жесть с выдавленными ромбами, ржавчина. */
function tinTex(): THREE.CanvasTexture {
  return canvasTex('vos-tin', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#8e8d84'
    ctx.fillRect(0, 0, w, h)
    for (let y = 0; y < h; y += 32)
      for (let x = 0; x < w; x += 32) {
        const cx = x + 16
        const cy = y + 16
        ctx.fillStyle = 'rgba(255,255,250,0.22)'
        ctx.beginPath()
        ctx.moveTo(cx, cy - 12)
        ctx.lineTo(cx - 12, cy)
        ctx.lineTo(cx, cy)
        ctx.closePath()
        ctx.fill()
        ctx.fillStyle = 'rgba(20,18,14,0.28)'
        ctx.beginPath()
        ctx.moveTo(cx, cy + 12)
        ctx.lineTo(cx + 12, cy)
        ctx.lineTo(cx, cy)
        ctx.closePath()
        ctx.fill()
      }
    for (let i = 0; i < 18; i++) {
      const x = rnd() * w
      const y = rnd() * h
      const r = 6 + rnd() * 30
      const g = ctx.createRadialGradient(x, y, 0, x, y, r)
      g.addColorStop(0, `rgba(120,62,30,${0.25 + rnd() * 0.3})`)
      g.addColorStop(1, 'rgba(120,62,30,0)')
      ctx.fillStyle = g
      ctx.fillRect(x - r, y - r, r * 2, r * 2)
    }
    speckle(ctx, w, h, rnd, 1600, 0.14)
  })
}

/** Казанская в окладе — лик без черт, как у всех в этом мире. */
function iconTex(): THREE.CanvasTexture {
  return canvasTex('vos-icon', 160, 200, (ctx, w, h, rnd) => {
    const g = ctx.createLinearGradient(0, 0, w, h)
    g.addColorStop(0, '#c9a24c')
    g.addColorStop(0.5, '#a9832f')
    g.addColorStop(1, '#d3b062')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = 'rgba(90,60,20,0.6)'
    ctx.lineWidth = 3
    ctx.strokeRect(12, 12, w - 24, h - 24)
    ctx.fillStyle = '#e2c271'
    ctx.beginPath()
    ctx.arc(80, 74, 38, 0, 7)
    ctx.fill()
    ctx.fillStyle = '#5a2a22'
    ctx.beginPath()
    ctx.moveTo(30, h - 14)
    ctx.quadraticCurveTo(36, 96, 80, 70)
    ctx.quadraticCurveTo(124, 96, 130, h - 14)
    ctx.closePath()
    ctx.fill()
    ctx.fillStyle = '#7a5038'
    ctx.beginPath()
    ctx.ellipse(80, 80, 15, 19, 0, 0, 7)
    ctx.fill()
    ctx.fillStyle = '#5a2a22'
    ctx.beginPath()
    ctx.arc(62, 146, 22, 0, 7)
    ctx.fill()
    ctx.fillStyle = '#7a5038'
    ctx.beginPath()
    ctx.ellipse(62, 140, 8, 10, 0, 0, 7)
    ctx.fill()
    ctx.strokeStyle = 'rgba(240,210,140,0.7)'
    ctx.lineWidth = 1.5
    for (let i = 0; i < 9; i++) {
      ctx.beginPath()
      ctx.moveTo(44 + i * 8, 118)
      ctx.quadraticCurveTo(50 + i * 8, 160, 40 + i * 9, h - 18)
      ctx.stroke()
    }
    speckle(ctx, w, h, rnd, 900, 0.16)
  })
}

/** Рушник с красной вышивкой — на киот. */
function towelTex(): THREE.CanvasTexture {
  return canvasTex('vos-towel', 64, 256, (ctx, w, h) => {
    ctx.fillStyle = '#ece6d8'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = RED
    for (const y0 of [h - 90, h - 50]) {
      ctx.fillRect(3, y0, w - 6, 3)
      ctx.fillRect(3, y0 + 26, w - 6, 3)
      for (let x = 6; x < w - 6; x += 14) {
        ctx.beginPath()
        ctx.moveTo(x + 7, y0 + 6)
        ctx.lineTo(x + 13, y0 + 15)
        ctx.lineTo(x + 7, y0 + 24)
        ctx.lineTo(x + 1, y0 + 15)
        ctx.closePath()
        ctx.fill()
      }
    }
    ctx.clearRect(0, h - 12, w, 12)
    ctx.fillStyle = '#ece6d8'
    for (let x = 0; x < w; x += 8) {
      ctx.beginPath()
      ctx.moveTo(x, h - 12)
      ctx.lineTo(x + 8, h - 12)
      ctx.lineTo(x + 4, h - 2)
      ctx.closePath()
      ctx.fill()
    }
  })
}

/** Отрывной календарь: пятница, 15 апреля 1927 года. */
function calendarTex(): THREE.CanvasTexture {
  const draw = (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    ctx.fillStyle = '#ece4d0'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = RED
    ctx.fillRect(0, 0, w, 30)
    fitText(ctx, 'АПРЕЛЬ', w / 2, 16, 22, w - 14, { color: '#f4ead6' })
    fitText(ctx, '15', w / 2, 82, 76, w - 20, { color: INK })
    fitText(ctx, 'ПЯТНИЦА', w / 2, 136, 20, w - 16, { color: INK, weight: 600 })
    fitText(ctx, '1927', w / 2, 160, 16, w - 30, { color: '#5a4a3a', weight: 600 })
    ctx.strokeStyle = 'rgba(40,30,20,0.25)'
    ctx.beginPath()
    ctx.moveTo(10, 176)
    ctx.lineTo(w - 10, 176)
    ctx.stroke()
  }
  const tex = canvasTex('vos-calendar', 128, 190, (ctx, w, h) => draw(ctx, w, h))
  onFont(tex, draw)
  return tex
}

// ── лубок «Зерцало грешного» ──

const LUB_W = 1536
const LUB_H = 1240
/** Верхний ряд: четыре клейма с подписями. */
const PANEL = { x0: 40, gap: 18, w: (LUB_W - 80 - 3 * 18) / 4, y0: 168, pic: 496, cap: 100 }
const CAPTIONS = ['СИМ МОЛИТВУ ДЕЕТ', 'ХАМ ПШЕНИЦУ СЕЕТ', 'ЯФЕТ ВЛАСТЬ ИМЕЕТ', 'СМЕРТЬ ВСЕМ ВЛАДЕЕТ']

/** Где на стене середина картинки клейма i. */
function panelAt(i: number): V3 {
  const cx = PANEL.x0 + i * (PANEL.w + PANEL.gap) + PANEL.w / 2
  const cy = PANEL.y0 + PANEL.pic / 2
  return [LUB.x - LUB.w / 2 + (cx / LUB_W) * LUB.w, LUB.y + LUB.h / 2 - (cy / LUB_H) * LUB.h, ZB + 0.014]
}

type Sh = { d: string; c?: string; h?: number; w?: number; line?: boolean }
const LR = '#c8402a'
const LY = '#dcaa3e'
const LG = '#6d8a46'
const LO = '#b98a4e'
const LF = '#e8be98'
const PAPER = '#e9dcbc'
const BONE = '#e6d49a'

/** «Сим молитву деет»: старец на коленях перед церковкой. */
const SIM: Sh[] = [
  { d: 'M300 0L176 62M300 0L208 94M300 0L250 116M300 0L148 30M300 0L282 136', line: true, w: 1 },
  { d: 'M24 72q14-18 30-2q14-16 30 0q16-14 30 4q-10 10-30 6q-16 8-30 0q-18 6-30-8z' },
  { d: 'M0 332C70 318 150 342 300 324V420H0Z', c: LG, h: 20 },
  { d: 'M198 234H270V328H198Z' },
  { d: 'M190 238L234 200L278 238Z', c: LG, h: 70 },
  { d: 'M222 200H246V172H222Z' },
  { d: 'M234 112C250 126 256 146 248 172H220C212 146 218 126 234 112Z', c: LY, h: 30 },
  { d: 'M234 112V80M224 92H244M226 102L242 98', line: true, w: 2.4 },
  { d: 'M226 328V296Q234 284 242 296V328', line: true },
  { d: 'M206 262V248Q211 242 216 248V262ZM252 262V248Q257 242 262 248V262Z', c: '#3a3028' },
  { d: 'M74 216Q60 254 58 300L50 332H150Q150 306 128 298Q122 264 112 224Z', c: LR, h: 60 },
  { d: 'M72 216Q92 206 114 222Q120 252 104 266Q86 252 72 216Z', c: LG },
  { d: 'M106 230Q130 222 146 208L152 216Q136 234 112 248Z', c: LR },
  { d: 'M146 206Q156 198 160 208Q154 216 148 216Z', c: LF },
  { d: circ(92, 198, 16), c: LF },
  { d: 'M96 208Q116 214 112 248Q104 234 90 216Z', c: '#efe8dc', h: 80 },
  { d: 'M77 194Q90 176 107 192Q100 184 92 184Q82 186 77 198Z', c: '#efe8dc' },
  { d: 'M84 262Q80 292 70 322M98 268Q98 298 94 328M114 276Q120 302 122 328', line: true, w: 1.4 },
  { d: 'M20 346l4-12m6 13l2-14m6 14l-3-12M266 352l3-12m6 12l1-13M160 348l2-10m5 10l1-11', line: true, w: 1.2 },
]

/** «Хам пшеницу сеет»: сеятель шагает по пашне. */
const HAM: Sh[] = [
  { d: circ(44, 64, 26), c: LY },
  { d: 'M44 26V10M44 102V118M6 64H-8M82 64H96M18 38L8 28M70 38L80 28M18 90L8 100M70 90L80 100', line: true, w: 1.6 },
  { d: 'M196 58q8-8 16 0q8-8 16 0M236 90q6-6 12 0q6-6 12 0', line: true, w: 1.6 },
  { d: 'M0 302L300 296V420H0Z', c: LO, h: 10 },
  { d: 'M150 298L-60 420M150 298L20 420M150 298L100 420M150 298L190 420M150 298L270 420M150 298L360 420', line: true, w: 1.1 },
  { d: 'M0 330H300M0 362H300M0 398H300', line: true, w: 0.8 },
  { d: 'M250 296V282H262V296ZM256 282V270M251 276H261', line: true, w: 1.2 },
  { d: 'M112 216L96 292L84 332L100 336L114 294L130 216Z', c: LG },
  { d: 'M134 216L160 282L182 326L196 320L174 278L154 216Z', c: LG },
  { d: ellp(92, 336, 14, 6), c: LO },
  { d: ellp(190, 324, 14, 6), c: LO },
  { d: 'M112 138H146Q160 172 156 216H106Q100 174 112 138Z', c: LR, h: 75 },
  { d: 'M106 200H156V208H106Z', c: LY },
  { d: 'M112 144Q98 172 100 198H110Q110 174 120 154Z', c: LR },
  { d: 'M84 194Q82 226 106 234Q130 232 128 202Z', c: LY, h: 0 },
  { d: 'M144 142L100 198', line: true, w: 2.4 },
  { d: 'M146 144Q176 148 206 130L210 140Q180 162 152 166Z', c: LR },
  { d: 'M206 126Q218 122 220 132Q214 140 208 138Z', c: LF },
  { d: circ(128, 122, 15), c: LF },
  { d: 'M114 120Q128 102 142 120Q134 110 128 110Q120 110 114 120Z', c: '#8a6a44' },
  { d: 'M134 132Q144 134 140 148Q132 142 128 136Z', c: '#8a6a44' },
]

/** «Яфет власть имеет»: «Тучный богатый человек с бородою сидел в маленьком зальце на троне». */
const YAF: Sh[] = [
  { d: 'M0 0H300V30Q250 76 200 30Q150 76 100 30Q50 76 0 30Z', c: LG, h: 0 },
  { d: 'M50 56v16M150 56v16M250 56v16', line: true, w: 2 },
  { d: 'M12 40H40V332H12Z' },
  { d: 'M260 40H288V332H260Z' },
  { d: 'M19 52V320M26 52V320M33 52V320M267 52V320M274 52V320M281 52V320', line: true, w: 0.9 },
  { d: 'M6 40H46V52H6ZM254 40H294V52H254ZM6 320H46V334H6ZM254 320H294V334H254Z', c: LY },
  { d: 'M72 302H228L236 334H64Z', c: LR, h: 0 },
  { d: 'M104 124Q150 96 196 124V302H104Z', c: LY, h: 90 },
  { d: circ(104, 120, 7), c: LY },
  { d: circ(196, 120, 7), c: LY },
  { d: 'M96 270H204L210 302H90Z', c: LY },
  { d: 'M108 172Q62 236 90 304H210Q238 236 192 172Q150 152 108 172Z', c: LR, h: 65 },
  { d: 'M144 178L138 304H162L156 178Z' },
  { d: 'M94 292H206V306H94Z' },
  { d: 'M110 182Q98 212 110 236L124 230Q116 208 122 188Z', c: LR },
  { d: 'M190 182Q206 214 198 238L184 234Q190 210 180 188Z', c: LR },
  { d: circ(117, 236, 7), c: LF },
  { d: circ(191, 240, 7), c: LF },
  { d: rod2(116, 244, 104, 160, 2.2), c: LY },
  { d: circ(103, 154, 7), c: LY },
  { d: circ(150, 148, 20), c: LF },
  { d: 'M134 154Q138 198 150 214Q162 198 166 154Q158 166 150 167Q142 166 134 154Z', c: '#8a5a34', h: 85 },
  { d: 'M131 136V114L141 124L150 106L159 124L169 114V136Z', c: LY },
  { d: ellp(130, 310, 12, 6), c: '#3a2a20' },
  { d: ellp(172, 310, 12, 6), c: '#3a2a20' },
  { d: 'M96 250Q150 290 204 250M100 276Q150 300 200 276', line: true, w: 1.4 },
]

/** «Смерть всем владеет»: с косою и крылатыми песочными часами, из протезов и ортопедических частей,
 *  «стояла, широко расставив ноги, на пустой холмистой земле». */
function deathShapes(): Sh[] {
  const J = (x: number, y: number, r = 8): Sh => ({ d: circ(x, y, r), c: LR })
  const bolt = (x: number, y: number): Sh => ({ d: circ(x, y, 1.8), c: INK })
  const out: Sh[] = [
    { d: 'M0 70H300M0 86H300M0 100H220M30 54H300', line: true, w: 0.7 },
    { d: 'M0 352Q50 324 100 348Q150 320 200 346Q250 322 300 344V420H0Z', c: LG, h: 15 },
    { d: 'M0 384Q60 364 120 386Q190 366 300 388M20 404Q80 394 150 408Q220 396 290 410', line: true, w: 1 },
    // коса: окосье и полотно
    { d: rod2(46, 404, 88, 44, 3.4), c: LO },
    { d: 'M88 46Q44 28 4 70Q46 50 86 60Z', c: '#8e8e86', h: 40 },
    { d: rod2(58, 210, 74, 206, 2), c: LO },
    // ноги: бёдра и голени — трубки на шарнирах, ступни — колодки
    { d: rod2(128, 262, 104, 322, 6), c: BONE },
    { d: rod2(172, 262, 198, 322, 6), c: BONE },
    { d: rod2(104, 322, 68, 388, 5.5), c: BONE },
    { d: rod2(198, 322, 234, 388, 5.5), c: BONE },
    { d: 'M44 388H86V400H40Z', c: '#3a3028' },
    { d: 'M216 388H258L262 400H216Z', c: '#3a3028' },
    { d: rod2(98, 300, 112, 344, 3), c: LO },
    { d: rod2(206, 300, 192, 344, 3), c: LO },
    // таз — пояс с пряжкой, хребет — столбик позвонков
    { d: 'M116 248H184L190 272H110Z', c: LO, h: 0 },
    { d: 'M144 256H156V266H144Z', c: LY },
  ]
  for (let y = 178; y < 248; y += 10) out.push({ d: `M144 ${y}H156V${y + 8}H144Z`, c: BONE })
  out.push(
    // грудная клетка — корсет из полос
    { d: 'M122 186Q150 174 178 186L172 242Q150 252 128 242Z', c: BONE },
    { d: 'M124 198Q150 190 176 198M125 210Q150 202 175 210M126 222Q150 214 174 222M127 234Q150 226 173 234', line: true, w: 1.6 },
    { d: 'M114 178H186V188H114Z', c: LO },
    // руки: правая (у зрителя слева) держит косу, левая — крылатые часы
    { d: rod2(110, 184, 82, 222, 5), c: BONE },
    { d: rod2(82, 222, 64, 204, 4.5), c: BONE },
    { d: rod2(190, 184, 218, 220, 5), c: BONE },
    { d: rod2(218, 220, 242, 184, 4.5), c: BONE },
    // часы с крыльями
    { d: 'M236 132Q214 108 192 114Q208 124 206 132Q196 134 190 146Q212 144 236 144Z', c: LR, h: 30 },
    { d: 'M270 132Q292 108 300 112Q292 124 294 132Q302 136 300 148Q286 146 270 144Z', c: LR, h: 150 },
    { d: 'M234 110H272V116H234ZM234 166H272V172H234Z', c: LY },
    { d: 'M238 116Q253 140 238 166H268Q253 140 268 116Z' },
    { d: 'M241 166Q253 150 265 166Z', c: LO },
    { d: rod2(243, 184, 248, 172, 2.6), c: BONE },
    // череп
    { d: 'M128 152Q128 126 150 126Q172 126 172 152Q172 162 164 168V178H136V168Q128 162 128 152Z', c: '#efe5c4' },
    { d: ellp(140, 152, 6, 7), c: INK },
    { d: ellp(160, 152, 6, 7), c: INK },
    { d: 'M150 158L146 166H154Z', c: INK },
    { d: 'M140 172V178M145 172V178M150 172V178M155 172V178M160 172V178', line: true, w: 1 },
  )
  for (const [x, y] of [
    [128, 262],
    [172, 262],
    [104, 322],
    [198, 322],
    [68, 388],
    [234, 388],
    [110, 184],
    [190, 184],
    [82, 222],
    [218, 220],
  ])
    out.push(J(x, y), bolt(x, y))
  out.push(J(64, 204, 6), J(242, 184, 6))
  for (const [x1, y1, x2, y2] of [
    [128, 262, 104, 322],
    [172, 262, 198, 322],
    [104, 322, 68, 388],
    [198, 322, 234, 388],
    [110, 184, 82, 222],
    [190, 184, 218, 220],
  ]) {
    const mx = (x1 + x2) / 2
    const my = (y1 + y2) / 2
    const L = Math.hypot(x2 - x1, y2 - y1)
    const ux = (x2 - x1) / L
    const uy = (y2 - y1) / L
    out.push({ d: rod2(mx - ux * 4, my - uy * 4, mx + ux * 4, my + uy * 4, 9), c: LO }, bolt(mx - uy * 6, my + ux * 6))
  }
  return out
}

/** Нарисовать клеймо: бумага, раскраска «от руки» (чуть мимо контура), штриховка, гравированный контур. */
function drawShapes(ctx: CanvasRenderingContext2D, shapes: Sh[]): void {
  const hatch = (p: Path2D, ang: number) => {
    ctx.save()
    ctx.clip(p)
    ctx.strokeStyle = 'rgba(29,24,19,0.5)'
    ctx.lineWidth = 0.8
    const c = Math.cos(ang * D2R)
    const s = Math.sin(ang * D2R)
    ctx.beginPath()
    for (let t = -520; t < 520; t += 5) {
      ctx.moveTo(150 - c * 520 - s * t, 210 - s * 520 + c * t)
      ctx.lineTo(150 + c * 520 - s * t, 210 + s * 520 + c * t)
    }
    ctx.stroke()
    ctx.restore()
  }
  ctx.lineJoin = 'round'
  ctx.lineCap = 'round'
  for (const s of shapes) {
    const p = new Path2D(s.d)
    if (!s.line) {
      ctx.fillStyle = PAPER
      ctx.fill(p)
      if (s.c) {
        ctx.save()
        ctx.translate(2.6, 1.8)
        ctx.globalCompositeOperation = 'multiply'
        ctx.globalAlpha = 0.82
        ctx.fillStyle = s.c
        ctx.fill(p)
        ctx.restore()
      }
      if (s.h !== undefined) hatch(p, s.h)
    }
    ctx.strokeStyle = INK
    ctx.lineWidth = s.w ?? 2.2
    ctx.stroke(p)
  }
}

function lubokDraw(ctx: CanvasRenderingContext2D, W: number, Hh: number): void {
  const rnd = prng(1927)
  ctx.save()
  ctx.fillStyle = PAPER
  ctx.fillRect(0, 0, W, Hh)
  stains(ctx, W, Hh, rnd, 22, 0.1, 0.5)
  speckle(ctx, W, Hh, rnd, 9000, 0.06)
  // кант
  ctx.strokeStyle = INK
  ctx.lineWidth = 7
  ctx.strokeRect(18, 18, W - 36, Hh - 36)
  ctx.lineWidth = 2
  ctx.strokeRect(30, 30, W - 60, Hh - 60)
  // заглавие с завитками
  fitText(ctx, 'ЗЕРЦАЛО ГРЕШНОГО', W / 2, 98, 92, 860, { color: '#c23a24', stroke: INK, stretch: 1.12 })
  ctx.lineWidth = 3
  ctx.beginPath()
  for (const s of [-1, 1]) {
    const x0 = W / 2 + s * 470
    ctx.moveTo(x0, 98)
    ctx.bezierCurveTo(x0 + s * 60, 50, x0 + s * 130, 150, x0 + s * 200, 98)
    ctx.moveTo(x0 + s * 200, 98)
    ctx.bezierCurveTo(x0 + s * 240, 70, x0 + s * 280, 120, x0 + s * 300, 92)
  }
  ctx.stroke()
  for (const s of [-1, 1]) {
    ctx.fillStyle = '#c23a24'
    ctx.beginPath()
    ctx.arc(W / 2 + s * 690, 96, 11, 0, 7)
    ctx.fill()
    ctx.stroke()
  }
  // клейма верхнего ряда
  const panels: Sh[][] = [SIM, HAM, YAF, deathShapes()]
  const S = Math.min(PANEL.w / 300, PANEL.pic / 420)
  for (let i = 0; i < 4; i++) {
    const px = PANEL.x0 + i * (PANEL.w + PANEL.gap)
    ctx.save()
    ctx.beginPath()
    ctx.rect(px, PANEL.y0, PANEL.w, PANEL.pic)
    ctx.clip()
    ctx.fillStyle = PAPER
    ctx.fillRect(px, PANEL.y0, PANEL.w, PANEL.pic)
    ctx.translate(px + (PANEL.w - 300 * S) / 2, PANEL.y0 + (PANEL.pic - 420 * S) / 2)
    ctx.scale(S, S)
    // небо — бледной голубой краской
    ctx.save()
    ctx.globalCompositeOperation = 'multiply'
    ctx.globalAlpha = 0.25
    ctx.fillStyle = '#8fa6b4'
    ctx.fillRect(0, 0, 300, 300)
    ctx.restore()
    if (i === 2) {
      // пол зальца — в шашку
      for (let r = 0; r < 4; r++) {
        const ya = [334, 352, 374, 400, 432][r]
        const yb = [334, 352, 374, 400, 432][r + 1]
        for (let u = -6; u < 6; u++) {
          if ((u + r) % 2 === 0) continue
          const x = (uu: number, y: number) => 150 + uu * 0.36 * (y - 240)
          ctx.fillStyle = 'rgba(29,24,19,0.78)'
          ctx.beginPath()
          ctx.moveTo(x(u, ya), ya)
          ctx.lineTo(x(u + 1, ya), ya)
          ctx.lineTo(x(u + 1, yb), yb)
          ctx.lineTo(x(u, yb), yb)
          ctx.closePath()
          ctx.fill()
        }
      }
    }
    drawShapes(ctx, panels[i])
    if (i === 1) {
      // семена летят дугой
      ctx.fillStyle = INK
      for (let s = 0; s < 16; s++) {
        ctx.beginPath()
        ctx.arc(222 + s * 4.6, 130 + s * s * 0.48, 1.7, 0, 7)
        ctx.fill()
      }
    }
    if (i === 2) {
      // хвостики горностая
      ctx.fillStyle = INK
      for (const [x, y] of [
        [148, 192],
        [152, 214],
        [147, 236],
        [153, 258],
        [149, 280],
        [104, 299],
        [126, 299],
        [174, 299],
        [196, 299],
      ]) {
        ctx.beginPath()
        ctx.ellipse(x, y, 1.6, 3.4, 0, 0, 7)
        ctx.fill()
      }
    }
    ctx.restore()
    // рамка клейма и подпись вязью
    ctx.strokeStyle = INK
    ctx.lineWidth = 3
    ctx.strokeRect(px, PANEL.y0, PANEL.w, PANEL.pic + PANEL.cap)
    ctx.lineWidth = 1.5
    ctx.strokeRect(px + 6, PANEL.y0 + 6, PANEL.w - 12, PANEL.pic - 12)
    ctx.beginPath()
    ctx.moveTo(px, PANEL.y0 + PANEL.pic)
    ctx.lineTo(px + PANEL.w, PANEL.y0 + PANEL.pic)
    ctx.stroke()
    fitText(ctx, CAPTIONS[i], px + PANEL.w / 2, PANEL.y0 + PANEL.pic + PANEL.cap / 2 + 2, 58, PANEL.w - 26, { color: '#b8321e', stretch: 1.25, sx: 0.66 })
  }
  // внизу — стихи о бренности, вязью в два столбца, с киноварными буквицами
  const ty = PANEL.y0 + PANEL.pic + PANEL.cap + 26
  ctx.lineWidth = 2
  ctx.strokeRect(40, ty, W - 80, Hh - 60 - ty)
  ctx.beginPath()
  ctx.moveTo(W / 2, ty + 14)
  ctx.lineTo(W / 2, Hh - 74)
  ctx.stroke()
  for (let col = 0; col < 2; col++) {
    const x0 = 66 + col * (W / 2 - 40)
    const x1 = x0 + W / 2 - 110
    fitText(ctx, col ? 'Ч' : 'В', x0 + 36, ty + 60, 110, 90, { color: '#c23a24', stroke: INK })
    for (let j = 0; j < 9; j++) {
      const y = ty + 34 + j * 36
      let x = j < 3 ? x0 + 92 : x0
      ctx.strokeStyle = 'rgba(29,24,19,0.85)'
      ctx.lineWidth = 2
      while (x < x1 - 20) {
        const n = 3 + Math.floor(rnd() * 5)
        ctx.beginPath()
        for (let g = 0; g < n; g++) {
          const gx = x + g * 9
          ctx.moveTo(gx, y + 12)
          ctx.lineTo(gx, y - 10)
          if (rnd() < 0.5) ctx.arc(gx + 3, y - 10, 3, Math.PI, 0)
          else ctx.arc(gx + 3, y + 12, 3, Math.PI, 0, true)
        }
        ctx.stroke()
        x += n * 9 + 16
      }
    }
  }
  // старость: сгибы, лисьи пятна, кнопки по углам
  ctx.fillStyle = 'rgba(255,250,236,0.35)'
  ctx.fillRect(W / 2 - 2, 0, 3, Hh)
  ctx.fillRect(0, Hh * 0.56, W, 3)
  ctx.fillStyle = 'rgba(70,50,30,0.16)'
  ctx.fillRect(W / 2 + 1, 0, 2, Hh)
  ctx.fillRect(0, Hh * 0.56 + 3, W, 2)
  for (let i = 0; i < 40; i++) {
    ctx.fillStyle = `rgba(140,96,50,${0.06 + rnd() * 0.16})`
    ctx.beginPath()
    ctx.arc(rnd() * W, rnd() * Hh, 2 + rnd() * 9, 0, 7)
    ctx.fill()
  }
  const vg = ctx.createRadialGradient(W / 2, Hh / 2, Hh * 0.45, W / 2, Hh / 2, W * 0.75)
  vg.addColorStop(0, 'rgba(0,0,0,0)')
  vg.addColorStop(1, 'rgba(90,60,30,0.32)')
  ctx.fillStyle = vg
  ctx.fillRect(0, 0, W, Hh)
  ctx.restore()
}

function lubokTex(): THREE.CanvasTexture {
  const tex = canvasTex('vos-lubok', LUB_W, LUB_H, (ctx, w, h) => lubokDraw(ctx, w, h))
  tex.anisotropy = 8
  onFont(tex, lubokDraw)
  return tex
}

// ── фотографии из «Летописи войны 1914 года» на крышке сундучка ──

const sep = (v: number, a = 1) => `rgba(${Math.round(v)},${Math.round(v * 0.9)},${Math.round(v * 0.74)},${a})`

/** Силуэт солдата: шинель, голова в фуражке или папахе, винтовка со штыком. */
function soldier(ctx: CanvasRenderingContext2D, x: number, y: number, s: number, tone = 52, papakha = false, rifle = true): void {
  ctx.fillStyle = sep(tone)
  ctx.beginPath()
  ctx.moveTo(x - s * 0.34, y)
  ctx.lineTo(x - s * 0.26, y - s * 1.5)
  ctx.lineTo(x + s * 0.26, y - s * 1.5)
  ctx.lineTo(x + s * 0.34, y)
  ctx.closePath()
  ctx.fill()
  ctx.beginPath()
  ctx.arc(x, y - s * 1.74, s * 0.24, 0, 7)
  ctx.fill()
  if (papakha) ctx.fillRect(x - s * 0.26, y - s * 2.12, s * 0.52, s * 0.3)
  else ctx.fillRect(x - s * 0.28, y - s * 1.98, s * 0.56, s * 0.1)
  if (rifle) {
    ctx.strokeStyle = sep(tone)
    ctx.lineWidth = Math.max(1, s * 0.08)
    ctx.beginPath()
    ctx.moveTo(x + s * 0.3, y - s * 0.6)
    ctx.lineTo(x + s * 0.42, y - s * 2.5)
    ctx.stroke()
  }
}

function photoScene(ctx: CanvasRenderingContext2D, kind: string, w: number, h: number, rnd: () => number): void {
  const sky = (a: number, b: number) => {
    const g = ctx.createLinearGradient(0, 0, 0, h)
    g.addColorStop(0, sep(a))
    g.addColorStop(1, sep(b))
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
  }
  const blob = (x: number, y: number, r: number, v: number, a: number) => {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r)
    g.addColorStop(0, sep(v, a))
    g.addColorStop(1, sep(v, 0))
    ctx.fillStyle = g
    ctx.fillRect(x - r, y - r, r * 2, r * 2)
  }
  if (kind === 'fort') {
    // «Взятие Перемышля»: стены крепости на холме, к воротам тянется колонна
    sky(214, 168)
    for (let i = 0; i < 7; i++) blob(w * (0.15 + rnd() * 0.7), h * (0.18 + rnd() * 0.2), 26 + rnd() * 30, 236, 0.55)
    ctx.fillStyle = sep(150)
    ctx.beginPath()
    ctx.moveTo(0, h * 0.62)
    ctx.quadraticCurveTo(w * 0.3, h * 0.38, w * 0.55, h * 0.46)
    ctx.quadraticCurveTo(w * 0.8, h * 0.52, w, h * 0.44)
    ctx.lineTo(w, h)
    ctx.lineTo(0, h)
    ctx.fill()
    ctx.fillStyle = sep(88)
    ctx.fillRect(w * 0.1, h * 0.4, w * 0.8, h * 0.13)
    for (let x = w * 0.1; x < w * 0.9; x += 11) ctx.fillRect(x, h * 0.4 - 6, 6, 6)
    for (const tx of [0.14, 0.86]) ctx.fillRect(w * tx - 12, h * 0.31, 24, h * 0.22)
    ctx.fillRect(w * 0.46, h * 0.26, w * 0.1, h * 0.27)
    ctx.beginPath()
    ctx.moveTo(w * 0.45, h * 0.26)
    ctx.lineTo(w * 0.51, h * 0.17)
    ctx.lineTo(w * 0.57, h * 0.26)
    ctx.fill()
    ctx.strokeStyle = sep(60)
    ctx.lineWidth = 1.5
    ctx.beginPath()
    ctx.moveTo(w * 0.51, h * 0.17)
    ctx.lineTo(w * 0.51, h * 0.08)
    ctx.stroke()
    ctx.fillStyle = sep(70)
    ctx.fillRect(w * 0.51, h * 0.08, 16, 9)
    ctx.fillStyle = sep(34)
    ctx.beginPath()
    ctx.moveTo(w * 0.485, h * 0.53)
    ctx.lineTo(w * 0.485, h * 0.45)
    ctx.quadraticCurveTo(w * 0.51, h * 0.41, w * 0.535, h * 0.45)
    ctx.lineTo(w * 0.535, h * 0.53)
    ctx.fill()
    ctx.fillStyle = sep(196)
    ctx.beginPath()
    ctx.moveTo(w * 0.49, h * 0.53)
    ctx.lineTo(w * 0.53, h * 0.53)
    ctx.lineTo(w * 0.68, h)
    ctx.lineTo(w * 0.3, h)
    ctx.fill()
    for (let i = 0; i < 22; i++) {
      const t = i / 21
      soldier(ctx, lerp(w * 0.51, w * 0.46, t) + (rnd() - 0.5) * 6 + (i % 2) * lerp(4, 22, t), lerp(h * 0.56, h * 0.97, t), lerp(4, 17, t), 48)
    }
  } else if (kind === 'warm') {
    // «Раздача теплых вещей нижним чинам на позициях»: окоп в снегу, груда тюков
    sky(196, 176)
    ctx.fillStyle = sep(222)
    ctx.fillRect(0, h * 0.55, w, h * 0.45)
    ctx.fillStyle = sep(84)
    ctx.fillRect(0, h * 0.5, w, h * 0.09)
    for (let x = 0; x < w; x += 24) {
      ctx.fillStyle = sep(108 + rnd() * 20)
      ctx.beginPath()
      ctx.ellipse(x + 12, h * 0.5, 13, 7, 0, 0, 7)
      ctx.fill()
    }
    for (let i = 0; i < 8; i++) {
      const x = w * (0.18 + i * 0.09)
      soldier(ctx, x, h * 0.56, 26, 50 + rnd() * 16, true, false)
      if (i % 2) {
        ctx.fillStyle = sep(206)
        ctx.beginPath()
        ctx.ellipse(x + 10, h * 0.46, 11, 8, 0.3, 0, 7)
        ctx.fill()
      }
    }
    // фура с лошадью
    ctx.fillStyle = sep(64)
    ctx.fillRect(w * 0.02, h * 0.55, w * 0.16, h * 0.12)
    ctx.beginPath()
    ctx.arc(w * 0.05, h * 0.7, 9, 0, 7)
    ctx.arc(w * 0.15, h * 0.7, 9, 0, 7)
    ctx.fill()
    ctx.beginPath()
    ctx.ellipse(w * 0.24, h * 0.58, 24, 11, 0, 0, 7)
    ctx.fill()
    ctx.fillRect(w * 0.27, h * 0.48, 8, 18)
    for (const lx of [0.2, 0.22, 0.26, 0.28]) ctx.fillRect(w * lx, h * 0.6, 3, 22)
    // груда тюков с бечёвкой
    for (let i = 0; i < 12; i++) {
      const x = w * (0.42 + (i % 4) * 0.07) + (rnd() - 0.5) * 8
      const y = h * (0.86 - Math.floor(i / 4) * 0.07)
      ctx.fillStyle = sep(200 + rnd() * 20)
      ctx.beginPath()
      ctx.ellipse(x, y, 20, 11, 0, 0, 7)
      ctx.fill()
      ctx.strokeStyle = sep(120)
      ctx.lineWidth = 1.2
      ctx.beginPath()
      ctx.moveTo(x - 4, y - 11)
      ctx.lineTo(x - 4, y + 11)
      ctx.stroke()
    }
    soldier(ctx, w * 0.82, h * 0.95, 34, 44, false, false)
    ctx.fillStyle = sep(208)
    ctx.beginPath()
    ctx.ellipse(w * 0.76, h * 0.8, 16, 10, -0.3, 0, 7)
    ctx.fill()
  } else if (kind === 'gun') {
    sky(205, 170)
    ctx.fillStyle = sep(150)
    ctx.fillRect(0, h * 0.62, w, h * 0.38)
    ctx.fillStyle = sep(54)
    ctx.save()
    ctx.translate(w * 0.42, h * 0.56)
    ctx.rotate(-0.25)
    ctx.fillRect(0, -4, w * 0.4, 9)
    ctx.restore()
    ctx.fillRect(w * 0.3, h * 0.46, w * 0.2, h * 0.2)
    ctx.lineWidth = 3
    ctx.strokeStyle = sep(44)
    for (const wx of [0.33, 0.47]) {
      ctx.beginPath()
      ctx.arc(w * wx, h * 0.72, h * 0.12, 0, 7)
      ctx.stroke()
    }
    soldier(ctx, w * 0.16, h * 0.9, 22, 52, false, false)
    soldier(ctx, w * 0.66, h * 0.9, 22, 48, false, false)
    soldier(ctx, w * 0.8, h * 0.92, 24, 56, true, false)
  } else if (kind === 'march') {
    sky(212, 178)
    ctx.fillStyle = sep(176)
    ctx.beginPath()
    ctx.moveTo(w * 0.45, h * 0.4)
    ctx.lineTo(w * 0.55, h * 0.4)
    ctx.lineTo(w, h)
    ctx.lineTo(0, h)
    ctx.fill()
    for (let r = 0; r < 9; r++)
      for (let c = 0; c < 3; c++) {
        const t = r / 8
        const s = lerp(3, 15, t)
        soldier(ctx, w * 0.5 + (c - 1) * lerp(6, 34, t), lerp(h * 0.42, h * 0.98, t), s, 50)
      }
    ctx.strokeStyle = sep(70)
    ctx.lineWidth = 2
    for (const px of [0.12, 0.86]) {
      ctx.beginPath()
      ctx.moveTo(w * px, h * 0.9)
      ctx.lineTo(w * px, h * 0.25)
      ctx.stroke()
    }
  } else {
    // окоп и колючая проволока
    sky(198, 160)
    ctx.fillStyle = sep(120)
    ctx.fillRect(0, h * 0.5, w, h * 0.5)
    ctx.fillStyle = sep(70)
    ctx.fillRect(0, h * 0.6, w, h * 0.14)
    for (let i = 0; i < 6; i++) soldier(ctx, w * (0.12 + i * 0.15), h * 0.66, 20, 46 + rnd() * 10, i % 2 === 0, true)
    ctx.strokeStyle = sep(60)
    ctx.lineWidth = 1
    for (let x = 0; x < w; x += 30) {
      ctx.beginPath()
      ctx.moveTo(x, h * 0.92)
      ctx.lineTo(x + 6, h * 0.8)
      ctx.stroke()
    }
    ctx.beginPath()
    for (let x = 0; x < w; x += 6) ctx.lineTo(x, h * 0.83 + Math.sin(x * 0.4) * 3)
    ctx.stroke()
  }
}

/** Вырезка: бумага, снимок с зерном и виньеткой, подпись под ним. */
function clipping(ctx: CanvasRenderingContext2D, rnd: () => number, x: number, y: number, w: number, h: number, rot: number, kind: string, cap?: string): void {
  ctx.save()
  ctx.translate(x + w / 2, y + h / 2)
  ctx.rotate(rot * D2R)
  ctx.translate(-w / 2, -h / 2)
  ctx.fillStyle = 'rgba(30,20,10,0.28)'
  ctx.fillRect(3, 4, w, h)
  ctx.fillStyle = '#ece4cf'
  ctx.fillRect(0, 0, w, h)
  const capH = cap ? (cap.length > 24 ? 56 : 40) : 0
  const iw = w - 16
  const ih = h - 16 - capH
  ctx.save()
  ctx.translate(8, 8)
  ctx.beginPath()
  ctx.rect(0, 0, iw, ih)
  ctx.clip()
  photoScene(ctx, kind, iw, ih, rnd)
  for (let i = 0; i < iw * ih * 0.05; i++) {
    ctx.fillStyle = sep(rnd() < 0.5 ? 40 : 235, rnd() * 0.14)
    ctx.fillRect(rnd() * iw, rnd() * ih, 1.6, 1.6)
  }
  const g = ctx.createRadialGradient(iw / 2, ih / 2, Math.min(iw, ih) * 0.3, iw / 2, ih / 2, Math.max(iw, ih) * 0.75)
  g.addColorStop(0, 'rgba(0,0,0,0)')
  g.addColorStop(1, 'rgba(40,28,14,0.38)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, iw, ih)
  ctx.restore()
  ctx.strokeStyle = 'rgba(40,30,20,0.6)'
  ctx.lineWidth = 1
  ctx.strokeRect(8, 8, iw, ih)
  if (cap) {
    if (cap.length > 24) {
      const words = cap.split(' ')
      const half = Math.ceil(words.length / 2)
      fitText(ctx, words.slice(0, half).join(' '), w / 2, h - capH + 14, 21, w - 24, { weight: 600, color: '#241a12' })
      fitText(ctx, words.slice(half).join(' '), w / 2, h - capH + 36, 21, w - 24, { weight: 600, color: '#241a12' })
    } else fitText(ctx, cap, w / 2, h - capH / 2 - 4, 23, w - 24, { weight: 600, color: '#241a12' })
  }
  ctx.restore()
}

function photosDraw(ctx: CanvasRenderingContext2D, W: number, Hh: number): void {
  const rnd = prng(1914)
  ctx.save()
  // подложка — полосатые обои, как у всех таких сундучков
  ctx.fillStyle = '#d9cfb2'
  ctx.fillRect(0, 0, W, Hh)
  for (let x = 0; x < W; x += 36) {
    ctx.fillStyle = 'rgba(110,92,64,0.3)'
    ctx.fillRect(x, 0, 12, Hh)
    ctx.fillStyle = 'rgba(150,64,52,0.22)'
    ctx.fillRect(x + 20, 0, 3, Hh)
  }
  // шапка журнала
  ctx.save()
  ctx.translate(30, 16)
  ctx.rotate(-0.8 * D2R)
  ctx.fillStyle = 'rgba(30,20,10,0.25)'
  ctx.fillRect(3, 3, 490, 74)
  ctx.fillStyle = '#ede5d0'
  ctx.fillRect(0, 0, 490, 74)
  fitText(ctx, 'ЛЕТОПИСЬ ВОЙНЫ 1914 ГОДА', 245, 32, 40, 450, { color: '#1e1812' })
  ctx.fillStyle = '#1e1812'
  ctx.fillRect(20, 56, 450, 3)
  ctx.fillRect(20, 62, 450, 1)
  ctx.restore()
  clipping(ctx, rnd, 26, 100, 470, 300, 0.8, 'march')
  clipping(ctx, rnd, 40, 420, 240, 180, -2.6, 'gun')
  clipping(ctx, rnd, 290, 432, 210, 170, 2.2, 'trench')
  clipping(ctx, rnd, 532, 12, 480, 304, 1.0, 'fort', 'Взятие Перемышля')
  clipping(ctx, rnd, 500, 318, 500, 312, -1.2, 'warm', 'Раздача теплых вещей нижним чинам на позициях')
  // клей проступил, края захватаны
  for (let i = 0; i < 26; i++) {
    ctx.fillStyle = `rgba(150,110,50,${0.04 + rnd() * 0.1})`
    ctx.beginPath()
    ctx.arc(rnd() * W, rnd() * Hh, 6 + rnd() * 30, 0, 7)
    ctx.fill()
  }
  const vg = ctx.createRadialGradient(W / 2, Hh / 2, Hh * 0.35, W / 2, Hh / 2, W * 0.7)
  vg.addColorStop(0, 'rgba(0,0,0,0)')
  vg.addColorStop(1, 'rgba(50,34,16,0.4)')
  ctx.fillStyle = vg
  ctx.fillRect(0, 0, W, Hh)
  ctx.restore()
}

function photosTex(): THREE.CanvasTexture {
  const tex = canvasTex('vos-photos', 1024, 640, (ctx, w, h) => photosDraw(ctx, w, h))
  tex.anisotropy = 8
  onFont(tex, photosDraw)
  return tex
}

/** Стенки сундучка изнутри: вырезки без подписей. */
function collageTex(): THREE.CanvasTexture {
  return canvasTex('vos-collage', 512, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#d9cfb2'
    ctx.fillRect(0, 0, w, h)
    for (let x = 0; x < w; x += 36) {
      ctx.fillStyle = 'rgba(110,92,64,0.3)'
      ctx.fillRect(x, 0, 12, h)
    }
    clipping(ctx, rnd, 8, 10, 170, 120, -2, 'gun')
    clipping(ctx, rnd, 170, 6, 190, 130, 1.5, 'trench')
    clipping(ctx, rnd, 350, 12, 156, 118, -1, 'march')
    clipping(ctx, rnd, 20, 128, 200, 122, 1.8, 'warm')
    clipping(ctx, rnd, 220, 132, 170, 118, -1.6, 'fort')
    clipping(ctx, rnd, 380, 128, 126, 120, 2.4, 'gun')
  })
}

// ── книги из сундучка ──

/** «Русский паломник» за 1903 год — обложка выпуска. */
function pilgrimTex(): THREE.CanvasTexture {
  const draw = (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    const rnd = prng(1903)
    ctx.fillStyle = '#e0d3b2'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = INK
    ctx.lineWidth = 3
    ctx.strokeRect(9, 9, w - 18, h - 18)
    ctx.lineWidth = 1
    ctx.strokeRect(15, 15, w - 30, h - 30)
    fitText(ctx, 'РУССКИЙ', w / 2, 48, 36, w - 46, { color: '#b8321e' })
    fitText(ctx, 'ПАЛОМНИК', w / 2, 86, 36, w - 40, { color: '#b8321e' })
    // виньетка: монастырь за стеной
    ctx.strokeStyle = INK
    ctx.fillStyle = 'rgba(29,24,19,0.12)'
    ctx.lineWidth = 2
    ctx.strokeRect(40, 210, w - 80, 46)
    for (const [cx, r, top] of [
      [w / 2, 26, 120],
      [w / 2 - 54, 15, 160],
      [w / 2 + 54, 15, 160],
    ] as const) {
      ctx.strokeRect(cx - r * 0.8, top + r * 1.6, r * 1.6, 210 - top - r * 1.6)
      ctx.beginPath()
      ctx.moveTo(cx, top)
      ctx.quadraticCurveTo(cx + r * 1.3, top + r, cx + r * 0.8, top + r * 1.6)
      ctx.lineTo(cx - r * 0.8, top + r * 1.6)
      ctx.quadraticCurveTo(cx - r * 1.3, top + r, cx, top)
      ctx.fill()
      ctx.stroke()
      ctx.beginPath()
      ctx.moveTo(cx, top)
      ctx.lineTo(cx, top - 16)
      ctx.moveTo(cx - 6, top - 10)
      ctx.lineTo(cx + 6, top - 10)
      ctx.stroke()
    }
    for (let x = 44; x < w - 44; x += 9) {
      ctx.beginPath()
      ctx.moveTo(x, 214)
      ctx.lineTo(x, 252)
      ctx.stroke()
    }
    fitText(ctx, '1903', w / 2, 300, 34, w - 60, { color: INK })
    fitText(ctx, '№ 17', w / 2, 332, 18, w - 60, { color: INK, weight: 600 })
    stains(ctx, w, h, rnd, 6, 0.12, 0.4)
    speckle(ctx, w, h, rnd, 1200, 0.1)
  }
  const tex = canvasTex('vos-pilgrim', 256, 360, (ctx, w, h) => draw(ctx, w, h))
  onFont(tex, draw)
  return tex
}

/** «История раскола» — толстенный том в коже, с золотым тиснением. */
function raskolTex(spine: boolean): THREE.CanvasTexture {
  const draw = (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    const rnd = prng(spine ? 1667 : 1666)
    ctx.fillStyle = '#3a2418'
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 10, 0.25, 0.3)
    const gold = '#c9a24a'
    ctx.strokeStyle = gold
    ctx.lineWidth = 2
    if (spine) {
      for (const x of [0.08, 0.2, 0.8, 0.92]) {
        ctx.fillStyle = 'rgba(0,0,0,0.35)'
        ctx.fillRect(w * x - 5, 0, 10, h)
        ctx.beginPath()
        ctx.moveTo(w * x - 7, 4)
        ctx.lineTo(w * x - 7, h - 4)
        ctx.moveTo(w * x + 7, 4)
        ctx.lineTo(w * x + 7, h - 4)
        ctx.stroke()
      }
      fitText(ctx, 'ИСТОРИЯ РАСКОЛА', w / 2, h / 2 + 2, 44, w * 0.52, { color: gold })
    } else {
      ctx.strokeRect(14, 14, w - 28, h - 28)
      ctx.strokeRect(22, 22, w - 44, h - 44)
      fitText(ctx, 'ИСТОРИЯ', w / 2, h * 0.4, 34, w - 60, { color: gold })
      fitText(ctx, 'РАСКОЛА', w / 2, h * 0.52, 34, w - 60, { color: gold })
      ctx.beginPath()
      ctx.arc(w / 2, h * 0.7, 16, 0, 7)
      ctx.stroke()
    }
    speckle(ctx, w, h, rnd, 1500, 0.12)
  }
  const tex = canvasTex('vos-raskol-' + (spine ? 's' : 'f'), spine ? 360 : 256, spine ? 128 : 360, (ctx, w, h) => draw(ctx, w, h))
  onFont(tex, draw)
  return tex
}

/** Брошюрка «Русский в Италии»: «на обложке которой отпечатан был курящийся Везувий». */
function italyTex(): THREE.CanvasTexture {
  const draw = (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    const rnd = prng(79)
    ctx.fillStyle = '#e6dcc2'
    ctx.fillRect(0, 0, w, h)
    fitText(ctx, 'РУССКИЙ', w / 2, 40, 32, w - 50, { color: INK })
    fitText(ctx, 'В ИТАЛИИ', w / 2, 76, 32, w - 50, { color: INK })
    ctx.fillStyle = 'rgba(125,148,166,0.6)'
    ctx.fillRect(22, 278, w - 44, 50)
    ctx.strokeStyle = INK
    ctx.lineWidth = 1
    for (let y = 286; y < 326; y += 7) {
      ctx.beginPath()
      ctx.moveTo(30, y)
      for (let x = 30; x < w - 30; x += 12) ctx.quadraticCurveTo(x + 3, y - 2, x + 6, y)
      ctx.stroke()
    }
    // Везувий и дым
    ctx.fillStyle = '#8a6a4a'
    ctx.beginPath()
    ctx.moveTo(24, 280)
    ctx.lineTo(108, 178)
    ctx.lineTo(150, 178)
    ctx.lineTo(w - 24, 280)
    ctx.closePath()
    ctx.fill()
    ctx.lineWidth = 2
    ctx.stroke()
    ctx.fillStyle = '#d2482c'
    ctx.beginPath()
    ctx.ellipse(129, 179, 20, 5, 0, 0, 7)
    ctx.fill()
    for (let i = 0; i < 9; i++) {
      ctx.fillStyle = `rgba(110,104,96,${0.55 - i * 0.04})`
      ctx.strokeStyle = 'rgba(29,24,19,0.5)'
      ctx.beginPath()
      ctx.arc(129 + i * 10 + Math.sin(i) * 6, 166 - i * 12, 12 + i * 3, 0, 7)
      ctx.fill()
      ctx.stroke()
    }
    ctx.lineWidth = 2
    ctx.strokeRect(14, 100, w - 28, 236)
    stains(ctx, w, h, rnd, 6, 0.14, 0.4)
    speckle(ctx, w, h, rnd, 1000, 0.1)
  }
  const tex = canvasTex('vos-italy', 256, 360, (ctx, w, h) => draw(ctx, w, h))
  onFont(tex, draw)
  return tex
}

/** Крышка конфетной коробки: цветочная рамка, букет роз в овале. */
function candyTex(): THREE.CanvasTexture {
  return canvasTex('vos-candy', 256, 176, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#d9cfa6'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = '#6a7a46'
    ctx.lineWidth = 6
    ctx.strokeRect(8, 8, w - 16, h - 16)
    ctx.fillStyle = '#e9e1c6'
    ctx.beginPath()
    ctx.ellipse(w / 2, h / 2, 82, 56, 0, 0, 7)
    ctx.fill()
    ctx.strokeStyle = '#a8862e'
    ctx.lineWidth = 4
    ctx.stroke()
    for (const [x, y, r] of [
      [w / 2, h / 2, 16],
      [w / 2 - 26, h / 2 + 8, 12],
      [w / 2 + 26, h / 2 + 6, 12],
      [w / 2 - 10, h / 2 - 20, 10],
      [w / 2 + 14, h / 2 - 18, 9],
    ] as const) {
      ctx.fillStyle = '#4d7a52'
      ctx.beginPath()
      ctx.ellipse(x + r, y + r * 0.5, r * 0.9, r * 0.4, 0.5, 0, 7)
      ctx.fill()
      ctx.fillStyle = '#c8321f'
      ctx.beginPath()
      ctx.arc(x, y, r, 0, 7)
      ctx.fill()
      ctx.fillStyle = '#e2705a'
      ctx.beginPath()
      ctx.arc(x - r * 0.2, y - r * 0.2, r * 0.45, 0, 7)
      ctx.fill()
    }
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2
      ctx.fillStyle = i % 2 ? '#c8321f' : '#6a7a46'
      ctx.beginPath()
      ctx.arc(w / 2 + Math.cos(a) * 108, h / 2 + Math.sin(a) * 72, 4, 0, 7)
      ctx.fill()
    }
    speckle(ctx, w, h, rnd, 700, 0.1)
  })
}

/** Казначейский билет: трёхрублёвка (зеленоватая) и пятирублёвка (синеватая). */
function billTex(n: 3 | 5): THREE.CanvasTexture {
  return canvasTex('vos-bill-' + n, 160, 80, (ctx, w, h, rnd) => {
    ctx.fillStyle = n === 3 ? '#a9b892' : '#93a3b4'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = n === 3 ? 'rgba(40,70,40,0.6)' : 'rgba(40,50,90,0.6)'
    ctx.lineWidth = 1
    for (let y = 6; y < h; y += 5) {
      ctx.beginPath()
      for (let x = 0; x <= w; x += 4) ctx.lineTo(x, y + Math.sin(x * 0.2 + y) * 2)
      ctx.stroke()
    }
    ctx.lineWidth = 3
    ctx.strokeRect(5, 5, w - 10, h - 10)
    ctx.fillStyle = '#e8e4d4'
    ctx.beginPath()
    ctx.ellipse(32, h / 2, 20, 24, 0, 0, 7)
    ctx.fill()
    ctx.fillStyle = n === 3 ? '#2e4a2c' : '#2a3a62'
    ctx.font = `700 36px ${SERIF}`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(String(n), 32, h / 2 + 2)
    ctx.font = `700 15px ${SERIF}`
    ctx.fillText(n === 3 ? 'ТРИ РУБЛЯ' : 'ПЯТЬ РУБЛЕЙ', 104, h / 2)
    speckle(ctx, w, h, rnd, 400, 0.12)
  })
}

/** Плетёное сиденье венского стула. */
function caneTex(): THREE.CanvasTexture {
  return canvasTex('vos-cane', 128, 128, (ctx, w, h) => {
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

// ───────────── зеркало с отражением ─────────────

/**
 * Стекло, в котором отражается комната. За стеклом стоит «портальная» камера — зеркальный двойник
 * камеры зрителя; её кадр обрезан ровно по раме, так что отражение ложится на стекло в полном
 * разрешении, а всё, что за стеной, отсекает ближняя плоскость (она и есть стекло).
 * Отражение рисуется прямо внутри основного кадра — значит, оно проходит ту же «печать» плёнки.
 */
function mirrorGlass(k: Kit, w: number, h: number, x: number, y: number, z: number): THREE.Mesh {
  const rw = Math.round(560 * Math.min(1, w / h))
  const rh = Math.round(560 * Math.min(1, h / w))
  const rt = new THREE.WebGLRenderTarget(rw, rh, { samples: 4, type: THREE.UnsignedByteType, depthBuffer: true })
  rt.texture.colorSpace = THREE.SRGBColorSpace
  const mat = new THREE.ShaderMaterial({
    uniforms: { tMirror: { value: rt.texture }, tDirt: { value: dirtTex() }, tint: { value: new THREE.Color('#dad6ca') } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `uniform sampler2D tMirror; uniform sampler2D tDirt; uniform vec3 tint; varying vec2 vUv;
      void main(){
        vec3 c = texture2D(tMirror, vec2(1.0 - vUv.x, vUv.y)).rgb;
        vec3 d = texture2D(tDirt, vUv).rgb;
        gl_FragColor = vec4(c * tint * d + vec3(0.012, 0.013, 0.012), 1.0);
        #include <colorspace_fragment>
      }`,
  })
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat)
  mesh.position.set(x, y, z)
  mesh.castShadow = false
  mesh.receiveShadow = false
  k.root.add(mesh)
  const cam = new THREE.PerspectiveCamera()
  cam.layers.enable(REFL)
  const cp = new THREE.Vector3()
  let busy = false
  mesh.onBeforeRender = (renderer, scene, camera) => {
    if (busy) return
    camera.getWorldPosition(cp)
    const D = cp.z - z
    if (D < 0.05) return
    // двойник камеры — за стеклом, смотрит в комнату (+Z); «вправо» у него — это −X мира
    cam.position.set(cp.x, cp.y, z - D)
    cam.rotation.set(0, Math.PI, 0)
    cam.updateMatrixWorld()
    const n = D - 0.004
    const q = n / D
    cam.projectionMatrix.makePerspective((cp.x - x - w / 2) * q, (cp.x - x + w / 2) * q, (y + h / 2 - cp.y) * q, (y - h / 2 - cp.y) * q, n, 120)
    cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert()
    busy = true
    mesh.visible = false
    const prev = renderer.getRenderTarget()
    const shadows = renderer.shadowMap.autoUpdate
    renderer.shadowMap.autoUpdate = false
    renderer.setRenderTarget(rt)
    renderer.render(scene, cam)
    renderer.setRenderTarget(prev)
    renderer.shadowMap.autoUpdate = shadows
    mesh.visible = true
    busy = false
  }
  return mesh
}

// ───────────── дом в разрезе ─────────────

function shell(k: Kit): void {
  const g = k.group()
  const logT = planks('#5f4630', { dir: 'h', n: 11, worn: 0.9, key: 'vos-logs' })
  const logs = k.tex(logT, [1.7, 1.7], { rough: 1 })
  const wpD = k.tex(wallpaper('#bcaa88', '#b09d7a', '#8a7553'), [0.6, 0.6], { rough: 0.95 })
  const wpB = k.tex(bedPaperTex(), [0.42, 0.42], { rough: 0.95 })
  const W = X1 + T - OUT
  // задняя стена: сруб с двумя окнами, изнутри — обои столовой и спальни
  const holes = [rect(WIN_D.x0 - OUT, WIN_D.y0, WIN_D.x1 - WIN_D.x0, WIN_D.y1 - WIN_D.y0), rect(WIN_B.x0 - OUT, WIN_B.y0, WIN_B.x1 - WIN_B.x0, WIN_B.y1 - WIN_B.y0)]
  k.extrude(rect(0, 0, W, H + CEIL_T), T, logs, OUT, 0, ZB, { parent: g, holes })
  k.extrude(rect(0, 0, XA - X0, H), 0.006, wpD, X0, 0, ZB + 0.006, { parent: g, holes: [rect(WIN_D.x0 - X0, WIN_D.y0, WIN_D.x1 - WIN_D.x0, WIN_D.y1 - WIN_D.y0)], cast: false })
  k.extrude(rect(0, 0, X1 - XB, H), 0.006, wpB, XB, 0, ZB + 0.006, { parent: g, holes: [rect(WIN_B.x0 - XB, WIN_B.y0, WIN_B.x1 - WIN_B.x0, WIN_B.y1 - WIN_B.y0)], cast: false })
  // левая стена — с дверью в сени; правая — глухая
  const edoor: [number, number, number, number] = [ZF - EDOOR.z1, 0, EDOOR.z1 - EDOOR.z0, EDOOR.h]
  wall(k, ZF - ZB + T, H + CEIL_T, logs, X0, 0, ZF, [edoor], { parent: g, thick: T, ry: 90 })
  wall(k, ZF - ZB, H, wpD, X0 + 0.006, 0, ZF, [edoor], { parent: g, thick: 0.006, ry: 90, cast: false })
  wall(k, ZF - ZB + T, H + CEIL_T, logs, X1, 0, ZB - T, [], { parent: g, thick: T, ry: -90 })
  k.plane(ZF - ZB, H, k.texN(bedPaperTex(), (ZF - ZB) / 0.42, H / 0.42, { rough: 0.95 }), X1 - 0.004, H / 2, (ZF + ZB) / 2, { parent: g, ry: -90 })
  // перегородка с дверью спальни
  const bdoor: [number, number, number, number] = [ZF - BDOOR.z1, 0, BDOOR.z1 - BDOOR.z0, BDOOR.h]
  wall(k, ZF - ZB, H, k.mat('#d8cfbb', { rough: 1 }), XB, 0, ZF, [bdoor], { parent: g, thick: TI, ry: 90 })
  wall(k, ZF - ZB, H, wpD, XA, 0, ZF, [bdoor], { parent: g, thick: 0.006, ry: 90, cast: false })
  wall(k, ZF - ZB, H, wpB, XB + 0.006, 0, ZF, [bdoor], { parent: g, thick: 0.006, ry: 90, cast: false })
  // пол и потолок
  k.box(W, 0.08, ZF - ZB + T, k.texN(floorTex(), W / 1.05, (ZF - ZB + T) / 1.05, { rough: 0.78 }), (OUT + X1 + T) / 2, -0.08, (ZF + ZB - T) / 2, { parent: g })
  k.box(W, CEIL_T, ZF - ZB + T, k.texN(plaster('#e3dccb', { worn: 0.35, key: 'vos-ceil' }), 4, 2, { rough: 1 }), (OUT + X1 + T) / 2, H, (ZF + ZB - T) / 2, { parent: g })
  // плинтусы и карнизы
  const base = k.mat('#3e2c20', { rough: 0.7 })
  const corn = k.mat('#e0d8c6', { rough: 0.9 })
  const alongX = (x0: number, x1: number, z: number, y: number, hh: number, m: THREE.Material, d = 0.025) => k.box(x1 - x0, hh, d, m, (x0 + x1) / 2, y, z, { parent: g })
  const alongZ = (z0: number, z1: number, x: number, y: number, hh: number, m: THREE.Material, d = 0.025) => k.box(d, hh, z1 - z0, m, x, y, (z0 + z1) / 2, { parent: g })
  alongX(X0, XA, ZB + 0.012, 0, 0.11, base)
  alongX(XB, X1, ZB + 0.012, 0, 0.11, base)
  alongZ(ZB, EDOOR.z0 - 0.09, X0 + 0.012, 0, 0.11, base)
  alongZ(EDOOR.z1 + 0.09, ZF, X0 + 0.012, 0, 0.11, base)
  alongZ(ZB, BDOOR.z0 - 0.09, XA - 0.012, 0, 0.11, base)
  alongZ(BDOOR.z1 + 0.09, ZF, XA - 0.012, 0, 0.11, base)
  alongZ(ZB, BDOOR.z0 - 0.09, XB + 0.012, 0, 0.11, base)
  alongZ(BDOOR.z1 + 0.09, ZF, XB + 0.012, 0, 0.11, base)
  alongZ(ZB, ZF, X1 - 0.012, 0, 0.11, base)
  alongX(X0, XA, ZB + 0.03, H - 0.07, 0.07, corn, 0.06)
  alongX(XB, X1, ZB + 0.03, H - 0.07, 0.07, corn, 0.06)
  alongZ(ZB, ZF, X0 + 0.03, H - 0.07, 0.07, corn, 0.06)
  alongZ(ZB, ZF, XA - 0.03, H - 0.07, 0.07, corn, 0.06)
  alongZ(ZB, ZF, XB + 0.03, H - 0.07, 0.07, corn, 0.06)
  alongZ(ZB, ZF, X1 - 0.03, H - 0.07, 0.07, corn, 0.06)
  // срез стен и перекрытий — как на архитектурном разрезе
  const sec = k.mat('#3b3027', { rough: 1 })
  k.box(W, CEIL_T, 0.012, sec, (OUT + X1 + T) / 2, H, ZF + 0.006, { parent: g })
  k.box(W, 0.08, 0.012, sec, (OUT + X1 + T) / 2, -0.08, ZF + 0.006, { parent: g })
  k.box(T, H + CEIL_T, 0.012, sec, X0 - T / 2, 0, ZF + 0.006, { parent: g })
  k.box(T, H + CEIL_T, 0.012, sec, X1 + T / 2, 0, ZF + 0.006, { parent: g })
  k.box(TI, H, 0.012, sec, XI, 0, ZF + 0.006, { parent: g })
  // половики
  k.box(1.9, 0.006, 0.62, k.texN(rugTex(), 1, 1, { rough: 1 }), -2.05, 0, 0.12, { parent: g, cast: false })
  k.box(1.4, 0.006, 0.56, k.texN(rugTex(), 1, 1, { rough: 1 }), 1.02, 0, -1.25, { parent: g, cast: false })
  k.bake(g)
  // «четвёртая стена» спальни — её видит только зеркало (зритель смотрит сквозь неё)
  const fw = k.plane(X1 - XB, H, k.texN(bedPaperTex(), (X1 - XB) / 0.42, H / 0.42, { rough: 0.95 }), (XB + X1) / 2, H / 2, ZF - 0.02, { ry: 180 })
  fw.layers.set(REFL)
  const fb = k.box(X1 - XB, 0.11, 0.025, base, (XB + X1) / 2, 0, ZF - 0.035, { cast: false })
  fb.layers.set(REFL)
}

/** Чердак под тёсовой крышей: стропила, затяжка, труба с боровом, клетки от кроликов, веники. */
function attic(k: Kit): void {
  const g = k.group()
  const Y = H + CEIL_T
  const x0 = OUT - 0.35
  const x1 = X1 + T + 0.35
  const cx = (x0 + x1) / 2
  const span = (x1 - x0) / 2
  const rise = 2.15
  const len = Math.hypot(span, rise)
  const ang = Math.atan2(rise, span) / D2R
  const zb = ZB - T - 0.3
  const depth = ZF - zb
  const zc = (ZF + zb) / 2
  const tes = k.texN(planks('#55463a', { dir: 'v', n: 10, worn: 1, key: 'vos-roof' }), 4, 2, { rough: 1 })
  for (const s of [-1, 1]) k.box(len + 0.12, 0.09, depth, tes, cx + (s * span) / 2, Y + rise / 2 - 0.05, zc, { parent: g, rz: -s * ang })
  // фронтон сзади со слуховым окошком
  const gableTex = k.tex(planks('#6a5642', { dir: 'v', n: 9, worn: 1, key: 'vos-gable' }), [1.4, 2.2], { rough: 1 })
  k.extrude(
    [
      [x0 + 0.05 - cx, 0],
      [x1 - 0.05 - cx, 0],
      [0, rise - 0.02],
    ],
    0.12,
    gableTex,
    cx,
    Y,
    ZB - T,
    { parent: g, holes: [oval(0, 1.0, 0.22, 0.22, 20)] },
  )
  k.plane(X1 + T - OUT, ZF - ZB + T, k.texN(planks('#4e3e2e', { dir: 'h', n: 8, worn: 1, key: 'vos-attic' }), 4, 2, { rough: 1 }), (OUT + X1 + T) / 2, Y + 0.003, (ZF + ZB - T) / 2, { parent: g, rx: -90 })
  // стропильные фермы: стойка и затяжка
  const beam = k.mat('#4a3a2a', { rough: 0.9 })
  for (const z of [-1.6, ZF - 0.08]) {
    k.box(0.12, rise - 0.15, 0.12, beam, cx, Y, z, { parent: g })
    k.box(span * 1.2, 0.1, 0.1, beam, cx, Y + 1.0, z, { parent: g })
  }
  // кирпичная труба: боров от печки в сенях
  const brick = k.mat('#8a4a36', { rough: 1 })
  k.box(0.42, 2.0, 0.42, brick, -3.0, Y, -1.9, { parent: g })
  k.box(0.52, 0.1, 0.52, k.mat('#5a3226', { rough: 1 }), -3.0, Y + 2.0, -1.9, { parent: g })
  k.box(1.2, 0.22, 0.26, k.mat('#5e3a2c', { rough: 1 }), -3.8, Y, -1.9, { parent: g })
  // кроличьи клетки — всё, что осталось от «ушастых существ»
  const wood = k.mat('#6a5440', { rough: 1 })
  const wire = k.mat('#3a3632', { rough: 0.6, metal: 0.5 })
  for (const [hx, hy, hz, hr] of [
    [-1.7, 0, -1.55, 6],
    [-1.66, 0.42, -1.6, -4],
    [-1.0, 0, -1.7, 12],
  ] as const) {
    const cage = k.group(hx, Y + hy, hz, { parent: g, ry: hr })
    k.box(0.62, 0.04, 0.42, wood, 0, 0, 0, { parent: cage })
    k.box(0.62, 0.04, 0.42, wood, 0, 0.36, 0, { parent: cage })
    for (const [px, pz] of [
      [-0.29, -0.19],
      [0.29, -0.19],
      [-0.29, 0.19],
      [0.29, 0.19],
    ] as const)
      k.box(0.04, 0.36, 0.04, wood, px, 0.02, pz, { parent: cage })
    for (let i = -5; i <= 5; i++) k.box(0.006, 0.34, 0.006, wire, i * 0.05, 0.03, 0.2, { parent: cage })
  }
  // веники на затяжке
  for (const bx of [0.7, 0.95, 1.2]) k.cyl(0.02, 0.12, 0.45, k.mat('#5b5236', { rough: 1 }), cx + bx, Y + 0.52, -1.6, { parent: g, seg: 8 })
  // срез ската и затяжки
  const sec = k.mat('#2e261f', { rough: 1 })
  for (const s of [-1, 1]) k.box(len + 0.12, 0.09, 0.012, sec, cx + (s * span) / 2, Y + rise / 2 - 0.05, ZF + 0.006, { parent: g, rz: -s * ang })
  k.bake(g)
  // небо в слуховом окошке
  k.plane(0.5, 0.5, new THREE.MeshBasicMaterial({ color: '#46566c', fog: false }), cx, Y + 1.0, ZB - T - 0.16)
}

/** Под полом: лаги торцами, бутовый фундамент, земля. */
function under(k: Kit): void {
  const g = k.group()
  const wood = k.mat('#3e2e22', { rough: 1 })
  for (let x = OUT + 0.25; x < X1 + T; x += 0.9) k.box(0.14, 0.14, ZF - ZB + T, wood, x, -0.22, (ZF + ZB - T) / 2, { parent: g })
  const stone = k.texN(plaster('#8a8378', { worn: 1, key: 'vos-stone' }), 4, 1, { rough: 1 })
  k.box(0.42, 0.55, ZF - ZB + T, stone, OUT + 0.16, -0.63, (ZF + ZB - T) / 2, { parent: g })
  k.box(0.42, 0.55, ZF - ZB + T, stone, X1 + T - 0.16, -0.63, (ZF + ZB - T) / 2, { parent: g })
  k.box(X1 + T - OUT + 0.2, 0.55, 0.42, stone, (OUT + X1 + T) / 2, -0.63, ZB - T / 2, { parent: g })
  k.box(X1 + T - OUT + 0.2, 0.02, 0.012, k.mat('#2e261f', { rough: 1 }), (OUT + X1 + T) / 2, -0.1, ZF + 0.006, { parent: g })
  k.box(44, 3, 44, k.texN(mud(), 18, 18, { rough: 1 }), -0.5, -3.45, ZF - 4, { parent: g })
  k.bake(g)
}

/** Два окна: двойные рамы, подоконники, кисейные занавески; за ними — сумерки или день. */
function windows(k: Kit): { sky: THREE.MeshBasicMaterial; out: THREE.MeshBasicMaterial; tulle: THREE.MeshStandardMaterial[] } {
  const frame = k.mat('#e4dccb', { rough: 0.8 })
  const gl = glass(k, '#cddcd9', 0.14)
  const tulle: THREE.MeshStandardMaterial[] = []
  for (const Wn of [WIN_D, WIN_B]) {
    const g = k.group()
    const w = Wn.x1 - Wn.x0
    const hh = Wn.y1 - Wn.y0
    const cx = (Wn.x0 + Wn.x1) / 2
    k.box(0.014, hh, T, frame, Wn.x0 + 0.007, Wn.y0, ZB - T / 2, { parent: g })
    k.box(0.014, hh, T, frame, Wn.x1 - 0.007, Wn.y0, ZB - T / 2, { parent: g })
    k.box(w, 0.014, T, frame, cx, Wn.y1 - 0.014, ZB - T / 2, { parent: g })
    for (const [zf, dd] of [
      [ZB - 0.06, 0.05],
      [ZB - 0.16, 0.045],
    ] as const) {
      const b = 0.05
      k.box(w, b, dd, frame, cx, Wn.y0, zf, { parent: g })
      k.box(w, b, dd, frame, cx, Wn.y1 - b, zf, { parent: g })
      k.box(b, hh, dd, frame, Wn.x0 + b / 2, Wn.y0, zf, { parent: g })
      k.box(b, hh, dd, frame, Wn.x1 - b / 2, Wn.y0, zf, { parent: g })
      k.box(0.035, hh, dd * 0.8, frame, cx, Wn.y0, zf, { parent: g })
      k.box(w, 0.035, dd * 0.8, frame, cx, Wn.y0 + hh * 0.62, zf, { parent: g })
    }
    k.box(w + 0.16, 0.035, 0.22, k.mat('#ddd4bf', { rough: 0.8 }), cx, Wn.y0 - 0.035, ZB + 0.06, { parent: g })
    k.bake(g)
    k.plane(w - 0.04, hh - 0.04, gl, cx, (Wn.y0 + Wn.y1) / 2, ZB - 0.07)
    k.plane(w - 0.04, hh - 0.04, gl, cx, (Wn.y0 + Wn.y1) / 2, ZB - 0.17)
    // кисея на шнурке
    const lace = laceMat(false, 2, 5)
    const edge = laceMat(true, 3, 1)
    tulle.push(lace, edge)
    taper(
      k,
      [
        [Wn.x0 - 0.1, Wn.y1 + 0.08, ZB + 0.05],
        [Wn.x1 + 0.1, Wn.y1 + 0.08, ZB + 0.05],
      ],
      0.004,
      k.mat('#3a3028'),
    )
    drape(k, 0.3, hh + 0.08, 3, 0.02, lace, Wn.x0 + 0.06, Wn.y1 + 0.08, ZB + 0.06, { gather: 0.3 })
    drape(k, 0.3, hh + 0.08, 3, 0.02, lace, Wn.x1 - 0.06, Wn.y1 + 0.08, ZB + 0.06, { gather: 0.3 })
    drape(k, w + 0.3, 0.2, 7, 0.012, edge, cx, Wn.y1 + 0.1, ZB + 0.07)
  }
  // герань на подоконнике столовой
  const pot = k.group(WIN_D.x0 + 0.22, WIN_D.y0, ZB + 0.06)
  k.lathe(
    [
      [0.001, 0],
      [0.05, 0],
      [0.066, 0.11],
      [0.074, 0.114],
      [0.074, 0.13],
      [0.06, 0.13],
      [0.001, 0.125],
    ],
    k.mat('#a5583a', { rough: 0.9 }),
    0,
    0,
    0,
    { parent: pot },
  )
  const leaf = k.mat('#4f6b45', { rough: 0.9 })
  for (let i = 0; i < 10; i++) {
    const a = i * 2.4
    k.ball(0.048, leaf, Math.cos(a) * 0.075, 0.17 + (i % 3) * 0.035, Math.sin(a) * 0.05, { parent: pot, scale: [1, 0.42, 1] })
  }
  for (const [fx, fy, fz] of [
    [0.02, 0.32, 0.01],
    [-0.07, 0.28, 0.03],
    [0.08, 0.27, -0.02],
  ]) {
    taper(
      k,
      [
        [fx * 0.4, 0.17, fz * 0.4],
        [fx, fy, fz],
      ],
      0.004,
      leaf,
      { parent: pot },
    )
    for (let j = 0; j < 6; j++) k.ball(0.016, k.mat(RED, { rough: 0.85 }), fx + Math.cos(j * 1.1) * 0.022, fy + Math.sin(j * 1.7) * 0.012, fz + Math.sin(j * 1.1) * 0.02, { parent: pot, seg: 6 })
  }
  k.bake(pot)
  // за окнами: небо и силуэты соседского двора
  // (в пределах силуэта дома и ниже его стрехи — снаружи, на узком экране, этих полотен не видно)
  const sky = new THREE.MeshBasicMaterial({ map: skyTex('evening'), fog: false })
  k.plane(X1 + T - OUT - 0.2, 3.0, sky, (OUT + X1 + T) / 2, 1.3, ZB - T - 0.9, { receive: false })
  const out = new THREE.MeshBasicMaterial({ map: outsideTex('evening'), transparent: true, fog: false, depthWrite: false })
  k.plane(X1 + T - OUT - 0.2, 2.2, out, (OUT + X1 + T) / 2, 1.22, ZB - T - 0.5, { receive: false })
  return { sky, out, tulle }
}

/** Дверь из сеней: наличник, полотно на петлях (открывается в комнату), тёмные сени за ней. */
function entrance(k: Kit): THREE.Group {
  const g = k.group()
  const jamb = k.mat('#4f3a28', { rough: 0.8 })
  const zc = (EDOOR.z0 + EDOOR.z1) / 2
  const dw = EDOOR.z1 - EDOOR.z0
  k.box(0.03, EDOOR.h + 0.09, 0.09, jamb, X0 + 0.015, 0, EDOOR.z0 - 0.045, { parent: g })
  k.box(0.03, EDOOR.h + 0.09, 0.09, jamb, X0 + 0.015, 0, EDOOR.z1 + 0.045, { parent: g })
  k.box(0.035, 0.1, dw + 0.27, jamb, X0 + 0.017, EDOOR.h, zc, { parent: g })
  k.box(T, EDOOR.h, 0.02, jamb, X0 - T / 2, 0, EDOOR.z0 + 0.01, { parent: g })
  k.box(T, EDOOR.h, 0.02, jamb, X0 - T / 2, 0, EDOOR.z1 - 0.01, { parent: g })
  k.box(T, 0.02, dw, jamb, X0 - T / 2, EDOOR.h - 0.02, zc, { parent: g })
  k.box(T + 0.04, 0.035, dw, k.mat('#3a2a1e', { rough: 0.8 }), X0 - T / 2, 0, zc, { parent: g })
  // сени: дощатый чулан, в нём темно
  const boards = k.texN(planks('#4a3a2c', { dir: 'v', n: 8, worn: 1, key: 'vos-seni' }), 2, 1, { rough: 1 })
  const sx0 = OUT - 1.8
  const sz0 = EDOOR.z0 - 0.7
  const sz1 = EDOOR.z1 + 0.6
  k.box(1.8, 0.06, sz1 - sz0, boards, (sx0 + OUT) / 2, -0.06, (sz0 + sz1) / 2, { parent: g })
  k.box(1.8, 0.1, sz1 - sz0, boards, (sx0 + OUT) / 2, H, (sz0 + sz1) / 2, { parent: g })
  k.box(0.1, H, sz1 - sz0, boards, sx0, 0, (sz0 + sz1) / 2, { parent: g })
  k.box(1.8, H, 0.1, boards, (sx0 + OUT) / 2, 0, sz0, { parent: g })
  k.box(1.8, H, 0.1, boards, (sx0 + OUT) / 2, 0, sz1, { parent: g })
  k.bake(g)
  // полотно
  const pivot = k.group(X0 + 0.026, 0.012, EDOOR.z0 + 0.02)
  const lw = dw - 0.04
  const lm = k.mat('#6a4a32', { rough: 0.7 })
  const lp = k.mat('#5c3f2a', { rough: 0.7 })
  k.box(0.045, EDOOR.h - 0.03, lw, lm, 0, 0, lw / 2, { parent: pivot })
  for (const sx of [-1, 1])
    for (const [py, ph] of [
      [0.14, 0.78],
      [1.06, 0.8],
    ] as const)
      k.box(0.012, ph, lw - 0.2, lp, sx * 0.026, py, lw / 2, { parent: pivot })
  const brass = k.mat('#b8954a', { rough: 0.35, metal: 0.8 })
  for (const sx of [-1, 1]) k.ball(0.022, brass, sx * 0.04, 1.0, lw - 0.08, { parent: pivot })
  k.box(0.02, 0.06, 0.12, k.mat('#2a2622', { rough: 0.6, metal: 0.5 }), 0.03, 1.08, lw - 0.1, { parent: pivot })
  return pivot
}

/** Дверь спальни: наличники с обеих сторон перегородки; полотно на петлях у задней стороны, открывается в спальню. */
function bedDoor(k: Kit): THREE.Group {
  const g = k.group()
  const paint = k.mat('#d5cbb4', { rough: 0.75 })
  const zc = (BDOOR.z0 + BDOOR.z1) / 2
  const dw = BDOOR.z1 - BDOOR.z0
  for (const [x, s] of [
    [XA - 0.015, -1],
    [XB + 0.015, 1],
  ] as const) {
    k.box(0.03, BDOOR.h + 0.08, 0.08, paint, x, 0, BDOOR.z0 - 0.04, { parent: g })
    k.box(0.03, BDOOR.h + 0.08, 0.08, paint, x, 0, BDOOR.z1 + 0.04, { parent: g })
    k.box(0.035, 0.1, dw + 0.24, paint, x + s * 0.002, BDOOR.h, zc, { parent: g })
  }
  const rev = k.mat('#cfc6b0', { rough: 0.9 })
  k.box(TI, BDOOR.h, 0.02, rev, XI, 0, BDOOR.z0 + 0.01, { parent: g })
  k.box(TI, BDOOR.h, 0.02, rev, XI, 0, BDOOR.z1 - 0.01, { parent: g })
  k.box(TI, 0.02, dw, rev, XI, BDOOR.h - 0.02, zc, { parent: g })
  k.box(TI + 0.02, 0.02, dw, k.mat('#3a2a1e', { rough: 0.8 }), XI, 0, zc, { parent: g })
  k.bake(g)
  const pivot = k.group(XB - 0.02, 0.01, BDOOR.z0 + 0.02)
  const lw = dw - 0.035
  k.box(0.04, BDOOR.h - 0.025, lw, paint, 0, 0, lw / 2, { parent: pivot })
  const panel = k.mat('#cbc0a6', { rough: 0.8 })
  for (const sx of [-1, 1])
    for (const [py, ph] of [
      [0.12, 0.78],
      [1.04, 0.8],
    ] as const)
      k.box(0.012, ph, lw - 0.2, panel, sx * 0.024, py, lw / 2, { parent: pivot })
  const brass = k.mat('#b8954a', { rough: 0.35, metal: 0.8 })
  for (const sx of [-1, 1]) k.ball(0.024, brass, sx * 0.042, 1.0, lw - 0.07, { parent: pivot })
  for (const hy of [0.22, 1.78]) k.box(0.05, 0.09, 0.02, k.mat('#2a2622', { rough: 0.6, metal: 0.5 }), 0, hy, 0.0, { parent: pivot })
  return pivot
}

interface Hanger {
  hat: THREE.Object3D
  cassock: THREE.Object3D
  kerchief: THREE.Object3D
}

/** Вешалка у входа: доска с колышками; шляпа, «теплая, на ватине, ряса», платок матушки. */
function hanger(k: Kit): Hanger {
  const g = k.group()
  const wood = k.mat('#4a3424', { rough: 0.8 })
  const xw = X0 + 0.006
  k.box(0.025, 0.09, HANG.z1 - HANG.z0, wood, xw + 0.012, HANG.y, (HANG.z0 + HANG.z1) / 2, { parent: g })
  const pegs = [-0.74, -0.52, -0.3]
  for (const z of pegs) k.cyl(0.012, 0.014, 0.1, wood, xw + 0.03, HANG.y + 0.045, z, { parent: g, rz: -80 })
  k.bake(g)
  const cl = k.texN(cloth('#25201d', 'vos-cassock'), 2, 3, { rough: 1 })
  // ряса на ватине: толстая, висит на колышке за ворот, рукава вдоль пол
  const cassock = k.group(xw + 0.1, 0, -0.5)
  const body = k.lathe(
    [
      [0.001, HANG.y + 0.02],
      [0.07, HANG.y + 0.01],
      [0.16, HANG.y - 0.12],
      [0.19, HANG.y - 0.4],
      [0.21, HANG.y - 0.8],
      [0.25, HANG.y - 1.25],
      [0.001, HANG.y - 1.25],
    ],
    cl,
    0,
    0,
    0,
    { parent: cassock },
  )
  body.scale.set(0.42, 1, 1)
  for (const s of [-1, 1]) {
    const sl = k.cyl(0.06, 0.075, 0.62, cl, 0.02, HANG.y - 0.78, s * 0.2, { parent: cassock, rx: s * -4 })
    sl.scale.set(0.8, 1, 1)
  }
  for (let i = 0; i < 5; i++) k.ball(0.008, k.mat('#141110', { rough: 0.6 }), 0.088, HANG.y - 0.16 - i * 0.14, -0.012 * i, { parent: cassock })
  // широкополая шляпа: тульей в комнату, полями к стене
  const hat = k.group(xw + 0.07, HANG.y + 0.1, -0.27, { rz: -84 })
  const felt = k.mat('#1a1716', { rough: 0.95 })
  k.cyl(0.19, 0.19, 0.012, felt, 0, 0, 0, { parent: hat, seg: 28 })
  k.lathe(
    [
      [0.09, 0],
      [0.092, 0.03],
      [0.084, 0.07],
      [0.05, 0.095],
      [0.001, 0.1],
    ],
    felt,
    0,
    0.006,
    0,
    { parent: hat },
  )
  k.cyl(0.092, 0.092, 0.025, k.mat('#0f0d0c', { rough: 1 }), 0, 0.01, 0, { parent: hat, seg: 22 })
  // платок матушки — до поры висит у двери
  const kerchief = k.group(xw + 0.05, HANG.y + 0.05, -0.74, { ry: 58 })
  const kg = new THREE.PlaneGeometry(0.3, 0.46, 10, 8)
  const kp = kg.attributes.position
  for (let i = 0; i < kp.count; i++) {
    const x = kp.getX(i)
    const y = kp.getY(i)
    const down = (0.23 - y) / 0.46
    // сложен треугольником, к концу сходится; складки идут вниз от колышка
    kp.setXYZ(i, x * (1 - 0.82 * down), y - 0.23, Math.sin(x * 30) * 0.018 * down + Math.cos(x * 12) * 0.02)
  }
  kg.computeVertexNormals()
  add(kg, k.mat('#ffffff', { map: cloth('#7a6450', 'vos-kerchief'), rough: 1, side: THREE.DoubleSide }), kerchief, 0, 0, 0)
  k.ball(0.03, k.mat('#6e5a48', { rough: 1 }), 0, -0.005, 0.005, { parent: kerchief, scale: [1.6, 0.8, 1] })
  return { hat, cassock, kerchief }
}

/** Божница в углу столовой: полочка, киот с Казанской, рушник с красной вышивкой, лампадка. */
function iconCorner(k: Kit): THREE.Object3D {
  const g = k.group()
  const wood = k.mat('#3e2618', { rough: 0.55 })
  const gilt = k.mat('#c4a050', { rough: 0.3, metal: 0.8 })
  const cx = XA - 0.02
  const cz = ZB + 0.02
  const sy = 1.86
  k.extrude(
    [
      [0, 0],
      [0.42, 0],
      [0, 0.42],
    ],
    0.03,
    wood,
    cx,
    sy,
    cz,
    { parent: g, rx: 90, ry: 180 },
  )
  const kiot = k.group(cx - 0.16, sy, cz + 0.16, { parent: g, ry: -45 })
  k.box(0.3, 0.38, 0.08, wood, 0, 0, -0.02, { parent: kiot })
  k.extrude(
    [
      [-0.16, 0],
      [0.16, 0],
      [0.12, 0.03],
      [0, 0.05],
      [-0.12, 0.03],
    ],
    0.09,
    wood,
    0,
    0.38,
    0.025,
    { parent: kiot },
  )
  k.box(0.32, 0.016, 0.1, gilt, 0, 0.38, -0.02, { parent: kiot })
  k.plane(0.22, 0.28, pic(k, iconTex(), 0.32, 0.35), 0, 0.2, 0.024, { parent: kiot })
  k.bake(g)
  k.plane(0.26, 0.33, glass(k, '#e8eef0', 0.1), 0, 0.2, 0.03, { parent: kiot })
  const towel = k.mat('#ffffff', { map: towelTex(), rough: 0.95, side: THREE.DoubleSide })
  k.box(0.38, 0.006, 0.12, k.mat('#ece6d8', { rough: 0.95 }), 0, 0.432, -0.02, { parent: kiot })
  for (const s of [-1, 1]) {
    const geo = new THREE.PlaneGeometry(0.09, 0.5, 1, 8)
    const pos = geo.attributes.position
    for (let i = 0; i < pos.count; i++) pos.setZ(i, Math.sin((pos.getY(i) + 0.25) * 9) * 0.006)
    geo.computeVertexNormals()
    add(geo, towel, kiot, s * 0.19, 0.18, 0.03, [0, s * 8, 0], false)
  }
  // лампадка красного стекла на цепочках
  const lamp = k.group(cx - 0.28, sy - 0.18, cz + 0.28)
  const red = k.glow('#c92c1c', 0.92)
  k.lathe(
    [
      [0, 0],
      [0.016, 0.004],
      [0.031, 0.028],
      [0.033, 0.05],
      [0.029, 0.06],
      [0, 0.06],
    ],
    red,
    0,
    0,
    0,
    { parent: lamp, cast: false },
  )
  ring(0.033, 0.004, gilt, lamp, 0, 0.056, 0, [90, 0, 0])
  k.cyl(0.011, 0.02, 0.028, gilt, 0, -0.024, 0, { parent: lamp })
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2
    k.tube(
      [
        [Math.cos(a) * 0.031, 0.058, Math.sin(a) * 0.031],
        [0, 0.19, 0],
      ],
      0.0012,
      gilt,
      { parent: lamp, cast: false },
    )
  }
  k.tube(
    [
      [0, 0.19, 0],
      [0.06, 0.2, -0.06],
      [0.13, 0.2, -0.13],
    ],
    0.0015,
    gilt,
    { parent: lamp, cast: false },
  )
  const fl = k.ball(0.007, k.glow('#ffd27a'), 0, 0.068, 0, { parent: lamp, scale: [0.8, 1.6, 0.8], cast: false })
  halo('#ff7a40', 0.18, 0.55, lamp, [0, 0.05, 0])
  return fl
}

/** Буфет: внизу — шкафчик с ящиками, наверху — горка за стеклом с тарелками; на нём самовар. */
function sideboard(k: Kit): void {
  const g = k.group()
  const wood = k.mat('#4a2e1e', { rough: 0.55 })
  const dark = k.mat('#2e1a10', { rough: 0.6 })
  const { x, w, d, h } = SIDE
  const z0 = ZB
  k.box(w, 0.08, d, dark, x, 0, z0 + d / 2, { parent: g })
  k.box(w - 0.02, h - 0.08, d, wood, x, 0.08, z0 + d / 2, { parent: g })
  k.box(w + 0.04, 0.035, d + 0.04, wood, x, h, z0 + d / 2 + 0.01, { parent: g })
  const front = k.mat('#5a3824', { rough: 0.5 })
  const brass = k.mat('#c09a4c', { rough: 0.3, metal: 0.85 })
  for (const s of [-1, 1]) {
    k.box(w / 2 - 0.05, 0.5, 0.012, front, x + (s * w) / 4, 0.14, z0 + d + 0.004, { parent: g })
    k.ball(0.012, brass, x + s * 0.06, 0.42, z0 + d + 0.016, { parent: g })
  }
  k.box(w - 0.06, 0.14, 0.012, front, x, 0.68, z0 + d + 0.004, { parent: g })
  k.ball(0.012, brass, x, 0.75, z0 + d + 0.016, { parent: g })
  // горка
  const ud = 0.3
  k.box(w - 0.08, 0.04, ud, wood, x, h + 0.035, z0 + ud / 2, { parent: g })
  k.box(0.04, 0.86, ud, wood, x - w / 2 + 0.06, h + 0.075, z0 + ud / 2, { parent: g })
  k.box(0.04, 0.86, ud, wood, x + w / 2 - 0.06, h + 0.075, z0 + ud / 2, { parent: g })
  k.box(0.03, 0.86, 0.03, wood, x, h + 0.075, z0 + ud - 0.015, { parent: g })
  k.box(w - 0.04, 0.06, ud + 0.04, wood, x, h + 0.93, z0 + ud / 2 + 0.01, { parent: g })
  k.extrude(
    [
      [-w / 2 + 0.02, 0],
      [w / 2 - 0.02, 0],
      [w / 2 - 0.12, 0.1],
      [0, 0.14],
      [-w / 2 + 0.12, 0.1],
    ],
    0.03,
    wood,
    x,
    h + 0.99,
    z0 + ud + 0.02,
    { parent: g },
  )
  k.box(w - 0.12, 0.016, ud - 0.04, wood, x, h + 0.45, z0 + ud / 2, { parent: g })
  // посуда в горке
  const china = k.mat('#ece8de', { rough: 0.3 })
  for (let i = 0; i < 3; i++) k.cyl(0.07, 0.07, 0.012, china, x - 0.34 + i * 0.15, h + 0.12, z0 + 0.07, { parent: g, rx: 76, seg: 18 })
  for (let i = 0; i < 4; i++) k.cyl(0.03, 0.024, 0.06, china, x + 0.12 + i * 0.08, h + 0.465, z0 + 0.12, { parent: g, seg: 12 })
  for (let i = 0; i < 4; i++) k.cyl(0.06, 0.06, 0.01, china, x + 0.22, h + 0.08 + i * 0.012, z0 + 0.14, { parent: g, seg: 18 })
  k.bake(g)
  const gl = glass(k, '#c9d6d2', 0.26)
  k.plane(w / 2 - 0.09, 0.82, gl, x - w / 4 + 0.01, h + 0.48, z0 + ud + 0.002)
  k.plane(w / 2 - 0.09, 0.82, gl, x + w / 4 - 0.01, h + 0.48, z0 + ud + 0.002)
  // самовар на подносе
  const sv = k.group(x + 0.26, h + 0.035, z0 + 0.34)
  const sb = k.mat('#b98a3e', { rough: 0.25, metal: 0.85 })
  k.cyl(0.11, 0.12, 0.012, k.mat('#6a4a2a', { rough: 0.4, metal: 0.4 }), 0, 0, 0, { parent: sv, seg: 20 })
  k.lathe(
    [
      [0.001, 0.012],
      [0.05, 0.012],
      [0.04, 0.05],
      [0.07, 0.07],
      [0.095, 0.13],
      [0.1, 0.2],
      [0.085, 0.27],
      [0.05, 0.29],
      [0.04, 0.31],
      [0.001, 0.31],
    ],
    sb,
    0,
    0,
    0,
    { parent: sv },
  )
  k.cyl(0.026, 0.03, 0.08, sb, 0, 0.31, 0, { parent: sv })
  k.lathe(
    [
      [0.001, 0.39],
      [0.05, 0.39],
      [0.052, 0.42],
      [0.03, 0.47],
      [0.001, 0.48],
    ],
    k.mat('#ece6d8', { rough: 0.3 }),
    0,
    0,
    0,
    { parent: sv },
  )
  for (const s of [-1, 1]) ring(0.035, 0.006, k.mat('#2a2018', { rough: 0.6 }), sv, s * 0.11, 0.22, 0, [0, 90, 0], Math.PI)
  k.box(0.012, 0.012, 0.07, sb, 0, 0.1, 0.09, { parent: sv })
  k.bake(sv)
}

/** Венский стул: кольцо сиденья с плетёнкой, гнутая спинка. */
function chair(k: Kit, x: number, z: number, ry: number, parent?: THREE.Object3D): THREE.Group {
  const g = k.group(x, 0, z, { ry, parent })
  const wood = k.mat('#3a2416', { rough: 0.45 })
  ring(0.2, 0.018, wood, g, 0, 0.445, 0, [90, 0, 0])
  k.cyl(0.198, 0.198, 0.012, k.texN(caneTex(), 3, 3, { rough: 0.9 }), 0, 0.438, 0, { parent: g, seg: 28 })
  ring(0.19, 0.009, wood, g, 0, 0.18, 0.005, [90, 0, 0])
  for (const s of [-1, 1])
    k.tube(
      [
        [s * 0.145, 0.44, 0.13],
        [s * 0.155, 0.22, 0.15],
        [s * 0.17, 0.0, 0.17],
      ],
      0.016,
      wood,
      { parent: g },
    )
  k.tube(
    [
      [-0.17, 0, -0.2],
      [-0.155, 0.28, -0.16],
      [-0.15, 0.45, -0.15],
      [-0.155, 0.64, -0.19],
      [-0.13, 0.84, -0.22],
      [0, 0.92, -0.235],
      [0.13, 0.84, -0.22],
      [0.155, 0.64, -0.19],
      [0.15, 0.45, -0.15],
      [0.155, 0.28, -0.16],
      [0.17, 0, -0.2],
    ],
    0.017,
    wood,
    { parent: g, seg: 80 },
  )
  k.tube(
    [
      [-0.12, 0.46, -0.155],
      [-0.115, 0.6, -0.18],
      [0, 0.69, -0.198],
      [0.115, 0.6, -0.18],
      [0.12, 0.46, -0.155],
    ],
    0.011,
    wood,
    { parent: g, seg: 40 },
  )
  k.bake(g)
  return g
}

/** Табурет. */
function stool(k: Kit, x: number, z: number, parent: THREE.Object3D): void {
  const g = k.group(x, 0, z, { parent })
  const wood = k.mat('#5a3e28', { rough: 0.7 })
  k.cyl(0.17, 0.17, 0.04, wood, 0, 0.42, 0, { parent: g, seg: 16 })
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2
    k.tube(
      [
        [Math.cos(a) * 0.1, 0.42, Math.sin(a) * 0.1],
        [Math.cos(a) * 0.16, 0, Math.sin(a) * 0.16],
      ],
      0.016,
      wood,
      { parent: g },
    )
  }
  k.bake(g)
}

// ── посуда и кушанья ──

const PLATE = (r: number): [number, number][] => [
  [0.001, 0],
  [r * 0.55, 0],
  [r * 0.62, 0.008],
  [r, 0.02],
  [r * 0.96, 0.024],
  [r * 0.62, 0.014],
  [0.001, 0.012],
]

function plate(k: Kit, parent: THREE.Object3D, x: number, y: number, z: number, r = 0.12): THREE.Group {
  const g = k.group(x, y, z, { parent })
  k.lathe(PLATE(r), k.mat('#f1ede4', { rough: 0.3 }), 0, 0, 0, { parent: g })
  return g
}

/** Вилка, нож и ложка у тарелки. */
function cutlery(k: Kit, parent: THREE.Object3D, x: number, y: number, z: number, ry: number): void {
  const g = k.group(x, y, z, { parent, ry })
  const steel = k.mat('#c9c6bc', { rough: 0.25, metal: 0.9 })
  k.box(0.012, 0.004, 0.17, steel, -0.16, 0, 0, { parent: g })
  k.box(0.016, 0.004, 0.19, steel, 0.15, 0, 0, { parent: g })
  k.box(0.01, 0.004, 0.13, steel, 0.18, 0, 0.02, { parent: g })
  k.ball(0.018, steel, 0.18, 0.004, -0.06, { parent: g, scale: [1, 0.3, 1.4] })
}

/** Чугунок с крышкой на деревянной подставке. */
function ironPot(k: Kit, parent: THREE.Object3D, x: number, y: number, z: number): THREE.Group {
  const g = k.group(x, y, z, { parent })
  k.cyl(0.13, 0.13, 0.018, k.mat('#6a4a2e', { rough: 0.7 }), 0, 0, 0, { parent: g, seg: 18 })
  const iron = k.mat('#1e1b19', { rough: 0.5, metal: 0.5 })
  k.lathe(
    [
      [0.001, 0.018],
      [0.06, 0.018],
      [0.1, 0.06],
      [0.11, 0.12],
      [0.095, 0.17],
      [0.1, 0.18],
      [0.001, 0.18],
    ],
    iron,
    0,
    0,
    0,
    { parent: g },
  )
  k.ball(0.02, iron, 0, 0.19, 0, { parent: g, scale: [1, 0.6, 1] })
  return g
}

function bread(k: Kit, parent: THREE.Object3D, x: number, y: number, z: number, ry = 0): THREE.Group {
  const g = k.group(x, y, z, { parent, ry })
  k.box(0.3, 0.02, 0.2, k.mat('#8a6438', { rough: 0.7 }), 0, 0, 0, { parent: g })
  const crust = k.mat('#9a6a34', { rough: 0.85 })
  k.ball(0.075, crust, -0.04, 0.06, 0, { parent: g, scale: [1.3, 0.62, 1] })
  for (let i = 0; i < 3; i++) k.box(0.012, 0.07, 0.09, k.mat('#d8c08a', { rough: 0.95 }), 0.07 + i * 0.022, 0.02, 0, { parent: g, rz: -12 - i * 6 })
  return g
}

function saltCellar(k: Kit, parent: THREE.Object3D, x: number, y: number, z: number): THREE.Group {
  const g = k.group(x, y, z, { parent })
  k.lathe(
    [
      [0.001, 0],
      [0.026, 0],
      [0.018, 0.02],
      [0.03, 0.04],
      [0.001, 0.036],
    ],
    k.mat('#e9e4d8', { rough: 0.25 }),
    0,
    0,
    0,
    { parent: g },
  )
  return g
}

function jug(k: Kit, parent: THREE.Object3D, x: number, y: number, z: number): THREE.Group {
  const g = k.group(x, y, z, { parent })
  k.lathe(
    [
      [0.001, 0],
      [0.04, 0],
      [0.06, 0.06],
      [0.055, 0.13],
      [0.038, 0.17],
      [0.045, 0.2],
      [0.001, 0.19],
    ],
    k.mat('#dcd4c0', { rough: 0.35 }),
    0,
    0,
    0,
    { parent: g },
  )
  ring(0.035, 0.007, k.mat('#dcd4c0', { rough: 0.35 }), g, 0.06, 0.12, 0, [0, 0, 90], Math.PI)
  return g
}

/** Кролик, зажаренный целиком, на овальном блюде с картошкой. */
function roastRabbit(k: Kit, parent: THREE.Object3D, x: number, y: number, z: number, ry: number): THREE.Group {
  const g = k.group(x, y, z, { parent, ry })
  const dish = k.lathe(PLATE(0.2), k.mat('#ece7dc', { rough: 0.3 }), 0, 0, 0, { parent: g })
  dish.scale.set(1, 1, 0.62)
  const brown = k.mat('#8a5a2e', { rough: 0.55 })
  k.ball(0.07, brown, 0, 0.055, 0, { parent: g, scale: [1.7, 0.72, 1] })
  for (const s of [-1, 1]) {
    k.ball(0.045, brown, 0.08, 0.05, s * 0.045, { parent: g, scale: [1.3, 0.8, 0.9] })
    k.ball(0.022, brown, -0.1, 0.035, s * 0.04, { parent: g, scale: [1.6, 0.7, 0.8] })
  }
  for (let i = 0; i < 6; i++) k.ball(0.022, k.mat('#d8b878', { rough: 0.8 }), Math.cos(i * 1.1) * 0.15, 0.03, Math.sin(i * 1.1) * 0.085, { parent: g, seg: 8 })
  return g
}

/** Битки и пожарские котлеты на тарелках. */
function patties(k: Kit, parent: THREE.Object3D, x: number, y: number, z: number, breaded: boolean): THREE.Group {
  const g = plate(k, parent, x, y, z, 0.13)
  const m = k.mat(breaded ? '#c4924a' : '#7a4a28', { rough: 0.8 })
  const n = breaded ? 4 : 6
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2
    k.ball(breaded ? 0.03 : 0.026, m, Math.cos(a) * 0.055, 0.03, Math.sin(a) * 0.055, { parent: g, scale: breaded ? [1.5, 0.55, 0.95] : [1, 0.5, 1], ry: (-a / D2R) as number })
  }
  return g
}

/** Холодное: ломти на блюде. */
function coldCuts(k: Kit, parent: THREE.Object3D, x: number, y: number, z: number): THREE.Group {
  const g = plate(k, parent, x, y, z, 0.15)
  for (let i = 0; i < 7; i++) k.box(0.05, 0.012, 0.035, k.mat(i % 2 ? '#d8b49a' : '#c89a7e', { rough: 0.7 }), -0.08 + i * 0.026, 0.02 + i * 0.002, 0, { parent: g, ry: 30, rx: -14 })
  k.ball(0.02, k.mat('#5a7a3e', { rough: 0.9 }), 0.09, 0.03, 0.05, { parent: g })
  return g
}

/** Бабка, запечённая в чугунной сковороде. */
function babka(k: Kit, parent: THREE.Object3D, x: number, y: number, z: number): THREE.Group {
  const g = k.group(x, y, z, { parent })
  k.cyl(0.13, 0.11, 0.05, k.mat('#1e1b19', { rough: 0.5, metal: 0.5 }), 0, 0, 0, { parent: g, seg: 20 })
  k.ball(0.12, k.mat('#a8743a', { rough: 0.8 }), 0, 0.04, 0, { parent: g, scale: [1, 0.25, 1] })
  k.box(0.16, 0.012, 0.025, k.mat('#1e1b19', { rough: 0.5, metal: 0.5 }), 0.2, 0.03, 0, { parent: g })
  return g
}

/** Суп: фарфоровая супница с крышкой и половником. */
function tureen(k: Kit, parent: THREE.Object3D, x: number, y: number, z: number): THREE.Group {
  const g = k.group(x, y, z, { parent })
  const china = k.mat('#efeae0', { rough: 0.3 })
  k.lathe(
    [
      [0.001, 0],
      [0.06, 0],
      [0.06, 0.02],
      [0.12, 0.05],
      [0.13, 0.11],
      [0.115, 0.15],
      [0.001, 0.15],
    ],
    china,
    0,
    0,
    0,
    { parent: g },
  )
  k.lathe(
    [
      [0.001, 0.2],
      [0.04, 0.19],
      [0.11, 0.16],
      [0.12, 0.15],
      [0.001, 0.15],
    ],
    china,
    0,
    0,
    0,
    { parent: g },
  )
  k.ball(0.018, china, 0, 0.205, 0, { parent: g })
  for (const s of [-1, 1]) ring(0.025, 0.006, china, g, s * 0.13, 0.12, 0, [0, 0, s * 90], Math.PI)
  const steel = k.mat('#c9c6bc', { rough: 0.25, metal: 0.9 })
  k.tube(
    [
      [0.05, 0.16, 0.05],
      [0.1, 0.22, 0.09],
      [0.16, 0.24, 0.12],
    ],
    0.005,
    steel,
    { parent: g },
  )
  return g
}

/** Стол со скатертью: точёные ноги, царга, столешница, полотно с красной каймой и свисающими краями. */
function clothTable(k: Kit, parent: THREE.Group, t: { x: number; z: number; w: number; d: number; h: number }, key: string): void {
  const wood = k.mat('#4a2e1e', { rough: 0.55 })
  const leg: [number, number][] = [
    [0.03, 0],
    [0.024, 0.06],
    [0.03, 0.16],
    [0.02, 0.3],
    [0.026, 0.5],
    [0.034, 0.56],
    [0.034, t.h - 0.12],
    [0.001, t.h - 0.12],
  ]
  for (const [sx, sz] of [
    [-1, -1],
    [1, -1],
    [-1, 1],
    [1, 1],
  ])
    k.lathe(leg, wood, t.x + sx * (t.w / 2 - 0.08), 0, t.z + sz * (t.d / 2 - 0.08), { parent })
  k.box(t.w - 0.1, 0.1, t.d - 0.1, wood, t.x, t.h - 0.13, t.z, { parent })
  k.box(t.w, 0.03, t.d, wood, t.x, t.h - 0.03, t.z, { parent })
  const ppm = 380
  k.box(t.w + 0.04, 0.005, t.d + 0.04, pic(k, clothTex(key, Math.round((t.w + 0.04) * ppm), Math.round((t.d + 0.04) * ppm)), 0.95), t.x, t.h, t.z, { parent })
  const edgeT = clothEdgeTex()
  const hang = (w: number, x: number, z: number, ry: number) => {
    const geo = new THREE.PlaneGeometry(w, 0.2, Math.max(8, Math.round(w * 30)), 1)
    const pos = geo.attributes.position
    for (let i = 0; i < pos.count; i++) pos.setZ(i, Math.sin(pos.getX(i) * 34) * 0.008 * (0.5 - pos.getY(i) / 0.4))
    geo.computeVertexNormals()
    const tx = edgeT.clone()
    tx.wrapS = THREE.RepeatWrapping
    tx.repeat.set(w / 0.6, 1)
    tx.needsUpdate = true
    add(geo, k.mat('#ffffff', { map: tx, rough: 0.95, side: THREE.DoubleSide }), parent, x, t.h - 0.098, z, [0, ry, 0], false)
  }
  hang(t.w + 0.04, t.x, t.z + t.d / 2 + 0.021, 0)
  hang(t.w + 0.04, t.x, t.z - t.d / 2 - 0.021, 180)
  hang(t.d + 0.04, t.x - t.w / 2 - 0.021, t.z, -90)
  hang(t.d + 0.04, t.x + t.w / 2 + 0.021, t.z, 90)
}

interface Supper {
  grp: THREE.Group
  rattle: THREE.Object3D[]
}

/** Стол, накрытый к ужину: чугунок, хлеб, две тарелки с приборами, солонка, кувшин молока. */
function supperTable(k: Kit): Supper {
  const grp = k.group()
  const furn = k.group(0, 0, 0, { parent: grp })
  clothTable(k, furn, TABLE, 'supper')
  chair(k, M_SIT.x, M_SIT.z, 0, furn)
  chair(k, TABLE.x + TABLE.w / 2 + 0.22, TABLE.z, -90, furn)
  chair(k, -3.0, -2.04, 12, furn)
  const top = TABLE.h + 0.005
  const rattle: THREE.Object3D[] = []
  rattle.push(plate(k, grp, M_SIT.x, top, TABLE.z - 0.22))
  cutlery(k, grp, M_SIT.x, top + 0.002, TABLE.z - 0.22, 0)
  rattle.push(plate(k, grp, TABLE.x + TABLE.w / 2 - 0.17, top, TABLE.z))
  cutlery(k, grp, TABLE.x + TABLE.w / 2 - 0.17, top + 0.002, TABLE.z, 90)
  rattle.push(ironPot(k, grp, TABLE.x + 0.02, top, TABLE.z + 0.06))
  rattle.push(bread(k, grp, TABLE.x + 0.28, top, TABLE.z + 0.24, 8))
  rattle.push(saltCellar(k, grp, TABLE.x + 0.12, top, TABLE.z - 0.12))
  rattle.push(jug(k, grp, TABLE.x + 0.2, top, TABLE.z - 0.27))
  const stack = k.group(TABLE.x - 0.44, top, TABLE.z - 0.2, { parent: grp })
  for (let i = 0; i < 3; i++) plate(k, stack, 0, i * 0.013, 0, 0.11)
  rattle.push(stack)
  return { grp, rattle }
}

type SeatKind = 'sit' | 'stand'
interface Seat {
  x: number
  z: number
  turn: number
  kind: SeatKind
}
const SEATS7: Seat[] = [
  { x: -2.45, z: -1.56, turn: 0, kind: 'sit' },
  { x: -1.85, z: -1.56, turn: 0, kind: 'sit' },
  { x: -3.05, z: -1.56, turn: 0, kind: 'sit' },
  { x: -1.25, z: -1.56, turn: 0, kind: 'sit' },
  { x: -3.78, z: -0.95, turn: 90, kind: 'sit' },
  { x: -0.52, z: -0.95, turn: -90, kind: 'sit' },
  { x: -2.6, z: -0.3, turn: 180, kind: 'sit' },
]
const SEATS14: Seat[] = [
  { x: -2.45, z: -1.56, turn: 0, kind: 'sit' },
  { x: -1.85, z: -1.56, turn: 0, kind: 'sit' },
  { x: -3.05, z: -1.56, turn: 0, kind: 'sit' },
  { x: -1.25, z: -1.56, turn: 0, kind: 'sit' },
  { x: -3.78, z: -1.18, turn: 90, kind: 'sit' },
  { x: -0.52, z: -0.95, turn: -90, kind: 'sit' },
  { x: -2.8, z: -0.3, turn: 180, kind: 'sit' },
  { x: -2.05, z: -0.3, turn: 180, kind: 'sit' },
  { x: -1.3, z: -0.3, turn: 180, kind: 'sit' },
  { x: -3.78, z: -0.7, turn: 90, kind: 'sit' },
  { x: -3.98, z: 0.5, turn: 90, kind: 'stand' },
  { x: -3.02, z: 0.5, turn: -90, kind: 'stand' },
  { x: -0.62, z: 0.36, turn: -122, kind: 'stand' },
  { x: -1.75, z: 0.62, turn: -170, kind: 'stand' },
]

interface Dinner {
  common: THREE.Group
  g7: THREE.Group
  g14: THREE.Group
}

/** Раздвинутый стол домашних обедов: кролики во всех видах — «жаркое, битки, пожарские котлеты;
 *  кроликов варили в супе, подавали к ужину в холодном виде и запекали в бабки». */
function dinnerTable(k: Kit): Dinner {
  const common = k.group()
  const furn = k.group(0, 0, 0, { parent: common })
  clothTable(k, furn, BIG, 'big')
  const top = BIG.h + 0.005
  tureen(k, common, BIG.x - 0.05, top, BIG.z + 0.02)
  roastRabbit(k, common, BIG.x - 0.62, top, BIG.z + 0.05, 8)
  patties(k, common, BIG.x + 0.5, top, BIG.z + 0.1, false)
  patties(k, common, BIG.x + 0.86, top, BIG.z - 0.12, true)
  coldCuts(k, common, BIG.x - 1.0, top, BIG.z - 0.14)
  babka(k, common, BIG.x + 0.32, top, BIG.z - 0.18)
  bread(k, common, BIG.x - 0.3, top, BIG.z - 0.26, -12)
  saltCellar(k, common, BIG.x + 0.12, top, BIG.z + 0.2)
  jug(k, common, BIG.x + 1.12, top, BIG.z + 0.22)
  const g7 = k.group(0, 0, 0, { parent: common })
  const g14 = k.group(0, 0, 0, { parent: common })
  const setting = (grp: THREE.Group, s: Seat) => {
    if (s.kind !== 'sit') return
    const dx = Math.sin(s.turn * D2R)
    const dz = Math.cos(s.turn * D2R)
    const px = s.x + dx * 0.36
    const pz = s.z + dz * 0.36
    plate(k, grp, px, top, pz, 0.1)
    k.box(0.012, 0.004, 0.15, k.mat('#c9c6bc', { rough: 0.25, metal: 0.9 }), px - dz * 0.13, top + 0.002, pz + dx * 0.13, { parent: grp, ry: s.turn })
  }
  const f7 = k.group(0, 0, 0, { parent: g7 })
  for (const s of SEATS7) {
    chair(k, s.x, s.z, s.turn, f7)
    setting(g7, s)
  }
  const f14 = k.group(0, 0, 0, { parent: g14 })
  // лавка вдоль задней стороны и табуреты
  const wood = k.mat('#5a3e28', { rough: 0.7 })
  k.box(2.3, 0.05, 0.3, wood, -2.15, 0.42, -1.6, { parent: f14 })
  for (const bx of [-3.2, -2.15, -1.1]) k.box(0.05, 0.42, 0.26, wood, bx, 0, -1.6, { parent: f14 })
  for (const s of SEATS14.slice(4)) if (s.kind === 'sit') stool(k, s.x, s.z, f14)
  for (const s of SEATS14) setting(g14, s)
  // столик сбоку для тех, кому не хватило места
  const side = { x: -3.5, z: 0.5, w: 0.62, d: 0.5, h: 0.74 }
  k.box(side.w, 0.03, side.d, wood, side.x, side.h - 0.03, side.z, { parent: f14 })
  for (const [sx, sz] of [
    [-1, -1],
    [1, -1],
    [-1, 1],
    [1, 1],
  ])
    k.box(0.04, side.h - 0.03, 0.04, wood, side.x + sx * (side.w / 2 - 0.04), 0, side.z + sz * (side.d / 2 - 0.04), { parent: f14 })
  plate(k, g14, side.x - 0.14, side.h, side.z, 0.1)
  plate(k, g14, side.x + 0.15, side.h, side.z + 0.04, 0.1)
  bread(k, g14, side.x, side.h, side.z - 0.12, 30)
  return { common, g7, g14 }
}

interface LampRig {
  flame: THREE.Object3D
  glow: THREE.Sprite
  spot: THREE.SpotLight
  point: THREE.PointLight
  shade?: THREE.MeshStandardMaterial
}

/** Висячая керосиновая лампа над столом: розетка, три тяги, обруч, медный резервуар, абажур молочного стекла. */
function hangingLamp(k: Kit): LampRig {
  const [lx, ly, lz] = LAMP_D
  const iron = k.mat('#2a2622', { rough: 0.55, metal: 0.55 })
  const brass = k.mat('#c49a46', { rough: 0.3, metal: 0.85 })
  const body = k.group(lx, 0, lz)
  k.cyl(0.06, 0.07, 0.025, k.mat('#ddd6c4', { rough: 1 }), 0, H - 0.025, 0, { parent: body })
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2
    k.tube(
      [
        [0, H - 0.03, 0],
        [Math.cos(a) * 0.08, ly + 0.55, Math.sin(a) * 0.08],
        [Math.cos(a) * 0.15, ly - 0.08, Math.sin(a) * 0.15],
      ],
      0.0045,
      iron,
      { parent: body },
    )
  }
  ring(0.15, 0.007, iron, body, 0, ly - 0.08, 0, [90, 0, 0])
  k.lathe(
    [
      [0.001, -0.17],
      [0.03, -0.165],
      [0.07, -0.12],
      [0.075, -0.07],
      [0.04, -0.03],
      [0.02, -0.02],
      [0.001, -0.02],
    ],
    brass,
    0,
    ly,
    0,
    { parent: body },
  )
  k.cyl(0.024, 0.028, 0.03, brass, 0, ly - 0.03, 0, { parent: body })
  const shade = new THREE.MeshStandardMaterial({ color: '#f2ead8', emissive: new THREE.Color('#ffd598'), emissiveIntensity: 0.85, roughness: 0.5, side: THREE.DoubleSide })
  k.lathe(
    [
      [0.045, 0.26],
      [0.09, 0.24],
      [0.17, 0.16],
      [0.22, 0.08],
      [0.23, 0.06],
    ],
    shade,
    0,
    ly,
    0,
    { parent: body },
  )
  k.cyl(0.02, 0.026, 0.22, k.mat('#eef3f0', { rough: 0.08, transparent: true, opacity: 0.3 }), 0, ly, 0, { parent: body, cast: false })
  const flame = k.group(0, ly + 0.005, 0, { parent: body })
  k.lathe(
    [
      [0, 0],
      [0.008, 0.006],
      [0.0095, 0.02],
      [0.006, 0.036],
      [0, 0.052],
    ],
    k.glow('#ffc25a'),
    0,
    0,
    0,
    { parent: flame, cast: false },
  )
  const glow = halo('#ffc87a', 0.6, 0.6, body, [0, ly + 0.03, 0])
  const pl = point(k, [lx, ly + 0.16, lz], '#ffb35e', 2.6, 6.5, 1.5)
  const spot = new THREE.SpotLight(new THREE.Color('#ffb768'), 15, 7, 1.18, 0.75, 1.5)
  spot.position.set(lx, ly + 0.02, lz)
  spot.target.position.set(lx, 0, lz)
  spot.castShadow = true
  spot.shadow.mapSize.set(1024, 1024)
  spot.shadow.bias = -0.0008
  spot.shadow.normalBias = 0.02
  spot.shadow.camera.near = 0.1
  spot.shadow.camera.far = 6
  k.root.add(spot, spot.target)
  return { flame, glow, spot, point: pl, shade }
}

/** Керосиновая лампочка на комоде: стеклянный резервуар, горелка, пузатое стекло, огонёк. */
function tableLamp(k: Kit): LampRig {
  const g = k.group(LAMP_B[0], LAMP_B[1], LAMP_B[2])
  const brass = k.mat('#c49a46', { rough: 0.28, metal: 0.85 })
  k.lathe(
    [
      [0.001, 0],
      [0.06, 0],
      [0.062, 0.008],
      [0.055, 0.016],
      [0.032, 0.03],
      [0.02, 0.06],
      [0.018, 0.08],
      [0.001, 0.08],
    ],
    brass,
    0,
    0,
    0,
    { parent: g },
  )
  k.lathe(
    [
      [0.001, 0.078],
      [0.02, 0.08],
      [0.048, 0.09],
      [0.064, 0.112],
      [0.066, 0.128],
      [0.056, 0.15],
      [0.028, 0.164],
      [0.001, 0.166],
    ],
    k.mat('#6d8a74', { rough: 0.12, metal: 0.1, transparent: true, opacity: 0.8 }),
    0,
    0,
    0,
    { parent: g },
  )
  k.cyl(0.03, 0.032, 0.03, brass, 0, 0.164, 0, { parent: g })
  k.lathe(
    [
      [0.024, 0.2],
      [0.028, 0.214],
      [0.04, 0.246],
      [0.038, 0.272],
      [0.022, 0.3],
      [0.019, 0.42],
    ],
    glass(k, '#f4efe0', 0.2),
    0,
    0,
    0,
    { parent: g },
  )
  const flame = k.group(0, 0.204, 0, { parent: g })
  k.lathe(
    [
      [0, 0],
      [0.007, 0.006],
      [0.0085, 0.018],
      [0.005, 0.032],
      [0, 0.046],
    ],
    k.glow('#ffc25a'),
    0,
    0,
    0,
    { parent: flame, cast: false },
  )
  const glow = halo('#ffc87a', 0.42, 0.62, g, [0, 0.23, 0])
  const fp: V3 = [LAMP_B[0], LAMP_B[1] + 0.25, LAMP_B[2]]
  const pl = point(k, [fp[0] + 0.05, fp[1], fp[2] + 0.08], '#ffb35e', 1.6, 3.6, 1.7)
  // свет на зеркало и на того, кто перед ним стоит
  const spot = new THREE.SpotLight(new THREE.Color('#ffb768'), 9, 5, 1.1, 0.85, 1.6)
  spot.position.set(fp[0] + 0.03, fp[1] + 0.02, fp[2] + 0.06)
  spot.target.position.set(1.4, 1.0, -1.2)
  spot.castShadow = true
  spot.shadow.mapSize.set(1024, 1024)
  spot.shadow.bias = -0.0008
  spot.shadow.normalBias = 0.02
  spot.shadow.camera.near = 0.08
  spot.shadow.camera.far = 6
  k.root.add(spot, spot.target)
  return { flame, glow, spot, point: pl }
}

/** Кровать: точёные стойки, филёнчатые спинки, перина, лоскутное одеяло, подушки горкой под кружевом. */
function bed(k: Kit): void {
  const g = k.group()
  const wood = k.mat('#4a2c1c', { rough: 0.5 })
  const { x0, x1, z0, z1 } = BED
  const cx = (x0 + x1) / 2
  const post: [number, number][] = [
    [0.03, 0],
    [0.024, 0.08],
    [0.03, 0.3],
    [0.022, 0.5],
    [0.028, 0.7],
  ]
  for (const [z, hh] of [
    [z0, 1.16],
    [z1, 0.84],
  ] as const) {
    for (const x of [x0 + 0.03, x1 - 0.03]) {
      k.lathe([...post.filter((p) => p[1] < hh - 0.06), [0.026, hh - 0.06], [0.001, hh - 0.06]], wood, x, 0, z, { parent: g })
      k.ball(0.04, wood, x, hh - 0.02, z, { parent: g })
    }
    k.box(x1 - x0 - 0.06, hh - 0.46, 0.03, wood, cx, 0.36, z, { parent: g })
    k.box(x1 - x0 - 0.04, 0.05, 0.05, wood, cx, hh - 0.12, z, { parent: g })
    k.box(x1 - x0 - 0.2, hh - 0.66, 0.012, k.mat('#5a3a26', { rough: 0.5 }), cx, 0.44, z + (z < -1 ? 0.018 : -0.018), { parent: g })
  }
  k.extrude(
    [
      [-0.4, 0],
      [0.4, 0],
      [0.3, 0.08],
      [0.12, 0.13],
      [0, 0.16],
      [-0.12, 0.13],
      [-0.3, 0.08],
    ],
    0.03,
    wood,
    cx,
    1.09,
    z0 + 0.015,
    { parent: g },
  )
  for (const x of [x0 + 0.03, x1 - 0.03]) k.box(0.035, 0.12, z1 - z0, wood, x, 0.3, (z0 + z1) / 2, { parent: g })
  soft(k, x1 - x0 - 0.06, 0.15, z1 - z0 - 0.04, 0.05, k.mat('#e8e2d2', { rough: 0.95 }), cx, 0.4, (z0 + z1) / 2, g)
  k.bake(g)
  // лоскутное одеяло: сверху и свесом к комнате (под ним видно сундучок)
  const q = k.texN(quiltTex(), 1.5, 2.5, { rough: 0.9 })
  q.side = THREE.DoubleSide
  const qz0 = z0 + 0.42
  k.box(x1 - x0 - 0.02, 0.025, z1 - qz0 + 0.02, q, cx, BED.top, (qz0 + z1) / 2, {})
  const hang = (w: number, x: number, z: number, ry: number) => {
    const geo = new THREE.PlaneGeometry(w, 0.2, Math.max(8, Math.round(w * 26)), 1)
    const pos = geo.attributes.position
    for (let i = 0; i < pos.count; i++) pos.setZ(i, Math.sin(pos.getX(i) * 22) * 0.012 * (0.5 - pos.getY(i) / 0.4))
    geo.computeVertexNormals()
    add(geo, q, k.root, x, BED.top - 0.085, z, [0, ry, 0])
  }
  hang(z1 - qz0 + 0.02, x0 - 0.012, (qz0 + z1) / 2, -90)
  hang(x1 - x0 - 0.02, cx, z1 + 0.012, 0)
  // подушки горкой
  const pw = k.mat('#ece7da', { rough: 0.95 })
  soft(k, 0.66, 0.2, 0.36, 0.08, pw, cx, BED.top, z0 + 0.25, k.root)
  soft(k, 0.56, 0.17, 0.3, 0.07, pw, cx, BED.top + 0.17, z0 + 0.24, k.root)
  soft(k, 0.44, 0.14, 0.24, 0.06, pw, cx, BED.top + 0.31, z0 + 0.23, k.root)
  const lace = new THREE.PlaneGeometry(0.62, 0.5, 10, 6)
  const lp = lace.attributes.position
  for (let i = 0; i < lp.count; i++) {
    const y = lp.getY(i)
    lp.setZ(i, (0.25 - y) * 0.42 + Math.sin(lp.getX(i) * 30) * 0.006)
  }
  lace.computeVertexNormals()
  add(lace, laceMat(true, 2, 1.4), k.root, cx, BED.top + 0.3, z0 + 0.3, [-58, 0, 0], false)
}

interface DresserRig {
  lidOn: THREE.Object3D
  lidOff: THREE.Object3D
  money: THREE.Object3D
}

/** Комод: три ящика с медными ручками, кружевная дорожка, лампочка и конфетная коробка. */
function dresser(k: Kit): DresserRig {
  const g = k.group()
  const wood = k.mat('#4c2c1c', { rough: 0.5 })
  const dark = k.mat('#2e1a10', { rough: 0.6 })
  const brass = k.mat('#c09a4c', { rough: 0.3, metal: 0.85 })
  const { x0, x1, d, h } = DRS
  const cx = (x0 + x1) / 2
  const zc = ZB + d / 2
  k.box(x1 - x0, 0.08, d, dark, cx, 0, zc, { parent: g })
  k.box(x1 - x0 - 0.02, h - 0.08, d, wood, cx, 0.08, zc, { parent: g })
  k.box(x1 - x0 + 0.04, 0.035, d + 0.04, wood, cx, h, zc + 0.01, { parent: g })
  for (let i = 0; i < 3; i++) {
    const y = 0.13 + i * 0.245
    k.box(x1 - x0 - 0.08, 0.2, 0.014, k.mat('#563424', { rough: 0.45 }), cx, y, ZB + d + 0.004, { parent: g })
    for (const s of [-1, 1]) ring(0.026, 0.004, brass, g, cx + s * 0.2, y + 0.1, ZB + d + 0.02, [0, 0, 180], Math.PI)
    k.box(0.03, 0.02, 0.008, brass, cx, y + 0.14, ZB + d + 0.012, { parent: g })
  }
  k.bake(g)
  add(new THREE.PlaneGeometry(x1 - x0 - 0.1, d - 0.08), laceMat(false, 2, 1), k.root, cx, h + 0.037, zc, [-90, 0, 0], false)
  const drp = new THREE.PlaneGeometry(x1 - x0 - 0.1, 0.12)
  add(drp, laceMat(true, 3, 1), k.root, cx, h - 0.03, ZB + d + 0.027, undefined, false)
  // конфетная коробка: в ней деньги на хозяйство
  const [bx, by, bz] = CANDY
  const box = k.group(bx, by + 0.035, bz, { ry: -8 })
  const side = k.mat('#b8a878', { rough: 0.6 })
  k.box(0.22, 0.005, 0.15, side, 0, 0, 0, { parent: box })
  k.box(0.22, 0.045, 0.006, side, 0, 0, 0.072, { parent: box })
  k.box(0.22, 0.045, 0.006, side, 0, 0, -0.072, { parent: box })
  k.box(0.006, 0.045, 0.15, side, 0.107, 0, 0, { parent: box })
  k.box(0.006, 0.045, 0.15, side, -0.107, 0, 0, { parent: box })
  const money = k.group(0, 0.006, 0, { parent: box })
  const b3 = k.mat('#ffffff', { map: billTex(3), rough: 0.9, side: THREE.DoubleSide })
  const b5 = k.mat('#ffffff', { map: billTex(5), rough: 0.9, side: THREE.DoubleSide })
  for (let i = 0; i < 6; i++) add(new THREE.PlaneGeometry(0.15, 0.075), i % 2 ? b3 : b5, money, -0.03 + i * 0.012, 0.03 + i * 0.002, -0.03 + i * 0.006, [-62, 0, (i - 2.5) * 11], false)
  const lidMat = [side, side, k.mat('#ffffff', { map: candyTex(), rough: 0.5 }), side, side, side]
  const lidOn = new THREE.Mesh(new THREE.BoxGeometry(0.228, 0.014, 0.158), lidMat)
  lidOn.position.set(0, 0.05, 0)
  lidOn.castShadow = true
  box.add(lidOn)
  // открытая — крышка прислонена к стене за коробкой
  const lidOff = new THREE.Mesh(new THREE.BoxGeometry(0.228, 0.014, 0.158), lidMat)
  lidOff.position.set(0.02, 0.09, -0.11)
  lidOff.rotation.set(72 * D2R, 0, 0)
  lidOff.castShadow = true
  box.add(lidOff)
  return { lidOn, lidOff, money }
}

/** «Стенное зеркало в поцарапанной черной раме» — с настоящим отражением. */
function mirror(k: Kit): void {
  const g = k.group()
  const fm = k.tex(frameTex(), [0.25, 0.25], { rough: 0.36 })
  const fw = 0.058
  const gx0 = MIR.x - MIR.w / 2
  const gy0 = MIR.y - MIR.h / 2
  k.extrude(rect(gx0 - fw, gy0 - fw, MIR.w + 2 * fw, MIR.h + 2 * fw), 0.034, fm, 0, 0, ZB + 0.042, { parent: g, holes: [rect(gx0, gy0, MIR.w, MIR.h)], bevel: 0.006 })
  k.extrude(rect(gx0 - 0.012, gy0 - 0.012, MIR.w + 0.024, MIR.h + 0.024), 0.006, k.mat('#2a2420', { rough: 0.4 }), 0, 0, ZB + 0.046, { parent: g, holes: [rect(gx0, gy0, MIR.w, MIR.h)] })
  k.box(MIR.w + 0.04, MIR.h + 0.04, 0.008, k.mat('#1a1612', { rough: 1 }), MIR.x, gy0 - 0.02, ZB + 0.012, { parent: g })
  taper(
    k,
    [
      [MIR.x - 0.16, MIR.y + MIR.h / 2 + 0.03, ZB + 0.014],
      [MIR.x, MIR.y + MIR.h / 2 + 0.2, ZB + 0.01],
      [MIR.x + 0.16, MIR.y + MIR.h / 2 + 0.03, ZB + 0.014],
    ],
    0.003,
    k.mat('#2a2018'),
    { parent: g, sides: 4 },
  )
  k.ball(0.01, k.mat('#3a3a38', { metal: 0.6, rough: 0.4 }), MIR.x, MIR.y + MIR.h / 2 + 0.205, ZB + 0.012, { parent: g })
  k.bake(g)
  mirrorGlass(k, MIR.w, MIR.h, MIR.x, MIR.y, ZM)
}

/** Лубок на стене: лист в узкой тёмной рамке. */
function lubok(k: Kit): void {
  k.plane(LUB.w, LUB.h, pic(k, lubokTex(), 0.9), LUB.x, LUB.y, ZB + 0.012)
  const g = k.group()
  const m = k.mat('#2a1e16', { rough: 0.6 })
  const b = 0.018
  k.box(LUB.w + 2 * b, b, 0.014, m, LUB.x, LUB.y + LUB.h / 2, ZB + 0.007, { parent: g })
  k.box(LUB.w + 2 * b, b, 0.014, m, LUB.x, LUB.y - LUB.h / 2 - b, ZB + 0.007, { parent: g })
  k.box(b, LUB.h, 0.014, m, LUB.x - LUB.w / 2 - b / 2, LUB.y - LUB.h / 2, ZB + 0.007, { parent: g })
  k.box(b, LUB.h, 0.014, m, LUB.x + LUB.w / 2 + b / 2, LUB.y - LUB.h / 2, ZB + 0.007, { parent: g })
  k.bake(g)
}

interface TrunkRig {
  root: THREE.Group
  lid: THREE.Group
  booksIn: THREE.Group
}

/** «Сундучок, обитый жестью»: снаружи — жесть с полосами, внутри — вырезки из «Летописи войны 1914 года». */
function trunk(k: Kit): TrunkRig {
  const root = k.group(TR_IN.x, 0, TR_IN.z, { ry: TR_IN.ry })
  const { w, d, h, lid: lh } = TRK
  const t = 0.012
  const tin = k.texN(tinTex(), 2, 1, { rough: 0.45, metal: 0.5 })
  const wood = k.mat('#6a4a2e', { rough: 0.8 })
  const inside = pic(k, collageTex(), 0.9)
  const paper = k.mat('#d8ccae', { rough: 1 })
  const box = (bw: number, bh: number, bd: number, mats: THREE.Material[], x: number, y: number, z: number, parent: THREE.Object3D = root) => {
    const ms = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, bd), mats)
    ms.position.set(x, y + bh / 2, z)
    ms.castShadow = true
    ms.receiveShadow = true
    parent.add(ms)
    return ms
  }
  box(w - 0.04, 0.012, 0.05, [wood], 0, 0, d / 2 - 0.05)
  box(w - 0.04, 0.012, 0.05, [wood], 0, 0, -d / 2 + 0.05)
  box(w, t, d, [wood, wood, paper, wood, wood, wood], 0, 0.012, 0)
  box(w, h, t, [tin, tin, wood, wood, tin, inside], 0, 0.012, d / 2 - t / 2)
  box(w, h, t, [tin, tin, wood, wood, inside, tin], 0, 0.012, -d / 2 + t / 2)
  box(t, h, d - 2 * t, [tin, inside, wood, wood, tin, tin], w / 2 - t / 2, 0.012, 0)
  box(t, h, d - 2 * t, [inside, tin, wood, wood, tin, tin], -w / 2 + t / 2, 0.012, 0)
  // полосы и уголки
  const strap = k.mat('#3a3632', { rough: 0.5, metal: 0.6 })
  for (const sx of [-0.17, 0.17]) {
    k.box(0.03, h, 0.004, strap, sx, 0.012, d / 2 + 0.002, { parent: root })
    k.box(0.03, h, 0.004, strap, sx, 0.012, -d / 2 - 0.002, { parent: root })
  }
  for (const sx of [-1, 1]) {
    k.box(0.004, h, 0.03, strap, sx * (w / 2 + 0.002), 0.012, 0, { parent: root })
    ring(0.03, 0.005, strap, root, sx * (w / 2 + 0.01), h * 0.62, 0, [0, 90, 0], Math.PI)
  }
  k.box(0.05, 0.06, 0.006, strap, 0, h - 0.05, d / 2 + 0.004, { parent: root })
  // книги сверху, а под ними — полотно (капор лежит на самом дне)
  const booksIn = k.group(0, 0.05, 0, { parent: root })
  k.box(w - 0.04, 0.05, d - 0.04, k.mat('#cfc4a6', { rough: 1 }), 0, 0.0, 0, { parent: root })
  books(k, booksIn, 0.62)
  // крышка: петли — по задней кромке
  const lid = k.group(0, h + 0.012, -d / 2, { parent: root })
  box(w, lh, d, [tin, tin, tin, pic(k, photosTex(), 0.9), tin, tin], 0, 0, d / 2, lid)
  for (const sx of [-0.17, 0.17]) k.box(0.03, 0.004, d, strap, sx, lh, d / 2, { parent: lid })
  k.box(0.04, 0.05, 0.006, strap, 0, -0.02, d + 0.004, { parent: lid })
  return { root, lid, booksIn }
}

/** Книги из сундучка: комплект «Русского паломника» за 1903 год, толстеннейшая «История раскола»,
 *  брошюрка «Русский в Италии» с курящимся Везувием. s — масштаб раскладки (в сундучке — теснее). */
function books(k: Kit, parent: THREE.Object3D, s: number): void {
  const page = k.mat('#e6dcc4', { rough: 1 })
  // «Русский паломник» — стопка выпусков
  const pil = k.group(-0.12 * s / 0.62 * 0.62, 0, 0, { parent })
  const pc = k.mat('#d8cba8', { rough: 0.9 })
  const cover = pic(k, pilgrimTex(), 0.9)
  const n = 9
  for (let i = 0; i < n; i++) {
    const top = i === n - 1
    const m = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.006, 0.24), [page, page, top ? cover : pc, pc, page, page])
    m.position.set((Math.sin(i * 2.3) * 0.008), 0.003 + i * 0.0062, Math.cos(i * 1.7) * 0.008)
    m.rotation.y = Math.sin(i * 1.3) * 0.06
    m.castShadow = m.receiveShadow = true
    pil.add(m)
  }
  pil.position.set(s > 0.9 ? -0.32 : -0.12, 0, s > 0.9 ? -0.02 : 0)
  pil.rotation.y = s > 0.9 ? 0.2 : 0.06
  pil.scale.setScalar(s > 0.9 ? 1 : 0.88)
  // «История раскола»
  const lea = k.mat('#3a2418', { rough: 0.6 })
  const rs = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.09, 0.25), [pic(k, raskolTex(true), 0.6), page, pic(k, raskolTex(false), 0.6), lea, page, page])
  rs.position.set(s > 0.9 ? 0.02 : 0.12, 0.045 + (s > 0.9 ? 0 : 0.0), s > 0.9 ? 0.04 : -0.02)
  rs.rotation.y = s > 0.9 ? -Math.PI / 2 - 0.1 : -0.04
  rs.castShadow = rs.receiveShadow = true
  if (s <= 0.9) rs.scale.setScalar(0.88)
  parent.add(rs)
  // «Русский в Италии»
  const it = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.005, 0.19), [page, page, pic(k, italyTex(), 0.9), page, page, page])
  it.position.set(s > 0.9 ? 0.3 : 0.04, s > 0.9 ? 0.0025 : 0.093, s > 0.9 ? -0.03 : 0.02)
  it.rotation.y = s > 0.9 ? 0.32 : 0.5
  it.castShadow = it.receiveShadow = true
  parent.add(it)
}

/** «Старый, обтерханный женин капор» с разорванными кружевцами. */
function kapor(k: Kit): THREE.Group {
  const g = k.group(2.4, 0, -0.5, { ry: -30 })
  const velvet = k.mat('#2e2620', { rough: 1 })
  const worn = k.mat('#5a4e42', { rough: 1 })
  const crown = k.ball(0.1, velvet, 0, 0.06, -0.02, { parent: g, scale: [1, 0.62, 1.1] })
  crown.rotation.x = -0.5
  const brim = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.025, 8, 24, Math.PI * 1.2), worn)
  brim.rotation.set(-Math.PI / 2 + 0.4, 0, Math.PI * -0.1)
  brim.position.set(0, 0.03, 0.04)
  brim.scale.set(1, 1, 0.5)
  brim.castShadow = true
  g.add(brim)
  k.ball(0.03, worn, 0.05, 0.1, -0.04, { parent: g, scale: [1.4, 0.4, 1] })
  // кружево — клочьями, одна прошва свисает
  const lace = laceMat(true, 1.5, 1)
  const lg = new THREE.PlaneGeometry(0.22, 0.05, 10, 1)
  const pos = lg.attributes.position
  for (let i = 0; i < pos.count; i++) pos.setZ(i, Math.sin(pos.getX(i) * 40) * 0.01)
  add(lg, lace, g, 0, 0.012, 0.1, [-80, 0, 6], false)
  add(new THREE.PlaneGeometry(0.04, 0.12), lace, g, 0.12, 0.004, 0.12, [-90, 0, -40], false)
  for (const s of [-1, 1])
    taper(
      k,
      [
        [s * 0.08, 0.03, 0.04],
        [s * 0.14, 0.006, 0.12],
        [s * 0.12, 0.004, 0.22],
      ],
      0.006,
      k.mat('#4a3a30', { rough: 1 }),
      { parent: g },
    )
  return g
}

/** Состриженные волосы под зеркалом. */
function clippings(k: Kit): THREE.Group {
  const g = k.group()
  const m = k.mat('#5a4430', { rough: 1 })
  const rnd = prng(31)
  for (let i = 0; i < 46; i++) {
    const x = MIR.x - 0.3 + rnd() * 0.6
    const z = ZB + 0.12 + rnd() * 0.6
    const t = k.box(0.03 + rnd() * 0.04, 0.003, 0.006 + rnd() * 0.006, m, x, 0.001, z, { parent: g, ry: rnd() * 180, cast: false })
    t.rotation.z = (rnd() - 0.5) * 0.4
  }
  for (let i = 0; i < 10; i++) k.ball(0.018 + rnd() * 0.012, m, MIR.x - 0.2 + rnd() * 0.4, 0.006, ZB + 0.2 + rnd() * 0.4, { parent: g, scale: [1.4, 0.3, 1], cast: false })
  return g
}

interface Rabbit {
  g: THREE.Group
  path: [number, number][]
  i: number
  t0: number
  wait: number
  from: [number, number]
  to: [number, number]
}

/** Живые кролики — в те дни они «заполнили двор и дом». */
function rabbits(k: Kit): Rabbit[] {
  const out: Rabbit[] = []
  const coats = ['#d8d0c0', '#8a7a6a', '#b8aa94']
  const paths: [number, number][][] = [
    [
      [-3.4, 0.6],
      [-2.6, 0.75],
      [-1.6, 0.68],
      [-2.2, 0.45],
    ],
    [
      [-1.0, 0.7],
      [-0.5, 0.2],
      [-0.9, -0.05],
      [-1.4, 0.4],
    ],
    [
      [-3.9, -0.4],
      [-3.6, 0.1],
      [-4.0, 0.3],
    ],
  ]
  paths.forEach((path, i) => {
    const g = k.group(path[0][0], 0, path[0][1])
    const m = k.mat(coats[i], { rough: 1 })
    k.ball(0.07, m, 0, 0.07, 0, { parent: g, scale: [0.9, 0.85, 1.3] })
    k.ball(0.045, m, 0, 0.12, 0.08, { parent: g })
    for (const s of [-1, 1]) {
      const ear = k.ball(0.02, m, s * 0.018, 0.18, 0.06, { parent: g, scale: [0.6, 2.4, 0.4] })
      ear.rotation.set(-0.3, 0, s * 0.18)
    }
    k.ball(0.02, k.mat('#efe9dc', { rough: 1 }), 0, 0.08, -0.1, { parent: g })
    out.push({ g, path, i: 0, t0: 0, wait: 0.5 + i * 0.4, from: path[0], to: path[0] })
  })
  return out
}

// ───────────── реквизит в руках ─────────────

/** Ножницы: два полотна на винте, кольца ручек. Лезвия смотрят по продолжению предплечья. */
function scissorsProp(k: Kit, parent: THREE.Object3D): THREE.Group {
  const g = k.group(0, -0.045, 0.012, { parent })
  const steel = k.mat('#c9c6bc', { rough: 0.25, metal: 0.9 })
  const blades: THREE.Group[] = []
  for (const s of [1, -1]) {
    const bl = k.group(0, 0, 0, { parent: g })
    k.box(0.007, 0.08, 0.002, steel, 0, -0.08, s * 0.0015, { parent: bl })
    const rg = new THREE.Mesh(new THREE.TorusGeometry(0.011, 0.0024, 6, 14), steel)
    rg.position.set(s * 0.012, 0.018, 0)
    bl.add(rg)
    k.box(0.003, 0.016, 0.002, steel, s * 0.005, 0, 0, { parent: bl, rz: s * 28 })
    blades.push(bl)
  }
  g.userData.blades = blades
  g.visible = false
  return g
}

function snipBlades(g: THREE.Object3D, open: number): void {
  const b = g.userData.blades as THREE.Group[] | undefined
  if (!b) return
  b[0].rotation.z = open * 0.32
  b[1].rotation.z = -open * 0.32
}

/** «Тяжелая полотняная колбаска» с двадцатью золотыми десятками. */
function goldTube(k: Kit, parent: THREE.Object3D): THREE.Group {
  const g = k.group(0, -0.05, 0.02, { parent })
  const lin = k.texN(cloth('#cbbd98', 'vos-tube'), 1, 1, { rough: 0.95 })
  const m = new THREE.Mesh(new THREE.CapsuleGeometry(0.022, 0.11, 6, 12), lin)
  m.rotation.z = Math.PI / 2
  m.castShadow = true
  g.add(m)
  for (const s of [-1, 1]) ring(0.016, 0.003, k.mat('#6a5a40', { rough: 1 }), g, s * 0.068, 0, 0, [0, 90, 0])
  g.visible = false
  return g
}

/** Тарелка (или блюдо) в руках — у груди. */
function carried(k: Kit, torso: THREE.Object3D, s: number, r = 0.11): THREE.Group {
  const g = k.group(0, 0.2 * s, 0.25 * s, { parent: torso })
  k.lathe(PLATE(r), k.mat('#f1ede4', { rough: 0.3 }), 0, 0, 0, { parent: g })
  g.visible = false
  return g
}

/** Ложка в руке едока. */
function spoon(k: Kit, parent: THREE.Object3D): void {
  const g = k.group(0, -0.04, 0.02, { parent })
  const steel = k.mat('#c9c6bc', { rough: 0.25, metal: 0.9 })
  k.box(0.008, 0.09, 0.003, steel, 0, -0.08, 0, { parent: g })
  k.ball(0.016, steel, 0, -0.09, 0.006, { parent: g, scale: [1, 1.4, 0.35] })
}

/** «Девичий румянец» — на щеках круглой головы (только когда отец Федор выглядывает в дверь). */
function blush(d: Doll, s: number): THREE.Group {
  const g = new THREE.Group()
  const m = new THREE.MeshBasicMaterial({ map: softDisc('#d8705c', 'blush'), color: '#ffffff', transparent: true, opacity: 0.5, depthWrite: false })
  for (const side of [-1, 1]) {
    const c = new THREE.Mesh(new THREE.CircleGeometry(0.046 * s, 18), m)
    const a = side * 46 * D2R
    const r = 0.1135 * s
    c.position.set(Math.sin(a) * r, 0.02 * s, Math.cos(a) * r)
    c.lookAt(Math.sin(a) * r * 2, 0.02 * s, Math.cos(a) * r * 2)
    g.add(c)
  }
  g.visible = false
  d.head.add(g)
  return g
}

const tinted = new Map<string, THREE.MeshStandardMaterial>()
/** Ещё один едок той же внешности: чуть другой тон (вся кукла — в одном материале). */
function tint(d: Doll, color: string): void {
  const base = dollMaterial()
  let m = tinted.get(color)
  if (!m) {
    m = base.clone()
    m.onBeforeCompile = base.onBeforeCompile
    m.customProgramCacheKey = base.customProgramCacheKey
    m.color.set(color)
    tinted.set(color, m)
  }
  const mm = m
  d.root.traverse((o) => {
    if (o instanceof THREE.Mesh && o.material === base) o.material = mm
  })
}

// ───────────── люди ─────────────

type FSt = '' | 'enter' | 'in' | 'peek' | 'mirror' | 'help' | 'pace' | 'knock' | 'trunk' | 'dresser' | 'host'
type MSt = '' | 'table' | 'sit' | 'door' | 'scissors' | 'back' | 'help' | 'cry' | 'away'
const F_STATES: FSt[] = ['enter', 'in', 'peek', 'mirror', 'help', 'pace', 'knock', 'trunk', 'dresser', 'host']
const M_STATES: MSt[] = ['table', 'sit', 'door', 'scissors', 'back', 'help', 'cry', 'away']

const STAND: Pose = { legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], sit: false, lean: 0, twist: 0 }
/** Руки: ножницы у бороды, другая придерживает бороду; кулак занесён и опущен; костяшка у двери… */
const SNIP: Arm = [50, 26, 105, -10]
const HOLD: Arm = [10, 6, 24, 0]
const FIST_UP: Arm = [102, -4, 74, 0]
const FIST_DOWN: Arm = [52, -4, 8, 0]
const KNUCKLE: Arm = [84, -6, 56, -10]
const OFFER: Arm = [76, -8, 18, 0]
const BACKA: Arm = [-36, 16, 26, 0]
const FACE: Arm = [74, -24, 142, -46]
const WHISPER: Arm = [64, -26, 138, -40]
const CARRY: Arm = [40, -14, 72, -30]
const PLACE: Arm = [58, -10, 34, -20]
const REACH: Arm = [46, -8, 62, -24]
const MOUTH: Arm = [60, -22, 138, -48]
const UP_SNIP: Arm = [110, -16, 32, 0]
const UP_HOLD: Arm = [104, -2, 36, 0]
const SHAWL: Arm = [34, -18, 112, -56]
const SEATED = 0.46

interface Props {
  hanger: Hanger
  entrance: THREE.Group
  bedDoor: THREE.Group
  trunk: TrunkRig
  supper: Supper
  dinner: Dinner
  dresser: DresserRig
  floorBooks: THREE.Group
  kapor: THREE.Group
  hair: THREE.Group
  calendar: THREE.Object3D
  rabbits: Rabbit[]
}

function people(k: Kit, P: Props): void {
  let clock = 0
  let ticked = false
  k.anim((t) => {
    clock = t
    ticked = true
  })

  // ── отец Федор: по кукле на каждую стадию стрижки ──
  interface FRec {
    d: Doll
    scissors?: THREE.Group
    tube?: THREE.Group
    blush?: THREE.Group
  }
  const LOOKS: [string, DollLook][] = [
    ['street', FYODOR_STREET],
    ['home', FYODOR_HOME],
    ['skew', FYODOR_SKEW],
    ['wild', FYODOR_WILD],
    ['trim', FYODOR_TRIM],
  ]
  const F: Record<string, FRec> = {}
  for (const [key, look] of LOOKS) {
    const d = doll(k, look, F_IN.x, F_IN.z, { ...STAND, turn: F_IN.turn })
    d.root.visible = false
    k.talker('fyodor', d)
    const rec: FRec = { d }
    if (key !== 'street') {
      rec.scissors = scissorsProp(k, d.armR.c)
      rec.tube = goldTube(k, d.armR.c)
      rec.blush = blush(d, look.h / 1.75)
    }
    F[key] = rec
  }
  let fSt: FSt = ''
  let fKey = ''
  let fBack = false
  let fCur: Doll | null = null
  let fSeq = 0
  let fT0 = 0
  let goldOn = false
  let knocking = false

  const startPace = (my: number, d: Doll) => {
    d.set({ ...STAND, bow: 8, head: [0, 14, 0], armL: ARMS.back, armR: ARMS.back })
    const p = d.root.position
    let i = 0
    if (Math.abs(p.z - PACE[0][1]) > 0.3 || p.x < PACE[0][0] - 0.2 || p.x > PACE[1][0] + 0.2) d.place(PACE[0][0], PACE[0][1], 90)
    else i = p.x < (PACE[0][0] + PACE[1][0]) / 2 ? 1 : 0
    const loop = async (j: number): Promise<void> => {
      if (my !== fSeq || fCur !== d) return
      const [x, z] = PACE[j % 2]
      const q = d.root.position
      await d.pose({ turn: turnTo(q.x, q.z, x, z) }, 0.7)
      if (my !== fSeq) return
      await d.walkTo(x, z, 0.55)
      if (my !== fSeq) return
      await d.wait(0.8 + (j % 3) * 0.4)
      return loop(j + 1)
    }
    void loop(i)
  }

  const enterF = (st: FSt, d: Doll, my: number) => {
    const R = F[fKey]
    if (R.scissors) R.scissors.visible = st === 'mirror'
    if (R.blush) R.blush.visible = st === 'peek'
    switch (st) {
      case 'enter':
        d.place(F_ENTER.x, F_ENTER.z).set({ ...STAND, turn: F_ENTER.turn, bow: 4, head: [0, 2, 0], armL: ARMS.down, armR: ARMS.hat })
        break
      case 'in':
        d.place(F_IN.x, F_IN.z).set({ ...STAND, turn: F_IN.turn, bow: 2, head: [0, -6, 0], armL: ARMS.front, armR: ARMS.front })
        break
      case 'peek':
        d.place(F_PEEK.x, F_PEEK.z).set({ ...STAND, turn: F_PEEK.turn, bow: 34, head: [0, -20, 0], armR: [46, -6, 56, -10], armL: ARMS.down })
        break
      case 'mirror':
        if (fBack) d.place(F_MIR.x, F_MIR.z).set({ ...STAND, turn: turnTo(F_MIR.x, F_MIR.z, M_BACK.x, M_BACK.z), bow: 4, head: [0, 4, 0], armR: OFFER, armL: ARMS.down })
        else d.place(F_MIR.x, F_MIR.z).set({ ...STAND, turn: 180, bow: 4, head: [0, 2, 0], armR: SNIP, armL: HOLD })
        break
      case 'help':
        // «заявил, что этим же вечером должен выехать по делу» — повернулся к матушке
        if (fBack) d.place(F_MIR.x, F_MIR.z).set({ ...STAND, turn: turnTo(F_MIR.x, F_MIR.z, M_BACK.x, M_BACK.z), bow: 2, head: [0, 2, 0], armR: [58, -10, 64, -20], armL: ARMS.down })
        else d.place(F_MIR.x, F_MIR.z).set({ ...STAND, turn: 180, bow: 5, head: [0, 6, 0], armL: ARMS.front, armR: ARMS.front })
        break
      case 'pace':
        startPace(my, d)
        break
      case 'knock':
        d.place(F_KNOCK.x, F_KNOCK.z).set({ ...STAND, turn: F_KNOCK.turn, bow: 10, head: [0, 4, 0], armR: FIST_UP, armL: ARMS.down })
        break
      case 'trunk':
        d.place(F_TRUNK.x, F_TRUNK.z).set({ turn: F_TRUNK.turn, squat: true, bow: 26, head: [0, 22, 0], armR: [52, -4, 10, 0], armL: [44, 10, 46, 0] })
        break
      case 'dresser':
        d.place(F_DRS.x, F_DRS.z).set({ ...STAND, turn: F_DRS.turn, bow: 14, head: [0, 22, 0], armR: [70, -6, 36, 0], armL: ARMS.down })
        break
      case 'host':
        d.place(F_HOST.x, F_HOST.z).set({ ...STAND, turn: F_HOST.turn, bow: 6, head: [0, 6, 0], armL: ARMS.front, armR: ARMS.front })
        break
    }
  }

  const applyF = (f: Flags) => {
    let st = (F_STATES.includes(f.fyodor as FSt) ? f.fyodor : '') as FSt
    let beard = ['skew', 'wild', 'trim'].includes(f.beard) ? f.beard : 'home'
    // воспоминание о домашних обедах: тогда отец Федор был при бороде и встречал едоков
    if (f.diners) {
      st = 'host'
      beard = 'home'
    }
    const key = st === '' ? '' : st === 'enter' ? 'street' : beard
    const back = (st === 'mirror' || st === 'help') && f.mat === 'back'
    goldOn = f.gold === '1'
    for (const r of Object.values(F)) if (r.tube) r.tube.visible = goldOn && r.d === F[key]?.d
    if (st === fSt && key === fKey && back === fBack) return
    const prev = fCur
    const sameState = st === fSt && back === fBack
    fSt = st
    fKey = key
    fBack = back
    for (const r of Object.values(F)) {
      r.d.root.visible = false
      if (r.scissors) r.scissors.visible = false
      if (r.blush) r.blush.visible = false
    }
    if (!st) {
      fCur = null
      fSeq++
      return
    }
    const d = F[key].d
    d.root.visible = true
    fCur = d
    if (F[key].tube) F[key].tube!.visible = goldOn
    if (sameState && prev && prev !== d) {
      // сменилась борода: новая кукла встаёт на место прежней, в той же позе
      d.root.position.copy(prev.root.position)
      for (const c of Object.keys(prev.v)) d.v[c] = prev.v[c]
      const R = F[key]
      if (R.scissors) R.scissors.visible = st === 'mirror'
      if (R.blush) R.blush.visible = st === 'peek'
      if (st === 'pace') startPace(++fSeq, d)
      return
    }
    fSeq++
    fT0 = clock
    enterF(st, d, fSeq)
  }

  // ── матушка Катерина Александровна ──
  const mat = doll(k, MATUSHKA, M_SIT.x, M_SIT.z, { ...STAND })
  const matOut = doll(k, MATUSHKA_OUT, M_AWAY[0][0], M_AWAY[0][1], { ...STAND })
  mat.root.visible = matOut.root.visible = false
  k.talker('mat', mat)
  k.talker('mat', matOut)
  const ms = MATUSHKA.h / 1.75
  const mSci = scissorsProp(k, mat.armR.c)
  const mPlate = carried(k, mat.torso, ms)
  const mDish = carried(k, mat.torso, ms, 0.15)
  let mSt: MSt = ''
  let mKey = ''
  let mSeq = 0
  let flinch = -10
  let entranceTo = 0

  const setTable = async (my: number) => {
    const alive = () => my === mSeq
    const A = M_SIDE
    const B = M_TAB
    mat.place(A.x, A.z).set({ ...STAND, turn: 180, bow: 2, head: [0, 4, 0], armL: ARMS.down, armR: ARMS.down })
    while (alive()) {
      await mat.pose({ turn: 180, bow: 16, armL: [52, -8, 34, -10], armR: [52, -8, 34, -10] }, 0.6)
      if (!alive()) return
      mPlate.visible = true
      await mat.pose({ bow: 4, armL: CARRY, armR: CARRY }, 0.45)
      if (!alive()) return
      await mat.pose({ turn: turnTo(A.x, A.z, B.x, B.z) }, 0.45)
      if (!alive()) return
      await mat.walkTo(B.x, B.z, 0.45)
      if (!alive()) return
      await mat.pose({ turn: 0, bow: 20, armL: PLACE, armR: PLACE }, 0.6)
      if (!alive()) return
      mPlate.visible = false
      await mat.wait(0.35)
      if (!alive()) return
      await mat.pose({ bow: 3, armL: ARMS.down, armR: ARMS.down }, 0.45)
      if (!alive()) return
      await mat.pose({ turn: turnTo(B.x, B.z, A.x, A.z) }, 0.45)
      if (!alive()) return
      await mat.walkTo(A.x, A.z, 0.45)
      if (!alive()) return
    }
  }

  // на обедах — носит блюда вдоль стола
  const serve = async (my: number) => {
    const alive = () => my === mSeq
    const A: [number, number] = [-2.06, -2.0]
    const B: [number, number] = [-3.42, -2.0]
    mat.place(A[0], A[1]).set({ ...STAND, turn: 90, bow: 4, head: [0, 4, 0], armL: CARRY, armR: CARRY })
    while (alive()) {
      await mat.pose({ turn: 90, bow: 16, armL: [52, -8, 34, -10], armR: [52, -8, 34, -10] }, 0.5)
      if (!alive()) return
      mDish.visible = true
      await mat.pose({ bow: 4, armL: CARRY, armR: CARRY }, 0.4)
      if (!alive()) return
      await mat.walkTo(B[0], B[1], 0.5)
      if (!alive()) return
      await mat.pose({ turn: 0, bow: 22, armL: PLACE, armR: PLACE }, 0.6)
      if (!alive()) return
      mDish.visible = false
      await mat.wait(0.6)
      if (!alive()) return
      await mat.pose({ bow: 3, armL: ARMS.down, armR: ARMS.down }, 0.4)
      if (!alive()) return
      await mat.walkTo(A[0], A[1], 0.55)
      if (!alive()) return
    }
  }

  // «накинув платок, побежала к брату за штатской одеждой»
  let mWas: THREE.Vector3 | null = null
  const away = async (my: number) => {
    const alive = () => my === mSeq
    const from = mWas ?? new THREE.Vector3(-1.7, 0, -0.3)
    mat.root.visible = false
    matOut.root.visible = true
    matOut.place(from.x, from.z).set({ ...STAND, turn: turnTo(from.x, from.z, M_AWAY[0][0], M_AWAY[0][1]), bow: 8, head: [0, 6, 0], armL: SHAWL, armR: SHAWL })
    await matOut.walkTo(M_AWAY[0][0], M_AWAY[0][1], 0.9)
    if (!alive()) return
    entranceTo = 82
    await matOut.wait(0.35)
    if (!alive()) return
    await matOut.walkTo(M_AWAY[1][0], M_AWAY[1][1], 0.8)
    if (!alive()) return
    await matOut.walkTo(M_AWAY[2][0], M_AWAY[2][1], 0.8)
    if (!alive()) return
    matOut.root.visible = false
    entranceTo = 0
  }

  const enterM = (st: MSt, my: number, din: boolean) => {
    mSci.visible = st === 'scissors' || st === 'help'
    mPlate.visible = mDish.visible = false
    switch (st) {
      case 'table':
        void (din ? serve(my) : setTable(my))
        break
      case 'sit':
        mat.place(M_SIT.x, M_SIT.z).set({ sit: true, seat: SEATED, turn: 0, bow: 16, head: [0, 12, 0], armL: ARMS.lap, armR: WHISPER })
        break
      case 'door':
        mat.place(M_DOOR.x, M_DOOR.z).set({ ...STAND, turn: M_DOOR.turn, bow: 4, head: [0, 6, 0], armR: KNUCKLE, armL: ARMS.down })
        break
      case 'scissors':
        mat.place(M_SCI.x, M_SCI.z).set({ ...STAND, turn: M_SCI.turn, bow: 8, head: [0, 4, 0], armR: OFFER, armL: ARMS.down })
        break
      case 'back':
        mat.place(M_BACK.x, M_BACK.z).set({ ...STAND, turn: turnTo(M_BACK.x, M_BACK.z, F_MIR.x, F_MIR.z), bow: -8, head: [0, -8, 0], armL: BACKA, armR: BACKA })
        break
      case 'help':
        mat.place(M_HELP.x, M_HELP.z).set({ ...STAND, turn: turnTo(M_HELP.x, M_HELP.z, F_MIR.x, F_MIR.z), bow: 4, head: [0, -12, 0], armR: UP_SNIP, armL: UP_HOLD })
        break
      case 'cry':
        mat.place(M_SIT.x, M_SIT.z).set({ sit: true, seat: SEATED, turn: 0, bow: 22, head: [0, 18, 0], armL: FACE, armR: FACE })
        break
      case 'away':
        void away(my)
        break
    }
  }

  const applyM = (f: Flags) => {
    let st = (M_STATES.includes(f.mat as MSt) ? f.mat : '') as MSt
    const din = !!f.diners
    // на обедах матушка носит блюда
    if (din) st = 'table'
    const key = `${st}|${din}`
    if (key === mKey) return
    mKey = key
    mSt = st
    mSeq++
    mWas = mat.root.visible ? mat.root.position.clone() : null
    mat.root.visible = st !== '' && st !== 'away'
    matOut.root.visible = false
    if (st !== 'away') entranceTo = 0
    if (!st) {
      mSci.visible = mPlate.visible = mDish.visible = false
      return
    }
    // сцену открыли, когда матушка уже ушла к брату, — её нет
    if (st === 'away' && !ticked) return
    enterM(st, mSeq, din)
  }

  // ── гости на домашних обедах ──
  const GUESTS: { look: DollLook; tint?: string }[] = [
    { look: BENDIN },
    { look: KOZLOV },
    { look: DINERS[0] },
    { look: DINERS[1] },
    { look: DINERS[2] },
    { look: TOWNSWOMAN },
    { look: DINERS[0], tint: '#b9ad98' },
    { look: DINERS[1], tint: '#d8cbb4' },
    { look: DINERS[2], tint: '#c4b49c' },
    { look: TOWNSWOMAN, tint: '#bfb3a0' },
    { look: DINERS[0], tint: '#ddd2bf' },
    { look: DINERS[1], tint: '#a89c88' },
    { look: DINERS[2], tint: '#d0c4ae' },
    { look: TOWNSWOMAN, tint: '#ddd2c0' },
  ]
  const guests = GUESTS.map((gl) => {
    const d = doll(k, gl.look, 0, 0, { ...STAND })
    d.root.visible = false
    if (gl.tint) tint(d, gl.tint)
    spoon(k, d.armR.c)
    const pl = carried(k, d.torso, gl.look.h / 1.75, 0.1)
    return { d, pl, seat: null as Seat | null }
  })
  let dinKey = ''
  const applyDiners = (f: Flags) => {
    const n = f.diners === '14' ? 14 : f.diners ? 7 : 0
    const key = String(n)
    P.supper.grp.visible = n === 0
    P.dinner.common.visible = n > 0
    P.dinner.g7.visible = n === 7
    P.dinner.g14.visible = n === 14
    P.calendar.visible = n === 0
    for (const r of P.rabbits) r.g.visible = n > 0
    if (key === dinKey) return
    dinKey = key
    const seats = n === 14 ? SEATS14 : SEATS7
    guests.forEach((gst, i) => {
      const on = i < n
      gst.d.root.visible = on
      gst.pl.visible = false
      gst.seat = on ? seats[i] : null
      if (!on) return
      const s = seats[i]
      gst.d.place(s.x, s.z)
      if (s.kind === 'sit') gst.d.set({ sit: true, seat: SEATED, turn: s.turn, bow: 8, head: [0, 10, 0], armL: ARMS.lap, armR: REACH })
      else {
        gst.pl.visible = true
        gst.d.set({ ...STAND, turn: s.turn, bow: 6, head: [0, 12, 0], armL: CARRY, armR: REACH })
      }
    })
  }

  // ── флаги ──
  let doorAng = 0
  let doorTo = 0
  let trunkK = 0
  let trunkTo = 0
  let lidAng = 0
  let lidTo = 0
  k.flagHooks.push((f) => {
    applyDiners(f)
    applyF(f)
    applyM(f)
    // шляпа и ряса — на вешалке, как только отец Федор их снял
    const home = fSt !== '' && fSt !== 'enter'
    P.hanger.hat.visible = P.hanger.cassock.visible = home
    P.hanger.kerchief.visible = mSt !== 'away' && fSt !== 'trunk' && fSt !== 'dresser'
    // дверь спальни: приоткрыта, когда в неё выглядывают или подают ножницы
    const ajar = f.door === 'ajar' || ((fSt === 'peek' || mSt === 'scissors') && f.door !== 'open')
    doorTo = f.door === 'open' ? 172 : ajar ? 38 : 0
    // сундучок, книги, капор, коробка
    trunkTo = f.trunk === 'out' || f.trunk === 'open' ? 1 : 0
    lidTo = f.trunk === 'open' ? LID_OPEN : 0
    const booksOut = f.books === '1'
    P.floorBooks.visible = booksOut
    P.trunk.booksIn.visible = !booksOut
    P.kapor.visible = f.kapor === '1'
    P.dresser.lidOn.visible = f.box !== '1'
    P.dresser.lidOff.visible = f.box === '1'
    P.dresser.money.visible = f.box === '1'
    P.hair.visible = f.hair === '1'
    if (!ticked) {
      doorAng = doorTo
      trunkK = trunkTo
      lidAng = lidTo
    }
  })

  // ── живая игра ──
  k.anim((t, dt) => {
    const e = 1 - Math.exp(-dt * 5)
    doorAng += (doorTo - doorAng) * e
    P.bedDoor.rotation.y = doorAng * D2R
    const ent = P.entrance.rotation.y / D2R
    P.entrance.rotation.y = (ent + (entranceTo - ent) * (1 - Math.exp(-dt * 3))) * D2R
    trunkK += (trunkTo - trunkK) * (1 - Math.exp(-dt * 3))
    const tk = smooth(0, 1, trunkK)
    P.trunk.root.position.set(lerp(TR_IN.x, TR_OUT.x, tk), 0, lerp(TR_IN.z, TR_OUT.z, tk))
    P.trunk.root.rotation.y = lerp(TR_IN.ry, TR_OUT.ry, smooth(0.35, 1, trunkK)) * D2R
    lidAng += (lidTo - lidAng) * (1 - Math.exp(-dt * 3.5))
    P.trunk.lid.rotation.x = -lidAng * D2R

    // отец Федор
    const d = fCur
    if (d) {
      const v = d.v
      const age = t - fT0
      const R = F[fKey]
      switch (fSt) {
        case 'enter':
          // запыхался после «фривольного полугалопа»
          v.bow = 4 + 2.5 * Math.sin(t * 5.5)
          v.headX = 2 + 2 * Math.sin(t * 5.5 + 0.6)
          v.headY = 16 * Math.sin(t * 0.5)
          break
        case 'in':
          // «глухим голосом стал напевать „Достойно есть“»
          v.twist = 6 * Math.sin(t * 1.1)
          v.headZ = 5 * Math.sin(t * 1.1 + 0.4)
          v.headX = -6 + 3 * Math.sin(t * 2.2)
          v.bow = 2 + 1.5 * Math.sin(t * 2.2)
          if (Math.sin(t * 0.8) > -0.3) d.say(0.4)
          break
        case 'peek':
          v.headY = 6 * Math.sin(t * 0.9)
          if (age > 0.6 && Math.sin(t * 1.3) > 0.5) d.say(0.4)
          break
        case 'mirror':
          if (fBack) {
            // «протягивая ей ножницы, раздраженно сказал»
            v.armR0 = OFFER[0] + 4 * Math.sin(t * 2.4)
            if (Math.sin(t * 1.7) > 0.2) d.say(0.5)
            if (R.scissors) {
              snipBlades(R.scissors, 0)
              R.scissors.rotation.z = 0
            }
          } else {
            // «ножницы скрипели»
            const s = Math.sin(t * 9)
            v.armR2 = SNIP[2] + 5 * s
            v.armR1 = SNIP[1] - 4 * Math.sin(t * 4.5)
            v.headY = 5 * Math.sin(t * 0.7)
            v.headX = 2 + 3 * Math.sin(t * 0.5)
            if (R.scissors) {
              snipBlades(R.scissors, 0.5 + 0.5 * s)
              R.scissors.rotation.z = 1.15
            }
          }
          break
        case 'help':
          if (fBack) {
            v.armR2 = 64 + 16 * Math.sin(t * 2.1)
            if (Math.sin(t * 1.5) > 0) d.say(0.5)
          } else {
            v.headY = 3 * Math.sin(t * 0.4)
            v.headX = 6 + 2 * Math.sin(t * 0.6)
          }
          break
        case 'pace':
          // «пугая жену изменившимся своим лицом, молол чепуху»
          if (Math.sin(t * 1.2) > 0.1) d.say(0.6)
          break
        case 'knock':
          if (!knocking) {
            v.armR0 = FIST_UP[0] + 3 * Math.sin(t * 7)
            v.headX = 4 + 2 * Math.sin(t * 3)
            if (Math.sin(t * 1.4) > 0.3) d.say(0.5)
          }
          break
        case 'trunk':
          if (goldOn) {
            v.armR0 = 84
            v.armR1 = -12
            v.armR2 = 74
            v.headX = 14
          } else {
            const q = Math.sin(t * 1.3)
            v.armR0 = 52 + 8 * q
            v.armR1 = -4
            v.armR2 = 10 + 10 * Math.max(0, q)
            v.bow = 26 + 4 * q
            v.headX = 22
          }
          break
        case 'dresser': {
          const q = Math.sin(t * 1.6)
          v.armR2 = 36 + 12 * q
          v.armR0 = 70 + 4 * q
          break
        }
        case 'host':
          v.bow = 6 + 5 * Math.max(0, Math.sin(t * 0.7))
          if (Math.sin(t * 0.9) > 0.5) d.say(0.6)
          break
      }
    }

    // матушка
    if (mat.root.visible) {
      const v = mat.v
      const fl = smooth(0, 0.08, t - flinch) * (1 - smooth(0.3, 0.9, t - flinch))
      switch (mSt) {
        case 'sit':
          // «присела на стул и боязливо зашептала»
          v.bow = 16 + 3 * Math.sin(t * 1.4) - 14 * fl
          v.headY = 10 * Math.sin(t * 0.6)
          if (Math.sin(t * 1.9) > 0) mat.say(0.4)
          break
        case 'door': {
          if (fSt === 'peek') {
            // «дверь приоткрылась, и в щели показалось лицо отца Федора»
            v.armR0 = 24
            v.armR2 = 40
            v.headY = -24
            v.headX = -6
            break
          }
          // «косточкой согнутого пальца постучала в дверь спальни»
          const ph = t % 2.2
          const tap = ph < 0.9 ? Math.pow(Math.abs(Math.sin((ph * Math.PI) / 0.3)), 4) : 0
          v.armR0 = KNUCKLE[0] + 6 * tap
          v.armR2 = KNUCKLE[2] - 12 * tap
          v.headZ = 6 * Math.sin(t * 0.5)
          break
        }
        case 'scissors':
          v.armR0 = OFFER[0] + 3 * Math.sin(t * 2)
          if (Math.sin(t * 1.3) > 0.6) mat.say(0.4)
          break
        case 'back':
          v.bow = -8 + 2 * Math.sin(t * 1.2)
          if (Math.sin(t * 1.1) > 0.4) mat.say(0.5)
          break
        case 'help': {
          const s = Math.sin(t * 8)
          v.armR2 = UP_SNIP[2] + 8 * s
          v.headX = -12 + 3 * Math.sin(t * 0.9)
          snipBlades(mSci, 0.5 + 0.5 * s)
          if (Math.sin(t * 0.7) > 0.3) mat.say(0.5)
          break
        }
        case 'cry': {
          // плачет: плечи вздрагивают
          const s = Math.max(0, Math.sin(t * 7)) * (0.5 + 0.5 * Math.sin(t * 0.9))
          v.bow = 22 + 4 * s - 10 * fl
          v.headX = 18 + 5 * s
          v.armL1 = FACE[1] + 3 * s
          v.armR1 = FACE[1] + 3 * s
          break
        }
      }
    }

    // гости едят: ложка — от тарелки ко рту
    if (dinKey !== '0' && dinKey !== '')
      guests.forEach((gst, i) => {
        if (!gst.seat) return
        const q = (t * 0.36 + i * 0.29) % 1
        const up = smooth(0.1, 0.32, q) * (1 - smooth(0.6, 0.85, q))
        const v = gst.d.v
        for (let c = 0; c < 4; c++) v['armR' + c] = lerp(REACH[c] ?? 0, MOUTH[c] ?? 0, up)
        v.headX = 12 - up * 10
        v.bow = (gst.seat.kind === 'sit' ? 8 : 6) + (1 - up) * 6
        if (q > 0.36 && q < 0.4 && i % 3 === 0) gst.d.say(0.5)
      })

    // кролики скачут
    if (dinKey !== '0' && dinKey !== '')
      for (const r of P.rabbits) {
        const a = t - r.t0
        if (a > 0.32 + r.wait) {
          r.from = [r.g.position.x, r.g.position.z]
          const tgt = r.path[(r.i + 1) % r.path.length]
          const dx = tgt[0] - r.from[0]
          const dz = tgt[1] - r.from[1]
          const dist = Math.hypot(dx, dz)
          if (dist < 0.12) r.i = (r.i + 1) % r.path.length
          const st = Math.min(0.16, dist)
          r.to = [r.from[0] + (dx / (dist || 1)) * st, r.from[1] + (dz / (dist || 1)) * st]
          r.g.rotation.y = Math.atan2(dx, dz)
          r.t0 = t
          r.wait = 0.25 + ((t * 7.3 + r.i) % 1) * 1.2
        } else {
          const p = clamp01(a / 0.32)
          r.g.position.set(lerp(r.from[0], r.to[0], p), Math.sin(p * Math.PI) * 0.07, lerp(r.from[1], r.to[1], p))
        }
      }
  })

  // ── эффекты ──
  // «Отцу Федору … пришлось даже постучать кулаком по столу. Хотя стучал он осторожно и неумело…»
  const rat = P.supper.rattle
  const rat0 = rat.map((o) => o.position.clone())
  let hitAt = -10
  let lastK = 2
  k.fx('knock', 1.3, (p) => {
    if (p < lastK) hitAt = -10
    lastK = p
    const d = fCur
    if (!d || fSt !== 'knock') return
    knocking = p < 1
    const down = smooth(0, 0.18, p) * (1 - smooth(0.5, 0.95, p))
    for (let c = 0; c < 4; c++) d.v['armR' + c] = lerp(FIST_UP[c] ?? 0, FIST_DOWN[c] ?? 0, down)
    d.v.bow = lerp(10, 19, down)
    if (p >= 0.18 && hitAt < 0) {
      hitAt = clock
      flinch = clock
      d.say(0.6)
    }
  })
  k.anim((t) => {
    const a = t - hitAt
    if (a < 0 || a > 1.4) {
      if (a > 1.4 && a < 1.6) rat.forEach((o, i) => o.position.copy(rat0[i]))
      return
    }
    rat.forEach((o, i) => {
      const amp = 0.012 * (0.6 + ((i * 37) % 10) / 12) * Math.exp(-a * 5)
      o.position.y = rat0[i].y + Math.abs(Math.sin(a * 32 + i)) * amp
      o.position.x = rat0[i].x + Math.sin(a * 23 + i * 2) * amp * 0.4
      o.rotation.z = Math.sin(a * 29 + i * 2) * amp * 3
    })
  })

  // «Волосы сыпались на пол, ножницы скрипели»
  const hairM = k.mat('#5a4430', { rough: 1 })
  const bits = Array.from({ length: 16 }, () => {
    const b = k.box(0.014, 0.003, 0.004, hairM, 0, 0, 0, { cast: false })
    b.visible = false
    return b
  })
  const orig = new THREE.Vector3()
  const drift = bits.map((_, i) => new THREE.Vector3(Math.sin(i * 2.7) * 0.1, 0, -0.03 - Math.abs(Math.cos(i * 1.9)) * 0.08))
  let lastS = 2
  k.fx('snip', 1.6, (p) => {
    if (p < lastS) {
      const d = fCur
      if (d && (fSt === 'mirror' || fSt === 'help')) {
        const s = d.h / 1.75
        orig.copy(d.head.localToWorld(new THREE.Vector3(0, -0.08 * s, 0.11 * s)))
      } else orig.set(MIR.x, 1.38, ZM + 0.45)
    }
    lastS = p
    bits.forEach((b, i) => {
      const q = clamp01(p * 1.25 - i * 0.02)
      b.visible = q > 0 && q < 0.99 && p < 0.99
      b.position.set(orig.x + drift[i].x * q, orig.y - (orig.y - 0.004) * q * q, orig.z + drift[i].z * q)
      b.rotation.set(q * 6 + i, q * 3, q * 5 + i * 0.7)
    })
  })
}

// ───────────── время суток ─────────────

const times: Record<string, TimePreset> = {
  // «15 апреля 1927 года»: за окнами — синие сумерки, в комнатах горят лампы
  evening: {
    sky: ['#0c1424', '#1d2c44', '#3e4e64'],
    sun: { dir: [0.28, 0.5, -0.82], color: '#8ea6c8', power: 1.0 },
    hemi: { sky: '#6a7890', ground: '#3a2c22', power: 0.55 },
    fog: { color: '#1c2028', density: 0.007 },
    exposure: 1.5,
    sat: 0.46,
    stars: 0.35,
    lit: true,
    ink: '#0f0c0a',
    paper: '#efdfc4',
    vignette: 0.6,
  },
  // домашние обеды: дневной свет из окон
  day: {
    sky: ['#9fb0bc', '#cfd3cc', '#ece4cc'],
    sun: { dir: [0.35, 0.62, -0.7], color: '#fff0d4', power: 3.2 },
    hemi: { sky: '#dcdccf', ground: '#6a5644', power: 0.95 },
    fog: { color: '#d6cfbd', density: 0.006 },
    exposure: 1.3,
    sat: 0.46,
    clouds: { color: '#fffaf0', opacity: 0.35 },
    vignette: 0.45,
  },
}

export const vostrikov3d: Scene3D = {
  id: 'vostrikov',
  title: 'Квартира отца Федора',
  fov: 30,
  shadow: { center: [-0.45, 1.3, -0.7], size: 5.2 },
  cast: [FYODOR_STREET, FYODOR_HOME, FYODOR_SKEW, FYODOR_WILD, FYODOR_TRIM, MATUSHKA, MATUSHKA_OUT, BENDIN, KOZLOV, DINERS[0], DINERS[1], DINERS[2], TOWNSWOMAN],
  defaultTime: 'evening',
  times,
  build(k) {
    shell(k)
    attic(k)
    under(k)
    const win = windows(k)
    const ent = entrance(k)
    const bdoor = bedDoor(k)
    const hang = hanger(k)
    const lampada = iconCorner(k)
    sideboard(k)
    const supper = supperTable(k)
    const dinner = dinnerTable(k)
    const lampD = hangingLamp(k)
    const lampB = tableLamp(k)
    bed(k)
    const drs = dresser(k)
    mirror(k)
    lubok(k)
    const trk = trunk(k)
    const floorBooks = k.group(1.78, 0, -0.42)
    books(k, floorBooks, 1)
    const kap = kapor(k)
    const hair = clippings(k)
    // отрывной календарь на перегородке у двери
    const cal = k.group(XA - 0.008, 1.52, -1.5, { ry: -90 })
    k.box(0.15, 0.22, 0.012, k.mat('#5a3e28', { rough: 0.7 }), 0, -0.02, -0.004, { parent: cal })
    k.plane(0.128, 0.19, pic(k, calendarTex(), 0.9), 0, 0.09, 0.004, { parent: cal })
    const rab = rabbits(k)
    people(k, { hanger: hang, entrance: ent, bedDoor: bdoor, trunk: trk, supper, dinner, dresser: drs, floorBooks, kapor: kap, hair, calendar: cal, rabbits: rab })
    // (разработка) ?hotdbg — красные бусины на местах меток
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(vostrikov3d.hotspots)) k.ball(0.025, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })

    // отсвет от стен и потолка — мягкая подсветка спереди
    const bounce = point(k, [-0.4, 2.1, 0.7], '#ffb46e', 1.1, 9, 1.1)
    const fill = point(k, [1.8, 1.35, 0.05], '#ffcc98', 0.95, 4.2, 1.4)
    const wallFill = point(k, [1.75, 1.7, -1.55], '#ffbe80', 0.45, 1.8, 1.6)
    let lit = true
    k.timed.push((time) => {
      lit = time !== 'day'
      for (const L of [lampD, lampB]) L.flame.visible = L.glow.visible = L.spot.visible = L.point.visible = lit
      if (lampD.shade) lampD.shade.emissiveIntensity = lit ? 0.85 : 0
      bounce.color.set(lit ? '#ffb46e' : '#fff0dc')
      bounce.intensity = lit ? 1.1 : 0.9
      fill.intensity = lit ? 0.95 : 0.4
      wallFill.intensity = lit ? 0.45 : 0
      win.sky.map = skyTex(lit ? 'evening' : 'day')
      win.sky.needsUpdate = true
      win.out.map = outsideTex(lit ? 'evening' : 'day')
      win.out.needsUpdate = true
      for (const m of win.tulle) m.emissiveIntensity = lit ? 0.06 : 0.5
    })
    // огонь дрожит
    k.anim((t) => {
      const n = 0.5 * Math.sin(t * 13.1) + 0.3 * Math.sin(t * 23.7 + 1.3) + 0.2 * Math.sin(t * 5.3)
      const f = 1 + n * 0.035
      lampD.flame.scale.set(1 - n * 0.03, 1 + n * 0.06, 1 - n * 0.03)
      lampB.flame.scale.set(1 + n * 0.03, 1 - n * 0.05, 1 + n * 0.03)
      if (lit) {
        lampD.spot.intensity = 15 * f
        lampD.point.intensity = 2.6 * f
        lampB.spot.intensity = 9 * (1 - n * 0.04)
        lampB.point.intensity = 1.6 * (1 - n * 0.04)
      }
      lampD.glow.material.opacity = 0.58 + 0.06 * n
      lampB.glow.material.opacity = 0.6 - 0.06 * n
      lampada.scale.y = 1 + 0.12 * Math.sin(t * 7.3) + 0.06 * Math.sin(t * 17)
    })
  },
  views: {
    wide: { at: [-0.45, 1.32, -0.25], w: 8.4, h: 3.2 },
    table: { at: [-2.2, 0.98, -1.1], w: 2.95, h: 1.7, pitch: 6 },
    entry: { at: [X0 + 0.32, 1.15, -1.0], w: 2.0, h: 2.25, yaw: 52, pitch: 4 },
    mat: { at: [M_SIT.x + 0.05, 1.02, M_SIT.z + 0.18], w: 1.3, h: 1.05, pitch: 16 },
    door: { at: [XA - 0.28, 1.12, -0.62], w: 1.75, h: 2.2, yaw: -50, pitch: 3 },
    bedroom: { at: [1.62, 1.3, -1.0], w: 3.55, h: 2.6 },
    mirror: { at: [1.5, 1.42, -2.02], w: 1.8, h: 1.12, yaw: 20, pitch: 2 },
    lubok: { at: [LUB.x, LUB.y, ZB], w: 0.82, h: 0.62, pitch: 0 },
    death: { at: panelAt(3), w: 0.3, h: 0.3, pitch: 0 },
    yafet: { at: panelAt(2), w: 0.3, h: 0.3, pitch: 0 },
    trunk: { at: [TR_OUT.x - 0.12, 0.44, TR_OUT.z + 0.08], w: 2.1, h: 1.3, pitch: 24 },
    pics: { at: [TR_OUT.x + 0.03, 0.4, TR_OUT.z - 0.2], w: 0.64, h: 0.46, yaw: 14, pitch: 14 },
    books: { at: [1.84, 0.05, -0.44], w: 1.05, h: 0.62, pitch: 38 },
    dresser: { at: [0.5, 0.98, -1.95], w: 1.35, h: 1.05, yaw: 16, pitch: 22 },
    diners: { at: [-2.1, 1.0, -0.75], w: 4.1, h: 2.2, pitch: 8 },
    fyodor: { at: [1.25, 1.45, -2.02], w: 0.95, h: 0.62, yaw: 22, pitch: 2 },
  },
  hotspots: {
    mirror: [MIR.x, MIR.y + 0.24, ZM],
    lubok: [LUB.x, LUB.y - 0.16, ZB + 0.02],
    death: panelAt(3),
    yafet: panelAt(2),
    trunk: [TR_OUT.x + 0.1, 0.3, TR_OUT.z + 0.12],
    pics: [TR_OUT.x, 0.46, TR_OUT.z - 0.16],
    books: [1.78, 0.1, -0.42],
    kapor: [2.4, 0.12, -0.5],
    box: [CANDY[0], CANDY[1] + 0.1, CANDY[2]],
    cassock: [X0 + 0.16, 1.15, -0.5],
    table: [TABLE.x, TABLE.h + 0.1, TABLE.z],
    bendin: [SEATS7[0].x, 1.26, SEATS7[0].z],
    kozlov: [SEATS7[1].x, 1.24, SEATS7[1].z],
  },
}
