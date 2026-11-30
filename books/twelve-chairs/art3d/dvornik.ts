// Дворницкая Тихона — в объёме (глава V; дальше — VI, VII, XI). Подвал под особняком (sobes.ts): «Кстати, первый
// стул над нашей головой» (гл. VII). Кукольный домик в разрезе: передней стены нет, зритель смотрит из +Z в −Z.
// Сводчатый беленый потолок, толстые стены в побелке с проступившим кирпичом, «теплая до вонючести».
//
// В задней стене (она выходит во двор) — низкая дверь над тремя ступеньками: «над дверью задергался ржавый звонок»,
// «На верхней ступеньке стоял Ипполит Матвеевич» — за дверью приямок с лесенкой наверх, во двор; правее двери —
// два окошка на уровне земли двора. Вдоль левой стены — скамейка («растянулся на скамейке»; Ипполит Матвеевич «сел
// на лавку») и перед ней «шаткий столик» с керосиновой лампой; над столом — «ходики» с «медной цилиндрической гирей»
// (гл. VI: Тихон бьётся о неё картузом). У задней стены — «железная печка» (гл. VI: Остап, «обращаясь к железной
// печке», кричит «Лед тронулся»). Вдоль правой — одна кровать (гл. VI: ночуют вдвоём, одеяла не хватает), у неё
// умывальник с зеркальцем и полотенцем (гл. VII). Валенки, метла, ведро, армяк на гвозде, божница с лампадкой.
// Над сводом — перекрытие особняка, за стенами — земля (разрез). Снаружи за задней стеной — двор: приямок, навес,
// стена дома (вид out — со двора, камера сзади).
//
// Время: evening (по умолчанию: лампа и печка), night, morning (свет из окошек), day;
//        mirage — «изумрудный весенний свет» брильянтового миража (гл. VI); sleep — лампа задута, видны сны (гл. VI).
// Флаги (глава V):
//   ostap  = lie | up | push | aside | lock | talk | boots | pace | stand
//            лежит на скамейке / вскочил и склонился / выставляет дворника / отступил к стене у открытой двери /
//            запирает дверь / говорит / надевает штиблеты / ходит по комнате / стоит перед гостем
//   boots  = floor  — штиблеты на полу у скамейки, Остап босой («голые фиолетовые ступни»)
//   tikhon = sit | door | back | push | out — на табурете у печки / открыл дверь / отступил / его выставляют за дверь /
//            выставлен в приямок, лицом к двери (с рублём; при door=open виден из дворницкой в проёме)
//   ipp    = step | in | go | sit     — на верхней ступеньке за дверью / среди комнаты / к двери / на лавке
//   door   = open
//   dream  = wives | picture | medal  — задумки Остапа (чемодан и серый в яблоках костюм; картина «Большевики пишут
//            письмо Чемберлену») и медаль, обещанная Тихону
// Эффекты: fx bell — звонок дёргается.
//
// Флаги (главы VI–VII). Внешность — отдельным флагом, поза — флагом героя:
//   ix     = coat | shirt | linen | glinen | gjacket | gshirt | spectrum | cut | bald | bjacket — Ипполит Матвеевич:
//            в пальто без шляпы / в рубашке / в егерском белье / зелёный в белье / зелёный в пиджачке / зелёный в рубашке /
//            «в краски солнечного спектра» / без усов / бритый в рубашке / бритый в пиджачке (без ix — в шляпе, гл. V)
//   ox     = cowboy | vest — Остап в рубашке «ковбой» / одетый, в голубом жилете (без ox — в пиджаке, гл. V)
//   ipp    = hat | comb | tell | read | look | price | rise | grey | cry | gloom | deal | shake | proud | wait | lost |
//            undress | give | want | note | boots | bed | wake | wash | towel | mirror | mirrorR | butt | groan | plead |
//            push | sad | down | ask | stool | curse | refuse | shake7 | glass | nohome
//   ostap  = listen | stove | read | price | calm | cold | shake | bow | greet | hold | watch | shirt | eye | take | broad |
//            peek | bed | eyes | laugh | grip | serious | flacon | label | ask | shout | tell | door7 | naiad | dye | joke |
//            threat | scissors | shave | done | march | parade
//   tikhon = drunk | held | song | dive | gira | knee | sleep | wake | stare | broom | in7 | cross | talk7 | ruble | out7
//   list   = table | hand — длинный список драгоценностей на столе / в руке у Остапа
//   gems   = 1…7 — видение над столом: вещи списка по порядку (жемчуг с кулоном, кольца, подвески, браслеты-змеи,
//            фермуар, колье, диадема); mirage = 1 — брильянтовый дым под сводом, жемчуг скачет по столу и полу
//   chair  = vision | burn — гостиный стул в видении / «сгорел ваш гостиный гарнитур в печках»
//   vest   = ipp | give | take | on — голубой жилет: на Ипполите Матвеевиче / в его руке / в руке Остапа / на Остапе
//   clothes = 1 — одежда Ипполита Матвеевича сложена на табурете; ojacket = 1 — пиджак и шарф Остапа на изножье;
//   bboots = 1 — баронские сапоги у кровати; quilt = up | o — одеяло на двоих спящих / на одном Остапе
//   look = up — вид на говорящего Остапа уходит наверх: «Кстати, первый стул над нашей головой»
//   dream  = ipp6 | ostap6 | tikhon6 — сны (микробы, угрозыск, бархатные толстовки, Безенчук в смокинге / Фудзияма,
//            заведующий Маслотрестом, Тарас Бульба с открытками / лошадь ушла из конюшни)
//   towel  = black — полотенце в чёрной краске; flask = titanic | naiad — флакон в руке Остапа
//   story  = race | mast — рассказ о графе Друцком: «Маклер» и «Мак-Магон» на дерби / орловцы меняют масть
//   cape = 1 — простыня цирюльника; tufts = 1 — усы на полу; clip = 1 — клочья седин на полу
// Эффекты: fx sparks — искры из усов; flare — печка вспыхивает; din — гром и звон; gira — гиря ходиков качается;
//          spectrum — краска расцветает радугой.

import * as THREE from 'three'
import { beast, type Beast, type BeastLook } from '../../../src/stage3d/beast'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, dollMaterial, type Doll, type DollLook, type Pose } from '../../../src/stage3d/doll'
import { wall, windowUnit, type Kit, type V3 } from '../../../src/stage3d/kit'
import { canvasTex, cloth, planks, plaster, roofTin, softDisc, speckle, stains } from '../../../src/stage3d/textures'
import { gambsChair } from './parts/gambs'
import { jewels, twinkle, type Jewels } from './parts/jewels'
import { hangPlumb, seatLegs } from './parts/luggage'
import { drape, glintSprite, rect, rod, soft, taper } from './parts/shapes'
import { attach, bottle, capeOn, comb, feltHat, gillette, lunarTex, notebook, pocketMirror, scissors, towelCloth, vestFolded, vestOn } from './parts/toilette'
import { cameraRig, Cue, fitText, inHand, marketTex, SERIF, turnTo } from './parts/town'
import { IPPOLIT_BALD, IPPOLIT_DYED_COAT, IPPOLIT_GREEN, OSTAP, OSTAP_VEST, TIKHON } from './cast'
import { AGENT, OSTAP_BARE } from './cast/ch05'
import { BEZ_SMOKING, IPP_COAT_BARE, IPP_LINEN, IPP_SHIRT, MASLOTREST, OSTAP_COWBOY, TARAS } from './cast/ch06'
import { IPP_LINEN_GREEN, IPP_SHIRT_BALD, IPP_SHIRT_CUT, IPP_SHIRT_GREEN, IPP_SHIRT_SPECTRUM } from './cast/ch07'

const D2R = Math.PI / 180

const RED = '#c8321f'

// ───────────── размеры ─────────────

/** Комната: x от X0 до X1, задняя стена ZB, срез ZF; толщина стен T; пята свода SPR, верх свода VA. */
const X0 = -2.7
const X1 = 2.7
const ZB = -2.3
const ZF = 1.0
const T = 0.6
const SPR = 1.95
const VA = 2.6
/** Уровень земли двора над полом дворницкой. */
const GY = 1.25
/** Свод — дуга окружности через (±2.7, SPR) и (0, VA). */
const VR = (X1 * X1 + (VA - SPR) ** 2) / (2 * (VA - SPR))
const VC = VA - VR
const vaultY = (x: number) => VC + Math.sqrt(VR * VR - x * x)
/** Дверь (над ступеньками), окошки (на уровне двора), ступени. */
const DOOR = { x: -1.15, w: 0.82, y: GY - 0.7, h: 1.76 }
const WINS = [-1.15 + 1.7, -1.15 + 3.0]
const WIN = { w: 0.76, y: GY + 0.25, h: 0.6 }
const STEP_W = 1.0
/** Скамейка вдоль левой стены, стол, ходики, печка, табурет, кровать, умывальник. */
const BENCH = { x: X0 + 0.24, z0: -1.25, z1: 0.66, h: 0.45, d: 0.42 }
const TABLE = { x: -1.72, z: -0.42, w: 0.9, d: 0.62, h: 0.72 }
/** Ходики — над дальним краем стола: под гирей есть где встать (Тихон бьётся о неё картузом, гл. VI). */
const CLOCK: V3 = [X0 + 0.04, 1.74, -0.95]
const STOVE: V3 = [-0.12, 0, -1.72]
const STOOL: [number, number] = [0.42, -1.12]
const BED = { x0: 1.72, x1: X1 - 0.02, z0: ZB + 0.04, z1: -0.42, h: 0.55 }
const WASH: V3 = [X1 - 0.02, 0, 0.42]
/** Комната наверху (спальня богаделок): уровень её пола и высота. */
const UP_Y = VA + 0.2
const UP_H = 3.6
/** Место «задумок» Остапа — над серединой комнаты. */
const DREAM: V3 = [0.15, 1.72, -0.75]
/** Видения над шатким столиком (гл. VI): драгоценности тещи, гостиный стул; там же — сон дворника. */
const VISION: V3 = [-1.28, 1.6, -0.5]
/** Сны над кроватью (гл. VI) — Ипполита Матвеевича и Остапа. */
const DREAM_BED: V3 = [2.05, 1.74, -1.62]
/** Рассказ Остапа о графе Друцком (гл. VII) — над серединой комнаты. */
const STORY: V3 = [0.15, 1.62, -0.85]
/** Спящие в кровати Тихона: корень куклы — в ногах (у изножья), голова — на подушке. */
const SLEEP_O: [number, number] = [2.43, -0.52]
const SLEEP_I: [number, number] = [1.98, -0.52]
/** Высота лежащей на тюфяке куклы. */
const SLEEP_Y = 0.66

// ───────────── фактуры ─────────────

/** Побелка по кирпичу: потёки сырости, облупленные пятна, под ними — кирпич; копоть понизу. */
function whitewashTex(key: string, soot = 0): THREE.CanvasTexture {
  return canvasTex(`dv-wash:${key}`, 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#ddd6c6'
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 22, 0.16, 0.25)
    // облупилась побелка — неровными пятнами проступил кирпич
    for (let i = 0; i < 6; i++) {
      const x = rnd() * w
      const y = rnd() * h
      const R = 16 + rnd() * 34
      const pts: [number, number][] = []
      const n = 9 + Math.floor(rnd() * 5)
      for (let j = 0; j < n; j++) {
        const a = (j / n) * Math.PI * 2
        const r = R * (0.55 + rnd() * 0.6)
        pts.push([x + Math.cos(a) * r * 1.4, y + Math.sin(a) * r * 0.8])
      }
      ctx.save()
      ctx.beginPath()
      pts.forEach(([px, py], j) => (j ? ctx.lineTo(px, py) : ctx.moveTo(px, py)))
      ctx.closePath()
      ctx.clip()
      ctx.fillStyle = '#8f6a56'
      ctx.fillRect(x - R * 2, y - R * 2, R * 4, R * 4)
      for (let yy = y - R * 2; yy < y + R * 2; yy += 11) {
        for (let xx = x - R * 2 + ((Math.floor(yy) / 11) % 2) * 12; xx < x + R * 2; xx += 24) {
          ctx.fillStyle = `rgba(${150 + rnd() * 30},${100 + rnd() * 20},${80 + rnd() * 20},0.9)`
          ctx.fillRect(xx + 1.5, yy + 1.5, 21, 8)
        }
      }
      ctx.restore()
      // рваный край штукатурки — светлее, без обводки
      ctx.strokeStyle = 'rgba(236,230,214,0.7)'
      ctx.lineWidth = 3
      ctx.beginPath()
      pts.forEach(([px, py], j) => (j ? ctx.lineTo(px, py) : ctx.moveTo(px, py)))
      ctx.closePath()
      ctx.stroke()
    }
    // потёки
    for (let i = 0; i < 14; i++) {
      const x = rnd() * w
      const g = ctx.createLinearGradient(0, 0, 0, h)
      g.addColorStop(0, `rgba(110,98,70,${0.12 + rnd() * 0.12})`)
      g.addColorStop(1, 'rgba(110,98,70,0)')
      ctx.fillStyle = g
      ctx.fillRect(x, 0, 3 + rnd() * 10, h * (0.3 + rnd() * 0.6))
    }
    if (soot) {
      const g = ctx.createLinearGradient(0, h * 0.4, 0, h)
      g.addColorStop(0, 'rgba(30,26,22,0)')
      g.addColorStop(1, `rgba(30,26,22,${soot})`)
      ctx.fillStyle = g
      ctx.fillRect(0, 0, w, h)
    }
    speckle(ctx, w, h, rnd, 6000, 0.1)
  })
}

/** Разрез земли: бурый суглинок с камнями (по бокам и под полом). */
function soilTex(): THREE.CanvasTexture {
  return canvasTex('dv-soil', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#4a3a2c'
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 30, 0.3, 0.3)
    for (let i = 0; i < 90; i++) {
      ctx.fillStyle = `rgba(${120 + rnd() * 60},${110 + rnd() * 50},${90 + rnd() * 40},0.7)`
      ctx.beginPath()
      ctx.ellipse(rnd() * w, rnd() * h, 2 + rnd() * 6, 1.5 + rnd() * 4, rnd() * 3, 0, Math.PI * 2)
      ctx.fill()
    }
    speckle(ctx, w, h, rnd, 3000, 0.2, 2)
  })
}

/** Пол из широких крашеных досок, стёртых до дерева. */
function floorTex(): THREE.CanvasTexture {
  return canvasTex('dv-floor', 512, 512, (ctx, w, h, rnd) => {
    const n = 7
    const s = w / n
    for (let i = 0; i < n; i++) {
      ctx.fillStyle = `rgb(${Math.round(112 + rnd() * 22)},${Math.round(80 + rnd() * 16)},${Math.round(56 + rnd() * 12)})`
      ctx.fillRect(i * s, 0, s, h)
      // стёртая краска посередине
      const g = ctx.createLinearGradient(i * s, 0, i * s + s, 0)
      g.addColorStop(0, 'rgba(150,120,84,0)')
      g.addColorStop(0.5, `rgba(150,120,84,${0.2 + rnd() * 0.2})`)
      g.addColorStop(1, 'rgba(150,120,84,0)')
      ctx.fillStyle = g
      ctx.fillRect(i * s, 0, s, h)
      for (let j = 0; j < 18; j++) {
        ctx.strokeStyle = `rgba(40,26,14,${0.05 + rnd() * 0.1})`
        ctx.beginPath()
        const x = i * s + rnd() * s
        ctx.moveTo(x, 0)
        ctx.bezierCurveTo(x + 4, h * 0.3, x - 4, h * 0.7, x + 2, h)
        ctx.stroke()
      }
      ctx.fillStyle = 'rgba(20,12,6,0.7)'
      ctx.fillRect(i * s, 0, 2.5, h)
      for (let y = 30 + rnd() * 100; y < h; y += 150 + rnd() * 120) {
        ctx.fillStyle = 'rgba(20,12,6,0.6)'
        ctx.fillRect(i * s, y, s, 2)
        ctx.fillStyle = 'rgba(40,40,40,0.8)'
        ctx.fillRect(i * s + 6, y - 5, 3, 3)
        ctx.fillRect(i * s + s - 9, y - 5, 3, 3)
      }
    }
    stains(ctx, w, h, rnd, 16, 0.3, 0.2)
    speckle(ctx, w, h, rnd, 4000, 0.14)
  })
}

/** Лоскутное одеяло: заплаты, выцветшие ситцы. */
function quiltTex(): THREE.CanvasTexture {
  return canvasTex('dv-quilt', 256, 256, (ctx, w, h, rnd) => {
    const pal = ['#7a5a4a', '#5a6470', '#8a7a5a', '#6a4a40', '#4a5a4a', '#9a8a70', '#a8331f']
    const s = 32
    for (let y = 0; y < h; y += s)
      for (let x = 0; x < w; x += s) {
        ctx.fillStyle = pal[Math.floor(rnd() * pal.length)]
        ctx.fillRect(x, y, s, s)
        ctx.fillStyle = 'rgba(255,240,210,0.15)'
        if (rnd() < 0.5) for (let i = 0; i < 6; i++) ctx.fillRect(x + rnd() * s, y + rnd() * s, 3, 3)
        ctx.strokeStyle = 'rgba(30,20,12,0.5)'
        ctx.strokeRect(x + 0.5, y + 0.5, s - 1, s - 1)
      }
    stains(ctx, w, h, rnd, 8, 0.25, 0.2)
  })
}

