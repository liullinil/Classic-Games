// Владикавказ и дорога к нему — в объёме (глава XXXVIII «Под облаками»).
// «В Беслане Остапа, ехавшего без билета, согнали с поезда, и великий комбинатор дерзко бежал за поездом версты
// три, грозя ни в чем не виновному Ипполиту Матвеевичу кулаком. После этого Остапу удалось вскочить на ступеньку
// медленно подтягивающегося к Кавказскому хребту поезда»; «Был четвертый час утра. Горные вершины осветились
// темно-розовым солнечным светом»; «У владикавказского вокзала приезжающих ждал большой открытый автобус
// Закавтопромторга, и ласковые люди говорили»; «Подвезенный автобусом к конторе Закавтопромторга… он любовался
// опоясанной облаком Столовой горой»; «Кавказский хребет был настолько высок и виден, что брать за его показ деньги
// не представлялось возможным»; «Что же касается Терека, то протекал он мимо «Трека», за вход в который деньги
// взимал город без помощи Остапа».
//
// Четыре участка вдоль X, зритель всюду смотрит из +Z в −Z; надо всем — Кавказский хребет (снега розовеют на
// рассвете), над конторой — Столовая гора с поясом облака.
//   A. Беслан (x ≈ −230): равнина, путь вдоль X, станционный домик «БЕСЛАН» с платформой; поезд (паровоз и два
//      вагона) идёт в +X. Мир едет, поезд стоит: поле, шпалы, столбы и деревья сдвигаются (повторяются с периодом),
//      станция уезжает влево — так поезд может идти сколько угодно.
//   B. Вокзал (x ≈ 0): охристое здание «ВЛАДИКАВКАЗ», площадь; открытый автобус «ЗАКАВТОПРОМТОРГ», шофёр, двое
//      «ласковых людей», приезжие.
//   C. Контора (x ≈ 44): двухэтажный дом с вывеской «ЗАКАВТОПРОМТОРГ», плакат «ВЛАДИКАВКАЗ — ТИФЛИС»; за ним —
//      Столовая гора, «опоясанная облаком».
//   D. Набережная Терека (x ≈ 92): Терек течёт с гор к зрителю (вдоль Z); слева — улица с парапетом, справа, за
//      мостиком, — ограда сада с аркой «ТРЕК» и кассой.
//
// Время: night (Беслан, до рассвета) · dawn («четвертый час утра», розовые вершины) · morning · day · evening.
// Флаги:
//   rail = stop (поезд стоит у станции, проводник ссаживает Остапа; Киса — у окна) | run (поезд идёт, Остап бежит
//          следом, грозя кулаком; Киса — на задней площадке) | step (Остап на ступеньке, смотрит на горы)
//   bus  = wait (автобус у вокзала, агенты зовут) | go (везёт концессионеров к конторе) | office (стоит у конторы)
//   pair = arrive | kisa | bus (B) · office | gaze | away (C) · town | tickets | beg | decide (D)
//   crowd = 1 — приезжие у вокзала; горожане на набережной (D)
// Виды: A — beslan, run, step, panorama, peaks · B — wide, station, bus, zakavto, pair, busgo · C — office, gaze,
//   table, away · D — town, ridge, tickets, trek, beg, decide; говорящие ostap, ipp, zakavto — за куклой (liveViews).
// (Разработка: ?hotdbg — красные бусины на местах меток.)

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Arm, type Doll, type DollLook, type Pose } from '../../../src/stage3d/doll'
import type { Flags, Kit, V3 } from '../../../src/stage3d/kit'
import { canvasTex, signTex, speckle, stains } from '../../../src/stage3d/textures'
import { CONDUCTOR } from './cast/ch04'
import { IPP_BEGGAR, IPP_BEGGAR_HAT, KURORT_M, KURORT_W, OSTAP_DUSTY, TOURISTS } from './cast/ch36'
import { DRIVER, TOWNSFOLK, ZAKAVTO } from './cast/ch38'
import { cloud, fbm, ridge, ridgeGlow, ridgeTex, rockTex, torrent, type Ridge, type Torrent } from './parts/caucasus'
import { CHAR_SEAT, charabanc, rollCharabanc, shakeCharabanc } from './parts/charabanc'
import { CAR_FLOOR, CAR_HALF, CAR_PITCH, CAR_STEPS, carriage, locomotive, rollCar, rollLoco, track } from './parts/rail'
import { acacia, bench, bush, feltHat, grassTex, gravelTex, lampPost, poplar, puffs, roundTree } from './parts/summer'
import { Cue, inHand, stoneHouse } from './parts/town'

const INK = '#1c1915'
const RED = '#c8321f'
const PAPER = '#efe6d0'
const D2R = Math.PI / 180

// ───────────── участки ─────────────

const XA = -230
const XB = 0
const XC = 44
const XD = 92
/** A: последний вагон — серединой в XA; паровоз впереди (+X). */
const CAR2 = XA
const CAR1 = XA + CAR_PITCH
const LOCO = CAR1 + 6.95 + 0.3 + 11.4
/** Задняя площадка последнего вагона и подножка у неё. */
const REAR = CAR2 - 6.56
const STEP: V3 = [CAR2 + CAR_STEPS[0] + 0.05, CAR_FLOOR - 0.3, CAR_HALF + 0.17]
/** Станция Беслан (при S = 0): домик за платформой — левее хвоста поезда, чтобы его не заслонял вагон. */
const BES = { x: XA - 6.56 - 9, z: -7.6 }
/** B: фасад вокзала, автобус. */
const FAC_Z = -9
const BUS_B: [number, number] = [XB + 0.5, -2.8]
/** C: контора; автобус останавливается перед ней. */
const BUS_C: [number, number] = [XC - 1.5, -2.8]
/** Где концессионеры любуются Столовой горой: в просвете между вокзалом и конторой. */
const GAZE: [number, number] = [XC - 17, -1.6]
/** Столовая гора. */
const TABLE = { x: XC + 14, z: -340, w: 170, d: 90, h: 60 }
/** D: улица вдоль Терека (по Z), парапет, река, мостик, арка «ТРЕК». */
const PARA_X = XD + 3.8
const RIVER = { x: XD + 10.5, w: 12, y: -2.8 }
const TREK: [number, number] = [XD + 19.2, -12]
const IPP_D: [number, number] = [XD + 2.9, -2.4]

const STAND: Pose = { legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], sit: false, lean: 0, twist: 0, bow: 0, head: [0, 0, 0], armL: ARMS.down, armR: ARMS.down }
const SITP = (seat: number, more: Pose = {}): Pose => ({ ...STAND, sit: true, seat, armL: ARMS.lap, armR: ARMS.lap, ...more })
const HIP: Arm = [-15, 45, 100, -90]
const POINT: Arm = [96, -12, 8, 0]
const FIST: Arm = [126, -18, 74, 0]
const CALL: Arm = [70, 30, 30, 0]
const BEGHAT: Arm = [34, 10, 84, -50]

// ───────────── фактуры ─────────────

/** Стерня и выгоревшая трава Осетинской равнины, межи (бесшовно). */
function plainTex(): THREE.CanvasTexture {
  return canvasTex('vlk-plain', 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#8a8058'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 30; i++) {
      const x = rnd() * w
      const y = rnd() * h
      const r = 30 + rnd() * 120
      for (const dx of [-w, 0, w])
        for (const dy of [-h, 0, h]) {
          const g = ctx.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, r)
          const c = rnd() < 0.5 ? '70,84,44' : '160,146,96'
          g.addColorStop(0, `rgba(${c},0.35)`)
          g.addColorStop(1, `rgba(${c},0)`)
          ctx.fillStyle = g
          ctx.fillRect(x + dx - r, y + dy - r, r * 2, r * 2)
        }
    }
    // рядки стерни и межи — поперёк хода поезда не видны, вдоль — штрихами
    for (let y = 0; y < h; y += 6) {
      ctx.strokeStyle = `rgba(${rnd() < 0.5 ? '60,54,36' : '176,164,120'},${0.12 + rnd() * 0.12})`
      ctx.lineWidth = 1.5
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.lineTo(w, y + (rnd() - 0.5) * 3)
      ctx.stroke()
    }
    speckle(ctx, w, h, rnd, 5000, 0.12, 2)
  })
}

