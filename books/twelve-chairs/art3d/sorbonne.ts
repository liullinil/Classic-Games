// Меблированные комнаты «Сорбонна» — в объёме (глава XI «Алфавит «Зеркало жизни»»; дальше — глава XII:
// утро в «Сорбонне», отец Федор в номере 13, карандаш в замочной скважине).
//
// Два участка одной декорации (далеко друг от друга по X, снимаются порознь):
//
// 1. ЭТАЖ В РАЗРЕЗЕ (x ≈ −5,4…5,4). Передней стены нет, зритель смотрит из +Z в −Z. Посередине — коридор,
//    уходящий в глубину (до z = −11): «В концах коридора оба разом поворачивались» (гл. XII); по полу — красная
//    ковровая дорожка («хлопая шнурками по ковру»), по стенам — масляная панель, двери номеров — белые, «в трещинах»,
//    с овальными номерками и замочными скважинами; в конце — окно и рукомойник, под потолком — голые лампочки.
//    Слева от коридора — номер 13 (в главе XI — номера, которые обозревает Остап: флаг nomer):
//      nomer=7 — «семирублевые номера… остался недоволен их меблировкой»: плюшевый диван, кресло, круглый стол
//               с бахромой, пальма в кадке, бархатные шторы, люстра, медные шары на кровати, малиновые обои;
//      nomer=5 — «Убранство… понравилось ему больше, но ковры были какие-то облезшие и возмущал запах»;
//      nomer=3 — «все хорошо за исключением картин»: пейзажи по всем стенам;
//      без nomer — простой номер (кровать, стул, столик): номер 13 отца Федора в главе XII.
//    Справа от коридора — номер концессионеров «за рубль восемьдесят»: «Там не было пейзажей, не было ковров,
//    а меблировка была строго выдержана: две кровати и ночной столик». Между кроватями — «ущелье»; у правой кровати —
//    «разбитый матрац» с вылезшими пружинами. Окно — в правой стене.
// 2. УЛИЦА (x ≈ 20…42). Фасады стена к стене: «Меблированные комнаты «Сорбонна»» и соседние — «Ливадия»
//    («Из соседних номеров «Ливадия»»: клопы набегают оттуда).
//
// Время: day (по умолчанию), evening — «вечер, зеленый и холодный» (горят лампочки), morning — тёплое солнечное
// утро (гл. XII: «За ночь холод был съеден без остатка»), night.
//
// Флаги:
//   ostap   = street | corridor | seven | five | three | room | ask | dress | beat | money | leave | door13 | bed
//             у подъезда / идёт по коридору / в номере слева (семирублевый — недоволен мебелью; пятирублевый — зажал нос;
//             трехрублевый — перед пейзажем) / в своём номере / спрашивает коридорного / облачается в жилет / выбивает
//             пиджак о спинку кровати / требует денег на представительство / уходит в коридор / нагнулся к замочной
//             скважине номера 13 (гл. XII) / сидит на своей кровати (гл. XII)
//   vest=1  — Остап в голубом жилете в любом положении (с money, leave — всегда)
//   ipp     = street | corridor | follow | room | sit | give | pace | fall | toss | bed | walk
//             у подъезда / в коридоре / идёт за Остапом по номерам / стоит в своём номере / сидит на кровати / даёт деньги /
//             ходит в «ущелье между двумя кроватями» / валится на постель / переваливается с боку на бок / лежит /
//             гуляет по коридору взад-вперёд (гл. XII)
//   koridor = lead | door | run   — показывает номера (у двери 13) / в дверях номера концессионеров / бежит по коридору
//   staff   = run     — «переполошил весь небольшой штат отельной прислуги»: горничная с бельём, управляющий с ключами
//   door13  = open    — дверь номера 13 открыта (куклу отца Федора добавит глава XII)
//   dream   = kasha | rose  — «А маслом… каши не испортишь»: горшок каши с маслом / «розовая мечта»
//   bugs=1  — «доисторические животные в матрацах» ползут по матрацу
// Эффекты: springs — «Пружины под ним блеяли»: матрац ходит ходуном; slam — дверь номера концессионеров хлопает.
// Виды: wide; улица — facade, sign, livadia, entrance; коридор — corridor (вглубь), staff, far (конец с окном),
// door13, keyhole, rules; номер слева — nomer, mebel, carpet, pics; свой номер — room, beds, bed2, mattress, table,
// door, window, dream, bugs; говорящие — ostap, ipp, koridor.
//
// ═══ Глава XII «Знойная женщина — мечта поэта» (всё ниже видно только по флагам главы) ═══
// 3. ГОСТИНИЧНЫЙ ДВОР (x ≈ −42…−22): задний фасад «Сорбонны» с кухонной дверью и карнизом («Ветер млел под карнизом»),
//    дровяной сарай под железной крышей с котами, мусорный ящик (капустные листья, очистки и букетик фиалок —
//    «несло запахом фиалки и супа пейзан»), забор с воробьями, курица; над крышами — «мелкие облачные клецки».
// 4. УЛИЦА ДАЛЬШЕ (x ≈ 45…72): дом с лавками «Мануфактура» и «Галантерея» под «рифлеными железными шторами»,
//    угол Кооперативной (табличка), грузовик Мельстроя с лопнувшей рессорой и Полесов, «подававший советы».
//    У подъезда «Сорбонны» — гостиничная линейка «с вывеской «Сорбонна»» и делегаты на открытие трамвая.
// Время: dawn — «Под утро он ввалился в номер»: серый предрассветный свет, лампочка не горит.
// Флаги главы XII:
//   hen = walk | fly · birds=1 (воробьи) · cats=1 · passers=1 (ранние прохожие) · koridor = yard (бежит с бельём)
//   deleg = corridor | out (делегаты в коридоре / высадились на тротуар) · lineyka=1 (линейка у подъезда, делегаты на ней)
//   shutters = up (шторы лавок взлетают) · sovr=1 (совработники в ватных пальто) · melstroy=1 (грузовик и шофёр)
//   polesov = advise
//   ostap = lie (в постели со штиблетом) | receipt (протягивает расписку) | bed (сидит на кровати) | out (выходит в коридор,
//           наступая на шнурки) | tease | shout | back (идёт назад, хлопая шнурками) | rush | keyhole (у замочной
//           скважины, ладонь трубой) | dodge | tug | won | trophy | sing | carve | return | orders | tear | kick
//           (в пиджаке, уходит и пинает дверь № 13) — в рубахе и голубом жилете;
//           dandy | heels | orate | tell | polish | tush — вечером в обновках; stroke | dream | sleep — под утро в носках
//   ipp   = wash | towel (без пенсне: оно на ночном столике) | read | pay | walk2 | turn | meet | sulk | laugh | orders
//           | go | worry | up | wave | elbow (лёжа, на локте); прежние sit, walk, bed — как в главе XI
//   fyodor = out | walk | meet | stroll | fade | meet2 | shrink | retreat | cower | in | peek | stab | tug | fall | sit13
//           | growl — отец Федор в синей косоворотке с кисточкой (in, stab, tug, fall, sit13, growl — в номере 13)
//   door13 = open (как прежде); дверь приоткрывается сама при fyodor=peek
//   pencil = stab | tug | ostap | back — карандаш в замочной скважине / тянут / в руке Остапа / снова в скважине
//   orders = five | four | three | two — зелёные корешки ордеров (рваные — «в лапшу» на полу)
//   dream = mount — «Тридцатирублевая пылинка исчезла в сиянии брильянтовой горы» · shoes = table (башмаки на столике)
// Эффекты гл. XII: splash (умывание), shut13, lock, kick13 (дверь № 13), tush.
// Виды гл. XII: двор — yard, sparrows, hen, sky, bin, eaves, cats, run; улица — passers, lineyka, sunny, shutters,
// sovr, melstroy, polesov, spring; номер — basin, boots, receipt, carve, orders, dandy, heels, shoes, bed1;
// коридор — fyodor, meet, tease, peek, cutaway, pencil, tugwin, room13 (keyhole — Остап у скважины).
//
// ═══ Глава XIV (ночь и «пять часов утра»; свои куклы — флаги глав XI–XII их не трогают) ═══
//   o14 = bring (входит со стулом) | perch (сидит на стуле посредине) | pliers | ready | grope (шарит между
//         пружинами) | knees («принялся чистить коленки») | cheer | pace | loot (брошь, браслет, ложечки, ситечко)
//         | talk | stash (запихивает обломки под кровать) | count | go — Остап-щёголь
//   i14 = worry (ходит по «ущелью» между кроватями) | stun | rush | hover | push | fume | nunu («Ну? Ну?») | dive |
//         limp («обвисли руки») | stash | count | go — Ипполит Матвеевич
//   chair14 = whole | open | under — стул вдовы посредине номера / вскрыт / обломки под кроватью
//   cash14=1 — деньги на ночном столике. Виды: chair14, loot14; предметы pliers, loot14.

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { beast } from '../../../src/stage3d/beast'
import { ARMS, doll, type Doll, type Pose } from '../../../src/stage3d/doll'
import { fence, roof, wall, windowUnit, type Kit, type V3 } from '../../../src/stage3d/kit'
import { canvasTex, planks, plaster, roofTin, signTex, speckle, stains, wallpaper } from '../../../src/stage3d/textures'
import { FYODOR_SHIRT, IPPOLIT_BALD, OSTAP, OSTAP_DANDY, OSTAP_VEST, POLESOV, TOWNSMAN, TOWNSWOMAN } from './cast'
import { GORNICHNAYA, KORIDOR, OSTAP_SHIRT, UPRAV } from './cast/ch11'
import { DELEGATES, LINEYKA_DRIVER, OSTAP_SOCKS, SHOFER, SOVSLUZH } from './cast/ch12'
import { CAB_HORSE } from './parts/cab'
import { gambsChair } from './parts/gambs'
import { bird, birdIdle, cat, catIdle, hen, henFlap, type Bird, type Cat, type Hen } from './parts/critters'
import { picture, slab, wallX, wallZ } from './parts/cutaway'
import { bentChairTpl, officeMats, stamp, tableTpl } from './parts/office'
import { drape, rect, rod, soft, taper, type P2 } from './parts/shapes'
import { board, cameraRig, clamp, cobbleTex, Cue, fitText, inHand, plate, plateTex, SERIF, slabTex, stoneHouse, trackView, turnTo } from './parts/town'

const D2R = Math.PI / 180
const RED = '#c8321f'
const INK = '#1c1915'

// ───────────── размеры ─────────────

/** Этаж: высота, срез, задняя стена передних номеров, конец коридора. */
const H = 3.2
const ZF = 1.0
const ZR = -3.6
const ZE = -11.0
/** Коридор (внутренняя полуширина), перегородки, внешние стены. */
const CX = 0.9
const TI = 0.14
const RX0 = CX + TI
const RX1 = 5.0
const TO = 0.4
/** Двери передних номеров (в стенах коридора), дальних номеров; окна во внешних стенах; окно в конце коридора. */
const DOOR = { z0: -1.3, z1: -0.4, h: 2.2 }
const FAR = [
  { z0: -6.3, z1: -5.4 },
  { z0: -9.6, z1: -8.7 },
]
const WIN = { z0: -2.8, z1: -1.5, y0: 0.95, y1: 2.45 }
const ENDWIN = { x0: -0.55, x1: 0.55, y0: 0.95, y1: 2.6 }
/** Номер концессионеров: кровати (середины по X; изголовья у задней стены), длина, высота сетки, матрац, столик. */
const BEDS = [2.05, 3.95]
const BED_LEN = 2.0
const BED_W = 0.86
const BED_Y = 0.42
const MAT_H = 0.13
const HEAD_Z = ZR + 0.07
const FOOT_Z = HEAD_Z + BED_LEN
const NIGHT: V3 = [3.0, 0, ZR + 0.28]
/** «Ущелье между двумя кроватями». */
const GORGE = { x: 3.0, z0: ZR + 0.85, z1: FOOT_Z + 0.15 }
/** Номер слева: кровать у задней стены. */
const LBED = -3.15
/** Лампочки. */
const BULB_R: V3 = [3.0, H - 0.62, -1.5]
const BULB_L: V3 = [-3.0, H - 0.62, -1.4]
const BULBS_C: V3[] = [
  [0, H - 0.55, -2.6],
  [0, H - 0.55, -7.6],
]
/** Улица: середина фасада «Сорбонны», плоскость фасадов. */
const SX = 30
const SZ = 0

// ── глава XII ──
/** Гостиничный двор: середина, плоскость заднего фасада; кухонная дверь; сарай; мусорный ящик; забор. */
const YX = -32
const YZ = -4.5
const KITCHEN: P2 = [YX - 5.45, YZ + 0.75]
const SHED = { x0: YX + 4.6, x1: YX + 9.4, z0: YZ + 0.15, z1: YZ + 3.4, h: 2.4, rise: 0.85, over: 0.3 }
const BIN: V3 = [YX - 7.7, 0, YZ + 0.95]
const FENCE_X = YX - 9.6
/** Улица дальше: дом с лавками, проулок Кооперативной, угловой дом; грузовик; линейка у подъезда. */
const SHOP = { x0: SX + 15.6, w: 9.8, fh: 3.4 }
const SHOP_OPEN = [
  { x0: SHOP.x0 + 0.75, w: 3.4, h: 2.55, sign: 'МАНУФАКТУРА' },
  { x0: SHOP.x0 + 5.6, w: 3.4, h: 2.55, sign: 'ГАЛАНТЕРЕЯ · ПАРФЮМЕРИЯ' },
]
const COOP = { x0: SX + 25.6, x1: SX + 31.6 }
const TRUCK: P2 = [SX + 28.2, 4.6]
const LINE: P2 = [SX - 0.4, 4.5]
/** Кровати: где лежит Остап (левая) — изголовье у задней стены, как у Ипполита Матвеевича. */
const BASIN: P2 = [3.95, -0.5]

// ───────────── фактуры ─────────────

/** Белая дверь с филёнками, краска в трещинах (гл. XII: «Белая в трещинах дверь № 13»). */
function doorTex(): THREE.CanvasTexture {
  return canvasTex('sb-door', 256, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#e4dfd0'
    ctx.fillRect(0, 0, w, h)
    const panel = (x: number, y: number, pw: number, ph: number) => {
      ctx.fillStyle = 'rgba(90,80,64,0.28)'
      ctx.fillRect(x, y, pw, 6)
      ctx.fillRect(x, y, 6, ph)
      ctx.fillStyle = 'rgba(255,252,240,0.5)'
      ctx.fillRect(x, y + ph - 5, pw, 5)
      ctx.fillRect(x + pw - 5, y, 5, ph)
    }
    panel(30, 34, w - 60, 190)
    panel(30, 268, w - 60, 206)
    // трещины краски
    ctx.strokeStyle = 'rgba(60,50,36,0.45)'
    ctx.lineWidth = 0.9
    for (let i = 0; i < 40; i++) {
      let x = rnd() * w
      let y = rnd() * h
      ctx.beginPath()
      ctx.moveTo(x, y)
      for (let j = 0; j < 6; j++) {
        x += (rnd() - 0.5) * 22
        y += (rnd() - 0.3) * 18
        ctx.lineTo(x, y)
      }
      ctx.stroke()
    }
    // захватанное место у ручки
    const g = ctx.createRadialGradient(w * 0.82, h * 0.5, 4, w * 0.82, h * 0.5, 60)
    g.addColorStop(0, 'rgba(70,56,40,0.35)')
    g.addColorStop(1, 'rgba(70,56,40,0)')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 10, 0.16, 0.3)
    speckle(ctx, w, h, rnd, 1600, 0.1)
  })
}

/** Овальный эмалевый номерок на двери. */
function numTex(n: string): THREE.CanvasTexture {
  return canvasTex(`sb-num-${n}`, 128, 96, (ctx, w, h) => {
    ctx.fillStyle = '#20283a'
    ctx.beginPath()
    ctx.ellipse(w / 2, h / 2, w / 2 - 2, h / 2 - 2, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.strokeStyle = '#e8e2d2'
    ctx.lineWidth = 4
    ctx.beginPath()
    ctx.ellipse(w / 2, h / 2, w / 2 - 9, h / 2 - 9, 0, 0, Math.PI * 2)
    ctx.stroke()
    fitText(ctx, n, w / 2, h / 2 + 3, 54, w * 0.6, { font: SERIF, color: '#f2ede0', weight: 700 })
  })
}

/** Красная ковровая дорожка с каймой (один повтор — 1 м). */
function runnerTex(): THREE.CanvasTexture {
  return canvasTex('sb-runner', 128, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#8e2a20'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#2a1a16'
    ctx.fillRect(0, 0, 14, h)
    ctx.fillRect(w - 14, 0, 14, h)
    ctx.fillStyle = '#c9a25a'
    ctx.fillRect(16, 0, 4, h)
    ctx.fillRect(w - 20, 0, 4, h)
    for (let y = 16; y < h; y += 64) {
      ctx.fillStyle = '#5a1a14'
      ctx.beginPath()
      ctx.moveTo(w / 2, y)
      ctx.lineTo(w / 2 + 26, y + 24)
      ctx.lineTo(w / 2, y + 48)
      ctx.lineTo(w / 2 - 26, y + 24)
      ctx.fill()
      ctx.fillStyle = '#c9a25a'
      ctx.beginPath()
      ctx.arc(w / 2, y + 24, 5, 0, Math.PI * 2)
      ctx.fill()
    }
    // вытерто посередине
    const g = ctx.createLinearGradient(0, 0, w, 0)
    g.addColorStop(0.3, 'rgba(200,170,140,0)')
    g.addColorStop(0.5, 'rgba(200,170,140,0.22)')
    g.addColorStop(0.7, 'rgba(200,170,140,0)')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    speckle(ctx, w, h, rnd, 1500, 0.14)
  })
}

/** Доска «Правила для приезжающих» меблированных комнат «Сорбонна». */
function rulesTex(): THREE.CanvasTexture {
  return canvasTex('sb-rules', 256, 352, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#e8e0c8'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = INK
    ctx.lineWidth = 3
    ctx.strokeRect(8, 8, w - 16, h - 16)
    fitText(ctx, 'МЕБЛИРОВАННЫЕ КОМНАТЫ', w / 2, 34, 17, w * 0.84, { font: SERIF, color: INK, weight: 700 })
    fitText(ctx, '«СОРБОННА»', w / 2, 64, 30, w * 0.8, { font: SERIF, color: RED, weight: 700 })
    fitText(ctx, 'ПРАВИЛА ДЛЯ ПРИЕЗЖАЮЩИХ', w / 2, 98, 14, w * 0.8, { font: SERIF, color: INK, weight: 700 })
    ctx.fillStyle = 'rgba(28,25,21,0.65)'
    for (let i = 0; i < 13; i++) {
      ctx.fillRect(26, 122 + i * 15, 10, 3)
      ctx.fillRect(42, 122 + i * 15, (w - 70) * (0.55 + rnd() * 0.45), 3)
    }
    stains(ctx, w, h, rnd, 6, 0.16, 0.3)
  })
}

/** Ковёр: узор; облезлый — вытерт до основы проплешинами. */
function rugTex(key: string, shabby: number): THREE.CanvasTexture {
  return canvasTex(`sb-rug-${key}`, 384, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#7a2a22'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = '#1e1614'
    ctx.lineWidth = 18
    ctx.strokeRect(9, 9, w - 18, h - 18)
    ctx.strokeStyle = '#c8a466'
    ctx.lineWidth = 3
    ctx.strokeRect(26, 26, w - 52, h - 52)
    for (let r = 0; r < 3; r++)
      for (let c = 0; c < 5; c++) {
        const x = 62 + c * 65
        const y = 64 + r * 64
        ctx.fillStyle = (r + c) % 2 ? '#2a3a4a' : '#1e1614'
        ctx.beginPath()
        ctx.moveTo(x, y - 24)
        ctx.lineTo(x + 26, y)
        ctx.lineTo(x, y + 24)
        ctx.lineTo(x - 26, y)
        ctx.fill()
        ctx.fillStyle = '#d8b878'
        ctx.beginPath()
        ctx.arc(x, y, 6, 0, Math.PI * 2)
        ctx.fill()
      }
    for (let i = 0; i < 26 * shabby; i++) {
      const x = 30 + rnd() * (w - 60)
      const y = 30 + rnd() * (h - 60)
      const r = 10 + rnd() * 34
      const g = ctx.createRadialGradient(x, y, 1, x, y, r)
      g.addColorStop(0, 'rgba(176,162,140,0.95)')
      g.addColorStop(0.6, 'rgba(160,146,124,0.6)')
      g.addColorStop(1, 'rgba(160,146,124,0)')
      ctx.fillStyle = g
      ctx.fillRect(x - r, y - r, r * 2, r * 2)
      ctx.strokeStyle = 'rgba(110,98,80,0.5)'
      ctx.lineWidth = 1
      for (let j = 0; j < 5; j++) {
        ctx.beginPath()
        ctx.moveTo(x - r * 0.6, y - r * 0.5 + j * r * 0.25)
        ctx.lineTo(x + r * 0.6, y - r * 0.5 + j * r * 0.25)
        ctx.stroke()
      }
    }
    speckle(ctx, w, h, rnd, 4000, 0.16)
  })
}

/** Пейзажи трехрублевых номеров: мельница, бор, море с парусом, горы, лунное озеро. */
function landscapeTex(i: number): THREE.CanvasTexture {
  return canvasTex(`sb-land-${i}`, 256, 192, (ctx, w, h, rnd) => {
    const sky = ctx.createLinearGradient(0, 0, 0, h * 0.6)
    const skies = [
      ['#9fb6c8', '#e8dcc0'],
      ['#c8d0c0', '#efe2c4'],
      ['#6f9ab8', '#d8e2e0'],
      ['#b8c4d0', '#efd8b8'],
      ['#1c2638', '#4a5a70'],
    ][i % 5]
    sky.addColorStop(0, skies[0])
    sky.addColorStop(1, skies[1])
    ctx.fillStyle = sky
    ctx.fillRect(0, 0, w, h)
    if (i % 5 === 0) {
      ctx.fillStyle = '#5a7a4a'
      ctx.fillRect(0, h * 0.6, w, h * 0.4)
      ctx.fillStyle = '#6a8aa0'
      ctx.fillRect(0, h * 0.78, w, h * 0.12)
      ctx.fillStyle = '#4a3a2a'
      ctx.fillRect(w * 0.55, h * 0.36, 40, 58)
      ctx.beginPath()
      ctx.moveTo(w * 0.55 - 6, h * 0.36)
      ctx.lineTo(w * 0.55 + 20, h * 0.24)
      ctx.lineTo(w * 0.55 + 46, h * 0.36)
      ctx.fill()
      ctx.strokeStyle = '#3a2a1a'
      ctx.lineWidth = 4
      for (let a = 0; a < 4; a++) {
        ctx.beginPath()
        ctx.moveTo(w * 0.55 + 20, h * 0.32)
        ctx.lineTo(w * 0.55 + 20 + Math.cos(a * 1.57 + 0.4) * 44, h * 0.32 + Math.sin(a * 1.57 + 0.4) * 44)
        ctx.stroke()
      }
    } else if (i % 5 === 1) {
      ctx.fillStyle = '#6a7a4a'
      ctx.fillRect(0, h * 0.7, w, h * 0.3)
      for (let t = 0; t < 14; t++) {
        const x = rnd() * w
        const th = 80 + rnd() * 70
        ctx.fillStyle = '#6a4a30'
        ctx.fillRect(x, h * 0.75 - th, 5, th)
        ctx.fillStyle = `rgba(${40 + rnd() * 20},${70 + rnd() * 20},40,0.95)`
        ctx.beginPath()
        ctx.ellipse(x + 2, h * 0.75 - th, 22, 14, 0, 0, Math.PI * 2)
        ctx.fill()
      }
    } else if (i % 5 === 2) {
      ctx.fillStyle = '#2e5a78'
      ctx.fillRect(0, h * 0.55, w, h * 0.45)
      ctx.strokeStyle = 'rgba(240,240,230,0.5)'
      for (let y = h * 0.6; y < h; y += 9) {
        ctx.beginPath()
        ctx.moveTo(rnd() * 40, y)
        ctx.lineTo(w - rnd() * 40, y + 2)
        ctx.stroke()
      }
      ctx.fillStyle = '#f2ead6'
      ctx.beginPath()
      ctx.moveTo(w * 0.4, h * 0.56)
      ctx.lineTo(w * 0.4, h * 0.22)
      ctx.lineTo(w * 0.52, h * 0.56)
      ctx.fill()
      ctx.fillStyle = '#3a2a1a'
      ctx.fillRect(w * 0.34, h * 0.56, 60, 8)
    } else if (i % 5 === 3) {
      ctx.fillStyle = '#7a8a9a'
      ctx.beginPath()
      ctx.moveTo(0, h * 0.7)
      ctx.lineTo(w * 0.25, h * 0.25)
      ctx.lineTo(w * 0.45, h * 0.55)
      ctx.lineTo(w * 0.7, h * 0.18)
      ctx.lineTo(w, h * 0.6)
      ctx.lineTo(w, h)
      ctx.lineTo(0, h)
      ctx.fill()
      ctx.fillStyle = '#f2f0ea'
      ctx.beginPath()
      ctx.moveTo(w * 0.7, h * 0.18)
      ctx.lineTo(w * 0.63, h * 0.3)
      ctx.lineTo(w * 0.77, h * 0.3)
      ctx.fill()
      ctx.fillStyle = '#4a6a3a'
      ctx.fillRect(0, h * 0.78, w, h * 0.22)
    } else {
      ctx.fillStyle = '#f0e8c8'
      ctx.beginPath()
      ctx.arc(w * 0.7, h * 0.22, 16, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = '#18202a'
      ctx.fillRect(0, h * 0.62, w, h * 0.38)
      ctx.fillStyle = 'rgba(240,232,200,0.7)'
      for (let y = h * 0.66; y < h; y += 7) ctx.fillRect(w * 0.7 - 10 + rnd() * 6, y, 16 + rnd() * 10, 2)
      ctx.fillStyle = '#0e1218'
      ctx.beginPath()
      ctx.moveTo(0, h * 0.62)
      ctx.lineTo(w * 0.2, h * 0.4)
      ctx.lineTo(w * 0.36, h * 0.62)
      ctx.fill()
    }
    ctx.strokeStyle = 'rgba(30,22,12,0.18)'
    for (let q = 0; q < 30; q++) {
      ctx.beginPath()
      const x = rnd() * w
      const y = rnd() * h
      ctx.moveTo(x, y)
      ctx.lineTo(x + (rnd() - 0.5) * 20, y + (rnd() - 0.5) * 20)
      ctx.stroke()
    }
    const v = ctx.createRadialGradient(w / 2, h / 2, h * 0.3, w / 2, h / 2, w * 0.7)
    v.addColorStop(0, 'rgba(0,0,0,0)')
    v.addColorStop(1, 'rgba(40,28,14,0.35)')
    ctx.fillStyle = v
    ctx.fillRect(0, 0, w, h)
  })
}

/** Облупленная клеевая краска номера за рубль восемьдесят: из-под серо-зелёного проступают старые слои. */
function peelTex(): THREE.CanvasTexture {
  return canvasTex('sb-peel', 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#a3a894'
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 22, 0.22, 0.35)
    for (let i = 0; i < 16; i++) {
      const x = rnd() * w
      const y = rnd() * h
      const n = 7
      const r = 5 + rnd() * 18
      ctx.fillStyle = rnd() < 0.5 ? '#b4ab90' : '#bdb8a2'
      ctx.beginPath()
      for (let j = 0; j < n; j++) {
        const a = (j / n) * Math.PI * 2
        const rr = r * (0.5 + rnd() * 0.7)
        const px = x + Math.cos(a) * rr
        const py = y + Math.sin(a) * rr * 0.7
        if (j) ctx.lineTo(px, py)
        else ctx.moveTo(px, py)
      }
      ctx.closePath()
      ctx.fill()
      ctx.strokeStyle = 'rgba(40,36,28,0.2)'
      ctx.lineWidth = 1
      ctx.stroke()
    }
    for (let i = 0; i < 12; i++) {
      const x = rnd() * w
      const g = ctx.createLinearGradient(0, 0, 0, h * (0.3 + rnd() * 0.5))
      g.addColorStop(0, `rgba(50,44,30,${0.12 + rnd() * 0.12})`)
      g.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.fillStyle = g
      ctx.fillRect(x, 0, 4 + rnd() * 12, h)
    }
    speckle(ctx, w, h, rnd, 5000, 0.12)
  })
}