/** Циферблат ходиков: расписной, с цветочками; стрелки — без четверти восемь. */
function clockFaceTex(): THREE.CanvasTexture {
  return canvasTex('dv-clock', 128, 128, (ctx, w) => {
    const c = w / 2
    ctx.fillStyle = '#efe4c8'
    ctx.fillRect(0, 0, w, w)
    ctx.fillStyle = '#a8331f'
    for (const [x, y] of [
      [14, 14],
      [w - 14, 14],
      [14, w - 14],
      [w - 14, w - 14],
    ]) {
      ctx.beginPath()
      ctx.arc(x, y, 7, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.strokeStyle = '#2a2420'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.arc(c, c, c - 14, 0, Math.PI * 2)
    ctx.stroke()
    ctx.fillStyle = '#1c1915'
    ctx.font = `bold 13px ${SERIF}`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    for (let i = 1; i <= 12; i++) {
      const a = (i / 12) * Math.PI * 2
      ctx.fillText(String(i), c + Math.sin(a) * (c - 24), c - Math.cos(a) * (c - 24))
    }
    ctx.lineCap = 'round'
    ctx.lineWidth = 4
    ctx.beginPath()
    ctx.moveTo(c, c)
    ctx.lineTo(c + Math.sin(7.75 / 12 * Math.PI * 2) * 22, c - Math.cos(7.75 / 12 * Math.PI * 2) * 22)
    ctx.stroke()
    ctx.lineWidth = 2.5
    ctx.beginPath()
    ctx.moveTo(c, c)
    ctx.lineTo(c + Math.sin(0.75 * Math.PI * 2) * 36, c - Math.cos(0.75 * Math.PI * 2) * 36)
    ctx.stroke()
  })
}

/** Икона в божнице: потемневший лик в окладе. */
function iconTex(): THREE.CanvasTexture {
  return canvasTex('dv-icon', 96, 128, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#6a4a22'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#c9a24a'
    ctx.fillRect(6, 6, w - 12, h - 12)
    ctx.fillStyle = '#4a3a24'
    ctx.beginPath()
    ctx.ellipse(w / 2, h * 0.36, 20, 22, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#8a6a44'
    ctx.beginPath()
    ctx.ellipse(w / 2, h * 0.38, 11, 14, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#5a2a1c'
    ctx.beginPath()
    ctx.moveTo(w * 0.22, h * 0.95)
    ctx.quadraticCurveTo(w * 0.5, h * 0.5, w * 0.78, h * 0.95)
    ctx.fill()
    stains(ctx, w, h, rnd, 6, 0.35, 0.1)
  })
}

/** «Серый в яблоках» костюм — серое сукно с яблоками, как у лошади. */
function dappleTex(): THREE.CanvasTexture {
  return canvasTex('dv-dapple', 128, 128, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#7e8288'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 40; i++) {
      const x = rnd() * w
      const y = rnd() * h
      const r = 4 + rnd() * 7
      const g = ctx.createRadialGradient(x, y, 0, x, y, r)
      g.addColorStop(0, 'rgba(214,216,218,0.9)')
      g.addColorStop(1, 'rgba(214,216,218,0)')
      ctx.fillStyle = g
      ctx.fillRect(x - r, y - r, r * 2, r * 2)
    }
  })
}

/**
 * Задуманная картина «Большевики пишут письмо Чемберлену» — «по популярной картине художника Репина: „Запорожцы пишут
 * письмо султану“»: хохочущие вокруг стола, писарь с пером; один «в папахе и белой бурке», другой «голым по пояс».
 * Нарочно эскизом: картина «еще не написанная, но гениально задуманная».
 */
function paintingTex(): THREE.CanvasTexture {
  return canvasTex('dv-painting', 512, 320, (ctx, w, h, rnd) => {
    const g = ctx.createLinearGradient(0, 0, 0, h)
    g.addColorStop(0, '#6a5a40')
    g.addColorStop(1, '#2e2418')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    // небо в просвете
    ctx.fillStyle = 'rgba(200,180,140,0.5)'
    ctx.fillRect(0, 0, w, h * 0.3)
    // стол со свитком
    ctx.fillStyle = '#4a3420'
    ctx.fillRect(w * 0.32, h * 0.62, w * 0.36, h * 0.08)
    ctx.fillStyle = '#e8dcc0'
    ctx.fillRect(w * 0.38, h * 0.58, w * 0.18, h * 0.05)
    // фигуры: [x, y, масштаб, цвет одежды, головной убор, голый торс]
    const figs: [number, number, number, string, string, boolean][] = [
      [0.14, 0.5, 1.15, '#5a2a1c', 'cap', false],
      [0.27, 0.44, 1.0, '#e6dfcc', 'papakha', false],
      [0.42, 0.52, 0.9, '#3a3028', 'none', false],
      [0.55, 0.42, 1.05, '#c99a7a', 'none', true],
      [0.7, 0.47, 1.1, '#2e3640', 'cap', false],
      [0.84, 0.52, 1.2, '#4a3a2a', 'none', false],
      [0.49, 0.36, 0.8, '#6a2a1c', 'cap', false],
    ]
    for (const [fx, fy, s, col, hat, bare] of figs) {
      const x = fx * w
      const y = fy * h
      const r = 22 * s
      // тело — плащ/бурка или торс
      ctx.fillStyle = col
      ctx.beginPath()
      ctx.moveTo(x - r * 1.3, h)
      ctx.quadraticCurveTo(x - r * 1.2, y + r * 0.6, x, y + r * 0.5)
      ctx.quadraticCurveTo(x + r * 1.2, y + r * 0.6, x + r * 1.3, h)
      ctx.closePath()
      ctx.fill()
      if (bare) {
        ctx.fillStyle = 'rgba(90,60,40,0.5)'
        ctx.fillRect(x - 3, y + r, 6, r)
      }
      // голова, запрокинутая от хохота
      ctx.fillStyle = '#d8b490'
      ctx.beginPath()
      ctx.ellipse(x, y, r * 0.42, r * 0.5, (rnd() - 0.5) * 0.6, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = '#2a1e14'
      if (hat === 'papakha') ctx.fillRect(x - r * 0.48, y - r * 0.95, r * 0.96, r * 0.5)
      else if (hat === 'cap') {
        ctx.beginPath()
        ctx.ellipse(x, y - r * 0.42, r * 0.48, r * 0.2, 0, Math.PI, 0)
        ctx.fill()
      }
      // рот хохочет
      ctx.fillStyle = '#5a2a1c'
      ctx.beginPath()
      ctx.ellipse(x, y + r * 0.18, r * 0.14, r * 0.1, 0, 0, Math.PI * 2)
      ctx.fill()
    }
    // мазки — эскиз
    for (let i = 0; i < 400; i++) {
      ctx.strokeStyle = `rgba(${rnd() < 0.5 ? '255,240,210' : '20,12,6'},${0.04 + rnd() * 0.06})`
      ctx.lineWidth = 2 + rnd() * 3
      const x = rnd() * w
      const y = rnd() * h
      ctx.beginPath()
      ctx.moveTo(x, y)
      ctx.lineTo(x + (rnd() - 0.5) * 18, y + (rnd() - 0.5) * 10)
      ctx.stroke()
    }
    fitText(ctx, 'эскиз', w * 0.9, h * 0.93, 14, 60, { font: SERIF, italic: true, weight: 500, color: 'rgba(230,220,200,0.6)' })
  })
}

/** Подпись под картиной. */
function titleTex(): THREE.CanvasTexture {
  return canvasTex('dv-ptitle', 512, 64, (ctx, w, h) => {
    ctx.fillStyle = '#c9a24a'
    ctx.fillRect(0, 0, w, h)
    fitText(ctx, 'БОЛЬШЕВИКИ ПИШУТ ПИСЬМО ЧЕМБЕРЛЕНУ', w / 2, h / 2, 26, w * 0.92, { font: SERIF, weight: 700, color: '#2a1e10', ls: 0.04 })
  })
}

/** Бумажный рубль 1920-х (казначейский билет): бурый узор, цифра «1». */
function rubleTex(): THREE.CanvasTexture {
  return canvasTex('dv-ruble', 128, 64, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#c8b48a'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = '#7a5a34'
    ctx.lineWidth = 3
    ctx.strokeRect(4, 4, w - 8, h - 8)
    ctx.fillStyle = '#6a4a2a'
    ctx.font = `bold 34px ${SERIF}`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText('1', 26, h / 2)
    ctx.fillText('1', w - 26, h / 2)
    fitText(ctx, 'ОДИН РУБЛЬ', w / 2, h / 2, 12, 60, { font: SERIF, weight: 700, color: '#5a3a1a' })
    stains(ctx, w, h, rnd, 4, 0.3, 0.2)
  })
}

// ───────────── оболочка ─────────────

function shell(k: Kit): void {
  const g = k.group()
  const wash = (key: string, soot = 0) => whitewashTex(key, soot)
  const wb = k.tex(wash('back', 0.25), [2.2, 2.2], { rough: 1 })
  const wl = k.tex(wash('left', 0.2), [2.2, 2.2], { rough: 1 })
  const W = X1 - X0
  // задняя стена — люнет под сводом, с дверью и окошками
  const lune: [number, number][] = [
    [X0, 0],
    [X1, 0],
  ]
  for (let i = 0; i <= 24; i++) {
    const x = X1 - (i / 24) * W
    lune.push([x, vaultY(x)])
  }
  const holes = [rect(DOOR.x - DOOR.w / 2, DOOR.y, DOOR.w, DOOR.h), ...WINS.map((cx) => rect(cx - WIN.w / 2, WIN.y, WIN.w, WIN.h))]
  k.extrude(lune, T, wb, 0, 0, ZB, { parent: g, holes })
  // боковые стены (до пяты свода)
  wall(k, ZF - ZB, SPR, wl, X0, 0, ZF, [], { parent: g, thick: T, ry: 90 })
  wall(k, ZF - ZB, SPR, k.tex(wash('right', 0.1), [2.2, 2.2], { rough: 1 }), X1, 0, ZB, [], { parent: g, thick: T, ry: -90 })
  // пол
  k.box(W, 0.08, ZF - ZB, k.texN(floorTex(), W / 1.4, (ZF - ZB) / 1.4, { rough: 0.85 }), 0, -0.08, (ZF + ZB) / 2, { parent: g })
  // половик посередине
  k.box(1.6, 0.006, 0.7, k.tex(cloth('#6a5a48', 'dv-rug'), [0.5, 0.5], { rough: 1 }), 0.25, 0, 0.05, { parent: g, cast: false })
  // плинтус-лежень и карниз у пяты свода
  const dark = k.mat('#3e3428', { rough: 0.9 })
  k.box(0.04, 0.12, ZF - ZB, dark, X0 + 0.02, 0, (ZF + ZB) / 2, { parent: g })
  k.box(0.04, 0.12, ZF - ZB, dark, X1 - 0.02, 0, (ZF + ZB) / 2, { parent: g })
  k.box(W - 0.08, 0.12, 0.04, dark, 0, 0, ZB + 0.02, { parent: g })
  // срез стен и пола — как на архитектурном разрезе
  const sec = k.mat('#2e2620', { rough: 1 })
  k.box(T, SPR, 0.012, sec, X0 - T / 2, 0, ZF + 0.006, { parent: g })
  k.box(T, SPR, 0.012, sec, X1 + T / 2, 0, ZF + 0.006, { parent: g })
  k.box(W + 2 * T, 0.08, 0.012, sec, 0, -0.08, ZF + 0.006, { parent: g })
  k.bake(g)
  // свод: беленая дуга, по срезу — кирпичная арка
  const vaultTex = wash('vault', 0.0)
  const span = Math.asin(X1 / VR)
  const vg = new THREE.CylinderGeometry(VR, VR, ZF - ZB, 28, 1, true, -span, span * 2)
  const vm = new THREE.Mesh(vg, k.texN(vaultTex, (2 * span * VR) / 2.2, (ZF - ZB) / 2.2, { rough: 1, side: THREE.BackSide }))
  // ось цилиндра — вдоль Z
  vm.rotation.x = -Math.PI / 2
  vm.position.set(0, VC, (ZF + ZB) / 2)
  vm.receiveShadow = true
  vm.castShadow = true
  k.root.add(vm)
  // кладка над сводом и перекрытие особняка
  const ring: [number, number][] = []
  for (let i = 0; i <= 24; i++) {
    const x = X0 - T + (i / 24) * (W + 2 * T)
    const xx = Math.max(X0, Math.min(X1, x))
    // чуть выше свода: кладка не должна совпасть с его поверхностью
    ring.push([x, Math.abs(x) <= X1 ? vaultY(xx) + 0.03 : SPR])
  }
  const top = UP_Y - 0.08
  const mass: [number, number][] = [[X0 - T, SPR], ...ring.slice(1, -1), [X1 + T, SPR], [X1 + T, top], [X0 - T, top]]
  k.extrude(mass, ZF - ZB + T, k.mat('#5a4c40', { rough: 1 }), 0, 0, ZF - 0.002, { cast: false })
  k.extrude(mass, 0.012, sec, 0, 0, ZF + 0.012, { cast: false })
  // перекрытие: балки и мытый паркет комнаты наверху
  k.box(W + 2 * T, 0.08, ZF - ZB + T, k.mat('#6b4423', { rough: 0.6 }), 0, top, (ZF + ZB - T) / 2, { cast: false })
  k.box(W + 2 * T, 0.08, 0.012, sec, 0, top, ZF + 0.006, { cast: false })
  // земля по бокам и под полом (разрез)
  const soil = k.texN(soilTex(), 3, 2, { rough: 1 })
  const sd = ZF - (ZB - T - 4)
  for (const s of [-1, 1]) k.box(4, GY + 0.6 - 0.012, sd, soil, s * (X1 + T + 2), -0.6, ZF - sd / 2, { cast: false })
  k.box(W + 2 * T + 8, 0.9, sd, soil, 0, -0.98, ZF - sd / 2, { cast: false })
  // над землёй по бокам — стены особняка в разрезе, до потолка комнаты наверху
  const plinth = k.texN(plaster('#9a9282', { worn: 1, key: 'dv-plinth' }), 2, 2, { rough: 1 })
  for (const s of [-1, 1]) k.box(4, UP_Y + UP_H + 0.3 - GY, 0.4, plinth, s * (X1 + T + 2), GY, ZF - 0.25, { cast: false })
}

/**
 * Комната наверху — спальня богаделок в разрезе («Кстати, первый стул над нашей головой», гл. VII): мытый паркет,
 * беленые стены, окно во двор, железные койки с одеялами, на которых «фабричным способом было выткано слово „Ноги“»,
 * и сундучки, «выдвинутые… ровно на одну треть» (гл. VIII). Полутёмно: свет — с улицы и от ночника.
 */
function upstairs(k: Kit): { light: THREE.PointLight } {
  const g = k.group()
  const y0 = UP_Y
  const xa = X0 - T
  const xb = X1 + T
  const W = xb - xa
  const wallM = k.tex(whitewashTex('up', 0.05), [2.2, 2.2], { rough: 1 })
  // задняя стена с окном во двор (то же окно, что видно со двора, — над дворницкой)
  const wins = [-0.73, -3.23, 1.77].map((x) => ({ x, w: 1.15, y: y0 + 0.7, h: 2.1 }))
  k.extrude(rect(xa, y0, W, UP_H), T, wallM, 0, 0, ZB, { parent: g, holes: wins.map((wn) => rect(wn.x, wn.y, wn.w, wn.h)) })
  for (const s of [-1, 1]) k.box(0.3, UP_H, ZF - ZB, k.tex(whitewashTex('up', 0.05), [2.2, 2.2], { rough: 1 }), s > 0 ? xb - 0.15 : xa + 0.15, y0, (ZF + ZB) / 2, { parent: g })
  k.box(W, 0.1, ZF - ZB + T, k.mat('#cfc8b6', { rough: 1 }), 0, y0 + UP_H, (ZF + ZB - T) / 2, { parent: g, cast: false })
  // срез стен и потолка
  const sec = k.mat('#2e2620', { rough: 1 })
  for (const s of [-1, 1]) k.box(0.3, UP_H + 0.1, 0.012, sec, s > 0 ? xb - 0.15 : xa + 0.15, y0, ZF + 0.006, { parent: g })
  k.box(W, 0.1, 0.012, sec, 0, y0 + UP_H, ZF + 0.006, { parent: g })
  k.box(W - 0.6, 0.1, 0.03, k.mat('#5a4a3a', { rough: 0.8 }), 0, y0, ZB + 0.015, { parent: g })
  // окна во двор
  for (const wn of wins) windowUnit(k, wn.w, wn.h, wn.x, wn.y, ZB - T * 0.5, { parent: g, frame: k.mat('#e6dfcc', { rough: 0.8 }), cols: 2, rows: 3, glass: k.mat('#5a6a78', { rough: 0.1, metal: 0.3, transparent: true, opacity: 0.35 }) })
  // железные койки: изголовьем к стене, в ногах — одеяло со словом «Ноги»
  const iron = k.mat('#2e2c2a', { rough: 0.5, metal: 0.5 })
  const blanket = k.tex(nogiTex(), [1, 1], { rough: 1 })
  const sheet = k.mat('#ddd6c6', { rough: 1 })
  for (const bx of [xa + 1.05, xb - 1.05]) {
    const bz0 = ZB + 0.08
    const L = 1.9
    for (const s of [-1, 1]) {
      rod(k, [bx + s * 0.42, y0, bz0 + 0.02], [bx + s * 0.42, y0 + 0.95, bz0 + 0.02], 0.018, iron, g, 6)
      rod(k, [bx + s * 0.42, y0, bz0 + L], [bx + s * 0.42, y0 + 0.7, bz0 + L], 0.018, iron, g, 6)
      rod(k, [bx + s * 0.42, y0 + 0.42, bz0], [bx + s * 0.42, y0 + 0.42, bz0 + L], 0.014, iron, g, 5)
    }
    for (const [z, hgt] of [
      [bz0 + 0.02, 0.95],
      [bz0 + L, 0.7],
    ] as const) {
      rod(k, [bx - 0.42, y0 + hgt, z], [bx + 0.42, y0 + hgt, z], 0.016, iron, g, 5)
      for (let i = 1; i < 6; i++) rod(k, [bx - 0.42 + i * 0.14, y0 + 0.42, z], [bx - 0.42 + i * 0.14, y0 + hgt, z], 0.008, iron, g, 4)
    }
    soft(k, 0.82, 0.12, L - 0.04, 0.04, sheet, bx, y0 + 0.42, bz0 + L / 2, g)
    soft(k, 0.5, 0.1, 0.32, 0.04, sheet, bx, y0 + 0.54, bz0 + 0.24, g)
    // ворсистое одеяло, свешивается в ногах — слово «Ноги» к зрителю
    soft(k, 0.86, 0.05, L * 0.72, 0.02, blanket, bx, y0 + 0.535, bz0 + L * 0.62, g)
    k.box(0.86, 0.32, 0.03, blanket, bx, y0 + 0.24, bz0 + L + 0.0, { parent: g })
    // сундучок, выдвинутый ровно на одну треть
    k.box(0.5, 0.26, 0.6, k.mat('#5a4430', { rough: 0.8 }), bx - 0.1, y0, bz0 + L - 0.6 + 0.2, { parent: g })
  }
  // ночник на табурете между койками
  k.box(0.32, 0.45, 0.32, k.mat('#6a5440', { rough: 0.9 }), 0.9, y0, ZB + 0.4, { parent: g })
  k.bake(g)
  const lampGlow = new THREE.Mesh(new THREE.SphereGeometry(0.03, 8, 6), k.glow('#ffcf80'))
  lampGlow.position.set(0.9, y0 + 0.55, ZB + 0.4)
  k.root.add(lampGlow)
  const light = new THREE.PointLight('#ffcf90', 0.9, 4.5, 1.4)
  light.position.set(0.6, y0 + 1.4, -0.6)
  k.root.add(light)
  return { light }
}

/** Ворсистое серое одеяло богадельни со словом «Ноги», вытканным в ногах. */
function nogiTex(): THREE.CanvasTexture {
  return canvasTex('dv-nogi', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#8a8680'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 3000; i++) {
      ctx.fillStyle = `rgba(${rnd() < 0.5 ? '60,58,54' : '170,166,160'},0.25)`
      ctx.fillRect(rnd() * w, rnd() * h, 1.5, 3)
    }
    ctx.fillStyle = '#5a5650'
    ctx.fillRect(0, h * 0.7, w, 8)
    fitText(ctx, 'НОГИ', w / 2, h * 0.85, 40, w * 0.6, { font: SERIF, weight: 700, color: '#3a3834', ls: 0.3 })
  })
}

/** Ступени от двери вниз, дверь на петлях (открывается внутрь), ржавый звонок над дверью. */
function doorway(k: Kit): { door: THREE.Group; bell: THREE.Group } {
  const g = k.group()
  const wood = k.mat('#5a4834', { rough: 0.95 })
  const tread = k.mat('#6a5640', { rough: 0.9 })
  const sx = DOOR.x
  // площадка у двери и две ступени
  const steps: [number, number, number][] = [
    [DOOR.y, ZB, ZB + 0.42],
    [DOOR.y * (2 / 3), ZB + 0.42, ZB + 0.72],
    [DOOR.y / 3, ZB + 0.72, ZB + 1.02],
  ]
  for (const [y, z0, z1] of steps) {
    k.box(STEP_W, y, z1 - z0, wood, sx, 0, (z0 + z1) / 2, { parent: g })
    k.box(STEP_W + 0.02, 0.03, z1 - z0 + 0.02, tread, sx, y - 0.03, (z0 + z1) / 2, { parent: g })
  }
  // откосы проёма и порог
  const jamb = k.mat('#4a3a2a', { rough: 0.9 })
  for (const s of [-1, 1]) k.box(0.06, DOOR.h, T, jamb, sx + s * (DOOR.w / 2 - 0.03), DOOR.y, ZB - T / 2, { parent: g })
  k.box(DOOR.w, 0.06, T, jamb, sx, DOOR.y + DOOR.h - 0.06, ZB - T / 2, { parent: g })
  k.box(DOOR.w + 0.1, 0.04, T + 0.06, k.mat('#3a2a1e', { rough: 0.8 }), sx, DOOR.y - 0.04, ZB - T / 2, { parent: g })
  // окошки: глубокие откосы, рамы, подоконники (свет — из двора)
  const frame = k.mat('#d8d0bc', { rough: 0.8 })
  for (const cx of WINS) {
    windowUnit(k, WIN.w, WIN.h, cx - WIN.w / 2, WIN.y, ZB - T + 0.12, { parent: g, frame, cols: 2, rows: 1, sill: false, glass: k.mat('#a8b4b0', { rough: 0.1, metal: 0.2, transparent: true, opacity: 0.25 }) })
    k.box(WIN.w + 0.06, 0.04, T - 0.1, k.mat('#cfc8b6', { rough: 0.9 }), cx, WIN.y - 0.04, ZB - T / 2 + 0.05, { parent: g })
  }
  k.bake(g)
  // дверь: доски с планками, обита по краю клеёнкой; петли — у правого края (со стороны комнаты)
  const door = k.group(sx + DOOR.w / 2 - 0.03, DOOR.y + 0.01, ZB - 0.08)
  const dw = DOOR.w - 0.06
  const dm = k.tex(planks('#5d4834', { dir: 'v', n: 5, worn: 1, key: 'dv-door' }), [0.8, 1.9], { rough: 1 })
  k.box(dw, DOOR.h - 0.06, 0.05, dm, -dw / 2, 0, 0, { parent: door })
  // планки «покоем» и раскос — со стороны комнаты
  const batten = k.mat('#4a3826', { rough: 1 })
  for (const y of [0.25, DOOR.h - 0.4]) k.box(dw - 0.06, 0.08, 0.025, batten, -dw / 2, y, 0.035, { parent: door })
  rod(k, [-0.06, 0.33, 0.035], [-dw + 0.06, DOOR.h - 0.42, 0.035], 0.02, batten, door, 5)
  k.ball(0.028, k.mat('#2a2622', { rough: 0.5, metal: 0.5 }), -dw + 0.1, 0.95, 0.05, { parent: door })
  k.box(0.1, 0.03, 0.03, k.mat('#2a2622', { rough: 0.5, metal: 0.5 }), -dw + 0.13, 1.05, 0.05, { parent: door })
  // ржавый звонок: колокольчик на завитой пружине правее двери, проволока уходит в стену
  const rust = k.mat('#6a3e24', { rough: 0.7, metal: 0.5 })
  const bellAt: V3 = [sx + DOOR.w / 2 + 0.24, DOOR.y + DOOR.h - 0.05, ZB + 0.06]
  const bell = k.group(...bellAt)
  const spring: V3[] = []
  for (let i = 0; i <= 18; i++) {
    const a = i * 0.9
    spring.push([Math.cos(a) * 0.03, 0.12 - i * 0.004, 0.05 + Math.sin(a) * 0.03 + i * 0.004])
  }
  taper(k, spring, 0.004, rust, { parent: bell, sides: 5 })
  const cup = k.group(0, 0.04, 0.13, { parent: bell })
  k.lathe(
    [
      [0.001, 0.06],
      [0.03, 0.055],
      [0.045, 0.02],
      [0.055, 0.0],
      [0.05, -0.005],
      [0.001, 0.0],
    ],
    k.mat('#7a5a2a', { rough: 0.45, metal: 0.7, side: THREE.DoubleSide }),
    0,
    -0.03,
    0,
    { parent: cup },
  )
  k.ball(0.012, rust, 0, -0.035, 0, { parent: cup })
  rod(k, [0, 0.12, 0.04], [-(DOOR.w / 2 + 0.2), 0.16, 0.0], 0.003, rust, bell, 4)
  return { door, bell: cup }
}

/** Скамейка вдоль левой стены. */
function bench(k: Kit): void {
  const g = k.group()
  const wood = k.tex(planks('#7a6246', { dir: 'h', n: 3, worn: 1, key: 'dv-bench' }), [1.2, 0.42], { rough: 0.95 })
  const leg = k.mat('#5a4632', { rough: 1 })
  const L = BENCH.z1 - BENCH.z0
  const zc = (BENCH.z0 + BENCH.z1) / 2
  k.box(BENCH.d, 0.06, L, wood, BENCH.x, BENCH.h - 0.06, zc, { parent: g })
  for (const z of [BENCH.z0 + 0.12, BENCH.z1 - 0.12]) {
    k.box(BENCH.d - 0.06, BENCH.h - 0.06, 0.06, leg, BENCH.x, 0, z, { parent: g })
  }
  k.box(0.05, 0.05, L - 0.3, leg, BENCH.x, 0.14, zc, { parent: g })
  // валенки под скамейкой
  const felt = k.mat('#4d4842', { rough: 1 })
  for (const dz of [0, 0.17]) {
    k.cyl(0.06, 0.07, 0.42, felt, BENCH.x + 0.05, 0, 0.2 + dz, { parent: g, rz: 0 })
    k.box(0.12, 0.09, 0.24, felt, BENCH.x + 0.12, 0, 0.2 + dz, { parent: g, ry: 90 })
  }
  k.bake(g)
}

