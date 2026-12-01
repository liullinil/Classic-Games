// Квартира гадалки Елены Станиславовны Боур (глава X «Слесарь, попугай и гадалка») — в объёме.
// Старгород, дом № 7 по Перелешинскому переулку, первый этаж, окна во двор. Снаружи на двери — «беленькая
// жестянка: МОДЫ И ШЛЯПЫ», а «внутри модной и шляпной мастерской не было ни спартри, ни отделки, ни безголовых
// манекенов…» — «в трехкомнатной квартире жил непорочно белый попугай в красных подштанниках».
//
// Кукольный домик в разрезе: передней стены нет, зритель смотрит из +Z в сторону −Z; задняя стена — во двор.
//   Слева — кухня: дверь во двор, керосинка «Грец» с обедом, «ведро с отколовшейся местами эмалью».
//   Посередине — комната с попугаем: «темные коричневые занавеси с блямбами», «темно-коричневые тона»,
//     пианино и над ним «Остров мертвых» Беклина «в раме фантази темно-зеленого полированного дуба, под стеклом»
//     (угол стекла вылетел, «обнаженная часть картины была так отделана мухами, что совершенно сливалась
//     с рамой»), «башенная клетка» с попугаем, ковёр в шелухе, большой овальный стол под висячей лампой
//     (на нём — «блюдечко компота»; за ним же соберётся «Союз меча и орала», гл. XIV, XIX), диванчик в уголке.
//   Справа — спальня: кровать, «восьмиугольный столик, покрытый нечистой скатертью ришелье», с ящиком для карт.
// Над потолком — квартира соседей сверху и чердак, под полом — подполье: так домик смотрится и на узком экране.
//
// Время: day — полдень, солнце бьёт в окна со двора; evening — сумерки, горит лампа над столом (гл. XIV).
// Флаги:
//   bour    = deal | cards | palm | yawn | kitchen | stove | bucket | pace | stand | sit
//             deal/cards/palm — на кровати за столиком; yawn — сбрасывает карты в ящик, зевает, встаёт;
//             kitchen — идёт из спальни на кухню к керосинке; stove — уже у керосинки; bucket — вытирает руки
//             о передник, берёт ведро и выходит во двор; pace — расхаживает по комнате; stand — у стола; sit — за столом.
//   gritsa  = sit | pay | palm | thanks | leave — вдова перед гадалкой; leave — уходит через всю квартиру.
//   polesov = sit | eat | vow | lecture — за столом над компотом; vow — «приподнимаясь и прижимая руки
//             к груди»; lecture — у клетки, «злобная лекция о неправильном устройстве попугайской клетки».
//   parrot  = seeds (по умолчанию) | scratch | doze | flip — грызёт семечки и плюёт шелуху; чешется от блох;
//             дремлет на жердочке; «перевернулся вниз головой и в таком виде замер».
//   spread=1 — расклад: на сердце у червонной дамы «трефовый король, с которым дружила бубновая дама»;
//   coin=1 — полтинник на скатерти;  compote=1 — блюдечко компота перед Полесовым;
//   samovar=table — самовар на большом столе (без флага — на кухонной лавке).
// Говорящие (виды bour, gritsa, polesov) — камера сама наводится туда, где герой сейчас стоит или сидит.
// Попугай — тоже «говорящий» (parrot): клюв шевелится (пригодится в гл. XXVII).
//
// Глава XIV «Союз меча и орала» (ночь; свои куклы — флаги главы X их не трогают):
//   ipp     = enter (входит из кухни, «сжимая веки от света») | hugged | stand | memo | pie («держа в руке сладкий
//             пирожок») | rise («встал во весь свой прекрасный рост») | sit | talk | count | veal (ест холодную
//             телятину) | shake (Чарушников трясёт ему руку) | cheeks («надувая щеки») | nod («надулся и наклонил
//             голову») | wink («отчаянно подмаргивал Остапу глазом») — бритый, в пенсне
//   ostap   = enter | elbow («нажимая на локоть») | leave (уходит с Полесовым во двор) | back | talk | hand («взял
//             Полесова за руку») | roar | pace («прошелся по комнате, как барс») | samovar (перенимает самовар и ставит
//             на стол) | madam | secret | point | ask | alone | tea | charush | youth | aside | kisl | show | whisper |
//             speech (речь о детях) | book (квитанционная книжка) | frolic («начал резвиться») | bye | go
//   b14     = meet | hug («бросилась ему на шею») | invite | memo | kitchen | samovar (тащит самовар из кухни) |
//             fear | listen | out | host | sit | sad («пригорюнилась») | reticule (с ридикюлем) | soft («размякла»)
//   p14     = meet | joy | leave | back | hand | pray | string | march | explain | run | youth | shooed | stand |
//             puzzled | money | bye | go — Полесов главы XIV
//   charush = shake | talk | puff | sit | balls | pay | go;  dyadyev = enter | aside | think | sit | pleased | pay | go
//   kisl    = enter | sad | tremble | marble | sit | happy | pay | bye | go;  youth = enter | corner | stare | pay |
//             blush | go — Никеша и Владя (на диванчике «в уголке»)
//   pies=1 (блюдо пирожков) · tea=1 (стаканы, телятина, хлеб) · balls=1 (хлебные шарики) · cash=30|38|88|288|488|500
//   (пачки «в пользу деток») · reticule=1 (ридикюль на столе) · samovar=table — как прежде.
// Виды гл. XIV: meet, union (заседание), tea, samovar, cash, veal, balls, pies, youth, pair, receipts, reticule;
// говорящие ipp, ostap, charush, dyadyev, kisl (наводятся на место героя). Дверь во двор отворяется сама,
// когда кто-то проходит.
//
// Глава XIX «Баллотировка по-европейски» (те же куклы главы XIV — новые состояния в их таблицах; реквизит и видение
// строятся, когда сцене впервые приходят флаги главы XIX, — прежние главы за них не платят):
//   b14     = talk19 | shrug19 | nod19 | hero19 (до заседания — за столом с Полесовым) · sit19 | pity19 | propose19 | vote19 |
//             glad19 | timid19 («робея») | temples19 («схватилась за виски») | rise19 | kiss19 | plead19 | go19 (вечером —
//             у правого торца стола)
//   p14     = talk19 | ask19 | hero19 | go19 (до заседания) · pester19 (наседает на Кислярского) | boil19 («Полесов кипел») |
//             shout19 | eager19 | cheer19 | count19 (с листками) | urn19 (у сахарницы) | secret19 («таинственный жест»)
//             | sup19 | corner19 («в углу, возле попугая») | me19 («— А я?») | near19 | kissed19 | rasp19 | fire19 |
//             want19 | laugh19 | planes19 | right19 («На крайнем правом фланге стоял брандмейстер»)
//   dyadyev = sit19 | calm19 | speak19 | honor19 | boots19 («гордо рассматривал свои сапоги») | deign19 | vote19 | gov19
//             | mild19 | ask19 | venom19 | war19 | go19
//   charush = sit19 | puff19 («надуваясь») | cough19 | grand19 | red19 («внезапно покрасневший») | away19 | euro19 |
//             vote19 | spat19 («как оплеванный») | alive19 | bloom19 («расцвел») | refresh19 | allow19 | grant19 |
//             mush19 («глотая грибок») | bait19 | kadet19 | demo19 | center19 («центром») | sup19 | go19
//   kisl    = in19 | black19 («чернел») | fear19 | sit19 | yes19 | abst19 | vote19 | congrat19 | toast19 | baited19 |
//             grip19 («ухватился за спинку стула») | octo19 | worry19 | sup19 | go19
//   youth   = couch19 | sure19 | offer19 | vote19 | sup19 | proud19 | bait19 | go19 — и свои флаги кукол nik, vla (поверх
//             youth); vla = drunk19 («выпивший три рюмки») | agit19
//   m19=1 — глава XIX (стружки на сапогах Дядьева) · bal19 = write (листки у мест) | pile (пачка в руке Полесова) ·
//   urn19 = 1 | full (пустая сахарница / листки в ней) · sup19=1 (ужин: водка из «Октября», рюмки, грибки; табурет
//   с рюмками у диванчика) · vla3=1 (три пустые рюмки Влади) · spisok19=1 (список выбранных перед губернатором) ·
//   look19=pol (все обернулись к Полесову) · parrot = eye19 (смотрит на Полесова «круглым разумным глазом») ·
//   vis19 = on — видение (время vision): пожарная колесница с вороными, брандмейстер Полесов в медной каске,
//   пожарные с факелом и топором, «земля разверзлась», горящий городской театр. # fx: ballots — листки летят
//   в сахарницу. Румянец Чарушникова и тень на лице Кислярского — сами, по состояниям.
// Виды гл. XIX: talk19, salon19, kisl19, vote19, saharnica, sapogi, supper19, vodka, three19, spisok, corner19, kiss19,
//   left19, glaz19, night19, vision, vispol, visfire, viscrack, vistheater; говорящие dyadyev, nikesha, vladya, nikvla.
//   Предметы гл. XIX: saharnica, sapogi, vodka.
//
// Глава XXVII «Замечательная допровская корзинка» (гадалка — кукла главы XIV, новые состояния в её таблице; вдова
// и двое агентов — свои куклы; они, расклад и перо строятся, когда сцене впервые приходят флаги главы: m27=1):
//   b14  = cards27 («метала карты с возмутительной небрежностью» — на кровати за восьмиугольным столиком) |
//          led27 (агенты уводят «прорицательницу» через кухню во двор)
//   g27  = sit (вдова перед гадалкой) | up («в смятении собралась было уходить») | pass (у клетки) | rush («в страхе
//          кинулась к дверям») | frozen («застывшей у двери вдове») | moan («— Мать моя!») | flee (бегство во двор)
//   ag27 = in (агенты — «пиковые короли» — в спальне) | take (уводят гадалку)
//   pp27 = peck («ударил клювом в клетку») | talk | wing («накрыл голову крылом и выдернул из подмышки перышко») |
//          wink (вниз головой — вместе с parrot=flip — подмигивает) | preen («оправил на себе манишку») | fool
//          («— Попка дурак!»); вместе с pp27 ставится parrot=doze (не плюёт шелухой)
//   karty27=1 — карты, разметанные по столику и по полу; сверху — пиковый король.
// Виды гл. XXVII: gadanie27, karty27, agenty27, uvod27, odna27, kletka27, pero27, dver27, migaet27, vdova27, manishka27;
//   говорящие parrot, gritsa (вид на вдову — туда, где она стоит). Предмет гл. XXVII: karty.
// (Разработка: ?hotdbg — красные бусины на местах меток.)

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Arm, type Doll, type Pose } from '../../../src/stage3d/doll'
import { wall, type Flags, type Kit, type MatOpt, type V3 } from '../../../src/stage3d/kit'
import { canvasTex, cloth, planks, plaster, softDisc, speckle, stains, wallpaper } from '../../../src/stage3d/textures'
import { drape, rect, rod, soft, taper } from './parts/shapes'
import { BOUR, CHARUSH, DYADYEV, FIREMAN, GRITSA, IPPOLIT_BALD, KISL, NIKESHA, OSTAP_DANDY, POLESOV, VLADYA } from './cast'
import { POLESOV_HELMET } from './cast/ch19'
import { AGENT } from './cast/ch05'
import { AGENT_B } from './cast/ch27'
import { Actor as Actor27, Stage as Stage27 } from './parts/acts'
import { beast, type BeastLook } from '../../../src/stage3d/beast'

type P2 = [number, number]

const D2R = Math.PI / 180
const INK = '#1d1813'
const RED = '#c8321f'
const SERIF = "'Old Standard TT', Georgia, serif"

// ───────────── размеры ─────────────

/** Высота комнат, толщина наружной стены и перегородок, перекрытие. */
const H = 3.1
const T = 0.45
const TI = 0.14
const SLAB = 0.36
/** Левая стена кухни, перегородки кухня|комната и комната|спальня (оси), правая стена спальни. */
const X0 = -6.0
const XK = -3.6
const XS = 2.2
const X1 = 6.0
const KA = XK - TI / 2
const KB = XK + TI / 2
const SA = XS - TI / 2
const SB = XS + TI / 2
/** Задняя стена (во двор), её наружная грань, срез «четвёртой стены». */
const ZB = -3.2
const ZO = ZB - T
const ZF = 1.25
const OUTL = X0 - T
const OUTR = X1 + T
/** Этаж соседей сверху и чердак. */
const Y2 = H + SLAB
const H2 = 2.8
const YA = Y2 + H2

/** Проёмы: дверь во двор и окна (в задней стене), двери в перегородках. */
const YDOOR = { x0: -4.55, x1: -3.75, h: 2.1 }
const WIN_K = { x0: -5.75, x1: -4.95, y0: 0.9, y1: 2.45 }
const WIN_1 = { x0: -2.85, x1: -1.85, y0: 0.85, y1: 2.6 }
const WIN_2 = { x0: 0.75, x1: 1.75, y0: 0.85, y1: 2.6 }
const WIN_B = { x0: 3.5, x1: 4.4, y0: 0.9, y1: 2.55 }
const WINS = [WIN_K, WIN_1, WIN_2, WIN_B]
const KDOOR = { z0: -1.95, z1: -1.1, h: 2.1 }
const BDOOR = { z0: -0.95, z1: -0.1, h: 2.1 }

/** Пианино и «Остров мертвых» над ним; фикус; клетка на подставке. */
const PIANO = { x: -0.55, w: 1.48, d: 0.6, h: 1.3 }
const ISLE = { x: PIANO.x, y: 2.14, w: 0.98, h: 0.62, f: 0.11 }
const FICUS: P2 = [0.46, -2.92]
const CAGE = { x: 1.82, z: -2.28, stand: 1.02, r: 0.2, h: 0.62 }
/** Стол, лампа над ним, буфет, диванчик в уголке, ковёр. */
const TABLE = { x: -0.55, z: -0.7, rx: 0.95, rz: 0.58, h: 0.74 }
const LAMP: V3 = [TABLE.x, 2.38, TABLE.z]
const SIDEB = { x0: KB, x1: KB + 0.5, z0: -3.15, z1: -2.18, h: 1.95 }
const COUCH = { x0: KB, x1: KB + 0.66, z0: -0.82, z1: 0.82 }
/** Спальня: кровать, восьмиугольный столик, шкаф, тумбочка. */
const BED = { x0: 4.95, x1: 5.95, z0: -3.14, z1: -1.06, top: 0.6 }
const T8 = { x: 4.24, z: -1.72, r: 0.4, h: 0.72 }
const WARD = { x0: 2.34, x1: 3.3, d: 0.58, h: 2.15 }
/** Кухня: стол с керосинкой под окном, ведро, кадка, рукомойник. */
const KTAB = { x0: -5.95, x1: -4.85, z0: -3.15, z1: -2.6, h: 0.82 }
const STOVE: V3 = [-5.48, KTAB.h, -2.86]
const PAIL: P2 = [-4.95, -2.38]

// где сидят и стоят
type Spot = { x: number; z: number; turn: number }
const B_BED: Spot = { x: 5.07, z: -1.72, turn: -90 }
const G_CHAIR: Spot = { x: 3.54, z: -1.72, turn: 90 }
const B_STOVE: Spot = { x: -4.88, z: -2.36, turn: -132 }
const P_SEAT: Spot = { x: 0.62, z: -0.7, turn: -90 }
const P_CAGE: Spot = { x: 1.1, z: -1.55, turn: 52 }
const B_STAND: Spot = { x: -1.3, z: 0.55, turn: 34 }
const B_SIT: Spot = { x: -1.05, z: -1.49, turn: 0 }
/** Тропы по квартире: спальня → комната → кухня → двор. */
const PATH_BED_KITCHEN: P2[] = [
  [4.3, -1.08],
  [3.2, -0.56],
  [XS, -0.52],
  [1.15, 0.6],
  [-1.6, 0.64],
  [-2.42, -0.6],
  [-2.58, -1.48],
  [XK, -1.52],
  [-4.45, -1.72],
  [B_STOVE.x, B_STOVE.z],
]
const PATH_CHAIR_OUT: P2[] = [
  [3.18, -1.0],
  [XS, -0.52],
  [1.15, 0.6],
  [-1.6, 0.64],
  [-2.42, -0.6],
  [-2.58, -1.48],
  [XK, -1.52],
  [-4.15, -2.05],
  [-4.15, -3.0],
  [-4.15, -4.1],
]
const PATH_STOVE_OUT: P2[] = [
  [-4.95, -2.05],
  [-4.15, -2.12],
  [-4.15, -3.0],
  [-4.15, -4.1],
]
const PACE: P2[] = [
  [-2.25, -1.7],
  [-2.05, 0.5],
]

// ───────────── помощники ─────────────

const clamp01 = (x: number) => Math.min(1, Math.max(0, x))
const smooth = (a: number, b: number, x: number) => {
  const t = clamp01((x - a) / (b - a))
  return t * t * (3 - 2 * t)
}
const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const turnTo = (fx: number, fz: number, tx: number, tz: number) => Math.atan2(tx - fx, tz - fz) / D2R

/** Номер очередной затеи: асинхронная цепочка движений жива, пока её номер — последний. */
class Cue {
  n = 0
  next(): number {
    return ++this.n
  }
  live(id: number): boolean {
    return id === this.n
  }
}

function add(geo: THREE.BufferGeometry, m: THREE.Material, parent: THREE.Object3D, x = 0, y = 0, z = 0, rot?: V3, cast = true): THREE.Mesh {
  const ms = new THREE.Mesh(geo, m)
  ms.position.set(x, y, z)
  if (rot) ms.rotation.set(rot[0] * D2R, rot[1] * D2R, rot[2] * D2R)
  ms.castShadow = cast
  ms.receiveShadow = true
  parent.add(ms)
  return ms
}

function ring(R: number, r: number, m: THREE.Material, parent: THREE.Object3D, x: number, y: number, z: number, rot?: V3, arc = Math.PI * 2, cast = true): THREE.Mesh {
  return add(new THREE.TorusGeometry(R, r, 8, 30, arc), m, parent, x, y, z, rot, cast)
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

function glass(k: Kit, color = '#dfe8e6', opacity = 0.2): THREE.MeshStandardMaterial {
  return k.mat(color, { rough: 0.06, metal: 0.1, transparent: true, opacity, side: THREE.DoubleSide })
}

/** Материал с картинкой на всю грань. */
function pic(k: Kit, tex: THREE.Texture, rough = 0.85, metal = 0): THREE.MeshStandardMaterial {
  return k.mat('#ffffff', { map: tex, rough, metal })
}

/**
 * Материал с повторяющейся фактурой — без копии холста. Kit.tex/texN кладут в материал копию фактуры, а копия,
 * ушедшая в видеокарту раньше, чем холст нарисован, так и остаётся пустой (чёрной). Поэтому повтор задаётся
 * самой фактуре, а у каждого повтора — свой ключ холста.
 */
function rep(k: Kit, map: THREE.Texture, nx: number, ny: number, o: MatOpt = {}): THREE.MeshStandardMaterial {
  if (k.flat) return k.texN(map, nx, ny, o)
  map.wrapS = map.wrapT = THREE.RepeatWrapping
  map.repeat.set(nx, ny)
  return k.mat('#ffffff', { ...o, map })
}
/** То же для выдавленных стен (развёртка в метрах): tile — сколько метров на один повтор. */
function repT(k: Kit, map: THREE.Texture, tile: [number, number], o: MatOpt = {}): THREE.MeshStandardMaterial {
  return rep(k, map, 1 / tile[0], 1 / tile[1], o)
}

/** Перерисовать надписи, когда догрузится шрифт. */
function onFont(tex: THREE.CanvasTexture, draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void): void {
  const fonts = typeof document !== 'undefined' ? document.fonts : undefined
  if (!fonts) return
  const spec = `700 40px ${SERIF}`
  if (fonts.check(spec, 'ГРЕЦ')) return
  fonts
    .load(spec, 'ГРЕЦ дама')
    .then(() => {
      const c = tex.image as HTMLCanvasElement
      draw(c.getContext('2d')!, c.width, c.height)
      tex.needsUpdate = true
    })
    .catch(() => undefined)
}

function fitText(ctx: CanvasRenderingContext2D, text: string, cx: number, cy: number, size: number, maxW: number, o: { weight?: number; color?: string; italic?: boolean } = {}): void {
  ctx.save()
  ctx.font = `${o.italic ? 'italic ' : ''}${o.weight ?? 700} ${size}px ${SERIF}`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  const tw = ctx.measureText(text).width
  const sx = Math.min(1, maxW / Math.max(1, tw))
  ctx.translate(cx, cy)
  ctx.scale(sx, 1)
  ctx.fillStyle = o.color ?? INK
  ctx.fillText(text, 0, 0)
  ctx.restore()
}

// ───────────── фактуры ─────────────

/** Паркет «ёлочкой», тёмный, натёртый; у порогов вытерт. */
function parquetTex(): THREE.CanvasTexture {
  return canvasTex('bour-parquet', 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#4a2e1c'
    ctx.fillRect(0, 0, w, h)
    const L = 64
    const B = 16
    for (let row = -2; row < h / B + 4; row++)
      for (let col = -2; col < w / L + 2; col++) {
        for (const s of [0, 1]) {
          const k = 0.78 + rnd() * 0.34
          ctx.save()
          ctx.translate(col * L + s * (L / 2), row * B * 2 + s * B)
          ctx.rotate((s ? -1 : 1) * Math.PI / 4)
          ctx.fillStyle = `rgb(${Math.round(98 * k)},${Math.round(60 * k)},${Math.round(36 * k)})`
          ctx.fillRect(0, 0, L * 0.7, B * 0.95)
          ctx.strokeStyle = 'rgba(20,10,4,0.55)'
          ctx.lineWidth = 1.2
          ctx.strokeRect(0, 0, L * 0.7, B * 0.95)
          for (let j = 0; j < 3; j++) {
            ctx.strokeStyle = `rgba(${rnd() < 0.5 ? '30,16,6' : '170,120,80'},0.12)`
            ctx.beginPath()
            const yy = rnd() * B * 0.9
            ctx.moveTo(0, yy)
            ctx.lineTo(L * 0.7, yy + (rnd() - 0.5) * 3)
            ctx.stroke()
          }
          ctx.restore()
        }
      }
    stains(ctx, w, h, rnd, 9, 0.2, 0.5)
    speckle(ctx, w, h, rnd, 3000, 0.1)
  })
}

/** Обои комнаты: тёмно-коричневый штоф, золотистые медальоны. */
function salonPaperTex(): THREE.CanvasTexture {
  return canvasTex('bour-paper-salon', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#4e3626'
    ctx.fillRect(0, 0, w, h)
    for (let x = 0; x < w; x += 32) {
      ctx.fillStyle = 'rgba(30,18,10,0.22)'
      ctx.fillRect(x, 0, 2, h)
    }
    const medal = (cx: number, cy: number) => {
      ctx.strokeStyle = 'rgba(176,140,86,0.55)'
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.moveTo(cx, cy - 26)
      ctx.bezierCurveTo(cx + 18, cy - 18, cx + 16, cy + 10, cx, cy + 26)
      ctx.bezierCurveTo(cx - 16, cy + 10, cx - 18, cy - 18, cx, cy - 26)
      ctx.stroke()
      ctx.fillStyle = 'rgba(160,122,70,0.45)'
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2
        ctx.beginPath()
        ctx.ellipse(cx + Math.cos(a) * 7, cy + Math.sin(a) * 7, 4.5, 2.2, a, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.beginPath()
      ctx.arc(cx, cy, 2.6, 0, 7)
      ctx.fill()
    }
    for (let y = 32; y < h + 32; y += 64)
      for (let x = 32; x < w + 32; x += 64) {
        medal(x, y)
        medal(x + 32, y + 32)
      }
    stains(ctx, w, h, rnd, 10, 0.2, 0.3)
    speckle(ctx, w, h, rnd, 1600, 0.08)
  })
}

/** Обои спальни: коричневая полоска с вьюнком. */
function bedPaperTex(key = ''): THREE.CanvasTexture {
  return canvasTex('bour-paper-bed' + key, 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#6a5038'
    ctx.fillRect(0, 0, w, h)
    for (let x = 0; x < w; x += 42) {
      ctx.fillStyle = 'rgba(40,24,12,0.3)'
      ctx.fillRect(x, 0, 12, h)
      ctx.strokeStyle = 'rgba(190,150,96,0.42)'
      ctx.lineWidth = 1.6
      ctx.beginPath()
      for (let y = 0; y <= h; y += 4) ctx.lineTo(x + 26 + Math.sin(y * 0.09) * 5, y)
      ctx.stroke()
      for (let y = 10; y < h; y += 22) {
        ctx.fillStyle = 'rgba(176,96,72,0.45)'
        ctx.beginPath()
        ctx.arc(x + 26 + Math.sin(y * 0.09) * 5 + 4, y, 3, 0, 7)
        ctx.fill()
      }
    }
    stains(ctx, w, h, rnd, 8, 0.18, 0.3)
    speckle(ctx, w, h, rnd, 1400, 0.08)
  })
}

/** «Темные коричневые занавеси с блямбами»: плотная ткань, нашитые круглые бляхи-кружки. */
function curtainTex(key: string): THREE.CanvasTexture {
  return canvasTex('bour-curtain-' + key, 256, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#3c2416'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < w; i += 3) {
      ctx.fillStyle = `rgba(0,0,0,${0.06 + rnd() * 0.06})`
      ctx.fillRect(i, 0, 1, h)
    }
    for (let y = 40; y < h; y += 96)
      for (let x = 32; x < w; x += 96) {
        const ox = ((y / 96) | 0) % 2 ? 48 : 0
        const cx = (x + ox) % w
        const g = ctx.createRadialGradient(cx - 5, y - 5, 2, cx, y, 22)
        g.addColorStop(0, '#8a5a34')
        g.addColorStop(0.7, '#6a3e22')
        g.addColorStop(1, '#2a160c')
        ctx.fillStyle = g
        ctx.beginPath()
        ctx.arc(cx, y, 21, 0, 7)
        ctx.fill()
        ctx.strokeStyle = 'rgba(210,170,110,0.45)'
        ctx.lineWidth = 2
        ctx.beginPath()
        ctx.arc(cx, y, 16, 0, 7)
        ctx.stroke()
      }
    stains(ctx, w, h, rnd, 6, 0.2, 0.2)
  })
}

/** Ковёр «персидский»: красное поле, тёмная кайма, медальон. */
function rugTex(key: string, field: string): THREE.CanvasTexture {
  return canvasTex('bour-rug-' + key, 512, 384, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#2a1a14'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = field
    ctx.fillRect(30, 30, w - 60, h - 60)
    ctx.strokeStyle = '#d8b878'
    ctx.lineWidth = 3
    ctx.strokeRect(22, 22, w - 44, h - 44)
    ctx.strokeRect(38, 38, w - 76, h - 76)
    // кайма: ромбики
    ctx.fillStyle = '#c99a52'
    for (let x = 30; x < w - 30; x += 18) {
      for (const y of [12, h - 12]) {
        ctx.beginPath()
        ctx.moveTo(x, y - 5)
        ctx.lineTo(x + 5, y)
        ctx.lineTo(x, y + 5)
        ctx.lineTo(x - 5, y)
        ctx.fill()
      }
    }
    // медальон
    ctx.fillStyle = '#1f2a3a'
    ctx.beginPath()
    ctx.ellipse(w / 2, h / 2, w * 0.2, h * 0.24, 0, 0, 7)
    ctx.fill()
    ctx.strokeStyle = '#d8b878'
    ctx.lineWidth = 2
    ctx.stroke()
    ctx.fillStyle = field
    ctx.beginPath()
    ctx.ellipse(w / 2, h / 2, w * 0.08, h * 0.1, 0, 0, 7)
    ctx.fill()
    // боты по полю
    ctx.fillStyle = 'rgba(30,20,40,0.55)'
    for (let i = 0; i < 40; i++) {
      const x = 50 + rnd() * (w - 100)
      const y = 50 + rnd() * (h - 100)
      if (Math.hypot((x - w / 2) / (w * 0.22), (y - h / 2) / (h * 0.26)) < 1) continue
      ctx.beginPath()
      ctx.moveTo(x, y - 6)
      ctx.quadraticCurveTo(x + 6, y, x, y + 6)
      ctx.quadraticCurveTo(x - 6, y, x, y - 6)
      ctx.fill()
    }
    // бахрома
    ctx.strokeStyle = '#e2d6b8'
    ctx.lineWidth = 1.5
    for (let y = 2; y < h; y += 5) {
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.lineTo(10, y)
      ctx.moveTo(w - 10, y)
      ctx.lineTo(w, y)
      ctx.stroke()
    }
    // вытерто посередине
    const g = ctx.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, w * 0.5)
    g.addColorStop(0, 'rgba(210,180,140,0.12)')
    g.addColorStop(1, 'rgba(0,0,0,0)')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    speckle(ctx, w, h, rnd, 4000, 0.12)
  })
}

/** «Нечистая скатерть ришелье»: белое полотно с прорезной вышивкой, пятна. */
function richelieuTex(): THREE.CanvasTexture {
  return canvasTex('bour-richelieu', 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#e4dccb'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < w; i += 3) {
      ctx.fillStyle = `rgba(0,0,0,${0.02 + rnd() * 0.03})`
      ctx.fillRect(i, 0, 1, h)
    }
    const cx = w / 2
    const cy = h / 2
    // прорези: лепестки по кругам, обвод «гладью»
    const petal = (x: number, y: number, a: number, l: number) => {
      ctx.save()
      ctx.translate(x, y)
      ctx.rotate(a)
      ctx.fillStyle = '#4a3a2c'
      ctx.beginPath()
      ctx.ellipse(0, -l / 2, l * 0.22, l / 2, 0, 0, 7)
      ctx.fill()
      ctx.strokeStyle = '#f2ece0'
      ctx.lineWidth = 3
      ctx.stroke()
      ctx.restore()
    }
    for (const [r, n, l] of [
      [60, 8, 34],
      [150, 16, 40],
      [226, 24, 30],
    ] as const)
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2
        petal(cx + Math.cos(a) * r, cy + Math.sin(a) * r, a + Math.PI / 2, l)
      }
    ctx.strokeStyle = '#f4efe4'
    ctx.lineWidth = 4
    for (const r of [96, 190, 248]) {
      ctx.beginPath()
      ctx.arc(cx, cy, r, 0, 7)
      ctx.stroke()
    }
    // перемычки-«бриды»
    ctx.strokeStyle = 'rgba(70,58,44,0.6)'
    ctx.lineWidth = 1.2
    for (let i = 0; i < 48; i++) {
      const a = (i / 48) * Math.PI * 2
      ctx.beginPath()
      ctx.moveTo(cx + Math.cos(a) * 96, cy + Math.sin(a) * 96)
      ctx.lineTo(cx + Math.cos(a) * 110, cy + Math.sin(a) * 110)
      ctx.stroke()
    }
    // «нечистая»: пятна от чая, свечного сала
    for (let i = 0; i < 9; i++) {
      const x = rnd() * w
      const y = rnd() * h
      const r = 10 + rnd() * 34
      const g = ctx.createRadialGradient(x, y, 0, x, y, r)
      g.addColorStop(0, `rgba(110,74,34,${0.18 + rnd() * 0.2})`)
      g.addColorStop(0.8, `rgba(110,74,34,${0.08 + rnd() * 0.1})`)
      g.addColorStop(1, 'rgba(110,74,34,0)')
      ctx.fillStyle = g
      ctx.fillRect(x - r, y - r, r * 2, r * 2)
    }
    stains(ctx, w, h, rnd, 10, 0.12, 0.2)
  })
}

/** Скатерть на большом столе: плюшевая, тёмно-вишнёвая, с кистями по краю. */
function plushTex(): THREE.CanvasTexture {
  return canvasTex('bour-plush', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#5a2a22'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 1800; i++) {
      ctx.fillStyle = `rgba(${rnd() < 0.5 ? '20,6,4' : '140,70,56'},${0.05 + rnd() * 0.08})`
      ctx.fillRect(rnd() * w, rnd() * h, 2, 2)
    }
    ctx.strokeStyle = 'rgba(200,150,90,0.45)'
    ctx.lineWidth = 3
    ctx.strokeRect(16, 16, w - 32, h - 32)
    stains(ctx, w, h, rnd, 6, 0.16, 0.3)
  })
}

/** «Остров мертвых» Беклина: тёмное небо, гладкое море, скала с кипарисами, лодка с белой фигурой и гробом. */
function isleDraw(ctx: CanvasRenderingContext2D, w: number, h: number, rnd: () => number): void {
  // небо: свинцовое, светлеет к горизонту
  const sky = ctx.createLinearGradient(0, 0, 0, h * 0.62)
  sky.addColorStop(0, '#2c3236')
  sky.addColorStop(0.6, '#5a605c')
  sky.addColorStop(1, '#7a7a6c')
  ctx.fillStyle = sky
  ctx.fillRect(0, 0, w, h * 0.62)
  for (let i = 0; i < 14; i++) {
    ctx.fillStyle = `rgba(30,34,36,${0.1 + rnd() * 0.15})`
    ctx.beginPath()
    ctx.ellipse(rnd() * w, rnd() * h * 0.4, 40 + rnd() * 90, 10 + rnd() * 20, 0, 0, 7)
    ctx.fill()
  }
  // море
  const sea = ctx.createLinearGradient(0, h * 0.62, 0, h)
  sea.addColorStop(0, '#454a44')
  sea.addColorStop(1, '#1e2420')
  ctx.fillStyle = sea
  ctx.fillRect(0, h * 0.62, w, h * 0.38)
  ctx.strokeStyle = 'rgba(160,160,140,0.12)'
  ctx.lineWidth = 1
  for (let i = 0; i < 40; i++) {
    const y = h * 0.64 + rnd() * h * 0.34
    const x = rnd() * w
    ctx.beginPath()
    ctx.moveTo(x, y)
    ctx.lineTo(x + 20 + rnd() * 40, y)
    ctx.stroke()
  }
  // скала: подкова с отвесными стенами
  const ix = w * 0.56
  const base = h * 0.66
  ctx.fillStyle = '#7d7462'
  ctx.beginPath()
  ctx.moveTo(ix - w * 0.3, base)
  ctx.lineTo(ix - w * 0.29, base - h * 0.24)
  ctx.lineTo(ix - w * 0.24, base - h * 0.38)
  ctx.lineTo(ix - w * 0.16, base - h * 0.4)
  ctx.lineTo(ix - w * 0.12, base - h * 0.2)
  ctx.lineTo(ix + w * 0.1, base - h * 0.2)
  ctx.lineTo(ix + w * 0.14, base - h * 0.44)
  ctx.lineTo(ix + w * 0.22, base - h * 0.46)
  ctx.lineTo(ix + w * 0.28, base - h * 0.3)
  ctx.lineTo(ix + w * 0.3, base)
  ctx.closePath()
  ctx.fill()
  // освещённые грани и тёмные расселины
  // освещённые грани скал — вертикальными мазками, тёмные расселины
  for (let i = 0; i < 26; i++) {
    const x = ix - w * 0.28 + rnd() * w * 0.56
    const top = base - h * (0.18 + rnd() * 0.24)
    ctx.strokeStyle = rnd() < 0.6 ? 'rgba(226,212,176,0.28)' : 'rgba(30,26,20,0.4)'
    ctx.lineWidth = 2 + rnd() * 5
    ctx.beginPath()
    ctx.moveTo(x, top)
    ctx.lineTo(x + (rnd() - 0.5) * 8, base - h * 0.02)
    ctx.stroke()
  }
  ctx.fillStyle = 'rgba(24,20,16,0.6)'
  for (const [dx, dy] of [
    [-0.2, -0.13],
    [0.16, -0.1],
  ]) {
    ctx.beginPath()
    ctx.ellipse(ix + dx * w, base + dy * h, w * 0.016, h * 0.035, 0, 0, 7)
    ctx.fill()
  }
  // кипарисы в середине — тёмная свеча
  ctx.fillStyle = '#121812'
  for (let i = 0; i < 7; i++) {
    const cx = ix - w * 0.07 + i * w * 0.022 + (rnd() - 0.5) * 6
    const top = base - h * (0.55 + rnd() * 0.12)
    ctx.beginPath()
    ctx.moveTo(cx - 9, base - h * 0.18)
    ctx.quadraticCurveTo(cx - 10, top + 40, cx, top)
    ctx.quadraticCurveTo(cx + 10, top + 40, cx + 9, base - h * 0.18)
    ctx.closePath()
    ctx.fill()
  }
  // отражение
  ctx.fillStyle = 'rgba(120,112,92,0.18)'
  ctx.fillRect(ix - w * 0.28, base, w * 0.56, h * 0.06)
  // лодка с гребцом, белой фигурой и гробом
  const bx = ix - w * 0.04
  const by = h * 0.86
  ctx.fillStyle = '#1a1a16'
  ctx.beginPath()
  ctx.moveTo(bx - 34, by)
  ctx.quadraticCurveTo(bx, by + 10, bx + 30, by - 2)
  ctx.lineTo(bx + 28, by - 6)
  ctx.lineTo(bx - 32, by - 5)
  ctx.closePath()
  ctx.fill()
  ctx.fillStyle = '#e8e2d2'
  ctx.fillRect(bx - 8, by - 26, 7, 21)
  ctx.beginPath()
  ctx.arc(bx - 4.5, by - 28, 3.5, 0, 7)
  ctx.fill()
  ctx.fillStyle = '#d8d0b8'
  ctx.fillRect(bx + 2, by - 11, 20, 6)
  ctx.fillStyle = '#2a2a24'
  ctx.fillRect(bx - 26, by - 16, 5, 11)
  ctx.strokeStyle = '#2a2a24'
  ctx.lineWidth = 1.4
  ctx.beginPath()
  ctx.moveTo(bx - 24, by - 12)
  ctx.lineTo(bx - 40, by + 6)
  ctx.stroke()
  // лак и потемнение
  const v = ctx.createRadialGradient(w / 2, h / 2, h * 0.2, w / 2, h / 2, w * 0.7)
  v.addColorStop(0, 'rgba(0,0,0,0)')
  v.addColorStop(1, 'rgba(20,16,8,0.55)')
  ctx.fillStyle = v
  ctx.fillRect(0, 0, w, h)
  // «отделана мухами»: правый верхний угол, где нет стекла
  for (let i = 0; i < 2200; i++) {
    const u = Math.pow(rnd(), 0.6)
    const x = w - u * w * 0.3 * rnd()
    const y = u * h * 0.34 * rnd()
    const r = 0.7 + rnd() * 1.8
    ctx.fillStyle = `rgba(${rnd() < 0.5 ? '14,18,8' : '40,34,14'},${0.55 + rnd() * 0.4})`
    ctx.beginPath()
    ctx.arc(x, y, r, 0, 7)
    ctx.fill()
  }
  const corner = ctx.createRadialGradient(w, 0, 0, w, 0, w * 0.26)
  corner.addColorStop(0, 'rgba(24,34,22,0.95)')
  corner.addColorStop(0.65, 'rgba(24,34,22,0.6)')
  corner.addColorStop(1, 'rgba(24,34,22,0)')
  ctx.fillStyle = corner
  ctx.fillRect(0, 0, w, h)
}

