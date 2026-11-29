// Комната Ипполита Матвеевича в домике тёщи — в объёме. «Пятница, 15 апреля 1927 года», половина восьмого утра.
// «Полутемный домик»: одно окно, железная кровать с шишечками, тумбочка с будильником, пенсне и «морозным,
// с жилкой» стаканом горячего молока; венский стул, на котором ждут «довоенные штучные брюки», «короткие
// мягкие сапоги», «лунный жилет» и «люстриновый пиджачок»; умывальник с зеркалом, «чугунная лампа с ядром,
// дробью и пыльными стеклянными цацками», дверь в сени и немытые калоши.
// Домик показан в разрезе, как кукольный: передней стены нет; когда кадр вытягивается (узкий экран),
// над потолком виден чердак под крышей, а под полом — лаги и земля.
//
// Флаги — те же, что у плоской сцены:
//   blur=1 — пенсне ещё на тумбочке, Ипполит Матвеевич лежит в постели;
//   без legs и blur — сидит на краю кровати в ночной рубашке, пенсне на носу;
//   legs=1 — брюки и сапоги надеты, на нём сорочка;  top=1 — жилет и пиджачок, он у зеркала (виден в зеркале);
//   kl=1 — входит Клавдия Ивановна, он идёт ей навстречу.
// Эффекты: focus — надетое пенсне блеснуло;  lamp — от пушечного голоса тёщи дрожит чугунная лампа.
// Глава IV (флаг ipp — куклы главы I прячутся):
//   ipp = dye   — в сорочке у умывальника «с омерзением стал поливать голову и усы «Титаником»» (волосы мокрые, чёрные;
//                 в зеркале — то же);  stink=1 — «по квартире распространилось зловоние» (зеленоватый чад);
//   ipp = comb  — после обеда у зеркала с трудом расчёсывает слипшиеся усы: «черный цвет оказался с несколько
//                 зеленоватым отливом»;
//   ipp = list  — сидит на кровати: из «тещиной шкатулки» вынул «список драгоценностей»;
//   ipp = money — пересчитывает «все наличные деньги»;
//   ipp = lock  — в пальто и шляпе, в дверях: «запер квартиру, спрятал ключи в задний карман».

import * as THREE from 'three'
import type { Scene3D, TimePreset } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Doll, type DollLook, type Pose } from '../../../src/stage3d/doll'
import { tree, type Flags, type Kit } from '../../../src/stage3d/kit'
import { canvasTex, mud, planks, plaster, roofTin, speckle, stains, wallpaper } from '../../../src/stage3d/textures'
import { IPPOLIT, IPPOLIT_DYED_COAT, KLAVDIA } from './cast'
import { IPP_DYED_TINT, IPP_SHIRT_WET } from './cast/ch04'

const INK = '#1c1915'
const RED = '#c8321f'
const GOLD = '#d7a03a'
const D2R = Math.PI / 180

// общие помощники — в parts/shapes.ts
import { drape, glintSprite, marbleTex, oval, rect, rod, soft, taper, type P2 } from './parts/shapes'

// ───────────── фактуры комнаты ─────────────

/** «Довоенные штучные брюки» — в полоску. */
function trouserTex(): THREE.CanvasTexture {
  return canvasTex('bd-trousers', 128, 128, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#57545e'
    ctx.fillRect(0, 0, w, h)
    for (let x = 0; x < w; x += 16) {
      ctx.fillStyle = 'rgba(166,162,176,0.62)'
      ctx.fillRect(x + 2, 0, 2, h)
      ctx.fillStyle = 'rgba(26,24,30,0.45)'
      ctx.fillRect(x + 9, 0, 1, h)
    }
    speckle(ctx, w, h, rnd, 500, 0.1)
  })
}

/** «Лунный жилет, усыпанный мелкой серебряной звездой». */
function vestTex(): THREE.CanvasTexture {
  return canvasTex('bd-vest', 128, 128, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#c8d3dd'
    ctx.fillRect(0, 0, w, h)
    for (let y = 0; y < h; y += 3) {
      ctx.fillStyle = `rgba(255,255,255,${0.04 + rnd() * 0.05})`
      ctx.fillRect(0, y, w, 1)
    }
    ctx.fillStyle = '#fbfdff'
    for (let y = 0; y < h; y += 16)
      for (let x = 0; x < w; x += 16) {
        const cx = x + 8 + ((y / 16) % 2 ? 8 : 0) - 4
        const cy = y + 8
        ctx.beginPath()
        for (let i = 0; i < 10; i++) {
          const a = (i / 10) * Math.PI * 2 - Math.PI / 2
          const rr = i % 2 ? 1.4 : 3.3
          ctx.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr)
        }
        ctx.closePath()
        ctx.fill()
      }
  })
}

/** Стёганое атласное одеяло. */
function quiltTex(): THREE.CanvasTexture {
  return canvasTex('bd-quilt', 256, 256, (ctx, w, h, rnd) => {
    const g = ctx.createLinearGradient(0, 0, w, h)
    g.addColorStop(0, '#a2382a')
    g.addColorStop(0.5, '#b4483a')
    g.addColorStop(1, '#962f22')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    // атласный отлив в каждом ромбе
    for (let y = 0; y < h; y += 32)
      for (let x = 0; x < w; x += 32) {
        const r = ctx.createRadialGradient(x + 13, y + 12, 1, x + 16, y + 16, 18)
        r.addColorStop(0, 'rgba(255,214,190,0.22)')
        r.addColorStop(1, 'rgba(255,214,190,0)')
        ctx.fillStyle = r
        ctx.fillRect(x, y, 32, 32)
      }
    ctx.strokeStyle = 'rgba(52,10,6,0.6)'
    ctx.lineWidth = 2.2
    for (let i = -w; i < w * 2; i += 32) {
      ctx.beginPath()
      ctx.moveTo(i, 0)
      ctx.lineTo(i + h, h)
      ctx.stroke()
      ctx.beginPath()
      ctx.moveTo(i, h)
      ctx.lineTo(i + h, 0)
      ctx.stroke()
    }
    stains(ctx, w, h, rnd, 5, 0.1, 0.5)
  })
}

/** Полотенце-рушник с красной вышивкой и бахромой. */
function towelTex(): THREE.CanvasTexture {
  return canvasTex('bd-towel', 128, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#efe9dc'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < w; i += 2) {
      ctx.fillStyle = `rgba(0,0,0,${0.02 + rnd() * 0.03})`
      ctx.fillRect(i, 0, 1, h)
    }
    const y0 = h * 0.72
    ctx.fillStyle = '#b52d1d'
    ctx.fillRect(0, y0, w, 3)
    ctx.fillRect(0, y0 + 40, w, 3)
    for (let x = 4; x < w; x += 24) {
      ctx.beginPath()
      ctx.moveTo(x, y0 + 21)
      ctx.lineTo(x + 10, y0 + 8)
      ctx.lineTo(x + 20, y0 + 21)
      ctx.lineTo(x + 10, y0 + 34)
      ctx.closePath()
      ctx.fill()
    }
    ctx.fillStyle = '#efe9dc'
    for (let x = 4; x < w; x += 24) ctx.fillRect(x + 8, y0 + 19, 4, 4)
    ctx.strokeStyle = 'rgba(206,196,176,0.95)'
    for (let x = 1; x < w; x += 3) {
      ctx.beginPath()
      ctx.moveTo(x, h - 18)
      ctx.lineTo(x + rnd() * 2 - 1, h)
      ctx.stroke()
    }
    ctx.clearRect(0, h - 4, w, 4)
  })
}