/** Укатанная пыльная дорога. */
function roadTex(): THREE.CanvasTexture {
  return canvasTex('vlk-road', 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#a69a7e'
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 24, 0.18, 0.4)
    for (const y of [0.28, 0.72]) {
      ctx.fillStyle = 'rgba(70,60,46,0.14)'
      ctx.fillRect(0, h * y - 16, w, 32)
    }
    for (let i = 0; i < 5000; i++) {
      const v = 0.82 + rnd() * 0.34
      ctx.fillStyle = `rgba(${Math.round(160 * v)},${Math.round(148 * v)},${Math.round(122 * v)},0.6)`
      ctx.fillRect(rnd() * w, rnd() * h, 2 + rnd() * 2, 2 + rnd() * 2)
    }
  })
}

function posterTex(): THREE.CanvasTexture {
  return canvasTex('vlk-poster', 384, 560, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#efe6d0'
    ctx.fillRect(0, 0, w, h)
    const sans = "'Oswald Variable', 'Oswald', 'Arial Narrow', sans-serif"
    const serif = "'Old Standard TT', Georgia, serif"
    ctx.textAlign = 'center'
    ctx.fillStyle = RED
    ctx.fillRect(24, 24, w - 48, 92)
    ctx.fillStyle = PAPER
    ctx.font = `700 40px ${sans}`
    ctx.fillText('ВОЕННО-ГРУЗИНСКАЯ', w / 2, 66)
    ctx.fillText('ДОРОГА', w / 2, 106)
    ctx.fillStyle = INK
    ctx.font = `700 46px ${sans}`
    ctx.fillText('ВЛАДИКАВКАЗ', w / 2, 190)
    ctx.font = `400 40px ${serif}`
    ctx.fillText('—', w / 2, 232)
    ctx.font = `700 46px ${sans}`
    ctx.fillText('ТИФЛИС', w / 2, 284)
    // горы и автомобиль — схемой
    ctx.fillStyle = '#4a4a50'
    ctx.beginPath()
    ctx.moveTo(30, 430)
    ctx.lineTo(110, 340)
    ctx.lineTo(160, 390)
    ctx.lineTo(230, 310)
    ctx.lineTo(300, 380)
    ctx.lineTo(354, 350)
    ctx.lineTo(354, 430)
    ctx.closePath()
    ctx.fill()
    ctx.fillStyle = '#f2f2ee'
    ctx.beginPath()
    ctx.moveTo(210, 333)
    ctx.lineTo(230, 310)
    ctx.lineTo(252, 335)
    ctx.closePath()
    ctx.fill()
    ctx.fillStyle = INK
    ctx.font = `600 30px ${sans}`
    ctx.fillText('ЗАПИСЬ НА МЕСТА', w / 2, 490)
    ctx.fillRect(40, 520, w - 80, 4)
    stains(ctx, w, h, rnd, 6, 0.12, 0.6)
    speckle(ctx, w, h, rnd, 700, 0.05)
  })
}

// ───────────── хребет, Столовая гора, предгорья ─────────────

interface Backdrop {
  main: Ridge
  hills: Ridge
  table: Ridge
  belt: THREE.Group
}

/** Бока Столовой горы: внизу лес, выше — серые скалы с горизонтальными пластами и промоинами, сверху — светлый
 *  карниз «столешницы». v — доля высоты, u — вдоль горы. */
function mesaTex(): THREE.CanvasTexture {
  return canvasTex('vlk-mesa', 512, 512, (ctx, w, h, rnd) => {
    const g = ctx.createLinearGradient(0, h, 0, 0)
    g.addColorStop(0, '#46523a')
    g.addColorStop(0.3, '#55603e')
    g.addColorStop(0.4, '#6a6656')
    g.addColorStop(0.85, '#7a756a')
    g.addColorStop(0.93, '#8e887a')
    g.addColorStop(1, '#a29c8c')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    // лес у подножья: тёмные купы
    for (let i = 0; i < 900; i++) {
      const y = h * (1 - rnd() * 0.38)
      ctx.fillStyle = `rgba(${rnd() < 0.6 ? '34,44,26' : '86,98,60'},${0.25 + rnd() * 0.3})`
      ctx.beginPath()
      ctx.ellipse(rnd() * w, y, 3 + rnd() * 6, 2 + rnd() * 4, 0, 0, Math.PI * 2)
      ctx.fill()
    }
    // горизонтальные пласты скал
    for (let i = 0; i < 16; i++) {
      const y0 = h * (1 - (0.42 + rnd() * 0.5))
      ctx.strokeStyle = `rgba(${rnd() < 0.6 ? '40,38,34' : '170,164,150'},${0.18 + rnd() * 0.25})`
      ctx.lineWidth = 1 + rnd() * 4
      ctx.beginPath()
      ctx.moveTo(0, y0)
      for (let x = 0; x <= w; x += 16) ctx.lineTo(x, y0 + Math.sin(x * 0.04 + i) * 3 + (rnd() - 0.5) * 2)
      ctx.stroke()
    }
    // промоины: тёмные клинья сверху вниз (бесшовно по горизонтали)
    for (let i = 0; i < 9; i++) {
      const x = rnd() * w
      const y0 = h * (0.08 + rnd() * 0.25)
      const len = h * (0.15 + rnd() * 0.4)
      const wd = 3 + rnd() * 14
      ctx.fillStyle = `rgba(30,30,28,${0.25 + rnd() * 0.25})`
      for (const dx of [-w, 0, w]) {
        ctx.beginPath()
        ctx.moveTo(x + dx - wd, y0)
        ctx.lineTo(x + dx + wd, y0)
        ctx.lineTo(x + dx + (rnd() - 0.5) * 6, y0 + len)
        ctx.closePath()
        ctx.fill()
      }
    }
    speckle(ctx, w, h, rnd, 5000, 0.1)
  })
}

/** Столовая гора: плоская вершина, крутые бока в промоинах. Поле высот на прямоугольнике w×d. */
function mesa(k: Kit): Ridge {
  const { x, z, w, d, h } = TABLE
  const geo = new THREE.PlaneGeometry(w, d, 110, 44)
  geo.rotateX(-Math.PI / 2)
  const pos = geo.attributes.position as THREE.BufferAttribute
  const uv = geo.attributes.uv as THREE.BufferAttribute
  for (let i = 0; i < pos.count; i++) {
    const px = pos.getX(i)
    const pz = pos.getZ(i)
    const nx = (px / w) * 2
    const nz = (pz / d) * 2
    // сверху — «стол»; бока — крутые, изрезанные промоинами; у подножья — лесистые отроги
    const r = Math.pow(Math.pow(Math.abs(nx * 1.04), 4) + Math.pow(Math.abs(nz * 1.2), 4), 0.25)
    const gully = (fbm(px / 9, 3.3, 5) - 0.5) * 0.18
    const top = 1 - Math.min(1, Math.max(0, (r - 0.62 + gully) / 0.34))
    const sm = top * top * (3 - 2 * top)
    const foot = Math.max(0, 1 - Math.max(0, r - 0.6) / 0.4) * 0.22 * (0.6 + fbm(px / 16, pz / 16, 2))
    const y = h * Math.max(foot, sm * (0.97 + 0.03 * Math.sin(px * 0.03)))
    pos.setY(i, Math.max(0, y))
    uv.setXY(i, px / 40, Math.min(0.999, Math.max(0.001, y / h)))
  }
  geo.computeVertexNormals()
  const map = mesaTex().clone()
  map.wrapS = THREE.RepeatWrapping
  map.wrapT = THREE.ClampToEdgeWrapping
  map.needsUpdate = true
  const mat = new THREE.MeshStandardMaterial({ map, emissiveMap: map, emissive: new THREE.Color('#000000'), roughness: 1 })
  const mesh = new THREE.Mesh(geo, mat)
  mesh.position.set(x, 0, z)
  k.root.add(mesh)
  return { mesh, mat }
}