function isleTex(): THREE.CanvasTexture {
  return canvasTex('bour-isle', 640, 400, isleDraw)
}

/** Рама фантази тёмно-зелёного полированного дуба: профиль, засиженный по углу. */
function frameTex(): THREE.CanvasTexture {
  return canvasTex('bour-frame', 256, 64, (ctx, w, h, rnd) => {
    const g = ctx.createLinearGradient(0, 0, 0, h)
    g.addColorStop(0, '#1e3424')
    g.addColorStop(0.35, '#3c5a42')
    g.addColorStop(0.55, '#24402c')
    g.addColorStop(1, '#14241a')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 40; i++) {
      ctx.strokeStyle = `rgba(10,20,12,${0.1 + rnd() * 0.15})`
      ctx.beginPath()
      const y = rnd() * h
      ctx.moveTo(0, y)
      ctx.lineTo(w, y + (rnd() - 0.5) * 4)
      ctx.stroke()
    }
    speckle(ctx, w, h, rnd, 300, 0.2)
  })
}

/** Карта: рубашка или лицо (масть, достоинство). */
function cardTex(key: string, rank: string, suit: '♣' | '♦' | '♥' | '♠' | '', court = false): THREE.CanvasTexture {
  const draw = (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    ctx.clearRect(0, 0, w, h)
    if (!suit) {
      ctx.fillStyle = '#efe6d2'
      ctx.fillRect(0, 0, w, h)
      ctx.fillStyle = RED
      ctx.fillRect(6, 6, w - 12, h - 12)
      ctx.strokeStyle = '#efe6d2'
      ctx.lineWidth = 2
      for (let i = -h; i < w + h; i += 9) {
        ctx.beginPath()
        ctx.moveTo(i, 6)
        ctx.lineTo(i + h, h - 6)
        ctx.moveTo(i + h, 6)
        ctx.lineTo(i, h - 6)
        ctx.stroke()
      }
      return
    }
    ctx.fillStyle = '#f2ead8'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = '#6a5a48'
    ctx.lineWidth = 2
    ctx.strokeRect(3, 3, w - 6, h - 6)
    const red = suit === '♦' || suit === '♥'
    const col = red ? RED : '#16120e'
    ctx.fillStyle = col
    ctx.font = `700 ${Math.round(w * 0.22)}px ${SERIF}`
    ctx.textAlign = 'left'
    ctx.textBaseline = 'top'
    ctx.fillText(rank, 8, 6)
    ctx.font = `${Math.round(w * 0.22)}px ${SERIF}`
    ctx.fillText(suit, 8, 6 + w * 0.22)
    if (court) {
      // фигура: корона, голова, мантия
      ctx.fillStyle = red ? '#d8a040' : '#c8a040'
      ctx.beginPath()
      ctx.moveTo(w * 0.36, h * 0.3)
      ctx.lineTo(w * 0.42, h * 0.22)
      ctx.lineTo(w * 0.5, h * 0.29)
      ctx.lineTo(w * 0.58, h * 0.22)
      ctx.lineTo(w * 0.64, h * 0.3)
      ctx.closePath()
      ctx.fill()
      ctx.fillStyle = '#e8c8a8'
      ctx.beginPath()
      ctx.arc(w * 0.5, h * 0.38, w * 0.12, 0, 7)
      ctx.fill()
      ctx.fillStyle = col
      ctx.beginPath()
      ctx.moveTo(w * 0.3, h * 0.78)
      ctx.lineTo(w * 0.38, h * 0.48)
      ctx.lineTo(w * 0.62, h * 0.48)
      ctx.lineTo(w * 0.7, h * 0.78)
      ctx.closePath()
      ctx.fill()
      ctx.fillStyle = '#1e3a6a'
      ctx.fillRect(w * 0.44, h * 0.5, w * 0.12, h * 0.26)
    } else {
      ctx.font = `${Math.round(w * 0.42)}px ${SERIF}`
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(suit, w / 2, h * 0.55)
    }
  }
  const t = canvasTex('bour-card-' + key, 96, 140, (ctx, w, h) => draw(ctx, w, h))
  onFont(t, draw)
  return t
}

/** Этикетка керосинки «Грец». */
function gretzTex(): THREE.CanvasTexture {
  const draw = (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    ctx.fillStyle = '#2a4a3a'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = '#d8b060'
    ctx.lineWidth = 3
    ctx.strokeRect(4, 4, w - 8, h - 8)
    fitText(ctx, '«ГРЕЦ»', w / 2, h * 0.42, h * 0.42, w * 0.86, { color: '#e8c878' })
    fitText(ctx, 'КЕРОСИНКА', w / 2, h * 0.78, h * 0.18, w * 0.8, { color: '#d8c8a0', weight: 400 })
  }
  const t = canvasTex('bour-gretz', 192, 96, (ctx, w, h) => draw(ctx, w, h))
  onFont(t, draw)
  return t
}

/** Эмаль ведра: белая с синей каймой, места сколов — чёрное железо. */
function enamelTex(): THREE.CanvasTexture {
  return canvasTex('bour-enamel', 256, 128, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#e8e4da'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#2c3e66'
    ctx.fillRect(0, 0, w, 8)
    // «с отколовшейся местами эмалью»
    for (let i = 0; i < 16; i++) {
      const x = rnd() * w
      const y = 10 + rnd() * (h - 14)
      ctx.fillStyle = '#1c1a18'
      ctx.beginPath()
      const r = 3 + rnd() * 9
      for (let a = 0; a < 7; a++) {
        const rr = r * (0.6 + rnd() * 0.5)
        ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr * 0.8)
      }
      ctx.fill()
      ctx.strokeStyle = 'rgba(120,70,30,0.5)'
      ctx.lineWidth = 1.5
      ctx.stroke()
    }
    speckle(ctx, w, h, rnd, 500, 0.1)
  })
}

/** Фотография на пианино: молодая Елена — «к поцелуям зовущая, вся такая воздушная». */
function photoTex(): THREE.CanvasTexture {
  return canvasTex('bour-photo', 128, 168, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#d8c8a4'
    ctx.fillRect(0, 0, w, h)
    const g = ctx.createRadialGradient(w / 2, h * 0.42, 6, w / 2, h * 0.45, w * 0.6)
    g.addColorStop(0, '#c8b48c')
    g.addColorStop(1, '#6a5838')
    ctx.fillStyle = g
    ctx.beginPath()
    ctx.ellipse(w / 2, h * 0.46, w * 0.4, h * 0.38, 0, 0, 7)
    ctx.fill()
    ctx.fillStyle = '#f2ecdc'
    ctx.beginPath()
    ctx.moveTo(w * 0.3, h * 0.84)
    ctx.quadraticCurveTo(w * 0.5, h * 0.42, w * 0.7, h * 0.84)
    ctx.fill()
    ctx.fillStyle = '#e6caa8'
    ctx.beginPath()
    ctx.arc(w * 0.5, h * 0.36, w * 0.1, 0, 7)
    ctx.fill()
    ctx.fillStyle = '#4a3020'
    ctx.beginPath()
    ctx.arc(w * 0.5, h * 0.29, w * 0.1, Math.PI, 0)
    ctx.fill()
    ctx.beginPath()
    ctx.arc(w * 0.5, h * 0.22, w * 0.06, 0, 7)
    ctx.fill()
    speckle(ctx, w, h, rnd, 400, 0.14)
  })
}

/** Двор за окнами: камни, цементный колодец, мусорный ящик, сарай, брандмауэр соседа. */
function yardTex(kind: 'day' | 'evening'): THREE.CanvasTexture {
  return canvasTex('bour-yard-' + kind, 1024, 384, (ctx, w, h, rnd) => {
    const day = kind === 'day'
    const sky = ctx.createLinearGradient(0, 0, 0, h * 0.45)
    sky.addColorStop(0, day ? '#a8bccb' : '#1a2434')
    sky.addColorStop(1, day ? '#e6e2d2' : '#4a4e5a')
    ctx.fillStyle = sky
    ctx.fillRect(0, 0, w, h)
    // брандмауэр и крыши
    ctx.fillStyle = day ? '#a48a72' : '#2c2622'
    ctx.fillRect(0, h * 0.08, w * 0.42, h * 0.62)
    ctx.fillStyle = day ? '#8c7a66' : '#24201c'
    ctx.fillRect(w * 0.42, h * 0.22, w * 0.58, h * 0.5)
    for (let i = 0; i < 6; i++) {
      ctx.fillStyle = day ? '#3a4448' : '#e8c070'
      ctx.fillRect(w * (0.48 + i * 0.085), h * 0.32, w * 0.032, h * 0.12)
    }
    // сарай и ворота
    ctx.fillStyle = day ? '#6a5844' : '#1e1a16'
    ctx.fillRect(w * 0.06, h * 0.44, w * 0.26, h * 0.3)
    ctx.fillStyle = day ? '#3a3026' : '#100e0c'
    ctx.fillRect(w * 0.15, h * 0.5, w * 0.06, h * 0.24)
    // земля: острые камни
    ctx.fillStyle = day ? '#8a8072' : '#2a2824'
    ctx.fillRect(0, h * 0.72, w, h * 0.28)
    for (let i = 0; i < 700; i++) {
      const x = rnd() * w
      const y = h * 0.72 + rnd() * h * 0.28
      ctx.fillStyle = `rgba(${rnd() < 0.5 ? '40,36,30' : day ? '200,190,170' : '90,86,80'},${0.2 + rnd() * 0.3})`
      ctx.beginPath()
      ctx.ellipse(x, y, 3 + rnd() * 6, 2 + rnd() * 3, rnd(), 0, 7)
      ctx.fill()
    }
    // колодец и мусорный ящик
    ctx.fillStyle = day ? '#b8b2a4' : '#3a3834'
    ctx.fillRect(w * 0.55, h * 0.62, w * 0.07, h * 0.16)
    ctx.fillStyle = day ? '#5a4a38' : '#1a1612'
    ctx.fillRect(w * 0.54, h * 0.46, w * 0.008, h * 0.17)
    ctx.fillRect(w * 0.622, h * 0.46, w * 0.008, h * 0.17)
    ctx.fillRect(w * 0.54, h * 0.46, w * 0.09, h * 0.02)
    ctx.fillStyle = day ? '#5e5040' : '#1c1814'
    ctx.fillRect(w * 0.8, h * 0.62, w * 0.1, h * 0.12)
    stains(ctx, w, h, rnd, 10, 0.18, 0.4)
  })
}

// ───────────── дом в разрезе ─────────────

function shell(k: Kit): void {
  const g = k.group()
  const brick = repT(k, plaster('#9a8a76', { worn: 0.9, key: 'bour-brick' }), [2.5, 2.5], { rough: 1 })
  const wpS = repT(k, salonPaperTex(), [0.62, 0.62], { rough: 0.95 })
  const wpB = repT(k, bedPaperTex(), [0.5, 0.5], { rough: 0.95 })
  const wpK = repT(k, plaster('#b4a68a', { worn: 0.7, key: 'bour-kitchen' }), [2, 2], { rough: 1 })
  const W = OUTR - OUTL
  // задняя стена: кирпич, проёмы окон и двери во двор; изнутри — обои трёх комнат
  const hole = (o: { x0: number; x1: number; y0: number; y1: number }, from: number) => rect(o.x0 - from, o.y0, o.x1 - o.x0, o.y1 - o.y0)
  const dhole = rect(YDOOR.x0 - OUTL, 0, YDOOR.x1 - YDOOR.x0, YDOOR.h)
  k.extrude(rect(0, 0, W, H + SLAB), T, brick, OUTL, 0, ZB, { parent: g, holes: [...WINS.map((o) => hole(o, OUTL)), dhole] })
  k.extrude(rect(0, 0, KA - X0, H), 0.006, wpK, X0, 0, ZB + 0.006, { parent: g, holes: [hole(WIN_K, X0), rect(YDOOR.x0 - X0, 0, YDOOR.x1 - YDOOR.x0, YDOOR.h)], cast: false })
  k.extrude(rect(0, 0, SA - KB, H), 0.006, wpS, KB, 0, ZB + 0.006, { parent: g, holes: [hole(WIN_1, KB), hole(WIN_2, KB)], cast: false })
  k.extrude(rect(0, 0, X1 - SB, H), 0.006, wpB, SB, 0, ZB + 0.006, { parent: g, holes: [hole(WIN_B, SB)], cast: false })
  // боковые стены (глухие)
  wall(k, ZF - ZO, H + SLAB, brick, X0, 0, ZF, [], { parent: g, thick: T, ry: 90 })
  wall(k, ZF - ZO, H + SLAB, brick, X1 + T, 0, ZF, [], { parent: g, thick: T, ry: 90 })
  k.plane(ZF - ZB, H, rep(k, plaster('#b4a68a', { worn: 0.7, key: 'bour-kitchen-side' }), (ZF - ZB) / 2, H / 2, { rough: 1 }), X0 + 0.004, H / 2, (ZF + ZB) / 2, { parent: g, ry: 90 })
  k.plane(ZF - ZB, H, rep(k, bedPaperTex('side'), (ZF - ZB) / 0.5, H / 0.5, { rough: 0.95 }), X1 - 0.004, H / 2, (ZF + ZB) / 2, { parent: g, ry: -90 })
  // перегородки с дверями
  const kd: [number, number, number, number] = [ZF - KDOOR.z1, 0, KDOOR.z1 - KDOOR.z0, KDOOR.h]
  const bd: [number, number, number, number] = [ZF - BDOOR.z1, 0, BDOOR.z1 - BDOOR.z0, BDOOR.h]
  const core = k.mat('#c8bca4', { rough: 1 })
  wall(k, ZF - ZB, H, core, KB, 0, ZF, [kd], { parent: g, thick: TI, ry: 90 })
  wall(k, ZF - ZB, H, wpK, KA, 0, ZF, [kd], { parent: g, thick: 0.006, ry: 90, cast: false })
  wall(k, ZF - ZB, H, wpS, KB + 0.006, 0, ZF, [kd], { parent: g, thick: 0.006, ry: 90, cast: false })
  wall(k, ZF - ZB, H, core, SB, 0, ZF, [bd], { parent: g, thick: TI, ry: 90 })
  wall(k, ZF - ZB, H, wpS, SA, 0, ZF, [bd], { parent: g, thick: 0.006, ry: 90, cast: false })
  wall(k, ZF - ZB, H, wpB, SB + 0.006, 0, ZF, [bd], { parent: g, thick: 0.006, ry: 90, cast: false })
  // пол: паркет в комнатах, крашеные доски на кухне
  const D = ZF - ZB + T
  const zc = (ZF + ZB - T) / 2
  k.box(KA - OUTL, 0.08, D, rep(k, planks('#6a4c34', { dir: 'v', n: 8, worn: 0.8, key: 'bour-kfloor' }), 2.4, 3, { rough: 0.85 }), (OUTL + KA) / 2, -0.08, zc, { parent: g })
  k.box(OUTR - KA, 0.08, D, rep(k, parquetTex(), (OUTR - KA) / 1.6, D / 1.6, { rough: 0.55 }), (KA + OUTR) / 2, -0.08, zc, { parent: g })
  // потолок с карнизом и розеткой
  const ceil = rep(k, plaster('#ddd2bc', { worn: 0.4, key: 'bour-ceil' }), 5, 2, { rough: 1 })
  k.box(W, SLAB, D, ceil, (OUTL + OUTR) / 2, H, zc, { parent: g })
  k.cyl(0.32, 0.36, 0.035, k.mat('#e6dcc6', { rough: 0.9 }), LAMP[0], H - 0.035, LAMP[2], { parent: g, seg: 28 })
  // плинтусы и карнизы
  const base = k.mat('#2e1c12', { rough: 0.6 })
  const corn = k.mat('#e2d8c2', { rough: 0.9 })
  const alongX = (x0: number, x1: number, z: number, y: number, hh: number, m: THREE.Material, d = 0.025) => k.box(x1 - x0, hh, d, m, (x0 + x1) / 2, y, z, { parent: g })
  const alongZ = (z0: number, z1: number, x: number, y: number, hh: number, m: THREE.Material, d = 0.025) => k.box(d, hh, z1 - z0, m, x, y, (z0 + z1) / 2, { parent: g })
  alongX(X0, YDOOR.x0 - 0.08, ZB + 0.018, 0, 0.12, base)
  alongX(YDOOR.x1 + 0.08, KA, ZB + 0.018, 0, 0.12, base)
  alongX(KB, SA, ZB + 0.018, 0, 0.12, base)
  alongX(SB, X1, ZB + 0.018, 0, 0.12, base)
  for (const [x, s] of [
    [X0 + 0.018, 1],
    [KA - 0.018, -1],
    [KB + 0.018, 1],
    [SA - 0.018, -1],
    [SB + 0.018, 1],
    [X1 - 0.018, -1],
  ] as const) {
    const doorZ = x > XK - 0.2 && x < XK + 0.2 ? KDOOR : x > XS - 0.2 && x < XS + 0.2 ? BDOOR : null
    if (doorZ) {
      alongZ(ZB, doorZ.z0 - 0.08, x, 0, 0.12, base)
      alongZ(doorZ.z1 + 0.08, ZF, x, 0, 0.12, base)
    } else alongZ(ZB, ZF, x, 0, 0.12, base)
    alongZ(ZB, ZF, x + s * 0.012, H - 0.09, 0.09, corn, 0.06)
  }
  alongX(X0, KA, ZB + 0.03, H - 0.09, 0.09, corn, 0.06)
  alongX(KB, SA, ZB + 0.03, H - 0.09, 0.09, corn, 0.06)
  alongX(SB, X1, ZB + 0.03, H - 0.09, 0.09, corn, 0.06)
  // срез стен и перекрытий — как на архитектурном разрезе
  const sec = k.mat('#33281f', { rough: 1 })
  k.box(W, SLAB, 0.012, sec, (OUTL + OUTR) / 2, H, ZF + 0.006, { parent: g })
  k.box(W, 0.08, 0.012, sec, (OUTL + OUTR) / 2, -0.08, ZF + 0.006, { parent: g })
  k.box(T, H + SLAB, 0.012, sec, X0 - T / 2, 0, ZF + 0.006, { parent: g })
  k.box(T, H + SLAB, 0.012, sec, X1 + T / 2, 0, ZF + 0.006, { parent: g })
  k.box(TI, H, 0.012, sec, XK, 0, ZF + 0.006, { parent: g })
  k.box(TI, H, 0.012, sec, XS, 0, ZF + 0.006, { parent: g })
  // ковёр под столом и у клетки, коврик у кровати, половик на кухне
  k.box(4.1, 0.007, 2.6, rep(k, rugTex('salon', '#8a2a1e'), 1, 1, { rough: 1 }), -0.3, 0, -0.95, { parent: g, cast: false })
  k.box(0.9, 0.007, 1.5, rep(k, rugTex('bed', '#6a3a24'), 1, 1, { rough: 1 }), 4.35, 0, -0.65, { parent: g, cast: false, ry: 90 })
  k.box(1.5, 0.006, 0.55, rep(k, cloth('#6a5a48', 'bour-runner'), 3, 1, { rough: 1 }), -4.6, 0, -1.2, { parent: g, cast: false })
  k.bake(g)
}

/** Подполье: лаги, бутовый фундамент, земля. */
function under(k: Kit): void {
  const g = k.group()
  const wood = k.mat('#3a2a1e', { rough: 1 })
  for (let x = OUTL + 0.3; x < OUTR; x += 0.85) k.box(0.14, 0.14, ZF - ZO, wood, x, -0.22, (ZF + ZO) / 2, { parent: g })
  const stone = rep(k, plaster('#857e72', { worn: 1, key: 'bour-stone' }), 6, 1, { rough: 1 })
  k.box(OUTR - OUTL + 0.2, 0.7, 0.5, stone, (OUTL + OUTR) / 2, -0.78, ZO + 0.25, { parent: g })
  k.box(0.5, 0.7, ZF - ZO, stone, OUTL + 0.25, -0.78, (ZF + ZO) / 2, { parent: g })
  k.box(0.5, 0.7, ZF - ZO, stone, OUTR - 0.25, -0.78, (ZF + ZO) / 2, { parent: g })
  k.box(OUTR - OUTL + 0.2, 0.02, 0.012, k.mat('#2a221b', { rough: 1 }), (OUTL + OUTR) / 2, -0.1, ZF + 0.006, { parent: g })
  k.box(40, 3, 30, k.mat('#3a3026', { rough: 1 }), 0, -3.8, -8, { parent: g })
  k.bake(g)
}

/** Этаж соседей сверху (полутёмный, без людей) и чердак под железной крышей. */
function upstairs(k: Kit): void {
  const g = k.group()
  const wp = repT(k, wallpaper('#5e5040', '#544636', '#3e3226'), [0.7, 0.7], { rough: 0.95 })
  const brick = repT(k, plaster('#9a8a76', { worn: 0.9, key: 'bour-brick' }), [2.5, 2.5], { rough: 1 })
  const W = OUTR - OUTL
  const wins = [WIN_K, WIN_1, WIN_2, WIN_B].map((o) => ({ x0: o.x0, x1: o.x1, y0: 0.85, y1: 2.35 }))
  k.extrude(rect(0, 0, W, H2 + 0.3), T, brick, OUTL, Y2, ZB, { parent: g, holes: wins.map((o) => rect(o.x0 - OUTL, o.y0, o.x1 - o.x0, o.y1 - o.y0)) })
  k.extrude(rect(0, 0, X1 - X0, H2), 0.006, wp, X0, Y2, ZB + 0.006, { parent: g, holes: wins.map((o) => rect(o.x0 - X0, o.y0, o.x1 - o.x0, o.y1 - o.y0)), cast: false })
  wall(k, ZF - ZO, H2 + 0.3, brick, X0, Y2, ZF, [], { parent: g, thick: T, ry: 90 })
  wall(k, ZF - ZO, H2 + 0.3, brick, X1 + T, Y2, ZF, [], { parent: g, thick: T, ry: 90 })
  for (const x of [XK, XS]) wall(k, ZF - ZB, H2, k.mat('#b8aa8c', { rough: 1 }), x + TI / 2, Y2, ZF, [[ZF + 0.6, 0, 0.85, 2.0]], { parent: g, thick: TI, ry: 90 })
  k.box(W, 0.002, ZF - ZB, rep(k, planks('#5e4630', { dir: 'v', n: 10, worn: 0.8, key: 'bour-up-floor' }), 6, 2, { rough: 0.9 }), (OUTL + OUTR) / 2, Y2, (ZF + ZB) / 2, { parent: g, cast: false })
  // мебель соседей: силуэты в полутьме
  const dark = k.mat('#3a2a1e', { rough: 0.7 })
  const pale = k.mat('#cfc6b0', { rough: 1 })
  // слева — кухонька: плита, полка
  k.box(1.1, 0.8, 0.7, k.mat('#8a7a68', { rough: 1 }), -5.3, Y2, ZB + 0.35, { parent: g })
  k.box(0.5, 1.4, 0.5, k.mat('#6a5a48', { rough: 1 }), -5.6, Y2 + 0.8, ZB + 0.25, { parent: g })
  k.box(1.2, 0.05, 0.25, dark, -4.4, Y2 + 1.6, ZB + 0.13, { parent: g })
  // посередине — стол с самоваром, комод, кровать с подушками горкой
  k.box(1.2, 0.05, 0.8, dark, -1.2, Y2 + 0.74, -1.5, { parent: g })
  for (const [dx, dz] of [
    [-0.55, -0.35],
    [0.55, -0.35],
    [-0.55, 0.35],
    [0.55, 0.35],
  ])
    k.box(0.05, 0.74, 0.05, dark, -1.2 + dx, Y2, -1.5 + dz, { parent: g })
  k.cyl(0.11, 0.14, 0.32, k.mat('#a8843a', { rough: 0.35, metal: 0.8 }), -1.35, Y2 + 0.79, -1.55, { parent: g })
  k.box(1.1, 0.95, 0.5, dark, 0.9, Y2, ZB + 0.27, { parent: g })
  k.box(1.9, 0.5, 1.0, dark, 3.3, Y2, ZB + 0.55, { parent: g })
  k.box(1.8, 0.22, 0.95, pale, 3.3, Y2 + 0.5, ZB + 0.55, { parent: g })
  for (let i = 0; i < 3; i++) k.box(0.6 - i * 0.12, 0.16, 0.4, k.mat('#e6dece', { rough: 1 }), 2.6, Y2 + 0.72 + i * 0.15, ZB + 0.3, { parent: g })
  // справа — швейная машинка и бельё на верёвке
  k.box(0.9, 0.75, 0.5, dark, 5.2, Y2, -1.0, { parent: g })
  k.box(0.35, 0.22, 0.14, k.mat('#1a1614', { rough: 0.4, metal: 0.3 }), 5.2, Y2 + 0.75, -1.0, { parent: g })
  taper(k, [[2.4, Y2 + 2.2, -0.4], [4.2, Y2 + 2.05, -0.5], [5.9, Y2 + 2.2, -0.4]], 0.005, k.mat('#3a3028'), { parent: g, cast: false })
  for (const [x, w2, h2, c] of [
    [3.0, 0.5, 0.7, '#e2dccc'],
    [3.7, 0.4, 0.5, '#c8b8a0'],
    [4.5, 0.6, 0.8, '#d8d2c2'],
    [5.3, 0.35, 0.45, '#a8b0b8'],
  ] as const)
    k.box(w2, h2, 0.01, k.mat(c, { rough: 1 }), x, Y2 + 2.1 - h2, -0.47, { parent: g })
  // чердак: настил, балки, скат железной крыши назад, слуховое окно
  k.box(W, 0.3, ZF - ZO, rep(k, plaster('#bcb09a', { worn: 0.6, key: 'bour-ceil2' }), 5, 2, { rough: 1 }), (OUTL + OUTR) / 2, YA, (ZF + ZO) / 2, { parent: g })
  const beam = k.mat('#4a3a2a', { rough: 0.9 })
  const rise = 2.3
  const run = ZF - ZO + 0.4
  const len = Math.hypot(run, rise)
  const ang = Math.atan2(rise, run) / D2R
  k.box(W + 0.6, 0.1, len, rep(k, planks('#4a3e32', { dir: 'h', n: 9, worn: 1, key: 'bour-roof' }), 4, 2, { rough: 1 }), (OUTL + OUTR) / 2, YA + 0.3 + rise / 2 - 0.05, (ZF + ZO - 0.4) / 2, { parent: g, rx: -ang })
  for (let x = OUTL + 0.6; x < OUTR; x += 1.4) k.box(0.1, 0.12, len, beam, x, YA + 0.25 + rise / 2 - 0.12, (ZF + ZO - 0.4) / 2, { parent: g, rx: -ang })
  k.box(0.5, 1.6, 0.5, rep(k, plaster('#8a4a36', { worn: 1, key: 'bour-chimney' }), 1, 1, { rough: 1 }), -4.9, YA + 0.3, -2.2, { parent: g })
  // срезы
  const sec = k.mat('#33281f', { rough: 1 })
  k.box(W, 0.3, 0.012, sec, (OUTL + OUTR) / 2, YA, ZF + 0.006, { parent: g })
  k.box(T, H2 + 0.3, 0.012, sec, X0 - T / 2, Y2, ZF + 0.006, { parent: g })
  k.box(T, H2 + 0.3, 0.012, sec, X1 + T / 2, Y2, ZF + 0.006, { parent: g })
  k.bake(g)
  // свет из окон соседей — тусклый
  for (const o of wins) k.plane(o.x1 - o.x0 - 0.04, o.y1 - o.y0 - 0.04, k.mat('#cfd6d4', { rough: 0.3, transparent: true, opacity: 0.3 }), (o.x0 + o.x1) / 2, Y2 + (o.y0 + o.y1) / 2, ZB - T / 2)
}

/** Окна: двойные рамы, подоконники, занавеси с блямбами на карнизе, за окнами — двор. */
function windows(k: Kit): { yard: THREE.MeshBasicMaterial; curtains: THREE.Mesh[]; panes: THREE.MeshStandardMaterial } {
  const frame = k.mat('#d8ccb0', { rough: 0.8 })
  const gl = glass(k, '#cfdcd8', 0.14)
  const curtM = rep(k, curtainTex('a'), 2, 5.5, { rough: 1 })
  curtM.side = THREE.DoubleSide
  const valM = rep(k, curtainTex('b'), 6.6, 0.52, { rough: 1 })
  valM.side = THREE.DoubleSide
  const brassM = k.mat('#b08a46', { rough: 0.35, metal: 0.8 })
  const ballM = k.mat('#5a3420', { rough: 0.8 })
  const curtains: THREE.Mesh[] = []
  for (const Wn of WINS) {
    const g = k.group()
    const w = Wn.x1 - Wn.x0
    const hh = Wn.y1 - Wn.y0
    const cx = (Wn.x0 + Wn.x1) / 2
    k.box(0.014, hh, T, frame, Wn.x0 + 0.007, Wn.y0, ZB - T / 2, { parent: g })
    k.box(0.014, hh, T, frame, Wn.x1 - 0.007, Wn.y0, ZB - T / 2, { parent: g })
    k.box(w, 0.014, T, frame, cx, Wn.y1 - 0.014, ZB - T / 2, { parent: g })
    for (const [zf, dd] of [
      [ZB - 0.06, 0.05],
      [ZB - T + 0.08, 0.045],
    ] as const) {
      const b = 0.05
      k.box(w, b, dd, frame, cx, Wn.y0, zf, { parent: g })
      k.box(w, b, dd, frame, cx, Wn.y1 - b, zf, { parent: g })
      k.box(b, hh, dd, frame, Wn.x0 + b / 2, Wn.y0, zf, { parent: g })
      k.box(b, hh, dd, frame, Wn.x1 - b / 2, Wn.y0, zf, { parent: g })
      k.box(0.035, hh, dd * 0.8, frame, cx, Wn.y0, zf, { parent: g })
      k.box(w, 0.035, dd * 0.8, frame, cx, Wn.y0 + hh * 0.66, zf, { parent: g })
    }
    k.box(w + 0.16, 0.035, 0.24, k.mat('#cfc3a8', { rough: 0.8 }), cx, Wn.y0 - 0.035, ZB + 0.07, { parent: g })
    k.bake(g)
    k.plane(w - 0.04, hh - 0.04, gl, cx, (Wn.y0 + Wn.y1) / 2, ZB - 0.07)
    k.plane(w - 0.04, hh - 0.04, gl, cx, (Wn.y0 + Wn.y1) / 2, ZB - T + 0.07)
    if (Wn === WIN_K) {
      // на кухне — белая занавесочка на шнурке до половины окна
      const lace = k.mat('#ece6d8', { rough: 1, side: THREE.DoubleSide, transparent: true, opacity: 0.85 })
      taper(k, [[Wn.x0 - 0.04, Wn.y0 + hh * 0.55, ZB + 0.04], [Wn.x1 + 0.04, Wn.y0 + hh * 0.55, ZB + 0.04]], 0.004, k.mat('#3a3028'), { cast: false })
      drape(k, w + 0.06, hh * 0.5, 6, 0.012, lace, cx, Wn.y0 + hh * 0.55, ZB + 0.05)
      continue
    }
    // карниз с медными шарами, занавеси с блямбами, ламбрекен с помпонами
    const top = Wn.y1 + 0.16
    taper(k, [[Wn.x0 - 0.3, top, ZB + 0.08], [Wn.x1 + 0.3, top, ZB + 0.08]], 0.014, brassM)
    for (const s of [-1, 1]) k.ball(0.03, brassM, cx + s * (w / 2 + 0.32), top, ZB + 0.08)
    for (const s of [-1, 1]) {
      const c = drape(k, 0.5, top - 0.02, 5, 0.03, curtM, cx + s * (w / 2 + 0.05), top - 0.01, ZB + 0.1, { gather: 0.22 })
      curtains.push(c)
    }
    drape(k, w + 0.66, 0.26, 9, 0.02, valM, cx, top + 0.02, ZB + 0.12)
    const pg = k.group()
    for (let i = 0; i <= 12; i++) k.ball(0.016, ballM, cx - (w + 0.6) / 2 + (i / 12) * (w + 0.6), top - 0.27, ZB + 0.125, { parent: pg, cast: false })
    k.bake(pg)
  }
  // за окнами — двор
  const yard = new THREE.MeshBasicMaterial({ map: yardTex('day'), fog: false })
  k.plane(OUTR - OUTL + 1.5, 3.9, yard, (OUTL + OUTR) / 2, 1.5, ZO - 2.6, { receive: false })
  const panes = k.mat('#cfd6d4', { rough: 0.3 })
  return { yard, curtains, panes }
}

/** Дверь во двор: наличник, полотно на петлях (открывается внутрь), за ней — свет двора. */
function yardDoor(k: Kit): THREE.Group {
  const g = k.group()
  const jamb = k.mat('#4a3424', { rough: 0.8 })
  const dw = YDOOR.x1 - YDOOR.x0
  const cx = (YDOOR.x0 + YDOOR.x1) / 2
  k.box(0.08, YDOOR.h + 0.08, 0.03, jamb, YDOOR.x0 - 0.04, 0, ZB + 0.015, { parent: g })
  k.box(0.08, YDOOR.h + 0.08, 0.03, jamb, YDOOR.x1 + 0.04, 0, ZB + 0.015, { parent: g })
  k.box(dw + 0.24, 0.09, 0.035, jamb, cx, YDOOR.h, ZB + 0.017, { parent: g })
  k.box(0.02, YDOOR.h, T, jamb, YDOOR.x0 + 0.01, 0, ZB - T / 2, { parent: g })
  k.box(0.02, YDOOR.h, T, jamb, YDOOR.x1 - 0.01, 0, ZB - T / 2, { parent: g })
  k.box(dw, 0.02, T, jamb, cx, YDOOR.h - 0.02, ZB - T / 2, { parent: g })
  k.box(dw, 0.04, T + 0.04, k.mat('#3a2a1e', { rough: 0.8 }), cx, 0, ZB - T / 2, { parent: g })
  k.bake(g)
  // свет двора в проёме
  k.plane(dw + 0.1, YDOOR.h + 0.05, k.glow('#e8e0c8', 1), cx, YDOOR.h / 2, ZO - 0.3)
  const pivot = k.group(YDOOR.x1 - 0.02, 0.01, ZB - 0.03)
  const lw = dw - 0.03
  const lm = k.mat('#5a4030', { rough: 0.75 })
  k.box(lw, YDOOR.h - 0.03, 0.045, lm, -lw / 2, 0, 0, { parent: pivot })
  const pm = k.mat('#4e3626', { rough: 0.75 })
  for (const [py, ph] of [
    [0.14, 0.78],
    [1.06, 0.82],
  ] as const)
    k.box(lw - 0.2, ph, 0.012, pm, -lw / 2, py, 0.027, { parent: pivot })
  k.ball(0.024, k.mat('#2a2622', { rough: 0.5, metal: 0.6 }), -lw + 0.08, 1.0, 0.05, { parent: pivot })
  k.box(0.05, 0.18, 0.04, k.mat('#2a2622', { rough: 0.5, metal: 0.6 }), -lw + 0.08, 1.06, 0.04, { parent: pivot })
  return pivot
}

/** Наличники и порог дверей в перегородках; на кухонной — портьера. */
function innerDoors(k: Kit): void {
  const g = k.group()
  const paint = k.mat('#3e2a1c', { rough: 0.7 })
  for (const [x, D] of [
    [XK, KDOOR],
    [XS, BDOOR],
  ] as const) {
    const zc = (D.z0 + D.z1) / 2
    const dw = D.z1 - D.z0
    for (const s of [-1, 1]) {
      const xx = x + s * (TI / 2 + 0.015)
      k.box(0.03, D.h + 0.08, 0.08, paint, xx, 0, D.z0 - 0.04, { parent: g })
      k.box(0.03, D.h + 0.08, 0.08, paint, xx, 0, D.z1 + 0.04, { parent: g })
      k.box(0.035, 0.1, dw + 0.24, paint, xx + s * 0.002, D.h, zc, { parent: g })
    }
    const rev = k.mat('#b8aa90', { rough: 0.9 })
    k.box(TI, D.h, 0.02, rev, x, 0, D.z0 + 0.01, { parent: g })
    k.box(TI, D.h, 0.02, rev, x, 0, D.z1 - 0.01, { parent: g })
    k.box(TI, 0.02, dw, rev, x, D.h - 0.02, zc, { parent: g })
    k.box(TI + 0.02, 0.02, dw, k.mat('#2e1e14', { rough: 0.8 }), x, 0, zc, { parent: g })
  }
  k.bake(g)
  // портьера в кухонной двери — подхвачена шнуром
  const port = rep(k, curtainTex('c'), 1.3, 4.2, { rough: 1 })
  port.side = THREE.DoubleSide
  taper(k, [[KB + 0.03, KDOOR.h + 0.05, KDOOR.z0 - 0.1], [KB + 0.03, KDOOR.h + 0.05, KDOOR.z1 + 0.1]], 0.012, k.mat('#b08a46', { rough: 0.35, metal: 0.8 }))
  drape(k, 0.32, KDOOR.h, 4, 0.025, port, KB + 0.05, KDOOR.h + 0.03, KDOOR.z0 + 0.06, { ry: 90, gather: 0.3 })
}

