// Улица имени товарища Губернского — вид с крыльца Ипполита Матвеевича.
// Слева «Нимфа» с её вратами, правее — заведение Безенчука, цирульня, гостиница и пустырь с телёнком.
// Длинная панорама 2800×1000: камера ходит вдоль неё.

import { man } from '../../../../src/art/figure'
import { C, Pen, g, text, type Pt } from '../../../../src/art/kit'
import { bezEyes, bezenchuk, ippolit } from '../people'
import type { SceneDef } from '../../../../src/engine/types'

const W = 2800
const H = 1000
const G = 720 // линия земли у стен
const pen = new Pen(1927)

const css = `
.sc-street{--sky:#f1e0b2;--glow:#fbf0cf;--far:#cdbb8e;--shade:#1c1915;--shade-o:0;--puddle:#d9d2b4;--lit:0;--sun:1;--moon:0;--stars:0}
.sc-street[data-time="evening"]{--sky:#b7cfd0;--glow:#f0d3bb;--far:#8ea5a3;--shade:#45627e;--shade-o:.4;--puddle:#b7cfd0;--lit:.55;--sun:0}
.sc-street[data-time="dusk"]{--sky:#284552;--glow:#dc6c3c;--far:#1b313b;--shade:#172a44;--shade-o:.76;--puddle:#b9603a;--lit:1;--sun:0;--stars:.4}
.sc-street[data-time="moon"]{--sky:#113039;--glow:#1f5450;--far:#0c2229;--shade:#0b2f3a;--shade-o:.8;--puddle:#9fd3b6;--lit:1;--sun:0;--moon:1;--stars:1}
.sc-street[data-time="night"]{--sky:#0b151b;--glow:#111f27;--far:#070f13;--shade:#08131c;--shade-o:.84;--puddle:#39505a;--lit:.85;--sun:0;--stars:.7}
.sc-street[data-time="night"] .early,.sc-street[data-time="moon"] .early{display:none}
.sc-street .sky{fill:var(--sky);transition:fill 1.2s}
.sc-street .far{fill:var(--far);stroke:var(--far);transition:fill 1.2s,stroke 1.2s}
.sc-street .shade{fill:var(--shade);opacity:var(--shade-o);mix-blend-mode:multiply;transition:opacity 1.2s,fill 1.2s}
.sc-street .puddle{fill:var(--puddle);transition:fill 1.2s}
.sc-street .lit{opacity:var(--lit);transition:opacity 1.2s}
.sc-street .sun{opacity:var(--sun)}
.sc-street .moon{opacity:var(--moon);transition:opacity 1.2s}
.sc-street .stars{opacity:var(--stars)}
.sc-street .ice{opacity:0}
.sc-street[data-time="night"] .ice{opacity:.7}
.sc-street .cloud{animation:st-drift 70s ease-in-out infinite alternate}
.sc-street .cloud.c2{animation-duration:95s;animation-direction:alternate-reverse}
@keyframes st-drift{from{transform:translateX(-40px)}to{transform:translateX(60px)}}
.sc-street .smoke i,.sc-street .smoke circle{animation:st-smoke 6s linear infinite}
.sc-street .smoke circle:nth-child(2){animation-delay:-2s}
.sc-street .smoke circle:nth-child(3){animation-delay:-4s}
@keyframes st-smoke{from{transform:translate(0,0) scale(.6);opacity:.55}to{transform:translate(46px,-120px) scale(1.7);opacity:0}}
.sc-street .calf-head{transform-box:fill-box;transform-origin:90% 30%;animation:st-lick 1.5s ease-in-out infinite}
@keyframes st-lick{0%,100%{transform:rotate(0)}50%{transform:rotate(-7deg)}}
.sc-street .eyes{animation:st-eyes 2.6s ease-in-out infinite}
@keyframes st-eyes{0%,100%{opacity:.75}50%{opacity:1}}
.sc-street .who{display:none}
.sc-street[data-f-bez="door"] .bez-door,.sc-street[data-f-bez="follow"] .bez-follow,.sc-street[data-f-bez="gate"] .bez-gate,
.sc-street[data-f-bez="moon"] .bez-moon,.sc-street[data-f-bez="away"] .bez-moon,.sc-street[data-f-bez="walk"] .bez-walk,
.sc-street[data-f-nym="line"] .nym-line,.sc-street[data-f-nym="line"] .bez-gate,
.sc-street[data-f-nym="gate"] .nym-gate,.sc-street[data-f-nym="squat"] .nym-squat,.sc-street[data-f-fire="1"] .fire{display:inline}
.sc-street .nym-top{transform-box:fill-box;transform-origin:50% 100%}
.sc-street.fx-bow .nym-top{animation:st-bow 1.5s ease-in-out 2}
.sc-street.fx-bow .nym-gate .n2 .nym-top{animation-delay:.06s}
.sc-street.fx-bow .nym-gate .n3 .nym-top{animation-delay:.12s}
@keyframes st-bow{0%,100%{transform:rotate(0)}35%,65%{transform:rotate(24deg)}}
.sc-street .swing{transform-box:fill-box;transform-origin:50% 0}
.sc-street[data-time="night"] .swing{animation:st-swing 1.1s ease-in-out infinite alternate}
@keyframes st-swing{from{transform:rotate(-3.5deg)}to{transform:rotate(4deg)}}
.sc-street .fire{animation:st-fire 11s linear both}
@keyframes st-fire{from{transform:translateX(-400px)}to{transform:translateX(2500px)}}
.sc-street[data-f-bez="away"] .bez-moon{animation:st-away 5s ease-in both}
@keyframes st-away{0%{transform:translate(0,0)}20%{transform:translate(50px,-6px) rotate(4deg)}40%{transform:translate(120px,-10px) rotate(-5deg)}60%{transform:translate(200px,-16px) rotate(5deg);opacity:1}100%{transform:translate(420px,-30px) rotate(-3deg);opacity:0}}
.sc-street .bez-moon{transform-box:fill-box;transform-origin:50% 100%}
.sc-street .hoof{animation:st-hoof .5s ease-in-out infinite alternate}
@keyframes st-hoof{from{transform:translateY(0)}to{transform:translateY(-7px)}}
`

