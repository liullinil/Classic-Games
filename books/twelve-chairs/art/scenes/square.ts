// Старопанская площадь вечером: бюстик Жуковского, горожане, палатка Прусиса,
// «желтенькая с белым» колокольня и деревянные домики с наружными ставнями.
// Слева уходит вдаль Осыпная улица. Освещение: dusk (иссякающая заря) и moon (мятный свет луны).
// Поле 2000×1000.

import { man, type Man } from '../../../../src/art/figure'
import { C, Pen, g, text, type Pt } from '../../../../src/art/kit'
import type { SceneDef } from '../../../../src/engine/types'
import { ippolit } from '../people'

const W = 2000
const H = 1000
const G = 700 // линия земли у стен
const pen = new Pen(1897) // год открытия памятника
/** Всё, что светится поверх сумерек: окна, самовар. Наполняется по ходу рисования домов. */
const lit: string[] = []

const css = `
.sc-square{--sky:#2b4a59;--glow:#e0733f;--far:#1d3642;--shade:#1c2b4c;--shade-o:.54;--puddle:#b9653e;--moon:0;--stars:.3;--mint:0}
.sc-square[data-time="moon"]{--sky:#102f39;--glow:#1f5450;--far:#0b2128;--shade:#0a2d3a;--shade-o:.68;--puddle:#9fd3b6;--moon:1;--stars:1;--mint:1}
.sc-square .sky{fill:var(--sky);transition:fill 1.6s}
.sc-square .far{fill:var(--far);stroke:var(--far);transition:fill 1.6s,stroke 1.6s}
.sc-square .shade{fill:var(--shade);opacity:var(--shade-o);mix-blend-mode:multiply;transition:opacity 1.6s,fill 1.6s}
.sc-square .puddle{fill:var(--puddle);transition:fill 1.6s}
.sc-square .moon{opacity:var(--moon);transition:opacity 1.6s}
.sc-square .stars{opacity:var(--stars);transition:opacity 1.6s}
.sc-square .sq-mint,.sc-square .sq-lens{opacity:var(--mint);transition:opacity 1.6s}
.sc-square .who{display:none}
.sc-square[data-f-crowd="1"] .crowd,.sc-square[data-f-ipp="1"] .ipp{display:inline}
.sc-square .sq-run{animation:sq-run .32s ease-in-out infinite alternate}
@keyframes sq-run{from{transform:translateY(0)}to{transform:translateY(-4px)}}
.sc-square .sq-smoke circle{animation:sq-smoke 7s linear infinite}
.sc-square .sq-smoke circle:nth-child(2){animation-delay:-2.3s}
.sc-square .sq-smoke circle:nth-child(3){animation-delay:-4.6s}
@keyframes sq-smoke{from{transform:translate(0,0) scale(.6);opacity:.5}to{transform:translate(38px,-110px) scale(1.7);opacity:0}}
.sc-square .sq-steam{animation:sq-steam 2.4s ease-in-out infinite alternate}
@keyframes sq-steam{from{opacity:.2;transform:translateY(2px)}to{opacity:.9;transform:translateY(-3px)}}
.sc-square .sq-talk{transform-box:fill-box;transform-origin:50% 100%;animation:sq-talk 2.6s ease-in-out infinite}
@keyframes sq-talk{0%,100%{transform:rotate(0)}50%{transform:rotate(1.8deg)}}
.sc-square .sq-litter{opacity:0}
.sc-square.fx-wind .sq-litter{opacity:1}
.sc-square .sq-leaf{transform-box:fill-box;transform-origin:50% 50%}
.sc-square.fx-wind .sq-leaf{animation:sq-fly 2.5s linear both}
.sc-square.fx-wind .sq-leaf:nth-child(2n){animation-duration:2.1s;animation-delay:.25s}
.sc-square.fx-wind .sq-leaf:nth-child(3n){animation-duration:2.8s;animation-delay:.1s}
.sc-square.fx-wind .sq-leaf:nth-child(5n){animation-delay:.5s}
@keyframes sq-fly{from{transform:translate(-260px,30px) rotate(0)}to{transform:translate(2300px,-150px) rotate(900deg)}}
.sc-square .sq-tree{transform-box:fill-box;transform-origin:50% 100%}
.sc-square.fx-wind .sq-tree{animation:sq-sway .75s ease-in-out 4 alternate}
@keyframes sq-sway{from{transform:rotate(-1.2deg)}to{transform:rotate(3.6deg)}}
.sc-square .sq-flap{transform-box:fill-box;transform-origin:50% 0}
.sc-square.fx-wind .sq-flap{animation:sq-flap .3s ease-in-out 9 alternate}
@keyframes sq-flap{from{transform:skewX(0)}to{transform:skewX(-8deg)}}
`

// ───────────── мелочи ─────────────

/** Голое весеннее дерево. */
function tree(x: number, y: number, h: number, cls = '', stroke: string = C.ink2): string {
  const b = (pts: Pt[], sw: number) => pen.line(pts, { stroke, sw, j: 2, cls: cls.includes('far') ? 'far' : undefined })
  return g(
    [
      b([[x, y], [x - 4, y - h * 0.45], [x + 6, y - h]], 9),
      b([[x - 3, y - h * 0.4], [x - 44, y - h * 0.72], [x - 58, y - h * 0.95]], 5),
      b([[x + 2, y - h * 0.55], [x + 40, y - h * 0.8], [x + 62, y - h * 0.86]], 5),
      b([[x - 30, y - h * 0.62], [x - 62, y - h * 0.66]], 3),
      b([[x + 28, y - h * 0.72], [x + 34, y - h * 1.02]], 3),
      b([[x + 4, y - h * 0.8], [x - 18, y - h * 1.08]], 3),
      b([[x - 46, y - h * 0.76], [x - 30, y - h * 1.0]], 2.5),
    ],
    'class="sq-tree"',
  )
}

