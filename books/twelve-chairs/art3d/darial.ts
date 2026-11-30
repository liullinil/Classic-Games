// Дарьяльское ущелье — в объёме (глава XXXVIII «Под облаками»). Здесь же — «ровная площадка» на отвесной скале,
// где десять дней сидит отец Федор, и Крестовый перевал, где его «укусил орел».
// «Там, где скалы так сдавили течение Терека, что пролет моста равен всего десяти саженям, концессионеры увидели
// столько надписей на скалистых стенках ущелья…»; «Чуть повыше облака и несколько ниже орла! Надпись: «Коля и Мика,
// июль 1914 г.»… Каждая буква величиною в метр и нарисована масляной краской!»; «сложил на парапет, ограждавший шоссе
// от кипучей бездны Терека, запасы любительской колбасы и стал подниматься на скалу»; «фундамент замка Тамары,
// сохранившийся на скале, похожей на лошадиный зуб»; «Поворотив за острый выступ, отец Федор налетел на старика
// в золотом пенсне»; «Он взвился и в несколько скачков очутился сажен на десять выше самой высокой надписи»;
// «Скала опускалась на шоссе перпендикулярно»; «Через десять дней из Владикавказа прибыла пожарная команда…».
//
// Зритель смотрит из +Z в −Z. Шоссе идёт вдоль X (концессионеры — к +X, к Тифлису; отец Федор — навстречу).
//   Стена ущелья (z ≈ −3.8) — отвесный гранит до 55 м; на ней надписи: «КОЛЯ и МИКА / июль 1914 г.» метровыми
//   буквами на высоте ~14 м, ниже и левее — множество мелких; слева у дороги — уступы, по которым лезет Остап
//   (там его мелом — «КИСА И ОСЯ…»); над надписями, на 36 м, — площадка отца Федора. Под надписью Коли и Мики — облако,
//   над ней кружит орёл. Справа на шоссе — «острый выступ».
//   За парапетом (z ≈ 2.7) — обрыв к Терeку (y ≈ −10); за рекой правее — скала «лошадиный зуб» с руинами замка Тамары
//   (там живут совы); левее — каменный мост в десять сажен. Ущелье вверх по Тереку (+X) замыкают стены и облака.
//   K. Крестовый перевал (x ≈ −560): снежная седловина, каменный крест на ступенчатом постаменте, дорога, облака.
//
// Время: morning · day · evening · night · dawn.
// Флаги:
//   ostap = walk | insc | parapet | climb | write | jump | greet | chase | below | rage | swear | leave
//   ipp   = walk | insc | watch | castle | choked | ground | run | rage | swear | leave
//   fyodor = enter | pass (K) | cloud | turn | choke | flee | climb | high | ledge | lie | cry | eat | sun | tamara
//            | preach | stand | finger | sing (на лестнице) | down (внизу, у брандмейстера) | wagon (увозят на лестнице)
//   food  = parapet | hands | ledge | claws — колбаса и хлеб: на парапете, у отца Федора, на площадке, у орла
//   chalk = half — недописанное Остапом «КИСА И ОСЯ»;   pince = 1 — пенсне Кисы поблёскивает на дне ущелья
//   tamara = fly | near | away;  birds = 1 — птицы на площадке;  eagles = steal — орёл крадёт колбасу
//   tour = 1 — проводники и экскурсанты внизу;  cars = 1 — автомобили на шоссе
//   fire = arrive | ladder | down | away — пожарная команда: подъезжает, лестница к площадке, сняли, увозят
// Эффекты: crack — «Ущелье раскололось… Терек прекратил свой тысячелетний крик» (вода замирает);
//          rockets — царица пускает шутихи.
// Виды: wide, wall, narrows, bridge, insc, kolya, parapet, climb, castle, owls, staff, pass, cloud, spur, choke, jump,
//   flee, chase, cliff, high, ledge, drop, down, lie, leave, night, eat, cars, sun, tamarafly, rockets, preach, tour,
//   eagles, eagle, fire, ladder, echo, brand, away; говорящие ostap, ipp, fyodor, tamara, provodnik, ekskurs.
// (Разработка: ?hotdbg — красные бусины на местах меток.)

import * as THREE from 'three'
import { beast, type BeastLook } from '../../../src/stage3d/beast'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Arm, type Doll, type Pose } from '../../../src/stage3d/doll'
import type { Flags, Kit, V3 } from '../../../src/stage3d/kit'
import { canvasTex, softDisc, speckle, stains } from '../../../src/stage3d/textures'
import { FIREMAN } from './cast'
import { IPP_BEGGAR_HAT, OSTAP_DUSTY } from './cast/ch36'
import { FYODOR_RAGGED } from './cast/ch37'
import { BRANDMEISTER, DRIVER, EXCURS, GUIDES, TAMARA } from './cast/ch38'
import { cliffFace, cloud, crook, eagle, eagleFlap, fbm, loaf, ridge, ridgeTex, rockMass, rockTex, sausages, terrain, torrent, type Cloud, type Eagle } from './parts/caucasus'
import { motorcar, rollMotorcar, type Motorcar } from './parts/motorcar'
import { raggedFyodor } from './parts/ragged'
import { glintSprite } from './parts/shapes'
import { bird, birdIdle, type Bird } from './parts/critters'
import { boulder, lieGroup } from './parts/summer'
import { Cue, inHand } from './parts/town'

const RED = '#c8321f'

// ───────────── размеры ─────────────

const CLIFF_Z = -3.8
const PARA_Z = 2.7
const RIVER_Y = -10
/** Площадка отца Федора: середина верха. */
const LEDGE: V3 = [6, 36.2, -3.25]
/** Надпись Коли и Мики: середина. */
const KOLYA: [number, number] = [2.5, 14.4]
/** Уступы, по которым Остап лезет «увековечиться», и где он пишет мелом. */
const BUTT_X = -8.4
const CHALK: [number, number] = [-7.6, 4.6]
/** Колбаса и хлеб на парапете. */
const FOOD_AT: V3 = [-5.4, 0.86, PARA_Z]
/** Острый выступ скалы на шоссе. */
const SPUR_X = -0.6
/** Где стоит Киса, разглядывая замок; где его хватает отец Федор. */
const IPP_AT: [number, number] = [-4.2, 1.5]
const CHOKE: [number, number] = [-3.2, 1.3]
/** Скала «лошадиный зуб» с руинами замка Тамары. */
const CASTLE = { x: 40, z: 23, base: RIVER_Y, top: 21 }
/** Мост в десять сажен. */
const BRIDGE_X = -50
/** Крестовый перевал. */
const XK = -560
/** Высота снежной седловины Крестового перевала. */
const hK = (x: number, z: number) => Math.pow(Math.abs(x - XK) / 60, 2) * 14 + Math.max(0, -z - 6) * 0.08 + (fbm(x / 9, z / 9, 81) - 0.5) * 1.6
/** Пожарная лестница: от повозки на шоссе — к площадке. */
const LADDER_TOP: V3 = [LEDGE[0] - 0.2, LEDGE[1] + 0.3, CLIFF_Z + 1.1]
const LADDER_FOOT: V3 = [LEDGE[0] - 0.6, 1.15, 1.3]
/** Насколько лестница уходит к скале на метр подъёма. */
const LADDER_DZ = (LADDER_FOOT[2] - LADDER_TOP[2]) / (LADDER_TOP[1] - LADDER_FOOT[1])

const STAND: Pose = { legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], sit: false, lean: 0, twist: 0, bow: 0, head: [0, 0, 0], armL: ARMS.down, armR: ARMS.down }
const SITP = (seat: number, more: Pose = {}): Pose => ({ ...STAND, sit: true, seat, armL: ARMS.lap, armR: ARMS.lap, ...more })
const HIP: Arm = [-15, 45, 100, -90]
const UP: Arm = [160, 18, 10, 0]
const WIDE: Arm = [80, 70, 10, 0]
const CLIMB_L: Arm = [150, 20, 40, 0]
const CLIMB_R: Arm = [140, -20, 50, 0]
const THROTTLE: Arm = [82, -14, 30, 0]
const POINTR: Arm = [100, -40, 6, 0]

const HORSES: BeastLook[] = [
  { kind: 'horse', coat: '#4a3626', mane: '#1a120c' },
  { kind: 'horse', coat: '#2e231b', mane: '#120d09' },
]

const sstep = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

// ───────────── фактуры: надписи, снег ─────────────

interface Graffito {
  text: string
  x: number
  y: number
  /** Высота букв, м. */
  h: number
  color: string
  font?: 'serif' | 'sans' | 'hand'
  rot?: number
}

/** Надписи на скале — краской, смолой, мелом. «Пейзаж становился все мрачнее, а надписи на скалах многочисленнее». */
const GRAFFITI: Graffito[] = [
  { text: 'ЗДЕСЬ БЫЛ ВАСЯ 1909 г.', x: -13.5, y: 2.6, h: 0.32, color: '#efe8d8', font: 'hand', rot: -3 },
  { text: 'ЛЁЛЯ', x: -12, y: 5.6, h: 0.5, color: '#d8d2c2', font: 'serif' },
  { text: 'СЕРЁЖА и КАТЯ 1912', x: 7.5, y: 3.2, h: 0.36, color: '#e8e2d2', font: 'hand', rot: 2 },
  { text: 'ТИФЛИСЪ 1913', x: 11.5, y: 6.0, h: 0.42, color: '#1a1816', font: 'serif' },
  { text: 'МАРУСЯ', x: -2.2, y: 7.6, h: 0.55, color: '#c8321f', font: 'sans', rot: -4 },
  { text: 'ГОГИ 1925', x: 9.2, y: 9.0, h: 0.5, color: '#efe8d8', font: 'sans' },
  { text: 'Н. П. и А. К. 1911', x: -12.2, y: 9.2, h: 0.36, color: '#e8e2d2', font: 'hand' },
  { text: 'ПАША', x: -5.4, y: 11.2, h: 0.48, color: '#1a1816', font: 'sans', rot: 3 },
  { text: 'ЭКСКУРСИЯ ШКОЛЫ II СТУПЕНИ 1926', x: 1.6, y: 1.9, h: 0.26, color: '#efe8d8', font: 'sans' },
  { text: 'ЛЮБА + ВОВА', x: 12.4, y: 11.6, h: 0.4, color: '#efe8d8', font: 'hand', rot: -2 },
  { text: 'ШУРА', x: -10.4, y: 13.0, h: 0.44, color: '#d8d2c2', font: 'serif' },
  { text: 'КОСТЯ', x: 9.6, y: 17.8, h: 0.5, color: '#efe8d8', font: 'sans', rot: 4 },
  { text: 'А. Б. 1908', x: -4.0, y: 18.6, h: 0.4, color: '#1a1816', font: 'serif' },
]

function fontOf(f: Graffito['font'], px: number): string {
  if (f === 'serif') return `700 ${px}px 'Old Standard TT', Georgia, serif`
  if (f === 'hand') return `italic 600 ${px}px 'Old Standard TT', Georgia, serif`
  return `700 ${px}px 'Oswald Variable', 'Oswald', 'Arial Narrow', sans-serif`
}