// ───────────── мебель комнаты с попугаем ─────────────

/** Пианино: корпус, клавиатура, подсвечники-бра, пюпитр; на крышке — фотография и безделушки. */
function piano(k: Kit): void {
  const g = k.group(PIANO.x, 0, ZB + 0.02)
  const wood = k.mat('#2a160e', { rough: 0.32 })
  const woodL = k.mat('#3a2014', { rough: 0.35 })
  const { w, d, h } = PIANO
  k.box(w, h, d * 0.62, wood, 0, 0.06, d * 0.31, { parent: g })
  k.box(w + 0.04, 0.04, d * 0.66, woodL, 0, h + 0.06, d * 0.32, { parent: g })
  // клавиатурная полка
  k.box(w, 0.1, d - d * 0.62 + 0.04, wood, 0, 0.66, d * 0.62 + (d * 0.38) / 2 - 0.02, { parent: g })
  const keys = canvasTex('bour-keys', 512, 64, (ctx, cw, ch) => {
    ctx.fillStyle = '#f0ead8'
    ctx.fillRect(0, 0, cw, ch)
    const n = 52
    for (let i = 0; i <= n; i++) {
      ctx.fillStyle = '#7a705e'
      ctx.fillRect((i / n) * cw, 0, 1, ch)
    }
    for (let i = 0; i < n; i++) {
      const m = i % 7
      if (m === 2 || m === 6) continue
      ctx.fillStyle = '#16120e'
      ctx.fillRect(((i + 0.65) / n) * cw, 0, (0.7 / n) * cw, ch * 0.6)
    }
  })
  k.plane(w - 0.1, d * 0.3, pic(k, keys, 0.4), 0, 0.762, d * 0.62 + d * 0.15, { parent: g, rx: -90 })
  // крышка клавиатуры поднята, пюпитр, панели
  k.box(w - 0.08, 0.2, 0.02, woodL, 0, 0.8, d * 0.62 - 0.01, { parent: g, rx: -12 })
  k.box(w * 0.6, 0.26, 0.015, woodL, 0, 0.95, d * 0.62 - 0.02, { parent: g, rx: -14 })
  for (const s of [-1, 1]) k.box(w * 0.36, 0.42, 0.012, woodL, s * w * 0.22, 0.98, d * 0.62 + 0.002, { parent: g })
  // ножки-кронштейны и педали
  for (const s of [-1, 1]) {
    k.box(0.07, 0.62, 0.07, wood, s * (w / 2 - 0.06), 0.04, d - 0.06, { parent: g })
    k.box(0.08, 0.06, 0.08, woodL, s * (w / 2 - 0.06), 0.62, d - 0.06, { parent: g })
  }
  const brass = k.mat('#c49a46', { rough: 0.3, metal: 0.85 })
  for (const dx of [-0.08, 0, 0.08]) k.box(0.03, 0.012, 0.09, brass, dx, 0.04, d * 0.62 + 0.04, { parent: g })
  // бра со свечами
  for (const s of [-1, 1]) {
    taper(k, [[s * (w / 2 - 0.1), 1.12, d * 0.62], [s * (w / 2 - 0.05), 1.06, d * 0.62 + 0.12], [s * (w / 2 - 0.06), 1.1, d * 0.62 + 0.2]], 0.008, brass, { parent: g })
    k.cyl(0.025, 0.018, 0.02, brass, s * (w / 2 - 0.06), 1.1, d * 0.62 + 0.2, { parent: g })
    k.cyl(0.01, 0.01, 0.14, k.mat('#efe6d0', { rough: 0.6 }), s * (w / 2 - 0.06), 1.12, d * 0.62 + 0.2, { parent: g })
  }
  // на крышке: дорожка с бахромой, фотография в рамке, две фарфоровые фигурки, ваза
  const top = h + 0.1
  k.box(w * 0.8, 0.004, d * 0.5, rep(k, cloth('#c8b898', 'bour-runner2'), 2, 1, { rough: 1 }), 0, top, d * 0.32, { parent: g, cast: false })
  const ph = k.group(-0.42, top, d * 0.28, { parent: g, rx: -8 })
  k.box(0.17, 0.22, 0.015, k.mat('#6a4a2a', { rough: 0.4, metal: 0.3 }), 0, 0, 0, { parent: ph })
  k.plane(0.13, 0.17, pic(k, photoTex(), 0.6), 0, 0.11, 0.009, { parent: ph })
  const porc = k.mat('#ece6dc', { rough: 0.25 })
  for (const [x, c] of [
    [0.05, '#5a7a9a'],
    [0.28, '#9a5a6a'],
  ] as const) {
    k.cyl(0.025, 0.035, 0.012, porc, x, top, d * 0.3, { parent: g })
    k.cyl(0.02, 0.032, 0.11, k.mat(c, { rough: 0.3 }), x, top + 0.012, d * 0.3, { parent: g })
    k.ball(0.022, porc, x, top + 0.14, d * 0.3, { parent: g })
  }
  k.lathe(
    [
      [0.001, 0],
      [0.04, 0],
      [0.06, 0.06],
      [0.04, 0.16],
      [0.028, 0.2],
      [0.034, 0.22],
    ],
    k.mat('#3a5a4a', { rough: 0.2 }),
    0.55,
    top,
    d * 0.3,
    { parent: g },
  )
  for (let i = 0; i < 5; i++) taper(k, [[0.55, top + 0.2, d * 0.3], [0.55 + Math.cos(i * 1.3) * 0.08, top + 0.36 + i * 0.02, d * 0.3 + Math.sin(i * 1.3) * 0.05]], 0.003, k.mat('#6a5a3a', { rough: 1 }), { parent: g, cast: false })
  k.bake(g)
  // табурет-винт
  const st = k.group(PIANO.x, 0, ZB + 0.98)
  k.cyl(0.17, 0.17, 0.05, k.mat('#3a1a12', { rough: 0.8 }), 0, 0.48, 0, { parent: st, seg: 20 })
  k.cyl(0.03, 0.03, 0.42, wood, 0, 0.06, 0, { parent: st })
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + 0.4
    taper(k, [[0, 0.1, 0], [Math.cos(a) * 0.18, 0.02, Math.sin(a) * 0.18]], 0.018, wood, { parent: st })
  }
  k.bake(st)
}

/** «Остров мертвых» над пианино: рама фантази тёмно-зелёного дуба, стекло без одного угла. */
function isle(k: Kit): void {
  const { x, y, w, h, f } = ISLE
  const z = ZB + 0.012
  const g = k.group(x, y, z)
  const fm = rep(k, frameTex(), 1, 1, { rough: 0.25 })
  // профиль рамы: четыре бруска со скошенным внутренним краем
  const W = w + f * 2
  const Hh = h + f * 2
  k.box(W, f, 0.05, fm, 0, h / 2, 0.025, { parent: g })
  k.box(W, f, 0.05, fm, 0, -h / 2 - f, 0.025, { parent: g })
  k.box(f, h, 0.05, fm, -w / 2 - f / 2, -h / 2, 0.025, { parent: g })
  k.box(f, h, 0.05, fm, w / 2 + f / 2, -h / 2, 0.025, { parent: g })
  // резные «фантази»: завитки по углам и гребень наверху
  const carve = k.mat('#2c4a34', { rough: 0.3 })
  for (const [sx, sy] of [
    [-1, 1],
    [1, 1],
    [-1, -1],
    [1, -1],
  ])
    ring(0.05, 0.012, carve, g, sx * (W / 2 - 0.03), sy * (Hh / 2 - 0.03), 0.055, [0, 0, 0], Math.PI * 1.5)
  k.extrude(
    [
      [-0.2, 0],
      [0.2, 0],
      [0.12, 0.05],
      [0.04, 0.12],
      [0, 0.15],
      [-0.04, 0.12],
      [-0.12, 0.05],
    ],
    0.035,
    carve,
    0,
    Hh / 2 - 0.01,
    0.045,
    { parent: g },
  )
  // картина
  k.plane(w, h, pic(k, isleTex(), 0.8), 0, 0, 0.012, { parent: g })
  // стекло без правого верхнего угла (зубчатый скол)
  const gl = k.mat('#dfe8e4', { rough: 0.35, metal: 0, transparent: true, opacity: 0.12 })
  const shape = new THREE.Shape()
  shape.moveTo(-w / 2, -h / 2)
  shape.lineTo(w / 2, -h / 2)
  shape.lineTo(w / 2, h * 0.18)
  shape.lineTo(w * 0.38, h * 0.26)
  shape.lineTo(w * 0.33, h * 0.24)
  shape.lineTo(w * 0.26, h * 0.38)
  shape.lineTo(w * 0.22, h * 0.36)
  shape.lineTo(w * 0.17, h / 2)
  shape.lineTo(-w / 2, h / 2)
  shape.closePath()
  const sg = new THREE.ShapeGeometry(shape)
  const sm = new THREE.Mesh(sg, gl)
  sm.position.set(0, 0, 0.022)
  sm.receiveShadow = false
  g.add(sm)
  // блик на стекле
  k.plane(w * 0.42, h * 0.035, k.mat('#ffffff', { rough: 0.1, transparent: true, opacity: 0.05 }), -w * 0.16, -h * 0.22, 0.024, { parent: g, rz: 24 })
  // мухи сидят и на раме у угла
  const fly = k.mat('#0e0e0a', { rough: 0.6 })
  const fg = k.group(0, 0, 0, { parent: g })
  for (let i = 0; i < 26; i++) {
    const a = (i * 0.618) % 1
    const b = ((i * 0.37) % 1) * 0.5
    k.ball(0.0035, fly, w / 2 + f * (0.1 + a * 0.85) - b * 0.2, h / 2 + f * (0.1 + ((i * 0.29) % 1) * 0.85) - b * 0.25, 0.051, { parent: fg, cast: false, scale: [1, 1, 0.4], seg: 5 })
  }
  k.bake(fg)
  // шнур на гвозде
  taper(k, [[x - w * 0.3, y + Hh / 2 - 0.05, z + 0.02], [x, y + Hh / 2 + 0.22, z + 0.006], [x + w * 0.3, y + Hh / 2 - 0.05, z + 0.02]], 0.003, k.mat('#2a2018'), { cast: false })
  k.ball(0.008, k.mat('#8a8070', { metal: 0.6, rough: 0.4 }), x, y + Hh / 2 + 0.22, z + 0.008)
}

/** Буфет, диванчик в уголке, фотографии над ним, фикус в кадке. */
function salonFurniture(k: Kit): void {
  const g = k.group()
  const wood = k.mat('#3a2014', { rough: 0.45 })
  const woodL = k.mat('#4a2a1a', { rough: 0.45 })
  // буфет: нижняя тумба, полки со стёклами, верх с карнизом
  {
    const { x0, x1, z0, z1, h } = SIDEB
    const cx = (x0 + x1) / 2
    const cz = (z0 + z1) / 2
    const dz = z1 - z0
    k.box(x1 - x0, 0.85, dz, wood, cx, 0, cz, { parent: g })
    k.box(x1 - x0 + 0.04, 0.035, dz + 0.04, woodL, cx, 0.85, cz, { parent: g })
    k.box((x1 - x0) * 0.75, h - 1.2, dz, wood, x0 + (x1 - x0) * 0.375, 1.2, cz, { parent: g })
    k.box((x1 - x0) * 0.82, 0.08, dz + 0.06, woodL, x0 + (x1 - x0) * 0.41, h, cz, { parent: g })
    for (const zz of [z0 + dz * 0.25, z1 - dz * 0.25]) k.box(0.012, 0.6, dz * 0.42, woodL, x1 + 0.004, 0.14, zz, { parent: g })
    for (const zz of [z0 + dz * 0.26, z1 - dz * 0.26]) k.plane(dz * 0.4, h - 1.35, glass(k, '#c8d4d0', 0.25), x0 + (x1 - x0) * 0.75 + 0.005, 1.28 + (h - 1.35) / 2, zz, { parent: g, ry: 90 })
    // посуда за стеклом
    const china = k.mat('#ece6da', { rough: 0.3 })
    for (const yy of [1.3, 1.62]) for (let i = 0; i < 4; i++) k.cyl(0.04, 0.03, 0.08, china, x0 + 0.2, yy, z0 + 0.15 + i * 0.22, { parent: g })
    for (const zz of [z0 + 0.12, z0 + 0.4]) k.lathe([[0.001, 0], [0.05, 0], [0.06, 0.2], [0.03, 0.26], [0.035, 0.3]], k.mat('#5a7a6a', { rough: 0.2 }), x0 + 0.24, 0.885, zz, { parent: g })
  }
  // диванчик в уголке: валики, спинка, сиденье — тёмный плюш
  {
    const { x0, x1, z0, z1 } = COUCH
    const cx = (x0 + x1) / 2
    const plush = k.mat('#4a2a22', { rough: 0.95 })
    k.box(x1 - x0, 0.24, z1 - z0, wood, cx, 0.08, (z0 + z1) / 2, { parent: g })
    soft(k, x1 - x0 - 0.06, 0.14, z1 - z0 - 0.2, 0.05, plush, cx + 0.02, 0.32, (z0 + z1) / 2, g)
    k.box(0.14, 0.62, z1 - z0, plush, x0 + 0.08, 0.3, (z0 + z1) / 2, { parent: g })
    for (const zz of [z0 + 0.08, z1 - 0.08]) k.cyl(0.11, 0.11, x1 - x0 - 0.12, plush, cx + 0.04, 0.48, zz, { parent: g, rz: 90 })
    for (const zz of [z0 + 0.05, z1 - 0.05]) for (const xx of [x0 + 0.06, x1 - 0.06]) k.box(0.05, 0.1, 0.05, wood, xx, 0, zz, { parent: g })
  }
  // этажерка у окна с книгами и гипсовым бюстиком
  {
    const ex = -3.1
    const ez = -1.95 + 0.0
    void ez
    const sx = WIN_1.x0 - 0.3
    const sz = ZB + 0.22
    for (const s of [-1, 1]) for (const t of [-1, 1]) k.box(0.025, 1.3, 0.025, wood, sx + s * 0.2, 0, sz + t * 0.13, { parent: g })
    for (const yy of [0.2, 0.6, 1.0, 1.3]) k.box(0.44, 0.02, 0.3, woodL, sx, yy, sz, { parent: g })
    const cols = ['#5a2a1e', '#2e3a4a', '#4a4a2a', '#6a5a3a', '#3a2a2a']
    for (let i = 0; i < 9; i++) k.box(0.035, 0.18 + (i % 3) * 0.03, 0.2, k.mat(cols[i % cols.length], { rough: 0.8 }), sx - 0.18 + i * 0.042, 0.62, sz, { parent: g })
    k.ball(0.06, k.mat('#e6dfd0', { rough: 0.9 }), sx, 1.4, sz)
    k.box(0.08, 0.08, 0.08, k.mat('#e6dfd0', { rough: 0.9 }), sx, 1.32, sz, { parent: g })
    void ex
  }
  k.bake(g)
  // фотографии в овальных рамках над диванчиком
  for (const [z, y, s] of [
    [-0.45, 1.55, 1],
    [0.25, 1.6, 0.85],
    [-0.1, 1.95, 0.7],
  ] as const) {
    const fg = k.group(KB + 0.012, y, z, { ry: 90 })
    k.ball(0.12 * s, k.mat('#2a1a10', { rough: 0.4 }), 0, 0, 0, { parent: fg, scale: [0.8, 1, 0.08] })
    k.ball(0.1 * s, pic(k, photoTex(), 0.7), 0, 0, 0.008, { parent: fg, scale: [0.78, 1, 0.05] })
  }
  // фикус в деревянной кадке
  const fx = k.group(FICUS[0], 0, FICUS[1])
  const tub = k.mat('#5a3a22', { rough: 0.85 })
  k.cyl(0.2, 0.16, 0.36, tub, 0, 0, 0, { parent: fx, seg: 14 })
  for (const yy of [0.06, 0.28]) ring(0.18 + yy * 0.12, 0.008, k.mat('#2a2622', { metal: 0.5, rough: 0.5 }), fx, 0, yy, 0, [90, 0, 0])
  k.cyl(0.18, 0.18, 0.02, k.mat('#2a2018', { rough: 1 }), 0, 0.34, 0, { parent: fx })
  const leaf = k.mat('#3a4a30', { rough: 0.55 })
  taper(k, [[0, 0.34, 0], [0.02, 0.9, 0.01], [-0.02, 1.5, 0]], (t) => 0.016 * (1 - t * 0.6), k.mat('#4a3a24', { rough: 0.9 }), { parent: fx })
  for (let i = 0; i < 16; i++) {
    const a = i * 2.39
    const y = 0.6 + i * 0.058
    const r = 0.16 + (i % 3) * 0.03
    const lf = k.ball(0.07, leaf, Math.cos(a) * r, y, Math.sin(a) * r, { parent: fx, scale: [1, 0.22, 0.48] })
    lf.rotation.set(0.3, -a, 0.4)
  }
  k.bake(fx)
}

/** Большой овальный стол под плюшевой скатертью и стулья вокруг (за ним соберутся гости гл. XIV и XIX). */
function salonTable(k: Kit): void {
  const g = k.group(TABLE.x, 0, TABLE.z)
  const wood = k.mat('#3a2014', { rough: 0.45 })
  const plush = rep(k, plushTex(), 1, 1, { rough: 0.95 })
  // скатерть: овальная столешница + свисающий край
  const top = k.group(0, TABLE.h, 0, { parent: g })
  top.scale.set(TABLE.rx, 1, TABLE.rz)
  k.cyl(1, 1, 0.04, wood, 0, -0.04, 0, { parent: top, seg: 40 })
  k.cyl(1.04, 1.04, 0.006, plush, 0, 0.0, 0, { parent: top, seg: 40 })
  const skirt = new THREE.CylinderGeometry(1.06, 1.12, 0.26, 40, 1, true)
  skirt.translate(0, -0.13, 0)
  add(skirt, k.mat('#5a2a22', { rough: 0.95, side: THREE.DoubleSide }), top, 0, 0.004, 0)
  // кисти по краю
  const tas = k.mat('#c8a050', { rough: 0.7 })
  const tg = k.group(0, TABLE.h - 0.27, 0, { parent: g })
  for (let i = 0; i < 28; i++) {
    const a = (i / 28) * Math.PI * 2
    k.cyl(0.004, 0.012, 0.05, tas, Math.cos(a) * TABLE.rx * 1.12, -0.05, Math.sin(a) * TABLE.rz * 1.12, { parent: tg, cast: false, seg: 5 })
  }
  // ножка-тумба на лапах
  k.cyl(0.07, 0.1, TABLE.h - 0.2, wood, 0, 0.12, 0, { parent: g })
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4
    taper(k, [[0, 0.16, 0], [Math.cos(a) * 0.28, 0.05, Math.sin(a) * 0.2], [Math.cos(a) * 0.38, 0.02, Math.sin(a) * 0.28]], (t) => 0.035 * (1 - t * 0.5), wood, { parent: g })
  }
  k.bake(g)
  // стулья: два за дальним краем, два у ближнего, по одному с торцов
  const seats: [number, number, number][] = [
    [-1.05, -1.49, 0],
    [-0.05, -1.49, 0],
    [-1.05, 0.1, 180],
    [-0.05, 0.1, 180],
    [-1.72, -0.7, 90],
    [0.62, -0.7, -90],
  ]
  for (const [x, z, ry] of seats) viennaChair(k, x, z, ry)
}

/** Венский стул (лицом к +Z при повороте 0). */
function viennaChair(k: Kit, x: number, z: number, ry: number, parent?: THREE.Object3D): THREE.Group {
  const g = k.group(x, 0, z, { ry, parent })
  const wood = k.mat('#2e1a10', { rough: 0.45 })
  ring(0.2, 0.018, wood, g, 0, 0.445, 0, [90, 0, 0])
  k.cyl(0.198, 0.198, 0.014, k.mat('#5a3a26', { rough: 0.8 }), 0, 0.436, 0, { parent: g, seg: 24 })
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
    { parent: g, seg: 70 },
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
    { parent: g, seg: 36 },
  )
  k.bake(g)
  return g
}

interface LampRig {
  flame: THREE.Group
  glow: THREE.Sprite
  spot: THREE.SpotLight
  point: THREE.PointLight
  shade: THREE.MeshStandardMaterial
}

/** Висячая лампа над столом: розетка, цепи, медный резервуар, абажур с бахромой (горит вечером). */
function hangingLamp(k: Kit): LampRig {
  const [lx, ly, lz] = LAMP
  const iron = k.mat('#2a2622', { rough: 0.55, metal: 0.55 })
  const brass = k.mat('#b08c48', { rough: 0.55, metal: 0.7 })
  const body = k.group(lx, 0, lz)
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2
    k.tube(
      [
        [0, H - 0.04, 0],
        [Math.cos(a) * 0.06, ly + 0.5, Math.sin(a) * 0.06],
        [Math.cos(a) * 0.16, ly + 0.02, Math.sin(a) * 0.16],
      ],
      0.004,
      iron,
      { parent: body },
    )
  }
  k.lathe(
    [
      [0.001, -0.16],
      [0.04, -0.15],
      [0.08, -0.1],
      [0.082, -0.05],
      [0.04, -0.02],
      [0.001, -0.02],
    ],
    brass,
    0,
    ly,
    0,
    { parent: body },
  )
  const shade = new THREE.MeshStandardMaterial({ color: '#d8b888', emissive: new THREE.Color('#ffc078'), emissiveIntensity: 0, roughness: 0.6, side: THREE.DoubleSide })
  k.lathe(
    [
      [0.05, 0.25],
      [0.1, 0.23],
      [0.2, 0.14],
      [0.27, 0.05],
      [0.28, 0.02],
    ],
    shade,
    0,
    ly,
    0,
    { parent: body },
  )
  const fr = k.group(0, ly + 0.02, 0, { parent: body })
  const frM = k.mat('#c8a060', { rough: 0.8 })
  for (let i = 0; i < 36; i++) {
    const a = (i / 36) * Math.PI * 2
    k.box(0.006, 0.07, 0.006, frM, Math.cos(a) * 0.278, -0.07, Math.sin(a) * 0.278, { parent: fr, cast: false })
  }
  k.bake(fr)
  k.cyl(0.02, 0.026, 0.2, k.mat('#eef3f0', { rough: 0.08, transparent: true, opacity: 0.3 }), 0, ly, 0, { parent: body, cast: false })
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
  const glow = halo('#ffc87a', 0.7, 0.6, body, [0, ly + 0.03, 0])
  const pl = point(k, [lx, ly + 0.15, lz], '#ffb35e', 2.4, 7, 1.5)
  const spot = new THREE.SpotLight(new THREE.Color('#ffb768'), 16, 7, 1.2, 0.75, 1.5)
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

// ───────────── попугай и башенная клетка ─────────────

interface CageRig {
  door: THREE.Group
  perchY: number
}

/** «Башенная клетка»: латунный поддон, частые прутья, купол-маковка с кольцом; подставка-колонна на треноге. */
function cage(k: Kit): CageRig {
  const { x, z, stand, r, h } = CAGE
  const g = k.group(x, 0, z)
  const wood = k.mat('#2e1a10', { rough: 0.45 })
  const brass = k.mat('#c49a46', { rough: 0.32, metal: 0.85 })
  // подставка
  k.cyl(0.035, 0.045, stand - 0.06, wood, 0, 0.08, 0, { parent: g })
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2
    taper(k, [[0, 0.16, 0], [Math.cos(a) * 0.18, 0.06, Math.sin(a) * 0.18], [Math.cos(a) * 0.26, 0.015, Math.sin(a) * 0.26]], (t) => 0.025 * (1 - t * 0.5), wood, { parent: g })
  }
  k.cyl(0.24, 0.22, 0.04, wood, 0, stand - 0.02, 0, { parent: g, seg: 24 })
  // поддон
  const y0 = stand + 0.02
  k.cyl(r + 0.02, r + 0.03, 0.06, brass, 0, y0, 0, { parent: g, seg: 28 })
  ring(r + 0.02, 0.008, brass, g, 0, y0 + 0.06, 0, [90, 0, 0])
  // прутья цилиндра и купол
  const bar = k.mat('#b8964a', { rough: 0.35, metal: 0.8 })
  const n = 28
  const top = y0 + 0.06 + h
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2
    if (i === 1 || i === 2) continue // дверца
    const bx = Math.cos(a) * r
    const bz = Math.sin(a) * r
    taper(
      k,
      [
        [bx, y0 + 0.06, bz],
        [bx, top, bz],
        [bx * 0.85, top + 0.09, bz * 0.85],
        [bx * 0.5, top + 0.17, bz * 0.5],
        [0, top + 0.21, 0],
      ],
      0.0028,
      bar,
      { parent: g, sides: 5, seg: 16, cast: false },
    )
  }
  for (const yy of [y0 + 0.2, y0 + 0.06 + h * 0.62, top]) ring(r, 0.004, brass, g, 0, yy, 0, [90, 0, 0], Math.PI * 2, false)
  // маковка и кольцо
  k.ball(0.03, brass, 0, top + 0.22, 0, { parent: g })
  ring(0.035, 0.006, brass, g, 0, top + 0.28, 0, [0, 0, 0])
  k.bake(g)
  // кормушка и поилка
  const cup = k.mat('#ece6da', { rough: 0.3 })
  k.cyl(0.035, 0.028, 0.035, cup, x - r * 0.62, y0 + 0.22, z + r * 0.45)
  k.cyl(0.033, 0.033, 0.006, k.mat('#8a6a3a', { rough: 1 }), x - r * 0.62, y0 + 0.252, z + r * 0.45)
  k.cyl(0.035, 0.028, 0.035, cup, x + r * 0.62, y0 + 0.22, z + r * 0.45)
  // жердочки
  const perchY = y0 + 0.06 + h * 0.42
  k.cyl(0.008, 0.008, r * 1.96, k.mat('#6a4a2a', { rough: 0.8 }), x, perchY, z, { rz: 90 })
  k.cyl(0.006, 0.006, r * 1.6, k.mat('#6a4a2a', { rough: 0.8 }), x, y0 + 0.19, z - 0.04, { rz: 90 })
  // дверца (распахнута у Полесова — как образец «неправильного устройства»)
  const door = k.group(x + Math.cos(0.17) * r, y0 + 0.08, z + Math.sin(0.17) * r)
  for (let i = 0; i < 4; i++) k.cyl(0.0025, 0.0025, 0.2, bar, 0, 0, i * 0.028, { parent: door, cast: false })
  k.box(0.004, 0.004, 0.09, bar, 0, 0.2, 0.042, { parent: door, cast: false })
  k.box(0.004, 0.004, 0.09, bar, 0, 0.0, 0.042, { parent: door, cast: false })
  door.rotation.y = -0.2
  // шелуха на ковре и на поддоне
  const husk = k.mat('#2a2420', { rough: 0.9 })
  const hg = k.group()
  for (let i = 0; i < 70; i++) {
    const a = i * 2.39996
    const rr = 0.06 + ((i * 0.618) % 1) * 0.36
    const hx = x + Math.cos(a) * rr
    const hz = z + Math.sin(a) * rr * 0.9 + 0.06
    k.box(0.009, 0.002, 0.005, husk, hx, 0.008, hz, { parent: hg, cast: false, ry: a * 57 })
  }
  for (let i = 0; i < 20; i++) {
    const a = i * 2.39996
    k.box(0.008, 0.002, 0.004, husk, x + Math.cos(a) * r * 0.8, y0 + 0.062, z + Math.sin(a) * r * 0.8, { parent: hg, cast: false, ry: a * 57 })
  }
  k.bake(hg)
  return { door, perchY }
}

interface ParrotRig {
  root: THREE.Group
  body: THREE.Group
  head: THREE.Group
  beakLow: THREE.Object3D
  crest: THREE.Group
  legL: THREE.Group
  legR: THREE.Group
  wingL: THREE.Object3D
  wingR: THREE.Object3D
}

/**
 * «Непорочно белый попугай в красных подштанниках»: точёная деревянная птица под белой краской (как куколки),
 * хохолок, крючковатый клюв, на ляжках — красные «подштанники». Корень — на жердочке, у лап.
 */
function parrot(k: Kit, perchY: number): ParrotRig {
  const white = k.mat('#f2efe8', { rough: 0.38 })
  const red = k.mat(RED, { rough: 0.5 })
  const beakM = k.mat('#3a3a38', { rough: 0.35 })
  const dark = k.mat('#141210', { rough: 0.3 })
  const root = k.group(CAGE.x, perchY + 0.008, CAGE.z)
  root.rotation.y = 0.35
  const body = k.group(0, 0.017, 0, { parent: root })
  const torso = k.ball(0.05, white, 0, 0.05, 0, { parent: body, scale: [0.9, 1.25, 0.95] })
  torso.rotation.x = 0.25
  // хвост
  const tail = k.ball(0.04, white, 0, -0.02, -0.04, { parent: body, scale: [0.6, 1.6, 0.25] })
  tail.rotation.x = -0.5
  // крылья
  const wingL = k.ball(0.042, white, 0.042, 0.04, -0.01, { parent: body, scale: [0.35, 1.3, 0.85] })
  wingL.rotation.set(0.35, 0, 0.1)
  const wingR = k.ball(0.042, white, -0.042, 0.04, -0.01, { parent: body, scale: [0.35, 1.3, 0.85] })
  wingR.rotation.set(0.35, 0, -0.1)
  // голова: шар, хохолок, клюв, глаза
  const head = k.group(0, 0.115, 0.012, { parent: body })
  k.ball(0.036, white, 0, 0, 0, { parent: head })
  const crest = k.group(0, 0.03, -0.006, { parent: head })
  for (let i = 0; i < 5; i++) {
    const c = k.cyl(0.001, 0.011, 0.055 - Math.abs(i - 2) * 0.008, white, (i - 2) * 0.008, 0, 0, { parent: crest, seg: 6 })
    c.rotation.set(-0.5 - i * 0.05, 0, (i - 2) * 0.22)
  }
  const beakUp = new THREE.Mesh(new THREE.TorusGeometry(0.016, 0.009, 6, 10, Math.PI * 0.9), beakM)
  beakUp.position.set(0, -0.006, 0.03)
  beakUp.rotation.set(0, Math.PI / 2, -0.2)
  beakUp.castShadow = true
  head.add(beakUp)
  const beakLow = k.ball(0.011, beakM, 0, -0.018, 0.028, { parent: head, scale: [0.8, 0.6, 1] })
  for (const s of [-1, 1]) k.ball(0.0055, dark, s * 0.03, 0.006, 0.014, { parent: head })
  // ноги в «подштанниках»
  const leg = (s: 1 | -1) => {
    const lg = k.group(s * 0.022, 0.035, 0.01, { parent: body })
    k.ball(0.02, red, 0, -0.008, 0, { parent: lg, scale: [0.9, 1.25, 0.9] })
    k.cyl(0.005, 0.005, 0.03, beakM, 0, -0.05, 0.004, { parent: lg })
    for (const a of [-0.5, 0, 0.5]) k.box(0.004, 0.004, 0.018, beakM, Math.sin(a) * 0.006, -0.052, 0.01, { parent: lg, ry: a * 57 })
    return lg
  }
  const legL = leg(1)
  const legR = leg(-1)
  return { root, body, head, beakLow, crest, legL, legR, wingL, wingR }
}

// ───────────── спальня ─────────────

/** Кровать: точёные стойки, перина, подушки горкой под кружевной накидкой, покрывало. */
function bed(k: Kit): void {
  const g = k.group()
  const wood = k.mat('#3a2014', { rough: 0.45 })
  const { x0, x1, z0, z1, top } = BED
  const cx = (x0 + x1) / 2
  // спинки: высокая у изголовья, низкая в ногах
  for (const [zz, hh] of [
    [z0 + 0.04, 1.25],
    [z1 - 0.04, 0.64],
  ] as const) {
    for (const xx of [x0 + 0.04, x1 - 0.04]) {
      k.cyl(0.035, 0.04, hh, wood, xx, 0, zz, { parent: g })
      k.ball(0.05, wood, xx, hh + 0.03, zz, { parent: g })
    }
    k.box(x1 - x0 - 0.08, hh * 0.55, 0.04, wood, cx, hh * 0.4, zz, { parent: g })
    k.box(x1 - x0 - 0.08, 0.05, 0.06, wood, cx, hh - 0.04, zz, { parent: g })
  }
  k.box(0.05, 0.16, z1 - z0 - 0.1, wood, x0 + 0.04, 0.26, (z0 + z1) / 2, { parent: g })
  k.box(0.05, 0.16, z1 - z0 - 0.1, wood, x1 - 0.04, 0.26, (z0 + z1) / 2, { parent: g })
  // перина и покрывало
  const quilt = rep(k, cloth('#7a4a3a', 'bour-quilt'), 3, 3, { rough: 1 })
  soft(k, x1 - x0 - 0.06, 0.2, z1 - z0 - 0.1, 0.07, k.mat('#e8e0cc', { rough: 1 }), cx, 0.38, (z0 + z1) / 2, g)
  soft(k, x1 - x0 + 0.04, 0.05, z1 - z0 - 0.4, 0.025, quilt, cx, top - 0.02, (z0 + z1) / 2 + 0.15, g)
  drape(k, z1 - z0 - 0.4, 0.3, 5, 0.012, quilt, x0 - 0.02, top + 0.02, (z0 + z1) / 2 + 0.15, { parent: g, ry: -90 })
  // подушки горкой
  const pil = k.mat('#f0e8d8', { rough: 1 })
  for (let i = 0; i < 3; i++) soft(k, (x1 - x0) * (0.86 - i * 0.16), 0.16, 0.3 - i * 0.04, 0.07, pil, cx, top + i * 0.13, z0 + 0.25 + i * 0.03, g)
  k.box((x1 - x0) * 0.5, 0.004, 0.24, k.mat('#ffffff', { rough: 1, transparent: true, opacity: 0.6 }), cx, top + 0.42, z0 + 0.3, { parent: g, cast: false })
  k.bake(g)
  // образок над кроватью — Ченстоховская Богоматерь в киоте с лампадкой
  const ik = k.group(X1 - 0.012, 1.85, (z0 + z1) / 2 - 0.35, { ry: -90 })
  k.box(0.32, 0.4, 0.04, k.mat('#5a3a1a', { rough: 0.5 }), 0, -0.2, 0.02, { parent: ik })
  const icon = canvasTex('bour-icon', 96, 120, (ctx, w, h) => {
    ctx.fillStyle = '#b8902e'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#2a3048'
    ctx.beginPath()
    ctx.moveTo(w * 0.2, h)
    ctx.quadraticCurveTo(w * 0.2, h * 0.3, w * 0.5, h * 0.24)
    ctx.quadraticCurveTo(w * 0.8, h * 0.3, w * 0.8, h)
    ctx.fill()
    ctx.fillStyle = '#6a4a30'
    ctx.beginPath()
    ctx.arc(w * 0.5, h * 0.32, w * 0.11, 0, 7)
    ctx.fill()
    ctx.strokeStyle = '#e8c868'
    ctx.lineWidth = 3
    ctx.beginPath()
    ctx.arc(w * 0.5, h * 0.32, w * 0.2, 0, 7)
    ctx.stroke()
  })
  k.plane(0.26, 0.33, pic(k, icon, 0.5, 0.2), 0, 0, 0.043, { parent: ik })
  k.cyl(0.025, 0.018, 0.04, k.mat(RED, { rough: 0.3, transparent: true, opacity: 0.85 }), 0, -0.28, 0.08, { parent: ik })
}

/** Восьмиугольный столик под скатертью ришелье, с ящиком для карт. */
function table8(k: Kit): { drawer: THREE.Group; top: THREE.Group } {
  const g = k.group(T8.x, 0, T8.z)
  const wood = k.mat('#3a2014', { rough: 0.45 })
  const top = k.group(0, T8.h, 0, { parent: g })
  const oct = new THREE.CylinderGeometry(T8.r, T8.r, 0.035, 8)
  oct.translate(0, -0.035, 0)
  add(oct, wood, top, 0, 0, 0, [0, 22.5, 0])
  // скатерть ришелье: плоская середина + свисающие углы
  const cl = pic(k, richelieuTex(), 1)
  add(new THREE.CylinderGeometry(T8.r + 0.03, T8.r + 0.03, 0.004, 8), cl, top, 0, 0.002, 0, [0, 22.5, 0], false)
  const hang = k.mat('#e2dac8', { rough: 1, side: THREE.DoubleSide })
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2
    const p = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 0.16), hang)
    const rr = (T8.r + 0.03) * 0.924 + 0.004
    p.position.set(Math.cos(a) * rr, -0.075, Math.sin(a) * rr)
    p.rotation.y = -a + Math.PI / 2
    p.receiveShadow = true
    top.add(p)
  }
  // царга; в грани к кровати — ящик (на гадалку)
  for (let i = 1; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2
    k.box(0.27, 0.09, 0.02, wood, Math.cos(a) * (T8.r - 0.06), -0.13, Math.sin(a) * (T8.r - 0.06), { parent: top, ry: 90 - a / D2R })
  }
  // ножки-балясины
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4
    k.lathe(
      [
        [0.001, 0],
        [0.022, 0],
        [0.02, 0.12],
        [0.032, 0.22],
        [0.018, 0.34],
        [0.026, 0.5],
        [0.02, 0.6],
        [0.001, 0.6],
      ],
      wood,
      Math.cos(a) * (T8.r - 0.12),
      0,
      Math.sin(a) * (T8.r - 0.12),
      { parent: g },
    )
  }
  k.bake(g)
  const drawer = k.group(T8.x + T8.r - 0.06, T8.h - 0.13, T8.z)
  k.box(0.02, 0.088, 0.25, k.mat('#4a2a1a', { rough: 0.45 }), 0, 0, 0, { parent: drawer })
  k.box(0.22, 0.01, 0.2, wood, -0.115, 0.004, 0, { parent: drawer })
  for (const s of [-1, 1]) k.box(0.22, 0.05, 0.008, wood, -0.115, 0.004, s * 0.1, { parent: drawer })
  k.ball(0.012, k.mat('#c49a46', { rough: 0.3, metal: 0.8 }), 0.016, 0.045, 0, { parent: drawer })
  return { drawer, top }
}

