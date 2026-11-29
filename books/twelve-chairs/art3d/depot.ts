// Гусище: старгородское трамвайное депо — в объёме (глава XIII «Дышите глубже: вы взволнованы!»).
// Одна площадка, разные годы — флагом era; зритель стоит на краю площади (+Z) и смотрит на фасад депо (−Z).
//
//   era=1920    — «деповцы и канатчики пошли с музыкой на Гусище и весь день копали какие-то ямы»: котлован,
//                 отвалы земли, тачки, лопаты, красный флаг и оркестрик; «товарищ в инженерской фуражке»
//                 и «с разноцветными шестами десятники».
//   era=brick   — «Потом привезли кирпич, и появились настоящие строительные рабочие»: штабеля кирпича, каменщики.
//   era=empty   — зима: «долго расхаживал в обложенной кирпичом яме, бормоча: — Хозрасчет»; снег.
//   era=flowers — «Фундамент на лето зарастал цветами»;   era=ice — «а зимой дети устраивали там ледяные горки».
//   era=build   — постройка 1926 года: стены с воротами, стропила, леса, штабеля шпал, «фиат» Гаврилина,
//                 фельетонист Маховик на лестнице к стропилам.
//   era=done    — депо готово (вечер); weld=1 — «Термитным способом сваривались рельсы»; зал пуст: вагонов не сдали.
//   (без era)   — Первое мая 1927 года: «Новое здание депо обвивали хвойные дуги, хлопали флаги, ветер бегал
//                 по лозунгам»; трибуна «с микрофоном-усилителем» между воротами; «оцепленный трамвайщиками круг»;
//                 «Сводный оркестр коммунальников и канатчиков»; «Барабан лежал на земле»; в зале — «десять
//                 светло-зеленых вагонов, занумерованных от 701 до 710»; толпа «грызли семечки».
//
// Флаги людей:
//   tr      = run | scold | pit | ears (1920, зима) · site | reject | quarrel | paper | top (постройка)
//             · wash | tribune | gate | drive | orders | shy | pose | smoke (Первое мая)
//   gav     = fiat | quarrel (постройка) · come | film | friend (ночью у «фиата»); на трибуне — speaker=gav
//   speaker = gav | maslo | tr — кто говорит в микрофон; tribune=full — президиум на трибуне
//   mx      = site | climb | top (Маховик на постройке) · press (с корреспондентом у трибуны); korr = hall | press
//   crowd=1 — толпа; ostap = crowd | laugh | leave; ipp = crowd | hold | leave; polesov = aside | follow
//   ice=1   — конный милиционер галопирует за мороженщиком; band=play — оркестр играет
//   ribbon  = 1 | cut — красная ленточка в воротах; tram = out (первый вагон выкатывается) | back (вернулись)
//   toss    = tr | gav | mosin | polesov — кого качают; fiat=1 — «лиловенький „фиат“» ждёт у ворот
//   ford    = arrive | gone; film = out | rush | lights | wheel | walk | shoot | frame | gav | done | gone
// Эффекты: snip — ножницы режут ленточку; bells — звоночки первого вагона.
// Время: grey (1920), winter, summer, day, evening, dusk, night.

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { beast, type BeastLook } from '../../../src/stage3d/beast'
import { ARMS, doll, type Doll, type Pose } from '../../../src/stage3d/doll'
import { roof, tree, wire, type Flags, type Kit, type V3 } from '../../../src/stage3d/kit'
import { canvasTex, planks, roofTin, signTex, softDisc, speckle, stains } from '../../../src/stage3d/textures'
import { IPPOLIT_BALD_COAT, OSTAP_DANDY, POLESOV, TOWNSMAN, TOWNSWOMAN } from './cast'
import {
  CHAIRMAN,
  CITIZEN,
  CITIZENESS,
  DIRECTOR,
  FOREMAN,
  GAVRILIN,
  GAVRILIN_CONDUCTOR,
  GIRL,
  ICECREAM,
  KID_GIRL,
  KID_SMALL,
  KID_TALL,
  KOLYA,
  KORR,
  LYUDA,
  MAKHOVIK,
  MASLO,
  MILITIA,
  MOSIN,
  TREUKHOV,
  TREUKHOV_COAT,
  WORKER,
  WORKER_B,
} from './cast/ch13'
import { RED, bow, cineCamera, wbox, crowdMass, drum, flag, fordTT, helicon, jupiter, notebook, pineArch, pineSwag, reflexCamera, slogan, stick, tourer, trumpet } from './parts/parade'
import { rod, taper } from './parts/shapes'
import { TRAM, tramCar, track, type TramCar } from './parts/tramcar'

const D2R = Math.PI / 180
const INK = '#1c1915'
const PAPER = '#efe6d0'
const LIT = ['dusk', 'night']

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))
const smooth = (a: number, b: number, x: number) => {
  const t = clamp((x - a) / (b - a), 0, 1)
  return t * t * (3 - 2 * t)
}
const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const turnTo = (fx: number, fz: number, tx: number, tz: number) => Math.atan2(tx - fx, tz - fz) / D2R

/** Номер затеи: асинхронная цепочка движений жива, пока её номер — последний. */
class Cue {
  n = 0
  next(): number {
    return ++this.n
  }
  live(id: number): boolean {
    return id === this.n
  }
}

// ───────────── размеры ─────────────

/** Депо: фасад — в плоскости z = 0, пять пролётов по 7,2 м, глубина 24 м. */
const BAY = 7.2
const BAYS = [-14.4, -7.2, 0, 7.2, 14.4]
const X0 = -18
const X1 = 18
const ZB = -24
const WALL_H = 6.4
const GABLE = 2.4
const GATE = { w: 4.2, h: 5.0 }
/** Котлован фундамента (до постройки): яма в земле, глубина PIT.d. */
const PIT = { x0: -11, x1: 11, z0: -15, z1: -2.5, d: 1.6 }
/** Трибуна — «между двумя воротами депо». */
const TRIB = { x: 3.6, z: 1.55, w: 2.7, d: 2.0, h: 1.75 }
/** «Оцепленный трамвайщиками круг» перед трибуной и средними воротами. */
const RING = { x: 2.2, z: 7.4, rx: 8.4, rz: 4.3 }
/** Контора — пристройка слева. */
const OFF = { x0: -24.6, x1: -18.3, z0: -5.6, h: 3.6 }

// ───────────── фактуры ─────────────

/** Мягкие пятна, которые сходятся на краях: фактура повторяется без видимых швов. */
function wrapStains(ctx: CanvasRenderingContext2D, w: number, h: number, rnd: () => number, n: number, alpha: number, light: number): void {
  for (let i = 0; i < n; i++) {
    const x = rnd() * w
    const y = rnd() * h
    const r = (0.06 + rnd() * 0.2) * w
    const dark = rnd() > light
    const a = rnd() * alpha
    for (const dx of [-w, 0, w])
      for (const dy of [-h, 0, h]) {
        const g = ctx.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, r)
        g.addColorStop(0, dark ? `rgba(24,16,8,${a})` : `rgba(255,244,214,${a})`)
        g.addColorStop(1, 'rgba(0,0,0,0)')
        ctx.fillStyle = g
        ctx.fillRect(x + dx - r, y + dy - r, r * 2, r * 2)
      }
  }
}

function brickTex(): THREE.CanvasTexture {
  return canvasTex('dp-brick', 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#9a9286'
    ctx.fillRect(0, 0, w, h)
    const bh = 32
    const bw = 64
    for (let row = 0; row < h / bh; row++) {
      const off = row % 2 ? bw / 2 : 0
      for (let x = -bw; x < w + bw; x += bw) {
        const k = 0.86 + rnd() * 0.26
        const r = Math.round(138 * k)
        const g = Math.round(96 * k)
        const b = Math.round(76 * k)
        ctx.fillStyle = `rgb(${r},${g},${b})`
        ctx.fillRect(x + off + 2, row * bh + 2, bw - 4, bh - 4)
      }
    }
    stains(ctx, w, h, rnd, 14, 0.16, 0.3)
    speckle(ctx, w, h, rnd, 4000, 0.12)
  })
}

function earthTex(kind: 'yard' | 'dug'): THREE.CanvasTexture {
  return canvasTex(`dp-earth-${kind}`, 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = kind === 'yard' ? '#7c7060' : '#6a5844'
    ctx.fillRect(0, 0, w, h)
    wrapStains(ctx, w, h, rnd, 28, 0.14, 0.45)
    // шлак и щебень
    for (let i = 0; i < 1600; i++) {
      const v = rnd()
      ctx.fillStyle = v < 0.5 ? `rgba(40,32,26,${0.2 + rnd() * 0.4})` : `rgba(190,176,150,${0.15 + rnd() * 0.3})`
      const s = 1 + rnd() * (kind === 'yard' ? 3 : 2)
      ctx.fillRect(rnd() * w, rnd() * h, s, s * (0.6 + rnd() * 0.6))
    }
    speckle(ctx, w, h, rnd, 9000, 0.16, 2)
  })
}

function concreteTex(): THREE.CanvasTexture {
  return canvasTex('dp-concrete', 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#a49e92'
    ctx.fillRect(0, 0, w, h)
    wrapStains(ctx, w, h, rnd, 18, 0.1, 0.4)
    ctx.strokeStyle = 'rgba(40,34,28,0.35)'
    ctx.lineWidth = 2
    for (let x = 0; x <= w; x += 128) {
      ctx.beginPath()
      ctx.moveTo(x, 0)
      ctx.lineTo(x, h)
      ctx.stroke()
    }
    for (let y = 0; y <= h; y += 128) {
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.lineTo(w, y)
      ctx.stroke()
    }
    speckle(ctx, w, h, rnd, 6000, 0.1)
  })
}

function snowTex(): THREE.CanvasTexture {
  return canvasTex('dp-snow', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#eef0ee'
    ctx.fillRect(0, 0, w, h)
    wrapStains(ctx, w, h, rnd, 14, 0.06, 0.6)
    speckle(ctx, w, h, rnd, 1800, 0.06)
  })
}

/** «Старгородская правда», третья полоса: заметки под скептическими заголовками — и бодрые очерки Маховика. */
function newspaperTex(): THREE.CanvasTexture {
  return canvasTex('dp-newspaper', 768, 1024, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#e9e1cc'
    ctx.fillRect(0, 0, w, h)
    const serif = "'Old Standard TT', Georgia, serif"
    ctx.fillStyle = INK
    ctx.textAlign = 'center'
    ctx.font = `700 64px ${serif}`
    ctx.fillText('СТАРГОРОДСКАЯ ПРАВДА', w / 2, 78)
    ctx.fillRect(30, 96, w - 60, 4)
    ctx.font = `400 22px ${serif}`
    ctx.fillText('№ 98 · воскресенье, 1 мая 1927 г. · 3-я полоса', w / 2, 126)
    ctx.fillRect(30, 140, w - 60, 2)
    const col = (x: number, y: number, cw: number, heads: string[], body = 7) => {
      let yy = y
      for (const head of heads) {
        ctx.textAlign = 'left'
        ctx.font = `700 26px ${serif}`
        const words = head.split(' ')
        let line = ''
        for (const wd of words) {
          if (ctx.measureText(line + wd).width > cw) {
            ctx.fillText(line, x, yy)
            yy += 28
            line = ''
          }
          line += wd + ' '
        }
        ctx.fillText(line, x, yy)
        yy += 16
        for (let i = 0; i < body; i++) {
          ctx.fillStyle = 'rgba(28,25,21,0.55)'
          ctx.fillRect(x, yy, cw * (i === body - 1 ? 0.5 + rnd() * 0.3 : 1), 6)
          yy += 13
        }
        ctx.fillStyle = INK
        yy += 22
      }
    }
    // слева — очерк Маховика, крупно
    ctx.textAlign = 'left'
    ctx.font = `700 40px ${serif}`
    ctx.fillText('Как строим,', 40, 196)
    ctx.fillText('как живем', 40, 238)
    ctx.font = `italic 400 24px ${serif}`
    ctx.fillText('(Очерк. — Маховик)', 40, 270)
    col(40, 310, 330, ['Гигант скоро заработает', 'Скромный строитель'], 9)
    // справа — колонка скептических заголовков
    ctx.fillRect(392, 160, 2, h - 200)
    col(410, 196, 320, ['Мало пахнет клубом', 'По слабым точкам', 'Хорошо и… плохо', 'Чему мы рады и чему нет', 'С бумажным морем пора покончить'], 4)
    stains(ctx, w, h, rnd, 10, 0.12, 0.5)
    speckle(ctx, w, h, rnd, 3000, 0.08)
  })
}

// ───────────── помощники ─────────────

function sprite(map: THREE.Texture, color: string, opacity: number, additive = false): THREE.Sprite {
  return new THREE.Sprite(new THREE.SpriteMaterial({ map, color: new THREE.Color(color), transparent: true, opacity, depthWrite: false, fog: true, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending }))
}

/** Плоский горизонтальный пласт с прямоугольными вырезами: верх — на высоте y. */
function slab(k: Kit, x0: number, x1: number, z0: number, z1: number, holes: [number, number, number, number][], d: number, m: THREE.Material, y: number): THREE.Mesh {
  // контур в XY: x → x, y → −z
  const outline: [number, number][] = [
    [x0, -z1],
    [x1, -z1],
    [x1, -z0],
    [x0, -z0],
  ]
  const hs = holes.map(([hx0, hx1, hz0, hz1]) => [[hx0, -hz1], [hx0, -hz0], [hx1, -hz0], [hx1, -hz1]] as [number, number][])
  return k.extrude(outline, d, m, 0, y, 0, { rx: -90, holes: hs, cast: false, receive: true })
}

/** Ровный эллипс точек (оцепление, путь коня). */
function ellipse(cx: number, cz: number, rx: number, rz: number, t: number): [number, number] {
  return [cx + Math.cos(t) * rx, cz + Math.sin(t) * rz]
}

// ───────────── земля и даль ─────────────

function ground(k: Kit): void {
  const yard = k.tex(earthTex('yard'), [5, 5], { rough: 1 })
  slab(k, -110, 110, -90, 60, [[PIT.x0, PIT.x1, PIT.z0, PIT.z1]], 0.3, yard, 0)
  // дно котлована
  k.plane(PIT.x1 - PIT.x0, PIT.z1 - PIT.z0, k.texN(earthTex('dug'), (PIT.x1 - PIT.x0) / 4, (PIT.z1 - PIT.z0) / 4, { rough: 1 }), (PIT.x0 + PIT.x1) / 2, -PIT.d, (PIT.z0 + PIT.z1) / 2, { rx: -90, receive: true })
}