/** Надпись на прозрачном холсте: краска чуть потекла, края неровные. Возвращает фактуру и отношение ширины к высоте. */
function graffitoTex(key: string, lines: string[], color: string, font: Graffito['font'], drip = true): { tex: THREE.CanvasTexture; aspect: number } {
  const px = 90
  const probe = document.createElement('canvas').getContext('2d')!
  probe.font = fontOf(font, px)
  const wMax = Math.max(...lines.map((l) => probe.measureText(l).width))
  const W = Math.min(2048, Math.ceil(wMax + 40))
  const H = Math.ceil(lines.length * px * 1.18 + 30)
  const tex = canvasTex(`dar-graf:${key}`, W, H, (ctx, w, h, rnd) => {
    ctx.clearRect(0, 0, w, h)
    ctx.font = fontOf(font, px)
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillStyle = color
    lines.forEach((l, i) => ctx.fillText(l, w / 2, 15 + px * 0.6 + i * px * 1.18))
    if (drip) {
      // потёки масляной краски под буквами
      ctx.strokeStyle = color
      for (let i = 0; i < Math.round(w / 60); i++) {
        const x = 20 + rnd() * (w - 40)
        const y = 15 + px * 0.95 + Math.floor(rnd() * lines.length) * px * 1.18
        ctx.lineWidth = 2 + rnd() * 3
        ctx.beginPath()
        ctx.moveTo(x, y)
        ctx.lineTo(x + (rnd() - 0.5) * 2, y + 6 + rnd() * 18)
        ctx.stroke()
      }
    }
    // выщербины и грязь — прозрачными пятнами
    ctx.globalCompositeOperation = 'destination-out'
    for (let i = 0; i < 260; i++) {
      ctx.fillStyle = `rgba(0,0,0,${0.3 + rnd() * 0.6})`
      ctx.fillRect(rnd() * w, rnd() * h, 2 + rnd() * 5, 2 + rnd() * 4)
    }
    ctx.globalCompositeOperation = 'source-over'
  })
  tex.anisotropy = 8
  return { tex, aspect: W / H }
}

/** Снег перевала: белое с голубоватыми тенями, проталины камня, следы ветра. */
function snowTex(): THREE.CanvasTexture {
  return canvasTex('dar-snow', 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#e8ecee'
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 26, 0.12, 0.3)
    for (let i = 0; i < 60; i++) {
      ctx.fillStyle = `rgba(${rnd() < 0.5 ? '70,72,76' : '110,106,96'},${0.25 + rnd() * 0.35})`
      ctx.beginPath()
      ctx.ellipse(rnd() * w, rnd() * h, 4 + rnd() * 26, 2 + rnd() * 10, rnd() * 3, 0, Math.PI * 2)
      ctx.fill()
    }
    for (let i = 0; i < 200; i++) {
      ctx.strokeStyle = `rgba(160,176,190,${0.1 + rnd() * 0.2})`
      ctx.lineWidth = 1
      const x = rnd() * w
      const y = rnd() * h
      ctx.beginPath()
      ctx.moveTo(x, y)
      ctx.lineTo(x + 20 + rnd() * 40, y + (rnd() - 0.5) * 4)
      ctx.stroke()
    }
    speckle(ctx, w, h, rnd, 2500, 0.06)
  })
}

// ───────────── ущелье ─────────────

interface Gorge {
  terek: ReturnType<typeof torrent>
  chalk: THREE.Mesh
  clouds: Cloud[]
  owlEyes: THREE.Mesh[]
}

/** Ровные места стены: [x0, x1, y0, y1] — под каждой надписью, площадка и путь отца Федора наверх. */
const FLAT: [number, number, number, number][] = []

/** Маска рельефа стены: гладко там, где надписи, площадка и путь наверх; у самой дороги — почти гладко. */
function wallMask(x: number, y: number): number {
  let flat = 0
  for (const [x0, x1, y0, y1] of FLAT) {
    const dx = Math.max(x0 - x, 0, x - x1)
    const dy = Math.max(y0 - y, 0, y - y1)
    if (dx > 1.6 || dy > 1.6) continue
    flat = Math.max(flat, 1 - sstep(0, 1.6, Math.hypot(dx, dy)))
  }
  return (1 - flat) * (0.25 + 0.75 * sstep(0, 3, y))
}

