// Общежитие студентов-химиков «имени монаха Бертольда Шварца» (на самом деле — «Имени Семашко») — в объёме.
// Глава XVI; тот же дом — главный дом концессионеров в Москве: главы XVII, XX, XXI, XXIII, XXV, XXVI, XXX, XL.
// «Остап посмотрел на розовый домик с мезонином»; «нечто среднее между жилтовариществом и феодальным поселком».
//
// Розовый двухэтажный домик с мезонином в разрезе, как кукольный домик: стены со стороны двора нет, зритель смотрит
// из двора (+Z) в сторону переулка (−Z). За домом — Сивцев Вражек: тротуар, булыжная мостовая, газовый фонарь,
// продуктовая палатка; напротив — «в домике, построенном на манер готической башни, помещалось посольство крохотной
// державы. За железной решеткой играли в теннис» (чугунная посольская ограда, корт, башня с флагом).
//
//  Первый этаж: слева — сени с парадной лестницей (дверь на улицу — в задней стене, на ней «МЕСТ НЕТ»);
//    комнаты экс-химиков: гитарист со склянками вместо ваз, соседка с бельём и утюгом, общая кухня с примусами.
//  Второй этаж: «совершенно темный коридор» вдоль фасада двора от лестницы до двери Иванопуло; за фанерой — жильцы
//    («Это за стеной. Фанера, как известно из физики, — лучший проводник звука»); у стены — «несгораемый шкаф»
//    («ударившись грудью об острый железный угол»), под ним ключ; рядом стоял «скелет, собственность студента
//    Иванопуло»; в нише — «лестница, шедшая винтом», в мезонин; в правом углу — комната Иванопуло: «точно такого
//    же размера, как и Колина, но зато угловая. Одна стена ее была каменная» (кирпич), голубая дверь (гл. XL)
//    с запиской «Буду не раньше 9 ч. Пантелей», окно в переулок, пол без матраца.
//  Мезонин: «Большая комната мезонина была разрезана фанерными перегородками на длинные ломти, в два аршина ширины
//    каждый» — пять пеналов с номерами на дверях, проход вдоль дверей, площадка винтовой лестницы справа:
//    № 1 — «крайний пенал слева»: Иван Андреевич с женой; № 2 — сонный жилец; № 3 — сплетники, ухом к фанере;
//    № 4 — Колин: «матрац в красную полоску, лежавший на четырех кирпичах», голубая шапочка на гвозде, рейсшина;
//    № 5 — Зверевы: «Там ржал примус и целовались».
//  Двор (перед домом): сарай, поленница, бельё, ворота в переулок (здесь «ряды новых студентов» штурмуют общежитие).
//
// Время: day (утро, по умолчанию; в гл. XVII — воскресный обед) · dream (видения гл. XVII) · dark (тёмный коридор: свет — от лестницы и спички) · evening (весенний вечер,
//   окна раскрыты, горят керосинки в палатке — гл. XXI) · night (дождь, газовый фонарь, «голубоватым аквариумным
//   светом уличного фонаря» — гл. XL).
// Флаги (куклы стоят там, куда их поставил флаг; при смене флага на том же этаже — идут):
//   ostap = cab | facade | stairs | corridor | safe | spiral | door | kick | in | passage | back | ivdoor | key | room |
//           window | sleep | lane
//   ipp   = cab | facade | stairs | corridor | snore | hit | safe | spiral | door | in | hat | talk | ivdoor | room |
//           window | sleep | lane | sill (у подоконника, гл. XL)
//   kolya = mat (на матраце с Лизой, «показывал ей рожки») | passage (шепчется с Остапом в проходе) | back (вернулся,
//           стоит в пенале) | door (провожает в проходе) | lane (у розового домика, гл. XXI) | pace (ходит вдоль матраца, гл. XVII)
//   liza  = mat | talk (к Ипполиту Матвеевичу) | shout («— Зверевы дураки!» — к стене пятого пенала) | curl («свернувшись
//           в узелок», гл. XVII) | cap (натягивает шапочку и уходит, гл. XVII)
//   door  = open — дверь Колиного пенала открыта;   cab = 1 (пролётка у дома) | go (уезжает вправо);
//   match = 1 — у Ипполита Матвеевича в руке горит спичка;   skel = 1 (скелет у кассы) | fall (падает на посетительницу);
//   beds  = 1 — газеты на полу комнаты Иванопуло и подушка-думка;   chairs = 1 | 2 | 3 — гамбсовские стулья у Иванопуло;
//   ripped = 1 — стулья вспороты;   chem = 1 — экс-химики дома (гитарист, соседка с бельём);
//   siege = 1 — у ворот новые студенты с чемоданами, экс-химики держат ворота;
//   pens  = 0 — убрать соседей из пеналов (по умолчанию все дома);   quarrel = 1 — перепалка: соседи у дверей;
//   primus = 0 — у Зверевых примус погашен;   lane = 0 — убрать милиционера и теннисистов.
//   гл. XVII: kolya = call («— Лиза, пойдем обедать!») | pace (ходит вдоль матраца) | stop («изумленно замолчал») |
//           preach («пылко заговорил») | dream (видит свиную котлету) | tolstoy («дрожащим голосом») | listen («Он
//           прислушался»);
//           liza = curl («свернувшись в узелок») | upright (спорит) | lopal («Лопал! Лопал! Лопал!») | cry («всплакнула») |
//           cap (натягивает голубую вязаную шапочку) | go (уходит по проходу) | lane (бежит по переулку) | gone (ушла:
//           шапочки на гвозде нет);
//           whisper = 1 — соседи прильнули к фанере; glee = 1 — «В пеналах громко ликовали»;
//           vision = bureau (чертежное бюро «Техносила») | canteen (столовая «Не укради») | cutlet («обширная свиная
//           котлета») | asparagus («граф ел спаржу») | meat («лопал, лопал, лопал!») — видения (время dream).
//   гл. XX (parts/shvarts20.ts): ipp = wait20 (ждёт Лизу у несгораемой кассы) | wreck20 (у Иванопуло, «измочаленная
//           фигура»); liza = meet20 (в шапочке — спустилась к кассе); ostap = stare20 («рассматривал… но ничего не
//           сказал»); pfefer = walk | ask | crawl — «искатель Пфеферкорнов»; passers = 1 — жильцы идут по коридору;
//           gram = 1 — граммофоны в пеналах; vision = spain (серенада) | kasha (рисовая кашица и сено) — время dream.
//   гл. XXIII и дальше: ix = lawn — Ипполит Матвеевич с «серебряным газончиком» (IPPOLIT_LAWN_HAT) вместо бритого;
//   гл. XXV (комната Иванопуло; куклы стоят лицом к зрителю): chairs = 4 — четвёртый стул, гарнитур расставлен по стенам;
//           ostap = by25 (стоит у нового стула) | sit25 (сидит на новом стуле) | squint25 («склонил голову набок и сощурил глаза») | scold25 (распекает);
//           ipp = in25 (входит) | stand25 (стоит перед Остапом) | report25 (сбивчивый доклад) | bow25 («стоял понурясь») |
//           shake25 («решительно замотал головой»); виды room25, chair4; метка chair4.
//   гл. XXI (parts/shvarts21.ts, время evening): spring = 1 (весна: створки, горшки, керосиновые лампочки) | singer = 1 |
//           kot = 1 | ivwin = open | agents = whistle | 4 | 6 | pay | bloknot = 1 | zapas = 1;
//           ostap = walk21 | egg21 | window21 | shout21 | room21 | boys21 | pay21 | comb21; ipp = walk21 | greet21 | hit21 |
//           elbow21 | fence21 | room21 | duel21 | sit21; kolya = pace21 | greet21 | hit21 | slap21 | neck21 | pocket21 | away21;
//           эффекты punch21, slap21, neck21, whistle; виды vrazhek21, okna21, singer, kot, stall21, ograda, window21, room21,
//           whistle21, boys21, ag0…ag5, bloknot, zapas; говорящие besp, malch, gonets.
//   гл. XL (parts/shvarts40.ts, время rain40 · night · dark): ix = vest | final — Ипполит Матвеевич последней главы;
//           iv40 = set — комната Иванопуло «на площадке» (в разрезе вдоль каменной стены); флаги, места, виды и
//           эффекты (…40) — в шапке parts/shvarts40.ts.
// Эффекты: shake — «Все фанерное сооружение затряслось»; clang — удар о кассу (касса вздрагивает).
// Виды говорящих (ostap, ipp, kolya, liza, levaya, pen2, pen3) следуют за куклой: при смене флагов кадр пересчитывается.
// Виды мест: wide, yard, chem, gate, facade, sign, cab, lane, fence, embassy, tennis, lamp, stairs, corridor, snore, safe,
//   key, skeleton, spiral, mez, pens, passage, door, pen4 (Колькина щель сверху), couple (Коля и Лиза на матраце вблизи),
//   mattress, zverev, primus, pen1, pen2v, pen3v, ivdoor, note, room, wall, window, sill, sleep, cushion, chairs;
//   гл. XVII: quarrel (Колькина щель сверху: Лиза на матраце, Коля ходит), cap (шапочка на гвозде), lanerun (Лиза бежит
//   по переулку), bureau, budget, canteen, menu, cutlet, tolstoy (видения); говорящий ivan — крайний пенал слева.
//   гл. XX: wait20, meet20, smell, gram, spain, balcony, kasha; говорящий pfefer.
// Кадры в пеналах снимаются изнутри пенала (камера у двери или у окна): фанера ближнего фасада — за камерой.
// (Разработка: ?hotdbg — красные бусины на местах меток.)

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Doll, type Pose } from '../../../src/stage3d/doll'
import { type Flags, type Kit, type V3 } from '../../../src/stage3d/kit'
import { canvasTex, mud, planks, plaster, roofTin, signTex, softDisc, speckle, stains, wallpaper } from '../../../src/stage3d/textures'
import { IPPOLIT_BALD_HAT, IPPOLIT_LAWN_HAT, KOLYA, LIZA, LIZA_CAP, OSTAP_DANDY } from './cast'
import { BEREMENNAYA, EKSHIMICHKA, EKSHIMIK, IVAN_ANDREEVICH, IZVOZCHIK16, MILITSIONER, NOVICHOK, SONYA, SOSEDKA, SPLETNIK, SPLETNITSA, TENNIS1, TENNIS2, ZVEREV, ZVEREVA } from './cast/ch16'
import { TOLSTOY } from './cast/ch17'
import { CAB_HORSE, cab, rollCab, type Cab } from './parts/cab'
import { hole, rep, room, sash, slab, tm, wallX, wallZ } from './parts/cutaway'
import { chairMats, gambsChair, type GambsParts } from './parts/gambs'
import { newsTex, seatLegs, suitcaseInHand } from './parts/luggage'
import { drape, rod, soft, taper, type P2 } from './parts/shapes'
import { SHVARTS20_CAST, SHVARTS20_VIEWS, shvarts20 } from './parts/shvarts20'
import { SHVARTS21_CAST, SHVARTS21_VIEWS, shvarts21, spots21 } from './parts/shvarts21'
import { SHVARTS30_CAST, hot30, shvarts30, spots30, views30, type Shvarts30At } from './parts/shvarts30'
import { SHVARTS40_CAST, SHVARTS40_VIEWS, shvarts40 } from './parts/shvarts40'

const D2R = Math.PI / 180
const INK = '#1c1915'
const RED = '#c8321f'
const SERIF = "'Old Standard TT', Georgia, serif"
const SANS = "'Oswald Variable', 'Oswald', 'Arial Narrow', sans-serif"
const HAND = "'Old Standard TT', Georgia, serif"

const clamp01 = (x: number) => Math.min(1, Math.max(0, x))

// ───────────── размеры ─────────────

/** Толщина наружных стен; внутренние грани боковых стен; задняя стена (переулок); срез (двор). */
const T = 0.3
const XL = -7.1
const XR = 7.1
const ZB = -4.6
const ZF = 1.6
/** Земля двора и переулка; полы и потолки этажей. */
const YG = -0.45
const F1 = 0
const C1 = 3.0
const F2 = 3.3
const C2 = 6.2
const FM = 6.5
const CM = 9.4
/** Конёк мезонина (фронтон на улицу) и свесы. */
const RIDGE = 11.0
/** Мезонин: внутренние грани; пеналы — «в два аршина ширины каждый» (1,42 м) и фанера в 3 см. */
const XM0 = -4.3
const XM1 = 4.3
const PEN_W = 1.424
const PEN_STEP = 1.454
const PEN_X = [0, 1, 2, 3, 4].map((i) => XM0 + i * PEN_STEP)
const penMid = (i: number) => PEN_X[i] + PEN_W / 2
/** Край пеналов (дальше — площадка винтовой лестницы), фасад пеналов (двери), высота фанеры. */
const PEN_END = XM0 + 5 * PEN_STEP - 0.03
const PZ = 0.0
const PH = 2.3
/** Потолок мезонина — только над задней частью (переднюю срезал разрез). */
const CEIL_Z = -2.0
/** Второй этаж: коридор вдоль двора (задняя фанера на z = CZ), комната Иванопуло в правом углу. */
const CZ = 0.3
const IV0 = 5.65
const IV_MID = (IV0 + XR) / 2
const IV_WIN = { x: IV_MID, y0: F2 + 0.85, w: 0.86, h: 1.55 }
const IV_DOOR = { z0: 0.45, z1: 1.25, h: 2.05 }
/** Парадная лестница: вдоль левой стены, от двери с улицы (низ, у задней стены) к двору (верх). */
const ST = { x0: XL, x1: -6.0, z0: -4.1, z1: 0.76, n: 18 }
const STEP_RISE = (F2 - F1) / ST.n
const STEP_RUN = (ST.z1 - ST.z0) / ST.n
const stairY = (z: number) => clamp01((z - ST.z0) / (ST.z1 - ST.z0)) * (F2 - F1)
/** Винтовая лестница — в нише за коридором, под площадкой мезонина. */
const SP = { x: 3.63, z: -0.4, r: 0.62, n: 18 }
const NICHE = { x0: 2.97, x1: 4.3, z0: -1.1 }
/** Несгораемый шкаф (касса) — у задней фанеры коридора. */
const SAFE = { x: 1.45, z: CZ + 0.03, w: 0.72, d: 0.56, h: 1.28 }
/** Дверь на улицу (сени) и окна фасада. */
const DOOR_ST = { x: -5.5, w: 0.96, h: 2.35 }
const WIN1 = [-3.6, -1.8, 0.4, 2.2, 4.6, 6.2]
const WIN2 = [-4.6, -1.5, 1.6, 3.63, 5.0, IV_WIN.x]
/** Переулок: тротуары, мостовая; посольская ограда, корт, башня. */
const LANE = { walk0: -4.9, walk1: -6.4, road1: -11.8, far1: -13.3, fence: -13.55 }
const COURT = { x0: -1.5, x1: 13.5, z0: -15.4, z1: -23.0, net: 6.0 }
const TOWER = { x0: 3.4, x1: 9.6, z0: -25.0, z1: -31.0, h: 9.4 }
/** Пролётка в переулке; фонарь; палатка. */
const CAB_AT = { x: -0.8, z: -8.7 }
const LAMP = { x: 8.1, z: -6.15 }
const STALL = { x: -7.4, z: -12.5 }
/** Ворота во двор — между домом и соседним (слева). */
const GATE = { x0: -9.5, x1: -7.4, z: -4.75 }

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

function fitText(ctx: CanvasRenderingContext2D, text: string, cx: number, cy: number, size: number, maxW: number, o: { weight?: number; color?: string; font?: string; italic?: boolean } = {}): void {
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

// ───────────── фактуры ─────────────

/** Фанера: листы с волокном, стыки, шляпки гвоздей. */
function plywoodTex(): THREE.CanvasTexture {
  return canvasTex('shv-plywood', 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#c9a874'
    ctx.fillRect(0, 0, w, h)
    for (let sheet = 0; sheet < 2; sheet++) {
      const x0 = sheet * 256
      ctx.fillStyle = `rgba(${150 + rnd() * 40},${110 + rnd() * 30},60,0.25)`
      ctx.fillRect(x0, 0, 256, h)
      for (let i = 0; i < 70; i++) {
        ctx.strokeStyle = `rgba(${rnd() < 0.5 ? '90,60,30' : '240,220,180'},${0.05 + rnd() * 0.12})`
        ctx.lineWidth = 0.8 + rnd() * 2
        ctx.beginPath()
        const x = x0 + rnd() * 256
        ctx.moveTo(x, 0)
        ctx.bezierCurveTo(x + (rnd() - 0.5) * 30, h * 0.3, x + (rnd() - 0.5) * 30, h * 0.7, x + (rnd() - 0.5) * 20, h)
        ctx.stroke()
      }
      // сучки-«глазки» шпона
      for (let i = 0; i < 3; i++) {
        ctx.fillStyle = 'rgba(110,70,30,0.35)'
        ctx.beginPath()
        ctx.ellipse(x0 + 30 + rnd() * 196, rnd() * h, 4 + rnd() * 6, 10 + rnd() * 14, 0, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.fillStyle = 'rgba(40,26,12,0.7)'
      ctx.fillRect(x0, 0, 3, h)
      for (let y = 18; y < h; y += 46) {
        ctx.fillStyle = 'rgba(40,36,30,0.85)'
        ctx.fillRect(x0 + 6, y, 3, 3)
        ctx.fillRect(x0 + 247, y + 20, 3, 3)
      }
    }
    ctx.fillStyle = 'rgba(40,26,12,0.5)'
    ctx.fillRect(0, h / 2, w, 2)
    stains(ctx, w, h, rnd, 9, 0.22, 0.25)
    speckle(ctx, w, h, rnd, 1600, 0.08)
  })
}

/** Кирпичная кладка («Одна стена ее была каменная»): кирпич, известковые швы, копоть. */
function brickTex(key: string, base = '#9a5a3e'): THREE.CanvasTexture {
  return canvasTex('shv-brick-' + key, 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#b8ab92'
    ctx.fillRect(0, 0, w, h)
    const bh = 32
    const bw = 85
    for (let row = 0; row * bh < h; row++) {
      const off = row % 2 ? bw / 2 : 0
      for (let x = -bw; x < w + bw; x += bw) {
        const c = new THREE.Color(base).multiplyScalar(0.78 + rnd() * 0.42)
        ctx.fillStyle = `rgb(${Math.round(c.r * 255)},${Math.round(c.g * 255)},${Math.round(c.b * 255)})`
        ctx.fillRect(x + off + 3, row * bh + 3, bw - 6, bh - 6)
        if (rnd() < 0.3) {
          ctx.fillStyle = 'rgba(30,20,14,0.25)'
          ctx.fillRect(x + off + 3 + rnd() * 40, row * bh + 3, 14 + rnd() * 20, bh - 6)
        }
      }
    }
    stains(ctx, w, h, rnd, 14, 0.25, 0.25)
    speckle(ctx, w, h, rnd, 3000, 0.12)
  })
}

/** Булыжная мостовая. */
function cobbleTex(): THREE.CanvasTexture {
  return canvasTex('shv-cobble', 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#4a4440'
    ctx.fillRect(0, 0, w, h)
    for (let y = 0; y < h; y += 22) {
      for (let x = (y / 22) % 2 ? -12 : 0; x < w; x += 24) {
        const v = 90 + rnd() * 70
        ctx.fillStyle = `rgb(${v},${v * 0.96},${v * 0.9})`
        ctx.beginPath()
        ctx.ellipse(x + 12 + (rnd() - 0.5) * 4, y + 11, 10 + rnd() * 2, 8.5 + rnd() * 2, rnd(), 0, Math.PI * 2)
        ctx.fill()
        ctx.fillStyle = 'rgba(255,250,240,0.16)'
        ctx.beginPath()
        ctx.ellipse(x + 9, y + 8, 5, 3, 0, 0, Math.PI * 2)
        ctx.fill()
      }
    }
    stains(ctx, w, h, rnd, 12, 0.22, 0.2)
  })
}

/** Тротуарные плиты. */
function flagTex(): THREE.CanvasTexture {
  return canvasTex('shv-flags', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#8a8478'
    ctx.fillRect(0, 0, w, h)
    for (let y = 0; y < h; y += 64)
      for (let x = (y / 64) % 2 ? -32 : 0; x < w; x += 64) {
        const v = 128 + rnd() * 30
        ctx.fillStyle = `rgb(${v},${v * 0.97},${v * 0.9})`
        ctx.fillRect(x + 2, y + 2, 60, 60)
      }
    stains(ctx, w, h, rnd, 8, 0.25, 0.2)
    speckle(ctx, w, h, rnd, 1400, 0.12)
  })
}

/** Корт: красная утрамбованная глина, белые линии (рисованные — без мерцания). */
function courtTex(): THREE.CanvasTexture {
  return canvasTex('shv-court', 512, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#a8452c'
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 30, 0.18, 0.35)
    speckle(ctx, w, h, rnd, 5000, 0.12)
    ctx.strokeStyle = 'rgba(244,240,228,0.95)'
    ctx.lineWidth = 4
    const m = 18
    ctx.strokeRect(m, m, w - 2 * m, h - 2 * m)
    ctx.beginPath()
    ctx.moveTo(m, m + 26)
    ctx.lineTo(w - m, m + 26)
    ctx.moveTo(m, h - m - 26)
    ctx.lineTo(w - m, h - m - 26)
    ctx.moveTo(w / 2 - 120, h / 2)
    ctx.lineTo(w / 2 + 120, h / 2)
    ctx.moveTo(w / 2 - 120, m + 26)
    ctx.lineTo(w / 2 - 120, h - m - 26)
    ctx.moveTo(w / 2 + 120, m + 26)
    ctx.lineTo(w / 2 + 120, h - m - 26)
    ctx.stroke()
  })
}

/** Матрасный тик «в красную полоску». */
function mattressTex(): THREE.CanvasTexture {
  return canvasTex('shv-mattress', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#e8dfca'
    ctx.fillRect(0, 0, w, h)
    for (let x = 0; x < w; x += 32) {
      ctx.fillStyle = RED
      ctx.fillRect(x + 4, 0, 10, h)
      ctx.fillStyle = '#8a2418'
      ctx.fillRect(x + 18, 0, 3, h)
    }
    for (let i = 0; i < w; i += 3) {
      ctx.fillStyle = `rgba(0,0,0,${0.02 + rnd() * 0.04})`
      ctx.fillRect(0, i, w, 1)
    }
    stains(ctx, w, h, rnd, 8, 0.2, 0.3)
  })
}

/** Записка на двери: «Буду не раньше 9 ч. Пантелей». */
function noteTex(): THREE.CanvasTexture {
  return canvasTex('shv-note', 256, 192, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#efe6cc'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = 'rgba(120,140,170,0.35)'
    ctx.lineWidth = 1
    for (let y = 28; y < h; y += 24) {
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.lineTo(w, y)
      ctx.stroke()
    }
    fitText(ctx, 'Буду', w / 2 - 50, 46, 36, 120, { font: HAND, italic: true, weight: 400, color: '#23304a' })
    fitText(ctx, 'не раньше 9 ч.', w / 2 + 6, 92, 34, 220, { font: HAND, italic: true, weight: 400, color: '#23304a' })
    fitText(ctx, 'Пантелей', w / 2 + 40, 146, 38, 170, { font: HAND, italic: true, weight: 400, color: '#23304a' })
    ctx.fillStyle = '#4a4440'
    ctx.beginPath()
    ctx.arc(w / 2, 10, 5, 0, Math.PI * 2)
    ctx.fill()
    stains(ctx, w, h, rnd, 4, 0.12, 0.3)
  })
}

/** Номер на двери пенала: «пенал № 2». */
function numTex(n: number): THREE.CanvasTexture {
  return canvasTex('shv-num-' + n, 96, 64, (ctx, w, h) => {
    ctx.fillStyle = '#e8e0c8'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = INK
    ctx.lineWidth = 3
    ctx.strokeRect(3, 3, w - 6, h - 6)
    fitText(ctx, `№ ${n}`, w / 2, h / 2 + 2, 38, w - 14, { font: SERIF })
  })
}

/** Небо и дальние крыши в окнах переулка нарисованы не будут — за окнами настоящая улица. Обои мезонина: */
function mezWallTex(): THREE.CanvasTexture {
  return wallpaper('#cbbd98', '#b8a882', '#8a7a5a')
}

/** Газета «Известия» для постели на полу. */
function izvestiaTex(): THREE.CanvasTexture {
  return canvasTex('shv-izv', 256, 320, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#ddd4bc'
    ctx.fillRect(0, 0, w, h)
    fitText(ctx, 'ИЗВЕСТИЯ', w / 2, 30, 36, w - 30, { font: SERIF })
    ctx.fillStyle = INK
    ctx.fillRect(10, 52, w - 20, 3)
    fitText(ctx, 'ТЕЛЕГРАММЫ', w / 2, 72, 18, w - 40, { font: SANS })
    for (let c = 0; c < 4; c++)
      for (let y = 90; y < h - 8; y += 5) {
        ctx.fillStyle = `rgba(40,34,28,${0.35 + rnd() * 0.3})`
        ctx.fillRect(10 + c * 60, y, 50 + rnd() * 4, 2)
      }
    stains(ctx, w, h, rnd, 6, 0.16, 0.3)
  })
}