/** Фотокарточка покойной жены, Мари, — в высокой причёске. */
function marieTex(): THREE.CanvasTexture {
  return canvasTex('bd-marie', 128, 160, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#e6d9bc'
    ctx.fillRect(0, 0, w, h)
    const g = ctx.createRadialGradient(w / 2, h * 0.45, 8, w / 2, h * 0.45, w * 0.6)
    g.addColorStop(0, '#cbb38b')
    g.addColorStop(0.72, '#a48761')
    g.addColorStop(1, '#e6d9bc')
    ctx.fillStyle = g
    ctx.beginPath()
    ctx.ellipse(w / 2, h * 0.47, w * 0.4, h * 0.41, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#3e2c1e'
    ctx.beginPath()
    ctx.moveTo(w * 0.18, h * 0.88)
    ctx.quadraticCurveTo(w * 0.22, h * 0.6, w * 0.5, h * 0.58)
    ctx.quadraticCurveTo(w * 0.78, h * 0.6, w * 0.82, h * 0.88)
    ctx.closePath()
    ctx.fill()
    ctx.fillStyle = '#382718'
    ctx.beginPath()
    ctx.ellipse(w * 0.5, h * 0.31, w * 0.15, h * 0.085, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.beginPath()
    ctx.ellipse(w * 0.5, h * 0.215, w * 0.08, h * 0.05, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#d8bf99'
    ctx.fillRect(w * 0.45, h * 0.47, w * 0.1, h * 0.12)
    ctx.beginPath()
    ctx.ellipse(w * 0.5, h * 0.4, w * 0.105, h * 0.1, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#efe2c0'
    ctx.beginPath()
    ctx.arc(w * 0.5, h * 0.625, 2.6, 0, Math.PI * 2)
    ctx.fill()
    speckle(ctx, w, h, rnd, 900, 0.12)
    stains(ctx, w, h, rnd, 5, 0.15, 0.6)
  })
}

/** Циферблат будильника: «проснулся в половине восьмого». */
function dialTex(): THREE.CanvasTexture {
  return canvasTex('bd-dial', 128, 128, (ctx, w) => {
    const c = w / 2
    ctx.fillStyle = '#f2ead6'
    ctx.beginPath()
    ctx.arc(c, c, c - 2, 0, Math.PI * 2)
    ctx.fill()
    ctx.strokeStyle = INK
    ctx.lineWidth = 3
    ctx.stroke()
    ctx.fillStyle = INK
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2
      ctx.save()
      ctx.translate(c + Math.sin(a) * (c - 14), c - Math.cos(a) * (c - 14))
      ctx.rotate(a)
      ctx.fillRect(-2, -6, 4, 12)
      ctx.restore()
    }
    const hand = (a: number, len: number, wd: number) => {
      ctx.save()
      ctx.translate(c, c)
      ctx.rotate(a)
      ctx.fillRect(-wd / 2, -len, wd, len + 6)
      ctx.restore()
    }
    hand((7.5 / 12) * Math.PI * 2, c * 0.5, 6)
    hand(Math.PI, c * 0.78, 4)
    ctx.beginPath()
    ctx.arc(c, c, 5, 0, Math.PI * 2)
    ctx.fill()
  })
}

/** Домотканый половик. */
function rugTex(): THREE.CanvasTexture {
  return canvasTex('bd-rug', 128, 256, (ctx, w, h, rnd) => {
    const cols = ['#6f6a5c', '#a2967a', '#5b6672', '#c2ae84', '#7b4c3c', '#a8402f', '#8a8472', '#4f4a40']
    let y = 0
    let i = 0
    while (y < h) {
      const hh = 8 + Math.floor(rnd() * 14)
      ctx.fillStyle = cols[i++ % cols.length]
      ctx.fillRect(0, y, w, hh)
      y += hh
    }
    for (let x = 0; x < w; x += 3) {
      ctx.fillStyle = `rgba(0,0,0,${0.06 + rnd() * 0.07})`
      ctx.fillRect(x, 0, 1, h)
    }
    speckle(ctx, w, h, rnd, 1500, 0.15)
  })
}

/** Изразцы печки — белые, с синим узором. */
function tileTex(): THREE.CanvasTexture {
  return canvasTex('bd-tiles', 128, 128, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#e8e4d8'
    ctx.fillRect(0, 0, w, h)
    const s = 32
    for (let y = 0; y < h; y += s)
      for (let x = 0; x < w; x += s) {
        ctx.fillStyle = 'rgba(255,255,255,0.55)'
        ctx.fillRect(x + 3, y + 3, s - 8, 3)
        ctx.strokeStyle = '#3f5f86'
        ctx.lineWidth = 1.6
        ctx.beginPath()
        ctx.arc(x + s / 2, y + s / 2, 7, 0, Math.PI * 2)
        ctx.stroke()
        for (const [cx, cy] of [
          [x, y],
          [x + s, y],
          [x, y + s],
          [x + s, y + s],
        ]) {
          ctx.beginPath()
          ctx.arc(cx, cy, 5, 0, Math.PI * 2)
          ctx.stroke()
        }
        ctx.fillStyle = 'rgba(60,50,40,0.5)'
        ctx.fillRect(x, y, s, 1.5)
        ctx.fillRect(x, y, 1.5, s)
      }
    speckle(ctx, w, h, rnd, 400, 0.08)
  })
}

/** Кружевной подзор с фестонами (прозрачные дырочки). */
function laceTex(): THREE.CanvasTexture {
  return canvasTex('bd-lace', 256, 64, (ctx, w, h) => {
    ctx.fillStyle = '#f3efe4'
    ctx.fillRect(0, 0, w, h * 0.7)
    for (let x = 0; x < w; x += 32) {
      ctx.beginPath()
      ctx.arc(x + 16, h * 0.7, 16, 0, Math.PI)
      ctx.fill()
    }
    ctx.globalCompositeOperation = 'destination-out'
    for (let x = 0; x < w; x += 16)
      for (let y = 8; y < h * 0.66; y += 12) {
        ctx.beginPath()
        ctx.arc(x + 8 + ((y - 8) / 12) % 2 * 8, y, 3, 0, Math.PI * 2)
        ctx.fill()
      }
    for (let x = 0; x < w; x += 32) {
      ctx.beginPath()
      ctx.arc(x + 16, h * 0.76, 7, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.globalCompositeOperation = 'source-over'
  })
}

/** Кисея занавесок — в мелкую горошинку. */
function muslinTex(): THREE.CanvasTexture {
  return canvasTex('bd-muslin', 64, 64, (ctx, w, h, rnd) => {
    ctx.fillStyle = 'rgba(246,242,230,0.6)'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = 'rgba(255,255,255,0.92)'
    for (let y = 4; y < h; y += 8)
      for (let x = 4; x < w; x += 8) {
        ctx.beginPath()
        ctx.arc(x + ((y - 4) / 8) % 2 * 4, y, 1.2, 0, Math.PI * 2)
        ctx.fill()
      }
    for (let i = 0; i < w; i += 2) {
      ctx.fillStyle = `rgba(200,190,170,${rnd() * 0.08})`
      ctx.fillRect(i, 0, 1, h)
    }
  })
}

/** Стакан «морозный, с жилкой». */
function frostTex(): THREE.CanvasTexture {
  return canvasTex('bd-frost', 64, 64, (ctx, w, h, rnd) => {
    ctx.fillStyle = 'rgba(232,240,238,0.55)'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 300; i++) {
      ctx.fillStyle = `rgba(255,255,255,${rnd() * 0.5})`
      ctx.fillRect(rnd() * w, rnd() * h, 1.5, 1.5)
    }
    ctx.strokeStyle = 'rgba(110,130,130,0.85)'
    ctx.lineWidth = 1.3
    ctx.beginPath()
    ctx.moveTo(w * 0.3, 0)
    ctx.lineTo(w * 0.36, h * 0.35)
    ctx.lineTo(w * 0.31, h * 0.7)
    ctx.lineTo(w * 0.35, h)
    ctx.stroke()
  })
}

/** Кирпич печной трубы. */
function brickTex(): THREE.CanvasTexture {
  return canvasTex('bd-brick', 128, 128, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#76685c'
    ctx.fillRect(0, 0, w, h)
    for (let y = 0; y < h; y += 16)
      for (let x = -32; x < w; x += 32) {
        const ox = (y / 16) % 2 ? 16 : 0
        ctx.fillStyle = `rgb(${128 + rnd() * 40},${60 + rnd() * 20},${44 + rnd() * 16})`
        ctx.fillRect(x + ox + 1, y + 1, 30, 14)
      }
    speckle(ctx, w, h, rnd, 800, 0.15)
  })
}

// ───────────── размеры и места ─────────────

/** Внутренние грани стен, срез «четвёртой стены» (ZF), срез потолка и чердака (ZC), высота, толщина. */
const X0 = -2.9
const X1 = 2.9
const ZB = -2.2
const ZF = 1.6
const ZC = 1.0
const H = 2.75
const T = 0.2
const OUT = X0 - T

const BED = { x0: -2.86, x1: -1.92, zh: -2.12, zf: -0.24, top: 0.58 }
const BX = (BED.x0 + BED.x1) / 2
const TABLE = { x: -1.53, z: -1.98, h: 0.62 }
const CHAIR = { x: -0.42, z: -1.14, turn: 26 }
const LAMP = { x: 0.26, z: -0.82 }
const WASH = { x: 0.92, z: -1.99, h: 0.82 }
const MIR = { x: 0.92, y: 1.67, rx: 0.24, ry: 0.32 }
/** Плоскость зеркального стекла. */
const ZM = ZB + 0.016
const DOOR = { x0: 1.92, x1: 2.8, h: 2.05 }
const WIN = { x0: -2.62, x1: -1.7, y0: 1.12, y1: 2.32 }

// где стоят герои
const LIE_AT: P2 = [BX, -1.3]
const SIT_AT: P2 = [-2.04, -1.12]
const LEGS_AT: P2 = [-1.2, -0.82]
const MIRROR_AT: P2 = [1.0, -1.36]
const MEET_AT: P2 = [1.22, -1.22]
const KL_AT: P2 = [2.04, -1.2]
const HALL_IN: P2 = [2.36, -3.4]
const DOORWAY: P2 = [2.36, -2.02]

// ───────────── дом в разрезе ─────────────

function shell(k: Kit): void {
  const g = k.group()
  const logTex = planks('#6a4f35', { dir: 'h', n: 9, worn: 0.9, key: 'bd-logs' })
  const logs = k.texN(logTex, 3, 2, { rough: 1 })
  const wpTex = wallpaper('#cdb98a', '#c2aa77', '#a68d5a')
  const W = X1 - X0 + 2 * T
  // задняя стена: окно, овал зеркала (за ним — «зазеркалье»), дверь в сени — вырезом снизу
  const dl = DOOR.x0 - OUT
  const dr = DOOR.x1 - OUT
  const outline: P2[] = [
    [0, 0],
    [dl, 0],
    [dl, DOOR.h],
    [dr, DOOR.h],
    [dr, 0],
    [W, 0],
    [W, H + 0.06],
    [0, H + 0.06],
  ]
  const holes = [rect(WIN.x0 - OUT, WIN.y0, WIN.x1 - WIN.x0, WIN.y1 - WIN.y0), oval(MIR.x - OUT, MIR.y, MIR.rx, MIR.ry)]
  k.extrude(outline, T, k.tex(logTex, [1.6, 1.6], { rough: 1 }), OUT, 0, ZB, { parent: g, holes })
  // полосатые обои — «полутемный домик», выцветшие, с подтёками
  k.extrude(outline, 0.006, k.tex(wpTex, [0.62, 0.62], { rough: 0.95 }), OUT, 0, ZB + 0.006, { parent: g, holes, cast: false })
  // боковые стены: сруб и обои изнутри
  for (const s of [-1, 1]) {
    const xi = s < 0 ? X0 : X1
    k.box(T, H + 0.3, ZF - ZB + T, logs, xi + (s * T) / 2, -0.06, (ZF + ZB - T) / 2, { parent: g })
    k.plane(ZF - ZB, H, k.texN(wpTex, (ZF - ZB) / 0.62, H / 0.62, { rough: 0.95 }), xi - s * 0.004, H / 2, (ZF + ZB) / 2, { parent: g, ry: -s * 90 })
  }
  // крашеный дощатый пол
  k.box(W, 0.06, ZF - ZB + T, k.texN(planks('#86563a', { dir: 'v', n: 7, worn: 0.9, key: 'bd-floor' }), 6.2, 4, { rough: 0.8 }), 0, -0.06, (ZF + ZB - T) / 2, { parent: g })
  // беленый потолок
  k.box(W, 0.05, ZC - ZB + T, k.texN(plaster('#e7e1cf', { worn: 0.7, key: 'bd-ceil' }), 3, 2, { rough: 1 }), 0, H, (ZC + ZB - T) / 2, { parent: g })
  k.box(W, 0.05, 0.012, k.mat('#5b4532', { rough: 1 }), 0, H, ZC, { parent: g }) // торец подшивки
  // плинтус и галтель
  const base = k.mat('#4d3726', { rough: 0.8 })
  k.box(DOOR.x0 - X0, 0.12, 0.024, base, (X0 + DOOR.x0) / 2, 0, ZB + 0.012, { parent: g })
  k.box(X1 - DOOR.x1, 0.12, 0.024, base, (X1 + DOOR.x1) / 2, 0, ZB + 0.012, { parent: g })
  for (const s of [-1, 1]) k.box(0.024, 0.12, ZF - ZB, base, s * (X1 - 0.012), 0, (ZF + ZB) / 2, { parent: g })
  const corn = k.mat('#ddd6c2', { rough: 1 })
  k.box(X1 - X0, 0.05, 0.05, corn, 0, H - 0.05, ZB + 0.025, { parent: g })
  for (const s of [-1, 1]) k.box(0.05, 0.05, ZC - ZB, corn, s * (X1 - 0.025), H - 0.05, (ZC + ZB) / 2, { parent: g })
  k.bake(g)
}

/** Чердак под железной крышей: балки торцами, засыпка, стропила, боров к трубе, сундук и веники. */
function attic(k: Kit): THREE.Sprite[] {
  const g = k.group()
  const wood = k.mat('#5b432d', { rough: 1 })
  const woodD = k.mat('#3e2d1f', { rough: 1 })
  const zb = ZB - T
  const deep = ZC - zb
  const zc = (ZC + zb) / 2
  for (const x of [-2.6, -1.7, -0.8, 0.1, 1.0, 1.9, 2.8]) k.box(0.13, 0.17, deep, woodD, x, H + 0.05, zc, { parent: g })
  k.box(X1 - X0 + 2 * T, 0.13, deep, k.texN(mud(), 2, 1, { rough: 1 }), 0, H + 0.05, zc, { parent: g })
  // доски-ходовые поверх балок
  k.box(0.32, 0.025, deep - 0.3, k.mat('#7d6448', { rough: 1 }), -0.35, H + 0.22, zc + 0.1, { parent: g })
  // крыша: два ската, конёк вдоль глубины — в разрезе виден треугольник
  const eaveX = 3.55
  const eaveY = H + 0.3
  const ridgeY = 5.0
  const ang = Math.atan2(ridgeY - eaveY, eaveX)
  const slope = Math.hypot(eaveX, ridgeY - eaveY)
  const len = ZC - (zb - 0.35)
  const zr = (ZC + zb - 0.35) / 2
  const tin = k.texN(roofTin('#5c4a3e'), 6, 3, { rough: 0.7, metal: 0.25 })
  for (const s of [-1, 1]) {
    const mx = (s * eaveX) / 2
    const my = (eaveY + ridgeY) / 2
    k.box(slope + 0.08, 0.03, len, wood, mx, my, zr, { parent: g, rz: (-s * ang) / D2R })
    k.box(slope + 0.22, 0.024, len + 0.05, tin, mx + s * 0.03 * Math.sin(ang), my + 0.03 * Math.cos(ang), zr, { parent: g, rz: (-s * ang) / D2R })
    // стропила
    for (const z of [zb + 0.1, -1.55, -0.65, 0.25, ZC - 0.06]) {
      k.box(slope, 0.12, 0.07, wood, mx - s * 0.12 * Math.sin(ang), my - 0.12 * Math.cos(ang), z, { parent: g, rz: (-s * ang) / D2R })
    }
  }
  const yTie = 4.15
  const xTie = (eaveX * (ridgeY - yTie)) / (ridgeY - eaveY) - 0.1
  for (const z of [-1.55, -0.65, 0.25, ZC - 0.06]) k.box(xTie * 2, 0.1, 0.06, wood, 0, yTie - 0.16, z, { parent: g })
  k.box(0.1, 0.12, len, woodD, 0, ridgeY - 0.25, zr, { parent: g })
  // задний фронтон со слуховым окошком
  const ty = H + 0.24
  const gableTop = ridgeY - 0.08
  const sideY = ridgeY - (3.1 / eaveX) * (ridgeY - eaveY) - 0.05
  k.extrude(
    [
      [-3.1, 0],
      [3.1, 0],
      [3.1, sideY - ty],
      [0, gableTop - ty],
      [-3.1, sideY - ty],
    ],
    0.12,
    k.texN(planks('#6a4f35', { dir: 'v', n: 10, worn: 0.8, key: 'bd-gable' }), 4, 1, { rough: 1 }),
    0,
    ty,
    zb + 0.12,
    { parent: g, holes: [oval(0, 1.0, 0.24, 0.24, 20)] },
  )
  k.plane(0.5, 0.5, k.glow('#efe8d2', 1), 0, ty + 1.0, zb - 0.02, { parent: g })
  // кирпичная труба: боров по чердаку от печки в сенях
  const brick = k.texN(brickTex(), 1, 3, { rough: 1 })
  const tx = 2.08
  const tz = -1.82
  k.box(0.42, 1.95, 0.42, brick, tx, H + 0.18, tz, { parent: g })
  k.box(0.52, 0.08, 0.52, k.texN(brickTex(), 1, 1, { rough: 1 }), tx, H + 2.13, tz, { parent: g })
  k.box(0.36, 0.32, tz - zb, k.texN(brickTex(), 2, 1, { rough: 1 }), tx, H + 0.18, (tz + zb) / 2, { parent: g })
  // старый сундук и берёзовые веники
  const chest = k.group(-1.7, H + 0.18, -1.25, { parent: g, ry: 12 })
  k.box(0.72, 0.36, 0.42, k.mat('#5a3a24', { rough: 0.9 }), 0, 0, 0, { parent: chest })
  k.box(0.74, 0.08, 0.44, k.mat('#4a2f1c', { rough: 0.9 }), 0, 0.36, 0, { parent: chest })
  for (const x of [-0.22, 0.22]) k.box(0.04, 0.45, 0.45, k.mat('#2a2622', { rough: 0.6, metal: 0.5 }), x, 0, 0, { parent: chest })
  const broom = k.mat('#4f5136', { rough: 1 })
  for (const [x, z] of [
    [-0.55, -0.62],
    [-0.28, -0.68],
    [-0.02, -0.6],
  ]) {
    k.cyl(0.07, 0.015, 0.36, broom, x, yTie - 0.55, z, { parent: g })
    rod(k, [x, yTie - 0.19, z], [x, yTie - 0.12, z], 0.004, woodD, g, 4)
  }
  k.bake(g)
  // дымок из трубы
  return [0, 1, 2, 3].map((i) => k.puff('#d8d0bc', 0.6, tx, H + 2.4 + i * 0.4, tz, 0.35))
}

/** Под полом: лаги торцами, бутовый фундамент, земля (и двор за домом). */
function under(k: Kit): void {
  const g = k.group()
  const wood = k.mat('#4a3626', { rough: 1 })
  for (const x of [-2.7, -1.8, -0.9, 0, 0.9, 1.8, 2.7]) k.box(0.14, 0.14, ZF - ZB + T, wood, x, -0.2, (ZF + ZB - T) / 2, { parent: g })
  const stone = k.texN(plaster('#8c857a', { worn: 1, key: 'bd-stone' }), 2, 1, { rough: 1 })
  for (const s of [-1, 1]) k.box(0.42, 0.5, ZF - ZB + T, stone, s * (X1 + T / 2), -0.62, (ZF + ZB - T) / 2, { parent: g })
  k.box(X1 - X0 + 2 * T + 0.2, 0.5, 0.42, stone, 0, -0.62, ZB - T / 2, { parent: g })
  k.box(40, 3, 40, k.texN(mud(), 16, 16, { rough: 1 }), 0, -3.55, ZF - 20, { parent: g })
  k.bake(g)
}

/**
 * Двор за окном — «полная диковинного весеннего света» улица: из полутёмной комнаты он кажется
 * пересвеченным, как на снимке, — светлая даль с едва намеченными забором и соседской крышей,
 * а перед ней тёмным кружевом голые ветви.
 */
function yard(k: Kit): void {
  const far = canvasTex('bd-yard', 256, 256, (ctx, w, h, rnd) => {
    const g = ctx.createLinearGradient(0, 0, 0, h)
    g.addColorStop(0, 'rgba(236,238,228,0)')
    g.addColorStop(0.14, 'rgba(238,238,226,1)')
    g.addColorStop(0.62, '#f6f0dc')
    g.addColorStop(1, '#ece2c6')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    // соседская крыша и сруб — едва-едва
    ctx.fillStyle = 'rgba(150,140,124,0.32)'
    ctx.beginPath()
    ctx.moveTo(30, 196)
    ctx.lineTo(70, 158)
    ctx.lineTo(150, 158)
    ctx.lineTo(186, 196)
    ctx.closePath()
    ctx.fill()
    ctx.fillStyle = 'rgba(170,158,138,0.26)'
    ctx.fillRect(42, 196, 136, 40)
    ctx.fillStyle = 'rgba(120,112,100,0.25)'
    for (const x of [62, 104, 146]) ctx.fillRect(x, 206, 16, 18)
    // забор
    ctx.fillStyle = 'rgba(140,128,110,0.3)'
    for (let x = 0; x < w; x += 7) ctx.fillRect(x, 214 + rnd() * 4, 5, 42)
    ctx.fillRect(0, 222, w, 3)
  })
  const light = k.glow('#ffffff', 1, far)
  k.plane(26, 14, light, -3, 5.6, -10)
  // вечером даль гаснет, ночью за окном темно (глава IV: бессонная ночь Ипполита Матвеевича)
  k.timed.push((time) => {
    light.color.set(time === 'night' ? '#1c2630' : time === 'evening' ? '#9a9080' : '#ffffff')
  })
  const t = tree(k, -2.6, -4.6, 7.4, '#2e2620', 5)
  t.position.y = -0.55
  const t2 = tree(k, 2.4, -7.5, 8.2, '#3a3029', 9)
  t2.position.y = -0.55
}

/** Окно с форточкой, подоконник с геранью, кисейные занавески на шнурке. */
function windowSet(k: Kit): THREE.Mesh[] {
  const g = k.group()
  const frame = k.mat('#e9e2cf', { rough: 0.85 })
  const glass = k.mat('#cddcd9', { rough: 0.08, metal: 0.2, transparent: true, opacity: 0.16 })
  const w = WIN.x1 - WIN.x0
  const h = WIN.y1 - WIN.y0
  const cx = (WIN.x0 + WIN.x1) / 2
  const zf = ZB - 0.07
  const b = 0.055
  // беленые откосы
  k.box(0.014, h, T, frame, WIN.x0 + 0.007, WIN.y0, ZB - T / 2, { parent: g })
  k.box(0.014, h, T, frame, WIN.x1 - 0.007, WIN.y0, ZB - T / 2, { parent: g })
  k.box(w, 0.014, T, frame, cx, WIN.y1 - 0.014, ZB - T / 2, { parent: g })
  // коробка, импост, фрамуга
  k.box(w, b, 0.07, frame, cx, WIN.y0, zf, { parent: g })
  k.box(w, b, 0.07, frame, cx, WIN.y1 - b, zf, { parent: g })
  k.box(b, h, 0.07, frame, WIN.x0 + b / 2, WIN.y0, zf, { parent: g })
  k.box(b, h, 0.07, frame, WIN.x1 - b / 2, WIN.y0, zf, { parent: g })
  const yT = WIN.y0 + h * 0.64
  k.box(w, b * 0.8, 0.06, frame, cx, yT, zf, { parent: g })
  k.box(b * 0.8, yT - WIN.y0, 0.06, frame, cx, WIN.y0, zf, { parent: g })
  k.box(b * 0.7, WIN.y1 - yT, 0.05, frame, cx, yT, zf, { parent: g })
  // стёкла: две нижние створки и правое верхнее; левое верхнее — открытая форточка
  k.plane(w - 0.04, yT - WIN.y0 - 0.02, glass, cx, (WIN.y0 + yT) / 2, zf - 0.02, { parent: g })
  k.plane(w / 2 - 0.05, WIN.y1 - yT - 0.05, glass, cx + w / 4, (yT + WIN.y1) / 2, zf - 0.02, { parent: g })
  const fw = w / 2 - b * 0.9
  const fh = WIN.y1 - yT - b * 1.1
  const fort = k.group(WIN.x0 + b, yT + b * 0.45, zf + 0.02, { parent: g, ry: -26 })
  k.box(fw, 0.035, 0.035, frame, fw / 2, 0, 0, { parent: fort })
  k.box(fw, 0.035, 0.035, frame, fw / 2, fh - 0.035, 0, { parent: fort })
  k.box(0.035, fh, 0.035, frame, 0.0175, 0, 0, { parent: fort })
  k.box(0.035, fh, 0.035, frame, fw - 0.0175, 0, 0, { parent: fort })
  k.plane(fw - 0.05, fh - 0.05, glass, fw / 2, fh / 2, 0, { parent: fort })
  // подоконник и герань в глиняном горшке
  k.box(w + 0.16, 0.035, 0.2, k.mat('#ddd5bf', { rough: 0.8 }), cx, WIN.y0 - 0.035, ZB + 0.06, { parent: g })
  const pot = k.group(WIN.x0 + 0.24, WIN.y0, ZB + 0.06, { parent: g })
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
  const bloom = k.mat(RED, { rough: 0.85 })
  for (const [fx, fy, fz] of [
    [0.02, 0.32, 0.01],
    [-0.07, 0.28, 0.03],
    [0.08, 0.27, -0.02],
  ]) {
    rod(k, [fx * 0.4, 0.17, fz * 0.4], [fx, fy, fz], 0.004, leaf, pot, 5)
    for (let j = 0; j < 6; j++) k.ball(0.016, bloom, fx + Math.cos(j * 1.1) * 0.022, fy + Math.sin(j * 1.7) * 0.012, fz + Math.sin(j * 1.1) * 0.02, { parent: pot, seg: 6 })
  }
  k.bake(g)
  // кисейные занавески на шнурке
  const mus = new THREE.MeshStandardMaterial({ map: muslinTex(), transparent: true, side: THREE.DoubleSide, roughness: 1, depthWrite: false })
  mus.map = mus.map!.clone()
  mus.map.wrapS = mus.map.wrapT = THREE.RepeatWrapping
  mus.map.repeat.set(5, 9)
  mus.map.needsUpdate = true
  rod(k, [WIN.x0 - 0.12, WIN.y1 + 0.07, ZB + 0.05], [WIN.x1 + 0.12, WIN.y1 + 0.07, ZB + 0.05], 0.004, k.mat('#3a3028'))
  const left = drape(k, 0.42, h + 0.06, 3, 0.022, mus, WIN.x0 + 0.1, WIN.y1 + 0.07, ZB + 0.06, { gather: 0.35 })
  const right = drape(k, 0.42, h + 0.06, 3, 0.022, mus, WIN.x1 - 0.1, WIN.y1 + 0.07, ZB + 0.06, { gather: 0.35 })
  drape(k, w + 0.3, 0.2, 7, 0.015, mus, cx, WIN.y1 + 0.08, ZB + 0.07)
  return [left, right]
}

/** Железная кровать с шишечками, перина, подзор, подушки; два одеяла — укрыт и откинуто. */
function bed(k: Kit): { on: THREE.Group; off: THREE.Group } {
  const g = k.group()
  const iron = k.mat('#1e1b19', { rough: 0.45, metal: 0.5 })
  const brass = k.mat('#c9a24a', { rough: 0.28, metal: 0.85 })
  const W = BED.x1 - BED.x0
  const cx = BX
  const zc = (BED.zh + BED.zf) / 2
  const end = (z: number, top: number) => {
    for (const x of [BED.x0 + 0.02, BED.x1 - 0.02]) {
      k.cyl(0.021, 0.021, top, iron, x, 0, z, { parent: g })
      k.cyl(0.027, 0.03, 0.04, brass, x, top - 0.02, z, { parent: g })
      k.ball(0.034, brass, x, top + 0.045, z, { parent: g })
    }
    taper(k, [
      [BED.x0 + 0.02, top - 0.07, z],
      [cx - W * 0.26, top - 0.015, z],
      [cx, top + 0.03, z],
      [cx + W * 0.26, top - 0.015, z],
      [BED.x1 - 0.02, top - 0.07, z],
    ], 0.014, iron, { parent: g })
    const yMid = top * 0.6
    for (const y of [0.42, yMid]) rod(k, [BED.x0 + 0.02, y, z], [BED.x1 - 0.02, y, z], 0.011, iron, g)
    for (let i = 1; i < 8; i++) {
      const x = BED.x0 + 0.02 + ((W - 0.04) * i) / 8
      const yt = top - 0.015 + 0.04 * Math.cos(((x - cx) / W) * Math.PI) - 0.02
      rod(k, [x, 0.42, z], [x, yt, z], 0.0075, iron, g, 6)
      k.ball(0.014, brass, x, yMid, z, { parent: g, seg: 8 })
    }
    k.ball(0.024, brass, cx, top + 0.06, z, { parent: g })
  }
  end(BED.zh, 1.12)
  end(BED.zf, 0.86)
  // боковины-уголки и сетка
  for (const x of [BED.x0 + 0.02, BED.x1 - 0.02]) k.box(0.035, 0.06, BED.zf - BED.zh, iron, x, 0.34, zc, { parent: g })
  // перина, застеленная простынёй
  const sheet = k.mat('#ece7da', { rough: 0.95 })
  soft(k, W - 0.03, 0.2, BED.zf - BED.zh - 0.05, 0.05, sheet, cx, 0.38, zc, g)
  // подушки горкой: большая, на ней — прислонённая к спинке
  const pil = k.mat('#f1ede2', { rough: 1 })
  k.ball(0.25, pil, cx, 0.66, BED.zh + 0.3, { parent: g, scale: [1.6, 0.42, 0.95] })
  k.ball(0.22, pil, cx, 0.86, BED.zh + 0.19, { parent: g, scale: [1.62, 0.5, 0.78], rx: -38 })
  k.bake(g)
  // кружевной подзор — сбоку и в ногах
  const laceMap = laceTex().clone()
  laceMap.wrapS = THREE.RepeatWrapping
  laceMap.repeat.set(7, 1)
  laceMap.needsUpdate = true
  const lace = new THREE.MeshStandardMaterial({ map: laceMap, alphaTest: 0.5, side: THREE.DoubleSide, roughness: 1 })
  k.plane(BED.zf - BED.zh - 0.06, 0.36, lace, BED.x1 + 0.006, 0.2, zc, { ry: 90 })
  const footLace = new THREE.MeshStandardMaterial({ map: laceMap.clone(), alphaTest: 0.5, side: THREE.DoubleSide, roughness: 1 })
  footLace.map!.repeat.set(3.5, 1)
  k.plane(W - 0.06, 0.36, footLace, cx, 0.2, BED.zf - 0.035)
  // стёганое одеяло, укрывающее спящего: профиль сбоку (у ног ниже, к груди выше)
  const quilt = k.tex(quiltTex(), [0.34, 0.34], { rough: 0.55 })
  const on = k.group()
  const prof: P2[] = [
    [-BED.zf + 0.05, 0.56],
    [-BED.zf + 0.05, 0.74],
    [0.6, 0.78],
    [0.95, 0.8],
    [1.18, 0.86],
    [1.3, 0.93],
    [1.38, 0.99],
    [1.42, 0.98],
    [1.45, 0.86],
    [1.45, 0.56],
  ]
  k.extrude(prof, W + 0.04, quilt, BED.x1 + 0.02, 0, 0, { parent: on, ry: 90, bevel: 0.015 })
  k.box(W + 0.03, 0.035, 0.15, sheet, cx, 0.95, -1.38, { parent: on, rx: -32 })
  k.box(0.02, 0.32, 1.12, quilt, BED.x1 + 0.035, 0.44, -0.86, { parent: on })
  k.bake(on)
  // откинутое одеяло — комом в ногах
  const off = k.group()
  const lump = k.group(BED.x0 + W * 0.44, 0.565, -0.62, { parent: off, ry: 9 })
  soft(k, W * 0.82, 0.13, 0.6, 0.045, quilt, 0, 0, 0, lump)
  soft(k, W * 0.6, 0.08, 0.32, 0.03, quilt, 0.05, 0.12, -0.08, lump)
  k.box(0.02, 0.28, 0.58, quilt, W * 0.42, -0.18, 0, { parent: lump, rz: -6 })
  k.bake(off)
  return { on, off }
}

/** Тумбочка: будильник, «морозный, с жилкой, стакан» горячего молока, салфетка; пенсне — отдельно. */
function nightstand(k: Kit): { steam: THREE.Sprite[]; pince: THREE.Group } {
  const g = k.group(TABLE.x, 0, TABLE.z)
  const wood = k.mat('#6b4a30', { rough: 0.7 })
  const woodL = k.mat('#7d5839', { rough: 0.65 })
  const brass = k.mat('#c9a24a', { rough: 0.3, metal: 0.8 })
  k.box(0.44, TABLE.h - 0.07, 0.38, wood, 0, 0.04, 0, { parent: g })
  k.box(0.48, 0.03, 0.42, woodL, 0, TABLE.h - 0.03, 0.005, { parent: g })
  for (const [x, z] of [
    [-0.2, -0.17],
    [0.2, -0.17],
    [-0.2, 0.17],
    [0.2, 0.17],
  ])
    k.box(0.035, 0.04, 0.035, wood, x, 0, z, { parent: g })
  k.box(0.38, 0.12, 0.012, woodL, 0, TABLE.h - 0.2, 0.19, { parent: g })
  k.ball(0.012, brass, 0, TABLE.h - 0.14, 0.2, { parent: g })
  k.box(0.38, 0.32, 0.012, woodL, 0, 0.08, 0.19, { parent: g })
  k.ball(0.012, brass, 0.15, 0.26, 0.2, { parent: g })
  k.cyl(0.14, 0.14, 0.003, k.mat('#efe9da', { rough: 1 }), 0.02, TABLE.h, 0.0, { parent: g, seg: 20 })
  // будильник
  const ck = k.group(0.1, TABLE.h + 0.003, -0.04, { parent: g, ry: -12 })
  const brassD = k.mat('#b58a3a', { rough: 0.35, metal: 0.8 })
  k.cyl(0.056, 0.056, 0.046, brassD, 0, 0.068, -0.023, { parent: ck, rx: 90, seg: 20 })
  const dial = new THREE.Mesh(new THREE.CircleGeometry(0.05, 24), k.mat('#ffffff', { map: dialTex(), rough: 0.6 }))
  dial.position.set(0, 0.068, 0.0245)
  ck.add(dial)
  for (const s of [-1, 1]) {
    k.ball(0.027, brass, s * 0.032, 0.125, 0, { parent: ck, scale: [1, 0.78, 1] })
    k.ball(0.009, brassD, s * 0.036, 0.008, 0, { parent: ck })
  }
  k.box(0.006, 0.03, 0.006, brassD, 0, 0.12, 0, { parent: ck })
  // стакан молока
  const gx = -0.12
  const gz = 0.07
  k.cyl(0.03, 0.026, 0.092, k.mat('#f5f2ea', { rough: 0.4 }), gx, TABLE.h + 0.008, gz, { parent: g })
  k.bake(g)
  const frost = new THREE.MeshStandardMaterial({ map: frostTex(), transparent: true, roughness: 0.25, metalness: 0.1, depthWrite: false })
  k.cyl(0.034, 0.03, 0.112, frost, TABLE.x + gx, TABLE.h + 0.003, TABLE.z + gz)
  // пенсне с золотой дужкой — лежит, пока его не надели
  const pince = pinceProp(k)
  pince.position.set(TABLE.x - 0.05, TABLE.h + 0.006, TABLE.z + 0.11)
  pince.rotation.set(-Math.PI / 2, 0, 0.5)
  const cord = taper(
    k,
    [
      [0.032, 0, 0],
      [0.05, -0.02, 0.0],
      [0.03, -0.045, 0],
      [0.0, -0.04, 0],
      [-0.012, -0.06, 0],
    ],
    0.0011,
    k.mat('#1a1612'),
    { parent: pince, sides: 4 },
  )
  cord.castShadow = false
  // пар над горячим молоком
  const steam = [0, 1, 2].map(() => k.puff('#ffffff', 0.06, TABLE.x + gx, TABLE.h + 0.14, TABLE.z + gz, 0.3))
  return { steam, pince }
}

/** Пенсне: два стёклышка в золотых ободках и дужка. */
function pinceProp(k: Kit, parent?: THREE.Object3D): THREE.Group {
  const g = k.group(0, 0, 0, { parent })
  const gold = k.mat(GOLD, { rough: 0.28, metal: 0.9 })
  const glass = k.mat('#e6f0ee', { rough: 0.05, metal: 0.2, transparent: true, opacity: 0.35 })
  for (const sx of [-1, 1]) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.0135, 0.0013, 6, 22), gold)
    ring.position.set(sx * 0.0175, 0, 0)
    ring.castShadow = true
    g.add(ring)
    const lens = new THREE.Mesh(new THREE.CircleGeometry(0.0135, 18), glass)
    lens.position.copy(ring.position)
    g.add(lens)
  }
  taper(
    k,
    [
      [-0.0045, 0.003, 0],
      [0, 0.008, 0.004],
      [0.0045, 0.003, 0],
    ],
    0.0012,
    gold,
    { parent: g, sides: 5, seg: 8 },
  )
  return g
}