function gorge(k: Kit): Gorge {
  const granite = k.tex(rockTex('dar-wall', '#4a4640'), [6, 6], { rough: 0.95 })
  const dark = k.tex(rockTex('dar-far', '#3e3a36'), [9, 9], { rough: 0.95 })
  // надписи: сперва меряем, где они лягут, — под ними стена будет ровной
  const marks = GRAFFITI.map((gr, i) => {
    const t = graffitoTex('g' + i, [gr.text], gr.color, gr.font)
    const hh = gr.h * 1.6
    return { gr, ...t, w: hh * t.aspect, hh }
  })
  const kolya = graffitoTex('kolya', ['КОЛЯ и МИКА', 'июль 1914 г.'], '#f2ece0', 'sans')
  const kH = 2 * 1.18 + 0.3
  const kW = kH * kolya.aspect
  const ch = graffitoTex('chalk', ['КИСА И ОСЯ'], '#f4f4ee', 'hand', false)
  FLAT.length = 0
  for (const m of marks) FLAT.push([m.gr.x - m.w / 2 - 0.2, m.gr.x + m.w / 2 + 0.2, m.gr.y - m.hh / 2 - 0.2, m.gr.y + m.hh / 2 + 0.2])
  FLAT.push([KOLYA[0] - kW / 2 - 0.3, KOLYA[0] + kW / 2 + 0.3, KOLYA[1] - kH / 2 - 0.3, KOLYA[1] + kH / 2 + 0.3])
  FLAT.push([CHALK[0] - 0.4 - 0.55 * ch.aspect / 2, CHALK[0] + 0.4 + 0.55 * ch.aspect / 2, CHALK[1] - 0.6, CHALK[1] + 0.6])
  FLAT.push([LEDGE[0] - 1.4, LEDGE[0] + 1.4, 0, LEDGE[1] + 2.2])
  FLAT.push([BUTT_X - 2, BUTT_X + 2, 0, 4.4])
  // стена ущелья над шоссе
  cliffFace(k, { x0: -120, x1: 120, y0: -0.05, top: (x) => 54 + Math.sin(x * 0.05) * 6 + Math.sin(x * 0.13) * 4, z: CLIFF_Z, step: 1.0, amp: 1.7, scale: 1.25, seed: 61, mat: granite, mask: wallMask })
  // шоссе, парапет, подпорная стена к реке
  const g = k.group()
  const road = canvasTex('dar-road', 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#8a8070'
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 26, 0.2, 0.35)
    for (let i = 0; i < 6000; i++) {
      const v = 0.78 + rnd() * 0.36
      ctx.fillStyle = `rgba(${Math.round(150 * v)},${Math.round(140 * v)},${Math.round(122 * v)},0.6)`
      ctx.fillRect(rnd() * w, rnd() * h, 2 + rnd() * 2, 2 + rnd() * 2)
    }
  })
  k.plane(240, PARA_Z - CLIFF_Z, k.texN(road, 240 / 5, 1.3, { rough: 0.95 }), 0, 0.01, (PARA_Z + CLIFF_Z) / 2, { rx: -90, receive: true, parent: g })
  const stone = k.tex(rockTex('dar-para', '#8c8474'), [1.4, 1.4], { rough: 0.9 })
  k.box(240, 0.78, 0.5, stone, 0, 0, PARA_Z + 0.05, { parent: g })
  k.box(240, 0.08, 0.6, k.mat('#a29a8a', { rough: 0.9 }), 0, 0.78, PARA_Z + 0.05, { parent: g })
  k.bake(g)
  cliffFace(k, { x0: -120, x1: 120, y0: RIVER_Y - 0.5, top: () => -0.02, z: PARA_Z + 0.32, step: 1.6, amp: 0.7, seed: 63, mat: dark, cast: false, mask: (_x, y) => Math.min(1, -y / 2.5) })
  // Терек и дальний берег
  const terek = torrent(k, { x: 0, z: 9.5, len: 260, wid: 13, y: RIVER_Y, dir: -1, speed: 4.4 })
  terrain(k, { x0: -130, x1: 130, z0: 15.8, z1: 34, step: 2, tile: 6, h: (x, z) => RIVER_Y + (z - 15.8) * 0.35 + (fbm(x / 6, z / 6, 2) - 0.5) * 1.6, mat: dark })
  // ущелье вверх по Тереку замыкает массив — «Долина Терека замкнулась тут узкими теснинами»
  terrain(k, { x0: 112, x1: 270, z0: -70, z1: 70, step: 4, tile: 9, h: (x, z) => RIVER_Y + Math.min(78, Math.pow(Math.max(0, x - 112), 1.12) * 0.9) * (0.75 + 0.25 * Math.cos(z / 30)) + (fbm(x / 14, z / 14, 66) - 0.5) * 8, mat: dark, cast: false })
  const rock = k.mat('#5a564e', { rough: 0.95 })
  for (const [x, z, r] of [[-30, 8, 1.4], [-12, 12, 1.1], [6, 6.5, 1.6], [22, 11, 1.2], [48, 7, 1.5], [70, 12, 1.3], [-60, 11, 1.6]] as const) {
    const b = k.ball(r, rock, x, RIVER_Y + r * 0.25, z, { scale: [1.4, 0.65, 1], seg: 10 })
    b.castShadow = false
  }
  // ущелье вверх и вниз по Тереку замыкают стены: на дальнем берегу — по краям
  rockMass(k, dark, [[60, RIVER_Y, 20], [80, RIVER_Y, 18], [100, RIVER_Y, 14], [120, RIVER_Y, 9], [140, RIVER_Y, 4]], (t) => 50 + t * 20, { seed: 64, amp: 2.5 })
  rockMass(k, dark, [[-150, RIVER_Y, 6], [-125, RIVER_Y, 12], [-100, RIVER_Y, 18], [-78, RIVER_Y, 22]], (t) => 60 - t * 15, { seed: 65, amp: 2.5 })
  // «грандиозная стена Бокового хребта» — впереди, вверх по Тереку
  const wallR = ridge(k, { x: 330, z: 0, w: 420, d: 160, h: 130, peaks: 5, seed: 67, tile: 80, tex: ridgeTex('dar-bok', { rock: '#45434a', snow: 0.62 }) })
  wallR.mesh.rotation.y = Math.PI / 2
  // «острый выступ» — гранитный клин у шоссе
  boulder(k, granite, SPUR_X, 2.6, CLIFF_Z + 0.9, 1.0, { seed: 7, scale: [1.5, 5.2, 2.2] })
  boulder(k, granite, SPUR_X - 0.4, 0.3, CLIFF_Z + 1.4, 1.0, { seed: 9, scale: [1.8, 1.2, 1.9] })
  // уступы, по которым Остап лезет на скалу
  for (const [x, y, z, sx, sy, sz, sd] of [[BUTT_X - 0.6, 0.45, -2.6, 1.4, 0.8, 1.2, 11], [BUTT_X + 0.2, 1.7, -3.0, 1.1, 0.7, 0.9, 12], [BUTT_X + 0.9, 2.9, -3.3, 0.95, 0.65, 0.7, 13]] as const)
    boulder(k, granite, x, y, z, 1.0, { seed: sd, scale: [sx, sy, sz] })
  // площадка отца Федора: ровная плита, выступающая из отвеса
  const plate = k.tex(rockTex('dar-ledge', '#6a665e'), [1.6, 1.6], { rough: 0.95 })
  k.box(3.0, 0.5, 2.2, plate, LEDGE[0], LEDGE[1] - 0.5, CLIFF_Z + 0.55)
  boulder(k, granite, LEDGE[0] + 0.1, LEDGE[1] - 1.0, CLIFF_Z + 0.5, 1.0, { seed: 21, scale: [1.6, 0.9, 1.2] })
  boulder(k, granite, LEDGE[0] - 0.9, LEDGE[1] - 0.25, CLIFF_Z + 0.2, 1.0, { seed: 22, scale: [0.5, 0.4, 0.5] })
  // надписи
  for (const m of marks) {
    const mat = new THREE.MeshStandardMaterial({ map: m.tex, transparent: false, alphaTest: 0.5, roughness: 0.8 })
    k.plane(m.w, m.hh, mat, m.gr.x, m.gr.y, CLIFF_Z + 0.035, { rz: m.gr.rot ?? 0 }).receiveShadow = true
  }
  // «Коля и Мика, июль 1914 г.» — «каждая буква величиною в метр»
  k.plane(kW, kH, new THREE.MeshStandardMaterial({ map: kolya.tex, alphaTest: 0.5, roughness: 0.7 }), KOLYA[0], KOLYA[1], CLIFF_Z + 0.04).receiveShadow = true
  // мелом Остапа — «Киса и Ося здесь были» (так и не дописано)
  const chalk = k.plane(0.55 * ch.aspect, 0.55, new THREE.MeshStandardMaterial({ map: ch.tex, alphaTest: 0.45, roughness: 0.9 }), CHALK[0], CHALK[1], CLIFF_Z + 0.04)
  chalk.visible = false
  // мост в десять сажен
  const br = k.group(BRIDGE_X, 0, 0)
  const arch: [number, number][] = [[0, RIVER_Y - 0.5], [16, RIVER_Y - 0.5], [16, 0.6], [0, 0.6]]
  const hole: [number, number][] = []
  for (let i = 0; i <= 16; i++) {
    const a = Math.PI * (1 - i / 16)
    hole.push([8 + Math.cos(a) * 6, RIVER_Y + 1.5 + Math.sin(a) * 7.4])
  }
  hole.push([14, RIVER_Y - 0.6], [2, RIVER_Y - 0.6])
  const bm = k.extrude(arch, 5, stone, 0, 0, 0, { parent: br, ry: -90, holes: [hole.map(([x, y]) => [x, Math.max(y, RIVER_Y - 0.4)] as [number, number])] })
  bm.position.set(-2.5, 0, PARA_Z - 0.2)
  for (const s of [-1, 1]) k.box(0.4, 0.8, 16, stone, s * 2.3, 0.6, PARA_Z + 7.8, { parent: br })
  // устой на том берегу и тропа от моста
  k.box(9, 11.2, 6, dark, 0, RIVER_Y - 0.6, PARA_Z + 18.6, { parent: br })
  k.bake(br)
  // скала «лошадиный зуб» и фундамент замка Тамары
  const toothProfile: [number, number][] = [[0.01, 0], [10, 0], [9.2, 6], [7.8, 14], [7.0, 22], [7.6, 26.5], [7.2, 29], [5.2, 30.6], [2.4, 31.2], [0.01, 31.3]]
  const tooth = new THREE.LatheGeometry(toothProfile.map(([r, y]) => new THREE.Vector2(r, y)), 28)
  const tp = tooth.attributes.position as THREE.BufferAttribute
  for (let i = 0; i < tp.count; i++) {
    const x = tp.getX(i)
    const y = tp.getY(i)
    const z = tp.getZ(i)
    const n = 1 + (fbm(Math.atan2(z, x) * 2.5, y / 5, 71) - 0.5) * 0.35
    tp.setXYZ(i, x * n * 0.85, y, z * n * 1.1)
  }
  tooth.computeVertexNormals()
  const toothM = new THREE.Mesh(tooth, k.tex(rockTex('dar-tooth', '#5e5a52'), [6, 6], { rough: 0.95 }))
  toothM.position.set(CASTLE.x, CASTLE.base, CASTLE.z)
  toothM.rotation.z = -0.06
  toothM.castShadow = false
  toothM.receiveShadow = true
  k.root.add(toothM)
  const ruins = k.group(CASTLE.x - 0.4, CASTLE.top - 0.6, CASTLE.z)
  const ruinM = k.tex(rockTex('dar-ruin', '#8a8274'), [1.2, 1.2], { rough: 0.9 })
  for (const [x, z, w, d, h] of [[-2.6, -1.8, 5.4, 0.7, 2.6], [2.4, 0.4, 0.7, 4.6, 1.8], [-2.8, 1.8, 3.2, 0.7, 1.2], [-4.6, 0, 0.7, 3.6, 2.0], [0.6, 2.2, 2.4, 0.6, 0.8]] as const) k.box(w, h, d, ruinM, x, 0, z, { parent: ruins })
  const tower = new THREE.CylinderGeometry(1.5, 1.7, 5.4, 12, 3, true)
  const tw = tower.attributes.position as THREE.BufferAttribute
  for (let i = 0; i < tw.count; i++) if (tw.getY(i) > 2) tw.setY(i, tw.getY(i) - Math.abs(Math.sin(i * 1.7)) * 1.6)
  tower.computeVertexNormals()
  const towerM = new THREE.Mesh(tower, k.tex(rockTex('dar-ruin', '#8a8274'), [1.2, 1.2], { rough: 0.9, side: THREE.DoubleSide }))
  towerM.position.set(-2.4, 2.7, -0.4)
  towerM.castShadow = true
  ruins.add(towerM)
  for (const [x, y] of [[-2.6, 2.2], [-1.2, 3.0]] as const) k.box(0.28, 0.6, 0.1, k.mat('#141210', { rough: 1 }), x, y, 1.12, { parent: ruins, cast: false })
  // совы в руинах: «Там жили совы» — ночью светятся глаза
  const owlEyes: THREE.Mesh[] = []
  const owlM = k.mat('#6a5e4e', { rough: 0.95 })
  for (const [x, y, z] of [[-1.4, 2.6, -1.4], [2.4, 1.8, 1.4]] as const) {
    const o = k.group(x, y, z, { parent: ruins, ry: -30 })
    k.ball(0.16, owlM, 0, 0.16, 0, { parent: o, scale: [0.9, 1.15, 0.8], seg: 10 })
    k.ball(0.12, owlM, 0, 0.38, 0.02, { parent: o, seg: 10 })
    for (const s of [-1, 1]) {
      const ear = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.09, 5), owlM)
      ear.position.set(s * 0.07, 0.5, 0.0)
      ear.rotation.z = -s * 0.3
      o.add(ear)
      owlEyes.push(k.ball(0.028, k.mat('#d8b040', { rough: 0.3 }), s * 0.045, 0.4, 0.11, { parent: o, seg: 8, cast: false }))
    }
  }
  // облака: под надписью Коли и Мики, у площадки, в верховьях ущелья, над рекой
  const clouds: Cloud[] = [
    cloud(k, KOLYA[0] - 1, 10.8, CLIFF_Z + 5, 24, 2.2, { n: 14, opacity: 0.42, seed: 1 }),
    cloud(k, -26, 31, 9, 30, 4, { n: 12, opacity: 0.32, seed: 2 }),
    cloud(k, 32, 40, 10, 34, 5, { n: 12, opacity: 0.38, seed: 3 }),
    cloud(k, -8, 50, 5, 36, 4, { n: 10, opacity: 0.32, seed: 4 }),
    cloud(k, 60, 2.5, 0, 22, 3.4, { n: 14, opacity: 0.5, seed: 5 }),
    cloud(k, 80, 4, -1, 26, 4, { n: 14, opacity: 0.45, seed: 6 }),
    cloud(k, 30, RIVER_Y + 3, 12, 28, 3, { n: 10, opacity: 0.3, seed: 7 }),
  ]
  return { terek, chalk, clouds, owlEyes }
}

// ───────────── Крестовый перевал ─────────────

function pass(k: Kit): void {
  const snow = k.texN(snowTex(), 1, 1, { rough: 0.9 })
  terrain(k, { x0: XK - 80, x1: XK + 80, z0: -140, z1: 30, step: 3, tile: 14, h: hK, mat: snow })
  // дорога через седловину
  const roadM = k.mat('#7e786c', { rough: 1 })
  terrain(k, { x0: XK - 80, x1: XK + 80, z0: -1.6, z1: 1.6, step: 1.6, tile: 4, h: (x, z) => hK(x, z) + 0.04, mat: roadM })
  // каменный крест на ступенчатом постаменте
  const cx = XK - 6
  const cz = -7
  const cy = hK(cx, cz) - 0.3
  const st = k.mat('#8a6a5a', { rough: 0.85 })
  k.box(3.0, 0.6, 3.0, st, cx, cy, cz)
  k.box(2.2, 0.6, 2.2, st, cx, cy + 0.6, cz)
  k.box(1.4, 0.7, 1.4, st, cx, cy + 1.2, cz)
  k.box(0.55, 4.6, 0.55, st, cx, cy + 1.9, cz)
  k.box(2.4, 0.5, 0.55, st, cx, cy + 4.9, cz)
  // доска у дороги
  const sign = canvasTex('dar-pass-sign', 512, 192, (ctx, w, h) => {
    ctx.fillStyle = '#efe6d0'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = '#1c1915'
    ctx.lineWidth = 6
    ctx.strokeRect(8, 8, w - 16, h - 16)
    ctx.fillStyle = '#1c1915'
    ctx.textAlign = 'center'
    ctx.font = "700 52px 'Oswald Variable', 'Oswald', sans-serif"
    ctx.fillText('КРЕСТОВЫЙ ПЕРЕВАЛ', w / 2, 82)
    ctx.font = "400 44px 'Old Standard TT', Georgia, serif"
    ctx.fillText('2345 м', w / 2, 146)
  })
  const sx = XK + 7
  const sy = hK(sx, 2.6)
  k.box(0.12, 2.2, 0.12, k.mat('#3a2e24', { rough: 0.8 }), sx, sy, 2.6)
  k.plane(1.9, 0.7, k.mat('#ffffff', { map: sign, rough: 0.6 }), sx, sy + 2.0, 2.68)
  // камни из-под снега
  const stoneM = k.mat('#4e4a44', { rough: 0.95 })
  for (const [dx, dz, r, sd] of [[-16, -10, 1.2, 1], [10, -14, 1.6, 2], [18, -4, 0.9, 3], [-24, 4, 1.1, 4], [4, -26, 1.8, 5], [-10, 8, 0.7, 6]] as const)
    boulder(k, stoneM, XK + dx, hK(XK + dx, dz) + 0.1, dz, r, { seed: sd, scale: [1.3, 0.6, 1.0] })
  // снежные вершины вокруг
  ridge(k, { x: XK, z: -250, w: 640, d: 140, h: 85, peaks: 7, seed: 83, tile: 60, tex: ridgeTex('dar-pass', { rock: '#45444a', snow: 0.42 }) })
  cloud(k, XK - 20, 12, -30, 40, 8, { n: 8, opacity: 0.6, seed: 11 })
  cloud(k, XK + 30, 18, -50, 46, 9, { n: 8, opacity: 0.55, seed: 12 })
}

