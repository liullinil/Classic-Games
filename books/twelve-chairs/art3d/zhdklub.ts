// Новый клуб железнодорожников на Каланчевской площади — в объёме (глава XL «Сокровище», последняя глава романа).
// «Он в клубе железнодорожников, новом клубе… Вчера было открытие…»; «стул, который стоял в комнате шахматного кружка
// и имел самый обычный гамбсовский вид»; «Остап подошел к еще не замазанному на зиму окну и выдернул из гнезда
// задвижки обеих рам. …третье окно от парадного подъезда»; «Зеркальные окна нового здания жемчужно серели в свете
// подступавшего утра. В сыром воздухе звучали глуховатые голоса маневровых паровозов. Ипполит Матвеевич ловко
// вскарабкался на карниз, толкнул раму и бесшумно прыгнул в коридор»; «зацепив головой висевший на стене портрет
// Эммануила Ласкера»; «Он увидел сторожа в брезентовой спецодежде и в холодных сапогах»; «Клуб на них построили,
// солдатик! Видишь? Вот он, клуб! Паровое отопление, шашки с часами, буфет, театр, в галошах не пускают!..»;
// «Брильянты превратились в сплошные фасадные стекла и железобетонные перекрытия, прохладные гимнастические залы
// были сделаны из жемчуга. Алмазная диадема превратилась в театральный зал с вертящейся сценой, рубиновые подвески
// разрослись в целые люстры, золотые змеиные браслеты с изумрудами обернулись прекрасной библиотекой, а фермуар
// перевоплотился в детские ясли, планерную мастерскую, шахматный кабинет и бильярдную»; «Ипполит Матвеевич потрогал
// руками гранитную облицовку».
//
// Здание — кукольный домик, у которого снимается фасад. Зритель стоит на площади (+Z) и смотрит на клуб (−Z).
//   Снаружи: гранитный цоколь с карнизом, парадный подъезд с козырьком и вывеской, зеркальные окна (справа от подъезда —
//   четыре окна коридора; третье открывается), карнизы, красный флаг; мокрый тротуар, фонари, трамвайные рельсы.
//   В разрезе (cut): слева — театральный зал в два света с вертящейся сценой и люстрами; посередине — вестибюль
//   с гардеробом, галошами и лестницей, над ним библиотека и буфет; справа внизу — коридор вдоль фасада, за ним
//   (cut = 2 — без перегородки) шахматный кабинет и бильярдная; над ними детские ясли и планерная мастерская;
//   наверху — гимнастический зал. Перекрытия в разрезе — железобетон.
//   Отдельно (x ≈ 70) — «негодящий» старый клуб первого участка службы тяги из рассказа сторожа: печь, дрова,
//   сцена со стулом, лампочка.
//
// Время: rain (дождливый день, по умолчанию) · night · predawn («в свете подступавшего утра») · dawn («Было уже почти
//   светло», туман) · morning («Великолепное осеннее утро») · vision (сокровище: полный цвет) · tale (рассказ сторожа).
// Флаги:
//   cut    = 1 (фасад снят) | 2 (снята и перегородка коридора — видны шахматный кабинет и бильярдная);
//   ostap  = arrive | show | window | pull | hall | talk | go
//   ipp    = arrive | show | window | hall | talk | go | come | out3 | ledge | in3 | cdoor | lasker | chair | floor |
//            work | open | despair | rise | climb | away | back | pace | head | hear | lean | faint | beads | shout |
//            ice | granit | cry
//   storozh = come | talk | glad | tell | laugh | busy | tease | point | proud
//   cap    = 1 — на Ипполите Матвеевиче «грязная адмиральская фуражка»;
//   chair  = nails («ситец и рогожка свободно лежали на обивке») | open («пружины… и набивка»); tools = 1 — брошены
//            плоскогубцы и фуражка;   win = open — третье окно распахнуто;   cdoor = open — дверь шахматного кабинета;
//   rain = 1 · fog = 1 · steam = 1 (пар маневровых паровозов за крышами);
//   vis    = all | glass | pearl | diadem | rubin | zmei | fermuar | done | people — сокровище, ставшее клубом;
//   tale   = klub | drova | stul | lamp | slip | busy | korob — рассказ сторожа (старый клуб).
// Эффекты: lasker (портрет качается), gudok (гудок маневрового: клуб пара), jump (прыжок в окно), krik (крик).
// Виды: wide, facade, podyezd, okna, okno3, karniz, granit, karnizy, krysha, pair; в разрезе — razrez, koridor, kabinet,
//   stul, gvozdi, lasker, chasy, zaly, zal, scena, lyustra, biblioteka, yasli, planer, gimn, bufet, bilyard, vest,
//   galoshi, fermuar, steklo; старый клуб — staryklub, pechka, lampochka, busy; говорящие ostap, ipp, storozh.
// (Разработка: ?hotdbg — красные бусины на местах меток.)

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Doll, type Pose } from '../../../src/stage3d/doll'
import { type Flags, type Kit, type V3 } from '../../../src/stage3d/kit'
import { canvasTex, planks, plaster, signTex, softDisc, speckle, stains } from '../../../src/stage3d/textures'
import { IPPOLIT_FINAL, KLUB_CHIT, KLUB_FIZ, KLUB_NYANYA, KLUB_YUN, KLUB_ZHD, OSTAP_GREY, STOROZH40 } from './cast/ch40'
import { hole, rep, room, sash, slab, tm, wallX, wallZ } from './parts/cutaway'
import { chairMats, gambsChair } from './parts/gambs'
import { beadLoop, jewelMats, jewels, twinkle, type Jewels } from './parts/jewels'
import { at4, billiard, buffet, chessRoom, corridor, gliderShop, gym, inst, klubMats, library, nursery, plainChairGeo, radiatorGeo, theatre, vestibule, yachtCap, type Box, type KlubMats, type Shared } from './parts/klub40'
import { glintSprite, rod, type P2 } from './parts/shapes'

const D2R = Math.PI / 180
const RED = '#c8321f'

// ───────────── размеры ─────────────

const X0 = -14
const X1 = 14
/** Толщина наружных стен; плоскость среза (внутренняя грань фасада); задняя стена. */
const T = 0.4
const ZI = -T
const ZB = -10
/** Гранитный цоколь; полы и потолки трёх этажей; кровли и парапеты. */
const PL = 1.1
const FG = PL
const CG = 5.0
const F1 = 5.3
const C1 = 9.0
const F2 = 9.3
const C2 = 12.9
const TOP = 13.2
const PAR = 13.9
const PAR_T = 10.0
/** Оси стен: театр | середина, середина | правое крыло, между комнатами крыла; перегородка коридора. */
const XT = -4.2
const XV = 0.7
const XM = 7.35
const ZC = -2.6

const R: Record<'theatre' | 'vest' | 'corr' | 'chess' | 'bil' | 'lib' | 'nurs' | 'glid' | 'buf' | 'gym', Box> = {
  theatre: { x0: X0 + T, x1: XT - 0.1, y0: FG, y1: C1, zb: ZB, zf: ZI },
  vest: { x0: XT + 0.1, x1: XV - 0.1, y0: FG, y1: CG, zb: ZB, zf: ZI },
  corr: { x0: XV + 0.1, x1: X1 - T, y0: FG, y1: CG, zb: ZC + 0.1, zf: ZI },
  chess: { x0: XV + 0.1, x1: XM - 0.1, y0: FG, y1: CG, zb: ZB, zf: ZC - 0.1 },
  bil: { x0: XM + 0.1, x1: X1 - T, y0: FG, y1: CG, zb: ZB, zf: ZC - 0.1 },
  lib: { x0: XT + 0.1, x1: XV - 0.1, y0: F1, y1: C1, zb: ZB, zf: ZI },
  nurs: { x0: XV + 0.1, x1: XM - 0.1, y0: F1, y1: C1, zb: ZB, zf: ZI },
  glid: { x0: XM + 0.1, x1: X1 - T, y0: F1, y1: C1, zb: ZB, zf: ZI },
  buf: { x0: XT + 0.1, x1: XV - 0.1, y0: F2, y1: C2, zb: ZB, zf: ZI },
  gym: { x0: XV + 0.1, x1: X1 - T, y0: F2, y1: C2, zb: ZB, zf: ZI },
}

/** Парадный подъезд; окна коридора (третье от подъезда — WIN3); двери перегородки. */
const DOOR = { x: -1.75, w: 2.4, h: 3.3 }
const WINX = [2.7, 5.5, 8.3, 11.1]
const WIN3 = WINX[2]
const WG = { y0: FG + 0.75, w: 2.0, h: 2.6 }
const CDOOR = { chess: 6.6, bil: 10.5, w: 1.0, h: 2.2 }
/** Последний стул (как его ставит parts/klub40.ts) и то, как он повёрнут. */
const CHAIR: V3 = [R.chess.x0 + 3.05, FG, R.chess.zf - 1.5]
const CHAIR_TURN = -62
/** Старый клуб из рассказа сторожа. */
const OLD: V3 = [70, 0, 0]

// ───────────── помощники ─────────────

function point(k: Kit, p: V3, color: string, power: number, dist: number, decay = 1.5, parent?: THREE.Object3D): THREE.PointLight {
  const l = new THREE.PointLight(new THREE.Color(color), power, dist, decay)
  l.position.set(...p)
  ;(parent ?? k.root).add(l)
  return l
}

function halo(color: string, size: number, opacity: number, parent: THREE.Object3D, p: V3): THREE.Sprite {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDisc(color), transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }))
  s.scale.set(size, size, 1)
  s.position.set(...p)
  parent.add(s)
  return s
}

/** Прямоугольники в плоскости z одной сеткой; развёртка — в метрах (uv = x / tu, y / tv) или 0…1 поперёк. */
function quads(list: [number, number, number, number][], z: number, tu: number, tv: number, across?: 'u' | 'v'): THREE.BufferGeometry {
  const pos: number[] = []
  const uv: number[] = []
  const nor: number[] = []
  const idx: number[] = []
  list.forEach(([x0, y0, x1, y1], i) => {
    pos.push(x0, y0, z, x1, y0, z, x1, y1, z, x0, y1, z)
    const u0 = across === 'u' ? 0 : x0 / tu
    const u1 = across === 'u' ? 1 : x1 / tu
    const v0 = across === 'v' ? 0 : y0 / tv
    const v1 = across === 'v' ? 1 : y1 / tv
    uv.push(u0, v0, u1, v0, u1, v1, u0, v1)
    for (let j = 0; j < 4; j++) nor.push(0, 0, 1)
    idx.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3)
  })
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3))
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2))
  g.setIndex(idx)
  return g
}

// ───────────── фактуры ─────────────

/** «Гранитная облицовка»: серо-красный полированный гранит. */
function granitTex(): THREE.CanvasTexture {
  return canvasTex('zk-granit', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#3e3634'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 1500; i++) {
      const v = rnd()
      ctx.fillStyle = v < 0.4 ? `rgba(20,16,16,${0.2 + rnd() * 0.3})` : v < 0.78 ? `rgba(140,92,84,${0.18 + rnd() * 0.3})` : `rgba(206,194,184,${0.12 + rnd() * 0.22})`
      const s = 3 + rnd() * 6
      ctx.beginPath()
      ctx.ellipse(rnd() * w, rnd() * h, s, s * (0.5 + rnd() * 0.6), rnd() * 3, 0, Math.PI * 2)
      ctx.fill()
    }
    // швы плит
    ctx.fillStyle = 'rgba(20,16,16,0.7)'
    ctx.fillRect(0, 0, w, 2)
    ctx.fillRect(0, h / 2, w, 2)
    ctx.fillRect(0, 0, 2, h / 2)
    ctx.fillRect(w / 2, h / 2, 2, h / 2)
    stains(ctx, w, h, rnd, 6, 0.12, 0.3)
  })
}

/** «Железобетонные перекрытия» в разрезе: бетон с заполнителем и торцами арматуры. */
function betonTex(): THREE.CanvasTexture {
  return canvasTex('zk-beton', 256, 128, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#aaa69a'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 520; i++) {
      ctx.fillStyle = rnd() < 0.5 ? `rgba(60,56,50,${0.2 + rnd() * 0.4})` : `rgba(226,222,210,${0.2 + rnd() * 0.4})`
      ctx.beginPath()
      ctx.ellipse(rnd() * w, rnd() * h, 1 + rnd() * 3.4, 1 + rnd() * 2.6, rnd() * 3, 0, Math.PI * 2)
      ctx.fill()
    }
    for (const y of [h * 0.26, h * 0.74])
      for (let x = 16; x < w; x += 32) {
        ctx.fillStyle = '#2a2622'
        ctx.beginPath()
        ctx.arc(x, y, 5.5, 0, Math.PI * 2)
        ctx.fill()
        ctx.fillStyle = '#6a5a4a'
        ctx.beginPath()
        ctx.arc(x - 1.2, y - 1.2, 2, 0, Math.PI * 2)
        ctx.fill()
      }
    ctx.fillStyle = 'rgba(20,18,16,0.55)'
    ctx.fillRect(0, 0, w, 3)
    ctx.fillRect(0, h - 3, w, 3)
  })
}