function backdrop(k: Kit): Backdrop {
  // Главный хребет: снега и пики поднимаются над всем городом; самый высокий (Казбек) — правее конторы,
  // ещё один — за Бесланом
  const main = ridge(k, { x: -40, z: -470, w: 1300, d: 160, h: 112, peaks: 10, seed: 3, tex: ridgeTex('main', { rock: '#4a4a50', snow: 0.46 }), tile: 110, tops: [[0.15, 0.62, 0.03], [-0.16, 0.38, 0.04], [0.31, 0.3, 0.05]] })
  // зелёные предгорья
  const hills = ridge(k, { x: -40, z: -262, w: 1200, d: 90, h: 34, peaks: 16, seed: 11, tex: ridgeTex('hills', { rock: '#5a5c4a', snow: 0.999, grass: 0.75, tongues: 0 }), tile: 60 })
  const table = mesa(k)
  // облако опоясывает Столовую гору: длинная полоса мягких пятен вдоль её передней стороны
  const belt = k.group(TABLE.x, TABLE.h * 0.5, TABLE.z + TABLE.d * 0.5 + 6)
  for (let i = 0; i < 6; i++) {
    const t = i / 5 - 0.5
    cloud(k, t * TABLE.w * 1.02, Math.sin(i * 1.7) * 2, -Math.abs(t) * TABLE.d * 0.35, 54, 9, { n: 7, opacity: 0.7, seed: i + 3, parent: belt })
  }
  // дальняя земля — ниже русла Терека (ближняя земля — плоскостями участков)
  k.plane(1500, 560, k.mat('#6e7048', { rough: 1 }), -40, -3.4, -200, { rx: -90, receive: true })
  return { main, hills, table, belt }
}

// ───────────── A. Беслан: равнина, путь, станция, поезд ─────────────

interface Rail {
  S: number
  v: number
  vTo: number
  fieldMap: THREE.Texture
  pathMap: THREE.Texture
  track: THREE.Group
  poles: THREE.Group
  trees: THREE.Group
  station: THREE.Group
  loco: ReturnType<typeof locomotive>
  cars: ReturnType<typeof carriage>[]
  smoke: THREE.Sprite[]
}

const POLE_P = 45
const TREE_P = 96

function railway(k: Kit): Rail {
  // поле — одна плоскость, фактура едет
  const fieldMap = plainTex().clone()
  fieldMap.wrapS = fieldMap.wrapT = THREE.RepeatWrapping
  fieldMap.repeat.set(360 / 18, 260 / 18)
  fieldMap.needsUpdate = true
  k.plane(360, 260, k.mat('#ffffff', { map: fieldMap, rough: 1 }), XA, 0, -110, { rx: -90, receive: true })
  // тропа вдоль пути — по ней бежит Остап
  const pathMap = roadTex().clone()
  pathMap.wrapS = pathMap.wrapT = THREE.RepeatWrapping
  pathMap.repeat.set(160 / 5, 1)
  pathMap.needsUpdate = true
  k.plane(160, 2.6, k.mat('#ffffff', { map: pathMap, rough: 1 }), XA, 0.012, 2.9, { rx: -90, receive: true })
  // путь: шпалы через 0,62 м — сдвиг на остаток от деления не виден
  const trk = track(k, XA - 80, XA + 80, 0, 0.36)
  // телеграфная линия за путём — столбы через 45 м
  const poles = k.group(0, 0, 0)
  const wood = k.mat('#3b3129', { rough: 1 })
  const iso = k.mat('#d8d2c2', { rough: 0.4 })
  const wireM = new THREE.LineBasicMaterial({ color: 0x241d18 })
  for (let i = -4; i <= 4; i++) {
    const px = XA + i * POLE_P
    k.cyl(0.09, 0.12, 7, wood, px, 0, -5.5, { parent: poles })
    k.box(0.1, 0.1, 1.4, wood, px, 6.3, -5.5, { parent: poles })
    for (const dz of [-0.6, 0.6]) k.cyl(0.03, 0.04, 0.12, iso, px, 6.4, -5.5 + dz, { parent: poles, cast: false })
    if (i < 4)
      for (const dz of [-0.6, 0.6]) {
        const pts: THREE.Vector3[] = []
        for (let j = 0; j <= 12; j++) {
          const t = j / 12
          pts.push(new THREE.Vector3(px + t * POLE_P, 6.5 - Math.sin(t * Math.PI) * 0.7, -5.5 + dz))
        }
        poles.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), wireM))
      }
  }
  k.bake(poles)
  // деревья и кусты вдоль полотна — повторяются через 96 м
  const trees = k.group(0, 0, 0)
  for (let i = -2; i <= 2; i++) {
    const bx = XA + i * TREE_P
    acacia(k, bx + 12, -14, 6.5, { seed: 61, parent: trees, noBake: true })
    poplar(k, bx + 40, -22, 14, { seed: 62, parent: trees, noBake: true })
    poplar(k, bx + 44, -24, 13, { seed: 63, parent: trees, noBake: true })
    bush(k, bx + 70, -9, 1.4, { seed: 64, parent: trees, noBake: true })
    roundTree(k, bx + 82, -30, 9, { seed: 65, parent: trees, noBake: true })
  }
  k.bake(trees)
  // станция Беслан: белый домик под железной крышей, низкая платформа, колокол, доска с названием
  const station = k.group(0, 0, 0)
  {
    const wallM = k.mat('#e6dcc4', { rough: 0.85 })
    const roofM = k.mat('#6a7466', { rough: 0.6, metal: 0.2 })
    const dark = k.mat('#3a3028', { rough: 0.8 })
    k.box(20, 0.3, 4.0, k.mat('#b8ae98', { rough: 0.95 }), BES.x + 4, 0, -3.85, { parent: station })
    k.box(9, 3.6, 4.4, wallM, BES.x, 0.3, BES.z, { parent: station })
    const r1 = k.box(9.8, 0.1, 3.1, roofM, BES.x, 3.9, BES.z + 1.15, { parent: station })
    r1.rotation.x = 22 * D2R
    const r2 = k.box(9.8, 0.1, 3.1, roofM, BES.x, 3.9, BES.z - 1.15, { parent: station })
    r2.rotation.x = -22 * D2R
    for (const dx of [-3, -1.2, 1.9, 3.6]) k.box(0.9, 1.6, 0.04, k.mat('#2a3236', { rough: 0.3, metal: 0.3 }), BES.x + dx, 1.4, BES.z + 2.21, { parent: station })
    k.box(1.1, 2.4, 0.05, dark, BES.x + 0.35, 0.3, BES.z + 2.22, { parent: station })
    const name = signTex('vlk-beslan', 3.4, 0.6, [{ text: 'БЕСЛАН', size: 0.38, color: PAPER, serif: true, ls: 0.3 }], { bg: '#24325a', border: PAPER, worn: 0.25, pad: 0.06 })
    k.plane(3.0, 0.52, k.mat('#ffffff', { map: name, rough: 0.5 }), BES.x, 3.15, BES.z + 2.24, { parent: station })
    // колокол на кронштейне
    k.box(0.06, 0.06, 0.45, dark, BES.x - 1.9, 2.75, BES.z + 2.4, { parent: station })
    k.lathe([[0.02, 0], [0.1, 0.02], [0.13, 0.18], [0.08, 0.27], [0.02, 0.29]], k.mat('#c49a42', { rough: 0.3, metal: 0.85 }), BES.x - 1.9, 2.42, BES.z + 2.6, { parent: station })
    k.bake(station)
  }
  const lamp = lampPost(k, BES.x + 5.2, -2.6, { h: 3.0, light: true, power: 5 })
  station.add(lamp.g)
  // поезд: паровоз, два вагона (последний — серединой в XA)
  const loco = locomotive(k)
  loco.root.position.set(LOCO, 0.36, 0)
  const cars = [CAR1, CAR2].map((x) => {
    const c = carriage(k)
    c.root.position.set(x, 0.36, 0)
    return c
  })
  // дым из трубы: клубы уносит назад (мир едет)
  const smoke = puffs(k, 14, '#c8c4bc', 2.2, undefined, 0.55)
  return { S: 0, v: 0, vTo: 0, fieldMap, pathMap, track: trk, poles, trees, station, loco, cars, smoke }
}