/** Венский стул; на нём — брюки (на сиденье), сапоги (у ножек), жилет и пиджачок (на спинке). */
function chairSet(k: Kit): { legs: THREE.Group; top: THREE.Group } {
  const g = k.group(CHAIR.x, 0, CHAIR.z, { ry: CHAIR.turn })
  const bw = k.mat('#3d2617', { rough: 0.42 })
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.205, 0.016, 8, 32), bw)
  ring.rotation.x = Math.PI / 2
  ring.position.y = 0.448
  ring.castShadow = true
  g.add(ring)
  k.cyl(0.2, 0.2, 0.014, k.mat('#a07a4e', { rough: 0.8 }), 0, 0.442, 0, { parent: g, seg: 28 })
  for (const s of [-1, 1])
    taper(
      k,
      [
        [s * 0.13, 0.44, 0.13],
        [s * 0.145, 0.22, 0.155],
        [s * 0.16, 0.0, 0.175],
      ],
      (t) => 0.0165 - t * 0.004,
      bw,
      { parent: g },
    )
  // задние ножки, переходящие в гнутую спинку
  taper(
    k,
    [
      [-0.17, 0, -0.23],
      [-0.145, 0.22, -0.19],
      [-0.128, 0.44, -0.16],
      [-0.135, 0.62, -0.19],
      [-0.135, 0.8, -0.225],
      [-0.08, 0.895, -0.24],
      [0, 0.91, -0.243],
      [0.08, 0.895, -0.24],
      [0.135, 0.8, -0.225],
      [0.135, 0.62, -0.19],
      [0.128, 0.44, -0.16],
      [0.145, 0.22, -0.19],
      [0.17, 0, -0.23],
    ],
    0.0155,
    bw,
    { parent: g, seg: 96 },
  )
  taper(
    k,
    [
      [-0.1, 0.455, -0.165],
      [-0.112, 0.6, -0.19],
      [-0.09, 0.72, -0.212],
      [0, 0.755, -0.22],
      [0.09, 0.72, -0.212],
      [0.112, 0.6, -0.19],
      [0.1, 0.455, -0.165],
    ],
    0.011,
    bw,
    { parent: g, seg: 54 },
  )
  const r2 = new THREE.Mesh(new THREE.TorusGeometry(0.165, 0.011, 6, 28), bw)
  r2.rotation.x = Math.PI / 2
  r2.position.set(0, 0.2, -0.015)
  r2.castShadow = true
  g.add(r2)
  k.bake(g)

  // брюки и сапоги
  const legs = k.group(CHAIR.x, 0, CHAIR.z, { ry: CHAIR.turn })
  const tr = k.tex(trouserTex(), [0.22, 0.22], { rough: 0.85 })
  soft(k, 0.34, 0.05, 0.27, 0.02, tr, 0, 0.456, 0.01, legs)
  const tape = k.mat('#ede6d2', { rough: 1 })
  for (const s of [-1, 1]) {
    const leg = k.group(s * 0.075, 0.48, 0.17, { parent: legs, rx: -10 })
    k.box(0.13, 0.42, 0.03, tr, 0, -0.42, 0, { parent: leg })
    // «завязал их у щиколоток тесемками» — тесёмки свисают до пола
    taper(
      k,
      [
        [s * 0.075 + 0.035, 0.07, 0.245],
        [s * 0.075 + 0.04, 0.03, 0.262],
        [s * 0.075 + 0.055, 0.004, 0.3],
      ],
      0.003,
      tape,
      { parent: legs, sides: 4 },
    )
  }
  boot(k, legs, -0.33, 0.23, 14, false)
  boot(k, legs, 0.36, 0.18, -34, true)
  k.bake(legs)

  // люстриновый пиджачок и лунный жилет на спинке
  const top = k.group(CHAIR.x, 0, CHAIR.z, { ry: CHAIR.turn })
  const lus = k.mat('#5a5578', { rough: 0.3, metal: 0.4 })
  const jacket: P2[] = [
    [-0.2, -0.01],
    [-0.06, 0.014],
    [0, -0.02],
    [0.06, 0.014],
    [0.2, -0.01],
    [0.236, -0.07],
    [0.244, -0.5],
    [0.176, -0.516],
    [0.16, -0.47],
    [0, -0.485],
    [-0.16, -0.47],
    [-0.176, -0.516],
    [-0.244, -0.5],
    [-0.236, -0.07],
  ]
  k.extrude(jacket, 0.03, lus, 0, 0.905, -0.2, { parent: top, bevel: 0.006 })
  // лацканы
  for (const s of [-1, 1]) k.box(0.05, 0.3, 0.008, k.mat('#4c4768', { rough: 0.32, metal: 0.4 }), s * 0.085, 0.6, -0.188, { parent: top, rz: s * 14 })
  const vest = k.tex(vestTex(), [0.12, 0.12], { rough: 0.55 })
  const vestShape: P2[] = [
    [-0.05, -0.03],
    [-0.13, -0.06],
    [-0.14, -0.4],
    [0, -0.445],
    [0.14, -0.4],
    [0.13, -0.06],
    [0.05, -0.03],
    [0, -0.21],
  ]
  k.extrude(vestShape, 0.008, vest, 0, 0.905, -0.176, { parent: top })
  const btn = k.mat('#e4e8ee', { rough: 0.25, metal: 0.7 })
  for (const y of [0.66, 0.6, 0.54]) k.ball(0.0055, btn, 0, y, -0.165, { parent: top, seg: 8 })
  k.bake(top)
  return { legs, top }
}