/** Стены в разрезе — чертёжная штриховка. */
function hatchTex(): THREE.CanvasTexture {
  return canvasTex('zk-hatch', 64, 64, (ctx, w, h) => {
    ctx.fillStyle = '#cfc6b0'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = '#4a4238'
    ctx.lineWidth = 2.2
    for (let i = -h; i < w + h; i += 16) {
      ctx.beginPath()
      ctx.moveTo(i, h)
      ctx.lineTo(i + h, 0)
      ctx.stroke()
    }
  })
}

/** Плитка вестибюля — шашками. */
function tileTex(): THREE.CanvasTexture {
  return canvasTex('zk-tile', 256, 256, (ctx, w, h, rnd) => {
    for (let y = 0; y < 4; y++)
      for (let x = 0; x < 4; x++) {
        const v = (x + y) % 2 ? 196 + rnd() * 14 : 92 + rnd() * 14
        ctx.fillStyle = `rgb(${v},${v * 0.96},${v * 0.88})`
        ctx.fillRect(x * 64, y * 64, 64, 64)
        ctx.strokeStyle = 'rgba(30,26,20,0.5)'
        ctx.strokeRect(x * 64 + 0.5, y * 64 + 0.5, 63, 63)
      }
    stains(ctx, w, h, rnd, 6, 0.12, 0.4)
  })
}

/** Мокрый асфальт тротуара и торцы мостовой. */
function asphaltTex(): THREE.CanvasTexture {
  return canvasTex('zk-asphalt', 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#4c4a48'
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 30, 0.3, 0.45)
    speckle(ctx, w, h, rnd, 6000, 0.16, 2.4)
  })
}

function cobbleTex(): THREE.CanvasTexture {
  return canvasTex('zk-cobble', 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#3e3a38'
    ctx.fillRect(0, 0, w, h)
    for (let y = 0; y < h; y += 22)
      for (let x = (y / 22) % 2 ? -12 : 0; x < w; x += 24) {
        const v = 78 + rnd() * 64
        ctx.fillStyle = `rgb(${v},${v * 0.97},${v * 0.93})`
        ctx.beginPath()
        ctx.ellipse(x + 12 + (rnd() - 0.5) * 4, y + 11, 10 + rnd() * 2, 8.5 + rnd() * 2, rnd(), 0, Math.PI * 2)
        ctx.fill()
        ctx.fillStyle = 'rgba(236,240,244,0.22)'
        ctx.beginPath()
        ctx.ellipse(x + 9, y + 8, 5, 3, 0, 0, Math.PI * 2)
        ctx.fill()
      }
  })
}

// ───────────── материалы ─────────────

interface Mats extends KlubMats {
  fac: THREE.Material
  facL: THREE.Material
  granit: THREE.MeshStandardMaterial
  beton: THREE.Material
  wallA: THREE.Material
  wallB: THREE.Material
  wallW: THREE.Material
  parq: THREE.Material
  parqL: THREE.Material
  tile: THREE.Material
  ceil: THREE.Material
  frame: THREE.Material
  glass: THREE.MeshStandardMaterial
  glassB: THREE.Material
  roof: THREE.Material
}

function mats(k: Kit): Mats {
  return {
    ...klubMats(k),
    fac: tm(k, rep(plaster('#c6beac', { worn: 0.22, key: 'zk-fac' }), 1 / 4), { rough: 0.92 }),
    facL: k.mat('#ddd6c6', { rough: 0.85 }),
    granit: tm(k, rep(granitTex(), 1 / 1.6, 1 / 1.1), { rough: 0.3 }),
    beton: k.mat('#a8a498', { rough: 0.95 }),
    wallA: tm(k, rep(plaster('#d8ccae', { worn: 0.18, key: 'zk-wa' }), 1 / 3.4), { rough: 0.95 }),
    wallB: tm(k, rep(plaster('#b9c4b4', { worn: 0.18, key: 'zk-wb' }), 1 / 3.4), { rough: 0.95 }),
    wallW: tm(k, rep(plaster('#e6e2d6', { worn: 0.12, key: 'zk-ww' }), 1 / 3.4), { rough: 0.95 }),
    parq: tm(k, rep(planks('#9a7242', { dir: 'h', n: 12, worn: 0.2, key: 'zk-parq' }), 1 / 2.4), { rough: 0.55 }),
    parqL: tm(k, rep(planks('#c2a070', { dir: 'h', n: 12, worn: 0.15, key: 'zk-parql' }), 1 / 2.4), { rough: 0.55 }),
    tile: tm(k, rep(tileTex(), 1 / 1.6), { rough: 0.45 }),
    ceil: k.mat('#ebe6d8', { rough: 1 }),
    frame: k.mat('#3a2c20', { rough: 0.5 }),
    glass: new THREE.MeshStandardMaterial({ color: '#aab4ba', roughness: 0.08, metalness: 0.55, transparent: true, opacity: 0.4, emissive: new THREE.Color('#aeb8c2'), emissiveIntensity: 0, side: THREE.DoubleSide }),
    glassB: k.mat('#9fb0b4', { rough: 0.06, metal: 0.4, transparent: true, opacity: 0.2 }),
    roof: k.mat('#3a3a3c', { rough: 0.8 }),
  }
}

// ───────────── несущее: цоколь, стены, перекрытия, отделка комнат ─────────────

/** Окна в задней стене (во двор): x, низ, ширина, высота. */
const BACKWIN: [number, number, number, number][] = [
  [R.chess.x0 + 3.2, FG + 0.95, 1.6, 2.2],
  [R.bil.x0 + 3.0, FG + 0.95, 1.6, 2.2],
  [R.nurs.x0 + 2.2, F1 + 0.95, 1.5, 1.9],
  [R.nurs.x0 + 4.9, F1 + 0.95, 1.5, 1.9],
  [R.glid.x0 + 3.0, F1 + 0.95, 1.5, 1.9],
  [R.gym.x0 + 7.5, F2 + 1.25, 1.8, 1.9],
  [R.gym.x0 + 10.5, F2 + 1.25, 1.8, 1.9],
]
const backHoles = (b: Box) => BACKWIN.filter(([x, y]) => x > b.x0 && x < b.x1 && y > b.y0 && y < b.y1).map(([x, y, w, h]) => hole(x - w / 2, y, w, h))
/** Проём лестницы в перекрытии над вестибюлем. */
const STAIR = { x0: R.vest.x1 - 1.42, x1: R.vest.x1, z0: ZI - 8.2, z1: ZI - 3.6 }

function structure(k: Kit, M: Mats): void {
  const g = k.group()
  // цоколь: ядро под полами и гранитный выступ с карнизом — на него карабкаются к окну
  const gr = (nx: number, ny: number) => k.texN(granitTex(), nx, ny, { rough: 0.3 })
  k.box(X1 - X0 + 0.2, PL - 0.04, -ZB + T - 0.3, gr(18, 1), 0, 0, (ZB - T + ZI) / 2 - 0.05, { parent: g })
  k.box(X1 - X0 + 0.6, PL - 0.07, 0.7, gr(18, 1), 0, 0, -0.05, { parent: g })
  k.box(X1 - X0 + 0.72, 0.07, 0.8, gr(18, 0.3), 0, PL - 0.07, -0.02, { parent: g })
  for (const s of [-1, 1]) k.box(0.3, PL, -ZB + T, gr(7, 1), s * (X1 + 0.15), 0, (ZB - T) / 2, { parent: g })
  // наружные стены: боковые и задняя (с окнами во двор)
  wallZ(k, X0, T, ZB - T, ZI, PL - 0.04, PAR_T, M.fac, [], g)
  wallZ(k, X1 - T, T, ZB - T, ZI, PL - 0.04, PAR, M.fac, [], g)
  wallX(k, X0, XT - 0.1, ZB, T, PL - 0.04, PAR_T, M.fac, [], g)
  wallX(k, XT - 0.1, X1, ZB, T, PL - 0.04, PAR, M.fac, BACKWIN.map(([x, y, w, h]) => hole(x - w / 2, y, w, h)), g)
  for (const [x, y, w, h] of BACKWIN) sash(k, x, y, w, h, ZB, T, M.white, M.glassB, g, { cols: 2, rows: 2 })
  // внутренние стены — поэтажно (между перекрытиями)
  const W = 0.2
  for (const [y0, y1] of [
    [PL - 0.04, C1 + 0.03],
    [F2 - 0.03, PAR],
  ])
    wallZ(k, XT - 0.1, W, ZB, ZI, y0, y1, M.wallA, [], g)
  for (const [y0, y1] of [
    [PL - 0.04, CG + 0.03],
    [F1 - 0.03, C1 + 0.03],
    [F2 - 0.03, C2 + 0.03],
  ])
    wallZ(k, XV - 0.1, W, ZB, ZI, y0, y1, M.wallA, [], g)
  wallZ(k, XM - 0.1, W, ZB, ZC - 0.1, PL - 0.04, CG + 0.03, M.wallA, [], g)
  wallZ(k, XM - 0.1, W, ZB, ZI, F1 - 0.03, C1 + 0.03, M.wallA, [], g)
  // перекрытия; над вестибюлем — проём лестницы
  const sl = (x0: number, x1: number, top: number, d: number, holes: [number, number, number, number][] = []) => {
    const xs = [x0, ...holes.flatMap((h) => [h[0], h[1]]), x1]
    for (let i = 0; i < xs.length; i += 2) if (xs[i + 1] - xs[i] > 0.01) slab(k, xs[i], xs[i + 1], ZB, ZI, top, d, M.beton, g)
    for (const h of holes) {
      slab(k, h[0], h[1], ZB, h[2], top, d, M.beton, g)
      slab(k, h[0], h[1], h[3], ZI, top, d, M.beton, g)
    }
  }
  sl(XT + 0.1, X1 - T, F1 - 0.036, F1 - CG - 0.072, [[STAIR.x0, STAIR.x1, STAIR.z0, STAIR.z1]])
  sl(X0 + T, X1 - T, F2 - 0.036, F2 - C1 - 0.072)
  sl(XT + 0.1, X1 - T, TOP - 0.036, TOP - C2 - 0.072)
  // кровли
  k.box(XT - 0.1 - X0 - T, 0.07, -ZB + T - 0.1, M.roof, (X0 + T + XT - 0.1) / 2, F2 - 0.03, (ZB + ZI) / 2 - 0.1, { parent: g, cast: false })
  k.box(X1 - T - XT - 0.1, 0.07, -ZB + T - 0.1, M.roof, (XT + 0.1 + X1 - T) / 2, TOP - 0.03, (ZB + ZI) / 2 - 0.1, { parent: g, cast: false })
  // отделка комнат
  const base = M.woodD
  room(k, { ...R.theatre, wall: M.wallA, floor: M.parq, ceil: M.ceil, base, trim: M.facL, dado: { h: 1.3, m: M.oak } }, g)
  room(k, { ...R.vest, wall: M.wallA, floor: M.tile, ceil: M.ceil, base, trim: M.facL }, g)
  // коридор: задней стены у отделки нет — перегородка снимается отдельно (partition)
  slab(k, R.corr.x0, R.corr.x1, ZC - 0.1, ZI, FG, 0.03, M.parq, g)
  slab(k, R.corr.x0, R.corr.x1, ZC - 0.1, ZI, CG - 0.03, 0.03, M.ceil, g, true)
  wallZ(k, R.corr.x0 + 0.006, 0.02, ZC - 0.1, ZI, FG, CG, M.wallA, [], g, false)
  wallZ(k, R.corr.x1 - 0.026, 0.02, ZC - 0.1, ZI, FG, CG, M.wallA, [], g, false)
  room(k, { ...R.chess, wall: M.wallB, floor: M.parq, ceil: M.ceil, base, back: backHoles(R.chess), dado: { h: 1.0, m: M.oak } }, g)
  room(k, { ...R.bil, wall: M.wallA, floor: M.parq, ceil: M.ceil, base, back: backHoles(R.bil), dado: { h: 1.0, m: M.oak } }, g)
  // пол библиотеки — с проёмом лестницы (отделку пола кладём полосами сами)
  room(k, { ...R.lib, wall: M.wallB, floor: M.parq, ceil: M.ceil, base }, g)
  room(k, { ...R.nurs, wall: M.wallW, floor: M.parqL, ceil: M.ceil, base: M.white, back: backHoles(R.nurs) }, g)
  room(k, { ...R.glid, wall: M.wallW, floor: M.parqL, ceil: M.ceil, base, back: backHoles(R.glid) }, g)
  room(k, { ...R.buf, wall: M.wallA, floor: M.tile, ceil: M.ceil, base, dado: { h: 1.2, m: M.oak } }, g)
  room(k, { ...R.gym, wall: M.wallW, floor: M.parqL, ceil: M.ceil, base, back: backHoles(R.gym) }, g)
  // лестничный проём: тёмный колодец поверх пола библиотеки и под потолком вестибюля
  k.box(STAIR.x1 - STAIR.x0 - 0.02, 0.012, STAIR.z1 - STAIR.z0, k.mat('#1c1814', { rough: 1 }), (STAIR.x0 + STAIR.x1) / 2, F1 + 0.002, (STAIR.z0 + STAIR.z1) / 2, { parent: g, cast: false })
  k.box(STAIR.x1 - STAIR.x0 - 0.02, 0.012, STAIR.z1 - STAIR.z0, k.mat('#1c1814', { rough: 1 }), (STAIR.x0 + STAIR.x1) / 2, CG - 0.046, (STAIR.z0 + STAIR.z1) / 2, { parent: g, cast: false })
  k.bake(g)
  // разрез: торцы перекрытий — железобетон, торцы стен — штриховка
  const z = ZI + 0.006
  const slabs: [number, number, number, number][] = [
    [XT - 0.1, CG + 0.036, X1, F1 - 0.036],
    [X0, C1 + 0.036, X1, F2 - 0.036],
    [XT - 0.1, C2 + 0.036, X1, TOP - 0.036],
  ]
  const bt = betonTex()
  bt.wrapS = THREE.RepeatWrapping
  const sm = new THREE.Mesh(quads(slabs, z, 0.9, 1, 'v'), k.mat('#ffffff', { map: bt, rough: 0.95 }))
  sm.receiveShadow = true
  k.root.add(sm)
  const walls: [number, number, number, number][] = [
    [X0, PL, X0 + T, C1 + 0.036],
    [X1 - T, PL, X1, CG + 0.036],
    [X1 - T, F1 - 0.036, X1, C1 + 0.036],
    [X1 - T, F2 - 0.036, X1, C2 + 0.036],
    [XT - 0.1, PL, XT + 0.1, CG + 0.036],
    [XT - 0.1, F1 - 0.036, XT + 0.1, C1 + 0.036],
    [XT - 0.1, F2 - 0.036, XT + 0.1, C2 + 0.036],
    [XV - 0.1, PL, XV + 0.1, CG + 0.036],
    [XV - 0.1, F1 - 0.036, XV + 0.1, C1 + 0.036],
    [XV - 0.1, F2 - 0.036, XV + 0.1, C2 + 0.036],
    [XM - 0.1, F1 - 0.036, XM + 0.1, C1 + 0.036],
  ]
  const ht = hatchTex()
  ht.wrapS = ht.wrapT = THREE.RepeatWrapping
  const wm = new THREE.Mesh(quads(walls, z, 0.4, 0.4), k.mat('#ffffff', { map: ht, rough: 1 }))
  wm.receiveShadow = true
  k.root.add(wm)
}

