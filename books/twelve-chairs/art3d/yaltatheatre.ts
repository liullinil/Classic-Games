// Летний театр в Ялте — в объёме (глава XXXIX «Землетрясение»): «Женитьба» театра Колумба в жару, ложа, сцена
// и бутафорская в ночь землетрясения, переулок за служебной дверью.
// «Шла «Женитьба». Измученный жарой Степан, стоя на руках, чуть не падал. Агафья Тихоновна бежала по проволоке, держа
// взмокшими руками зонтик с надписью: «Я хочу Подколесина»»; «их стул, совместно с тремя новыми пышными полукреслами
// рококо, был на месте»; «Запрятавшись в одну из лож, друзья терпеливо выждали окончания неимоверно затянувшегося
// спектакля»; «Они пробрались за сцену и, чиркая спичками, но все же ударившись о гидравлический пресс, обследовали
// всю сцену. Великий комбинатор побежал вверх по лестнице, в бутафорскую»; «Из мглы выступили угол гамбсовского стула
// и сектор зонтика с надписью: «Хочу…»»; «стул сам собою скакнул в сторону и вдруг… провалился сквозь пол»; «Со звоном
// выскочили стекла, и зонтик… подхваченный вихрем, вылетел в окно к морю. Остап лежал на полу, легко придавленный
// фанерными щитами»; «у двери, ведущей со сцены в переулок, лежал на спине целый и невредимый гамбсовский стул»;
// «земля тошно зашаталась под ногами, с крыши театра повалилась черепица, и на том месте, которое концессионеры только
// что покинули, уже лежали останки гидравлического пресса»; «по переулку промчался пожарный обоз с факелами».
// Постановка — по гл. XXX: «свисающие с потолка фанерные прямоугольники, выкрашенные в основные цвета солнечного
// спектра»; Агафья «в трико телесного цвета и мужском котелке»; «Степан… одетый в барсову шкуру»; «Подколесин был
// наряжен в камергерский мундир»; «Кочкарев в балетных пачках и сваха в костюме вагоновожатого»; проволока «через
// весь зал»; оркестр — «на бутылках, кружках Эсмарха, саксофонах и больших полковых барабанах».
//
// Зритель смотрит из +Z в −Z. Три места вдоль X (тени — за видом):
//   H. Зал и сцена (x ≈ 0): портал с красным занавесом, сцена с «прямоугольниками спектра», проволока через зал;
//      скамьи публики, ложа слева (выше партера), оркестр у рампы. Окна по стенам — ночью за ними дождь.
//   S. Сцена и бутафорская в разрезе (x ≈ 70): внизу — закулисье: гидравлический пресс, фанерные щиты, служебная дверь
//      в переулок (в правой стене); вдоль задней стены — лестница наверх; над дверью — бутафорская: щиты, ящики,
//      стул, зонтик; в задней стене — окно к морю.
//   L. Переулок (справа от S): мокрая мостовая, стена театра со служебной дверью, черепичный свес; напротив — забор и
//      дом. По переулку проносится пожарный обоз с факелами.
//
// Время: evening (спектакль) · night (после спектакля, землетрясение).
// Флаги:
//   play  = on (спектакль идёт) | end (публика расходится);  stepan = eggs — Степан уписывает яичницу (без флага — на руках)
//   pair  = enter (входят в зал) | seat (в партере) | box (в ложе) | sneak (крадутся за сцену) | stage (на сцене, со
//           спичками; ударились о пресс) | stairs (Остап на лестнице, Киса внизу) | props (оба в бутафорской: Остап
//           зажигает спичку) | tools (Остап лезет за инструментами, Киса светит) | quake (первый удар: Киса — к стене,
//           Остап — на полу под щитами) | rise (Остап встаёт: «удирать на улицу») | door (у двери: Киса вцепился в
//           стул) | lane (выбежали на середину переулка) | slap (Остап бьёт Кису по шее) | give (Киса отдаёт стул)
//   chair = props (в бутафорской) | jump (скакнул в сторону) | fall (провалился сквозь пол) | door (лежит на спине у
//           двери) | ipp (у Кисы в руках) | ostap (у Остапа)
//   match = 1 — горит спичка;  press = fallen — останки пресса у двери;  rain = 1 — дождь;  fire = pass — пожарный обоз
//   umbrella = fly — зонтик вылетает в окно к морю
// Эффекты: quake — первый удар (всё ходит ходуном, щиты валятся); glass — стёкла вылетают; tiles — с крыши валится
//   черепица; lurch — земля тошно шатается (в переулке).
// Виды: H — wide, hall, stage, stepan, agafya, wire, umbrella, public, eggs, chairs, box, empty, rain · S — back,
//   sneak, press, stairs, props, find, window, wall, floor, hole, door, doorchair · L — lane, tiles, fire, slap, give;
//   говорящие ostap, ipp — за куклой (liveViews).
// Предметы: umbrella (зонтик «Я хочу Подколесина»), chairs (стул и три полукресла рококо), press (гидравлический пресс),
//   find (стул и сектор зонтика во мгле).
// (Разработка: ?hotdbg — красные бусины на местах меток.)

import * as THREE from 'three'
import { beast, type Beast } from '../../../src/stage3d/beast'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Arm, type Doll, type Pose } from '../../../src/stage3d/doll'
import type { Flags, Kit, V3 } from '../../../src/stage3d/kit'
import { canvasTex, planks, plaster, roofTin, signTex, softDisc, speckle, stains } from '../../../src/stage3d/textures'
import { ZVUK } from './cast/ch36'
import { AGAFYA_STAGE, BRICK_GIRLS, FEKLA, FIREMAN, IPPOLIT_WHITE, KOCHKAREV, KURORT_M, KURORT_W, NIGHT_FOLK, OSTAP_GREY, PODKOLESIN, STEPAN } from './cast/ch39'
import { CAB_HORSE, CAB_HORSE_GREY } from './parts/cab'
import { gambsChair } from './parts/gambs'
import { rod, soft, taper } from './parts/shapes'
import { Cue, clamp, cobbleTex, inHand, smooth } from './parts/town'
import { addStains } from './parts/winestains'

const INK = '#1c1915'
const PAPER = '#efe6d0'
const RED = '#c8321f'
const SPECTRUM = ['#c8321f', '#d8862a', '#e0c840', '#4e8a4a', '#5a9ab8', '#3a4a9a', '#7a4a9a']

// ───────────── места ─────────────

/** H: зал — пол y = 0, сцена — y = STAGE_Y, рампа — z = RAMP_Z; задник — z = BACK_Z. */
const XH = 0
const STAGE_Y = 1.1
const RAMP_Z = -6
const BACK_Z = -14
const HALL = { x0: XH - 9, x1: XH + 9, z0: BACK_Z, z1: 12, h: 9 }
/** Ложа — слева, выше партера. */
const BOX: V3 = [XH - 8.0, 2.4, 1.0]
/** Проволока через весь зал: от галёрки к сцене. */
const WIRE_A: V3 = [XH + 1.5, 5.6, 11]
const WIRE_B: V3 = [XH + 1.5, 4.6, RAMP_Z - 2]
/** Где стоят стулья на сцене. */
const CHAIRS_AT: [number, number] = [XH + 3.2, RAMP_Z - 3.6]
/** S: разрез — пол закулисья y = 0, бутафорская — пол на высоте LOFT_Y, над дверью (x от LOFT_X0 до S.x1). */
const XS = 70
const S = { x0: XS - 8, x1: XS + 6, z0: -6, z1: 0, h: 8.4 }
const LOFT_Y = 4.2
const LOFT_X0 = XS - 0.5
const DOOR = { x: S.x1, z: -2.6, w: 1.2, h: 2.3 }
/** Где стоял пресс; куда ляжет стул (у двери). */
const PRESS_AT: [number, number] = [XS + 2.6, -3.6]
const DOORCHAIR: [number, number] = [XS + 4.9, -1.9]
/** Стул в бутафорской. */
const LOFT_CHAIR: [number, number] = [XS + 3.4, -4.0]
const WIN = { x: XS + 3.0, y: LOFT_Y + 1.4, w: 1.6, h: 1.4 }
/** L: переулок вдоль Z справа от S; середина — LANE_X. */
const LANE_X = S.x1 + 2.3
const LANE_W = 4.0

const STAND: Pose = { legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], sit: false, lean: 0, twist: 0, bow: 0, head: [0, 0, 0], armL: ARMS.down, armR: ARMS.down }
const SITP = (seat: number, more: Pose = {}): Pose => ({ ...STAND, sit: true, seat, armL: ARMS.lap, armR: ARMS.lap, ...more })
const HIP: Arm = [-15, 45, 100, -90]
const MATCH: Arm = [70, -20, 70, -30]
const FAN: Arm = [110, -30, 120, -40]

// ───────────── фактуры ─────────────

