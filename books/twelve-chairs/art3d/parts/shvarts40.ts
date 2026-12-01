// Общежитие имени Бертольда Шварца — дополнения главы XL «Сокровище» (сцена shvarts): последний день и последняя ночь
// концессионеров в комнате Иванопуло.
// «Ипполит Матвеевич работал на подоконнике, потому что стола в комнате до сих пор не было»; «Наморщив лоб, Ипполит
// Матвеевич трафаретил железные дощечки»; «сидя у окна и подчищая старой зазубренной бритвой высохшие буквы»;
// «фанерная дверь распахнулась с легкостью перевернутой ветром страницы. На пороге стоял великий комбинатор. Он был
// весь залит водой»; «Остап улегся на трех стульях, собранных в разных частях Москвы»; «Луна прыгала по облачным
// кочкам. Мокрые решетки особняков жирно блестели. Газовые фонари, окруженные веночками водяной пыли, тревожно
// светились. Из пивной «Орел» вытолкнули пьяного»; «вынул из висящего на стуле пиджака Остапа двадцать пять рублей
// и плоскогубцы, надел на себя грязную адмиральскую фуражку»; «обмотал обнажившуюся руку вафельным полотенцем, отошел
// к двери… повернул выключатель. Свет погас, но комната оказалась слегка освещенной голубоватым аквариумным светом
// уличного фонаря»; «Уличный свет поплыл по черной луже, образовавшейся на полу».
//
// Комната Иванопуло — узкая и длинная (1,45 × 6,2 м), со двора в неё видно только вдоль. Поэтому для этой главы та же
// комната построена ещё раз — «на съёмочной площадке» высоко над переулком, в разрезе вдоль каменной стены: зритель
// смотрит на фанерную стену с голубой дверью, окно в переулок — справа. Вся обстановка главы (стулья, дощечки, бритва,
// куклы, свет) собрана в координатах настоящей комнаты и переставляется целиком: iv40 = set — на площадку, иначе —
// в настоящую комнату дома (кадры через окно с переулка и со двора, вдоль каменной стены).
// Убийство — сдержанно, как в романе: тенью на фанерной стене, рукой, свесившейся к полу, лужей, по которой плывёт
// свет фонаря, бритвой и полотенцем на полу.
//
// Флаги (сцена shvarts):
//   iv40   = set — обстановка главы на площадке (иначе — в настоящей комнате);
//   ix     = vest (Ипполит Матвеевич «без пиджака, в лунном жилете») | final (в пиджаке); cap40 = 1 — «адмиральская
//            фуражка»; towel40 = nail (висит у двери) | arm (намотано на руку) | floor (брошено);
//   ipp    = sit40 | up40 | gasp40 | run40 | sulk40 | street40 | orel40 | back40 | enter40 | sill40 | pass40 | kor40 |
//            stair40 | pocket40 | sleeve40 | switch40 | head40 | strike40 | wall40 | creep40 | look40 | drop40 | brill40 |
//            lane40 | vhod40 | win40
//   ostap  = door40 | shout40 | whisper40 | out40 | lane40 | hug40 | vhod40 | banter40 | yawn40 | sleep40 | dead40
//   chairs40 = day (один у окна, два у стены) | bed (три в ряд);   jacket40 = 1 — пиджак Остапа на спинке стула, шляпа на
//            гвозде;   work40 = 1 — дощечки, трафарет, краска на подоконнике;   razor40 = sill | hand | floor;
//   lamp40 = on (горит лампочка) | off («голубоватым аквариумным светом уличного фонаря»);   door40 = open;
//   blood40 = 1 — лужа на полу;   rain40 = 1 — дождь в переулке;   wet40 = 1 — мокрая ночь: лужи, блеск решёток, веночек
//            у фонаря;   late40 = 1 — дом спит, окна темны;   pub40 = 1 (дверь пивной светится) | out (вытолкнули пьяного) |
//            shout («Пьяный заорал»);   son40 = hrebty | iznur | lodki | kirpich | dym — ночные видения (время dream).
// Эффекты: strike40 (удар — тенью), twitch40 («Тело его два раза выгнулось»), bang40 (грохнулся о несгораемый шкаф).
// Время: rain40 — дождливый день конца октября (остальное — night, dark, dream сцены shvarts).
// Виды: komnata40, okno40, podokonnik40, zhilet40, dver40, stulya40, ten40, luzha40, pidzhak40, vykl40, britva40, pol40,
//   ruka40 (площадка); snaruzhi40, stena40, noch40, orel40, fonar40, vhod40, kor40, lestn40, dozhd40 (дом и переулок);
//   son40 (видения); говорящие ipp, ostap — пересчитываются.

import * as THREE from 'three'
import type { TimePreset, View3D } from '../../../../src/stage3d/diorama'
import { ARMS, doll, type Doll, type Pose } from '../../../../src/stage3d/doll'
import type { Flags, Kit, V3 } from '../../../../src/stage3d/kit'
import { canvasTex, planks, plaster, softDisc, stains } from '../../../../src/stage3d/textures'
import { IPPOLIT_FINAL, IPPOLIT_SHIRT, IZNUR, OSTAP_GREY, OSTAP_SHIRT, PYANY } from '../cast/ch40'
import { hole, rep, sash, slab, tm, wallX, wallZ } from './cutaway'
import { chairMats, gambsChair } from './gambs'
import { yachtCap } from './klub40'
import { drape, glintSprite, rod, soft } from './shapes'

const D2R = Math.PI / 180
const RED = '#c8321f'
const SANS = "'Oswald Variable', 'Oswald', 'Arial Narrow', sans-serif"

/** Что нужно от дома. */
export interface Shvarts40At {
  YG: number
  F2: number
  C2: number
  ZB: number
  ZF: number
  T: number
  XR: number
  /** Комната Иванопуло: фанерная стена (x), середина, окно, дверь. */
  iv0: number
  ivMid: number
  ivWin: { x: number; y0: number; w: number; h: number }
  ivDoor: { z0: number; z1: number; h: number }
  /** Газовый фонарь, посольская ограда, дверь с улицы, касса, верх парадной лестницы. */
  lamp: { x: number; z: number }
  fenceZ: number
  doorSt: { x: number; w: number; h: number }
  safeX: number
  stairX: number
  /** Материалы дома (те же фанера, кирпич, рамы). */
  M: { ply: THREE.Material; brick: THREE.Material; frame: THREE.Material; glass: THREE.Material; iron: THREE.Material; wood: THREE.Material; woodD: THREE.Material; brass: THREE.Material; ceil: THREE.Material; pink: THREE.Material; beam: THREE.Material }
  /** Вечерний свет в окне Иванопуло и во всех окнах дома. */
  ivLit: THREE.Object3D | null
  litWindows: THREE.Object3D[]
}

export const SHVARTS40_CAST = [IPPOLIT_FINAL, IPPOLIT_SHIRT, OSTAP_GREY, OSTAP_SHIRT, PYANY, IZNUR]

/** Съёмочная площадка: середина пола комнаты (в мире). Стоит на луче солнца времён night и rain40 — в карте теней. */
const S0: V3 = [13.5, 24.5, -26.1]
/** Ночные видения — рядом, выше. */
const SON: V3 = [-22, 30, -30]

/** «В дождливый день конца октября» — серый свет со стороны переулка. */
export const SHVARTS40_TIMES: Record<string, TimePreset> = {
  rain40: {
    sky: ['#7e888e', '#a2a8aa', '#bfc0bc'],
    sun: { dir: [0.4, 0.6, -0.7], color: '#e2e6ea', power: 1.3 },
    hemi: { sky: '#dfe4e6', ground: '#5a5850', power: 1.45 },
    fog: { color: '#b4b8b8', density: 0.012 },
    exposure: 1.15,
    sat: 0.36,
    clouds: { color: '#c8ccce', opacity: 0.6 },
    ink: '#1c1a18',
    paper: '#ece2cc',
    vignette: 0.52,
  },
}

/** Виды, которым не нужны размеры дома (остальные дописывает shvarts40). */
export const SHVARTS40_VIEWS: Record<string, View3D> = {
  son40: { at: [SON[0], SON[1] + 2.4, SON[2] - 0.6], w: 8.6, h: 7.0, pitch: 4 },
  son40a: { at: [SON[0] - 0.9, SON[1] + 3.7, SON[2] - 2.9], w: 5.6, h: 4.8, pitch: 2 },
  son40b: { at: [SON[0], SON[1] + 2.7, SON[2] - 1.2], w: 7.6, h: 5.2, pitch: 2 },
  son40c: { at: [SON[0] + 2.7, SON[1] + 0.6, SON[2] - 0.6], w: 4.6, h: 3.4, pitch: 10 },
  son40d: { at: [SON[0] - 2.0, SON[1] + 2.2, SON[2] + 0.1], w: 4.8, h: 5.0, pitch: 4 },
  // «Луна прыгала по облачным кочкам»
  luna40: { at: [-56, 56, -210], w: 70, h: 52, pitch: -6 },
}

