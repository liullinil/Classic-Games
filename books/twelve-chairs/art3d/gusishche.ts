// Гусище — железнодорожная окраина Старгорода ночью (глава XI «Алфавит «Зеркало жизни»»).
// Зритель стоит на улице (+Z) и смотрит на север (−Z): вдоль улицы — «Среди халуп и временных бараков тянулись
// длинные кирпичные корпуса сырых еще кооперативных домов»; «светящийся остров — железнодорожный клуб»; дальше —
// домик архивариуса с крылечком сбоку (его нутро — сцена archive). Позади, выше крыш, — насыпь, «огороженная
// бетонным тонкостенным забором»: по ней «проходил задним ходом сопящий паровоз. Крыши домов на секунду освещались
// полыхающим огнем паровозной топки. Иногда катились порожние вагоны, иногда взрывались петарды».
// Справа насыпь прорезана виадуком: под ним уходит проулок; у его устья через канаву — мостки («Он быстро шел мимо
// моста. Проезжавший через виадук локомотив осветил его своими огнями и завалил дымом»).
//
// Время: night (по умолчанию).
// Флаги:
//   ostap  = walk | club | paper | bridge | shout — идёт по улице / мимо клуба / сверяет адрес по бумажке у домика
//            архивариуса / быстро идёт мимо мостков к виадуку / кричит машинисту «Лед тронулся!»
//   loco   = pass | viaduct | away — паровоз задним ходом проходит по насыпи (раз за разом) / въезжает на виадук
//            и ползёт по нему / «паровоз умчался»;   driver = wave — машинист машет рукой
//   wagons = roll — по насыпи катятся порожние вагоны;   folk = 1 — железнодорожники у клуба
// Эффекты: petard — на путях взрывается петарда; fire — вспышка паровозной топки.
// Виды cab (будка с машинистом) и wheels (ведущие колёса) идут за паровозом: камера берёт их в момент показа строки.

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Doll, type Pose } from '../../../src/stage3d/doll'
import { type Kit } from '../../../src/stage3d/kit'
import { canvasTex, planks, plaster, roofTin, softDisc, speckle, stains } from '../../../src/stage3d/textures'
import { OSTAP_VEST } from './cast'
import { MASHINIST, ZHELDOR } from './cast/ch11'
import { locomotive, rollLoco, track, type Loco } from './parts/rail'
import { rect } from './parts/shapes'
import { board, cameraRig, Cue, fitText, inHand, SERIF, stoneHouse, telePole, sagWire, trackView, turnTo, woodHouse } from './parts/town'

const RED = '#c8321f'

// ───────────── размеры ─────────────

/** Улица (вдоль X), линия фасадов, насыпь: подошва, верх, путь, задний край; высота полотна. */
const ZS = 1.0
const ZH = -2.6
const ZE0 = -9.6
const ZE1 = -14.4
const ZT = -15.7
const ZE2 = -17.2
const EY = 7.2
/** Верх насыпи: на нём лежит балласт пути (головка рельса — на EY). */
const TOP = EY - 0.36
/** Виадук: пролёт над проулком (x), устои. */
const VX0 = 20.0
const VX1 = 25.0
/**
 * Где паровоз (его начало) переходит на виадуке на самый тихий ход: ведущие колёса — над пролётом (за бетонным
 * забором насыпи их не видно), будка — у края пролёта.
 */
const VIA_GOAL = (VX0 + VX1) / 2 - 1.0
/** Дома по линии фасадов (левый край, ширина). */
const CLUB = { x0: -14.5, w: 9.0 }
const COOP = { x0: -4.0, w: 11.0 }
const BARRACK = { x0: 8.2, w: 4.6 }
const KOROB = { x0: 14.6, w: 4.0 }
const SHACKS = [-22.5, -18.6, 26.6, 30.4]
/** Канава с мостками у устья проулка. */
const DITCH = { x0: 13.4, x1: 32, z: ZH + 0.7 }
const BRIDGE = { x0: 20.9, x1: 24.1 }

// ───────────── фактуры ─────────────

/** Немощёная улица окраины: колеи вдоль, лужи, следы. Повтор — 6 м. */
function streetTex(): THREE.CanvasTexture {
  return canvasTex('gs-street', 512, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#5e5242'
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 30, 0.24, 0.35)
    for (const cy of [h * 0.3, h * 0.66]) {
      const g = ctx.createLinearGradient(0, cy - 16, 0, cy + 16)
      g.addColorStop(0, 'rgba(40,32,22,0)')
      g.addColorStop(0.5, 'rgba(40,32,22,0.55)')
      g.addColorStop(1, 'rgba(40,32,22,0)')
      ctx.fillStyle = g
      ctx.fillRect(0, cy - 16, w, 32)
    }
    for (let i = 0; i < 160; i++) {
      ctx.fillStyle = `rgba(30,24,16,${0.15 + rnd() * 0.2})`
      ctx.beginPath()
      ctx.ellipse(rnd() * w, h * 0.45 + (rnd() - 0.5) * 60, 3 + rnd() * 3, 2 + rnd() * 3, rnd() * 3, 0, Math.PI * 2)
      ctx.fill()
    }
    speckle(ctx, w, h, rnd, 5000, 0.14, 2)
  })
}