/** Ночное море за окном бутафорской: тучи, светлая полоса у горизонта, тёмная вода в редких бликах. */
function nightSeaTex(): THREE.CanvasTexture {
  return canvasTex('ytt-nightsea', 512, 300, (ctx, w, h, rnd) => {
    const hz = h * 0.52
    const sky = ctx.createLinearGradient(0, 0, 0, hz)
    sky.addColorStop(0, '#121c28')
    sky.addColorStop(0.75, '#26364a')
    sky.addColorStop(1, '#3a4c5e')
    ctx.fillStyle = sky
    ctx.fillRect(0, 0, w, hz)
    // тучи — рваные полосы
    for (let i = 0; i < 26; i++) {
      ctx.fillStyle = `rgba(${14 + rnd() * 20},${22 + rnd() * 22},${32 + rnd() * 24},0.7)`
      ctx.beginPath()
      ctx.ellipse(rnd() * w, hz * (0.15 + rnd() * 0.65), 40 + rnd() * 90, 5 + rnd() * 9, 0, 0, Math.PI * 2)
      ctx.fill()
    }
    // луна за тучами — размытое пятно
    const moon = ctx.createRadialGradient(w * 0.3, hz * 0.35, 2, w * 0.3, hz * 0.35, 60)
    moon.addColorStop(0, 'rgba(170,186,200,0.55)')
    moon.addColorStop(1, 'rgba(170,186,200,0)')
    ctx.fillStyle = moon
    ctx.fillRect(0, 0, w, hz)
    // море
    const sea = ctx.createLinearGradient(0, hz, 0, h)
    sea.addColorStop(0, '#1e2c38')
    sea.addColorStop(1, '#0a1016')
    ctx.fillStyle = sea
    ctx.fillRect(0, hz, w, h - hz)
    ctx.fillStyle = 'rgba(120,140,156,0.5)'
    for (let i = 0; i < 90; i++) {
      const y = hz + 2 + Math.pow(rnd(), 1.6) * (h - hz)
      ctx.fillRect(rnd() * w, y, 4 + rnd() * 14 * (y / h), 1)
    }
    // лунная дорожка
    ctx.fillStyle = 'rgba(150,166,180,0.35)'
    for (let i = 0; i < 30; i++) ctx.fillRect(w * 0.3 - 10 - rnd() * 20 + rnd() * 40, hz + 3 + rnd() * (h - hz) * 0.7, 6 + rnd() * 16, 1.4)
  })
}

/** Зелёный зонтик Агафьи Тихоновны с надписью по куполу: «Я хочу Подколесина». Надпись — у края купола и
 *  дважды по кругу. below: зонтик над проволокой, публика видит его снизу — надпись читается изнутри купола
 *  (на просвет); иначе (в бутафорской, купол к зрителю) — снаружи. */
function umbrellaTex(below: boolean): THREE.CanvasTexture {
  return canvasTex(below ? 'ytt-umbrella-in' : 'ytt-umbrella', 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#3e6a3a'
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 8, 0.12, 0.3)
    ctx.fillStyle = '#f2ead6'
    ctx.font = `700 30px 'Old Standard TT', Georgia, serif`
    ctx.textAlign = 'center'
    ctx.save()
    if (below) {
      ctx.translate(w, 0)
      ctx.scale(-1, 1)
    }
    for (const cx of [w * 0.25, w * 0.75]) {
      ctx.fillText('Я ХОЧУ', cx, h * 0.74)
      ctx.fillText('ПОДКОЛЕСИНА', cx, h * 0.86)
    }
    ctx.restore()
  })
}

/** Барсова шкура Степана: охра с тёмными пятнами-розетками. */
function leopardTex(): THREE.CanvasTexture {
  return canvasTex('ytt-leopard', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#c89a52'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 40; i++) {
      const x = rnd() * w
      const y = rnd() * h
      ctx.fillStyle = '#2a1e12'
      for (let k = 0; k < 4; k++) {
        ctx.beginPath()
        ctx.arc(x + Math.cos(k * 1.6) * 6, y + Math.sin(k * 1.6) * 6, 3 + rnd() * 2, 0, Math.PI * 2)
        ctx.fill()
      }
    }
  })
}

/** Афиша у служебного входа: «Женитьба», театр Колумба. */
function afishaTex(): THREE.CanvasTexture {
  return canvasTex('ytt-afisha', 256, 360, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#efe6d0'
    ctx.fillRect(0, 0, w, h)
    ctx.textAlign = 'center'
    ctx.fillStyle = INK
    ctx.font = `600 18px 'Oswald Variable', 'Oswald', sans-serif`
    ctx.fillText('ГАСТРОЛИ МОСКОВСКОГО', w / 2, 40)
    ctx.font = `700 26px 'Oswald Variable', 'Oswald', sans-serif`
    ctx.fillText('ТЕАТРА КОЛУМБА', w / 2, 74)
    ctx.fillStyle = RED
    ctx.font = `700 46px 'Old Standard TT', Georgia, serif`
    ctx.fillText('ЖЕНИТЬБА', w / 2, 150)
    ctx.fillStyle = INK
    ctx.font = `400 15px 'Old Standard TT', Georgia, serif`
    ;['Текст — Н. В. Гоголя', 'Автор спектакля — Ник. Сестрин', 'Гидравлический пресс —', 'под управлением монтера Мечникова'].forEach((l, i) => ctx.fillText(l, w / 2, 200 + i * 24))
    stains(ctx, w, h, rnd, 6, 0.14, 0.6)
  })
}

// ───────────── детали ─────────────

/** Пышное полукресло рококо: золочёная рама на кабриолях, спинка с гребнем, атласная обивка. Лицом к +Z. */
function rococo(k: Kit, parent: THREE.Object3D, x: number, z: number, ry: number): THREE.Group {
  const g = k.group(x, 0, z, { parent, ry })
  const gilt = k.mat('#d0a040', { rough: 0.3, metal: 0.8 })
  const satin = k.mat('#e8c8c0', { rough: 0.6 })
  for (const s of [-1, 1]) {
    taper(k, [[s * 0.26, 0.42, 0.22], [s * 0.3, 0.3, 0.27], [s * 0.26, 0.1, 0.24], [s * 0.28, 0.0, 0.28]], 0.028, gilt, { parent: g, seg: 14, sides: 6 })
    taper(k, [[s * 0.24, 0.42, -0.2], [s * 0.27, 0.2, -0.24], [s * 0.28, 0, -0.3]], 0.024, gilt, { parent: g, seg: 10, sides: 6 })
    // подлокотники — завитком
    taper(k, [[s * 0.28, 0.5, 0.22], [s * 0.3, 0.68, 0.1], [s * 0.29, 0.7, -0.14], [s * 0.26, 0.74, -0.24]], 0.022, gilt, { parent: g, seg: 14, sides: 6 })
  }
  soft(k, 0.58, 0.14, 0.5, 0.05, satin, 0, 0.42, 0, g)
  // спинка-медальон с гребнем
  const back = k.group(0, 0.56, -0.24, { parent: g, rx: -10 })
  soft(k, 0.5, 0.56, 0.08, 0.06, satin, 0, 0, 0, back)
  taper(k, [[-0.28, 0.02, 0.0], [-0.3, 0.36, 0.0], [-0.16, 0.6, 0.0], [0, 0.66, 0.0], [0.16, 0.6, 0.0], [0.3, 0.36, 0.0], [0.28, 0.02, 0.0]], 0.024, gilt, { parent: back, seg: 40, sides: 6 })
  k.ball(0.05, gilt, 0, 0.7, 0.0, { parent: back, scale: [1.6, 0.9, 0.6], seg: 8 })
  return g
}

/** Гидравлический пресс театра (как в гл. XXXV): станина, колонны, траверса, цилиндр, манометр — на салазках. */
function press(k: Kit): THREE.Group {
  const g = k.group()
  const iron = k.mat('#2e3a32', { rough: 0.45, metal: 0.55 })
  const steel = k.mat('#8a8680', { rough: 0.3, metal: 0.85 })
  const brass = k.mat('#c9a24a', { rough: 0.3, metal: 0.85 })
  const wood = k.mat('#6a5440', { rough: 0.9 })
  for (const s of [-1, 1]) k.box(1.8, 0.14, 0.18, wood, 0, 0, s * 0.45, { parent: g })
  k.box(1.4, 0.3, 1.0, iron, 0, 0.14, 0, { parent: g })
  k.cyl(0.36, 0.38, 0.5, iron, 0, 0.44, 0, { parent: g, seg: 18 })
  k.cyl(0.26, 0.26, 0.24, steel, 0, 0.94, 0, { parent: g, seg: 16 })
  k.box(1.1, 0.08, 0.8, steel, 0, 1.18, 0, { parent: g })
  for (const s of [-1, 1]) k.cyl(0.07, 0.07, 1.5, steel, s * 0.5, 0.44, 0, { parent: g, seg: 10 })
  k.box(1.3, 0.28, 0.5, iron, 0, 1.94, 0, { parent: g })
  k.cyl(0.13, 0.13, 0.04, brass, 0.4, 0.62, 0.52, { parent: g, rx: 90, seg: 16 })
  k.cyl(0.11, 0.11, 0.045, k.mat('#ece6d6', { rough: 0.4 }), 0.4, 0.62, 0.53, { parent: g, rx: 90, seg: 16 })
  k.bake(g)
  return g
}

/** Останки пресса: станина набок, колонны врозь, траверса — отдельно. */
function pressWreck(k: Kit): THREE.Group {
  const g = k.group()
  const iron = k.mat('#2e3a32', { rough: 0.45, metal: 0.55 })
  const steel = k.mat('#8a8680', { rough: 0.3, metal: 0.85 })
  const wood = k.mat('#6a5440', { rough: 0.9 })
  k.box(1.4, 0.3, 1.0, iron, 0, 0, 0, { parent: g, ry: 24, rz: 12 })
  k.cyl(0.36, 0.38, 0.5, iron, 0.4, 0.38, 0.3, { parent: g, rz: 80, seg: 18 })
  rod(k, [-0.6, 0.06, -0.5], [0.9, 0.08, 0.7], 0.07, steel, g, 8)
  rod(k, [-0.2, 0.06, 0.8], [0.7, 0.3, -0.6], 0.07, steel, g, 8)
  k.box(1.3, 0.28, 0.5, iron, -0.7, 0, 0.5, { parent: g, ry: -40 })
  k.box(1.8, 0.14, 0.18, wood, 0.2, 0, -0.8, { parent: g, ry: 70, rz: 6 })
  for (let i = 0; i < 6; i++) k.box(0.3, 0.05, 0.2, k.mat('#8a4a34', { rough: 0.9 }), -0.8 + i * 0.35, 0.01, -0.3 + (i % 3) * 0.4, { parent: g, ry: i * 40 })
  k.bake(g)
  return g
}

