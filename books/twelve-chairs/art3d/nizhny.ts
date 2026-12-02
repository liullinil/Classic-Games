// Нижний Новгород: пристань Волжского госпароходства — в объёме (глава XXXI «Волшебная ночь на Волге»).
// «Влево от пассажирских дебаркадеров Волжского государственного речного пароходства, под надписью: «Чаль за кольца,
// решетку береги, стены не касайся», стоял великий комбинатор»; «Над пристанями хлопали флаги. Дым, курчавый как
// цветная капуста, валил из пароходных труб. Шла погрузка парохода «Антон Рубинштейн», стоявшего у дебаркадера № 2.
// Грузчики вонзали железные когти в тюки хлопка, на пристани выстроились в каре чугунные горшки, лежали мокросоленые
// кожи, бунты проволоки, ящики с листовым стеклом, клубки сноповязального шпагата, жернова, двухцветные костистые
// сельскохозяйственные машины, деревянные вилы, обшитые дерюгой корзинки с молодой черешней и сельдяные бочки»;
// «весь аппарат, прибывший из Москвы, в ожидании погрузки устроил бивак на пристани»; «Разворачиваясь против
// течения, подходил пароход «Скрябин»»; «По городским спускам бежали тиражные служащие»; «выбежали из трактира
// «Плот»»; «простирал руки то к кремлевским высотам, то к капитану, стоявшему на мостике»; «Тиражные колеса были
// привезены на фордовском фургончике»; «В верхнем городе зажглись лампы и фонари. С рынка в Почаевском овраге
// донеслись хрипы граммофонов»; «Лязг лебедки губил все остальные звуки».
//
// Устройство (зритель с реки смотрит в −Z, на город; Волга течёт к −X, вверх по течению — +X, к Оке и ярмарке):
//  · Набережная: подпорная стена из гранита (лицом к реке, z = WALL_Z) с кольцами и надписью «Чаль за кольца…»;
//    на стене — чугунная решётка верхней набережной с фонарями; внизу — нижняя набережная (QUAY) до кромки воды.
//    Слева — спуск с верхней набережной к воде и трактир «Плот» на плоту; ещё левее и выше — Почаевский овраг с
//    рынком (лотки, граммофоны). За стеной — склон с садами, по гребню — красные стены и башни кремля, справа —
//    верхний город и Рождественская церковь.
//  · Дебаркадер № 1 (D1) — открытый понтон напротив середины: на нём бивак тиража (столы друг на друге, несгораемый
//    шкаф с часовым, стулья, пресс и фанера театра Колумба). У него швартуется «Скрябин» (parts/skryabin.ts) — левым
//    бортом к понтону, сходни посередине. Правее — дебаркадер № 2 (D2) с домиком и «Антон Рубинштейн» под
//    погрузкой; грузы на набережной у D2 и у моста на D1 (машинистки сидят на бунтах проволоки, эспаньолка — на
//    жернове). На набережной у моста — фордовский фургончик с тиражными колёсами.
//  · Каюты «Скрябина» видны в разрезе с реки (правый борт): тиражный зал, салон, каюты завхоза, машинисток,
//    режиссёра, коридор, каюта Остапа (стена сама исчезает, когда камера смотрит в каюту вблизи).
//
// Время: day (день) · evening (вечер) · sunset («Солнце побагровело и свалилось за горизонт») · dusk (зажглись огни).
// Флаги:
//   ostap = wall (под надписью) | pier (на дебаркадере, у стульев) | shout («Бросьте стул!») | look (зло смотрит на
//           пароход) | run (бежит по сходням) | stop (задержан у входа, кричит толстенькому) | cabin (в каюте завхоза,
//           сидит) | deal (сидит, торгуется) | deck (гуляет вдоль борта по верхней палубе, руки в карманах) | press
//           (следит за прессом, спиной к берегу) | call (у сходен машет Кисе) | board (на галерее с Кисой) | speech
//   ipp   = wall | worry | pier | chair (волочёт стул в сторонку) | drop (бросил стул) | shore (один на дебаркадере) |
//           signal (делает знаки) | squeak (кричит) | run (взбегает по сходням) | board
//   ship  = come (подходит, разворачиваясь против течения) | moored (у дебаркадера); без флага — его нет
//   bivouac = 1 (бивак сидит) | live (оживился: бегут служащие, Плащук, звуковое оформление, крючники над кассой,
//           Жоржетта, Симбиевич, кинооператор) | gone (всё погружено, дебаркадер пуст)
//   band  = pass (музыканты идут по дебаркадеру) · zvuk = run | look (с инструментами) | salon (в салоне парохода)
//   wheels = hall (колёса уже в тиражном зале) · press = hang (пресс на гаке, опускают в трюм) | hold (в трюме)
//   inside = 1 (вечер: в зале работают, машинистки печатают, эспаньолка вешает таблички, на корме — столы)
//   salon = 1 (Сестрин и Сережа в салоне)
//   georgette = up (Жоржетта взбегает по сходням) · kino = carry (кинооператор несёт аппарат над головами)
//   (оба — только при bivouac = live); ostap = key — на верхней палубе разглядывает ключ от каюты
//   argue = 1 (член комиссии и завхоз на галерее) · zavkhoz = cabin | gang | ask | away · mura = run
//   gang = off (сходни сняты)
// Эффекты: gudok (гудок: пар, сдвинулись облака).
// Говорящие: ostap, zavkhoz, chlenkom, kontroler, zvuk, sestrin, seryozha (виды следуют за куклами — liveViews).
// Предметы: sign, bales, pots, plates, safe, binocular, shields, wheels, chairs, instruments, money, key, belt.

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Doll, type Pose } from '../../../src/stage3d/doll'
import type { Flags, Kit, V3 } from '../../../src/stage3d/kit'
import { canvasTex, planks, softDisc, speckle, stains } from '../../../src/stage3d/textures'
import {
  BALALAECHNIK,
  CAPTAIN,
  CHLENKOM,
  ESPANOLKA,
  GEORGETTE,
  IPPOLIT_REGROWN_HAT,
  KINO,
  KRYUCHNIK,
  MECHNIKOV,
  MURA,
  MUSICIAN,
  OSTAP_DANDY,
  PERSICK,
  PLASHCHUK,
  SENTRY,
  SERYOZHA,
  SESTRIN,
  SIMBIEVICH,
  TYPIST_A,
  TYPIST_B,
  ZAVKHOZ,
  ZVUK,
} from './cast/ch31'
import { chairSet, type ChairSpot } from './parts/cutaway'
import { chairMats, gambsChair } from './parts/gambs'
import { burlapTex, suitcase } from './parts/luggage'
import { deskTpl, officeMats, safeTpl, stamp, tableTpl } from './parts/office'
import { brass, crowdMass, drum, flag, fordTT, helicon, trumpet, wbox } from './parts/parade'
import { rod } from './parts/shapes'
import { churn, hydraulicPress, lotteryWheels, puffSmoke, puffSteam, ROOMS, shipRig, SK, skryabin, type Skryabin } from './parts/skryabin'
import { slopeTex } from './parts/summer'
import { brickTex, cobbleTex, fitText, inHand, plateTex, slabTex } from './parts/town'
import { river, steamer } from './parts/volga'
import { Walker } from './parts/walker'

const D2R = Math.PI / 180
const clamp01 = (x: number) => Math.min(1, Math.max(0, x))
const smooth = (x: number) => {
  const t = clamp01(x)
  return t * t * (3 - 2 * t)
}

// ───────────── размеры ─────────────

/** Подпорная стена (лицом к реке), нижняя набережная, кромка воды, верхняя набережная. */
const WALL_Z = -7
const QUAY = 1.3
const EDGE = -1
const TOP = 5.6
/** Дебаркадеры: № 1 (для «Скрябина»), № 2 («Антон Рубинштейн»). */
const D1 = { x0: -13, x1: 13, z0: 0.6, z1: 6.4, y: 1.0 }
const D2 = { x0: 30, x1: 58, z0: 0.6, z1: 6.4, y: 1.0 }
/** «Скрябин» у дебаркадера: середина корпуса; «Антон Рубинштейн». */
const SX = 0
const SZ = D1.z1 + SK.PZ + 0.05
const AR = { x: 44, z: D2.z1 + 4.35 }
/** Мостки с набережной на дебаркадеры (x). */
const BR1 = [-8, 8]
const BR2 = [34, 52]
/** Концессионеры под надписью. */
const SIGN_X = -24
/** Сходни: от дебаркадера к галерее левого борта. */
const GX = SX + (SK.GANG.x0 + SK.GANG.x1) / 2
const G_LOW: V3 = [GX, D1.y, D1.z1 - 0.25]
const G_TOP: V3 = [GX, SK.DECK - 0.05, SZ - SK.HB + 0.05]
/** Точка на пароходе (оси парохода → мир, пароход у дебаркадера). */
const on = (lx: number, ly: number, lz: number): V3 => [SX + lx, ly, SZ + lz]
/** Высота земли склона за стеной. */
function hillY(x: number, z: number): number {
  if (z >= -15) return TOP
  const u = clamp01((-15 - z) / 55)
  let y = TOP + (44 - TOP) * (u * u * (3 - 2 * u))
  y += Math.sin(x * 0.07 + z * 0.05) * 1.2 * Math.sin(u * Math.PI) + Math.sin(x * 0.19 - z * 0.11) * 0.5 * u
  // Почаевский овраг — вырез в склоне левее кремля
  const rav = Math.exp(-(((x + 36) / 7) ** 2))
  const floor = TOP + 0.32 * (-15 - z)
  if (y > floor) y -= (y - floor) * rav
  // справа, за Рождественской, склон положе — там верхний город
  return y
}

// ───────────── фактуры ─────────────

/** Гранитная кладка подпорной стены: крупные квадры, потёки у воды. */
function graniteTex(): THREE.CanvasTexture {
  return canvasTex('nn-granite', 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#5c5852'
    ctx.fillRect(0, 0, w, h)
    const rows = 6
    const rh = h / rows
    for (let r = 0; r < rows; r++) {
      const off = r % 2 ? 64 : 0
      for (let x = -off; x < w; x += 128) {
        const k = 0.8 + rnd() * 0.35
        ctx.fillStyle = `rgb(${Math.round(128 * k)},${Math.round(122 * k)},${Math.round(112 * k)})`
        ctx.fillRect(x + 3, r * rh + 3, 122, rh - 5)
      }
    }
    speckle(ctx, w, h, rnd, 9000, 0.14)
    stains(ctx, w, h, rnd, 14, 0.25, 0.2)
  })
}

/** Надпись на стене для гребцов: белёная доска, чёрные буквы. */
function signTexN(): THREE.CanvasTexture {
  return canvasTex('nn-chal', 1024, 300, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#e8e2d0'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = '#1c1915'
    ctx.lineWidth = 8
    ctx.strokeRect(14, 14, w - 28, h - 28)
    const lines = ['ЧАЛЬ ЗА КОЛЬЦА,', 'РЕШЕТКУ БЕРЕГИ,', 'СТЕНЫ НЕ КАСАЙСЯ']
    lines.forEach((t, i) => fitText(ctx, t, w / 2, 62 + i * 88, 74, w - 80, { weight: 700, color: '#1c1915', ls: 0.1 }))
    stains(ctx, w, h, rnd, 12, 0.22, 0.2)
    speckle(ctx, w, h, rnd, 3000, 0.1)
  })
}

/** Вывески пристаней. */
function boardTexN(key: string, text: string, w = 1024, h = 128, bg = '#1e2a3a', fg = '#efe9dc'): THREE.CanvasTexture {
  return canvasTex(`nn-board:${key}`, w, h, (ctx, cw, ch, rnd) => {
    ctx.fillStyle = bg
    ctx.fillRect(0, 0, cw, ch)
    fitText(ctx, text, cw / 2, ch / 2 + 2, ch * 0.56, cw - 40, { weight: 600, color: fg, ls: 0.1 })
    stains(ctx, cw, ch, rnd, 6, 0.2, 0.3)
  })
}

// ───────────── декорация ─────────────

interface World {
  water: ReturnType<typeof river>
  rub: ReturnType<typeof steamer>
  rubSmoke: THREE.Sprite[]
  townLit: THREE.Object3D[]
  clouds: THREE.Sprite[]
  gang: THREE.Group
  bivouac: THREE.Group
  luggage: THREE.Group
  dragChair: THREE.Group
  van: { root: THREE.Group; wheels: THREE.Group }
  press: THREE.Group
  safe: THREE.Group
  runners: THREE.Mesh
  gapers: THREE.Mesh
  gramo: THREE.Group[]
  lamps: THREE.PointLight[]
  glows: THREE.Sprite[]
}

function embankment(k: Kit): Pick<World, 'townLit'> {
  const granite = k.tex(graniteTex(), [4, 3], { rough: 0.9 })
  const slab = k.tex(slabTex(), [2, 2], { rough: 0.9 })
  const cobble = k.tex(cobbleTex(), [2.2, 2.2], { rough: 0.95 })
  const g = k.group()
  // нижняя набережная: плиты, гранитная кромка
  wbox(k, 240, QUAY + 0.6, EDGE - WALL_Z, slab, 0, -0.6, (WALL_Z + EDGE) / 2, { parent: g })
  wbox(k, 240, 0.25, 0.5, granite, 0, QUAY - 0.2, EDGE - 0.25, { parent: g })
  // подпорная стена и верхняя набережная (сплошная насыпь), сверху — мостовая
  wbox(k, 240, TOP - QUAY + 0.5, 8, granite, 0, QUAY - 0.5, WALL_Z - 4, { parent: g })
  k.plane(240, 8, cobble, 0, TOP + 0.006, WALL_Z - 4, { parent: g, rx: -90, receive: true })
  // спуск с верхней набережной к воде — клин вдоль стены
  k.extrude(
    [
      [-76, TOP],
      [-46, QUAY + 0.02],
      [-46, QUAY - 0.1],
      [-76, QUAY - 0.1],
    ],
    2.4,
    granite,
    0,
    0,
    WALL_Z + 2.4,
    { parent: g },
  )
  // парапет спуска со стороны реки
  const par = k.extrude(
    [
      [-76, TOP + 0.6],
      [-46, QUAY + 0.62],
      [-46, QUAY],
      [-76, TOP],
    ],
    0.3,
    granite,
    0,
    0,
    WALL_Z + 2.7,
    { parent: g },
  )
  void par
  k.bake(g)
  // чугунная решётка поверху стены: каменные тумбы и прутья (копиями)
  const iron = k.mat('#1c1b1a', { rough: 0.5, metal: 0.5 })
  const stone = k.mat('#7a746a', { rough: 0.9 })
  const bars = new THREE.InstancedMesh(new THREE.BoxGeometry(0.025, 0.95, 0.025).translate(0, 0.475, 0), iron, 1200)
  const piers = new THREE.InstancedMesh(new THREE.BoxGeometry(0.42, 1.2, 0.42).translate(0, 0.6, 0), stone, 50)
  const m = new THREE.Matrix4()
  let nb = 0
  let np = 0
  for (let x = -118; x < 118; x += 0.18) {
    if (x > -76 && x < -70) continue
    if (nb < 1200) bars.setMatrixAt(nb++, m.makeTranslation(x, TOP, WALL_Z - 0.12))
  }
  for (let x = -114; x < 118; x += 6) if (np < 50 && !(x > -77 && x < -69)) piers.setMatrixAt(np++, m.makeTranslation(x, TOP, WALL_Z - 0.2))
  bars.count = nb
  piers.count = np
  for (const im of [bars, piers]) {
    im.instanceMatrix.needsUpdate = true
    im.castShadow = true
    im.receiveShadow = true
    im.computeBoundingSphere()
    k.root.add(im)
  }
  for (const y of [TOP + 0.12, TOP + 0.95]) k.box(236, 0.04, 0.04, iron, 0, y, WALL_Z - 0.12, { cast: false })
  // кольца в стене для причаливания
  const rings = new THREE.InstancedMesh(new THREE.TorusGeometry(0.16, 0.025, 6, 14), iron, 40)
  let nr = 0
  for (let x = -110; x < 110; x += 6) rings.setMatrixAt(nr++, m.makeTranslation(x + 3, QUAY + 0.75, WALL_Z + 0.05))
  rings.count = nr
  rings.instanceMatrix.needsUpdate = true
  rings.computeBoundingSphere()
  k.root.add(rings)
  // надпись «Чаль за кольца…»
  const sg = k.group(SIGN_X, QUAY + 2.05, WALL_Z + 0.006)
  k.plane(6.4, 1.88, k.mat('#ffffff', { map: signTexN(), rough: 0.85 }), 0, 0.94, 0.004, { parent: sg })
  // фонари верхней набережной (вечером горят)
  const lampM = k.mat('#1c1b1a', { rough: 0.5, metal: 0.5 })
  const townLit: THREE.Object3D[] = []
  const glowM = k.glow('#ffd890', 0.95)
  for (let x = -100; x <= 100; x += 14) {
    const lg = k.group(x, TOP, WALL_Z - 0.9)
    k.cyl(0.05, 0.08, 3.6, lampM, 0, 0, 0, { parent: lg, seg: 8 })
    k.cyl(0.16, 0.1, 0.34, k.mat('#e8e0c8', { rough: 0.3, transparent: true, opacity: 0.7 }), 0, 3.6, 0, { parent: lg, seg: 8, cast: false })
    k.cyl(0.04, 0.2, 0.14, lampM, 0, 3.94, 0, { parent: lg, seg: 8, cast: false })
    const bulb = k.ball(0.11, glowM, 0, 3.78, 0, { parent: lg, seg: 8, cast: false })
    townLit.push(bulb)
  }
  return { townLit }
}