/** «Шаткий столик»: столешница, кривые ножки, клин под одной; на нём — керосиновая лампа, кружка, хлеб. Возвращает огонёк. */
function table(k: Kit): { flame: THREE.Mesh; chimney: THREE.Mesh } {
  const g = k.group(TABLE.x, 0, TABLE.z, { ry: 4 })
  const wood = k.tex(planks('#8a7052', { dir: 'h', n: 4, worn: 1, key: 'dv-table' }), [0.9, 0.62], { rough: 0.9 })
  const leg = k.mat('#6a5440', { rough: 0.95 })
  k.box(TABLE.w, 0.04, TABLE.d, wood, 0, TABLE.h - 0.04, 0, { parent: g, rz: 1.2 })
  k.box(TABLE.w - 0.12, 0.09, TABLE.d - 0.12, leg, 0, TABLE.h - 0.13, 0, { parent: g })
  for (const [x, z, r] of [
    [-1, -1, 2],
    [1, -1, -1.5],
    [-1, 1, -2.5],
    [1, 1, 3],
  ] as const)
    k.box(0.05, TABLE.h - 0.06, 0.05, leg, x * (TABLE.w / 2 - 0.07), x > 0 && z > 0 ? 0.02 : 0, z * (TABLE.d / 2 - 0.07), { parent: g, rz: r, rx: -r * 0.7 })
  // клин под короткой ножкой
  k.box(0.07, 0.02, 0.04, k.mat('#a08060', { rough: 1 }), TABLE.w / 2 - 0.07, 0, TABLE.d / 2 - 0.07, { parent: g })
  // кружка, хлеб, спичечный коробок, жестяной чайник
  const tin = k.mat('#7a7c78', { rough: 0.4, metal: 0.6 })
  k.cyl(0.04, 0.035, 0.09, k.mat('#d8d0bc', { rough: 0.3 }), 0.24, TABLE.h, 0.12, { parent: g, seg: 12 })
  k.ball(0.09, k.mat('#8a6a3e', { rough: 0.9 }), -0.18, TABLE.h + 0.02, 0.1, { parent: g, scale: [1.3, 0.6, 0.8], seg: 10 })
  k.box(0.05, 0.015, 0.035, k.mat('#c8b080', { rough: 0.8 }), 0.06, TABLE.h, -0.15, { parent: g })
  k.lathe(
    [
      [0.001, 0],
      [0.08, 0],
      [0.09, 0.08],
      [0.06, 0.15],
      [0.03, 0.17],
      [0.001, 0.17],
    ],
    tin,
    0.3,
    TABLE.h,
    -0.14,
    { parent: g },
  )
  k.bake(g)
  // керосиновая лампа: жестяной резервуар, стекло, огонёк
  const lx = TABLE.x - 0.08
  const lz = TABLE.z - 0.05
  const lamp = k.group(lx, TABLE.h, lz)
  k.lathe(
    [
      [0.001, 0],
      [0.07, 0],
      [0.06, 0.03],
      [0.03, 0.08],
      [0.075, 0.12],
      [0.07, 0.17],
      [0.03, 0.19],
      [0.001, 0.19],
    ],
    k.mat('#8a7a5a', { rough: 0.3, metal: 0.6 }),
    0,
    0,
    0,
    { parent: lamp },
  )
  k.cyl(0.032, 0.036, 0.03, k.mat('#5a4a2a', { rough: 0.4, metal: 0.6 }), 0, 0.19, 0, { parent: lamp, seg: 10 })
  const chimney = new THREE.Mesh(
    new THREE.LatheGeometry(
      [
        [0.026, 0],
        [0.03, 0.03],
        [0.04, 0.07],
        [0.028, 0.12],
        [0.022, 0.2],
      ].map(([r, y]) => new THREE.Vector2(r, y)),
      14,
    ),
    new THREE.MeshStandardMaterial({ color: '#f4ecd8', transparent: true, opacity: 0.35, roughness: 0.05, side: THREE.DoubleSide, emissive: '#ffcf80', emissiveIntensity: 0.25 }),
  )
  chimney.position.set(lx, TABLE.h + 0.22, lz)
  k.root.add(chimney)
  const flame = new THREE.Mesh(new THREE.SphereGeometry(0.014, 8, 6), k.glow('#ffd27a'))
  flame.scale.set(1, 2.2, 1)
  flame.position.set(lx, TABLE.h + 0.27, lz)
  k.root.add(flame)
  return { flame, chimney }
}

/**
 * Ходики над столом: расписной домик-корпус, маятник, цепочки, медная цилиндрическая гиря.
 * Возвращает маятник и гирю на цепочке (гиря качается, когда о неё ударяется картуз, гл. VI).
 */
function clock(k: Kit): { pend: THREE.Group; weight: THREE.Group } {
  const g = k.group(CLOCK[0], CLOCK[1], CLOCK[2], { ry: 90 })
  const wood = k.mat('#6a4a2e', { rough: 0.7 })
  k.box(0.26, 0.28, 0.07, wood, 0, 0, 0.035, { parent: g })
  k.extrude(
    [
      [-0.16, 0],
      [0.16, 0],
      [0, 0.1],
    ],
    0.06,
    wood,
    0,
    0.28,
    0.07,
    { parent: g },
  )
  k.plane(0.2, 0.2, k.mat('#ffffff', { map: clockFaceTex(), rough: 0.6 }), 0, 0.14, 0.072, { parent: g })
  k.bake(g)
  // цепочки и гиря («медную цилиндрическую гирю»): гиря — на своей цепочке, качается от корпуса
  const brass = k.mat('#c9a24a', { rough: 0.3, metal: 0.85 })
  const chain = k.mat('#3a3632', { rough: 0.5, metal: 0.6 })
  const weight = k.group(CLOCK[0] + 0.03, CLOCK[1], CLOCK[2] - 0.05)
  rod(k, [0, 0, 0], [0, -0.42, 0], 0.003, chain, weight, 4)
  k.cyl(0.022, 0.022, 0.12, brass, 0, -0.54, 0, { parent: weight, seg: 12 })
  rod(k, [CLOCK[0] + 0.03, CLOCK[1], CLOCK[2] + 0.05], [CLOCK[0] + 0.03, CLOCK[1] - 0.24, CLOCK[2] + 0.05], 0.003, chain, undefined, 4)
  k.ball(0.018, chain, CLOCK[0] + 0.03, CLOCK[1] - 0.26, CLOCK[2] + 0.05, { seg: 6 })
  // маятник
  const pend = k.group(CLOCK[0] + 0.06, CLOCK[1] + 0.02, CLOCK[2], { ry: 90 })
  rod(k, [0, 0, 0], [0, -0.3, 0], 0.004, brass, pend, 4)
  k.cyl(0.035, 0.035, 0.008, brass, 0, -0.32, 0, { parent: pend, rx: 90, seg: 14 })
  return { pend, weight }
}

/** Железная печка на ножках, труба коленом в стену; сквозь щели дверцы — огонь. Возвращает свечение. */
function stove(k: Kit): THREE.Mesh[] {
  const [sx, , sz] = STOVE
  const g = k.group(sx, 0, sz)
  const iron = k.mat('#2a2826', { rough: 0.55, metal: 0.55 })
  const rustM = k.mat('#4a3426', { rough: 0.7, metal: 0.4 })
  k.cyl(0.24, 0.24, 0.62, iron, 0, 0.18, 0, { parent: g, seg: 18 })
  k.cyl(0.26, 0.26, 0.04, rustM, 0, 0.78, 0, { parent: g, seg: 18 })
  k.cyl(0.26, 0.26, 0.03, rustM, 0, 0.18, 0, { parent: g, seg: 18 })
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + 0.5
    k.cyl(0.02, 0.025, 0.18, iron, Math.cos(a) * 0.18, 0, Math.sin(a) * 0.18, { parent: g, seg: 6 })
  }
  // дверца топки и поддувало
  k.box(0.2, 0.16, 0.03, rustM, 0, 0.42, 0.235, { parent: g })
  k.box(0.16, 0.06, 0.03, rustM, 0, 0.24, 0.235, { parent: g })
  // чайник на конфорке
  k.lathe(
    [
      [0.001, 0],
      [0.1, 0],
      [0.11, 0.07],
      [0.07, 0.14],
      [0.03, 0.16],
      [0.001, 0.16],
    ],
    k.mat('#3a3a38', { rough: 0.4, metal: 0.6 }),
    -0.05,
    0.8,
    0,
    { parent: g },
  )
  // жестяной лист под печкой
  k.box(0.9, 0.006, 0.9, k.mat('#6a6c68', { rough: 0.5, metal: 0.4 }), 0, 0, 0.08, { parent: g, cast: false })
  // дрова
  for (const [x, z, r] of [
    [0.48, 0.2, 8],
    [0.5, 0.05, -4],
    [0.46, 0.12, 2],
  ] as const)
    k.cyl(0.05, 0.05, 0.45, k.mat('#6a5038', { rough: 1 }), x, 0.05 + (x - 0.46) * 2, z, { parent: g, rx: 90, rz: r, seg: 7 })
  k.bake(g)
  // труба: вверх, коленом назад, в стену
  const pipe = k.mat('#2e2c2a', { rough: 0.5, metal: 0.5 })
  rod(k, [sx + 0.05, 0.8, sz], [sx + 0.05, 2.05, sz], 0.065, pipe, undefined, 12)
  rod(k, [sx + 0.05, 2.05, sz], [sx + 0.05, 2.12, ZB - 0.05], 0.065, pipe, undefined, 12)
  k.ball(0.07, pipe, sx + 0.05, 2.06, sz, { seg: 10 })
  // огонь сквозь щели дверцы и поддувала
  const glowM = k.glow('#ff7a2a', 0.92)
  const out: THREE.Mesh[] = []
  for (const [y, hgt] of [
    [0.42 + 0.04, 0.012],
    [0.42 + 0.08, 0.012],
    [0.42 + 0.12, 0.012],
    [0.24 + 0.03, 0.02],
  ] as const) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(0.16, hgt), glowM)
    m.position.set(sx, y, sz + 0.252)
    k.root.add(m)
    out.push(m)
  }
  return out
}

/** Табурет у печки. */
function stool(k: Kit): void {
  const g = k.group(STOOL[0], 0, STOOL[1])
  const wood = k.mat('#7a6246', { rough: 0.9 })
  k.box(0.34, 0.04, 0.34, wood, 0, 0.44, 0, { parent: g })
  for (const [x, z] of [
    [-1, -1],
    [1, -1],
    [-1, 1],
    [1, 1],
  ] as const)
    k.box(0.04, 0.44, 0.04, wood, x * 0.13, 0, z * 0.13, { parent: g, rz: x * 3, rx: -z * 3 })
  k.bake(g)
}

/**
 * Кровать Тихона: дощатая, сенник, лоскутное одеяло (на двоих не хватает), подушка. Возвращает одеяло, расстеленное
 * на пустой постели, и одеяло поверх двоих спящих (гл. VI–VII): «С внешней стороны, где не хватало одеяла, было холодно».
 */
function bed(k: Kit): { flat: THREE.Mesh; up: THREE.Mesh; upO: THREE.Mesh } {
  const g = k.group()
  const wood = k.mat('#6a5038', { rough: 0.9 })
  const { x0, x1, z0, z1, h } = BED
  const w = x1 - x0
  const L = z1 - z0
  const cx = (x0 + x1) / 2
  const cz = (z0 + z1) / 2
  k.box(w, 0.08, L, wood, cx, h - 0.2, cz, { parent: g })
  for (const [x, z] of [
    [x0 + 0.04, z0 + 0.04],
    [x1 - 0.04, z0 + 0.04],
    [x0 + 0.04, z1 - 0.04],
    [x1 - 0.04, z1 - 0.04],
  ] as const)
    k.box(0.06, h - 0.2, 0.06, wood, x, 0, z, { parent: g })
  k.box(w, 0.6, 0.05, wood, cx, h - 0.2, z0 + 0.02, { parent: g })
  k.box(w, 0.3, 0.05, wood, cx, h - 0.2, z1 - 0.02, { parent: g })
  soft(k, w - 0.06, 0.12, L - 0.08, 0.04, k.mat('#a89878', { rough: 1 }), cx, h - 0.12, cz, g)
  soft(k, w - 0.25, 0.12, 0.38, 0.05, k.mat('#ddd4c0', { rough: 1 }), cx, h, z0 + 0.3, g)
  k.bake(g)
  // одеяло — короче постели и уже её
  const qm = k.tex(quiltTex(), [0.6, 0.6], { rough: 1 })
  const flat = soft(k, w - 0.1, 0.05, L * 0.64, 0.025, qm, cx - 0.04, h - 0.01, z0 + 0.55 + (L * 0.64) / 2)
  // поверх двоих: сдвинуто к стене — с краю, где лежит Ипполит Матвеевич, его не хватает
  const up = soft(k, w - 0.14, 0.11, 1.22, 0.05, qm, cx + 0.07, SLEEP_Y + 0.06, z1 - 0.62)
  up.visible = false
  // поверх одного Остапа — у стены (Ипполит Матвеевич ещё сидит на краю)
  const upO = soft(k, 0.5, 0.11, 1.22, 0.05, qm, x1 - 0.3, SLEEP_Y + 0.06, z1 - 0.62)
  upO.visible = false
  return { flat, up, upO }
}

/** Умывальник-рукомойник с тазом на подставке, зеркальце и полотенце; ведро. Возвращает полотенце на гвозде. */
function washstand(k: Kit): THREE.Group {
  const [wx, , wz] = WASH
  const g = k.group(wx, 0, wz, { ry: -90 })
  const wood = k.mat('#6a5440', { rough: 0.9 })
  const tin = k.mat('#8a8c88', { rough: 0.35, metal: 0.6 })
  // подставка с тазом
  k.box(0.5, 0.7, 0.36, wood, 0, 0, 0.2, { parent: g })
  k.lathe(
    [
      [0.001, 0],
      [0.1, 0],
      [0.18, 0.08],
      [0.19, 0.09],
      [0.18, 0.09],
      [0.09, 0.012],
      [0.001, 0.012],
    ],
    k.mat('#d8d4c8', { rough: 0.3, metal: 0.1, side: THREE.DoubleSide }),
    0,
    0.7,
    0.2,
    { parent: g },
  )
  // рукомойник на стене: бачок с носиком
  k.box(0.22, 0.26, 0.16, tin, 0, 1.1, 0.1, { parent: g })
  k.cyl(0.012, 0.012, 0.08, tin, 0, 1.06, 0.2, { parent: g, seg: 6 })
  k.box(0.26, 0.04, 0.04, wood, 0, 1.37, 0.03, { parent: g })
  // зеркальце в рамке
  k.box(0.24, 0.3, 0.02, k.mat('#4a3626', { rough: 0.7 }), 0, 1.52, 0.012, { parent: g })
  k.plane(0.19, 0.25, k.mat('#c8ccc8', { rough: 0.08, metal: 0.85 }), 0, 1.67, 0.024, { parent: g })
  // полотенце на гвозде (снимается: утром гл. VII оно в руках у Ипполита Матвеевича)
  const towel = k.group(wx, 0, wz, { ry: -90 })
  drape(k, 0.28, 0.62, 3, 0.012, k.mat('#e6dccb', { rough: 1, side: THREE.DoubleSide }), 0.36, 1.48, 0.03, { parent: towel })
  k.box(0.28, 0.03, 0.02, k.mat(RED, { rough: 1 }), 0.36, 0.92, 0.035, { parent: towel, cast: false })
  // ведро
  k.lathe(
    [
      [0.001, 0],
      [0.12, 0],
      [0.15, 0.3],
      [0.14, 0.3],
      [0.11, 0.012],
      [0.001, 0.012],
    ],
    k.mat('#7a7c78', { rough: 0.4, metal: 0.6, side: THREE.DoubleSide }),
    -0.42,
    0,
    0.25,
    { parent: g },
  )
  k.bake(g)
  return towel
}

/** Божница в углу над кроватью с красной лампадкой. Возвращает огонёк лампадки. */
function iconCorner(k: Kit): THREE.Mesh {
  const g = k.group(X1 - 0.3, 1.78, ZB + 0.3, { ry: -45 })
  const wood = k.mat('#5a4430', { rough: 0.8 })
  k.box(0.46, 0.04, 0.24, wood, 0, -0.04, 0.1, { parent: g })
  k.box(0.24, 0.32, 0.02, k.mat('#6a4a22', { rough: 0.5 }), 0, 0.0, 0.03, { parent: g })
  k.plane(0.2, 0.27, k.mat('#ffffff', { map: iconTex(), rough: 0.5, metal: 0.2 }), 0, 0.16, 0.042, { parent: g })
  k.box(0.6, 0.02, 0.02, k.mat('#e6dccb', { rough: 1 }), 0, 0.36, 0.05, { parent: g, cast: false })
  // лампадка — красное стекло на цепочках
  const lamp = k.group(0, -0.2, 0.18, { parent: g })
  k.lathe(
    [
      [0.001, 0],
      [0.03, 0.01],
      [0.04, 0.04],
      [0.035, 0.07],
      [0.001, 0.07],
    ],
    k.mat('#b0281a', { rough: 0.2, transparent: true, opacity: 0.85, emissive: '#801808', emissiveIntensity: 0.5 }),
    0,
    0,
    0,
    { parent: lamp },
  )
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2
    rod(k, [Math.cos(a) * 0.035, 0.07, Math.sin(a) * 0.035], [0, 0.2, 0], 0.0015, k.mat('#c9a24a', { rough: 0.4, metal: 0.8 }), lamp, 3)
  }
  const flame = new THREE.Mesh(new THREE.SphereGeometry(0.008, 6, 5), k.glow('#ffb060'))
  flame.scale.set(1, 1.8, 1)
  flame.position.set(0, 0.06, 0)
  lamp.add(flame)
  return flame
}

/** Мелочи: армяк на гвозде, метла у ступенек, полка с жестянками, дрова, дратва. Возвращает метлу (её берёт Тихон). */
function odds(k: Kit): THREE.Group {
  const g = k.group()
  // армяк на гвозде левее двери
  const coat = k.lathe(
    [
      [0.001, 1.62],
      [0.1, 1.6],
      [0.2, 1.45],
      [0.24, 1.0],
      [0.27, 0.62],
      [0.001, 0.62],
    ],
    k.tex(cloth('#4a4236', 'dv-coat'), [0.4, 0.4], { rough: 1 }),
    X0 + 0.3,
    0,
    ZB + 0.16,
    { parent: g },
  )
  coat.scale.set(1, 1, 0.42)
  k.cyl(0.01, 0.01, 0.06, k.mat('#2a2622', { metal: 0.5, rough: 0.5 }), X0 + 0.3, 1.64, ZB + 0.03, { parent: g, rx: 90 })
  // картуз на том же гвозде — нет: он на Тихоне; на втором гвозде — связка лука
  for (let i = 0; i < 5; i++) k.ball(0.04, k.mat('#b08a4a', { rough: 0.8 }), X0 + 0.7 + (i % 2) * 0.05, 1.5 - i * 0.07, ZB + 0.06, { parent: g, seg: 7 })
  // метла в углу у ступенек (отдельно: утром Тихон «взял метлу и направился на улицу»)
  const broom = k.group(-0.42, 0, ZB + 0.11)
  broomBody(k, broom)
  // полочка под окошками: жестянки, бутылка, коробка махорки
  const shelfY = 1.18
  k.box(1.9, 0.03, 0.2, k.mat('#6a5440', { rough: 0.9 }), (WINS[0] + WINS[1]) / 2, shelfY, ZB + 0.1, { parent: g })
  const tinM = k.mat('#8a8c88', { rough: 0.4, metal: 0.5 })
  for (let i = 0; i < 4; i++) k.cyl(0.04, 0.04, 0.09 + (i % 2) * 0.04, tinM, WINS[0] - 0.5 + i * 0.22, shelfY + 0.03, ZB + 0.1, { parent: g, seg: 10 })
  k.cyl(0.03, 0.03, 0.2, k.mat('#3a4a3a', { rough: 0.2, metal: 0.2 }), WINS[1] + 0.3, shelfY + 0.03, ZB + 0.1, { parent: g, seg: 10 })
  k.box(0.12, 0.08, 0.07, k.mat('#a8331f', { rough: 0.8 }), WINS[1], shelfY + 0.03, ZB + 0.1, { parent: g })
  k.bake(g)
  return broom
}

/** Метла: черенок и веник; низ — в начале координат группы. */
function broomBody(k: Kit, g: THREE.Group): void {
  k.cyl(0.016, 0.016, 1.3, k.mat('#8a6a46', { rough: 0.8 }), 0, 0.32, -0.01, { parent: g, rz: -9 })
  k.cyl(0.03, 0.12, 0.42, k.mat('#6a5a3a', { rough: 1 }), 0, 0, 0.01, { parent: g, seg: 8 })
}

/** Штиблеты Остапа на полу у скамейки: лак и замшевый верх апельсинного цвета. */
function shoes(k: Kit): THREE.Group {
  const g = k.group(BENCH.x + 0.5, 0, BENCH.z0 + 0.12)
  const lac = k.mat('#1c1816', { rough: 0.15, metal: 0.1 })
  const suede = k.mat('#d27a2a', { rough: 0.95 })
  for (const [dx, dz, ry] of [
    [0, 0, 18],
    [0.17, 0.08, -10],
  ] as const) {
    const s = k.group(dx, 0, dz, { parent: g, ry })
    k.box(0.1, 0.05, 0.26, lac, 0, 0, 0.0, { parent: s })
    k.ball(0.05, lac, 0, 0.03, 0.12, { parent: s, scale: [1, 0.6, 1.2], seg: 10 })
    k.box(0.095, 0.1, 0.13, suede, 0, 0.05, -0.05, { parent: s })
    k.cyl(0.045, 0.045, 0.02, k.mat('#2a1e16', { rough: 1 }), 0, 0.15, -0.05, { parent: s, seg: 10 })
  }
  return g
}

/** Задумки Остапа и медаль Тихона: висят над серединой комнаты в тёплом сиянии. */
function dreams(k: Kit): { wives: THREE.Group; picture: THREE.Group; medal: THREE.Group; halo: THREE.Sprite } {
  const [dx, dy, dz] = DREAM
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDisc('#ffe4a8', 'dv-halo'), transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }))
  halo.position.set(dx, dy, dz - 0.2)
  halo.scale.set(1.8, 1.4, 1)
  k.root.add(halo)
  // чемодан многоженца: открыт, в нём «захваченные у дежурной жены ценные вещи»; рядом — серый в яблоках костюм
  const wives = k.group(dx, dy, dz)
  const leather = k.mat('#6a4428', { rough: 0.5 })
  const brass = k.mat('#c9a24a', { rough: 0.3, metal: 0.85 })
  const case_ = k.group(-0.42, -0.2, 0, { parent: wives, ry: 18 })
  k.box(0.56, 0.16, 0.36, leather, 0, 0, 0, { parent: case_ })
  const lid = k.group(0, 0.16, -0.18, { parent: case_, rx: -70 })
  k.box(0.56, 0.05, 0.36, leather, 0, 0, 0.18, { parent: lid })
  for (const s of [-1, 1]) k.box(0.04, 0.17, 0.37, k.mat('#3a2614', { rough: 0.6 }), s * 0.15, 0, 0, { parent: case_ })
  for (const [x, z] of [
    [-0.27, -0.17],
    [0.27, -0.17],
    [-0.27, 0.17],
    [0.27, 0.17],
  ] as const)
    k.box(0.04, 0.04, 0.04, brass, x, 0.12, z, { parent: case_ })
  // жемчуг, часы, серебряные ложки
  for (let i = 0; i < 9; i++) k.ball(0.012, k.mat('#f0ece2', { rough: 0.2 }), -0.15 + i * 0.03, 0.17, 0.02 + Math.sin(i) * 0.04, { parent: case_, seg: 6 })
  k.cyl(0.035, 0.035, 0.012, brass, 0.12, 0.165, 0.05, { parent: case_, seg: 12 })
  for (let i = 0; i < 3; i++) k.box(0.13, 0.008, 0.02, k.mat('#c8ccd0', { rough: 0.2, metal: 0.9 }), 0.12, 0.17, -0.08 + i * 0.03, { parent: case_, ry: 30 })
  // костюм на плечиках
  const suit = k.group(0.36, 0.25, -0.05, { parent: wives, rz: -6 })
  const dap = k.tex(dappleTex(), [0.3, 0.3], { rough: 0.9 })
  k.lathe(
    [
      [0.001, 0.02],
      [0.17, 0.0],
      [0.2, -0.05],
      [0.16, -0.25],
      [0.15, -0.5],
      [0.001, -0.5],
    ],
    dap,
    0,
    0,
    0,
    { parent: suit },
  ).scale.set(1, 1, 0.35)
  for (const s of [-1, 1]) k.cyl(0.045, 0.04, 0.42, dap, s * 0.2, -0.47, 0, { parent: suit, rz: s * 6, seg: 8 })
  k.box(0.44, 0.02, 0.02, k.mat('#6a4a2a', { rough: 0.7 }), 0, 0.02, 0, { parent: suit })
  rod(k, [0, 0.02, 0], [0, 0.1, 0], 0.004, brass, suit, 4)
  wives.visible = false
  // картина на мольберте
  const picture = k.group(dx, dy - 0.15, dz)
  const gilt = k.mat('#c9a24a', { rough: 0.35, metal: 0.75 })
  k.box(0.86, 0.56, 0.04, gilt, 0, 0, 0, { parent: picture })
  k.plane(0.76, 0.46, k.mat('#ffffff', { map: paintingTex(), rough: 0.9 }), 0, 0.28, 0.022, { parent: picture })
  k.plane(0.5, 0.06, k.mat('#ffffff', { map: titleTex(), rough: 0.5, metal: 0.3 }), 0, -0.05, 0.022, { parent: picture })
  for (const s of [-1, 1]) rod(k, [s * 0.3, -0.1, -0.04], [s * 0.42, -0.62, 0.12], 0.012, k.mat('#6a5038', { rough: 0.9 }), picture, 5)
  rod(k, [0, 0.55, -0.06], [0, -0.62, -0.3], 0.012, k.mat('#6a5038', { rough: 0.9 }), picture, 5)
  picture.visible = false
  // медаль «За усердие» на ленте
  const medal = k.group(dx - 0.45, dy, dz)
  const ribbon = k.group(0, 0.16, 0, { parent: medal })
  k.extrude(
    [
      [-0.05, 0.08],
      [0.05, 0.08],
      [0.05, -0.02],
      [0, -0.06],
      [-0.05, -0.02],
    ],
    0.01,
    k.mat(RED, { rough: 0.8 }),
    0,
    0,
    0.005,
    { parent: ribbon },
  )
  k.box(0.02, 0.1, 0.012, k.mat('#efe6d0', { rough: 0.8 }), 0, 0.0, 0.006, { parent: ribbon })
  k.cyl(0.07, 0.07, 0.012, k.mat('#d7a03a', { rough: 0.35, metal: 0.45 }), 0, 0, 0, { parent: medal, rx: 90, seg: 24 })
  const face = new THREE.Mesh(new THREE.CircleGeometry(0.06, 24), k.mat('#ffffff', { map: medalTex(), rough: 0.35, metal: 0.4 }))
  face.position.set(0, 0, 0.007)
  medal.add(face)
  medal.scale.setScalar(2)
  medal.visible = false
  return { wives, picture, medal, halo }
}