// ───────────── пожарный обоз ─────────────

interface FireTeam {
  root: THREE.Group
  horses: ReturnType<typeof beast>[]
  ladderUp: THREE.Group
  ladderDown: THREE.Group
  men: Doll[]
  chief: Doll
}

function fireTeam(k: Kit): FireTeam {
  const root = k.group(-60, 0, 0.9)
  const g = k.group(0, 0, 0, { parent: root })
  const red = k.mat('#8a2c20', { rough: 0.7 })
  const wood = k.mat('#3a2a1c', { rough: 0.9 })
  const brass = k.mat('#c7a23c', { rough: 0.3, metal: 0.8 })
  // ход: дроги с бочкой и лестничная повозка
  k.box(4.6, 0.16, 1.5, red, 0, 0.95, 0, { parent: g })
  k.cyl(0.5, 0.5, 1.3, red, -1.3, 1.11, 0.65, { parent: g, rx: -90, seg: 14 })
  k.cyl(0.08, 0.08, 0.5, brass, 0.4, 1.11, 0, { parent: g, seg: 8 })
  for (const [wx, wz] of [[-1.6, 0.82], [1.6, 0.82], [-1.6, -0.82], [1.6, -0.82]]) {
    const w = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.05, 6, 20), wood)
    w.position.set(wx, 0.55, wz)
    w.castShadow = true
    g.add(w)
    for (const a of [0, 60, 120]) k.box(0.95, 0.05, 0.04, wood, wx, 0.525, wz, { parent: g, rz: a })
  }
  k.box(3.2, 0.06, 0.06, wood, 3.6, 1.05, 0.0, { parent: g })
  k.bake(g)
  const horses = [-0.42, 0.42].map((z, i) => {
    const hb = beast(k, HORSES[i], 4.4, z, { parent: root })
    hb.root.rotation.y = Math.PI
    return hb
  })
  // лестница сложенная — на повозке; раздвинутая — от повозки к площадке
  const ladder = (len: number, parent: THREE.Object3D) => {
    const l = k.group(0, 0, 0, { parent })
    const rail = k.mat('#9a7a52', { rough: 0.7 })
    for (const s of [-1, 1]) k.box(0.11, len, 0.11, rail, s * 0.3, 0, 0, { parent: l })
    for (let y = 0.3; y < len; y += 0.34) k.box(0.6, 0.05, 0.05, rail, 0, y, 0, { parent: l, cast: false })
    k.bake(l)
    return l
  }
  const ladderDown = k.group(-0.4, 1.12, -0.2, { parent: root })
  const ld = ladder(5.6, ladderDown)
  ld.rotation.z = -Math.PI / 2
  ld.position.set(2.6, 0.1, 0)
  const ladderUp = k.group(0, 0, 0)
  const top: V3 = LADDER_TOP
  const foot: V3 = LADDER_FOOT
  const len = Math.hypot(top[0] - foot[0], top[1] - foot[1], top[2] - foot[2])
  const lu = ladder(len, ladderUp)
  lu.position.set(...foot)
  lu.rotation.x = -Math.atan2(foot[2] - top[2], top[1] - foot[1])
  ladderUp.visible = false
  const men = [doll(k, FIREMAN, 0, 0, STAND), doll(k, FIREMAN, 0, 0, STAND)]
  const chief = doll(k, BRANDMEISTER, 0, 0, STAND)
  return { root, horses, ladderUp, ladderDown, men, chief }
}

// ───────────── люди ─────────────

interface Props {
  G: Gorge
  F: FireTeam
  cars: Motorcar[]
  eagles: Eagle[]
  birds: Bird[]
  sparks: THREE.Points
}

