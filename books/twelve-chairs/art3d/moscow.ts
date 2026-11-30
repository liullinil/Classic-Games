// Москва с извозчика — в объёме (глава XVI): «Извозчик издал губами поцелуйный звук. Проехали под мостом, и перед
// путниками развернулась величественная панорама столичного города»; «В Охотном ряду было смятение. Врассыпную,
// с лотками на головах, как гуси, бежали беспатентные лоточники. За ними лениво трусил милиционер. Беспризорные
// сидели возле асфальтового чана и с наслаждением вдыхали запах кипящей смолы»; «Выехали на Арбатскую площадь,
// проехали по Пречистенскому бульвару».
// Это общая Москва книги: её дописывают главы XVII (Лиза бежит по воскресной Москве — Арбат, бульвар), XX (бульвар
// и набережная у храма Христа Спасителя, вечер), XXI (Петровка и асфальтовый чан), XXV, XXX.
//
// Участки улиц стоят вдоль оси X далеко друг от друга, у каждого свой задник; зритель смотрит из +Z в −Z.
//   A. Каланчёвка (x ≈ 0): улица уходит вглубь (−Z) под железнодорожный мост на каменных быках, по мосту идёт
//      состав; за мостом — спуск к центру и «величественная панорама»: крыши, колокольни, Кремль, Иван Великий,
//      золотой купол храма Христа Спасителя (задник и объёмные купола на среднем плане).
//   B. Охотный ряд (x ≈ 100): низкие торговые ряды с вывесками («МЯСО · ДИЧЬ», «ЗЕЛЕНЬ», «РЫБА», «МОЛОКО»),
//      церковь Параскевы Пятницы; на мостовой — лоточники с лотками на головах, за ними милиционер; у тротуара —
//      асфальтовый чан на колёсах с огнём и дымом, вокруг беспризорные.
//   C. Арбатская площадь (x ≈ 200): церковь Бориса и Глеба, ресторан «Прага» на углу Арбата, электротеатр
//      «Художественный», трамвай «А» на бульварном кольце, тумба с афишами.
//   D. Пречистенский бульвар (x ≈ 300): памятник Гоголю (сидит, сгорбившись, в шинели), липовая аллея, скамьи,
//      чугунная решётка; в конце аллеи — купол храма Христа Спасителя.
//
// Время: day (утро, по умолчанию) · sunday (воскресный день, гл. XVII) · evening («карамельно-зеленое вечернее небо»,
//   фонари, гл. XX) · night.
// Флаги:
//   cab   = bridge | ohotny | arbat | boul — где пролётка с концессионерами (едет по участку); '' — нет;
//   pair  = 0 — пролётка без седоков (извозчик один);
//   geese = 1 — лоточники бегут врассыпную, милиционер трусит следом (по умолчанию стоят у рядов);
//   train = 0 — на мосту нет состава;   tram = 0 — трамвай не идёт;
//   crowd = 0 — убрать прохожих;
//   гл. XVII (Пречистенский бульвар, воскресенье): liza = run («Лиза бежала по улице, проглатывая слезы») | slow («Она
//           пошла медленнее») | stop («— Это просто безобразие! — сказала она вслух») | buy («купила у торговки бутерброд
//           с вареной колбасой») | look («Она оглянулась») | go (уходит к особняку); torg = 1 — торговка с лотком.
// Виды мест: wide, bridge, panorama, ohotny, lotki, mil, chan, arbat, praga, cinema, boulevard, gogol, hram
//   (трамвай «А» ходит по бульварному кольцу через вид arbat; Кремль — на заднике вида panorama).
// Виды говорящих (ostap, ipp) и cab — следуют за пролёткой; liza — за Лизой (гл. XVII).
// Гл. XVII: виды lizawalk (Лиза на тротуаре у бульвара), torgovka (Лиза и торговка), buterbrod (лоток с бутербродами).
// Гл. XXV (Арбатская площадь, «вся Москва… собралась к нему на раут»): флаги host = cross (переходит улицу) | square
//   (остановился на площади) | mil (делает глазки милиционеру на посту) | bus (подсаживает даму в автобус) | raut
//   (принимает гостей) | chat (беседует с моссельпромщицей) | tired (утомился; часы — шестой час) | go (уходит);
//   bus25 = stop | go — автобус у остановки / отходит. Виды host (за Остапом), raut, glazki, avtobus, mossel, tumba25,
//   chasy; метки mossel, tumba25, chasy.
// (Разработка: ?hotdbg — красные бусины на местах меток.)

import * as THREE from 'three'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Doll, type Pose } from '../../../src/stage3d/doll'
import { type Flags, type Kit, type V3 } from '../../../src/stage3d/kit'
import { canvasTex, mud, planks, plaster, roofTin, signTex, softDisc, speckle, stains } from '../../../src/stage3d/textures'
import { IPPOLIT_BALD_HAT, LIZA_CAP, OSTAP_DANDY } from './cast'
import { BESPRIZ, BESPRIZ2, IZVOZCHIK16, LOTOCHNIK, LOTOCHNIK2, MILITSIONER, PROHOZHIE } from './cast/ch16'
import { TORGOVKA } from './cast/ch17'
import { DAMA, DAMA2, MOSSELPROM } from './cast/ch25'
import { BUS, bus, rollBus, shakeBus } from './parts/bus'
import { CAB_HORSE, cab, rollCab } from './parts/cab'
import { seatLegs } from './parts/luggage'
import { rod, taper } from './parts/shapes'

const D2R = Math.PI / 180
const INK = '#1c1915'
const RED = '#c8321f'
const SERIF = "'Old Standard TT', Georgia, serif"
const SANS = "'Oswald Variable', 'Oswald', 'Arial Narrow', sans-serif"


// ───────────── участки ─────────────

const XA = 0
const XB = 100
const XC = 200
const XD = 300
/** Мостовая: середина по z, полуширина; тротуары. */
const ROAD = { z: -2.5, half: 4.0 }

// ───────────── помощники ─────────────

function point(k: Kit, p: V3, color: string, power: number, dist: number, decay = 1.5): THREE.PointLight {
  const l = new THREE.PointLight(new THREE.Color(color), power, dist, decay)
  l.position.set(...p)
  k.root.add(l)
  return l
}

function fitText(ctx: CanvasRenderingContext2D, text: string, cx: number, cy: number, size: number, maxW: number, o: { weight?: number; color?: string; font?: string } = {}): void {
  ctx.save()
  ctx.font = `${o.weight ?? 700} ${size}px ${o.font ?? SANS}`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  const tw = ctx.measureText(text).width
  ctx.translate(cx, cy)
  ctx.scale(Math.min(1, maxW / Math.max(1, tw)), 1)
  ctx.fillStyle = o.color ?? INK
  ctx.fillText(text, 0, 0)
  ctx.restore()
}

/**
 * Фасад доходного дома: штукатурка, ряды окон с наличниками, карниз, первый этаж — витрины или вывеска.
 * floors × cols окон; shop — надпись над витринами.
 */
function facadeTex(key: string, base: string, floors: number, cols: number, shop?: string, shopBg = '#2a3a2e'): THREE.CanvasTexture {
  return canvasTex('msk-fac-' + key, 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = base
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 14, 0.18, 0.35)
    const fh = h / (floors + 0.5)
    // карниз
    ctx.fillStyle = 'rgba(255,250,236,0.55)'
    ctx.fillRect(0, 0, w, fh * 0.22)
    ctx.fillStyle = 'rgba(30,24,16,0.35)'
    ctx.fillRect(0, fh * 0.22, w, 4)
    const cw = w / cols
    for (let f = 0; f < floors; f++) {
      const y0 = fh * 0.5 + f * fh
      const ground = f === floors - 1
      for (let c = 0; c < cols; c++) {
        const x0 = c * cw
        if (ground && shop) {
          ctx.fillStyle = '#2a2a2c'
          ctx.fillRect(x0 + cw * 0.12, y0 + fh * 0.32, cw * 0.76, fh * 0.62)
          ctx.fillStyle = 'rgba(220,226,230,0.18)'
          ctx.fillRect(x0 + cw * 0.14, y0 + fh * 0.34, cw * 0.3, fh * 0.55)
          continue
        }
        // наличник, стекло, переплёт
        ctx.fillStyle = 'rgba(250,244,230,0.85)'
        ctx.fillRect(x0 + cw * 0.22, y0 + fh * 0.12, cw * 0.56, fh * 0.66)
        ctx.fillStyle = rnd() < 0.15 ? '#5a5248' : '#2e3236'
        ctx.fillRect(x0 + cw * 0.27, y0 + fh * 0.17, cw * 0.46, fh * 0.56)
        ctx.fillStyle = 'rgba(250,244,230,0.9)'
        ctx.fillRect(x0 + cw * 0.495, y0 + fh * 0.17, cw * 0.025, fh * 0.56)
        ctx.fillRect(x0 + cw * 0.27, y0 + fh * 0.36, cw * 0.46, fh * 0.025)
        if (rnd() < 0.3) {
          ctx.fillStyle = 'rgba(240,232,214,0.75)'
          ctx.fillRect(x0 + cw * 0.27, y0 + fh * 0.17, cw * 0.2, fh * 0.56)
        }
        // подоконник и сандрик
        ctx.fillStyle = 'rgba(250,244,230,0.9)'
        ctx.fillRect(x0 + cw * 0.18, y0 + fh * 0.78, cw * 0.64, fh * 0.05)
        ctx.fillRect(x0 + cw * 0.18, y0 + fh * 0.04, cw * 0.64, fh * 0.06)
      }
      // междуэтажная тяга
      ctx.fillStyle = 'rgba(255,250,236,0.35)'
      ctx.fillRect(0, y0 + fh * 0.92, w, fh * 0.05)
    }
    if (shop) {
      const y = fh * 0.5 + (floors - 1) * fh + fh * 0.04
      ctx.fillStyle = shopBg
      ctx.fillRect(w * 0.04, y, w * 0.92, fh * 0.24)
      fitText(ctx, shop, w / 2, y + fh * 0.13, fh * 0.17, w * 0.84, { color: '#efe2c0', font: SERIF })
    }
    speckle(ctx, w, h, rnd, 4000, 0.1)
  })
}

/** Луковичный купол: барабан, луковица, крест. */
function dome(k: Kit, parent: THREE.Object3D, x: number, y: number, z: number, r: number, m: THREE.Material, drumM: THREE.Material, cross = true): void {
  k.cyl(r * 0.62, r * 0.62, r * 1.3, drumM, x, y, z, { parent, seg: 14 })
  k.lathe(
    [
      [0.001, 0],
      [r * 0.66, 0],
      [r * 0.95, r * 0.45],
      [r * 0.9, r * 0.9],
      [r * 0.55, r * 1.35],
      [r * 0.12, r * 1.75],
      [0.03, r * 2.0],
      [0.001, r * 2.05],
    ],
    m,
    x,
    y + r * 1.3,
    z,
    { parent },
  )
  if (cross) {
    const cm = k.mat('#c9a24a', { rough: 0.3, metal: 0.8 })
    k.box(0.05, r * 0.9, 0.05, cm, x, y + r * 3.3, z, { parent, cast: false })
    k.box(r * 0.5, 0.05, 0.05, cm, x, y + r * 3.9, z, { parent, cast: false })
  }
}

