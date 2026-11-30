// Кино «Арс» — в объёме (глава XX «От Севильи до Гренады»): «…посадили парочку на извозчика и повезли в кино «Арс».
// Ипполит Матвеевич был великолепен. Он взял самые дорогие билеты. Впрочем, до конца сеанса не дотерпели. Лиза
// привыкла сидеть на дешевых местах, вблизи, и плохо видела из дорогого тридцать четвертого ряда»; «Он с гордостью
// вспомнил, как легко покорил когда-то сердце прекрасной Елены Боур».
//
// Участки по оси X; зритель смотрит из +Z в −Z; тени идут за камерой (cameraRig).
//   A. Подъезд (x ≈ 0, время evening): фасад на Тверской — электрическая вывеска «АРС», афиши, двери, окошко кассы
//      с ценами по рядам («дорогие» — дальние ряды), у тротуара — извозчик.
//   B. Зал (x ≈ 60, время dark): тридцать четыре ряда кресел, у экрана — тапёр за пианино, луч проектора из будки;
//      на экране мерцает немая фильма; в головах рядов — затылки публики; парочка — в тридцать четвёртом ряду.
//   C. Видение (x ≈ 120, время dream): сад, беседка, молодая Елена Боур — «к поцелуям зовущая, вся такая воздушная», —
//      и Ипполит Матвеевич времён своих побед (черноусый) целует ей руку.
//
// Время: evening (подъезд, по умолчанию) · dark (зал) · dream (видение).
// Флаги: pair = cab (в пролётке у подъезда) | door (у дверей) | kassa (у окошка кассы) | row34 (в 34-м ряду) |
//          leave (выходят из дверей); vision = bour.
// Виды: wide (= facade), facade, kassa, bilety, zal, row34, screen, pair, bour; говорящие ipp, liza.

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Doll, type Pose } from '../../../src/stage3d/doll'
import { type Flags, type Kit, type V3 } from '../../../src/stage3d/kit'
import { canvasTex, mud, plaster, stains } from '../../../src/stage3d/textures'
import { IPPOLIT_BALD_HAT, IPPOLIT_DYED, LIZA_CAP } from './cast'
import { BOUR_YOUNG } from './cast/ch10'
import { IZVOZCHIK16, PROHOZHIE } from './cast/ch16'
import { TAPER } from './cast/ch20'
import { CAB_HORSE, cab } from './parts/cab'
import { rep, tm } from './parts/cutaway'
import { rod } from './parts/shapes'
import { board, cameraRig, cobbleTex } from './parts/town'

const INK = '#1c1915'
const RED = '#c8321f'
const SERIF = "'Old Standard TT', Georgia, serif"
const SANS = "'Oswald Variable', 'Oswald', 'Arial Narrow', sans-serif"

const XA = 0
const XB = 60
const XC = 120
/** Зал: ряды кресел (34-й — ближний к зрителю), экран в глубине. */
const ROWS = 34
const ROW_STEP = 0.86
const ROW_Z = (r: number) => -1.2 - (ROWS - r) * ROW_STEP
const SEAT_X = (i: number) => -6.0 + i * 0.75
const SCREEN = { z: ROW_Z(1) - 4.0, w: 8.0, h: 5.4, y: 1.6 }
/** Парочка в 34-м ряду: кресла № 9 и 10. */
const PAIR_ROW = { z: ROW_Z(34), xI: XB + SEAT_X(9), xL: XB + SEAT_X(10) }

function point(k: Kit, p: V3, color: string, power: number, dist: number, decay = 1.3, parent?: THREE.Object3D): THREE.PointLight {
  const l = new THREE.PointLight(new THREE.Color(color), power, dist, decay)
  l.position.set(...p)
  ;(parent ?? k.root).add(l)
  return l
}

function fit(ctx: CanvasRenderingContext2D, text: string, cx: number, cy: number, size: number, maxW: number, o: { color?: string; font?: string; weight?: number; italic?: boolean } = {}): void {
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

/** Афиша: «Закройщик из Торжка» — комедия в 7 частях. */
function afishaTex(key: string, title: string[], sub: string): THREE.CanvasTexture {
  return canvasTex('kino-afisha-' + key, 256, 384, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#e8dcc0'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = RED
    ctx.fillRect(0, 0, w, 70)
    fit(ctx, 'КИНО «АРС»', w / 2, 36, 40, w - 24, { color: '#f2e6c8' })
    title.forEach((t, i) => fit(ctx, t, w / 2, 120 + i * 44, 36, w - 24, { font: SERIF }))
    fit(ctx, sub, w / 2, 120 + title.length * 44 + 20, 22, w - 30, { weight: 400, font: SERIF, italic: true })
    ctx.fillStyle = INK
    ctx.fillRect(20, h - 92, w - 40, 3)
    fit(ctx, 'СЕАНСЫ: 6 · 8 · 10 ЧАС.', w / 2, h - 60, 24, w - 30)
    stains(ctx, w, h, rnd, 6, 0.16, 0.3)
  })
}

