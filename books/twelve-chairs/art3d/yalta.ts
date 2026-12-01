// Ялта — в объёме (глава XXXIX «Землетрясение»): пристань и набережная, номер гостиницы в жару, ночные улицы после
// первого удара, рассвет на месте без стен.
// «Веселая Ялта выстроила вдоль берега свои крошечные лавчонки и рестораны-поплавки. На пристани стояли экипажи
// с бархатными сиденьями под полотняными вырезными тентами, автомобили и автобусы «Крымкурсо» и товарищества
// «Крымский шофер». Кирпичные девушки вращали развернутыми зонтиками и махали платками»; «Друзья первыми сошли на
// раскаленную набережную. При виде концессионеров из толпы встречающих и любопытствующих вынырнул гражданин
// в чесучовом костюме и быстро зашагал к выходу из территории порта»; «Весь день концессионеры провели в гостинице,
// сидя голыми на полу и поминутно бегая в ванную под душ. Но вода лилась теплая, как скверный чай»; «Всю ночь
// концессионеры блуждали вместе с паническими толпами»; «Остап выбрал местечко, поблизости которого не было ни стен,
// которые могли бы обвалиться, ни людей»; «земля разверзлась и поглотила… гамбсовский стул, цветочки которого
// улыбались взошедшему в облачной пыли солнцу»; «оборотив помятое лицо к мутно-багровому солнечному диску, завыл»;
// «Где-то с грохотом падали кирпичи. Протяжно кричала пароходная сирена».
//
// Зритель смотрит из +Z в −Z. Четыре участка вдоль X (тени — за видом):
//   A. Пристань (x ≈ 0): каменная набережная вдоль X; за ней — лавчонки с полосатыми маркизами, выше — белая Ялта
//      с кипарисами, над всем — Ай-Петри. Перед набережной (+Z) — море: рестораны-поплавки на понтонах, мол с
//      «Пестелем» у стенки, сходни. На набережной — экипажи под вырезными тентами, автобус «Крымкурсо», автомобиль
//      «Крымского шофера», встречающие, «кирпичные девушки» с зонтиками; слева — ворота «Выход из порта».
//   B. Номер гостиницы (x ≈ 140), в разрезе: голый пол, раскалённое окно, ванная с душем.
//   C. Ночные улицы (x ≈ 260): дома с тёмными окнами и трещинами, осыпавшаяся черепица и кирпичи, растерянные люди
//      в чём выбежали — с одеялами и фонарями.
//   D. Место без стен (x ≈ 700), рассвет: голый пригорок над городом, внизу — бухта с пароходом; солнце в облачной
//      пыли; трещина в земле.
//
// Время: morning (пристань) · day (номер) · night (ночь землетрясения) · dawn (рассвет).
// Флаги:
//   pair = land (сходят на набережную) | chase (Остап догоняет Кислярского) | back (вернулся со ста рублями) ·
//          naked (B: сидят голыми на полу) | shower (Остап под душем) · wander (C: блуждают со стулом) ·
//          open (D: Остап вскрывает стул) | empty (в стуле ничего нет) | laugh (Киса смеётся крысиным смешком) |
//          howl (Киса на четвереньках воет на солнце) | faint (Остап в обмороке, Киса воет) | wake (Остап очнулся,
//          Киса без сознания) | wake2 (оба пришли в себя)
//   kisl = run (быстро шагает к воротам) | caught (Остап настиг его у ворот) | car (удирает на автомобиле)
//   crowd = 1 (встречающие на пристани) | panic (толпы ночью)
//   chair = whole | ripped (вскрыт) | gone (провалился в трещину);  crack = open — земля разверзлась
// Эффекты: quake — третий удар (всё дрожит); bricks — где-то падают кирпичи; siren — пароходная сирена (пар).
// Виды: A — wide, shops, floats, pier, carriage, bus, girls, gangway, crowd, kisl, gate, car · B — room, floor, shower,
//   window · C — night, wander, panic · D — dawn, open, chair, crack, howl, faint, chin, sun, bay; говорящие ostap,
//   ipp — за куклой (liveViews); town — город под пригорком в пыли.
// Предметы: carriage (экипаж под вырезным тентом), shower (душ), chair (вскрытый стул).
// (Разработка: ?hotdbg — красные бусины на местах меток.)

import * as THREE from 'three'
import { beast, type Beast } from '../../../src/stage3d/beast'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Arm, type Doll, type Pose } from '../../../src/stage3d/doll'
import type { Flags, Kit, V3 } from '../../../src/stage3d/kit'
import { canvasTex, planks, plaster, signTex, softDisc, speckle, stains } from '../../../src/stage3d/textures'
import { BRICK_GIRLS, DRIVER, IPP_BARE, IPP_DAWN, IPPOLIT_WHITE, KISL_SUMMER, KURORT_M, KURORT_W, NIGHT_FOLK, OSTAP_BARE, OSTAP_DAWN, OSTAP_GREY, YALTA_DRIVER } from './cast/ch39'
import { CAB_HORSE, CAB_HORSE_GREY } from './parts/cab'
import { ridge, ridgeTex, terrain, fbm } from './parts/caucasus'
import { CHAR_SEAT, charabanc } from './parts/charabanc'
import { gambsChair } from './parts/gambs'
import { CAR_SEAT, motorcar, rollMotorcar } from './parts/motorcar'
import { rod, soft } from './parts/shapes'
import { boulder, slopeTex } from './parts/summer'
import { Cue, clamp, inHand, slabTex, smooth } from './parts/town'
import { addStains } from './parts/winestains'

const INK = '#1c1915'
const PAPER = '#efe6d0'
const RED = '#c8321f'

// ───────────── участки ─────────────

const XA = 0
const XB = 140
const XC = 260
const XD = 700
/** A: набережная — z ∈ [EMB0, EMB1], высота YQ; дальше (+Z) — море; лавчонки — по z = SHOPS_Z. */
const YQ = 0.6
const EMB0 = -7
const EMB1 = 3
const SHOPS_Z = -8
const GATE_X = XA - 15
/** Мол с «Пестелем»: мол — вдоль Z у x = PIER_X; сходни — на мол. */
const PIER_X = XA + 13
const GANG: V3 = [PIER_X - 0.4, YQ, 5]
/** B: номер — пол y = 0. */
const ROOM = { x0: XB - 4.5, x1: XB + 4.5, z0: -4, z1: 1.5, h: 3.2 }
const SHOWER: V3 = [XB + 3.2, 0, -2.8]
/** A: склон за набережной, на нём — белая Ялта. */
const hillA = (x: number, z: number) => YQ + Math.max(0, (-z + EMB0 - 3) * 0.32) + (fbm(x / 12, z / 12, 3) - 0.5) * 1.2
/** D: пригорок: место вскрытия стула. */
const SPOT: [number, number] = [XD, -1]

const STAND: Pose = { legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], sit: false, lean: 0, twist: 0, bow: 0, head: [0, 0, 0], armL: ARMS.down, armR: ARMS.down }
const SITP = (seat: number, more: Pose = {}): Pose => ({ ...STAND, sit: true, seat, armL: ARMS.lap, armR: ARMS.lap, ...more })
const HIP: Arm = [-15, 45, 100, -90]
const CARRY: Arm = [60, -10, 70, -30]
const UMB: Arm = [120, 20, 70, -10]

// ───────────── фактуры ─────────────

/** Полосатая маркиза лавчонки — бело-красная, с вырезным краем. */
function awningTex(key: string, color: string): THREE.CanvasTexture {
  return canvasTex(`yalta-awning:${key}`, 256, 128, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h)
    for (let x = 0; x < w; x += 32) {
      ctx.fillStyle = (x / 32) % 2 ? '#efe8d8' : color
      ctx.fillRect(x, 0, 32, h * 0.78)
      // вырезной край — полукругами
      ctx.beginPath()
      ctx.arc(x + 16, h * 0.78, 16, 0, Math.PI)
      ctx.fill()
    }
  })
}

/** Море у пристани: зелёно-синяя гладь в солнечных бликах. */
function waterTex(): THREE.CanvasTexture {
  return canvasTex('yalta-water', 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#4e7078'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 1200; i++) {
      ctx.strokeStyle = rnd() < 0.5 ? 'rgba(230,236,224,0.3)' : 'rgba(30,50,56,0.25)'
      ctx.lineWidth = 1 + rnd() * 2
      const x = rnd() * w
      const y = rnd() * h
      ctx.beginPath()
      ctx.moveTo(x, y)
      ctx.lineTo(x + 6 + rnd() * 14, y)
      ctx.stroke()
    }
    speckle(ctx, w, h, rnd, 1200, 0.05)
  })
}