/** Откос насыпи: щебень, шлак, бурьян. */
function slopeTex(): THREE.CanvasTexture {
  return canvasTex('gs-slope', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#4a4238'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 2200; i++) {
      const v = 50 + rnd() * 70
      ctx.fillStyle = `rgb(${v},${v * 0.94},${v * 0.86})`
      const s = 1 + rnd() * 3
      ctx.fillRect(rnd() * w, rnd() * h, s, s)
    }
    for (let i = 0; i < 300; i++) {
      ctx.strokeStyle = `rgba(${90 + rnd() * 40},${86 + rnd() * 30},${50},0.5)`
      ctx.beginPath()
      const x = rnd() * w
      const y = rnd() * h
      ctx.moveTo(x, y)
      ctx.lineTo(x + (rnd() - 0.5) * 5, y - 4 - rnd() * 8)
      ctx.stroke()
    }
    stains(ctx, w, h, rnd, 10, 0.25, 0.2)
  })
}

/** Бетон тонкостенного забора: плиты с потёками. */
function concreteTex(): THREE.CanvasTexture {
  return canvasTex('gs-concrete', 256, 128, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#9a968c'
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 14, 0.25, 0.3)
    for (let i = 0; i < 10; i++) {
      const x = rnd() * w
      const g = ctx.createLinearGradient(0, 0, 0, h)
      g.addColorStop(0, `rgba(40,34,26,${0.15 + rnd() * 0.15})`)
      g.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.fillStyle = g
      ctx.fillRect(x, 0, 3 + rnd() * 6, h)
    }
    ctx.strokeStyle = 'rgba(30,26,20,0.5)'
    ctx.lineWidth = 2
    ctx.strokeRect(2, 2, w - 4, h - 4)
    speckle(ctx, w, h, rnd, 1600, 0.14)
  })
}

/** Сырой кирпич кооперативного дома: тёмные пятна сырости снизу. */
function rawBrickTex(): THREE.CanvasTexture {
  return canvasTex('gs-rawbrick', 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#7d7262'
    ctx.fillRect(0, 0, w, h)
    const rows = 16
    const bh = h / rows
    const bw = w / 4
    for (let r = 0; r < rows; r++) {
      const off = r % 2 ? bw / 2 : 0
      for (let x = -off; x < w; x += bw) {
        const k = 0.68 + rnd() * 0.4
        ctx.fillStyle = `rgb(${Math.round(150 * k)},${Math.round(78 * k)},${Math.round(54 * k)})`
        ctx.fillRect(x + 3, r * bh + 3, bw - 5, bh - 5)
      }
    }
    const g = ctx.createLinearGradient(0, h * 0.5, 0, h)
    g.addColorStop(0, 'rgba(20,14,10,0)')
    g.addColorStop(1, 'rgba(20,14,10,0.45)')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 18, 0.3, 0.2)
  })
}

/** Небо за насыпью: звёзды, луна, далёкие огни станции. */
function skyBackTex(): THREE.CanvasTexture {
  return canvasTex('gs-sky', 1024, 256, (ctx, w, h, rnd) => {
    const g = ctx.createLinearGradient(0, 0, 0, h)
    g.addColorStop(0, '#060a10')
    g.addColorStop(1, '#1a2430')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 90; i++) {
      ctx.fillStyle = `rgba(230,236,240,${0.25 + rnd() * 0.55})`
      ctx.fillRect(rnd() * w, rnd() * h * 0.8, 1.5, 1.5)
    }
    ctx.fillStyle = '#0c1016'
    for (let i = 0; i < 14; i++) {
      const x = i * 80 + rnd() * 30
      const bh = 10 + rnd() * 26
      ctx.fillRect(x, h - bh, 60 + rnd() * 40, bh)
    }
    for (let i = 0; i < 16; i++) {
      ctx.fillStyle = rnd() < 0.3 ? 'rgba(220,70,40,0.9)' : 'rgba(240,200,120,0.8)'
      ctx.fillRect(rnd() * w, h - 8 - rnd() * 20, 2.5, 2.5)
    }
  })
}

// ───────────── декорация ─────────────

interface Scenery {
  smoke: THREE.Sprite[]
  flash: THREE.Sprite
  flashLight: THREE.PointLight
  clubLight: THREE.PointLight
  /** «осветил его своими огнями» — отсвет огней паровоза на Остапе у виадука. */
  ostapGlow: THREE.PointLight
}

/** Насыпь от x0 до x1: откосы, верх, бетонный забор по переднему краю. */
function embankment(k: Kit, x0: number, x1: number, parent: THREE.Object3D): void {
  const g = k.group(0, 0, 0, { parent })
  const len = x1 - x0
  // развёртка откосов — в метрах: повтор фактуры через 3 м
  const slope = k.tex(slopeTex(), [3, 3], { rough: 1 })
  // профиль (−z, y) — выдавливается вдоль локальной Z, затем поворот: локальная Z → мировая X
  const prof: [number, number][] = [
    [ZE0, 0],
    [ZE1, TOP],
    [ZE2, TOP],
    [ZE2 - 2.4, 0],
  ]
  const shape = new THREE.Shape(prof.map(([z, y]) => new THREE.Vector2(-z, y)))
  const geo = new THREE.ExtrudeGeometry(shape, { depth: len, bevelEnabled: false })
  geo.rotateY(Math.PI / 2)
  geo.translate(x0, 0, 0)
  const m = new THREE.Mesh(geo, slope)
  m.castShadow = m.receiveShadow = true
  g.add(m)
  // бетонный тонкостенный забор: плиты между столбиками
  const conc = k.texN(concreteTex(), 1, 1, { rough: 0.95 })
  const post = k.mat('#8a867c', { rough: 0.95 })
  for (let x = x0 + 0.1; x < x1 - 1.0; x += 2.0) {
    k.box(1.9, 1.3, 0.07, conc, x + 1.0, TOP, ZE1 - 0.12, { parent: g })
    k.box(0.16, 1.45, 0.16, post, x, TOP, ZE1 - 0.12, { parent: g })
  }
  k.bake(g)
}