/** Цены у окошка кассы: дальние ряды — дорогие. */
function pricesTex(): THREE.CanvasTexture {
  return canvasTex('kino-prices', 256, 320, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#ece4cc'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = INK
    ctx.lineWidth = 4
    ctx.strokeRect(6, 6, w - 12, h - 12)
    fit(ctx, 'ЦЕНЫ МЕСТАМ', w / 2, 34, 26, w - 30)
    const rows: [string, string][] = [
      ['1 — 10 ряд', '25 к.'],
      ['11 — 20 ряд', '40 к.'],
      ['21 — 30 ряд', '60 к.'],
      ['31 — 34 ряд', '1 р.'],
    ]
    rows.forEach(([a, b], i) => {
      fit(ctx, a, 90, 90 + i * 52, 24, 150, { font: SERIF, weight: 400 })
      fit(ctx, b, 205, 90 + i * 52, 26, 80, { color: i === 3 ? RED : INK })
    })
    stains(ctx, w, h, rnd, 5, 0.15, 0.3)
  })
}

/** Билет: «КИНО «АРС» · ряд 34 · место 9». */
function biletTex(n: number): THREE.CanvasTexture {
  return canvasTex('kino-bilet-' + n, 256, 128, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#d8c8a0'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = INK
    ctx.lineWidth = 3
    ctx.strokeRect(5, 5, w - 10, h - 10)
    fit(ctx, 'КИНО «АРС»', w / 2, 26, 24, w - 30)
    fit(ctx, `РЯД 34 · МЕСТО ${n}`, w / 2, 64, 26, w - 30, { color: RED })
    fit(ctx, 'Цена 1 р.', w / 2, 98, 20, w - 30, { font: SERIF, weight: 400 })
    stains(ctx, w, h, rnd, 3, 0.12, 0.3)
  })
}

/** Кадр немой фильмы на экране: dir — номер «кадра» (меняется на ходу). */
function filmTex(i: number): THREE.CanvasTexture {
  return canvasTex('kino-film-' + i, 384, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#d8d6cc'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#a8a69c'
    ctx.fillRect(0, h * 0.62, w, h * 0.38)
    if (i === 2) {
      // титр
      ctx.fillStyle = '#1c1a18'
      ctx.fillRect(0, 0, w, h)
      fit(ctx, '— Я вас любил,', w / 2, h * 0.4, 30, w - 40, { color: '#e8e6dc', font: SERIF, italic: true, weight: 400 })
      fit(ctx, 'а вы!..', w / 2, h * 0.6, 30, w - 40, { color: '#e8e6dc', font: SERIF, italic: true, weight: 400 })
      return
    }
    // две фигурки на набережной (немое кино)
    ctx.fillStyle = '#2a2826'
    const fig = (x: number, s: number, hat: boolean) => {
      ctx.beginPath()
      ctx.arc(x, h * 0.36, 10 * s, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillRect(x - 12 * s, h * 0.4, 24 * s, 70 * s)
      if (hat) ctx.fillRect(x - 15 * s, h * 0.3, 30 * s, 5 * s)
    }
    fig(w * (i ? 0.42 : 0.35), 1.1, true)
    fig(w * (i ? 0.55 : 0.62), 1.0, false)
    ctx.strokeStyle = 'rgba(30,28,26,0.3)'
    for (let k = 0; k < 6; k++) {
      ctx.beginPath()
      const x = rnd() * w
      ctx.moveTo(x, 0)
      ctx.lineTo(x + rnd() * 4, h)
      ctx.stroke()
    }
  })
}

interface Mats {
  iron: THREE.Material
  white: THREE.Material
  wood: THREE.Material
  woodD: THREE.Material
  velvet: THREE.Material
  brass: THREE.Material
}

function mats(k: Kit): Mats {
  return {
    iron: k.mat('#2a2826', { rough: 0.45, metal: 0.55 }),
    white: k.mat('#ece4d2', { rough: 0.85 }),
    wood: k.mat('#6a4a30', { rough: 0.7 }),
    woodD: k.mat('#3e2a1c', { rough: 0.7 }),
    velvet: k.mat('#8a3a32', { rough: 1 }),
    brass: k.mat('#c9a24a', { rough: 0.3, metal: 0.8 }),
  }
}