// ───────────── мелочи ─────────────

/** Гроб стоймя. */
function coffin(cx: number, cy: number, h: number, fill: string, o: { rot?: number; trim?: string; tassels?: boolean } = {}): string {
  const k = h / 120
  const shape: Pt[] = [
    [-13, -60],
    [13, -60],
    [24, -30],
    [12, 60],
    [-12, 60],
    [-24, -30],
  ]
  const at = (s: number): Pt[] => shape.map(([x, y]) => [cx + x * k * s, cy + y * k * s])
  const parts = [pen.poly(at(1), { fill, j: 1 })]
  if (o.trim) {
    parts.push(pen.poly(at(0.7), { fill: 'none', stroke: o.trim, sw: 1.6, j: 0.6 }))
    parts.push(
      pen.poly(
        [
          [cx, cy - 34 * k],
          [cx + 5 * k, cy - 26 * k],
          [cx, cy - 18 * k],
          [cx - 5 * k, cy - 26 * k],
        ],
        { fill: o.trim, j: 0.4 },
      ),
    )
  }
  if (o.tassels) {
    for (const sx of [-1, 1]) {
      parts.push(pen.line([[cx + sx * 24 * k, cy - 30 * k], [cx + sx * 27 * k, cy - 12 * k]], { stroke: o.trim ?? C.ink, sw: 1.6 }))
      parts.push(pen.blob(cx + sx * 27 * k, cy - 8 * k, 3.4 * k, 6 * k, { fill: o.trim ?? C.ink, j: 0.4 }))
    }
  }
  return g(parts, o.rot ? `transform="rotate(${o.rot} ${cx} ${cy})"` : '')
}

function cloud(x: number, y: number, s: number, cls: string): string {
  return g(
    [
      pen.blob(x, y, 70 * s, 26 * s, { fill: C.paper, j: 3 }),
      pen.blob(x - 46 * s, y + 10 * s, 46 * s, 18 * s, { fill: C.paper, j: 3 }),
      pen.blob(x + 54 * s, y + 12 * s, 54 * s, 17 * s, { fill: C.paper, j: 3 }),
    ],
    `class="cloud ${cls}" opacity=".72"`,
  )
}

/** Голое весеннее дерево. */
function tree(x: number, y: number, h: number, stroke = C.ink2): string {
  const b = (pts: Pt[], sw: number) => pen.line(pts, { stroke, sw, j: 2 })
  return g([
    b([[x, y], [x - 4, y - h * 0.45], [x + 6, y - h]], 9),
    b([[x - 3, y - h * 0.4], [x - 44, y - h * 0.72], [x - 58, y - h * 0.95]], 5),
    b([[x + 2, y - h * 0.55], [x + 40, y - h * 0.8], [x + 62, y - h * 0.86]], 5),
    b([[x - 30, y - h * 0.62], [x - 62, y - h * 0.66]], 3),
    b([[x + 28, y - h * 0.72], [x + 34, y - h * 1.02]], 3),
    b([[x + 4, y - h * 0.8], [x - 18, y - h * 1.08]], 3),
    b([[x - 46, y - h * 0.76], [x - 30, y - h * 1.0]], 2.5),
  ])
}

// ───────────── небо и дали ─────────────

function sky(): string {
  const stars: string[] = []
  const sp = new Pen(77)
  for (let i = 0; i < 70; i++) {
    stars.push(`<circle cx="${sp.range(0, W).toFixed(0)}" cy="${sp.range(10, 420).toFixed(0)}" r="${sp.range(1.2, 3).toFixed(1)}" fill="#e6f3e0"/>`)
  }
  const far: string[] = [
    // дальние крыши
    pen.poly(
      [
        [0, 660], [0, 560], [70, 520], [150, 560], [150, 590], [640, 590], [690, 540], [760, 590], [1470, 640], [1580, 640],
        [1600, 548], [1680, 520], [1760, 548], [1960, 560], [2430, 580], [2470, 600], [2800, 612], [2800, 740], [0, 740],
      ],
      { cls: 'far', fill: '', j: 3, attr: 'stroke-width="0"' },
    ),
    // колокольня вдали (над забором между «Нимфой» и Безенчуком)
    pen.rect(806, 420, 50, 240, { cls: 'far', fill: '', attr: 'stroke-width="0"' }),
    pen.poly([[798, 424], [864, 424], [831, 318]], { cls: 'far', fill: '', attr: 'stroke-width="0"' }),
    pen.blob(831, 306, 11, 14, { cls: 'far', fill: '', attr: 'stroke-width="0"' }),
    pen.line([[831, 294], [831, 268]], { cls: 'far', sw: 3 }),
    pen.line([[823, 278], [839, 278]], { cls: 'far', sw: 3 }),
    // телеграфные столбы и провода
    pen.line([[1500, 720], [1504, 250]], { cls: 'far', sw: 8 }),
    pen.line([[1474, 276], [1534, 276]], { cls: 'far', sw: 6 }),
    pen.line([[2446, 720], [2442, 300]], { cls: 'far', sw: 8 }),
    pen.line([[2416, 326], [2472, 326]], { cls: 'far', sw: 6 }),
    `<path class="far" d="M-20,330 Q760,420 1476,278 M1532,278 Q2000,420 2418,328 M2470,328 Q2640,400 2820,360" fill="none" stroke-width="2"/>`,
    `<path class="far" d="M-20,350 Q760,440 1482,284 M1528,284 Q2000,436 2424,334 M2466,334 Q2640,412 2820,376" fill="none" stroke-width="2"/>`,
  ]
  return [
    `<rect class="sky" width="${W}" height="${G + 40}"/>`,
    `<rect width="${W}" height="420" y="330" fill="url(#st-glow)"/>`,
    g(stars, 'class="stars"'),
    g(
      [`<circle cx="2250" cy="196" r="118" fill="#fff8dc" opacity=".35"/>`, `<circle cx="2250" cy="196" r="74" fill="#fffbe6"/>`],
      'class="sun"',
    ),
    g(
      [
        `<circle cx="1250" cy="168" r="150" fill="#bfe6cc" opacity=".1"/>`,
        `<circle cx="1250" cy="168" r="104" fill="#bfe6cc" opacity=".14"/>`,
        pen.blob(1250, 168, 64, 64, { fill: '#d3f0da', j: 1.5 }),
        pen.blob(1232, 150, 13, 11, { fill: '#b3dcc0', j: 1 }),
        pen.blob(1270, 186, 9, 8, { fill: '#b3dcc0', j: 1 }),
        pen.blob(1258, 140, 5, 5, { fill: '#b3dcc0', j: 0.6 }),
      ],
      'class="moon"',
    ),
    cloud(420, 150, 1.5, 'c1'),
    cloud(1700, 110, 1.15, 'c2'),
    cloud(2620, 250, 0.9, 'c1'),
    far.join(''),
  ].join('')
}

