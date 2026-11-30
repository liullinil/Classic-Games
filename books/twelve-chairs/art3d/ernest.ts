// Квартира Ивана Алексеевича под самой крышей девятиэтажного дома и лестница с площадкой девятого этажа — в объёме
// (глава XXIII «Авессалом Владимирович Изнуренков»; голого инженера на лестнице, водопадик и затопленную квартиру
// дописывает глава XXV «Разговор с голым инженером»).
// «Трехкомнатная квартира помещалась под самой крышей девятиэтажного дома. В ней, кроме письменного стола
// и воробьяниновского стула, было только трюмо. Солнце отражалось в зеркале и резало глаза»; «Он влез в ванну, облил
// себя водой из голубой эмалированной кружки и щедро намылился»; «Он выглянул в окно. На самом дне дворовой шахты
// играли дети»; «Дверь прищелкнула медным язычком американского замка и затворилась»; «Сквозь разноцветные стекла
// высоченного окна еле пробивался свет».
//
// Устройство. Дом стоит фасадом на улицу (фасад — плоскость z = 0, смотрит на зрителя, +Z): девять этажей, слева —
// лестничная клетка, вскрытая с торца, как в сцене varsonof (левой стены нет: виды yaw −90 — камера над двором слева
// смотрит на +X); площадки этажей — у задней стены (двери квартир — в стене вдоль лестницы и в задней), промежуточные —
// у фасада, против высоких окон с цветными стёклами («ромбами и квадратами»). Девятый этаж (верхний): на площадке —
// одна квартира («На площадке была только одна квартира»), её дверь обита клеёнкой, «американский замок» с медным
// язычком. Сама квартира — вскрыта спереди (фасада на девятом этаже нет), комнаты в ряд слева направо:
//   прихожая (вешалка, портфель-сундук инженера) · столовая (письменный стол, воробьяниновский стул; дверь в третью,
//   пустую комнату) · спальня (трюмо — «Солнце отражалось в зеркале»; узел, сапоги в газете, ночные туфли; окно во двор)
//   · кухня (раковина с краном, плита, дверь чёрного хода) · ванная (ванна на ножках, кран, голубая эмалированная кружка,
//   мыло, полотенце, зеркальце). Все окна квартиры — во двор: за домом — дворовая шахта, на её дне играют дети.
// Внизу у фасада — улица: тротуар, мостовая; по ней проезжает грузовик.
//
// Время: day (жаркий день: солнце со двора бьёт в окна квартиры, фасад и лестница в тени, по умолчанию) ·
//   stairs («сумеречная церковная тишина» лестницы: темнее, плотнее тени).
// Флаги:
//   ernest = wander (бродит по пустой квартире, в толстовке) | desk (прилёг на письменный стол) | jump (вскочил) |
//            mirror (голый у трюмо) | bathgo (идёт в ванную) | tub (в ванне, намыливается) | squat (присел у крана) |
//            finger (мизинец в кране) | kitchen (у кухонного крана) | back (зашлёпал в комнаты, к трюмо) | window (у окна:
//            «— Дворник!») | out (идёт в прихожую) | lean (на площадке: держит дверь, свесился вниз) | slip (поскользнулся)
//            | pull (тянет ручку) | pace (ходит по площадке) | listen (ухом к двери) | rub (трётся о стены) | push (ломает
//            дверь) | creep (крадётся вниз вдоль перил) | mid (на площадке между восьмым и девятым: «арлекин») | turn
//            (повернул в новый пролёт) | home (взлетел к себе) | dash (скачет вниз) | six (замер на площадке шестого) |
//            flee (взлетает на девятый) | cry (плачет, раскачиваясь) | butt (бодает стену) | spin (вертится на площадке)
//            | гл. XXV: sit (сидит на плитках у двери спиной к лестнице, держась за голову и раскачиваясь) | look («Голый
//            посмотрел на Остапа») | runin («с радостным воем вбежал в затопленную квартиру» — до ванной) | taps (закрывает
//            краны) | stand (стоит перед Остапом в столовой) | grieve (рассказывает, «то омрачаясь, то нервно смеясь») |
//            bucket (собирает воду ведром) | hear (бросил ведро и слушает) | bye (провожает до самой двери);
//   dress  = naked | clothed | wet («голый до пояса и в закатанных до колен мокрых брюках», гл. XXV) — переодеть
//            принудительно (без флага: в толстовке — wander, desk, jump; дальше голый);
//   key    = 1 — ключ в кармане мокрых штанов (гл. XXV);
//   ostap  = knock (днём стучит в запертую дверь) | climb (через две ступеньки — до седьмого этажа) | look («Он посмотрел
//            вверх») | wet (водопадик — прямо в глаза) | run (бросился наверх) | ask (на площадке девятого, у голого) |
//            laugh (за перилами от хохота) | nail (ногтем в щели американского замка) | in (в затопленную квартиру, к стулу)
//            | chair (сидит на стуле, поджав ноги) | tell (рассказывает про Миргород) | out (со стулом на площадке) | down
//            (уносит стул вниз по лестнице) — гл. XXV;
//   foam   = fresh (хлопья пены, «елочный дед») | dry (застывшая корка) | dirty («грязным и страшным»);  tears = 1;
//   door   = open (дверь квартиры открыта);  water = run (из кранов бежит вода);  flakes = 1 (хлопья на паркете);
//   footprints = 1 (мокрые следы на площадке и ступенях);  sun = 0 (без солнечного блика в трюмо);
//   ballet = out (барышня с балетным чемоданчиком выходит из квартиры восьмого этажа);  pram = 1 (внизу толкают вверх
//   колясочку);  woman = up (женщина поднимается к шестому этажу: «— Несносный мальчишка!»);  old = 1 (старушка на
//   площадке восьмого: «— Наследили…»);  kids = 0 (дети ушли со двора);  truck = go (по улице проезжает грузовик);
//   для гл. XXV: flood = 1 (вода по полу квартиры: в столовой водоворот и «белые бурунчики» у ножек стула, в спальне
//   «лебединым ходом» плывут ночные туфли), fall = 1 («водопадик грязной воды» из-под двери: по площадке девятого,
//   по маршу и струями вниз в пролёт до седьмого этажа).
// Эффекты: slam (дверь захлопнулась: «Стена задрожала»), gurgle (кран «захлебнулся»: дрожит), trickle (тонкая струйка),
//   bump (удар головой в стену); гл. XXV: drop (на голову Остапу падает тяжёлая капля), splash (водопадик хлещет
//   в глаза), hic (голый икает «с поразительной быстротой»).
// Виды: house (дом с улицы целиком), wide (девятый этаж: квартира и площадка), hall, dining, desk, chair, bedroom,
//   trumo, flakes, window (инженер у окна), shaft (дно дворовой шахты сверху), kitchen, ktap (кухонный кран), backdoor,
//   bath, tub, tap, mug, landing (площадка девятого сбоку), door (дверь квартиры), lock (американский замок), well
//   (пролёт сверху вниз), down (вся лестница вниз), stairs (верхние этажи сбоку), mid (площадка между 8 и 9), vitrage
//   (высоченное окно), floor8, floor6, pram, footprints, street (улица внизу, грузовик);
//   гл. XXV: pov (с верхней ступени — голый у двери, спиной), waterfall (вода по маршам и в пролёт с девятого до седьмого),
//   seven (площадка седьмого), splash (водопадик в глаза), threshold (вода из щели под дверью), whirl (водоворот в
//   столовой), burun (бурунчики у ножек стула), slippers (туфли плывут по пруду спальни), butts (окурки в углу), bucket
//   (инженер с ведром), bye (провожает до двери), pocket (ключ в кармане мокрых штанов);
//   говорящие ernest, ostap, woman, old — следуют за куклой (liveViews).
// Путь по лестнице — stairPath(с, по) (вверх — тот же путь наоборот); комнаты — ROOMS, проходы между ними — aptPath().
// (Разработка: ?hotdbg — красные бусины на местах меток.)

import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Doll, type DollLook, type Pose } from '../../../src/stage3d/doll'
import type { Flags, Kit, V3 } from '../../../src/stage3d/kit'
import { canvasTex, planks, plaster, softDisc, speckle, stains } from '../../../src/stage3d/textures'
import { BARYSHNYA, DEVOCHKA, ERNEST, ERNEST_BARE, MALCHIK, MAMASHA, STARUSHKA } from './cast/ch23'
import { ERNEST_WET, OSTAP_DANDY } from './cast/ch25'
import { rep, tm, wallX, wallZ } from './parts/cutaway'
import { chairMats, gambsChair } from './parts/gambs'
import { newsTex, seatLegs } from './parts/luggage'
import { rect, rod, soft, taper, type P2 } from './parts/shapes'
import { cobbleTex, fitText, slabTex, stoneHouse } from './parts/town'
import { Walker } from './parts/walker'

const D2R = Math.PI / 180
const SANS = "'Oswald Variable', 'Oswald', 'Arial Narrow', sans-serif"
const clamp01 = (x: number) => Math.min(1, Math.max(0, x))

// ───────────── размеры ─────────────

/** Этажи: высота, уровни площадок этажей (1…9) и промежуточных (1…8). */
const FH = 3.3
const NF = 9
const L = (k: number) => 0.9 + (k - 1) * FH
const MID = (k: number) => L(k) + FH / 2
const L9 = L(NF)
/** Потолок девятого этажа; плоская крыша с парапетом. */
const TOP = L9 + 3.2
const ROOF = TOP + 0.35
/** Толщина стен; правый край дома. */
const TW = 0.36
const HX1 = 18.26
/** Лестничная клетка: внутренние грани (x — от среза до стены квартир; z — от задней стены до фасада). */
const SX1 = 3.0
const SZ0 = -6.4
const SZ1 = -TW
/** Площадки этажей — у задней стены (до LAND_Z), промежуточные — у фасада (от MID_Z). */
const LAND_Z = -4.4
const MID_Z = -1.66
/** Марши: ближний A (вверх к фасаду) и дальний B (от фасада вверх); между ними — пролёт. */
const FA = { x0: 0.04, x1: 1.2 }
const FB = { x0: 1.86, x1: 2.98 }
const RISE = FH / 2 / 10
const RUN = (MID_Z - LAND_Z) / 9
const FAc = (FA.x0 + FA.x1) / 2
const FBc = (FB.x0 + FB.x1) / 2
/** Двери квартир: в стене вдоль лестницы (x = SX1) и в задней (z = SZ0). */
const DOOR = { z0: -5.9, z1: -4.9, h: 2.3 }
const DOORZ = (DOOR.z0 + DOOR.z1) / 2
const BDOOR = { x0: 0.75, x1: 1.75, h: 2.3 }
/** Окна лестницы — у промежуточных площадок; парадное. */
const SWIN = { x0: 0.5, x1: 2.5, y0: 0.35, y1: 3.05 }
const PDOOR = { x0: 0.85, x1: 2.15, h: 2.3 }
/** Квартира: комнаты в ряд (внутренние грани по X), перегородки; задняя стена — z = SZ0. */
const AX0 = SX1 + TW
const PART = 0.12
const ROOMS = {
  hall: { x0: AX0, x1: 5.3 },
  dining: { x0: 5.42, x1: 9.2 },
  bed: { x0: 9.32, x1: 13.0 },
  kitchen: { x0: 13.12, x1: 15.5 },
  bath: { x0: 15.62, x1: HX1 - TW },
}
/** Дверные проёмы в перегородках — у среза (z), высота. */
const PASS = { z0: -2.1, z1: -1.1, h: 2.2 }
const PASSZ = (PASS.z0 + PASS.z1) / 2
/** Окна квартиры во двор (середина по X, ширина), дверь в третью комнату, чёрный ход. */
const AWIN = [
  { x: 11.15, w: 1.3, y0: 0.8, h: 1.9 },
  { x: 14.7, w: 0.9, y0: 1.0, h: 1.5 },
  { x: 17.0, w: 0.7, y0: 1.5, h: 0.9 },
]
const DDOOR = { x0: 6.4, x1: 7.8, h: 2.4 }
const BACK = { x0: 13.3, x1: 14.1, h: 2.1 }
/** Мебель: письменный стол, стул, трюмо, ванна, раковина, плита. */
const DESK = { x: 8.1, z: -5.6, w: 1.4, d: 0.75, h: 0.78 }
const CHAIR = { x: 7.1, z: -4.95, turn: 40 }
const TRUMO = { x: ROOMS.bed.x0 + 0.04, z: -4.2 }
const TUB = { x0: 15.85, x1: 17.65, z0: -6.32, z1: -5.55, h: 0.62 }
const TUBX = (TUB.x0 + TUB.x1) / 2
const TUBZ = (TUB.z0 + TUB.z1) / 2
const SINK = { x: ROOMS.kitchen.x1 - 0.3, z: -4.6 }
/** Дворовая шахта за домом. */
const SHAFT = { x0: 9.2, x1: HX1, z0: -14.0, z1: SZ0 - TW }
/** Улица: тротуар, мостовая, ось грузовика. */
const WALK_Z = 3.0
const ROAD_Z = 12.5
const TRUCK_Z = 6.2

// ───────────── фактуры ─────────────

/** Обивка двери: клеёнка, простёганная ромбами, с медными гвоздиками. */
function paddingTex(): THREE.CanvasTexture {
  return canvasTex('ern-padding', 128, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#3e2620'
    ctx.fillRect(0, 0, w, h)
    const s = 32
    ctx.strokeStyle = 'rgba(16,8,6,0.6)'
    ctx.lineWidth = 2
    for (let i = -8; i < 16; i++) {
      ctx.beginPath()
      ctx.moveTo(i * s, 0)
      ctx.lineTo(i * s + h, h)
      ctx.moveTo(i * s + h, 0)
      ctx.lineTo(i * s, h)
      ctx.stroke()
    }
    ctx.fillStyle = 'rgba(255,230,190,0.07)'
    for (let i = 0; i < 40; i++) ctx.fillRect(rnd() * w, rnd() * h, 6, 18)
    for (let y = 0; y <= h; y += s)
      for (let x = (y / s) % 2 ? s / 2 : 0; x <= w; x += s) {
        ctx.fillStyle = '#d8b050'
        ctx.beginPath()
        ctx.arc(x, y, 2.6, 0, Math.PI * 2)
        ctx.fill()
      }
    ctx.strokeStyle = '#d8b050'
    ctx.lineWidth = 3
    ctx.strokeRect(4, 4, w - 8, h - 8)
  })
}

/** Метлахская плитка площадок. */
function tileTex(): THREE.CanvasTexture {
  return canvasTex('ern-tile', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#c9bca2'
    ctx.fillRect(0, 0, w, h)
    const n = 4
    const s = w / n
    for (let i = 0; i < n; i++)
      for (let j = 0; j < n; j++) {
        const x = i * s
        const y = j * s
        const c = s * 0.29
        ctx.fillStyle = (i + j) % 2 ? '#d6cab0' : '#c4b294'
        ctx.beginPath()
        ctx.moveTo(x + c, y)
        ctx.lineTo(x + s - c, y)
        ctx.lineTo(x + s, y + c)
        ctx.lineTo(x + s, y + s - c)
        ctx.lineTo(x + s - c, y + s)
        ctx.lineTo(x + c, y + s)
        ctx.lineTo(x, y + s - c)
        ctx.lineTo(x, y + c)
        ctx.fill()
        ctx.fillStyle = '#5a3a2e'
        ctx.beginPath()
        ctx.moveTo(x, y + c)
        ctx.lineTo(x + c, y)
        ctx.lineTo(x, y - c)
        ctx.lineTo(x - c, y)
        ctx.fill()
      }
    stains(ctx, w, h, rnd, 10, 0.18, 0.3)
    speckle(ctx, w, h, rnd, 2400, 0.1)
  })
}

/** Цветные стёкла: ромбы и квадраты — красное, синее, жёлтое, зелёное. */
function vitrageTex(): THREE.CanvasTexture {
  return canvasTex('ern-vitrage', 256, 256, (ctx, w, h) => {
    const cols = ['rgba(190,40,30,0.88)', 'rgba(40,70,150,0.88)', 'rgba(210,170,40,0.88)', 'rgba(50,120,70,0.88)', 'rgba(230,220,200,0.6)']
    const s = 32
    for (let i = 0; i < w / s; i++)
      for (let j = 0; j < h / s; j++) {
        ctx.fillStyle = cols[(i + j * 2) % 5]
        ctx.fillRect(i * s, j * s, s, s)
        ctx.fillStyle = cols[(i * 3 + j + 2) % 5]
        ctx.beginPath()
        ctx.moveTo(i * s + s / 2, j * s + 3)
        ctx.lineTo(i * s + s - 3, j * s + s / 2)
        ctx.lineTo(i * s + s / 2, j * s + s - 3)
        ctx.lineTo(i * s + 3, j * s + s / 2)
        ctx.fill()
      }
    ctx.strokeStyle = 'rgba(30,24,20,0.9)'
    ctx.lineWidth = 2.5
    for (let x = 0; x <= w; x += s) {
      ctx.beginPath()
      ctx.moveTo(x, 0)
      ctx.lineTo(x, h)
      ctx.stroke()
    }
    for (let y = 0; y <= h; y += s) {
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.lineTo(w, y)
      ctx.stroke()
    }
  })
}

/** Цветные пятна света (ромбы) — на полу площадки и на фигуре «арлекина». */
function patchTex(): THREE.CanvasTexture {
  return canvasTex('ern-patch', 128, 128, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h)
    const cols = ['rgba(255,80,60,0.95)', 'rgba(80,120,255,0.95)', 'rgba(255,220,80,0.95)', 'rgba(90,200,110,0.95)']
    for (let i = 0; i < 8; i++)
      for (let j = 0; j < 8; j++) {
        ctx.fillStyle = cols[(i + j * 3) % 4]
        ctx.globalAlpha = 0.6
        const cx = 8 + i * 16
        const cy = 8 + j * 16
        if ((i + j) % 2) ctx.fillRect(cx - 6, cy - 6, 12, 12)
        else {
          ctx.beginPath()
          ctx.moveTo(cx, cy - 7)
          ctx.lineTo(cx + 7, cy)
          ctx.lineTo(cx, cy + 7)
          ctx.lineTo(cx - 7, cy)
          ctx.fill()
        }
      }
    ctx.globalAlpha = 1
    const g = ctx.createRadialGradient(w / 2, h / 2, 6, w / 2, h / 2, w / 2)
    g.addColorStop(0, 'rgba(0,0,0,0)')
    g.addColorStop(1, 'rgba(0,0,0,1)')
    ctx.globalCompositeOperation = 'destination-out'
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    ctx.globalCompositeOperation = 'source-over'
  })
}