/** Флаг «крохотной державы»: полосы и крест. */
function flagCloth(): THREE.CanvasTexture {
  return canvasTex('shv-flag', 128, 80, (ctx, w, h) => {
    ctx.fillStyle = '#e8e2d2'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#2e4a7a'
    ctx.fillRect(0, 0, w, h / 3)
    ctx.fillRect(0, (2 * h) / 3, w, h / 3)
    ctx.fillStyle = RED
    ctx.fillRect(w * 0.28, 0, w * 0.12, h)
    ctx.fillRect(0, h * 0.42, w, h * 0.16)
  })
}

// ───────────── материалы ─────────────

interface Mats {
  pink: THREE.Material
  pinkD: THREE.Material
  white: THREE.Material
  plaster: THREE.Material
  plasterD: THREE.Material
  ply: THREE.Material
  plyDoor: THREE.Material
  floor: THREE.Material
  floorMez: THREE.Material
  beam: THREE.Material
  ceil: THREE.Material
  brick: THREE.Material
  roof: THREE.Material
  frame: THREE.Material
  glass: THREE.Material
  iron: THREE.Material
  wood: THREE.Material
  woodD: THREE.Material
  brass: THREE.Material
  cloth: THREE.Material
  blanket: THREE.Material
  mattress: THREE.Material
  news: THREE.Material
  bone: THREE.Material
}

function mats(k: Kit): Mats {
  const pinkT = rep(plaster('#d9a097', { worn: 0.4, key: 'shv-pink' }), 1 / 3.2)
  return {
    pink: tm(k, pinkT, { rough: 0.95 }),
    pinkD: k.mat('#b98078', { rough: 0.95 }),
    white: k.mat('#ece4d2', { rough: 0.85 }),
    plaster: tm(k, rep(plaster('#d6ccb0', { worn: 0.5, key: 'shv-in' }), 1 / 2.6), { rough: 0.95 }),
    plasterD: tm(k, rep(plaster('#a99e86', { worn: 0.8, key: 'shv-dark' }), 1 / 2.4), { rough: 0.95 }),
    ply: tm(k, rep(plywoodTex(), 1 / 2.4, 1 / 2.4), { rough: 0.8 }),
    plyDoor: tm(k, rep(plywoodTex().clone(), 1 / 1.6, 1 / 2.2), { rough: 0.75 }),
    floor: tm(k, rep(planks('#6a4e34', { dir: 'h', n: 10, worn: 0.8, key: 'shv-floor' }), 1 / 2.2), { rough: 0.9 }),
    floorMez: tm(k, rep(planks('#7a5c3c', { dir: 'h', n: 12, worn: 0.6, key: 'shv-floor-m' }), 1 / 2.0), { rough: 0.9 }),
    beam: k.mat('#3a2c20', { rough: 0.9 }),
    ceil: tm(k, rep(plaster('#e0d8c2', { worn: 0.35, key: 'shv-ceil' }), 1 / 3), { rough: 1 }),
    brick: tm(k, rep(brickTex('iv'), 1 / 2.0), { rough: 0.95 }),
    roof: k.texN(roofTin('#4f5e4c'), 3, 3, { rough: 0.7, metal: 0.3 }),
    frame: k.mat('#ece6d6', { rough: 0.6 }),
    glass: k.mat('#9fb0b4', { rough: 0.06, metal: 0.4, transparent: true, opacity: 0.18 }),
    iron: k.mat('#2e2c2a', { rough: 0.45, metal: 0.55 }),
    wood: k.mat('#6a4a30', { rough: 0.7 }),
    woodD: k.mat('#3e2a1c', { rough: 0.7 }),
    brass: k.mat('#c9a24a', { rough: 0.3, metal: 0.8 }),
    cloth: k.mat('#e6dfcc', { rough: 1, side: THREE.DoubleSide }),
    blanket: k.mat('#5a5a5e', { rough: 1 }),
    mattress: tm(k, rep(mattressTex(), 1 / 0.5), { rough: 0.95 }),
    news: k.mat('#ffffff', { map: izvestiaTex(), rough: 1 }),
    bone: k.mat('#e8e0c8', { rough: 0.6 }),
  }
}

// ───────────── мелкие вещи ─────────────

/** Примус: латунный бачок на трёх ножках, горелка, кастрюля. Возвращает пламя (для «ржания»). */
function primus(k: Kit, parent: THREE.Object3D, x: number, y: number, z: number, M: Mats, lit = true): { flame: THREE.Mesh; glow: THREE.Sprite } {
  const g = k.group(x, y, z, { parent })
  k.lathe([[0.001, 0], [0.085, 0], [0.095, 0.05], [0.09, 0.11], [0.04, 0.14], [0.02, 0.16], [0.001, 0.16]], M.brass, 0, 0.06, 0, { parent: g })
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2
    rod(k, [Math.cos(a) * 0.07, 0.07, Math.sin(a) * 0.07], [Math.cos(a) * 0.11, 0, Math.sin(a) * 0.11], 0.006, M.iron, g, 4)
    rod(k, [Math.cos(a) * 0.03, 0.17, Math.sin(a) * 0.03], [Math.cos(a) * 0.1, 0.27, Math.sin(a) * 0.1], 0.006, M.iron, g, 4)
  }
  k.cyl(0.035, 0.035, 0.03, M.iron, 0, 0.16, 0, { parent: g })
  // кастрюля
  k.cyl(0.12, 0.11, 0.13, k.mat('#8a8a86', { rough: 0.4, metal: 0.6 }), 0, 0.27, 0, { parent: g })
  k.box(0.1, 0.012, 0.02, M.iron, 0.16, 0.37, 0, { parent: g })
  const flame = k.cyl(0.0, 0.06, 0.11, k.glow('#ffb24a', 0.85), 0, 0.17, 0, { parent: g, cast: false, seg: 10 })
  flame.visible = lit
  const glow = halo('#ff9a3a', 0.9, 0.45, g, [0, 0.22, 0])
  glow.visible = lit
  return { flame, glow }
}

/** Табурет. */
function stool(k: Kit, parent: THREE.Object3D, x: number, z: number, y: number, M: Mats, h = 0.46): void {
  const g = k.group(x, y, z, { parent })
  k.box(0.34, 0.04, 0.34, M.wood, 0, h - 0.04, 0, { parent: g })
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) k.box(0.04, h - 0.04, 0.04, M.woodD, sx * 0.13, 0, sz * 0.13, { parent: g })
}

/** Железная кровать с шишечками; along — вдоль Z (иначе вдоль X). */
function ironBed(k: Kit, parent: THREE.Object3D, x: number, z: number, y: number, M: Mats, o: { along?: boolean; w?: number; l?: number; blanket?: THREE.Material; pillow?: boolean } = {}): THREE.Group {
  // вдоль Z — изголовьем к задней стене (−Z)
  const g = k.group(x, y, z, { parent, ry: o.along ? -90 : 0 })
  const w = o.w ?? 0.85
  const l = o.l ?? 1.9
  const iron = k.mat('#3a3c40', { rough: 0.5, metal: 0.5 })
  const knob = k.mat('#c9a24a', { rough: 0.3, metal: 0.8 })
  for (const sx of [-1, 1]) {
    const hh = sx < 0 ? 1.0 : 0.75
    for (const sz of [-1, 1]) {
      k.cyl(0.016, 0.016, hh, iron, sx * (l / 2), 0, sz * (w / 2), { parent: g, seg: 6 })
      k.ball(0.028, knob, sx * (l / 2), hh + 0.02, sz * (w / 2), { parent: g, seg: 8 })
    }
    for (const yy of [0.4, hh - 0.04]) rod(k, [sx * (l / 2), yy, -w / 2], [sx * (l / 2), yy, w / 2], 0.012, iron, g, 5)
    for (let i = 1; i < 6; i++) rod(k, [sx * (l / 2), 0.4, -w / 2 + (w / 6) * i], [sx * (l / 2), hh - 0.04, -w / 2 + (w / 6) * i], 0.007, iron, g, 4)
  }
  for (const sz of [-1, 1]) rod(k, [-l / 2, 0.36, sz * (w / 2)], [l / 2, 0.36, sz * (w / 2)], 0.014, iron, g, 5)
  soft(k, l - 0.06, 0.14, w - 0.04, 0.04, o.blanket ?? M.blanket, 0, 0.36, 0, g)
  if (o.pillow !== false) soft(k, 0.4, 0.12, w - 0.16, 0.05, M.cloth, -l / 2 + 0.26, 0.49, 0, g)
  return g
}

/** Простой стол. */
function table(k: Kit, parent: THREE.Object3D, x: number, z: number, y: number, M: Mats, w = 0.9, d = 0.6, cloth?: THREE.Material): void {
  const g = k.group(x, y, z, { parent })
  k.box(w, 0.04, d, cloth ?? M.wood, 0, 0.72, 0, { parent: g })
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) k.box(0.05, 0.72, 0.05, M.woodD, sx * (w / 2 - 0.05), 0, sz * (d / 2 - 0.05), { parent: g })
}

/** Химическая посуда: реторта, колба, пробирки — экс-химики держат в ней цветы и керосин. */
function glassware(k: Kit, parent: THREE.Object3D, x: number, y: number, z: number, kind: 'retort' | 'flask' | 'beaker', flower = false): void {
  const glass = k.mat('#c8d6d2', { rough: 0.08, metal: 0.2, transparent: true, opacity: 0.5 })
  const g = k.group(x, y, z, { parent })
  if (kind === 'retort') {
    k.ball(0.07, glass, 0, 0.07, 0, { parent: g, cast: false })
    taper(k, [[0.04, 0.12, 0], [0.12, 0.16, 0], [0.24, 0.1, 0]], (t) => 0.025 - t * 0.016, glass, { parent: g, cast: false })
  } else if (kind === 'flask') {
    k.lathe([[0.001, 0], [0.07, 0.0], [0.075, 0.03], [0.03, 0.12], [0.018, 0.13], [0.018, 0.2], [0.022, 0.205], [0.001, 0.205]], glass, 0, 0, 0, { parent: g, cast: false })
  } else k.cyl(0.04, 0.035, 0.11, glass, 0, 0, 0, { parent: g, cast: false })
  if (flower) {
    const stem = k.mat('#4a5a34', { rough: 1 })
    for (let i = 0; i < 3; i++) {
      const a = i * 2.1
      rod(k, [0, kind === 'flask' ? 0.15 : 0.08, 0], [Math.cos(a) * 0.05, 0.32 + i * 0.03, Math.sin(a) * 0.05], 0.004, stem, g, 4)
      k.ball(0.022, k.mat(i === 1 ? RED : '#e8d8a0', { rough: 0.8 }), Math.cos(a) * 0.05, 0.33 + i * 0.03, Math.sin(a) * 0.05, { parent: g, cast: false, seg: 8 })
    }
  }
}

/** Фанерная дверь (полотно поворачивается вокруг петли у x = 0): в плоскости XY, лицом к +Z. */
function plyDoor(k: Kit, parent: THREE.Object3D, w: number, h: number, M: Mats, o: { num?: number; color?: THREE.Material } = {}): THREE.Group {
  const leaf = k.group(0, 0, 0, { parent })
  const m = o.color ?? M.plyDoor
  k.box(w - 0.02, h - 0.02, 0.035, m, w / 2, 0.01, 0, { parent: leaf })
  // филёнки-нащельники
  k.box(w - 0.06, 0.04, 0.012, M.woodD, w / 2, h * 0.5, 0.022, { parent: leaf, cast: false })
  k.box(0.035, 0.035, 0.05, M.brass, w - 0.1, 1.0, 0.03, { parent: leaf, cast: false })
  if (o.num) k.plane(0.13, 0.09, k.mat('#ffffff', { map: numTex(o.num), rough: 0.8 }), w / 2, h - 0.32, 0.019, { parent: leaf })
  return leaf
}

// ───────────── дом: стены, перекрытия, крыши ─────────────

interface Shell {
  litWindows: THREE.Mesh[]
  /** Окно Иванопуло — рама со стеклом отдельно (гл. XXI: окно распахивают) и вечерний свет в нём. */
  ivSash: THREE.Group
  ivLit: THREE.Mesh
}

function shell(k: Kit, M: Mats): Shell {
  const g = k.group()
  const litWindows: THREE.Mesh[] = []
  // фундамент-цоколь и задняя стена (фасад на переулок)
  const backHoles: P2[][] = [hole(DOOR_ST.x - DOOR_ST.w / 2, F1, DOOR_ST.w, DOOR_ST.h)]
  for (const x of WIN1) backHoles.push(hole(x - 0.45, 0.85, 0.9, 1.5))
  for (const x of WIN2) backHoles.push(hole(x - 0.43, F2 + 0.85, 0.86, 1.55))
  wallX(k, XL - T, XR + T, ZB, T, YG, FM, M.pink, backHoles, g)
  // боковые стены (от задней — внахлёст на сантиметр): левая — с окнами; правая — глухая (за ней кирпич Иванопуло)
  wallZ(k, XL - T, T, ZB - 0.01, ZF, YG, FM, M.pink, [hole(-2.6, F2 + 0.9, 0.86, 1.5), hole(-1.2, 0.9, 0.86, 1.5)], g)
  wallZ(k, XR, T, ZB - 0.01, ZF, YG, FM, M.pink, [], g)
  // цоколь — темнее, тяга между этажами, карниз, лопатки на углах (снаружи)
  const zo = ZB - T
  k.box(XR - XL + 2 * T + 0.08, 0.5, 0.06, M.pinkD, 0, YG, zo - 0.03, { parent: g })
  k.box(XR - XL + 2 * T + 0.1, 0.16, 0.12, M.white, 0, F2 - 0.24, zo - 0.06, { parent: g })
  k.box(XR - XL + 2 * T + 0.3, 0.12, 0.3, M.white, 0, FM - 0.24, zo - 0.13, { parent: g })
  k.box(XR - XL + 2 * T + 0.4, 0.1, 0.42, M.white, 0, FM - 0.12, zo - 0.19, { parent: g })
  for (const x of [XL - T + 0.22, XR + T - 0.22]) k.box(0.44, FM - YG - 0.6, 0.05, M.white, x, YG + 0.5, zo - 0.025, { parent: g })
  // наличники окон и двери (белые), сандрики над окнами второго этажа
  const surround = (x: number, y0: number, w: number, h: number, top = false) => {
    k.box(w + 0.24, 0.08, 0.06, M.white, x, y0 - 0.12, zo - 0.03, { parent: g })
    k.box(w + 0.18, 0.1, 0.05, M.white, x, y0 + h, zo - 0.025, { parent: g })
    for (const s of [-1, 1]) k.box(0.09, h + 0.1, 0.05, M.white, x + s * (w / 2 + 0.045), y0 - 0.04, zo - 0.025, { parent: g })
    if (top) k.box(w + 0.36, 0.08, 0.14, M.white, x, y0 + h + 0.16, zo - 0.07, { parent: g })
  }
  for (const x of WIN1) surround(x, 0.85, 0.9, 1.5)
  for (const x of WIN2) surround(x, F2 + 0.85, 0.86, 1.55, true)
  surround(DOOR_ST.x, F1, DOOR_ST.w, DOOR_ST.h)
  // рамы и стёкла
  for (const x of WIN1) sash(k, x, 0.85, 0.9, 1.5, ZB, T, M.frame, M.glass, g, { cols: 2, rows: 3 })
  const ivSash = k.group()
  for (const x of WIN2) sash(k, x, F2 + 0.85, 0.86, 1.55, ZB, T, M.frame, M.glass, x === IV_WIN.x ? ivSash : g, { cols: 2, rows: 3 })
  k.bake(ivSash)
  // окна в левой стене
  for (const [z, y] of [[-2.17, F2 + 0.9], [-0.77, 0.9]] as const) {
    const sg = k.group(XL - T / 2, 0, z, { parent: g, ry: 90 })
    k.box(0.86, 0.06, 0.08, M.frame, 0, y, 0, { parent: sg })
    k.box(0.86, 0.06, 0.08, M.frame, 0, y + 1.44, 0, { parent: sg })
    for (const s of [-1, 1]) k.box(0.06, 1.5, 0.08, M.frame, s * 0.4, y, 0, { parent: sg })
    k.box(0.04, 1.5, 0.05, M.frame, 0, y, 0, { parent: sg })
    k.plane(0.84, 1.48, M.glass, 0, y + 0.75, -0.012, { parent: sg })
  }
  // перекрытие над первым этажом: балка в разрезе, проём над лестницей
  const slabBeam = (y: number, d: number, holes: [number, number, number, number][]) => {
    // holes — [x0, x1, z0, z1]; перекрытие режется полосами по X
    const xs = [XL, ...holes.flatMap((h) => [h[0], h[1]]), XR]
    for (let i = 0; i < xs.length; i += 2) if (xs[i + 1] - xs[i] > 0.01) slab(k, xs[i], xs[i + 1], ZB, ZF, y, d, M.beam, g)
    for (const h of holes) {
      if (h[2] > ZB + 0.01) slab(k, h[0], h[1], ZB, h[2], y, d, M.beam, g)
      if (h[3] < ZF - 0.01) slab(k, h[0], h[1], h[3], ZF, y, d, M.beam, g)
    }
  }
  slabBeam(F2 - 0.036, F2 - C1 - 0.072, [[ST.x0, ST.x1, ST.z0 - 0.2, ST.z1 - 0.06]])
  slabBeam(FM - 0.036, FM - C2 - 0.072, [[NICHE.x0, NICHE.x1, NICHE.z0, CZ]])
  // цоколь-фундамент под полом первого этажа
  slab(k, XL, XR, ZB, ZF, F1 - 0.036, F1 - YG - 0.04, k.mat('#5a4c40', { rough: 1 }), g)

  // ── мезонин: стены, фронтон на улицу, потолок и кровля над задней частью ──
  const mzo = ZB - T
  const mBack: P2[][] = PEN_X.map((x) => hole(x + PEN_W / 2 - 0.32, FM + 0.95, 0.64, 1.05))
  mBack.push(hole(3.63 - 0.32, FM + 0.95, 0.64, 1.05))
  wallX(k, XM0 - T, XM1 + T, ZB, T, FM, CM, M.pink, mBack, g)
  wallZ(k, XM0 - T, T, ZB - 0.01, ZF, FM, CM, M.pink, [], g)
  wallZ(k, XM1, T, ZB - 0.01, ZF, FM, CM, M.pink, [], g)
  for (const h of mBack) {
    const x = (h[0][0] + h[2][0]) / 2
    sash(k, x, FM + 0.95, 0.64, 1.05, ZB, T, M.frame, M.glass, g, { cols: 2, rows: 2 })
    k.box(0.84, 0.07, 0.06, M.white, x, FM + 0.83, mzo - 0.03, { parent: g })
    k.box(0.8, 0.08, 0.05, M.white, x, FM + 2.0, mzo - 0.025, { parent: g })
  }
  // фронтон: треугольник над задней стеной, полукруглое слуховое окно, карниз
  k.extrude(
    [
      [XM0 - T - 0.2, 0],
      [XM1 + T + 0.2, 0],
      [0, RIDGE - CM],
    ],
    T,
    M.pink,
    0,
    CM,
    ZB,
    { parent: g, holes: [lune(0, 0.25, 0.5)] },
  )
  const tri = (ox: number, oy: number, dz: number) => {
    const L = Math.hypot(XM1 + T + 0.3, RIDGE - CM)
    const a = Math.atan2(RIDGE - CM, XM1 + T + 0.3)
    for (const s of [-1, 1]) {
      const b = k.box(L + 0.2, 0.12, 0.12, M.white, 0, 0, 0, { parent: g })
      b.geometry.translate(s * (L / 2), 0, 0)
      b.position.set(ox, oy, mzo - dz)
      b.rotation.z = -s * a
    }
  }
  tri(0, RIDGE + 0.02, 0.06)
  k.box(2 * (XM1 + T) + 0.6, 0.12, 0.2, M.white, 0, CM - 0.08, mzo - 0.1, { parent: g })
  const luneFrame = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.045, 6, 20, Math.PI), M.white)
  luneFrame.position.set(0, CM + 0.25, mzo - 0.03)
  g.add(luneFrame)
  const luneGlass = new THREE.Mesh(new THREE.CircleGeometry(0.48, 18, 0, Math.PI), M.glass)
  luneGlass.position.set(0, CM + 0.25, ZB - T / 2)
  g.add(luneGlass)
  // потолок мезонина (только над задней частью) и кровля
  slab(k, XM0, XM1, ZB, CEIL_Z, CM, 0.08, M.ceil, g, true)
  const half = XM1 + T + 0.35
  const rise = RIDGE - CM
  const slope = Math.hypot(half, rise)
  const ang = Math.atan2(rise, half)
  for (const s of [-1, 1]) {
    const r = k.box(slope, 0.08, CEIL_Z - (ZB - T - 0.35), M.roof, 0, 0, 0, { parent: g })
    r.geometry.translate(-s * (slope / 2), 0, 0)
    r.position.set(0, RIDGE + 0.1, (ZB - T - 0.35 + CEIL_Z) / 2)
    r.rotation.z = s * ang
  }
  // стропила в разрезе (над пеналами видны концы)
  for (const s of [-1, 1]) {
    const raf = k.box(slope, 0.14, 0.08, M.beam, 0, 0, 0, { parent: g })
    raf.geometry.translate(-s * (slope / 2), 0, 0)
    raf.position.set(0, RIDGE - 0.02, CEIL_Z + 0.06)
    raf.rotation.z = s * ang
  }
  // крыши крыльев: скаты наружу от стен мезонина
  for (const s of [-1, 1]) {
    const x0 = s * (XM1 + T)
    const x1 = s * (XR + T + 0.4)
    const top = FM + 1.1
    const bot = FM - 0.06
    const len = Math.hypot(x1 - x0, top - bot)
    const r = k.box(len, 0.08, ZF - (ZB - T - 0.4), M.roof, 0, 0, 0, { parent: g })
    r.geometry.translate(s * (len / 2), 0, 0)
    r.position.set(x0, top, (ZF + ZB - T - 0.4) / 2)
    r.rotation.z = -s * Math.atan2(top - bot, Math.abs(x1 - x0))
    // фронтончик крыла в разрезе — тёмный треугольник чердака
    k.extrude(
      [
        [0, 0],
        [x1 - x0, 0],
        [0, top - bot],
      ] as P2[],
      0.02,
      k.texN(planks('#5a4836', { dir: 'v', n: 8, worn: 1, key: 'shv-attic' }), 2, 1, { rough: 1 }),
      x0,
      bot,
      ZF - 0.05,
      { parent: g },
    )
  }
  // трубы
  const chimney = k.texN(brickTex('chim', '#8a5040'), 1, 3)
  for (const x of [-5.9, 5.4]) {
    k.box(0.55, 2.0, 0.55, chimney, x, FM + 0.2, -2.6, { parent: g })
    k.box(0.68, 0.12, 0.68, M.white, x, FM + 2.2, -2.6, { parent: g })
  }
  k.bake(g)
  // светятся вечером: окна второго этажа и мезонина (снаружи — тёплые прямоугольники)
  for (const x of [...WIN2, ...WIN1.slice(0, 3)]) {
    const y = WIN2.includes(x) ? F2 + 0.85 + 0.78 : 0.85 + 0.75
    const p = k.litPane(0.78, 1.42, x, y, ZB - T / 2 + 0.02, ['evening', 'night'], { color: '#f0c070', ry: 180 })
    litWindows.push(p)
  }
  return { litWindows, ivSash, ivLit: litWindows[WIN2.indexOf(IV_WIN.x)] }
}

/** Полукруглое окно (точки контура) с плоским низом на высоте v (в координатах фронтона). */
function lune(c: number, v: number, r: number, n = 14): P2[] {
  const pts: P2[] = [[c - r, v]]
  for (let i = 1; i < n; i++) {
    const a = Math.PI - (i / n) * Math.PI
    pts.push([c + Math.cos(a) * r, v + Math.sin(a) * r])
  }
  pts.push([c + r, v])
  return pts
}

// ───────────── первый этаж ─────────────