/** Гусище за депо: железнодорожная насыпь с мостом, паровоз с дымом, бараки, город на горе. */
function backdrop(k: Kit): void {
  const g = k.group()
  const earth = k.mat('#6c6252', { rough: 1 })
  // насыпь вдоль X, позади депо
  const emb: [number, number][] = [
    [-120, 0],
    [120, 0],
    [120, 0.01],
  ]
  void emb
  k.box(240, 3.2, 9, earth, -10, 0, -62, { parent: g })
  k.box(240, 0.3, 4, k.mat('#4a4238', { rough: 1 }), -10, 3.2, -62, { parent: g })
  for (const dz of [-0.75, 0.75]) k.box(240, 0.1, 0.08, k.mat('#5a5650', { rough: 0.4, metal: 0.6 }), -10, 3.5, -62 + dz, { parent: g, cast: false })
  // мост через дорогу на Гусище (под ним вагоны поднимутся в город)
  const bridge = k.mat('#4a4642', { rough: 0.8, metal: 0.3 })
  for (const s of [-1, 1]) k.box(1.2, 3.4, 9.4, k.mat('#7a7064', { rough: 1 }), 44 + s * 6, 0, -62, { parent: g })
  k.box(14, 1.0, 5, bridge, 44, 3.2, -62, { parent: g })
  for (let i = 0; i < 8; i++) k.box(0.12, 1.6, 0.12, bridge, 37.5 + i * 1.85, 4.2, -64.4, { parent: g })
  k.box(14, 0.12, 0.12, bridge, 44, 5.8, -64.4, { parent: g })
  // паровоз с тремя вагонами на насыпи
  const loco = k.group(-30, 3.5, -62, { parent: g })
  const black = k.mat('#1c1a18', { rough: 0.6, metal: 0.3 })
  k.cyl(0.75, 0.75, 5, black, 0.5, 1.2, 0, { parent: loco, rz: 90, seg: 14 })
  k.box(2.0, 2.6, 2.6, black, -2.6, 0.6, 0, { parent: loco })
  k.cyl(0.25, 0.3, 1.2, black, 2.4, 1.9, 0, { parent: loco, seg: 10 })
  k.box(6, 0.4, 2.4, black, 0, 0.4, 0, { parent: loco })
  for (let i = 0; i < 3; i++) k.box(9, 2.8, 2.8, k.mat('#4a3a2c', { rough: 0.9 }), -9 - i * 9.6, 0.6, 0, { parent: loco })
  // бараки и сырые кооперативные дома Гусища
  const cols = ['#6a5e50', '#5a5048', '#7a6c58', '#544c44']
  for (let i = 0; i < 16; i++) {
    const x = -96 + i * 12 + k.rnd() * 4
    if (x > -26 && x < 26) continue
    const z = -40 - k.rnd() * 10
    const w = 8 + k.rnd() * 5
    const h = 3 + k.rnd() * 3.5
    k.box(w, h, 6, k.mat(cols[i % cols.length], { rough: 1 }), x, 0, z, { parent: g })
    const r = k.box(w + 0.6, 0.18, 4.4, k.mat('#3e3a36', { rough: 1 }), x, h + 0.75, z + 1.4, { parent: g })
    r.rotation.x = 0.42
    const r2 = k.box(w + 0.6, 0.18, 4.4, k.mat('#3e3a36', { rough: 1 }), x, h + 0.75, z - 1.4, { parent: g })
    r2.rotation.x = -0.42
  }
  // город на горе: пологий холм, на нём крыши домов, две колокольни
  k.ball(1, k.mat('#7a7262', { rough: 1 }), -70, -18, -150, { parent: g, scale: [110, 34, 40], seg: 24 })
  for (let i = 0; i < 34; i++) {
    const a = (i / 34) * Math.PI - Math.PI / 2
    const x = -70 + Math.sin(a) * 92 + k.rnd() * 6
    const top = 16 * Math.cos(a) * 0.95 - 2.5
    const z = -132 - k.rnd() * 14
    const w = 5 + k.rnd() * 4
    const h = 3.5 + k.rnd() * 3
    k.box(w, h, 5, k.mat(cols[(i + 1) % cols.length], { rough: 1 }), x, top, z, { parent: g })
    const r = k.box(w + 0.6, 0.2, 3.6, k.mat('#4a443e', { rough: 1 }), x, top + h + 0.7, z + 1.2, { parent: g })
    r.rotation.x = 0.5
    const r2 = k.box(w + 0.6, 0.2, 3.6, k.mat('#4a443e', { rough: 1 }), x, top + h + 0.7, z - 1.2, { parent: g })
    r2.rotation.x = -0.5
  }
  const gold = k.mat('#c9a24a', { rough: 0.35, metal: 0.7 })
  for (const [x, z, hh] of [[-96, -136, 13], [-52, -138, 14]] as const) {
    const base = 14
    k.box(5, hh, 5, k.mat('#d9cfba', { rough: 1 }), x, base, z, { parent: g })
    k.cyl(1.8, 1.8, 3, k.mat('#d9cfba', { rough: 1 }), x, base + hh, z, { parent: g, seg: 12 })
    k.ball(2.0, gold, x, base + hh + 4, z, { parent: g, scale: [1, 1.3, 1] })
    k.box(0.25, 2.6, 0.25, gold, x, base + hh + 6.2, z, { parent: g })
  }
  k.bake(g)
  // телеграфные столбы вдоль дороги в город
  const pm = k.mat('#3b3129', { rough: 1 })
  for (const x of [26, 40, 54, 68]) {
    k.cyl(0.1, 0.13, 8, pm, x, 0, 13, {})
    k.box(1.4, 0.1, 0.1, pm, x, 7.3, 13, {})
  }
  for (const dy of [0, 0.4]) wire(k, [26, 7.4 - dy, 13], [68, 7.4 - dy, 13], 0.8)
  tree(k, -34, -14, 9, '#3a2f28', 7)
  tree(k, 30, -18, 8, '#3a2f28', 11)
  tree(k, -46, 8, 8.5, '#3a2f28', 13)
}

// ───────────── котлован и фундамент ─────────────

interface PitParts {
  earth: THREE.Group
  brick: THREE.Group
  snow: THREE.Group
  flowers: THREE.Group
  ice: THREE.Group
  dig1920: THREE.Group
  bricks: THREE.Group
}

function pit(k: Kit): PitParts {
  const { x0, x1, z0, z1, d } = PIT
  const cx = (x0 + x1) / 2
  const cz = (z0 + z1) / 2
  const W = x1 - x0
  const D = z1 - z0
  // земляные стенки (1920)
  const earth = k.group()
  const em = k.tex(earthTex('dug'), [3, 3], { rough: 1 })
  wbox(k, W, d, 0.06, em, cx, -d, z1 - 0.03, { parent: earth, cast: false })
  wbox(k, W, d, 0.06, em, cx, -d, z0 + 0.03, { parent: earth, cast: false })
  wbox(k, 0.06, d, D, em, x0 + 0.03, -d, cz, { parent: earth, cast: false })
  wbox(k, 0.06, d, D, em, x1 - 0.03, -d, cz, { parent: earth, cast: false })
  // ям много: между ними — невыкопанные перемычки
  for (const bx of [-3.6, 3.6]) wbox(k, 1.2, d, D, em, bx, -d, cz, { parent: earth })
  wbox(k, W, d, 1.2, em, cx, -d, -8.75, { parent: earth })
  // отвалы земли по краям
  const pile = k.mat('#6a5844', { rough: 1 })
  // отвалы — позади ям и по бокам, чтобы не заслонять работающих
  for (let i = 0; i < 9; i++) {
    const px = x0 + 0.5 + i * 2.6 + k.rnd() * 0.8
    const r = 1.3 + k.rnd() * 0.7
    const m = k.cyl(0.3, r, 0.8 + k.rnd() * 0.6, pile, px, 0, z0 - 2.0 - k.rnd() * 1.2, { parent: earth, seg: 10 })
    m.scale.z = 0.7
  }
  for (const [px, pz] of [[x0 - 2.6, -12], [x0 - 2.4, -7], [x1 + 2.5, -11], [x1 + 2.6, -6]] as const) {
    const m = k.cyl(0.3, 1.5, 1.0, pile, px, 0, pz, { parent: earth, seg: 10 })
    m.scale.x = 0.7
  }
  k.bake(earth)
  // кирпичные стенки фундамента — чуть выше земли
  const brick = k.group()
  const bm = k.tex(brickTex(), [1.6, 0.8], { rough: 0.95 })
  const t = 0.5
  const top = 0.35
  wbox(k, W, d + top, t, bm, cx, -d, z1 - t / 2, { parent: brick })
  wbox(k, W, d + top, t, bm, cx, -d, z0 + t / 2, { parent: brick })
  wbox(k, t, d + top, D - t * 2, bm, x0 + t / 2, -d, cz, { parent: brick })
  wbox(k, t, d + top, D - t * 2, bm, x1 - t / 2, -d, cz, { parent: brick })
  // внутренние стенки под пролёты
  for (const bx of [-3.6, 3.6]) wbox(k, t, d + 0.02, D - t * 2, bm, bx, -d, cz, { parent: brick })
  k.bake(brick)
  // снег: на земле вокруг и на дне, шапки на стенках
  const snow = k.group()
  const sm = k.tex(snowTex(), [3, 3], { rough: 1 })
  const snowSlab = slab(k, -70, 70, -60, 40, [[x0, x1, z0, z1]], 0.03, sm, 0.04)
  snow.add(snowSlab)
  k.plane(W - 1, D - 1, k.texN(snowTex(), (W - 1) / 3, (D - 1) / 3, { rough: 1 }), cx, -d + 0.03, cz, { parent: snow, rx: -90 })
  for (const [sx, sz, sw, sd] of [[cx, z1 - t / 2, W, t], [cx, z0 + t / 2, W, t], [x0 + t / 2, cz, t, D], [x1 - t / 2, cz, t, D]] as const) wbox(k, sw + 0.04, 0.06, sd + 0.04, sm, sx, top, sz, { parent: snow, cast: false })
  // цветы: летом фундамент зарастает
  const flowers = k.group()
  const stem = k.mat('#4a5a34', { rough: 1 })
  const heads = [k.mat(RED, { rough: 0.8 }), k.mat('#e8d24a', { rough: 0.8 }), k.mat('#f2eee2', { rough: 0.8 }), k.mat('#8a6ab0', { rough: 0.8 })]
  const grass = k.mat('#5a6a3a', { rough: 1, side: THREE.DoubleSide })
  for (let i = 0; i < 420; i++) {
    const onTop = i % 4 === 0
    let fx: number
    let fz: number
    let fy: number
    if (onTop) {
      const e = i % 16
      fx = e < 8 ? x0 + 0.25 + k.rnd() * (W - 0.5) : k.rnd() < 0.5 ? x0 + 0.25 : x1 - 0.25
      fz = e < 4 ? z1 - 0.25 : e < 8 ? z0 + 0.25 : z0 + 0.5 + k.rnd() * (D - 1)
      fy = top
    } else {
      fx = x0 + 0.7 + k.rnd() * (W - 1.4)
      fz = z0 + 0.7 + k.rnd() * (D - 1.4)
      fy = -d
    }
    const h = 0.3 + k.rnd() * 0.5
    k.cyl(0.008, 0.012, h, stem, fx, fy, fz, { parent: flowers, seg: 4, cast: false })
    k.ball(0.045 + k.rnd() * 0.035, heads[i % heads.length], fx, fy + h, fz, { parent: flowers, seg: 7, cast: false, scale: [1, 0.55, 1] })
    // пучок травы: несколько тонких стеблей
    if (i % 2 === 0)
      for (let b = 0; b < 4; b++) {
        const blade = k.cyl(0.0, 0.025, 0.18 + k.rnd() * 0.2, grass, fx + 0.1 + (k.rnd() - 0.5) * 0.12, fy, fz + (k.rnd() - 0.5) * 0.12, { parent: flowers, seg: 3, cast: false })
        blade.rotation.set((k.rnd() - 0.5) * 0.6, 0, (k.rnd() - 0.5) * 0.6)
      }
  }
  k.bake(flowers)
  // ледяные горки: гладкие скаты с края фундамента на дно
  const ice = k.group()
  const im = k.mat('#9fc0d2', { rough: 0.04, metal: 0.3 })
  const rim = k.mat('#e8eef0', { rough: 0.9 })
  for (const [sx, sz, ry] of [[-6.5, z1 - 0.6, 0], [4.5, z1 - 0.6, 0], [x1 - 0.6, -9, 90]] as const) {
    const g = k.group(sx, 0, sz, { parent: ice, ry })
    const len = Math.hypot(d + top, 3.2)
    const ang = Math.atan2(d + top, 3.2) / D2R
    k.box(1.3, 0.14, len, im, 0, -d / 2 + top / 2 - 0.05, -1.6, { parent: g, rx: -ang })
    for (const sxx of [-0.7, 0.7]) k.box(0.18, 0.26, len, rim, sxx, -d / 2 + top / 2 - 0.05, -1.6, { parent: g, rx: -ang })
    // снежная горка-подъём у начала ската
    k.ball(0.9, rim, 0, top - 0.3, 0.3, { parent: g, scale: [1, 0.5, 1], cast: false })
  }
  // 1920: лопаты, тачки, носилки по краю ямы
  const dig1920 = k.group()
  const wood = k.mat('#7a6446', { rough: 0.9 })
  const iron = k.mat('#4a4642', { rough: 0.5, metal: 0.5 })
  for (const [bx, bz, ry] of [[-13.4, 1.0, 20], [13.6, 0.4, -30], [-2, 1.6, 70]] as const) {
    const b = k.group(bx, 0, bz, { parent: dig1920, ry })
    k.box(0.9, 0.3, 0.6, wood, 0, 0.3, 0, { parent: b })
    k.cyl(0.18, 0.18, 0.06, iron, 0.55, 0.18, 0, { parent: b, rx: 90, seg: 12 })
    for (const s of [-1, 1]) rod(k, [-0.4, 0.42, s * 0.22], [-1.1, 0.5, s * 0.28], 0.025, wood, b)
  }
  for (let i = 0; i < 5; i++) {
    const sh = k.group(-9 + i * 4.3, 0, 0.6 + (i % 2) * 0.8, { parent: dig1920, rz: 70, ry: i * 40 })
    k.cyl(0.02, 0.02, 1.1, wood, 0, 0, 0, { parent: sh, seg: 5 })
    k.box(0.2, 0.26, 0.03, iron, 0, -0.2, 0, { parent: sh })
  }
  k.bake(dig1920)
  // кирпич: штабеля у ямы
  const bricks = k.group()
  for (const [bx, bz] of [[-9.0, -0.6], [-6.0, -0.4], [6.4, -0.7], [9.2, -0.5], [-13.5, 1.0]] as const) {
    for (let i = 0; i < 4; i++) wbox(k, 1.5, 0.28, 1.0, bm, bx, i * 0.28, bz, { parent: bricks })
  }
  // телега с кирпичом
  const cart = k.group(-2.2, 0, 1.6, { parent: bricks, ry: 8 })
  const cw = k.mat('#6a5438', { rough: 0.9 })
  k.box(2.4, 0.12, 1.1, cw, 0, 0.62, 0, { parent: cart })
  for (const s of [-1, 1]) k.box(2.4, 0.3, 0.05, cw, 0, 0.7, s * 0.55, { parent: cart })
  for (let i = 0; i < 3; i++) wbox(k, 1.8, 0.24, 0.8, bm, 0, 0.74 + i * 0.24, 0, { parent: cart })
  for (const [wx, wz] of [[-0.8, 0.62], [0.8, 0.62], [-0.8, -0.62], [0.8, -0.62]] as const) {
    const wl = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.04, 6, 16), cw)
    wl.position.set(wx, 0.38, wz)
    wl.castShadow = true
    cart.add(wl)
  }
  for (const s of [-1, 1]) rod(k, [-1.2, 0.6, s * 0.3], [-3.4, 0.9, s * 0.32], 0.03, cw, cart)
  k.bake(bricks)
  return { earth, brick, snow, flowers, ice, dig1920, bricks }
}

// ───────────── здание депо ─────────────

interface DepotParts {
  walls: THREE.Group
  roofs: THREE.Group
  floor: THREE.Group
  trusses: THREE.Group
  decor: THREE.Group
  officeFront: THREE.Group
  lamps: THREE.Object3D[]
  ribbon: THREE.Group
  ribbonCut: THREE.Group
  washer: V3
}