/** Лицо медали: «ЗА УСЕРДИЕ». */
function medalTex(): THREE.CanvasTexture {
  return canvasTex('dv-medal', 128, 128, (ctx, w) => {
    ctx.fillStyle = '#d7a03a'
    ctx.fillRect(0, 0, w, w)
    ctx.strokeStyle = '#8a6020'
    ctx.lineWidth = 4
    ctx.beginPath()
    ctx.arc(w / 2, w / 2, w / 2 - 6, 0, Math.PI * 2)
    ctx.stroke()
    fitText(ctx, 'ЗА', w / 2, w * 0.4, 26, w * 0.6, { font: SERIF, weight: 700, color: '#5a3a10' })
    fitText(ctx, 'УСЕРДИЕ', w / 2, w * 0.62, 20, w * 0.7, { font: SERIF, weight: 700, color: '#5a3a10' })
  })
}

// ───────────── снаружи: двор за задней стеной ─────────────

/** Стена дома со двора, приямок с лесенкой, навес; небо в двери. Видно с камеры out (сзади) и сквозь дверь/окошки. */
function outside(k: Kit): { sky: THREE.MeshBasicMaterial } {
  const g = k.group()
  const zo = ZB - T - 0.006
  const skinT = plaster('#ccb684', { worn: 1, key: 'sb-back' })
  // стена дома: от земли двора до карниза первого этажа, с проёмами двери и окошек
  const W = 12
  const holes: [number, number, number, number][] = [
    [DOOR.x + W / 2 - DOOR.w / 2, DOOR.y, DOOR.w, DOOR.h],
    ...WINS.map((cx) => [cx + W / 2 - WIN.w / 2, WIN.y, WIN.w, WIN.h] as [number, number, number, number]),
    // окна первого этажа особняка
    [DOOR.x + W / 2 - 0.58 + 1.0, GY + 1.5 + 0.75, 1.15, 2.1],
    [DOOR.x + W / 2 - 0.58 - 1.5, GY + 1.5 + 0.75, 1.15, 2.1],
    [DOOR.x + W / 2 - 0.58 + 3.5, GY + 1.5 + 0.75, 1.15, 2.1],
  ]
  // стена — «лицом» к двору (−Z): контур в плоскости XY, выдавлен к −Z от z
  wall(k, W, 7, k.tex(skinT, [4, 4], { rough: 0.95 }), -W / 2, 0, zo, holes, { parent: g, thick: 0.12 })
  // цоколь — в обход двери (её верх заходит в цоколь) и с проёмами окошек дворницкой: иначе изнутри
  // в двери и окошках видна его изнанка, а со двора проём закрыт
  const plinth = k.mat('#8a8272', { rough: 1 })
  const pz = zo - 0.124
  const dl = DOOR.x - DOOR.w / 2
  const dr = DOOR.x + DOOR.w / 2
  const PH = 1.5
  k.box(dl + W / 2, PH, 0.06, plinth, (dl - W / 2) / 2, GY, pz - 0.03, { parent: g })
  k.box(DOOR.w, GY + PH - (DOOR.y + DOOR.h), 0.06, plinth, DOOR.x, DOOR.y + DOOR.h, pz - 0.03, { parent: g })
  wall(k, W / 2 - dr, PH, plinth, dr, GY, pz, WINS.map((cx) => [cx - WIN.w / 2 - dr, WIN.y - GY, WIN.w, WIN.h] as [number, number, number, number]), { parent: g, thick: 0.06 })
  // приямок: дно на уровне порога, стенки кирпичные, ступени наверх
  const pit = { x0: DOOR.x - 0.6, x1: DOOR.x + 0.6, z0: zo - 0.12, z1: zo - 1.62 }
  const brick = k.mat('#7a5240', { rough: 1 })
  const stone = k.mat('#8e8676', { rough: 1 })
  k.box(1.2, 0.06, 1.5, k.mat('#2e2a26', { rough: 1 }), DOOR.x, DOOR.y - 0.06, (pit.z0 + pit.z1) / 2, { parent: g })
  for (const s of [-1, 1]) k.box(0.25, GY - DOOR.y + 0.25, 1.75, brick, DOOR.x + s * 0.725, DOOR.y - 0.05, (pit.z0 + pit.z1) / 2 - 0.12, { parent: g })
  for (let i = 0; i < 3; i++) {
    const top = DOOR.y + ((i + 1) * (GY - DOOR.y)) / 3.5
    k.box(1.2, top - DOOR.y + 0.06, 0.3, stone, DOOR.x, DOOR.y - 0.06, pit.z0 - 0.75 - i * 0.3, { parent: g })
  }
  // земля двора — в обход приямка
  const gm = k.texN(marketTex(), 3, 3, { rough: 1 })
  k.box(16, 0.3, 14, gm, 0, GY - 0.3, zo - 0.14 - 7 - 1.62 - 0.12 + 0.12, { parent: g })
  for (const s of [-1, 1]) k.box(7.3, 0.3, 1.62, gm, DOOR.x + s * (0.85 + 3.65), GY - 0.3, zo - 0.12 - 0.81, { parent: g })
  // навес над приямком
  k.box(1.9, 0.05, 2.0, k.texN(roofTin('#4a4c48'), 1, 1, { rough: 0.7, metal: 0.3 }), DOOR.x, GY + 0.95, zo - 0.95, { parent: g, rx: -9 })
  for (const s of [-1, 1]) rod(k, [DOOR.x + s * 0.8, GY + 0.95, zo - 0.1], [DOOR.x + s * 0.8, GY + 0.35, zo - 0.1], 0.02, k.mat('#24221f', { rough: 0.5, metal: 0.5 }), g, 5)
  // ручка звонка у двери снаружи
  rod(k, [DOOR.x - 0.52, GY - 0.15, zo - 0.08], [DOOR.x - 0.52, GY + 0.2, zo - 0.08], 0.008, k.mat('#3a2a20', { rough: 0.6, metal: 0.5 }), g, 4)
  k.ball(0.03, k.mat('#3a2a20', { rough: 0.6, metal: 0.5 }), DOOR.x - 0.52, GY - 0.17, zo - 0.08, { parent: g })
  // поленница и бочка во дворе
  for (let i = 0; i < 4; i++) k.cyl(0.07, 0.07, 1.5, k.mat('#7a6246', { rough: 1 }), DOOR.x + 2.6, GY + 0.07 + i * 0.14, zo - 2.6, { parent: g, rz: 90, seg: 6 })
  k.bake(g)
  // небо и двор в дверном проёме и окошках (для взгляда изнутри)
  const sky = new THREE.MeshBasicMaterial({ color: '#4a5a6c', fog: false })
  k.plane(14, 12, sky, 0, 4, zo - 12)
  return { sky }
}

// ───────────── глава VI: вещи вечера и ночи ─────────────

/** Длинный список драгоценностей, переписанный рукой Ипполита Матвеевича. */
function listTex(): THREE.CanvasTexture {
  return canvasTex('dv-list', 192, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#efe6cf'
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 5, 0.15, 0.2)
    const ink = '#22263a'
    const lines = ['Три нитки жемчуга', 'Кулон брильянтовый', 'Кольца', 'Подвески', 'Браслеты-змеи', 'Фермуар', 'Колье жемчужное', 'Диадема']
    lines.forEach((s, i) => fitText(ctx, `${i + 1}. ${s}`, w / 2, 42 + i * 56, 18, w - 26, { font: SERIF, italic: true, weight: 600, color: ink }))
  })
}

/** Открытка «Днепрострой»: плотина поперёк реки. */
function dneproTex(): THREE.CanvasTexture {
  return canvasTex('dv-dnepro', 160, 112, (ctx, w, h) => {
    ctx.fillStyle = '#e8dcc0'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#8aa0a8'
    ctx.fillRect(6, 50, w - 12, 40)
    ctx.fillStyle = '#5a5248'
    ctx.fillRect(6, 44, w - 12, 12)
    for (let i = 0; i < 9; i++) ctx.fillRect(12 + i * 16, 38, 8, 22)
    fitText(ctx, 'ДНЕПРОСТРОЙ', w / 2, 22, 18, w - 16, { font: SERIF, weight: 700, color: '#8a1e14' })
    fitText(ctx, 'вид на плотину', w / 2, 100, 11, w - 16, { font: SERIF, italic: true, weight: 600, color: '#2a2420' })
  })
}

/** Подпись-табличка в видении (кличка рысака и т. п.). */
function plaqueTex(key: string, text: string): THREE.CanvasTexture {
  return canvasTex(`dv-plaque:${key}`, 256, 64, (ctx, w, h) => {
    ctx.fillStyle = '#efe4c8'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = '#6a4a22'
    ctx.lineWidth = 4
    ctx.strokeRect(3, 3, w - 6, h - 6)
    fitText(ctx, text, w / 2, h / 2, 34, w - 20, { font: SERIF, weight: 700, color: '#2a1e10' })
  })
}

interface Night {
  hat: THREE.Group
  clothes: THREE.Group
  ojacket: THREE.Group
  bboots: THREE.Group
  listTable: THREE.Group
  listHand: THREE.Mesh
  gems: Jewels
  gemsHalo: THREE.Sprite
  smoke: THREE.Sprite[]
  smokeGlints: THREE.Sprite[]
  corners: THREE.Sprite[]
  pearls: THREE.InstancedMesh
  chair: THREE.Group
  fire: THREE.Sprite[]
  sparks: THREE.Sprite[]
  rainbow: THREE.Sprite[]
}

/** Вещи главы VI: шляпа, список, видение драгоценностей, брильянтовый мираж, гостиный стул, одежда на ночь. */
function night(k: Kit): Night {
  // «пятнистая касторовая шляпа» — снята и положена на лавку
  const hat = feltHat(k)
  hat.position.set(BENCH.x + 0.02, BENCH.h + 0.003, 0.22)
  hat.rotation.set(0, 0.6, 0.05)
  k.root.add(hat)
  hat.visible = false
  // одежда, сложенная на ночь: пальто и пиджачок — на табурете, пиджак Остапа и шарф — на изножье кровати
  const clothes = k.group()
  const fold = (w: number, hgt: number, d: number, m: THREE.Material, x: number, y: number, z: number, ry = 0) => soft(k, w, hgt, d, 0.02, m, 0, 0, 0, k.group(x, y, z, { parent: clothes, ry }))
  fold(0.36, 0.07, 0.3, k.mat('#4a4540', { rough: 1 }), STOOL[0], 0.485, STOOL[1], 8)
  fold(0.32, 0.05, 0.26, k.mat('#5d587a', { rough: 0.6 }), STOOL[0] + 0.01, 0.555, STOOL[1] + 0.01, -6)
  fold(0.24, 0.025, 0.2, k.tex(lunarTex(), [0.12, 0.12], { rough: 0.7 }), STOOL[0] - 0.01, 0.605, STOOL[1], 14)
  clothes.visible = false
  const ojacket = k.group()
  const jacket = k.box(0.62, 0.34, 0.04, k.mat('#4d6a3a', { rough: 0.9 }), (BED.x0 + BED.x1) / 2, BED.h - 0.3, BED.z1 + 0.035, { parent: ojacket })
  jacket.rotation.x = 0.08
  k.box(0.07, 0.42, 0.03, k.mat('#8a7656', { rough: 1 }), BED.x0 + 0.1, BED.h - 0.25, BED.z1 + 0.06, { parent: ojacket })
  ojacket.visible = false
  // баронские сапоги у кровати — «короткие мягкие сапоги с узкими квадратными носами»
  const bboots = k.group(BED.x0 - 0.16, 0, -0.86)
  const leather = k.mat('#2f241d', { rough: 0.6 })
  for (const [dz, ry] of [
    [0, 8],
    [0.16, -6],
  ] as const) {
    const b = k.group(0, 0, dz, { parent: bboots, ry: ry - 90 })
    k.box(0.09, 0.05, 0.25, leather, 0, 0, 0.02, { parent: b })
    k.cyl(0.045, 0.048, 0.2, leather, 0, 0.04, -0.06, { parent: b, seg: 10 })
    k.box(0.085, 0.03, 0.05, leather, 0, 0.012, 0.14, { parent: b })
  }
  bboots.visible = false
  // длинный список драгоценностей: на столе — перед читающими (текст — к ним), и в руке у Остапа
  const lm = k.mat('#ffffff', { map: listTex(), rough: 0.9, side: THREE.DoubleSide })
  const listTable = k.group(TABLE.x - 0.26, TABLE.h + 0.012, TABLE.z - 0.04, { ry: -90 + 8 })
  k.plane(0.16, 0.43, lm, 0, 0, 0, { parent: listTable, rx: -90 })
  listTable.visible = false
  const listHand = new THREE.Mesh(new THREE.PlaneGeometry(0.15, 0.4), lm)
  listHand.geometry.translate(0, -0.16, 0)
  listHand.visible = false
  // видение: драгоценности тещи над столом
  const gems = jewels(k, VISION[0], VISION[1], VISION[2])
  gems.group.rotation.y = 0.2
  gems.group.scale.setScalar(0.82)
  for (const it of gems.items) it.visible = false
  const gemsHalo = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDisc('#ffe4a8', 'dv-halo'), transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }))
  gemsHalo.position.set(VISION[0], VISION[1] + 0.05, VISION[2] - 0.25)
  gemsHalo.scale.set(1.5, 1.2, 1)
  k.root.add(gemsHalo)
  // брильянтовый дым под сводом
  const smokeTex = softDisc('#dfe8ff', 'dv-smoke')
  const smoke: THREE.Sprite[] = []
  const smokeGlints: THREE.Sprite[] = []
  for (let i = 0; i < 12; i++) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: smokeTex, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }))
    s.position.set(-2.1 + (i % 6) * 0.84 + (i > 5 ? 0.4 : 0), 2.0 + (i % 3) * 0.12, -1.4 + (i > 5 ? 1.0 : 0) + (i % 2) * 0.3)
    s.scale.setScalar(0.9 + (i % 4) * 0.25)
    s.userData = { x: s.position.x, y: s.position.y, ph: i * 1.7 }
    k.root.add(s)
    smoke.push(s)
  }
  for (let i = 0; i < 16; i++) {
    const g = glintSprite(k.root, -2.2 + ((i * 0.618) % 1) * 4.4, 1.95 + ((i * 0.37) % 1) * 0.45, -1.6 + ((i * 0.77) % 1) * 1.9, 0.09)
    g.userData = { ph: i * 2.3 }
    smokeGlints.push(g)
  }
  // «по темным углам … вспыхивал и дрожал изумрудный весенний свет»
  const greenTex = softDisc('#3cdc7a', 'dv-emerald')
  const corners: THREE.Sprite[] = []
  for (const [x, y, z, s] of [
    [-2.45, 0.35, -2.05, 1.3],
    [2.45, 0.45, -2.05, 1.2],
    [-2.5, 1.55, 0.55, 1.1],
    [2.5, 1.4, 0.7, 1.0],
    [-0.62, 1.9, -2.12, 0.9],
    [0.95, 0.2, 0.75, 1.0],
  ] as const) {
    const s0 = new THREE.Sprite(new THREE.SpriteMaterial({ map: greenTex, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }))
    s0.position.set(x, y, z)
    s0.scale.setScalar(s)
    k.root.add(s0)
    corners.push(s0)
  }
  // «Жемчужные бусы катились по столу и прыгали по полу»
  const pearls = new THREE.InstancedMesh(new THREE.SphereGeometry(0.014, 8, 6), k.mat('#f3eee2', { rough: 0.22, metal: 0.12 }), 34)
  pearls.castShadow = false
  pearls.visible = false
  k.root.add(pearls)
  // гостиный стул в видении; «сгорел в печках» — языки огня
  const chair = k.group(VISION[0], VISION[1] - 0.3, VISION[2])
  gambsChair(k, 0, 0, 24, { parent: chair })
  chair.scale.setScalar(0.62)
  chair.visible = false
  const fireTex = softDisc('#ff8a3a', 'dv-fire')
  const fire: THREE.Sprite[] = []
  for (let i = 0; i < 7; i++) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: fireTex, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }))
    s.userData = { dx: ((i * 0.618) % 1) * 0.5 - 0.25, ph: i * 1.3 }
    k.root.add(s)
    fire.push(s)
  }
  // искры из усов (fx sparks) и радуга «солнечного спектра» (fx spectrum) — ставятся на кукле в момент эффекта
  const sparkTex = softDisc('#cfe4ff', 'dv-spark')
  const sparks = Array.from({ length: 9 }, () => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: sparkTex, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }))
    s.scale.setScalar(0.04)
    k.root.add(s)
    return s
  })
  const rainbow = ['#ff4a3a', '#ffa83a', '#ffe23a', '#5ad84a', '#3aa8ff', '#6a5aff', '#c25aff'].map((c, i) => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDisc(c, `dv-rb${i}`), transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }))
    s.scale.setScalar(0.12)
    k.root.add(s)
    return s
  })
  return { hat, clothes, ojacket, bboots, listTable, listHand, gems, gemsHalo, smoke, smokeGlints, corners, pearls, chair, fire, sparks, rainbow }
}

// ───────────── сны (гл. VI) и рассказ Остапа (гл. VII) ─────────────

const HORSE: BeastLook = { kind: 'horse', coat: '#a88e6c', mane: '#3a2a1e' }

interface Dreams6 {
  ipp: THREE.Group
  ostap: THREE.Group
  tikhon: THREE.Group
  halos: Record<string, THREE.Sprite>
  microbes: THREE.Mesh[]
  horse: Beast
  horseG: THREE.Group
  story: THREE.Group
  racers: { b: Beast; g: THREE.Group; tint: THREE.MeshStandardMaterial; phase: number }[]
}

/** Бугристый микроб с ресничками. */
function microbe(k: Kit, parent: THREE.Object3D, r: number, m: THREE.Material, x: number, y: number, z: number): THREE.Mesh {
  const g = new THREE.IcosahedronGeometry(r, 1)
  const pos = g.attributes.position
  for (let i = 0; i < pos.count; i++) {
    const v = new THREE.Vector3().fromBufferAttribute(pos, i)
    v.multiplyScalar(1 + 0.18 * Math.sin(v.x * 90) * Math.sin(v.y * 70 + 1) * Math.sin(v.z * 80 + 2))
    pos.setXYZ(i, v.x, v.y, v.z)
  }
  g.computeVertexNormals()
  const mesh = new THREE.Mesh(g, m)
  mesh.scale.set(1.3, 0.85, 1)
  mesh.position.set(x, y, z)
  parent.add(mesh)
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2
    const pts: V3[] = [
      [Math.cos(a) * r, Math.sin(a) * r * 0.8, 0],
      [Math.cos(a) * r * 1.7, Math.sin(a) * r * 1.4 + 0.01, 0.01],
      [Math.cos(a + 0.3) * r * 2.2, Math.sin(a + 0.3) * r * 1.8, 0],
    ]
    k.tube(pts, 0.0035, m, { parent: mesh, seg: 6, cast: false })
  }
  return mesh
}

/** Бархатная толстовка на плечиках. */
function tolstovka(k: Kit, parent: THREE.Object3D, color: string, x: number, y: number, z: number): void {
  const g = k.group(x, y, z, { parent })
  const m = k.mat(color, { rough: 1 })
  k.lathe(
    [
      [0.001, 0.02],
      [0.13, 0.0],
      [0.15, -0.04],
      [0.12, -0.2],
      [0.13, -0.36],
      [0.001, -0.36],
    ],
    m,
    0,
    0,
    0,
    { parent: g },
  ).scale.set(1, 1, 0.4)
  for (const s of [-1, 1]) k.cyl(0.035, 0.03, 0.3, m, s * 0.16, -0.32, 0, { parent: g, rz: s * 8, seg: 8 })
  k.box(0.32, 0.016, 0.016, k.mat('#6a4a2a', { rough: 0.7 }), 0, 0.012, 0, { parent: g })
  rod(k, [0, 0.02, 0], [0, 0.08, 0], 0.003, k.mat('#c9a24a', { rough: 0.3, metal: 0.85 }), g, 4)
}

