// Музей мебельного мастерства (глава XVIII «Музей мебели»; вестибюль — и в главе XVII) — в объёме.
// Двухэтажный особняк в разрезе, как кукольный домик: передней стены нет, зритель смотрит из +Z в сторону −Z.
//
// Слева — переулок: тротуар, мостовая, извозчик у тумбы; на торцевой стене особняка — подъезд с колоннами,
// у дверей вывеска «МУЗЕЙ МЕБЕЛЬНОГО МАСТЕРСТВА».
// Первый этаж, слева направо:
//   вестибюль — «малахитовая колонна», парадная лестница «с мраморными изваяниями на площадках» (гл. XVII),
//     касса; у колонны — «человек в подержанной бороде»;
//   «огромный белый двухсветный зал с колоннами» (в два света — во всю высоту дома): в дальнем от галереи конце —
//     мебель «в стиле шик-модерн», у входа из галереи — гарнитур Луи-Сез и экскурсия;
//   галерея — «парчовые кресла итальянского Возрождения», «голландские шкафы», «большая готическая кровать
//     с балдахином на черных витых колоннах»;
//   зал александровской мебели — с тем самым бюро («Оно чудно подошло бы к нашей комнате»);
//   контора заведующего — книги на полках («Он полез в книги»).
// Второй этаж:
//   «маленькие квадратные комнаты, с такими низкими потолками, что каждый входящий туда человек казался гигантом» —
//     павловский ампир: «Два квадратных шкафа, стеклянные дверцы которых были крест-накрест пересечены копьями»,
//     безбрежный письменный стол, по углам кресла, «верхушки которых были загнуты на манер бараньих рогов»;
//   «неожиданный коридор»: «По левую руку от самого пола шли низенькие полукруглые окна» — над белым залом;
//   красная гостиная — «ореховая мебель на гнутых ножках», двадцать гамбсовских стульев «вдоль стены и вокруг
//     стола», «Диван в углу тоже окружали стулья», кресло, где сидит Лиза; окно; одна дверь — «Из гостиной не было
//     выхода»;
//   «круглая комната с верхним светом, меблированная, казалось, только цветочными подушками»;
//   склад над конторой («Ее свалили в склад»).
//
// Время: day — воскресный день, солнце из окон («Солнце лежало на персиковой обивке кресел»).
// Флаги (куклы стоят там, куда их поставил флаг; при смене флага в той же комнате — идут):
//   liza  = porch | sign | vest | up | empire | armchair | plaque | corridor | window | red | rotunda | gallery |
//           hall | modern | arm | bed | bureau | reddoor | sit | alone
//   ostap = below | modern | arm | bed | bureau | reddoor | window | count | walk | back | stairs | office | porch | cab
//   ipp   = below | modern | arm | bed | bureau | reddoor | window | count | walk | sit | hand | kiss | stairs | porch | cab
//   bor=0 — убрать бородача от колонны (по умолчанию стоит и «цедит сквозь усы»);
//   tour  = '' (экскурсия в зале у мебели Луи-Сез) | porch (у подъезда, гл. XVII) | vest (в вестибюле);
//   office = talk | books — контора: Остап у заведующего / заведующий полез в книги;
//   store=chairs — десять стульев на складе (рассказ Остапа);
//   bolshoi=1 — Большой театр «чернильным прибором» на столе; mattress=1 — Лизин «матрац в красную полоску»
//           рядом с креслом; cab=go — пролётка трогается.
// Виды говорящих (liza, ostap, ipp, bor) следуют за куклой: при смене флагов кадр пересчитывается.
// (Разработка: ?hotdbg — красные бусины на местах меток.)

import * as THREE from 'three'
import { beast, type BeastLook } from '../../../src/stage3d/beast'
import type { Scene3D, TimePreset, View3D } from '../../../src/stage3d/diorama'
import { ARMS, doll, type Doll, type Pose } from '../../../src/stage3d/doll'
import { type Flags, type Kit, type V3 } from '../../../src/stage3d/kit'
import { canvasTex, chintz, ensureDrawn, plaster, planks, roofTin, signTex, speckle, stains } from '../../../src/stage3d/textures'
import { LIZA_CAP, OSTAP_DANDY } from './cast'
import { BORODACH, EKSKURS, GID, IPPOLIT_BALD_HAT, IZVOZCHIK, POSETITELI, ZAV } from './cast/ch18'
import { arch, chairSet, hole, lunette, picture, rep, room as cutRoom, rope, sash as cutSash, sashZ as cutSashZ, slab, tm, turnTo, wallX, wallZ, type RoomDef as CutRoomDef } from './parts/cutaway'
import { chairMats, gambsChair, type ChairMats } from './parts/gambs'
import { drape, marbleTex, rect, rod, soft, taper, type P2 } from './parts/shapes'

const D2R = Math.PI / 180
const SERIF = "'Old Standard TT', Georgia, serif"

// ───────────── размеры ─────────────

/** Толщина стен; срез «четвёртой стены»; задние стены: обычная, зала и коридора, ампирных комнат. */
const T = 0.3
const ZF = 1.4
const ZB = -6.6
const ZH = -9.4
const ZE = -4.6
/** Этажи: потолок первого, пол второго, потолки ампирных комнат, коридора, гостиной; потолок зала; верх карниза. */
const HG = 4.4
const YU = 4.75
const YE = YU + 2.3
const YC = YU + 3.45
const YR = YU + 3.85
const YH = 9.3
const YT = 9.75
/** Уровень улицы (подъезд — три ступени вверх). */
const YS = -0.5

/** Внутренние грани комнат по X. */
const X = {
  out0: -20.3,
  vest0: -20.0,
  vest1: -5.3,
  empA0: -20.0,
  empA1: -14.0,
  empB0: -13.7,
  empB1: -8.0,
  corr0: -7.7,
  corr1: -5.3,
  hall0: -5.0,
  hall1: 11.0,
  gal0: 11.3,
  gal1: 20.0,
  alex0: 20.3,
  alex1: 27.3,
  off0: 27.6,
  off1: 31.6,
  out1: 31.9,
}

/** Входные двери (в левой торцевой стене), двери вестибюль→зал и зал→галерея, галерея→александровский зал. */
const DOOR_IN = { z0: -2.5, z1: -0.9, h: 3.0 }
const HDOOR = { z0: -3.4, z1: -1.4, h: 3.3 }
const ADOOR = { z0: -3.0, z1: -1.6, h: 2.8 }
const ODOOR = { z0: -2.6, z1: -1.4, h: 2.4 }
/** Дверь гостиная→ротонда (единственная: «Из гостиной не было выхода»), ампирные двери, дверь в коридор. */
const RDOOR = { z0: -1.8, z1: -0.4, h: 2.6 }
const EDOOR = { z0: -1.9, z1: -0.6, h: 2.0 }
const CDOOR = { z0: -3.9, z1: -2.9, h: 2.05 }
/** Полукруглые окна коридора у самого пола (в левой стене зала): центры по Z, радиус. */
const LUNE = { zs: [-8.0, -6.2, -4.4, -2.6, -0.8], r: 0.68 }
/** Окна зала: оси по X; нижний свет (арки) и верхний свет. */
const HWIN = { xs: [-2.0, 1.6, 5.2, 8.8], w: 1.5, lo: [0.9, 4.1], hi: [5.6, 7.6] }

/** Вестибюль: малахитовая колонна, лестница (низ справа, верх слева, площадка посередине), касса. */
const COLUMN = { x: -13.0, z: -1.6, r: 0.3 }
const STAIR = { xb: -7.6, xl: -12.7, xr: -14.3, xt: -19.4, z0: ZB, z1: -5.0, rise: 0.1583, tread: 0.34 }
const KASSA = { x: -16.7, z: -5.62 }

/** Ампирная комната А: шкафы, окно, стол, кресла по углам, табличка (на правой стене). */
const EMP = { x0: X.empA0, x1: X.empA1, xm: (X.empA0 + X.empA1) / 2 }
const CAB_X = [-18.3, -16.85]
const EWIN = { x: -15.55, w: 0.8, y0: 0.7, y1: 1.95 }
const DESK = { x: -17.15, z: -1.75, w: 2.9, d: 1.4, h: 0.78 }
const ARMCH: [number, number, number][] = [
  [-19.42, -4.0, 42],
  [-14.6, -4.0, -42],
  [-19.42, 0.85, 136],
]
const PLAQUE = { z: -0.15, y: 1.45 }
/** Окно в левой торцевой стене ампирной комнаты. */
const EWIN_L = { z0: -2.6, z1: -1.6, y0: 0.7, y1: 1.95 }

/** Зал: шик-модерн (слева, у коридора), Луи-Сез (справа, у дверей галереи). */
const MODERN = { x: -2.6, z: -4.6 }
const LOUIS = { x: 6.6, z: -4.8 }

/** Красная гостиная: стол, диван в углу, кресло Лизы, окно. */
const RED = { x0: X.gal0, x1: X.gal1, y: YU }
const RTABLE: P2 = [15.0, -2.7]
const SOFA = { x: 12.75, z: -5.7, turn: 30 }
const LIZA_CH = { x: 17.35, z: -0.15, turn: -32 }
const IPP_CH = { x: 16.45, z: 0.25, turn: 58 }
const RWIN = { x: 16.2, w: 1.6, y0: 0.75, y1: 3.0 }

/** Ротонда: срез проходит через её середину — видна задняя половина круга; купол сплюснут в DOME раз. */
const ROT = { x: 23.8, z: 1.1, r: 3.42 }
const DOME = 0.25
const ROT_TOP = YR + ROT.r * DOME + 0.12

/** Проём ротонды в срезе: прямоугольник стен и полуэллипс купола. */
function rotHole(): P2[] {
  const pts: P2[] = [
    [ROT.x - ROT.r + 0.02, YU],
    [ROT.x + ROT.r - 0.02, YU],
  ]
  for (let i = 0; i <= 24; i++) {
    const a = (i / 24) * Math.PI
    pts.push([ROT.x + Math.cos(a) * (ROT.r - 0.02), YR - 0.04 + Math.sin(a) * (ROT.r * DOME - 0.02)])
  }
  return pts
}
/** Галерея: готическая кровать (изголовьем к задней стене). */
const BED = { x0: 16.55, x1: 19.0, z0: ZB + 0.12, z1: -3.85, top: 3.55 }
/** Александровский зал: бюро. */
const BUREAU = { x: 25.2, z: ZB + 0.3 }

/** Улица: бордюр, середина мостовой; пролётка у тротуара. */
const CURB = -23.0
const CAB = { x: -24.6, z: -5.6 }

/** Высота лестницы в точке x (по оси марша). */
function stairY(x: number): number {
  const S = STAIR
  const run1 = (S.xb - x) / S.tread
  if (x >= S.xl) return Math.max(0, run1 * S.rise)
  const y1 = ((S.xb - S.xl) / S.tread) * S.rise
  if (x >= S.xr) return y1
  return Math.min(YU, y1 + ((S.xr - x) / S.tread) * S.rise)
}

// ───────────── фактуры ─────────────

/** Шахматный мраморный пол вестибюля. */
function checkerTex(): THREE.CanvasTexture {
  return canvasTex('mus-checker', 256, 256, (ctx, w, h, rnd) => {
    const s = 64
    for (let y = 0; y < h; y += s)
      for (let x = 0; x < w; x += s) {
        const dark = ((x + y) / s) % 2 === 1
        ctx.fillStyle = dark ? '#2e2a26' : '#e8e2d4'
        ctx.fillRect(x, y, s, s)
        ctx.strokeStyle = dark ? 'rgba(200,190,170,0.18)' : 'rgba(90,80,60,0.18)'
        ctx.lineWidth = 0.8
        for (let i = 0; i < 3; i++) {
          ctx.beginPath()
          let px = x + rnd() * s
          let py = y
          ctx.moveTo(px, py)
          for (let j = 0; j < 5; j++) {
            px += (rnd() - 0.5) * 22
            py += s / 5
            ctx.lineTo(px, py)
          }
          ctx.stroke()
        }
        ctx.fillStyle = 'rgba(0,0,0,0.25)'
        ctx.fillRect(x, y, s, 1)
        ctx.fillRect(x, y, 1, s)
      }
    stains(ctx, w, h, rnd, 6, 0.1, 0.6)
  })
}

/** Паркет «ёлочкой». */
function parquetTex(): THREE.CanvasTexture {
  return canvasTex('mus-parquet', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#9a6c40'
    ctx.fillRect(0, 0, w, h)
    const L = 64
    const W = 16
    for (let row = -1; row < h / W + 2; row++)
      for (let col = -1; col < w / L + 2; col++) {
        for (const side of [0, 1]) {
          ctx.save()
          const x = col * L + (side ? L / 2 : 0)
          const y = row * W * 2 + (side ? W : 0)
          ctx.translate(x, y)
          ctx.rotate(side ? -Math.PI / 4 : Math.PI / 4)
          const k = 0.82 + rnd() * 0.3
          ctx.fillStyle = `rgb(${Math.round(168 * k)},${Math.round(116 * k)},${Math.round(66 * k)})`
          ctx.fillRect(0, 0, L * 0.72, W)
          ctx.strokeStyle = 'rgba(40,22,8,0.45)'
          ctx.lineWidth = 0.8
          ctx.strokeRect(0, 0, L * 0.72, W)
          ctx.restore()
        }
      }
    stains(ctx, w, h, rnd, 10, 0.12, 0.7)
  })
}

/** Красная шёлковая штофная обивка стен — «красная гостиная». */
function damaskTex(): THREE.CanvasTexture {
  return canvasTex('mus-damask', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#8a1e14'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#a42c1e'
    const motif = (cx: number, cy: number) => {
      ctx.beginPath()
      ctx.moveTo(cx, cy - 34)
      ctx.bezierCurveTo(cx + 26, cy - 22, cx + 24, cy + 6, cx, cy + 34)
      ctx.bezierCurveTo(cx - 24, cy + 6, cx - 26, cy - 22, cx, cy - 34)
      ctx.fill()
      ctx.fillStyle = '#741610'
      ctx.beginPath()
      ctx.ellipse(cx, cy, 7, 12, 0, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = '#a42c1e'
      for (const s of [-1, 1]) {
        ctx.beginPath()
        ctx.ellipse(cx + s * 18, cy - 26, 5, 9, s * 0.6, 0, Math.PI * 2)
        ctx.fill()
      }
    }
    for (let y = 0; y <= h; y += 128) for (let x = 0; x <= w; x += 128) motif(x + 64, y + 64)
    for (let y = 0; y <= h; y += 128) for (let x = 0; x <= w; x += 128) motif(x, y)
    for (let i = 0; i < h; i += 2) {
      ctx.fillStyle = `rgba(255,220,200,${0.015 + rnd() * 0.02})`
      ctx.fillRect(0, i, w, 1)
    }
  })
}

/** Малахит: концентрические полосы, разводы, «почки». */
function malachiteTex(): THREE.CanvasTexture {
  return canvasTex('mus-malachite', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#1d5c40'
    ctx.fillRect(0, 0, w, h)
    for (let n = 0; n < 7; n++) {
      const cx = rnd() * w
      const cy = rnd() * h
      const R = 40 + rnd() * 90
      for (let r = R; r > 2; r -= 2 + rnd() * 3) {
        const k = rnd()
        ctx.strokeStyle = k < 0.33 ? '#0e3a26' : k < 0.66 ? '#2f8a5e' : '#4fae7e'
        ctx.globalAlpha = 0.55 + rnd() * 0.4
        ctx.lineWidth = 0.8 + rnd() * 2.4
        ctx.beginPath()
        ctx.ellipse(cx, cy, r, r * (0.55 + rnd() * 0.3), rnd() * 3, 0, Math.PI * 2)
        ctx.stroke()
      }
    }
    ctx.globalAlpha = 1
    speckle(ctx, w, h, rnd, 800, 0.08)
  })
}

/** Карельская берёза: золотистая древесина со свилью и «глазками». */
function birchTex(): THREE.CanvasTexture {
  return canvasTex('mus-birch', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#d2a35a'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 70; i++) {
      ctx.strokeStyle = `rgba(${120 + rnd() * 40},${70 + rnd() * 30},${20 + rnd() * 20},${0.25 + rnd() * 0.3})`
      ctx.lineWidth = 0.6 + rnd() * 1.6
      ctx.beginPath()
      let x = rnd() * w
      let y = rnd() * h
      ctx.moveTo(x, y)
      for (let j = 0; j < 8; j++) {
        x += (rnd() - 0.5) * 24
        y += (rnd() - 0.5) * 24
        ctx.lineTo(x, y)
      }
      ctx.stroke()
    }
    for (let i = 0; i < 90; i++) {
      ctx.fillStyle = `rgba(90,50,16,${0.3 + rnd() * 0.4})`
      ctx.beginPath()
      ctx.ellipse(rnd() * w, rnd() * h, 1 + rnd() * 2, 0.6 + rnd() * 1.2, rnd() * 3, 0, Math.PI * 2)
      ctx.fill()
    }
  })
}

/** Красное дерево: тёмная полированная древесина с косым слоем. */
function mahoganyTex(): THREE.CanvasTexture {
  return canvasTex('mus-mahog', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#4e2c1c'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 120; i++) {
      ctx.strokeStyle = `rgba(${rnd() < 0.5 ? '34,18,10' : '112,70,44'},${0.18 + rnd() * 0.25})`
      ctx.lineWidth = 0.5 + rnd() * 2
      const y = rnd() * h
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.bezierCurveTo(w * 0.3, y + (rnd() - 0.5) * 20, w * 0.7, y + (rnd() - 0.5) * 20, w, y + (rnd() - 0.5) * 10)
      ctx.stroke()
    }
  })
}

/** Персиковый шёлк с атласной полосой — обивка ампирных кресел. */
function peachTex(): THREE.CanvasTexture {
  return canvasTex('mus-peach', 128, 128, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#efb088'
    ctx.fillRect(0, 0, w, h)
    for (let x = 0; x < w; x += 32) {
      ctx.fillStyle = '#f6c6a2'
      ctx.fillRect(x + 4, 0, 10, h)
      ctx.fillStyle = 'rgba(160,90,50,0.25)'
      ctx.fillRect(x + 18, 0, 2, h)
    }
    for (let y = 8; y < h; y += 32)
      for (let x = 22; x < w; x += 32) {
        ctx.fillStyle = '#d8946c'
        ctx.beginPath()
        ctx.arc(x + 4, y, 3, 0, Math.PI * 2)
        ctx.fill()
      }
    speckle(ctx, w, h, rnd, 300, 0.05)
  })
}

/** Тик в красную полоску — Колин матрац. */
function stripeTex(): THREE.CanvasTexture {
  return canvasTex('mus-mattress', 128, 128, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#ece4d2'
    ctx.fillRect(0, 0, w, h)
    for (let x = 0; x < w; x += 16) {
      ctx.fillStyle = '#c8321f'
      ctx.fillRect(x + 2, 0, 7, h)
      ctx.fillStyle = 'rgba(160,30,20,0.6)'
      ctx.fillRect(x + 11, 0, 1.5, h)
    }
    stains(ctx, w, h, rnd, 5, 0.16, 0.3)
  })
}

/** Парча: золото по красному, гранатовый узор. */
function brocadeTex(): THREE.CanvasTexture {
  return canvasTex('mus-brocade', 128, 128, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#7a1e16'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#c9a24a'
    for (const [cx, cy] of [
      [32, 32],
      [96, 96],
      [96, 32],
      [32, 96],
    ]) {
      ctx.beginPath()
      ctx.ellipse(cx, cy, 14, 20, 0, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = '#7a1e16'
      ctx.beginPath()
      ctx.ellipse(cx, cy + 3, 7, 11, 0, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = '#c9a24a'
      ctx.fillRect(cx - 1, cy - 30, 2, 10)
    }
    speckle(ctx, w, h, rnd, 400, 0.12)
  })
}

/** Цветочные подушки ротонды: розы по тёмному полю, как на вышивке. */
function floralTex(): THREE.CanvasTexture {
  return canvasTex('mus-floral', 128, 128, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#3a3428'
    ctx.fillRect(0, 0, w, h)
    const rose = (x: number, y: number, r: number, c: string) => {
      ctx.fillStyle = '#5f7a46'
      for (let i = 0; i < 4; i++) {
        const a = i * 1.6 + rnd()
        ctx.beginPath()
        ctx.ellipse(x + Math.cos(a) * r * 1.4, y + Math.sin(a) * r * 1.4, r * 0.8, r * 0.35, a, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.fillStyle = c
      ctx.beginPath()
      ctx.arc(x, y, r, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = 'rgba(255,240,220,0.35)'
      ctx.beginPath()
      ctx.arc(x - r * 0.25, y - r * 0.2, r * 0.45, 0, Math.PI * 2)
      ctx.fill()
    }
    rose(30, 34, 13, '#c8321f')
    rose(94, 90, 15, '#d9a43a')
    rose(96, 26, 9, '#e2705a')
    rose(28, 98, 10, '#9a5aa0')
  })
}

/** Расписной плафон вестибюля: небо с облаками, гирлянда по краю. */
function plafondTex(): THREE.CanvasTexture {
  return canvasTex('mus-plafond', 256, 256, (ctx, w, h, rnd) => {
    const g = ctx.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, w * 0.6)
    g.addColorStop(0, '#dfe6e2')
    g.addColorStop(1, '#a9bcc0')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = 'rgba(255,250,240,0.8)'
    for (let i = 0; i < 9; i++) {
      const x = rnd() * w
      const y = rnd() * h
      for (let j = 0; j < 5; j++) {
        ctx.beginPath()
        ctx.arc(x + j * 9, y + Math.sin(j) * 5, 10 + rnd() * 9, 0, Math.PI * 2)
        ctx.fill()
      }
    }
    ctx.strokeStyle = '#c9a24a'
    ctx.lineWidth = 6
    ctx.strokeRect(10, 10, w - 20, h - 20)
    ctx.fillStyle = '#6a7a4a'
    for (let x = 16; x < w - 10; x += 14) {
      for (const y of [16, h - 16]) {
        ctx.beginPath()
        ctx.ellipse(x, y, 6, 3, 0.5, 0, Math.PI * 2)
        ctx.fill()
      }
    }
    for (let y = 16; y < h - 10; y += 14)
      for (const x of [16, w - 16]) {
        ctx.beginPath()
        ctx.ellipse(x, y, 3, 6, 0.5, 0, Math.PI * 2)
        ctx.fill()
      }
  })
}

/** Мостовая: булыжник. */
function cobbleTex(): THREE.CanvasTexture {
  return canvasTex('mus-cobble', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#5a554c'
    ctx.fillRect(0, 0, w, h)
    for (let y = 0; y < h; y += 16)
      for (let x = (y / 16) % 2 ? 0 : 9; x < w; x += 18) {
        const k = 0.75 + rnd() * 0.4
        ctx.fillStyle = `rgb(${Math.round(132 * k)},${Math.round(126 * k)},${Math.round(114 * k)})`
        ctx.beginPath()
        ctx.ellipse(x + rnd() * 2, y + 8, 7.5, 6.5, rnd(), 0, Math.PI * 2)
        ctx.fill()
      }
    stains(ctx, w, h, rnd, 8, 0.12, 0.5)
  })
}

/** Корешки книг рядами — в шкафах и на полках конторы. */
function booksTex(key: string, dusty = false): THREE.CanvasTexture {
  return canvasTex(`mus-books:${key}`, 128, 128, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#2a1e16'
    ctx.fillRect(0, 0, w, h)
    const cols = dusty ? ['#6a5e4a', '#5a4e3c', '#7a6e58', '#4e4436', '#8a7c62'] : ['#6a2a1e', '#2a3a5a', '#3a4a2a', '#7a5a2a', '#4a2a3a', '#8a6a3a']
    for (let row = 0; row < 2; row++) {
      let x = 2
      const y0 = row * 64 + 6
      while (x < w - 4) {
        const bw = 5 + rnd() * 8
        const bh = 40 + rnd() * 16
        ctx.fillStyle = cols[Math.floor(rnd() * cols.length)]
        ctx.fillRect(x, y0 + (56 - bh), bw - 1, bh)
        ctx.fillStyle = 'rgba(220,190,120,0.55)'
        ctx.fillRect(x + 1, y0 + (56 - bh) + 6, bw - 3, 2)
        ctx.fillRect(x + 1, y0 + 48, bw - 3, 1.5)
        x += bw
      }
      ctx.fillStyle = '#3e2a1a'
      ctx.fillRect(0, y0 + 56, w, 6)
    }
  })
}