/** Шкаф, тумбочка со свечой, стул вдовы, умывальник. */
function bedroomFurniture(k: Kit): void {
  const g = k.group()
  const wood = k.mat('#3a2014', { rough: 0.45 })
  const woodL = k.mat('#4a2a1a', { rough: 0.45 })
  const { x0, x1, d, h } = WARD
  const cx = (x0 + x1) / 2
  k.box(x1 - x0, h, d, wood, cx, 0.06, ZB + d / 2 + 0.01, { parent: g })
  k.box(x1 - x0 + 0.08, 0.1, d + 0.06, woodL, cx, h + 0.06, ZB + d / 2, { parent: g })
  for (const s of [-1, 1]) k.box((x1 - x0) / 2 - 0.06, h - 0.3, 0.015, woodL, cx + s * ((x1 - x0) / 4), 0.2, ZB + d + 0.012, { parent: g })
  for (const s of [-1, 1]) k.ball(0.014, k.mat('#c49a46', { rough: 0.3, metal: 0.8 }), cx + s * 0.04, 1.1, ZB + d + 0.03, { parent: g })
  k.box(0.6, 0.3, 0.4, k.mat('#5a4a3a', { rough: 0.9 }), cx, h + 0.16, ZB + 0.3, { parent: g })
  // тумбочка
  k.box(0.42, 0.62, 0.38, wood, 4.66, 0, ZB + 0.21, { parent: g })
  k.cyl(0.03, 0.04, 0.03, k.mat('#c49a46', { rough: 0.3, metal: 0.8 }), 4.6, 0.62, ZB + 0.2, { parent: g })
  k.cyl(0.012, 0.012, 0.16, k.mat('#efe6d0', { rough: 0.6 }), 4.6, 0.65, ZB + 0.2, { parent: g })
  k.cyl(0.03, 0.026, 0.1, glass(k, '#d8e0dc', 0.4), 4.76, 0.62, ZB + 0.24, { parent: g })
  // умывальник с кувшином у правой стены, ближе к срезу
  k.box(0.5, 0.78, 0.4, woodL, X1 - 0.27, 0, 0.3, { parent: g })
  k.lathe([[0.001, 0], [0.12, 0.01], [0.16, 0.08], [0.17, 0.09]], k.mat('#ece6da', { rough: 0.25 }), X1 - 0.27, 0.78, 0.3, { parent: g })
  k.lathe([[0.001, 0], [0.06, 0], [0.08, 0.1], [0.05, 0.22], [0.06, 0.26]], k.mat('#ece6da', { rough: 0.25 }), X1 - 0.27, 0.8, 0.3, { parent: g })
  k.bake(g)
  viennaChair(k, G_CHAIR.x - 0.04, G_CHAIR.z, 90)
}

// ───────────── кухня ─────────────

interface KitchenRig {
  lid: THREE.Object3D
  steam: THREE.Sprite[]
  flame: THREE.Mesh
  pail: THREE.Group
}

/** Кухонный стол под окном, керосинка «Грец» с обедом, полка с посудой, рукомойник, кадка, ведро. */
function kitchen(k: Kit): KitchenRig {
  const g = k.group()
  const wood = k.mat('#7a6048', { rough: 0.9 })
  const { x0, x1, z0, z1, h } = KTAB
  k.box(x1 - x0, 0.05, z1 - z0, wood, (x0 + x1) / 2, h - 0.05, (z0 + z1) / 2, { parent: g })
  k.box(x1 - x0 - 0.06, h - 0.25, z1 - z0 - 0.06, k.mat('#6a523c', { rough: 0.9 }), (x0 + x1) / 2, 0.15, (z0 + z1) / 2, { parent: g })
  k.box(x1 - x0 - 0.2, 0.012, z1 - z0 - 0.1, rep(k, cloth('#e6dfcd', 'bour-oilcloth'), 2, 1, { rough: 0.6 }), (x0 + x1) / 2, h, (z0 + z1) / 2, { parent: g, cast: false })
  // керосинка «Грец»: бак, корпус со слюдяным окошком, решётка-конфорка
  const st = k.group(STOVE[0], STOVE[1], STOVE[2], { parent: g })
  const tin = k.mat('#4a5a4c', { rough: 0.5, metal: 0.5 })
  const tinD = k.mat('#2a2e2a', { rough: 0.5, metal: 0.5 })
  k.box(0.3, 0.07, 0.22, tin, 0, 0.012, 0, { parent: st })
  k.box(0.26, 0.2, 0.18, tinD, 0, 0.08, 0, { parent: st })
  k.plane(0.12, 0.06, pic(k, gretzTex(), 0.5, 0.2), 0, 0.2, 0.0912, { parent: st })
  k.plane(0.1, 0.05, k.mat('#ffb050', { emissive: '#ff9030', emissiveIntensity: 0.9, rough: 0.6 }), -0.01, 0.11, 0.0915, { parent: st })
  for (let i = 0; i < 4; i++) k.box(0.27, 0.012, 0.012, tinD, 0, 0.28, -0.07 + i * 0.047, { parent: st })
  k.cyl(0.03, 0.03, 0.04, tin, 0.13, 0.04, 0.08, { parent: st })
  // кастрюля с обедом и крышкой
  const pot = k.group(0, 0.29, 0, { parent: st })
  const potM = k.mat('#8a8a84', { rough: 0.4, metal: 0.6 })
  k.cyl(0.11, 0.1, 0.13, potM, 0, 0, 0, { parent: pot, seg: 20 })
  for (const s of [-1, 1]) k.box(0.04, 0.015, 0.02, potM, s * 0.125, 0.1, 0, { parent: pot })
  const lid = k.group(0, 0.13, 0, { parent: pot })
  k.cyl(0.115, 0.112, 0.012, potM, 0, 0, 0, { parent: lid, seg: 20 })
  k.ball(0.014, k.mat('#2a2622', { rough: 0.5 }), 0, 0.02, 0, { parent: lid })
  const steam = [0, 1, 2].map(() => k.puff('#f2eee6', 0.12, STOVE[0], STOVE[1] + 0.5, STOVE[2], 0))
  const flame = k.box(0.14, 0.012, 0.1, k.mat('#ffb050', { emissive: '#ff8a20', emissiveIntensity: 1.2, rough: 1 }), 0, 0.27, 0, { parent: st, cast: false })
  // нож, разделочная доска, луковица
  k.box(0.3, 0.02, 0.18, k.mat('#b0906a', { rough: 0.9 }), -5.0, h, -2.85, { parent: g })
  k.ball(0.035, k.mat('#c8a060', { rough: 0.6 }), -4.98, h + 0.05, -2.84, { parent: g })
  // полка с посудой на левой стене
  const sh = k.mat('#6a5038', { rough: 0.9 })
  for (const yy of [1.45, 1.85]) {
    k.box(0.26, 0.025, 1.2, sh, X0 + 0.14, yy, -1.9, { parent: g })
    for (let i = 0; i < 5; i++) {
      const pl = k.cyl(0.1, 0.1, 0.012, k.mat('#ece6da', { rough: 0.3 }), X0 + 0.07, yy + 0.115, -2.4 + i * 0.22, { parent: g, rz: 72 })
      void pl
    }
  }
  for (let i = 0; i < 4; i++) k.cyl(0.04, 0.035, 0.09, k.mat(i % 2 ? '#7a8a9a' : '#c8b8a0', { rough: 0.4 }), X0 + 0.16, 1.475, -1.5 + i * 0.1, { parent: g })
  // рукомойник и таз на табурете
  k.lathe([[0.001, 0], [0.08, 0.02], [0.09, 0.2], [0.07, 0.24]], k.mat('#5a6a6a', { rough: 0.4, metal: 0.5 }), X0 + 0.14, 1.1, -0.85, { parent: g })
  k.box(0.32, 0.45, 0.32, wood, X0 + 0.2, 0, -0.85, { parent: g })
  k.lathe([[0.001, 0], [0.13, 0.01], [0.17, 0.08], [0.18, 0.09]], k.mat('#d8d2c4', { rough: 0.3 }), X0 + 0.2, 0.45, -0.85, { parent: g })
  // кадка с водой и ковшом
  const tub = k.mat('#6a4a2e', { rough: 0.9 })
  k.cyl(0.24, 0.2, 0.55, tub, -5.45, 0, -1.6, { parent: g, seg: 16 })
  for (const yy of [0.08, 0.42]) ring(0.215 + yy * 0.06, 0.008, k.mat('#2a2622', { metal: 0.5, rough: 0.5 }), g, -5.45, yy, -1.6, [90, 0, 0])
  k.cyl(0.22, 0.22, 0.01, k.mat('#3a4a52', { rough: 0.1, metal: 0.2 }), -5.45, 0.5, -1.6, { parent: g })
  // табурет у двери
  k.cyl(0.16, 0.16, 0.04, wood, -4.75, 0.42, -0.4, { parent: g, seg: 14 })
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2
    taper(k, [[-4.75 + Math.cos(a) * 0.08, 0.42, -0.4 + Math.sin(a) * 0.08], [-4.75 + Math.cos(a) * 0.15, 0, -0.4 + Math.sin(a) * 0.15]], 0.015, wood, { parent: g })
  }
  // полотенце на гвозде
  drape(k, 0.22, 0.5, 3, 0.012, rep(k, cloth('#e6ddc8', 'bour-towel'), 1, 2, { rough: 1 }), X0 + 0.02, 1.25, -2.85, { parent: g, ry: 90 })
  k.bake(g)
  // лавка у левой стены, на ней самовар (его вынесут к гостям)
  k.box(0.42, 0.5, 0.7, k.mat('#6a523c', { rough: 0.9 }), X0 + 0.24, 0, -0.32, { parent: g })
  // ведро «с отколовшейся местами эмалью» — у двери
  const pail = k.group(PAIL[0], 0, PAIL[1])
  pailMesh(k, pail)
  return { lid, steam, flame, pail }
}

/** Эмалированное ведро с дужкой (у дна — x, z; поднимается рукой за дужку). */
function pailMesh(k: Kit, parent: THREE.Object3D): void {
  const em = rep(k, enamelTex(), 1, 1, { rough: 0.3 })
  const body = new THREE.CylinderGeometry(0.15, 0.115, 0.29, 22, 1, true)
  body.translate(0, 0.145, 0)
  add(body, em, parent)
  const inside = k.mat('#d8d4ca', { rough: 0.35, side: THREE.BackSide })
  add(body.clone(), inside, parent, 0, 0, 0, undefined, false)
  k.cyl(0.115, 0.115, 0.01, em, 0, 0, 0, { parent })
  ring(0.15, 0.007, k.mat('#2c3e66', { rough: 0.3 }), parent, 0, 0.29, 0, [90, 0, 0])
  const bail = k.mat('#2a2622', { rough: 0.4, metal: 0.6 })
  ring(0.15, 0.004, bail, parent, 0, 0.27, 0, [0, 0, 0], Math.PI)
}

// ───────────── реквизит ─────────────

interface CardsRig {
  spread: THREE.Group
  layout: THREE.Mesh[]
  deck: THREE.Group
  hand: THREE.Group
  coin: THREE.Mesh
}

/** Колода в руке гадалки, расклад на скатерти (дама червей посередине), полтинник вдовы. */
function cards(k: Kit, top: THREE.Group, bour: Doll): CardsRig {
  const back = pic(k, cardTex('back', '', ''), 0.6)
  const face = (key: string, rank: string, suit: '♣' | '♦' | '♥' | '♠', court = false) => pic(k, cardTex(key, rank, suit, court), 0.6)
  const W = 0.062
  const Hc = 0.092
  // расклад — в системе столика (крышка на высоте T8.h); от гадалки (с +X) — к вдове (−X)
  const spread = k.group(0, 0.006, 0, { parent: top })
  const layoutDef: [number, number, number, THREE.Material][] = [
    [0, 0, 0, face('qh', 'Д', '♥', true)],
    [0.075, 0.0, 6, face('kc', 'К', '♣', true)],
    [0.15, 0.03, -4, face('qd', 'Д', '♦', true)],
    [-0.08, 0.0, -3, face('6s', '6', '♠')],
    [0.0, -0.11, 5, face('9h', '9', '♥')],
    [0.0, 0.11, -6, face('10c', '10', '♣')],
    [-0.09, -0.12, 8, face('7d', '7', '♦')],
    [-0.09, 0.12, -9, face('as', 'Т', '♠')],
    [0.085, -0.13, 3, back],
    [0.085, 0.13, -2, back],
  ]
  const layout = layoutDef.map(([x, z, a, m]) => {
    const c = new THREE.Mesh(new THREE.PlaneGeometry(W, Hc), m)
    c.rotation.set(-Math.PI / 2, 0, (90 + a) * D2R)
    c.position.set(x, 0, z)
    c.receiveShadow = true
    spread.add(c)
    return c
  })
  // колода у края стола (к гадалке)
  const deck = k.group(0.2, 0.002, -0.12, { parent: top })
  k.box(Hc, 0.018, W, k.mat('#ece4d0', { rough: 0.7 }), 0, 0, 0, { parent: deck })
  const db = new THREE.Mesh(new THREE.PlaneGeometry(W, Hc), back)
  db.rotation.set(-Math.PI / 2, 0, Math.PI / 2)
  db.position.y = 0.0185
  deck.add(db)
  // веер карт в левой руке гадалки
  const hand = k.group(0, -0.05 * (BOUR.h / 1.75), 0.03, { parent: bour.armL.c })
  for (let i = 0; i < 5; i++) {
    const c = new THREE.Mesh(new THREE.PlaneGeometry(W * 0.9, Hc * 0.9), i === 4 ? face('qh2', 'Д', '♥', true) : back)
    c.position.set((i - 2) * 0.006, 0, i * 0.0015)
    c.rotation.set(0, 0, (i - 2) * 0.18)
    hand.add(c)
  }
  hand.rotation.set(-1.2, 0, 0)
  hand.visible = false
  // полтинник
  const coin = k.cyl(0.013, 0.013, 0.003, k.mat('#c8c4bc', { rough: 0.3, metal: 0.9 }), -0.18, 0.004, 0.05, { parent: top })
  coin.visible = false
  return { spread, layout, deck, hand, coin }
}

/** Самовар: латунное тулово, ручки, кран, конфорка с чайником, труба. Корень — у поддона. */
function samovarMesh(k: Kit): THREE.Group {
  const g = k.group()
  const brass = k.mat('#c49a46', { rough: 0.28, metal: 0.85 })
  const dark = k.mat('#2a2018', { rough: 0.6 })
  k.cyl(0.13, 0.15, 0.03, brass, 0, 0, 0, { parent: g, seg: 16 })
  k.lathe(
    [
      [0.001, 0.03],
      [0.06, 0.03],
      [0.05, 0.08],
      [0.09, 0.1],
      [0.15, 0.18],
      [0.16, 0.28],
      [0.13, 0.38],
      [0.07, 0.41],
      [0.08, 0.44],
      [0.001, 0.45],
    ],
    brass,
    0,
    0,
    0,
    { parent: g },
  )
  for (const sx of [-1, 1]) ring(0.04, 0.009, dark, g, sx * 0.17, 0.32, 0, [0, 90, 0])
  k.box(0.035, 0.03, 0.1, brass, 0, 0.13, 0.17, { parent: g })
  k.ball(0.016, dark, 0, 0.16, 0.22, { parent: g })
  // чайник на конфорке
  k.lathe(
    [
      [0.001, 0],
      [0.07, 0.01],
      [0.08, 0.06],
      [0.05, 0.11],
      [0.02, 0.12],
    ],
    k.mat('#ece6da', { rough: 0.25 }),
    0,
    0.45,
    0,
    { parent: g },
  )
  taper(k, [[0.06, 0.5, 0], [0.12, 0.54, 0.0], [0.15, 0.58, 0]], 0.01, k.mat('#ece6da', { rough: 0.25 }), { parent: g })
  return g
}

/** Блюдечко компота и ложечка — перед Полесовым. */
function compote(k: Kit): { dish: THREE.Group; spoon: THREE.Group } {
  const dish = k.group(P_SEAT.x - 0.46, TABLE.h + 0.008, P_SEAT.z)
  k.lathe(
    [
      [0.001, 0],
      [0.05, 0],
      [0.055, 0.006],
      [0.085, 0.018],
      [0.082, 0.022],
      [0.05, 0.012],
      [0.001, 0.01],
    ],
    k.mat('#e8e2d6', { rough: 0.25 }),
    0,
    0,
    0,
    { parent: dish },
  )
  k.cyl(0.062, 0.058, 0.006, k.mat('#8a3a2a', { rough: 0.2, transparent: true, opacity: 0.85 }), 0, 0.011, 0, { parent: dish, cast: false })
  const fruit = k.mat('#6a2a1a', { rough: 0.5 })
  for (let i = 0; i < 6; i++) k.ball(0.011, fruit, Math.cos(i * 1.7) * 0.035, 0.016, Math.sin(i * 1.7) * 0.03, { parent: dish, cast: false })
  k.ball(0.016, k.mat('#c8a050', { rough: 0.5 }), 0.01, 0.02, -0.005, { parent: dish, cast: false, scale: [1, 0.7, 1.2] })
  const spoon = k.group(0.09, 0.01, 0.02, { parent: dish, ry: 30 })
  const steel = k.mat('#c9c6bc', { rough: 0.25, metal: 0.9 })
  k.box(0.006, 0.003, 0.09, steel, 0, 0, 0.03, { parent: spoon })
  k.ball(0.012, steel, 0, 0.002, -0.025, { parent: spoon, scale: [1, 0.35, 1.4] })
  return { dish, spoon }
}

/** Ложечка в руке Полесова. */
function handSpoon(k: Kit, d: Doll): THREE.Group {
  const g = k.group(0, -0.045, 0.02, { parent: d.armR.c })
  const steel = k.mat('#c9c6bc', { rough: 0.25, metal: 0.9 })
  k.box(0.006, 0.08, 0.003, steel, 0, -0.06, 0, { parent: g })
  k.ball(0.012, steel, 0, -0.1, 0.004, { parent: g, scale: [1, 1.4, 0.35] })
  g.visible = false
  return g
}

// ───────────── люди ─────────────

type BSt = '' | 'deal' | 'cards' | 'palm' | 'yawn' | 'kitchen' | 'stove' | 'bucket' | 'pace' | 'stand' | 'sit'
type GSt = '' | 'sit' | 'pay' | 'palm' | 'thanks' | 'leave'
type PSt = '' | 'sit' | 'eat' | 'vow' | 'lecture'
const B_STATES: BSt[] = ['deal', 'cards', 'palm', 'yawn', 'kitchen', 'stove', 'bucket', 'pace', 'stand', 'sit']
const G_STATES: GSt[] = ['sit', 'pay', 'palm', 'thanks', 'leave']
const P_STATES: PSt[] = ['sit', 'eat', 'vow', 'lecture']

const STAND: Pose = { legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], sit: false, lean: 0, twist: 0 }
/** Руки: локти на столике; держит колоду; кладёт карту; ладонь вдовы; зевок; прижаты к груди… */
const ELBOW: Arm = [58, -10, 70, -30]
const DEAL: Arm = [64, -6, 34, -10]
const HOLD_DECK: Arm = [40, -18, 96, -54]
const PALM_HOLD: Arm = [74, -12, 26, -20]
const OFFER_PALM: Arm = [86, -4, 4, 70]
const YAWN: Arm = [64, -22, 140, -44]
const CHEST: Arm = [22, -16, 124, -74]
const POINT: Arm = [96, -6, 16, 0]
const WAG: Arm = [118, -10, 54, 0]
const EAT: Arm = [44, -6, 60, -24]
const MOUTH: Arm = [60, -22, 138, -48]
const WIPE: Arm = [12, -10, 76, -60]
const STIR: Arm = [56, -8, 48, -20]
const PAIL_ARM: Arm = [6, 10, 6, 0]
const BED_SEAT = 0.56
const CHAIR_SEAT = 0.46

interface Props {
  views: Record<string, View3D>
  yardDoor: THREE.Group
  drawer: THREE.Group
  t8top: THREE.Group
  kit: KitchenRig
  dish: THREE.Group
  parrot: ParrotRig
  cageDoor: THREE.Group
}

/** Навести вид говорящего (или предмета) на точку. */
function aim(V: Record<string, View3D>, name: string, v: View3D): void {
  const cur = V[name]
  if (!cur) V[name] = { ...v }
  else {
    cur.at = v.at
    cur.w = v.w
    cur.h = v.h
    cur.yaw = v.yaw
    cur.pitch = v.pitch
  }
}

function people(k: Kit, P: Props): void {
  let clock = 0
  let ticked = false
  k.anim((t) => {
    clock = t
    ticked = true
  })
  const V = P.views

  // ── Елена Станиславовна ──
  const bour = doll(k, BOUR, B_BED.x, B_BED.z, { ...STAND })
  bour.root.visible = false
  k.talker('bour', bour)
  // колода — у неё в левой руке, расклад — на скатерти ришелье
  const crdRig = cards(k, P.t8top, bour)
  const bPail = k.group(0, 0, 0)
  pailMesh(k, bPail)
  bPail.visible = false
  let bSt: BSt = ''
  const bCue = new Cue()
  let bT0 = 0
  let doorTo = 0
  let drawerTo = 0
  const handPos = new THREE.Vector3()

  const smoothTurn = async (d: Doll, x: number, z: number, alive: () => boolean) => {
    const p = d.root.position
    const want = turnTo(p.x, p.z, x, z)
    let dt = want - d.v.turn
    while (dt > 180) dt -= 360
    while (dt < -180) dt += 360
    if (Math.abs(dt) > 25) await d.pose({ turn: d.v.turn + dt }, Math.min(0.7, Math.abs(dt) / 260))
    return alive()
  }
  const walkPath = async (d: Doll, pts: P2[], speed: number, alive: () => boolean, onStep?: (i: number) => void): Promise<boolean> => {
    for (let i = 0; i < pts.length; i++) {
      const [x, z] = pts[i]
      if (!(await smoothTurn(d, x, z, alive))) return false
      onStep?.(i)
      await d.walkTo(x, z, speed)
      if (!alive()) return false
    }
    return true
  }

  const aimBour = (st: BSt) => {
    if (['deal', 'cards', 'palm', 'yawn'].includes(st)) aim(V, 'bour', { at: [B_BED.x - 0.05, 0.98, B_BED.z + 0.05], w: 1.9, h: 1.55, yaw: -42, pitch: 8 })
    else if (st === 'kitchen' || st === 'stove' || st === 'bucket') aim(V, 'bour', { at: [-5.15, 1.15, -2.2], w: 2.3, h: 1.9, yaw: -10, pitch: 6 })
    else aim(V, 'bour', { at: [-0.45, 1.2, -0.45], w: 3.4, h: 2.3, yaw: 0, pitch: 7 })
  }

  const enterB = (st: BSt, my: number) => {
    const alive = () => bCue.live(my)
    crdRig.hand.visible = st === 'deal' || st === 'cards'
    bPail.visible = false
    switch (st) {
      case 'deal':
      case 'cards':
        bour.place(B_BED.x, B_BED.z).set({ sit: true, seat: BED_SEAT, turn: B_BED.turn, bow: 20, head: [0, 22, 0], armL: HOLD_DECK, armR: DEAL })
        break
      case 'palm':
        bour.place(B_BED.x, B_BED.z).set({ sit: true, seat: BED_SEAT, turn: B_BED.turn, bow: 36, head: [0, 30, 0], armL: PALM_HOLD, armR: PALM_HOLD })
        break
      case 'yawn': {
        // «сбросив карты в ящик, зевнула, показав пасть пятидесятилетней женщины»
        bour.place(B_BED.x, B_BED.z).set({ sit: true, seat: BED_SEAT, turn: B_BED.turn, bow: 22, head: [0, 20, 0], armL: ELBOW, armR: DEAL })
        void (async () => {
          await bour.pose({ bow: 26, armR: [70, 6, 24, -10], armL: [70, -14, 26, -10] }, 0.7)
          if (!alive()) return
          crdRig.spread.visible = false
          crdRig.deck.visible = false
          drawerTo = 1
          await bour.wait(0.5)
          if (!alive()) return
          drawerTo = 0
          await bour.pose({ bow: -4, head: [0, -26, 0], armR: YAWN, armL: ARMS.lap }, 0.9)
          if (!alive()) return
          bour.say(1.4)
          await bour.wait(1.6)
          if (!alive()) return
          await bour.pose({ bow: 6, head: [0, 4, 0], armR: ARMS.lap }, 0.6)
        })()
        break
      }
      case 'kitchen':
        bour.place(B_BED.x, B_BED.z).set({ sit: true, seat: BED_SEAT, turn: B_BED.turn, bow: 6, head: [0, 4, 0], armL: ARMS.lap, armR: ARMS.lap })
        void (async () => {
          await bour.pose({ ...STAND, bow: 8, armL: ARMS.down, armR: ARMS.down }, 0.8)
          if (!alive()) return
          // тяжело, на плоских ступнях
          if (!(await walkPath(bour, PATH_BED_KITCHEN, 0.48, alive))) return
          await bour.pose({ turn: B_STOVE.turn, bow: 18, head: [0, 22, 0], armR: STIR, armL: [30, -6, 40, -10] }, 0.6)
        })()
        break
      case 'stove':
        bour.place(B_STOVE.x, B_STOVE.z).set({ ...STAND, turn: B_STOVE.turn, bow: 18, head: [0, 22, 0], armR: STIR, armL: [30, -6, 40, -10] })
        break
      case 'bucket': {
        bour.place(B_STOVE.x, B_STOVE.z).set({ ...STAND, turn: B_STOVE.turn, bow: 10, head: [0, 10, 0], armR: WIPE, armL: WIPE })
        void (async () => {
          // «по-кухарочьи вытерла руки о передник»
          await bour.wait(1.6)
          if (!alive()) return
          await bour.pose({ turn: turnTo(B_STOVE.x, B_STOVE.z, PAIL[0], PAIL[1]), armL: ARMS.down, armR: ARMS.down, bow: 6 }, 0.6)
          if (!alive()) return
          await bour.walkTo(PAIL[0] + 0.12, PAIL[1] + 0.28, 0.45)
          if (!alive()) return
          await bour.pose({ bow: 40, armR: [40, 6, 10, 0] }, 0.6)
          if (!alive()) return
          P.kit.pail.visible = false
          bPail.visible = true
          await bour.pose({ bow: 6, armR: PAIL_ARM }, 0.5)
          if (!alive()) return
          if (!(await walkPath(bour, PATH_STOVE_OUT.slice(1), 0.48, alive, (i) => (doorTo = i >= 1 ? 1 : doorTo)))) return
          bour.root.visible = false
          bPail.visible = false
          doorTo = 0
        })()
        break
      }
      case 'pace': {
        const p = bour.root.position
        if (!ticked || Math.abs(p.z - PACE[0][1]) > 0.5) bour.place(PACE[0][0], PACE[0][1], 90)
        bour.set({ ...STAND, bow: 6, head: [-30, 4, 0], armL: [20, -14, 70, -50], armR: [20, -14, 70, -50] })
        const loop = async (j: number): Promise<void> => {
          if (!alive()) return
          const [x, z] = PACE[j % 2]
          if (!(await smoothTurn(bour, x, z, alive))) return
          await bour.walkTo(x, z, 0.42)
          if (!alive()) return
          await bour.pose({ turn: turnTo(x, z, P_SEAT.x, P_SEAT.z) }, 0.6)
          if (!alive()) return
          await bour.wait(1.2 + (j % 3) * 0.5)
          return loop(j + 1)
        }
        void loop(1)
        break
      }
      case 'stand':
        bour.place(B_STAND.x, B_STAND.z).set({ ...STAND, turn: turnTo(B_STAND.x, B_STAND.z, P_SEAT.x, P_SEAT.z), bow: 10, head: [0, 8, 0], armL: [30, -16, 80, -40], armR: [52, -10, 40, -10] })
        break
      case 'sit':
        bour.place(B_SIT.x, B_SIT.z).set({ sit: true, seat: CHAIR_SEAT, turn: B_SIT.turn, bow: 8, head: [0, 6, 0], armL: ARMS.lap, armR: ARMS.lap })
        break
    }
  }

  const applyB = (f: Flags) => {
    const st = (B_STATES.includes(f.bour as BSt) ? f.bour : '') as BSt
    aimBour(st)
    if (st === bSt) return
    bSt = st
    const my = bCue.next()
    bT0 = clock
    bour.root.visible = st !== ''
    P.kit.pail.visible = st !== 'bucket'
    if (!st) {
      crdRig.hand.visible = false
      bPail.visible = false
      return
    }
    // сцену открыли, когда гадалка уже ушла во двор, — её нет
    if (st === 'bucket' && !ticked) {
      bour.root.visible = false
      P.kit.pail.visible = false
      return
    }
    // на кухню пришли сразу (при загрузке) — уже у керосинки
    if (st === 'kitchen' && !ticked) return enterB('stove', my)
    enterB(st, my)
  }

  // ── вдова Грицацуева ──
  const wid = doll(k, GRITSA, G_CHAIR.x, G_CHAIR.z, { ...STAND })
  wid.root.visible = false
  k.talker('gritsa', wid)
  let gSt: GSt = ''
  const gCue = new Cue()
  aim(V, 'gritsa', { at: [G_CHAIR.x + 0.05, 1.0, G_CHAIR.z + 0.05], w: 1.9, h: 1.55, yaw: 40, pitch: 8 })
  const enterG = (st: GSt, my: number) => {
    const alive = () => gCue.live(my)
    const seat: Pose = { sit: true, seat: CHAIR_SEAT, turn: G_CHAIR.turn }
    switch (st) {
      case 'sit':
        wid.place(G_CHAIR.x, G_CHAIR.z).set({ ...seat, bow: 10, head: [0, 10, 0], armL: ARMS.lap, armR: ARMS.lap })
        break
      case 'pay':
        wid.place(G_CHAIR.x, G_CHAIR.z).set({ ...seat, bow: 18, head: [0, 16, 0], armL: ARMS.lap, armR: [60, -6, 20, -10] })
        break
      case 'palm':
        wid.place(G_CHAIR.x, G_CHAIR.z).set({ ...seat, bow: 28, head: [0, 14, 0], armL: ARMS.lap, armR: OFFER_PALM })
        break
      case 'thanks':
        wid.place(G_CHAIR.x, G_CHAIR.z).set({ ...seat, bow: 8, head: [0, -4, 0], armL: CHEST, armR: CHEST })
        break
      case 'leave':
        wid.place(G_CHAIR.x, G_CHAIR.z).set({ ...seat, bow: 4, head: [0, -6, 0], armL: CHEST, armR: CHEST })
        void (async () => {
          // «Окрыленная вдова зашагала домой»
          await wid.pose({ ...STAND, bow: -4, head: [0, -8, 0], armL: ARMS.down, armR: ARMS.down }, 0.7)
          if (!alive()) return
          const ok = await walkPath(wid, PATH_CHAIR_OUT, 0.85, alive, (i) => {
            if (i === PATH_CHAIR_OUT.length - 3) doorTo = 1
          })
          if (!ok) return
          wid.root.visible = false
          doorTo = 0
        })()
        break
    }
  }
  const applyG = (f: Flags) => {
    const st = (G_STATES.includes(f.gritsa as GSt) ? f.gritsa : '') as GSt
    crdRig.coin.visible = f.coin === '1' || st === 'pay'
    if (st === gSt) return
    gSt = st
    const my = gCue.next()
    wid.root.visible = st !== ''
    if (!st) return
    if (st === 'leave' && !ticked) {
      wid.root.visible = false
      return
    }
    enterG(st, my)
  }

  // ── Полесов ──
  const pol = doll(k, POLESOV, P_SEAT.x, P_SEAT.z, { ...STAND })
  pol.root.visible = false
  k.talker('polesov', pol)
  const spoon = handSpoon(k, pol)
  let pSt: PSt = ''
  const pCue = new Cue()
  const aimPol = (st: PSt) => {
    if (st === 'lecture') aim(V, 'polesov', { at: [1.5, 1.3, -1.95], w: 2.3, h: 1.9, yaw: 18, pitch: 6 })
    else aim(V, 'polesov', { at: [P_SEAT.x - 0.1, 1.0, P_SEAT.z], w: 2.1, h: 1.7, yaw: -28, pitch: 9 })
  }
  aimPol('')
  const enterP = (st: PSt, my: number) => {
    const alive = () => pCue.live(my)
    spoon.visible = st === 'sit' || st === 'eat'
    switch (st) {
      case 'sit':
      case 'eat':
        pol.place(P_SEAT.x, P_SEAT.z).set({ sit: true, seat: CHAIR_SEAT, turn: P_SEAT.turn, bow: 12, head: [0, 10, 0], armL: [40, -14, 50, -20], armR: EAT })
        break
      case 'vow':
        // «приподнимаясь и прижимая руки к груди»
        pol.place(P_SEAT.x, P_SEAT.z).set({ sit: true, seat: CHAIR_SEAT, turn: P_SEAT.turn, bow: 10, head: [0, 6, 0], armL: [40, -14, 50, -20], armR: EAT })
        void pol.pose({ ...STAND, bow: -6, head: [0, -10, 0], armL: CHEST, armR: CHEST }, 0.9)
        break
      case 'lecture':
        pol.place(P_SEAT.x, P_SEAT.z).set({ ...STAND, turn: 60, bow: 2, head: [0, 0, 0], armL: ARMS.down, armR: ARMS.down })
        void (async () => {
          await pol.walkTo(P_CAGE.x, P_CAGE.z, 0.9)
          if (!alive()) return
          await pol.pose({ turn: P_CAGE.turn, bow: 6, head: [0, -8, 0], armR: POINT, armL: ARMS.back }, 0.5)
        })()
        break
    }
  }
  const applyP = (f: Flags) => {
    const st = (P_STATES.includes(f.polesov as PSt) ? f.polesov : '') as PSt
    aimPol(st)
    P.dish.visible = f.compote === '1' || st === 'sit' || st === 'eat' || st === 'vow'
    if (st === pSt) return
    pSt = st
    const my = pCue.next()
    pol.root.visible = st !== ''
    if (!st) {
      spoon.visible = false
      return
    }
    if (st === 'lecture' && !ticked) {
      enterP('lecture', my)
      pol.place(P_CAGE.x, P_CAGE.z).set({ ...STAND, turn: P_CAGE.turn, bow: 6, head: [0, -8, 0], armR: POINT, armL: ARMS.back })
      return
    }
    enterP(st, my)
  }

  // ── попугай ──
  const R = P.parrot
  let parrotSt = 'seeds'
  let flipK = 0
  let flipTo = 0
  let parrotTalk = 0
  k.talker('parrot', { say: (sec: number) => (parrotTalk = clock + sec) })
  // шелуха: летит сквозь прутья на ковёр
  const huskM = k.mat('#2a2420', { rough: 0.9 })
  const husks = Array.from({ length: 6 }, () => {
    const b = k.box(0.008, 0.002, 0.005, huskM, 0, 0, 0, { cast: false })
    b.visible = false
    return { b, t0: -9, vx: 0, vz: 0, x: 0, y: 0, z: 0 }
  })
  let nextHusk = 0
  let doorAng = 0
  let drawerK = 0

  k.flagHooks.push((f) => {
    applyB(f)
    applyG(f)
    applyP(f)
    const sp = f.spread === '1' || bSt === 'cards' || bSt === 'palm'
    crdRig.spread.visible = (sp || bSt === 'deal') && bSt !== 'yawn'
    crdRig.deck.visible = bSt === 'deal' || bSt === 'cards' || bSt === 'palm' || (bSt === '' && f.spread === '1')
    // карты раскладываются по одной, пока гадалка «раскладывала карты»
    crdRig.layout.forEach((c, i) => (c.visible = sp || (bSt === 'deal' && i < 3)))
    const ps = ['seeds', 'scratch', 'doze', 'flip'].includes(f.parrot) ? f.parrot : 'seeds'
    if (ps !== parrotSt) {
      parrotSt = ps
      flipTo = ps === 'flip' ? 1 : 0
      if (!ticked) flipK = flipTo
    }
    if (!ticked) {
      doorAng = doorTo * 80
      drawerK = drawerTo
    }
  })

  const tmp = new THREE.Vector3()
  k.anim((t, dt) => {
    // дверь во двор (открывается внутрь, в кухню) и ящик столика (выдвигается к гадалке)
    doorAng += (doorTo * 80 - doorAng) * (1 - Math.exp(-dt * 4))
    P.yardDoor.rotation.y = doorAng * D2R
    drawerK += (drawerTo - drawerK) * (1 - Math.exp(-dt * 6))
    P.drawer.position.x = T8.x + T8.r - 0.06 + drawerK * 0.12

    // ведро в руке гадалки — висит отвесно
    if (bPail.visible) {
      bour.armR.c.updateWorldMatrix(true, false)
      bour.armR.c.localToWorld(handPos.set(0, -0.06 * (BOUR.h / 1.75), 0.01))
      bPail.position.set(handPos.x, handPos.y - 0.28, handPos.z)
      bPail.rotation.y = bour.root.rotation.y
    }

    // Елена Станиславовна
    if (bour.root.visible) {
      const v = bour.v
      const age = t - bT0
      switch (bSt) {
        case 'deal': {
          // кладёт карту за картой: рука — от колоды к раскладу
          const q = (t * 0.45) % 1
          const go = smooth(0.1, 0.4, q) * (1 - smooth(0.6, 0.9, q))
          v.armR0 = DEAL[0] + go * 10
          v.armR1 = DEAL[1] - go * 10
          v.armR2 = DEAL[2] + go * 20
          v.headY = Math.sin(t * 0.5) * 6
          crdRig.layout.forEach((c, i) => (c.visible = i < 3 + Math.floor(age * 0.6)))
          break
        }
        case 'cards': {
          // «начала комбинировать карты»: тасует и перекладывает
          const s = Math.sin(t * 3.2)
          v.armR2 = DEAL[2] + s * 14
          v.armL2 = HOLD_DECK[2] + Math.sin(t * 3.2 + 1) * 8
          v.headY = Math.sin(t * 0.7) * 8
          if (Math.sin(t * 0.9) > 0.6) bour.say(0.4)
          break
        }
        case 'palm':
          v.headX = 30 + Math.sin(t * 0.6) * 4
          v.headY = Math.sin(t * 0.4) * 10
          v.armR2 = PALM_HOLD[2] + Math.sin(t * 1.3) * 8
          if (Math.sin(t * 1.1) > 0.1) bour.say(0.5)
          break
        case 'stove': {
          // «повозилась с обедом»: приподнимает крышку, мешает
          const q = Math.sin(t * 1.4)
          v.armR0 = STIR[0] + q * 8
          v.armR2 = STIR[2] + Math.sin(t * 2.8) * 14
          P.kit.lid.rotation.z = Math.max(0, Math.sin(t * 0.7)) * 0.5
          break
        }
        case 'kitchen':
          if (bour.root.position.distanceTo(tmp.set(B_STOVE.x, 0, B_STOVE.z)) < 0.05) {
            v.armR2 = STIR[2] + Math.sin(t * 2.8) * 14
            P.kit.lid.rotation.z = Math.max(0, Math.sin(t * 0.7)) * 0.5
          }
          break
        case 'bucket':
          if (age < 1.6) {
            // вытирает руки о передник
            const s = Math.sin(t * 9)
            v.armR2 = WIPE[2] + s * 10
            v.armL2 = WIPE[2] - s * 10
          }
          break
        case 'pace':
          if (Math.sin(t * 1.3) > -0.2) bour.say(0.5)
          v.armR0 = 20 + Math.max(0, Math.sin(t * 1.7)) * 30
          break
        case 'stand':
          if (Math.sin(t * 1.2) > 0) bour.say(0.5)
          break
      }
    }
    if (bSt !== 'stove' && bSt !== 'kitchen') P.kit.lid.rotation.z *= 0.9

    // вдова
    if (wid.root.visible) {
      const v = wid.v
      switch (gSt) {
        case 'sit':
          v.headY = Math.sin(t * 0.5) * 8
          v.bow = 10 + Math.sin(t * 1.4) * 2
          break
        case 'palm':
          v.headX = 14 + Math.sin(t * 0.7) * 6
          break
        case 'thanks':
          v.bow = 8 + Math.max(0, Math.sin(t * 2.2)) * 8
          if (Math.sin(t * 1.4) > 0) wid.say(0.5)
          break
      }
    }

    // Полесов: ест компот, кричит, усмехается
    if (pol.root.visible) {
      const v = pol.v
      if (pSt === 'sit' || pSt === 'eat') {
        const q = (t * 0.32) % 1
        const up = smooth(0.1, 0.3, q) * (1 - smooth(0.55, 0.8, q))
        for (let c = 0; c < 4; c++) v['armR' + c] = lerp(EAT[c] ?? 0, MOUTH[c] ?? 0, up)
        v.headX = 10 - up * 10
        // в разговоре — машет левой рукой
        v.armL0 = 40 + Math.max(0, Math.sin(t * 2.1)) * 24
        v.headY = Math.sin(t * 0.6) * 10
      } else if (pSt === 'lecture') {
        const near = pol.root.position.distanceTo(tmp.set(P_CAGE.x, 0, P_CAGE.z)) < 0.05
        if (near) {
          v.armR0 = POINT[0] + Math.sin(t * 3.1) * 14
          v.armR2 = POINT[2] + Math.max(0, Math.sin(t * 2.3)) * 40
          v.headY = Math.sin(t * 0.8) * 14
          if (Math.sin(t * 1.6) > -0.3) pol.say(0.5)
          if (Math.sin(t * 0.5) > 0.7) for (let c = 0; c < 4; c++) v['armR' + c] = WAG[c] ?? 0
        }
      }
    }

    // попугай
    flipK += (flipTo - flipK) * (1 - Math.exp(-dt * 7))
    R.root.rotation.x = flipK * Math.PI
    R.root.position.y = (R.root.userData.y0 ??= R.root.position.y) - flipK * 0.016
    const talking = t < parrotTalk
    R.beakLow.position.y = -0.018 - (talking ? Math.abs(Math.sin(t * 16)) * 0.008 : 0)
    if (parrotSt !== 'scratch') {
      R.legR.rotation.x = 0
      R.legR.position.y = 0.035
    }
    if (parrotSt === 'flip') {
      // «перевернулся вниз головой и в таком виде замер»
      R.head.rotation.set(0, 0, 0)
      R.body.rotation.x = 0
    } else if (parrotSt === 'doze') {
      R.head.rotation.set(0.5 + Math.sin(t * 0.8) * 0.06, 0.6, 0.2)
      R.body.rotation.x = Math.sin(t * 0.8) * 0.03
      R.crest.rotation.x = 0.4
    } else if (parrotSt === 'scratch') {
      // блохи: лапа к голове, голова навстречу
      const s = Math.sin(t * 14)
      R.legR.rotation.x = -1.6 + s * 0.2
      R.legR.position.y = 0.06
      R.head.rotation.set(0.35, 0, -0.5 + s * 0.06)
      R.crest.rotation.x = -0.2 + s * 0.1
    } else {
      // грызёт семечки: нырок к кормушке — и плевок шелухой сквозь прутья
      R.legR.rotation.x = 0
      R.legR.position.y = 0.035
      const q = (t * 0.5) % 1
      const dip = smooth(0.0, 0.2, q) * (1 - smooth(0.35, 0.5, q))
      R.body.rotation.x = dip * 0.7
      R.head.rotation.set(dip * 0.6, Math.sin(t * 0.9) * 0.6 * (1 - dip), 0)
      R.beakLow.position.y = -0.018 - (q > 0.5 && q < 0.75 ? Math.abs(Math.sin(t * 20)) * 0.006 : 0)
      R.crest.rotation.x = Math.sin(t * 0.4) * 0.15
      if (q > 0.78 && t > nextHusk) {
        nextHusk = t + 1.2
        const h = husks.find((x) => t - x.t0 > 1.4)
        if (h) {
          R.head.updateWorldMatrix(true, false)
          R.head.localToWorld(tmp.set(0, -0.01, 0.04))
          h.t0 = t
          h.x = tmp.x
          h.y = tmp.y
          h.z = tmp.z
          h.vx = Math.sin(R.root.rotation.y) * 0.45
          h.vz = Math.cos(R.root.rotation.y) * 0.45
        }
      }
    }
    for (const h of husks) {
      const a = t - h.t0
      h.b.visible = a >= 0 && a < 1.4
      if (!h.b.visible) continue
      const yy = Math.max(0.006, h.y + 0.25 * a - 4.9 * a * a)
      h.b.position.set(h.x + h.vx * Math.min(a, 0.5), yy, h.z + h.vz * Math.min(a, 0.5))
      h.b.rotation.set(a * 9, a * 5, a * 7)
    }
    R.wingL.rotation.z = 0.1 + (parrotSt === 'flip' ? 0.5 : Math.max(0, Math.sin(t * 0.3)) * 0.05)
    R.wingR.rotation.z = -R.wingL.rotation.z
    // пар над кастрюлей
    P.kit.steam.forEach((s, i) => {
      const q = (t * 0.25 + i / 3) % 1
      s.position.set(STOVE[0] + Math.sin(t * 0.7 + i) * 0.04, STOVE[1] + 0.48 + q * 0.5, STOVE[2] + 0.02)
      s.scale.setScalar(0.08 + q * 0.22)
      s.material.opacity = 0.22 * Math.sin(q * Math.PI)
    })
  })
}