// ───────────── «Нимфа» ─────────────

function nymphWindow(x: number, y: number): string {
  const w = 182
  const h = 198
  const wave = (yy: number) =>
    `<path d="M${x + 8},${yy} q14,-9 28,0 t28,0 t28,0 t28,0 t28,0 t28,0" fill="none" stroke="#d8ecd9" stroke-width="2.4" opacity=".7"/>`
  return g([
    pen.rect(x - 9, y - 9, w + 18, h + 18, { fill: '#2f3b38' }),
    pen.rect(x, y, w, h, { fill: '#8fb7a0' }),
    // гробы серебрятся за волнистым стеклом
    coffin(x + 54, y + 108, 150, C.silver, { trim: '#f4f7f4', tassels: true, rot: -4 }),
    coffin(x + 128, y + 112, 142, '#aeb8b3', { trim: '#f4f7f4', tassels: true, rot: 5 }),
    pen.rect(x, y, w, h, { fill: '#9fc7ac', op: 0.38 }),
    wave(y + 30),
    wave(y + 74),
    wave(y + 118),
    wave(y + 162),
    pen.line([[x + w / 2, y], [x + w / 2, y + h]], { stroke: '#2f3b38', sw: 5 }),
    pen.rect(x - 14, y + h + 6, w + 28, 12, { fill: '#d7d2c0' }),
  ])
}

function nymphHouse(): string {
  return g([
    pen.poly([[58, 364], [622, 364], [590, 296], [92, 296]], { fill: '#454b49' }),
    pen.rect(474, 258, 36, 50, { fill: '#6a5646' }),
    pen.rect(80, 360, 520, G - 360, { fill: '#8fa79c' }),
    pen.rect(80, 360, 520, 16, { fill: 'url(#hatch)', op: 0.22 }),
    pen.rect(80, G - 34, 520, 34, { fill: '#5d776d' }),
    // вывеска
    pen.rect(104, 378, 472, 82, { fill: C.ink }),
    pen.rect(111, 385, 458, 68, { fill: 'none', stroke: C.silver, sw: 2 }),
    text(340, 407, 'ПОХОРОННОЕ БЮРО', { size: 19, fill: C.silver, ls: 0.34, weight: 500 }),
    text(340, 445, '«НИМФА»', { size: 40, fill: '#eef2ee', ls: 0.2, weight: 700 }),
    nymphWindow(118, 484),
    nymphWindow(402, 484),
    // дверь
    pen.rect(314, 492, 72, 228, { fill: '#2f3b38' }),
    pen.rect(325, 506, 50, 76, { fill: '#9fc7ac' }),
    pen.rect(325, 596, 50, 104, { fill: '#3d4c48' }),
    `<circle cx="377" cy="612" r="4" fill="${C.silver}"/>`,
    pen.rect(302, 712, 96, 12, { fill: '#d7d2c0' }),
    // врата
    pen.rect(630, 470, 30, 252, { fill: '#454b49' }),
    pen.rect(770, 470, 30, 252, { fill: '#454b49' }),
    pen.poly([[618, 476], [812, 476], [800, 420], [715, 392], [630, 420]], { fill: '#2f3b38' }),
    pen.poly([[640, 468], [790, 468], [782, 432], [715, 410], [648, 432]], { fill: 'none', stroke: C.silver, sw: 2 }),
    text(715, 458, 'НИМФА', { size: 20, fill: C.silver, ls: 0.3 }),
    pen.rect(660, 476, 110, 246, { fill: '#1f2725' }),
    coffin(700, 620, 150, '#59645f', { trim: '#8d9a94' }),
    coffin(742, 632, 130, '#4b5551', { trim: '#8d9a94', rot: 6 }),
  ])
}

// ───────────── заведение Безенчука ─────────────

function bezWindow(x: number, y: number, w: number, h: number): string {
  const putty: string[] = []
  const sp = new Pen(x)
  for (let i = 0; i < 9; i++) {
    const side = i % 4
    const px = side === 0 ? x - 2 : side === 1 ? x + w - 4 : x + sp.range(0, w - 10)
    const py = side === 2 ? y - 2 : side === 3 ? y + h - 4 : y + sp.range(0, h - 10)
    putty.push(pen.blob(px + 3, py + 3, sp.range(3, 7), sp.range(2, 5), { fill: '#e6dcc0', j: 1 }))
  }
  return g([
    pen.rect(x - 8, y - 8, w + 16, h + 16, { fill: '#a68862' }),
    pen.rect(x, y, w, h, { fill: '#4c4032' }),
    // дубовые, пыльные и скучные гробы
    coffin(x + w * 0.5, y + h * 0.66, w * 0.9, '#6b4a2e', { rot: 86, trim: '#8a6845' }),
    coffin(x + w * 0.46, y + h * 0.3, w * 0.78, '#5c3f28', { rot: 94 }),
    pen.rect(x, y, w, h, { fill: '#b9a67c', op: 0.34 }),
    pen.rect(x, y, w, h, { fill: 'url(#hatch-fine)', op: 0.16 }),
    pen.line([[x + w / 2, y], [x + w / 2, y + h]], { stroke: '#a68862', sw: 6 }),
    pen.line([[x, y + h / 2], [x + w, y + h / 2]], { stroke: '#a68862', sw: 6 }),
    putty.join(''),
  ])
}