/** Выжженная земля пригорка: пыль, щебень, сухая трава. */
function dryTex(): THREE.CanvasTexture {
  return canvasTex('yalta-dry', 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#9a8c70'
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 30, 0.2, 0.4)
    for (let i = 0; i < 3000; i++) {
      const v = 110 + rnd() * 80
      ctx.fillStyle = `rgba(${v},${v - 10},${v - 30},0.55)`
      ctx.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 2, 1 + rnd() * 2)
    }
    for (let i = 0; i < 1600; i++) {
      ctx.strokeStyle = 'rgba(110,100,60,0.5)'
      const x = rnd() * w
      const y = rnd() * h
      ctx.beginPath()
      ctx.moveTo(x, y)
      ctx.lineTo(x + (rnd() - 0.5) * 3, y - 2 - rnd() * 4)
      ctx.stroke()
    }
    speckle(ctx, w, h, rnd, 2000, 0.08)
  })
}

/** За окном номера — пекло: «Казалось, что Ялта сейчас вот растает и стечет в море». Выцветшие горы, белые
 *  домики на склоне, кипарисы и море — всё бледное и в потёках марева (тона приглушены: экспозиция их высветлит). */
function heatTex(): THREE.CanvasTexture {
  return canvasTex('yalta-heat', 512, 410, (ctx, w, h, rnd) => {
    const sky = ctx.createLinearGradient(0, 0, 0, h * 0.5)
    sky.addColorStop(0, '#d8d0bc')
    sky.addColorStop(1, '#cfc2a2')
    ctx.fillStyle = sky
    ctx.fillRect(0, 0, w, h)
    // Ай-Петри и дальние горы — едва проступают
    ctx.fillStyle = '#bfae8a'
    ctx.beginPath()
    ctx.moveTo(0, h)
    for (let x = 0; x <= w; x += 8) ctx.lineTo(x, h * (0.34 + 0.07 * Math.sin(x * 0.011 + 0.6) + 0.025 * Math.sin(x * 0.047)))
    ctx.lineTo(w, h)
    ctx.fill()
    // склон с городом
    ctx.fillStyle = '#b09a72'
    ctx.beginPath()
    ctx.moveTo(0, h)
    for (let x = 0; x <= w; x += 8) ctx.lineTo(x, h * (0.54 + 0.05 * Math.sin(x * 0.019 + 1.3)))
    ctx.lineTo(w, h)
    ctx.fill()
    for (let i = 0; i < 34; i++) {
      const x = rnd() * w
      const y = h * (0.56 + rnd() * 0.17)
      const s = 9 + rnd() * 12
      ctx.fillStyle = '#d6cdb8'
      ctx.fillRect(x, y, s, s * 0.72)
      ctx.fillStyle = '#a8785a'
      ctx.fillRect(x - 1.5, y - 3.5, s + 3, 4)
      ctx.fillStyle = '#8a7c66'
      ctx.fillRect(x + s * 0.3, y + s * 0.25, 2.5, 3.5)
    }
    ctx.fillStyle = '#7e7656'
    for (let i = 0; i < 11; i++) {
      const x = rnd() * w
      const y = h * (0.58 + rnd() * 0.13)
      ctx.beginPath()
      ctx.ellipse(x, y, 3, 13 + rnd() * 6, 0, 0, Math.PI * 2)
      ctx.fill()
    }
    // море — внизу, в бликах
    ctx.fillStyle = '#93a09a'
    ctx.fillRect(0, h * 0.8, w, h * 0.2)
    ctx.fillStyle = '#e2dccb'
    for (let i = 0; i < 70; i++) ctx.fillRect(rnd() * w, h * (0.81 + rnd() * 0.18), 5 + rnd() * 16, 1.6)
    // марево: город «стекает» — светлые вертикальные потёки
    for (let i = 0; i < 46; i++) {
      ctx.fillStyle = `rgba(232,224,204,${0.12 + rnd() * 0.16})`
      ctx.fillRect(rnd() * w, h * (0.32 + rnd() * 0.42), 2 + rnd() * 4, 24 + rnd() * 70)
    }
  })
}

// ───────────── общее: белая Ялта на склоне ─────────────

/** Город на склоне: белые домики под черепицей, кипарисы; над ним — Ай-Петри. */
function town(k: Kit, x0: number, x1: number, z: number, ground: (x: number, z: number) => number, seed: number, parent?: THREE.Object3D): void {
  const g = k.group(0, 0, 0, { parent })
  const wall = k.tex(plaster('#ece4d2', { worn: 0.3, key: `yalta-town-${seed}` }), [3, 3], { rough: 0.9 })
  const roof = k.mat('#a8644a', { rough: 0.8 })
  const dark = k.mat('#2a2a2c', { rough: 0.5 })
  const n = Math.round((x1 - x0) / 5)
  for (let i = 0; i < n; i++) {
    const x = x0 + ((i * 37 + seed * 11) % (x1 - x0))
    const row = i % 4
    const zz = z - row * 7 - ((i * 13) % 4)
    const yy = ground(x, zz)
    const w = 4 + ((i + seed) % 3) * 1.6
    const hh = 3.6 + ((i * 3) % 2) * 2.6
    k.box(w, hh + 2, 5, wall, x, yy - 2, zz, { parent: g })
    const r = k.box(w + 0.5, 0.3, 5.6, roof, x, yy + hh, zz, { parent: g })
    r.rotation.x = -0.12
    for (const dx of [-w * 0.25, w * 0.2]) k.box(0.7, 1.0, 0.05, dark, x + dx, yy + 1.2, zz + 2.52, { parent: g, cast: false })
  }
  const cyp = k.mat('#2e3a26', { rough: 1 })
  for (let i = 0; i < Math.round(n * 0.8); i++) {
    const c = new THREE.Mesh(new THREE.ConeGeometry(0.9, 8 + (i % 3) * 2, 7), cyp)
    const row = (i + 1) % 4
    const cx = x0 + ((i * 53 + seed * 7) % (x1 - x0))
    const cz = z - row * 7 + 3
    c.position.set(cx, ground(cx, cz) + 3.5, cz)
    c.castShadow = true
    g.add(c)
  }
  k.bake(g)
}

// ───────────── A. пристань ─────────────

interface Pier {
  carriages: { root: THREE.Group; horse: Beast }[]
  car: ReturnType<typeof motorcar>
  bus: ReturnType<typeof charabanc>
}

/** Экипаж «с бархатными сиденьями под полотняными вырезными тентами»: коляска, тент на четырёх стойках, лошадь. */
function carriage(k: Kit, x: number, z: number, ry: number, horseLook = CAB_HORSE): { root: THREE.Group; horse: Beast } {
  const root = k.group(x, YQ, z, { ry })
  const g = k.group(0, 0, 0, { parent: root })
  const lac = k.mat('#1e1c1c', { rough: 0.35 })
  const velvet = k.mat('#8a1e22', { rough: 0.95 })
  const iron = k.mat('#2a2826', { rough: 0.5, metal: 0.5 })
  for (const [wx, r] of [[-0.85, 0.52], [0.75, 0.4]] as const)
    for (const s of [-1, 1]) {
      const w = k.group(wx, r, s * 0.66, { parent: root })
      w.add(new THREE.Mesh(new THREE.TorusGeometry(r, 0.028, 6, 24), lac))
      for (let i = 0; i < 6; i++) {
        const sp = new THREE.Mesh(new THREE.BoxGeometry(0.02, r * 2 - 0.05, 0.02), lac)
        sp.rotation.z = (i / 6) * Math.PI
        w.add(sp)
      }
    }
  k.box(1.6, 0.4, 1.08, lac, -0.3, 0.62, 0, { parent: g })
  // бархатные сиденья — спинка к спинке
  soft(k, 0.5, 0.16, 0.96, 0.05, velvet, -0.68, 1.02, 0, g)
  soft(k, 0.1, 0.5, 0.98, 0.04, velvet, -0.98, 1.1, 0, g)
  soft(k, 0.42, 0.14, 0.96, 0.05, velvet, 0.15, 1.0, 0, g)
  // козлы
  k.box(0.1, 0.6, 0.8, lac, 0.45, 0.92, 0, { parent: g })
  soft(k, 0.3, 0.12, 0.8, 0.04, k.mat('#2a2018', { rough: 0.6 }), 0.62, 1.48, 0, g)
  // стойки тента
  for (const [dx, dz] of [[-1.0, -0.5], [-1.0, 0.5], [0.4, -0.5], [0.4, 0.5]]) rod(k, [dx, 1.0, dz], [dx, 2.25, dz], 0.018, iron, g, 5)
  rod(k, [0.75, 0.5, 0], [3.3, 0.85, 0], 0.035, k.mat('#3a2a1e', { rough: 0.7 }), g, 6)
  k.bake(g)
  // полотняный тент с вырезным краем
  const tent = k.mat('#ffffff', { map: awningTex('tent', '#efe8d8'), transparent: true, side: THREE.DoubleSide, rough: 0.9 })
  k.box(1.6, 0.04, 1.2, k.mat('#efe8d8', { rough: 0.9 }), -0.3, 2.25, 0, { parent: root })
  for (const s of [-1, 1]) k.plane(1.6, 0.32, tent, -0.3, 2.1, s * 0.61, { parent: root, ry: s > 0 ? 0 : 180 })
  for (const s of [-1, 1]) k.plane(1.2, 0.32, tent, -0.3 + s * 0.81, 2.1, 0, { parent: root, ry: s * 90 })
  const horse = beast(k, horseLook, 2.5, 0, { parent: root })
  horse.root.rotation.y = Math.PI
  return { root, horse }
}