/** Стены дворовой шахты и задних фасадов: ряды окон по этажам (пролёт 2,6 × 3,3 м). */
function gridTex(): THREE.CanvasTexture {
  return canvasTex('ern-grid', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#b8ab92'
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 10, 0.25, 0.3)
    const ww = 90
    const wh = 130
    const x = (w - ww) / 2
    const y = 64
    ctx.fillStyle = '#d6ccb4'
    ctx.fillRect(x - 8, y - 8, ww + 16, wh + 14)
    ctx.fillStyle = '#2a2c2e'
    ctx.fillRect(x, y, ww, wh)
    const g = ctx.createLinearGradient(x, y, x + ww, y + wh)
    g.addColorStop(0, 'rgba(170,190,200,0.45)')
    g.addColorStop(1, 'rgba(60,70,80,0.1)')
    ctx.fillStyle = g
    ctx.fillRect(x, y, ww, wh)
    ctx.fillStyle = '#e2dccc'
    ctx.fillRect(x + ww / 2 - 3, y, 6, wh)
    ctx.fillRect(x, y + wh * 0.33, ww, 5)
    ctx.fillStyle = 'rgba(30,22,14,0.35)'
    ctx.fillRect(0, h - 10, w, 4)
    speckle(ctx, w, h, rnd, 1500, 0.1)
  })
}

/** Белый кафель ванной (до половины стены). */
function kafelTex(): THREE.CanvasTexture {
  return canvasTex('ern-kafel', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#9a968c'
    ctx.fillRect(0, 0, w, h)
    const s = 32
    for (let i = 0; i < w / s; i++)
      for (let j = 0; j < h / s; j++) {
        ctx.fillStyle = `rgb(${230 + rnd() * 14},${228 + rnd() * 12},${220 + rnd() * 10})`
        ctx.fillRect(i * s + 1.5, j * s + 1.5, s - 3, s - 3)
      }
    stains(ctx, w, h, rnd, 5, 0.12, 0.4)
  })
}

/** Зеркало трюмо: отражение комнаты — светлый проём окна, блик. */
function mirrorTex(): THREE.CanvasTexture {
  return canvasTex('ern-mirror', 128, 256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, w, h)
    g.addColorStop(0, '#b8c2c4')
    g.addColorStop(0.5, '#8a9496')
    g.addColorStop(1, '#a8b0ae')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    // отражённое окно
    ctx.fillStyle = '#f2eee2'
    ctx.fillRect(w * 0.18, h * 0.16, w * 0.46, h * 0.36)
    ctx.fillStyle = '#9aa2a0'
    ctx.fillRect(w * 0.39, h * 0.16, 5, h * 0.36)
    ctx.fillRect(w * 0.18, h * 0.28, w * 0.46, 4)
    // пол и стена
    ctx.fillStyle = 'rgba(90,60,40,0.5)'
    ctx.fillRect(0, h * 0.78, w, h * 0.22)
    // косой блик по стеклу
    ctx.fillStyle = 'rgba(255,255,255,0.25)'
    ctx.beginPath()
    ctx.moveTo(w * 0.6, 0)
    ctx.lineTo(w * 0.85, 0)
    ctx.lineTo(w * 0.25, h)
    ctx.lineTo(0, h)
    ctx.fill()
  })
}

/** Мокрый след босой ноги. */
function footTex(): THREE.CanvasTexture {
  return canvasTex('ern-foot', 64, 128, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h)
    ctx.fillStyle = 'rgba(40,30,20,0.85)'
    ctx.beginPath()
    ctx.ellipse(w / 2, h * 0.62, w * 0.3, h * 0.3, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.beginPath()
    ctx.ellipse(w / 2 + 2, h * 0.28, w * 0.26, h * 0.13, 0, 0, Math.PI * 2)
    ctx.fill()
    for (let i = 0; i < 5; i++) {
      ctx.beginPath()
      ctx.arc(w * 0.22 + i * w * 0.14, h * 0.1 + Math.abs(i - 1.5) * 2, 4.5 - i * 0.4, 0, Math.PI * 2)
      ctx.fill()
    }
  })
}

/** Водоворот: спираль пены на воде. */
function whirlTex(): THREE.CanvasTexture {
  return canvasTex('ern-whirl', 256, 256, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h)
    ctx.strokeStyle = 'rgba(250,248,240,0.75)'
    ctx.lineCap = 'round'
    for (let arm = 0; arm < 3; arm++) {
      ctx.beginPath()
      for (let i = 0; i < 120; i++) {
        const t = i / 120
        const a = arm * ((Math.PI * 2) / 3) + t * Math.PI * 3.2
        const r = 8 + t * 112
        const x = w / 2 + Math.cos(a) * r
        const y = h / 2 + Math.sin(a) * r
        if (i === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      ctx.lineWidth = 5
      ctx.stroke()
    }
    const g = ctx.createRadialGradient(w / 2, h / 2, 4, w / 2, h / 2, w / 2)
    g.addColorStop(0, 'rgba(40,50,60,0.5)')
    g.addColorStop(0.2, 'rgba(0,0,0,0)')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
  })
}

/** Мокрые следы по всей площадке — один лист (рисунок следов вразброс). */
function footsTex(): THREE.CanvasTexture {
  return canvasTex('ern-foots', 512, 384, (ctx, w, h, rnd) => {
    ctx.clearRect(0, 0, w, h)
    for (let i = 0; i < 26; i++) {
      const x = 30 + rnd() * (w - 60)
      const y = 30 + rnd() * (h - 60)
      ctx.save()
      ctx.translate(x, y)
      ctx.rotate(rnd() * Math.PI * 2)
      ctx.fillStyle = `rgba(40,30,20,${0.5 + rnd() * 0.35})`
      ctx.beginPath()
      ctx.ellipse(0, 6, 9, 15, 0, 0, Math.PI * 2)
      ctx.fill()
      ctx.beginPath()
      ctx.ellipse(1, -12, 8, 6, 0, 0, Math.PI * 2)
      ctx.fill()
      for (let t = 0; t < 5; t++) {
        ctx.beginPath()
        ctx.arc(-7 + t * 3.6, -21 + Math.abs(t - 1.5), 2.2, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.restore()
    }
  })
}

/** Бегущая грязная вода (гл. XXV): светлые струйки вдоль листа — сцена сдвигает рисунок, и вода «течёт». */
function flowTex(key: string): THREE.CanvasTexture {
  return canvasTex('ern-flow-' + key, 64, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#8e8670'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 26; i++) {
      const x = rnd() * w
      const y = rnd() * h
      const len = 30 + rnd() * 90
      ctx.strokeStyle = `rgba(240,236,222,${0.25 + rnd() * 0.45})`
      ctx.lineWidth = 1 + rnd() * 2.2
      ctx.beginPath()
      ctx.moveTo(x, y)
      ctx.bezierCurveTo(x + (rnd() - 0.5) * 8, y + len / 3, x + (rnd() - 0.5) * 8, y + (len * 2) / 3, x + (rnd() - 0.5) * 6, y + len)
      ctx.stroke()
    }
  })
}

/** Номер квартиры. */
function numTex(n: string): THREE.CanvasTexture {
  return canvasTex(`ern-num-${n}`, 64, 40, (ctx, w, h) => {
    ctx.fillStyle = '#efe9dc'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#1f3048'
    ctx.fillRect(4, 4, w - 8, h - 8)
    fitText(ctx, n, w / 2, h * 0.54, h * 0.62, w * 0.8, { color: '#f3eee2', weight: 700 })
  })
}

// ───────────── материалы ─────────────

interface Mats {
  facade: THREE.Material
  cut: THREE.Material
  core: THREE.Material
  lime: THREE.Material
  dado: THREE.Material
  stone: THREE.Material
  tile: THREE.Material
  iron: THREE.Material
  rail: THREE.Material
  frame: THREE.Material
  glass: THREE.Material
  vitrage: THREE.Material
  vitrageOut: THREE.Material
  brass: THREE.Material
  wood: THREE.Material
  woodD: THREE.Material
  trim: THREE.Material
  padding: THREE.Material
  paper: THREE.Material
  parquet: THREE.Material
  ceil: THREE.Material
  kafel: THREE.Material
  enamel: THREE.Material
  grid: THREE.Material
  dark: THREE.Material
  water: THREE.MeshStandardMaterial
}

function mats(k: Kit): Mats {
  return {
    facade: tm(k, rep(plaster('#c8ba9a', { worn: 0.55, key: 'ern-facade' }), 1 / 3.4), { rough: 0.95 }),
    cut: tm(k, rep(plaster('#b8aa8e', { worn: 0.4, key: 'ern-cut' }), 1 / 3), { rough: 0.95 }),
    core: k.mat('#b2a488', { rough: 0.95 }),
    lime: tm(k, rep(plaster('#d6d0c0', { worn: 0.6, key: 'ern-lime' }), 1 / 2.6), { rough: 0.95 }),
    dado: k.mat('#4e5e58', { rough: 0.55 }),
    stone: k.mat('#b0aa9e', { rough: 0.8 }),
    tile: tm(k, rep(tileTex(), 1 / 1.2), { rough: 0.5 }),
    iron: k.mat('#1e1c1a', { rough: 0.45, metal: 0.45 }),
    rail: k.mat('#4a2e1c', { rough: 0.4 }),
    frame: k.mat('#e4dac4', { rough: 0.6 }),
    glass: new THREE.MeshStandardMaterial({ color: '#2a3438', roughness: 0.12, metalness: 0.45, transparent: true, opacity: 0.55, depthWrite: false }),
    vitrage: new THREE.MeshBasicMaterial({ map: vitrageTex(), transparent: true, depthWrite: false, toneMapped: false }),
    vitrageOut: new THREE.MeshStandardMaterial({ map: vitrageTex(), color: '#7a7066', roughness: 0.2, metalness: 0.3 }),
    brass: k.mat('#c9a24a', { rough: 0.3, metal: 0.85 }),
    wood: k.mat('#6a4a2e', { rough: 0.55 }),
    woodD: k.mat('#3e2a1c', { rough: 0.55 }),
    trim: k.mat('#ddd2ba', { rough: 0.8 }),
    padding: tm(k, paddingTex(), { rough: 0.6 }),
    paper: tm(k, rep(plaster('#d8cdb0', { worn: 0.35, key: 'ern-wall' }), 1 / 2.4), { rough: 0.92 }),
    parquet: tm(k, rep(planks('#9a6a40', { dir: 'h', n: 14, worn: 0.3, key: 'ern-parquet' }), 1 / 2), { rough: 0.45 }),
    ceil: tm(k, rep(plaster('#e2dccc', { worn: 0.3, key: 'ern-ceil' }), 1 / 3), { rough: 0.95 }),
    kafel: tm(k, rep(kafelTex(), 1 / 1.2), { rough: 0.25 }),
    enamel: k.mat('#f0ece2', { rough: 0.18 }),
    grid: k.mat('#ffffff', { map: (() => {
      const t = gridTex()
      t.wrapS = t.wrapT = THREE.RepeatWrapping
      return t
    })(), rough: 0.95 }),
    dark: k.mat('#1a1716', { rough: 1 }),
    water: new THREE.MeshStandardMaterial({ color: '#b8d0d8', roughness: 0.05, metalness: 0.2, transparent: true, opacity: 0.55, depthWrite: false }),
  }
}

/** Плоскость с развёрткой в метрах (фактура пролёта 2,6 × 3,3 м ложится одинаково). */
function gridPlane(k: Kit, m: THREE.Material, w: number, h: number, x: number, y: number, z: number, ry = 0): THREE.Mesh {
  const g = new THREE.PlaneGeometry(w, h)
  const uv = g.attributes.uv as THREE.BufferAttribute
  for (let i = 0; i < uv.count; i++) uv.setXY(i, (uv.getX(i) * w) / 2.6, (uv.getY(i) * h) / FH)
  const mesh = new THREE.Mesh(g, m)
  mesh.position.set(x, y + h / 2, z)
  mesh.rotation.y = ry * D2R
  mesh.receiveShadow = true
  k.root.add(mesh)
  return mesh
}

// ───────────── дом ─────────────

interface House {
  /** Гл. XXV: рисунок бегущей воды (сдвигается каждый кадр). */
  flow: THREE.Texture[]
  fall: THREE.Group
  fallStreams: THREE.Mesh[]
  /** Гл. XXV: тяжёлая капля и водопадик, хлынувший Остапу в глаза. */
  drop: THREE.Mesh
  splash: THREE.Group
  spray: THREE.Sprite[]
  aptDoor: THREE.Group
  door8: THREE.Group
  patches: THREE.Mesh[]
  bulbs: { mesh: THREE.Mesh; light: THREE.PointLight | null }[]
}