function bezHouse(): string {
  const planks: string[] = []
  for (let y = 452; y < 712; y += 33) planks.push(pen.line([[902, y], [1100, y + 3], [1298, y - 2]], { stroke: '#54392a', sw: 2.6, j: 2 }))
  return g([
    pen.poly([[878, 428], [1322, 428], [1292, 350], [1104, 368], [930, 338]], { fill: '#362b25' }),
    pen.poly([[1206, 300], [1242, 304], [1238, 366], [1204, 360]], { fill: '#6a5646' }),
    g(
      [`<circle cx="1224" cy="296" r="15" fill="#d8cfb4"/>`, `<circle cx="1224" cy="296" r="15" fill="#d8cfb4"/>`, `<circle cx="1224" cy="296" r="15" fill="#d8cfb4"/>`],
      'class="smoke"',
    ),
    pen.rect(900, 424, 400, G - 424, { fill: '#7a583d', j: 3 }),
    planks.join(''),
    pen.rect(1196, 604, 74, 46, { fill: '#93714f' }),
    pen.rect(900, 424, 400, 14, { fill: 'url(#hatch)', op: 0.3 }),
    // дверь настежь
    pen.rect(1034, 522, 110, 200, { fill: '#54392a' }),
    pen.rect(1044, 530, 90, 192, { fill: '#17120f' }),
    coffin(1070, 646, 140, '#3b2a1d', { trim: '#5c4129' }),
    pen.rect(1026, 714, 126, 12, { fill: '#a68862' }),
    bezWindow(926, 548, 84, 88),
    bezWindow(1180, 548, 96, 70),
    // вывеска, криво
    g(
      [
        pen.rect(914, 404, 340, 64, { fill: '#dccdaa' }),
        pen.rect(914, 404, 340, 64, { fill: 'none', stroke: '#8a7350', sw: 2 }),
        text(1084, 428, 'ГРОБОВЫХ ДЕЛ МАСТЕР', { size: 15, fill: C.ink2, ls: 0.22, weight: 500 }),
        text(1084, 457, 'БЕЗЕНЧУК', { size: 27, fill: C.ink, ls: 0.24, weight: 700 }),
      ],
      'class="swing" transform="rotate(-2.4 1084 434)"',
    ),
    // еловые ворота
    pen.rect(1300, 474, 24, 248, { fill: '#5d4a34' }),
    pen.rect(1456, 484, 24, 238, { fill: '#5d4a34' }),
    pen.rect(1324, 506, 132, 216, { fill: '#c8a568' }),
    ...[1350, 1378, 1404, 1430].map((x) => pen.line([[x, 508], [x + 2, 720]], { stroke: '#9c7c48', sw: 2.4 })),
    pen.line([[1326, 700], [1454, 520]], { stroke: '#9c7c48', sw: 9 }),
    pen.poly([[1292, 474], [1488, 482], [1486, 500], [1294, 492]], { fill: '#5d4a34' }),
  ])
}

// ───────────── цирульня ─────────────

function barber(): string {
  const x = 1560
  const stripes: string[] = []
  for (let i = 0; i < 6; i++) {
    const a = x + 26 + i * 30
    stripes.push(pen.poly([[a, 512], [a + 15, 512], [a + 13 - (3 - i) * 2.5, 556], [a - 2 - (3 - i) * 2.5, 556]], { fill: C.red, j: 0.8 }))
  }
  return g([
    pen.rect(x, 388, 400, G - 388, { fill: '#e6c5a0' }),
    pen.poly([[x - 10, 392], [x + 410, 392], [x + 410, 368], [x + 262, 368], [x + 200, 318], [x + 138, 368], [x - 10, 368]], { fill: '#c59a74' }),
    // ножницы в щипце
    pen.blob(x + 190, 352, 6, 6, { fill: 'none', stroke: C.ink, sw: 2.6 }),
    pen.blob(x + 210, 352, 6, 6, { fill: 'none', stroke: C.ink, sw: 2.6 }),
    pen.line([[x + 193, 347], [x + 212, 332]], { stroke: C.ink, sw: 2.6 }),
    pen.line([[x + 207, 347], [x + 188, 332]], { stroke: C.ink, sw: 2.6 }),
    pen.rect(x, G - 30, 400, 30, { fill: '#b48a66' }),
    // вывеска
    pen.rect(x + 16, 400, 368, 92, { fill: '#22364a' }),
    pen.rect(x + 23, 407, 354, 78, { fill: 'none', stroke: C.ochre, sw: 2 }),
    text(x + 200, 434, 'ЦИРУЛЬНЫЙ МАСТЕР', { size: 20, fill: C.ochre, ls: 0.3, weight: 500 }),
    text(x + 200, 472, 'ПЬЕР и КОНСТАНТИН', { size: 29, fill: C.paper, ls: 0.1, weight: 700 }),
    // окно с писаной головой
    pen.rect(x + 22, 540, 176, 152, { fill: '#5a4636' }),
    pen.rect(x + 30, 548, 160, 136, { fill: '#2a3f49' }),
    pen.blob(x + 104, 612, 30, 38, { fill: '#edd0ae', j: 1.5 }),
    `<path d="M${x + 74},${592} q6,-34 34,-34 q30,2 28,38 q-10,-18 -22,-8 q-10,-16 -22,-4 q-10,-8 -18,8z" fill="${C.ink}"/>`,
    pen.poly([[x + 88, 632], [x + 120, 632], [x + 132, 624], [x + 124, 640], [x + 84, 640], [x + 76, 624]], { fill: C.ink, j: 0.6 }),
    `<circle cx="${x + 94}" cy="608" r="2.6" fill="${C.ink}"/><circle cx="${x + 114}" cy="608" r="2.6" fill="${C.ink}"/>`,
    // флакон вежеталя на подоконнике
    pen.rect(x + 152, 648, 20, 34, { fill: '#6da06f' }),
    pen.rect(x + 158, 636, 8, 14, { fill: '#6da06f' }),
    pen.rect(x + 154, 658, 16, 12, { fill: C.paper }),
    // маркиза
    pen.poly([[x + 16, 510], [x + 204, 510], [x + 216, 558], [x + 4, 558]], { fill: C.paper }),
    stripes.join(''),
    // дверь
    pen.rect(x + 222, 516, 82, 206, { fill: '#6d3a2a' }),
    pen.rect(x + 232, 528, 62, 84, { fill: '#2a3f49' }),
    `<circle cx="${x + 294}" cy="628" r="4" fill="${C.ochre}"/>`,
    pen.rect(x + 212, 714, 102, 12, { fill: '#d7d2c0' }),
    // «холя ногтей» и «ондулянсион на дому»
    pen.rect(x + 318, 516, 70, 64, { fill: C.paper }),
    pen.rect(x + 318, 516, 70, 64, { fill: 'none', stroke: C.red, sw: 2 }),
    text(x + 353, 544, 'ХОЛЯ', { size: 16, fill: C.red, ls: 0.12 }),
    text(x + 353, 566, 'НОГТЕЙ', { size: 15, fill: C.ink, ls: 0.08 }),
    pen.rect(x + 318, 592, 70, 92, { fill: C.paper }),
    pen.rect(x + 318, 592, 70, 92, { fill: 'none', stroke: '#22364a', sw: 2 }),
    text(x + 353, 618, 'ОНДУ-', { size: 14, fill: '#22364a', ls: 0.08 }),
    text(x + 353, 638, 'ЛЯНСИОН', { size: 13.5, fill: '#22364a', ls: 0.04 }),
    text(x + 353, 666, 'НА ДОМУ', { size: 13, fill: C.red, ls: 0.06 }),
  ])
}