/** Зонтик от солнца — раскрытый (вращают «кирпичные девушки»). */
function parasol(k: Kit, hand: THREE.Object3D, color: string): THREE.Group {
  const g = k.group(0, 0, 0, { parent: hand })
  rod(k, [0, -0.1, 0.02], [0, 0.55, 0.06], 0.008, k.mat('#3a2a1e', { rough: 0.6 }), g, 4)
  const canopy = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.18, 10, 1, true), k.mat(color, { rough: 0.9, side: THREE.DoubleSide }))
  canopy.position.set(0, 0.62, 0.06)
  g.add(canopy)
  return g
}

/** Морской пароход у стенки (вид с набережной): корпус, надстройка, труба. Нос — к +Z. */
function moored(k: Kit): void {
  const g = k.group(PIER_X + 6.2, 0, 22)
  const black = k.mat('#1c1a1a', { rough: 0.55 })
  const white = k.mat('#e8e4d8', { rough: 0.6 })
  k.box(8, 4.8, 44, black, 0, -1.6, 0, { parent: g })
  k.box(6.4, 2.4, 20, white, 0, 3.2, 0, { parent: g })
  k.box(5, 2.0, 12, white, 0, 5.6, 1, { parent: g })
  k.cyl(0.9, 1.0, 6, black, 0, 7.6, 3, { parent: g, seg: 14 })
  k.cyl(0.95, 0.95, 0.8, k.mat('#b8281c', { rough: 0.6 }), 0, 11.4, 3, { parent: g, seg: 14 })
  for (let z = -12; z < 16; z += 2.2) k.cyl(0.16, 0.16, 0.05, k.mat('#2a3236', { rough: 0.2, metal: 0.4 }), -4.01, 1.6, z, { parent: g, rz: 90, seg: 10, cast: false })
  const name = signTex('yalta-pestel', 3, 0.6, [{ text: 'ПЕСТЕЛЬ', size: 0.42, color: PAPER, serif: true, ls: 0.2 }], { bg: '#1c1a1a', worn: 0.2, pad: 0.04 })
  k.plane(3, 0.6, k.mat('#ffffff', { map: name, rough: 0.7 }), -4.02, 2.4, 16, { parent: g, ry: -90 })
  k.bake(g)
}

function pier(k: Kit): Pier {
  const g = k.group()
  // море и набережная
  const water = k.texN(waterTex(), 14, 6, { rough: 0.25, metal: 0.1 })
  k.plane(220, 90, water, XA, 0, EMB1 + 45, { rx: -90, receive: true, parent: g })
  const stone = k.mat('#c8bea6', { rough: 0.9 })
  k.box(120, YQ + 1, EMB1 - EMB0 + 4, k.texN(slabTex(), 120 / 1.6, (EMB1 - EMB0 + 4) / 1.6, { rough: 0.85 }), XA, -1, (EMB0 + EMB1) / 2 - 2, { parent: g })
  k.box(120, 0.2, 0.5, stone, XA, YQ, EMB1 + 0.2, { parent: g })
  // мол с «Пестелем»
  k.box(5, YQ + 1, 40, k.texN(slabTex(), 3, 25, { rough: 0.85 }), PIER_X, -1, EMB1 + 20, { parent: g })
  for (let z = EMB1 + 2; z < EMB1 + 40; z += 6) k.cyl(0.18, 0.22, 0.5, k.mat('#2a2826', { rough: 0.5, metal: 0.5 }), PIER_X + 2.2, YQ, z, { parent: g, seg: 8 })
  // земля за лавчонками — склон к городу
  terrain(k, { x0: XA - 70, x1: XA + 70, z0: -90, z1: EMB0 - 3, step: 4, tile: 12, h: hillA, mat: k.texN(slopeTex('yalta-hill', '#767a4c'), 1, 1, { rough: 1 }), parent: g })
  k.bake(g)
  moored(k)
  // сходни с «Пестеля» на мол
  const gw = k.group(GANG[0], GANG[1], GANG[2])
  const wood = k.tex(planks('#8a7458', { dir: 'h', n: 5, worn: 0.5, key: 'yalta-gang' }), [1, 1], { rough: 0.85 })
  const plank = k.box(1.2, 0.08, 4.4, wood, 2.6, 0, 0, { parent: gw })
  plank.rotation.z = -0.32
  plank.rotation.y = Math.PI / 2
  // лавчонки вдоль берега: будки с маркизами и вывесками
  const shops = k.group()
  const names = ['ФРУКТЫ', 'ТАБАК', 'ВОДЫ · МОРОЖЕНОЕ', 'ФОТОГРАФИЯ', 'ВИНА КРЫМА', 'ГАЗЕТЫ']
  const colors = [RED, '#2e5a7a', RED, '#5a7a3a', RED, '#2e5a7a']
  const shopWall = k.tex(planks('#e6dcc4', { dir: 'v', n: 8, worn: 0.4, key: 'yalta-shop' }), [1.6, 1.6], { rough: 0.85 })
  names.forEach((nm, i) => {
    const x = XA - 32 + i * 9.2
    k.box(6.4, 3.0, 4, shopWall, x, YQ, SHOPS_Z - 2, { parent: shops })
    k.box(6.8, 0.2, 4.4, k.mat('#8a6a4a', { rough: 0.8 }), x, YQ + 3.0, SHOPS_Z - 2, { parent: shops })
    k.box(4.4, 1.6, 0.05, k.mat('#2a2826', { rough: 0.6 }), x, YQ + 0.9, SHOPS_Z + 0.02, { parent: shops, cast: false })
    const t = signTex(`yalta-shop-${i}`, 4.8, 0.6, [{ text: nm, size: 0.3, color: PAPER, serif: true, ls: 0.1 }], { bg: '#2a2622', border: '#c9a24a', worn: 0.3, pad: 0.06 })
    k.plane(4.8, 0.55, k.mat('#ffffff', { map: t, rough: 0.6 }), x, YQ + 2.55, SHOPS_Z + 0.04, { parent: shops })
    const aw = k.mat('#ffffff', { map: awningTex(`shop-${i}`, colors[i]), transparent: true, side: THREE.DoubleSide, rough: 0.9 })
    const a = k.plane(6.0, 1.6, aw, x, YQ + 2.1, SHOPS_Z + 0.85, { parent: shops, rx: -50 })
    a.castShadow = true
  })
  k.bake(shops)
  // рестораны-поплавки: павильоны на понтонах у набережной, с флажками
  const fl = k.group()
  for (const [x, i] of [[XA - 50, 0], [XA - 36, 1]] as const) {
    k.box(9, 0.6, 5, k.mat('#5a4a3a', { rough: 0.8 }), x, -0.2, EMB1 + 4.2, { parent: fl })
    k.box(9, 0.08, 5, wood, x, 0.4, EMB1 + 4.2, { parent: fl })
    for (const [dx, dz] of [[-4.2, -2.2], [4.2, -2.2], [-4.2, 2.2], [4.2, 2.2]]) k.box(0.12, 2.6, 0.12, k.mat('#efe8d8', { rough: 0.8 }), x + dx, 0.48, EMB1 + 4.2 + dz, { parent: fl })
    const roofM = k.mat('#ffffff', { map: awningTex(`float-${i}`, i ? '#2e5a7a' : RED), transparent: true, side: THREE.DoubleSide, rough: 0.9 })
    k.plane(9.4, 5.4, roofM, x, 3.1, EMB1 + 4.2, { parent: fl, rx: -90 })
    for (let t = 0; t < 4; t++) {
      k.cyl(0.4, 0.4, 0.04, k.mat('#f2ece0', { rough: 0.8 }), x - 3 + t * 2, 1.2, EMB1 + 4.2, { parent: fl, seg: 12 })
      k.cyl(0.04, 0.04, 0.72, k.mat('#2a2826', { rough: 0.5 }), x - 3 + t * 2, 0.48, EMB1 + 4.2, { parent: fl, seg: 6 })
    }
    const tt = signTex(`yalta-float-${i}`, 4, 0.5, [{ text: i ? 'РЕСТОРАН «ПОПЛАВОК»' : 'РЕСТОРАН «МОРЕ»', size: 0.24, color: INK, serif: true, ls: 0.08 }], { bg: PAPER, border: INK, worn: 0.3, pad: 0.06 })
    k.plane(4, 0.5, k.mat('#ffffff', { map: tt, rough: 0.6 }), x, 2.75, EMB1 + 1.68, { parent: fl })
  }
  k.bake(fl)
  // ворота «Выход из порта»
  const gate = k.group(GATE_X, YQ, EMB0 + 2)
  for (const s of [-1, 1]) k.box(0.6, 3.2, 0.6, stone, s * 2.4, 0, 0, { parent: gate })
  k.box(5.6, 0.5, 0.6, stone, 0, 3.2, 0, { parent: gate })
  const gt = signTex('yalta-gate', 4, 0.5, [{ text: 'ВЫХОД ИЗ ПОРТА', size: 0.26, color: INK, ls: 0.12 }], { bg: PAPER, border: INK, worn: 0.3, pad: 0.06 })
  k.plane(3.8, 0.44, k.mat('#ffffff', { map: gt, rough: 0.6 }), 0, 3.45, 0.31, { parent: gate })
  k.bake(gate)
  // город и Ай-Петри
  town(k, XA - 60, XA + 60, SHOPS_Z - 12, hillA, 1)
  ridge(k, { x: XA, z: -330, w: 520, d: 170, h: 150, y: 20, peaks: 4, seed: 71, tile: 100, tops: [[-0.04, 0.4, 0.1]], tex: ridgeTex('yalta-aipetri', { rock: '#7a7468', snow: 0.98, grass: 0.45, tongues: 0 }) })
  // экипажи, автобус «Крымкурсо», автомобиль «Крымского шофера»
  const carriages = [carriage(k, XA - 4, EMB0 + 2.4, 0), carriage(k, XA + 2.6, EMB0 + 2.4, 0, CAB_HORSE_GREY)]
  const bus = charabanc(k, { x: XA + 26, z: EMB0 + 2.2, board: 'КРЫМКУРСО', color: '#5a6a48' })
  bus.root.position.y = YQ
  const car = motorcar(k, { x: XA - 9.5, z: EMB0 + 2.0, color: '#4a3a2a' })
  car.root.position.y = YQ
  const ct = signTex('yalta-shofer', 1.6, 0.36, [{ text: '«КРЫМСКИЙ ШОФЕР»', size: 0.13, color: PAPER, ls: 0.06 }], { bg: '#1c1915', border: '#c9a24a', worn: 0.2, pad: 0.05 })
  k.plane(1.4, 0.32, k.mat('#ffffff', { map: ct, rough: 0.6 }), -0.4, 0.75, 0.69, { parent: car.body })
  return { carriages, car, bus }
}