/** Зонтик: купол с надписью, спицы, ручка. Начало — у руки; купол — вверх по +Y. */
function umbrella(k: Kit, parent?: THREE.Object3D, s = 1, below = false): THREE.Group {
  const g = k.group(0, 0, 0, { parent })
  rod(k, [0, -0.1 * s, 0], [0, 0.85 * s, 0], 0.012 * s, k.mat('#2a2018', { rough: 0.6 }), g, 4)
  const dome = new THREE.Mesh(new THREE.SphereGeometry(0.55 * s, 18, 6, 0, Math.PI * 2, 0, Math.PI * 0.32), k.mat('#ffffff', { map: umbrellaTex(below), rough: 0.8, side: THREE.DoubleSide }))
  dome.position.y = 0.36 * s
  dome.castShadow = true
  g.add(dome)
  return g
}

// ───────────── H. зал и сцена ─────────────

interface Hall {
  wire: THREE.Mesh
  hallLights: THREE.PointLight[]
  stageLight: THREE.PointLight
  eggs: THREE.Group
  rain: THREE.LineSegments
  windows: THREE.Mesh[]
}

function hall(k: Kit): Hall {
  const g = k.group()
  const { x0, x1, z0, z1, h } = HALL
  const boards = k.tex(planks('#b8a484', { dir: 'v', n: 10, worn: 0.5, key: 'ytt-wall' }), [2, 2], { rough: 0.85 })
  const floor = k.tex(planks('#7a6046', { dir: 'h', n: 8, worn: 0.6, key: 'ytt-floor' }), [2, 2], { rough: 0.85 })
  const dark = k.mat('#2a2622', { rough: 0.8 })
  // пол, стены с окнами, потолок-стропила (без передней стены — за спиной зрителя)
  k.box(x1 - x0, 0.1, z1 - z0, floor, XH, -0.1, (z0 + z1) / 2, { parent: g })
  for (const x of [x0 - 0.1, x1 + 0.1]) k.box(0.2, h, z1 - z0, boards, x, 0, (z0 + z1) / 2, { parent: g })
  k.box(x1 - x0 + 0.4, 0.2, z1 - z0, k.mat('#5a4a3a', { rough: 0.9 }), XH, h, (z0 + z1) / 2, { parent: g })
  for (let z = z0 + 1; z < z1; z += 3) k.box(x1 - x0, 0.3, 0.2, k.mat('#4a3a2a', { rough: 0.9 }), XH, h - 0.3, z, { parent: g })
  // сцена: помост, рампа, задник; портал с красным занавесом
  k.box(x1 - x0 - 0.4, STAGE_Y, RAMP_Z - z0, floor, XH, 0, (z0 + RAMP_Z) / 2, { parent: g })
  k.box(x1 - x0 - 0.4, STAGE_Y - 0.05, 0.1, dark, XH, 0, RAMP_Z + 0.05, { parent: g })
  k.box(x1 - x0, h, 0.2, k.mat('#3a3430', { rough: 0.9 }), XH, 0, z0, { parent: g })
  const red = k.mat('#8a1e1e', { rough: 0.9 })
  for (const s of [-1, 1]) {
    k.box(2.2, h - 1, 0.3, k.tex(plaster('#cfc2a4', { worn: 0.4, key: 'ytt-portal' }), [2, 2], { rough: 0.9 }), XH + s * 7.9, 0, RAMP_Z - 0.2, { parent: g })
    // занавес — собран в складки по бокам
    for (let i = 0; i < 4; i++) k.cyl(0.16, 0.2, h - 1.6, red, XH + s * (6.6 - i * 0.28), STAGE_Y, RAMP_Z - 0.5 - (i % 2) * 0.12, { parent: g, seg: 8 })
  }
  k.box(x1 - x0, 1.4, 0.3, k.tex(plaster('#cfc2a4', { worn: 0.4, key: 'ytt-portal' }), [2, 2], { rough: 0.9 }), XH, h - 1.4, RAMP_Z - 0.2, { parent: g })
  k.box(13.4, 1.0, 0.2, red, XH, h - 2.2, RAMP_Z - 0.55, { parent: g })
  // «фанерные прямоугольники, выкрашенные в основные цвета солнечного спектра» — свисают с колосников
  SPECTRUM.forEach((c, i) => {
    const x = XH - 5.4 + i * 1.8
    const y = 4.2 + (i % 3) * 0.7
    k.box(1.4, 1.1 + (i % 2) * 0.5, 0.05, k.mat(c, { rough: 0.8 }), x, y, RAMP_Z - 2.4 - (i % 3) * 1.6, { parent: g, ry: (i % 2 ? 1 : -1) * 12 })
    rod(k, [x, y + 1.1, RAMP_Z - 2.4 - (i % 3) * 1.6], [x, h - 0.4, RAMP_Z - 2.4 - (i % 3) * 1.6], 0.006, dark, g, 3)
  })
  // скамьи партера
  const bench = k.mat('#6a5038', { rough: 0.8 })
  for (let r = 0; r < 6; r++)
    for (const s of [-1, 1]) {
      const z = RAMP_Z + 4.4 + r * 1.3
      k.box(6.2, 0.06, 0.4, bench, XH + s * 3.8, 0.44, z, { parent: g })
      k.box(6.2, 0.5, 0.05, bench, XH + s * 3.8, 0.5, z - 0.2, { parent: g })
      for (const dx of [-2.8, 0, 2.8]) k.box(0.06, 0.44, 0.36, bench, XH + s * 3.8 + dx, 0, z, { parent: g })
    }
  // ложа — слева, выше партера: барьер, бархат, колонки
  k.box(3.2, 0.1, 2.6, floor, BOX[0] + 0.6, BOX[1] - 0.1, BOX[2], { parent: g })
  k.box(0.1, 0.9, 2.6, k.mat('#6a2a24', { rough: 0.9 }), BOX[0] + 2.2, BOX[1], BOX[2], { parent: g })
  k.box(3.2, 0.9, 0.1, k.mat('#6a2a24', { rough: 0.9 }), BOX[0] + 0.6, BOX[1], BOX[2] + 1.3, { parent: g })
  for (const dz of [-1.2, 1.2]) k.box(0.14, BOX[1], 0.14, k.mat('#cfc2a4', { rough: 0.8 }), BOX[0] + 2.2, 0, BOX[2] + dz, { parent: g })
  // оркестр у рампы: пюпитры, барабан, бутылки на перекладине, кружки Эсмарха
  const pit = k.group()
  k.cyl(0.4, 0.4, 0.5, k.mat('#c8b48a', { rough: 0.7 }), XH - 3.2, 0, RAMP_Z + 1.5, { parent: pit, rx: 90, seg: 14 })
  k.box(2.4, 0.05, 0.05, dark, XH - 0.4, 1.3, RAMP_Z + 1.4, { parent: pit })
  for (let i = 0; i < 7; i++) {
    k.cyl(0.035, 0.035, 0.24, k.mat('#2e4a2a', { rough: 0.15, metal: 0.2 }), XH - 1.5 + i * 0.36, 1.06, RAMP_Z + 1.4, { parent: pit, seg: 8 })
  }
  for (let i = 0; i < 3; i++) {
    // кружки Эсмарха — грелки-кружки с трубками
    k.cyl(0.1, 0.12, 0.2, k.mat('#c8c2b4', { rough: 0.4, metal: 0.4 }), XH + 1.6 + i * 0.5, 1.0, RAMP_Z + 1.6, { parent: pit, seg: 10 })
    rod(k, [XH + 1.6 + i * 0.5, 1.0, RAMP_Z + 1.6], [XH + 1.7 + i * 0.5, 0.4, RAMP_Z + 1.9], 0.01, k.mat('#8a3a2a', { rough: 0.6 }), pit, 4)
  }
  k.bake(pit)
  k.bake(g)
  // проволока через весь зал — от галёрки к сцене
  const wire = rod(k, WIRE_A, WIRE_B, 0.008, k.mat('#8a8680', { rough: 0.3, metal: 0.85 }), undefined, 4)
  for (const p of [WIRE_A, WIRE_B]) k.cyl(0.05, 0.05, p[1], k.mat('#3a3430', { rough: 0.7 }), p[0], 0, p[2], { seg: 6 })
  // яичница на сковороде — для Степана
  const eggs = k.group(0, 0, 0)
  k.cyl(0.24, 0.2, 0.05, k.mat('#2a2826', { rough: 0.5, metal: 0.5 }), 0, 0, 0, { parent: eggs, seg: 16 })
  rod(k, [0.2, 0.03, 0], [0.55, 0.06, 0], 0.015, k.mat('#2a2826', { rough: 0.5, metal: 0.5 }), eggs, 4)
  for (let i = 0; i < 3; i++) {
    k.cyl(0.08, 0.08, 0.012, k.mat('#f2ece0', { rough: 0.6 }), -0.08 + i * 0.08, 0.05, (i % 2) * 0.06 - 0.03, { parent: eggs, seg: 12, cast: false })
    k.ball(0.03, k.mat('#e8a830', { rough: 0.4 }), -0.08 + i * 0.08, 0.065, (i % 2) * 0.06 - 0.03, { parent: eggs, scale: [1, 0.6, 1], seg: 8, cast: false })
  }
  // свет: рампа и люстры зала
  const stageLight = new THREE.PointLight(new THREE.Color('#ffd49a'), 0, 16, 1.3)
  stageLight.position.set(XH, 3.4, RAMP_Z + 1.2)
  k.root.add(stageLight)
  const hallLights: THREE.PointLight[] = []
  for (const z of [0, 7]) {
    const l = new THREE.PointLight(new THREE.Color('#ffe0b0'), 0, 14, 1.4)
    l.position.set(XH, h - 1.4, z)
    k.root.add(l)
    hallLights.push(l)
    rod(k, [XH, h, z], [XH, h - 1.1, z], 0.01, dark)
    k.ball(0.22, k.glow('#ffe2a8'), XH, h - 1.3, z, { seg: 10, cast: false })
  }
  // окна: вечером — жаркое небо, ночью — тьма и дождь
  // ночью люстры погашены — пустой зал и ложу видно только в холодном отсвете окон
  for (const [x, z] of [[x0 + 2.2, 5], [x1 - 2.2, -1], [XH, -9]] as const) {
    const l = new THREE.PointLight(new THREE.Color('#7f90b0'), 0, 18, 1.2)
    l.position.set(x, 5.2, z)
    k.root.add(l)
    k.timed.push((time) => (l.intensity = time === 'night' ? 7 : 0))
  }
  const windows: THREE.Mesh[] = []
  for (const [x, s] of [[x0 + 0.02, 1], [x1 - 0.02, -1]] as const)
    for (let i = 0; i < 4; i++) {
      const m = k.plane(1.6, 2.4, k.glow('#e8d8b0'), x, 4.4, z1 - (1 + i * 3) - 0.8, { ry: s * 90 })
      windows.push(m)
    }
  // дождь — тонкие косые штрихи (за окнами и в переулке)
  const rainPts: number[] = []
  for (let i = 0; i < 360; i++) {
    const x = S.x1 + 0.4 + Math.random() * 6
    const y = Math.random() * 12
    const z = -18 + Math.random() * 30
    rainPts.push(x, y, z, x + 0.05, y - 0.5, z)
  }
  const rg = new THREE.BufferGeometry()
  rg.setAttribute('position', new THREE.Float32BufferAttribute(rainPts, 3))
  const rain = new THREE.LineSegments(rg, new THREE.LineBasicMaterial({ color: 0xa8b4bc, transparent: true, opacity: 0.28 }))
  k.root.add(rain)
  rain.visible = false
  return { wire, hallLights, stageLight, eggs, rain, windows }
}