// ───────────── фасад (снимается флагом cut) ─────────────

interface Facade {
  group: THREE.Group
  /** Створки третьего окна — открываются внутрь. */
  leaves: THREE.Group[]
  lampGlow: THREE.Object3D[]
  flag: THREE.Mesh
}

function facade(k: Kit, M: Mats): Facade {
  const F = k.group()
  const g = k.group(0, 0, 0, { parent: F })
  const holesL: P2[][] = []
  const holesR: P2[][] = []
  const panes: [number, number, number, number][] = []
  const zf = -0.2
  /** Окно: проём, тёмная рама с переплётом, зеркальное стекло, наружный отлив. */
  const win = (x: number, y0: number, w: number, h: number, cols: number, rows: number, o: { leaf?: boolean } = {}) => {
    ;(x < XT ? holesL : holesR).push(hole(x - w / 2, y0, w, h))
    const b = 0.07
    k.box(w, b, 0.1, M.frame, x, y0, zf, { parent: g })
    k.box(w, b, 0.1, M.frame, x, y0 + h - b, zf, { parent: g })
    for (const s of [-1, 1]) k.box(b, h, 0.1, M.frame, x + s * (w / 2 - b / 2), y0, zf, { parent: g })
    if (o.leaf) {
      // у третьего окна низ — две створки (их ставит leaves), верх — глухая фрамуга
      k.box(w, b, 0.1, M.frame, x, y0 + 1.9, zf, { parent: g })
      panes.push([x - w / 2 + b, y0 + 1.9 + b, x + w / 2 - b, y0 + h - b])
    } else {
      for (let i = 1; i < cols; i++) k.box(b * 0.7, h, 0.07, M.frame, x - w / 2 + (w / cols) * i, y0, zf, { parent: g })
      for (let i = 1; i < rows; i++) k.box(w, b * 0.7, 0.07, M.frame, x, y0 + (h / rows) * i, zf, { parent: g })
      panes.push([x - w / 2 + b, y0 + b, x + w / 2 - b, y0 + h - b])
    }
    k.box(w + 0.3, 0.09, 0.22, M.facL, x, y0 - 0.09, 0.07, { parent: g })
  }
  // театральное крыло: три высоких окна в два света
  for (const x of [-11.7, -8.95, -6.2]) win(x, FG + 1.3, 1.9, 5.7, 2, 5)
  // над подъездом — сплошное стекло лестничной клетки
  win(DOOR.x, F1 + 0.6, 3.0, 6.5, 3, 6)
  // правое крыло: коридор, ясли и мастерская, гимнастический зал
  WINX.forEach((x, i) => win(x, WG.y0, WG.w, WG.h, 2, 3, { leaf: i === 2 }))
  for (const x of WINX) win(x, F1 + 0.8, 2.0, 2.3, 2, 2)
  for (const x of WINX) win(x, F2 + 0.7, 2.2, 2.5, 3, 2)
  holesR.push(hole(DOOR.x - DOOR.w / 2, PL, DOOR.w, DOOR.h))
  wallX(k, X0, XT - 0.1, 0, T, PL, PAR_T, M.fac, holesL, g)
  wallX(k, XT - 0.1, X1, 0, T, PL, PAR, M.fac, holesR, g)
  // карнизы и лопатки
  const band = (x0: number, x1: number, y: number, hh: number, out: number, m: THREE.Material = M.facL) => k.box(x1 - x0, hh, out + 0.02, m, (x0 + x1) / 2, y, out / 2, { parent: g })
  band(XT - 0.1, X1 + 0.1, CG + 0.02, 0.26, 0.14)
  band(X0 - 0.1, X1 + 0.1, C1 + 0.02, 0.26, 0.16)
  band(X0 - 0.2, XT - 0.1, C1 + 0.28, 0.2, 0.4)
  band(X0 - 0.14, XT - 0.1, PAR_T - 0.1, 0.12, 0.1)
  band(XT - 0.2, X1 + 0.2, C2 + 0.06, 0.2, 0.3)
  band(XT - 0.28, X1 + 0.28, C2 + 0.26, 0.16, 0.48)
  band(XT - 0.2, X1 + 0.14, PAR - 0.1, 0.12, 0.1)
  for (const x of [XV + 0.6, 4.1, 6.9, 9.7, 12.5, X1 - 0.3]) k.box(0.5, C2 + 0.06 - PL, 0.1, M.fac, x, PL, 0.05, { parent: g })
  for (const x of [X0 + 0.5, -10.3, -7.6, XT - 0.6]) k.box(0.6, C1 + 0.28 - PL, 0.12, M.fac, x, PL, 0.06, { parent: g })
  for (const x of [XT + 0.5, XV - 0.5]) k.box(0.55, C2 + 0.06 - PL, 0.14, M.fac, x, PL, 0.07, { parent: g })
  // парадный подъезд: дубовые двери со стеклом, фрамуга, козырёк с вывеской
  const dx = DOOR.x
  k.box(DOOR.w + 0.3, 0.16, 0.3, M.woodD, dx, PL + DOOR.h - 0.16, -0.1, { parent: g })
  for (const s of [-1, 1]) k.box(0.15, DOOR.h, 0.3, M.woodD, dx + s * (DOOR.w / 2 + 0.0), PL, -0.1, { parent: g })
  k.box(DOOR.w, 0.1, 0.12, M.woodD, dx, PL + 2.5, -0.16, { parent: g })
  for (const s of [-1, 1]) {
    k.box(DOOR.w / 2 - 0.1, 2.5, 0.07, M.wood, dx + s * (DOOR.w / 4 - 0.02), PL, -0.16, { parent: g })
    k.box(0.04, 0.5, 0.06, M.brass, dx + s * 0.12, PL + 1.0, -0.1, { parent: g, cast: false })
    panes.push([dx + s * (DOOR.w / 4) - 0.36, PL + 1.2, dx + s * (DOOR.w / 4) + 0.36, PL + 2.3])
  }
  panes.push([dx - DOOR.w / 2 + 0.12, PL + 2.62, dx + DOOR.w / 2 - 0.12, PL + DOOR.h - 0.2])
  k.box(5.0, 0.2, 2.0, M.beton, dx, PL + DOOR.h + 0.12, 1.0, { parent: g })
  k.box(5.04, 0.5, 0.08, M.woodD, dx, PL + DOOR.h + 0.02, 1.98, { parent: g })
  for (const s of [-1, 1]) rod(k, [dx + s * 2.3, PL + DOOR.h + 0.3, 1.8], [dx + s * 2.3, PL + DOOR.h + 1.9, 0.04], 0.025, M.iron, g, 6)
  const sign = signTex('zk-sign', 9.6, 0.92, [{ text: 'КЛУБ ЖЕЛЕЗНОДОРОЖНИКОВ', size: 0.5, ls: 0.12 }], { bg: '#2a2018', fg: '#e8d8a8', border: '#c9a24a', worn: 0.15 })
  k.plane(4.8, 0.46, k.mat('#ffffff', { map: sign, rough: 0.6 }), dx, PL + DOOR.h + 0.27, 2.025, { parent: g })
  // флагшток над подъездом
  k.cyl(0.03, 0.045, 2.6, M.iron, dx, PAR, -0.2, { parent: g, seg: 6 })
  k.bake(g)
  // стёкла — одной сеткой; створки третьего окна — отдельно
  const gm = new THREE.Mesh(quads(panes, zf - 0.01, 1, 1), M.glass)
  gm.renderOrder = 2
  F.add(gm)
  const leaves: THREE.Group[] = []
  const lw = (WG.w - 0.14) / 2
  for (const s of [-1, 1]) {
    const leaf = k.group(WIN3 + s * (WG.w / 2 - 0.07), WG.y0 + 0.07, zf, { parent: F })
    const b = 0.06
    k.box(lw, b, 0.06, M.frame, -s * (lw / 2), 0, 0, { parent: leaf })
    k.box(lw, b, 0.06, M.frame, -s * (lw / 2), 1.83 - b, 0, { parent: leaf })
    k.box(lw, b * 0.7, 0.05, M.frame, -s * (lw / 2), 0.92, 0, { parent: leaf })
    for (const e of [0, 1]) k.box(b, 1.83, 0.06, M.frame, -s * (e ? lw - b / 2 : b / 2), 0, 0, { parent: leaf })
    const p = k.plane(lw - 0.1, 1.72, M.glass, -s * (lw / 2), 0.915, -0.01, { parent: leaf })
    p.renderOrder = 2
    // задвижка — латунный шпингалет
    k.box(0.03, 0.2, 0.03, M.brass, -s * (lw - 0.05), 0.08, -0.04, { parent: leaf, cast: false })
    leaves.push(leaf)
  }
  // батареи парового отопления под окнами коридора — на фасадной стене
  inst(radiatorGeo(), M.enamel, WINX.map((x) => at4(x, FG, ZI - 0.09, 180)), F)
  // красный флаг
  const flag = k.plane(1.7, 1.05, k.mat(RED, { rough: 0.9, side: THREE.DoubleSide }), 0.86, 0, 0, { parent: k.group(dx, PAR + 2.0, -0.2, { parent: F }) })
  // шары-фонари у подъезда — на гранитных тумбах крыльца (горят в сумерках)
  const lampGlow: THREE.Object3D[] = []
  return { group: F, leaves, lampGlow, flag }
}

// ───────────── перегородка коридора (снимается флагом cut = 2) ─────────────

function partition(k: Kit, M: Mats): { group: THREE.Group; door: THREE.Group } {
  const P = k.group()
  const g = k.group(0, 0, 0, { parent: P })
  const holes = [CDOOR.chess, CDOOR.bil].map((x) => hole(x - CDOOR.w / 2, FG, CDOOR.w, CDOOR.h))
  wallX(k, XV + 0.1, X1 - T, ZC + 0.1, 0.2, FG - 0.02, CG + 0.03, M.wallA, holes, g)
  k.box(X1 - T - XV - 0.2, 1.0, 0.012, M.oak, (XV + X1 - T) / 2 + 0.05, FG, ZC + 0.112, { parent: g, cast: false })
  const plate = (text: string, key: string, x: number) => {
    const t = signTex(key, 4.6, 0.7, [{ text, size: 0.36, ls: 0.1 }], { bg: '#e8e2d2', fg: '#1e3a6a', border: '#1e3a6a', worn: 0.15 })
    k.plane(0.92, 0.14, k.mat('#ffffff', { map: t, rough: 0.5 }), x, FG + CDOOR.h + 0.22, ZC + 0.125, { parent: g })
  }
  plate('ШАХМАТНЫЙ КАБИНЕТ', 'zk-pl-chess', CDOOR.chess)
  plate('БИЛЬЯРДНАЯ', 'zk-pl-bil', CDOOR.bil)
  for (const x of [CDOOR.chess, CDOOR.bil]) {
    k.box(CDOOR.w + 0.2, 0.1, 0.26, M.woodD, x, FG + CDOOR.h, ZC, { parent: g })
    for (const s of [-1, 1]) k.box(0.1, CDOOR.h, 0.26, M.woodD, x + s * (CDOOR.w / 2 + 0.05), FG, ZC, { parent: g })
  }
  // дверь бильярдной закрыта; дверь шахматного кабинета — на петле
  k.box(CDOOR.w - 0.02, CDOOR.h - 0.02, 0.05, M.oak, CDOOR.bil, FG, ZC + 0.05, { parent: g })
  k.bake(g)
  const door = k.group(CDOOR.chess + CDOOR.w / 2, FG, ZC + 0.05, { parent: P })
  k.box(CDOOR.w - 0.02, CDOOR.h - 0.02, 0.05, M.oak, -CDOOR.w / 2, 0, 0, { parent: door })
  k.box(0.04, 0.14, 0.09, M.brass, -CDOOR.w + 0.12, 1.05, 0.02, { parent: door, cast: false })
  return { group: P, door }
}