// ───────────── B. вокзал ─────────────

function stationSquare(k: Kit): void {
  const g = k.group()
  // площадь и проезд, газоны
  // площадь — до парапета набережной (дальше — русло Терека), вглубь — до предгорий
  const gx0 = -50
  const gx1 = PARA_X - 0.2
  k.plane(gx1 - gx0, 290, k.texN(gravelTex('vlk-sq', '#b2a68c'), (gx1 - gx0) / 2.4, 290 / 2.4, { rough: 1 }), (gx0 + gx1) / 2, 0.004, -100, { rx: -90, receive: true, parent: g })
  k.plane(gx1 - gx0 - 8, 5.4, k.texN(roadTex(), (gx1 - gx0 - 8) / 5, 1, { rough: 1 }), (gx0 + gx1) / 2 - 4, 0.012, -2.8, { rx: -90, receive: true, parent: g })
  k.bake(g)
  // вокзал: два крыла и средний двухэтажный корпус с названием
  stoneHouse(k, { x0: XB - 15, w: 10, z: FAC_Z, floors: 1, fh: 4.4, color: '#dcc8a0', wins: [0.9, 3.3, 5.7, 8.1], key: 'vlk-st-l', winH: 2.4, depth: 8, rise: 1.4 })
  stoneHouse(k, { x0: XB - 5, w: 10, z: FAC_Z + 0.6, floors: 2, fh: 3.8, color: '#e2cfa6', wins: [0.8, 2.6, 6.6, 8.4], wins2: [0.8, 2.6, 4.48, 6.6, 8.4], door: { x: 3.8, w: 2.4, h: 3.1, color: '#3a2c20' }, key: 'vlk-st-c', depth: 9, rise: 2.0, sandrik: true })
  stoneHouse(k, { x0: XB + 5, w: 10, z: FAC_Z, floors: 1, fh: 4.4, color: '#dcc8a0', wins: [0.9, 3.3, 5.7, 8.1], key: 'vlk-st-r', winH: 2.4, depth: 8, rise: 1.4 })
  const name = signTex('vlk-name', 6.4, 0.8, [{ text: 'ВЛАДИКАВКАЗ', size: 0.5, color: PAPER, serif: true, ls: 0.22 }], { bg: '#24325a', border: PAPER, worn: 0.25, pad: 0.06 })
  k.plane(6.0, 0.72, k.mat('#ffffff', { map: name, rough: 0.5 }), XB, 4.42, FAC_Z + 0.6 + 0.07)
  // деревья, скамьи, фонари
  for (const [x, z, h, s] of [[XB - 19, -4, 7, 71], [XB + 17, -5, 6.5, 72]] as const) acacia(k, x, z, h, { seed: s })
  for (const [x, z, h, s] of [[XB - 24, -14, 15, 73], [XB + 11, -30, 16, 74]] as const) poplar(k, x, z, h, { seed: s })
  for (const x of [XB - 9, XB + 9]) lampPost(k, x, -5.6, { h: 3.4 })
}

// ───────────── C. контора Закавтопромторга ─────────────

function office(k: Kit): void {
  stoneHouse(k, { x0: XC - 10, w: 20, z: FAC_Z, floors: 2, fh: 3.6, color: '#e4d8be', wins: [1.0, 3.2, 5.4, 12.6, 14.8, 17.0], wins2: [1.0, 3.2, 5.4, 7.6, 9.8, 12.0, 14.2, 16.4], door: { x: 8.6, w: 2.8, h: 3.0, color: '#2e3a30' }, key: 'vlk-office', depth: 10, rise: 2.0, rust: true })
  const sign = signTex('vlk-zakavto', 12, 0.9, [{ text: 'ЗАКАВТОПРОМТОРГ', size: 0.56, color: PAPER, ls: 0.16 }], { bg: '#2a3a2e', border: '#c9a24a', worn: 0.3, pad: 0.06 })
  k.plane(11.4, 0.86, k.mat('#ffffff', { map: sign, rough: 0.55 }), XC, 4.05, FAC_Z + 0.1)
  const sm = signTex('vlk-kontora', 2.4, 0.42, [{ text: 'КОНТОРА', size: 0.22, color: INK, ls: 0.2 }], { bg: PAPER, border: INK, worn: 0.3, pad: 0.06 })
  k.plane(2.0, 0.36, k.mat('#ffffff', { map: sm, rough: 0.6 }), XC, 3.4, FAC_Z + 0.1)
  // плакат у двери
  const p = k.group(XC + 3.2, 1.2, FAC_Z + 0.08)
  k.box(1.3, 1.85, 0.05, k.mat('#4a3a2a', { rough: 0.7 }), 0, 0, 0, { parent: p })
  k.plane(1.16, 1.7, k.mat('#ffffff', { map: posterTex(), rough: 0.8 }), 0, 0.925, 0.03, { parent: p })
  stoneHouse(k, { x0: XC + 11, w: 9, z: FAC_Z - 1.2, floors: 1, fh: 4.0, color: '#d6c8a8', wins: [1.0, 3.6, 6.2], key: 'vlk-house-c2', depth: 8, rise: 1.6 })
  for (const [x, z, h, s] of [[XC - 12, -5.5, 6.5, 81], [XC + 12.5, -4.4, 7, 82]] as const) acacia(k, x, z, h, { seed: s })
  poplar(k, XC + 24, -15, 15, { seed: 83 })
}

// ───────────── D. набережная Терека и «Трек» ─────────────

interface River {
  terek: Torrent
}