/** Склон, кремль, верхний город, Почаевский овраг, Рождественская церковь. */
function city(k: Kit, townLit: THREE.Object3D[]): { gramo: THREE.Group[] } {
  // склон — карта высот
  const geo = new THREE.PlaneGeometry(380, 150, 76, 40)
  geo.rotateX(-Math.PI / 2)
  geo.translate(0, 0, -15 - 75)
  const pos = geo.attributes.position as THREE.BufferAttribute
  for (let i = 0; i < pos.count; i++) pos.setY(i, hillY(pos.getX(i), pos.getZ(i)))
  geo.computeVertexNormals()
  const slope = new THREE.Mesh(geo, k.tex(slopeTex('nn-slope', '#66704a'), [10, 10], { rough: 1 }))
  slope.receiveShadow = true
  k.root.add(slope)
  // сады на склоне (копиями): кроны купами, двух оттенков
  const m = new THREE.Matrix4()
  const q = new THREE.Quaternion()
  const sc = new THREE.Vector3()
  const p = new THREE.Vector3()
  const crownGeo = new THREE.IcosahedronGeometry(1, 1)
  const crowns = [k.mat('#4a5634', { rough: 1, flat: true }), k.mat('#5e6a40', { rough: 1, flat: true })].map((mat) => new THREE.InstancedMesh(crownGeo, mat, 260))
  const cnt = [0, 0]
  for (let c = 0; c < 110; c++) {
    const cx = -150 + ((c * 131.7) % 300)
    const cz = -26 - ((c * 47.3) % 44)
    if (Math.abs(cx + 36) < 6) continue
    if (cx > -66 && cx < 70 && cz < -60) continue
    for (let j = 0; j < 6; j++) {
      const x = cx + Math.sin(c * 3.1 + j * 2.3) * 3.2
      const z = cz + Math.cos(c * 1.7 + j * 1.9) * 2.6
      const y = hillY(x, z)
      const r = 0.8 + ((c * 7 + j * 3) % 6) * 0.2
      const which = (c + j) % 3 === 0 ? 1 : 0
      if (cnt[which] >= 260) continue
      crowns[which].setMatrixAt(cnt[which]++, m.compose(p.set(x, y + r * 0.7, z), q, sc.set(r, r * 0.8, r)))
    }
  }
  crowns.forEach((im, i) => {
    im.count = cnt[i]
    im.instanceMatrix.needsUpdate = true
    im.castShadow = true
    im.receiveShadow = true
    im.computeBoundingSphere()
    k.root.add(im)
  })
  // дома вдоль верхней набережной: склады, конторы, лавки (окна вечером светятся)
  const rowG = k.group()
  const rowLit = k.group()
  const rowWalls = ['#e2d6bc', '#d8c49c', '#e8e2d4', '#cdb08a', '#e4cfc0', '#d0c8b4']
  const rowRoofs = ['#5a5650', '#6a3a2c', '#4e5a5a', '#5c544a']
  const winM = k.mat('#2a3038', { rough: 0.3, metal: 0.2 })
  const litW = k.glow('#f2c261', 0.92)
  let x = -27
  let i2 = 0
  while (x < 118) {
    if (x > 74 && x < 93) {
      x = 93
      continue
    }
    const w = 9 + ((i2 * 5) % 4) * 1.6
    const h = 7.2 + ((i2 * 3) % 3) * 2.6
    const d = 7
    const bx = x + w / 2
    const bz = -16.2 - d / 2
    k.box(w - 0.2, h + 0.4, d, k.mat(rowWalls[i2 % rowWalls.length], { rough: 0.85 }), bx, TOP - 0.4, bz, { parent: rowG })
    k.box(w + 0.2, 0.35, d + 0.5, k.mat(rowRoofs[i2 % rowRoofs.length], { rough: 0.8 }), bx, TOP + h, bz, { parent: rowG })
    k.box(w - 0.1, 0.25, 0.2, k.mat('#cfc6b2', { rough: 0.8 }), bx, TOP + 3.2, bz + d / 2 + 0.05, { parent: rowG, cast: false })
    const floors = Math.max(2, Math.round(h / 3.4))
    for (let fl = 0; fl < floors; fl++)
      for (let wi = 0; wi < Math.floor(w / 1.8); wi++) {
        const wx = x + 1.1 + wi * 1.8
        const wy = TOP + 1.6 + fl * 3.3
        if (fl === 0 && wi % 3 === 1) {
          k.plane(1.1, 2.1, k.mat('#3a2e24', { rough: 0.8 }), wx, TOP + 1.05, bz + d / 2 + 0.012, { parent: rowG })
          continue
        }
        k.plane(0.8, 1.3, winM, wx, wy, bz + d / 2 + 0.012, { parent: rowG })
        if ((i2 + wi + fl) % 3 !== 1) k.plane(0.8, 1.3, litW, wx, wy, bz + d / 2 + 0.018, { parent: rowLit })
      }
    x += w + 0.4
    i2++
  }
  k.bake(rowG)
  townLit.push(rowLit)
  // кремль: стена по гребню, башни с шатрами, стена вниз по склону к набережной
  const brick = k.tex(brickTex('nn-kremlin', '#9a3c28'), [2.4, 2.4], { rough: 0.9 })
  const roofG = k.mat('#4c5a4a', { rough: 0.7 })
  const kg = k.group()
  const merlons: V3[] = []
  const wallSeg = (a: [number, number], b: [number, number], h: number) => {
    const ya = hillY(a[0], a[1])
    const yb = hillY(b[0], b[1])
    const len = Math.hypot(b[0] - a[0], b[1] - a[1])
    const n2 = Math.max(1, Math.ceil(len / 6))
    for (let i = 0; i < n2; i++) {
      const t0 = i / n2
      const t1 = (i + 1) / n2
      const x0 = a[0] + (b[0] - a[0]) * t0
      const z0 = a[1] + (b[1] - a[1]) * t0
      const x1 = a[0] + (b[0] - a[0]) * t1
      const z1 = a[1] + (b[1] - a[1]) * t1
      const y0 = Math.min(ya + (yb - ya) * t0, ya + (yb - ya) * t1) - 1.5
      const yt = Math.max(hillY(x0, z0), hillY(x1, z1)) + h
      const ry = Math.atan2(-(z1 - z0), x1 - x0) / D2R
      wbox(k, Math.hypot(x1 - x0, z1 - z0) + 0.3, yt - y0, 2.2, brick, (x0 + x1) / 2, y0, (z0 + z1) / 2, { parent: kg, ry })
      for (let j = 0; j < 5; j++) {
        const t = (j + 0.5) / 5
        merlons.push([x0 + (x1 - x0) * t, yt, z0 + (z1 - z0) * t])
      }
    }
  }
  const crest: [number, number][] = [
    [-56, -70],
    [-14, -71],
    [26, -70],
    [66, -69],
  ]
  for (let i = 0; i < crest.length - 1; i++) wallSeg(crest[i], crest[i + 1], 9)
  const down: [number, number][] = [
    [-56, -70],
    [-58, -48],
    [-61, -30],
    [-63, -17],
  ]
  for (let i = 0; i < down.length - 1; i++) wallSeg(down[i], down[i + 1], 8)
  const tower = (x: number, z: number, h: number, w = 7.5) => {
    const y = hillY(x, z) - 2
    wbox(k, w, h + 2, w, brick, x, y, z, { parent: kg })
    k.box(w + 0.6, 0.5, w + 0.6, brick, x, y + h + 2, z, { parent: kg })
    const roof = k.cyl(0.2, w * 0.72, 7, roofG, x, y + h + 2.5, z, { parent: kg, seg: 4 })
    roof.rotation.y = Math.PI / 4
    k.cyl(0.06, 0.06, 1.4, k.mat('#c9a24a', { rough: 0.3, metal: 0.8 }), x, y + h + 9.4, z, { parent: kg, seg: 6, cast: false })
    for (const s of [-1, 1]) k.box(0.9, 1.3, 0.1, k.mat('#2a1e18'), x + s * 1.6, y + h - 3, z + w / 2 + 0.02, { parent: kg, cast: false })
  }
  for (const [x, z] of crest) tower(x, z, 17)
  tower(-63, -17, 14, 8.5)
  tower(-60, -40, 15)
  // за стеной — собор с шатром и белые здания
  const white = k.mat('#e4dccb', { rough: 0.8 })
  k.box(14, 12, 10, white, 6, hillY(6, -86), -86, { parent: kg })
  k.cyl(0.4, 6, 9, roofG, 6, hillY(6, -86) + 12, -86, { parent: kg, seg: 8 })
  k.box(28, 15, 12, k.mat('#d8cdb8', { rough: 0.8 }), -30, hillY(-30, -92), -92, { parent: kg })
  k.box(29, 1.2, 13, k.mat('#5a5650', { rough: 0.8 }), -30, hillY(-30, -92) + 15, -92, { parent: kg })
  k.bake(kg)
  const mer = new THREE.InstancedMesh(new THREE.BoxGeometry(0.9, 1.4, 1.4).translate(0, 0.7, 0), k.mat('#8a3424', { rough: 0.9 }), merlons.length)
  merlons.forEach((pp, i) => mer.setMatrixAt(i, m.makeTranslation(pp[0], pp[1], pp[2])))
  mer.instanceMatrix.needsUpdate = true
  mer.castShadow = true
  mer.computeBoundingSphere()
  k.root.add(mer)
  // верхний город справа: дома по склону и на гребне; окна вечером светятся
  const hg = k.group()
  const walls = ['#e2d6bc', '#d8c8a4', '#e8e2d4', '#c8b48e', '#e0c8b0']
  const roofs = ['#5a5650', '#6a3a2c', '#4e5a5a']
  const litM = k.glow('#f2c261', 0.92)
  const winDark = k.mat('#2a3038', { rough: 0.3, metal: 0.2 })
  const lit = k.group()
  for (let i = 0; i < 26; i++) {
    const x = 74 + (i % 9) * 11 + ((i * 7) % 4)
    const z = -24 - Math.floor(i / 9) * 17 - ((i * 5) % 6)
    const y = hillY(x, z) - 0.5
    const w = 7 + ((i * 3) % 4)
    const d = 6
    const h = 6 + ((i * 7) % 3) * 3
    k.box(w, h, d, k.mat(walls[i % walls.length], { rough: 0.85 }), x, y, z, { parent: hg })
    const rf = k.box(w + 0.4, 0.3, d + 0.6, k.mat(roofs[i % roofs.length], { rough: 0.8 }), x, y + h, z, { parent: hg })
    void rf
    for (let fl = 0; fl < Math.round(h / 3); fl++)
      for (let wi = 0; wi < Math.floor(w / 2); wi++) {
        const wx = x - w / 2 + 1 + wi * 2
        const wy = y + 1.8 + fl * 3
        k.plane(0.8, 1.2, winDark, wx, wy, z + d / 2 + 0.01, { parent: hg })
        if ((i + wi + fl) % 3 !== 0) k.plane(0.8, 1.2, litM, wx, wy, z + d / 2 + 0.015, { parent: lit })
      }
  }
  // Рождественская церковь на верхней набережной: красный кирпич, белый декор, главки
  const ch = k.group(84, TOP, -20)
  const red = k.tex(brickTex('nn-church', '#a84a32'), [1.6, 1.6], { rough: 0.85 })
  wbox(k, 9, 11, 8, red, 0, 0, 0, { parent: ch })
  wbox(k, 6, 8, 6, red, 0, 11, 0, { parent: ch })
  for (const [dx, dz, r] of [
    [0, 0, 1.7],
    [-2.6, -2.4, 0.9],
    [2.6, -2.4, 0.9],
    [-2.6, 2.4, 0.9],
    [2.6, 2.4, 0.9],
  ]) {
    const y0 = dx === 0 && dz === 0 ? 19 : 11
    k.cyl(r * 0.7, r * 0.7, 2.2, white, dx, y0, dz, { parent: ch, seg: 12 })
    k.ball(r, k.mat('#3a4a3c', { rough: 0.5, metal: 0.3 }), dx, y0 + 2.2 + r * 0.6, dz, { parent: ch, seg: 12, scale: [1, 1.25, 1] })
    k.cyl(0.04, 0.04, 1.2, k.mat('#c9a24a', { rough: 0.3, metal: 0.8 }), dx, y0 + 2.2 + r * 1.8, dz, { parent: ch, seg: 6, cast: false })
  }
  wbox(k, 4, 22, 4, red, 9, 0, -1, { parent: ch })
  k.cyl(0.3, 2.6, 5, roofG, 9, 22, -1, { parent: ch, seg: 8 })
  for (let i = 0; i < 4; i++) k.box(0.3, 9, 0.12, white, -4.5 + i * 3, 1, 4.06, { parent: ch, cast: false })
  k.bake(ch)
  k.bake(hg)
  townLit.push(lit)
  // Почаевский овраг: лотки с навесами, граммофоны с трубами, фонари
  const gramo: THREE.Group[] = []
  const stall = k.mat('#7a6448', { rough: 0.9 })
  const awn = k.mat('#c8b890', { rough: 0.9, side: THREE.DoubleSide })
  for (let i = 0; i < 6; i++) {
    const x = -41 + (i % 3) * 4.6
    const z = -18 - Math.floor(i / 3) * 6
    const y = hillY(x, z)
    const sg = k.group(x, y, z, { ry: (i % 3) * 8 - 8 })
    k.box(2.6, 0.9, 1.2, stall, 0, 0, 0, { parent: sg })
    for (const sx of [-1.2, 1.2]) k.box(0.08, 2.4, 0.08, stall, sx, 0, -0.5, { parent: sg })
    const a = k.box(3.0, 0.04, 1.8, awn, 0, 2.3, 0.1, { parent: sg })
    a.rotation.x = -12 * D2R
    if (i % 2 === 0) {
      const gg = k.group(0.4, 0.9, 0.1, { parent: sg })
      k.box(0.36, 0.18, 0.36, k.mat('#3a2418', { rough: 0.5 }), 0, 0, 0, { parent: gg })
      const horn = k.lathe([[0.03, 0], [0.06, 0.3], [0.18, 0.6], [0.46, 0.8]], brass(k), 0, 0.18, 0, { parent: gg })
      horn.rotation.set(-0.9, 0, 0.3)
      gramo.push(gg)
    }
    const bulb = k.ball(0.09, litM, -1.0, 2.0, 0.6, { parent: sg, seg: 6, cast: false })
    townLit.push(bulb)
  }
  k.lamp(-36.5, hillY(-36.5, -21) + 3.2, -20.5, '#ffd090', 9, 16, ['dusk'])
  // фонарь у сходней «Скрябина» (вечером)
  k.lamp(GX - 1.0, D1.y + 3.2, D1.z1 - 0.4, '#ffd9a0', 7, 12, ['dusk'])
  return { gramo }
}

