// Воспоминание: гостиная в старгородском особняке Воробьянинова.
// «Симметрично расставленная ореховая мебель с гнутыми ножками, начищенный восковой пол,
// старинный коричневый рояль и овальные чёрные рамочки с дагерротипами сановных родственников на стенах».
// Диван, дюжина стульев и круглый столик о шести ножках. Тот самый стул — между терракотовой лампой и камином.

import { C, Pen, g } from '../../../../src/art/kit'
import type { SceneDef } from '../../../../src/engine/types'
import { chintzDef, diamond, gambsChair, sparkle } from '../props'

const W = 1600
const H = 1000
const FLOOR = 690
const pen = new Pen(1917)

const css = `
.sc-memory .who{display:none}
.sc-memory[data-f-chair] .who{display:inline}
.sc-memory .dim{opacity:0;transition:opacity 1.4s}
.sc-memory[data-f-chair] .dim{opacity:.62}
.sc-memory .ray{animation:mm-ray 9s ease-in-out infinite alternate}
@keyframes mm-ray{from{opacity:.1}to{opacity:.22}}
.sc-memory .gem{transform-box:fill-box;transform-origin:50% 50%;animation:mm-gem 2.4s ease-in-out infinite}
.sc-memory .gem.b{animation-delay:-.8s}
.sc-memory .gem.c{animation-delay:-1.6s}
@keyframes mm-gem{0%,100%{transform:scale(.7);opacity:.5}50%{transform:scale(1.15);opacity:1}}
.sc-memory .halo{animation:mm-halo 3s ease-in-out infinite}
@keyframes mm-halo{0%,100%{opacity:.35}50%{opacity:.7}}
.sc-memory .mote{animation:mm-mote 14s linear infinite}
.sc-memory .mote:nth-child(2n){animation-duration:19s;animation-delay:-6s}
.sc-memory .mote:nth-child(3n){animation-duration:11s;animation-delay:-3s}
@keyframes mm-mote{from{transform:translate(0,0);opacity:0}15%{opacity:.8}85%{opacity:.8}to{transform:translate(60px,160px);opacity:0}}
`

const chair = (x: number, y: number, s: number, flip = false) =>
  gambsChair(pen, { chintz: 'mem-chintz', transform: `translate(${x - 150 * s * (flip ? -1 : 1)} ${y - 452 * s}) scale(${flip ? -s : s} ${s})` })