function embankment(k: Kit): River {
  const g = k.group()
  // улица вдоль реки (по Z) — продолжает площадь; парапет
  k.plane(10, 150, k.texN(roadTex(), 2, 150 / 5, { rough: 1 }), XD - 1.2, 0.014, -45, { rx: -90, receive: true, parent: g })
  const stone = k.tex(rockTex('vlk-wall', '#8a8274'), [2, 2], { rough: 0.95 })
  k.box(0.5, 0.85, 150, stone, PARA_X, 0, -45, { parent: g })
  k.box(0.62, 0.08, 150, k.mat('#a49a88', { rough: 0.9 }), PARA_X, 0.85, -45, { parent: g })
  // стенка набережной до воды и каменистый правый берег — до самых предгорий
  k.box(0.4, 3.2, 290, stone, PARA_X + 0.45, RIVER.y - 0.3, -100, { parent: g })
  const bankR = k.tex(rockTex('vlk-bank', '#7a7466'), [3, 3], { rough: 0.95 })
  const slope = k.box(4.4, 0.4, 290, bankR, RIVER.x + RIVER.w / 2 + 1.4, RIVER.y - 0.2, -100, { parent: g })
  slope.rotation.z = 34 * D2R
  // правый берег: земля сада и дальше
  k.plane(80, 290, k.texN(grassTex('vlk-trek', '#6e7a46'), 20, 72, { rough: 1 }), RIVER.x + RIVER.w / 2 + 3 + 40, 0.006, -100, { rx: -90, receive: true, parent: g })
  k.bake(g)
  const terek = torrent(k, { x: RIVER.x, z: -100, len: 290, wid: RIVER.w + 0.6, y: RIVER.y + 0.1, alongZ: true, dir: 1, speed: 3.2 })
  // валуны в реке
  const rock = k.mat('#6a665e', { rough: 0.95 })
  for (const [x, z, r] of [[RIVER.x - 3, -6, 0.7], [RIVER.x + 2.5, -18, 0.9], [RIVER.x - 1, -34, 1.1], [RIVER.x + 3, -50, 0.8]] as const) {
    const b = k.ball(r, rock, x, RIVER.y + r * 0.2, z, { scale: [1.3, 0.6, 1], seg: 10 })
    b.castShadow = false
  }
  // мостик через Терек к арке «ТРЕК»
  const bridge = k.group(0, 0, TREK[1])
  const iron = k.mat('#2a2826', { rough: 0.5, metal: 0.5 })
  const plank = k.mat('#6a5a46', { rough: 0.85 })
  const x0 = PARA_X + 0.3
  const x1 = TREK[0] - 1.4
  k.box(x1 - x0, 0.14, 2.0, plank, (x0 + x1) / 2, 0.36, 0, { parent: bridge })
  for (const s of [-1, 1]) {
    k.box(x1 - x0, 0.05, 0.05, iron, (x0 + x1) / 2, 1.4, s * 0.95, { parent: bridge })
    for (let x = x0; x <= x1; x += 0.9) k.box(0.04, 1.0, 0.04, iron, x, 0.42, s * 0.95, { parent: bridge, cast: false })
    // арка-ферма снизу
    const pts: V3[] = []
    for (let i = 0; i <= 10; i++) {
      const t = i / 10
      pts.push([x0 + (x1 - x0) * t, 0.3 - Math.sin(t * Math.PI) * 1.4, s * 0.9])
    }
    k.tube(pts, 0.06, iron, { parent: bridge })
  }
  k.bake(bridge)
  // ограда сада по берегу, ворота с аркой «ТРЕК», касса
  const park = k.group()
  const fx = TREK[0] + 0.4
  for (let z = -46; z <= 14; z += 0.22) if (Math.abs(z - TREK[1]) > 1.6) k.box(0.03, 1.6, 0.03, iron, fx, 0, z, { parent: park, cast: false })
  for (const y of [0.25, 1.5]) {
    k.box(0.05, 0.05, TREK[1] - 1.6 + 46, iron, fx, y, (-46 + TREK[1] - 1.6) / 2, { parent: park })
    k.box(0.05, 0.05, 14 - TREK[1] - 1.6, iron, fx, y, (14 + TREK[1] + 1.6) / 2, { parent: park })
  }
  const pillar = k.mat('#e2d8c4', { rough: 0.85 })
  for (const s of [-1, 1]) {
    k.box(0.7, 3.4, 0.7, pillar, fx, 0, TREK[1] + s * 1.9, { parent: park })
    k.ball(0.32, pillar, fx, 3.62, TREK[1] + s * 1.9, { parent: park, seg: 10 })
  }
  k.bake(park)
  const arch = k.group(fx, 3.2, TREK[1], { ry: -90 })
  const archPts: V3[] = []
  for (let i = 0; i <= 14; i++) {
    const a = Math.PI * (i / 14)
    archPts.push([-Math.cos(a) * 1.9, Math.sin(a) * 0.9, 0])
  }
  k.tube(archPts, 0.07, iron, { parent: arch })
  const trekSign = signTex('vlk-trek', 3.0, 0.7, [{ text: 'ТРЕК', size: 0.5, color: PAPER, serif: true, ls: 0.4 }], { bg: '#2a2622', border: '#c9a24a', worn: 0.3, pad: 0.06 })
  k.box(2.9, 0.78, 0.08, k.mat('#2a2622', { rough: 0.7 }), 0, 0.2, 0, { parent: arch })
  k.plane(2.7, 0.64, k.mat('#ffffff', { map: trekSign, rough: 0.6 }), 0, 0.59, 0.045, { parent: arch })
  k.plane(2.7, 0.64, k.mat('#ffffff', { map: trekSign, rough: 0.6 }), 0, 0.59, -0.045, { parent: arch, ry: 180 })
  // касса: будка с окошком
  const booth = k.group(TREK[0] + 2.6, 0, TREK[1] + 3.6)
  k.box(1.6, 2.3, 1.4, k.mat('#7a8a6e', { rough: 0.7 }), 0, 0, 0, { parent: booth })
  k.box(1.9, 0.12, 1.7, k.mat('#5a6a52', { rough: 0.7 }), 0, 2.3, 0, { parent: booth })
  k.box(0.04, 0.6, 0.7, k.mat('#2a2a26', { rough: 0.4 }), -0.81, 1.1, 0, { parent: booth })
  const kassa = signTex('vlk-kassa', 1.6, 0.5, [{ text: 'КАССА', size: 0.2, color: PAPER, ls: 0.2 }, { text: 'вход 10 коп.', size: 0.13, color: '#e8d8a0', serif: true }], { bg: '#24325a', border: PAPER, worn: 0.25, pad: 0.08 })
  k.plane(1.3, 0.4, k.mat('#ffffff', { map: kassa, rough: 0.5 }), -0.82, 1.9, 0, { parent: booth, ry: -90 })
  // деревья сада за оградой
  for (const [x, z, h, s] of [[TREK[0] + 7, -24, 10, 91], [TREK[0] + 9, -4, 9, 92], [TREK[0] + 14, -16, 11, 93], [TREK[0] + 6, 6, 8, 94]] as const) roundTree(k, x, z, h, { seed: s })
  for (const [x, z, h, s] of [[TREK[0] + 18, -34, 16, 95], [TREK[0] + 12, 10, 15, 96]] as const) poplar(k, x, z, h, { seed: s })
  for (const [x, z, r, s] of [[TREK[0] + 1.6, -20, 1.0, 98], [TREK[0] + 1.6, -5, 1.1, 99], [TREK[0] + 1.8, 2, 0.9, 100], [TREK[0] + 4, -28, 1.2, 101]] as const) bush(k, x, z, r, { seed: s })
  for (const z of [-17, -7]) bench(k, TREK[0] + 4.2, z, -90)
  // дома по левой стороне улицы — фасадами к реке
  for (const [z0, w, fl, c, key] of [[-6, 11, 2, '#d8ccb0', 'vlk-d1'], [-22, 12, 1, '#e0d2b4', 'vlk-d2'], [-38, 10, 2, '#cfc2a4', 'vlk-d3']] as const) {
    const hs = stoneHouse(k, { x0: 0, w, z: 0, floors: fl, fh: 3.6, color: c, wins: fl === 1 ? [1.2, 4.6, 8.0] : [1.0, 3.6, 6.2, 8.8].filter((x) => x < w - 1.2), key, depth: 8, rise: 1.6 })
    hs.rotation.y = 90 * D2R
    hs.position.set(XD - 7.2, 0, z0)
  }
  acacia(k, XD - 5.2, 4, 6.5, { seed: 97 })
  lampPost(k, PARA_X - 0.6, -9, { h: 3.4 })
  lampPost(k, PARA_X - 0.6, -27, { h: 3.4 })
  return { terek }
}

// ───────────── люди ─────────────