/** «Короткие мягкие сапоги с узкими квадратными носами». */
function boot(k: Kit, parent: THREE.Object3D, x: number, z: number, turn: number, fallen: boolean): void {
  const g = k.group(x, fallen ? 0.052 : 0, z, { parent, ry: turn, rz: fallen ? 86 : 0 })
  const lea = k.mat('#2e221b', { rough: 0.55 })
  k.cyl(0.046, 0.052, 0.19, lea, 0, 0.06, -0.025, { parent: g, rz: fallen ? 0 : 4 })
  soft(k, 0.085, 0.075, 0.25, 0.026, lea, 0, 0, 0.03, g)
  k.box(0.066, 0.05, 0.05, lea, 0, 0.0, 0.14, { parent: g })
  k.box(0.072, 0.028, 0.066, k.mat('#1c1511', { rough: 0.7 }), 0, 0, -0.07, { parent: g })
}

/** Умывальник: мраморная доска, эмалированные таз и кувшин, кисточка для бритья; щётка — отдельно. */
function washstand(k: Kit): THREE.Group {
  const g = k.group(WASH.x, 0, WASH.z)
  const paint = k.mat('#a88c62', { rough: 0.75 })
  const paintD = k.mat('#8d724e', { rough: 0.75 })
  const brass = k.mat('#c9a24a', { rough: 0.3, metal: 0.8 })
  const marble = k.tex(marbleTex('wash', '#e4e0d6', '#8e8a82'), [0.5, 0.5], { rough: 0.3 })
  k.box(0.74, WASH.h - 0.04, 0.4, paint, 0, 0.0, 0, { parent: g })
  k.box(0.79, 0.035, 0.45, marble, 0, WASH.h - 0.035, 0.01, { parent: g })
  k.box(0.76, 0.22, 0.025, marble, 0, WASH.h, -0.19, { parent: g })
  for (const s of [-1, 1]) {
    k.box(0.33, 0.6, 0.012, paintD, s * 0.18, 0.08, 0.205, { parent: g })
    k.ball(0.012, brass, s * 0.03, 0.46, 0.215, { parent: g })
  }
  // эмаль с синим ободком
  const enamel = k.mat('#f0eee6', { rough: 0.22, side: THREE.DoubleSide })
  const blue = k.mat('#2c4675', { rough: 0.3 })
  const y0 = WASH.h
  k.lathe(
    [
      [0.001, 0],
      [0.09, 0],
      [0.15, 0.06],
      [0.172, 0.085],
      [0.166, 0.09],
      [0.14, 0.07],
      [0.08, 0.016],
      [0.001, 0.014],
    ],
    enamel,
    -0.12,
    y0,
    0.0,
    { parent: g },
  )
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.006, 6, 30), blue)
  rim.rotation.x = Math.PI / 2
  rim.position.set(-0.12, y0 + 0.088, 0)
  g.add(rim)
  const jx = 0.2
  k.lathe(
    [
      [0.001, 0],
      [0.06, 0],
      [0.072, 0.05],
      [0.066, 0.14],
      [0.045, 0.2],
      [0.05, 0.24],
      [0.062, 0.262],
      [0.056, 0.266],
      [0.04, 0.245],
      [0.001, 0.24],
    ],
    enamel,
    jx,
    y0,
    0.0,
    { parent: g },
  )
  const jrim = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.005, 6, 24), blue)
  jrim.rotation.x = Math.PI / 2
  jrim.position.set(jx, y0 + 0.264, 0)
  g.add(jrim)
  taper(
    k,
    [
      [jx + 0.06, y0 + 0.22, 0],
      [jx + 0.11, y0 + 0.2, 0],
      [jx + 0.11, y0 + 0.1, 0],
      [jx + 0.065, y0 + 0.07, 0],
    ],
    0.009,
    enamel,
    { parent: g },
  )
  k.cyl(0.012, 0.03, 0.06, enamel, jx - 0.075, y0 + 0.21, 0, { parent: g, rz: 52 })
  // мыльница и кисточка для бритья в стаканчике
  k.box(0.1, 0.02, 0.07, enamel, 0.05, y0, 0.13, { parent: g })
  soft(k, 0.07, 0.025, 0.045, 0.01, k.mat('#d9c78f', { rough: 0.6 }), 0.05, y0 + 0.02, 0.13, g)
  k.cyl(0.026, 0.022, 0.07, k.mat('#c7c4bc', { rough: 0.3, metal: 0.5 }), 0.31, y0, 0.12, { parent: g })
  k.cyl(0.011, 0.011, 0.05, k.mat('#2e2a26', { rough: 0.4 }), 0.31, y0 + 0.06, 0.12, { parent: g })
  k.ball(0.022, k.mat('#cfc6b4', { rough: 1 }), 0.31, y0 + 0.125, 0.12, { parent: g, scale: [1, 1.3, 1] })
  k.box(0.13, 0.006, 0.022, k.mat('#2b2420', { rough: 0.5 }), -0.03, y0, 0.17, { parent: g, ry: 12 })
  k.bake(g)
  // рушник с красной вышивкой на гвозде
  const tw = k.group(WASH.x + 0.6, 1.76, ZB + 0.012, { rz: 2 })
  k.box(0.3, 0.72, 0.012, k.texN(towelTex(), 1, 1, { rough: 1 }), 0, -0.72, 0.006, { parent: tw })
  k.ball(0.009, k.mat('#3a3a38', { rough: 0.4, metal: 0.6 }), 0, 0.0, 0.02, { parent: tw })
  k.bake(tw)
  // головная щётка на доске (пока он не взял её)
  const brush = k.group(WASH.x - 0.31, WASH.h, WASH.z + 0.14, { ry: -20 })
  brushProp(k, brush)
  return brush
}

/** Головная щётка: деревянная спинка, щетина. */
function brushProp(k: Kit, parent: THREE.Object3D, inHand = false): THREE.Group {
  const g = k.group(0, 0, 0, { parent })
  if (inHand) {
    g.position.set(0, -0.085, 0.02)
    g.rotation.set(0, 0, Math.PI / 2)
  }
  soft(k, 0.17, 0.026, 0.058, 0.01, k.mat('#6a4428', { rough: 0.5 }), 0, 0.018, 0, g)
  k.box(0.14, 0.02, 0.046, k.mat('#2a2420', { rough: 1 }), 0, 0.0, 0, { parent: g })
  return g
}

