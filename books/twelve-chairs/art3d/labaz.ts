// Старгород в дни кризиса — в объёме (глава XXVII «Замечательная допровская корзинка»).
// «Старгородское отделение эфемерного «Меча и орала» вместе с молодцами из «Быстроупака» выстроилось в длиннейшую
// очередь у мучного лабаза «Хлебопродукта». Прохожие останавливались»; «А дальше всех стоял Полесов»; «Граждане
// недоверчиво подкручивали усы, вступали с Полесовым в спор и ссылались на «Старгородскую правду»»; «Молодцы
// из «Быстроупака»… перешли на бакалею и образовали чайно-сахарную очередь»; «ограничить отпуск товаров в одни руки
// по фунту сахара и по пять фунтов муки»; «Первым в очереди за сахаром стоял Альхен. За ним — его жена Сашхен, Паша
// Эмильевич, четыре Яковлевича и все пятнадцать призреваемых старушек в туальденоровых нарядах»; «Альхен увел свою
// очередь в другой кооператив»; «Паша сыпал сахар горкой на ладонь и отправлял в свою широкую пасть»; «приспособил
// его для перетаскивания скупленного на привозной рынок. Там Альхен застенчиво перепродавал в частные лавочки
// добытые сахар, муку, чай и маркизет».
//
// Три участка по X; зритель смотрит из +Z в −Z; тени идут за видом (shadowFollow). Очередь — частью живыми
// куклами (члены «Меча и орала», «молодцы» из «Быстроупака», Полесов, спорщики), частью копиями (InstancedMesh).
//  A. Улица с лабазом (x ≈ −24…10): слева — бакалея «БАКАЛЕЯ · ЧАЙ · САХАР» (сахарная голова и чайник на вывеске);
//     посередине — кирпичный мучной лабаз «ХЛЕБОПРОДУКТ» с широкими распахнутыми воротами (внутри — штабеля мешков,
//     весы-десятичные, приказчик в фартуке); справа — каменный дом. Очередь — от ворот лабаза вправо по тротуару;
//     дальше всех — Полесов. У лабаза — телега «Быстроупака» с мешками.
//  B. Старгико и другой кооператив (x ≈ 30…60): очередь Альхена — от дверей Старгико влево; процессия уходит
//     вправо, к «КООПЕРАТИВУ».
//  C. Привозной рынок (x ≈ 74…88): частные лавочки под навесами, перекупщик за прилавком; Паша с мешком.
//
// Время: day (по умолчанию).
// Флаги:
//   q     = flour (очередь у лабаза) | sugar («молодцы» — в чайно-сахарной очереди у бакалеи) | empty (кризис: ворота
//           лабаза закрыты, на дверях объявление) | crisis (очереди у лабаза и у бакалеи)
//   pol   = tail (в хвосте) | talk («Дожили…») | argue | roam («кочевал из очереди в очередь») | brows («многозначительно
//           задирал брови и пророчествовал»)
//   cit   = stop (прохожие остановились) | argue (подкручивают усы, газета) | run (бегут домой) | join (в хвосте
//           очереди) | whisper (шепчутся — слухи)
//   notice=1 — объявление «в одни руки»;  dya = cart (Дядьев у телеги с мешками);  kis = count (Кислярский считает деньги)
//   alk   = first | go | busy | market | sell — Альхен;  star = queue | go | koop — Сашхен, Яковлевичи, старушки
//   pasha = eat («сыпал сахар горкой на ладонь») | koop | carry (тащит мешок на рынок) | rest
// Виды: A — wide, soyuz, labaz, prohozhie, ochered, spor, gazeta, begut, bakaleya, krizis, obyavlenie, slukhi;
//   B — stargiko, alkhen, semya, uvel, pasha, kooperativ; C — rynok, lavochka. Говорящие: grazhdane, polesov;
//   виды dyadyev и kisl — на героев. Предметы: labaz, gazeta, obyavlenie.
// (Разработка: ?hotdbg — красные бусины на местах меток.)

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Arm, type Pose } from '../../../src/stage3d/doll'
import { roof, wall, type Flags, type Kit, type V3 } from '../../../src/stage3d/kit'
import { canvasTex, planks, roofTin, stains } from '../../../src/stage3d/textures'
import { ALKHEN, NIKESHA, POLESOV, STARUKHI, VLADYA } from './cast'
import { PACKERS } from './cast/ch10'
import { PASHA, PEREKUP, SASHKHEN, YAKOVLEVICHI } from './cast/ch08'
import { CHARUSH_OUT, DYADYEV_OUT } from './cast/ch19'
import { GRAZHDANE, KISL_OUT, PRIKAZCHIK } from './cast/ch27'
import { Actor, aimHead, plumbAt, Stage, STAND, type Act } from './parts/acts'
import { crowdCopies, type CopySeat } from './parts/auction21'
import { gazetaTex } from './parts/gazeta'
import { burlapTex, sack } from './parts/luggage'
import { rod } from './parts/shapes'
import { roundTree } from './parts/summer'
import { board, brickTex, cameraRig, cart, cobbleTex, Cue, SERIF, slabTex, stoneHouse, woodHouse } from './parts/town'

const INK = '#1c1915'
const RED = '#c8321f'

const FZ = -3.8
const CURB_Z = -1.6
const WALK_H = 0.12
/** A: лабаз и его ворота, бакалея. */
const LAB = { x0: -13, w: 10.5 }
const LAB_DOOR = { x: -8.3, w: 2.6, h: 2.7 }
const BAK = { x0: -22.4, w: 9.0 }
const BAK_DOOR = -16.4
/** Очередь у лабаза: голова — у ворот, дальше вправо по тротуару. */
const QZ = -2.55
const qx = (i: number) => LAB_DOOR.x + 1.6 + i * 0.62
const TAIL = 20
/** Очередь у бакалеи — от дверей влево. */
const bx = (i: number) => BAK_DOOR - 0.9 - i * 0.6
/** B: Старгико и «другой кооператив»; очередь Альхена — от дверей влево. */
const STG = { x0: 38.5, w: 9.5, door: 44.6 }
const KOOP = { x0: 49.4, w: 9.0, door: 55.0 }
const ax = (i: number) => STG.door - 0.6 - i * 0.58
const SHIFT = KOOP.door - STG.door
/** C: привозной рынок. */
const MX = 80