/** Дом: брус с фасадом на переднюю грань, крыша, карниз. w — по X, d — по Z; y=0 — тротуар. */
function house(k: Kit, parent: THREE.Object3D, x: number, z: number, w: number, d: number, h: number, fac: THREE.Material, roofM: THREE.Material, o: { ry?: number } = {}): THREE.Group {
  const g = k.group(x, 0, z, { parent, ry: o.ry ?? 0 })
  k.box(w, h, d, fac, 0, 0, 0, { parent: g })
  k.box(w + 0.3, 0.25, d + 0.3, k.mat('#ddd2bc', { rough: 0.9 }), 0, h, 0, { parent: g })
  const r = k.box(w + 0.1, 0.12, d * 0.62, roofM, 0, h + 0.25, -d * 0.12, { parent: g })
  r.rotation.x = 0.22
  return g
}

// ───────────── фактуры ─────────────

function cobbleTex(): THREE.CanvasTexture {
  return canvasTex('msk-cobble', 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#4a4440'
    ctx.fillRect(0, 0, w, h)
    for (let y = 0; y < h; y += 22) {
      for (let x = (y / 22) % 2 ? -12 : 0; x < w; x += 24) {
        const v = 90 + rnd() * 70
        ctx.fillStyle = `rgb(${v},${v * 0.96},${v * 0.9})`
        ctx.beginPath()
        ctx.ellipse(x + 12 + (rnd() - 0.5) * 4, y + 11, 10 + rnd() * 2, 8.5 + rnd() * 2, rnd(), 0, Math.PI * 2)
        ctx.fill()
      }
    }
    stains(ctx, w, h, rnd, 12, 0.22, 0.2)
  })
}

function walkTex(): THREE.CanvasTexture {
  return canvasTex('msk-walk', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#8a8478'
    ctx.fillRect(0, 0, w, h)
    for (let y = 0; y < h; y += 64)
      for (let x = (y / 64) % 2 ? -32 : 0; x < w; x += 64) {
        const v = 125 + rnd() * 30
        ctx.fillStyle = `rgb(${v},${v * 0.97},${v * 0.9})`
        ctx.fillRect(x + 2, y + 2, 60, 60)
      }
    stains(ctx, w, h, rnd, 8, 0.25, 0.2)
  })
}

/** Панорама Москвы: крыши, колокольни, Кремль с Иваном Великим, золотой купол храма Христа Спасителя. */
function panoramaTex(): THREE.CanvasTexture {
  return canvasTex('msk-pano', 2048, 512, (ctx, w, h, rnd) => {
    ctx.clearRect(0, 0, w, h)
    const GOLDC = '#d9b14c'
    // купол-луковица с крестом
    const onion = (x: number, y: number, r: number, col: string) => {
      ctx.fillStyle = col
      ctx.beginPath()
      ctx.moveTo(x - r, y)
      ctx.quadraticCurveTo(x - r * 1.15, y - r * 1.1, x, y - r * 2.1)
      ctx.quadraticCurveTo(x + r * 1.15, y - r * 1.1, x + r, y)
      ctx.closePath()
      ctx.fill()
      ctx.fillStyle = 'rgba(255,248,220,0.45)'
      ctx.fillRect(x - r * 0.35, y - r * 1.3, r * 0.22, r * 0.9)
      ctx.fillStyle = col
      ctx.fillRect(x - 1, y - r * 2.9, 2, r * 0.85)
      ctx.fillRect(x - r * 0.35, y - r * 2.6, r * 0.7, 2)
    }
    // церковь вдали: четверик, барабан, купол; колокольня рядом
    const church = (x: number, base: number, sc: number, tone: string, domeC: string) => {
      ctx.fillStyle = tone
      ctx.fillRect(x - 14 * sc, base - 26 * sc, 28 * sc, 26 * sc)
      ctx.fillRect(x - 6 * sc, base - 38 * sc, 12 * sc, 12 * sc)
      onion(x, base - 38 * sc, 7 * sc, domeC)
      ctx.fillStyle = tone
      ctx.fillRect(x + 18 * sc, base - 58 * sc, 9 * sc, 58 * sc)
      ctx.beginPath()
      ctx.moveTo(x + 16 * sc, base - 58 * sc)
      ctx.lineTo(x + 22.5 * sc, base - 76 * sc)
      ctx.lineTo(x + 29 * sc, base - 58 * sc)
      ctx.fill()
    }
    // 1) дальний город — дымка
    ctx.fillStyle = 'rgba(150,146,134,0.7)'
    ctx.beginPath()
    ctx.moveTo(0, h)
    for (let x = 0; x <= w; x += 12) ctx.lineTo(x, h * 0.7 - rnd() * 18 - Math.sin(x * 0.006) * 14)
    ctx.lineTo(w, h)
    ctx.fill()
    for (let i = 0; i < 34; i++) church(30 + rnd() * (w - 60), h * (0.7 + rnd() * 0.06), 0.45 + rnd() * 0.3, 'rgba(150,146,134,0.85)', rnd() < 0.35 ? 'rgba(205,176,96,0.9)' : 'rgba(126,124,114,0.9)')
    // 2) Сухарева башня — слева
    const sx = w * 0.13
    ctx.fillStyle = 'rgba(122,112,96,0.95)'
    ctx.fillRect(sx - 60, h * 0.62, 120, h * 0.4)
    ctx.fillRect(sx - 18, h * 0.36, 36, h * 0.28)
    ctx.fillRect(sx - 12, h * 0.26, 24, h * 0.1)
    ctx.beginPath()
    ctx.moveTo(sx - 14, h * 0.26)
    ctx.lineTo(sx, h * 0.14)
    ctx.lineTo(sx + 14, h * 0.26)
    ctx.fill()
    // 3) Кремль: стена с ласточкиными хвостами, башни с шатрами, дворец, соборы, Иван Великий
    const k0 = w * 0.34
    const k1 = w * 0.68
    const wallTop = h * 0.66
    ctx.fillStyle = '#9a4a36'
    ctx.fillRect(k0, wallTop, k1 - k0, h - wallTop)
    for (let x = k0; x < k1; x += 11) {
      ctx.beginPath()
      ctx.moveTo(x, wallTop)
      ctx.lineTo(x, wallTop - 9)
      ctx.lineTo(x + 3.5, wallTop - 6)
      ctx.lineTo(x + 7, wallTop - 9)
      ctx.lineTo(x + 7, wallTop)
      ctx.fill()
    }
    // дворец (жёлтый, зелёная крыша) и соборы с золотыми главами
    ctx.fillStyle = '#d8c79c'
    ctx.fillRect(w * 0.4, h * 0.5, 190, h * 0.17)
    ctx.fillStyle = '#5a7460'
    ctx.fillRect(w * 0.4 - 4, h * 0.48, 198, h * 0.025)
    for (let i = 0; i < 9; i++) {
      ctx.fillStyle = '#6a6250'
      ctx.fillRect(w * 0.4 + 12 + i * 20, h * 0.54, 8, 14)
    }
    ctx.fillStyle = '#ece4d0'
    ctx.fillRect(w * 0.52, h * 0.5, 84, h * 0.17)
    for (const [dx, r] of [[12, 9], [32, 12], [54, 9], [72, 9], [42, 9]] as const) onion(w * 0.52 + dx, h * 0.5, r, GOLDC)
    // Иван Великий: белые ярусы, золотая глава — выше всех
    const ix = w * 0.585
    ctx.fillStyle = '#efe8d6'
    ctx.fillRect(ix - 15, h * 0.32, 30, h * 0.36)
    ctx.fillRect(ix - 12, h * 0.2, 24, h * 0.13)
    ctx.fillRect(ix - 9, h * 0.13, 18, h * 0.08)
    for (const y of [0.32, 0.2, 0.13]) {
      ctx.fillStyle = 'rgba(120,110,90,0.6)'
      ctx.fillRect(ix - 15, h * y, 30, 3)
    }
    onion(ix, h * 0.13, 11, GOLDC)
    // кремлёвские башни (шатры, на шпилях — орлы)
    const ktower = (x: number, top: number, wd: number) => {
      ctx.fillStyle = '#9a4a36'
      ctx.fillRect(x - wd / 2, top, wd, h - top)
      ctx.fillStyle = '#b05a40'
      ctx.fillRect(x - wd * 0.36, top - wd * 0.6, wd * 0.72, wd * 0.6)
      ctx.fillStyle = '#4e6a58'
      ctx.beginPath()
      ctx.moveTo(x - wd * 0.45, top - wd * 0.6)
      ctx.lineTo(x, top - wd * 2.2)
      ctx.lineTo(x + wd * 0.45, top - wd * 0.6)
      ctx.fill()
      ctx.fillStyle = GOLDC
      ctx.fillRect(x - 1.5, top - wd * 2.55, 3, wd * 0.4)
      ctx.beginPath()
      ctx.arc(x, top - wd * 2.6, 3.5, 0, Math.PI * 2)
      ctx.fill()
    }
    for (const [x, top, wd] of [[k0, h * 0.56, 30], [k0 + 150, h * 0.6, 22], [w * 0.5, h * 0.5, 34], [k1 - 160, h * 0.59, 22], [k1, h * 0.54, 32]] as const) ktower(x, top, wd)
    // 4) храм Христа Спасителя — справа, огромный золотой купол
    const hx = w * 0.83
    const hb = h * 0.78
    ctx.fillStyle = '#efe9d8'
    ctx.fillRect(hx - 100, hb - 110, 200, 110)
    ctx.fillRect(hx - 46, hb - 150, 92, 44)
    ctx.fillStyle = 'rgba(140,128,104,0.5)'
    for (let i = 0; i < 5; i++) ctx.fillRect(hx - 80 + i * 36, hb - 90, 12, 46)
    ctx.fillStyle = GOLDC
    ctx.beginPath()
    ctx.ellipse(hx, hb - 150, 52, 60, 0, Math.PI, 0)
    ctx.fill()
    ctx.fillStyle = 'rgba(255,248,220,0.4)'
    ctx.fillRect(hx - 22, hb - 196, 8, 40)
    onion(hx, hb - 205, 8, GOLDC)
    for (const dx of [-76, 76]) {
      ctx.fillStyle = '#efe9d8'
      ctx.fillRect(hx + dx - 12, hb - 132, 24, 22)
      onion(hx + dx, hb - 132, 13, GOLDC)
    }
    // 5) ближние крыши, трубы, деревья
    ctx.fillStyle = 'rgba(70,64,56,0.98)'
    ctx.beginPath()
    ctx.moveTo(0, h)
    for (let x = 0; x <= w; x += 36) ctx.lineTo(x, h * 0.86 - rnd() * 26 - (x % 108 === 0 ? 10 : 0))
    ctx.lineTo(w, h)
    ctx.fill()
    for (let i = 0; i < 46; i++) {
      ctx.fillStyle = 'rgba(48,44,38,0.95)'
      ctx.fillRect(rnd() * w, h * 0.8 - rnd() * 20, 5 + rnd() * 4, 18)
    }
    for (let i = 0; i < 16; i++) church(rnd() * w, h * (0.86 + rnd() * 0.04), 0.9 + rnd() * 0.4, 'rgba(88,80,68,0.98)', rnd() < 0.4 ? GOLDC : '#5a6a5a')
  })
}

function skyFlat(key: string, top: string, bot: string): THREE.CanvasTexture {
  return canvasTex('msk-sky-' + key, 16, 256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h)
    g.addColorStop(0, top)
    g.addColorStop(1, bot)
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
  })
}

// ───────────── мостовая и тротуары участка ─────────────