/** Тик матраца: серо-синие полосы, пятна. */
function tickTex(): THREE.CanvasTexture {
  return canvasTex('sb-tick', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#d8d4c4'
    ctx.fillRect(0, 0, w, h)
    for (let x = 0; x < w; x += 32) {
      ctx.fillStyle = '#5a6a7e'
      ctx.fillRect(x + 4, 0, 6, h)
      ctx.fillRect(x + 16, 0, 2, h)
    }
    stains(ctx, w, h, rnd, 14, 0.3, 0.15)
    speckle(ctx, w, h, rnd, 1800, 0.12)
  })
}

/** Солдатское одеяло с полосами у края. */
function blanketTex(key: string, base: string): THREE.CanvasTexture {
  return canvasTex(`sb-blanket-${key}`, 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = base
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < w; i += 2) {
      ctx.fillStyle = `rgba(0,0,0,${rnd() * 0.06})`
      ctx.fillRect(i, 0, 1, h)
    }
    ctx.fillStyle = 'rgba(30,26,22,0.55)'
    ctx.fillRect(0, 22, w, 8)
    ctx.fillRect(0, 36, w, 4)
    stains(ctx, w, h, rnd, 6, 0.14, 0.4)
  })
}

/** Кружевное покрывало семирублевого номера. */
function laceTex(): THREE.CanvasTexture {
  return canvasTex('sb-lace', 256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#ece6d6'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = 'rgba(150,136,110,0.55)'
    ctx.lineWidth = 2
    for (let y = 16; y < h; y += 32)
      for (let x = 16; x < w; x += 32) {
        ctx.beginPath()
        ctx.arc(x, y, 10, 0, Math.PI * 2)
        ctx.stroke()
        ctx.beginPath()
        ctx.arc(x, y, 3, 0, Math.PI * 2)
        ctx.stroke()
      }
  })
}

/** Мягкое облако «мечты». */
function haloTex(): THREE.CanvasTexture {
  return canvasTex('sb-halo', 128, 128, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2)
    g.addColorStop(0, 'rgba(255,255,255,0.9)')
    g.addColorStop(0.55, 'rgba(255,255,255,0.4)')
    g.addColorStop(1, 'rgba(255,255,255,0)')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
  })
}

type OutKind = 'yard' | 'street' | 'roofs'

/** За окнами: небо по времени суток, стены и крыши напротив; вечером светятся окна. */
function outsideTex(time: string, kind: OutKind): THREE.CanvasTexture {
  return canvasTex(`sb-out-${kind}-${time}`, 512, 384, (ctx, w, h, rnd) => {
    const skies: Record<string, string[]> = {
      day: ['#9fb4c4', '#c8d2d4', '#e6e4d8'],
      morning: ['#a8c0d0', '#dfe0d0', '#f2e4c4'],
      // «вечер, зеленый и холодный»
      evening: ['#1e3a3a', '#4f7a6c', '#b8cca0'],
      night: ['#06090e', '#0e1620', '#1c2834'],
      // гл. XII: «Под утро он ввалился в номер»
      dawn: ['#3a4658', '#8a94a0', '#d8c4a8'],
    }
    const s = skies[time] ?? skies.day
    const g = ctx.createLinearGradient(0, 0, 0, h)
    g.addColorStop(0, s[0])
    g.addColorStop(0.55, s[1])
    g.addColorStop(1, s[2])
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    const dark = time === 'evening' || time === 'night'
    const ink = dark ? '#141c1e' : '#6e665a'
    const ink2 = dark ? '#1e2828' : '#8a8274'
    const lit = (x: number, y: number, ww: number, hh: number) => {
      ctx.fillStyle = dark && rnd() < 0.6 ? `rgba(240,${180 + rnd() * 40},${90 + rnd() * 40},0.85)` : dark ? '#0c1012' : 'rgba(40,44,46,0.75)'
      ctx.fillRect(x, y, ww, hh)
    }
    if (kind === 'yard') {
      ctx.fillStyle = ink2
      ctx.fillRect(0, h * 0.18, w * 0.75, h)
      for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) lit(30 + c * 92, h * 0.26 + r * 92, 42, 58)
      ctx.fillStyle = ink
      ctx.beginPath()
      ctx.moveTo(w * 0.6, h)
      ctx.lineTo(w * 0.6, h * 0.72)
      ctx.lineTo(w * 0.85, h * 0.6)
      ctx.lineTo(w, h * 0.68)
      ctx.lineTo(w, h)
      ctx.fill()
      ctx.strokeStyle = ink
      ctx.lineWidth = 1.5
      ctx.beginPath()
      ctx.moveTo(w * 0.75, h * 0.42)
      ctx.quadraticCurveTo(w * 0.88, h * 0.5, w, h * 0.4)
      ctx.stroke()
    } else if (kind === 'street') {
      ctx.fillStyle = ink2
      ctx.fillRect(0, h * 0.25, w * 0.55, h)
      ctx.fillStyle = ink
      ctx.fillRect(w * 0.55, h * 0.36, w * 0.45, h)
      for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) lit(24 + c * 86, h * 0.33 + r * 84, 40, 56)
      for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) lit(w * 0.6 + c * 70, h * 0.46 + r * 84, 34, 50)
      ctx.fillStyle = dark ? '#2a2018' : '#4a3a2a'
      ctx.fillRect(w * 0.6, h * 0.4, 170, 18)
    } else {
      ctx.fillStyle = ink2
      ctx.beginPath()
      ctx.moveTo(0, h)
      for (let x = 0; x <= w; x += 64) ctx.lineTo(x, h * 0.55 + Math.sin(x * 0.03) * 16 + (Math.floor(x / 128) % 2) * 22)
      ctx.lineTo(w, h)
      ctx.fill()
      ctx.fillStyle = ink
      for (const cx of [90, 260, 410]) ctx.fillRect(cx, h * 0.38 + rnd() * 20, 18, 60)
      ctx.strokeStyle = ink
      ctx.lineWidth = 1.2
      ctx.beginPath()
      ctx.moveTo(0, h * 0.3)
      ctx.quadraticCurveTo(w / 2, h * 0.42, w, h * 0.28)
      ctx.stroke()
    }
    if (time === 'night')
      for (let i = 0; i < 26; i++) {
        ctx.fillStyle = `rgba(230,236,240,${0.3 + rnd() * 0.5})`
        ctx.fillRect(rnd() * w, rnd() * h * 0.3, 1.4, 1.4)
      }
  })
}

// ───────────── мебель ─────────────

interface Mats {
  iron: THREE.MeshStandardMaterial
  brass: THREE.MeshStandardMaterial
  wood: THREE.MeshStandardMaterial
  woodD: THREE.MeshStandardMaterial
  tick: THREE.MeshStandardMaterial
  linen: THREE.MeshStandardMaterial
  net: THREE.MeshStandardMaterial
  steel: THREE.MeshStandardMaterial
}

interface BedRig {
  g: THREE.Group
  /** Матрац с подушкой и одеялом — пружинит целиком. */
  soft: THREE.Group
}

/**
 * Железная кровать: спинки из трубок с прутьями, боковые уголки, сетка, матрац (тик), подушка, одеяло.
 * Изголовье — у задней стены (zHead), ноги — к зрителю.
 */
function ironBed(k: Kit, M: Mats, parent: THREE.Object3D, x: number, zHead: number, o: { cover: THREE.Material; broken?: boolean }): BedRig {
  const g = k.group(x, 0, zHead, { parent })
  const hw = BED_W / 2
  const zf = BED_LEN
  for (const [z, top] of [
    [0, 1.06],
    [zf, 0.82],
  ] as const) {
    for (const s of [-1, 1]) {
      k.cyl(0.019, 0.019, top, M.iron, s * hw, 0, z, { parent: g, seg: 8 })
      k.ball(0.026, M.iron, s * hw, top + 0.01, z, { parent: g, seg: 10 })
    }
    for (const y of [top - 0.06, BED_Y + 0.1]) rod(k, [-hw, y, z], [hw, y, z], 0.014, M.iron, g, 6)
    const n = 7
    for (let i = 1; i < n; i++) {
      const bx = -hw + (i / n) * BED_W
      rod(k, [bx, BED_Y + 0.1, z], [bx, top - 0.06, z], 0.007, M.iron, g, 5)
    }
  }
  for (const s of [-1, 1]) k.box(0.04, 0.05, zf - 0.04, M.iron, s * (hw - 0.02), BED_Y - 0.06, zf / 2, { parent: g })
  k.box(BED_W - 0.08, 0.012, zf - 0.1, M.net, 0, BED_Y - 0.03, zf / 2, { parent: g, cast: false })
  k.bake(g)
  const sg = k.group(0, BED_Y - 0.02, zf / 2, { parent: g })
  soft(k, BED_W - 0.06, MAT_H, zf - 0.08, 0.04, M.tick, 0, 0, 0, sg)
  soft(k, 0.62, 0.12, 0.38, 0.05, M.linen, 0, MAT_H - 0.01, -zf / 2 + 0.28, sg)
  // одеяло — две трети матраца, край отвёрнут простынёй
  k.box(BED_W - 0.02, 0.035, zf * 0.62, o.cover, 0, MAT_H - 0.004, zf * 0.16, { parent: sg })
  for (const s of [-1, 1]) k.box(0.02, 0.18, zf * 0.62, o.cover, s * (BED_W / 2), MAT_H - 0.15, zf * 0.16, { parent: sg })
  k.box(BED_W - 0.02, 0.05, 0.1, M.linen, 0, MAT_H + 0.01, -zf * 0.15 + 0.05, { parent: sg })
  if (o.broken) {
    // «разбитый матрац»: пружины вылезли сбоку (к «ущелью») и прорвали тик у изголовья
    const coil = (c: V3, axis: 'x' | 'y', len: number, r: number) => {
      const pts: V3[] = []
      const n = 40
      for (let i = 0; i <= n; i++) {
        const a = (i / n) * Math.PI * 10
        const t = (i / n) * len
        pts.push(axis === 'x' ? [c[0] - t, c[1] + Math.sin(a) * r, c[2] + Math.cos(a) * r] : [c[0] + Math.cos(a) * r, c[1] + t, c[2] + Math.sin(a) * r])
      }
      k.tube(pts, 0.004, M.steel, { parent: sg, seg: 90, cast: false })
    }
    coil([-BED_W / 2 + 0.05, MAT_H * 0.55, -0.44], 'x', 0.09, 0.03)
    coil([-BED_W / 2 + 0.05, MAT_H * 0.45, -0.34], 'x', 0.07, 0.028)
    coil([-0.16, MAT_H - 0.02, -0.42], 'y', 0.07, 0.026)
    // прореха в тике
    k.ball(0.06, k.mat('#5a5040', { rough: 1 }), -0.16, MAT_H + 0.001, -0.42, { parent: sg, scale: [1, 0.12, 0.8], cast: false })
  }
  return { g, soft: sg }
}

/** Ночной столик: тумбочка с ящиком; на ней — эмалированная кружка. */
function nightstand(k: Kit, M: Mats, parent: THREE.Object3D, x: number, z: number): void {
  const g = k.group(x, 0, z, { parent })
  k.box(0.44, 0.62, 0.38, M.wood, 0, 0.06, 0, { parent: g })
  for (const [lx, lz] of [
    [-0.19, -0.16],
    [0.19, -0.16],
    [-0.19, 0.16],
    [0.19, 0.16],
  ] as const)
    k.box(0.03, 0.06, 0.03, M.woodD, lx, 0, lz, { parent: g })
  k.box(0.4, 0.14, 0.012, M.woodD, 0, 0.5, 0.196, { parent: g })
  k.ball(0.014, M.brass, 0, 0.57, 0.21, { parent: g, cast: false })
  k.box(0.38, 0.3, 0.012, M.woodD, 0, 0.12, 0.196, { parent: g })
  k.cyl(0.04, 0.04, 0.09, k.mat('#e8e4da', { rough: 0.35 }), 0.1, 0.68, -0.04, { parent: g, seg: 12 })
  k.bake(g)
}

/** Лампочка на шнуре (shade — с жестяным абажурчиком). Возвращает колбу (её свечение включает время суток). */
function bulb(k: Kit, p: V3, shade: boolean): THREE.Mesh {
  const g = k.group(p[0], 0, p[2])
  k.cyl(0.004, 0.004, H - p[1] - 0.05, k.mat('#1a1614', { rough: 0.8 }), 0, p[1] + 0.05, 0, { parent: g, seg: 5, cast: false })
  k.cyl(0.035, 0.03, 0.03, k.mat('#ddd6c4', { rough: 1 }), 0, H - 0.03, 0, { parent: g, seg: 10, cast: false })
  k.cyl(0.018, 0.02, 0.06, k.mat('#2a2622', { rough: 0.5, metal: 0.4 }), 0, p[1] + 0.02, 0, { parent: g, seg: 8, cast: false })
  if (shade) {
    const sh = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.1, 18, 1, true), k.mat('#3e4a44', { rough: 0.5, metal: 0.4, side: THREE.DoubleSide }))
    sh.position.set(0, p[1] + 0.02, 0)
    g.add(sh)
  }
  const glass = new THREE.MeshStandardMaterial({ color: '#f4ecd8', emissive: new THREE.Color('#ffd890'), emissiveIntensity: 0, roughness: 0.2 })
  const b = new THREE.Mesh(new THREE.SphereGeometry(0.035, 12, 9), glass)
  b.scale.set(1, 1.3, 1)
  b.position.set(0, p[1] - 0.02, 0)
  g.add(b)
  return b
}

/** Плюшевый диван: сиденье, спинка, валики подлокотников, точёные ножки. */
function sofa(k: Kit, parent: THREE.Object3D, plush: THREE.Material, wood: THREE.Material, x: number, z: number, ry: number): void {
  const g = k.group(x, 0, z, { parent, ry })
  soft(k, 1.7, 0.2, 0.66, 0.06, plush, 0, 0.28, 0, g)
  soft(k, 1.7, 0.62, 0.18, 0.07, plush, 0, 0.42, -0.3, g)
  for (const s of [-1, 1]) {
    soft(k, 0.18, 0.4, 0.66, 0.07, plush, s * 0.86, 0.3, 0, g)
    k.cyl(0.085, 0.085, 0.66, plush, s * 0.86, 0.7, 0.33, { parent: g, rx: 90, seg: 14 })
  }
  for (const [lx, lz] of [
    [-0.8, 0.26],
    [0.8, 0.26],
    [-0.8, -0.3],
    [0.8, -0.3],
  ] as const)
    k.cyl(0.03, 0.022, 0.28, wood, lx, 0, lz, { parent: g, seg: 8 })
  k.box(1.5, 0.12, 0.05, wood, 0, 1.03, -0.36, { parent: g })
  k.bake(g)
}

/** Плюшевое кресло. */
function armchair(k: Kit, parent: THREE.Object3D, plush: THREE.Material, wood: THREE.Material, x: number, z: number, ry: number): void {
  const g = k.group(x, 0, z, { parent, ry })
  soft(k, 0.7, 0.2, 0.62, 0.06, plush, 0, 0.28, 0, g)
  soft(k, 0.7, 0.6, 0.16, 0.07, plush, 0, 0.42, -0.28, g)
  for (const s of [-1, 1]) soft(k, 0.14, 0.36, 0.62, 0.06, plush, s * 0.34, 0.3, 0, g)
  for (const [lx, lz] of [
    [-0.3, 0.24],
    [0.3, 0.24],
    [-0.3, -0.26],
    [0.3, -0.26],
  ] as const)
    k.cyl(0.028, 0.02, 0.28, wood, lx, 0, lz, { parent: g, seg: 8 })
  k.bake(g)
}

/** Платяной шкаф с карнизом и двумя дверцами. */
function wardrobe(k: Kit, parent: THREE.Object3D, wood: THREE.Material, woodD: THREE.Material, x: number, z: number): void {
  const g = k.group(x, 0, z, { parent })
  k.box(1.1, 2.0, 0.55, wood, 0, 0.08, 0, { parent: g })
  k.box(1.18, 0.1, 0.62, woodD, 0, 2.08, 0, { parent: g })
  k.box(1.14, 0.08, 0.58, woodD, 0, 0, 0, { parent: g })
  k.box(0.012, 1.86, 0.02, woodD, 0, 0.15, 0.284, { parent: g })
  for (const s of [-1, 1]) k.box(0.03, 0.12, 0.03, k.mat('#c9a24a', { metal: 0.8, rough: 0.3 }), s * 0.05, 1.05, 0.292, { parent: g, cast: false })
  k.bake(g)
}

/** Пальма в кадке. */
function palm(k: Kit, parent: THREE.Object3D, x: number, z: number): void {
  const g = k.group(x, 0, z, { parent })
  k.cyl(0.26, 0.2, 0.42, k.mat('#5a3e28', { rough: 0.8 }), 0, 0, 0, { parent: g, seg: 12 })
  for (const y of [0.08, 0.32]) k.cyl(0.262, 0.262, 0.03, k.mat('#2a2622', { metal: 0.5, rough: 0.5 }), 0, y, 0, { parent: g, seg: 12 })
  k.cyl(0.03, 0.04, 0.9, k.mat('#5a4630', { rough: 1 }), 0, 0.42, 0, { parent: g, seg: 7 })
  const leaf = k.mat('#3e5a32', { rough: 0.8, side: THREE.DoubleSide })
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2
    const pts: V3[] = [
      [0, 1.3, 0],
      [Math.cos(a) * 0.35, 1.55, Math.sin(a) * 0.35],
      [Math.cos(a) * 0.7, 1.35, Math.sin(a) * 0.7],
      [Math.cos(a) * 0.85, 1.05, Math.sin(a) * 0.85],
    ]
    taper(k, pts, (t) => 0.05 * Math.sin(Math.PI * Math.min(1, t * 1.1)) + 0.004, leaf, { parent: g, seg: 12, sides: 4, cast: false })
  }
}

/** Круглый стол под скатертью до пола, с бахромой; на нём графин. */
function roundTable(k: Kit, parent: THREE.Object3D, cloth: THREE.Material, x: number, z: number): void {
  const g = k.group(x, 0, z, { parent })
  k.cyl(0.5, 0.56, 0.74, cloth, 0, 0.02, 0, { parent: g, seg: 24 })
  k.cyl(0.52, 0.52, 0.03, cloth, 0, 0.75, 0, { parent: g, seg: 24 })
  const fringe = new THREE.Mesh(new THREE.TorusGeometry(0.565, 0.012, 5, 40), k.mat('#c9a25a', { rough: 0.9 }))
  fringe.rotation.x = Math.PI / 2
  fringe.position.set(0, 0.04, 0)
  g.add(fringe)
  k.lathe(
    [
      [0.001, 0],
      [0.07, 0],
      [0.08, 0.08],
      [0.05, 0.18],
      [0.02, 0.24],
      [0.025, 0.28],
      [0.001, 0.29],
    ],
    k.mat('#c8d8d0', { rough: 0.05, metal: 0.2, transparent: true, opacity: 0.5 }),
    0.12,
    0.78,
    0.05,
    { parent: g },
  )
}

// ───────────── этаж в разрезе ─────────────

/** Чердак в разрезе: тёмный треугольник под двускатной крышей, печные трубы. */
function attic(k: Kit, x0: number, x1: number, y: number, z0: number, z1: number, parent: THREE.Object3D): void {
  const g = k.group(0, 0, 0, { parent })
  const w = x1 - x0
  const rise = 2.6
  k.extrude(
    [
      [x0, 0],
      [x1, 0],
      [(x0 + x1) / 2, rise],
    ],
    z1 - z0,
    k.mat('#3a322a', { rough: 1 }),
    0,
    y,
    z1,
    { parent: g },
  )
  const len = Math.hypot(w / 2, rise) + 0.4
  const ang = Math.atan2(rise, w / 2)
  for (const s of [-1, 1]) {
    const r = k.box(len, 0.14, z1 - z0 + 0.3, k.mat('#4e4c46', { rough: 0.7, metal: 0.25 }), 0, 0, 0, { parent: g })
    r.geometry.translate((s * len) / 2, 0, 0)
    r.position.set(s < 0 ? x1 + 0.22 : x0 - 0.22, y - 0.1, (z0 + z1) / 2)
    r.rotation.z = s * ang
  }
  for (const cx of [x0 + w * 0.3, x0 + w * 0.7]) k.box(0.5, rise * 0.95, 0.5, k.mat('#6a5446', { rough: 1 }), cx, y + rise * 0.4, (z0 + z1) / 2 - 1.5, { parent: g })
  k.bake(g)
}

interface Floor {
  doorR: THREE.Group
  doorL: THREE.Group
  bulbs: THREE.Mesh[]
  beds: BedRig[]
  wins: THREE.MeshBasicMaterial[]
  winKinds: OutKind[]
  dreamKasha: THREE.Group
  dreamRose: THREE.Group
  halo: THREE.Sprite
  bugs: THREE.Group
}

const DREAM_AT: V3 = [BEDS[1] - 0.15, 1.85, HEAD_Z + 0.9]