function fit(ctx: CanvasRenderingContext2D, text: string, cx: number, cy: number, size: number, maxW: number, o: { color?: string; font?: string; weight?: number; italic?: boolean } = {}): void {
  ctx.save()
  ctx.font = `${o.italic ? 'italic ' : ''}${o.weight ?? 700} ${size}px ${o.font ?? SERIF}`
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

function signTex2(key: string, lines: { t: string; size: number; color?: string }[], o: { bg?: string; border?: string; w?: number; h?: number } = {}): THREE.CanvasTexture {
  const w = o.w ?? 1024
  const h = o.h ?? 192
  return canvasTex('lab-' + key, w, h, (ctx, cw, ch, rnd) => {
    ctx.fillStyle = o.bg ?? '#2a2420'
    ctx.fillRect(0, 0, cw, ch)
    if (o.border) {
      ctx.strokeStyle = o.border
      ctx.lineWidth = 7
      ctx.strokeRect(10, 10, cw - 20, ch - 20)
    }
    const n = lines.length
    lines.forEach((l, i) => fit(ctx, l.t, cw / 2, (ch * (i + 0.5)) / n + (n === 1 ? 4 : 0), l.size, cw - 70, { color: l.color ?? '#efe6d0' }))
    stains(ctx, cw, ch, rnd, 8, 0.15, 0.3)
  })
}

/** Объявление на воротах лабаза: «отпуск товаров в одни руки». */
function noticeTex(): THREE.CanvasTexture {
  return canvasTex('lab-notice', 300, 400, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#ece4cc'
    ctx.fillRect(0, 0, w, h)
    fit(ctx, 'ОБЪЯВЛЕНИЕ', w / 2, 40, 34, w - 30, { color: RED })
    const rows = ['До прибытия', 'находящегося в пути', 'продовольствия', 'ОТПУСК ТОВАРОВ', 'В ОДНИ РУКИ:', 'сахару — 1 фунт', 'муки — 5 фунтов', '', 'Госторговля · Кооперация']
    rows.forEach((r, i) => fit(ctx, r, w / 2, 92 + i * 33, i === 3 || i === 4 ? 27 : 23, w - 30, { weight: i === 3 || i === 4 ? 700 : 500 }))
    stains(ctx, w, h, rnd, 6, 0.2, 0.3)
  })
}

/** Мешок с мукой: мешковина, по ней — штамп и мучная пыль. */
function flourSackTex(): THREE.CanvasTexture {
  return canvasTex('lab-sack', 128, 128, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#c8b894'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < w; i += 3) {
      ctx.fillStyle = `rgba(70,54,30,${0.08 + rnd() * 0.08})`
      ctx.fillRect(i, 0, 1, h)
      ctx.fillStyle = `rgba(250,244,230,${0.06 + rnd() * 0.08})`
      ctx.fillRect(0, i, w, 1)
    }
    ctx.fillStyle = 'rgba(160,40,30,0.55)'
    ctx.font = `700 22px ${SERIF}`
    ctx.textAlign = 'center'
    ctx.fillText('МУКА', w / 2, h / 2)
    ctx.fillStyle = 'rgba(255,255,250,0.25)'
    for (let i = 0; i < 30; i++) ctx.fillRect(rnd() * w, rnd() * h, 6, 3)
  })
}

// ───────────── мешки ─────────────

/** Штабель мешков (копии одного мешка). */
function sackPile(_k: Kit, m: THREE.Material, spots: V3[], parent: THREE.Object3D, ry = 0): THREE.InstancedMesh {
  const geo = new THREE.SphereGeometry(0.3, 10, 8)
  geo.scale(1, 0.48, 0.72)
  const im = new THREE.InstancedMesh(geo, m, spots.length)
  const m4 = new THREE.Matrix4()
  const q = new THREE.Quaternion()
  const e = new THREE.Euler()
  spots.forEach((p, i) => {
    e.set(0, ry + ((i * 0.618) % 1) * 0.5 - 0.25, ((i * 0.37) % 1) * 0.1 - 0.05)
    q.setFromEuler(e)
    im.setMatrixAt(i, m4.compose(new THREE.Vector3(p[0], p[1] + 0.14, p[2]), q, new THREE.Vector3(1, 1, 1)))
  })
  im.castShadow = true
  im.receiveShadow = true
  im.computeBoundingSphere()
  parent.add(im)
  return im
}

// ───────────── A. улица с лабазом ─────────────

interface PartA {
  doorL: THREE.Group
  doorR: THREE.Group
  notice: THREE.Group
  inside: THREE.Group
}