function groundFloor(k: Kit, M: Mats): void {
  const g = k.group()
  // перегородки: сени | комната гитариста | комната с бельём | кухня
  const parts = [-4.6, -0.75, 3.45]
  for (const x of parts) wallZ(k, x - 0.1, 0.2, ZB, ZF, F1, C1, M.plaster, [hole(ZB + 1.0, F1, 0.85, 2.05)], g)
  const wp1 = tm(k, rep(wallpaper('#c9bfa0', '#b5aa88', '#7a6a4a'), 1 / 1.4), { rough: 0.95 })
  const wp2 = tm(k, rep(wallpaper('#bcc2b0', '#a8b09c', '#6a7a6a'), 1 / 1.4), { rough: 0.95 })
  const winHoles = (xs: number[]) => xs.map((x) => hole(x - 0.45, 0.85, 0.9, 1.5))
  // сени
  room(k, { x0: XL, x1: -4.7, y0: F1, y1: C1, zb: ZB, zf: ZF, wall: M.plasterD, floor: M.floor, ceil: M.ceil, back: [hole(DOOR_ST.x - DOOR_ST.w / 2, F1, DOOR_ST.w, DOOR_ST.h)], left: [hole(-1.2, 0.9, 0.86, 1.5)], right: [hole(ZB + 1.0, F1, 0.85, 2.05)], base: M.woodD }, g)
  room(k, { x0: -4.5, x1: -0.85, y0: F1, y1: C1, zb: ZB, zf: ZF, wall: wp1, floor: M.floor, ceil: M.ceil, back: winHoles([-3.6, -1.8]), left: [hole(ZB + 1.0, F1, 0.85, 2.05)], right: [hole(ZB + 1.0, F1, 0.85, 2.05)], base: M.woodD }, g)
  room(k, { x0: -0.65, x1: 3.35, y0: F1, y1: C1, zb: ZB, zf: ZF, wall: wp2, floor: M.floor, ceil: M.ceil, back: winHoles([0.4, 2.2]), left: [hole(ZB + 1.0, F1, 0.85, 2.05)], right: [hole(ZB + 1.0, F1, 0.85, 2.05)], base: M.woodD }, g)
  room(k, { x0: 3.55, x1: XR, y0: F1, y1: C1, zb: ZB, zf: ZF, wall: M.plasterD, floor: M.floor, ceil: M.ceil, back: winHoles([4.6, 6.2]), left: [hole(ZB + 1.0, F1, 0.85, 2.05)], base: M.woodD }, g)

  // ── сени: дверь на улицу, вешалка, велосипед под лестницей ──
  const dg = k.group(DOOR_ST.x - DOOR_ST.w / 2, F1, ZB - 0.06, { parent: g })
  for (const s of [0, 1]) k.box(DOOR_ST.w / 2 - 0.02, DOOR_ST.h - 0.02, 0.05, k.mat('#5a3a26', { rough: 0.6 }), DOOR_ST.w / 4 + s * (DOOR_ST.w / 2), 0, 0, { parent: dg })
  // «МЕСТ НЕТ» — доска на двери со стороны улицы
  const mest = signTex('shv-mest', 2.4, 0.8, [{ text: 'МЕСТ НЕТ', size: 0.46, ls: 0.12 }], { bg: '#e2d8be', fg: INK, worn: 0.6 })
  k.plane(0.62, 0.2, k.mat('#ffffff', { map: mest, rough: 0.8 }), DOOR_ST.x, 1.55, ZB - 0.06 - 0.031, { parent: g, ry: 180 })
  // эмалевая табличка у двери: «Имени Семашко»
  const plaque = signTex('shv-plaque', 3.2, 1.2, [{ text: 'ОБЩЕЖИТИЕ', size: 0.24, ls: 0.12 }, { text: 'СТУДЕНТОВ-ХИМИКОВ', size: 0.2, ls: 0.06 }, { text: 'им. СЕМАШКО', size: 0.22, ls: 0.1 }], { bg: '#e8e2d2', fg: '#1e3a6a', border: '#1e3a6a', worn: 0.35 })
  k.plane(0.72, 0.27, k.mat('#ffffff', { map: plaque, rough: 0.5 }), DOOR_ST.x + 1.02, 1.9, ZB - T - 0.012, { parent: g, ry: 180 })
  for (let i = 0; i < 4; i++) k.box(0.03, 0.12, 0.03, M.woodD, XL + 0.05, 1.7, -0.2 + i * 0.25, { parent: g })
  drape(k, 0.36, 0.9, 3, 0.03, k.mat('#4a4440', { rough: 1, side: THREE.DoubleSide }), XL + 0.1, 1.76, 0.05, { parent: g, ry: 90 })
  bicycle(k, g, -5.3, -2.6, M)

  // ── комната гитариста: кровать, полка со склянками, стол с примусом ──
  ironBed(k, g, -3.4, -3.9, F1, M, { blanket: k.mat('#4a4a3e', { rough: 1 }) })
  const shelf = k.group(-1.6, 1.55, ZB + 0.16, { parent: g })
  k.box(1.2, 0.035, 0.26, M.wood, 0, 0, 0, { parent: shelf })
  for (const s of [-1, 1]) k.box(0.03, 0.18, 0.2, M.woodD, s * 0.55, -0.18, -0.02, { parent: shelf })
  glassware(k, shelf, -0.4, 0.035, 0, 'retort')
  glassware(k, shelf, -0.05, 0.035, 0.02, 'flask', true)
  glassware(k, shelf, 0.2, 0.035, -0.02, 'beaker')
  glassware(k, shelf, 0.38, 0.035, 0.02, 'flask')
  table(k, g, -1.9, -1.1, F1, M, 0.9, 0.6)
  primus(k, g, -1.75, F1 + 0.76, -1.15, M, false)
  stool(k, g, -2.6, -0.9, F1, M)
  // книги стопкой, гитара на стене
  for (let i = 0; i < 5; i++) k.box(0.24, 0.05, 0.17, k.mat(['#5a3a2a', '#3a4a5a', '#6a5a3a', '#4a3a3a', '#2a3a2a'][i], { rough: 0.8 }), -4.1 + (i % 2) * 0.02, F1 + i * 0.05, -0.4, { parent: g, ry: i * 9 })
  guitar(k, g, -4.4, 1.2, -1.6)
  // ── комната с бельём: верёвка с простынями, стол с утюгом, сундук ──
  rod(k, [-0.5, 2.15, -2.8], [3.2, 2.15, -2.6], 0.006, M.woodD, g, 4)
  for (const [x, w] of [[0.3, 0.7], [1.3, 0.5], [2.3, 0.8]] as const) drape(k, w, 0.9, 2, 0.02, M.cloth, x, 2.12, -2.72 + x * 0.04, { parent: g })
  table(k, g, 1.0, -0.7, F1, M, 1.1, 0.6, k.mat('#d8d0bc', { rough: 1 }))
  const iron = k.group(1.15, F1 + 0.76, -0.7, { parent: g })
  k.extrude([[0, 0], [0.2, 0], [0.16, 0.05], [0.0, 0.05]], 0.1, M.iron, -0.1, 0, 0.05, { parent: iron })
  rod(k, [-0.06, 0.07, 0], [0.08, 0.07, 0], 0.012, M.woodD, iron, 5)
  k.box(0.8, 0.45, 0.45, k.mat('#6a4a2a', { rough: 0.7 }), 2.6, F1, -4.1, { parent: g })
  for (const s of [-1, 1]) k.box(0.04, 0.46, 0.47, M.iron, 2.6 + s * 0.3, F1, -4.1, { parent: g })
  glassware(k, g, 0.4, 0.85 + 0.04, ZB + 0.18, 'flask', true)
  ironBed(k, g, 2.4, -0.3, F1, M, { along: true, w: 0.8, l: 1.8, blanket: k.mat('#7a6a5a', { rough: 1 }) })
  // ── кухня: плита с трубой, стол с тремя примусами, рукомойник, вёдра ──
  const stove = k.texN(brickTex('stove', '#a46a50'), 2, 1)
  k.box(1.3, 0.8, 0.7, stove, 6.3, F1, -3.9, { parent: g })
  k.box(1.34, 0.04, 0.74, M.iron, 6.3, F1 + 0.8, -3.9, { parent: g })
  k.box(0.3, C1 - 0.85, 0.3, stove, 6.75, F1 + 0.84, -4.25, { parent: g })
  table(k, g, 4.7, -2.2, F1, M, 1.3, 0.6)
  for (const x of [4.3, 4.75, 5.2]) primus(k, g, x, F1 + 0.76, -2.2, M, false)
  k.box(0.4, 0.9, 0.3, M.woodD, 3.95, F1, -0.4, { parent: g })
  k.cyl(0.16, 0.12, 0.26, k.mat('#8a8a86', { rough: 0.4, metal: 0.6 }), 3.95, F1 + 1.3, -0.4, { parent: g })
  for (const [x, z] of [[5.6, -0.6], [6.0, -0.4]] as const) k.cyl(0.14, 0.11, 0.3, k.mat('#6a6a66', { rough: 0.5, metal: 0.5 }), x, F1, z, { parent: g })
  k.bake(g)
}

function bicycle(k: Kit, parent: THREE.Object3D, x: number, z: number, M: Mats): void {
  const g = k.group(x, F1, z, { parent, ry: 90 })
  const tyre = k.mat('#1a1816', { rough: 0.8 })
  for (const s of [-1, 1]) {
    const w = new THREE.Mesh(new THREE.TorusGeometry(0.33, 0.018, 6, 22), tyre)
    w.position.set(s * 0.52, 0.34, 0)
    g.add(w)
  }
  rod(k, [-0.52, 0.34, 0], [0.0, 0.62, 0], 0.014, M.iron, g, 5)
  rod(k, [0.0, 0.62, 0], [0.4, 0.64, 0], 0.014, M.iron, g, 5)
  rod(k, [0.4, 0.64, 0], [0.52, 0.34, 0], 0.014, M.iron, g, 5)
  rod(k, [-0.1, 0.34, 0], [0.4, 0.64, 0], 0.014, M.iron, g, 5)
  rod(k, [-0.52, 0.34, 0], [-0.1, 0.34, 0], 0.012, M.iron, g, 5)
  rod(k, [0.4, 0.64, 0], [0.38, 0.86, 0], 0.012, M.iron, g, 5)
  rod(k, [0.38, 0.86, -0.22], [0.38, 0.86, 0.22], 0.012, M.iron, g, 5)
  k.box(0.2, 0.05, 0.1, k.mat('#2a2018', { rough: 0.6 }), -0.08, 0.74, 0, { parent: g })
}

function guitar(k: Kit, parent: THREE.Object3D, x: number, y: number, z: number): THREE.Group {
  const g = k.group(x, y, z, { parent, ry: 90 })
  const wood = k.mat('#a8743a', { rough: 0.4 })
  k.ball(0.17, wood, 0, 0, 0, { parent: g, scale: [1, 1.25, 0.32] })
  k.ball(0.13, wood, 0, 0.26, 0, { parent: g, scale: [1, 1.1, 0.32] })
  k.cyl(0.045, 0.045, 0.012, k.mat('#1a1410', { rough: 0.5 }), 0, 0.12, 0.05, { parent: g, rx: 90 })
  k.box(0.05, 0.55, 0.03, k.mat('#3a2418', { rough: 0.5 }), 0, 0.36, 0, { parent: g })
  k.box(0.08, 0.14, 0.035, k.mat('#3a2418', { rough: 0.5 }), 0, 0.9, 0, { parent: g })
  // красный бант на грифе
  k.box(0.1, 0.05, 0.02, k.mat(RED, { rough: 0.8 }), 0, 0.82, 0.03, { parent: g, cast: false })
  return g
}

// ───────────── второй этаж ─────────────

interface Second {
  safe: THREE.Group
  key: THREE.Mesh
  ivDoor: THREE.Group
  note: THREE.Mesh
  skeleton: THREE.Group
}

function secondFloor(k: Kit, M: Mats): Second {
  const g = k.group()
  // ── парадная лестница вдоль левой стены: ступени на косоурах, под лестницей — пусто (там велосипед) ──
  const tread = k.mat('#8a6a48', { rough: 0.7 })
  const riser = k.mat('#6a4e34', { rough: 0.75 })
  const stringer = k.mat('#5a4230', { rough: 0.7 })
  const sw = ST.x1 - ST.x0
  for (let i = 0; i < ST.n; i++) {
    const z = ST.z0 + i * STEP_RUN
    k.box(sw - 0.1, STEP_RISE - 0.03, 0.025, riser, (ST.x0 + ST.x1) / 2, F1 + STEP_RISE * i, z + 0.012, { parent: g })
    k.box(sw - 0.06, 0.035, STEP_RUN + 0.04, tread, (ST.x0 + ST.x1) / 2, F1 + STEP_RISE * (i + 1) - 0.035, z + STEP_RUN / 2, { parent: g })
  }
  // косоуры — наклонные доски по обе стороны
  const run = Math.hypot(ST.z1 - ST.z0, F2 - F1)
  const slopeA = Math.atan2(F2 - F1, ST.z1 - ST.z0)
  for (const x of [ST.x0 + 0.03, ST.x1 - 0.03]) {
    const b = k.box(0.05, 0.3, run + 0.1, stringer, 0, 0, 0, { parent: g })
    b.geometry.translate(0, -0.25, (run + 0.1) / 2 - 0.05)
    b.position.set(x, F1 + 0.05, ST.z0)
    b.rotation.x = -slopeA
  }
  // перила с балясинами
  for (let i = 0; i <= ST.n; i += 2) {
    const z = ST.z0 + i * STEP_RUN + 0.1
    k.box(0.04, 0.9, 0.04, M.woodD, ST.x1 - 0.06, F1 + STEP_RISE * i, z, { parent: g })
  }
  rod(k, [ST.x1 - 0.06, F1 + 0.9, ST.z0], [ST.x1 - 0.06, F2 + 0.9, ST.z1], 0.03, M.wood, g, 6)
  // площадка второго этажа у верха лестницы, перила вокруг проёма
  rod(k, [ST.x1 - 0.06, F2 + 0.9, ST.z1], [ST.x1 - 0.06, F2 + 0.9, ST.z1 + 0.3], 0.03, M.wood, g, 6)
  // ── коридор: пол (площадка у верха лестницы — отдельно), потолок, задняя фанера с дверями, ниша ──
  slab(k, ST.x1, IV0 - 0.03, CZ - 0.02, ZF, F2, 0.03, M.floor, g)
  slab(k, XL, ST.x1, ST.z1 + 0.012, ZF, F2, 0.03, M.floor, g)
  slab(k, XL, IV0 - 0.03, CZ - 0.02, ZF, C2 - 0.03, 0.03, M.plasterD, g, true)
  slab(k, ST.x1, IV0 - 0.03, ZB, CZ - 0.04, F2, 0.03, M.floor, g)
  // стена-фанера вдоль коридора с дверными проёмами (и проёмом ниши)
  const doors = [-4.5, -1.0, 0.35, 4.95]
  const frontHoles: P2[][] = doors.map((x) => hole(x - 0.38, F2, 0.76, 2.0))
  frontHoles.push(hole(NICHE.x0, F2, NICHE.x1 - NICHE.x0, C2 - F2 - 0.01))
  wallX(k, ST.x1, IV0 - 0.03, CZ - 0.03, 0.03, F2, C2, M.ply, frontHoles, g)
  for (const x of doors) {
    const fr = k.group(x - 0.38, F2, CZ + 0.012, { parent: g })
    plyDoor(k, fr, 0.76, 2.0, M)
    k.box(0.86, 0.06, 0.05, M.woodD, 0.38, 2.0, 0, { parent: fr })
  }
  // визитная карточка на одной двери, бумажка «стучать» — на другой
  k.plane(0.09, 0.06, k.mat('#ece6d6', { rough: 0.9 }), -1.0, F2 + 1.55, CZ + 0.05, { parent: g })
  // ниша винтовой лестницы
  wallZ(k, NICHE.x0 - 0.03, 0.03, NICHE.z0, CZ, F2, C2, M.ply, [], g)
  wallZ(k, NICHE.x1, 0.03, NICHE.z0, CZ, F2, C2, M.ply, [], g)
  wallX(k, NICHE.x0, NICHE.x1, NICHE.z0 - 0.03, 0.03, F2, C2, M.ply, [], g)
  spiral(k, g, M)
  // ── комната Иванопуло: фанера слева (с голубой дверью), кирпич справа, окно в переулок ──
  wallZ(k, IV0 - 0.03, 0.03, ZB, ZF, F2, C2, M.ply, [hole(IV_DOOR.z0, F2, IV_DOOR.z1 - IV_DOOR.z0, IV_DOOR.h)], g)
  const ivWall = tm(k, rep(plaster('#cdbf9e', { worn: 0.7, key: 'shv-iv' }), 1 / 2.2), { rough: 0.95 })
  // кирпич — на внутренней грани правой стены
  wallZ(k, XR - 0.026, 0.02, ZB + 0.006, ZF, F2, C2, M.brick, [], g, false)
  wallX(k, IV0, XR - 0.03, ZB + 0.006 + 0.02, 0.02, F2, C2, ivWall, [hole(IV_WIN.x - IV_WIN.w / 2, IV_WIN.y0, IV_WIN.w, IV_WIN.h)], g, false)
  slab(k, IV0, XR, ZB, ZF, F2, 0.03, tm(k, rep(planks('#7a5a3a', { dir: 'v', n: 6, worn: 1.0, key: 'shv-ivfloor' }), 1 / 1.45, 1 / 2.4), { rough: 0.95 }), g)
  slab(k, IV0, XR, ZB, ZF, C2 - 0.03, 0.03, M.ceil, g, true)
  // голая лампочка на шнуре, гвоздь с вешалкой, стопка книг, склянка на подоконнике
  rod(k, [IV_MID, C2, -1.4], [IV_MID, C2 - 0.6, -1.4], 0.004, M.iron, g, 3)
  k.ball(0.04, k.mat('#f2ead2', { rough: 0.3, emissive: '#000000' }), IV_MID, C2 - 0.66, -1.4, { parent: g, cast: false })
  for (let i = 0; i < 4; i++) k.box(0.26, 0.06, 0.18, k.mat(['#4a3a2a', '#5a4a38', '#3a3a4a', '#6a4a30'][i], { rough: 0.8 }), XR - 0.2, F2 + i * 0.06, -3.6, { parent: g, ry: i * 11 })
  glassware(k, g, IV_WIN.x + 0.25, IV_WIN.y0 + 0.04, ZB + 0.12, 'flask')
  k.box(0.04, 0.04, 0.06, M.iron, IV0 + 0.04, F2 + 1.75, -2.4, { parent: g })
  // голубая дверь (гл. XL: «он прокрался к голубой двери») — петли у z0, лицом в коридор (−X), открывается в комнату
  const ivDoor = k.group(IV0 - 0.015, F2, IV_DOOR.z0, { parent: k.root, ry: -90 })
  plyDoor(k, ivDoor, IV_DOOR.z1 - IV_DOOR.z0, IV_DOOR.h, M, { color: k.mat('#5a7aa8', { rough: 0.6 }) })
  // записка — на стороне коридора
  const note = k.plane(0.16, 0.12, k.mat('#ffffff', { map: noteTex(), rough: 0.9 }), (IV_DOOR.z1 - IV_DOOR.z0) / 2, 1.5, 0.0205, { parent: ivDoor })
  // ── несгораемый шкаф (касса): «острый железный угол», под ним ключ ──
  const safe = k.group(SAFE.x, F2, SAFE.z + SAFE.d / 2, { parent: k.root })
  const green = k.mat('#3e4a3e', { rough: 0.45, metal: 0.45 })
  k.box(SAFE.w, SAFE.h, SAFE.d, green, 0, 0.09, 0, { parent: safe })
  k.box(SAFE.w - 0.1, SAFE.h - 0.12, 0.02, k.mat('#34403a', { rough: 0.4, metal: 0.5 }), 0, 0.15, SAFE.d / 2 + 0.008, { parent: safe })
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) k.box(0.07, 0.09, 0.07, M.iron, sx * (SAFE.w / 2 - 0.06), 0, sz * (SAFE.d / 2 - 0.06), { parent: safe })
  k.cyl(0.05, 0.05, 0.03, M.brass, 0.12, 0.8, SAFE.d / 2 + 0.018, { parent: safe, rx: 90 })
  k.box(0.04, 0.07, 0.012, M.brass, -0.12, 0.85, SAFE.d / 2 + 0.024, { parent: safe })
  k.box(0.26, 0.07, 0.01, M.brass, 0, SAFE.h - 0.12, SAFE.d / 2 + 0.022, { parent: safe, cast: false })
  const key = k.box(0.09, 0.012, 0.022, M.brass, 0.1, 0.006, SAFE.d / 2 - 0.08, { parent: safe, cast: false })
  // ── скелет «с Сухаревки» (из рассказа Остапа) — стоит на подставке рядом с кассой ──
  const skeleton = skeletonFig(k, M)
  skeleton.position.set(SAFE.x + 0.85, F2, CZ + 0.32)
  k.bake(g)
  return { safe, key, ivDoor, note, skeleton }
}

/** Винтовая лестница: столб, клиновые ступени, поручень по винту. */
function spiral(k: Kit, parent: THREE.Object3D, M: Mats): void {
  const g = k.group(SP.x, F2, SP.z, { parent })
  const rise = (FM - F2) / SP.n
  k.cyl(0.07, 0.07, FM - F2 + 1.0, M.iron, 0, 0, 0, { parent: g, seg: 10 })
  const stepM = k.mat('#4a3e34', { rough: 0.6, metal: 0.3 })
  for (let i = 0; i < SP.n; i++) {
    const a = (-90 + i * 22) * D2R
    const st = k.extrude([[0, -0.08], [SP.r, -0.2], [SP.r, 0.2], [0, 0.08]], 0.04, stepM, 0, rise * (i + 1), 0, { parent: g, rx: -90 })
    st.rotation.set(-Math.PI / 2, 0, a)
    st.position.y = rise * (i + 1)
    k.cyl(0.012, 0.012, 0.9, M.iron, Math.cos(a) * (SP.r - 0.03), rise * (i + 1), -Math.sin(a) * (SP.r - 0.03), { parent: g, seg: 5, cast: false })
  }
  const pts: V3[] = []
  for (let i = 0; i <= SP.n; i++) {
    const a = (-90 + i * 22) * D2R
    pts.push([Math.cos(a) * (SP.r - 0.03), rise * (i + 1) + 0.9, -Math.sin(a) * (SP.r - 0.03)])
  }
  taper(k, pts, 0.022, M.iron, { parent: g, seg: 60, sides: 6 })
}

/** Скелет на подставке: череп, позвоночник, рёбра, таз, руки и ноги. Поворачивается вокруг основания (падает). */
function skeletonFig(k: Kit, M: Mats): THREE.Group {
  const root = k.group(0, 0, 0)
  const g = k.group(0, 0, 0, { parent: root })
  const b = M.bone
  k.cyl(0.18, 0.2, 0.04, M.iron, 0, 0, 0, { parent: root })
  k.cyl(0.012, 0.012, 1.0, M.iron, 0, 0.04, -0.08, { parent: root })
  // ноги
  for (const s of [-1, 1]) {
    rod(k, [s * 0.09, 0.95, 0], [s * 0.1, 0.52, 0.02], 0.022, b, g, 6)
    rod(k, [s * 0.1, 0.5, 0.02], [s * 0.1, 0.1, 0], 0.018, b, g, 6)
    k.ball(0.03, b, s * 0.1, 0.51, 0.02, { parent: g, seg: 8 })
    k.box(0.07, 0.03, 0.14, b, s * 0.1, 0.05, 0.04, { parent: g })
  }
  // таз, позвоночник, рёбра
  k.ball(0.13, b, 0, 0.98, 0, { parent: g, scale: [1, 0.5, 0.6], seg: 10 })
  for (let i = 0; i < 9; i++) k.ball(0.022, b, 0, 1.06 + i * 0.06, -0.03, { parent: g, seg: 6 })
  for (let i = 0; i < 6; i++) {
    const r = new THREE.Mesh(new THREE.TorusGeometry(0.11 - Math.abs(i - 2.5) * 0.01, 0.009, 4, 14, Math.PI * 1.6), b)
    r.rotation.x = Math.PI / 2
    r.rotation.z = Math.PI * 0.7
    r.position.set(0, 1.22 + i * 0.055, 0.0)
    r.castShadow = true
    g.add(r)
  }
  // ключицы и руки
  rod(k, [-0.15, 1.56, 0.0], [0.15, 1.56, 0.0], 0.012, b, g, 5)
  for (const s of [-1, 1]) {
    rod(k, [s * 0.16, 1.55, 0], [s * 0.2, 1.24, 0.02], 0.016, b, g, 5)
    rod(k, [s * 0.2, 1.22, 0.02], [s * 0.22, 0.96, 0.06], 0.013, b, g, 5)
    k.ball(0.028, b, s * 0.22, 0.92, 0.06, { parent: g, scale: [0.8, 1.3, 0.5], seg: 8 })
  }
  // череп с глазницами
  k.cyl(0.018, 0.018, 0.08, b, 0, 1.58, -0.02, { parent: g })
  k.ball(0.095, b, 0, 1.75, 0, { parent: g, scale: [0.9, 1.05, 1.05], seg: 12 })
  k.box(0.1, 0.05, 0.08, b, 0, 1.62, 0.04, { parent: g })
  for (const s of [-1, 1]) k.ball(0.022, k.mat('#1a1612', { rough: 1 }), s * 0.035, 1.76, 0.085, { parent: g, seg: 8, cast: false })
  k.bake(g)
  return root
}

// ───────────── мезонин: пять пеналов ─────────────

interface Mez {
  plywood: THREE.Group
  kolDoor: THREE.Group
  flame: { flame: THREE.Mesh; glow: THREE.Sprite }
  primusLight: THREE.PointLight
  cap: THREE.Object3D
}

