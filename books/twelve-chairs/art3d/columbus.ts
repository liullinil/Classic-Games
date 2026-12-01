// Театр Колумба — в объёме (глава XXX «В театре Колумба»): премьера «Женитьбы» последним спектаклем сезона.
// «Друзья вступили в гулкий вестибюль театра Колумба. Воробьянинов бросился к кассе и прочел расценку на места»;
// «перед окошечком кассы стояло человек пять скромно одетых людей… Зато у окошечка администратора господствовало
// оживление. Там стояла цветная очередь»; «Администратор трудился, как грузчик. Светлый, брильянтовый пот орошал его
// жирное лицо. Телефон тревожил его поминутно»; «Остапу понравилось музыкальное вступление, исполненное оркестрантами
// на бутылках, кружках Эсмарха, саксофонах и больших полковых барабанах. Свистнула флейта, и занавес, навевая прохладу,
// расступился»; «свисающие с потолка фанерные прямоугольники, выкрашенные в основные цвета солнечного спектра. Ни
// дверей, ни синих кисейных окон не было»; «на протянутой через весь зал проволоке начала спускаться Агафья Тихоновна».
//
// Участки вдоль X; зритель смотрит из +Z в −Z.
//   A. Вестибюль (x ≈ 0): мраморный пол в шашку, колонны, люстра; у задней стены — две будки с окошечками: КАССА
//      (кассирша, «расценка на места», очередь из пяти скромно одетых) и АДМИНИСТРАТОР (застеклённая будка: Яков
//      Менелаевич за столом, телефон «свечкой», пачки пропусков; к окошечку — цветная очередь с записочками); афиши
//      премьеры «Женитьбы», в антракте — афиша спектакля со всем составом; двери в партер.
//   B. Зал и сцена (x ≈ 60): восемнадцать рядов кресел (публика — копиями), ложи по стенам, балкон; оркестровая яма
//      (звуковое оформление на кружках Эсмарха и бутылках, саксофон, полковые барабаны, дирижёр); рампа, портал,
//      красный занавес; на сцене — фанерные прямоугольники цветов спектра на тросах, станок-лестница, гидравлический
//      пресс; проволока от балкона через весь зал до сцены; во втором акте — четыре гамбсовских стула.
//   C. Таганская тюрьма, 1922 год (x ≈ 130): камера, решётка в окне под потолком, нары; молодой Остап и Яков Менелаевич.
//
// Время: evening (вестибюль, антракт — свет в зале) · dim («в фойе уменьшили свет») · show (идёт спектакль: зал
//   в полутьме, сцена в лучах прожекторов) · dark («свет погас»: только фонари швейцаров) · tagan (воспоминание).
// Флаги:
//   pair   = enter | kassa | talk | queue | push | window | pass | afisha | antr | leave — концессионеры в вестибюле;
//   row11  = 1 — концессионеры в одиннадцатом ряду (row11 = laugh — смеются);
//   queue  = 0 — убрать очереди;  menel = work | ask | shrug | think — администратор;
//   curtain = open — занавес раздвинут;  act = 1 | 2 — что на сцене;
//   pod    = ride (въезжает верхом на Степане) | jump | pose | ask | lakey (обратившийся в лакея) — Подколесин;
//   stepan = stand | scratch | hands (стойка на руках) | orch (в оркестре обнимает дирижёра) | wed — Степан;
//   damy   = dance — дамочки в чёрных картонных шляпах;  soldaty = 1 — швейцары с фонарями;  verblud = 1;
//   chairs = carry (негры в цилиндрах выносят стулья) | stage (стулья на сцене);
//   agafya = wire (спускается по проволоке) | chair (спрыгнула на стул) | wed (за столом со Степаном);
//   zhenihi = 1 — женихи (яичница на сковороде, моряк с мачтой, купец Стариков);  kuplety = 1 — Кочкарев и Фекла;
//   frants = 1 — после спектакля молодые люди в фасонных пиджаках у рампы.
// Эффекты: ring (телефон), flute (свистнула флейта), esmarch (удар по кружкам), stomp (публика топает), salto
//   (обратное сальто), curtain (занавес «навевая прохладу»).
// Виды: вестибюль — vestibul, kassa, rascenka, okoshki, ochered, zapiski, admin, okno, telefon, premera, afisha,
//   fojedim; зал — zal, row11, publika, orkestr, kruzhki, zanaves, scena, fanera, damy, stoyka, dirizher, temno,
//   shveytsary, verblud, stulya, provoloka, zontik, podoshvy, salto, yaichnitsa, moryak, starikov, svadba, kuplety,
//   frants; Таганка — tagan; говорящие ostap, ipp, menelaevich, podkolesin, stepan, kochkarev, agafya.
// Метки: rascenka, zapiski, telefon, afisha, kruzhki, fanera, zontik, stulya, yaichnitsa, press.
// (Разработка: ?hotdbg — красные бусины на местах меток.)

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Doll, type DollLook, type Pose } from '../../../src/stage3d/doll'
import { type Flags, type Kit, type V3 } from '../../../src/stage3d/kit'
import { canvasTex, plaster, softDisc, speckle, stains } from '../../../src/stage3d/textures'
import {
  AGAFYA_TRIKO,
  DAMOCHKA,
  DIRIZHER,
  FEKLA,
  FRANT_A,
  FRANT_B,
  FRANT_C,
  IPPOLIT_LAWN,
  IPPOLIT_LAWN_HAT,
  KASSIRSHA30,
  KOCHKAREV,
  MENELAEVICH,
  MENELAEVICH_TAGAN,
  MORYAK,
  MUSICIAN,
  NEGR,
  OSTAP,
  OSTAP_DANDY,
  PODKOLESIN,
  PROHOZHIE,
  SHVEYTSAR,
  STARIKOV,
  STEPAN,
  ZVUK,
} from './cast/ch30'
import { rep, tm } from './parts/cutaway'
import { chairMats, gambsChair } from './parts/gambs'
import { bottle, eggPan, esmarch, leopardSpots, mast, plyPanel, press, saxophone, SPECTRUM, topHat, tutu, umbrella } from './parts/kolumb'
import { lantern } from './parts/luggage'
import { crowdMass, drum, flute, stick } from './parts/parade'
import { drape, rod, type P2 } from './parts/shapes'
import { fitText, SANS, SERIF } from './parts/town'

const RED = '#c8321f'
const INK = '#1c1915'
const D2R = Math.PI / 180
const clamp01 = (x: number) => Math.min(1, Math.max(0, x))

// ───────────── размеры ─────────────

const XA = 0
const XB = 60
const XC = 130
/** A. Вестибюль: пол, задняя стена (z0), срез (z1); будки кассы и администратора у задней стены. */
const VB = { x0: -9, x1: 9, z0: -7, z1: 3, h: 5.6 }
const KASSA = { x: XA - 4.6, w: 2.4, d: 1.6 }
const ADM = { x: XA + 3.8, w: 3.0, d: 2.0 }
const WIN = { y: 1.12, h: 0.4, w: 0.5 }
/** B. Сцена: край (z), задник, высота пола, полуширина; портал; оркестровая яма; ряды. */
const ST = { z: -6.0, back: -15, y: 1.0, half: 7.5 }
const PROS = { z: -6.4, half: 6.0, top: 7.4 }
const PIT = { z0: -5.85, z1: -3.85, y: -0.9, half: 6.2 }
const ROWS = 18
const ROW_STEP = 0.9
const ROW_Z = (r: number) => -3.0 + (r - 1) * ROW_STEP
const SEATS = 16
/** Кресла: по восемь слева и справа от прохода посередине. */
const SEAT_X = (i: number) => (i < 8 ? -7.0 + i * 0.84 : 0.7 + (i - 8) * 0.84)
const HALL = { x0: -9.6, x1: 9.6, back: 17.5, h: 9.5 }
const BALC = { z0: 13.0, y: 4.4 }
/** Места концессионеров: одиннадцатый ряд, кресла № 9 и 10 (справа от прохода). */
const R11 = { z: ROW_Z(11), xO: XB + SEAT_X(8), xI: XB + SEAT_X(9) }
/** Проволока: от балкона над залом — к сцене. */
const WIRE = { a: [XB + 0.35, 6.7, BALC.z0 + 0.6] as V3, b: [XB + 0.35, ST.y + 2.5, -9.7] as V3 }
/** Четыре стула на сцене (во втором акте) — в ряд у середины. */
const CHAIRS_AT: [number, number][] = [
  [XB - 2.1, -8.6],
  [XB - 0.7, -8.6],
  [XB + 0.7, -8.6],
  [XB + 2.1, -8.6],
]
/** C. Таганская тюрьма. */
const CELL = { w: 4.2, d: 3.6, h: 3.4 }

const wirePt = (t: number): V3 => [WIRE.a[0] + (WIRE.b[0] - WIRE.a[0]) * t, WIRE.a[1] + (WIRE.b[1] - WIRE.a[1]) * t, WIRE.a[2] + (WIRE.b[2] - WIRE.a[2]) * t]

// ───────────── фактуры ─────────────

/** Мраморный пол в шашку: чёрные и белые плиты по 0,5 м с прожилками. Развёртка — на 2 м. */
function checkerTex(): THREE.CanvasTexture {
  return canvasTex('col-checker', 256, 256, (ctx, w, h, rnd) => {
    const n = 4
    const s = w / n
    for (let i = 0; i < n; i++)
      for (let j = 0; j < n; j++) {
        const dark = (i + j) % 2 === 1
        ctx.fillStyle = dark ? '#3a3430' : '#e6ddca'
        ctx.fillRect(i * s, j * s, s, s)
        ctx.strokeStyle = dark ? 'rgba(200,190,170,0.15)' : 'rgba(90,80,70,0.2)'
        ctx.lineWidth = 1
        for (let v = 0; v < 2; v++) {
          ctx.beginPath()
          ctx.moveTo(i * s + rnd() * s, j * s)
          ctx.bezierCurveTo(i * s + rnd() * s, j * s + s * 0.3, i * s + rnd() * s, j * s + s * 0.7, i * s + rnd() * s, j * s + s)
          ctx.stroke()
        }
      }
    ctx.strokeStyle = 'rgba(30,24,18,0.5)'
    for (let i = 0; i <= n; i++) {
      ctx.beginPath()
      ctx.moveTo(i * s, 0)
      ctx.lineTo(i * s, h)
      ctx.moveTo(0, i * s)
      ctx.lineTo(w, i * s)
      ctx.stroke()
    }
    speckle(ctx, w, h, rnd, 800, 0.06)
  })
}

/** Афиша у входа: «СЕГОДНЯ · ПРЕМЬЕРА · «ЖЕНИТЬБА» · ПОСЛЕДНИЙ СПЕКТАКЛЬ СЕЗОНА» — конструктивистская, в красном. */
function premeraTex(): THREE.CanvasTexture {
  return canvasTex('col-premera', 512, 768, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#e8dcbe'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = RED
    ctx.fillRect(0, 0, w, 120)
    fitText(ctx, 'ТЕАТР КОЛУМБА', w / 2, 62, 64, w - 40, { color: '#f2e6c8', ls: 0.08 })
    ctx.save()
    ctx.translate(w / 2, 300)
    ctx.rotate(-0.12)
    fitText(ctx, '«ЖЕНИТЬБА»', 0, 0, 120, w - 50, { color: INK })
    ctx.restore()
    fitText(ctx, 'СЕГОДНЯ · ПРЕМЬЕРА', w / 2, 170, 44, w - 60, { color: RED })
    // спектр полосами
    SPECTRUM.forEach((c, i) => {
      ctx.fillStyle = c
      ctx.fillRect(60 + i * 56, 400 + (i % 2) * 18, 48, 120 - (i % 3) * 20)
    })
    fitText(ctx, 'последний спектакль сезона', w / 2, 590, 36, w - 60, { color: INK, font: SERIF, italic: true, weight: 400 })
    fitText(ctx, 'нач. в 8 ч. веч.', w / 2, 650, 30, w - 60, { color: INK, font: SERIF, italic: true, weight: 400 })
    stains(ctx, w, h, rnd, 8, 0.12, 0.3)
  })
}