function house(k: Kit, M: Mats): House {
  const g = k.group()
  // ── фасад на улицу: лестничная часть — до крыши, квартирная — до девятого этажа ──
  const holes: P2[][] = []
  for (let f = 1; f < NF; f++) for (let x = 4.0; x < HX1 - 1; x += 2.6) holes.push(rect(x, L(f) + 0.85, 1.15, 1.85))
  for (let f = 1; f < NF; f++) holes.push(rect(SWIN.x0, MID(f) + SWIN.y0, SWIN.x1 - SWIN.x0, SWIN.y1 - SWIN.y0))
  holes.push(rect(PDOOR.x0, 0.3, PDOOR.x1 - PDOOR.x0, PDOOR.h))
  wallX(k, 0, AX0, 0, TW, 0, ROOF + 0.9, M.facade, holes.filter((h) => h[0][0] < AX0), g)
  wallX(k, AX0, HX1, 0, TW, 0, L9 - 0.3, M.facade, holes.filter((h) => h[0][0] >= AX0), g)
  // торец справа — глухой (к нему примыкает соседний дом); задняя стена лестницы
  wallZ(k, HX1 - TW, TW, SZ0 - TW, -TW, 0, ROOF + 0.9, M.facade, [], g)
  const back: P2[][] = []
  for (let f = 1; f <= NF; f++) if (f < NF) back.push(rect(BDOOR.x0, L(f), BDOOR.x1 - BDOOR.x0, BDOOR.h))
  wallX(k, 0, SX1, SZ0, TW, 0, ROOF + 0.9, M.core, back, g)
  // правая стена на девятом этаже доходит до среза (фасада там нет)
  k.box(TW, ROOF - L9 + 0.6, TW, M.facade, HX1 - TW / 2, L9 - 0.3, -TW / 2, { parent: g })
  // стена квартир вдоль лестницы — с дверями на каждом этаже
  const inner: P2[][] = []
  for (let f = 1; f <= NF; f++) inner.push(rect(DOOR.z0, L(f), DOOR.z1 - DOOR.z0, DOOR.h))
  wallZ(k, SX1, TW, SZ0 - TW, -TW, 0, ROOF + 0.9, M.core, inner, g)
  // тело дома под квартирой: тёмный глухой короб за окнами
  k.box(HX1 - AX0 - TW - 0.04, L9 - 0.35, -SZ0 - TW - 0.04, M.dark, (AX0 + HX1 - TW) / 2, 0.02, (SZ0 - TW) / 2, { parent: g, cast: false })
  // перекрытия девятого этажа (срез спереди — сечение) и потолок
  k.box(HX1 - AX0 - 0.02, 0.3, -SZ0 + 0.01, M.cut, (AX0 + HX1) / 2, L9 - 0.3, SZ0 / 2 + 0.005, { parent: g })
  k.box(HX1 - AX0 - 0.02, 0.35, -SZ0 + 0.01, M.cut, (AX0 + HX1) / 2, TOP, SZ0 / 2 + 0.005, { parent: g })
  // задняя стена квартиры: окна во двор, дверь в третью комнату, чёрный ход
  const ah: P2[][] = AWIN.map((w) => rect(w.x - w.w / 2, L9 + w.y0, w.w, w.h))
  ah.push(rect(DDOOR.x0, L9, DDOOR.x1 - DDOOR.x0, DDOOR.h))
  ah.push(rect(BACK.x0, L9, BACK.x1 - BACK.x0, BACK.h))
  wallX(k, AX0, HX1 - TW, SZ0, TW, L9, TOP, M.core, ah, g)
  // перегородки комнат: проёмы у среза
  const parts = [ROOMS.hall.x1, ROOMS.dining.x1, ROOMS.bed.x1, ROOMS.kitchen.x1]
  for (const x of parts) wallZ(k, x, PART, SZ0, 0, L9, TOP, M.core, [rect(PASS.z0, L9, PASS.z1 - PASS.z0, PASS.h)], g)
  // лестничная клетка: перекрытие над девятым и пол чердака
  k.box(SX1 + TW, 0.4, -SZ0 + TW, M.core, (SX1 + TW) / 2, TOP + 0.02, (SZ0 - TW) / 2, { parent: g })
  // фундамент под первыми ступенями
  k.box(SX1 - 0.02, L(1) - 0.02, LAND_Z - SZ0 - 0.02, M.core, SX1 / 2, 0, (SZ0 + LAND_Z) / 2, { parent: g })
  k.box(SX1, 0.3, -SZ1 - MID_Z, M.core, SX1 / 2, 0, (MID_Z + SZ1) / 2, { parent: g })
  k.bake(g)

  // ── отделка лестницы: известь и крашеная панель ──
  const lg = k.group()
  const s = 0.006
  wallZ(k, SX1 - s - 0.02, 0.02, SZ0 + s, -TW - s, 0, TOP, M.lime, inner, lg, false)
  wallX(k, 0, SX1 - s, SZ0 + s + 0.02, 0.02, 0, TOP, M.lime, back, lg, false)
  wallX(k, 0, SX1 - s, -TW - s, 0.02, 0, TOP, M.lime, [...Array.from({ length: NF - 1 }, (_, i) => rect(SWIN.x0, MID(i + 1) + SWIN.y0, SWIN.x1 - SWIN.x0, SWIN.y1 - SWIN.y0)), rect(PDOOR.x0, 0.3, PDOOR.x1 - PDOOR.x0, PDOOR.h)], lg, false)
  for (let f = 1; f <= NF; f++) {
    k.box(0.012, 1.3, LAND_Z - SZ0 - 1.2, M.dado, SX1 - s - 0.028, L(f), (SZ0 + DOOR.z0 - 0.08) / 2 + 0.02, { parent: lg, cast: false })
    if (f < NF) {
      k.box(BDOOR.x0 - 0.12, 1.3, 0.012, M.dado, (BDOOR.x0 - 0.12) / 2 + 0.01, L(f), SZ0 + s + 0.028, { parent: lg, cast: false })
      k.box(SX1 - BDOOR.x1 - 0.14, 1.3, 0.012, M.dado, (SX1 + BDOOR.x1) / 2 + 0.05, L(f), SZ0 + s + 0.028, { parent: lg, cast: false })
    } else k.box(SX1 - 0.1, 1.3, 0.012, M.dado, SX1 / 2, L(f), SZ0 + s + 0.028, { parent: lg, cast: false })
  }
  k.bake(lg)
  // срез: торец лестничной клетки
  wallZ(k, -0.04, 0.04, SZ0 - TW, 0, 0, ROOF + 0.9, M.cut, [rect(SZ0, 0.3, SZ1 - SZ0, TOP - 0.3)], k.root, false)

  // ── площадки, марши, перила ──
  const sg = k.group()
  const slab = (x0: number, x1: number, z0: number, z1: number, top: number) => {
    k.box(x1 - x0, 0.2, z1 - z0, M.lime, (x0 + x1) / 2, top - 0.22, (z0 + z1) / 2, { parent: sg })
    k.extrude(rect(x0, -z1, x1 - x0, z1 - z0), 0.02, M.tile, 0, top, 0, { rx: -90, parent: sg, cast: false })
  }
  for (let f = 1; f <= NF; f++) slab(0, SX1, SZ0, LAND_Z, L(f))
  for (let f = 1; f < NF; f++) slab(0, SX1, MID_Z, SZ1, MID(f))
  const ang = Math.atan2(FH / 2, MID_Z - LAND_Z) / D2R
  const len = Math.hypot(FH / 2, MID_Z - LAND_Z)
  const flight = (x0: number, x1: number, yBottom: number, up: 1 | -1) => {
    const w = x1 - x0
    const xc = (x0 + x1) / 2
    for (let i = 0; i < 9; i++) {
      const z0 = up > 0 ? LAND_Z + i * RUN : MID_Z - (i + 1) * RUN
      const top = yBottom + (i + 1) * RISE
      k.box(w, RISE + 0.2, RUN + 0.03, M.stone, xc, top - RISE - 0.2, z0 + RUN / 2, { parent: sg })
    }
    const zc = (LAND_Z + MID_Z) / 2
    const sof = k.box(w - 0.02, 0.14, len - 0.3, M.lime, xc, yBottom + FH / 4 - 0.33, zc, { parent: sg, rx: up > 0 ? -ang : ang })
    sof.castShadow = true
  }
  for (let f = 1; f < NF; f++) {
    flight(FA.x0, FA.x1, L(f), 1)
    flight(FB.x0, FB.x1, MID(f), -1)
  }
  k.bake(sg)
  const rg = k.group()
  const rail = (x: number, z0: number, y0: number, z1: number, y1: number, n: number) => {
    for (let i = 0; i <= n; i++) {
      const t = i / n
      k.box(0.018, 0.88, 0.018, M.iron, x, y0 + (y1 - y0) * t, z0 + (z1 - z0) * t, { parent: rg })
    }
    rod(k, [x, y0 + 0.9, z0], [x, y1 + 0.9, z1], 0.028, M.rail, rg, 6)
  }
  const wellA = FA.x1 - 0.03
  const wellB = FB.x0 + 0.03
  for (let f = 1; f < NF; f++) {
    rail(wellA, LAND_Z + 0.1, L(f) + RISE, MID_Z - 0.05, MID(f), 9)
    rail(wellB, MID_Z - 0.05, MID(f) + RISE, LAND_Z + 0.1, L(f + 1), 9)
    rod(k, [wellA, MID(f) + 0.9, MID_Z], [wellB, MID(f) + 0.9, MID_Z], 0.028, M.rail, rg, 6)
    k.box(0.018, 0.88, 0.018, M.iron, (wellA + wellB) / 2, MID(f), MID_Z, { parent: rg })
    rod(k, [wellA, L(f + 1) + 0.9, LAND_Z + 0.1], [wellB, L(f + 1) + 0.9, LAND_Z + 0.1], 0.028, M.rail, rg, 6)
    k.box(0.018, 0.88, 0.018, M.iron, (wellA + wellB) / 2, L(f + 1), LAND_Z + 0.1, { parent: rg })
  }
  // верхняя площадка: перила над пролётом и над маршем A
  for (let i = 0; i <= 8; i++) k.box(0.018, 0.88, 0.018, M.iron, 0.08 + i * ((FB.x0 - 0.08) / 8), L9, LAND_Z + 0.06, { parent: rg })
  rod(k, [0.06, L9 + 0.9, LAND_Z + 0.06], [FB.x0, L9 + 0.9, LAND_Z + 0.06], 0.028, M.rail, rg, 6)
  k.bake(rg)

  // ── окна лестницы: высокие, с цветными стёклами; пятна цветного света на площадках ──
  const wg = k.group()
  const ww = SWIN.x1 - SWIN.x0
  const wh = SWIN.y1 - SWIN.y0
  const patches: THREE.Mesh[] = []
  const pm = new THREE.MeshBasicMaterial({ map: patchTex(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, opacity: 0.5 })
  for (let f = 1; f < NF; f++) {
    const y0 = MID(f) + SWIN.y0
    const z = -TW / 2
    const b = 0.07
    k.box(ww, b, 0.08, M.frame, SWIN.x0 + ww / 2, y0, z, { parent: wg })
    k.box(ww, b, 0.08, M.frame, SWIN.x0 + ww / 2, y0 + wh - b, z, { parent: wg })
    for (const x of [SWIN.x0 + b / 2, SWIN.x1 - b / 2]) k.box(b, wh, 0.08, M.frame, x, y0, z, { parent: wg })
    k.box(b * 0.7, wh, 0.06, M.frame, SWIN.x0 + ww / 2, y0, z, { parent: wg })
    for (const t of [0.22, 0.44, 0.62]) k.box(ww, b * 0.6, 0.06, M.frame, SWIN.x0 + ww / 2, y0 + wh * t, z, { parent: wg })
    k.plane(ww - 0.06, wh * 0.44 - 0.04, M.glass, SWIN.x0 + ww / 2, y0 + wh * 0.22, z - 0.01, { parent: wg })
    // цветные стёкла — верхняя половина «высоченного окна»
    k.plane(ww - 0.06, wh * 0.56 - 0.06, M.vitrage, SWIN.x0 + ww / 2, y0 + wh * 0.72, z - 0.014, { parent: wg, ry: 180 })
    k.plane(ww - 0.06, wh * 0.56 - 0.06, M.vitrageOut, SWIN.x0 + ww / 2, y0 + wh * 0.72, z - 0.006, { parent: wg })
    k.box(ww + 0.16, 0.05, 0.18, M.trim, SWIN.x0 + ww / 2, y0 - 0.05, 0.03, { parent: wg })
    const p = k.plane(2.0, 1.0, pm, SWIN.x0 + ww / 2, MID(f) + 0.012, (MID_Z + SZ1) / 2 + 0.05, { rx: -90 })
    p.renderOrder = 2
    patches.push(p)
  }
  // окна фасада (квартирные): рамы и стёкла одним листом на этаж
  for (let f = 1; f < NF; f++)
    for (let x = 4.0; x < HX1 - 1; x += 2.6) {
      k.box(1.15, 0.06, 0.08, M.frame, x + 0.575, L(f) + 0.85, -0.2, { parent: wg })
      k.box(1.15, 0.06, 0.08, M.frame, x + 0.575, L(f) + 2.64, -0.2, { parent: wg })
      k.box(0.05, 1.85, 0.06, M.frame, x + 0.575, L(f) + 0.85, -0.2, { parent: wg })
      k.box(1.3, 0.05, 0.18, M.trim, x + 0.575, L(f) + 0.8, 0.03, { parent: wg })
      k.box(1.4, 0.14, 0.08, M.trim, x + 0.575, L(f) + 2.75, 0.03, { parent: wg })
    }
  k.bake(wg)
  for (let f = 1; f < NF; f++) for (let x = 4.0; x < HX1 - 1; x += 2.6) k.plane(1.12, 1.82, M.glass, x + 0.575, L(f) + 1.775, -0.23)

  // ── двери квартир; дверь девятого этажа (американский замок) и восьмого (отсюда выходит барышня) ──
  const leafTpl = (g2: THREE.Group) => {
    k.box(0.06, DOOR.h - 0.02, DOOR.z1 - DOOR.z0 - 0.04, M.padding, 0, 0.01, 0, { parent: g2 })
    k.box(0.02, 0.06, 0.06, M.brass, -0.04, 1.02, (DOOR.z1 - DOOR.z0) / 2 - 0.14, { parent: g2 })
    k.cyl(0.022, 0.022, 0.03, M.brass, -0.045, 1.2, (DOOR.z1 - DOOR.z0) / 2 - 0.14, { parent: g2, rz: 90 })
  }
  const dg = k.group()
  for (let f = 1; f < NF - 1; f++) {
    const lf = k.group(SX1 + 0.05, L(f), DOORZ, { parent: dg })
    leafTpl(lf)
    const bl = k.group((BDOOR.x0 + BDOOR.x1) / 2, L(f), SZ0 - 0.02, { parent: dg, ry: 90 })
    k.box(0.06, BDOOR.h - 0.02, BDOOR.x1 - BDOOR.x0 - 0.04, M.padding, 0, 0.01, 0, { parent: bl })
    k.cyl(0.022, 0.022, 0.03, M.brass, -0.045, 1.2, 0.34, { parent: bl, rz: 90 })
  }
  // наличники
  for (let f = 1; f <= NF; f++) {
    k.box(0.04, 0.1, DOOR.z1 - DOOR.z0 + 0.2, M.woodD, SX1 - 0.03, L(f) + DOOR.h, DOORZ, { parent: dg })
    for (const z of [DOOR.z0 - 0.05, DOOR.z1 + 0.05]) k.box(0.04, DOOR.h, 0.1, M.woodD, SX1 - 0.03, L(f), z, { parent: dg })
    if (f < NF) {
      k.box(BDOOR.x1 - BDOOR.x0 + 0.2, 0.1, 0.04, M.woodD, (BDOOR.x0 + BDOOR.x1) / 2, L(f) + BDOOR.h, SZ0 + 0.03, { parent: dg })
      for (const x of [BDOOR.x0 - 0.05, BDOOR.x1 + 0.05]) k.box(0.1, BDOOR.h, 0.04, M.woodD, x, L(f), SZ0 + 0.03, { parent: dg })
    }
  }
  k.bake(dg)
  // дверь восьмого этажа — открывается (барышня выходит)
  const door8 = k.group(SX1 + 0.05, L(NF - 1), DOOR.z0 + 0.02)
  const leaf8 = k.group(0, 0, 0, { parent: door8 })
  leafTpl(leaf8)
  leaf8.children.forEach((c) => (c.position.z += (DOOR.z1 - DOOR.z0) / 2 - 0.02))
  k.plane(0.13, 0.08, k.mat('#ffffff', { map: numTex('33'), rough: 0.4 }), -0.038, 1.62, (DOOR.z1 - DOOR.z0) / 2 - 0.02, { parent: leaf8, ry: -90 })
  // дверь квартиры на девятом: открывается внутрь, в прихожую; «американский замок» — медный, с язычком
  const aptDoor = k.group(SX1 + 0.05, L9, DOOR.z0 + 0.02)
  const leaf9 = k.group(0, 0, 0, { parent: aptDoor })
  leafTpl(leaf9)
  leaf9.children.forEach((c) => (c.position.z += (DOOR.z1 - DOOR.z0) / 2 - 0.02))
  k.plane(0.13, 0.08, k.mat('#ffffff', { map: numTex('36'), rough: 0.4 }), -0.038, 1.62, (DOOR.z1 - DOOR.z0) / 2 - 0.02, { parent: leaf9, ry: -90 })
  // замок: накладная коробка с цилиндром (с площадки — скважина), язычок — в торце двери
  const lockZ = DOOR.z1 - DOOR.z0 - 0.14
  k.box(0.03, 0.1, 0.07, M.brass, -0.045, 1.32, lockZ, { parent: leaf9 })
  k.cyl(0.018, 0.018, 0.02, M.brass, -0.065, 1.34, lockZ, { parent: leaf9, rz: 90 })
  k.box(0.004, 0.012, 0.003, M.dark, -0.077, 1.34, lockZ, { parent: leaf9, cast: false })
  k.box(0.04, 0.02, 0.025, M.brass, 0.0, 1.32, DOOR.z1 - DOOR.z0 - 0.015, { parent: leaf9 })
  k.box(0.1, 0.12, 0.08, M.brass, 0.1, 1.3, lockZ, { parent: leaf9 })

  // ── каморка дворника не видна; парадное — двустворчатая дверь ──
  const pg = k.group()
  const pw = PDOOR.x1 - PDOOR.x0
  for (const sgn of [-1, 1]) k.box(pw / 2 - 0.02, PDOOR.h - 0.02, 0.06, M.wood, PDOOR.x0 + pw / 2 + sgn * (pw / 4), 0.3, -0.12, { parent: pg })
  k.box(pw + 0.6, 0.3, 0.5, M.stone, PDOOR.x0 + pw / 2, 0.0, 0.25, { parent: pg })
  k.box(pw + 0.8, 0.05, 0.9, k.mat('#4a5a56', { rough: 0.55, metal: 0.3 }), PDOOR.x0 + pw / 2, 0.3 + PDOOR.h + 0.3, 0.45, { parent: pg })
  k.bake(pg)

  // ── лампочки на шнурах над площадками (горят тускло) ──
  const bulbs: House['bulbs'] = []
  const glass = k.glow('#fff2c8')
  for (let f = 6; f <= NF; f++) {
    const top = f < NF ? L(f + 1) : TOP
    const y = top - 0.24
    rod(k, [1.5, y + 0.02, -5.4], [1.5, top - 0.02, -5.4], 0.005, M.iron, k.root, 4)
    const mesh = k.ball(0.04, glass, 1.5, y - 0.03, -5.4, { cast: false, seg: 10 })
    const light = f === NF || f === 6 ? new THREE.PointLight('#ffd8a0', 0, 7, 1.6) : null
    if (light) {
      light.position.set(1.5, y - 0.1, -5.2)
      k.root.add(light)
    }
    bulbs.push({ mesh, light })
  }

  // ── карниз, парапет, трубы ──
  const cg = k.group()
  k.box(HX1 + 0.3, 0.5, 0.5, M.trim, HX1 / 2, ROOF + 0.4, 0.15, { parent: cg })
  for (let f = 2; f <= NF; f++) k.box(AX0 + 0.05, 0.1, 0.08, M.trim, AX0 / 2, L(f) - 0.2, 0.04, { parent: cg })
  for (let f = 2; f < NF; f++) k.box(HX1 - AX0, 0.1, 0.08, M.trim, (AX0 + HX1) / 2, L(f) - 0.2, 0.04, { parent: cg })
  k.box(HX1, 0.3, -SZ0 + TW, k.mat('#5a6460', { rough: 0.6, metal: 0.2 }), HX1 / 2, ROOF, (SZ0 - TW) / 2, { parent: cg })
  const brick = k.mat('#7a4a3a', { rough: 0.9 })
  for (const [x, z] of [
    [6.0, -3.6],
    [12.5, -5.0],
    [16.6, -2.8],
  ] as const) {
    k.box(0.7, 1.6, 0.7, brick, x, ROOF + 0.3, z, { parent: cg })
    k.box(0.8, 0.12, 0.8, brick, x, ROOF + 1.9, z, { parent: cg })
  }
  k.bake(cg)
  // «водопадик грязной воды» (гл. XXV): из щели под дверью — по площадке девятого, вниз по маршам и площадкам
  // до седьмого этажа; струи льются в пролёт между маршами
  const fall = k.group()
  const flowMat = (key: string, rx: number, ry: number) => {
    const t = rep(flowTex(key), rx, ry)
    return new THREE.MeshStandardMaterial({ map: t, color: '#d8d0b8', emissive: new THREE.Color('#2e2a22'), roughness: 0.08, metalness: 0.15, transparent: true, opacity: 0.86, depthWrite: false })
  }
  const dirty = flowMat('land', 2, 1)
  const dirtyA = flowMat('a', 1, 3)
  const dirtyB = flowMat('b', 1, 3)
  const dirtyS = flowMat('s', 1, 8)
  const flow = [dirty, dirtyA, dirtyB, dirtyS].map((m) => m.map as THREE.Texture)
  k.box(SX1 - 0.3, 0.01, LAND_Z - SZ0 - 0.2, dirty, SX1 / 2, L9 + 0.03, (SZ0 + LAND_Z) / 2, { parent: fall, cast: false })
  k.box(0.55, 0.012, DOOR.z1 - DOOR.z0 - 0.06, dirty, SX1 - 0.28, L9 + 0.036, DOORZ, { parent: fall, cast: false })
  const flightSheet = (xc: number, w: number, base: number, up: 1 | -1) => {
    const sl = k.box(w, 0.01, len, up > 0 ? dirtyA : dirtyB, 0, 0, 0, { parent: fall, cast: false })
    sl.position.set(xc, base + FH / 4 + 0.03 - 0.005, (LAND_Z + MID_Z) / 2)
    sl.rotation.x = (up > 0 ? -ang : ang) * D2R
  }
  flightSheet(FBc, FB.x1 - FB.x0 - 0.06, MID(NF - 1), -1)
  flightSheet(FAc, FA.x1 - FA.x0 - 0.06, L(NF - 1), 1)
  flightSheet(FBc, FB.x1 - FB.x0 - 0.06, MID(NF - 2), -1)
  flightSheet(FAc, FA.x1 - FA.x0 - 0.06, L(NF - 2), 1)
  for (const f of [NF - 1, NF - 2]) k.box(SX1 - 0.3, 0.01, SZ1 - MID_Z - 0.2, dirty, SX1 / 2, MID(f) + 0.03, (MID_Z + SZ1) / 2, { parent: fall, cast: false })
  const fallStreams: THREE.Mesh[] = []
  for (const [x, z, r] of [
    [(FA.x1 + FB.x0) / 2, LAND_Z + 0.22, 0.05],
    [(FA.x1 + FB.x0) / 2 + 0.1, LAND_Z + 0.62, 0.04],
    [(FA.x1 + FB.x0) / 2 - 0.12, MID_Z - 0.2, 0.035],
  ]) {
    const st = k.cyl(r * 0.55, r * 0.8, L9 - L(7), dirtyS, x, L(7), z, { parent: fall, cast: false, seg: 10 })
    fallStreams.push(st)
  }
  for (const f of [7, 8]) k.box(SX1 - 0.6, 0.01, 1.2, dirty, SX1 / 2, L(f) + 0.03, LAND_Z - 0.7, { parent: fall, cast: false })
  fall.visible = false
  // тяжёлая капля и водопадик — «прямо в глаза ему хлынул с верхней площадки»
  const drop = k.ball(0.028, dirty, (FA.x1 + FB.x0) / 2, L(7) + 3, LAND_Z - 0.3, { cast: false, seg: 8, scale: [1, 1.5, 1] })
  drop.visible = false
  const splash = k.group((FA.x1 + FB.x0) / 2, L(7), LAND_Z - 0.12)
  k.cyl(0.035, 0.06, L9 - L(7) - 1.55, dirtyS, 0, 1.55, 0, { parent: splash, cast: false, seg: 10 })
  const spray: THREE.Sprite[] = []
  for (let i = 0; i < 9; i++) {
    const sp2 = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDisc('#e8e2d0'), transparent: true, opacity: 0.7, depthWrite: false, fog: false }))
    sp2.scale.set(0.12, 0.12, 1)
    splash.add(sp2)
    spray.push(sp2)
  }
  splash.visible = false
  return { aptDoor: leaf9, door8: leaf8, patches, bulbs, fall, fallStreams, drop, splash, spray, flow }
}