// ───────────── S. закулисье и бутафорская ─────────────

interface Back {
  front: THREE.Group
  loftFloor: THREE.Group
  hole: THREE.Mesh
  shields: THREE.Group
  glass: THREE.Mesh
  shards: THREE.Mesh[]
  pressG: THREE.Group
  wreck: THREE.Group
  matchLight: THREE.PointLight
  flame: THREE.Sprite
  doorLight: THREE.PointLight
  tiles: THREE.Mesh[]
  roofEdge: THREE.Group
}

function backstage(k: Kit): Back {
  const g = k.group()
  const { x0, x1, z0, z1, h } = S
  const boards = k.tex(planks('#a8946e', { dir: 'v', n: 10, worn: 0.6, key: 'ytt-back' }), [2, 2], { rough: 0.85 })
  const floor = k.tex(planks('#7a6046', { dir: 'h', n: 8, worn: 0.6, key: 'ytt-bfloor' }), [2, 2], { rough: 0.85 })
  k.box(x1 - x0, 0.12, z1 - z0, floor, XS - 1, -0.12, (z0 + z1) / 2, { parent: g })
  // задняя стена (с окном бутафорской к морю) и левая; правая — с дверью в переулок
  k.extrude([[0, 0], [x1 - x0, 0], [x1 - x0, h], [0, h]], 0.2, boards, x0, 0, z0, { parent: g, holes: [[[WIN.x - x0 - WIN.w / 2, WIN.y], [WIN.x - x0 + WIN.w / 2, WIN.y], [WIN.x - x0 + WIN.w / 2, WIN.y + WIN.h], [WIN.x - x0 - WIN.w / 2, WIN.y + WIN.h]]] })
  k.box(0.2, h, z1 - z0, boards, x0 - 0.1, 0, (z0 + z1) / 2, { parent: g })
  const rw = k.extrude([[0, 0], [z1 - z0, 0], [z1 - z0, h], [0, h]], 0.2, boards, 0, 0, 0, { parent: g, holes: [[[DOOR.z - z0 - DOOR.w / 2, 0], [DOOR.z - z0 + DOOR.w / 2, 0], [DOOR.z - z0 + DOOR.w / 2, DOOR.h], [DOOR.z - z0 - DOOR.w / 2, DOOR.h]]] })
  rw.rotation.y = Math.PI / 2
  rw.position.set(x1 + 0.1, 0, z1)
  // потолок — балки
  for (let x = x0 + 0.6; x < x1; x += 1.6) k.box(0.2, 0.26, z1 - z0, k.mat('#4a3a2a', { rough: 0.9 }), x, h - 0.26, (z0 + z1) / 2, { parent: g })
  // сцена (левая часть): задник спектакля сзади, щиты прислонены, верёвки колосников
  SPECTRUM.forEach((c, i) => k.box(1.3, 2.2 - (i % 3) * 0.3, 0.04, k.mat(c, { rough: 0.8 }), x0 + 0.8 + i * 0.4, 0, z0 + 0.5 + i * 0.12, { parent: g, rz: (i % 2 ? 1 : -1) * 6, rx: -8 }))
  for (let i = 0; i < 6; i++) rod(k, [x0 + 3 + i * 0.5, h - 0.3, z0 + 1.2], [x0 + 3 + i * 0.5, 0.8, z0 + 1.2 + (i % 2) * 0.1], 0.008, k.mat('#8a7a5a', { rough: 0.9 }), g, 3)
  // лестница вдоль задней стены — к бутафорской
  const steps = 14
  for (let i = 0; i < steps; i++) {
    const t = i / steps
    k.box(1.1, 0.06, 0.32, k.mat('#6a5038', { rough: 0.8 }), LOFT_X0 - 4.4 + t * 4.2, t * LOFT_Y + 0.24, z0 + 0.7, { parent: g, ry: 90 })
  }
  rod(k, [LOFT_X0 - 4.4, 1.0, z0 + 1.3], [LOFT_X0 - 0.2, LOFT_Y + 1.0, z0 + 1.3], 0.025, k.mat('#4a3a2a', { rough: 0.8 }), g, 5)
  // служебная дверь в переулок — створка распахнута наружу
  k.box(0.06, DOOR.h, DOOR.w, k.mat('#4a3a2a', { rough: 0.7 }), x1 + 0.7, 0, DOOR.z + 0.6, { parent: g, ry: -60 })
  k.bake(g)
  // пол бутафорской: две части — сплошная и та, что проваливается (над дверью)
  const loftFloor = k.group()
  k.box(x1 - LOFT_X0 - 2.6, 0.2, z1 - z0, floor, LOFT_X0 + (x1 - LOFT_X0 - 2.6) / 2, LOFT_Y - 0.2, (z0 + z1) / 2, { parent: loftFloor })
  const trap = k.box(2.6, 0.2, z1 - z0, floor, x1 - 1.3, LOFT_Y - 0.2, (z0 + z1) / 2, { parent: loftFloor })
  k.bake(loftFloor)
  void trap
  // пролом в полу (после удара): тёмная дыра с щепой по краям
  const hole = k.box(1.4, 0.24, 1.6, k.mat('#0e0a08', { rough: 1 }), DOORCHAIR[0] - 0.6, LOFT_Y - 0.22, LOFT_CHAIR[1] + 1.2)
  hole.visible = false
  // бутафория: ящики, корона, щит с нарисованным окном, свёрнутый ковёр
  const props = k.group()
  k.box(0.9, 0.55, 0.7, k.mat('#8a6e4c', { rough: 0.8 }), x1 - 1.0, LOFT_Y, z0 + 0.6, { parent: props })
  k.box(0.7, 0.4, 0.6, k.mat('#7a6448', { rough: 0.8 }), x1 - 1.0, LOFT_Y + 0.55, z0 + 0.6, { parent: props })
  k.cyl(0.18, 0.16, 0.14, k.mat('#d0a040', { rough: 0.3, metal: 0.8 }), x1 - 1.0, LOFT_Y + 0.95, z0 + 0.6, { parent: props, seg: 10 })
  k.cyl(0.2, 0.2, 1.8, k.mat('#7a3a2a', { rough: 0.9 }), LOFT_X0 + 1.0, LOFT_Y + 0.2, z0 + 0.6, { parent: props, rz: 90, seg: 10 })
  k.bake(props)
  // фанерные щиты, что валятся на Остапа
  // фанерные щиты, прислонённые к задней стене; группа — у их основания (падают вперёд, на Остапа)
  const shields = k.group(LOFT_X0 + 1.8, LOFT_Y, z0 + 0.45)
  for (let i = 0; i < 4; i++) k.box(1.5, 2.0, 0.04, k.mat(SPECTRUM[(i * 2) % 7], { rough: 0.8 }), i * 0.15, 0, i * 0.08, { parent: shields, rx: -8 - i * 2 })
  // окно бутафорской к морю: стекло, за ним — ночное море
  const glass = k.plane(WIN.w, WIN.h, k.mat('#2a3236', { rough: 0.1, metal: 0.3, transparent: true, opacity: 0.5 }), WIN.x, WIN.y + WIN.h / 2, z0 + 0.02)
  k.plane(28, 15, k.glow('#ffffff', 1, nightSeaTex()), WIN.x, LOFT_Y + 1.6, z0 - 12)
  const shards: THREE.Mesh[] = []
  for (let i = 0; i < 14; i++) shards.push(k.plane(0.12, 0.16, k.mat('#c8d4d8', { rough: 0.1, metal: 0.4, transparent: true, opacity: 0.7, side: THREE.DoubleSide }), WIN.x, -20, z0))
  // пресс у двери и его останки
  const pressG = press(k)
  pressG.position.set(PRESS_AT[0], 0, PRESS_AT[1])
  const wreck = pressWreck(k)
  wreck.position.set(DOORCHAIR[0] - 0.4, 0, DOORCHAIR[1] - 0.2)
  wreck.visible = false
  // спичка: огонёк и тёплый круг света
  const flame = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDisc('#ffcf7a', 'ytt-flame'), transparent: true, opacity: 0.95, depthWrite: false, blending: THREE.AdditiveBlending }))
  flame.scale.setScalar(0.12)
  const matchLight = new THREE.PointLight(new THREE.Color('#ffb860'), 0, 7, 1.4)
  // ночной свет в разрез: из окна бутафорской и из двери — холодный, тусклый
  for (const [x, y, z, p] of [[WIN.x, WIN.y + 0.4, S.z0 + 1.6, 6], [S.x1 - 1.2, 1.8, DOOR.z, 5], [XS - 4, 3, -1.5, 5], [XS + 2, LOFT_Y + 2.2, -1.2, 4]] as const) {
    const l = new THREE.PointLight(new THREE.Color('#8a9ab4'), 0, 9, 1.2)
    l.position.set(x, y, z)
    k.root.add(l)
    k.timed.push((time) => (l.intensity = time === 'night' ? p : 0))
  }
  // свет из переулка в дверь (фонари, факелы)
  const doorLight = new THREE.PointLight(new THREE.Color('#9ab0c8'), 0, 8, 1.4)
  doorLight.position.set(x1 + 2, 2.4, DOOR.z)
  k.root.add(doorLight)
  // передняя стена — для взгляда из переулка (в разрезе её нет)
  const front = k.group()
  k.box(x1 - x0 + 0.4, h, 0.2, boards, XS - 1, 0, z1 + 0.1, { parent: front })
  k.bake(front)
  front.visible = false
  // черепичный свес над переулком и черепица, что валится
  const roofEdge = k.group()
  const tile = k.tex(roofTin('#9a5a3e'), [1, 1], { rough: 0.8 })
  const rr = k.box(2.2, 0.16, z1 - z0 + 30, tile, x1 + 0.6, h - 0.2, -5, { parent: roofEdge, rz: -18 })
  void rr
  k.bake(roofEdge)
  const tiles: THREE.Mesh[] = []
  const tm = k.mat('#9a5a3e', { rough: 0.8 })
  for (let i = 0; i < 16; i++) tiles.push(k.box(0.36, 0.04, 0.24, tm, x1 + 1, -20, DOOR.z, { cast: false }))
  return { front, loftFloor, hole, shields, glass, shards, pressG, wreck, matchLight, flame, doorLight, tiles, roofEdge }
}