function walls(): string {
  const damask: string[] = []
  for (let x = 40; x < W; x += 92) {
    for (let y = 60; y < FLOOR - 120; y += 104) {
      const ox = (Math.round(y / 104) % 2) * 46
      damask.push(pen.blob(x + ox, y, 9, 15, { fill: '#8c6d43', j: 1, op: 0.55 }))
      damask.push(pen.blob(x + ox, y + 30, 4, 4, { fill: '#8c6d43', j: 0.6, op: 0.55 }))
    }
  }
  const drape = (x: number, f: number) =>
    g([
      pen.rect(x - 74, 96, 148, 474, { fill: '#f4e7c1' }),
      pen.line([[x, 96], [x, 570]], { stroke: '#b89461', sw: 7 }),
      pen.line([[x - 74, 300], [x + 74, 300]], { stroke: '#b89461', sw: 7 }),
      pen.poly([[x - 100 * f, 70], [x + 40 * f, 70], [x - 20 * f, 330], [x - 74 * f, 470], [x - 104 * f, 620]], { fill: '#6e2f22', j: 3 }),
      pen.poly([[x + 100 * f, 70], [x + 60 * f, 70], [x + 80 * f, 300], [x + 104 * f, 620]], { fill: '#59251b', j: 3 }),
      pen.rect(x - 116, 56, 232, 26, { fill: '#b98a3a' }),
      pen.blob(x - 60 * f, 470, 12, 9, { fill: '#b98a3a', j: 1 }),
    ])
  // овальные чёрные рамочки с дагерротипами сановных родственников
  const relative = (x: number, y: number, kind: number) =>
    g([
      pen.blob(x, y, 40, 52, { fill: '#17120f', j: 1.4 }),
      pen.blob(x, y, 31, 43, { fill: '#cbb489', j: 1 }),
      pen.blob(x, y - 10, 12, 14, { fill: '#8c6d43', j: 0.8 }),
      pen.poly([[x - 22, y + 34], [x + 22, y + 34], [x + 16, y + 10], [x, y + 3], [x - 16, y + 10]], { fill: '#5a4329', j: 1 }),
      kind % 2
        ? pen.poly([[x - 12, y - 4], [x + 12, y - 4], [x + 15, y + 8], [x, y + 3], [x - 15, y + 8]], { fill: '#e9dcc0', j: 0.6 }) // бакенбарды
        : pen.poly([[x - 22, y + 12], [x - 12, y + 9], [x - 12, y + 16], [x - 24, y + 18]], { fill: '#b98a3a', j: 0.5 }) + // эполет
          pen.poly([[x + 22, y + 12], [x + 12, y + 9], [x + 12, y + 16], [x + 24, y + 18]], { fill: '#b98a3a', j: 0.5 }),
      kind % 3 === 0 ? `<circle cx="${x}" cy="${y + 20}" r="4" fill="#b98a3a"/>` : '',
    ])
  return g([
    pen.rect(-10, -10, W + 20, FLOOR + 10, { fill: '#b3915c', j: 0 }),
    damask.join(''),
    pen.rect(-10, FLOOR - 100, W + 20, 102, { fill: '#7d5a34', j: 1.5 }),
    pen.rect(-10, FLOOR - 108, W + 20, 12, { fill: '#5f4326', j: 1.2 }),
    ...[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => pen.rect(40 + i * 180, FLOOR - 84, 132, 64, { fill: 'none', stroke: '#5f4326', sw: 2.4 })),
    drape(250, 1),
    drape(1350, -1),
    relative(500, 250, 0),
    relative(606, 216, 1),
    relative(1000, 216, 2),
    relative(1106, 250, 3),
    relative(700, 276, 5),
    relative(906, 276, 4),
  ])
}

function floor(): string {
  const lines: string[] = []
  for (let i = 0; i < 8; i++) {
    const y = FLOOR + 12 + i * i * 4.2 + i * 8
    lines.push(pen.line([[-10, y], [W + 10, y]], { stroke: '#a3743a', sw: 2, j: 1 }))
  }
  for (let x = -200; x < W + 200; x += 120) lines.push(pen.line([[800 + (x - 800) * 0.72, FLOOR], [x, H]], { stroke: '#a3743a', sw: 1.6, j: 0.6, op: 0.7 }))
  return g([
    pen.rect(-10, FLOOR, W + 20, H - FLOOR + 10, { fill: '#c9984f', j: 0 }),
    lines.join(''),
    // воск блестит
    `<polygon points="180,${FLOOR} 330,${FLOOR} 420,${H} 100,${H}" fill="#fff3c9" opacity=".3"/>`,
    `<polygon points="1280,${FLOOR} 1430,${FLOOR} 1520,${H} 1200,${H}" fill="#fff3c9" opacity=".3"/>`,
    `<polygon points="720,${FLOOR} 880,${FLOOR} 960,${H} 640,${H}" fill="#fff3c9" opacity=".16"/>`,
  ])
}