function people(k: Kit, views: Record<string, View3D>, R: Rail, bd: Backdrop): void {
  let clock = 0
  k.anim((t) => (clock = t))
  const at = (d: Doll, x: number, z: number, turn: number, pose: Pose, y = 0) => {
    d.place(x, z, turn).set({ ...STAND, ...pose })
    d.root.position.y = y
    d.update(clock, 0)
  }
  const sOf = (L: DollLook) => L.h / 1.75
  const ostap = doll(k, OSTAP_DUSTY, XB, 0, STAND)
  const ipp = doll(k, IPP_BEGGAR_HAT, XB, 0, STAND)
  // Киса с протянутой шляпой — та же кукла без шляпы на голове (шляпа — в руке, тульей вниз)
  const ippBeg = doll(k, IPP_BEGGAR, XD, 0, STAND)
  k.talker('ostap', ostap)
  k.talker('ipp', ipp)
  k.talker('ipp', ippBeg)
  const sO = sOf(OSTAP_DUSTY)
  const sI = sOf(IPP_BEGGAR)
  // квитанционная книжка Остапа; шляпа Кисы тульей вниз (D)
  const book = inHand(k, ostap, 'L', 0, -0.05, 0.05, [80, 0, 0])
  k.box(0.1 * sO, 0.015 * sO, 0.15 * sO, k.mat('#8a7a5a', { rough: 0.9 }), 0, 0, 0, { parent: book })
  k.box(0.095 * sO, 0.018 * sO, 0.145 * sO, k.mat('#efe8d6', { rough: 0.95 }), 0.002, 0.01, 0, { parent: book })
  const hatHand = inHand(k, ippBeg, 'R', 0, -0.08, 0.08)
  const hat = k.group(0, 0, 0, { parent: hatHand, rx: 180 })
  feltHat(k, hat, { s: sI, crumpled: true, color: '#6a5c4e' })
  const copper = k.mat('#b0703e', { rough: 0.35, metal: 0.75 })
  for (let i = 0; i < 4; i++) k.cyl(0.014 * sI, 0.014 * sI, 0.004, copper, Math.sin(i * 2.3) * 0.05 * sI, -0.012 * sI, Math.cos(i * 1.9) * 0.05 * sI, { parent: hat, seg: 8, cast: false })

  // A: проводник
  const cond = doll(k, CONDUCTOR, REAR, 0, STAND)
  // B: шофёр, агенты, приезжие; автобус
  const bus = charabanc(k, { x: BUS_B[0], z: BUS_B[1] })
  const driver = doll(k, DRIVER, 0, 0, SITP(CHAR_SEAT, { turn: 90, armL: [60, -6, 50, -20], armR: [60, 6, 50, 20] }), { parent: bus.body })
  driver.place(bus.seats[4][0][0], bus.seats[4][0][2], 90)
  const agents = ZAKAVTO.map((L) => doll(k, L, XB, 0, STAND))
  agents.forEach((a) => k.talker('zakavto', a))
  const arrivals = [KURORT_M[1], KURORT_W[1], TOURISTS[0]].map((L) => doll(k, L, XB, 0, STAND))
  // D: горожане
  const folk = TOWNSFOLK.map((L) => doll(k, L, XD, 0, STAND))

  const cueP = new Cue()
  const cueC = new Cue()
  let pairSt = '-'
  let railSt = '-'
  let busSt = '-'
  let busT = 0
  let runner = false
  let lifted = false
  const seatIn = (d: Doll, row: number, place: number) => {
    bus.body.add(d.root)
    const [sx, , sz] = bus.seats[row][place]
    at(d, sx, sz, 90, SITP(CHAR_SEAT, { head: [place === 2 ? -20 : 10, -4, 0] }))
  }
  const toWorld = (d: Doll) => {
    if (d.root.parent !== k.root) k.root.add(d.root)
  }

  const setRail = (s: string) => {
    if (s === railSt) return
    railSt = s
    runner = false
    cond.root.visible = s === 'stop'
    if (s === 'stop') {
      R.S = 0
      R.v = R.vTo = 0
      // проводник на площадке гонит Остапа; Остап на платформе спорит
      at(cond, REAR + 0.15, 0.7, -60, { armR: [80, -30, 10, 0], armL: [20, 10, 60, -30], head: [-10, 6, 0] }, CAR_FLOOR + 0.36)
    } else if (s === 'run') R.vTo = 4.2
    else if (s === 'step') {
      // «версты три» позади: станции давно не видно
      R.S = Math.max(R.S, 420)
      R.vTo = 3.0
    } else R.vTo = 0
  }

  const setPair = (s: string, rail: string) => {
    const key = rail ? 'rail:' + rail : s
    if (key === pairSt) return
    pairSt = key
    const id = cueP.next()
    toWorld(ostap)
    toWorld(ipp)
    runner = false
    lifted = false
    ostap.root.visible = ipp.root.visible = key !== ''
    book.visible = s === 'tickets'
    const begging = !rail && (s === 'tickets' || s === 'beg')
    ippBeg.root.visible = begging
    if (begging) {
      ipp.root.visible = false
      at(ippBeg, IPP_D[0], IPP_D[1], 20, { bow: 22, armR: BEGHAT, head: [0, 26, 0] })
    }
    if (rail === 'stop') {
      // «согнали с поезда»: Остап на платформе у задней площадки; Киса — у окна последнего вагона
      at(ostap, REAR - 0.9, 2.5, -150, { armL: [60, 20, 40, 0], armR: [90, -20, 30, 0], head: [10, -8, 0] }, 0.012)
      at(ipp, CAR2 + 0.6, 0.85, 0, SITP(0.46, { head: [-20, 4, 0], armL: ARMS.lap, armR: ARMS.lap }), CAR_FLOOR + 0.36)
    } else if (rail === 'run') {
      // бежит за поездом по тропе, грозя кулаком; Киса на задней площадке
      at(ostap, REAR - 6, 2.9, 90, { armR: FIST, bow: 10, head: [0, -6, 0] }, 0.012)
      void ostap.walkTo(REAR + 5000, 2.9, 4.2)
      runner = true
      at(ipp, REAR - 0.1, 0.55, -90, { armL: [40, 20, 30, 0], armR: [44, -10, 40, -20], bow: 8, head: [0, 6, 0] }, CAR_FLOOR + 0.36)
    } else if (rail === 'step') {
      // на ступеньке: держится за поручень, смотрит на хребет
      lifted = true
      at(ostap, STEP[0], STEP[2], 150, { armL: [150, 40, 30, 0], armR: HIP, lean: 6, head: [-10, -18, 0] }, STEP[1] + 0.36)
      at(ipp, REAR - 0.1, 0.5, -150, { armL: [40, 20, 30, 0], armR: [40, -20, 30, 0], head: [0, -8, 0] }, CAR_FLOOR + 0.36)
    } else if (s === 'arrive') {
      at(ostap, XB + 0.6, FAC_Z + 2.0, 0, { armL: HIP })
      at(ipp, XB - 0.5, FAC_Z + 1.8, 0, { bow: 8 })
      void ostap.walkTo(XB - 1.2, -6.0, 0.9)
      void ipp.walkTo(XB - 2.0, -6.4, 0.8)
    } else if (s === 'kisa') {
      // Киса бредёт прочь, мимо автобуса; Остап зовёт его назад
      at(ipp, XB - 4.5, -0.4, -90, { bow: 10 })
      void ipp.walkTo(XB - 7.5, 0.4, 0.55)
      at(ostap, XB - 2.4, -0.6, -80, { armR: CALL, armL: HIP, head: [0, -4, 0] })
      void (async () => {
        await ostap.wait(2.2)
        if (cueP.live(id)) ostap.pose({ armR: [40, -40, 60, 0] }, 0.6)
      })()
    } else if (s === 'bus') {
      seatIn(ostap, 1, 2)
      seatIn(ipp, 1, 1)
    } else if (s === 'office') {
      // сошли у конторы: Остап поглядывает на вывеску, но к двери не идёт
      at(ostap, BUS_C[0] - 4.6, -0.5, 160, { armL: HIP, armR: HIP, head: [0, -8, 0] })
      at(ipp, BUS_C[0] - 5.6, -0.2, 120, { bow: 8, head: [0, 4, 0] })
    } else if (s === 'gaze') {
      // «любовался опоясанной облаком Столовой горой» — в просвете между вокзалом и конторой; Киса рядом
      at(ostap, GAZE[0], GAZE[1], 168, { armR: POINT, armL: HIP, head: [0, -18, 0] })
      at(ipp, GAZE[0] - 1.0, GAZE[1] + 0.4, 175, { bow: 2, head: [10, -12, 0], armL: ARMS.back, armR: ARMS.back })
    } else if (s === 'away') {
      // «быстро удалился»
      at(ostap, GAZE[0] + 0.6, GAZE[1] + 0.8, 90, { armL: HIP })
      at(ipp, GAZE[0] - 0.6, GAZE[1] + 1.2, 90, { bow: 8 })
      void ostap.walkTo(XC + 24, 1.0, 1.5)
      void ipp.walkTo(XC + 22, 1.4, 1.2)
    } else if (s === 'tickets') {
      // «Попытка взимать с граждан гривенники не удалась»: Остап показывает хребет, прохожие идут мимо
      at(ostap, XD - 1.4, -5.4, -35, { armR: [150, 12, 20, 0], armL: [56, 10, 80, -40], head: [0, -14, 0] })
    } else if (s === 'beg') {
      at(ostap, XD - 3.4, -12, 30, { armL: HIP, armR: HIP, head: [0, -20, 0] })
    } else if (s === 'decide' || s === 'town') {
      at(ostap, XD + 1.2, -3.4, 200, { armL: HIP, armR: [60, -20, 70, -20], head: [0, -4, 0] })
      at(ipp, IPP_D[0] - 0.2, IPP_D[1] - 1.6, 170, { bow: 12, head: [0, 10, 0] })
    } else {
      ostap.root.visible = ipp.root.visible = false
    }
  }

  const setBus = (s: string) => {
    if (s === busSt) return
    busSt = s
    busT = 0
    const at0 = s === 'office' ? BUS_C : BUS_B
    bus.root.position.set(at0[0], 0, at0[1])
    agents.forEach((a) => (a.root.visible = s === 'wait'))
    if (s === 'wait') {
      // «ласковые люди говорили»: один у задней дверцы, другой зазывает приезжих
      at(agents[0], BUS_B[0] - 4.4, -0.6, 160, { armR: [70, -30, 20, 0], armL: HIP, head: [0, -4, 0] })
      at(agents[1], BUS_B[0] + 1.0, -0.4, 200, { armL: [80, 40, 10, 0], armR: [40, -10, 50, -10], head: [0, -4, 0] })
    }
  }

  const setCrowd = (on: boolean, place: string) => {
    const id = cueC.next()
    arrivals.forEach((d, i) => {
      d.root.visible = on && place === 'B'
      if (!d.root.visible) return
      at(d, XB - 1 + i * 1.2, FAC_Z + 1.6, 10, { armL: i === 1 ? [30, -20, 80, -40] : ARMS.down })
      void (async () => {
        await d.wait(0.4 + i * 0.7)
        if (!cueC.live(id)) return
        await d.walkTo(BUS_B[0] - 2.6 + i * 0.6, -1.0 + (i % 2) * 0.3, 0.8)
        if (cueC.live(id)) d.pose({ turn: 180 }, 0.4)
      })()
    })
    folk.forEach((d, i) => {
      d.root.visible = on && place === 'D'
      if (!d.root.visible) return
      // идут мимо Остапа — по обе стороны, не оглядываясь на горы
      const lane = i ? XD + 0.9 : XD - 4.2
      at(d, lane, -15 - i * 3, 0, { head: [i ? 20 : -25, 0, 0] })
      void (async () => {
        await d.wait(0.2 + i * 0.8)
        if (cueC.live(id)) await d.walkTo(lane + (i ? 0.2 : -0.3), 14, 0.8)
      })()
    })
  }
  let crowdKey = ''
  k.flagHooks.push((f: Flags) => {
    setRail(f.rail ?? '')
    setPair(f.pair ?? '', f.rail ?? '')
    setBus(f.bus ?? '')
    const place = f.rail ? 'A' : f.pair === 'tickets' || f.pair === 'town' || f.pair === 'beg' || f.pair === 'decide' ? 'D' : 'B'
    const key = (f.crowd === '1' ? '1' : '0') + place
    if (key !== crowdKey) {
      crowdKey = key
      setCrowd(f.crowd === '1', place)
    }
  })

  // ── покадрово ──
  const hp = new THREE.Vector3()
  const follow = (view: View3D, d: Doll, w = 1.5, h = 1.15) => {
    d.head.getWorldPosition(hp)
    view.at = [hp.x, hp.y - 0.12, hp.z]
    view.w = w
    view.h = h
    let a = d.v.turn ?? 0
    while (a > 180) a -= 360
    while (a < -180) a += 360
    view.yaw = Math.max(-45, Math.min(45, a * 0.6))
    view.pitch = 6
  }
  k.anim((t, dt) => {
    // A: мир едет навстречу поезду
    R.v += (R.vTo - R.v) * Math.min(1, dt * 0.45)
    if (Math.abs(R.v) < 0.002 && R.vTo === 0) R.v = 0
    R.S += R.v * dt
    R.fieldMap.offset.x = (R.S / 18) % 1
    R.pathMap.offset.x = (R.S / 5) % 1
    R.track.position.x = -(R.S % 0.62)
    R.poles.position.x = -(R.S % POLE_P)
    R.trees.position.x = -(R.S % TREE_P)
    R.station.position.x = -R.S
    R.station.visible = R.S < 160
    rollLoco(R.loco, R.S)
    for (const c of R.cars) rollCar(c, R.S)
    // дым: клубы рождаются у трубы и уносятся назад
    R.smoke.forEach((sp, i) => {
      const life = (t * 0.35 + i / R.smoke.length) % 1
      const on = R.v > 0.2 || railSt === 'stop'
      sp.visible = on
      if (!on) return
      sp.position.set(LOCO + R.loco.stack[0] - life * (4 + R.v * 4), 0.36 + R.loco.stack[1] + life * 4 + Math.sin(i) * 0.3, R.loco.stack[2] + Math.sin(i * 2.1) * 0.6)
      const sc = 1.2 + life * 4
      sp.scale.set(sc, sc, 1)
      sp.material.opacity = 0.5 * (1 - life)
    })
    // бегущий Остап — на месте относительно поезда (бежит по едущему миру), то отстаёт, то нагоняет
    if (runner) ostap.root.position.x = REAR - 6.5 + Math.sin(t * 0.45) * 1.6
    if (lifted) ostap.root.position.y = STEP[1] + 0.36 + Math.sin(t * 7) * 0.008
    // B→C: автобус едет к конторе
    if (busSt === 'go') {
      busT += dt
      const dist = BUS_C[0] - BUS_B[0]
      const p = Math.min(1, busT / 11)
      const e = p * p * (3 - 2 * p)
      bus.root.position.x = BUS_B[0] + dist * e
      rollCharabanc(bus, dist * e)
      shakeCharabanc(bus, t, p < 1 ? 1 : 0)
      views.busgo.at = [bus.root.position.x + 0.5, 1.8, BUS_B[1] + 0.5]
    }
    if (ostap.root.visible) follow(views.ostap, ostap)
    if (ipp.root.visible) follow(views.ipp, ipp)
    else if (ippBeg.root.visible) follow(views.ipp, ippBeg)
    if (agents[0].root.visible) {
      agents[0].head.getWorldPosition(hp)
      const ax = hp.x
      agents[1].head.getWorldPosition(hp)
      views.zakavto.at = [(ax + hp.x) / 2, hp.y - 0.35, -0.4]
    }
    if (ostap.root.visible && ipp.root.visible && railSt === '') {
      ostap.head.getWorldPosition(hp)
      const ox = hp.x
      const oy = hp.y
      const oz = hp.z
      ipp.head.getWorldPosition(hp)
      views.pair.at = [(ox + hp.x) / 2, Math.min(oy, hp.y) - 0.45, (oz + hp.z) / 2]
      views.pair.w = Math.max(3.6, Math.abs(ox - hp.x) + 2.6)
      views.pair.h = views.pair.w * 0.72
      views.decide.at = views.pair.at
      views.decide.w = views.pair.w
      views.decide.h = views.pair.h
    }
  })
  void bd
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  // Беслан: ночь перед рассветом
  night: {
    sky: ['#070b16', '#16203a', '#2e3a56'],
    sun: { dir: [0.5, 0.45, 0.6], color: '#9cb0d4', power: 1.4 },
    hemi: { sky: '#56688e', ground: '#22222a', power: 1.6 },
    fog: { color: '#18202e', density: 0.0012 },
    exposure: 2.1,
    disc: { pos: [-380, 140, -420], r: 7, color: '#e6eef4', glow: 0.45 },
    sat: 0.34,
    stars: 0.7,
    lit: true,
    ink: '#05080c',
    paper: '#d0d6dc',
    vignette: 0.6,
  },
  // «Был четвертый час утра. Горные вершины осветились темно-розовым солнечным светом»
  dawn: {
    sky: ['#2e3c5e', '#8a7c9a', '#eab2a0'],
    sun: { dir: [0.85, 0.16, 0.3], color: '#ffb8a4', power: 1.5 },
    hemi: { sky: '#7a7c9a', ground: '#2e2a2a', power: 1.0 },
    fog: { color: '#9e92a2', density: 0.0009 },
    exposure: 1.4,
    sat: 0.55,
    disc: { pos: [520, 30, -260], r: 10, color: '#ffd8c0', glow: 0.5 },
    lit: true,
    ink: '#120c12',
    paper: '#eed8d0',
    vignette: 0.52,
  },
  morning: {
    sky: ['#8aa2ba', '#ced4cc', '#eee2c4'],
    sun: { dir: [0.6, 0.45, 0.62], color: '#fff0d6', power: 2.8 },
    hemi: { sky: '#d6dcdc', ground: '#6a5e48', power: 1.15 },
    fog: { color: '#d8d8ca', density: 0.0011 },
    exposure: 1.22,
    sat: 0.46,
    vignette: 0.4,
  },
  day: {
    sky: ['#7a96b4', '#c4ccca', '#e6e2cc'],
    sun: { dir: [0.35, 0.72, 0.58], color: '#fff6e6', power: 3.1 },
    hemi: { sky: '#dcdedc', ground: '#6a5c46', power: 1.2 },
    fog: { color: '#d8d6c8', density: 0.001 },
    exposure: 1.2,
    sat: 0.45,
    vignette: 0.4,
  },
  evening: {
    sky: ['#56708e', '#c6b8a2', '#f0c894'],
    sun: { dir: [-0.6, 0.3, 0.65], color: '#ffd2a2', power: 2.6 },
    hemi: { sky: '#c8c6c0', ground: '#4a3e30', power: 1.1 },
    fog: { color: '#d4c4a8', density: 0.0011 },
    exposure: 1.26,
    sat: 0.5,
    disc: { pos: [-420, 70, -300], r: 9, color: '#ffe0b0', glow: 0.55 },
    vignette: 0.46,
  },
}