// ═══════════════════════════════════════════════════════════════════════════════════════════════
//  Глава XIV «Союз меча и орала»: ночь на 2 мая — свидание стариков, ужин, «гигант мысли, отец русской
//  демократии», гости и заседание с взносами «в пользу деток». Всё ниже строится после прежнего и видно
//  только по флагам главы (свои куклы гадалки и Полесова — прежние, главы X, этими флагами не трогаются).
// ═══════════════════════════════════════════════════════════════════════════════════════════════

/** Стулья у большого стола (их ставит salonTable): A, B — за дальним краем, E, F — с торцов. */
const SEAT_A: Spot = { x: -1.05, z: -1.49, turn: 0 }
const SEAT_B: Spot = { x: -0.05, z: -1.49, turn: 0 }
const SEAT_E: Spot = { x: -1.72, z: -0.7, turn: 90 }
const SEAT_F: Spot = { x: 0.62, z: -0.7, turn: -90 }
/** Лишний стул, принесённый к столу для гостей, — между «гигантом мысли» и правым торцом. */
const SEAT_G: Spot = { x: 0.64, z: -1.36, turn: -44 }
/** Диванчик в уголке: «Они засели в уголке». */
const COUCH_N: Spot = { x: COUCH.x0 + 0.4, z: -0.42, turn: 90 }
const COUCH_V: Spot = { x: COUCH.x0 + 0.4, z: 0.36, turn: 90 }
const COUCH_SEAT = 0.44
/** Остап-докладчик стоит за столом, позади «гиганта мысли»: все — лицом к нему и к зрителю. */
const O_SPEECH: Spot = { x: -0.55, z: -2.16, turn: 0 }
/** Проход из кухни в комнату (дверь в перегородке) и из кухни во двор. */
const K_SIDE: P2 = [XK - 0.45, -1.52]
const S_SIDE: P2 = [XK + 0.45, -1.48]
const YARD_IN: P2 = [-4.15, -2.55]
const YARD_OUT: P2 = [-4.15, -4.15]
/** Где лежат деньги «в пользу деток»: на столе, перед «гигантом мысли». */
const CASH: V3 = [0.06, TABLE.h + 0.006, -0.42]

const PIE: Arm = [64, -18, 112, -40]
const HUG: Arm = [118, -18, 70, -30]
const SHADE: Arm = [126, -12, 132, -40]
const PRAY: Arm = [36, -20, 118, -82]
const RAISE: Arm = [150, 14, 30, 0]
const GIVE: Arm = [74, -6, 20, -10]
const CHEEK: Arm = [40, -26, 150, -70]
const ROLL: Arm = [40, -8, 60, -26]
const BOOK: Arm = [46, -18, 92, -52]
const PEN: Arm = [52, -6, 78, -36]
const HOLD: Arm = [48, -26, 70, -34]
const BELLY: Arm = [20, -12, 100, -64]

interface Act {
  /** Место и поворот. */
  at: Spot
  /** Высота сиденья (сидит) — иначе стоит. */
  seat?: number
  pose?: Pose
  /** Дойти туда пешком, если кукла уже в кадре (с этой скоростью). */
  walk?: number
  /** Уйти и скрыться: дойти до двора и исчезнуть. */
  exit?: boolean
  /** Вид на героя в этом положении: поворот камеры и ширина кадра (иначе — по повороту куклы), наклон. */
  vy?: number
  vw?: number
  vp?: number
}

type Room = 'y' | 'k' | 's' | 'b'
const roomOf = (x: number, z: number): Room => (z < ZB - 0.2 ? 'y' : x < XK ? 'k' : x > XS ? 'b' : 's')

/** Тропа по квартире: через двери перегородок; в комнате — в обход большого стола по ближней стороне. */
function route(from: P2, to: P2): P2[] {
  const out: P2[] = []
  let at: P2 = from
  const push = (p: P2) => {
    out.push(p)
    at = p
  }
  const ra = roomOf(...from)
  const rb = roomOf(...to)
  if (ra === 'y' && rb !== 'y') push(YARD_IN)
  if ((ra === 's' || ra === 'b') && (rb === 'k' || rb === 'y')) {
    if (ra === 'b') {
      push([XS + 0.45, -0.52])
      push([XS - 0.45, -0.52])
    }
    if (at[0] > -2.3 && at[1] > -1.3) push([-2.35, Math.max(-1.0, Math.min(0.6, at[1]))])
    push(S_SIDE)
    push(K_SIDE)
  }
  if ((ra === 'k' || ra === 'y') && (rb === 's' || rb === 'b')) {
    push(K_SIDE)
    push(S_SIDE)
    push([-2.45, -1.0])
  }
  if (rb === 'y' && ra !== 'y') {
    push(YARD_IN)
    push(YARD_OUT)
    return out
  }
  if (ra === 's' && rb === 'b') {
    push([XS - 0.45, -0.52])
    push([XS + 0.45, -0.52])
  }
  // большой стол: в обход по ближней стороне (между столом и срезом комнаты)
  const inside = (p: P2) => ((p[0] - TABLE.x) / (TABLE.rx + 0.5)) ** 2 + ((p[1] - TABLE.z) / (TABLE.rz + 0.5)) ** 2 < 1
  const cross = () => {
    for (let i = 1; i < 10; i++) {
      const t = i / 10
      if (inside([lerp(at[0], to[0], t), lerp(at[1], to[1], t)])) return true
    }
    return false
  }
  if (rb === 's' && cross()) {
    const fz = 0.62
    const left = Math.min(at[0], to[0]) < TABLE.x
    if (at[1] < fz - 0.2) push([at[0] < TABLE.x ? Math.min(at[0], -2.3) : Math.max(at[0], 1.25), fz])
    if (to[1] < fz - 0.2) push([to[0] < TABLE.x ? Math.min(to[0], -2.3) : Math.max(to[0], 1.25), fz])
    void left
  }
  out.push(to)
  return out
}

interface Rig14 {
  views: Record<string, View3D>
  samK: THREE.Group
  samT: THREE.Group
  yardDoor: THREE.Group
}

/** Кукла и её состояния: переход — пешком (если уже в кадре) или сразу; уход — во двор. */
interface Actor {
  d: Doll
  acts: Record<string, Act>
  flag: string
  /** Свой флаг куклы, перекрывающий общий (гл. XIX: nik, vla — поверх youth). */
  alt?: string
  st: string
  cue: Cue
  seatAt: Spot | null
}

/** Что глава XIV отдаёт следующим главам: свои куклы гостей гадалки и их состояния. */
interface Cast14 {
  actors: Actor[]
  ipp: Doll
  ost: Doll
  bur: Doll
  pol: Doll
  cha: Doll
  dya: Doll
  kis: Doll
  nik: Doll
  vla: Doll
  sitP: (extra?: Pose) => Pose
  stP: (extra?: Pose) => Pose
  /** Вид на героя — на место, куда он идёт. */
  aimAt: (name: string, a: Actor, o?: { w?: number; h?: number; yaw?: number; dy?: number }) => void
  /** Сейчас ли сцена уже идёт (а не только что открыта). */
  ticked: () => boolean
  clock: () => number
}

function chapter14(k: Kit, R: Rig14): Cast14 {
  const V = R.views
  let clock = 0
  let ticked = false
  k.anim((t) => {
    clock = t
    ticked = true
  })

  // ── реквизит ──
  // лишний стул для гостей (у стола — только когда за ним кто-то сидит)
  const chairG = viennaChair(k, SEAT_G.x, SEAT_G.z, SEAT_G.turn)
  chairG.visible = false
  // чайный стол: стаканы в подстаканниках, блюдце с пирожками, холодная телятина, хлеб, сахарница
  const tea = k.group(TABLE.x, TABLE.h + 0.004, TABLE.z)
  const pies = k.group(TABLE.x, TABLE.h + 0.004, TABLE.z)
  {
    const glassM = k.mat('#c8d4d0', { rough: 0.05, metal: 0.1, transparent: true, opacity: 0.45 })
    const teaM = k.mat('#7a3a14', { rough: 0.2, transparent: true, opacity: 0.85 })
    const holder = k.mat('#b8a26a', { rough: 0.3, metal: 0.8 })
    const china = k.mat('#ece6da', { rough: 0.28 })
    const spots: P2[] = [
      [-0.55, -0.42],
      [0.42, -0.44],
      [-0.9, 0.0],
      [0.88, 0.02],
      [0.62, -0.3],
      [-0.25, 0.3],
    ]
    for (const [x, z] of spots) {
      k.cyl(0.07, 0.065, 0.008, china, x, 0, z, { parent: tea, seg: 14 })
      k.cyl(0.032, 0.03, 0.1, glassM, x, 0.008, z, { parent: tea, seg: 10, cast: false })
      k.cyl(0.03, 0.028, 0.075, teaM, x, 0.01, z, { parent: tea, seg: 10, cast: false })
      k.cyl(0.035, 0.034, 0.05, holder, x, 0.008, z, { parent: tea, seg: 10 })
      ring(0.022, 0.005, holder, tea, x + 0.04, 0.05, z, [0, 0, 90], Math.PI * 2, false)
      k.box(0.004, 0.13, 0.004, k.mat('#c9c6bc', { rough: 0.25, metal: 0.9 }), x - 0.01, 0.03, z + 0.005, { parent: tea, rz: 12, cast: false })
    }
    // холодная телятина — перед «гигантом мысли»
    k.cyl(0.12, 0.1, 0.012, china, 0.5, 0, -0.62, { parent: tea, seg: 18 })
    for (let i = 0; i < 4; i++) k.box(0.09, 0.012, 0.05, k.mat('#b88a7a', { rough: 0.6 }), 0.47 + i * 0.012, 0.014 + i * 0.006, -0.66 + i * 0.03, { parent: tea, ry: 20 + i * 14, cast: false })
    k.box(0.006, 0.004, 0.16, k.mat('#c9c6bc', { rough: 0.25, metal: 0.9 }), 0.66, 0.006, -0.6, { parent: tea, ry: -10, cast: false })
    // хлеб на тарелке — у левого торца (хлебные шарики катает Чарушников)
    k.cyl(0.1, 0.09, 0.01, china, -0.86, 0, -0.34, { parent: tea, seg: 16 })
    for (let i = 0; i < 3; i++) k.box(0.1, 0.025, 0.06, k.mat('#c8a070', { rough: 0.9 }), -0.86 + (i - 1) * 0.02, 0.012 + i * 0.02, -0.34, { parent: tea, ry: 15 * i })
    // сахарница
    k.lathe(
      [
        [0.001, 0],
        [0.04, 0],
        [0.05, 0.04],
        [0.045, 0.07],
        [0.02, 0.08],
        [0.008, 0.1],
      ],
      china,
      -0.2,
      0,
      0.05,
      { parent: tea },
    )
    k.bake(tea)
    // блюдо со сладкими пирожками
    k.cyl(0.15, 0.13, 0.012, china, 0.12, 0, 0.15, { parent: pies, seg: 20 })
    const crust = k.mat('#b07a3a', { rough: 0.6 })
    for (let i = 0; i < 7; i++) {
      const a = i * 0.9
      const p = k.ball(0.035, crust, 0.12 + Math.cos(a) * 0.07 * (i ? 1 : 0), 0.026, 0.15 + Math.sin(a) * 0.06 * (i ? 1 : 0), { parent: pies, scale: [1.5, 0.6, 0.8], seg: 8 })
      p.rotation.y = a
    }
    k.bake(pies)
  }
  tea.visible = pies.visible = false
  // деньги «в пользу деток»: пачки кредиток и горстка серебра
  const cashG = k.group(CASH[0], CASH[1], CASH[2])
  const bundles: THREE.Object3D[] = []
  {
    const notes = ['#b8a87a', '#9ab08a', '#c49a7a', '#a8b4c4', '#c8b48a', '#d0c0a0']
    const sizes = [3, 2, 4, 7, 7, 2]
    sizes.forEach((n, i) => {
      const b = k.group((i % 3) * 0.1 - 0.1, 0, Math.floor(i / 3) * 0.08 - 0.04, { parent: cashG, ry: (i * 37) % 30 - 15 })
      const m = k.mat(notes[i], { rough: 0.9 })
      if (i === 1) {
        // восемь рублей Никеши с Владей — серебром
        for (let j = 0; j < 8; j++) k.cyl(0.011, 0.011, 0.003, k.mat('#c8c4bc', { rough: 0.3, metal: 0.9 }), (j % 4) * 0.022, Math.floor(j / 4) * 0.003, (j % 3) * 0.012, { parent: b, seg: 10, cast: false })
      } else for (let j = 0; j < n; j++) k.box(0.085, 0.0025, 0.045, m, (j % 2) * 0.004, j * 0.0028, 0, { parent: b, ry: (j % 3) * 4 - 4, cast: false })
      b.visible = false
      bundles.push(b)
    })
  }
  // квитанционная книжка и карандаш — в руках Остапа
  const book = k.group()
  {
    k.box(0.08, 0.012, 0.13, k.mat('#5a3a2a', { rough: 0.8 }), 0, 0, 0, { parent: book })
    k.box(0.072, 0.014, 0.12, k.mat('#ece4d0', { rough: 0.95 }), 0.003, 0.0, 0, { parent: book, cast: false })
    k.box(0.04, 0.002, 0.004, k.mat('#c8321f', { rough: 0.7 }), 0, 0.009, -0.03, { parent: book, cast: false })
  }
  const pencil = k.group()
  k.cyl(0.004, 0.004, 0.12, k.mat('#2a4a7a', { rough: 0.5 }), 0, 0, 0, { parent: pencil, seg: 6, cast: false })
  // сладкий пирожок — в руке «гиганта мысли»
  const pie = k.group()
  k.ball(0.03, k.mat('#b07a3a', { rough: 0.6 }), 0, 0, 0, { parent: pie, scale: [1.5, 0.65, 0.85], seg: 8 })
  // ридикюль гадалки
  const reticule = k.group()
  {
    const velvet = k.mat('#6a1e1a', { rough: 0.95 })
    k.ball(0.075, velvet, 0, -0.1, 0, { parent: reticule, scale: [1, 1.15, 0.7], seg: 12 })
    for (const s of [-1, 1]) taper(k, [[s * 0.03, -0.03, 0], [s * 0.015, 0.02, 0], [0, 0.04, 0]], 0.003, k.mat('#c8a050', { rough: 0.5, metal: 0.6 }), { parent: reticule, cast: false })
    k.cyl(0.06, 0.05, 0.02, k.mat('#c8a050', { rough: 0.4, metal: 0.7 }), 0, -0.035, 0, { parent: reticule, seg: 12, cast: false })
  }
  // пятьдесят рублей Полесова — пачка в руке
  const fifty = k.group()
  k.box(0.085, 0.012, 0.045, k.mat('#c49a7a', { rough: 0.9 }), 0, 0, 0, { parent: fifty, cast: false })
  // самовар, который гадалка «с трудом тащила из кухни», а Остап «перенял на ходу»
  const carried = samovarMesh(k)
  carried.visible = false
  // хлебные шарики Чарушникова
  const balls = k.group(TABLE.x - 0.78, TABLE.h + 0.004, TABLE.z - 0.12)
  const ballList: THREE.Mesh[] = []
  for (let i = 0; i < 9; i++) {
    const b = k.ball(0.008 + (i % 3) * 0.0015, k.mat('#e2d2b0', { rough: 0.95 }), Math.cos(i * 2.1) * 0.06, 0.008, Math.sin(i * 2.1) * 0.05, { parent: balls, seg: 6, cast: false })
    ballList.push(b)
  }
  balls.visible = false

  const hold = (obj: THREE.Object3D, d: Doll, side: 'L' | 'R', at: V3, rot: V3 = [0, 0, 0]) => {
    const hand = side === 'L' ? d.armL.c : d.armR.c
    hand.add(obj)
    const s = d.h / 1.75
    obj.position.set(at[0] * s, at[1] * s, at[2] * s)
    obj.rotation.set(rot[0] * D2R, rot[1] * D2R, rot[2] * D2R)
  }

  // ── люди ──
  const ipp = doll(k, IPPOLIT_BALD, 0, 0, { ...STAND })
  const ost = doll(k, OSTAP_DANDY, 0, 0, { ...STAND })
  const bur = doll(k, BOUR, 0, 0, { ...STAND })
  const pol = doll(k, POLESOV, 0, 0, { ...STAND })
  const cha = doll(k, CHARUSH, 0, 0, { ...STAND })
  const dya = doll(k, DYADYEV, 0, 0, { ...STAND })
  const kis = doll(k, KISL, 0, 0, { ...STAND })
  const nik = doll(k, NIKESHA, 0, 0, { ...STAND })
  const vla = doll(k, VLADYA, 0, 0, { ...STAND })
  const ALL = [ipp, ost, bur, pol, cha, dya, kis, nik, vla]
  for (const d of ALL) d.root.visible = false
  /** Масштаб головы в этой манере — от него «надуваются щеки». */
  const HEAD_X = ipp.head.scale.x
  k.talker('ipp', ipp)
  k.talker('ostap', ost)
  k.talker('bour', bur)
  k.talker('polesov', pol)
  k.talker('charush', cha)
  k.talker('kisl', kis)

  const sitP = (extra: Pose = {}): Pose => ({ sit: true, seat: CHAIR_SEAT, lean: 0, twist: 0, bow: 6, head: [0, 6, 0], armL: ARMS.lap, armR: ARMS.lap, ...extra })
  const stP = (extra: Pose = {}): Pose => ({ ...STAND, bow: 2, head: [0, 0, 0], armL: ARMS.down, armR: ARMS.down, ...extra })
  const at = (x: number, z: number, turn: number): Spot => ({ x, z, turn })

  // места встречи: Ипполит Матвеевич входит из кухни, «сжимая веки от света»
  const MEET_I = at(-2.05, 0.5, 80)
  const MEET_B = at(-1.35, 0.6, -100)
  const MEET_O = at(-2.6, 0.02, 70)
  const MEET_P = at(-3.2, -1.5, 60)

  const IPP: Record<string, Act> = {
    enter: { at: MEET_I, pose: stP({ armR: SHADE, head: [8, 8, 0], bow: 6 }), walk: 0.6, vy: -8, vw: 2.0 },
    hugged: { at: MEET_I, pose: stP({ armL: [30, 10, 40, 0], armR: [30, -10, 40, 0], bow: -6, head: [0, -10, 0] }), vy: -8, vw: 2.0 },
    stand: { at: MEET_I, pose: stP({ head: [10, 4, 0] }), vy: -8, vw: 2.0 },
    memo: { at: SEAT_B, seat: CHAIR_SEAT, pose: sitP({ head: [-40, 4, 6], armR: [44, -10, 70, -30] }) },
    pie: { at: SEAT_B, seat: CHAIR_SEAT, pose: sitP({ head: [24, 4, 0], armR: PIE }) },
    rise: { at: { ...SEAT_B, z: SEAT_B.z - 0.22 }, pose: stP({ bow: -6, head: [0, -6, 0] }) },
    sit: { at: SEAT_B, seat: CHAIR_SEAT, pose: sitP() },
    talk: { at: SEAT_B, seat: CHAIR_SEAT, pose: sitP({ head: [24, 2, 0], armR: [50, -10, 60, -20] }) },
    count: { at: SEAT_B, seat: CHAIR_SEAT, pose: sitP({ head: [10, 22, 0], armR: [56, -10, 70, -30], armL: [56, -6, 70, -30], bow: 14 }) },
    veal: { at: SEAT_B, seat: CHAIR_SEAT, pose: sitP({ bow: 14, head: [0, 14, 0], armR: EAT, armL: [40, -6, 50, -20] }) },
    shake: { at: SEAT_B, seat: CHAIR_SEAT, pose: sitP({ head: [-50, -6, 0], armR: [72, 30, 20, 0], twist: -14 }) },
    cheeks: { at: SEAT_B, seat: CHAIR_SEAT, pose: sitP({ bow: -2, head: [0, -4, 0], armL: ARMS.lap, armR: ARMS.lap }) },
    nod: { at: SEAT_B, seat: CHAIR_SEAT, pose: sitP({ bow: 4, head: [0, 26, 0] }) },
    wink: { at: SEAT_B, seat: CHAIR_SEAT, pose: sitP({ head: [-58, 6, 14], twist: -10, armL: [50, 10, 40, 0] }) },
  }
  const OST: Record<string, Act> = {
    enter: { at: MEET_O, pose: stP({ head: [10, 0, 0] }), walk: 0.7, vy: 24, vw: 1.8 },
    elbow: { at: { ...MEET_O, x: MEET_O.x + 0.2, z: MEET_O.z + 0.16 }, pose: stP({ armL: [44, -30, 50, -40], head: [-14, 4, 0], bow: 4 }), vy: 24, vw: 1.8 },
    leave: { at: at(-4.3, -2.3, 0), pose: stP(), walk: 1.1, exit: true },
    // вернулся — стоит сбоку стола, лицом к старикам; потом отводит Полесова к срезу комнаты
    back: { at: at(1.0, -0.25, -104), pose: stP({ head: [-10, 0, 0] }), walk: 0.9, vy: -30 },
    talk: { at: at(1.0, -0.25, -104), pose: stP({ armR: [60, -10, 60, -30], head: [-6, 0, 0] }), vy: -30 },
    hand: { at: at(0.3, 0.45, 107), pose: stP({ armL: [56, -14, 30, 0], bow: 6, head: [0, 8, 0] }), vy: 40 },
    roar: { at: at(0.3, 0.45, 107), pose: stP({ armR: RAISE, armL: [30, 10, 40, 0], bow: -8, head: [0, -12, 0] }), vy: 40 },
    pace: { at: at(-2.0, 0.78, 90), pose: stP({ armL: ARMS.back, armR: ARMS.back, bow: 10, head: [0, 10, 0] }) },
    samovar: { at: at(-1.68, 0.3, -96), pose: stP({ armL: HOLD, armR: HOLD, bow: 16 }) },
    // за столом, позади «гиганта мысли» — лицом к гадалке, к Полесову и к зрителю
    madam: { at: at(O_SPEECH.x, O_SPEECH.z, -36), pose: stP({ bow: 22, armR: [40, -10, 30, 0], armL: [-10, 10, 20, 0], head: [0, 8, 0] }) },
    secret: { at: O_SPEECH, pose: stP({ armR: [118, -10, 130, -40], head: [0, -4, 0] }) },
    point: { at: at(O_SPEECH.x, O_SPEECH.z, 14), pose: stP({ armR: [66, 26, 6, 0], head: [16, 14, 0], bow: 6 }) },
    ask: { at: O_SPEECH, pose: stP({ armR: [70, -10, 50, -20], head: [0, 0, 0] }) },
    alone: { at: SEAT_G, seat: CHAIR_SEAT, pose: sitP({ head: [-34, 4, 0], armR: [60, -10, 70, -30] }) },
    tea: { at: SEAT_G, seat: CHAIR_SEAT, pose: sitP({ head: [-30, 4, 0], armR: [50, -8, 70, -30] }) },
    charush: { at: at(-2.3, -1.2, 56), pose: stP({ armR: [62, -10, 50, -20], bow: 8, head: [0, 10, 0] }) },
    youth: { at: at(-2.25, -0.05, -96), pose: stP({ armR: [70, -14, 40, -10], bow: 4, head: [0, 10, 0] }) },
    aside: { at: at(1.12, 0.62, 84), pose: stP({ armL: [40, -20, 60, -30], armR: [60, -10, 40, -20], bow: 6, head: [0, 8, 0] }), walk: 0.9 },
    kisl: { at: at(-1.48, 0.7, -98), pose: stP({ armR: [60, -14, 40, -20], bow: 6 }) },
    show: { at: at(-1.48, 0.7, -98), pose: stP({ armL: [96, 40, 8, 0], head: [30, 0, 0] }) },
    whisper: { at: at(-1.6, 0.66, -102), pose: stP({ bow: 22, head: [0, 14, 0], armR: [50, -20, 90, -40] }) },
    speech: { at: O_SPEECH, pose: stP({ armR: RAISE, head: [0, -4, 0] }) },
    book: { at: O_SPEECH, pose: stP({ armL: BOOK, armR: PEN, bow: 8, head: [0, 16, 0] }) },
    frolic: { at: at(-0.9, 0.72, 0), pose: stP({ armR: RAISE, armL: [150, -20, 30, 0] }) },
    bye: { at: at(-2.55, -0.75, -60), pose: stP({ armR: [70, -10, 30, 0], bow: 10 }), vy: -10 },
    go: { at: at(-4.3, -2.3, 0), pose: stP(), walk: 1.1, exit: true },
  }
  const BUR: Record<string, Act> = {
    meet: { at: MEET_B, pose: stP({ armL: CHEST, armR: CHEST, head: [0, -6, 0] }), vy: 8, vw: 2.0 },
    hug: { at: { ...MEET_B, x: MEET_I.x + 0.36, z: MEET_I.z + 0.06 }, pose: stP({ armL: HUG, armR: HUG, bow: -4, head: [0, -24, 0] }), vy: 4, vw: 2.0 },
    invite: { at: MEET_B, pose: stP({ armR: [70, 30, 20, 0], armL: [30, -10, 60, -20], head: [-20, 0, 0] }), vy: 8, vw: 2.0 },
    memo: { at: SEAT_A, seat: CHAIR_SEAT, pose: sitP({ head: [40, 4, -6], armL: CHEST, armR: ARMS.lap }) },
    kitchen: { at: at(-5.1, -0.55, -90), pose: stP({ bow: 14 }), walk: 0.5 },
    samovar: { at: at(-2.18, 0.2, 110), pose: stP({ armL: HOLD, armR: HOLD, bow: 18, head: [0, 10, 0] }) },
    fear: { at: SEAT_A, seat: CHAIR_SEAT, pose: sitP({ bow: -8, head: [24, -6, 0], armL: CHEST, armR: CHEST }) },
    listen: { at: SEAT_A, seat: CHAIR_SEAT, pose: sitP({ head: [30, 0, 0] }) },
    out: { at: at(-4.3, -2.3, 0), pose: stP(), walk: 0.7, exit: true },
    host: { at: at(-2.45, -0.95, 60), pose: stP({ armR: [64, 30, 20, 0], head: [20, 0, 0] }) },
    sit: { at: SEAT_A, seat: CHAIR_SEAT, pose: sitP() },
    sad: { at: SEAT_A, seat: CHAIR_SEAT, pose: sitP({ bow: 12, head: [0, 16, 18], armR: CHEEK }) },
    reticule: { at: at(1.75, -0.35, -110), pose: stP({ armR: [40, -10, 60, -20], bow: 6 }), vy: -40 },
    soft: { at: SEAT_A, seat: CHAIR_SEAT, pose: sitP({ bow: 2, head: [24, -10, -14], armL: CHEST, armR: ARMS.lap }) },
  }
  const POL: Record<string, Act> = {
    meet: { at: MEET_P, pose: stP({ armL: ARMS.back, armR: ARMS.back, head: [10, 0, 0] }), vy: 10, vw: 1.8 },
    // «Слесарь задрожал от радости» — камера повыше, поверх кепки Остапа
    joy: { at: MEET_P, pose: stP({ armL: CHEST, armR: CHEST, bow: 8, head: [0, 8, 0] }), vy: 10, vw: 1.8, vp: 24 },
    leave: { at: at(-4.3, -2.3, 0), pose: stP(), walk: 1.1, exit: true },
    back: { at: at(1.45, 0.45, -100), pose: stP(), walk: 0.9 },
    // лицом к Остапу и вполоборота к зрителю
    hand: { at: at(1.1, 0.2, -73), pose: stP({ armR: [56, 14, 30, 0], bow: 4 }), vy: -40 },
    pray: { at: at(1.1, 0.2, -73), pose: stP({ armL: PRAY, armR: PRAY, bow: 10, head: [0, 10, 0] }), vy: -40 },
    string: { at: at(1.1, 0.2, -73), pose: stP({ armL: ARMS.down, armR: ARMS.down, bow: -10, head: [0, -16, 0] }), vy: -40 },
    march: { at: at(1.1, 0.2, -73), pose: stP({ armL: [4, 6, 6, 0], armR: [4, -6, 6, 0], bow: -12, head: [0, -32, 0] }), vy: -40 },
    explain: { at: at(1.1, 0.2, -73), pose: stP({ armR: [80, -10, 50, -10], armL: [60, 20, 40, 0] }), vy: -40 },
    run: { at: at(-4.3, -2.3, 0), pose: stP(), walk: 1.6, exit: true },
    youth: { at: at(-2.42, 0.08, -96), pose: stP({ armR: [60, -14, 50, -20], head: [0, 6, 0] }) },
    shooed: { at: at(-1.75, 0.86, 120), pose: stP({ head: [-40, 0, 0] }), walk: 0.9 },
    // у стола, под лампой
    stand: { at: at(1.08, -0.08, -112), pose: stP({ armL: ARMS.back, armR: ARMS.back, head: [-10, 0, 0] }), vy: -36 },
    puzzled: { at: at(1.08, -0.08, -112), pose: stP({ armR: [70, 10, 130, -30], head: [-20, -6, 16] }), vy: -36 },
    money: { at: at(1.0, 0.02, -122), pose: stP({ armR: GIVE, bow: 8 }), vy: -36 },
    bye: { at: at(-2.4, -0.9, -40), pose: stP({ armR: [70, 0, 30, 0] }) },
    go: { at: at(-4.3, -2.3, 0), pose: stP(), walk: 1.1, exit: true },
  }
  const CHA: Record<string, Act> = {
    shake: { at: at(-0.52, -2.08, 90), pose: stP({ armR: [76, -16, 20, -10], bow: 24, head: [0, 20, 0] }) },
    talk: { at: SEAT_E, seat: CHAIR_SEAT, pose: sitP({ head: [-30, 0, 0] }) },
    puff: { at: SEAT_E, seat: CHAIR_SEAT, pose: sitP({ head: [-40, -10, 0], bow: -6, armL: BELLY, armR: BELLY }) },
    sit: { at: SEAT_E, seat: CHAIR_SEAT, pose: sitP({ head: [10, 0, 0] }) },
    balls: { at: SEAT_E, seat: CHAIR_SEAT, pose: sitP({ armR: ROLL, armL: ROLL, bow: 14, head: [-30, 10, 0] }) },
    pay: { at: SEAT_E, seat: CHAIR_SEAT, pose: sitP({ armR: GIVE, bow: 10, head: [0, 6, 0] }) },
    go: { at: at(-4.3, -2.3, 0), pose: stP(), walk: 0.8, exit: true },
  }
  const DYA: Record<string, Act> = {
    enter: { at: at(-2.78, -1.3, 60), pose: stP({ armL: ARMS.down, armR: ARMS.down }) },
    // Остап отвёл его в сторону — к срезу комнаты, справа; лицом друг к другу
    aside: { at: at(1.72, 0.66, -96), pose: stP({ armL: ARMS.back, armR: ARMS.back, head: [0, -4, 0] }), walk: 0.8, vy: -30, vw: 2.4 },
    think: { at: at(1.72, 0.66, -96), pose: stP({ armR: [70, -20, 130, -60], head: [10, 10, 10] }), vy: -30 },
    sit: { at: SEAT_F, seat: CHAIR_SEAT, pose: sitP({ head: [-20, 0, 0] }) },
    pleased: { at: SEAT_F, seat: CHAIR_SEAT, pose: sitP({ bow: -8, armL: BELLY, armR: BELLY, head: [10, -10, 0] }) },
    pay: { at: SEAT_F, seat: CHAIR_SEAT, pose: sitP({ armR: GIVE, bow: 10 }) },
    go: { at: at(-4.3, -2.3, 0), pose: stP(), walk: 0.8, exit: true },
  }
  const KIS: Record<string, Act> = {
    enter: { at: at(-2.12, 0.72, 84), pose: stP({ armL: ARMS.front, armR: ARMS.front }) },
    sad: { at: at(-2.12, 0.72, 84), pose: stP({ armL: ARMS.front, armR: ARMS.front, bow: 12, head: [0, 20, 10] }) },
    tremble: { at: at(-2.12, 0.72, 84), pose: stP({ armL: CHEST, armR: CHEST, bow: -4, head: [30, -6, 0] }) },
    marble: { at: at(-2.12, 0.72, 84), pose: stP({ armL: ARMS.down, armR: ARMS.down, bow: -2, head: [0, -2, 0] }) },
    sit: { at: SEAT_G, seat: CHAIR_SEAT, pose: sitP({ head: [24, -4, 0] }) },
    happy: { at: SEAT_G, seat: CHAIR_SEAT, pose: sitP({ bow: -6, head: [30, -18, 0], armL: CHEST, armR: CHEST }) },
    pay: { at: SEAT_G, seat: CHAIR_SEAT, pose: sitP({ armR: GIVE, bow: 10 }) },
    bye: { at: at(-2.1, -0.4, -60), pose: stP({ armL: ARMS.front, armR: ARMS.front, bow: 12 }), walk: 0.8 },
    go: { at: at(-4.3, -2.3, 0), pose: stP(), walk: 1.0, exit: true },
  }
  const couch = (s: Spot, extra: Pose): Act => ({ at: s, seat: COUCH_SEAT, pose: sitP({ armL: ARMS.lap, armR: ARMS.lap, ...extra }) })
  const NIK: Record<string, Act> = {
    enter: { at: at(-2.45, -1.0, 80), pose: stP() },
    corner: couch(COUCH_N, { head: [30, 6, 0] }),
    stare: couch(COUCH_N, { head: [44, -12, 0], bow: -2 }),
    pay: { at: at(-2.55, -0.42, 108), pose: stP({ armR: GIVE, bow: 10 }) },
    blush: couch(COUCH_N, { head: [0, 30, 0], bow: 16 }),
    go: { at: at(-4.3, -2.3, 0), pose: stP(), walk: 1.0, exit: true },
  }
  const VLA: Record<string, Act> = {
    enter: { at: at(-2.22, -0.62, 80), pose: stP() },
    corner: couch(COUCH_V, { head: [40, 6, 0] }),
    stare: couch(COUCH_V, { head: [52, -12, 0], bow: -2 }),
    pay: { at: at(-2.5, 0.32, 96), pose: stP({ armR: GIVE, bow: 10 }) },
    blush: couch(COUCH_V, { head: [0, 30, 0], bow: 16 }),
    go: { at: at(-4.3, -2.3, 0), pose: stP(), walk: 1.0, exit: true },
  }

  const actors: Actor[] = [
    { d: ipp, acts: IPP, flag: 'ipp', st: '', cue: new Cue(), seatAt: null },
    { d: ost, acts: OST, flag: 'ostap', st: '', cue: new Cue(), seatAt: null },
    { d: bur, acts: BUR, flag: 'b14', st: '', cue: new Cue(), seatAt: null },
    { d: pol, acts: POL, flag: 'p14', st: '', cue: new Cue(), seatAt: null },
    { d: cha, acts: CHA, flag: 'charush', st: '', cue: new Cue(), seatAt: null },
    { d: dya, acts: DYA, flag: 'dyadyev', st: '', cue: new Cue(), seatAt: null },
    { d: kis, acts: KIS, flag: 'kisl', st: '', cue: new Cue(), seatAt: null },
    { d: nik, acts: NIK, flag: 'youth', alt: 'nik', st: '', cue: new Cue(), seatAt: null },
    { d: vla, acts: VLA, flag: 'youth', alt: 'vla', st: '', cue: new Cue(), seatAt: null },
  ]
  const settle = (a: Actor, act: Act) => {
    const { x, z, turn } = act.at
    a.d.place(x, z, turn).set({ ...(act.seat ? { sit: true, seat: act.seat } : { ...STAND }), ...act.pose, turn })
  }
  const enter = (a: Actor, name: string) => {
    const act = a.acts[name]
    const my = a.cue.next()
    const alive = () => a.cue.live(my)
    const d = a.d
    const was = d.root.visible
    d.root.visible = true
    a.seatAt = act.seat ? act.at : null
    const from: P2 = [d.root.position.x, d.root.position.z]
    const far = Math.hypot(from[0] - act.at.x, from[1] - act.at.z) > 0.25
    if (!act.walk || !was || !ticked || !far) {
      if (act.exit) {
        d.root.visible = false
        return
      }
      settle(a, act)
      return
    }
    // пешком: встать, пройти по тропе, принять позу
    const path = route(from, [act.at.x, act.at.z])
    void (async () => {
      await d.pose({ ...STAND, armL: ARMS.down, armR: ARMS.down, bow: 4, head: [0, 0, 0] }, 0.45)
      for (const [px, pz] of path) {
        if (!alive()) return
        const want = turnTo(d.root.position.x, d.root.position.z, px, pz)
        let dt = want - d.v.turn
        while (dt > 180) dt -= 360
        while (dt < -180) dt += 360
        if (Math.abs(dt) > 30) await d.pose({ turn: d.v.turn + dt }, Math.min(0.5, Math.abs(dt) / 300))
        if (!alive()) return
        await d.walkTo(px, pz, act.walk)
      }
      if (!alive()) return
      if (act.exit) {
        d.root.visible = false
        return
      }
      await d.pose({ ...(act.seat ? { sit: true, seat: act.seat } : {}), ...act.pose, turn: act.at.turn }, 0.6)
    })()
  }

  /** Вид на героя — на место, куда он идёт (движок читает вид в момент показа строки). */
  const aimAt = (name: string, a: Actor, o: { w?: number; h?: number; yaw?: number; dy?: number } = {}) => {
    const act = a.acts[a.st]
    if (!act || act.exit) return
    const { x, z, turn } = act.at
    const head = act.seat ? act.seat + a.d.h * 0.44 : a.d.h * 0.9
    let tr = turn
    while (tr > 180) tr -= 360
    while (tr < -180) tr += 360
    const w = act.vw ?? o.w ?? 1.45
    aim(V, name, { at: [x, head - 0.1 + (o.dy ?? 0), z], w, h: o.h ?? w * 0.76, yaw: act.vy ?? o.yaw ?? Math.max(-40, Math.min(40, tr * 0.5)), pitch: act.vp ?? 6 })
  }

  // ── пары и группы (виды) ──
  V.meet = { at: [-1.95, 1.2, 0.35], w: 2.8, h: 2.0, pitch: 6 }
  V.union = { at: [-0.68, 1.2, -1.0], w: 4.7, h: 2.7, pitch: 9 }
  V.tea = { at: [-0.55, 0.98, -0.75], w: 3.0, h: 1.9, pitch: 24 }
  V.samovar = { at: [-0.45, 1.05, -0.78], w: 1.15, h: 0.95, pitch: 14 }
  V.cash = { at: [CASH[0], CASH[1] + 0.06, CASH[2]], w: 0.8, h: 0.6, pitch: 42 }
  V.veal = { at: [TABLE.x + 0.5, TABLE.h + 0.06, TABLE.z - 0.62], w: 0.9, h: 0.68, pitch: 36, yaw: 8 }
  V.balls = { at: [TABLE.x - 0.78, TABLE.h + 0.04, TABLE.z - 0.12], w: 0.85, h: 0.64, pitch: 40, yaw: -10 }
  V.pies = { at: [TABLE.x + 0.12, TABLE.h + 0.05, TABLE.z + 0.15], w: 0.8, h: 0.6, pitch: 36 }
  V.youth = { at: [COUCH.x0 + 0.45, 0.95, -0.03], w: 2.2, h: 1.7, yaw: 40, pitch: 8 }
  V.pair = { at: [0.76, 1.32, 0.64], w: 2.4, h: 1.8, pitch: 5 }
  V.receipts = { at: [O_SPEECH.x, 1.25, O_SPEECH.z], w: 1.0, h: 0.8, pitch: 10 }
  V.reticule = { at: [1.62, 0.95, -0.3], w: 1.4, h: 1.15, yaw: -20, pitch: 6 }
  V.ipp = { at: [SEAT_B.x, 1.15, SEAT_B.z], w: 1.45, h: 1.1 }
  V.ostap = { at: [O_SPEECH.x, 1.55, O_SPEECH.z], w: 1.45, h: 1.1 }
  V.charush = { at: [SEAT_E.x, 1.15, SEAT_E.z], w: 1.45, h: 1.1, yaw: 40 }
  V.dyadyev = { at: [SEAT_F.x, 1.15, SEAT_F.z], w: 1.45, h: 1.1, yaw: -40 }
  V.kisl = { at: [SEAT_G.x, 1.15, SEAT_G.z], w: 1.45, h: 1.1, yaw: -30 }

  let samSt = ''
  let samCue = 0
  let cheeks = 0
  let cheeksTo = 0
  let pieOn = false
  k.flagHooks.push((f) => {
    for (const a of actors) {
      const key = (a.alt && f[a.alt]) || f[a.flag] || ''
      const want = a.acts[key] ? key : ''
      if (want === a.st) continue
      a.st = want
      if (!want) {
        a.cue.next()
        a.d.root.visible = false
        a.seatAt = null
        continue
      }
      enter(a, want)
    }
    // лишний стул — когда за ним сидят
    chairG.visible = actors.some((a) => a.d.root.visible && a.seatAt === SEAT_G) || ['sit', 'happy', 'pay'].includes(f.kisl ?? '')
    // чай, пирожки, телятина; деньги; хлебные шарики
    tea.visible = f.tea === '1'
    pies.visible = f.tea === '1' || f.pies === '1'
    const cash = Number(f.cash ?? 0)
    const steps = [30, 38, 88, 288, 488, 500]
    bundles.forEach((b, i) => (b.visible = cash >= steps[i]))
    balls.visible = f.balls === '1' || f.charush === 'balls'
    // предметы в руках
    if (f.ostap === 'book') {
      hold(book, ost, 'L', [0, -0.07, 0.04], [70, 0, 0])
      hold(pencil, ost, 'R', [0, -0.07, 0.03], [0, 0, 60])
      book.visible = pencil.visible = true
    } else book.visible = pencil.visible = false
    pieOn = f.ipp === 'pie'
    if (pieOn) hold(pie, ipp, 'R', [0, -0.08, 0.04])
    pie.visible = pieOn
    if (f.b14 === 'reticule') {
      hold(reticule, bur, 'R', [0, -0.06, 0.03])
      reticule.visible = true
    } else if (cash >= 500 && f.reticule === '1') {
      k.root.add(reticule)
      reticule.position.set(CASH[0] - 0.28, TABLE.h + 0.08, CASH[2] + 0.12)
      reticule.rotation.set(0, 0.4, 0)
      reticule.visible = true
    } else reticule.visible = false
    if (f.p14 === 'money') {
      hold(fifty, pol, 'R', [0, -0.08, 0.04], [0, 0, 80])
      fifty.visible = true
    } else fifty.visible = false
    // «надувайте щеки»
    cheeksTo = f.ipp === 'cheeks' || f.ipp === 'nod' ? 1 : 0
    // самовар: несёт гадалка, перенимает Остап и ставит на стол (samovar=table — уже стоит)
    const s = f.samovar === 'table' ? '' : f.ostap === 'samovar' ? 'ostap' : f.b14 === 'samovar' ? 'bour' : ''
    if (s !== samSt) {
      samSt = s
      samCue++
      const my = samCue
      if (s === 'bour') {
        bur.torso.add(carried)
        carried.position.set(0, -0.34, 0.3)
        carried.rotation.set(0, 0, 0)
        carried.visible = true
      } else if (s === 'ostap') {
        carried.visible = true
        void (async () => {
          // перенял на ходу — и к столу
          if (ticked && bur.root.visible) {
            await ost.wait(0.5)
            if (my !== samCue) return
          }
          ost.torso.add(carried)
          carried.position.set(0, -0.32, 0.32)
          carried.rotation.set(0, 0, 0)
          if (bur.root.visible) void bur.pose({ armL: ARMS.down, armR: ARMS.down, bow: 4 }, 0.5)
          if (ticked) {
            await ost.pose({ turn: 70 }, 0.4)
            if (my !== samCue) return
            await ost.walkTo(-0.52, 0.42, 0.9)
            if (my !== samCue) return
            await ost.pose({ turn: 180 }, 0.4)
          } else ost.place(-0.52, 0.42, 180)
          if (my !== samCue) return
          await ost.pose({ bow: 34, armL: [70, -20, 40, -20], armR: [70, -20, 40, -20] }, 0.5)
          if (my !== samCue) return
          carried.visible = false
          R.samT.visible = true
          await ost.pose({ bow: 4, armL: ARMS.down, armR: ARMS.down }, 0.5)
        })()
      } else carried.visible = false
    }
    if (samSt === 'bour' || (samSt === 'ostap' && carried.visible)) R.samK.visible = false
    if (samSt) R.samK.visible = false

    // виды на говорящих и на героев
    const A = (d: Doll) => actors.find((a) => a.d === d)!
    aimAt('ipp', A(ipp))
    aimAt('ostap', A(ost))
    aimAt('bour', A(bur))
    aimAt('polesov', A(pol))
    aimAt('charush', A(cha), { yaw: f.charush === 'shake' ? 10 : 55 })
    aimAt('dyadyev', A(dya), { yaw: ['enter', 'aside', 'think'].includes(f.dyadyev ?? '') ? 0 : -40 })
    aimAt('kisl', A(kis), { yaw: ['sit', 'happy', 'pay'].includes(f.kisl ?? '') ? -28 : 20 })
    if (f.ostap === 'book') V.receipts = { at: [O_SPEECH.x + 0.05, 1.2, O_SPEECH.z + 0.1], w: 0.95, h: 0.75, pitch: 14, yaw: -8 }
    // пара Остап — Полесов: середина между ними
    if (ost.root.visible && pol.root.visible) {
      const oa = A(ost).acts[A(ost).st]?.at
      const pa = A(pol).acts[A(pol).st]?.at
      if (oa && pa) V.pair = { at: [(oa.x + pa.x) / 2, 1.3, (oa.z + pa.z) / 2], w: Math.max(2.2, Math.abs(oa.x - pa.x) + 1.4), h: 1.8, pitch: 5 }
    }
    // гадалка уходит во двор / гости уходят: дверь во двор открывается
    if (!ticked) for (const a of actors) if (a.d.root.visible) a.d.update(clock, 0)
  })

  // гл. XIV: вечером в комнате много народу — мягкий тёплый отсвет спереди: справа (где Остап толкует
  // с Полесовым) и слева, у диванчика и у входа из кухни, чтобы лица не тонули
  const fill14 = point(k, [0.35, 1.8, 1.2], '#ffc890', 0, 6, 1.4)
  const fill14b = point(k, [-2.6, 1.9, -0.55], '#ffc890', 0, 5, 1.4)
  // Полесов — «черное лицо» и тёмный пиджак: у него свой тёплый подсвет спереди (идёт за ним),
  // иначе в полутени комнаты от него остаётся один силуэт
  const polKey = point(k, [0, 1.5, 0], '#ffd6a8', 0, 2.2, 1.6)
  // Этот свет есть в сцене только в вечер главы XIV: невидимый свет не утяжеляет шейдеры главы X.
  // Появившись (до «проявки» сцены), он остаётся до её смены — иначе шейдеры пересобирались бы посреди сцены.
  let eve14 = false
  let lit14 = false
  const latch14 = () => {
    if (!lit14 && eve14 && actors.some((a) => a.d.root.visible)) lit14 = true
    fill14.visible = fill14b.visible = polKey.visible = lit14
  }
  latch14()
  k.timed.push((time) => {
    eve14 = time === 'evening'
    latch14()
  })
  k.flagHooks.push(() => latch14())
  // дверь во двор: открыта, пока кто-то проходит
  let doorA = 0
  const tmp = new THREE.Vector3()
  k.anim((t, dt) => {
    let near = false
    for (const a of actors) {
      if (!a.d.root.visible) continue
      const p = a.d.root.position
      if (p.z < -2.2 && p.x < -3.7 && p.x > -4.6) near = true
    }
    const any = actors.some((a) => a.d.root.visible)
    fill14.intensity = any && eve14 ? 1.3 : 0
    fill14b.intensity = any && eve14 ? 1.1 : 0
    if (lit14 && pol.root.visible) {
      const r = pol.root.rotation.y
      polKey.position.set(pol.root.position.x + Math.sin(r) * 0.85, 1.5, pol.root.position.z + Math.cos(r) * 0.85)
      polKey.intensity = eve14 ? 0.9 : 0
    } else polKey.intensity = 0
    const want = near ? 80 : 0
    if (near || doorA > 0.5) {
      doorA += (want - doorA) * (1 - Math.exp(-dt * 4))
      R.yardDoor.rotation.y = doorA * D2R
    }
    // щёки «гиганта мысли»
    cheeks += (cheeksTo - cheeks) * (1 - Math.exp(-dt * 3))
    ipp.head.scale.x = HEAD_X * (1 + cheeks * 0.16)
    ipp.head.scale.z = HEAD_X * (1 + cheeks * 0.05)
    // игра кукол
    const ostSt = actors[1].st
    if (ost.root.visible) {
      const v = ost.v
      if (ostSt === 'speech') {
        v.armR0 = 120 + Math.sin(t * 1.6) * 30
        v.armR2 = 30 + Math.max(0, Math.sin(t * 2.1)) * 50
        v.headY = Math.sin(t * 0.7) * 22
        if (Math.sin(t * 1.3) > -0.4) ost.say(0.4)
      } else if (ostSt === 'pace') {
        // «Он прошелся по комнате, как барс»: от окна к окну
        const p = ost.root.position
        const goal = (Math.floor(t / 3.2) % 2) * 3.4 - 2.0
        if (Math.abs(p.x - goal) > 0.05 && ticked) {
          const dir = Math.sign(goal - p.x)
          p.x += dir * Math.min(Math.abs(goal - p.x), dt * 1.15)
          v.turn = dir > 0 ? 90 : -90
          v.legL0 = Math.sin(t * 8) * 22
          v.legR0 = -Math.sin(t * 8) * 22
        } else {
          v.legL0 = v.legR0 = 0
        }
      } else if (ostSt === 'frolic') {
        v.armR0 = 150 + Math.sin(t * 5) * 20
        v.armL0 = 150 + Math.sin(t * 5 + 2) * 20
        v.twist = Math.sin(t * 3) * 20
        v.lean = Math.sin(t * 3) * 6
      } else if (ostSt === 'talk' || ostSt === 'alone' || ostSt === 'charush' || ostSt === 'youth' || ostSt === 'aside' || ostSt === 'kisl') {
        v.armR0 = (ostSt === 'alone' ? 60 : 62) + Math.sin(t * 2.2) * 14
      }
    }
    // Полесов дрожит; объясняет путано
    const polSt = actors[3].st
    if (pol.root.visible) {
      if (polSt === 'explain') {
        pol.v.armR0 = 80 + Math.sin(t * 4.2) * 30
        pol.v.armL0 = 60 + Math.sin(t * 3.1 + 1) * 30
        pol.v.headY = Math.sin(t * 1.7) * 20
        pol.say(0.3)
      } else if (polSt === 'march' || polSt === 'string') pol.v.lean = Math.sin(t * 23) * 0.6
      else if (polSt === 'joy') pol.v.bow = 8 + Math.sin(t * 11) * 2
    }
    // Кислярский дрожит
    if (kis.root.visible) {
      const ks = actors[6].st
      kis.life = ks === 'marble' ? 0 : 1
      if (ks === 'tremble') {
        kis.v.lean = Math.sin(t * 31) * 1.6
        kis.v.headZ = Math.sin(t * 27) * 3
      } else if (ks === 'happy') kis.v.bow = -6 + Math.sin(t * 1.8) * 4
    }
    // Чарушников катает по столу хлебные шарики
    if (cha.root.visible && actors[4].st === 'balls') {
      cha.v.armR2 = ROLL[2] + Math.sin(t * 4) * 10
      cha.v.armL2 = ROLL[2] + Math.sin(t * 4 + 1.6) * 10
      ballList.forEach((b, i) => (b.rotation.x = t * (2 + i * 0.3)))
    }
    // «гигант мысли» ест холодную телятину; растерянно смотрит по сторонам
    const ist = actors[0].st
    if (ipp.root.visible) {
      if (ist === 'veal') {
        const q = (t * 0.35) % 1
        const up = smooth(0.1, 0.3, q) * (1 - smooth(0.55, 0.8, q))
        for (let c = 0; c < 4; c++) ipp.v['armR' + c] = lerp(EAT[c] ?? 0, MOUTH[c] ?? 0, up)
      } else if (ist === 'rise') ipp.v.headY = Math.sin(t * 0.9) * 40
      else if (ist === 'wink') ipp.v.headZ = 14 + Math.max(0, Math.sin(t * 6)) * 8
    }
    // гадалка в объятиях: прижимается
    if (bur.root.visible && actors[2].st === 'hug') bur.v.bow = -4 + Math.sin(t * 2) * 2
    void tmp
  })
  return { actors, ipp, ost, bur, pol, cha, dya, kis, nik, vla, sitP, stP, aimAt, ticked: () => ticked, clock: () => clock }
}