/** Овальное зеркало и «зазеркалье» за стеной — в нём отражается Ипполит Матвеевич. */
function mirror(k: Kit): void {
  const g = k.group()
  const frame = k.mat('#4a2f1c', { rough: 0.45 })
  const inner = oval(0, 0, MIR.rx, MIR.ry)
  k.extrude(oval(0, 0, MIR.rx + 0.05, MIR.ry + 0.056), 0.03, frame, MIR.x, MIR.y, ZB + 0.036, { parent: g, holes: [inner], bevel: 0.008 })
  k.extrude(oval(0, 0, MIR.rx + 0.012, MIR.ry + 0.012), 0.006, k.mat('#b08a4a', { rough: 0.35, metal: 0.7 }), MIR.x, MIR.y, ZB + 0.046, { parent: g, holes: [oval(0, 0, MIR.rx, MIR.ry)] })
  // шнур и гвоздь
  taper(
    k,
    [
      [MIR.x - 0.12, MIR.y + MIR.ry - 0.02, ZB + 0.012],
      [MIR.x, MIR.y + MIR.ry + 0.16, ZB + 0.01],
      [MIR.x + 0.12, MIR.y + MIR.ry - 0.02, ZB + 0.012],
    ],
    0.003,
    k.mat('#2a2018'),
    { parent: g, sides: 4 },
  )
  k.ball(0.01, k.mat('#3a3a38', { metal: 0.6, rough: 0.4 }), MIR.x, MIR.y + MIR.ry + 0.165, ZB + 0.012, { parent: g })
  k.bake(g)
  // стекло: сквозь него видно отражение
  const glass = new THREE.Mesh(
    new THREE.ShapeGeometry(new THREE.Shape(inner.map(([x, y]) => new THREE.Vector2(x, y)))),
    k.mat('#cfd9d6', { rough: 0.06, metal: 0.55, transparent: true, opacity: 0.24 }),
  )
  glass.position.set(MIR.x, MIR.y, ZM)
  k.root.add(glass)
  const streak = new THREE.Mesh(new THREE.PlaneGeometry(0.05, 0.42), k.glow('#ffffff', 0.12))
  streak.position.set(MIR.x - 0.1, MIR.y + 0.05, ZM + 0.002)
  streak.rotation.z = -0.35
  k.root.add(streak)
  // «зазеркалье» — отражённый кусок комнаты: обои, половицы, потолок
  const x0 = MIR.x - 0.82
  const x1 = MIR.x + 0.46
  const z0 = ZB - T - 0.005
  const z1 = -3.65
  // (стенки отбрасывают тень — иначе солнце пробьёт овал зеркала пятном на полу)
  const box = k.group()
  const wp = (w: number, h: number) => k.texN(wallpaper('#cdb98a', '#c2aa77', '#a68d5a'), w / 0.62, h / 0.62, { rough: 0.95 })
  const o = { parent: box, cast: true }
  k.plane(x1 - x0, H, wp(x1 - x0, H), (x0 + x1) / 2, H / 2, z1, o)
  k.plane(z0 - z1, H, wp(z0 - z1, H), x0, H / 2, (z0 + z1) / 2, { ...o, ry: 90 })
  k.plane(z0 - z1, H, wp(z0 - z1, H), x1, H / 2, (z0 + z1) / 2, { ...o, ry: -90 })
  k.plane(x1 - x0, z0 - z1, k.texN(planks('#86563a', { dir: 'v', n: 7, worn: 0.9, key: 'bd-floor' }), 1.3, 1.2, { rough: 0.8 }), (x0 + x1) / 2, 0, (z0 + z1) / 2, { ...o, rx: -90 })
  k.plane(x1 - x0, z0 - z1, k.mat('#e7e1cf', { rough: 1 }), (x0 + x1) / 2, H, (z0 + z1) / 2, { ...o, rx: 90 })
  k.lamp(MIR.x - 0.1, 2.0, -2.62, '#fff0d8', 0.9, 1.7)
}

/** Дверь в сени, распахнутая в комнату; немытые калоши у порога. */
function door(k: Kit): void {
  const g = k.group()
  const jamb = k.mat('#5a3e2a', { rough: 0.8 })
  const w = DOOR.x1 - DOOR.x0
  const cx = (DOOR.x0 + DOOR.x1) / 2
  k.box(0.08, DOOR.h + 0.08, 0.03, jamb, DOOR.x0 - 0.04, 0, ZB + 0.015, { parent: g })
  k.box(0.08, DOOR.h + 0.08, 0.03, jamb, DOOR.x1 + 0.04, 0, ZB + 0.015, { parent: g })
  k.box(w + 0.16, 0.08, 0.03, jamb, cx, DOOR.h, ZB + 0.015, { parent: g })
  k.box(w, 0.055, T + 0.04, jamb, cx, 0, ZB - T / 2, { parent: g })
  for (const x of [DOOR.x0 + 0.006, DOOR.x1 - 0.006]) k.box(0.012, DOOR.h, T, k.mat('#6b4a32', { rough: 0.8 }), x, 0, ZB - T / 2, { parent: g })
  const leaf = k.group(DOOR.x1 - 0.02, 0.025, ZB + 0.03, { parent: g, ry: 80 })
  const lm = k.mat('#7a5638', { rough: 0.7 })
  const lp = k.mat('#6a4a30', { rough: 0.7 })
  k.box(w - 0.03, DOOR.h - 0.04, 0.045, lm, -(w - 0.03) / 2, 0, 0, { parent: leaf })
  for (const sz of [-1, 1])
    for (const [y, hh] of [
      [0.16, 0.74],
      [1.08, 0.78],
    ]) {
      k.box(w - 0.22, hh, 0.012, lp, -(w - 0.03) / 2, y, sz * 0.026, { parent: leaf })
    }
  const brass = k.mat('#c9a24a', { rough: 0.3, metal: 0.8 })
  for (const sz of [-1, 1]) k.ball(0.022, brass, -(w - 0.12), 1.0, sz * 0.04, { parent: leaf })
  k.bake(g)
  // калоши: «калоши тоже не были помыты» — чёрная резина, красная байка внутри, уличная грязь
  const c = k.group()
  const rubber = k.mat('#141110', { rough: 0.22, metal: 0.1 })
  const lining = k.mat('#a8301f', { rough: 0.9 })
  const dirt = k.mat('#3b2e22', { rough: 1 })
  const one = (x: number, z: number, turn: number) => {
    const s = k.group(x, 0, z, { parent: c, ry: turn })
    k.ball(0.06, rubber, 0, 0.035, 0, { parent: s, scale: [0.9, 0.62, 2.3] })
    const open = new THREE.Mesh(new THREE.CircleGeometry(0.04, 18), lining)
    open.rotation.x = -Math.PI / 2
    open.position.set(0, 0.0735, -0.025)
    open.scale.set(1, 1.75, 1)
    s.add(open)
    k.cyl(0.05, 0.062, 0.005, dirt, 0.02, 0, 0.1, { parent: s, seg: 9 })
    k.ball(0.012, dirt, -0.04, 0.04, 0.09, { parent: s, seg: 6 })
  }
  one(1.54, -1.94, 12)
  one(1.7, -1.8, -14)
  k.cyl(0.07, 0.08, 0.004, dirt, 2.2, 0, -1.9, { parent: c, seg: 8 })
  k.cyl(0.04, 0.05, 0.004, dirt, 2.5, 0, -1.7, { parent: c, seg: 7 })
  k.bake(c)
}

/** Сени за дверью: изразцовая печка, вешалка с «запятнанной касторовой шляпой». */
function hall(k: Kit): void {
  const g = k.group()
  const x0 = 1.55
  const x1 = 3.6
  const z0 = ZB - T
  const z1 = -4.6
  const wpm = (w: number) => k.texN(wallpaper('#8a7e62', '#7f7357', '#665a42'), w / 0.62, H / 0.62, { rough: 0.95 })
  k.box(x1 - x0, 0.05, z0 - z1, k.texN(planks('#6a4630', { dir: 'v', n: 7, worn: 1, key: 'bd-hall' }), 2, 2, { rough: 0.9 }), (x0 + x1) / 2, -0.05, (z0 + z1) / 2, { parent: g })
  k.plane(x1 - x0, H, wpm(x1 - x0), (x0 + x1) / 2, H / 2, z1, { parent: g })
  k.plane(z0 - z1, H, wpm(z0 - z1), x0, H / 2, (z0 + z1) / 2, { parent: g, ry: 90 })
  k.plane(z0 - z1, H, wpm(z0 - z1), x1, H / 2, (z0 + z1) / 2, { parent: g, ry: -90 })
  k.box(x1 - x0, 0.05, z0 - z1, k.mat('#cfc8b4', { rough: 1 }), (x0 + x1) / 2, H, (z0 + z1) / 2, { parent: g })
  // наружные стенки сеней (чтобы солнце не просвечивало) — с зазором за обоями, иначе грани мерцают
  k.box(0.12, H + 0.1, z0 - z1, k.mat('#5a4430'), x0 - 0.075, 0, (z0 + z1) / 2, { parent: g })
  k.box(0.12, H + 0.1, z0 - z1, k.mat('#5a4430'), x1 + 0.075, 0, (z0 + z1) / 2, { parent: g })
  k.box(x1 - x0 + 0.27, H + 0.1, 0.12, k.mat('#5a4430'), (x0 + x1) / 2, 0, z1 - 0.075, { parent: g })
  // угол изразцовой печки с медной дверцей
  const tiles = k.texN(tileTex(), 2, 7, { rough: 0.35 })
  k.box(0.72, H, 0.62, tiles, x0 + 0.36, 0, z1 + 0.31, { parent: g })
  k.box(0.78, 0.1, 0.68, k.mat('#d9d4c6', { rough: 0.5 }), x0 + 0.36, 1.05, z1 + 0.31, { parent: g })
  k.box(0.22, 0.2, 0.02, k.mat('#a8823e', { rough: 0.3, metal: 0.8 }), x0 + 0.46, 0.5, z1 + 0.625, { parent: g })
  // вешалка: доска с колышками, шляпа
  const peg = k.mat('#4a3424', { rough: 0.8 })
  k.box(0.9, 0.08, 0.025, peg, 2.85, 1.72, z1 + 0.012, { parent: g })
  for (const x of [2.52, 2.85, 3.18]) rod(k, [x, 1.76, z1 + 0.02], [x, 1.79, z1 + 0.12], 0.012, peg, g, 6)
  const hat = k.group(2.85, 1.66, z1 + 0.12, { parent: g, rx: -70 })
  const felt = k.mat('#5b4c3e', { rough: 1 })
  k.cyl(0.075, 0.085, 0.11, felt, 0, 0, 0, { parent: hat, seg: 18 })
  k.cyl(0.15, 0.15, 0.008, felt, 0, 0, 0, { parent: hat, seg: 22 })
  k.cyl(0.087, 0.087, 0.025, k.mat('#2c241e', { rough: 1 }), 0, 0.006, 0, { parent: hat, seg: 18 })
  for (const [x, y, z] of [
    [0.05, 0.07, 0.06],
    [-0.06, 0.09, -0.02],
  ])
    k.ball(0.018, k.mat('#43372c', { rough: 1 }), x, y, z, { parent: hat, scale: [1, 0.3, 1] })
  k.bake(g)
  k.lamp(2.6, 2.2, -3.5, '#ffd9a6', 1.6, 4.5)
}

/** Домотканый половик у кровати. */
function rug(k: Kit): void {
  k.box(0.6, 0.006, 1.42, k.texN(rugTex(), 1, 1, { rough: 1 }), -1.58, 0, -0.98, { ry: 4, cast: false })
}

/** Фотокарточка покойной Мари в рамке, с траурной ленточкой. */
function portrait(k: Kit): void {
  const g = k.group(-1.14, 1.58, ZB + 0.01)
  k.box(0.3, 0.38, 0.022, k.mat('#3f2a1a', { rough: 0.5 }), 0, -0.19, 0.011, { parent: g })
  k.plane(0.23, 0.3, k.mat('#ffffff', { map: marieTex(), rough: 0.7 }), 0, 0, 0.0235, { parent: g })
  k.box(0.024, 0.15, 0.004, k.mat('#121010', { rough: 0.6 }), 0.118, 0.07, 0.024, { parent: g, rz: 45 })
  taper(
    k,
    [
      [-0.1, 0.17, 0.004],
      [0, 0.3, 0.002],
      [0.1, 0.17, 0.004],
    ],
    0.002,
    k.mat('#2a2018'),
    { parent: g, sides: 4 },
  )
  k.bake(g)
}

interface LampRig {
  pivot: THREE.Group
  prisms: THREE.Group[]
  ball: THREE.Group
  flame: THREE.Mesh
  dust: THREE.Sprite[]
}

/**
 * «Чугунная лампа с ядром, дробью и пыльными стеклянными цацками»: висячая керосиновая лампа
 * на блоке; ядро-противовес (полое, с дробью внутри) позволяет поднимать и опускать её.
 */