/** Расценка на места — прейскурант у кассы. */
function rascenkaTex(): THREE.CanvasTexture {
  return canvasTex('col-rascenka', 384, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#f0e8d4'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = INK
    ctx.lineWidth = 4
    ctx.strokeRect(10, 10, w - 20, h - 20)
    fitText(ctx, 'РАСЦЕНКА МЕСТ', w / 2, 46, 36, w - 50, { color: INK })
    const rows: [string, string][] = [
      ['Ложи бенуара', '15 р.'],
      ['Партер 1—5 ряд', '5 р.'],
      ['6—10 ряд', '4 р.'],
      ['11—15 ряд', '3 р. 50 к.'],
      ['16 ряд', '3 р.'],
      ['17—18 ряд', '2 р. 50 к.'],
      ['Балкон', '1 р. 20 к.'],
      ['Галерея', '60 к.'],
    ]
    rows.forEach(([a, b], i) => {
      const y = 104 + i * 46
      ctx.font = `400 26px ${SERIF}`
      ctx.fillStyle = i === 4 ? RED : INK
      ctx.textAlign = 'left'
      ctx.textBaseline = 'middle'
      ctx.fillText(a, 32, y)
      ctx.textAlign = 'right'
      ctx.fillText(b, w - 32, y)
      ctx.strokeStyle = 'rgba(28,25,21,0.3)'
      ctx.lineWidth = 1
      ctx.setLineDash([3, 5])
      ctx.beginPath()
      ctx.moveTo(32, y + 18)
      ctx.lineTo(w - 32, y + 18)
      ctx.stroke()
      ctx.setLineDash([])
    })
    stains(ctx, w, h, rnd, 5, 0.12, 0.3)
  })
}

/**
 * Афиша спектакля — дословно, как прочли её в антракте концессионеры: «Текст — Н. В. Гоголя… Гидравлический пресс —
 * под управлением монтера Мечникова. Афиша набрана, сверстана и отпечатана в школе ФЗУ КРУЛТ».
 */
function afishaTex(): THREE.CanvasTexture {
  return canvasTex('col-afisha', 640, 1024, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#ece2c6'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = INK
    ctx.fillRect(0, 0, w, 130)
    fitText(ctx, 'ЖЕНИТЬБА', w / 2, 68, 92, w - 60, { color: '#f2e6c8', ls: 0.12 })
    const big = ['Текст — Н. В. Гоголя', 'Стихи — М. Шершеляфамова', 'Литмонтаж — И. Антиохийского', 'Музыкальное сопровождение — X. Иванова', 'Автор спектакля — Ник. Сестрин', 'Вещественное оформление — Симбиевич-Синдиевич']
    big.forEach((t, i) => fitText(ctx, t, w / 2, 180 + i * 58, 34, w - 60, { color: i === 5 ? RED : INK, font: SANS, weight: 600 }))
    const small = [
      'Свет — Платон Плащук.',
      'Звуковое оформление — Галкина, Палкина,',
      'Малкина, Чалкина и Залкинда.',
      'Грим — мастерской Крулт. Парики — Фома Кочура.',
      'Мебель — древесных мастерских',
      'Фортинбраса при Умслопогасе им. Валтасара.',
      'Инструктор акробатики — Жоржетта Тираспольских.',
      'Гидравлический пресс —',
      'под управлением монтера Мечникова.',
    ]
    small.forEach((t, i) => fitText(ctx, t, w / 2, 560 + i * 40, 24, w - 70, { color: INK, font: SERIF, weight: 400 }))
    ctx.fillStyle = 'rgba(28,25,21,0.85)'
    ctx.fillRect(60, 940, w - 120, 2)
    fitText(ctx, 'Афиша набрана, сверстана и отпечатана', w / 2, 966, 20, w - 80, { color: INK, font: SERIF, italic: true, weight: 400 })
    fitText(ctx, 'в школе ФЗУ КРУЛТ', w / 2, 994, 20, w - 80, { color: INK, font: SERIF, italic: true, weight: 400 })
    stains(ctx, w, h, rnd, 10, 0.12, 0.3)
    speckle(ctx, w, h, rnd, 1500, 0.05)
  })
}

/** Записочка — клочок бумаги с каракулями. */
function zapiskaTex(): THREE.CanvasTexture {
  return canvasTex('col-zapiska', 128, 96, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#f2ece0'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = 'rgba(40,40,90,0.85)'
    ctx.lineWidth = 2
    for (let i = 0; i < 4; i++) {
      ctx.beginPath()
      let x = 10
      const y = 18 + i * 18
      ctx.moveTo(x, y)
      while (x < w - 10 - rnd() * 30) {
        x += 3 + rnd() * 4
        ctx.lineTo(x, y - Math.abs(Math.sin(x)) * 5)
      }
      ctx.stroke()
    }
  })
}

/** Кирпич тюремной камеры. */
function cellTex(): THREE.CanvasTexture {
  return canvasTex('col-cell', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#6a6056'
    ctx.fillRect(0, 0, w, h)
    const bh = 22
    for (let r = 0; r * bh < h; r++) {
      const off = (r % 2) * 28
      for (let x = -off; x < w; x += 56) {
        const k = 0.75 + rnd() * 0.35
        ctx.fillStyle = `rgb(${Math.round(150 * k)},${Math.round(130 * k)},${Math.round(116 * k)})`
        ctx.fillRect(x + 2, r * bh + 2, 52, bh - 4)
      }
    }
    stains(ctx, w, h, rnd, 14, 0.3, 0.2)
  })
}

// ───────────── материалы ─────────────

interface Mats {
  wall: THREE.Material
  white: THREE.Material
  gold: THREE.Material
  woodD: THREE.Material
  wood: THREE.Material
  velvet: THREE.Material
  velvetD: THREE.Material
  glass: THREE.Material
  iron: THREE.Material
  paper: THREE.Material
  dark: THREE.Material
  floor: THREE.Material
}

function mats(k: Kit): Mats {
  return {
    wall: tm(k, rep(plaster('#d8c8a8', { worn: 0.4, key: 'col-wall' }), 1 / 3), { rough: 0.95 }),
    white: k.mat('#ece4d0', { rough: 0.7 }),
    gold: k.mat('#c9a24a', { rough: 0.3, metal: 0.85 }),
    woodD: k.mat('#3e2c1e', { rough: 0.6 }),
    wood: k.mat('#6a4a30', { rough: 0.65 }),
    velvet: k.mat('#8a1e1a', { rough: 0.95 }),
    velvetD: k.mat('#5a1612', { rough: 0.95, side: THREE.DoubleSide }),
    glass: k.mat('#d8e6ec', { rough: 0.05, metal: 0.1, transparent: true, opacity: 0.16 }),
    iron: k.mat('#2a2826', { rough: 0.45, metal: 0.55 }),
    paper: k.mat('#f2ece0', { rough: 0.9 }),
    dark: k.mat('#1c1816', { rough: 1 }),
    floor: k.mat('#4a3626', { rough: 0.8 }),
  }
}

// ───────────── A. вестибюль ─────────────

interface Vestibule {
  phone: THREE.Group
  bell: THREE.Sprite[]
  chandelier: THREE.Object3D[]
  notes: THREE.Group[]
}

/** Будка с окошечком: нижняя филёнка, стеклянный верх в переплёте, карниз с вывеской, полочка под окошечком. */
function booth(k: Kit, M: Mats, x: number, w: number, d: number, sign: string, key: string, parent: THREE.Object3D): void {
  const z0 = VB.z0
  const zf = z0 + d
  const g = k.group(0, 0, 0, { parent })
  const H = 2.6
  // филёнки
  k.box(w, WIN.y, 0.06, M.woodD, x, 0, zf, { parent: g })
  for (const s of [-1, 1]) k.box(0.06, WIN.y, d, M.woodD, x + (s * w) / 2, 0, z0 + d / 2, { parent: g })
  // стойки переплёта, карниз
  for (const px of [-w / 2, -WIN.w / 2 - 0.03, WIN.w / 2 + 0.03, w / 2]) k.box(0.06, H - WIN.y, 0.08, M.woodD, x + px, WIN.y, zf, { parent: g })
  for (const s of [-1, 1]) k.box(0.08, H - WIN.y, 0.06, M.woodD, x + (s * w) / 2, WIN.y, z0 + d / 2, { parent: g })
  for (const sx of [-1, 1]) k.box(0.06, 0.06, d, M.woodD, x + (sx * w) / 2, WIN.y + WIN.h + 0.03, z0 + d / 2, { parent: g })
  k.box(w, 0.06, 0.08, M.woodD, x, WIN.y + WIN.h, zf, { parent: g })
  k.box(w + 0.16, 0.3, d + 0.1, M.wood, x, H, z0 + d / 2 - 0.05, { parent: g })
  // полочка под окошечком
  k.box(0.9, 0.04, 0.32, M.wood, x, WIN.y - 0.04, zf + 0.16, { parent: g })
  k.bake(g)
  // стёкла (прозрачные — вне «запечки»)
  const gl = M.glass
  const sideW = w / 2 - WIN.w / 2 - 0.06
  for (const s of [-1, 1]) {
    k.box(sideW, H - WIN.y - 0.02, 0.012, gl, x + s * (WIN.w / 2 + 0.03 + sideW / 2), WIN.y + 0.01, zf, { parent, cast: false })
    k.box(0.012, H - WIN.y - 0.02, d - 0.08, gl, x + (s * w) / 2, WIN.y + 0.01, z0 + d / 2, { parent, cast: false })
  }
  k.box(WIN.w + 0.06, H - WIN.y - WIN.h - 0.06, 0.012, gl, x, WIN.y + WIN.h + 0.06, zf, { parent, cast: false })
  // вывеска на карнизе
  const t = canvasTex('col-sign-' + key, 512, 96, (ctx, cw, ch) => {
    ctx.fillStyle = '#1c1915'
    ctx.fillRect(0, 0, cw, ch)
    ctx.strokeStyle = '#c9a24a'
    ctx.lineWidth = 4
    ctx.strokeRect(6, 6, cw - 12, ch - 12)
    fitText(ctx, sign, cw / 2, ch / 2 + 2, 56, cw - 40, { color: '#e8c860', ls: 0.12 })
  })
  k.plane(w - 0.2, 0.26, k.mat('#ffffff', { map: t, rough: 0.6 }), x, H + 0.15, zf + 0.055, { parent })
}