// ───────────── B. номер гостиницы ─────────────

interface Room {
  water: THREE.Mesh
  haze: THREE.Sprite[]
}

function room(k: Kit): Room {
  const g = k.group()
  const { x0, x1, z0, z1, h } = ROOM
  const wall = k.tex(plaster('#e6dcc6', { worn: 0.45, key: 'yalta-room' }), [3, 3], { rough: 0.9 })
  const floor = k.tex(planks('#9a7a56', { dir: 'h', n: 8, worn: 0.5, key: 'yalta-floor' }), [2, 2], { rough: 0.8 })
  k.box(x1 - x0, 0.1, z1 - z0, floor, XB, -0.1, (z0 + z1) / 2, { parent: g })
  // задняя стена с окном (раскалённый свет) и дверью в ванную справа
  k.extrude([[0, 0], [x1 - x0, 0], [x1 - x0, h], [0, h]], 0.2, wall, x0, 0, z0, { parent: g, holes: [[[2.4, 0.9], [4.6, 0.9], [4.6, 2.8], [2.4, 2.8]]] })
  for (const x of [x0 - 0.1, x1 + 0.1]) k.box(0.2, h, z1 - z0, wall, x, 0, (z0 + z1) / 2, { parent: g })
  k.box(x1 - x0 + 0.4, 0.12, z1 - z0, k.mat('#f2ece0', { rough: 0.9 }), XB, h, (z0 + z1) / 2, { parent: g })
  // ванная — выгородка справа: перегородка, ванна, душ на трубе
  k.box(0.1, h, 2.4, wall, XB + 2.0, 0, z0 + 1.2, { parent: g })
  const tile = k.mat('#dcdad2', { rough: 0.4 })
  k.box(2.4, 1.4, 0.04, tile, XB + 3.2, 0, z0 + 0.22, { parent: g, cast: false })
  k.box(1.6, 0.55, 0.8, k.mat('#efece4', { rough: 0.3 }), SHOWER[0], 0, SHOWER[2] + 0.2, { parent: g })
  const pipe = k.mat('#b8a070', { rough: 0.3, metal: 0.8 })
  rod(k, [SHOWER[0] + 0.5, 0.55, z0 + 0.3], [SHOWER[0] + 0.5, 2.4, z0 + 0.3], 0.02, pipe, g, 5)
  rod(k, [SHOWER[0] + 0.5, 2.4, z0 + 0.3], [SHOWER[0] + 0.2, 2.4, z0 + 0.7], 0.02, pipe, g, 5)
  k.cyl(0.1, 0.04, 0.08, pipe, SHOWER[0] + 0.2, 2.3, z0 + 0.7, { parent: g, seg: 10 })
  // кровати, стулья, брошенная одежда
  k.box(1.0, 0.5, 2.0, k.mat('#efe8d8', { rough: 0.9 }), x0 + 0.8, 0, z0 + 1.3, { parent: g })
  k.box(1.0, 0.5, 2.0, k.mat('#efe8d8', { rough: 0.9 }), x0 + 2.2 + 0.2, 0, z0 + 1.3, { parent: g })
  k.box(0.7, 0.04, 0.5, k.mat('#efebe0', { rough: 0.9 }), x0 + 1.4, 0.5, z0 + 0.6, { parent: g, ry: 20, cast: false })
  k.box(0.7, 0.04, 0.5, k.mat('#8f9196', { rough: 0.9 }), x0 + 2.6, 0.5, z0 + 0.8, { parent: g, ry: -15, cast: false })
  k.bake(g)
  // за окном — белое пекло; вода из душа — струя
  k.plane(3, 2.4, k.glow('#ffffff', 1, heatTex()), x0 + 3.5, 1.85, z0 - 0.4)
  const water = k.cyl(0.08, 0.15, 1.75, k.mat('#c8d8dc', { rough: 0.1, transparent: true, opacity: 0.45 }), SHOWER[0] + 0.2, 0.55, z0 + 0.7, { seg: 10, cast: false })
  const haze: THREE.Sprite[] = []
  for (let i = 0; i < 4; i++) haze.push(k.puff('#f8f0dc', 1.4, x0 + 3.5, 1.4 + i * 0.4, z0 + 0.2, 0.18))
  return { water, haze }
}

// ───────────── C. ночные улицы ─────────────

interface Night {
  lanterns: THREE.PointLight[]
  bricks: THREE.Mesh[]
}