function building(k: Kit): DepotParts {
  const bm = k.tex(brickTex(), [1.6, 0.8], { rough: 0.95 })
  const trim = k.mat('#b8ae9c', { rough: 0.9 })
  const walls = k.group()
  // фасад с пятью воротами: простенки и надворотные перемычки
  const T = 0.5
  for (let i = 0; i <= BAYS.length; i++) {
    const left = i === 0 ? X0 : BAYS[i - 1] + GATE.w / 2
    const right = i === BAYS.length ? X1 : BAYS[i] - GATE.w / 2
    wbox(k, right - left, WALL_H, T, bm, (left + right) / 2, 0, -T / 2, { parent: walls })
  }
  for (const bx of BAYS) {
    wbox(k, GATE.w, WALL_H - GATE.h, T, bm, bx, GATE.h, -T / 2, { parent: walls })
    // кирпичная арочка-бровка над воротами
    k.box(GATE.w + 0.4, 0.32, 0.12, trim, bx, GATE.h, 0.04, { parent: walls })
    // высокое окно в фронтоне
    k.box(1.4, 1.6, 0.06, k.mat('#2a2a2a', { rough: 0.3 }), bx, WALL_H + 0.1, 0.02, { parent: walls })
  }
  // фронтоны над пролётами
  for (const bx of BAYS) k.extrude([[-BAY / 2, 0], [BAY / 2, 0], [0, GABLE]], T, bm, bx, WALL_H, 0, { parent: walls })
  // карниз и цоколь
  k.box(X1 - X0 + 0.3, 0.25, 0.7, trim, 0, WALL_H - 0.25, -0.2, { parent: walls })
  for (let i = 0; i <= BAYS.length; i++) {
    const left = i === 0 ? X0 : BAYS[i - 1] + GATE.w / 2
    const right = i === BAYS.length ? X1 : BAYS[i] - GATE.w / 2
    k.box(right - left + 0.1, 0.5, 0.12, trim, (left + right) / 2, 0, 0.05, { parent: walls })
    // лопатки (пилястры)
    wbox(k, 0.6, WALL_H, 0.14, bm, left + 0.3, 0, 0.06, { parent: walls })
  }
  // боковые и задняя стены, окна в них
  wbox(k, T, WALL_H, -ZB, bm, X0 + T / 2, 0, ZB / 2, { parent: walls })
  wbox(k, T, WALL_H, -ZB, bm, X1 - T / 2, 0, ZB / 2, { parent: walls })
  wbox(k, X1 - X0, WALL_H, T, bm, 0, 0, ZB + T / 2, { parent: walls })
  for (const bx of BAYS) k.extrude([[-BAY / 2, 0], [BAY / 2, 0], [0, GABLE]], T, bm, bx, WALL_H, ZB + T, { parent: walls })
  for (let z = -4; z > ZB + 2; z -= 5) for (const sx of [X0 - 0.02, X1 + 0.02]) k.box(0.06, 2.0, 2.2, k.mat('#2a2a2a', { rough: 0.3 }), sx, 2.6, z, { parent: walls })
  // контора — кирпичная пристройка слева
  const oc = k.mat('#a89c88', { rough: 1 })
  k.box(OFF.x1 - OFF.x0, OFF.h, T * 0.6, oc, (OFF.x0 + OFF.x1) / 2, 0, OFF.z0, { parent: walls })
  k.box(T * 0.6, OFF.h, -OFF.z0, oc, OFF.x0, 0, OFF.z0 / 2, { parent: walls })
  k.box(OFF.x1 - OFF.x0 + 0.4, 0.2, -OFF.z0 + 0.6, k.mat('#4a4844', { rough: 0.8 }), (OFF.x0 + OFF.x1) / 2, OFF.h, OFF.z0 / 2 + 0.1, { parent: walls, rx: 4 })
  // внутри конторы: умывальник с зеркальцем и полотенцем, стол под зелёным сукном
  const wood = k.mat('#6a5038', { rough: 0.7 })
  const washer: V3 = [OFF.x0 + 1.3, 0, -4.6]
  k.box(0.6, 0.8, 0.45, wood, washer[0], 0, washer[2], { parent: walls })
  k.cyl(0.2, 0.14, 0.12, k.mat('#e6e2d6', { rough: 0.3 }), washer[0], 0.8, washer[2], { parent: walls, seg: 14 })
  k.box(0.45, 0.55, 0.05, k.mat('#c8ccc8', { rough: 0.05, metal: 0.6 }), washer[0], 1.4, washer[2] - 0.2, { parent: walls })
  k.box(0.6, 0.06, 0.1, k.mat('#efe6d0', { rough: 0.9 }), washer[0] + 0.4, 1.3, washer[2] - 0.15, { parent: walls })
  k.box(1.4, 0.78, 0.8, wood, OFF.x0 + 3.8, 0, -3.8, { parent: walls })
  k.box(1.5, 0.05, 0.9, k.mat('#3e5a3e', { rough: 0.9 }), OFF.x0 + 3.8, 0.78, -3.8, { parent: walls })
  k.box(OFF.x1 - OFF.x0 - 0.5, OFF.h - 0.1, 0.04, k.mat('#8a8070', { rough: 1 }), (OFF.x0 + OFF.x1) / 2, 0, OFF.z0 + 0.34, { parent: walls, cast: false })
  // голая лампочка на шнуре: в сумерки в конторе горит свет («долго мыл в конторе лицо и руки»)
  k.cyl(0.006, 0.006, 0.55, k.mat('#1c1a18', { rough: 0.8 }), OFF.x0 + 2.2, OFF.h - 0.6, -3.0, { parent: walls, seg: 4, cast: false })
  k.lamp(OFF.x0 + 2.2, OFF.h - 0.72, -3.0, '#ffd8a0', 10, 7, LIT)
  k.bake(walls)
  k.ball(0.06, k.glow('#ffe2b0'), OFF.x0 + 2.2, OFF.h - 0.68, -3.0, { cast: false })
  // передняя стенка конторы: дверь и окно с вывеской; убирается, когда в конторе моется Треухов
  const officeFront = k.group()
  const ow = (OFF.x1 - OFF.x0) / 2
  k.box(1.2, OFF.h, 0.3, oc, OFF.x0 + 0.6, 0, -0.15, { parent: officeFront })
  k.box(1.6, OFF.h, 0.3, oc, OFF.x0 + 3.1, 0, -0.15, { parent: officeFront })
  k.box(1.0, OFF.h, 0.3, oc, OFF.x1 - 0.5, 0, -0.15, { parent: officeFront })
  k.box(1.3, 1.5, 0.3, oc, OFF.x0 + 1.85, 0, -0.15, { parent: officeFront })
  k.box(1.3, 0.8, 0.3, oc, OFF.x0 + 1.85, OFF.h - 0.8, -0.15, { parent: officeFront })
  k.box(0.9, 1.0, 0.3, oc, OFF.x1 - 1.45, 2.6, -0.15, { parent: officeFront })
  k.box(0.9, 2.6, 0.06, k.mat('#5a4430', { rough: 0.8 }), OFF.x1 - 1.45, 0, -0.02, { parent: officeFront })
  k.plane(1.2, 1.2, k.mat('#2c3438', { rough: 0.2, metal: 0.3 }), OFF.x0 + 1.85, 2.1, 0.02, { parent: officeFront })
  const sign = signTex('dp-office', 3.4, 0.6, [{ text: 'КОНТОРА', size: 0.36, color: PAPER, ls: 0.3 }], { bg: INK, worn: 0.3 })
  k.plane(1.6, 0.3, k.mat('#ffffff', { map: sign, rough: 0.8 }), OFF.x0 + ow, OFF.h - 0.3, 0.04, { parent: officeFront })
  // пол депо (закрывает котлован)
  const floor = k.group()
  wbox(k, X1 - X0 - 1, 0.06, -ZB - 1, k.tex(concreteTex(), [4, 4], { rough: 0.9 }), 0, -0.04, ZB / 2, { parent: floor, cast: false })
  k.box(OFF.x1 - OFF.x0, 0.06, -OFF.z0, k.mat('#6a5a46', { rough: 0.9 }), (OFF.x0 + OFF.x1) / 2, -0.03, OFF.z0 / 2, { parent: floor, cast: false })
  // крыши пролётов (коньки — вдоль Z), стропильные фермы внутри
  const roofs = k.group()
  const tin = k.texN(roofTin('#5a5c58'), 6, 2, { rough: 0.7, metal: 0.25 })
  for (const bx of BAYS) {
    const rg = k.group(bx, WALL_H, 0.4, { parent: roofs, ry: 90 })
    roof(k, -ZB + 0.8, BAY - 0.2, GABLE, tin, 0, 0, 0, { parent: rg, over: 0.15 })
  }
  // фонарные стёкла на крыше
  for (const bx of BAYS) k.box(0.9, 0.5, -ZB - 4, k.mat('#c8d0cc', { rough: 0.2, metal: 0.2 }), bx, WALL_H + GABLE - 0.25, ZB / 2, { parent: roofs })
  const trusses = k.group()
  const tw = k.mat('#8a6e4a', { rough: 0.9 })
  for (const bx of BAYS) {
    for (let z = -1.2; z > ZB; z -= 3.0) {
      rod(k, [bx - BAY / 2 + 0.3, WALL_H, z], [bx, WALL_H + GABLE - 0.1, z], 0.08, tw, trusses)
      rod(k, [bx + BAY / 2 - 0.3, WALL_H, z], [bx, WALL_H + GABLE - 0.1, z], 0.08, tw, trusses)
      rod(k, [bx - BAY / 2 + 0.3, WALL_H + 0.05, z], [bx + BAY / 2 - 0.3, WALL_H + 0.05, z], 0.07, tw, trusses)
      rod(k, [bx, WALL_H + 0.05, z], [bx, WALL_H + GABLE - 0.1, z], 0.06, tw, trusses)
    }
    rod(k, [bx, WALL_H + GABLE - 0.1, -0.6], [bx, WALL_H + GABLE - 0.1, ZB + 0.6], 0.07, tw, trusses)
  }
  k.bake(trusses)
  // внутри: подвесные лампы и провода над путями (видны в зале)
  const lamps: THREE.Object3D[] = []
  const shadeM = k.mat('#3a4a3a', { rough: 0.6 })
  for (const bx of BAYS) {
    for (const z of [-6, -16]) {
      k.cyl(0.03, 0.3, 0.25, shadeM, bx + 2.4, WALL_H - 0.6, z, { parent: roofs, seg: 12, cast: false })
      const bulb = k.ball(0.08, k.mat('#efe6c8', { rough: 0.3 }), bx + 2.4, WALL_H - 0.66, z, { parent: roofs, cast: false })
      lamps.push(bulb)
    }
    roofs.add(wire(k, [bx, TRAM.wire, 0.5], [bx, TRAM.wire, ZB + 1], 0.05))
  }
  // праздничное убранство: хвойные дуги над воротами, флаги на фронтонах, лозунги, гирлянды
  const decor = k.group()
  for (const bx of BAYS) pineArch(k, bx, GATE.h - 0.4, 0.22, GATE.w + 0.5, 1.15, { parent: decor })
  for (const bx of BAYS) {
    flag(k, bx, WALL_H + GABLE, -0.1, { h: 2.4, w: 1.6, fh: 1.0, parent: decor, phase: bx })
    flag(k, bx - BAY / 2 + 0.3, WALL_H, 0.1, { h: 1.8, w: 0.9, fh: 0.6, parent: decor, ry: -30, phase: bx + 2 })
  }
  slogan(k, 'dp-1', ['ДА ЗДРАВСТВУЕТ 1-е МАЯ!'], 9.6, 0.9, -10.8, 5.75, 0.3, { parent: decor })
  slogan(k, 'dp-2', ['ТРАМВАЙ — РАБОЧИМ ГУСИЩА'], 9.6, 0.9, 10.8, 5.75, 0.3, { parent: decor })
  slogan(k, 'dp-3', ['СТАРГОРОДСКИЙ ТРАМВАЙ'], 5.4, 0.8, 0, WALL_H + 0.6, 0.3, { parent: decor, serif: true })
  for (let i = 0; i < BAYS.length - 1; i++) pineSwag(k, [BAYS[i] + GATE.w / 2 + 0.2, WALL_H - 0.3, 0.3], [BAYS[i + 1] - GATE.w / 2 - 0.2, WALL_H - 0.3, 0.3], 0.5, { parent: decor })
  // ленточка в средних воротах (по ним выходит первый вагон) — целая и разрезанная
  const ribbon = k.group()
  const rm = k.mat(RED, { rough: 0.6, side: THREE.DoubleSide })
  const rgeo = new THREE.PlaneGeometry(GATE.w, 0.16, 16, 1)
  const rp = rgeo.attributes.position as THREE.BufferAttribute
  for (let i = 0; i < rp.count; i++) rp.setY(i, rp.getY(i) - Math.sin((rp.getX(i) / GATE.w + 0.5) * Math.PI) * 0.12)
  rgeo.computeVertexNormals()
  const rmesh = new THREE.Mesh(rgeo, rm)
  rmesh.position.set(0, 1.5, 0.45)
  ribbon.add(rmesh)
  bow(k, 0, 1.4, 0.48, 0.42, ribbon)
  k.root.add(ribbon)
  const ribbonCut = k.group()
  for (const s of [-1, 1]) {
    const g = new THREE.PlaneGeometry(0.12, 1.2)
    g.translate(0, -0.6, 0)
    const m = new THREE.Mesh(g, rm)
    m.position.set(s * (GATE.w / 2 - 0.05), 1.55, 0.45)
    m.rotation.z = s * 0.15
    ribbonCut.add(m)
  }
  return { walls, roofs, floor, trusses, decor, officeFront, lamps, ribbon, ribbonCut, washer }
}

// ───────────── постройка 1926 года ─────────────

function site(k: Kit): { g: THREE.Group; paper: THREE.Group; table: V3; ladder: V3[] } {
  const g = k.group()
  const wood = k.mat('#8a7050', { rough: 0.95 })
  const dark = k.mat('#5a4a36', { rough: 0.95 })
  // леса вдоль левой половины фасада
  for (let x = X0 - 0.2; x < 2; x += 2.4) {
    for (const z of [0.7, 1.9]) rod(k, [x, 0, z], [x, 7.6, z], 0.05, wood, g)
  }
  for (const y of [2.2, 4.4, 6.6]) {
    for (const z of [0.7, 1.9]) rod(k, [X0 - 0.2, y, z], [1.4, y, z], 0.04, wood, g)
    wbox(k, 19.6, 0.05, 1.3, k.tex(planks('#9a8058', { dir: 'h', n: 6, worn: 0.8, key: 'dp-scaf' }), [2, 1.3], { rough: 1 }), -8.4, y, 1.3, { parent: g })
  }
  // стропила над средним пролётом — Маховик лезет к ним по лестнице
  const ladder: V3[] = [
    [2.6, 0, 1.3],
    [2.6, WALL_H + 0.3, -0.2],
  ]
  for (const s of [-1, 1]) rod(k, [ladder[0][0] + s * 0.25, 0, 1.6], [ladder[1][0] + s * 0.25, WALL_H + 0.6, -0.1], 0.035, wood, g)
  for (let i = 1; i < 22; i++) {
    const t = i / 22
    const y = lerp(0, WALL_H + 0.6, t)
    const z = lerp(1.6, -0.1, t)
    rod(k, [ladder[0][0] - 0.25, y, z], [ladder[0][0] + 0.25, y, z], 0.022, wood, g)
  }
  // мостки по верху стены — «Наверху — он»
  k.box(4, 0.08, 0.9, wood, 0, WALL_H + 0.02, -0.3, { parent: g })
  // штабеля шпал и рельсы у ворот, бочки с цементом, будка прорабской
  const sleeper = k.mat('#4c3e2e', { rough: 1 })
  for (const [sx, sz] of [[10.5, 5.5], [13.5, 6.5], [16.5, 4.8]] as const) {
    for (let i = 0; i < 6; i++) for (let j = 0; j < 5; j++) k.box(2.4, 0.18, 0.22, sleeper, sx, i * 0.19, sz - 0.6 + j * 0.3 + (i % 2) * 0.1, { parent: g, ry: i % 2 ? 90 : 0 })
  }
  const railM = k.mat('#6a665e', { rough: 0.35, metal: 0.75 })
  for (let i = 0; i < 6; i++) k.box(10, 0.12, 0.08, railM, 6, 0.06 + (i % 3) * 0.12, 9 + Math.floor(i / 3) * 0.3 + (i % 3) * 0.1, { parent: g })
  for (const [bx, bz] of [[-7.5, 5], [-6.7, 5.5], [-7.2, 6.2]] as const) k.cyl(0.32, 0.32, 0.9, k.mat('#8a8478', { rough: 0.9 }), bx, 0, bz, { parent: g, seg: 12 })
  // прорабская будка со столом — газета
  const hut = k.group(-12.5, 0, 6.5, { parent: g })
  wbox(k, 3.2, 2.5, 2.4, k.tex(planks('#7a6446', { dir: 'v', n: 10, worn: 1, key: 'dp-hut' }), [2, 2.5], { rough: 1 }), 0, 0, -1.6, { parent: hut })
  k.box(3.6, 0.1, 2.9, dark, 0, 2.5, -1.6, { parent: hut, rx: 6 })
  const table: V3 = [-11.2, 0, 7.4]
  k.box(1.4, 0.06, 0.8, wood, table[0], 0.78, table[2], { parent: g })
  for (const [lx, lz] of [[-0.62, -0.34], [0.62, -0.34], [-0.62, 0.34], [0.62, 0.34]] as const) k.box(0.06, 0.78, 0.06, dark, table[0] + lx, 0, table[2] + lz, { parent: g })
  k.bake(g)
  // газета на столе (большая, чтобы читалась)
  const paper = k.group(table[0], 0.86, table[2] - 0.05)
  k.plane(0.58, 0.78, k.mat('#ffffff', { map: newspaperTex(), rough: 0.9, side: THREE.DoubleSide }), 0, 0.005, 0, { parent: paper, rx: -90 })
  return { g, paper, table, ladder }
}