function lampSet(k: Kit): LampRig {
  const iron = k.mat('#25211e', { rough: 0.55, metal: 0.45 })
  const brass = k.mat('#b8913e', { rough: 0.32, metal: 0.8 })
  // крюк, розетка, блоки
  const fix = k.group(LAMP.x, H, LAMP.z)
  k.cyl(0.07, 0.05, 0.02, k.mat('#d9d2be', { rough: 1 }), 0, -0.02, 0, { parent: fix, seg: 16 })
  const hook = new THREE.Mesh(new THREE.TorusGeometry(0.018, 0.004, 6, 14), iron)
  hook.position.set(0, -0.04, 0)
  fix.add(hook)
  const pul = (x: number) => {
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.014, 16), iron)
    p.rotation.x = Math.PI / 2
    p.position.set(x, -0.11, 0)
    p.castShadow = true
    fix.add(p)
    rod(k, [x, -0.06, 0], [x, -0.11, 0], 0.004, iron, fix, 5)
  }
  pul(0)
  pul(0.34)
  rod(k, [0, -0.04, 0], [0.34, -0.04, 0], 0.005, iron, fix, 5)
  rod(k, [0.34, -0.04, 0], [0.34, -0.0, 0], 0.005, iron, fix, 5)
  rod(k, [0.0, -0.08, 0.0], [0.34, -0.08, 0.0], 0.0018, k.mat('#3a3028', { rough: 1 }), fix, 4)
  k.bake(fix)
  // ядро-противовес на шнуре (полое — внутри дробь, ею подгоняют вес)
  const ball = k.group(LAMP.x + 0.37, H - 0.11, LAMP.z)
  rod(k, [0, 0, 0], [0, -0.32, 0], 0.0018, k.mat('#3a3028', { rough: 1 }), ball, 4)
  k.ball(0.075, iron, 0, -0.4, 0, { parent: ball, seg: 18 })
  k.cyl(0.022, 0.026, 0.025, iron, 0, -0.335, 0, { parent: ball })
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.012, 0.003, 5, 10), iron)
  ring.position.set(0, -0.31, 0)
  ball.add(ring)
  k.bake(ball)
  // сама лампа качается на шнуре, подвешенном к блоку
  const pivot = k.group(LAMP.x, H - 0.11, LAMP.z)
  rod(k, [0, 0, 0], [0, -0.42, 0], 0.0018, k.mat('#3a3028', { rough: 1 }), pivot, 4)
  const body = k.group(0, -0.42, 0, { parent: pivot })
  // чугунный венец с тремя дужками
  k.lathe(
    [
      [0.001, 0.05],
      [0.02, 0.05],
      [0.03, 0.0],
      [0.045, -0.02],
      [0.001, -0.02],
    ],
    iron,
    0,
    0,
    0,
    { parent: body },
  )
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2
    taper(
      k,
      [
        [Math.cos(a) * 0.03, -0.015, Math.sin(a) * 0.03],
        [Math.cos(a) * 0.15, -0.04, Math.sin(a) * 0.15],
        [Math.cos(a) * 0.2, -0.14, Math.sin(a) * 0.2],
        [Math.cos(a) * 0.235, -0.2, Math.sin(a) * 0.235],
      ],
      0.007,
      iron,
      { parent: body, sides: 6 },
    )
  }
  // абажур: снаружи крашеная жесть, изнутри белая эмаль
  const sy = -0.18
  k.lathe(
    [
      [0.06, 0.04],
      [0.12, 0.0],
      [0.2, -0.06],
      [0.26, -0.11],
    ],
    k.mat('#33302b', { rough: 0.5, metal: 0.35, side: THREE.DoubleSide }),
    0,
    sy,
    0,
    { parent: body },
  )
  k.lathe(
    [
      [0.058, 0.035],
      [0.118, -0.004],
      [0.197, -0.064],
      [0.256, -0.112],
    ],
    k.mat('#f0ece0', { rough: 0.4, side: THREE.DoubleSide }),
    0,
    sy - 0.004,
    0,
    { parent: body },
  )
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.262, 0.008, 6, 40), iron)
  rim.rotation.x = Math.PI / 2
  rim.position.set(0, sy - 0.11, 0)
  rim.castShadow = true
  body.add(rim)
  // резервуар, горелка, ламповое стекло
  const fy = sy - 0.26
  k.lathe(
    [
      [0.001, -0.06],
      [0.04, -0.055],
      [0.075, -0.01],
      [0.07, 0.03],
      [0.03, 0.05],
      [0.001, 0.05],
    ],
    brass,
    0,
    fy,
    0,
    { parent: body },
  )
  k.cyl(0.026, 0.03, 0.04, brass, 0, fy + 0.05, 0, { parent: body })
  const ring2 = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.006, 6, 24), iron)
  ring2.rotation.x = Math.PI / 2
  ring2.position.set(0, fy + 0.02, 0)
  body.add(ring2)
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + 0.5
    rod(k, [Math.cos(a) * 0.085, fy + 0.02, Math.sin(a) * 0.085], [Math.cos(a) * 0.24, sy - 0.1, Math.sin(a) * 0.24], 0.004, iron, body, 5)
  }
  const flame = new THREE.Mesh(new THREE.SphereGeometry(0.014, 10, 8), k.glow('#ffd27a', 1))
  flame.scale.set(1, 1.8, 1)
  flame.position.set(0, fy + 0.11, 0)
  body.add(flame)
  k.bake(body)
  const chimney = new THREE.MeshStandardMaterial({ color: '#eef3f0', transparent: true, opacity: 0.32, roughness: 0.08, metalness: 0.1, depthWrite: false })
  k.cyl(0.02, 0.025, 0.24, chimney, 0, fy + 0.09, 0, { parent: body, cast: false })
  // стеклянные цацки — пыльные, качаются каждая на своей проволочке
  const drop = k.mat('#c9d4d2', { rough: 0.35, metal: 0.15, transparent: true, opacity: 0.78 })
  const wire = k.mat('#2a2622', { rough: 0.6 })
  const prisms: THREE.Group[] = []
  const n = 14
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2
    const pr = k.group(Math.cos(a) * 0.258, sy - 0.118, Math.sin(a) * 0.258, { parent: body })
    rod(k, [0, 0, 0], [0, -0.035, 0], 0.0012, wire, pr, 4)
    const gem = new THREE.Mesh(
      new THREE.LatheGeometry(
        [
          new THREE.Vector2(0.001, 0),
          new THREE.Vector2(0.011, -0.018),
          new THREE.Vector2(0.007, -0.04),
          new THREE.Vector2(0.001, -0.058),
        ],
        6,
      ),
      drop,
    )
    gem.position.y = -0.035
    pr.add(gem)
    prisms.push(pr)
  }
  // пыль, что сыплется с абажура от пушечного голоса
  const dust = [0, 1, 2, 3, 4, 5].map(() => {
    const s = k.puff('#e4d8bc', 0.05, LAMP.x, H - 0.8, LAMP.z, 0)
    s.visible = false
    return s
  })
  return { pivot, prisms, ball, flame, dust }
}

// ───────────── люди ─────────────

/** Ночная рубашка до колен, босые сухощавые ноги, войлочные туфли. Части головы и рук — общие с IPPOLIT. */
const IPP_NIGHT: DollLook = {
  ...IPPOLIT,
  id: 'ipp-night',
  outfit: { top: 'poddevka', coat: '#ebe4d2', len: 0.5, buttons: '#d6cfbd', legs: IPPOLIT.skin, boots: '#6a5242', bootH: 0 },
}
/** Брюки и сапоги надеты, сверху — сорочка. Ноги — общие с IPPOLIT. */
const IPP_SHIRT: DollLook = {
  ...IPPOLIT,
  id: 'ipp-shirt',
  outfit: { ...IPPOLIT.outfit, top: 'poddevka', coat: '#ece5d3', len: 0, shiny: false, vest: undefined, vestStars: undefined, tie: undefined, buttons: '#d8d1bf' },
}

// позы
// лежит, приподнявшись на подушках (иначе из-за горба одеяла не видно лица)
const LIE: Pose = { turn: 0, lean: 0, sit: true, seat: BED.top - 0.03, legL: [90, 3, 2, 0], legR: [90, 2, 2, 0], bow: -58, twist: 0, head: [0, 20, 0], armL: [6, 12, 20, 0], armR: [46, -24, 112, -58] }
const SIT_UP: Pose = { bow: -4, twist: 0, head: [0, 4, 0], armL: [24, 10, 44, -10], armR: [24, 10, 44, -10] }
const REACH: Pose = { twist: 30, head: [40, 24, 0], armL: [16, 58, 26, 0] }
const NOSE: Pose = { twist: 0, head: [0, 2, 0], armL: [62, -26, 140, -38] }
const BED1: Pose = { turn: 64, lean: 0, sit: true, seat: BED.top - 0.03, bow: 4, twist: 0, legL: [74, 9, 66, 0], legR: [70, 3, 62, 0], armL: ARMS.lap, armR: ARMS.lap, head: [-36, 5, 0] }
const TIE: Pose = { turn: 34, lean: 0, bow: 62, twist: 0, legL: [56, 12, 100, 0], legR: [54, 9, 98, 0], armL: [78, 10, 18, 0], armR: [80, 6, 22, 0], head: [0, 22, 0] }
const LEGS: Pose = { turn: 34, lean: 0, bow: 0, twist: 0, legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], armL: ARMS.down, armR: [14, -6, 40, -20], head: [-14, 4, 0] }
const AT_MIRROR: Pose = { turn: 180, lean: 0, bow: 2, twist: 0, legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], armL: [22, -16, 116, -64], armR: [22, -16, 116, -64], head: [0, 3, 0] }
const BRUSH_UP: [number, number, number, number] = [132, 16, 124, 0]
const CHIN: [number, number, number, number] = [58, -24, 142, -50]
const MEET: Pose = { turn: 66, lean: 0, bow: 3, twist: 0, legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], armL: ARMS.down, armR: [10, 2, 26, 0], head: [22, 14, 0] }
const KL_POSE: Pose = { turn: -66, lean: 0, bow: 0, legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], armL: ARMS.front, armR: ARMS.front, head: [-22, -10, 0] }

/** Пенсне у куклы — группа на голове с золотыми ободками. */
function pinceOf(d: Doll): THREE.Object3D | null {
  for (const ch of d.head.children) {
    if (!(ch instanceof THREE.Group)) continue
    let ring = false
    ch.traverse((o) => {
      if (o instanceof THREE.Mesh && o.geometry instanceof THREE.TorusGeometry) ring = true
    })
    if (ring) return ch
  }
  return null
}

interface Props {
  blanketOn: THREE.Object3D
  blanketOff: THREE.Object3D
  tablePince: THREE.Object3D
  chairLegs: THREE.Object3D
  chairTop: THREE.Object3D
  brushStand: THREE.Object3D
  lamp: LampRig
}