function nightStreet(k: Kit): Night {
  const g = k.group()
  k.plane(80, 30, k.texN(slabTex(), 50, 18, { rough: 0.9 }), XC, 0, -2, { rx: -90, receive: true, parent: g })
  const wall = k.tex(plaster('#d8ceb6', { worn: 0.7, key: 'yalta-night' }), [3, 3], { rough: 0.9 })
  const roof = k.mat('#8a5a44', { rough: 0.8 })
  const dark = k.mat('#141414', { rough: 0.8 })
  // дома по обе стороны улицы, тёмные окна, распахнутые двери, трещины
  for (const [x, z, w, hh, ry] of [[XC - 14, -8, 9, 7, 0], [XC - 3, -8.4, 10, 8, 0], [XC + 9, -8, 9, 7, 0], [XC + 20, -8.2, 9, 7.6, 0]] as const) {
    k.box(w, hh, 8, wall, x, 0, z - 4, { parent: g, ry })
    const r = k.box(w + 0.6, 0.3, 9, roof, x, hh, z - 4, { parent: g })
    r.rotation.x = -0.12
    for (const dx of [-w * 0.3, 0, w * 0.3]) for (const y of [1.0, 4.4]) k.box(1.1, 1.6, 0.05, dark, x + dx, y, z + 0.02, { parent: g, cast: false })
    k.box(1.2, 2.4, 0.05, dark, x - w * 0.15, 0, z + 0.03, { parent: g, cast: false })
    // трещина по фасаду
    for (let i = 0; i < 5; i++) k.box(0.05, 0.9, 0.02, dark, x + w * 0.35 - i * 0.15, 2.4 + i * 0.7, z + 0.04, { parent: g, rz: 20 - i * 12, cast: false })
  }
  k.bake(g)
  // осыпавшаяся черепица и кирпичи на мостовой
  const brick = k.mat('#8a4a34', { rough: 0.9 })
  const rubble = k.group()
  for (let i = 0; i < 40; i++) k.box(0.24, 0.07, 0.12, brick, XC - 18 + ((i * 7.3) % 38), 0.01, -6.6 + ((i * 3.1) % 2.6), { parent: rubble, ry: i * 37, rz: (i % 3) * 8 })
  k.bake(rubble)
  // падающие кирпичи («Где-то с грохотом падали кирпичи») — тут же, для эффекта
  const bricks: THREE.Mesh[] = []
  for (let i = 0; i < 8; i++) bricks.push(k.box(0.24, 0.07, 0.12, brick, XC + 9, -10, -8, { cast: false }))
  // фонари в руках у людей — тёплые пятна
  const lanterns: THREE.PointLight[] = []
  for (const x of [XC - 6, XC + 6]) {
    const l = new THREE.PointLight(new THREE.Color('#ffb860'), 0, 9, 1.5)
    l.position.set(x, 1.4, -2)
    k.root.add(l)
    lanterns.push(l)
  }
  return { lanterns, bricks }
}

// ───────────── D. место без стен ─────────────

interface Dawn {
  crack: THREE.Group
  dust: THREE.Sprite[]
  steam: THREE.Sprite[]
  sunGlow: THREE.Sprite
}

function dawnPlace(k: Kit): Dawn {
  const g = k.group()
  const dry = k.texN(dryTex(), 1, 1, { rough: 1 })
  // пригорок: ровная площадка, дальше — спуск к городу и морю (+Z → вниз)
  terrain(k, { x0: XD - 90, x1: XD + 90, z0: -130, z1: 30, step: 3, tile: 8, h: (x, z) => (z < -6 ? Math.max(-38, -Math.pow((-z - 6) * 0.5, 1.4)) : z > 8 ? (z - 8) * 0.2 : 0) + (fbm(x / 7, z / 7, 2) - 0.5) * 0.6 * (Math.abs(x - XD) > 3 || Math.abs(z - SPOT[1]) > 3 ? 1 : 0), mat: dry, parent: g })
  // сухие кусты, камни
  const rock = k.mat('#8a8070', { rough: 0.95 })
  for (const [x, z, r, s] of [[XD - 8, -5, 0.6, 1], [XD + 7, -3, 0.5, 2], [XD - 5, 5, 0.7, 3], [XD + 11, -9, 0.9, 4]] as const) boulder(k, rock, x, 0.1, z, r, { seed: s, scale: [1.3, 0.6, 1] })
  k.bake(g)
  // за пригорком (−Z) склон уходит вниз — к городу и бухте
  const bay = k.texN(waterTex(), 30, 12, { rough: 0.2, metal: 0.1 })
  k.plane(1200, 580, bay, XD, -40, -410, { rx: -90 })
  town(k, XD - 70, XD + 70, -70, (_x, z) => Math.max(-38, -Math.pow(Math.max(0, -z - 6) * 0.5, 1.4)) + 0.2, 3)
  ridge(k, { x: XD + 470, z: -520, w: 1000, d: 160, h: 120, y: -40, peaks: 6, seed: 75, tile: 90, tex: ridgeTex('yalta-cape', { rock: '#6a6458', snow: 0.99, grass: 0.5, tongues: 0 }) })
  // пароход в бухте
  const st = k.group(XD - 60, -40, -230)
  k.box(5, 3, 30, k.mat('#1c1a1a', { rough: 0.6 }), 0, -1, 0, { parent: st, ry: 70 })
  k.box(4, 2, 14, k.mat('#e8e4d8', { rough: 0.6 }), 0, 2, 0, { parent: st, ry: 70 })
  k.cyl(0.8, 0.8, 5, k.mat('#1c1a1a', { rough: 0.6 }), 0, 4, 0, { parent: st, seg: 10 })
  k.bake(st)
  // трещина в земле — открывается при третьем ударе
  const crack = k.group(SPOT[0], 0, SPOT[1])
  const pit = k.mat('#0e0a08', { rough: 1 })
  const lip = k.mat('#6a5c48', { rough: 1 })
  const cg = new THREE.Shape()
  const pts: [number, number][] = []
  for (let i = 0; i <= 14; i++) {
    const t = i / 14
    pts.push([-2.2 + t * 4.4, Math.sin(t * Math.PI) * (0.45 + Math.sin(t * 9) * 0.12)])
  }
  for (let i = 14; i >= 0; i--) {
    const t = i / 14
    pts.push([-2.2 + t * 4.4, -Math.sin(t * Math.PI) * (0.4 + Math.cos(t * 7) * 0.12)])
  }
  pts.forEach(([x, y], i) => (i ? cg.lineTo(x, y) : cg.moveTo(x, y)))
  const hole = new THREE.Mesh(new THREE.ShapeGeometry(cg), pit)
  hole.rotation.x = -Math.PI / 2
  hole.position.y = 0.03
  crack.add(hole)
  // края трещины — вывернутые комья
  for (let i = 0; i < 12; i++) k.ball(0.16 + (i % 3) * 0.06, lip, -2 + (i % 6) * 0.8, 0.05, (i < 6 ? 1 : -1) * (0.45 + (i % 2) * 0.1), { parent: crack, scale: [1.4, 0.5, 1], seg: 6 })
  crack.visible = false
  // пыль — «в облачной пыли»
  const dust: THREE.Sprite[] = []
  for (let i = 0; i < 10; i++) dust.push(k.puff('#c8a888', 9, XD - 40 + i * 9, -30 + (i % 3) * 3, -48 - (i % 4) * 6, 0.3))
  // пар над пароходной трубой — сирена
  const steam: THREE.Sprite[] = []
  for (let i = 0; i < 4; i++) steam.push(k.puff('#f2ece2', 3, XD - 60, -34 + i, -230, 0))
  // багровое солнце в пыли
  const sunGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDisc('#ff8a5a', 'yalta-sun'), transparent: true, opacity: 0.35, depthWrite: false, fog: false }))
  sunGlow.scale.set(90, 90, 1)
  sunGlow.position.set(XD - 230, 50, -470)
  k.root.add(sunGlow)
  return { crack, dust, steam, sunGlow }
}

// ───────────── люди ─────────────