function mezzanine(k: Kit, M: Mats): Mez {
  const g = k.group()
  const wall = tm(k, rep(mezWallTex(), 1 / 1.4), { rough: 0.95 })
  // пол (с проёмом винтовой лестницы на площадке справа), обои по наружным стенам
  slab(k, XM0, NICHE.x0, ZB, ZF, FM, 0.03, M.floorMez, g)
  slab(k, NICHE.x0, XM1, ZB, NICHE.z0, FM, 0.03, M.floorMez, g)
  slab(k, NICHE.x0, XM1, CZ, ZF, FM, 0.03, M.floorMez, g)
  wallX(k, XM0 + 0.006, XM1 - 0.006, ZB + 0.026, 0.02, FM, CM, wall, [...PEN_X.map((x) => hole(x + PEN_W / 2 - 0.32, FM + 0.95, 0.64, 1.05)), hole(3.63 - 0.32, FM + 0.95, 0.64, 1.05)], g, false)
  wallZ(k, XM0 + 0.006, 0.02, ZB + 0.006, ZF, FM, CM, wall, [], g, false)
  wallZ(k, XM1 - 0.026, 0.02, ZB + 0.006, ZF, FM, CM, wall, [], g, false)
  k.bake(g)

  // фанера: перегородки вдоль Z и фасад пеналов с дверями — одна группа (трясётся целиком)
  const ply = k.group()
  const parts = [1, 2, 3, 4].map((i) => PEN_X[i] - 0.03).concat([PEN_END])
  for (const x of parts) wallZ(k, x, 0.03, ZB + 0.03, PZ - 0.016, FM, FM + PH, M.ply, [], ply)
  const doorW = 0.68
  const holes = PEN_X.map((x) => hole(x + 0.36, FM, doorW, 2.0))
  wallX(k, XM0 + 0.03, PEN_END + 0.03, PZ, 0.03, FM, FM + PH, M.ply, holes, ply)
  // косяки, наличники; двери с номерами (Колина — четвёртая — открывается)
  let kolDoor: THREE.Group | null = null
  PEN_X.forEach((x, i) => {
    const fr = k.group(x + 0.36, FM, PZ + 0.004, { parent: ply })
    k.box(doorW + 0.1, 0.05, 0.04, M.woodD, doorW / 2, 2.0, 0.0, { parent: fr })
    for (const jx of [-0.025, doorW + 0.025]) k.box(0.05, 2.0, 0.04, M.woodD, jx, 0, 0.0, { parent: fr })
    const hinge = k.group(0, 0, 0.0, { parent: fr })
    plyDoor(k, hinge, doorW, 2.0, M, { num: i + 1 })
    if (i === 3) kolDoor = hinge
  })
  // верх фанеры — обвязочный брусок
  k.box(PEN_END - XM0, 0.05, 0.05, M.woodD, (XM0 + PEN_END) / 2, FM + PH, PZ - 0.015, { parent: ply })
  k.root.add(ply)

  // площадка винтовой лестницы: перила вокруг проёма
  for (const [a, b] of [[[NICHE.x0 + 0.05, NICHE.z0], [NICHE.x0 + 0.05, CZ]], [[NICHE.x0 + 0.05, NICHE.z0], [NICHE.x1 - 0.05, NICHE.z0]]] as [P2, P2][]) {
    rod(k, [a[0], FM + 0.9, a[1]], [b[0], FM + 0.9, b[1]], 0.02, M.iron, g, 5)
    for (let t = 0; t <= 1.001; t += 0.25) k.cyl(0.012, 0.012, 0.9, M.iron, a[0] + (b[0] - a[0]) * t, FM, a[1] + (b[1] - a[1]) * t, { parent: g, seg: 5 })
  }
  // бочка с водой и швабра на площадке
  k.cyl(0.24, 0.22, 0.62, k.mat('#5a4430', { rough: 0.8 }), 3.95, FM, -3.6, { parent: g })

  const S = k.group()
  // ── № 1: Иван Андреевич с женой — кровать, стол, клетка с канарейкой, одежда на гвоздях ──
  {
    const x0 = PEN_X[0]
    ironBed(k, S, x0 + 0.48, -3.55, FM, M, { along: true, w: 0.82, l: 1.85, blanket: k.mat('#6a4a5a', { rough: 1 }) })
    table(k, S, x0 + 1.05, -1.6, FM, M, 0.5, 0.5, k.mat('#d8d0bc', { rough: 1 }))
    stool(k, S, x0 + 0.95, -2.3, FM, M)
    const cage = k.group(x0 + 1.05, FM + 0.76, -1.6, { parent: S })
    k.cyl(0.1, 0.1, 0.02, M.brass, 0, 0, 0, { parent: cage })
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2
      k.cyl(0.003, 0.003, 0.22, M.brass, Math.cos(a) * 0.095, 0.02, Math.sin(a) * 0.095, { parent: cage, seg: 3, cast: false })
    }
    k.ball(0.1, M.brass, 0, 0.24, 0, { parent: cage, scale: [1, 0.35, 1] })
    k.ball(0.025, k.mat('#e8c84a', { rough: 0.6 }), 0, 0.1, 0, { parent: cage, cast: false })
    drape(k, 0.4, 0.9, 3, 0.03, k.mat('#5a4a5e', { rough: 1, side: THREE.DoubleSide }), x0 + 0.08, FM + 1.9, -0.9, { parent: S, ry: 90 })
  }
  // ── № 2: сонный жилец — раскладная койка, будильник на ящике, сапоги ──
  {
    const x0 = PEN_X[1]
    ironBed(k, S, x0 + 0.62, -3.3, FM, M, { along: true, w: 0.72, l: 1.85, blanket: k.mat('#3a4a5a', { rough: 1 }) })
    k.box(0.4, 0.4, 0.3, M.wood, x0 + 1.15, FM, -2.0, { parent: S })
    k.cyl(0.05, 0.05, 0.04, M.brass, x0 + 1.15, FM + 0.45, -2.0, { parent: S, rx: 90 })
    for (const s of [-1, 1]) k.box(0.1, 0.32, 0.22, k.mat('#1d1915', { rough: 0.6 }), x0 + 1.05 + s * 0.07, FM, -1.3, { parent: S })
  }
  // ── № 3: сплетники — два табурета у стены четвёртого пенала, сундук, самовар ──
  {
    const x0 = PEN_X[2]
    stool(k, S, x0 + 1.15, -2.9, FM, M)
    k.box(0.9, 0.5, 0.5, k.mat('#5a3e2a', { rough: 0.7 }), x0 + 0.5, FM, -4.2, { parent: S })
    table(k, S, x0 + 0.35, -1.5, FM, M, 0.5, 0.55)
    k.lathe([[0.001, 0], [0.1, 0], [0.13, 0.06], [0.14, 0.2], [0.1, 0.3], [0.06, 0.32], [0.04, 0.42], [0.001, 0.42]], M.brass, x0 + 0.35, FM + 0.76, -1.5, { parent: S })
    soft(k, 0.9, 0.12, 0.6, 0.05, k.mat('#7a6a50', { rough: 1 }), x0 + 0.5, FM + 0.5, -4.2, S)
  }
  // ── № 4: Колин пенал — «матрац в красную полоску, лежавший на четырех кирпичах» ──
  const cap = k.group()
  {
    const x0 = PEN_X[3]
    const mx = x0 + 0.66
    const brickM = k.mat('#9a5034', { rough: 0.95 })
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) k.box(0.25, 0.13, 0.12, brickM, mx + sx * 0.32, FM, -3.45 + sz * 0.82, { parent: S })
    soft(k, 0.86, 0.16, 1.9, 0.06, M.mattress, mx, FM + 0.13, -3.45, S)
    // гвоздь с голубой шапочкой Лизы, рейсшина и свёрток кальки
    k.box(0.02, 0.02, 0.05, M.iron, x0 + 0.03, FM + 1.6, -1.5, { parent: S })
    cap.position.set(x0 + 0.1, FM + 1.52, -1.5)
    const knit = k.mat('#5b86c4', { rough: 1 })
    const dome = new THREE.Mesh(new THREE.SphereGeometry(0.1, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), knit)
    dome.scale.set(0.55, 1.15, 1)
    dome.rotation.x = 0.2
    dome.castShadow = true
    cap.add(dome)
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.095, 0.022, 6, 18), k.mat('#4a72ae', { rough: 1 }))
    band.rotation.set(Math.PI / 2 + 0.2, 0, 0)
    band.scale.set(0.55, 1, 1)
    cap.add(band)
    k.box(0.04, 0.9, 0.24, M.wood, x0 + 1.33, FM, -1.0, { parent: S, rz: -6 })
    k.cyl(0.04, 0.04, 0.7, k.mat('#c8d4dc', { rough: 0.8 }), x0 + 1.25, FM, -1.6, { parent: S, rz: -10 })
    // «за вчерашнее стекло» — треснувшее окно заклеено газетой
    k.plane(0.26, 0.4, M.news, penMid(3) + 0.14, FM + 1.45, ZB + 0.06, { parent: S })
  }
  // ── № 5: Зверевы — примус «ржал» на табурете, сундук-кровать ──
  const x5 = PEN_X[4]
  stool(k, S, x5 + 1.05, -1.8, FM, M, 0.5)
  const flame = primus(k, S, x5 + 1.05, FM + 0.5, -1.8, M, true)
  ironBed(k, S, x5 + 0.45, -3.6, FM, M, { along: true, w: 0.8, l: 1.8, blanket: k.mat('#7a4a3e', { rough: 1 }) })
  const primusLight = point(k, [x5 + 1.05, FM + 0.9, -1.8], '#ffb060', 1.6, 2.4, 1.6)
  // проход: половик, ведро у лестницы
  k.box(4.6, 0.012, 0.7, k.mat('#6a5a46', { rough: 1 }), -1.4, FM + 0.004, 0.85, { parent: S, cast: false })
  k.bake(S)
  return { plywood: ply, kolDoor: kolDoor!, flame, primusLight, cap }
}

// ───────────── комната Иванопуло: газеты на полу, стулья (дальние главы) ─────────────

/** Стулья концессионеров (гл. XXIII–XL): у окна, посередине, у двери; x, z, поворот. */
const IV_HOME: [number, number, number][] = [
  [IV_MID - 0.1, -3.7, 180],
  [IV_MID + 0.05, -2.2, 160],
  [IV_MID - 0.1, -0.6, 200],
]
/** Гл. XXV: четыре стула — три по стенам, четвёртый (на нём сидит Остап) — посередине, лицом к двору. */
const IV_LAYOUT4: [number, number, number][] = [
  [IV0 + 0.28, -4.15, 90],
  [IV0 + 0.28, -3.45, 90],
  [XR - 0.3, -1.0, -90],
  [IV_MID + 0.2, -3.0, -26],
]

interface Iv {
  beds: THREE.Group
  cushion: THREE.Object3D
  chairs: (GambsParts & { group: THREE.Group })[]
}

function ivanopulo(k: Kit, M: Mats): Iv {
  const beds = k.group()
  // «Концессионеры разостлали на полу газеты»
  const sheets: [number, number, number][] = [
    [IV_MID - 0.25, -3.6, 8],
    [IV_MID + 0.3, -3.2, -12],
    [IV_MID - 0.2, -2.7, 4],
    [IV_MID + 0.25, -2.2, 17],
    [IV_MID - 0.15, -1.2, -6],
    [IV_MID + 0.3, -0.7, 10],
    [IV_MID - 0.2, -0.2, -15],
    [IV_MID + 0.15, 0.3, 5],
  ]
  sheets.forEach(([x, z, r], i) => k.plane(0.62, 0.78, M.news, x, F2 + 0.004 + i * 0.0035, z, { parent: beds, rx: -90, rz: r }))
  // подушка-думка, «которую возил с собой» — вышитая
  const cushion = k.group(IV_MID - 0.08, F2 + 0.04, -4.12, { parent: beds })
  const pillowT = canvasTex('shv-dumka', 128, 128, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#e6dcc4'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = RED
    ctx.lineWidth = 5
    ctx.strokeRect(10, 10, w - 20, h - 20)
    ctx.fillStyle = RED
    for (let i = 0; i < 4; i++) {
      ctx.beginPath()
      ctx.ellipse(w / 2 + Math.cos(i * 1.57) * 18, h / 2 + Math.sin(i * 1.57) * 18, 12, 6, i * 1.57, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.fillStyle = '#4a7a4a'
    ctx.beginPath()
    ctx.arc(w / 2, h / 2, 7, 0, Math.PI * 2)
    ctx.fill()
    stains(ctx, w, h, rnd, 4, 0.12, 0.3)
  })
  soft(k, 0.42, 0.13, 0.3, 0.05, k.mat('#ffffff', { map: pillowT, rough: 1 }), 0, 0, 0, cushion)
  for (const s of [-1, 1]) for (const t of [-1, 1]) k.ball(0.02, k.mat(RED, { rough: 1 }), s * 0.2, 0.065, t * 0.14, { parent: cushion, seg: 6, cast: false })
  // стулья концессионеров (гл. XXIII–XL): у окна, посередине, у двери
  const CM = chairMats(k)
  const spots: [number, number, number][] = [...IV_HOME, IV_LAYOUT4[3]]
  const chairs = spots.map(([x, z, t]) => gambsChair(k, x, z, t, { mats: CM, ripped: true, y: F2 }))
  return { beds, cushion, chairs }
}

// ───────────── двор ─────────────

function yard(k: Kit, M: Mats): { gate: THREE.Group } {
  const g = k.group()
  const ground = k.texN(mud(), 4.4, 2.4, { rough: 1 })
  const groundS = k.texN(mud(), 1.6, 0.8, { rough: 1 })
  k.box(40, 0.1, 22, ground, 0, YG - 0.1, ZF + 10.6, { parent: g })
  k.box(14, 0.1, ZF - ZB + 0.6, groundS, -15.0, YG - 0.1, (ZF + ZB) / 2 - 0.3, { parent: g })
  k.box(14, 0.1, ZF - ZB + 0.6, groundS, 15.0, YG - 0.1, (ZF + ZB) / 2 - 0.3, { parent: g })
  // крыльцо у среза (ступени во двор не видны — стены нет; доска-порог)
  // сарай справа от дома
  const shedT = k.texN(planks('#6a5a46', { dir: 'v', n: 10, worn: 1, key: 'shv-shed' }), 1.8, 1, { rough: 1 })
  const sx = 10.4
  k.box(4.0, 2.4, 4.0, shedT, sx, YG, -1.6, { parent: g })
  const sr = k.box(4.6, 0.08, 4.8, M.roof, sx, YG + 2.6, -1.6, { parent: g })
  sr.rotation.x = -0.12
  k.box(1.0, 1.9, 0.05, k.mat('#4a3a2a', { rough: 0.9 }), sx - 0.6, YG, 0.42, { parent: g })
  k.box(0.06, 0.1, 0.03, M.iron, sx - 0.2, YG + 1.0, 0.46, { parent: g })
  // поленница вдоль сарая
  const logM = k.mat('#8a6a48', { rough: 0.9 })
  const endM = k.mat('#c8a878', { rough: 0.9 })
  for (let row = 0; row < 5; row++)
    for (let i = 0; i < 12; i++) {
      const x = 8.6 + i * 0.25 + (row % 2) * 0.12
      k.cyl(0.11, 0.11, 0.9, row % 3 ? logM : endM, x, YG + 0.11 + row * 0.21, 1.6, { parent: g, rx: 90, seg: 7 })
    }
  // бельевая верёвка слева, скамья, бочка, разбитая реторта
  for (const x of [-12.6, -9.0]) k.cyl(0.05, 0.06, 2.4, M.woodD, x, YG, 3.0, { parent: g, seg: 6 })
  rod(k, [-12.6, YG + 2.25, 3.0], [-9.0, YG + 2.25, 3.0], 0.006, M.iron, g, 3)
  for (const [x, w, c] of [[-12.0, 0.6, '#e6dfcc'], [-11.1, 0.4, '#8aa0b8'], [-10.2, 0.7, '#e6dfcc'], [-9.5, 0.35, RED]] as const)
    drape(k, w, 0.75, 2, 0.02, k.mat(c, { rough: 1, side: THREE.DoubleSide }), x, YG + 2.24, 3.0, { parent: g })
  k.box(1.6, 0.06, 0.32, M.wood, -8.3, YG + 0.45, 2.6, { parent: g })
  for (const s of [-1, 1]) k.box(0.06, 0.45, 0.28, M.woodD, -8.3 + s * 0.65, YG, 2.6, { parent: g })
  k.cyl(0.32, 0.28, 0.8, k.mat('#5a4430', { rough: 0.8 }), 8.1, YG, 3.2, { parent: g })
  glassware(k, g, -6.0, YG, 4.4, 'retort')
  // забор двора
  const fenceT = k.texN(planks('#5a4a3a', { dir: 'v', n: 12, worn: 1, key: 'shv-fence' }), 8, 1, { rough: 1 })
  for (const x of [-16.0, 16.0]) k.box(0.06, 2.0, 16, fenceT, x, YG, 5.0, { parent: g })
  // ворота в переулок — между домом и соседним
  const gate = k.group(GATE.x0, YG, GATE.z, { parent: k.root })
  const gateT = k.texN(planks('#4a3a2a', { dir: 'v', n: 8, worn: 0.9, key: 'shv-gate' }), 1.3, 1.4, { rough: 1 })
  k.box(GATE.x1 - GATE.x0 - 0.1, 2.3, 0.06, gateT, (GATE.x1 - GATE.x0) / 2, 0, 0, { parent: gate })
  k.box(GATE.x1 - GATE.x0, 0.1, 0.1, M.woodD, (GATE.x1 - GATE.x0) / 2, 2.3, 0, { parent: gate })
  for (const x of [0, GATE.x1 - GATE.x0]) k.box(0.16, 2.6, 0.16, M.woodD, x, 0, 0, { parent: gate })
  k.bake(g)
  return { gate }
}

// ───────────── переулок, соседи, посольство ─────────────

interface Lane {
  ball: THREE.Mesh
  flag: THREE.Mesh
  lampGlow: THREE.Object3D[]
  lampLight: THREE.PointLight
  stallGlow: THREE.Object3D
}

function lane(k: Kit, M: Mats): Lane {
  const g = k.group()
  const flags = k.texN(flagTex(), 30, 0.95, { rough: 0.95 })
  const cob = k.texN(cobbleTex(), 18.5, 2.1, { rough: 0.9 })
  // тротуары и мостовая
  k.box(48, 0.15, LANE.walk0 - LANE.walk1, flags, 0, YG, (LANE.walk0 + LANE.walk1) / 2, { parent: g })
  k.box(48, 0.06, LANE.walk1 - LANE.road1, cob, 0, YG - 0.06, (LANE.walk1 + LANE.road1) / 2, { parent: g })
  k.box(48, 0.15, LANE.road1 - LANE.far1, flags, 0, YG, (LANE.road1 + LANE.far1) / 2, { parent: g })
  k.box(48, 0.08, 40, k.texN(mud(), 6, 5, { rough: 1 }), 0, YG - 0.08, LANE.far1 - 20.2, { parent: g })
  for (const z of [LANE.walk1, LANE.road1]) k.box(48, 0.17, 0.14, k.mat('#8a8478', { rough: 0.9 }), 0, YG - 0.02, z, { parent: g })
  // ── соседний дом слева — с пивной «Орел» (гл. XL) ──
  const nb = k.texN(plaster('#c8b48a', { worn: 0.7, key: 'shv-nb1' }), 2.6, 1.2, { rough: 0.95 })
  k.box(8.0, 3.6, 7.0, nb, -13.6, YG, -1.4, { parent: g })
  k.box(8.6, 0.1, 7.6, M.roof, -13.6, YG + 3.6, -1.4, { parent: g })
  for (const x of [-16.0, -13.6]) {
    k.box(0.9, 1.4, 0.04, k.mat('#2a2a2a', { rough: 0.3, metal: 0.3 }), x, YG + 1.1, -4.92, { parent: g })
    k.box(1.08, 0.1, 0.08, M.white, x, YG + 2.55, -4.93, { parent: g })
  }
  const orel = signTex('shv-orel', 3.2, 0.7, [{ text: 'ПИВНАЯ «ОРЕЛ»', size: 0.4, ls: 0.1 }], { bg: '#2a3a2e', fg: '#e8dcb8', border: '#c9a24a', worn: 0.5 })
  k.plane(2.4, 0.52, k.mat('#ffffff', { map: orel, rough: 0.8 }), -11.4, YG + 2.9, -4.93, { parent: g, ry: 180 })
  k.box(0.9, 2.1, 0.05, k.mat('#3a2a1e', { rough: 0.7 }), -11.4, YG, -4.93, { parent: g })
  // ── соседний дом справа — окна с цветами в горшочках (гл. XXI) ──
  const nb2 = k.texN(plaster('#b8c0b0', { worn: 0.6, key: 'shv-nb2' }), 2.4, 1.3, { rough: 0.95 })
  k.box(7.0, 4.0, 6.0, nb2, 16.4, YG, -1.9, { parent: g })
  k.box(7.6, 0.1, 6.6, M.roof, 16.4, YG + 4.0, -1.9, { parent: g })
  for (const x of [14.2, 16.4, 18.6]) {
    k.box(0.9, 1.4, 0.04, k.mat('#2a2a2a', { rough: 0.3, metal: 0.3 }), x, YG + 1.4, -4.92, { parent: g })
    k.box(1.1, 0.06, 0.24, M.white, x, YG + 1.34, -5.0, { parent: g })
    for (const dx of [-0.3, 0.05, 0.32]) {
      k.cyl(0.07, 0.05, 0.12, k.mat('#a8583a', { rough: 0.9 }), x + dx, YG + 1.4, -5.02, { parent: g, seg: 8 })
      k.ball(0.09, k.mat(dx > 0 ? '#4a6a3a' : '#5a7a40', { rough: 1 }), x + dx, YG + 1.6, -5.02, { parent: g, seg: 8 })
    }
  }
  // ── напротив: дом с продуктовой палаткой, газовый фонарь у розового домика ──
  const nb3 = k.texN(plaster('#c8b89a', { worn: 0.6, key: 'shv-nb3' }), 4, 2.2, { rough: 0.95 })
  k.box(12, 6.5, 6.0, nb3, -10.5, YG, LANE.far1 - 3.4, { parent: g })
  k.box(12.6, 0.1, 6.6, M.roof, -10.5, YG + 6.5, LANE.far1 - 3.4, { parent: g })
  for (const x of [-15.0, -12.8, -10.6, -8.4, -6.2])
    for (const y of [1.0, 4.0]) k.box(0.9, 1.4, 0.04, k.mat('#2a2a2a', { rough: 0.3, metal: 0.3 }), x, YG + y, LANE.far1 - 0.38, { parent: g })
  // палатка: деревянная будка с навесом, лампа
  const st = k.group(STALL.x, YG, STALL.z, { parent: g })
  k.box(1.6, 1.0, 1.0, k.mat('#6a5a3e', { rough: 0.9 }), 0, 0, 0, { parent: st })
  k.box(1.7, 0.06, 0.6, k.mat('#c9b88a', { rough: 0.9 }), 0, 1.0, 0.2, { parent: st })
  k.box(1.6, 0.9, 0.06, k.mat('#6a5a3e', { rough: 0.9 }), 0, 1.06, -0.47, { parent: st })
  const awning = k.box(1.9, 0.05, 0.9, k.mat('#a8402a', { rough: 0.9 }), 0, 2.05, 0.15, { parent: st })
  awning.rotation.x = 0.25
  for (const s of [-1, 1]) k.box(0.05, 2.0, 0.05, M.woodD, s * 0.8, 0, 0.45, { parent: st })
  for (let i = 0; i < 6; i++) k.ball(0.06, k.mat(['#c8a040', '#8a4a2a', '#c8321f'][i % 3], { rough: 0.8 }), -0.5 + i * 0.2, 1.08, 0.25, { parent: st, seg: 8 })
  const stallGlow = halo('#ffc070', 0.6, 0.7, st, [0, 1.75, 0.3])
  // фонарь
  const lp = k.group(LAMP.x, YG + 0.15, LAMP.z, { parent: g })
  k.cyl(0.07, 0.11, 3.4, M.iron, 0, 0, 0, { parent: lp, seg: 8 })
  k.box(0.6, 0.04, 0.04, M.iron, 0, 3.0, 0, { parent: lp })
  k.lathe([[0.001, 0], [0.14, 0], [0.2, 0.36], [0.16, 0.42], [0.04, 0.5], [0.001, 0.52]], k.mat('#2a2826', { rough: 0.4, metal: 0.4 }), 0, 3.4, 0, { parent: lp })
  const lampLit = k.cyl(0.13, 0.08, 0.3, k.glow('#e8f2f4', 0.9), 0, 3.43, 0, { parent: lp, cast: false })
  const lampHalo = halo('#cfe4f0', 1.6, 0.6, lp, [0, 3.6, 0])
  const lampLight = point(k, [LAMP.x, YG + 3.3, LAMP.z], '#bcd8f0', 0, 14, 1.4)
  // ── посольство: чугунная ограда на каменном цоколе, корт, готическая башня ──
  const fence = k.group(0, YG, LANE.fence, { parent: g })
  k.box(19, 0.5, 0.4, k.mat('#7a7468', { rough: 0.95 }), 5.5, 0, 0, { parent: fence })
  for (let x = -3.6; x <= 14.6; x += 0.16) k.box(0.025, 1.5, 0.025, M.iron, x, 0.5, 0, { parent: fence, cast: false })
  for (let x = -3.6; x <= 14.6; x += 0.16) k.cyl(0.0, 0.03, 0.08, M.iron, x, 2.0, 0, { parent: fence, cast: false, seg: 4 })
  for (const y of [0.62, 1.86]) k.box(18.4, 0.04, 0.04, M.iron, 5.5, y, 0, { parent: fence })
  for (const x of [-3.9, 1.6, 7.6, 14.9]) {
    k.box(0.5, 2.3, 0.5, k.mat('#8a8274', { rough: 0.95 }), x, 0, 0, { parent: fence })
    k.ball(0.18, k.mat('#8a8274', { rough: 0.95 }), x, 2.42, 0, { parent: fence, seg: 8 })
  }
  // корт
  k.plane(COURT.x1 - COURT.x0, COURT.z0 - COURT.z1, k.mat('#ffffff', { map: courtTex(), rough: 0.95 }), (COURT.x0 + COURT.x1) / 2, YG + 0.012, (COURT.z0 + COURT.z1) / 2, { parent: g, rx: -90 })
  const net = k.group(COURT.net, YG, (COURT.z0 + COURT.z1) / 2, { parent: g })
  for (const s of [-1, 1]) k.cyl(0.03, 0.03, 1.07, M.iron, 0, 0, s * 4.1, { parent: net, seg: 6 })
  k.plane(8.2, 0.84, k.mat('#2a2a2a', { rough: 1, transparent: true, opacity: 0.55, side: THREE.DoubleSide }), 0, 0.6, 0, { parent: net, ry: 90 })
  k.box(0.03, 0.06, 8.2, k.mat('#f0ece0', { rough: 0.9 }), 0, 0.98, 0, { parent: net })
  const ball = k.ball(0.045, k.mat('#f6f2e2', { rough: 0.6, emissive: '#3a3a30' }), 0, 0, 0, { parent: k.root, cast: false, seg: 8 })
  // башня: «домик, построенный на манер готической башни»
  const tw = k.group(0, YG, 0, { parent: g })
  const stone = k.texN(brickTex('tower', '#b08a70'), 2.6, 4, { rough: 0.95 })
  const stoneR = k.texN(brickTex('tower', '#b08a70'), 3, 5, { rough: 0.95 })
  const trim = k.mat('#c8bca4', { rough: 0.9 })
  const tx = (TOWER.x0 + TOWER.x1) / 2
  const tz = (TOWER.z0 + TOWER.z1) / 2
  const twW = TOWER.x1 - TOWER.x0
  const twD = TOWER.z0 - TOWER.z1
  k.box(twW, TOWER.h, twD, stone, tx, 0, tz, { parent: tw })
  // зубцы парапета
  for (let i = 0; i < 9; i++) {
    const x = TOWER.x0 + 0.35 + i * ((twW - 0.7) / 8)
    k.box(0.42, 0.6, 0.4, stone, x, TOWER.h, TOWER.z0 - 0.2, { parent: tw })
    k.box(0.42, 0.6, 0.4, stone, x, TOWER.h, TOWER.z1 + 0.2, { parent: tw })
  }
  k.box(twW + 0.3, 0.2, twD + 0.3, trim, tx, TOWER.h - 0.2, tz, { parent: tw })
  // угловая башенка с конусом
  k.cyl(1.1, 1.1, TOWER.h + 2.2, stoneR, TOWER.x1 - 0.2, 0, TOWER.z0 - 0.4, { parent: tw, seg: 12 })
  k.cyl(0.0, 1.35, 3.0, M.roof, TOWER.x1 - 0.2, TOWER.h + 2.2, TOWER.z0 - 0.4, { parent: tw, seg: 12 })
  // стрельчатые окна и дверь (тёмные, с белыми обрамлениями) — на фасаде к переулку
  const gwin = (x: number, y: number, w: number, h: number) => {
    const pts: P2[] = [[-w / 2, 0], [w / 2, 0], [w / 2, h - w * 0.6], [0, h], [-w / 2, h - w * 0.6]]
    k.extrude(pts, 0.04, k.mat('#46525a', { rough: 0.2, metal: 0.4 }), x, y, TOWER.z0 + 0.06, { parent: tw })
    k.extrude(pts.map(([a, b]) => [a * 1.2, b * 1.06 - 0.05] as P2), 0.03, trim, x, y, TOWER.z0 + 0.04, { parent: tw })
  }
  for (const y of [1.6, 5.0, 8.4]) for (const x of [tx - 1.8, tx, tx + 1.8]) if (!(y === 1.6 && x === tx)) gwin(x, y, 0.8, 2.0)
  gwin(tx, 0.0, 1.3, 2.8)
  // герб державы над дверью, крыльцо, клумбы и скамья в саду
  const shield = canvasTex('shv-shield', 96, 112, (ctx, w, h) => {
    ctx.fillStyle = '#e8e2d2'
    ctx.beginPath()
    ctx.moveTo(6, 6)
    ctx.lineTo(w - 6, 6)
    ctx.lineTo(w - 6, h * 0.55)
    ctx.quadraticCurveTo(w - 6, h - 8, w / 2, h - 4)
    ctx.quadraticCurveTo(6, h - 8, 6, h * 0.55)
    ctx.closePath()
    ctx.fill()
    ctx.fillStyle = '#2e4a7a'
    ctx.fillRect(6, 6, w - 12, 28)
    ctx.fillStyle = RED
    ctx.fillRect(w / 2 - 8, 6, 16, h - 14)
  })
  k.plane(0.7, 0.82, k.mat('#ffffff', { map: shield, rough: 0.7, transparent: true }), tx, 3.3, TOWER.z0 + 0.04, { parent: tw })
  k.box(2.4, 0.3, 1.2, trim, tx, 0, TOWER.z0 + 0.6, { parent: tw })
  for (const sx of [-1, 1]) {
    k.box(2.2, 0.25, 1.0, k.mat('#5a4a36', { rough: 1 }), tx + sx * 3.6, 0, -23.8, { parent: tw })
    for (let i = 0; i < 7; i++) k.ball(0.14, k.mat(i % 3 === 0 ? RED : i % 3 === 1 ? '#e8d8a0' : '#6a8a4a', { rough: 0.9 }), tx + sx * 3.6 - 0.9 + i * 0.3, 0.32, -23.8 + (i % 2) * 0.3 - 0.15, { parent: tw, seg: 8 })
  }
  k.box(1.6, 0.06, 0.4, k.mat('#ece6d6', { rough: 0.8 }), COURT.x1 + 1.6, 0.45, -24.0, { parent: tw })
  for (const sx of [-1, 1]) k.box(0.06, 0.45, 0.36, k.mat('#ece6d6', { rough: 0.8 }), COURT.x1 + 1.6 + sx * 0.7, 0, -24.0, { parent: tw })
  // флагшток с флагом державы
  k.cyl(0.04, 0.05, 3.6, M.iron, tx - 1.6, TOWER.h, tz, { parent: tw, seg: 6 })
  const flag = k.plane(1.3, 0.8, k.mat('#ffffff', { map: flagCloth(), rough: 0.9, side: THREE.DoubleSide }), tx - 1.6 + 0.66, TOWER.h + 3.1, tz, { parent: k.root })
  // деревья посольского сада — по краям, чтобы не заслонять дом с переулка
  const leaf = k.mat('#4a5a3a', { rough: 1 })
  for (const [x, z, r] of [[-5.6, -19.0, 1.9], [16.2, -19.0, 2.2], [-4.2, -29.5, 2.4], [14.8, -28.0, 2.0]] as const) {
    k.cyl(0.14, 0.2, 2.6, k.mat('#3a2e24', { rough: 1 }), x, YG, z, { parent: g, seg: 7 })
    k.ball(r, leaf, x, YG + 2.6 + r * 0.8, z, { parent: g, seg: 10, scale: [1, 0.9, 1] })
  }
  k.bake(g)
  return { ball, flag, lampGlow: [lampLit, lampHalo], lampLight, stallGlow }
}

// ───────────── гл. XVII: видения Коли и Лизы ─────────────
//
// Видения вынесены высоко над двором, вдоль солнечного луча времени dream (так они — в карте теней и освещены
// спереди); обычные виды дома их не видят, а показываются они только по флагу vision.

/** Полы «студий» видений (середина пола): бюро «Техносила», столовая «Не укради», котлета, граф Толстой. */
const V17 = {
  bureau: [0.4, 21.0, 14.6] as V3,
  canteen: [4.1, 21.0, 13.2] as V3,
  cutlet: [7.8, 21.0, 11.7] as V3,
  tolstoy: [11.5, 21.0, 10.2] as V3,
}

/** Колины вычисления — на небесного цвета кальке. */
function budgetTex(): THREE.CanvasTexture {
  return canvasTex('shv-budget', 384, 288, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#b8d0e4'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = 'rgba(40,70,110,0.25)'
    ctx.lineWidth = 1
    for (let x = 0; x < w; x += 16) {
      ctx.beginPath()
      ctx.moveTo(x, 0)
      ctx.lineTo(x, h)
      ctx.stroke()
    }
    for (let y = 0; y < h; y += 16) {
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.lineTo(w, y)
      ctx.stroke()
    }
    const rows: [string, string][] = [
      ['Калька, «Техносила»', '+ 40 р.'],
      ['Квартира', '—'],
      ['Курсы кройки (Лиза)', '− 10 р.'],
      ['Обед, «Не укради»', '− 13 р.'],
      ['Остальные', '???'],
    ]
    rows.forEach(([a, b], i) => {
      fitText(ctx, a, 130, 44 + i * 44, 26, 230, { font: HAND, italic: true, weight: 400, color: '#1e2a4a' })
      fitText(ctx, b, 320, 44 + i * 44, 28, 110, { font: HAND, italic: true, weight: 700, color: i === 4 ? RED : '#1e2a4a' })
    })
    ctx.strokeStyle = '#1e2a4a'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.moveTo(250, 214)
    ctx.lineTo(370, 214)
    ctx.stroke()
    fitText(ctx, 'Куда идут деньги?', w / 2, 262, 30, w - 40, { font: HAND, italic: true, weight: 700, color: RED })
    stains(ctx, w, h, rnd, 4, 0.1, 0.3)
  })
}