interface Mats {
  cob: THREE.Material
  walk: THREE.Material
  curb: THREE.Material
  roof: THREE.Material
  iron: THREE.Material
  white: THREE.Material
  gold: THREE.Material
  green: THREE.Material
  wood: THREE.Material
  woodD: THREE.Material
}

function mats(k: Kit): Mats {
  return {
    cob: k.texN(cobbleTex(), 20, 3, { rough: 0.9 }),
    walk: k.texN(walkTex(), 30, 2, { rough: 0.95 }),
    curb: k.mat('#8a8478', { rough: 0.9 }),
    roof: k.texN(roofTin('#4f5a4c'), 3, 2, { rough: 0.7, metal: 0.3 }),
    iron: k.mat('#2a2826', { rough: 0.45, metal: 0.55 }),
    white: k.mat('#ece4d2', { rough: 0.85 }),
    gold: k.mat('#d8b04a', { rough: 0.3, metal: 0.8 }),
    green: k.mat('#4a6a52', { rough: 0.6, metal: 0.2 }),
    wood: k.mat('#6a4a30', { rough: 0.7 }),
    woodD: k.mat('#3e2a1c', { rough: 0.7 }),
  }
}

/** Улица вдоль X: мостовая, тротуар у зрителя и у домов. */
function streetX(k: Kit, parent: THREE.Object3D, x: number, len: number, M: Mats, zBack = ROAD.z - ROAD.half - 2.2): void {
  k.box(len, 0.06, ROAD.half * 2, M.cob, x, -0.06, ROAD.z, { parent })
  k.box(len, 0.15, 2.2, M.walk, x, -0.15 + 0.15, ROAD.z + ROAD.half + 1.1, { parent })
  k.box(len, 0.15, ROAD.z - ROAD.half - zBack, M.walk, x, 0, (ROAD.z - ROAD.half + zBack) / 2, { parent })
  for (const z of [ROAD.z + ROAD.half, ROAD.z - ROAD.half]) k.box(len, 0.17, 0.14, M.curb, x, -0.02, z, { parent })
}

// ───────────── A. Каланчёвка: мост и панорама ─────────────

interface Bridge {
  train: THREE.Group
}

function partA(k: Kit, M: Mats): Bridge {
  const g = k.group(XA, 0, 0)
  // улица уходит вглубь (вдоль −Z): мостовая, тротуары
  k.box(8, 0.06, 150, k.texN(cobbleTex(), 2, 36, { rough: 0.9 }), 0, -0.06, -60, { parent: g })
  for (const s of [-1, 1]) {
    k.box(3, 0.15, 150, k.texN(walkTex(), 2, 60, { rough: 0.95 }), s * 5.5, 0, -60, { parent: g })
    k.box(0.14, 0.17, 150, M.curb, s * 4.0, -0.02, -60, { parent: g })
  }
  // дома вдоль улицы — по обе стороны, уходят вдаль
  const facs = [
    k.texN(facadeTex('a1', '#c8b48a', 3, 4, 'БУЛОЧНАЯ'), 1, 1, { rough: 0.95 }),
    k.texN(facadeTex('a2', '#b8a8a0', 4, 5), 1, 1, { rough: 0.95 }),
    k.texN(facadeTex('a3', '#c4b8a0', 3, 4, 'ЧАЙНАЯ', '#5a2a20'), 1, 1, { rough: 0.95 }),
    k.texN(facadeTex('a4', '#d0c0a0', 2, 3), 1, 1, { rough: 0.95 }),
  ]
  let i = 0
  for (const s of [-1, 1])
    for (let z = 4; z > -70; z -= 11) {
      const h = 7 + ((i * 7) % 5)
      house(k, g, s * 10.5, z, 11, 8, h, facs[i % facs.length], M.roof, { ry: s * -90 })
      i++
    }
  // железнодорожный мост: каменные быки, клёпаные фермы, поручни
  const bz = -18
  const stone = k.texN(plaster('#9a9284', { worn: 0.8, key: 'msk-stone' }), 2, 2, { rough: 0.95 })
  for (const s of [-1, 1]) k.box(5.5, 6.5, 4.5, stone, s * 7.5, 0, bz, { parent: g })
  const steel = k.mat('#3a3a38', { rough: 0.5, metal: 0.6 })
  k.box(20, 0.5, 4.2, steel, 0, 5.6, bz, { parent: g })
  for (const zz of [bz + 2.0, bz - 2.0]) {
    k.box(20, 0.25, 0.2, steel, 0, 6.1, zz, { parent: g })
    k.box(20, 0.25, 0.2, steel, 0, 8.2, zz, { parent: g })
    for (let x = -9; x <= 9; x += 1.5) {
      const d = k.box(0.14, 2.6, 0.14, steel, x, 6.1, zz, { parent: g })
      d.rotation.z = ((x / 1.5) % 2 ? 1 : -1) * 0.55
      k.box(0.12, 2.1, 0.12, steel, x, 6.1, zz, { parent: g })
    }
  }
  // состав на мосту: вагоны-теплушки
  const train = k.group(XA, 6.1, bz)
  const car = k.mat('#6a4a3a', { rough: 0.8 })
  for (let j = 0; j < 4; j++) {
    const c = k.group(-18 + j * 7.4, 0, 0, { parent: train })
    k.box(7.0, 2.8, 2.8, car, 0, 0.6, 0, { parent: c })
    k.box(7.2, 0.12, 3.0, M.roof, 0, 3.4, 0, { parent: c })
    k.box(1.4, 2.0, 0.04, k.mat('#5a3e30', { rough: 0.8 }), 0, 0.9, 1.42, { parent: c })
    for (const wx of [-2.4, 2.4]) for (const s of [-1, 1]) k.cyl(0.42, 0.42, 0.1, steel, wx, 0.42, s * 0.75, { parent: c, rx: 90, seg: 12 })
  }
  k.bake(train)
  // столбы с проводами, тумба
  for (const s of [-1, 1])
    for (let z = 2; z > -60; z -= 14) {
      k.cyl(0.08, 0.12, 7.0, M.iron, s * 4.4, 0, z, { parent: g, seg: 7 })
      k.box(1.0, 0.08, 0.08, M.iron, s * 4.4 - s * 0.5, 6.6, z, { parent: g })
    }
  // задник: город за мостом — дальние дома ниже и ниже, панорама
  for (let z = -75; z > -125; z -= 12) {
    for (const s of [-1, 1]) house(k, g, s * (13 + (z % 7)), z, 14, 9, 9 - (z + 75) / 12, facs[(z / 12) & 3], M.roof)
  }
  // объёмные колокольни среднего плана
  const domeG = M.gold
  const drum = k.mat('#e2dacb', { rough: 0.8 })
  for (const [x, z, r, hh] of [[-22, -95, 1.6, 16], [18, -110, 2.0, 20], [-8, -140, 1.4, 14]] as const) {
    k.box(r * 3, hh, r * 3, drum, x, 0, z, { parent: g })
    dome(k, g, x, hh, z, r, domeG, drum)
  }
  const pano = k.plane(420, 105, k.glow('#ffffff', 1, panoramaTex()), 0, 34, -200, { parent: g })
  void pano
  k.bake(g)
  return { train }
}

// ───────────── B. Охотный ряд ─────────────

interface Ohot {
  smoke: THREE.Sprite[]
  fire: THREE.Mesh
  fireLight: THREE.PointLight
}

function partB(k: Kit, M: Mats): Ohot {
  const g = k.group(XB, 0, 0)
  streetX(k, g, 0, 80, M)
  // торговые ряды: одноэтажные лавки с навесами и вывесками
  const rowFac = k.texN(planks('#8a7458', { dir: 'v', n: 14, worn: 0.9, key: 'msk-row' }), 3, 1, { rough: 0.95 })
  const signs: [string, string][] = [
    ['МЯСО · ДИЧЬ', '#5a2a20'],
    ['ЗЕЛЕНЬ · ФРУКТЫ', '#2a4a2e'],
    ['РЫБА', '#2a3a4a'],
    ['МОЛОКО · МАСЛО', '#3a3a30'],
    ['ПТИЦА', '#5a3a20'],
    ['БАКАЛЕЯ', '#2a2a3a'],
  ]
  const zr = ROAD.z - ROAD.half - 2.2
  for (let j = 0; j < 6; j++) {
    const x = -28 + j * 9.4
    const r = k.group(x, 0, zr - 3.2, { parent: g })
    k.box(9.0, 3.6, 6.0, rowFac, 0, 0, 0, { parent: r })
    k.box(9.4, 0.15, 6.4, M.roof, 0, 3.6, 0, { parent: r })
    // открытые лавки: тёмный проём, прилавок с товаром
    k.box(6.0, 2.3, 0.05, k.mat('#1e1a16', { rough: 1 }), 0, 0.5, 3.03, { parent: r })
    k.box(6.2, 0.9, 0.6, M.wood, 0, 0, 3.3, { parent: r })
    for (let q = 0; q < 10; q++) k.ball(0.12, k.mat(['#c8a040', '#8a3a2a', '#6a8a3a', '#d8c8a0'][(q + j) % 4], { rough: 0.8 }), -2.6 + q * 0.58, 1.0, 3.35, { parent: r, seg: 8 })
    // навес-маркиза
    const aw = k.box(9.2, 0.06, 1.8, k.mat(j % 2 ? '#a8402a' : '#d8ccb0', { rough: 0.9, side: THREE.DoubleSide }), 0, 2.9, 3.6, { parent: r })
    aw.rotation.x = 0.3
    const [text, bg] = signs[j]
    const st = signTex('msk-sign-' + j, 4.6, 0.7, [{ text, size: 0.42, ls: 0.1, serif: true }], { bg, fg: '#efe2c0', border: '#c9a24a', worn: 0.5 })
    k.plane(5.2, 0.8, k.mat('#ffffff', { map: st, rough: 0.8 }), 0, 3.15, 3.06 + 0.002, { parent: r })
  }
  // церковь Параскевы Пятницы — за рядами
  const ch = k.group(14, 0, zr - 14, { parent: g })
  const wh = k.texN(plaster('#e6dccb', { worn: 0.4, key: 'msk-church' }), 2, 2, { rough: 0.9 })
  k.box(8, 9, 8, wh, 0, 0, 0, { parent: ch })
  k.box(4, 7, 4, wh, 0, 9, 0, { parent: ch })
  dome(k, ch, 0, 16, 0, 1.4, M.green, k.mat('#e6dccb', { rough: 0.9 }))
  // дома по сторонам рядов и Дом Союзов в глубине
  const facs = [k.texN(facadeTex('b1', '#c8b48a', 3, 5), 1, 1), k.texN(facadeTex('b2', '#d4c4a0', 4, 6, 'ГОСТИНИЦА'), 1, 1)]
  house(k, g, -40, zr - 6, 12, 12, 10, facs[0], M.roof)
  house(k, g, 40, zr - 6, 12, 12, 12, facs[1], M.roof)
  // за рядами — доходные дома, заполняют небо
  const facs2 = [k.texN(facadeTex('b3', '#c4b090', 4, 6), 1, 1), k.texN(facadeTex('b4', '#b8aa94', 5, 7, 'ТРАКТИР'), 1, 1), k.texN(facadeTex('b5', '#d0c0a4', 4, 5), 1, 1)]
  for (let j = 0; j < 7; j++) house(k, g, -36 + j * 12, zr - 15 - (j % 2) * 3, 11.6, 8, 13 + ((j * 5) % 4) * 2, facs2[j % 3], M.roof)
  // Дом Союзов (бывшее Благородное собрание): колоннада
  const ds = k.group(-12, 0, zr - 30, { parent: g })
  k.box(22, 13, 8, k.mat('#d8cdb4', { rough: 0.85 }), 0, 0, 0, { parent: ds })
  for (let c = 0; c < 8; c++) k.cyl(0.4, 0.45, 10, M.white, -8.4 + c * 2.4, 1.0, 4.4, { parent: ds, seg: 12 })
  k.extrude([[-10, 0], [10, 0], [0, 2.2]], 0.4, M.white, 0, 13, 4.8, { parent: ds })
  // задник неба над рядами
  k.plane(160, 50, k.glow('#ffffff', 1, skyFlat('b', '#b8c0c0', '#e8e0cc')), 0, 22, -60, { parent: g })
  // асфальтовый чан на колёсах у тротуара (на переднем плане)
  const cz = ROAD.z + ROAD.half + 1.05
  const cx = 10.5
  const pot = k.group(cx, 0.15, cz, { parent: g })
  const iron = k.mat('#1e1c1a', { rough: 0.5, metal: 0.5 })
  k.box(1.6, 0.7, 1.0, iron, 0, 0.35, 0, { parent: pot })
  for (const s of [-1, 1]) for (const sx of [-0.6, 0.6]) k.cyl(0.3, 0.3, 0.08, k.mat('#2a2622', { rough: 0.6 }), sx, 0.3, s * 0.55, { parent: pot, rx: 90, seg: 12 })
  k.cyl(0.62, 0.5, 0.65, iron, 0, 1.05, 0, { parent: pot, seg: 16 })
  k.cyl(0.6, 0.6, 0.02, k.mat('#0a0908', { rough: 0.2, metal: 0.3 }), 0, 1.66, 0, { parent: pot, seg: 16 })
  k.cyl(0.1, 0.1, 1.6, iron, -0.55, 1.0, -0.3, { parent: pot, seg: 8 })
  rod(k, [0.6, 1.5, 0], [1.3, 2.3, 0.2], 0.03, M.wood, pot, 5)
  const fire = k.box(0.9, 0.22, 0.02, k.glow('#ff8a3a', 0.9), 0, 0.42, 0.51, { parent: pot, cast: false })
  const fireLight = point(k, [XB + cx, 0.8, cz + 0.8], '#ff9a50', 2.2, 4.5, 1.6)
  const smoke: THREE.Sprite[] = []
  for (let j = 0; j < 9; j++) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDisc('#5a5450'), transparent: true, opacity: 0.4, depthWrite: false }))
    s.scale.set(1, 1, 1)
    g.add(s)
    smoke.push(s)
  }
  // свежий асфальт заплатой на тротуаре, бочка со смолой
  k.box(5.0, 0.012, 1.6, k.mat('#141210', { rough: 0.35 }), cx - 4.0, 0.15, cz, { parent: g, cast: false })
  k.cyl(0.32, 0.3, 0.85, k.mat('#2a2622', { rough: 0.6 }), cx + 2.0, 0.15, cz - 0.3, { parent: g })
  // фонари и тумба с афишами
  for (const x of [-30, -6, 18, 34]) {
    k.cyl(0.07, 0.11, 4.0, M.iron, x, 0.15, ROAD.z + ROAD.half + 0.4, { parent: g, seg: 8 })
    k.lathe([[0.001, 0], [0.16, 0], [0.22, 0.4], [0.05, 0.55], [0.001, 0.56]], M.iron, x, 4.15, ROAD.z + ROAD.half + 0.4, { parent: g })
  }
  k.bake(g)
  return { smoke, fire, fireLight }
}