/** Дебаркадеры, мостки, сходни, трактир «Плот». */
function piers(k: Kit): Pick<World, 'gang'> & { flags: THREE.Group[] } {
  const g = k.group()
  const hullM = k.mat('#2a2826', { rough: 0.7 })
  const deck = k.tex(planks('#8a7458', { dir: 'h', n: 10, worn: 0.8, key: 'nn-pier' }), [3, 3], { rough: 0.9 })
  const rail = k.mat('#dcd6c6', { rough: 0.6 })
  const white = k.mat('#e6e0d2', { rough: 0.7 })
  const pontoon = (P: typeof D1) => {
    k.box(P.x1 - P.x0, 1.5, P.z1 - P.z0, hullM, (P.x0 + P.x1) / 2, P.y - 1.6, (P.z0 + P.z1) / 2, { parent: g })
    wbox(k, P.x1 - P.x0 + 0.1, 0.1, P.z1 - P.z0 + 0.1, deck, (P.x0 + P.x1) / 2, P.y - 0.1, (P.z0 + P.z1) / 2, { parent: g })
    // кнехты и кранцы по краю к реке
    for (let x = P.x0 + 1; x < P.x1; x += 4) {
      k.cyl(0.1, 0.1, 0.36, hullM, x, P.y, P.z1 - 0.3, { parent: g, seg: 8 })
      k.cyl(0.18, 0.18, 0.9, k.mat('#3a3028', { rough: 1 }), x + 1.5, P.y - 1.2, P.z1 + 0.16, { parent: g, seg: 8 })
    }
  }
  pontoon(D1)
  pontoon(D2)
  // низкие поручни дебаркадера № 1 по торцам и к берегу (с проходами к мосткам)
  const railRun = (a: [number, number], b: [number, number], y: number) => {
    const len = Math.hypot(b[0] - a[0], b[1] - a[1])
    const ry = Math.atan2(-(b[1] - a[1]), b[0] - a[0]) / D2R
    const rg = k.group((a[0] + b[0]) / 2, y, (a[1] + b[1]) / 2, { parent: g, ry })
    for (let i = 0; i <= Math.round(len / 1.5); i++) k.box(0.05, 0.9, 0.05, rail, -len / 2 + (len * i) / Math.max(1, Math.round(len / 1.5)), 0, 0, { parent: rg, cast: false })
    k.box(len, 0.05, 0.07, k.mat('#6a4a2e', { rough: 0.5 }), 0, 0.9, 0, { parent: rg })
  }
  for (const P of [D1, D2]) {
    railRun([P.x0, P.z0 + 0.05], [P.x0, P.z1 - 0.05], P.y)
    railRun([P.x1, P.z0 + 0.05], [P.x1, P.z1 - 0.05], P.y)
  }
  railRun([D1.x0, D1.z0 + 0.05], [BR1[0] - 1, D1.z0 + 0.05], D1.y)
  railRun([BR1[0] + 1, D1.z0 + 0.05], [BR1[1] - 1, D1.z0 + 0.05], D1.y)
  railRun([BR1[1] + 1, D1.z0 + 0.05], [D1.x1, D1.z0 + 0.05], D1.y)
  // мостки с набережной: доски с поручнями
  const bridge = (x: number, P: typeof D1) => {
    const bg = k.group(x, 0, 0, { parent: g })
    const len = P.z0 - EDGE + 0.4
    const b = k.box(1.6, 0.08, len, deck, 0, 0, (EDGE + P.z0) / 2, { parent: bg })
    b.position.y = (QUAY + P.y) / 2 - 0.04
    b.rotation.x = Math.atan2(QUAY - P.y, len) * 1
    for (const s of [-0.8, 0.8]) {
      rod(k, [s, QUAY, EDGE - 0.1], [s, P.y, P.z0 + 0.2], 0.03, rail, bg, 6)
      rod(k, [s, QUAY + 0.9, EDGE - 0.1], [s, P.y + 0.9, P.z0 + 0.2], 0.025, k.mat('#6a4a2e', { rough: 0.5 }), bg, 6)
      rod(k, [s, QUAY, EDGE - 0.1], [s, QUAY + 0.9, EDGE - 0.1], 0.025, rail, bg, 6)
      rod(k, [s, P.y, P.z0 + 0.2], [s, P.y + 0.9, P.z0 + 0.2], 0.025, rail, bg, 6)
    }
  }
  for (const x of BR1) bridge(x, D1)
  for (const x of BR2) bridge(x, D2)
  // будка на дебаркадере № 1: окошко, вывеска пароходства, номер
  const booth = k.group(D1.x0 + 1.6, D1.y, D1.z0 + 1.4, { parent: g })
  k.box(2.6, 2.5, 2.0, white, 0, 0, 0, { parent: booth })
  k.box(3.0, 0.12, 2.4, k.mat('#4e5a5a', { rough: 0.7 }), 0, 2.5, 0, { parent: booth })
  k.plane(0.9, 0.7, k.mat('#2a3038', { rough: 0.2, metal: 0.3 }), 0.3, 1.5, 1.006, { parent: booth })
  k.plane(1.5, 0.32, k.mat('#ffffff', { map: boardTexN('d1', 'ПРИСТАНЬ № 1', 512, 110), rough: 0.7 }), 0, 2.2, 1.01, { parent: booth })
  // дебаркадер № 2: двухэтажный дом пристани
  const h2 = k.group((D2.x0 + D2.x1) / 2, D2.y, (D2.z0 + D2.z1) / 2 - 0.4, { parent: g })
  const hw = 18
  const hd = 3.6
  k.box(hw, 3.0, hd, white, 0, 0, 0, { parent: h2 })
  k.box(hw - 4, 2.6, hd - 0.6, white, 0, 3.0, 0, { parent: h2 })
  k.box(hw + 0.6, 0.14, hd + 0.8, k.mat('#4e5a5a', { rough: 0.7 }), 0, 3.0, 0, { parent: h2 })
  const r2 = k.box(hw - 3.4, 0.14, hd + 0.2, k.mat('#4e5a5a', { rough: 0.7 }), 0, 5.6, 0, { parent: h2 })
  void r2
  for (const s of [-1, 1])
    for (let i = 0; i < 8; i++) {
      k.plane(0.9, 1.1, k.mat('#2a3038', { rough: 0.2, metal: 0.3 }), -7.2 + i * 2.05, 1.6, s * (hd / 2 + 0.01), { parent: h2, ry: s > 0 ? 0 : 180 })
      if (i > 0 && i < 7) k.plane(0.8, 1.0, k.mat('#2a3038', { rough: 0.2, metal: 0.3 }), -7.2 + i * 2.05, 4.2, s * (hd / 2 - 0.29), { parent: h2, ry: s > 0 ? 0 : 180 })
    }
  for (const s of [-1, 1]) {
    k.plane(9, 0.6, k.mat('#ffffff', { map: boardTexN('d2', 'ВОЛЖСКОЕ ГОС. РЕЧНОЕ ПАРОХОДСТВО', 1024, 96), rough: 0.7 }), 0, 2.55, s * (hd / 2 + 0.02), { parent: h2, ry: s > 0 ? 0 : 180 })
    k.plane(2.6, 1.3, k.mat('#ffffff', { map: boardTexN('d2n', '№ 2', 256, 128, '#efe9dc', '#1c1915'), rough: 0.7 }), 0, 4.6, s * (hd / 2 - 0.27), { parent: h2, ry: s > 0 ? 0 : 180 })
  }
  // трактир «Плот»: бревенчатый дом на плоту, мостки к набережной, вывеска
  const pg = k.group(-43, 0, 3, { parent: g })
  const logs = k.tex(planks('#6a5038', { dir: 'h', n: 10, worn: 0.9, key: 'nn-plot' }), [2.6, 2.6], { rough: 1 })
  k.box(15, 0.6, 6.4, k.mat('#4a3a2a', { rough: 1 }), 0, -0.3, 0, { parent: pg })
  for (let i = 0; i < 14; i++) k.cyl(0.22, 0.22, 6.3, k.mat('#5a4632', { rough: 1 }), -7 + i * 1.07, 0.12, 3.15, { parent: pg, rx: 90, seg: 7, cast: false })
  k.box(9, 3.0, 4.2, logs, 0, 0.3, 0, { parent: pg })
  for (const s of [-1, 1]) {
    const r = k.box(10, 0.12, 2.6, k.mat('#5a5650', { rough: 0.8 }), 0, 3.3, s * 1.1, { parent: pg })
    r.rotation.x = s * 24 * D2R
  }
  k.plane(5.6, 0.7, k.mat('#ffffff', { map: boardTexN('plot', 'ТРАКТИР «ПЛОТ»', 768, 96, '#2a2018', '#e8dcc0'), rough: 0.8 }), 0, 2.7, -2.12, { parent: pg, ry: 180 })
  k.box(1.0, 2.0, 0.06, k.mat('#3a2a1e', { rough: 0.8 }), 0, 0.3, -2.12, { parent: pg })
  const plank = k.box(1.4, 0.06, 4.4, deck, 0, 0.6, -4.2, { parent: pg })
  plank.rotation.x = -8 * D2R
  k.bake(g)
  // флаги над пристанями (полотнища колышутся)
  const flags = [
    flag(k, D1.x0 + 1.6, D1.y + 2.62, D1.z0 + 1.4, { h: 4.2, w: 1.3, fh: 0.8 }),
    flag(k, D1.x1 - 0.4, D1.y, D1.z0 + 0.4, { h: 6.0, w: 1.6, fh: 1.0 }),
    flag(k, (D2.x0 + D2.x1) / 2 - 4, D2.y + 5.75, (D2.z0 + D2.z1) / 2 - 0.4, { h: 4.5, w: 1.8, fh: 1.1 }),
    flag(k, (D2.x0 + D2.x1) / 2 + 4, D2.y + 5.75, (D2.z0 + D2.z1) / 2 - 0.4, { h: 4.5, w: 1.8, fh: 1.1, color: '#e8e2d2' }),
    flag(k, -43 + 4, 3.4, 3, { h: 3.2, w: 1.1, fh: 0.7 }),
  ]
  // сходни на «Скрябин»
  const gang = k.group(0, 0, 0)
  const gl = Math.hypot(G_TOP[2] - G_LOW[2], G_TOP[1] - G_LOW[1])
  const gb = k.box(1.2, 0.08, gl + 0.3, deck, 0, 0, 0, { parent: gang })
  gb.position.set(GX, (G_LOW[1] + G_TOP[1]) / 2 - 0.04, (G_LOW[2] + G_TOP[2]) / 2)
  gb.rotation.x = -Math.atan2(G_TOP[1] - G_LOW[1], G_TOP[2] - G_LOW[2])
  for (const s of [-0.6, 0.6]) {
    rod(k, [GX + s, G_LOW[1] + 0.95, G_LOW[2]], [GX + s, G_TOP[1] + 0.95, G_TOP[2]], 0.025, k.mat('#6a4a2e', { rough: 0.5 }), gang, 6)
    rod(k, [GX + s, G_LOW[1], G_LOW[2]], [GX + s, G_LOW[1] + 0.95, G_LOW[2]], 0.025, rail, gang, 6)
    rod(k, [GX + s, G_TOP[1], G_TOP[2]], [GX + s, G_TOP[1] + 0.95, G_TOP[2]], 0.025, rail, gang, 6)
  }
  return { gang, flags }
}