function people(k: Kit, P: Props): void {
  const night = doll(k, IPP_NIGHT, LIE_AT[0], LIE_AT[1], LIE)
  const shirt = doll(k, IPP_SHIRT, LEGS_AT[0], LEGS_AT[1], LEGS)
  const full = doll(k, IPPOLIT, MIRROR_AT[0], MIRROR_AT[1], AT_MIRROR)
  const kl = doll(k, KLAVDIA, KL_AT[0], KL_AT[1], KL_POSE)
  for (const d of [night, shirt, full]) k.talker('ipp', d)
  k.talker('kl', kl)

  // пенсне на носу «ночного» — пока blur, оно лежит на тумбочке
  const nosePince = pinceOf(night)
  const glint = glintSprite(nosePince ?? night.head, -0.034, 0.006, 0.012, 0.05)
  // пенсне в пальцах — миг между тумбочкой и носом
  const handPince = pinceProp(k, night.armL.c)
  handPince.position.set(0.0, -0.1, 0.03)
  handPince.rotation.set(0.3, 1.2, 0)
  handPince.visible = false
  // щётка в руке — у самого и у отражения
  const brushIn = brushProp(k, full.armR.c, true)
  brushIn.visible = false

  // отражение: зеркальная копия в «зазеркалье» повторяет каждое движение
  const mg = k.group(MIR.x, 0, ZM)
  mg.scale.set(1, 1, -1)
  const refl = doll(k, IPPOLIT, 0, 0, AT_MIRROR, { parent: mg })
  brushProp(k, refl.armR.c, true)
  const src: THREE.Object3D[] = []
  const dst: THREE.Object3D[] = []
  full.root.traverse((o) => src.push(o))
  refl.root.traverse((o) => dst.push(o))
  const pairs = Math.min(src.length, dst.length)
  k.anim(() => {
    for (let i = 1; i < pairs; i++) {
      dst[i].position.copy(src[i].position)
      dst[i].quaternion.copy(src[i].quaternion)
      dst[i].scale.copy(src[i].scale)
      dst[i].visible = src[i].visible
    }
    const r = full.root
    refl.root.position.set(r.position.x - MIR.x, r.position.y, r.position.z - ZM)
    refl.root.quaternion.copy(r.quaternion)
    refl.root.visible = r.visible
  })

  // сдвиг куклы без шагов (сидя по кровати)
  let clock = 0
  const slides: { d: Doll; x0: number; z0: number; x1: number; z1: number; t0: number; dur: number }[] = []
  const slide = (d: Doll, to: P2, dur: number) => slides.push({ d, x0: d.root.position.x, z0: d.root.position.z, x1: to[0], z1: to[1], t0: clock, dur })
  k.anim((t) => {
    clock = t
    for (let i = slides.length - 1; i >= 0; i--) {
      const s = slides[i]
      const p = Math.min(1, (t - s.t0) / s.dur)
      const e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2
      s.d.root.position.x = s.x0 + (s.x1 - s.x0) * e
      s.d.root.position.z = s.z0 + (s.z1 - s.z0) * e
      if (p >= 1) slides.splice(i, 1)
    }
  })
  let glintAt = -10
  const flash = () => (glintAt = clock)
  k.anim((t) => {
    const p = (t - glintAt) / 0.9
    const on = p >= 0 && p < 1
    glint.visible = on
    if (on) {
      const s = Math.sin(p * Math.PI)
      glint.material.opacity = s
      glint.scale.setScalar(0.02 + 0.09 * s)
      glint.material.rotation = p * 1.2
    }
  })

  type St = 'bed0' | 'bed1' | 'legs' | 'top' | 'meet'
  const stOf = (f: Flags): St => (f.top ? (f.kl ? 'meet' : 'top') : f.legs ? 'legs' : f.blur ? 'bed0' : 'bed1')
  let st: St | '' = ''
  let klOn: boolean | null = null
  let seq = 0
  let busy = false
  const alive = (my: number) => my === seq
  const showOnly = (d: Doll) => {
    for (const x of [night, shirt, full]) x.root.visible = x === d
  }
  const reset = () => {
    slides.length = 0
    night.v.lids = 0
    handPince.visible = false
    brushIn.visible = false
    P.brushStand.visible = true
  }

  const instant = (s: St) => {
    busy = false
    reset()
    P.blanketOn.visible = s === 'bed0'
    P.blanketOff.visible = s !== 'bed0'
    P.tablePince.visible = s === 'bed0'
    if (nosePince) nosePince.visible = s !== 'bed0'
    if (s === 'bed0') {
      showOnly(night)
      night.place(LIE_AT[0], LIE_AT[1]).set(LIE)
    } else if (s === 'bed1') {
      showOnly(night)
      night.place(SIT_AT[0], SIT_AT[1]).set(BED1)
    } else if (s === 'legs') {
      showOnly(shirt)
      shirt.place(LEGS_AT[0], LEGS_AT[1]).set(LEGS)
    } else if (s === 'top') {
      showOnly(full)
      full.place(MIRROR_AT[0], MIRROR_AT[1]).set(AT_MIRROR)
    } else {
      showOnly(full)
      full.place(MEET_AT[0], MEET_AT[1]).set(MEET)
    }
  }
  const klavdia = (on: boolean) => {
    kl.root.visible = on
    if (on) kl.place(KL_AT[0], KL_AT[1]).set(KL_POSE)
  }

  // «просунул нос в старомодное пенсне» — и «Бонжур!», спуская ноги с постели
  async function putOn(my: number) {
    busy = true
    reset()
    showOnly(night)
    night.place(LIE_AT[0], LIE_AT[1]).set(LIE)
    P.blanketOn.visible = true
    P.blanketOff.visible = false
    P.tablePince.visible = true
    if (nosePince) nosePince.visible = false
    await night.wait(0.25)
    if (!alive(my)) return
    await night.pose(SIT_UP, 1.0)
    if (!alive(my)) return
    await night.pose(REACH, 0.65)
    if (!alive(my)) return
    P.tablePince.visible = false
    handPince.visible = true
    await night.pose(NOSE, 0.6)
    if (!alive(my)) return
    handPince.visible = false
    if (nosePince) nosePince.visible = true
    flash()
    await night.pose(SIT_UP, 0.45)
    if (!alive(my)) return
    P.blanketOn.visible = false
    P.blanketOff.visible = true
    slide(night, SIT_AT, 0.95)
    await night.pose(BED1, 0.95)
    if (alive(my)) busy = false
  }

  // «сунул сухощавые ноги в довоенные штучные брюки, завязал их у щиколоток тесемками»
  async function tie(my: number) {
    busy = true
    reset()
    showOnly(shirt)
    shirt.place(LEGS_AT[0], LEGS_AT[1]).set(TIE)
    await shirt.wait(0.3)
    for (let i = 0; i < 2; i++) {
      if (!alive(my)) return
      await shirt.to({ armR2: 46, armL2: 40, armR1: -6 }, 0.28)
      if (!alive(my)) return
      await shirt.to({ armR2: 18, armL2: 16, armR1: 6 }, 0.28)
    }
    if (!alive(my)) return
    await shirt.pose(LEGS, 1.0)
    if (alive(my)) busy = false
  }

  // у зеркала: щётка по волосам, усы, подбородок — и навстречу тёще
  async function meet(my: number, fromTop: boolean) {
    busy = true
    reset()
    showOnly(full)
    if (!fromTop) full.place(MIRROR_AT[0], MIRROR_AT[1]).set(AT_MIRROR)
    kl.root.visible = false
    // «провел щеткой по коротко остриженным алюминиевым волосам»
    P.brushStand.visible = false
    brushIn.visible = true
    await full.pose({ twist: 0, armR: BRUSH_UP, armL: ARMS.down, head: [0, -2, 0] }, 0.6)
    for (let i = 0; i < 3; i++) {
      if (!alive(my)) return
      await full.to({ armR0: 150, armR2: 100 }, 0.3)
      if (!alive(my)) return
      await full.to({ armR0: 128, armR2: 126 }, 0.3)
    }
    if (!alive(my)) return
    await full.pose({ armR: [14, 4, 26, 0] }, 0.45)
    if (!alive(my)) return
    brushIn.visible = false
    P.brushStand.visible = true
    // «зверски пошевелил усами, в нерешительности потрогал рукою шероховатый подбородок»
    full.say(0.7)
    await full.pose({ armL: CHIN, head: [6, 8, 5] }, 0.5)
    if (!alive(my)) return
    await full.wait(0.8)
    if (!alive(my)) return
    await full.pose({ armL: ARMS.down, head: [0, 2, 0] }, 0.4)
    if (!alive(my)) return
    // входит Клавдия Ивановна
    kl.root.visible = true
    kl.place(HALL_IN[0], HALL_IN[1], 0).set({ ...KL_POSE, turn: 0, head: [0, 0, 0], armL: ARMS.down, armR: ARMS.down })
    void (async () => {
      await kl.walkTo(DOORWAY[0], DOORWAY[1], 0.7)
      if (!alive(my)) return
      await kl.walkTo(KL_AT[0], KL_AT[1], 0.62)
      if (!alive(my)) return
      await kl.pose(KL_POSE, 0.6)
    })()
    await full.wait(0.7)
    if (!alive(my)) return
    // «учтиво улыбаясь, двинулся навстречу входившей в комнату теще»
    const dirTurn = (Math.atan2(MEET_AT[0] - MIRROR_AT[0], MEET_AT[1] - MIRROR_AT[1]) * 180) / Math.PI
    await full.pose({ turn: dirTurn, head: [0, 4, 0] }, 0.6)
    if (!alive(my)) return
    await full.walkTo(MEET_AT[0], MEET_AT[1], 0.6)
    if (!alive(my)) return
    await full.pose(MEET, 0.6)
    if (alive(my)) busy = false
  }

  k.flagHooks.push((f) => {
    // глава IV: в комнате хозяйничает chapterFour — куклы главы I прячутся
    if (f.ipp) {
      for (const x of [night, shirt, full, kl]) x.root.visible = false
      st = ''
      klOn = null
      seq++
      P.chairLegs.visible = P.chairTop.visible = false
      P.blanketOn.visible = false
      P.blanketOff.visible = true
      P.tablePince.visible = false
      return
    }
    const s = stOf(f)
    const kOn = !!f.kl
    if (s === st && kOn === klOn) return
    const prev = st
    const prevKl = klOn
    st = s
    klOn = kOn
    const my = ++seq
    if (prev === 'bed0' && s === 'bed1') {
      void putOn(my)
      if (kOn !== prevKl) klavdia(kOn)
    } else if (prev === 'bed1' && s === 'legs') {
      void tie(my)
      if (kOn !== prevKl) klavdia(kOn)
    } else if ((prev === 'top' || prev === 'legs') && s === 'meet') {
      void meet(my, prev === 'top')
    } else {
      instant(s)
      klavdia(kOn)
    }
    // что лежит на стуле
    P.chairLegs.visible = !f.legs
    P.chairTop.visible = !f.top
  })

  // живая игра по состояниям
  k.anim((t) => {
    if (busy) return
    if (st === 'bed0') {
      // спросонья: веки тяжёлые
      night.v.lids = 0.3 + 0.3 * Math.max(0, Math.sin(t * 0.7))
    } else if (st === 'bed1') {
      // болтает босыми ногами, поглядывает по сторонам
      night.v.legL3 = 7 * Math.sin(t * 1.6)
      night.v.legR3 = 7 * Math.sin(t * 1.6 + 1.4)
      night.v.headY = -36 + 10 * Math.sin(t * 0.35)
    } else if (st === 'top') {
      // красуется перед зеркалом
      full.v.twist = 7 * Math.sin(t * 0.45)
      full.v.headY = -5 * Math.sin(t * 0.45 + 0.6)
    } else if (st === 'meet') {
      // тёща жестикулирует, он смотрит на неё сверху вниз
      const g = Math.max(0, Math.sin(t * 0.85))
      kl.v.armR0 = 16 + 34 * g
      kl.v.armR2 = 60 + 34 * g
      kl.v.headX = -10 + 4 * Math.sin(t * 1.3)
    }
  })

  // ── «От пушечных звуков голоса Клавдии Ивановны дрожала чугунная лампа» ──
  const L = P.lamp
  let shakeP = -1
  let lastP = 2
  const dustFrom = L.dust.map((_, i) => [Math.cos(i * 1.7) * 0.18, Math.sin(i * 2.3) * 0.18] as P2)
  k.fx('lamp', 2.4, (p) => {
    if (p < lastP) {
      // новый раскат
      if (kl.root.visible) kl.say(1.5)
      if (full.root.visible && st === 'meet' && !busy) {
        void full.to({ bow: -5, headX: 4, headZ: 5 }, 0.12).then(() => full.to({ bow: 3, headX: 14, headZ: 0 }, 0.9))
      }
    }
    lastP = p
    shakeP = p >= 1 ? -1 : p
  })
  k.anim((t) => {
    const a = shakeP >= 0 ? Math.pow(1 - shakeP, 1.5) : 0
    const tt = shakeP >= 0 ? shakeP * 2.4 : 0
    L.pivot.rotation.z = Math.sin(t * 0.6) * 0.004 + a * 0.05 * Math.sin(tt * Math.PI * 2 * 5.2)
    L.pivot.rotation.x = a * 0.035 * Math.sin(tt * Math.PI * 2 * 3.7 + 0.8)
    L.prisms.forEach((pr, i) => {
      pr.rotation.z = Math.sin(t * 0.9 + i * 1.3) * 0.035 + a * 0.55 * Math.sin(tt * 19 + i * 2.1)
      pr.rotation.x = Math.cos(t * 0.7 + i) * 0.03 + a * 0.45 * Math.sin(tt * 23 + i * 1.3)
    })
    L.ball.rotation.z = a * 0.25 * Math.sin(tt * 9)
    L.dust.forEach((s, i) => {
      const q = shakeP >= 0 ? shakeP * 1.3 - i * 0.05 : -1
      s.visible = q > 0 && q < 1
      if (!s.visible) return
      s.position.set(LAMP.x + dustFrom[i][0], H - 0.42 - 0.13 - q * 1.6, LAMP.z + dustFrom[i][1])
      s.material.opacity = 0.55 * (1 - q)
      s.scale.setScalar(0.03 + q * 0.06)
    })
  })

  // надетое пенсне блеснуло
  k.fx('focus', 0.9, (p) => {
    if (p < 0.05 && !busy && nosePince?.visible && night.root.visible) flash()
  })
}

// ───────────── глава IV: «Титаник», шкатулка, ключи ─────────────