// ───────────── площадь перед клубом ─────────────

interface Street {
  lampGlow: THREE.Object3D[]
  lampLights: THREE.PointLight[]
  rain: THREE.LineSegments
  fog: THREE.Sprite[]
  steam: THREE.Sprite[]
  posts: THREE.Group
}

function street(k: Kit, M: Mats): Street {
  const g = k.group()
  const asph = k.texN(asphaltTex(), 24, 1.2, { rough: 0.5 })
  const cob = k.texN(cobbleTex(), 46, 23, { rough: 0.55 })
  const grS = k.texN(granitTex(), 2.4, 0.4, { rough: 0.35 })
  k.box(120, 0.3, 5.6, asph, 0, -0.3, 2.6, { parent: g })
  k.box(120, 0.2, 0.22, k.mat('#77736c', { rough: 0.7 }), 0, -0.2, 5.5, { parent: g })
  k.box(120, 0.3, 60, cob, 0, -0.42, 35.5, { parent: g })
  k.box(160, 0.3, 60, k.mat('#4a4844', { rough: 1 }), 0, -0.33, -35, { parent: g })
  // трамвайные рельсы
  for (const z of [10.2, 11.7, 14.6, 16.1]) k.box(120, 0.05, 0.07, k.mat('#8a8c90', { rough: 0.25, metal: 0.8 }), 0, -0.14, z, { parent: g, cast: false })
  // крыльцо: шесть ступеней, гранитные тумбы с шарами-фонарями
  const n = 6
  for (let i = 0; i < n; i++) k.box(3.9, (PL / n) * (n - i), 0.34, grS, DOOR.x, 0, 0.47 + i * 0.33 + 0.5, { parent: g })
  k.box(3.9, PL, 0.52, grS, DOOR.x, 0, 0.55, { parent: g })
  const lampGlow: THREE.Object3D[] = []
  const lampLights: THREE.PointLight[] = []
  for (const s of [-1, 1]) {
    k.box(0.5, PL + 0.25, 2.5, grS, DOOR.x + s * 2.2, 0, 1.55, { parent: g })
    k.cyl(0.035, 0.05, 1.3, M.iron, DOOR.x + s * 2.2, PL + 0.25, 2.5, { parent: g, seg: 6 })
    const globe = k.ball(0.19, k.mat('#f4ecd2', { rough: 0.3, emissive: '#000000' }), DOOR.x + s * 2.2, PL + 1.72, 2.5, { parent: k.root, cast: false })
    const lit = k.ball(0.2, k.glow('#fff0c8', 0.95), DOOR.x + s * 2.2, PL + 1.72, 2.5, { cast: false })
    lampGlow.push(lit, halo('#ffe2a8', 2.0, 0.55, k.root, [DOOR.x + s * 2.2, PL + 1.72, 2.5]))
    void globe
  }
  lampLights.push(point(k, [DOOR.x, PL + 2.2, 3.2], '#ffdca0', 0, 16, 1.4))
  // уличные фонари на тротуаре (в разрезе убираются — не заслоняют комнаты)
  const posts = k.group()
  for (const x of [-10.5, 13.4, 22]) {
    k.cyl(0.07, 0.12, 4.6, M.iron, x, 0, 4.9, { parent: posts, seg: 8 })
    k.box(0.9, 0.05, 0.05, M.iron, x, 4.3, 4.9, { parent: posts })
    k.cyl(0.2, 0.1, 0.26, k.mat('#2a2826', { rough: 0.4 }), x, 4.6, 4.9, { parent: posts, seg: 10 })
    const lit = k.ball(0.15, k.glow('#fff2d0', 0.95), x, 4.52, 4.9, { cast: false, parent: posts })
    lampGlow.push(lit, halo('#ffe8b8', 2.4, 0.5, posts, [x, 4.5, 4.9]))
  }
  lampLights.push(point(k, [13.4, 4.3, 4.6], '#ffe2b0', 0, 15, 1.4))
  // соседние дома и дальние силуэты: трубы, водокачка, семафор — за клубом товарные пути
  const nb = k.mat('#8a8478', { rough: 1 })
  k.box(22, 8.5, 12, nb, -26, 0, -6.2, { parent: g })
  k.box(20, 10.5, 12, k.mat('#948c7e', { rough: 1 }), 25, 0, -6.2, { parent: g })
  const dark = k.mat('#22262a', { rough: 0.3, metal: 0.3 })
  for (const x of [-34, -30.5, -27, -23.5, -20, -16.6]) for (const y of [1.8, 5.2]) k.box(1.4, 2.0, 0.05, dark, x, y, -0.18, { parent: g, cast: false })
  for (const x of [16.6, 20, 23.4, 26.8, 30.2, 33.6]) for (const y of [1.8, 5.0, 8.0]) k.box(1.4, 1.9, 0.05, dark, x, y, -0.18, { parent: g, cast: false })
  const sil = k.mat('#5a5a5c', { rough: 1 })
  k.cyl(0.7, 1.0, 22, sil, -9, 0, -30, { parent: g, seg: 10 })
  k.cyl(1.9, 1.6, 4.5, sil, 17, 12, -34, { parent: g, seg: 12 })
  k.cyl(1.0, 1.4, 12, sil, 17, 0, -34, { parent: g, seg: 10 })
  k.cyl(0.0, 2.2, 1.8, sil, 17, 16.5, -34, { parent: g, seg: 12 })
  k.box(40, 7, 10, sil, 2, 0, -26, { parent: g })
  k.bake(g)
  // лужи
  k.puddle(3.6, 3.4, 1.5, 0.6, 0.004)
  k.puddle(9.4, 2.6, 1.1, 0.5, 0.004)
  k.puddle(-7.2, 3.6, 1.7, 0.55, 0.004)
  k.puddle(1.0, 8.0, 2.6, 0.9, -0.108)
  k.puddle(12.0, 13.0, 3.0, 1.0, -0.108)
  // дождь: косые штрихи перед фасадом
  const N = 320
  const rp = new Float32Array(N * 6)
  for (let i = 0; i < N; i++) {
    const x = -17 + k.rnd() * 34
    const y = k.rnd() * 15
    const z = 0.6 + k.rnd() * 8
    rp.set([x, y, z, x - 0.12, y - 0.6, z], i * 6)
  }
  const rg = new THREE.BufferGeometry()
  rg.setAttribute('position', new THREE.BufferAttribute(rp, 3))
  const rain = new THREE.LineSegments(rg, new THREE.LineBasicMaterial({ color: 0xd4dce2, transparent: true, opacity: 0.34, fog: false }))
  rain.frustumCulled = false
  rain.visible = false
  k.root.add(rain)
  // утренний туман и пар маневровых паровозов
  const fog: THREE.Sprite[] = []
  for (let i = 0; i < 9; i++) fog.push(k.puff('#dfe2e0', 7 + (i % 3) * 3, -16 + i * 4.2, 1.2 + (i % 2) * 0.8, 3 + (i % 4) * 2.2, 0))
  const steam: THREE.Sprite[] = []
  for (let i = 0; i < 8; i++) steam.push(k.puff('#eef0ee', 3, 4 + (i % 2) * 14, 9, -22, 0))
  return { lampGlow, lampLights, rain, fog, steam, posts }
}

// ───────────── старый клуб — рассказ сторожа ─────────────

interface Old {
  group: THREE.Group
  chair: ReturnType<typeof gambsChair>
  fire: THREE.Object3D[]
  bulb: THREE.Mesh
  beads: THREE.Group
  boxes: THREE.Group
  glints: THREE.Sprite[]
}

/**
 * «Негодящий был клуб… Топили его, топили и ничего не могли сделать»; «Куда, мол, дрова у тебя идут?»; «там сырость, тут
 * холод, духовому кружку помещения нету»; «стул для сцены купил, стул хороший, мягкий»; «взгромоздился на этот стул,
 * чтобы вывинтить электрическую лампочку»; «из-под обшивки стеклушки сыплются и бусы белые на ниточке»; «коробочки разные».
 */
function oldClub(k: Kit, M: Mats): Old {
  const G = k.group(...OLD)
  const g = k.group(0, 0, 0, { parent: G })
  const damp = tm(k, rep(plaster('#a8a48c', { worn: 1.6, key: 'zk-damp' }), 1 / 3), { rough: 1 })
  const floor = tm(k, rep(planks('#6a543a', { dir: 'h', n: 9, worn: 1.2, key: 'zk-oldfloor' }), 1 / 2.4), { rough: 0.95 })
  room(k, { x0: -4, x1: 4, y0: 0, y1: 3.4, zb: -5, zf: 0, wall: damp, floor, ceil: damp, back: [hole(-2.9, 1.1, 1.1, 1.5)] }, g)
  wallX(k, -4.2, 4.2, -5, 0.2, -0.1, 3.5, damp, [hole(-2.9, 1.1, 1.1, 1.5)], g)
  for (const s of [-1, 1]) wallZ(k, s > 0 ? 4 : -4.2, 0.2, -5, 0, -0.1, 3.5, damp, [], g)
  k.box(8.6, 0.12, 5.2, k.mat('#3a342c', { rough: 1 }), 0, -0.14, -2.5, { parent: g })
  k.box(8.6, 2.6, 5.3, k.mat('#2a2620', { rough: 1 }), 0, 3.46, -2.55, { parent: g })
  k.box(8.6, 1.6, 5.3, k.mat('#2a2620', { rough: 1 }), 0, -1.74, -2.55, { parent: g })
  sash(k, -2.35, 1.1, 1.1, 1.5, -5, 0.2, M.white, M.glassB, g, { cols: 2, rows: 2 })
  // маленькая сцена со стулом, над ней — лампочка на шнуре
  k.box(3.4, 0.4, 2.2, M.woodD, 1.9, 0, -3.8, { parent: g })
  k.box(3.3, 0.03, 2.1, M.oak, 1.9, 0.39, -3.8, { parent: g, cast: false })
  rod(k, [1.9, 3.4, -3.6], [1.9, 2.72, -3.6], 0.006, M.iron, g, 3)
  k.cyl(0.02, 0.02, 0.06, M.brass, 1.9, 2.66, -3.6, { parent: g, seg: 6 })
  // печь с трубой и поленница — «А я их разве что ем, эти дрова?»
  const st = k.group(-2.2, 0, -4.1, { parent: g })
  k.cyl(0.42, 0.46, 1.5, M.iron, 0, 0.12, 0, { parent: st, seg: 14 })
  for (let i = 0; i < 3; i++) k.cyl(0.04, 0.05, 0.14, M.iron, Math.cos(i * 2.1) * 0.34, 0, Math.sin(i * 2.1) * 0.34, { parent: st, seg: 6 })
  k.cyl(0.11, 0.11, 1.4, M.iron, 0, 1.62, 0, { parent: st, seg: 8 })
  rod(k, [0, 3.0, 0], [-1.6, 3.2, 0.2], 0.11, M.iron, st, 8)
  k.box(0.3, 0.26, 0.04, k.mat('#1a1614', { rough: 0.6 }), 0, 0.5, 0.45, { parent: st })
  const logM = k.mat('#8a6a48', { rough: 0.9 })
  for (let r = 0; r < 4; r++) for (let i = 0; i < 6 - r; i++) k.cyl(0.085, 0.085, 0.7, r % 2 ? logM : k.mat('#c8a878', { rough: 0.9 }), -3.5 + i * 0.18 + r * 0.09, 0.09 + r * 0.16, -2.6, { parent: g, rx: 90, seg: 7 })
  // труба духового кружка в углу, пятна сырости, лавка
  const tuba = k.group(3.3, 0, -1.2, { parent: g })
  k.lathe([[0.001, 0], [0.05, 0], [0.05, 0.7], [0.1, 0.95], [0.26, 1.15], [0.28, 1.16], [0.001, 1.16]], M.brass, 0, 0, 0, { parent: tuba })
  const coil = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.045, 6, 18), M.brass)
  coil.position.set(0, 0.45, 0.02)
  coil.castShadow = true
  tuba.add(coil)
  k.box(2.4, 0.06, 0.3, M.wood, -1.6, 0.44, -0.9, { parent: g })
  for (const s of [-1, 1]) k.box(0.06, 0.44, 0.28, M.woodD, -1.6 + s * 1.0, 0, -0.9, { parent: g })
  k.bake(g)
  const fire = [k.plane(0.26, 0.2, k.glow('#ffd070', 0.9), -2.2, 0.63, -3.62, { parent: G }), halo('#ffc878', 1.5, 0.4, G, [-2.2, 0.7, -3.5])]
  const bulb = k.ball(0.05, k.glow('#fff0c0', 0.95), 1.9, 2.61, -3.6, { parent: G, cast: false, scale: [1, 1.3, 1] })
  const chair = gambsChair(k, 1.9, -3.6, -18, { mats: chairMats(k), ripped: true, y: 0.42, parent: G })
  // «стеклушки сыплются и бусы белые на ниточке» — из-под порванной обшивки, на подмостки и на пол
  const JM = jewelMats(k)
  const beads = k.group(1.9, 0.42, -3.6, { parent: G })
  const loop: THREE.Vector3[] = []
  for (let i = 0; i < 9; i++) loop.push(new THREE.Vector3(0.1 + i * 0.07, 0.5 - Math.min(0.5, i * 0.11) + (i > 4 ? 0.012 : 0), 0.28 + Math.sin(i * 1.3) * 0.08 + i * 0.04))
  beadLoop(beads, loop, 46, 0.011, JM.pearl, false)
  const glints: THREE.Sprite[] = []
  for (let i = 0; i < 9; i++) {
    const a = i * 2.39996
    const x = -0.05 + Math.cos(a) * (0.12 + i * 0.03)
    const z = 0.42 + Math.sin(a) * 0.1 + i * 0.02
    const st2 = new THREE.Mesh(new THREE.OctahedronGeometry(0.012 + (i % 3) * 0.004, 0), JM.stone)
    st2.position.set(x, 0.015, z)
    beads.add(st2)
    glints.push(glintSprite(beads, x, 0.03, z, 0.09))
  }
  // «а там коробочки разные» — футляры в глубине сиденья
  const boxesG = k.group(1.9, 0.42, -3.6, { parent: G, ry: -18 })
  const cols = ['#5a2a2a', '#2a3a5a', '#3a2a1e', '#6a5a3a', '#2a4a3a']
  cols.forEach((c, i) => k.box(0.11 + (i % 2) * 0.04, 0.045, 0.08, k.mat(c, { rough: 0.5 }), -0.12 + (i % 3) * 0.12, 0.47 + Math.floor(i / 3) * 0.046, -0.04 + (i % 2) * 0.09, { parent: boxesG, ry: i * 13 }))
  point(k, [0, 2.6, 2.8], '#ffe8c8', 5.5, 12, 1.2, G)
  G.visible = false
  return { group: G, chair, fire, bulb, beads, boxes: boxesG, glints }
}