function floor(k: Kit, M: Mats): Floor {
  const g = k.group()
  const corrUp = k.tex(plaster('#cfc4a2', { worn: 0.7, key: 'sb-corr' }), [3, 3], { rough: 1 })
  const dado = k.mat('#3a5444', { rough: 0.45 })
  const dadoTop = k.mat('#2a3a30', { rough: 0.5 })
  const peel = k.tex(peelTex(), [2.6, 2.6], { rough: 1 })
  const plain = k.tex(plaster('#c4baa0', { worn: 0.6, key: 'sb-plain' }), [3, 3], { rough: 1 })
  const outer = k.tex(plaster('#b8ae94', { worn: 0.8, key: 'sb-outer' }), [3, 3], { rough: 1 })
  const sec = k.mat('#3e352d', { rough: 1 })
  const fl = k.tex(planks('#6a5038', { dir: 'h', n: 9, worn: 0.85, key: 'sb-floor' }), [1.6, 1.6], { rough: 0.85 })
  const flR = k.tex(planks('#7a6650', { dir: 'h', n: 9, worn: 1, key: 'sb-floor-r' }), [1.5, 1.5], { rough: 0.95 })
  const ceil = k.mat('#d8d0bc', { rough: 1 })

  // полы (в номере концессионеров — свои, вытертые доски) и потолок
  slab(k, -RX1, -RX0, ZR, ZF, 0, 0.02, fl, g)
  slab(k, -CX, CX, ZE, ZF, 0, 0.02, fl, g)
  slab(k, RX0, RX1, ZR, ZF, 0, 0.02, flR, g)
  slab(k, -RX1 - TO, RX1 + TO, ZE - TO, ZF, H, 0.02, ceil, g, true)
  // разрез: перекрытия (тёмные) — на 2,5 см ниже пола и выше потолка: грани не совпадают
  const depth = ZF - ZE + TO
  const zc = (ZE - TO + ZF) / 2
  k.box(2 * (RX1 + TO) + 0.3, 0.4, depth, sec, 0, -0.425, zc, { parent: g })
  k.box(2 * (RX1 + TO) + 0.3, 0.4, depth, sec, 0, H + 0.025, zc, { parent: g })
  // соседние этажи в разрезе — пустые, без света: стены коридора и номеров, задняя стена с тёмными окнами;
  // сверху — чердак под железной крышей, снизу — фундамент
  const upper = k.tex(plaster('#a89c84', { worn: 0.9, key: 'sb-upper' }), [3, 3], { rough: 1 })
  const darkGlass = k.mat('#1e1c1a', { rough: 0.4 })
  const UP0 = H + 0.425
  const UP1 = H + 3.3
  const LO0 = -3.1
  const LO1 = -0.425
  const ZB2 = ZR - 0.4
  for (const [y0, y1] of [
    [UP0, UP1],
    [LO0, LO1],
  ] as const) {
    const wins2 = [-3.4, 0, 3.4].filter((_, i) => y0 < 0 || i !== 1)
    wallX(k, -RX1 - TO, RX1 + TO, ZB2, 0.3, y0, y1, upper, wins2.map((wx) => rect(wx - 0.55, y0 + 0.75, 1.1, 1.35)), g)
    for (const wx of wins2) k.plane(1.1, 1.35, darkGlass, wx, y0 + 0.75 + 0.675, ZB2 - 0.22, { parent: g })
    for (const [x0, x1] of [
      [-RX1 - TO, -RX1],
      [-RX0, -CX],
      [CX, RX0],
      [RX1, RX1 + TO],
    ] as const) {
      k.box(x1 - x0, y1 - y0, ZF - ZB2, upper, (x0 + x1) / 2, y0, (ZB2 + ZF) / 2, { parent: g })
      k.box(x1 - x0 + 0.008, y1 - y0, 0.02, sec, (x0 + x1) / 2, y0, ZF + 0.012, { parent: g, cast: false })
    }
  }
  k.box(2 * (RX1 + TO) + 0.3, 0.3, depth, sec, 0, UP1, zc, { parent: g })
  k.box(2 * (RX1 + TO) + 0.3, 0.7, depth, sec, 0, LO0 - 0.7, zc, { parent: g })
  attic(k, -RX1 - TO - 0.15, RX1 + TO + 0.15, UP1 + 0.3, ZE - TO, ZF, g)

  // наружные стены (с окнами), задние стены передних номеров, стены коридора с дверями, торец коридора
  const winHole: P2[] = rect(WIN.z0, WIN.y0, WIN.z1 - WIN.z0, WIN.y1 - WIN.y0)
  wallZ(k, -RX1 - TO, TO, ZR - TI, ZF, 0, H, outer, [winHole], g)
  wallZ(k, RX1, TO, ZR - TI, ZF, 0, H, outer, [winHole], g)
  wallX(k, -RX1, -RX0, ZR, TI, 0, H, plain, [], g)
  wallX(k, RX0, RX1, ZR, TI, 0, H, peel, [], g)
  const doorHole = (z0: number, z1: number): P2[] => rect(z0, 0, z1 - z0, DOOR.h)
  const holes = [doorHole(DOOR.z0, DOOR.z1), ...FAR.map((d) => doorHole(d.z0, d.z1))]
  wallZ(k, -RX0, TI, ZE, ZF, 0, H, corrUp, holes, g)
  wallZ(k, CX, TI, ZE, ZF, 0, H, corrUp, holes, g)
  wallX(k, -CX, CX, ZE, TO, 0, H, corrUp, [rect(ENDWIN.x0, ENDWIN.y0, ENDWIN.x1 - ENDWIN.x0, ENDWIN.y1 - ENDWIN.y0)], g)
  // обшивка своего номера — облупленной краской (тонкие слои с проёмами, развёртка в метрах)
  wallZ(k, RX0 + 0.006, 0.004, ZR, ZF - 0.025, 0.02, H - 0.02, peel, [doorHole(DOOR.z0 - 0.04, DOOR.z1 + 0.04)], g, false)
  wallZ(k, RX1 - 0.01, 0.004, ZR, ZF - 0.025, 0.02, H - 0.02, peel, [rect(WIN.z0 - 0.02, WIN.y0 - 0.02, WIN.z1 - WIN.z0 + 0.04, WIN.y1 - WIN.y0 + 0.04)], g, false)

  // масляная панель по низу стен коридора — в обход дверей; на торце — под окном
  const dadoStrip = (x: number, z0: number, z1: number) => {
    if (z1 - z0 < 0.05) return
    k.box(0.012, 1.25, z1 - z0, dado, x, 0, (z0 + z1) / 2, { parent: g, cast: false })
    k.box(0.02, 0.04, z1 - z0, dadoTop, x + Math.sign(x) * 0.002, 1.25, (z0 + z1) / 2, { parent: g, cast: false })
  }
  const cuts = [{ z0: DOOR.z0, z1: DOOR.z1 }, ...FAR].sort((a, b) => a.z0 - b.z0)
  for (const x of [-CX + 0.008, CX - 0.008]) {
    let z = ZE + 0.02
    for (const c of cuts) {
      dadoStrip(x, z, c.z0 - 0.08)
      z = c.z1 + 0.08
    }
    dadoStrip(x, z, ZF - 0.03)
  }
  k.box(2 * CX - 0.04, 0.9, 0.012, dado, 0, 0, ZE + 0.008, { parent: g, cast: false })
  // срез стен: тёмные торцы, чуть шире стен
  const cap = (x0: number, x1: number) => k.box(x1 - x0 + 0.008, H, 0.02, sec, (x0 + x1) / 2, 0, ZF + 0.012, { parent: g, cast: false })
  cap(-RX1 - TO, -RX1)
  cap(RX1, RX1 + TO)
  cap(-RX0, -CX)
  cap(CX, RX0)
  // плинтусы
  const base = k.mat('#4a3a2c', { rough: 0.8 })
  k.box(RX1 - RX0 - 0.04, 0.1, 0.02, base, (RX0 + RX1) / 2, 0, ZR + 0.02, { parent: g, cast: false })
  k.box(RX1 - RX0 - 0.04, 0.1, 0.02, base, -(RX0 + RX1) / 2, 0, ZR + 0.014, { parent: g, cast: false })

  // окна: рамы, стёкла, подоконники; за ними — плоскости «улицы» (меняются со временем суток)
  const frame = k.mat('#ddd4bc', { rough: 0.8 })
  const glass = k.mat('#3a464a', { rough: 0.15, metal: 0.3, transparent: true, opacity: 0.32 })
  const wins: THREE.MeshBasicMaterial[] = []
  const winKinds: OutKind[] = []
  const outPlane = (kind: OutKind, w: number, h: number, x: number, y: number, z: number, ry: number) => {
    const out = new THREE.MeshBasicMaterial({ color: 0xffffff, fog: false })
    wins.push(out)
    winKinds.push(kind)
    k.plane(w, h, out, x, y, z, { parent: g, ry })
  }
  const sashSide = (xMid: number, kind: OutKind) => {
    const zcw = (WIN.z0 + WIN.z1) / 2
    const w = WIN.z1 - WIN.z0
    const hh = WIN.y1 - WIN.y0
    const wg = k.group(xMid, 0, zcw, { parent: g, ry: 90 })
    const b = 0.06
    k.box(w, b, 0.08, frame, 0, WIN.y0, 0, { parent: wg })
    k.box(w, b, 0.08, frame, 0, WIN.y1 - b, 0, { parent: wg })
    for (const s of [-1, 1]) k.box(b, hh - 2 * b, 0.08, frame, s * (w / 2 - b / 2), WIN.y0 + b, 0, { parent: wg })
    k.box(b * 0.6, hh - 2 * b, 0.05, frame, 0, WIN.y0 + b, 0, { parent: wg })
    k.box(w - 2 * b, b * 0.6, 0.05, frame, 0, WIN.y0 + hh * 0.66, 0, { parent: wg })
    k.plane(w - 0.02, hh - 0.02, glass, 0, WIN.y0 + hh / 2, -0.012, { parent: wg })
    const side = xMid > 0 ? 1 : -1
    // «улица» — сразу за стеной: снаружи её закрывает сама стена
    outPlane(kind, 2.8, 2.5, side * (RX1 + TO + 0.35), WIN.y0 + hh / 2, zcw - 0.25 * side, side > 0 ? -90 : 90)
    // подоконник — внутрь комнаты
    k.box(0.26, 0.05, w + 0.16, frame, xMid - side * (TO / 2 + 0.09), WIN.y0 - 0.05, zcw, { parent: g })
  }
  sashSide(RX1 + TO / 2, 'yard')
  sashSide(-RX1 - TO / 2, 'street')
  {
    const w = ENDWIN.x1 - ENDWIN.x0
    const hh = ENDWIN.y1 - ENDWIN.y0
    const z = ZE - TO / 2
    const b = 0.06
    k.box(w, b, 0.08, frame, 0, ENDWIN.y0, z, { parent: g })
    k.box(w, b, 0.08, frame, 0, ENDWIN.y1 - b, z, { parent: g })
    for (const s of [-1, 1]) k.box(b, hh - 2 * b, 0.08, frame, s * (w / 2 - b / 2), ENDWIN.y0 + b, z, { parent: g })
    k.box(b * 0.6, hh - 2 * b, 0.05, frame, 0, ENDWIN.y0 + b, z, { parent: g })
    k.box(w - 2 * b, b * 0.6, 0.05, frame, 0, ENDWIN.y0 + hh * 0.66, z, { parent: g })
    k.plane(w - 0.02, hh - 0.02, glass, 0, ENDWIN.y0 + hh / 2, z - 0.012, { parent: g })
    k.box(w + 0.2, 0.05, 0.28, frame, 0, ENDWIN.y0 - 0.05, ZE + 0.1, { parent: g })
    outPlane('roofs', 3.4, 3.0, 0, ENDWIN.y0 + hh / 2, ZE - TO - 1.2, 0)
  }

  // ковровая дорожка по коридору (развёртка — по метру на повтор)
  const runLen = ZF - ZE - 0.4
  k.box(1.0, 0.008, runLen, k.texN(runnerTex(), 1, runLen, { rough: 0.95 }), 0, 0.0, (ZE + ZF) / 2 - 0.1, { parent: g, cast: false })
  // рукомойник в конце коридора с полотенцем, ведро; плевательница; доска с правилами
  const tin = k.mat('#8a8c88', { rough: 0.4, metal: 0.6 })
  k.box(0.36, 0.42, 0.04, k.mat('#5a4a38', { rough: 0.8 }), -0.66, 1.2, ZE + 0.034, { parent: g })
  k.cyl(0.11, 0.13, 0.28, tin, -0.66, 1.3, ZE + 0.17, { parent: g, seg: 12 })
  k.cyl(0.015, 0.012, 0.08, tin, -0.66, 1.22, ZE + 0.17, { parent: g, seg: 6 })
  k.box(0.38, 0.06, 0.32, tin, -0.66, 0.84, ZE + 0.21, { parent: g })
  k.cyl(0.12, 0.1, 0.62, k.mat('#4a3e30', { rough: 0.8 }), -0.66, 0.2, ZE + 0.21, { parent: g, seg: 10 })
  k.box(0.08, 0.5, 0.03, k.mat('#ece6d6', { rough: 1 }), -0.42, 0.98, ZE + 0.036, { parent: g, cast: false })
  k.cyl(0.13, 0.1, 0.3, k.mat('#5a5c58', { rough: 0.5, metal: 0.5 }), 0.62, 0, -4.6, { parent: g, seg: 12 })
  const rules = k.group(-CX + 0.012, 1.95, -3.95, { parent: g, ry: 90 })
  k.box(0.58, 0.78, 0.02, k.mat('#3a2a1e', { rough: 0.8 }), 0, -0.39, 0.012, { parent: rules, cast: false })
  k.plane(0.52, 0.72, k.mat('#ffffff', { map: rulesTex(), rough: 0.9 }), 0, 0, 0.026, { parent: rules })

  // двери: дальние — закрыты (запекаются), передние — на петлях у задней кромки проёма
  const doorM = k.mat('#ffffff', { map: doorTex(), rough: 0.6 })
  const knob = k.mat('#b8963a', { rough: 0.3, metal: 0.85 })
  const keyhole = k.mat('#0e0c0a', { rough: 0.6 })
  const jamb = k.mat('#d8d2c0', { rough: 0.7 })
  const doorLeaf = (parent: THREE.Object3D, w: number, side: 1 | -1, num: string) => {
    k.box(0.045, DOOR.h - 0.02, w - 0.03, doorM, 0, 0, w / 2, { parent })
    for (const s of [-1, 1]) {
      k.ball(0.022, knob, s * 0.045, 1.0, w - 0.1, { parent, cast: false })
      // накладка замка со скважиной — под ручкой
      k.box(0.006, 0.08, 0.04, knob, s * 0.026, 0.86, w - 0.1, { parent, cast: false })
      k.box(0.004, 0.026, 0.009, keyhole, s * 0.0305, 0.88, w - 0.1, { parent, cast: false })
    }
    k.plane(0.11, 0.08, k.mat('#ffffff', { map: numTex(num), rough: 0.4 }), side * 0.026, 1.7, w / 2, { parent, ry: side * 90 })
  }
  const jambs = (x: number, z0: number, z1: number) => {
    for (const z of [z0, z1]) k.box(TI + 0.04, DOOR.h + 0.06, 0.06, jamb, x, 0, z, { parent: g })
    k.box(TI + 0.04, 0.08, z1 - z0 + 0.12, jamb, x, DOOR.h, (z0 + z1) / 2, { parent: g })
  }
  const nums = { L: ['15', '17'], R: ['14', '16'] }
  FAR.forEach((d, i) => {
    for (const side of [-1, 1] as const) {
      const x = side < 0 ? -CX - TI / 2 : CX + TI / 2
      jambs(x, d.z0, d.z1)
      // номерок — на стороне коридора: у левых дверей — к +X, у правых — к −X
      const dg = k.group(x, 0, d.z0, { parent: g })
      doorLeaf(dg, d.z1 - d.z0, side < 0 ? 1 : -1, side < 0 ? nums.L[i] : nums.R[i])
    }
  })
  jambs(-CX - TI / 2, DOOR.z0, DOOR.z1)
  jambs(CX + TI / 2, DOOR.z0, DOOR.z1)
  k.bake(g)
  const doorL = k.group(-CX - TI / 2, 0, DOOR.z0)
  doorLeaf(doorL, DOOR.z1 - DOOR.z0, 1, '13')
  const doorR = k.group(CX + TI / 2, 0, DOOR.z0)
  doorLeaf(doorR, DOOR.z1 - DOOR.z0, -1, '12')

  const bulbs = [bulb(k, BULB_R, false), bulb(k, BULB_L, true), ...BULBS_C.map((p) => bulb(k, p, false))]

  // ── номер концессионеров: две кровати и ночной столик ──
  const blanket = k.mat('#ffffff', { map: blanketTex('grey', '#6e6a62'), rough: 1 })
  const blanket2 = k.mat('#ffffff', { map: blanketTex('brown', '#6a5a4a'), rough: 1 })
  const beds = [ironBed(k, M, k.root, BEDS[0], HEAD_Z, { cover: blanket }), ironBed(k, M, k.root, BEDS[1], HEAD_Z, { cover: blanket2, broken: true })]
  nightstand(k, M, k.root, NIGHT[0], NIGHT[2])
  // три крюка у двери; полотенце на гвозде у окна
  const rg = k.group(RX0 + 0.012, 1.7, -2.0, { ry: 90 })
  k.box(0.6, 0.08, 0.02, M.wood, 0, 0, 0.0, { parent: rg })
  for (const dx of [-0.2, 0, 0.2]) k.cyl(0.008, 0.008, 0.07, M.iron, dx, 0.04, 0.04, { parent: rg, rx: 70, seg: 5, cast: false })
  k.bake(rg)
  drape(k, 0.32, 0.6, 2, 0.015, k.mat('#e4dccc', { rough: 1, side: THREE.DoubleSide }), RX1 - 0.04, 1.75, -0.6, { ry: -90 })

  // ── номер слева: шкаф и кровать — общие, остальное — по флагу nomer ──
  const wood = k.mat('#6a4a30', { rough: 0.55 })
  const woodD = k.mat('#3e2a1c', { rough: 0.5 })
  wardrobe(k, k.root, wood, woodD, -RX0 - 0.7, ZR + 0.32)
  ironBed(k, M, k.root, LBED, HEAD_Z, { cover: blanket })
  const OM = officeMats(k)
  /** Обшивка номера слева (обои): тонкие слои с проёмами окна и двери, развёртка в метрах. */
  const skin = (grp: THREE.Group, m: THREE.Material) => {
    wallX(k, -RX1 + 0.01, -RX0 - 0.01, ZR + 0.01, 0.004, 0.02, H - 0.02, m, [], grp, false)
    wallZ(k, -RX1 + 0.006, 0.004, ZR + 0.012, ZF - 0.025, 0.02, H - 0.02, m, [rect(WIN.z0 - 0.02, WIN.y0 - 0.02, WIN.z1 - WIN.z0 + 0.04, WIN.y1 - WIN.y0 + 0.04)], grp, false)
    wallZ(k, -RX0 - 0.01, 0.004, ZR + 0.012, ZF - 0.025, 0.02, H - 0.02, m, [doorHole(DOOR.z0 - 0.04, DOOR.z1 + 0.04)], grp, false)
  }
  // семирублевый
  const v7 = k.group()
  skin(v7, k.tex(wallpaper('#6a2a2a', '#7e3632', '#c9a25a'), [1.2, 1.2], { rough: 0.9 }))
  const plush = k.mat('#8a2a26', { rough: 0.95 })
  sofa(k, v7, plush, woodD, -RX1 + 0.42, -0.05, 90)
  armchair(k, v7, plush, woodD, -2.3, 0.15, -150)
  roundTable(k, v7, k.mat('#5a2420', { rough: 0.95 }), -3.35, -0.25)
  palm(k, v7, -RX1 + 0.42, ZR + 0.42)
  const velvet = k.mat('#7a2222', { rough: 1, side: THREE.DoubleSide })
  for (const zc2 of [WIN.z0 - 0.15, WIN.z1 + 0.15]) drape(k, 0.5, 2.3, 3, 0.05, velvet, -RX1 + 0.1, H - 0.18, zc2, { ry: 90, parent: v7, gather: 0.3 })
  k.cyl(0.015, 0.015, WIN.z1 - WIN.z0 + 1.0, M.brass, -RX1 + 0.12, H - 0.16, WIN.z0 - 0.5, { parent: v7, rx: 90, seg: 6 })
  const ch = k.group(-3.35, 0, -0.25, { parent: v7 })
  k.cyl(0.006, 0.006, 0.7, M.brass, 0, H - 0.7, 0, { parent: ch, seg: 4, cast: false })
  k.cyl(0.32, 0.12, 0.22, k.mat('#c8a06a', { rough: 0.6, side: THREE.DoubleSide }), 0, H - 0.92, 0, { parent: ch, seg: 18 })
  const fr = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.01, 4, 30), k.mat('#8a2a26', { rough: 1 }))
  fr.rotation.x = Math.PI / 2
  fr.position.set(0, H - 0.94, 0)
  ch.add(fr)
  for (const [dz, top] of [
    [0, 1.06],
    [BED_LEN, 0.82],
  ] as const)
    for (const s of [-1, 1]) k.ball(0.046, M.brass, LBED + s * (BED_W / 2), top + 0.035, HEAD_Z + dz, { parent: v7, seg: 12 })
  k.box(BED_W + 0.04, 0.012, BED_LEN * 0.66, k.mat('#ffffff', { map: laceTex(), rough: 1 }), LBED, BED_Y + MAT_H + 0.02, HEAD_Z + BED_LEN * 0.6, { parent: v7, cast: false })
  k.box(2.4, 0.008, 1.7, k.mat('#ffffff', { map: rugTex('good', 0), rough: 1 }), -3.0, 0.0, -0.6, { parent: v7, cast: false })
  k.when((f) => f.nomer === '7', v7)

  // пятирублевый: блёклые обои, облезший ковёр на полу и на стене над кроватью, умывальник, столик со стулом
  const v5 = k.group()
  skin(v5, k.tex(wallpaper('#9a9474', '#8a8466', '#6a6650'), [1.2, 1.2], { rough: 1 }))
  const shabby = k.mat('#ffffff', { map: rugTex('shabby', 1), rough: 1 })
  k.box(2.4, 0.008, 1.6, shabby, -3.0, 0.0, -0.55, { parent: v5, cast: false })
  k.plane(1.6, 1.1, shabby, LBED, 1.78, ZR + 0.02, { parent: v5 })
  const ws = k.group(-RX0 - 0.3, 0, -2.6, { parent: v5, ry: -90 })
  k.box(0.7, 0.78, 0.42, wood, 0, 0, 0, { parent: ws })
  k.box(0.74, 0.04, 0.46, k.mat('#d8d4c8', { rough: 0.3 }), 0, 0.78, 0, { parent: ws })
  k.cyl(0.18, 0.12, 0.1, k.mat('#e8e4da', { rough: 0.3 }), 0, 0.82, 0, { parent: ws, seg: 16 })
  k.lathe(
    [
      [0.001, 0],
      [0.08, 0],
      [0.09, 0.14],
      [0.05, 0.24],
      [0.07, 0.3],
      [0.001, 0.3],
    ],
    k.mat('#e8e4da', { rough: 0.3 }),
    0.22,
    0.82,
    0.05,
    { parent: ws },
  )
  k.bake(ws)
  stamp(k, 'sb-table5', tableTpl(OM, 0.8, 0.6), [{ x: -RX1 + 0.55, z: -2.1, turn: 90 }], v5)
  stamp(k, 'sb-bent5', bentChairTpl(OM), [{ x: -RX1 + 1.15, z: -1.85, turn: -80 }], v5)
  k.cyl(0.12, 0.09, 0.28, k.mat('#5a5c58', { rough: 0.5, metal: 0.5 }), -1.5, 0, 0.2, { parent: v5, seg: 12 })
  k.when((f) => f.nomer === '5', v5)

  // трехрублевый: светлые обои в полоску, стол со скатертью, два стула — и пейзажи по всем стенам
  const v3 = k.group()
  skin(v3, k.tex(wallpaper('#cfc4a4', '#bfb48e', '#8a7a5a'), [1.0, 1.0], { rough: 1 }))
  const gold = k.mat('#b08a40', { rough: 0.35, metal: 0.7 })
  picture(k, landscapeTex(0), 1.1, 0.8, LBED, 1.95, ZR + 0.02, gold, v3)
  picture(k, landscapeTex(1), 0.62, 0.46, -4.45, 1.8, ZR + 0.02, gold, v3)
  picture(k, landscapeTex(2), 0.7, 0.52, -RX1 + 0.016, 1.8, WIN.z1 + 0.85, gold, v3, 90)
  picture(k, landscapeTex(3), 0.66, 0.5, -RX1 + 0.016, 1.8, WIN.z0 - 0.42, gold, v3, 90)
  picture(k, landscapeTex(4), 0.6, 0.46, -RX0 - 0.016, 1.8, -2.4, gold, v3, -90)
  roundTable(k, v3, k.mat('#d8d0b8', { rough: 1 }), -3.2, -0.3)
  stamp(k, 'sb-bent3', bentChairTpl(OM), [
    { x: -3.95, z: -0.2, turn: 80 },
    { x: -2.45, z: -0.25, turn: -80 },
  ], v3)
  k.when((f) => f.nomer === '3', v3)

  // простой номер (без флага): гладкая побелка, столик и стул — номер 13 главы XII
  const v0 = k.group()
  skin(v0, plain)
  stamp(k, 'sb-table0', tableTpl(OM, 0.7, 0.5), [{ x: -RX1 + 0.5, z: -1.2, turn: 90 }], v0)
  stamp(k, 'sb-bent0', bentChairTpl(OM), [{ x: -2.4, z: -0.6, turn: -120 }], v0)
  k.when((f) => !['7', '5', '3'].includes(f.nomer ?? ''), v0)

  // ── «розовая мечта» и каша с маслом — над кроватью Ипполита Матвеевича ──
  const dreamKasha = k.group(...DREAM_AT)
  const pot = k.mat('#3a3430', { rough: 0.5, metal: 0.4 })
  k.lathe(
    [
      [0.001, 0],
      [0.12, 0],
      [0.16, 0.08],
      [0.17, 0.18],
      [0.15, 0.2],
      [0.001, 0.2],
    ],
    pot,
    0,
    -0.1,
    0,
    { parent: dreamKasha },
  )
  k.ball(0.15, k.mat('#d8c08a', { rough: 0.8 }), 0, 0.1, 0, { parent: dreamKasha, scale: [1, 0.38, 1] })
  k.box(0.08, 0.04, 0.06, k.mat('#f2d870', { rough: 0.4 }), 0.02, 0.14, 0.0, { parent: dreamKasha })
  for (const s of [-1, 1]) k.box(0.05, 0.02, 0.02, pot, s * 0.19, 0.06, 0, { parent: dreamKasha })
  const dreamRose = k.group(...DREAM_AT)
  const walnut = k.mat('#6a4a2c', { rough: 0.5 })
  for (let i = 0; i < 5; i++) {
    const a = ((i - 2) / 5) * Math.PI * 0.9
    const c = k.group(Math.sin(a) * 0.5, -0.1 + Math.cos(a) * 0.1, -Math.cos(a) * 0.15, { parent: dreamRose, ry: a / D2R })
    k.box(0.16, 0.025, 0.16, walnut, 0, 0.12, 0, { parent: c })
    k.box(0.16, 0.2, 0.02, walnut, 0, 0.145, -0.07, { parent: c })
    for (const [lx, lz] of [
      [-0.07, 0.07],
      [0.07, 0.07],
      [-0.07, -0.07],
      [0.07, -0.07],
    ] as const)
      k.box(0.015, 0.12, 0.015, walnut, lx, 0, lz, { parent: c })
  }
  const gem = new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: new THREE.Color('#fff2f0'), emissiveIntensity: 0.9, roughness: 0.05, metalness: 0.4 })
  for (let i = 0; i < 9; i++) {
    const m = new THREE.Mesh(new THREE.OctahedronGeometry(0.03, 0), gem)
    m.position.set((i - 4) * 0.11, 0.32 + Math.sin(i * 1.7) * 0.06, 0.05)
    dreamRose.add(m)
  }
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: haloTex(), color: '#ffb8b0', transparent: true, opacity: 0, depthWrite: false, fog: false }))
  halo.scale.set(1.9, 1.2, 1)
  halo.position.set(DREAM_AT[0], DREAM_AT[1] + 0.05, DREAM_AT[2] - 0.05)
  k.root.add(halo)
  dreamKasha.visible = dreamRose.visible = false

  // клопы — «доисторические животные в матрацах»
  const bugs = k.group()
  const bugM = k.mat('#3a1c14', { rough: 0.4 })
  for (let i = 0; i < 7; i++) k.ball(0.012, bugM, 0, 0, 0, { parent: bugs, scale: [1, 0.5, 1.4], seg: 6, cast: false })
  bugs.visible = false

  return { doorR, doorL, bulbs, beds, wins, winKinds, dreamKasha, dreamRose, halo, bugs }
}

// ───────────── улица: «Сорбонна» и «Ливадия» ─────────────

function street(k: Kit): THREE.Mesh {
  const g = k.group()
  k.box(30, 0.05, 10, k.texN(cobbleTex(), 15, 5, { rough: 0.9 }), SX, -0.05, SZ + 7, { parent: g, cast: false })
  k.box(30, 0.14, 2.2, k.texN(slabTex(), 15, 1.1, { rough: 0.95 }), SX, 0, SZ + 1.1, { parent: g })
  k.box(30, 0.16, 0.14, k.mat('#8a8274', { rough: 1 }), SX, -0.02, SZ + 2.27, { parent: g })
  // «Сорбонна»: три этажа, подъезд посередине; «Ливадия» — два этажа, впритык справа
  stoneHouse(k, { x0: SX - 7.2, w: 13.4, z: SZ, floors: 3, fh: 3.3, color: '#c4b08a', trim: '#e2d6bc', wins: [0.9, 2.9, 4.8, 7.6, 9.5, 11.5], door: { x: 5.95, w: 1.5, h: 2.6, color: '#4a3020' }, key: 'sb-sorb', rust: true, sandrik: true, lit: ['evening', 'night'], depth: 8, parent: g })
  stoneHouse(k, { x0: SX + 6.3, w: 9.0, z: SZ - 0.3, floors: 2, fh: 3.4, color: '#a89a80', trim: '#cfc4ac', wins: [0.8, 2.8, 4.8, 6.8], door: { x: 7.4, w: 1.1, h: 2.4 }, key: 'sb-liv', lit: ['evening', 'night'], depth: 8, parent: g })
  // слева — глухой брандмауэр соседнего дома
  k.box(5, 9, 6, k.texN(plaster('#9a9080', { worn: 1, key: 'sb-fire' }), 1.3, 2.2, { rough: 1 }), SX - 9.8, 0, SZ - 3.2, { parent: g })
  // вывески над первым этажом
  const sorbSign = canvasTex('sb-sign-sorb', 1024, 128, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#1e2a24'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = '#c9a25a'
    ctx.lineWidth = 5
    ctx.strokeRect(9, 9, w - 18, h - 18)
    fitText(ctx, 'МЕБЛИРОВАННЫЕ КОМНАТЫ «СОРБОННА»', w / 2, h / 2 + 3, 70, w * 0.9, { font: SERIF, color: '#eadbb0', weight: 700, ls: 0.04 })
    stains(ctx, w, h, rnd, 10, 0.25, 0.3)
  })
  board(k, sorbSign, 8.6, 0.72, SX - 0.5, 4.36, SZ + 0.16, { parent: g, frame: '#2a2018' })
  const livSign = canvasTex('sb-sign-liv', 768, 160, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#e4dcc4'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = RED
    ctx.lineWidth = 6
    ctx.strokeRect(10, 10, w - 20, h - 20)
    fitText(ctx, 'МЕБЛ. КОМНАТЫ', w / 2, h * 0.32, 40, w * 0.6, { font: SERIF, color: INK, weight: 700, ls: 0.1 })
    fitText(ctx, '«ЛИВАДИЯ»', w / 2, h * 0.7, 64, w * 0.8, { font: SERIF, color: RED, weight: 700, ls: 0.06 })
    stains(ctx, w, h, rnd, 12, 0.3, 0.3)
  })
  board(k, livSign, 4.4, 0.92, SX + 10.8, 4.42, SZ - 0.14, { parent: g, frame: '#3a2a1e' })
  // фонарь у подъезда
  const iron = k.mat('#2a2826', { rough: 0.5, metal: 0.5 })
  k.cyl(0.05, 0.08, 3.4, iron, SX - 1.3, 0.14, SZ + 1.95, { parent: g, seg: 8 })
  k.cyl(0.2, 0.05, 0.14, iron, SX - 1.3, 3.9, SZ + 1.95, { parent: g, seg: 8 })
  k.bake(g)
  const lampGlass = new THREE.MeshStandardMaterial({ color: '#e8dcb0', emissive: new THREE.Color('#ffd890'), emissiveIntensity: 0, roughness: 0.3 })
  return k.box(0.26, 0.36, 0.26, lampGlass, SX - 1.3, 3.54, SZ + 1.95, { cast: false })
}

// ───────────── глава XII: гостиничный двор ─────────────

interface Yard {
  hen: Hen
  cats: Cat[]
  birds: Bird[]
  curtain: THREE.Mesh
  puffs: THREE.Sprite[]
  flies: THREE.Mesh[]
}

/** Мусор в ящике: серая куча, капустные листья, картофельные очистки, жестянка — и увядший букетик фиалок. */
function trash(k: Kit, parent: THREE.Object3D): void {
  k.ball(0.5, k.mat('#6a6052', { rough: 1 }), 0, 0.5, 0, { parent, scale: [1.1, 0.3, 0.62], seg: 12 })
  const leaf = k.mat('#8aa06a', { rough: 0.9, side: THREE.DoubleSide })
  for (let i = 0; i < 6; i++) {
    const a = i * 1.1
    k.ball(0.11, leaf, Math.cos(a) * 0.32, 0.6 + (i % 2) * 0.03, Math.sin(a) * 0.16, { parent, scale: [1.2, 0.25, 0.9], seg: 8, cast: false })
  }
  const peel = k.mat('#b89a64', { rough: 0.9 })
  for (let i = 0; i < 7; i++) k.box(0.12, 0.012, 0.025, peel, -0.25 + i * 0.08, 0.63, -0.08 + (i % 3) * 0.06, { parent, ry: i * 37, cast: false })
  k.cyl(0.05, 0.05, 0.1, k.mat('#8a8a84', { rough: 0.4, metal: 0.6 }), 0.28, 0.6, 0.1, { parent, rz: 70, seg: 10 })
  // фиалки: стебли и лиловые головки, перевязанные ниткой
  const stem = k.mat('#4a5a32', { rough: 0.9 })
  const violet = k.mat('#6a4a8a', { rough: 0.8 })
  const vg = k.group(-0.05, 0.68, 0.08, { parent, rz: 70, ry: 20 })
  vg.scale.setScalar(1.7)
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2
    const r = 0.012 + (i % 3) * 0.01
    k.cyl(0.003, 0.003, 0.16, stem, Math.cos(a) * r, 0, Math.sin(a) * r, { parent: vg, seg: 4, cast: false })
    k.ball(0.014, violet, Math.cos(a) * r * 2.2, 0.165, Math.sin(a) * r * 2.2, { parent: vg, scale: [1, 0.6, 1], seg: 6, cast: false })
  }
  k.cyl(0.02, 0.02, 0.02, k.mat('#e8e0cc', { rough: 1 }), 0, 0.05, 0, { parent: vg, seg: 8, cast: false })
}