/** Старинный коричневый рояль. */
function piano(): string {
  return g([
    pen.poly([[70, 546], [470, 546], [476, 596], [70, 606]], { fill: '#4a2c18', j: 2 }),
    pen.poly([[70, 546], [310, 546], [452, 396], [120, 420]], { fill: '#5b3820', j: 2 }),
    pen.poly([[120, 420], [452, 396], [448, 408], [124, 432]], { fill: '#7a4f2e', j: 1.2 }),
    pen.line([[330, 546], [398, 452]], { stroke: '#2e1b0f', sw: 5 }),
    pen.rect(70, 596, 406, 18, { fill: '#2e1b0f', j: 1.4 }),
    // клавиши
    pen.rect(380, 566, 96, 16, { fill: '#f1e6c8', j: 0.8 }),
    ...[392, 404, 422, 434, 446, 462].map((x) => pen.rect(x, 566, 6, 10, { fill: C.ink, j: 0.3 })),
    // ножки
    ...[100, 300, 440].map((x) => pen.poly([[x, 612], [x + 22, 612], [x + 16, 760], [x + 4, 760]], { fill: '#3b2313', j: 1.2 })),
    ...[100, 300, 440].map((x) => pen.blob(x + 10, 764, 11, 7, { fill: '#b98a3a', j: 0.6 })),
    // пюпитр с нотами
    pen.poly([[350, 500], [430, 492], [436, 544], [354, 548]], { fill: '#f1e6c8', j: 1 }),
    ...[512, 524, 536].map((y) => pen.line([[360, y], [426, y - 6]], { stroke: C.ink2, sw: 1.4, j: 0.4 })),
  ])
}

function sofa(): string {
  const x = 660
  const fab = 'url(#mem-chintz)'
  return g([
    pen.poly([[x - 6, 640], [x - 14, 520], [x + 60, 478], [x + 140, 462], [x + 220, 478], [x + 294, 520], [x + 286, 640]], { fill: C.walnut, j: 2 }),
    pen.poly([[x + 16, 630], [x + 10, 528], [x + 70, 496], [x + 140, 484], [x + 210, 496], [x + 270, 528], [x + 264, 630]], { fill: fab, j: 1.6 }),
    pen.blob(x + 140, 468, 28, 12, { fill: C.walnutL, j: 1 }),
    // подлокотники
    pen.poly([[x - 26, 592], [x + 14, 584], [x + 18, 690], [x - 22, 690]], { fill: C.walnut, j: 1.6 }),
    pen.poly([[x + 266, 584], [x + 306, 592], [x + 302, 690], [x + 262, 690]], { fill: C.walnut, j: 1.6 }),
    pen.blob(x - 6, 588, 24, 14, { fill: C.walnutL, j: 1 }),
    pen.blob(x + 286, 588, 24, 14, { fill: C.walnutL, j: 1 }),
    pen.poly([[x + 6, 630], [x + 274, 630], [x + 288, 676], [x - 8, 676]], { fill: fab, j: 1.6 }),
    pen.rect(x - 16, 672, 312, 28, { fill: C.walnut, j: 1.6 }),
    // гнутые ножки
    ...[x - 8, x + 96, x + 184, x + 272].map((lx) => pen.poly([[lx, 698], [lx + 22, 698], [lx + 14, 740], [lx + 20, 772], [lx + 4, 772], [lx + 2, 740]], { fill: C.walnutD, j: 1 })),
  ])
}

/** Круглый столик о шести ножках. */
function table(): string {
  const cx = 800
  const legs = [-104, -64, -22, 22, 64, 104].map((dx, i) =>
    `<path d="M${cx + dx * 0.55},742 q${dx * 0.3},40 ${dx * 0.45},82 q${dx > 0 ? 10 : -10},10 ${dx > 0 ? 16 : -16},10" fill="none" stroke="${i % 2 ? C.walnutD : C.walnut}" stroke-width="9" stroke-linecap="round"/>`,
  )
  return g([
    legs.join(''),
    pen.blob(cx, 742, 122, 26, { fill: C.walnut, j: 1.4 }),
    pen.blob(cx, 736, 122, 24, { fill: C.walnutL, j: 1.4 }),
    pen.blob(cx - 30, 730, 46, 8, { fill: '#c99c66', j: 1, op: 0.7 }),
    // вазочка
    pen.poly([[cx - 12, 734], [cx + 12, 734], [cx + 18, 700], [cx - 18, 700]], { fill: '#e9dcc0', j: 0.8 }),
    pen.blob(cx - 8, 690, 9, 9, { fill: C.red, j: 0.8 }),
    pen.blob(cx + 9, 684, 8, 8, { fill: '#e2705a', j: 0.8 }),
    pen.blob(cx + 2, 696, 6, 6, { fill: '#4d7a52', j: 0.6 }),
  ])
}