function people(k: Kit, views: Record<string, View3D>, P: Props): void {
  let clock = 0
  k.anim((t) => (clock = t))
  const at = (d: Doll, x: number, z: number, turn: number, pose: Pose, y = 0) => {
    d.place(x, z, turn).set({ ...STAND, ...pose })
    d.root.position.y = y
    d.update(clock, 0)
  }
  const ostap = doll(k, OSTAP_DUSTY, 0, 0, STAND)
  const ipp = doll(k, IPP_BEGGAR_HAT, 0, 0, STAND)
  const fy = doll(k, FYODOR_RAGGED, 0, 0, STAND)
  const tam = doll(k, TAMARA, 0, 0, STAND)
  const guides = GUIDES.map((L) => doll(k, L, 0, 0, STAND))
  const tourists = EXCURS.map((L) => doll(k, L, 0, 0, STAND))
  k.talker('ostap', ostap)
  k.talker('ipp', ipp)
  k.talker('fyodor', fy)
  k.talker('tamara', tam)
  guides.forEach((d) => k.talker('provodnik', d))
  tourists.forEach((d) => k.talker('ekskurs', d))
  const sF = FYODOR_RAGGED.h / 1.75
  const sI = IPP_BEGGAR_HAT.h / 1.75
  const sT = TAMARA.h / 1.75
  // приметы отца Федора — кисти шнурка, прорехи; пиджака и топорика в этой главе нет
  const rag = raggedFyodor(k, fy)
  rag.jacketAt('none')
  rag.axe.visible = false
  rag.axeHand.visible = false
  // «высокая клюка с загнутым концом» — в правой руке; на шоссе — брошенная
  const staffHand = inHand(k, fy, 'R', 0, -0.03, 0.03)
  crook(k, staffHand, 1.75, sF)
  const staffRoad = k.group(CHOKE[0] + 0.4, 0.04, CHOKE[1] - 1.2, { rz: 90, ry: 20 })
  crook(k, staffRoad, 1.75, sF)
  // колбаса и хлеб: на парапете, в руках, на площадке, у орла
  const food = {
    parapet: k.group(FOOD_AT[0], FOOD_AT[1], FOOD_AT[2]),
    hands: k.group(0, 0, 0, { parent: fy.torso }),
    ledge: k.group(LEDGE[0] + 0.7, LEDGE[1] + 0.02, LEDGE[2] + 0.3),
  }
  sausages(k, food.parapet, 3, 1.1)
  const loafP = k.group(0.5, 0.11, 0.05, { parent: food.parapet, ry: 20 })
  loaf(k, loafP, 1)
  food.hands.position.set(0, 0.22 * sF, 0.2 * sF)
  sausages(k, food.hands, 3, 1.0)
  loaf(k, k.group(0.05, -0.12 * sF, 0.04, { parent: food.hands, rz: 10 }), sF)
  const ledgeSaus = sausages(k, food.ledge, 1, 1.0)
  const ledgeLoaf = k.group(0.45, 0.1, -0.1, { parent: food.ledge })
  loaf(k, ledgeLoaf, 1)
  // кусок колбасы в руке (ест)
  const bite = inHand(k, fy, 'R', 0, -0.05, 0.05, [0, 0, 90])
  sausages(k, bite, 1, 0.7)
  // падающий хлеб (орёл сбросил в Терек)
  const falling = k.group(0, -100, 0)
  loaf(k, falling, 1)
  // корона царицы и сияние вокруг неё
  const crown = k.group(0, 0.17 * sT, 0, { parent: tam.head })
  {
    const gold = k.mat('#d8b040', { rough: 0.3, metal: 0.9 })
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.082 * sT, 0.078 * sT, 0.05 * sT, 18, 1, true), gold)
    crown.add(band)
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2
      const sp = new THREE.Mesh(new THREE.ConeGeometry(0.014 * sT, 0.06 * sT, 5), gold)
      sp.position.set(Math.sin(a) * 0.08 * sT, 0.05 * sT, Math.cos(a) * 0.08 * sT)
      crown.add(sp)
    }
    k.ball(0.014 * sT, k.mat(RED, { rough: 0.3 }), 0, 0.02 * sT, 0.082 * sT, { parent: crown, seg: 8, cast: false })
  }
  const aura = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDisc('#ffe4b8', 'aura'), transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }))
  aura.scale.set(3.4, 3.8, 1)
  aura.position.set(0, 0.9, -0.2)
  tam.root.add(aura)
  const tamLight = new THREE.PointLight(new THREE.Color('#ffd8a8'), 0, 9, 1.4)
  tamLight.position.set(0, 1.2, 0.4)
  tam.root.add(tamLight)
  // блик на пенсне Кисы
  const pince = glintSprite(ipp.head, 0, 0.03 * sI, 0.12 * sI, 0.5)
  // мел в руке Остапа
  const chalkHand = inHand(k, ostap, 'R', 0, -0.05, 0.04)
  k.cyl(0.008, 0.008, 0.06, k.mat('#f4f4ee', { rough: 0.9 }), 0, 0, 0.02, { parent: chalkHand, rx: 70, seg: 5, cast: false })
  // шофёры автомобилей
  const drivers = P.cars.map((c) => {
    const d = doll(k, DRIVER, 0, 0, SITP(0.98, { armL: [60, -6, 50, -20], armR: [60, 6, 50, 20] }), { parent: c.body })
    d.place(c.seats[0][0], c.seats[0][2], 90)
    return d
  })
  void drivers

  // ── состояния ──
  const cueO = new Cue()
  const cueI = new Cue()
  const cueF = new Cue()
  let oSt = '-'
  let iSt = '-'
  let fSt = '-'
  /** Подъём по скале: от y0 к y1 за dur секунд с начала t0. */
  let climbO: { t0: number; dur: number; pts: V3[] } | null = null
  let climbF: { t0: number; dur: number; y0: number; y1: number } | null = null
  let jumpO: { t0: number; dur: number; from: V3; to: V3 } | null = null
  let writing = false
  let raging = false
  let singT = 0
  let trembling = false
  let laughing = false
  let singing = false
  let preaching = false
  const toWorld = (d: Doll) => {
    if (d.root.parent !== k.root) k.root.add(d.root)
  }

  const setOstap = (s: string) => {
    if (s === oSt) return
    oSt = s
    const id = cueO.next()
    toWorld(ostap)
    climbO = null
    jumpO = null
    writing = false
    raging = false
    ostap.root.visible = s !== ''
    chalkHand.visible = s === 'climb' || s === 'write'
    switch (s) {
      case 'walk':
        at(ostap, -22, 0.2, 90, { armL: HIP, head: [-20, -10, 0] })
        void ostap.walkTo(-8, 0.4, 1.0)
        break
      case 'insc':
        // «закричал, стараясь перебороть грохот и стоны Терека»: задрав голову, рука — к надписям
        at(ostap, -6.6, 0.6, 160, { armR: UP, armL: HIP, bow: -8, head: [0, -30, 0] })
        break
      case 'parapet':
        // складывает колбасу на парапет
        at(ostap, FOOD_AT[0] - 0.2, FOOD_AT[2] - 0.75, 10, { armL: [70, 10, 30, 0], armR: [70, -10, 30, 0], bow: 18, head: [0, 20, 0] })
        break
      case 'climb':
        // лезет на уступы
        at(ostap, BUTT_X - 0.6, -1.6, 180, { armL: CLIMB_L, armR: CLIMB_R, bow: 10 })
        climbO = { t0: clock, dur: 5, pts: [[BUTT_X - 0.6, 0, -1.6], [BUTT_X - 0.6, 1.25, -2.4], [BUTT_X + 0.2, 2.4, -3.0], [BUTT_X + 0.9, 3.6, -3.25]] }
        break
      case 'write':
        // пишет мелом на скале
        at(ostap, BUTT_X + 0.9, -3.25, 180, { armR: [118, -4, 40, 0], armL: [60, 30, 40, 0], head: [0, -10, 0] }, 3.6)
        writing = true
        break
      case 'jump':
        // «прыгавшего по скале Бендера. Технический директор спускался вниз, крича во все горло»
        at(ostap, BUTT_X + 0.9, -3.25, 60, { armL: WIDE, armR: [140, -30, 30, 0], head: [0, -10, 0] }, 3.6)
        jumpO = { t0: clock, dur: 3.2, from: [BUTT_X + 0.9, 3.6, -3.25], to: [CHOKE[0] - 2.6, 0, 0.0] }
        break
      case 'greet':
        // «— А, вот это кто?! — дружелюбно закричал Остап»
        at(ostap, CHOKE[0] - 2.4, 0.1, 80, { armL: WIDE, armR: [80, -70, 10, 0], head: [0, -6, 0] })
        break
      case 'chase':
        at(ostap, CHOKE[0] - 2.2, 0.2, 90, { armR: [130, -20, 40, 0], head: [0, -10, 0] })
        void ostap.walkTo(LEDGE[0] - 2.6, -1.2, 3.6)
        break
      case 'below':
      case 'rage':
        // под скалой: задрав голову, грозит и взывает
        at(ostap, LEDGE[0] - 1.6, -1.6, 170, { armR: s === 'rage' ? UP : [150, -20, 40, 0], armL: s === 'rage' ? [150, 20, 40, 0] : HIP, bow: -14, head: [0, -38, 0] })
        raging = true
        break
      case 'swear':
        // «бегали под скалой и, судя по жестам, мерзко сквернословили»
        at(ostap, LEDGE[0] - 3, -0.8, 120, { armR: UP, head: [0, -34, 0] })
        void (async () => {
          for (let i = 0; cueO.live(id) && i < 40; i++) {
            await ostap.walkTo(LEDGE[0] - 3 + (i % 2 ? 5 : 0), -0.8 + (i % 3) * 0.6, 2.2)
            if (!cueO.live(id)) return
            await ostap.pose({ turn: 180, armR: i % 2 ? UP : WIDE, head: [0, -36, 0] }, 0.3)
          }
        })()
        break
      case 'leave':
        // «уходят в сторону Крестового перевала»
        at(ostap, LEDGE[0] + 2, 0.4, 90, { armL: HIP })
        void ostap.walkTo(LEDGE[0] + 60, 0.4, 1.0)
        break
      default:
        ostap.root.visible = false
    }
  }

  const setIpp = (s: string) => {
    if (s === iSt) return
    iSt = s
    const id = cueI.next()
    toWorld(ipp)
    ipp.root.visible = s !== ''
    pince.visible = false
    switch (s) {
      case 'walk':
        at(ipp, -24, 1.2, 90, { bow: 4, head: [-10, -6, 0] })
        void ipp.walkTo(-9.5, 1.4, 1.0)
        break
      case 'insc':
        at(ipp, -8.4, 1.6, 170, { bow: -4, armL: ARMS.back, armR: ARMS.back, head: [0, -26, 0] })
        break
      case 'watch':
        at(ipp, IPP_AT[0] - 0.8, IPP_AT[1], -120, { bow: -6, armL: ARMS.back, armR: ARMS.back, head: [0, -24, 0] })
        break
      case 'castle':
        // «обернувшись, принялся разглядывать фундамент замка Тамары»
        at(ipp, IPP_AT[0], IPP_AT[1], 62, { bow: -2, armL: ARMS.back, armR: ARMS.back, head: [0, -10, 0] })
        break
      case 'choked':
        // «схватил … за тощий кадык»: запрокинулся, руки болтаются
        at(ipp, CHOKE[0] - 0.62, CHOKE[1], 90, { bow: -18, lean: 4, armL: [40, 30, 20, 0], armR: [50, -30, 30, 0], head: [0, -26, 0] })
        break
      case 'ground':
        at(ipp, CHOKE[0] - 1.1, CHOKE[1] + 0.2, 60, SITP(0.12, { bow: 6, armL: [20, 30, 10, 0], armR: [60, -20, 40, 0], head: [0, -14, 0] }))
        break
      case 'run':
        at(ipp, CHOKE[0] - 1.1, CHOKE[1] + 0.2, 90, { bow: 10 })
        void ipp.walkTo(LEDGE[0] - 3.2, -0.4, 2.2)
        break
      case 'rage':
        at(ipp, LEDGE[0] - 3.2, -0.2, 160, { bow: -10, armR: [120, -20, 40, 0], head: [0, -34, 0] })
        pince.visible = true
        break
      case 'swear':
        at(ipp, LEDGE[0] + 1, 0.2, 200, { armR: [120, -20, 40, 0], head: [0, -34, 0] })
        pince.visible = true
        void (async () => {
          for (let i = 0; cueI.live(id) && i < 40; i++) {
            await ipp.walkTo(LEDGE[0] + 1 - (i % 2 ? 4 : 0), 0.2 + (i % 2) * 0.5, 1.4)
            if (!cueI.live(id)) return
            await ipp.pose({ turn: 180, armR: i % 2 ? [150, -10, 30, 0] : [100, -30, 40, 0], head: [0, -32, 0] }, 0.3)
          }
        })()
        break
      case 'leave':
        at(ipp, LEDGE[0], 1.0, 90, { bow: 6 })
        void ipp.walkTo(LEDGE[0] + 56, 1.0, 0.95)
        break
      default:
        ipp.root.visible = false
    }
  }

  const fyLook = (o: Pose) => ({ ...o })
  // ничком на площадке: ноги — у скалы, голова — к обрыву (+Z), лицом вниз
  const belly = k.group(LEDGE[0] + 0.1, LEDGE[1] + 0.16, CLIFF_Z + 0.05)
  belly.rotation.x = Math.PI / 2
  const setFyodor = (s: string) => {
    if (s === fSt) return
    fSt = s
    const id = cueF.next()
    toWorld(fy)
    climbF = null
    trembling = laughing = singing = preaching = false
    fy.root.visible = s !== '' && s !== 'wagon'
    staffHand.visible = s === 'enter' || s === 'pass' || s === 'cloud' || s === 'turn'
    staffRoad.visible = ['choke', 'flee', 'climb', 'high'].includes(s)
    bite.visible = s === 'eat'
    const ly = LEDGE[1]
    switch (s) {
      case 'enter':
        // «мерным солдатским шагом, глядя вперед себя твердыми алмазными глазами и опираясь на высокую клюку»
        at(fy, 96, -0.6, -90, fyLook({ armR: [40, -4, 50, -20], head: [0, -4, 0] }))
        void fy.walkTo(70, -0.6, 1.05)
        break
      case 'pass':
        // на перевале: замахнулся клюкой на орла
        at(fy, XK + 3, 0.2, -90, { armR: [160, -30, 20, 0], armL: [40, 20, 40, 0], head: [0, -26, 0] }, 0)
        void fy.walkTo(XK - 12, 0.2, 0.5)
        break
      case 'cloud':
        // «шел, запутавшись в облаках, и бормотал»
        at(fy, 72, -0.4, -90, { armR: [40, -4, 50, -20], bow: 6, head: [0, 4, 0] })
        void fy.walkTo(48, -0.4, 1.0)
        break
      case 'turn':
        at(fy, SPUR_X + 4.4, -0.4, -90, { armR: [40, -4, 50, -20], head: [0, 2, 0] })
        void (async () => {
          await fy.walkTo(CHOKE[0] + 0.9, CHOKE[1] - 0.4, 1.1)
          if (cueF.live(id)) await fy.pose({ turn: -100, armR: [20, -4, 30, 0], bow: -6, head: [0, -4, 0] }, 0.4)
        })()
        break
      case 'choke':
        at(fy, CHOKE[0] + 0.1, CHOKE[1], -90, { armL: THROTTLE, armR: [86, 14, 30, 0], bow: 14, head: [0, 8, 0] })
        break
      case 'flee':
        // схватил колбасу и хлеб — и прочь, к отвесной скале
        at(fy, CHOKE[0] + 0.1, CHOKE[1], -90, { armL: [60, 10, 70, -30], armR: [60, -10, 70, -30], bow: 16 })
        void (async () => {
          await fy.walkTo(FOOD_AT[0] + 0.6, 1.7, 3.2)
          if (!cueF.live(id)) return
          await fy.walkTo(LEDGE[0] - 0.2, -2.6, 3.6)
          if (cueF.live(id)) await fy.pose({ turn: 180 }, 0.3)
        })()
        break
      case 'climb':
        at(fy, LEDGE[0] - 0.2, CLIFF_Z + 0.75, 180, { armL: CLIMB_L, armR: CLIMB_R, bow: 4 })
        climbF = { t0: clock, dur: 7, y0: 0, y1: 17 }
        break
      case 'high':
        at(fy, LEDGE[0] - 0.2, CLIFF_Z + 0.75, 180, { armL: CLIMB_L, armR: CLIMB_R, bow: 4 }, 17)
        climbF = { t0: clock, dur: 3.2, y0: 17, y1: ly }
        break
      case 'ledge':
        // «Отцом Федором овладел тоскливый ужас»: прижался к скале
        at(fy, LEDGE[0], LEDGE[2], 10, { armL: [10, 40, 10, 0], armR: [10, -40, 10, 0], bow: -6, head: [0, 16, 0] }, ly)
        trembling = true
        break
      case 'lie':
        // «легший на живот и спустивший голову вниз»: лежит ничком, голова — за краем площадки
        belly.add(fy.root)
        at(fy, 0, 0, 0, { armL: [160, 26, 20, 0], armR: [160, -26, 20, 0], head: [0, 46, 0] })
        break
      case 'cry':
        // ночью: сидит, обхватив колени, дрожит и плачет
        at(fy, LEDGE[0] - 0.3, LEDGE[2] - 0.2, 20, SITP(0.08, { bow: 26, armL: [60, -30, 120, -60], armR: [60, 30, 120, -60], head: [0, 30, 0] }), ly)
        trembling = true
        break
      case 'eat':
        at(fy, LEDGE[0] - 0.2, LEDGE[2] - 0.1, 30, SITP(0.08, { armR: [110, -10, 110, -40], armL: ARMS.lap, head: [0, 10, 0] }), ly)
        laughing = true
        break
      case 'sun':
        // «в созерцании гор и небесного светила — солнца»
        at(fy, LEDGE[0], LEDGE[2], -20, { armL: [120, 40, 10, 0], armR: [120, -40, 10, 0], bow: -12, head: [0, -36, 0] }, ly)
        break
      case 'tamara':
        at(fy, LEDGE[0] - 0.2, LEDGE[2] - 0.1, 70, SITP(0.08, { armL: [60, 20, 40, 0], armR: [80, -20, 40, 0], head: [0, -10, 0] }), ly)
        break
      case 'preach':
        // «Птицы, — говорил он им звучным голосом»
        at(fy, LEDGE[0] + 0.2, LEDGE[2] + 0.2, 0, { armL: [100, 60, 10, 0], armR: [100, -60, 10, 0], head: [0, 10, 0] }, ly)
        preaching = true
        break
      case 'stand':
        at(fy, LEDGE[0], LEDGE[2] + 0.1, 0, { armL: [20, 20, 20, 0], armR: [30, -10, 30, 0], head: [0, 20, 0] }, ly)
        break
      case 'finger':
        // «погрозил орлу пальцем и, лучезарно улыбаясь, прошептал»
        at(fy, LEDGE[0] + 0.2, LEDGE[2] + 0.1, 40, { armR: [150, -10, 50, 0], armL: HIP, head: [0, -30, 0] }, ly)
        break
      case 'sing':
        // на пожарной лестнице: хлопает руками и поёт
        at(fy, LADDER_FOOT[0], LADDER_FOOT[2], 0, { armL: [70, -10, 80, -30], armR: [70, 10, 80, 30], head: [0, -20, 0] }, ly - 4)
        singT = 0
        singing = true
        break
      case 'down':
        at(fy, LEDGE[0] - 1.6, 1.2, 60, { armL: [60, 20, 40, 0], armR: [80, -20, 30, 0], head: [0, -6, 0] })
        laughing = true
        break
      default:
        fy.root.visible = false
    }
  }

  // царица Тамара
  let tamSt = '-'
  let tamT = 0
  const TAM_NEAR: V3 = [LEDGE[0] + 2.4, LEDGE[1] + 0.6, LEDGE[2] + 1.2]
  const TAM_HOME: V3 = [CASTLE.x - 1, CASTLE.top + 2.5, CASTLE.z - 1]
  const setTamara = (s: string) => {
    if (s === tamSt) return
    tamSt = s
    tamT = 0
    tam.root.visible = s !== ''
    tamLight.intensity = s ? 4 : 0
    tam.set({ ...STAND, turn: -70, lean: 0, armL: [40, 50, 20, 0], armR: [60, -30, 40, 0], head: [0, 6, 0] })
  }

  // проводники и экскурсанты
  let tourOn: boolean | null = null
  const setTour = (on: boolean) => {
    if (on === tourOn) return
    tourOn = on
    guides.forEach((d) => (d.root.visible = on))
    tourists.forEach((d) => (d.root.visible = on))
    if (!on) return
    // «Направо — замок Тамары, — говорили опытные проводники, — а налево живой человек стоит»
    at(guides[0], LEDGE[0] + 1.2, 0.8, -30, { armR: POINTR, armL: [150, 20, 20, 0], head: [0, -20, 0] })
    at(guides[1], LEDGE[0] + 3.6, 1.4, -60, { armL: HIP, armR: [40, -10, 40, 0], head: [0, -26, 0] })
    tourists.forEach((d, i) => at(d, LEDGE[0] - 2.4 + i * 1.1, 1.0 + (i % 2) * 0.8, 170 + i * 8, { bow: -10, head: [i % 2 ? 10 : -10, -34, 0], armL: i === 2 ? [110, 20, 60, 0] : ARMS.down }))
  }

  // на сложенной лестнице повозки: навзничь, головой назад
  const wagonBed = lieGroup(k, 1.4, 1.42, -0.2, -90, P.F.root)
  // пожарные
  let fireSt = '-'
  let fireT = 0
  const setFire = (s: string) => {
    if (s === fireSt) return
    fireSt = s
    fireT = 0
    P.F.root.visible = s !== ''
    P.F.ladderUp.visible = s === 'ladder'
    P.F.ladderDown.visible = s !== 'ladder'
    const [m1, m2] = P.F.men
    for (const d of [m1, m2, P.F.chief]) d.root.visible = s !== ''
    if (!s) return
    const fx = LEDGE[0] - 3
    P.F.root.position.x = s === 'arrive' ? -60 : fx
    if (s === 'arrive' || s === 'away') {
      for (const [i, d] of [m1, m2, P.F.chief].entries()) {
        P.F.root.add(d.root)
        at(d, -1.4 + i * 1.3, 0.2 * (i % 2), 90, SITP(1.12, { head: [0, -4, 0] }))
      }
      if (s === 'away') {
        // «Хохочущего священника на пожарной лестнице увезли» — он лежит навзничь на сложенной лестнице
        wagonBed.add(fy.root)
        fy.root.visible = true
        at(fy, 0, 0, 0, { armL: [140, 30, 20, 0], armR: [140, -30, 20, 0], head: [0, -20, 0] })
        laughing = true
      }
    } else {
      for (const d of [m1, m2, P.F.chief]) toWorld(d)
      at(m1, LEDGE[0] - 0.4, 1.0, 180, { armL: [130, 20, 30, 0], armR: [130, -20, 30, 0], head: [0, -30, 0] })
      at(m2, LEDGE[0] + 0.9, 1.3, 200, { armL: [90, 20, 30, 0], armR: HIP, head: [0, -30, 0] })
      at(P.F.chief, LEDGE[0] - 2.4, 1.6, 120, { armL: HIP, armR: [90, -30, 30, 0], head: [0, -24, 0] })
      if (s === 'down') at(P.F.chief, LEDGE[0] - 0.6, 1.4, -110, { armL: HIP, armR: [40, -10, 40, 0], head: [0, -4, 0] })
    }
  }

  // еда
  const setFood = (s: string) => {
    food.parapet.visible = s === 'parapet'
    food.hands.visible = s === 'hands'
    food.ledge.visible = s === 'ledge' || s === 'claws'
    ledgeSaus.visible = s === 'ledge'
    ledgeLoaf.visible = s === 'ledge'
    P.eagles[1].claws.visible = s === 'claws'
  }

  let stealT = -1
  let awayT = -1
  const awayFrom = new THREE.Vector3()
  let carsOn = false
  let birdsOn = false
  k.flagHooks.push((f: Flags) => {
    setOstap(f.ostap ?? '')
    setIpp(f.ipp ?? '')
    setFyodor(f.fyodor ?? '')
    setTamara(f.tamara ?? '')
    setTour(f.tour === '1')
    setFire(f.fire ?? '')
    setFood(f.food ?? '')
    P.G.chalk.visible = f.chalk === 'half'
    if (f.pince === '1') pince.visible = true
    carsOn = f.cars === '1'
    P.cars.forEach((c) => (c.root.visible = carsOn))
    birdsOn = f.birds === '1'
    P.birds.forEach((b) => (b.root.visible = birdsOn))
    if ((f.eagles === 'steal' || f.eagles === 'away') && stealT < 0) stealT = f.eagles === 'away' ? 99 : 0
    if (f.eagles === 'away' && awayT < 0) {
      awayT = 0
      awayFrom.copy(P.eagles[1].root.position)
    }
    if (!f.eagles) stealT = awayT = -1
    falling.visible = f.eagles === 'steal'
  })

  // ── покадрово ──
  const hp = new THREE.Vector3()
  const follow = (view: View3D, d: Doll, w = 1.5, h = 1.15, pitch = 6) => {
    d.head.getWorldPosition(hp)
    view.at = [hp.x, hp.y - 0.12, hp.z]
    view.w = w
    view.h = h
    let a = d.v.turn ?? 0
    while (a > 180) a -= 360
    while (a < -180) a += 360
    view.yaw = Math.max(-45, Math.min(45, a * 0.6))
    view.pitch = pitch
  }
  const lerp3 = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]
  k.anim((t, dt) => {
    // Остап лезет по уступам
    if (climbO) {
      const p = Math.min(1, (t - climbO.t0) / climbO.dur)
      const seg = p * (climbO.pts.length - 1)
      const i = Math.min(climbO.pts.length - 2, Math.floor(seg))
      const q = lerp3(climbO.pts[i], climbO.pts[i + 1], seg - i)
      ostap.root.position.set(q[0], q[1], q[2])
      ostap.v.armL0 = 150 + Math.sin(t * 6) * 18
      ostap.v.armR0 = 140 - Math.sin(t * 6) * 18
      ostap.v.legL0 = 20 + Math.sin(t * 6) * 20
      ostap.v.legR0 = 20 - Math.sin(t * 6) * 20
      if (p >= 1) climbO = null
    }
    if (writing) {
      ostap.v.armR2 = 40 + Math.sin(t * 7) * 14
      ostap.v.armR1 = -4 + Math.sin(t * 3.5) * 10
    }
    if (jumpO) {
      const p = Math.min(1, (t - jumpO.t0) / jumpO.dur)
      const q = lerp3(jumpO.from, jumpO.to, p)
      // прыжки с уступа на уступ
      q[1] = Math.max(0, jumpO.from[1] * (1 - p)) + Math.abs(Math.sin(p * Math.PI * 3)) * 0.45 * (1 - p)
      ostap.root.position.set(q[0], q[1], q[2])
      ostap.v.turn = 60 + p * 30
      if (p >= 1) jumpO = null
    }
    if (raging) {
      ostap.v.armR0 = 150 + Math.sin(t * 5) * 20
      ostap.v.armL0 = oSt === 'rage' ? 150 + Math.cos(t * 5) * 20 : ostap.v.armL0
    }
    // отец Федор лезет на скалу
    if (climbF) {
      const p = Math.min(1, (t - climbF.t0) / climbF.dur)
      fy.root.position.y = climbF.y0 + (climbF.y1 - climbF.y0) * (1 - Math.pow(1 - p, 1.4))
      fy.v.armL0 = 150 + Math.sin(t * 8) * 20
      fy.v.armR0 = 150 - Math.sin(t * 8) * 20
      fy.v.legL0 = 30 + Math.sin(t * 8) * 26
      fy.v.legR0 = 30 - Math.sin(t * 8) * 26
      if (p >= 1) climbF = null
    }
    if (trembling) {
      fy.root.rotation.z = Math.sin(t * 31) * 0.012
      fy.v.headX += Math.sin(t * 27) * 0.8
    } else if (fy.root.parent === k.root) fy.root.rotation.z = 0
    if (laughing) fy.v.headX = -14 + Math.sin(t * 9) * 8
    // на перевале — по снежной седловине
    if (fSt === 'pass') fy.root.position.y = hK(fy.root.position.x, fy.root.position.z) + 0.04
    if (singing) {
      // «хлопал руками и пел»: его спускают по лестнице
      fy.v.armL1 = -10 + Math.sin(t * 6) * 22
      fy.v.armR1 = 10 - Math.sin(t * 6) * 22
      singT += dt
      const y = Math.max(1.4, LEDGE[1] - 4 - singT * 0.6)
      fy.root.position.set(LADDER_FOOT[0] + 0.1, y, LADDER_FOOT[2] - (y - LADDER_FOOT[1]) * LADDER_DZ + 0.35)
      fy.head.getWorldPosition(hp)
      views.ladder.at = [hp.x, hp.y - 0.9, hp.z]
    }
    if (preaching) {
      fy.v.armL0 = 100 + Math.sin(t * 1.6) * 20
      fy.v.armR0 = 100 + Math.cos(t * 1.6) * 20
    }
    // царица
    if (tamSt) {
      tamT += dt
      const bob = Math.sin(t * 1.4) * 0.12
      if (tamSt === 'fly' || tamSt === 'away') {
        const p = Math.min(1, tamT / 4.5)
        const e = p * p * (3 - 2 * p)
        const [a, b] = tamSt === 'fly' ? [TAM_HOME, TAM_NEAR] : [TAM_NEAR, TAM_HOME]
        const q = lerp3(a, b, e)
        q[1] += Math.sin(e * Math.PI) * 6 + bob
        tam.root.position.set(q[0], q[1], q[2])
        tam.v.turn = tamSt === 'fly' ? -60 : 120
        tam.v.lean = Math.sin(t * 2) * 6
        if (tamSt === 'away' && p >= 1) tam.root.visible = false
      } else {
        tam.root.position.set(TAM_NEAR[0], TAM_NEAR[1] + bob, TAM_NEAR[2])
        tam.v.turn = -100
        tam.v.lean = Math.sin(t * 1.2) * 4
      }
      aura.material.opacity = 0.45 + Math.sin(t * 3) * 0.1
    }
    // пожарный обоз подъезжает или увозит
    if (fireSt === 'arrive' || fireSt === 'away') {
      fireT += dt
      const fx = LEDGE[0] - 3
      if (fireSt === 'arrive') P.F.root.position.x = Math.min(fx, -60 + fireT * 7)
      else P.F.root.position.x = fx + fireT * 4.5
      const moving = fireSt === 'away' || P.F.root.position.x < fx
      for (const h of P.F.horses) h.walk = moving ? 1 : 0
    }
    // орлы: кружат; один крадёт колбасу
    P.eagles.forEach((e, i) => {
      const r = [6, 7, 10, 6][i]
      const c: V3 = i === 0 ? [KOLYA[0], 21.5, 0.5] : i === 3 ? [XK, 9, -2] : [LEDGE[0] + (i === 2 ? 2 : -1), LEDGE[1] + 6 + i * 2, 1.5]
      const a = t * (0.35 + i * 0.07) + i * 2
      if (i === 1 && awayT >= 0) {
        // «Орел покосился на отца Федора, закричал «ку-ку-ре-ку» и улетел»
        awayT += dt
        const p = Math.min(1, awayT / 5)
        const far: V3 = [LEDGE[0] + 46, LEDGE[1] + 18, 22]
        const q = lerp3([awayFrom.x, awayFrom.y, awayFrom.z], far, p * p)
        e.root.position.set(q[0], q[1], q[2])
        e.root.rotation.y = Math.atan2(far[0] - awayFrom.x, far[2] - awayFrom.z)
        e.root.rotation.z = 0
        eagleFlap(e, t, 1, i)
        P.eagles[1].claws.visible = true
        return
      }
      if (i === 1 && stealT >= 0) {
        stealT += dt
        const p = stealT
        const start: V3 = [c[0] + Math.cos(a) * r, c[1], c[2] + Math.sin(a) * r]
        const grab: V3 = [LEDGE[0] + 0.7, LEDGE[1] + 0.5, LEDGE[2] + 0.4]
        // ухватив колбасу, кружит рядом, косится на отца Федора
        const hc: V3 = [LEDGE[0] + 3.6, LEDGE[1] + 2.6, LEDGE[2] + 3.2]
        const ha = t * 0.9
        const hover: V3 = [hc[0] + Math.cos(ha) * 2.4, hc[1] + Math.sin(t * 1.3) * 0.4, hc[2] + Math.sin(ha) * 1.6]
        const q = p < 1.6 ? lerp3(start, grab, p / 1.6) : lerp3(grab, hover, Math.min(1, (p - 1.6) / 1.4))
        e.root.position.set(q[0], q[1], q[2])
        e.root.rotation.y = p < 1.6 ? Math.atan2(grab[0] - start[0], grab[2] - start[2]) : -ha - Math.PI / 2
        eagleFlap(e, t, p > 1.2 && p < 3.2 ? 1 : 0.3, i)
        // колбаса — в когтях, хлеб падает в Терек
        P.eagles[1].claws.visible = p >= 1.6
        food.ledge.visible = p < 1.6
        const fp = Math.max(0, Math.min(1, (p - 1.6) / 2.4))
        falling.position.set(LEDGE[0] + 0.9 + fp * 3, LEDGE[1] + 0.1 - fp * fp * (LEDGE[1] - RIVER_Y), LEDGE[2] + 0.4 + fp * 10)
        falling.rotation.set(fp * 8, fp * 5, 0)
        falling.visible = fp < 1 && p >= 1.6
        return
      }
      e.root.position.set(c[0] + Math.cos(a) * r, c[1] + Math.sin(t * 0.6 + i) * 1.2, c[2] + Math.sin(a) * r)
      e.root.rotation.y = -a
      e.root.rotation.z = 0.25
      if (i === 3) {
        // на перевале: орёл бьёт отца Федора
        const fx = fy.root.position.x
        e.root.position.set(fx + Math.cos(t * 2.4) * 1.6, 2.6 + Math.abs(Math.sin(t * 2.4)) * 1.4, Math.sin(t * 2.4) * 1.2)
        e.root.rotation.y = t * 2.4
        eagleFlap(e, t, 1, i)
        return
      }
      eagleFlap(e, t, Math.sin(t * 0.3 + i) > 0.6 ? 0.8 : 0, i)
    })
    // птицы на площадке слушают проповедь
    if (birdsOn) P.birds.forEach((b, i) => birdIdle(b, t, i * 1.7, preaching && i % 2 === 0))
    // автомобили внизу
    if (carsOn)
      P.cars.forEach((c, i) => {
        const x = ((t * (9 + i * 2) + i * 90) % 240) - 120
        c.root.position.x = x
        rollMotorcar(c, x)
      })
    // пенсне поблёскивает
    if (pince.visible) pince.material.opacity = 0.35 + Math.abs(Math.sin(t * 2.2)) * 0.65
    // облака: верхние плывут по ущелью, облако под надписью Коли и Мики покачивается на месте,
    // нижние («запутавшись в облаках») держатся в верховьях — к площадке и шоссе под ней не подходят
    P.G.clouds.forEach((cl, i) => {
      if (i === 0) cl.g.position.x = KOLYA[0] - 1 + Math.sin(t * 0.07) * 2
      else if (i === 4 || i === 5) cl.g.position.x = (i === 4 ? 62 : 82) + Math.sin(t * 0.05 + i) * 10
      else {
        cl.g.position.x += dt * (0.35 + (i % 3) * 0.15) * (i % 2 ? 1 : -1)
        if (cl.g.position.x > 120) cl.g.position.x = -120
        if (cl.g.position.x < -120) cl.g.position.x = 120
      }
    })
    // совы: глаза горят ночью
    // виды за куклами
    if (ostap.root.visible) follow(views.ostap, ostap)
    if (ipp.root.visible) follow(views.ipp, ipp)
    if (fy.root.visible) {
      follow(views.fyodor, fy, 1.6, 1.25, fy.root.position.y > 20 ? 10 : 6)
      fy.head.getWorldPosition(hp)
      views.flee.at = [hp.x, 1.4, 0]
      views.cliff.at = [LEDGE[0], Math.max(4, hp.y - 1), CLIFF_Z]
      views.staff.at = [hp.x + 0.1, hp.y - 0.6, hp.z + 0.2]
      views.cloud.at = [hp.x - 0.5, 1.9, hp.z]
      if (fSt === 'pass') views.pass.at = [hp.x - 1.5, 3.0, -3.5]
      views.lie.at = [hp.x, hp.y - 0.1, hp.z + 0.3]
      // метка клюки — на самой клюке
      const hs = darial3d.hotspots.staff
      hs[0] = hp.x + 0.3
      hs[1] = hp.y - 0.3
      hs[2] = hp.z + 0.25
    }
    if (ostap.root.visible) {
      ostap.head.getWorldPosition(hp)
      views.chase.at = [hp.x + 1.5, 1.6, 0]
      views.climb.at = [BUTT_X, Math.max(2.2, hp.y - 0.6), -2.6]
    }
    if (tam.root.visible) follow(views.tamara, tam, 2.4, 1.8, -4)
    if (guides[0].root.visible) follow(views.provodnik, guides[0], 2.2, 1.7, -2)
    if (tourists[0].root.visible) {
      tourists[1].head.getWorldPosition(hp)
      views.ekskurs.at = [hp.x, hp.y - 0.2, hp.z]
    }
    if (fireSt === 'arrive' || fireSt === 'away') views.away.at = [P.F.root.position.x + 1, 2.2, 0.9]
  })
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  // «Утро было так прелестно»
  morning: {
    sky: ['#7a98b8', '#ccd2cc', '#ece0c4'],
    sun: { dir: [0.55, 0.6, 0.6], color: '#fff0d6', power: 2.8 },
    hemi: { sky: '#d2d8da', ground: '#4e4840', power: 1.25 },
    fog: { color: '#d0d0c6', density: 0.0024 },
    exposure: 1.24,
    sat: 0.46,
    vignette: 0.42,
  },
  day: {
    sky: ['#6e8eb2', '#c2cacc', '#e4e0cc'],
    sun: { dir: [0.3, 0.8, 0.55], color: '#fff6e4', power: 3.1 },
    hemi: { sky: '#d6dada', ground: '#4e483e', power: 1.25 },
    fog: { color: '#d2d2c6', density: 0.0022 },
    exposure: 1.2,
    sat: 0.45,
    // «небесное светило — солнце»: над стеной Бокового хребта, вверх по Тереку
    disc: { pos: [420, 190, -120], r: 11, color: '#fff2d8', glow: 0.7 },
    vignette: 0.4,
  },
  evening: {
    sky: ['#46587a', '#ae9e90', '#e2b48a'],
    sun: { dir: [-0.55, 0.34, 0.7], color: '#ffc896', power: 2.2 },
    hemi: { sky: '#a2a6b0', ground: '#3a3430', power: 1.2 },
    fog: { color: '#a89e94', density: 0.0026 },
    exposure: 1.34,
    sat: 0.5,
    vignette: 0.5,
  },
  // «В кромешной тьме и в адском гуле под самым облаком»
  night: {
    sky: ['#02040a', '#070c16', '#111a26'],
    sun: { dir: [-0.3, 0.7, 0.65], color: '#9cb2d4', power: 1.0 },
    hemi: { sky: '#34445e', ground: '#101214', power: 1.1 },
    fog: { color: '#0a0e16', density: 0.0045 },
    exposure: 2.1,
    sat: 0.4,
    disc: { pos: [-140, 160, -220], r: 6, color: '#e6eef4', glow: 0.4 },
    stars: 1,
    lit: true,
    ink: '#04060a',
    paper: '#d6dce2',
    vignette: 0.64,
  },
  dawn: {
    sky: ['#3a4a6a', '#a090a4', '#f0bca6'],
    sun: { dir: [0.8, 0.22, 0.4], color: '#ffc0a8', power: 1.8 },
    hemi: { sky: '#8a8aa2', ground: '#2e2a2a', power: 1.05 },
    fog: { color: '#a8a0aa', density: 0.0028 },
    exposure: 1.4,
    sat: 0.55,
    vignette: 0.5,
  },
}