type Spot = { x: number; z: number; y: number; turn: number; pose?: Pose; frame?: View3D; from?: [number, number]; speed?: number; lie?: number }
const STAND: Pose = { sit: false, lean: 0, twist: 0, bow: 0, head: [0, 0, 0], armL: ARMS.down, armR: ARMS.down }

// ───────────── фактуры ─────────────

/** «Лунный жилет, осыпанный мелкой серебряной звездой»: вырез и проймы — прозрачные. */
function vestTex(): THREE.CanvasTexture {
  return canvasTex('shv40-vest', 512, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#a9b8c8'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < w; i += 3) {
      ctx.fillStyle = `rgba(255,255,255,${0.03 + rnd() * 0.05})`
      ctx.fillRect(i, 0, 1, h)
    }
    // звёзды — мелкие, серебряные, в шахматном порядке
    ctx.fillStyle = '#f8fafc'
    for (let y = 10; y < h; y += 17)
      for (let x = ((y / 17) % 2) * 9; x < w; x += 18) {
        ctx.beginPath()
        for (let j = 0; j < 8; j++) {
          const a = (j / 8) * Math.PI * 2
          const r = j % 2 ? 1.3 : 4.2
          ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r)
        }
        ctx.fill()
      }
    // пуговицы и борт спереди (середина холста)
    ctx.fillStyle = 'rgba(40,50,64,0.5)'
    ctx.fillRect(w / 2 - 1, 0, 2, h)
    ctx.fillStyle = '#5a6672'
    for (let y = 110; y < h - 10; y += 34) {
      ctx.beginPath()
      ctx.arc(w / 2 + 7, y, 4.5, 0, Math.PI * 2)
      ctx.fill()
    }
    // вырез и проймы
    ctx.globalCompositeOperation = 'destination-out'
    ctx.beginPath()
    ctx.moveTo(w / 2 - 52, 0)
    ctx.lineTo(w / 2, 104)
    ctx.lineTo(w / 2 + 52, 0)
    ctx.closePath()
    ctx.fill()
    for (const u of [0.25, 0.75]) {
      ctx.beginPath()
      ctx.ellipse(w * u, 0, 46, 62, 0, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.globalCompositeOperation = 'source-over'
  })
}

/** Адресная табличка жилтоварищества — по трафарету; n — сколько строки уже набито. */
function plateTex(done: number): THREE.CanvasTexture {
  return canvasTex('shv40-plate-' + done, 256, 160, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#e9e4d6'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = '#1c1915'
    ctx.lineWidth = 6
    ctx.strokeRect(8, 8, w - 16, h - 16)
    ctx.fillStyle = '#1c1915'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    const top = 'СИВЦЕВ ВРАЖЕК'
    ctx.font = `700 34px ${SANS}`
    ctx.fillText(top.slice(0, Math.round(top.length * done)), w / 2 - (1 - done) * 46, 62)
    if (done >= 1) {
      ctx.font = `600 19px ${SANS}`
      ctx.fillText('ЖИЛТОВАРИЩЕСТВО', w / 2, 112)
    }
    stains(ctx, w, h, rnd, 4, 0.1, 0.3)
  })
}

/** Вафельное полотенце. */
function waffleTex(): THREE.CanvasTexture {
  return canvasTex('shv40-waffle', 64, 64, (ctx, w, h) => {
    ctx.fillStyle = '#ece6d8'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = 'rgba(120,110,90,0.35)'
    for (let i = 0; i < w; i += 8) {
      ctx.fillRect(i, 0, 1.5, h)
      ctx.fillRect(0, i, w, 1.5)
    }
  })
}

/** Вид из окна комнаты: днём — серый дождь, ночью — тьма переулка. */
function outsideTex(night: boolean): THREE.CanvasTexture {
  return canvasTex('shv40-out-' + (night ? 'n' : 'd'), 128, 256, (ctx, w, h, rnd) => {
    const g = ctx.createLinearGradient(0, 0, 0, h)
    if (night) {
      g.addColorStop(0, '#0c1420')
      g.addColorStop(1, '#1c2c3c')
    } else {
      g.addColorStop(0, '#c4cacc')
      g.addColorStop(1, '#9aa2a6')
    }
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    // готическая башня посольства напротив
    ctx.fillStyle = night ? '#0a0e14' : '#7a8286'
    ctx.fillRect(34, 120, 70, 136)
    for (let i = 0; i < 5; i++) ctx.fillRect(34 + i * 15, 108, 9, 14)
    if (!night) {
      ctx.strokeStyle = 'rgba(236,240,244,0.5)'
      ctx.lineWidth = 1
      for (let i = 0; i < 70; i++) {
        const x = rnd() * w
        const y = rnd() * h
        ctx.beginPath()
        ctx.moveTo(x, y)
        ctx.lineTo(x - 4, y + 18)
        ctx.stroke()
      }
    }
  })
}

// ───────────── постройка ─────────────

export interface Shvarts40 {
  tick(t: number, dt: number): void
  flags(f: Flags): void
  attach(d: { ostap: Doll; ipp: Doll }): void
}