function scenery(k: Kit): Scenery {
  const g = k.group()
  // улица и земля дворов
  k.box(80, 0.05, 6.0, k.texN(streetTex(), 80 / 6, 1, { rough: 1 }), 4, -0.05, ZS - 1.4, { parent: g, cast: false })
  k.box(80, 0.05, 7.5, k.tex(planks('#3a3428', { dir: 'h', n: 3, worn: 1, key: 'gs-yards' }), [5, 5], { rough: 1 }), 4, -0.06, ZH - 3.0, { parent: g, cast: false })
  k.box(80, 0.05, 12, k.tex(planks('#2e2a22', { dir: 'h', n: 3, worn: 1, key: 'gs-back' }), [6, 6], { rough: 1 }), 4, -0.07, ZE2 - 6, { parent: g, cast: false })
  // лужи
  for (const [x, z, rx, rz] of [
    [-12, 0.6, 1.4, 0.5],
    [2, 1.4, 1.0, 0.4],
    [11, 0.2, 1.6, 0.6],
    [19, 1.2, 0.9, 0.4],
  ] as const)
    k.puddle(x, z, rx, rz, 0.004)
  // насыпь — два участка, между ними виадук
  embankment(k, -40, VX0 - 1.0, g)
  embankment(k, VX1 + 1.0, 52, g)
  // путь по верху насыпи
  track(k, -40, 52, ZT, EY)
  // виадук: каменные устои и железный пролёт с фермами
  const stone = k.texN(plaster('#7a7268', { worn: 1, key: 'gs-stone' }), 1, 2, { rough: 1 })
  for (const [ax0, ax1] of [
    [VX0 - 1.4, VX0],
    [VX1, VX1 + 1.4],
  ] as const) {
    k.box(ax1 - ax0, EY - 0.5, ZE1 - ZE2 + 3.6, stone, (ax0 + ax1) / 2, 0, (ZE1 + ZE2) / 2 - 0.4, { parent: g })
    k.box(ax1 - ax0 + 0.2, 0.3, ZE1 - ZE2 + 3.8, k.mat('#5e5850', { rough: 1 }), (ax0 + ax1) / 2, EY - 0.5, (ZE1 + ZE2) / 2 - 0.4, { parent: g })
  }
  const steel = k.mat('#2a2826', { rough: 0.55, metal: 0.55 })
  const sx0 = VX0 - 0.2
  const sx1 = VX1 + 0.2
  for (const z of [ZE1 - 0.15, ZE2 + 0.15]) {
    k.box(sx1 - sx0, 0.22, 0.18, steel, (sx0 + sx1) / 2, EY - 0.5, z, { parent: g })
    k.box(sx1 - sx0, 0.14, 0.14, steel, (sx0 + sx1) / 2, EY + 1.3, z, { parent: g })
    const n = 6
    for (let i = 0; i <= n; i++) {
      const x = sx0 + (i / n) * (sx1 - sx0)
      k.box(0.1, 1.8, 0.12, steel, x, EY - 0.3, z, { parent: g })
      if (i < n) {
        const dx = (sx1 - sx0) / n
        const len = Math.hypot(dx, 1.6)
        const d = k.box(len, 0.08, 0.1, steel, 0, 0, 0, { parent: g })
        d.position.set(x + dx / 2, EY + 0.5, z)
        d.rotation.z = (i % 2 ? 1 : -1) * Math.atan2(1.6, dx)
      }
    }
  }
  k.box(sx1 - sx0, 0.1, ZE1 - ZE2 - 0.1, k.mat('#3a3028', { rough: 1 }), (sx0 + sx1) / 2, TOP - 0.1, (ZE1 + ZE2) / 2, { parent: g })
  // проулок под виадуком
  k.box(VX1 - VX0, 0.05, 30, k.texN(streetTex(), 1, 5, { rough: 1 }), (VX0 + VX1) / 2, -0.045, ZH - 13, { parent: g, cast: false, ry: 0 })
  // канава вдоль улицы и мостки у устья проулка
  k.box(DITCH.x1 - DITCH.x0, 0.06, 0.7, k.mat('#18140f', { rough: 0.4 }), (DITCH.x0 + DITCH.x1) / 2, -0.055, DITCH.z, { parent: g, cast: false })
  const plank = k.tex(planks('#5a4a36', { dir: 'h', n: 6, worn: 1, key: 'gs-plank' }), [1, 1], { rough: 1 })
  k.box(BRIDGE.x1 - BRIDGE.x0, 0.06, 1.2, plank, (BRIDGE.x0 + BRIDGE.x1) / 2, 0.02, DITCH.z, { parent: g })
  for (const x of [BRIDGE.x0 + 0.05, BRIDGE.x1 - 0.05]) {
    k.box(0.06, 0.8, 0.06, k.mat('#4a3a2a', { rough: 1 }), x, 0.06, DITCH.z - 0.5, { parent: g })
    k.box(0.06, 0.8, 0.06, k.mat('#4a3a2a', { rough: 1 }), x, 0.06, DITCH.z + 0.5, { parent: g })
    k.box(0.05, 0.05, 1.1, k.mat('#4a3a2a', { rough: 1 }), x, 0.82, DITCH.z, { parent: g })
  }

  // дома по улице
  const lit = ['night']
  // халупы и временные бараки
  for (const [i, x] of SHACKS.entries())
    woodHouse(k, { x0: x, w: 3.2, z: ZH - 0.2 * (i % 2), clap: i % 2 === 1, color: i % 2 ? '#5e5040' : '#4e4030', wins: [1.1], plinth: 0.2, h: 2.1, depth: 4.5, key: `gs-shack${i}`, casing: '#8a7a60', roof: '#3e3a34', lit: i % 2 ? lit : [], parent: g })
  // барак — длинный, низкий, дощатый
  {
    const b = k.group(BARRACK.x0, 0, ZH, { parent: g })
    const boards = k.tex(planks('#5a4c3a', { dir: 'v', n: 18, worn: 1, key: 'gs-barrack' }), [2.4, 2.4], { rough: 1 })
    const bw = BARRACK.w
    const holes = [0.5, 1.8, 3.1].map((x) => rect(x, 0.9, 0.7, 0.8))
    k.extrude(rect(0, 0, bw, 2.4), 0.12, boards, 0, 0, 0, { parent: b, holes })
    k.box(0.12, 2.4, 5.5, boards, 0.06, 0, -2.85, { parent: b })
    k.box(0.12, 2.4, 5.5, boards, bw - 0.06, 0, -2.85, { parent: b })
    k.box(bw - 0.2, 2.2, 0.1, k.mat('#1a1612', { rough: 1 }), bw / 2, 0, -1.0, { parent: b })
    const tin = k.texN(roofTin('#3a3632'), 3, 1, { rough: 0.8, metal: 0.2 })
    for (const s of [-1, 1]) {
      const r = k.box(bw + 0.6, 0.08, 3.4, tin, bw / 2, 2.4, -2.85 + s * 1.5, { parent: b })
      r.rotation.x = s * 0.42
    }
    for (const x of [0.5, 1.8, 3.1]) k.litPane(0.66, 0.76, x + 0.35, 1.3, -0.08, x === 1.8 ? lit : [], { parent: b })
    k.bake(b)
  }
  // железнодорожный клуб — «светящийся остров»: большие окна, фонарь над входом, вывеска
  stoneHouse(k, { x0: CLUB.x0, w: CLUB.w, z: ZH, floors: 1, fh: 3.4, plinth: 0.4, color: '#b8a888', trim: '#e2d6bc', wins: [0.7, 2.3, 5.4, 7.0], winW: 1.3, winH: 1.9, door: { x: 3.95, w: 1.1, h: 2.4, color: '#3a2a1e' }, key: 'gs-club', lit, depth: 6.0, rise: 1.4, parent: g })
  const clubSign = canvasTex('gs-club-sign', 1024, 128, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#e8dcc0'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = RED
    ctx.lineWidth = 6
    ctx.strokeRect(8, 8, w - 16, h - 16)
    fitText(ctx, 'ЖЕЛЕЗНОДОРОЖНЫЙ КЛУБ', w / 2, h / 2 + 3, 72, w * 0.88, { font: SERIF, color: '#1c1915', weight: 700, ls: 0.05 })
    stains(ctx, w, h, rnd, 8, 0.2, 0.3)
  })
  board(k, clubSign, 6.0, 0.56, CLUB.x0 + CLUB.w / 2, 3.38, ZH + 0.14, { parent: g, frame: '#3a2a1e' })
  // красный флаг над входом
  const pole = k.mat('#3a3028', { rough: 0.8 })
  k.cyl(0.03, 0.03, 1.8, pole, CLUB.x0 + CLUB.w / 2, 3.85, ZH + 0.1, { parent: g, rz: -30, seg: 6 })
  k.box(0.9, 0.55, 0.02, k.mat(RED, { rough: 0.9 }), CLUB.x0 + CLUB.w / 2 + 1.25, 4.9, ZH + 0.1, { parent: g, rz: -8 })
  // кооперативный дом: два этажа сырого кирпича, часть окон ещё без рам
  stoneHouse(k, { x0: COOP.x0, w: COOP.w, z: ZH - 0.4, floors: 2, fh: 2.8, plinth: 0.3, color: '#8a5a44', brick: true, wins: [0.6, 2.2, 3.8, 5.4, 7.0, 8.6, 10.0], winW: 0.9, winH: 1.3, door: { x: 5.0, w: 1.0, h: 2.2 }, key: 'gs-coop', lit, depth: 5.6, rise: 1.0, parent: g })
  // второй корпус — дальше, вдоль насыпи
  k.box(16, 5.2, 0.4, k.tex(rawBrickTex(), [1.0, 1.2], { rough: 1 }), -1.5, 0, ZE0 + 0.6, { parent: g })
  for (let i = 0; i < 9; i++) for (let f = 0; f < 2; f++) k.box(0.8, 1.2, 0.05, k.mat(i % 3 === 1 && f === 0 ? '#c8a050' : '#14110e', { rough: 0.5 }), -8.5 + i * 1.75, 0.9 + f * 2.5, ZE0 + 0.83, { parent: g, cast: false })
  // домик архивариуса: сруб, два окна на улицу, крылечко сбоку — у левой стены
  woodHouse(k, { x0: KOROB.x0, w: KOROB.w, z: ZH, color: '#5e4630', wins: [0.6, 2.5], plinth: 0.45, h: 2.6, depth: 5.5, key: 'gs-korob', casing: '#cdbf9e', shutter: '#4a3a2a', lit, parent: g })
  {
    const px = KOROB.x0 - 0.02
    const pz = ZH - 2.6
    k.box(0.05, 2.0, 0.9, k.tex(planks('#4e3a28', { dir: 'v', n: 6, worn: 0.9, key: 'gs-kdoor' }), [0.9, 2.0], { rough: 0.8 }), px - 0.03, 0.45, pz, { parent: g })
    k.box(0.5, 0.22, 1.4, k.mat('#5a4a3a', { rough: 1 }), px - 0.5, 0, pz, { parent: g })
    k.box(0.32, 0.45, 1.4, k.mat('#5a4a3a', { rough: 1 }), px - 0.16, 0, pz, { parent: g })
    k.cyl(0.04, 0.04, 0.012, k.mat('#c9a24a', { metal: 0.8, rough: 0.3 }), px - 0.06, 1.75, pz + 0.2, { parent: g, rz: 90, seg: 12 })
    // забор с калиткой между бараком и домиком
    const fenceM = k.mat('#3e362c', { rough: 1 })
    for (let x = BARRACK.x0 + BARRACK.w + 0.2; x < KOROB.x0 - 0.9; x += 0.17) k.box(0.13, 1.3, 0.03, fenceM, x, 0, ZH + 0.1, { parent: g, rz: Math.sin(x * 9) * 2 })
  }
  // телеграфные столбы по насыпи
  const poles = [-30, -16, -2, 12, 30, 44].map((x) => telePole(k, x, ZE1 - 0.6, 6.4))
  for (const p of poles) p.g.position.y = TOP
  for (let i = 0; i < poles.length - 1; i++)
    for (let j = 0; j < 2; j++) {
      const a = poles[i].tops[j]
      const b = poles[i + 1].tops[j]
      sagWire(k, [a[0], a[1] + TOP, a[2]], [b[0], b[1] + TOP, b[2]], 0.5)
    }
  // фонарь у клуба: лампочка под жестяным колпаком на кронштейне
  const lampG = k.group(CLUB.x0 + CLUB.w / 2 - 1.4, 0, ZH + 0.2, { parent: g })
  const iron = k.mat('#2a2826', { rough: 0.5, metal: 0.5 })
  k.box(0.06, 0.06, 0.7, iron, 0, 3.1, 0.35, { parent: lampG })
  const shade = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.14, 16, 1, true), k.mat('#3e4a44', { rough: 0.5, metal: 0.4, side: THREE.DoubleSide }))
  shade.position.set(0, 3.0, 0.7)
  lampG.add(shade)
  k.ball(0.05, k.glow('#fff0c0'), 0, 2.92, 0.7, { parent: lampG, cast: false })
  // задник за насыпью
  k.plane(110, 22, new THREE.MeshBasicMaterial({ map: skyBackTex(), fog: false }), 4, 8, ZE2 - 22, { parent: g })
  k.bake(g)

  // дым паровоза и петард — общий запас клубов
  const smoke = Array.from({ length: 18 }, () => k.puff('#a8a49a', 1, 0, -50, 0, 0))
  const flash = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDisc('#ffe0a0'), transparent: true, opacity: 0, depthWrite: false, fog: false, blending: THREE.AdditiveBlending }))
  flash.scale.set(3, 3, 1)
  k.root.add(flash)
  const flashLight = new THREE.PointLight('#ffb060', 0, 14, 1.3)
  k.root.add(flashLight)
  const ostapGlow = new THREE.PointLight('#ffb070', 0, 7, 1.3)
  k.root.add(ostapGlow)
  const clubLight = new THREE.PointLight('#ffcf8a', 5.0, 12, 1.3)
  clubLight.position.set(CLUB.x0 + CLUB.w / 2, 2.6, ZH + 2.2)
  k.root.add(clubLight)
  const lampLight = new THREE.PointLight('#fff0c8', 3.0, 8, 1.4)
  lampLight.position.set(CLUB.x0 + CLUB.w / 2 - 1.4, 2.8, ZH + 1.0)
  k.root.add(lampLight)
  return { smoke, flash, flashLight, clubLight, ostapGlow }
}