// ───────────── C. Арбатская площадь ─────────────

interface Arbat {
  tram: THREE.Group
}

function partC(k: Kit, M: Mats): Arbat {
  const g = k.group(XC, 0, 0)
  // площадь мощёная целиком, тротуар у зрителя
  k.box(90, 0.06, 26, M.cob, 0, -0.06, -8, { parent: g })
  k.box(90, 0.15, 2.4, M.walk, 0, 0, ROAD.z + ROAD.half + 1.2, { parent: g })
  k.box(90, 0.17, 0.14, M.curb, 0, -0.02, ROAD.z + ROAD.half, { parent: g })
  // трамвайные пути «А» по бульварному кольцу
  const railM = k.mat('#8a867e', { rough: 0.3, metal: 0.85 })
  for (const z of [-3.2, -4.6, -6.6, -8.0]) k.box(90, 0.03, 0.08, railM, 0, 0.0, z, { parent: g, cast: false })
  // церковь Бориса и Глеба — в глубине площади
  const ch = k.group(-6, 0, -26, { parent: g })
  const wh = k.texN(plaster('#ece2cc', { worn: 0.35, key: 'msk-bg' }), 2, 2, { rough: 0.9 })
  k.box(12, 10, 10, wh, 0, 0, 0, { parent: ch })
  k.cyl(3.6, 3.6, 5, wh, 0, 10, 0, { parent: ch, seg: 16 })
  dome(k, ch, 0, 15, 0, 2.2, M.green, wh)
  for (const [x, z] of [[-4.2, 3.2], [4.2, 3.2]] as const) dome(k, ch, x, 10, z, 0.9, M.gold, wh)
  // колокольня рядом
  k.box(4, 16, 4, wh, -12, 0, -26, { parent: g })
  k.box(3, 5, 3, wh, -12, 16, -26, { parent: g })
  k.cyl(0.0, 1.8, 5, M.green, -12, 21, -26, { parent: g, seg: 8 })
  // ресторан «Прага» на углу Арбата (справа)
  const praga = k.texN(facadeTex('praga', '#d8cfb8', 3, 6, 'РЕСТОРАН «ПРАГА»', '#3a2a1e'), 1, 1, { rough: 0.9 })
  house(k, g, 22, -16, 16, 12, 13, praga, M.roof)
  // угловая башенка «Праги»
  k.cyl(2.2, 2.2, 15, k.mat('#d8cfb8', { rough: 0.9 }), 14.5, 0, -10.5, { parent: g, seg: 16 })
  k.cyl(0.0, 2.6, 3.5, M.roof, 14.5, 15, -10.5, { parent: g, seg: 16 })
  // электротеатр «Художественный» (слева): фронтон, афиши
  const cin = k.group(-26, 0, -14, { parent: g })
  const cinFac = k.texN(facadeTex('cin', '#cfc4aa', 2, 5), 1, 1, { rough: 0.9 })
  k.box(16, 9, 10, cinFac, 0, 0, 0, { parent: cin })
  k.extrude([[-8.4, 0], [8.4, 0], [0, 3.0]], 0.5, M.white, 0, 9, 5.2, { parent: cin })
  const cs = signTex('msk-cin', 6.4, 0.8, [{ text: 'ХУДОЖЕСТВЕННЫЙ', size: 0.5, ls: 0.12 }], { bg: '#1c1915', fg: '#efe2c0', border: '#c9a24a', worn: 0.4 })
  k.plane(9.6, 1.2, k.mat('#ffffff', { map: cs, rough: 0.8 }), 0, 7.4, 5.04, { parent: cin })
  for (const ax of [-5.5, 5.5]) {
    const af = canvasTex('msk-afisha' + ax, 128, 192, (ctx, w, h, rnd) => {
      ctx.fillStyle = '#e8dcc0'
      ctx.fillRect(0, 0, w, h)
      ctx.fillStyle = RED
      ctx.fillRect(0, 0, w, 40)
      fitText(ctx, ax < 0 ? 'КИНО' : 'СЕГОДНЯ', w / 2, 20, 26, w - 16, { color: '#efe2c0' })
      fitText(ctx, ax < 0 ? '«ПРИКЛЮЧЕНИЯ' : 'ДРАМА', w / 2, 80, 18, w - 12)
      fitText(ctx, ax < 0 ? 'ЭЛЕКТРОНА»' : 'в 6 частях', w / 2, 106, 18, w - 12)
      stains(ctx, w, h, rnd, 5, 0.15, 0.3)
    })
    k.plane(1.4, 2.1, k.mat('#ffffff', { map: af, rough: 0.9 }), ax, 2.6, 5.04, { parent: cin })
  }
  // дома в глубине, задник неба
  const facs = [k.texN(facadeTex('c1', '#c8b8a0', 4, 6), 1, 1), k.texN(facadeTex('c2', '#bcb4a4', 3, 5, 'МОССЕЛЬПРОМ', '#7a2a20'), 1, 1)]
  house(k, g, 6, -40, 22, 10, 14, facs[0], M.roof)
  house(k, g, -34, -30, 14, 10, 11, facs[1], M.roof)
  house(k, g, 38, -30, 14, 10, 12, facs[0], M.roof)
  k.plane(170, 60, k.glow('#ffffff', 1, skyFlat('c', '#b0bcc0', '#e6dcc4')), 0, 26, -70, { parent: g })
  // тумба с афишами, газетный киоск
  k.cyl(0.6, 0.6, 2.6, k.mat('#d8ccb0', { rough: 0.9 }), -8, 0.15, ROAD.z + ROAD.half + 1.0, { parent: g, seg: 14 })
  k.cyl(0.0, 0.7, 0.5, M.green, -8, 2.75, ROAD.z + ROAD.half + 1.0, { parent: g, seg: 14 })
  k.bake(g)
  // трамвай «А»
  const tram = k.group(0, 0, -4.0, { parent: k.root })
  const tramM = k.mat(RED, { rough: 0.5 })
  k.box(10, 2.4, 2.3, tramM, 0, 0.5, 0, { parent: tram })
  k.box(10.2, 0.2, 2.4, k.mat('#2a2622', { rough: 0.6 }), 0, 2.9, 0, { parent: tram })
  k.box(9.6, 0.8, 2.34, k.mat('#ece6d6', { rough: 0.5 }), 0, 1.55, 0, { parent: tram })
  for (let w = 0; w < 7; w++) k.box(1.0, 0.7, 2.36, k.mat('#2e3236', { rough: 0.2, metal: 0.3 }), -3.9 + w * 1.3, 1.6, 0, { parent: tram })
  rod(k, [0, 3.1, 0], [-2.5, 5.2, 0], 0.03, M.iron, tram, 5)
  const tb = signTex('msk-tram', 1.2, 0.8, [{ text: 'А', size: 0.6 }], { bg: '#efe6d0', fg: INK, worn: 0.3 })
  k.plane(0.5, 0.36, k.mat('#ffffff', { map: tb, rough: 0.8 }), 4.6, 2.6, 1.18, { parent: tram })
  for (const wx of [-3.2, 3.2]) for (const s of [-1, 1]) k.cyl(0.38, 0.38, 0.1, M.iron, wx, 0.38, s * 0.75, { parent: tram, rx: 90, seg: 12 })
  k.bake(tram)
  // провод над путями
  const wireM = new THREE.LineBasicMaterial({ color: 0x241d18 })
  for (const z of [-3.9]) {
    const pts = [new THREE.Vector3(XC - 45, 5.4, z), new THREE.Vector3(XC + 45, 5.4, z)]
    k.root.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), wireM))
  }
  return { tram }
}

// ───────────── D. Пречистенский бульвар ─────────────