/** Ковровая дорожка коридора: красная с каймой. */
function runnerTex(sfx = ''): THREE.CanvasTexture {
  return canvasTex(`mus-runner${sfx}`, 64, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#a42a1c'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#3a2a1e'
    ctx.fillRect(0, 0, 6, h)
    ctx.fillRect(w - 6, 0, 6, h)
    ctx.fillStyle = '#d9b26a'
    ctx.fillRect(8, 0, 2, h)
    ctx.fillRect(w - 10, 0, 2, h)
    for (let y = 16; y < h; y += 32) {
      ctx.beginPath()
      ctx.moveTo(w / 2, y - 9)
      ctx.lineTo(w / 2 + 9, y)
      ctx.lineTo(w / 2, y + 9)
      ctx.lineTo(w / 2 - 9, y)
      ctx.closePath()
      ctx.fill()
    }
    speckle(ctx, w, h, rnd, 300, 0.1)
  })
}

/** Табличка «с научным и идеологическим обоснованием павловского ампира». */
function plaqueTex(): THREE.CanvasTexture {
  return canvasTex('mus-plaque', 256, 192, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#efe8d4'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = '#2a241e'
    ctx.lineWidth = 3
    ctx.strokeRect(6, 6, w - 12, h - 12)
    ctx.fillStyle = '#1c1915'
    ctx.textAlign = 'center'
    ctx.font = `bold 22px ${SERIF}`
    ctx.fillText('ПАВЛОВСКИЙ АМПИР', w / 2, 38)
    ctx.font = `15px ${SERIF}`
    ctx.fillText('1796 — 1801', w / 2, 60)
    ctx.fillStyle = 'rgba(40,34,28,0.75)'
    for (let i = 0; i < 9; i++) {
      const y = 78 + i * 11
      let x = 22
      while (x < w - 26) {
        const ww = 6 + rnd() * 22
        ctx.fillRect(x, y, Math.min(ww, w - 26 - x), 3)
        x += ww + 4
      }
    }
    stains(ctx, w, h, rnd, 4, 0.1, 0.4)
  })
}

/** Витраж буфета «шик-модерн»: лилии и стебли. */
function stainedTex(): THREE.CanvasTexture {
  return canvasTex('mus-stained', 64, 128, (ctx, w, h) => {
    ctx.fillStyle = '#c9b46a'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#5f8a5a'
    ctx.beginPath()
    ctx.moveTo(w / 2, h)
    ctx.bezierCurveTo(w * 0.2, h * 0.6, w * 0.8, h * 0.4, w / 2, h * 0.18)
    ctx.lineWidth = 5
    ctx.strokeStyle = '#4a6a46'
    ctx.stroke()
    ctx.fillStyle = '#c8321f'
    ctx.beginPath()
    ctx.ellipse(w / 2, h * 0.16, 12, 16, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#6a8ab0'
    ctx.beginPath()
    ctx.ellipse(w * 0.3, h * 0.55, 8, 14, -0.5, 0, Math.PI * 2)
    ctx.ellipse(w * 0.7, h * 0.45, 8, 14, 0.5, 0, Math.PI * 2)
    ctx.fill()
    ctx.strokeStyle = '#2a241e'
    ctx.lineWidth = 2
    ctx.strokeRect(1, 1, w - 2, h - 2)
  })
}

/** Раскрытая конторская книга: графы и строчки. */
function ledgerTex(): THREE.CanvasTexture {
  return canvasTex('mus-ledger', 128, 96, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#ece4cc'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = 'rgba(60,40,30,0.25)'
    ctx.fillRect(w / 2 - 1, 0, 2, h)
    ctx.strokeStyle = 'rgba(160,40,30,0.5)'
    for (const x of [14, 50, 78, 114]) {
      ctx.beginPath()
      ctx.moveTo(x, 4)
      ctx.lineTo(x, h - 4)
      ctx.stroke()
    }
    ctx.fillStyle = 'rgba(30,26,40,0.7)'
    for (let y = 10; y < h - 6; y += 7)
      for (const x0 of [4, 68]) {
        let x = x0 + 12
        while (x < x0 + 56) {
          const ww = 3 + rnd() * 10
          ctx.fillRect(x, y, ww, 1.6)
          x += ww + 3
        }
      }
  })
}

/** Гравюры в рамках: пейзажи и профили. */
function engravingTex(kind: number): THREE.CanvasTexture {
  return canvasTex(`mus-engr:${kind}`, 64, 80, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#e8dfc6'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = 'rgba(40,32,24,0.7)'
    ctx.lineWidth = 0.8
    if (kind % 2) {
      // профиль в овале
      ctx.beginPath()
      ctx.ellipse(w / 2, h / 2, w * 0.36, h * 0.38, 0, 0, Math.PI * 2)
      ctx.stroke()
      ctx.fillStyle = 'rgba(40,32,24,0.65)'
      ctx.beginPath()
      ctx.ellipse(w / 2 + 2, h * 0.45, 9, 12, 0.2, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillRect(w / 2 - 10, h * 0.55, 22, 18)
    } else {
      // пейзаж: дерево, руина
      for (let y = h * 0.6; y < h - 6; y += 3) {
        ctx.beginPath()
        ctx.moveTo(6, y)
        ctx.lineTo(w - 6, y + rnd() * 2)
        ctx.stroke()
      }
      ctx.fillStyle = 'rgba(40,32,24,0.6)'
      ctx.beginPath()
      ctx.arc(w * 0.3, h * 0.4, 12, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillRect(w * 0.3 - 1.5, h * 0.4, 3, h * 0.25)
      ctx.fillRect(w * 0.6, h * 0.35, 8, h * 0.28)
      ctx.fillRect(w * 0.6 + 12, h * 0.42, 6, h * 0.21)
    }
    ctx.strokeStyle = '#3a2e22'
    ctx.lineWidth = 2
    ctx.strokeRect(3, 3, w - 6, h - 6)
  })
}

// ───────────── материалы и стены ─────────────
// Общие детали дома в разрезе — parts/cutaway.ts; здесь только размеры этого дома.

type RoomDef = Omit<CutRoomDef, 'zf'>
const room = (k: Kit, r: RoomDef, parent: THREE.Object3D) => cutRoom(k, { ...r, zf: ZF }, parent)
const sash = (k: Kit, x: number, y0: number, w: number, h: number, zi: number, frame: THREE.Material, glass: THREE.Material, parent: THREE.Object3D, o: { arch?: boolean; cols?: number; rows?: number } = {}) =>
  cutSash(k, x, y0, w, h, zi, T, frame, glass, parent, o)
const sashZ = (k: Kit, xMid: number, z: number, y0: number, w: number, h: number, frame: THREE.Material, glass: THREE.Material, parent: THREE.Object3D) =>
  cutSashZ(k, xMid, z, y0, w, h, T, frame, glass, parent)

const shared = new WeakMap<Kit, Record<string, THREE.MeshStandardMaterial>>()
/** Один материал на сцену (персиковый шёлк, парча). */
function once(k: Kit, key: string, make: () => THREE.MeshStandardMaterial): THREE.MeshStandardMaterial {
  let m = shared.get(k)
  if (!m) shared.set(k, (m = {}))
  return (m[key] ??= make())
}
const peachMat = (k: Kit) => once(k, 'peach', () => tm(k, rep(peachTex(), 1 / 0.32), { rough: 0.7 }))
const brocadeMat = (k: Kit) => once(k, 'brocade', () => tm(k, rep(brocadeTex(), 1 / 0.4), { rough: 0.7 }))

// ───────────── оболочка дома ─────────────

interface Mats {
  cut: THREE.Material
  core: THREE.Material
  frame: THREE.Material
  glass: THREE.MeshStandardMaterial
  gilt: THREE.Material
  bronze: THREE.Material
  white: THREE.Material
  marble: THREE.Material
  oak: THREE.Material
  oakD: THREE.Material
  mahog: THREE.Material
  birch: THREE.Material
  parquet: THREE.Material
  cord: THREE.Material
  brass: THREE.Material
  black: THREE.Material
}

function mats(k: Kit): Mats {
  return {
    cut: tm(k, rep(plaster('#cbbd9f', { worn: 0.3, key: 'mus-cut' }), 1 / 3), { rough: 0.95 }),
    core: k.mat('#b9ab90', { rough: 0.95 }),
    frame: k.mat('#ece6d6', { rough: 0.6 }),
    glass: new THREE.MeshStandardMaterial({ color: '#d6e2e0', roughness: 0.05, metalness: 0.2, transparent: true, opacity: 0.16, depthWrite: false }),
    gilt: k.mat('#c9a24a', { rough: 0.32, metal: 0.82 }),
    bronze: k.mat('#9a7a3a', { rough: 0.4, metal: 0.75 }),
    white: k.mat('#eee8da', { rough: 0.55 }),
    marble: tm(k, marbleTex('mus-white', '#efebe2', '#a8a294', 9), { rough: 0.3 }),
    oak: k.mat('#6b4a2c', { rough: 0.55 }),
    oakD: k.mat('#3e2a1a', { rough: 0.55 }),
    mahog: tm(k, mahoganyTex(), { rough: 0.35 }),
    birch: tm(k, birchTex(), { rough: 0.38 }),
    parquet: tm(k, rep(parquetTex(), 1 / 1.6), { rough: 0.35 }),
    cord: k.mat('#a8241c', { rough: 0.7 }),
    brass: k.mat('#c9a24a', { rough: 0.3, metal: 0.85 }),
    black: k.mat('#1a1614', { rough: 0.4 }),
  }
}

/** Сердцевина стен, перекрытия, срез, крыша, цоколь, земля. */
function shell(k: Kit, M: Mats): void {
  const g = k.group()
  const core = M.core
  const yb = YS
  // ── стены поперёк фасада ──
  // левая торцевая: входные двери, окно ампирной комнаты
  wallZ(k, X.out0, T, ZB - T, ZF, yb, YT, core, [arch(DOOR_IN.z0, 0, DOOR_IN.z1 - DOOR_IN.z0, DOOR_IN.h), hole(EWIN_L.z0, YU + EWIN_L.y0, EWIN_L.z1 - EWIN_L.z0, EWIN_L.y1 - EWIN_L.y0)], g)
  // между ампирными комнатами (только второй этаж)
  wallZ(k, X.empA1, T, ZE - T, ZF, HG, YE + 0.35, core, [hole(EDOOR.z0, YU, EDOOR.z1 - EDOOR.z0, EDOOR.h)], g)
  // ампирная Б / коридор
  wallZ(k, X.empB1, T, ZH - T, ZF, HG, YT, core, [hole(CDOOR.z0, YU, CDOOR.z1 - CDOOR.z0, CDOOR.h)], g)
  // левая стена зала: дверь из вестибюля, полукруглые окна коридора у пола
  wallZ(k, X.corr1, T, ZH - T, ZF, yb, YT, core, [arch(HDOOR.z0, 0, HDOOR.z1 - HDOOR.z0, HDOOR.h), ...LUNE.zs.map((z) => lunette(z, YU, LUNE.r))], g)
  // правая стена зала: дверь в галерею
  wallZ(k, X.hall1, T, ZH - T, ZF, yb, YT, core, [arch(HDOOR.z0, 0, HDOOR.z1 - HDOOR.z0, HDOOR.h)], g)
  // галерея|александровский зал, гостиная|ротонда
  wallZ(k, X.gal1, T, ZB - T, ZF, yb, YT, core, [hole(ADOOR.z0, 0, ADOOR.z1 - ADOOR.z0, ADOOR.h), arch(RDOOR.z0, YU, RDOOR.z1 - RDOOR.z0, RDOOR.h)], g)
  // александровский|контора
  wallZ(k, X.alex1, T, ZB - T, ZF, yb, YT, core, [hole(ODOOR.z0, 0, ODOOR.z1 - ODOOR.z0, ODOOR.h)], g)
  // правая торцевая: окно склада
  wallZ(k, X.off1, T, ZB - T, ZF, yb, YT, core, [hole(-3.4, YU + 1.6, 1.0, 1.0)], g)

  // ── стены вдоль фасада ──
  // вестибюль (низ) и площадка за ампирными комнатами
  wallX(k, X.out0, X.empB1, ZB, T, yb, YU + 0.5, core, [], g)
  wallX(k, X.empB1, X.corr1 + T, ZB, T, yb, HG + 0.4, core, [], g)
  // задняя стена ампирных комнат: окно комнаты А, окна Б, дверь с площадки в Б
  wallX(k, X.vest0, X.empB1, ZE, T, HG, YE + 0.35, core, [hole(EWIN.x - EWIN.w / 2, YU + EWIN.y0, EWIN.w, EWIN.y1 - EWIN.y0), hole(-12.6, YU + 0.7, 0.8, 1.25), hole(-9.6, YU + 0.7, 0.8, 1.25), hole(-11.4, YU, 0.9, 2.0)], g)
  // торец коридора: окно
  wallX(k, X.empB1, X.corr1, ZH, T, HG, YT, core, [hole(-7.0, YU + 1.0, 1.0, 1.6)], g)
  // зал: два света
  wallX(k, X.corr1, X.gal0, ZH, T, yb, YT, core, [...HWIN.xs.map((x) => arch(x - HWIN.w / 2, HWIN.lo[0], HWIN.w, HWIN.lo[1] - HWIN.lo[0])), ...HWIN.xs.map((x) => hole(x - HWIN.w / 2, HWIN.hi[0], HWIN.w, HWIN.hi[1] - HWIN.hi[0]))], g)
  // галерея и гостиная
  wallX(k, X.hall1, X.alex0, ZB, T, yb, YT, core, [hole(12.6, 1.1, 1.2, 2.3), hole(RWIN.x - RWIN.w / 2, YU + RWIN.y0, RWIN.w, RWIN.y1 - RWIN.y0)], g)
  // александровский зал и ротонда
  wallX(k, X.gal1, X.off0, ZB, T, yb, YT, core, [hole(21.6, 1.0, 1.2, 2.4)], g)
  // контора и склад
  wallX(k, X.alex1, X.out1, ZB, T, yb, YT, core, [hole(29.0, 1.0, 1.1, 2.2), hole(28.9, YU + 1.5, 0.9, 1.0)], g)

  // ── перекрытия ──
  // пол первого этажа — во всю длину
  k.box(X.out1 - X.out0, 0.46, ZF - ZH + T, core, (X.out0 + X.out1) / 2, yb, (ZF + ZH - T) / 2, { parent: g, cast: false })
  // над вестибюлем (с лестничным проёмом) и под коридором
  const sl = YU - 0.02 - HG
  k.box(X.corr1 - (-12.4), sl, ZF - ZB, core, (X.corr1 - 12.4) / 2, HG, (ZF + ZB) / 2, { parent: g })
  k.box(-12.4 - X.vest0, sl, ZF - STAIR.z1, core, (-12.4 + X.vest0) / 2, HG, (ZF + STAIR.z1) / 2, { parent: g })
  k.box(X.corr1 - X.corr0, sl, ZB - ZH, core, (X.corr0 + X.corr1) / 2, HG, (ZB + ZH) / 2, { parent: g })
  // площадка второго этажа за ампирными комнатами (над лестницей — проём)
  k.box(X.empB1 - (-12.4), sl, ZE - ZB - T, core, (X.empB1 - 12.4) / 2, HG, (ZE - T + ZB) / 2, { parent: g })
  // над галереей, александровским залом, конторой
  k.box(X.out1 - X.hall1 - T, sl, ZF - ZB, core, (X.hall1 + T + X.out1) / 2, HG, (ZF + ZB) / 2, { parent: g })
  // потолки второго этажа и чердачная толща до карниза; над ампирными комнатами — чердак
  k.box(X.empB1 - X.out0, 0.3, ZF - ZE + T, core, (X.out0 + X.empB1) / 2, YE, (ZF + ZE - T) / 2, { parent: g })
  k.box(X.empB1 - X.out0, 0.3, ZF - ZE + T, core, (X.out0 + X.empB1) / 2, YT - 0.3, (ZF + ZE - T) / 2, { parent: g })
  k.box(X.empB1 - X.out0, YT - YE, 0.3, core, (X.out0 + X.empB1) / 2, YE, ZE - T * 1.5, { parent: g })
  k.box(X.corr1 - X.empB1, YT - YC, ZF - ZH, core, (X.empB1 + X.corr1) / 2, YC, (ZF + ZH) / 2, { parent: g })
  k.box(X.hall1 - X.hall0 + 0.4, YT - YH, ZF - ZH, core, (X.hall0 + X.hall1) / 2, YH, (ZF + ZH) / 2, { parent: g })
  // над гостиной, ротондой, складом (с проёмом фонаря ротонды)
  k.box(X.alex0 - X.gal0, YT - YR, ZF - ZB, core, (X.gal0 + X.alex0) / 2, YR, (ZF + ZB) / 2, { parent: g })
  k.box(X.out1 - X.alex1, YT - YR, ZF - ZB, core, (X.alex1 + X.out1) / 2, YR, (ZF + ZB) / 2, { parent: g })
  // над ротондой — только крыша: купол поднимается выше потолков
  k.box(X.alex1 - X.alex0, YT - ROT_TOP, ZF - ZB, core, (X.alex0 + X.alex1) / 2, ROT_TOP, (ZF + ZB) / 2, { parent: g })
  k.box(X.alex1 - X.alex0, ROT_TOP - YR, 0.3, core, (X.alex0 + X.alex1) / 2, YR, ROT.z - ROT.r - 0.6, { parent: g })
  k.bake(g)
  attic(k)

  // ── срез: один лист с проёмами комнат — швы стен и перекрытий не мерцают ──
  const holes: P2[][] = [
    rect(X.vest0, 0, X.vest1 - X.vest0, HG),
    rect(X.empA0, YU, X.empA1 - X.empA0, YE - YU),
    rect(X.empB0, YU, X.empB1 - X.empB0, YE - YU),
    rect(X.corr0, YU, X.corr1 - X.corr0, YC - YU),
    rect(X.hall0, 0, X.hall1 - X.hall0, YH),
    rect(X.gal0, 0, X.gal1 - X.gal0, HG),
    rect(X.alex0, 0, X.alex1 - X.alex0, HG),
    rect(X.off0, 0, X.off1 - X.off0, HG),
    rect(X.gal0, YU, X.gal1 - X.gal0, YR - YU),
    rotHole(),
    rect(X.off0, YU, X.off1 - X.off0, YR - YU),
    rect(X.empA0, YE + 0.3, X.empB1 - X.empA0, YT - YE - 0.6),
  ]
  k.extrude(rect(X.out0, YS, X.out1 - X.out0, YT - YS), 0.05, M.cut, 0, 0, ZF + 0.05, { holes, cast: false })

  // ── карниз, крыша, трубы, фонарь ротонды ──
  const r = k.group()
  const cornice = M.white
  k.box(X.out1 - X.out0 + 0.5, 0.22, 0.5, cornice, (X.out0 + X.out1) / 2, YT, ZF - 0.1, { parent: r })
  k.box(X.out1 - X.out0 + 0.7, 0.1, 0.62, cornice, (X.out0 + X.out1) / 2, YT + 0.22, ZF - 0.12, { parent: r })
  const tin = tm(k, rep(roofTin('#5f6e6b'), 30, 4), { rough: 0.6, metal: 0.2 })
  const run = 6.2
  const roof = k.box(X.out1 - X.out0 + 0.8, 0.12, run, tin, (X.out0 + X.out1) / 2, 0, 0, { parent: r })
  roof.geometry.translate(0, 0, -run / 2)
  roof.position.set((X.out0 + X.out1) / 2, YT + 0.3, ZF + 0.25)
  roof.rotation.x = 28 * D2R
  // чердачная засыпка позади ската (не видна сквозь щели)
  k.box(X.out1 - X.out0, 2.6, 6, k.mat('#2a2622', { rough: 1 }), (X.out0 + X.out1) / 2, YT, ZF - 4.2, { parent: r, cast: false })
  // трубы
  const brick = tm(k, plaster('#8a5a44', { worn: 0.8, key: 'mus-brick' }), { rough: 1 })
  for (const x of [-15, 4, 25]) {
    k.box(0.7, 2.6, 0.7, brick, x, YT + 1.6, -2.6, { parent: r })
    k.box(0.86, 0.14, 0.86, brick, x, YT + 4.2, -2.6, { parent: r })
  }
  // фонарь верхнего света над ротондой
  const lg = k.group(ROT.x, YT + 0.2, ROT.z, { parent: r })
  for (const [sx, sz] of [
    [-1, -1],
    [1, -1],
    [-1, 1],
    [1, 1],
  ])
    k.box(0.08, 1.2, 0.08, M.frame, sx * 0.86, 0, sz * 0.86, { parent: lg })
  k.box(1.9, 0.1, 1.9, tin, 0, 1.2, 0, { parent: lg })
  k.cyl(0.05, 0.95, 0.6, tin, 0, 1.3, 0, { parent: lg, seg: 4, ry: 45 })
  k.bake(r)

  // ── земля: тротуар вдоль фасада, мостовая переулка ──
  const ground = k.group()
  const walk = tm(k, rep(plaster('#a29a8a', { worn: 0.5, key: 'mus-walk-f' }), 39, 6.7), { rough: 1 })
  const walkL = tm(k, rep(plaster('#a29a8a', { worn: 0.5, key: 'mus-walk-l' }), 2.3, 18), { rough: 1 })
  k.box(X.out1 - X.out0 + 6, 0.2, 8, walk, (X.out0 + X.out1 + 6) / 2, YS - 0.2, ZF + 4, { parent: ground, cast: false })
  k.box(X.out0 - CURB, 0.2, 22, walkL, (CURB + X.out0) / 2, YS - 0.2, -4, { parent: ground, cast: false })
  k.box(12, 0.2, 40, tm(k, rep(cobbleTex(), 7.5, 25), { rough: 1 }), CURB - 6, YS - 0.32, -4, { parent: ground, cast: false })
  // соседний дом напротив подъезда (фон слева) и дом за переулком
  const plasterY = tm(k, rep(plaster('#d6c49a', { worn: 0.5, key: 'mus-neigh' }), 5, 4.2), { rough: 1 })
  k.box(10, 8.5, 0.6, plasterY, CURB - 6.5, YS - 0.2, -13.5, { parent: ground })
  for (const x of [-33, -30.4, -27.8])
    for (const y of [1.0, 4.6]) k.box(1.0, 1.7, 0.08, k.mat('#3e4446', { rough: 0.3 }), x, y, -13.17, { parent: ground, cast: false })
  k.bake(ground)
}

/** Чердак над низкими ампирными комнатами: стропила, стойки, старая рухлядь, полукруглое слуховое окно. */
function attic(k: Kit): void {
  const g = k.group()
  const y0 = YE + 0.3
  const y1 = YT - 0.3
  const z0 = ZE - T + 0.04
  const boards = tm(k, rep(planks('#4a3828', { n: 10, worn: 0.8, key: 'mus-attic2' }), 0.6), { rough: 1 })
  const beam = k.mat('#3a2a1c', { rough: 0.9 })
  slab(k, X.empA0, X.empB1, z0, ZF, y0 + 0.02, 0.02, boards, g)
  slab(k, X.empA0, X.empB1, z0, ZF, y1 - 0.02, 0.02, boards, g, true)
  wallX(k, X.empA0, X.empB1, z0 + 0.02, 0.02, y0, y1, boards, [lunette(-14.0, y0 + 0.5, 0.45)], g, false)
  // стропильные балки под кровлей, стойки
  for (let x = X.empA0 + 0.5; x < X.empB1; x += 1.2) k.box(0.12, 0.16, ZF - z0 - 0.1, beam, x, y1 - 0.18, (z0 + ZF) / 2, { parent: g, cast: false })
  for (const x of [-18.2, -14.0, -9.8]) k.box(0.16, y1 - y0, 0.16, beam, x, y0, -1.8, { parent: g })
  k.box(X.empB1 - X.empA0 - 0.1, 0.18, 0.16, beam, (X.empA0 + X.empB1) / 2, y1 - 0.36, -1.8, { parent: g })
  // рухлядь: рамы у стойки, свёрнутый ковёр, сундук, зачехлённое кресло
  const dust = k.mat('#c8bea8', { rough: 1 })
  for (let i = 0; i < 3; i++) k.box(0.9 - i * 0.15, 0.7 - i * 0.1, 0.05, k.mat('#7a5a32', { rough: 0.7 }), -17.4 + i * 0.08, y0 + 0.02, -3.9 + i * 0.1, { parent: g, rx: -12 })
  k.cyl(0.18, 0.18, 2.2, k.mat('#6a3a2a', { rough: 1 }), -11.6, y0 + 0.2, -3.6, { parent: g, rz: 90, seg: 12 })
  k.box(0.9, 0.5, 0.5, k.mat('#4a3424', { rough: 0.7 }), -15.6, y0 + 0.02, -4.1, { parent: g })
  soft(k, 0.8, 0.9, 0.75, 0.16, dust, -9.4, y0 + 0.02, -3.6, g)
  k.bake(g)
  // свет из слухового окна
  const glow = new THREE.Mesh(new THREE.CircleGeometry(0.43, 18, 0, Math.PI), k.glow('#f4e8c8'))
  glow.position.set(-14.0, y0 + 0.5, z0 - 0.01)
  k.root.add(glow)
}

// ───────────── подъезд и улица ─────────────

/** Подъезд с колоннами и треугольным фронтоном на торцевой стене, ступени, двери, вывеска. */
function porch(k: Kit, M: Mats): { doors: THREE.Group[] } {
  const g = k.group()
  const x0 = X.out0
  const z0 = DOOR_IN.z0 - 0.9
  const z1 = DOOR_IN.z1 + 1.4
  const depth = 1.9
  const stone = tm(k, plaster('#c9c1ae', { worn: 0.4, key: 'mus-stone' }), { rough: 0.9 })
  // ступени (с улицы — на пол первого этажа)
  for (let i = 0; i < 3; i++) {
    const d = depth + 0.9 - i * 0.32
    k.box(d, (0.5 / 3) * (i + 1), z1 - z0 + 0.6 - i * 0.1, stone, x0 - d / 2, YS, (z0 + z1) / 2, { parent: g })
  }
  // колонны и фронтон
  const colM = M.white
  for (const z of [z0 + 0.25, z1 - 0.25]) {
    k.cyl(0.17, 0.2, 3.5, colM, x0 - depth + 0.25, 0, z, { parent: g, seg: 16 })
    k.box(0.5, 0.12, 0.5, colM, x0 - depth + 0.25, 0, z, { parent: g })
    k.box(0.48, 0.14, 0.48, colM, x0 - depth + 0.25, 3.5, z, { parent: g })
  }
  k.box(depth + 0.1, 0.4, z1 - z0 + 0.3, colM, x0 - depth / 2, 3.64, (z0 + z1) / 2, { parent: g })
  const ped = k.extrude(
    [
      [0, 0],
      [z1 - z0 + 0.3, 0],
      [(z1 - z0 + 0.3) / 2, 0.85],
    ],
    0.25,
    colM,
    x0 - depth - 0.05,
    4.04,
    z0 - 0.15,
    { parent: g, ry: -90 },
  )
  void ped
  k.box(depth + 0.1, 0.05, z1 - z0 + 0.3, tm(k, rep(roofTin('#5f6e6c'), 2, 2), { rough: 0.6, metal: 0.2 }), x0 - depth / 2, 4.04, (z0 + z1) / 2, { parent: g, cast: false })
  // наличник дверей
  const jamb = M.white
  for (const z of [DOOR_IN.z0 - 0.08, DOOR_IN.z1 + 0.08]) k.box(0.06, DOOR_IN.h - 0.8, 0.16, jamb, x0 - 0.03, 0, z, { parent: g })
  k.bake(g)

  // двустворчатые двери, распахнуты внутрь
  const doors: THREE.Group[] = []
  const leafW = (DOOR_IN.z1 - DOOR_IN.z0) / 2
  for (const s of [-1, 1]) {
    const hinge = s < 0 ? DOOR_IN.z0 : DOOR_IN.z1
    const d = k.group(X.vest0 + 0.02, 0, hinge, { ry: s < 0 ? 70 : -70 })
    const leaf = k.group(0, 0, 0, { parent: d })
    const dz = -s * leafW
    k.box(0.06, DOOR_IN.h - leafW, leafW, M.oak, 0.03, 0, dz / 2, { parent: leaf })
    k.box(0.07, 0.8, leafW - 0.16, M.glass, 0.03, 1.2, dz / 2, { parent: leaf, cast: false })
    for (const y of [0.35, 2.15]) k.box(0.075, 0.05, leafW - 0.2, M.oakD, 0.03, y, dz / 2, { parent: leaf, cast: false })
    k.ball(0.03, M.brass, 0.08, 1.05, dz * 0.9, { parent: leaf })
    doors.push(d)
  }

  // вывеска у дверей: чёрное стекло, золотые буквы
  const sign = signTex(
    'mus-sign',
    3.2,
    2.3,
    [
      { text: 'МУЗЕЙ', size: 0.46, color: '#e2c46a', serif: true, ls: 0.3 },
      { text: 'МЕБЕЛЬНОГО', size: 0.4, color: '#e2c46a', serif: true, ls: 0.14 },
      { text: 'МАСТЕРСТВА', size: 0.4, color: '#e2c46a', serif: true, ls: 0.14 },
    ],
    { bg: '#141210', border: '#b8963e', worn: 0.15 },
  )
  const sg = k.group(x0 - 0.012, 1.62, (DOOR_IN.z1 + z1) / 2 - 0.05, { ry: -90 })
  k.box(1.02, 0.76, 0.03, M.gilt, 0, -0.38, -0.015, { parent: sg })
  k.plane(0.96, 0.7, k.mat('#ffffff', { map: sign, rough: 0.2, metal: 0.1 }), 0, 0, 0.004, { parent: sg })
  return { doors }
}

/** Фонарный столб, тумба, дерево в майской листве. */
function streetBits(k: Kit, M: Mats): void {
  const g = k.group()
  const iron = k.mat('#2a2826', { rough: 0.5, metal: 0.5 })
  const px = CURB + 0.45
  const pz = -5.5
  k.cyl(0.05, 0.08, 4.2, iron, px, YS, pz, { parent: g, seg: 10 })
  k.cyl(0.14, 0.18, 0.4, iron, px, YS, pz, { parent: g, seg: 10 })
  k.box(0.9, 0.05, 0.05, iron, px - 0.4, YS + 3.9, pz, { parent: g })
  k.cyl(0.16, 0.08, 0.36, iron, px - 0.8, YS + 3.6, pz, { parent: g, seg: 6 })
  k.ball(0.09, k.mat('#efe6c8', { rough: 0.3 }), px - 0.8, YS + 3.62, pz, { parent: g })
  // тумба для афиш
  k.cyl(0.42, 0.42, 2.0, tm(k, plaster('#d8ccb0', { worn: 0.6, key: 'mus-tumba' })), CURB + 0.7, YS, -9.0, { parent: g, seg: 18 })
  k.cyl(0.5, 0.42, 0.25, iron, CURB + 0.7, YS + 2.0, -9.0, { parent: g, seg: 18 })
  // дерево: ствол и шапки молодой листвы
  const bark = k.mat('#3a2e25', { rough: 1 })
  const leaf = k.mat('#6f8a4a', { rough: 0.95 })
  const tx = CURB + 0.55
  const tz = 4.2
  taper(
    k,
    [
      [tx, YS, tz],
      [tx + 0.1, YS + 2.0, tz - 0.1],
      [tx - 0.05, YS + 3.6, tz],
    ],
    (t) => 0.16 - t * 0.09,
    bark,
    { parent: g, seg: 10, sides: 7 },
  )
  for (const [dx, dy, dz, r] of [
    [0, 4.6, 0, 1.4],
    [0.9, 4.0, 0.5, 1.0],
    [-0.8, 4.1, -0.4, 1.05],
    [0.3, 5.3, -0.5, 0.9],
    [-0.4, 3.7, 0.7, 0.8],
  ])
    k.ball(r, leaf, tx + dx, YS + dy, tz + dz, { parent: g, seg: 10, scale: [1, 0.8, 1] })
  k.bake(g)
  void M
}

interface Cab {
  group: THREE.Group
  horse: ReturnType<typeof beast>
  wheels: THREE.Object3D[]
  seat: THREE.Vector3
}

const HORSE: BeastLook = { kind: 'horse', coat: '#5a3e2a', mane: '#1e1610' }

/** Пролётка: четыре колеса, кузов с откинутым верхом, козлы, оглобли и дуга, лошадь. Передом — в глубь переулка (−Z). */
function cab(k: Kit): Cab {
  const g = k.group(CAB.x, YS, CAB.z, { ry: 180 })
  const body = k.mat('#1c1a1a', { rough: 0.35 })
  const wood = k.mat('#2a2018', { rough: 0.6 })
  const leather = k.mat('#2a2622', { rough: 0.7 })
  const iron = k.mat('#3a3632', { rough: 0.5, metal: 0.5 })
  const wheels: THREE.Object3D[] = []
  const wheel = (z: number, r: number) => {
    for (const s of [-1, 1]) {
      const w = k.group(s * 0.62, r, z, { parent: g })
      const rim = new THREE.Mesh(new THREE.TorusGeometry(r, 0.03, 6, 24), wood)
      rim.rotation.y = Math.PI / 2
      rim.castShadow = true
      w.add(rim)
      for (let i = 0; i < 5; i++) {
        const sp = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.025, r * 2 - 0.04), wood)
        sp.rotation.x = (i / 5) * Math.PI
        sp.castShadow = true
        w.add(sp)
      }
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.12, 10), iron)
      hub.rotation.z = Math.PI / 2
      w.add(hub)
      wheels.push(w)
    }
  }
  wheel(-0.85, 0.5)
  wheel(0.75, 0.36)
  // оси и рессоры
  k.box(1.36, 0.05, 0.06, iron, 0, 0.48, -0.85, { parent: g })
  k.box(1.36, 0.05, 0.06, iron, 0, 0.34, 0.75, { parent: g })
  for (const s of [-1, 1]) k.box(0.05, 0.05, 1.7, iron, s * 0.42, 0.56, -0.05, { parent: g })
  // кузов, сиденье седоков
  k.box(1.0, 0.36, 1.3, body, 0, 0.62, -0.5, { parent: g })
  k.box(1.04, 0.05, 1.34, k.mat('#5a4a2a', { rough: 0.4, metal: 0.4 }), 0, 0.98, -0.5, { parent: g })
  soft(k, 0.9, 0.16, 0.5, 0.05, leather, 0, 0.98, -0.7, g)
  soft(k, 0.92, 0.5, 0.12, 0.05, leather, 0, 1.1, -1.02, g)
  // откинутый верх гармошкой
  const hoodM = k.mat('#2a2622', { rough: 0.7, side: THREE.DoubleSide })
  for (let i = 0; i < 3; i++) {
    const hood = new THREE.Mesh(new THREE.CylinderGeometry(0.42 - i * 0.04, 0.42 - i * 0.04, 1.0, 14, 1, true, Math.PI, Math.PI / 2), hoodM)
    hood.rotation.z = Math.PI / 2
    hood.position.set(0, 1.2, -1.12 - i * 0.04)
    hood.castShadow = true
    g.add(hood)
  }
  // козлы и подножка
  k.box(0.6, 0.5, 0.08, body, 0, 0.98, 0.18, { parent: g })
  soft(k, 0.6, 0.12, 0.34, 0.04, leather, 0, 1.48, 0.32, g)
  k.box(0.08, 0.5, 0.08, iron, 0, 0.98, 0.32, { parent: g })
  k.box(0.7, 0.05, 0.4, wood, 0, 0.6, 0.75, { parent: g })
  // оглобли и дуга
  const shaftM = k.mat('#4a3a2a', { rough: 0.7 })
  for (const s of [-1, 1]) rod(k, [s * 0.34, 0.5, 0.75], [s * 0.36, 0.95, 3.5], 0.035, shaftM, g, 8)
  const duga = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.04, 8, 20, Math.PI), k.mat('#8a2a1e', { rough: 0.6 }))
  duga.position.set(0, 1.25, 3.0)
  duga.castShadow = true
  g.add(duga)
  // лошадь — головой вперёд
  const horse = beast(k, HORSE, 0, 2.55, { parent: g })
  horse.root.rotation.y = Math.PI / 2
  return { group: g, horse, wheels, seat: new THREE.Vector3(CAB.x, YS + 1.14, CAB.z + 0.7) }
}