function dreams6(k: Kit): Dreams6 {
  const S = 0.42
  // ── сон Ипполита Матвеевича: «микробы, угрозыск, бархатные толстовки и … Безенчук в смокинге, но небритый» ──
  const ipp = k.group(...DREAM_BED)
  const germ = k.mat('#5aa040', { rough: 0.6 })
  const microbes = [
    [-0.42, 0.28, -0.05, 0.05],
    [-0.12, 0.38, 0.02, 0.04],
    [0.18, 0.32, -0.08, 0.055],
    [0.44, 0.22, 0.0, 0.045],
    [0.02, 0.12, 0.08, 0.035],
  ].map(([x, y, z, r]) => microbe(k, ipp, r, germ, x, y, z))
  const agent = doll(k, AGENT, -0.34, 0, { turn: 22, armL: ARMS.back, armR: ARMS.back }, { parent: ipp })
  agent.root.position.y = -0.46
  agent.root.scale.setScalar(S)
  tolstovka(k, ipp, '#3a2a48', -0.02, 0.05, -0.14)
  tolstovka(k, ipp, '#2a3a40', 0.14, 0.0, -0.2)
  const bez = doll(k, BEZ_SMOKING, 0.34, 0.05, { turn: -18, armL: ARMS.down, armR: [30, 10, 40, 0] }, { parent: ipp })
  bez.root.position.y = -0.46
  bez.root.scale.setScalar(S)
  ipp.visible = false
  // ── сон Остапа: «вулкан Фудзияму, заведующего Маслотрестом и Тараса Бульбу, продающего открытки» ──
  const ostap = k.group(...DREAM_BED)
  const fuji = k.lathe(
    [
      [0.001, 0.36],
      [0.06, 0.35],
      [0.16, 0.22],
      [0.3, 0.06],
      [0.38, 0],
      [0.001, 0],
    ],
    k.mat('#5a6070', { rough: 1 }),
    0,
    -0.46,
    -0.3,
    { parent: ostap },
  )
  fuji.castShadow = false
  k.lathe(
    [
      [0.001, 0.362],
      [0.062, 0.352],
      [0.12, 0.27],
      [0.08, 0.255],
      [0.001, 0.26],
    ],
    k.mat('#f4f2ec', { rough: 0.9 }),
    0,
    -0.46,
    -0.3,
    { parent: ostap, cast: false },
  )
  const sun = new THREE.Mesh(new THREE.CircleGeometry(0.11, 24), k.glow(RED))
  sun.position.set(0.18, 0.06, -0.52)
  ostap.add(sun)
  const maslo = doll(k, MASLOTREST, -0.36, 0.05, { turn: 20, armL: [50, -10, 70, -30], armR: ARMS.down }, { parent: ostap })
  maslo.root.position.y = -0.46
  maslo.root.scale.setScalar(S)
  const butter = inHand(k, maslo, 'L', 0, -0.08, 0.06)
  k.box(0.16, 0.08, 0.1, k.mat('#f0d070', { rough: 0.7 }), 0, 0, 0, { parent: butter })
  const taras = doll(k, TARAS, 0.36, 0.08, { turn: -24, armR: [60, -14, 60, -30], armL: [40, 10, 40, -10] }, { parent: ostap })
  taras.root.position.y = -0.46
  taras.root.scale.setScalar(S)
  const cards = inHand(k, taras, 'R', 0, -0.1, 0.06, [0, 0, 0])
  const cm = k.mat('#ffffff', { map: dneproTex(), rough: 0.8, side: THREE.DoubleSide })
  for (let i = 0; i < 4; i++) k.plane(0.16, 0.11, cm, (i - 1.5) * 0.04, 0.02 + Math.abs(i - 1.5) * -0.01, i * 0.004, { parent: cards, rz: (i - 1.5) * 14 })
  // большая открытка — рядом, на виду
  k.plane(0.3, 0.21, cm, 0.02, -0.2, 0.12, { parent: ostap, rz: -4 })
  ostap.visible = false
  // ── сон дворника: «из конюшни ушла лошадь» ──
  const tikhon = k.group(...VISION)
  const stable = k.group(-0.32, -0.42, -0.08, { parent: tikhon })
  k.box(0.56, 0.5, 0.06, k.tex(planks('#8e7254', { dir: 'v', n: 6, worn: 1, key: 'dv-stable' }), [0.56, 0.5], { rough: 1 }), 0, 0, 0, { parent: stable })
  k.box(0.24, 0.34, 0.07, k.mat('#141210', { rough: 1 }), 0.05, 0, 0.004, { parent: stable })
  k.extrude(
    [
      [-0.32, 0.5],
      [0.32, 0.5],
      [0, 0.68],
    ],
    0.08,
    k.mat('#4a3a2c', { rough: 1 }),
    0,
    0,
    0.04,
    { parent: stable },
  )
  // распахнутая створка
  k.box(0.12, 0.33, 0.02, k.mat('#5a4430', { rough: 1 }), 0.22, 0.005, 0.12, { parent: stable, ry: 50 })
  const horseG = k.group(0, -0.42, 0.05, { parent: tikhon })
  horseG.scale.setScalar(0.3)
  const horse = beast(k, HORSE, 0, 0, { parent: horseG })
  horse.root.rotation.y = Math.PI
  tikhon.visible = false
  // ── рассказ Остапа: дерби — «Маклер» и «Мак-Магон» ──
  const story = k.group(...STORY)
  const turf = new THREE.Mesh(new THREE.CircleGeometry(0.56, 40), k.mat('#6a7a4a', { rough: 1 }))
  turf.rotation.x = -Math.PI / 2
  turf.scale.set(1, 0.55, 1)
  turf.position.y = -0.3
  story.add(turf)
  const rail = new THREE.Mesh(new THREE.TorusGeometry(0.58, 0.008, 5, 48), k.mat('#efe8d8', { rough: 0.8 }))
  rail.rotation.x = Math.PI / 2
  rail.scale.set(1, 0.55, 1)
  rail.position.y = -0.24
  story.add(rail)
  const racers: Dreams6['racers'] = []
  for (const [i, name, color] of [
    [0, '«МАКЛЕР»', '#5a4636'],
    [1, '«МАК-МАГОН»', '#b8b0a2'],
  ] as const) {
    const g = k.group(0, -0.3, 0, { parent: story })
    const hg = k.group(0, 0, 0, { parent: g })
    hg.scale.setScalar(0.24)
    const b = beast(k, HORSE, 0, 0, { parent: hg })
    b.walk = 1
    // свой тон масти: материал куклы-лошадки — двойник с оттенком
    const base = dollMaterial()
    const tint = base.clone()
    tint.onBeforeCompile = base.onBeforeCompile
    tint.customProgramCacheKey = base.customProgramCacheKey
    tint.color.set(color)
    b.root.traverse((o) => {
      if (o instanceof THREE.Mesh && o.material === base) o.material = tint
    })
    const plaque = new THREE.Sprite(new THREE.SpriteMaterial({ map: plaqueTex(`r${i}`, name), transparent: true, depthWrite: false, fog: false }))
    plaque.scale.set(0.24, 0.06, 1)
    plaque.position.set(0, 0.52, 0)
    g.add(plaque)
    racers.push({ b, g, tint, phase: i * 0.5 })
  }
  story.visible = false
  // ореолы снов: «сны черные» — тёмный дым; у Остапа и рассказа — тёплый, у дворника — бледный
  const halo = (pos: V3, color: string, key: string, add: boolean, sx: number, sy: number) => {
    const s = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: softDisc(color, key), transparent: true, opacity: 0, depthWrite: false, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending, fog: false }),
    )
    s.position.set(pos[0], pos[1], pos[2] - 0.35)
    s.scale.set(sx, sy, 1)
    k.root.add(s)
    return s
  }
  const halos = {
    ipp6: halo(DREAM_BED, '#120e18', 'dv-halo-black', false, 1.9, 1.5),
    ostap6: halo(DREAM_BED, '#ffe0a0', 'dv-halo', true, 1.8, 1.4),
    tikhon6: halo(VISION, '#c8d8ff', 'dv-halo-pale', true, 1.5, 1.2),
    story: halo(STORY, '#ffe0a0', 'dv-halo', true, 1.7, 1.2),
  }
  return { ipp, ostap, tikhon, halos, microbes, horse, horseG, story, racers }
}

/** Клочья на полу (гл. VII): отхваченные усы и состриженные седины в краске — копиями одной сетки. */
function floorHair(k: Kit): { tufts: THREE.Group; clip: THREE.InstancedMesh } {
  const spectrum = k.mat('#7b4fb8', { rough: 1 })
  const tufts = k.group(STOOL[0] - 0.32, 0.02, STOOL[1] + 0.2)
  for (const [x, z, ry] of [
    [-0.07, 0.0, 20],
    [0.08, 0.04, -30],
  ] as const) {
    const t = k.ball(0.03, spectrum, x, 0, z, { parent: tufts, scale: [1.6, 0.35, 0.7], seg: 8 })
    t.rotation.y = ry * D2R
  }
  tufts.visible = false
  const clip = new THREE.InstancedMesh(new THREE.SphereGeometry(0.02, 6, 4), spectrum, 42)
  const mx = new THREE.Matrix4()
  const q = new THREE.Quaternion()
  for (let i = 0; i < 42; i++) {
    const a = i * 2.39996
    const r = 0.12 + ((i * 0.618) % 1) * 0.42
    q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), a)
    mx.compose(new THREE.Vector3(STOOL[0] + Math.cos(a) * r, 0.013, STOOL[1] + 0.1 + Math.sin(a) * r * 0.8), q, new THREE.Vector3(1.4 + (i % 3) * 0.3, 0.25, 0.6))
    clip.setMatrixAt(i, mx)
  }
  clip.instanceMatrix.needsUpdate = true
  clip.castShadow = false
  clip.visible = false
  k.root.add(clip)
  return { tufts, clip }
}

// ───────────── куклы ─────────────

const STAND: Pose = { legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], sit: false, lean: 0, twist: 0, bow: 0, head: [0, 0, 0] }
const O_STATES = [
  // V
  'lie', 'up', 'push', 'aside', 'lock', 'talk', 'boots', 'pace', 'stand',
  // VI
  'listen', 'stove', 'read', 'price', 'calm', 'terms', 'cold', 'shake', 'bow', 'greet', 'hold', 'watch', 'shirt', 'eye', 'take', 'broad', 'peek', 'bed',
  // VII
  'eyes', 'laugh', 'grip', 'serious', 'flacon', 'label', 'ask', 'shout', 'tell', 'door7', 'naiad', 'dye', 'joke', 'threat', 'scissors', 'shave', 'done', 'march', 'parade',
]
const T_STATES = ['sit', 'door', 'back', 'push', 'out', 'drunk', 'held', 'song', 'dive', 'gira', 'knee', 'sleep', 'wake', 'stare', 'broom', 'in7', 'cross', 'talk7', 'ruble', 'out7']
const I_STATES = [
  // V
  'step', 'in', 'go', 'sit',
  // VI
  'hat', 'comb', 'tell', 'read', 'look', 'price', 'rise', 'grey', 'cry', 'gloom', 'deal', 'shake', 'proud', 'wait', 'lost', 'undress', 'give', 'want', 'note', 'boots', 'bed',
  // VII
  'wake', 'wash', 'towel', 'mirror', 'mirrorR', 'butt', 'groan', 'plead', 'push', 'sad', 'down', 'ask', 'stool', 'curse', 'refuse', 'shake7', 'glass', 'nohome',
]
/** Высота ступени под точкой (x, z): у двери — площадка и две ступени, снаружи — дно приямка. */
function floorAt(x: number, z: number): number {
  if (Math.abs(x - DOOR.x) < STEP_W / 2 + 0.05) {
    if (z < ZB - 0.05) return DOOR.y
    if (z < ZB + 0.42) return DOOR.y
    if (z < ZB + 0.72) return DOOR.y * (2 / 3)
    if (z < ZB + 1.02) return DOOR.y / 3
  }
  return 0
}

/** Чёрный «центр каре» на зелёной голове: «черный цвет еще господствовал в центре каре, но по краям был обсажен тою же травянистой каймой». */
function crownOn(k: Kit, d: Doll, look: DollLook): void {
  const s = look.h / 1.75
  const m = new THREE.Mesh(new THREE.SphereGeometry(0.07 * s, 14, 8), k.mat('#16201a', { rough: 0.9 }))
  m.scale.set(1, 0.3, 1)
  m.position.set(0, 0.149 * s, -0.008 * s)
  m.castShadow = false
  d.head.add(m)
}

interface Props {
  door: THREE.Group
  shoes: THREE.Group
  dream: ReturnType<typeof dreams>
  night: Night
  dreams6: Dreams6
  hair: ReturnType<typeof floorHair>
  quilt: { flat: THREE.Mesh; up: THREE.Mesh; upO: THREE.Mesh }
  towel: THREE.Group
  broom: THREE.Group
  weight: THREE.Group
}

/** Состояние кукол для служебного (света, эффектов): кто сейчас на сцене и в какой позе. */
interface Cast67 {
  ostap: () => Doll
  ipp: () => Doll
  tikhon: Doll
}