function vestibule(k: Kit, M: Mats): Vestibule {
  const g = k.group()
  const W = VB.x1 - VB.x0
  // пол, стены, пилястры, карниз
  k.box(W, 0.1, VB.z1 - VB.z0, k.texN(checkerTex(), W / 2, (VB.z1 - VB.z0) / 2, { rough: 0.35 }), XA, -0.1, (VB.z0 + VB.z1) / 2, { parent: g, cast: false })
  k.box(W + 0.6, VB.h, 0.3, M.wall, XA, 0, VB.z0 - 0.15, { parent: g })
  for (const s of [-1, 1]) k.box(0.3, VB.h, VB.z1 - VB.z0, M.wall, XA + s * (W / 2 + 0.15), 0, (VB.z0 + VB.z1) / 2, { parent: g })
  for (const x of [-7.6, -1.2, 1.4, 7.6]) k.box(0.5, VB.h, 0.14, M.white, XA + x, 0, VB.z0 + 0.07, { parent: g })
  k.box(W, 0.4, 0.4, M.white, XA, VB.h - 0.4, VB.z0 + 0.2, { parent: g })
  k.box(W, 0.3, 0.3, M.white, XA, 0, VB.z0 + 0.15, { parent: g })
  // колонны у боковых стен
  const colM = k.mat('#e2d6c0', { rough: 0.4 })
  for (const sx of [-1, 1])
    for (const z of [-2.6, 1.6]) {
      const x = XA + sx * 7.5
      k.box(0.8, 0.3, 0.8, colM, x, 0, z, { parent: g })
      k.cyl(0.28, 0.32, VB.h - 0.7, colM, x, 0.3, z, { parent: g, seg: 16 })
      k.box(0.8, 0.4, 0.8, colM, x, VB.h - 0.4, z, { parent: g })
    }
  // двери в партер (правая стена) и входные двери (левая)
  for (const z of [-4.6, -0.4]) {
    k.box(0.1, 2.6, 1.4, M.woodD, XA + W / 2 - 0.05, 0, z, { parent: g })
    k.box(0.12, 0.1, 1.6, M.gold, XA + W / 2 - 0.06, 2.6, z, { parent: g })
    k.box(0.1, 2.6, 1.4, k.mat('#2a3236', { rough: 0.2, metal: 0.3 }), XA - W / 2 + 0.05, 0, z, { parent: g })
  }
  k.bake(g)
  // будки
  booth(k, M, KASSA.x, KASSA.w, KASSA.d, 'КАССА', 'kassa', k.root)
  booth(k, M, ADM.x, ADM.w, ADM.d, 'АДМИНИСТРАТОР', 'adm', k.root)
  // внутри будки администратора: стол, телефон «свечкой», пачки пропусков, бумаги, чернильница
  const inner = k.group()
  k.box(1.5, 0.05, 0.7, M.wood, ADM.x + 0.2, 0.95, VB.z0 + ADM.d - 0.55, { parent: inner })
  for (const sx of [-1, 1]) k.box(0.06, 0.95, 0.66, M.woodD, ADM.x + 0.2 + sx * 0.7, 0, VB.z0 + ADM.d - 0.55, { parent: inner })
  for (let i = 0; i < 4; i++) k.box(0.18, 0.06 + i * 0.02, 0.12, M.paper, ADM.x - 0.25 + i * 0.22, 1.0, VB.z0 + ADM.d - 0.45, { parent: inner })
  k.box(0.4, 0.01, 0.3, M.paper, ADM.x + 0.55, 1.0, VB.z0 + ADM.d - 0.6, { parent: inner, ry: 14 })
  k.cyl(0.04, 0.05, 0.06, k.mat('#1c1a18', { rough: 0.3 }), ADM.x + 0.8, 1.0, VB.z0 + ADM.d - 0.75, { parent: inner, seg: 8 })
  // касса: стол кассирши, ящик с билетами
  k.box(1.2, 0.05, 0.6, M.wood, KASSA.x, 0.95, VB.z0 + KASSA.d - 0.45, { parent: inner })
  k.box(0.5, 0.3, 0.3, M.woodD, KASSA.x - 0.3, 1.0, VB.z0 + KASSA.d - 0.5, { parent: inner })
  for (let i = 0; i < 6; i++) k.box(0.06, 0.08, 0.02, k.mat(['#e8d8a0', '#c8a0a0', '#a0c0a8'][i % 3], { rough: 0.9 }), KASSA.x - 0.48 + i * 0.07, 1.22, VB.z0 + KASSA.d - 0.36, { parent: inner, cast: false })
  k.bake(inner)
  // телефон «свечкой»: подставка, стойка, рожок, слуховая трубка на рычаге
  const phone = k.group(ADM.x + 0.65, 1.0, VB.z0 + ADM.d - 0.45)
  const bak = k.mat('#161412', { rough: 0.3, metal: 0.3 })
  k.cyl(0.07, 0.08, 0.03, bak, 0, 0, 0, { parent: phone, seg: 12 })
  k.cyl(0.018, 0.022, 0.3, bak, 0, 0.03, 0, { parent: phone, seg: 8 })
  k.cyl(0.04, 0.02, 0.06, bak, 0, 0.33, 0.02, { parent: phone, rx: 60, seg: 8 })
  k.cyl(0.015, 0.015, 0.14, bak, 0.05, 0.2, 0, { parent: phone, seg: 6 })
  k.cyl(0.03, 0.02, 0.05, bak, 0.05, 0.34, 0, { parent: phone, seg: 8 })
  // звонок дребезжит: дуги
  const bell: THREE.Sprite[] = []
  for (let i = 0; i < 3; i++) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: ringTex(), transparent: true, opacity: 0, depthWrite: false }))
    s.position.set(ADM.x + 0.65, 1.45 + i * 0.05, VB.z0 + ADM.d - 0.45)
    s.scale.set(0.3, 0.3, 1)
    k.root.add(s)
    bell.push(s)
  }
  // люстра
  const chandelier: THREE.Object3D[] = []
  const ch = k.group(XA, VB.h - 1.3, -2.0)
  rod(k, [0, 1.3, 0], [0, 0.3, 0], 0.02, M.gold, ch, 4)
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.7, 0.03, 6, 24), M.gold)
  ring.rotation.x = Math.PI / 2
  ring.position.y = 0.2
  ch.add(ring)
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2
    chandelier.push(k.ball(0.07, k.glow('#ffe8b0', 0.95), Math.cos(a) * 0.7, 0.32, Math.sin(a) * 0.7, { parent: ch, cast: false, seg: 8 }))
  }
  // афиши: премьера — у дверей в партер; расценка — у кассы; афиша спектакля — на левой стене (читают в антракте)
  const pg = k.group()
  k.box(1.6, 2.4, 0.05, M.woodD, XA - 0.0, 0.9, VB.z0 + 0.32, { parent: pg })
  k.plane(1.5, 2.25, k.mat('#ffffff', { map: premeraTex(), rough: 0.85 }), XA, 0.9 + 1.2, VB.z0 + 0.35, { parent: pg })
  k.box(0.8, 1.06, 0.04, M.woodD, KASSA.x - 1.85, 1.1, VB.z0 + 0.32, { parent: pg })
  k.plane(0.74, 0.98, k.mat('#ffffff', { map: rascenkaTex(), rough: 0.85 }), KASSA.x - 1.85, 1.1 + 0.53, VB.z0 + 0.345, { parent: pg })
  k.box(0.05, 2.5, 1.66, M.woodD, XA - VB.x1 + 0.03 + 0.04, 0.9, 0.6, { parent: pg })
  k.plane(1.56, 2.4, k.mat('#ffffff', { map: afishaTex(), rough: 0.85 }), XA + VB.x0 + 0.1, 0.9 + 1.25, 0.6, { parent: pg, ry: 90 })
  // записочки в руках у цветной очереди — ставятся в people()
  return { phone, bell, chandelier, notes: [] }
}

function ringTex(): THREE.CanvasTexture {
  return canvasTex('col-ring', 128, 128, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h)
    ctx.strokeStyle = 'rgba(255,250,236,0.95)'
    ctx.lineWidth = 7
    for (const s of [-1, 1]) {
      ctx.beginPath()
      ctx.arc(w / 2, h / 2, w * 0.36, s > 0 ? -0.7 : Math.PI - 0.7, s > 0 ? 0.7 : Math.PI + 0.7)
      ctx.stroke()
    }
  })
}

// ───────────── B. зал и сцена ─────────────

interface Hall {
  curtain: THREE.Group[]
  panels: THREE.Group[]
  house: THREE.Object3D[]
  ramp: THREE.Object3D[]
  wire: THREE.Mesh
  mugs: THREE.Group[]
  chairs: THREE.Group[]
  pressG: THREE.Group
  spots: THREE.SpotLight[]
  houseLights: THREE.PointLight[]
  rampLights: THREE.PointLight[]
  spill: THREE.PointLight
  chandeliers: THREE.Group[]
}