/** Самовар на подоконнике — «в домиках уже пели самовары». */
function samovar(cx: number, base: number): string {
  const ink = '#3a2618'
  return g([
    pen.rect(cx - 9, base - 7, 18, 7, { fill: ink, j: 0.5 }),
    pen.blob(cx, base - 22, 12, 15, { fill: ink, j: 0.6 }),
    pen.rect(cx - 6, base - 42, 12, 8, { fill: ink, j: 0.4 }),
    pen.blob(cx, base - 48, 7, 5, { fill: ink, j: 0.4 }),
    pen.line([[cx - 12, base - 28], [cx - 18, base - 24], [cx - 12, base - 18]], { stroke: ink, sw: 2.4, j: 0.4 }),
    pen.line([[cx + 12, base - 28], [cx + 18, base - 24], [cx + 12, base - 18]], { stroke: ink, sw: 2.4, j: 0.4 }),
    `<path class="sq-steam" d="M${cx - 3},${base - 56} q-6,-8 0,-15 q6,-7 0,-14 M${cx + 5},${base - 58} q6,-7 0,-13" fill="none" stroke="#fff7dc" stroke-width="2.4" stroke-linecap="round"/>`,
  ])
}

/** Освещённое окно: стекло, занавески, переплёт. Рисуется поверх затемнения. */
function litWindow(x: number, y: number, w: number, h: number, withSamovar = false): string {
  return g([
    pen.rect(x, y, w, h, { fill: '#f2c35a', j: 1 }),
    pen.poly([[x, y], [x + w * 0.46, y], [x, y + h * 0.6]], { fill: '#fff4d2', op: 0.75, j: 1 }),
    pen.poly([[x + w, y], [x + w * 0.54, y], [x + w, y + h * 0.6]], { fill: '#fff4d2', op: 0.75, j: 1 }),
    withSamovar ? samovar(x + w * 0.74, y + h) : '',
    pen.line([[x + w / 2, y], [x + w / 2, y + h]], { stroke: '#4a3524', sw: 3.5, j: 0.6 }),
    pen.line([[x, y + h * 0.4], [x + w, y + h * 0.4]], { stroke: '#4a3524', sw: 3.5, j: 0.6 }),
  ])
}

interface HouseOpts {
  x: number
  w: number
  top: number
  wall: string
  shutter: string
  /** Левые края окон. */
  wins: number[]
  /** В каком по счёту окне самовар. */
  samovar?: number
  /** Какие окна тёмные. */
  dark?: number[]
}

/** Деревянный домик с наружными ставнями. */
function woodHouse(o: HouseOpts): string {
  const { x, w, top } = o
  const parts: string[] = [
    pen.poly([[x - 18, top + 8], [x + w + 18, top + 8], [x + w - 36, top - 80], [x + 36, top - 80]], { fill: '#322e2a' }),
    pen.rect(x + w * 0.66, top - 116, 30, 50, { fill: '#6a5646' }),
    g(
      [0, 1, 2].map(() => `<circle cx="${x + w * 0.66 + 15}" cy="${top - 122}" r="14" fill="#cfc8b4"/>`),
      'class="sq-smoke"',
    ),
    pen.rect(x, top, w, G - top, { fill: o.wall, j: 3 }),
  ]
  for (let y = top + 28; y < G - 26; y += 29) {
    parts.push(pen.line([[x + 2, y], [x + w / 2, y + 2], [x + w - 2, y - 1]], { stroke: '#2c1f15', sw: 2.4, j: 1.6, op: 0.4 }))
  }
  parts.push(pen.rect(x, top, w, 14, { fill: 'url(#hatch)', op: 0.26 }))
  parts.push(pen.rect(x - 6, G - 26, w + 12, 28, { fill: '#4d3b2c' }))
  const ww = 56
  const wh = 82
  const wy = top + 76
  o.wins.forEach((wx, i) => {
    parts.push(pen.poly([[wx - 14, wy - 10], [wx + ww + 14, wy - 10], [wx + ww / 2, wy - 34]], { fill: '#e7dcc0', j: 1.4 }))
    parts.push(pen.rect(wx - 8, wy - 8, ww + 16, wh + 16, { fill: '#e7dcc0', j: 1.4 }))
    parts.push(pen.rect(wx, wy, ww, wh, { fill: '#27343c', j: 1 }))
    parts.push(pen.line([[wx + ww / 2, wy], [wx + ww / 2, wy + wh]], { stroke: '#e7dcc0', sw: 3.5, j: 0.6 }))
    parts.push(pen.line([[wx, wy + wh * 0.4], [wx + ww, wy + wh * 0.4]], { stroke: '#e7dcc0', sw: 3.5, j: 0.6 }))
    // наружные ставни, распахнутые
    for (const sx of [wx - 36, wx + ww + 12]) {
      parts.push(pen.rect(sx, wy - 6, 24, wh + 12, { fill: o.shutter, j: 1.4 }))
      parts.push(pen.line([[sx + 3, wy + 14], [sx + 21, wy + 14]], { stroke: C.ink, sw: 2.2, op: 0.5, j: 0.5 }))
      parts.push(pen.line([[sx + 3, wy + wh - 14], [sx + 21, wy + wh - 14]], { stroke: C.ink, sw: 2.2, op: 0.5, j: 0.5 }))
      parts.push(pen.poly([[sx + 12, wy + 30], [sx + 18, wy + 41], [sx + 12, wy + 52], [sx + 6, wy + 41]], { fill: '#e7dcc0', op: 0.75, j: 0.6 }))
    }
    if (!o.dark?.includes(i)) lit.push(litWindow(wx, wy, ww, wh, o.samovar === i))
  })
  return g(parts)
}

// ───────────── небо и дали ─────────────