// ───────────── L. переулок ─────────────

interface Lane {
  wagon: THREE.Group
  horses: Beast[]
  torches: { sprite: THREE.Sprite; light: THREE.PointLight }[]
  firemen: Doll[]
}

function lane(k: Kit): Lane {
  const g = k.group()
  // мостовая — мокрая, вдоль Z
  k.plane(LANE_W + 2, 60, k.texN(cobbleTex(), (LANE_W + 2) / 2.2, 60 / 2.2, { rough: 0.6, metal: 0.1 }), LANE_X, 0.005, -10, { rx: -90, receive: true, parent: g })
  // стена театра продолжается вдоль переулка (вперёд и назад), напротив — забор и дом
  const boards = k.tex(planks('#a8946e', { dir: 'v', n: 10, worn: 0.6, key: 'ytt-back' }), [2, 2], { rough: 0.85 })
  k.box(0.2, S.h, 16, boards, S.x1 + 0.1, 0, -14, { parent: g })
  k.box(0.2, 3, 14, k.mat('#8a7a64', { rough: 0.9 }), S.x1 + 0.1, 0, 7, { parent: g })
  const wall = k.tex(plaster('#cfc4aa', { worn: 0.7, key: 'ytt-lane' }), [3, 3], { rough: 0.9 })
  k.box(0.3, 7, 40, wall, LANE_X + LANE_W / 2 + 0.3, 0, -8, { parent: g })
  for (let z = -24; z < 10; z += 3.4) k.box(0.05, 1.4, 1.0, k.mat('#141414', { rough: 0.8 }), LANE_X + LANE_W / 2 + 0.13, 3.6, z, { parent: g, cast: false })
  // афиша у служебной двери
  k.plane(0.8, 1.1, k.mat('#ffffff', { map: afishaTex(), rough: 0.8 }), S.x1 + 0.22, 1.7, DOOR.z + 1.4, { parent: g, ry: 90 })
  k.bake(g)
  // пожарный обоз: телега с бочкой и лестницей, пара лошадей, пожарные с факелами
  const wagon = k.group(LANE_X, 0, -30)
  const wg = k.group(0, 0, 0, { parent: wagon })
  const red = k.mat('#8a2a1e', { rough: 0.6 })
  const iron = k.mat('#2a2826', { rough: 0.5, metal: 0.5 })
  k.box(1.4, 0.2, 3.4, red, 0, 0.8, 0, { parent: wg })
  k.cyl(0.55, 0.55, 2.4, k.mat('#6a4a2e', { rough: 0.7 }), 0, 1.5, 0.2, { parent: wg, rx: 90, seg: 14 })
  k.box(0.5, 0.12, 4.4, k.mat('#8a6a46', { rough: 0.8 }), 0.5, 1.9, -0.2, { parent: wg })
  for (const [z, r] of [[-1.2, 0.55], [1.2, 0.55]] as const)
    for (const s of [-1, 1]) {
      const w = new THREE.Mesh(new THREE.TorusGeometry(r, 0.04, 6, 20), iron)
      w.position.set(s * 0.72, r, z)
      w.rotation.y = Math.PI / 2
      wg.add(w)
    }
  rod(k, [0, 0.7, 1.7], [0, 0.9, 4.4], 0.04, k.mat('#3a2a1e', { rough: 0.7 }), wg, 5)
  k.bake(wg)
  const horses = [CAB_HORSE, CAB_HORSE_GREY].map((L, i) => {
    const hs = beast(k, L, (i ? -1 : 1) * 0.4, 3.6, { parent: wagon })
    hs.root.rotation.y = -Math.PI / 2
    hs.walk = 1
    return hs
  })
  const firemen = [0, 1, 2].map(() => doll(k, FIREMAN, 0, 0, STAND))
  const seats: V3[] = [[0.3, 1.4, 1.2], [-0.3, 1.4, 0.4], [0.2, 1.4, -1.0]]
  const torches: { sprite: THREE.Sprite; light: THREE.PointLight }[] = []
  firemen.forEach((d, i) => {
    wagon.add(d.root)
    d.place(seats[i][0], seats[i][2], 0).set({ ...STAND, armR: [150, -10, 20, 0], armL: [30, 20, 40, 0] })
    d.root.position.y = seats[i][1] - 0.4
    const hand = inHand(k, d, 'R', 0, -0.04, 0.03)
    rod(k, [0, -0.2, 0], [0, 0.4, 0], 0.02, k.mat('#3a2a1e', { rough: 0.7 }), hand, 4)
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDisc('#ffb060', 'ytt-torch'), transparent: true, opacity: 0.95, depthWrite: false, blending: THREE.AdditiveBlending }))
    sprite.scale.setScalar(0.6)
    sprite.position.set(0, 0.55, 0)
    hand.add(sprite)
    const light = new THREE.PointLight(new THREE.Color('#ff9a40'), 0, 10, 1.4)
    light.position.set(0, 0.6, 0)
    if (i < 2) hand.add(light)
    torches.push({ sprite, light })
  })
  wagon.visible = false
  return { wagon, horses, torches, firemen }
}

// ───────────── люди ─────────────