function yard(k: Kit): Yard {
  const g = k.group()
  // двор: утоптанная земля, у кухни — булыжник
  k.box(26, 0.05, 13, k.tex(plaster('#8a7a64', { worn: 1, key: 'sb-yard-earth' }), [3, 3], { rough: 1 }), YX, -0.05, YZ + 6.2, { parent: g, cast: false })
  // дорожка из плит — от кухонного крыльца к сараю
  const flag = k.mat('#8a8274', { rough: 1 })
  for (let i = 0; i < 14; i++) {
    const u = i / 13
    const fx = KITCHEN[0] + 0.3 + u * (SHED.x0 + 1.9 - KITCHEN[0] - 0.3)
    const fz = KITCHEN[1] + 0.55 + Math.sin(u * Math.PI) * 1.1 + u * (SHED.z1 + 0.6 - KITCHEN[1] - 0.55)
    k.box(0.62 + (i % 3) * 0.08, 0.04, 0.5, flag, fx, -0.01, fz, { parent: g, ry: (i * 23) % 17 - 8, cast: false })
  }
  // задний фасад «Сорбонны»: окна номеров, кухонная дверь, водосточная труба
  stoneHouse(k, {
    x0: YX - 9,
    w: 18,
    z: YZ,
    floors: 3,
    fh: 3.3,
    plinth: 0.45,
    color: '#b4a486',
    trim: '#d6caae',
    wins: [0.8, 3.05, 5.6, 7.9, 10.2, 12.5, 14.8, 16.2],
    door: { x: 3.0, w: 1.1, h: 2.2, color: '#5a4030' },
    key: 'sb-back',
    depth: 8,
    lit: ['evening', 'night'],
    parent: g,
  })
  const tin = k.mat('#6a6c66', { rough: 0.5, metal: 0.5 })
  const PX = YX + 8.55
  k.cyl(0.06, 0.06, 10.2, tin, PX, 0.25, YZ + 0.14, { parent: g, seg: 8 })
  k.cyl(0.16, 0.07, 0.3, tin, PX, 10.4, YZ + 0.14, { parent: g, seg: 8 })
  k.box(0.18, 0.05, 0.5, tin, PX, 0.05, YZ + 0.4, { parent: g })
  // кадка под водосточной трубой, лавка у кухонной двери, метла
  k.cyl(0.32, 0.28, 0.7, k.mat('#5a4430', { rough: 0.9 }), PX - 0.1, 0, YZ + 0.5, { parent: g, seg: 14 })
  for (const y of [0.1, 0.58]) k.cyl(0.325, 0.325, 0.04, k.mat('#2a2622', { rough: 0.5, metal: 0.5 }), PX - 0.1, y, YZ + 0.5, { parent: g, seg: 14 })
  k.cyl(0.29, 0.29, 0.01, k.mat('#4a5a60', { rough: 0.1, metal: 0.3 }), PX - 0.1, 0.62, YZ + 0.5, { parent: g, seg: 14 })
  k.box(1.5, 0.05, 0.34, k.mat('#6a5640', { rough: 0.9 }), KITCHEN[0] - 1.55, 0.42, YZ + 0.32, { parent: g })
  for (const dx of [-0.6, 0.6]) k.box(0.06, 0.42, 0.3, k.mat('#5a4632', { rough: 0.9 }), KITCHEN[0] - 1.55 + dx, 0, YZ + 0.32, { parent: g })
  const broom = k.group(KITCHEN[0] + 0.85, 0, YZ + 0.12, { parent: g, rz: 10 })
  k.cyl(0.015, 0.015, 1.3, k.mat('#8a6e4a', { rough: 0.8 }), 0, 0.25, 0, { parent: broom, seg: 5 })
  k.cyl(0.03, 0.12, 0.32, k.mat('#a08a5a', { rough: 1 }), 0, 0, 0, { parent: broom, seg: 8 })
  // кухонное крылечко: козырёк над дверью
  k.box(1.6, 0.06, 0.8, tin, KITCHEN[0], 2.75, YZ + 0.4, { parent: g, rx: -8 })
  for (const s of [-1, 1]) rod(k, [KITCHEN[0] + s * 0.7, 2.75, YZ + 0.78], [KITCHEN[0] + s * 0.7, 2.25, YZ + 0.05], 0.015, k.mat('#2a2622', { rough: 0.5, metal: 0.5 }), g, 5)
  // дровяной сарай под железной крышей
  const boards = k.texN(planks('#6a5640', { dir: 'v', n: 10, worn: 1, key: 'sb-shed' }), 2.4, 1, { rough: 1 })
  const sw = SHED.x1 - SHED.x0
  const sd = SHED.z1 - SHED.z0
  wall(k, sw, SHED.h, boards, SHED.x0, 0, SHED.z1, [[sw / 2 - 0.55, 0, 1.1, 2.0]], { parent: g, thick: 0.08 })
  k.box(0.08, SHED.h, sd - 0.1, boards, SHED.x0 + 0.04, 0, SHED.z0 + sd / 2 - 0.04, { parent: g })
  k.box(0.08, SHED.h, sd - 0.1, boards, SHED.x1 - 0.04, 0, SHED.z0 + sd / 2 - 0.04, { parent: g })
  const shedDoor = k.mat('#5a4632', { rough: 1 })
  k.box(1.06, 1.98, 0.05, shedDoor, SHED.x0 + sw / 2 + 0.18, 0.01, SHED.z1 + 0.25, { parent: g, ry: -24 })
  k.box(1.1, 2.0, 0.04, k.mat('#1a1612', { rough: 1 }), SHED.x0 + sw / 2, 0.01, SHED.z1 - 0.3, { parent: g })
  // поленница внутри — видна в дверях
  for (let i = 0; i < 18; i++) k.cyl(0.07, 0.07, 0.5, k.mat(i % 2 ? '#8a6e4a' : '#7a5e3c', { rough: 1 }), SHED.x0 + sw / 2 - 0.45 + (i % 6) * 0.15, 0.08 + Math.floor(i / 6) * 0.14, SHED.z1 - 0.6, { parent: g, rx: 90, seg: 6 })
  const shedTin = k.texN(roofTin('#7a7a72'), 2, 2, { rough: 0.7, metal: 0.25 })
  roof(k, sw, sd, SHED.rise, shedTin, SHED.x0, SHED.h, SHED.z1, { parent: g, over: SHED.over })
  const gable = k.mat('#5a4a38', { rough: 1 })
  for (const gx of [SHED.x0 + 0.08, SHED.x1])
    k.extrude(
      [
        [0, 0],
        [sd, 0],
        [sd / 2, SHED.rise],
      ],
      0.08,
      gable,
      gx,
      SHED.h,
      SHED.z0,
      { parent: g, ry: 90 },
    )
  // мусорный ящик: дощатый, крышка откинута
  const bin = k.group(BIN[0], 0, BIN[2], { parent: g, ry: -8 })
  const binW = k.texN(planks('#7a6650', { dir: 'h', n: 5, worn: 1, key: 'sb-bin' }), 1, 1, { rough: 1 })
  k.box(1.3, 0.72, 0.05, binW, 0, 0, 0.36, { parent: bin })
  k.box(1.3, 0.8, 0.05, binW, 0, 0, -0.36, { parent: bin })
  for (const s of [-1, 1]) k.box(0.05, 0.76, 0.68, binW, s * 0.625, 0, 0, { parent: bin })
  k.box(1.24, 0.04, 0.68, binW, 0, 0.04, 0, { parent: bin })
  trash(k, bin)
  const lid = k.group(0, 0.8, -0.38, { parent: bin, rx: -128 })
  k.box(1.36, 0.04, 0.76, binW, 0, 0, 0.38, { parent: lid })
  // забор с калиткой слева; за ним — соседская крыша
  const fw = k.mat('#6a5a46', { rough: 1 })
  const fg = k.group(FENCE_X, 0, YZ + 0.2, { parent: g, ry: -90 })
  const fz = fence(k, 0, 9.5, 0, 1.85, fw, { plank: 0.14, gap: 0.02 })
  fg.add(fz)
  for (let i = 0; i < 4; i++) k.cyl(0.06, 0.07, 2.0, fw, FENCE_X, 0, YZ + 0.4 + i * 3.1, { parent: g, seg: 6 })
  k.box(0.07, 0.05, 9.6, fw, FENCE_X, 1.9, YZ + 4.95, { parent: g })
  // корыто у сарая, колода для колки дров с топором
  k.cyl(0.24, 0.27, 0.5, k.mat('#5a4632', { rough: 1 }), SHED.x0 - 0.7, 0, SHED.z1 + 0.5, { parent: g, seg: 10 })
  const axe = k.group(SHED.x0 - 0.7, 0.5, SHED.z1 + 0.5, { parent: g, rz: -30 })
  k.cyl(0.018, 0.018, 0.55, k.mat('#8a6e4a', { rough: 0.8 }), 0, 0, 0, { parent: axe, seg: 5 })
  k.box(0.04, 0.14, 0.12, k.mat('#6a6a66', { rough: 0.4, metal: 0.6 }), 0, 0.48, 0.05, { parent: axe })
  k.bake(g)

  // занавеска в открытом окне под карнизом — «Ветер млел под карнизом»
  const WX = YX - 9 + 10.2
  const WY = 0.45 + 2 * 3.3 + 0.85
  const curtain = drape(k, 0.62, 1.05, 3, 0.05, k.mat('#efe8d8', { rough: 1, side: THREE.DoubleSide, transparent: true, opacity: 0.92 }), WX + 0.52, WY + 1.62, YZ + 0.06)
  // распахнутая створка
  const sashG = k.group(WX + 1.05, WY, YZ - 0.05, { ry: 62 })
  const fr = k.mat('#e9e2d0', { rough: 0.8 })
  k.box(0.05, 1.75, 0.05, fr, -0.5, 0, 0, { parent: sashG })
  k.box(0.05, 1.75, 0.05, fr, -0.02, 0, 0, { parent: sashG })
  for (const y of [0, 0.86, 1.7]) k.box(0.5, 0.05, 0.05, fr, -0.26, y, 0, { parent: sashG })
  k.plane(0.44, 1.65, k.mat('#3a464a', { rough: 0.1, metal: 0.3, transparent: true, opacity: 0.35, side: THREE.DoubleSide }), -0.26, 0.87, 0, { parent: sashG })
  // курица, коты на крыше сарая, воробьи на заборе и у ящика
  const h = hen(k, KITCHEN[0] + 1.2, YZ + 1.9, { turn: 40 })
  const slopeY = (zr: number) => SHED.h + 0.15 + (SHED.over - zr) * (SHED.rise / (sd / 2 + SHED.over))
  const ang = Math.atan2(SHED.rise, sd / 2 + SHED.over)
  const cats = [
    cat(k, SHED.x0 + 1.1, slopeY(-0.9), SHED.z1 - 0.9, { coat: '#b8743a', tilt: ang, turn: 8 }),
    cat(k, SHED.x0 + 2.7, slopeY(-0.55), SHED.z1 - 0.55, { coat: '#d8d0c4', tilt: ang, turn: -14 }),
    cat(k, SHED.x0 + 3.9, SHED.h + SHED.rise + 0.14, SHED.z0 + sd / 2, { coat: '#3a3632', lying: false, turn: -20 }),
  ]
  for (const c of cats) c.root.scale.setScalar(1.35)
  const birds = [
    bird(k, FENCE_X, 1.95, YZ + 2.2, { turn: 70 }),
    bird(k, FENCE_X, 1.95, YZ + 2.9, { turn: 110 }),
    bird(k, FENCE_X, 1.95, YZ + 3.5, { turn: 80, color: '#6a5a46' }),
    bird(k, FENCE_X, 1.95, YZ + 4.4, { turn: 120 }),
    bird(k, BIN[0] - 0.9, 0, BIN[2] + 1.2, { turn: -40 }),
    bird(k, BIN[0] - 0.6, 0, BIN[2] + 1.5, { turn: 160, color: '#6a5a46' }),
  ]
  // мухи над ящиком
  const fly = k.mat('#141210', { rough: 0.5 })
  const flies = [0, 1, 2, 3].map(() => k.ball(0.008, fly, BIN[0], 1.0, BIN[2], { seg: 4, cast: false }))
  // «Небо было в мелких облачных клецках»
  const map = canvasTex('sb-klecki', 128, 96, (ctx, w, h) => {
    // клёцка: светлая макушка, сизое донышко
    for (const [cx, cy, r] of [
      [40, 56, 26],
      [64, 44, 30],
      [90, 56, 24],
      [64, 64, 26],
    ] as const) {
      const gr = ctx.createRadialGradient(cx, cy - r * 0.4, r * 0.1, cx, cy, r)
      gr.addColorStop(0, 'rgba(255,252,244,1)')
      gr.addColorStop(0.65, 'rgba(226,226,222,0.95)')
      gr.addColorStop(1, 'rgba(150,160,172,0)')
      ctx.fillStyle = gr
      ctx.beginPath()
      ctx.arc(cx, cy, r, 0, Math.PI * 2)
      ctx.fill()
    }
    const sh = ctx.createLinearGradient(0, h * 0.5, 0, h)
    sh.addColorStop(0, 'rgba(110,122,140,0)')
    sh.addColorStop(1, 'rgba(96,108,128,0.85)')
    ctx.globalCompositeOperation = 'source-atop'
    ctx.fillStyle = sh
    ctx.fillRect(0, 0, w, h)
  })
  const puffMat = new THREE.SpriteMaterial({ map, color: '#ffffff', transparent: true, opacity: 0.95, depthWrite: false, fog: false })
  const puffs: THREE.Sprite[] = []
  for (let i = 0; i < 40; i++) {
    const s = new THREE.Sprite(puffMat)
    const w = 1.4 + k.rnd() * 1.5
    s.scale.set(w, w * 0.62, 1)
    s.position.set(YX - 15 + (i % 10) * 3.2 + k.rnd() * 1.8, 14.5 + Math.floor(i / 10) * 1.9 + k.rnd() * 1.0, YZ - 14 - k.rnd() * 8)
    k.root.add(s)
    puffs.push(s)
  }
  return { hen: h, cats, birds, curtain, puffs, flies }
}

// ───────────── глава XII: улица дальше — лавки, угол Кооперативной, грузовик, линейка ─────────────

/** Рифлёная железная штора: волны по горизонтали, ржавые потёки. */
function shutterTex(): THREE.CanvasTexture {
  return canvasTex('sb-shutter', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#7a7c78'
    ctx.fillRect(0, 0, w, h)
    for (let y = 0; y < h; y += 8) {
      const g = ctx.createLinearGradient(0, y, 0, y + 8)
      g.addColorStop(0, 'rgba(255,255,255,0.22)')
      g.addColorStop(0.5, 'rgba(0,0,0,0.05)')
      g.addColorStop(1, 'rgba(0,0,0,0.3)')
      ctx.fillStyle = g
      ctx.fillRect(0, y, w, 8)
    }
    for (let i = 0; i < 18; i++) {
      const x = rnd() * w
      const gg = ctx.createLinearGradient(0, 0, 0, h)
      gg.addColorStop(0, 'rgba(120,60,20,0)')
      gg.addColorStop(0.6, `rgba(120,60,20,${0.15 + rnd() * 0.2})`)
      gg.addColorStop(1, 'rgba(120,60,20,0)')
      ctx.fillStyle = gg
      ctx.fillRect(x, rnd() * h * 0.4, 3 + rnd() * 6, h)
    }
    speckle(ctx, w, h, rnd, 1400, 0.12)
  })
}

/** Витрина: полки с товаром — штуки сукна и ситца (мануфактура), коробки, флаконы, гребни (галантерея). */
function goodsTex(kind: number): THREE.CanvasTexture {
  return canvasTex(`sb-goods-${kind}`, 256, 192, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#2a2420'
    ctx.fillRect(0, 0, w, h)
    for (let s = 0; s < 3; s++) {
      const y = 40 + s * 56
      ctx.fillStyle = '#5a4430'
      ctx.fillRect(6, y, w - 12, 6)
      if (kind === 0) {
        for (let i = 0; i < 9; i++) {
          ctx.fillStyle = ['#8a2a22', '#3a4a6a', '#c8b48a', '#4a6a4a', '#9a7a5a', '#c8321f'][(i + s * 2) % 6]
          ctx.fillRect(12 + i * 26, y - 34, 22, 34)
          ctx.fillStyle = 'rgba(255,255,255,0.12)'
          ctx.fillRect(12 + i * 26, y - 34, 4, 34)
        }
      } else {
        for (let i = 0; i < 12; i++) {
          const x = 12 + i * 19
          if (i % 3 === 0) {
            ctx.fillStyle = ['#c8b08a', '#8a9ab0', '#c89a9a'][s]
            ctx.fillRect(x, y - 18, 15, 18)
          } else {
            ctx.fillStyle = `rgba(${180 + rnd() * 60},${160 + rnd() * 60},${120 + rnd() * 80},0.9)`
            ctx.fillRect(x + 4, y - 26, 8, 26)
            ctx.fillRect(x + 6, y - 31, 4, 5)
          }
        }
      }
    }
    speckle(ctx, w, h, rnd, 600, 0.1)
  })
}

interface StreetMore {
  shutters: THREE.Mesh[]
  /** Грузовик с поклажей (кузов осел на лопнувшую рессору). */
  truck: THREE.Group
  lineyka: THREE.Group
  horse: ReturnType<typeof beast>
  lineWheels: THREE.Group[]
  /** Места делегатов на скамье линейки (в координатах мира) и высота сиденья. */
  seats: P2[]
  seatY: number
}

/** Грузовик Мельстроя (полуторка АМО), «перегруженный»: смотрит в −X; задняя ближняя рессора лопнула — кузов осел. */
function truck(k: Kit, x: number, z: number): THREE.Group {
  const root = k.group(x, 0, z, { ry: 180 })
  const body = k.mat('#4a5046', { rough: 0.6, metal: 0.2 })
  const dark = k.mat('#1e1c1a', { rough: 0.6 })
  const wood = k.mat('#7a6448', { rough: 0.9 })
  const tire = k.mat('#2a2826', { rough: 0.9 })
  const steel = k.mat('#5a5a54', { rough: 0.4, metal: 0.6 })
  for (const wx of [1.55, -1.25])
    for (const s of [-1, 1]) {
      k.cyl(0.42, 0.42, 0.16, tire, wx, 0.42, s * 0.78, { parent: root, rx: 90, seg: 16 })
      k.cyl(0.24, 0.24, 0.17, steel, wx, 0.42, s * 0.78, { parent: root, rx: 90, seg: 10 })
    }
  // кузов и всё, что на рамe, осело назад и на ближний (−Z в осях грузовика) бок
  const sag = k.group(0, 0, 0, { parent: root, rz: 2.6, rx: -3.2 })
  k.box(4.9, 0.16, 0.9, dark, 0, 0.42, 0, { parent: sag })
  k.box(1.05, 0.62, 0.78, body, 1.95, 0.6, 0, { parent: sag })
  k.box(0.08, 0.72, 0.8, k.mat('#2a2c28', { rough: 0.5, metal: 0.4 }), 2.5, 0.55, 0, { parent: sag })
  for (let i = 0; i < 7; i++) k.box(0.02, 0.6, 0.012, k.mat('#8a8a84', { rough: 0.3, metal: 0.7 }), 2.545, 0.6, -0.3 + i * 0.1, { parent: sag })
  for (const s of [-1, 1]) {
    k.box(1.2, 0.05, 0.3, body, 1.75, 0.86, s * 0.7, { parent: sag, rx: s * 8 })
    k.cyl(0.07, 0.08, 0.1, k.mat('#c8c4b8', { rough: 0.2, metal: 0.6 }), 2.5, 1.0, s * 0.5, { parent: sag, rz: -90, seg: 10 })
  }
  k.box(0.9, 0.08, 1.5, body, 0.95, 0.58, 0, { parent: sag })
  k.box(0.08, 0.95, 1.5, body, 0.5, 0.6, 0, { parent: sag })
  k.box(0.4, 0.3, 1.3, k.mat('#3a2e24', { rough: 0.8 }), 0.75, 0.66, 0, { parent: sag })
  rod(k, [1.35, 0.9, 0.2], [1.15, 1.35, 0.2], 0.02, dark, sag, 6)
  for (const [dx, dz] of [
    [1.4, -0.72],
    [1.4, 0.72],
    [0.52, -0.72],
    [0.52, 0.72],
  ] as const)
    k.box(0.05, 1.05, 0.05, dark, dx, 1.2, dz, { parent: sag })
  k.box(1.0, 0.04, 1.56, k.mat('#5a5a4a', { rough: 0.9 }), 0.96, 2.25, 0, { parent: sag })
  k.box(2.7, 0.1, 1.8, wood, -1.25, 0.6, 0, { parent: sag })
  for (const s of [-1, 1]) k.box(2.7, 0.45, 0.05, wood, -1.25, 0.7, s * 0.9, { parent: sag })
  k.box(0.05, 0.45, 1.8, wood, -2.6, 0.7, 0, { parent: sag })
  for (const s of [-1, 1]) board(k, signTex('sb-melstroy', 2.4, 0.42, [{ text: 'МЕЛЬСТРОЙ', size: 0.27, color: '#efe6d0', ls: 0.24 }], { bg: '#3a3e36', worn: 0.5 }), 2.0, 0.34, -1.25, 0.76, s * 0.93, { parent: sag, ry: s > 0 ? 0 : 180, frame: '#2a2420' })
  // «перегруженный»: кирпич штабелем выше бортов, мешки, брусья
  const brick = k.mat('#8a4a34', { rough: 1 })
  for (let i = 0; i < 12; i++) k.box(0.58, 0.18, 0.4, brick, -2.15 + (i % 4) * 0.62, 0.72 + Math.floor(i / 4) * 0.19, -0.42, { parent: sag })
  for (let i = 0; i < 5; i++) k.ball(0.24, k.mat('#cfc6b0', { rough: 1 }), -0.55 - (i % 3) * 0.55, 0.85 + Math.floor(i / 3) * 0.2, 0.4, { parent: sag, scale: [1.3, 0.75, 0.9], seg: 9 })
  for (let i = 0; i < 3; i++) k.box(3.4, 0.12, 0.14, k.mat('#a08a68', { rough: 0.9 }), -1.1, 1.3 + i * 0.13, 0.05 + i * 0.12, { parent: sag, rz: -2 })
  // лопнувшая рессора у заднего ближнего колеса: пакет листов, верхний лист обломан и торчит
  // (в тени кузова: листы светлые, со слабым собственным свечением, изломы — блестят)
  const sp = k.group(-0.55, 0.36, -0.7, { parent: root })
  const leaf = k.mat('#b4b0a4', { rough: 0.32, metal: 0.45, emissive: '#2c2822' })
  const crack = k.mat('#ece6d4', { rough: 0.2, metal: 0.5, emissive: '#6a6252' })
  for (let i = 0; i < 4; i++) k.box(1.0 - i * 0.18, 0.025, 0.07, leaf, 0, -i * 0.028, 0, { parent: sp, rz: i % 2 ? 1.5 : -1.5 })
  for (const x of [-0.12, 0.12]) k.box(0.03, 0.15, 0.1, dark, x, -0.11, 0, { parent: sp })
  k.cyl(0.035, 0.035, 0.08, leaf, 0.5, 0.0, 0, { parent: sp, rx: 90, seg: 10 })
  k.box(0.42, 0.025, 0.07, crack, 0.42, 0.06, -0.05, { parent: sp, rz: 24, ry: 28 })
  k.box(0.38, 0.025, 0.07, crack, -0.45, -0.1, -0.06, { parent: sp, rz: 30, ry: -20 })
  k.bake(root)
  return root
}

/** Дом с лавками: два этажа, внизу две лавки с вывесками и рифлёными шторами; за стеклом — товар. */
function shopHouse(k: Kit, parent: THREE.Object3D): THREE.Mesh[] {
  const g = k.group(SHOP.x0, 0, 0, { parent })
  const H = 0.3 + SHOP.fh * 2
  const skin = k.tex(plaster('#c2b08e', { worn: 0.8, key: 'sb-shop' }), [4, 4], { rough: 0.95 })
  const holes: [number, number, number, number][] = SHOP_OPEN.map((o) => [o.x0 - SHOP.x0, 0.3, o.w, o.h] as [number, number, number, number])
  for (const wx of [0.9, 3.4, 5.9, 8.3]) holes.push([wx, 0.3 + SHOP.fh + 0.85, 0.95, 1.7])
  wall(k, SHOP.w, H, skin, 0, 0, 0, holes, { parent: g, thick: 0.4 })
  k.box(0.4, H, 7.6, skin, 0.2, 0, -4.2, { parent: g })
  k.box(0.4, H, 7.6, skin, SHOP.w - 0.2, 0, -4.2, { parent: g })
  k.box(SHOP.w - 0.8, H - 0.2, 0.05, k.mat('#1f1a16', { rough: 1 }), SHOP.w / 2, 0.1, -3.0, { parent: g })
  const trim = k.mat('#e0d4b8', { rough: 0.9 })
  k.box(SHOP.w + 0.4, 0.2, 0.45, trim, SHOP.w / 2, H - 0.2, 0.1, { parent: g })
  k.box(SHOP.w + 0.06, 0.14, 0.1, trim, SHOP.w / 2, 0.3 + SHOP.fh - 0.07, 0.05, { parent: g })
  const frame = k.mat('#e9e2d0', { rough: 0.8 })
  for (const wx of [0.9, 3.4, 5.9, 8.3]) windowUnit(k, 0.95, 1.7, wx, 0.3 + SHOP.fh + 0.85, -0.1, { parent: g, frame, cols: 2, rows: 3 })
  const tinM = k.texN(roofTin('#4b4d48'), 3, 2, { rough: 0.7, metal: 0.25 })
  roof(k, SHOP.w, 8, 1.8, tinM, 0, H - 0.05, 0, { parent: g, over: 0.45 })
  // лавки: витрина с товаром, вывеска, короб для свёрнутой шторы
  const shutters: THREE.Mesh[] = []
  const sm = k.tex(shutterTex(), [1, 0.5], { rough: 0.55, metal: 0.45 })
  SHOP_OPEN.forEach((o, i) => {
    const lx = o.x0 - SHOP.x0
    k.plane(o.w - 0.1, o.h - 0.1, k.mat('#ffffff', { map: goodsTex(i), rough: 0.8 }), lx + o.w / 2, 0.3 + o.h / 2, -0.32, { parent: g })
    k.plane(o.w - 0.1, o.h - 0.1, k.mat('#3a464a', { rough: 0.1, metal: 0.3, transparent: true, opacity: 0.28 }), lx + o.w / 2, 0.3 + o.h / 2, -0.22, { parent: g })
    k.box(0.06, o.h, 0.08, frame, lx + o.w / 2, 0.3, -0.2, { parent: g })
    k.box(o.w + 0.2, 0.32, 0.3, k.mat('#5a5c58', { rough: 0.5, metal: 0.5 }), lx + o.w / 2, 0.3 + o.h, 0.14, { parent: g })
    board(k, signTex(`sb-shop-${i}`, 4.0, 0.62, [{ text: o.sign, size: 0.32, color: i ? '#efe6d0' : '#c8321f', serif: true, ls: 0.08 }], { bg: i ? '#2a3a3a' : '#e8dcc0', worn: 0.5 }), o.w + 0.1, 0.5, lx + o.w / 2, 0.3 + o.h + 0.92, 0.12, { parent: g, frame: '#2a2018' })
    // штора — плоская рифлёная пелена в проёме; поднимается в короб
    const sh = k.box(o.w - 0.04, o.h, 0.03, sm, 0, 0, 0, { cast: false })
    sh.position.set(SHOP.x0 + lx + o.w / 2, 0.3, 0.02)
    shutters.push(sh)
  })
  k.bake(g)
  return shutters
}