function sky(): string {
  const sp = new Pen(41)
  const stars: string[] = []
  for (let i = 0; i < 80; i++) {
    stars.push(`<circle cx="${sp.range(0, W).toFixed(0)}" cy="${sp.range(8, 400).toFixed(0)}" r="${sp.range(1.2, 3).toFixed(1)}" fill="#e6f3e0"/>`)
  }
  const farAttr = { cls: 'far', fill: '', attr: 'stroke-width="0"' }
  const band = (x: number, y: number, rx: number, ry: number) => pen.blob(x, y, rx, ry, { ...farAttr, j: 3, op: 0.6 })
  return [
    `<rect class="sky" width="${W}" height="${G + 60}"/>`,
    `<rect width="${W}" height="620" y="140" fill="url(#sq-glow)"/>`,
    g(stars, 'class="stars"'),
    g(
      [
        `<circle cx="1240" cy="168" r="150" fill="#bfe6cc" opacity=".1"/>`,
        `<circle cx="1240" cy="168" r="104" fill="#bfe6cc" opacity=".14"/>`,
        pen.blob(1240, 168, 62, 62, { fill: '#d3f0da', j: 1.5 }),
        pen.blob(1222, 150, 13, 11, { fill: '#b3dcc0', j: 1 }),
        pen.blob(1260, 186, 9, 8, { fill: '#b3dcc0', j: 1 }),
        pen.blob(1250, 140, 5, 5, { fill: '#b3dcc0', j: 0.6 }),
      ],
      'class="moon"',
    ),
    // длинные вечерние облака
    band(330, 300, 250, 13),
    band(520, 330, 150, 9),
    band(1120, 262, 210, 11),
    band(1780, 320, 240, 12),
    // дальние крыши и сады за домами (на месте Осыпной улицы — просвет зари)
    pen.poly([[0, 760], [0, 520], [338, 540], [338, 760]], { ...farAttr, j: 3 }),
    pen.poly(
      [
        [662, 760], [662, 560], [720, 540], [930, 566], [962, 590], [1040, 596], [1072, 570], [1150, 556], [1340, 560],
        [1372, 536], [1420, 560], [1800, 566], [1850, 540], [2000, 548], [2000, 760],
      ],
      { ...farAttr, j: 3 },
    ),
    tree(1380, 600, 300, 'far'),
    tree(652, 590, 250, 'far'),
  ].join('')
}

// ───────────── Осыпная улица: уходит вдаль ─────────────

function osypnaya(): string {
  const rowL: Pt[] = [[336, 468], [482, 556], [482, 612], [336, 720]]
  const rowR: Pt[] = [[666, 468], [560, 552], [560, 616], [666, 716]]
  // окошки дальних домиков
  lit.push(pen.poly([[362, 560], [388, 572], [388, 606], [362, 600]], { fill: '#f2c35a', j: 0.8 }))
  lit.push(pen.poly([[424, 586], [442, 594], [442, 616], [424, 614]], { fill: '#f2c35a', j: 0.6 }))
  lit.push(pen.poly([[632, 566], [610, 578], [610, 608], [632, 604]], { fill: '#f2c35a', j: 0.8 }))
  return g([
    // дорога
    pen.poly([[352, 706], [658, 706], [542, 596], [500, 596]], { fill: '#8a745a', j: 2 }),
    pen.line([[430, 700], [508, 604]], { stroke: '#5f4e3d', sw: 3, op: 0.6 }),
    pen.line([[590, 700], [534, 604]], { stroke: '#5f4e3d', sw: 3, op: 0.6 }),
    // ряды домиков по сторонам
    pen.poly(rowL, { fill: '#6d5642', j: 1.6 }),
    pen.poly([[336, 468], [482, 556], [482, 540], [336, 430]], { fill: '#2f2a26', j: 1.6 }),
    pen.line([[410, 512], [410, 664]], { stroke: '#2c1f15', sw: 2.4, op: 0.5 }),
    pen.poly(rowR, { fill: '#5f4b3a', j: 1.6 }),
    pen.poly([[666, 468], [560, 552], [560, 536], [666, 428]], { fill: '#2f2a26', j: 1.6 }),
    pen.line([[604, 518], [604, 660]], { stroke: '#2c1f15', sw: 2.4, op: 0.5 }),
  ])
}

// ───────────── кооператив «Плуг и молот» ─────────────

function rooster(x: number, y: number): string {
  const dark = '#241f1b'
  return g([
    pen.line([[x - 4, y], [x - 3, y - 14]], { stroke: C.ochre, sw: 2.6, j: 0.4 }),
    pen.line([[x + 6, y], [x + 5, y - 14]], { stroke: C.ochre, sw: 2.6, j: 0.4 }),
    pen.poly([[x - 10, y - 32], [x - 36, y - 58], [x - 24, y - 26]], { fill: dark, j: 1 }),
    pen.poly([[x - 12, y - 26], [x - 42, y - 40], [x - 24, y - 20]], { fill: '#3d5247', j: 1 }),
    pen.poly([[x - 10, y - 22], [x - 38, y - 22], [x - 20, y - 14]], { fill: '#7d3324', j: 1 }),
    pen.blob(x, y - 26, 17, 13, { fill: dark, j: 1 }),
    pen.poly([[x + 6, y - 30], [x + 15, y - 54], [x + 23, y - 36]], { fill: '#8a5a2a', j: 0.8 }),
    pen.blob(x + 19, y - 55, 7.5, 7.5, { fill: dark, j: 0.6 }),
    pen.poly([[x + 13, y - 60], [x + 16, y - 70], [x + 20, y - 62], [x + 24, y - 69], [x + 26, y - 59]], { fill: C.red, j: 0.6 }),
    pen.poly([[x + 25, y - 57], [x + 35, y - 54], [x + 25, y - 51]], { fill: C.ochre, j: 0.4 }),
    pen.blob(x + 23, y - 46, 3, 5, { fill: C.red, j: 0.4 }),
  ])
}