/** Как светятся снега в какое время. */
const GLOW: Record<string, [string, number]> = {
  night: ['#000000', 0],
  dawn: ['#ff5a70', 0.9],
  morning: ['#fff0dc', 0.1],
  day: ['#ffffff', 0.16],
  evening: ['#ffb27e', 0.32],
}

/** Вид с точки cam на дальнюю цель (камера встанет в cam). */
function lookFrom(cam: V3, target: V3, aspect = 1.12): View3D {
  const dx = cam[0] - target[0]
  const dy = cam[1] - target[1]
  const dz = cam[2] - target[2]
  const d = Math.hypot(dx, dy, dz)
  const yaw = (Math.atan2(dx, dz) * 180) / Math.PI
  const pitch = (Math.asin(dy / d) * 180) / Math.PI
  const h = 2 * d * Math.tan((15 * Math.PI) / 180)
  return { at: target, w: h * aspect, h, yaw, pitch }
}

const views: Record<string, View3D> = {
  // B. вокзал
  wide: { at: [XB, 3.2, -4], w: 27, h: 15, pitch: 6 },
  station: { at: [XB + 0.5, 2.2, -4.5], w: 15, h: 9, pitch: 5 },
  bus: { at: [BUS_B[0] + 0.4, 1.6, BUS_B[1]], w: 9.5, h: 5.6, yaw: 8, pitch: 6 },
  zakavto: { at: [XB - 1.5, 1.4, -0.4], w: 6.4, h: 4.2, pitch: 5 },
  pair: { at: [XB - 3, 1.3, -0.4], w: 4.2, h: 3, pitch: 5 },
  busgo: { at: [BUS_B[0] + 0.5, 1.8, BUS_B[1] + 0.5], w: 11, h: 6.4, pitch: 5 },
  // C. контора, Столовая гора
  office: { at: [XC, 3.4, -4], w: 25, h: 15, pitch: 6 },
  gaze: { at: [GAZE[0] - 0.5, 2.0, GAZE[1] - 0.6], w: 4.8, h: 5.4, yaw: 6, pitch: -9 },
  table: lookFrom([XC + 2, 2.4, 30], [TABLE.x, TABLE.h * 0.55, TABLE.z + 20], 1.15),
  away: { at: [XC - 2, 2.4, -1.5], w: 26, h: 14, pitch: 6 },
  // D. набережная
  town: { at: [XD - 1, 4.5, -22], w: 26, h: 17, yaw: 6, pitch: 7 },
  ridge: lookFrom([XD - 2, 3, 34], [XD + 50, 92, -470]),
  tickets: { at: [XD - 0.8, 1.45, -4.6], w: 6.2, h: 4.4, yaw: 18, pitch: 6 },
  trek: { at: [TREK[0] + 0.5, 2.6, TREK[1] + 1.5], w: 13, h: 8.5, yaw: -52, pitch: 7 },
  beg: { at: [IPP_D[0], 1.2, IPP_D[1]], w: 3.2, h: 2.5, yaw: 24, pitch: 6 },
  decide: { at: [XD + 1.5, 1.3, -3.4], w: 4.2, h: 3, pitch: 5 },
  // A. Беслан
  beslan: { at: [REAR - 3.2, 1.9, -0.6], w: 11, h: 7, yaw: -4, pitch: 6 },
  run: { at: [REAR - 3.5, 1.8, 1.0], w: 15, h: 8.5, yaw: -12, pitch: 5 },
  step: { at: [STEP[0] + 0.3, 2.3, STEP[2] - 0.2], w: 5.5, h: 4.4, yaw: -28, pitch: 4 },
  panorama: lookFrom([REAR - 4, 7.5, 9], [REAR + 30, 70, -470]),
  peaks: lookFrom([REAR - 4, 7.5, 9], [-248, 120, -480], 1.25),
  // говорящие — за куклой
  ostap: { at: [XB, 1.8, 0], w: 1.5, h: 1.15 },
  ipp: { at: [XB, 1.7, 0], w: 1.5, h: 1.15 },
}
views.peaks.w *= 0.45
views.peaks.h = (views.peaks.h ?? views.peaks.w) * 0.45