/** Мокрая чёлка: капли «Титаника» срываются в таз. */
function chapterFour(k: Kit): void {
  let clock = 0
  k.anim((t) => (clock = t))
  // зеркальные пары: кукла и её отражение в «зазеркалье» — повторяет каждое движение
  const mg = k.group(MIR.x, 0, ZM)
  mg.scale.set(1, 1, -1)
  const pairs: { d: Doll; r: Doll; src: THREE.Object3D[]; dst: THREE.Object3D[] }[] = []
  const mirrored = (look: DollLook, x: number, z: number, pose: Pose) => {
    const d = doll(k, look, x, z, pose)
    const r = doll(k, look, 0, 0, pose, { parent: mg })
    const src: THREE.Object3D[] = []
    const dst: THREE.Object3D[] = []
    d.root.traverse((o) => src.push(o))
    r.root.traverse((o) => dst.push(o))
    pairs.push({ d, r, src, dst })
    k.talker('ipp', d)
    return { d, r }
  }
  k.anim(() => {
    for (const p of pairs) {
      const n = Math.min(p.src.length, p.dst.length)
      for (let i = 1; i < n; i++) {
        p.dst[i].position.copy(p.src[i].position)
        p.dst[i].quaternion.copy(p.src[i].quaternion)
        p.dst[i].scale.copy(p.src[i].scale)
        p.dst[i].visible = p.src[i].visible
      }
      const rr = p.d.root
      p.r.root.position.set(rr.position.x - MIR.x, rr.position.y, rr.position.z - ZM)
      p.r.root.quaternion.copy(rr.quaternion)
      p.r.root.visible = rr.visible
    }
  })
  const sW = IPP_SHIRT_WET.h / 1.75
  const DYE_AT: P2 = [WASH.x + 0.02, WASH.z + 0.62]
  const COMB_AT: P2 = [MIRROR_AT[0] - 0.05, MIRROR_AT[1] + 0.05]
  const dyer = mirrored(IPP_SHIRT_WET, DYE_AT[0], DYE_AT[1], { turn: 180, lean: 0, bow: 40, twist: 0, legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], head: [0, 20, 0], armL: [40, 14, 30, 0], armR: [150, -20, 110, -30] })
  const comber = mirrored(IPP_DYED_TINT, COMB_AT[0], COMB_AT[1], AT_MIRROR)
  // флакон «Титаника» в руке; гребёнка
  const flask = k.group(0, -0.1 * sW, 0.04 * sW, { parent: dyer.d.armR.c, rz: 150 })
  const glassD = k.mat('#1a1614', { rough: 0.1, metal: 0.3 })
  k.box(0.055, 0.12, 0.055, glassD, 0, 0, 0, { parent: flask })
  k.cyl(0.012, 0.018, 0.03, glassD, 0, 0.12, 0, { parent: flask })
  k.box(0.045, 0.06, 0.002, k.mat('#e8dcc0', { rough: 0.7 }), 0, 0.03, 0.029, { parent: flask, cast: false })
  const flaskR = flask.clone()
  dyer.r.armR.c.add(flaskR)
  const comb = k.group(-0.01, -0.1, 0.035, { parent: comber.d.armR.c, rx: 70 })
  k.box(0.012, 0.09, 0.028, k.mat('#2a2420', { rough: 0.5 }), 0, -0.045, 0, { parent: comb, cast: false })
  const combR = comb.clone()
  comber.r.armR.c.add(combR)
  // капли — в таз
  const drops = Array.from({ length: 8 }, () => k.ball(0.008, k.mat('#141614', { rough: 0.1, metal: 0.2 }), 0, 0, 0, { cast: false }))
  // зловоние: зеленоватый чад над тазом, расползается по комнате
  const fumes = Array.from({ length: 14 }, () => k.puff('#a8b888', 0.6, WASH.x, WASH.h, WASH.z, 0))
  // сидит на кровати: шкатулка, список, деньги
  const SIT: Pose = { turn: 64, lean: 0, sit: true, seat: BED.top - 0.03, bow: 10, twist: 0, legL: [74, 9, 66, 0], legR: [70, 3, 62, 0], head: [-10, 24, 0], armL: [44, -10, 70, -30], armR: [44, -10, 70, -30] }
  const sitter = doll(k, IPP_DYED_TINT, SIT_AT[0], SIT_AT[1], SIT)
  k.talker('ipp', sitter)
  const sS = IPP_DYED_TINT.h / 1.75
  const list = k.plane(0.16, 0.22, k.mat('#ffffff', { map: listTex(), rough: 1, side: THREE.DoubleSide }), 0, -0.12 * sS, 0.05 * sS, { parent: sitter.armR.c, rx: -60, cast: false })
  const money = k.group(0, -0.1 * sS, 0.05 * sS, { parent: sitter.armL.c })
  for (let i = 0; i < 5; i++) k.box(0.16, 0.003, 0.09, k.mat(i % 2 ? '#a8b08a' : '#b89a6a', { rough: 1, side: THREE.DoubleSide }), 0.005 * i, -i * 0.003, 0.006 * i, { parent: money, rz: 70, cast: false })
  const loose = k.group(SIT_AT[0] + 0.25, BED.top + 0.02, SIT_AT[1] - 0.15)
  for (let i = 0; i < 4; i++) k.box(0.15, 0.004, 0.08, k.mat(i % 2 ? '#a8b08a' : '#b89a6a', { rough: 1 }), (i % 2) * 0.08, i * 0.004, Math.floor(i / 2) * 0.06, { parent: loose, ry: 20 + i * 25, cast: false })
  // «тещина шкатулка»: ларчик с перламутровой крышкой — на постели рядом
  const casket = k.group(SIT_AT[0] + 0.05, BED.top + 0.01, SIT_AT[1] - 0.42, { ry: 20 })
  const wood = k.mat('#5a3420', { rough: 0.35 })
  k.box(0.26, 0.1, 0.18, wood, 0, 0, 0, { parent: casket })
  k.box(0.27, 0.012, 0.19, k.mat('#c9a24a', { rough: 0.3, metal: 0.8 }), 0, 0.1, 0, { parent: casket })
  const lid = k.group(0, 0.11, -0.09, { parent: casket })
  k.box(0.26, 0.03, 0.18, wood, 0, 0, 0.09, { parent: lid })
  k.box(0.16, 0.004, 0.1, k.mat('#e8e2d4', { rough: 0.2, metal: 0.3 }), 0, 0.03, 0.09, { parent: lid, cast: false })
  lid.rotation.x = -1.9
  // в пальто, в дверях: ключи — в задний карман
  const leaver = doll(k, IPPOLIT_DYED_COAT, DOORWAY[0] - 0.05, DOORWAY[1] + 0.35, { turn: 10, lean: 0, bow: 2, legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], head: [-10, 4, 0], armL: ARMS.down, armR: [40, -6, 50, -10] })
  k.talker('ipp', leaver)
  const keys = k.group(0, -0.1, 0.03, { parent: leaver.armR.c })
  const iron = k.mat('#7a7468', { rough: 0.3, metal: 0.8 })
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.02, 0.003, 5, 12), iron)
  keys.add(ring)
  for (const a of [-0.4, 0.3]) k.box(0.008, 0.07, 0.002, iron, 0, -0.04, 0, { parent: k.group(0, -0.015, 0, { parent: keys, rz: a * 57 }), cast: false })

  let st = '-'
  let stink = false
  let t0 = 0
  const all = [dyer.d, comber.d, sitter, leaver]
  k.flagHooks.push((f) => {
    const s = ['dye', 'comb', 'list', 'money', 'lock'].includes(f.ipp) ? f.ipp : ''
    stink = f.stink === '1'
    if (s === st) return
    st = s
    t0 = clock
    for (const d of all) d.root.visible = false
    dyer.d.root.visible = s === 'dye'
    comber.d.root.visible = s === 'comb'
    sitter.root.visible = s === 'list' || s === 'money'
    leaver.root.visible = s === 'lock'
    list.visible = s === 'list'
    money.visible = s === 'money'
    loose.visible = s === 'money'
    casket.visible = s === 'list' || s === 'money'
    if (s === 'money') sitter.set({ ...SIT, head: [0, 30, 0], armL: [50, 10, 66, -20], armR: [54, -16, 76, -36] })
    else if (s === 'list') sitter.set({ ...SIT })
  })
  k.anim((t) => {
    // поливает: рука с флаконом ходит над макушкой, другой рукой — за край таза
    if (st === 'dye') {
      const d = dyer.d
      const q = Math.sin(t * 2.2)
      d.v.armR0 = 150 + q * 10
      d.v.armR2 = 110 + q * 12
      d.v.headY = Math.sin(t * 0.9) * 10
      // «с омерзением» — передёргивает плечами
      d.v.twist = Math.pow(Math.max(0, Math.sin(t * 0.7)), 8) * 12
      flask.rotation.z = 2.6 + q * 0.3
      flaskR.rotation.z = flask.rotation.z
      drops.forEach((b, i) => {
        const p = (t * 1.6 + i / drops.length) % 1
        b.visible = true
        b.position.set(DYE_AT[0] - 0.02 + Math.sin(i * 2.1) * 0.05, 1.5 - p * (1.5 - WASH.h - 0.04), DYE_AT[1] - 0.24 + Math.cos(i * 1.7) * 0.03)
      })
    } else for (const b of drops) b.visible = false
    if (st === 'comb') {
      // «расчесать их можно было только с большим трудом»: гребёнка застревает и рвётся вбок
      const d = comber.d
      const q = (t * 0.9) % 1
      const pull = q < 0.7 ? smoothstep(q / 0.7) : 1 - (q - 0.7) / 0.3
      d.v.armR0 = 104 - pull * 6
      d.v.armR1 = -30 - pull * 24
      d.v.armR2 = 138
      d.v.headZ = pull * 9
      d.v.headY = -pull * 10
      if (q > 0.65 && q < 0.72) d.say(0.3)
    }
    if (st === 'money') {
      const q = Math.sin(t * 4)
      sitter.v.armR2 = 76 + q * 14
      sitter.v.armR0 = 54 + Math.abs(q) * 8
    }
    if (st === 'list') sitter.v.headX = 24 + Math.sin(t * 0.6) * 4
    if (st === 'lock') {
      // прячет ключи в задний карман
      const q = (t - t0) % 5
      const back = q > 1.6 && q < 3.6 ? 1 : 0
      leaver.v.armR0 = 40 - back * 66
      leaver.v.armR1 = -6 + back * 20
      leaver.v.armR2 = 50 - back * 10
      keys.visible = q < 2.4 || q > 4.4
    }
    // зловоние
    const on = stink && (st === 'dye' || st === 'comb')
    fumes.forEach((p, i) => {
      const q = (t * 0.12 + i / fumes.length) % 1
      p.visible = on
      if (!on) return
      const a = i * 2.39
      p.position.set(WASH.x - 0.1 + Math.cos(a) * q * 2.4, WASH.h + 0.3 + q * 1.4, WASH.z + 0.4 + Math.sin(a) * q * 1.2 + q * 1.4)
      p.scale.setScalar(0.4 + q * 1.6)
      p.material.opacity = 0.5 * Math.sin(q * Math.PI)
    })
  })
}

function smoothstep(x: number): number {
  const t = Math.min(1, Math.max(0, x))
  return t * t * (3 - 2 * t)
}

/** «Список драгоценностей», найденный накануне в тёщиной шкатулке. */
function listTex(): THREE.CanvasTexture {
  return canvasTex('bd-list', 128, 176, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#ece4cc'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = 'rgba(40,30,60,0.8)'
    ctx.lineWidth = 1.2
    for (let y = 22; y < h - 10; y += 13) {
      let x = 10 + rnd() * 4
      ctx.beginPath()
      ctx.moveTo(x, y)
      const end = w - 12 - rnd() * 30
      while (x < end) {
        x += 3 + rnd() * 3
        ctx.lineTo(x, y - 2 - rnd() * 4)
      }
      ctx.stroke()
    }
    stains(ctx, w, h, rnd, 4, 0.14, 0.3)
  })
}

// ───────────── свет и время суток ─────────────

const times: Record<string, TimePreset> = {
  morning: {
    sky: ['#aebfc4', '#e2dcc6', '#f6ecd0'],
    sun: { dir: [-0.12, 0.62, -0.78], color: '#fff0d0', power: 4.4 },
    hemi: { sky: '#d6d8cc', ground: '#6e5842', power: 0.74 },
    fog: { color: '#d8ccb2', density: 0.012 },
    exposure: 1.34,
    sat: 0.46,
    clouds: { color: '#fffaf0', opacity: 0.4 },
    vignette: 0.42,
  },
  evening: {
    sky: ['#56677a', '#a7a59a', '#e2b98c'],
    sun: { dir: [0.5, 0.22, -0.84], color: '#ffc58e', power: 1.4 },
    hemi: { sky: '#8e96a0', ground: '#3a2e24', power: 0.45 },
    fog: { color: '#8a8478', density: 0.012 },
    exposure: 1.25,
    sat: 0.42,
    clouds: { color: '#f0c49c', opacity: 0.35 },
    lit: true,
    vignette: 0.55,
  },
  night: {
    sky: ['#05090c', '#0b141a', '#15212a'],
    sun: { dir: [0.2, 0.8, -0.5], color: '#8fa3b8', power: 0.25 },
    hemi: { sky: '#1c2a36', ground: '#07090a', power: 0.35 },
    fog: { color: '#0b1318', density: 0.01 },
    exposure: 1.3,
    sat: 0.38,
    stars: 0.6,
    lit: true,
    ink: '#0a0806',
    vignette: 0.66,
  },
}

export const bedroom3d: Scene3D = {
  id: 'bedroom',
  title: 'Домик Ипполита Матвеевича',
  fov: 36,
  shadow: { center: [0, 1.4, -0.6], size: 6.5 },
  cast: [IPP_NIGHT, IPP_SHIRT, IPPOLIT, KLAVDIA, IPP_SHIRT_WET, IPP_DYED_TINT, IPPOLIT_DYED_COAT],
  defaultTime: 'morning',
  times,
  build(k) {
    shell(k)
    const smoke = attic(k)
    under(k)
    yard(k)
    const curtains = windowSet(k)
    const blankets = bed(k)
    const stand = nightstand(k)
    portrait(k)
    const chair = chairSet(k)
    const brush = washstand(k)
    mirror(k)
    door(k)
    hall(k)
    rug(k)
    const lamp = lampSet(k)
    people(k, { blanketOn: blankets.on, blanketOff: blankets.off, tablePince: stand.pince, chairLegs: chair.legs, chairTop: chair.top, brushStand: brush, lamp })
    chapterFour(k)

    // свет из окна, отражённый постелью и полом, и мягкий свет со стороны зрителя
    k.lamp(-1.75, 1.25, -0.95, '#ffe6c0', 3.2, 6, ['morning'])
    k.lamp(0.8, 2.3, 1.3, '#efe6d6', 5.5, 9)
    // вечером и ночью горит керосиновая лампа
    k.lamp(LAMP.x, H - 0.85, LAMP.z, '#ffb764', 7, 7, ['evening', 'night'])
    k.timed.push((time) => {
      lamp.flame.visible = time === 'evening' || time === 'night'
    })

    // живое: пар над молоком, дымок из трубы, кисея от форточки
    k.anim((t) => {
      stand.steam.forEach((s, i) => {
        const q = (t * 0.3 + i / 3) % 1
        s.position.set(TABLE.x - 0.12 + Math.sin(t * 1.3 + i) * 0.01, TABLE.h + 0.12 + q * 0.22, TABLE.z + 0.07)
        s.scale.setScalar(0.035 + q * 0.07)
        s.material.opacity = 0.32 * Math.sin(q * Math.PI)
      })
      smoke.forEach((s, i) => {
        const q = (t * 0.12 + i / smoke.length) % 1
        s.position.set(2.08 + q * 0.9, H + 2.3 + q * 2.2, -1.82)
        s.scale.setScalar(0.35 + q * 1.3)
        s.material.opacity = 0.38 * (1 - q)
      })
      curtains.forEach((c, i) => {
        c.rotation.x = 0.04 * Math.sin(t * 0.7 + i * 1.9) + 0.02 * Math.sin(t * 1.9 + i)
      })
    })
  },
  views: {
    wide: { at: [0, 1.32, -0.45], w: 5.7, h: 3.2, pitch: 3 },
    pincenez: { at: [-1.85, 0.92, -1.7], w: 1.9, h: 1.22, pitch: 6 },
    trousers: { at: [-0.62, 0.72, -1.25], w: 1.85, h: 1.3, pitch: 5 },
    vest: { at: [-0.55, 0.92, -1.3], w: 1.75, h: 1.3, pitch: 4 },
    mirror: { at: [0.9, 1.45, -1.65], w: 1.7, h: 1.6, yaw: 16, pitch: 2 },
    kl: { at: [1.98, 1.0, -1.25], w: 1.45, h: 1.8, yaw: -18, pitch: 2 },
    talk: { at: [1.55, 1.18, -1.3], w: 2.7, h: 2.3, pitch: 3 },
    lamp: { at: [0.3, 2.15, -0.82], w: 1.5, h: 1.05, pitch: -7 },
    // глава IV
    sleepless: { at: [SIT_AT[0] + 0.25, 1.0, SIT_AT[1]], w: 1.9, h: 1.7, yaw: 30 },
    dye: { at: [WASH.x + 0.1, 1.35, WASH.z + 0.6], w: 1.6, h: 1.5, yaw: 52 },
    dyed: { at: [MIRROR_AT[0], 1.7, MIRROR_AT[1] + 0.05], w: 0.75, h: 0.7, yaw: 68, pitch: 2 },
    stink: { at: [0.5, 1.4, -1.0], w: 4.4, h: 3.2 },
    casket: { at: [SIT_AT[0] + 0.2, 0.85, SIT_AT[1] - 0.2], w: 1.7, h: 1.5, yaw: 26, pitch: 14 },
    money: { at: [SIT_AT[0] + 0.25, 0.85, SIT_AT[1]], w: 1.5, h: 1.3, yaw: 30, pitch: 12 },
    lock: { at: [DOORWAY[0], 1.25, DOORWAY[1] + 0.3], w: 1.9, h: 2.2, yaw: -14 },
  },
  hotspots: {
    pincenez: [TABLE.x - 0.05, TABLE.h + 0.03, TABLE.z + 0.11],
    trousers: [-0.39, 0.5, -1.0],
    vest: [-0.52, 0.8, -1.33],
    mirror: [MIR.x, MIR.y, ZM],
    casket: [SIT_AT[0] + 0.05, BED.top + 0.1, SIT_AT[1] - 0.42],
  },
}
