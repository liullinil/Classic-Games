// Пароход «Скрябин» на ходу — в объёме (глава XXXI «Волшебная ночь на Волге»; дописывают главы XXXII и XXXIII).
// «Еще слышался ропот работающих ундервудов, а природа и Волга брали свое. Нега охватила всех плывущих на пароходе
// «Скрябин». Члены тиражной комиссии томно прихлебывали чай. На первом заседании месткома, происходившем на носу,
// царила нежность. Так шумно дышал теплый вечер, так мягко полоскалась у бортов водичка, так быстро пролетали по
// бокам парохода темные очертания берегов…»; «Раздавались звуки пианино»; «Виртуоз-балалаечник плелся за
// Мурочкой»; «Симбиевич-Синдиевич, уцепившись за поручни, созерцал небесную бездну»; «расположившиеся на корме
// Галкин, Палкин, Малкин, Чалкин и Залкинд ударили в свои аптекарские и пивные принадлежности»; «В деревнях лаяли
// собаки. Стало свежо»; «В каюте первого класса Остап, лежа на кожаном диване и задумчиво глядя на пробочный пояс,
// обтянутый зеленой парусиной, допрашивал Ипполита Матвеевича».
//
// Устройство. Пароход — parts/skryabin.ts (каюты в разрезе с правого борта: стена каюты исчезает, когда камера
// смотрит в неё вблизи). Он стоит в начале координат носом к +X и «идёт»: бежит рябь, мимо проносятся тёмные берега
// (справа — +Z, слева — −Z; деревни огоньками), крутятся колёса, из-под кожухов и кормы — пена. Оси сцены = оси
// парохода: главная палуба y = SK.DECK, верхняя — SK.UP; помещения — ROOMS (salon, dir, corr, ostap, zav, typ, hall).
//
// Время: evening (сумерки после отплытия) · night (по умолчанию: звёзды) · morning · day (для глав XXXII–XXXIII).
// Флаги главы XXXI:
//   typ = 1 — машинистки печатают в своей каюте · tea = 1 — двое из тиражной комиссии пьют чай на верхней палубе
//   mestkom = speech | sing (председатель поёт, остальные «пророкотали припев») | resolution (снова за резолюцию)
//   piano = 1 — X. Иванов за пианино в тиражном зале
//   mura = walk (Мура и следом виртуоз-балалаечник гуляют по верхней палубе) | sleep (ушла спать, он один)
//   simb = sky (у поручней левого борта, голова к звёздам) | hands (смотрит на свои руки) | calm (успокоился)
//   zvuk = sit (пятеро на кормовой скамье) | play (ударили в свои принадлежности)
//   ostap = sofa (лежит на кожаном диване в каюте первого класса) · ipp = cabin (сидит у изножья дивана на гнутом стуле)
//   sestrin = sleep (режиссёр спит в своей каюте, четыре стула при нём)
//   moving = 0 — пароход стоит (для пристаней глав XXXII–XXXIII); без флага — идёт.
// Эффекты: gudok (пар из гудка).
// Говорящие: ostap, ipp, balalaechnik (виды следуют за куклами — liveViews).
// Предметы: belt (пробочный пояс), sofa (кожаный диван), piano, chairs (четыре стула в каюте режиссёра).
//
// Глава XXXII (флаги дописаны к прежним; сцену дальше дописывает глава XXXIII):
//   shore = barmino — «Скрябин» у пристани «Бармино» (берег, дебаркадер, село за левым бортом; вместе с moving = 0)
//   office = 1 — служба «аккуратно в девять»: конторщики за столами личного стола на корме, опоздавший бежит по
//           галерее, курьер метёт салон, уборщица несёт чай, другая бегает с бумажками из регистратуры (стол на носу,
//           у передней стены зала) в личный стол, «перед капитанской рубкой кого-то распекали» (капитан и вахтенный)
//   captain = off (капитана нет на мостике: «В стеклянной рубке не было никого»); без флага — на крыле мостика
//   kumach = lay | bad («надпись поползла вниз») | flip (наизнанку, чистая) | lines (две меловые линии) |
//           letters (буквы пишутся) — полоса кумача на верхней палубе у правого борта, x −20,4…−11,2, z ≈ 2,3
//   slogan = hung — готовый лозунг на поручнях левой галереи (x −18,6…−9,4)
//   ostap = (кукла OSTAP_BAREFOOT) paint | flip | lines | letters | peek (у двери зала) | whisper | corr | read (у двери
//           режиссёра) | dir (в каюте режиссёра) | chair (со стулом по коридору) | out | ladder | bridge | stern |
//           cover | worry (вечером у листа картона) | leave (ночью выходит из каюты) | sneak | open | rip | hand | found
//   ipp   = help | fawn | water | glue | powder | whisper | guard (у выхода из коридора на галерею) | stern | cover |
//           fever | night | sneak | shake
//   chair = hand (в руке у Остапа) | stern (на корме верхней палубы, x −20,3, z −1,6) | covered (лежит под фанерой
//           и кумачом) | bare | up | ripped. При любом значении в каюте режиссёра остаются три стула из четырёх.
//   mirror = 1 — зеркало в конце коридора отражает по-настоящему (Reflector; включать только на эти строки)
//   tirazh = 1 — тиражный зал полон: барминцы на скамьях, комиссия на эстраде, барабаны по очереди вертятся
//   cardboard = 1 — лист картона в раме недоделанного транспаранта прислонён к световому люку салона (левый борт)
//   zavkhoz = warn — толстяк у Остапа на верхней палубе
//   sleep = 1 — «тиражный ковчег уснул»: машинистки спят у ундервудов, звуковое оформление — на кормовой скамье,
//           конторщик — за столом личного стола; капитана нет · wind = 1 — ветер, качка сильнее ·
//   nobanks = 1 — «Берегов не было видно»
// Виды главы XXXII: office, late, sterndesks, sweep, teatray, runner, regist, raschety, scold, kumach, paper, strip,
//   pair, string, bucket, wheels, whisper, mirror, plate, ladder, cover, cardboard, zavkhoz, stars, lions, lambs,
//   goats, rabbits, hyenas, doves, cabindoor, sneak, rip, wind, black, found. Говорящий zavkhoz. Предметы: paper,
//   string, bucket, wheels, chair, cover, cardboard, pliers.
//
// Глава XXXIII «Изгнание из рая» (всё её — в parts/skr33.ts; строится один раз, когда сцене приходит флаг ch33 = 1):
//   ch33 = 1 — постановка главы (ставить на каждой строке «# scene: steamer» этой главы)
//   ix = regrown — внешность Ипполита Матвеевича: «отросшие слегка усы» (кукла IPPOLIT_REGROWN повторяет место и позу
//           безусой; действует и на состояния глав XXXI–XXXII — можно включить в ночной сцене главы XXXII)
//   pimple = 1 — «вулканический прыщ» на щеке (на усатой кукле)
//   ostap = give («Держите!») | dig (роется в стуле) | empty | watch | throw (поднял стул) | thrown | off (уходят
//           с палубы) | cab (на диване в каюте) | hurry | open | cool | cheer | cabm (утром) | cut (режет картон) — босой;
//           done | drag | tie | side (у «скрижали») | look (смотрит вниз, на толпу) | hush | brazen | game — в башмаках
//   ipp   = take | box (ящичек в трепещущих руках) | stammer | kneel («пал на колени») | up | off | cab | boxlook |
//           lean | ask | despair | seams («руки по вытертым швам») | cabm | rod («как удочка, пошел за красками») |
//           paints | done | drag | tie | side | fear
//   box   = give (в руке Остапа) | ipp (в руках Ипполита Матвеевича) | open (открыт на диване: медная пластинка)
//   chair = fly (летит за борт: к значениям главы XXXII) | gone (стула на палубе нет)
//   beacon = 1 — береговой маячок и «золотой столбик» на воде (эффект beacon — блеснул)
//   trans = make (в работе, лежит у светового люка салона) | done (готов) | drag (тащат к мостику: Остап, Ипполит
//           Матвеевич и завхоз впереди — при ostap = drag, ipp = drag, zavkhoz = lead) | tied (привязан к поручням
//           мостика, тёмный) | lit (светится: розовый свет на палубе)
//   zavkhoz = lead | tie | call | cmd («Давай!») | beam | down (кинулся вниз) | scold | up («как ястреб») | shout
//   elektrik = wire (провода и три лампочки) | switch (у выключателя) · town = ahead — огоньки Васюков справа по носу
//   crowd = 1 | laugh | hush | order — население парохода на пассажирской палубе (нос), начальник тиража — у мачты
//   duel = come | sit | run | face | taunt | insult | play | stop — стычка на корме: духовой оркестр (кларнет,
//           геликон, валторна, два тромбона) против Галкина, Палкина, Малкина, Чалкина и Залкинда
//   Эффекты: beacon, dust (пыль из стула), splash (всплеск за бортом).
//   Виды: box, beacon, column, kneel, spring, throw, splash, shiver, boxopen, gambs, pimple, make, drag,
//     mount, screen, wires, switch, vasyuki, crowd, sides, shine, faces, golos, duel, come, galkin, klarnet, zalkind,
//     duhoviki, helicon, valtorna, trombones, mugs, sax, predkom. Говорящие: ostap, ipp, zavkhoz, galkin, zalkind,
//     zvuk, klarnet, duhoviki, golos. Предметы: box, spring, gambs, pimple, helicon, mugs, switch.

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Doll, type DollLook, type Pose } from '../../../src/stage3d/doll'
import type { Flags, Kit, V3 } from '../../../src/stage3d/kit'
import { Reflector } from 'three/examples/jsm/objects/Reflector.js'
import { canvasTex } from '../../../src/stage3d/textures'
import {
  BALALAECHNIK,
  CAPTAIN,
  CHLENKOM,
  CHLENKOM_2,
  IPPOLIT_LAWN,
  IVANOV,
  MESTKOM,
  MESTKOMETS,
  MURA,
  OSTAP_DANDY,
  SESTRIN,
  SIMBIEVICH,
  TYPIST_A,
  TYPIST_B,
  ZVUK,
  ESPANOLKA,
  VAKHTA,
  ZAVKHOZ,
} from './cast/ch31'
import { LATECOMER, OSTAP_BAREFOOT, PREDKOM, UBORKA } from './cast/ch32'
import { ELEKTRIK, GELIKON, IPPOLIT_REGROWN, KLARNET, MUSICIAN, MUSICIAN_2, NACHALNIK } from './cast/ch33'
import { barminoShore, sloganTex, STRIP, SZ as BARMINO_SZ } from './parts/barmino'
import { chairShow } from './parts/cutaway'
import { BABY, DETI, Folk, MUZHIKI, PARNI, type FolkSpec } from './parts/folk'
import { gambsChair } from './parts/gambs'
import { kettle } from './parts/luggage'
import { bentChairTpl, deskTpl, officeMats, stackTpl, stamp } from './parts/office'
import { rod } from './parts/shapes'
import { chapter33, type Crew33 } from './parts/skr33'
import { plateTex } from './parts/town'
import { brass } from './parts/parade'
import { churn, puffSmoke, puffSteam, ROOMS, shipRig, SK, skryabin, type Skryabin } from './parts/skryabin'
import { lieGroup } from './parts/summer'
import { inHand } from './parts/town'
import { river } from './parts/volga'
import { Walker } from './parts/walker'

const D2R = Math.PI / 180
const { DECK, UP } = SK
const R = ROOMS

// ───────────── берега ─────────────

/** Тёмные очертания берега: лес, бугры, колокольня; огоньки деревень. Фактура повторяется вдоль реки. */
function bankTex(key: string, seed: number): THREE.CanvasTexture {
  return canvasTex(`stm-bank:${key}`, 2048, 256, (ctx, w, h, rnd) => {
    ctx.clearRect(0, 0, w, h)
    ctx.fillStyle = '#0e1012'
    ctx.beginPath()
    ctx.moveTo(0, h)
    let y = h * 0.62
    for (let x = 0; x <= w; x += 6) {
      y += (rnd() - 0.5) * 6 + Math.sin((x + seed * 97) * 0.004) * 0.9
      y = Math.max(h * 0.3, Math.min(h * 0.78, y))
      // лес — зубчатый край
      const tree = rnd() < 0.5 ? rnd() * 10 : 0
      ctx.lineTo(x, y - tree)
    }
    ctx.lineTo(w, h)
    ctx.fill()
    // колокольня и избы
    for (let i = 0; i < 3; i++) {
      const cx = ((i * 0.33 + seed * 0.17) % 1) * w
      const base = h * 0.6
      ctx.fillRect(cx - 4, base - 46, 8, 46)
      ctx.beginPath()
      ctx.moveTo(cx - 6, base - 46)
      ctx.lineTo(cx, base - 62)
      ctx.lineTo(cx + 6, base - 46)
      ctx.fill()
      for (let j = 0; j < 9; j++) {
        const hx = cx + 14 + j * 16
        ctx.fillRect(hx, base - 12, 12, 14)
        ctx.beginPath()
        ctx.moveTo(hx - 2, base - 12)
        ctx.lineTo(hx + 6, base - 19)
        ctx.lineTo(hx + 14, base - 12)
        ctx.fill()
        // огонёк в окне
        if ((j + i) % 3 !== 1) {
          ctx.fillStyle = '#f2c261'
          ctx.fillRect(hx + 3, base - 8, 6, 5)
          ctx.fillStyle = '#0e1012'
        }
      }
    }
  })
}