export const vladikavkaz3d: Scene3D = {
  id: 'vladikavkaz',
  title: 'Владикавказ',
  fov: 30,
  shadow: { center: [XC - 6, 1, -4], size: 40 },
  cast: [OSTAP_DUSTY, IPP_BEGGAR_HAT, IPP_BEGGAR, CONDUCTOR, DRIVER, ...ZAKAVTO, KURORT_M[1], KURORT_W[1], TOURISTS[0], ...TOWNSFOLK],
  defaultTime: 'morning',
  times,
  liveViews: true,
  build(k) {
    const bd = backdrop(k)
    const R = railway(k)
    stationSquare(k)
    office(k)
    const D = embankment(k)
    people(k, vladikavkaz3d.views, R, bd)
    k.anim((_t, dt) => D.terek.run(dt))
    // облачный пояс Столовой горы чуть дрейфует
    k.anim((t) => {
      bd.belt.rotation.y = Math.sin(t * 0.03) * 0.08
    })
    k.timed.push((time) => {
      const [c, p] = GLOW[time] ?? ['#000000', 0]
      ridgeGlow(bd.main, c, p)
      ridgeGlow(bd.table, c, p * 0.35)
      ridgeGlow(bd.hills, c, p * 0.25)
    })
    const fill = new THREE.PointLight(new THREE.Color('#fff0dc'), 1.2, 40, 1.1)
    fill.position.set(XB, 6, 14)
    k.root.add(fill)
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(vladikavkaz3d.hotspots)) k.ball(0.08, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
  },
  views,
  hotspots: {
    bus: [BUS_B[0] - 0.85, 1.25, BUS_B[1] + 1.05],
    table: [TABLE.x, TABLE.h * 0.98, TABLE.z + 30],
    trek: [TREK[0] + 0.4, 3.9, TREK[1]],
  },
}