/** Меню вегетарианской столовой. */
function menuTex(): THREE.CanvasTexture {
  return canvasTex('shv-menu', 256, 352, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#26302a'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = '#c9a24a'
    ctx.lineWidth = 4
    ctx.strokeRect(8, 8, w - 16, h - 16)
    fitText(ctx, 'МЕНЮ', w / 2, 40, 34, w - 40, { font: SERIF, color: '#efe6d0' })
    const items = ['Борщ монастырский', 'Заяц фальшивый', 'Лапша настоящая', 'Сосиски морковные', 'Сосиски гороховые', 'Жаркое морковное', 'Шарлотка']
    items.forEach((t, i) => fitText(ctx, t, w / 2, 88 + i * 36, 21, w - 34, { font: HAND, italic: true, weight: 400, color: '#e6dcc0' }))
    stains(ctx, w, h, rnd, 6, 0.2, 0.3)
  })
}

/** Голубая калька с чертежом на доске. */
function kalkaTex(): THREE.CanvasTexture {
  return canvasTex('shv-kalka', 384, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#c4dcee'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = '#1e2a4a'
    ctx.lineWidth = 2
    ctx.strokeRect(14, 14, w - 28, h - 28)
    ctx.strokeRect(w - 130, h - 60, 116, 46)
    ctx.lineWidth = 1.5
    // деталь: вал со шкивом
    ctx.beginPath()
    ctx.moveTo(60, 120)
    ctx.lineTo(240, 120)
    ctx.moveTo(60, 150)
    ctx.lineTo(240, 150)
    ctx.stroke()
    ctx.beginPath()
    ctx.ellipse(250, 135, 18, 52, 0, 0, Math.PI * 2)
    ctx.stroke()
    for (let i = 0; i < 6; i++) {
      ctx.beginPath()
      ctx.moveTo(70 + i * 30, 112)
      ctx.lineTo(70 + i * 30, 158)
      ctx.stroke()
    }
    ctx.setLineDash([8, 5])
    ctx.beginPath()
    ctx.moveTo(40, 135)
    ctx.lineTo(300, 135)
    ctx.stroke()
    ctx.setLineDash([])
    fitText(ctx, 'ТЕХНОСИЛА', w - 72, h - 37, 18, 100, { font: SANS, color: '#1e2a4a' })
    stains(ctx, w, h, rnd, 3, 0.08, 0.3)
  })
}

interface Visions17 {
  sets: Record<string, THREE.Group>
  line: THREE.Mesh
  pen: THREE.Group
  cutlet: THREE.Group
  smoke: THREE.Sprite[]
  fat: THREE.Mesh[]
  asparagus: THREE.Group
  meat: THREE.Group
  leg: THREE.Group
}

/** «Студия» видения: пол и задник-циклорама. */
function v17studio(k: Kit, at: V3, floor: THREE.Material, back: THREE.Material, w = 5.6, d = 3.2, hh = 4.6): { g: THREE.Group; st: THREE.Group } {
  const g = k.group(at[0], at[1], at[2])
  const st = k.group(0, 0, 0, { parent: g })
  k.box(w, 0.12, d, floor, 0, -0.12, 0, { parent: st })
  k.box(w, hh, 0.12, back, 0, -0.12, -d / 2, { parent: st })
  for (const s of [-1, 1]) k.box(0.12, hh, d * 0.7, back, s * (w / 2 - 0.06), -0.12, -d / 2 + d * 0.35, { parent: st })
  return { g, st }
}

function visions17(k: Kit, M: Mats): Visions17 {
  const sets: Record<string, THREE.Group> = {}
  let line!: THREE.Mesh
  let pen!: THREE.Group
  const plasterB = tm(k, rep(plaster('#d8ccb0', { worn: 0.4, key: 'shv-v-bureau' }), 1 / 2.4), { rough: 0.95 })
  // ── чертежное бюро «Техносила» ──
  {
    const { g, st: gs } = v17studio(k, V17.bureau, M.floor, plasterB)
    sets.bureau = g
    const sign = signTex('shv-tehnosila', 4.2, 0.8, [{ text: 'ЧЕРТЕЖНОЕ БЮРО «ТЕХНОСИЛА»', size: 0.4, ls: 0.06, serif: true }], { bg: '#1c1915', border: '#c9a24a', worn: 0.3 })
    k.plane(2.6, 0.5, k.mat('#ffffff', { map: sign, rough: 0.6 }), 0, 2.75, -1.52, { parent: gs })
    // калька с вычислениями приколота к стене
    k.plane(1.0, 0.75, k.mat('#ffffff', { map: budgetTex(), rough: 0.9 }), -1.25, 1.75, -1.52, { parent: gs })
    for (const [x, y] of [[-1.7, 2.08], [-0.8, 2.08], [-1.7, 1.42], [-0.8, 1.42]] as const) k.ball(0.015, k.mat(RED, { rough: 0.6 }), x, y, -1.5, { parent: gs, cast: false, seg: 6 })
    // чертёжный стол: наклонная доска на станке
    const dt = k.group(0.55, 0, -0.4, { parent: gs })
    for (const sx of [-0.6, 0.6]) {
      k.box(0.06, 0.82, 0.06, M.woodD, sx, 0, -0.25, { parent: dt })
      k.box(0.06, 0.95, 0.06, M.woodD, sx, 0, 0.25, { parent: dt })
    }
    k.box(1.3, 0.04, 0.6, M.woodD, 0, 0.3, 0, { parent: dt })
    const board = k.group(0, 0.92, 0, { parent: dt, rx: -16 })
    k.box(1.4, 0.04, 0.9, M.wood, 0, 0, 0, { parent: board })
    k.plane(1.2, 0.8, k.mat('#ffffff', { map: kalkaTex(), rough: 0.85 }), 0, 0.022, 0, { parent: board, rx: -90 })
    k.box(1.42, 0.03, 0.04, M.woodD, 0, 0.04, 0.4, { parent: board })
    k.box(1.3, 0.025, 0.05, k.mat('#d8c8a0', { rough: 0.6 }), 0, 0.045, 0.05, { parent: board })
    // рулоны кальки и чертежей
    for (let i = 0; i < 3; i++) k.cyl(0.04, 0.04, 0.9, k.mat(i === 1 ? '#b8d0e4' : '#e8e0cc', { rough: 0.8 }), -1.7 + i * 0.12, 0, -1.2, { parent: gs, rz: 4 - i * 3, seg: 10 })
    k.bake(gs)
    // «длинную и тонкую линию» тянет рейсфедер — по той же доске (вне слитой группы)
    const bd = k.group(0.55, 0.92, -0.4, { parent: g, rx: -16 })
    line = k.box(1, 0.003, 0.006, k.mat('#1e2a4a', { rough: 0.5 }), 0, 0.03, 0.02, { parent: bd, cast: false })
    line.geometry.translate(0.5, 0, 0)
    line.position.x = -0.5
    pen = k.group(-0.5, 0.03, 0.02, { parent: bd })
    rod(k, [0, 0, 0], [0.02, 0.14, 0.04], 0.006, M.brass, pen, 5)
    rod(k, [0.02, 0.14, 0.04], [0.04, 0.24, 0.07], 0.01, M.woodD, pen, 6)
  }
  // ── вегетарианская столовая «Не укради» ──
  {
    const tile = tm(k, rep(wallpaper('#d8d4c4', '#c8c4b4', '#8a8a7a'), 1 / 1.2), { rough: 0.9 })
    const { g, st: gs } = v17studio(k, V17.canteen, M.floorMez, tile)
    sets.canteen = g
    const sign = signTex('shv-neukradi', 4.8, 1.2, [{ text: 'ВЕГЕТАРИАНСКАЯ СТОЛОВАЯ', size: 0.34, ls: 0.06 }, { text: '«НЕ УКРАДИ»', size: 0.5, ls: 0.12, serif: true }], { bg: '#2a3a2e', border: '#c9a24a', worn: 0.3 })
    k.plane(2.8, 0.7, k.mat('#ffffff', { map: sign, rough: 0.6 }), -0.3, 2.65, -1.52, { parent: gs })
    k.plane(0.7, 0.96, k.mat('#ffffff', { map: menuTex(), rough: 0.7 }), 1.55, 1.7, -1.52, { parent: gs })
    // столик на двоих, скатерть
    const tb = k.group(-0.2, 0, -0.3, { parent: gs })
    k.cyl(0.42, 0.42, 0.04, M.wood, 0, 0.72, 0, { parent: tb, seg: 20 })
    k.cyl(0.46, 0.46, 0.02, k.mat('#ece6d6', { rough: 1 }), 0, 0.76, 0, { parent: tb, seg: 20 })
    k.cyl(0.05, 0.07, 0.72, M.woodD, 0, 0, 0, { parent: tb, seg: 8 })
    // «одно первое — борщ монастырский и одно второе — фальшивый заяц»: одна тарелка, две ложки
    k.cyl(0.13, 0.09, 0.05, k.mat('#f2eee2', { rough: 0.3 }), -0.1, 0.78, 0.05, { parent: tb, seg: 16 })
    k.cyl(0.11, 0.11, 0.012, k.mat(RED, { rough: 0.5 }), -0.1, 0.815, 0.05, { parent: tb, seg: 16 })
    k.cyl(0.15, 0.15, 0.015, k.mat('#f2eee2', { rough: 0.3 }), 0.18, 0.78, -0.08, { parent: tb, seg: 16 })
    k.ball(0.08, k.mat('#c89a5a', { rough: 0.8 }), 0.18, 0.81, -0.08, { parent: tb, scale: [1.3, 0.5, 0.9] })
    for (const s of [-1, 1]) rod(k, [-0.1 + s * 0.16, 0.79, 0.25], [-0.1 + s * 0.08, 0.8, 0.08], 0.008, k.mat('#a8a8a4', { rough: 0.3, metal: 0.7 }), tb, 4)
    for (const s of [-1, 1]) {
      const ch = k.group(s * 0.62, 0, 0.05, { parent: tb, ry: -s * 90 })
      k.box(0.4, 0.04, 0.4, M.wood, 0, 0.45, 0, { parent: ch })
      for (const sx of [-0.16, 0.16]) for (const sz of [-0.16, 0.16]) k.box(0.035, 0.45, 0.035, M.woodD, sx, 0, sz, { parent: ch })
      k.box(0.4, 0.5, 0.035, M.woodD, 0, 0.47, -0.19, { parent: ch })
    }
    k.bake(gs)
  }
  // ── «обширная свиная котлета» ──
  const smoke: THREE.Sprite[] = []
  const fat: THREE.Mesh[] = []
  let cutlet!: THREE.Group
  {
    const back = k.mat('#c8bca4', { rough: 1 })
    const { g, st: gs } = v17studio(k, V17.cutlet, k.mat('#a89c84', { rough: 1 }), back)
    sets.cutlet = g
    // фон «из пресных и вялых лапшевников, каши и картофельной чепухи» — бледный, в глубине
    const grey = k.mat('#d4ccbc', { rough: 0.9, transparent: true, opacity: 0.6 })
    for (const [x, kind] of [[-1.5, 0], [-0.5, 1], [0.6, 2], [1.5, 0]] as const) {
      const pg = k.group(x, 0.6, -1.0, { parent: gs })
      k.box(0.5, 0.6, 0.4, k.mat('#b8ac94', { rough: 1 }), 0, -0.6, 0, { parent: pg })
      k.cyl(0.2, 0.15, 0.04, grey, 0, 0, 0, { parent: pg, seg: 14 })
      if (kind === 0) k.box(0.22, 0.07, 0.14, grey, 0, 0.04, 0, { parent: pg })
      else if (kind === 1) k.ball(0.12, grey, 0, 0.05, 0, { parent: pg, scale: [1, 0.6, 1] })
      else k.ball(0.14, grey, 0, 0.04, 0, { parent: pg, scale: [1.2, 0.4, 1] })
    }
    // сковорода на плите
    k.box(1.0, 0.7, 0.7, k.mat('#2e2c2a', { rough: 0.5, metal: 0.4 }), 0, 0, 0.1, { parent: gs })
    const pan = k.group(0, 0.72, 0.1, { parent: gs })
    k.cyl(0.36, 0.3, 0.06, k.mat('#1c1a18', { rough: 0.4, metal: 0.6 }), 0, 0, 0, { parent: pan, seg: 24 })
    rod(k, [0.34, 0.05, 0], [0.8, 0.12, 0.05], 0.02, k.mat('#1c1a18', { rough: 0.4, metal: 0.6 }), pan, 6)
    // котлета — «только что соскочила со сковороды»: висит над ней; кость торчит, «как дуэльный пистолет»
    cutlet = k.group(0, 0.92, 0.12, { parent: g })
    k.ball(0.3, k.mat('#9a5a2a', { rough: 0.7 }), 0, 0, 0, { parent: cutlet, scale: [1.15, 0.32, 0.85] })
    k.ball(0.27, k.mat('#b8743a', { rough: 0.6 }), 0, 0.03, 0, { parent: cutlet, scale: [1.1, 0.25, 0.8] })
    const bone = k.mat('#ece2c8', { rough: 0.5 })
    taper(k, [[0.2, 0.02, 0.02], [0.42, 0.06, 0.04], [0.6, 0.1, 0.05]], 0.035, bone, { parent: cutlet, sides: 8 })
    k.ball(0.05, bone, 0.62, 0.11, 0.05, { parent: cutlet, scale: [1, 0.8, 1.2] })
    k.ball(0.04, bone, 0.6, 0.08, 0.09, { parent: cutlet })
    for (let i = 0; i < 7; i++) {
      const b = k.ball(0.018, k.mat('#f4e2b0', { rough: 0.2 }), (i - 3) * 0.08, 0.76, 0.1 + ((i * 37) % 5) * 0.04 - 0.1, { parent: g, cast: false, seg: 6 })
      fat.push(b)
    }
    for (let i = 0; i < 8; i++) {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDisc('#8a7a6a'), transparent: true, opacity: 0.4, depthWrite: false }))
      s.scale.set(0.4, 0.4, 1)
      g.add(s)
      smoke.push(s)
    }
    k.bake(gs)
  }
  // ── граф Толстой: кабинет, стол, рукописи; спаржа или мясо ──
  const asparagus = k.group()
  const meat = k.group()
  let leg!: THREE.Group
  {
    const wood = tm(k, rep(planks('#8a6a48', { dir: 'v', n: 10, worn: 0.4, key: 'shv-v-study' }), 1 / 2), { rough: 0.7 })
    const { g, st: gs } = v17studio(k, V17.tolstoy, M.floor, wood)
    sets.tolstoy = g
    // книжный шкаф и окно
    const bk = k.group(-1.5, 0, -1.3, { parent: gs })
    k.box(1.0, 2.4, 0.4, M.woodD, 0, 0, 0, { parent: bk })
    for (let r = 0; r < 4; r++) for (let i = 0; i < 9; i++) k.box(0.08, 0.36, 0.26, k.mat(['#5a3a2a', '#3a4a5a', '#6a5a3a', '#4a3a3a', '#2a3a2a'][(i + r) % 5], { rough: 0.8 }), -0.4 + i * 0.1, 0.2 + r * 0.55, 0.1, { parent: bk })
    k.box(0.9, 1.4, 0.05, k.mat('#c8d4d8', { rough: 0.2 }), 0.9, 1.0, -1.52, { parent: gs })
    for (const [w, h, x, y] of [[1.0, 0.06, 0.9, 0.97], [1.0, 0.06, 0.9, 2.4], [0.05, 1.4, 0.9, 1.0], [1.0, 0.04, 0.9, 1.7]] as const) k.box(w, h, 0.06, M.frame, x, y, -1.48, { parent: gs })
    for (const x of [0.42, 1.38]) k.box(0.06, 1.48, 0.06, M.frame, x, 0.96, -1.48, { parent: gs })
    // письменный стол под зелёным сукном
    const desk = k.group(0.3, 0, 0.05, { parent: gs })
    k.box(1.6, 0.06, 0.8, M.woodD, 0, 0.74, 0, { parent: desk })
    k.box(1.5, 0.012, 0.7, k.mat('#3a5a3a', { rough: 1 }), 0, 0.8, 0, { parent: desk, cast: false })
    for (const sx of [-0.7, 0.7]) k.box(0.36, 0.74, 0.7, M.woodD, sx, 0, 0, { parent: desk })
    // рукописи: «Война и мир», «Анна Каренина»
    const ms = (key: string, title: string, x: number, n: number) => {
      const t = signTex('shv-ms-' + key, 2.0, 1.4, [{ text: title, size: 0.26, serif: true, color: INK }], { bg: '#ece2c6', worn: 0.3 })
      for (let i = 0; i < n; i++) k.box(0.3, 0.025, 0.22, M.news, x, 0.81 + i * 0.025, -0.15, { parent: desk, cast: false })
      // заглавный лист — стоймя перед стопкой, чтобы было видно с кресла зрителя
      k.plane(0.28, 0.2, k.mat('#ffffff', { map: t, rough: 0.9 }), x, 0.81 + n * 0.025 + 0.1, -0.03, { parent: desk, rx: -18 })
    }
    ms('wim', 'ВОЙНА И МИР', -0.45, 12)
    ms('ak', 'АННА КАРЕНИНА', 0.0, 7)
    // подсвечник
    k.cyl(0.05, 0.07, 0.04, M.brass, 0.6, 0.81, -0.25, { parent: desk, seg: 10 })
    k.cyl(0.015, 0.015, 0.22, k.mat('#f2ead2', { rough: 0.6 }), 0.6, 0.85, -0.25, { parent: desk, seg: 6 })
    // кресло
    const ch = k.group(0.3, 0, -0.66, { parent: gs, ry: 180 })
    k.box(0.56, 0.08, 0.5, k.mat('#4a3020', { rough: 0.6 }), 0, 0.44, 0, { parent: ch })
    k.box(0.56, 0.6, 0.08, k.mat('#4a3020', { rough: 0.6 }), 0, 0.5, 0.22, { parent: ch })
    for (const sx of [-0.24, 0.24]) for (const sz of [-0.2, 0.2]) k.box(0.05, 0.44, 0.05, M.woodD, sx, 0, sz, { parent: ch })
    k.bake(gs)
    // «граф ел спаржу»: тарелка спаржи
    asparagus.position.set(V17.tolstoy[0] + 0.62, V17.tolstoy[1] + 0.81, V17.tolstoy[2] + 0.22)
    k.cyl(0.16, 0.12, 0.025, k.mat('#f2eee2', { rough: 0.3 }), 0, 0, 0, { parent: asparagus, seg: 16 })
    for (let i = 0; i < 6; i++) k.cyl(0.008, 0.01, 0.2, k.mat('#7a9a5a', { rough: 0.7 }), -0.06 + i * 0.024, 0.03, 0, { parent: asparagus, rz: 90 - 6 + i * 2, seg: 5 })
    // «лопал, лопал, лопал!»: окорок, жаркое
    meat.position.copy(asparagus.position)
    k.cyl(0.22, 0.18, 0.03, k.mat('#f2eee2', { rough: 0.3 }), -0.05, 0, 0, { parent: meat, seg: 18 })
    k.ball(0.14, k.mat('#8a4a2a', { rough: 0.6 }), -0.08, 0.1, 0, { parent: meat, scale: [1.4, 0.8, 1] })
    k.ball(0.07, k.mat('#8a4a2a', { rough: 0.6 }), 0.14, 0.08, 0.08, { parent: meat })
    leg = k.group(0, 0, 0)
    k.ball(0.08, k.mat('#9a5430', { rough: 0.6 }), 0, -0.02, 0.06, { parent: leg, scale: [1, 1.3, 1] })
    rod(k, [0, 0.04, 0.06], [0, 0.18, 0.06], 0.014, k.mat('#ece2c8', { rough: 0.5 }), leg, 6)
  }
  return {
    sets,
    line,
    pen,
    cutlet,
    smoke,
    fat,
    asparagus,
    meat,
    leg,
  }
}