function people(k: Kit, views: Record<string, View3D>, P: Pier, R: Room, N: Night, D: Dawn): void {
  let clock = 0
  k.anim((t) => (clock = t))
  const at = (d: Doll, x: number, z: number, turn: number, pose: Pose, y = 0) => {
    d.place(x, z, turn).set({ ...STAND, ...pose })
    d.root.position.y = y
    d.update(clock, 0)
  }
  // адмиральский и серый костюмы — после недели пьянства в «винных яблоках»
  const ostap = doll(k, OSTAP_GREY, 0, 0, STAND)
  const ipp = doll(k, IPPOLIT_WHITE, 0, 0, STAND)
  addStains(k, ostap, OSTAP_GREY, 'rainbow').set(true)
  addStains(k, ipp, IPPOLIT_WHITE, 'apples').set(true)
  const ostapB = doll(k, OSTAP_BARE, 0, 0, STAND)
  const ippB = doll(k, IPP_BARE, 0, 0, STAND)
  const ostapD = doll(k, OSTAP_DAWN, 0, 0, STAND)
  const ippD = doll(k, IPP_DAWN, 0, 0, STAND)
  addStains(k, ostapD, OSTAP_DAWN, 'rainbow').set(true)
  addStains(k, ippD, IPP_DAWN, 'apples').set(true)
  for (const d of [ostap, ostapB, ostapD]) k.talker('ostap', d)
  for (const d of [ipp, ippB, ippD]) k.talker('ipp', d)
  const kisl = doll(k, KISL_SUMMER, 0, 0, STAND)
  const girls = BRICK_GIRLS.map((L) => doll(k, L, 0, 0, STAND))
  const greeters = [KURORT_M[1], KURORT_W[1], KURORT_M[3]].map((L) => doll(k, L, 0, 0, STAND))
  const drivers = [YALTA_DRIVER, YALTA_DRIVER].map((L) => doll(k, L, 0, 0, STAND))
  const busDriver = doll(k, DRIVER, 0, 0, STAND)
  const night = NIGHT_FOLK.map((L) => doll(k, L, 0, 0, STAND))
  // полотенца на бёдрах у голых
  const towel = k.mat('#f2eee4', { rough: 1 })
  for (const [d, L] of [[ostapB, OSTAP_BARE], [ippB, IPP_BARE]] as const) {
    const s = L.h / 1.75
    const tw = new THREE.Mesh(new THREE.CylinderGeometry(0.17 * s, 0.19 * s, 0.24 * s, 14), towel)
    tw.position.set(0, -0.06 * s, 0)
    tw.scale.set(1, 1, 0.84)
    d.pelvis.add(tw)
  }
  // зонтики девушек, платки
  const umbs = girls.map((d, i) => parasol(k, inHand(k, d, 'R', 0, -0.04, 0.03), ['#efe8d8', RED, '#9ab4c8'][i]))
  const kerch = girls.map((d) => {
    const h = inHand(k, d, 'L', 0, -0.04, 0.03)
    return k.plane(0.18, 0.18, k.mat('#f4f0e6', { rough: 0.9, side: THREE.DoubleSide }), 0, -0.1, 0.04, { parent: h })
  })
  // сто рублей в руке Остапа
  const money = inHand(k, ostap, 'R', 0, -0.07, 0.05)
  for (let i = 0; i < 4; i++) k.box(0.15, 0.003, 0.075, k.mat('#c8b07a', { rough: 0.9 }), 0, i * 0.003, 0.02, { parent: money, ry: i * 8, cast: false })
  // стулья: ночью Киса несёт его; на рассвете — на земле (целый → вскрытый → проваливается)
  const chairNight = gambsChair(k, 0, 0, 0)
  const chairDawn = gambsChair(k, SPOT[0] + 0.2, SPOT[1] + 0.2, 20, { ripped: true })
  chairDawn.cushion.visible = true
  chairDawn.ripped!.visible = false
  // кучера на козлах, шофёр автобуса
  P.carriages.forEach((c, i) => {
    c.root.add(drivers[i].root)
    at(drivers[i], 0.62, 0, 90, SITP(1.5, { armL: [60, -6, 50, -20], armR: [60, 6, 50, 20], bow: 6 }))
  })
  P.bus.body.add(busDriver.root)
  at(busDriver, P.bus.seats[4][0][0], P.bus.seats[4][0][2], 90, SITP(CHAR_SEAT, { armL: [60, -6, 50, -20], armR: [60, 6, 50, 20] }))

  const cueP = new Cue()
  const cueK = new Cue()
  let pairSt = '-'
  let kislSt = '-'
  let crowdSt = '-'
  let carT = 0
  let crackT = -1
  const all = [ostap, ipp, ostapB, ippB, ostapD, ippD]
  const setPair = (s: string) => {
    if (s === pairSt) return
    pairSt = s
    const id = cueP.next()
    for (const d of all) {
      d.root.visible = false
      d.root.rotation.x = 0
      if (d.root.parent !== k.root) k.root.add(d.root)
    }
    money.visible = s === 'back'
    chairNight.group.visible = s === 'wander'
    if (s === 'wander') {
      // «возьмите стул и несите его за мной»: прижат к груди
      ipp.torso.add(chairNight.group)
      chairNight.group.position.set(0, -0.62, 0.48)
      chairNight.group.rotation.set(0.12, 0, 0)
    }
    R.water.visible = s === 'shower'
    switch (s) {
      case 'land':
        // «Друзья первыми сошли на раскаленную набережную»
        ostap.root.visible = ipp.root.visible = true
        at(ostap, GANG[0] - 1.0, GANG[2] - 3.4, -120, { armL: HIP, head: [0, -6, 0] }, YQ)
        at(ipp, GANG[0] + 0.2, GANG[2] - 2.0, -130, { bow: -6, armL: ARMS.back, armR: ARMS.back, head: [0, -4, 0] }, YQ)
        void ostap.walkTo(GANG[0] - 5, EMB0 + 4.6, 0.9)
        void ipp.walkTo(GANG[0] - 3.6, EMB0 + 5.2, 0.8)
        break
      case 'chase':
        ostap.root.visible = ipp.root.visible = true
        at(ipp, GANG[0] - 3.6, EMB0 + 5.2, -100, { bow: -4, armL: ARMS.back, armR: ARMS.back, head: [0, -10, 0] }, YQ)
        at(ostap, GANG[0] - 5, EMB0 + 4.6, -90, { armL: [60, 10, 40, 0], armR: [20, -10, 30, 0], bow: 10 }, YQ)
        void (async () => {
          await ostap.walkTo(GATE_X + 4.0, EMB0 + 3.2, 3.2)
          if (cueP.live(id)) ostap.set({ turn: -90, armR: [70, -20, 50, -20], armL: HIP })
        })()
        break
      case 'back':
        ostap.root.visible = ipp.root.visible = true
        at(ipp, GANG[0] - 3.6, EMB0 + 5.2, -100, { bow: -4, armL: ARMS.back, armR: ARMS.back }, YQ)
        at(ostap, GANG[0] - 5.2, EMB0 + 4.8, 80, { armL: HIP, armR: [70, -20, 40, -10], head: [0, -4, 0] }, YQ)
        break
      case 'naked':
      case 'shower':
        // «сидя голыми на полу и поминутно бегая в ванную под душ»
        ostapB.root.visible = ippB.root.visible = true
        if (s === 'shower') at(ostapB, SHOWER[0] + 0.2, SHOWER[2] + 0.4, 0, { armL: [150, 20, 110, 0], armR: [150, -20, 110, 0], head: [0, -20, 0] }, 0.1)
        else at(ostapB, XB - 0.4, -0.6, 30, SITP(0.1, { lean: -10, armL: [-20, 30, 10, 0], armR: [-20, -30, 10, 0], head: [0, -10, 0] }))
        at(ippB, XB - 2.2, -1.2, 40, SITP(0.1, { bow: 20, armL: ARMS.lap, armR: [60, -10, 120, -40], head: [0, 20, 0] }))
        break
      case 'wander':
        // «блуждали вместе с паническими толпами»: Киса несёт стул
        ostap.root.visible = ipp.root.visible = true
        at(ostap, XC - 6, -1.6, 90, { armL: HIP, head: [-20, -6, 0] })
        at(ipp, XC - 7.4, -1.0, 90, { bow: 12, armR: CARRY, armL: [40, 10, 60, -20], head: [0, 10, 0] })
        void ostap.walkTo(XC + 8, -1.8, 0.55)
        void ipp.walkTo(XC + 6.6, -1.2, 0.5)
        break
      case 'open':
      case 'empty':
      case 'laugh':
        ostapD.root.visible = ippD.root.visible = true
        at(ostapD, SPOT[0] - 0.2, SPOT[1] + 0.9, 160, { bow: 46, armL: [70, 10, 30, 0], armR: [80, -10, 20, 0], head: [0, 24, 0] })
        if (s === 'laugh') at(ippD, SPOT[0] + 1.2, SPOT[1] + 0.8, -140, { bow: -16, armL: [40, 20, 120, 0], armR: [40, -20, 120, 0], head: [0, -26, 6] })
        else at(ippD, SPOT[0] + 1.2, SPOT[1] + 0.8, -140, { bow: 24, armL: [30, 10, 40, 0], armR: [30, -10, 40, 0], head: [0, 26, 0] })
        break
      case 'howl':
      case 'faint':
      case 'wake':
      case 'wake2': {
        ostapD.root.visible = ippD.root.visible = true
        // «встал на четвереньки и, оборотив помятое лицо к мутно-багровому солнечному диску, завыл»
        const ippOut = s === 'wake'
        if (ippOut) {
          // «Ипполит Матвеевич был без сознания» — навзничь
          at(ippD, SPOT[0] + 1.3, SPOT[1] + 1.6, 0, { armL: [20, 50, 10, 0], armR: [20, -40, 10, 0], head: [-30, 0, 0] }, 0.16)
          ippD.root.rotation.x = -1.45
        } else {
          // на четвереньках, лицом к солнцу — к востоку (−X)
          at(ippD, SPOT[0] + 1.4, SPOT[1] + 0.6, -110, SITP(0.12, { bow: 40, armL: [70, 20, 0, 0], armR: [70, -20, 0, 0], head: [0, -80, 0] }))
        }
        // Остап в обмороке — навзничь
        if (s === 'faint' || s === 'wake' || s === 'wake2') {
          if (s === 'faint') {
            at(ostapD, SPOT[0] - 0.7, SPOT[1] + 1.8, 0, { head: [30, 0, 0], armL: [20, 60, 10, 0], armR: [10, -70, 10, 0] }, 0.18)
            ostapD.root.rotation.x = -1.45
          } else {
            at(ostapD, SPOT[0] - 0.4, SPOT[1] + 1.4, 40, SITP(0.1, { bow: 10, armL: [-20, 30, 10, 0], armR: [40, -10, 60, -20], head: [-30, 10, 0] }))
          }
        } else at(ostapD, SPOT[0] - 1.2, SPOT[1] + 1.2, 120, { armL: [40, 20, 40, 0], armR: [40, -20, 40, 0], head: [0, -10, 0] })
        break
      }
    }
    void id
  }
  const setKisl = (s: string) => {
    if (s === kislSt) return
    kislSt = s
    const id = cueK.next()
    if (kisl.root.parent !== k.root) k.root.add(kisl.root)
    kisl.root.visible = s === 'run' || s === 'caught'
    carT = 0
    if (s === 'run') {
      // «вынырнул гражданин в чесучовом костюме и быстро зашагал к выходу из территории порта»
      at(kisl, XA - 1, EMB0 + 3.6, -95, { bow: 10, armL: [20, 10, 20, 0], armR: [-10, -10, 20, 0], head: [30, 0, 0] }, YQ)
      void kisl.walkTo(GATE_X + 2.4, EMB0 + 3.0, 1.6)
    } else if (s === 'caught') {
      at(kisl, GATE_X + 3.0, EMB0 + 3.0, 80, { bow: 8, armR: [60, -10, 30, 0], armL: ARMS.chest, head: [0, 8, 0] }, YQ)
    } else if (s === 'car') {
      // «удрал на автомобиле в Севастополь»
      P.car.body.add(kisl.root)
      at(kisl, P.car.seats[2][0], P.car.seats[2][2], 90, SITP(CAR_SEAT, { head: [-40, 0, 0] }))
      kisl.root.visible = true
    }
    void id
  }
  const setCrowd = (s: string) => {
    if (s === crowdSt) return
    crowdSt = s
    const pierOn = s === '1'
    girls.forEach((d, i) => {
      d.root.visible = pierOn
      at(d, XA + 4 + i * 1.6, EMB0 + 4.6 + (i % 2) * 0.8, -150 + i * 30, { armR: UMB, armL: [140, 30, 30, 0] }, YQ)
    })
    greeters.forEach((d, i) => {
      d.root.visible = pierOn
      at(d, XA - 1 + i * 2.2, EMB0 + 5.2 - (i % 2) * 0.6, 160 - i * 20, { armL: i === 1 ? [140, 30, 30, 0] : ARMS.down }, YQ)
    })
    night.forEach((d, i) => {
      d.root.visible = s === 'panic'
      at(d, XC - 9 + i * 4.6, -3.0 + (i % 2) * 2.2, (i % 2 ? -1 : 1) * 70 + 180, { armL: i % 2 ? ARMS.chest : [40, 10, 60, -20], armR: i === 2 ? [70, -10, 50, -10] : ARMS.chest, head: [0, -10, 0] })
    })
    for (const l of N.lanterns) l.intensity = s === 'panic' ? 7 : 0
  }
  k.flagHooks.push((f: Flags) => {
    setPair(f.pair ?? '')
    setKisl(f.kisl ?? '')
    setCrowd(f.crowd ?? '')
    const ch = f.chair ?? ''
    chairDawn.group.visible = ch === 'whole' || ch === 'ripped' || (ch === 'gone' && crackT >= 0 && crackT < 3)
    chairDawn.cushion.visible = ch === 'whole'
    chairDawn.ripped!.visible = ch === 'ripped' || ch === 'gone'
    const open = f.crack === 'open'
    if (open && crackT < 0) crackT = 0
    if (!open) crackT = -1
    D.crack.visible = open
    if (ch !== 'gone') chairDawn.group.position.y = 0
  })

  // третий удар: всё дрожит
  k.fx('quake', 2.6, (p) => {
    const a = Math.sin(p * Math.PI) * 0.12
    k.root.position.set(Math.sin(p * 90) * a, Math.sin(p * 70) * a * 0.4, Math.cos(p * 80) * a)
    if (p >= 1) k.root.position.set(0, 0, 0)
  })
  // где-то падают кирпичи
  k.fx('bricks', 2.4, (p) => {
    N.bricks.forEach((b, i) => {
      const q = clamp(p * 1.6 - i * 0.08, 0, 1)
      b.position.set(XC + 9 + (i - 4) * 0.4, 7 - q * q * 7 + 0.04, -7.6 + (i % 3) * 0.3)
      b.rotation.set(q * 9 + i, q * 5, 0)
    })
  })
  // пароходная сирена — пар над трубой
  k.fx('siren', 5, (p) => {
    D.steam.forEach((s, i) => {
      const q = clamp(p * 1.4 - i * 0.1, 0, 1)
      s.position.set(XD - 60 + q * 6, -34 + q * 10 + i, -230)
      s.material.opacity = q > 0 ? 0.7 * (1 - q) : 0
      s.scale.setScalar(3 + q * 10)
    })
  })

  const hp = new THREE.Vector3()
  const follow = (view: View3D, d: Doll, w = 1.5, h = 1.15) => {
    d.head.getWorldPosition(hp)
    view.at = [hp.x, hp.y - 0.12, hp.z]
    view.w = w
    view.h = h
    let a = d.v.turn ?? 0
    const par = d.root.parent
    if (par && par !== k.root) a += (par.rotation.y * 180) / Math.PI
    while (a > 180) a -= 360
    while (a < -180) a += 360
    view.yaw = Math.max(-60, Math.min(60, a * 0.55))
    view.pitch = 6
  }
  k.anim((t, dt) => {
    // девушки вращают зонтики, машут платками
    umbs.forEach((u, i) => (u.rotation.y = t * (1.4 + i * 0.3)))
    kerch.forEach((kc, i) => (kc.rotation.z = Math.sin(t * 6 + i) * 0.6))
    girls.forEach((d, i) => {
      if (d.root.visible) d.v.armL0 = 130 + Math.sin(t * 5 + i) * 25
    })
    // автомобиль с Кислярским уезжает
    if (kislSt === 'car') {
      carT += dt
      const dist = Math.max(0, carT - 0.6)
      const x = XA - 9.5 - dist * dist * 1.2 - dist * 2
      P.car.root.position.x = x
      rollMotorcar(P.car, -x)
      views.car.at = [clamp(x, XA - 40, XA - 6) + 2, YQ + 1.2, EMB0 + 2]
    } else P.car.root.position.x = XA - 9.5
    // кони переминаются
    for (const c of P.carriages) c.horse.walk = 0
    // душ: вода льётся; маревом дрожит окно
    if (R.water.visible) R.water.scale.set(1 + Math.sin(t * 30) * 0.05, 1, 1 + Math.cos(t * 27) * 0.05)
    R.haze.forEach((s, i) => {
      s.position.y = 1.2 + ((t * 0.3 + i * 0.25) % 1) * 1.6
      s.material.opacity = 0.16 * Math.sin(((t * 0.3 + i * 0.25) % 1) * Math.PI)
    })
    // ночные фонари мигают
    N.lanterns.forEach((l, i) => {
      if (l.intensity > 0) l.intensity = 6 + Math.sin(t * 9 + i * 2) * 1.2
    })
    // трещина: стул проваливается
    if (crackT >= 0) {
      crackT += dt
      const q = smooth(0.3, 2.4, crackT)
      D.crack.scale.set(1, 1, 0.2 + q * 0.8)
      chairDawn.group.position.y = -q * 1.6
      chairDawn.group.rotation.z = q * 0.4
      if (crackT > 2.6) chairDawn.group.visible = false
    }
    // пыль тянется, солнце дрожит
    D.dust.forEach((s, i) => {
      s.position.x += Math.sin(t * 0.2 + i) * 0.01
    })
    D.sunGlow.material.opacity = 0.3 + Math.sin(t * 0.7) * 0.05
    // ночные люди переминаются
    night.forEach((d, i) => {
      if (d.root.visible) d.v.headY = Math.sin(t * 0.9 + i) * 30
    })
    // Киса воет — голова запрокинута, тело качается
    if (pairSt === 'howl' || pairSt === 'faint') ippD.v.headX = -70 + Math.sin(t * 2) * 6
    if (pairSt === 'laugh') ippD.v.bow = -16 + Math.sin(t * 14) * 4
    // говорящие
    for (const d of [ostap, ostapB, ostapD]) if (d.root.visible) follow(views.ostap, d)
    for (const d of [ipp, ippB, ippD]) if (d.root.visible) follow(views.ipp, d)
    if (kisl.root.visible) follow(views.kisl, kisl, 2.0, 1.6)
    if (ippD.root.visible) {
      follow(views.chin, ippD, 0.8, 0.6)
      views.chin.at[1] -= 0.04
      // «увидел рядом с собой… подбородок»: взгляд со стороны очнувшегося Остапа, а не с ног лежащего
      if (pairSt === 'wake') {
        views.chin.yaw = -52
        views.chin.pitch = 14
      }
    }
    if (pairSt === 'wander') {
      ostap.head.getWorldPosition(hp)
      views.wander.at = [hp.x - 1.2, 1.4, -1.2]
    }
    if (pairSt === 'land' || pairSt === 'chase') {
      ostap.head.getWorldPosition(hp)
      views.gangway.at = [hp.x + 1, YQ + 1.3, hp.z]
    }
  })
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  // «в изнуряющее солнечное утро»
  morning: {
    sky: ['#7e9cb8', '#d4d8d2', '#f4e8cc'],
    sun: { dir: [0.5, 0.7, 0.55], color: '#fff2d6', power: 3.4 },
    hemi: { sky: '#e4e2da', ground: '#6a6048', power: 1.25 },
    fog: { color: '#e8e2d0', density: 0.0018 },
    exposure: 1.18,
    sat: 0.46,
    vignette: 0.42,
  },
  // «От жары не было спасенья»
  day: {
    sky: ['#a8b4b8', '#e4e0d2', '#f8ecd0'],
    sun: { dir: [0.2, 0.85, 0.5], color: '#fff6e0', power: 3.6 },
    hemi: { sky: '#f0ece0', ground: '#8a7458', power: 1.4 },
    fog: { color: '#f0e8d4', density: 0.002 },
    exposure: 1.2,
    sat: 0.44,
    vignette: 0.44,
  },
  // ночь землетрясения
  night: {
    sky: ['#04060a', '#0c121a', '#1a2028'],
    sun: { dir: [-0.4, 0.6, 0.6], color: '#9ab0c8', power: 0.7 },
    hemi: { sky: '#34405a', ground: '#141210', power: 0.8 },
    fog: { color: '#10141a', density: 0.004 },
    exposure: 1.85,
    sat: 0.4,
    stars: 0.6,
    lit: true,
    ink: '#06070a',
    paper: '#e2d8c8',
    vignette: 0.64,
  },
  // «взошедшему в облачной пыли солнцу»: мутно-багровый диск
  dawn: {
    sky: ['#5a5464', '#b48a78', '#e09a6a'],
    sun: { dir: [-0.6, 0.16, -0.7], color: '#ff9a6a', power: 2.2 },
    hemi: { sky: '#b8a0a0', ground: '#4a3a30', power: 1.2 },
    fog: { color: '#c89a80', density: 0.0019 },
    exposure: 1.3,
    sat: 0.5,
    disc: { pos: [XD - 230, 50, -470], r: 16, color: '#e05a3a', glow: 0.7 },
    vignette: 0.5,
  },
}