// ───────────── сокровище: драгоценности в комнатах клуба ─────────────

interface Vision {
  j: Jewels
  /** Держатели вещей (по номерам списка parts/jewels.ts) — масштабируются появлением. */
  hold: THREE.Group[]
  glass: THREE.Sprite[]
}

const mid = (b: Box): V3 => [(b.x0 + b.x1) / 2, (b.y0 + b.y1) / 2, (b.zb + b.zf) / 2]

function vision(k: Kit): Vision {
  const j = jewels(k, 0, 0, 0)
  const at: [V3, number][] = [
    // 0 жемчуг → гимнастический зал; 1 кольца с брильянтами → фасадные стёкла; 2 подвески → люстры; 3 браслеты-змеи →
    // библиотека; 4 фермуар → ясли, мастерская, шахматный кабинет, бильярдная; 5 колье → гимнастический зал; 6 диадема → сцена
    // (вещи висят перед плоскостью разреза — каждая у своей комнаты)
    [[R.gym.x0 + 3.6, F2 + 2.3, 0.9], 7],
    [[WIN3 - 2.9, FG + 3.3, 1.3], 10],
    [[mid(R.theatre)[0] + 2.6, C1 - 1.7, 0.9], 12],
    [[mid(R.lib)[0] + 0.5, F1 + 2.3, 0.9], 3.4],
    [[XM, CG + 0.15, 0.9], 15],
    [[R.gym.x0 + 9.4, F2 + 2.7, 0.9], 7],
    [[mid(R.theatre)[0] - 0.4, FG + 3.2, 0.9], 9.5],
  ]
  const hold = j.items.map((it, i) => {
    const h = k.group(...at[i][0])
    it.position.set(0, 0, 0)
    it.scale.setScalar(at[i][1])
    h.add(it)
    h.scale.setScalar(0.0001)
    h.visible = false
    return h
  })
  j.group.visible = false
  // блики на стёклах фасада: «брильянты превратились в сплошные фасадные стекла»
  const glass: THREE.Sprite[] = []
  const spots: V3[] = []
  for (const x of WINX) spots.push([x - 0.4, WG.y0 + 1.7, 0.1], [x + 0.5, F1 + 2.0, 0.1], [x - 0.3, F2 + 2.2, 0.1])
  for (const x of [-11.7, -8.95, -6.2]) spots.push([x + 0.3, FG + 5.2, 0.1], [x - 0.3, FG + 2.6, 0.1])
  spots.push([DOOR.x + 0.6, F1 + 5.2, 0.1], [DOOR.x - 0.7, F1 + 2.2, 0.1])
  for (const p of spots) glass.push(glintSprite(k.root, p[0], p[1], p[2], 1.5))
  return { j, hold, glass }
}

// ───────────── люди ─────────────

type Spot = { x: number; z: number; y?: number; turn: number; pose?: Pose; frame?: View3D; from?: P2; speed?: number; jump?: boolean; tp?: boolean }
const STAND: Pose = { sit: false, lean: 0, twist: 0, bow: 0, head: [0, 0, 0], armL: ARMS.down, armR: ARMS.down }
const sp = (x: number, z: number, turn: number, pose: Pose = {}, more: Partial<Spot> = {}): Spot => ({ x, z, turn, pose, ...more })
const toward = (fx: number, fz: number, tx: number, tz: number) => Math.atan2(tx - fx, tz - fz) / D2R

/** Кадры у фасада: двое перед третьим окном. */
const PAIR: View3D = { at: [7.2, 1.3, 1.5], w: 3.4, h: 2.7, pitch: 5 }
const IPP_F: View3D = { at: [6.7, 1.45, 1.5], w: 2.2, h: 2.1, yaw: 14, pitch: 4 }
const STOR_F: View3D = { at: [7.75, 1.3, 1.6], w: 2.2, h: 2.0, yaw: -14, pitch: 4 }
const KAB: View3D = { at: [CHAIR[0] + 0.2, FG + 1.0, CHAIR[2]], w: 3.4, h: 2.6, pitch: 9 }
const FLOOR: View3D = { at: [CHAIR[0] - 0.25, FG + 0.62, CHAIR[2] + 0.1], w: 2.4, h: 1.9, pitch: 12 }
const FX = Math.sin(CHAIR_TURN * D2R)
const FZ = Math.cos(CHAIR_TURN * D2R)
const SIT_AT: P2 = [CHAIR[0] + FX * 0.8, CHAIR[2] + FZ * 0.8]
const SIT_FLOOR: Pose = { sit: true, seat: 0.06, bow: 14, armL: [56, -8, 44, -10], armR: [56, -8, 44, -10], head: [0, 16, 0] }

const OSTAP_AT: Record<string, Spot> = {
  arrive: sp(DOOR.x + 0.5, 4.3, 176, { armR: [120, 14, 30, 0], head: [0, -10, 0] }, { from: [DOOR.x + 3.2, 4.5], speed: 2.4, frame: { at: [DOOR.x, 1.5, 4.1], w: 3.6, h: 3.0, pitch: 4 } }),
  show: sp(CHAIR[0] + 1.25, CHAIR[2] + 0.55, toward(CHAIR[0] + 1.25, CHAIR[2] + 0.55, CHAIR[0], CHAIR[2]), { armL: ARMS.back, armR: [62, -10, 14, 0], head: [0, 6, 0] }, { y: FG, tp: true, frame: KAB }),
  window: sp(WIN3 - 0.15, ZI - 0.75, 0, { armL: ARMS.down, armR: ARMS.down, head: [0, -4, 0] }, { y: FG, tp: true, frame: { at: [WIN3 + 0.4, FG + 1.45, ZI - 0.9], w: 3.6, h: 2.9, pitch: 5 } }),
  pull: sp(WIN3 - 0.15, ZI - 0.5, 0, { bow: 22, armL: [50, 8, 20, 0], armR: [50, -8, 20, 0], head: [0, 20, 0] }, { y: FG, frame: { at: [WIN3 + 0.4, FG + 1.45, ZI - 0.9], w: 3.6, h: 2.9, pitch: 5 } }),
  hall: sp(R.theatre.x1 - 2.2, ZI - 1.2, 200, { armL: ARMS.back, armR: [130, 20, 20, 0], head: [0, -16, 0] }, { y: FG, tp: true, frame: { at: [mid(R.theatre)[0] + 1.6, FG + 2.6, ZI - 2.6], w: 8.6, h: 6.4, pitch: 4 } }),
  talk: sp(CHAIR[0] + 1.25, CHAIR[2] + 0.55, -30, { armL: ARMS.back, armR: [40, -10, 70, -30], head: [0, 4, 0] }, { y: FG, tp: true, frame: { at: [CHAIR[0] + 1.1, FG + 1.3, CHAIR[2] + 0.5], w: 2.4, h: 2.2, yaw: 8, pitch: 5 } }),
  go: sp(DOOR.x + 4.6, 4.6, 90, {}, { tp: true, from: [DOOR.x + 0.4, 3.9], speed: 1.3, frame: { at: [DOOR.x + 2.4, 1.5, 4.2], w: 5.4, h: 3.4, pitch: 5 } }),
}