function hall(k: Kit, M: Mats): Hall {
  const g = k.group(XB, 0, 0)
  const W = HALL.x1 - HALL.x0
  // пол зала, стены, задняя стена, потолок не нужен (разрез)
  k.box(W, 0.1, HALL.back - PIT.z1 + 0.2, M.floor, 0, -0.1, (HALL.back + PIT.z1) / 2, { parent: g, cast: false })
  // ковровая дорожка по проходу
  k.box(1.0, 0.012, HALL.back - PIT.z1 - 1, M.velvet, 0, 0, (HALL.back + PIT.z1) / 2, { parent: g, cast: false })
  const wallH = tm(k, rep(plaster('#b89a7a', { worn: 0.5, key: 'col-hall' }), 1 / 3), { rough: 0.95 })
  for (const s of [-1, 1]) k.box(0.3, HALL.h, HALL.back - ST.back, wallH, s * (W / 2 + 0.15), 0, (HALL.back + ST.back) / 2, { parent: g })
  k.box(W + 0.6, HALL.h, 0.3, wallH, 0, 0, HALL.back + 0.15, { parent: g })
  // ложи по стенам: два яруса барьеров с золотом и бархатом
  for (const s of [-1, 1])
    for (const y of [2.4, 4.6]) {
      k.box(1.0, 0.1, 12, M.woodD, s * (W / 2 - 0.5), y, 3.0, { parent: g })
      k.box(0.1, 0.8, 12, M.velvet, s * (W / 2 - 1.0), y + 0.1, 3.0, { parent: g })
      k.box(0.14, 0.08, 12.1, M.gold, s * (W / 2 - 1.0), y + 0.9, 3.0, { parent: g })
      for (let i = 0; i < 5; i++) k.box(0.12, 2.0, 0.12, M.gold, s * (W / 2 - 1.0), y - (y > 3 ? 0 : 2.4), -3 + i * 3, { parent: g })
    }
  // балкон в глубине зала
  k.box(W, 0.3, HALL.back - BALC.z0, M.woodD, 0, BALC.y, (HALL.back + BALC.z0) / 2, { parent: g })
  k.box(W, 1.0, 0.14, M.velvet, 0, BALC.y + 0.3, BALC.z0, { parent: g })
  k.box(W, 0.08, 0.2, M.gold, 0, BALC.y + 1.3, BALC.z0, { parent: g })
  for (let i = 0; i < 6; i++) k.cyl(0.14, 0.16, BALC.y, M.gold, -7.5 + i * 3, 0, BALC.z0 + 0.3, { parent: g, seg: 10 })
  // оркестровая яма: пол, стенки, барьер
  const pitW = PIT.half * 2
  k.box(pitW, 0.1, PIT.z1 - PIT.z0, M.floor, 0, PIT.y - 0.1, (PIT.z0 + PIT.z1) / 2, { parent: g, cast: false })
  k.box(pitW, -PIT.y, 0.12, M.woodD, 0, PIT.y, PIT.z1 + 0.06, { parent: g })
  for (const s of [-1, 1]) k.box(0.12, -PIT.y + 1.0, PIT.z1 - PIT.z0, M.woodD, s * (PIT.half + 0.06), PIT.y, (PIT.z0 + PIT.z1) / 2, { parent: g })
  k.box(pitW + 0.24, 0.9, 0.1, M.velvet, 0, 0, PIT.z1 + 0.17, { parent: g })
  k.box(pitW + 0.3, 0.06, 0.16, M.gold, 0, 0.9, PIT.z1 + 0.17, { parent: g })
  // сцена: пол-помост, лицевая стенка, рампа, портал с аркой
  const stageW = ST.half * 2
  k.box(stageW, ST.y - PIT.y, ST.z - ST.back, k.mat('#5a4430', { rough: 0.8 }), 0, PIT.y, (ST.z + ST.back) / 2, { parent: g })
  k.box(stageW, 0.04, ST.z - ST.back, tm(k, rep(plaster('#6a5038', { worn: 0.8, key: 'col-boards' }), 1 / 2), { rough: 0.8 }), 0, ST.y, (ST.z + ST.back) / 2, { parent: g, cast: false })
  k.box(stageW, 0.12, 0.3, M.woodD, 0, ST.y - 0.06, ST.z + 0.1, { parent: g })
  // портал: стена с прямоугольным проёмом, золотая рама, ламбрекен
  const pw = W + 0.6
  const holes: P2[][] = [
    [
      [pw / 2 - PROS.half, ST.y],
      [pw / 2 + PROS.half, ST.y],
      [pw / 2 + PROS.half, PROS.top],
      [pw / 2 - PROS.half, PROS.top],
    ],
  ]
  k.extrude(
    [
      [0, ST.y],
      [pw, ST.y],
      [pw, HALL.h],
      [0, HALL.h],
    ],
    0.4,
    wallH,
    -pw / 2,
    0,
    PROS.z + 0.2,
    { parent: g, holes },
  )
  for (const s of [-1, 1]) k.box(0.3, PROS.top - ST.y, 0.12, M.gold, s * (PROS.half + 0.15), ST.y, PROS.z + 0.26, { parent: g })
  k.box(PROS.half * 2 + 0.6, 0.3, 0.12, M.gold, 0, PROS.top, PROS.z + 0.26, { parent: g })
  // задник сцены: тёмный, кирпич голой стены — «ни дверей, ни синих кисейных окон»
  k.box(stageW, HALL.h, 0.3, k.mat('#2e2824', { rough: 1 }), 0, ST.y, ST.back - 0.15, { parent: g })
  for (const s of [-1, 1]) k.box(0.3, HALL.h, ST.z - ST.back, k.mat('#2e2824', { rough: 1 }), s * (ST.half + 0.15), ST.y, (ST.z + ST.back) / 2, { parent: g })
  // станок: лестница-стремянка и помост справа, ступенчатый станок слева
  const wood = k.mat('#a8885a', { rough: 0.8 })
  for (let i = 0; i < 4; i++) k.box(2.4 - i * 0.5, 0.4, 1.4, wood, -4.2 + i * 0.25, ST.y + i * 0.4, -12.4, { parent: g })
  for (const s of [-1, 1]) rod(k, [4.6 + s * 0.35, ST.y, -10.6], [4.6 + s * 0.3, ST.y + 4.2, -11.4], 0.04, wood, g, 5)
  for (let i = 1; i < 10; i++) {
    const t = i / 10
    rod(k, [4.25, ST.y + t * 4.2, -10.6 - t * 0.8], [4.95, ST.y + t * 4.2, -10.6 - t * 0.8], 0.02, wood, g, 4)
  }
  k.box(2.2, 0.1, 1.6, wood, 4.6, ST.y + 2.6, -12.8, { parent: g })
  for (const [x, z] of [
    [3.6, -12.1],
    [5.6, -12.1],
    [3.6, -13.5],
    [5.6, -13.5],
  ])
    k.box(0.1, 2.6, 0.1, wood, x, ST.y, z, { parent: g })
  k.bake(g)

  // ── прозрачное и движущееся — отдельно ──
  // занавес: две половины красного бархата
  const curtain: THREE.Group[] = []
  for (const s of [-1, 1]) {
    const c = k.group(XB + s * (PROS.half / 2 + 0.05), 0, PROS.z - 0.32)
    drape(k, PROS.half + 0.4, PROS.top - ST.y + 0.1, 9, 0.09, M.velvetD, 0, PROS.top + 0.05, 0, { parent: c })
    k.box(PROS.half + 0.4, 0.14, 0.06, M.gold, 0, ST.y + 0.02, 0.05, { parent: c, cast: false })
    curtain.push(c)
  }
  // ламбрекен
  drape(k, PROS.half * 2 + 0.6, 0.9, 16, 0.07, M.velvetD, XB, PROS.top + 0.02, PROS.z - 0.16)
  // рампа: лампочки вдоль края сцены за бортиком
  const ramp: THREE.Object3D[] = []
  for (let i = 0; i < 24; i++) ramp.push(k.ball(0.05, k.glow('#ffe8b0', 0.95), XB - 6.3 + i * 0.55, ST.y + 0.08, ST.z + 0.18, { cast: false, seg: 6 }))
  k.box(stageW - 1.0, 0.16, 0.06, M.woodD, XB, ST.y, ST.z + 0.32, {})
  // фанерные прямоугольники цветов спектра — свисают с колосников на тросах
  const panels: THREE.Group[] = []
  const P: [number, number, number, number, number][] = [
    [-4.6, 6.6, -9.2, 2.2, 1.4],
    [-2.0, 7.2, -10.6, 1.6, 2.4],
    [0.6, 6.4, -9.8, 2.6, 1.2],
    [3.0, 7.0, -10.2, 1.4, 1.9],
    [5.0, 6.2, -9.4, 1.8, 1.3],
    [-3.4, 5.0, -13.2, 2.4, 1.6],
    [1.8, 5.4, -13.6, 2.8, 2.2],
  ]
  P.forEach(([x, y, z, w, h], i) => {
    const pg = plyPanel(k, k.root, w, h, SPECTRUM[i], 9.5 - y)
    pg.position.set(XB + x, y, z)
    pg.rotation.y = ((i % 3) - 1) * 0.18
    panels.push(pg)
  })
  // гидравлический пресс — в глубине сцены справа
  const pressG = press(k)
  pressG.position.set(XB + 2.6, ST.y, -13.2)
  pressG.rotation.y = -0.3
  // проволока через весь зал
  // проволока — от балконного барьера до мачты-стойки за стульями (видна во втором акте)
  const wire = k.tube([WIRE.a, WIRE.b], 0.008, k.mat('#8a867e', { rough: 0.3, metal: 0.85 }), { cast: false, seg: 4 })
  const mastG = k.group(WIRE.b[0], ST.y, WIRE.b[2])
  k.cyl(0.04, 0.05, WIRE.b[1] - ST.y + 0.1, M.iron, 0, 0, 0, { parent: mastG, seg: 8 })
  k.box(0.5, 0.05, 0.5, M.iron, 0, 0, 0, { parent: mastG })
  wire.add(mastG)
  mastG.position.set(WIRE.b[0], ST.y, WIRE.b[2])
  // кружки Эсмарха на раме и бутылки на полке — в яме
  const mugs: THREE.Group[] = []
  const frame = k.group(XB - 3.8, PIT.y, -5.3)
  for (const sx of [-1, 1]) k.box(0.06, 1.7, 0.06, M.woodD, sx * 1.1, 0, 0, { parent: frame })
  k.box(2.3, 0.06, 0.06, M.woodD, 0, 1.7, 0, { parent: frame })
  for (let i = 0; i < 6; i++) {
    const m = k.group(-0.9 + i * 0.36, 1.66, 0, { parent: frame })
    const mug = esmarch(k, m, 0, -0.5, 0, 0.9 + (i % 3) * 0.1)
    void mug
    k.box(0.006, 0.26, 0.006, k.mat('#6a3a2a', { rough: 0.6 }), 0, -0.26, 0, { parent: m, cast: false })
    mugs.push(m)
  }
  const shelf = k.group(XB + 0.9, PIT.y, -5.25)
  k.box(1.6, 0.05, 0.28, M.wood, 0, 0.78, 0, { parent: shelf })
  for (const sx of [-1, 1]) k.box(0.05, 0.78, 0.26, M.woodD, sx * 0.75, 0, 0, { parent: shelf })
  for (let i = 0; i < 8; i++) bottle(k, shelf, -0.66 + i * 0.19, 0.83, 0, 0.9 + (i % 4) * 0.12, i % 2 ? '#2e4a2a' : '#4a3a22')
  // два больших полковых барабана
  drum(k, 0.42, 0.5, { parent: k.root, x: XB + 3.1, y: PIT.y + 0.62, z: -5.0, rx: 90, shell: RED })
  drum(k, 0.36, 0.44, { parent: k.root, x: XB + 4.1, y: PIT.y + 0.55, z: -5.3, rx: 80, shell: '#2e4a6a' })
  // дирижёрский пульт
  k.box(0.6, 0.25, 0.6, M.woodD, XB, PIT.y, -4.35, {})
  k.box(0.5, 0.04, 0.36, M.woodD, XB, PIT.y + 1.25, -4.7, { rx: -24 })
  k.cyl(0.02, 0.02, 1.2, M.iron, XB, PIT.y + 0.25, -4.68, { seg: 5 })
  // кресла партера — один образец копиями; места концессионеров пусты (там куклы)
  const seat = new THREE.Group()
  k.box(0.6, 0.06, 0.46, M.velvet, 0, 0.42, 0, { parent: seat })
  k.box(0.6, 0.52, 0.06, M.velvet, 0, 0.48, 0.24, { parent: seat })
  k.box(0.06, 0.62, 0.52, M.woodD, 0.32, 0, 0.02, { parent: seat })
  const parts = seat.children as THREE.Mesh[]
  const ims = parts.map((src) => {
    const im = new THREE.InstancedMesh(src.geometry, src.material, ROWS * SEATS)
    im.castShadow = true
    im.receiveShadow = true
    k.root.add(im)
    return im
  })
  let ii = 0
  const m4 = new THREE.Matrix4()
  for (let r = 1; r <= ROWS; r++)
    for (let i = 0; i < SEATS; i++) {
      for (let p = 0; p < parts.length; p++) {
        m4.makeTranslation(XB + SEAT_X(i) + parts[p].position.x, parts[p].position.y, ROW_Z(r) + parts[p].position.z)
        ims[p].setMatrixAt(ii, m4)
      }
      ii++
    }
  for (const im of ims) {
    im.instanceMatrix.needsUpdate = true
    im.computeBoundingSphere()
  }
  // публика — затылки и плечи (копиями, разного тона)
  const head = new THREE.SphereGeometry(0.105, 10, 8)
  const body = new THREE.SphereGeometry(0.21, 10, 8)
  const pm = new THREE.MeshStandardMaterial({ roughness: 0.9 })
  const crowd: [number, number][] = []
  const rnd = k.rnd
  for (let r = 1; r <= ROWS; r++)
    for (let i = 0; i < SEATS; i++) {
      if (r === 11 && (i === 8 || i === 9)) continue
      if (rnd() < 0.22) continue
      crowd.push([XB + SEAT_X(i), ROW_Z(r)])
    }
  const imH = new THREE.InstancedMesh(head, pm, crowd.length)
  const imB = new THREE.InstancedMesh(body, pm, crowd.length)
  const hairs = ['#2a2018', '#4a3a2a', '#8a8478', '#c8c0b0', '#1a1410', '#6a4a30']
  const coats = ['#2a2a30', '#4a4a46', '#5a4a3a', '#7a6a5a', '#3a4450', '#8a7a68', '#c8b8a0']
  const col = new THREE.Color()
  crowd.forEach(([x, z], c) => {
    imH.setMatrixAt(c, new THREE.Matrix4().makeTranslation(x + (rnd() - 0.5) * 0.08, 1.18 + rnd() * 0.08, z + 0.06))
    imB.setMatrixAt(c, new THREE.Matrix4().compose(new THREE.Vector3(x, 0.86, z + 0.08), new THREE.Quaternion(), new THREE.Vector3(1, 1.1, 0.7)))
    imH.setColorAt(c, col.set(hairs[c % hairs.length]))
    imB.setColorAt(c, col.set(coats[(c * 7) % coats.length]))
  })
  for (const im of [imH, imB]) {
    im.castShadow = true
    im.receiveShadow = true
    im.instanceMatrix.needsUpdate = true
    if (im.instanceColor) im.instanceColor.needsUpdate = true
    im.computeBoundingSphere()
    k.root.add(im)
  }
  // люстра зала и бра
  const house: THREE.Object3D[] = []
  const chandeliers: THREE.Group[] = []
  for (const [x, z] of [
    [0, 3.5],
    [0, 10],
  ]) {
    const ch = k.group(XB + x, HALL.h - 1.6, z)
    chandeliers.push(ch)
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.9, 0.035, 6, 24), M.gold)
    ring.rotation.x = Math.PI / 2
    ch.add(ring)
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2
      house.push(k.ball(0.07, k.glow('#ffe8b0', 0.95), Math.cos(a) * 0.9, 0.08, Math.sin(a) * 0.9, { parent: ch, cast: false, seg: 8 }))
    }
    rod(k, [0, 0, 0], [0, 1.6, 0], 0.02, M.gold, ch, 4)
  }
  // свет: люстры зала, рампа, прожекторы с балкона на сцену
  const houseLights = [6].map((z) => {
    const l = new THREE.PointLight('#ffe2b0', 0, 18, 1.2)
    l.position.set(XB, HALL.h - 2.0, z)
    k.root.add(l)
    return l
  })
  // свет в оркестровой яме (лампочки над пюпитрами) — подсвечивает музыкантов и снизу сцену, как рампа
  const rampLights = [0].map((x) => {
    const l = new THREE.PointLight('#ffd8a0', 0, 10, 1.2)
    l.position.set(XB + x, PIT.y + 1.6, -4.7)
    k.root.add(l)
    return l
  })
  const spots = [0].map(() => {
    // прожектор под потолком зала, круто вниз на сцену: стена над порталом остаётся в тени
    const sp = new THREE.SpotLight('#fff0d0', 0, 30, 0.44, 0.6, 1.0)
    sp.position.set(XB, HALL.h - 0.3, -0.6)
    sp.target.position.set(XB, ST.y + 0.6, -9.4)
    k.root.add(sp, sp.target)
    return sp
  })
  // отсвет сцены в зале — чтобы в полутьме различались ряды и концессионеры
  const spill = new THREE.PointLight('#ffe0b8', 0, 20, 1.1)
  spill.position.set(XB, 5.0, 4.0)
  k.root.add(spill)
  // четыре гамбсовских стула театра (на сцене во втором акте)
  const CM = chairMats(k)
  const chairs = CHAIRS_AT.map(([x, z]) => gambsChair(k, x, z, 0, { mats: CM, y: ST.y }).group)
  return { curtain, panels, house, ramp, wire, mugs, chairs, pressG, spots, houseLights, rampLights, spill, chandeliers }
}

// ───────────── C. Таганская тюрьма ─────────────

function tagan(k: Kit): void {
  const g = k.group(XC, 0, 0)
  const brick = k.texN(cellTex(), 3, 2.4, { rough: 0.95 })
  k.box(CELL.w, 0.1, CELL.d, k.mat('#4a4640', { rough: 1 }), 0, -0.1, -CELL.d / 2, { parent: g, cast: false })
  k.box(CELL.w + 0.6, CELL.h, 0.3, brick, 0, 0, -CELL.d - 0.15, { parent: g })
  for (const s of [-1, 1]) k.box(0.3, CELL.h, CELL.d, brick, s * (CELL.w / 2 + 0.15), 0, -CELL.d / 2, { parent: g })
  // окно под потолком с решёткой
  k.box(0.9, 0.6, 0.32, k.glow('#e8eef2', 0.95), 0.4, CELL.h - 0.95, -CELL.d - 0.15, { parent: g, cast: false })
  for (let i = 0; i < 5; i++) k.box(0.035, 0.62, 0.05, k.mat('#1c1a18', { rough: 0.5, metal: 0.5 }), 0.4 - 0.36 + i * 0.18, CELL.h - 0.96, -CELL.d + 0.03, { parent: g })
  // нары, параша
  k.box(1.2, 0.08, 2.4, k.mat('#6a5440', { rough: 0.9 }), -CELL.w / 2 + 0.7, 0.5, -CELL.d / 2 - 0.3, { parent: g })
  for (const [x, z] of [
    [-CELL.w / 2 + 0.2, -2.6],
    [-CELL.w / 2 + 1.2, -2.6],
    [-CELL.w / 2 + 0.2, -0.4],
    [-CELL.w / 2 + 1.2, -0.4],
  ])
    k.box(0.08, 0.5, 0.08, k.mat('#4a3a2a', { rough: 0.9 }), x, 0, z, { parent: g })
  k.cyl(0.2, 0.17, 0.4, k.mat('#5a5650', { rough: 0.6, metal: 0.3 }), CELL.w / 2 - 0.4, 0, -CELL.d + 0.45, { parent: g, seg: 10 })
  k.bake(g)
}