// ───────────── люди ─────────────

const STAND: Pose = { sit: false, legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], bow: 0, lean: 0, twist: 0, armL: ARMS.down, armR: ARMS.down, head: [0, 0, 0] }
const sitP = (seat: number, o: Pose = {}): Pose => ({ sit: true, seat, bow: 4, armL: ARMS.lap, armR: ARMS.lap, head: [0, 0, 0], ...o })

interface Act {
  d: Doll
  w: Walker
  st: string
  t0: number
}

/**
 * Двойник куклы с другой внешностью (флаг ix): пока on() — показывается вместо неё и каждый кадр повторяет её место
 * и позу; вещи из её рук переходят к нему. Сама кукла остаётся «на месте» для всей постановки (кадры, ходьба) —
 * у неё лишь спрятано тело.
 */
function lookTwin(k: Kit, src: Doll, look: DollLook, on: () => boolean): Doll {
  const d = doll(k, look, 0, 0, STAND)
  d.root.visible = false
  const hands = (from: Doll, to: Doll) => {
    for (const s of ['armL', 'armR'] as const) for (const c of [...from[s].c.children]) if (!(c instanceof THREE.LOD)) to[s].c.add(c)
  }
  k.anim((t) => {
    const use = on()
    src.pelvis.visible = !use
    hands(use ? src : d, use ? d : src)
    d.root.visible = use && src.root.visible
    if (!d.root.visible) return
    if (d.root.parent !== src.root.parent && src.root.parent) src.root.parent.add(d.root)
    d.root.position.copy(src.root.position)
    d.root.rotation.copy(src.root.rotation)
    Object.assign(d.v, src.v)
    d.sway = src.sway
    d.life = src.life
    d.update(t, 0)
  })
  return d
}

interface People31 {
  ipp: Act
  ostap: Act
  typ: Act[]
  tea: Act[]
  simb: Act
  mura: Act
  bal: Act
  zvuk: Act[]
}