function partA(k: Kit): PartA {
  const g = k.group()
  // лабаз: длинный кирпичный, низкий, под железной крышей; широкие ворота и два зарешеченных оконца
  {
    const LH = 4.9
    const brick = k.tex(brickTex('lab-brick', '#8a4630'), [1.0, 1.2], { rough: 0.95 })
    const dx = LAB_DOOR.x - LAB.x0 - LAB_DOOR.w / 2
    wall(k, LAB.w, LH, brick, LAB.x0, 0, FZ, [[dx, 0.05, LAB_DOOR.w, LAB_DOOR.h], [0.9, 1.7, 1.0, 1.1], [LAB.w - 1.9, 1.7, 1.0, 1.1]], { parent: g, thick: 0.45 })
    const side = k.texN(brickTex('lab-brick', '#8a4630'), 9, 3.6, { rough: 0.95 })
    for (const sx of [LAB.x0 + 0.225, LAB.x0 + LAB.w - 0.225]) k.box(0.45, LH, 9.5, side, sx, 0, FZ - 0.46 - 4.75, { parent: g })
    k.box(LAB.w, LH, 0.4, side, LAB.x0 + LAB.w / 2, 0, FZ - 10.0, { parent: g })
    const trim = k.mat('#6a3424', { rough: 0.9 })
    k.box(LAB.w + 0.3, 0.25, 0.3, trim, LAB.x0 + LAB.w / 2, LH - 0.25, FZ + 0.05, { parent: g })
    k.box(LAB_DOOR.w + 0.5, 0.3, 0.12, trim, LAB_DOOR.x, LAB_DOOR.h + 0.05, FZ + 0.06, { parent: g })
    const tin = k.texN(roofTin('#5a5a52'), 4, 2, { rough: 0.7, metal: 0.25 })
    roof(k, LAB.w, 10, 1.3, tin, LAB.x0, LH - 0.05, FZ, { parent: g, over: 0.4 })
    for (const gx of [LAB.x0 + 0.2, LAB.x0 + LAB.w - 0.05]) k.extrude([[0, 0], [10, 0], [5, 1.3]], 0.15, trim, gx, LH - 0.05, FZ, { parent: g, ry: 90 })
    // решётки на оконцах и темнота за ними
    const iron = k.mat('#2a2622', { rough: 0.5, metal: 0.5 })
    for (const wx of [LAB.x0 + 0.9, LAB.x0 + LAB.w - 1.9]) {
      k.plane(1.0, 1.1, k.mat('#1e1a16', { rough: 1 }), wx + 0.5, 2.25, FZ - 0.3, { parent: g })
      for (let i = 1; i < 4; i++) rod(k, [wx + i * 0.25, 1.7, FZ - 0.1], [wx + i * 0.25, 2.8, FZ - 0.1], 0.014, iron, g, 5)
    }
    // каменная отмостка у ворот
    k.box(LAB_DOOR.w + 1.2, 0.06, 0.6, k.mat('#8a8274', { rough: 1 }), LAB_DOOR.x, WALK_H, FZ + 0.32, { parent: g })
  }
  board(k, signTex2('hleb', [{ t: '«ХЛЕБОПРОДУКТ»', size: 96, color: '#ece2c4' }, { t: 'МУЧНОЙ ЛАБАЗ', size: 52, color: '#d8a83a' }], { bg: '#2a2420', border: '#c9a24a', h: 256 }), 6.6, 1.35, LAB.x0 + LAB.w / 2, 3.82, FZ + 0.16, { parent: g, frame: '#1e1814' })
  // внутри ворот: штабеля мешков, весы-десятичные, мучная пыль на полу
  const inside = k.group(0, 0, 0, {})
  k.box(LAB_DOOR.w + 0.6, 0.02, 3.2, k.mat('#c8bca4', { rough: 1 }), LAB_DOOR.x, 0.05, FZ - 1.6, { parent: inside, cast: false })
  k.plane(LAB_DOOR.w + 1.0, 3.2, k.mat('#2a221a', { rough: 1 }), LAB_DOOR.x, 1.6, FZ - 3.1, { parent: inside })
  const sackM = k.mat('#ffffff', { map: flourSackTex(), rough: 1 })
  const pile: V3[] = []
  for (let l = 0; l < 4; l++) for (let i = 0; i < 6 - l; i++) for (let j = 0; j < 2; j++) pile.push([LAB_DOOR.x - 1.4 + i * 0.5 + l * 0.25, 0.05 + l * 0.27, FZ - 2.4 + j * 0.5])
  sackPile(k, sackM, pile, inside)
  // весы-десятичные у ворот
  const sc = k.group(LAB_DOOR.x + 0.8, 0.05, FZ - 0.7, { parent: inside })
  k.box(0.7, 0.12, 0.55, k.mat('#4a4a44', { rough: 0.5, metal: 0.4 }), 0, 0, 0, { parent: sc })
  k.box(0.12, 1.0, 0.12, k.mat('#3a3a36', { rough: 0.5, metal: 0.4 }), 0, 0.12, -0.24, { parent: sc })
  k.box(0.5, 0.05, 0.05, k.mat('#c9a24a', { rough: 0.3, metal: 0.8 }), 0.1, 1.1, -0.24, { parent: sc })
  // ворота: створки распахнуты (флаг q=empty — закрыты)
  const leaf = k.mat('#4a3424', { rough: 0.85 })
  const doorL = k.group(LAB_DOOR.x - LAB_DOOR.w / 2, 0.05, FZ + 0.06)
  k.box(LAB_DOOR.w / 2 - 0.03, LAB_DOOR.h - 0.08, 0.07, leaf, LAB_DOOR.w / 4, 0, 0.0, { parent: doorL })
  for (const y of [0.4, 1.3, 2.2]) k.box(LAB_DOOR.w / 2 - 0.06, 0.08, 0.02, k.mat('#2a2622', { rough: 0.5, metal: 0.5 }), LAB_DOOR.w / 4, y, 0.045, { parent: doorL, cast: false })
  const doorR = k.group(LAB_DOOR.x + LAB_DOOR.w / 2, 0.05, FZ + 0.06)
  k.box(LAB_DOOR.w / 2 - 0.03, LAB_DOOR.h - 0.08, 0.07, leaf, -LAB_DOOR.w / 4, 0, 0.0, { parent: doorR })
  for (const y of [0.4, 1.3, 2.2]) k.box(LAB_DOOR.w / 2 - 0.06, 0.08, 0.02, k.mat('#2a2622', { rough: 0.5, metal: 0.5 }), -LAB_DOOR.w / 4, y, 0.045, { parent: doorR, cast: false })
  // объявление на правой створке
  const notice = k.group(-LAB_DOOR.w / 4, 1.55, 0.05, { parent: doorR })
  k.plane(0.48, 0.64, k.mat('#ffffff', { map: noticeTex(), rough: 0.9 }), 0, 0, 0.012, { parent: notice })
  // бакалея: «БАКАЛЕЯ · ЧАЙ · САХАР»
  stoneHouse(k, { x0: BAK.x0, w: BAK.w, z: FZ, floors: 2, color: '#c8b494', wins: [0.8, 3.4, 6.8], wins2: [0.8, 3.4, 5.4, 7.2], door: { x: BAK_DOOR - BAK.x0 - 0.6, w: 1.2, h: 2.4 }, key: 'lab-bak', rust: true, sandrik: true })
  board(k, signTex2('bak', [{ t: 'БАКАЛЕЯ · ЧАЙ · САХАР', size: 70, color: '#ece2c4' }], { bg: '#5a2a1c', border: '#d8a83a' }), 6.2, 0.75, BAK.x0 + BAK.w / 2, 3.35, FZ + 0.16, { parent: g, frame: '#1e1814' })
  // сахарная голова и чайник на кронштейне
  const em = k.group(BAK.x0 + 0.5, 3.0, FZ + 0.9, { parent: g })
  rod(k, [0, 0.4, -0.85], [0, 0.4, 0], 0.025, k.mat('#2a2622', { rough: 0.5, metal: 0.5 }), em, 6)
  k.cyl(0.0, 0.16, 0.48, k.mat('#efeae0', { rough: 0.6 }), 0, -0.2, 0, { parent: em, seg: 14 })
  k.cyl(0.165, 0.165, 0.05, k.mat('#2a4a7a', { rough: 0.6 }), 0, -0.22, 0, { parent: em, seg: 14 })
  // справа — каменный дом и деревянный
  stoneHouse(k, { x0: LAB.x0 + LAB.w + 0.3, w: 11, z: FZ, floors: 2, color: '#bcae92', wins: [0.8, 3.4, 6.0, 8.6], door: { x: 4.8, w: 1.1, h: 2.3 }, key: 'lab-h3' })
  woodHouse(k, { x0: LAB.x0 + LAB.w + 11.6, w: 10, z: FZ, wins: [0.8, 2.6, 6.2, 8.0], key: 'lab-w4', clap: true, color: '#7a6850', casing: '#e0d4b8', shutter: '#4a5a4a' })
  roundTree(k, 9.5, -1.2, 5.4, { seed: 4 })
  roundTree(k, -23.5, -1.1, 5.0, { seed: 9 })
  k.bake(g)
  return { doorL, doorR, notice, inside }
}

// ───────────── B. Старгико и другой кооператив ─────────────