// ───────────── люди ─────────────

type Spot = { x: number; z: number; turn: number; pose?: Pose; y?: number; from?: P2 }
const STAND: Pose = { sit: false, lean: 0, twist: 0, bow: 0, head: [0, 0, 0], armL: ARMS.down, armR: ARMS.down }
const at = (x: number, z: number, turn: number, pose: Pose = {}, more: Partial<Spot> = {}): Spot => ({ x, z, turn, pose, ...more })
const turnTo = (fx: number, fz: number, tx: number, tz: number) => Math.atan2(tx - fx, tz - fz) / D2R

/** Где у окошечек стоят: у кассы, у администратора; очередь — от окошечка к залу. */
const KW = { x: KASSA.x, z: VB.z0 + KASSA.d + 0.5 }
const AW = { x: ADM.x, z: VB.z0 + ADM.d + 0.48 }
const PAIR: Record<string, { ostap?: Spot; ipp?: Spot }> = {
  enter: { ostap: at(XA - 5.2, 1.6, 120, { armL: ARMS.back, armR: ARMS.back, head: [0, -10, 0] }, { from: [XA - 8.5, 1.4] }), ipp: at(XA - 6.4, 2.0, 110, { head: [0, -14, 0] }, { from: [XA - 8.6, 2.2] }) },
  kassa: { ostap: at(XA - 2.4, -2.6, -120, { armL: ARMS.back, armR: ARMS.back }), ipp: at(KW.x + 0.95, KW.z + 0.2, 200, { bow: 10, armL: ARMS.back, armR: [40, -6, 60, -20], head: [-20, 12, 0] }, { from: [XA - 5.0, 1.0] }) },
  talk: { ostap: at(XA - 1.6, -2.2, -110, { armL: [30, -20, 80, -40], armR: [90, -10, 50, -20] }), ipp: at(KW.x + 1.2, KW.z + 0.5, 70, { armR: [50, -10, 60, -20], head: [0, 6, 0] }) },
  queue: { ostap: at(AW.x - 1.3, AW.z + 2.4, 160, { armL: ARMS.back, armR: [40, -10, 70, -30], head: [0, -6, 0] }, { from: [XA - 1.6, -2.2] }), ipp: at(XA - 0.6, -1.6, 70, { armL: ARMS.back, head: [0, 4, 0] }, { from: [KW.x + 1.2, KW.z + 0.5] }) },
  push: { ostap: at(AW.x - 0.55, AW.z + 0.9, 170, { bow: 8, armL: [70, -30, 30, 0], armR: [80, 30, 30, 0], head: [0, -4, 0] }), ipp: at(XA - 0.6, -1.6, 70, { armL: ARMS.back, head: [0, 4, 0] }) },
  window: { ostap: at(AW.x - 0.05, AW.z - 0.05, 180, { bow: 14, armL: [40, -10, 50, -20], armR: [60, 10, 40, -10], head: [0, 10, 0] }), ipp: at(XA - 0.6, -1.6, 60, { armL: ARMS.back, head: [0, 4, 0] }) },
  pass: { ostap: at(AW.x - 1.4, AW.z + 1.0, -60, { armL: ARMS.back, armR: [80, -10, 70, -30], head: [-10, -6, 0] }), ipp: at(XA - 0.4, -1.2, 70, { bow: 6, head: [0, -4, 0] }) },
  // читают афишу издали, по обе стороны — кадр афиши остаётся чистым
  afisha: { ostap: at(XA - 6.2, -0.9, -61, { armL: ARMS.crossed, armR: ARMS.crossedB, head: [0, 4, 0] }, { from: [XA - 4, -1.2] }), ipp: at(XA - 6.2, 2.1, -119, { bow: 8, armL: ARMS.back, armR: [40, -6, 60, -20], head: [0, 8, 0] }, { from: [XA - 4, 1.9] }) },
  // разговор в антракте: друг к другу, вполоборота к залу
  antr: { ostap: at(XA - 6.5, -0.4, 75, { armL: ARMS.back, armR: [50, -10, 70, -30], head: [0, 2, 0] }, { from: [XA - 6.2, -0.9] }), ipp: at(XA - 5.1, -0.4, -75, { bow: 6, armL: ARMS.back, armR: [40, -6, 60, -20], head: [0, 4, 0] }, { from: [XA - 6.2, 2.1] }) },
  leave: { ostap: at(XA - 2.0, 1.4, -60, { armL: ARMS.back, armR: [60, -10, 50, -20] }), ipp: at(XA - 2.9, 1.8, -50, { bow: 6 }) },
}
/** Администратор в будке: работает, спрашивает, пожимает плечами, вспоминает. */
const MENEL_AT = { x: ADM.x - 0.05, z: VB.z0 + 0.62 }
const MENEL_POSE: Record<string, Pose> = {
  work: { bow: 10, armL: [50, -10, 40, -20], armR: [60, 10, 50, -20], head: [0, 18, 0] },
  ask: { bow: 4, armL: [50, -10, 40, -20], armR: [80, 20, 60, -20], head: [0, -2, 0] },
  shrug: { armL: [30, -40, 90, -40], armR: [30, 40, 90, 40], head: [-14, 4, 14] },
  think: { bow: 6, armL: ARMS.chest, armR: [110, 20, 140, 0], head: [16, -8, 0] },
}