function streetMore(k: Kit): StreetMore {
  const g = k.group()
  // мостовая и тротуар дальше по улице; проулок Кооперативной уходит вглубь
  k.box(28, 0.05, 10, k.texN(cobbleTex(), 14, 5, { rough: 0.9 }), SX + 29, -0.05, SZ + 7, { parent: g, cast: false })
  k.box(28, 0.14, 2.2, k.texN(slabTex(), 14, 1.1, { rough: 0.95 }), SX + 29, 0, SZ + 1.1, { parent: g })
  k.box(28, 0.16, 0.14, k.mat('#8a8274', { rough: 1 }), SX + 29, -0.02, SZ + 2.27, { parent: g })
  const cw = COOP.x1 - COOP.x0
  k.box(cw - 0.1, 0.05, 14, k.texN(cobbleTex(), 3, 7, { rough: 0.9 }), (COOP.x0 + COOP.x1) / 2, -0.045, -7, { parent: g, cast: false })
  // дом с лавками, угловой дом за проулком, дом в глубине проулка
  const shutters = shopHouse(k, g)
  stoneHouse(k, { x0: COOP.x1 + 0.05, w: 9.0, z: 0, floors: 2, fh: 3.3, color: '#b8a682', trim: '#ddd2b6', wins: [0.9, 3.1, 5.3, 7.4], door: { x: 3.0, w: 1.2, h: 2.4 }, key: 'sb-corner', lit: ['evening', 'night'], depth: 8, parent: g })
  stoneHouse(k, { x0: COOP.x0 - 2, w: cw + 4, z: -13, floors: 2, fh: 3.2, color: '#a89a80', trim: '#cfc4ac', wins: [0.8, 3.0, 5.2, 7.4], key: 'sb-deep', depth: 6, parent: g })
  // тротуар вдоль проулка
  for (const sx of [COOP.x0 + 0.55, COOP.x1 - 0.55]) k.box(1.1, 0.12, 12, k.texN(slabTex(), 0.6, 6, { rough: 0.95 }), sx, 0, -6.1, { parent: g })
  plate(k, plateTex('sb-koop', 'КООПЕРАТИВНАЯ УЛ.', 1.1, 0.3), 1.1, 0.3, COOP.x1 + 0.75, 3.2, 0.03, { parent: g })
  // фонарный столб на углу
  const iron = k.mat('#2a2826', { rough: 0.5, metal: 0.5 })
  k.cyl(0.05, 0.08, 3.6, iron, COOP.x0 - 0.4, 0.14, SZ + 1.95, { parent: g, seg: 8 })
  k.cyl(0.2, 0.05, 0.14, iron, COOP.x0 - 0.4, 4.1, SZ + 1.95, { parent: g, seg: 8 })
  k.box(0.26, 0.36, 0.26, k.mat('#d8d0b0', { rough: 0.4 }), COOP.x0 - 0.4, 3.74, SZ + 1.95, { parent: g, cast: false })
  k.bake(g)
  const tr = truck(k, TRUCK[0], TRUCK[1])
  tr.visible = false

  // ── гостиничная линейка «Сорбонна»: долгая скамья спина к спине, подножки, четыре колеса, лошадь ──
  const L = k.group(LINE[0], 0, LINE[1])
  const lb = k.group(0, 0, 0, { parent: L })
  const lw = k.mat('#3a2e24', { rough: 0.7 })
  const iron2 = k.mat('#3a3632', { rough: 0.5, metal: 0.5 })
  k.box(3.3, 0.08, 0.9, lw, 0.15, 0.62, 0, { parent: lb })
  soft(k, 3.0, 0.12, 0.8, 0.04, k.mat('#5a3a2a', { rough: 0.8 }), 0, 0.98, 0, lb)
  k.box(3.0, 0.3, 0.78, lw, 0, 0.7, 0, { parent: lb })
  k.box(2.9, 0.36, 0.05, lw, 0, 1.1, 0, { parent: lb })
  for (const s of [-1, 1]) {
    k.box(2.0, 0.04, 0.24, lw, 0, 0.3, s * 0.72, { parent: lb })
    for (const fx of [-0.8, 0.8]) k.box(0.04, 0.34, 0.04, iron2, fx, 0.3, s * 0.62, { parent: lb })
  }
  // передняя подножка возницы
  k.box(0.26, 0.04, 0.6, lw, -1.78, 0.32, 0, { parent: lb })
  k.box(0.04, 0.32, 0.04, iron2, -1.62, 0.32, 0, { parent: lb })
  // вывеска «Сорбонна» на кронштейнах над задней частью скамьи — к ближнему борту
  const signM = k.mat('#ffffff', {
    map: canvasTex('sb-lineyka-sign', 512, 128, (ctx, w, h, rnd) => {
      ctx.fillStyle = '#e8dcc0'
      ctx.fillRect(0, 0, w, h)
      ctx.strokeStyle = RED
      ctx.lineWidth = 7
      ctx.strokeRect(8, 8, w - 16, h - 16)
      fitText(ctx, '«СОРБОННА»', w / 2, h / 2 + 4, 72, w * 0.84, { font: SERIF, color: RED, weight: 700, ls: 0.06 })
      stains(ctx, w, h, rnd, 10, 0.25, 0.3)
    }),
    rough: 0.8,
  })
  for (const fx of [1.0, 1.7]) k.box(0.05, 0.98, 0.05, iron2, fx, 0.66, 0.42, { parent: lb })
  k.box(1.1, 0.34, 0.04, lw, 1.35, 1.32, 0.42, { parent: lb })
  k.plane(1.02, 0.28, signM, 1.35, 1.49, 0.444, { parent: lb })
  // оглобли и дуга (лошадь — в −X)
  for (const s of [-1, 1]) rod(k, [-1.4, 0.55, s * 0.34], [-4.4, 0.95, s * 0.36], 0.033, k.mat('#4a3a2a', { rough: 0.7 }), lb, 7)
  const duga = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.04, 8, 20, Math.PI), k.mat('#8a2a1e', { rough: 0.6 }))
  duga.rotation.y = Math.PI / 2
  duga.position.set(-3.9, 1.24, 0)
  duga.castShadow = true
  lb.add(duga)
  k.bake(lb)
  const lineWheels: THREE.Group[] = []
  for (const [wx, r] of [
    [-1.25, 0.42],
    [1.25, 0.52],
  ] as const)
    for (const s of [-1, 1]) {
      const w = k.group(wx, r, s * 0.98, { parent: L })
      const rim = new THREE.Mesh(new THREE.TorusGeometry(r, 0.028, 6, 26), lw)
      rim.castShadow = true
      w.add(rim)
      for (let i = 0; i < 6; i++) {
        const spk = new THREE.Mesh(new THREE.BoxGeometry(0.022, r * 2 - 0.04, 0.022), lw)
        spk.rotation.z = (i / 6) * Math.PI
        w.add(spk)
      }
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.12, 10), iron2)
      hub.rotation.x = Math.PI / 2
      w.add(hub)
      lineWheels.push(w)
    }
  const horse = beast(k, CAB_HORSE, -3.4, 0, { parent: L })
  L.visible = false
  const seats: P2[] = [-0.95, -0.25, 0.45].map((dx) => [LINE[0] + dx, LINE[1] + 0.36] as P2)
  return { shutters, truck: tr, lineyka: L, horse, lineWheels, seats, seatY: 1.08 }
}

// ───────────── глава XII: вещи в номере ─────────────

/**
 * Башмак: боковой профиль (носок вперёд, к +Z), выдавленный по ширине и скруглённый фаской; подошва, каблук
 * с круглой резиновой набойкой, тёмный вырез и шнуровка. color — кожа, top — верх (у штиблет — замша апельсинного цвета).
 */
function shoe(k: Kit, color: string, o: { top?: string; heel?: string; gloss?: boolean; worn?: boolean } = {}): THREE.Group {
  const g = new THREE.Group()
  const leather = k.mat(color, { rough: o.gloss ? 0.16 : 0.5, metal: o.gloss ? 0.12 : 0 })
  const W = 0.085
  const side = (pts: P2[], m: THREE.Material, w: number, y = 0, bevel = 0.01) => {
    const mesh = k.extrude(pts, w, m, 0, y, 0, { parent: g, bevel })
    mesh.rotation.y = -Math.PI / 2
    mesh.position.x = -w / 2
    return mesh
  }
  // союзка и задник одним профилем: пятка (z −0.13) — носок (z 0.13)
  side(
    [
      [-0.122, 0.022],
      [0.128, 0.022],
      [0.132, 0.04],
      [0.11, 0.058],
      [0.06, 0.072],
      [0.02, 0.08],
      [-0.03, 0.084],
      [-0.06, 0.1],
      [-0.115, 0.104],
      [-0.128, 0.07],
    ],
    leather,
    W,
  )
  if (o.top) {
    // замшевый верх штиблет — накладкой выше союзки
    side(
      [
        [-0.124, 0.07],
        [-0.03, 0.074],
        [-0.06, 0.112],
        [-0.118, 0.116],
      ],
      k.mat(o.top, { rough: 0.95 }),
      W + 0.006,
      0,
      0.006,
    )
  }
  // подошва и каблук с круглой резиновой набойкой
  const sole = k.mat('#1a1612', { rough: 0.7 })
  k.box(W + 0.01, 0.012, 0.255, sole, 0, 0.004, 0.005, { parent: g })
  k.box(W - 0.005, 0.03, 0.05, sole, 0, -0.012, -0.1, { parent: g })
  k.cyl(0.028, 0.028, 0.012, k.mat(o.heel ?? '#2a2826', { rough: 0.85 }), 0, -0.022, -0.1, { parent: g, seg: 14 })
  // вырез для ноги и шнуровка
  k.ball(0.03, k.mat('#1a120e', { rough: 0.9 }), 0, 0.098, -0.07, { parent: g, scale: [1, 0.2, 1.3], seg: 10, cast: false })
  const lace = k.mat('#e8dcc4', { rough: 0.9 })
  for (let i = 0; i < 3; i++) k.box(0.05, 0.004, 0.005, lace, 0, 0.084 - i * 0.004, -0.025 + i * 0.018, { parent: g, cast: false })
  if (o.worn) {
    // «повреждения в штиблетах»: отставшая подошва у носка и стёртый носок
    k.box(W + 0.008, 0.01, 0.07, sole, 0, -0.008, 0.11, { parent: g, rx: 16 })
    k.ball(0.02, k.mat('#c8b8a0', { rough: 1 }), 0.03, 0.05, 0.11, { parent: g, scale: [1, 0.5, 1], seg: 6, cast: false })
  }
  return g
}

interface Props12 {
  basin: THREE.Group
  pince: THREE.Group
  receipt: THREE.Mesh
  orders: THREE.Group[]
  noodles: THREE.Group
  shoes: THREE.Group
  mount: THREE.Group
  speck: THREE.Mesh
}

function roomProps(k: Kit): Props12 {
  // табурет с эмалированным тазом, кувшин на полу — у правой стены
  const basin = k.group(BASIN[0], 0, BASIN[1])
  const wood = k.mat('#6a4a30', { rough: 0.6 })
  k.box(0.42, 0.04, 0.42, wood, 0, 0.46, 0, { parent: basin })
  for (const [lx, lz] of [
    [-0.17, -0.17],
    [0.17, -0.17],
    [-0.17, 0.17],
    [0.17, 0.17],
  ] as const)
    k.box(0.035, 0.46, 0.035, wood, lx, 0, lz, { parent: basin })
  const enamel = k.mat('#e8e4da', { rough: 0.3 })
  k.lathe(
    [
      [0.001, 0],
      [0.12, 0],
      [0.2, 0.09],
      [0.215, 0.1],
      [0.205, 0.105],
      [0.001, 0.02],
    ],
    enamel,
    0,
    0.5,
    0,
    { parent: basin },
  )
  k.cyl(0.19, 0.19, 0.004, k.mat('#a8c0c8', { rough: 0.05, metal: 0.3, transparent: true, opacity: 0.6 }), 0, 0.57, 0, { parent: basin, seg: 20 })
  k.lathe(
    [
      [0.001, 0],
      [0.08, 0],
      [0.1, 0.12],
      [0.07, 0.25],
      [0.05, 0.3],
      [0.07, 0.33],
      [0.001, 0.33],
    ],
    enamel,
    -0.05,
    0,
    0.38,
    { parent: basin },
  )
  k.bake(basin)
  // пенсне на ночном столике (пока Ипполит Матвеевич умывается)
  const pince = k.group(NIGHT[0] - 0.08, 0.69, NIGHT[2] + 0.06)
  const gold = k.mat('#d7a03a', { rough: 0.3, metal: 0.85 })
  for (const s of [-1, 1]) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.014, 0.0016, 5, 18), gold)
    ring.rotation.x = Math.PI / 2
    ring.position.set(s * 0.02, 0.002, 0)
    pince.add(ring)
  }
  pince.visible = false
  // расписка Коробейникова — у того, кто её держит (ставит сцена)
  const receipt = k.plane(0.19, 0.13, k.mat('#ffffff', {
    map: canvasTex('sb-receipt', 256, 176, (ctx, w, h, rnd) => {
      ctx.fillStyle = '#ece4cc'
      ctx.fillRect(0, 0, w, h)
      ctx.strokeStyle = 'rgba(40,36,60,0.75)'
      ctx.lineWidth = 2
      for (let i = 0; i < 6; i++) {
        ctx.beginPath()
        let x = 18
        ctx.moveTo(x, 30 + i * 22)
        while (x < w - 20 - (i === 5 ? 120 : 0)) {
          x += 6 + rnd() * 6
          ctx.lineTo(x, 30 + i * 22 + Math.sin(x * 0.4) * 3)
        }
        ctx.stroke()
      }
      ctx.font = 'italic 700 26px Georgia, serif'
      ctx.fillStyle = 'rgba(40,36,60,0.85)'
      ctx.fillText('70 р.', w - 92, h - 22)
      stains(ctx, w, h, rnd, 4, 0.18, 0.3)
    }),
    rough: 0.9,
    side: THREE.DoubleSide,
  }), 0, 0, 0)
  receipt.visible = false
  // зелёные корешки ордеров: пять, четыре, три, два — веером
  const green = k.mat('#ffffff', {
    map: canvasTex('sb-order', 128, 192, (ctx, w, h, rnd) => {
      ctx.fillStyle = '#9ab48a'
      ctx.fillRect(0, 0, w, h)
      ctx.strokeStyle = 'rgba(30,40,24,0.6)'
      ctx.lineWidth = 2
      ctx.strokeRect(6, 6, w - 12, h - 12)
      ctx.fillStyle = 'rgba(30,40,24,0.7)'
      ctx.font = '700 14px Georgia, serif'
      ctx.fillText('ОРДЕР №', 16, 30)
      for (let i = 0; i < 8; i++) ctx.fillRect(14, 48 + i * 16, (w - 30) * (0.5 + rnd() * 0.5), 2)
      ctx.strokeStyle = 'rgba(40,36,60,0.8)'
      ctx.beginPath()
      ctx.moveTo(20, h - 26)
      ctx.bezierCurveTo(40, h - 44, 60, h - 10, 100, h - 30)
      ctx.stroke()
      stains(ctx, w, h, rnd, 5, 0.2, 0.3)
    }),
    rough: 0.9,
    side: THREE.DoubleSide,
  })
  const orders: THREE.Group[] = []
  for (let i = 0; i < 5; i++) {
    const og = k.group()
    k.plane(0.12, 0.18, green, 0, 0, 0, { parent: og })
    og.visible = false
    orders.push(og)
  }
  // «разрывая ордер в лапшу»: полоски бумаги на полу у кровати Остапа
  const noodles = k.group(BEDS[0] + 0.55, 0.012, -1.7)
  for (let i = 0; i < 26; i++) {
    const a = k.rnd() * Math.PI * 2
    const r = k.rnd() * 0.35
    k.box(0.12 + k.rnd() * 0.06, 0.003, 0.012, i % 3 ? green : k.mat('#efe8d0', { rough: 1 }), Math.cos(a) * r, (i % 4) * 0.002, Math.sin(a) * r, { parent: noodles, ry: k.rnd() * 180, cast: false })
  }
  noodles.visible = false
  // малиновые башмаки на ночном столике: глянцевые, с круглыми резиновыми набойками
  const shoes = k.group(NIGHT[0], 0.68, NIGHT[2] + 0.02)
  for (const s of [-1, 1]) {
    const sh = shoe(k, '#a8243a', { gloss: true, heel: '#2a2826' })
    sh.position.set(0.02, 0.03, s * 0.065)
    sh.rotation.y = 1.45 + s * 0.08
    sh.scale.setScalar(0.95)
    shoes.add(sh)
  }
  shoes.visible = false
  // «сияние брильянтовой горы» и тридцатирублёвая пылинка
  const mount = k.group(...DREAM_AT)
  const gem = new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: new THREE.Color('#fff2f0'), emissiveIntensity: 1.1, roughness: 0.05, metalness: 0.4 })
  const oct = new THREE.OctahedronGeometry(0.035, 0)
  for (let i = 0; i < 70; i++) {
    const lay = Math.floor(Math.sqrt(i))
    const a = i * 2.4
    const r = 0.36 - lay * 0.045 + k.rnd() * 0.03
    const m = new THREE.Mesh(oct, gem)
    m.position.set(Math.cos(a) * r * (1 - lay / 9), -0.22 + lay * 0.06, Math.sin(a) * r * 0.5 * (1 - lay / 9))
    m.rotation.set(k.rnd() * 3, k.rnd() * 3, 0)
    mount.add(m)
  }
  const speck = new THREE.Mesh(new THREE.PlaneGeometry(0.05, 0.025), new THREE.MeshBasicMaterial({ color: '#8a7a50', transparent: true, opacity: 1, side: THREE.DoubleSide }))
  speck.position.set(0.18, 0.2, 0.12)
  mount.add(speck)
  mount.visible = false
  return { basin, pince, receipt, orders, noodles, shoes, mount, speck }
}

// ───────────── люди ─────────────

const STAND: Pose = { legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], sit: false, lean: 0, twist: 0, bow: 0 }

/**
 * Вид на героя, которого не заслонят стены: камера ставится по повороту куклы, но так, чтобы оставаться
 * внутри того отсека, где кукла стоит (номер справа, номер слева, коридор); во дворе и на улице стен нет.
 */
const aimP = new THREE.Vector3()
/** Сглаженное место головы для каждого вида: камера (liveViews) идёт за куклой без дрожи шага. */
const aimS = new WeakMap<View3D, THREE.Vector3>()
function aim(view: View3D, d: Doll, o: { w?: number; h?: number; down?: number; yawMax?: number } = {}, snap = true, dt = 0): void {
  if (!d.root.visible) return
  d.head.getWorldPosition(aimP)
  let sm = aimS.get(view)
  if (!sm) aimS.set(view, (sm = aimP.clone()))
  if (snap) sm.copy(aimP)
  else sm.lerp(aimP, Math.min(1, dt * 5))
  aimP.copy(sm)
  const w = o.w ?? 1.35
  const h = o.h ?? 1.0
  view.at = [aimP.x, aimP.y - (o.down ?? 0.1), aimP.z]
  view.w = w
  view.h = h
  let a = d.v.turn ?? 0
  while (a > 180) a -= 360
  while (a < -180) a += 360
  const m = o.yawMax ?? 40
  const want = clamp(a * 0.55, -m, m)
  const tan = Math.tan(15 * D2R)
  const dist = Math.max(h / 2 / tan, w / 2 / (tan * 1.12))
  let lo = -1e9
  let hi = 1e9
  if (aimP.z > ZE && aimP.z < ZF + 0.3 && Math.abs(aimP.x) < RX1 + 0.2) {
    if (aimP.x > RX0) [lo, hi] = [RX0 + 0.14, RX1 - 0.14]
    else if (aimP.x < -RX0) [lo, hi] = [-RX1 + 0.14, -RX0 - 0.14]
    else [lo, hi] = [-CX + 0.12, CX - 0.12]
  }
  const camX = clamp(aimP.x + Math.sin(want * D2R) * dist, lo, hi)
  view.yaw = Math.asin(clamp((camX - aimP.x) / dist, -1, 1)) / D2R
  view.pitch = 6
}

const SHIRT12 = ['lie', 'receipt', 'bed', 'out', 'tease', 'shout', 'back', 'rush', 'keyhole', 'dodge', 'tug', 'won', 'trophy', 'sing', 'carve', 'return', 'orders', 'tear']
const LACES = ['out', 'tease', 'shout', 'back', 'rush', 'keyhole', 'dodge', 'tug', 'won', 'trophy', 'return']
const DANDY12 = ['dandy', 'heels', 'orate', 'tell', 'polish', 'tush']
const SOCKS12 = ['stroke', 'dream', 'sleep']
/** Замочная скважина двери № 13 со стороны коридора. */
const KEYHOLE: V3 = [-CX - TI / 2 + 0.031, 0.88, DOOR.z1 - 0.1]