function partB(k: Kit): void {
  const g = k.group()
  stoneHouse(k, { x0: STG.x0 - 10, w: 9.6, z: FZ, floors: 2, color: '#c4b498', wins: [0.8, 3.4, 6.0, 8.0], door: { x: 4.4, w: 1.1, h: 2.3 }, key: 'lab-b0' })
  stoneHouse(k, { x0: STG.x0, w: STG.w, z: FZ, floors: 2, color: '#9a5a40', brick: true, wins: [0.8, 3.3, 7.6], wins2: [0.8, 3.3, 5.4, 7.6], door: { x: STG.door - STG.x0 - 0.6, w: 1.2, h: 2.4 }, key: 'lab-stg', sandrik: true })
  board(k, signTex2('stg', [{ t: 'СТАРГИКО', size: 110, color: '#efe6d0' }], { bg: '#5e2a1c', border: '#c9a24a' }), 5.4, 0.85, STG.x0 + STG.w / 2, 3.4, FZ + 0.16, { parent: g, frame: '#2a1c14' })
  stoneHouse(k, { x0: KOOP.x0, w: KOOP.w, z: FZ, floors: 2, color: '#c8bca0', wins: [0.8, 3.2, 7.2], wins2: [0.8, 3.2, 5.2, 7.2], door: { x: KOOP.door - KOOP.x0 - 0.6, w: 1.2, h: 2.4 }, key: 'lab-koop', rust: true })
  board(k, signTex2('koop', [{ t: 'КООПЕРАТИВ', size: 90, color: '#efe6d0' }, { t: 'ПРОДОВОЛЬСТВЕННАЯ ЛАВКА № 3', size: 44, color: '#d8c8a0' }], { bg: '#2a3a2a', border: '#c9a24a', h: 256 }), 5.6, 1.3, KOOP.x0 + KOOP.w / 2, 3.25, FZ + 0.16, { parent: g, frame: '#1e1814' })
  woodHouse(k, { x0: KOOP.x0 + KOOP.w + 0.3, w: 9, z: FZ, wins: [0.8, 2.6, 5.4, 7.2], key: 'lab-w5', color: '#6a5440', casing: '#d8ccb0' })
  roundTree(k, 48.6, -1.2, 5.2, { seed: 6 })
  k.bake(g)
}

// ───────────── C. привозной рынок ─────────────

function partC(k: Kit): void {
  const g = k.group()
  const wood = k.mat('#7a6448', { rough: 0.9 })
  const awning = [k.mat('#c8b890', { rough: 1, side: THREE.DoubleSide }), k.mat('#a8503a', { rough: 1, side: THREE.DoubleSide })]
  const sackM = k.mat('#ffffff', { map: flourSackTex(), rough: 1 })
  const burlap = k.texN(burlapTex(), 2, 2, { rough: 1 })
  const stall = (x: number, i: number, label: string) => {
    const s = k.group(x, 0, -3.0, { parent: g })
    k.box(3.0, 0.95, 0.8, wood, 0, 0, 0.6, { parent: s })
    k.box(3.1, 0.05, 0.9, k.mat('#5a4632', { rough: 0.8 }), 0, 0.95, 0.6, { parent: s })
    for (const sx of [-1.45, 1.45]) for (const sz of [-0.3, 1.0]) k.box(0.08, 2.5, 0.08, wood, sx, 0, sz, { parent: s })
    k.box(3.2, 0.04, 1.6, awning[i % 2], 0, 2.5, 0.4, { parent: s, rx: 10 })
    k.box(3.0, 2.0, 0.06, k.tex(planks('#6a5840', { dir: 'v', n: 9, worn: 0.9, key: 'lab-stall' }), [1.2, 1.2], { rough: 1 }), 0, 0.5, -0.3, { parent: s })
    board(k, signTex2('stall' + i, [{ t: label, size: 64, color: INK }], { bg: '#e8e0c8', border: INK, w: 768, h: 160 }), 2.6, 0.5, 0, 2.15, -0.24, { parent: s, frame: '#3a2a1e' })
  }
  stall(MX - 1.6, 0, 'ЧАСТНАЯ ТОРГОВЛЯ')
  stall(MX + 1.8, 1, 'БАКАЛЕЯ И МАНУФАКТУРА')
  // на прилавке перекупщика: мешок сахару, мешок муки, пачки чаю, штука маркизета
  const cnt = k.group(MX - 1.6, 1.0, -2.4, { parent: g })
  sackPile(k, sackM, [[-0.9, -0.05, 0]], cnt)
  k.ball(0.26, burlap, -0.35, 0.16, 0.02, { parent: cnt, scale: [1, 0.7, 0.8] })
  for (let i = 0; i < 5; i++) k.box(0.1, 0.14, 0.07, k.mat(i % 2 ? '#2a4a6a' : '#6a2a2a', { rough: 0.6 }), 0.2 + i * 0.12, 0, -0.05, { parent: cnt, ry: 10 })
  // маркизет — лёгкая прозрачная ткань, штукой и отрезом
  k.cyl(0.07, 0.07, 0.7, k.mat('#e8e4f0', { rough: 0.9 }), 0.95, 0.07, 0.05, { parent: cnt, rz: 90, seg: 10 })
  k.box(0.6, 0.004, 0.5, k.mat('#ece8f4', { rough: 1, transparent: true, opacity: 0.7, side: THREE.DoubleSide }), 0.9, 0.15, 0.2, { parent: cnt, rx: -30, cast: false })
  // у лавочек — мешки на земле, бочка, телега без лошади
  sackPile(k, sackM, [[MX + 0.6, 0.0, -1.4], [MX + 0.9, 0, -1.0], [MX + 0.75, 0.27, -1.2]], g)
  k.cyl(0.32, 0.36, 0.9, k.mat('#6a4a2e', { rough: 0.8 }), MX + 3.9, 0, -1.6, { parent: g, seg: 14 })
  cart(k, MX - 4.6, -0.6, { ry: 20, load: 'sacks', parent: g })
  // за лавочками — рыночный забор, сараи и дома: задник рынка
  woodHouse(k, { x0: MX - 9, w: 8.5, z: -5.6, wins: [0.8, 2.6, 5.6], key: 'lab-m1', color: '#6a5440', casing: '#d8ccb0' })
  woodHouse(k, { x0: MX + 0.4, w: 9.5, z: -5.8, wins: [0.9, 3.0, 6.6], key: 'lab-m2', clap: true, color: '#7a6a52', casing: '#e0d4b8', shutter: '#4a5a4a', mezz: true })
  for (const x of [MX - 6.5, MX + 6.2]) roundTree(k, x, -4.6, 5.0, { seed: Math.round(x) })
  k.bake(g)
}

// ───────────── люди ─────────────

const TWIRL: Arm = [60, -24, 150, -60]
const PAPER: Arm = [56, -14, 74, -36]
const FINGER: Arm = [132, -6, 72, 0]
const COUNT: Arm = [50, -10, 74, -36]
const CONE: Arm = [44, 12, 82, -30]
const MOUTH: Arm = [60, -22, 138, -48]