// ───────────── гостиница ─────────────

function hotel(): string {
  const x = 2000
  const win = (wx: number, wy: number, w: number, h: number) =>
    g([
      pen.rect(wx - 7, wy - 7, w + 14, h + 14, { fill: '#f1e3bd' }),
      pen.rect(wx, wy, w, h, { fill: '#37505c' }),
      pen.poly([[wx, wy], [wx + w * 0.45, wy], [wx, wy + h * 0.7]], { fill: C.paper, j: 1 }),
      pen.poly([[wx + w, wy], [wx + w * 0.55, wy], [wx + w, wy + h * 0.7]], { fill: C.paper, j: 1 }),
      pen.line([[wx + w / 2, wy], [wx + w / 2, wy + h]], { stroke: '#f1e3bd', sw: 4 }),
      pen.rect(wx - 12, wy + h + 6, w + 24, 9, { fill: '#b88a43' }),
    ])
  return g([
    pen.poly([[x - 6, 246], [x + 426, 246], [x + 400, 196], [x + 20, 196]], { fill: '#6c3b2c' }),
    pen.rect(x + 60, 164, 30, 40, { fill: '#6a5646' }),
    pen.rect(x + 330, 170, 30, 34, { fill: '#6a5646' }),
    pen.rect(x, 250, 420, G - 250, { fill: '#d8ae60' }),
    pen.rect(x - 12, 238, 444, 24, { fill: '#b88a43' }),
    pen.rect(x, 262, 420, 14, { fill: 'url(#hatch)', op: 0.22 }),
    pen.rect(x, G - 34, 420, 34, { fill: '#a7793a' }),
    ...[x + 26, x + 128, x + 230, x + 332].map((wx) => win(wx, 300, 62, 104)),
    // вывеска между этажами
    pen.rect(x + 40, 426, 340, 54, { fill: C.ink }),
    text(x + 210, 465, 'ГОСТИНИЦА', { size: 34, fill: C.ochre, ls: 0.32, weight: 700 }),
    win(x + 26, 520, 72, 124),
    // парадная дверь
    pen.rect(x + 150, 506, 120, 216, { fill: '#f1e3bd' }),
    pen.rect(x + 160, 516, 100, 206, { fill: '#5a2c22' }),
    pen.line([[x + 210, 518], [x + 210, 720]], { stroke: '#3b1c16', sw: 3 }),
    pen.rect(x + 170, 530, 30, 70, { fill: '#37505c' }),
    pen.rect(x + 220, 530, 30, 70, { fill: '#37505c' }),
    pen.rect(x + 136, 712, 148, 12, { fill: '#d7d2c0' }),
    // парикмахерская при гостинице
    pen.rect(x + 296, 494, 112, 26, { fill: C.paper }),
    text(x + 352, 512, 'ПАРИКМАХЕРСКАЯ', { size: 11.5, fill: C.red, ls: 0.06 }),
    pen.rect(x + 320, 530, 64, 192, { fill: '#6d3a2a' }),
    pen.rect(x + 329, 540, 46, 70, { fill: '#37505c' }),
    pen.blob(x + 352, 574, 11, 14, { fill: '#edd0ae', j: 0.8 }),
    `<path d="M${x + 341},${566} q4,-14 13,-13 q10,1 9,15 q-11,-9 -22,-2z" fill="${C.ink}"/>`,
  ])
}

// ───────────── пустырь ─────────────