// ───────────── поезд ─────────────

interface Train {
  loco: Loco
  /** Отсвет топки — освещает крыши. */
  fire: THREE.PointLight
  head: THREE.SpotLight
  wagons: THREE.Group
  wagonWheels: THREE.Group[]
  driver: Doll
}

/** Порожний товарный вагон: дощатый кузов, раздвинутая дверь, пустое нутро. */
function boxcar(k: Kit, parent: THREE.Object3D, x: number): THREE.Group[] {
  const g = k.group(x, 0, 0, { parent })
  const body = k.texN(planks('#6a4a36', { dir: 'v', n: 20, worn: 1, key: 'gs-wagon' }), 3, 1, { rough: 1 })
  const dark = k.mat('#1c1814', { rough: 1 })
  const L = 6.4
  k.box(L, 0.2, 2.7, dark, 0, 1.0, 0, { parent: g })
  k.extrude(rect(-L / 2, 1.2, L, 2.3), 0.05, body, 0, 0, 1.35, { parent: g, holes: [rect(-0.7, 1.35, 1.4, 1.9)] })
  k.box(L, 2.3, 0.05, body, 0, 1.2, -1.32, { parent: g })
  for (const s of [-1, 1]) k.box(0.05, 2.3, 2.7, body, (s * L) / 2, 1.2, 0, { parent: g })
  k.box(L + 0.1, 0.08, 2.85, k.mat('#3a3632', { rough: 0.8 }), 0, 3.5, 0, { parent: g })
  k.box(L - 0.2, 2.2, 0.04, dark, 0, 1.25, -1.2, { parent: g })
  k.box(1.5, 2.0, 0.05, body, 1.5, 1.3, 1.42, { parent: g })
  k.bake(g)
  const wheels: THREE.Group[] = []
  const wm = k.mat('#2a2826', { rough: 0.5, metal: 0.4 })
  for (const wx of [-2.2, 2.2])
    for (const s of [-1, 1]) {
      const w = k.group(wx, 0.45, s * 0.78, { parent: g })
      k.cyl(0.45, 0.45, 0.08, wm, 0, 0, -0.04, { parent: w, rx: 90, seg: 16 })
      k.box(0.7, 0.06, 0.02, k.mat('#5a5650', { rough: 0.5 }), 0, -0.03, 0.05, { parent: w, cast: false })
      wheels.push(w)
    }
  return wheels
}