function people(k: Kit, V: Record<string, View3D>, S: Stage, A: PartA): void {
  const w = (x: number, z: number, turn: number) => ({ x, z, turn, y: WALK_H })
  const queue: Pose = { ...STAND, armL: ARMS.front, armR: ARMS.front }
  // ── A: очередь у лабаза ──
  const pk1 = doll(k, PACKERS[0], 0, 0)
  const pk2 = doll(k, PACKERS[1], 0, 0)
  const dya = doll(k, DYADYEV_OUT, 0, 0)
  const cha = doll(k, CHARUSH_OUT, 0, 0)
  const kis = doll(k, KISL_OUT, 0, 0)
  const nik = doll(k, NIKESHA, 0, 0)
  const vla = doll(k, VLADYA, 0, 0)
  const pol = doll(k, POLESOV, 0, 0)
  const ga = doll(k, GRAZHDANE[0], 0, 0)
  const gb = doll(k, GRAZHDANE[1], 0, 0)
  const gc = doll(k, GRAZHDANE[2], 0, 0)
  const gd = doll(k, GRAZHDANE[3], 0, 0)
  const clerk = doll(k, PRIKAZCHIK, LAB_DOOR.x + 0.55, FZ - 0.95, { ...STAND, turn: 20, armL: [50, -10, 40, -10], armR: [56, 10, 40, -10] })
  clerk.root.position.y = 0.05
  const inQ = (i: number, turn = 270 - 360): Act => ({ at: w(qx(i), QZ, turn), pose: queue })
  const inB = (i: number): Act => ({ at: w(bx(i), QZ, 90), pose: queue })
  const PK1: Record<string, Act> = { flour: inQ(0), sugar: inB(0), crisis: inB(1) }
  const PK2: Record<string, Act> = { flour: inQ(1), sugar: inB(1), crisis: inB(2) }
  const DYA: Record<string, Act> = {
    flour: inQ(2),
    sugar: inQ(0),
    // «Губернатор Дядьев заработал в один день десять тысяч» — у телеги с мешками
    cart: { at: w(LAB_DOOR.x - 2.6, -2.0, 30), pose: { armL: [30, 20, 40, 0], armR: [70, -10, 40, -10], bow: -10, head: [0, -6, 0] } },
  }
  const CHA: Record<string, Act> = { flour: inQ(3), sugar: inQ(1) }
  const KIS: Record<string, Act> = {
    flour: inQ(4),
    sugar: inQ(2),
    count: { at: w(qx(6), QZ + 0.4, 10), pose: { armL: COUNT, armR: [50, 10, 74, -36], bow: 14, head: [0, 26, 0] } },
  }
  const NIK: Record<string, Act> = { flour: inQ(5), sugar: inQ(3) }
  const VLA: Record<string, Act> = { flour: inQ(6), sugar: inQ(4) }
  const POL: Record<string, Act> = {
    tail: { at: w(qx(TAIL), QZ, -90), pose: { ...queue, head: [-20, 0, 0] } },
    talk: { at: w(qx(TAIL), QZ, -50), pose: { armR: FINGER, armL: [30, 20, 60, -20], head: [0, -8, 0], bow: -6 } },
    argue: { at: w(qx(TAIL), QZ, 62), pose: { armR: [80, -10, 40, 0], armL: [60, 30, 50, 0], head: [10, 0, 0] } },
    roam: { at: w(-11.5, -2.0, -90), walk: 0.9 },
    brows: { at: w(-12.6, -2.1, 40), pose: { armR: FINGER, armL: ARMS.back, bow: -10, head: [0, -16, 8] } },
  }
  // спорщики и прохожие: GA — с газетой, GB — в канотье, GC — хозяйка, GD — молодой рабочий
  const GA: Record<string, Act> = {
    stop: { at: w(qx(TAIL) - 2.4, -1.0, -150), pose: { armR: PAPER, head: [0, -4, 0] } },
    argue: { at: w(qx(TAIL) + 0.95, QZ + 0.15, -95), pose: { armR: PAPER, armL: TWIRL, head: [0, -6, 0] } },
    run: { at: w(qx(TAIL) + 9, -0.6, 90), walk: 2.3, exit: true },
    join: inQ(TAIL + 1),
    whisper: { at: w(bx(3) + 0.15, QZ + 0.6, -30), pose: { bow: 18, head: [-30, 10, 0], armR: [40, -30, 120, -60] } },
  }
  const GB: Record<string, Act> = {
    stop: { at: { x: qx(TAIL) - 1.6, z: -0.6, turn: -170, y: 0 }, pose: { armL: ARMS.back, armR: ARMS.back, head: [0, -6, 0] } },
    argue: { at: w(qx(TAIL) + 0.75, QZ - 0.55, -55), pose: { armR: TWIRL, head: [10, 0, 0] } },
    run: { at: w(qx(TAIL) + 9, -1.1, 90), walk: 2.0, exit: true },
    join: inQ(TAIL + 2),
    whisper: { at: w(bx(3) - 0.35, QZ + 0.55, 30), pose: { bow: 20, head: [30, 10, 0], armL: [40, 30, 120, -60] } },
  }
  const GC: Record<string, Act> = {
    stop: { at: { x: qx(TAIL) - 3.1, z: -0.4, turn: -160, y: 0 }, pose: { armL: [50, 10, 90, -40], head: [10, -4, 0] } },
    join: inQ(TAIL + 3),
  }
  const GD: Record<string, Act> = {
    argue: { at: w(qx(TAIL) + 1.35, QZ + 0.6, -115), pose: { armR: TWIRL, armL: ARMS.back, head: [0, 0, 0] } },
    run: { at: w(qx(TAIL) + 9, -0.9, 90), walk: 2.6, exit: true },
    join: inQ(TAIL + 4),
  }
  const aDyaRef = new Actor(dya, DYA, S)
  const acts: [Actor, string][] = [
    [new Actor(pk1, PK1, S), 'q'],
    [new Actor(pk2, PK2, S), 'q'],
    [aDyaRef, 'dya|q'],
    [new Actor(cha, CHA, S), 'q'],
    [new Actor(kis, KIS, S), 'kis|q'],
    [new Actor(nik, NIK, S), 'q'],
    [new Actor(vla, VLA, S), 'q'],
  ]
  const aPol = new Actor(pol, POL, S)
  const aGa = new Actor(ga, GA, S)
  const aGb = new Actor(gb, GB, S)
  const aGc = new Actor(gc, GC, S)
  const aGd = new Actor(gd, GD, S)
  k.talker('polesov', pol)
  k.talker('grazhdane', gb)
  k.talker('grazhdane', gc)
  // газета «Старгородская правда» в руке спорщика
  const paper = k.group(0, -0.05, 0.05, { parent: ga.armR.c })
  k.plane(0.3, 0.42, k.mat('#ffffff', { map: gazetaTex('lab', { num: 112 }), rough: 0.9, side: THREE.DoubleSide }), 0, 0.12, 0.08, { parent: paper, rx: -14 })
  // деньги в руках Кислярского
  const money = k.group(0, -0.06, 0.05, { parent: kis.armL.c })
  for (let i = 0; i < 4; i++) k.plane(0.13, 0.065, k.mat(['#b8a87a', '#9ab08a', '#c49a7a', '#a8b4c4'][i], { rough: 0.9, side: THREE.DoubleSide }), 0.01 * i, 0.005 * i, 0.004 * i, { parent: money, rx: -60, rz: i * 12 })
  // копии: граждане в очереди у лабаза и у бакалеи
  const QLOOKS = [...GRAZHDANE, ...PACKERS]
  const qSeats: CopySeat[] = []
  for (let i = 7; i < TAIL; i++) qSeats.push({ x: qx(i), z: QZ + ((i * 0.37) % 1) * 0.16 - 0.08, turn: -90 + ((i * 53) % 30) - 15, look: i % 4 })
  const extra: CopySeat[] = []
  for (let i = TAIL + 5; i < TAIL + 9; i++) extra.push({ x: qx(i), z: QZ, turn: -90, look: (i + 2) % 4 })
  const bSeats: CopySeat[] = []
  for (let i = 3; i < 13; i++) bSeats.push({ x: bx(i), z: QZ + ((i * 0.41) % 1) * 0.16 - 0.08, turn: 90 + ((i * 47) % 30) - 15, look: (i + 1) % 4 })
  // одна россыпь копий на обе очереди (по копии на внешность): сначала очередь у лабаза, потом новые в её хвосте,
  // потом очередь у бакалеи — сколько первых мест занято, решает флаг
  const crowd = crowdCopies(k, QLOOKS, [...qSeats, ...extra, ...bSeats], { ...STAND, armL: ARMS.front, armR: ARMS.front }, WALK_H)

  // ── B: очередь Альхена ──
  const alk = doll(k, ALKHEN, 0, 0)
  const sas = doll(k, SASHKHEN, 0, 0)
  const pas = doll(k, PASHA, 0, 0)
  const perekup = doll(k, PEREKUP, MX - 1.6, -2.95, { ...STAND, turn: 0, armL: ARMS.front, armR: [50, 10, 40, -20] })
  perekup.root.visible = false
  const ALK: Record<string, Act> = {
    first: { at: w(ax(0), QZ, 90), pose: { ...queue, head: [0, 6, 0] } },
    go: { at: w(ax(0) + SHIFT, QZ, 90), walk: 0.7 },
    busy: { at: w(KOOP.door + 0.2, QZ + 0.5, -150), pose: { armR: [90, -20, 40, 0], armL: [60, 20, 60, -20], bow: 8, head: [0, -4, 0] } },
    market: { at: w(MX - 0.4, -1.4, -120), pose: { armL: ARMS.front, armR: ARMS.front, bow: 12, head: [0, 10, 0] } },
    sell: { at: w(MX - 0.7, -1.55, -150), pose: { armR: [70, -10, 30, -10], armL: ARMS.chest, bow: 22, head: [-14, 16, 8] } },
  }
  const SAS: Record<string, Act> = {
    queue: { at: w(ax(1), QZ, 90), pose: queue },
    go: { at: w(ax(1) + SHIFT, QZ, 90), walk: 0.7 },
    koop: { at: w(ax(1) + SHIFT, QZ, 90), pose: queue },
  }
  const PAS: Record<string, Act> = {
    queue: { at: w(ax(2), QZ, 90), pose: queue },
    eat: { at: w(ax(2) + SHIFT, QZ + 0.25, 90), walk: 0.7, pose: { armL: CONE, armR: [56, 10, 70, -30], head: [0, 10, 0] } },
    koop: { at: w(ax(2) + SHIFT, QZ + 0.25, 100), pose: { armL: CONE, armR: [56, 10, 70, -30], head: [0, 10, 0] } },
    carry: { at: w(MX + 0.4, -1.25, -110), walk: 0.6, path: [[MX - 6, -0.6]], pose: { bow: 26, armL: [150, 20, 70, 0], armR: [150, -20, 70, 0], head: [0, -10, 0] } },
    rest: { at: w(MX + 1.5, -1.1, -40), pose: { armL: ARMS.down, armR: [30, -10, 60, -20], bow: 6, head: [0, 0, 0] } },
  }
  const aAlk = new Actor(alk, ALK, S)
  const aSas = new Actor(sas, SAS, S)
  const aPas = new Actor(pas, PAS, S)
  // кулёк сахарного песку в руке Паши и мешок на спине
  const cone = k.group(0, -0.07, 0.04, { parent: pas.armL.c })
  k.cyl(0.05, 0.005, 0.16, k.mat('#ddd4bc', { rough: 0.95 }), 0, -0.08, 0, { parent: cone, seg: 10 })
  const pile = k.ball(0.02, k.mat('#f4f0e8', { rough: 0.6 }), 0, 0.02, 0.05, { parent: pas.armR.c, scale: [1.4, 0.7, 1.4] })
  const pasSack = sack(k, pas.torso, PASHA.h / 1.75, 1.15)
  // копии: Яковлевичи и пятнадцать старушек
  // пятнадцать старушек — копиями трёх внешностей (одинаковый мышиный туальденор)
  const famLooks = [...YAKOVLEVICHI, ...STARUKHI.slice(0, 3)]
  const famSeats: CopySeat[] = []
  for (let i = 3; i < 22; i++) famSeats.push({ x: ax(i), z: QZ + ((i * 0.29) % 1) * 0.14 - 0.07, turn: 90 + ((i * 41) % 24) - 12, look: i < 7 ? i - 3 : 4 + ((i - 7) % 3) })
  const base = famSeats.map((s) => s.x)
  const before = new Set(k.root.children)
  const fam = crowdCopies(k, famLooks, famSeats, { ...STAND, armL: ARMS.front, armR: ARMS.front }, WALK_H)
  // процессия уходит далеко от мест, по которым посчитана сфера границ: копии не отсекаются
  for (const c of k.root.children) if (!before.has(c) && (c as THREE.InstancedMesh).isInstancedMesh) c.frustumCulled = false
  let famSt = ''
  let famT0 = 0
  let famK = 0
  const PROC_DUR = SHIFT / 0.7

  let st = { q: '', cit: '', star: '', pasha: '', alk: '' }
  const roamCue = new Cue()
  k.flagHooks.push((f: Flags) => {
    const q = f.q ?? ''
    for (const [a, key] of acts) {
      const keys = key.split('|')
      const v = keys.map((kk) => f[kk]).find((x) => x && a.acts[x]) ?? ''
      a.go(v)
    }
    // в хвосте — Полесов; в кризис — кочует
    if (aPol.go(f.pol) && f.pol === 'roam') {
      const my = roamCue.next()
      void (async () => {
        const pts: [number, number][] = [
          [-11.6, -2.0],
          [bx(2) + 0.2, -2.0],
          [-11.6, -2.0],
          [qx(3), -1.95],
        ]
        let i = 0
        while (roamCue.live(my) && aPol.st === 'roam') {
          await pol.walkTo(pts[i % pts.length][0], pts[i % pts.length][1], 0.9)
          await pol.wait(0.6)
          i++
        }
      })()
    }
    aGa.go(f.cit)
    aGb.go(f.cit)
    aGc.go(f.cit)
    aGd.go(f.cit)
    paper.visible = ga.root.visible && (f.cit === 'argue' || f.cit === 'stop')
    money.visible = f.kis === 'count'
    // копии очередей
    // у лабаза — с самого начала; новые — в хвосте, когда граждане присоединились; у бакалеи — с «чайно-сахарной»
    const nq = qSeats.length
    const ne = extra.length
    crowd.fill(q === 'flour' ? (f.cit === 'join' ? nq + ne : nq) : q === 'sugar' || q === 'crisis' ? nq + ne + bSeats.length : 0)
    crowd.tick(0, 0, 0, [0, 0])
    // ворота лабаза: в кризис закрыты, на них — объявление
    const closed = q === 'empty'
    A.doorL.rotation.y = closed ? 0 : -1.9
    A.doorR.rotation.y = closed ? 0 : 1.9
    A.notice.visible = f.notice === '1'
    clerk.root.visible = !closed && (q === 'flour' || q === 'crisis')
    // B: семья и старушки
    aAlk.go(f.alk)
    aSas.go(f.star)
    aPas.go(f.pasha === 'eat' || f.pasha === 'carry' || f.pasha === 'rest' || f.pasha === 'koop' ? f.pasha : f.star === 'queue' || f.star === 'go' ? 'queue' : '')
    perekup.root.visible = f.alk === 'market' || f.alk === 'sell' || f.pasha === 'carry' || f.pasha === 'rest'
    cone.visible = f.pasha === 'eat' || f.pasha === 'koop'
    pile.visible = cone.visible
    pasSack.visible = f.pasha === 'carry'
    const fs = f.star ?? ''
    if (fs !== famSt) {
      famSt = fs
      famT0 = S.clock
      famK = fs === 'koop' ? 1 : 0
      if (fs === 'go' && !S.ticked) famK = 1
    }
    placeFam(0)
    st = { q, cit: f.cit ?? '', star: fs, pasha: f.pasha ?? '', alk: f.alk ?? '' }
    aim()
  })
  const placeFam = (t: number) => {
    const on = famSt === 'queue' || famSt === 'go' || famSt === 'koop'
    famSeats.forEach((s, i) => (s.x = base[i] + famK * SHIFT))
    fam.fill(on ? famSeats.length : 0)
    fam.tick(t, famSt === 'go' && famK < 1 ? 1 : 0, 0, [0, 0])
  }
  const hp = new THREE.Vector3()
  const aim = () => {
    // кочует из очереди в очередь — в кадре обе очереди
    if (aPol.st === 'roam') V.polesov = { at: [-13.6, 1.7, -2.1], w: 10.5, h: 5.6, pitch: 5 }
    else aimHead(V.polesov, pol, { w: 1.7, h: 1.3, yawMax: 35 })
    if (aDyaRef.st === 'cart') V.dyadyev = { at: [LAB_DOOR.x - 3.2, 1.25, -1.3], w: 4.8, h: 3.3, yaw: 12, pitch: 8 }
    else aimHead(V.dyadyev, dya, { w: 1.8, h: 1.4, yawMax: 30 })
    aimHead(V.kisl, kis, { w: 1.5, h: 1.15, yaw: 8, pitch: 12 })
    aimHead(V.pasha, pas, { w: 1.6, h: 1.25, yawMax: 40 })
    aimHead(V.alkhen, alk, { w: 1.8, h: 1.35, yaw: 52 })
    // говорят «граждане» — прохожие, остановившиеся у очереди
    if (gb.root.visible && gc.root.visible) {
      gb.head.getWorldPosition(hp)
      const x1 = hp.x
      gc.head.getWorldPosition(hp)
      V.grazhdane = { at: [(x1 + hp.x) / 2, hp.y - 0.1, hp.z], w: 2.4, h: 1.8, yaw: 4, pitch: 5 }
    }
    if (paper.visible) {
      paper.getWorldPosition(hp)
      V.gazeta = { at: [hp.x, hp.y + 0.05, hp.z], w: 0.9, h: 0.75, yaw: -20, pitch: 6 }
    }
  }

  k.anim((t, dt) => {
    // процессия Альхена — к другому кооперативу
    if (famSt === 'go' && famK < 1) {
      famK = Math.min(1, (S.clock - famT0) / PROC_DUR)
      placeFam(t)
    }
    // Паша: «сыпал сахар горкой на ладонь и отправлял в свою широкую пасть»
    if (cone.visible) {
      const q = (t * 0.4) % 1
      const up = Math.min(1, Math.max(0, (q - 0.45) * 5)) * (1 - Math.min(1, Math.max(0, (q - 0.85) * 7)))
      for (let c = 0; c < 4; c++) pas.v['armR' + c] = (([56, 10, 70, -30][c] ?? 0) * (1 - up) + (MOUTH[c] ?? 0) * up) as number
      pas.v.armL2 = CONE[2] + (q < 0.4 ? Math.sin(q * 20) * 6 : 0)
      pile.visible = q < 0.8
      if (q > 0.6 && q < 0.85) pas.say(0.2)
    }
    // Полесов пророчествует, спорит
    if (pol.root.visible) {
      if (aPol.st === 'talk' || aPol.st === 'brows') {
        pol.v.armR0 = FINGER[0] + Math.sin(t * 2.5) * 16
        pol.v.headX = -10 + Math.sin(t * 1.3) * 6
        if (Math.sin(t * 1.9) > -0.3) pol.say(0.4)
      } else if (aPol.st === 'argue') {
        pol.v.armR0 = 80 + Math.sin(t * 4) * 26
        pol.v.armL0 = 60 + Math.sin(t * 3.3 + 1) * 26
        pol.say(0.3)
      }
    }
    // граждане подкручивают усы
    for (const d of [ga, gb, gd]) {
      if (!d.root.visible || st.cit !== 'argue') continue
      d.v.armL2 = TWIRL[2] + Math.sin(t * 6 + d.h * 10) * 10
      d.v.armR2 = d === ga ? PAPER[2] : TWIRL[2] + Math.sin(t * 6 + d.h * 10) * 10
    }
    // Альхен хлопочет
    if (alk.root.visible && (aAlk.st === 'busy' || aAlk.st === 'sell')) {
      alk.v.headY = Math.sin(t * 1.4) * 20
      alk.v.armR0 = 70 + Math.sin(t * 2.6) * 16
    }
    // Кислярский считает деньги
    if (money.visible) kis.v.armL2 = COUNT[2] + Math.sin(t * 5) * 6
    // газету держат разворотом к зрителю
    if (paper.visible) {
      plumbAt(paper)
      paper.rotateY(-0.35)
      paper.rotateX(-0.2)
    }
    aim()
    void dt
  })
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  day: {
    sky: ['#9fb4c4', '#d6dad0', '#efe6cc'],
    sun: { dir: [0.45, 0.68, 0.58], color: '#fff0d4', power: 2.5 },
    hemi: { sky: '#e6e2d4', ground: '#6a5644', power: 1.15 },
    fog: { color: '#dcd4c0', density: 0.004 },
    exposure: 1.3,
    sat: 0.46,
    clouds: { color: '#fffaf0', opacity: 0.3 },
    vignette: 0.45,
  },
}