function people(k: Kit, F: Floor, P: Props12, Y: Yard, S: StreetMore, views: Record<string, View3D>): void {
  const plain = doll(k, OSTAP, 0, 0, STAND)
  const shirt = doll(k, OSTAP_SHIRT, 0, 0, STAND)
  const vest = doll(k, OSTAP_VEST, 0, 0, STAND)
  const dandy = doll(k, OSTAP_DANDY, 0, 0, STAND)
  const socks = doll(k, OSTAP_SOCKS, 0, 0, STAND)
  const ipp = doll(k, IPPOLIT_BALD, 0, 0, STAND)
  const kor = doll(k, KORIDOR, 0, 0, STAND)
  const maid = doll(k, GORNICHNAYA, 0, 0, STAND)
  const uprav = doll(k, UPRAV, 0, 0, STAND)
  const fyo = doll(k, FYODOR_SHIRT, 0, 0, STAND)
  const OST = [plain, shirt, vest, dandy, socks]
  for (const d of [...OST, ipp, kor, maid, uprav, fyo]) d.root.visible = false
  for (const d of OST) k.talker('ostap', d)
  k.talker('ipp', ipp)
  k.talker('koridor', kor)
  k.talker('fyodor', fyo)
  let ostap: Doll = plain
  trackView(k, views.koridor, () => (kor.root.visible ? kor : null), { yawMax: 45 })

  // гарусный жилет поверх рубахи «ковбой» — накладкой на корпус куклы без пиджака
  {
    const R = 0.19
    const gap = 0.55
    const m = new THREE.Mesh(new THREE.CylinderGeometry(R, R * 1.03, 0.44, 24, 1, true, gap / 2, Math.PI * 2 - gap), k.mat('#3b7bd4', { rough: 0.9, side: THREE.DoubleSide }))
    m.scale.set(1, 1, 0.82)
    m.position.set(0, 0.155, 0)
    m.castShadow = true
    shirt.torso.add(m)
    for (let i = 0; i < 4; i++) k.ball(0.009, k.mat('#1c1a18', { rough: 0.4 }), 0.04, 0.03 + i * 0.075, R * 0.82 - 0.002, { parent: shirt.torso, cast: false })
  }
  // пиджак в руке
  const jacket = inHand(k, shirt, 'R', 0, -0.05, 0.02)
  {
    const green = k.mat('#4d6a3a', { rough: 0.95, side: THREE.DoubleSide })
    k.box(0.05, 0.04, 0.3, green, 0, -0.03, 0, { parent: jacket })
    drape(k, 0.32, 0.48, 2, 0.025, green, 0, -0.04, 0, { parent: jacket, ry: 90 })
    for (const s of [-1, 1]) k.cyl(0.036, 0.032, 0.36, green, 0.015, -0.42, s * 0.15, { parent: jacket, seg: 8 })
  }
  jacket.visible = false
  // гл. XII: шнурки ботинок волочатся по ковру — «наступая на шнурки от своих ботинок»
  const laces = k.group(0, 0, 0, { parent: shirt.root })
  {
    const laceM = k.mat('#2a1e14', { rough: 0.8 })
    for (const s of [-1, 1])
      k.tube(
        [
          [s * 0.06, 0.05, 0.12],
          [s * 0.1, 0.012, 0.19],
          [s * 0.17, 0.007, 0.25],
          [s * 0.25, 0.007, 0.27],
        ],
        0.006,
        laceM,
        { parent: laces, seg: 14, cast: false },
      )
  }
  laces.visible = false
  // старый штиблет в руке лежащего Остапа: лаковый, с замшевым верхом апельсинного цвета, подошва отстала
  const oldShoe = inHand(k, shirt, 'R', 0, -0.09, 0.06, [0, 90, 0])
  const os1 = shoe(k, '#1a1612', { top: '#d27a2a', gloss: true, worn: true })
  os1.scale.setScalar(1.35)
  oldShoe.add(os1)
  oldShoe.visible = false
  // расписка, ордера, карандаш, перочинный ножик — в руках
  const rcO = inHand(k, shirt, 'R', 0.0, -0.09, 0.06, [0, 0, 90])
  const rcI = inHand(k, ipp, 'R', 0.0, -0.09, 0.06, [0, 0, 90])
  const fanO = inHand(k, shirt, 'L', 0.0, -0.08, 0.06)
  const fanI = inHand(k, ipp, 'R', 0.0, -0.08, 0.06)
  P.orders.forEach((og, i) => {
    fanO.add(og)
    og.position.set(0, 0.02, 0.01 * i)
    og.rotation.set(0, 0, (i - 2) * 0.22)
  })
  const pencil = k.group()
  {
    const red = k.mat('#b8281e', { rough: 0.5 })
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.0062, 0.0062, 0.16, 6), red)
    body.rotation.z = Math.PI / 2
    body.castShadow = true
    pencil.add(body)
    const wood = new THREE.Mesh(new THREE.ConeGeometry(0.0062, 0.022, 6), k.mat('#d8b888', { rough: 0.7 }))
    wood.rotation.z = -Math.PI / 2
    wood.position.x = 0.091
    pencil.add(wood)
    const lead = new THREE.Mesh(new THREE.ConeGeometry(0.0022, 0.008, 6), k.mat('#1a1a1c', { rough: 0.4 }))
    lead.rotation.z = -Math.PI / 2
    lead.position.x = 0.104
    pencil.add(lead)
    // «вырезал перочинным ножиком оскорбительное слово» — светлые зарубки на ребре
    for (let i = 0; i < 6; i++) k.box(0.006, 0.002, 0.002, k.mat('#e0c8a0', { rough: 0.8 }), -0.04 + i * 0.011, 0.0058, 0, { parent: pencil, cast: false })
  }
  pencil.visible = false
  const penO = inHand(k, shirt, 'R', 0, -0.07, 0.03, [0, 0, 90])
  const knife = inHand(k, shirt, 'L', 0, -0.07, 0.04)
  k.box(0.07, 0.014, 0.012, k.mat('#5a3a2a', { rough: 0.6 }), 0, 0, 0, { parent: knife })
  k.box(0.05, 0.004, 0.01, k.mat('#c8c8c4', { rough: 0.2, metal: 0.8 }), 0.055, 0, 0, { parent: knife, cast: false })
  knife.visible = false
  // рубль двадцать (гл. XI) и тридцать пять рублей (гл. XII) — в руке Ипполита Матвеевича
  const money = inHand(k, ipp, 'R', 0, -0.07, 0.04, [0, 0, 80])
  k.plane(0.13, 0.065, k.mat('#c8b07a', { rough: 0.9, side: THREE.DoubleSide }), 0, 0, 0, { parent: money })
  k.plane(0.13, 0.065, k.mat('#a8b890', { rough: 0.9, side: THREE.DoubleSide }), 0.012, 0.01, 0.004, { parent: money, rz: 12 })
  money.visible = false
  // полотенце — Ипполит Матвеевич «вынырнул из полотенца»
  const towel = k.group(0, 0.32, 0.17, { parent: ipp.torso })
  drape(k, 0.38, 0.52, 3, 0.02, k.mat('#ece6d6', { rough: 1, side: THREE.DoubleSide }), 0, 0, 0, { parent: towel })
  towel.visible = false
  // пенсне Ипполита Матвеевича: на лице или на ночном столике
  const pinceFace = ipp.head.children.find((c) => c instanceof THREE.Group && c.children.some((m) => m instanceof THREE.Mesh && m.geometry instanceof THREE.TorusGeometry)) ?? null
  // бельё у горничной, ключи у управляющего, полотенце на руке коридорного; тючок грязного белья (двор)
  const linen = inHand(k, maid, 'L', 0.06, -0.04, 0.1)
  soft(k, 0.36, 0.16, 0.26, 0.05, k.mat('#ece6d6', { rough: 1 }), 0, 0, 0, linen)
  const keys = inHand(k, uprav, 'R', 0, -0.06, 0.03)
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.04, 0.005, 5, 14), k.mat('#b8963a', { metal: 0.8, rough: 0.3 }))
  keys.add(ring)
  for (let i = 0; i < 4; i++) k.box(0.012, 0.08, 0.004, k.mat('#9a8a5a', { metal: 0.8, rough: 0.35 }), Math.sin(i) * 0.03, -0.07, 0, { parent: keys, rz: (i - 1.5) * 18, cast: false })
  const towelK = inHand(k, kor, 'L', 0, -0.02, 0.02)
  k.box(0.05, 0.3, 0.16, k.mat('#ece6d6', { rough: 1 }), 0, -0.2, 0, { parent: towelK, cast: false })
  const bundle = k.group(0, 0.16, 0.19, { parent: kor.torso })
  k.ball(0.17, k.mat('#a8a294', { rough: 1 }), 0, 0, 0, { parent: bundle, scale: [1.15, 0.72, 0.8], seg: 10 })
  k.ball(0.06, k.mat('#a8a294', { rough: 1 }), 0.1, 0.1, 0.04, { parent: bundle, seg: 8 })
  k.ball(0.05, k.mat('#8a8478', { rough: 1 }), -0.12, 0.07, 0.06, { parent: bundle, seg: 8 })
  bundle.visible = false
  // кисточка на шнурке отца Федора: «подпоясанной потертым черным шнурком с пышной кисточкой»
  {
    const cord = k.mat('#141210', { rough: 0.8 })
    const tg = k.group(0.11, 0.02, 0.07, { parent: fyo.torso })
    k.cyl(0.004, 0.004, 0.16, cord, 0, -0.16, 0, { parent: tg, seg: 4, cast: false })
    k.ball(0.022, cord, 0, -0.17, 0, { parent: tg, scale: [1, 1.5, 1], seg: 8 })
    k.cyl(0.03, 0.012, 0.07, cord, 0, -0.26, 0, { parent: tg, seg: 8 })
  }

  // держатели лежачих кукол: правая кровать — Ипполит Матвеевич, левая — Остап; ноги — у изножья
  const LIE_Y = BED_Y - 0.02 + MAT_H + 0.12
  const lie = k.group(BEDS[1] + 0.02, LIE_Y, FOOT_Z - 0.02, { rx: -90 })
  const lieO = k.group(BEDS[0] - 0.02, LIE_Y, FOOT_Z - 0.02, { rx: -90 })
  // одеяло поверх лежащих — по пояс (у Остапа в постели обуви нет: штиблеты у него в руках)
  const coverO = k.group(BEDS[0], BED_Y - 0.02 + MAT_H - 0.02, FOOT_Z - 0.46)
  soft(k, BED_W + 0.04, 0.36, 1.12, 0.12, k.mat('#ffffff', { map: blanketTex('grey', '#6e6a62'), rough: 1 }), 0, 0, 0, coverO)
  coverO.visible = false
  const coverI = k.group(BEDS[1], BED_Y - 0.02 + MAT_H - 0.02, FOOT_Z - 0.46)
  soft(k, BED_W + 0.04, 0.36, 1.12, 0.12, k.mat('#ffffff', { map: blanketTex('brown', '#6a5a4a'), rough: 1 }), 0, 0, 0, coverI)
  coverI.visible = false
  let curTime = ''
  const covers = () => {
    coverO.visible = lyingO
    coverI.visible = lying && (is === 'elbow' || (is === 'bed' && curTime === 'dawn'))
  }
  k.timed.push((time) => {
    curTime = time
    covers()
  })

  const cueO = new Cue()
  const cueI = new Cue()
  const cueK = new Cue()
  const cueS = new Cue()
  const cueF = new Cue()
  let os = ''
  let is = ''
  let ks = ''
  let ss = ''
  let fs = ''
  let lying = false
  let lyingO = false
  let doorTo = 0
  let doorLTo = 0
  let clock = 0
  /** Где карандаш: в скважине, в руках, тянут… (ставят флаги и Остап, дойдя до двери). */
  let pencilAt = ''
  const toBed = () => {
    if (lying) return
    lying = true
    lie.add(ipp.root)
    ipp.root.position.set(0, 0, 0)
    ipp.v.turn = 0
  }
  const toFloor = () => {
    if (!lying) return
    lying = false
    k.root.add(ipp.root)
    ipp.root.position.y = 0
  }
  const toBedO = (d: Doll) => {
    lyingO = true
    lieO.add(d.root)
    d.root.position.set(0, 0, 0)
    d.v.turn = 0
  }
  const toFloorO = () => {
    if (!lyingO) return
    lyingO = false
    for (const d of OST)
      if (d.root.parent === lieO) {
        k.root.add(d.root)
        d.root.position.y = 0
      }
  }
  /** Ходить взад-вперёд по точкам, пока жива затея. */
  const loop = (d: Doll, cue: Cue, id: number, pts: [number, number][], speed: number, pause: number, from = 1) => {
    const step = async (j: number): Promise<void> => {
      if (!cue.live(id)) return
      const [x, z] = pts[j % pts.length]
      await d.walkTo(x, z, speed)
      if (!cue.live(id)) return
      await d.wait(pause)
      return step(j + 1)
    }
    void step(from)
  }
  /** Пройти по точкам и встать с поворотом turn (если затея ещё жива). */
  const path = async (d: Doll, cue: Cue, id: number, pts: [number, number][], speed: number, turn?: number): Promise<boolean> => {
    for (const [x, z] of pts) {
      if (!cue.live(id)) return false
      await d.walkTo(x, z, speed)
    }
    if (!cue.live(id)) return false
    if (turn !== undefined) d.v.turn = turn
    return true
  }
  const sitBed = (d: Doll, x: number, z: number, turn: number, extra: Pose = {}) =>
    d.place(x, z, turn).set({ sit: true, seat: BED_Y + MAT_H - 0.02, bow: 6, armL: ARMS.lap, armR: ARMS.lap, head: [0, 10, 0], ...extra })
  const sinkTo = (d: Doll, y: number) => (d.root.position.y = y)

  const enterO = (s: string) => {
    const id = cueO.next()
    const d = ostap
    toFloorO()
    sinkTo(d, 0)
    switch (s) {
      case 'street':
        d.place(SX + 0.2, SZ + 2.9, -170).set({ ...STAND, armL: ARMS.down, armR: [30, -10, 40, 0], head: [0, -8, 0] })
        break
      case 'corridor':
        d.place(0.38, -8.6, 180).set({ ...STAND })
        void d.walkTo(0.38, -2.0, 1.0)
        break
      case 'seven':
        // «недоволен их меблировкой»: руки за спиной, голова покачивается
        d.place(-2.75, -1.25, turnTo(-2.75, -1.25, -3.6, -0.1)).set({ ...STAND, armL: ARMS.back, armR: ARMS.back, head: [0, 10, 0] })
        break
      case 'five':
        // «возмущал запах»: зажал нос
        d.place(-2.6, -1.0, turnTo(-2.6, -1.0, -3.0, -0.4)).set({ ...STAND, bow: -4, armR: [70, -30, 150, -40], armL: ARMS.back, head: [0, -8, 0] })
        break
      case 'three':
        // перед пейзажем над кроватью: руки скрещены
        d.place(-2.4, -1.2, turnTo(-2.4, -1.2, LBED, ZR)).set({ ...STAND, armL: ARMS.crossed, armR: ARMS.crossedB, head: [0, -10, 0] })
        break
      case 'room':
        d.place(3.0, -0.75, 180).set({ ...STAND, armL: ARMS.back, armR: [40, 10, 30, 0], head: [0, -8, 0] })
        break
      case 'ask':
        d.place(2.6, -0.5, turnTo(2.6, -0.5, RX0, -0.85)).set({ ...STAND, armR: [50, -10, 60, -20], armL: ARMS.back, head: [0, 0, 0] })
        break
      case 'dress':
        // «облачился в гарусный жилет»: одёргивает полы
        d.place(2.95, -1.0, -35).set({ ...STAND, armL: [36, -20, 70, -40], armR: [38, -24, 70, -40], head: [0, 20, 0] })
        break
      case 'beat':
        // «выбил о спинку кровати пиджак»: изножье левой кровати — слева от него
        d.place(2.9, -1.2, -60).set({ ...STAND, bow: 6, armL: ARMS.down, head: [0, 10, 0] })
        break
      case 'money':
        d.place(3.0, -0.7, turnTo(3.0, -0.7, BEDS[1], -1.1)).set({ ...STAND, armR: [60, -6, 30, -10], armL: ARMS.back, head: [0, 4, 0] })
        break
      case 'leave':
        d.place(2.6, -0.7, -100).set({ ...STAND })
        void d
          .walkTo(RX0 + 0.25, -0.85, 1.1)
          .then(() => (cueO.live(id) ? d.walkTo(0.1, -0.8, 1.1) : undefined))
          .then(() => (cueO.live(id) ? d.walkTo(0.1, ZF + 0.8, 1.1) : undefined))
        break
      case 'door13':
        d.place(-0.5, -0.5, -90).set({ ...STAND, bow: 26, armR: [40, -10, 90, -30], armL: [30, 10, 40, 0], head: [0, 16, 0] })
        break
      case 'bed':
        sitBed(d, BEDS[0] + 0.32, -2.4, 90, { bow: 8, head: [0, 14, 0] })
        break
      // ── гл. XII ──
      case 'lie':
        // «лежал в постели, рассматривая повреждения в штиблетах»
        toBedO(d)
        d.set({ ...STAND, armR: [74, 18, 96, 0], armL: [8, 6, 16, 0], head: [0, -20, 0] })
        break
      case 'receipt':
        sitBed(d, BEDS[0] + 0.32, -2.4, 90, { armR: [72, -8, 28, -10], armL: ARMS.lap, head: [0, 4, 0] })
        break
      case 'out':
        d.place(0.72, -0.85, -150).set({ ...STAND, armL: ARMS.down, armR: ARMS.down })
        void path(d, cueO, id, [[0.32, -2.55]], 0.6, -62)
        break
      case 'tease':
        d.place(0.32, -2.6, -62).set({ ...STAND, bow: 8, armR: [44, -24, 74, -40], armL: ARMS.back, head: [0, 6, 0] })
        break
      case 'shout':
        d.place(0.32, -2.6, turnTo(0.32, -2.6, -0.6, -0.9)).set({ ...STAND, bow: -4, armR: [104, 12, 128, -40], armL: ARMS.down, head: [0, -8, 0] })
        break
      case 'back':
        d.set({ ...STAND, armL: ARMS.back, armR: ARMS.back, head: [0, -6, 0] })
        void path(d, cueO, id, [[0.25, -6.0]], 0.5, 180)
        break
      case 'rush':
        d.set({ ...STAND, bow: 10, armL: ARMS.down, armR: [40, -10, 40, 0] })
        void path(d, cueO, id, [[0.0, -1.2], [-0.5, -0.52]], 2.4, -90)
        break
      case 'keyhole':
        // присел к скважине (кегля «садится» — уходит в пол), ладонь — трубой у рта
        d.place(-0.52, -0.74, -78).set({ ...STAND, bow: 22, armR: [112, 4, 128, -50], armL: [30, 10, 40, 0], head: [0, 6, 0] })
        sinkTo(d, -0.46)
        break
      case 'dodge':
        d.place(-0.3, -0.72, -82).set({ ...STAND, bow: -10, armR: [62, -4, 16, 0], armL: [20, 10, 30, 0], head: [0, 10, 0] })
        sinkTo(d, -0.2)
        break
      case 'tug':
        d.place(-0.38, -0.68, -84).set({ ...STAND, bow: -14, armR: [58, -8, 22, 0], armL: [58, 8, 22, 0], head: [0, 12, 0] })
        sinkTo(d, -0.16)
        break
      case 'won':
        d.place(-0.1, -0.5, -90).set({ ...STAND, bow: -6, armR: [118, 10, 30, 0], armL: ARMS.down, head: [0, -10, 0] })
        break
      case 'trophy':
        d.place(-0.1, -0.5, 90).set({ ...STAND, armR: [100, 10, 40, 0], armL: ARMS.down })
        void path(d, cueO, id, [[0.7, -0.85], [2.6, -1.1]], 1.1, -10)
        break
      case 'sing':
        d.place(2.6, -1.0, -14).set({ ...STAND, bow: -6, armR: [150, 22, 30, 0], armL: [60, 30, 60, -20], head: [0, -14, 0] })
        break
      case 'carve':
        sitBed(d, BEDS[0] + 0.32, -2.1, 90, { bow: 14, armL: [52, -14, 84, -40], armR: [56, 12, 74, -30], head: [0, 24, 0] })
        break
      case 'return':
        d.place(2.4, -1.15, -100).set({ ...STAND, armR: [50, -10, 40, 0], armL: ARMS.down })
        void path(d, cueO, id, [[0.9, -0.85], [-0.42, -0.55]], 1.8, -90).then((ok) => {
          if (!ok) return
          pencilAt = 'back'
          return path(d, cueO, id, [[0.9, -0.85], [2.6, -1.2]], 1.8, -20)
        })
        break
      case 'orders':
        sitBed(d, BEDS[0] + 0.32, -2.3, 90, { armL: [54, -12, 70, -30], armR: [40, -8, 50, -20], head: [0, 22, 0] })
        break
      case 'tear':
        sitBed(d, BEDS[0] + 0.32, -2.3, 90, { armL: [64, 24, 50, -20], armR: [64, -24, 50, -20], head: [0, 12, 0] })
        break
      case 'kick':
        // в пиджаке — уходит; у двери № 13 пинает её ногой
        d.place(2.6, -1.0, -100).set({ ...STAND })
        void path(d, cueO, id, [[0.8, -0.88], [-0.32, -0.88]], 1.4, -90).then(async (ok) => {
          if (!ok) return
          await d.pose({ bow: -12, lean: -8 }, 0.18)
          await d.pose({ bow: 0, lean: 0 }, 0.3)
          if (cueO.live(id)) await path(d, cueO, id, [[0.15, -0.2], [0.15, ZF + 0.8]], 1.2)
        })
        break
      case 'dandy':
        // «Остап сиял»: руки в боки, грудь колесом
        d.place(3.0, -0.55, 8).set({ ...STAND, bow: -4, armL: [24, 40, 96, -40], armR: [24, 40, 96, -40], head: [0, -8, 0] })
        break
      case 'heels':
        // «с любовью осмотрел задники новых штиблет»
        d.place(3.0, -0.55, 8).set({ ...STAND, bow: 16, twist: 28, armL: [20, 30, 80, -30], armR: ARMS.back, head: [34, 34, 0] })
        break
      case 'orate':
        d.place(2.85, -0.75, 30).set({ ...STAND, armR: [122, 18, 40, 0], armL: [40, 20, 60, -20], head: [0, -10, 0] })
        break
      case 'tell':
        sitBed(d, BEDS[0] + 0.32, -1.95, 90, { armR: [62, -10, 54, -20], armL: ARMS.lap, head: [0, 2, 0] })
        break
      case 'polish':
        // «почистил рукавом пиджака свои малиновые башмаки»
        // в профиль к зрителю: сверху на кепку не смотрим
        d.place(2.9, -0.6, -72).set({ ...STAND, bow: 58, armR: [26, -16, 10, 0], armL: [30, 16, 40, 0], head: [0, 20, 0] })
        break
      case 'tush':
        d.place(2.85, -0.65, 0).set({ ...STAND, bow: -8, armL: [112, 12, 132, -40], armR: [112, -12, 132, -40], head: [0, -16, 0] })
        void d.wait(1.6).then(() => (cueO.live(id) ? path(d, cueO, id, [[RX0 + 0.25, -0.85], [0.1, -0.8], [0.1, ZF + 0.8]], 1.3) : undefined))
        break
      case 'stroke':
        // «поставил малиновую обувь на ночной столик и стал поглаживать глянцевитую кожу»
        sitBed(d, BEDS[0] + 0.36, -2.95, 90, { bow: 10, armR: [64, -22, 34, -10], armL: ARMS.lap, head: [0, 18, 0] })
        break
      case 'dream':
        sitBed(d, BEDS[0] + 0.36, -2.6, 70, { bow: -10, armL: [150, 30, 130, -60], armR: [150, -30, 130, -60], head: [0, -14, 0] })
        break
      case 'sleep':
        toBedO(d)
        d.set({ ...STAND, armL: [2, 6, 8, 0], armR: [2, 6, 8, 0], head: [0, -4, 0] })
        break
    }
  }
  const enterI = (s: string, prev: string) => {
    if (s === 'fall' || s === 'toss' || s === 'bed' || s === 'elbow') {
      cueI.next()
      toBed()
      // лежит навзничь: руки вдоль тела, а валясь на постель — закинуты за голову; «оперся на локоть» — корпус приподнят
      if (s === 'elbow') ipp.set({ ...STAND, bow: 40, armL: [-34, 44, 96, 0], armR: [20, 10, 30, 0], head: [0, 6, 0] })
      else ipp.set({ ...STAND, armL: s === 'fall' ? [172, 16, 20, 0] : [2, 6, 8, 0], armR: s === 'fall' ? [172, 16, 20, 0] : [2, 6, 8, 0], head: [0, -4, 0] })
      return
    }
    toFloor()
    const id = cueI.next()
    switch (s) {
      case 'street':
        ipp.place(SX + 1.3, SZ + 3.2, -150).set({ ...STAND, armL: ARMS.down, armR: ARMS.down, head: [0, -10, 0] })
        break
      case 'corridor':
        ipp.place(0.42, -9.6, 180).set({ ...STAND })
        void ipp.walkTo(0.42, -3.2, 0.9)
        break
      case 'follow':
        ipp.place(-1.7, -0.15, turnTo(-1.7, -0.15, -3.0, -1.2)).set({ ...STAND, armL: ARMS.front, armR: ARMS.front, head: [0, 4, 0] })
        break
      case 'room':
        ipp.place(BEDS[1] + 0.15, -0.95, -35).set({ ...STAND, armL: ARMS.down, armR: ARMS.down, head: [0, 6, 0] })
        break
      case 'sit':
        sitBed(ipp, BEDS[1] - 0.3, -2.3, -90)
        break
      case 'give':
        ipp.place(BEDS[1] - 0.15, -1.0, turnTo(BEDS[1] - 0.15, -1.0, 3.0, -0.7)).set({ ...STAND, armR: [62, -6, 30, -10], armL: ARMS.down, head: [0, 10, 0] })
        break
      case 'pace':
        // «в волнении стал прохаживаться в ущелье между двумя кроватями»
        ipp.place(GORGE.x, GORGE.z1, 180).set({ ...STAND, armL: ARMS.back, armR: ARMS.back, head: [0, 12, 0] })
        loop(ipp, cueI, id, [
          [GORGE.x, GORGE.z1],
          [GORGE.x, GORGE.z0],
        ], 0.55, 0.8)
        break
      case 'walk':
        ipp.place(0.3, -1.5, 180).set({ ...STAND, armL: ARMS.back, armR: ARMS.back })
        loop(ipp, cueI, id, [
          [0.3, -1.5],
          [0.1, -10.2],
        ], 0.8, 0.6)
        break
      // ── гл. XII ──
      case 'wash':
        // склонился над тазом: умывается, фыркает
        ipp.place(BASIN[0] + 0.56, BASIN[1], -90).set({ ...STAND, bow: 50, armL: [34, 12, 26, -10], armR: [34, -12, 26, -10], head: [0, 24, 0] })
        break
      case 'towel':
        ipp.place(BASIN[0] + 0.6, BASIN[1] + 0.05, -112).set({ ...STAND, armL: [58, 14, 92, -46], armR: [58, -14, 92, -46], head: [0, -2, 0] })
        break
      case 'read':
        ipp.place(3.95, -1.15, -122).set({ ...STAND, bow: 6, armL: [46, 8, 70, -30], armR: [52, -6, 66, -30], head: [0, 18, 0] })
        break
      case 'pay':
        ipp.place(3.3, -1.75, turnTo(3.3, -1.75, BEDS[0] + 0.32, -2.4)).set({ ...STAND, armR: [64, -6, 28, -10], armL: ARMS.down, head: [0, 10, 0] })
        break
      case 'walk2': {
        // по коридору навстречу отцу Федору; «в концах коридора оба разом поворачивались»
        if (prev !== 'meet' && prev !== 'walk2' && prev !== 'turn') ipp.place(0.3, -1.6, 180)
        ipp.set({ ...STAND, armL: ARMS.back, armR: ARMS.back, head: [0, -6, 0] })
        const far = prev !== 'turn'
        loop(ipp, cueI, id, [
          [0.3, -1.6],
          [0.3, -10.0],
        ], 0.8, 0.5, far ? 1 : 0)
        break
      }
      case 'turn':
        ipp.place(0.15, -9.9, 0).set({ ...STAND, armL: ARMS.back, armR: ARMS.back, head: [0, -4, 0] })
        break
      case 'meet':
        ipp.place(0.33, -4.2, -62).set({ ...STAND, bow: -4, armL: ARMS.back, armR: ARMS.back, head: [0, -8, 0] })
        break
      case 'sulk':
        ipp.set({ ...STAND, armL: ARMS.down, armR: ARMS.down, head: [0, 8, 0] })
        void path(ipp, cueI, id, [[0.5, -0.95], [1.6, -0.95], [3.4, -1.3]], 1.0, -40)
        break
      case 'laugh':
        sitBed(ipp, BEDS[1] - 0.3, -2.3, -90, { bow: -8, armL: [40, 20, 80, -40], armR: [40, -20, 80, -40], head: [0, -14, 0] })
        break
      case 'orders':
        sitBed(ipp, BEDS[1] - 0.3, -2.2, -90, { armR: [50, -8, 60, -20], armL: ARMS.lap, head: [0, 16, 0] })
        break
      case 'go':
        ipp.place(3.2, -1.3, -110).set({ ...STAND, armL: ARMS.down, armR: ARMS.down })
        void ipp.wait(1.2).then(() => (cueI.live(id) ? path(ipp, cueI, id, [[1.4, -0.95], [0.3, -0.7], [0.3, ZF + 0.8]], 1.1) : undefined))
        break
      case 'worry':
        ipp.place(4.15, -1.05, -40).set({ ...STAND, bow: 6, armL: ARMS.back, armR: ARMS.back, head: [0, 18, 0] })
        break
      case 'up':
        ipp.place(BEDS[1] - 0.45, -1.4, -72).set({ ...STAND, bow: 8, armL: [72, 22, 62, -20], armR: [72, -22, 62, -20], head: [0, -6, 0] })
        break
      case 'wave':
        ipp.place(BEDS[1] - 0.45, -1.4, -60).set({ ...STAND, bow: -10, armL: [152, 34, 24, 0], armR: [152, -34, 24, 0], head: [0, -16, 0] })
        break
    }
  }
  const enterK = (s: string) => {
    const id = cueK.next()
    bundle.visible = s === 'yard'
    towelK.visible = s !== 'yard'
    switch (s) {
      case 'lead':
        // распахнул дверь номера напротив и показывает
        kor.place(-CX + 0.3, DOOR.z0 + 0.95, -60).set({ ...STAND, bow: 10, armR: [70, -20, 20, 0], armL: [30, 10, 60, -20], head: [0, 8, 0] })
        break
      case 'door':
        // «лукавый коридорный» в дверях: голова набок
        kor.place(RX0 - 0.04, (DOOR.z0 + DOOR.z1) / 2, 92).set({ ...STAND, lean: 4, armR: [20, -10, 60, -20], armL: [40, -10, 90, -30], head: [-10, 4, 8] })
        break
      case 'run':
        kor.place(-0.2, -1.4, 180).set({ ...STAND, bow: 8 })
        loop(kor, cueK, id, [
          [-0.2, -1.4],
          [-0.2, -9.8],
        ], 1.6, 0.3)
        break
      case 'yard':
        // гл. XII: «бежал коридорный Александр с тючком грязного белья» — от кухни к сараю-прачечной
        kor.place(KITCHEN[0] + 0.4, KITCHEN[1] + 0.6, 60).set({ ...STAND, bow: 10, armL: [52, 10, 70, -30], armR: [52, -10, 70, -30] })
        loop(kor, cueK, id, [
          [KITCHEN[0] + 0.4, KITCHEN[1] + 0.6],
          [SHED.x0 + 1.9, SHED.z1 + 0.6],
        ], 2.0, 0.4)
        break
    }
  }
  const enterS = (s: string) => {
    const id = cueS.next()
    maid.root.visible = uprav.root.visible = s === 'run'
    if (s !== 'run') return
    maid.place(-0.3, -2.4, 180).set({ ...STAND, armL: [40, -12, 80, -30], armR: [40, -12, 80, -30] })
    loop(maid, cueS, id, [
      [-0.3, -2.4],
      [-0.3, -10.0],
    ], 1.3, 0.2)
    uprav.place(-0.55, (FAR[0].z0 + FAR[0].z1) / 2, -90).set({ ...STAND, bow: 18, armR: [50, -6, 40, -10], armL: ARMS.back, head: [0, 10, 0] })
  }
  const enterF = (s: string, prev: string) => {
    const id = cueF.next()
    sinkTo(fyo, 0)
    switch (s) {
      case 'out':
        // «вышел отец Федор… Доброе его лицо расплывалось от счастья»
        fyo.place(-0.48, -0.72, 24).set({ ...STAND, bow: -4, armL: ARMS.front, armR: [16, 12, 60, -34], head: [0, -10, 0] })
        break
      case 'walk': {
        if (prev !== 'out' && prev !== 'meet' && prev !== 'walk') fyo.place(-0.3, -10.0, 0)
        fyo.set({ ...STAND, armL: ARMS.front, armR: ARMS.front, head: [0, -6, 0] })
        // из двери — в дальний конец навстречу; после встречи — к своему концу
        loop(fyo, cueF, id, [
          [-0.3, -10.0],
          [-0.3, -1.6],
        ], 0.8, 0.5, prev === 'meet' ? 1 : 0)
        break
      }
      case 'meet':
        fyo.place(-0.33, -4.2, 62).set({ ...STAND, bow: -4, armL: ARMS.front, armR: ARMS.front, head: [0, -8, 0] })
        break
      case 'stroll':
        fyo.set({ ...STAND, armL: ARMS.front, armR: ARMS.front, head: [0, -4, 0] })
        loop(fyo, cueF, id, [
          [-0.3, -2.8],
          [-0.3, -5.2],
        ], 0.45, 1.0, 0)
        break
      case 'fade':
        fyo.place(-0.32, -2.8, 58).set({ ...STAND, bow: 8, armL: ARMS.front, armR: ARMS.front, head: [0, 20, 0] })
        break
      case 'meet2':
        fyo.place(-0.32, -2.8, 68).set({ ...STAND, bow: 4, armL: ARMS.chest, armR: ARMS.front, head: [0, 10, 0] })
        break
      case 'shrink':
        fyo.place(-0.5, -3.1, 48).set({ ...STAND, bow: -8, armL: ARMS.chest, armR: ARMS.chest, head: [0, 14, 0] })
        break
      case 'retreat':
        fyo.set({ ...STAND, bow: 6, armL: ARMS.front, armR: ARMS.front, head: [0, 16, 0] })
        void path(fyo, cueF, id, [[-0.55, -2.2], [-0.56, -1.0]], 0.42, -90)
        break
      case 'cower':
        // «вобрал голову и остановился у своей двери»
        fyo.place(-0.56, -0.92, -90).set({ ...STAND, bow: 12, armL: ARMS.front, armR: ARMS.front, head: [0, 26, 0] })
        break
      case 'in':
        fyo.place(-1.45, -0.72, 90).set({ ...STAND, bow: 4, armL: ARMS.down, armR: ARMS.down, head: [0, 8, 0] })
        break
      case 'peek':
        // «быстро высунул голову за дверь»
        fyo.place(-1.2, -0.5, 90).set({ ...STAND, bow: 26, lean: -6, armL: ARMS.down, armR: [30, -10, 40, 0], head: [0, -4, 0] })
        break
      case 'stab':
        fyo.place(-1.66, -0.5, 90).set({ ...STAND, bow: 22, armR: [74, -4, 14, 0], armL: [30, 10, 40, 0], head: [0, 10, 0] })
        sinkTo(fyo, -0.42)
        break
      case 'tug':
        fyo.place(-1.64, -0.5, 90).set({ ...STAND, bow: -16, armR: [58, -8, 22, 0], armL: [58, 8, 22, 0], head: [0, 10, 0] })
        sinkTo(fyo, -0.16)
        break
      case 'fall':
        fyo.place(-1.85, -0.6, 76).set({ ...STAND, bow: -18, lean: 6, armL: [80, 40, 20, 0], armR: [90, -30, 20, 0], head: [0, -14, 0] })
        break
      case 'sit13':
        sitBed(fyo, LBED + 0.4, -2.3, 90, { bow: 14, head: [0, 22, 0] })
        break
      case 'growl':
        sitBed(fyo, LBED + 0.4, -2.3, 90, { bow: 18, armL: [40, 16, 110, -60], armR: [40, -16, 110, -60], head: [0, 26, 0] })
        break
    }
  }

  // ── второстепенные лица гл. XII: прохожие, делегаты, возница, совработники, шофёр, Полесов ──
  const passers = [doll(k, TOWNSMAN, SX - 8, 1.2, { ...STAND, turn: 90 }), doll(k, TOWNSWOMAN, SX - 10, 1.4, { ...STAND, turn: 90 })]
  const stick = inHand(k, passers[0], 'R', 0, -0.06, 0.03)
  k.cyl(0.012, 0.012, 0.9, k.mat('#4a3a2a', { rough: 0.8 }), 0, -0.82, 0.04, { parent: stick, seg: 5 })
  const basket = inHand(k, passers[1], 'L', 0.04, -0.06, 0.08)
  k.cyl(0.14, 0.11, 0.16, k.mat('#a08a5a', { rough: 1 }), 0, -0.12, 0, { parent: basket, seg: 10 })
  const deleg = [0, 1, 2, 0, 1, 0, 2].map((i) => doll(k, DELEGATES[i], 0, 0, STAND))
  // у делегатов — сундучок, портфель или узел
  deleg.forEach((d, i) => {
    const b = inHand(k, d, i % 2 ? 'L' : 'R', 0.03, -0.12, 0.05)
    if (i % 3 === 1) k.box(0.42, 0.28, 0.14, k.mat('#5a4030', { rough: 0.7 }), 0, -0.14, 0, { parent: b })
    else if (i % 3 === 2) k.box(0.32, 0.24, 0.07, k.mat('#2a2420', { rough: 0.6 }), 0, -0.12, 0, { parent: b })
    else k.ball(0.17, k.mat('#8a7a64', { rough: 1 }), 0, -0.16, 0, { parent: b, scale: [1, 0.8, 0.8], seg: 9 })
  })
  const driver = doll(k, LINEYKA_DRIVER, 0, 0, STAND)
  const sovr = [doll(k, SOVSLUZH[0], 0, 0, STAND), doll(k, SOVSLUZH[1], 0, 0, STAND)]
  for (const d of sovr) {
    const pf = inHand(k, d, 'L', 0.03, -0.1, 0.06)
    k.box(0.34, 0.25, 0.06, k.mat('#3a2a20', { rough: 0.6 }), 0, -0.1, 0, { parent: pf })
  }
  const shofer = doll(k, SHOFER, 0, 0, STAND)
  const pol = doll(k, POLESOV, 0, 0, STAND)
  const extras = [...passers, ...deleg, driver, ...sovr, shofer, pol]
  for (const d of extras) d.root.visible = false
  const cueX = new Cue()
  let xs = ''
  const stageExtras = (f: Record<string, string>) => {
    const key = [f.passers, f.deleg, f.lineyka, f.sovr, f.melstroy, f.polesov].join('|')
    if (key === xs) return
    xs = key
    const id = cueX.next()
    for (const d of extras) {
      d.root.visible = false
      sinkTo(d, 0)
    }
    if (f.passers === '1') {
      passers.forEach((d, i) => {
        d.root.visible = true
        // ранние прохожие уже в кадре: старик с палкой ковыляет («ныли ноги»), за ним — баба с корзиной
        d.place(SX - 4.6 - i * 2.4, 1.25 + i * 0.3, 90).set({ ...STAND, bow: i ? 2 : 10, armL: ARMS.down, armR: i ? ARMS.down : [30, -6, 20, 0] })
        d.sway = i ? 0 : 2.5
        loop(d, cueX, id, [
          [SX + 6 - i * 2.4, 1.25 + i * 0.3],
          [SX - 6 - i * 2.4, 1.25 + i * 0.3],
        ], i ? 0.6 : 0.4, 0.5, 0)
      })
    }
    // делегаты: в коридоре — трое с узлами; на линейке — трое на скамье; на тротуаре — вся толпа
    if (f.deleg === 'corridor') {
      deleg.slice(0, 3).forEach((d, i) => {
        d.root.visible = true
        d.place(0.25 - i * 0.3, -3.4 - i * 1.2, 180).set({ ...STAND, armL: ARMS.down, armR: ARMS.down })
        void d.walkTo(0.25 - i * 0.3, -9.0 - i * 0.5, 0.7)
      })
    } else if (f.deleg === 'out') {
      const spots: [number, number, number][] = [
        [SX - 2.6, 1.3, 30],
        [SX - 1.6, 1.0, -10],
        [SX - 0.6, 1.6, 160],
        [SX + 0.5, 1.1, -30],
        [SX + 1.4, 1.8, 200],
        [SX - 1.0, 2.5, 20],
        [SX + 2.3, 1.4, -60],
      ]
      deleg.forEach((d, i) => {
        d.root.visible = true
        d.place(spots[i][0], spots[i][1], spots[i][2]).set({ ...STAND, armL: ARMS.down, armR: i % 2 ? [20, -8, 30, 0] : ARMS.down, head: [0, -10, 0] })
      })
    } else if (f.lineyka === '1') {
      deleg.slice(0, 3).forEach((d, i) => {
        d.root.visible = true
        d.place(S.seats[i][0], S.seats[i][1], 0).set({ sit: true, seat: S.seatY, armL: ARMS.lap, armR: ARMS.lap, head: [0, -4 + i * 6, 0], bow: 0 })
      })
    }
    if (f.lineyka === '1') {
      driver.root.visible = true
      driver.place(LINE[0] - 1.32, LINE[1], -90).set({ sit: true, seat: S.seatY, armL: [50, -6, 40, -20], armR: [50, 6, 40, -20], head: [0, -6, 0], bow: 4 })
    }
    if (f.sovr === '1') {
      sovr.forEach((d, i) => {
        d.root.visible = true
        d.place(SHOP.x0 + 0.6 + i * 1.6, 1.15 + i * 0.4, 90).set({ ...STAND, bow: 4, armL: [20, 6, 30, 0], armR: i ? [130, 10, 150, -40] : [60, -20, 70, 0], head: [0, i ? -14 : 4, 0] })
        loop(d, cueX, id, [
          [SHOP.x0 + 6.8 + i * 1.6, 1.15 + i * 0.4],
          [SHOP.x0 + 0.6 + i * 1.6, 1.15 + i * 0.4],
        ], 0.4, 0.6, 0)
      })
      sovr[0].hat(true, 'R')
    } else sovr[0].hat(false)
    if (f.melstroy === '1') {
      shofer.root.visible = true
      // шофёр у кабины чешет в затылке
      shofer.place(TRUCK[0] - 1.25, TRUCK[1] + 1.25, 150).set({ ...STAND, bow: 4, armL: ARMS.down, armR: [140, -20, 140, -30], head: [0, 12, 0] })
    }
    if (f.polesov === 'advise') {
      pol.root.visible = true
      pol.place(TRUCK[0] + 1.35, TRUCK[1] + 1.55, -32).set({ ...STAND, bow: 10, armR: [92, -18, 30, 0], armL: [30, 30, 90, -40], head: [0, 14, 0] })
    }
  }

  const O_STATES = ['street', 'corridor', 'seven', 'five', 'three', 'room', 'ask', 'dress', 'beat', 'money', 'leave', 'door13', 'bed', ...SHIRT12.filter((s) => s !== 'bed'), 'kick', ...DANDY12, ...SOCKS12]
  const I_STATES = ['street', 'corridor', 'follow', 'room', 'sit', 'give', 'pace', 'fall', 'toss', 'bed', 'walk', 'wash', 'towel', 'read', 'pay', 'walk2', 'turn', 'meet', 'sulk', 'laugh', 'orders', 'go', 'worry', 'up', 'wave', 'elbow']
  const F_STATES = ['out', 'walk', 'meet', 'stroll', 'fade', 'meet2', 'shrink', 'retreat', 'cower', 'in', 'peek', 'stab', 'tug', 'fall', 'sit13', 'growl']
  let pencilFlag = ''
  let ordersFlag = ''
  let receiptHand: THREE.Object3D | null = null
  const rcP = new THREE.Vector3()
  k.flagHooks.push((f) => {
    const o = O_STATES.includes(f.ostap ?? '') ? f.ostap : ''
    const want =
      o === 'dress' || o === 'beat' || SHIRT12.includes(o)
        ? shirt
        : o === 'kick' || o === 'money' || o === 'leave' || f.vest === '1'
          ? vest
          : DANDY12.includes(o)
            ? dandy
            : SOCKS12.includes(o)
              ? socks
              : plain
    const swapped = want !== ostap
    if (swapped) {
      toFloorO()
      ostap.root.visible = false
      sinkTo(ostap, 0)
      ostap = want
    }
    for (const d of OST) d.root.visible = o !== '' && d === ostap
    jacket.visible = o === 'beat'
    laces.visible = LACES.includes(o)
    oldShoe.visible = o === 'lie'
    knife.visible = o === 'carve'
    if (o !== os || swapped) {
      os = o
      if (o) enterO(o)
      else {
        cueO.next()
        toFloorO()
      }
    }
    const i = I_STATES.includes(f.ipp ?? '') ? f.ipp : ''
    ipp.root.visible = i !== ''
    money.visible = i === 'give' || i === 'pay'
    towel.visible = i === 'towel'
    const noPince = i === 'wash' || i === 'towel'
    if (pinceFace) pinceFace.visible = !noPince
    P.pince.visible = noPince
    if (i !== is) {
      const prev = is
      is = i
      if (i) enterI(i, prev)
      else {
        cueI.next()
        toFloor()
      }
    }
    // расписка: у Остапа, потом у Ипполита Матвеевича (листок держится в мире у руки, лицом к зрителю)
    receiptHand = o === 'receipt' ? rcO : i === 'read' ? rcI : null
    P.receipt.visible = !!receiptHand
    // ордера: веер у Остапа, «Пастушка» — у Ипполита Матвеевича; порванные — лапшой на полу
    const left = { five: 5, four: 4, three: 3, two: 2 }[f.orders ?? ''] ?? 0
    if (f.orders !== ordersFlag) ordersFlag = f.orders ?? ''
    P.orders.forEach((og, j) => {
      og.visible = j < left && (o === 'orders' || o === 'tear' || i === 'orders')
      if (j === 0 && i === 'orders' && left === 5) fanI.add(og)
      else fanO.add(og)
      og.position.set(0, 0.02, 0.01 * j)
      og.rotation.set(0, 0, (j - (left - 1) / 2) * 0.22)
    })
    P.noodles.visible = left > 0 && left < 5
    const kk = ['lead', 'door', 'run', 'yard'].includes(f.koridor ?? '') ? f.koridor : ''
    kor.root.visible = kk !== ''
    if (kk !== ks) {
      ks = kk
      if (kk) enterK(kk)
      else cueK.next()
    }
    const st = f.staff === 'run' ? 'run' : ''
    if (st !== ss) {
      ss = st
      enterS(st)
    }
    const fy = F_STATES.includes(f.fyodor ?? '') ? f.fyodor : ''
    fyo.root.visible = fy !== ''
    if (fy !== fs) {
      const prev = fs
      fs = fy
      if (fy) enterF(fy, prev)
      else cueF.next()
    }
    // карандаш: флаг ставит его сразу, но при «return» Остап сперва донесёт его до двери
    if (f.pencil !== pencilFlag) {
      pencilFlag = f.pencil ?? ''
      pencilAt = pencilFlag === 'back' && o === 'return' ? 'ostap' : pencilFlag
    }
    if (o === 'carve' || o === 'sing' || o === 'trophy') pencilAt = pencilFlag ? 'ostap' : ''
    // Остап ушёл от двери, не дойдя (быстрый щелчок дальше), — карандаш всё равно уже в скважине
    if (pencilFlag === 'back' && o !== 'return') pencilAt = 'back'
    doorTo = kk === 'door' || o === 'leave' || o === 'ask' || o === 'trophy' || o === 'return' || o === 'tush' || o === 'kick' || o === 'out' || i === 'sulk' || i === 'go' ? 1.45 : 0
    doorLTo = kk === 'lead' || o === 'seven' || o === 'five' || o === 'three' || f.door13 === 'open' ? -1.45 : fy === 'peek' ? -0.42 : 0
    F.dreamKasha.visible = f.dream === 'kasha'
    F.dreamRose.visible = f.dream === 'rose'
    P.mount.visible = f.dream === 'mount'
    if (P.mount.visible) mountT = clock
    F.bugs.visible = f.bugs === '1'
    P.shoes.visible = f.shoes === 'table'
    // в семирублевом номере вместо голой лампочки — люстра
    F.bulbs[1].parent!.visible = f.nomer !== '7'
    stageExtras(f)
    // двор, линейка, грузовик, лавки
    Y.hen.root.visible = !!f.hen
    henFly = f.hen === 'fly'
    for (const c of Y.cats) c.root.visible = f.cats === '1'
    for (const b of Y.birds) b.root.visible = f.birds === '1'
    S.lineyka.visible = f.lineyka === '1'
    S.truck.visible = f.melstroy === '1'
    shutUp = f.shutters === 'up'
    if (!shutUp) shutT = -1
    else if (shutT < 0) shutT = clock
    // виды на говорящих — сразу после перестановки (движок читает вид в момент показа)
    for (const d of [ostap, ipp, fyo, kor, pol]) {
      if (!d.root.visible) continue
      d.update(clock, 0)
      d.root.updateMatrixWorld(true)
    }
    covers()
    aimAll(true, 0)
  })
  const SIT_O = ['receipt', 'bed', 'carve', 'orders', 'tear', 'tell', 'stroke', 'dream']
  const aimAll = (snap: boolean, dt: number) => {
    if (lyingO) Object.assign(views.ostap, views.bed1)
    else aim(views.ostap, ostap, { yawMax: SIT_O.includes(os) ? 14 : 40 }, snap, dt)
    if (lying) Object.assign(views.ipp, views.bed2)
    else aim(views.ipp, ipp, { w: 1.45, h: 1.1 }, snap, dt)
    aim(views.fyodor, fyo, { w: 1.4, h: 1.05 }, snap, dt)
    aim(views.polesov, pol, { w: 1.6, h: 1.2 }, snap, dt)
    aim(views.run, kor, { w: 3.6, h: 2.4, down: 0.6 }, snap, dt)
  }

  let springT = -10
  let slamAt = -10
  let jolt13 = -10
  let henFly = false
  let shutUp = false
  let shutT = -1
  let mountT = 0
  let splashT = -10
  k.fx('springs', 1.6, (p) => {
    if (p < 0.05) springT = clock
  })
  k.fx('slam', 1.0, (p) => {
    if (p < 0.05) slamAt = clock
  })
  for (const name of ['shut13', 'lock', 'kick13'])
    k.fx(name, 0.6, (p) => {
      if (p < 0.05) jolt13 = clock
    })
  k.fx('splash', 1.4, (p) => {
    if (p < 0.05) splashT = clock
  })
  k.fx('tush', 1.6, () => undefined)
  // брызги над тазом
  const dropM = k.mat('#d8e8f0', { rough: 0.1, metal: 0.2, transparent: true, opacity: 0.8 })
  const drops = [0, 1, 2, 3, 4, 5].map(() => {
    const m = k.ball(0.012, dropM, BASIN[0], 0.6, BASIN[1], { seg: 5, cast: false })
    m.visible = false
    return m
  })
  let doorA = 0
  let doorLA = 0
  const bugAt = (i: number, t: number): V3 => {
    const u = (t * 0.05 + i * 0.137) % 1
    return [BEDS[1] + 0.34 - u * 0.66 + Math.sin(t * 2 + i) * 0.02, BED_Y - 0.02 + MAT_H + 0.006, HEAD_Z + 0.5 + (i % 3) * 0.08 + Math.sin(t * 1.3 + i * 2) * 0.03]
  }
  k.anim((t, dt) => {
    clock = t
    const tgt = t > slamAt && t < slamAt + 2 ? 0 : doorTo
    doorA += (tgt - doorA) * Math.min(1, dt * (tgt < doorA ? 12 : 3))
    F.doorR.rotation.y = doorA
    doorLA += (doorLTo - doorLA) * Math.min(1, dt * (fs === 'peek' ? 7 : 3))
    // дверь № 13 вздрагивает: захлопнули, щёлкнул замок, пнули ногой
    const j = t - jolt13
    F.doorL.rotation.y = doorLA + (j >= 0 && j < 0.6 ? Math.sin(j * 40) * 0.025 * (1 - j / 0.6) : 0)
    // пружины: матрац ходит ходуном; кто ворочается — проминает его
    const sp = t - springT
    const jig = sp >= 0 && sp < 1.6 ? Math.sin(sp * 26) * 0.07 * (1 - sp / 1.6) : 0
    const press = is === 'toss' ? Math.abs(Math.sin(t * 1.3)) * 0.03 : 0
    F.beds[1].soft.scale.y = 1 + jig - press
    lie.position.y = BED_Y - 0.02 + (MAT_H + 0.12) * (1 + jig - press)
    if (lying) {
      // «переваливался на кровати с боку на бок»
      ipp.v.turn = is === 'toss' ? Math.sin(t * 1.3) * 40 : is === 'fall' ? Math.sin(t * 0.7) * 6 : is === 'elbow' ? -14 : 4
    }
    if (os === 'beat') {
      // рука вверх — и вниз, на изножье
      const c = (t * 1.9) % 1
      shirt.v.armR0 = c < 0.35 ? 150 - (c / 0.35) * 110 : 40 + ((c - 0.35) / 0.65) * 110
      shirt.v.armR1 = -20
      shirt.v.armR2 = 20
    } else if (os === 'dress') {
      shirt.v.armL0 = 36 + Math.sin(t * 3) * 10
      shirt.v.armR0 = 38 - Math.sin(t * 3) * 10
    } else if (os === 'seven' || os === 'three') {
      ostap.v.headY = Math.sin(t * 1.4) * 22
    } else if (os === 'room') {
      ostap.v.headY = Math.sin(t * 0.5) * 35
    } else if (os === 'lie') {
      // вертит штиблет так и этак
      shirt.v.armR3 = Math.sin(t * 0.9) * 40
      shirt.v.armR2 = 74 + Math.sin(t * 0.6) * 12
    } else if (os === 'tug') {
      const c = Math.sin(t * 2.2)
      shirt.v.bow = -14 + c * 4
    } else if (os === 'tear') {
      const c = Math.abs(Math.sin(t * 4))
      ostap.v.armL1 = 18 + c * 16
      ostap.v.armR1 = -18 - c * 16
    } else if (os === 'carve') {
      ostap.v.armR2 = 74 + Math.sin(t * 9) * 8
    } else if (os === 'polish') {
      ostap.v.armR1 = -16 + Math.sin(t * 5) * 18
    } else if (os === 'stroke') {
      ostap.v.armR1 = -22 + Math.sin(t * 1.8) * 10
      ostap.v.armR2 = 34 + Math.sin(t * 1.8) * 10
    } else if (os === 'tell' || os === 'orate') {
      ostap.v.armR1 = (os === 'tell' ? -10 : 18) + Math.sin(t * 1.3) * 12
    }
    if (is === 'wash') {
      ipp.v.armL2 = 44 + Math.sin(t * 7) * 18
      ipp.v.armR2 = 44 + Math.sin(t * 7 + 1) * 18
      ipp.v.bow = 34 + Math.sin(t * 3.5) * 4
    } else if (is === 'laugh') {
      ipp.v.bow = -8 + Math.abs(Math.sin(t * 7)) * 6
    }
    if (fs === 'stab') fyo.v.armR2 = 14 + Math.max(0, Math.sin(t * 5)) * 40
    else if (fs === 'tug') fyo.v.bow = -16 - Math.sin(t * 2.2) * 4
    else if (fs === 'growl') fyo.v.headY = Math.sin(t * 11) * 4
    if (ks === 'door') kor.v.headZ = 8 + Math.sin(t * 0.9) * 5
    // шнурки хлопают по ковру
    if (laces.visible) laces.rotation.y = Math.sin(t * 9) * 0.12
    // карандаш
    pencil.visible = pencilAt !== ''
    if (pencilAt === 'stab') {
      k.root.add(pencil)
      pencil.position.set(KEYHOLE[0] + 0.07 + Math.max(0, Math.sin(t * 5)) * 0.05 - 0.05, KEYHOLE[1], KEYHOLE[2])
      pencil.rotation.set(0, 0, Math.sin(t * 13) * 0.08)
    } else if (pencilAt === 'tug') {
      k.root.add(pencil)
      pencil.position.set(KEYHOLE[0] - 0.02 + Math.sin(t * 2.2) * 0.012, KEYHOLE[1], KEYHOLE[2])
      pencil.rotation.set(0, 0, 0)
    } else if (pencilAt === 'ostap') {
      penO.add(pencil)
      pencil.position.set(0, 0, 0)
      pencil.rotation.set(0, 0, 0)
    } else if (pencilAt === 'back') {
      k.root.add(pencil)
      pencil.position.set(KEYHOLE[0] + 0.06, KEYHOLE[1], KEYHOLE[2])
      pencil.rotation.set(0, Math.PI, 0)
    }
    if (F.bugs.visible) F.bugs.children.forEach((b, n) => b.position.set(...bugAt(n, t)))
    const any = F.dreamKasha.visible || F.dreamRose.visible || P.mount.visible
    F.halo.material.opacity += ((any ? 0.6 : 0) - F.halo.material.opacity) * Math.min(1, dt * 3)
    F.halo.material.color.set(F.dreamRose.visible || P.mount.visible ? '#ffb0b0' : '#f8e2b0')
    for (const grp of [F.dreamKasha, F.dreamRose, P.mount]) {
      if (!grp.visible) continue
      grp.position.y = DREAM_AT[1] + Math.sin(t * 0.9) * 0.04
      grp.rotation.y = Math.sin(t * 0.5) * 0.25
    }
    // «Тридцатирублевая пылинка исчезла в сиянии»: пылинка тает за три секунды
    if (P.mount.visible) {
      const m = t - mountT
      ;(P.speck.material as THREE.MeshBasicMaterial).opacity = clamp(1 - (m - 1) / 2.5, 0, 1)
      P.speck.position.y = 0.2 + m * 0.03
    }
    if (receiptHand && P.receipt.visible) {
      receiptHand.getWorldPosition(rcP)
      P.receipt.position.set(rcP.x, rcP.y + 0.05, rcP.z + 0.04)
      P.receipt.rotation.set(-0.25, receiptHand === rcI ? -0.5 : 0.35, 0.08)
    }
    // брызги
    const sp2 = t - splashT
    drops.forEach((d, n) => {
      const q = ((sp2 * 1.6 + n * 0.17) % 1)
      d.visible = is === 'wash' && sp2 >= 0 && sp2 < 5
      if (!d.visible) return
      const a = n * 1.05
      d.position.set(BASIN[0] - 0.05 + Math.cos(a) * 0.12 * q, 0.6 + Math.sin(q * Math.PI) * 0.28, BASIN[1] + Math.sin(a) * 0.12 * q)
    })
    // двор
    if (Y.hen.root.visible) henFlap(Y.hen, t, henFly)
    Y.cats.forEach((c, n) => {
      if (c.root.visible) catIdle(c, t, n * 1.7)
    })
    Y.birds.forEach((b, n) => {
      if (b.root.visible) birdIdle(b, t, n * 0.37, n < 4)
    })
    // совработник обмахивается кепкой
    if (sovr[0].root.visible) sovr[0].v.armR2 = 70 + Math.sin(t * 8) * 26
    Y.curtain.rotation.x = 0.12 + Math.sin(t * 0.6) * 0.05
    Y.flies.forEach((m, n) => {
      const a = t * (2.2 + n * 0.4) + n * 1.6
      m.position.set(BIN[0] + Math.cos(a) * (0.25 + n * 0.05), 1.0 + Math.sin(a * 1.7) * 0.12, BIN[2] + Math.sin(a) * 0.2)
    })
    // шторы лавок взлетают одна за другой
    S.shutters.forEach((m, n) => {
      const q = shutUp ? clamp((t - shutT - n * 0.8) / 1.6, 0, 1) : 0
      const h = SHOP_OPEN[n].h
      m.scale.y = Math.max(0.04, 1 - q)
      m.position.y = 0.3 + h * q
    })
    // линейка стоит: лошадь переминается
    if (S.lineyka.visible) S.horse.walk = 0
    aimAll(false, dt)
  })
}