function lot(): string {
  const weeds: string[] = []
  const sp = new Pen(31)
  for (let i = 0; i < 26; i++) {
    const x = sp.range(2450, 2790)
    const y = sp.range(690, 730)
    weeds.push(pen.line([[x, y], [x + sp.j(8), y - sp.range(14, 40)]], { stroke: '#77703f', sw: 3 }))
  }
  const calf = g([
    // туловище палевого телёнка
    pen.blob(2716, 640, 64, 34, { fill: '#e7cf92', j: 2 }),
    pen.blob(2740, 628, 30, 18, { fill: '#f1dfab', j: 1.5 }),
    ...[2672, 2692, 2748, 2766].map((x, i) => pen.poly([[x, 660], [x + 13, 660], [x + 11 + (i % 2), 716], [x + 2, 716]], { fill: i % 2 ? '#d6bb7c' : '#e7cf92', j: 1 })),
    ...[2672, 2692, 2748, 2766].map((x) => pen.rect(x + 1, 708, 11, 9, { fill: C.ink2, j: 0.6 })),
    pen.curve([[2778, 628], [2796, 640], [2790, 672]], { stroke: '#d6bb7c', sw: 5 }),
    g(
      [
        pen.poly([[2676, 612], [2706, 620], [2700, 652], [2668, 650]], { fill: '#e7cf92', j: 1.4 }),
        pen.blob(2652, 626, 27, 21, { fill: '#e7cf92', j: 1.4 }),
        pen.poly([[2666, 606], [2686, 596], [2680, 616]], { fill: '#d6bb7c', j: 1 }),
        pen.blob(2632, 634, 13, 11, { fill: '#f5e7bd', j: 1 }),
        `<circle cx="2654" cy="620" r="3.2" fill="${C.ink}"/>`,
        `<circle cx="2626" cy="632" r="1.6" fill="${C.ink2}"/>`,
        // язык
        pen.poly([[2622, 640], [2630, 646], [2606, 652], [2600, 646]], { fill: '#e58a80', j: 0.8 }),
      ],
      'class="calf-head"',
    ),
  ])
  return g([
    pen.poly([[2430, 724], [2800, 724], [2800, 664], [2700, 652], [2560, 672], [2430, 704]], { fill: '#a89863' }),
    weeds.join(''),
    // одиноко торчащие ворота
    pen.poly([[2500, 440], [2524, 438], [2530, 728], [2504, 730]], { fill: '#5a4632' }),
    pen.poly([[2770, 452], [2792, 454], [2788, 724], [2766, 722]], { fill: '#5a4632' }),
    pen.poly([[2486, 432], [2800, 448], [2800, 470], [2488, 454]], { fill: '#5a4632' }),
    pen.line([[2520, 500], [2600, 452]], { stroke: '#5a4632', sw: 8 }),
    // поржавевшая вывеска, прислонённая к воротам
    g(
      [
        pen.rect(2452, 560, 168, 118, { fill: '#9a4f2c' }),
        pen.blob(2474, 580, 22, 13, { fill: '#6e3219', j: 3 }),
        pen.blob(2596, 660, 26, 14, { fill: '#6e3219', j: 3 }),
        pen.blob(2580, 578, 15, 9, { fill: '#b9693a', j: 2 }),
        pen.blob(2470, 664, 13, 8, { fill: '#b9693a', j: 2 }),
        pen.rect(2460, 568, 152, 102, { fill: 'none', stroke: '#e0c9a0', sw: 2, op: 0.7 }),
        text(2536, 600, 'ПОГРЕБАЛЬНАЯ КОНТОРА', { size: 11.6, fill: '#ead9b6', ls: 0.08, weight: 500 }),
        text(2536, 632, '«МИЛОСТИ', { size: 22, fill: '#f1e3c4', ls: 0.12, weight: 700 }),
        text(2536, 658, 'ПРОСИМ»', { size: 22, fill: '#f1e3c4', ls: 0.12, weight: 700 }),
      ],
      'transform="rotate(8 2536 620)"',
    ),
    calf,
  ])
}

// ───────────── земля ─────────────

function ground(): string {
  const gaps: string[] = []
  const sp = new Pen(5)
  for (let x = 30; x < 2440; x += sp.range(54, 92)) gaps.push(pen.line([[x, 722], [x + sp.j(3), 760]], { stroke: '#8b6f45', sw: 2.4 }))
  const ruts: string[] = []
  for (let i = 0; i < 9; i++) {
    const y = 790 + i * 24 + sp.j(6)
    ruts.push(
      `<path d="M-20,${y.toFixed(0)} Q${(600 + sp.j(200)).toFixed(0)},${(y + sp.j(22)).toFixed(0)} 1400,${(y + sp.j(10)).toFixed(0)} T2820,${(y + sp.j(16)).toFixed(0)}" ` +
        `fill="none" stroke="${i % 2 ? '#5c4a38' : '#857058'}" stroke-width="${(3 + sp.rnd() * 5).toFixed(1)}" opacity=".7"/>`,
    )
  }
  return g([
    pen.rect(-10, 756, W + 20, 260, { fill: '#6f5b46', j: 3 }),
    ruts.join(''),
    pen.rect(-10, 718, 2452, 44, { fill: '#b89a69', j: 2 }),
    pen.rect(-10, 756, 2452, 8, { fill: '#7d6645', j: 1.5 }),
    gaps.join(''),
    pen.rect(1640, 722, 60, 38, { fill: '#5c4a38' }),
  ])
}

function puddles(): string {
  const p = (x: number, y: number, rx: number, ry: number) =>
    g([
      pen.blob(x, y, rx, ry, { cls: 'puddle', fill: '', j: 5 }),
      pen.blob(x, y, rx, ry, { cls: 'ice', fill: 'url(#hatch-x)', j: 5 }),
      pen.blob(x - rx * 0.2, y - ry * 0.25, rx * 0.4, ry * 0.25, { fill: '#ffffff', op: 0.28, j: 2 }),
    ])
  return [p(520, 850, 150, 26), p(1240, 906, 210, 34), p(1900, 836, 120, 20), p(2380, 930, 170, 28), p(900, 962, 110, 18)].join('')
}

// ───────────── люди ─────────────

const NYM = { coat: '#2e3a37', coatD: '#1f2826', skin: '#e3bf9c', must: '#3a2a1e' }