const IPP_AT: Record<string, Spot> = {
  arrive: sp(DOOR.x - 0.7, 4.7, 172, { armL: ARMS.down, armR: ARMS.down, head: [0, -14, 0] }, { from: [DOOR.x + 4.6, 4.9], speed: 2.3, frame: { at: [DOOR.x, 1.5, 4.1], w: 3.6, h: 3.0, pitch: 4 } }),
  show: sp(CHAIR[0] - 1.0, CHAIR[2] + 0.75, toward(CHAIR[0] - 1.0, CHAIR[2] + 0.75, CHAIR[0], CHAIR[2]), { bow: 8, armL: ARMS.chest, armR: ARMS.down, head: [0, 14, 0] }, { y: FG, tp: true, frame: KAB }),
  window: sp(WIN3 + 1.15, ZI - 1.2, -62, { armL: ARMS.back, armR: ARMS.down, head: [0, 4, 0] }, { y: FG, tp: true, frame: { at: [WIN3 + 0.4, FG + 1.45, ZI - 0.9], w: 3.6, h: 2.9, pitch: 5 } }),
  hall: sp(R.theatre.x1 - 3.3, ZI - 0.9, 190, { armL: ARMS.back, armR: ARMS.down, head: [0, -22, 0] }, { y: FG, tp: true, frame: { at: [mid(R.theatre)[0] + 1.6, FG + 2.6, ZI - 2.6], w: 8.6, h: 6.4, pitch: 4 } }),
  talk: sp(CHAIR[0] - 0.2, CHAIR[2] + 1.0, 60, { armL: ARMS.back, armR: ARMS.down, head: [0, 6, 0] }, { y: FG, tp: true, frame: { at: [CHAIR[0] + 0.5, FG + 1.25, CHAIR[2] + 0.7], w: 3.2, h: 2.5, pitch: 5 } }),
  go: sp(DOOR.x + 3.4, 4.9, 90, {}, { tp: true, from: [DOOR.x - 0.6, 4.3], speed: 1.2, frame: { at: [DOOR.x + 2.4, 1.5, 4.2], w: 5.4, h: 3.4, pitch: 5 } }),
  // перед рассветом: к третьему окну, на карниз, в коридор
  come: sp(WIN3, 1.15, 180, { armL: ARMS.down, armR: ARMS.down, head: [0, -18, 0] }, { from: [WIN3 + 9, 3.2], speed: 1.2, frame: { at: [WIN3 + 0.2, 2.2, 0.6], w: 5.4, h: 4.6, pitch: 4 } }),
  out3: sp(WIN3, 0.95, 180, { armL: [120, 8, 20, 0], armR: [120, -8, 20, 0], head: [0, -20, 0] }, { frame: { at: [WIN3, 2.2, 0.5], w: 3.8, h: 3.6, pitch: 3 } }),
  ledge: sp(WIN3, 0.12, 180, { bow: 14, armL: [96, 6, 10, 0], armR: [96, -6, 10, 0], head: [0, 6, 0] }, { y: PL, jump: true, frame: { at: [WIN3, 2.5, 0.4], w: 3.6, h: 3.4, pitch: 3 } }),
  in3: sp(WIN3 - 0.2, ZI - 1.1, -100, { bow: 10, armL: ARMS.down, armR: ARMS.down, head: [0, 4, 0] }, { y: FG, jump: true, frame: { at: [WIN3 - 0.8, FG + 1.4, ZI - 1.1], w: 5.0, h: 3.4, pitch: 5 } }),
  cdoor: sp(CDOOR.chess + 0.05, ZC + 0.75, 180, { armL: ARMS.down, armR: [50, -6, 30, 0] }, { y: FG, speed: 0.75, frame: { at: [CDOOR.chess + 0.8, FG + 1.4, ZC + 0.9], w: 4.2, h: 3.2, pitch: 5 } }),
  lasker: sp(R.chess.x1 - 0.34, R.chess.zf - 1.05, 200, { lean: -4, armL: ARMS.down, armR: ARMS.down, head: [0, 8, -8] }, { y: FG, speed: 0.7, frame: { at: [R.chess.x1 - 0.3, FG + 1.55, R.chess.zf - 1.1], w: 2.3, h: 2.1, yaw: -38, pitch: 2 } }),
  chair: sp(CHAIR[0] + FX * 1.15, CHAIR[2] + FZ * 1.15, CHAIR_TURN + 180, { armL: ARMS.down, armR: ARMS.down, head: [0, 16, 0] }, { y: FG, speed: 0.6, frame: KAB }),
  floor: sp(SIT_AT[0], SIT_AT[1], CHAIR_TURN + 180, SIT_FLOOR, { y: FG, frame: FLOOR }),
  work: sp(SIT_AT[0], SIT_AT[1], CHAIR_TURN + 180, { ...SIT_FLOOR, bow: 26, armL: [70, -10, 50, -10], armR: [80, 4, 60, -20], head: [0, 26, 0] }, { y: FG, frame: FLOOR }),
  open: sp(SIT_AT[0], SIT_AT[1], CHAIR_TURN + 180, { ...SIT_FLOOR, bow: 4, armL: [96, 26, 30, 0], armR: [96, -26, 30, 0], head: [0, 20, 0] }, { y: FG, frame: FLOOR }),
  despair: sp(SIT_AT[0], SIT_AT[1], CHAIR_TURN + 180, { ...SIT_FLOOR, bow: 30, armL: [60, -6, 70, -10], armR: [60, 6, 70, -10], head: [0, 34, 0] }, { y: FG, frame: FLOOR }),
  rise: sp(SIT_AT[0] - 0.1, SIT_AT[1] + 0.6, 30, { bow: 14, armL: ARMS.down, armR: ARMS.down, head: [0, 26, 0] }, { y: FG, frame: { at: [CHAIR[0] - 0.1, FG + 1.0, CHAIR[2] + 0.3], w: 3.6, h: 2.8, pitch: 9 } }),
  climb: sp(WIN3, 0.75, 0, { bow: 18, armL: ARMS.down, armR: ARMS.down, head: [0, 26, 0] }, { jump: true, frame: { at: [WIN3, 2.0, 0.5], w: 4.0, h: 3.7, pitch: 3 } }),
  away: sp(WIN3 + 12, 3.0, 90, { bow: 10, head: [0, 20, 0] }, { speed: 0.9, frame: { at: [WIN3 + 5.5, 1.8, 2.4], w: 9, h: 5, pitch: 5 } }),
  back: sp(WIN3 + 1.6, 1.7, -90, { bow: 10, head: [0, 20, 0] }, { from: [WIN3 + 10, 2.8], speed: 1.0, frame: { at: [WIN3 + 3.6, 1.8, 2.2], w: 8, h: 5, pitch: 5 } }),
  pace: sp(6.2, 1.7, -90, { bow: 8, armL: ARMS.back, armR: ARMS.back, head: [0, 14, 0] }, { speed: 0.8 }),
  head: sp(6.9, 1.65, 20, { bow: 12, armL: [150, 24, 130, 0], armR: [150, -24, 130, 0], head: [0, 18, 0] }, { frame: IPP_F }),
  hear: sp(6.75, 1.55, 62, { bow: 6, armL: ARMS.down, armR: ARMS.down, head: [0, 4, 0] }, { speed: 0.7, frame: IPP_F }),
  ask: sp(6.75, 1.55, 62, { bow: 4, armL: ARMS.down, armR: [40, -8, 60, -20], head: [0, 2, 0] }, { frame: IPP_F }),
  lean: sp(7.12, 1.58, 76, { lean: 9, bow: 12, armL: ARMS.down, armR: [50, -10, 40, 0], head: [0, 10, 6] }, { speed: 0.5, frame: PAIR }),
  beads: sp(7.12, 1.58, 76, { lean: 6, bow: 4, armL: ARMS.down, armR: ARMS.chest, head: [0, -4, 0] }, { frame: IPP_F }),
  shout: sp(7.0, 1.58, 76, { bow: -4, armL: [70, 20, 40, 0], armR: [70, -20, 40, 0], head: [0, -8, 0] }, { frame: IPP_F }),
  ice: sp(6.6, 2.3, 172, { bow: -8, armL: ARMS.down, armR: ARMS.down, head: [0, -34, 0] }, { speed: 0.6, frame: { at: [6.7, 2.0, 1.6], w: 3.2, h: 3.4, pitch: -4 } }),
  granit: sp(6.3, 0.72, 180, { bow: 8, armL: [74, 10, 8, 0], armR: [74, -10, 8, 0], head: [0, 14, 0] }, { speed: 0.6, frame: { at: [6.3, 1.05, 0.5], w: 2.4, h: 2.1, yaw: -24, pitch: 4 } }),
  cry: sp(6.3, 1.0, 150, { bow: -14, armL: [150, 34, 20, 0], armR: [150, -34, 20, 0], head: [0, -38, 0] }, { frame: { at: [6.3, 1.5, 0.9], w: 2.8, h: 2.9, yaw: -10, pitch: 0 } }),
}

const STOR_AT: Record<string, Spot> = {
  come: sp(7.72, 1.72, -78, { armL: ARMS.back, armR: ARMS.back, head: [0, 4, 0] }, { from: [DOOR.x + 2.6, 2.4], speed: 0.9, frame: PAIR }),
  talk: sp(7.72, 1.72, -78, { armL: ARMS.back, armR: [44, -10, 60, -24], head: [0, 2, 0] }, { frame: STOR_F }),
  glad: sp(7.72, 1.72, -70, { bow: -4, armL: [40, 14, 60, 10], armR: [40, -14, 60, -10], head: [0, -6, 0] }, { frame: STOR_F }),
  tell: sp(7.72, 1.72, -60, { armL: ARMS.back, armR: [70, -20, 40, -10], head: [0, 0, 6] }, { frame: STOR_F }),
  laugh: sp(7.72, 1.72, -64, { bow: -10, armL: [30, 20, 100, 20], armR: [30, -20, 100, -20], head: [0, -16, 0] }, { frame: STOR_F }),
  busy: sp(7.72, 1.72, -70, { bow: 6, armL: [60, 10, 50, 0], armR: [60, -10, 50, 0], head: [0, 8, 0] }, { frame: STOR_F }),
  tease: sp(7.72, 1.72, -78, { lean: 4, armL: [20, 30, 100, 30], armR: [20, -30, 100, -30], head: [0, 0, 12] }, { frame: STOR_F }),
  point: sp(7.9, 1.9, -150, { bow: -6, armL: ARMS.back, armR: [150, -16, 10, 0], head: [0, -24, 0] }, { frame: { at: [7.4, 2.3, 1.7], w: 4.0, h: 3.8, pitch: -3 } }),
  proud: sp(7.9, 1.9, -100, { bow: -6, armL: [24, 30, 100, 30], armR: [130, -30, 20, 0], head: [0, -10, 0] }, { frame: STOR_F }),
}

/** «Оно перешло на службу другим людям»: кто чем занят в комнатах клуба. */
const OTHERS: { look: typeof KLUB_ZHD; x: number; y: number; z: number; turn: number; pose: Pose; anim?: string }[] = [
  { look: KLUB_FIZ, x: R.gym.x0 + 4.2, y: F2, z: -4.0, turn: 20, pose: { armL: [170, 14, 0, 0], armR: [170, -14, 0, 0] }, anim: 'gym' },
  { look: KLUB_FIZ, x: R.gym.x0 + 9.6, y: F2, z: -3.4, turn: -30, pose: { armL: [80, 60, 0, 0], armR: [80, -60, 0, 0] }, anim: 'gym2' },
  { look: KLUB_CHIT, x: mid(R.lib)[0] - 1.1, y: F1, z: ZI - 1.65, turn: 180, pose: { sit: true, seat: 0.46, bow: 16, armL: ARMS.lap, armR: ARMS.reach, head: [0, 18, 0] } },
  { look: KLUB_ZHD, x: R.lib.x0 + 1.1, y: F1, z: R.lib.zb + 0.9, turn: 170, pose: { armR: [130, -10, 30, 0], head: [0, -14, 0] } },
  { look: KLUB_NYANYA, x: R.nurs.x0 + 2.6, y: F1, z: R.nurs.zb + 2.2, turn: 20, pose: { bow: 14, armL: [50, -10, 40, 0], armR: [50, 10, 40, 0], head: [0, 16, 0] } },
  { look: KLUB_YUN, x: mid(R.glid)[0] - 0.7, y: F1, z: ZI - 1.55, turn: 170, pose: { bow: 16, armL: [60, -6, 30, 0], armR: [70, 6, 20, 0], head: [0, 18, 0] }, anim: 'saw' },
  { look: KLUB_ZHD, x: R.chess.x0 + 4.52, y: FG, z: R.chess.zb + 5.32, turn: 180, pose: { sit: true, seat: 0.46, bow: 14, armL: ARMS.lap, armR: ARMS.chest, head: [0, 20, 0] } },
  { look: KLUB_YUN, x: R.chess.x0 + 4.52, y: FG, z: R.chess.zb + 3.88, turn: 0, pose: { sit: true, seat: 0.46, bow: 10, armL: ARMS.lap, armR: ARMS.reach, head: [0, 18, 0] }, anim: 'move' },
  { look: KLUB_ZHD, x: mid(R.bil)[0] - 1.1, y: FG, z: R.bil.zb + 4.9, turn: 150, pose: { bow: 30, armL: [80, -10, 10, 0], armR: [30, 20, 80, 0], head: [0, 4, 0] } },
  { look: KLUB_CHIT, x: R.buf.x0 + 1.92, y: F2, z: ZI - 1.7, turn: -90, pose: { sit: true, seat: 0.46, armL: ARMS.lap, armR: ARMS.reach, head: [0, 8, 0] } },
  { look: KLUB_YUN, x: mid(R.theatre)[0] - 0.6, y: FG + 1.0, z: R.theatre.zb + 2.6, turn: 10, pose: { armL: [110, 30, 20, 0], armR: [130, -20, 10, 0], head: [0, -10, 0] }, anim: 'act' },
]