// ───────────── квартира ─────────────

interface Apt {
  /** Воробьяниновский стул (гл. XXV: на нём сидит Остап, его уносят). */
  chair: THREE.Group
  /** «Сонной рыбьей стайкой сбились в угол окурки» — на воде всплывают. */
  butts: THREE.Group
  whirl: THREE.Mesh
  burun: THREE.Group
  slippers: THREE.Group[]
  glare: THREE.Mesh
  flakes: THREE.Group
  streams: THREE.Mesh[]
  tubWater: THREE.Mesh
  flood: THREE.Group
  tapBath: THREE.Group
  clothes: THREE.Group
}

function apartment(k: Kit, M: Mats): Apt {
  const g = k.group()
  const y0 = L9
  // пол — паркет, в ванной и кухне — плитка; потолок
  const floor = (x0: number, x1: number, m: THREE.Material) => k.extrude(rect(x0, 0, x1 - x0, -SZ0), 0.03, m, 0, y0 + 0.012, 0, { rx: -90, parent: g, cast: false })
  floor(ROOMS.hall.x0, ROOMS.bed.x1 + PART / 2, M.parquet)
  floor(ROOMS.kitchen.x0 - PART / 2, ROOMS.bath.x1, M.tile)
  k.box(HX1 - TW - AX0, 0.02, -SZ0, M.ceil, (AX0 + HX1 - TW) / 2, TOP - 0.03, SZ0 / 2, { parent: g, cast: false })
  // стены: краска/побелка — задняя (с проёмами), боковые
  const ah: P2[][] = AWIN.map((w) => rect(w.x - w.w / 2, y0 + w.y0, w.w, w.h))
  ah.push(rect(DDOOR.x0, y0, DDOOR.x1 - DDOOR.x0, DDOOR.h))
  ah.push(rect(BACK.x0, y0, BACK.x1 - BACK.x0, BACK.h))
  wallX(k, AX0 + 0.006, HX1 - TW - 0.006, SZ0 + 0.026, 0.02, y0, TOP, M.paper, ah, g, false)
  wallZ(k, AX0 + 0.006, 0.02, SZ0 + 0.026, -0.01, y0, TOP, M.paper, [rect(DOOR.z0, y0, DOOR.z1 - DOOR.z0, DOOR.h)], g, false)
  wallZ(k, HX1 - TW - 0.026, 0.02, SZ0 + 0.026, -0.01, y0, TOP, M.paper, [], g, false)
  // кафель в ванной
  k.box(ROOMS.bath.x1 - ROOMS.bath.x0 - 0.06, 1.5, 0.012, M.kafel, (ROOMS.bath.x0 + ROOMS.bath.x1) / 2, y0, SZ0 + 0.045, { parent: g, cast: false })
  k.box(0.012, 1.5, -SZ0 - 0.1, M.kafel, ROOMS.bath.x1 - 0.04, y0, SZ0 / 2, { parent: g, cast: false })
  // плинтусы
  k.box(HX1 - TW - AX0 - 0.06, 0.1, 0.025, M.woodD, (AX0 + HX1 - TW) / 2, y0, SZ0 + 0.05, { parent: g, cast: false })
  // окна во двор: рамы, стёкла, подоконники
  for (const w of AWIN) {
    const x0 = w.x - w.w / 2
    const yb = y0 + w.y0
    k.box(w.w, 0.06, 0.08, M.frame, w.x, yb, SZ0 - TW / 2, { parent: g })
    k.box(w.w, 0.06, 0.08, M.frame, w.x, yb + w.h - 0.06, SZ0 - TW / 2, { parent: g })
    for (const x of [x0 + 0.03, x0 + w.w - 0.03, w.x]) k.box(0.06, w.h, 0.08, M.frame, x, yb, SZ0 - TW / 2, { parent: g })
    k.box(w.w + 0.12, 0.04, TW + 0.1, M.trim, w.x, yb - 0.04, SZ0 - TW / 2 + 0.05, { parent: g })
    k.plane(w.w - 0.06, w.h - 0.06, M.glass, w.x, yb + w.h / 2, SZ0 - TW / 2 - 0.01)
  }
  // третья комната за дверью столовой: пустая, со своим окном
  const r3 = { x0: ROOMS.dining.x0, x1: ROOMS.dining.x1, z0: -10.0 }
  k.box(r3.x1 - r3.x0, 0.02, r3.z0 - (SZ0 - TW) + 0.02, M.parquet, (r3.x0 + r3.x1) / 2, y0 - 0.008, (r3.z0 + SZ0 - TW) / 2, { parent: g, cast: false })
  wallX(k, r3.x0 - 0.1, r3.x1 + 0.1, r3.z0, 0.2, y0, TOP, M.paper, [rect(7.1 - 0.6, y0 + 0.85, 1.2, 1.8)], g)
  wallZ(k, r3.x0 - 0.12, 0.12, r3.z0, SZ0 - TW, y0, TOP, M.paper, [], g)
  wallZ(k, r3.x1, 0.12, r3.z0, SZ0 - TW, y0, TOP, M.paper, [], g)
  k.box(r3.x1 - r3.x0 + 0.2, 0.3, r3.z0 - (SZ0 - TW), M.ceil, (r3.x0 + r3.x1) / 2, TOP, (r3.z0 + SZ0 - TW) / 2, { parent: g })
  // створки двери в третью комнату — распахнуты
  for (const sgn of [-1, 1]) {
    const lf = k.group(sgn < 0 ? DDOOR.x0 + 0.02 : DDOOR.x1 - 0.02, y0, SZ0 - TW / 2, { parent: g, ry: sgn * -100 })
    k.box(0.68, DDOOR.h - 0.04, 0.04, M.trim, sgn * -0.34, 0.01, 0, { parent: lf })
  }
  k.bake(g)

  // ── прихожая: вешалка, портфель-сундук ──
  const hg = k.group()
  k.box(0.9, 0.06, 0.18, M.woodD, AX0 + 0.12, y0 + 1.75, -3.2, { parent: hg, ry: 90 })
  for (let i = 0; i < 3; i++) rod(k, [AX0 + 0.05, y0 + 1.72, -3.5 + i * 0.3], [AX0 + 0.16, y0 + 1.62, -3.5 + i * 0.3], 0.012, M.brass, hg, 5)
  soft(k, 0.62, 0.42, 0.24, 0.05, k.mat('#4a3424', { rough: 0.7 }), AX0 + 0.45, y0, -3.0, hg)
  k.box(0.2, 0.04, 0.04, M.brass, AX0 + 0.45, y0 + 0.43, -3.0, { parent: hg })
  k.bake(hg)

  // ── столовая: письменный стол, воробьяниновский стул ──
  const dg = k.group(DESK.x, y0, DESK.z)
  const dw = DESK.w
  k.box(dw, 0.05, DESK.d, M.wood, 0, DESK.h - 0.05, 0, { parent: dg })
  for (const sgn of [-1, 1]) {
    k.box(0.42, DESK.h - 0.05, DESK.d - 0.04, M.woodD, sgn * (dw / 2 - 0.22), 0, 0, { parent: dg })
    for (let i = 0; i < 3; i++) {
      k.box(0.38, 0.2, 0.012, M.wood, sgn * (dw / 2 - 0.22), 0.06 + i * 0.23, DESK.d / 2 - 0.01, { parent: dg, cast: false })
      k.box(0.08, 0.02, 0.02, M.brass, sgn * (dw / 2 - 0.22), 0.16 + i * 0.23, DESK.d / 2 + 0.005, { parent: dg, cast: false })
    }
  }
  k.box(dw - 0.1, 0.012, DESK.d - 0.12, k.mat('#3e5a3a', { rough: 0.9 }), 0, DESK.h, 0, { parent: dg, cast: false })
  k.bake(dg)
  const CM = chairMats(k)
  const chair = gambsChair(k, CHAIR.x, CHAIR.z, CHAIR.turn, { mats: CM })
  chair.group.position.y = y0
  // одежда инженера на стуле (после «Он разделся»)
  const clothes = k.group(CHAIR.x, y0 + 0.47, CHAIR.z, { ry: CHAIR.turn })
  soft(k, 0.44, 0.08, 0.38, 0.03, k.mat('#7d7a72', { rough: 1 }), 0, 0, 0.02, clothes)
  k.box(0.4, 0.5, 0.04, k.mat('#7d7a72', { rough: 1 }), 0, -0.02, -0.17, { parent: clothes, rx: -8 })
  k.box(0.14, 0.4, 0.05, k.mat('#3c3a38', { rough: 1 }), 0.12, -0.42, 0.22, { parent: clothes })
  clothes.visible = false

  // ── спальня: трюмо, узел, сапоги в газете, ночные туфли, окурки ──
  const tg = k.group(TRUMO.x, y0, TRUMO.z, { ry: 90 })
  k.box(0.9, 0.7, 0.36, M.wood, 0, 0, 0.18, { parent: tg })
  k.box(0.96, 0.04, 0.4, M.woodD, 0, 0.7, 0.18, { parent: tg })
  k.box(0.86, 1.9, 0.05, M.woodD, 0, 0.74, 0.03, { parent: tg })
  for (const sgn of [-1, 1]) k.cyl(0.04, 0.05, 1.9, M.wood, sgn * 0.48, 0.74, 0.06, { parent: tg, seg: 10 })
  k.ball(0.07, M.wood, 0, 2.72, 0.05, { parent: tg, scale: [2.2, 0.8, 0.6], seg: 10 })
  k.bake(tg)
  const mt = mirrorTex()
  const mirror = k.plane(0.74, 1.76, new THREE.MeshStandardMaterial({ map: mt, emissiveMap: mt, emissive: new THREE.Color('#ffffff'), emissiveIntensity: 0.35, roughness: 0.08, metalness: 0.3 }), 0, 0.74 + 0.95, 0.062, { parent: tg })
  mirror.receiveShadow = false
  // солнечный блик в зеркале — «резало глаза»
  const glare = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.7), new THREE.MeshBasicMaterial({ map: softDisc('#fffaf0'), transparent: true, opacity: 0.9, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, toneMapped: false }))
  glare.position.set(-0.08, 1.9, 0.075)
  tg.add(glare)
  // узел и сапоги в газете, ночные туфли
  k.ball(0.3, k.mat('#8a6a5a', { rough: 1 }), 12.2, y0 + 0.24, -5.8, { scale: [1.2, 0.8, 1.0], seg: 12 })
  soft(k, 0.4, 0.14, 0.22, 0.05, k.mat('#ffffff', { map: newsTex(), rough: 0.9 }), 11.6, y0 + 0.012, -5.9)
  const slippers: THREE.Group[] = []
  const wakeM = new THREE.MeshBasicMaterial({ color: '#f2eee2', transparent: true, opacity: 0.45, depthWrite: false, fog: false })
  for (const [x, z, a] of [
    [10.6, -5.2, 20],
    [10.85, -5.05, -10],
  ] as const) {
    const sl = k.group(x, y0 + 0.012, z, { ry: a })
    soft(k, 0.11, 0.05, 0.27, 0.03, k.mat('#6a3a3a', { rough: 0.9 }), 0, 0, 0, sl)
    // «лебединым ходом»: усы волны за носком
    for (const sgn of [-1, 1]) {
      const wv = new THREE.Mesh(new THREE.PlaneGeometry(0.012, 0.34), wakeM)
      wv.rotation.set(-Math.PI / 2, 0, sgn * 0.42)
      wv.position.set(sgn * 0.09, 0.012, -0.2)
      wv.visible = false
      wv.name = 'wake'
      sl.add(wv)
    }
    slippers.push(sl)
  }
  const butts = k.group(0, y0 + 0.02, 0)
  const buttM = k.mat('#f2ead6', { rough: 0.9 })
  const ashM = k.mat('#6a5a4a', { rough: 1 })
  for (let i = 0; i < 14; i++) {
    const b = k.group(12.68 + (i % 4) * 0.075 + Math.sin(i * 2.1) * 0.02, 0.008, -6.24 + Math.floor(i / 4) * 0.06 + Math.cos(i * 1.7) * 0.015, { parent: butts, ry: i * 26 })
    k.cyl(0.009, 0.009, 0.075, buttM, 0, 0, 0, { parent: b, rz: 90, cast: false, seg: 6 })
    k.cyl(0.0092, 0.0092, 0.016, ashM, -0.04, 0, 0, { parent: b, rz: 90, cast: false, seg: 6 })
  }
  // хлопья пены на паркете у трюмо
  const flakes = k.group()
  for (let i = 0; i < 14; i++) k.ball(0.03 + (i % 3) * 0.012, k.mat('#f6f2ea', { rough: 0.6 }), TRUMO.x + 0.7 + Math.sin(i * 2.3) * 0.45, y0 + 0.02, TRUMO.z + Math.cos(i * 1.7) * 0.5, { parent: flakes, scale: [1, 0.4, 1], seg: 7, cast: false })
  k.bake(flakes)
  flakes.visible = false

  // ── кухня: раковина с краном, плита, дверь чёрного хода (на крюке) ──
  const kg = k.group()
  k.box(0.6, 0.85, 0.5, M.trim, SINK.x, y0, SINK.z, { parent: kg, ry: 90 })
  k.box(0.52, 0.08, 0.42, M.enamel, SINK.x, y0 + 0.8, SINK.z, { parent: kg })
  k.box(0.012, 0.6, 0.7, M.kafel, ROOMS.kitchen.x1 - 0.02, y0 + 0.85, SINK.z, { parent: kg, cast: false })
  rod(k, [ROOMS.kitchen.x1 - 0.02, y0 + 1.15, SINK.z], [ROOMS.kitchen.x1 - 0.2, y0 + 1.15, SINK.z], 0.018, M.brass, kg, 6)
  rod(k, [ROOMS.kitchen.x1 - 0.2, y0 + 1.15, SINK.z], [ROOMS.kitchen.x1 - 0.2, y0 + 1.05, SINK.z], 0.016, M.brass, kg, 6)
  k.cyl(0.03, 0.03, 0.02, M.brass, ROOMS.kitchen.x1 - 0.12, y0 + 1.18, SINK.z, { parent: kg })
  // плита
  k.box(1.0, 0.8, 0.6, k.mat('#a86a4a', { rough: 0.9 }), 13.75, y0, -1.0 + -2.0, { parent: kg })
  k.box(1.04, 0.05, 0.64, M.iron, 13.75, y0 + 0.8, -3.0, { parent: kg })
  for (const x of [13.5, 14.0]) k.cyl(0.1, 0.1, 0.012, M.dark, x, y0 + 0.85, -3.0, { parent: kg, cast: false })
  // чёрный ход
  k.box(BACK.x1 - BACK.x0 - 0.04, BACK.h - 0.02, 0.05, M.woodD, (BACK.x0 + BACK.x1) / 2, y0, SZ0 - 0.06, { parent: kg })
  k.box(0.12, 0.02, 0.02, M.iron, BACK.x1 - 0.12, y0 + 1.2, SZ0 + 0.0, { parent: kg })
  k.bake(kg)
  const ktap = rod(k, [0, 0, 0], [0, -1, 0], 0.012, M.water, k.root, 6)
  ktap.position.set(ROOMS.kitchen.x1 - 0.2, y0 + 1.05, SINK.z)
  ktap.scale.set(1, 0.17, 1)

  // ── ванная: ванна на ножках, кран с ручками, кружка, мыло, полотенце, зеркальце ──
  const bg = k.group()
  const tl = TUB.x1 - TUB.x0
  const td = TUB.z1 - TUB.z0
  // корпус ванны: стенки (внутри — белая эмаль), закруглённый край
  k.box(tl, 0.06, td, M.enamel, TUBX, y0 + 0.14, TUBZ, { parent: bg })
  for (const sgn of [-1, 1]) {
    k.box(tl, TUB.h - 0.14, 0.05, M.enamel, TUBX, y0 + 0.14, TUBZ + sgn * (td / 2 - 0.025), { parent: bg })
    k.box(0.05, TUB.h - 0.14, td - 0.1, M.enamel, TUBX + sgn * (tl / 2 - 0.025), y0 + 0.14, TUBZ, { parent: bg })
  }
  rod(k, [TUB.x0, y0 + TUB.h, TUB.z1 - 0.02], [TUB.x1, y0 + TUB.h, TUB.z1 - 0.02], 0.03, M.enamel, bg, 10)
  for (const [x, z] of [
    [TUB.x0 + 0.1, TUB.z1 - 0.08],
    [TUB.x1 - 0.1, TUB.z1 - 0.08],
  ])
    k.ball(0.05, M.iron, x, y0 + 0.07, z, { parent: bg, scale: [1, 1.3, 1], seg: 8 })
  // мыло, кружка — голубая эмалированная, полотенце
  k.box(0.09, 0.03, 0.06, k.mat('#e8d8a0', { rough: 0.5 }), TUB.x0 + 0.3, y0 + TUB.h + 0.02, TUB.z1 - 0.02, { parent: bg })
  k.box(0.5, 0.7, 0.02, k.mat('#ece6da', { rough: 1 }), ROOMS.bath.x0 + 0.5, y0 + 1.0, SZ0 + 0.06, { parent: bg, cast: false })
  k.box(0.012, 0.34, 0.26, k.mat('#c8d2d8', { rough: 0.05, metal: 1 }), ROOMS.bath.x1 - 0.05, y0 + 1.45, -4.6, { parent: bg, cast: false })
  k.bake(bg)
  const mug = k.group(TUB.x0 + 0.55, y0 + TUB.h + 0.02, TUB.z1 - 0.02)
  k.cyl(0.042, 0.038, 0.09, k.mat('#4a7ab8', { rough: 0.25 }), 0, 0, 0, { parent: mug, seg: 14 })
  k.cyl(0.044, 0.044, 0.008, k.mat('#1e2a3a', { rough: 0.3 }), 0, 0.088, 0, { parent: mug, seg: 14 })
  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.026, 0.006, 5, 10, Math.PI), k.mat('#4a7ab8', { rough: 0.25 }))
  handle.position.set(0.045, 0.045, 0)
  handle.rotation.z = -Math.PI / 2
  mug.add(handle)
  // кран над ванной: трубка из стены, носик, две ручки-вертушки
  const tapBath = k.group(TUB.x1 - 0.12, y0 + TUB.h + 0.3, SZ0 + 0.04)
  rod(k, [0, 0, 0], [0, 0, 0.18], 0.018, M.brass, tapBath, 6)
  rod(k, [0, 0, 0.18], [0, -0.1, 0.2], 0.016, M.brass, tapBath, 6)
  for (const dx of [-0.08, 0.08]) {
    rod(k, [dx, 0.05, 0.04], [dx, 0.1, 0.04], 0.008, M.brass, tapBath, 5)
    k.box(0.06, 0.012, 0.012, M.brass, dx, 0.1, 0.04, { parent: tapBath })
  }
  const streams: THREE.Mesh[] = []
  const bst = rod(k, [0, 0, 0], [0, -1, 0], 0.012, M.water, tapBath, 6)
  bst.position.set(0, -0.1, 0.2)
  bst.scale.set(1, 0.22, 1)
  streams.push(bst, ktap)
  // вода в ванне (поднимается, когда течёт)
  const tubWater = k.box(tl - 0.12, 0.01, td - 0.12, M.water, TUBX, y0 + 0.22, TUBZ, { cast: false })
  // вода по полу (гл. XXV): лист на весь пол квартиры; в столовой — водоворот, у ножек стула — «белые бурунчики»
  const flood = k.group()
  k.box(HX1 - TW - AX0 - 0.1, 0.012, -SZ0 - 0.2, M.water, (AX0 + HX1 - TW) / 2, y0 + 0.04, SZ0 / 2 - 0.05, { parent: flood, cast: false })
  const whirl = new THREE.Mesh(new THREE.CircleGeometry(0.9, 32), new THREE.MeshBasicMaterial({ map: whirlTex(), transparent: true, depthWrite: false, opacity: 0.7, fog: false }))
  whirl.rotation.x = -Math.PI / 2
  whirl.position.set(CHAIR.x - 0.2, y0 + 0.058, CHAIR.z + 0.9)
  whirl.renderOrder = 3
  flood.add(whirl)
  const burun = k.group(CHAIR.x, y0 + 0.056, CHAIR.z, { parent: flood, ry: CHAIR.turn })
  const foamM = k.mat('#f4f0e6', { rough: 0.7 })
  for (const [x, z] of [
    [-0.21, 0.25],
    [0.21, 0.25],
    [-0.2, -0.27],
    [0.2, -0.27],
  ]) {
    const r = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.014, 5, 12), foamM)
    r.rotation.x = -Math.PI / 2
    r.position.set(x, 0, z)
    burun.add(r)
  }
  flood.visible = false
  return { chair: chair.group, butts, glare, flakes, streams, tubWater, flood, tapBath, clothes, whirl, burun, slippers }
}