function people(k: Kit, views: Record<string, View3D>, P: Props): Cast67 {
  // ── куклы: Остап (босой, в пиджаке, в ковбойке, в голубом жилете), Тихон, Ипполит Матвеевич во всех видах ──
  const oLooks: Record<string, DollLook> = { bare: OSTAP_BARE, '': OSTAP, cowboy: OSTAP_COWBOY, vest: OSTAP_VEST }
  const ostaps: Record<string, Doll> = {}
  for (const [key, look] of Object.entries(oLooks)) {
    const d = doll(k, look, 0, 0, { ...STAND })
    d.root.visible = false
    k.talker('ostap', d)
    ostaps[key] = d
  }
  const iLooks: Record<string, DollLook> = {
    '': IPPOLIT_DYED_COAT,
    coat: IPP_COAT_BARE,
    shirt: IPP_SHIRT,
    linen: IPP_LINEN,
    glinen: IPP_LINEN_GREEN,
    gjacket: IPPOLIT_GREEN,
    gshirt: IPP_SHIRT_GREEN,
    spectrum: IPP_SHIRT_SPECTRUM,
    cut: IPP_SHIRT_CUT,
    bald: IPP_SHIRT_BALD,
    bjacket: IPPOLIT_BALD,
  }
  const ipps: Record<string, Doll> = {}
  for (const [key, look] of Object.entries(iLooks)) {
    const d = doll(k, look, DOOR.x, ZB - 0.85, { ...STAND, turn: 0 })
    d.root.visible = false
    k.talker('ipp', d)
    ipps[key] = d
  }
  const tikhon = doll(k, TIKHON, STOOL[0], STOOL[1], { sit: true, seat: 0.48 })
  tikhon.root.visible = false
  k.talker('tikhon', tikhon)
  let ostap: Doll = ostaps.bare
  let ipp: Doll = ipps['']
  // накладки: жилеты, простыня цирюльника, чёрный центр каре
  const blueM = k.mat('#5f9fe8', { rough: 1, side: THREE.DoubleSide })
  const lunarM = k.texN(lunarTex(), 4, 1.4, { rough: 0.7, side: THREE.DoubleSide })
  const silver = k.mat('#c8ccd0', { rough: 0.3, metal: 0.8 })
  const blueOnIpp = vestOn(k, ipps.shirt, IPP_SHIRT, blueM, k.mat('#1e2a4a', { rough: 0.6 }))
  const blueOnOstap = vestOn(k, ostaps.cowboy, OSTAP_COWBOY, blueM, k.mat('#1e2a4a', { rough: 0.6 }))
  const SHIRTS = ['gshirt', 'spectrum', 'cut', 'bald']
  for (const key of SHIRTS) vestOn(k, ipps[key], iLooks[key], lunarM, silver)
  const capeM = k.mat('#efeae0', { rough: 1, side: THREE.DoubleSide })
  const capes = SHIRTS.map((key) => capeOn(k, ipps[key], iLooks[key], capeM))
  for (const key of ['glinen', 'gjacket', 'gshirt']) crownOn(k, ipps[key], iLooks[key])
  // предметы в руках — один на всех: перекладываются в руку той куклы, что сейчас на сцене
  const combP = comb(k)
  const nb = notebook(k)
  const vestH = vestFolded(k, blueM)
  const towelH = towelCloth(k, true)
  const mirrorH = pocketMirror(k)
  const titanic = bottle(k, 'titanic')
  const naiad = bottle(k, 'naiad')
  const sciss = scissors(k)
  const razor = gillette(k)
  const broomH = new THREE.Group()
  broomBody(k, broomH)
  broomH.visible = false
  const held = [combP, nb.book, nb.pencil, vestH, towelH, mirrorH, titanic, naiad, sciss, razor, broomH, P.night.listHand]
  for (const h of held) k.root.add(h)
  /** Чьи это предметы: при новой позе героя его предметы возвращаются на место. */
  const oProps = [titanic, naiad, sciss, razor, P.night.listHand]
  const iProps = [combP, nb.book, nb.pencil, towelH, mirrorH]
  const tProps = [broomH]
  const drop = (o: THREE.Object3D) => {
    k.root.add(o)
    o.visible = false
  }
  // бумажный рубль в левой руке Тихона
  const ruble = inHand(k, tikhon, 'L', 0, -0.06, 0.04, [70, 0, 10])
  k.plane(0.12, 0.06, k.mat('#ffffff', { map: rubleTex(), rough: 0.9, side: THREE.DoubleSide }), 0, 0, 0, { parent: ruble })
  ruble.visible = false

  // ── виды на говорящих и на предметы в руках следуют за куклами ──
  // Движок читает вид в момент показа — а флаги ставятся в том же шаге. Поэтому после новой позы виды
  // пересчитываются сразу (кукла «досчитывается» на месте, без хода времени), а дальше — на каждом кадре.
  let sceneT = 0
  k.anim((t) => (sceneT = t))
  const settle = (d: Doll) => {
    d.update(sceneT, 0)
    d.root.updateMatrixWorld(true)
  }
  interface Track {
    view: View3D
    who: () => Doll
    w: number
    h: number
    yawMax: number
    down: number
    pitch: number
  }
  const tracks: Track[] = []
  const hp = new THREE.Vector3()
  const aimTrack = (tr: Track) => {
    const d = tr.who()
    if (!d.root.visible || d.root.rotation.x !== 0) return
    d.head.getWorldPosition(hp)
    tr.view.at = [hp.x, hp.y - tr.down, hp.z]
    tr.view.w = tr.w
    tr.view.h = tr.h
    let a = d.v.turn ?? 0
    while (a > 180) a -= 360
    while (a < -180) a += 360
    tr.view.yaw = Math.max(-tr.yawMax, Math.min(tr.yawMax, a * 0.55))
    tr.view.pitch = tr.pitch
  }
  const track = (view: View3D, who: () => Doll, o: Partial<Omit<Track, 'view' | 'who'>> = {}) => {
    const tr: Track = { view, who, w: o.w ?? 1.35, h: o.h ?? 1.0, yawMax: o.yawMax ?? 35, down: o.down ?? 0.1, pitch: o.pitch ?? 6 }
    tracks.push(tr)
    k.anim(() => aimTrack(tr))
  }
  track(views.ostap, () => ostap, { yawMax: 38 })
  track(views.tikhon, () => tikhon, { yawMax: 38, down: 0.02 })
  track(views.ipp, () => ipp, { yawMax: 30, w: 1.45, h: 1.1 })
  track(views.face, () => ipp, { yawMax: 50, w: 0.8, h: 0.62, down: 0.02 })
  track(views.crown, () => ipp, { yawMax: 20, w: 0.62, h: 0.5, pitch: 58, down: -0.06 })
  interface Follow {
    view: View3D
    obj: THREE.Object3D
    w: number
    h: number
    yaw: number
    pitch: number
    up: number
  }
  const follows: Follow[] = []
  const fp = new THREE.Vector3()
  const aimFollow = (fl: Follow) => {
    if (!fl.obj.visible || fl.obj.parent === k.root) return
    fl.obj.getWorldPosition(fp)
    fl.view.at = [fp.x, fp.y + fl.up, fp.z]
    fl.view.w = fl.w
    fl.view.h = fl.h
    fl.view.yaw = fl.yaw
    fl.view.pitch = fl.pitch
  }
  /** Вид, следующий за предметом в руке. */
  const follow = (view: View3D, obj: THREE.Object3D, w: number, h: number, yaw = 0, pitch = 8, up = 0) => {
    const fl: Follow = { view, obj, w, h, yaw, pitch, up }
    follows.push(fl)
    k.anim(() => aimFollow(fl))
  }
  follow(views.notebook, nb.book, 0.42, 0.34, 0, 10)
  follow(views.towel, towelH, 0.75, 0.62, -12, 4)
  follow(views.pmirror, mirrorH, 0.62, 0.5, 0, 4)
  follow(views.flacon, titanic, 0.42, 0.36, 0, 6, 0.07)
  follow(views.label, titanic, 0.22, 0.18, 0, 4, 0.065)
  follow(views.naiad, naiad, 0.42, 0.36, 0, 6, 0.07)

  const cue = new Cue()
  const tcue = new Cue()
  let lookUp = false
  let gira = 0
  let burnOn = false
  let mastOn = false
  let os = ''
  let ts = ''
  let is = ''
  // ── позы ──
  const lift = (d: Doll) => {
    d.root.rotation.x = 0
    d.root.position.y = floorAt(d.root.position.x, d.root.position.z)
    seatLegs(d, 0)
  }
  const standAt = (d: Doll, x: number, z: number, turn: number, p: Pose = {}) => {
    d.place(x, z, turn)
    lift(d)
    d.set({ ...STAND, armL: ARMS.down, armR: ARMS.down, ...p })
  }
  const sitAt = (d: Doll, x: number, z: number, turn: number, seat: number, p: Pose = {}, legs = 62) => {
    d.place(x, z, turn)
    d.root.rotation.x = 0
    d.root.position.y = 0
    d.set({ sit: true, seat, bow: 0, lean: 0, twist: 0, head: [0, 0, 0], armL: ARMS.lap, armR: ARMS.lap, ...p })
    seatLegs(d, legs)
  }
  const lieAt = (d: Doll, x: number, z: number, turn: number, y: number, p: Pose = {}) => {
    d.place(x, z, turn).set({ ...STAND, armL: ARMS.down, armR: ARMS.down, ...p })
    seatLegs(d, 0)
    d.root.rotation.x = -Math.PI / 2
    d.root.position.y = y
  }
  const at = (d: Doll): [number, number] => [d.root.position.x, d.root.position.z]
  /**
   * Повернуть куклу к собеседнику — после того, как все встали на места (позы входят по очереди), и снова,
   * когда собеседник перешёл. Как на сцене, вполоборота к зрителю: поворот к собеседнику чуть «развёрнут» к залу.
   */
  const aimOf = new Map<Doll, [() => Doll, number]>()
  const aim = (d: Doll, target: () => Doll, off = 0) => aimOf.set(d, [target, off])
  const applyAim = (d: Doll) => {
    const a = aimOf.get(d)
    if (!a || !d.root.visible || d.root.rotation.x !== 0) return
    const to = a[0]()
    let t = turnTo(d.root.position.x, d.root.position.z, to.root.position.x, to.root.position.z) + a[1]
    while (t > 180) t -= 360
    while (t < -180) t += 360
    d.v.turn = Math.abs(t) < 150 ? t * 0.66 : t
  }
  const lieDown = (d: Doll) => {
    // навзничь вдоль скамейки, головой к зрителю: ноги — к задней стене, голые ступни — за краем стола
    d.place(BENCH.x, BENCH.z0 + 0.07, 180).set({ ...STAND, armL: [168, 22, 128, 0], armR: [168, 22, 128, 0], head: [0, -14, 0] })
    seatLegs(d, 0)
    d.root.rotation.x = -Math.PI / 2
    d.root.position.y = BENCH.h + 0.13
  }
  /** Ходить туда-обратно, поворачиваясь к цели в каждом конце. */
  const pacing = (d: Doll, id: number, pts: [number, number][], look: () => [number, number], speed = 0.6) => {
    const loop = async (j: number): Promise<void> => {
      if (!cue.live(id)) return
      const [x, z] = pts[j % pts.length]
      await d.walkTo(x, z, speed)
      if (!cue.live(id)) return
      const [lx, lz] = look()
      await d.pose({ turn: turnTo(x, z, lx, lz) }, 0.5)
      await d.wait(1.6)
      return loop(j + 1)
    }
    void loop(1)
  }

  const enterO = (s: string) => {
    const id = cue.next()
    const d = ostap
    lift(d)
    switch (s) {
      // ── глава V ──
      case 'lie':
        lieDown(d)
        break
      case 'up':
        // «живо вскочил и низко склонился перед Ипполитом Матвеевичем»
        d.place(-0.95, -0.95, turnTo(-0.95, -0.95, DOOR.x, ZB)).set({ ...STAND, bow: 42, armR: [70, 50, 10, 0], armL: ARMS.back, head: [0, 10, 0] })
        break
      case 'push':
        // обнял дворника и выставил за дверь
        d.place(DOOR.x + 0.05, ZB + 0.58, 180).set({ ...STAND, bow: 10, armL: [80, -30, 40, 0], armR: [80, -30, 40, 0], head: [0, 4, 0] })
        break
      case 'aside':
        // выставил — и отступил к стене у ступенек: в открытую дверь виден Тихон в приямке, с рублём
        d.place(-1.85, -1.55, turnTo(-1.85, -1.55, DOOR.x, ZB - 0.6)).set({ ...STAND, armR: [40, -10, 30, 0], armL: [20, 10, 20, 0], head: [6, 0, 0] })
        break
      case 'lock':
        d.place(DOOR.x + 0.08, ZB + 0.3, 180).set({ ...STAND, bow: 6, armR: [70, -6, 40, 0], armL: [60, -10, 50, 0], head: [0, 8, 0] })
        break
      case 'talk':
        // запер дверь и встал у ступенек — между гостем и дверью; гость «среди комнаты»
        d.place(-0.75, -1.05, turnTo(-0.75, -1.05, 0.1, -0.45)).set({ ...STAND, armR: [40, -20, 90, -30], armL: [-8, 26, 96, 30], head: [0, 0, 0] })
        break
      case 'boots':
        // «надел на голые ноги апельсинные штиблеты»: сидит на скамейке, нагнулся
        d.place(BENCH.x + 0.08, 0.42, 90).set({ sit: true, seat: BENCH.h + 0.02, bow: 38, armL: [60, 6, 20, 0], armR: [60, 6, 20, 0], head: [0, 20, 0] })
        seatLegs(d, 40)
        break
      case 'pace': {
        // «прошелся по комнате и начал»
        d.place(-0.75, 0.05, 90).set({ ...STAND, armL: [-8, 26, 96, 30], armR: [40, -20, 90, -30] })
        pacing(d, id, [
          [-0.75, 0.05],
          [1.1, 0.05],
        ], () => [BENCH.x, -0.62])
        break
      }
      case 'stand':
        d.place(-0.45, -0.25, turnTo(-0.45, -0.25, BENCH.x, -0.62)).set({ ...STAND, armR: [30, -16, 80, -20], armL: [-8, 26, 96, 30], head: [0, 6, 0] })
        break
      // ── глава VI ──
      case 'listen':
        // слушает рассказ, опершись рукой о шаткий столик
        standAt(d, -1.1, -0.48, 0, { armL: [34, 24, 26, 0], armR: ARMS.back, lean: -5, head: [0, 6, 4] })
        aim(d, () => ipp)
        break
      case 'stove':
        // «несколько раз вскакивал и, обращаясь к железной печке, восторженно вскрикивал»
        standAt(d, 0.6, -1.5, -70, { armL: [150, 22, 30, 0], armR: [118, 12, 24, 0], head: [-30, -14, 0], bow: -6 })
        break
      case 'read':
        // «упираясь друг в друга головами, читали длинный список драгоценностей»
        sitAt(d, BENCH.x + 0.06, -0.66, 90, BENCH.h + 0.02, { bow: 20, lean: 3, head: [8, 18, 6], armL: [56, 4, 40, -20], armR: [56, -4, 44, -20] })
        break
      case 'price':
        // выпрямился со списком в руке
        sitAt(d, BENCH.x + 0.06, -0.66, 40, BENCH.h + 0.02, { bow: 2, head: [10, 8, 0], armR: [62, -12, 74, -30], armL: ARMS.lap })
        attach(P.night.listHand, d, 'R', [0, -0.05, 0.05], [-60, 0, 0])
        break
      case 'calm':
        // «Спокойно, спокойно. За дело берусь я»
        standAt(d, -1.4, -1.12, 0, { armL: [58, 22, 26, -50], armR: [58, -22, 26, -50], head: [0, 6, 0] })
        aim(d, () => ipp)
        break
      case 'cold':
        // «Остап был холоден»
        standAt(d, -1.42, -1.14, 0, { armL: ARMS.crossed, armR: ARMS.crossedB, head: [0, -6, 0] })
        aim(d, () => ipp)
        break
      case 'terms':
        // вырабатывает условия: стоит за столом, у ступенек, и говорит — к Ипполиту Матвеевичу на лавке
        standAt(d, -1.42, -1.12, 0, { armR: [40, -20, 90, -30], armL: [-8, 26, 96, 30], head: [0, 4, 0] })
        aim(d, () => ipp)
        break
      case 'shake':
        // «Ну, по рукам, уездный предводитель команчей!»
        standAt(d, -1.46, -1.06, -90, { armR: [72, -16, 20, 0], armL: [-8, 26, 96, 30], bow: 6 })
        break
      case 'bow':
        // извинительная речь — с поклоном
        standAt(d, -1.42, -1.0, -96, { bow: 34, armR: [70, 52, 20, 0], armL: ARMS.back, head: [0, 8, 0] })
        break
      case 'greet':
        // «А! Пролетарий умственного труда! Работник метлы!»
        standAt(d, -0.62, -0.95, turnTo(-0.62, -0.95, DOOR.x, ZB), { armR: [124, 30, 20, 0], armL: [20, 10, 30, 0], head: [0, -8, 0] })
        break
      case 'hold':
        // «осторожно поддерживал Тихона» — сзади, под мышки
        standAt(d, -0.9, -1.34, 8, { armR: [66, 14, 34, 0], armL: [66, 14, 34, 0], head: [10, 10, 0], bow: 8 })
        break
      case 'watch':
        standAt(d, 0.95, 0.28, -40, { armL: ARMS.crossed, armR: ARMS.crossedB, lean: 4, head: [-10, 0, 0] })
        break
      case 'shirt':
        // в ковбойке, пиджак снят
        standAt(d, 1.2, -0.6, -22, { armL: ARMS.down, armR: [20, 8, 40, 0], head: [6, 4, 0] })
        break
      case 'eye':
        // «Жилет прямо на продажу, — завистливо сказал Бендер»
        standAt(d, 1.18, -0.6, 0, { armR: [66, -18, 30, -20], armL: [-8, 26, 96, 30], head: [0, 8, 0] })
        aim(d, () => ipp)
        break
      case 'take':
        // «принимая от Воробьянинова теплый еще жилет»
        standAt(d, 1.22, -0.55, 0, { armR: [56, -14, 52, -20], armL: ARMS.down, bow: 4 })
        aim(d, () => ipp)
        break
      case 'broad':
        // «Учитесь жить широко!»
        standAt(d, 1.18, -0.6, 0, { armL: [96, 64, 14, 0], armR: [96, 64, 14, 0], head: [0, -8, 0] })
        aim(d, () => ipp)
        break
      case 'peek':
        // «Остап заглянул в книжечку»
        standAt(d, 1.3, -1.1, 0, { bow: 26, head: [0, 22, 0], armL: ARMS.back, armR: ARMS.back })
        aim(d, () => ipp)
        break
      case 'bed':
      case 'eyes':
        // «заснул беззвучным детским сном» — у стены, головой на подушке
        lieAt(d, SLEEP_O[0], SLEEP_O[1], 0, SLEEP_Y, { head: [-8, 0, 0] })
        break
      // ── глава VII ──
      case 'laugh':
        // сидит в постели и хохочет
        sitAt(d, SLEEP_O[0], -1.74, -6, 0.6, { armL: [40, 10, 92, -40], armR: [40, -10, 92, -40], head: [0, -16, 0] }, 84)
        break
      case 'grip':
        // «содрогался, хватался за спинку кровати, кричал: «Не могу!»»
        sitAt(d, SLEEP_O[0], -1.8, -24, 0.6, { armR: [-46, 12, 30, 0], armL: [40, 10, 92, -40], head: [16, -22, 0] }, 84)
        break
      case 'serious':
        standAt(d, 0.72, -1.5, 0, { armL: [8, 34, 112, 60], armR: [8, 34, 112, 60], head: [0, 0, 0] })
        aim(d, () => ipp)
        break
      case 'flacon':
        standAt(d, 0.72, -1.5, 0, { armR: [72, -20, 84, -40], armL: ARMS.down, head: [0, 24, 0] })
        aim(d, () => ipp, -20)
        attach(titanic, d, 'R', [0, -0.07, 0.04], [0, 0, 0])
        break
      case 'label':
        // «А вот это — маленькими буквами?»
        standAt(d, 0.85, -1.48, 0, { armR: [82, -8, 24, -10], armL: [-8, 26, 96, 30], head: [10, 8, 0] })
        aim(d, () => ipp)
        attach(titanic, d, 'R', [0, -0.07, 0.04], [0, 0, 0])
        break
      case 'ask':
        standAt(d, 0.72, -1.48, 0, { armR: [40, -20, 90, -30], armL: [-8, 26, 96, 30] })
        aim(d, () => tikhon)
        break
      case 'shout':
        // «прокричав: «Лед тронулся»»
        standAt(d, 0.72, -1.42, -12, { armL: [150, 22, 30, 0], armR: [150, 22, 30, 0], head: [0, -16, 0] })
        break
      case 'tell':
        // рассказывает про графа Друцкого, расхаживая по дворницкой
        d.place(0.15, -1.02, 90).set({ ...STAND, armL: [-8, 26, 96, 30], armR: [40, -20, 90, -30] })
        pacing(d, id, [
          [0.15, -1.02],
          [1.05, -1.02],
        ], () => at(ipp), 0.55)
        break
      case 'door7':
        // «Остап вернулся с новой микстурой»
        d.place(DOOR.x + 0.05, ZB + 0.26, 0).set({ ...STAND, armR: [54, -14, 66, -30], armL: ARMS.down, head: [0, 4, 0] })
        d.root.position.y = DOOR.y
        attach(naiad, d, 'R', [0, -0.07, 0.04])
        break
      case 'naiad':
        standAt(d, 0.98, -1.22, 0, { armR: [66, -14, 72, -30], armL: [-8, 26, 96, 30], head: [0, 6, 0] })
        aim(d, () => ipp)
        attach(naiad, d, 'R', [0, -0.07, 0.04])
        break
      case 'dye':
        // «Начался обряд перекраски»: за табуретом, льёт «Наяду» на голову
        standAt(d, 0.74, -1.42, turnTo(0.74, -1.42, STOOL[0], STOOL[1]), { bow: 14, armR: [124, -30, 80, -30], armL: [70, 14, 60, -30], head: [0, 22, 0] })
        attach(naiad, d, 'L', [0, -0.07, 0.04], [150, 0, 0])
        break
      case 'joke':
        // «Таких усов, должно быть, нет даже у Аристида Бриана, — бодро заметил Остап»
        standAt(d, 1.0, -1.22, 0, { armL: [8, 34, 112, 60], armR: [8, 34, 112, 60], head: [8, -6, 0], lean: -4 })
        aim(d, () => ipp)
        break
      case 'threat':
        // «Кстати, первый стул над нашей головой» — палец к своду
        standAt(d, 1.0, -1.22, 0, { armR: [168, 8, 8, 0], armL: ARMS.down, head: [0, -20, 0] })
        aim(d, () => ipp)
        break
      case 'scissors':
        standAt(d, 0.68, -1.36, turnTo(0.68, -1.36, STOOL[0], STOOL[1]), { bow: 18, armR: [96, -30, 80, -30], armL: [62, 20, 60, -20], head: [0, 22, 0] })
        attach(sciss, d, 'R', [0, -0.06, 0.05], [90, 0, 0])
        break
      case 'shave':
        standAt(d, 0.7, -1.38, turnTo(0.7, -1.38, STOOL[0], STOOL[1]), { bow: 8, armR: [100, -34, 66, -30], armL: [70, 20, 70, -20], head: [0, 18, 0] })
        attach(razor, d, 'R', [0, -0.05, 0.04], [100, 0, 0])
        break
      case 'done':
        // «Готово. Заседание продолжается! Нервных просят не смотреть!»
        standAt(d, 0.92, -1.18, turnTo(0.92, -1.18, STOOL[0], STOOL[1]) + 30, { armL: [84, 52, 20, 0], armR: [84, 52, 20, 0], head: [0, -6, 0] })
        break
      case 'march':
        // «Ну, марш вперед, труба зовет!» — рука к двери
        standAt(d, 0.3, -0.5, turnTo(0.3, -0.5, DOOR.x, ZB) + 40, { armR: [96, -10, 10, 0], armL: [-8, 26, 96, 30], head: [-20, -6, 0] })
        break
      case 'parade':
        // «Парад — алле!»
        standAt(d, 0.3, -0.5, 30, { armR: [160, 20, 20, 0], armL: [-8, 26, 96, 30], head: [0, -12, 0] })
        break
    }
  }
  const enterT = (s: string) => {
    tcue.next()
    ruble.visible = s === 'out' || s === 'ruble'
    tikhon.sway = 0
    tikhon.root.position.y = 0
    tikhon.root.rotation.x = 0
    seatLegs(tikhon, 0)
    switch (s) {
      // ── глава V ──
      case 'sit':
        tikhon.place(STOOL[0], STOOL[1]).set({ sit: true, seat: 0.48, turn: turnTo(STOOL[0], STOOL[1], BENCH.x, -0.2), bow: 10, armL: ARMS.lap, armR: [40, -10, 60, -10], head: [0, 4, 0] })
        seatLegs(tikhon, 62)
        break
      case 'door':
        // поплёлся к двери, открыл
        tikhon.place(DOOR.x - 0.1, ZB + 0.3, 180).set({ ...STAND, bow: 16, armR: [70, -6, 30, 0], armL: ARMS.down, head: [0, -6, 0] })
        tikhon.root.position.y = DOOR.y
        break
      case 'back':
        // «в сильнейшем замешательстве отступил» — со ступенек вбок, к печке
        tikhon.place(-0.42, -1.2, turnTo(-0.42, -1.2, DOOR.x, ZB)).set({ ...STAND, bow: -8, lean: 4, armR: [60, 30, 20, 0], armL: [40, 20, 40, 0], head: [0, -14, 0] })
        tikhon.root.position.y = floorAt(-0.42, -1.2)
        break
      case 'push':
        // «нежно обнял очумевшего дворника и выставил его за дверь»: через порог — в приямок
        tikhon.place(DOOR.x - 0.02, ZB + 0.24, 180).set({ ...STAND, bow: 4, armL: ARMS.down, armR: [30, 10, 30, 0], head: [12, -8, 0] })
        tikhon.root.position.y = DOOR.y
        void tikhon.walkTo(DOOR.x + 0.05, ZB - T - 0.42, 0.75)
        break
      case 'out':
        // за дверью, в приямке, лицом к двери: в левой руке зажат бумажный рубль
        tikhon.place(DOOR.x + 0.02, ZB - T - 0.5, 0).set({ ...STAND, bow: 12, armL: [62, -8, 72, 0], armR: ARMS.down, head: [22, 22, 0] })
        tikhon.root.position.y = DOOR.y
        break
      // ── глава VI ──
      case 'drunk':
        // «завидя согнутого в колесо дворника» — на верхней ступеньке, в дверях
        tikhon.place(DOOR.x + 0.04, ZB + 0.24, 56).set({ ...STAND, bow: 52, lean: -6, armL: [44, 14, 20, 0], armR: [58, -8, 30, 0], head: [0, -34, 0] })
        tikhon.root.position.y = DOOR.y
        tikhon.sway = 3.2
        break
      case 'held':
        // голова запрокинута, рот — широко открыт
        standAt(tikhon, -0.98, -1.0, 16, { bow: 12, head: [10, -26, 0], armL: [30, 30, 20, 0], armR: [24, 30, 30, 0] })
        tikhon.sway = 2.2
        break
      case 'song': {
        // «Он ревел, двигаясь по комнате»
        standAt(tikhon, -0.55, -0.72, 90, { armL: [120, 30, 30, 0], armR: [100, -10, 40, 0], head: [0, -22, 0] })
        tikhon.sway = 2.4
        const pts: [number, number][] = [
          [0.65, -0.45],
          [0.85, 0.3],
          [-0.45, 0.42],
          [-0.55, -0.72],
        ]
        const tid = tcue.n
        const loop = async (j: number): Promise<void> => {
          if (ts !== 'song' || !tcue.live(tid)) return
          const [x, z] = pts[j % pts.length]
          await tikhon.walkTo(x, z, 0.42)
          if (ts !== 'song') return
          await tikhon.wait(0.4)
          return loop(j + 1)
        }
        void loop(0)
        break
      }
      case 'dive':
        // «то бессознательно ныряя под стол»
        standAt(tikhon, -1.55, 0.14, 172, { bow: 74, head: [0, 30, 0], armL: [74, 12, 10, 0], armR: [74, -12, 10, 0] })
        tikhon.sway = 1.2
        break
      case 'gira':
        // «то ударяясь картузом о медную цилиндрическую гирю «ходиков»»
        standAt(tikhon, -2.14, -1.0, -90, { bow: 48, head: [0, 8, 0], armL: [40, 30, 20, 0], armR: [56, -20, 30, 0], lean: 6 })
        tikhon.sway = 1.6
        break
      case 'knee':
        // «то становясь на одно колено»
        standAt(tikhon, 0.25, -0.2, 6, { bow: 6, armL: [110, 50, 20, 0], armR: [110, 50, 20, 0], head: [0, -26, 0] })
        tikhon.root.position.y = -0.22
        break
      case 'sleep':
        // «тяжелого во сне, как комод» — на скамье, навзничь, головой к зрителю
        tikhon.place(BENCH.x, BENCH.z0 + 0.12, 180).set({ ...STAND, armL: [24, -30, 70, -40], armR: [24, -30, 70, -40], head: [0, -10, 0] })
        tikhon.root.rotation.x = -Math.PI / 2
        tikhon.root.position.y = BENCH.h + 0.13
        break
      case 'wake':
        // «проснулся разбитый и мрачный»
        sitAt(tikhon, BENCH.x + 0.06, 0.2, 90, BENCH.h + 0.02, { bow: 18, head: [0, 22, 0] })
        break
      case 'stare':
        // «Долго, с удивлением, смотрел он на спящих в его постели людей»
        standAt(tikhon, 0.82, -0.45, turnTo(0.82, -0.45, 2.2, -1.6), { head: [0, -4, 8], armR: [26, -20, 70, -30] })
        break
      case 'broom':
        // «взял метлу и направился на улицу»
        standAt(tikhon, -0.66, -1.42, 160, { armR: [36, -10, 40, -20], bow: 10, head: [0, 6, 0] })
        attach(broomH, tikhon, 'R', [0, -0.02, 0.03], [0, 0, 0])
        void tikhon.walkTo(DOOR.x + 0.05, ZB + 0.3, 0.6).then(() => (ts === 'broom' ? tikhon.walkTo(DOOR.x + 0.05, ZB - T - 0.6, 0.6) : undefined))
        break
      // ── глава VII ──
      case 'in7':
        standAt(tikhon, -1.05, -1.12, 34, { bow: 10, head: [10, 6, 0] })
        break
      case 'cross':
        // «Увидя барина в зеленых усах, он перекрестился»
        standAt(tikhon, -1.05, -1.12, 34, { bow: 8, head: [0, 4, 0], armR: [60, -30, 130, -60] })
        break
      case 'talk7':
        standAt(tikhon, -0.18, -1.3, 0, { armL: [40, 10, 60, -10], armR: [30, -10, 40, 0] })
        aim(tikhon, () => ostap)
        break
      case 'ruble':
        standAt(tikhon, -0.18, -1.3, 0, { armL: [62, -8, 72, 0], armR: ARMS.down, bow: 6 })
        aim(tikhon, () => ostap)
        break
      case 'out7':
        // «Услав дворника…»
        standAt(tikhon, -0.4, -1.3, 200, { armL: [62, -8, 72, 0], bow: 6 })
        ruble.visible = true
        void tikhon.walkTo(DOOR.x + 0.05, ZB + 0.3, 0.7).then(() => (ts === 'out7' ? tikhon.walkTo(DOOR.x + 0.05, ZB - T - 0.6, 0.7) : undefined))
        break
    }
  }
  const enterI = (s: string) => {
    const d = ipp
    lift(d)
    d.sway = 0
    switch (s) {
      // ── глава V ──
      case 'step':
        // «На верхней ступеньке стоял Ипполит Матвеевич»: в дверном проёме, на пороге приямка
        d.place(DOOR.x, ZB - T - 0.22, 0).set({ ...STAND, bow: 13, armL: ARMS.down, armR: ARMS.down, head: [0, 2, 0] })
        d.root.position.y = DOOR.y
        break
      case 'in':
        d.place(0.1, -0.45, turnTo(0.1, -0.45, -0.75, -1.05)).set({ ...STAND, armL: ARMS.down, armR: [20, -10, 60, -20], head: [0, 0, 0] })
        break
      case 'go':
        // «я пойду» — шаг к двери, а у двери стоит Остап
        d.place(-0.15, -0.75, turnTo(-0.15, -0.75, DOOR.x, ZB)).set({ ...STAND, bow: 4, armL: ARMS.down, armR: ARMS.down, head: [0, -6, 0] })
        break
      case 'sit':
        // «расстегнул пальто… и сел на лавку, недружелюбно глядя на Бендера»
        sitAt(d, BENCH.x + 0.05, -0.68, 90, BENCH.h + 0.02, { bow: 4, head: [8, -4, 0] })
        break
      // ── глава VI ──
      case 'hat':
        // «снял с головы пятнистую касторовую шляпу»
        sitAt(d, BENCH.x + 0.05, -0.68, 90, BENCH.h + 0.02, { armR: ARMS.hat, head: [0, 4, 0] })
        d.hat(true, 'R')
        void d.wait(0.5).then(() => (is === 'hat' ? d.pose({ armR: [46, -6, 76, -20] }, 1.4) : undefined))
        break
      case 'comb':
        // «расчесал усы, из которых… вылетела дружная стайка электрических искр»
        sitAt(d, BENCH.x + 0.05, -0.68, 90, BENCH.h + 0.02, { armR: [94, -28, 128, -64], head: [0, 6, 0] })
        attach(combP, d, 'R', [0.01, -0.07, 0.05], [0, 0, 90])
        break
      case 'tell':
        sitAt(d, BENCH.x + 0.05, -0.68, 76, BENCH.h + 0.02, { armR: [50, -10, 80, -30], armL: [30, 10, 40, -10], bow: 6, head: [6, 2, 0] })
        break
      case 'read':
        sitAt(d, BENCH.x + 0.05, -0.22, 90, BENCH.h + 0.02, { bow: 20, lean: -3, head: [-10, 18, -6], armL: [56, 2, 44, -20], armR: [66, -26, 120, -60] })
        break
      case 'look':
        // «Ипполит Матвеевич оглянулся»
        sitAt(d, BENCH.x + 0.05, -0.22, 90, BENCH.h + 0.02, { head: [0, -10, 0] })
        break
      case 'price':
        sitAt(d, BENCH.x + 0.05, -0.22, 128, BENCH.h + 0.02, { bow: 4, head: [0, 4, 0], armR: [40, -10, 60, -20] })
        break
      case 'rise':
        // «так испугался, что даже встал с места»
        standAt(d, -2.08, -1.04, 70, { bow: -6, lean: 4, armL: [40, 20, 30, 0], armR: [50, -20, 40, 0], head: [0, -10, 0] })
        break
      case 'grey':
        // «Ипполит Матвеевич посерел»
        sitAt(d, BENCH.x + 0.05, -0.68, 98, BENCH.h + 0.02, { bow: 14, head: [0, 22, 0] })
        break
      case 'cry':
        // «— Мошенник! — закричал Ипполит Матвеевич, задрожав»
        standAt(d, -2.1, -1.04, 0, { bow: -8, armR: [104, -10, 96, -40], armL: [40, 30, 50, 0], head: [0, -14, 0] })
        aim(d, () => ostap)
        break
      case 'gloom':
        // «какие железные лапы схватили его за горло»
        sitAt(d, BENCH.x + 0.05, -0.68, 98, BENCH.h + 0.02, { bow: 16, head: [0, 26, 0], armR: [46, -36, 128, -80] })
        aim(d, () => ostap, -20)
        break
      case 'deal':
        sitAt(d, BENCH.x + 0.05, -0.68, 82, BENCH.h + 0.02, { bow: 6, armR: [56, -12, 80, -30], armL: [30, 10, 40, -10] })
        aim(d, () => ostap)
        break
      case 'shake':
        standAt(d, -2.06, -1.06, 90, { armR: [72, -16, 20, 0], bow: 4 })
        break
      case 'proud':
        // «обидевшись на прозвище «предводителя команчей», потребовал извинения»
        standAt(d, -2.1, -1.04, 0, { bow: -8, head: [0, -16, 0], armL: ARMS.back, armR: ARMS.back })
        aim(d, () => ostap)
        break
      case 'wait':
        // «Ипполит Матвеевич в напряжении ждал»
        standAt(d, -1.92, -1.0, 0, { armL: ARMS.front, armR: ARMS.front, bow: 6, head: [0, 4, 0] })
        aim(d, () => tikhon)
        break
      case 'lost':
        // «Ипполит Матвеевич совсем потерялся»
        standAt(d, -1.92, -1.0, turnTo(-1.92, -1.0, 0.2, -0.2), { armL: [30, 30, 30, 0], armR: [30, 30, 30, 0], head: [0, 14, 8] })
        break
      case 'undress':
        // под лунным жилетом — «гарусный, ярко-голубой»
        standAt(d, 1.74, -0.1, -32, { armL: [20, 10, 50, -20], armR: [24, -6, 72, -30], head: [0, 14, 0] })
        break
      case 'give':
        standAt(d, 1.74, -0.1, 0, { armR: [66, -14, 30, -20], bow: 4, head: [0, 6, 0] })
        aim(d, () => ostap)
        break
      case 'want':
        // «Позвольте жилет обратно»
        standAt(d, 1.74, -0.1, 0, { armR: [70, -10, 20, -60], armL: [20, 10, 30, 0], bow: 6, head: [0, -4, 0] })
        aim(d, () => ostap)
        break
      case 'note':
        // «вынул маленький блокнотик и каллиграфически записал»
        sitAt(d, BED.x0 + 0.1, -0.95, -90, BED.h + 0.02, { bow: 18, head: [0, 30, 0], armL: [58, 14, 76, -30], armR: [52, -20, 88, -40] })
        attach(nb.book, d, 'L', [0, -0.06, 0.06], [-55, 0, 0])
        attach(nb.pencil, d, 'R', [0, -0.05, 0.04], [60, 0, 30])
        break
      case 'boots':
        // «снял с себя шерстяные напульсники, баронские сапоги»
        sitAt(d, BED.x0 + 0.1, -0.95, -90, BED.h + 0.02, { bow: 44, head: [0, 30, 0], armL: [74, 10, 20, 0], armR: [74, -10, 20, 0] }, 50)
        break
      case 'bed':
        // «посапывая, полез под одеяло» — с краю
        lieAt(d, SLEEP_I[0], SLEEP_I[1], 0, SLEEP_Y, { head: [12, 0, 0] })
        break
      // ── глава VII ──
      case 'wake':
        // «проснулся по привычке в половине восьмого»
        sitAt(d, SLEEP_I[0] - 0.02, -1.76, 4, 0.6, { bow: -2, head: [0, -6, 0], armL: [20, 22, 30, 0], armR: [20, 22, 30, 0] }, 84)
        break
      case 'wash':
        // «Он умывался с наслаждением: отплевывался, причитал и тряс головой»
        standAt(d, 2.04, 0.42, 90, { bow: 40, head: [0, 20, 0], armL: [62, -14, 70, -20], armR: [62, -14, 70, -20] })
        break
      case 'towel':
        // «отняв от лица полотенце»
        standAt(d, 1.9, 0.42, 42, { armL: [58, -24, 70, -20], armR: [58, -24, 70, -20], head: [0, 22, 0], bow: 6 })
        attach(towelH, d, 'R', [0.08, -0.04, 0.06], [0, 0, -80])
        break
      case 'mirror':
        // «Он бросился к своему карманному зеркальцу… левый ус»
        standAt(d, 1.56, 0.12, -14, { armL: [106, -38, 114, -50], head: [16, 2, 0] })
        attach(mirrorH, d, 'L', [0, -0.07, 0.04], [0, -60, 0])
        break
      case 'mirrorR':
        // «поспешно передвинул зеркальце направо»
        standAt(d, 1.56, 0.12, -14, { armR: [106, -38, 114, -50], head: [-16, 2, 0] })
        attach(mirrorH, d, 'R', [0, -0.07, 0.04], [0, 60, 0])
        break
      case 'butt':
        // «Нагнув голову, словно желая забодать зеркальце»
        standAt(d, 1.56, 0.12, -14, { armL: [74, -28, 96, -40], armR: [60, -20, 70, -30], bow: 24, head: [0, 42, 0] })
        attach(mirrorH, d, 'L', [0, -0.07, 0.04], [-40, -20, 0])
        break
      case 'groan':
        standAt(d, 1.56, 0.12, -14, { armL: [150, 22, 130, 0], armR: [150, 22, 130, 0], bow: -12, head: [0, -24, 0] })
        break
      case 'plead':
        // «умоляюще зашептала жертва «Титаника»»
        standAt(d, 1.5, -1.12, 92, { bow: 18, armL: ARMS.front, armR: ARMS.front, head: [0, 8, 0] })
        break
      case 'push':
        // «Остап проснулся после многих толчков и уговоров»
        standAt(d, 1.52, -1.12, 92, { bow: 34, armR: [82, -6, 20, -10], armL: [40, 10, 30, 0], head: [0, 10, 0] })
        break
      case 'sad':
        // «с дрожью шевеля зелеными усами»
        standAt(d, 1.48, -1.5, 0, { bow: 8, head: [0, 14, 0] })
        aim(d, () => ostap)
        break
      case 'down':
        // «Ипполит Матвеевич был подавлен»
        sitAt(d, BED.x0 + 0.1, -0.8, -90, BED.h + 0.02, { bow: 24, head: [0, 30, 0], armL: [66, -24, 128, -60], armR: [66, -24, 128, -60] })
        break
      case 'ask':
        standAt(d, 1.45, -1.46, 0, { armL: ARMS.front, armR: ARMS.front, bow: 8, head: [0, 4, 0] })
        aim(d, () => tikhon)
        break
      case 'stool':
        sitAt(d, STOOL[0], STOOL[1] + 0.02, 0, 0.5, { bow: 4, head: [0, 4, 0] })
        break
      case 'curse':
        // «злобно ругал все парфюмерные заводы»
        standAt(d, 0.22, -1.12, 0, { armL: [86, -20, 100, -60], armR: [86, -20, 100, -60], bow: -6, head: [0, -14, 0] })
        aim(d, () => ostap, -30)
        break
      case 'refuse':
        // «— Не могу, — повторил Воробьянинов, понуря голову»
        standAt(d, 0.22, -1.12, 0, { bow: 14, head: [0, 26, 0], armR: [72, -26, 126, -60] })
        aim(d, () => ostap)
        break
      case 'shake7':
        // «отряхнул с себя мерзкие клочья»
        standAt(d, 0.42, -0.6, 4, { bow: 12, armL: [42, -30, 70, -40], armR: [42, -30, 70, -40], head: [0, 16, 0] })
        break
      case 'glass':
        // «в сотый раз сегодня уставился в зеркало»
        standAt(d, 2.02, 0.42, 80, { head: [0, -4, 6], armR: [30, -10, 90, -40] })
        break
      case 'nohome':
        // «мне очень тяжело будет войти в собственный дом»
        standAt(d, 1.15, -0.5, 0, { armR: ARMS.chest, bow: 10, head: [0, 18, 0] })
        aim(d, () => ostap)
        break
    }
  }

  k.flagHooks.push((f) => {
    // ── кто какой ──
    const barefoot = f.boots === 'floor'
    P.shoes.visible = barefoot
    const wantO = barefoot ? ostaps.bare : (ostaps[f.ox ?? ''] ?? ostaps[''])
    const wantI = ipps[f.ix ?? ''] ?? ipps['']
    const o = O_STATES.includes(f.ostap) ? f.ostap : ''
    const i = I_STATES.includes(f.ipp) ? f.ipp : ''
    const t = T_STATES.includes(f.tikhon) ? f.tikhon : ''
    const swapO = wantO !== ostap
    if (swapO) {
      ostap.root.visible = false
      ostap = wantO
    }
    const swapI = wantI !== ipp
    if (swapI) {
      if (ipp === ipps['']) ipp.hat(false)
      ipp.root.visible = false
      ipp = wantI
    }
    for (const d of Object.values(ostaps)) d.root.visible = o !== '' && d === ostap
    for (const d of Object.values(ipps)) d.root.visible = i !== '' && d === ipp
    tikhon.root.visible = t !== ''
    // позы: при смене позы или куклы — заново (и предметы — в руки новой куклы)
    if (t !== ts) {
      ts = t
      for (const h of tProps) drop(h)
      aimOf.delete(tikhon)
      if (t) enterT(t)
    }
    if (o !== os || swapO) {
      os = o
      for (const h of oProps) drop(h)
      aimOf.delete(ostap)
      if (o) enterO(o)
    }
    if (i !== is || swapI) {
      is = i
      for (const h of iProps) drop(h)
      aimOf.delete(ipp)
      if (i) enterI(i)
    }
    for (const d of [tikhon, ostap, ipp]) applyAim(d)
    lookUp = f.look === 'up'
    // ── вещи ──
    P.door.rotation.y = f.door === 'open' ? 1.75 : 0
    P.dream.wives.visible = f.dream === 'wives'
    P.dream.picture.visible = f.dream === 'picture'
    P.dream.medal.visible = f.dream === 'medal'
    const N = P.night
    N.hat.visible = !!f.ix
    N.clothes.visible = f.clothes === '1'
    N.ojacket.visible = f.ojacket === '1'
    N.bboots.visible = f.bboots === '1'
    N.listTable.visible = f.list === '1'
    const shown = Math.max(0, Math.min(7, Number(f.gems ?? 0) || 0))
    N.gems.items.forEach((it, j) => (it.visible = j < shown))
    N.pearls.visible = f.mirage === '1'
    N.chair.visible = f.chair === 'vision' || f.chair === 'burn'
    if (f.chair !== 'burn') N.chair.scale.setScalar(0.62)
    blueOnIpp.visible = f.vest === 'ipp'
    blueOnOstap.visible = f.vest === 'on'
    if (f.vest === 'give' && is) attach(vestH, ipp, 'R', [0, -0.04, 0.05], [0, 0, 0])
    else if (f.vest === 'take' && os) attach(vestH, ostap, 'R', [0, -0.04, 0.05], [0, 0, 0])
    else drop(vestH)
    P.quilt.up.visible = f.quilt === 'up'
    P.quilt.upO.visible = f.quilt === 'o'
    P.quilt.flat.visible = f.quilt !== 'up' && f.quilt !== 'o'
    P.towel.visible = f.towel !== 'black'
    P.broom.visible = ts !== 'broom'
    for (const c of capes) c.visible = f.cape === '1'
    const D6 = P.dreams6
    D6.ipp.visible = f.dream === 'ipp6'
    D6.ostap.visible = f.dream === 'ostap6'
    D6.tikhon.visible = f.dream === 'tikhon6'
    D6.story.visible = f.story === 'race' || f.story === 'mast'
    P.hair.tufts.visible = f.tufts === '1'
    P.hair.clip.visible = f.clip === '1'
    // гиря качается, когда Тихон бьётся о неё картузом
    if (ts === 'gira') gira = 1
    burnOn = f.chair === 'burn'
    mastOn = f.story === 'mast'
    // виды — сразу по новым местам кукол (движок прочтёт их в этом же шаге)
    for (const d of [ostap, ipp, tikhon]) if (d.root.visible) settle(d)
    for (const tr of tracks) aimTrack(tr)
    for (const fl of follows) aimFollow(fl)
    redirect()
  })

  const mx = new THREE.Matrix4()
  const tmp = new THREE.Vector3()
  /** Вид на говорящего — туда, о чём речь (или откуда его видно): поверх слежения за куклой. */
  const redirect = () => {
    // говорящий стоит спиной к зрителю (к двери, к гостю) — кадр «через плечо» на дверь
    if (os === 'up' || os === 'push' || os === 'aside' || os === 'lock' || os === 'greet') Object.assign(views.ostap, views.door)
    if (os === 'lie') Object.assign(views.ostap, views.bench)
    if (os === 'bed' || os === 'eyes') Object.assign(views.ostap, views.pillow)
    if (os === 'label') Object.assign(views.ostap, views.label)
    if (lookUp) Object.assign(views.ostap, views.up)
    if (ts === 'door' || ts === 'back' || ts === 'push' || ts === 'drunk') Object.assign(views.tikhon, views.door)
    if (ts === 'sleep') Object.assign(views.tikhon, views.bench)
    if (ts === 'gira') Object.assign(views.tikhon, views.clock)
    if (is === 'bed') Object.assign(views.ipp, views.pillow)
    // о чём речь, то и в кадре: гостиный стул в видении, драгоценности из списка — вместе с говорящим
    if (P.night.chair.visible && (is === 'price' || os === 'price')) {
      Object.assign(views.ipp, views.chair2)
      Object.assign(views.ostap, views.chair2)
    }
    if (is === 'read' && P.night.gems.items[0].visible) Object.assign(views.ipp, views.readgems)
  }
  k.anim((t, dt) => {
    // ── шаги по ступенькам ──
    const climb = (d: Doll) => (d.root.position.y += (floorAt(d.root.position.x, d.root.position.z) - d.root.position.y) * Math.min(1, dt * 10))
    if (ostap.root.visible && ostap.root.rotation.x === 0 && os !== 'stove' && ostap.v.seat < 0.05) climb(ostap)
    if (tikhon.root.visible && (ts === 'broom' || ts === 'out7')) climb(tikhon)
    // ── Остап ──
    if (os === 'lie') {
      // лежит, думает: голова поворачивается то к своду, то к дворнику; вид на говорящего — сбоку, как bench
      ostap.v.headY = Math.sin(t * 0.3) * 24
    }
    if (os === 'pace' || os === 'talk' || os === 'stand' || os === 'terms' || os === 'tell') ostap.v.armR0 = 40 + Math.max(0, Math.sin(t * 1.7)) * 34
    if (os === 'talk' && ipp.root.visible) {
      // говорит — и поворачивается к гостю, куда бы тот ни шагнул (к двери — тоже)
      let d = turnTo(ostap.root.position.x, ostap.root.position.z, ipp.root.position.x, ipp.root.position.z) - (ostap.v.turn ?? 0)
      while (d > 180) d -= 360
      while (d < -180) d += 360
      ostap.v.turn = (ostap.v.turn ?? 0) + d * Math.min(1, dt * 2.5)
    }
    if (os === 'stove') {
      // вскакивает — подпрыгивает, руки к печке
      ostap.root.position.y = Math.max(0, Math.sin(t * 4.2)) * 0.07
      ostap.v.armL0 = 140 + Math.sin(t * 4.2) * 14
    }
    if (os === 'eyes') ostap.v.headX = -8 - Math.max(0, Math.sin(t * 0.9)) * 26
    if (os === 'laugh' || os === 'grip') {
      ostap.v.bow = 8 + Math.abs(Math.sin(t * 8.5)) * 12
      ostap.v.headX = -16 + Math.sin(t * 8.5) * 8
    }
    if (os === 'dye' || os === 'shave') ostap.v.armR1 = -28 + Math.sin(t * 3.4) * 16
    if (os === 'scissors') ostap.v.armR2 = 80 + Math.sin(t * 9) * 12
    if (os === 'broad' || os === 'parade') ostap.v.armL0 = 96 + Math.sin(t * 1.4) * 6
    // ── Тихон ──
    if (ts === 'sit') {
      tikhon.v.armR0 = 40 + Math.sin(t * 2.1) * 20
      tikhon.v.headY = Math.sin(t * 0.6) * 14
    }
    if (ts === 'out') tikhon.v.headX = 22 + Math.sin(t * 0.8) * 4
    if (ts === 'song') {
      tikhon.v.armL0 = 110 + Math.sin(t * 3.1) * 30
      tikhon.v.armR0 = 90 + Math.sin(t * 3.1 + 1.5) * 30
      tikhon.v.headY = Math.sin(t * 1.3) * 20
    }
    if (ts === 'gira') {
      // кланяется гире — и бьётся о неё картузом
      const b = 40 + Math.max(0, Math.sin(t * 2.2)) * 14
      tikhon.v.bow = b
      if (b > 53 && gira < 0.4) gira = 1
    }
    if (ts === 'knee') tikhon.v.armL0 = 110 + Math.sin(t * 2.6) * 18
    if (ts === 'cross') {
      // крестное знамение: лоб — грудь — правое плечо — левое
      const ph = (t * 0.9) % 4
      const pose = [
        [150, -30, 140, -60],
        [80, -30, 130, -60],
        [100, -6, 140, -40],
        [100, -50, 140, -70],
      ][Math.floor(ph)]
      tikhon.v.armR0 += (pose[0] - tikhon.v.armR0) * Math.min(1, dt * 6)
      tikhon.v.armR1 += (pose[1] - tikhon.v.armR1) * Math.min(1, dt * 6)
      tikhon.v.armR2 += (pose[2] - tikhon.v.armR2) * Math.min(1, dt * 6)
    }
    if (ts === 'talk7') tikhon.v.armL0 = 40 + Math.sin(t * 2.0) * 18
    // ── Ипполит Матвеевич ──
    if (is === 'sit') ipp.v.headY = 8 + Math.sin(t * 0.4) * 6
    if (is === 'comb') ipp.v.armR1 = -28 + Math.sin(t * 5.2) * 10
    if (is === 'tell' || is === 'deal') ipp.v.armR0 = 50 + Math.max(0, Math.sin(t * 1.9)) * 26
    if (is === 'read') ipp.v.armR2 = 120 - Math.max(0, Math.sin(t * 0.7)) * 60
    if (is === 'look') ipp.v.headY = Math.sin(t * 0.8) * 62
    if (is === 'cry' || is === 'curse') ipp.v.lean = Math.sin(t * 31) * 1.6
    if (is === 'lost') ipp.v.headY = Math.sin(t * 1.1) * 18
    if (is === 'wash') ipp.v.headY = Math.sin(t * 13) * 14 * Math.max(0, Math.sin(t * 0.9))
    if (is === 'push') ipp.v.armR0 = 76 + Math.sin(t * 6) * 10
    if (is === 'shake7') {
      ipp.v.armL1 = -30 + Math.sin(t * 7) * 18
      ipp.v.armR1 = -30 + Math.sin(t * 7 + 2) * 18
    }
    redirect()
    // ── вещи ──
    // флакон в руке — этикеткой к зрителю, как бы ни была повёрнута кисть
    for (const b of [titanic, naiad, nb.book]) if (b.visible && b.parent !== k.root) hangPlumb(b)
    if (gira > 0) {
      gira = Math.max(0, gira - dt * 0.45)
      P.weight.rotation.z = Math.sin(t * 7) * 0.32 * gira
      P.weight.rotation.x = Math.sin(t * 5.3 + 1) * 0.18 * gira
    }
    // видение драгоценностей
    const N = P.night
    const shown = N.gems.items.filter((x) => x.visible).length
    twinkle(N.gems, t, shown)
    N.gems.items.forEach((it, j) => {
      if (!it.visible) return
      it.rotation.y = Math.sin(t * 0.6 + j) * 0.35
      it.position.y += (Math.sin(t * 0.9 + j * 1.3) * 0.0006)
    })
    const chairOn = N.chair.visible
    N.gemsHalo.material.opacity += ((shown > 0 || chairOn ? 0.5 : 0) - N.gemsHalo.material.opacity) * Math.min(1, dt * 3)
    if (chairOn) {
      N.chair.rotation.y = Math.sin(t * 0.5) * 0.4
      N.chair.position.y = VISION[1] - 0.3 + Math.sin(t * 0.9) * 0.02
    }
    N.fire.forEach((s, j) => {
      const on = burnOn && chairOn
      const ph = (t * 1.6 + s.userData.ph) % 1
      s.position.set(VISION[0] + s.userData.dx, VISION[1] - 0.25 + ph * 0.55, VISION[2] + 0.05)
      s.scale.setScalar(0.18 + (1 - ph) * 0.14)
      s.material.opacity = on ? 0.75 * (1 - ph) : 0
      void j
    })
    if (burnOn && chairOn) N.chair.scale.setScalar(Math.max(0.15, N.chair.scale.x - dt * 0.05))
    // брильянтовый мираж
    const mirage = N.pearls.visible
    for (const s of N.smoke) {
      s.position.x = s.userData.x + Math.sin(t * 0.25 + s.userData.ph) * 0.3
      s.position.y = s.userData.y + Math.sin(t * 0.4 + s.userData.ph) * 0.05
      s.material.opacity += ((mirage ? 0.32 : 0) - s.material.opacity) * Math.min(1, dt * 2)
    }
    for (const g of N.smokeGlints) g.material.opacity = mirage ? Math.max(0, Math.sin(t * 2.6 + g.userData.ph)) ** 5 : 0
    N.corners.forEach((s, j) => {
      const flick = 0.5 + 0.5 * Math.sin(t * (5 + j) + j * 2) * Math.sin(t * 1.7 + j)
      s.material.opacity += ((mirage ? 0.25 + 0.55 * flick : 0) - s.material.opacity) * Math.min(1, dt * 6)
    })
    if (mirage) {
      for (let j = 0; j < 34; j++) {
        if (j < 12) {
          // по столу — катятся
          const u = ((t * 0.18 + j * 0.083) % 1) * 2 - 1
          tmp.set(TABLE.x + u * 0.4, TABLE.h + 0.016, TABLE.z - 0.22 + (j % 4) * 0.12)
        } else {
          // по полу — прыгают
          const ph = (t * 1.3 + j * 0.37) % 1
          const hop = Math.abs(Math.sin(ph * Math.PI)) * (0.12 + (j % 5) * 0.04)
          const a = j * 2.4
          tmp.set(TABLE.x + 0.2 + Math.cos(a) * (0.5 + (j % 3) * 0.3) + ph * 0.2, 0.014 + hop, TABLE.z + 0.45 + Math.sin(a) * 0.35)
        }
        mx.makeTranslation(tmp.x, tmp.y, tmp.z)
        N.pearls.setMatrixAt(j, mx)
      }
      N.pearls.instanceMatrix.needsUpdate = true
    }
    // сны
    const D6 = P.dreams6
    for (const [key, g] of [
      ['ipp6', D6.ipp],
      ['ostap6', D6.ostap],
      ['tikhon6', D6.tikhon],
      ['story', D6.story],
    ] as const) {
      const halo = D6.halos[key]
      halo.material.opacity += ((g.visible ? (key === 'ipp6' ? 0.85 : 0.55) : 0) - halo.material.opacity) * Math.min(1, dt * 3)
      if (g.visible && key !== 'story') g.rotation.y = Math.sin(t * 0.45) * 0.18
    }
    if (D6.ipp.visible) D6.microbes.forEach((m, j) => {
      m.rotation.set(t * 0.7 + j, t * 0.5 + j * 2, 0)
      m.position.y += Math.sin(t * 1.4 + j) * 0.0008
    })
    if (D6.tikhon.visible) {
      // лошадь уходит из конюшни вправо и пропадает; потом — снова
      const ph = (t * 0.16) % 1
      D6.horse.walk = ph < 0.8 ? 1 : 0
      D6.horseG.position.x = -0.2 + Math.min(ph, 0.8) * 0.9
      D6.horseG.visible = ph < 0.86
    }
    if (D6.story.visible) {
      const mast = mastOn
      for (const r of D6.racers) {
        const a = t * 0.9 + r.phase
        r.g.position.set(Math.cos(a) * 0.46, -0.3, Math.sin(a) * 0.46 * 0.55)
        r.g.rotation.y = -a
        if (r.phase > 0) {
          // орловцы меняют масть; «Маклер», как дуся, не меняет цвета
          const c = mast ? 0.5 + 0.5 * Math.sin(t * 1.4) : 1
          r.tint.color.setRGB(0.72 + 0.28 * c, 0.69 + 0.31 * c, 0.64 + 0.36 * c)
        }
      }
    }
  })
  return { ostap: () => ostap, ipp: () => ipp, tikhon }
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  // вечер: лампа на столе, печка; в окошках — синие сумерки двора
  evening: {
    sky: ['#0c1424', '#1d2c44', '#3e4e64'],
    sun: { dir: [0.3, 0.55, -0.78], color: '#8ea6c8', power: 0.8 },
    hemi: { sky: '#6a7286', ground: '#3a2c22', power: 0.62 },
    fog: { color: '#1c1a18', density: 0.006 },
    exposure: 1.5,
    sat: 0.46,
    lit: true,
    ink: '#0f0c0a',
    paper: '#efdfc4',
    vignette: 0.62,
  },
  night: {
    sky: ['#03060a', '#080e14', '#141e28'],
    sun: { dir: [0.3, 0.6, -0.74], color: '#6e84a0', power: 0.4 },
    hemi: { sky: '#3a4456', ground: '#1a1410', power: 0.45 },
    fog: { color: '#0e0c0a', density: 0.006 },
    exposure: 1.6,
    sat: 0.4,
    lit: true,
    ink: '#08060a',
    paper: '#e2d4bc',
    vignette: 0.7,
  },
  // «изумрудный весенний свет» брильянтового миража (гл. VI): зелень, ярче цвет
  mirage: {
    sky: ['#03080a', '#0a1814', '#14281e'],
    sun: { dir: [0.3, 0.6, -0.74], color: '#8ad8a8', power: 0.5 },
    hemi: { sky: '#49b878', ground: '#162a1c', power: 0.95 },
    fog: { color: '#0c1a12', density: 0.006 },
    exposure: 1.6,
    sat: 0.95,
    lit: true,
    ink: '#04100a',
    paper: '#e0efdf',
    vignette: 0.74,
  },
  // лампа задута: спят, видят сны (гл. VI) — светят только печка, лампадка и сны
  sleep: {
    sky: ['#020406', '#060a10', '#0e141c'],
    sun: { dir: [0.3, 0.6, -0.74], color: '#5a6e8a', power: 0.45 },
    hemi: { sky: '#3a4a66', ground: '#14100e', power: 0.7 },
    fog: { color: '#0a0908', density: 0.006 },
    exposure: 1.95,
    sat: 0.42,
    ink: '#06050a',
    paper: '#ddd2c0',
    vignette: 0.78,
  },
  // утро (гл. VI–VII): свет из окошек, лампа погашена
  morning: {
    sky: ['#a6b4b8', '#d8d6c4', '#f0e4c8'],
    sun: { dir: [0.2, 0.42, -0.88], color: '#fff0d2', power: 2.6 },
    hemi: { sky: '#d6dcdc', ground: '#6a5644', power: 1.0 },
    fog: { color: '#cfc8b8', density: 0.005 },
    exposure: 1.32,
    sat: 0.44,
    vignette: 0.48,
  },
  day: {
    sky: ['#9fb0bc', '#cfd3cc', '#ece4cc'],
    sun: { dir: [-0.3, 0.6, -0.74], color: '#fff0d4', power: 2.8 },
    hemi: { sky: '#dcdccf', ground: '#6a5644', power: 1.05 },
    fog: { color: '#d6cfbd', density: 0.005 },
    exposure: 1.3,
    sat: 0.44,
    vignette: 0.45,
  },
}