function people(k: Kit, P: { views: Record<string, View3D>; ch: ReturnType<typeof chessRoom>; fac: Facade; part: { group: THREE.Group; door: THREE.Group }; st: Street; old: Old; vis: Vision; th: ReturnType<typeof theatre>; M: Mats; fills: THREE.PointLight[] }): void {
  const ostap = doll(k, OSTAP_GREY, 0, 0, { ...STAND })
  const ipp = doll(k, IPPOLIT_FINAL, 0, 0, { ...STAND })
  const stor = doll(k, STOROZH40, 0, 0, { ...STAND })
  k.talker('ostap', ostap)
  k.talker('ipp', ipp)
  k.talker('storozh', stor)
  // «грязная адмиральская фуражка» — надевается на голову Ипполита Матвеевича
  const cap = yachtCap(k, ipp.head, 1.2)
  cap.position.set(0, 0.112, -0.006)
  cap.rotation.x = -0.1
  cap.visible = false
  // сторож из рассказа — в старом клубе
  const stor2 = doll(k, STOROZH40, OLD[0], OLD[2], { ...STAND })
  stor2.root.visible = false
  k.talker('storozh', stor2)
  const others = OTHERS.map((o) => {
    const d = doll(k, o.look, o.x, o.z, { ...STAND, ...o.pose, turn: o.turn })
    d.root.position.y = o.y
    d.root.visible = false
    return d
  })

  type Actor = { d: Doll; id: string; table: Record<string, Spot>; cur: string; seq: number; live: boolean }
  const A: Actor[] = [
    { d: ostap, id: 'ostap', table: OSTAP_AT, cur: '?', seq: 0, live: false },
    { d: ipp, id: 'ipp', table: IPP_AT, cur: '?', seq: 0, live: false },
    { d: stor, id: 'storozh', table: STOR_AT, cur: '?', seq: 0, live: false },
  ]
  for (const a of A) a.d.root.visible = false
  /** Прыжок (на карниз, в окно, наружу): откуда, куда, сколько прошло. */
  let jump: { d: Doll; from: THREE.Vector3; to: THREE.Vector3; t: number } | null = null
  const go = (a: Actor, key: string | undefined) => {
    const k2 = key && a.table[key] ? key : ''
    if (k2 === a.cur) return
    const prev = a.cur && a.cur !== '?' ? a.table[a.cur] : null
    a.cur = k2
    const my = ++a.seq
    const s = k2 ? a.table[k2] : null
    const d = a.d
    if (!s) {
      d.root.visible = false
      return
    }
    d.root.visible = true
    const pose: Pose = { ...STAND, ...(s.pose ?? {}) }
    const y = s.y ?? 0
    a.live = !s.frame
    if (s.frame) P.views[a.id] = s.frame
    const sitting = !!pose.sit || !!prev?.pose?.sit
    const near = !!prev && !s.tp && Math.abs((prev.y ?? 0) - y) < 0.05 && Math.hypot(prev.x - s.x, prev.z - s.z) < 14
    if (s.jump && prev) {
      d.set({ ...STAND, turn: s.turn })
      jump = { d, from: d.root.position.clone(), to: new THREE.Vector3(s.x, y, s.z), t: 0 }
      void d.wait(0.75).then(() => {
        if (a.seq === my) void d.pose({ ...pose, turn: s.turn }, 0.4)
      })
    } else if (s.from && !near) {
      d.place(s.from[0], s.from[1], s.turn)
      d.root.position.y = y
      d.set({ ...STAND, turn: s.turn })
      void d.walkTo(s.x, s.z, s.speed ?? 1.0).then(() => {
        if (a.seq === my) void d.pose({ ...pose, turn: s.turn }, 0.5)
      })
    } else if (near && prev && !sitting && Math.hypot(prev.x - s.x, prev.z - s.z) > 0.05) {
      d.root.position.y = y
      void d.pose({ ...STAND }, 0.25)
      void d.walkTo(s.x, s.z, s.speed ?? 0.9).then(() => {
        if (a.seq === my) void d.pose({ ...pose, turn: s.turn }, 0.5)
      })
    } else if (near && prev) {
      d.root.position.set(s.x, y, s.z)
      void d.pose({ ...pose, turn: s.turn }, 0.6)
    } else {
      d.place(s.x, s.z, s.turn)
      d.root.position.y = y
      d.set({ ...pose, turn: s.turn })
    }
  }

  // ── флаги ──
  let winTo = 0
  let winOpen = 0
  let doorTo = 0
  let doorOpen = 0
  let chairState = ''
  let nailsN = 0
  let visMode = ''
  let visT = 0
  let tale = ''
  let rainOn = false
  let fogOn = false
  let steamOn = false
  let paceSeq = 0
  let cut = 0
  k.flagHooks.push((f: Flags) => {
    cut = Number(f.cut) || 0
    const inVis = !!f.vis && f.vis !== 'all' && f.vis !== 'glass'
    const open = cut >= 1 || inVis
    P.fac.group.visible = !open
    P.st.posts.visible = !open
    P.part.group.visible = cut < 2 && !inVis
    for (const a of A) go(a, f[a.id])
    cap.visible = f.cap === '1'
    winTo = f.win === 'open' ? 1 : 0
    doorTo = f.cdoor === 'open' ? 1 : 0
    const cs = f.chair ?? ''
    if (cs !== chairState) {
      chairState = cs
      P.ch.chair.set(cs || 'whole')
      nailsN = cs === 'open' ? 62 : 0
    }
    P.ch.chair.tools.visible = f.tools === '1'
    rainOn = f.rain === '1'
    P.st.rain.visible = rainOn
    fogOn = f.fog === '1'
    steamOn = f.steam === '1'
    // Ипполит Матвеевич ходит вдоль больших окон
    const myP = ++paceSeq
    if (f.ipp === 'pace') {
      const step = async (j: number): Promise<void> => {
        if (myP !== paceSeq) return
        await ipp.walkTo(j % 2 ? 10.6 : 3.4, 1.7, 0.8)
        if (myP !== paceSeq) return
        await ipp.wait(0.5)
        return step(j + 1)
      }
      void ipp.wait(0.6).then(() => step(1))
    }
    // видение сокровища
    const vm = f.vis ?? ''
    if (vm !== visMode) {
      visMode = vm
      visT = 0
    }
    for (const h of P.vis.hold) h.visible = !!vm && vm !== 'done' && vm !== 'people'
    for (const d of others) d.root.visible = vm === 'people'
    // рассказ сторожа
    tale = f.tale ?? ''
    const O = P.old
    O.group.visible = !!tale
    stor2.root.visible = !!tale
    const torn = tale === 'slip' || tale === 'busy' || tale === 'korob'
    if (O.chair.ripped) O.chair.ripped.visible = torn
    O.chair.cushion.visible = !torn
    O.chair.group.rotation.z = tale === 'slip' ? 0.5 : 0
    O.chair.group.position.x = tale === 'slip' ? 2.35 : 1.9
    O.beads.visible = tale === 'busy' || tale === 'korob'
    O.boxes.visible = tale === 'korob'
    const at = (x: number, z: number, y: number, turn: number, pose: Pose) => {
      stor2.place(OLD[0] + x, OLD[2] + z, turn).set({ ...STAND, ...pose, turn })
      stor2.root.position.y = y
    }
    if (tale === 'klub' || tale === 'drova') at(-1.55, -3.3, 0, tale === 'drova' ? 150 : -140, tale === 'drova' ? { armL: [40, 30, 60, 20], armR: [40, -30, 60, -20], head: [0, -6, 10] } : { squat: true, bow: 26, armR: [70, -6, 30, 0], head: [0, 10, 0] })
    else if (tale === 'stul') at(0.5, -2.2, 0, 60, { armL: ARMS.back, armR: [60, -10, 30, 0], head: [0, 6, 0] })
    else if (tale === 'lamp') at(1.92, -3.52, 0.94, 10, { armL: ARMS.down, armR: [176, -4, 6, 0], head: [0, -34, 0] })
    else if (tale === 'slip') at(1.25, -2.9, 0.42, 30, { sit: true, seat: 0.06, bow: -8, armL: [20, 40, 60, 0], armR: [20, -40, 60, 0], head: [0, -10, 0] })
    else if (tale) at(1.0, -2.35, 0, 62, { bow: 22, armL: [50, 10, 40, 0], armR: [60, -10, 30, 0], head: [0, 22, 0] })
    P.views.storozh = tale ? { at: [OLD[0] + 1.0, 1.5, OLD[2] - 2.8], w: 4.6, h: 3.4, pitch: 6 } : (A[2].cur && A[2].cur !== '?' ? (STOR_AT[A[2].cur].frame ?? STOR_F) : STOR_F)
  })

  // ── свет по времени суток ──
  let timeNow = 'rain'
  k.timed.push((time, lit) => {
    timeNow = time
    for (const o of P.st.lampGlow) o.visible = lit
    P.st.lampLights[0].intensity = lit ? 9 : 0
    P.st.lampLights[1].intensity = lit ? 7 : 0
    const g = P.M.glass
    // «Зеркальные окна нового здания жемчужно серели в свете подступавшего утра»
    g.opacity = time === 'rain' ? 0.34 : time === 'morning' || time === 'vision' ? 0.5 : time === 'dawn' ? 0.62 : 0.8
    g.emissiveIntensity = time === 'predawn' ? 0.42 : time === 'dawn' ? 0.3 : time === 'night' ? 0.06 : 0
    const dim = time === 'predawn' || time === 'night'
    P.fills.forEach((l, i) => {
      l.color.set(dim ? '#93a2be' : time === 'vision' ? '#fff0d0' : '#fff2e0')
      l.userData.power = (time === 'night' ? 0.8 : dim ? 1.5 : time === 'dawn' ? 2.3 : time === 'vision' ? 5.2 : 3.6) * [1, 0.9, 0.8][i]
    })
    for (const o of P.th.lights) o.visible = time === 'vision' || time === 'rain'
  })

  // ── эффекты ──
  let clock = 0
  let laskerAt = -10
  let gudokAt = -10
  let krikAt = -10
  k.fx('lasker', 2.6, (p) => {
    if (p < 0.04) laskerAt = clock
  })
  k.fx('gudok', 3, (p) => {
    if (p < 0.04) gudokAt = clock
  })
  k.fx('krik', 3, (p) => {
    if (p < 0.04) krikAt = clock
  })

  // ── покадрово ──
  const rp = P.st.rain.geometry.attributes.position as THREE.BufferAttribute
  const tmp = new THREE.Vector3()
  k.anim((t, dt) => {
    clock = t
    // окно и дверь
    winOpen += (winTo - winOpen) * Math.min(1, dt * 3.5)
    P.fac.leaves[0].rotation.y = winOpen * 1.25
    P.fac.leaves[1].rotation.y = -winOpen * 1.25
    doorOpen += (doorTo - doorOpen) * Math.min(1, dt * 3)
    P.part.door.rotation.y = doorOpen * 1.5
    P.fac.flag.rotation.y = Math.sin(t * 1.4) * 0.22
    P.th.disc.rotation.y = t * (timeNow === 'vision' ? 0.5 : 0.12)
    for (let i = 0; i < P.fills.length; i++) {
      const l = P.fills[i]
      const want = cut >= 1 || (!!visMode && visMode !== 'all' && visMode !== 'glass') ? (l.userData.power as number) : 0
      l.intensity += (want - l.intensity) * Math.min(1, dt * 3)
    }
    // прыжок: дугой
    if (jump) {
      jump.t += dt / 0.7
      const q = Math.min(1, jump.t)
      tmp.lerpVectors(jump.from, jump.to, q)
      tmp.y += Math.sin(q * Math.PI) * 0.45
      jump.d.root.position.copy(tmp)
      if (q >= 1) jump = null
    }
    // говорящие, идущие по сцене, — кадр идёт следом
    for (const a of A) {
      if (!a.live || !a.d.root.visible || (a.id === 'storozh' && tale)) continue
      const p = a.d.root.position
      const v = P.views[a.id]
      if (!v || Math.abs(v.at[0] - p.x) > 0.02 || Math.abs(v.at[2] - p.z) > 0.02) P.views[a.id] = { at: [p.x, p.y + 1.3, p.z], w: 3.4, h: 2.7, pitch: 5 }
    }
    // гвозди: по одному, до шестьдесят второго
    if (chairState === 'nails' && nailsN < 62) {
      nailsN = Math.min(62, nailsN + dt * 9)
      P.ch.chair.nails(nailsN)
    }
    const ik = A[1].cur
    if (ik === 'work') {
      ipp.v.armR0 = 80 + Math.sin(t * 6.5) * 16
      ipp.v.armR2 = 60 + Math.max(0, Math.sin(t * 6.5)) * 30
    }
    if (ik === 'despair') ipp.v.headY = Math.sin(t * 1.3) * 12
    if (ik === 'head') {
      ipp.v.headY = Math.sin(t * 5.5) * 20
      ipp.v.bow = 12 + Math.sin(t * 2.2) * 4
    }
    if (ik === 'cry') {
      const q = Math.max(0, 1 - (t - krikAt) / 3)
      ipp.v.bow = -14 - q * 6 + Math.sin(t * 9) * 1.5 * q
      if (q > 0) ipp.say(0.2)
    }
    if (ik === 'ice') ipp.v.headY = Math.sin(t * 0.6) * 30
    const sk = A[2].cur
    if (sk === 'laugh') {
      stor.v.bow = -10 + Math.sin(t * 9) * 5
      stor.v.headX = -16 + Math.sin(t * 9) * 4
    }
    if (sk === 'tell') stor.v.armR0 = 70 + Math.sin(t * 2.1) * 16
    if (sk === 'point') stor.v.armR1 = -16 + Math.sin(t * 3) * 10
    // портрет Ласкера качается
    const lg = t - laskerAt
    P.ch.portrait.rotation.z = lg >= 0 && lg < 2.6 ? Math.exp(-lg * 1.4) * Math.sin(lg * 9) * 0.3 : 0
    // дождь
    if (rainOn) {
      const a = rp.array as Float32Array
      const fall = dt * 13
      for (let i = 0; i < a.length; i += 6) {
        a[i + 1] -= fall
        a[i + 4] -= fall
        a[i] -= fall * 0.2
        a[i + 3] -= fall * 0.2
        if (a[i + 4] < 0) {
          const x = -17 + ((i * 0.6180339) % 1) * 34
          a[i] = x
          a[i + 3] = x - 0.12
          a[i + 1] = 15
          a[i + 4] = 14.4
        }
      }
      rp.needsUpdate = true
    }
    // туман стелется, пар поднимается за крышами
    P.st.fog.forEach((s, i) => {
      s.material.opacity += ((fogOn ? 0.2 + 0.06 * Math.sin(t * 0.3 + i) : 0) - s.material.opacity) * Math.min(1, dt * 1.5)
      s.position.x += dt * 0.12 * (i % 2 ? 1 : -1)
    })
    const gq = t - gudokAt
    P.st.steam.forEach((s, i) => {
      const q = (t * 0.07 + i / P.st.steam.length) % 1
      s.position.y = 9 + q * 9
      s.position.x = (i % 2 ? 18 : 4) + q * 5 + Math.sin(i) * 1.5
      const sc = 2.5 + q * 5 + (gq >= 0 && gq < 3 ? 2 * Math.sin((gq / 3) * Math.PI) : 0)
      s.scale.set(sc, sc, 1)
      s.material.opacity = steamOn ? 0.34 * Math.sin(q * Math.PI) : 0
    })
    // сокровище
    if (visMode) {
      visT += dt
      const show: Record<string, number[]> = { all: [0, 1, 2, 3, 4, 5, 6], glass: [1], pearl: [0, 5], diadem: [6], rubin: [2], zmei: [3], fermuar: [4] }
      const on = show[visMode] ?? []
      P.vis.hold.forEach((h, i) => {
        const want = on.includes(i) ? 1 : 0.0001
        const s = h.scale.x + (want - h.scale.x) * Math.min(1, dt * 2.2)
        h.scale.setScalar(s)
        h.rotation.y = Math.sin(t * 0.5 + i) * 0.35
        h.position.y += Math.sin(t * 1.1 + i * 1.7) * 0.0012
      })
      twinkle(P.vis.j, t, 7, 1)
      const gl = visMode === 'glass' || visMode === 'all'
      P.vis.glass.forEach((s, i) => {
        ;(s.material as THREE.SpriteMaterial).opacity = gl ? Math.max(0, Math.sin(t * 2.1 + i * 1.9)) ** 5 : 0
      })
      if (visMode === 'people') {
        const gy = others[0]
        gy.v.armL0 = gy.v.armR0 = 170 - Math.max(0, Math.sin(t * 1.6)) * 80
        others[1].v.lean = Math.sin(t * 1.4) * 12
        others[5].v.armR0 = 70 + Math.sin(t * 5) * 14
        others[7].v.armR0 = 48 + Math.max(0, Math.sin(t * 0.9)) * 20
        others[10].v.armR0 = 130 + Math.sin(t * 1.8) * 18
        if (Math.sin(t * 2.2) > 0) others[10].say(0.2)
      }
    } else for (const s of P.vis.glass) (s.material as THREE.SpriteMaterial).opacity = 0
    // рассказ сторожа: печка, лампочка, бусы
    if (tale) {
      const O = P.old
      O.fire[0].scale.y = 1 + 0.2 * Math.sin(t * 13)
      ;(O.fire[1] as THREE.Sprite).material.opacity = 0.4 + 0.12 * Math.sin(t * 9)
      O.bulb.visible = tale !== 'slip' && tale !== 'busy' && tale !== 'korob'
      O.glints.forEach((s, i) => ((s.material as THREE.SpriteMaterial).opacity = Math.max(0, Math.sin(t * 2.6 + i * 2.1)) ** 4))
      if (tale === 'lamp') stor2.v.armR3 = Math.sin(t * 5) * 30
      if (tale === 'drova') stor2.v.headZ = 10 + Math.sin(t * 2) * 6
    }
  })
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  // «В дождливый день конца октября»; «мчались по мокрым улицам на Каланчевскую площадь»
  rain: {
    sky: ['#7e888e', '#a2a8aa', '#bfc0bc'],
    sun: { dir: [-0.3, 0.72, 0.62], color: '#e4e8ec', power: 1.5 },
    hemi: { sky: '#dfe4e6', ground: '#5a5850', power: 1.55 },
    fog: { color: '#b4b8b8', density: 0.011 },
    exposure: 1.15,
    sat: 0.36,
    clouds: { color: '#c8ccce', opacity: 0.6 },
    ink: '#1c1a18',
    paper: '#ece2cc',
    vignette: 0.5,
  },
  night: {
    sky: ['#05080e', '#0c1420', '#18242e'],
    sun: { dir: [-0.4, 0.6, 0.7], color: '#9ab0c8', power: 0.45 },
    hemi: { sky: '#34445a', ground: '#141210', power: 0.9 },
    fog: { color: '#0c1218', density: 0.01 },
    exposure: 1.6,
    sat: 0.38,
    stars: 0.4,
    lit: true,
    ink: '#06080a',
    paper: '#e2d4bc',
    vignette: 0.7,
  },
  // «Зеркальные окна нового здания жемчужно серели в свете подступавшего утра»
  predawn: {
    sky: ['#1a2230', '#3c4858', '#7c8892'],
    sun: { dir: [-0.5, 0.34, 0.8], color: '#9aa8be', power: 0.6 },
    hemi: { sky: '#8494aa', ground: '#24221f', power: 1.05 },
    fog: { color: '#56606c', density: 0.013 },
    exposure: 1.5,
    sat: 0.34,
    stars: 0.12,
    lit: true,
    ink: '#0a0c10',
    paper: '#dfd6c4',
    vignette: 0.62,
  },
  // «Было уже почти светло»; «мокрую от утреннего тумана голову»
  dawn: {
    sky: ['#5c6a7a', '#98a2a8', '#cfcabc'],
    sun: { dir: [-0.6, 0.26, 0.76], color: '#dcd6cc', power: 1.25 },
    hemi: { sky: '#cdd2d4', ground: '#4a4640', power: 1.35 },
    fog: { color: '#a9adab', density: 0.019 },
    exposure: 1.25,
    sat: 0.36,
    ink: '#181614',
    paper: '#ece2cc',
    vignette: 0.52,
  },
  // «Великолепное осеннее утро скатилось с мокрых крыш на улицы Москвы»
  morning: {
    sky: ['#86a2bc', '#c6d2d6', '#f4e4c0'],
    sun: { dir: [-0.56, 0.42, 0.72], color: '#ffe4b4', power: 3.3 },
    hemi: { sky: '#e8e6da', ground: '#6a5a46', power: 1.3 },
    fog: { color: '#e4dcc6', density: 0.004 },
    exposure: 1.2,
    sat: 0.5,
    clouds: { color: '#fff6e4', opacity: 0.32 },
    ink: '#20160e',
    paper: '#f2e2c0',
    vignette: 0.4,
  },
  // сокровище мадам Петуховой: единственный раз в главе — полный цвет
  vision: {
    sky: ['#f0e2be', '#f6ebd0', '#fff4dc'],
    sun: { dir: [-0.2, 0.6, 0.78], color: '#fff4dc', power: 2.5 },
    hemi: { sky: '#fff6e2', ground: '#a89070', power: 1.6 },
    fog: { color: '#f2e6c8', density: 0.004 },
    exposure: 1.22,
    sat: 0.95,
    ink: '#20160e',
    paper: '#f6e8c8',
    vignette: 0.5,
  },
  // рассказ сторожа — как старая карточка
  tale: {
    sky: ['#cfc2a4', '#d8ccb0', '#e2d8c0'],
    sun: { dir: [-0.3, 0.6, 0.74], color: '#fff0d8', power: 1.6 },
    hemi: { sky: '#efe6d0', ground: '#7a6a54', power: 1.3 },
    fog: { color: '#d8ccb0', density: 0.006 },
    exposure: 1.2,
    sat: 0.3,
    ink: '#241a10',
    paper: '#f0dfba',
    vignette: 0.78,
  },
}