// ───────────── двор, улица, соседи ─────────────

interface Outside {
  truck: THREE.Group
  wheels: THREE.Object3D[]
  ball: THREE.Mesh
  rope: THREE.Mesh
}

function outside(k: Kit, M: Mats): Outside {
  // ── дворовая шахта: глухие корпуса вокруг, ряды окон ──
  const sh = SHAFT
  const H = TOP + 0.4
  // задний фасад нашего дома (ниже квартиры) — лицом в шахту
  gridPlane(k, M.grid, sh.x1 - sh.x0, L9 - 0.3, (sh.x0 + sh.x1) / 2, 0, sh.z1 - 0.01, 180)
  // левое крыло (с третьей комнатой наверху), правое, дальний корпус
  gridPlane(k, M.grid, sh.z1 - sh.z0, H, sh.x0 + 0.01, 0, (sh.z0 + sh.z1) / 2, 90)
  gridPlane(k, M.grid, sh.z1 - sh.z0, H, sh.x1 - 0.01, 0, (sh.z0 + sh.z1) / 2, -90)
  gridPlane(k, M.grid, sh.x1 - sh.x0, H, (sh.x0 + sh.x1) / 2, 0, sh.z0 + 0.01, 0)
  const og = k.group()
  k.box(sh.x0 - AX0 + 1.6, L9 - 0.02, sh.z1 - sh.z0 - 0.04 + 3.2, M.facade, (AX0 - 1.6 + sh.x0) / 2, 0, (sh.z0 + sh.z1) / 2 - 1.6, { parent: og, cast: false })
  k.box(3.0, H, sh.z1 - sh.z0, M.facade, sh.x1 + 1.5, 0, (sh.z0 + sh.z1) / 2, { parent: og, cast: false })
  k.box(sh.x1 - sh.x0 + 6, H, 3, M.facade, (sh.x0 + sh.x1) / 2, 0, sh.z0 - 1.5, { parent: og, cast: false })
  // крыши корпусов
  const tin = k.mat('#5a6460', { rough: 0.6, metal: 0.2 })
  k.box(sh.x0 - AX0 + 1.6, 0.3, sh.z1 - sh.z0 + 3.2, tin, (AX0 - 1.6 + sh.x0) / 2, H, (sh.z0 + sh.z1) / 2 - 1.6, { parent: og })
  k.box(3.0, 0.3, sh.z1 - sh.z0, tin, sh.x1 + 1.5, H, (sh.z0 + sh.z1) / 2, { parent: og })
  k.box(sh.x1 - sh.x0 + 6, 0.3, 3, tin, (sh.x0 + sh.x1) / 2, H, sh.z0 - 1.5, { parent: og })
  // дно шахты: асфальт, бочка, дрова
  k.box(sh.x1 - sh.x0, 0.05, sh.z1 - sh.z0, k.mat('#5a564e', { rough: 1 }), (sh.x0 + sh.x1) / 2, 0, (sh.z0 + sh.z1) / 2, { parent: og, cast: false })
  k.cyl(0.32, 0.3, 0.85, k.mat('#4a3a2a', { rough: 0.9 }), sh.x1 - 0.8, 0.05, sh.z0 + 0.8, { parent: og })
  for (let i = 0; i < 5; i++) k.box(1.6, 0.18, 0.5, k.mat('#8a6a48', { rough: 1 }), sh.x0 + 1.3, 0.05 + i * 0.18, sh.z0 + 0.5, { parent: og })
  k.bake(og)
  // классики мелом
  const chalk = k.mat('#ece6d8', { rough: 1 })
  for (let i = 0; i < 6; i++) k.box(0.55, 0.004, 0.02, chalk, 13.0 + (i % 2) * 0.55, 0.055, -11.0 + Math.floor(i / 2) * 0.55, { cast: false })
  for (let i = 0; i < 4; i++) k.box(0.02, 0.004, 0.55, chalk, 12.72 + (i % 2) * 1.1, 0.055, -10.72 + Math.floor(i / 2) * 0.55, { cast: false })
  // мячик и скакалка
  const ball = k.ball(0.09, k.mat('#c8321f', { rough: 0.5 }), 15.6, 0.15, -9.6, { seg: 10 })
  const rope = new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.008, 4, 24, Math.PI), k.mat('#e8dcc0', { rough: 1 }))
  rope.position.set(11.6, 0.05, -10.8)
  k.root.add(rope)

  // ── улица перед фасадом: тротуар, мостовая ──
  const gr = k.group()
  const slab = tm(k, rep(slabTex(), 1 / 2), { rough: 0.9 })
  k.extrude(rect(-30, -WALK_Z, 70, WALK_Z), 0.15, slab, 0, 0.15, 0, { rx: -90, parent: gr, cast: false })
  k.box(70, 0.17, 0.2, M.stone, 5, 0, WALK_Z - 0.1, { parent: gr, cast: false })
  const cob = tm(k, rep(cobbleTex(), 1 / 2.2), { rough: 1 })
  k.extrude(rect(-30, -ROAD_Z, 70, ROAD_Z - WALK_Z), 0.05, cob, 0, 0, 0, { rx: -90, parent: gr, cast: false })
  k.extrude(rect(-30, -(ROAD_Z + 3), 70, 3), 0.15, slab, 0, 0.15, 0, { rx: -90, parent: gr, cast: false })
  // двор слева от дома (вскрытая лестница) — земля и забор
  const yard = tm(k, rep(plaster('#7a6a50', { worn: 0.9, key: 'ern-yard' }), 1 / 4), { rough: 1 })
  k.extrude(rect(-16, -0.2, 16, 14), 0.05, yard, 0, 0.02, 0, { rx: -90, parent: gr, cast: false })
  const board = k.mat('#6a5a46', { rough: 0.95 })
  for (let x = -12; x < -0.4; x += 0.2) k.box(0.16, 2.1 + Math.sin(x * 7) * 0.05, 0.04, board, x, 0, -0.1, { parent: gr })
  k.bake(gr)
  // соседи: справа — пятиэтажный, слева за двором — четырёхэтажный
  stoneHouse(k, { x0: HX1, w: 12, z: 0, floors: 5, fh: 3.4, plinth: 0.6, color: '#bcae90', trim: '#d8ccb0', roof: '#5a6460', wins: [1.0, 3.6, 6.2, 8.8], winW: 1.2, winH: 2.0, depth: 10, key: 'ern-right', sandrik: true, rise: 2.6 })
  stoneHouse(k, { x0: -78, w: 12, z: 0, floors: 4, fh: 3.4, plinth: 0.6, color: '#c4b496', trim: '#dcd0b6', roof: '#5a6460', wins: [1.0, 3.6, 6.2, 8.8], winW: 1.2, winH: 2.0, depth: 10, key: 'ern-left', open: 1, rise: 2.6 })

  // ── грузовик (АМО): капот, кабина, кузов с бортами ──
  const truck = k.group(-40, 0, TRUCK_Z)
  const tb = k.group(0, 0, 0, { parent: truck })
  const cabM = k.mat('#4a5442', { rough: 0.6 })
  k.box(1.4, 0.75, 1.0, cabM, 2.0, 0.75, 0, { parent: tb })
  k.box(0.06, 0.7, 0.9, k.mat('#2a2826', { rough: 0.6 }), 2.72, 0.78, 0, { parent: tb })
  k.box(1.0, 1.25, 1.6, cabM, 0.85, 0.7, 0, { parent: tb })
  k.box(1.1, 0.06, 1.7, k.mat('#2a2826', { rough: 0.6 }), 0.85, 1.95, 0, { parent: tb })
  k.box(2.9, 0.12, 1.9, k.mat('#6a5034', { rough: 0.9 }), -1.2, 0.85, 0, { parent: tb })
  for (const sgn of [-1, 1]) k.box(2.9, 0.45, 0.06, k.mat('#6a5034', { rough: 0.9 }), -1.2, 0.97, sgn * 0.92, { parent: tb })
  k.box(0.06, 0.45, 1.9, k.mat('#6a5034', { rough: 0.9 }), -2.62, 0.97, 0, { parent: tb })
  k.bake(tb)
  const wheels: THREE.Object3D[] = []
  for (const x of [2.1, -1.8])
    for (const sgn of [-1, 1]) {
      const w = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.18, 16), k.mat('#151312', { rough: 0.85 }))
      w.rotation.x = Math.PI / 2
      const wg = k.group(x, 0.42, sgn * 0.85, { parent: truck })
      wg.add(w)
      wheels.push(wg)
    }
  return { truck, wheels, ball, rope }
}

// ───────────── пена ─────────────

interface Foam {
  g: THREE.Mesh[]
  mats: { fresh: THREE.Material; dry: THREE.Material; dirty: THREE.Material }
  tears: THREE.Group
}

/** Хлопья пены на голой кукле: «шапка», «борода» (елочный дед), плечи, грудь, спина, руки. */
function foamOn(k: Kit, d: Doll): Foam {
  const s = d.h / 1.75
  const fresh = k.mat('#fbfaf6', { rough: 0.55 })
  const dry = k.mat('#ddd6c6', { rough: 0.95 })
  const dirty = k.mat('#9a8e7c', { rough: 1 })
  // хлопья одной части тела — одной сеткой
  const add = (parent: THREE.Object3D, pts: [number, number, number, number][]) => {
    const geos = pts.map(([x, y, z, r], i) => {
      const g = new THREE.SphereGeometry(r * s * (1 + (i % 3) * 0.08), 8, 6)
      g.scale(1, 0.85, 1)
      g.translate(x * s, y * s, z * s)
      return g
    })
    const merged = mergeGeometries(geos, false) ?? geos[0]
    const m = new THREE.Mesh(merged, fresh)
    m.castShadow = false
    m.receiveShadow = true
    parent.add(m)
    return m
  }
  const head = add(d.head, [
    // шапка пены на макушке
    [0, 0.13, 0, 0.07],
    [0.05, 0.11, 0.03, 0.05],
    [-0.05, 0.115, 0.02, 0.05],
    [0.02, 0.12, -0.05, 0.05],
    [-0.03, 0.1, -0.06, 0.045],
    // борода
    [0, -0.07, 0.085, 0.05],
    [0.04, -0.05, 0.08, 0.04],
    [-0.04, -0.05, 0.08, 0.04],
    [0, -0.11, 0.07, 0.045],
    [0.055, -0.0, 0.07, 0.03],
    [-0.055, -0.0, 0.07, 0.03],
  ])
  const torso = add(d.torso, [
    [0.1, 0.42, 0.04, 0.06],
    [-0.1, 0.42, 0.04, 0.06],
    [0.0, 0.36, 0.11, 0.06],
    [0.05, 0.28, 0.12, 0.05],
    [-0.04, 0.22, 0.13, 0.055],
    [0.03, 0.14, 0.13, 0.05],
    [-0.05, 0.06, 0.12, 0.045],
    [0.0, 0.3, -0.11, 0.06],
    [0.06, 0.18, -0.12, 0.05],
    [-0.06, 0.1, -0.11, 0.05],
    [0.12, 0.25, 0.04, 0.04],
    [-0.12, 0.2, 0.03, 0.04],
  ])
  const arms = [d.armL, d.armR].flatMap((a) => [
    add(a.a, [
      [0, -0.06, 0.03, 0.035],
      [0, -0.16, -0.02, 0.03],
    ]),
    add(a.b, [[0, -0.1, 0.02, 0.03]]),
  ])
  // слёзы: две волнистые борозды в мыльной корке
  const tears = new THREE.Group()
  d.head.add(tears)
  const tm2 = k.mat('#6a5040', { rough: 0.6 })
  for (const sgn of [-1, 1]) {
    const pts: V3[] = []
    for (let i = 0; i <= 8; i++) pts.push([sgn * (0.03 + Math.sin(i * 1.3) * 0.006) * s, (0.02 - i * 0.012) * s, 0.098 * s])
    taper(k, pts, 0.0035 * s, tm2, { parent: tears, seg: 16, sides: 4, cast: false })
  }
  tears.visible = false
  return { g: [head, torso, ...arms], mats: { fresh, dry, dirty }, tears }
}

function setFoam(F: Foam, mode: string): void {
  const on = mode === 'fresh' || mode === 'dry' || mode === 'dirty'
  for (const g of F.g) g.visible = on
  if (!on) return
  const m = mode === 'fresh' ? F.mats.fresh : mode === 'dry' ? F.mats.dry : F.mats.dirty
  // застывшая пена — корка: хлопья мельче и площе
  const k = mode === 'fresh' ? 1 : 0.86
  for (const g of F.g) {
    g.material = m
    g.scale.set(k, mode === 'fresh' ? 1 : 0.8, k)
  }
}

// ───────────── люди ─────────────

type Spot = { x: number; z: number; y: number; turn: number; pose?: Pose; lie?: boolean }
const STAND: Pose = { legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], sit: false, lean: 0, twist: 0, bow: 0, head: [0, 0, 0], armL: ARMS.down, armR: ARMS.down }
const sp = (x: number, z: number, y: number, turn: number, pose: Pose = {}, lie = false): Spot => ({ x, z, y, turn, pose, lie })
/** «…прикрывшись рукой так, как это делают мужчины, входя в воду». */
const COVER: Pose = { armL: [40, -6, 70, -40], armR: [30, 14, 40, 20], bow: 14 }

/** Путь по лестнице: из точки на площадке этажа from вниз до площадки этажа to (вверх — тот же путь в обратном порядке). */
function stairPath(from: number, to: number, start?: V3): V3[] {
  const p: V3[] = [start ?? [SX1 - 0.55, L(from), DOORZ]]
  for (let f = from; f > to; f--) {
    p.push([FBc, L(f), LAND_Z - 0.35], [FBc, L(f), LAND_Z])
    p.push([FBc, MID(f - 1), MID_Z], [FBc, MID(f - 1), MID_Z + 0.45], [FAc, MID(f - 1), MID_Z + 0.45], [FAc, MID(f - 1), MID_Z])
    p.push([FAc, L(f - 1), LAND_Z], [FAc, L(f - 1), LAND_Z - 0.45])
  }
  return p
}