function partD(k: Kit, M: Mats): void {
  const g = k.group(XD, 0, 0)
  // проезд вдоль бульвара (у зрителя), бульвар за решёткой, дома за бульваром
  streetX(k, g, 0, 90, M, -26)
  const sand = k.texN(mud(), 8, 2, { rough: 1 })
  k.box(80, 0.04, 14, sand, 0, 0.15, -16, { parent: g })
  // чугунная решётка бульвара
  const fz = ROAD.z - ROAD.half - 1.2
  for (let x = -40; x <= 40; x += 0.22) k.box(0.022, 1.0, 0.022, M.iron, x, 0.15, fz, { parent: g, cast: false })
  for (const y of [0.3, 1.1]) k.box(80, 0.03, 0.03, M.iron, 0, 0.15 + y, fz, { parent: g, cast: false })
  // липы аллеей — два ряда
  const trunk = k.mat('#3a2e24', { rough: 1 })
  const leaf = k.mat('#5a6a44', { rough: 1 })
  for (const z of [-11, -21])
    for (let x = -26; x <= 38; x += 6.5) {
      const xx = x + (z === -21 ? 3 : 0)
      k.cyl(0.16, 0.24, 3.4, trunk, xx, 0.15, z, { parent: g, seg: 7 })
      k.ball(2.4, leaf, xx, 4.6, z, { parent: g, seg: 10, scale: [1, 0.85, 1] })
      k.ball(1.6, leaf, xx + 0.8, 5.8, z + 0.4, { parent: g, seg: 8 })
    }
  // скамьи вдоль аллеи
  for (let x = -30; x <= 30; x += 13) {
    const b = k.group(x, 0.19, -13.6, { parent: g })
    k.box(2.0, 0.05, 0.42, M.wood, 0, 0.42, 0, { parent: b })
    k.box(2.0, 0.42, 0.05, M.wood, 0, 0.5, -0.2, { parent: b })
    for (const s of [-1, 1]) k.box(0.06, 0.45, 0.42, M.iron, s * 0.85, 0, 0, { parent: b })
  }
  // памятник Гоголю: высокий постамент, сидящая сгорбленная фигура в шинели
  const mon = k.group(-33, 0.15, -8.6, { parent: g })
  const granite = k.mat('#5a564e', { rough: 0.6 })
  const bronze = k.mat('#3e3a2e', { rough: 0.4, metal: 0.6 })
  k.box(3.6, 0.5, 3.6, granite, 0, 0, 0, { parent: mon })
  k.box(2.6, 3.0, 2.6, granite, 0, 0.5, 0, { parent: mon })
  k.box(3.0, 0.3, 3.0, granite, 0, 3.5, 0, { parent: mon })
  // фигура: шинель конусом, голова опущена, длинный нос
  k.box(1.2, 0.5, 0.8, bronze, 0, 3.8, -0.1, { parent: mon })
  taper(k, [[0, 3.9, 0.1], [0, 4.6, 0.2], [0, 5.3, 0.15]], (t) => 0.65 - t * 0.35, bronze, { parent: mon, sides: 12 })
  k.ball(0.26, bronze, 0, 5.55, 0.35, { parent: mon, scale: [1, 1.1, 1] })
  k.cyl(0.04, 0.07, 0.22, bronze, 0, 5.52, 0.6, { parent: mon, rx: 70 })
  taper(k, [[-0.55, 5.0, 0.2], [-0.7, 4.3, 0.4], [-0.5, 3.9, 0.7]], 0.42, bronze, { parent: mon, sides: 10 })
  taper(k, [[0.4, 5.0, 0.2], [0.45, 4.4, 0.55], [0.15, 4.2, 0.75]], 0.32, bronze, { parent: mon, sides: 10 })
  // дома за бульваром и храм Христа Спасителя в конце аллеи
  const facs = [k.texN(facadeTex('d1', '#d0c4a8', 3, 5), 1, 1), k.texN(facadeTex('d2', '#c4b8a4', 4, 6), 1, 1)]
  for (let x = -36; x <= 36; x += 14) house(k, g, x, -32, 13, 8, 10 + ((x / 14) & 1) * 3, facs[((x / 14) & 1) as 0 | 1], M.roof)
  const hram = k.group(26, 0, -70, { parent: g })
  const wh = k.mat('#ece6d8', { rough: 0.85 })
  k.box(20, 18, 20, wh, 0, 0, 0, { parent: hram })
  k.cyl(7, 7, 7, wh, 0, 18, 0, { parent: hram, seg: 20 })
  k.lathe([[0.001, 0], [7.4, 0], [7.2, 3], [6, 6], [3.6, 8.2], [1, 9.2], [0.001, 9.4]], M.gold, 0, 25, 0, { parent: hram })
  k.cyl(0.6, 0.6, 3, M.gold, 0, 34, 0, { parent: hram, seg: 10 })
  for (const [x, z] of [[-8, 8], [8, 8], [-8, -8], [8, -8]] as const) dome(k, hram, x, 18, z, 1.6, M.gold, wh)
  k.plane(170, 60, k.glow('#ffffff', 1, skyFlat('d', '#a8b8c0', '#e8e0c8')), 0, 26, -100, { parent: g })
  // фонари вдоль проезда
  for (let x = -36; x <= 36; x += 12) {
    k.cyl(0.07, 0.11, 4.0, M.iron, x, 0.15, ROAD.z + ROAD.half + 0.4, { parent: g, seg: 8 })
    k.lathe([[0.001, 0], [0.16, 0], [0.22, 0.4], [0.05, 0.55], [0.001, 0.56]], M.iron, x, 4.15, ROAD.z + ROAD.half + 0.4, { parent: g })
  }
  k.bake(g)
}

// ───────────── люди и пролётка ─────────────

const STAND: Pose = { sit: false, lean: 0, twist: 0, bow: 0, head: [0, 0, 0], armL: ARMS.down, armR: ARMS.down }
/** Лоток на голове: доска с товаром, руки придерживают. */
const TRAY_ARMS: Pose = { armL: [150, -20, 140, 0], armR: [150, 20, 140, 0] }

/** Пролётка на участке: откуда — куда (x, z), поворот; кадр «cab». */
const CAB_PATHS: Record<string, { from: [number, number]; to: [number, number]; turn: number; frame: View3D }> = {
  // за мостом пролётка встаёт у тротуара — кадр сбоку (видны седоки)
  bridge: { from: [XA - 1.6, -8], to: [XA - 1.6, -25], turn: 90, frame: { at: [XA - 2.0, 1.7, -24.2], w: 5.6, h: 3.8, yaw: 84, pitch: 6 } },
  ohotny: { from: [XB - 4, ROAD.z - 1.4], to: [XB + 2, ROAD.z - 1.4], turn: 0, frame: { at: [XB + 1, 1.7, ROAD.z - 1.4], w: 7, h: 4.6, pitch: 8 } },
  arbat: { from: [XC - 10, -5.4], to: [XC - 4, -5.4], turn: 0, frame: { at: [XC - 5, 1.7, -5.4], w: 7, h: 4.6, pitch: 8 } },
  boul: { from: [XD - 12, ROAD.z - 1.2], to: [XD - 6, ROAD.z - 1.2], turn: 0, frame: { at: [XD - 7, 1.7, ROAD.z - 1.2], w: 7, h: 4.6, pitch: 8 } },
}