function people(k: Kit, views: Record<string, View3D>, H: Hall, B: Back, L: Lane): void {
  let clock = 0
  k.anim((t) => (clock = t))
  const at = (d: Doll, x: number, z: number, turn: number, pose: Pose, y = 0) => {
    d.place(x, z, turn).set({ ...STAND, ...pose })
    d.root.position.y = y
    d.update(clock, 0)
  }
  const ostap = doll(k, OSTAP_GREY, 0, 0, STAND)
  const ipp = doll(k, IPPOLIT_WHITE, 0, 0, STAND)
  addStains(k, ostap, OSTAP_GREY, 'rainbow').set(true)
  addStains(k, ipp, IPPOLIT_WHITE, 'apples').set(true)
  k.talker('ostap', ostap)
  k.talker('ipp', ipp)
  // актёры «Женитьбы»
  const agafya = doll(k, AGAFYA_STAGE, 0, 0, STAND)
  const stepan = doll(k, STEPAN, 0, 0, STAND)
  const podk = doll(k, PODKOLESIN, 0, 0, STAND)
  const koch = doll(k, KOCHKAREV, 0, 0, STAND)
  const fekla = doll(k, FEKLA, 0, 0, STAND)
  const actors = [agafya, stepan, podk, koch, fekla]
  // барсова шкура — накладкой; балетная пачка Кочкарева
  {
    const s = STEPAN.h / 1.75
    const skin = new THREE.Mesh(new THREE.CylinderGeometry(0.17 * s, 0.2 * s, 0.5 * s, 14), k.mat('#ffffff', { map: leopardTex(), rough: 0.9 }))
    skin.position.set(0, 0.16 * s, 0)
    skin.scale.set(1.04, 1, 0.86)
    stepan.torso.add(skin)
    const tutu = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.42, 0.1, 18, 1, true), k.mat('#f6eef0', { rough: 0.9, side: THREE.DoubleSide }))
    tutu.position.set(0, 0.02, 0)
    koch.pelvis.add(tutu)
  }
  // зонтик Агафьи — в руке; второй такой же — в бутафорской
  // зонтик — над головой: древко продолжает поднятую руку
  const agUmb = umbrella(k, inHand(k, agafya, 'R', 0, -0.04, 0.03, [180, 0, 0]), 1, true)
  const loftUmb = umbrella(k, undefined, 1)
  loftUmb.position.set(LOFT_CHAIR[0] - 1.0, LOFT_Y + 0.3, LOFT_CHAIR[1] - 0.8)
  loftUmb.rotation.set(0.9, 0.4, 0.3)
  const flyUmb = umbrella(k, undefined, 1)
  flyUmb.visible = false
  // сковорода с яичницей у Степана
  inHand(k, stepan, 'L', 0, -0.04, 0.06).add(H.eggs)
  H.eggs.visible = false
  // звуковое оформление и публика
  const band = [ZVUK[0], ZVUK[1]].map((L) => doll(k, L, 0, 0, STAND))
  const publicLooks = [KURORT_M[0], KURORT_W[0], KURORT_M[2], BRICK_GIRLS[0], KURORT_W[2]]
  const pub = publicLooks.map((L) => doll(k, L, 0, 0, STAND))
  const laneFolk = [NIGHT_FOLK[0], NIGHT_FOLK[1]].map((L) => doll(k, L, 0, 0, STAND))
  // стулья: на сцене — гамбсовский и три полукресла рококо; в бутафорской — тот же стул; у двери; в руках
  const stageSet = k.group(CHAIRS_AT[0], STAGE_Y, CHAIRS_AT[1])
  const stageChair = gambsChair(k, 0, 0, 0, { parent: stageSet })
  void stageChair
  for (const [x, z, ry] of [[-0.9, -0.2, 20], [0.9, -0.2, -20], [1.8, 0.4, -40]] as const) rococo(k, stageSet, x, z, ry)
  const chair = gambsChair(k, 0, 0, 0)
  // спичка в руке
  const matchStick = k.group(0, 0, 0)
  rod(k, [0, 0, 0], [0, 0.06, 0.02], 0.003, k.mat('#d8c8a0', { rough: 0.8 }), matchStick, 3)
  matchStick.add(B.flame)
  B.flame.position.set(0, 0.075, 0.025)
  matchStick.add(B.matchLight)
  B.matchLight.position.set(0, 0.1, 0.05)

  const matchO = inHand(k, ostap, 'R', 0, -0.05, 0.04)
  const matchI = inHand(k, ipp, 'R', 0, -0.05, 0.04)
  const cueP = new Cue()
  let pairSt = '-'
  let playSt = '-'
  let chairSt = '-'
  let chairT = 0
  let fireT = 0
  let fireOn = false
  let umbT = -1
  let shieldsDown = false
  let stepanEggs = false
  const toWorld = (d: Doll) => {
    if (d.root.parent !== k.root) k.root.add(d.root)
  }
  const setPlay = (s: string) => {
    if (s === playSt) return
    playSt = s
    const on = s === 'on'
    for (const d of actors) d.root.visible = on
    for (const d of band) d.root.visible = on
    for (const d of pub) d.root.visible = on || s === 'end'
    if (on) {
      // Агафья бежит по проволоке; Степан стоит на руках; Подколесин в мундире, Кочкарев в пачке, сваха
      at(agafya, WIRE_A[0], 4, 180, { armR: [150, 30, 30, 0], armL: [90, 80, 10, 0] }, 0)
      at(stepan, XH - 1.4, RAMP_Z - 1.8, 0, { armL: [180, 10, 0, 0], armR: [180, -10, 0, 0], head: [0, 0, 0] }, STAGE_Y)
      at(podk, XH - 3.6, RAMP_Z - 2.6, 30, { armL: HIP, armR: [120, 30, 40, 0] }, STAGE_Y)
      at(koch, XH + 0.8, RAMP_Z - 3.0, -20, { armL: [140, 60, 20, 0], armR: [140, -60, 20, 0] }, STAGE_Y)
      at(fekla, XH - 5.2, RAMP_Z - 3.4, 20, { armL: ARMS.front, armR: ARMS.front }, STAGE_Y)
      band.forEach((d, i) => at(d, XH - 2.4 + i * 3.6, RAMP_Z + 1.9, 180, { armR: [80, -10, 100, -30], armL: [80, 10, 100, -30] }))
    }
    if (on || s === 'end') {
      pub.forEach((d, i) => {
        const row = Math.floor(i / 3)
        const x = XH + (i % 2 ? 1 : -1) * (2 + (i % 3) * 1.6)
        const z = RAMP_Z + 4.4 + row * 1.3 + 0.2
        if (on) at(d, x, z, 180, SITP(0.46, { armR: i % 2 ? FAN : ARMS.lap, armL: ARMS.lap, head: [0, -6, 0] }))
        else at(d, x + 1.5, z + 3.0, 0, { head: [0, -6, 0] })
      })
    }
  }

  const setChair = (s: string) => {
    if (s === chairSt) return
    chairSt = s
    chairT = 0
    if (chair.group.parent !== k.root) k.root.add(chair.group)
    chair.group.visible = s !== ''
    chair.group.rotation.set(0, 0, 0)
    switch (s) {
      case 'props':
      case 'jump':
      case 'fall':
        chair.group.position.set(LOFT_CHAIR[0], LOFT_Y, LOFT_CHAIR[1])
        chair.group.rotation.y = 0.3
        break
      case 'door':
        // «лежал на спине целый и невредимый гамбсовский стул»
        chair.group.position.set(DOORCHAIR[0], 0.46, DOORCHAIR[1])
        chair.group.rotation.set(-Math.PI / 2, 0, 0.4)
        break
      case 'ipp':
      case 'ostap':
        // прижат к груди: спинкой к груди, сиденьем вперёд
        ;(s === 'ipp' ? ipp : ostap).torso.add(chair.group)
        chair.group.position.set(0, -0.62, 0.48)
        chair.group.rotation.set(0.12, 0, 0)
        break
    }
    B.hole.visible = s === 'fall' || s === 'door' || s === 'ipp' || s === 'ostap'
  }

  const setPair = (s: string) => {
    if (s === pairSt) return
    pairSt = s
    const id = cueP.next()
    toWorld(ostap)
    toWorld(ipp)
    ostap.root.visible = ipp.root.visible = s !== ''
    ostap.root.rotation.x = ipp.root.rotation.x = 0
    // передняя стена разреза — только когда смотрим из переулка
    const outside = s === 'lane' || s === 'slap' || s === 'give'
    B.front.visible = outside
    switch (s) {
      case 'enter':
        at(ostap, XH + 3, 10.5, 180, { armL: HIP, head: [0, -10, 0] })
        at(ipp, XH + 4.2, 11, 190, { bow: 6, head: [0, -10, 0] })
        void ostap.walkTo(XH + 2.6, RAMP_Z + 8.2, 0.7)
        void ipp.walkTo(XH + 3.6, RAMP_Z + 8.6, 0.6)
        break
      case 'seat':
        at(ostap, XH + 2.4, RAMP_Z + 8.4 + 0.2, 180, SITP(0.46, { armL: HIP, armR: ARMS.lap, head: [0, -6, 0] }))
        at(ipp, XH + 3.4, RAMP_Z + 8.4 + 0.2, 180, SITP(0.46, { armL: ARMS.lap, armR: FAN, head: [0, -6, 0] }))
        break
      case 'box':
        // «Запрятавшись в одну из лож»: притаились за барьером
        at(ostap, BOX[0] + 1.2, BOX[2] - 0.4, 100, SITP(0.4, { bow: 20, armL: ARMS.lap, armR: [40, -10, 60, -20], head: [0, 10, 0] }), BOX[1])
        at(ipp, BOX[0] + 0.3, BOX[2] + 0.5, 100, SITP(0.4, { bow: 30, armL: ARMS.lap, armR: ARMS.lap, head: [0, 14, 0] }), BOX[1])
        break
      case 'sneak':
        // «За мной, Киса»: крадутся за сцену
        at(ostap, S.x0 + 2.5, -2.0, 90, { bow: 12, armR: MATCH, armL: [40, 20, 30, 0], head: [0, 6, 0] })
        at(ipp, S.x0 + 1.2, -1.6, 90, { bow: 18, armL: [60, 20, 40, 0], armR: [60, -20, 40, 0], head: [0, 10, 0] })
        void ostap.walkTo(PRESS_AT[0] - 1.6, -2.4, 0.5)
        void ipp.walkTo(PRESS_AT[0] - 2.6, -2.0, 0.45)
        break
      case 'stage':
        // «ударившись о гидравлический пресс»: Киса потирает лоб
        at(ostap, PRESS_AT[0] - 1.2, -2.2, 60, { armR: MATCH, armL: HIP, head: [0, -4, 0] })
        at(ipp, PRESS_AT[0] - 0.9, -3.1, 70, { bow: -6, armL: [150, 10, 140, 0], armR: [20, -10, 30, 0], head: [0, -10, 0] })
        break
      case 'stairs':
        // «Великий комбинатор побежал вверх по лестнице»: Остап — на верхних ступенях, Киса — внизу
        at(ostap, LOFT_X0 - 1.0, S.z0 + 0.7, 90, { armL: [60, 10, 40, 0], armR: [30, -10, 30, 0], bow: 14 }, LOFT_Y * 0.82)
        at(ipp, LOFT_X0 - 4.6, S.z0 + 1.4, 90, { armL: [150, 30, 20, 0], armR: [150, -30, 20, 0], head: [0, -20, 0] })
        break
      case 'props':
      case 'tools':
        // в бутафорской: Остап у стула, Киса светит спичкой
        at(ostap, LOFT_CHAIR[0] - 0.4, LOFT_CHAIR[1] + 1.0, 160, { bow: s === 'tools' ? 30 : 10, armR: s === 'tools' ? [40, -10, 80, -40] : MATCH, armL: s === 'tools' ? [80, 10, 40, 0] : HIP, head: [0, 14, 0] }, LOFT_Y)
        at(ipp, LOFT_CHAIR[0] - 1.6, LOFT_CHAIR[1] + 1.3, 130, { armR: MATCH, armL: ARMS.chest, bow: 6, head: [0, 10, 0] }, LOFT_Y)
        break
      case 'quake':
        // «отлетая к стене»; «Остап лежал на полу, легко придавленный фанерными щитами»
        at(ipp, LOFT_X0 + 0.5, S.z0 + 0.6, 90, { lean: 14, armL: [150, 60, 20, 0], armR: [150, -60, 20, 0], head: [0, -20, 0] }, LOFT_Y)
        at(ostap, LOFT_X0 + 2.2, S.z0 + 2.6, 0, { armL: [160, 30, 20, 0], armR: [160, -30, 20, 0], head: [0, -20, 0] }, LOFT_Y + 0.16)
        ostap.root.rotation.x = -1.45
        break
      case 'rise':
        at(ipp, LOFT_X0 + 0.6, S.z0 + 1.1, 120, { armL: [60, 30, 40, 0], armR: [80, -30, 40, 0], head: [0, -10, 0] }, LOFT_Y)
        at(ostap, LOFT_CHAIR[0] - 0.9, LOFT_CHAIR[1] + 1.8, -90, { armR: [70, -20, 20, 0], armL: HIP, bow: 8 }, LOFT_Y)
        break
      case 'door':
        // у двери в переулок: Киса вцепился в стул, Остап тянет его наружу
        at(ipp, DOORCHAIR[0] - 0.7, DOORCHAIR[1] - 0.2, 90, { bow: 50, armL: [90, 10, 30, 0], armR: [90, -10, 30, 0], head: [0, -10, 0] })
        at(ostap, DOORCHAIR[0] + 0.4, DOORCHAIR[1] - 1.4, -40, { armL: [80, 30, 20, 0], armR: [60, -10, 30, 0], head: [0, -6, 0] })
        break
      case 'lane':
      case 'slap':
      case 'give': {
        // середина переулка
        const ix = LANE_X - 0.5
        at(ipp, ix, DOOR.z + 0.4, s === 'give' ? 160 : 70, { bow: s === 'give' ? 10 : -6, armL: [60, 10, 70, -20], armR: [60, -10, 70, -20], head: [0, -6, 0] })
        at(ostap, LANE_X + 0.8, DOOR.z - 0.2, -100, s === 'slap' ? { armR: [140, -30, 20, 0], armL: HIP, bow: 6 } : { armL: HIP, armR: [70, -10, 40, -10] })
        if (s === 'lane') {
          at(ipp, DOOR.x + 0.4, DOOR.z, 90, { bow: 20, armL: [60, 10, 70, -20], armR: [60, -10, 70, -20] })
          void ipp.walkTo(ix, DOOR.z + 0.4, 1.8)
          at(ostap, DOOR.x + 1.4, DOOR.z - 0.4, 80, { armL: [60, 10, 40, 0] })
          void ostap.walkTo(LANE_X + 0.8, DOOR.z - 0.2, 2.0)
        }
        break
      }
    }
    void id
  }

  const setFire = (on: boolean) => {
    if (on === fireOn) return
    fireOn = on
    fireT = 0
    L.wagon.visible = on
    for (const tr of L.torches) tr.light.intensity = on ? 7 : 0
  }

  k.flagHooks.push((f: Flags) => {
    setPlay(f.play ?? '')
    const eg = f.stepan === 'eggs'
    if (eg !== stepanEggs) {
      stepanEggs = eg
      if (eg) stepan.set({ armL: [60, 10, 70, -20], armR: [100, -10, 120, -30], head: [0, 14, 0] })
      else stepan.set({ armL: [180, 10, 0, 0], armR: [180, -10, 0, 0], head: [0, 0, 0] })
    }
    H.eggs.visible = f.play === 'on' && eg
    setPair(f.pair ?? '')
    setChair(f.chair ?? '')
    setFire(f.fire === 'pass')
    const match = f.match === '1'
    ;(f.pair === 'props' || f.pair === 'tools' ? matchI : matchO).add(matchStick)
    matchStick.visible = match
    B.matchLight.intensity = match ? 6 : 0
    B.pressG.visible = f.press !== 'fallen'
    B.wreck.visible = f.press === 'fallen'
    H.rain.visible = f.rain === '1'
    const umb = f.umbrella === 'fly'
    if (umb && umbT < 0) umbT = 0
    if (!umb) umbT = -1
    loftUmb.visible = !umb && (f.pair === 'props' || f.pair === 'tools' || f.chair === 'props' || f.chair === 'jump')
    flyUmb.visible = umb
    B.glass.visible = !umb
    shieldsDown = f.pair === 'quake' || f.pair === 'rise'
    B.shields.rotation.x = shieldsDown ? 1.36 : 0
    laneFolk.forEach((d, i) => {
      d.root.visible = f.pair === 'slap' || f.pair === 'give'
      at(d, LANE_X + (i ? 1.2 : -1.0), DOOR.z - 7 - i * 1.6, 0, { armL: ARMS.chest, armR: ARMS.chest, head: [0, -10, 0] })
    })
  })

  // первый удар: всё ходит ходуном
  k.fx('quake', 3.2, (p) => {
    const a = Math.sin(Math.min(1, p * 1.3) * Math.PI) * 0.16
    k.root.position.set(Math.sin(p * 110) * a, Math.sin(p * 80) * a * 0.5, Math.cos(p * 95) * a)
    if (p >= 1) k.root.position.set(0, 0, 0)
  })
  // стёкла вылетают — осколки наружу, к морю
  k.fx('glass', 1.8, (p) => {
    B.shards.forEach((s, i) => {
      const q = clamp(p * 1.3 - i * 0.02, 0, 1)
      s.position.set(WIN.x + Math.cos(i * 2.1) * (0.2 + q * 1.4), WIN.y + 0.7 + Math.sin(i * 1.7) * 0.4 + q * 0.6 - q * q * 2.4, S.z0 - q * 3 - (i % 3) * 0.3)
      s.rotation.set(q * 9 + i, q * 6, 0)
      s.visible = q > 0 && q < 1
    })
  })
  // с крыши валится черепица
  k.fx('tiles', 2.4, (p) => {
    B.tiles.forEach((tl, i) => {
      const q = clamp(p * 1.5 - (i % 8) * 0.06, 0, 1)
      tl.position.set(S.x1 + 0.4 + (i % 4) * 0.5, S.h - 0.4 - q * q * (S.h - 0.4), DOOR.z - 3 + (i % 8) * 0.8)
      tl.rotation.set(q * 7 + i, q * 3, q * 4)
    })
  })
  // земля тошно шатается
  k.fx('lurch', 2.6, (p) => {
    const a = Math.sin(p * Math.PI) * 0.1
    k.root.rotation.z = Math.sin(p * 18) * a * 0.15
    k.root.position.x = Math.sin(p * 40) * a
    if (p >= 1) {
      k.root.rotation.z = 0
      k.root.position.x = 0
    }
  })

  const hp = new THREE.Vector3()
  const up = new THREE.Vector3()
  const follow = (view: View3D, d: Doll, w = 1.5, h = 1.15) => {
    d.head.getWorldPosition(hp)
    view.at = [hp.x, hp.y - 0.12, hp.z]
    view.w = w
    view.h = h
    let a = d.v.turn ?? 0
    while (a > 180) a -= 360
    while (a < -180) a += 360
    // в разрезе закулисья камера не заходит за боковые стены
    const inside = hp.x > S.x0 - 0.5 && hp.x < S.x1 && hp.z < S.z1
    const m = inside ? 22 : 60
    view.yaw = Math.max(-m, Math.min(m, a * 0.55))
    view.pitch = 6
  }
  k.anim((t, dt) => {
    // Агафья Тихоновна бежит по проволоке туда и обратно
    if (playSt === 'on') {
      const q = (Math.sin(t * 0.25) + 1) / 2
      const x = WIRE_A[0]
      const y = WIRE_A[1] + (WIRE_B[1] - WIRE_A[1]) * q
      const z = WIRE_A[2] + (WIRE_B[2] - WIRE_A[2]) * q
      agafya.root.position.set(x, y - 0.02, z)
      agafya.v.turn = Math.cos(t * 0.25) > 0 ? 180 : 0
      agafya.v.lean = Math.sin(t * 3.1) * 8
      views.agafya.at = [x, y + 1.0, z]
      // кадр и метка — на куполе зонтика (середина купола — на 0.75 м вверх по древку)
      up.set(0, 0.75, 0)
      agUmb.localToWorld(up)
      views.umbrella.at = [up.x, up.y, up.z]
      const hu = yaltatheatre3d.hotspots.umbrella
      hu[0] = up.x
      hu[1] = up.y + 0.25
      hu[2] = up.z
      // Степан на руках «чуть не падал»: качается; или — уписывает яичницу
      if (stepanEggs) {
        stepan.root.rotation.set(0, 0, 0)
        stepan.root.position.set(XH - 1.4, STAGE_Y, RAMP_Z - 1.8)
        stepan.v.armR0 = 100 + Math.max(0, Math.sin(t * 5)) * 40
      } else {
        stepan.root.rotation.set(0, 0, Math.PI + Math.sin(t * 2.3) * 0.12)
        stepan.root.position.set(XH - 1.4, STAGE_Y + STEPAN.h * 0.98, RAMP_Z - 1.8)
      }
      // публика обмахивается
      pub.forEach((d, i) => {
        if (i % 2) d.v.armR1 = -30 + Math.sin(t * 7 + i) * 25
      })
      band.forEach((d, i) => (d.v.bow = Math.sin(t * 4 + i) * 6))
    } else {
      stepan.root.rotation.set(0, 0, 0)
    }
    // стул скакнул в сторону — и провалился сквозь пол
    if (chairSt === 'jump' || chairSt === 'fall') {
      chairT += dt
      if (chairSt === 'jump') {
        const q = smooth(0, 0.6, chairT)
        chair.group.position.set(LOFT_CHAIR[0] + q * 0.9, LOFT_Y + Math.sin(q * Math.PI) * 0.4, LOFT_CHAIR[1] + q * 1.0)
        chair.group.rotation.z = q * 0.5
      } else {
        // провалился сквозь пол — и лёг на спину внизу, у двери в переулок (там его потом и найдут)
        const q = clamp(chairT / 1.0, 0, 1)
        const x0 = LOFT_CHAIR[0] + 0.9
        const z0 = LOFT_CHAIR[1] + 1.0
        chair.group.position.set(x0 + (DOORCHAIR[0] - x0) * q, LOFT_Y - q * q * (LOFT_Y - 0.46), z0 + (DOORCHAIR[1] - z0) * q)
        chair.group.rotation.set((-Math.PI / 2) * q, 0, 0.5 - 0.1 * q)
      }
    }
    // зонтик вылетает в окно к морю, кувыркаясь
    if (umbT >= 0) {
      umbT += dt
      const q = clamp(umbT / 3, 0, 1)
      flyUmb.position.set(WIN.x + Math.sin(q * 5) * 1.2, WIN.y + 0.6 + q * 4 - q * q * 3, S.z0 - q * 14)
      flyUmb.rotation.set(q * 10, q * 6, q * 3)
      flyUmb.visible = q < 1
    }
    // огонёк спички дрожит
    if (B.matchLight.intensity > 0) {
      B.matchLight.intensity = 6 + Math.sin(t * 23) * 1.0 + Math.sin(t * 37) * 0.6
      B.flame.scale.setScalar(0.1 + Math.sin(t * 29) * 0.015)
    }
    // пожарный обоз мчится по переулку с факелами
    if (fireOn) {
      fireT += dt
      const z = -30 + fireT * 9
      L.wagon.position.set(LANE_X + 0.6, 0, z)
      L.torches.forEach((tr, i) => {
        tr.sprite.scale.setScalar(0.55 + Math.sin(t * 17 + i) * 0.1)
        tr.light.intensity = fireOn ? 6 + Math.sin(t * 19 + i * 2) * 1.6 : 0
      })
      views.fire.at = [LANE_X, 1.8, clamp(z, -20, 4)]
      if (z > 30) L.wagon.visible = false
    }
    // дождь
    if (H.rain.visible) {
      H.rain.position.y = -((t * 9) % 6)
    }
    // говорящие
    if (ostap.root.visible) follow(views.ostap, ostap)
    if (ipp.root.visible) follow(views.ipp, ipp)
  })
  void laneFolk
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  // «К восьми часам вечера… От жары не было спасенья»
  evening: {
    sky: ['#4e6482', '#c4b29c', '#f0c690'],
    sun: { dir: [0.6, 0.3, 0.6], color: '#ffcc96', power: 1.6 },
    hemi: { sky: '#c0b0a0', ground: '#4a3a2c', power: 1.0 },
    fog: { color: '#c8b8a0', density: 0.002 },
    exposure: 1.3,
    sat: 0.5,
    lit: true,
    vignette: 0.5,
  },
  // ночь землетрясения: «чиркая спичками»
  night: {
    sky: ['#03050a', '#0a1018', '#141c24'],
    sun: { dir: [-0.4, 0.6, 0.6], color: '#8aa0bc', power: 0.45 },
    hemi: { sky: '#3a4660', ground: '#141210', power: 0.95 },
    fog: { color: '#0a0e14', density: 0.005 },
    exposure: 2.0,
    sat: 0.42,
    lit: false,
    ink: '#060506',
    paper: '#e2d6c6',
    vignette: 0.66,
  },
}