function people(k: Kit, P: { views: Record<string, View3D>; V: Vestibule; H: Hall }): void {
  // ── вестибюль ──
  const ostapV = doll(k, OSTAP_DANDY, 0, 0, { ...STAND })
  const ippV = doll(k, IPPOLIT_LAWN_HAT, 0, 0, { ...STAND })
  const menel = doll(k, MENELAEVICH, MENEL_AT.x, MENEL_AT.z, { ...STAND, ...MENEL_POSE.work })
  doll(k, KASSIRSHA30, KASSA.x + 0.2, VB.z0 + 0.6, { sit: true, seat: 0.55, armL: [50, -10, 40, -20], armR: [50, 10, 40, -20], head: [0, 10, 0] })
  k.talker('ostap', ostapV)
  k.talker('ipp', ippV)
  k.talker('menelaevich', menel)
  // пот на жирном лице — блёстки
  const sweat: THREE.Sprite[] = []
  for (let i = 0; i < 8; i++) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDisc('#fffaf0'), transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }))
    s.scale.set(0.035, 0.05, 1)
    menel.head.add(s)
    sweat.push(s)
  }
  // цветная очередь к администратору: трое с записочками, за ними — ещё (слитные фигурки)
  const queueLooks: DollLook[] = [FRANT_A, FRANT_C, FRANT_B]
  const qSpots: [number, number, number][] = [
    [AW.x + 0.1, AW.z + 0.6, 180],
    [AW.x + 0.45, AW.z + 1.3, 190],
    [AW.x - 0.15, AW.z + 2.0, 176],
  ]
  const queue = queueLooks.map((L, i) => doll(k, L, qSpots[i][0], qSpots[i][1], { ...STAND, turn: qSpots[i][2], armR: [130, 14, 50, 0] }))
  const noteTex = zapiskaTex()
  for (const d of queue) {
    const n = k.plane(0.16, 0.11, k.mat('#ffffff', { map: noteTex, rough: 0.9, side: THREE.DoubleSide }), 0, -0.1, 0.04, { parent: d.armR.c, rx: -20 })
    void n
  }
  const qMass = k.group()
  crowdMass(
    k,
    [
      [AW.x + 0.3, AW.z + 2.7],
      [AW.x - 0.2, AW.z + 3.4],
      [AW.x + 0.35, AW.z + 4.1],
      [AW.x - 0.1, AW.z + 4.8],
      [AW.x + 0.4, AW.z + 5.5],
    ],
    { coats: ['#7a5a3e', '#3e5a50', '#6a4a6a', '#5a6a8a', '#8a6a3a'], legs: ['#d8c8a0', '#3c3c44', '#e2d2b0'], hats: ['#b8603a', '#e2cf96', '#5a8a5a', null, '#c8321f'], arms: 2, parent: qMass },
  )
  // у кассы — человек пять скромно одетых
  const kq = [doll(k, PROHOZHIE[0], KW.x - 0.05, KW.z + 0.15, { ...STAND, turn: 180 }), doll(k, PROHOZHIE[1], KW.x + 0.2, KW.z + 0.85, { ...STAND, turn: 186 })]
  crowdMass(
    k,
    [
      [KW.x - 0.1, KW.z + 1.6],
      [KW.x + 0.15, KW.z + 2.3],
      [KW.x - 0.05, KW.z + 3.0],
    ],
    { coats: ['#4a4a46', '#5a5448', '#3e3a36'], hats: ['#2a2622', null, '#3a3630'], parent: qMass },
  )
  const queueAll = [...queue, ...kq]

  // ── зал: концессионеры в одиннадцатом ряду ──
  const ostapH = doll(k, OSTAP_DANDY, R11.xO, R11.z, { sit: true, seat: 0.44, turn: 180, armL: ARMS.lap, armR: ARMS.lap })
  const ippH = doll(k, IPPOLIT_LAWN, R11.xI, R11.z, { sit: true, seat: 0.44, turn: 180, armL: ARMS.lap, armR: ARMS.lap })
  k.talker('ostap', ostapH)
  k.talker('ipp', ippH)

  // ── оркестр: звуковое оформление, саксофонист, дирижёр ──
  const S = (L: DollLook) => L.h / 1.75
  const zv = ZVUK.map((L, i) => {
    const pos: [number, number, number][] = [
      [XB - 4.6, -4.75, 160],
      [XB - 3.0, -4.75, 196],
      [XB - 1.6, -4.6, 170],
      [XB + 0.9, -4.6, 180],
      [XB + 3.6, -4.4, 150],
    ]
    const [x, z, t] = pos[i]
    const d = doll(k, L, x, z, { ...STAND, turn: t, armL: [60, -10, 40, -10], armR: [80, 10, 60, -20] })
    d.root.position.y = PIT.y
    return d
  })
  // колотушки у Галкина и Палкина, флейта у Малкина, палочки у Залкинда
  for (const d of [zv[0], zv[1]]) k.cyl(0.03, 0.03, 0.08, k.mat('#ece6d6', { rough: 0.7 }), 0, -0.25, 0.05, { parent: d.armR.c, seg: 8 })
  for (const d of [zv[0], zv[1]]) rod(k, [0, -0.04, 0.02], [0, -0.22, 0.05], 0.008, k.mat('#6a4a30', { rough: 0.7 }), d.armR.c, 4)
  flute(k, zv[2].armR.c, S(ZVUK[2]))
  stick(k, zv[4].armR.c, S(ZVUK[4]))
  stick(k, zv[4].armL.c, S(ZVUK[4]))
  const sax = doll(k, MUSICIAN, XB + 5.0, -4.9, { ...STAND, turn: 200, armL: [50, -10, 80, -40], armR: [40, 10, 90, -40] })
  sax.root.position.y = PIT.y
  saxophone(k, sax.torso, S(MUSICIAN))
  const dir = doll(k, DIRIZHER, XB, -4.35, { ...STAND, turn: 180, armL: [60, -30, 40, -10], armR: [110, 20, 30, 0] })
  dir.root.position.y = PIT.y + 0.25
  rod(k, [0, -0.04, 0.02], [0, -0.06, 0.38], 0.005, k.mat('#ece6d6', { rough: 0.5 }), dir.armR.c, 4)

  // ── «Женитьба»: Подколесин, Степан, Кочкарев, Агафья, Фекла, дамочки, швейцары, негры, женихи ──
  const pod = doll(k, PODKOLESIN, XB, -8, { ...STAND })
  const step = doll(k, STEPAN, XB, -8, { ...STAND })
  leopardSpots(k, step, S(STEPAN))
  const koch = doll(k, KOCHKAREV, XB, -8, { ...STAND })
  const kochTutu = tutu(k, koch, S(KOCHKAREV))
  const aga = doll(k, AGAFYA_TRIKO, XB, -8, { ...STAND })
  // зонтик над правым плечом, куполом к публике (она идёт по проволоке лицом к сцене), надписью к залу
  const zont = umbrella(k, aga.root, S(AGAFYA_TRIKO))
  zont.position.set(-0.42 * S(AGAFYA_TRIKO), 1.05 * S(AGAFYA_TRIKO), -0.08)
  zont.rotation.set(-0.55, 0, 0.35)
  // «снизу всем были видны ее грязные подошвы»
  const sole = k.ball(0.13 * S(AGAFYA_TRIKO), k.mat('#3a3028', { rough: 1 }), 0, 0.004, 0.02, { parent: aga.root, scale: [1.2, 0.08, 1.1], cast: false, seg: 10 })
  void sole
  const fekla = doll(k, FEKLA, XB, -8, { ...STAND })
  const damy = [0, 1, 2].map(() => {
    const d = doll(k, DAMOCHKA, XB, -8, { ...STAND })
    // «в больших, вырезанных из черного картона шляпах»
    k.cyl(0.36, 0.36, 0.008, k.mat('#121010', { rough: 0.9 }), 0, 0.13, 0, { parent: d.head, seg: 22 })
    k.cyl(0.12, 0.13, 0.16, k.mat('#121010', { rough: 0.9 }), 0, 0.13, 0, { parent: d.head, seg: 14 })
    return d
  })
  const shv = [0, 1, 2].map(() => doll(k, SHVEYTSAR, XB, -8, { ...STAND }))
  // фонари швейцаров: светятся стёкла и ореол вокруг; свет даёт один огонь — у среднего
  const haloMap = softDisc('#ffd88a', 'col-lantern-halo')
  const lanterns = shv.map((d, i) => {
    const L = lantern(k, d.armR.c, 1.8)
    for (const gl of L.glass) gl.visible = true
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: haloMap, transparent: true, opacity: 0.6, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }))
    halo.position.set(0, -0.175 * 1.8, 0)
    halo.scale.set(0.7, 0.7, 1)
    L.g.add(halo)
    if (i !== 1) return null
    const l = new THREE.PointLight('#ffcf80', 0, 11, 1.3)
    l.position.set(0, -0.25, 0)
    L.g.add(l)
    return l
  })
  const negry = [0, 1, 2, 3].map(() => {
    const d = doll(k, NEGR, XB, -8, { ...STAND })
    topHat(k, d.head, S(NEGR))
    return d
  })
  // стул над головой у каждого негра (когда выносят)
  const CM = chairMats(k)
  const carried = negry.map((d) => {
    const c = gambsChair(k, 0, 0, 0, { mats: CM, parent: d.root })
    c.group.position.set(0, 1.55, 0.05)
    c.group.rotation.set(Math.PI, 0, 0)
    return c.group
  })
  const pan = eggPan(k, k.root, XB, ST.y + 0.6, -8.0, 0.9)
  const moryak = doll(k, MORYAK, XB, -8, { ...STAND })
  mast(k, moryak.torso, S(MORYAK))
  const starikov = doll(k, STARIKOV, XB, -8, { ...STAND })
  const kochCamel = camel(k)
  kochCamel.root.visible = false
  const stage = [pod, step, koch, aga, fekla, ...damy, ...shv, ...negry, moryak, starikov]
  for (const d of stage) d.root.visible = false
  k.talker('podkolesin', pod)
  k.talker('stepan', step)
  k.talker('kochkarev', koch)
  k.talker('agafya', aga)
  // после спектакля — молодые люди в фасонных пиджаках у рампы
  const frantsH = [doll(k, FRANT_A, XB - 1.4, -3.4, { ...STAND, turn: 170, armR: [60, 10, 60, -20] }), doll(k, FRANT_C, XB - 0.4, -3.25, { ...STAND, turn: 186, bow: 14 }), doll(k, FRANT_B, XB + 0.8, -3.4, { ...STAND, turn: 200, armL: [70, -20, 60, -20] })]
  for (const d of frantsH) d.root.visible = false

  // ── Таганка, 1922 ──
  const tOstap = doll(k, OSTAP, XC + 0.6, -2.4, { ...STAND, turn: -40, armL: ARMS.back, armR: ARMS.back, head: [0, -4, 0] })
  const tMenel = doll(k, MENELAEVICH_TAGAN, XC - CELL.w / 2 + 0.7, -1.6, { sit: true, seat: 0.56, turn: 70, armL: ARMS.lap, armR: ARMS.lap, head: [10, -6, 0] })
  void tOstap
  void tMenel

  // ── места на сцене ──
  const SY = ST.y
  const put = (d: Doll, x: number, z: number, turn: number, pose: Pose = {}, y = SY) => {
    d.root.visible = true
    d.root.rotation.set(0, 0, 0)
    d.place(x, z, turn)
    d.root.position.y = y
    d.set({ ...STAND, ...pose, turn })
  }
  let flags: Flags = {}
  let salto = -10
  let clock = 0
  let wireT = 0
  let stomp = -10
  let esm = -10
  let fluteAt = -10
  let ringAt = -10
  let curtainTo = 0
  let curtainOpen = 0

  const place = (f: Flags) => {
    flags = f
    // вестибюль
    const pk = f.pair ?? ''
    const pr = PAIR[pk]
    for (const [d, sp] of [
      [ostapV, pr?.ostap],
      [ippV, pr?.ipp],
    ] as [Doll, Spot | undefined][]) {
      if (!sp) {
        d.root.visible = false
        continue
      }
      const was = d.root.visible
      d.root.visible = true
      const pose = { ...STAND, ...(sp.pose ?? {}) }
      if (sp.from && was) {
        void d.pose({ ...STAND, turn: turnTo(d.root.position.x, d.root.position.z, sp.x, sp.z) }, 0.2)
        void d.walkTo(sp.x, sp.z, 1.1).then(() => {
          if ((flags.pair ?? '') === pk) void d.pose({ ...pose, turn: sp.turn }, 0.4)
        })
      } else if (sp.from && !was) {
        d.place(sp.from[0], sp.from[1], turnTo(sp.from[0], sp.from[1], sp.x, sp.z)).set({ ...STAND, turn: turnTo(sp.from[0], sp.from[1], sp.x, sp.z) })
        void d.walkTo(sp.x, sp.z, 1.1).then(() => {
          if ((flags.pair ?? '') === pk) void d.pose({ ...pose, turn: sp.turn }, 0.4)
        })
      } else {
        d.place(sp.x, sp.z, sp.turn).set({ ...pose, turn: sp.turn })
      }
    }
    // «растолкал фортинбрасовцев»
    const push = pk === 'push' || pk === 'window'
    queue.forEach((d, i) => {
      const [x, z, t] = qSpots[i]
      d.place(x + (push ? (i % 2 ? 0.45 : -0.5) : 0), z + (push ? 0.15 : 0), t + (push ? (i % 2 ? 25 : -25) : 0))
    })
    const qOn = f.queue !== '0'
    for (const d of queueAll) d.root.visible = qOn
    qMass.visible = qOn
    void menel.pose({ ...STAND, ...(MENEL_POSE[f.menel ?? 'work'] ?? MENEL_POSE.work) }, 0.5)
    // зал
    const r11 = f.row11 ?? ''
    ostapH.root.visible = ippH.root.visible = !!r11
    curtainTo = f.curtain === 'open' ? 1 : 0
    const act = f.act ?? ''
    for (const d of [...stage, ...frantsH]) d.root.visible = false
    kochCamel.root.visible = false
    kochTutu.visible = act === '2'
    pan.visible = false
    for (const c of carried) c.visible = false
    for (const c of P.H.chairs) c.visible = f.chairs === 'stage' || (act === '2' && f.chairs !== 'carry')
    P.H.wire.visible = act === '2'
    // Подколесин
    const pd = f.pod ?? ''
    if (pd === 'ride') put(pod, XB - 0.6, -7.6, 60, { sit: true, seat: 1.0, armL: [80, -30, 40, 0], armR: [150, 20, 30, 0], head: [-10, -6, 0] }, SY + 0.32)
    else if (pd === 'jump') put(pod, XB + 1.6, -7.4, -20, { lean: 14, armL: [150, -30, 20, 0], armR: [40, 60, 20, 0], legL: [40, 10, 60] }, SY + 0.25)
    else if (pd === 'pose') put(pod, XB + 1.8, -7.4, -30, { lean: -10, bow: -8, armL: [170, -10, 10, 0], armR: [60, 70, 10, 0], head: [-20, -14, 0] })
    else if (pd === 'ask') put(pod, XB + 1.2, -7.2, -40, { bow: 6, armL: [40, -20, 70, -30], armR: [90, 30, 50, -10], head: [-10, 4, 0] })
    else if (pd === 'dark') put(pod, XB + 0.6, -7.0, 0, { armL: [70, -20, 50, -20], armR: [110, 20, 40, 0], head: [0, -6, 0] })
    else if (pd === 'lakey') put(pod, XB + 1.25, -7.75, -110, { bow: 22, armL: [70, -10, 60, -30], armR: [70, 10, 60, -30], head: [0, 24, 0] })
    else if (pd === 'stand') put(pod, XB - 1.8, -9.6, 20, { armL: ARMS.back, armR: ARMS.down })
    if (pd === 'lakey') {
      pan.visible = true
      pan.position.set(XB + 0.15, SY + 0.86, -7.75)
    }
    // Степан
    const sd = f.stepan ?? ''
    if (pd === 'ride') put(step, XB - 0.6, -7.6, 60, { bow: 40, armL: [80, -10, 30, 0], armR: [80, 10, 30, 0], head: [0, -30, 0] })
    else if (sd === 'stand') put(step, XB - 1.2, -7.2, 30, { armL: ARMS.down, armR: ARMS.down, head: [0, 8, 0] })
    else if (sd === 'scratch') put(step, XB - 1.2, -7.2, 30, { armL: [60, -40, 140, -60], armR: ARMS.down, head: [-10, 6, 10] })
    else if (sd === 'hands') {
      put(step, XB - 1.0, -7.3, 40, { armL: [170, -10, 0, 0], armR: [170, 10, 0, 0], head: [0, 0, 0] })
      // стойка на руках: кукла перевёрнута через голову (rotation.x не трогает поза), кисти — на полу
      step.root.rotation.x = Math.PI
      step.root.position.y = SY + step.h * 1.2
    } else if (sd === 'orch') put(step, XB + 0.45, -4.2, -120, { lean: 10, armL: [90, -40, 60, -20], armR: [100, 40, 70, 20], head: [-20, 0, 10] }, PIT.y + 0.25)
    else if (sd === 'wed') put(step, CHAIRS_AT[1][0], CHAIRS_AT[1][1] + 0.1, 10, { sit: true, seat: 0.46, armL: ARMS.lap, armR: [70, 10, 100, -30], head: [0, 14, 0] })
    // дамочки в чёрных картонных шляпах
    if (f.damy === 'dance')
      damy.forEach((d, i) => put(d, XB - 3.6 + i * 2.4, -8.6 - (i % 2) * 0.8, ((i % 2 ? 1 : -1) * 30), { armL: [140, -40, 30, 0], armR: [60, 60, 20, 0] }))
    else if (f.damy === 'flee') damy.forEach((d, i) => put(d, XB - 6.2 + i * 0.5, -10.5 - i * 0.6, -100, { lean: -12, armL: [150, -10, 40, 0], armR: [150, 10, 40, 0] }))
    // швейцары с фонарями в темноте; Кочкарев на верблюде
    const sol = f.soldaty === '1'
    shv.forEach((d, i) => {
      if (sol) put(d, XB - 4 + i * 1.3, -9.0 - (i % 2) * 0.4, 90, { armL: ARMS.down, armR: [70, 0, 10, 0], head: [0, 0, 0] })
      const ll = lanterns[i]
      if (ll) ll.intensity = sol ? 6.0 : 0
    })
    if (f.verblud === '1') {
      kochCamel.root.visible = true
      kochCamel.root.position.set(XB + 2.2, SY, -9.0)
      put(koch, XB + 2.2, -9.0, -90, { sit: true, seat: 1.75, armL: [60, -10, 40, -10], armR: [130, 20, 40, 0], head: [10, 0, 0] }, SY)
    }
    // стулья: негры в цилиндрах выносят их над головой
    if (f.chairs === 'carry')
      negry.forEach((d, i) => {
        put(d, CHAIRS_AT[i][0] - 0.2, CHAIRS_AT[i][1] + 0.6, -10 + i * 6, { armL: [170, -14, 20, 0], armR: [170, 14, 20, 0], head: [0, -6, 0] })
        carried[i].visible = true
      })
    // Агафья Тихоновна на проволоке, на стуле, за столом
    const ag = f.agafya ?? ''
    if (ag === 'wire') {
      aga.root.visible = true
      aga.set({ ...STAND, turn: 180, armL: [90, -70, 10, 0], armR: [120, 60, 30, 0] })
    } else if (ag === 'chair') put(aga, CHAIRS_AT[1][0], CHAIRS_AT[1][1] + 0.05, 0, { armL: [160, -40, 10, 0], armR: [150, 50, 20, 0], head: [-10, -10, 0] }, SY + 0.47)
    else if (ag === 'wed') put(aga, CHAIRS_AT[2][0], CHAIRS_AT[2][1] + 0.1, -10, { sit: true, seat: 0.46, armL: ARMS.lap, armR: [70, 10, 100, -30], head: [0, 14, 0] })
    zont.visible = ag === 'wire' || ag === 'chair'
    if (ag === 'wire' && f.agafya !== flags.agafyaWas) wireT = 0
    // сальто, женихи, куплеты
    if (act === '2' && (f.salto === '1' || ag === 'chair')) {
      put(pod, XB - 3.0, -9.2, 10, { armL: [150, -20, 20, 0], armR: [150, 20, 20, 0] })
      put(koch, XB + 3.2, -9.0, -20, { armL: [150, -20, 20, 0], armR: [150, 20, 20, 0] })
      put(fekla, XB + 4.6, -10.0, -30, { armL: [150, -20, 20, 0], armR: [150, 20, 20, 0] })
      negry.forEach((d, i) => put(d, XB - 5.6 + i * 1.0, -10.6, 20, { armL: [150, -20, 20, 0], armR: [150, 20, 20, 0] }))
    }
    if (f.zhenihi === '1') {
      put(moryak, XB - 3.4, -8.4, 30, { armL: ARMS.back, armR: [40, -10, 60, -20], head: [0, -6, 0] })
      put(starikov, XB + 3.6, -8.2, -40, { bow: -6, armL: [80, -30, 60, -20], armR: [130, 30, 30, 0], head: [-10, -10, 0] })
      put(negry[0], XB - 1.4, -7.6, 20, { armL: [80, -10, 40, -10], armR: [80, 10, 40, -10] })
      pan.visible = true
      pan.position.set(XB - 1.35, SY + 0.95, -7.05)
    }
    if (f.kuplety === '1') {
      put(koch, XB - 1.6, -7.2, 20, { armL: [120, -40, 30, 0], armR: [60, 20, 80, -30], head: [-10, -10, 0] })
      put(fekla, XB + 1.8, -7.2, -20, { armL: [60, -20, 80, -30], armR: [120, 40, 30, 0], head: [-10, -10, 0] })
    }
    if (f.frants === '1') for (const d of frantsH) d.root.visible = true
    flags.agafyaWas = f.agafya ?? ''
  }
  k.flagHooks.push(place)

  // ── эффекты ──
  k.fx('salto', 1.0, (p) => {
    if (p < 0.05) salto = clock
  })
  k.fx('stomp', 2.0, (p) => {
    if (p < 0.05) stomp = clock
  })
  k.fx('esmarch', 0.8, (p) => {
    if (p < 0.05) esm = clock
  })
  k.fx('flute', 1.0, (p) => {
    if (p < 0.05) fluteAt = clock
  })
  k.fx('ring', 2.4, (p) => {
    if (p < 0.05) ringAt = clock
  })
  k.fx('curtain', 1.6, () => undefined)

  // ── покадрово ──
  const hp = new THREE.Vector3()
  k.anim((t, dt) => {
    clock = t
    // пот: капли сбегают по жирному лицу
    sweat.forEach((s, i) => {
      const q = (t * 0.5 + i / sweat.length) % 1
      ;(s.material as THREE.SpriteMaterial).opacity = 0.85 * Math.sin(q * Math.PI)
      s.position.set(Math.sin(i * 2.4) * 0.1, 0.09 - q * 0.14, 0.07 + Math.cos(i * 2.4) * 0.04)
    })
    // администратор «трудился, как грузчик»
    if ((flags.menel ?? 'work') === 'work') {
      menel.v.armR0 = 60 + Math.max(0, Math.sin(t * 4.2)) * 30
      menel.v.armL0 = 50 + Math.max(0, Math.sin(t * 3.3 + 1)) * 20
      menel.v.headY = Math.sin(t * 1.3) * 14
    }
    // телефон звонит «с упорством трамвайного вагона»
    const rg = t - ringAt
    const ringing = rg >= 0 && rg < 2.4
    P.V.phone.position.x = ADM.x + 0.65 + (ringing ? Math.sin(t * 70) * 0.006 : 0)
    P.V.bell.forEach((s, i) => {
      const q = (rg * 1.8 + i / 3) % 1
      ;(s.material as THREE.SpriteMaterial).opacity = ringing ? 0.8 * (1 - q) : 0
      const sc = 0.15 + q * 0.35
      s.scale.set(sc, sc, 1)
    })
    // записочки размахивают
    queue.forEach((d, i) => {
      d.v.armR0 = 130 + Math.sin(t * 3.2 + i * 1.7) * 18
      d.v.armR1 = 14 + Math.sin(t * 2.7 + i) * 10
    })
    // концессионеры смеются
    if (flags.row11 === 'laugh') {
      ostapH.v.bow = Math.max(0, Math.sin(t * 7)) * 8
      ippH.v.bow = Math.max(0, Math.sin(t * 6 + 1)) * 6
      ostapH.say(0.2)
    }
    // оркестр: удары по кружкам, бутылки, саксофон, барабаны; дирижёр машет
    const playing = flags.curtain === 'open' || flags.act === '1' || flags.act === '2'
    const e = t - esm
    const hit = e >= 0 && e < 0.8 ? Math.sin(clamp01(e / 0.8) * Math.PI) : 0
    zv.forEach((d, i) => {
      if (i < 2) d.v.armR0 = 80 + (playing ? Math.max(0, Math.sin(t * 5 + i)) * 30 : 0) + hit * 40
      if (i === 4) {
        d.v.armR0 = 70 + (playing ? Math.max(0, Math.sin(t * 6)) * 30 : 0) + hit * 30
        d.v.armL0 = 70 + (playing ? Math.max(0, Math.sin(t * 6 + Math.PI)) * 30 : 0)
      }
    })
    P.H.mugs.forEach((m, i) => {
      m.rotation.z = Math.sin(t * 9 + i) * (0.04 + hit * 0.3)
    })
    const fl = t - fluteAt
    zv[2].v.armR0 = fl >= 0 && fl < 1 ? 110 : 80
    zv[2].v.headX = fl >= 0 && fl < 1 ? -10 : 0
    sax.v.bow = playing ? Math.sin(t * 2.2) * 6 : 0
    dir.v.armR0 = 110 + (playing ? Math.sin(t * 4) * 30 : 0)
    dir.v.armL0 = 60 + (playing ? Math.sin(t * 4 + 1.6) * 20 : 0)
    // занавес «навевая прохладу»
    curtainOpen += (curtainTo - curtainOpen) * Math.min(1, dt * 1.6)
    P.H.curtain.forEach((c, i) => {
      const s = i ? 1 : -1
      c.position.x = XB + s * (PROS.half / 2 + 0.05 + curtainOpen * (PROS.half - 0.4))
      c.rotation.y = s * Math.sin(curtainOpen * Math.PI) * 0.06
    })
    // фанера покачивается на тросах
    P.H.panels.forEach((p, i) => (p.rotation.z = Math.sin(t * 0.5 + i * 1.3) * 0.035))
    // Подколесин прыгает, дамочки танцуют, Степан стоит на руках — «Лицо его залилось краской»
    if (flags.pod === 'jump') pod.root.position.y = ST.y + 0.25 + Math.abs(Math.sin(t * 3.4)) * 0.4
    if (flags.damy === 'dance')
      damy.forEach((d, i) => {
        d.v.turn = (i % 2 ? 1 : -1) * 30 + Math.sin(t * 2 + i) * 40
        d.root.position.y = ST.y + Math.abs(Math.sin(t * 4 + i)) * 0.12
      })
    if (flags.stepan === 'hands') step.v.lean = Math.sin(t * 2.1) * 5
    if (flags.stepan === 'scratch') step.v.armL2 = 140 + Math.sin(t * 9) * 20
    // швейцары маршируют с фонарями, верблюд идёт через сцену
    if (flags.soldaty === '1')
      shv.forEach((d, i) => {
        // медленный строй с интервалами; уходят за край кадра и возвращаются слева — за кадром
        const x = XB - 7.5 + ((t * 0.5 + i * 2.2) % 12)
        d.place(x, -9.0 - (i % 2) * 0.4, 90)
        d.root.position.y = SY + Math.abs(Math.sin(t * 4.2 + i * 1.7)) * 0.035
      })
    if (flags.verblud === '1') {
      const x = XB + 4 - ((t * 0.4) % 6)
      kochCamel.root.position.x = x
      koch.place(x, -9.0, -90)
      kochCamel.legs.forEach((l, i) => (l.rotation.z = Math.sin(t * 3 + (i % 2) * Math.PI) * 0.3))
    }
    // Агафья Тихоновна спускается по проволоке, балансируя зонтиком
    const spot = P.H.spots[0]
    const spotBase = (spot.userData.base as number | undefined) ?? spot.intensity
    if (flags.agafya !== 'wire') {
      spot.target.position.set(XB, ST.y + 0.6, -9.4)
      spot.position.set(XB, HALL.h - 0.3, -0.6)
      spot.distance = 30
      spot.intensity = spotBase
    }
    if (flags.agafya === 'wire') {
      wireT = Math.min(0.86, wireT + dt * 0.045)
      const p = wirePt(wireT)
      aga.place(p[0], p[2], 180)
      aga.root.position.y = p[1]
      aga.v.lean = Math.sin(t * 2.4) * 9
      zont.rotation.z = Math.sin(t * 2.4 + 1) * 0.35
      // следящий прожектор из будки в конце зала ведёт её по проволоке через тёмный зал
      // (сила — по расстоянию, чтобы пятно не слабело к сцене)
      spot.position.set(XB, HALL.h - 0.4, HALL.back - 1.2)
      spot.target.position.set(p[0], p[1] - 0.6, p[2])
      spot.distance = 0
      spot.intensity = (spotBase * spot.position.distanceTo(spot.target.position)) / 26
      // кадры зонтика и подошв — за ней
      aga.head.getWorldPosition(hp)
      P.views.zontik.at = [hp.x, hp.y + 0.2, hp.z]
      P.views.podoshvy.at = [p[0], p[1] + 0.2, p[2]]
    }
    // сальто: все переворачиваются через голову назад
    const sg = t - salto
    if (sg >= 0 && sg < 1.0) {
      const a = clamp01(sg / 0.8) * Math.PI * 2
      for (const d of [pod, koch, fekla, ...negry]) if (d.root.visible) {
        d.root.rotation.x = -a
        d.root.position.y = ST.y + Math.sin(clamp01(sg / 0.8) * Math.PI) * 0.9
      }
    } else if (sg >= 1.0 && sg < 1.2) for (const d of [pod, koch, fekla, ...negry]) {
      d.root.rotation.x = 0
      if (d.root.visible && d !== koch) d.root.position.y = ST.y
    }
    // публика топает ногами
    const st = t - stomp
    if (st >= 0 && st < 2) {
      ostapH.v.bow = Math.abs(Math.sin(st * 14)) * 4
      ippH.v.bow = Math.abs(Math.sin(st * 13)) * 3
    }
    // Кочкарев и Фекла поют куплеты
    if (flags.kuplety === '1') {
      koch.v.armL0 = 120 + Math.sin(t * 3) * 20
      fekla.v.armR0 = 120 + Math.sin(t * 3 + 1) * 20
      koch.say(0.2)
    }
    // кадры говорящих — за куклами
    for (const [id, d, w] of [
      ['ostap', ostapV.root.visible ? ostapV : ostapH, 2.4],
      ['ipp', ippV.root.visible ? ippV : ippH, 2.4],
      ['podkolesin', pod, 3.0],
      ['stepan', step, 3.0],
      ['kochkarev', koch, 3.0],
      ['agafya', aga, 3.0],
    ] as [string, Doll, number][]) {
      if (!d.root.visible) continue
      d.head.getWorldPosition(hp)
      const v = P.views[id]
      const seated = d === ostapH || d === ippH
      const onStage = hp.z < -6
      const inVest = hp.x < XB - 30
      v.at = [hp.x, hp.y - (seated ? 0.35 : 0.45), hp.z]
      v.w = seated ? 2.2 : w
      v.h = seated ? 1.8 : w * 0.85
      const atWin = d === ostapV && (flags.pair === 'window' || flags.pair === 'push')
      v.yaw = atWin ? -52 : inVest ? -6 : seated ? 180 : 0
      v.pitch = onStage ? 6 : seated ? 28 : 5
    }
    void hp
  })
}