function coop(): string {
  const x = 690
  const w = 250
  const top = 452
  const shutter = (sx: number, sy: number, sw: number, sh: number) =>
    g([
      pen.rect(sx - 6, sy - 6, sw + 12, sh + 12, { fill: '#6f3d2b' }),
      pen.rect(sx, sy, sw, sh, { fill: '#5d4a38', j: 1.4 }),
      ...[0.25, 0.5, 0.75].map((k) => pen.line([[sx + sw * k, sy + 2], [sx + sw * k, sy + sh - 2]], { stroke: '#2c1f15', sw: 2, op: 0.5 })),
      pen.rect(sx - 4, sy + sh * 0.3, sw + 8, 7, { fill: C.ink, j: 0.8 }),
      pen.rect(sx - 4, sy + sh * 0.68, sw + 8, 7, { fill: C.ink, j: 0.8 }),
      pen.blob(sx + sw / 2, sy + sh * 0.5, 6, 7, { fill: C.ochre, j: 0.5 }),
    ])
  const bricks: string[] = []
  for (let y = top + 16; y < G - 10; y += 18) bricks.push(pen.line([[x + 2, y], [x + w - 2, y + 1]], { stroke: '#6f3a28', sw: 1.6, op: 0.5, j: 0.8 }))
  return g([
    pen.rect(x, top, w, G - top, { fill: '#9c5238', j: 2.4 }),
    bricks.join(''),
    pen.rect(x - 10, top - 24, w + 20, 28, { fill: '#7b4330' }),
    pen.rect(x - 4, G - 26, w + 8, 28, { fill: '#6f3a28' }),
    // вывеска
    pen.rect(x + 16, top + 18, w - 32, 76, { fill: C.ink }),
    pen.rect(x + 22, top + 24, w - 44, 64, { fill: 'none', stroke: C.ochre, sw: 2 }),
    text(x + w / 2, top + 47, 'КООПЕРАТИВ', { size: 17, fill: C.ochre, ls: 0.34, weight: 500 }),
    text(x + w / 2, top + 78, '«ПЛУГ И МОЛОТ»', { size: 22.5, fill: C.paper, ls: 0.07, weight: 700 }),
    // на ночь заперто
    shutter(x + 20, top + 118, 68, 96),
    shutter(x + w - 88, top + 118, 68, 96),
    pen.rect(x + 100, top + 108, 50, G - top - 108, { fill: '#4a3626' }),
    pen.line([[x + 125, top + 110], [x + 125, G - 2]], { stroke: '#2c1f15', sw: 2.4 }),
    pen.rect(x + 96, top + 164, 58, 8, { fill: C.ink, j: 0.8 }),
    pen.blob(x + 125, top + 178, 7, 8, { fill: C.ochre, j: 0.5 }),
    pen.rect(x + 90, G - 10, 70, 12, { fill: '#cbc4ae' }),
    // тот самый петух
    rooster(x + 62, top - 24),
  ])
}

// ───────────── колокольня и церковь ─────────────

function belfry(): string {
  const y1 = '#dcb54c'
  const y2 = '#c9a23e'
  const wh = '#ece6d0'
  const x = 1400
  const jackdaw = (bx: number, by: number) =>
    pen.blob(bx, by - 6, 8, 5.5, { fill: C.ink, j: 0.6 }) + pen.poly([[bx + 5, by - 8], [bx + 13, by - 7], [bx + 5, by - 4]], { fill: C.ink, j: 0.3 })
  return g([
    // церковь рядом
    pen.poly([[1552, 548], [1806, 548], [1784, 506], [1574, 506]], { fill: '#3f5a4e' }),
    pen.rect(1560, 544, 238, G - 544, { fill: '#e2dbc4', j: 2 }),
    pen.rect(1670, 452, 40, 58, { fill: '#e2dbc4' }),
    pen.blob(1690, 438, 24, 26, { fill: '#3f5a4e', j: 1.4 }),
    pen.line([[1690, 414], [1690, 380]], { stroke: C.ink2, sw: 3 }),
    pen.line([[1680, 392], [1700, 392]], { stroke: C.ink2, sw: 3 }),
    ...[1600, 1672, 1744].map((wx) => pen.poly([[wx, 660], [wx, 596], [wx + 15, 578], [wx + 30, 596], [wx + 30, 660]], { fill: '#2a3a44', j: 1 })),
    pen.rect(1554, G - 24, 250, 26, { fill: '#bfb79e' }),
    // нижний ярус
    pen.rect(x, 470, 160, G - 470, { fill: y1, j: 2 }),
    pen.rect(x, 470, 16, G - 470, { fill: wh }),
    pen.rect(x + 144, 470, 16, G - 470, { fill: wh }),
    pen.poly([[x + 52, G], [x + 52, 594], [x + 80, 560], [x + 108, 594], [x + 108, G]], { fill: wh, j: 1 }),
    pen.poly([[x + 60, G], [x + 60, 598], [x + 80, 574], [x + 100, 598], [x + 100, G]], { fill: '#2b241f', j: 1 }),
    pen.rect(x + 20, 500, 120, 12, { fill: 'url(#hatch)', op: 0.2 }),
    pen.rect(x - 10, 456, 180, 16, { fill: wh }),
    // средний ярус
    pen.rect(x + 16, 330, 128, 128, { fill: y2, j: 2 }),
    pen.rect(x + 16, 330, 13, 128, { fill: wh }),
    pen.rect(x + 131, 330, 13, 128, { fill: wh }),
    pen.blob(x + 80, 394, 25, 25, { fill: wh, j: 1 }),
    pen.blob(x + 80, 394, 16, 16, { fill: '#2b241f', j: 0.8 }),
    pen.rect(x + 6, 316, 148, 14, { fill: wh }),
    // звон
    pen.rect(x + 32, 212, 96, 106, { fill: y1, j: 2 }),
    pen.poly([[x + 52, 318], [x + 52, 258], [x + 80, 230], [x + 108, 258], [x + 108, 318]], { fill: '#2b241f', j: 1 }),
    pen.poly([[x + 68, 300], [x + 73, 268], [x + 87, 268], [x + 92, 300]], { fill: '#b9813a', j: 0.8 }),
    pen.blob(x + 80, 304, 5, 5, { fill: '#8a5a22', j: 0.4 }),
    pen.rect(x + 32, 212, 11, 106, { fill: wh }),
    pen.rect(x + 117, 212, 11, 106, { fill: wh }),
    pen.rect(x + 22, 198, 116, 14, { fill: wh }),
    // шатёр, маковка, крест
    pen.poly([[x + 28, 200], [x + 132, 200], [x + 80, 94]], { fill: '#3f5a4e', j: 1.6 }),
    pen.blob(x + 80, 84, 12, 13, { fill: C.ochre, j: 0.8 }),
    pen.line([[x + 80, 72], [x + 80, 36]], { stroke: C.ink2, sw: 3.4 }),
    pen.line([[x + 69, 50], [x + 91, 50]], { stroke: C.ink2, sw: 3.4 }),
    // галки на карнизах
    jackdaw(x + 12, 456),
    jackdaw(x + 120, 316),
    jackdaw(x + 146, 456),
  ])
}