/** Грузы «Антона Рубинштейна» на набережной — копиями. */
function cargo(k: Kit): void {
  const m = new THREE.Matrix4()
  const q = new THREE.Quaternion()
  const e = new THREE.Euler()
  const s = new THREE.Vector3(1, 1, 1)
  const p = new THREE.Vector3()
  const put = (geo: THREE.BufferGeometry, mat: THREE.Material, items: [number, number, number, number?, number?][], cast = true) => {
    const im = new THREE.InstancedMesh(geo, mat, items.length)
    items.forEach(([x, y, z, ry, rx], i) => {
      e.set((rx ?? 0) * D2R, (ry ?? 0) * D2R, 0)
      q.setFromEuler(e)
      im.setMatrixAt(i, m.compose(p.set(x, y, z), q, s))
    })
    im.instanceMatrix.needsUpdate = true
    im.castShadow = cast
    im.receiveShadow = true
    im.computeBoundingSphere()
    k.root.add(im)
    return im
  }
  // тюки хлопка в мешковине, с железными обручами — штабелем у моста на D2
  const burlap = k.tex(burlapTex(), [0.8, 0.8], { rough: 1 })
  const bale = new THREE.BoxGeometry(1.2, 0.72, 0.8)
  bale.translate(0, 0.36, 0)
  const bales: [number, number, number, number?][] = []
  for (let i = 0; i < 14; i++) {
    const col = i % 5
    const lay = Math.floor(i / 5)
    bales.push([27.5 + col * 1.25 + (lay % 2) * 0.3, QUAY + lay * 0.72, -5.2 + (i % 2) * 0.86, (i * 7) % 6 - 3])
  }
  bales.push([29.4, QUAY, -2.4, 30], [31.0, QUAY, -2.0, -12])
  put(bale, burlap, bales)
  const band = new THREE.BoxGeometry(0.03, 0.74, 0.82)
  band.translate(0, 0.36, 0)
  const bandItems: [number, number, number, number?][] = []
  for (const [x, y, z, r] of bales) for (const dx of [-0.35, 0.35]) bandItems.push([x + dx * Math.cos((r ?? 0) * D2R), y, z - dx * Math.sin((r ?? 0) * D2R), r])
  put(band, k.mat('#3a3632', { rough: 0.5, metal: 0.5 }), bandItems, false)
  // чугунные горшки «в каре» — квадратом
  const pot = new THREE.LatheGeometry(
    [
      [0, 0],
      [0.13, 0.01],
      [0.2, 0.12],
      [0.21, 0.24],
      [0.18, 0.32],
      [0.2, 0.34],
      [0.17, 0.35],
    ].map(([r, y]) => new THREE.Vector2(r, y)),
    12,
  )
  const pots: [number, number, number][] = []
  for (let i = 0; i < 7; i++) for (let j = 0; j < 7; j++) if (i === 0 || j === 0 || i === 6 || j === 6 || (i + j) % 2 === 0) pots.push([38.6 + i * 0.46, QUAY, -5.6 + j * 0.46])
  put(pot, k.mat('#2a2826', { rough: 0.45, metal: 0.5 }), pots)
  // мокросоленые кожи — сложенные пластами
  const hide = new THREE.BoxGeometry(1.3, 0.06, 0.9)
  const hides: [number, number, number, number][] = []
  for (let i = 0; i < 9; i++) hides.push([43.8 + (i % 2) * 0.2, QUAY + 0.03 + i * 0.065, -4.4 + (i % 3) * 0.08, (i * 23) % 40 - 20])
  put(hide, k.mat('#6a4a34', { rough: 0.55 }), hides)
  // бунты проволоки — мотки; у моста на D1 (на них сидят машинистки) и у D2
  const coil = new THREE.TorusGeometry(0.42, 0.13, 8, 18)
  coil.rotateX(Math.PI / 2)
  coil.translate(0, 0.13, 0)
  const coils: [number, number, number][] = []
  for (const [x, z, n] of [
    [9.6, -3.4, 3],
    [11.2, -2.7, 3],
    [10.6, -4.8, 2],
    [46.6, -5.4, 3],
    [47.8, -4.4, 2],
  ])
    for (let i = 0; i < n; i++) coils.push([x, QUAY + i * 0.24, z])
  put(coil, k.mat('#5a5a58', { rough: 0.45, metal: 0.6 }), coils)
  // ящики с листовым стеклом — высокие, тонкие, обрешёткой
  const crate = new THREE.BoxGeometry(1.5, 1.2, 0.3)
  crate.translate(0, 0.6, 0)
  put(crate, k.tex(planks('#b8a07a', { dir: 'v', n: 6, worn: 0.6, key: 'nn-crate' }), [1, 1], { rough: 0.9 }), [
    [50.0, QUAY, -6.2, 0],
    [50.0, QUAY, -5.8, 0],
    [51.7, QUAY, -6.2, 0],
    [51.7, QUAY, -5.75, 4],
  ])
  // клубки сноповязального шпагата — кучей
  const twine = new THREE.CylinderGeometry(0.15, 0.15, 0.22, 10)
  twine.translate(0, 0.11, 0)
  const tw: [number, number, number][] = []
  for (let i = 0; i < 20; i++) tw.push([53.4 + (i % 5) * 0.32, QUAY + Math.floor(i / 10) * 0.22, -4.9 + (Math.floor(i / 5) % 2) * 0.32])
  put(twine, k.mat('#c8b07a', { rough: 1 }), tw)
  // жернова — каменные круги с отверстием; на верхнем сидит гражданин с эспаньолкой
  const stone = new THREE.CylinderGeometry(0.62, 0.62, 0.24, 20)
  stone.translate(0, 0.12, 0)
  put(stone, k.mat('#8a847a', { rough: 1 }), [
    [13.6, QUAY, -3.7],
    [13.6, QUAY + 0.24, -3.7],
    [15.2, QUAY, -4.6],
    [56.5, QUAY, -2.8],
    [56.0, QUAY + 0.24, -2.9],
  ])
  // корзинки с черешней, обшитые дерюгой
  const basket = new THREE.CylinderGeometry(0.26, 0.22, 0.34, 12)
  basket.translate(0, 0.17, 0)
  const bas: [number, number, number][] = []
  for (let i = 0; i < 16; i++) bas.push([55.0 + (i % 4) * 0.56, QUAY + Math.floor(i / 8) * 0.34, -6.1 + (Math.floor(i / 4) % 2) * 0.56])
  put(basket, burlap, bas)
  // сельдяные бочки — на набережной и на дебаркадере № 2
  const barrel = new THREE.LatheGeometry(
    [
      [0, 0],
      [0.26, 0],
      [0.31, 0.3],
      [0.26, 0.6],
      [0, 0.6],
    ].map(([r, y]) => new THREE.Vector2(r, y)),
    14,
  )
  const brl: [number, number, number][] = []
  for (let i = 0; i < 10; i++) brl.push([58.6 + (i % 5) * 0.66, QUAY, -5.4 + Math.floor(i / 5) * 0.66])
  for (let i = 0; i < 6; i++) brl.push([D2.x0 + 2 + (i % 3) * 0.66, D2.y, D2.z1 - 1.2 - Math.floor(i / 3) * 0.66])
  put(barrel, k.mat('#6a5038', { rough: 0.8 }), brl)
  // деревянные вилы — пучками, прислонены к ящикам
  const fork = new THREE.Group()
  const fwood = k.mat('#b09a72', { rough: 0.9 })
  const forkGeo: THREE.BufferGeometry[] = []
  const shaft = new THREE.CylinderGeometry(0.02, 0.02, 1.6, 5)
  shaft.translate(0, 0.8, 0)
  forkGeo.push(shaft)
  for (const dx of [-0.08, 0, 0.08]) {
    const t = new THREE.CylinderGeometry(0.012, 0.016, 0.4, 4)
    t.translate(dx, 1.8, 0)
    forkGeo.push(t)
  }
  void fork
  const fg = forkGeo.map((gg) => gg.toNonIndexed())
  const merged = new THREE.BufferGeometry()
  {
    const parts = fg.map((gg) => gg.attributes.position.array as Float32Array)
    const total = parts.reduce((a, b) => a + b.length, 0)
    const arr = new Float32Array(total)
    let o = 0
    for (const a of parts) {
      arr.set(a, o)
      o += a.length
    }
    merged.setAttribute('position', new THREE.BufferAttribute(arr, 3))
    merged.computeVertexNormals()
  }
  const forks: [number, number, number, number, number][] = []
  for (let i = 0; i < 7; i++) forks.push([49.4 + i * 0.12, QUAY, -6.6 + 0.02 * i, 90, 14 + (i % 3) * 3])
  put(merged, fwood, forks)
  // двухцветные костистые сельскохозяйственные машины: красные колёса, зелёная рама из прутьев
  const machine = (x: number, z: number, ry: number) => {
    const mg = k.group(x, QUAY, z, { ry })
    const red = k.mat('#a8341e', { rough: 0.6 })
    const green = k.mat('#4a6a3e', { rough: 0.6 })
    for (const s of [-1, 1]) {
      const wh = new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.04, 6, 22), red)
      wh.position.set(0, 0.62, s * 0.8)
      mg.add(wh)
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI
        const sp = k.box(0.02, 1.16, 0.02, red, 0, 0.04, s * 0.8, { parent: mg, cast: false })
        sp.geometry.translate(0, -0.56, 0)
        sp.position.set(0, 0.62, s * 0.8)
        sp.rotation.z = a
      }
    }
    rod(k, [0, 0.62, -0.85], [0, 0.62, 0.85], 0.03, green, mg, 6)
    for (const [a, b] of [
      [[-0.2, 0.62, -0.7], [-1.6, 0.5, -0.5]],
      [[-0.2, 0.62, 0.7], [-1.6, 0.5, 0.5]],
      [[-1.6, 0.5, -0.5], [-1.6, 0.5, 0.5]],
      [[0.1, 0.62, 0], [1.4, 0.9, 0]],
      [[1.4, 0.9, 0], [1.4, 0.6, 0]],
      [[-0.8, 0.55, -0.6], [-0.8, 1.2, -0.1]],
      [[-0.8, 0.55, 0.6], [-0.8, 1.2, 0.1]],
      [[-0.8, 1.2, -0.1], [-0.8, 1.2, 0.1]],
    ] as [V3, V3][])
      rod(k, a, b, 0.025, green, mg, 5)
    // сиденье-тарелка на стебле
    rod(k, [0.4, 0.62, 0], [0.7, 1.25, 0], 0.02, green, mg, 5)
    k.cyl(0.16, 0.12, 0.04, red, 0.7, 1.25, 0, { parent: mg, seg: 10 })
    // гребёнка ножей (жатка)
    for (let i = 0; i < 9; i++) k.box(0.18, 0.02, 0.04, green, -1.7, 0.42, -0.8 + i * 0.2, { parent: mg, cast: false })
    k.bake(mg)
  }
  machine(19.5, -4.6, 15)
  machine(22.8, -3.2, -20)
}

// ───────────── люди ─────────────

const STAND: Pose = { sit: false, legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], bow: 0, lean: 0, twist: 0, armL: ARMS.down, armR: ARMS.down, head: [0, 0, 0] }
const RUN: Pose = { ...STAND, bow: 14, armL: [40, 12, 70, 0], armR: [-20, 12, 70, 0] }
const POCKETS: Pose = { ...STAND, armL: [-8, 14, 40, 40], armR: [-8, 14, 40, 40] }
const sitP = (seat: number, o: Pose = {}): Pose => ({ sit: true, seat, bow: 4, armL: ARMS.lap, armR: ARMS.lap, head: [0, 0, 0], ...o })

interface Act {
  d: Doll
  w: Walker
  st: string
  t0: number
}