function people(): string {
  const bez = bezenchuk.bind(null, pen)
  const nymph = (x: number, n: number, arms: 'front' | 'down' = 'front') =>
    man(pen, {
      x,
      y: 744,
      h: 248,
      coat: NYM.coat,
      coatD: NYM.coatD,
      legs: NYM.coatD,
      skirt: 0.62,
      hat: 'cap',
      hatC: '#1c1915',
      arms,
      mustache: NYM.must,
      skin: NYM.skin,
      cls: `n${n}`,
      topCls: 'nym-top',
    })
  // на корточках, с ложкой
  const squat = (x: number, f: number) =>
    g([
      pen.blob(x, 712, 30, 27, { fill: NYM.coat, j: 1.5 }),
      pen.poly([[x - 24 * f, 744], [x + 8 * f, 744], [x + 16 * f, 716], [x - 16 * f, 710]], { fill: NYM.coatD, j: 1.2 }),
      pen.blob(x + 6 * f, 676, 13, 14, { fill: NYM.skin, j: 0.8 }),
      pen.poly([[x - 9 * f, 670], [x + 19 * f, 670], [x + 27 * f, 666], [x + 15 * f, 658], [x - 6 * f, 658]], { fill: C.ink, j: 0.8 }),
      pen.poly([[x + 6 * f, 684], [x + 17 * f, 684], [x + 16 * f, 680], [x + 7 * f, 680]], { fill: NYM.must, j: 0.4 }),
      pen.line([[x + 14 * f, 690], [x + 36 * f, 712]], { stroke: C.silver, sw: 3.4 }),
      pen.blob(x + 38 * f, 714, 5, 3.4, { fill: C.silver, j: 0.3 }),
    ])
  const pot = g([
    pen.blob(1700, 730, 24, 17, { fill: '#17120f', j: 1 }),
    pen.blob(1700, 718, 22, 6, { fill: '#8a7a55', j: 0.6 }),
    pen.line([[1676, 720], [1724, 720]], { stroke: '#3a332b', sw: 3 }),
  ])
  return [
    g([nymph(650, 1), nymph(712, 2), nymph(774, 3)], 'class="who nym-gate"'),
    g([squat(1700, 1), pot, squat(1640, 1), squat(1762, -1)], 'class="who nym-squat"'),
    g([nymph(1636, 1, 'down'), nymph(1698, 2, 'down'), nymph(1760, 3, 'down')], 'class="who nym-line"'),
    bez({ x: 1120, y: 742, lean: 5, arms: 'cross', cls: 'who bez-door' }),
    bez({ x: 852, y: 742, arms: 'wave', look: 'left', cls: 'who bez-follow' }),
    // у еловых ворот, с хлебом и луком
    bez({
      x: 1508,
      y: 744,
      lean: -7,
      arms: 'chest',
      cls: 'who bez-gate',
      extra: (u) =>
        `<ellipse cx="${3 * u}" cy="${-65.5 * u}" rx="${5.2 * u}" ry="${3.3 * u}" fill="#caa25c"/>` +
        `<circle cx="${-15 * u}" cy="${-44.5 * u}" r="${2.7 * u}" fill="#efe9cf"/>` +
        `<path d="M${-15 * u},${-47 * u} l${-1.5 * u},${-5 * u}" stroke="#7fa066" stroke-width="${0.9 * u}" fill="none"/>`,
    }),
  ].join('')
}

/** Фигуры, освещённые луной или фонарём, — поверх ночного затемнения. */
function nightPeople(): string {
  const capAtChest = (u: number) =>
    `<ellipse cx="${3 * u}" cy="${-64 * u}" rx="${7.4 * u}" ry="${4.6 * u}" fill="#142022"/>` +
    `<path d="M${-4 * u},${-61 * u} l${15 * u},${1.5 * u} l${-1 * u},${2.4 * u} l${-13 * u},${-1 * u}z" fill="#0c1516"/>`
  const moonBez = bezenchuk(pen, {
    x: 1230,
    y: 846,
    h: 262,
    coat: '#3f6468',
    coatD: '#2a474b',
    legs: '#1c3235',
    boots: '#0f1c1e',
    skin: '#aacdb6',
    hat: 'none',
    hair: '#1b2a2a',
    arms: 'chest',
    extra: capAtChest,
  })
  const walkers = g(
    [
      bezenchuk(pen, { x: 1016, y: 842, h: 250, tulup: true, coat: '#6d573a', coatD: '#4b3b26', legs: '#231d17', boots: '#120f0c', skin: '#9a8c78', look: 'right' }),
      ippolit(pen, {
        x: 1136,
        y: 846,
        h: 322,
        hat2: true,
        look: 'right',
        coat: '#3a3650',
        coatD: '#282538',
        legs: '#1c1a24',
        boots: '#100f14',
        skin: '#9a8c78',
      }),
    ],
    'class="who bez-walk"',
  )
  return g(moonBez, 'class="who bez-moon"') + walkers
}