function train(k: Kit): Train {
  const root = k.group(-60, EY, ZT)
  const loco = locomotive(k, root)
  // «задним ходом»: тендер впереди — паровоз развёрнут головой назад (к −X), едет к +X
  loco.root.rotation.y = Math.PI
  // фонари на заднем брусе тендера — идёт тендером вперёд
  for (const s of [-1, 1]) {
    k.box(0.22, 0.28, 0.22, k.mat('#2a2826', { rough: 0.6 }), -11.55, 1.08, s * 1.0, { parent: loco.root })
    loco.lamps.push(k.plane(0.15, 0.15, k.glow('#fff1c4'), -11.67, 1.22, s * 1.0, { parent: loco.root, ry: -90 }))
  }
  const head = new THREE.SpotLight('#fff0c8', 0, 26, 0.5, 0.6, 1.2)
  head.position.set(-11.8, 1.3, 0)
  const tgt = new THREE.Object3D()
  tgt.position.set(-24, 0.5, 0)
  loco.root.add(head, tgt)
  head.target = tgt
  const fire = new THREE.PointLight('#ff8a3a', 0, 16, 1.2)
  fire.position.set(-4.6, 2.4, 0)
  loco.root.add(fire)
  // машинист — в будке, у ближнего к зрителю окна
  const driver = doll(k, MASHINIST, 0, 0, { armL: ARMS.down, armR: ARMS.down })
  loco.root.add(driver.root)
  driver.place(-3.25, -1.52, 180).set({ bow: 18, armL: [60, 10, 70, -20], armR: [40, -10, 70, -20], head: [0, -10, 0] })
  driver.root.position.y = 1.56
  k.talker('mashinist', driver)
  // порожние вагоны
  const wagons = k.group(-60, EY, ZT)
  const wagonWheels = [...boxcar(k, wagons, 0), ...boxcar(k, wagons, 7.0), ...boxcar(k, wagons, 14.0)]
  return { loco, fire, head, wagons, wagonWheels, driver }
}