// ═══════════════════════════════════════════════════════════════════════════════════════════════
//  Глава XIV: ночь на 3 мая и «пять часов утра». Ипполит Матвеевич «отправился в «Сорбонну» волноваться»;
//  «явился Остап со стулом», «поставил стул посредине комнаты и сел»; «Он вынул из кармана плоскогубцы»,
//  «аккуратно вскрыл стул, стараясь не повредить английского ситца в цветочках»; «Брильянтов не было»;
//  «золотую брошь со стекляшками, дутый золотой браслет, полдюжины золоченых ложечек и чайное ситечко»;
//  «запихнули обломки стула под кровать». Свои куклы и стул; всё строится после прежнего.
// ═══════════════════════════════════════════════════════════════════════════════════════════════

/** Середина номера, где стоит стул вдовы. */
const MID14: P2 = [3.0, -0.52]

function chapter14(k: Kit, F: Floor, views: Record<string, View3D>): void {
  let clock = 0
  let ticked = false
  k.anim((t) => {
    clock = t
    ticked = true
  })
  const ost = doll(k, OSTAP_DANDY, 0, 0, { ...STAND })
  const ipp = doll(k, IPPOLIT_BALD, 0, 0, { ...STAND })
  ost.root.visible = ipp.root.visible = false
  k.talker('ostap', ost)
  k.talker('ipp', ipp)
  // стул вдовы Грицацуевой: целый / вскрытый — и обломки под кроватью
  const ch = gambsChair(k, MID14[0], MID14[1], 0, { ripped: true })
  ch.group.visible = false
  const setChair = (st: string) => {
    ch.group.visible = !!st
    if (!st) return
    if (st === 'carry') {
      ost.torso.add(ch.group)
      ch.group.position.set(0, -0.36, 0.34)
      ch.group.rotation.set(0, Math.PI, 0)
      ch.cushion.visible = true
      if (ch.ripped) ch.ripped.visible = false
      return
    }
    if (ch.group.parent !== k.root) k.root.add(ch.group)
    if (st === 'under') {
      // «запихнули обломки стула под кровать»: на боку, под кроватью Остапа
      ch.group.position.set(BEDS[0] + 0.05, 0.2, HEAD_Z + 1.05)
      ch.group.rotation.set(0, 0.5, Math.PI / 2)
    } else {
      ch.group.position.set(MID14[0], 0, MID14[1])
      ch.group.rotation.set(0, 0, 0)
    }
    ch.cushion.visible = st === 'whole'
    if (ch.ripped) ch.ripped.visible = st !== 'whole'
  }
  // плоскогубцы — в руке Остапа
  const pliers = inHand(k, ost, 'R', 0, -0.07, 0.03)
  {
    const steel = k.mat('#7a7a76', { rough: 0.35, metal: 0.85 })
    for (const s of [-1, 1]) {
      const j = k.group(0, 0, 0, { parent: pliers, rz: s * 8 })
      k.box(0.012, 0.11, 0.012, k.mat('#a8321f', { rough: 0.6 }), s * 0.006, -0.06, 0, { parent: j })
      k.box(0.01, 0.05, 0.01, steel, s * 0.004, -0.13, 0, { parent: j })
    }
  }
  pliers.visible = false
  // «воспоминание о любимой женщине»: брошь, браслет, полдюжины ложечек, ситечко — в руках Остапа
  const gold = k.mat('#d4a84a', { rough: 0.25, metal: 0.9 })
  const lootL = inHand(k, ost, 'L', 0, -0.08, 0.04)
  {
    const br = new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.008, 8, 24), gold)
    br.rotation.x = 0.4
    lootL.add(br)
    // ситечко: сеточка-чашечка с ручкой
    const sieve = k.group(0.05, -0.02, 0.03, { parent: lootL })
    k.ball(0.028, k.mat('#c8c4b8', { rough: 0.35, metal: 0.85 }), 0, 0, 0, { parent: sieve, scale: [1, 0.5, 1], seg: 10 })
    k.box(0.07, 0.004, 0.008, k.mat('#c8c4b8', { rough: 0.35, metal: 0.85 }), 0.05, 0, 0, { parent: sieve })
    // брошь со стекляшками
    k.ball(0.018, gold, -0.03, 0.03, 0.02, { parent: lootL, scale: [1.3, 1, 0.4] })
    k.ball(0.008, k.mat('#c8e4f0', { rough: 0.05, metal: 0.2 }), -0.03, 0.03, 0.028, { parent: lootL })
  }
  const lootR = inHand(k, ost, 'R', 0, -0.08, 0.04)
  for (let i = 0; i < 6; i++) {
    const sp = k.group(0, 0, 0, { parent: lootR, rz: (i - 2.5) * 12 })
    k.box(0.006, 0.07, 0.003, gold, 0, 0.03, 0, { parent: sp, cast: false })
    k.ball(0.011, gold, 0, 0.075, 0, { parent: sp, scale: [1, 1.4, 0.35], seg: 8, cast: false })
  }
  lootL.visible = lootR.visible = false
  // пятьсот тридцать пять рублей — на ночном столике
  const cash = k.group(NIGHT[0] - 0.06, 0.683, NIGHT[2] + 0.04)
  for (let i = 0; i < 5; i++) k.box(0.09, 0.004 + (i % 2) * 0.006, 0.05, k.mat(['#b8a87a', '#9ab08a', '#c49a7a'][i % 3], { rough: 0.9 }), -0.1 + (i % 3) * 0.08, 0.002, -0.04 + Math.floor(i / 3) * 0.07, { parent: cash, ry: i * 17, cast: false })
  cash.visible = false

  const sit = (extra: Pose = {}): Pose => ({ sit: true, seat: 0.48, lean: 0, twist: 0, bow: 6, head: [0, 4, 0], armL: ARMS.lap, armR: ARMS.lap, ...extra })
  const st = (extra: Pose = {}): Pose => ({ ...STAND, bow: 2, head: [0, 0, 0], armL: ARMS.down, armR: ARMS.down, ...extra })
  type A = { x: number; z: number; turn: number; pose: Pose; walk?: P2[]; speed?: number }
  const OST: Record<string, A> = {
    bring: { x: 2.35, z: -0.4, turn: 90, pose: st({ armL: [60, 20, 60, -20], armR: [60, -20, 60, -20], bow: 6 }), walk: [[-0.2, -0.85], [1.6, -0.85], [2.35, -0.4]], speed: 0.8 },
    perch: { x: MID14[0], z: MID14[1] + 0.05, turn: 0, pose: sit({ bow: -2, armL: [30, 20, 50, -20], armR: [40, -20, 60, -20], head: [-24, -2, 0] }) },
    // работает сбоку от стула, чтобы стул был виден спереди
    pliers: { x: MID14[0] + 0.55, z: MID14[1] + 0.12, turn: -90, pose: { squat: true, bow: 26, armR: [76, -10, 40, -10], armL: [70, 10, 40, -10], head: [0, 20, 0] } },
    ready: { x: MID14[0] + 0.55, z: MID14[1] + 0.12, turn: -90, pose: { squat: true, bow: 20, armR: [60, -10, 40, -10], armL: [40, 10, 40, -10], head: [-30, 0, 0] } },
    grope: { x: MID14[0] + 0.5, z: MID14[1] + 0.12, turn: -90, pose: { squat: true, bow: 40, armR: [84, -6, 24, -10], armL: [84, 6, 24, -10], head: [0, 26, 0] } },
    knees: { x: MID14[0] + 0.78, z: MID14[1] + 0.42, turn: -60, pose: st({ bow: 34, armL: [40, 6, 30, 0], armR: [40, -6, 30, 0], head: [0, 20, 0] }) },
    cheer: { x: MID14[0] + 0.85, z: MID14[1] + 0.6, turn: -20, pose: st({ armR: [70, -10, 50, -20], head: [0, -6, 0] }) },
    pace: { x: 2.0, z: 0.35, turn: 90, pose: st({ armL: ARMS.back, armR: ARMS.back, bow: 8 }) },
    loot: { x: 3.6, z: 0.3, turn: -30, pose: st({ armL: [70, -10, 50, -20], armR: [76, -16, 40, -20], bow: 6, head: [0, 10, 0] }) },
    talk: { x: 3.6, z: 0.3, turn: -30, pose: st({ armR: [64, -10, 60, -30], head: [0, -2, 0] }) },
    stash: { x: BEDS[0] + 0.1, z: HEAD_Z + 1.75, turn: 180, pose: { squat: true, bow: 40, armR: [70, -10, 30, 0], armL: [70, 10, 30, 0], head: [0, 20, 0] } },
    count: { x: BEDS[0], z: HEAD_Z + 0.75, turn: 90, pose: sit({ seat: BED_Y + MAT_H, armR: [56, -10, 70, -30], armL: [50, -6, 70, -30], bow: 14, head: [0, 16, 0] }) },
    go: { x: -0.4, z: -0.85, turn: -90, pose: st(), walk: [[1.7, -0.85], [-0.4, -0.85]], speed: 1.0 },
  }
  const IPP: Record<string, A> = {
    worry: { x: 3.0, z: -1.6, turn: 180, pose: st({ armL: ARMS.back, armR: ARMS.back, bow: 10, head: [0, 10, 0] }) },
    stun: { x: 2.2, z: -1.15, turn: 70, pose: st({ armL: [16, 14, 20, 0], armR: [16, -14, 20, 0], bow: -6, head: [0, -8, 0] }) },
    rush: { x: 2.5, z: -0.6, turn: 96, pose: st({ bow: 30, armL: [80, 10, 20, 0], armR: [80, -10, 20, 0], head: [0, 14, 0] }) },
    hover: { x: 2.38, z: -0.82, turn: 76, pose: st({ bow: 24, armL: [40, 10, 60, -20], armR: [40, -10, 60, -20], head: [0, 20, 0] }) },
    push: { x: 2.2, z: -0.66, turn: 72, pose: st({ bow: -8, armL: [70, 20, 40, 0], armR: [70, -20, 40, 0], head: [0, -6, 0] }) },
    fume: { x: 2.15, z: -0.3, turn: 64, pose: st({ armL: [24, 18, 120, -40], armR: [24, -18, 120, -40], head: [0, 6, 0] }) },
    nunu: { x: 2.4, z: -0.74, turn: 80, pose: st({ bow: 30, armL: [60, 10, 40, 0], armR: [60, -10, 40, 0], head: [0, 20, 0] }) },
    dive: { x: MID14[0] - 0.48, z: MID14[1] + 0.08, turn: 90, pose: { squat: true, bow: 40, armL: [80, 10, 30, 0], armR: [80, -10, 30, 0], head: [0, 24, 0] } },
    limp: { x: MID14[0] - 0.55, z: MID14[1] + 0.5, turn: 50, pose: st({ bow: 18, armL: [2, 4, 4, 0], armR: [2, -4, 4, 0], head: [0, 24, 10] }) },
    stash: { x: BEDS[0] + 0.62, z: HEAD_Z + 1.8, turn: -150, pose: st({ bow: 30, armL: [60, 10, 30, 0], armR: [60, -10, 30, 0], head: [0, 16, 0] }) },
    count: { x: BEDS[1], z: HEAD_Z + 0.75, turn: -90, pose: sit({ seat: BED_Y + MAT_H - 0.02, armR: [56, -10, 70, -30], bow: 12, head: [0, 18, 0] }) },
    go: { x: -0.4, z: -0.85, turn: -90, pose: st(), walk: [[1.7, -0.85], [-0.4, -0.85]], speed: 1.0 },
  }
  let os = ''
  let is = ''
  const cueO = new Cue()
  const cueI = new Cue()
  /** Пройти по тропе (и скрыться в коридоре — hide) или встать на место сразу (сцена только что открыта). */
  const walkIn = (d: Doll, a: A, cue: Cue, hide: boolean) => {
    const my = cue.next()
    if (!a.walk || !ticked) {
      d.root.visible = !hide
      d.place(a.x, a.z, a.turn).set(a.pose)
      return
    }
    const wasIn = d.root.visible
    d.root.visible = true
    void (async () => {
      if (!wasIn) d.place(a.walk![0][0], a.walk![0][1], a.turn)
      await d.pose({ ...STAND, armL: a.pose.armL, armR: a.pose.armR, bow: 4, head: [0, 0, 0] }, 0.35)
      for (const [x, z] of a.walk!.slice(wasIn ? 0 : 1)) {
        if (!cue.live(my)) return
        await d.walkTo(x, z, a.speed ?? 0.9)
      }
      if (!cue.live(my)) return
      if (hide) d.root.visible = false
      else await d.pose({ ...a.pose, turn: a.turn }, 0.5)
    })()
  }
  let doorTo = 0
  let doorA = 0
  k.flagHooks.push((f) => {
    const o = OST[f.o14 ?? ''] ? f.o14! : ''
    if (o !== os) {
      os = o
      if (!o) {
        cueO.next()
        ost.root.visible = false
      } else if (o === 'go') walkIn(ost, OST.go, cueO, true)
      else if (o === 'bring') walkIn(ost, OST.bring, cueO, false)
      else {
        cueO.next()
        ost.root.visible = true
        ost.place(OST[o].x, OST[o].z, OST[o].turn).set(OST[o].pose)
      }
    }
    const i = IPP[f.i14 ?? ''] ? f.i14! : ''
    if (i !== is) {
      is = i
      if (!i) {
        cueI.next()
        ipp.root.visible = false
      } else if (i === 'go') walkIn(ipp, IPP.go, cueI, true)
      else {
        cueI.next()
        ipp.root.visible = true
        ipp.place(IPP[i].x, IPP[i].z, IPP[i].turn).set(IPP[i].pose)
      }
    }
    // стул: несёт Остап — стоит посредине — вскрыт — обломки под кроватью
    const c = f.chair14 ?? ''
    setChair(o === 'bring' ? 'carry' : ['whole', 'open', 'under'].includes(c) ? c : '')
    pliers.visible = ['pliers', 'ready', 'grope'].includes(o)
    lootL.visible = lootR.visible = o === 'loot'
    cash.visible = f.cash14 === '1'
    doorTo = o === 'bring' || o === 'go' || i === 'go' ? 1.45 : 0
    // виды: на место героя (перелёт камеры — к нему)
    aimTo('ostap', ost, OST[o])
    aimTo('ipp', ipp, IPP[i])
  })
  const p = new THREE.Vector3()
  const aimTo = (name: string, d: Doll, a: A | undefined) => {
    if (!a || !d.root.visible) return
    const kx = d.root.position.x
    const kz = d.root.position.z
    const kt = d.v.turn
    // кукла может ещё идти: вид — туда, где она остановится
    d.root.position.set(a.x, d.root.position.y, a.z)
    d.v.turn = a.turn
    d.update(clock, 0)
    d.root.updateMatrixWorld(true)
    d.head.getWorldPosition(p)
    d.root.position.set(kx, d.root.position.y, kz)
    d.v.turn = kt
    let tr = a.turn
    while (tr > 180) tr -= 360
    while (tr < -180) tr += 360
    const want = clamp(tr * 0.55, -40, 40)
    const v = views[name]
    v.at = [p.x, p.y - 0.1, p.z]
    v.w = 1.45
    v.h = 1.1
    // не уводить камеру за стены номера
    const dist = 3.0
    const camX = clamp(p.x + Math.sin((want * Math.PI) / 180) * dist, RX0 + 0.14, RX1 - 0.14)
    v.yaw = (Math.asin(clamp((camX - p.x) / dist, -1, 1)) * 180) / Math.PI
    v.pitch = 6
  }
  views.chair14 = { at: [MID14[0] + 0.05, 0.62, MID14[1] + 0.1], w: 1.9, h: 1.4, yaw: 0, pitch: 20 }
  views.loot14 = { at: [OST.loot.x - 0.1, 1.08, OST.loot.z + 0.12], w: 1.5, h: 1.15, yaw: -16, pitch: 10 }
  k.anim((t, dt) => {
    // дверь номера: открыта, пока Остап входит со стулом или они уходят
    if (os || is) {
      doorA += (doorTo - doorA) * (1 - Math.exp(-dt * 4))
      F.doorR.rotation.y = doorA
    }
    // Ипполит Матвеевич волнуется: ходит по «ущелью» между кроватями
    if (is === 'worry' && ipp.root.visible) {
      const q = (Math.sin(t * 0.55) + 1) / 2
      ipp.root.position.z = -2.55 + q * 1.9
      ipp.v.turn = Math.cos(t * 0.55) > 0 ? 0 : 180
    }
    // «Ну? Ну? Ну?»
    if (is === 'nunu') {
      ipp.v.bow = 30 + Math.sin(t * 6) * 6
      ipp.say(0.3)
    }
    if (is === 'fume') ipp.v.armL2 = ipp.v.armR2 = 120 + Math.sin(t * 9) * 12
    // работа закипела: плоскогубцы ходят
    if (os === 'pliers') {
      ost.v.armR0 = 76 + Math.sin(t * 7) * 12
      ost.v.armR3 = -10 + Math.sin(t * 7) * 30
    }
    if (os === 'grope') {
      ost.v.armR0 = 84 + Math.sin(t * 4) * 10
      ost.v.armL0 = 84 + Math.sin(t * 4 + 2) * 10
    }
    // чистит коленки
    if (os === 'knees') ost.v.armR2 = 30 + Math.max(0, Math.sin(t * 9)) * 30
    // ходит по комнате
    if (os === 'pace' && ost.root.visible && ticked) {
      const q = (Math.sin(t * 0.6) + 1) / 2
      ost.root.position.x = 1.7 + q * 2.6
      ost.v.turn = Math.cos(t * 0.6) > 0 ? 90 : -90
    }
    if (os === 'loot') ost.v.armR0 = 76 + Math.sin(t * 2) * 8
  })
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  day: {
    sky: ['#9fb0bc', '#cfd3cc', '#ece4cc'],
    sun: { dir: [0.55, 0.6, 0.58], color: '#fff0d4', power: 2.4 },
    hemi: { sky: '#dcdccf', ground: '#6a5644', power: 1.0 },
    fog: { color: '#d6cfbd', density: 0.004 },
    exposure: 1.32,
    sat: 0.46,
    vignette: 0.45,
  },
  // «В этот вечер, зеленый и холодный, решалась судьба всего предприятия»
  evening: {
    sky: ['#132a2a', '#2e5248', '#6e9282'],
    sun: { dir: [0.7, 0.32, 0.6], color: '#9cc4b0', power: 0.7 },
    hemi: { sky: '#5e7c74', ground: '#2a2a22', power: 0.55 },
    fog: { color: '#1c2624', density: 0.005 },
    exposure: 1.5,
    sat: 0.44,
    lit: true,
    ink: '#0d0f0d',
    paper: '#e8e0c8',
    vignette: 0.6,
  },
  // утро главы XII: «Стало так тепло, что у ранних прохожих ныли ноги»
  morning: {
    sky: ['#9fbcd0', '#d8dccc', '#f4e4c0'],
    sun: { dir: [0.75, 0.45, 0.5], color: '#fff0c8', power: 2.9 },
    hemi: { sky: '#e0dcc8', ground: '#6a5644', power: 1.05 },
    fog: { color: '#e0d6bc', density: 0.004 },
    exposure: 1.3,
    sat: 0.48,
    clouds: { color: '#fffaf0', opacity: 0.35 },
    vignette: 0.42,
  },
  night: {
    sky: ['#03060a', '#080e14', '#141e28'],
    sun: { dir: [0.6, 0.6, 0.5], color: '#6e84a0', power: 0.35 },
    hemi: { sky: '#3a4456', ground: '#1a1410', power: 0.4 },
    fog: { color: '#0e0c0a', density: 0.005 },
    exposure: 1.6,
    sat: 0.4,
    lit: true,
    stars: 0.5,
    ink: '#08060a',
    paper: '#e2d4bc',
    vignette: 0.7,
  },
  // гл. XII: «Под утро он ввалился в номер» — серый предрассветный свет из окна, лампочка уже не горит
  dawn: {
    sky: ['#2e3a4c', '#6a7888', '#c8b49a'],
    sun: { dir: [0.75, 0.3, 0.45], color: '#d0c8bc', power: 1.4 },
    hemi: { sky: '#9aa6b4', ground: '#4a4038', power: 1.15 },
    fog: { color: '#5a5e62', density: 0.004 },
    exposure: 1.8,
    sat: 0.4,
    ink: '#0e0e12',
    paper: '#e2dccc',
    vignette: 0.6,
  },
}