/** Камин и терракотовая лампа. */
function hearth(): string {
  return g([
    // камин
    pen.rect(1404, 530, 180, 262, { fill: '#e6dcc0', j: 1.6 }),
    pen.rect(1388, 514, 212, 26, { fill: '#f1e6c8', j: 1.4 }),
    pen.rect(1436, 600, 116, 192, { fill: '#2b1c14', j: 1.4 }),
    pen.poly([[1436, 600], [1552, 600], [1540, 580], [1448, 580]], { fill: '#cbb489', j: 1 }),
    pen.rect(1452, 740, 84, 12, { fill: '#17120f', j: 1 }),
    ...[1462, 1486, 1510].map((x) => pen.line([[x, 742], [x + 2, 700]], { stroke: '#17120f', sw: 5 })),
    // часы на каминной полке
    pen.poly([[1470, 514], [1530, 514], [1522, 452], [1500, 436], [1478, 452]], { fill: '#b98a3a', j: 1 }),
    pen.blob(1500, 478, 18, 18, { fill: '#f7f1dc', j: 0.6 }),
    pen.line([[1500, 478], [1500, 466]], { stroke: C.ink, sw: 2.4, j: 0 }),
    pen.line([[1500, 478], [1508, 482]], { stroke: C.ink, sw: 2.4, j: 0 }),
    // зеркало над камином
    pen.rect(1424, 250, 140, 170, { fill: '#b98a3a', j: 1.4 }),
    pen.rect(1436, 262, 116, 146, { fill: '#d9e3da', j: 1 }),
    pen.poly([[1444, 270], [1474, 270], [1448, 400], [1440, 400]], { fill: '#f1f8f5', op: 0.6, j: 1 }),
    // терракотовая лампа на высокой подставке
    pen.poly([[1178, 792], [1232, 792], [1220, 772], [1190, 772]], { fill: C.walnutD, j: 1 }),
    pen.rect(1198, 640, 14, 134, { fill: C.walnut, j: 1 }),
    pen.blob(1205, 640, 30, 9, { fill: C.walnutL, j: 0.8 }),
    pen.poly([[1184, 632], [1226, 632], [1238, 590], [1222, 556], [1188, 556], [1172, 590]], { fill: '#c0643c', j: 1.4 }),
    pen.poly([[1184, 632], [1226, 632], [1238, 590], [1172, 590]], { fill: '#a9522f', j: 1.2 }),
    pen.rect(1198, 532, 14, 26, { fill: '#b98a3a', j: 0.8 }),
    pen.poly([[1150, 532], [1260, 532], [1238, 462], [1172, 462]], { fill: '#e9c9a0', j: 1.4 }),
    pen.poly([[1150, 532], [1260, 532], [1238, 462], [1172, 462]], { fill: 'url(#hatch-fine)', op: 0.1, j: 1.4 }),
    ...[1156, 1172, 1188, 1204, 1220, 1236, 1252].map((x) => pen.line([[x, 532], [x, 546]], { stroke: '#c0643c', sw: 3, j: 0.3 })),
  ])
}

function chandelier(): string {
  const arms: string[] = []
  for (const dx of [-150, -76, 76, 150]) {
    arms.push(`<path d="M800,150 q${dx * 0.5},70 ${dx},20" fill="none" stroke="#b98a3a" stroke-width="7" stroke-linecap="round"/>`)
    arms.push(pen.rect(800 + dx - 6, 138, 12, 34, { fill: '#f7f1dc', j: 0.6 }))
    arms.push(pen.blob(800 + dx, 130, 6, 10, { fill: '#ffd98a', j: 0.6 }))
  }
  return g([
    pen.line([[800, -10], [800, 120]], { stroke: '#b98a3a', sw: 6 }),
    arms.join(''),
    pen.blob(800, 150, 26, 34, { fill: '#b98a3a', j: 1 }),
    ...[-36, -18, 0, 18, 36].map((dx) => pen.poly([[800 + dx, 186], [806 + dx, 204], [800 + dx, 220], [794 + dx, 204]], { fill: '#f1f8f5', j: 0.5, op: 0.9 })),
  ])
}