const ERN_AT: Record<string, Spot> = {
  desk: sp(DESK.x + 0.72, DESK.z + 0.02, L9 + DESK.h + 0.17, 90, { armL: [20, 10, 30, 0], armR: [150, -10, 60, 0], head: [0, -10, 0] }, true),
  jump: sp(DESK.x - 0.2, DESK.z + 0.75, L9, 160, { armL: [60, -30, 60, -20], armR: [60, 30, 60, 20], head: [0, -10, 0], lean: -4 }),
  mirror: sp(TRUMO.x + 1.05, TRUMO.z + 0.15, L9, -80, { armL: [10, -6, 20, 0], armR: [20, 10, 50, 20], head: [0, 6, 0] }),
  tub: sp(TUBX - 0.35, TUBZ + 0.02, L9 + 0.1, 90, { sit: true, seat: 0.12, armL: [60, -30, 120, -60], armR: [70, 30, 130, 60], head: [0, 0, 0] }),
  squat: sp(TUB.x1 - 0.86, TUBZ + 0.02, L9 + 0.1, 90, { sit: true, seat: 0.12, bow: 24, armL: [40, -6, 40, -10], armR: [80, 20, 20, 0], head: [0, -10, 0] }),
  finger: sp(TUB.x1 - 0.82, TUBZ + 0.02, L9 + 0.1, 90, { sit: true, seat: 0.12, bow: 30, armL: [40, -6, 40, -10], armR: [95, 24, 8, 0], head: [0, 10, 0] }),
  kitchen: sp(SINK.x - 0.6, SINK.z, L9, 90, { armL: [20, -6, 30, 0], armR: [80, 6, 20, 0], bow: 10, head: [0, 10, 0] }),
  back: sp(TRUMO.x + 1.1, TRUMO.z + 0.2, L9, -84, { ...COVER, armR: [100, 30, 130, 40], head: [0, 12, 0] }),
  window: sp(AWIN[0].x, SZ0 + 0.55, L9, 180, { armL: [40, -20, 120, -60], armR: [40, 20, 120, 60], bow: 20, head: [0, 20, 0] }),
  lean: sp(1.95, LAND_Z - 0.34, L9, -48, { armL: [30, -50, 30, 0], armR: [-20, 40, 30, 0], bow: 42, head: [0, 30, 0] }),
  slip: sp(2.05, LAND_Z - 0.42, L9, -30, { armL: [140, -40, 30, 0], armR: [120, 50, 20, 0], lean: -16, head: [0, -20, 0] }),
  pull: sp(SX1 - 0.45, DOORZ, L9, 90, { armL: [10, -6, 20, 0], armR: [70, 4, 20, 0], lean: -8, head: [0, 0, 0] }),
  listen: sp(SX1 - 0.32, DOORZ + 0.1, L9, 90, { ...COVER, head: [-50, 0, 20], lean: 10 }),
  rub: sp(1.5, SZ0 + 0.35, L9, 30, { armL: [60, -30, 60, -20], armR: [70, 30, 90, 30], head: [0, 10, 0], lean: 8 }),
  push: sp(SX1 - 0.35, DOORZ - 0.1, L9, 80, { armL: [10, -60, 40, -20], armR: [10, 20, 30, 0], lean: 18, twist: 30 }),
  mid: sp(1.5, -0.95, MID(NF - 1), -150, { ...COVER, head: [-40, 0, 0] }),
  turn: sp(FAc, MID_Z - 0.6, MID(NF - 1) - 0.62, 180, { ...COVER, head: [0, 10, 0] }),
  six: sp(FAc, LAND_Z - 0.5, L(6), -150, { ...COVER, head: [-30, 20, 0] }),
  cry: sp(SX1 - 0.6, DOORZ + 0.2, L9, 150, { armL: [160, -10, 140, -20], armR: [160, 10, 140, 20], bow: 20, head: [0, 26, 0] }),
  butt: sp(1.0, SZ0 + 0.42, L9, 180, { armL: [10, -6, 20, 0], armR: [10, 6, 20, 0], bow: 30, head: [0, 30, 0] }),
  spin: sp(1.6, -5.2, L9, 0, { armL: [70, -50, 60, -20], armR: [70, 50, 60, 20], head: [0, 0, 0] }),
  // гл. XXV: «У двери щукинской квартиры, спиной к нему, сидел голый человек… держась за голову и раскачиваясь»
  sit: sp(SX1 - 0.74, DOORZ + 0.16, L9, 188, { sit: true, seat: 0.06, armL: [150, -10, 150, -20], armR: [150, 10, 150, 20], bow: 30, head: [0, 30, 0] }),
  look: sp(SX1 - 0.74, DOORZ + 0.16, L9, 8, { sit: true, seat: 0.06, armL: [30, -6, 60, -20], armR: [40, 10, 70, -20], bow: 12, head: [0, -4, 0] }),
  taps: sp(TUB.x1 - 0.3, TUB.z1 + 0.42, L9, 180, { bow: 26, armL: ARMS.down, armR: [70, -10, 20, 0], head: [0, 20, 0] }),
  stand: sp(CHAIR.x + 1.2, CHAIR.z + 0.62, L9, -64, { armL: [24, -12, 50, -10], armR: [24, 12, 50, 10], head: [0, 6, 0] }),
  grieve: sp(CHAIR.x + 1.2, CHAIR.z + 0.62, L9, -64, { armL: [60, -20, 80, -30], armR: [90, 20, 70, 0], head: [0, -4, 0] }),
  bucket: sp(CHAIR.x + 1.7, CHAIR.z + 1.3, L9, -58, { bow: 46, armL: [60, -10, 30, 0], armR: [64, 10, 20, 0], head: [0, 16, 0] }),
  hear: sp(CHAIR.x + 1.55, CHAIR.z + 1.2, L9, -62, { armL: ARMS.down, armR: [26, 10, 96, 20], head: [-8, 6, 14] }),
  bye: sp(AX0 + 0.55, DOORZ + 0.55, L9, -112, { armL: [44, -12, 40, 0], armR: ARMS.down, head: [0, 2, 0] }),
}
/** Остап (гл. XXV): площадки седьмого и девятого этажей, квартира. */
const WELL_X = (FA.x1 + FB.x0) / 2
const CARRY: Pose = { armL: [44, -22, 60, -40], armR: [44, 22, 60, 40], head: [0, 8, 0] }
const OST_AT: Record<string, Spot> = {
  knock: sp(SX1 - 0.46, DOORZ - 0.06, L9, 90, { armL: ARMS.down, armR: [100, 6, 84, 0], head: [0, 4, 0] }),
  climb: sp(WELL_X, LAND_Z - 0.18, L(7), 4, { bow: 14, armL: [40, -20, 40, -10], armR: [40, 20, 40, 10], head: [0, -14, 0] }),
  look: sp(WELL_X, LAND_Z - 0.18, L(7), 4, { bow: 6, armL: [30, -20, 40, -10], armR: [30, 20, 40, 10], head: [0, -55, 0] }),
  wet: sp(WELL_X - 0.05, LAND_Z - 0.45, L(7), 20, { lean: -6, bow: -12, armL: [30, -16, 50, -10], armR: [140, -14, 124, -40], head: [0, -10, 0] }),
  run: sp(FBc - 0.1, LAND_Z - 0.42, L9, 188, { armL: ARMS.down, armR: ARMS.down, head: [0, 12, 0] }),
  ask: sp(FBc - 0.12, LAND_Z - 0.46, L9, 196, { armL: [20, 34, 116, 44], armR: [20, 34, 116, 44], head: [0, 12, 0] }),
  laugh: sp(0.95, LAND_Z - 0.24, L9, 2, { bow: 44, armL: [62, -22, 24, 0], armR: [62, 22, 24, 0], head: [0, 16, 0] }),
  nail: sp(SX1 - 0.4, DOOR.z1 - 0.3, L9, 90, { bow: 8, armL: ARMS.down, armR: [72, -8, 26, -20], head: [0, 16, 0] }),
  in: sp(CHAIR.x + 0.8, CHAIR.z + 1.05, L9, -146, { armL: ARMS.back, armR: ARMS.back, head: [0, 18, 0] }),
  chair: sp(CHAIR.x, CHAIR.z, L9, CHAIR.turn, { sit: true, seat: 0.5, armL: [34, -6, 70, -30], armR: [34, 6, 70, -30], head: [0, 2, 0] }),
  tell: sp(CHAIR.x, CHAIR.z, L9, CHAIR.turn, { sit: true, seat: 0.5, armL: [34, -6, 70, -30], armR: [70, -14, 60, -30], head: [-12, -2, 0] }),
  out: sp(SX1 - 0.95, DOORZ + 0.2, L9, -96, CARRY),
  down: sp(FAc, LAND_Z - 0.45, L(NF - 1), -150, CARRY),
}
/** Бродит по пустой квартире: столовая → спальня и обратно. */
const WANDER: V3[] = [
  [6.6, L9, -2.6],
  [9.3, L9, PASSZ],
  [11.6, L9, -3.4],
  [12.1, L9, -2.0],
  [9.3, L9, PASSZ],
  [6.4, L9, -3.6],
  [6.6, L9, -2.6],
]
/** Ходит по площадке взад-вперёд. */
const PACE: V3[] = [
  [2.4, L9, -5.4],
  [0.7, L9, -5.0],
  [2.4, L9, -4.7],
  [0.7, L9, -5.4],
  [2.4, L9, -5.4],
]