export function shvarts40(k: Kit, at: Shvarts40At, scene: { views: Record<string, View3D>; times: Record<string, TimePreset>; hotspots: Record<string, V3> }): Shvarts40 {
  const views = scene.views
  Object.assign(scene.times, SHVARTS40_TIMES)
  const { YG, F2, C2, ZB, ZF, XR, M } = at
  const IV0 = at.iv0
  const MID = at.ivMid
  const W = YG + 0.15
  const cz = (ZB + ZF) / 2
  /** Настоящие координаты комнаты → мир площадки. */
  const sv = (x: number, y: number, z: number): V3 => [S0[0] - (z - cz), S0[1] + (y - F2), S0[2] + (x - MID)]
  const setV = (x: number, y: number, z: number, w: number, h: number, o: Partial<View3D> = {}): View3D => ({ at: sv(x, y, z), w, h, ...o })

  // ── площадка: та же комната в разрезе вдоль каменной стены ──
  const G = k.group(S0[0], S0[1], S0[2])
  G.rotation.y = -Math.PI / 2
  const H = k.group(-MID, -F2, -cz, { parent: G })
  const arch = k.group(0, 0, 0, { parent: H })
  const floorM = tm(k, rep(planks('#7a5a3a', { dir: 'v', n: 6, worn: 1.0, key: 'shv-ivfloor' }), 1 / 1.45, 1 / 2.4), { rough: 0.95 })
  const wallM = tm(k, rep(plaster('#cdbf9e', { worn: 0.7, key: 'shv-iv' }), 1 / 2.2), { rough: 0.95 })
  const dark = k.mat('#15120f', { rough: 1 })
  const DZ0 = at.ivDoor.z0
  const DZ1 = at.ivDoor.z1
  const DH = at.ivDoor.h
  slab(k, IV0, XR, ZB, ZF, F2, 0.03, floorM, arch)
  slab(k, IV0, XR, ZB, ZF, C2 - 0.03, 0.03, M.ceil, arch, true)
  wallZ(k, IV0 - 0.03, 0.03, ZB, ZF, F2, C2, M.ply, [hole(DZ0, F2, DZ1 - DZ0, DH)], arch)
  wallX(k, IV0, XR + 0.3, ZB, 0.3, F2, C2, wallM, [hole(at.ivWin.x - at.ivWin.w / 2, at.ivWin.y0, at.ivWin.w, at.ivWin.h)], arch)
  sash(k, at.ivWin.x, at.ivWin.y0, at.ivWin.w, at.ivWin.h, ZB, 0.3, M.frame, M.glass, arch, { cols: 2, rows: 3 })
  wallX(k, IV0, XR + 0.3, ZF + 0.3, 0.3, F2, C2, wallM, [], arch)
  // срез каменной стены — кирпичом по краю проёма; перекрытия и тьма дома вокруг
  for (const [y, hh] of [
    [F2 - 0.3, 0.3],
    [C2, 0.3],
  ] as const)
    k.box(0.3, hh, ZF - ZB + 0.6, M.brick, XR + 0.15, y, cz, { parent: arch })
  k.box(XR - IV0 + 1.6, 0.3, ZF - ZB + 0.62, M.beam, (IV0 - 1.6 + XR) / 2, F2 - 0.335, cz, { parent: arch })
  k.box(XR - IV0 + 1.6, 0.3, ZF - ZB + 0.62, M.beam, (IV0 - 1.6 + XR) / 2, C2 + 0.035, cz, { parent: arch })
  k.box(1.8, 3.2, ZF - ZB + 1.2, dark, (IV0 + XR + 0.3) / 2 - 0.2, F2 - 3.52, cz, { parent: arch })
  k.box(1.8, 2.4, ZF - ZB + 1.2, dark, (IV0 + XR + 0.3) / 2 - 0.2, C2 + 0.32, cz, { parent: arch })
  // тёмный коридор за дверью (вдоль него шли от лестницы) и глухая тьма за фанерой
  k.box(1.5, C2 - F2 + 0.6, DZ0 - ZB + 0.3, dark, IV0 - 0.8, F2 - 0.3, (ZB - 0.3 + DZ0) / 2 - 0.02, { parent: arch })
  k.box(1.5, C2 - F2 + 0.6, ZF + 0.3 - DZ1, dark, IV0 - 0.8, F2 - 0.3, (DZ1 + ZF + 0.3) / 2 + 0.02, { parent: arch })
  k.box(0.06, C2 - F2, DZ1 - DZ0 + 0.1, k.mat('#2a2018', { rough: 1 }), IV0 - 2.6, F2, (DZ0 + DZ1) / 2, { parent: arch })
  k.box(2.6, 0.04, DZ1 - DZ0 + 0.1, k.mat('#3a2c1e', { rough: 1 }), IV0 - 1.3, F2 - 0.04, (DZ0 + DZ1) / 2, { parent: arch })
  k.box(2.6, C2 - F2 - DH, DZ1 - DZ0 + 0.1, dark, IV0 - 1.33, F2 + DH, (DZ0 + DZ1) / 2, { parent: arch })
  // косяк двери, шнур с патроном лампочки, гвоздь, стопка книг, склянка — как в настоящей комнате
  k.box(0.07, DH + 0.05, 0.06, M.woodD, IV0, F2, DZ0 - 0.03, { parent: arch })
  k.box(0.07, DH + 0.05, 0.06, M.woodD, IV0, F2, DZ1 + 0.03, { parent: arch })
  k.box(0.07, 0.06, DZ1 - DZ0 + 0.12, M.woodD, IV0, F2 + DH, (DZ0 + DZ1) / 2, { parent: arch })
  rod(k, [MID, C2, -1.4], [MID, C2 - 0.6, -1.4], 0.004, M.iron, arch, 3)
  k.box(0.04, 0.04, 0.06, M.iron, IV0 + 0.04, F2 + 1.75, -2.4, { parent: arch })
  for (let i = 0; i < 4; i++) k.box(0.26, 0.06, 0.18, k.mat(['#4a3a2a', '#5a4a38', '#3a3a4a', '#6a4a30'][i], { rough: 0.8 }), XR - 0.2, F2 + i * 0.06, -3.6, { parent: arch, ry: i * 11 })
  k.bake(arch)
  // вид из окна площадки и фонарь за ним
  const outD = k.plane(3.2, 4.2, k.glow('#ffffff', 1, outsideTex(false)), MID, F2 + 1.6, ZB - 1.3, { parent: H })
  const outN = k.plane(3.2, 4.2, k.glow('#ffffff', 1, outsideTex(true)), MID, F2 + 1.6, ZB - 1.3, { parent: H })
  ;(outD.material as THREE.MeshBasicMaterial).transparent = false
  ;(outN.material as THREE.MeshBasicMaterial).transparent = false
  const lantern = k.group(MID + 0.2, F2 + 1.1, ZB - 0.9, { parent: H })
  k.cyl(0.09, 0.06, 0.2, k.glow('#e8f2f4', 0.95), 0, 0, 0, { parent: lantern, cast: false, seg: 8 })
  const lanternHalo = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDisc('#cfe4f0'), transparent: true, opacity: 0.7, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }))
  lanternHalo.scale.set(1.1, 1.1, 1)
  lanternHalo.position.set(0, 0.1, 0.1)
  lantern.add(lanternHalo)
  // голубая дверь площадки — на петле у z0, открывается в комнату
  const setDoor = k.group(IV0 - 0.015, F2, DZ0, { parent: H, ry: -90 })
  k.box(DZ1 - DZ0 - 0.02, DH - 0.02, 0.035, k.mat('#5a7aa8', { rough: 0.6 }), (DZ1 - DZ0) / 2, 0.01, 0, { parent: setDoor })
  k.box(DZ1 - DZ0 - 0.06, 0.04, 0.012, M.woodD, (DZ1 - DZ0) / 2, DH * 0.5, 0.022, { parent: setDoor, cast: false })
  k.box(0.035, 0.035, 0.05, M.brass, DZ1 - DZ0 - 0.1, 1.0, 0.03, { parent: setDoor, cast: false })
  G.visible = false

  // ── обстановка главы — в координатах настоящей комнаты; переставляется целиком ──
  const D = k.group()
  const CM = chairMats(k)
  // стул строится один раз (вспоротый — «собранных в разных частях Москвы»), сливается и ставится тремя копиями
  const c0 = gambsChair(k, 0, 0, 0, { mats: CM, ripped: true, y: F2, parent: D })
  c0.cushion.removeFromParent()
  k.bake(c0.group)
  const chairs = [c0.group, c0.group.clone(), c0.group.clone()]
  D.add(chairs[1], chairs[2])
  /** Три стула в ряд у фанерной стены (спинками к стене): изголовье — у окна. */
  const BED_X = IV0 + 0.34
  const BED_Z = [-2.76, -2.24, -1.72]
  const DAY: [number, number, number][] = [
    [MID - 0.02, -3.92, 180],
    [BED_X, -2.3, 90],
    [BED_X, -1.5, 90],
  ]
  // пиджак Остапа на спинке крайнего стула и шляпа на гвозде
  const jacket = k.group(0, 0, 0, { parent: chairs[2] })
  const grey = k.mat('#8f9196', { rough: 0.95 })
  soft(k, 0.44, 0.46, 0.13, 0.05, grey, 0, 0.6, -0.235, jacket)
  for (const s of [-1, 1]) rod(k, [s * 0.2, 0.98, -0.25], [s * 0.25, 0.42, -0.3], 0.045, grey, jacket, 6)
  k.box(0.2, 0.1, 0.012, k.mat('#6f7176', { rough: 0.9 }), 0, 0.72, -0.302, { parent: jacket, cast: false })
  const hat = k.group(IV0 + 0.1, F2 + 1.62, -0.55, { parent: D })
  k.box(0.02, 0.02, 0.06, M.iron, -0.07, 0.12, 0, { parent: hat })
  const felt = k.mat('#b8b2a4', { rough: 0.95 })
  const hb = k.group(0, 0, 0, { parent: hat, rz: 78 })
  k.cyl(0.19, 0.19, 0.012, felt, 0, 0, 0, { parent: hb, seg: 18 })
  k.cyl(0.09, 0.105, 0.11, felt, 0, 0.01, 0, { parent: hb, seg: 16 })
  k.cyl(0.107, 0.107, 0.03, k.mat('#3a342c', { rough: 0.9 }), 0, 0.012, 0, { parent: hb, seg: 16, cast: false })
  // малиновые башмаки Остапа — под стулом в ногах
  for (const dz of [0, 0.13]) k.ball(0.06, k.mat('#a8243a', { rough: 0.4 }), 0.1, 0.045, 0.2 + dz, { parent: jacket, scale: [1.9, 0.7, 0.8], seg: 10 })
  // подоконник: железные дощечки, трафарет, банка краски, кисть
  const SY = at.ivWin.y0 + 0.004
  const work = k.group(0, 0, 0, { parent: D })
  const iron = k.mat('#4a4a4e', { rough: 0.45, metal: 0.6 })
  for (let i = 0; i < 5; i++) k.box(0.27, 0.006, 0.17, iron, at.ivWin.x - 0.36 + (i % 2) * 0.01, SY + i * 0.007, ZB + 0.02, { parent: work, ry: (i * 7) % 5 })
  const plate = (done: number, x: number, y: number, z: number, o: { rx?: number; ry?: number } = {}) => {
    const p = k.group(x, y, z, { parent: work, ry: o.ry ?? 0, rx: o.rx ?? 0 })
    k.box(0.27, 0.006, 0.17, iron, 0, 0, 0, { parent: p })
    k.plane(0.262, 0.162, k.mat('#ffffff', { map: plateTex(done), rough: 0.5 }), 0, 0.0068, 0, { parent: p, rx: -90 })
  }
  plate(0.45, at.ivWin.x - 0.06, SY, ZB + 0.0, { ry: 6 })
  // готовые сохнут — прислонены к раме
  plate(1, at.ivWin.x - 0.28, SY + 0.085, ZB - 0.07, { rx: 68, ry: 4 })
  plate(1, at.ivWin.x + 0.28, SY + 0.085, ZB - 0.075, { rx: 70, ry: -5 })
  k.box(0.3, 0.004, 0.11, k.mat('#8a6a3a', { rough: 0.9 }), at.ivWin.x - 0.04, SY + 0.012, ZB - 0.03, { parent: work, ry: 6, cast: false })
  k.cyl(0.045, 0.04, 0.08, k.mat('#2a2a2e', { rough: 0.4, metal: 0.5 }), at.ivWin.x + 0.4, SY, ZB + 0.02, { parent: work, seg: 10 })
  k.cyl(0.04, 0.04, 0.006, k.mat('#0e0e10', { rough: 0.15 }), at.ivWin.x + 0.4, SY + 0.076, ZB + 0.02, { parent: work, seg: 10, cast: false })
  rod(k, [at.ivWin.x + 0.38, SY + 0.085, ZB + 0.03], [at.ivWin.x + 0.27, SY + 0.012, ZB + 0.09], 0.007, k.mat('#a8742a', { rough: 0.6 }), work, 5)
  // «старая зазубренная бритва»: ручка и раскрытое лезвие
  const razor = k.group(0, 0, 0, { parent: D })
  k.box(0.13, 0.012, 0.022, k.mat('#2a1e16', { rough: 0.5 }), -0.045, 0, 0, { parent: razor })
  const blade = k.box(0.11, 0.004, 0.026, k.mat('#c8ccd0', { rough: 0.18, metal: 0.9 }), 0.065, 0.006, 0.004, { parent: razor })
  blade.rotation.y = 0.5
  const RAZ_SILL: V3 = [at.ivWin.x + 0.17, SY + 0.004, ZB + 0.0]
  const RAZ_FLOOR: V3 = [IV0 + 0.92, F2 + 0.008, 0.46]
  // вафельное полотенце: на гвозде у двери, на руке, на полу
  const towelM = k.mat('#ffffff', { map: rep(waffleTex(), 6, 10), rough: 1, side: THREE.DoubleSide })
  const towelNail = k.group(IV0 + 0.04, F2 + 1.62, 0.06, { parent: D })
  k.box(0.02, 0.02, 0.05, M.iron, 0, 0.02, 0, { parent: towelNail })
  drape(k, 0.3, 0.72, 2, 0.02, towelM, 0.03, 0, 0, { parent: towelNail, ry: 90 })
  const towelFloor = soft(k, 0.34, 0.07, 0.26, 0.03, towelM, IV0 + 0.62, F2, 0.6, D)
  towelFloor.rotation.z = 0.5
  // выключатель у двери и провод к потолку
  k.cyl(0.035, 0.04, 0.03, k.mat('#1a1614', { rough: 0.5 }), IV0 + 0.012, F2 + 1.38, 0.24, { parent: D, rz: -90, seg: 12 })
  k.box(0.05, 0.016, 0.012, M.brass, IV0 + 0.05, F2 + 1.395, 0.24, { parent: D, cast: false })
  rod(k, [IV0 + 0.012, F2 + 1.42, 0.24], [IV0 + 0.012, C2 - 0.03, 0.24], 0.005, k.mat('#2a2622', { rough: 0.8 }), D, 3)
  // лампочка: стекло, свет и ореол
  const bulb = k.ball(0.042, k.glow('#fff0c0', 0.95), MID, C2 - 0.66, -1.4, { parent: D, cast: false, scale: [1, 1.25, 1] })
  const bulbOff = k.ball(0.04, k.mat('#f2ead2', { rough: 0.3 }), MID, C2 - 0.66, -1.4, { parent: D, cast: false, scale: [1, 1.25, 1] })
  const bulbHalo = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDisc('#ffe2a0'), transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }))
  bulbHalo.scale.set(0.9, 0.9, 1)
  bulbHalo.position.set(MID, C2 - 0.66, -1.4)
  D.add(bulbHalo)
  // один источник на всю главу: лампочка, «голубоватый аквариумный свет уличного фонаря» из окна, серый день,
  // а в переулке — свет из двери пивной (он переставляется и перекрашивается по обстоятельствам)
  const light = new THREE.PointLight('#ffd49a', 0, 13, 1.0)
  D.add(light)
  const C_BULB = new THREE.Color('#ffd49a')
  const C_BLUE = new THREE.Color('#8fc0e6')
  const C_DAY = new THREE.Color('#e8eef2')
  const C_PUB = new THREE.Color('#ffc070')
  // чёрная лужа на полу у изголовья; по ней плывёт свет фонаря
  const pud = k.group(IV0 + 0.98, F2 + 0.034, -3.02, { parent: D })
  const pg = new THREE.CircleGeometry(1, 40)
  const pp = pg.attributes.position
  for (let i = 1; i < pp.count; i++) {
    const a = Math.atan2(pp.getY(i), pp.getX(i))
    const kk = 1 + 0.16 * Math.sin(a * 3 + 1) + 0.09 * Math.sin(a * 5 + 2.2)
    pp.setXY(i, pp.getX(i) * kk, pp.getY(i) * kk)
  }
  const pudM = new THREE.Mesh(pg, new THREE.MeshStandardMaterial({ color: '#050406', roughness: 0.06, metalness: 0.5 }))
  pudM.rotation.x = -Math.PI / 2
  pudM.scale.set(0.42, 0.3, 1)
  pud.add(pudM)
  const pudGlint = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDisc('#bfe0f4'), transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }))
  pudGlint.scale.set(0.26, 0.09, 1)
  pudGlint.position.set(0, 0.01, 0)
  pud.add(pudGlint)
  pud.visible = false

  // ── куклы главы ──
  const ippV = doll(k, IPPOLIT_SHIRT, 0, 0, { ...STAND }, { parent: D })
  const ippJ = doll(k, IPPOLIT_FINAL, 0, 0, { ...STAND }, { parent: D })
  const ostG = doll(k, OSTAP_GREY, 0, 0, { ...STAND }, { parent: D })
  const ostS = doll(k, OSTAP_SHIRT, 0, 0, { ...STAND }, { parent: D })
  for (const d of [ippV, ippJ, ostG, ostS]) d.root.visible = false
  k.talker('ipp', ippV)
  k.talker('ipp', ippJ)
  k.talker('ostap', ostG)
  k.talker('ostap', ostS)
  // жилет со звёздами — на кукле без пиджака
  const vt = vestTex()
  const vest = new THREE.Mesh(new THREE.CylinderGeometry(0.166, 0.166, 0.53, 28, 1, true), new THREE.MeshStandardMaterial({ map: vt, alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.55, metalness: 0.08 }))
  vest.position.set(0, 0.135, 0)
  vest.rotation.y = Math.PI
  vest.scale.set(1, 1, 0.8)
  vest.castShadow = false
  ippV.torso.add(vest)
  // фуражка, полотенце на правой руке, бритва в руке
  const cap = yachtCap(k, ippJ.head, 1.2)
  cap.position.set(0, 0.112, -0.006)
  cap.rotation.x = -0.1
  cap.visible = false
  const towelArm = k.cyl(0.058, 0.064, 0.2, towelM, 0, -0.24, 0, { parent: ippJ.armR.b, seg: 10, cast: false })
  towelArm.visible = false
  // тень Ипполита Матвеевича на фанерной стене: та же кукла, сплющенная косой проекцией от света фонаря
  const shadowBox = new THREE.Group()
  shadowBox.matrixAutoUpdate = false
  const XW = IV0 + 0.022
  const ky = 0.33
  const kz = 1.5
  shadowBox.matrix.set(0, 0, 0, XW, ky, 1, 0, -ky * XW, kz, 0, 1, -kz * XW, 0, 0, 0, 1)
  shadowBox.matrixWorldNeedsUpdate = true
  D.add(shadowBox)
  const shD = doll(k, IPPOLIT_FINAL, 0, 0, { ...STAND }, { parent: shadowBox })
  const shM = new THREE.MeshBasicMaterial({ color: 0x07080b, fog: false })
  shD.root.traverse((o) => {
    if (o instanceof THREE.Mesh) {
      o.material = shM
      o.castShadow = false
      o.receiveShadow = false
      o.frustumCulled = false
    }
  })
  shD.root.visible = false
  // рука с бритвой в тени — отдельным клинком
  const shBlade = k.box(0.02, 0.2, 0.03, shM, 0, -0.2, 0.05, { parent: shD.armR.c, cast: false })
  shBlade.frustumCulled = false
  const razorHand = k.group(0, -0.07, 0.04, { parent: ippJ.armR.c })
  k.box(0.012, 0.11, 0.022, k.mat('#2a1e16', { rough: 0.5 }), 0, 0, 0, { parent: razorHand, cast: false })
  k.box(0.004, 0.1, 0.026, k.mat('#c8ccd0', { rough: 0.18, metal: 0.9 }), 0, -0.1, 0.01, { parent: razorHand, cast: false })
  razorHand.visible = false

  // ── переулок: дождь, мокрая ночь, пивная «Орел» ──
  const N = 300
  const rp = new Float32Array(N * 6)
  for (let i = 0; i < N; i++) {
    const x = -15 + k.rnd() * 30
    const y = YG + k.rnd() * 10
    const z = -13 + k.rnd() * 8.2
    rp.set([x, y, z, x - 0.1, y - 0.55, z], i * 6)
  }
  const rg = new THREE.BufferGeometry()
  rg.setAttribute('position', new THREE.BufferAttribute(rp, 3))
  const rain = new THREE.LineSegments(rg, new THREE.LineBasicMaterial({ color: 0xd4dce2, transparent: true, opacity: 0.32, fog: false }))
  rain.frustumCulled = false
  rain.visible = false
  k.root.add(rain)
  const wet = k.group()
  const puddles = [k.puddle(-2.4, -8.8, 1.3, 0.5, YG + 0.012), k.puddle(4.2, -9.6, 1.6, 0.6, YG + 0.012), k.puddle(-8.6, -7.4, 1.1, 0.45, YG + 0.012), k.puddle(1.0, -5.7, 0.7, 0.3, YG + 0.158)]
  for (const p of puddles) wet.add(p)
  const fenceGlints: THREE.Sprite[] = []
  for (let i = 0; i < 12; i++) fenceGlints.push(glintSprite(wet, -3.0 + i * 1.5, YG + 0.9 + (i % 3) * 0.45, at.fenceZ + 0.03, 0.34))
  // «веночки водяной пыли» у газового фонаря
  const wreath = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDisc('#cfe4f0', 'ring'), transparent: true, opacity: 0.34, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }))
  wreath.position.set(at.lamp.x, YG + 3.75, at.lamp.z)
  wreath.scale.set(3.4, 3.4, 1)
  wet.add(wreath)
  wet.visible = false
  // пивная «Орел»: свет из двери, пьяный
  const PUB = { x: -11.4, z: -4.93 }
  const pubGlow = k.plane(0.86, 2.0, k.glow('#f2c060', 0.9), PUB.x, YG + 1.05, PUB.z - 0.035, { ry: 180 })
  pubGlow.visible = false
  const drunk = doll(k, PYANY, PUB.x, PUB.z - 0.6, { ...STAND, turn: 180 })
  drunk.root.position.y = W
  drunk.root.visible = false
  drunk.sway = 5

  // ── ночные видения: «горные хребты, украшенные дикими транспарантами, летал перед глазами Изнуренков…» ──
  const son = k.group(...SON)
  {
    const rock = k.mat('#6a665e', { rough: 1, flat: true })
    const snow = k.mat('#e8e8e2', { rough: 0.9, flat: true })
    k.box(11, 0.2, 6, k.mat('#4a463e', { rough: 1 }), 0, -0.2, -1.5, { parent: son })
    k.box(11, 7, 0.2, k.mat('#8a8a84', { rough: 1 }), 0, -0.2, -4.4, { parent: son, cast: false })
    for (const [x, h, r] of [[-3.6, 3.4, 1.7], [-1.9, 4.4, 2.0], [0.2, 3.7, 1.8], [2.2, 4.8, 2.1], [3.9, 3.2, 1.6]] as const) {
      k.cyl(0, r, h, rock, x, 0, -3.2, { parent: son, seg: 6 })
      k.cyl(0, r * 0.3, h * 0.3, snow, x, h * 0.7, -3.2, { parent: son, seg: 6, cast: false })
    }
    // дикий транспарант на хребте: полотнище между шестами
    for (const s of [-1, 1]) rod(k, [-0.9 + s * 1.3, 3.3, -2.9], [-0.9 + s * 1.3, 5.3, -2.9], 0.03, k.mat('#3a2c20', { rough: 0.8 }), son, 5)
    k.plane(2.6, 1.3, k.mat('#ece2c8', { rough: 0.95, side: THREE.DoubleSide }), -0.9, 4.6, -2.9, { parent: son, rz: -7 })
    for (let i = 0; i < 5; i++) k.box(0.3 + (i % 2) * 0.2, 0.5, 0.01, k.mat(['#2a4a7a', RED, '#3a5a34', '#c8a040', '#5a3a6a'][i], { rough: 0.9 }), -1.9 + i * 0.5, 4.3 + (i % 2) * 0.12, -2.88, { parent: son, rz: -7 + i * 9, cast: false })
    k.bake(son)
  }
  const sonIz = doll(k, IZNUR, 0, 0, { ...STAND, armL: [150, 40, 20, 0], armR: [150, -40, 20, 0], legL: [20, 10, 30, 0] }, { parent: son })
  // опрокинутая лодка и тонущие, кирпич с неба, серный дым из расселины
  const boat = k.group(2.6, 0.25, -0.6, { parent: son })
  const hull = new THREE.Mesh(new THREE.SphereGeometry(1, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), k.mat('#5a4630', { rough: 0.8 }))
  hull.scale.set(1.5, 0.5, 0.55)
  hull.castShadow = true
  boat.add(hull)
  k.box(2.9, 0.05, 0.06, k.mat('#3a2c20', { rough: 0.8 }), 0, 0.5, 0, { parent: boat })
  const waterM = k.mat('#5a6a72', { rough: 0.2, metal: 0.3 })
  const water = k.box(4.6, 0.06, 2.4, waterM, 2.6, 0.02, -0.6, { parent: son, cast: false })
  const hands: THREE.Mesh[] = []
  for (const [x, z] of [[1.2, -0.1], [3.6, -1.0], [4.2, 0.0]]) {
    hands.push(k.ball(0.11, k.mat('#d8b58c', { rough: 0.5 }), x, 0.14, z, { parent: son, seg: 10 }))
    const arm = rod(k, [x + 0.12, 0.1, z], [x + 0.2, 0.62, z], 0.035, k.mat('#3a3a40', { rough: 0.9 }), son, 6)
    hands.push(arm)
  }
  const brick = k.box(0.25, 0.065, 0.12, k.mat('#9a5034', { rough: 0.95 }), -3.4, 5, -0.4, { parent: son, rz: 20 })
  k.box(1.6, 0.03, 0.5, k.mat('#0c0a08', { rough: 1 }), -0.9, 0.012, 0.6, { parent: son, ry: 14, cast: false })
  const smoke: THREE.Sprite[] = []
  for (let i = 0; i < 7; i++) smoke.push(k.puff('#d8cc7a', 0.8, -0.9, 0.3, 0.6, 0, son))
  void water
  son.visible = false

  // ── места ──
  const sp = (x: number, z: number, y: number, turn: number, pose: Pose = {}, more: Partial<Spot> = {}): Spot => ({ x, z, y, turn, pose, ...more })
  const ROOM = setV(MID, F2 + 1.4, -1.5, 6.3, 5.5, { pitch: 3 })
  const WINV = setV(MID, F2 + 1.25, -3.55, 3.1, 2.8, { pitch: 4 })
  const DOORV = setV(MID, F2 + 1.3, 0.35, 3.0, 2.8, { pitch: 4 })
  const MIDV = setV(MID, F2 + 1.2, -2.3, 4.0, 3.2, { pitch: 5 })
  const BEDV = setV(IV0 + 0.5, F2 + 0.85, -2.3, 3.2, 2.5, { pitch: 8 })
  const HEADV = setV(IV0 + 0.6, F2 + 1.15, -3.0, 2.6, 2.4, { pitch: 6 })
  const LANE = (x: number, z: number, w = 3.6): View3D => ({ at: [x, YG + 1.25, z], w, h: w * 0.8, yaw: 180, pitch: 8 })
  const SIT_WIN: Pose = { sit: true, seat: 0.5, bow: 16, armL: [62, -8, 34, -10], armR: [66, 8, 30, -10], head: [0, 18, 0] }
  const IPP: Record<string, Spot> = {
    sit40: sp(MID - 0.02, -3.93, F2, 180, SIT_WIN, { frame: WINV }),
    up40: sp(MID + 0.3, -3.3, F2, 10, { armL: ARMS.down, armR: [30, -8, 50, -20], head: [0, -4, 0] }, { frame: WINV }),
    gasp40: sp(MID + 0.25, -2.2, F2, 6, { bow: 8, armL: ARMS.chest, armR: [40, -10, 50, -20], head: [0, -6, 0] }, { frame: MIDV }),
    run40: sp(IV0 + 0.5, 0.86, F2, -60, { bow: 10, armL: [60, 20, 60, 0], armR: [120, -30, 60, 0] }, { speed: 1.9, frame: DOORV }),
    // ночь: «Ипполит Матвеевич угрюмо вошел в комнату»
    sulk40: sp(MID + 0.28, -3.55, F2, 172, { bow: 8, armL: ARMS.back, armR: ARMS.back, head: [0, 22, 0] }, { from: [IV0 + 0.5, 0.86], speed: 0.8, frame: MIDV }),
    enter40: sp(IV0 + 0.62, 0.7, F2, 176, { armL: ARMS.down, armR: [70, 10, 130, -30], head: [0, 12, 0] }, { frame: DOORV }),
    sill40: sp(MID + 0.02, -4.06, F2, 180, { bow: 14, armL: ARMS.down, armR: [70, -6, 20, 0], head: [0, 18, 0] }, { speed: 0.6, frame: WINV }),
    pass40: sp(XR - 0.42, -1.2, F2, 0, { armL: ARMS.down, armR: ARMS.down, head: [0, 4, 0] }, { speed: 0.55, frame: MIDV }),
    pocket40: sp(IV0 + 1.0, -1.66, F2, -92, { bow: 12, armL: ARMS.down, armR: [66, -10, 20, 0], head: [0, 16, 0] }, { speed: 0.5, frame: setV(IV0 + 0.5, F2 + 1.0, -1.7, 2.2, 2.1, { pitch: 6 }) }),
    sleeve40: sp(IV0 + 0.66, 0.3, F2, 150, { armL: [60, -20, 100, -40], armR: [50, -6, 30, 0], head: [0, 14, 0] }, { speed: 0.6, frame: DOORV }),
    switch40: sp(IV0 + 0.5, -0.3, F2, -52, { armL: ARMS.down, armR: [84, -6, 6, 0], head: [0, -2, 0] }, { speed: 0.8, frame: DOORV }),
    head40: sp(IV0 + 1.06, -3.24, F2, -84, { lean: -4, armL: ARMS.down, armR: [86, -62, 8, 0], head: [0, 12, 0] }, { speed: 1.5, frame: HEADV }),
    strike40: sp(IV0 + 0.98, -3.24, F2, -84, { bow: 22, lean: 0, armL: [20, 20, 40, 0], armR: [52, -8, 4, 0], head: [0, 20, 0] }),
    wall40: sp(XR - 0.26, -2.5, F2, -92, { lean: 0, bow: -4, armL: [10, 30, 10, 0], armR: [10, -30, 10, 0], head: [0, 6, 0] }, { speed: 2.4 }),
    creep40: sp(XR - 0.25, 0.5, F2, -96, { bow: 6, armL: [14, 26, 30, 0], armR: [14, -26, 30, 0], head: [20, 8, 0] }, { speed: 0.45 }),
    look40: sp(IV0 + 0.66, 0.78, F2, 170, { armL: ARMS.down, armR: ARMS.down, head: [0, 10, 0] }, { speed: 0.5, frame: DOORV }),
    drop40: sp(IV0 + 0.66, 0.78, F2, 170, { bow: 30, armL: ARMS.down, armR: [56, -6, 10, 0], head: [0, 20, 0] }, { frame: DOORV }),
    // в настоящем доме: у окна (вид с переулка), коридор, лестница
    win40: sp(MID - 0.02, -3.93, F2, 180, SIT_WIN, { frame: { at: [MID, F2 + 1.45, -4.6], w: 2.4, h: 2.2, yaw: 180, pitch: 6 } }),
    kor40: sp(4.75, 1.02, F2, -90, { armL: ARMS.down, armR: ARMS.down, head: [0, -4, 0] }, { frame: { at: [4.45, F2 + 1.25, 0.95], w: 2.4, h: 2.1, pitch: 4 } }),
    stair40: sp(at.stairX + 0.5, 1.12, F2, -100, { bow: 10, armL: ARMS.down, armR: [40, 20, 110, -30], head: [-20, 6, 8] }, { from: [at.stairX + 2.6, 1.05], speed: 1.0, frame: { at: [at.stairX + 0.6, F2 + 1.25, 1.0], w: 3.0, h: 2.4, pitch: 4 } }),
    // переулок
    street40: sp(-2.4, -5.9, W, -90, { bow: 8, armL: ARMS.back, armR: ARMS.back, head: [0, 14, 0] }, { from: [at.doorSt.x + 0.2, -5.5], speed: 0.8, frame: { at: [-2.6, YG + 1.6, -6.4], w: 9, h: 5.6, yaw: 180, pitch: 12 } }),
    orel40: sp(-7.6, -6.0, W, -96, { bow: -2, armL: ARMS.back, armR: ARMS.back, head: [0, -4, 0] }, { speed: 0.7, frame: LANE(-9.4, -5.8, 5.6) }),
    back40: sp(at.doorSt.x + 0.1, -5.45, W, 0, { armL: ARMS.down, armR: ARMS.down, head: [0, 4, 0] }, { speed: 1.2, frame: LANE(at.doorSt.x + 0.6, -5.8, 4.4) }),
    brill40: sp(8.8, -6.1, W, 90, { bow: 10, armL: ARMS.down, armR: ARMS.down, head: [0, 18, 0] }, { from: [at.doorSt.x + 0.2, -5.5], speed: 1.0, frame: { at: [0.8, YG + 1.6, -6.4], w: 11, h: 6.4, yaw: 180, pitch: 12 } }),
    lane40: sp(-1.6, -5.95, W, -90, { armL: ARMS.down, armR: ARMS.down, head: [0, 8, 0] }, { from: [5.2, -6.0], speed: 0.8, frame: LANE(1.4, -6.0, 6.4) }),
    ahead40: sp(at.doorSt.x + 1.4, -5.7, W, -90, { bow: 6, armL: ARMS.down, armR: ARMS.down, head: [0, 14, 0] }, { speed: 1.5, frame: LANE(at.doorSt.x + 2.4, -5.9, 5.6) }),
    vhod40: sp(at.doorSt.x + 0.5, -5.5, W, -50, { bow: 6, armL: ARMS.down, armR: ARMS.down, head: [0, 16, 0] }, { frame: LANE(at.doorSt.x + 0.9, -5.8, 3.8) }),
    dozhd40: sp(1.2, -5.9, W, 90, { bow: 10, armL: [60, 16, 60, 0], armR: [70, -16, 60, 0] }, { from: [at.doorSt.x + 0.2, -5.5], speed: 2.2, frame: { at: [-1.6, YG + 1.6, -6.4], w: 10, h: 6, yaw: 180, pitch: 12 } }),
  }
  const OST: Record<string, Spot> = {
    door40: sp(IV0 + 0.28, 0.86, F2, 90, { armL: [30, 16, 20, 0], armR: [30, -16, 20, 0], head: [0, -4, 0] }, { frame: DOORV }),
    shout40: sp(IV0 + 0.72, 0.5, F2, 172, { armL: [40, 10, 40, 0], armR: [130, -20, 20, 0], head: [0, -6, 0] }, { frame: DOORV }),
    whisper40: sp(MID + 0.1, -1.2, F2, 176, { bow: 14, armL: [40, 20, 80, 20], armR: [40, -20, 80, -20], head: [0, 8, 0] }, { speed: 1.4, frame: MIDV }),
    out40: sp(IV0 - 0.9, 0.86, F2, -90, {}, { speed: 2.2 }),
    banter40: sp(MID + 0.12, -1.0, F2, 178, { armL: ARMS.back, armR: [44, -10, 70, -30], head: [0, 4, 0] }, { from: [IV0 + 0.5, 0.86], speed: 0.9, frame: MIDV }),
    yawn40: sp(MID + 0.12, -1.0, F2, 140, { bow: -12, armL: [176, 16, 4, 0], armR: [176, -16, 4, 0], head: [0, -30, 0] }, { frame: setV(MID, F2 + 1.5, -1.0, 2.6, 3.0, { pitch: 2 }) }),
    sleep40: sp(IV0 + 0.44, -1.28, F2 + 0.675, 0, { armL: [-86, 9, 6, 0], armR: [20, 8, 60, -40], head: [14, 0, 0] }, { lie: 1, frame: BEDV }),
    dead40: sp(IV0 + 0.34, -1.3, F2 + 0.66, -34, { armL: [-80, 4, 4, 0], armR: [10, 4, 20, -20], head: [-30, -10, 0] }, { lie: 1, frame: BEDV }),
    // переулок
    lane40: sp(-0.9, -5.6, W, -90, { armL: [60, -30, 60, 0], armR: ARMS.down, head: [0, 6, 0] }, { from: [5.9, -5.65], speed: 0.8, frame: LANE(1.4, -6.0, 6.4) }),
    hug40: sp(-0.9, -5.6, W, -110, { lean: 8, armL: [70, -40, 50, 0], armR: [30, -10, 60, 0], head: [0, 10, 12] }, { frame: LANE(-1.2, -5.9, 3.4) }),
    laugh40: sp(-0.9, -5.6, W, -100, { bow: -8, armL: [30, 20, 100, 20], armR: [30, -20, 100, -20], head: [0, -14, 0] }, { frame: LANE(-1.2, -5.9, 3.4) }),
    vhod40: sp(at.doorSt.x + 1.5, -5.85, W, -90, { armL: ARMS.down, armR: [44, -10, 60, -20], head: [0, 6, 0] }, { speed: 1.6, frame: LANE(at.doorSt.x + 0.9, -5.8, 3.8) }),
    dozhd40: sp(2.6, -5.6, W, 90, { bow: 8, armL: [60, 16, 60, 0], armR: [130, -16, 30, 0] }, { from: [at.doorSt.x + 0.8, -5.5], speed: 2.4, frame: { at: [-1.6, YG + 1.6, -6.4], w: 10, h: 6, yaw: 180, pitch: 12 } }),
  }
  // виды площадки и дома
  Object.assign(views, {
    komnata40: ROOM,
    okno40: WINV,
    dver40: DOORV,
    stulya40: BEDV,
    podokonnik40: setV(MID, at.ivWin.y0 + 0.08, ZB - 0.02, 1.25, 1.0, { yaw: -38, pitch: 20 }),
    zhilet40: setV(MID + 0.1, F2 + 1.02, -3.93, 1.1, 1.05, { pitch: 3 }),
    ten40: setV(IV0, F2 + 1.3, -1.25, 2.5, 2.4, { pitch: 3 }),
    luzha40: setV(IV0 + 0.85, F2 + 0.2, -2.86, 1.7, 1.35, { pitch: 30 }),
    ruka40: setV(IV0 + 0.7, F2 + 0.42, -2.75, 1.5, 1.25, { pitch: 14 }),
    pidzhak40: setV(IV0 + 0.4, F2 + 0.82, -1.72, 1.5, 1.45, { pitch: 5 }),
    vykl40: setV(IV0, F2 + 1.3, 0.0, 1.8, 1.6, { pitch: 2 }),
    britva40: setV(MID + 0.17, at.ivWin.y0 + 0.05, ZB + 0.0, 0.62, 0.5, { yaw: -40, pitch: 28 }),
    pol40: setV(IV0 + 0.78, F2 + 0.1, 0.52, 1.3, 1.05, { pitch: 32 }),
    snaruzhi40: { at: [MID, F2 + 1.45, -4.6], w: 2.4, h: 2.2, yaw: 180, pitch: 6 },
    stena40: { at: [MID + 0.16, F2 + 1.2, -0.5], w: 1.9, h: 2.3, yaw: -8, pitch: 7 },
    noch40: { at: [-2.4, YG + 2.2, -7.0], w: 15, h: 8.6, yaw: 180, pitch: 14 },
    orel40: { at: [-10.2, YG + 1.5, -5.6], w: 6.0, h: 4.4, yaw: 180, pitch: 6 },
    fonar40: { at: [at.lamp.x, YG + 2.6, at.lamp.z], w: 4.4, h: 4.8, yaw: 160, pitch: 4 },
    vhod40: LANE(at.doorSt.x + 0.9, -5.8, 3.8),
    dozhd40: { at: [0, 4.3, -5.0], w: 16.5, h: 11.5, yaw: 180, pitch: 10 },
    kor40: { at: [4.45, F2 + 1.25, 0.95], w: 2.4, h: 2.1, pitch: 4 },
    lestn40: { at: [at.stairX + 0.6, F2 + 1.25, 1.0], w: 3.0, h: 2.4, pitch: 4 },
  } satisfies Record<string, View3D>)

  // метки предметов осмотра (на площадке)
  Object.assign(scene.hotspots, {
    zhilet40: sv(MID + 0.16, F2 + 1.02, -3.93),
    doshchechki40: sv(MID - 0.06, at.ivWin.y0 + 0.03, ZB),
    britva40: sv(RAZ_SILL[0], RAZ_SILL[1] + 0.02, RAZ_SILL[2]),
    stulya40: sv(IV0 + 0.46, F2 + 0.62, -2.24),
    pidzhak40: sv(IV0 + 0.36, F2 + 0.86, -1.72),
    vykl40: sv(IV0 + 0.05, F2 + 1.38, 0.24),
    luzha40: sv(IV0 + 0.98, F2 + 0.05, -3.02),
    polotence40: sv(IV0 + 0.62, F2 + 0.08, 0.6),
    dver40: sv(IV0 + 0.02, F2 + 1.2, 0.85),
  })

  // ── поставить на место ──
  type Actor = { cur: string; seq: number; d: Doll | null }
  const AI: Actor = { cur: '?', seq: 0, d: null }
  const AO: Actor = { cur: '?', seq: 0, d: null }
  let main: { ostap: Doll; ipp: Doll } | null = null
  const go = (a: Actor, d: Doll, others: Doll[], table: Record<string, Spot>, key: string | undefined, id: string) => {
    for (const o of others) o.root.visible = false
    const k2 = key && table[key] ? key : ''
    if (k2 === a.cur && a.d === d) return
    const prev = a.cur && a.cur !== '?' && a.d ? table[a.cur] : null
    const prevD = a.d
    a.cur = k2
    a.d = d
    const my = ++a.seq
    const s = k2 ? table[k2] : null
    if (!s) {
      d.root.visible = false
      return
    }
    if (prevD && prevD !== d) {
      d.root.position.copy(prevD.root.position)
      d.v.turn = prevD.v.turn
    }
    d.root.visible = true
    if (s.frame) views[id] = s.frame
    const pose: Pose = { ...STAND, ...(s.pose ?? {}) }
    const lie = !!s.lie
    // лежащая кукла: поворот (turn) становится креном вокруг её длины — изголовьем к окну
    d.root.rotation.order = lie ? 'XYZ' : 'YXZ'
    d.root.rotation.x = lie ? -Math.PI / 2 : 0
    d.root.rotation.z = 0
    d.life = lie ? 0.3 : 1
    const walkable = !!prev && !prev.lie && !lie && !pose.sit && !prev.pose?.sit && Math.abs(prev.y - s.y) < 0.2 && Math.hypot(prev.x - s.x, prev.z - s.z) < 9 && Math.hypot(prev.x - s.x, prev.z - s.z) > 0.04
    if (s.from && !walkable) {
      d.place(s.from[0], s.from[1], s.turn)
      d.root.position.y = s.y
      d.set({ ...STAND, turn: s.turn })
      void d.walkTo(s.x, s.z, s.speed ?? 1.0).then(() => {
        if (a.seq === my) void d.pose({ ...pose, turn: s.turn }, 0.5)
      })
    } else if (walkable) {
      d.root.position.y = s.y
      void d.pose({ ...STAND }, 0.25)
      void d.walkTo(s.x, s.z, s.speed ?? 0.9).then(() => {
        if (a.seq === my) void d.pose({ ...pose, turn: s.turn }, 0.45)
      })
    } else if (prev && Math.hypot(prev.x - s.x, prev.z - s.z) < 0.3 && !!prev.lie === lie && prevD === d) {
      d.root.position.set(s.x, s.y, s.z)
      void d.pose({ ...pose, turn: s.turn }, 0.5)
    } else {
      d.place(s.x, s.z, s.turn)
      d.root.position.y = s.y
      d.set({ ...pose, turn: s.turn })
    }
  }

  // ── флаги ──
  let litNow = false
  let timeNow = ''
  k.timed.push((time, lit) => {
    litNow = lit
    timeNow = time
    const night = time !== 'rain40' && time !== 'day' && time !== 'dream'
    outD.visible = !night
    outN.visible = night
    lantern.visible = night
  })
  let lamp = ''
  let late = false
  let doorTo = 0
  let doorOpen = 0
  let pub = ''
  let pubT = 0
  let wetOn = false
  let rainOn = false
  let bloodT = 0
  let blood = false
  let sonMode = ''
  let active = false
  let inSet = false
  const flags = (f: Flags) => {
    const ix = f.ix ?? ''
    const mineI = !!f.ipp && !!IPP[f.ipp]
    const mineO = !!f.ostap && !!OST[f.ostap]
    active = ix === 'vest' || ix === 'final' || mineI || mineO || !!f.iv40 || !!f.chairs40 || !!f.late40 || !!f.lamp40
    // куда поставлена обстановка: на площадку или в настоящую комнату
    inSet = f.iv40 === 'set'
    G.visible = inSet
    const home = inSet ? H : k.root
    if (D.parent !== home) home.add(D)
    D.visible = active
    if (!active) {
      AI.cur = AO.cur = '?'
      AI.d = AO.d = null
    }
    // внешность: в начале главы — жилет, потом пиджак; у спящего Остапа — рубашка
    const iD = ix === 'vest' ? ippV : ippJ
    go(AI, iD, [iD === ippV ? ippJ : ippV], IPP, mineI ? f.ipp : undefined, 'ipp')
    const oD = f.ostap === 'sleep40' || f.ostap === 'dead40' ? ostS : ostG
    go(AO, oD, [oD === ostS ? ostG : ostS], OST, mineO ? f.ostap : undefined, 'ostap')
    // настоящие куклы дома прячутся, когда в комнате — куклы этой главы
    if (main && (ix === 'vest' || ix === 'final' || mineI)) main.ipp.root.visible = false
    if (main && mineO) main.ostap.root.visible = false
    cap.visible = f.cap40 === '1'
    towelNail.visible = f.towel40 === 'nail'
    towelArm.visible = f.towel40 === 'arm'
    towelFloor.visible = f.towel40 === 'floor'
    // стулья
    const lay = f.chairs40 ?? ''
    chairs.forEach((c, i) => {
      c.visible = !!lay
      const p = lay === 'bed' ? [BED_X, BED_Z[i], 90] : DAY[i]
      c.position.set(p[0], F2, p[1])
      c.rotation.y = p[2] * D2R
    })
    jacket.visible = hat.visible = f.jacket40 === '1'
    work.visible = f.work40 === '1'
    const rz = f.razor40 ?? ''
    razor.visible = rz === 'sill' || rz === 'floor'
    if (rz === 'sill') {
      razor.position.set(...RAZ_SILL)
      razor.rotation.set(0, 0.5, 0)
    } else if (rz === 'floor') {
      razor.position.set(...RAZ_FLOOR)
      razor.rotation.set(0, 2.2, 0)
    }
    razorHand.visible = rz === 'hand'
    shD.root.visible = inSet && f.shadow40 === '1' && AI.d === ippJ && ippJ.root.visible
    shBlade.visible = rz === 'hand'
    // свет
    lamp = f.lamp40 ?? ''
    const wasLate = late
    late = f.late40 === '1'
    if (wasLate && !late) for (const w of at.litWindows) w.visible = litNow
    bulb.visible = bulbHalo.visible = lamp === 'on'
    bulbOff.visible = lamp !== 'on'
    doorTo = f.door40 === 'open' ? 1 : 0
    const b = f.blood40 === '1'
    if (b && !blood) bloodT = 0
    blood = b
    pud.visible = b
    rainOn = f.rain40 === '1'
    rain.visible = rainOn
    wetOn = f.wet40 === '1'
    wet.visible = wetOn
    const pm = f.pub40 ?? ''
    if (pm !== pub) {
      pub = pm
      pubT = 0
    }
    pubGlow.visible = !!pm
    drunk.root.visible = pm === 'out' || pm === 'shout'
    sonMode = f.son40 ?? ''
    son.visible = !!sonMode
    if (at.ivLit && (lamp === 'off' || late) && lamp !== 'on') at.ivLit.visible = false
  }

  // ── эффекты ──
  let clock = 0
  let strikeAt = -10
  let twitchAt = -10
  let bangAt = -10
  k.fx('strike40', 1.2, (p) => {
    if (p < 0.05) strikeAt = clock
  })
  k.fx('twitch40', 2.4, (p) => {
    if (p < 0.05) twitchAt = clock
  })
  k.fx('bang40', 0.8, (p) => {
    if (p < 0.05) bangAt = clock
  })

  const rpA = rg.attributes.position as THREE.BufferAttribute
  const tick = (t: number, dt: number) => {
    clock = t
    // дождь в переулке
    if (rainOn) {
      const a = rpA.array as Float32Array
      const fall = dt * 12
      for (let i = 0; i < a.length; i += 6) {
        a[i + 1] -= fall
        a[i + 4] -= fall
        if (a[i + 4] < YG) {
          a[i + 1] = YG + 10
          a[i + 4] = YG + 9.45
        }
      }
      rpA.needsUpdate = true
    }
    if (wetOn) {
      fenceGlints.forEach((s, i) => ((s.material as THREE.SpriteMaterial).opacity = 0.2 + 0.6 * Math.max(0, Math.sin(t * 1.3 + i * 1.7)) ** 3))
      wreath.material.opacity = 0.3 + 0.08 * Math.sin(t * 2.3) + 0.04 * Math.sin(t * 7.1)
      wreath.scale.setScalar(3.4 + 0.2 * Math.sin(t * 1.1))
    }
    // пивная: вытолкнули пьяного — вылетает из двери, шатается, орёт
    if (pub === 'out' || pub === 'shout') {
      pubT += dt
      const q = Math.min(1, pubT / 1.1)
      if (pub === 'out') {
        drunk.root.position.set(PUB.x + q * 0.9, W + Math.sin(q * Math.PI) * 0.12, PUB.z - 0.5 - q * 1.5)
        drunk.v.turn = 180 - q * 40
        drunk.v.lean = (1 - q) * 22 + Math.sin(t * 2) * 5
        drunk.v.bow = 26 * (1 - q)
        drunk.v.armL0 = 60 + 40 * (1 - q)
        drunk.v.armR0 = 50 + 60 * (1 - q)
      } else {
        drunk.root.position.set(PUB.x + 0.9, W, PUB.z - 2.0)
        drunk.v.turn = 90
        drunk.v.bow = -12
        drunk.v.headX = -26
        drunk.v.armL0 = 150 + Math.sin(t * 5) * 14
        drunk.v.armR0 = 130 + Math.sin(t * 4.3) * 18
        drunk.v.lean = Math.sin(t * 1.7) * 9
        drunk.say(0.2)
      }
    }
    if (sonMode) {
      // Изнуренков летает, подрагивая ляжками; лодка переворачивается; кирпич падает; серный дым
      sonIz.root.position.set(Math.sin(t * 0.9) * 3.2, 2.6 + Math.sin(t * 1.7) * 0.5, -1.2)
      sonIz.root.rotation.z = Math.sin(t * 0.9 + 1.2) * 0.5
      sonIz.v.turn = Math.cos(t * 0.9) * 60
      sonIz.v.legL0 = 20 + Math.sin(t * 16) * 16
      sonIz.v.side = Math.sin(t * 16) * 5
      boat.rotation.x = Math.sin(t * 0.8) * 0.5 + (sonMode === 'lodki' ? Math.PI * Math.min(1, (t * 0.4) % 2) : Math.PI)
      hands.forEach((h, i) => (h.position.y += Math.sin(t * 2.2 + i) * 0.0016))
      const bq = (t * 0.5) % 1
      brick.position.set(-3.4 + bq * 0.4, 5.6 - bq * bq * 5.4, -0.4)
      brick.rotation.set(t * 3, 0, t * 2)
      smoke.forEach((s, i) => {
        const q = (t * 0.22 + i / smoke.length) % 1
        s.position.set(-0.9 + Math.sin(q * 5 + i) * 0.5, 0.2 + q * 3.2, 0.6 + Math.cos(q * 4 + i) * 0.2)
        const sc = 0.6 + q * 1.8
        s.scale.set(sc, sc, 1)
        s.material.opacity = 0.5 * Math.sin(q * Math.PI)
      })
    }
    if (!active) return
    // дверь площадки
    doorOpen += (doorTo - doorOpen) * Math.min(1, dt * (doorTo ? 9 : 2.6))
    setDoor.rotation.y = (-90 - doorOpen * 78) * D2R
    // свет в комнате: лампочка, фонарь, серый день
    let want = 0
    if (pub && !inSet) {
      light.position.set(PUB.x, YG + 1.6, PUB.z - 1.0)
      light.color.copy(C_PUB)
      want = 5
    } else if (lamp === 'on') {
      light.position.set(MID + 0.5, C2 - 0.8, -1.4)
      light.color.copy(C_BULB)
      want = 6.5
    } else if (lamp === 'off') {
      light.position.set(MID + 0.3, F2 + 1.1, ZB + 0.45)
      light.color.copy(C_BLUE)
      want = 6.6
    } else if (timeNow === 'rain40') {
      light.position.set(MID + 0.5, F2 + 1.9, ZB + 0.7)
      light.color.copy(C_DAY)
      want = 5.5
    }
    light.intensity += (want - light.intensity) * Math.min(1, dt * (lamp === 'off' ? 3 : 14))
    if (at.ivLit) at.ivLit.visible = litNow && lamp === 'on'
    if (late) for (const w of at.litWindows) if (w !== at.ivLit) w.visible = false
    // лужа растёт, по ней плывёт свет фонаря
    if (blood) {
      bloodT += dt
      const q = Math.min(1, bloodT / 7)
      pudM.scale.set(0.16 + q * 0.3, 0.11 + q * 0.2, 1)
      pudGlint.material.opacity = 0.5 * q
      pudGlint.position.set(Math.sin(t * 0.5) * 0.14 * q, 0.012, Math.cos(t * 0.37) * 0.07 * q)
    }
    // Ипполит Матвеевич: за работой, удар — тенью
    const ik = AI.cur
    const d = AI.d
    if (d && ik === 'sit40') {
      d.v.armR0 = 66 + Math.sin(t * 5.2) * 8
      d.v.armR1 = 8 + Math.sin(t * 2.6) * 10
    }
    if (d && ik === 'win40') d.v.armR0 = 66 + Math.sin(t * 5.2) * 8
    const sg = t - strikeAt
    if (d && sg >= 0 && sg < 1.2 && (ik === 'head40' || ik === 'strike40')) {
      const s = sg < 0.16 ? sg / 0.16 : Math.max(0, 1 - (sg - 0.16) / 0.3)
      d.v.armR1 = -62 + s * 56
      d.v.armR0 = 86 - s * 34
      d.v.bow = s * 24
    }
    if (shD.root.visible && d) {
      shD.root.position.copy(d.root.position)
      for (const key of Object.keys(d.v)) shD.v[key] = d.v[key]
    }
    // «Тело его два раза выгнулось и завалилось к спинкам стульев»
    const tg = t - twitchAt
    if (AO.cur === 'dead40' || AO.cur === 'sleep40') {
      const tw = tg >= 0 && tg < 2.2 ? Math.max(0, Math.sin(tg * Math.PI * 2 * 0.9)) * (tg < 1.2 ? 1 : 0) : 0
      ostS.root.position.y = (AO.cur === 'dead40' ? F2 + 0.66 : F2 + 0.675) + tw * 0.09
      ostS.v.bow = -tw * 16
      if (AO.cur === 'sleep40') ostS.v.armR2 = 60 + Math.sin(t * 1.1) * 3
    }
    if (AO.cur === 'laugh40') {
      ostG.v.bow = -8 + Math.sin(t * 8) * 4
      ostG.v.headX = -14 + Math.sin(t * 8) * 4
    }
    if (AO.cur === 'banter40') ostG.v.armR0 = 44 + Math.sin(t * 2.3) * 14
    // грохот в коридоре: дверь вздрагивает
    const bg = t - bangAt
    if (bg >= 0 && bg < 0.8) setDoor.rotation.y += Math.exp(-bg * 7) * Math.sin(bg * 46) * 0.05
  }

  return {
    tick,
    flags,
    attach(d) {
      main = d
    },
  }
}