function people(k: Kit, W: World, S: Skryabin, views: Record<string, View3D>): void {
  let clock = 0
  const mk = (look: Parameters<typeof doll>[1], x = 0, z = 0, parent?: THREE.Object3D): Act => {
    const d = doll(k, look, x, z, STAND, parent ? { parent } : {})
    d.root.visible = false
    return { d, w: new Walker(d), st: '?', t0: 0 }
  }
  const at = (a: Act, p: V3, turn: number, pose: Pose) => {
    a.w.active = false
    a.d.root.visible = true
    a.d.root.position.set(p[0], p[1], p[2])
    a.d.root.rotation.z = 0
    a.d.v.turn = turn
    a.d.set(pose)
  }
  const go = (a: Act, path: V3[], speed: number, end: { turn?: number; pose?: Pose } = {}, o: { hop?: number; delay?: number; pose?: Pose } = {}) => {
    a.d.root.visible = true
    a.d.set(o.pose ?? RUN)
    a.w.start(path, speed, o.delay ?? 0, { hop: o.hop ?? 0.05, roll: 0.08 })
    a.w.done = () => {
      if (end.turn !== undefined) a.d.v.turn = end.turn
      a.d.set(end.pose ?? STAND)
    }
  }
  const hide = (a: Act) => {
    a.w.active = false
    a.d.root.visible = false
  }
  const enter = (a: Act, st: string): boolean => {
    if (a.st === st) return false
    a.st = st
    a.t0 = clock
    return true
  }

  // ── концессионеры ──
  const ostap = mk(OSTAP_DANDY)
  const ipp = mk(IPPOLIT_REGROWN_HAT)
  k.talker('ostap', ostap.d)
  const key = inHand(k, ostap.d, 'R', 0, -0.07, 0.03)
  k.box(0.012, 0.07, 0.004, k.mat('#c9a24a', { rough: 0.3, metal: 0.8 }), 0, -0.04, 0, { parent: key, cast: false })
  k.cyl(0.018, 0.018, 0.005, k.mat('#c9a24a', { rough: 0.3, metal: 0.8 }), 0, 0.0, 0, { parent: key, rx: 90, seg: 10, cast: false })
  key.visible = false
  // ── бивак ──
  const typA = mk(TYPIST_A)
  const typB = mk(TYPIST_B)
  const esp = mk(ESPANOLKA)
  const plates = k.group(0, 0, 0, { parent: esp.d.pelvis })
  for (let i = 0; i < 6; i++) k.box(0.36, 0.012, 0.15, k.mat(i % 2 ? '#1f3048' : '#2c4262', { rough: 0.3, metal: 0.1 }), 0, 0.07 + i * 0.013, 0.2, { parent: plates, cast: false })
  // «На верхней из них любопытный мог бы прочесть» — эмаль на 5 мм над верхней дощечкой (box: y — низ)
  k.plane(0.33, 0.12, k.mat('#ffffff', { map: plateTex('nn-knees', 'ОТДЕЛ ВЗАИМНЫХ РАСЧЕТОВ', 1.32, 0.48), rough: 0.35, metal: 0.1 }), 0, 0.07 + 5 * 0.013 + 0.012 + 0.005, 0.2, { parent: plates, rx: -90, cast: false })
  const doorPlate = inHand(k, esp.d, 'R', 0, -0.08, 0.06, [0, 0, 0])
  k.box(0.5, 0.16, 0.012, k.mat('#1f3048', { rough: 0.3, metal: 0.1 }), 0, 0, 0, { parent: doorPlate, cast: false })
  doorPlate.visible = false
  const sentry = mk(SENTRY)
  const rifle = inHand(k, sentry.d, 'R', 0, -0.04, 0.02, [-10, 0, 0])
  k.box(0.035, 1.25, 0.05, k.mat('#3a2a1c', { rough: 0.6 }), 0, -0.1, 0, { parent: rifle })
  k.cyl(0.008, 0.008, 0.42, k.mat('#2a2a2a', { metal: 0.6, rough: 0.4 }), 0, 1.15, 0, { parent: rifle, seg: 4, cast: false })
  const pers = mk(PERSICK)
  const bino = k.group(0, 0.03, 0.09, { parent: pers.d.head })
  for (const s of [-1, 1]) k.cyl(0.024, 0.028, 0.12, k.mat('#1a1816', { rough: 0.4, metal: 0.4 }), s * 0.035, 0, 0.0, { parent: bino, rx: 90, seg: 10, cast: false })
  const mech = mk(MECHNIKOV)
  const kr = [mk(KRYUCHNIK), mk(KRYUCHNIK)]
  for (const a of kr) {
    const hk = inHand(k, a.d, 'R', 0, -0.06, 0.03)
    rod(k, [0, 0, 0], [0, -0.16, 0.06], 0.008, k.mat('#2a2826', { metal: 0.6 }), hk, 4)
    k.box(0.26, 0.4, 0.06, k.mat('#5a4030', { rough: 0.7 }), 0, 0.1, -0.15, { parent: a.d.torso })
  }
  // ── театр, тираж, пароход ──
  const zvuk = ZVUK.map((L) => mk(L))
  for (const a of zvuk) k.talker('zvuk', a.d)
  zvuk.forEach((a, i) => {
    const h = inHand(k, a.d, 'R', 0, -0.07, 0.04)
    if (i === 0 || i === 3) {
      // саксофон: медный изогнутый корпус с раструбом
      rod(k, [0, 0.12, 0], [0, -0.22, 0.02], 0.022, brass(k), h, 8)
      k.lathe([[0.02, 0], [0.035, 0.05], [0.06, 0.09]], brass(k), 0.0, -0.3, 0.04, { parent: h }).rotation.x = Math.PI * 0.7
    } else if (i === 1) {
      // пивные бутылки
      for (const dx of [-0.03, 0.03]) k.cyl(0.026, 0.026, 0.2, k.mat('#3a5a3a', { rough: 0.1, metal: 0.2 }), dx, -0.16, 0.02, { parent: h, seg: 8, cast: false })
    } else {
      // кружка Эсмарха: белая эмалированная кружка с красной резиновой трубкой
      k.cyl(0.06, 0.055, 0.14, k.mat('#efece4', { rough: 0.3 }), 0, -0.12, 0.03, { parent: h, seg: 12, cast: false })
      rod(k, [0, -0.12, 0.03], [0.05, -0.36, 0.09], 0.008, k.mat('#b8281c', { rough: 0.5 }), h, 5)
    }
  })
  const plash = mk(PLASHCHUK)
  const geo = mk(GEORGETTE)
  const simb = mk(SIMBIEVICH)
  const kino = mk(KINO)
  const camBox = inHand(k, kino.d, 'R', 0, -0.02, 0.0)
  k.box(0.24, 0.3, 0.42, k.mat('#2a241e', { rough: 0.5, metal: 0.2 }), 0, 0.12, 0, { parent: camBox })
  for (const dz of [-0.1, 0.12]) k.cyl(0.13, 0.13, 0.05, k.mat('#2a241e', { rough: 0.5 }), 0, 0.48, dz, { parent: camBox, rz: 90, seg: 14 })
  const band = [mk(MUSICIAN), mk(MUSICIAN), mk(MUSICIAN)]
  helicon(k, band[0].d.torso, 1.03)
  trumpet(k, band[1].d.armR.c, 1.2)
  drum(k, 0.3, 0.26, { parent: band[2].d.torso, x: 0, y: 0.08, z: 0.28, rx: 90 })
  const captain = mk(CAPTAIN, 0, 0, S.root)
  const chlen = mk(CHLENKOM)
  k.talker('chlenkom', chlen.d)
  const zav = mk(ZAVKHOZ)
  k.talker('zavkhoz', zav.d)
  k.talker('kontroler', sentry.d)
  const sestrin = mk(SESTRIN)
  k.talker('sestrin', sestrin.d)
  const seryozha = mk(SERYOZHA)
  k.talker('seryozha', seryozha.d)
  const mura = mk(MURA)
  const bal = mk(BALALAECHNIK)
  const balal = inHand(k, bal.d, 'L', 0, -0.05, 0.05, [0, 0, -30])
  k.extrude(
    [
      [0, 0],
      [0.2, 0],
      [0.0, 0.26],
    ],
    0.06,
    k.mat('#a8743a', { rough: 0.5 }),
    -0.1,
    -0.2,
    0.03,
    { parent: balal },
  )
  k.box(0.03, 0.5, 0.02, k.mat('#3a2418', { rough: 0.5 }), 0, 0.02, 0, { parent: balal })

  // пыль за Плащуком
  const dust = Array.from({ length: 5 }, () => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDisc('#c8b898', 'nn-dust'), transparent: true, opacity: 0, depthWrite: false }))
    k.root.add(s)
    return s
  })

  // ── состояния по флагам ──
  let f: Flags = {}
  const ship = () => f.ship ?? ''
  const biv = () => f.bivouac ?? ''
  const OST_PIER: V3 = [-8.9, D1.y, 1.5]
  const IPP_PIER: V3 = [-9.5, D1.y, 2.3]
  const CH0: V3 = [-6.9, D1.y, 3.0]
  const deckLeft = SK.UP
  const setOstap = (v: string) => {
    if (!enter(ostap, v)) return
    key.visible = v === 'key' || v === 'deck' || v === 'press'
    switch (v) {
      case 'wall':
        at(ostap, [SIGN_X + 0.6, QUAY, WALL_Z + 1.0], 10, { ...STAND, armL: ARMS.back, armR: ARMS.back })
        break
      case 'pier':
        at(ostap, OST_PIER, 40, POCKETS)
        break
      case 'shout':
        at(ostap, [-8.6, D1.y, 1.2], -70, { ...STAND, bow: 8, armL: [60, 20, 30, 0], armR: [90, -10, 20, 0], head: [-10, -6, 0] })
        break
      case 'look':
        at(ostap, [-1.2, D1.y, D1.z1 - 0.8], 10, { ...STAND, armL: ARMS.crossed, armR: ARMS.crossedB, head: [0, -8, 0] })
        break
      case 'run':
        go(ostap, [[-1.2, D1.y, D1.z1 - 0.8], [GX - 1.2, D1.y, D1.z1 - 0.7], [GX, D1.y, G_LOW[2]], [GX, G_TOP[1] - 0.12, G_TOP[2] - 0.5]], 2.6, { turn: 0, pose: { ...STAND, armL: [60, 20, 40, 0], armR: [110, -10, 20, 0] } }, { hop: 0.06 })
        break
      case 'stop':
        at(ostap, [GX, G_TOP[1] - 0.12, G_TOP[2] - 0.5], -20, { ...STAND, bow: 6, armL: [40, 20, 40, 0], armR: [120, 0, 20, 0], head: [-30, -10, 0] })
        break
      case 'cabin':
      case 'deal': {
        const r = ROOMS.zav
        const zx = (r.x0 + r.x1) / 2 - 0.2 + 0.98
        at(ostap, on(zx, SK.DECK + 0.02, 1.3), -90, sitP(0.49, v === 'deal' ? { armR: [70, -10, 50, 0], head: [0, -6, 0] } : { armL: [50, 0, 70, -20], armR: ARMS.lap }))
        break
      }
      case 'key':
        at(ostap, on(2.0, SK.UP, -3.55), 200, { ...STAND, armR: [96, -14, 96, -10], armL: ARMS.back, head: [10, 26, 0] })
        break
      case 'deck': {
        const z = SZ - SK.HB + 0.55
        go(ostap, [[-6, deckLeft, z], [9, deckLeft, z], [-6, deckLeft, z], [9, deckLeft, z], [-6, deckLeft, z]], 0.7, { turn: 90, pose: POCKETS }, { pose: POCKETS, hop: 0.02 })
        break
      }
      case 'press':
        at(ostap, on(14.9, SK.UP, -2.8), 55, { ...POCKETS, head: [10, 14, 0] })
        break
      case 'call':
        at(ostap, [GX + 0.2, SK.DECK, G_TOP[2] + 0.35], 180, { ...STAND, armR: ARMS.wave, armL: [30, 10, 30, 0], head: [0, 8, 0] })
        break
      case 'board':
      case 'speech':
        at(ostap, [GX + 1.2, SK.DECK, SZ - SK.HB + 0.45], -90, v === 'speech' ? { ...STAND, armR: [80, -10, 40, 0], head: [0, 6, 0] } : POCKETS)
        break
      default:
        hide(ostap)
    }
  }
  const setIpp = (v: string) => {
    if (!enter(ipp, v)) return
    switch (v) {
      case 'wall':
        at(ipp, [SIGN_X - 0.6, QUAY, WALL_Z + 0.95], 15, STAND)
        break
      case 'worry':
        at(ipp, [SIGN_X - 0.6, QUAY, WALL_Z + 0.95], 50, { ...STAND, armR: [100, -20, 140, 0], head: [20, -6, 0] })
        break
      case 'pier':
        at(ipp, IPP_PIER, 60, STAND)
        break
      case 'chair':
        go(ipp, [IPP_PIER, [CH0[0] - 1.1, D1.y, CH0[2] - 0.3]], 1.1, { turn: 70, pose: { ...STAND, bow: 30, armL: ARMS.reach, armR: ARMS.reach } }, { pose: { ...STAND, bow: 10 } })
        break
      case 'drop':
        at(ipp, [CH0[0] - 2.5, D1.y, CH0[2] - 1.1], 60, { ...STAND, bow: 10, armL: [30, 10, 30, 0], armR: [30, -10, 30, 0], head: [-30, 0, 0] })
        break
      case 'shore':
        at(ipp, [GX - 1.2, D1.y, D1.z1 - 0.9], 10, { ...STAND, armR: [100, -20, 140, 0] })
        break
      case 'signal':
        at(ipp, [GX - 1.2, D1.y, D1.z1 - 0.9], 10, { ...STAND, armR: ARMS.wave, armL: [120, 20, 30, 0] })
        break
      case 'squeak':
        at(ipp, [GX - 0.8, D1.y, D1.z1 - 0.6], 15, { ...STAND, bow: -4, armR: [150, -10, 30, 0], armL: [150, 10, 30, 0], head: [0, -20, 0] })
        break
      case 'run':
        go(ipp, [[GX - 0.8, D1.y, D1.z1 - 0.6], [GX, D1.y, G_LOW[2]], [GX, G_TOP[1] - 0.05, G_TOP[2] - 0.1], [GX + 0.4, SK.DECK, SZ - SK.HB + 0.45]], 2.0, { turn: 90, pose: STAND }, { hop: 0.06 })
        break
      case 'board':
        at(ipp, [GX + 0.4, SK.DECK, SZ - SK.HB + 0.45], 90, { ...STAND, bow: 6, armL: ARMS.front, armR: ARMS.front })
        break
      default:
        hide(ipp)
    }
  }

  // Плащук, звуковое оформление, служащие, Жоржетта и пр. — по флагу bivouac
  const PLOT_DOOR: V3 = [-43, 0.7, -0.4]
  const runPathZvuk = (i: number): V3[] => [
    [PLOT_DOOR[0] + (i - 2) * 0.3, 0.75, 0.4],
    [-43 + (i - 2) * 0.3, QUAY, EDGE - 0.6],
    [BR1[0] - 1.5 + i * 0.2, QUAY, EDGE - 0.8 - (i % 2) * 0.5],
    [BR1[0] + (i - 2) * 0.25, QUAY, EDGE - 0.1],
    [BR1[0] + (i - 2) * 0.25, D1.y, D1.z0 + 0.6],
    [-4.5 + i * 0.9, D1.y, 1.6 + (i % 2) * 0.6],
  ]
  const ZV_LOOK = (i: number): V3 => [-4.5 + i * 0.9, D1.y, 1.6 + (i % 2) * 0.6]
  const ZV_SALON = (i: number): V3 => on(-18.3 + (i % 3) * 0.75, SK.DECK + 0.02, -0.4 + i * 0.75)
  const setZvuk = (v: string) => {
    zvuk.forEach((a, i) => {
      if (!enter(a, v)) return
      if (v === 'run') go(a, runPathZvuk(i), 2.4 + i * 0.1, { turn: 180 - 20 * i }, { delay: i * 0.35, hop: 0.05 })
      else if (v === 'look') at(a, ZV_LOOK(i), 170 + (i - 2) * 12, { ...STAND, armR: [80 + (i % 2) * 30, -10, 40, 0], head: [0, -6, 0] })
      else if (v === 'salon') at(a, ZV_SALON(i), 80 + (i % 3) * 10, { ...STAND, armR: [60 + (i % 3) * 20, -10, 50, 0], armL: i % 2 ? [40, 10, 60, 0] : ARMS.down })
      else hide(a)
    })
  }
  const setBand = (v: string) => {
    band.forEach((a, i) => {
      if (!enter(a, v)) return
      if (v === 'pass') {
        const z = 2.6 + (i % 2) * 0.7
        go(a, [[-12.5 - i * 1.1, D1.y, z], [3.0 - i * 1.1, D1.y, z]], 0.8, { turn: 150, pose: { ...STAND, head: [-60, -4, 0], armR: i === 1 || i === 2 ? [90, -6, 80, 0] : ARMS.down } }, { pose: { ...STAND, head: [-60, -4, 0] }, hop: 0.02 })
      } else hide(a)
    })
  }
  const setBivouac = (v: string) => {
    const sit = v === '1' || v === 'live'
    W.bivouac.visible = v !== 'gone'
    W.luggage.visible = v !== 'gone'
    W.gapers.visible = v === 'live'
    const inside = f.inside === '1'
    const typing = { armL: [62, -14, 96, -40] as [number, number, number, number], armR: [62, 14, 96, -40] as [number, number, number, number], head: [0, 16, 0] as [number, number, number] }
    // машинистки: днём — на бунтах проволоки, вечером — за ундервудами в своей каюте
    const tx = (ROOMS.typ.x0 + ROOMS.typ.x1) / 2
    const typSt = sit ? 'coil' : inside ? 'cabin' : 'x'
    if (enter(typA, typSt)) typSt === 'coil' ? at(typA, [9.6, QUAY, -2.9], 20, sitP(0.74, { armL: [40, 10, 60, -20], armR: ARMS.lap })) : typSt === 'cabin' ? at(typA, on(tx - 0.73, SK.DECK + 0.02, 1.6), 180, sitP(0.49, typing)) : hide(typA)
    if (enter(typB, typSt)) typSt === 'coil' ? at(typB, [11.4, QUAY, -2.2], -15, sitP(0.74, { head: [30, 0, 0] })) : typSt === 'cabin' ? at(typB, on(tx + 0.73, SK.DECK + 0.02, 1.6), 180, sitP(0.49, typing)) : hide(typB)
    // гражданин с фиолетовой эспаньолкой: днём на жернове, вечером — у дверей с табличками
    const espSt = sit ? 'stone' : inside ? 'doors' : 'x'
    if (enter(esp, espSt)) espSt === 'stone' ? at(esp, [13.6, QUAY, -3.14], 10, sitP(0.48, { armL: [30, 16, 42, -8], armR: [30, 16, 42, -8], head: [0, 22, 0] })) : espSt === 'doors' ? at(esp, on(-6.5, SK.DECK, SK.TW + 0.42), 150, { ...STAND, armL: [40, 10, 70, -20], armR: [150, -14, 40, 0], head: [0, -10, 0] }) : hide(esp)
    plates.visible = sit
    doorPlate.visible = espSt === 'doors'
    if (enter(pers, sit ? 'bino' : 'x')) sit ? at(pers, [D1.x1 - 0.9, D1.y, D1.z0 + 2.2], 92, { ...STAND, armL: [110, -40, 130, 0], armR: [110, 40, 130, 0] }) : hide(pers)
    // монтёр Мечников: днём — у пресса; вечером — сращивает провода с тиражными колёсами; при погрузке — у люка
    const mechSt = sit ? 'press' : inside ? 'wires' : f.press === 'hang' ? 'hatch' : 'x'
    if (enter(mech, mechSt)) {
      if (mechSt === 'press') at(mech, [-3.6, D1.y, 3.9], -120, { ...STAND, armL: [30, 10, 40, 0], armR: [60, -10, 60, 0] })
      else if (mechSt === 'wires') at(mech, on(13.95, SK.DECK + 0.44, 1.35), -60, { ...STAND, bow: 26, armL: [70, -10, 80, -20], armR: [80, 10, 70, -20] })
      else if (mechSt === 'hatch') at(mech, on(21.3, SK.DECK, -1.7), -100, { ...STAND, armR: [120, -10, 40, 0], head: [0, 20, 0] })
      else hide(mech)
    }
    if (sit && enter(sentry, 'post')) at(sentry, [3.4, D1.y, 2.2], 90, { ...STAND, armR: [20, 6, 100, -10] })
    // крючники: днём — с тюками у D2, оживление — над несгораемой кассой
    kr.forEach((a, i) => {
      const st = v === 'live' ? 'safe' : v === 'gone' ? (f.inside === '1' ? 'hall' : f.press === 'hang' && i === 1 ? 'winch' : 'bales2') : 'bales'
      if (!enter(a, st)) return
      if (st === 'safe') at(a, [4.0 + i * 1.3, D1.y, 3.5 + (i ? 0.9 : -0.1)], i ? 200 : 20, { ...STAND, bow: 38, armL: ARMS.reach, armR: ARMS.reach })
      else if (st === 'winch') at(a, on(16.4, SK.DECK, -2.3), 90, { ...STAND, bow: 20, armL: ARMS.reach, armR: ARMS.reach })
      else if (st === 'hall') at(a, i === 0 ? on(11.4, SK.DECK + 0.02, -2.6) : on(12.9, SK.DECK + 0.02, 0.8), i === 0 ? 180 : 70, i === 0 ? { ...STAND, armL: [150, -10, 30, 0], armR: [160, 10, 40, 0], head: [0, -20, 0] } : { ...STAND, bow: 40, armL: ARMS.reach, armR: ARMS.reach })
      else if (i === 0) at(a, [28.6, QUAY, -2.0], 200, { ...STAND, bow: 42, armL: [60, -10, 40, 0], armR: [80, 10, 30, 0] })
      else go(a, i === 1 ? [[33.8, QUAY, -3.0], [34, QUAY, EDGE], [34, D2.y, D2.z0 + 1.4], [36, D2.y, D2.z1 - 0.8]] : [[52.2, D2.y, D2.z1 - 0.8], [52, D2.y, D2.z0 + 0.6], [52, QUAY, EDGE - 0.2], [48, QUAY, -3.0]], 0.9, { turn: 0 }, { pose: { ...STAND, bow: 30, armL: [150, -10, 60, 0], armR: [150, 10, 60, 0] }, hop: 0.02 })
    })
    // оживление
    if (enter(plash, v === 'live' ? 'roll' : 'x')) {
      if (v === 'live') go(plash, [[-76, TOP, WALL_Z + 1.2], [-47, QUAY, WALL_Z + 1.2], [-30, QUAY, -3.2], [BR1[0] - 0.4, QUAY, EDGE - 0.2], [BR1[0], D1.y, 1.6]], 2.4, { turn: 120 }, { hop: 0.09 })
      else hide(plash)
    }
    const geoSt = v === 'live' && f.georgette === 'up' ? 'up' : v === 'live' ? 'wait' : 'x'
    if (enter(geo, geoSt)) {
      if (geoSt === 'wait') at(geo, [GX - 3, D1.y, 3.4], 60, { ...STAND, armL: [30, 20, 10, 0], armR: [30, -20, 10, 0] })
      else if (geoSt === 'up') go(geo, [[GX - 3, D1.y, 3.4], [GX, D1.y, G_LOW[2]], [GX, G_TOP[1], G_TOP[2]], [GX - 3, SK.DECK, SZ - SK.HB + 0.45]], 1.6, { turn: -90 }, { hop: 0.14, pose: { ...STAND, bow: -4, armL: [30, 20, 10, 0], armR: [30, -20, 10, 0] } })
      else hide(geo)
    }
    if (enter(simb, v === 'live' ? 'arms' : 'x')) v === 'live' ? at(simb, [-6.0, D1.y, 4.6], 160, STAND) : hide(simb)
    const kinoSt = v === 'live' && f.kino === 'carry' ? 'carry' : v === 'live' ? 'wait' : 'x'
    if (enter(kino, kinoSt)) {
      if (kinoSt === 'wait') at(kino, [-7, D1.y, 4.6], 60, { ...STAND, armR: [175, 6, 10, 0], armL: [170, -10, 20, 0] })
      else if (kinoSt === 'carry') go(kino, [[-7, D1.y, 4.6], [GX - 0.6, D1.y, D1.z1 - 0.7]], 0.9, { turn: 20, pose: { ...STAND, armR: [175, 6, 10, 0], armL: [170, -10, 20, 0] } }, { pose: { ...STAND, armR: [175, 6, 10, 0], armL: [170, -10, 20, 0] }, hop: 0.02 })
      else hide(kino)
    }
  }
  const setZav = (v: string) => {
    if (!enter(zav, v)) return
    const gal = SZ - SK.HB + 0.45
    switch (v) {
      case 'argue':
        at(zav, [GX - 1.6, SK.DECK, gal], 200, { ...STAND, armL: [40, 20, 60, 0], armR: [50, -20, 60, 0], head: [0, 6, 0] })
        break
      case 'cabin': {
        const r = ROOMS.zav
        at(zav, on((r.x0 + r.x1) / 2 - 0.2, SK.DECK + 0.02, 0.6), 0, sitP(0.49, { armL: [50, 0, 70, -20], armR: [50, 0, 70, -20] }))
        break
      }
      case 'gang':
        at(zav, [GX + 1.3, SK.DECK, gal + 0.2], 200, { ...STAND, armL: ARMS.back, armR: ARMS.back })
        break
      case 'ask':
        at(zav, [GX + 2.3, SK.DECK, gal], -90, { ...STAND, bow: 8, armR: [60, -20, 70, 0], head: [0, 10, 0] })
        break
      case 'away':
        go(zav, [[GX + 2.3, SK.DECK, gal], [GX + 8.5, SK.DECK, gal]], 0.6, { turn: 90 }, { pose: { ...STAND, armL: ARMS.back, armR: ARMS.back }, hop: 0.01 })
        break
      default:
        hide(zav)
    }
  }
  const setChlen = (v: string) => {
    if (!enter(chlen, v)) return
    if (v === '1') at(chlen, [GX - 2.8, SK.DECK, SZ - SK.HB + 0.5], 120, { ...STAND, bow: 6, armR: [110, -20, 30, 0], armL: [40, 20, 60, 0] })
    else hide(chlen)
  }
  const setGuard = () => {
    const biv2 = f.bivouac ?? ''
    if (biv2 === '1' || biv2 === 'live') return
    const v = biv2 === 'gone' && ship() === 'moored' && f.gang !== 'off' ? 'gang' : 'x'
    if (!enter(sentry, v)) return
    if (v === 'gang') at(sentry, [GX + 0.75, SK.DECK, SZ - SK.HB + 0.35], 200, { ...STAND, armR: [60, -30, 70, 0] })
    else hide(sentry)
  }
  const setSalon = (v: string) => {
    if (enter(sestrin, v === '1' ? 'salon' : 'x')) v === '1' ? at(sestrin, on(-14.3, SK.DECK + 0.02, 1.3), -55, { ...STAND, armR: [100, -20, 130, 0], armL: [30, 10, 40, 0], head: [-10, -8, 0] }) : hide(sestrin)
    if (enter(seryozha, v === '1' ? 'salon' : 'x')) v === '1' ? at(seryozha, on(-14.6, SK.DECK + 0.02, 0.2), -25, { ...STAND, armL: [40, 20, 60, 0], armR: [60, -20, 60, 0] }) : hide(seryozha)
  }
  const setMura = (v: string) => {
    if (!enter(mura, v)) return
    if (v === 'run') {
      const gal = SZ - SK.HB + 0.5
      const path: V3[] = [
        [-4.4, SK.DECK, gal],
        [-18.4, SK.DECK, gal],
        [-21.0, SK.DECK, SZ - 3.0],
        [-23.8, SK.DECK, SZ - 2.0],
      ]
      go(mura, path, 1.6, { turn: -120, pose: { ...STAND, bow: 30, armL: [20, 20, 30, 0], armR: [20, -20, 30, 0], head: [0, 30, 0] } }, { hop: 0.06, pose: RUN })
    } else hide(mura)
    if (enter(bal, v === 'run' ? 'stern' : 'x')) v === 'run' ? at(bal, on(-22.6, SK.DECK, -0.6), -110, { ...STAND, armL: [60, 10, 70, -20], armR: [50, -10, 80, -10] }) : hide(bal)
  }

  k.flagHooks.push((fl: Flags) => {
    f = fl
    setOstap(fl.ostap ?? '')
    setIpp(fl.ipp ?? '')
    setBivouac(fl.bivouac ?? '')
    setZvuk(fl.zvuk ?? '')
    setBand(fl.band ?? '')
    setZav(fl.zavkhoz ?? (fl.argue === '1' ? 'argue' : ''))
    setChlen(fl.argue ?? '')
    setGuard()
    setSalon(fl.salon ?? '')
    setMura(fl.mura ?? '')
    // капитан — на мостике, когда пароход здесь
    if (enter(captain, ship() ? 'bridge' : 'x')) ship() ? at(captain, [15.7, SK.UP, -5.3], 180, { ...STAND, armR: ARMS.back, armL: ARMS.back }) : hide(captain)
    // стул, который волочёт Киса
    W.dragChair.visible = biv() !== 'gone'
    if (fl.ipp !== 'chair' && fl.ipp !== 'drop') W.dragChair.position.set(CH0[0] - 0.48, D1.y, CH0[2] + 0.08)
    if (fl.ipp === 'drop') W.dragChair.position.set(CH0[0] - 1.88, D1.y, CH0[2] - 0.72)
    // стулья в каюте режиссёра — когда всё погружено
    for (const im of S.chairs ?? []) im.visible = biv() === 'gone'
    // колёса: на фургончике или в тиражном зале
    const inHall = fl.wheels === 'hall' || biv() === 'gone'
    W.van.wheels.visible = !inHall
    if (S.lottery) S.lottery.g.visible = inHall
    W.gang.visible = ship() === 'moored' && fl.gang !== 'off'
    W.safe.visible = biv() !== 'gone'
    W.press.visible = (fl.press ?? (biv() === 'gone' ? 'hold' : 'deck')) !== 'hold'
  })

  // ── кадры, следующие за куклами ──
  const hp = new THREE.Vector3()
  const frame = (d: Doll, id: string, o: { w?: number; h?: number; yaw?: number; dy?: number; pitch?: number } = {}) => {
    if (!d.root.visible) return
    d.head.getWorldPosition(hp)
    const v = views[id]
    v.at = [hp.x, hp.y - (o.dy ?? 0.35), hp.z]
    v.w = o.w ?? 2.8
    v.h = o.h ?? 2.4
    v.yaw = o.yaw ?? 0
    v.pitch = o.pitch ?? 6
  }
  const sp = new THREE.Vector3()

  k.anim((t, dt) => {
    clock = t
    for (const a of [ostap, ipp, typA, typB, esp, sentry, pers, mech, ...kr, ...zvuk, plash, geo, simb, kino, ...band, captain, chlen, zav, sestrin, seryozha, mura, bal]) a.w.update(dt)
    const since = (a: Act) => t - a.t0
    // часовой прохаживается у несгораемого шкафа
    if (sentry.st === 'post') {
      const ph = (t * 0.25) % 2
      const u = ph < 1 ? smooth(ph) : 1 - smooth(ph - 1)
      sentry.d.root.position.set(3.0 + u * 2.6, D1.y, 2.2)
      sentry.d.v.turn = ph < 1 ? 90 : -90
      sentry.d.v.legL0 = Math.sin(t * 6) * 18
      sentry.d.v.legR0 = -Math.sin(t * 6) * 18
    }
    for (const [i, a] of [typA, typB].entries())
      if (a.st === 'cabin') {
        a.d.v.armL2 = 96 + Math.max(0, Math.sin(t * 13 + i)) * 14
        a.d.v.armR2 = 96 + Math.max(0, Math.sin(t * 11 + i * 2)) * 14
        a.d.v.headZ = Math.sin(t * 0.9 + i * 2) > 0.85 ? 12 : 0
      }
    // Персицкий смотрит в бинокль — чуть водит им
    if (pers.st === 'bino') pers.d.v.headY = Math.sin(t * 0.4) * 10
    // Симбиевич: руки то к кремлю, то к капитану
    if (simb.st === 'arms') {
      const up = Math.sin(t * 1.1) > 0
      simb.d.v.turn += ((up ? 182 : 82) - simb.d.v.turn) * Math.min(1, dt * 3)
      simb.d.v.armL0 = up ? 160 : 120
      simb.d.v.armR0 = up ? 160 : 120
      simb.d.v.armL1 = 20
      simb.d.v.armR1 = -20
      simb.d.v.headX = up ? -30 : -20
    }
    // Киса волочёт стул: шаг назад, стул следом
    if (ipp.st === 'chair' && !ipp.w.active) {
      const u = clamp01((since(ipp) - 2.0) / 4.5)
      const x = CH0[0] - 1.1 - u * 1.4
      const z = CH0[2] - 0.3 - u * 0.8
      ipp.d.root.position.set(x, D1.y, z)
      ipp.d.v.turn = 60
      W.dragChair.position.set(x + 0.62, D1.y, z + 0.38)
      W.dragChair.rotation.z = -0.25 * Math.min(1, u * 4)
    } else if (ipp.st !== 'chair') W.dragChair.rotation.z = 0
    // Киса кричит, машет
    if (ipp.st === 'squeak' || ipp.st === 'signal') {
      ipp.d.v.armR0 = 140 + Math.sin(t * 7) * 25
      if (ipp.st === 'squeak' && Math.sin(t * 5) > 0) ipp.d.say(0.2)
    }
    if (ostap.st === 'call') ostap.d.v.armR0 = 140 + Math.sin(t * 6) * 20
    if (zvuk[0].st === 'look') zvuk.forEach((a, i) => (a.d.v.armR0 = 90 + Math.sin(t * 3 + i) * 20))
    if (zvuk[0].st === 'salon') zvuk.forEach((a, i) => (a.d.v.armR0 = 70 + Math.sin(t * 4 + i * 1.3) * 30))
    if (chlen.st === '1') chlen.d.v.armR0 = 110 + Math.sin(t * 5) * 30
    // Мура на корме смотрит в воду, потом бежит назад; виртуоз-балалаечник — к ней
    if (mura.st === 'run' && !mura.w.active && since(mura) > 22) {
      mura.t0 = t
      const gal = SZ - SK.HB + 0.5
      mura.d.set(RUN)
      mura.w.start(
        [
          [-23.8, SK.DECK, SZ - 2.0],
          [-21.0, SK.DECK, SZ - 3.0],
          [-18.4, SK.DECK, gal],
          [-4.4, SK.DECK, gal],
          [-18.4, SK.DECK, gal],
          [-21.0, SK.DECK, SZ - 3.0],
          [-23.8, SK.DECK, SZ - 2.0],
        ],
        1.6,
        0,
        { hop: 0.06, roll: 0.08 },
      )
      mura.w.done = () => {
        mura.d.v.turn = -120
        mura.d.set({ ...STAND, bow: 30, head: [0, 30, 0], armL: [20, 20, 30, 0], armR: [20, -20, 30, 0] })
      }
    }
    // пыль за Плащуком
    dust.forEach((s, i) => {
      const on2 = plash.st === 'roll' && plash.w.active
      const q = (t * 1.3 + i * 0.2) % 1
      if (on2) {
        plash.d.root.getWorldPosition(sp)
        s.position.set(sp.x - 0.6 - q * 1.6, sp.y + 0.3 + q * 0.8, sp.z + (i - 2) * 0.25)
        s.scale.setScalar(1.1 + q * 2.6)
      }
      s.material.opacity = on2 ? 0.8 * (1 - q) : 0
    })
    // служащие бегут по спуску
    if (biv() === 'live') {
      const u = clamp01((t % 14) / 9)
      W.runners.visible = u < 1
      W.runners.position.set(-74 + u * 30, TOP - (TOP - QUAY) * u + 0.02, WALL_Z + 1.2)
      W.runners.rotation.y = -Math.PI / 2
    } else W.runners.visible = false
    // кадры говорящих
    frame(ostap.d, 'ostap', ostap.st === 'cabin' || ostap.st === 'deal' ? { w: 2.6, h: 2.2, yaw: 8, pitch: 6 } : ostap.st === 'deck' || ostap.st === 'press' ? { w: 4.0, h: 3.2, yaw: 200, pitch: 4 } : ostap.st === 'stop' || ostap.st === 'call' || ostap.st === 'board' || ostap.st === 'speech' ? { w: 3.6, h: 2.8, yaw: 160, pitch: 6 } : ostap.st === 'look' ? { w: 3.6, h: 3.0, yaw: 95, pitch: 6 } : ostap.st === 'key' ? { w: 2.6, h: 2.2, yaw: 205, pitch: 4 } : { w: 2.8, h: 2.4, yaw: ostap.st === 'wall' ? 12 : 150, pitch: 6 })
    frame(ipp.d, 'ipp', ipp.st === 'wall' || ipp.st === 'worry' ? { w: 2.6, h: 2.2, yaw: -10 } : { w: 3.2, h: 2.6, yaw: ipp.st === 'board' ? 200 : 150 })
    frame(zav.d, 'zavkhoz', zav.st === 'cabin' ? { w: 2.6, h: 2.2, yaw: -10, pitch: 6 } : { w: 3.4, h: 2.8, yaw: 160 })
    frame(chlen.d, 'chlenkom', { w: 3.6, h: 2.8, yaw: 190 })
    if (sentry.st === 'gang') frame(sentry.d, 'kontroler', { w: 3.4, h: 2.8, yaw: 196 })
    frame(zvuk[2].d, 'zvuk', zvuk[0].st === 'salon' ? { w: 4.2, h: 3.0, yaw: 10, pitch: 8 } : { w: 4.6, h: 3.4, yaw: 180, pitch: 8 })
    frame(sestrin.d, 'sestrin', { w: 2.6, h: 2.2, yaw: -28 })
    frame(seryozha.d, 'seryozha', { w: 2.6, h: 2.2, yaw: -8 })
    frame(mura.d, 'mura', { w: 5, h: 3.6, yaw: 200 })
    frame(geo.d, 'georgette', { w: 4.6, h: 3.8, yaw: 150, pitch: 22 })
    frame(plash.d, 'plashchuk', { w: 6, h: 4.2, yaw: 10, pitch: 8 })
    frame(kino.d, 'kino', { w: 4.6, h: 3.8, yaw: 170, pitch: 22 })
    // пятерка выбегает из «Плота» — кадр бежит за ними
    if (zvuk[2].st === 'run') frame(zvuk[2].d, 'plot', { w: 6.4, h: 4.8, yaw: 120, pitch: 8, dy: 0.6 })
    if (ipp.st === 'chair' || ipp.st === 'drop') frame(ipp.d, 'chairs', { w: 4.0, h: 3.0, yaw: 160, pitch: 12 })
    if (key.visible) {
      key.getWorldPosition(sp)
      views.key.at = [sp.x, sp.y, sp.z]
    }
    if (esp.st === 'stone') {
      sp.set(0, 0.15, 0.2)
      plates.localToWorld(sp)
      views.plates.at = [sp.x, sp.y - 0.02, sp.z]
      // метка — у правого края стопки, чтобы не закрывать надпись
      sp.set(0.22, 0.16, 0.2)
      plates.localToWorld(sp)
      const hp = nizhny3d.hotspots.plates
      hp[0] = sp.x
      hp[1] = sp.y
      hp[2] = sp.z
    }
  })
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  // июньский день: солнце на западе — над рекой, выше по течению
  day: {
    sky: ['#6e92b4', '#a8bed0', '#e2e2d6'],
    sun: { dir: [0.55, 0.72, 0.45], color: '#fff0d8', power: 2.7 },
    hemi: { sky: '#d0dce6', ground: '#6a604c', power: 1.15 },
    fog: { color: '#d8d6cc', density: 0.0018 },
    exposure: 1.12,
    sat: 0.4,
    clouds: { color: '#ffffff', opacity: 0.45 },
  },
  // «до позднего вечера»: тёплый низкий свет
  evening: {
    sky: ['#5a76a0', '#c8a888', '#f0c898'],
    sun: { dir: [0.7, 0.32, 0.55], color: '#ffc890', power: 2.4 },
    hemi: { sky: '#d8c0a8', ground: '#5a4a38', power: 1.0 },
    fog: { color: '#e0c0a0', density: 0.0022 },
    exposure: 1.18,
    sat: 0.46,
    clouds: { color: '#ffd8b8', opacity: 0.45 },
    lit: true,
  },
  // «Солнце побагровело и свалилось за горизонт»
  sunset: {
    sky: ['#3a4668', '#b8706a', '#f09858'],
    sun: { dir: [0.78, 0.08, 0.6], color: '#ff8a54', power: 1.9 },
    hemi: { sky: '#c8907a', ground: '#3a2a24', power: 0.85 },
    fog: { color: '#d89070', density: 0.0026 },
    exposure: 1.3,
    sat: 0.52,
    disc: { pos: [300, 10, 236], r: 9, color: '#ff5a2a', glow: 0.8 },
    clouds: { color: '#ff9a70', opacity: 0.55 },
    lit: true,
    vignette: 0.55,
  },
  // «В верхнем городе зажглись лампы и фонари»
  dusk: {
    sky: ['#121a2e', '#34405e', '#946a62'],
    sun: { dir: [0.7, 0.2, 0.55], color: '#9a9cc4', power: 1.25 },
    hemi: { sky: '#6a76a0', ground: '#24222a', power: 1.15 },
    fog: { color: '#343a4c', density: 0.0026 },
    exposure: 1.95,
    sat: 0.4,
    stars: 0.35,
    lit: true,
    ink: '#06080e',
    paper: '#dcd8d0',
    vignette: 0.6,
  },
}