const views: Record<string, View3D> = {
  // H. зал и сцена
  wide: { at: [XH, 3.4, -2], w: 18, h: 11, pitch: 6 },
  // пустой зал — из глубины партера на сцену (со сцены камера ушла бы за задник)
  hall: { at: [XH, 1.6, 1], w: 14, h: 8.4, yaw: 14, pitch: 10 },
  stage: { at: [XH, 3.0, RAMP_Z - 3], w: 14, h: 8, pitch: 4 },
  stepan: { at: [XH - 1.4, STAGE_Y + 1.0, RAMP_Z - 1.8], w: 3.2, h: 2.4, yaw: 14, pitch: 4 },
  agafya: { at: [WIRE_A[0], 5.6, 4], w: 3.6, h: 2.8, yaw: 20, pitch: -4 },
  wire: { at: [XH + 1.5, 4.4, 2], w: 13, h: 8, yaw: 32, pitch: -2 },
  umbrella: { at: [WIRE_A[0] + 0.2, 6.6, 4], w: 1.6, h: 1.3, yaw: 50, pitch: 4 },
  public: { at: [XH, 1.0, RAMP_Z + 6], w: 9, h: 5.4, yaw: 180, pitch: 10 },
  eggs: { at: [XH - 1.4, STAGE_Y + 0.6, RAMP_Z - 1.8], w: 2.2, h: 1.6, yaw: 10, pitch: 6 },
  chairs: { at: [CHAIRS_AT[0] + 0.5, STAGE_Y + 0.6, CHAIRS_AT[1]], w: 4.2, h: 2.6, yaw: -8, pitch: 10 },
  box: { at: [BOX[0] + 0.8, BOX[1] + 0.8, BOX[2]], w: 4.4, h: 3, yaw: 40, pitch: 4 },
  empty: { at: [XH - 1, 3.0, -1], w: 18, h: 10.4, yaw: 20, pitch: 8 },
  rain: { at: [LANE_X, 2.4, -4], w: 8, h: 6, yaw: 0, pitch: 4 },
  // S. закулисье и бутафорская
  back: { at: [XS - 1, 3.6, -3], w: 15, h: 9.4, pitch: 4 },
  sneak: { at: [PRESS_AT[0] - 1.8, 1.2, -2.4], w: 6.4, h: 4, pitch: 6 },
  press: { at: [PRESS_AT[0], 1.1, PRESS_AT[1]], w: 3.2, h: 2.4, yaw: -10, pitch: 8 },
  stairs: { at: [LOFT_X0 - 2.4, 2.6, S.z0 + 1.0], w: 7.4, h: 5.4, pitch: 4 },
  props: { at: [LOFT_CHAIR[0] - 0.6, LOFT_Y + 1.0, LOFT_CHAIR[1] + 0.8], w: 4.2, h: 2.8, yaw: -6, pitch: 6 },
  find: { at: [LOFT_CHAIR[0] - 0.5, LOFT_Y + 0.6, LOFT_CHAIR[1] - 0.2], w: 2.2, h: 1.6, yaw: 6, pitch: 10 },
  window: { at: [WIN.x, WIN.y + 0.6, S.z0 + 0.4], w: 4, h: 3, yaw: -8, pitch: 4 },
  // «Мама! — крикнул Ипполит Матвеевич, отлетая к стене»: Киса у стены, Остап под щитами
  wall: { at: [LOFT_X0 + 1.4, LOFT_Y + 1.0, S.z0 + 1.6], w: 4.2, h: 2.8, yaw: 24, pitch: 10 },
  floor: { at: [LOFT_CHAIR[0] - 0.4, LOFT_Y + 0.4, LOFT_CHAIR[1] + 1.8], w: 4, h: 2.6, yaw: 6, pitch: 22 },
  hole: { at: [DOORCHAIR[0] - 0.6, 2.4, LOFT_CHAIR[1] + 1.1], w: 4.4, h: 5.4, yaw: -16, pitch: 4 },
  door: { at: [DOORCHAIR[0] - 0.4, 1.0, DOORCHAIR[1] - 0.4], w: 4.4, h: 3, yaw: -14, pitch: 8 },
  doorchair: { at: [DOORCHAIR[0], 0.5, DOORCHAIR[1]], w: 1.8, h: 1.3, yaw: -20, pitch: 22 },
  // L. переулок
  lane: { at: [LANE_X, 2.0, -3], w: 10, h: 7, yaw: 4, pitch: 6 },
  // вдоль переулка: свес крыши слева, черепица летит на то место, где только что были концессионеры
  tiles: { at: [S.x1 + 1.0, 3.4, DOOR.z], w: 6, h: 7.6, yaw: 8, pitch: 4 },
  fire: { at: [LANE_X, 1.8, -4], w: 9, h: 6, yaw: 6, pitch: 6 },
  slap: { at: [LANE_X + 0.2, 1.5, DOOR.z + 0.1], w: 3.6, h: 2.6, yaw: 10, pitch: 6 },
  give: { at: [LANE_X, 1.4, DOOR.z + 0.2], w: 4, h: 2.8, yaw: -10, pitch: 6 },
  // говорящие — за куклой
  ostap: { at: [XH, 1.8, 0], w: 1.5, h: 1.15 },
  ipp: { at: [XH, 1.7, 0], w: 1.5, h: 1.15 },
}