// ───────────── земля, мостки ─────────────

function ground(): string {
  const sp = new Pen(9)
  const gaps: string[] = []
  for (let x = 20; x < W; x += sp.range(54, 90)) {
    if (x > 330 && x < 680) continue
    gaps.push(pen.line([[x, 702], [x + sp.j(3), 738]], { stroke: '#8b6f45', sw: 2.4 }))
  }
  const ruts: string[] = []
  for (let i = 0; i < 9; i++) {
    const y = 770 + i * 26 + sp.j(6)
    ruts.push(
      `<path d="M-20,${y.toFixed(0)} Q${(500 + sp.j(200)).toFixed(0)},${(y + sp.j(22)).toFixed(0)} 1000,${(y + sp.j(10)).toFixed(0)} T2020,${(y + sp.j(16)).toFixed(0)}" ` +
        `fill="none" stroke="${i % 2 ? '#4f4033' : '#7a6650'}" stroke-width="${(3 + sp.rnd() * 5).toFixed(1)}" opacity=".6"/>`,
    )
  }
  // мостки наискось через площадь: от нижнего левого угла к памятнику и дальше к колокольне
  const planks = (a: Pt, b: Pt, wide: number, n: number): string => {
    const dx = b[0] - a[0]
    const dy = b[1] - a[1]
    const parts = [pen.poly([a, b, [b[0] + wide * 0.3, b[1] + wide * 0.5], [a[0] + wide, a[1] + wide * 0.9]], { fill: '#a98c5e', j: 2 })]
    for (let i = 1; i < n; i++) {
      const t = i / n
      const px = a[0] + dx * t
      const py = a[1] + dy * t
      const ww = wide * (1 - t * 0.7)
      parts.push(pen.line([[px, py], [px + ww, py + ww * 0.9 * (1 - t * 0.45)]], { stroke: '#6f5839', sw: 2.2, op: 0.7, j: 0.8 }))
    }
    return parts.join('')
  }
  return g([
    pen.rect(-10, 696, W + 20, 320, { fill: '#5f4e3d', j: 3 }),
    ruts.join(''),
    pen.rect(-10, 698, 348, 42, { fill: '#b89a69', j: 2 }),
    pen.rect(668, 698, W, 42, { fill: '#b89a69', j: 2 }),
    pen.rect(-10, 736, 348, 7, { fill: '#7d6645', j: 1.5 }),
    pen.rect(668, 736, W, 7, { fill: '#7d6645', j: 1.5 }),
    gaps.join(''),
    planks([70, 968], [876, 836], 110, 15),
    planks([1128, 826], [1420, 744], 54, 7),
    // утоптанный пятачок вокруг памятника
    pen.blob(1000, 852, 188, 30, { fill: '#857359', j: 4 }),
  ])
}

function puddles(): string {
  const p = (x: number, y: number, rx: number, ry: number) =>
    pen.blob(x, y, rx, ry, { cls: 'puddle', fill: '', j: 5 }) + pen.blob(x - rx * 0.2, y - ry * 0.25, rx * 0.4, ry * 0.25, { fill: '#ffffff', op: 0.26, j: 2 })
  return [p(360, 800, 130, 20), p(1560, 926, 190, 28), p(660, 948, 120, 18), p(1840, 812, 110, 16), p(1230, 968, 90, 13)].join('')
}

// ───────────── бюстик поэта Жуковского ─────────────

function monument(): string {
  const stone = '#d2c9af'
  const stoneD = '#b8ae94'
  const copper = '#a9653b'
  const copperD = '#834a29'
  const line = (y: number, s: string) => text(1000, y, s, { size: 14.5, fill: '#4b4236', ls: 0.07, weight: 700, serif: true })
  return g([
    pen.rect(906, 826, 188, 24, { fill: stoneD, j: 1.6 }),
    pen.rect(922, 806, 156, 22, { fill: stone, j: 1.6 }),
    pen.rect(940, 614, 120, 194, { fill: stone, j: 1.6 }),
    pen.rect(1036, 614, 24, 194, { fill: 'url(#hatch-fine)', op: 0.3 }),
    pen.rect(928, 596, 144, 20, { fill: stoneD, j: 1.4 }),
    // высеченная на цоколе надпись
    pen.rect(950, 628, 100, 126, { fill: 'none', stroke: '#8f866e', sw: 1.4, j: 0.8 }),
    line(652, 'ПОЭЗИЯ'),
    line(674, 'ЕСТЬ БОГ'),
    line(696, 'В СВЯТЫХ'),
    line(718, 'МЕЧТАХ'),
    line(740, 'ЗЕМЛИ'),
    // сам бюстик — миниатюрный, медный
    pen.poly([[962, 598], [1038, 598], [1042, 568], [1024, 550], [976, 550], [958, 568]], { fill: copper, j: 1.2 }),
    pen.poly([[986, 552], [1014, 552], [1000, 582]], { fill: copperD, j: 0.8 }),
    pen.rect(991, 538, 18, 16, { fill: copperD, j: 0.6 }),
    pen.blob(1000, 519, 21, 26, { fill: copper, j: 1 }),
    pen.blob(980, 516, 7, 12, { fill: copperD, j: 0.8 }),
    pen.blob(1020, 516, 7, 12, { fill: copperD, j: 0.8 }),
    pen.poly([[984, 502], [1000, 494], [1016, 502], [1010, 498], [990, 498]], { fill: copperD, j: 0.6 }),
    `<circle cx="992.5" cy="517" r="2" fill="${copperD}"/><circle cx="1007.5" cy="517" r="2" fill="${copperD}"/>`,
    pen.line([[1000, 518], [998, 528], [1002, 528]], { stroke: copperD, sw: 1.8, j: 0.3 }),
    pen.line([[995, 535], [1005, 535]], { stroke: copperD, sw: 1.8, j: 0.3 }),
    // патина
    pen.line([[968, 572], [966, 596]], { stroke: '#6fa58f', sw: 2.4, op: 0.7 }),
    pen.line([[1030, 566], [1033, 596]], { stroke: '#6fa58f', sw: 2.4, op: 0.7 }),
    pen.line([[1012, 498], [1016, 512]], { stroke: '#6fa58f', sw: 2, op: 0.6 }),
  ])
}