const views: Record<string, View3D> = {
  wide: { at: [0, 7, -2], w: 30, h: 24, pitch: 2 },
  // «грандиозная стена Бокового хребта» — вверх по Тереку; «узкие теснины»
  wall: { at: [140, 40, 4], w: 120, h: 80, yaw: -78, pitch: 2 },
  narrows: { at: [70, 12, 8], w: 50, h: 34, yaw: -62, pitch: 3 },
  bridge: { at: [BRIDGE_X, -2, 9], w: 30, h: 20, yaw: 26, pitch: 6 },
  insc: { at: [0, 8.5, CLIFF_Z], w: 26, h: 22, pitch: -6 },
  kolya: { at: [KOLYA[0], KOLYA[1] - 0.4, CLIFF_Z], w: 15, h: 9, pitch: -12 },
  parapet: { at: [FOOD_AT[0] + 0.2, 1.0, FOOD_AT[2]], w: 2.6, h: 1.9, yaw: 14, pitch: 24 },
  climb: { at: [BUTT_X, 2.6, -2.6], w: 7, h: 6, yaw: 8, pitch: 4 },
  castle: { at: [CASTLE.x - 1, CASTLE.top - 2, CASTLE.z], w: 22, h: 16, yaw: -38, pitch: 2 },
  owls: { at: [CASTLE.x - 0.6, CASTLE.top + 1.6, CASTLE.z], w: 7, h: 5, yaw: -30, pitch: 6 },
  staff: { at: [80, 1.2, -0.4], w: 1.6, h: 1.6, yaw: -40, pitch: 6 },
  pass: { at: [XK - 1, 3.0, -4], w: 15, h: 10, yaw: 6, pitch: 1 },
  cloud: { at: [60, 1.9, 0], w: 7, h: 4.6, yaw: -20, pitch: 4 },
  spur: { at: [SPUR_X - 1.4, 1.8, 0], w: 9, h: 6, yaw: -14, pitch: 6 },
  choke: { at: [CHOKE[0] - 0.3, 1.5, CHOKE[1]], w: 3.4, h: 2.6, yaw: 6, pitch: 5 },
  jump: { at: [BUTT_X + 1.6, 2.4, -1.4], w: 11, h: 7, yaw: 6, pitch: 5 },
  flee: { at: [0, 1.4, 0], w: 12, h: 7, pitch: 5 },
  chase: { at: [0, 1.6, 0], w: 12, h: 7, pitch: 5 },
  cliff: { at: [LEDGE[0], 8, CLIFF_Z], w: 12, h: 16, pitch: -4 },
  high: { at: [3, 21, CLIFF_Z], w: 30, h: 46, pitch: -4 },
  ledge: { at: [LEDGE[0] + 0.4, LEDGE[1] + 0.9, LEDGE[2] + 0.4], w: 5, h: 4.2, yaw: 12, pitch: 4 },
  drop: { at: [LEDGE[0], LEDGE[1] - 14, CLIFF_Z + 2], w: 16, h: 34, yaw: 18, pitch: 38 },
  down: { at: [LEDGE[0] - 2.4, 0.6, 0.3], w: 9, h: 8, yaw: 4, pitch: 70 },
  lie: { at: [LEDGE[0], LEDGE[1] + 0.3, LEDGE[2] + 0.5], w: 3.2, h: 2.6, yaw: 30, pitch: 30 },
  leave: { at: [LEDGE[0] + 14, 0.8, 0.4], w: 22, h: 16, yaw: -6, pitch: 58 },
  night: { at: [LEDGE[0], LEDGE[1] - 3, CLIFF_Z + 2], w: 20, h: 22, yaw: 8, pitch: 2 },
  eat: { at: [LEDGE[0] - 0.1, LEDGE[1] + 0.8, LEDGE[2] + 0.3], w: 3.4, h: 2.8, yaw: 16, pitch: 6 },
  cars: { at: [LEDGE[0], 0.8, 0.6], w: 20, h: 14, yaw: -6, pitch: 62 },
  sun: { at: [LEDGE[0] + 3, LEDGE[1] + 3.5, LEDGE[2] + 1.4], w: 9, h: 8, yaw: -72, pitch: -13 },
  tamarafly: { at: [24, 32, 8], w: 46, h: 30, yaw: -16, pitch: 4 },
  rockets: { at: [22, 40, 8], w: 52, h: 40, yaw: -14, pitch: -2 },
  preach: { at: [LEDGE[0] + 0.3, LEDGE[1] + 0.8, LEDGE[2] + 0.5], w: 4.4, h: 3.6, yaw: 10, pitch: 8 },
  tour: { at: [LEDGE[0] + 0.6, 0.9, 1.0], w: 9, h: 8, yaw: 4, pitch: 64 },
  eagles: { at: [LEDGE[0], LEDGE[1] + 5, LEDGE[2] + 2], w: 18, h: 14, yaw: 12, pitch: -4 },
  eagle: { at: [LEDGE[0] + 6, LEDGE[1] + 4, 4], w: 16, h: 12, yaw: 6, pitch: 0 },
  fire: { at: [LEDGE[0] - 4, 2.2, 0.6], w: 18, h: 10, pitch: 5 },
  ladder: { at: [LEDGE[0], 30, CLIFF_Z + 1.4], w: 6.5, h: 6, yaw: 18, pitch: -6 },
  echo: { at: [10, 20, 6], w: 90, h: 70, yaw: -10, pitch: 3 },
  brand: { at: [LEDGE[0] - 1.1, 1.5, 1.3], w: 3.6, h: 2.6, yaw: 10, pitch: 5 },
  away: { at: [LEDGE[0], 2.2, 0.9], w: 16, h: 9, yaw: 6, pitch: 6 },
  // говорящие — за куклой
  ostap: { at: [0, 1.8, 0], w: 1.5, h: 1.15 },
  ipp: { at: [0, 1.7, 0], w: 1.5, h: 1.15 },
  fyodor: { at: [0, 1.7, 0], w: 1.6, h: 1.25 },
  tamara: { at: [LEDGE[0] + 2, LEDGE[1] + 2, LEDGE[2] + 1], w: 2.4, h: 1.8 },
  provodnik: { at: [LEDGE[0] + 1, 1.6, 0.8], w: 2.2, h: 1.7 },
  ekskurs: { at: [LEDGE[0] - 1.4, 1.5, 1.2], w: 4.2, h: 3 },
}