/** Тот самый стул: между терракотовой лампой и камином. */
function theChair(): string {
  const cx = 1318
  const base = 806
  const s = 0.5
  return g([
    g(
      [
        `<circle class="halo" cx="${cx}" cy="${base - 120}" r="170" fill="url(#mem-halo)"/>`,
      ],
      'class="who"',
    ),
    chair(cx, base, s),
    g(
      [
        diamond(cx - 26, base - 106, 1.5, 'class="gem"'),
        diamond(cx + 22, base - 112, 1.2, 'class="gem b"'),
        diamond(cx - 2, base - 96, 1, 'class="gem c"'),
        sparkle(cx + 50, base - 150, 16, '#fffbe6', 'class="gem b"'),
        sparkle(cx - 60, base - 140, 12, '#fffbe6', 'class="gem c"'),
        sparkle(cx + 6, base - 190, 10, '#fffbe6', 'class="gem"'),
      ],
      'class="who"',
    ),
  ])
}

const motes: string[] = []
{
  const sp = new Pen(9)
  for (let i = 0; i < 26; i++) {
    motes.push(`<circle class="mote" cx="${sp.range(120, 1500).toFixed(0)}" cy="${sp.range(120, 620).toFixed(0)}" r="${sp.range(1.6, 3.4).toFixed(1)}" fill="#fff3c9"/>`)
  }
}

const svg = [
  `<defs>${chintzDef('mem-chintz')}` +
    `<radialGradient id="mem-vig" cx="50%" cy="48%" r="72%"><stop offset=".55" stop-color="#3a2410" stop-opacity="0"/><stop offset="1" stop-color="#2a1708" stop-opacity=".9"/></radialGradient>` +
    `<radialGradient id="mem-halo"><stop offset="0" stop-color="#fff3c9" stop-opacity=".95"/><stop offset=".5" stop-color="#ffe9a8" stop-opacity=".35"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></radialGradient></defs>`,
  `<style>${css}</style>`,
  walls(),
  floor(),
  chandelier(),
  piano(),
  // дюжина стульев: четыре у стены, два у столика, четыре на переднем плане, один у рояля и тот самый
  chair(498, 772, 0.4),
  chair(596, 772, 0.4),
  chair(1004, 772, 0.4),
  chair(1102, 772, 0.4),
  sofa(),
  hearth(),
  chair(398, 812, 0.44),
  chair(642, 822, 0.45),
  chair(958, 822, 0.45, true),
  table(),
  // свет из окон и пылинки
  `<polygon class="ray" points="176,96 324,96 760,${H} 420,${H}" fill="#fff3c9" opacity=".16"/>`,
  `<polygon class="ray" points="1276,96 1424,96 1180,${H} 840,${H}" fill="#fff3c9" opacity=".16"/>`,
  g(motes),
  chair(150, 960, 0.56),
  chair(470, 986, 0.56),
  chair(1090, 986, 0.56, true),
  chair(1470, 968, 0.56, true),
  // всё, кроме того самого стула, уходит в тень
  `<rect class="dim" width="${W}" height="${H}" fill="#2a1708"/>`,
  theChair(),
  // сепия и виньетка старой фотографии
  `<rect width="${W}" height="${H}" fill="#a97a3e" opacity=".2" style="mix-blend-mode:multiply"/>`,
  `<rect width="${W}" height="${H}" fill="url(#mem-vig)"/>`,
].join('')

export const memory: SceneDef = {
  id: 'memory',
  title: 'Старгород. Гостиная в особняке',
  size: [W, H],
  svg,
  views: {
    wide: [0, 0, W, H],
    chair: [1040, 380, 560, 520],
    piano: [20, 300, 620, 560],
  },
  hotspots: {},
}