/** Верблюд — бутафорский, «как видно — на верблюде»: туловище с двумя горбами, шея, голова, ноги (две пары актёров). */
function camel(k: Kit): { root: THREE.Group; legs: THREE.Object3D[] } {
  const root = k.group()
  const m = k.mat('#8a6a48', { rough: 0.95 })
  k.ball(0.55, m, 0, 1.45, 0, { parent: root, scale: [1.5, 0.75, 0.62] })
  k.ball(0.32, m, -0.35, 1.92, 0, { parent: root, scale: [1, 1.0, 0.85] })
  k.ball(0.3, m, 0.38, 1.88, 0, { parent: root, scale: [1, 1.0, 0.85] })
  const neck = k.cyl(0.13, 0.2, 0.9, m, 0.85, 1.4, 0, { parent: root, seg: 8 })
  neck.rotation.z = -0.5
  k.ball(0.2, m, 1.3, 2.15, 0, { parent: root, scale: [1.6, 0.8, 0.8] })
  const legs: THREE.Object3D[] = []
  for (const [x, z] of [
    [-0.55, 0.22],
    [-0.55, -0.22],
    [0.55, 0.22],
    [0.55, -0.22],
  ]) {
    const lg = k.group(x, 1.15, z, { parent: root })
    k.cyl(0.07, 0.09, 1.15, k.mat('#3a3028', { rough: 0.9 }), 0, -1.15, 0, { parent: lg, seg: 7 })
    legs.push(lg)
  }
  root.rotation.y = Math.PI
  return { root, legs }
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  // вестибюль и антракт: тёплый свет люстр
  evening: {
    sky: ['#3a2e26', '#4a3a2e', '#5a463a'],
    sun: { dir: [0.3, 0.8, 0.5], color: '#ffe2b8', power: 1.4 },
    hemi: { sky: '#f2dcb8', ground: '#5a4430', power: 1.3 },
    fog: { color: '#3a2e26', density: 0.004 },
    exposure: 1.3,
    sat: 0.45,
    lit: true,
    ink: '#1e140c',
    paper: '#f2deb8',
    vignette: 0.5,
  },
  // «в фойе уменьшили свет»
  dim: {
    sky: ['#1e1814', '#2a221c', '#342a22'],
    sun: { dir: [0.3, 0.8, 0.5], color: '#ffd8a8', power: 0.5 },
    hemi: { sky: '#a8906a', ground: '#2a1e14', power: 0.55 },
    fog: { color: '#1e1814', density: 0.004 },
    exposure: 1.5,
    sat: 0.4,
    lit: true,
    ink: '#120c08',
    paper: '#e8d2ac',
    vignette: 0.62,
  },
  // спектакль: зал в полутьме, сцена — в лучах прожекторов
  show: {
    sky: ['#0e0c0c', '#141210', '#1a1614'],
    sun: { dir: [0.1, 0.85, 0.5], color: '#ffe8c8', power: 0.35 },
    hemi: { sky: '#6a5a4a', ground: '#1a1410', power: 0.32 },
    fog: { color: '#0e0c0c', density: 0.003 },
    exposure: 1.55,
    sat: 0.48,
    lit: true,
    ink: '#100a06',
    paper: '#f0dcb4',
    vignette: 0.6,
  },
  // «свет погас»: только фонари
  dark: {
    sky: ['#040404', '#060606', '#080808'],
    sun: { dir: [0.1, 0.85, 0.5], color: '#a8b4c8', power: 0.06 },
    hemi: { sky: '#2a2a34', ground: '#080808', power: 0.12 },
    fog: { color: '#040404', density: 0.002 },
    exposure: 1.7,
    sat: 0.4,
    lit: true,
    ink: '#060402',
    paper: '#e2d0b0',
    vignette: 0.75,
  },
  // Таганская тюрьма, 1922 год: холодный свет из окна под потолком
  tagan: {
    sky: ['#2a2e34', '#3a3e44', '#4a4c4e'],
    sun: { dir: [0.25, 0.75, -0.6], color: '#d0dcea', power: 1.6 },
    hemi: { sky: '#6a7484', ground: '#1e1c1a', power: 0.6 },
    fog: { color: '#2a2e34', density: 0.004 },
    exposure: 1.6,
    sat: 0.3,
    ink: '#0c0e10',
    paper: '#e2dccf',
    vignette: 0.72,
  },
}