// ───────────── люди ─────────────

/** Место куклы: точка, поворот, поза; y — уровень пола; frame — кадр говорящего вместо расчётного. */
type Spot = { x: number; z: number; y: number; turn: number; pose?: Pose; frame?: View3D; lie?: boolean; legs?: number; from?: P2; hat?: boolean }
const STAND: Pose = { sit: false, lean: 0, twist: 0, bow: 0, head: [0, 0, 0], armL: ARMS.down, armR: ARMS.down }
const sp = (x: number, z: number, y: number, turn: number, pose: Pose = {}, more: Partial<Spot> = {}): Spot => ({ x, z, y, turn, pose, ...more })
const SIT_MAT: Pose = { sit: true, seat: 0.36, bow: 4, armL: ARMS.lap, armR: ARMS.lap }

/** Кадры: переулок (смотрим от посольства на дом), пеналы (камера внутри пенала), коридор. */
const LANE_FRAME = (x: number, z: number, w = 3.2): View3D => ({ at: [x, YG + 1.2, z], w, h: w * 0.8, yaw: 180, pitch: 10 })
const PEN_FRAME = (i: number, z = -3.2, y = FM + 0.85): View3D => ({ at: [penMid(i), y, z], w: 1.32, h: 1.2, pitch: 10 })
/** Колькина щель: камера у двери, повыше, — матрац, Коля и Лиза; кто стоит у двери, тот за камерой. */
const KOL_FRAME: View3D = { at: [penMid(3) + 0.05, FM + 0.72, -3.2], w: 1.36, h: 1.2, pitch: 16 }
/** Ипполит Матвеевич в пенале — с другой стороны: от окна на дверь (видно лицо и проход за ним). */
const IPP_PEN_FRAME: View3D = { at: [penMid(3) - 0.28, FM + 1.42, -0.75], w: 1.3, h: 1.3, yaw: 180, pitch: 12 }
const PASS_FRAME: View3D = { at: [0.4, FM + 1.1, 0.8], w: 3.0, h: 2.4, pitch: 6 }
const COR_FRAME = (x: number, w = 2.6): View3D => ({ at: [x, F2 + 1.15, 0.95], w, h: w * 0.8, pitch: 4 })
const ROOM_FRAME: View3D = { at: [IV_MID, F2 + 1.1, -1.4], w: 2.2, h: 2.3, pitch: 8 }
const STAIR_FRAME = (z: number): View3D => ({ at: [-6.5, stairY(z) + 1.0, z], w: 3.6, h: 3.4, yaw: 14, pitch: 6 })
const CAB_FRAME: View3D = { at: [CAB_AT.x - 0.4, 1.7, CAB_AT.z], w: 3.4, h: 2.8, yaw: 168, pitch: 8 }
/** Гл. XVII. Коля в щели — с конца у окна, поверх Лизы на матраце: он ходит к двери и обратно. */
const KOL17: View3D = { at: [penMid(3) + 0.42, FM + 1.1, -1.0], w: 1.5, h: 1.8, yaw: 180, pitch: 24 }
/** Лиза на матраце — от двери, сверху и левее Коли (он ходит по правую руку). */
const LIZA17: View3D = { at: [penMid(3) - 0.08, FM + 0.72, -3.35], w: 1.2, h: 1.1, yaw: -8, pitch: 24 }
/** Голубая шапочка на гвозде у левой фанеры — камера в щели, у правой стенки. */
const CAP_FRAME: View3D = { at: [PEN_X[3] + 0.16, FM + 1.48, -1.5], w: 0.78, h: 0.68, yaw: 55, pitch: 10 }
/** Лиза натягивает шапочку — с конца у окна (она лицом к окну, у двери). */
const CAP_ON: View3D = { at: [penMid(3) - 0.1, FM + 1.3, -1.2], w: 1.2, h: 1.2, yaw: 180, pitch: 10 }
/** Переулок: Лиза бежит от дверей розового домика вдоль тротуара (смотрим от посольской ограды). */
const LANE_RUN: View3D = { at: [-1.2, YG + 0.9, -5.6], w: 7.6, h: 4.0, yaw: 180, pitch: 16 }
/** Лиза уходит по проходу мезонина к винтовой лестнице. */
const GO_FRAME: View3D = { at: [1.5, FM + 1.1, 0.8], w: 3.2, h: 2.5, pitch: 6 }

/** Гл. XX: Ипполит Матвеевич у кассы в темноте; Лиза спускается к нему; Остап у Иванопуло. */
const WAIT20: View3D = { at: [SAFE.x - 0.5, F2 + 1.2, 0.95], w: 1.9, h: 1.7, yaw: 10, pitch: 4 }
const MEET20: View3D = { at: [SAFE.x + 0.55, F2 + 1.2, 0.95], w: 3.0, h: 2.1, pitch: 4 }
const STARE20: View3D = { at: [IV_MID + 0.32, F2 + 1.5, -2.15], w: 1.2, h: 1.1, yaw: 6, pitch: 6 }

const OSTAP_AT: Record<string, Spot> = {
  facade: sp(-1.2, -7.6, YG, 10, { armR: [40, -10, 60, -20], head: [0, -14, 0] }, { frame: LANE_FRAME(-0.7, -7.5) }),
  lane: sp(-1.5, -6.9, YG, 20, { armL: ARMS.back, armR: ARMS.back }, { frame: LANE_FRAME(-1.2, -7.0) }),
  stairs: sp(-6.55, -0.4, F1 + stairY(-0.4), 0, { legL: [30, 4, 40, 0], armR: [20, 10, 30, 0] }, { frame: STAIR_FRAME(-0.8) }),
  corridor: sp(-1.5, 0.95, F2, 90, { armL: [40, -4, 30, 0], armR: [44, 10, 20, 0] }, { frame: COR_FRAME(-2.1, 2.8) }),
  safe: sp(0.45, 1.1, F2, 90, { armL: [60, -6, 30, 0], armR: [50, 12, 30, 0], head: [-30, 0, 0] }, { frame: COR_FRAME(0.8) }),
  spiral: sp(3.0, 0.95, F2, 70, { armR: [70, -10, 60, -20], head: [0, -20, 0] }, { frame: COR_FRAME(3.0, 2.8) }),
  door: sp(penMid(3) - 0.05, 0.62, FM, 180, { armR: [30, -6, 70, -30], bow: 6, head: [0, 6, 0] }, { frame: PASS_FRAME }),
  kick: sp(penMid(3) - 0.05, 0.62, FM, 180, { legR: [40, 0, 10, 0], armL: [20, 20, 20, 0], armR: [20, 20, 20, 0] }, { frame: PASS_FRAME }),
  in: sp(penMid(3) + 0.32, -0.3, FM, 190, { armL: ARMS.back, armR: ARMS.back, head: [10, 8, 0] }, { frame: IPP_PEN_FRAME }),
  passage: sp(-0.15, 0.95, FM, 90, { armR: [50, -14, 80, -30], bow: 10, head: [0, 10, 0] }, { frame: PASS_FRAME }),
  back: sp(penMid(3) - 0.42, 0.52, FM, 150, { armR: [60, -10, 40, -10] }, { frame: PASS_FRAME }),
  ivdoor: sp(4.85, 1.0, F2, 90, { armR: [56, -6, 40, -10] }, { frame: COR_FRAME(4.9) }),
  key: sp(SAFE.x - 0.1, 1.25, F2, 180, { squat: true, armR: [70, -6, 30, -10], bow: 30 }, { frame: COR_FRAME(SAFE.x, 2.2) }),
  room: sp(IV_MID + 0.15, -0.9, F2, 170, { armL: [30, 10, 80, -40], armR: ARMS.down, head: [0, -6, 0] }, { frame: ROOM_FRAME }),
  window: sp(IV_MID + 0.1, -3.9, F2, 180, { armL: ARMS.back, armR: ARMS.back }, { frame: { at: [IV_MID, F2 + 1.3, -3.6], w: 1.9, h: 1.9, pitch: 4 } }),
  sleep: sp(IV_MID + 0.12, -0.15, F2 + 0.14, 30, { armL: [20, 10, 30, 0], armR: [60, -20, 110, -60] }, { lie: true, frame: { at: [IV_MID, F2 + 0.35, -2.3], w: 2.0, h: 1.8, pitch: 20 } }),
  // гл. XX: «Остап долго, с удивлением, рассматривал измочаленную фигуру Ипполита Матвеевича, но ничего не сказал»
  stare20: sp(IV_MID + 0.36, -2.15, F2, -60, { armL: ARMS.crossed, armR: ARMS.crossedB, head: [-8, 6, 0] }, { frame: STARE20 }),
}

const IPP_AT: Record<string, Spot> = {
  facade: sp(0.4, -7.8, YG, -16, { armL: ARMS.back, head: [0, -18, 0] }, { frame: LANE_FRAME(0.0, -7.7), hat: true }),
  lane: sp(0.1, -7.2, YG, -10, { armL: ARMS.back }, { frame: LANE_FRAME(0.0, -7.2), hat: true }),
  stairs: sp(-6.6, -1.5, F1 + stairY(-1.5), 0, { legR: [30, 4, 40, 0], armL: [20, -10, 30, 0] }, { frame: STAIR_FRAME(-1.5), hat: true }),
  corridor: sp(-2.9, 1.05, F2, 90, { armL: [50, -4, 20, 0], armR: [50, 4, 20, 0], head: [0, -6, 0] }, { frame: COR_FRAME(-2.3), hat: true }),
  snore: sp(-2.5, 1.15, F2, 160, { lean: -6, armL: [30, 30, 90, -40], armR: [30, 30, 90, -40], head: [-20, -10, 0] }, { frame: COR_FRAME(-2.2, 2.4), hat: true }),
  hit: sp(SAFE.x - 0.05, SAFE.z + SAFE.d + 0.42, F2, 120, { bow: 24, armL: ARMS.chest, armR: ARMS.chest, head: [0, 20, 0] }, { frame: COR_FRAME(SAFE.x, 2.2), hat: true }),
  safe: sp(SAFE.x - 0.4, 1.25, F2, 110, { armL: ARMS.chest, armR: [30, 10, 40, -10], head: [10, 10, 0] }, { frame: COR_FRAME(SAFE.x - 0.2, 2.4), hat: true }),
  spiral: sp(2.3, 1.15, F2, 70, { armL: ARMS.chest, head: [0, -16, 0] }, { frame: COR_FRAME(2.9, 2.8), hat: true }),
  door: sp(penMid(3) + 0.85, 0.95, FM, -110, { armL: ARMS.back, armR: ARMS.down }, { frame: PASS_FRAME, hat: true }),
  in: sp(penMid(3) - 0.28, -0.42, FM, 176, { armL: ARMS.down, armR: ARMS.down }, { frame: IPP_PEN_FRAME, hat: true }),
  hat: sp(penMid(3) - 0.28, -0.72, FM, 176, { bow: 14, armL: ARMS.down, armR: [70, -10, 60, -20], head: [0, 10, 0] }, { frame: IPP_PEN_FRAME }),
  talk: sp(penMid(3) - 0.28, -0.78, FM, 186, { bow: 10, armL: ARMS.back, armR: [40, -10, 70, -20], head: [0, 16, 0] }, { frame: IPP_PEN_FRAME }),
  ivdoor: sp(4.35, 1.1, F2, 80, { armL: [70, -14, 70, -20], armR: [40, 6, 40, 0] }, { frame: COR_FRAME(4.6), hat: true }),
  room: sp(IV_MID - 0.15, -1.9, F2, 190, { armL: ARMS.back, head: [0, 26, 0] }, { frame: ROOM_FRAME }),
  window: sp(IV_MID - 0.2, -3.5, F2, 170, { armL: ARMS.back }, { frame: { at: [IV_MID, F2 + 1.3, -3.4], w: 1.9, h: 1.9, pitch: 4 } }),
  sill: sp(IV_MID, -3.9, F2, 180, { sit: true, seat: 0.5, bow: 18, armL: [60, -10, 60, -20], armR: [60, -10, 60, -20] }, { frame: { at: [IV_MID, F2 + 1.1, -3.7], w: 1.7, h: 1.6, pitch: 10 } }),
  sleep: sp(IV_MID - 0.08, -2.35, F2 + 0.14, -20, { armL: ARMS.lap, armR: ARMS.lap }, { lie: true, frame: { at: [IV_MID, F2 + 0.35, -2.3], w: 2.0, h: 1.8, pitch: 20 } }),
  // гл. XX: занял позицию у несгораемой кассы — ждёт; наутро — «измочаленная фигура» у Иванопуло
  wait20: sp(SAFE.x - 0.6, 0.95, F2, 100, { lean: 3, armL: ARMS.chest, armR: [50, 14, 50, -20], head: [18, 8, 0] }, { frame: WAIT20, hat: true }),
  wreck20: sp(IV_MID - 0.34, -1.45, F2, 120, { bow: 16, lean: -5, armL: ARMS.down, armR: [20, 10, 40, 0], head: [0, 24, 6] }, { frame: ROOM_FRAME, hat: true }),
}

const KOLYA_AT: Record<string, Spot> = {
  mat: sp(penMid(3) - 0.2, -3.25, FM, 6, { ...SIT_MAT, armR: [130, 30, 140, 0], head: [20, 4, 6] }, { legs: 84, frame: KOL_FRAME }),
  passage: sp(0.7, 0.95, FM, -90, { armL: ARMS.back, armR: [30, -6, 70, -30], head: [0, 8, 0] }, { frame: PASS_FRAME }),
  back: sp(penMid(3) + 0.12, -0.08, FM, -150, { armL: ARMS.down, armR: [70, -10, 40, -10] }, { frame: PASS_FRAME }),
  door: sp(penMid(3) + 0.1, 0.35, FM, 160, { armR: ARMS.wave }, { frame: PASS_FRAME }),
  lane: sp(-3.0, -6.2, YG, 40, { armL: ARMS.back, armR: ARMS.back }, { frame: LANE_FRAME(-2.6, -6.4) }),
  // гл. XVII: ссора из-за вегетарианского обеда — Коля в Колькиной щели, Лиза на матраце
  call: sp(penMid(3) + 0.36, -1.0, FM, 186, { armR: [56, -10, 40, -20], head: [0, 8, 0] }, { frame: KOL17 }),
  pace: sp(penMid(3) + 0.36, -2.15, FM, 180, { armL: ARMS.back, armR: ARMS.back, head: [0, 10, 0] }, { frame: KOL17 }),
  stop: sp(penMid(3) + 0.36, -1.5, FM, 200, { armL: ARMS.down, armR: ARMS.down, head: [-10, 4, 0], lean: -3 }, { frame: KOL17 }),
  preach: sp(penMid(3) + 0.36, -1.85, FM, 196, { armL: [40, -20, 60, -20], armR: [130, 10, 40, 0], head: [0, -4, 0] }, { frame: KOL17 }),
  dream: sp(penMid(3) + 0.36, -1.3, FM, 176, { armL: ARMS.down, armR: ARMS.down, head: [0, -26, 0] }, { frame: KOL17 }),
  tolstoy: sp(penMid(3) + 0.36, -1.7, FM, 196, { armL: ARMS.down, armR: ARMS.chest, head: [0, 10, 0], bow: 6 }, { frame: KOL17 }),
  listen: sp(penMid(3) + 0.15, -0.55, FM, 150, { armL: ARMS.down, armR: [140, 20, 150, 0], head: [0, 6, 22] }, { frame: KOL17 }),
}

const LIZA_AT: Record<string, Spot> = {
  mat: sp(penMid(3) + 0.25, -3.25, FM, -6, { ...SIT_MAT, head: [-12, 6, 0] }, { legs: 84, frame: KOL_FRAME }),
  talk: sp(penMid(3) + 0.25, -3.25, FM, 10, { ...SIT_MAT, armR: [40, -10, 60, -20], head: [-6, -4, 0] }, { legs: 84, frame: KOL_FRAME }),
  shout: sp(penMid(3) + 0.3, -3.2, FM, 80, { ...SIT_MAT, armL: [70, -20, 120, -60], armR: [40, 10, 40, 0], head: [10, -8, 0] }, { legs: 84, frame: KOL_FRAME }),
  curl: sp(penMid(3) - 0.05, -3.45, FM, 10, { sit: true, seat: 0.3, bow: 30, armL: ARMS.lap, armR: ARMS.lap, head: [0, 20, 0] }, { legs: 30, frame: LIZA17 }),
  upright: sp(penMid(3) - 0.05, -3.45, FM, 14, { sit: true, seat: 0.3, bow: 4, armL: ARMS.lap, armR: [60, -14, 50, -20], head: [10, -6, 0] }, { legs: 30, frame: LIZA17 }),
  lopal: sp(penMid(3) - 0.05, -3.4, FM, 18, { sit: true, seat: 0.3, bow: -4, armL: [110, -10, 100, 0], armR: [110, 10, 100, 0], head: [0, -10, 0] }, { legs: 30, frame: LIZA17 }),
  cry: sp(penMid(3) - 0.05, -3.45, FM, 10, { sit: true, seat: 0.3, bow: 34, armL: [100, -30, 140, -40], armR: [100, -30, 140, -40], head: [0, 30, 0] }, { legs: 30, frame: LIZA17 }),
}

/** Лиза в голубой вязаной шапочке (гл. XVII): у гвоздя, в проходе, в переулке. */
const LIZA_CAP_AT: Record<string, Spot> = {
  cap: sp(penMid(3) - 0.12, -1.25, FM, 172, { armL: [160, -10, 120, 0], armR: [160, 10, 120, 0], head: [0, -6, 0] }, { frame: CAP_ON }),
  go: sp(2.5, 0.95, FM, 90, { armL: ARMS.down, armR: ARMS.down, head: [0, 6, 0] }, { frame: GO_FRAME, from: [penMid(3) + 0.1, 0.4] }),
  lane: sp(1.2, -5.65, YG + 0.15, 90, { bow: 8, head: [0, 8, 0] }, { frame: LANE_RUN, from: [DOOR_ST.x, -5.4] }),
  // гл. XX: «Только к девяти часам пришла Лиза» — спускается по винтовой лестнице к кассе
  meet20: sp(SAFE.x + 0.85, 1.0, F2, -90, { armL: [30, -10, 40, 0], armR: [40, 10, 60, -20], head: [0, 10, 0] }, { frame: MEET20, from: [SP.x - 0.1, 0.55] }),
}

// гл. XXI: Сивцев Вражек весенним вечером, побои у розового домика, окно Иванопуло, донесения (parts/shvarts21.ts)
const S21 = spots21({ YG, F2, ivMid: IV_MID, ivWinY0: IV_WIN.y0, iv0: IV0, ZB, lamp: LAMP, fenceZ: LANE.fence })
Object.assign(OSTAP_AT, S21.ostap)
Object.assign(IPP_AT, S21.ipp)
Object.assign(KOLYA_AT, S21.kolya)

// гл. XXX: жара у Иванопуло, карета под окном, спина Остапа (parts/shvarts30.ts)
const AT30: Shvarts30At = { YG, F2, iv0: IV0, ivMid: IV_MID, xr: XR, zb: ZB, ivWin: IV_WIN }
Object.assign(IPP_AT, spots30(AT30).ipp)