// ═══════════════════════════════════════════════════════════════════════════════════════════════
//  Глава XIX «Баллотировка по-европейски»: Полесов отводит душу с гадалкой и попугаем; «К концу недели все
//  собрались у Елены Станиславовны в комнате с попугаем» — выборы губернатора, городского головы, попечителя
//  учебного округа «по-европейски — закрыто», бумажками в пустую сахарницу; ужин с водкой Полесова и грибками;
//  забытый Полесов плачет в углу у попугая и видит себя брандмейстером; Кислярского травят. Куклы — те же, что
//  в главе XIV (новые состояния — в их таблицах); реквизит и видение строятся, когда сцене впервые приходят флаги
//  главы XIX, — прежние главы за них не платят.
// ═══════════════════════════════════════════════════════════════════════════════════════════════

/** Угол у попугая: «В углу, возле попугая, стоял вконец расстроенный Полесов». */
const P_CORNER: Spot = { x: 1.42, z: -1.92, turn: -58 }
/** Где Елена Станиславовна целует Полесова «в закопченный лоб». */
const B_KISS: Spot = { x: 0.92, z: -0.38, turn: 64 }
const P_KISSED: Spot = { x: 1.3, z: -0.2, turn: -112 }
/** Дядьев «гордо рассматривал свои сапоги» — встал из-за стола, сапоги на виду. */
const D_BOOTS: Spot = { x: 0.66, z: -1.72, turn: 22 }
/** Кислярский «ухватился за спинку стула» — стоит за своим стулом у левого торца. */
const K_GRIP: Spot = { x: -2.17, z: -0.7, turn: 90 }
/** «Чарушников объявил себя «центром»» — встал посредине, за столом. */
const C_CENTER: Spot = { x: -0.55, z: -2.02, turn: 0 }
/** Табурет у диванчика: рюмки Никеши и Влади (к ужину молодые люди остаются «в уголке»). */
const STOOL: P2 = [-2.5, 0.64]
/** Кислярский входит из кухни — Полесов наседает на него. */
const K_IN: Spot = { x: -2.34, z: 0.46, turn: 52 }
const P_PESTER: Spot = { x: -1.55, z: 1.0, turn: -124 }
/** Пустая сахарница — посреди стола. */
const SUGAR: V3 = [TABLE.x + 0.02, TABLE.h + 0.004, TABLE.z + 0.04]
/** Видение брандмейстера — далеко за домом. */
const VX = 60

const WRITE19: Arm = [52, -8, 80, -40]
const TEMPLE: Arm = [118, -14, 152, -56]
const SOB: Arm = [84, -26, 150, -62]
const AKIMBO: Arm = [26, 34, 96, 40]
const TOAST: Arm = [118, -12, 46, -10]
const SPREAD: Arm = [44, 34, 36, 0]
const FINGER: Arm = [132, -6, 72, 0]
const GRIP: Arm = [58, -4, 18, 0]

interface Rig19 {
  views: Record<string, View3D>
  parrot: ParrotRig
  lamp: LampRig
}

/** Бумажный листок «баллотировки». */
function slipMesh(k: Kit, m: THREE.Material, parent: THREE.Object3D): THREE.Mesh {
  const s = k.plane(0.06, 0.04, m, 0, 0, 0, { parent, rx: -90 })
  s.castShadow = false
  return s
}

/** Список выбранных: губерния по местам (рукою Дядьева). */
function listTex(): THREE.CanvasTexture {
  return canvasTex('bour-list19', 384, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#ece4cc'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = 'rgba(60,70,110,0.3)'
    for (let y = 40; y < h; y += 26) {
      ctx.beginPath()
      ctx.moveTo(16, y)
      ctx.lineTo(w - 16, y)
      ctx.stroke()
    }
    const rows = [
      'Губернатор — Дядьев',
      'Городской голова — Чарушников',
      'Попечитель учебн. округа — Распопов',
      'Председ. биржевого комитета — Кислярский',
      'Полицмейстер —',
      'Зав. пробирной палатой —',
      'Акцизный, податной, фабричный —',
      'Окружной прокурор —',
      'Председатель, секретарь и члены суда —',
      'Земская и купеческая управы —',
      'Попечительство о детях —',
      'Мещанская управа —',
      '«Капля молока», «Белый цветок» — Е. С. Боур',
      'Особ. поручения — Никеша, Владя',
      'Секретарь головы — Черкесов',
    ]
    ctx.fillStyle = 'rgba(34,36,70,0.9)'
    ctx.font = `italic 400 17px ${SERIF}`
    ctx.textBaseline = 'alphabetic'
    rows.forEach((r, i) => {
      ctx.save()
      ctx.translate(18, 36 + i * 26 - 3)
      ctx.rotate(-0.012 + rnd() * 0.012)
      ctx.fillText(r, 0, 0, w - 34)
      ctx.restore()
    })
    stains(ctx, w, h, rnd, 4, 0.14, 0.3)
  })
}

/** Этикетка водки из «Октября». */
function vodkaTex(): THREE.CanvasTexture {
  return canvasTex('bour-vodka19', 128, 96, (ctx, w, h) => {
    ctx.fillStyle = '#e8e0c8'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = RED
    ctx.lineWidth = 4
    ctx.strokeRect(4, 4, w - 8, h - 8)
    fitText(ctx, 'ВОДКА', w / 2, 36, 26, w - 20, { color: RED })
    fitText(ctx, '40°', w / 2, 66, 22, w - 20, { color: INK })
  })
}

/** Фасад городского театра, охваченного огнём (видение). */
function theaterTex(): THREE.CanvasTexture {
  return canvasTex('bour-theater19', 512, 128, (ctx, w, h) => {
    ctx.fillStyle = '#d8c8a4'
    ctx.fillRect(0, 0, w, h)
    fitText(ctx, 'ГОРОДСКОЙ ТЕАТР', w / 2, h / 2 + 4, 70, w - 50, { color: '#3a2a1e' })
  })
}