export const yaltatheatre3d: Scene3D = {
  id: 'yaltatheatre',
  title: 'Летний театр в Ялте',
  fov: 30,
  shadow: { center: [XH, 2, -3], size: 14 },
  shadowFollow: true,
  cast: [OSTAP_GREY, IPPOLIT_WHITE, AGAFYA_STAGE, STEPAN, PODKOLESIN, KOCHKAREV, FEKLA, ZVUK[0], ZVUK[1], KURORT_M[0], KURORT_W[0], KURORT_M[2], BRICK_GIRLS[0], KURORT_W[2], NIGHT_FOLK[0], NIGHT_FOLK[1], FIREMAN],
  beasts: [CAB_HORSE, CAB_HORSE_GREY],
  defaultTime: 'evening',
  times,
  liveViews: true,
  build(k) {
    const H = hall(k)
    const B = backstage(k)
    const L = lane(k)
    people(k, yaltatheatre3d.views, H, B, L)
    k.timed.push((time) => {
      const eve = time === 'evening'
      H.stageLight.intensity = eve ? 16 : 0
      for (const l of H.hallLights) l.intensity = eve ? 8 : 0
      for (const m of H.windows) m.material = eve ? k.glow('#e8c890') : k.glow('#0c1218')
      B.doorLight.intensity = eve ? 0 : 2.4
    })
    void PAPER
    void signTex
    void speckle
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(yaltatheatre3d.hotspots)) k.ball(0.05, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
  },
  views,
  hotspots: {
    umbrella: [WIRE_A[0] + 0.2, 6.6, 4],
    chairs: [CHAIRS_AT[0], STAGE_Y + 0.8, CHAIRS_AT[1]],
    press: [PRESS_AT[0], 1.6, PRESS_AT[1]],
    find: [LOFT_CHAIR[0] - 0.3, LOFT_Y + 0.6, LOFT_CHAIR[1]],
  },
}