// гл. XXV: Остап на новом стуле, Ипполит Матвеевич перед ним — оба лицом к зрителю (кадры — со двора, в разрез)
const ROOM25: View3D = { at: [IV_MID - 0.05, F2 + 1.05, -2.3], w: 2.2, h: 2.3, yaw: -6, pitch: 8 }
const OSTAP25: View3D = { at: [IV_MID + 0.16, F2 + 1.12, -2.9], w: 1.6, h: 1.65, yaw: 6, pitch: 6 }
const IPP25: View3D = { at: [IV0 + 0.36, F2 + 1.3, -1.75], w: 1.5, h: 1.55, yaw: 9, pitch: 5 }
const SIT25: Pose = { sit: true, seat: 0.5, armL: ARMS.lap, armR: [40, -10, 70, -30], head: [-6, 0, 0] }
Object.assign(OSTAP_AT, {
  by25: sp(IV0 + 0.36, -2.95, F2, 64, { armL: ARMS.back, armR: [44, -16, 60, -30], head: [0, 12, 0] }, { frame: ROOM25 }),
  sit25: sp(IV_MID + 0.2, -3.0, F2, -26, SIT25, { legs: 72, frame: OSTAP25 }),
  squint25: sp(IV_MID + 0.2, -3.0, F2, -26, { ...SIT25, armL: ARMS.crossed, armR: ARMS.crossedB, head: [-10, 4, 22] }, { legs: 72, frame: OSTAP25 }),
  scold25: sp(IV_MID + 0.2, -3.0, F2, -26, { ...SIT25, bow: -6, armR: [96, -16, 50, -20], head: [-12, -6, 0] }, { legs: 72, frame: OSTAP25 }),
})
Object.assign(IPP_AT, {
  in25: sp(IV0 + 0.33, -1.75, F2, 24, { armL: ARMS.down, armR: ARMS.down, head: [0, 10, 0] }, { from: [IV0 + 0.3, 0.85], frame: ROOM25, hat: true }),
  stand25: sp(IV0 + 0.33, -1.75, F2, 24, { bow: 4, armL: ARMS.down, armR: [30, -6, 60, -20], head: [0, 16, 0] }, { frame: IPP25 }),
  report25: sp(IV0 + 0.33, -1.75, F2, 30, { armL: [40, -14, 70, -30], armR: [70, 10, 50, -20], head: [-10, 4, 0] }, { frame: IPP25 }),
  bow25: sp(IV0 + 0.33, -1.75, F2, 24, { bow: 16, armL: ARMS.down, armR: [30, -6, 60, -20], head: [0, 36, 0] }, { frame: IPP25 }),
  shake25: sp(IV0 + 0.33, -1.75, F2, 24, { bow: 2, armL: ARMS.down, armR: [30, -6, 60, -20], head: [0, 4, 0] }, { frame: IPP25 }),
})

/** Кадры соседей-говорящих: камера — в их пенале. */
const NEIGHBOR_FRAMES: Record<string, View3D> = {
  levaya: PEN_FRAME(0, -3.0),
  ivan: PEN_FRAME(0, -3.0),
  pen2: PEN_FRAME(1, -3.1, FM + 0.65),
  pen3: PEN_FRAME(2, -2.9, FM + 0.95),
}

function people(k: Kit, P: { views: Record<string, View3D>; mez: Mez; sec: Second; iv: Iv; cab: Cab; gate: THREE.Group; v17: Visions17 }): { ostap: Doll; ipp: Doll; kolya: Doll } {
  const ostap = doll(k, OSTAP_DANDY, 0, 0, { ...STAND })
  // бритый (гл. XVI–XXI) и с «серебряным газончиком» (флаг ix = lawn, с гл. XXIII)
  const ippBald = doll(k, IPPOLIT_BALD_HAT, 0, 0, { ...STAND })
  const ippLawn = doll(k, IPPOLIT_LAWN_HAT, 0, 0, { ...STAND })
  let ipp = ippBald
  const kolya = doll(k, KOLYA, 0, 0, { ...STAND })
  const liza = doll(k, LIZA, 0, 0, { ...STAND })
  // гл. XVII: Лиза «поспешно с затылка на лоб натягивала голубую вязаную шапочку»
  const lizaCap = doll(k, LIZA_CAP, 0, 0, { ...STAND })
  k.talker('ostap', ostap)
  k.talker('ipp', ippBald)
  k.talker('ipp', ippLawn)
  k.talker('kolya', kolya)
  k.talker('liza', liza)
  k.talker('liza', lizaCap)
  for (const d of [ostap, ippBald, ippLawn, kolya, liza, lizaCap]) d.root.visible = false

  // в пролётке: Остап ближе к зрителю (смотрим от посольства), Ипполит Матвеевич — дальше
  const C = P.cab
  const ostapCab = doll(k, OSTAP_DANDY, C.seatFar[0], C.seatFar[2], { sit: true, seat: C.seatY, turn: 90, armL: ARMS.lap, armR: [40, -10, 60, -20] }, { parent: C.root })
  const ippCab = doll(k, IPPOLIT_BALD_HAT, C.seatNear[0], C.seatNear[2], { sit: true, seat: C.seatY, turn: 90, armL: ARMS.lap, armR: ARMS.lap, head: [-30, -6, 0] }, { parent: C.root })
  seatLegs(ostapCab, 70)
  seatLegs(ippCab, 70)
  const izv = doll(k, IZVOZCHIK16, C.box[0], C.box[2], { sit: true, seat: C.boxY, turn: 90, armL: [40, -6, 50, -10], armR: [40, -6, 50, -10], head: [0, 6, 0] }, { parent: C.root })
  seatLegs(izv, 60)
  izv.life = 0.6
  k.talker('ostap', ostapCab)
  k.talker('ipp', ippCab)

  // ── соседи по пеналам ──
  const sosedka = doll(k, SOSEDKA, PEN_X[0] + 0.5, -3.0, { sit: true, seat: 0.5, turn: 20, armL: ARMS.lap, armR: [50, -10, 100, -60], head: [10, -4, 0] }, {})
  seatLegs(sosedka, 70)
  const ivan = doll(k, IVAN_ANDREEVICH, PEN_X[0] + 0.95, -2.3, { sit: true, seat: 0.46, turn: -10, armL: [50, -10, 60, -30], armR: [50, -10, 60, -30], bow: 10, head: [0, 22, 0] }, {})
  seatLegs(ivan, 76)
  const paper = k.plane(0.36, 0.26, k.mat('#ffffff', { map: newsTex(), rough: 1, side: THREE.DoubleSide }), 0, -0.12, 0.2, { parent: ivan.armR.c, rx: -30 })
  void paper
  const sonya = doll(k, SONYA, PEN_X[1] + 0.62, -3.35, { armL: [160, -10, 150, 0], armR: [160, 10, 150, 0], head: [0, 0, 0] }, {})
  sonya.root.position.y = FM + 0.56
  sonya.root.rotation.x = -Math.PI / 2
  sonya.life = 0.25
  // подушка поверх уха — «Да дайте же человеку поспать!»
  soft(k, 0.36, 0.1, 0.3, 0.04, k.mat('#e6dfcc', { rough: 1 }), 0.02, 0.16, 0.06, sonya.head)
  const spletnitsa = doll(k, SPLETNITSA, PEN_X[2] + 1.2, -2.55, { turn: 90, bow: 8, lean: 8, armL: [60, -10, 120, -50], armR: ARMS.down, head: [0, 0, 18] }, {})
  const spletnik = doll(k, SPLETNIK, PEN_X[2] + 1.15, -2.95, { sit: true, seat: 0.46, turn: 90, bow: 14, lean: 10, armL: ARMS.lap, armR: [70, -10, 130, -60], head: [0, 0, 20] }, {})
  seatLegs(spletnik, 74)
  const zverev = doll(k, ZVEREV, PEN_X[4] + 0.55, -2.5, { turn: 90, armL: [60, -30, 60, -20], armR: [60, 30, 60, 20], bow: 8, head: [0, 10, 0] }, {})
  const zvereva = doll(k, ZVEREVA, PEN_X[4] + 0.92, -2.5, { turn: -90, armL: [70, -30, 70, -20], armR: [70, 30, 70, 20], head: [0, -10, 0] }, {})
  const neighbors = [sosedka, ivan, sonya, spletnitsa, spletnik, zverev, zvereva]
  for (const d of neighbors) if (d !== sonya) d.root.position.y = FM
  k.talker('levaya', sosedka)
  k.talker('pen2', sonya)
  k.talker('pen3', spletnitsa)
  k.talker('pen3', spletnik)
  // гл. XVII: «— Много воли дано вашей сестре при советской власти, — сказали в крайнем слева пенале»
  k.talker('ivan', ivan)

  // ── переулок: милиционер ходит, посольские играют в теннис ──
  const mil = doll(k, MILITSIONER, 2, LANE.far1 + 0.6, { ...STAND, armL: ARMS.back, armR: ARMS.back })
  mil.root.position.y = YG + 0.15
  const patrol = async (j: number): Promise<void> => {
    const x = j % 2 ? 5.2 : -2.6
    await mil.walkTo(x, LANE.far1 + 0.6, 0.55)
    await mil.wait(2.2)
    return patrol(j + 1)
  }
  void patrol(1)
  const t1 = doll(k, TENNIS1, COURT.x0 + 1.4, -19.6, { ...STAND, turn: 90, armR: [40, 30, 30, 0] })
  const t2 = doll(k, TENNIS2, COURT.x1 - 1.4, -18.6, { ...STAND, turn: -90, armR: [40, 30, 30, 0] })
  for (const d of [t1, t2]) d.root.position.y = YG
  const racket = (d: Doll) => {
    const r = k.group(0, -0.06, 0.02, { parent: d.armR.c })
    rod(k, [0, 0, 0], [0, -0.32, 0.05], 0.012, k.mat('#6a4a30', { rough: 0.6 }), r, 5)
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.012, 5, 16), k.mat('#8a6a40', { rough: 0.6 }))
    rim.position.set(0, -0.46, 0.07)
    rim.scale.set(0.8, 1.15, 1)
    r.add(rim)
  }
  racket(t1)
  racket(t2)

  // ── экс-химики, новые студенты, посетительница из рассказа о скелете ──
  const chem = doll(k, EKSHIMIK, -3.3, -3.6, { sit: true, seat: 0.5, turn: 30, armL: [60, -20, 80, -30], armR: [40, 10, 70, -40], bow: 8 }, {})
  seatLegs(chem, 70)
  const g2 = guitar(k, chem.torso, 0, 0.22, 0.18)
  g2.rotation.set(0, Math.PI / 2, -0.9)
  const chemka = doll(k, EKSHIMICHKA, 1.15, -1.2, { ...STAND, turn: 180, bow: 12, armL: [50, -10, 40, -10], armR: [60, 10, 40, 0] }, {})
  const novs = [doll(k, NOVICHOK, GATE.x0 + 0.4, -6.2, { ...STAND, turn: 0, armL: [60, -10, 40, 0], armR: ARMS.down }), doll(k, NOVICHOK, GATE.x1 - 0.2, -6.7, { ...STAND, turn: -20, armR: ARMS.down, armL: [90, -10, 20, 0] })]
  for (const n of novs) {
    n.root.position.y = YG + 0.15
    suitcaseInHand(k, n.armR.c, 1, '#6a5a3e')
  }
  const brem = doll(k, BEREMENNAYA, SAFE.x + 0.5, 1.15, { ...STAND, turn: 160, lean: -10, armL: [40, 30, 90, -40], armR: [40, 30, 90, -40], head: [0, -14, 0] }, {})
  brem.root.position.y = F2

  // ── поставить на место ──
  type St = { cur: string; seq: number }
  const S = new Map<Doll, St>()
  const cur = new Map<Doll, Spot | null>()
  for (const d of [ostap, ippBald, ippLawn, kolya, liza, lizaCap]) S.set(d, { cur: '?', seq: 0 })
  const floorOf = (s: Spot) => (s.y < F1 - 0.1 ? 'lane' : s.y < F2 - 0.4 ? 'g' : s.y < FM - 0.4 ? '2' : 'm')
  const go = (d: Doll, table: Record<string, Spot>, key: string | undefined) => {
    const st = S.get(d)!
    const k2 = key && table[key] ? key : ''
    if (k2 === st.cur) return
    const prev = st.cur && st.cur !== '?' ? table[st.cur] : null
    st.cur = k2
    const my = ++st.seq
    const s = k2 ? table[k2] : null
    cur.set(d, s)
    if (!s) {
      d.root.visible = false
      return
    }
    d.root.visible = true
    const pose: Pose = { ...STAND, ...(s.pose ?? {}) }
    const lie = !!s.lie
    d.root.rotation.x = lie ? -Math.PI / 2 : 0
    d.life = lie ? 0.25 : 1
    seatLegs(d, s.legs ?? (pose.sit ? 70 : 0))
    if (d === ipp) ipp.hat(!s.hat, 'R')
    const same = !!prev && !prev.lie && !lie && !pose.sit && !prev.pose?.sit && floorOf(prev) === floorOf(s) && Math.abs(prev.y - s.y) < 0.2 && Math.hypot(prev.x - s.x, prev.z - s.z) < 7
    if (s.from && !same) {
      d.place(s.from[0], s.from[1], s.turn)
      d.root.position.y = s.y
      d.set({ ...pose, armL: ARMS.down, armR: ARMS.down, turn: s.turn })
      void d.walkTo(s.x, s.z, d === lizaCap && s.y < F1 ? 2.0 : 1.0).then(() => {
        if (S.get(d)!.seq === my) void d.pose({ ...pose, turn: s.turn }, 0.5)
      })
    } else if (same && prev) {
      d.root.position.y = s.y
      void d.pose({ ...STAND, armL: ARMS.down, armR: ARMS.down }, 0.3)
      void d.walkTo(s.x, s.z, 0.9).then(() => {
        if (S.get(d)!.seq === my) void d.pose({ ...pose, turn: s.turn }, 0.5)
      })
    } else {
      d.place(s.x, s.z, s.turn)
      d.root.position.y = s.y
      d.set({ ...pose, turn: s.turn })
    }
  }

  const frameSpeakers = (f: Flags) => {
    for (const [id, d] of [['ostap', ostap], ['ipp', ipp], ['kolya', kolya], ['liza', lizaCap.root.visible ? lizaCap : liza]] as [string, Doll][]) {
      const s = cur.get(d)
      if (f[id] === 'cab') P.views[id] = CAB_FRAME
      else if (id === 'ostap' && (f.skel === '1' || f.skel === 'fall')) P.views[id] = { at: [SAFE.x + 0.5, F2 + 1.05, 0.75], w: 3.0, h: 2.5, pitch: 5 }
      else if (s?.frame) P.views[id] = s.frame
      else if (s) P.views[id] = { at: [s.x, s.y + 1.2, s.z], w: 2.0, h: 1.8, pitch: 6 }
    }
    for (const [id, fr] of Object.entries(NEIGHBOR_FRAMES)) P.views[id] = fr
  }

  // ── флаги ──
  let doorOpen = 0
  let doorTo = 0
  let ivDoorOpen = 0
  let ivDoorTo = 0
  let skelMode = ''
  let skelT = 0
  let cabGo = false
  let cabT = 0
  let quarrel = false
  let matchOn = false
  const flameMatch = k.group()
  const matchFlame = k.cyl(0.0, 0.012, 0.04, k.glow('#ffd070', 0.95), 0, 0, 0, { parent: flameMatch, cast: false, seg: 6 })
  const matchHalo = halo('#ffb050', 0.5, 0.7, flameMatch, [0, 0.03, 0])
  const matchLight = point(k, [0, 0, 0], '#ffb860', 2.4, 4.0, 1.7, flameMatch)
  rod(k, [0, -0.06, 0], [0, 0.0, 0], 0.004, k.mat('#c8a878', { rough: 0.8 }), flameMatch, 3)
  flameMatch.visible = false
  ipp.armL.c.add(flameMatch)
  flameMatch.position.set(0.0, -0.12, 0.05)
  void matchFlame
  void matchHalo

  k.flagHooks.push((f: Flags) => {
    // внешность Ипполита Матвеевича: прежняя кукла прячется и забывает место
    const want = f.ix === 'lawn' ? ippLawn : ippBald
    if (want !== ipp) {
      ipp.root.visible = false
      S.get(ipp)!.cur = '?'
      cur.set(ipp, null)
      ipp = want
      S.get(ipp)!.cur = '?'
      ipp.armL.c.add(flameMatch)
    }
    const inCab = f.ostap === 'cab' || f.ipp === 'cab'
    go(ostap, OSTAP_AT, f.ostap)
    go(ipp, IPP_AT, f.ipp)
    go(kolya, KOLYA_AT, f.kolya)
    const capped = !!f.liza && !!LIZA_CAP_AT[f.liza]
    go(liza, LIZA_AT, capped || f.liza === 'gone' ? undefined : f.liza)
    go(lizaCap, LIZA_CAP_AT, capped ? f.liza : undefined)
    P.mez.cap.visible = !capped && f.liza !== 'gone'
    // гл. XVII: Коля ходит вдоль матраца, от его изголовья к двери и обратно
    const myP = ++paceSeq
    if (f.kolya === 'pace') {
      const pts: P2[] = [
        [penMid(3) + 0.36, -2.2],
        [penMid(3) + 0.36, -0.75],
      ]
      const step = async (j: number): Promise<void> => {
        if (myP !== paceSeq) return
        const [x, z] = pts[j % 2]
        await kolya.walkTo(x, z, 0.55)
        if (myP !== paceSeq) return
        await kolya.pose({ turn: j % 2 ? 180 : 0 }, 0.35)
        if (myP !== paceSeq) return
        await kolya.wait(0.35)
        return step(j + 1)
      }
      void kolya.wait(0.9).then(() => step(1))
    }
    whisper = f.whisper === '1'
    glee = f.glee === '1'
    // видения
    const vis = f.vision ?? ''
    for (const [id, g] of Object.entries(P.v17.sets)) g.visible = vis === id || (id === 'tolstoy' && (vis === 'asparagus' || vis === 'meat'))
    for (const d of vKolya) d.root.visible = false
    vKolya[0].root.visible = vis === 'bureau'
    vKolya[1].root.visible = vLiza.root.visible = vis === 'canteen'
    tolstoy.root.visible = vis === 'asparagus' || vis === 'meat'
    P.v17.asparagus.visible = vis === 'asparagus'
    P.v17.meat.visible = P.v17.leg.visible = vis === 'meat'
    visMode = vis
    // пролётка
    C.root.visible = !!f.cab || inCab
    ostapCab.root.visible = f.ostap === 'cab'
    ippCab.root.visible = f.ipp === 'cab'
    const go2 = f.cab === 'go'
    if (go2 && !cabGo) cabT = 0
    cabGo = go2
    if (!go2) C.root.position.x = CAB_AT.x
    // Колина дверь
    doorTo = f.door === 'open' ? 1 : 0
    // соседи
    const pens = f.pens !== '0'
    for (const d of neighbors) d.root.visible = pens
    quarrel = f.quarrel === '1'
    if (quarrel) {
      sosedka.place(PEN_X[0] + 0.7, -0.75, 180).set({ sit: false, armL: [80, -20, 60, -10], armR: [120, 20, 60, 0], head: [0, -10, 0] })
      seatLegs(sosedka, 0)
    } else {
      sosedka.place(PEN_X[0] + 0.5, -3.0, 20).set({ sit: true, seat: 0.5, armL: ARMS.lap, armR: [50, -10, 100, -60], head: [10, -4, 0] })
      seatLegs(sosedka, 70)
    }
    const prim = f.primus !== '0'
    P.mez.flame.flame.visible = P.mez.flame.glow.visible = prim
    P.mez.primusLight.visible = prim
    // переулок
    const ln = f.lane !== '0'
    mil.root.visible = t1.root.visible = t2.root.visible = ln
    // экс-химики, осада, скелет
    const chemOn = f.chem === '1'
    chem.root.visible = chemOn
    chemka.root.visible = chemOn && f.siege !== '1'
    const siege = f.siege === '1'
    for (const n of novs) n.root.visible = siege
    if (siege) {
      chem.place(GATE.x0 + 0.6, -4.0, 180).set({ sit: false, armL: [80, -10, 30, 0], armR: [80, 10, 30, 0], bow: 20 })
      seatLegs(chem, 0)
      chem.root.position.y = YG
      chem.root.visible = true
      chemka.place(GATE.x1 - 0.5, -3.9, 180).set({ sit: false, armL: [80, -10, 30, 0], armR: [80, 10, 30, 0], bow: 16 })
      chemka.root.position.y = YG
      chemka.root.visible = true
    } else {
      chem.place(-3.3, -3.6, 30).set({ sit: true, seat: 0.5, armL: [60, -20, 80, -30], armR: [40, 10, 70, -40], bow: 8 })
      seatLegs(chem, 70)
      chem.root.position.y = F1
      chemka.place(1.15, -1.2, 180).set({ sit: false, bow: 12, armL: [50, -10, 40, -10], armR: [60, 10, 40, 0] })
      chemka.root.position.y = F1
    }
    const sk = f.skel ?? ''
    if (sk !== skelMode) {
      skelMode = sk
      skelT = 0
    }
    P.sec.skeleton.visible = sk === '1' || sk === 'fall'
    if (sk !== 'fall') P.sec.skeleton.rotation.set(0, 0, 0)
    brem.root.visible = sk === 'fall'
    // спичка; ключ под кассой — пока Остап его не достал; голубая дверь открыта, когда концессионеры у Иванопуло
    matchOn = f.match === '1'
    flameMatch.visible = matchOn
    const inRoom = ['room', 'window', 'sleep', 'sill'].includes(f.ostap ?? '') || ['room', 'window', 'sleep', 'sill'].includes(f.ipp ?? '') || f.ivd === 'open'
    P.sec.key.visible = !inRoom && f.ostap !== 'key'
    ivDoorTo = inRoom || f.ostap === 'key' ? 1 : 0
    // постель на полу и стулья у Иванопуло
    P.iv.beds.visible = f.beds === '1'
    const n = Number(f.chairs) || 0
    const ripped = f.ripped === '1'
    P.iv.chairs.forEach((c, i) => {
      c.group.visible = i < n
      const at4 = n >= 4 ? IV_LAYOUT4[i] : IV_HOME[i]
      if (at4) {
        c.group.position.set(at4[0], F2, at4[1])
        c.group.rotation.y = at4[2] * D2R
      }
      if (c.ripped) c.ripped.visible = ripped
      c.cushion.visible = !ripped
    })
    frameSpeakers(f)
  })

  // ── гл. XVII: видения и соседи ──
  const V = P.v17
  const at = (v: V3, x: number, z: number): [number, number] => [v[0] + x, v[2] + z]
  const vKolya = [
    doll(k, KOLYA, ...at(V17.bureau, 0.05, -0.05), { ...STAND, turn: 120, bow: 22, armR: [70, -6, 30, -10], armL: [40, -10, 50, -20], head: [0, 20, 0] }),
    doll(k, KOLYA, ...at(V17.canteen, -0.82, -0.25), { sit: true, seat: 0.49, turn: 90, bow: 10, armR: [60, -6, 50, -20], armL: ARMS.lap, head: [0, 14, 0] }),
  ]
  vKolya[0].root.position.y = V17.bureau[1]
  vKolya[1].root.position.y = V17.canteen[1]
  seatLegs(vKolya[1], 70)
  const vLiza = doll(k, LIZA_CAP, ...at(V17.canteen, 0.42, -0.25), { sit: true, seat: 0.49, turn: -90, bow: 8, armL: [60, -6, 50, -20], armR: ARMS.lap, head: [0, 10, 0] })
  vLiza.root.position.y = V17.canteen[1]
  seatLegs(vLiza, 70)
  const tolstoy = doll(k, TOLSTOY, ...at(V17.tolstoy, 0.3, -0.62), { sit: true, seat: 0.48, turn: 0, bow: 6, armL: [50, -10, 40, -20], armR: [70, -10, 90, -30], head: [0, 6, 0] })
  tolstoy.root.position.y = V17.tolstoy[1]
  seatLegs(tolstoy, 70)
  tolstoy.armR.c.add(V.leg)
  V.leg.position.set(0, -0.06, 0.04)
  // спаржа в руке графа
  const spear = k.cyl(0.008, 0.01, 0.2, k.mat('#7a9a5a', { rough: 0.7 }), 0, -0.04, 0.03, { parent: tolstoy.armR.c, rx: 70, seg: 5, cast: false })
  for (const d of [...vKolya, vLiza, tolstoy]) d.root.visible = false
  let paceSeq = 0
  let whisper = false
  let glee = false
  let visMode = ''
  k.anim((t) => {
    // рейсфедер тянет линию
    if (visMode === 'bureau') {
      const q = (t * 0.3) % 1
      V.line.scale.x = Math.max(0.01, q)
      V.pen.position.x = -0.5 + q
    }
    // котлета шипит, булькает, пускает пряный дым
    if (visMode === 'cutlet') {
      V.cutlet.position.y = 0.92 + Math.abs(Math.sin(t * 2.2)) * 0.05
      V.cutlet.rotation.z = Math.sin(t * 1.7) * 0.05
      V.fat.forEach((b, i) => b.scale.setScalar(0.6 + Math.abs(Math.sin(t * 6 + i * 1.7)) * 0.9))
      V.smoke.forEach((sm, i) => {
        const q = (t * 0.32 + i / V.smoke.length) % 1
        sm.position.set(Math.sin(q * 5 + i) * 0.25, 1.0 + q * 1.4, 0.12 + Math.cos(q * 4 + i) * 0.1)
        const sc = 0.25 + q * 0.7
        sm.scale.set(sc, sc, 1)
        sm.material.opacity = 0.45 * Math.sin(q * Math.PI)
      })
    }
    // граф ест: спаржу — чинно, мясо — «лопал, лопал, лопал!»
    if (visMode === 'asparagus' || visMode === 'meat') {
      const fast = visMode === 'meat'
      const q = Math.max(0, Math.sin(t * (fast ? 4.2 : 1.6)))
      tolstoy.v.armR0 = 70 + q * (fast ? 60 : 45)
      tolstoy.v.armR2 = 90 + q * 40
      tolstoy.v.headX = 6 - q * (fast ? 10 : 4)
      if (fast && q > 0.8) tolstoy.say(0.2)
      spear.visible = !fast
    }
    // соседи прильнули к фанере / ликуют
    if (whisper || glee) {
      spletnitsa.v.headZ = 18 + (glee ? Math.sin(t * 7) * 10 : 0)
      spletnik.v.armR0 = glee ? 90 + Math.sin(t * 8) * 30 : 70
      ivan.v.headZ = whisper ? 18 : Math.sin(t * 5) * 8
      ivan.v.armL0 = glee ? 60 + Math.max(0, Math.sin(t * 9)) * 30 : 50
      ivan.v.armR0 = glee ? 60 + Math.max(0, Math.sin(t * 9 + 1)) * 30 : 50
      sosedka.v.headY = glee ? Math.sin(t * 4) * 20 : 30
      sosedka.v.armR0 = glee ? 120 + Math.sin(t * 6) * 25 : sosedka.v.armR0
      if (glee && Math.sin(t * 5) > 0.5) sosedka.say(0.2)
    }
  })

  // ── эффекты: фанера трясётся, касса вздрагивает ──
  let shakeAt = -10
  let clangAt = -10
  let clock = 0
  k.fx('shake', 1.6, (p) => {
    if (p < 0.03) shakeAt = clock
  })
  k.fx('clang', 0.8, (p) => {
    if (p < 0.05) clangAt = clock
  })

  // ── покадрово ──
  const ballArc = { from: new THREE.Vector3(), to: new THREE.Vector3() }
  k.anim((t, dt) => {
    clock = t
    // дверь Колиного пенала
    doorOpen += (doorTo - doorOpen) * Math.min(1, dt * 4)
    P.mez.kolDoor.rotation.y = doorOpen * 1.7
    ivDoorOpen += (ivDoorTo - ivDoorOpen) * Math.min(1, dt * 3)
    P.sec.ivDoor.rotation.y = (-90 - ivDoorOpen * 75) * D2R
    // фанера
    const sg = t - shakeAt
    const sh = sg >= 0 && sg < 1.6 ? Math.exp(-sg * 2.5) * Math.sin(sg * 38) : 0
    P.mez.plywood.rotation.z = sh * 0.004
    P.mez.plywood.position.x = sh * 0.02
    const cg = t - clangAt
    const cl = cg >= 0 && cg < 0.8 ? Math.exp(-cg * 6) * Math.sin(cg * 50) : 0
    P.sec.safe.position.x = SAFE.x + cl * 0.012
    // примус «ржёт»
    const fl = P.mez.flame.flame
    fl.scale.set(1 + 0.15 * Math.sin(t * 31), 1 + 0.3 * Math.sin(t * 23) + 0.15 * Math.sin(t * 47), 1 + 0.15 * Math.sin(t * 29))
    P.mez.primusLight.intensity = 1.6 * (1 + 0.2 * Math.sin(t * 37))
    // Зверевы целуются
    zverev.v.headX = 10 + Math.sin(t * 1.1) * 3
    zvereva.v.headX = -10 + Math.sin(t * 1.1) * 3
    // сплетники прижались ухом к фанере; в перепалке все машут руками
    spletnitsa.v.headZ = 18 + Math.sin(t * 0.7) * 3
    if (quarrel) {
      sosedka.v.armR0 = 100 + Math.sin(t * 5) * 30
      sosedka.v.headY = Math.sin(t * 3) * 20
      if (Math.sin(t * 6) > 0) sosedka.say(0.2)
      spletnik.v.armR0 = 70 + Math.sin(t * 4) * 20
    }
    // спичка дрожит
    if (matchOn) matchLight.intensity = 2.4 * (1 + 0.15 * Math.sin(t * 17) + 0.1 * Math.sin(t * 41))
    // скелет падает на посетительницу
    if (skelMode === 'fall') {
      skelT += dt
      const p = clamp01(skelT / 0.9)
      P.sec.skeleton.rotation.z = p * p * 0.95
      P.sec.skeleton.rotation.x = p * p * 0.35
    }
    // пролётка уезжает
    if (cabGo) {
      cabT += dt
      const d = Math.min(30, cabT * cabT * 0.6)
      C.root.position.x = CAB_AT.x + d
      rollCab(C, d, cabT < 12 ? 1 : 0)
    } else rollCab(C, 0, 0)
    // теннис: мячик летит дугой от одного к другому
    const per = 1.7
    const q = (t / per) % 2
    const forward = q < 1
    const ph = forward ? q : q - 1
    ballArc.from.set(COURT.x0 + 1.9, YG + 1.1, -19.4)
    ballArc.to.set(COURT.x1 - 1.9, YG + 1.1, -18.8)
    const a = forward ? ballArc.from : ballArc.to
    const b = forward ? ballArc.to : ballArc.from
    lan.ball.position.set(a.x + (b.x - a.x) * ph, a.y + Math.sin(ph * Math.PI) * 1.6 - (ph > 0.8 ? (ph - 0.8) * 2.5 : 0), a.z + (b.z - a.z) * ph)
    const hitL = forward ? Math.max(0, 1 - q * 5) : Math.max(0, 1 - Math.abs(q - 2) * 5)
    const hitR = forward ? Math.max(0, 1 - Math.abs(q - 1) * 5) : 0
    t1.v.armR0 = 40 + hitL * 70
    t1.v.armR1 = 30 - hitL * 40
    t2.v.armR0 = 40 + hitR * 70
    t2.v.armR1 = 30 - hitR * 40
    // флаг посольства колышется
    lan.flag.rotation.y = Math.sin(t * 1.3) * 0.25
  })
  // гл. XXV: Ипполит Матвеевич мотает головой, докладывает, тяжело дышит; Остап распекает
  k.anim((t) => {
    const ik = S.get(ipp)?.cur ?? ''
    if (ik === 'shake25') ipp.v.headY = Math.sin(t * 9) * 26
    if (ik === 'report25') {
      ipp.v.armR0 = 70 + Math.sin(t * 2.6) * 22
      ipp.v.armL0 = 40 + Math.sin(t * 1.7 + 1) * 14
      ipp.v.headY = Math.sin(t * 1.1) * 12
      if (Math.sin(t * 3.3) > 0) ipp.say(0.2)
    }
    if (ik === 'stand25') ipp.v.bow = 4 + Math.max(0, Math.sin(t * 1.4)) * 5
    if (S.get(ostap)?.cur === 'scold25') ostap.v.armR0 = 96 + Math.sin(t * 3.1) * 18
  })
  return {
    ostap,
    get ipp() {
      return ipp
    },
    kolya,
  }
}