function people(k: Kit, P: { views: Record<string, View3D>; bridge: Bridge; ohot: Ohot; arbat: Arbat }): void {
  const C = cab(k, 0, 0, 0)
  const ostap = doll(k, OSTAP_DANDY, C.seatFar[0], C.seatFar[2], { sit: true, seat: C.seatY, turn: 90, armL: ARMS.lap, armR: [40, -10, 60, -20], head: [-20, 0, 0] }, { parent: C.root })
  const ipp = doll(k, IPPOLIT_BALD_HAT, C.seatNear[0], C.seatNear[2], { sit: true, seat: C.seatY, turn: 90, armL: ARMS.lap, armR: ARMS.lap, head: [30, -6, 0] }, { parent: C.root })
  const izv = doll(k, IZVOZCHIK16, C.box[0], C.box[2], { sit: true, seat: C.boxY, turn: 90, armL: [40, -6, 50, -10], armR: [40, -6, 50, -10], head: [0, 6, 0] }, { parent: C.root })
  for (const d of [ostap, ipp]) seatLegs(d, 70)
  seatLegs(izv, 60)
  izv.life = 0.6
  k.talker('ostap', ostap)
  k.talker('ipp', ipp)
  // кнут в руке извозчика
  rod(k, [0, -0.05, 0], [0, -0.1, 1.2], 0.01, k.mat('#2a2018', { rough: 0.6 }), izv.armR.c, 4)

  // ── Охотный ряд: лоточники, милиционер, беспризорные у чана ──
  const zr = ROAD.z - ROAD.half - 1.4
  const vendorsHome: [number, number][] = [
    [XB - 18, zr],
    [XB - 11, zr + 0.3],
    [XB - 6, zr + 0.2],
    [XB + 1, zr - 0.1],
    [XB + 6, zr],
  ]
  const looks = [LOTOCHNIK, LOTOCHNIK2, LOTOCHNIK, LOTOCHNIK2, LOTOCHNIK]
  const goods = ['#c8a040', '#d8c8a0', '#8a3a2a', '#6a8a3a', '#d8b860']
  const vendors = vendorsHome.map(([x, z], i) => {
    const d = doll(k, looks[i], x, z, { ...STAND, ...TRAY_ARMS, turn: 0 })
    d.root.position.y = 0.15
    const tray = k.group(0, 0.19, 0, { parent: d.head })
    k.box(0.7, 0.04, 0.5, k.mat('#8a6a48', { rough: 0.8 }), 0, 0, 0, { parent: tray })
    for (let q = 0; q < 8; q++) k.ball(0.06, k.mat(goods[i], { rough: 0.7 }), -0.26 + (q % 4) * 0.17, 0.07, -0.12 + Math.floor(q / 4) * 0.22, { parent: tray, seg: 6 })
    return d
  })
  const mil = doll(k, MILITSIONER, XB - 26, zr + 0.4, { ...STAND, turn: 90, armL: ARMS.back, armR: ARMS.back })
  mil.root.position.y = 0.15
  const cz = ROAD.z + ROAD.half + 1.05
  const kids = [
    doll(k, BESPRIZ, XB + 9.3, cz + 0.6, { sit: true, seat: 0.28, turn: 60, bow: 20, armL: ARMS.lap, armR: ARMS.lap, head: [0, -16, 0] }),
    doll(k, BESPRIZ2, XB + 11.7, cz + 0.7, { sit: true, seat: 0.3, turn: -50, bow: 16, armL: [40, -10, 60, -20], armR: ARMS.lap, head: [0, -20, 0] }),
    doll(k, BESPRIZ, XB + 10.6, cz + 1.0, { squat: true, turn: 180, bow: 30, armL: [50, -10, 40, 0], armR: [50, 10, 40, 0], head: [0, -10, 0] }),
  ]
  for (const d of kids) {
    d.root.position.y = 0.15
    seatLegs(d, 60)
  }
  // ── прохожие: Арбатская площадь и бульвар ──
  const walkers = [
    doll(k, PROHOZHIE[0], XC - 10, ROAD.z + ROAD.half + 1.4, { ...STAND, turn: 90 }),
    doll(k, PROHOZHIE[1], XD + 6, -13.6, { ...STAND, turn: -90 }),
    doll(k, PROHOZHIE[2], XC + 14, -10, { ...STAND, turn: -120 }),
  ]
  walkers[1].root.position.y = 0.19
  walkers[0].root.position.y = 0.15
  const walkLoop = (d: Doll, a: [number, number], b: [number, number], speed: number) => {
    const loop = async (j: number): Promise<void> => {
      const [x, z] = j % 2 ? b : a
      await d.walkTo(x, z, speed)
      await d.wait(1.5 + (j % 3))
      return loop(j + 1)
    }
    void loop(1)
  }
  walkLoop(walkers[0], [XC - 10, ROAD.z + ROAD.half + 1.4], [XC + 20, ROAD.z + ROAD.half + 1.4], 0.9)
  walkLoop(walkers[1], [XD + 6, -13.6], [XD - 24, -13.6], 0.7)
  walkLoop(walkers[2], [XC + 14, -10], [XC - 16, -12], 0.8)

  // ── флаги ──
  let cabKey = ''
  let cabT = 0
  let geese = false
  let geeseT = 0
  let trainOn = true
  let tramOn = true
  const camView = (f: Flags) => {
    const path = CAB_PATHS[f.cab ?? '']
    if (!path) return
    P.views.cab = path.frame
    P.views.ostap = path.frame
    P.views.ipp = path.frame
  }
  k.flagHooks.push((f: Flags) => {
    const key = CAB_PATHS[f.cab ?? ''] ? f.cab! : ''
    if (key !== cabKey) {
      cabKey = key
      cabT = 0
    }
    C.root.visible = !!key
    const seated = f.pair !== '0'
    ostap.root.visible = ipp.root.visible = seated
    const g2 = f.geese === '1'
    if (g2 && !geese) geeseT = 0
    geese = g2
    if (!geese) {
      vendors.forEach((d, i) => d.place(vendorsHome[i][0], vendorsHome[i][1], 0).set({ ...STAND, ...TRAY_ARMS, turn: 0 }))
      mil.place(XB - 26, zr + 0.4, 90).set({ ...STAND, turn: 90, armL: ARMS.back, armR: ARMS.back })
    }
    trainOn = f.train !== '0'
    P.bridge.train.visible = trainOn
    tramOn = f.tram !== '0'
    P.arbat.tram.visible = tramOn
    const crowd = f.crowd !== '0'
    for (const d of walkers) d.root.visible = crowd
    camView(f)
  })

  // ── покадрово ──
  k.anim((t, dt) => {
    // пролётка катит по участку (и стоит в конце пути)
    const path = CAB_PATHS[cabKey]
    if (path) {
      cabT += dt
      const L = Math.hypot(path.to[0] - path.from[0], path.to[1] - path.from[1])
      const d = Math.min(L, (cabKey === 'bridge' ? 3.4 : 2.2) * Math.max(0, cabT - 0.4))
      const p = d / L
      C.root.position.set(path.from[0] + (path.to[0] - path.from[0]) * p, 0, path.from[1] + (path.to[1] - path.from[1]) * p)
      C.root.rotation.y = path.turn * D2R
      rollCab(C, d, p < 1 ? 1 : 0)
    }
    // лоточники бегут «как гуси» врассыпную, милиционер лениво трусит следом
    if (geese) {
      geeseT += dt
      vendors.forEach((v, i) => {
        const dir = [-1, -0.5, 0.3, 0.8, 1.2][i]
        const run = Math.min(14, geeseT * 2.6)
        const x = vendorsHome[i][0] + dir * run + (i === 1 ? run * 0.6 : 0)
        const z = vendorsHome[i][1] + run * (i === 1 ? 0.5 : 0.25) + Math.sin(geeseT * 3 + i) * 0.2
        v.root.position.set(x, 0.15, z)
        v.v.turn = Math.atan2(dir + (i === 1 ? 0.6 : 0), 0.3) / D2R
        const ph = geeseT * 9 + i
        v.v.legL0 = Math.sin(ph) * 30
        v.v.legR0 = -Math.sin(ph) * 30
        v.v.bow = 12
      })
      const mx = XB - 26 + Math.min(16, geeseT * 1.1)
      mil.root.position.set(mx, 0.15, zr + 0.4 + Math.min(2, geeseT * 0.12))
      mil.v.turn = 80
      const mp = geeseT * 5
      mil.v.legL0 = Math.sin(mp) * 18
      mil.v.legR0 = -Math.sin(mp) * 18
    }
    // беспризорные вдыхают дым; дым от чана
    kids.forEach((d, i) => (d.v.headX = -16 + Math.sin(t * 0.8 + i * 2) * 6))
    P.ohot.smoke.forEach((s, i) => {
      const q = (t * 0.18 + i / P.ohot.smoke.length) % 1
      s.position.set(10.5 + Math.sin(q * 6 + i) * 0.4 + q * 1.2, 1.8 + q * 4.5, ROAD.z + ROAD.half + 1.05 - q * 0.8)
      const sc = 0.6 + q * 2.4
      s.scale.set(sc, sc, 1)
      s.material.opacity = 0.42 * (1 - q)
    })
    P.ohot.fireLight.intensity = 2.2 * (1 + 0.15 * Math.sin(t * 13) + 0.1 * Math.sin(t * 29))
    ;(P.ohot.fire.material as THREE.MeshBasicMaterial).opacity = 0.8 + 0.15 * Math.sin(t * 17)
    // состав ползёт по мосту; трамвай идёт по кольцу
    if (trainOn) P.bridge.train.position.x = ((t * 3) % 60) - 30
    if (tramOn) P.arbat.tram.position.x = XC + (((t * 2.4) % 110) - 55)
  })
}

// ───────────── гл. XVII: Лиза одна на бульваре ─────────────

/** Ближний тротуар у Пречистенского бульвара: по нему идёт Лиза; торговка — у фонаря. */
const LZ = { z: ROAD.z + ROAD.half + 1.05, torgX: XD + 3.6 }

/** Бутерброд с вареной колбасой: ломоть хлеба, кружки колбасы. */
function buterbrod(k: Kit, parent: THREE.Object3D, x: number, y: number, z: number, ry = 0): THREE.Group {
  const g = k.group(x, y, z, { parent, ry })
  k.box(0.11, 0.02, 0.075, k.mat('#d8b878', { rough: 0.9 }), 0, 0, 0, { parent: g, cast: false })
  k.box(0.1, 0.004, 0.066, k.mat('#a8743a', { rough: 0.9 }), 0, 0.0005, 0, { parent: g, cast: false })
  for (const dx of [-0.025, 0.022]) k.cyl(0.03, 0.03, 0.008, k.mat('#cf8a84', { rough: 0.6 }), dx, 0.02, 0, { parent: g, cast: false, seg: 12 })
  return g
}

function lizaAlone(k: Kit, views: Record<string, View3D>): void {
  const STAND17: Pose = { sit: false, lean: 0, twist: 0, bow: 0, head: [0, 0, 0], armL: ARMS.down, armR: ARMS.down }
  const liza = doll(k, LIZA_CAP, XD - 12, LZ.z, { ...STAND17, turn: 90 })
  liza.root.position.y = 0.15
  liza.root.visible = false
  k.talker('liza', liza)
  // бутерброд — в руке, когда куплен
  const bite = buterbrod(k, liza.armR.c, 0, -0.08, 0.05, 90)
  bite.visible = false
  // торговка с лотком на ремне
  const torg = doll(k, TORGOVKA, LZ.torgX, LZ.z + 0.35, { ...STAND17, turn: -70, armL: [50, -12, 40, -20], armR: [50, -12, 40, -20], head: [0, 8, 0] })
  torg.root.position.y = 0.15
  const tray = k.group(0, 0.24, 0.24, { parent: torg.torso })
  k.box(0.56, 0.04, 0.38, k.mat('#8a6a48', { rough: 0.8 }), 0, 0, 0, { parent: tray })
  for (const s of [-1, 1]) k.box(0.56, 0.06, 0.015, k.mat('#6a4a30', { rough: 0.8 }), 0, 0.04, s * 0.19, { parent: tray })
  k.box(0.5, 0.008, 0.32, k.mat('#ece6d6', { rough: 1 }), 0, 0.04, 0, { parent: tray, cast: false })
  for (let i = 0; i < 6; i++) buterbrod(k, tray, -0.17 + (i % 3) * 0.17, 0.055, -0.08 + Math.floor(i / 3) * 0.16, (i * 23) % 40 - 20)
  rod(k, [-0.26, 0.04, -0.17], [-0.12, 0.5, -0.28], 0.008, k.mat('#3a2a1e', { rough: 0.8 }), tray, 4)
  rod(k, [0.26, 0.04, -0.17], [0.12, 0.5, -0.28], 0.008, k.mat('#3a2a1e', { rough: 0.8 }), tray, 4)
  torg.root.visible = false

  type Walk = { from: number; to: number; speed: number; pose: Pose; turn: number }
  const W: Record<string, Walk> = {
    run: { from: XD - 11, to: XD - 3.5, speed: 1.7, pose: { bow: 8, head: [0, 10, 0] }, turn: 90 },
    slow: { from: XD - 4.5, to: XD + 0.4, speed: 0.5, pose: { bow: 6, head: [0, 18, 0], armL: ARMS.front, armR: ARMS.front }, turn: 90 },
    stop: { from: XD + 0.6, to: XD + 0.6, speed: 0.5, pose: { head: [0, -6, 0], armL: [30, 20, 60, -20], armR: [30, 20, 60, -20] }, turn: 30 },
    buy: { from: XD + 1.0, to: LZ.torgX - 0.75, speed: 0.6, pose: { bow: 8, armR: [62, -8, 24, -10], head: [0, 12, 0] }, turn: 80 },
    look: { from: LZ.torgX - 0.6, to: LZ.torgX - 0.6, speed: 0.5, pose: { armR: [50, -10, 70, -30], head: [-60, -4, 0] }, turn: 140 },
    go: { from: LZ.torgX - 0.4, to: XD + 11, speed: 0.9, pose: { armR: [40, -10, 70, -30] }, turn: 90 },
  }
  let key = ''
  let seq = 0
  k.flagHooks.push((f: Flags) => {
    torg.root.visible = f.torg === '1'
    const w = W[f.liza ?? '']
    const k2 = w ? f.liza! : ''
    if (k2 !== key) {
      key = k2
      const my = ++seq
      liza.root.visible = !!w
      if (w) {
        const cont = Math.abs(liza.root.position.x - w.from) < 1.5 && liza.root.visible
        if (!cont) liza.place(w.from, LZ.z, 90)
        liza.set({ ...STAND17, ...w.pose, turn: w.from === w.to ? w.turn : 90 })
        if (w.to !== w.from)
          void liza.walkTo(w.to, LZ.z, w.speed).then(() => {
            if (my === seq) void liza.pose({ ...w.pose, turn: w.turn }, 0.5)
          })
      }
    }
    bite.visible = ['buy', 'look', 'go'].includes(key)
    // кадр говорящей Лизы — там, где она остановится
    if (w) views.liza = { at: [w.to - 0.2, 1.45, LZ.z], w: 2.2, h: 1.8, yaw: key === 'go' ? 20 : 0, pitch: 5 }
  })
  // торговка зазывает, Лиза глотает слёзы; живые виды — следом за идущей Лизой
  k.anim((t) => {
    if (torg.root.visible) torg.v.headY = Math.sin(t * 0.5) * 25
    if (key === 'run' || key === 'slow') liza.v.headX = (key === 'run' ? 10 : 18) + Math.sin(t * 3.1) * 3
    if (key === 'run' || key === 'slow' || key === 'go') {
      const x = liza.root.position.x
      views.lizawalk.at = [x + 1.6, 1.5, LZ.z - 1.2]
      views.liza.at = [x + 0.3, 1.45, LZ.z]
    }
  })
}