// ───────────── A. подъезд ─────────────

function partA(k: Kit, M: Mats): { letters: THREE.Mesh[] } {
  const g = k.group(XA, 0, 0)
  k.box(50, 0.06, 12, k.texN(cobbleTex(), 12, 3, { rough: 0.9 }), 0, -0.06, 5, { parent: g })
  k.box(50, 0.15, 3.0, k.mat('#8a8478', { rough: 0.95 }), 0, 0, -1.5, { parent: g })
  k.box(50, 0.17, 0.14, k.mat('#7a7468', { rough: 0.9 }), 0, -0.02, 0.0, { parent: g })
  // дом с кинотеатром: три этажа, первый — подъезд с навесом
  const fac = tm(k, rep(plaster('#cfc2a6', { worn: 0.15, key: 'kino-fac' }), 1 / 3), { rough: 0.95 })
  k.box(22, 12, 8, fac, 0, 0, -7, { parent: g })
  k.box(22.6, 0.4, 8.6, M.white, 0, 12, -7, { parent: g })
  const winD = k.mat('#2e3236', { rough: 0.25, metal: 0.3 })
  const winL = k.glow('#f2c66a', 0.95)
  let n = 0
  for (const y of [5.0, 8.4])
    for (const x of [-9, -6, -3, 3, 6, 9]) {
      k.box(1.3, 2.0, 0.08, M.white, x, y - 0.1, -2.98, { parent: g })
      k.box(1.1, 1.8, 0.05, n++ % 3 === 0 ? winL : winD, x, y, -2.92, { parent: g, cast: false })
    }
  // остеклённые двери, навес на чугунных кронштейнах
  for (const x of [-2.4, 0, 2.4]) {
    k.box(1.8, 2.8, 0.1, M.woodD, x, 0.15, -2.95, { parent: g })
    k.box(1.4, 2.3, 0.05, k.glow('#f0c878', 0.9), x, 0.35, -2.88, { parent: g, cast: false })
  }
  k.box(9, 0.2, 2.4, M.iron, 0, 3.4, -1.8, { parent: g })
  for (const x of [-4, 4]) rod(k, [x, 3.4, -0.7], [x, 2.6, -2.95], 0.04, M.iron, g, 5)
  // окошко кассы справа от дверей, цены
  k.box(1.6, 2.4, 0.4, k.mat('#4a3a2c', { rough: 0.7 }), 5.4, 0.15, -2.8, { parent: g })
  k.box(0.7, 0.5, 0.05, k.glow('#f0c878', 0.9), 5.4, 1.25, -2.58, { parent: g, cast: false })
  board(k, signTex2(k, 'kino-kassa', 'КАССА'), 1.2, 0.3, 5.4, 2.2, -2.56, { parent: g })
  board(k, pricesTex(), 0.8, 1.0, 6.9, 1.9, -2.92, { parent: g })
  // афиши по сторонам
  board(k, afishaTex('a', ['ЗАКРОЙЩИК', 'ИЗ ТОРЖКА'], 'комедия в 7 частях'), 1.6, 2.4, -6.4, 2.6, -2.92, { parent: g })
  board(k, afishaTex('b', ['МЕДВЕЖЬЯ', 'СВАДЬБА'], 'драма в 8 частях'), 1.6, 2.4, -8.6, 2.6, -2.92, { parent: g })
  k.bake(g)
  // вывеска «АРС» — светящиеся буквы на кронштейне над навесом
  const letters: THREE.Mesh[] = []
  const sg = k.group(0, 4.2, -2.6, { parent: g })
  k.box(5.6, 1.6, 0.12, k.mat('#1c1915', { rough: 0.6 }), 0, 0, 0, { parent: sg })
  const lit = canvasTex('kino-ars', 512, 160, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h)
    fit(ctx, 'А Р С', w / 2, h / 2 + 4, 130, w - 30, { color: '#ffe8b0', font: SERIF })
  })
  letters.push(k.plane(5.2, 1.4, k.glow('#ffffff', 1, lit), 0, 0.8, 0.07, { parent: sg }))
  for (let i = 0; i < 22; i++) {
    const a = (i / 22) * Math.PI * 2
    letters.push(k.ball(0.05, k.glow('#ffd890'), Math.cos(a) * 2.7, 0.8 + Math.sin(a) * 0.72, 0.08, { parent: sg, cast: false }))
  }
  return { letters }
}