const views: Record<string, View3D> = {
  // A. пристань
  wide: { at: [XA - 2, 3.4, -4], w: 30, h: 17, pitch: 6 },
  shops: { at: [XA - 14, 2.6, SHOPS_Z], w: 22, h: 12, pitch: 4 },
  floats: { at: [XA - 42, 1.8, EMB1 + 3], w: 26, h: 13, yaw: 16, pitch: 10 },
  pier: { at: [XA + 3, 1.8, EMB0 + 2.4], w: 22, h: 11, pitch: 6 },
  carriage: { at: [XA - 4.2, YQ + 1.5, EMB0 + 2.4], w: 4.6, h: 3.2, yaw: 18, pitch: 8 },
  bus: { at: [XA + 26, YQ + 1.4, EMB0 + 2.2], w: 8.4, h: 5, yaw: 10, pitch: 6 },
  girls: { at: [XA + 5.6, YQ + 1.3, EMB0 + 5.0], w: 6, h: 3.8, yaw: -8, pitch: 6 },
  gangway: { at: [GANG[0] - 2, YQ + 1.3, GANG[2] - 2], w: 9, h: 5.6, yaw: 20, pitch: 6 },
  crowd: { at: [XA + 3, YQ + 1.2, EMB0 + 5], w: 12, h: 6.4, pitch: 6 },
  kisl: { at: [XA, YQ + 1.4, EMB0 + 3.6], w: 2.0, h: 1.6 },
  gate: { at: [GATE_X + 2.6, YQ + 1.8, EMB0 + 3.0], w: 9, h: 5.8, yaw: 10, pitch: 5 },
  car: { at: [XA - 8, YQ + 1.2, EMB0 + 2], w: 10, h: 6, yaw: 8, pitch: 6 },
  // B. номер
  room: { at: [XB, 1.35, -1.4], w: 9.2, h: 5.0, pitch: 3 },
  floor: { at: [XB - 1.2, 0.6, -0.9], w: 4.6, h: 2.8, yaw: 10, pitch: 14 },
  shower: { at: [SHOWER[0] + 0.2, 1.4, SHOWER[2] + 0.4], w: 2.6, h: 2.6, yaw: -12, pitch: 4 },
  window: { at: [ROOM.x0 + 3.5, 1.85, ROOM.z0 + 0.3], w: 3.8, h: 2.8, pitch: 2 },
  // C. ночь
  night: { at: [XC, 3.2, -4], w: 26, h: 14, pitch: 6 },
  wander: { at: [XC, 1.4, -1.2], w: 8, h: 5, yaw: 10, pitch: 6 },
  panic: { at: [XC, 1.4, -1.8], w: 16, h: 9, pitch: 7 },
  // D. рассвет
  dawn: { at: [XD + 8, 6, -40], w: 60, h: 34, yaw: 18, pitch: 4, near: 6 },
  open: { at: [SPOT[0] + 0.3, 0.9, SPOT[1] + 0.6], w: 4.6, h: 3, yaw: 14, pitch: 10 },
  chair: { at: [SPOT[0] + 0.2, 0.55, SPOT[1] + 0.2], w: 1.6, h: 1.2, yaw: 20, pitch: 30 },
  crack: { at: [SPOT[0], 0.4, SPOT[1]], w: 6, h: 3.8, yaw: 10, pitch: 24 },
  howl: { at: [SPOT[0] + 1.2, 0.8, SPOT[1] + 0.6], w: 4.4, h: 3, yaw: -30, pitch: 6 },
  faint: { at: [SPOT[0] + 0.3, 0.6, SPOT[1] + 1.0], w: 4.8, h: 3, yaw: 10, pitch: 18 },
  chin: { at: [SPOT[0] + 1.4, 0.4, SPOT[1] + 0.2], w: 0.8, h: 0.6, yaw: 40, pitch: 10 },
  sun: { at: [XD - 230, 50, -470], w: 160, h: 110, yaw: -20, pitch: -3, near: 20 },
  bay: { at: [XD - 50, -32, -220], w: 120, h: 70, yaw: 10, pitch: 6, near: 20 },
  town: { at: [XD, -30, -58], w: 60, h: 36, yaw: 6, pitch: 30, near: 10 },
  // говорящие — за куклой
  ostap: { at: [XA, 1.8, 0], w: 1.5, h: 1.15 },
  ipp: { at: [XA, 1.7, 0], w: 1.5, h: 1.15 },
}