// ───────────── гл. XXV: хозяин Москвы на Арбатской площади ─────────────

/** Где стоят: милиционер на посту, автобус у остановки, моссельпромщица, уличные часы, тумба (её ставит partC). */
const H25 = { milX: XC + 3.2, milZ: -0.9, busX: XC + 13.5, busZ: 0.35, mosX: XC - 5.4, mosZ: 2.75, clockX: XC + 6.2, clockZ: 3.3, tumbaX: XC - 8, tumbaZ: ROAD.z + ROAD.half + 1.0 }

/** Циферблат: без десяти шесть — «был уже шестой час». */
function clockTex(): THREE.CanvasTexture {
  return canvasTex('msk-clock25', 128, 128, (ctx, w, h) => {
    ctx.fillStyle = '#efe8d6'
    ctx.beginPath()
    ctx.arc(w / 2, h / 2, 60, 0, Math.PI * 2)
    ctx.fill()
    ctx.strokeStyle = INK
    ctx.lineWidth = 4
    ctx.stroke()
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2
      ctx.fillStyle = INK
      ctx.fillRect(w / 2 + Math.sin(a) * 50 - 2, h / 2 - Math.cos(a) * 50 - 2, 4, 4)
    }
    const hand = (a: number, len: number, wd: number) => {
      ctx.lineWidth = wd
      ctx.beginPath()
      ctx.moveTo(w / 2, h / 2)
      ctx.lineTo(w / 2 + Math.sin(a) * len, h / 2 - Math.cos(a) * len)
      ctx.stroke()
    }
    hand(((5 + 50 / 60) / 12) * Math.PI * 2, 30, 6)
    hand((50 / 60) * Math.PI * 2, 46, 4)
  })
}

function host25(k: Kit, views: Record<string, View3D>): void {
  const STAND25: Pose = { sit: false, lean: 0, twist: 0, bow: 0, head: [0, 0, 0], armL: ARMS.down, armR: ARMS.down }
  const W = 0.15
  // уличные часы на чугунном столбе
  const ck = k.group(H25.clockX, W, H25.clockZ)
  const iron = k.mat('#2a2826', { rough: 0.45, metal: 0.55 })
  k.cyl(0.07, 0.11, 2.9, iron, 0, 0, 0, { parent: ck, seg: 8 })
  k.cyl(0.36, 0.36, 0.16, iron, 0, 3.2, -0.08, { parent: ck, rx: 90, seg: 20 })
  const face = k.mat('#ffffff', { map: clockTex(), rough: 0.6 })
  for (const sgn of [1, -1]) k.plane(0.6, 0.6, face, 0, 3.2, sgn * 0.085, { parent: ck, ry: sgn > 0 ? 0 : 180 })
  k.ball(0.06, k.mat('#c9a24a', { rough: 0.3, metal: 0.8 }), 0, 3.6, 0, { parent: ck })
  // афиша на тумбе Арбатской площади
  const af = canvasTex('msk-tumba25', 128, 192, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#e8dcc0'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = RED
    ctx.fillRect(0, 0, w, 40)
    fitText(ctx, 'КИНО · СЕГОДНЯ', w / 2, 21, 22, w - 14, { color: '#efe2c0' })
    fitText(ctx, '«БУХТА', w / 2, 84, 26, w - 14, { font: SERIF })
    fitText(ctx, 'СМЕРТИ»', w / 2, 114, 26, w - 14, { font: SERIF })
    fitText(ctx, 'в 6, 8 и 10 ч.', w / 2, 156, 16, w - 20, { font: SERIF, weight: 400 })
    stains(ctx, w, h, rnd, 5, 0.15, 0.3)
  })
  k.plane(0.86, 1.3, k.mat('#ffffff', { map: af, rough: 0.9 }), H25.tumbaX, W + 1.45, H25.tumbaZ + 0.615)
  // автобус у остановки (вход — на задней площадке, к тротуару) и знак остановки
  const B = bus(k, { x: H25.busX, z: H25.busZ })
  B.root.visible = false
  k.cyl(0.04, 0.05, 2.4, iron, H25.busX + BUS.rear - 0.6, W, 1.95, { seg: 6 })
  const stopT = signTex('msk-stop25', 1.0, 0.6, [{ text: 'АВТОБУС', size: 0.22 }, { text: 'остановка', size: 0.16, serif: true, italic: true, weight: 400 }], { bg: '#e8dcc0', fg: INK, border: RED, worn: 0.3 })
  k.plane(0.55, 0.34, k.mat('#ffffff', { map: stopT, rough: 0.8, side: THREE.DoubleSide }), H25.busX + BUS.rear - 0.6, W + 2.2, 1.95)
  // люди: Остап, милиционер на посту, две дамы, моссельпромщица с лотком
  const ostap = doll(k, OSTAP_DANDY, XC, -9, { ...STAND25 })
  ostap.root.visible = false
  const mil = doll(k, MILITSIONER, H25.milX, H25.milZ, { ...STAND25, turn: 34, armL: ARMS.back, armR: ARMS.back })
  mil.root.visible = false
  const dama = doll(k, DAMA, 0, 0, { ...STAND25 })
  const dama2 = doll(k, DAMA2, 0, 0, { ...STAND25, armL: [40, -10, 70, -30] })
  for (const d of [dama, dama2]) d.root.visible = false
  k.box(0.22, 0.16, 0.08, k.mat('#3a2a2a', { rough: 0.6 }), 0, -0.2, 0.02, { parent: dama2.armL.c })
  const mos = doll(k, MOSSELPROM, H25.mosX, H25.mosZ, { ...STAND25, turn: 20, armL: [50, -12, 40, -20], armR: [50, -12, 40, -20], head: [0, 6, 0] })
  mos.root.position.y = W
  mos.root.visible = false
  const tray = k.group(0, 0.24, 0.24, { parent: mos.torso })
  k.box(0.56, 0.04, 0.36, k.mat('#8a6a48', { rough: 0.8 }), 0, 0, 0, { parent: tray })
  const goods = ['#d8c8a0', '#c8321f', '#e6dcc4', '#5a7a9a']
  for (let i = 0; i < 12; i++) k.box(0.1, 0.03, 0.07, k.mat(goods[i % 4], { rough: 0.7 }), -0.2 + (i % 4) * 0.13, 0.04, -0.1 + Math.floor(i / 4) * 0.1, { parent: tray, cast: false })
  const trayT = signTex('msk-mossel25', 1.2, 0.2, [{ text: 'МОССЕЛЬПРОМ', size: 0.13, ls: 0.12 }], { bg: RED, fg: '#efe2c0' })
  k.plane(0.54, 0.09, k.mat('#ffffff', { map: trayT, rough: 0.8 }), 0, 0.0, 0.185, { parent: tray })
  rod(k, [-0.26, 0.04, -0.16], [-0.12, 0.48, -0.28], 0.008, k.mat('#3a2a1e', { rough: 0.8 }), tray, 4)
  rod(k, [0.26, 0.04, -0.16], [0.12, 0.48, -0.28], 0.008, k.mat('#3a2a1e', { rough: 0.8 }), tray, 4)
  k.talker('ostap', ostap)

  // ── места Остапа ──
  const doorX = H25.busX + BUS.rear + 0.25
  type S25 = { x: number; z: number; turn: number; pose: Pose; from?: [number, number]; speed?: number }
  const AT: Record<string, S25> = {
    cross: { x: XC + 0.6, z: -1.2, turn: 20, pose: { armL: ARMS.back, armR: ARMS.back, head: [0, -6, 0] }, from: [XC - 3.0, -12.5], speed: 1.1 },
    square: { x: XC + 0.6, z: -1.2, turn: 150, pose: { armL: ARMS.back, armR: ARMS.back, head: [0, -10, 0] } },
    mil: { x: H25.milX + 1.15, z: H25.milZ + 0.6, turn: -62, pose: { armL: ARMS.back, armR: [56, -16, 96, -30], head: [-6, 4, 16], bow: 8 }, from: [XC + 0.6, -1.2], speed: 1.0 },
    bus: { x: doorX - 0.2, z: 1.75, turn: 120, pose: { bow: 10, armL: ARMS.down, armR: [70, -20, 30, -10], head: [0, 10, 0] }, from: [H25.milX + 1.15, H25.milZ + 0.6], speed: 1.4 },
    raut: { x: XC + 4.2, z: -0.4, turn: -10, pose: { armL: [70, -40, 30, 0], armR: [70, 40, 30, 0], head: [0, -8, 0] }, from: [doorX - 0.2, 1.75], speed: 1.1 },
    chat: { x: H25.mosX + 0.95, z: H25.mosZ - 0.15, turn: -80, pose: { bow: 8, armL: ARMS.back, armR: [60, -10, 70, -30], head: [0, 6, 0] } },
    tired: { x: H25.clockX - 0.7, z: H25.clockZ - 0.35, turn: 30, pose: { armL: ARMS.down, armR: [150, -20, 140, -40], head: [0, -14, 0], lean: -3 }, from: [H25.mosX + 0.95, H25.mosZ - 0.15], speed: 0.8 },
    go: { x: XC + 30, z: H25.clockZ - 0.2, turn: 90, pose: { armL: ARMS.back, armR: ARMS.back }, from: [H25.clockX - 0.7, H25.clockZ - 0.35], speed: 1.3 },
  }
  let key = ''
  let seq = 0
  let busMode = ''
  let busT = 0
  k.flagHooks.push((f: Flags) => {
    const on = !!AT[f.host ?? '']
    mil.root.visible = mos.root.visible = on
    if (on) {
      mil.place(H25.milX, H25.milZ, 34).set({ ...STAND25, turn: 34, armL: ARMS.back, armR: ARMS.back })
      mil.root.position.y = 0
    }
    const bm = f.bus25 ?? ''
    if (bm !== busMode) {
      busMode = bm
      busT = 0
    }
    B.root.visible = bm === 'stop' || bm === 'go'
    dama.root.visible = bm === 'stop'
    dama2.root.visible = bm === 'stop'
    if (bm === 'stop') {
      dama.place(doorX + 0.25, 1.35, -60).set({ ...STAND25, turn: -60, legL: [40, 0, 40, 0], armL: [60, 20, 40, 0], armR: [40, -10, 30, 0] })
      dama.root.position.y = 0.42
      dama2.place(doorX - 0.9, 2.3, 100).set({ ...STAND25, turn: 100, armL: [40, -10, 70, -30], head: [0, 8, 0] })
      dama2.root.position.y = W
    }
    const k2 = AT[f.host ?? ''] ? f.host! : ''
    if (k2 === key) return
    const prev = key
    key = k2
    const my = ++seq
    const s = AT[k2]
    ostap.root.visible = !!s
    if (!s) return
    const pose: Pose = { ...STAND25, ...s.pose }
    const y = (z: number) => (z > ROAD.z + ROAD.half ? W : 0)
    if (s.from && prev !== '' && prev !== k2) {
      ostap.place(s.from[0], s.from[1], s.turn)
      ostap.root.position.y = y(s.from[1])
      ostap.set({ ...STAND25 })
      void ostap.walkTo(s.x, s.z, s.speed ?? 1.1).then(() => {
        if (seq === my) void ostap.pose({ ...pose, turn: s.turn }, 0.5)
      })
    } else if (s.from && prev === '' && k2 === 'cross') {
      ostap.place(s.from[0], s.from[1], s.turn)
      ostap.set({ ...STAND25 })
      void ostap.walkTo(s.x, s.z, s.speed ?? 1.1).then(() => {
        if (seq === my) void ostap.pose({ ...pose, turn: s.turn }, 0.5)
      })
    } else if (prev && Math.hypot(ostap.root.position.x - s.x, ostap.root.position.z - s.z) > 0.3) {
      ostap.set({ ...STAND25 })
      void ostap.walkTo(s.x, s.z, 2.0).then(() => {
        if (seq === my) void ostap.pose({ ...pose, turn: s.turn }, 0.5)
      })
    } else {
      ostap.place(s.x, s.z, s.turn).set({ ...pose, turn: s.turn })
      ostap.root.position.y = y(s.z)
    }
  })

  // ── покадрово ──
  const hp = new THREE.Vector3()
  k.anim((t, dt) => {
    if (!ostap.root.visible) return
    ostap.root.position.y = ostap.root.position.z > ROAD.z + ROAD.half ? W : 0
    // хозяин осматривается; подмигивает; разводит руками, принимая гостей; беседует
    if (key === 'square') ostap.v.headY = Math.sin(t * 0.7) * 40
    if (key === 'mil') ostap.v.headZ = 14 + Math.sin(t * 3) * 6
    if (key === 'raut') {
      ostap.v.headY = Math.sin(t * 0.6) * 30
      ostap.v.armL0 = 70 + Math.sin(t * 1.3) * 12
      ostap.v.armR0 = 70 + Math.sin(t * 1.3 + 1) * 12
    }
    if (key === 'chat') {
      ostap.v.armR0 = 60 + Math.sin(t * 2.2) * 20
      mos.v.headY = Math.sin(t * 0.9) * 10
      if (Math.sin(t * 2.7) > 0) mos.say(0.2)
    }
    if (key === 'mil') mil.v.headY = Math.sin(t * 0.5) * 10
    // автобус: дрожит мотором у остановки, отходит
    if (B.root.visible) {
      if (busMode === 'go') {
        busT += dt
        const d = Math.min(40, busT * busT * 0.7)
        B.root.position.x = H25.busX + d
        rollBus(B, d)
        shakeBus(B, t, 1)
      } else {
        B.root.position.x = H25.busX
        shakeBus(B, t, 0.35)
      }
    }
    // кадр «хозяина» — за Остапом
    ostap.head.getWorldPosition(hp)
    const v = views.host
    v.at = [hp.x, hp.y - 0.4, hp.z]
    v.w = 3.2
    v.h = 2.5
    v.yaw = 0
    v.pitch = 6
  })
  views.host = { at: [XC + 0.6, 1.4, -1.2], w: 3.2, h: 2.5, pitch: 6 }
  views.raut = { at: [XC + 3.0, 2.6, -3.5], w: 19, h: 10.5, pitch: 5 }
  views.glazki = { at: [H25.milX + 0.6, 1.5, H25.milZ + 0.3], w: 3.2, h: 2.4, yaw: 6, pitch: 4 }
  views.avtobus = { at: [doorX - 0.4, 1.6, 1.2], w: 5.4, h: 3.6, yaw: 12, pitch: 5 }
  views.mossel = { at: [H25.mosX + 0.45, 1.45, H25.mosZ - 0.1], w: 2.8, h: 2.2, yaw: -12, pitch: 5 }
  views.tumba25 = { at: [H25.tumbaX, 1.65, H25.tumbaZ + 0.6], w: 2.2, h: 2.4, pitch: 3 }
  views.chasy = { at: [H25.clockX, 3.1, H25.clockZ], w: 1.6, h: 1.4, yaw: 6, pitch: -4 }
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  day: {
    sky: ['#a6b6be', '#d6d8c8', '#efe4c8'],
    sun: { dir: [-0.45, 0.66, 0.6], color: '#fff0d6', power: 3.2 },
    hemi: { sky: '#eae4d2', ground: '#6a5a46', power: 1.3 },
    fog: { color: '#e2d8c2', density: 0.0045 },
    exposure: 1.2,
    sat: 0.44,
    clouds: { color: '#fffaf0', opacity: 0.45 },
    ink: '#20160e',
    paper: '#f2e2c0',
    vignette: 0.42,
  },
  sunday: {
    sky: ['#9ab0bc', '#d0d6cc', '#ece6d0'],
    sun: { dir: [0.3, 0.75, 0.58], color: '#fff4dc', power: 3.4 },
    hemi: { sky: '#e8e6d8', ground: '#6a5a46', power: 1.35 },
    fog: { color: '#e0dac6', density: 0.004 },
    exposure: 1.22,
    sat: 0.46,
    clouds: { color: '#fffaf0', opacity: 0.35 },
    vignette: 0.4,
  },
  // «карамельно-зеленое вечернее небо» (гл. XX)
  evening: {
    sky: ['#3a5048', '#8aa890', '#e8c890'],
    sun: { dir: [-0.7, 0.2, -0.68], color: '#ffb478', power: 1.6 },
    hemi: { sky: '#9ab0a0', ground: '#3a2e24', power: 1.1 },
    fog: { color: '#7a8a7a', density: 0.006 },
    exposure: 1.35,
    sat: 0.5,
    lit: true,
    vignette: 0.55,
  },
  night: {
    sky: ['#05080e', '#0c1420', '#18242e'],
    sun: { dir: [0.4, 0.6, 0.7], color: '#9ab0c8', power: 0.5 },
    hemi: { sky: '#34445a', ground: '#141210', power: 0.9 },
    fog: { color: '#0c1218', density: 0.01 },
    exposure: 1.6,
    sat: 0.4,
    stars: 0.5,
    lit: true,
    ink: '#06080a',
    paper: '#e2d4bc',
    vignette: 0.7,
  },
}