const views: Record<string, View3D> = {
  wide: { at: [0, 1.45, -1.6], w: 11.6, h: 4.4, pitch: 4 },
  // улица
  facade: { at: [SX + 1.8, 5.4, SZ], w: 24, h: 13, pitch: 3 },
  sign: { at: [SX - 0.5, 4.3, SZ + 0.2], w: 9.4, h: 4.2, pitch: 2 },
  livadia: { at: [SX + 8.4, 4.2, SZ + 0.2], w: 11.5, h: 6.5, yaw: -8, pitch: 3 },
  entrance: { at: [SX + 0.4, 1.6, SZ + 2.2], w: 5.6, h: 3.6, pitch: 4 },
  // коридор
  corridor: { at: [0, 1.5, -5.6], w: 2.9, h: 3.0, pitch: 1 },
  staff: { at: [0, 1.3, -4.6], w: 3.2, h: 2.6, pitch: 4 },
  far: { at: [0, 1.55, ZE + 1.4], w: 2.2, h: 2.4, pitch: 0 },
  door13: { at: [-CX + 0.02, 1.25, (DOOR.z0 + DOOR.z1) / 2], w: 1.9, h: 2.2, yaw: 26, pitch: 2 },
  rules: { at: [-CX + 0.02, 1.95, -3.95], w: 1.2, h: 1.0, yaw: 55, pitch: 0 },
  // номер слева (обзор номеров)
  nomer: { at: [-3.05, 1.35, -1.3], w: 4.5, h: 2.95, pitch: 6 },
  mebel: { at: [-3.4, 0.9, -0.6], w: 3.2, h: 2.0, yaw: 10, pitch: 10 },
  carpet: { at: [-3.05, 0.6, -1.2], w: 3.2, h: 2.4, pitch: 26 },
  pics: { at: [LBED, 1.85, ZR + 0.05], w: 2.1, h: 1.45, pitch: 2 },
  // номер концессионеров
  room: { at: [3.05, 1.35, -1.3], w: 4.5, h: 2.95, pitch: 6 },
  beds: { at: [3.0, 0.8, -2.1], w: 3.1, h: 2.0, pitch: 18 },
  bed2: { at: [BEDS[1], 0.75, HEAD_Z + 1.0], w: 2.4, h: 1.6, yaw: -24, pitch: 28 },
  mattress: { at: [BEDS[1] - 0.3, BED_Y + 0.08, HEAD_Z + 0.58], w: 1.1, h: 0.8, yaw: -40, pitch: 24 },
  table: { at: [NIGHT[0], 0.6, NIGHT[2] + 0.1], w: 1.4, h: 1.0, pitch: 16 },
  door: { at: [RX0 + 0.1, 1.3, (DOOR.z0 + DOOR.z1) / 2], w: 2.2, h: 2.3, yaw: 40, pitch: 3 },
  window: { at: [RX1 - 0.05, 1.7, (WIN.z0 + WIN.z1) / 2], w: 2.0, h: 1.9, yaw: -62, pitch: 2 },
  dream: { at: [DREAM_AT[0], 1.8, DREAM_AT[2]], w: 1.6, h: 1.15, pitch: 4 },
  bugs: { at: [BEDS[1], BED_Y + MAT_H, HEAD_Z + 0.6], w: 0.8, h: 0.56, yaw: -26, pitch: 42 },
  // говорящие (следуют за куклами)
  ostap: { at: [3.0, 1.6, -0.7], w: 1.35, h: 1.0 },
  ipp: { at: [3.9, 1.7, -1.1], w: 1.45, h: 1.1 },
  koridor: { at: [RX0, 1.5, -0.85], w: 1.35, h: 1.0 },
  // ── гл. XII ──
  // двор
  yard: { at: [YX - 1.5, 2.6, YZ + 3.2], w: 14, h: 7.6, pitch: 7 },
  sparrows: { at: [FENCE_X + 0.1, 1.95, YZ + 3.3], w: 1.5, h: 1.05, yaw: 48, pitch: 6 },
  hen: { at: [KITCHEN[0] + 1.2, 0.42, YZ + 1.9], w: 2.2, h: 1.5, yaw: 8, pitch: 12 },
  sky: { at: [YX, 15.5, YZ - 14], w: 22, h: 12, pitch: -16 },
  bin: { at: [BIN[0], 0.62, BIN[2] + 0.12], w: 1.7, h: 1.25, yaw: 10, pitch: 34 },
  eaves: { at: [YX - 9 + 10.9, 9.5, YZ + 0.3], w: 4.6, h: 3.2, pitch: -8 },
  cats: { at: [SHED.x0 + 2.4, 3.15, SHED.z1 - 0.6], w: 4.2, h: 2.4, pitch: 16 },
  run: { at: [YX - 1, 1.2, YZ + 2.4], w: 3.6, h: 2.4 },
  // улица: прохожие, линейка, лавки, угол Кооперативной
  passers: { at: [SX - 3, 1.35, 1.6], w: 8.5, h: 4.4, pitch: 4 },
  lineyka: { at: [LINE[0] + 0.2, 1.15, 2.7], w: 7.0, h: 4.2, pitch: 16 },
  sunny: { at: [SX + 21, 3.4, 0.8], w: 26, h: 9.5, pitch: 4 },
  shutters: { at: [SHOP.x0 + SHOP.w / 2, 2.1, 1.2], w: 10.6, h: 5.2, pitch: 3 },
  sovr: { at: [SHOP.x0 + 4.4, 1.35, 1.7], w: 7.0, h: 3.8, pitch: 4 },
  melstroy: { at: [TRUCK[0] + 0.3, 1.35, TRUCK[1] + 0.9], w: 8.0, h: 4.4, pitch: 7 },
  polesov: { at: [TRUCK[0] + 1.35, 1.55, TRUCK[1] + 1.55], w: 1.6, h: 1.2 },
  spring: { at: [TRUCK[0] + 0.66, 0.34, TRUCK[1] + 0.72], w: 1.25, h: 1.12, yaw: -16, pitch: -3 },
  // номер
  basin: { at: [BASIN[0] - 0.35, 1.0, BASIN[1]], w: 1.9, h: 1.5, yaw: -12, pitch: 8 },
  boots: { at: [BEDS[0] + 0.05, 1.0, HEAD_Z + 0.75], w: 1.25, h: 0.95, yaw: 22, pitch: 34 },
  bed1: { at: [BEDS[0], 0.75, HEAD_Z + 1.0], w: 2.4, h: 1.6, yaw: 22, pitch: 28 },
  receipt: { at: [BEDS[0] + 0.78, 1.0, -2.4], w: 1.0, h: 0.75, yaw: 28, pitch: 12 },
  carve: { at: [BEDS[0] + 0.5, 0.98, -2.1], w: 1.0, h: 0.78, yaw: 32, pitch: 16 },
  orders: { at: [3.0, 0.95, -2.25], w: 1.7, h: 1.2, pitch: 22 },
  dandy: { at: [3.0, 0.98, -0.55], w: 1.3, h: 2.15, pitch: 4 },
  heels: { at: [3.0, 0.1, -0.45], w: 0.75, h: 0.52, yaw: -10, pitch: 14 },
  shoes: { at: [NIGHT[0], 0.75, NIGHT[2] + 0.05], w: 0.7, h: 0.5, yaw: -8, pitch: 10 },
  // коридор и номер 13
  fyodor: { at: [-0.3, 1.5, -2.8], w: 1.4, h: 1.05 },
  meet: { at: [0, 1.38, -4.2], w: 2.1, h: 1.8, pitch: 4 },
  tease: { at: [0, 1.4, -2.7], w: 2.2, h: 1.85, pitch: 4 },
  peek: { at: [-0.85, 1.5, -0.55], w: 1.5, h: 1.15, yaw: 18, pitch: 4 },
  keyhole: { at: [-0.66, 0.95, -0.6], w: 1.35, h: 1.05, yaw: 34, pitch: 6 },
  cutaway: { at: [-0.95, 1.12, -0.55], w: 3.0, h: 2.2, pitch: 4 },
  pencil: { at: [KEYHOLE[0] + 0.07, KEYHOLE[1], KEYHOLE[2]], w: 0.6, h: 0.45, yaw: 42, pitch: 8 },
  tugwin: { at: [-0.95, 1.0, -0.52], w: 2.0, h: 1.5, pitch: 4 },
  room13: { at: [-2.5, 1.15, -1.7], w: 3.4, h: 2.4, pitch: 6 },
}

export const sorbonne3d: Scene3D = {
  id: 'sorbonne',
  title: 'Меблированные комнаты «Сорбонна»',
  fov: 30,
  shadow: { center: [0, 1.4, -1.5], size: 8 },
  // гл. XII: виды на героев ведутся за куклами на ходу — камера повторяет
  liveViews: true,
  cast: [OSTAP, OSTAP_SHIRT, OSTAP_VEST, IPPOLIT_BALD, KORIDOR, GORNICHNAYA, UPRAV, FYODOR_SHIRT, OSTAP_DANDY, OSTAP_SOCKS, ...DELEGATES, LINEYKA_DRIVER, TOWNSMAN, TOWNSWOMAN, ...SOVSLUZH, SHOFER, POLESOV],
  beasts: [CAB_HORSE],
  defaultTime: 'day',
  times,
  build(k) {
    const M: Mats = {
      iron: k.mat('#2e2c2a', { rough: 0.5, metal: 0.5 }),
      brass: k.mat('#c9a24a', { rough: 0.28, metal: 0.85 }),
      wood: k.mat('#6a4a30', { rough: 0.6 }),
      woodD: k.mat('#3a281a', { rough: 0.55 }),
      tick: k.tex(tickTex(), [1, 1], { rough: 1 }),
      linen: k.mat('#e6e0d0', { rough: 1 }),
      net: k.mat('#3a3836', { rough: 0.6, metal: 0.4 }),
      steel: k.mat('#9a9a96', { rough: 0.3, metal: 0.8 }),
    }
    const F = floor(k, M)
    const lampGlass = street(k)
    // гл. XII: двор, улица дальше, линейка, вещи в номере
    const Y = yard(k)
    const S = streetMore(k)
    const P = roomProps(k)
    people(k, F, P, Y, S, views)
    // гл. XIV — после всего прежнего
    chapter14(k, F, views)
    // свет: лампочки (вечером и ночью), отсвет стен; днём — из окон
    const lights = [
      { p: BULB_R, c: '#ffcf88', pw: 2.4, d: 7 },
      { p: BULB_L, c: '#ffcf88', pw: 2.0, d: 6.5 },
      { p: BULBS_C[0], c: '#ffd8a0', pw: 1.6, d: 6 },
      { p: BULBS_C[1], c: '#ffd8a0', pw: 1.6, d: 6 },
    ].map((L) => {
      const l = new THREE.PointLight(L.c, 0, L.d, 1.4)
      l.position.set(L.p[0], L.p[1] - 0.08, L.p[2])
      k.root.add(l)
      return { l, pw: L.pw }
    })
    const fill = (x: number, y: number, z: number, pw: number, d: number) => {
      const l = new THREE.PointLight('#fff0dc', pw, d, 1.2)
      l.position.set(x, y, z)
      k.root.add(l)
      return l
    }
    const fillR = fill(3.4, 2.1, 0.2, 0.9, 9)
    const fillL = fill(-3.4, 2.1, 0.2, 0.9, 9)
    const fillC = fill(0, 2.2, -6.5, 0.8, 10)
    k.timed.push((time, lit) => {
      for (const L of lights) L.l.intensity = lit ? L.pw : 0
      for (const b of F.bulbs) (b.material as THREE.MeshStandardMaterial).emissiveIntensity = lit ? 1.6 : 0
      ;(lampGlass.material as THREE.MeshStandardMaterial).emissiveIntensity = lit ? 1.4 : 0
      const eve = time === 'evening'
      const night = time === 'night'
      const dawn = time === 'dawn'
      // днём — светлый отсвет окон; вечером — зеленоватый холод из окна и тёплая лампочка; под утро — серо-голубой
      const wc = eve ? '#8ab4a2' : night ? '#4a5a6e' : dawn ? '#a8b4c4' : '#fff0dc'
      for (const w of [fillR, fillL, fillC]) w.color.set(wc)
      fillR.intensity = fillL.intensity = night ? 0.3 : eve ? 0.7 : dawn ? 1.3 : 1.5
      fillC.intensity = night ? 0.2 : eve ? 0.45 : dawn ? 0.4 : 0.9
      // «облачные клецки» — только утром
      for (const p of Y.puffs) p.visible = time === 'morning' || time === 'day'
      F.wins.forEach((m, i) => {
        m.map = outsideTex(time, F.winKinds[i])
        m.needsUpdate = true
      })
    })
    cameraRig(k, times, { refDist: 10, refZ: ZF, shadowCenter: [0, 1.4, -1.5], follow: true, followZ: -1.5 })
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(sorbonne3d.hotspots)) k.ball(0.025, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
  },
  views,
  hotspots: {
    sign: [SX - 0.5, 4.36, SZ + 0.2],
    livadia: [SX + 10.8, 4.42, SZ - 0.1],
    mebel: [-3.35, 0.95, -0.25],
    carpet: [-3.2, 0.02, -0.7],
    pics: [LBED, 1.95, ZR + 0.05],
    mattress: [BEDS[1] - 0.36, BED_Y + 0.1, HEAD_Z + 0.58],
    table: [NIGHT[0], 0.7, NIGHT[2]],
    rules: [-CX + 0.04, 1.95, -3.95],
    // гл. XII
    bin: [BIN[0], 0.66, BIN[2] + 0.1],
    lineyka: [LINE[0] + 1.35, 1.49, LINE[1] + 0.45],
    spring: [TRUCK[0] + 0.55, 0.38, TRUCK[1] + 0.74],
    boots: [BEDS[0] + 0.15, 1.15, HEAD_Z + 0.95],
    receipt: [BEDS[0] + 0.72, 1.0, -2.4],
    door13: [-CX - 0.03, 1.7, (DOOR.z0 + DOOR.z1) / 2],
    keyhole: [KEYHOLE[0] + 0.02, KEYHOLE[1], KEYHOLE[2]],
    pencil: [BEDS[0] + 0.62, 0.95, -2.1],
    orders: [2.75, 0.95, -2.3],
    dandy: [3.0, 1.2, -0.45],
    shoes: [NIGHT[0], 0.75, NIGHT[2] + 0.05],
    // гл. XIV
    pliers: [MID14[0] + 0.3, 0.62, MID14[1] + 0.3],
    loot14: [3.5, 1.12, 0.42],
  },
}