// ───────────── трибуна, оцепление, оркестр ─────────────

function tribune(k: Kit): { g: THREE.Group; mic: V3; top: number } {
  const g = k.group(TRIB.x, 0, TRIB.z)
  const wood = k.mat('#7a6446', { rough: 0.9 })
  const cloth = k.mat(RED, { rough: 0.85 })
  const { w, d, h } = TRIB
  // помост на стойках, обтянутый кумачом
  for (const [lx, lz] of [[-w / 2 + 0.1, -d / 2 + 0.1], [w / 2 - 0.1, -d / 2 + 0.1], [-w / 2 + 0.1, d / 2 - 0.1], [w / 2 - 0.1, d / 2 - 0.1]] as const) k.box(0.12, h, 0.12, wood, lx, 0, lz, { parent: g })
  k.box(w, 0.08, d, wood, 0, h, 0, { parent: g })
  k.box(w + 0.04, h - 0.1, 0.03, cloth, 0, 0.05, d / 2 + 0.02, { parent: g })
  for (const s of [-1, 1]) k.box(0.03, h - 0.1, d, cloth, s * (w / 2 + 0.02), 0.05, 0, { parent: g })
  // перила, тоже в кумаче, с хвойной гирляндой
  k.box(w, 0.06, 0.06, wood, 0, h + 1.0, d / 2 - 0.05, { parent: g })
  for (const s of [-1, 1]) k.box(0.06, 1.0, d, wood, s * (w / 2 - 0.03), h, 0, { parent: g })
  k.box(w, 0.9, 0.025, cloth, 0, h + 0.08, d / 2 - 0.03, { parent: g })
  pineSwag(k, [-w / 2, h + 1.0, d / 2 + 0.02], [w / 2, h + 1.0, d / 2 + 0.02], 0.25, { parent: g, r: 0.06 })
  // лесенка сбоку
  for (let i = 0; i < 7; i++) k.box(0.9, 0.05, 0.28, wood, -w / 2 - 0.55, (i + 1) * (h / 7.5), -0.4 + i * 0.25 - 0.9, { parent: g })
  // «микрофон-усилитель»: стойка с круглым микрофоном и рупор громкоговорителя на шесте
  const iron = k.mat('#2a2826', { rough: 0.4, metal: 0.6 })
  const mic: V3 = [TRIB.x, h + 1.45, TRIB.z + d / 2 - 0.35]
  rod(k, [0, h, d / 2 - 0.35], [0, h + 1.38, d / 2 - 0.35], 0.012, iron, g)
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.012, 6, 18), iron)
  ring.position.set(0, h + 1.45, d / 2 - 0.35)
  g.add(ring)
  k.cyl(0.055, 0.055, 0.04, k.mat('#8a8478', { rough: 0.3, metal: 0.7 }), 0, h + 1.43, d / 2 - 0.35, { parent: g, rx: 90, seg: 14 })
  rod(k, [w / 2 + 0.3, 0, -0.6], [w / 2 + 0.3, 4.6, -0.6], 0.04, iron, g)
  k.lathe([[0.05, 0], [0.12, 0.25], [0.28, 0.55], [0.42, 0.62]], iron, w / 2 + 0.3, 4.3, -0.6, { parent: g, rx: 70 })
  k.bake(g)
  return { g, mic, top: h }
}

/** Оцепление: верёвка на столбиках по эллипсу; проход в сторону пути. */
function cordon(k: Kit): THREE.Group {
  const g = k.group()
  const post = k.mat('#5a4632', { rough: 0.9 })
  const pts: V3[] = []
  for (let i = 0; i <= 28; i++) {
    const t = 0.06 * Math.PI * 2 + (i / 28) * Math.PI * 2 * 0.82
    const [x, z] = ellipse(RING.x, RING.z, RING.rx, RING.rz, t)
    if (z < 2.6) continue
    pts.push([x, 0.9, z])
    k.cyl(0.04, 0.05, 0.95, post, x, 0, z, { parent: g, seg: 6 })
  }
  taper(k, pts, 0.015, k.mat('#cdbf9a', { rough: 0.9 }), { parent: g, seg: 90, sides: 5, cast: false })
  k.bake(g)
  return g
}

// ───────────── вагоны в зале и выход первого вагона ─────────────

interface Cars {
  hall: THREE.Group
  first: TramCar
  second: TramCar
  outside: THREE.Group
}

/** Путь первого вагона: из зала через средние ворота, мимо трибуны, по дуге — вправо, на Гусище. */
const EXIT = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0, -18.2), new THREE.Vector3(0, 0, -7.0), new THREE.Vector3(0, 0, 0), new THREE.Vector3(0.3, 0, 5.2), new THREE.Vector3(4.5, 0, 9.4), new THREE.Vector3(14, 0, 10.6), new THREE.Vector3(40, 0, 10.8), new THREE.Vector3(90, 0, 10.8)])

function cars(k: Kit): Cars {
  const hall = k.group()
  const nums: [number, number, number][] = [
    [7.2, -7.0, 703],
    [7.2, -18.2, 704],
    [-7.2, -7.0, 705],
    [-7.2, -18.2, 706],
    [14.4, -7.0, 707],
    [14.4, -18.2, 708],
    [-14.4, -7.0, 709],
    [-14.4, -18.2, 710],
  ]
  for (const [x, z, n] of nums) tramCar(k, n, { parent: hall, x, z, ry: -90, bow: false })
  // первый вагон — 701, в средних воротах; второй (с оркестром) выедет за ним
  const first = tramCar(k, 701, { x: 0, z: -7.0, ry: -90, route: true })
  const second = tramCar(k, 702, { x: 0, z: -18.2, ry: -90, bow: false })
  // пути: в зале и на площади перед депо
  const outside = k.group()
  for (const bx of BAYS) track(k, -ZB + 4, { parent: hall, x: bx, z: ZB / 2 + 2, ry: 90, sleepers: false })
  for (const bx of BAYS) track(k, 3.6, { parent: outside, x: bx, z: 1.8, ry: 90 })
  // выходной путь по дуге
  const rail = k.mat('#6a665e', { rough: 0.35, metal: 0.75 })
  const sl = k.mat('#4a3c2c', { rough: 1 })
  const pts = EXIT.getSpacedPoints(80).filter((p) => p.z > 0.2)
  for (const s of [-1, 1]) {
    const line: V3[] = pts.map((p, i) => {
      const nx = pts[Math.min(i + 1, pts.length - 1)].x - pts[Math.max(i - 1, 0)].x
      const nz = pts[Math.min(i + 1, pts.length - 1)].z - pts[Math.max(i - 1, 0)].z
      const l = Math.hypot(nx, nz) || 1
      return [p.x - (nz / l) * s * TRAM.gauge, 0.06, p.z + (nx / l) * s * TRAM.gauge]
    })
    taper(k, line, 0.04, rail, { parent: outside, seg: 160, sides: 5, cast: false })
  }
  for (let i = 0; i < pts.length; i += 2) {
    const p = pts[i]
    const q = pts[Math.min(i + 1, pts.length - 1)]
    const a = Math.atan2(q.x - p.x, q.z - p.z)
    k.box(0.22, 0.05, 2.3, sl, p.x, -0.01, p.z, { parent: outside, ry: a / D2R + 90, cast: false })
  }
  k.bake(outside)
  return { hall, first, second, outside }
}

// ───────────── люди ─────────────

const STAND: Pose = { legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], sit: false, lean: 0, twist: 0, bow: 0 }
const UP: [number, number, number, number] = [150, 14, 26, 0]
const CHEER: [number, number, number, number] = [160, 22, 8, 0]
const DIG_A: [number, number, number, number] = [70, -8, 40, -20]
const DIG_B: [number, number, number, number] = [20, -4, 20, -10]
const POINT: [number, number, number, number] = [86, 10, 6, 0]
const READ: [number, number, number, number] = [48, -16, 70, -36]
const EARS: [number, number, number, number] = [72, -30, 150, -40]
const WRITE: [number, number, number, number] = [52, -20, 84, -40]
const MIC: [number, number, number, number] = [56, -6, 62, -20]
const FIST: [number, number, number, number] = [118, 6, 70, 0]

/** Вид, который следует за героем: его ставят флаги. */
function follow(view: View3D, table: Record<string, View3D>, key: string): void {
  const v = table[key] ?? table['']
  if (!v) return
  view.at = [...v.at] as V3
  view.w = v.w
  view.h = v.h
  view.yaw = v.yaw ?? 0
  view.pitch = v.pitch ?? 4
}

interface World {
  pit: PitParts
  dep: DepotParts
  site: ReturnType<typeof site>
  trib: ReturnType<typeof tribune>
  cars: Cars
  fiat: { root: THREE.Group; wheels: THREE.Group[] }
  ford: { root: THREE.Group; wheels: THREE.Group[] }
  jup: { g: THREE.Group; set(on: boolean): void }[]
  cine: { g: THREE.Group; crank: THREE.Group }
}

const HORSE: BeastLook = { kind: 'horse', coat: '#5a4030', mane: '#1e1610' }