function chapter19(k: Kit, C: Cast14, R: Rig19): void {
  const V = R.views
  const { ipp, ost, bur, pol, cha, dya, kis, nik, vla, sitP, stP } = C
  void ipp
  void ost
  const by = (d: Doll) => C.actors.find((a) => a.d === d)!
  const aBur = by(bur)
  const aPol = by(pol)
  const aCha = by(cha)
  const aDya = by(dya)
  const aKis = by(kis)
  const aNik = by(nik)
  const aVla = by(vla)
  const at = (x: number, z: number, turn: number): Spot => ({ x, z, turn })
  const seat = (s: Spot, turn: number, extra: Pose, view: Partial<Act> = {}): Act => ({ at: { ...s, turn }, seat: CHAIR_SEAT, pose: sitP(extra), ...view })
  const stand = (s: Spot, extra: Pose, view: Partial<Act> = {}): Act => ({ at: s, pose: stP(extra), ...view })
  const GO: Act = { at: at(-4.3, -2.3, 0), pose: stP(), walk: 0.9, exit: true }
  const couch19 = (s: Spot, extra: Pose): Act => ({ at: s, seat: COUCH_SEAT, pose: sitP({ armL: ARMS.lap, armR: ARMS.lap, ...extra }), vy: 40, vw: 1.5 })

  // ── гадалка: днём — за столом с Полесовым; вечером — у правого торца ──
  Object.assign(aBur.acts, {
    talk19: seat(SEAT_A, 40, { head: [20, 4, 0] }, { vy: 18 }),
    shrug19: seat(SEAT_A, 40, { armL: SPREAD, armR: [44, -34, 36, 0], head: [12, -6, 12], bow: -2 }, { vy: 18 }),
    nod19: seat(SEAT_A, 40, { armL: ARMS.chest, armR: ARMS.chest, head: [10, 20, 0] }, { vy: 18 }),
    hero19: seat(SEAT_A, 30, { armL: CHEST, armR: CHEST, head: [0, -22, -12], bow: -6 }, { vy: 14 }),
    sit19: seat(SEAT_F, -90, { head: [-14, 4, 0] }, { vy: -40 }),
    pity19: seat(SEAT_F, -90, { head: [-24, 8, 10], armR: CHEEK, bow: 8 }, { vy: -40 }),
    propose19: seat(SEAT_F, -90, { head: [-20, -4, 0], armR: [76, -12, 40, 0] }, { vy: -40 }),
    vote19: seat(SEAT_F, -90, { bow: 16, head: [0, 22, 0], armR: WRITE19, armL: [40, -10, 50, -20] }, { vy: -40 }),
    glad19: seat(SEAT_F, -90, { armL: CHEST, armR: ARMS.lap, head: [-10, -12, 8], bow: -4 }, { vy: -40 }),
    timid19: seat(SEAT_F, -90, { bow: 10, head: [-24, 14, 0], armL: [40, -14, 64, -34], armR: [40, -14, 64, -34] }, { vy: -40 }),
    temples19: seat(SEAT_F, -90, { bow: -4, head: [40, -10, 0], armL: TEMPLE, armR: TEMPLE }, { vy: -50 }),
    rise19: stand(at(0.82, -0.52, 60), { armL: CHEST, armR: [60, 30, 30, 0], head: [10, -6, 0] }, { walk: 0.6, vy: -30, vw: 1.8 }),
    kiss19: stand(B_KISS, { bow: -12, head: [0, -28, 0], armL: [108, -10, 64, -30], armR: [108, -10, 64, -30] }, { vy: -24, vw: 1.8 }),
    plead19: stand(at(0.86, -0.46, -108), { armL: SPREAD, armR: [44, -34, 36, 0], head: [0, -6, 0] }, { vy: -30, vw: 1.8 }),
    go19: GO,
  })
  // ── Полесов ──
  Object.assign(aPol.acts, {
    talk19: seat(SEAT_F, -90, { armR: [60, -10, 50, -20], head: [0, -6, 0] }, { vy: -36 }),
    ask19: seat(SEAT_F, -90, { bow: 16, armL: [50, -10, 60, -30], armR: [50, -10, 60, -30], head: [0, 4, 0] }, { vy: -36 }),
    hero19: stand(at(0.98, -0.32, -112), { armR: RAISE, armL: [60, 20, 40, 0], head: [0, -10, 0] }, { walk: 0.9, vy: -36, vw: 1.8 }),
    go19: { ...GO, walk: 1.6 },
    pester19: stand(P_PESTER, { armR: [78, -10, 70, -30], armL: [50, 30, 60, 0], bow: 10, head: [0, 6, 0] }, { vy: -10, vw: 2.0 }),
    boil19: stand(at(1.1, -0.1, -112), { armL: AKIMBO, armR: AKIMBO, bow: -4, head: [-10, -6, 0] }, { walk: 0.9, vy: -36 }),
    shout19: stand(at(1.1, -0.1, -112), { armR: RAISE, armL: [150, -14, 30, 0], bow: -8, head: [0, -14, 0] }, { vy: -36 }),
    eager19: stand(at(1.1, -0.1, -112), { armR: [86, -10, 30, 0], armL: [80, 10, 30, 0], bow: 10, head: [0, 0, 0] }, { vy: -36 }),
    cheer19: stand(at(1.1, -0.1, -112), { armR: [96, 30, 10, 0], armL: [30, 10, 40, 0], bow: -6, head: [-30, -10, 0] }, { vy: -36 }),
    count19: stand(at(0.3, 0.42, -62), { armL: [64, -16, 70, -40], armR: [64, -6, 60, -30], bow: 16, head: [0, 24, 0] }, { walk: 0.7, vy: -20, vw: 1.8 }),
    urn19: stand(at(0.18, 0.28, -150), { armL: [70, -16, 60, -30], armR: [76, -4, 40, -20], bow: 30, head: [0, 30, 0] }, { walk: 0.7, vy: -24, vw: 1.8 }),
    secret19: stand(at(0.6, 0.35, -100), { armR: [110, -40, 130, -60], armL: ARMS.down, bow: 4, head: [-20, 0, 6] }, { walk: 0.8, vy: -30 }),
    sup19: seat(SEAT_G, -44, { armR: EAT, armL: [40, -6, 50, -20], head: [0, 6, 0] }, { vy: -30 }),
    corner19: stand(P_CORNER, { armR: SOB, armL: ARMS.down, bow: 18, head: [0, 26, 0] }, { walk: 0.6, vy: 2, vw: 1.9 }),
    me19: stand(P_CORNER, { armR: [40, -10, 60, -30], armL: [40, 10, 60, -30], bow: -4, head: [0, -10, 0] }, { vy: 2, vw: 1.9 }),
    near19: stand(P_KISSED, { armL: ARMS.down, armR: SOB, bow: 12, head: [0, 18, 0] }, { walk: 0.5, vy: -34, vw: 1.8 }),
    kissed19: stand(P_KISSED, { armL: ARMS.down, armR: ARMS.down, bow: 24, head: [0, 26, 0] }, { vy: -34, vw: 1.8 }),
    rasp19: stand(P_KISSED, { armL: SPREAD, armR: [44, -34, 36, 0], bow: 2, head: [0, -4, 14] }, { vy: -34, vw: 1.8 }),
    fire19: stand(P_KISSED, { armL: [120, 20, 40, 0], armR: [120, -20, 40, 0], bow: -6, head: [0, -16, 0] }, { vy: -34, vw: 1.8 }),
    want19: stand(P_KISSED, { armL: RAISE, armR: [150, -14, 30, 0], bow: -12, head: [0, -24, 0] }, { vy: -34, vw: 1.8 }),
    laugh19: stand(at(1.46, -1.02, -100), { armL: AKIMBO, armR: [60, -10, 50, -20], bow: -8, head: [-10, -10, 0] }, { walk: 0.7, vy: 8 }),
    planes19: stand(at(1.46, -1.02, -100), { armL: AKIMBO, armR: [130, -10, 40, 0], bow: -4, head: [0, -8, 0] }, { vy: 8 }),
    right19: stand(at(1.46, -1.02, -100), { armL: ARMS.down, armR: ARMS.down, bow: -14, head: [0, -20, 0] }, { vy: 8 }),
    go19e: { ...GO, walk: 1.0 },
  })
  // ── Дядьев ──
  Object.assign(aDya.acts, {
    sit19: seat(SEAT_B, 0, { armL: [50, -10, 50, -20], armR: [50, 10, 50, -20], head: [0, 4, 0] }, { vy: 0 }),
    calm19: seat(SEAT_B, 18, { armR: [70, 20, 20, -40], armL: [50, -10, 50, -20], head: [40, 4, 0] }, { vy: 6 }),
    speak19: seat(SEAT_B, 0, { armR: [74, -14, 40, -10], armL: [50, -10, 50, -20], head: [0, -4, 0] }, { vy: 0 }),
    honor19: stand(at(0.02, -1.97, 0), { armL: CHEST, armR: [40, -10, 60, -30], bow: 10, head: [0, 10, 0] }, { walk: 0.5, vy: 0 }),
    boots19: stand(D_BOOTS, { armL: BELLY, armR: BELLY, bow: 24, head: [0, 40, 0] }, { walk: 0.5, vy: -20 }),
    deign19: stand(D_BOOTS, { armL: BELLY, armR: [70, -20, 40, -10], bow: 0, head: [-30, -6, 0] }, { vy: -20 }),
    vote19: seat(SEAT_B, 0, { bow: 16, head: [0, 22, 0], armR: WRITE19, armL: [40, -10, 50, -20] }, { vy: 0 }),
    gov19: seat(SEAT_B, 0, { armR: [70, 30, 30, 0], armL: [50, -10, 50, -20], head: [40, -6, 0], bow: -6 }, { vy: 6 }),
    mild19: seat(SEAT_B, 0, { armR: [60, -20, 30, 0], armL: [50, -10, 50, -20], head: [-40, 6, 0] }, { vy: -6 }),
    ask19: seat(SEAT_B, 20, { armR: [70, 26, 30, 0], armL: [50, -10, 50, -20], head: [40, 0, 0] }, { vy: 10 }),
    venom19: seat(SEAT_B, 0, { bow: 12, armR: FINGER, armL: [50, -10, 50, -20], head: [-20, 8, 6] }, { vy: 0 }),
    war19: seat(SEAT_B, 0, { bow: 14, armR: [80, -10, 50, -10], armL: [64, 10, 50, -10], head: [0, 2, 0] }, { vy: 0 }),
    go19: GO,
  })
  // ── Чарушников ──
  Object.assign(aCha.acts, {
    sit19: seat(SEAT_A, 0, { head: [0, 4, 0] }, { vy: 0 }),
    puff19: seat(SEAT_A, 0, { bow: -8, armL: BELLY, armR: BELLY, head: [10, -10, 0] }, { vy: 0 }),
    cough19: seat(SEAT_A, 0, { armR: MOUTH, armL: ARMS.lap, head: [10, 12, 0] }, { vy: 0 }),
    grand19: seat(SEAT_A, 0, { armR: RAISE, armL: BELLY, head: [0, -14, 0], bow: -6 }, { vy: 0 }),
    red19: stand(at(-1.25, -2.0, 8), { armR: FINGER, armL: BELLY, bow: -4, head: [-26, -6, 0] }, { walk: 0.5, vy: 0 }),
    away19: stand(at(-1.25, -2.0, 8), { armR: ARMS.down, armL: BELLY, bow: 0, head: [-62, 0, 0] }, { vy: 0 }),
    euro19: seat(SEAT_A, 0, { armR: [70, -20, 50, -10], armL: BELLY, head: [-50, -4, 0] }, { vy: 0 }),
    vote19: seat(SEAT_A, 0, { bow: 16, head: [0, 22, 0], armR: WRITE19, armL: [40, -10, 50, -20] }, { vy: 0 }),
    spat19: seat(SEAT_A, 0, { bow: 26, head: [0, 30, 0], armL: ARMS.lap, armR: ARMS.lap }, { vy: 0 }),
    alive19: seat(SEAT_A, 0, { bow: -6, armR: [84, -10, 40, 0], armL: BELLY, head: [0, -10, 0] }, { vy: 0 }),
    bloom19: seat(SEAT_A, 0, { bow: -10, armL: SPREAD, armR: [44, -34, 36, 0], head: [10, -16, 0] }, { vy: 0 }),
    refresh19: seat(SEAT_A, 0, { armR: [80, 30, 20, 0], armL: BELLY, head: [50, -4, 0], bow: -4 }, { vy: 0 }),
    allow19: seat(SEAT_A, 0, { armR: FINGER, armL: [70, 20, 40, 0], head: [40, -10, 0], bow: -8 }, { vy: 0 }),
    grant19: seat(SEAT_A, 0, { armR: [60, 30, 20, 0], armL: BELLY, head: [30, -10, 0], bow: -6 }, { vy: 0 }),
    mush19: seat(SEAT_A, 0, { armR: MOUTH, armL: [40, -6, 50, -20], head: [0, 6, 14], bow: 8 }, { vy: 0 }),
    bait19: seat(SEAT_A, 0, { armR: [96, -40, 20, 0], armL: BELLY, head: [-36, -4, 0], bow: 4 }, { vy: 0 }),
    kadet19: seat(SEAT_A, 0, { armR: [60, -20, 40, -20], armL: ARMS.lap, head: [-20, 22, 0], bow: 14 }, { vy: 0 }),
    demo19: seat(SEAT_A, 0, { armR: FINGER, armL: BELLY, head: [0, -8, 0], bow: -4 }, { vy: 0 }),
    center19: stand(C_CENTER, { armL: CHEST, armR: BELLY, bow: -8, head: [0, -14, 0] }, { walk: 0.5, vy: 0 }),
    sup19: seat(SEAT_A, 0, { armR: EAT, armL: [40, -6, 50, -20], head: [0, 6, 0] }, { vy: 0 }),
    go19: GO,
  })
  // ── Кислярский ──
  Object.assign(aKis.acts, {
    in19: stand(K_IN, { armL: ARMS.front, armR: ARMS.front, head: [10, 0, 0] }, { vy: 14, vw: 1.6 }),
    black19: stand(K_IN, { armL: CHEST, armR: CHEST, bow: 14, head: [16, 24, 0] }, { vy: 14, vw: 1.6 }),
    fear19: stand(K_IN, { armL: CHEST, armR: CHEST, bow: -4, head: [30, -6, 0] }, { vy: 14, vw: 1.6 }),
    sit19: seat(SEAT_E, 90, { head: [0, 4, 0] }, { vy: 40 }),
    yes19: seat(SEAT_E, 90, { armL: [44, -14, 70, -40], armR: [44, -14, 70, -40], head: [0, 10, 0], bow: -4 }, { vy: 40 }),
    abst19: seat(SEAT_E, 90, { armL: ARMS.lap, armR: ARMS.lap, head: [-30, 26, 10], bow: 14 }, { vy: 40 }),
    vote19: seat(SEAT_E, 90, { bow: 16, head: [0, 22, 0], armR: WRITE19, armL: [40, -10, 50, -20] }, { vy: 40 }),
    congrat19: seat(SEAT_E, 90, { armR: [84, 24, 20, 0], armL: ARMS.lap, head: [40, -6, 0], bow: -4 }, { vy: 40 }),
    toast19: seat(SEAT_E, 90, { armR: TOAST, armL: ARMS.lap, head: [10, -8, 0], bow: -2 }, { vy: 40 }),
    baited19: seat(SEAT_E, 90, { armL: [64, 24, 96, 0], armR: [64, -24, 96, 0], head: [0, 0, 0], bow: -8 }, { vy: 40 }),
    grip19: stand(K_GRIP, { armL: GRIP, armR: GRIP, bow: -2, head: [0, -10, 0] }, { walk: 0.5, vy: 40, vw: 1.6 }),
    octo19: stand(K_GRIP, { armL: GRIP, armR: GRIP, bow: -10, head: [0, -22, 0] }, { vy: 40, vw: 1.6 }),
    worry19: seat(SEAT_E, 90, { armL: CHEST, armR: CHEST, head: [10, -4, 0], bow: 10 }, { vy: 40 }),
    sup19: seat(SEAT_E, 90, { armR: EAT, armL: [40, -6, 50, -20], head: [0, 6, 0] }, { vy: 40 }),
    go19: GO,
  })
  // ── Никеша и Владя: на диванчике в уголке; к ужину — за стол ──
  const youth = (seatN: Spot, seatV: Spot) => ({
    couch19: [couch19(seatN, { head: [30, 6, 0] }), couch19(seatV, { head: [40, 6, 0] })],
    sure19: [couch19(seatN, { head: [30, -10, 0], bow: -8, armL: CHEST, armR: CHEST }), couch19(seatV, { head: [40, -10, 0], bow: -8, armL: CHEST, armR: CHEST })],
    offer19: [stand(at(-2.55, -0.36, 96), { armR: RAISE, armL: [100, 20, 40, 0], bow: -6, head: [0, -10, 0] }, { vy: 40, vw: 1.6 }), stand(at(-2.5, 0.34, 88), { armR: RAISE, armL: [100, 20, 40, 0], bow: -6, head: [0, -10, 0] }, { vy: 40, vw: 1.6 })],
    vote19: [couch19(seatN, { bow: 16, head: [0, 24, 0], armR: WRITE19 }), couch19(seatV, { bow: 16, head: [0, 24, 0], armR: WRITE19 })],
    sup19: [couch19(seatN, { armR: EAT, head: [20, 6, 0] }), couch19(seatV, { armR: [60, -10, 60, -20], head: [30, 6, 0] })],
    proud19: [couch19(seatN, { bow: -10, armL: CHEST, head: [20, -14, 0] }), couch19(seatV, { bow: -10, armL: CHEST, head: [30, -14, 0] })],
    bait19: [stand(at(-2.64, -0.28, 104), { armR: [96, 20, 10, 0], armL: AKIMBO, head: [0, 0, 0], bow: -4 }, { vy: 40, vw: 1.6 }), stand(at(-2.62, 0.22, 118), { armR: [96, -10, 10, 0], armL: [60, 20, 60, 0], head: [0, 0, 0], bow: -4 }, { vy: 40, vw: 1.6 })],
    go19: [GO, GO],
  })
  const Y = youth(COUCH_N, COUCH_V)
  for (const [name, [n, v]] of Object.entries(Y)) {
    aNik.acts[name] = n
    aVla.acts[name] = v
  }
  Object.assign(aVla.acts, {
    drunk19: couch19(COUCH_V, { armR: [104, -10, 50, 0], head: [30, -6, 10], bow: 4 }),
    agit19: couch19(COUCH_V, { armR: [150, 10, 30, 0], head: [30, 10, 0], bow: 10 }),
  })
  k.talker('dyadyev', dya)
  k.talker('nikesha', nik)
  k.talker('vladya', vla)
  k.talker('nikvla', nik)
  k.talker('nikvla', vla)

  // ═════ реквизит главы и видение — строятся при первых флагах главы XIX ═════
  let built = false
  /** Листки «баллотировки»: у мест (пишут) и в руках у Полесова (считает), в сахарнице. */
  let slipsAt: THREE.Mesh[] = []
  let slipsPile: THREE.Group | null = null
  let slipsUrn: THREE.Group | null = null
  let sugar: THREE.Group | null = null
  let supper: THREE.Group | null = null
  let three: THREE.Group | null = null
  let stool: THREE.Group | null = null
  let listS: THREE.Mesh | null = null
  let blush: THREE.Mesh | null = null
  let soot: THREE.Mesh | null = null
  let shavings: THREE.Group | null = null
  let vis: Vision | null = null
  let fall: THREE.Mesh[] = []
  let fallT = -1
  const SLIP_SEATS: P2[] = [
    [SEAT_A.x + 0.06, SEAT_A.z + 0.42],
    [SEAT_B.x - 0.06, SEAT_B.z + 0.42],
    [SEAT_E.x + 0.45, SEAT_E.z + 0.06],
    [SEAT_F.x - 0.45, SEAT_F.z - 0.06],
    [TABLE.x + 0.5, TABLE.z + 0.38],
  ]
  /** Откуда летят листки в сахарницу: от мест за столом, от Полесова и от молодых людей (дотянулись из уголка). */
  const FALL_FROM: P2[] = [...SLIP_SEATS, [TABLE.x - 0.85, TABLE.z + 0.5], [TABLE.x - 0.6, TABLE.z + 0.62]]

  const build = () => {
    built = true
    const paper = k.mat('#efe8d4', { rough: 0.95, side: THREE.DoubleSide })
    // листки на столе — у мест голосующих
    slipsAt = SLIP_SEATS.map(([x, z], i) => {
      const s = slipMesh(k, paper, k.root)
      s.position.set(x, TABLE.h + 0.008 + i * 0.0004, z)
      s.rotation.z = (i * 0.7) % 1.2
      s.visible = false
      return s
    })
    // пачка листков в руке Полесова
    slipsPile = k.group()
    for (let i = 0; i < 7; i++) {
      const s = slipMesh(k, paper, slipsPile)
      s.position.set(i * 0.004, i * 0.0025, -i * 0.003)
      s.rotation.z = i * 0.12
    }
    slipsPile.visible = false
    // пустая сахарница — урна «честной европейской баллотировки»; крышка отложена рядом
    sugar = k.group(SUGAR[0], SUGAR[1], SUGAR[2])
    {
      const china = k.mat('#ece6da', { rough: 0.25 })
      const gilt = k.mat('#c8a050', { rough: 0.35, metal: 0.8 })
      k.lathe(
        [
          [0.001, 0],
          [0.045, 0],
          [0.05, 0.012],
          [0.064, 0.05],
          [0.066, 0.08],
          [0.06, 0.098],
          [0.056, 0.098],
          [0.06, 0.08],
          [0.058, 0.05],
          [0.044, 0.016],
          [0.001, 0.014],
        ],
        china,
        0,
        0,
        0,
        { parent: sugar },
      )
      ring(0.061, 0.004, gilt, sugar, 0, 0.098, 0, [90, 0, 0], Math.PI * 2, false)
      for (const s of [-1, 1]) ring(0.022, 0.005, china, sugar, s * 0.07, 0.06, 0, [0, 0, 0], Math.PI, true)
      const lid = k.group(0.13, 0, 0.06, { parent: sugar })
      k.lathe(
        [
          [0.001, 0.03],
          [0.02, 0.028],
          [0.06, 0.012],
          [0.064, 0.0],
          [0.001, 0.0],
        ],
        china,
        0,
        0,
        0,
        { parent: lid },
      )
      k.ball(0.012, gilt, 0, 0.036, 0, { parent: lid, seg: 8 })
    }
    sugar.visible = false
    // листки в сахарнице
    slipsUrn = k.group(SUGAR[0], SUGAR[1] + 0.05, SUGAR[2], { parent: k.root })
    for (let i = 0; i < 7; i++) {
      const s = slipMesh(k, paper, slipsUrn)
      s.position.set(Math.sin(i * 2.3) * 0.02, i * 0.006, Math.cos(i * 1.7) * 0.02)
      s.rotation.set(-Math.PI / 2 + Math.sin(i) * 0.4, 0, i * 0.9)
    }
    slipsUrn.visible = false
    // летящие в сахарницу листки
    fall = Array.from({ length: 7 }, () => {
      const s = slipMesh(k, paper, k.root)
      s.visible = false
      return s
    })
    // ужин: водка Полесова из «Октября», рюмки, грибки, хлеб, тарелки
    supper = k.group(TABLE.x, TABLE.h + 0.004, TABLE.z)
    {
      const g = supper
      const glassM = k.mat('#d4dcd8', { rough: 0.04, metal: 0.15, transparent: true, opacity: 0.5 })
      const bottleM = k.mat('#c8d4cc', { rough: 0.06, metal: 0.2, transparent: true, opacity: 0.55 })
      const vodkaM = k.mat('#e8eee8', { rough: 0.05, transparent: true, opacity: 0.35 })
      const china = k.mat('#ece6da', { rough: 0.28 })
      const label = k.mat('#ffffff', { map: vodkaTex(), rough: 0.8 })
      const cap = k.mat(RED, { rough: 0.6 })
      for (const [bx, bz, full] of [
        [0.12, -0.02, 1],
        [-0.36, 0.06, 0.45],
      ] as const) {
        k.lathe(
          [
            [0.001, 0],
            [0.038, 0],
            [0.04, 0.02],
            [0.04, 0.17],
            [0.03, 0.21],
            [0.014, 0.24],
            [0.013, 0.3],
            [0.001, 0.3],
          ],
          bottleM,
          bx,
          0,
          bz,
          { parent: g },
        )
        k.cyl(0.036, 0.036, 0.17 * full, vodkaM, bx, 0.01, bz, { parent: g, seg: 12, cast: false })
        const lb = k.cyl(0.0405, 0.0405, 0.07, label, bx, 0.06, bz, { parent: g, seg: 16, cast: false })
        lb.rotation.y = -0.6
        k.cyl(0.015, 0.015, 0.02, cap, bx, 0.296, bz, { parent: g, seg: 8 })
      }
      // рюмки — у мест
      const seats: P2[] = [
        [SEAT_A.x - TABLE.x + 0.18, SEAT_A.z - TABLE.z + 0.44],
        [SEAT_B.x - TABLE.x - 0.18, SEAT_B.z - TABLE.z + 0.44],
        [SEAT_E.x - TABLE.x + 0.4, SEAT_E.z - TABLE.z - 0.16],
        [SEAT_F.x - TABLE.x - 0.4, SEAT_F.z - TABLE.z + 0.16],
        [SEAT_G.x - TABLE.x - 0.34, SEAT_G.z - TABLE.z + 0.4],
      ]
      for (const [x, z] of seats) {
        k.lathe(
          [
            [0.001, 0],
            [0.02, 0],
            [0.02, 0.006],
            [0.004, 0.012],
            [0.004, 0.04],
            [0.016, 0.05],
            [0.02, 0.085],
            [0.018, 0.085],
            [0.001, 0.055],
          ],
          glassM,
          x,
          0,
          z,
          { parent: g, cast: false },
        )
        k.cyl(0.075, 0.065, 0.01, china, x + (x < 0 ? 0.12 : -0.12), 0, z + 0.02, { parent: g, seg: 16 })
      }
      // грибки на блюде, хлеб
      k.cyl(0.13, 0.11, 0.014, china, -0.08, 0, 0.22, { parent: g, seg: 20 })
      const shroom = k.mat('#6a4a2e', { rough: 0.35 })
      const stem = k.mat('#d8c8a8', { rough: 0.6 })
      for (let i = 0; i < 11; i++) {
        const a = i * 2.4
        const r = i ? 0.035 + (i % 3) * 0.022 : 0
        k.ball(0.017, shroom, -0.08 + Math.cos(a) * r, 0.03 + (i % 2) * 0.006, 0.22 + Math.sin(a) * r, { parent: g, scale: [1, 0.55, 1], seg: 8, cast: false })
        k.cyl(0.006, 0.007, 0.016, stem, -0.08 + Math.cos(a) * r, 0.014, 0.22 + Math.sin(a) * r, { parent: g, seg: 5, cast: false })
      }
      k.cyl(0.1, 0.09, 0.01, china, 0.42, 0, 0.18, { parent: g, seg: 16 })
      for (let i = 0; i < 3; i++) k.box(0.1, 0.025, 0.06, k.mat('#c8a070', { rough: 0.9 }), 0.42 + (i - 1) * 0.02, 0.012 + i * 0.02, 0.18, { parent: g, ry: 15 * i })
      k.bake(g)
    }
    supper.visible = false
    // табурет у диванчика: рюмки и грибки Никеши с Владей
    stool = k.group(STOOL[0], 0, STOOL[1])
    {
      const wood = k.mat('#3a2014', { rough: 0.5 })
      k.cyl(0.19, 0.19, 0.035, wood, 0, 0.5, 0, { parent: stool, seg: 18 })
      for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2
        k.cyl(0.018, 0.022, 0.5, wood, Math.cos(a) * 0.13, 0, Math.sin(a) * 0.13, { parent: stool, seg: 6 })
      }
      const glassM = k.mat('#d4dcd8', { rough: 0.04, metal: 0.15, transparent: true, opacity: 0.5 })
      for (const [gx, gz] of [
        [-0.07, 0.06],
        [0.08, 0.04],
      ] as const)
        k.lathe([[0.001, 0], [0.02, 0], [0.02, 0.006], [0.004, 0.012], [0.004, 0.04], [0.016, 0.05], [0.02, 0.085], [0.018, 0.085], [0.001, 0.055]], glassM, gx, 0.535, gz, { parent: stool, cast: false })
      k.cyl(0.07, 0.06, 0.01, k.mat('#ece6da', { rough: 0.28 }), 0.0, 0.535, -0.08, { parent: stool, seg: 14 })
      for (let i = 0; i < 5; i++) k.ball(0.014, k.mat('#6a4a2e', { rough: 0.35 }), Math.cos(i * 2.4) * 0.03, 0.555, -0.08 + Math.sin(i * 2.4) * 0.025, { parent: stool, scale: [1, 0.55, 1], seg: 8, cast: false })
    }
    stool.visible = false
    // три пустые рюмки Влади — на табурете
    three = k.group(STOOL[0] + 0.02, 0.535, STOOL[1] + 0.1)
    {
      const glassM = k.mat('#d4dcd8', { rough: 0.04, metal: 0.15, transparent: true, opacity: 0.5 })
      for (let i = 0; i < 3; i++)
        k.lathe(
          [
            [0.001, 0],
            [0.02, 0],
            [0.02, 0.006],
            [0.004, 0.012],
            [0.004, 0.04],
            [0.016, 0.05],
            [0.02, 0.085],
            [0.018, 0.085],
            [0.001, 0.055],
          ],
          glassM,
          -0.07 + i * 0.07,
          0,
          (i % 2) * 0.04,
          { parent: three, cast: false },
        )
    }
    three.visible = false
    // список выбранных — перед губернатором
    listS = k.plane(0.21, 0.28, k.mat('#ffffff', { map: listTex(), rough: 0.9 }), SEAT_B.x - 0.02, TABLE.h + 0.009, SEAT_B.z + 0.5, { rx: -90, rz: 4 })
    listS.visible = false
    // «внезапно покрасневший Чарушников» — румянец; «Кислярский чернел» — тень на лице
    const shell = (d: Doll, color: string): THREE.Mesh => {
      // передняя половина головы-шара, без макушки (волосы остаются своими)
      const sc = d.h / 1.75
      const m = new THREE.MeshStandardMaterial({ color: new THREE.Color(color), roughness: 0.6, transparent: true, opacity: 0, depthWrite: false })
      const sh = new THREE.Mesh(new THREE.SphereGeometry(0.112 * sc * 1.045, 20, 12, 0, Math.PI, Math.PI * 0.3, Math.PI * 0.56), m)
      sh.position.set(0, 0.03 * sc, 0)
      d.head.add(sh)
      sh.visible = false
      return sh
    }
    blush = shell(cha, '#d8321e')
    soot = shell(kis, '#1a1210')
    // стружки на сапогах Дядьева
    shavings = k.group(0, 0, 0, { parent: dya.root })
    {
      const wood = k.mat('#e2c890', { rough: 0.7, side: THREE.DoubleSide })
      const s = dya.h / 1.75
      for (let i = 0; i < 12; i++) {
        const curl = new THREE.Mesh(new THREE.TorusGeometry(0.02 * s, 0.0045 * s, 5, 12, Math.PI * (1.2 + (i % 3) * 0.3)), wood)
        const side = i % 2 ? 1 : -1
        curl.position.set(side * (0.04 + (i % 4) * 0.018) * s, (0.012 + (i % 4) * 0.016) * s, (0.13 + (i % 3) * 0.025) * s)
        curl.rotation.set(i * 1.3, i * 0.7, i * 2.1)
        curl.castShadow = false
        shavings.add(curl)
      }
      for (let i = 0; i < 10; i++) {
        const a = i * 2.1
        const r = 0.16 + (i % 4) * 0.06
        const curl = new THREE.Mesh(new THREE.TorusGeometry(0.022, 0.005, 5, 12, Math.PI * 1.4), wood)
        curl.position.set(Math.sin(a) * r, 0.008, Math.cos(a) * r + 0.06)
        curl.rotation.set(Math.PI / 2 + Math.sin(i) * 0.4, 0, a)
        curl.castShadow = false
        shavings.add(curl)
      }
    }
    shavings.visible = false
    // видение
    vis = vision(k, V)
  }

  /** Есть ли во флагах что-то из главы XIX. */
  const is19 = (f: Flags) => Object.entries(f).some(([key, v]) => key.endsWith('19') || (v ?? '').endsWith('19'))

  // ── попугай смотрит на Полесова «своим круглым разумным глазом» ──
  let eye = false
  const par = R.parrot
  const pp = new THREE.Vector3()
  // ── свои виды ──
  const PARROT_HEAD: V3 = [CAGE.x, 0, CAGE.z]
  V.talk19 = { at: [-0.25, 1.05, -1.05], w: 2.8, h: 1.9, pitch: 9 }
  V.salon19 = { at: [-0.65, 1.2, -0.85], w: 5.4, h: 2.9, pitch: 10 }
  V.kisl19 = { at: [(K_IN.x + P_PESTER.x) / 2, 1.25, (K_IN.z + P_PESTER.z) / 2 - 0.1], w: 2.2, h: 1.6, yaw: 4, pitch: 5 }
  V.vote19 = { at: [-0.55, 0.98, -0.75], w: 3.4, h: 2.2, pitch: 26 }
  V.saharnica = { at: [SUGAR[0], SUGAR[1] + 0.06, SUGAR[2]], w: 0.62, h: 0.48, pitch: 36 }
  V.sapogi = { at: [D_BOOTS.x - 0.04, 0.18, D_BOOTS.z + 0.08], w: 0.9, h: 0.7, yaw: 34, pitch: 22 }
  V.supper19 = { at: [TABLE.x, TABLE.h + 0.25, TABLE.z], w: 2.6, h: 1.7, pitch: 30 }
  V.vodka = { at: [TABLE.x + 0.12, TABLE.h + 0.16, TABLE.z - 0.02], w: 0.62, h: 0.48, pitch: 16 }
  V.three19 = { at: [STOOL[0] - 0.12, 0.72, STOOL[1] - 0.02], w: 1.25, h: 0.95, yaw: 26, pitch: 20 }
  V.spisok = { at: [SEAT_B.x - 0.02, TABLE.h + 0.02, SEAT_B.z + 0.5], w: 0.42, h: 0.34, pitch: 64 }
  V.corner19 = { at: [P_CORNER.x + 0.02, 1.25, P_CORNER.z + 0.05], w: 2.0, h: 1.55, yaw: 2, pitch: 6 }
  V.kiss19 = { at: [(B_KISS.x + P_KISSED.x) / 2, 1.4, (B_KISS.z + P_KISSED.z) / 2], w: 1.9, h: 1.45, yaw: -14, pitch: 5 }
  V.left19 = { at: [-1.9, 1.15, -0.6], w: 2.2, h: 1.6, yaw: 24, pitch: 6 }
  V.glaz19 = { at: [PARROT_HEAD[0], CAGE.stand + 0.36, PARROT_HEAD[2]], w: 0.36, h: 0.3, yaw: -24, pitch: 4 }
  V.night19 = { at: [-1.6, 1.3, -0.6], w: 5.6, h: 3.0, pitch: 6 }

  let polSt = ''
  let fxOn = false
  let lookPol = false
  const lp = new THREE.Vector3()
  k.flagHooks.push((f) => {
    if (!built && is19(f)) build()
    if (!built) return
    const b = f.bal19 ?? ''
    // листки: пишут — у мест; считает — в руке Полесова; в сахарнице
    slipsAt.forEach((s) => (s.visible = b === 'write'))
    if (slipsPile) {
      slipsPile.visible = b === 'pile'
      if (b === 'pile') {
        pol.armR.c.add(slipsPile)
        const sc = pol.h / 1.75
        slipsPile.position.set(0, -0.07 * sc, 0.04 * sc)
        slipsPile.rotation.set(1.2, 0, 0)
      }
    }
    if (sugar) sugar.visible = !!f.urn19
    if (slipsUrn) slipsUrn.visible = f.urn19 === 'full'
    if (supper) supper.visible = f.sup19 === '1'
    if (three) three.visible = f.vla3 === '1'
    if (stool) stool.visible = f.sup19 === '1'
    lookPol = f.look19 === 'pol'
    if (listS) listS.visible = f.spisok19 === '1'
    if (shavings) shavings.visible = !!f.m19
    eye = f.parrot === 'eye19'
    // виды на Никешу и Владю
    C.aimAt('nikesha', aNik, { w: 1.45 })
    C.aimAt('vladya', aVla, { w: 1.45 })
    const an = aNik.acts[aNik.st]
    const av = aVla.acts[aVla.st]
    if (an && av && !an.exit && !av.exit) {
      V.nikvla = { at: [(an.at.x + av.at.x) / 2, (an.seat ? 1.0 : 1.4), (an.at.z + av.at.z) / 2], w: Math.max(1.9, Math.hypot(an.at.x - av.at.x, an.at.z - av.at.z) + 1.3), h: 1.6, yaw: an.at.x < -2 ? 40 : 0, pitch: 6 }
    }
    polSt = aPol.st
    // Полесов в углу у попугая — камера на него и на клетку
    if (aPol.st === 'corner19' || aPol.st === 'me19') V.polesov = { at: [P_CORNER.x + 0.05, 1.35, P_CORNER.z], w: 1.7, h: 1.3, yaw: 2, pitch: 5 }
    // видение
    if (vis) vis.show(f.vis19 ?? '')
    if (fxOn && f.urn19 !== 'fall') fxOn = false
  })
  // «В пустую сахарницу посыпались бумажки» — листки летят из рук голосующих
  k.fx('ballots', 2.6, (p) => {
    if (!built) return
    fallT = p
    fall.forEach((s, i) => {
      const t0 = i * 0.1
      const q = Math.min(1, Math.max(0, (p - t0) / 0.38))
      const [sx, sz] = FALL_FROM[i]
      const x = lerp(sx, SUGAR[0], q)
      const z = lerp(sz, SUGAR[2], q)
      const y = TABLE.h + 0.3 + Math.sin(q * Math.PI) * 0.12 - q * 0.2
      s.visible = q > 0 && q < 1
      s.position.set(x, y, z)
      s.rotation.set(-Math.PI / 2 + q * 3, q * 4, i)
    })
    if (p >= 1) for (const s of fall) s.visible = false
  })
  void fallT

  k.anim((t, dt) => {
    if (!built) return
    // попугай: голова набок — к Полесову одним глазом; клюв — «как бы говоря»
    if (eye) {
      pol.root.getWorldPosition(pp)
      const ang = Math.atan2(pp.x - CAGE.x, pp.z - CAGE.z) - par.root.rotation.y
      par.head.rotation.set(0.1, ang - Math.PI / 2, 0.42 + Math.sin(t * 0.7) * 0.06)
      par.body.rotation.x = 0.05
      par.beakLow.position.y = -0.018 - Math.abs(Math.sin(t * 7)) * 0.006
      par.crest.rotation.x = -0.25 + Math.sin(t * 0.9) * 0.1
    }
    // румянец Чарушникова; тень на лице Кислярского
    const cs = aCha.st
    if (blush) {
      const want = cs === 'red19' || cs === 'away19' || cs === 'euro19' ? 1 : cs === 'bloom19' ? 0.55 : 0
      const m = blush.material as THREE.MeshStandardMaterial
      m.opacity += (want * 0.42 - m.opacity) * (1 - Math.exp(-dt * 2))
      blush.visible = m.opacity > 0.01
    }
    if (soot) {
      const want = aKis.st === 'black19' ? 1 : aKis.st === 'fear19' ? 0.6 : 0
      const m = soot.material as THREE.MeshStandardMaterial
      m.opacity += (want * 0.55 - m.opacity) * (1 - Math.exp(-dt * 1.4))
      soot.visible = m.opacity > 0.01
    }
    // «надуваясь»: щёки Чарушникова
    const puff = cs === 'puff19' || cs === 'grand19' ? 1 : 0
    const hs = (cha.head.userData.s0 ??= cha.head.scale.x) as number
    const cur = cha.head.scale.x / hs - 1
    const nx = cur + (puff * 0.14 - cur) * (1 - Math.exp(-dt * 3))
    cha.head.scale.x = hs * (1 + nx)
    cha.head.scale.z = hs * (1 + nx * 0.4)
    // Полесов: кипит; плачет; трепещет; хохочет
    if (pol.root.visible) {
      const v = pol.v
      if (polSt === 'boil19' || polSt === 'shout19') {
        v.lean = Math.sin(t * 17) * 1.2
        v.headY = Math.sin(t * 2.3) * 22
        pol.say(0.3)
      } else if (polSt === 'pester19') {
        v.armR0 = 78 + Math.sin(t * 4.1) * 26
        v.armL0 = 50 + Math.sin(t * 3.3 + 1) * 26
        v.headY = Math.sin(t * 1.7) * 18
        pol.say(0.3)
      } else if (polSt === 'corner19' || polSt === 'near19') {
        // «на черных веках закипали слезы» — плечи вздрагивают
        v.bow = (polSt === 'corner19' ? 18 : 12) + Math.max(0, Math.sin(t * 5.5)) * 4
        v.headZ = Math.sin(t * 5.5) * 3
      } else if (polSt === 'count19' || polSt === 'urn19') {
        // «трепещущий Полесов»
        v.lean = Math.sin(t * 23) * 0.8
        v.armR2 = 60 + Math.sin(t * 19) * 4
      } else if (polSt === 'fire19' || polSt === 'want19') {
        v.lean = Math.sin(t * 9) * 1.5
        v.armL0 = 140 + Math.sin(t * 6) * 16
      } else if (polSt === 'laugh19') v.bow = -8 + Math.max(0, Math.sin(t * 9)) * 6
      else if (polSt === 'planes19') v.armR0 = 130 + Math.sin(t * 3) * 25
      else if (polSt === 'talk19' || polSt === 'hero19') {
        v.armR0 = (polSt === 'hero19' ? 140 : 60) + Math.sin(t * 2.6) * 22
        v.headY = Math.sin(t * 1.1) * 14
      }
    }
    // Дядьев говорит — жесты рукой; Чарушников мычит; Кислярский кивает
    if (dya.root.visible && ['speak19', 'war19', 'gov19', 'calm19'].includes(aDya.st)) dya.v.armR0 = 70 + Math.sin(t * 2.2) * 18
    if (kis.root.visible) {
      if (aKis.st === 'yes19' || aKis.st === 'congrat19') kis.v.headX = 10 + Math.max(0, Math.sin(t * 6)) * 14
      else if (aKis.st === 'baited19') kis.v.headY = Math.sin(t * 3.1) * 40
      else if (aKis.st === 'octo19' || aKis.st === 'grip19') kis.v.lean = Math.sin(t * 29) * 0.6
      else if (aKis.st === 'fear19') {
        kis.v.lean = Math.sin(t * 31) * 1.6
        kis.v.headZ = Math.sin(t * 27) * 3
      }
    }
    if (cha.root.visible && aCha.st === 'kadet19') cha.v.headY = -20 + Math.sin(t * 1.3) * 10
    // Никеша и Владя «всем своим видом»: кивают
    for (const [d, a] of [
      [nik, aNik],
      [vla, aVla],
    ] as const) {
      if (!d.root.visible) continue
      if (a.st === 'sure19' || a.st === 'agit19') d.v.headX = -10 + Math.max(0, Math.sin(t * 5 + (d === vla ? 1 : 0))) * 22
      else if (a.st === 'offer19') d.v.armR0 = 150 + Math.sin(t * 4 + (d === vla ? 1.5 : 0)) * 14
    }
    // Владя «выпивший три рюмки»: покачивается
    vla.sway = aVla.st === 'drunk19' || aVla.st === 'agit19' ? 3 : 0
    // «Все обернулись»: головы гостей — к Полесову в углу
    if (lookPol && pol.root.visible) {
      pol.root.getWorldPosition(lp)
      for (const a of [aCha, aDya, aKis, aNik, aVla, aBur]) {
        const d = a.d
        if (!d.root.visible) continue
        if (a === aBur && !['sit19', 'glad19', 'pity19'].includes(a.st)) continue
        const p = d.root.position
        let ang = turnTo(p.x, p.z, lp.x, lp.z) - d.v.turn
        while (ang > 180) ang -= 360
        while (ang < -180) ang += 360
        d.v.headY = Math.max(-85, Math.min(85, ang))
        d.v.headX = 0
      }
    }
    vis?.tick(t, dt)
  })
}

// ───────────── видение брандмейстера ─────────────

/** «вороные драконы» — лошади пожарной колесницы. */
const BLACK_HORSE: BeastLook = { kind: 'horse', coat: '#1c1816', mane: '#0c0a08' }

interface Vision {
  show(st: string): void
  tick(t: number, dt: number): void
}

/**
 * «Перед ним мгновенно возникли пожарные колесницы, блеск огней, звуки труб и барабанная дробь. Засверкали топоры,
 * закачались факелы, земля разверзлась, и вороные драконы понесли его на пожар городского театра.»
 * Далеко за домом (x ≈ VX): тёмная земля с огненной трещиной, вдали — горящий городской театр с портиком,
 * на переднем плане несётся красная колесница с медным колоколом, бочкой и барабаном: на ней — брандмейстер Полесов
 * в медной каске, пожарные с факелом и топором; впряжены две вороные лошади. Колесница мчится на месте —
 * земля, искры и дым летят мимо. Флаг vis19 = on (видение показано).
 */