// ───────────── вестибюль ─────────────

function vestibule(k: Kit, M: Mats): void {
  const g = k.group()
  const wall = tm(k, rep(plaster('#e3d6b6', { worn: 0.35, key: 'mus-vest' }), 1 / 2.4), { rough: 0.9 })
  const checker = tm(k, rep(checkerTex(), 1 / 1.6), { rough: 0.28 })
  room(
    k,
    {
      x0: X.vest0,
      x1: X.vest1,
      y0: 0,
      y1: HG,
      zb: ZB,
      wall,
      floor: checker,
      ceil: null,
      left: [arch(DOOR_IN.z0, 0, DOOR_IN.z1 - DOOR_IN.z0, DOOR_IN.h)],
      right: [arch(HDOOR.z0, 0, HDOOR.z1 - HDOOR.z0, HDOOR.h)],
      dado: { h: 1.25, m: tm(k, rep(planks('#6b4a2c', { dir: 'v', n: 14, worn: 0.25, key: 'mus-panel' }), 6, 1), { rough: 0.5 }) },
      trim: M.white,
      base: M.oakD,
    },
    g,
  )
  // расписной плафон (с проёмом лестницы)
  const plaf = tm(k, rep(plafondTex(), 1 / 6.2), { rough: 0.95 })
  slab(k, -12.4, X.vest1, ZB, ZF, HG - 0.02, 0.02, plaf, g, true)
  slab(k, X.vest0, -12.4, STAIR.z1, ZF, HG - 0.02, 0.02, plaf, g, true)
  // пилястры по задней стене
  for (const x of [-18.5, -10.0, -6.2]) {
    k.box(0.42, HG - 0.2, 0.1, M.white, x, 0, ZB + 0.08, { parent: g })
    k.box(0.56, 0.18, 0.16, M.white, x, HG - 0.38, ZB + 0.1, { parent: g })
  }
  // касса: деревянная будочка с окошком
  const kb = k.group(KASSA.x, 0, KASSA.z, { parent: g })
  k.box(1.5, 1.05, 0.9, M.oak, 0, 0, 0, { parent: kb })
  k.box(1.56, 0.06, 0.96, M.oakD, 0, 1.05, 0, { parent: kb })
  for (const s of [-1, 1]) k.box(0.08, 1.15, 0.9, M.oak, s * 0.71, 1.11, 0, { parent: kb })
  k.box(1.5, 0.3, 0.9, M.oak, 0, 2.26, 0, { parent: kb })
  k.box(1.36, 1.0, 0.03, M.glass, 0, 1.12, -0.38, { parent: kb, cast: false })
  const ks = signTex('mus-kassa', 1.6, 0.4, [{ text: 'КАССА', size: 0.26, color: '#e2c46a', ls: 0.3 }], { bg: '#1c1915', worn: 0.2 })
  k.plane(0.9, 0.22, k.mat('#ffffff', { map: ks, rough: 0.5 }), -0.0, 2.41, -0.456, { parent: kb, ry: 180 })
  k.plane(0.9, 0.22, k.mat('#ffffff', { map: ks, rough: 0.5 }), -0.0, 2.41, 0.456, { parent: kb })
  // скамья у стены
  k.box(1.8, 0.08, 0.45, M.oak, -18.6, 0.44, -3.8, { parent: g, ry: 90 })
  for (const dz of [-0.75, 0.75]) k.box(0.42, 0.44, 0.06, M.oakD, -18.6, 0, -3.8 + dz, { parent: g })
  k.bake(g)
}

/** «Малахитовая колонна»: бронзовые база и капитель, зелёный ствол до потолка. */
function malachite(k: Kit, M: Mats): void {
  const g = k.group(COLUMN.x, 0, COLUMN.z)
  const mal = tm(k, rep(malachiteTex(), 2.7, 3.2), { rough: 0.12, metal: 0.05 })
  const r = COLUMN.r
  // пьедестал белого мрамора
  k.box(r * 2 + 0.34, 0.6, r * 2 + 0.34, M.marble, 0, 0, 0, { parent: g })
  k.box(r * 2 + 0.44, 0.08, r * 2 + 0.44, M.marble, 0, 0.6, 0, { parent: g })
  // бронзовая база
  k.lathe(
    [
      [r + 0.12, 0],
      [r + 0.12, 0.06],
      [r + 0.06, 0.1],
      [r + 0.08, 0.16],
      [r + 0.02, 0.2],
      [0.001, 0.2],
    ],
    M.bronze,
    0,
    0.68,
    0,
    { parent: g },
  )
  k.cyl(r * 0.9, r, HG - 0.68 - 0.2 - 0.62, mal, 0, 0.88, 0, { parent: g, seg: 28 })
  // капитель: бронзовые листья и абака
  const cy = HG - 0.62
  k.lathe(
    [
      [r * 0.9, 0],
      [r * 0.98, 0.06],
      [r * 1.25, 0.32],
      [r * 1.45, 0.44],
      [0.001, 0.44],
    ],
    M.bronze,
    0,
    cy,
    0,
    { parent: g },
  )
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2
    k.ball(0.06, M.gilt, Math.cos(a) * r * 1.1, cy + 0.2, Math.sin(a) * r * 1.1, { parent: g, scale: [0.6, 1.6, 0.6], seg: 8 })
  }
  k.box(r * 3.1, 0.14, r * 3.1, M.bronze, 0, cy + 0.44, 0, { parent: g })
  k.bake(g)
}

/** Парадная лестница: два марша с площадкой, балюстрада, мраморные изваяния. */
function stairs(k: Kit, M: Mats): void {
  const g = k.group()
  const S = STAIR
  const w = S.z1 - S.z0
  const zc = (S.z0 + S.z1) / 2
  const step = M.marble
  const runner = tm(k, runnerTex('s'), { rough: 0.95 })
  const nRun1 = Math.round((S.xb - S.xl) / S.tread)
  const nRun2 = Math.round((S.xr - S.xt) / S.tread)
  // ступени первого марша
  for (let i = 0; i < nRun1; i++) {
    const x = S.xb - (i + 0.5) * S.tread
    const yTop = (i + 1) * S.rise
    k.box(S.tread + 0.02, yTop, w, step, x, 0, zc, { parent: g })
    k.box(S.tread + 0.03, 0.01, w * 0.55, runner, x, yTop, zc, { parent: g, cast: false })
  }
  const yl = nRun1 * S.rise
  // площадка
  k.box(S.xl - S.xr, yl, w, step, (S.xl + S.xr) / 2, 0, zc, { parent: g })
  k.box(S.xl - S.xr, 0.01, w * 0.55, runner, (S.xl + S.xr) / 2, yl, zc, { parent: g, cast: false })
  // второй марш — на столбах (под ним проход)
  for (let i = 0; i < nRun2; i++) {
    const x = S.xr - (i + 0.5) * S.tread
    const yTop = yl + (i + 1) * S.rise
    k.box(S.tread + 0.02, Math.min(0.5, yTop), w, step, x, yTop - Math.min(0.5, yTop), zc, { parent: g })
    k.box(S.tread + 0.03, 0.01, w * 0.55, runner, x, yTop, zc, { parent: g, cast: false })
  }
  // косоур второго марша
  const x2 = S.xr
  const x3 = S.xt
  k.extrude(
    [
      [x2, yl - 0.5],
      [x3, YU - 0.5],
      [x3, YU - 0.1],
      [x2, yl],
    ],
    0.12,
    M.marble,
    0,
    0,
    S.z1 + 0.0,
    { parent: g },
  )
  k.box(0.4, yl - 0.5, 0.4, M.marble, S.xr - 0.2, 0, S.z1 - 0.2, { parent: g })
  // балюстрада по открытому краю
  const zr = S.z1 - 0.06
  const pts: V3[] = []
  for (let x = S.xb + 0.2; x >= S.xt; x -= 0.32) pts.push([x, stairY(x), zr])
  for (const [x, y, z] of pts)
    k.lathe(
      [
        [0.04, 0],
        [0.05, 0.08],
        [0.03, 0.22],
        [0.055, 0.42],
        [0.035, 0.6],
        [0.05, 0.72],
        [0.001, 0.74],
      ],
      M.white,
      x,
      y,
      z,
      { parent: g },
    )
  const rail: V3[] = [
    [S.xb + 0.2, 0.86, zr],
    [S.xl, stairY(S.xl) + 0.86, zr],
    [S.xr, stairY(S.xr) + 0.86, zr],
    [S.xt, YU + 0.86, zr],
  ]
  for (let i = 0; i < rail.length - 1; i++) rod(k, rail[i], rail[i + 1], 0.045, M.oak, g, 8)
  // тумба-столб внизу с изваянием (нимфа с факелом-светильником)
  const bx = S.xb + 0.35
  k.box(0.56, 1.0, 0.56, M.marble, bx, 0, zr, { parent: g })
  k.box(0.66, 0.08, 0.66, M.marble, bx, 1.0, zr, { parent: g })
  statue(k, M, bx, 1.08, zr, 0.95, -50, g, true)
  // изваяние на площадке — в нише задней стены
  const sx = (S.xl + S.xr) / 2
  k.box(0.7, 0.9, 0.5, M.marble, sx, yl, S.z0 + 0.3, { parent: g })
  statue(k, M, sx, yl + 0.9, S.z0 + 0.3, 1.25, 10, g, false)
  k.bake(g)
}

/** Мраморное изваяние: задрапированная фигура (при torch — с поднятым светильником). */
function statue(k: Kit, M: Mats, x: number, y: number, z: number, h: number, turn: number, parent: THREE.Object3D, torch: boolean): void {
  const g = k.group(x, y, z, { parent, ry: turn })
  const m = M.marble
  k.lathe(
    [
      [0.2 * h, 0],
      [0.19 * h, 0.12 * h],
      [0.14 * h, 0.4 * h],
      [0.12 * h, 0.55 * h],
      [0.15 * h, 0.66 * h],
      [0.1 * h, 0.76 * h],
      [0.05 * h, 0.8 * h],
      [0.001, 0.8 * h],
    ],
    m,
    0,
    0,
    0,
    { parent: g },
  )
  k.ball(0.075 * h, m, 0, 0.88 * h, 0, { parent: g, scale: [0.9, 1.1, 1] })
  k.ball(0.06 * h, m, 0, 0.92 * h, -0.03 * h, { parent: g, scale: [1, 0.8, 1] })
  // складки драпировки
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2
    taper(
      k,
      [
        [Math.cos(a) * 0.17 * h, 0.05 * h, Math.sin(a) * 0.17 * h],
        [Math.cos(a + 0.4) * 0.14 * h, 0.35 * h, Math.sin(a + 0.4) * 0.14 * h],
        [Math.cos(a + 0.6) * 0.12 * h, 0.6 * h, Math.sin(a + 0.6) * 0.12 * h],
      ],
      0.025 * h,
      m,
      { parent: g, sides: 5, seg: 8 },
    )
  }
  if (torch) {
    taper(
      k,
      [
        [0.08 * h, 0.7 * h, 0],
        [0.12 * h, 0.9 * h, 0.04 * h],
        [0.1 * h, 1.12 * h, 0.02 * h],
      ],
      0.022 * h,
      m,
      { parent: g, sides: 6 },
    )
    k.cyl(0.05 * h, 0.03 * h, 0.08 * h, M.bronze, 0.1 * h, 1.12 * h, 0.02 * h, { parent: g })
    k.ball(0.06 * h, k.mat('#f4ead2', { rough: 0.2 }), 0.1 * h, 1.24 * h, 0.02 * h, { parent: g })
  } else {
    taper(
      k,
      [
        [-0.1 * h, 0.72 * h, 0],
        [-0.16 * h, 0.6 * h, 0.06 * h],
        [-0.12 * h, 0.46 * h, 0.1 * h],
      ],
      0.022 * h,
      m,
      { parent: g, sides: 6 },
    )
  }
}