function people(k: Kit, W: World): void {
  let clock = 0
  k.anim((t) => (clock = t))
  let era = ''

  // ═════ Треухов ═════
  const tr = doll(k, TREUKHOV, 0, 0, STAND)
  const trCoat = doll(k, TREUKHOV_COAT, 0, 0, STAND)
  k.talker('treukhov', tr)
  k.talker('treukhov', trCoat)
  // «Он похлопывал по фундаменту палкой»
  const cane = k.group(0, -0.05, 0.02, { parent: trCoat.armR.c, rx: 20 })
  k.cyl(0.012, 0.014, 0.95, k.mat('#5a4430', { rough: 0.8 }), 0, -0.85, 0, { parent: cane, seg: 6, cast: false })
  tr.root.visible = trCoat.root.visible = false
  const trCue = new Cue()
  let trSt = ''
  const TRV: Record<string, View3D> = {
    run: { at: [0, 0.2, -3.5], w: 14, h: 6, pitch: 20 },
    scold: { at: [-3.4, 0.7, -1.4], w: 5, h: 3, pitch: 12 },
    pit: { at: [0, -0.7, -6.0], w: 6.5, h: 3.6, pitch: 34 },
    ears: { at: [4.6, 1.0, 3.4], w: 6.4, h: 3.4, pitch: 8 },
    site: { at: [-9.6, 1.1, 6.5], w: 4.6, h: 2.8, pitch: 6 },
    reject: { at: [12.5, 1.0, 6.2], w: 5.6, h: 3.2, pitch: 8 },
    quarrel: { at: [-3.4, 1.1, 9.4], w: 4.6, h: 2.8, pitch: 6 },
    paper: { at: [-11.4, 1.15, 7.9], w: 2.6, h: 1.8, pitch: 10 },
    top: { at: [1.2, 6.2, 0], w: 4.4, h: 3.6, pitch: 6 },
    wash: { at: [OFF.x0 + 1.8, 1.2, -3.2], w: 3.6, h: 2.4, pitch: 6 },
    tribune: { at: [TRIB.x, TRIB.h + 1.0, TRIB.z + 0.5], w: 2.4, h: 1.7, pitch: 4 },
    gate: { at: [-0.6, 1.2, 3.2], w: 4.6, h: 2.8, pitch: 4 },
    drive: { at: [0, 1.8, 2], w: 6, h: 4, pitch: 6 },
    orders: { at: [-2.6, 1.15, 3.8], w: 3.6, h: 2.2, pitch: 4 },
    shy: { at: [-3.0, 1.1, 5.2], w: 4.4, h: 2.6, pitch: 4 },
    pose: { at: [-2.6, 1.25, 6.0], w: 3.0, h: 2.0, pitch: 3 },
    smoke: { at: [-7.3, 1.15, 7.6], w: 3.4, h: 2.2, pitch: 4 },
    '': { at: [0, 2, 4], w: 10, h: 6 },
  }
  const trPos = (st: string): [number, number, number] | null => {
    switch (st) {
      case 'run':
        return [-5.5, -1.4, 90]
      case 'scold':
        return [-3.2, -1.4, -60]
      case 'pit':
        return [-2.4, -6.0, 90]
      case 'ears':
        return [-1, -1, 160]
      case 'site':
        return [-10.2, 6.9, 40]
      case 'reject':
        return [12.0, 7.6, -150]
      case 'quarrel':
        return [-2.6, 9.5, -80]
      case 'paper':
        return [-11.3, 8.25, 180]
      case 'top':
        return [0.8, -0.3, 20]
      case 'wash':
        return [OFF.x0 + 1.3, -4.05, 180]
      case 'tribune':
        return [TRIB.x, TRIB.z + 0.55, 0]
      case 'gate':
        return [-1.4, 3.4, 30]
      case 'orders':
        return [-2.4, 3.6, 60]
      case 'shy':
        return [-2.0, 3.8, -40]
      case 'pose':
        return [-2.8, 6.0, 30]
      case 'smoke':
        return [-7.6, 7.6, -70]
    }
    return null
  }
  const applyTr = (f: Flags) => {
    const st = f.tr ?? ''
    follow(def.views.treukhov, TRV, st)
    const coat = st === 'pit' || st === 'ears'
    cane.visible = st === 'pit'
    const d = coat ? trCoat : tr
    ;(coat ? tr : trCoat).root.visible = false
    const pos = trPos(st)
    const tossed = f.toss === 'tr'
    d.root.visible = !!pos && !tossed
    if (st === trSt) return
    trSt = st
    const id = trCue.next()
    if (!pos) return
    const [x, z, turn] = pos
    d.place(x, z, turn).set({ ...STAND, armL: ARMS.down, armR: ARMS.down, head: [0, 0, 0] })
    d.root.position.y = st === 'pit' ? -PIT.d : st === 'top' ? WALL_H + 0.06 : st === 'tribune' ? TRIB.h + 0.08 : 0
    switch (st) {
      case 'run': {
        // бегает среди работающих
        const loop = async (i: number): Promise<void> => {
          if (!trCue.live(id)) return
          const pts: [number, number][] = [
            [5.5, -1.4],
            [6.5, -0.6],
            [-5.5, -1.3],
            [-6.5, -0.5],
          ]
          const [tx, tz] = pts[i % 4]
          await d.walkTo(tx, tz, 2.0)
          return loop(i + 1)
        }
        void loop(0)
        break
      }
      case 'scold':
        d.set({ bow: 8, armR: POINT, armL: ARMS.down, head: [-10, 0, 0] })
        break
      case 'pit': {
        // «долго расхаживал в обложенной кирпичом яме»
        d.set({ bow: 10, head: [0, 14, 0], armL: ARMS.back, armR: [24, 8, 10, 0] })
        const loop = async (i: number): Promise<void> => {
          if (!trCue.live(id)) return
          const [tx, tz] = i % 2 ? [2.4, -6.0] : [-2.4, -6.0]
          await d.pose({ turn: i % 2 ? 90 : -90 }, 0.6)
          if (!trCue.live(id)) return
          await d.walkTo(tx, tz, 0.5)
          if (!trCue.live(id)) return
          await d.wait(1.2)
          return loop(i + 1)
        }
        void loop(1)
        break
      }
      case 'ears':
        d.set({ armL: EARS, armR: EARS, bow: 12 })
        void d.walkTo(6.4, 4.6, 2.0)
        break
      case 'site':
        d.set({ armL: READ, armR: [40, 6, 20, 0], head: [-14, 6, 0] })
        break
      case 'reject':
        d.set({ armR: [60, -8, 10, 0], armL: ARMS.back, head: [0, 10, 0], bow: 6 })
        break
      case 'quarrel':
        d.set({ armR: FIST, armL: [40, 10, 30, 0], bow: 4 })
        break
      case 'paper':
        d.set({ armL: READ, armR: READ, head: [0, 26, 0], bow: 18 })
        break
      case 'top':
        d.set({ armL: ARMS.back, armR: ARMS.back, head: [0, -6, 0] })
        break
      case 'wash':
        d.set({ bow: 34, armL: [62, -14, 70, -30], armR: [62, -14, 70, -30], head: [0, 24, 0] })
        break
      case 'tribune':
        d.set({ armL: [20, 4, 20, 0], armR: [34, -4, 40, -10], head: [0, 6, 0], bow: 3 })
        break
      case 'gate':
        d.set({ armR: [50, 0, 20, 0] })
        break
      case 'orders':
        d.set({ armR: POINT, head: [20, 0, 0] })
        break
      case 'shy':
        d.set({ armL: ARMS.front, armR: ARMS.front, bow: 6, head: [0, 10, 0] })
        void d.walkTo(-3.2, 5.9, 0.6)
        break
      case 'pose':
        d.set({ armL: ARMS.down, armR: ARMS.chest, head: [10, -4, 0] })
        break
      case 'smoke':
        d.set({ armR: [64, -20, 140, -40], armL: ARMS.down, head: [0, 6, 0] })
        break
    }
  }
  k.anim((t) => {
    if (!tr.root.visible && !trCoat.root.visible) return
    const d = tr.root.visible ? tr : trCoat
    if (trSt === 'scold') {
      d.v.armR0 = 86 + Math.sin(t * 5) * 14
      if (Math.sin(t * 2.4) > 0.3) d.say(0.4)
    } else if (trSt === 'paper') {
      // дрожит газета
      d.v.armL0 = READ[0] + Math.sin(t * 23) * 0.8
      d.v.armR0 = READ[0] + Math.sin(t * 21 + 1) * 0.8
    } else if (trSt === 'quarrel') {
      d.v.armR0 = FIST[0] + Math.sin(t * 4) * 18
      if (Math.sin(t * 2.1) > 0.2) d.say(0.5)
    } else if (trSt === 'wash') {
      const s = Math.sin(t * 4.5)
      d.v.armL0 = d.v.armR0 = 62 + s * 22
      d.v.armL2 = d.v.armR2 = 70 + s * 40
    } else if (trSt === 'tribune') {
      d.v.armR0 = 34 + Math.sin(t * 1.3) * 10
      d.v.headY = Math.sin(t * 0.5) * 14
    } else if (trSt === 'pose') {
      d.v.headY = 10 + Math.sin(t * 0.7) * 4
    }
  })

  // ═════ Гаврилин ═════
  const gav = doll(k, GAVRILIN, 0, 0, STAND)
  const gavC = doll(k, GAVRILIN_CONDUCTOR, 0, 0, STAND)
  k.talker('gavrilin', gav)
  k.talker('gavrilin', gavC)
  gav.root.visible = gavC.root.visible = false
  let gavSt = ''
  const gavCue = new Cue()
  const GAV: Record<string, View3D> = {
    fiat: { at: [-4.2, 1.2, 9.8], w: 6.4, h: 3.6, pitch: 6 },
    quarrel: { at: [-3.4, 1.1, 9.4], w: 4.6, h: 2.8, pitch: 6 },
    tribune: { at: [TRIB.x, TRIB.h + 1.0, TRIB.z + 0.5], w: 2.4, h: 1.7, pitch: 4 },
    come: { at: [-6.4, 1.2, 7.8], w: 5, h: 3, pitch: 4 },
    film: { at: [-4.0, 1.15, 7.2], w: 3.0, h: 2.0, pitch: 4 },
    friend: { at: [-7.8, 1.15, 7.7], w: 3.4, h: 2.2, pitch: 4 },
    '': { at: [TRIB.x, TRIB.h + 1.0, TRIB.z + 0.5], w: 2.6, h: 1.8, pitch: 4 },
  }
  const applyGav = (f: Flags) => {
    let st = f.gav ?? ''
    if (!st && (f.speaker === 'gav' || f.tribune === 'full' || f.speaker === 'maslo' || f.speaker === 'tr')) st = f.speaker === 'gav' ? 'tribune' : 'presidium'
    if (f.toss === 'gav') st = 'tossed'
    follow(def.views.gavrilin, GAV, st === 'presidium' ? 'tribune' : st)
    const night = f.tram === 'back' || f.film !== undefined || st === 'friend' || st === 'come'
    const d = night ? gavC : gav
    ;(night ? gav : gavC).root.visible = false
    d.root.visible = st !== '' && st !== 'tossed'
    if (st === gavSt) return
    gavSt = st
    const id = gavCue.next()
    d.root.position.y = 0
    switch (st) {
      case 'fiat':
        // ночью — сидит в «фиате» за рулём, днём — стоит у машины
        if (night) d.place(-9.2, 8.8, 105).set({ sit: true, seat: 0.62, armL: [56, -10, 40, -20], armR: [56, -10, 40, -20], head: [-20, 0, 0] })
        else d.place(-3.4, 9.6, -60).set({ ...STAND, armL: ARMS.down, armR: [30, 10, 30, 0] })
        break
      case 'quarrel':
        d.place(-4.2, 9.3, 80).set({ ...STAND, armR: [70, -10, 50, -20], armL: ARMS.back, head: [0, -4, 0] })
        break
      case 'tribune':
        d.place(TRIB.x, TRIB.z + 0.5, 0).set({ ...STAND, armL: [20, 4, 20, 0], armR: MIC })
        d.root.position.y = TRIB.h + 0.08
        break
      case 'presidium':
        d.place(TRIB.x + 0.8, TRIB.z - 0.2, -10).set({ ...STAND, armL: ARMS.front, armR: ARMS.front })
        d.root.position.y = TRIB.h + 0.08
        break
      case 'come':
        d.place(-8.6, 8.6, 120).set({ ...STAND })
        void d.walkTo(-4.2, 7.2, 0.55).then(() => {
          if (gavCue.live(id)) void d.pose({ turn: 70 }, 0.5)
        })
        break
      case 'film':
        d.place(-3.9, 7.0, -40).set({ ...STAND, armL: ARMS.back, armR: ARMS.back, head: [0, -8, 0], bow: -4 })
        break
      case 'friend':
        d.place(-8.3, 7.8, 70).set({ ...STAND, armR: [40, -10, 30, 0] })
        break
    }
  }
  k.anim((t) => {
    if (gavSt === 'tribune' && gav.root.visible) {
      gav.v.armL0 = 20 + Math.max(0, Math.sin(t * 1.7)) * 70
      gav.v.headY = Math.sin(t * 0.6) * 20
      if (Math.sin(t * 2.3) > -0.2) gav.say(0.4)
    } else if (gavSt === 'film' && gavC.root.visible) {
      // «с ненавистью засопел»: грудь ходуном
      gavC.v.bow = -4 + Math.sin(t * 3.2) * 3
      gavC.v.headX = -8 + Math.sin(t * 3.2) * 2
    }
  })

  // ═════ президиум, Маслоцентр, председатель ═════
  const pres = [doll(k, CHAIRMAN, TRIB.x - 0.85, TRIB.z - 0.3, { ...STAND, armL: ARMS.front, armR: ARMS.front }), doll(k, MOSIN, TRIB.x - 0.2, TRIB.z - 0.55, { ...STAND, armL: ARMS.back, armR: ARMS.back })]
  const maslo = doll(k, MASLO, TRIB.x + 0.3, TRIB.z - 0.5, { ...STAND, armL: ARMS.front, armR: ARMS.front })
  for (const d of [...pres, maslo]) {
    d.root.position.y = TRIB.h + 0.08
    d.root.visible = false
  }
  // председатель губисполкома с ножницами у ленточки (ночью)
  const chairGate = doll(k, CHAIRMAN, 1.3, 1.1, { ...STAND, turn: -70, armR: [70, 6, 20, 0], armL: [50, -10, 30, 0] })
  chairGate.root.visible = false
  const scissors = k.group(0, -0.06, 0.04, { parent: chairGate.armR.c })
  for (const s of [-1, 1]) k.box(0.012, 0.16, 0.004, k.mat('#c8ccd0', { metal: 0.8, rough: 0.3 }), s * 0.01, -0.08, 0, { parent: scissors, rz: s * 10, cast: false })
  let mosinTossed = false
  k.anim((t) => {
    if (maslo.root.visible && maslo.root.position.z > TRIB.z) {
      maslo.v.armR0 = 100 + Math.sin(t * 2.2) * 50
      maslo.v.armR1 = 10
      if (Math.sin(t * 3.1) > -0.3) maslo.say(0.4)
    }
  })

  // ═════ оркестр ═════
  const bandLooks = [WORKER, WORKER_B, WORKER, WORKER_B, WORKER, WORKER_B]
  const band = bandLooks.map((look, i) => {
    const x = -5.6 + (i % 3) * 0.95
    const z = 3.2 + Math.floor(i / 3) * 0.95
    const d = doll(k, look, x, z, { ...STAND, turn: 20, armL: [60, -18, 90, -30], armR: [60, -18, 90, -30] })
    if (i === 2) helicon(k, d.torso, look.h / 1.75)
    else trumpet(k, d.armR.c, look.h / 1.75)
    return d
  })
  const groundDrum = drum(k, 0.36, 0.34, { x: -2.5, y: 0.36, z: 3.5, rx: 90, rz: 12 })
  stick(k, band[5].armR.c)
  const bandOn = k.group()
  bandOn.add(groundDrum)
  let playing = false

  // ═════ Маховик и московский корреспондент ═════
  const mx = doll(k, MAKHOVIK, 0, 0, STAND)
  const korr = doll(k, KORR, 0, 0, STAND)
  reflexCamera(k, korr.torso, KORR.h / 1.75)
  notebook(k, mx.armL.c, MAKHOVIK.h / 1.75)
  const korrBook = notebook(k, korr.armL.c, KORR.h / 1.75)
  mx.root.visible = korr.root.visible = false
  let mxSt = ''
  let korrSt = ''
  const mxCue = new Cue()
  const applyPress = (f: Flags) => {
    const ms = f.mx ?? ''
    const ks = f.korr ?? ''
    mx.root.visible = ms !== ''
    korr.root.visible = ks !== ''
    korrBook.visible = ks === 'press'
    if (ms !== mxSt) {
      mxSt = ms
      const id = mxCue.next()
      mx.root.position.y = 0
      if (ms === 'site') mx.place(-8.8, 7.6, -120).set({ ...STAND, armL: WRITE, armR: WRITE, head: [0, 18, 0] })
      else if (ms === 'climb') {
        mx.place(2.6, 1.5, 180).set({ ...STAND, armL: [150, 10, 30, 0], armR: [120, -10, 40, 0], head: [0, -20, 0] })
        let p = 0
        const climb = () => {
          if (!mxCue.live(id)) return
          p = Math.min(1, p + 0.004)
          const y = lerp(0, WALL_H - 1.6, p)
          const z = lerp(1.6, 0.25, p)
          mx.root.position.set(2.6, y, z)
          if (p < 1) void mx.wait(1 / 30).then(climb)
        }
        climb()
      } else if (ms === 'top') {
        mx.place(1.9, -0.25, -80).set({ ...STAND, armL: WRITE, armR: [60, -10, 10, 0] })
        mx.root.position.y = WALL_H + 0.06
      } else if (ms === 'press') mx.place(1.0, 3.2, 30).set({ ...STAND, armL: WRITE, armR: WRITE, head: [0, 20, 0] })
    }
    if (ks !== korrSt) {
      korrSt = ks
      if (ks === 'hall') {
        korr.place(-11.5, -12.6, 90).set({ ...STAND, armL: ARMS.down, armR: ARMS.down, head: [0, 22, 0] })
        void korr.walkTo(-3.2, -12.6, 0.42).then(() => {
          if (korrSt === 'hall') void korr.pose({ turn: 40, head: [-30, 10, 0] }, 1.2)
        })
      } else if (ks === 'press') korr.place(1.75, 3.5, 10).set({ ...STAND, armL: WRITE, armR: WRITE, head: [0, 20, 0] })
    }
  }
  k.anim((t) => {
    if (mxSt === 'press' || mxSt === 'site' || mxSt === 'top') {
      mx.v.armR2 = WRITE[2] + Math.sin(t * 9) * 8
      if (mxSt === 'press' && Math.sin(t * 1.9) > 0.5) mx.say(0.6)
    }
    if (korrSt === 'press') korr.v.armR2 = WRITE[2] + Math.sin(t * 8 + 1) * 8
    if (korrSt === 'hall') korr.v.headX = 22 + Math.sin(t * 0.8) * 6
  })

  // ═════ толпа: куклы впереди, слитые фигурки — дальше ═════
  const crowdLooks = [TOWNSMAN, TOWNSWOMAN, CITIZEN, CITIZENESS, WORKER, GIRL, WORKER_B, TOWNSMAN, GIRL, CITIZEN, TOWNSWOMAN, WORKER]
  const crowdSpots: [number, number, number][] = [
    [-7.6, 12.6, 160],
    [-6.4, 13.2, 175],
    [-4.8, 12.9, 185],
    [-3.2, 13.4, 170],
    [-1.4, 12.7, 190],
    [0.6, 13.3, 180],
    [2.4, 12.6, 175],
    [4.4, 13.1, 185],
    [6.2, 12.4, 200],
    [8.6, 12.8, 195],
    [11.6, 12.1, 210],
    [-9.6, 10.6, 120],
  ]
  const crowd = crowdSpots.map(([x, z, turn], i) => doll(k, crowdLooks[i], x, z, { ...STAND, turn, armL: ARMS.down, armR: i % 3 === 0 ? [62, -22, 132, -44] : ARMS.down }))
  const massSpots: [number, number, number?][] = []
  for (let row = 0; row < 4; row++) {
    for (let i = 0; i < 22; i++) {
      const x = -13 + i * 1.25 + (row % 2) * 0.6 + Math.sin(i * 3.1 + row) * 0.25
      massSpots.push([x, 14.4 + row * 1.15 + Math.sin(i * 1.7) * 0.2])
    }
  }
  for (let i = 0; i < 14; i++) massSpots.push([-15 - (i % 4) * 1.1, 3 + Math.floor(i / 4) * 1.6])
  for (let i = 0; i < 12; i++) massSpots.push([13.5 + (i % 4) * 1.1, 4 + Math.floor(i / 4) * 1.5])
  const mass = crowdMass(k, massSpots, { coats: ['#4a4a46', '#5a5448', '#6a6458', '#3e3a36', '#7a7268', '#e2dccb', '#4c4c46'], arms: 7, flags: 1 })
  // трамвайщики в оцеплении
  const cord = [WORKER, WORKER_B, WORKER].map((look, i) => {
    const [x, z] = ellipse(RING.x, RING.z, RING.rx + 0.5, RING.rz + 0.5, 0.25 + i * 0.95)
    return doll(k, look, x, z, { ...STAND, turn: turnTo(x, z, RING.x, RING.z), armL: ARMS.back, armR: ARMS.back })
  })

  // ═════ концессионеры и Полесов ═════
  const ostap = doll(k, OSTAP_DANDY, 9.4, 11.2, { ...STAND, turn: 200 })
  const ipp = doll(k, IPPOLIT_BALD_COAT, 10.4, 11.4, { ...STAND, turn: 205 })
  const pol = doll(k, POLESOV, 0, 0, STAND)
  k.talker('ostap', ostap)
  k.talker('ipp', ipp)
  k.talker('polesov', pol)
  let ostapSt = ''
  let ippSt = ''
  let polSt = ''
  const conCue = new Cue()

  // ═════ качают ═════
  const TOSS: V3 = [-4.8, 0, 7.6]
  const tossers = [WORKER, WORKER_B, CITIZEN, WORKER, WORKER_B].map((look, i) => {
    const a = (i / 5) * Math.PI * 2 + 0.4
    const x = TOSS[0] + Math.cos(a) * 0.95
    const z = TOSS[2] + Math.sin(a) * 0.62
    return doll(k, look, x, z, { ...STAND, turn: turnTo(x, z, TOSS[0], TOSS[2]), armL: UP, armR: UP })
  })
  const flyer = k.group(TOSS[0], 0, TOSS[2])
  const flyers: Record<string, Doll> = {
    tr: doll(k, TREUKHOV, 0, 0, { ...STAND, armL: CHEER, armR: CHEER }, { parent: flyer }),
    gav: doll(k, GAVRILIN_CONDUCTOR, 0, 0, { ...STAND, armL: [90, 40, 10, 0], armR: [90, 40, 10, 0] }, { parent: flyer }),
    mosin: doll(k, MOSIN, 0, 0, { ...STAND, armL: CHEER, armR: CHEER }, { parent: flyer }),
    polesov: doll(k, POLESOV, 0, 0, { ...STAND, armL: ARMS.crossed, armR: ARMS.crossedB }, { parent: flyer }),
  }
  let tossKey = ''
  let tossT0 = 0

  // ═════ конный милиционер и мороженщик ═════
  const horse = beast(k, HORSE, RING.x, RING.z)
  const rider = doll(k, MILITIA, 0.05, 0, { turn: -90, armL: [40, -10, 40, -10], armR: [40, -10, 40, -10] }, { parent: horse.root })
  rider.root.position.y = 0.72
  // основание куколки уходит в седло, а не сквозь коня
  const base = rider.pelvis.children[0]
  if (base) base.scale.set(1.05, 0.34, 1.05)
  const seller = doll(k, ICECREAM, RING.x, RING.z, { ...STAND, armL: [40, -12, 50, -20], armR: [40, -12, 50, -20] })
  const box = k.group(0, 0.95, 0.32, { parent: seller.root })
  k.box(0.5, 0.36, 0.34, k.mat('#e8e2d2', { rough: 0.7 }), 0, 0, 0, { parent: box })
  k.box(0.52, 0.04, 0.36, k.mat('#2a4a6a', { rough: 0.5 }), 0, 0.36, 0, { parent: box })
  horse.root.visible = seller.root.visible = false
  let chase = false
  let chaseT0 = 0

  // ═════ дети на ледяных горках, рабочие 1920 года, каменщики, рабочие постройки ═════
  const kids = [KID_SMALL, KID_TALL, KID_GIRL].map((look, i) => doll(k, look, -6.5 + i * 5.5, PIT.z1 - 0.6, { ...STAND, turn: 180, armL: [40, 30, 20, 0], armR: [40, 30, 20, 0] }))
  for (const d of kids) d.root.visible = false
  const diggers = [WORKER, WORKER_B, WORKER, WORKER_B, WORKER, WORKER_B].map((look, i) => {
    const x = -8 + (i % 3) * 6.5 + (i > 2 ? 2 : 0)
    const z = i > 2 ? -11.8 : -6.4
    const d = doll(k, look, x, z, { ...STAND, turn: i * 50, armL: DIG_A, armR: DIG_A, bow: 20 })
    d.root.position.y = -PIT.d
    const sh = k.group(0, -0.06, 0.03, { parent: d.armR.c, rx: 60 })
    k.cyl(0.02, 0.02, 1.1, k.mat('#7a6446', { rough: 0.9 }), 0, -0.4, 0, { parent: sh, seg: 5, cast: false })
    k.box(0.2, 0.26, 0.03, k.mat('#4a4642', { rough: 0.5, metal: 0.5 }), 0, -0.6, 0, { parent: sh, cast: false })
    return d
  })
  // оркестрик субботника и красный флаг на отвале
  const subBand = [WORKER_B, WORKER].map((look, i) => {
    const d = doll(k, look, -13.6 + i * 0.9, 3.2, { ...STAND, turn: 30, armL: [60, -18, 90, -30], armR: [60, -18, 90, -30] })
    if (i === 0) trumpet(k, d.armR.c, look.h / 1.75)
    else drum(k, 0.26, 0.3, { parent: d.torso, y: 0.12, z: 0.26, rx: 90 })
    return d
  })
  const subFlag = flag(k, -11.8, 0.9, 2.8, { h: 2.8, w: 1.3, fh: 0.85 })
  const foremen = [FOREMAN, FOREMAN].map((look, i) => {
    const d = doll(k, look, -4.6 + i * 1.1, -0.4, { ...STAND, turn: 150, armR: [30, 4, 20, 0] })
    // разноцветный шест: полосы красная и белая
    const pole = k.group(0, -0.04, 0.02, { parent: d.armR.c })
    for (let s = 0; s < 6; s++) k.cyl(0.02, 0.02, 0.4, k.mat(s % 2 ? '#f0eadc' : i ? '#2a4a8a' : RED, { rough: 0.7 }), 0, -1.2 + s * 0.4, 0, { parent: pole, seg: 6, cast: false })
    return d
  })
  const masons = [WORKER, WORKER_B, WORKER].map((look, i) => {
    const spots: [number, number, number][] = [
      [-3.0, -6.0, -90],
      [3.0, -11.5, 90],
      [-7.0, -3.4, 180],
    ]
    const [x, z, turn] = spots[i]
    const d = doll(k, look, x, z, { ...STAND, turn, bow: 30, armL: DIG_A, armR: DIG_B })
    d.root.position.y = -PIT.d
    return d
  })
  // лошадь при телеге с кирпичом
  const cartHorse = beast(k, HORSE, -5.4, 1.2)
  cartHorse.root.rotation.y = -0.14
  const builders = [WORKER, WORKER_B, WORKER, WORKER_B].map((look, i) => {
    const spots: [number, number, number, number][] = [
      [-14.5, 1.3, 2.25, 20],
      [-9.0, 1.3, 4.45, -20],
      [-4.2, 1.3, 2.25, 10],
      [11.2, 6.0, 0, -60],
    ]
    const [x, z, y, turn] = spots[i]
    const d = doll(k, look, x, z, { ...STAND, turn, armL: DIG_A, armR: DIG_B, bow: 14 })
    d.root.position.y = y
    return d
  })

  // ═════ кинохроника ═════
  const director = doll(k, DIRECTOR, 0, 0, STAND)
  const kolya = doll(k, KOLYA, 0, 0, STAND)
  const lyuda = doll(k, LYUDA, 0, 0, STAND)
  const lyuda2 = doll(k, { ...LYUDA, id: 'lyuda-b', hat: { type: 'cloche', color: '#6a5a50' }, outfit: { ...LYUDA.outfit, coat: '#8a7a6a' } }, 0, 0, STAND)
  k.talker('director', director)
  for (const d of [director, kolya, lyuda, lyuda2]) d.root.visible = false
  // «Второй мужчина тащил киноаппарат» — аппарат в охапке, пока не встал на треногу
  const carried = k.group(0, 0.02, 0.3, { parent: kolya.torso, ry: 90 })
  {
    const camM = k.mat('#2a241e', { rough: 0.5, metal: 0.2 })
    k.box(0.22, 0.3, 0.42, camM, 0, 0, 0, { parent: carried })
    for (const dz of [-0.08, 0.1]) k.cyl(0.12, 0.12, 0.05, camM, 0, 0.4, dz, { parent: carried, rz: 90, seg: 16 })
    k.cyl(0.05, 0.06, 0.16, k.mat('#141210', { rough: 0.3, metal: 0.5 }), 0, 0.15, 0.28, { parent: carried, rx: 90, seg: 12 })
  }
  let filmSt = ''
  const filmCue = new Cue()
  // «форд» встаёт у ворот кабиной к x ≈ −9,6, z ≈ 10,9: группа выходит на ближнюю к зрителю сторону
  // Реплика режиссёра наезжает на его вид, поэтому, пока он командует съёмкой, его вид — то, что
  // снимает Коля: «Вертящееся колесо! Крупно!», идущая Люда, строитель на фоне трамвая, «рамка».
  const DIR: Record<string, View3D> = {
    out: { at: [-9.3, 1.15, 12.4], w: 3.4, h: 2.2, pitch: 4 },
    rush: { at: [-7.0, 1.2, 8.4], w: 6.4, h: 3.4, pitch: 4 },
    lights: { at: [-5.8, 1.3, 7.2], w: 3.6, h: 2.2, pitch: 4 },
    wheel: { at: [-0.85, 0.3, 4.6], w: 1.5, h: 1.0, yaw: -90, pitch: 4 },
    walk: { at: [-4.6, 1.1, 5.4], w: 5.2, h: 2.7, pitch: 4 },
    shoot: { at: [-2.6, 1.25, 6.0], w: 3.0, h: 2.0, pitch: 3 },
    frame: { at: [-2.5, 1.3, 5.9], w: 3.0, h: 2.0, pitch: 3 },
    '': { at: [-5.6, 1.3, 7.0], w: 3.0, h: 2.0, pitch: 4 },
  }
  const KOL: Record<string, View3D> = {
    out: { at: [-11.8, 1.1, 12.0], w: 3.0, h: 2.0, pitch: 4 },
    '': { at: [-7.4, 1.3, 7.5], w: 3.0, h: 2.0, pitch: 4 },
  }

  // ═════ флаги → люди ═════
  k.flagHooks.push((f) => {
    era = f.era ?? ''
    applyTr(f)
    applyGav(f)
    applyPress(f)
    const day1927 = era === ''
    // президиум
    const full = f.tribune === 'full' && day1927 && f.tram === undefined
    for (const d of pres) d.root.visible = full && !(d === pres[1] && f.toss === 'mosin')
    maslo.root.visible = full
    maslo.place(TRIB.x + (f.speaker === 'maslo' ? 0 : 0.3), TRIB.z + (f.speaker === 'maslo' ? 0.65 : -0.5), f.speaker === 'maslo' ? 0 : -10)
    if (f.speaker !== 'maslo') maslo.set({ armR: ARMS.front, armL: ARMS.front })
    chairGate.root.visible = day1927 && f.ribbon !== undefined
    W.dep.ribbon.visible = f.ribbon === '1'
    W.dep.ribbonCut.visible = f.ribbon === 'cut'
    // оркестр
    const bandVis = day1927 && f.crowd === '1' && f.tram === undefined && f.film === undefined
    for (const d of band) d.root.visible = bandVis
    groundDrum.visible = bandVis
    playing = f.band === 'play'
    // толпа
    const crowdOn = day1927 && f.crowd === '1'
    for (const d of crowd) d.root.visible = crowdOn
    mass.visible = crowdOn
    for (const d of cord) d.root.visible = day1927 && f.crowd === '1' && f.tram === undefined
    // погоня за мороженщиком
    const ch = f.ice === '1'
    horse.root.visible = seller.root.visible = ch
    if (ch && !chase) chaseT0 = clock
    chase = ch
    // концессионеры
    const os = f.ostap ?? ''
    const is = f.ipp ?? ''
    ostap.root.visible = os !== ''
    ipp.root.visible = is !== ''
    if (os !== ostapSt || is !== ippSt) {
      const night = f.tram === 'back'
      const id = conCue.next()
      if (os !== ostapSt) {
        ostapSt = os
        if (os === 'crowd' || os === 'laugh') ostap.place(night ? -6.9 : 9.4, night ? 9.4 : 11.2, night ? 150 : 200).set({ ...STAND, armL: ARMS.down, armR: ARMS.down, head: [0, 0, 0] })
        if (os === 'leave') {
          ostap.place(-6.9, 9.4, 110)
          void ostap.walkTo(-14, 13, 0.9)
        }
      }
      if (is !== ippSt) {
        ippSt = is
        if (is === 'crowd') ipp.place(night ? -5.9 : 10.4, night ? 9.2 : 11.4, night ? 170 : 205).set({ ...STAND, armL: ARMS.down, armR: ARMS.down, head: [0, 0, 0] })
        if (is === 'hold') ipp.place(-4.2, 8.5, 200).set({ ...STAND, armR: [148, 4, 16, 0], armL: ARMS.down, head: [0, -24, 0] })
        if (is === 'leave') {
          ipp.place(-5.9, 9.2, 100)
          void ipp.walkTo(-13.2, 12.6, 0.9)
        }
      }
      void id
    }
    // Полесов (ночью, после тура)
    const ps = f.polesov ?? ''
    pol.root.visible = ps !== '' && f.toss !== 'polesov'
    if (ps !== polSt) {
      polSt = ps
      if (ps === 'aside') pol.place(-2.6, 9.0, -110).set({ ...STAND, armL: ARMS.down, armR: ARMS.down, head: [-10, 0, 0] })
      if (ps === 'follow') {
        pol.place(-2.6, 9.0, -110).set({ ...STAND, armL: ARMS.down, armR: ARMS.down })
        void pol.wait(1.2).then(() => pol.walkTo(-11.5, 12.5, 0.6))
      }
    }
    // качают
    const tk = f.toss ?? ''
    for (const [key, d] of Object.entries(flyers)) d.root.visible = key === tk
    for (const d of tossers) d.root.visible = tk !== ''
    if (tk !== tossKey) tossT0 = clock
    tossKey = tk
    mosinTossed = tk === 'mosin'
    // дети, землекопы, каменщики, строители
    for (const d of kids) d.root.visible = era === 'ice'
    for (const d of diggers) d.root.visible = era === '1920'
    for (const d of subBand) d.root.visible = era === '1920'
    subFlag.visible = era === '1920'
    for (const d of foremen) d.root.visible = era === '1920'
    for (const d of masons) d.root.visible = era === 'brick'
    cartHorse.root.visible = era === 'brick'
    for (const d of builders) d.root.visible = era === 'build'
    // кинохроника
    const fs = f.film ?? ''
    const crew = fs !== '' && fs !== 'gone'
    director.root.visible = kolya.root.visible = crew && fs !== ''
    lyuda.root.visible = lyuda2.root.visible = crew && fs !== 'out'
    // юпитера «поползли из грузовичка» вместе с ассистентами — у ворот они с «rush»
    for (const j of W.jup) {
      j.g.visible = crew && fs !== 'out'
      j.set(crew && fs !== 'out' && fs !== 'rush')
    }
    W.cine.g.visible = crew && fs !== 'out' && fs !== 'rush'
    carried.visible = fs === 'out' || fs === 'rush'
    W.ford.root.visible = f.ford === 'arrive'
    follow(def.views.director, DIR, fs)
    follow(def.views.kolya, KOL, fs)
    if (fs !== filmSt) {
      filmSt = fs
      const id = filmCue.next()
      const live = () => filmCue.live(id)
      // в депо — в обход капота «форда», не сквозь кузов
      const route = async (d: Doll, pts: [number, number][], v: number): Promise<void> => {
        for (const [x, z] of pts) {
          if (!live()) return
          await d.walkTo(x, z, v)
        }
      }
      switch (fs) {
        case 'out':
          // «Первым из машины ловко выпрыгнул мужчина…» — у дверцы кабины
          director.place(-9.7, 11.95, 35).set({ ...STAND, armL: ARMS.down, armR: [90, -10, 20, 0] })
          void director.wait(0.3).then(() => (live() ? director.walkTo(-9.2, 12.55, 1.2) : undefined))
          kolya.place(-12.0, 11.9, 60).set({ ...STAND, armL: [50, -20, 60, -30], armR: [50, -20, 60, -30], bow: 10 })
          lyuda.place(-12.9, 11.9, 60).set({ ...STAND })
          lyuda2.place(-13.3, 12.6, 60).set({ ...STAND })
          break
        case 'rush':
          void route(director, [[-7.3, 12.4], [-5.6, 6.8]], 1.6)
          void route(kolya, [[-7.5, 12.8], [-7.7, 7.5]], 1.4)
          lyuda.place(-12.9, 11.9)
          void route(lyuda, [[-7.2, 13.3], [-6.6, 9.8]], 1.3)
          lyuda2.place(-13.3, 12.6)
          void route(lyuda2, [[-7.6, 13.8], [-7.3, 10.2]], 1.2)
          break
        case 'lights':
        case 'wheel':
          director.place(-5.6, 6.8, 70).set({ ...STAND, armR: [120, -10, 10, 0], armL: [40, 10, 20, 0] })
          lyuda.place(-6.6, 9.8, 160).set({ ...STAND, armL: ARMS.front, armR: ARMS.front })
          lyuda2.place(-7.3, 10.2, 150).set({ ...STAND, armL: ARMS.front, armR: ARMS.front })
          break
        case 'walk': {
          // «Люда! Милочка! Пройдитесь!»
          director.place(-5.6, 6.8, 80).set({ ...STAND, armR: [100, -10, 20, 0], armL: ARMS.down })
          lyuda.place(-6.6, 5.0, 90).set({ ...STAND, armL: ARMS.down, armR: ARMS.down })
          const loop = async (i: number): Promise<void> => {
            if (!live()) return
            await lyuda.walkTo(i % 2 ? -6.6 : -2.6, 5.0, 0.7)
            if (!live()) return
            return loop(i + 1)
          }
          void loop(0)
          break
        }
        case 'shoot':
          director.place(-5.6, 6.8, 75).set({ ...STAND, armR: [90, -16, 60, -20] })
          lyuda.place(-6.6, 9.8, 150).set({ ...STAND, armL: ARMS.front, armR: ARMS.front })
          break
        case 'frame':
          // «Теперь вы говорите с первой пассажиркой трамвая… Люда! Войдите в рамку»
          lyuda.place(-2.1, 5.6, -70).set({ ...STAND, armL: ARMS.chest, armR: ARMS.down, head: [0, -4, 0] })
          director.place(-5.6, 6.8, 75).set({ ...STAND, armR: [130, -16, 20, 0] })
          break
        case 'gav':
          director.place(-5.6, 6.8, 60).set({ ...STAND, armR: [100, 10, 20, 0], armL: [80, -20, 30, 0] })
          lyuda.place(-3.3, 6.4, 60).set({ ...STAND, armL: ARMS.front, armR: [120, 10, 30, 0] })
          break
        case 'done':
          director.place(-5.6, 6.8, 90).set({ ...STAND, armR: ARMS.down, armL: ARMS.down })
          break
      }
      if (fs !== 'out' && fs !== 'rush') kolya.place(-7.7, 7.5, fs === 'gav' ? 120 : 105).set({ ...STAND, armL: [60, -10, 60, -20], armR: [50, -20, 80, -30], bow: 8 })
    }
  })

  // ═════ движения ═════
  k.anim((t) => {
    // землекопы копают, каменщики кладут
    if (era === '1920')
      diggers.forEach((d, i) => {
        const q = Math.sin(t * 2.4 + i * 1.3)
        for (let c = 0; c < 4; c++) d.v['armR' + c] = d.v['armL' + c] = lerp(DIG_B[c], DIG_A[c], 0.5 + 0.5 * q)
        d.v.bow = 18 + q * 12
      })
    if (era === 'brick' || era === 'build')
      [...masons, ...builders].forEach((d, i) => {
        const q = Math.sin(t * 1.6 + i)
        d.v.armR0 = 40 + q * 26
        d.v.bow = 20 + q * 8
      })
    // десятники ходят за инженером
    if (era === '1920' && trSt === 'run') {
      const p = tr.root.position
      foremen.forEach((d, i) => {
        const q = d.root.position
        const dx = p.x - Math.sign(tr.v.turn || 1) * (1.3 + i * 1.0) - q.x
        const dz = p.z + 0.5 + i * 0.6 - q.z
        const dist = Math.hypot(dx, dz)
        if (dist > 0.3) {
          q.x += (dx / dist) * Math.min(dist, 0.03)
          q.z += (dz / dist) * Math.min(dist, 0.03)
          d.v.turn = Math.atan2(dx, dz) / D2R
        }
      })
    }
    // дети съезжают с горок и бегут наверх
    if (era === 'ice')
      kids.forEach((d, i) => {
        const q = (t * 0.22 + i * 0.33) % 1
        const sx = i === 2 ? PIT.x1 - 0.6 : i === 0 ? -6.5 : 4.5
        if (i === 2) {
          const s = smooth(0, 0.35, q)
          d.root.position.set(lerp(PIT.x1 - 0.6, PIT.x1 - 3.8, s), lerp(0.35, -PIT.d, s), -9)
          d.v.turn = -90
        } else {
          const s = smooth(0, 0.35, q)
          d.root.position.set(sx, lerp(0.35, -PIT.d, s), lerp(PIT.z1 - 0.6, PIT.z1 - 3.8, s))
          d.v.turn = 180
        }
        d.v.seat = q < 0.36 ? 0.25 : 0
        d.v.armL0 = d.v.armR0 = q < 0.36 ? 90 : 30
      })
    // оркестр играет (или пробует силу лёгких)
    band.forEach((d, i) => {
      const amp = playing ? 1 : 0.35
      d.v.bow = -4 * amp + Math.sin(t * (playing ? 5 : 2) + i) * 2 * amp
      d.v.headX = -6 * amp + Math.sin(t * 3 + i * 0.7) * 3 * amp
      if (i === 5) d.v.armR0 = 60 + Math.max(0, Math.sin(t * 7)) * 30 * amp
    })
    // семечки
    crowd.forEach((d, i) => {
      if (i % 3 !== 0) return
      const q = (t * 0.5 + i * 0.37) % 1
      const up = smooth(0.0, 0.15, q) * (1 - smooth(0.3, 0.45, q))
      d.v.armR2 = lerp(90, 138, up)
      d.v.headX = -up * 6
    })
    // конный милиционер за мороженщиком
    if (chase) {
      const a = (t - chaseT0) * 0.55
      const [sx, sz] = ellipse(RING.x, RING.z, RING.rx * 0.62, RING.rz * 0.55, a)
      const [sx2, sz2] = ellipse(RING.x, RING.z, RING.rx * 0.62, RING.rz * 0.55, a + 0.05)
      seller.root.position.set(sx, 0, sz)
      seller.v.turn = Math.atan2(sx2 - sx, sz2 - sz) / D2R
      const b = a - 0.7
      const [hx, hz] = ellipse(RING.x, RING.z, RING.rx * 0.62, RING.rz * 0.55, b)
      const [hx2, hz2] = ellipse(RING.x, RING.z, RING.rx * 0.62, RING.rz * 0.55, b + 0.05)
      horse.root.position.set(hx, Math.abs(Math.sin(t * 9)) * 0.08, hz)
      horse.root.rotation.y = Math.atan2(hz2 - hz, -(hx2 - hx))
      horse.walk = 1.6
      // мороженщик бежит, переваливаясь, с ящиком
      seller.v.lean = Math.sin(t * 9) * 6
      seller.v.bow = 12
    }
    // качают: подбрасывают и ловят
    if (tossKey) {
      const d = flyers[tossKey]
      const heavy = tossKey === 'gav'
      const dt = t - tossT0
      const period = heavy ? 0.9 : 1.25
      const q = (dt % period) / period
      const hgt = heavy ? 0.45 : tossKey === 'polesov' ? 2.4 : 1.7
      const y = 1.25 + Math.sin(q * Math.PI) * hgt * (heavy && dt > 2.5 ? 0.2 : 1)
      flyer.position.y = y
      flyer.rotation.set(-1.25 + Math.sin(t * 1.7) * 0.15, 0, Math.sin(t * 1.3) * 0.2)
      if (tossKey === 'polesov') {
        // теперь — строго и серьёзно, глядя в звёздное небо
        flyer.rotation.x = -1.45
      } else if (tossKey === 'tr' || tossKey === 'mosin') {
        d.v.armL0 = d.v.armR0 = 120 + Math.sin(t * 6) * 30
      }
      const catchQ = 1 - Math.sin(q * Math.PI)
      tossers.forEach((p, i) => {
        p.v.armL0 = p.v.armR0 = lerp(110, 165, catchQ) + Math.sin(i) * 4
        p.v.bow = -6 * (1 - catchQ)
      })
      void mosinTossed
    }
    // Остап хохочет
    if (ostapSt === 'laugh') {
      ostap.v.headX = -18 + Math.sin(t * 9) * 6
      ostap.v.bow = -6 + Math.abs(Math.sin(t * 9)) * 8
      ostap.v.armL0 = ostap.v.armR0 = 30
      ostap.v.armL2 = ostap.v.armR2 = 90
      ostap.say(0.3)
    }
    // Ипполит Матвеевич держит Полесова за ногу и смеётся гадким смехом
    if (ippSt === 'hold') {
      ipp.v.headX = -26 + Math.sin(t * 8) * 4
      ipp.say(0.3)
    }
    // кинооператор крутит ручку
    if (filmSt !== '' && filmSt !== 'out' && filmSt !== 'rush' && filmSt !== 'gone' && filmSt !== 'done') {
      W.cine.crank.rotation.x = t * 9
      kolya.v.armR2 = 80 + Math.sin(t * 9) * 25
      if (Math.sin(t * 1.7) > 0) director.say(0.4)
      director.v.armR0 = 110 + Math.sin(t * 3.1) * 25
    }
  })
}