// ───────────── виды ─────────────

const shipAt = (lx: number, ly: number, lz: number): V3 => on(lx, ly, lz)
const R = ROOMS
const views: Record<string, View3D> = {
  wide: { at: [-12, 4.2, -2], w: 30, h: 17, yaw: 8, pitch: 9 },
  // пристань и надпись
  sign: { at: [SIGN_X, QUAY + 2.6, WALL_Z], w: 7.4, h: 4.6, yaw: 4, pitch: 6 },
  pair: { at: [SIGN_X, QUAY + 1.3, WALL_Z + 1.0], w: 4.2, h: 3.4, yaw: 8, pitch: 6 },
  debark: { at: [8, 3.0, 2], w: 34, h: 18, yaw: -18, pitch: 12 },
  flags: { at: [26, 6.5, 3.5], w: 26, h: 14, yaw: 6, pitch: 4 },
  smoke: { at: [AR.x - 4, 12, AR.z], w: 16, h: 14, yaw: -8, pitch: 2 },
  rubinstein: { at: [AR.x, 4.5, 6], w: 34, h: 18, yaw: -6, pitch: 8 },
  bales: { at: [29.5, QUAY + 0.9, -3.2], w: 6.4, h: 4.2, yaw: 12, pitch: 10 },
  pots: { at: [40.0, QUAY + 0.3, -4.2], w: 4.8, h: 3.6, yaw: 20, pitch: 48 },
  cargo: { at: [50, QUAY + 0.6, -4.5], w: 12, h: 6.4, yaw: 60, pitch: 22 },
  machines: { at: [21, QUAY + 1.0, -3.8], w: 9, h: 5, yaw: 10, pitch: 14 },
  river: { at: [60, 2.6, 22], w: 40, h: 22, yaw: -101.5, pitch: 1 },
  mechnikov: { at: [-4.2, D1.y + 1.2, 4.3], w: 4.0, h: 3.2, yaw: 30, pitch: 8 },
  bivouac: { at: [0, D1.y + 1.2, 3.4], w: 22, h: 11, yaw: 4, pitch: 18 },
  theatre: { at: [-8.0, D1.y + 0.8, 3.6], w: 7, h: 4.4, yaw: 10, pitch: 18 },
  typists: { at: [10.6, QUAY + 0.9, -3.0], w: 4.8, h: 3.4, yaw: 8, pitch: 10 },
  espanolka: { at: [13.6, QUAY + 1.1, -3.7], w: 2.6, h: 2.2, yaw: 16, pitch: 8 },
  plates: { at: [13.64, QUAY + 0.62, -2.94], w: 0.85, h: 0.72, yaw: 10, pitch: 58 },
  desks: { at: [1.5, D1.y + 1.2, 3.0], w: 7, h: 4.6, yaw: 6, pitch: 14 },
  safe: { at: [4.6, D1.y + 0.9, 3.5], w: 3.4, h: 2.8, yaw: 14, pitch: 8 },
  persick: { at: [D1.x1 - 0.9, D1.y + 1.5, D1.z0 + 2.2], w: 2.6, h: 2.2, yaw: 40, pitch: 4 },
  binocular: { at: [D1.x1 - 0.8, D1.y + 1.62, D1.z0 + 2.2], w: 1.0, h: 0.85, yaw: 50, pitch: 4 },
  // «Скрябин» подходит
  arrive: { at: [-20, 5, 30], w: 46, h: 24, yaw: 0, pitch: 10 },
  shields: { at: shipAt(-8, 5.2, 4.4), w: 16, h: 8, yaw: 20, pitch: 4 },
  whistle: { at: shipAt(SK.FUNNEL.x + 0.5, 9.5, 0), w: 7, h: 6, yaw: 20, pitch: 4 },
  live: { at: [2, 2.2, 4.5], w: 10, h: 8.6, yaw: 186, pitch: 26 },
  slopes: { at: [-46, 16, -40], w: 60, h: 40, yaw: 12, pitch: 2 },
  plashchuk: { at: [-60, TOP, WALL_Z + 1.2], w: 6, h: 4.2, yaw: 10, pitch: 8 },
  plot: { at: [-41, 1.9, -0.8], w: 6.4, h: 4.8, yaw: 120, pitch: 6 },
  zvukrun: { at: [-24, 2.0, -2.5], w: 14, h: 8, yaw: 20, pitch: 10 },
  safelift: { at: [4.8, D1.y + 0.9, 3.6], w: 4.6, h: 3.4, yaw: 190, pitch: 12 },
  georgette: { at: [GX, 2.0, 7.4], w: 4.6, h: 3.8, yaw: 150, pitch: 22 },
  simbievich: { at: [-6.0, D1.y + 1.6, 4.6], w: 3.8, h: 3.4, yaw: 200, pitch: 6 },
  kremlin: { at: [-10, 46, -72], w: 90, h: 46, yaw: 0, pitch: 4 },
  captain: { at: shipAt(15.7, SK.UP + 1.7, -5.3), w: 4.4, h: 3.8, yaw: 214, pitch: -24 },
  kino: { at: [0, D1.y + 2, 4.5], w: 4.2, h: 3.4, yaw: 170, pitch: 6 },
  chairs: { at: [-8.2, D1.y + 0.9, 2.6], w: 4.0, h: 3.0, yaw: 160, pitch: 12 },
  band: { at: [-4, D1.y + 1.2, 2.8], w: 6.4, h: 5.6, yaw: 98, pitch: 6 },
  instruments: { at: [-2.6, D1.y + 1.3, 2.0], w: 2.6, h: 2.0, yaw: 196, pitch: 10 },
  van: { at: [-5.0, QUAY + 1.2, -4.6], w: 5.6, h: 4.2, yaw: 40, pitch: 14 },
  wheels: { at: [-6.0, QUAY + 1.45, -4.6], w: 2.4, h: 2.0, yaw: 24, pitch: 30 },
  // вечер: каюты в разрезе (с реки)
  install: { at: shipAt(13.8, SK.DECK + 1.3, 0.4), w: 4.4, h: 3.0, yaw: -14, pitch: 6 },
  hall: { at: shipAt((R.hall.x0 + R.hall.x1) / 2 - 0.4, SK.DECK + 1.3, 0.4), w: 6.4, h: 3.4, yaw: -6, pitch: 10 },
  sterndesks: { at: shipAt(-20.4, SK.DECK + 1.0, 0.4), w: 6, h: 3.8, yaw: -40, pitch: 16 },
  typ: { at: shipAt((R.typ.x0 + R.typ.x1) / 2, SK.DECK + 1.25, 1.3), w: 3.2, h: 2.6, yaw: 6, pitch: 8 },
  doors: { at: shipAt(-5.6, SK.DECK + 1.3, 3.6), w: 4.2, h: 3.2, yaw: 24, pitch: 4 },
  wires: { at: shipAt(14.0, SK.DECK + 1.2, 0.6), w: 3.2, h: 2.6, yaw: -20, pitch: 8 },
  smallplates: { at: shipAt(-6.0, SK.DECK + 1.5, 3.35), w: 1.5, h: 1.2, yaw: 14, pitch: 2 },
  salon: { at: shipAt((R.salon.x0 + R.salon.x1) / 2, SK.DECK + 1.3, 0.2), w: 5.8, h: 3.2, yaw: 4, pitch: 8 },
  money: { at: shipAt(-16.25, SK.DECK + 0.95, 1.2), w: 2.4, h: 2.0, yaw: 0, pitch: 18 },
  dir: { at: shipAt((R.dir.x0 + R.dir.x1) / 2, SK.DECK + 1.15, 1.5), w: 3.2, h: 2.6, yaw: 6, pitch: 10 },
  cabinchairs: { at: shipAt(R.dir.x0 + 0.9, SK.DECK + 0.8, 1.9), w: 2.4, h: 2.0, yaw: 10, pitch: 16 },
  // берег: Остап у сходен, спор на галерее
  argue: { at: [GX - 2.2, SK.DECK + 1.6, SZ - SK.HB + 0.5], w: 5.2, h: 3.4, yaw: 196, pitch: 6 },
  gangway: { at: [GX, 2.0, 7.2], w: 6, h: 4.2, yaw: 230, pitch: 8 },
  zav: { at: shipAt((R.zav.x0 + R.zav.x1) / 2, SK.DECK + 1.2, 1.4), w: 3.4, h: 2.6, yaw: 4, pitch: 8 },
  key: { at: shipAt(2, SK.UP + 1.0, -3.7), w: 1.1, h: 0.95, yaw: 200, pitch: 6 },
  deck: { at: shipAt(1, SK.UP + 1.2, -3.8), w: 14, h: 7, yaw: 196, pitch: 10 },
  pressv: { at: shipAt(19.2, SK.DECK + 2.2, 0), w: 8, h: 6, yaw: 214, pitch: 18 },
  winch: { at: shipAt(17.8, SK.DECK + 1.0, -1.2), w: 4.6, h: 3.4, yaw: 24, pitch: 12 },
  sunset: { at: [60, 4, 60], w: 50, h: 32, yaw: -133, pitch: 0 },
  town: { at: [50, 16, -40], w: 80, h: 44, yaw: 4, pitch: 3 },
  ravine: { at: [-36, 8.4, -20], w: 11, h: 7, yaw: 6, pitch: 10 },
  shore: { at: [GX - 0.6, 3.4, 6.6], w: 6.4, h: 5.6, yaw: 168, pitch: -6 },
  // говорящие и бегущие (живые)
  ostap: { at: [SIGN_X + 0.6, QUAY + 1.3, WALL_Z + 1.0], w: 2.8, h: 2.4, yaw: 12, pitch: 6 },
  ipp: { at: [SIGN_X - 0.6, QUAY + 1.3, WALL_Z + 1.0], w: 2.6, h: 2.2, yaw: -10, pitch: 6 },
  zavkhoz: { at: [GX - 1.6, SK.DECK + 1.3, SZ - SK.HB + 0.5], w: 3.4, h: 2.8, yaw: 160, pitch: 6 },
  chlenkom: { at: [GX - 2.8, SK.DECK + 1.3, SZ - SK.HB + 0.5], w: 3.6, h: 2.8, yaw: 190, pitch: 6 },
  kontroler: { at: [GX + 0.75, SK.DECK + 1.3, SZ - SK.HB + 0.4], w: 3.6, h: 2.8, yaw: 170, pitch: 6 },
  zvuk: { at: [-2.6, D1.y + 1.3, 2.0], w: 5.2, h: 3.6, yaw: 180, pitch: 8 },
  sestrin: { at: shipAt(-14.3, SK.DECK + 1.4, 1.3), w: 2.6, h: 2.2, yaw: -12, pitch: 6 },
  seryozha: { at: shipAt(-14.6, SK.DECK + 1.4, 0.2), w: 2.6, h: 2.2, yaw: 14, pitch: 6 },
  mura: { at: shipAt(-10, SK.DECK + 1.2, -3.7), w: 5, h: 3.6, yaw: 200, pitch: 6 },
}