/** Вывеска-доска: светлая надпись на тёмном. */
function signTex2(_k: Kit, key: string, text: string): THREE.CanvasTexture {
  return canvasTex(key, 256, 64, (ctx, w, h) => {
    ctx.fillStyle = '#2a2420'
    ctx.fillRect(0, 0, w, h)
    fit(ctx, text, w / 2, h / 2 + 2, 40, w - 20, { color: '#e8d8a8' })
  })
}

// ───────────── B. зал ─────────────

function partB(k: Kit, M: Mats): { screen: THREE.Mesh; films: THREE.Texture[] } {
  const g = k.group(XB, 0, 0)
  const W = 15
  const z0 = ROW_Z(1) - 5.5
  const z1 = 1.4
  // пол с наклоном не делаем: ряды на ступенях-подиумах (каждый выше на 3 см)
  k.box(W, 0.1, z1 - z0, k.mat('#3a2c24', { rough: 1 }), 0, -0.1, (z0 + z1) / 2, { parent: g })
  const wallM = tm(k, rep(plaster('#7a5a4a', { worn: 0.6, key: 'kino-zal' }), 1 / 3), { rough: 1 })
  k.box(0.3, 6.5, z1 - z0, wallM, -W / 2 - 0.15, 0, (z0 + z1) / 2, { parent: g })
  k.box(0.3, 6.5, z1 - z0, wallM, W / 2 + 0.15, 0, (z0 + z1) / 2, { parent: g })
  k.box(W + 0.6, 0.3, z1 - z0, k.mat('#2a201c', { rough: 1 }), 0, 6.5, (z0 + z1) / 2, { parent: g })
  k.box(W, 6.5, 0.3, wallM, 0, 0, z0 - 0.15, { parent: g })
  // сцена-помост под экраном, экран в чёрной раме, бархатный занавес
  k.box(W, 0.6, 3.0, M.woodD, 0, 0, z0 + 1.5, { parent: g })
  k.box(SCREEN.w + 0.4, SCREEN.h + 0.4, 0.06, k.mat('#141210', { rough: 1 }), 0, SCREEN.y - 0.2, SCREEN.z - 0.08, { parent: g })
  for (const s of [-1, 1]) k.box(2.4, 6.2, 0.2, M.velvet, s * (SCREEN.w / 2 + 1.4), 0, SCREEN.z + 0.1, { parent: g })
  // ряды кресел: скамьи-кресла с откидными сиденьями (один образец — копиями)
  // спинка — за спиной сидящего (к +Z: зрители смотрят на экран, к −Z)
  const seat = new THREE.Group()
  k.box(0.6, 0.06, 0.45, M.velvet, 0, 0.42, 0, { parent: seat })
  k.box(0.6, 0.5, 0.06, M.velvet, 0, 0.48, 0.22, { parent: seat })
  k.box(0.06, 0.6, 0.5, M.iron, 0.32, 0, 0.02, { parent: seat })
  const parts = seat.children as THREE.Mesh[]
  const count = ROWS * 16
  // копии — не в общую «запечку» группы (она слила бы их в одно кресло): добавляются после неё
  const ims = parts.map((src) => {
    const im = new THREE.InstancedMesh(src.geometry, src.material, count)
    im.castShadow = true
    im.receiveShadow = true
    return im
  })
  let ii = 0
  for (let r = 1; r <= ROWS; r++)
    for (let i = 0; i < 16; i++) {
      const x = SEAT_X(i)
      for (let p = 0; p < parts.length; p++) {
        const m = new THREE.Matrix4().makeTranslation(x + parts[p].position.x, parts[p].position.y, ROW_Z(r) + parts[p].position.z)
        ims[p].setMatrixAt(ii, m)
      }
      ii++
    }
  for (const im of ims) {
    im.instanceMatrix.needsUpdate = true
    im.computeBoundingSphere()
  }
  // номер ряда на крайнем кресле: «34»
  const num = canvasTex('kino-row34', 128, 64, (ctx, w, h) => {
    ctx.fillStyle = '#c9a24a'
    ctx.fillRect(0, 0, w, h)
    fit(ctx, '34', w / 2, h / 2 + 2, 48, w - 10, { color: INK })
  })
  k.plane(0.26, 0.13, k.mat('#ffffff', { map: num, rough: 0.4, metal: 0.4 }), SEAT_X(15) + 0.36, 0.5, ROW_Z(34) + 0.0, { parent: g, ry: 90 })
  // публика ближе к экрану — затылки и плечи (копиями)
  const head = new THREE.SphereGeometry(0.11, 10, 8)
  const body = new THREE.SphereGeometry(0.22, 10, 8)
  const pm = k.mat('#1e1a18', { rough: 1 })
  const crowd = 9 * 12
  const imH = new THREE.InstancedMesh(head, pm, crowd)
  const imB = new THREE.InstancedMesh(body, pm, crowd)
  let c = 0
  const rnd = k.rnd
  for (let r = 1; r <= 12; r++)
    for (let i = 0; i < 9; i++) {
      const x = SEAT_X(Math.floor(rnd() * 16)) + (rnd() - 0.5) * 0.1
      const z = ROW_Z(r) + 0.05
      imH.setMatrixAt(c, new THREE.Matrix4().makeTranslation(x, 1.18 + rnd() * 0.08, z))
      imB.setMatrixAt(c, new THREE.Matrix4().compose(new THREE.Vector3(x, 0.86, z + 0.02), new THREE.Quaternion(), new THREE.Vector3(1, 1.1, 0.7)))
      c++
    }
  // пианино и стул тапёра — слева у помоста
  const pg = k.group(-5.2, 0, z0 + 3.6, { parent: g, ry: 90 })
  k.box(1.5, 1.3, 0.6, k.mat('#1a1410', { rough: 0.3 }), 0, 0, 0, { parent: pg })
  k.box(1.4, 0.06, 0.25, k.mat('#ece6d6', { rough: 0.3 }), 0, 0.75, 0.38, { parent: pg })
  k.box(0.5, 0.06, 0.4, M.woodD, 0, 0.5, 0.95, { parent: pg })
  k.bake(g)
  g.add(...ims, imH, imB)
  const films = [filmTex(0), filmTex(1), filmTex(2)]
  const screen = k.plane(SCREEN.w, SCREEN.h, k.glow('#ffffff', 1, films[0]), XB, SCREEN.y + SCREEN.h / 2, SCREEN.z, {})
  return { screen, films }
}