// ───────────── люди ─────────────

const snapP = new THREE.Vector3()
/**
 * Вид на говорящего — сразу после перестановки куклы: движок читает вид в момент показа строки, а trackView
 * обновит его только на следующем кадре — без этого камера уезжает на прежнее место куклы.
 */
function snapView(view: View3D, d: Doll, clock: number, o: { down?: number; w?: number; h?: number; yawMax?: number } = {}): void {
  if (!d.root.visible) return
  d.update(clock, 0)
  d.root.updateMatrixWorld(true)
  d.head.getWorldPosition(snapP)
  view.at = [snapP.x, snapP.y - (o.down ?? 0.1), snapP.z]
  view.w = o.w ?? 1.35
  view.h = o.h ?? 1.0
  let a = d.v.turn ?? 0
  while (a > 180) a -= 360
  while (a < -180) a += 360
  const m = o.yawMax ?? 35
  view.yaw = Math.min(m, Math.max(-m, a * 0.55))
  view.pitch = 6
}

const STAND: Pose = { legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], sit: false, lean: 0, twist: 0, bow: 0 }

function people(k: Kit, S: Scenery, T: Train, views: Record<string, View3D>): void {
  const ostap = doll(k, OSTAP_VEST, 0, 0, STAND)
  ostap.root.visible = false
  k.talker('ostap', ostap)
  trackView(k, views.ostap, () => (ostap.root.visible ? ostap : null), { yawMax: 40 })
  const folk = ZHELDOR.map((L, i) => doll(k, L, CLUB.x0 + 2.2 + i * 0.75, ZH + 1.6, { ...STAND, turn: i ? -110 : 70, armL: ARMS.down, armR: i ? ARMS.front : [30, -10, 40, 0] }))
  for (const d of folk) d.root.visible = false
  // бумажка с адресом
  const paper = inHand(k, ostap, 'R', 0, -0.06, 0.05, [0, 0, 20])
  k.plane(0.12, 0.09, k.mat('#ece6d6', { rough: 0.9, side: THREE.DoubleSide }), 0, 0.03, 0, { parent: paper })
  paper.visible = false

  const cue = new Cue()
  let os = ''
  let ls = ''
  let ws = ''
  let ds = ''
  let locoX = -60
  let locoV = 0
  let wagX = -60
  let fireAt = -10
  let clock = 0
  const enterO = (s: string) => {
    const id = cue.next()
    switch (s) {
      case 'walk':
        ostap.place(-20.5, 0.6, 90).set({ ...STAND })
        void ostap.walkTo(-13.5, 0.4, 1.3)
        break
      case 'club':
        ostap.place(-14.0, 0.5, 90).set({ ...STAND })
        void ostap.walkTo(-3.5, 0.3, 1.3)
        break
      case 'paper':
        // «по бумажке проверил адрес и остановился у домика архивариуса»
        ostap.place(KOROB.x0 - 1.2, 0.2, turnTo(KOROB.x0 - 1.2, 0.2, KOROB.x0 + 1, ZH)).set({ ...STAND, armR: [62, -14, 70, -30], armL: ARMS.down, head: [0, 24, 0] })
        break
      case 'bridge':
        // «Он быстро шел мимо моста»
        ostap.place(KOROB.x0 + 1.0, 0.5, 90).set({ ...STAND })
        void ostap.walkTo(BRIDGE.x1 + 0.6, 0.3, 1.7).then(() => (cue.live(id) ? ostap.pose({ turn: turnTo(BRIDGE.x1 + 0.6, 0.3, (VX0 + VX1) / 2, ZT) }, 0.6) : undefined))
        break
      case 'shout':
        // «— Лед тронулся! — закричал Остап машинисту»
        ostap.place(BRIDGE.x1 + 0.6, 0.3, turnTo(BRIDGE.x1 + 0.6, 0.3, (VX0 + VX1) / 2, ZT)).set({ ...STAND, bow: -14, armL: ARMS.wave, armR: [160, 30, 20, 0], head: [0, -30, 0] })
        break
    }
  }
  k.flagHooks.push((f) => {
    const o = ['walk', 'club', 'paper', 'bridge', 'shout'].includes(f.ostap ?? '') ? f.ostap : ''
    ostap.root.visible = o !== ''
    paper.visible = o === 'paper'
    if (o !== os) {
      os = o
      if (o) enterO(o)
      else cue.next()
    }
    const l = ['pass', 'viaduct', 'away'].includes(f.loco ?? '') ? f.loco : ''
    if (l !== ls) {
      // проходящий паровоз появляется сразу в кадре
      if (l === 'pass') locoX = -18
      // на виадук паровоз въезжает уже в кадре и тормозит
      if (l === 'viaduct' && ls !== 'away') locoX = 16
      if (l === 'away') {
        if (ls !== 'viaduct') locoX = VIA_GOAL
        locoV = 0.4
      }
      ls = l
    }
    T.loco.root.visible = l !== ''
    const w = f.wagons === 'roll' ? 'roll' : ''
    if (w !== ws) {
      ws = w
      wagX = -14
    }
    T.wagons.visible = w !== ''
    const d = f.driver === 'wave' ? 'wave' : ''
    if (d !== ds) {
      ds = d
      T.driver.set({ armR: d ? [150, 20, 20, 0] : [40, -10, 70, -20], head: d ? [-30, -6, 0] : [0, 0, 0] })
    }
    for (const p of folk) p.root.visible = f.folk === '1'
    snapView(views.ostap, ostap, clock, { yawMax: 40 })
  })
  k.fx('fire', 1.2, (p) => {
    if (p < 0.05) fireAt = clock
  })
  let petAt = -10
  const petPos = new THREE.Vector3(-6, EY + 0.3, ZT + 0.76)
  k.fx('petard', 1.6, (p) => {
    if (p < 0.05) petAt = clock
  })
  const stack = new THREE.Vector3()
  k.anim((t, dt) => {
    clock = t
    // паровоз: проходит по насыпи раз за разом / ползёт по виадуку / уносится
    if (ls === 'pass') {
      locoX += dt * 6.5
      if (locoX > 70) locoX = -60
    } else if (ls === 'viaduct') {
      // въезжает на виадук и тянется по нему всё медленнее (равнозамедленно), дальше — ползком:
      // скорость зависит только от того, сколько осталось до цели, — будка машиниста не уходит из кадра
      locoV = Math.max(0.15, Math.sqrt(2 * 0.3 * Math.max(0, VIA_GOAL - locoX)))
      locoX += locoV * dt
    } else if (ls === 'away') {
      // «колеса машины сильнее задергали стальные локти кривошипов, и паровоз умчался»
      locoV = Math.min(16, locoV + dt * 1.1)
      locoX += locoV * dt
    }
    T.loco.root.parent!.position.x = locoX
    rollLoco(T.loco, -locoX)
    // отсвет топки: вспыхивает — «Крыши домов на секунду освещались»
    const fp = t - fireAt
    const auto = ls === 'pass' ? Math.max(0, Math.sin(t * 2.1) * Math.sin(t * 0.7 + 1)) : 0
    const burst = fp >= 0 && fp < 1.2 ? Math.sin((fp / 1.2) * Math.PI) : 0
    const flame = Math.max(auto, burst, ls === 'viaduct' ? 0.35 : 0)
    T.fire.intensity = T.loco.root.visible ? flame * 26 * (0.85 + 0.15 * Math.sin(t * 31)) : 0
    ;(T.loco.fire.material as THREE.MeshBasicMaterial).opacity = 0.5 + flame * 0.5
    T.head.intensity = T.loco.root.visible ? 9 : 0
    // порожние вагоны
    if (ws === 'roll') {
      wagX += dt * 3.2
      if (wagX > 70) wagX = -60
      T.wagons.position.x = wagX
      for (const w of T.wagonWheels) w.rotation.z = -wagX / 0.45
    }
    // дым из трубы: на ходу стелется назад; над виадуком — валит вниз, на улицу
    if (T.loco.root.visible) {
      T.loco.root.updateWorldMatrix(true, false)
      stack.set(...T.loco.stack)
      T.loco.root.localToWorld(stack)
      const down = ls === 'viaduct'
      S.smoke.forEach((p, i) => {
        const q = (t * (down ? 0.18 : 0.5) + i / S.smoke.length) % 1
        if (down) p.position.set(stack.x - q * 3 + Math.sin(t * 0.5 + i) * 1.2, stack.y + 0.4 - q * (stack.y - 0.6), stack.z + q * 15.5)
        else p.position.set(stack.x - q * 7, stack.y + q * 2.4, stack.z + Math.sin(i) * 0.4)
        p.scale.setScalar(0.8 + q * (down ? 5.5 : 3))
        p.material.opacity = (down ? 0.45 : 0.4) * (1 - q) * Math.min(1, q * 10)
      })
    } else S.smoke.forEach((p) => (p.material.opacity = 0))
    // петарда: вспышка и клуб дыма на путях
    const pp = t - petAt
    if (pp >= 0 && pp < 1.6) {
      S.flash.position.copy(petPos)
      S.flash.material.opacity = Math.max(0, 1 - pp * 3)
      S.flash.scale.setScalar(1.5 + pp * 4)
      S.flashLight.position.copy(petPos)
      S.flashLight.intensity = Math.max(0, 1 - pp * 2.5) * 30
    } else {
      S.flash.material.opacity = 0
      S.flashLight.intensity = 0
    }
    // огни паровоза на виадуке освещают Остапа
    const near = ls === 'viaduct' && (os === 'bridge' || os === 'shout')
    S.ostapGlow.position.set(ostap.root.position.x + 0.8, 2.6, ostap.root.position.z - 1.6)
    S.ostapGlow.intensity = near ? 2.6 * (0.8 + 0.2 * Math.sin(t * 9) * Math.sin(t * 2.3)) : 0
    // машинист машет
    if (ds === 'wave') T.driver.v.armR0 = 140 + Math.sin(t * 7) * 25
    // Остап кричит
    if (os === 'shout') {
      ostap.v.armR0 = 150 + Math.sin(t * 6) * 15
      ostap.say(0.3)
    }
  })
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  night: {
    sky: ['#04070c', '#0a121c', '#18222e'],
    sun: { dir: [-0.5, 0.62, 0.6], color: '#a8bcdc', power: 3.0 },
    hemi: { sky: '#4a586e', ground: '#1a140e', power: 0.7 },
    fog: { color: '#0c1016', density: 0.008 },
    exposure: 1.75,
    sat: 0.44,
    lit: true,
    stars: 0.7,
    disc: { pos: [-60, 70, -200], r: 5, color: '#f0ecd8', glow: 0.45 },
    ink: '#0a0908',
    paper: '#e8dcc4',
    vignette: 0.64,
  },
}