// ───────────── павловский ампир ─────────────

/** Кресло «с высокой спинкой», верхушка которой «загнута на манер бараньих рогов»; персиковая обивка. */
function ramChair(k: Kit, M: Mats, peach: THREE.Material, x: number, y: number, z: number, turn: number, parent: THREE.Object3D, cord = true): THREE.Group {
  const g = k.group(x, y, z, { parent, ry: turn })
  const wood = M.mahog
  const W = 0.64
  // ножки: передние — точёные с бронзовыми кольцами, задние — саблей
  for (const s of [-1, 1]) {
    k.cyl(0.024, 0.032, 0.36, wood, s * (W / 2 - 0.05), 0, 0.24, { parent: g, seg: 8 })
    k.cyl(0.036, 0.036, 0.03, M.gilt, s * (W / 2 - 0.05), 0.3, 0.24, { parent: g, seg: 10 })
    taper(
      k,
      [
        [s * (W / 2 - 0.05), 0.38, -0.22],
        [s * (W / 2 - 0.05), 0.18, -0.26],
        [s * (W / 2 - 0.04), 0.0, -0.33],
      ],
      0.024,
      wood,
      { parent: g, sides: 6, seg: 10 },
    )
  }
  // царга с бронзовыми накладками
  k.box(W, 0.1, 0.56, wood, 0, 0.34, 0, { parent: g })
  k.box(0.16, 0.05, 0.01, M.gilt, 0, 0.365, 0.285, { parent: g })
  for (const s of [-1, 1]) k.ball(0.022, M.gilt, s * (W / 2 - 0.05), 0.39, 0.285, { parent: g, seg: 8 })
  // сиденье
  soft(k, W - 0.04, 0.1, 0.52, 0.035, peach, 0, 0.43, 0.01, g)
  // высокая спинка: стойки, обитая панель
  const bk = k.group(0, 0.44, -0.24, { parent: g, rx: -9 })
  for (const s of [-1, 1]) k.box(0.05, 0.86, 0.05, wood, s * (W / 2 - 0.05), 0, 0, { parent: bk })
  soft(k, W - 0.14, 0.62, 0.07, 0.03, peach, 0, 0.12, 0.02, bk)
  k.box(W - 0.06, 0.07, 0.05, wood, 0, 0.82, 0, { parent: bk })
  // «бараньи рога»: стойки завиваются наружу и назад спиралью
  for (const s of [-1, 1]) {
    const pts: V3[] = []
    for (let i = 0; i <= 26; i++) {
      const t = i / 26
      const a = t * Math.PI * 1.75
      const rr = 0.13 * (1 - t * 0.72)
      pts.push([s * (W / 2 - 0.05 + 0.04 * t + Math.sin(t * Math.PI) * 0.03), 0.86 + Math.sin(a) * rr, -Math.cos(a) * rr + rr - 0.01])
    }
    taper(k, pts, (t) => 0.034 - t * 0.022, wood, { parent: bk, seg: 40, sides: 8 })
    k.ball(0.016, M.gilt, pts[26][0], pts[26][1], pts[26][2], { parent: bk, seg: 8 })
  }
  // подлокотники с завитком и балясинами
  for (const s of [-1, 1]) {
    const ax = s * (W / 2 - 0.02)
    taper(
      k,
      [
        [ax, 0.66, -0.2],
        [ax, 0.68, 0.0],
        [ax, 0.66, 0.2],
        [ax, 0.6, 0.27],
        [ax, 0.56, 0.22],
      ],
      0.024,
      wood,
      { parent: g, seg: 20, sides: 7 },
    )
    k.cyl(0.018, 0.024, 0.2, wood, ax, 0.44, 0.22, { parent: g, seg: 8 })
    soft(k, 0.07, 0.04, 0.32, 0.015, peach, ax, 0.665, -0.02, g)
  }
  // «сидеть на нем воспрещалось» — красный шнур поперёк сиденья
  if (cord)
    taper(
      k,
      [
        [-W / 2, 0.66, 0.12],
        [0, 0.55, 0.14],
        [W / 2, 0.66, 0.12],
      ],
      0.009,
      M.cord,
      { parent: g, seg: 12, sides: 5, cast: false },
    )
  return g
}

/** «Квадратный шкаф», стеклянные дверцы которого «крест-накрест пересечены копьями». */
function spearCabinet(k: Kit, M: Mats, x: number, y: number, z: number, parent: THREE.Object3D): void {
  const g = k.group(x, y, z, { parent })
  const W = 1.35
  const H = 1.9
  const D = 0.5
  const wood = M.mahog
  k.box(W, 0.12, D, wood, 0, 0.08, 0, { parent: g })
  for (const s of [-1, 1]) k.box(0.1, H - 0.2, D, wood, s * (W / 2 - 0.05), 0.2, 0, { parent: g })
  k.box(W, 0.06, D, wood, 0, H - 0.06, 0, { parent: g })
  k.box(W + 0.08, 0.1, D + 0.06, wood, 0, H, 0.01, { parent: g })
  k.box(W + 0.12, 0.04, D + 0.1, M.gilt, 0, H + 0.1, 0.01, { parent: g })
  // львиные лапы
  for (const s of [-1, 1]) k.ball(0.06, M.gilt, s * (W / 2 - 0.06), 0.05, D / 2 - 0.04, { parent: g, scale: [1, 0.8, 1.3], seg: 8 })
  // книги за стеклом (две полки)
  const books = tm(k, rep(booksTex('emp'), 2, 1), { rough: 0.8 })
  k.box(W - 0.22, H - 0.36, 0.02, books, 0, 0.22, -D / 2 + 0.06, { parent: g, cast: false })
  k.box(W - 0.22, 0.03, D - 0.1, wood, 0, 0.2 + (H - 0.3) / 2, -0.02, { parent: g, cast: false })
  // две дверцы: рамка, стекло, два копья крест-накрест
  const dw = (W - 0.2) / 2
  for (const s of [-1, 1]) {
    const cx = s * dw / 2
    const zf = D / 2 + 0.01
    const dh = H - 0.32
    const y0 = 0.16
    k.box(dw, 0.05, 0.03, wood, cx, y0, zf, { parent: g })
    k.box(dw, 0.05, 0.03, wood, cx, y0 + dh - 0.05, zf, { parent: g })
    for (const e of [-1, 1]) k.box(0.05, dh, 0.03, wood, cx + e * (dw / 2 - 0.025), y0, zf, { parent: g })
    k.plane(dw - 0.08, dh - 0.08, M.glass, cx, y0 + dh / 2, zf - 0.006, { parent: g })
    for (const d of [-1, 1]) {
      const a: V3 = [cx - d * (dw / 2 - 0.06), y0 + 0.07, zf + 0.012]
      const b: V3 = [cx + d * (dw / 2 - 0.06), y0 + dh - 0.07, zf + 0.012]
      rod(k, a, b, 0.008, M.gilt, g, 6)
      // наконечник и подток
      const dir = new THREE.Vector3(b[0] - a[0], b[1] - a[1], 0).normalize()
      const tip = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.09, 6), M.gilt)
      tip.position.set(b[0], b[1], b[2])
      tip.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir)
      tip.castShadow = true
      g.add(tip)
      k.ball(0.014, M.gilt, a[0], a[1], a[2], { parent: g, seg: 6 })
    }
    k.ball(0.014, M.gilt, cx - s * (dw / 2 - 0.08), y0 + dh / 2, zf + 0.02, { parent: g, seg: 6 })
  }
}

/** «Стол был безбрежен»: красное дерево, карельская берёза, зелёное сукно, львиные лапы. */
function bigDesk(k: Kit, M: Mats, parent: THREE.Object3D): THREE.Group {
  const D = DESK
  const g = k.group(D.x, YU, D.z, { parent })
  const wood = M.mahog
  k.box(D.w, 0.06, D.d, wood, 0, D.h - 0.06, 0, { parent: g })
  k.box(D.w - 0.16, 0.006, D.d - 0.16, k.mat('#3e5a3a', { rough: 0.95 }), 0, D.h, 0, { parent: g, cast: false })
  // царга с ящиками: филёнки карельской берёзы, бронзовые ручки
  k.box(D.w - 0.1, 0.16, D.d - 0.1, wood, 0, D.h - 0.22, 0, { parent: g })
  for (const zs of [-1, 1])
    for (let i = 0; i < 4; i++) {
      const x = -D.w / 2 + 0.2 + i * ((D.w - 0.4) / 3)
      k.box(0.56, 0.11, 0.01, M.birch, x, D.h - 0.195, zs * (D.d / 2 - 0.045), { parent: g })
      k.ball(0.014, M.gilt, x, D.h - 0.14, zs * (D.d / 2 - 0.038), { parent: g, seg: 6 })
    }
  // ножки-колонки с бронзовыми капителями и лапами
  for (const sx of [-1, 1])
    for (const sz of [-1, 1]) {
      const lx = sx * (D.w / 2 - 0.12)
      const lz = sz * (D.d / 2 - 0.12)
      k.cyl(0.04, 0.055, D.h - 0.28, wood, lx, 0.06, lz, { parent: g, seg: 10 })
      k.cyl(0.065, 0.06, 0.05, M.gilt, lx, D.h - 0.27, lz, { parent: g, seg: 10 })
      k.ball(0.055, M.gilt, lx, 0.04, lz, { parent: g, scale: [1.1, 0.8, 1.3], seg: 8 })
    }
  return g
}

/** Обычный ампирный чернильный прибор. */
function inkstand(k: Kit, M: Mats, parent: THREE.Object3D): THREE.Group {
  const g = k.group(0.35, DESK.h + 0.006, -0.25, { parent })
  k.box(0.42, 0.04, 0.24, M.marble, 0, 0, 0, { parent: g })
  for (const s of [-1, 1]) {
    k.cyl(0.045, 0.05, 0.07, M.gilt, s * 0.12, 0.04, 0, { parent: g, seg: 10 })
    k.ball(0.022, M.gilt, s * 0.12, 0.12, 0, { parent: g, seg: 8 })
  }
  k.cyl(0.02, 0.03, 0.14, M.bronze, 0, 0.04, -0.05, { parent: g, seg: 8 })
  k.ball(0.035, M.bronze, 0, 0.2, -0.05, { parent: g, seg: 8 })
  return g
}

/**
 * «…Большой театр с колоннадой и четверкой бронзовых коняг, волокущих Аполлона на премьеру «Красного мака»,
 * показался бы на столе чернильным прибором».
 */
function bolshoi(k: Kit, M: Mats, parent: THREE.Object3D): THREE.Group {
  const g = k.group(0.25, DESK.h + 0.006, -0.12, { parent })
  const s = 0.42
  const body = k.mat('#d8c48e', { rough: 0.7 })
  const col = k.mat('#efe8d6', { rough: 0.5 })
  k.box(s * 1.3, s * 0.04, s * 1.1, M.marble, 0, 0, 0, { parent: g })
  k.box(s, s * 0.42, s * 0.8, body, 0, s * 0.04, -s * 0.1, { parent: g })
  k.box(s * 0.82, s * 0.06, s * 0.2, col, 0, s * 0.04, s * 0.38, { parent: g })
  for (let i = 0; i < 8; i++) k.cyl(s * 0.018, s * 0.02, s * 0.36, col, -s * 0.37 + i * ((s * 0.74) / 7), s * 0.1, s * 0.4, { parent: g, seg: 8 })
  k.box(s * 0.86, s * 0.05, s * 0.24, col, 0, s * 0.46, s * 0.38, { parent: g })
  k.extrude(
    [
      [-s * 0.43, 0],
      [s * 0.43, 0],
      [0, s * 0.14],
    ],
    s * 0.22,
    col,
    0,
    s * 0.51,
    s * 0.5,
    { parent: g },
  )
  // квадрига: четыре коня, колесница, Аполлон
  const brz = M.bronze
  const qz = s * 0.42
  const qy = s * 0.66
  for (let i = 0; i < 4; i++) {
    const hx = -s * 0.12 + i * s * 0.08
    k.ball(s * 0.05, brz, hx, qy + s * 0.07, qz + s * 0.04, { parent: g, scale: [0.55, 0.7, 1.3], seg: 8 })
    k.ball(s * 0.025, brz, hx, qy + s * 0.13, qz + s * 0.12, { parent: g, scale: [0.6, 1.0, 1.0], seg: 6 })
    for (const lz of [-1, 1]) k.box(s * 0.012, s * 0.07, s * 0.012, brz, hx, qy, qz + s * 0.04 + lz * s * 0.04, { parent: g })
  }
  k.box(s * 0.26, s * 0.06, s * 0.08, brz, 0, qy + s * 0.02, qz - s * 0.08, { parent: g })
  k.cyl(s * 0.02, s * 0.03, s * 0.16, brz, 0, qy + s * 0.08, qz - s * 0.1, { parent: g, seg: 6 })
  k.ball(s * 0.022, brz, 0, qy + s * 0.27, qz - s * 0.1, { parent: g, seg: 6 })
  // две чернильницы по бокам
  for (const e of [-1, 1]) k.cyl(s * 0.07, s * 0.08, s * 0.1, M.gilt, e * s * 0.56, s * 0.04, s * 0.3, { parent: g, seg: 10 })
  return g
}

/** Ампирный диван с завитками подлокотников (комната Б). */
function empireSofa(k: Kit, M: Mats, peach: THREE.Material, x: number, z: number, parent: THREE.Object3D): void {
  const g = k.group(x, YU, z, { parent })
  const L = 1.8
  k.box(L, 0.18, 0.62, M.mahog, 0, 0.18, 0, { parent: g })
  soft(k, L - 0.1, 0.12, 0.58, 0.04, peach, 0, 0.36, 0.02, g)
  soft(k, L - 0.1, 0.46, 0.12, 0.04, peach, 0, 0.42, -0.26, g)
  k.box(L, 0.08, 0.1, M.mahog, 0, 0.88, -0.28, { parent: g })
  for (const s of [-1, 1]) {
    const scroll = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.06, 8, 18, Math.PI * 1.5), M.mahog)
    scroll.rotation.y = Math.PI / 2
    scroll.position.set(s * (L / 2 - 0.02), 0.58, 0.05)
    scroll.castShadow = true
    g.add(scroll)
    k.ball(0.06, M.gilt, s * (L / 2 - 0.02), 0.42, 0.26, { parent: g, scale: [1, 1, 0.5], seg: 8 })
    k.ball(0.05, M.gilt, s * (L / 2 - 0.08), 0.06, 0.24, { parent: g, scale: [1, 0.8, 1.3], seg: 8 })
    k.ball(0.05, M.gilt, s * (L / 2 - 0.08), 0.06, -0.24, { parent: g, scale: [1, 0.8, 1.3], seg: 8 })
  }
}

interface Empire {
  bolshoi: THREE.Group
  inkstand: THREE.Group
  mattress: THREE.Group
}

function empireRooms(k: Kit, M: Mats): Empire {
  const g = k.group()
  const wallA = tm(k, rep(plaster('#e8d79a', { worn: 0.25, key: 'mus-empA' }), 0.5), { rough: 0.9 })
  const wallB = tm(k, rep(plaster('#cdd6b8', { worn: 0.25, key: 'mus-empB' }), 0.5), { rough: 0.9 })
  const peach = peachMat(k)
  const ceil = k.mat('#f2ece0', { rough: 1 })
  room(
    k,
    {
      x0: X.empA0,
      x1: X.empA1,
      y0: YU,
      y1: YE,
      zb: ZE,
      wall: wallA,
      floor: M.parquet,
      ceil,
      back: [hole(EWIN.x - EWIN.w / 2, YU + EWIN.y0, EWIN.w, EWIN.y1 - EWIN.y0)],
      left: [hole(EWIN_L.z0, YU + EWIN_L.y0, EWIN_L.z1 - EWIN_L.z0, EWIN_L.y1 - EWIN_L.y0)],
      right: [hole(EDOOR.z0, YU, EDOOR.z1 - EDOOR.z0, EDOOR.h)],
      trim: M.white,
      base: M.mahog,
    },
    g,
  )
  room(
    k,
    {
      x0: X.empB0,
      x1: X.empB1,
      y0: YU,
      y1: YE,
      zb: ZE,
      wall: wallB,
      floor: M.parquet,
      ceil,
      back: [hole(-12.6, YU + 0.7, 0.8, 1.25), hole(-9.6, YU + 0.7, 0.8, 1.25), hole(-11.4, YU, 0.9, 2.0)],
      left: [hole(EDOOR.z0, YU, EDOOR.z1 - EDOOR.z0, EDOOR.h)],
      right: [hole(CDOOR.z0, YU, CDOOR.z1 - CDOOR.z0, CDOOR.h)],
      trim: M.white,
      base: M.mahog,
    },
    g,
  )
  // окна
  sash(k, EWIN.x, YU + EWIN.y0, EWIN.w, EWIN.y1 - EWIN.y0, ZE, M.frame, M.glass, g)
  sash(k, -12.2, YU + 0.7, 0.8, 1.25, ZE, M.frame, M.glass, g)
  sash(k, -9.2, YU + 0.7, 0.8, 1.25, ZE, M.frame, M.glass, g)
  sashZ(k, X.out0 + T / 2, (EWIN_L.z0 + EWIN_L.z1) / 2, YU + EWIN_L.y0, EWIN_L.z1 - EWIN_L.z0, EWIN_L.y1 - EWIN_L.y0, M.frame, M.glass, g)
  // фриз: белый пояс с бронзовыми звёздочками
  for (const [x0, x1] of [
    [X.empA0, X.empA1],
    [X.empB0, X.empB1],
  ]) {
    k.box(x1 - x0 - 0.06, 0.16, 0.012, M.white, (x0 + x1) / 2, YE - 0.36, ZE + 0.034, { parent: g, cast: false })
    for (let x = x0 + 0.3; x < x1 - 0.2; x += 0.45) k.ball(0.022, M.gilt, x, YE - 0.28, ZE + 0.044, { parent: g, seg: 6 })
  }
  // шкафы у задней стены, против стола
  for (const x of CAB_X) spearCabinet(k, M, x, YU, ZE + 0.3, g)
  // стол
  const desk = bigDesk(k, M, g)
  // кресло у стола (за ним никто не сидит)
  ramChair(k, M, peach, DESK.x - 0.3, YU, DESK.z + DESK.d / 2 + 0.38, 180, g, false)
  // кресла по углам
  for (const [x, z, t] of ARMCH) ramChair(k, M, peach, x, YU, z, t, g)
  // портрет над столом (на левой стене) и пара гравюр
  const frameG = M.gilt
  picture(k, engravingTex(1), 0.44, 0.56, X.empA0 + 0.04, YU + 1.5, -0.2, frameG, g, 90)
  picture(k, engravingTex(0), 0.32, 0.4, X.empA0 + 0.04, YU + 1.45, 0.65, frameG, g, 90)
  // табличка — на правой стене у двери
  const pq = k.group(X.empA1 - 0.035, YU + PLAQUE.y, PLAQUE.z, { parent: g, ry: -90 })
  k.box(0.56, 0.44, 0.02, M.oakD, 0, -0.22, -0.01, { parent: pq, cast: false })
  k.plane(0.5, 0.38, k.mat('#ffffff', { map: plaqueTex(), rough: 0.8 }), 0, 0, 0.004, { parent: pq })
  // ампирная люстра: бронзовое кольцо со свечами
  for (const cx of [EMP.xm, (X.empB0 + X.empB1) / 2]) {
    const lg = k.group(cx, YE, -1.6, { parent: g })
    rod(k, [0, 0, 0], [0, -0.42, 0], 0.01, M.bronze, lg)
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.018, 6, 24), M.gilt)
    ring.rotation.x = Math.PI / 2
    ring.position.y = -0.46
    lg.add(ring)
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2
      k.cyl(0.012, 0.012, 0.1, k.mat('#f3ecd8', { rough: 0.6 }), Math.cos(a) * 0.32, -0.45, Math.sin(a) * 0.32, { parent: lg, cast: false })
    }
  }
  // комната Б: диван, столик-гeridon с вазой, пара кресел, зеркало-трюмо
  empireSofa(k, M, peach, -11.0, ZE + 0.45, g)
  const tb = k.group(-11.0, YU, -2.7, { parent: g })
  k.cyl(0.38, 0.38, 0.04, M.mahog, 0, 0.7, 0, { parent: tb, seg: 24 })
  k.cyl(0.04, 0.06, 0.62, M.mahog, 0, 0.08, 0, { parent: tb, seg: 10 })
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2
    taper(k, [[0, 0.12, 0], [Math.cos(a) * 0.2, 0.05, Math.sin(a) * 0.2], [Math.cos(a) * 0.3, 0.0, Math.sin(a) * 0.3]], 0.02, M.mahog, { parent: tb, sides: 6 })
  }
  k.lathe(
    [
      [0.001, 0],
      [0.07, 0],
      [0.11, 0.1],
      [0.09, 0.22],
      [0.06, 0.26],
      [0.08, 0.3],
      [0.001, 0.3],
    ],
    k.mat('#2a4a8a', { rough: 0.25 }),
    0,
    0.74,
    0,
    { parent: tb },
  )
  ramChair(k, M, peach, -12.4, YU, -2.5, 70, g, true)
  ramChair(k, M, peach, -9.6, YU, -2.5, -70, g, true)
  const mir = k.group(X.empB1 - 0.04, YU, -0.9, { parent: g, ry: -90 })
  k.box(0.7, 1.8, 0.05, M.gilt, 0, 0.2, 0, { parent: mir })
  k.box(0.6, 1.7, 0.01, k.mat('#c8c6bc', { rough: 0.08, metal: 0.6 }), 0, 0.25, 0.03, { parent: mir })
  k.box(0.8, 0.12, 0.3, M.mahog, 0, 0.0, 0.1, { parent: mir })
  k.bake(g)

  // ── видения: Большой театр на столе, матрац рядом с креслом ──
  const ink = inkstand(k, M, desk)
  const bt = bolshoi(k, M, desk)
  bt.visible = false
  const mat = k.group(ARMCH[1][0] - 0.95, YU, ARMCH[1][1] + 0.55, { ry: -20 })
  const stripe = tm(k, rep(stripeTex(), 2), { rough: 0.95 })
  const brick = k.mat('#9a4a34', { rough: 1 })
  for (const [bx, bz] of [
    [-0.75, -0.35],
    [0.75, -0.35],
    [-0.75, 0.35],
    [0.75, 0.35],
  ])
    k.box(0.25, 0.065, 0.12, brick, bx, 0, bz, { parent: mat })
  soft(k, 1.9, 0.16, 0.85, 0.06, stripe, 0, 0.065, 0, mat)
  mat.visible = false
  return { bolshoi: bt, inkstand: ink, mattress: mat }
}

// ───────────── коридор ─────────────