const views: Record<string, View3D> = {
  wide: { at: [-6.5, 3.0, -2.2], w: 28, h: 12, pitch: 5 },
  // A
  soyuz: { at: [qx(4) - 0.1, 1.35, QZ], w: 5.0, h: 3.2, yaw: -8, pitch: 4 },
  labaz: { at: [LAB_DOOR.x + 0.6, 2.2, FZ + 0.8], w: 8.4, h: 5.2, pitch: 4 },
  prohozhie: { at: [qx(TAIL) - 2.4, 1.4, -1.3], w: 6.4, h: 4.0, yaw: 6, pitch: 5 },
  grazhdane: { at: [qx(TAIL) - 2.4, 1.5, -0.6], w: 2.4, h: 1.8 },
  ochered: { at: [qx(9), 1.4, QZ], w: 10, h: 5, yaw: -46, pitch: 5 },
  polesov: { at: [qx(TAIL), 1.5, QZ], w: 1.7, h: 1.3 },
  spor: { at: [qx(TAIL) + 0.4, 1.4, QZ + 0.2], w: 3.6, h: 2.6, yaw: -6, pitch: 5 },
  gazeta: { at: [qx(TAIL) + 0.8, 1.2, QZ + 0.6], w: 0.9, h: 0.75 },
  begut: { at: [qx(TAIL) + 3.5, 1.6, -1.6], w: 11, h: 6, pitch: 5 },
  bakaleya: { at: [BAK_DOOR - 3.0, 2.2, -2.8], w: 9.5, h: 5.6, pitch: 4 },
  krizis: { at: [LAB_DOOR.x + 1.0, 2.4, -2.4], w: 12, h: 6.4, pitch: 5 },
  obyavlenie: { at: [LAB_DOOR.x + LAB_DOOR.w / 4, 1.62, FZ + 0.3], w: 1.3, h: 1.05, pitch: 2 },
  slukhi: { at: [bx(3), 1.4, QZ + 0.3], w: 4.6, h: 3.0, yaw: 10, pitch: 5 },
  dyadyev: { at: [LAB_DOOR.x - 2.6, 1.5, -2.0], w: 1.8, h: 1.4 },
  kisl: { at: [qx(6), 1.3, QZ + 0.4], w: 1.5, h: 1.15 },
  // B
  stargiko: { at: [STG.x0 + STG.w / 2 - 0.6, 2.3, -2.8], w: 9.6, h: 5.6, pitch: 4 },
  alkhen: { at: [ax(0), 1.5, QZ], w: 1.7, h: 1.3 },
  semya: { at: [ax(9), 1.4, QZ], w: 12.5, h: 5, yaw: 10, pitch: 6 },
  uvel: { at: [STG.door + 4.0, 1.6, -2.4], w: 15, h: 6.4, pitch: 5 },
  pasha: { at: [ax(2) + SHIFT, 1.6, QZ], w: 1.6, h: 1.25 },
  kooperativ: { at: [KOOP.door - 3.0, 2.0, -2.6], w: 11.5, h: 5.6, pitch: 5 },
  // C
  rynok: { at: [MX - 0.6, 1.8, -1.6], w: 11, h: 5.4, pitch: 6 },
  lavochka: { at: [MX - 1.2, 1.3, -1.9], w: 3.4, h: 2.4, yaw: 12, pitch: 8 },
}