const views: Record<string, View3D> = {
  wide: { at: [0, 1.28, -0.65], w: 6.9, h: 3.35 },
  room: { at: [0, 1.28, -0.65], w: 6.9, h: 3.35 },
  bench: { at: [BENCH.x + 0.25, 0.68, -0.1], w: 2.7, h: 1.65, yaw: 40, pitch: 14 },
  feet: { at: [BENCH.x + 0.05, 0.52, BENCH.z0 + 0.12], w: 1.3, h: 0.86, yaw: 86, pitch: 14 },
  boots: { at: [BENCH.x + 0.55, 0.06, BENCH.z0 + 0.15], w: 1.0, h: 0.7, yaw: 0, pitch: 70 },
  door: { at: [DOOR.x + 0.15, 1.5, ZB + 0.3], w: 2.7, h: 2.5, yaw: 6 },
  bell: { at: [DOOR.x + DOOR.w / 2 + 0.2, DOOR.y + DOOR.h - 0.05, ZB + 0.15], w: 0.8, h: 0.55, pitch: -4 },
  table: { at: [TABLE.x + 0.1, 0.95, TABLE.z], w: 2.0, h: 1.35, yaw: 24, pitch: 12 },
  stove: { at: [STOVE[0] + 0.3, 1.2, STOVE[2]], w: 2.1, h: 2.1, yaw: -8 },
  clock: { at: [CLOCK[0] + 0.05, 1.5, CLOCK[2]], w: 1.05, h: 1.2, yaw: 62 },
  bed: { at: [(BED.x0 + BED.x1) / 2 - 0.1, 0.8, (BED.z0 + BED.z1) / 2], w: 2.5, h: 1.65, yaw: -34, pitch: 12 },
  washstand: { at: [WASH[0] - 0.2, 1.2, WASH[2]], w: 1.4, h: 1.5, yaw: -55 },
  window: { at: [(WINS[0] + WINS[1]) / 2, 1.65, ZB + 0.2], w: 2.6, h: 1.3 },
  dream: { at: [DREAM[0] - 0.08, DREAM[1] - 0.05, DREAM[2]], w: 1.55, h: 1.1 },
  out: { at: [DOOR.x + 0.2, 1.7, ZB - T - 0.5], w: 2.8, h: 2.3, yaw: 180, pitch: 4 },
  ostap: { at: [BENCH.x, 0.9, 0], w: 1.35, h: 1.0 },
  tikhon: { at: [STOOL[0], 1.0, STOOL[1]], w: 1.35, h: 1.0 },
  ipp: { at: [DOOR.x, 2.0, ZB - T - 0.2], w: 1.45, h: 1.1 },
  // ── глава VI ──
  face: { at: [-2.2, 1.3, -0.68], w: 0.8, h: 0.62 },
  hat: { at: [BENCH.x + 0.1, 1.3, -0.68], w: 0.9, h: 0.7, yaw: 40, pitch: 6 },
  list: { at: [-2.12, 1.05, -0.44], w: 1.45, h: 1.1, yaw: 58, pitch: 26 },
  gems: { at: [VISION[0], VISION[1] + 0.06, VISION[2]], w: 1.15, h: 0.95, yaw: 12 },
  vault: { at: [0, 2.0, -0.6], w: 4.8, h: 1.75, pitch: -14 },
  pearls: { at: [-1.5, 0.42, -0.1], w: 2.1, h: 1.3, yaw: 18, pitch: 30 },
  vision: { at: VISION, w: 1.1, h: 0.95, yaw: 12 },
  // говорящие у стола — вместе с видением над ним (стул, драгоценности)
  chair2: { at: [-1.82, 1.28, -0.45], w: 1.9, h: 1.3, yaw: 34, pitch: 6 },
  readgems: { at: [-1.78, 1.38, -0.42], w: 1.95, h: 1.3, yaw: 30, pitch: 4 },
  bedside: { at: [1.55, 1.05, -0.45], w: 2.5, h: 1.75, yaw: -16, pitch: 6 },
  vest: { at: [1.74, 1.2, -0.1], w: 0.85, h: 0.72, yaw: -24 },
  notebook: { at: [1.72, 1.0, -0.95], w: 0.42, h: 0.34, yaw: -40, pitch: 36 },
  pillow: { at: [2.2, 0.74, -1.72], w: 1.45, h: 0.95, yaw: -12, pitch: 30 },
  bboots: { at: [BED.x0 - 0.16, 0.08, -0.8], w: 0.8, h: 0.6, yaw: -20, pitch: 46 },
  dreamI: { at: [DREAM_BED[0] - 0.05, 1.4, -1.5], w: 1.6, h: 1.55, yaw: -12, pitch: 8 },
  dreamO: { at: [DREAM_BED[0] - 0.05, 1.4, -1.5], w: 1.6, h: 1.55, yaw: -12, pitch: 8 },
  dreamT: { at: [VISION[0], VISION[1] - 0.06, VISION[2]], w: 1.3, h: 1.0, yaw: 12 },
  // ── глава VII ──
  crown: { at: [1.56, 1.6, 0.12], w: 0.62, h: 0.5, pitch: 58 },
  wash: { at: [2.12, 1.2, 0.38], w: 1.4, h: 1.25, yaw: -28 },
  towel: { at: [1.92, 1.25, 0.45], w: 0.75, h: 0.62, yaw: -12 },
  pmirror: { at: [1.5, 1.6, 0.2], w: 0.62, h: 0.5 },
  flacon: { at: [0.7, 1.15, -0.35], w: 0.42, h: 0.36 },
  label: { at: [0.7, 1.15, -0.35], w: 0.2, h: 0.17 },
  naiad: { at: [0.7, 1.15, -0.35], w: 0.42, h: 0.36 },
  up: { at: [0, UP_Y + 1.25, -0.75], w: 6.6, h: 2.9 },
  story: { at: [STORY[0], STORY[1] - 0.12, STORY[2]], w: 1.45, h: 1.05, yaw: 6, pitch: 16 },
  barber: { at: [0.55, 1.05, -1.2], w: 1.75, h: 1.4, yaw: -8 },
  floor: { at: [STOOL[0] - 0.24, 0.12, STOOL[1] + 0.18], w: 0.95, h: 0.75, yaw: -10, pitch: 52 },
  razor: { at: [0.5, 1.32, -1.16], w: 0.95, h: 0.75, yaw: 26, pitch: 8 },
  glass: { at: [2.18, 1.5, 0.42], w: 1.0, h: 0.8, yaw: 34 },
  mirror: { at: [WASH[0] - 0.05, 1.62, WASH[2]], w: 0.8, h: 0.65, yaw: -50 },
}