function corridor(k: Kit, M: Mats): void {
  const g = k.group()
  const wall = tm(k, rep(plaster('#d9d4c0', { worn: 0.3, key: 'mus-corr' }), 0.5), { rough: 0.95 })
  room(
    k,
    {
      x0: X.corr0,
      x1: X.corr1,
      y0: YU,
      y1: YC,
      zb: ZH,
      wall,
      floor: M.parquet,
      ceil: null,
      back: [hole(-7.0, YU + 1.0, 1.0, 1.6)],
      left: [hole(CDOOR.z0, YU, CDOOR.z1 - CDOOR.z0, CDOOR.h)],
      right: LUNE.zs.map((z) => lunette(z, YU, LUNE.r)),
      base: M.oakD,
    },
    g,
  )
  // цилиндрический свод
  const w = X.corr1 - X.corr0
  const vault = new THREE.Mesh(new THREE.CylinderGeometry(w / 2 - 0.03, w / 2 - 0.03, ZF - ZH, 20, 1, true, Math.PI / 2, Math.PI), new THREE.MeshStandardMaterial({ color: '#e6e0cf', roughness: 1, side: THREE.BackSide }))
  vault.rotation.x = Math.PI / 2
  vault.position.set((X.corr0 + X.corr1) / 2, YC - w / 2, (ZF + ZH) / 2)
  vault.receiveShadow = true
  g.add(vault)
  // полукруглые окна: рамы-полукольца и стёкла
  for (const z of LUNE.zs) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(LUNE.r - 0.03, 0.03, 6, 20, Math.PI), M.frame)
    ring.rotation.y = Math.PI / 2
    ring.position.set(X.corr1 + T / 2, YU, z)
    ring.castShadow = true
    g.add(ring)
    k.box(0.06, 0.04, LUNE.r * 2, M.frame, X.corr1 + T / 2, YU, z, { parent: g })
    k.box(0.04, LUNE.r, 0.04, M.frame, X.corr1 + T / 2, YU, z, { parent: g })
    const gl = new THREE.Mesh(new THREE.CircleGeometry(LUNE.r - 0.02, 20, 0, Math.PI), M.glass)
    gl.rotation.y = Math.PI / 2
    gl.position.set(X.corr1 + T / 2, YU + 0.01, z)
    g.add(gl)
  }
  sash(k, -6.5, YU + 1.0, 1.0, 1.6, ZH, M.frame, M.glass, g)
  // ковровая дорожка, гравюры на левой стене
  k.box(1.0, 0.008, ZF - ZH - 0.4, tm(k, rep(runnerTex('c'), 1, 8), { rough: 0.95 }), (X.corr0 + X.corr1) / 2 - 0.25, YU, (ZF + ZH) / 2 + 0.2, { parent: g, cast: false })
  for (const [z, kind] of [
    [-7.6, 0],
    [-5.6, 1],
    [-1.6, 0],
    [0.2, 1],
  ] as const)
    picture(k, engravingTex(kind + 2), 0.34, 0.42, X.corr0 + 0.04, YU + 1.6, z, M.oakD, g, 90)
  k.bake(g)
}

// ───────────── белый двухсветный зал ─────────────

/** Ионическая колонна белого искусственного мрамора. */
function column(k: Kit, M: Mats, x: number, z: number, h: number, parent: THREE.Object3D): void {
  const r = 0.27
  k.box(0.72, 0.3, 0.72, M.marble, x, 0, z, { parent })
  k.lathe(
    [
      [0.33, 0],
      [0.34, 0.06],
      [0.3, 0.12],
      [0.31, 0.18],
      [r, 0.22],
      [0.001, 0.22],
    ],
    M.white,
    x,
    0.3,
    z,
    { parent },
  )
  k.cyl(r * 0.88, r, h - 0.3 - 0.22 - 0.3, M.white, x, 0.52, z, { parent, seg: 24 })
  const cy = h - 0.3
  k.cyl(r * 0.95, r * 0.88, 0.1, M.white, x, cy, z, { parent, seg: 20 })
  k.box(0.74, 0.1, 0.74, M.white, x, cy + 0.2, z, { parent })
  for (const s of [-1, 1]) {
    const vol = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.04, 6, 14), M.white)
    vol.position.set(x + s * 0.3, cy + 0.12, z)
    vol.castShadow = true
    parent.add(vol)
  }
  k.box(0.6, 0.12, 0.5, M.white, x, cy + 0.08, z, { parent })
}

/** Хрустальная люстра (лишь блеск — днём не горит). */
function chandelier(k: Kit, M: Mats, x: number, y: number, z: number, parent: THREE.Object3D, s = 1): void {
  const crystal = k.mat('#eef2f2', { rough: 0.1, metal: 0.3 })
  rod(k, [x, y, z], [x, y - 1.0 * s, z], 0.015, M.gilt, parent)
  for (const [ry, rr] of [
    [-1.0, 0.55],
    [-1.35, 0.8],
    [-1.6, 0.45],
  ]) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(rr * s, 0.018, 6, 28), M.gilt)
    ring.rotation.x = Math.PI / 2
    ring.position.set(x, y + ry * s, z)
    parent.add(ring)
    const n = Math.round(rr * 22)
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2
      k.ball(0.03 * s, crystal, x + Math.cos(a) * rr * s, y + ry * s - 0.08 * s, z + Math.sin(a) * rr * s, { parent, scale: [0.7, 1.5, 0.7], seg: 5, cast: false })
    }
  }
  k.ball(0.14 * s, crystal, x, y - 1.75 * s, z, { parent, scale: [1, 1.6, 1], seg: 8, cast: false })
}

/** Гарнитур Луи-Сез: позолота, овальные спинки, прямые каннелированные ножки. */
function louisChair(k: Kit, M: Mats, silk: THREE.Material, x: number, z: number, turn: number, parent: THREE.Object3D, arms = true): void {
  const g = k.group(x, 0, z, { parent, ry: turn })
  for (const sx of [-1, 1])
    for (const sz of [-1, 1]) k.cyl(0.018, 0.03, 0.4, M.gilt, sx * 0.24, 0, sz * 0.22, { parent: g, seg: 10 })
  k.box(0.56, 0.08, 0.52, M.gilt, 0, 0.36, 0, { parent: g })
  soft(k, 0.52, 0.08, 0.5, 0.03, silk, 0, 0.43, 0.01, g)
  const bk = k.group(0, 0.5, -0.24, { parent: g, rx: -6 })
  const oval = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.022, 8, 28), M.gilt)
  oval.scale.set(0.9, 1.15, 1)
  oval.position.set(0, 0.32, 0)
  oval.castShadow = true
  bk.add(oval)
  const pad = new THREE.Mesh(new THREE.CircleGeometry(0.22, 24), silk)
  pad.scale.set(0.9, 1.15, 1)
  pad.position.set(0, 0.32, 0.005)
  bk.add(pad)
  const padB = new THREE.Mesh(new THREE.CircleGeometry(0.22, 24), M.gilt)
  padB.scale.set(0.9, 1.15, 1)
  padB.rotation.y = Math.PI
  padB.position.set(0, 0.32, -0.005)
  bk.add(padB)
  k.ball(0.03, M.gilt, 0, 0.64, 0, { parent: bk, seg: 8 })
  if (arms)
    for (const s of [-1, 1]) {
      taper(k, [[s * 0.25, 0.75, -0.2], [s * 0.27, 0.68, 0.05], [s * 0.25, 0.62, 0.2], [s * 0.24, 0.44, 0.22]], 0.02, M.gilt, { parent: g, seg: 14, sides: 6 })
    }
}

/** Мебель «в стиле шик-модерн»: буфет с витражом, кресла с хлыстовидной резьбой, бюро. */
function modernSet(k: Kit, M: Mats, parent: THREE.Object3D): void {
  const g = k.group(MODERN.x, 0, MODERN.z, { parent })
  const wood = k.mat('#7a5a3a', { rough: 0.45 })
  const green = k.mat('#6a7a5a', { rough: 0.8 })
  // буфет у задней стены — изогнутый верх
  const bf = k.group(-0.4, 0, -4.2, { parent: g })
  k.box(1.9, 0.9, 0.6, wood, 0, 0.06, 0, { parent: bf })
  k.box(1.6, 1.2, 0.36, wood, 0, 1.04, -0.08, { parent: bf })
  const top: P2[] = [[-0.9, 0]]
  for (let i = 0; i <= 20; i++) {
    const t = i / 20
    top.push([-0.9 + t * 1.8, 0.2 + 0.32 * Math.sin(Math.PI * t) + 0.1 * Math.sin(Math.PI * 3 * t)])
  }
  top.push([0.9, 0])
  k.extrude(top, 0.4, wood, 0, 2.24, 0.12, { parent: bf })
  for (const s of [-1, 1]) k.plane(0.42, 0.8, k.mat('#ffffff', { map: stainedTex(), rough: 0.3, emissive: '#3a3018', emissiveIntensity: 0.4 }), s * 0.42, 1.65, 0.105, { parent: bf })
  for (const s of [-1, 1]) taper(k, [[s * 0.95, 0.06, 0.3], [s * 1.0, 0.5, 0.32], [s * 0.9, 0.96, 0.3]], 0.04, wood, { parent: bf, seg: 14, sides: 7 })
  // два кресла и стулья с высокими спинками
  const chair = (x: number, z: number, t: number, high: boolean) => {
    const c = k.group(x, 0, z, { parent: g, ry: t })
    for (const sx of [-1, 1]) {
      taper(k, [[sx * 0.24, 0.0, 0.24], [sx * 0.22, 0.2, 0.22], [sx * 0.22, 0.42, 0.22]], 0.025, wood, { parent: c, sides: 6, seg: 8 })
      taper(k, [[sx * 0.22, 0.0, -0.24], [sx * 0.2, 0.42, -0.21], [sx * 0.18, high ? 1.25 : 0.9, -0.26], [sx * 0.05, high ? 1.38 : 1.0, -0.27]], 0.024, wood, { parent: c, seg: 20, sides: 6 })
    }
    soft(k, 0.5, 0.1, 0.48, 0.03, green, 0, 0.42, 0, c)
    k.box(0.36, high ? 0.6 : 0.3, 0.03, green, 0, 0.6, -0.24, { parent: c })
  }
  chair(-1.5, -1.2, 40, false)
  chair(-0.6, -1.9, 10, false)
  chair(0.9, -2.6, -20, true)
  chair(1.5, -1.9, -50, true)
  // бюро («от кресел к бюро»): изогнутая крышка, полочки
  const bu = k.group(1.4, 0, -3.9, { parent: g, ry: -25 })
  k.box(1.1, 0.06, 0.55, wood, 0, 0.74, 0, { parent: bu })
  for (const s of [-1, 1]) taper(k, [[s * 0.5, 0.0, 0.2], [s * 0.46, 0.4, 0.22], [s * 0.5, 0.74, 0.22]], 0.03, wood, { parent: bu, seg: 10, sides: 6 })
  for (const s of [-1, 1]) taper(k, [[s * 0.5, 0.0, -0.2], [s * 0.5, 0.74, -0.22]], 0.03, wood, { parent: bu, seg: 6, sides: 6 })
  k.box(1.0, 0.55, 0.25, wood, 0, 0.8, -0.14, { parent: bu })
  k.box(1.04, 0.05, 0.3, wood, 0, 1.35, -0.14, { parent: bu })
  for (let i = 0; i < 3; i++) k.box(0.28, 0.2, 0.01, green, -0.33 + i * 0.33, 0.95, -0.01, { parent: bu })
  // табличка-подставка
  const lb = signTex('mus-lbl-modern', 1.2, 0.5, [{ text: 'ШИК-МОДЕРН', size: 0.2, color: '#1c1915', ls: 0.15 }, { text: '1900-е гг.', size: 0.14, color: '#3a3028', serif: true }], { bg: '#efe8d4', worn: 0.1 })
  const st = k.group(0.4, 0, -0.6, { parent: g, ry: 10 })
  k.cyl(0.015, 0.015, 0.9, M.brass, 0, 0, 0, { parent: st, seg: 6 })
  k.cyl(0.12, 0.14, 0.02, M.brass, 0, 0, 0, { parent: st, seg: 12 })
  k.box(0.32, 0.14, 0.01, k.mat('#ffffff', { map: lb, rough: 0.8 }), 0, 0.9, 0.02, { parent: st, rx: -30 })
}

function hall(k: Kit, M: Mats): void {
  const g = k.group()
  const wall = tm(k, rep(marbleTex('mus-hallwall', '#f2efe6', '#c8c2b2', 6, 6), 1 / 2.4), { rough: 0.35 })
  room(
    k,
    {
      x0: X.hall0,
      x1: X.hall1,
      y0: 0,
      y1: YH,
      zb: ZH,
      wall,
      floor: M.parquet,
      ceil: k.mat('#f4f0e6', { rough: 1 }),
      back: [...HWIN.xs.map((x) => arch(x - HWIN.w / 2, HWIN.lo[0], HWIN.w, HWIN.lo[1] - HWIN.lo[0])), ...HWIN.xs.map((x) => hole(x - HWIN.w / 2, HWIN.hi[0], HWIN.w, HWIN.hi[1] - HWIN.hi[0]))],
      left: [arch(HDOOR.z0, 0, HDOOR.z1 - HDOOR.z0, HDOOR.h), ...LUNE.zs.map((z) => lunette(z, YU, LUNE.r))],
      right: [arch(HDOOR.z0, 0, HDOOR.z1 - HDOOR.z0, HDOOR.h)],
      base: M.white,
      trim: M.white,
    },
    g,
  )
  // окна двух светов
  for (const x of HWIN.xs) {
    sash(k, x, HWIN.lo[0], HWIN.w, HWIN.lo[1] - HWIN.lo[0], ZH, M.frame, M.glass, g, { arch: true, rows: 3 })
    sash(k, x, HWIN.hi[0], HWIN.w, HWIN.hi[1] - HWIN.hi[0], ZH, M.frame, M.glass, g, { rows: 2 })
  }
  // междуэтажный пояс — карниз первого света
  for (const [x0, x1, z] of [[X.hall0, X.hall1, ZH + 0.06]] as const) {
    k.box(x1 - x0 - 0.06, 0.22, 0.18, M.white, (x0 + x1) / 2, 4.6, z + 0.07, { parent: g })
  }
  for (const xs of [X.hall0 + 0.1, X.hall1 - 0.1]) k.box(0.18, 0.22, ZF - ZH - 0.2, M.white, xs, 4.42, (ZF + ZH) / 2 + 0.05, { parent: g })
  // колонны: две колоннады вдоль боков и ряд у окон
  const ch = 8.3
  for (const z of [-7.9, -4.9, -1.9]) {
    column(k, M, X.hall0 + 1.35, z, ch, g)
    column(k, M, X.hall1 - 1.35, z, ch, g)
  }
  for (const x of [-0.2, 3.4, 7.0]) column(k, M, x, -8.35, ch, g)
  // антаблемент по колоннадам
  for (const xs of [X.hall0 + 1.35, X.hall1 - 1.35]) k.box(0.7, 0.55, 7.2, M.white, xs, ch, -4.95, { parent: g })
  k.box(X.hall1 - X.hall0 - 2.0, 0.55, 0.7, M.white, (X.hall0 + X.hall1) / 2, ch, -8.35, { parent: g })
  // кессоны потолка
  for (let x = X.hall0 + 1.6; x < X.hall1 - 1.2; x += 1.6) k.box(0.1, 0.16, ZF - ZH - 0.2, M.white, x, YH - 0.16, (ZF + ZH) / 2, { parent: g, cast: false })
  for (let z = ZH + 1.6; z < ZF; z += 1.6) k.box(X.hall1 - X.hall0 - 0.1, 0.16, 0.1, M.white, (X.hall0 + X.hall1) / 2, YH - 0.16, z, { parent: g, cast: false })
  chandelier(k, M, 0.6, YH - 0.1, -4.0, g, 1.1)
  chandelier(k, M, 6.2, YH - 0.1, -4.0, g, 1.1)
  // гарнитур Луи-Сез: канапе, кресла, комод с часами, консоль
  const silk = peachMat(k)
  const lg = k.group(LOUIS.x, 0, LOUIS.z, { parent: g })
  const can = k.group(0, 0, -1.6, { parent: lg })
  k.box(1.6, 0.1, 0.62, M.gilt, 0, 0.34, 0, { parent: can })
  soft(k, 1.52, 0.1, 0.58, 0.035, silk, 0, 0.42, 0.01, can)
  soft(k, 1.4, 0.5, 0.1, 0.04, silk, 0, 0.5, -0.27, can)
  k.box(1.5, 0.05, 0.08, M.gilt, 0, 1.0, -0.28, { parent: can })
  for (const sx of [-0.72, 0, 0.72]) for (const sz of [-0.24, 0.24]) k.cyl(0.018, 0.03, 0.36, M.gilt, sx, 0, sz, { parent: can, seg: 10 })
  louisChair(k, M, silk, -1.25, -0.9, 50, lg)
  louisChair(k, M, silk, 1.25, -0.9, -50, lg)
  louisChair(k, M, silk, -0.5, -0.1, 160, lg, false)
  const com = k.group(1.9, 0, -2.8, { parent: lg, ry: -20 })
  k.box(1.2, 0.8, 0.55, k.mat('#6a3a24', { rough: 0.35 }), 0, 0.12, 0, { parent: com })
  k.box(1.26, 0.04, 0.6, M.marble, 0, 0.92, 0, { parent: com })
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) k.cyl(0.025, 0.035, 0.12, M.gilt, sx * 0.55, 0, sz * 0.24, { parent: com, seg: 8 })
  for (const y of [0.32, 0.62]) k.box(1.0, 0.03, 0.01, M.gilt, 0, y, 0.28, { parent: com })
  k.box(0.3, 0.36, 0.16, M.gilt, 0, 0.96, 0, { parent: com })
  k.cyl(0.08, 0.08, 0.01, k.mat('#f4efe2', { rough: 0.5 }), 0, 1.15, 0.081, { parent: com, rx: 90, seg: 16 })
  rope(k, [[-2.0, 0.2], [-0.6, 0.6], [0.8, 0.6], [2.4, 0.0]], 0, lg, M)
  modernSet(k, M, g)
  // витрина с фарфором посередине
  const vt = k.group(2.6, 0, -6.4, { parent: g })
  k.box(1.1, 0.8, 0.6, k.mat('#5a3a24', { rough: 0.4 }), 0, 0, 0, { parent: vt })
  k.box(1.06, 0.9, 0.56, M.glass, 0, 0.8, 0, { parent: vt, cast: false })
  for (const s of [-0.3, 0, 0.3]) k.lathe([[0.001, 0], [0.06, 0], [0.08, 0.12], [0.05, 0.22], [0.07, 0.26], [0.001, 0.26]], k.mat('#f2efe6', { rough: 0.25 }), s, 0.8, 0, { parent: vt })
  k.bake(g)
}

// ───────────── красная гостиная ─────────────

/** Ореховый диван с гнутой спинкой (гарнитур Гамбса). */
function walnutSofa(k: Kit, CM: ChairMats, x: number, y: number, z: number, turn: number, parent: THREE.Object3D): void {
  const g = k.group(x, y, z, { parent, ry: turn })
  const L = 1.9
  for (const lx of [-0.86, 0.86]) {
    taper(k, [[lx, 0.4, 0.27], [lx * 1.02, 0.33, 0.3], [lx, 0.18, 0.28], [lx, 0.06, 0.282], [lx * 1.01, 0.012, 0.31]], (t) => (t < 0.2 ? 0.026 + t * 0.03 : 0.032 - t * 0.02), CM.wood, { parent: g, seg: 18, sides: 7 })
    taper(k, [[lx, 0.4, -0.24], [lx, 0.0, -0.3]], 0.02, CM.dark, { parent: g, sides: 6 })
  }
  const front: P2[] = []
  for (let i = 0; i <= 16; i++) {
    const t = i / 16
    front.push([-L / 2 + t * L, -0.3 - 0.03 * Math.sin(Math.PI * t)])
  }
  front.push([L / 2, 0.26], [-L / 2, 0.26])
  k.extrude(front, 0.085, CM.wood, 0, 0.42, 0, { parent: g, rx: -90 })
  soft(k, L - 0.04, 0.09, 0.56, 0.035, CM.cloth, 0, 0.415, -0.02, g)
  const back: P2[] = [[-L / 2 + 0.05, 0.0]]
  for (let i = 0; i <= 20; i++) {
    const t = i / 20
    back.push([-L / 2 + 0.05 + t * (L - 0.1), 0.42 + 0.16 * Math.pow(Math.sin(Math.PI * t), 1.6)])
  }
  back.push([L / 2 - 0.05, 0.0])
  const bg = k.group(0, 0.48, -0.26, { parent: g, rx: -9 })
  k.extrude(back, 0.06, CM.cloth, 0, 0, 0.02, { parent: bg, bevel: 0.015 })
  k.extrude(back, 0.03, CM.dark, 0, 0, -0.04, { parent: bg })
  taper(k, back.slice(1, -1).map(([px, py]) => [px, py + 0.03, 0.0] as V3), 0.02, CM.wood, { parent: bg, seg: 70, sides: 7 })
  k.ball(0.045, CM.wood, 0, 0.64, 0.01, { parent: bg, scale: [1.6, 0.9, 0.55], seg: 10 })
  for (const s of [-1, 1]) {
    taper(k, [[s * (L / 2 - 0.02), 0.48, -0.24], [s * (L / 2 + 0.02), 0.68, -0.12], [s * (L / 2 + 0.04), 0.66, 0.12], [s * (L / 2 + 0.02), 0.58, 0.28], [s * (L / 2 - 0.01), 0.44, 0.3]], 0.028, CM.wood, { parent: g, seg: 30, sides: 8 })
    soft(k, 0.12, 0.2, 0.5, 0.04, CM.cloth, s * (L / 2 - 0.06), 0.47, 0.0, g)
  }
}

/** Ореховое кресло гарнитура: стул Гамбса с подлокотниками и пошире. */
function walnutArmchair(k: Kit, CM: ChairMats, x: number, y: number, z: number, turn: number, parent: THREE.Object3D): THREE.Group {
  const c = gambsChair(k, x, z, turn, { parent, mats: CM, y })
  c.group.scale.set(1.18, 1.0, 1.05)
  for (const s of [-1, 1]) {
    taper(k, [[s * 0.2, 0.47, -0.17], [s * 0.24, 0.66, -0.08], [s * 0.25, 0.65, 0.12], [s * 0.24, 0.6, 0.22], [s * 0.21, 0.43, 0.22]], 0.02, CM.wood, { parent: c.group, seg: 24, sides: 7 })
    soft(k, 0.06, 0.03, 0.28, 0.01, CM.cloth, s * 0.245, 0.655, 0.02, c.group)
  }
  return c.group
}

interface RedRoom {
  chairs: V3[]
}