export const labaz3d: Scene3D = {
  id: 'labaz',
  title: 'Мучной лабаз «Хлебопродукта»',
  fov: 30,
  shadow: { center: [-4, 1.2, -2.2], size: 12 },
  shadowFollow: true,
  liveViews: true,
  cast: [...PACKERS, DYADYEV_OUT, CHARUSH_OUT, KISL_OUT, NIKESHA, VLADYA, POLESOV, ...GRAZHDANE.slice(0, 4), PRIKAZCHIK, ALKHEN, SASHKHEN, PASHA, PEREKUP, ...YAKOVLEVICHI, ...STARUKHI.slice(0, 3)],
  defaultTime: 'day',
  times,
  build(k) {
    const S = new Stage(k)
    // земля: мостовая во всю длину и тротуар с бордюром
    const ground = k.group()
    k.plane(130, 16, k.texN(cobbleTex(), 65, 8, { rough: 0.85 }), 32, 0.003, CURB_Z + 8, { rx: -90, receive: true, parent: ground })
    k.box(130, WALK_H, CURB_Z - FZ, k.texN(slabTex(), 65, 1.1, { rough: 0.95 }), 32, 0, (FZ + CURB_Z) / 2, { parent: ground })
    k.box(130, WALK_H + 0.02, 0.18, k.mat('#8a8478', { rough: 1 }), 32, 0, CURB_Z - 0.09, { parent: ground })
    k.bake(ground)
    const A = partA(k)
    partB(k)
    partC(k)
    // телега «Быстроупака» с мешками муки у лабаза
    cart(k, LAB_DOOR.x - 3.6, -0.6, { ry: 0, load: 'sacks' })
    people(k, views, S, A)
    cameraRig(k, times, { refDist: 16, refZ: 0, shadowCenter: [-4, 1.2, -2.2], follow: false })
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(labaz3d.hotspots)) k.ball(0.025, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
  },
  views,
  hotspots: {
    labaz: [LAB.x0 + LAB.w / 2, 3.7, FZ + 0.2],
    gazeta: [qx(TAIL) + 0.85, 1.25, QZ + 0.6],
    obyavlenie: [LAB_DOOR.x + LAB_DOOR.w / 4, 1.6, FZ + 0.2],
  },
}