/** Пожарный обоз на тощих лошадях. Земля — y = 0, обоз едет слева направо. */
function fireWagon(): string {
  const horse = (x: number, k: number) => {
    const c = k ? '#33271f' : '#40322a'
    const leg = (lx: number, n: number) =>
      g(pen.poly([[lx, -62], [lx + 9, -62], [lx + 7, 0], [lx + 1, 0]], { fill: c, j: 1 }), `class="hoof" style="animation-delay:${-n * 0.13}s"`)
    return g([
      leg(x - 40, 0),
      leg(x - 24, 2),
      leg(x + 30, 1),
      leg(x + 44, 3),
      pen.blob(x, -84, 58, 21, { fill: c, j: 2 }),
      pen.poly([[x + 38, -98], [x + 58, -82], [x + 86, -138], [x + 70, -144]], { fill: c, j: 1.5 }),
      pen.poly([[x + 64, -150], [x + 86, -146], [x + 112, -120], [x + 104, -110], [x + 78, -128]], { fill: c, j: 1.2 }),
      pen.poly([[x + 70, -150], [x + 78, -166], [x + 82, -148]], { fill: c, j: 0.8 }),
      // рёбра: лошади тощие
      ...[-18, -4, 10].map((dx) => pen.line([[x + dx, -98], [x + dx - 4, -72]], { stroke: '#77665a', sw: 2 })),
      pen.curve([[x - 56, -90], [x - 78, -70], [x - 72, -34]], { stroke: c, sw: 6 }),
    ])
  }
  const wheel = (x: number) =>
    g([
      `<circle cx="${x}" cy="-36" r="36" fill="none" stroke="#8a6c48" stroke-width="8"/>`,
      ...[0, 45, 90, 135].map((a) => `<line x1="${x - 34}" y1="-36" x2="${x + 34}" y2="-36" stroke="#8a6c48" stroke-width="3.4" transform="rotate(${a} ${x} -36)"/>`),
      `<circle cx="${x}" cy="-36" r="8" fill="#3a2a1c"/>`,
    ])
  const fireman = (x: number) =>
    man(pen, { x, y: -98, h: 150, sit: true, look: 'right', coat: '#55606a', coatD: '#3b444c', legs: '#cfc6a8', boots: '#17120f', hat: 'helmet', hatC: '#c7a23c', skin: '#b9a48a', arms: 'front' })
  return g(
    [
      horse(470, 0),
      horse(560, 1),
      pen.line([[330, -84], [560, -92]], { stroke: '#17120f', sw: 4 }),
      // бочка и насос
      pen.rect(120, -196, 150, 86, { fill: '#5d2b22', j: 2 }),
      pen.rect(140, -196, 12, 86, { fill: '#2b1410' }),
      pen.rect(232, -196, 12, 86, { fill: '#2b1410' }),
      pen.rect(176, -236, 18, 44, { fill: '#17120f' }),
      pen.line([[150, -232], [220, -244]], { stroke: '#17120f', sw: 6 }),
      // площадка
      pen.rect(20, -112, 330, 20, { fill: '#7a2f22', j: 1.6 }),
      wheel(86),
      wheel(280),
      fireman(300),
      fireman(254),
      fireman(60),
      // фонарь
      `<circle cx="340" cy="-150" r="60" fill="#f3c964" opacity=".12"/>`,
      `<circle cx="340" cy="-150" r="10" fill="#f6d67c"/>`,
      pen.line([[340, -140], [340, -112]], { stroke: '#17120f', sw: 4 }),
    ],
    'class="who fire"',
  )
}

/** То, что светится в сумерках и ночью (рисуется поверх затемнения). */
function lights(): string {
  const lamp = (x: number, y: number, w: number, h: number) =>
    g([
      pen.rect(x, y, w, h, { fill: '#f3c964', j: 1.2 }),
      pen.line([[x + w / 2, y], [x + w / 2, y + h]], { stroke: '#7a5a1e', sw: 4 }),
      pen.line([[x, y + h * 0.42], [x + w, y + h * 0.42]], { stroke: '#7a5a1e', sw: 3 }),
    ])
  return g(
    [
      lamp(2026, 300, 62, 104),
      g([lamp(2230, 300, 62, 104), lamp(2026, 520, 72, 124), lamp(1590, 548, 160, 136), lamp(1180, 548, 96, 70)], 'class="early"'),
      `<circle cx="2057" cy="352" r="130" fill="#f3c964" opacity=".08"/>`,
      `<circle class="early" cx="1670" cy="616" r="170" fill="#f3c964" opacity=".07"/>`,
    ],
    'class="lit"',
  )
}

function eyes(): string {
  return g(
    [
      g(bezEyes(1120, 742, 226, 5), 'class="who bez-door eyes"'),
      g(bezEyes(1508, 744, 226, -7), 'class="who bez-gate eyes"'),
      g(bezEyes(1230, 846, 262), 'class="who bez-moon eyes"'),
    ],
    'class="lit"',
  )
}

const svg = [
  `<defs><linearGradient id="st-glow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--glow);stop-opacity:0"/>` +
    `<stop offset=".55" style="stop-color:var(--glow);stop-opacity:.9"/><stop offset="1" style="stop-color:var(--glow);stop-opacity:1"/></linearGradient></defs>`,
  `<style>${css}</style>`,
  sky(),
  tree(840, 724, 250),
  pen.rect(800, 612, 104, 112, { fill: '#8a7350' }),
  ...[820, 846, 872].map((x) => pen.line([[x, 614], [x + 1, 722]], { stroke: '#6b5839', sw: 2.4 })),
  nymphHouse(),
  bezHouse(),
  barber(),
  hotel(),
  lot(),
  ground(),
  people(),
  `<rect class="shade" width="${W}" height="${H}"/>`,
  puddles(),
  lights(),
  nightPeople(),
  eyes(),
  g(fireWagon(), 'transform="translate(0 940)"'),
  // трава и сор на переднем плане
  ...[80, 420, 760, 1120, 1600, 2050, 2500, 2740].map((x, i) =>
    g(
      [0, 1, 2, 3, 4].map((k) => pen.line([[x + k * 9, 1004], [x + k * 9 + pen.j(14), 1004 - 30 - pen.rnd() * 46 - (i % 3) * 8]], { stroke: C.ink, sw: 4 })),
    ),
  ),
].join('')

export const street: SceneDef = {
  id: 'street',
  title: 'Улица имени товарища Губернского',
  size: [W, H],
  svg,
  views: {
    wide: [720, 0, 1400, H],
    town: [0, 0, W, H],
    porch: [560, 120, 1040, 800],
    opening: [860, 150, 1140, 760],
    nymph: [40, 220, 800, 620],
    nymphs: [520, 330, 420, 480],
    bezshop: [860, 250, 660, 600],
    bezdoor: [900, 400, 440, 400],
    follow: [560, 360, 520, 460],
    barber: [1500, 260, 520, 560],
    hotel: [1960, 120, 520, 720],
    lot: [2380, 360, 420, 440],
    // глава II
    bezgate: [1290, 380, 440, 420],
    pot: [1520, 480, 360, 320],
    supper: [1280, 340, 640, 520],
    moonbez: [880, 60, 700, 860],
    walk: [760, 440, 680, 520],
    // глава III
    fyodor: [700, 380, 760, 560],
    // глава IV
    pharmacy: [0, 200, 700, 700],
    ippwalk: [40, 300, 820, 640],
  },
  hotspots: {
    nymph: [210, 590],
    bezshop: [968, 592],
    barber: [1664, 620],
    lot: [2540, 620],
    pharmacy: [120, 560],
  },
}