export const yalta3d: Scene3D = {
  id: 'yalta',
  title: 'Ялта',
  fov: 30,
  shadow: { center: [XA, 1, -2], size: 18 },
  shadowFollow: true,
  cast: [OSTAP_GREY, IPPOLIT_WHITE, OSTAP_BARE, IPP_BARE, OSTAP_DAWN, IPP_DAWN, KISL_SUMMER, ...BRICK_GIRLS, KURORT_M[1], KURORT_W[1], KURORT_M[3], YALTA_DRIVER, DRIVER, ...NIGHT_FOLK],
  beasts: [CAB_HORSE, CAB_HORSE_GREY],
  defaultTime: 'morning',
  times,
  liveViews: true,
  build(k) {
    const P = pier(k)
    const R = room(k)
    const N = nightStreet(k)
    const D = dawnPlace(k)
    people(k, yalta3d.views, P, R, N, D)
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(yalta3d.hotspots)) k.ball(0.05, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
  },
  views,
  hotspots: {
    carriage: [XA - 4.3, YQ + 2.3, EMB0 + 2.4],
    shower: [SHOWER[0] + 0.2, 2.3, SHOWER[2] + 0.7],
    chair: [SPOT[0] + 0.2, 0.55, SPOT[1] + 0.2],
  },
}