export const dvornik3d: Scene3D = {
  id: 'dvornik',
  title: 'Дворницкая',
  fov: 30,
  shadow: { center: [0, 1.2, -0.7], size: 5.5 },
  cast: [
    // V
    OSTAP_BARE,
    OSTAP,
    TIKHON,
    IPPOLIT_DYED_COAT,
    // VI
    IPP_COAT_BARE,
    IPP_SHIRT,
    IPP_LINEN,
    OSTAP_COWBOY,
    AGENT,
    BEZ_SMOKING,
    MASLOTREST,
    TARAS,
    // VII
    IPP_LINEN_GREEN,
    IPPOLIT_GREEN,
    IPP_SHIRT_GREEN,
    IPP_SHIRT_SPECTRUM,
    IPP_SHIRT_CUT,
    IPP_SHIRT_BALD,
    IPPOLIT_BALD,
    OSTAP_VEST,
  ],
  beasts: [HORSE],
  defaultTime: 'evening',
  times,
  build(k) {
    shell(k)
    const { door, bell } = doorway(k)
    bench(k)
    const lamp = table(k)
    const { pend, weight } = clock(k)
    const glow = stove(k)
    stool(k)
    const quilt = bed(k)
    const towel = washstand(k)
    const lampada = iconCorner(k)
    const broom = odds(k)
    const shoeG = shoes(k)
    const dream = dreams(k)
    const out = outside(k)
    const up = upstairs(k)
    const N = night(k)
    const D6 = dreams6(k)
    const hair = floorHair(k)
    const who = people(k, views, { door, shoes: shoeG, dream, night: N, dreams6: D6, hair, quilt, towel, broom, weight })
    // свет: лампа на столе, печка, отсвет беленых стен, лампадка; днём — из окошек и двери
    const lampLight = new THREE.PointLight('#ffc27a', 2.6, 7, 1.4)
    lampLight.position.set(TABLE.x - 0.08, TABLE.h + 0.32, TABLE.z - 0.05)
    k.root.add(lampLight)
    const stoveLight = new THREE.PointLight('#ff8a40', 1.2, 3.2, 1.6)
    stoveLight.position.set(STOVE[0], 0.45, STOVE[2] + 0.4)
    k.root.add(stoveLight)
    const fill = new THREE.PointLight('#ffd8a8', 0.7, 9, 1.0)
    fill.position.set(0.6, 1.9, 0.6)
    k.root.add(fill)
    const winLight = new THREE.PointLight('#c8d4e0', 0, 5, 1.4)
    winLight.position.set((WINS[0] + WINS[1]) / 2, 1.8, ZB + 0.6)
    k.root.add(winLight)
    const lampHalo = k.puff('#ffd890', 0.55, TABLE.x - 0.08, TABLE.h + 0.3, TABLE.z - 0.05, 0.35)
    // снаружи, во дворе, — сумеречный свет неба (только у приямка: в комнату не достаёт)
    const yardLight = new THREE.PointLight('#a8b8d0', 0, 4.6, 1.1)
    yardLight.position.set(DOOR.x - 0.4, GY + 1.7, ZB - T - 1.9)
    k.root.add(yardLight)
    const pitLight = new THREE.PointLight('#b8c4d8', 0, 2.2, 1.2)
    pitLight.position.set(DOOR.x + 0.2, GY + 0.4, ZB - T - 1.0)
    k.root.add(pitLight)
    let lit = true
    let flare = 0
    let sleeping = false
    let winBase = 0
    const winHome = winLight.position.clone()
    k.timed.push((time, isLit) => {
      lit = isLit
      sleeping = time === 'sleep'
      lamp.flame.visible = lit
      lampHalo.visible = lit
      ;(lamp.chimney.material as THREE.MeshStandardMaterial).emissiveIntensity = lit ? 0.35 : 0
      lampLight.intensity = lit ? 2.6 : 0
      fill.intensity = lit ? 0.7 : sleeping ? 0.5 : 0.25
      // изумрудный мираж: отсвет стен — зелёный; ночью без лампы — холодный
      fill.color.set(time === 'mirage' ? '#7ae0a0' : sleeping ? '#8a9ac4' : '#ffd8a8')
      winBase = lit ? 0 : sleeping ? 0.35 : 2.4
      winLight.intensity = winBase
      winLight.color.set(sleeping ? '#7a8aa8' : '#c8d4e0')
      out.sky.color.set(time === 'evening' ? '#3e4e64' : time === 'night' || time === 'mirage' || time === 'sleep' ? '#0e1620' : '#c8ccc4')
      yardLight.intensity = time === 'evening' ? 5.5 : time === 'night' || time === 'sleep' ? 2.6 : 0
      up.light.intensity = lit ? (time === 'night' ? 0.5 : 0.9) : time === 'sleep' ? 0.2 : 0.35
      pitLight.intensity = time === 'evening' ? 2.2 : time === 'night' || time === 'sleep' ? 1.1 : 0
    })
    // звонок задёргался
    k.fx('bell', 1.6, (p) => {
      bell.rotation.z = Math.sin(p * 40) * 0.6 * (1 - p)
      bell.rotation.x = Math.sin(p * 31 + 1) * 0.3 * (1 - p)
    })
    // «Дворницкая наполнилась громом и звоном»: звонок, маятник, гиря, ламповое стекло
    k.fx('din', 2.2, (p) => {
      const q = 1 - p
      bell.rotation.z = Math.sin(p * 52) * 0.7 * q
      weight.rotation.z = Math.sin(p * 30) * 0.25 * q
      lamp.chimney.rotation.z = Math.sin(p * 61) * 0.05 * q
      pend.rotation.x = Math.sin(p * 47) * 0.2 * q
    })
    // гиря ходиков качается от удара картузом
    k.fx('gira', 2.4, (p) => {
      weight.rotation.z = Math.sin(p * 24) * 0.35 * (1 - p)
    })
    // печка вспыхивает: «сгорел ваш гостиный гарнитур в печках»
    k.fx('flare', 2.0, (p) => {
      flare = Math.sin(p * Math.PI)
    })
    // искры из усов: от головы куклы — вперёд и в стороны
    const head = new THREE.Vector3()
    const fwd = new THREE.Vector3()
    k.fx('sparks', 1.3, (p) => {
      const d = who.ipp()
      d.head.getWorldPosition(head)
      const yaw = (d.v.turn ?? 0) * D2R
      fwd.set(Math.sin(yaw), 0, Math.cos(yaw))
      N.sparks.forEach((s, j) => {
        const a = (j / N.sparks.length) * Math.PI * 2
        const r = p * (0.12 + (j % 3) * 0.05)
        s.position.copy(head).addScaledVector(fwd, 0.12 + r * 0.6)
        s.position.y += -0.03 + Math.sin(a) * r
        s.position.x += Math.cos(yaw) * Math.cos(a) * r
        s.position.z += -Math.sin(yaw) * Math.cos(a) * r
        s.material.opacity = p < 0.95 ? (1 - p) * (0.6 + 0.4 * Math.sin(p * 60 + j)) : 0
      })
    })
    // «краски солнечного спектра»: радуга вспыхивает над головой
    k.fx('spectrum', 1.8, (p) => {
      const d = who.ipp()
      d.head.getWorldPosition(head)
      N.rainbow.forEach((s, j) => {
        const a = Math.PI * (0.1 + 0.8 * (j / (N.rainbow.length - 1)))
        s.position.set(head.x + Math.cos(a) * 0.22 * (0.6 + p), head.y + 0.05 + Math.sin(a) * 0.2 * (0.6 + p), head.z + 0.08)
        s.material.opacity = Math.sin(p * Math.PI) * 0.85
      })
    })
    // ночью свет окошек уходит к снам: сон светится сам (свет — тот же, нового не прибавляем)
    k.anim(() => {
      if (!sleeping) return
      const dv = D6.ipp.visible ? D6.ipp : D6.ostap.visible ? D6.ostap : D6.tikhon.visible ? D6.tikhon : null
      if (dv) {
        winLight.position.set(dv.position.x + 0.15, dv.position.y + 0.35, dv.position.z + 0.85)
        winLight.intensity = dv === D6.ipp ? 1.6 : dv === D6.tikhon ? 4.2 : 2.6
        winLight.color.set(dv === D6.ipp ? '#a4b0d0' : dv === D6.tikhon ? '#c8d8ff' : '#ffd8a0')
      } else {
        winLight.position.copy(winHome)
        winLight.intensity = winBase
        winLight.color.set('#7a8aa8')
      }
    })
    k.anim((t) => {
      pend.rotation.z = Math.sin(t * 3.4) * 0.22
      const n = 0.5 * Math.sin(t * 13.1) + 0.3 * Math.sin(t * 23.7 + 1.3) + 0.2 * Math.sin(t * 5.3)
      lamp.flame.scale.set(1 - n * 0.05, 2.2 + n * 0.2, 1 - n * 0.05)
      if (lit) lampLight.intensity = 2.6 * (1 + n * 0.04)
      const s = 0.6 + 0.25 * Math.sin(t * 4.3) + 0.15 * Math.sin(t * 9.7)
      stoveLight.intensity = 1.2 * s * (1 + flare * 3)
      for (const m of glow) m.scale.y = (0.8 + 0.4 * s) * (1 + flare)
      lampada.scale.y = 1.8 * (1 + 0.12 * Math.sin(t * 7.3))
    })
    cameraRig(k, times, { refDist: 9, refZ: ZF })
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(dvornik3d.hotspots)) k.ball(0.025, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
  },
  views,
  hotspots: {
    bell: [DOOR.x + DOOR.w / 2 + 0.24, DOOR.y + DOOR.h - 0.02, ZB + 0.2],
    boots: [BENCH.x + 0.55, 0.1, BENCH.z0 + 0.14],
    stove: [STOVE[0], 0.85, STOVE[2] + 0.2],
    clock: [CLOCK[0] + 0.04, CLOCK[1] + 0.14, CLOCK[2]],
    table: [TABLE.x, TABLE.h + 0.05, TABLE.z + 0.2],
    window: [WINS[0], WIN.y + 0.3, ZB - 0.1],
    // глава VI
    hat: [BENCH.x + 0.06, 1.44, -0.68],
    list: [TABLE.x - 0.26, TABLE.h + 0.02, TABLE.z - 0.04],
    bed: [(BED.x0 + BED.x1) / 2, BED.h + 0.12, -1.0],
    vest: [1.74, 1.18, -0.02],
    notebook: [BED.x0 - 0.12, 0.98, -0.95],
    bboots: [BED.x0 - 0.16, 0.08, -0.8],
    // глава VII
    washstand: [WASH[0] - 0.2, 0.78, WASH[2]],
    towel: [1.98, 1.25, 0.52],
    pmirror: [1.42, 1.62, 0.22],
    flacon: [0.62, 1.12, -0.32],
    naiad: [0.62, 1.12, -0.42],
    razor: [0.52, 1.42, -1.18],
    mirror: [WASH[0] - 0.03, 1.67, WASH[2]],
  },
}