export const moscow3d: Scene3D = {
  id: 'moscow',
  title: 'Москва',
  fov: 30,
  shadow: { center: [XB, 1, -4], size: 30 },
  cast: [OSTAP_DANDY, IPPOLIT_BALD_HAT, IZVOZCHIK16, LOTOCHNIK, LOTOCHNIK2, MILITSIONER, BESPRIZ, BESPRIZ2, PROHOZHIE[0], PROHOZHIE[1], PROHOZHIE[2], LIZA_CAP, TORGOVKA, DAMA, DAMA2, MOSSELPROM],
  beasts: [CAB_HORSE],
  defaultTime: 'day',
  times,
  // живые виды (гл. XVII): камера идёт за Лизой вдоль бульвара; прочие виды на ходу не меняются
  liveViews: true,
  build(k) {
    const M = mats(k)
    const bridge = partA(k, M)
    const ohot = partB(k, M)
    const arbat = partC(k, M)
    partD(k, M)
    people(k, { views: moscow3d.views, bridge, ohot, arbat })
    lizaAlone(k, moscow3d.views)
    host25(k, moscow3d.views)
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(moscow3d.hotspots)) k.ball(0.1, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
    // тень и подсветка — там, куда смотрит камера (солнце одно на всю сцену: его тень — около Охотного ряда)
    const fills = [XA, XB, XC, XD].map((x) => point(k, [x, 6, 12], '#fff0dc', 2.0, 40, 1.0))
    k.timed.push((time, lit) => {
      for (const f of fills) f.intensity = lit ? 1.4 : time === 'night' ? 0.8 : 2.0
    })
  },
  views: {
    wide: { at: [XB, 3.0, -7], w: 24, h: 14, pitch: 7 },
    bridge: { at: [XA, 4.0, -20], w: 20, h: 13, pitch: 4 },
    panorama: { at: [XA, 12, -160], w: 110, h: 46, pitch: 3 },
    ohotny: { at: [XB, 3.0, -7], w: 24, h: 14, pitch: 7 },
    lotki: { at: [XB - 4, 1.6, -3.5], w: 14, h: 8, pitch: 8 },
    mil: { at: [XB - 18, 1.4, -4.5], w: 7, h: 5, pitch: 6 },
    chan: { at: [XB + 10.5, 1.1, ROAD.z + ROAD.half + 1.2], w: 5.2, h: 3.6, pitch: 12 },
    arbat: { at: [XC, 4.2, -12], w: 32, h: 18, pitch: 6 },
    praga: { at: [XC + 20, 6, -12], w: 20, h: 16, pitch: 4 },
    cinema: { at: [XC - 26, 5, -9], w: 18, h: 13, pitch: 4 },
    boulevard: { at: [XD, 3, -12], w: 34, h: 16, pitch: 6 },
    gogol: { at: [XD - 33, 3.6, -8.6], w: 5.6, h: 6.4, pitch: 6 },
    hram: { at: [XD + 26, 18, -70], w: 40, h: 34, pitch: 2 },
    // гл. XVII: Лиза у бульвара, торговка
    lizawalk: { at: [XD - 2.5, 1.5, LZ.z - 1.2], w: 10, h: 5.6, pitch: 6 },
    torgovka: { at: [LZ.torgX - 0.5, 1.25, LZ.z + 0.1], w: 3.4, h: 2.3, pitch: 6 },
    buterbrod: { at: [LZ.torgX + 0.05, 1.05, LZ.z + 0.62], w: 0.9, h: 0.7, yaw: -20, pitch: 34 },
    liza: { at: [XD, 1.45, LZ.z], w: 2.2, h: 1.8, pitch: 5 },
    // гл. XXV (пересчитывает host25)
    host: { at: [XC + 0.6, 1.4, -1.2], w: 3.2, h: 2.5, pitch: 6 },
    raut: { at: [XC + 3.0, 2.6, -3.5], w: 19, h: 10.5, pitch: 5 },
    glazki: { at: [XC + 3.8, 1.5, -0.6], w: 3.2, h: 2.4, yaw: 6, pitch: 4 },
    avtobus: { at: [XC + 9.4, 1.6, 1.2], w: 5.4, h: 3.6, yaw: 12, pitch: 5 },
    mossel: { at: [XC - 4.9, 1.45, 2.65], w: 2.8, h: 2.2, yaw: -12, pitch: 5 },
    tumba25: { at: [XC - 8, 1.65, 3.1], w: 2.2, h: 2.4, pitch: 3 },
    chasy: { at: [XC + 6.2, 3.1, 3.3], w: 1.6, h: 1.4, yaw: 6, pitch: -4 },
    // пролётка и седоки — пересчитываются по флагам
    cab: { at: [XB, 1.6, -4], w: 9, h: 6, pitch: 8 },
    ostap: { at: [XB, 1.6, -4], w: 9, h: 6, pitch: 8 },
    ipp: { at: [XB, 1.6, -4], w: 9, h: 6, pitch: 8 },
  },
  hotspots: {
    chan: [XB + 10.5, 1.4, ROAD.z + ROAD.half + 1.05],
    gogol: [XD - 33, 4.6, -8.3],
    praga: [XC + 22, 3.4, -10],
    hram: [XD + 26, 22, -60],
    panorama: [XA, 14, -190],
    buterbrod: [LZ.torgX + 0.08, 1.1, LZ.z + 0.62],
    // гл. XXV
    mossel: [XC - 5.4, 1.35, 3.0],
    tumba25: [XC - 8, 1.7, 3.12],
    chasy: [XC + 6.2, 3.35, 3.4],
  },
}