// ───────────── сцена ─────────────

const times: Record<string, TimePreset> = {
  // двадцатый год, субботник: серенький день
  grey: {
    sky: ['#8a929a', '#b4b8b4', '#d2cfc2'],
    sun: { dir: [-0.4, 0.75, 0.5], color: '#f0ece0', power: 1.6 },
    hemi: { sky: '#cdd2d4', ground: '#6a5e50', power: 1.35 },
    fog: { color: '#bcbcb4', density: 0.009 },
    exposure: 1.2,
    sat: 0.32,
    clouds: { color: '#e8e6e0', opacity: 0.6 },
    vignette: 0.42,
  },
  winter: {
    sky: ['#7d8a96', '#b8c0c6', '#dadcd8'],
    sun: { dir: [0.6, 0.35, 0.62], color: '#f2ecdf', power: 1.7 },
    hemi: { sky: '#d8e0e8', ground: '#9a9a96', power: 1.35 },
    fog: { color: '#cdd2d4', density: 0.011 },
    exposure: 1.15,
    sat: 0.26,
    disc: { pos: [120, 24, -220], r: 6, color: '#fff4e0', glow: 0.4 },
    clouds: { color: '#eef0f0', opacity: 0.5 },
    ink: '#14181c',
    paper: '#e9eae4',
    vignette: 0.42,
  },
  summer: {
    sky: ['#8fb0c4', '#c8d6d0', '#efe6c8'],
    sun: { dir: [-0.45, 0.82, 0.38], color: '#fff2d2', power: 3.6 },
    hemi: { sky: '#d8e4e4', ground: '#7a6a50', power: 1.2 },
    fog: { color: '#dcd8c4', density: 0.007 },
    exposure: 1.25,
    sat: 0.5,
    disc: { pos: [-80, 90, -220], r: 8, color: '#fff7de', glow: 0.6 },
    clouds: { color: '#fffaf0', opacity: 0.45 },
    vignette: 0.32,
  },
  // Первое мая, день
  day: {
    sky: ['#94adbf', '#cdd6cf', '#ede4c8'],
    sun: { dir: [-0.5, 0.75, 0.45], color: '#fff0d0', power: 3.4 },
    hemi: { sky: '#d6e0e2', ground: '#7a6a54', power: 1.2 },
    fog: { color: '#ddd6c2', density: 0.0075 },
    exposure: 1.25,
    sat: 0.46,
    disc: { pos: [-90, 80, -220], r: 8, color: '#fff7de', glow: 0.55 },
    clouds: { color: '#fffaf0', opacity: 0.5 },
    vignette: 0.32,
  },
  // «Солнце быстро катилось по наклонной плоскости»
  evening: {
    sky: ['#5d7590', '#c4a888', '#f0a868'],
    sun: { dir: [0.85, 0.22, 0.45], color: '#ffb070', power: 2.6 },
    hemi: { sky: '#a8b4c0', ground: '#4a3a2c', power: 0.9 },
    fog: { color: '#c09878', density: 0.009 },
    exposure: 1.2,
    sat: 0.48,
    disc: { pos: [180, 18, -220], r: 9, color: '#ffd29a', glow: 0.8 },
    clouds: { color: '#f2b888', opacity: 0.5 },
    vignette: 0.45,
  },
  // «Светло засинел вечер»
  dusk: {
    sky: ['#1c2a40', '#4a5a78', '#8a90a4'],
    sun: { dir: [0.7, 0.18, 0.4], color: '#9ab0d0', power: 1.2 },
    hemi: { sky: '#6a7a96', ground: '#2a2420', power: 0.95 },
    fog: { color: '#4a5266', density: 0.011 },
    exposure: 1.35,
    sat: 0.42,
    stars: 0.2,
    lit: true,
    ink: '#0e1016',
    paper: '#dfe0e6',
    vignette: 0.55,
  },
  // «Было уже совсем темно»
  night: {
    sky: ['#03060a', '#0a121a', '#16222c'],
    sun: { dir: [0.4, 0.62, 0.66], color: '#9fb6cc', power: 0.6 },
    hemi: { sky: '#3c5468', ground: '#14181c', power: 0.95 },
    fog: { color: '#0a1218', density: 0.012 },
    exposure: 1.55,
    sat: 0.36,
    stars: 0.9,
    lit: true,
    ink: '#04070a',
    paper: '#d6dade',
    vignette: 0.65,
  },
}