let lan: Lane

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  // утро: «Прекрасное утро, сударыня»; солнце — со стороны переулка, светит в окна
  day: {
    sky: ['#a8b8c0', '#d8d8c8', '#f0e6cc'],
    sun: { dir: [0.38, 0.72, -0.58], color: '#fff0d4', power: 3.4 },
    hemi: { sky: '#eee6d2', ground: '#6a5a46', power: 1.3 },
    fog: { color: '#e6dcc6', density: 0.004 },
    exposure: 1.2,
    sat: 0.42,
    clouds: { color: '#fffaf0', opacity: 0.4 },
    ink: '#20160e',
    paper: '#f2e2c0',
    vignette: 0.44,
  },
  // гл. XXX: «В комнате Иванопуло было так жарко…» — белое полуденное солнце, марево над переулком
  heat: {
    sky: ['#b4c0c2', '#e4dcc6', '#f6e8c8'],
    sun: { dir: [0.3, 0.82, -0.48], color: '#fff2d2', power: 3.9 },
    hemi: { sky: '#f4ead2', ground: '#7a6448', power: 1.4 },
    fog: { color: '#efe2c4', density: 0.007 },
    exposure: 1.26,
    sat: 0.44,
    clouds: { color: '#fffaf0', opacity: 0.25 },
    ink: '#24180e',
    paper: '#f6e4c0',
    vignette: 0.46,
  },
  // видения гл. XVII: светлая дымка, солнце спереди — над двором, где висят «студии» видений
  dream: {
    sky: ['#e8dcc4', '#efe4cc', '#f4ead4'],
    sun: { dir: [0.25, 0.75, 0.62], color: '#fff6e4', power: 2.6 },
    hemi: { sky: '#f6eedc', ground: '#a89070', power: 1.4 },
    fog: { color: '#efe4cc', density: 0.003 },
    exposure: 1.25,
    sat: 0.42,
    ink: '#20160e',
    paper: '#f2e2c0',
    vignette: 0.62,
  },
  // «совершенно темный коридор»: свет — с лестницы и от спички
  dark: {
    sky: ['#3a3e44', '#4a4c4e', '#5a5856'],
    sun: { dir: [0.38, 0.72, -0.58], color: '#c8d0dc', power: 0.45 },
    hemi: { sky: '#6a7284', ground: '#2a241e', power: 0.7 },
    fog: { color: '#2a2a2a', density: 0.004 },
    exposure: 1.75,
    sat: 0.35,
    ink: '#0c0a08',
    paper: '#e8d8bc',
    vignette: 0.7,
  },
  // весенний вечер (гл. XXI): «Окна были распахнуты», в палатках керосиновые лампочки
  evening: {
    sky: ['#2c3a50', '#5a6a7a', '#d89a68'],
    sun: { dir: [-0.6, 0.22, -0.76], color: '#ffae72', power: 1.5 },
    hemi: { sky: '#8a96a8', ground: '#3a2e24', power: 1.1 },
    fog: { color: '#5a5258', density: 0.006 },
    exposure: 1.35,
    sat: 0.46,
    lit: true,
    vignette: 0.55,
  },
  // ночь (гл. XL): «Луна прыгала по облачным кочкам… Газовые фонари… тревожно светились»
  night: {
    sky: ['#05080e', '#0c1420', '#18242e'],
    sun: { dir: [0.4, 0.6, -0.7], color: '#9ab0c8', power: 0.5 },
    hemi: { sky: '#34445a', ground: '#141210', power: 0.9 },
    fog: { color: '#0c1218', density: 0.01 },
    exposure: 1.6,
    sat: 0.4,
    disc: { pos: [-60, 60, -220], r: 5, color: '#e6eef2', glow: 0.3 },
    stars: 0.5,
    clouds: { color: '#3a4450', opacity: 0.5 },
    lit: true,
    ink: '#06080a',
    paper: '#e2d4bc',
    vignette: 0.7,
  },
}

export const shvarts3d: Scene3D = {
  id: 'shvarts',
  title: 'Общежитие имени монаха Бертольда Шварца',
  fov: 30,
  shadow: { center: [0, 4.2, -2.4], size: 13 },
  cast: [OSTAP_DANDY, IPPOLIT_BALD_HAT, IPPOLIT_LAWN_HAT, KOLYA, LIZA, LIZA_CAP, TOLSTOY, SOSEDKA, IVAN_ANDREEVICH, SONYA, SPLETNITSA, SPLETNIK, ZVEREV, ZVEREVA, EKSHIMIK, EKSHIMICHKA, NOVICHOK, BEREMENNAYA, MILITSIONER, TENNIS1, TENNIS2, IZVOZCHIK16, ...SHVARTS20_CAST, ...SHVARTS21_CAST, ...SHVARTS30_CAST, ...SHVARTS40_CAST],
  beasts: [CAB_HORSE],
  defaultTime: 'day',
  times,
  build(k) {
    const M = mats(k)
    const sh = shell(k, M)
    groundFloor(k, M)
    const sec = secondFloor(k, M)
    const mez = mezzanine(k, M)
    const iv = ivanopulo(k, M)
    const yd = yard(k, M)
    lan = lane(k, M)
    const c = cab(k, CAB_AT.x, CAB_AT.z, 0)
    const v17 = visions17(k, M)
    const dolls = people(k, { views: shvarts3d.views, mez, sec, iv, cab: c, gate: yd.gate, v17 })
    // гл. XX: искатель Пфеферкорнов, жильцы в коридоре, граммофоны, видения серенады
    const s20 = shvarts20(k, { F2, FM, safeX: SAFE.x, penX: PEN_X, ivX: IV0, stairX: ST.x1 + 0.3 }, shvarts3d.views)
    k.flagHooks.push(s20.flags)
    k.anim(s20.tick)
    // гл. XXI: весенний вечер, толстяк у окна, кот, распахнутое окно Иванопуло, агенты Остапа, блокнот
    const s21 = shvarts21(k, { YG, F1, F2, ZB, T, ivMid: IV_MID, ivWin: IV_WIN, iv0: IV0, xr: XR, win1: WIN1, lamp: LAMP, stall: STALL, fenceZ: LANE.fence, ivSash: sh.ivSash, ivLit: sh.ivLit }, shvarts3d.views)
    k.flagHooks.push(s21.flags)
    k.anim(s21.tick)
    s21.attach(dolls)
    // гл. XXX: свой Остап главы, карета в переулке, стулья у стен, эффект crack30
    const s30 = shvarts30(k, AT30, shvarts3d.views, iv.chairs)
    k.flagHooks.push(s30.flags)
    k.anim(s30.tick)
    // гл. XL: последний день и последняя ночь у Иванопуло — комната «на площадке», переулок в дождь и ночью (parts/shvarts40.ts)
    const s40 = shvarts40(k, { YG, F2, C2, ZB, ZF, T, XR, iv0: IV0, ivMid: IV_MID, ivWin: IV_WIN, ivDoor: IV_DOOR, lamp: LAMP, fenceZ: LANE.fence, doorSt: DOOR_ST, safeX: SAFE.x, stairX: ST.x1, M, ivLit: sh.ivLit, litWindows: sh.litWindows }, shvarts3d)
    k.flagHooks.push(s40.flags)
    k.anim(s40.tick)
    s40.attach(dolls)
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(shvarts3d.hotspots)) k.ball(0.03, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
    // подсветка разреза со двора: этажи, мезонин; свет с лестницы в тёмном коридоре
    const fills = [point(k, [0.5, 1.8, 5.0], '#ffe2c0', 5.6, 18, 1.0), point(k, [1.5, 4.9, 4.2], '#ffe2c0', 3.0, 13, 1.2), point(k, [-0.5, 8.1, 4.0], '#ffe6c8', 2.8, 12, 1.2)]
    // в тёмном коридоре — холодный отсвет с лестницы и из пролёта винтовой лестницы
    const stairGlow = point(k, [0.0, F2 + 2.2, 1.3], '#b8c8de', 0, 11, 1.1)
    k.timed.push((time, lit) => {
      const dark = time === 'dark'
      fills.forEach((f, i) => {
        f.intensity = dark ? 0.15 : lit ? [4.0, 2.2, 2.0][i] : [5.6, 3.0, 2.8][i]
        f.color.set(lit ? '#ffc890' : '#ffe2c0')
      })
      stairGlow.intensity = dark ? 2.6 : 0
      for (const w of sh.litWindows) w.visible = lit
      lan.lampLight.intensity = time === 'night' ? 9 : time === 'evening' ? 4 : 0
      for (const o of lan.lampGlow) o.visible = lit
      lan.stallGlow.visible = lit
    })
  },
  views: {
    wide: { at: [0, 4.7, -1.4], w: 17.5, h: 12.6, pitch: 4 },
    yard: { at: [0, 3.2, 1.2], w: 24, h: 13, pitch: 8 },
    chem: { at: [-1.0, 1.4, -1.6], w: 9.4, h: 4.6, pitch: 4 },
    gate: { at: [GATE.x0 + 0.9, 0.8, -5.2], w: 6.4, h: 4.4, yaw: 150, pitch: 8 },
    facade: { at: [0, 4.6, -5.0], w: 16.5, h: 11.5, yaw: 180, pitch: 10 },
    sign: { at: [DOOR_ST.x + 0.6, 1.5, -5.0], w: 3.4, h: 2.6, yaw: 180, pitch: 4 },
    cab: { at: [CAB_AT.x + 0.4, 1.2, CAB_AT.z], w: 6.2, h: 4.6, yaw: 165, pitch: 12 },
    lane: { at: [0.6, 1.2, -12.4], w: 8, h: 5.2, yaw: 180, pitch: 12 },
    fence: { at: [4.0, 1.3, LANE.fence], w: 7.0, h: 4.4, yaw: 20, pitch: 8 },
    embassy: { at: [6.0, 4.6, -24.0], w: 11.0, h: 10.0, pitch: 10 },
    tennis: { at: [COURT.net, 0.6, -19.2], w: 13, h: 8.0, pitch: 46 },
    lamp: { at: [LAMP.x, 2.4, LAMP.z], w: 3.6, h: 4.4, yaw: 160, pitch: 6 },
    stairs: { at: [-6.5, 1.9, -1.6], w: 4.4, h: 4.6, yaw: 14, pitch: 6 },
    corridor: { at: [-1.2, F2 + 1.2, 0.95], w: 9.4, h: 4.0, pitch: 4 },
    snore: { at: [-2.1, F2 + 1.2, 0.85], w: 2.6, h: 2.2, pitch: 4 },
    safe: { at: [SAFE.x, F2 + 0.8, SAFE.z + 0.3], w: 1.9, h: 1.7, yaw: -14, pitch: 8 },
    key: { at: [SAFE.x + 0.1, F2 + 0.05, SAFE.z + SAFE.d], w: 0.9, h: 0.75, yaw: -10, pitch: 22 },
    skeleton: { at: [SAFE.x + 0.5, F2 + 1.0, 0.7], w: 2.6, h: 2.4, pitch: 6 },
    spiral: { at: [SP.x, F2 + 1.6, 0.2], w: 2.6, h: 3.6, pitch: 10 },
    mez: { at: [-0.4, FM + 0.8, -1.6], w: 9.4, h: 6.2, pitch: 36 },
    pens: { at: [-0.7, FM + 0.6, -2.2], w: 8.0, h: 5.4, pitch: 46 },
    passage: PASS_FRAME,
    door: { at: [penMid(3), FM + 1.1, 0.2], w: 2.4, h: 2.4, pitch: 6 },
    pen4: { at: [penMid(3), FM + 0.45, -3.1], w: 2.4, h: 2.3, pitch: 45 },
    couple: KOL_FRAME,
    mattress: { at: [penMid(3), FM + 0.22, -3.4], w: 1.3, h: 1.0, pitch: 30 },
    zverev: PEN_FRAME(4, -2.7, FM + 1.0),
    primus: { at: [PEN_X[4] + 1.05, FM + 0.75, -1.8], w: 0.9, h: 0.8, pitch: 18 },
    pen1: PEN_FRAME(0, -3.0),
    pen2v: PEN_FRAME(1, -3.1, FM + 0.65),
    pen3v: PEN_FRAME(2, -2.9, FM + 0.95),
    ivdoor: { at: [IV0 - 0.05, F2 + 1.35, (IV_DOOR.z0 + IV_DOOR.z1) / 2], w: 1.5, h: 1.6, yaw: -62, pitch: 4 },
    note: { at: [IV0 - 0.04, F2 + 1.5, (IV_DOOR.z0 + IV_DOOR.z1) / 2], w: 0.42, h: 0.36, yaw: -88, pitch: 0 },
    room: ROOM_FRAME,
    wall: { at: [XR - 0.05, F2 + 1.4, -1.6], w: 2.4, h: 2.2, yaw: -20, pitch: 4 },
    window: { at: [IV_WIN.x, IV_WIN.y0 + 0.7, ZB], w: 1.5, h: 1.8, pitch: 12 },
    sill: { at: [IV_MID, F2 + 1.1, -3.7], w: 1.7, h: 1.6, pitch: 10 },
    sleep: { at: [IV_MID, F2 + 0.35, -2.3], w: 2.0, h: 1.8, pitch: 20 },
    cushion: { at: [IV_MID - 0.08, F2 + 0.1, -4.0], w: 0.9, h: 0.7, pitch: 38 },
    chairs: { at: [IV_MID, F2 + 0.7, -2.2], w: 2.0, h: 2.0, pitch: 12 },
    // гл. XXV
    room25: ROOM25,
    chair4: { at: [IV_MID + 0.18, F2 + 0.55, -3.0], w: 1.4, h: 1.3, yaw: 8, pitch: 16 },
    // гл. XVII
    quarrel: { at: [penMid(3) + 0.08, FM + 0.6, -2.15], w: 1.9, h: 2.5, pitch: 52 },
    cap: CAP_FRAME,
    lanerun: LANE_RUN,
    bureau: { at: [V17.bureau[0] + 0.1, V17.bureau[1] + 1.25, V17.bureau[2] - 0.3], w: 3.4, h: 2.4, pitch: 6 },
    budget: { at: [V17.bureau[0] - 1.25, V17.bureau[1] + 1.75, V17.bureau[2] - 1.5], w: 1.3, h: 1.0, pitch: 0 },
    canteen: { at: [V17.canteen[0], V17.canteen[1] + 1.25, V17.canteen[2] - 0.3], w: 3.4, h: 2.5, pitch: 6 },
    menu: { at: [V17.canteen[0] + 1.55, V17.canteen[1] + 1.7, V17.canteen[2] - 1.5], w: 1.0, h: 1.2, pitch: 0 },
    cutlet: { at: [V17.cutlet[0] + 0.1, V17.cutlet[1] + 0.95, V17.cutlet[2] - 0.3], w: 2.4, h: 1.75, pitch: 16 },
    tolstoy: { at: [V17.tolstoy[0] + 0.3, V17.tolstoy[1] + 1.1, V17.tolstoy[2] - 0.15], w: 2.4, h: 1.8, pitch: 8 },
    ivan: PEN_FRAME(0, -3.0),
    // гл. XX (высоты дописывает parts/shvarts20.ts)
    wait20: WAIT20,
    meet20: MEET20,
    ...SHVARTS20_VIEWS,
    // гл. XXI (остальные дописывает parts/shvarts21.ts)
    ...SHVARTS21_VIEWS,
    // гл. XXX
    ...views30(AT30),
    // гл. XL (остальные дописывает parts/shvarts40.ts)
    ...SHVARTS40_VIEWS,
    // говорящие — пересчитываются по флагам
    ostap: { at: [0, FM + 1.1, 0.8], w: 2.4, h: 2.0 },
    ipp: { at: [0, FM + 1.1, 0.8], w: 2.4, h: 2.0 },
    kolya: KOL_FRAME,
    liza: KOL_FRAME,
    levaya: PEN_FRAME(0, -3.0),
    pen2: PEN_FRAME(1, -3.1, FM + 0.65),
    pen3: PEN_FRAME(2, -2.9, FM + 0.95),
  },
  hotspots: {
    sign: [DOOR_ST.x, 1.55, ZB - T - 0.05],
    safe: [SAFE.x - 0.25, F2 + 1.0, SAFE.z + SAFE.d + 0.02],
    key: [SAFE.x + 0.1, F2 + 0.03, SAFE.z + SAFE.d - 0.05],
    skeleton: [SAFE.x + 0.85, F2 + 1.7, CZ + 0.4],
    mattress: [penMid(3), FM + 0.3, -3.0],
    primus: [PEN_X[4] + 1.05, FM + 0.8, -1.8],
    door: [penMid(3), FM + 1.4, PZ + 0.05],
    note: [IV0 - 0.05, F2 + 1.5, (IV_DOOR.z0 + IV_DOOR.z1) / 2],
    wall: [XR - 0.05, F2 + 1.5, -1.4],
    window: [IV_WIN.x, IV_WIN.y0 + 0.8, ZB + 0.05],
    cushion: [IV_MID - 0.08, F2 + 0.14, -4.12],
    tennis: [COURT.net, YG + 1.2, -19.0],
    embassy: [(TOWER.x0 + TOWER.x1) / 2, 5.0, TOWER.z0],
    spiral: [SP.x, F2 + 1.4, SP.z + 0.3],
    chairs: [IV_MID, F2 + 0.6, -2.2],
    chair4: [IV_MID + 0.18, F2 + 0.5, -3.0],
    cap: [PEN_X[3] + 0.1, FM + 1.52, -1.5],
    budget: [V17.bureau[0] - 1.25, V17.bureau[1] + 1.75, V17.bureau[2] - 1.48],
    menu: [V17.canteen[0] + 1.55, V17.canteen[1] + 1.7, V17.canteen[2] - 1.48],
    cutlet: [V17.cutlet[0], V17.cutlet[1] + 0.98, V17.cutlet[2] + 0.12],
    // гл. XXI
    bloknot: [IV_WIN.x - 0.12, IV_WIN.y0 + 0.03, ZB + 0.2],
    zapas: [XR - 0.14, F2 + 0.4, -3.0],
    ograda: [1.25, YG + 1.2, LANE.fence],
    okna21: [WIN1[4], 0.9, ZB - T - 0.12],
    // гл. XXX
    ...hot30(AT30),
  },
}