/** Мятный свет луны на бюстике (поверх затемнения). */
function moonlight(): string {
  const mint = '#c7ecd2'
  return g(
    [
      `<circle cx="1000" cy="540" r="120" fill="url(#sq-halo)"/>`,
      pen.line([[1018, 498], [1024, 520], [1014, 544]], { stroke: mint, sw: 4, j: 0.6 }),
      pen.line([[1024, 552], [1041, 568], [1038, 596]], { stroke: mint, sw: 4, j: 0.6 }),
      pen.line([[1058, 616], [1058, 806]], { stroke: mint, sw: 3.4, op: 0.8, j: 0.8 }),
      pen.line([[930, 598], [1070, 598]], { stroke: mint, sw: 3, op: 0.7, j: 0.6 }),
    ],
    'class="sq-mint"',
  )
}

/** Врезка: медная спина бюстика с меловой надписью. На неё наезжает вид back. */
function lens(): string {
  const cx = 770
  const cy = 232
  const r = 166
  const copper = '#a9653b'
  const copperD = '#834a29'
  const mint = '#c7ecd2'
  const chalk = (d: string, sw: number, op: number) =>
    `<path d="${d}" fill="none" stroke="#f6f3e8" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" opacity="${op}"/>`
  // неразборчивый меловой росчерк: вязь петель и крючков без единой настоящей буквы
  const scrawl =
    'M672,322 q7,-34 15,-2 q7,-32 15,0 q9,-40 17,-6 q-13,22 5,10 q9,-30 17,-4 q6,-26 13,0 q10,-38 18,-2 q-9,22 7,8 ' +
    'q8,-26 15,-2 q8,-32 16,0 q7,-30 14,-2 q10,-36 18,0 q-8,20 8,6 q8,-24 14,0 ' +
    'M716,350 q8,-22 15,0 q8,-26 16,-2 q-10,18 6,8 q8,-24 15,0 q8,-20 14,2 M690,364 q80,12 176,-10 M880,300 l-9,30'
  return g(
    [
      `<line x1="${cx + 118}" y1="${cy + 118}" x2="992" y2="512" stroke="${C.paper}" stroke-width="3" stroke-dasharray="7 7"/>`,
      `<circle cx="994" cy="514" r="7" fill="none" stroke="${C.paper}" stroke-width="3"/>`,
      `<circle cx="${cx}" cy="${cy}" r="${r + 10}" fill="${C.ink}"/>`,
      g(
        [
          `<rect x="${cx - r}" y="${cy - r}" width="${r * 2}" height="${r * 2}" fill="#16343d"/>`,
          `<circle cx="${cx - 96}" cy="${cy - 92}" r="46" fill="#d3f0da" opacity=".9"/>`,
          `<circle cx="${cx - 96}" cy="${cy - 92}" r="78" fill="#bfe6cc" opacity=".14"/>`,
          // плечи и спина
          pen.poly([[590, 420], [950, 420], [950, 330], [900, 284], [822, 262], [718, 262], [640, 284], [590, 330]], { fill: copper, j: 2 }),
          pen.line([[770, 268], [770, 420]], { stroke: copperD, sw: 3, op: 0.5 }),
          pen.line([[650, 300], [700, 420]], { stroke: copperD, sw: 3, op: 0.35 }),
          pen.line([[890, 300], [840, 420]], { stroke: copperD, sw: 3, op: 0.35 }),
          // шея и затылок
          pen.rect(742, 214, 56, 56, { fill: copperD, j: 1.4 }),
          pen.blob(770, 160, 60, 70, { fill: copper, j: 2 }),
          pen.blob(706, 168, 11, 19, { fill: copperD, j: 1 }),
          pen.blob(834, 168, 11, 19, { fill: copperD, j: 1 }),
          // кудри на затылке
          ...[[730, 204], [752, 214], [776, 218], [800, 212], [820, 200]].map(([x, y]) => pen.blob(x, y, 15, 11, { fill: copperD, j: 1.4 })),
          pen.curve([[736, 120], [770, 104], [806, 122]], { stroke: copperD, sw: 3, op: 0.6 }),
          // патина
          pen.line([[648, 296], [640, 420]], { stroke: '#6fa58f', sw: 4, op: 0.6 }),
          pen.line([[868, 280], [876, 420]], { stroke: '#6fa58f', sw: 4, op: 0.6 }),
          // мятный свет по левому краю
          pen.line([[722, 118], [712, 160], [718, 196]], { stroke: mint, sw: 6, j: 1, op: 0.9 }),
          pen.line([[716, 264], [642, 284], [594, 328]], { stroke: mint, sw: 6, j: 1, op: 0.9 }),
          // мел
          chalk(scrawl, 7, 0.35),
          chalk(scrawl, 4, 0.95),
          ...[[700, 340], [760, 372], [822, 368], [862, 342], [736, 376]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8" fill="#f6f3e8" opacity=".7"/>`),
        ],
        'clip-path="url(#sq-lens-clip)"',
      ),
      `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${C.paper}" stroke-width="4"/>`,
      `<path d="M${cx - r - 10},${cy + 40} A${r + 10},${r + 10} 0 0 0 ${cx - 40},${cy + r + 10}" fill="none" stroke="${C.red}" stroke-width="8"/>`,
    ],
    'class="sq-lens"',
  )
}

// ───────────── палатка Прусиса ─────────────

function stall(): string {
  const x = 1500
  const stripes: string[] = []
  for (let i = 0; i < 5; i++) {
    const a = x - 6 + i * 44
    stripes.push(pen.poly([[a, 700], [a + 22, 700], [a + 20 + (2 - i) * 3, 664], [a + 4 + (2 - i) * 3, 664]], { fill: '#3f6a78', j: 0.8 }))
  }
  const bublik = (bx: number, by: number) => `<circle cx="${bx}" cy="${by}" r="8" fill="none" stroke="#d2a253" stroke-width="5"/>`
  return g([
    pen.rect(x, 700, 188, 158, { fill: '#7c6347', j: 2 }),
    ...[x + 38, x + 76, x + 112, x + 150].map((px) => pen.line([[px, 790], [px + 1, 856]], { stroke: '#4d3b2c', sw: 2.2, op: 0.7 })),
    pen.rect(x + 14, 712, 160, 70, { fill: '#241c16', j: 1.4 }),
    // товар: связка бубликов, банки, весы
    pen.line([[x + 24, 716], [x + 96, 722]], { stroke: '#cbb98f', sw: 1.6, j: 0.4 }),
    bublik(x + 34, 730),
    bublik(x + 52, 733),
    bublik(x + 70, 734),
    bublik(x + 88, 733),
    pen.rect(x + 112, 746, 18, 32, { fill: '#8fb7a0', j: 0.8 }),
    pen.rect(x + 134, 752, 16, 26, { fill: '#c9955a', j: 0.8 }),
    pen.rect(x + 154, 758, 12, 20, { fill: '#b6452f', j: 0.8 }),
    pen.rect(x - 8, 780, 204, 14, { fill: '#b39468', j: 1.2 }),
    // вывеска
    pen.rect(x + 46, 806, 96, 30, { fill: C.paper, j: 1 }),
    text(x + 94, 828, 'ПРУСИС', { size: 18, fill: C.ink, ls: 0.16, weight: 700 }),
    // полотняный верх
    g(
      [
        pen.poly([[x - 20, 700], [x + 208, 700], [x + 178, 660], [x + 10, 660]], { fill: '#e9e0c6', j: 1.4 }),
        stripes.join(''),
        pen.poly([[x + 10, 662], [x + 178, 662], [x + 94, 618]], { fill: '#d9cfb2', j: 1.4 }),
      ],
      'class="sq-flap"',
    ),
  ])
}

// ───────────── люди ─────────────

/** Отразить нарисованное в точке x по горизонтали (чтобы жест был обращён к собеседникам). */
const mirror = (x: number, s: string): string => g(s, `transform="translate(${2 * x} 0) scale(-1 1)"`)

function people(): string {
  const m = (o: Man) => man(pen, o)
  // парикмахер «Пьер и Константин», он же Андрей Иванович: голова с вывески цирульни
  const barber = mirror(
    1140,
    m({
      x: 1140,
      y: 872,
      h: 244,
      coat: '#ece6d4',
      coatD: '#cbc4ad',
      legs: '#2f3a44',
      skirt: 0.52,
      arms: 'wave',
      look: 'right',
      mustache: C.ink,
      skin: '#edd0ae',
      topCls: 'sq-talk',
      extra: (u) =>
        `<path d="M${-7.2 * u},${-94 * u} q${1.5 * u},${-11.5 * u} ${9.2 * u},${-11.5 * u} q${9 * u},${0.6 * u} ${8.6 * u},${11.5 * u} ` +
        `q${-3 * u},${-5 * u} ${-6.4 * u},${-2.4 * u} q${-3 * u},${-4.6 * u} ${-6.6 * u},${-1 * u} q${-2.6 * u},${-2.4 * u} ${-4.8 * u},${3.4 * u}z" fill="${C.ink}"/>` +
        `<path d="M${-2.6 * u},${-86.4 * u} q${-3 * u},${1 * u} ${-3.4 * u},${-2.2 * u} M${11 * u},${-86.4 * u} q${3 * u},${1 * u} ${3.4 * u},${-2.2 * u}" fill="none" stroke="${C.ink}" stroke-width="${1.1 * u}" stroke-linecap="round"/>` +
        // расчёска и ножницы в нагрудном кармане
        `<rect x="${3.4 * u}" y="${-72 * u}" width="${6 * u}" height="${7 * u}" fill="#cbc4ad"/>` +
        `<path d="M${5 * u},${-72 * u} v${-4 * u} M${7.6 * u},${-72 * u} v${-5 * u}" stroke="${C.ink2}" stroke-width="${0.9 * u}"/>`,
    }),
  )
  // бывший пролетарий умственного труда, а ныне палаточник Прусис
  const prusis = mirror(
    1432,
    m({
      x: 1432,
      y: 876,
      h: 238,
      coat: '#5d5548',
      coatD: '#433c32',
      legs: '#2e2a26',
      arms: 'wave',
      look: 'right',
      hat: 'bowler',
      hatC: '#39322b',
      skin: '#e3c19e',
      extra: (u) =>
        // фартук палаточника
        `<path d="M${-9 * u},${-66 * u} L${9 * u},${-66 * u} L${11.5 * u},${-30 * u} L${-11.5 * u},${-30 * u}Z" fill="#d8ceb2"/>` +
        `<path d="M${-7 * u},${-66 * u} L${-3 * u},${-81 * u} M${7 * u},${-66 * u} L${3 * u},${-81 * u}" stroke="#d8ceb2" stroke-width="${1.2 * u}" fill="none"/>` +
        // очки и бородка клинышком
        `<circle cx="${4.4 * u}" cy="${-93 * u}" r="${2.3 * u}" fill="#ffffff" fill-opacity=".3" stroke="${C.ink}" stroke-width="${0.6 * u}"/>` +
        `<path d="M${2.1 * u},${-93 * u} L${-5.4 * u},${-94 * u}" stroke="${C.ink}" stroke-width="${0.6 * u}"/>` +
        `<path d="M${1.6 * u},${-85.4 * u} L${7 * u},${-85.4 * u} L${5.4 * u},${-78 * u}Z" fill="#8f8776"/>`,
    }),
  )
  const crowd = [
    // слева от бюстика
    m({ x: 716, y: 874, h: 240, coat: '#6b5a48', coatD: '#4d4034', legs: '#322c26', hat: 'cap', hatC: '#2a2420', look: 'right', arms: 'down', mustache: '#4a3a2c' }),
    m({ x: 786, y: 860, h: 226, coat: '#4f616d', coatD: '#3a4852', skirt: 0.84, hat: 'kerchief', hatC: '#b6452f', look: 'right', arms: 'front', skin: '#ecc9a8' }),
    m({ x: 852, y: 880, h: 248, coat: '#3f4c40', coatD: '#2c372e', legs: '#262320', hat: 'cap', hatC: '#1f1b18', look: 'right', arms: 'cross', beard: '#d9d2c0', skirt: 0.5 }),
    m({ x: 668, y: 862, h: 206, coat: '#7c4f3a', coatD: '#5a382a', legs: '#33302c', hat: 'cap', hatC: '#3b352d', look: 'right', arms: 'down' }),
    barber,
    // справа
    m({ x: 1222, y: 864, h: 228, coat: '#6a4a5a', coatD: '#4c3441', skirt: 0.86, hat: 'kerchief', hatC: '#c9952f', look: 'left', arms: 'front', skin: '#ecc9a8' }),
    m({ x: 1296, y: 880, h: 246, coat: '#39424d', coatD: '#283039', legs: '#23211f', hat: 'bowler', hatC: '#1f1b18', look: 'left', arms: 'down', mustache: '#6d665a' }),
    prusis,
  ]
  // Ипполит Матвеевич в конце Осыпной улицы — по-гимназически зажав в кулаке рецепт
  const runner = g(
    g(
      ippolit(pen, {
        x: 520,
        y: 654,
        h: 78,
        hat2: true,
        look: 'front',
        arms: 'wave',
        lean: 6,
        extra: (u) => `<rect x="${27 * 0.86 * u}" y="${-110 * u}" width="${6.5 * u}" height="${9 * u}" fill="#fffdf2" transform="rotate(14 ${27 * 0.86 * u} ${-104 * u})"/>`,
      }),
      'class="sq-run"',
    ),
    'class="who ipp"',
  )
  return runner + g(crowd, 'class="who crowd"')
}

/** Сор, который гонит ветер. */
function litter(): string {
  const sp = new Pen(63)
  const bits: string[] = []
  for (let i = 0; i < 12; i++) {
    const x = sp.range(-80, 420)
    const y = sp.range(560, 900)
    const s = sp.range(7, 15)
    const paper = i % 3 === 0
    bits.push(
      `<path class="sq-leaf" d="M${x.toFixed(0)},${y.toFixed(0)} l${s.toFixed(1)},${(-s * 0.5).toFixed(1)} l${(s * 0.4).toFixed(1)},${(s * 0.8).toFixed(1)} l${(-s * 1.1).toFixed(1)},${(s * 0.3).toFixed(1)}z" ` +
        `fill="${paper ? '#efe6d0' : '#8a6a3c'}"/>`,
    )
  }
  return g(bits, 'class="sq-litter"')
}

const svg = [
  `<defs>` +
    `<linearGradient id="sq-glow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--glow);stop-opacity:0"/>` +
    `<stop offset=".7" style="stop-color:var(--glow);stop-opacity:.92"/><stop offset="1" style="stop-color:var(--glow);stop-opacity:1"/></linearGradient>` +
    `<radialGradient id="sq-halo"><stop offset="0" stop-color="#bfe6cc" stop-opacity=".34"/><stop offset="1" stop-color="#bfe6cc" stop-opacity="0"/></radialGradient>` +
    `<clipPath id="sq-lens-clip"><circle cx="770" cy="232" r="166"/></clipPath>` +
    `</defs>`,
  `<style>${css}</style>`,
  sky(),
  osypnaya(),
  woodHouse({ x: 30, w: 300, top: 440, wall: '#86684a', shutter: '#4f7f7a', wins: [78, 228], samovar: 1 }),
  // табличка на углу
  pen.rect(588, 492, 90, 23, { fill: '#f1ead6', j: 0.8 }),
  pen.rect(588, 492, 90, 23, { fill: 'none', stroke: '#22364a', sw: 1.6, j: 0.8 }),
  text(633, 509, 'ОСЫПНАЯ УЛ.', { size: 11.5, fill: '#22364a', ls: 0.06, weight: 600 }),
  coop(),
  // просвет за памятником: низкий забор, над ним — заря
  pen.rect(936, 640, 132, 62, { fill: '#5a4836', j: 2 }),
  ...[956, 978, 1000, 1022, 1044].map((x) => pen.line([[x, 642], [x + 1, 700]], { stroke: '#2c1f15', sw: 2.2, op: 0.55 })),
  woodHouse({ x: 1064, w: 296, top: 452, wall: '#7a5c44', shutter: '#9a5a3a', wins: [1112, 1250], samovar: 0 }),
  belfry(),
  woodHouse({ x: 1826, w: 300, top: 446, wall: '#8a6c4c', shutter: '#5a7a9a', wins: [1872], dark: [] }),
  tree(1790, 704, 300),
  ground(),
  stall(),
  monument(),
  people(),
  `<rect class="shade" width="${W}" height="${H}"/>`,
  puddles(),
  g(lit),
  moonlight(),
  lens(),
  litter(),
  // трава и сор на переднем плане
  ...[60, 470, 860, 1280, 1700, 1950].map((x, i) =>
    g([0, 1, 2, 3, 4].map((k) => pen.line([[x + k * 9, 1004], [x + k * 9 + pen.j(14), 1004 - 28 - pen.rnd() * 44 - (i % 3) * 8]], { stroke: C.ink, sw: 4 }))),
  ),
].join('')

export const square: SceneDef = {
  id: 'square',
  title: 'Старопанская площадь',
  size: [W, H],
  svg,
  views: {
    wide: [300, 0, 1400, H],
    bust: [850, 470, 300, 400],
    barber: [1010, 560, 270, 340],
    prusis: [1330, 560, 400, 340],
    town: [630, 560, 340, 340],
    street: [350, 430, 310, 300],
    back: [572, 34, 396, 396],
  },
  hotspots: {
    barber: [1138, 716],
    back: [1052, 540],
  },
}