function vision(k: Kit, V: Record<string, View3D>): Vision {
  const g = k.group(VX, 0, 0)
  // земля: тёмная, с бегущими пятнами (едет «под колёсами»)
  const groundTex = canvasTex('bour-visground', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#2a1e18'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 260; i++) {
      ctx.fillStyle = rnd() < 0.5 ? 'rgba(90,60,40,0.5)' : 'rgba(10,8,6,0.5)'
      ctx.fillRect(rnd() * w, rnd() * h, 4 + rnd() * 18, 2 + rnd() * 5)
    }
  })
  groundTex.wrapS = groundTex.wrapT = THREE.RepeatWrapping
  groundTex.repeat.set(6, 4)
  const ground = k.plane(40, 26, new THREE.MeshStandardMaterial({ map: groundTex, roughness: 1 }), 0, 0.002, -4, { parent: g, rx: -90, receive: true })
  void ground
  // огненная трещина — «земля разверзлась»
  const crackM = k.glow('#ff5a1e')
  const crack = k.group(0, 0.012, 0, { parent: g })
  {
    let x = -12
    let z = 3.2
    for (let i = 0; i < 24; i++) {
      const nx = x + 1.0 + Math.sin(i * 1.7) * 0.3
      const nz = z - 0.55 + Math.cos(i * 2.3) * 0.35
      const len = Math.hypot(nx - x, nz - z)
      const seg = k.box(len + 0.08, 0.004, 0.2 + Math.abs(Math.sin(i * 0.9)) * 0.55, crackM, (x + nx) / 2, 0, (z + nz) / 2, { parent: crack, cast: false })
      seg.rotation.y = -Math.atan2(nz - z, nx - x)
      x = nx
      z = nz
    }
  }
  // городской театр: портик с колоннами, фронтон, надпись; окна в огне
  const th = k.group(-6, 0, -14, { parent: g })
  {
    const stone = k.mat('#9a8a70', { rough: 0.95 })
    const dark = k.mat('#2a2018', { rough: 1 })
    k.box(14, 7.5, 6, stone, 0, 0, -3, { parent: th })
    k.box(15, 0.6, 3.2, stone, 0, 0, 1.2, { parent: th })
    for (let i = 0; i < 6; i++) k.cyl(0.34, 0.4, 6.0, stone, -5 + i * 2, 0.6, 2.2, { parent: th, seg: 14 })
    k.box(12.6, 0.7, 1.6, stone, 0, 6.6, 2.0, { parent: th })
    k.extrude(
      [
        [-6.5, 0],
        [6.5, 0],
        [0, 2.4],
      ],
      1.4,
      stone,
      0,
      7.3,
      2.6,
      { parent: th },
    )
    k.plane(5.2, 0.6, k.mat('#ffffff', { map: theaterTex(), rough: 0.9 }), 0, 6.95, 2.81, { parent: th })
    for (let i = 0; i < 5; i++) k.box(1.1, 2.4, 0.1, dark, -4 + i * 2, 1.2, 0.02, { parent: th })
    k.bake(th)
    // окна театра горят
    const winM = k.glow('#ff8a3a', 0.9)
    for (let i = 0; i < 5; i++) {
      k.plane(1.0, 2.2, winM, -6 + -4 + i * 2, 2.4, -13.9, { parent: g })
      k.plane(1.0, 1.6, winM, -6 + -4 + i * 2, 5.0, -13.9, { parent: g })
    }
  }
  // языки огня над театром и дым
  const flameMap = softDisc('#ff7a2a', 'vis-flame')
  const flameMap2 = softDisc('#ffd060', 'vis-flame2')
  const smokeMap = softDisc('#2a2420', 'vis-smoke')
  const flames = Array.from({ length: 34 }, (_, i) => {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: i % 3 ? flameMap : flameMap2, transparent: true, opacity: 0.85, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }))
    // над кровлей и из окон второго яруса
    const roofF = i < 22
    sp.userData = roofF ? { x: -6 + (i - 11) * 0.62, y: 7.4 + (i % 4) * 0.5, z: -13 + (i % 3) * 0.6, s: 1.8 + (i % 5) * 0.6, ph: i * 1.7 } : { x: -6 - 4 + ((i - 22) % 6) * 2, y: 5.4, z: -13.6, s: 1.1 + (i % 3) * 0.3, ph: i * 1.3 }
    g.add(sp)
    return sp
  })
  const smoke = Array.from({ length: 10 }, (_, i) => {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: smokeMap, transparent: true, opacity: 0.6, depthWrite: false, fog: false }))
    sp.userData = { x: -6 + (i - 5) * 1.3, ph: i * 0.37 }
    g.add(sp)
    return sp
  })
  // колесница: красный ход, бочка, лестница, медный колокол, барабан; колёса
  const cart = k.group(0, 0, 0.6, { parent: g })
  const body = k.group(0, 0, 0, { parent: cart })
  const red = k.mat('#b42a1a', { rough: 0.5 })
  const wood = k.mat('#5a3e28', { rough: 0.8 })
  const brass = k.mat('#d2aa48', { rough: 0.28, metal: 0.85 })
  const iron = k.mat('#2a2622', { rough: 0.6, metal: 0.4 })
  {
    k.box(3.0, 0.1, 1.1, red, 0.4, 0.7, 0, { parent: body })
    const bar = k.cyl(0.42, 0.42, 1.3, red, 0.9, 1.22, 0, { parent: body, seg: 18 })
    bar.rotation.z = Math.PI / 2
    bar.position.set(1.55, 1.22, 0)
    for (const dx of [0.4, 0.9, 1.4]) ring(0.43, 0.02, brass, body, dx + 0.25, 1.22, 0, [0, 90, 0])
    for (const s of [-1, 1]) {
      rod(k, [-1.0, 0.95, s * 0.58], [1.9, 0.95, s * 0.58], 0.022, wood, body)
      rod(k, [-1.0, 1.15, s * 0.58], [1.9, 1.15, s * 0.58], 0.022, wood, body)
      for (let i = 0; i < 10; i++) rod(k, [-0.9 + i * 0.3, 0.95, s * 0.58], [-0.9 + i * 0.3, 1.15, s * 0.58], 0.012, wood, body)
    }
    // скамья пожарных, барабан, колокол на стойке, дышло
    k.box(1.0, 0.08, 0.9, wood, 0.0, 1.05, 0, { parent: body })
    const drum = k.cyl(0.2, 0.2, 0.22, k.mat('#e8e0c8', { rough: 0.7 }), -0.55, 1.13, 0.32, { parent: body, seg: 16 })
    ring(0.2, 0.02, red, body, -0.55, 1.13, 0.32, [90, 0, 0])
    ring(0.2, 0.02, red, body, -0.55, 1.35, 0.32, [90, 0, 0])
    void drum
    rod(k, [-1.05, 0.78, 0.4], [-1.05, 1.6, 0.4], 0.016, iron, body)
    k.lathe(
      [
        [0.001, 0],
        [0.1, 0],
        [0.11, 0.03],
        [0.07, 0.13],
        [0.02, 0.16],
      ],
      brass,
      -1.05,
      1.45,
      0.4,
      { parent: body },
    )
    rod(k, [-1.1, 0.6, 0], [-2.8, 0.75, 0], 0.04, wood, body)
    // топоры на борту
    for (const dx of [-0.2, 0.5]) {
      rod(k, [dx, 0.82, 0.62], [dx + 0.5, 0.82, 0.62], 0.016, wood, body)
      k.box(0.08, 0.14, 0.012, k.mat('#d8dcdc', { rough: 0.15, metal: 0.95 }), dx + 0.52, 0.76, 0.63, { parent: body })
    }
    k.bake(body)
  }
  const wheels: THREE.Mesh[] = []
  for (const [wx, wr] of [
    [-0.7, 0.42],
    [1.5, 0.52],
  ] as const)
    for (const s of [-1, 1]) {
      const w = new THREE.Mesh(new THREE.TorusGeometry(wr, 0.035, 6, 20), iron)
      w.position.set(wx, wr, s * 0.66)
      cart.add(w)
      for (let i = 0; i < 4; i++) {
        const sp = k.box(0.03, wr * 2, 0.02, wood, 0, -wr, 0, { parent: w, rz: i * 45, cast: false })
        sp.geometry.translate(0, 0, 0)
      }
      wheels.push(w)
    }
  // вороные кони — впряжены парой, головой к театру (−X)
  const horses = [-0.42, 0.42].map((dz) => beast(k, BLACK_HORSE, -3.55, dz, { parent: cart }))
  for (const h of horses) h.walk = 1
  // брандмейстер Полесов в медной каске; пожарные с факелом и топором
  const chief = doll(k, POLESOV_HELMET, -0.75, 0.0, { ...STAND, turn: -70, armR: [150, -20, 20, 0], armL: [26, 34, 96, 40], bow: -10, head: [0, -16, 0] }, { parent: cart })
  chief.root.position.y = 0.8
  const f1 = doll(k, FIREMAN, 0.1, 0.25, { sit: true, seat: 0.36, turn: -90, armR: [150, 10, 20, 0], armL: ARMS.lap, head: [0, -10, 0] }, { parent: cart })
  const f2 = doll(k, FIREMAN, 0.1, -0.25, { sit: true, seat: 0.36, turn: -90, armR: [140, -10, 30, 0], armL: ARMS.lap, head: [0, -6, 0] }, { parent: cart })
  for (const d of [f1, f2]) d.root.position.y = 0.75
  // факел и топор в руках пожарных
  const torch = k.group(0, -0.05, 0.03, { parent: f1.armR.c })
  rod(k, [0, -0.1, 0], [0, 0.4, 0], 0.016, wood, torch, 3)
  const torchF = new THREE.Sprite(new THREE.SpriteMaterial({ map: flameMap, transparent: true, opacity: 0.95, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }))
  torchF.position.set(0, 0.5, 0)
  torchF.scale.setScalar(0.5)
  torch.add(torchF)
  const axe = k.group(0, -0.05, 0.03, { parent: f2.armR.c })
  rod(k, [0, -0.2, 0], [0, 0.45, 0], 0.016, wood, axe, 3)
  k.box(0.16, 0.12, 0.015, k.mat('#e4e8e8', { rough: 0.12, metal: 0.95 }), 0.07, 0.36, 0, { parent: axe })
  // зарево за театром
  const glare = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDisc('#ff4a1a', 'vis-glare'), transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }))
  glare.position.set(-6, 8, -19)
  glare.scale.set(30, 18, 1)
  g.add(glare)
  // искры и дым, летящие мимо колесницы
  const sparks = Array.from({ length: 18 }, (_, i) => {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: flameMap2, transparent: true, opacity: 0.9, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }))
    sp.scale.setScalar(0.18)
    sp.userData = { ph: i / 18, y: 0.6 + (i % 5) * 0.5, z: -1.4 + (i % 7) * 0.5 }
    g.add(sp)
    return sp
  })
  // огненный отсвет на колеснице (свет — вне группы: он есть в сцене всегда, видение лишь зажигает его)
  const glow = new THREE.PointLight('#ff7a3a', 0, 14, 1.5)
  glow.position.set(VX - 2, 3.0, 3.2)
  k.root.add(glow)
  g.visible = false

  V.vision = { at: [VX - 2.4, 2.6, -2.5], w: 15, h: 8.4, pitch: 5 }
  V.vispol = { at: [VX - 0.75, 2.05, 0.6], w: 2.6, h: 1.9, yaw: -24, pitch: 4 }
  V.visfire = { at: [VX + 0.1, 1.6, 0.6], w: 3.4, h: 2.4, yaw: 16, pitch: 6 }
  V.viscrack = { at: [VX - 5, 0.6, 1.4], w: 9, h: 5, yaw: -6, pitch: 22 }
  V.vistheater = { at: [VX - 6, 5.2, -12], w: 17, h: 11, pitch: 4 }

  let on = false
  let ride = 0
  return {
    show(st: string) {
      on = st === 'on'
      g.visible = on
      glow.intensity = on ? 3.2 : 0
    },
    tick(t: number, dt: number) {
      if (!on) return
      ride += dt * 6
      groundTex.offset.x = -ride / 6.7
      // колесница прыгает на ухабах, колёса крутятся
      cart.position.y = Math.abs(Math.sin(t * 9)) * 0.06
      cart.rotation.z = Math.sin(t * 9) * 0.015
      for (const w of wheels) w.rotation.z = ride * 1.6
      for (const [i, h] of horses.entries()) h.root.position.y = Math.abs(Math.sin(t * 7 + i)) * 0.12
      chief.v.armR0 = 150 + Math.sin(t * 3) * 10
      f1.v.armR0 = 150 + Math.sin(t * 5) * 18
      f2.v.armR0 = 130 + Math.sin(t * 4 + 1) * 30
      torchF.scale.setScalar(0.45 + Math.sin(t * 17) * 0.08)
      // огонь над театром
      for (const sp of flames) {
        const u = sp.userData as { x: number; y: number; z: number; s: number; ph: number }
        const q = (t * 0.6 + u.ph) % 1
        sp.position.set(u.x + Math.sin(t * 2 + u.ph) * 0.2, u.y + q * 2.4, u.z)
        sp.scale.set(u.s * (1 - q * 0.6) * 0.7, u.s * (1 - q * 0.4) * 1.5, 1)
        ;(sp.material as THREE.SpriteMaterial).opacity = 0.9 * (1 - q)
      }
      for (const sp of smoke) {
        const u = sp.userData as { x: number; ph: number }
        const q = (t * 0.12 + u.ph) % 1
        sp.position.set(u.x + q * 3, 9 + q * 7, -14)
        sp.scale.setScalar(2.5 + q * 5)
        ;(sp.material as THREE.SpriteMaterial).opacity = 0.55 * Math.sin(q * Math.PI)
      }
      // искры летят назад, мимо колесницы
      for (const sp of sparks) {
        const u = sp.userData as { ph: number; y: number; z: number }
        const q = (t * 0.7 + u.ph) % 1
        sp.position.set(-4 + q * 9, u.y + Math.sin(q * 9 + u.ph * 7) * 0.3, u.z)
        ;(sp.material as THREE.SpriteMaterial).opacity = 0.9 * Math.sin(q * Math.PI)
      }
      ;(crack.children as THREE.Mesh[]).forEach((c, i) => c.scale.set(1, 1, 1 + Math.sin(t * 6 + i) * 0.25))
      glow.intensity = 3.0 + Math.sin(t * 13) * 0.5
    },
  }
}

// ═══════════════════════════════════════════════════════════════════════════════════════════════
//  Глава XXVII «Замечательная допровская корзинка»: «Визит к гадалке не внес успокоения»; гадалка «метала карты
//  с возмутительной небрежностью»; «Пришли агенты — пиковые короли — и увели прорицательницу в казенный дом, к прокурору.
//  Оставшись наедине с попугаем, вдовица в смятении собралась было уходить, как вдруг попугай ударил клювом в клетку
//  и первый раз в жизни заговорил человечьим голосом»; «И, повернувшись на жердочке вниз головой, подмигнула глазом
//  застывшей у двери вдове»; «попугай оправил на себе манишку». Гадалка — кукла главы XIV (новые состояния в её
//  таблице); вдова и двое агентов — свои куклы; они, расклад и перо строятся, когда сцене впервые приходят флаги главы
//  (m27=1), — прежние главы за них не платят.
// ═══════════════════════════════════════════════════════════════════════════════════════════════

interface Rig27 {
  views: Record<string, View3D>
  parrot: ParrotRig
  t8top: THREE.Group
}

function chapter27(k: Kit, C: Cast14, R: Rig27): void {
  const V = R.views
  const par = R.parrot
  const aBur = C.actors.find((a) => a.d === C.bur)!
  // гадалка мечет карты на кровати за восьмиугольным столиком; её уводят агенты — во двор
  Object.assign(aBur.acts, {
    cards27: { at: { ...B_BED }, seat: BED_SEAT, pose: { sit: true, seat: BED_SEAT, lean: 0, twist: 0, bow: 18, head: [0, 20, 0], armL: HOLD_DECK, armR: DEAL } },
    led27: { at: { x: -4.3, z: -2.3, turn: 0 }, pose: C.stP({ bow: 12, head: [0, 16, 0] }), walk: 1.0, exit: true },
  } satisfies Record<string, Act>)
  // свои виды
  const PC = { x: CAGE.x, y: CAGE.stand + 0.36, z: CAGE.z }
  V.gadanie27 = { at: [T8.x + 0.15, 1.0, T8.z + 0.1], w: 2.7, h: 2.0, yaw: -6, pitch: 9 }
  V.karty27 = { at: [T8.x, T8.h + 0.02, T8.z + 0.02], w: 0.95, h: 0.72, pitch: 50 }
  V.agenty27 = { at: [3.9, 1.3, -1.1], w: 3.8, h: 2.6, yaw: -6, pitch: 6 }
  V.uvod27 = { at: [0.3, 1.3, -0.3], w: 6.2, h: 3.4, pitch: 6 }
  V.odna27 = { at: [3.5, 1.3, -1.25], w: 3.0, h: 2.2, yaw: -10, pitch: 6 }
  V.kletka27 = { at: [(PC.x + 1.3) / 2, 1.3, (PC.z - 1.05) / 2], w: 2.3, h: 1.7, yaw: -24, pitch: 6 }
  V.pero27 = { at: [PC.x, PC.y, PC.z], w: 0.62, h: 0.52, yaw: -18, pitch: 4 }
  V.dver27 = { at: [-2.2, 1.3, -1.1], w: 3.6, h: 2.6, yaw: 12, pitch: 5 }
  V.migaet27 = { at: [PC.x, PC.y - 0.06, PC.z], w: 0.5, h: 0.42, yaw: -14, pitch: 2 }
  V.vdova27 = { at: [-2.95, 1.42, -1.45], w: 1.8, h: 1.4, yaw: 36, pitch: 5 }
  V.manishka27 = { at: [PC.x, PC.y, PC.z], w: 0.7, h: 0.58, yaw: -10, pitch: 6 }

  const S = new Stage27(k)
  let built = false
  let wid: Doll | null = null
  let aWid: Actor27 | null = null
  let aAg: Actor27[] = []
  let spread: THREE.Group | null = null
  let feather: THREE.Mesh | null = null
  let featherT0 = -9
  let eye: THREE.Object3D | null = null
  const build = () => {
    built = true
    // вдова — «в пушистой шали»
    wid = doll(k, GRITSA, 0, 0, { ...STAND })
    k.talker('gritsa', wid)
    const P = (x: number, z: number, turn: number) => ({ x, z, turn })
    aWid = new Actor27(
      wid,
      {
        sit: { at: { ...G_CHAIR }, seat: CHAIR_SEAT, pose: { bow: 12, head: [0, 10, 0], armL: ARMS.lap, armR: ARMS.lap } },
        up: { at: P(3.25, -1.15, -128), pose: { armL: CHEST, armR: [30, -10, 90, -50], bow: 4, head: [0, 6, 6] }, walk: 0.5 },
        pass: { at: P(1.3, -1.05, 152), pose: { armL: CHEST, armR: CHEST, bow: -10, head: [0, -12, 0] }, walk: 0.6, path: [[XS + 0.45, -0.52], [XS - 0.45, -0.52]] },
        rush: { at: P(-2.95, -1.45, -90), pose: { bow: 12, armL: [60, 20, 40, 0], armR: [60, -20, 40, 0] }, walk: 1.4, path: [[1.15, 0.6], [-1.6, 0.64], [-2.42, -0.6]] },
        frozen: { at: P(-2.95, -1.45, 80), pose: { bow: -6, head: [0, -6, 0], armL: CHEST, armR: [40, -10, 60, -20] } },
        moan: { at: P(-2.95, -1.45, 80), pose: { bow: 6, head: [0, 10, 10], armL: [96, -22, 150, -54], armR: [96, 22, 150, -54] } },
        flee: { at: P(-4.15, -4.1, 180), walk: 1.5, exit: true, path: [[XK, -1.52], [-4.15, -2.05], [-4.15, -3.0]] },
      },
      S,
    )
    // агенты — «пиковые короли»: в чёрных кожанках, из двора через кухню — в спальню; уводят гадалку во двор
    const IN: P2[] = [
      [-4.15, -3.0],
      [-4.15, -2.05],
      [XK, -1.52],
      [-2.58, -1.48],
      [-2.42, -0.6],
      [-1.6, 0.64],
      [1.15, 0.6],
      [XS - 0.45, -0.52],
      [XS + 0.45, -0.52],
    ]
    const OUT: P2[] = [...IN].reverse()
    aAg = [AGENT, AGENT_B].map(
      (L, i) =>
        new Actor27(
          doll(k, L, 0, 0, { ...STAND }),
          {
            in: { at: P(i ? 3.05 : 3.6, i ? -0.85 : -0.45, i ? 110 : 150), pose: { armL: ARMS.back, armR: i ? [40, -10, 30, 0] : ARMS.back, head: [0, 4, 0] } },
            take: { at: P(-4.15, -4.1, 180), walk: 1.05 - i * 0.05, exit: true, path: OUT.slice(i ? 0 : 1) },
          },
          S,
        ),
    )
    // карты, разметанные «с возмутительной небрежностью»: на столике вкривь и вкось, несколько — на полу;
    // сверху — пиковый король
    const W = 0.062
    const Hc = 0.092
    spread = k.group(0, 0.008, 0, { parent: R.t8top })
    const back = pic(k, cardTex('back', '', ''), 0.6)
    const face = (key: string, rank: string, suit: '♣' | '♦' | '♥' | '♠', court = false) => pic(k, cardTex(key, rank, suit, court), 0.6)
    const defs: [number, number, number, number, THREE.Material][] = [
      [-0.12, -0.08, 30, 0, face('9s27', '9', '♠')],
      [0.1, 0.12, -50, 0.001, face('as27', 'Т', '♠')],
      [-0.02, 0.15, 75, 0.002, face('8c27', '8', '♣')],
      [0.16, -0.1, 12, 0.003, back],
      [-0.18, 0.1, -20, 0.004, face('10d27', '10', '♦')],
      [0.02, -0.16, 110, 0.005, face('qh27', 'Д', '♥', true)],
      [0.04, 0.0, -8, 0.007, face('ks27', 'К', '♠', true)],
      [-0.1, 0.02, 60, 0.006, back],
    ]
    for (const [x, z, a, y, m] of defs) {
      const c = new THREE.Mesh(new THREE.PlaneGeometry(W, Hc), m)
      c.rotation.set(-Math.PI / 2, 0, a * D2R)
      c.position.set(x, y, z)
      c.receiveShadow = true
      spread.add(c)
    }
    // упавшие на пол
    for (const [x, z, a, m] of [
      [T8.x - 0.55, T8.z + 0.4, 40, face('6h27', '6', '♥')],
      [T8.x + 0.1, T8.z + 0.62, -70, back],
      [T8.x - 0.3, T8.z + 0.75, 15, face('js27', 'В', '♠', true)],
    ] as [number, number, number, THREE.Material][]) {
      const c = new THREE.Mesh(new THREE.PlaneGeometry(W, Hc), m)
      c.rotation.set(-Math.PI / 2, 0, a * D2R)
      c.position.set(x, 0.012, z)
      spread.add(c)
      spread.updateWorldMatrix(true, false)
      spread.worldToLocal(c.position.set(x, 0.012, z))
    }
    spread.visible = false
    // перышко из-под крыла
    feather = k.ball(0.012, k.mat('#f4f2ec', { rough: 0.6 }), 0, 0, 0, { scale: [0.6, 0.25, 2.2], cast: false })
    feather.visible = false
    // глаз, которым подмигивает (на голове попугая — две чёрные бусины)
    eye = par.head.children.find((c) => c instanceof THREE.Mesh && (c.geometry as THREE.SphereGeometry).parameters?.radius === 0.0055 && c.position.x > 0) ?? null
  }

  let pp = ''
  let gst = ''
  k.flagHooks.push((f) => {
    if (!built && f.m27 === '1') build()
    if (!built) return
    aWid!.go(f.g27)
    for (const a of aAg) a.go(f.ag27)
    gst = aWid!.st
    spread!.visible = f.karty27 === '1'
    const was = pp
    pp = f.pp27 ?? ''
    if (pp === 'wing' && was !== 'wing') featherT0 = S.ticked ? S.clock : -9
    // вид на вдову — на её место (когда она идёт — туда, куда идёт)
    const act = aWid!.act
    if (act && !act.exit) {
      const head = act.seat ? act.seat + 0.78 : 1.45
      const fr = act.at.x < -2 ? 36 : act.at.x > 2.6 ? -10 : -20
      V.gritsa = { at: [act.at.x, head - 0.08, act.at.z], w: 1.75, h: 1.35, yaw: fr, pitch: 6 }
    }
  })

  const fp = new THREE.Vector3()
  k.anim((t) => {
    if (!built) return
    // гадалка мечет карты: рука с картой — широким махом
    if (C.bur.root.visible && aBur.st === 'cards27') {
      const q = (t * 0.8) % 1
      C.bur.v.armR0 = DEAL[0] + Math.sin(q * Math.PI) * 30
      C.bur.v.armR1 = DEAL[1] - Math.sin(q * Math.PI) * 30
      C.bur.v.headY = Math.sin(t * 0.7) * 14
    }
    // вдова в смятении: озирается; «Мать моя!» — раскачивается
    if (wid && wid.root.visible) {
      if (gst === 'sit') wid.v.headY = Math.sin(t * 0.5) * 8
      else if (gst === 'frozen') wid.v.lean = Math.sin(t * 19) * 0.8
      else if (gst === 'moan') wid.v.bow = 6 + Math.sin(t * 2.2) * 6
      else if (gst === 'up') wid.v.headY = Math.sin(t * 1.1) * 40
    }
    // попугай главы XXVII — поверх прежних движений
    if (!pp) return
    if (pp === 'peck') {
      // «ударил клювом в клетку»: нырок вперёд — удар о прутья
      const q = (t * 1.6) % 1
      const hit = Math.sin(Math.min(1, q * 2.2) * Math.PI)
      par.body.rotation.x = hit * 0.55
      par.head.rotation.set(hit * 0.5, 0.5, 0)
      par.root.position.z = CAGE.z + hit * 0.05
      par.crest.rotation.x = -0.4 + hit * 0.3
    } else if (pp === 'talk' || pp === 'fool') {
      par.root.position.z = CAGE.z
      par.body.rotation.x = Math.sin(t * 3) * 0.08
      par.head.rotation.set(Math.sin(t * 2.4) * 0.15, 0.55 + Math.sin(t * 0.9) * 0.4, Math.sin(t * 1.7) * 0.2)
      par.crest.rotation.x = -0.5 + Math.sin(t * 6) * 0.2
    } else if (pp === 'wing') {
      // «накрыл голову крылом и выдернул из подмышки перышко»
      par.root.position.z = CAGE.z
      par.wingR.rotation.z = -1.5
      par.head.rotation.set(0.6, -0.9, -0.4 + Math.sin(t * 9) * 0.1)
      par.body.rotation.x = 0.1
      const a = S.clock - featherT0
      feather!.visible = a > 1.2 && a < 4.5
      if (feather!.visible) {
        par.head.getWorldPosition(fp)
        const s = a - 1.2
        feather!.position.set(fp.x - 0.05 + Math.sin(s * 3) * 0.04, Math.max(CAGE.stand + 0.09, fp.y - 0.05 - s * 0.12), fp.z + 0.03)
        feather!.rotation.set(Math.sin(s * 4) * 0.6, s, Math.cos(s * 3) * 0.5)
      }
    } else if (pp === 'wink') {
      // вниз головой (флаг parrot=flip) — и подмигивает
      par.head.rotation.set(0, 0.3, 0)
      if (eye) eye.scale.y = (t * 1.1) % 1 < 0.22 ? 0.12 : 1
    } else if (pp === 'preen') {
      // «оправил на себе манишку»: клювом — по груди
      par.root.position.z = CAGE.z
      const q = Math.sin(t * 5)
      par.head.rotation.set(1.1 + q * 0.15, q * 0.3, 0)
      par.body.rotation.x = -0.12
      par.crest.rotation.x = 0.3
    }
    if (pp !== 'wing') {
      par.wingR.rotation.z = -0.1
      if (feather) feather.visible = false
    }
    if (pp !== 'wink' && eye) eye.scale.y = 1
  })
}

// ───────────── время суток ─────────────

const times: Record<string, TimePreset> = {
  // полдень: солнце со двора, в окна — светлые косые пятна на паркете
  day: {
    sky: ['#9fb0bc', '#cfd3cc', '#ece4cc'],
    sun: { dir: [0.32, 0.62, -0.72], color: '#fff0d4', power: 3.0 },
    hemi: { sky: '#d8d6c8', ground: '#6a5444', power: 1.6 },
    fog: { color: '#cfc6b2', density: 0.006 },
    exposure: 1.38,
    sat: 0.46,
    clouds: { color: '#fffaf0', opacity: 0.35 },
    vignette: 0.5,
  },
  // гл. XIX: видение брандмейстера — «пожарные колесницы, блеск огней»; багровое небо, огненный свет
  vision: {
    sky: ['#0a0406', '#3a1208', '#8a3414'],
    sun: { dir: [-0.55, 0.32, 0.78], color: '#ff9a5a', power: 2.4 },
    hemi: { sky: '#7a3018', ground: '#1a0c08', power: 0.95 },
    fog: { color: '#2a1008', density: 0.01 },
    exposure: 1.45,
    sat: 0.6,
    lit: true,
    ink: '#140604',
    paper: '#f2d6b2',
    vignette: 0.78,
  },
  // вечер «Союза меча и орала»: за окнами сумерки, горит лампа над столом
  evening: {
    sky: ['#0c1424', '#1d2c44', '#3e4e64'],
    sun: { dir: [0.28, 0.5, -0.82], color: '#8ea6c8', power: 0.9 },
    hemi: { sky: '#6a7890', ground: '#3a2c22', power: 0.5 },
    fog: { color: '#1c2028', density: 0.007 },
    exposure: 1.5,
    sat: 0.46,
    stars: 0.35,
    lit: true,
    ink: '#0f0c0a',
    paper: '#efdfc4',
    vignette: 0.62,
  },
}

/** Виды камеры; виды говорящих (bour, gritsa, polesov) сцена наводит сама. */
const VIEWS: Record<string, View3D> = {
  wide: { at: [0.1, 1.55, -1.0], w: 12.9, h: 4.6 },
  salon: { at: [-0.55, 1.45, -1.3], w: 6.6, h: 3.4 },
  parrot: { at: [CAGE.x, CAGE.stand + 0.36, CAGE.z], w: 0.62, h: 0.56, yaw: -14, pitch: 4 },
  cage: { at: [CAGE.x - 0.05, 0.85, CAGE.z + 0.1], w: 1.4, h: 2.0, yaw: -12, pitch: 8 },
  windows: { at: [-0.55, 1.75, ZB], w: 5.4, h: 2.9, pitch: 3 },
  island: { at: [ISLE.x, ISLE.y, ZB], w: 1.5, h: 1.0, pitch: -8 },
  flies: { at: [ISLE.x + ISLE.w * 0.36, ISLE.y + ISLE.h * 0.32, ZB], w: 0.48, h: 0.36, pitch: -6 },
  piano: { at: [PIANO.x, 1.15, ZB + 0.3], w: 2.2, h: 1.9, pitch: 6 },
  table: { at: [TABLE.x, 0.95, TABLE.z], w: 3.6, h: 2.2, pitch: 14 },
  corner: { at: [-3.05, 0.85, 0.05], w: 2.3, h: 1.85, yaw: 34, pitch: 8 },
  bedroom: { at: [4.15, 1.3, -1.45], w: 4.0, h: 2.8 },
  cards: { at: [T8.x, T8.h, T8.z], w: 0.82, h: 0.62, pitch: 48 },
  hand: { at: [T8.x - 0.08, T8.h + 0.12, T8.z], w: 0.9, h: 0.66, yaw: -8, pitch: 24 },
  kitchen: { at: [-4.85, 1.35, -1.6], w: 2.9, h: 2.8 },
  stove: { at: [STOVE[0], STOVE[1] + 0.2, STOVE[2]], w: 0.9, h: 0.7, pitch: 14 },
  door: { at: [(YDOOR.x0 + YDOOR.x1) / 2, 1.2, ZB], w: 2.1, h: 2.5, pitch: 4 },
  bour: { at: [B_BED.x, 0.98, B_BED.z], w: 1.9, h: 1.55, yaw: -42, pitch: 8 },
  gritsa: { at: [G_CHAIR.x, 1.0, G_CHAIR.z], w: 1.9, h: 1.55, yaw: 40, pitch: 8 },
  polesov: { at: [P_SEAT.x - 0.1, 1.0, P_SEAT.z], w: 2.1, h: 1.7, yaw: -28, pitch: 9 },
}

export const bour3d: Scene3D = {
  id: 'bour',
  title: 'Квартира гадалки',
  fov: 30,
  shadow: { center: [0, 1.3, -1.0], size: 7.2 },
  cast: [BOUR, GRITSA, POLESOV, IPPOLIT_BALD, OSTAP_DANDY, CHARUSH, DYADYEV, KISL, NIKESHA, VLADYA, POLESOV_HELMET, FIREMAN, AGENT, AGENT_B],
  beasts: [BLACK_HORSE],
  defaultTime: 'day',
  times,
  build(k) {
    shell(k)
    under(k)
    upstairs(k)
    const win = windows(k)
    const yd = yardDoor(k)
    innerDoors(k)
    piano(k)
    isle(k)
    salonFurniture(k)
    salonTable(k)
    const lamp = hangingLamp(k)
    const cg = cage(k)
    const par = parrot(k, cg.perchY)
    bed(k)
    const t8 = table8(k)
    bedroomFurniture(k)
    const kit = kitchen(k)
    const cmp = compote(k)
    // самовар: на кухонной лавке или (samovar=table) посреди большого стола
    const samK = samovarMesh(k)
    samK.position.set(X0 + 0.24, 0.5, -0.32)
    const samT = samovarMesh(k)
    samT.position.set(TABLE.x + 0.1, TABLE.h + 0.008, TABLE.z - 0.05)
    k.cyl(0.22, 0.2, 0.012, k.mat('#a8843a', { rough: 0.35, metal: 0.8 }), 0, -0.01, 0, { parent: samT, seg: 20 })
    k.when((f) => f.samovar !== 'table', samK)
    k.when((f) => f.samovar === 'table', samT)
    people(k, { views: VIEWS, yardDoor: yd, drawer: t8.drawer, t8top: t8.top, kit, dish: cmp.dish, parrot: par, cageDoor: cg.door })
    // гл. XIV — после всего прежнего
    const c14 = chapter14(k, { views: VIEWS, samK, samT, yardDoor: yd })
    // гл. XIX — после всего прежнего (строится, когда сцене впервые приходят флаги главы)
    chapter19(k, c14, { views: VIEWS, parrot: par, lamp })
    // гл. XXVII — после всего прежнего (куклы и реквизит — когда сцене впервые приходят флаги главы)
    chapter27(k, c14, { views: VIEWS, parrot: par, t8top: t8.top })
    // (разработка) ?hotdbg — красные бусины на местах меток
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(bour3d.hotspots)) k.ball(0.025, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })

    // мягкий свет «из зала» (со стороны среза), без теней — комната не тонет в черноте
    const front = new THREE.DirectionalLight(new THREE.Color('#fff0dc'), 1.15)
    front.position.set(-3, 7, 12)
    front.target.position.set(0, 1, -1.6)
    k.root.add(front, front.target)
    // дневной свет из окон: широкие пятна на полу и мебели у окон
    const spills = WINS.map((o) => {
      const cx = (o.x0 + o.x1) / 2
      const s = new THREE.SpotLight(new THREE.Color('#fff4e2'), 9, 6.5, 1.05, 0.95, 1.3)
      s.position.set(cx, o.y1 - 0.1, ZB + 0.12)
      s.target.position.set(cx, 0.2, ZB + 2.6)
      k.root.add(s, s.target)
      return s
    })
    // отсвет стен и потолка, подсветка спальни и кухни
    const bounce = point(k, [0, 2.4, 0.9], '#ffe2b8', 3.2, 12, 1.1)
    const fillB = point(k, [4.2, 1.7, 0.1], '#ffe0b8', 2.2, 5.5, 1.3)
    const fillK = point(k, [-4.8, 1.8, -0.4], '#ffe0b8', 1.0, 4.5, 1.4)
    const stoveGlow = point(k, [STOVE[0], STOVE[1] + 0.15, STOVE[2] + 0.2], '#ff9a40', 0.35, 1.2, 2)
    let lit = false
    k.timed.push((time) => {
      lit = time === 'evening' || time === 'vision'
      lamp.flame.visible = lamp.glow.visible = lamp.spot.visible = lamp.point.visible = lit
      lamp.shade.emissiveIntensity = lit ? 0.8 : 0
      front.intensity = lit ? 0.3 : 1.15
      for (const s of spills) s.visible = !lit
      bounce.color.set(lit ? '#ffb46e' : '#ffe2b8')
      bounce.intensity = lit ? 1.1 : 3.2
      fillB.intensity = lit ? 0.4 : 2.2
      fillK.intensity = lit ? 0.3 : 1.0
      win.yard.map = yardTex(lit ? 'evening' : 'day')
      win.yard.needsUpdate = true
    })
    // огонь лампы дрожит, занавеси колышутся, керосинка теплится
    k.anim((t) => {
      const n = 0.5 * Math.sin(t * 13.1) + 0.3 * Math.sin(t * 23.7 + 1.3) + 0.2 * Math.sin(t * 5.3)
      lamp.flame.scale.set(1 - n * 0.03, 1 + n * 0.06, 1 - n * 0.03)
      if (lit) {
        lamp.spot.intensity = 16 * (1 + n * 0.035)
        lamp.point.intensity = 2.4 * (1 + n * 0.035)
      }
      lamp.glow.material.opacity = 0.58 + 0.06 * n
      stoveGlow.intensity = 0.35 + 0.08 * n
      // «На окнах колыхались темные коричневые занавеси с блямбами»
      win.curtains.forEach((c, i) => {
        c.rotation.x = Math.sin(t * 0.9 + i * 1.3) * 0.035 + 0.02
        c.rotation.z = Math.sin(t * 0.6 + i) * 0.012
      })
    })
  },
  views: VIEWS,
  hotspots: {
    parrot: [CAGE.x, CAGE.stand + 0.32, CAGE.z + 0.05],
    cage: [CAGE.x + 0.12, CAGE.stand + 0.62, CAGE.z + 0.15],
    island: [ISLE.x - 0.1, ISLE.y, ZB + 0.04],
    flies: [ISLE.x + ISLE.w * 0.4, ISLE.y + ISLE.h * 0.38, ZB + 0.04],
    piano: [PIANO.x - 0.42, PIANO.h + 0.22, ZB + 0.2],
    curtains: [WIN_1.x0 - 0.15, 1.6, ZB + 0.12],
    cards: [T8.x, T8.h + 0.02, T8.z],
    hand: [T8.x - 0.25, T8.h + 0.1, T8.z],
    stove: [STOVE[0], STOVE[1] + 0.25, STOVE[2] + 0.1],
    pail: [PAIL[0], 0.3, PAIL[1]],
    compote: [P_SEAT.x - 0.46, TABLE.h + 0.04, P_SEAT.z],
    table: [TABLE.x - 0.4, TABLE.h + 0.02, TABLE.z + 0.2],
    // гл. XIV
    samovar: [TABLE.x + 0.1, TABLE.h + 0.32, TABLE.z - 0.05],
    pies: [TABLE.x + 0.12, TABLE.h + 0.04, TABLE.z + 0.15],
    veal: [TABLE.x + 0.5, TABLE.h + 0.03, TABLE.z - 0.62],
    balls: [TABLE.x - 0.78, TABLE.h + 0.02, TABLE.z - 0.12],
    receipts: [O_SPEECH.x - 0.14, 1.16, O_SPEECH.z + 0.3],
    cash: [CASH[0], CASH[1] + 0.02, CASH[2]],
    reticule: [CASH[0] - 0.28, TABLE.h + 0.08, CASH[2] + 0.12],
    // гл. XIX
    saharnica: [SUGAR[0], SUGAR[1] + 0.06, SUGAR[2]],
    sapogi: [D_BOOTS.x + 0.02, 0.06, D_BOOTS.z + 0.1],
    vodka: [TABLE.x + 0.12, TABLE.h + 0.2, TABLE.z - 0.02],
  },
}