export const nizhny3d: Scene3D = {
  id: 'nizhny',
  title: 'Нижний Новгород. Пристань',
  fov: 30,
  shadow: { center: [0, QUAY, 0], size: 18 },
  cast: [
    OSTAP_DANDY,
    IPPOLIT_REGROWN_HAT,
    TYPIST_A,
    TYPIST_B,
    ESPANOLKA,
    SENTRY,
    PERSICK,
    MECHNIKOV,
    KRYUCHNIK,
    ...ZVUK,
    PLASHCHUK,
    GEORGETTE,
    SIMBIEVICH,
    KINO,
    MUSICIAN,
    CAPTAIN,
    CHLENKOM,
    ZAVKHOZ,
    SESTRIN,
    SERYOZHA,
    MURA,
    BALALAECHNIK,
  ],
  defaultTime: 'day',
  times,
  liveViews: true,
  build(k) {
    const water = river(k, -420, 520, EDGE, 900, { color: '#c0c8cc' })
    const { townLit } = embankment(k)
    const { gramo } = city(k, townLit)
    const { gang, flags } = piers(k)
    void flags
    cargo(k)
    // дальний берег и ярмарка за Окой (вверх по течению)
    k.plane(1400, 260, k.mat('#5a6444', { rough: 1 }), 0, 0.6, 840, { rx: -90 })
    const fairG = k.group()
    k.plane(600, 260, k.mat('#6a6c50', { rough: 1 }), 470, 0.5, -10, { rx: -90, parent: fairG })
    const fw = k.mat('#e2d8c2', { rough: 0.85 })
    k.box(70, 12, 14, fw, 210, 0.5, -10, { parent: fairG })
    k.cyl(5, 6, 8, k.mat('#4a5a4a', { rough: 0.6, metal: 0.2 }), 210, 12.5, -10, { parent: fairG, seg: 16 })
    k.box(26, 18, 26, fw, 250, 0.5, -60, { parent: fairG })
    k.ball(9, k.mat('#3a4a3c', { rough: 0.5, metal: 0.3 }), 250, 26, -60, { parent: fairG, seg: 16, scale: [1, 1.2, 1] })
    k.box(7, 32, 7, fw, 280, 0.5, -60, { parent: fairG })
    for (let i = 0; i < 14; i++) k.box(9, 6, 9, k.mat(i % 2 ? '#d8c8a8' : '#c8b490', { rough: 0.9 }), 180 + (i % 7) * 16, 0.5, 20 + Math.floor(i / 7) * 14, { parent: fairG })
    k.bake(fairG)
    // «Антон Рубинштейн» под погрузкой
    const rub = steamer(k, 'АНТОН РУБИНШТЕЙН', { x: AR.x, z: AR.z })
    const rubSmoke = Array.from({ length: 16 }, () => {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDisc('#4a4442', 'nn-smoke'), transparent: true, opacity: 0, depthWrite: false }))
      k.root.add(s)
      return s
    })
    // «Скрябин»
    const S = skryabin(k, { interiors: true, x: SX, z: SZ })
    // фонарь над лебёдкой: в сумерках погрузка идёт при его свете («Лязг лебедки губил все остальные звуки»)
    const wl = on(16.9, SK.UP - 0.45, -1.9)
    k.lamp(wl[0], wl[1], wl[2], '#ffe2b0', 5, 8, ['dusk'])
    townLit.push(k.ball(0.07, k.glow('#ffe2b0'), wl[0], wl[1] + 0.06, wl[2], { seg: 8, cast: false }))
    // бивак тиража: столы друг на друге, несгораемый шкаф (опечатан), чемоданчики, портпледы, ундервуды
    const OM = officeMats(k)
    const bivouac = k.group()
    stamp(k, 'nn-desk', deskTpl(OM, 1.4, 0.75), [
      { x: 0.2, z: 3.4, y: D1.y, turn: 90 },
      { x: 0.2, z: 3.4, y: D1.y + 0.78, turn: 90 },
      { x: -1.2, z: 3.8, y: D1.y, turn: 100 },
    ], bivouac)
    stamp(k, 'nn-table', tableTpl(OM, 1.1, 0.7), [
      { x: -1.2, z: 3.8, y: D1.y + 0.78, turn: 80 },
      { x: 1.4, z: 4.9, y: D1.y, turn: 0 },
      { x: 1.4, z: 4.9, y: D1.y + 1.56, turn: 180, s: [1, -1, 1] },
    ], bivouac)
    for (const [x, z, c, w] of [
      [8.8, -2.6, '#5a3e2a', 0.5],
      [9.9, -4.1, '#3a3430', 0.46],
      [12.0, -2.1, '#6a5038', 0.55],
    ] as const) {
      const s = suitcase(k, bivouac, x, QUAY, z, c, w, 0.34, 0.18)
      s.rotation.y = x * 0.3
    }
    // портпледы — мягкие свёртки в ремнях
    for (const [x, z] of [
      [10.4, -2.0],
      [12.4, -3.0],
    ]) {
      k.cyl(0.18, 0.18, 0.8, k.mat('#6a5a48', { rough: 0.9 }), x, QUAY + 0.18, z, { parent: bivouac, rz: 90, seg: 10 })
      for (const dx of [-0.22, 0.22]) k.cyl(0.19, 0.19, 0.05, k.mat('#2a1e16', { rough: 0.6 }), x + dx, QUAY + 0.18, z, { parent: bivouac, rz: 90, seg: 10, cast: false })
    }
    // ундервуды в футлярах у ног машинисток
    for (const [x, z] of [
      [9.1, -3.0],
      [11.6, -2.3],
    ]) {
      k.box(0.42, 0.24, 0.32, k.mat('#1e1c1a', { rough: 0.4 }), x, QUAY, z, { parent: bivouac })
      k.box(0.12, 0.03, 0.02, k.mat('#c9a24a', { rough: 0.3, metal: 0.8 }), x, QUAY + 0.25, z, { parent: bivouac, cast: false })
    }
    const safe = k.group(4.6, D1.y, 3.4)
    stamp(k, 'nn-safe', safeTpl(OM), [{ x: 0, z: 0, turn: -20 }], safe)
    // печать на дверце — сургуч на шнурке
    k.ball(0.04, k.mat('#a8281c', { rough: 0.4 }), 0.06, 0.95, 0.33, { parent: safe, seg: 8, cast: false })
    // театр Колумба: три стула (четвёртый волочёт Киса), фанера цветов спектра, сундуки, пресс
    const luggage = k.group()
    const CM = chairMats(k)
    const spots: ChairSpot[] = [
      { x: -8.4, y: D1.y, z: 3.7, turn: 160 },
      { x: -7.6, y: D1.y, z: 4.4, turn: 200 },
      { x: -8.4, y: D1.y + 0.43, z: 3.7, turn: 20, flip: true },
    ]
    chairSet(k, CM, spots, luggage)
    const dragChair = gambsChair(k, -7.38, 3.08, 220, { parent: k.root }).group
    const ply = ['#c8321f', '#e08a2a', '#e6c84a', '#4a8a4a', '#3a6aa8', '#6a4a92']
    ply.forEach((c, i) => k.box(1.6 - i * 0.12, 1.1 + (i % 3) * 0.2, 0.03, k.mat(c, { rough: 0.8 }), -11.0 + i * 0.05, D1.y, 4.6 - i * 0.06, { parent: luggage, rx: -12 + i * 2 }))
    for (const [x, z, ry] of [
      [-10.2, 5.6, 0],
      [-9.0, 5.7, 8],
    ] as const) {
      const tg = k.group(x, D1.y, z, { parent: luggage, ry })
      k.box(1.1, 0.6, 0.6, k.mat('#5a4030', { rough: 0.7 }), 0, 0, 0, { parent: tg })
      k.box(1.12, 0.06, 0.62, k.mat('#2a2018', { rough: 0.6 }), 0, 0.42, 0, { parent: tg })
      k.plane(0.8, 0.18, k.mat('#ffffff', { map: boardTexN('trunk', 'ТЕАТР КОЛУМБА', 512, 110, '#5a4030', '#e8dcc0'), rough: 0.8 }), 0, 0.22, 0.302, { parent: tg })
    }
    k.bake(bivouac)
    k.bake(luggage)
    const press = hydraulicPress(k, k.root)
    press.position.set(-4.6, D1.y, 4.6)
    // фордовский фургончик с тиражными колёсами
    const ford = fordTT(k, { x: -6.2, z: -4.6 })
    ford.root.position.y = QUAY
    const vanWheels = lotteryWheels(k, ford.bed, 0, 0.02, 0, 90)
    vanWheels.g.scale.setScalar(0.62)
    // народ: служащие на спуске, любопытные у сходен
    const runners = crowdMass(
      k,
      Array.from({ length: 7 }, (_, i) => [(i % 4) * 1.1 - 2, (i % 2) * 0.8 - 0.4, 1.66 + (i % 3) * 0.04] as [number, number, number?]),
      { coats: ['#4a4a46', '#e2dccb', '#5a5448', '#3e3a36', '#7a7268'], arms: 3 },
    )
    const gapers = crowdMass(
      k,
      Array.from({ length: 10 }, (_, i) => [GX - 4.2 + (i % 5) * 1.0 + (i % 2) * 0.3, D1.z1 - 1.0 - Math.floor(i / 5) * 0.9 - (i % 3) * 0.2, 1.6 + (i % 4) * 0.04] as [number, number, number?]),
      { coats: ['#4a4a46', '#c8bca0', '#5a5448', '#7a7268', '#8a6a5a'], hats: ['#2a2622', null, '#d8cfb6', '#3a3630', null] },
    )
    gapers.position.y = D1.y
    // облака, которые «сдвинулись» от гудка
    const clouds = Array.from({ length: 4 }, (_, i) => {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDisc('#ffffff', 'nn-cloud'), transparent: true, opacity: 0.35, depthWrite: false, fog: false }))
      s.position.set(-140 + i * 95, 85 + (i % 2) * 18, -300)
      s.scale.set(110, 26, 1)
      k.root.add(s)
      return s
    })
    const W: World = {
      water,
      rub,
      rubSmoke,
      townLit,
      clouds,
      gang,
      bivouac,
      luggage,
      dragChair,
      van: { root: ford.root, wheels: vanWheels.g },
      press,
      safe,
      runners,
      gapers,
      gramo,
      lamps: [],
      glows: [],
    }
    people(k, W, S, nizhny3d.views)
    shipRig(k, { ships: [S], presets: times, refDist: 36, shadowY: QUAY, shadowBox: [-80, 70, -16, 24] })

    // ── пароход подходит: путь «разворачиваясь против течения» ──
    const curve = new THREE.CatmullRomCurve3(
      [
        [70, 36],
        [20, 40],
        [-24, 37],
        [-42, 27],
        [-36, 17.5],
        [-16, 13.4],
        [SX, SZ],
      ].map(([x, z]) => new THREE.Vector3(x, 0, z)),
    )
    let shipState = '?'
    let shipT0 = 0
    let shipU = 0
    let clock = 0
    let gudokAt = -10
    let pressT0 = 0
    const tan = new THREE.Vector3()
    const pos = new THREE.Vector3()
    k.flagHooks.push((fl) => {
      const v = fl.ship ?? ''
      if (v === shipState) return
      shipState = v
      shipT0 = clock
      if (v === 'come') shipU = 0
      S.root.visible = v !== ''
    })
    k.fx('gudok', 6, (pp) => {
      puffSteam(S, pp)
      if (pp < 0.05) gudokAt = clock
      clouds.forEach((c, i) => (c.position.x += 0.35 * (i % 2 ? 1 : -1)))
    })
    k.timed.push((time, isLit) => {
      const lit = time === 'dusk'
      for (const o of townLit) o.visible = lit
      S.lights.visible = isLit
      rub.lights.visible = isLit
      water.path.visible = false
      for (const c of clouds) c.material.opacity = time === 'dusk' ? 0.08 : 0.35
    })
    k.anim((t, dt) => {
      clock = t
      water.tex.offset.x = t * 0.012
      // дым «Антона Рубинштейна» — густой, «курчавый как цветная капуста»
      rubSmoke.forEach((s, i) => {
        const q = (t * 0.09 + (i >> 1) / 8) % 1
        const side = i % 2 ? 0.7 : -0.5
        s.position.set(AR.x - 3 - q * 6 + side * q, 13.0 + q * 5.5 + side * 0.4, AR.z + Math.sin(i * 1.7 + t * 0.4) * 0.6 + q * 2)
        s.scale.setScalar(1.3 + q * 3.6 + (i % 3) * 0.3)
        s.material.opacity = 0.78 * Math.sin(Math.PI * Math.min(1, q * 1.05))
      })
      // «Скрябин»: подходит по кривой, у дебаркадера — стоит
      if (shipState === 'come') {
        const el = t - shipT0
        shipU = Math.min(1, shipU + dt / 20)
        void el
        const u = smooth(shipU) * 0.98 + shipU * 0.02
        curve.getPointAt(Math.min(1, u), pos)
        curve.getTangentAt(Math.min(1, u), tan)
        S.root.position.set(pos.x, Math.sin(t * 0.8) * 0.03, pos.z)
        S.root.rotation.y = Math.atan2(-tan.z, tan.x)
        churn(S, t, 0.7 * (1 - shipU) + 0.15)
        puffSmoke(S, t, 1)
      } else if (shipState === 'moored') {
        S.root.position.set(SX, 0, SZ)
        S.root.rotation.y = 0
        churn(S, t, 0)
        puffSmoke(S, t, 0.45)
      }
      // кадр «подходит» — за пароходом
      const av = nizhny3d.views.arrive
      av.at = [S.root.position.x, 5, S.root.position.z]
      const sv = nizhny3d.views.shields
      const p2 = new THREE.Vector3(-8, 5.2, 4.4).applyMatrix4(S.root.matrixWorld)
      sv.at = [p2.x, p2.y, p2.z]
      sv.yaw = 20 + (S.root.rotation.y * 180) / Math.PI
      const wv = nizhny3d.views.whistle
      const p3 = new THREE.Vector3(SK.FUNNEL.x + 0.5, 9.5, 0).applyMatrix4(S.root.matrixWorld)
      wv.at = [p3.x, p3.y, p3.z]
      wv.yaw = 20 + (S.root.rotation.y * 180) / Math.PI
      // граммофоны на рынке «состязались» — трубы покачиваются
      gramo.forEach((g, i) => (g.rotation.y = Math.sin(t * 0.7 + i) * 0.4))
      // пресс на гаке: опускают в трюм
      const hook = S.hook
      const cable = hook.getObjectByName('cable') as THREE.Mesh
      const gak = hook.getObjectByName('gak') as THREE.Object3D
      let drop = 1
      if (press.visible && press.parent !== k.root) {
        // висит — опускается ~20 с от верха до дна трюма и остаётся там
        drop = 2.2 + Math.min(6, (t - pressT0) * 0.3)
      }
      gak.position.y = -drop
      cable.scale.y = drop
      cable.position.y = -drop
      void gudokAt
    })
    // пресс: на гаке или на дебаркадере
    k.flagHooks.push((fl) => {
      const st = fl.press ?? ''
      if (st === 'hang' && press.parent === k.root) pressT0 = clock
      if (st === 'hang') {
        const gak = S.hook.getObjectByName('gak') as THREE.Object3D
        gak.add(press)
        press.position.set(0, -2.0, 0)
        press.rotation.set(0, 0.4, 0)
      } else if (press.parent !== k.root) {
        k.root.add(press)
        press.position.set(-4.6, D1.y, 4.6)
        press.rotation.set(0, 0, 0)
      }
    })
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(nizhny3d.hotspots)) k.ball(0.06, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
  },
  views,
  hotspots: {
    sign: [SIGN_X, QUAY + 3.0, WALL_Z + 0.05],
    bales: [29.4, QUAY + 1.6, -4.8],
    pots: [40.0, QUAY + 0.4, -4.2],
    plates: [13.86, QUAY + 0.67, -2.98],
    safe: [4.6, D1.y + 1.5, 3.5],
    binocular: [D1.x1 - 0.8, D1.y + 1.66, D1.z0 + 2.2],
    shields: shipAt(-8, 5.2, -4.4),
    wheels: [-6.0, QUAY + 1.6, -4.6],
    chairs: [-8.0, D1.y + 1.0, 4.0],
    instruments: [-2.6, D1.y + 1.3, 2.0],
    money: shipAt(-16.25, SK.DECK + 1.05, 1.2),
    key: shipAt(1.9, SK.UP + 1.32, -3.92),
    cabinchairs: shipAt(R.dir.x0 + 0.5, SK.DECK + 1.1, 1.6),
  },
}