function redRoom(k: Kit, M: Mats): RedRoom {
  const g = k.group()
  const damask = tm(k, rep(damaskTex(), 1 / 0.9), { rough: 0.75 })
  room(
    k,
    {
      x0: RED.x0,
      x1: RED.x1,
      y0: YU,
      y1: YR,
      zb: ZB,
      wall: damask,
      floor: M.parquet,
      ceil: k.mat('#f2ece0', { rough: 1 }),
      back: [hole(RWIN.x - RWIN.w / 2, YU + RWIN.y0, RWIN.w, RWIN.y1 - RWIN.y0)],
      right: [arch(RDOOR.z0, YU, RDOOR.z1 - RDOOR.z0, RDOOR.h)],
      trim: M.white,
      base: M.white,
      dado: { h: 0.82, m: tm(k, rep(planks('#5a3a22', { dir: 'v', n: 10, worn: 0.2, key: 'mus-walnut' }), 7, 1), { rough: 0.5 }) },
    },
    g,
  )
  // золочёный багет по карнизу и над панелями
  k.box(RED.x1 - RED.x0 - 0.06, 0.035, 0.025, M.gilt, (RED.x0 + RED.x1) / 2, YR - 0.24, ZB + 0.04, { parent: g, cast: false })
  k.box(RED.x1 - RED.x0 - 0.06, 0.04, 0.03, M.gilt, (RED.x0 + RED.x1) / 2, YU + 0.82, ZB + 0.042, { parent: g, cast: false })
  // окно с портьерами
  sash(k, RWIN.x, YU + RWIN.y0, RWIN.w, RWIN.y1 - RWIN.y0, ZB, M.frame, M.glass, g, { rows: 3 })
  const velvet = k.mat('#6a1c14', { rough: 0.85, side: THREE.DoubleSide })
  for (const s of [-1, 1]) drape(k, 0.5, RWIN.y1 + 0.2, 4, 0.04, velvet, RWIN.x + s * (RWIN.w / 2 + 0.18), YU + RWIN.y1 + 0.35, ZB + 0.12, { parent: g, gather: 0.4 })
  drape(k, RWIN.w + 0.9, 0.36, 5, 0.03, velvet, RWIN.x, YU + RWIN.y1 + 0.42, ZB + 0.18, { parent: g })
  k.box(RWIN.w + 1.0, 0.08, 0.08, M.gilt, RWIN.x, YU + RWIN.y1 + 0.42, ZB + 0.16, { parent: g })
  // наличник двери
  for (const z of [RDOOR.z0 - 0.06, RDOOR.z1 + 0.06]) k.box(0.04, RDOOR.h - 0.7, 0.1, M.white, RED.x1 - 0.04, YU, z, { parent: g })
  // зеркало в золочёной раме на левой стене, над консолью
  const mir = k.group(RED.x0 + 0.05, YU, -2.6, { parent: g, ry: 90 })
  k.box(1.0, 1.5, 0.05, M.gilt, 0, 1.3, 0, { parent: mir })
  k.box(0.86, 1.36, 0.01, k.mat('#cfc8b4', { rough: 0.1, metal: 0.55 }), 0, 1.37, 0.03, { parent: mir })
  k.bake(g)

  // ── ореховая мебель на гнутых ножках ──
  const CM = chairMats(k)
  const all = k.group()
  const tg = k.group(RTABLE[0], YU, RTABLE[1], { parent: all })
  k.cyl(0.52, 0.52, 0.035, CM.wood, 0, 0.72, 0, { parent: tg, seg: 36 })
  k.cyl(0.46, 0.46, 0.09, CM.dark, 0, 0.63, 0, { parent: tg, seg: 30 })
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + Math.PI / 6
    const c = Math.cos(a)
    const s = Math.sin(a)
    taper(k, [[c * 0.38, 0.64, s * 0.38], [c * 0.44, 0.52, s * 0.44], [c * 0.4, 0.3, s * 0.4], [c * 0.38, 0.08, s * 0.38], [c * 0.43, 0.012, s * 0.43]], (t) => (t < 0.25 ? 0.026 + t * 0.03 : 0.034 - t * 0.024), CM.wood, { parent: tg, seg: 18, sides: 7 })
  }
  // скатерть-салфетка и лампа на столе
  k.cyl(0.3, 0.3, 0.006, k.mat('#efe6d0', { rough: 0.9 }), 0, 0.755, 0, { parent: tg, seg: 24, cast: false })
  // двадцать стульев: вдоль стен, вокруг стола, у дивана
  const spots: V3[] = []
  for (const x of [13.95, 14.55, 17.05, 17.65, 18.45, 19.05]) spots.push([x, ZB + 0.38, 0])
  for (const z of [-4.3, -3.2, -1.3]) spots.push([RED.x0 + 0.38, z, 90])
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2
    const cx = RTABLE[0] + Math.sin(a) * 0.98
    const cz = RTABLE[1] + Math.cos(a) * 0.98
    spots.push([cx, cz, (a * 180) / Math.PI + 180])
  }
  spots.push([SOFA.x + 1.45, SOFA.z + 0.55, -60], [SOFA.x - 0.25, SOFA.z + 1.35, 120], [SOFA.x + 0.75, SOFA.z + 1.25, 160])
  spots.push([RED.x1 - 0.4, -4.4, -90], [IPP_CH.x, IPP_CH.z, IPP_CH.turn])
  walnutSofa(k, CM, SOFA.x, YU, SOFA.z, SOFA.turn, all)
  // кресла: в одно сядет Лиза; второе — у окна
  walnutArmchair(k, CM, LIZA_CH.x, YU, LIZA_CH.z, LIZA_CH.turn, all)
  walnutArmchair(k, CM, 18.7, YU, -5.6, -30, all)
  // ломберный столик, этажерка, жардиньерка, консоль, экран, пуф
  const small = (x: number, z: number, w: number, d: number, h: number) => {
    const s = k.group(x, YU, z, { parent: all })
    k.box(w, 0.03, d, CM.wood, 0, h - 0.03, 0, { parent: s })
    for (const sx of [-1, 1])
      for (const sz of [-1, 1]) taper(k, [[sx * (w / 2 - 0.05), h - 0.03, sz * (d / 2 - 0.05)], [sx * (w / 2 - 0.02), h * 0.6, sz * (d / 2 - 0.02)], [sx * (w / 2 - 0.05), 0.0, sz * (d / 2 - 0.03)]], 0.018, CM.wood, { parent: s, seg: 10, sides: 6 })
    return s
  }
  const cons = small(RED.x0 + 0.3, -2.6, 0.4, 1.0, 0.82)
  k.lathe([[0.001, 0], [0.06, 0], [0.09, 0.1], [0.06, 0.2], [0.001, 0.2]], k.mat('#efe8d6', { rough: 0.25 }), 0, 0.82, 0.25, { parent: cons })
  const etag = k.group(19.4, YU, ZB + 0.35, { parent: all })
  for (const y of [0.3, 0.7, 1.1, 1.5]) k.box(0.6, 0.025, 0.36, CM.wood, 0, y, 0, { parent: etag })
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) k.cyl(0.012, 0.012, 1.55, CM.wood, sx * 0.28, 0, sz * 0.16, { parent: etag, seg: 6 })
  for (const [x, y] of [[-0.15, 0.73], [0.12, 1.13], [-0.05, 1.53]]) k.lathe([[0.001, 0], [0.04, 0], [0.05, 0.08], [0.03, 0.14], [0.001, 0.14]], k.mat('#d8cfb8', { rough: 0.3 }), x, y, 0, { parent: etag })
  small(12.4, -1.3, 0.6, 0.45, 0.68)
  const jard = k.group(13.0, YU, 0.6, { parent: all })
  k.cyl(0.2, 0.14, 0.3, CM.wood, 0, 0.5, 0, { parent: jard, seg: 14 })
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2
    taper(k, [[Math.cos(a) * 0.14, 0.52, Math.sin(a) * 0.14], [Math.cos(a) * 0.2, 0.25, Math.sin(a) * 0.2], [Math.cos(a) * 0.24, 0.0, Math.sin(a) * 0.24]], 0.016, CM.wood, { parent: jard, sides: 6 })
  }
  for (let i = 0; i < 7; i++) k.ball(0.12, k.mat('#4d6a42', { rough: 0.9 }), Math.cos(i) * 0.12, 0.88 + (i % 3) * 0.08, Math.sin(i) * 0.12, { parent: jard, seg: 8 })
  soft(k, 0.45, 0.32, 0.45, 0.06, CM.cloth, 18.9, YU, -2.3, all)
  // ширма у двери
  const scr = k.group(19.5, YU, -3.3, { parent: all, ry: -70 })
  for (let i = 0; i < 3; i++) {
    const p = k.group(-0.45 + i * 0.45, 0, 0, { parent: scr, ry: (i % 2 ? 1 : -1) * 18 })
    k.box(0.42, 1.5, 0.03, CM.wood, 0, 0.05, 0, { parent: p })
    k.box(0.34, 1.3, 0.035, CM.cloth, 0, 0.15, 0, { parent: p })
  }
  k.bake(all)
  chairSet(
    k,
    CM,
    spots.map(([x, z, t]) => ({ x, y: YU, z, turn: t })),
    k.root,
  )
  // люстра
  const lg = k.group()
  chandelier(k, M, RTABLE[0], YR - 0.05, RTABLE[1], lg, 0.62)
  k.bake(lg)
  return { chairs: spots }
}

// ───────────── ротонда ─────────────

/** Угол на круге ротонды (как у CylinderGeometry: x = sin θ, z = cos θ) → точка. */
const rotAt = (a: number, r: number): P2 => [ROT.x + Math.sin(a) * r, ROT.z + Math.cos(a) * r]
/** Проём в круглой стене — к двери из гостиной. */
const ROT_DOOR = Math.atan2(X.alex0 + 0.3 - ROT.x, (RDOOR.z0 + RDOOR.z1) / 2 - ROT.z) + Math.PI * 2

function rotunda(k: Kit, M: Mats): THREE.Mesh {
  const g = k.group()
  slab(k, X.alex0, X.alex1, ZB, ZF, YU, 0.03, M.parquet, g)
  // круглая стена: задняя половина круга (срез проходит через середину ротонды), проём к двери гостиной
  const H = YR - YU
  const tex = rep(plaster('#c9d2d4', { worn: 0.25, key: 'mus-rot' }), 5, 2)
  const cylM = k.flat ? k.mat('#c9d2d4', { side: THREE.BackSide }) : new THREE.MeshStandardMaterial({ map: tex, color: '#ffffff', roughness: 0.9, side: THREE.BackSide })
  const seg = (a0: number, a1: number) => {
    const c = new THREE.Mesh(new THREE.CylinderGeometry(ROT.r, ROT.r, H, 40, 1, true, a0, a1 - a0), cylM)
    c.position.set(ROT.x, YU + H / 2, ROT.z)
    c.receiveShadow = true
    c.castShadow = true
    g.add(c)
  }
  seg(Math.PI / 2, ROT_DOOR - 0.2)
  seg(ROT_DOOR + 0.2, Math.PI * 1.5)
  // перемычка над проёмом
  const lint = new THREE.Mesh(new THREE.CylinderGeometry(ROT.r, ROT.r, H - RDOOR.h, 12, 1, true, ROT_DOOR - 0.2, 0.4), cylM)
  lint.position.set(ROT.x, YU + RDOOR.h + (H - RDOOR.h) / 2, ROT.z)
  g.add(lint)
  // пилястры
  for (let i = 0; i < 7; i++) {
    const a = Math.PI / 2 + 0.25 + i * ((Math.PI - 0.5) / 6)
    if (Math.abs(a - ROT_DOOR) < 0.3) continue
    const [px, pz] = rotAt(a, ROT.r - 0.05)
    k.box(0.28, H - 0.3, 0.08, M.white, px, YU, pz, { parent: g, ry: (a * 180) / Math.PI + 180 })
  }
  // купол — четверть сферы, в зените окулюс с верхним светом
  const dome = new THREE.Mesh(new THREE.SphereGeometry(ROT.r, 40, 12, Math.PI, Math.PI, 0.3, Math.PI / 2 - 0.3), new THREE.MeshStandardMaterial({ color: '#efe9dc', roughness: 1, side: THREE.BackSide }))
  dome.scale.set(1, DOME, 1)
  dome.position.set(ROT.x, YR - 0.04, ROT.z)
  dome.receiveShadow = true
  g.add(dome)
  const oy = YR - 0.04 + ROT.r * DOME * Math.cos(0.3)
  const ring = new THREE.Mesh(new THREE.TorusGeometry(ROT.r * Math.sin(0.3), 0.05, 6, 28, Math.PI), M.gilt)
  ring.rotation.x = -Math.PI / 2
  ring.position.set(ROT.x, oy, ROT.z)
  g.add(ring)
  // светящееся стекло окулюса и столб света под ним
  const sky = new THREE.Mesh(new THREE.CircleGeometry(ROT.r * Math.sin(0.3), 24, Math.PI, Math.PI), k.glow('#fff8e6'))
  sky.rotation.x = Math.PI / 2
  sky.position.set(ROT.x, oy + 0.02, ROT.z)
  g.add(sky)
  const shaft = new THREE.Mesh(
    new THREE.CylinderGeometry(ROT.r * Math.sin(0.3), 1.4, oy - YU, 24, 1, true, Math.PI / 2, Math.PI),
    new THREE.MeshBasicMaterial({ color: '#fff4d8', transparent: true, opacity: 0.08, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false }),
  )
  shaft.position.set(ROT.x, YU + (oy - YU) / 2, ROT.z - 0.01)
  k.root.add(shaft)
  // круглая банкетка вдоль стены и подушки
  const floral = tm(k, rep(floralTex(), 2.5), { rough: 0.85 })
  const plain = k.mat('#7a3a2a', { rough: 0.85 })
  const cush: [number, number, number][] = []
  for (let i = 0; i < 9; i++) {
    const a = Math.PI / 2 + 0.32 + i * ((Math.PI - 0.64) / 8)
    if (Math.abs(a - ROT_DOOR) < 0.32) continue
    const [x, z] = rotAt(a, ROT.r - 0.45)
    cush.push([x, z, (a * 180) / Math.PI + 180])
  }
  for (const [x, z, t] of cush) {
    const cg = k.group(x, YU, z, { parent: g, ry: t })
    soft(k, 0.8, 0.36, 0.6, 0.08, plain, 0, 0, 0, cg)
    soft(k, 0.62, 0.16, 0.5, 0.07, floral, 0, 0.36, 0.02, cg)
    const pl = k.group(0, 0.52, -0.22, { parent: cg, rx: -18 })
    soft(k, 0.52, 0.42, 0.14, 0.06, floral, 0, 0, 0, pl)
  }
  // круглая оттоманка посередине, пуфы, подушки на полу
  const oc = rotAt(Math.PI, 1.55)
  k.cyl(0.85, 0.9, 0.38, plain, oc[0], YU, oc[1], { parent: g, seg: 24 })
  k.cyl(0.84, 0.84, 0.12, floral, oc[0], YU + 0.38, oc[1], { parent: g, seg: 24 })
  k.cyl(0.25, 0.32, 0.8, floral, oc[0], YU + 0.5, oc[1], { parent: g, seg: 16 })
  for (let i = 0; i < 6; i++) {
    const a = i * 1.05 + 0.3
    const pg = k.group(oc[0] + Math.sin(a) * 0.62, YU + 0.52, oc[1] + Math.cos(a) * 0.62, { parent: g, ry: (a * 180) / Math.PI, rx: -20 })
    soft(k, 0.44, 0.38, 0.12, 0.06, floral, 0, 0, 0, pg)
  }
  for (const [x, z] of [
    [ROT.x - 2.1, ROT.z - 0.7],
    [ROT.x + 2.0, ROT.z - 0.4],
    [ROT.x + 1.1, ROT.z + 0.1],
    [ROT.x - 0.9, ROT.z - 0.1],
  ]) {
    k.cyl(0.32, 0.3, 0.36, floral, x, YU, z, { parent: g, seg: 16 })
    soft(k, 0.4, 0.12, 0.4, 0.05, floral, x, YU + 0.36, z, g)
  }
  k.bake(g)
  return sky
}

// ───────────── галерея: Возрождение, Голландия, готика ─────────────

function gallery(k: Kit, M: Mats): void {
  const g = k.group()
  const wall = tm(k, rep(plaster('#b8ab92', { worn: 0.5, key: 'mus-gal' }), 1 / 2.2), { rough: 0.95 })
  room(
    k,
    {
      x0: X.gal0,
      x1: X.gal1,
      y0: 0,
      y1: HG,
      zb: ZB,
      wall,
      floor: tm(k, rep(planks('#5a4028', { n: 8, worn: 0.4, key: 'mus-galfloor' }), 0.5), { rough: 0.6 }),
      ceil: k.mat('#4a3a2a', { rough: 0.9 }),
      back: [hole(12.6, 1.1, 1.2, 2.3)],
      left: [arch(HDOOR.z0, 0, HDOOR.z1 - HDOOR.z0, HDOOR.h)],
      right: [hole(ADOOR.z0, 0, ADOOR.z1 - ADOOR.z0, ADOOR.h)],
      dado: { h: 1.6, m: tm(k, rep(planks('#4a3220', { dir: 'v', n: 6, worn: 0.4, key: 'mus-galpanel' }), 5, 1), { rough: 0.6 }) },
      base: M.oakD,
    },
    g,
  )
  // балки потолка
  for (let x = X.gal0 + 0.8; x < X.gal1; x += 1.5) k.box(0.22, 0.26, ZF - ZB, M.oakD, x, HG - 0.26, (ZF + ZB) / 2, { parent: g })
  sash(k, 13.2, 1.1, 1.2, 2.3, ZB, M.oakD, M.glass, g, { rows: 4 })
  // парчовые кресла итальянского Возрождения
  const brocade = brocadeMat(k)
  const walnut = k.mat('#4a2e1a', { rough: 0.5 })
  for (const [x, z, t] of [
    [12.0, -3.9, 70],
    [12.0, -2.5, 90],
    [14.2, -0.3, 170],
  ] as const) {
    const c = k.group(x, 0, z, { parent: g, ry: t })
    for (const sx of [-1, 1])
      for (const sz of [-1, 1]) k.box(0.06, 0.48, 0.06, walnut, sx * 0.27, 0, sz * 0.24, { parent: c })
    k.box(0.62, 0.06, 0.56, walnut, 0, 0.44, 0, { parent: c })
    soft(k, 0.56, 0.08, 0.52, 0.03, brocade, 0, 0.5, 0, c)
    for (const sx of [-1, 1]) k.box(0.06, 1.2, 0.06, walnut, sx * 0.27, 0.48, -0.25, { parent: c })
    k.box(0.5, 0.62, 0.04, brocade, 0, 0.66, -0.25, { parent: c })
    for (const sx of [-1, 1]) {
      k.ball(0.04, M.gilt, sx * 0.27, 1.72, -0.25, { parent: c, seg: 8 })
      k.box(0.06, 0.06, 0.5, walnut, sx * 0.27, 0.72, 0, { parent: c })
    }
    k.box(0.62, 0.06, 0.06, walnut, 0, 0.12, 0.24, { parent: c })
  }
  // голландские шкафы
  const kast = k.mat('#3e2a1a', { rough: 0.5 })
  const inlay = k.mat('#8a6a3a', { rough: 0.5 })
  for (const x of [14.75, 16.35]) {
    if (x > 16) continue
    const c = k.group(x, 0, ZB + 0.38, { parent: g })
    k.box(1.5, 2.2, 0.62, kast, 0, 0.2, 0, { parent: c })
    k.box(1.66, 0.22, 0.7, kast, 0, 2.4, 0.02, { parent: c })
    k.box(1.74, 0.08, 0.76, kast, 0, 2.62, 0.02, { parent: c })
    for (const s of [-1, 1]) {
      k.box(0.6, 1.6, 0.02, inlay, s * 0.36, 0.48, 0.315, { parent: c })
      k.box(0.44, 1.36, 0.025, kast, s * 0.36, 0.6, 0.318, { parent: c })
      k.ball(0.11, kast, s * 0.6, 0.1, 0.18, { parent: c, seg: 10 })
      k.ball(0.11, kast, s * 0.6, 0.1, -0.18, { parent: c, seg: 10 })
    }
  }
  const c2 = k.group(11.8, 0, -0.4, { parent: g, ry: 90 })
  k.box(1.4, 2.0, 0.58, kast, 0, 0.2, 0, { parent: c2 })
  k.box(1.56, 0.2, 0.66, kast, 0, 2.2, 0.02, { parent: c2 })
  for (const s of [-1, 1]) {
    k.box(0.56, 1.5, 0.02, inlay, s * 0.33, 0.42, 0.295, { parent: c2 })
    k.ball(0.1, kast, s * 0.56, 0.1, 0.18, { parent: c2, seg: 10 })
  }
  k.bake(g)
  gothicBed(k, M)
}

/** «Большая готическая кровать с балдахином на черных витых колоннах». */
function gothicBed(k: Kit, M: Mats): void {
  const g = k.group()
  const B = BED
  const oak = k.mat('#2e2014', { rough: 0.5 })
  const black = k.mat('#141010', { rough: 0.4 })
  const tapestry = brocadeMat(k)
  const linen = k.mat('#e8e0cc', { rough: 0.95 })
  const cx = (B.x0 + B.x1) / 2
  const w = B.x1 - B.x0
  const d = B.z1 - B.z0
  // короб и тюфяки
  k.box(w, 0.42, d, oak, cx, 0.12, (B.z0 + B.z1) / 2, { parent: g })
  soft(k, w - 0.1, 0.26, d - 0.12, 0.08, linen, cx, 0.54, (B.z0 + B.z1) / 2 + 0.03, g)
  soft(k, w - 0.06, 0.12, d - 0.5, 0.05, tapestry, cx, 0.8, (B.z0 + B.z1) / 2 + 0.24, g)
  for (const s of [-1, 1]) soft(k, 0.8, 0.18, 0.42, 0.08, linen, cx + s * 0.5, 0.8, B.z0 + 0.4, g)
  // резное изголовье с готическими арками
  k.box(w, 2.4, 0.14, oak, cx, 0.12, B.z0 + 0.07, { parent: g })
  for (let i = 0; i < 4; i++) {
    const ax = B.x0 + 0.32 + i * ((w - 0.64) / 3)
    k.extrude(arch(-0.22, 0, 0.44, 0.9, 10), 0.03, black, ax, 1.2, B.z0 + 0.16, { parent: g })
  }
  // витые колонны (спираль из витков) и балдахин
  const posts: P2[] = [
    [B.x0 + 0.06, B.z0 + 0.06],
    [B.x1 - 0.06, B.z0 + 0.06],
    [B.x0 + 0.06, B.z1 - 0.06],
    [B.x1 - 0.06, B.z1 - 0.06],
  ]
  for (const [px, pz] of posts) {
    k.box(0.2, 0.5, 0.2, black, px, 0, pz, { parent: g })
    const pts: V3[] = []
    for (let i = 0; i <= 60; i++) {
      const t = i / 60
      const a = t * Math.PI * 14
      pts.push([px + Math.cos(a) * 0.03, 0.5 + t * (B.top - 0.5), pz + Math.sin(a) * 0.03])
    }
    taper(k, pts, 0.055, black, { parent: g, seg: 200, sides: 7 })
    k.ball(0.07, black, px, B.top + 0.42, pz, { parent: g, scale: [1, 1.6, 1], seg: 8 })
  }
  // балдахин: короб с зубчатым фризом и полог
  k.box(w + 0.2, 0.3, d + 0.2, oak, cx, B.top, (B.z0 + B.z1) / 2, { parent: g })
  for (let x = B.x0 - 0.06; x <= B.x1 + 0.06; x += 0.24) k.box(0.1, 0.12, 0.04, oak, x, B.top + 0.3, B.z1 + 0.1, { parent: g })
  const curtain = new THREE.MeshStandardMaterial({ map: (tapestry as THREE.MeshStandardMaterial).map, color: '#ffffff', roughness: 0.85, side: THREE.DoubleSide })
  drape(k, d * 0.42, B.top - 0.5, 4, 0.05, curtain, B.x1 + 0.08, B.top, B.z0 + d * 0.24, { parent: g, ry: 90, gather: 0.35 })
  drape(k, d * 0.42, B.top - 0.5, 4, 0.05, curtain, B.x0 - 0.08, B.top, B.z0 + d * 0.24, { parent: g, ry: -90, gather: 0.35 })
  drape(k, w + 0.16, 0.42, 6, 0.03, curtain, cx, B.top - 0.01, B.z1 + 0.12, { parent: g })
  // ступенька у ложа
  k.box(0.9, 0.18, 0.4, oak, cx - 0.4, 0, B.z1 + 0.32, { parent: g })
  rope(k, [[B.x0 - 0.5, B.z1 + 0.9], [B.x1 + 0.45, B.z1 + 0.9]], 0, g, M)
  k.bake(g)
}

// ───────────── александровский зал ─────────────