const views: Record<string, View3D> = {
  wide: { at: [-2, 4.6, -6], w: 28, h: 13, pitch: 5 },
  street: { at: [-15, 2.6, -2], w: 15, h: 8, pitch: 4 },
  embankment: { at: [-6, TOP + 1.2, ZE1], w: 22, h: 11, pitch: 8 },
  roofs: { at: [-3, 5.6, -7], w: 22, h: 11, pitch: 8 },
  wagons: { at: [2, EY + 1.6, ZT], w: 18, h: 8, pitch: 6 },
  petard: { at: [-6, EY + 0.6, ZT], w: 9, h: 4.6, pitch: 8 },
  barracks: { at: [6, 3.0, -5], w: 22, h: 10, pitch: 4 },
  coop: { at: [1.5, 3.4, ZH], w: 13, h: 8, pitch: 3 },
  club: { at: [CLUB.x0 + CLUB.w / 2, 2.2, ZH + 1], w: 12, h: 6.5, pitch: 4 },
  house: { at: [KOROB.x0 + 0.8, 1.7, -0.8], w: 8, h: 4.6, yaw: -12, pitch: 4 },
  bridge: { at: [(BRIDGE.x0 + BRIDGE.x1) / 2, 3.0, -5.5], w: 13, h: 9, pitch: 6 },
  viaduct: { at: [(VX0 + VX1) / 2 - 0.5, 5.2, -4.5], w: 14, h: 12.6, pitch: 8 },
  cab: { at: [VIA_GOAL + 3.4, EY + 2.9, ZT + 1.3], w: 4.2, h: 2.8, pitch: 4 },
  wheels: { at: [VIA_GOAL + 1.2, EY + 0.8, ZT + 1], w: 6, h: 3.2, pitch: 2 },
  fence: { at: [-8, TOP + 0.8, ZE1], w: 8, h: 4.4, pitch: 8 },
  ostap: { at: [0, 1.6, 0.4], w: 1.35, h: 1.0 },
}