// ───────────── C. видение: Елена Боур ─────────────

function partC(k: Kit, M: Mats): THREE.Group {
  const g = k.group(XC, 0, 0)
  const st = k.group(0, 0, 0, { parent: g })
  const W = 6
  const D = 4
  k.box(W, 0.12, D, k.texN(mud(), 2, 2, { rough: 1 }), 0, -0.12, 0, { parent: st })
  const back = canvasTex('kino-garden', 1024, 768, (ctx, w, h, rnd) => {
    const gr = ctx.createLinearGradient(0, 0, 0, h)
    gr.addColorStop(0, '#d8dccc')
    gr.addColorStop(1, '#f2e8cc')
    ctx.fillStyle = gr
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#7a8a5a'
    for (let i = 0; i < 18; i++) {
      ctx.beginPath()
      ctx.ellipse(rnd() * w, h * (0.35 + rnd() * 0.25), 70 + rnd() * 50, 90 + rnd() * 40, 0, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.fillStyle = '#9aa878'
    ctx.fillRect(0, h * 0.72, w, h * 0.28)
  })
  k.box(W, 5, 0.12, k.mat('#ffffff', { map: back, rough: 1 }), 0, -0.12, -D / 2, { parent: st })
  // белая беседка-ротонда
  const pav = k.group(-0.6, 0, -0.9, { parent: st })
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + 0.3
    if (Math.sin(a) > 0.6) continue
    k.cyl(0.08, 0.1, 2.6, M.white, Math.cos(a) * 1.3, 0.15, Math.sin(a) * 1.3, { parent: pav, seg: 10 })
  }
  k.cyl(1.5, 1.5, 0.15, M.white, 0, 0, 0, { parent: pav, seg: 18 })
  k.cyl(1.55, 1.55, 0.2, M.white, 0, 2.75, 0, { parent: pav, seg: 18 })
  k.lathe([[0.001, 0], [1.6, 0], [1.2, 0.5], [0.4, 0.9], [0.001, 1.0]], k.mat('#5a7a62', { rough: 0.6, metal: 0.2 }), 0, 2.95, 0, { parent: pav })
  // розы — красные
  for (let i = 0; i < 12; i++) k.ball(0.06, k.mat(RED, { rough: 0.8 }), 1.4 + (i % 4) * 0.18, 0.4 + Math.floor(i / 4) * 0.22, -1.2 + (i % 3) * 0.2, { parent: st, seg: 6 })
  k.bake(st)
  const bour = doll(k, BOUR_YOUNG, -0.4, 0.2, { turn: 60, armL: ARMS.down, armR: [70, 20, 20, 0], head: [-20, -6, 0] }, { parent: g })
  bour.root.position.y = 0.0
  const ipp = doll(k, IPPOLIT_DYED, 0.35, 0.45, { turn: -110, bow: 30, armL: ARMS.back, armR: [60, -10, 30, 0], head: [0, 20, 0] }, { parent: g })
  void ipp
  return g
}

// ───────────── люди ─────────────

const STAND: Pose = { sit: false, lean: 0, twist: 0, bow: 0, head: [0, 0, 0], armL: ARMS.down, armR: ARMS.down }
const CAB_AT = { x: XA - 6.5, z: 1.4 }
type Spot = { x: number; z: number; y: number; turn: number; pose?: Pose; sit?: boolean }
const IPP_AT: Record<string, Spot> = {
  door: { x: XA - 0.9, z: -1.2, y: 0.15, turn: 160, pose: { armL: ARMS.back, armR: [40, 10, 40, -10], head: [-10, -6, 0] } },
  kassa: { x: XA + 5.25, z: -1.95, y: 0.15, turn: 170, pose: { bow: 8, armR: [62, 4, 40, -20], head: [0, 6, 0] } },
  leave: { x: XA + 0.2, z: -1.6, y: 0.15, turn: 20, pose: { armL: ARMS.back, head: [0, 4, 0] } },
}
const LIZA_AT: Record<string, Spot> = {
  door: { x: XA - 1.7, z: -1.0, y: 0.15, turn: 140, pose: { head: [0, -4, 0] } },
  kassa: { x: XA + 4.3, z: -1.6, y: 0.15, turn: 140, pose: { armL: [30, -10, 50, -20], head: [20, 0, 0] } },
  leave: { x: XA - 0.7, z: -1.4, y: 0.15, turn: 30, pose: { armL: [20, -10, 40, 0], head: [0, 10, 0] } },
}

function people(k: Kit, views: Record<string, View3D>): void {
  const ipp = doll(k, IPPOLIT_BALD_HAT, IPP_AT.door.x, IPP_AT.door.z, { ...STAND })
  const liza = doll(k, LIZA_CAP, LIZA_AT.door.x, LIZA_AT.door.z, { ...STAND })
  k.talker('ipp', ipp)
  k.talker('liza', liza)
  // в 34-м ряду (сидят): отдельные куклы того же облика
  const ippS = doll(k, IPPOLIT_BALD_HAT, PAIR_ROW.xI, PAIR_ROW.z, { sit: true, seat: 0.44, turn: 180, armL: ARMS.lap, armR: ARMS.lap, head: [0, -4, 0] })
  const lizaS = doll(k, LIZA_CAP, PAIR_ROW.xL, PAIR_ROW.z, { sit: true, seat: 0.44, turn: 180, bow: 12, armL: ARMS.lap, armR: ARMS.lap, head: [0, -12, 0] })
  k.talker('ipp', ippS)
  k.talker('liza', lizaS)
  const tap = doll(k, TAPER, XB - 5.2 + 0.95, ROW_Z(1) - 5.5 + 3.6, { sit: true, seat: 0.52, turn: -90, armL: [50, -10, 40, -20], armR: [50, 10, 40, -20], head: [0, 10, 0] })
  // извозчик у тротуара; прохожие
  const C = cab(k, CAB_AT.x, CAB_AT.z, 0)
  doll(k, IZVOZCHIK16, C.box[0], C.box[2], { sit: true, seat: C.boxY, turn: 90, armL: [40, -6, 50, -10], armR: [40, -6, 50, -10] }, { parent: C.root }).life = 0.6
  const ippCab = doll(k, IPPOLIT_BALD_HAT, C.seatNear[0], C.seatNear[2], { sit: true, seat: C.seatY, turn: 90, armL: ARMS.lap, armR: ARMS.lap, head: [-20, 0, 0] }, { parent: C.root })
  const lizaCab = doll(k, LIZA_CAP, C.seatFar[0], C.seatFar[2], { sit: true, seat: C.seatY, turn: 90, armL: ARMS.lap, armR: ARMS.lap, head: [20, 0, 0] }, { parent: C.root })
  const walkers = [doll(k, PROHOZHIE[0], XA - 10, -1.6, { ...STAND, turn: 90 }), doll(k, PROHOZHIE[1], XA + 10, -2.2, { ...STAND, turn: -90 })]
  for (const d of walkers) d.root.position.y = 0.15
  const loop = (d: Doll, a: [number, number], b: [number, number], speed: number) => {
    const go = async (j: number): Promise<void> => {
      const [x, z] = j % 2 ? b : a
      await d.walkTo(x, z, speed)
      await d.wait(2 + (j % 3))
      return go(j + 1)
    }
    void go(1)
  }
  loop(walkers[0], [XA - 10, -1.6], [XA + 12, -1.7], 0.7)
  loop(walkers[1], [XA + 10, -2.2], [XA - 12, -2.1], 0.6)
  // билеты в руке у Ипполита Матвеевича
  const tickets = k.group(0, -0.07, 0.04, { parent: ipp.armR.c })
  for (const [i, n] of [[0, 9], [1, 10]] as const) k.plane(0.12, 0.06, k.mat('#ffffff', { map: biletTex(n), rough: 0.9, side: THREE.DoubleSide }), 0.004 * i, -0.025 * i, 0.012 * i, { parent: tickets, ry: 90, rz: 8 - i * 14 })

  let key = ''
  k.flagHooks.push((f: Flags) => {
    const p = f.pair ?? ''
    key = p
    const inCab = p === 'cab'
    const row = p === 'row34'
    ippCab.root.visible = lizaCab.root.visible = inCab
    ippS.root.visible = lizaS.root.visible = row
    const si = IPP_AT[p]
    const sl = LIZA_AT[p]
    ipp.root.visible = !!si
    liza.root.visible = !!sl
    if (si) ipp.place(si.x, si.z, si.turn).set({ ...STAND, ...(si.pose ?? {}), turn: si.turn })
    if (sl) liza.place(sl.x, sl.z, sl.turn).set({ ...STAND, ...(sl.pose ?? {}), turn: sl.turn })
    for (const d of [ipp, liza]) d.root.position.y = 0.15
    tickets.visible = p === 'kassa'
    // кадры говорящих
    if (inCab) views.ipp = views.liza = views.facade
    else if (row) {
      // сверху, поверх спинок тридцать третьего ряда
      views.ipp = { at: [PAIR_ROW.xI, 1.1, PAIR_ROW.z], w: 1.6, h: 1.3, yaw: 180, pitch: 16 }
      views.liza = { at: [PAIR_ROW.xL, 1.06, PAIR_ROW.z], w: 1.4, h: 1.2, yaw: 180, pitch: 16 }
    } else if (si) {
      views.ipp = { at: [si.x, 1.55, si.z], w: 2.0, h: 1.8, pitch: 5 }
      views.liza = { at: [(sl ?? si).x, 1.45, (sl ?? si).z], w: 2.0, h: 1.8, pitch: 5 }
    }
    views.pair = row ? views.row34 : { at: [((si?.x ?? 0) + (sl?.x ?? 0)) / 2, 1.4, -1.3], w: 3.2, h: 2.4, pitch: 5 }
  })
  // Лиза щурится и тянет шею к далёкому экрану; тапёр играет
  k.anim((t) => {
    if (key === 'row34') {
      lizaS.v.bow = 12 + Math.sin(t * 0.7) * 6
      lizaS.v.headX = -12 + Math.sin(t * 0.9) * 4
    }
    tap.v.armL0 = 50 + Math.abs(Math.sin(t * 7)) * 10
    tap.v.armR0 = 50 + Math.abs(Math.sin(t * 7 + 1)) * 10
  })
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  evening: {
    sky: ['#24323e', '#5a6a74', '#c8945e'],
    sun: { dir: [-0.6, 0.2, 0.7], color: '#ffb880', power: 1.0 },
    hemi: { sky: '#8a96a8', ground: '#3a2e24', power: 1.0 },
    fog: { color: '#4a5058', density: 0.005 },
    exposure: 1.4,
    sat: 0.46,
    lit: true,
    vignette: 0.55,
  },
  // зал: темно, свет — от экрана
  dark: {
    sky: ['#0c0a0a', '#161210', '#1e1a16'],
    sun: { dir: [0.2, 0.7, 0.6], color: '#c8d0dc', power: 0.15 },
    hemi: { sky: '#8a8480', ground: '#2a2420', power: 1.25 },
    fog: { color: '#1a1614', density: 0.006 },
    exposure: 1.9,
    sat: 0.3,
    ink: '#0a0806',
    paper: '#e8d8bc',
    vignette: 0.72,
  },
  dream: {
    sky: ['#e8dcc4', '#efe4cc', '#f4ead4'],
    sun: { dir: [0.25, 0.75, 0.6], color: '#fff6e4', power: 2.6 },
    hemi: { sky: '#f6eedc', ground: '#a89070', power: 1.4 },
    fog: { color: '#efe4cc', density: 0.003 },
    exposure: 1.25,
    sat: 0.42,
    vignette: 0.64,
  },
}

export const kino3d: Scene3D = {
  id: 'kino',
  title: 'Кино «Арс»',
  fov: 30,
  shadow: { center: [XA, 1, -2], size: 16 },
  cast: [IPPOLIT_BALD_HAT, LIZA_CAP, TAPER, IZVOZCHIK16, PROHOZHIE[0], PROHOZHIE[1], BOUR_YOUNG, IPPOLIT_DYED],
  beasts: [CAB_HORSE],
  defaultTime: 'evening',
  times,
  build(k) {
    const M = mats(k)
    const a = partA(k, M)
    const b = partB(k, M)
    const vis = partC(k, M)
    people(k, kino3d.views)
    // свет: подъезд, экран, видение
    const fills = [point(k, [XA, 4, 5], '#ffd8a8', 3.0, 18, 1.1), point(k, [XB, 3.5, SCREEN.z + 4], '#e8eef4', 3.4, 42, 0.9), point(k, [XB, 2.2, ROW_Z(34) - 2.6], '#cfd8e8', 1.6, 7, 1.1), point(k, [XC, 3, 4], '#fff2dc', 1.8, 12, 1.2), point(k, [XB, 5.2, ROW_Z(16)], '#d8dce4', 2.4, 26, 1.0)]
    k.timed.push((time) => {
      fills[0].intensity = time === 'evening' ? 3.0 : 0
      fills[1].intensity = time === 'dark' ? 3.4 : 0
      fills[2].intensity = time === 'dark' ? 1.6 : 0
      // видению — свой свет; в тёмном зале тот же светильник — луч из будки механика за последним рядом
      if (time === 'dark') {
        fills[3].position.set(XB, 4.4, 2.6)
        fills[3].color.set('#b8c4d8')
        fills[3].distance = 26
        fills[3].intensity = 3.2
      } else {
        fills[3].position.set(XC, 3, 4)
        fills[3].color.set('#fff2dc')
        fills[3].distance = 12
        fills[3].intensity = time === 'dream' ? 1.8 : 0
      }
      fills[4].intensity = time === 'dark' ? 5.0 : 0
      fills[4].distance = 30
      fills[4].decay = 0.85
    })
    k.flagHooks.push((f: Flags) => (vis.visible = f.vision === 'bour'))
    // фильма мерцает и сменяет кадры; буквы «АРС» горят
    let fi = 0
    k.anim((t) => {
      const n = Math.floor(t / 3) % 3
      if (n !== fi) {
        fi = n
        ;(b.screen.material as THREE.MeshBasicMaterial).map = b.films[n]
      }
      ;(b.screen.material as THREE.MeshBasicMaterial).color.setScalar(0.85 + Math.random() * 0.15)
      fills[1].intensity = fills[1].intensity > 0 ? 3.2 + Math.random() * 0.5 : 0
      a.letters.forEach((l, i) => (l.visible = i === 0 || (Math.floor(t * 4) + i) % 3 !== 0))
    })
    cameraRig(k, times, { refDist: 20, refZ: 1, shadowCenter: [XA, 1, -2], follow: true, followZ: -2 })
  },
  views: {
    wide: { at: [XA - 1.5, 3.4, -2.5], w: 15, h: 9, pitch: 5 },
    facade: { at: [XA - 1.5, 3.4, -2.5], w: 15, h: 9, pitch: 5 },
    kassa: { at: [XA + 5.0, 1.5, -2.2], w: 3.6, h: 2.6, yaw: -10, pitch: 4 },
    bilety: { at: [XA + 5.5, 1.3, -2.4], w: 0.9, h: 0.7, yaw: 62, pitch: 8 },
    // из-за спины тридцать четвёртого ряда: экран далеко
    zal: { at: [XB, 1.5, ROW_Z(24)], w: 9, h: 6.4, pitch: 4 },
    row34: { at: [(PAIR_ROW.xI + PAIR_ROW.xL) / 2, 0.95, PAIR_ROW.z], w: 2.6, h: 1.8, yaw: 180, pitch: 15 },
    screen: { at: [XB, SCREEN.y + SCREEN.h / 2, SCREEN.z], w: 10, h: 6.6, pitch: 0 },
    pair: { at: [XA - 1.3, 1.4, -1.3], w: 3.2, h: 2.4, pitch: 5 },
    bour: { at: [XC - 0.1, 1.3, 0.1], w: 3.4, h: 2.6, pitch: 6 },
    ipp: { at: [XA - 0.9, 1.55, -1.2], w: 2.0, h: 1.8, pitch: 5 },
    liza: { at: [XA - 1.7, 1.45, -1.0], w: 2.0, h: 1.8, pitch: 5 },
  },
  hotspots: {
    bilety: [XA + 5.5, 1.3, -2.4],
    afisha: [XA - 6.4, 2.0, -2.88],
  },
}