function alexRoom(k: Kit, M: Mats): void {
  const g = k.group()
  const wall = tm(k, rep(plaster('#bccdb4', { worn: 0.25, key: 'mus-alex' }), 0.5), { rough: 0.9 })
  room(
    k,
    {
      x0: X.alex0,
      x1: X.alex1,
      y0: 0,
      y1: HG,
      zb: ZB,
      wall,
      floor: M.parquet,
      ceil: k.mat('#f2ece0', { rough: 1 }),
      back: [hole(21.6, 1.0, 1.2, 2.4)],
      left: [hole(ADOOR.z0, 0, ADOOR.z1 - ADOOR.z0, ADOOR.h)],
      right: [hole(ODOOR.z0, 0, ODOOR.z1 - ODOOR.z0, ODOOR.h)],
      trim: M.white,
      base: M.white,
    },
    g,
  )
  sash(k, 22.2, 1.0, 1.2, 2.4, ZB, M.frame, M.glass, g)
  // гарнитуры: небольшой диванчик, кресла, стулья, столик
  const green = k.mat('#5a7a5e', { rough: 0.75 })
  const wood = M.mahog
  const sofa = k.group(22.4, 0, -3.6, { parent: g, ry: 90 })
  k.box(1.5, 0.16, 0.55, wood, 0, 0.18, 0, { parent: sofa })
  soft(k, 1.4, 0.1, 0.52, 0.035, green, 0, 0.34, 0.02, sofa)
  soft(k, 1.4, 0.38, 0.1, 0.035, green, 0, 0.38, -0.24, sofa)
  k.box(1.5, 0.06, 0.08, wood, 0, 0.78, -0.25, { parent: sofa })
  for (const s of [-1, 1]) k.box(0.08, 0.5, 0.55, wood, s * 0.72, 0.18, 0, { parent: sofa })
  const chair = (x: number, z: number, t: number) => {
    const c = k.group(x, 0, z, { parent: g, ry: t })
    for (const sx of [-1, 1]) {
      k.cyl(0.016, 0.022, 0.4, wood, sx * 0.19, 0, 0.18, { parent: c, seg: 8 })
      taper(k, [[sx * 0.18, 0.0, -0.24], [sx * 0.18, 0.4, -0.18], [sx * 0.17, 0.82, -0.24]], 0.018, wood, { parent: c, sides: 6, seg: 10 })
    }
    k.box(0.44, 0.06, 0.42, wood, 0, 0.38, 0, { parent: c })
    soft(k, 0.4, 0.06, 0.38, 0.02, green, 0, 0.44, 0, c)
    k.box(0.36, 0.1, 0.03, wood, 0, 0.72, -0.22, { parent: c })
    k.box(0.36, 0.05, 0.02, M.birch, 0, 0.6, -0.21, { parent: c })
  }
  chair(23.4, -2.6, -100)
  chair(23.4, -4.4, -80)
  chair(21.2, -1.0, 150)
  chair(26.2, -1.4, -140)
  chair(26.4, -3.2, -100)
  const tb = k.group(23.3, 0, -3.5, { parent: g })
  k.box(0.7, 0.03, 0.5, wood, 0, 0.66, 0, { parent: tb })
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) k.cyl(0.014, 0.02, 0.64, wood, sx * 0.3, 0, sz * 0.2, { parent: tb, seg: 8 })
  // то самое бюро: цилиндрическая крышка, карельская берёза, бронза
  const bu = k.group(BUREAU.x, 0, BUREAU.z, { parent: g })
  k.box(1.1, 0.72, 0.56, M.birch, 0, 0.1, 0, { parent: bu })
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) k.cyl(0.025, 0.035, 0.1, wood, sx * 0.5, 0, sz * 0.24, { parent: bu, seg: 8 })
  for (const y of [0.3, 0.55]) k.box(1.0, 0.18, 0.01, M.birch, 0, y - 0.08, 0.285, { parent: bu })
  for (const y of [0.3, 0.55]) for (const sx of [-0.25, 0.25]) k.ball(0.014, M.gilt, sx, y + 0.01, 0.295, { parent: bu, seg: 6 })
  k.box(1.14, 0.03, 0.6, wood, 0, 0.82, 0, { parent: bu })
  const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.27, 1.06, 20, 1, false, 0, Math.PI / 2), M.birch)
  cyl.rotation.z = Math.PI / 2
  cyl.position.set(0, 0.85, -0.02)
  cyl.castShadow = true
  bu.add(cyl)
  k.box(1.06, 0.27, 0.3, M.birch, 0, 0.85, -0.14, { parent: bu })
  k.box(1.06, 0.32, 0.3, M.birch, 0, 1.12, -0.14, { parent: bu })
  k.box(1.12, 0.05, 0.34, wood, 0, 1.44, -0.14, { parent: bu })
  k.lathe([[0.001, 0], [0.04, 0], [0.05, 0.06], [0.03, 0.12], [0.001, 0.13]], M.gilt, 0, 1.49, -0.14, { parent: bu })
  for (const s of [-1, 1]) k.ball(0.03, M.gilt, s * 0.45, 1.52, -0.14, { parent: bu, seg: 8 })
  // ещё гарнитур у окна: козетка и столик-бобик
  const ks = k.group(25.4, 0, -1.6, { parent: g, ry: -60 })
  k.box(1.0, 0.14, 0.5, wood, 0, 0.18, 0, { parent: ks })
  soft(k, 0.9, 0.1, 0.46, 0.03, green, 0, 0.32, 0.02, ks)
  soft(k, 0.9, 0.34, 0.08, 0.03, green, 0, 0.36, -0.22, ks)
  picture(k, engravingTex(1), 0.4, 0.5, 24.0, 2.1, ZB + 0.04, M.gilt, g)
  picture(k, engravingTex(0), 0.5, 0.4, 26.4, 2.0, ZB + 0.04, M.gilt, g)
  k.bake(g)
}

// ───────────── контора и склад ─────────────

interface Office {
  ledger: THREE.Group
}

function officeRoom(k: Kit, M: Mats): Office {
  const g = k.group()
  const wall = tm(k, rep(plaster('#d2c8b0', { worn: 0.6, key: 'mus-off' }), 0.5), { rough: 0.95 })
  const floor = tm(k, rep(planks('#6a5038', { n: 8, worn: 0.6, key: 'mus-offfloor' }), 0.5), { rough: 0.8 })
  room(
    k,
    {
      x0: X.off0,
      x1: X.off1,
      y0: 0,
      y1: HG,
      zb: ZB,
      wall,
      floor,
      ceil: k.mat('#e6e0d0', { rough: 1 }),
      back: [hole(29.0, 1.0, 1.1, 2.2)],
      left: [hole(ODOOR.z0, 0, ODOOR.z1 - ODOOR.z0, ODOOR.h)],
      base: M.oakD,
    },
    g,
  )
  sash(k, 29.55, 1.0, 1.1, 2.2, ZB, M.frame, M.glass, g)
  // полки с книгами во всю правую стену и у задней
  const shelfM = k.mat('#5a4030', { rough: 0.7 })
  const books = tm(k, rep(booksTex('off', true), 3, 3), { rough: 0.85 })
  const sh = k.group(30.6, 0, ZB + 0.3, { parent: g })
  k.box(1.7, 3.0, 0.42, shelfM, 0, 0, -0.04, { parent: sh })
  k.box(1.56, 2.8, 0.02, books, 0, 0.1, 0.18, { parent: sh, cast: false })
  for (let i = 0; i < 6; i++) k.box(1.62, 0.03, 0.4, shelfM, 0, 0.1 + i * 0.48, -0.02, { parent: sh, cast: false })
  // письменный стол заведующего, стул, посетительский стул
  const dk = k.group(29.2, 0, -2.6, { parent: g })
  k.box(1.6, 0.05, 0.85, k.mat('#4a3424', { rough: 0.6 }), 0, 0.74, 0, { parent: dk })
  for (const s of [-1, 1]) k.box(0.42, 0.72, 0.8, k.mat('#4a3424', { rough: 0.6 }), s * 0.58, 0.02, 0, { parent: dk })
  k.box(1.5, 0.005, 0.75, k.mat('#3e5a3a', { rough: 0.95 }), 0, 0.79, 0, { parent: dk, cast: false })
  k.box(0.3, 0.08, 0.2, k.mat('#2a2622'), 0.5, 0.79, -0.2, { parent: dk })
  // счёты и стопка папок
  for (let i = 0; i < 4; i++) k.box(0.3, 0.04, 0.22, k.mat(['#7a6a4a', '#5a4a3a', '#8a7050', '#6a5038'][i], { rough: 0.8 }), -0.5, 0.79 + i * 0.04, 0.1, { parent: dk })
  const stool = (x: number, z: number, t: number) => {
    const c = k.group(x, 0, z, { parent: g, ry: t })
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) k.cyl(0.02, 0.02, 0.45, k.mat('#3a2a1e'), sx * 0.18, 0, sz * 0.18, { parent: c, seg: 6 })
    k.cyl(0.24, 0.24, 0.05, k.mat('#3a2a1e'), 0, 0.45, 0, { parent: c, seg: 14 })
    k.box(0.36, 0.4, 0.04, k.mat('#3a2a1e'), 0, 0.5, -0.2, { parent: c })
  }
  stool(29.2, -3.5, 0)
  stool(28.5, -1.6, 140)
  // несгораемый шкаф в углу
  k.box(0.7, 1.5, 0.6, k.mat('#3a4a42', { rough: 0.5, metal: 0.4 }), 28.1, 0, ZB + 0.4, { parent: g })
  k.ball(0.04, M.brass, 28.1, 0.9, ZB + 0.71, { parent: g, seg: 8 })
  const sign = signTex('mus-kontora', 1.8, 0.4, [{ text: 'КОНТОРА', size: 0.24, color: '#1c1915', ls: 0.3 }], { bg: '#e8dcc0', worn: 0.3 })
  k.plane(0.7, 0.16, k.mat('#ffffff', { map: sign, rough: 0.6 }), X.off0 + 0.04, 2.7, (ODOOR.z0 + ODOOR.z1) / 2, { parent: g, ry: 90 })
  k.bake(g)
  // раскрытая книга (в руках у заведующего или на столе)
  const ledger = k.group()
  const cover = k.mat('#4a2a1e', { rough: 0.7 })
  const page = k.mat('#ffffff', { map: ledgerTex(), rough: 0.9 })
  for (const s of [-1, 1]) {
    k.box(0.26, 0.02, 0.34, cover, s * 0.135, 0, 0, { parent: ledger, rz: s * 6 })
    k.box(0.24, 0.006, 0.32, page, s * 0.13, 0.016, 0, { parent: ledger, rz: s * 6, cast: false })
  }
  return { ledger }
}

function storeRoom(k: Kit, M: Mats): THREE.Group {
  const g = k.group()
  const wall = tm(k, rep(plaster('#a89c86', { worn: 0.9, key: 'mus-store' }), 1 / 1.6), { rough: 1 })
  const floor = tm(k, rep(planks('#6a5a46', { n: 8, worn: 0.9, key: 'mus-storefloor' }), 0.5), { rough: 0.9 })
  room(k, { x0: X.off0, x1: X.off1, y0: YU, y1: YR, zb: ZB, wall, floor, ceil: k.mat('#8a7e6a', { rough: 1 }), right: [hole(-3.4, YU + 1.6, 1.0, 1.0)], base: M.oakD }, g)
  sashZ(k, X.off1 + T / 2, -2.9, YU + 1.6, 1.0, 1.0, M.frame, M.glass, g)
  // свалка: шкаф, трюмо, зачехлённые кресла, рамы
  const dust = k.mat('#d8d0bc', { rough: 1 })
  const old = k.mat('#5a4a3a', { rough: 0.8 })
  k.box(1.2, 2.2, 0.6, old, 30.6, YU, ZB + 0.4, { parent: g, rz: 2 })
  for (const [x, z, s] of [
    [28.4, -5.0, 1],
    [29.3, -4.6, 0.8],
    [28.6, -3.4, 1.1],
  ])
    soft(k, 0.8 * s, 1.0 * s, 0.75 * s, 0.18, dust, x, YU, z, g)
  for (let i = 0; i < 4; i++) k.box(0.9 - i * 0.1, 0.7 - i * 0.05, 0.05, k.mat('#8a6a3a', { rough: 0.6 }), 31.1, YU + 0.35, -4.5 + i * 0.12, { parent: g, rx: -14, ry: -90 })
  k.bake(g)
  // десять стульев «свалили в склад» (видны при store=chairs): кучей, вверх ножками
  const pile = k.group()
  const CM = chairMats(k)
  const P: [number, number, number, number, number][] = [
    [28.3, -1.4, 20, 0, 0],
    [28.9, -0.8, -30, 0, 0],
    [29.6, -1.6, 60, 0, 0],
    [30.3, -0.9, -10, 0, 0],
    [30.9, -1.8, 100, 0, 0],
    [28.6, -1.1, 200, 0.9, 180],
    [29.9, -1.2, 160, 0.9, 180],
    [31.0, -1.0, 175, 0.9, 180],
    [29.2, -2.6, 40, 0, 0],
    [30.4, -2.7, -50, 0, 0],
  ]
  chairSet(
    k,
    CM,
    P.map(([x, z, t, y, flip]) => ({ x, y: YU + y + (flip ? 0.9 : 0), z, turn: t, flip: !!flip })),
    pile,
  )
  pile.visible = false
  return pile
}

// ───────────── люди ─────────────

/** Место куклы: точка, поворот, поза; from — откуда она туда идёт; frame — кадр говорящего вместо расчётного. */
type Spot = { x: number; z: number; y?: number; turn: number; pose?: Pose; from?: P2; speed?: number; frame?: View3D }
const STAND: Pose = { legL: [0, 3, 0, 0], legR: [0, 3, 0, 0], sit: false, lean: 0, twist: 0, bow: 0, head: [0, 0, 0] }
const at = (x: number, z: number, turn: number, pose: Pose = {}, y = 0, more: Partial<Spot> = {}): Spot => ({ x, z, y, turn, pose, ...more })
const up = (x: number, z: number, turn: number, pose: Pose = {}, more: Partial<Spot> = {}): Spot => at(x, z, turn, pose, YU, more)
const SIT: Pose = { sit: true, seat: 0.47, legL: [88, 6, 86, 0], legR: [88, 6, 86, 0], armL: ARMS.lap, armR: ARMS.lap }
/** Кадры для разговора на ходу: лестница, обход кровати, хождение между стульями. */
const STAIR_FRAME: View3D = { at: [-12.4, 2.2, -5.3], w: 8.4, h: 5.0, pitch: 5 }
const BED_FRAME: View3D = { at: [16.2, 1.3, -3.2], w: 6.4, h: 3.6, pitch: 6 }
const WALK_FRAME: View3D = { at: [15.2, YU + 1.1, -2.8], w: 6.0, h: 3.4, pitch: 6 }
const CAB_FRAME: View3D = { at: [CAB.x + 0.4, 1.1, CAB.z - 1.8], w: 7.2, h: 4.0, yaw: -72, pitch: 6 }

/** Где Лиза. */
const LIZA_AT: Record<string, Spot> = {
  porch: at(X.out0 - 0.5, DOOR_IN.z0 - 0.55, -90, { armL: [36, -8, 70, -30], armR: ARMS.down, head: [0, 6, 0] }),
  sign: at(X.out0 - 1.1, -0.15, 90, { head: [0, -8, 0], armL: ARMS.front, armR: ARMS.front }),
  vest: at(-15.3, -0.9, 100, { head: [0, -14, 0] }, 0, { from: [X.vest0 + 0.8, (DOOR_IN.z0 + DOOR_IN.z1) / 2] }),
  up: at(-8.7, -4.5, 60, {}, 0, { from: [-14.4, -1.6], speed: 0.9 }),
  empire: up(-17.9, -0.3, 160, { head: [10, -14, 0] }, { from: [X.empA1 - 0.6, -1.2] }),
  armchair: up(-15.5, -3.0, 140, { head: [0, 16, 0], armL: ARMS.front, armR: ARMS.front }),
  plaque: up(X.empA1 - 0.62, PLAQUE.z, 90, { head: [0, -2, 0], armL: ARMS.back, armR: ARMS.back }),
  corridor: up(-6.6, -1.6, 0, {}, { from: [-7.0, (CDOOR.z0 + CDOOR.z1) / 2], speed: 0.8 }),
  window: up(-5.84, -0.8, 90, { bow: 34, head: [0, 34, 0], armL: [30, 10, 40, -10], armR: [30, 10, 40, -10] }),
  run: up(-6.9, -3.5, 180, {}, { speed: 1.9 }),
  red: up(17.4, -1.6, -150, { head: [-24, -6, 0] }, { from: [RED.x1 - 0.4, (RDOOR.z0 + RDOOR.z1) / 2], speed: 1.6 }),
  rotunda: up(ROT.x - 1.2, ROT.z - 1.2, -100, {}, { from: [ROT.x + 1.8, ROT.z - 0.4], speed: 1.8 }),
  gallery: at(13.2, -1.6, -90, {}, 0, { from: [19.4, -2.0], speed: 1.8 }),
  hall: at(8.6, -2.3, -100, {}, 0, { from: [X.hall1 - 0.4, (HDOOR.z0 + HDOOR.z1) / 2], speed: 1.1 }),
  modern: at(-0.6, -2.9, -110, { armL: ARMS.front, armR: ARMS.front }, 0, { from: [4.0, -2.2] }),
  arm: at(8.4, -2.5, 95, { armR: [24, -8, 62, -30] }, 0, { from: [-1.4, -2.3], speed: 0.6 }),
  bed: at(BED.x1 + 0.5, -3.4, -60, { head: [0, -6, 0], armL: ARMS.front, armR: ARMS.front }, 0, { frame: BED_FRAME }),
  pace: at(BED.x1 + 0.55, -3.3, 0, {}, 0, { frame: BED_FRAME }),
  bureau: at(BUREAU.x - 0.3, BUREAU.z + 0.95, 200, { armR: [60, -14, 30, -10], head: [-30, 0, 0] }),
  reddoor: up(18.0, -1.0, 100, { armL: ARMS.front, armR: ARMS.front }, { from: [RED.x1 - 0.5, -1.1] }),
  sit: up(LIZA_CH.x, LIZA_CH.z, LIZA_CH.turn, { ...SIT, head: [20, 4, 0] }),
  shy: up(LIZA_CH.x, LIZA_CH.z, LIZA_CH.turn, { ...SIT, bow: 10, head: [-40, 18, 0], armL: ARMS.lap, armR: [36, -10, 70, -30] }),
  alone: up(LIZA_CH.x, LIZA_CH.z, LIZA_CH.turn, { ...SIT, armR: [40, 6, 90, -20], head: [-36, -6, 0] }),
}

/** Где Остап. */
const OSTAP_AT: Record<string, Spot> = {
  below: at(-2.0, -7.0, 130, { armR: [40, -10, 60, -20] }, 0, { from: [-3.9, -5.2], speed: 0.5 }),
  modern: at(-2.0, -3.7, 70, { armR: [40, -10, 60, -20] }),
  arm: at(6.9, -2.1, 95, { armL: ARMS.back, armR: ARMS.back }, 0, { from: [-2.6, -2.0], speed: 0.6 }),
  bed: at(14.4, -1.0, 150, { armL: ARMS.crossed, armR: ARMS.crossedB }),
  bureau: at(23.4, -4.9, 110, { armL: ARMS.crossed, armR: ARMS.crossedB }),
  reddoor: up(RED.x1 - 0.35, RDOOR.z1 + 0.42, -90, { armL: ARMS.down, armR: ARMS.down }),
  window: up(RWIN.x + 0.45, ZB + 0.95, -120, { armL: ARMS.back, armR: ARMS.back }, { from: [18.6, -1.6] }),
  walk: up(16.0, -4.4, 0, {}, { frame: WALK_FRAME }),
  back: up(18.9, -1.0, -100, { armR: [50, -10, 50, -10] }, { from: [RED.x1 - 0.3, (RDOOR.z0 + RDOOR.z1) / 2] }),
  stairs: at(-17.4, -5.75, 90, {}, 0, { frame: STAIR_FRAME }),
  down: at(-8.6, -3.5, -70, { armR: [50, -10, 50, -20] }),
  office: at(29.15, -1.35, 180, { bow: 8, armR: [52, -6, 40, -10] }),
  porch: at(X.out0 - 1.6, DOOR_IN.z0 - 0.1, -60, { armR: ARMS.wave, head: [0, -10, 0] }),
  cab: at(CAB.x + 0.24, CAB.z + 0.72, 180, { ...SIT, seat: 1.12, armR: [40, 20, 70, -10] }, YS, { frame: CAB_FRAME }),
}

/** Где Ипполит Матвеевич. */
const IPP_AT: Record<string, Spot> = {
  below: at(-2.7, -6.6, 120, { armL: ARMS.back, armR: ARMS.down }, 0, { from: [-4.4, -4.7], speed: 0.48 }),
  modern: at(-3.0, -2.6, 120, { armL: ARMS.back }),
  arm: at(8.4, -1.9, 95, { armL: [26, 12, 56, 30] }, 0, { from: [-1.4, -1.7], speed: 0.6 }),
  bed: at(13.8, -0.5, 140),
  bureau: at(BUREAU.x - 0.9, BUREAU.z + 1.3, 160, { armL: ARMS.back }),
  reddoor: up(RED.x1 - 0.35, RDOOR.z0 - 0.42, -90, { armL: ARMS.down, armR: ARMS.down }),
  window: up(RWIN.x - 0.4, ZB + 0.95, 160, { armL: ARMS.back }, { from: [18.2, -2.2] }),
  count: up(RWIN.x - 0.3, ZB + 1.15, 180, { head: [0, 8, 0] }),
  walk: up(14.2, -1.2, 90, {}, { frame: WALK_FRAME }),
  sit: up(IPP_CH.x, IPP_CH.z, IPP_CH.turn, { ...SIT, bow: 6, head: [-6, 6, 0] }),
  hand: up(IPP_CH.x, IPP_CH.z, IPP_CH.turn, { ...SIT, bow: 16, armL: ARMS.lap, armR: [58, -16, 28, -20], head: [-4, 10, 0] }),
  kiss: up(IPP_CH.x + 0.3, IPP_CH.z - 0.1, IPP_CH.turn + 12, { bow: 38, head: [0, 22, 0], armL: [50, -16, 30, -10], armR: ARMS.back }),
  stairs: at(-18.3, -5.85, 90, {}, 0, { frame: STAIR_FRAME }),
  down: at(-9.4, -2.9, 110, { armL: ARMS.back }),
  porch: at(X.out0 - 0.9, DOOR_IN.z0 + 0.3, -70, { armL: ARMS.back }),
  cab: at(CAB.x - 0.24, CAB.z + 0.72, 180, { ...SIT, seat: 1.12 }, YS, { frame: CAB_FRAME }),
}

/** Экскурсия: руководитель с указкой и полукруг экскурсантов перед ним. */
const TOUR_AT: Record<string, { gid: P2; face: number; r: number }> = {
  '': { gid: [LOUIS.x - 0.3, LOUIS.z + 0.95], face: 0, r: 1.4 },
  porch: { gid: [X.out0 - 0.7, DOOR_IN.z0 - 1.1], face: -90, r: 1.3 },
  vest: { gid: [-16.6, -2.9], face: 0, r: 1.3 },
}