export const gusishche3d: Scene3D = {
  id: 'gusishche',
  title: 'Гусище',
  fov: 30,
  shadow: { center: [0, 3, -7], size: 24 },
  cast: [OSTAP_VEST, MASHINIST, ...ZHELDOR],
  defaultTime: 'night',
  times,
  build(k) {
    const S = scenery(k)
    const T = train(k)
    people(k, S, T, views)
    // вид на будку — там, где она будет через пару секунд: движок берёт вид в момент показа строки,
    // а паровоз за время перелёта камеры ещё проползёт (паровоз развёрнут: будка на +3,6 от его начала)
    let px = NaN
    k.anim((_t, dt) => {
      const x = T.loco.root.parent!.position.x
      const v = dt > 0 && Number.isFinite(px) ? Math.min(3, Math.max(0, (x - px) / dt)) : 0
      px = x
      views.cab.at = [x + 3.4 + v * 1.6, EY + 2.9, ZT + 1.3]
      // ведущие колёса (их середина — у начала паровоза); паровоз трогается — кадр чуть впереди
      views.wheels.at = [x + 1.2, EY + 0.8, ZT + 1]
    })
    k.timed.push((_time, lit) => {
      for (const m of T.loco.lamps) m.visible = lit
      S.clubLight.intensity = lit ? 5.0 : 0
    })
    cameraRig(k, times, { refDist: 34, refZ: ZS, shadowCenter: [0, 3, -7], follow: true, followZ: -7 })
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(gusishche3d.hotspots)) k.ball(0.06, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
  },
  views,
  hotspots: {
    fence: [-8, TOP + 0.8, ZE1 - 0.06],
    club: [CLUB.x0 + CLUB.w / 2, 3.65, ZH + 0.2],
    coop: [COOP.x0 + 3, 4.0, ZH - 0.2],
  },
}