export const darial3d: Scene3D = {
  id: 'darial',
  title: 'Дарьяльское ущелье',
  fov: 30,
  shadow: { center: [2, 10, -1], size: 26 },
  cast: [OSTAP_DUSTY, IPP_BEGGAR_HAT, FYODOR_RAGGED, TAMARA, ...GUIDES, ...EXCURS, FIREMAN, BRANDMEISTER, DRIVER],
  beasts: HORSES,
  defaultTime: 'morning',
  times,
  liveViews: true,
  build(k) {
    const G = gorge(k)
    pass(k)
    const F = fireTeam(k)
    const cars = [motorcar(k, { x: -80, z: 0.9, color: '#2a3038' }), motorcar(k, { x: 20, z: -0.6, color: '#5a4a3a' })]
    const eagles = [0, 1, 2, 3].map(() => eagle(k, { s: 1.1 }))
    const birds = [0, 1, 2, 3, 4].map((i) => bird(k, LEDGE[0] - 0.9 + i * 0.42, LEDGE[1] + 0.02, LEDGE[2] + 0.55 + (i % 2) * 0.2, { turn: 180 + (i - 2) * 20, s: 1.6, color: i % 2 ? '#6a5a44' : '#4a4038' }))
    // шутихи: искры одной сеткой точек
    const N = 240
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(N * 3), 3))
    const col = new Float32Array(N * 3)
    for (let i = 0; i < N; i++) {
      const c = new THREE.Color(i % 3 === 0 ? '#ffd27a' : i % 3 === 1 ? '#ff4a2a' : '#fff0d0')
      col.set([c.r, c.g, c.b], i * 3)
    }
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3))
    const sparks = new THREE.Points(geo, new THREE.PointsMaterial({ size: 0.9, vertexColors: true, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, map: softDisc('#ffffff', 'spark') }))
    sparks.frustumCulled = false
    k.root.add(sparks)
    people(k, darial3d.views, { G, F, cars, eagles, birds, sparks })
    // Терек; «Терек прекратил свой тысячелетний крик» — вода на миг замирает
    let frozen = 0
    k.anim((_t, dt) => {
      if (frozen > 0) frozen -= dt
      else G.terek.run(dt)
    })
    k.fx('crack', 3.6, (p) => {
      frozen = p < 1 ? 0.2 : 0
    })
    // шутихи: ракеты взлетают с пути царицы и рассыпаются искрами
    const pos = geo.attributes.position as THREE.BufferAttribute
    const seeds = Array.from({ length: N }, (_, i) => [Math.sin(i * 12.9898) * 43758.5453 % 1, Math.sin(i * 78.233) * 12345.678 % 1, Math.sin(i * 39.425) * 9876.54 % 1])
    k.fx('rockets', 5, (p) => {
      const mat = sparks.material as THREE.PointsMaterial
      mat.opacity = p < 0.95 ? 1 : (1 - p) * 20
      for (let i = 0; i < N; i++) {
        const r = Math.floor(i / 60)
        const t0 = r * 0.18
        const q = Math.max(0, Math.min(1, (p - t0) / 0.55))
        const ox = 14 + r * 6
        const oy = 40 + r * 2
        const oz = 6 - r * 2
        if (q < 0.35) {
          // ракета летит вверх
          const u = q / 0.35
          pos.setXYZ(i, ox, oy - 8 + u * 10 + (i % 60) * 0.004, oz)
        } else {
          const u = (q - 0.35) / 0.65
          const [a, b, c] = seeds[i]
          const th = Math.abs(a) * Math.PI * 2
          const ph = Math.abs(b) * Math.PI
          const sp = 5 + Math.abs(c) * 4
          pos.setXYZ(i, ox + Math.sin(ph) * Math.cos(th) * sp * u, oy + 2 + Math.cos(ph) * sp * u - u * u * 4, oz + Math.sin(ph) * Math.sin(th) * sp * u)
        }
      }
      pos.needsUpdate = true
    })
    // ночью: глаза сов, лунный отсвет у площадки
    const moon = new THREE.PointLight(new THREE.Color('#9ab4d8'), 0, 26, 1.2)
    moon.position.set(LEDGE[0] + 4, LEDGE[1] + 6, 8)
    k.root.add(moon)
    const cloudSprites = G.clouds.flatMap((c) => c.sprites)
    const cloudBase = cloudSprites.map((sp) => sp.material.opacity)
    k.timed.push((time) => {
      const night = time === 'night'
      cloudSprites.forEach((sp, i) => {
        sp.material.color.set(night ? '#3e4a5c' : time === 'evening' ? '#f0d8c0' : time === 'dawn' ? '#f0c8c0' : '#ffffff')
        sp.material.opacity = cloudBase[i] * (night ? 0.55 : 1)
      })
      moon.intensity = night ? 9 : 0
      for (const e of G.owlEyes) e.material = night ? k.glow('#ffd860') : k.mat('#d8b040', { rough: 0.3 })
    })
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(darial3d.hotspots)) k.ball(0.1, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
  },
  views,
  hotspots: {
    kolya: [KOLYA[0] - 1.5, KOLYA[1] + 0.4, CLIFF_Z + 0.1],
    castle: [CASTLE.x - 1, CASTLE.top + 1.5, CASTLE.z],
    staff: [80, 1.2, -0.4],
    owls: [CASTLE.x - 1.8, CASTLE.top + 2.4, CASTLE.z - 1],
    ladder: [LEDGE[0] - 0.4, 12, CLIFF_Z + 1.9],
  },
}