function people(k: Kit, P: { empire: Empire; office: Office; pile: THREE.Group; cab: Cab; views: Record<string, View3D> }): void {
  // ── главные герои ──
  const liza = doll(k, LIZA_CAP, LIZA_AT.vest.x, LIZA_AT.vest.z, { ...STAND })
  const ostap = doll(k, OSTAP_DANDY, OSTAP_AT.modern.x, OSTAP_AT.modern.z, { ...STAND })
  const ipp = doll(k, IPPOLIT_BALD_HAT, IPP_AT.modern.x, IPP_AT.modern.z, { ...STAND })
  ipp.hat(true, 'L')
  k.talker('liza', liza)
  k.talker('ostap', ostap)
  k.talker('ipp', ipp)
  for (const d of [liza, ostap, ipp]) d.root.visible = false
  // бородач у колонны: «упершись тягостным взглядом в малахитовую колонну»
  const bor = doll(k, BORODACH, COLUMN.x - 1.0, COLUMN.z + 0.85, { ...STAND, turn: 130, bow: 6, head: [0, -16, 0], armL: ARMS.back, armR: ARMS.back })
  k.talker('bor', bor)

  type St = { cur: string; seq: number }
  const S = new Map<Doll, St>()
  for (const d of [liza, ostap, ipp]) S.set(d, { cur: '?', seq: 0 })
  const roomOf = (sp: Spot) => {
    const y = sp.y ?? 0
    if (y > 2) {
      if (sp.x < X.empB1) return 'emp'
      if (sp.x < X.corr1) return 'corr'
      if (sp.x < X.gal1) return 'red'
      if (sp.x < X.alex1) return 'rot'
      return 'store'
    }
    if (y < -0.2 || sp.x < X.out0) return 'street'
    if (sp.x < X.vest1) return 'vest'
    if (sp.x < X.hall1) return 'hall'
    if (sp.x < X.gal1) return 'gal'
    if (sp.x < X.alex1) return 'alex'
    return 'off'
  }
  const curSpot = new Map<Doll, Spot | null>()

  /** Поставить куклу на место (в той же комнате — подойти; с from — пройти от from). */
  const go = (d: Doll, table: Record<string, Spot>, key: string | undefined) => {
    const st = S.get(d)!
    const k2 = key && table[key] ? key : ''
    if (k2 === st.cur) return
    const prev = st.cur && st.cur !== '?' ? table[st.cur] : null
    st.cur = k2
    const my = ++st.seq
    const sp = k2 ? table[k2] : null
    curSpot.set(d, sp)
    if (!sp) {
      d.root.visible = false
      return
    }
    d.root.visible = true
    const pose = { ...STAND, ...(sp.pose ?? {}) }
    const walkPose: Pose = { ...STAND, armL: ARMS.down, armR: ARMS.down }
    const arrive = () => {
      if (S.get(d)!.seq !== my) return
      void d.pose({ ...pose, turn: sp.turn }, 0.5)
    }
    const sameRoom = !!prev && roomOf(prev) === roomOf(sp) && !pose.sit && !prev.pose?.sit
    d.root.position.y = sp.y ?? 0
    if (sp.from && !(sameRoom && prev && Math.hypot(prev.x - sp.x, prev.z - sp.z) < 0.6)) {
      d.place(sp.from[0], sp.from[1], turnTo(sp.from[0], sp.from[1], sp.x, sp.z))
      d.set({ ...walkPose, ...(k2 === 'arm' ? { armR: pose.armR, armL: pose.armL } : {}) })
      void d.walkTo(sp.x, sp.z, sp.speed ?? 1.0).then(arrive)
    } else if (sameRoom) {
      void d.pose(walkPose, 0.3)
      void d.walkTo(sp.x, sp.z, sp.speed ?? 1.0).then(arrive)
    } else {
      d.place(sp.x, sp.z, sp.turn)
      d.set({ ...pose, turn: sp.turn })
    }
  }

  // ── экскурсия: руководитель с указкой, экскурсанты полукругом (кто-то смотрит по сторонам) ──
  const gid = doll(k, GID, TOUR_AT[''].gid[0], TOUR_AT[''].gid[1], { ...STAND, armR: [70, -20, 30, 0] })
  const pointer = k.group(0, 0, 0, { parent: gid.armR.c })
  rod(k, [0, -0.06, 0.02], [0, -0.06, 0.62], 0.006, k.mat('#2a2018', { rough: 0.6 }), pointer, 5)
  const tour = EKSKURS.map((look, i) => doll(k, look, 0, 0, { ...STAND, armL: i % 2 ? ARMS.back : ARMS.down, armR: i % 3 ? ARMS.down : ARMS.front }))
  tour.push(doll(k, EKSKURS[0], 0, 0, { ...STAND, armL: ARMS.back, armR: ARMS.back }))
  tour.push(doll(k, EKSKURS[1], 0, 0, { ...STAND }))
  let tourKey = '?'
  const placeTour = (key: string) => {
    if (key === tourKey) return
    tourKey = key
    const T0 = TOUR_AT[key] ?? TOUR_AT['']
    const [gx, gz] = T0.gid
    gid.place(gx, gz, T0.face)
    const n = tour.length
    tour.forEach((d, i) => {
      const a = (T0.face + (i / (n - 1) - 0.5) * 150) * D2R
      const r = T0.r + (i % 2) * 0.6
      const x = gx + Math.sin(a) * r
      const z = gz + Math.cos(a) * r
      d.place(x, z, turnTo(x, z, gx, gz))
    })
  }
  placeTour('')
  // невнимательные экскурсанты вертят головами; руководитель «обличает» — водит указкой
  k.anim((t) => {
    gid.v.armR0 = 70 + Math.sin(t * 1.3) * 18
    gid.v.armR1 = -20 + Math.sin(t * 0.7) * 14
    tour.forEach((d, i) => {
      if (i % 3 === 1) d.v.headY = Math.sin(t * 0.35 + i * 1.7) * 55
      else if (i % 3 === 2) d.v.headX = -6 + Math.sin(t * 0.5 + i) * 8
    })
  })

  // ── посетители, что «блуждали» по залу ──
  const loops: P2[][] = [
    [
      [1.0, -7.4],
      [2.4, -5.9],
      [0.6, -4.8],
      [-0.4, -6.4],
    ],
    [
      [4.6, -7.2],
      [8.4, -7.0],
      [8.6, -3.4],
      [4.8, -2.4],
    ],
  ]
  POSETITELI.forEach((look, i) => {
    const d = doll(k, look, loops[i][0][0], loops[i][0][1], { ...STAND, armL: i ? ARMS.back : ARMS.front, armR: i ? ARMS.back : ARMS.front })
    const loop = async (j: number): Promise<void> => {
      const [x, z] = loops[i][j % loops[i].length]
      await d.walkTo(x, z, 0.42)
      await d.pose({ turn: d.v.turn + 120 * (i ? -1 : 1) }, 1.2)
      await d.wait(2.4 + ((j * 1.7) % 2))
      return loop(j + 1)
    }
    void loop(1)
  })

  // ── заведующий в конторе ──
  const ZSIT: Pose = { ...SIT, turn: 0, bow: 14, head: [0, 22, 0], armL: [40, -10, 60, -20], armR: [40, -10, 60, -20] }
  const zav = doll(k, ZAV, 29.2, -3.5, ZSIT)
  const ledger = P.office.ledger
  ledger.position.set(29.2, 0.8, -2.65)
  k.root.add(ledger)

  // ── извозчик на козлах ──
  const izv = doll(k, IZVOZCHIK, 0, 0.3, { ...SIT, seat: 1.48, turn: 0, armL: [40, -6, 50, -10], armR: [40, -6, 50, -10], head: [0, 6, 0] }, { parent: P.cab.group })
  izv.life = 0.6

  // ── флаги ──
  let lizaLoop = 0
  let walkLoop = 0
  let counting = false
  let cabGo = false
  let cabT = 0
  let stairsOn = false
  let stairsT = 0
  let officeKey = '?'

  const pace = (d: Doll, pts: P2[], my: () => boolean, speed = 0.7) => {
    const loop = async (j: number): Promise<void> => {
      if (!my()) return
      const [x, z] = pts[j % pts.length]
      await d.walkTo(x, z, speed)
      if (!my()) return
      await d.wait(0.6)
      return loop(j + 1)
    }
    void loop(0)
  }

  const frameSpeakers = () => {
    const list: [string, Doll][] = [
      ['liza', liza],
      ['ostap', ostap],
      ['ipp', ipp],
    ]
    const visible = list.filter(([, d]) => d.root.visible && curSpot.get(d))
    for (const [id, d] of visible) {
      const sp = curSpot.get(d)!
      if (sp.frame) {
        P.views[id] = sp.frame
        continue
      }
      // собеседники рядом — в кадр (кадр сдвинут к говорящему)
      const near = visible.filter(([, o]) => {
        const os = curSpot.get(o)!
        return o !== d && Math.hypot(os.x - sp.x, os.z - sp.z) < 2.6 && Math.abs((os.y ?? 0) - (sp.y ?? 0)) < 0.5
      })
      let cx = sp.x
      let cz = sp.z
      let span = 0
      for (const [, o] of near) {
        const os = curSpot.get(o)!
        cx += (os.x - sp.x) * 0.3
        cz += (os.z - sp.z) * 0.3
        span = Math.max(span, Math.hypot(os.x - sp.x, os.z - sp.z))
      }
      const sit = sp.pose?.sit
      const w = Math.max(1.9, span * 1.3 + 1.3)
      const y = (sp.y ?? 0) + (sit ? 0.9 : 1.15)
      P.views[id] = { at: [cx, y, cz + 0.1], w, h: w * 0.78, yaw: 0, pitch: sit ? 8 : 4 }
    }
  }

  k.flagHooks.push((f: Flags) => {
    go(liza, LIZA_AT, f.liza)
    go(ostap, OSTAP_AT, f.ostap)
    go(ipp, IPP_AT, f.ipp)
    // Ипполит в музее — со шляпой в руке; на улице — в шляпе
    ipp.hat(!['porch', 'cab'].includes(f.ipp ?? ''), 'L')
    bor.root.visible = f.bor !== '0'
    placeTour(f.tour ?? '')
    // Лиза обмеривает шажками готическую кровать
    const myL = ++lizaLoop
    if (f.liza === 'pace')
      pace(
        liza,
        [
          [BED.x1 + 0.55, -3.3],
          [BED.x0 - 0.45, -3.3],
          [BED.x0 - 0.45, -5.6],
          [BED.x0 - 0.45, -3.3],
          [BED.x1 + 0.55, -3.3],
          [BED.x1 + 0.55, -5.6],
        ],
        () => myL === lizaLoop,
        0.45,
      )
    // концессионеры ходят между стульями
    const myW = ++walkLoop
    if (f.ostap === 'walk')
      pace(
        ostap,
        [
          [16.0, -4.4],
          [16.6, -1.4],
          [13.4, -1.7],
          [13.6, -3.9],
        ],
        () => myW === walkLoop,
        0.55,
      )
    if (f.ipp === 'walk')
      pace(
        ipp,
        [
          [14.2, -1.2],
          [13.6, -4.0],
          [16.2, -4.3],
          [16.4, -1.5],
        ],
        () => myW === walkLoop,
        0.5,
      )
    counting = f.ipp === 'count'
    // лестница: компаньоны спускаются
    const st = f.ostap === 'stairs' || f.ipp === 'stairs'
    if (st && !stairsOn) stairsT = 0
    stairsOn = st
    // пролётка
    const goCab = f.cab === 'go'
    if (goCab && !cabGo) cabT = 0
    if (!goCab) P.cab.group.position.z = CAB.z
    cabGo = goCab
    // контора: заведующий за столом / полез в книги
    const ok = f.office ?? ''
    if (ok !== officeKey) {
      officeKey = ok
      if (ok === 'books') {
        zav.place(30.95, -2.1, 90).set({ ...STAND, turn: 90, bow: 16, head: [0, 26, 0], armL: [56, -14, 50, -30], armR: [56, -14, 50, -30] })
        zav.armR.c.add(ledger)
        ledger.position.set(-0.1, -0.1, 0.12)
        ledger.rotation.set(-0.6, 0, 0)
      } else {
        zav.place(29.2, -3.5, 0).set({ ...ZSIT, head: [0, ok === 'talk' ? -4 : 22, 0], armR: ok === 'talk' ? [60, -20, 40, -10] : ZSIT.armR })
        k.root.add(ledger)
        ledger.rotation.set(0, 0, 0)
        ledger.position.set(29.2, 0.8, -2.65)
      }
    }
    // видения
    P.empire.bolshoi.visible = f.bolshoi === '1'
    P.empire.inkstand.visible = f.bolshoi !== '1'
    P.empire.mattress.visible = f.mattress === '1'
    P.pile.visible = f.store === 'chairs'
    // кадры говорящих — туда, где они сейчас
    frameSpeakers()
  })

  // лестница, подсчёт стульев, пролётка — покадрово
  k.anim((t, dt) => {
    if (stairsOn) {
      stairsT += dt
      const path = (d: Doll, delay: number, x0: number, dz: number) => {
        const s = Math.max(0, stairsT - delay)
        const end = STAIR.xb + 0.5
        const x = Math.min(end, x0 + s * 0.55)
        const moving = x < end
        d.root.position.set(x, stairY(x), -5.8 + dz)
        d.v.turn = 90
        const ph = s * 6.2
        d.v.legL0 = moving ? Math.sin(ph) * 18 : 0
        d.v.legR0 = moving ? -Math.sin(ph) * 18 : 0
        d.v.legL2 = moving ? Math.max(0, Math.sin(ph)) * 34 : 0
        d.v.legR2 = moving ? Math.max(0, -Math.sin(ph)) * 34 : 0
      }
      if (S.get(ostap)!.cur === 'stairs') path(ostap, 0, -17.4, 0.25)
      if (S.get(ipp)!.cur === 'stairs') path(ipp, 0.6, -18.3, -0.25)
    }
    if (counting) ipp.v.headY = Math.sin(t * 0.9) * 60
    if (cabGo) {
      cabT += dt
      const d = Math.min(5, cabT * 0.8)
      P.cab.group.position.z = CAB.z - d
      P.cab.horse.walk = cabT < 6.2 ? 1 : 0
      for (const w of P.cab.wheels) w.rotation.x = d / 0.45
      if (S.get(ostap)!.cur === 'cab') ostap.root.position.z = OSTAP_AT.cab.z - d
      if (S.get(ipp)!.cur === 'cab') ipp.root.position.z = IPP_AT.cab.z - d
    } else P.cab.horse.walk = 0
  })
}

// ───────────── свет ─────────────

const times: Record<string, TimePreset> = {
  day: {
    sky: ['#aebcc0', '#dcdcc8', '#f2e8cc'],
    sun: { dir: [-0.55, 0.62, -0.56], color: '#ffe6b8', power: 4.2 },
    hemi: { sky: '#f2e6cc', ground: '#6a5038', power: 1.2 },
    fog: { color: '#e6dcc4', density: 0.0032 },
    exposure: 1.22,
    sat: 0.46,
    clouds: { color: '#fffaf0', opacity: 0.35 },
    ink: '#22160c',
    paper: '#f2e2c0',
    vignette: 0.42,
  },
}

// ───────────── виды ─────────────

const views: Record<string, View3D> = {
  wide: { at: [5.8, 4.6, -1.0], w: 62, h: 18, pitch: 3 },
  // переулок и подъезд
  porch: { at: [X.out0 - 1.4, 2.0, -1.2], w: 7.6, h: 5.4, yaw: -74, pitch: 4 },
  sign: { at: [X.out0 - 0.75, 1.45, -0.3], w: 2.6, h: 2.2, yaw: -100, pitch: 2 },
  street: { at: [CURB + 0.2, 1.3, -3.6], w: 9.4, h: 5.4, yaw: -52, pitch: 5 },
  cab: { at: [CAB.x, 0.9, CAB.z - 0.6], w: 4.6, h: 3.0, yaw: -78, pitch: 7 },
  // вестибюль
  entry: { at: [X.vest0 + 1.6, 1.6, (DOOR_IN.z0 + DOOR_IN.z1) / 2], w: 4.6, h: 3.6, yaw: 48, pitch: 3 },
  vest: { at: [-12.6, 2.1, -2.4], w: 14.6, h: 4.6, pitch: 3 },
  column: { at: [COLUMN.x - 0.5, 1.6, COLUMN.z + 0.2], w: 3.2, h: 3.0, yaw: -14, pitch: 4 },
  foot: { at: [-10.6, 1.5, -2.6], w: 6.6, h: 3.6, pitch: 4 },
  stairs: { at: [-13.2, 2.4, -5.4], w: 12.2, h: 5.2, pitch: 6 },
  // ампир
  empire: { at: [EMP.xm, YU + 0.75, -1.4], w: 6.2, h: 2.4, pitch: 2 },
  cabinets: { at: [(CAB_X[0] + CAB_X[1]) / 2, YU + 1.05, -2.6], w: 4.1, h: 2.5, pitch: 4 },
  desk: { at: [DESK.x + 0.2, YU + 0.9, DESK.z + 0.1], w: 2.4, h: 1.5, pitch: 10 },
  armchair: { at: [ARMCH[1][0] - 0.55, YU + 0.75, ARMCH[1][1] + 0.6], w: 2.6, h: 1.7, yaw: -18, pitch: 8 },
  plaque: { at: [X.empA1 - 0.3, YU + 1.35, PLAQUE.z], w: 1.7, h: 1.25, yaw: -60, pitch: 2 },
  // коридор и зал
  corridor: { at: [(X.corr0 + X.corr1) / 2 + 0.35, YU + 1.0, -2.2], w: 3.0, h: 2.9, yaw: -16, pitch: 4 },
  below: { at: [-1.4, 2.4, -4.4], w: 9.2, h: 7.6, yaw: 28, pitch: 30 },
  hall: { at: [3.0, 3.6, -3.6], w: 16.6, h: 9.6, pitch: 4 },
  tour: { at: [LOUIS.x, 1.2, LOUIS.z + 1.0], w: 5.6, h: 3.2, pitch: 6 },
  modern: { at: [MODERN.x + 0.6, 1.3, MODERN.z + 1.2], w: 5.2, h: 3.2, pitch: 5 },
  // залы
  gallery: { at: [15.6, 1.8, -2.6], w: 9.0, h: 4.6, pitch: 4 },
  bed: { at: [(BED.x0 + BED.x1) / 2 - 0.5, 1.8, -3.4], w: 5.4, h: 4.1, yaw: -10, pitch: 5 },
  bureau: { at: [BUREAU.x - 0.6, 1.1, BUREAU.z + 1.3], w: 3.8, h: 2.6, yaw: -10, pitch: 6 },
  office: { at: [29.6, 1.3, -2.4], w: 4.4, h: 3.2, pitch: 6 },
  store: { at: [29.6, YU + 1.2, -2.0], w: 4.4, h: 3.0, pitch: 8 },
  rotunda: { at: [ROT.x, YU + 1.5, ROT.z + 0.4], w: 7.0, h: 4.0, pitch: 4 },
  // красная гостиная
  red: { at: [15.65, YU + 1.6, -2.6], w: 9.0, h: 4.2, pitch: 4 },
  reddoor: { at: [RED.x1 - 1.0, YU + 1.15, (RDOOR.z0 + RDOOR.z1) / 2], w: 3.4, h: 2.6, yaw: -32, pitch: 3 },
  chairs: { at: [15.4, YU + 0.62, ZB + 0.9], w: 3.2, h: 1.6, pitch: 8 },
  back: { at: [17.35, YU + 0.8, ZB + 0.5], w: 1.3, h: 1.0, yaw: 8, pitch: 4 },
  window: { at: [RWIN.x, YU + 1.4, ZB + 1.2], w: 3.6, h: 3.0, pitch: 4 },
  pair: { at: [(LIZA_CH.x + IPP_CH.x) / 2, YU + 0.85, (LIZA_CH.z + IPP_CH.z) / 2], w: 2.6, h: 1.9, yaw: -8, pitch: 8 },
  // говорящие (пересчитываются по флагам)
  liza: { at: [LIZA_AT.vest.x, 1.2, LIZA_AT.vest.z], w: 2.2, h: 1.8 },
  ostap: { at: [OSTAP_AT.modern.x, 1.2, OSTAP_AT.modern.z], w: 2.2, h: 1.8 },
  ipp: { at: [IPP_AT.modern.x, 1.2, IPP_AT.modern.z], w: 2.2, h: 1.8 },
  bor: { at: [COLUMN.x - 0.9, 1.35, COLUMN.z + 0.6], w: 2.0, h: 1.7, yaw: -20, pitch: 4 },
}

export const museum3d: Scene3D = {
  id: 'museum',
  title: 'Музей мебельного мастерства',
  fov: 30,
  shadow: { center: [5, 3.5, -3.5], size: 30 },
  cast: [LIZA_CAP, OSTAP_DANDY, IPPOLIT_BALD_HAT, BORODACH, GID, ...EKSKURS, ...POSETITELI, ZAV, IZVOZCHIK],
  beasts: [HORSE],
  defaultTime: 'day',
  times,
  build(k) {
    // ситец стульев Гамбса клонируется в chairMats — холст должен быть нарисован до клона
    ensureDrawn(chintz())
    const M = mats(k)
    shell(k, M)
    porch(k, M)
    streetBits(k, M)
    const cb = cab(k)
    vestibule(k, M)
    malachite(k, M)
    stairs(k, M)
    const emp = empireRooms(k, M)
    corridor(k, M)
    hall(k, M)
    redRoom(k, M)
    rotunda(k, M)
    gallery(k, M)
    alexRoom(k, M)
    const off = officeRoom(k, M)
    const pile = storeRoom(k, M)
    people(k, { empire: emp, office: off, pile, cab: cb, views })
    if (import.meta.env.DEV && new URLSearchParams(location.search).has('hotdbg'))
      for (const p of Object.values(museum3d.hotspots)) k.ball(0.04, k.glow('#ff2a10'), p[0], p[1], p[2], { cast: false })

    // заливающий свет спереди — как софиты над кукольным домиком; отсвет из окон
    const fill = (x: number, y: number, z: number, power: number, dist: number, color = '#fff1dc') => {
      const l = new THREE.PointLight(new THREE.Color(color), power, dist, 1.2)
      l.position.set(x, y, z)
      k.root.add(l)
    }
    fill(-13, 4.6, 7, 85, 30)
    fill(3, 5.5, 9, 90, 34)
    fill(17, 4.6, 7, 85, 30)
    fill(28, 4.4, 7, 55, 24)
    // «Солнце лежало на персиковой обивке кресел»: луч из окна ампирной комнаты на кресло в углу
    const [ax, az] = ARMCH[1]
    const sunSpot = new THREE.SpotLight('#ffe2a8', 14, 6, 0.42, 0.6, 1.2)
    sunSpot.position.set(EWIN.x - 0.15, YU + 1.75, ZE + 0.15)
    sunSpot.target.position.set(ax, YU + 0.45, az + 0.05)
    k.root.add(sunSpot, sunSpot.target)
    const beamTex = canvasTex('mus-beam', 64, 64, (ctx, w, h) => {
      const g = ctx.createLinearGradient(0, 0, w, 0)
      g.addColorStop(0, 'rgba(255,240,200,0)')
      g.addColorStop(0.5, 'rgba(255,240,200,1)')
      g.addColorStop(1, 'rgba(255,240,200,0)')
      ctx.fillStyle = g
      ctx.fillRect(0, 0, w, h)
    })
    const beam = new THREE.Mesh(new THREE.PlaneGeometry(0.75, 1.9), new THREE.MeshBasicMaterial({ map: beamTex, transparent: true, opacity: 0.16, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false }))
    beam.position.set((EWIN.x + ax) / 2 - 0.05, YU + 1.1, (ZE + az) / 2 + 0.05)
    beam.lookAt(ax, YU + 0.45, az)
    beam.rotateX(Math.PI / 2)
    k.root.add(beam)
    // солнечные пылинки в окне ампирной комнаты
    const motes = Array.from({ length: 14 }, (_, i) => {
      const s = k.puff('#fff6dc', 0.02, 0, 0, 0, 0.7)
      s.userData.seed = i * 1.618
      return s
    })
    k.anim((t) => {
      motes.forEach((s) => {
        const sd = s.userData.seed as number
        const q = (t * 0.035 + sd * 0.37) % 1
        s.position.set(EWIN.x + 0.3 + q * 0.8 + Math.sin(sd) * 0.2, YU + 1.6 - q * 1.2, ZE + 0.4 + q * 1.1)
        s.material.opacity = 0.7 * Math.sin(q * Math.PI)
      })
    })
  },
  views,
  hotspots: {
    column: [COLUMN.x, 2.2, COLUMN.z + COLUMN.r + 0.02],
    cabinets: [CAB_X[0], YU + 1.2, ZE + 0.6],
    desk: [DESK.x - 0.6, YU + DESK.h + 0.05, DESK.z],
    armchair: [ARMCH[1][0], YU + 0.9, ARMCH[1][1] + 0.1],
    plaque: [X.empA1 - 0.04, YU + PLAQUE.y, PLAQUE.z],
    lunette: [X.corr1 - 0.02, YU + 0.3, -0.8],
    bed: [(BED.x0 + BED.x1) / 2, 1.4, BED.z1 + 0.1],
    bureau: [BUREAU.x, 1.25, BUREAU.z + 0.3],
    chairs: [15.0, YU + 0.75, ZB + 0.45],
    back: [17.05, YU + 0.85, ZB + 0.3],
  },
}