const def: Scene3D = {
  id: 'depot',
  title: 'Трамвайное депо на Гусище',
  fov: 30,
  shadow: { center: [0, 1, 0], size: 30 },
  cast: [
    TREUKHOV, TREUKHOV_COAT, GAVRILIN, GAVRILIN_CONDUCTOR, MAKHOVIK, KORR, CHAIRMAN, MOSIN, MASLO, MILITIA, ICECREAM,
    WORKER, WORKER_B, FOREMAN, KID_SMALL, KID_TALL, KID_GIRL, TOWNSMAN, TOWNSWOMAN, CITIZEN, CITIZENESS, GIRL,
    OSTAP_DANDY, IPPOLIT_BALD_COAT, POLESOV, DIRECTOR, KOLYA, LYUDA,
  ],
  beasts: [{ kind: 'horse', coat: '#5a4030', mane: '#1e1610' }],
  defaultTime: 'day',
  times,
  build(k) {
    ground(k)
    backdrop(k)
    const P = pit(k)
    const D = building(k)
    const S = site(k)
    const T = tribune(k)
    const ring = cordon(k)
    const C = cars(k)
    const lampEarly = k.glow('#ffe6a8')
    const lampOffEarly = k.mat('#e8e2cc', { rough: 0.3 })
    const fiat = tourer(k, { color: '#8a7090', x: -10.5, z: 9.4, ry: 15, top: true, plate: 'СТ-17' })
    const ford = fordTT(k, { x: -12.6, z: 10.6, ry: -10 })
    // фары «форда»
    const fordLamps = [-0.3, 0.3].map((dz) => {
      const l = new THREE.Mesh<THREE.BufferGeometry, THREE.Material>(new THREE.CircleGeometry(0.1, 14), lampOffEarly)
      l.position.set(3.33, 0.86, dz)
      l.rotation.y = Math.PI / 2
      ford.body.add(l)
      return l
    })
    const fordGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDisc('#fff0c8'), transparent: true, opacity: 0.6, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }))
    fordGlow.scale.set(3.4, 1.8, 1)
    fordGlow.position.set(3.6, 0.86, 0)
    ford.body.add(fordGlow)
    let fordT0 = -1
    let fordOn = false
    const jup = [jupiter(k, -8.6, 7.6, 105), jupiter(k, 1.9, 10.6, -125)]
    const cine = cineCamera(k, -7.2, 7.3, 105)
    // фонари на фасаде (горят вечером и ночью)
    const lampM = lampEarly
    const lampOff = lampOffEarly
    const fac = k.group()
    const facadeLamps: THREE.Mesh[] = []
    for (const bx of BAYS) {
      k.box(0.05, 0.05, 0.6, k.mat('#2a2826', { metal: 0.5, rough: 0.5 }), bx + GATE.w / 2 + 0.6, GATE.h + 0.4, 0.3, { parent: fac })
      const b = k.ball(0.14, lampOff, bx + GATE.w / 2 + 0.6, GATE.h + 0.25, 0.6, { parent: fac, cast: false })
      facadeLamps.push(b)
    }
    const glowM = new THREE.SpriteMaterial({ map: softDisc('#ffdc9a'), transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })
    const halos = facadeLamps.filter((b) => (b.geometry as THREE.SphereGeometry).parameters.radius > 0.1).map((b) => {
      const s = new THREE.Sprite(glowM)
      s.scale.set(1.6, 1.6, 1)
      s.position.copy(b.position)
      fac.add(s)
      return s
    })
    // «при полном блеске электрических ламп»: два фонаря на столбах перед депо и гирлянда лампочек по карнизу
    const poleM = k.mat('#2a2826', { rough: 0.6, metal: 0.4 })
    for (const [px, pz] of [[-14.6, 12.2], [12.8, 11.8]] as const) {
      k.cyl(0.07, 0.1, 6.2, poleM, px, 0, pz, { parent: fac, seg: 8 })
      k.box(1.1, 0.06, 0.06, poleM, px + (px < 0 ? 0.5 : -0.5), 6.0, pz, { parent: fac })
      k.cyl(0.05, 0.32, 0.22, poleM, px + (px < 0 ? 1.0 : -1.0), 5.8, pz, { parent: fac, seg: 12, cast: false })
      const b = k.ball(0.13, lampOff, px + (px < 0 ? 1.0 : -1.0), 5.74, pz, { parent: fac, cast: false })
      facadeLamps.push(b)
    }
    for (let i = 0; i < 37; i++) {
      const b = k.ball(0.06, lampOff, X0 + 0.4 + i * ((X1 - X0 - 0.8) / 36), WALL_H - 0.08, 0.48, { parent: fac, cast: false, seg: 6 })
      facadeLamps.push(b)
    }
    k.lamp(-13.6, 5.6, 12.0, '#ffe0a8', 40, 26, LIT)
    k.lamp(11.8, 5.6, 11.6, '#ffe0a8', 34, 24, LIT)
    const hallLamp = k.lamp(0, WALL_H - 0.8, -11, '#ffe2b0', 30, 26)
    k.timed.push((time, lit) => {
      for (const b of facadeLamps) b.material = lit ? lampM : lampOff
      for (const l of fordLamps) l.material = lit ? lampM : lampOff
      fordGlow.visible = lit
      for (const s of halos) s.visible = lit
      hallLamp.intensity = lit ? 34 : 14
      for (const b of D.lamps) (b as THREE.Mesh).material = lit ? lampM : lampOff
      void time
    })
    // ── что показывать в каком году ──
    const e = (f: Flags) => f.era ?? ''
    const is = (...xs: string[]) => (f: Flags) => xs.includes(e(f))
    k.when(is('', 'done'), fac)
    k.when(is('1920'), P.earth)
    k.when(is('brick', 'empty', 'flowers', 'ice'), P.brick)
    k.when(is('empty', 'ice'), P.snow)
    k.when(is('flowers'), P.flowers)
    k.when(is('ice'), P.ice)
    k.when(is('1920'), P.dig1920)
    k.when(is('brick'), P.bricks)
    k.when(is('build', 'done', ''), D.walls)
    k.when(is('build', 'done', ''), D.floor)
    k.when(is('done', ''), D.roofs)
    k.when(is('build', 'done', ''), D.trusses)
    k.when((f) => is('build', 'done', '')(f) && f.tr !== 'wash', D.officeFront)
    k.when(is(''), D.decor)
    k.when(is('build'), S.g)
    k.when((f) => e(f) === 'build' && f.tr === 'paper', S.paper)
    k.when(is(''), T.g)
    k.when((f) => e(f) === '' && f.tram === undefined, ring)
    k.when(is(''), C.hall)
    k.when(is('done', ''), C.outside)
    k.when((f) => e(f) === 'build' || f.fiat === '1' || f.gav === 'fiat' || f.gav === 'quarrel', fiat.root)
    // на постройке «фиат» стоит у будки справа от прорабской; ночью ждёт у ворот
    const FIAT_DAY: View3D = { at: [-4.6, 1.1, 10.2], w: 6.6, h: 3.4, pitch: 6 }
    const FIAT_NIGHT: View3D = { at: [-9.0, 1.2, 9.6], w: 6.6, h: 3.6, pitch: 6 }
    k.flagHooks.push((f) => {
      const day = e(f) === 'build'
      fiat.root.position.set(day ? -6.2 : -10.5, 0, day ? 10.4 : 9.4)
      fiat.root.rotation.y = (day ? 25 : 15) * D2R
      follow(def.views.fiat, { '': day ? FIAT_DAY : FIAT_NIGHT }, '')
    })
    // «Термитным способом сваривались рельсы»: тигель на треноге, сноп искр
    const weld = k.group(10, 0, 10.6)
    const iron = k.mat('#2a2826', { rough: 0.5, metal: 0.5 })
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2
      rod(k, [Math.cos(a) * 0.5, 0, Math.sin(a) * 0.5], [0, 1.3, 0], 0.025, iron, weld)
    }
    k.cyl(0.18, 0.12, 0.3, iron, 0, 1.0, 0, { parent: weld, seg: 12 })
    const sparkM = sprite(softDisc('#ffd27a'), '#ffffff', 0.9, true)
    const sparks: THREE.Sprite[] = []
    for (let i = 0; i < 26; i++) {
      const s = sparkM.clone()
      s.scale.setScalar(0.08 + (i % 4) * 0.03)
      weld.add(s)
      sparks.push(s)
    }
    const flare = sprite(softDisc('#fff0c0'), '#ffffff', 0.9, true)
    flare.scale.set(2.2, 2.2, 1)
    flare.position.set(0, 0.25, 0)
    weld.add(flare)
    const welders = [WORKER, WORKER_B].map((look, i) => doll(k, look, 10 + (i ? 1.6 : -1.5), 10.2 + (i ? 0.4 : 0.5), { ...STAND, turn: i ? -110 : 100, bow: 24, armL: [30, -10, 30, 0], armR: [60, 0, 20, 0] }))
    const weldLight = new THREE.PointLight(0xffc070, 0, 9, 1.5)
    weldLight.position.set(10, 0.8, 10.8)
    k.root.add(weldLight)
    let welding = false
    k.flagHooks.push((f) => {
      welding = f.weld === '1'
      weld.visible = welding
      for (const d of welders) d.root.visible = welding
      weldLight.intensity = welding ? 9 : 0
    })
    k.anim((t) => {
      if (!welding) return
      sparks.forEach((s, i) => {
        const q = (t * 1.6 + i / sparks.length) % 1
        const a = i * 2.39
        s.position.set(Math.cos(a) * q * 1.4, 0.15 + Math.sin(q * Math.PI) * 0.9 - q * q * 0.4, Math.sin(a) * q * 1.1)
        s.material.opacity = 1 - q
      })
      flare.material.opacity = 0.75 + Math.sin(t * 31) * 0.2
      weldLight.intensity = 8 + Math.sin(t * 27) * 3
    })
    // ── первый вагон: выходит из ворот (tram=out), возвращается (tram=back) ──
    const first = C.first
    const second = C.second
    let tram = ''
    let tramT0 = 0
    const L = EXIT.getLength()
    const placeOn = (car: TramCar, s: number) => {
      const u = clamp(s / L, 0, 1)
      const p = EXIT.getPointAt(u)
      const q = EXIT.getTangentAt(u)
      car.root.position.set(p.x, 0, p.z)
      car.root.rotation.y = Math.atan2(-q.z, q.x)
      for (const w of car.wheels) w.rotation.z = -s / TRAM.wheelR
    }
    // первый вагон стоит в 11,2 м от начала пути (второй — в самом начале, в глубине зала)
    const S1 = 11.2
    const BACK = S1 + 7.0 + 3.0
    k.flagHooks.push((f) => {
      const st = e(f) === '' ? (f.tram ?? '') : ''
      first.root.visible = second.root.visible = e(f) === ''
      if (st === tram) return
      tram = st
      tramT0 = -1
      const at = st === 'back' ? BACK : S1
      placeOn(first, at)
      placeOn(second, at - S1)
    })
    k.anim((t) => {
      if (tram !== 'out') return
      if (tramT0 < 0) tramT0 = t
      const a = Math.max(0, t - tramT0 - 0.6)
      // трогается медленно, потом плывёт
      const s = a < 3 ? a * a * 0.45 : 4.05 + (a - 3) * 2.7
      placeOn(first, Math.min(S1 + s, L - 1))
      placeOn(second, Math.min(s, L - 1 - S1))
    })
    // «к воротам депо подкатил фордовский полугрузовичок»; «Вертящееся колесо! Крупно!»
    let spin = false
    k.flagHooks.push((f) => {
      const on = f.ford === 'arrive'
      if (on && !fordOn) fordT0 = -1
      fordOn = on
      spin = f.film === 'wheel'
    })
    k.anim((t, dt) => {
      if (fordOn) {
        if (fordT0 < 0) fordT0 = t
        const a = Math.min(1, (t - fordT0) / 3.2)
        const e2 = 1 - (1 - a) * (1 - a)
        ford.root.position.x = lerp(-34, -11.4, e2)
        for (const w of ford.wheels) w.rotation.z -= dt * 9 * (1 - a)
      }
      if (spin) for (const w of first.wheels) w.rotation.z -= dt * 5
    })
    // звоночки — дрожит дуга, вспыхивает фара
    k.fx('bells', 1.2, (p) => {
      first.bow.rotation.z = Math.sin(p * 40) * 0.02 * (1 - p)
    })
    // ножницы режут ленточку
    k.fx('snip', 0.8, (p) => {
      D.ribbonCut.children.forEach((c, i) => (c.rotation.z = (i ? 1 : -1) * (0.15 + p * 0.25)))
    })
    people(k, { pit: P, dep: D, site: S, trib: T, cars: C, fiat, ford, jup, cine })
    // (разработка) ?hotdbg — красные бусины на местах меток
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(def.hotspots)) k.ball(0.06, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
  },
  views: {
    wide: { at: [-1, 2.0, 8], w: 30, h: 12, pitch: 12 },
    // 1920 и годы запустения
    pits: { at: [-1.5, -0.4, -7.5], w: 17, h: 8, pitch: 22 },
    field: { at: [-2, 1.2, -4], w: 30, h: 12, pitch: 14 },
    engineer: { at: [-1, 0.2, -3.2], w: 12, h: 5.4, pitch: 20 },
    foremen: { at: [-3.4, 0.8, -1.0], w: 5.4, h: 3.0, pitch: 10 },
    bricks: { at: [-2, -0.2, -3.5], w: 16, h: 7, pitch: 26 },
    found: { at: [0, -0.4, -8.5], w: 22, h: 9, pitch: 30 },
    flowers: { at: [-3, -0.6, -6], w: 10, h: 5, pitch: 30 },
    slides: { at: [-1.5, -0.5, -4.6], w: 12, h: 5.2, pitch: 24 },
    // постройка
    site: { at: [-2, 3.6, 3], w: 30, h: 12, pitch: 8 },
    sleepers: { at: [13.2, 1.0, 6.8], w: 8, h: 4, pitch: 12 },
    fiat: { at: [-8.2, 1.1, 9.6], w: 6.6, h: 3.4, pitch: 6 },
    makhovik: { at: [-9.4, 1.2, 7.4], w: 5.6, h: 3.0, pitch: 6 },
    paper: { at: [-11.2, 0.86, 7.36], w: 0.95, h: 0.78, pitch: 72 },
    treukhov: { at: [0, 2, 4], w: 10, h: 6 },
    rafters: { at: [2.0, 4.6, 0.6], w: 7, h: 8, pitch: 4 },
    rails: { at: [9.6, 0.8, 10.6], w: 7, h: 3.6, pitch: 14 },
    hall: { at: [-6, 1.9, -12.6], w: 8, h: 4.6, yaw: 90, pitch: 18 },
    // Первое мая
    ostap: { at: [9.9, 1.35, 11.3], w: 3.6, h: 2.1, pitch: 4 },
    facade: { at: [0, 5.6, 0.5], w: 26, h: 11, pitch: 4 },
    ice: { at: [2.2, 1.0, 7.6], w: 15, h: 6.4, pitch: 14 },
    tribune: { at: [TRIB.x - 0.4, 2.4, TRIB.z + 0.6], w: 7, h: 4.6, pitch: 5 },
    mic: { at: [TRIB.x, TRIB.h + 1.3, TRIB.z + 0.8], w: 2.6, h: 1.8, pitch: 4 },
    band: { at: [-4.3, 1.2, 4.0], w: 5.6, h: 3.0, pitch: 8 },
    drum: { at: [-2.5, 0.4, 3.6], w: 1.8, h: 1.2, pitch: 30 },
    cars: { at: [0, 2.3, -4], w: 13, h: 5.2, pitch: 6 },
    korr: { at: [-4.2, 1.35, -12.6], w: 4, h: 2.4, yaw: 90, pitch: 12 },
    crowd: { at: [0.5, 1.2, 14.2], w: 7.6, h: 3.6, yaw: 180, pitch: 12 },
    press: { at: [1.4, 1.45, 3.4], w: 2.8, h: 1.8, pitch: 6 },
    gavrilin: { at: [TRIB.x, TRIB.h + 1.0, TRIB.z + 0.5], w: 2.4, h: 1.7, pitch: 4 },
    maslo: { at: [TRIB.x, TRIB.h + 1.0, TRIB.z + 0.6], w: 2.6, h: 1.8, pitch: 4 },
    office: { at: [OFF.x0 + 2.2, 1.3, -2.6], w: 5.4, h: 3.2, pitch: 6 },
    // пуск, ночь
    ribbon: { at: [0.4, 1.5, 1.4], w: 4.4, h: 2.6, pitch: 4 },
    exit: { at: [1.5, 2.2, 5], w: 14, h: 6.4, pitch: 6 },
    toss: { at: [-4.8, 2.4, 7.8], w: 5.6, h: 4.6, pitch: 4 },
    ipp: { at: [-4.5, 2.2, 8.2], w: 3.4, h: 3.4, pitch: 4 },
    polesov: { at: [-3.0, 1.2, 9.0], w: 3.6, h: 2.1, pitch: 4 },
    ford: { at: [-10.0, 1.3, 10.4], w: 8, h: 4, pitch: 6 },
    director: { at: [-5.6, 1.3, 7.0], w: 3.0, h: 2.0, pitch: 4 },
    kolya: { at: [-7.4, 1.3, 7.5], w: 3.0, h: 2.0, pitch: 4 },
    jupiter: { at: [-7.6, 1.7, 7.4], w: 4.6, h: 3.0, pitch: 4 },
    wheel: { at: [-0.85, 0.3, 4.6], w: 1.5, h: 1.0, yaw: -90, pitch: 4 },
    lyuda: { at: [-4.6, 1.1, 5.4], w: 5.2, h: 2.7, pitch: 4 },
    frame: { at: [-2.5, 1.3, 5.9], w: 3.0, h: 2.0, pitch: 3 },
  },
  hotspots: {
    fiat: [-5.2, 1.2, 10.0],
    paper: [-11.2, 0.86, 7.36],
    mic: [TRIB.x, TRIB.h + 1.45, TRIB.z + 0.65],
    drum: [-2.5, 0.4, 3.5],
    cars: [-7.2, 2.4, -6.5],
    ribbon: [0, 1.45, 0.48],
    jupiter: [-8.6, 2.05, 7.6],
  },
}

export const depot3d: Scene3D = def