const CAST = [OSTAP_GREY, IPPOLIT_FINAL, STOROZH40, KLUB_ZHD, KLUB_YUN, KLUB_FIZ, KLUB_NYANYA, KLUB_CHIT]

export const zhdklub3d: Scene3D = {
  id: 'zhdklub',
  title: 'Клуб железнодорожников',
  fov: 30,
  shadow: { center: [0, 6, -2], size: 19 },
  shadowFollow: true,
  liveViews: true,
  cast: CAST,
  defaultTime: 'rain',
  times,
  build(k) {
    const M = mats(k)
    structure(k, M)
    const fac = facade(k, M)
    const part = partition(k, M)
    const st = street(k, M)
    const S: Shared = { chairs: [], radiators: [] }
    const th = theatre(k, R.theatre, M, M.wallA)
    vestibule(k, R.vest, M, S, F1 - FG)
    corridor(k, R.corr, M)
    const ch = chessRoom(k, R.chess, M, S)
    billiard(k, R.bil, M, S)
    library(k, R.lib, M, S)
    nursery(k, R.nurs, M, S)
    gliderShop(k, R.glid, M, S)
    gym(k, R.gym, M)
    buffet(k, R.buf, M, S)
    inst(plainChairGeo(), M.wood, S.chairs, k.root)
    inst(radiatorGeo(), M.enamel, S.radiators, k.root)
    const old = oldClub(k, M)
    const vis = vision(k)
    // свет в разрезе: три заливки со стороны зрителя (горят, когда фасад снят)
    const fills = [point(k, [-4, 3.2, 9], '#fff2e0', 0, 34, 0.9), point(k, [3, 7.4, 10], '#fff2e0', 0, 34, 0.9), point(k, [0, 11.6, 10], '#fff2e0', 0, 34, 0.9)]
    for (const l of fills) l.userData.power = 3.6
    people(k, { views: zhdklub3d.views, ch, fac, part, st, old, vis, th, M, fills })
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(zhdklub3d.hotspots)) k.ball(0.05, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
  },
  views: {
    wide: { at: [0, 6.4, 0], w: 31, h: 17, pitch: 5 },
    facade: { at: [3.4, 5.6, 0], w: 22, h: 14.5, pitch: 4 },
    podyezd: { at: [DOOR.x, 2.1, 2.6], w: 7.0, h: 5.4, pitch: 5 },
    okna: { at: [6.9, 2.6, 0.2], w: 11.6, h: 5.2, pitch: 3 },
    okno3: { at: [WIN3, 2.5, 0.2], w: 4.4, h: 4.0, pitch: 2 },
    karniz: { at: [WIN3, 1.5, 0.3], w: 3.0, h: 2.6, yaw: -22, pitch: 8 },
    granit: { at: [6.3, 0.75, 0.3], w: 2.2, h: 1.7, yaw: -20, pitch: 6 },
    karnizy: { at: [5.0, 10.4, 0.2], w: 15, h: 9, pitch: -12 },
    krysha: { at: [2.0, 12.6, 0], w: 22, h: 9, pitch: -6 },
    pair: PAIR,
    // в разрезе
    razrez: { at: [0, 6.9, -1.0], w: 29.5, h: 14.6, pitch: 3 },
    koridor: { at: [7.2, FG + 1.5, ZI - 1.1], w: 13.6, h: 4.6, pitch: 4 },
    kabinet: { at: [mid(R.chess)[0], FG + 1.7, -5.4], w: 7.0, h: 4.6, pitch: 8 },
    stul: { at: [CHAIR[0], FG + 0.62, CHAIR[2]], w: 1.9, h: 1.7, pitch: 12 },
    gvozdi: { at: [CHAIR[0] - 0.05, FG + 0.2, CHAIR[2] + 0.45], w: 1.5, h: 1.2, pitch: 26 },
    lasker: { at: [R.chess.x1 - 0.2, FG + 1.75, R.chess.zf - 1.15], w: 1.9, h: 1.7, yaw: -40, pitch: 2 },
    chasy: { at: [R.chess.x0 + 4.6, FG + 0.86, R.chess.zb + 4.6], w: 1.6, h: 1.25, pitch: 30 },
    zaly: { at: [-2.0, 5.2, -1.5], w: 23, h: 9.4, pitch: 3 },
    zal: { at: [mid(R.theatre)[0], FG + 3.6, -4.0], w: 10.2, h: 8.2, pitch: 5 },
    scena: { at: [mid(R.theatre)[0], FG + 3.0, R.theatre.zb + 3.0], w: 8.0, h: 6.0, pitch: 4 },
    lyustra: { at: [mid(R.theatre)[0], C1 - 2.0, R.theatre.zb + 6.4], w: 4.6, h: 3.6, pitch: -6 },
    biblioteka: { at: [mid(R.lib)[0], F1 + 1.75, -4.6], w: 5.0, h: 3.8, pitch: 6 },
    yasli: { at: [mid(R.nurs)[0], F1 + 1.6, -5.0], w: 6.8, h: 3.8, pitch: 8 },
    planer: { at: [mid(R.glid)[0], F1 + 1.5, -4.2], w: 6.6, h: 3.8, pitch: 8 },
    gimn: { at: [R.gym.x0 + 6.6, F2 + 1.5, -4.2], w: 9.2, h: 7.4, pitch: 5 },
    bufet: { at: [mid(R.buf)[0], F2 + 1.6, -5.0], w: 5.0, h: 3.7, pitch: 7 },
    bilyard: { at: [mid(R.bil)[0], FG + 1.5, -5.6], w: 6.6, h: 4.2, pitch: 10 },
    vest: { at: [mid(R.vest)[0], FG + 1.9, -4.8], w: 5.0, h: 4.0, pitch: 6 },
    otoplenie: { at: [R.chess.x0 + 3.2, FG + 0.75, ZB + 0.4], w: 2.6, h: 2.2, pitch: 6 },
    galoshi: { at: [R.vest.x0 + 1.05, FG + 0.4, R.vest.zb + 3.0], w: 2.2, h: 1.6, pitch: 20 },
    fermuar: { at: [XM, CG + 0.1, -2.6], w: 13.6, h: 8.2, pitch: 4 },
    steklo: { at: [3.0, 6.6, 0.3], w: 23, h: 13.6, pitch: 2 },
    // старый клуб из рассказа сторожа
    staryklub: { at: [OLD[0], 1.5, OLD[2] - 2.6], w: 7.6, h: 6.0, pitch: 5 },
    pechka: { at: [OLD[0] - 2.3, 1.1, OLD[2] - 3.3], w: 3.8, h: 2.9, pitch: 6 },
    lampochka: { at: [OLD[0] + 1.9, 1.7, OLD[2] - 3.5], w: 3.0, h: 3.2, pitch: 3 },
    busy: { at: [OLD[0] + 1.95, 0.72, OLD[2] - 3.3], w: 1.7, h: 1.35, pitch: 18 },
    // говорящие — пересчитываются по флагам
    ostap: { at: [DOOR.x, 1.5, 4.1], w: 3.6, h: 3.0, pitch: 4 },
    ipp: IPP_F,
    storozh: STOR_F,
  },
  hotspots: {
    okno3: [WIN3, WG.y0 + 0.5, 0.05],
    stul: [CHAIR[0], FG + 0.6, CHAIR[2]],
    lasker: [R.chess.x1 - 0.06, FG + 1.9, R.chess.zf - 1.15],
    gvozdi: [CHAIR[0] - 0.07, FG + 0.06, CHAIR[2] + 0.6],
    pruzhiny: [CHAIR[0], FG + 0.56, CHAIR[2]],
    furazhka: [CHAIR[0] - 0.78, FG + 0.1, CHAIR[2] + 0.07],
    granit: [6.3, 0.75, 0.32],
    storozh: [7.72, 1.5, 1.72],
    karnizy: [5.0, C2 + 0.3, 0.5],
  },
}