function people(k: Kit, views: Record<string, View3D>, regrown: () => boolean): People31 {
  let clock = 0
  const mk = (look: Parameters<typeof doll>[1], parent?: THREE.Object3D): Act => {
    const d = doll(k, look, 0, 0, STAND, parent ? { parent } : {})
    d.root.visible = false
    return { d, w: new Walker(d), st: '?', t0: 0 }
  }
  const at = (a: Act, p: V3, turn: number, pose: Pose) => {
    a.w.active = false
    a.d.root.visible = true
    a.d.root.position.set(p[0], p[1], p[2])
    a.d.root.rotation.set(0, 0, 0)
    a.d.v.turn = turn
    a.d.set(pose)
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

  // машинистки — в своей каюте за ундервудами
  const tx = (R.typ.x0 + R.typ.x1) / 2
  const typ = [mk(TYPIST_A), mk(TYPIST_B)]
  const typing: Pose = { armL: [62, -14, 96, -40], armR: [62, 14, 96, -40], head: [0, 16, 0] }
  // члены тиражной комиссии — чай на верхней палубе: столик, стаканы в подстаканниках, самовар
  const tea = [mk(CHLENKOM), mk(CHLENKOM_2)]
  const teaG = k.group(-13.2, UP, -2.95)
  const wood = k.mat('#6a4a2e', { rough: 0.6 })
  k.cyl(0.32, 0.32, 0.03, wood, 0, 0.7, 0, { parent: teaG, seg: 16 })
  k.cyl(0.03, 0.05, 0.7, wood, 0, 0, 0, { parent: teaG, seg: 8 })
  const sam = k.group(0.08, 0.73, -0.05, { parent: teaG })
  k.lathe([[0.05, 0], [0.09, 0.03], [0.12, 0.12], [0.13, 0.24], [0.09, 0.3], [0.04, 0.34], [0.03, 0.42]], brass(k), 0, 0, 0, { parent: sam })
  k.cyl(0.035, 0.03, 0.05, brass(k), 0, 0.42, 0, { parent: sam, seg: 8 })
  for (const [x, z] of [
    [-0.16, 0.1],
    [0.14, 0.14],
  ]) {
    k.cyl(0.032, 0.028, 0.09, k.mat('#c8d8d8', { rough: 0.05, transparent: true, opacity: 0.6 }), x, 0.73, z, { parent: teaG, seg: 10, cast: false })
    k.cyl(0.036, 0.032, 0.05, k.mat('#b8b0a0', { rough: 0.3, metal: 0.8 }), x, 0.73, z, { parent: teaG, seg: 10, cast: false })
  }
  // местком на носу: председатель и «суровые участники заседания» на комингсе люка
  const mest = mk(MESTKOM)
  const mesty = MESTKOMETS.map((L) => mk(L))
  const papers = k.group(20.9, DECK + 0.43, -0.4)
  k.box(0.3, 0.01, 0.22, k.mat('#efe6d0', { rough: 0.9 }), 0, 0, 0, { parent: papers, cast: false })
  k.box(0.3, 0.01, 0.22, k.mat('#e8dfc8', { rough: 0.9 }), 0.05, 0.012, 0.04, { parent: papers, cast: false, ry: 12 })
  // X. Иванов за пианино
  const ivan = mk(IVANOV)
  // Мура и виртуоз-балалаечник
  const mura = mk(MURA)
  const bal = mk(BALALAECHNIK)
  k.talker('balalaechnik', bal.d)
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
  // Симбиевич-Синдиевич у поручней левого борта
  const simb = mk(SIMBIEVICH)
  // звуковое оформление на кормовой скамье — с аптекарскими и пивными принадлежностями
  const zvuk = ZVUK.map((L) => mk(L))
  zvuk.forEach((a, i) => {
    const h = inHand(k, a.d, 'R', 0, -0.07, 0.04)
    if (i === 0 || i === 3) {
      k.cyl(0.022, 0.022, 0.34, brass(k), 0, -0.22, 0.02, { parent: h, seg: 8, cast: false })
      k.lathe([[0.02, 0], [0.035, 0.05], [0.06, 0.09]], brass(k), 0.0, -0.3, 0.04, { parent: h }).rotation.x = Math.PI * 0.7
    } else if (i === 1) {
      for (const dx of [-0.03, 0.03]) k.cyl(0.026, 0.026, 0.2, k.mat('#3a5a3a', { rough: 0.1, metal: 0.2 }), dx, -0.16, 0.02, { parent: h, seg: 8, cast: false })
    } else {
      k.cyl(0.06, 0.055, 0.14, k.mat('#efece4', { rough: 0.3 }), 0, -0.12, 0.03, { parent: h, seg: 12, cast: false })
      const hose = k.cyl(0.008, 0.008, 0.3, k.mat('#b8281c', { rough: 0.5 }), 0.03, -0.38, 0.06, { parent: h, seg: 5, cast: false })
      hose.rotation.z = 0.3
    }
  })
  // Остап на кожаном диване, Ипполит Матвеевич перед ним; режиссёр спит
  const O = R.ostap
  const ostap = mk(OSTAP_DANDY)
  const ipp = mk(IPPOLIT_LAWN)
  k.talker('ostap', ostap.d)
  k.talker('ipp', ipp.d)
  k.talker('ipp', lookTwin(k, ipp.d, IPPOLIT_REGROWN, regrown))
  const sofaBed = lieGroup(k, (O.x0 + O.x1) / 2 + 0.78, DECK + 0.02 + 0.44 + 0.13, O.z0 + 0.5, 90)
  const sestrin = mk(SESTRIN)
  const bunkBed = lieGroup(k, R.dir.x0 + 0.12, DECK + 0.02 + 0.56 + 0.13, R.dir.z0 + 0.43, -90)
  // капитан на мостике
  const cap = mk(CAPTAIN)

  const bench = (i: number): [number, number, number] => {
    const a = -Math.PI / 2 + (i / 8) * Math.PI
    const x = -21.8 - Math.cos(a) * 3.05
    const z = Math.sin(a) * 3.05
    return [x, z, Math.atan2(-21.0 - x, -z) / D2R]
  }

  let f: Flags = {}
  const apply = () => {
    const tSt = f.typ === '1' ? 'type' : f.sleep === '1' ? 'sleep' : 'x'
    typ.forEach((a, i) => {
      if (!enter(a, tSt)) return
      if (tSt === 'type') at(a, [tx + (i ? 0.73 : -0.73), DECK + 0.02, 1.6], 180, sitP(0.49, typing))
      // «голубицы из машинного бюро» спят, уронив голову на руки у ундервудов
      else if (tSt === 'sleep') at(a, [tx + (i ? 0.73 : -0.73), DECK + 0.02, 1.6], 180, sitP(0.49, { bow: 40, armL: [70, -20, 120, -60], armR: [70, 20, 120, -60], head: [i ? 20 : -20, 30, i ? 12 : -12] }))
      else hide(a)
    })
    const teaSt = f.tea === '1' ? 'tea' : 'x'
    tea.forEach((a, i) => {
      if (!enter(a, teaSt)) return
      if (teaSt === 'tea') at(a, [-13.2 + (i ? 0.62 : -0.62), UP, -3.62], i ? -20 : 15, sitP(0.46, i ? { armR: [70, -10, 110, -20], head: [0, 10, 0] } : { armL: [60, 10, 100, -20], head: [-20, 4, 0] }))
      else hide(a)
    })
    teaG.visible = teaSt === 'tea'
    const m = f.mestkom ?? ''
    if (enter(mest, m || 'x')) {
      if (m === 'speech') at(mest, [22.4, DECK, -0.9], -110, { ...STAND, armR: [100, -20, 40, 0], head: [0, -4, 0] })
      else if (m === 'sing') at(mest, [22.4, DECK, -0.9], -110, { ...STAND, armR: [130, -10, 30, 0], armL: [60, 20, 40, 0], head: [0, -24, 0] })
      else if (m === 'resolution') at(mest, [21.7, DECK, -0.4], -95, { ...STAND, bow: 26, armR: ARMS.reach, armL: ARMS.front })
      else hide(mest)
    }
    mesty.forEach((a, i) => {
      if (!enter(a, m || 'x')) return
      if (m) at(a, [20.95, DECK, i ? 0.55 : -0.85], 85 + i * 10, sitP(0.43, m === 'sing' ? { head: [0, -14, 0], armL: [40, 10, 60, -20] } : m === 'resolution' ? { bow: 20, armR: ARMS.reach } : {}))
      else hide(a)
    })
    papers.visible = m === 'resolution'
    const pSt = f.piano === '1' ? 'play' : 'x'
    if (enter(ivan, pSt)) pSt === 'play' ? at(ivan, [R.hall.x0 + 1.08, DECK + 0.02, 2.35], -90, sitP(0.47, { armL: [62, -18, 70, -30], armR: [62, 18, 70, -30], head: [0, 10, 0] })) : hide(ivan)
    const mSt = f.mura ?? ''
    if (enter(mura, mSt || 'x')) {
      if (mSt === 'walk') {
        mura.d.root.visible = true
        mura.d.set({ ...STAND, armL: [20, 20, 30, 0], armR: [30, -10, 50, 0], head: [-30, -10, 0] })
        mura.w.start(
          [
            [-6, UP, 3.0],
            [9, UP, 3.0],
            [9.4, UP, 1.9],
            [-6, UP, 2.0],
            [-6.4, UP, 3.0],
          ],
          0.55,
          0,
          { hop: 0.02, roll: 0.05 },
        )
      } else hide(mura)
    }
    if (enter(bal, mSt || 'x')) {
      if (mSt === 'walk') {
        bal.d.root.visible = true
        bal.d.set({ ...STAND, bow: 8, armL: [40, 10, 70, -20], armR: [60, -20, 70, -20], head: [0, -6, 0] })
        bal.w.start(
          [
            [-7.2, UP, 3.0],
            [7.8, UP, 3.0],
            [9.4, UP, 1.9],
            [-4.8, UP, 2.0],
            [-6.4, UP, 3.0],
          ],
          0.55,
          0.6,
          { hop: 0.02, roll: 0.05 },
        )
      } else if (mSt === 'sleep') at(bal, [1.4, UP, 3.0], 160, { ...STAND, bow: 10, armL: [40, 10, 70, -20], armR: [60, -20, 70, -20], head: [0, 14, 0] })
      else hide(bal)
    }
    const sSt = f.simb ?? ''
    if (enter(simb, sSt || 'x')) {
      const p: V3 = [2.0, UP, -3.55]
      if (sSt === 'sky') at(simb, p, 180, { ...STAND, armL: [70, 20, 40, 0], armR: [70, -20, 40, 0], head: [0, -42, 0] })
      else if (sSt === 'hands') at(simb, p, 180, { ...STAND, armL: [70, -10, 70, -60], armR: [70, 10, 70, -60], head: [0, 26, 0] })
      else if (sSt === 'calm') at(simb, p, 200, { ...STAND, armL: [60, 20, 40, 0], armR: ARMS.back, head: [0, -10, 0] })
      else hide(simb)
    }
    const zSt = f.zvuk ?? (f.sleep === '1' ? 'sleep' : '')
    zvuk.forEach((a, i) => {
      if (!enter(a, zSt || 'x')) return
      if (zSt === 'sleep') {
        // «гиены и шакалы звукового оформления» спят вповалку на кормовой скамье
        const [x, z, turn] = bench(i + 2)
        at(a, [x, DECK, z], turn, sitP(0.46, { bow: 26, lean: (i % 2 ? 1 : -1) * 12, armR: ARMS.lap, armL: ARMS.lap, head: [(i % 2 ? 1 : -1) * 20, 34, (i % 2 ? 1 : -1) * 18] }))
      } else if (zSt) {
        const [x, z, turn] = bench(i + 2)
        at(a, [x, DECK, z], turn, sitP(0.46, { armR: [70, -10, 60, -20], armL: [50, 10, 60, -20] }))
      } else hide(a)
    })
    const oSt = f.ostap ?? ''
    if (enter(ostap, oSt || 'x')) {
      if (oSt === 'sofa') {
        sofaBed.add(ostap.d.root)
        ostap.d.root.position.set(0, 0, 0)
        ostap.d.root.visible = true
        ostap.w.active = false
        ostap.d.v.turn = 0
        ostap.d.set({ ...STAND, armL: [10, -20, 120, -60], armR: [30, 30, 140, -40], head: [16, 30, 0] })
      } else hide(ostap)
    }
    if (enter(ipp, f.ipp === 'cabin' ? 'cabin' : 'x')) f.ipp === 'cabin' ? at(ipp, [O.x1 - 0.55, DECK + 0.02, 1.75], -120, sitP(0.49, { armL: ARMS.lap, armR: [40, -10, 70, -20], head: [-10, 6, 0] })) : hide(ipp)
    if (enter(sestrin, f.sestrin === 'sleep' ? 'sleep' : 'x')) {
      if (f.sestrin === 'sleep') {
        bunkBed.add(sestrin.d.root)
        sestrin.d.root.position.set(0, 0, 0)
        sestrin.d.root.visible = true
        sestrin.d.v.turn = 0
        sestrin.d.set({ ...STAND, armL: [10, 10, 60, -40], armR: [20, -10, 100, -60], head: [20, 0, 0] })
      } else hide(sestrin)
    }
    // капитан: на крыле мостика; «перед капитанской рубкой кого-то распекали» — у рубки; ночью и на тираже — нет
    const cSt = f.captain === 'off' || f.sleep === '1' ? 'off' : f.office === '1' ? 'scold' : 'bridge'
    if (enter(cap, cSt)) {
      if (cSt === 'bridge') at(cap, [15.8, UP, 5.2], 90, { ...STAND, armL: ARMS.back, armR: ARMS.back })
      else if (cSt === 'scold') at(cap, [11.0, UP, 0.6], -135, { ...STAND, bow: -4, armR: [100, -20, 40, 0], armL: ARMS.back, head: [0, -6, 0] })
      else hide(cap)
    }
  }
  k.flagHooks.push((fl) => {
    f = fl
    apply()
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

  k.anim((t, dt) => {
    clock = t
    for (const a of [mura, bal]) {
      a.w.update(dt)
      // гуляют по кругу
      if (a.st === 'walk' && !a.w.active) a.w.start(a.w.path, 0.55, 0.3, { hop: 0.02, roll: 0.05 })
    }
    // машинистки стучат
    typ.forEach((a, i) => {
      if (a.st !== 'type') return
      a.d.v.armL2 = 96 + Math.max(0, Math.sin(t * 13 + i)) * 14
      a.d.v.armR2 = 96 + Math.max(0, Math.sin(t * 11 + i * 2)) * 14
    })
    // председатель поёт — рука ходит
    if (mest.st === 'sing') {
      mest.d.v.armR0 = 120 + Math.sin(t * 1.6) * 20
      if (Math.sin(t * 2.3) > -0.3) mest.d.say(0.2)
      mesty.forEach((a) => Math.sin(t * 1.4) > 0.4 && a.d.say(0.2))
    }
    // пианист
    if (ivan.st === 'play') {
      ivan.d.v.armL2 = 70 + Math.sin(t * 5) * 10
      ivan.d.v.armR2 = 70 + Math.sin(t * 6.3 + 1) * 10
      ivan.d.v.headZ = Math.sin(t * 0.8) * 8
    }
    // звуковое оформление репетирует
    if (zvuk[0].st === 'play')
      zvuk.forEach((a, i) => {
        a.d.v.armR0 = 80 + Math.max(0, Math.sin(t * 7 + i * 1.3)) * 50
        a.d.v.armL0 = 60 + Math.max(0, Math.sin(t * 6 + i)) * 30
      })
    // капитан распекает — рука ходит
    if (cap.st === 'scold') {
      cap.d.v.armR0 = 90 + Math.sin(t * 3.1) * 30
      if (Math.sin(t * 4.3) > -0.3) cap.d.say(0.2)
    }
    // виртуоз бормочет
    if (bal.st === 'walk' && Math.sin(t * 1.7) > 0) bal.d.say(0.2)
    frame(bal.d, 'balalaechnik', { w: 3.2, h: 2.6, yaw: 30, pitch: 4 })
    frame(mura.d, 'mura', { w: 5.6, h: 3.8, yaw: 30, pitch: 10 })
    if (ipp.st === 'cabin') frame(ipp.d, 'ipp', { w: 2.4, h: 2.0, yaw: -24, pitch: 8 })
  })
  return { ipp, ostap, typ, tea, simb, mura, bal, zvuk }
}

// ───────────── глава XXXII: служба, лозунг, кража стула, ночь ─────────────

/** Бумажка с текстом лозунга, по которой Остап «поминутно сверялся». */
function noteTex(): THREE.CanvasTexture {
  return canvasTex('stm32-note', 256, 180, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#ece4cc'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = 'rgba(90,110,160,0.35)'
    for (let y = 30; y < h; y += 22) {
      ctx.beginPath()
      ctx.moveTo(8, y)
      ctx.lineTo(w - 8, y)
      ctx.stroke()
    }
    ctx.fillStyle = '#2a2a3a'
    ctx.font = "italic 600 19px 'Old Standard TT', Georgia, serif"
    const lines = ['Все — на тираж!', 'Каждый трудящийся', 'должен иметь в кармане', 'облигацию госзайма']
    lines.forEach((l, i) => ctx.fillText(l, 14 + (i % 2) * 6, 46 + i * 34))
    for (let i = 0; i < 5; i++) {
      ctx.fillStyle = `rgba(120,90,40,${0.06 + rnd() * 0.08})`
      ctx.beginPath()
      ctx.ellipse(rnd() * w, rnd() * h, 10 + rnd() * 30, 6 + rnd() * 18, rnd() * 3, 0, Math.PI * 2)
      ctx.fill()
    }
  })
}

/** Плоская табличка-эмаль на стене (лицом к +Z группы). */
function wallPlate(k: Kit, label: string, w: number, h: number, x: number, y: number, z: number, ry: number, parent?: THREE.Object3D): THREE.Group {
  const g = k.group(x, y, z, { parent, ry })
  k.box(w + 0.02, h + 0.02, 0.008, k.mat('#141a24', { rough: 0.5, metal: 0.3 }), 0, -h / 2 - 0.01, 0.004, { parent: g, cast: false })
  k.plane(w, h, k.mat('#ffffff', { map: plateTex(`stm32-${label}`, label, w, h), rough: 0.35, metal: 0.1 }), 0, 0, 0.013, { parent: g })
  return g
}

interface People32 {
  ostap: Act
  ipp: Act
  ippTwin: Doll
  courier: Act
  teaW: Act
  late: Act
  runW: Act
  sailor: Act
  predkom: Act
  zav: Act
}

function people32(k: Kit, S: Skryabin, views: Record<string, View3D>, regrown: () => boolean): People32 {
  let clock = 0
  const mk = (look: Parameters<typeof doll>[1], parent?: THREE.Object3D): Act => {
    const d = doll(k, look, 0, 0, STAND, parent ? { parent } : {})
    d.root.visible = false
    return { d, w: new Walker(d), st: '?', t0: 0 }
  }
  const at = (a: Act, p: V3, turn: number, pose: Pose) => {
    a.w.active = false
    a.d.root.visible = true
    a.d.root.position.set(p[0], p[1], p[2])
    a.d.root.rotation.set(0, 0, 0)
    a.d.v.turn = turn
    a.d.set(pose)
  }
  const go = (a: Act, path: V3[], speed: number, end: { turn?: number; pose?: Pose; hide?: boolean } = {}, pose: Pose = STAND, o: { hop?: number; delay?: number } = {}) => {
    a.d.root.visible = true
    a.d.set(pose)
    a.w.start(path, speed, o.delay ?? 0, { hop: o.hop ?? 0.03, roll: 0.06 })
    a.w.done = () => {
      if (end.turn !== undefined) a.d.v.turn = end.turn
      a.d.set(end.pose ?? STAND)
      if (end.hide) a.d.root.visible = false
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
  const RUNP: Pose = { ...STAND, bow: 12, armL: [40, 12, 70, 0], armR: [-20, 12, 70, 0] }
  const BENT: Pose = { ...STAND, bow: 44, armR: [70, -6, 30, -10], armL: [30, 10, 60, -20], head: [0, 20, 0] }

  // ── концессионеры ──
  const ostap = mk(OSTAP_BAREFOOT)
  const ipp = mk(IPPOLIT_LAWN)
  k.talker('ostap', ostap.d)
  k.talker('ipp', ipp.d)
  const ippTwin = lookTwin(k, ipp.d, IPPOLIT_REGROWN, regrown)
  k.talker('ipp', ippTwin)
  // кисть с белилами — у Остапа в правой руке; плоскогубцы — в левой
  const brush = inHand(k, ostap.d, 'R', 0, -0.05, 0.05, [-30, 0, 0])
  k.cyl(0.012, 0.012, 0.3, k.mat('#8a6a46', { rough: 0.6 }), 0, -0.05, 0, { parent: brush, seg: 6, cast: false })
  k.box(0.05, 0.08, 0.02, k.mat('#ece6d8', { rough: 0.9 }), 0, -0.13, 0, { parent: brush, cast: false })
  const pliers = inHand(k, ostap.d, 'L', 0, -0.05, 0.04, [-40, 0, 0])
  const steel = k.mat('#6a6c70', { rough: 0.35, metal: 0.8 })
  for (const s of [-1, 1]) rod(k, [s * 0.012, 0.06, 0], [s * 0.004, -0.12, 0.01], 0.007, steel, pliers, 5)
  // стул в руке (держит за спинку)
  const carrier = inHand(k, ostap.d, 'R', 0, -0.02, 0.0)
  const handChair = gambsChair(k, 0, 0, 0, { parent: carrier })
  handChair.group.position.set(0.0, -0.98, -0.12)
  handChair.group.rotation.set(0, Math.PI / 2, 0.12)
  k.bake(handChair.group)
  carrier.visible = false
  // чайник с горячей водой у Кисы, бумажный кулёк с краской
  const kettleHand = inHand(k, ipp.d, 'R', 0, -0.02, 0.04)
  kettle(k, kettleHand, 0, -0.18, 0.02, '#b87a3a')
  const bag = inHand(k, ipp.d, 'R', 0, -0.04, 0.05, [-60, 0, 0])
  k.box(0.1, 0.14, 0.07, k.mat('#c8b890', { rough: 0.95 }), 0, -0.07, 0, { parent: bag, cast: false })
  kettleHand.visible = bag.visible = false

  // ── плавучая канцелярия ──
  const OM = officeMats(k)
  const clerkA = mk(MESTKOMETS[0])
  const clerkB = mk(TYPIST_B)
  const late = mk(LATECOMER)
  const folio = inHand(k, late.d, 'L', 0, -0.06, 0.04)
  k.box(0.36, 0.26, 0.05, k.mat('#5a3e2a', { rough: 0.6 }), 0, -0.13, 0, { parent: folio })
  const courier = mk(MESTKOMETS[1])
  const broom = inHand(k, courier.d, 'R', 0, -0.03, 0.03, [-20, 0, 0])
  k.cyl(0.014, 0.014, 1.2, k.mat('#a8906a', { rough: 0.7 }), 0, -0.85, 0, { parent: broom, seg: 6, cast: false })
  k.box(0.32, 0.12, 0.06, k.mat('#7a5a34', { rough: 0.95 }), 0, -0.95, 0, { parent: broom, cast: false })
  const teaW = mk(UBORKA)
  const tray = k.group(0, 0, 0, { parent: teaW.d.torso })
  tray.position.set(0, 0.06, 0.3)
  k.box(0.42, 0.015, 0.3, k.mat('#8a8478', { rough: 0.3, metal: 0.6 }), 0, 0, 0, { parent: tray, cast: false })
  for (const [x, z] of [
    [-0.12, -0.07],
    [0.0, 0.07],
    [0.12, -0.06],
    [0.12, 0.08],
  ]) {
    k.cyl(0.03, 0.027, 0.09, k.mat('#c8d8d8', { rough: 0.05, transparent: true, opacity: 0.6 }), x, 0.015, z, { parent: tray, seg: 10, cast: false })
    k.cyl(0.034, 0.03, 0.05, k.mat('#b8b0a0', { rough: 0.3, metal: 0.8 }), x, 0.015, z, { parent: tray, seg: 10, cast: false })
  }
  const runW = mk(UBORKA)
  const sheaf = inHand(k, runW.d, 'R', 0, -0.05, 0.05)
  k.box(0.22, 0.012, 0.3, k.mat('#efe8d6', { rough: 0.9 }), 0, -0.02, 0.04, { parent: sheaf, cast: false })
  const registrar = mk(ESPANOLKA)
  const sailor = mk(VAKHTA)
  // регистратура — стол у передней стены зала, на носу; эмалированная табличка над ним
  const regG = k.group(0, 0, 0)
  stamp(k, 'stm32-desk', deskTpl(OM, 1.3, 0.7), [{ x: 17.0, z: 0, y: DECK, turn: 90 }], regG)
  stamp(k, 'stm32-bent', bentChairTpl(OM), [{ x: 16.45, z: 0.0, y: DECK, turn: 90 }], regG)
  stamp(k, 'stm32-stack', stackTpl(OM, 0.3, 0.22, 7), [{ x: 17.05, z: -0.35, y: DECK + 0.77, turn: 80 }], regG)
  // «ВСЕ СПРАВКИ В РЕГИСТРАТУРЕ» — табличка из тех, что навешивал гражданин с эспаньолкой (гл. XXXI)
  wallPlate(k, 'ВСЕ СПРАВКИ В РЕГИСТРАТУРЕ', 1.2, 0.2, SK.T1 + 0.112, DECK + 2.1, 0, 90, regG)
  // табличка на двери режиссёра: «Ник. Сестрин / Режиссёр театра «Колумба»» — имя над должностью
  wallPlate(k, 'НИК. СЕСТРИН', 0.5, 0.12, -10.75 + 0.038 + 0.004 + 0.052, DECK + 0.02 + 1.86, 1.6, 90)

  // ── тиражный зал: барминцы на скамьях, комиссия на эстраде ──
  const hallFolk = new Folk(k, 34, S.root)
  const villagers: FolkSpec[] = [...MUZHIKI, ...BABY, ...DETI, ...PARNI]
  let vi = 0
  for (const xb of [12.45, 11.5, 10.55])
    for (const zb of [-1.6, 1.2])
      for (const dz of [-0.78, -0.26, 0.26, 0.78]) hallFolk.add(villagers[(vi++ * 5) % villagers.length], xb + 0.02, DECK + 0.02, zb + dz, 90 + Math.sin(vi) * 6, 0.47)
  for (let i = 0; i < 8; i++) hallFolk.add(villagers[(vi++ * 3) % villagers.length], 9.95 + (i % 2) * 0.25, DECK + 0.02, -2.6 + i * 0.74, 90 + Math.sin(i * 2) * 10)
  hallFolk.visible = false
  const kom = [mk(CHLENKOM), mk(CHLENKOM_2), mk(PREDKOM)]
  const token = inHand(k, kom[0].d, 'R', 0, -0.05, 0.05)
  k.cyl(0.035, 0.035, 0.012, k.mat('#e8dcc0', { rough: 0.6 }), 0, 0, 0, { parent: token, rx: 90, seg: 10, cast: false })

  // ── полоса кумача на верхней палубе, бумажка, ведерко, клей на примусе, чайник ──
  const stripMats = new Map<string, THREE.Material>()
  const smat = (st: 'bad' | 'flip' | 'lines' | 'letters' | 'done') => {
    let m = stripMats.get(st)
    if (!m) stripMats.set(st, (m = k.mat('#ffffff', { map: sloganTex(st), rough: 0.92 })))
    return m
  }
  const SX0 = -15.8
  const SZ0 = 2.3
  const strip = k.plane(STRIP.w, STRIP.h, smat('bad'), SX0, UP + 0.006, SZ0, { rx: -90 })
  strip.receiveShadow = true
  const kit = k.group(0, UP, 0)
  k.plane(0.21, 0.15, k.mat('#ffffff', { map: noteTex(), rough: 0.9 }), -12.3, 0.005, 1.25, { parent: kit, rx: -90, rz: 12 })
  const zinc = k.mat('#8a8e8e', { rough: 0.4, metal: 0.6 })
  const bucket = k.group(-12.9, 0, 1.0, { parent: kit })
  k.cyl(0.13, 0.11, 0.26, zinc, 0, 0, 0, { parent: bucket, seg: 16 })
  k.cyl(0.118, 0.118, 0.01, k.mat('#efe8dc', { rough: 0.6 }), 0, 0.2, 0, { parent: bucket, seg: 16, cast: false })
  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.006, 4, 16, Math.PI), zinc)
  handle.position.y = 0.26
  bucket.add(handle)
  // примус с банкой клея
  const primus = k.group(-13.45, 0, 0.72, { parent: kit })
  k.cyl(0.09, 0.1, 0.12, k.mat('#c9a24a', { rough: 0.3, metal: 0.8 }), 0, 0, 0, { parent: primus, seg: 12 })
  for (let i = 0; i < 3; i++) rod(k, [Math.cos(i * 2.1) * 0.08, 0.12, Math.sin(i * 2.1) * 0.08], [Math.cos(i * 2.1) * 0.06, 0.3, Math.sin(i * 2.1) * 0.06], 0.006, k.mat('#2a2826', { metal: 0.6 }), primus, 4)
  k.cyl(0.075, 0.07, 0.11, k.mat('#5a4a3a', { rough: 0.5, metal: 0.3 }), 0, 0.3, 0, { parent: primus, seg: 12 })
  kettle(k, kit, -13.8, 0, 1.25, '#b87a3a', 30)
  // кисти и банка с белилами у полосы
  k.cyl(0.07, 0.07, 0.14, k.mat('#d8d4c8', { rough: 0.4, metal: 0.5 }), -14.1, 0, 1.55, { parent: kit, seg: 12 })
  k.bake(kit)
  kit.visible = false
  // вымеленная веревочка: две линии вдоль полосы (её держат за концы)
  const cordM = k.mat('#f2ece0', { rough: 0.8 })
  const cords = [0, 1].map((i) => rod(k, [SX0 - STRIP.w / 2 - 0.3, UP + 0.03, SZ0 + (i ? 0.2 : -0.2)], [SX0 + STRIP.w / 2 + 0.3, UP + 0.03, SZ0 + (i ? 0.2 : -0.2)], 0.004, cordM, undefined, 4))
  for (const c of cords) c.visible = false
  // чих: облачко сухой краски над ведерком
  const sneeze = k.puff('#efe8dc', 0.5, -12.9, UP + 0.45, 1.0, 0)
  sneeze.material.depthWrite = false

  // ── стул на корме: фанера и кумач ──
  const CH: V3 = [-20.3, UP, -1.6]
  const deckChair = gambsChair(k, CH[0], CH[2], 90, { ripped: true })
  deckChair.group.position.y = UP
  const ply = k.mat('#c8b48a', { rough: 0.85 })
  const red = k.mat('#b8281c', { rough: 0.85, side: THREE.DoubleSide })
  const tent = k.group(CH[0], UP, CH[2])
  for (const sd of [-1, 1]) {
    const sh = k.box(1.3, 0.012, 0.95, ply, 0, 0, 0, { parent: tent })
    sh.geometry.translate(0, 0, (sd * 0.95) / 2)
    sh.position.set(0, 0.76, 0)
    sh.rotation.x = sd * 0.9
  }
  const endSheet = k.box(0.012, 0.8, 0.9, ply, 0.68, 0, 0, { parent: tent })
  endSheet.rotation.z = 0.12
  const drape = new THREE.PlaneGeometry(1.4, 0.7, 12, 4)
  const drapeM = new THREE.Mesh(drape, red)
  drapeM.position.set(0.1, 0.62, 0.18)
  drapeM.rotation.set(-0.95, 0.15, 0)
  drapeM.castShadow = true
  tent.add(drapeM)
  const drape0 = Float32Array.from(drape.attributes.position.array as Float32Array)
  const stack = k.group(-19.0, UP, -2.95, { ry: 14 })
  for (let i = 0; i < 4; i++) k.box(1.25, 0.012, 0.95, ply, 0, i * 0.014, 0, { parent: stack, ry: i * 4 })
  k.plane(1.0, 0.5, red, 0.1, 0.07, 0.1, { parent: stack, rx: -90, rz: 20 })

  // ── недоделанный транспарант: рама и чистый лист картона у светового люка салона ──
  const tg = k.group(-18.6, UP, -3.28)
  tg.rotation.x = -0.6
  const lath = k.mat('#8a6a46', { rough: 0.8 })
  k.plane(2.0, 1.22, k.mat('#cfc2a4', { rough: 0.95 }), 0, 0.67, 0.0, { parent: tg })
  for (const [w, h, x, y] of [
    [2.12, 0.06, 0, 0.03],
    [2.12, 0.06, 0, 1.28],
    [0.06, 1.31, -1.03, 0.03],
    [0.06, 1.31, 1.03, 0.03],
    [0.04, 1.26, 0, 0.06],
  ] as const)
    k.box(w, h, 0.04, lath, x, y, -0.03, { parent: tg })
  tg.visible = false

  // ── берег Бармина за левым бортом (строится, когда понадобится) ──
  let shoreG: THREE.Group | null = null

  // ── зеркало в конце коридора — настоящее (только на строках коридора) ──
  const mirror = new Reflector(new THREE.PlaneGeometry(0.86, 2.1), { textureWidth: 384, textureHeight: 896, color: 0x8a8478, clipBias: 0.003, multisample: 0 })
  mirror.position.set(-10.2, DECK + 0.45 + 1.12, -3.2 + 0.038 + 0.004 + 0.022 + 0.004)
  S.root.add(mirror)
  mirror.visible = false

  // ── лозунг на поручнях левой галереи ──
  const slogan = k.group(0, 0, 0, { parent: S.root })
  k.plane(STRIP.w, STRIP.h, k.mat('#ffffff', { map: sloganTex('done'), rough: 0.9, side: THREE.DoubleSide }), -14, DECK + 0.62, -(SK.HB + 0.03), { parent: slogan, ry: 180 })
  slogan.visible = false

  const RUN_PATH: V3[] = [
    [17.3, DECK, 1.0],
    [17.4, DECK, -2.6],
    [15.8, DECK, -3.76],
    [-18.7, DECK, -3.76],
    [-19.4, DECK, -3.6],
    [-19.4, DECK, -2.7],
  ]
  // толстяк-завхоз
  const zav = mk(ZAVKHOZ)
  k.talker('zavkhoz', zav.d)

  let f: Flags = {}
  const apply = () => {
    // Остап
    const o = f.ostap ?? ''
    const ostap32 = o && o !== 'sofa'
    brush.visible = ['paint', 'flip', 'lines', 'letters'].includes(o)
    pliers.visible = ['rip', 'hand', 'found'].includes(o)
    carrier.visible = (f.chair ?? '') === 'hand'
    if (enter(ostap, ostap32 ? o : 'x')) {
      switch (o) {
        case 'paint':
          ostap.d.root.visible = true
          ostap.d.set(BENT)
          ostap.w.start(
            [
              [-11.0, UP, 1.72],
              [-20.5, UP, 1.72],
              [-20.6, UP, 2.95],
              [-11.0, UP, 2.95],
              [-10.9, UP, 1.8],
            ],
            0.45,
            0,
            { hop: 0.0, roll: 0.03 },
          )
          break
        case 'flip':
          at(ostap, [SX0 - STRIP.w / 2 - 0.35, UP, SZ0], 90, { ...STAND, bow: 40, armL: [70, -10, 30, 0], armR: [70, 10, 30, 0], head: [0, 14, 0] })
          break
        case 'lines':
          at(ostap, [SX0 - STRIP.w / 2 - 0.35, UP, SZ0], 90, { ...STAND, bow: 52, armL: [70, 20, 20, 0], armR: [70, -20, 20, 0], head: [0, 20, 0] })
          break
        case 'letters':
          at(ostap, [-17.6, UP, SZ0 - 0.62], 10, { ...STAND, bow: 56, armR: [76, -8, 26, -10], armL: [20, 14, 60, -20], head: [0, 30, 0] })
          break
        case 'peek':
          at(ostap, [10.3, DECK, 3.72], 200, { ...STAND, bow: 8, armL: [40, 10, 70, -20], armR: ARMS.down, head: [-14, 6, 0] })
          break
        case 'whisper':
          at(ostap, [-9.85, DECK, 3.72], -90, { ...STAND, bow: 16, armR: [50, -10, 60, -20], head: [0, 10, 0] })
          break
        case 'corr':
          go(ostap, [
            [-10.2, DECK, 3.9],
            [-10.2, DECK, 2.6],
            [-10.15, DECK, 1.6],
          ], 1.6, { turn: -90, pose: { ...STAND, bow: 6, head: [0, -6, 0] } }, RUNP, { hop: 0.05 })
          break
        case 'read':
          at(ostap, [-10.15, DECK, 1.6], -90, { ...STAND, bow: 10, armL: ARMS.back, armR: ARMS.back, head: [0, -8, 0] })
          break
        case 'dir':
          at(ostap, [-12.1, DECK + 0.02, 2.15], 180, { ...STAND, bow: 36, armR: [60, -10, 40, 0], armL: [60, 10, 40, 0] })
          break
        case 'chair':
          go(ostap, [
            [-10.2, DECK, 1.2],
            [-10.2, DECK, 2.9],
            [-10.2, DECK, 3.95],
          ], 1.5, { turn: 0 }, { ...RUNP, armR: [6, 10, 10, 0] }, { hop: 0.05 })
          break
        case 'out':
          go(ostap, [
            [-10.2, DECK, 3.78],
            [13.8, DECK, 3.78],
          ], 3.2, { turn: 90 }, { ...RUNP, armR: [6, 10, 10, 0] }, { hop: 0.06, delay: 0.6 })
          break
        case 'ladder':
          go(ostap, [
            [14.6, DECK, 3.78],
            [17.6, DECK, 2.9],
            [18.9, DECK, 2.7],
            [16.4, UP, 2.7],
          ], 1.6, { turn: -90 }, { ...RUNP, armR: [6, 10, 10, 0] }, { hop: 0.04 })
          break
        case 'bridge':
          go(ostap, [
            [16.3, UP, 2.7],
            [15.4, UP, 2.4],
            [11.2, UP, 2.5],
          ], 1.6, { turn: -90 }, { ...RUNP, armR: [6, 10, 10, 0] }, { hop: 0.04 })
          break
        case 'stern':
          at(ostap, [-19.2, UP, -0.9], -110, { ...STAND, armL: [30, 10, 60, -20], armR: [90, -20, 40, 0], head: [0, -4, 0] })
          break
        case 'cover':
          at(ostap, [-19.55, UP, -0.95], -120, { ...STAND, bow: 40, armL: [70, -10, 30, 0], armR: [80, 10, 30, 0], head: [0, 16, 0] })
          break
        case 'worry':
          at(ostap, [-17.1, UP, -2.55], -118, { ...STAND, armL: ARMS.crossed, armR: ARMS.crossedB, head: [0, 14, 0] })
          break
        case 'leave':
          at(ostap, [-9.15, DECK + 0.02, 1.6], -90, { ...STAND, bow: 6, armR: [50, -10, 50, 0], head: [-20, 0, 0] })
          break
        case 'sneak':
          go(ostap, [
            [-17.0, UP, -0.4],
            [-19.35, UP, -1.15],
          ], 0.5, { turn: -110, pose: { ...STAND, bow: 22, armL: [30, 10, 40, 0], armR: [30, -10, 40, 0] } }, { ...STAND, bow: 22, armL: [30, 10, 40, 0], armR: [30, -10, 40, 0] })
          break
        case 'open':
          at(ostap, [-19.45, UP, -1.15], -110, { ...STAND, bow: 46, armL: [70, -10, 30, 0], armR: [80, 10, 30, 0], head: [0, 20, 0] })
          break
        case 'rip':
          at(ostap, [-19.55, UP, -1.25], -100, { ...STAND, squat: true, bow: 30, armL: [80, -20, 40, -20], armR: [60, 10, 50, -20], head: [0, 30, 0] })
          break
        case 'hand':
          at(ostap, [-19.55, UP, -1.25], -100, { ...STAND, squat: true, bow: 38, armL: [40, -10, 40, -20], armR: [70, -20, 6, 0], head: [0, 24, 0] })
          break
        case 'found':
          at(ostap, [-19.55, UP, -1.25], -100, { ...STAND, squat: true, bow: 26, armL: [40, -10, 40, -20], armR: [66, -20, 6, 0], head: [30, 0, 0] })
          break
        default:
          hide(ostap)
      }
    }
    // Ипполит Матвеевич
    const ip = f.ipp ?? ''
    const ipp32 = ip && ip !== 'cabin'
    kettleHand.visible = ip === 'water'
    bag.visible = ip === 'powder'
    if (enter(ipp, ipp32 ? ip : 'x')) {
      switch (ip) {
        case 'help':
          at(ipp, [SX0 + STRIP.w / 2 + 0.35, UP, SZ0], -90, { ...STAND, bow: 40, armL: [70, -10, 30, 0], armR: [70, 10, 30, 0], head: [0, 14, 0] })
          break
        case 'fawn':
          at(ipp, [-12.4, UP, 0.75], -60, { ...STAND, bow: 14, armL: ARMS.front, armR: ARMS.front, head: [-12, 6, 10] })
          break
        case 'water':
          go(ipp, [
            [-20.6, UP, 2.7],
            [-19.6, UP, 0.8],
            [-14.0, UP, 0.7],
          ], 1.4, { turn: 0, pose: { ...STAND, armR: [30, 10, 30, 0] } }, { ...RUNP, armR: [30, 10, 30, 0] }, { hop: 0.05 })
          break
        case 'glue':
          at(ipp, [-13.45, UP, 0.25], 0, { ...STAND, squat: true, bow: 20, armL: [60, -10, 40, 0], armR: [60, 10, 40, 0], head: [0, 26, 0] })
          break
        case 'powder':
          at(ipp, [-12.55, UP, 0.55], -30, { ...STAND, bow: 28, armR: [80, -10, 30, 0], armL: [40, 10, 50, -20], head: [0, 20, 0] })
          break
        case 'whisper':
          at(ipp, [-10.8, DECK, 3.72], 90, { ...STAND, bow: 6, armL: ARMS.front, armR: ARMS.front, head: [0, 4, 0] })
          break
        case 'guard':
          at(ipp, [-10.95, DECK, 3.8], -70, { ...STAND, armL: ARMS.back, armR: ARMS.back, head: [-24, 0, 0] })
          break
        case 'stern':
        case 'cover':
          at(ipp, [-18.55, UP, -2.15], -80, ip === 'cover' ? { ...STAND, bow: 30, armL: [70, -10, 30, 0], armR: [70, 10, 30, 0] } : { ...STAND, armL: ARMS.front, armR: ARMS.front, head: [0, 6, 0] })
          break
        case 'fever':
          at(ipp, [-18.6, UP, -2.0], -95, { ...STAND, bow: 12, armL: ARMS.chest, armR: [60, -10, 70, -30], head: [0, 4, 0] })
          break
        case 'night':
          at(ipp, [-8.35, DECK + 0.02, 1.95], -100, { ...STAND, bow: 8, armL: ARMS.front, armR: ARMS.front, head: [0, 6, 0] })
          break
        case 'sneak':
          go(ipp, [
            [-16.0, UP, -0.2],
            [-18.5, UP, -1.85],
          ], 0.45, { turn: -95 }, { ...STAND, bow: 26, armL: ARMS.front, armR: ARMS.front })
          break
        case 'shake':
          at(ipp, [-18.6, UP, -2.0], -100, { ...STAND, bow: 10, armL: ARMS.chest, armR: ARMS.chest, head: [0, 12, 0] })
          break
        default:
          hide(ipp)
      }
    }
    // полоса кумача, принадлежности
    const km = f.kumach ?? ''
    strip.visible = !!km
    if (km) strip.material = smat(km === 'lay' ? 'bad' : (km as 'bad' | 'flip' | 'lines' | 'letters'))
    kit.visible = !!km
    for (const c of cords) c.visible = o === 'lines'
    // стул
    const ch = f.chair ?? ''
    if (S.chairs) chairShow(S.chairs, 3, !ch)
    // fly, gone — глава XXXIII: стул летит за борт (его ведёт parts/skr33.ts), потом его на палубе нет
    deckChair.group.visible = !!ch && ch !== 'hand' && ch !== 'fly' && ch !== 'gone'
    tent.visible = ch === 'covered'
    stack.visible = ch === 'stern' || ch === 'bare' || ch === 'up' || ch === 'ripped' || ch === 'fly' || ch === 'gone'
    const lying = ch === 'covered' || ch === 'bare'
    deckChair.group.position.set(CH[0], UP + (lying ? 0.2 : 0), CH[2])
    deckChair.group.rotation.set(0, (90 * Math.PI) / 180, lying ? Math.PI / 2 : 0)
    deckChair.cushion.visible = ch !== 'ripped'
    if (deckChair.ripped) deckChair.ripped.visible = ch === 'ripped'
    tg.visible = f.cardboard === '1'
    mirror.visible = f.mirror === '1'
    slogan.visible = f.slogan === 'hung'
    // служба
    const off = f.office === '1'
    const offSt = off ? 'office' : f.sleep === '1' ? 'sleep' : 'x'
    if (enter(clerkA, offSt)) {
      if (offSt === 'office') at(clerkA, [-19.55, DECK, -2.0], -90, sitP(0.46, { bow: 22, armR: ARMS.reach, armL: [40, 10, 60, -20], head: [0, 20, 0] }))
      // «ягнята из личного стола» — уснул над бумагами
      else if (offSt === 'sleep') at(clerkA, [-19.55, DECK, -2.0], -90, sitP(0.46, { bow: 44, armL: [70, -20, 120, -60], armR: [70, 20, 120, -60], head: [16, 34, 10] }))
      else hide(clerkA)
    }
    if (enter(clerkB, off ? 'office' : 'x')) off ? at(clerkB, [-19.55, DECK, 2.0], -90, sitP(0.46, { bow: 20, armR: ARMS.reach, armL: ARMS.lap, head: [0, 18, 0] })) : hide(clerkB)
    if (enter(late, off ? 'office' : 'x')) {
      if (off)
        go(late, [
          [4.6, DECK, -3.76],
          [-18.7, DECK, -3.76],
          [-19.45, DECK, -3.6],
          [-19.55, DECK, -1.0],
          [-19.55, DECK, 0.0],
        ], 2.1, { turn: -90, pose: sitP(0.46, { bow: 16, armR: ARMS.reach, armL: ARMS.lap }) }, { ...RUNP, armL: [20, 10, 30, 0] }, { hop: 0.05 })
      else hide(late)
    }
    if (enter(courier, off ? 'office' : 'x')) off ? at(courier, [-16.6, DECK + 0.02, 1.4], -60, { ...STAND, bow: 24, armR: [40, -10, 40, 0], armL: [50, 10, 40, 0], head: [0, 20, 0] }) : hide(courier)
    if (enter(teaW, off ? 'office' : 'x')) {
      if (off) go(teaW, [
        [12.2, DECK, -3.76],
        [7.0, DECK, -3.76],
        [5.0, DECK, -3.72],
      ], 0.7, { turn: 180, pose: { ...STAND, armL: [60, -14, 80, -40], armR: [60, 14, 80, -40] } }, { ...STAND, armL: [60, -14, 80, -40], armR: [60, 14, 80, -40] })
      else hide(teaW)
    }
    if (enter(runW, off ? 'office' : 'x')) {
      if (off) {
        runW.d.root.visible = true
        runW.d.set(RUNP)
        runW.w.start(RUN_PATH, 2.6, 0, { hop: 0.05, roll: 0.08 })
      } else hide(runW)
    }
    if (enter(registrar, off ? 'office' : 'x')) off ? at(registrar, [16.45, DECK, 0.0], 90, sitP(0.46, { bow: 18, armR: ARMS.reach, armL: ARMS.lap, head: [0, 16, 0] })) : hide(registrar)
    regG.visible = off || f.tirazh === '1' || f.shore === 'barmino'
    if (enter(sailor, off ? 'office' : 'x')) off ? at(sailor, [10.0, UP, -0.4], 45, { ...STAND, armL: ARMS.back, armR: ARMS.back, head: [0, 22, 0] }) : hide(sailor)
    // тираж
    const tz = f.tirazh === '1'
    hallFolk.visible = tz
    kom.forEach((a, i) => {
      if (!enter(a, tz ? 'tirazh' : 'x')) return
      const y = DECK + 0.44
      if (!tz) hide(a)
      else if (i === 0) at(a, [14.9, y, 1.75], -90, { ...STAND, armR: [140, -10, 30, 0], armL: ARMS.down, head: [0, -6, 0] })
      else if (i === 1) at(a, [13.78, y, -0.9], 90, { ...STAND, bow: 10, armR: [70, -10, 30, 0], armL: ARMS.down, head: [0, 10, 0] })
      else at(a, [15.0, y, 2.6], -90, { ...STAND, armL: ARMS.back, armR: ARMS.back })
    })
    // «— Так имейте в виду, — предостерегал толстяк»
    if (enter(zav, f.zavkhoz === 'warn' ? 'warn' : 'x')) f.zavkhoz === 'warn' ? at(zav, [-17.0, UP, -1.95], -105, { ...STAND, bow: 6, armR: [90, -20, 40, 0], armL: ARMS.down, head: [0, -6, 0] }) : hide(zav)
    // берег Бармина
    if (f.shore === 'barmino' && !shoreG) {
      shoreG = k.group(0, 0, -BARMINO_SZ)
      barminoShore(k, { parent: shoreG, lite: true })
    }
    if (shoreG) shoreG.visible = f.shore === 'barmino'
  }
  k.flagHooks.push((fl) => {
    f = fl
    apply()
  })

  // ── кадры, следующие за куклами ──
  const hp = new THREE.Vector3()
  const frame = (d: Doll, id: string, o: { w?: number; h?: number; yaw?: number; dy?: number; pitch?: number } = {}) => {
    if (!d.root.visible) return false
    d.head.getWorldPosition(hp)
    const v = views[id]
    v.at = [hp.x, hp.y - (o.dy ?? 0.35), hp.z]
    v.w = o.w ?? 2.8
    v.h = o.h ?? 2.4
    v.yaw = o.yaw ?? 0
    v.pitch = o.pitch ?? 6
    return true
  }
  const OSTAP_FRAME: Record<string, { w?: number; h?: number; yaw?: number; pitch?: number; dy?: number }> = {
    paint: { w: 4.2, h: 3.2, yaw: -40, pitch: 32 },
    flip: { w: 4.0, h: 3.0, yaw: 75, pitch: 26 },
    lines: { w: 4.0, h: 3.0, yaw: 75, pitch: 26 },
    letters: { w: 3.4, h: 2.6, yaw: -30, pitch: 34 },
    peek: { w: 3.0, h: 2.5, yaw: 24, pitch: 6 },
    whisper: { w: 3.0, h: 2.4, yaw: 12, pitch: 6 },
    corr: { w: 2.2, h: 2.6, yaw: 180, pitch: 6 },
    read: { w: 2.2, h: 2.6, yaw: 180, pitch: 6 },
    stern: { w: 3.2, h: 2.6, yaw: -150, pitch: 10 },
    cover: { w: 3.2, h: 2.6, yaw: -150, pitch: 14 },
    open: { w: 2.8, h: 2.2, yaw: -120, pitch: 24 },
    rip: { w: 2.6, h: 2.1, yaw: -120, pitch: 26 },
    hand: { w: 2.6, h: 2.1, yaw: -120, pitch: 24 },
    worry: { w: 3.2, h: 2.6, yaw: -150, pitch: 8 },
    found: { w: 2.8, h: 2.2, yaw: -120, pitch: 16 },
  }
  const IPP_FRAME: Record<string, { w?: number; h?: number; yaw?: number; pitch?: number }> = {
    help: { w: 3.2, h: 2.6, yaw: -64, pitch: 26 },
    fawn: { w: 3.0, h: 2.4, yaw: -40, pitch: 30 },
    water: { w: 3.4, h: 2.8, yaw: -30, pitch: 32 },
    glue: { w: 2.6, h: 2.0, yaw: 20, pitch: 34 },
    powder: { w: 2.6, h: 2.0, yaw: 30, pitch: 34 },
    whisper: { w: 3.0, h: 2.4, yaw: 20, pitch: 6 },
    guard: { w: 3.0, h: 2.4, yaw: 16, pitch: 6 },
    stern: { w: 3.0, h: 2.4, yaw: -70, pitch: 12 },
    fever: { w: 3.0, h: 2.4, yaw: -70, pitch: 12 },
    shake: { w: 2.8, h: 2.3, yaw: -76, pitch: 12 },
    night: { w: 3.0, h: 2.4, yaw: 8, pitch: 8 },
  }

  let wind = false
  k.flagHooks.push((fl) => (wind = fl.wind === '1'))
  const pos = drape.attributes.position as THREE.BufferAttribute
  k.anim((t, dt) => {
    clock = t
    for (const a of [ostap, ipp, late, teaW, runW]) a.w.update(dt)
    // Остап обходит полосу и малюет
    if (ostap.st === 'paint') {
      if (!ostap.w.active) ostap.w.start(ostap.w.path, 0.45, 0.4, { hop: 0, roll: 0.03 })
      ostap.d.v.armR0 = 70 + Math.sin(t * 3) * 12
    } else if (ostap.st === 'letters') {
      ostap.d.v.armR0 = 74 + Math.sin(t * 2.6) * 8
      ostap.d.v.armR1 = -8 + Math.sin(t * 1.3) * 10
    } else if (ostap.st === 'rip') ostap.d.v.armL0 = 80 + Math.sin(t * 9) * 6
    // уборщица бегает туда и обратно
    if (runW.st === 'office' && !runW.w.active) runW.w.start(runW.w.path === RUN_PATH ? [...RUN_PATH].reverse() : RUN_PATH, 2.6, 0.8, { hop: 0.05, roll: 0.08 })
    // курьер метёт
    if (courier.st === 'office') courier.d.v.armR1 = -10 + Math.sin(t * 2.4) * 26
    // конторщики пишут
    if (clerkA.st === 'office') clerkA.d.v.armR1 = -6 + Math.sin(t * 5) * 6
    if (clerkB.st === 'office') clerkB.d.v.armR1 = -6 + Math.sin(t * 4.3 + 1) * 6
    if (registrar.st === 'office') registrar.d.v.armR1 = -6 + Math.sin(t * 3.7) * 8
    // чих над ведерком
    if (ipp.st === 'powder') {
      const q = (t * 0.6) % 1
      sneeze.material.opacity = q < 0.5 ? Math.sin((q / 0.5) * Math.PI) * 0.7 : 0
      sneeze.scale.setScalar(0.3 + q * 1.2)
      ipp.d.v.bow = 28 + (q > 0.05 && q < 0.15 ? 18 : 0)
    } else sneeze.material.opacity = 0
    // Ипполита Матвеевича трясёт
    if (ipp.st === 'shake') {
      ipp.d.root.position.x = -18.6 + Math.sin(t * 40) * 0.012
      ipp.d.v.headZ = Math.sin(t * 33) * 4
    }
    // тираж: барабаны вертятся по очереди, номер оглашают
    if (S.lottery && kom[0].st === 'tirazh') {
      const n = Math.floor(t / 1.8) % 6
      S.lottery.drums.forEach((d, i) => {
        if (i === n) d.rotation.x += dt * 5
      })
      kom[1].d.v.armR0 = 70 + Math.sin(t * 5) * 30
      kom[0].d.v.armR0 = 120 + Math.max(0, Math.sin(t * 1.4)) * 30
      if (Math.sin(t * 3.5) > 0) kom[0].d.say(0.2)
    }
    // ветер треплет кумач на фанере
    if (tent.visible) {
      const a = wind ? 1 : 0.25
      for (let i = 0; i < pos.count; i++) {
        const x = drape0[i * 3]
        const u = x / 1.4 + 0.5
        pos.setZ(i, drape0[i * 3 + 2] + Math.sin(u * 8 - t * 6 + drape0[i * 3 + 1] * 3) * 0.05 * a * u)
      }
      pos.needsUpdate = true
    }
    // кадры
    if (ostap.d.root.visible) frame(ostap.d, 'ostap', OSTAP_FRAME[ostap.st] ?? { w: 3.0, h: 2.5, yaw: 40, pitch: 10 })
    else Object.assign(views.ostap, OSTAP_VIEW)
    if (ipp.d.root.visible) frame(ipp.d, 'ipp', IPP_FRAME[ipp.st] ?? { w: 3.0, h: 2.4, yaw: 30, pitch: 10 })
    else if (f.ipp !== 'cabin') Object.assign(views.ipp, IPP_VIEW)
    frame(zav.d, 'zavkhoz', { w: 3.0, h: 2.5, yaw: -96, pitch: 8 })
    frame(late.d, 'late', { w: 4.0, h: 3.0, yaw: 196, pitch: 8 })
    frame(teaW.d, 'teatray', { w: 3.0, h: 2.6, yaw: 206, pitch: 8 })
    frame(runW.d, 'runner', { w: 5.4, h: 3.6, yaw: 200, pitch: 26 })
  })
  return { ostap, ipp, ippTwin, courier, teaW, late, runW, sailor, predkom: kom[2], zav }
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  // «Так шумно дышал теплый вечер»: сумерки, за кормой ещё светлая полоса
  evening: {
    sky: ['#121c30', '#3a4868', '#b48a7a'],
    sun: { dir: [-0.8, 0.15, 0.4], color: '#a89cc0', power: 1.2 },
    hemi: { sky: '#7a88a8', ground: '#22202a', power: 1.1 },
    fog: { color: '#4a4858', density: 0.0026 },
    exposure: 1.8,
    sat: 0.38,
    stars: 0.5,
    lit: true,
    ink: '#06080e',
    paper: '#dcd8d0',
    vignette: 0.6,
  },
  // ночь на Волге: звёзды, «небесная бездна»
  night: {
    sky: ['#03050a', '#0a1220', '#18243a'],
    sun: { dir: [-0.4, 0.62, -0.6], color: '#b8c8e8', power: 1.3 },
    hemi: { sky: '#5a6a88', ground: '#14161c', power: 0.85 },
    fog: { color: '#0a1020', density: 0.004 },
    exposure: 1.95,
    sat: 0.32,
    stars: 1,
    lit: true,
    ink: '#05070c',
    paper: '#d8e0e8',
    vignette: 0.62,
  },
  // утро и день — для глав XXXII–XXXIII
  morning: {
    sky: ['#7a96b8', '#d8c8b8', '#f0dcc0'],
    sun: { dir: [0.8, 0.35, 0.4], color: '#ffe0b8', power: 2.3 },
    hemi: { sky: '#d8d8d8', ground: '#5a5446', power: 1.1 },
    fog: { color: '#e0d8cc', density: 0.003 },
    exposure: 1.15,
    sat: 0.42,
    clouds: { color: '#ffffff', opacity: 0.4 },
  },
  day: {
    sky: ['#6e92b4', '#a8bed0', '#e2e2d6'],
    sun: { dir: [0.5, 0.75, 0.45], color: '#fff2dc', power: 2.6 },
    hemi: { sky: '#d8e0e8', ground: '#6a6050', power: 1.2 },
    fog: { color: '#d8d8d0', density: 0.0018 },
    exposure: 1.12,
    sat: 0.4,
    clouds: { color: '#ffffff', opacity: 0.45 },
  },
}

// ───────────── виды ─────────────

/** Исходные виды говорящих главы XXXI (глава XXXII водит их за куклами и, уходя, возвращает). */
const OSTAP_VIEW: View3D = { at: [(R.ostap.x0 + R.ostap.x1) / 2 - 0.4, DECK + 0.75, 0.5], w: 2.4, h: 2.0, yaw: 10, pitch: 14 }
const IPP_VIEW: View3D = { at: [R.ostap.x1 - 0.55, DECK + 1.1, 1.75], w: 2.4, h: 2.0, yaw: -20, pitch: 8 }

const views: Record<string, View3D> = {
  wide: { at: [0, 4.5, 0], w: 44, h: 26, yaw: 32, pitch: 16 },
  port: { at: [0, 4.5, 0], w: 44, h: 26, yaw: 212, pitch: 12 },
  paddle: { at: [0, 2.6, 6.4], w: 9, h: 6, yaw: 12, pitch: 6 },
  // палубы
  bow: { at: [21.4, DECK + 0.9, -0.2], w: 6.4, h: 5, yaw: 20, pitch: 18 },
  stern: { at: [-22.6, DECK + 0.9, 0], w: 7, h: 5.4, yaw: -52, pitch: 20 },
  updeck: { at: [-6, UP + 0.8, 0], w: 14, h: 9, yaw: 28, pitch: 30 },
  upstern: { at: [-17, UP + 0.6, 0], w: 8, h: 6, yaw: -30, pitch: 34 },
  bridge: { at: [15.6, UP + 1.0, 0], w: 9, h: 6, yaw: 70, pitch: 14 },
  wheelhouse: { at: [13.6, UP + 1.2, 0], w: 3.6, h: 3.0, yaw: 60, pitch: 12 },
  gallery: { at: [-5, DECK + 1.2, 3.8], w: 8, h: 4.5, yaw: 40, pitch: 8 },
  // каюты (в разрезе с правого борта)
  salon: { at: [(R.salon.x0 + R.salon.x1) / 2, DECK + 1.3, 0.2], w: 5.8, h: 3.2, yaw: 4, pitch: 8 },
  dir: { at: [(R.dir.x0 + R.dir.x1) / 2, DECK + 1.1, 1.5], w: 3.2, h: 2.6, yaw: 6, pitch: 12 },
  chairs: { at: [R.dir.x0 + 0.9, DECK + 0.8, 1.9], w: 2.4, h: 2.0, yaw: 10, pitch: 16 },
  corr: { at: [(R.corr.x0 + R.corr.x1) / 2, DECK + 1.3, -1.4], w: 1.8, h: 2.8, yaw: 0, pitch: 4 },
  cabin: { at: [(R.ostap.x0 + R.ostap.x1) / 2, DECK + 1.1, 1.4], w: 3.2, h: 2.7, yaw: 6, pitch: 12 },
  sofa: { at: [(R.ostap.x0 + R.ostap.x1) / 2 - 0.1, DECK + 0.6, 0.6], w: 2.4, h: 1.8, yaw: 4, pitch: 18 },
  belt: { at: [R.ostap.x1 - 0.1, DECK + 1.5, 1.05], w: 1.3, h: 1.1, yaw: -66, pitch: 4 },
  zav: { at: [(R.zav.x0 + R.zav.x1) / 2, DECK + 1.2, 1.4], w: 3.4, h: 2.6, yaw: 4, pitch: 8 },
  typ: { at: [(R.typ.x0 + R.typ.x1) / 2, DECK + 1.25, 1.3], w: 3.2, h: 2.6, yaw: 6, pitch: 8 },
  hall: { at: [(R.hall.x0 + R.hall.x1) / 2 - 0.4, DECK + 1.3, 0.4], w: 6.4, h: 3.4, yaw: -6, pitch: 10 },
  piano: { at: [R.hall.x0 + 0.75, DECK + 1.05, 2.3], w: 2.4, h: 2.1, yaw: -12, pitch: 8 },
  // волшебная ночь
  tea: { at: [-13.2, UP + 0.8, -3.2], w: 4.4, h: 3.6, yaw: 20, pitch: 16 },
  mestkom: { at: [22.4, DECK + 1.4, -0.9], w: 2.8, h: 2.4, yaw: 60, pitch: 6 },
  mestkomtsy: { at: [21.0, DECK + 1.0, -0.1], w: 3.4, h: 2.6, yaw: 120, pitch: 8 },
  banks: { at: [0, 4, 110], w: 60, h: 40, yaw: 180, pitch: 3 },
  water: { at: [6, 1.0, 5.0], w: 9, h: 6, yaw: 32, pitch: 10 },
  simbievich: { at: [2.0, UP + 1.5, -3.55], w: 3.2, h: 3.0, yaw: 196, pitch: -12 },
  sky: { at: [2, 40, -60], w: 44, h: 40, yaw: 0, pitch: -28 },
  zvuk: { at: [-22.6, DECK + 1.0, 0], w: 6.2, h: 4.6, yaw: -44, pitch: 16 },
  village: { at: [-40, 5, 110], w: 34, h: 24, yaw: 170, pitch: 2 },
  dark: { at: [-2, 6, -4], w: 22, h: 14, yaw: 200, pitch: 10 },
  // говорящие (живые)
  ostap: { ...OSTAP_VIEW },
  ipp: { ...IPP_VIEW },
  balalaechnik: { at: [0, UP + 1.3, 3.0], w: 3.2, h: 2.6, yaw: 30, pitch: 4 },
  mura: { at: [0, UP + 1.2, 3.0], w: 5.6, h: 3.8, yaw: 30, pitch: 10 },
  // ── глава XXXII ──
  // служба в девять
  office: { at: [-20.3, DECK + 1.1, 0], w: 5.8, h: 3.8, yaw: -72, pitch: 8 },
  late: { at: [-6, DECK + 1.2, -3.76], w: 4.0, h: 3.0, yaw: 196, pitch: 8 },
  sterndesks: { at: [-20.0, DECK + 1.0, 0.5], w: 4.6, h: 3.0, yaw: -78, pitch: 10 },
  sweep: { at: [(R.salon.x0 + R.salon.x1) / 2, DECK + 1.2, 0.8], w: 5.4, h: 3.2, yaw: 6, pitch: 8 },
  teatray: { at: [8, DECK + 1.2, -3.76], w: 3.0, h: 2.6, yaw: 206, pitch: 8 },
  runner: { at: [4, DECK + 1.2, -3.76], w: 4.6, h: 3.2, yaw: 200, pitch: 8 },
  regist: { at: [17.0, DECK + 1.15, 0], w: 3.6, h: 2.8, yaw: 78, pitch: 8 },
  raschety: { at: [-6.0, DECK + 1.45, 3.4], w: 2.6, h: 2.3, yaw: 18, pitch: 4 },
  scold: { at: [10.5, UP + 1.15, 0.1], w: 4.4, h: 3.2, yaw: 24, pitch: 10 },
  // лозунг на верхней палубе
  kumach: { at: [-15.8, UP + 0.4, 2.3], w: 11, h: 6.4, yaw: -48, pitch: 42 },
  paper: { at: [-12.3, UP + 0.04, 1.25], w: 0.62, h: 0.5, yaw: 10, pitch: 64 },
  strip: { at: [-17.4, UP + 0.05, 2.3], w: 3.4, h: 1.9, yaw: 0, pitch: 56 },
  pair: { at: [-15.8, UP + 0.8, 2.0], w: 10, h: 5.4, yaw: -66, pitch: 30 },
  string: { at: [-16.4, UP + 0.2, 2.2], w: 5.4, h: 2.8, yaw: -40, pitch: 44 },
  bucket: { at: [-13.0, UP + 0.3, 0.95], w: 1.7, h: 1.3, yaw: 24, pitch: 38 },
  // тираж и кража стула
  wheels: { at: [14.45, DECK + 1.05, -0.25], w: 2.8, h: 1.9, yaw: -62, pitch: 6 },
  whisper: { at: [-10.3, DECK + 1.25, 3.75], w: 3.4, h: 2.6, yaw: 8, pitch: 6 },
  mirror: { at: [-10.2, DECK + 1.5, -3.1], w: 1.3, h: 2.4, yaw: 0, pitch: 2 },
  // коридор с дальнего конца (от зеркала) — Остап вбегает с галереи
  koridor: { at: [-10.2, DECK + 1.25, 2.0], w: 1.8, h: 2.6, yaw: 180, pitch: 4 },
  // тиражный зал главы XXXII: скамьи с барминцами, эстрада, колёса
  tirazh: { at: [12.4, DECK + 1.15, 0.2], w: 5.6, h: 3.2, yaw: -14, pitch: 8 },
  plate: { at: [-10.7, DECK + 1.72, 1.6], w: 0.7, h: 0.5, yaw: 64, pitch: 4 },
  ladder: { at: [17.4, DECK + 1.6, 2.8], w: 6, h: 4.4, yaw: 50, pitch: 8 },
  cover: { at: [-20.2, UP + 0.5, -1.6], w: 2.8, h: 2.1, yaw: 40, pitch: 24 },
  // вечер и ночь
  cardboard: { at: [-18.6, UP + 0.75, -3.4], w: 2.8, h: 2.0, yaw: 4, pitch: 14 },
  zavkhoz: { at: [-17.0, UP + 1.2, -1.95], w: 3.0, h: 2.5, yaw: -96, pitch: 8 },
  stars: { at: [-2, 12, 0], w: 20, h: 16, yaw: 210, pitch: -12 },
  lions: { at: [5.0, DECK + 1.4, -3.5], w: 2.4, h: 2.2, yaw: 180, pitch: 4 },
  goats: { at: [7.9, DECK + 1.4, -3.5], w: 2.4, h: 2.2, yaw: 180, pitch: 4 },
  rabbits: { at: [-6.0, DECK + 1.4, 3.5], w: 2.4, h: 2.2, yaw: 0, pitch: 4 },
  hyenas: { at: [-22.6, DECK + 1.0, 0], w: 6.2, h: 4.6, yaw: -44, pitch: 16 },
  doves: { at: [(R.typ.x0 + R.typ.x1) / 2, DECK + 1.1, 1.3], w: 3.2, h: 2.4, yaw: 6, pitch: 10 },
  lambs: { at: [-19.8, DECK + 1.0, -2.0], w: 2.6, h: 2.0, yaw: -70, pitch: 10 },
  cabindoor: { at: [-8.7, DECK + 1.1, 1.6], w: 3.0, h: 2.5, yaw: 8, pitch: 8 },
  sneak: { at: [-18.6, UP + 0.9, -1.4], w: 5.0, h: 3.4, yaw: 60, pitch: 16 },
  rip: { at: [-20.0, UP + 0.5, -1.4], w: 2.2, h: 1.8, yaw: -120, pitch: 30 },
  wind: { at: [-17, UP + 1.2, -1.0], w: 7, h: 4.6, yaw: 120, pitch: 14 },
  black: { at: [-21.8, 0.3, -3.6], w: 4, h: 3.2, yaw: 200, pitch: 62 },
  found: { at: [-19.9, UP + 0.9, -1.4], w: 2.8, h: 2.2, yaw: -120, pitch: 16 },
  // ── глава XXXIII (живые виды ведёт parts/skr33.ts) ──
  // ночь на корме верхней палубы: ящичек, маячок, стул за борт
  box: { at: [-18.8, UP + 1.05, -2.0], w: 1.5, h: 1.25, yaw: -84, pitch: 16 },
  beacon: { at: [-30, 2, -60], w: 37, h: 33, yaw: 10, pitch: 4 },
  column: { at: [-24, 0.4, -36], w: 30, h: 20, yaw: 12, pitch: 14 },
  kneel: { at: [-19.95, UP + 0.55, -1.8], w: 2.8, h: 2.2, yaw: -124, pitch: 28 },
  spring: { at: [-20.28, UP + 0.5, -1.6], w: 1.15, h: 0.95, yaw: -128, pitch: 40 },
  throw: { at: [-20.5, UP + 1.0, -4.9], w: 7.2, h: 5.0, yaw: -68, pitch: 8 },
  splash: { at: [-21.4, 0.3, -9.8], w: 7, h: 5, yaw: 196, pitch: 52 },
  shiver: { at: [-20.4, UP + 0.9, 0.9], w: 6, h: 4.4, yaw: -34, pitch: 20 },
  // каюта: открытый ящичек, медная пластинка, прыщ
  boxopen: { at: [-8.35, DECK + 0.95, 0.75], w: 2.3, h: 1.8, yaw: 4, pitch: 26 },
  gambs: { at: [-8.12, DECK + 0.47, 0.5], w: 0.36, h: 0.3, yaw: 0, pitch: 66 },
  pimple: { at: [-7.5, DECK + 1.3, 1.75], w: 0.56, h: 0.48, yaw: -6, pitch: 2 },
  // транспарант: мастерская, дорога к мостику, мостик
  make: { at: [-16.2, UP + 0.35, 2.2], w: 5.6, h: 3.9, yaw: -38, pitch: 40 },
  drag: { at: [-14, UP + 0.95, 2], w: 7.6, h: 4.6, yaw: -62, pitch: 14 },
  mount: { at: [SK.BRIDGE.x1, UP + 1.5, 0], w: 6.0, h: 4.0, yaw: 62, pitch: -4 },
  screen: { at: [SK.BRIDGE.x1, UP + 1.2, 0], w: 6, h: 5, yaw: 81, pitch: -16 },
  wires: { at: [SK.BRIDGE.x1 - 0.45, UP + 1.35, -0.4], w: 3.4, h: 2.8, yaw: -146, pitch: 8 },
  switch: { at: [SK.BRIDGE.x1 - 0.2, UP + 0.86, -2.4], w: 1.5, h: 1.25, yaw: -124, pitch: 12 },
  vasyuki: { at: [87.5, 13.3, 42.8], w: 64, h: 58, yaw: -118, pitch: -0.4, near: 2 },
  crowd: { at: [18.6, DECK + 2.4, 0.4], w: 10.5, h: 8.2, yaw: 80, pitch: 8 },
  sides: { at: [SK.BRIDGE.x1 - 0.3, UP + 1.5, 0], w: 5.0, h: 3.4, yaw: 60, pitch: -2 },
  shine: { at: [SK.BRIDGE.x1, UP + 1.7, 0], w: 4.2, h: 3.2, yaw: 66, pitch: -6 },
  faces: { at: [20.2, DECK + 1.3, 0], w: 8, h: 6, yaw: -104, pitch: 52 },
  golos: { at: [21.35, DECK + 1.35, 0.7], w: 4.4, h: 3.6, yaw: -112, pitch: 34 },
  // стычка на корме
  duel: { at: [-22.9, DECK + 1.05, -0.2], w: 6.6, h: 4.6, yaw: -50, pitch: 15 },
  come: { at: [-22.0, DECK + 0.9, 0], w: 8.6, h: 5.8, yaw: -72, pitch: 30 },
  duhoviki: { at: [-22.4, DECK + 1.3, -1.5], w: 4.6, h: 3.6, yaw: -50, pitch: 20 },
  galkin: { at: [-24.85, DECK + 1.0, 0], w: 2.6, h: 2.2, yaw: 62, pitch: 8 },
  klarnet: { at: [-23.45, DECK + 1.3, -0.5], w: 2.6, h: 2.3, yaw: -112, pitch: 6 },
  zalkind: { at: [-21.75, DECK + 1.3, 1.25], w: 2.6, h: 2.3, yaw: 196, pitch: 6 },
  helicon: { at: [-22.45, DECK + 1.3, -1.75], w: 2.2, h: 2.5, yaw: 24, pitch: 4 },
  valtorna: { at: [-23.4, DECK + 1.1, -1.95], w: 1.9, h: 1.9, yaw: 30, pitch: 8 },
  trombones: { at: [-21.6, DECK + 1.3, -1.5], w: 2.8, h: 2.3, yaw: 36, pitch: 8 },
  mugs: { at: [-23.7, DECK + 1.0, 1.8], w: 2.2, h: 1.8, yaw: 150, pitch: 14 },
  sax: { at: [-24.85, DECK + 0.9, 0], w: 1.3, h: 1.1, yaw: 66, pitch: 12 },
  predkom: { at: [-22.0, DECK + 1.3, 0.1], w: 3.4, h: 2.8, yaw: -70, pitch: 10 },
}

export const steamer3d: Scene3D = {
  id: 'steamer',
  title: 'Пароход «Скрябин»',
  fov: 30,
  shadow: { center: [0, DECK, 0], size: 16 },
  cast: [TYPIST_A, TYPIST_B, CHLENKOM, CHLENKOM_2, MESTKOM, ...MESTKOMETS, IVANOV, MURA, BALALAECHNIK, SIMBIEVICH, ...ZVUK, OSTAP_DANDY, IPPOLIT_LAWN, SESTRIN, CAPTAIN, OSTAP_BAREFOOT, ZAVKHOZ, LATECOMER, UBORKA, ESPANOLKA, VAKHTA, PREDKOM, IPPOLIT_REGROWN, KLARNET, GELIKON, MUSICIAN, MUSICIAN_2, ELEKTRIK, NACHALNIK],
  defaultTime: 'night',
  times,
  liveViews: true,
  build(k) {
    const S = skryabin(k, { interiors: true })
    // река и берега
    const water = river(k, -420, 420, -420, 420, { color: '#b8c2c8' })
    const banks = (['r', 'l'] as const).map((side, i) => {
      const tex = bankTex(side, i + 1)
      tex.wrapS = THREE.RepeatWrapping
      tex.repeat.set(4, 1)
      const m = new THREE.MeshBasicMaterial({ map: tex, transparent: true, fog: true, depthWrite: false, color: 0xffffff })
      const p = k.plane(1400, 16, m, 0, 6.2, side === 'r' ? 112 : -118, { ry: side === 'r' ? 180 : 0 })
      p.castShadow = false
      return { tex, p }
    })
    // низкий тёмный берег под силуэтами
    const grounds = [k.plane(1400, 40, k.mat('#141614', { rough: 1 }), 0, 0.3, 132, { rx: -90 }), k.plane(1400, 40, k.mat('#141614', { rough: 1 }), 0, 0.3, -138, { rx: -90 })]
    // свет палубных ламп ночью (кроме кают — у парохода свои)
    const deckLamps = [k.lamp(21.0, UP - 0.4, 0, '#ffd9a0', 5, 9, ['evening', 'night']), k.lamp(-22, UP - 0.35, 0, '#ffd9a0', 4, 9, ['evening', 'night']), k.lamp(-13.75, UP + 2.0, -3.4, '#ffd9a0', 3.5, 7, ['evening', 'night'])]
    k.cyl(0.03, 0.035, 2.12, k.mat('#2a2826', { rough: 0.5, metal: 0.5 }), -13.75, UP, -3.62, { seg: 8 })
    k.box(0.04, 0.04, 0.26, k.mat('#2a2826', { rough: 0.5, metal: 0.5 }), -13.75, UP + 2.1, -3.5, { cast: false })
    void deckLamps
    for (const [x, y, z] of [
      [21.0, DECK + 2.6, 0],
      [-22, UP - 0.25, 0],
      [-13.75, UP + 2.0, -3.4],
    ]) {
      const b = k.ball(0.1, k.glow('#ffe2b0'), x, y, z, { cast: false })
      k.timed.push((time) => (b.visible = time === 'evening' || time === 'night'))
    }
    // внешность Ипполита Матвеевича (ix = regrown — «отросшие слегка усы») и время суток — для главы XXXIII
    let regrown = false
    let timeNow = steamer3d.defaultTime
    k.flagHooks.push((f) => (regrown = f.ix === 'regrown'))
    k.timed.push((time) => (timeNow = time))
    const P31 = people(k, steamer3d.views, () => regrown)
    const P32 = people32(k, S, steamer3d.views, () => regrown)
    // глава XXXIII: строится, когда сцене впервые приходит флаг ch33 = 1
    let ch33: { apply(f: Flags): void } | null = null
    k.flagHooks.push((f) => {
      if (!ch33 && f.ch33 === '1') {
        const office = (fl: Flags) => fl.office === '1'
        const crew: Crew33 = {
          ship: S.root,
          ostapB: P32.ostap,
          ostapD: P31.ostap,
          ipp: P32.ipp,
          ippTwin: P32.ippTwin,
          zvuk: P31.zvuk,
          zav: P32.zav,
          predkom: P32.predkom,
          crowd: [
            { a: P31.typ[0], busy: (fl) => fl.typ === '1' || fl.sleep === '1' },
            { a: P31.typ[1], busy: (fl) => fl.typ === '1' || fl.sleep === '1' },
            { a: P31.tea[0], busy: (fl) => fl.tea === '1' },
            { a: P31.tea[1], busy: (fl) => fl.tea === '1' },
            { a: P32.courier, busy: office },
            { a: P32.sailor, busy: office },
            { a: P31.simb, busy: (fl) => !!fl.simb },
            { a: P31.mura, busy: (fl) => fl.mura === 'walk' },
            { a: P31.bal, busy: (fl) => !!fl.mura },
            { a: P32.teaW, busy: office },
          ],
          driven: new Set([P32.ostap, P32.ipp, P32.late, P32.teaW, P32.runW, P31.mura, P31.bal]),
          time: () => timeNow,
        }
        ch33 = chapter33(k, steamer3d.views, steamer3d.hotspots, crew)
      }
      ch33?.apply(f)
    })
    // ночью в каюте машинисток — забытая лампа: видно, как «голубицы из машинного бюро» спят
    k.lamp((R.typ.x0 + R.typ.x1) / 2, SK.CEIL - 0.7, 1.4, '#ffd9a0', 1.6, 4, ['night'])
    shipRig(k, { ships: [S], presets: times, refDist: 30, shadowY: DECK, shadowBox: [-30, 30, -8, 8] })
    let moving = true
    let wind = false
    k.flagHooks.push((f) => {
      moving = f.moving !== '0'
      wind = f.wind === '1'
      // у Бармина за левым бортом — свой берег; ночью «берегов не было видно»
      const noBanks = f.nobanks === '1' || f.shore === 'barmino'
      for (const b of banks) b.p.visible = !noBanks
      for (const g of grounds) g.visible = !noBanks
    })
    k.fx('gudok', 6, (p) => puffSteam(S, p))
    let sleeping = false
    k.flagHooks.push((f) => {
      sleeping = f.sleep === '1'
      S.lights.visible = !sleeping && litNow
    })
    let litNow = false
    k.lamp(-6.0, SK.CEIL - 0.3, 3.75, '#ffd9a0', 2.2, 5, ['evening', 'night'])
    k.timed.push((time, lit) => {
      litNow = lit
      S.lights.visible = lit && !sleeping
      water.path.visible = false
      for (const b of banks) (b.p.material as THREE.MeshBasicMaterial).color.set(time === 'day' || time === 'morning' ? '#7a8068' : '#ffffff')
    })
    k.anim((t) => {
      const sp = moving ? 1 : 0
      water.tex.offset.x = t * 0.06 * sp
      for (const b of banks) b.tex.offset.x = (t * 0.012 * sp) % 1
      puffSmoke(S, t, moving ? 1 : 0.35)
      churn(S, t, moving ? 0.75 : 0)
      // лёгкая качка; ночью на ветру — сильнее
      const sw = wind ? 2.6 : 1
      S.root.rotation.x = Math.sin(t * 0.7) * 0.006 * sp * sw
      S.root.rotation.z = wind ? Math.sin(t * 0.53) * 0.006 : 0
      S.root.position.y = Math.sin(t * 0.9) * 0.03 * sp * sw
    })
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(steamer3d.hotspots)) k.ball(0.05, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
  },
  views,
  hotspots: {
    belt: [R.ostap.x1 - 0.12, DECK + 1.55, 1.05],
    sofa: [(R.ostap.x0 + R.ostap.x1) / 2 - 0.1, DECK + 0.7, 0.5],
    piano: [R.hall.x0 + 0.4, DECK + 1.2, 2.35],
    chairs: [R.dir.x0 + 0.5, DECK + 1.1, 1.6],
    // глава XXXII
    paper: [-12.3, UP + 0.02, 1.25],
    string: [-15.0, UP + 0.05, 2.1],
    bucket: [-12.9, UP + 0.24, 1.0],
    wheels: [14.45, DECK + 1.06, -0.25],
    chair: [-10.25, DECK + 1.25, -3.12],
    cover: [-20.3, UP + 0.6, -1.5],
    cardboard: [-18.6, UP + 0.65, -3.5],
    pliers: [-19.9, UP + 0.5, -1.35],
    // глава XXXIII (метки на куклах — живые: их ведёт parts/skr33.ts)
    box: [-19.15, UP + 1.02, -1.6],
    spring: [-20.3, UP + 0.52, -1.6],
    gambs: [-8.12, DECK + 0.46, 0.5],
    pimple: [-7.5, DECK + 1.3, 1.75],
    helicon: [-22.45, DECK + 1.3, -1.75],
    mugs: [-23.9, DECK + 0.9, 2.1],
    switch: [SK.BRIDGE.x1 - 0.13, UP + 0.78, -2.55],
  },
}