// ───────────── виды ─────────────

const views: Record<string, View3D> = {
  // A. вестибюль
  wide: { at: [XA, 2.2, -2.0], w: 17, h: 8.6, pitch: 8 },
  vestibul: { at: [XA, 2.2, -2.0], w: 17, h: 8.6, pitch: 8 },
  kassa: { at: [KASSA.x + 0.2, 1.5, VB.z0 + 2.4], w: 4.2, h: 3.0, yaw: 8, pitch: 6 },
  rascenka: { at: [KASSA.x - 1.85, 1.63, VB.z0 + 0.35], w: 1.1, h: 1.2, pitch: 2 },
  okoshki: { at: [XA - 0.4, 1.6, VB.z0 + 1.6], w: 11, h: 4.4, pitch: 6 },
  ochered: { at: [ADM.x + 0.1, 1.4, VB.z0 + ADM.d + 2.2], w: 4.6, h: 3.4, yaw: 30, pitch: 16 },
  zapiski: { at: [ADM.x + 0.2, 2.0, VB.z0 + ADM.d + 0.9], w: 1.6, h: 1.3, yaw: 30, pitch: 4 },
  admin: { at: [ADM.x - 0.05, 1.45, VB.z0 + 0.75], w: 2.3, h: 2.0, yaw: 58, pitch: 9 },
  okno: { at: [ADM.x, 1.55, VB.z0 + ADM.d + 0.4], w: 1.6, h: 1.3, yaw: 180, pitch: 2, near: 1.3 },
  telefon: { at: [ADM.x + 0.65, 1.2, VB.z0 + ADM.d - 0.45], w: 0.9, h: 0.75, yaw: 14, pitch: 18 },
  premera: { at: [XA, 2.1, VB.z0 + 0.35], w: 2.6, h: 2.6, pitch: 2 },
  afisha: { at: [XA + VB.x0 + 0.1, 2.25, 0.6], w: 1.9, h: 2.9, yaw: 90, pitch: 0 },
  fojedim: { at: [XA + 1.0, 1.8, VB.z0 + 1.2], w: 8, h: 4.6, yaw: 6, pitch: 8 },
  menelaevich: { at: [MENEL_AT.x, 1.5, MENEL_AT.z], w: 1.7, h: 1.5, yaw: 56, pitch: 6 },
  // B. зал и сцена
  zal: { at: [XB, 3.0, -6.5], w: 16, h: 9.5, pitch: 12, near: 3.2 },
  row11: { at: [(R11.xO + R11.xI) / 2, 1.0, R11.z], w: 2.6, h: 2.0, yaw: 180, pitch: 30 },
  publika: { at: [XB, 1.0, 6.0], w: 11, h: 6.0, yaw: 180, pitch: 20, near: 9 },
  orkestr: { at: [XB, PIT.y + 0.9, -4.9], w: 9.5, h: 4.0, pitch: 38 },
  kruzhki: { at: [XB - 3.8, PIT.y + 1.15, -5.3], w: 2.6, h: 2.0, pitch: 40 },
  zanaves: { at: [XB, 4.2, PROS.z], w: 14, h: 8, pitch: 4 },
  scena: { at: [XB, 3.6, -9.0], w: 13, h: 7.5, pitch: 6 },
  fanera: { at: [XB, 6.2, -10.5], w: 11, h: 5, pitch: -6 },
  damy: { at: [XB - 1.2, 2.0, -8.8], w: 8.0, h: 4.0, pitch: 6 },
  stoyka: { at: [XB - 1.0, ST.y + 1.15, -7.3], w: 3.0, h: 2.8, pitch: 4 },
  // в оркестровую яму — сверху, с края сцены (ниже край сцены заслоняет яму)
  dirizher: { at: [XB + 0.2, PIT.y + 1.1, -4.3], w: 3.2, h: 2.6, yaw: 196, pitch: 46 },
  temno: { at: [XB, 2.4, -9.0], w: 12, h: 6.5, pitch: 4 },
  shveytsary: { at: [XB - 1.0, 1.9, -9.0], w: 8.5, h: 4.4, pitch: 4 },
  verblud: { at: [XB + 2.0, 2.5, -9.0], w: 4.4, h: 3.6, pitch: 4 },
  stulya: { at: [XB, 1.6, -8.6], w: 6.2, h: 3.2, pitch: 8 },
  // проволока через весь зал — из-под потолка над балконом, из-за спины Агафьи: проволока уходит к сцене
  // (ближняя граница срезает заднюю стену зала)
  provoloka: { at: [XB - 0.5, 4.7, 0.5], w: 13, h: 8, yaw: 10, pitch: 8, near: 6 },
  zontik: { at: [XB + 0.3, 5.0, 3.0], w: 2.6, h: 2.4, yaw: 12, pitch: 20 },
  podoshvy: { at: [XB + 0.3, 5.0, 3.0], w: 2.6, h: 2.4, yaw: 20, pitch: -44 },
  salto: { at: [XB, 2.3, -9.4], w: 12, h: 5.6, pitch: 5 },
  yaichnitsa: { at: [XB - 1.35, 1.8, -7.05], w: 2.6, h: 2.0, pitch: 18 },
  moryak: { at: [XB - 3.2, 2.2, -8.4], w: 3.2, h: 3.4, yaw: -14, pitch: 4 },
  starikov: { at: [XB + 3.6, 1.9, -8.2], w: 2.8, h: 2.6, yaw: 12, pitch: 4 },
  svadba: { at: [XB, 1.9, -8.2], w: 4.0, h: 2.8, pitch: 8 },
  kuplety: { at: [XB, 2.0, -7.2], w: 6.0, h: 3.2, pitch: 5 },
  // из зала: франты у оркестровой ямы, за ними инструменты и закрытый занавес
  frants: { at: [XB - 0.3, 0.7, -4.6], w: 6.4, h: 3.8, yaw: 16, pitch: 24 },
  // C. Таганка
  tagan: { at: [XC - 0.2, 1.5, -1.8], w: 4.6, h: 3.4, pitch: 8 },
  // говорящие — пересчитываются каждый кадр
  ostap: { at: [XA, 1.5, 0], w: 2.4, h: 2.0, pitch: 5 },
  ipp: { at: [XA, 1.5, 0], w: 2.4, h: 2.0, pitch: 5 },
  podkolesin: { at: [XB, 2.4, -7.5], w: 3.0, h: 2.6, pitch: 6 },
  stepan: { at: [XB, 2.4, -7.5], w: 3.0, h: 2.6, pitch: 6 },
  kochkarev: { at: [XB, 2.4, -7.5], w: 3.0, h: 2.6, pitch: 6 },
  agafya: { at: [XB, 2.4, -7.5], w: 3.0, h: 2.6, pitch: 6 },
}

export const columbus3d: Scene3D = {
  id: 'columbus',
  title: 'Театр Колумба',
  fov: 30,
  shadow: { center: [XA, 1.5, -2], size: 14 },
  shadowFollow: true,
  liveViews: true,
  cast: [
    OSTAP_DANDY,
    IPPOLIT_LAWN_HAT,
    IPPOLIT_LAWN,
    MENELAEVICH,
    KASSIRSHA30,
    FRANT_A,
    FRANT_B,
    FRANT_C,
    PROHOZHIE[0],
    PROHOZHIE[1],
    ...ZVUK,
    MUSICIAN,
    DIRIZHER,
    PODKOLESIN,
    STEPAN,
    KOCHKAREV,
    AGAFYA_TRIKO,
    FEKLA,
    DAMOCHKA,
    SHVEYTSAR,
    NEGR,
    MORYAK,
    STARIKOV,
    OSTAP,
    MENELAEVICH_TAGAN,
  ],
  defaultTime: 'evening',
  times,
  build(k) {
    const M = mats(k)
    const V = vestibule(k, M)
    const H = hall(k, M)
    tagan(k)
    people(k, { views, V, H })
    // свет по времени: люстры вестибюля и зала, рампа, прожекторы, Таганка
    const vLight = new THREE.PointLight('#ffe2b0', 0, 16, 1.2)
    vLight.position.set(XA, VB.h - 1.4, -2.0)
    k.root.add(vLight)
    k.timed.push((time) => {
      const ev = time === 'evening'
      const show = time === 'show'
      vLight.intensity = ev ? 9 : time === 'dim' ? 2.5 : 0
      for (const o of V.chandelier) o.visible = ev || time === 'dim'
      for (const l of H.houseLights) l.intensity = ev ? 8 : 0
      for (const o of H.house) o.visible = ev
      for (const c of H.chandeliers) c.visible = ev
      for (const l of H.rampLights) l.intensity = show ? 9 : ev ? 1.2 : 0
      H.spill.intensity = show ? 3.2 : time === 'dark' ? 0.4 : 0
      for (const o of H.ramp) o.visible = show || ev
      for (const s of H.spots) s.intensity = s.userData.base = show ? 240 : 0
    })
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(columbus3d.hotspots)) k.ball(0.05, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
  },
  views,
  hotspots: {
    rascenka: [KASSA.x - 1.85, 1.63, VB.z0 + 0.36],
    zapiski: [ADM.x + 0.15, 2.2, VB.z0 + ADM.d + 0.65],
    telefon: [ADM.x + 0.65, 1.3, VB.z0 + ADM.d - 0.45],
    afisha: [XA + VB.x0 + 0.12, 2.3, 0.6],
    kruzhki: [XB - 3.8, PIT.y + 1.3, -5.3],
    fanera: [XB + 0.6, 5.8, -9.8],
    zontik: [XB + 0.35, 5.6, 3.6],
    stulya: [XB - 0.7, ST.y + 0.6, -8.6],
    yaichnitsa: [XB - 1.35, ST.y + 1.0, -7.05],
    press: [XB + 2.6, ST.y + 1.4, -13.2],
  },
}

export type { V3 }