function people(k: Kit, P: { views: Record<string, View3D>; H: House; A: Apt; O: Outside }): { update: (f: Flags) => void } {
  const mk = (look: DollLook, pose: Pose = {}) => {
    const d = doll(k, look, 0, 0, { ...STAND, ...pose })
    d.root.visible = false
    return d
  }
  const dressed = mk(ERNEST)
  const naked = mk(ERNEST_BARE)
  // гл. XXV: «голый до пояса и в закатанных до колен мокрых брюках»; ключ — в кармане мокрых штанов; ведро
  const wet = mk(ERNEST_WET)
  const pocketKey = k.group(0.165, -0.06, 0.03, { parent: wet.pelvis })
  const brass2 = k.mat('#c9a24a', { rough: 0.3, metal: 0.85 })
  const keyRing = new THREE.Mesh(new THREE.TorusGeometry(0.028, 0.006, 6, 14), brass2)
  keyRing.position.set(0, 0.045, 0.012)
  keyRing.rotation.y = Math.PI / 2
  pocketKey.add(keyRing)
  k.box(0.009, 0.07, 0.009, brass2, 0, -0.03, 0.012, { parent: pocketKey, cast: false })
  k.box(0.008, 0.02, 0.02, brass2, 0, -0.055, 0.02, { parent: pocketKey, cast: false })
  pocketKey.visible = false
  const bucketM = k.mat('#9aa0a0', { rough: 0.35, metal: 0.6 })
  const mkBucket = (parent: THREE.Object3D) => {
    const b = k.group(0, 0, 0, { parent })
    k.cyl(0.15, 0.11, 0.26, bucketM, 0, 0, 0, { parent: b, seg: 14 })
    const bail = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.006, 4, 14, Math.PI), k.mat('#3a3632', { rough: 0.5, metal: 0.5 }))
    bail.position.y = 0.26
    b.add(bail)
    return b
  }
  const bucketHand = mkBucket(wet.armR.c)
  bucketHand.position.set(0, -0.36, 0.05)
  bucketHand.visible = false
  const bucketFloor = mkBucket(k.root)
  bucketFloor.position.set(CHAIR.x + 2.05, L9 + 0.16, CHAIR.z + 1.75)
  bucketFloor.rotation.set(0, 0.6, Math.PI / 2)
  bucketFloor.visible = false
  // Остап (гл. XXV)
  const ostap = mk(OSTAP_DANDY)
  const F = foamOn(k, naked)
  const ballet = mk(BARYSHNYA, { armR: [20, -6, 20, 0] })
  const mama = mk(MAMASHA)
  const old = mk(STARUSHKA, { bow: 18, head: [0, 30, 0], armR: [40, 10, 60, 0] })
  const kids = [mk(MALCHIK), mk(DEVOCHKA)]
  k.talker('ernest', dressed)
  k.talker('ernest', naked)
  k.talker('ernest', wet)
  k.talker('ostap', ostap)
  k.talker('woman', mama)
  k.talker('old', old)
  // балетный чемоданчик у барышни, палка у старушки
  const bc = k.group(0, -0.08, 0.04, { parent: ballet.armR.c })
  k.box(0.34, 0.24, 0.1, k.mat('#c8b8a0', { rough: 0.6 }), 0, -0.24, 0, { parent: bc })
  k.box(0.1, 0.02, 0.02, k.mat('#3a2a1e', { rough: 0.6 }), 0, -0.01, 0, { parent: bc })
  rod(k, [0, -0.05, 0.05], [0, -0.9, 0.2], 0.012, k.mat('#4a3424', { rough: 0.7 }), old.armR.c, 5)
  // колясочка: кузов, верх, колёса — толкает мамаша
  const pram = k.group()
  k.box(0.8, 0.36, 0.48, k.mat('#2e2a36', { rough: 0.6 }), 0, 0.3, 0, { parent: pram })
  const hood = new THREE.Mesh(new THREE.SphereGeometry(0.26, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), k.mat('#2e2a36', { rough: 0.6, side: THREE.DoubleSide }))
  hood.position.set(-0.2, 0.66, 0)
  hood.rotation.z = 0.6
  pram.add(hood)
  rod(k, [0.4, 0.62, -0.2], [0.68, 0.95, -0.2], 0.01, k.mat('#1e1c1a', { rough: 0.5 }), pram, 5)
  rod(k, [0.4, 0.62, 0.2], [0.68, 0.95, 0.2], 0.01, k.mat('#1e1c1a', { rough: 0.5 }), pram, 5)
  rod(k, [0.68, 0.95, -0.2], [0.68, 0.95, 0.2], 0.012, k.mat('#1e1c1a', { rough: 0.5 }), pram, 5)
  for (const [x, zz] of [
    [-0.28, -0.25],
    [-0.28, 0.25],
    [0.28, -0.25],
    [0.28, 0.25],
  ]) {
    const w = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.012, 5, 14), k.mat('#1e1c1a', { rough: 0.5 }))
    w.position.set(x, 0.12, zz)
    pram.add(w)
  }
  pram.visible = false
  // дети на дне шахты
  kids[0].place(15.2, -9.9, -60)
  kids[1].place(11.8, -10.8, 40)
  for (const d of kids) {
    d.root.position.y = 0.05
    d.root.visible = true
    d.life = 1
  }
  // мокрые следы на площадке и по ступеням
  const steps = k.group()
  const wetFoot = new THREE.MeshStandardMaterial({ map: footTex(), transparent: true, opacity: 0.8, roughness: 0.15, depthWrite: false })
  const sheet = k.plane(SX1 - 0.3, LAND_Z - SZ0 - 0.2, new THREE.MeshStandardMaterial({ map: footsTex(), transparent: true, opacity: 0.85, roughness: 0.15, depthWrite: false }), SX1 / 2, L9 + 0.035, (SZ0 + LAND_Z) / 2, { rx: -90 })
  sheet.renderOrder = 3
  steps.add(sheet)
  for (let i = 0; i < 9; i++) {
    const y = L9 - (i + 0.5) * RISE
    const m = k.plane(0.11, 0.24, wetFoot, FBc + (i % 2 ? 0.16 : -0.16), y + 0.025, LAND_Z + (i + 0.5) * RUN, { rx: -90, rz: 180 })
    m.renderOrder = 3
    steps.add(m)
  }
  k.root.add(steps)
  steps.visible = false

  const W = new Map<Doll, Walker>()
  const walker = (d: Doll) => {
    let w = W.get(d)
    if (!w) W.set(d, (w = new Walker(d)))
    return w
  }
  const seqs = new Map<Doll, number>()
  const bump = (d: Doll) => {
    const n = (seqs.get(d) ?? 0) + 1
    seqs.set(d, n)
    return n
  }
  const place = (d: Doll, s: Spot) => {
    bump(d)
    walker(d).active = false
    d.root.visible = true
    d.place(s.x, s.z, s.turn)
    d.root.position.y = s.y
    d.root.rotation.set(s.lie ? -Math.PI / 2 : 0, 0, 0)
    d.life = s.lie ? 0.3 : 1
    d.set({ ...STAND, ...(s.pose ?? {}), turn: s.turn })
  }
  const walk = (d: Doll, path: V3[], speed: number, instant: boolean, end?: Spot, hop?: { hop?: number; roll?: number }, pose: Pose = {}) => {
    const my = bump(d)
    d.root.visible = true
    d.root.rotation.set(0, 0, 0)
    d.life = 1
    d.set({ ...STAND, ...pose })
    const w = walker(d)
    w.start(path, speed, 0, hop)
    const fin = () => {
      if (seqs.get(d) !== my) return
      if (end) {
        d.v.turn = end.turn
        void d.pose({ ...STAND, ...(end.pose ?? {}), turn: end.turn }, 0.4)
      }
    }
    if (instant) {
      w.finish()
      fin()
    } else w.done = fin
  }
  /** Путь в квартире: через проёмы перегородок у среза. */
  const aptPath = (from: V3, to: V3): V3[] => {
    const out: V3[] = [from]
    const x0 = from[0]
    const x1 = to[0]
    for (const px of [ROOMS.hall.x1, ROOMS.dining.x1, ROOMS.bed.x1, ROOMS.kitchen.x1].map((x) => x + PART / 2)) {
      if ((x0 - px) * (x1 - px) < 0) {
        const dir = Math.sign(x1 - x0)
        out.push([px - dir * 0.45, L9, PASSZ], [px + dir * 0.45, L9, PASSZ])
      }
    }
    if (x1 < AX0 + 0.1) out.push([AX0 + 0.5, L9, DOORZ + 0.1])
    out.push(to)
    return out
  }

  let loop = ''
  let last = ''
  let first = true
  let spinT = 0
  let slipT = 0
  let mamaMode = ''
  let truckT = -1
  let doorTo = 0
  let doorOpen = 0
  let door8To = 0
  let door8Open = 0
  let harlequin = 0
  let flooding = false
  const lookFor = (key: string, f: Flags) => (f.dress === 'wet' ? wet : f.dress === 'clothed' ? dressed : f.dress === 'naked' ? naked : ['', 'wander', 'desk', 'jump'].includes(key) ? dressed : naked)
  /** Где инженер сейчас (для путей): последняя точка. */
  const here = (d: Doll): V3 => [d.root.position.x, d.root.position.y, d.root.position.z]

  const update = (f: Flags) => {
    const instant = first
    if (Object.keys(f).length) first = false
    const key = f.ernest ?? ''
    const d = lookFor(key, f)
    if (key !== last || !d.root.visible) {
      const prev = last
      last = key
      // переодевание: новая кукла встаёт туда, где была прежняя
      for (const other of [dressed, naked, wet]) {
        if (other === d || !other.root.visible) continue
        d.place(other.root.position.x, other.root.position.z, other.v.turn ?? 0)
        d.root.position.y = other.root.position.y
        other.root.visible = false
        bump(other)
        walker(other).active = false
      }
      loop = ''
      const from = d.root.visible ? here(d) : null
      const go = (to: Spot, speed = 0.9, hop?: { hop?: number; roll?: number }, pose?: Pose) => {
        if (instant || !from || Math.abs(from[1] - to.y) > 0.3) place(d, to)
        else walk(d, aptPath(from, [to.x, to.y, to.z]), speed, false, to, hop, pose)
      }
      const onLanding = (s: Spot, speed = 0.9) => {
        if (instant || !from || Math.abs(from[1] - L9) > 0.3 || from[0] > SX1) place(d, s)
        else walk(d, [from, [s.x, s.y, s.z]], speed, false, s)
      }
      if (key === 'wander') {
        loop = 'wander'
        walk(d, WANDER, 0.7, false)
      } else if (key === 'desk' || key === 'jump') place(d, ERN_AT[key])
      else if (key === 'mirror' || key === 'back') go(ERN_AT[key], key === 'back' ? 1.0 : 0.8, { hop: 0.03, roll: 0.05 })
      else if (key === 'bathgo') {
        const to: V3 = [TUBX - 0.3, L9, TUB.z1 + 0.45]
        if (instant || !from) place(d, sp(to[0], to[2], L9, 180))
        else walk(d, aptPath(from, to), 0.85, false, sp(to[0], to[2], L9, 180))
      } else if (key === 'tub' || key === 'squat' || key === 'finger') place(d, ERN_AT[key])
      else if (key === 'kitchen') {
        if (instant || prev !== 'finger') place(d, ERN_AT.kitchen)
        else walk(d, [[TUB.x0 - 0.2, L9, TUB.z1 + 0.3], [ROOMS.bath.x0 + 0.3, L9, PASSZ], [ERN_AT.kitchen.x, L9, ERN_AT.kitchen.z]], 0.8, false, ERN_AT.kitchen, { hop: 0.05, roll: 0.03 })
      } else if (key === 'window') go(ERN_AT.window, 1.0)
      else if (key === 'out') {
        const to: V3 = [AX0 + 0.4, L9, DOORZ]
        if (instant || !from) place(d, sp(to[0], to[2], L9, -90))
        else walk(d, aptPath(from, to), 1.0, false, sp(to[0], to[2], L9, -90))
      } else if (['lean', 'slip', 'pull', 'listen', 'rub', 'push', 'cry', 'butt', 'sit', 'look'].includes(key)) {
        if (prev === 'out' && !instant && key === 'lean') walk(d, [[AX0 + 0.4, L9, DOORZ], [SX1 - 0.3, L9, DOORZ], [ERN_AT.lean.x, L9, ERN_AT.lean.z]], 0.7, false, ERN_AT.lean)
        else onLanding(ERN_AT[key])
      } else if (key === 'pace') {
        loop = 'pace'
        walk(d, PACE, 0.9, false, undefined, undefined, COVER)
      } else if (key === 'spin') {
        place(d, ERN_AT.spin)
        loop = 'spin'
        spinT = 0
      } else if (key === 'creep') {
        const p = stairPath(NF, NF - 1).slice(0, 5)
        walk(d, [[2.2, L9, LAND_Z - 0.5], ...p.slice(1), [ERN_AT.mid.x, ERN_AT.mid.y, ERN_AT.mid.z]], 0.38, instant, ERN_AT.mid, { hop: 0.015, roll: 0.03 }, COVER)
      } else if (key === 'mid') onLandingMid()
      else if (key === 'turn') walk(d, [[ERN_AT.mid.x, ERN_AT.mid.y, ERN_AT.mid.z], [FAc, MID(NF - 1), MID_Z + 0.45], [FAc, MID(NF - 1), MID_Z], [ERN_AT.turn.x, ERN_AT.turn.y, ERN_AT.turn.z]], 0.5, instant, ERN_AT.turn, undefined, COVER)
      else if (key === 'home') {
        const up = [...stairPath(NF, NF - 1).slice(0, 6)].reverse()
        walk(d, [[ERN_AT.turn.x, ERN_AT.turn.y, ERN_AT.turn.z], [FAc, MID(NF - 1), MID_Z], ...up.slice(1), [1.8, L9, -5.2]], 3.6, instant, sp(1.8, -5.2, L9, 60, { armL: ARMS.chest, armR: [30, 10, 60, 20], head: [0, 0, 0] }), { hop: 0.06, roll: 0.1 })
      } else if (key === 'dash') walk(d, [[2.2, L9, LAND_Z - 0.5], ...stairPath(NF, 6).slice(1)], 6.0, instant, ERN_AT.six, { hop: 0.12, roll: 0.12 })
      else if (key === 'six') place(d, ERN_AT.six)
      else if (key === 'flee') walk(d, [...stairPath(NF, 6)].reverse().slice(0, -1).concat([[1.8, L9, -5.3]]), 4.2, instant, sp(1.8, -5.3, L9, 90, { ...COVER }), { hop: 0.14, roll: 0.12 })
      else if (key === 'runin') {
        // «голый с радостным воем вбежал в затопленную квартиру» — через прихожую к кранам ванной
        const to = ERN_AT.taps
        const p0: V3 = from && from[0] < SX1 ? from : [SX1 - 0.74, L9, DOORZ + 0.16]
        const path: V3[] = [p0, [SX1 - 0.3, L9, DOORZ], [AX0 + 0.45, L9, DOORZ], ...aptPath([AX0 + 0.45, L9, DOORZ], [to.x, to.y, to.z]).slice(1)]
        walk(d, path, 2.6, instant, to, { hop: 0.08, roll: 0.12 })
      } else if (['taps', 'stand', 'grieve', 'bucket', 'hear', 'bye'].includes(key)) {
        const s = ERN_AT[key]
        const near = from && Math.hypot(from[0] - s.x, from[2] - s.z) < 0.7 && Math.abs(from[1] - s.y) < 0.2
        if (near && !instant) {
          bump(d)
          walker(d).active = false
          d.v.turn = s.turn
          void d.pose({ ...STAND, ...(s.pose ?? {}), turn: s.turn }, 0.45)
        } else go(s, key === 'bye' ? 1.7 : 1.0)
      } else if (!key) {
        d.root.visible = false
        bump(d)
      }
      if (key === 'slip') slipT = 0
    }
    function onLandingMid() {
      place(d, ERN_AT.mid)
    }
    // пена, слёзы
    setFoam(F, d === naked ? f.foam ?? '' : '')
    F.tears.visible = f.tears === '1'
    // дверь квартиры: открыта, когда инженер выходит и держит её
    doorTo = f.door === 'open' || ['out', 'lean'].includes(key) ? 1 : 0
    if (key === 'slip' || (!f.door && !['out', 'lean'].includes(key))) doorTo = 0
    if (instant) doorOpen = doorTo
    // одежда на стуле, хлопья, вода
    P.A.clothes.visible = (d === naked && f.flood !== '1') || f.clothes === '1'
    bucketHand.visible = key === 'bucket'
    bucketFloor.visible = key === 'hear'
    pocketKey.visible = f.key === '1'
    updateOstap(f, instant)
    P.A.flakes.visible = f.flakes === '1'
    const water = f.water === 'run'
    for (const s of P.A.streams) s.visible = water
    P.A.flood.visible = f.flood === '1'
    P.H.fall.visible = f.fall === '1'
    flooding = f.flood === '1'
    P.A.glare.visible = f.sun !== '0'
    steps.visible = f.footprints === '1'
    // соседи по лестнице
    const bk = f.ballet ?? ''
    ballet.root.visible = bk === 'out'
    if (bk === 'out') {
      ballet.place(SX1 - 0.3, DOORZ + 0.3, -100)
      ballet.root.position.y = L(NF - 1)
    }
    door8To = bk === 'out' ? 1 : 0
    if (instant) door8Open = door8To
    old.root.visible = f.old === '1'
    if (f.old === '1') {
      old.place(BDOOR.x0 + 0.5, SZ0 + 0.6, 170)
      old.root.position.y = L(NF - 1)
    }
    // мамаша: внизу с колясочкой — или поднимается к шестому
    const mk2 = f.pram === '1' ? 'pram' : f.woman === 'up' ? 'up' : ''
    if (mk2 !== mamaMode) {
      mamaMode = mk2
      pram.visible = mk2 === 'pram'
      if (mk2 === 'pram') {
        // вверх по маршу A третьего этажа
        const path: V3[] = [
          [FAc, L(3), LAND_Z - 0.3],
          [FAc, L(3), LAND_Z],
          [FAc, MID(3), MID_Z],
        ]
        walk(mama, path, 0.25, instant, sp(FAc, MID_Z, MID(3), 0, { armL: [60, -10, 30, 0], armR: [60, 10, 30, 0], bow: 18 }), { hop: 0.01, roll: 0.02 }, { armL: [60, -10, 30, 0], armR: [60, 10, 30, 0], bow: 18 })
      } else if (mk2 === 'up') {
        pram.visible = false
        const path: V3[] = [
          [FAc, L(5), LAND_Z - 0.3],
          [FAc, L(5), LAND_Z],
          [FAc, MID(5), MID_Z],
          [FAc, MID(5), MID_Z + 0.4],
          [FBc, MID(5), MID_Z + 0.4],
          [FBc, MID(5), MID_Z],
          [FBc, MID(5) + 0.7, MID_Z - 0.6 * (MID_Z - LAND_Z) / 1.65],
        ]
        walk(mama, path, 0.6, instant, sp(FBc, MID_Z - 0.75, MID(5) + 0.7, 180, { armL: [40, -10, 60, -20], armR: [70, 10, 20, 0], head: [0, -14, 0] }))
      } else {
        mama.root.visible = false
        bump(mama)
      }
    }
    kids.forEach((c) => (c.root.visible = f.kids !== '0'))
    P.O.ball.visible = P.O.rope.visible = f.kids !== '0'
    if (f.truck === 'go' && truckT < 0) truckT = 0
    if (f.truck !== 'go') truckT = -1
    harlequin = key === 'mid' || key === 'creep' || key === 'turn' ? 1 : 0
  }

  // ── Остап (гл. XXV): места, пути, стул в руках ──
  let oLast = ''
  const homeChair = () => {
    const g = P.A.chair
    if (g.parent !== k.root) k.root.add(g)
    g.position.set(CHAIR.x, L9, CHAIR.z)
    g.rotation.set(0, CHAIR.turn * D2R, 0)
  }
  const carryChair = () => {
    const g = P.A.chair
    if (g.parent !== ostap.torso) ostap.torso.add(g)
    g.position.set(0, -0.52, 0.36)
    g.rotation.set(0.12, 0, 0)
  }
  function updateOstap(f: Flags, instant: boolean): void {
    const key = f.ostap ?? ''
    const carry = key === 'out' || key === 'down'
    if (carry) carryChair()
    else homeChair()
    P.A.burun.visible = !carry
    if (key === oLast && (ostap.root.visible || !key)) return
    oLast = key
    const d = ostap
    const s = OST_AT[key]
    if (!s) {
      d.root.visible = false
      bump(d)
      walker(d).active = false
      return
    }
    const from: V3 | null = d.root.visible ? here(d) : null
    seatLegs(d, key === 'chair' || key === 'tell' ? 80 : 0)
    const end: V3 = [s.x, s.y, s.z]
    if (instant) return place(d, s)
    if (key === 'climb') {
      // «шагая через две ступеньки, поднялся до седьмого этажа»
      walk(d, [...[...stairPath(7, 6)].reverse().slice(0, -1), end], 2.8, false, s, { hop: 0.07, roll: 0.06 })
      return
    }
    if (!from) return place(d, s)
    if (key === 'run') walk(d, [from, ...[...stairPath(NF, 7)].reverse().slice(1, -1), end], 3.0, false, s, { hop: 0.09, roll: 0.08 })
    else if (key === 'in') walk(d, [from, [SX1 - 0.3, L9, DOORZ], [AX0 + 0.45, L9, DOORZ], ...aptPath([AX0 + 0.45, L9, DOORZ], end).slice(1)], 1.0, false, s)
    else if (key === 'out') {
      const a: V3 = [CHAIR.x + 0.55, L9, CHAIR.z + 0.7]
      walk(d, [a, ...aptPath(a, [AX0 + 0.45, L9, DOORZ]).slice(1), [SX1 - 0.3, L9, DOORZ], end], 1.5, false, s, undefined, CARRY)
    } else if (key === 'down') walk(d, [from, ...stairPath(NF, NF - 1).slice(1)], 0.8, false, s, { hop: 0.03, roll: 0.05 }, CARRY)
    else if (Math.hypot(from[0] - s.x, from[2] - s.z) < 0.7 && Math.abs(from[1] - s.y) < 0.2) {
      bump(d)
      walker(d).active = false
      d.v.turn = s.turn
      void d.pose({ ...STAND, ...(s.pose ?? {}), turn: s.turn }, 0.4)
    } else if (Math.abs(from[1] - s.y) < 0.3 && from[0] < SX1 && s.x < SX1) walk(d, [from, end], 1.1, false, s)
    else place(d, s)
  }

  // ── эффекты ──
  let clock = 0
  let slamAt = -10
  let gurgleAt = -10
  let bumpAt = -10
  k.fx('slam', 1.2, (p) => {
    if (p < 0.05) slamAt = clock
  })
  k.fx('gurgle', 1.6, (p) => {
    if (p < 0.05) gurgleAt = clock
  })
  k.fx('trickle', 1.6, (p) => {
    const s = P.A.streams[0]
    s.visible = p < 0.9
    s.scale.set(0.35, 0.22, 0.35)
  })
  k.fx('bump', 0.9, (p) => {
    if (p < 0.05) bumpAt = clock
  })
  let dropAt = -10
  let splashAt = -10
  let hicAt = -10
  k.fx('drop', 0.9, (p) => {
    if (p < 0.05) dropAt = clock
  })
  k.fx('splash', 2.2, (p) => {
    if (p < 0.05) splashAt = clock
  })
  k.fx('hic', 1.4, (p) => {
    if (p < 0.05) hicAt = clock
  })

  // ── живые виды говорящих ──
  const frame = (id: string, d: Doll) => {
    if (!d.root.visible) return
    const v = P.views[id]
    const p = d.root.position
    if (p.x < SX1 + 0.1) {
      // на лестнице: сбоку, со двора
      v.at = [Math.min(2.2, Math.max(0.8, p.x)), p.y + 1.0, p.z]
      v.w = 3.2
      v.h = 2.8
      v.yaw = p.z > MID_Z - 0.3 ? -110 : -78
      v.pitch = 5
    } else {
      v.at = [p.x, p.y + 1.0, Math.min(-1.0, p.z)]
      v.w = 2.6
      v.h = 2.3
      v.yaw = 8
      v.pitch = 6
    }
  }
  const pramPos = new THREE.Vector3()

  k.anim((t, dt) => {
    clock = t
    for (const w of W.values()) w.update(dt)
    const d = naked.root.visible ? naked : wet.root.visible ? wet : dressed
    // ходьба по кругу
    if (loop && !walker(d).active) {
      if (loop === 'wander') walker(d).start(WANDER, 0.7, 0.6)
      if (loop === 'pace') walker(d).start(PACE, 0.9, 0.3)
    }
    if (loop === 'spin') {
      spinT += dt
      d.v.turn = (spinT * 160) % 360
      d.root.rotation.z = Math.sin(spinT * 5) * 0.06
    }
    // поскользнулся: качнуло
    if (last === 'slip') {
      slipT += dt
      d.root.rotation.z = Math.sin(Math.min(1, slipT) * Math.PI) * -0.25
    }
    // плачет, раскачиваясь; бодает стену
    if (last === 'cry' || last === 'sit') d.v.bow = (last === 'sit' ? 30 : 20) + Math.sin(t * 3.2) * 12
    if (last === 'butt') {
      const q = (t - bumpAt) < 0.9 ? Math.sin(clamp01((t - bumpAt) / 0.3) * Math.PI) : Math.max(0, Math.sin(t * 4)) * 0.5
      d.v.bow = 20 + q * 30
    }
    if (last === 'rub') d.root.position.x = 1.5 + Math.sin(t * 1.6) * 0.5
    // кран захлебнулся — дрожит
    const gg = t - gurgleAt
    P.A.tapBath.position.x = TUB.x1 - 0.12 + (gg >= 0 && gg < 1.6 ? Math.sin(gg * 60) * 0.004 * (1 - gg / 1.6) : 0)
    // струи воды
    for (const s of P.A.streams) if (s.visible) s.scale.x = s.scale.z = 1 + Math.sin(t * 40 + s.id) * 0.15
    // потоп (гл. XXV): водоворот крутится, туфли плывут «лебединым ходом», струи водопадика дрожат
    if (flooding) {
      P.A.whirl.rotation.z = -t * 1.6
      P.A.slippers.forEach((sl, i) => {
        sl.position.y = L9 + 0.05 + Math.sin(t * 1.3 + i) * 0.006
        sl.position.x = 10.6 + i * 0.3 + Math.sin(t * 0.21 + i * 2) * 0.6
        sl.position.z = -4.6 + Math.cos(t * 0.17 + i) * 0.7
        sl.rotation.y = t * 0.15 + i
        for (const c of sl.children) if (c.name === 'wake') c.visible = true
      })
      P.A.burun.children.forEach((c, i) => c.scale.setScalar(1 + Math.sin(t * 6 + i * 1.7) * 0.15))
    }
    if (P.H.fall.visible || P.H.splash.visible) {
      for (const st of P.H.fallStreams) st.scale.x = st.scale.z = 1 + Math.sin(t * 30 + st.id) * 0.2
      P.H.flow[0].offset.y = (t * 0.35) % 1
      P.H.flow[1].offset.y = (t * 0.6) % 1
      P.H.flow[2].offset.y = (-t * 0.6) % 1
      P.H.flow[3].offset.y = (t * 1.8) % 1
    }
    // вода в ванне поднимается
    if (P.A.streams[0].visible) P.A.tubWater.position.y = Math.min(L9 + 0.5, P.A.tubWater.position.y + dt * 0.004)
    // дверь квартиры: захлопывается с дрожью
    doorOpen += (doorTo - doorOpen) * Math.min(1, dt * (doorTo ? 3 : 9))
    const sl = t - slamAt
    const shake = sl >= 0 && sl < 1.2 ? Math.exp(-sl * 4) * Math.sin(sl * 50) : 0
    P.H.aptDoor.rotation.y = doorOpen * 70 * D2R + shake * 0.01
    door8Open += (door8To - door8Open) * Math.min(1, dt * 5)
    P.H.door8.rotation.y = door8Open * 75 * D2R
    // колясочка катится перед мамашей
    if (pram.visible) {
      mama.root.getWorldPosition(pramPos)
      const a = (mama.v.turn ?? 0) * D2R
      pram.position.set(pramPos.x + Math.sin(a) * 0.62, pramPos.y + 0.12, pramPos.z + Math.cos(a) * 0.62)
      pram.rotation.set(0, a - Math.PI / 2, 0.35)
    }
    // «арлекин»: цветные пятна на полу ярче, когда он на площадке
    P.H.patches.forEach((p, i) => ((p.material as THREE.MeshBasicMaterial).opacity = i === NF - 2 ? 0.5 + harlequin * 0.35 : 0.5))
    beamM.opacity += (harlequin * 0.42 - beamM.opacity) * Math.min(1, dt * 3)
    beam.visible = beamM.opacity > 0.01
    // дети играют: мячик скачет, скакалка крутится
    const ball = P.O.ball
    ball.position.y = 0.15 + Math.abs(Math.sin(t * 3.2)) * 1.2
    ball.position.x = 15.0 + Math.sin(t * 0.6) * 0.8
    P.O.rope.rotation.x = t * 7
    kids[1].root.position.y = 0.05 + Math.max(0, Math.sin(t * 7)) * 0.18
    kids[0].v.armR0 = 60 + Math.sin(t * 3.2) * 40
    // грузовик проезжает
    if (truckT >= 0) {
      truckT += dt
      const x = -16 + (truckT % 9) * 7
      P.O.truck.position.x = x
      P.O.truck.position.y = Math.sin(t * 17) * 0.01
      for (const w of P.O.wheels) w.rotation.z = -x / 0.42
    } else P.O.truck.position.x = -60
    // гл. XXV: голый икает; рассказывает, то омрачаясь, то нервно смеясь; собирает воду ведром
    const hg = t - hicAt
    if (hg >= 0 && hg < 1.4 && naked.root.visible) {
      const q = Math.max(0, Math.sin(hg * Math.PI * 5))
      naked.v.bow = 12 - q * 16
      naked.v.headX = -4 - q * 10
      naked.root.position.y = L9 + q * 0.035
      if (q > 0.6) naked.say(0.1)
    }
    if (last === 'grieve') {
      d.v.armR0 = 90 + Math.sin(t * 2.6) * 30
      d.v.armL0 = 60 + Math.sin(t * 1.9 + 1) * 20
      d.v.headX = Math.sin(t * 0.7) * 12
      if (Math.sin(t * 3) > -0.3) d.say(0.15)
    }
    if (last === 'bucket') d.v.bow = 46 + Math.sin(t * 2.2) * 10
    // Остап: стучит; хохочет у перил; ногтем в замке; рассказывает
    if (oLast === 'knock') ostap.v.armR2 = 84 + Math.max(0, Math.sin(t * 9)) * 30
    if (oLast === 'laugh' && !walker(ostap).active) {
      ostap.v.bow = 44 + Math.sin(t * 11) * 6
      ostap.root.rotation.z = Math.sin(t * 7) * 0.03
      if (Math.sin(t * 5) > 0) ostap.say(0.2)
    }
    if (oLast === 'nail') ostap.v.armR3 = -20 + Math.sin(t * 2.2) * 25
    if (oLast === 'tell') {
      ostap.v.armR0 = 70 + Math.sin(t * 2.1) * 18
      ostap.v.headY = -12 + Math.sin(t * 0.8) * 10
    }
    // капля — с площадки восьмого этажа Остапу на голову; водопадик в глаза — струя и брызги
    const dg = t - dropAt
    P.H.drop.visible = dg >= 0 && dg < 0.6
    if (P.H.drop.visible) {
      const q = clamp01(dg / 0.55)
      P.H.drop.position.set(ostap.root.position.x, L(7) + 3.0 - q * q * 1.2, ostap.root.position.z + 0.05)
    }
    const sg = t - splashAt
    P.H.splash.visible = sg >= 0 && sg < 2.2
    if (P.H.splash.visible)
      P.H.spray.forEach((s2, i) => {
        const q = (sg * 1.6 + i / 9) % 1
        s2.position.set(Math.sin(i * 2.1) * 0.25 * q, 1.62 + Math.cos(i * 1.3) * 0.08 - q * 0.6, -0.12 + Math.cos(i * 2.1) * 0.25 * q)
        s2.material.opacity = 0.75 * (1 - q)
      })
    // стул в потоке подрагивает, «собирался немедленно уплыть»; окурки всплыли
    if (flooding && P.A.chair.parent === k.root) {
      const sitting = oLast === 'chair' || oLast === 'tell'
      P.A.chair.rotation.z = sitting ? 0 : Math.sin(t * 23) * 0.01
      P.A.chair.position.x = CHAIR.x + (sitting ? 0 : Math.sin(t * 17) * 0.005)
    }
    P.A.butts.position.y = L9 + 0.02 + (flooding ? 0.034 + Math.sin(t * 1.1) * 0.003 : 0)
    // кадры говорящих
    frame('ernest', d)
    frame('ostap', ostap)
    frame('woman', mama)
    frame('old', old)
  })

  // цветные отсветы окна между восьмым и девятым — на фигуре «арлекина»: цветные огоньки и косой столб
  // света из «высоченного окна», пёстрый ромбами и квадратами
  const beamM = new THREE.MeshBasicMaterial({ map: patchTex(), transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, side: THREE.DoubleSide, toneMapped: false })
  const beam = k.group(1.5, MID(NF - 1), -0.9)
  for (const [ry, z] of [
    [0, 0.25],
    [0, -0.15],
    [90, 0],
    [60, 0],
  ] as const)
    k.plane(1.7, 2.4, beamM, 0, 1.25, z, { parent: beam, ry })
  for (const c of beam.children) c.renderOrder = 4
  P.views.ernest = { at: [7.5, L9 + 1.0, -2.4], w: 2.6, h: 2.3, yaw: 8, pitch: 6 }
  P.views.ostap = { at: [SX1 - 0.46, L9 + 1.0, DOORZ], w: 3.2, h: 2.8, yaw: -78, pitch: 5 }
  P.views.woman = { at: [FBc, MID(5) + 1.5, -2.6], w: 3.2, h: 2.8, yaw: -80, pitch: 5 }
  P.views.old = { at: [BDOOR.x0 + 0.5, L(NF - 1) + 1.0, SZ0 + 0.8], w: 3.0, h: 2.6, yaw: -70, pitch: 5 }
  return { update }
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  // жаркий день: солнце стоит над двором, бьёт в окна квартиры; фасад и лестница — в тени
  day: {
    sky: ['#9ab4cc', '#d6dedc', '#f2eada'],
    sun: { dir: [-0.22, 0.86, -0.46], color: '#fff0d2', power: 3.9 },
    hemi: { sky: '#eef0e6', ground: '#6a5a44', power: 1.3 },
    fog: { color: '#e8e2d2', density: 0.0045 },
    exposure: 1.14,
    sat: 0.44,
    clouds: { color: '#ffffff', opacity: 0.45 },
    ink: '#20160e',
    paper: '#f2e4c6',
    vignette: 0.44,
  },
  // «сумеречная церковная тишина» лестницы
  stairs: {
    sky: ['#7a8a98', '#a8aea8', '#c8c2b2'],
    sun: { dir: [-0.22, 0.86, -0.46], color: '#e8dcc4', power: 1.6 },
    hemi: { sky: '#a8aeb0', ground: '#3a3028', power: 0.75 },
    fog: { color: '#8a8478', density: 0.004 },
    exposure: 1.3,
    sat: 0.4,
    ink: '#120c08',
    paper: '#e8d8bc',
    vignette: 0.62,
  },
}

// ───────────── виды ─────────────

const views: Record<string, View3D> = {
  house: { at: [8.4, 15.8, -1.0], w: 26, h: 34, yaw: -26, pitch: 4 },
  wide: { at: [9.6, L9 + 1.5, -3.2], w: 17.5, h: 7.6, yaw: 6, pitch: 4 },
  hall: { at: [(ROOMS.hall.x0 + ROOMS.hall.x1) / 2, L9 + 1.3, -3.6], w: 3.6, h: 3.4, yaw: 10, pitch: 6 },
  dining: { at: [7.3, L9 + 1.3, -3.4], w: 4.6, h: 3.6, yaw: 6, pitch: 6 },
  desk: { at: [DESK.x, L9 + 0.95, DESK.z], w: 2.4, h: 2.0, yaw: 12, pitch: 14 },
  chair: { at: [CHAIR.x, L9 + 0.6, CHAIR.z], w: 1.7, h: 1.5, yaw: 14, pitch: 14 },
  bedroom: { at: [11.15, L9 + 1.4, -3.4], w: 4.4, h: 3.6, yaw: 4, pitch: 6 },
  trumo: { at: [TRUMO.x + 0.2, L9 + 1.5, TRUMO.z], w: 2.0, h: 2.8, yaw: 50, pitch: 4 },
  flakes: { at: [TRUMO.x + 0.8, L9 + 0.3, TRUMO.z], w: 1.8, h: 1.4, yaw: 20, pitch: 34 },
  window: { at: [AWIN[0].x, L9 + 1.5, SZ0 + 0.6], w: 2.6, h: 2.6, yaw: 14, pitch: 6 },
  shaft: { at: [13.7, 0.2, -10.3], w: 9, h: 9, yaw: 0, pitch: 82 },
  kitchen: { at: [14.3, L9 + 1.3, -3.6], w: 3.4, h: 3.2, yaw: 8, pitch: 6 },
  ktap: { at: [SINK.x - 0.05, L9 + 1.05, SINK.z], w: 1.0, h: 0.9, yaw: -38, pitch: 10 },
  backdoor: { at: [(BACK.x0 + BACK.x1) / 2, L9 + 1.15, SZ0 + 0.1], w: 1.8, h: 2.4, yaw: 12, pitch: 4 },
  bath: { at: [16.75, L9 + 1.2, -3.6], w: 3.0, h: 3.0, yaw: -4, pitch: 8 },
  tub: { at: [TUBX, L9 + 0.9, TUBZ], w: 2.4, h: 1.9, yaw: 6, pitch: 16 },
  tap: { at: [TUB.x1 - 0.12, L9 + TUB.h + 0.25, SZ0 + 0.2], w: 0.7, h: 0.6, yaw: 12, pitch: 8 },
  mug: { at: [TUB.x0 + 0.55, L9 + TUB.h + 0.06, TUB.z1 - 0.02], w: 0.42, h: 0.36, yaw: 10, pitch: 18 },
  landing: { at: [1.55, L9 + 1.25, -4.9], w: 4.8, h: 3.8, yaw: -82, pitch: 6 },
  door: { at: [SX1 - 0.05, L9 + 1.2, DOORZ], w: 2.3, h: 2.6, yaw: -55, pitch: 3 },
  lock: { at: [SX1 - 0.02, L9 + 1.32, DOOR.z1 - 0.16], w: 0.42, h: 0.36, yaw: -80, pitch: 2 },
  well: { at: [1.55, L(6), -3.0], w: 4.6, h: 12, yaw: -72, pitch: 40 },
  down: { at: [1.5, L(5) + 1, -3.1], w: 7.0, h: 26, yaw: -90, pitch: 6 },
  stairs: { at: [1.5, L(7) + 1.6, -3.2], w: 8.6, h: 12.5, yaw: -90, pitch: 4 },
  mid: { at: [1.4, MID(NF - 1) + 1.25, -1.3], w: 4.2, h: 3.6, yaw: -112, pitch: 5 },
  vitrage: { at: [1.5, MID(NF - 1) + 2.0, -0.7], w: 3.0, h: 3.6, yaw: -138, pitch: 4 },
  floor8: { at: [1.6, L(NF - 1) + 1.2, -4.9], w: 4.8, h: 3.6, yaw: -80, pitch: 5 },
  floor6: { at: [1.6, L(6) + 1.2, -4.7], w: 4.8, h: 3.8, yaw: -82, pitch: 5 },
  pram: { at: [1.5, MID(3), -3.0], w: 4.6, h: 4.4, yaw: -86, pitch: 8 },
  footprints: { at: [1.5, L9 + 0.1, -5.0], w: 2.6, h: 2.2, yaw: -70, pitch: 58 },
  street: { at: [7, 1.2, TRUCK_Z - 1], w: 17, h: 11, yaw: 12, pitch: 26 },
  // гл. XXV
  pov: { at: [2.35, L9 + 0.55, -5.45], w: 2.6, h: 2.2, yaw: 0, pitch: 22 },
  waterfall: { at: [1.5, L(8) + 1.0, -3.3], w: 5.2, h: 9.2, yaw: -84, pitch: 4 },
  seven: { at: [1.5, L(7) + 1.35, -4.5], w: 3.0, h: 2.7, yaw: -76, pitch: 6 },
  splash: { at: [WELL_X, L(7) + 1.7, -4.4], w: 1.7, h: 1.5, yaw: -66, pitch: 4 },
  threshold: { at: [SX1 - 0.3, L9 + 0.15, DOORZ + 0.1], w: 1.9, h: 1.4, yaw: -56, pitch: 26 },
  whirl: { at: [CHAIR.x - 0.2, L9 + 0.1, CHAIR.z + 0.9], w: 2.6, h: 2.0, yaw: 6, pitch: 44 },
  burun: { at: [CHAIR.x, L9 + 0.14, CHAIR.z], w: 1.3, h: 1.0, yaw: 16, pitch: 26 },
  slippers: { at: [10.9, L9 + 0.1, -4.6], w: 2.6, h: 2.0, yaw: 4, pitch: 36 },
  butts: { at: [12.82, L9 + 0.06, -6.12], w: 0.7, h: 0.55, yaw: 0, pitch: 42 },
  lock25: { at: [SX1 - 0.05, L9 + 1.3, DOOR.z1 - 0.18], w: 0.7, h: 0.6, yaw: -38, pitch: 4 },
  bucket: { at: [CHAIR.x + 1.6, L9 + 0.7, CHAIR.z + 1.2], w: 2.2, h: 1.9, yaw: 10, pitch: 12 },
  bye: { at: [AX0 + 0.8, L9 + 1.1, DOORZ + 0.6], w: 2.8, h: 2.4, yaw: 12, pitch: 6 },
  pocket: { at: [AX0 + 0.5, L9 + 0.76, DOORZ + 0.7], w: 0.8, h: 0.7, yaw: 4, pitch: 10 },
  // говорящие (следуют за куклой)
  ernest: { at: [7.5, L9 + 1.0, -2.4], w: 2.6, h: 2.3, yaw: 8, pitch: 6 },
  woman: { at: [FBc, MID(5) + 1.5, -2.6], w: 3.2, h: 2.8, yaw: -80, pitch: 5 },
  old: { at: [BDOOR.x0 + 0.5, L(NF - 1) + 1.0, SZ0 + 0.8], w: 3.0, h: 2.6, yaw: -70, pitch: 5 },
  ostap: { at: [SX1 - 0.46, L9 + 1.0, DOORZ], w: 3.2, h: 2.8, yaw: -78, pitch: 5 },
}

export const ernest3d: Scene3D = {
  id: 'ernest',
  title: 'Квартира под крышей девятиэтажного дома',
  fov: 30,
  shadow: { center: [8.5, L9, -3.4], size: 12 },
  cast: [ERNEST, ERNEST_BARE, ERNEST_WET, OSTAP_DANDY, BARYSHNYA, MAMASHA, STARUSHKA, MALCHIK, DEVOCHKA],
  defaultTime: 'day',
  times,
  liveViews: true,
  build(k) {
    const M = mats(k)
    const H = house(k, M)
    const A = apartment(k, M)
    const O = outside(k, M)
    const P = people(k, { views, H, A, O })
    // заливающий свет: перед срезом квартиры и сбоку от лестницы
    const fill = (x: number, y: number, z: number, power: number, dist: number, color = '#fff1dc') => {
      const l = new THREE.PointLight(new THREE.Color(color), power, dist, 1.2)
      l.position.set(x, y, z)
      k.root.add(l)
      return l
    }
    const fills = [fill(9, L9 + 2.2, 4.5, 26, 16), fill(-5, L(7), -3, 30, 18)]
    let bulbsLit = false
    k.timed.push((time) => {
      const dim = time === 'stairs'
      fills[0].intensity = dim ? 14 : 26
      fills[1].intensity = dim ? 9 : 30
      bulbsLit = dim
      for (const b of H.bulbs) {
        ;(b.mesh.material as THREE.MeshBasicMaterial).color.set(dim ? '#fff2c8' : '#c8c0b0')
        if (b.light) b.light.intensity = dim ? 3.6 : 0
      }
    })
    void bulbsLit
    k.flagHooks.push(P.update)
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(ernest3d.hotspots)) k.ball(0.04, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })
    void SANS
  },
  views,
  hotspots: {
    trumo: [TRUMO.x + 0.08, L9 + 1.7, TRUMO.z],
    desk: [DESK.x, L9 + DESK.h + 0.02, DESK.z + 0.2],
    chair: [CHAIR.x, L9 + 0.5, CHAIR.z],
    mug: [TUB.x0 + 0.55, L9 + TUB.h + 0.08, TUB.z1 - 0.02],
    tap: [TUB.x1 - 0.12, L9 + TUB.h + 0.2, SZ0 + 0.2],
    window: [AWIN[0].x, L9 + 1.6, SZ0 - 0.1],
    lock: [SX1 - 0.03, L9 + 1.34, DOOR.z1 - 0.16],
    vitrage: [1.5, MID(NF - 1) + 2.5, -0.4],
    backdoor: [(BACK.x0 + BACK.x1) / 2, L9 + 1.1, SZ0 - 0.02],
    // гл. XXV
    whirl: [CHAIR.x - 0.2, L9 + 0.06, CHAIR.z + 0.9],
    slippers: [10.9, L9 + 0.08, -4.8],
    butts: [12.8, L9 + 0.06, -6.1],
    bucket: [CHAIR.x + 2.05, L9 + 0.2, CHAIR.z + 1.75],
    pocket: [AX0 + 0.5, L9 + 0.76, DOORZ + 0.72],
    threshold: [SX1 - 0.08, L9 + 0.05, DOORZ],
  },
}
