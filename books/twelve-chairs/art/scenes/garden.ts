// Городской сад ночью. Ипполит Матвеевич бродит по дорожке, принимая окоченевшие парочки за кусты,
// а над садом клубится брильянтовый дым с тремя видениями (vis1…vis3).
// Поперёк дорожки спит в тулупе Безенчук. Поле 1600×1000.

import { man, type Man } from '../../../../src/art/figure'
import { C, Pen, g, text, type Pt } from '../../../../src/art/kit'
import type { SceneDef } from '../../../../src/engine/types'
import { bezEyes, bezenchuk, ippolit } from '../people'
import { diamond, sparkle } from '../props'

const W = 1600
const H = 1000
const G = 700 // линия ограды
const pen = new Pen(3854)

const css = `
.sc-garden{--sky:#102c36;--glow:#1f5450;--far:#0a1f26;--shade:#0b2c38;--shade-o:.64;--puddle:#9fd3b6;--moon:1;--stars:1}
.sc-garden[data-time="night"]{--sky:#0b171d;--glow:#12232b;--far:#070f13;--shade:#08141d;--shade-o:.76;--puddle:#3b525c;--moon:0;--stars:.7}
.sc-garden .sky{fill:var(--sky);transition:fill 1.6s}
.sc-garden .far{fill:var(--far);stroke:var(--far);transition:fill 1.6s,stroke 1.6s}
.sc-garden .shade{fill:var(--shade);opacity:var(--shade-o);mix-blend-mode:multiply;transition:opacity 1.6s,fill 1.6s}
.sc-garden .puddle{fill:var(--puddle);transition:fill 1.6s}
.sc-garden .moon{opacity:var(--moon);transition:opacity 1.6s}
.sc-garden .stars{opacity:var(--stars);transition:opacity 1.6s}
.sc-garden .who{display:none}
.sc-garden[data-f-bez="sleep"] .bez-sleep,.sc-garden[data-f-bez="up"] .bez-up{display:inline}
.sc-garden .gd-cloud{opacity:.5;transition:opacity 1.4s;animation:gd-breathe 4.4s ease-in-out infinite alternate}
.sc-garden .gd-v2 .gd-cloud{animation-duration:5.6s;animation-direction:alternate-reverse}
@keyframes gd-breathe{from{opacity:.36}to{opacity:.64}}
.sc-garden .gd-vision *{animation-play-state:paused}
.sc-garden[data-f-vis1="1"] .gd-v1 .gd-vision *,.sc-garden[data-f-vis2="1"] .gd-v2 .gd-vision *,.sc-garden[data-f-vis3="1"] .gd-v3 .gd-vision *{animation-play-state:running}
.sc-garden .gd-vision{opacity:0;transform:scale(.8);transform-box:fill-box;transform-origin:50% 60%;transition:opacity 1.4s ease,transform 1.7s cubic-bezier(.2,.8,.2,1)}
.sc-garden[data-f-vis1="1"] .gd-v1 .gd-vision,.sc-garden[data-f-vis2="1"] .gd-v2 .gd-vision,.sc-garden[data-f-vis3="1"] .gd-v3 .gd-vision{opacity:1;transform:none}
.sc-garden[data-f-vis1="1"] .gd-v1 .gd-cloud,.sc-garden[data-f-vis2="1"] .gd-v2 .gd-cloud,.sc-garden[data-f-vis3="1"] .gd-v3 .gd-cloud{opacity:1;animation:none}
.sc-garden .gd-spark{animation:gd-twinkle 2.2s ease-in-out infinite alternate}
.sc-garden .gd-spark:nth-child(2n){animation-delay:-.8s;animation-duration:1.7s}
.sc-garden .gd-spark:nth-child(3n){animation-delay:-1.4s;animation-duration:2.9s}
@keyframes gd-twinkle{from{opacity:.12}to{opacity:1}}
.sc-garden .gd-wisp{stroke-dasharray:16 18;animation:gd-rise 4.5s linear infinite}
@keyframes gd-rise{to{stroke-dashoffset:-68}}
.sc-garden .gd-ipp{transform-box:fill-box;transform-origin:50% 100%}
.sc-garden.fx-trip .gd-ipp{animation:gd-trip .95s cubic-bezier(.3,.6,.3,1)}
@keyframes gd-trip{0%,100%{transform:rotate(0)}22%{transform:rotate(15deg) translateX(14px)}50%{transform:rotate(-5deg)}76%{transform:rotate(3deg)}}
.sc-garden .gd-breath{transform-box:fill-box;transform-origin:50% 100%;animation:gd-breath 3.6s ease-out infinite}
.sc-garden .gd-breath.b2{animation-delay:-1.3s}
.sc-garden .gd-breath.b3{animation-delay:-2.4s}
@keyframes gd-breath{0%{opacity:0;transform:translate(0,0) scale(.5)}30%{opacity:.75}100%{opacity:0;transform:translate(10px,-28px) scale(1.6)}}
.sc-garden .eyes{animation:gd-eyes 2.6s ease-in-out infinite}
@keyframes gd-eyes{0%,100%{opacity:.75}50%{opacity:1}}
.sc-garden .gd-trot{animation:gd-trot .46s ease-in-out infinite alternate}
@keyframes gd-trot{from{transform:translateY(0)}to{transform:translateY(-3px)}}
.sc-garden .gd-note{animation:gd-note 2.6s ease-in-out infinite alternate}
.sc-garden .gd-note:nth-child(2n){animation-delay:-1.2s}
@keyframes gd-note{from{transform:translateY(3px)}to{transform:translateY(-6px)}}
.sc-garden .gd-flake{animation:gd-snow 5s linear infinite}
.sc-garden .gd-flake:nth-child(2n){animation-delay:-2.2s}
.sc-garden .gd-flake:nth-child(3n){animation-delay:-3.6s}
@keyframes gd-snow{from{transform:translate(0,-10px)}to{transform:translate(-8px,26px)}}
.sc-garden .gd-pants{transform-box:fill-box;transform-origin:50% 0;animation:gd-pants 3s ease-in-out infinite alternate}
@keyframes gd-pants{from{transform:rotate(-5deg)}to{transform:rotate(4deg)}}
`

// ───────────── растительность и скамьи ─────────────

/** Голое весеннее дерево; k — толщина, flip — зеркально. */
function tree(x: number, y: number, h: number, k = 1, flip = false, stroke: string = '#1f2a26'): string {
  const s = flip ? -1 : 1
  const b = (pts: Pt[], sw: number) => pen.line(pts.map(([px, py]) => [x + (px - x) * s, py] as Pt), { stroke, sw: sw * k, j: 2 })
  return g([
    b([[x, y], [x - 4, y - h * 0.45], [x + 6, y - h]], 10),
    b([[x - 3, y - h * 0.4], [x - 44 * k, y - h * 0.72], [x - 62 * k, y - h * 0.95]], 5.4),
    b([[x + 2, y - h * 0.55], [x + 42 * k, y - h * 0.8], [x + 66 * k, y - h * 0.86]], 5.4),
    b([[x - 30 * k, y - h * 0.62], [x - 66 * k, y - h * 0.66]], 3.2),
    b([[x + 28 * k, y - h * 0.72], [x + 36 * k, y - h * 1.02]], 3.2),
    b([[x + 4, y - h * 0.8], [x - 20 * k, y - h * 1.08]], 3.2),
    b([[x - 46 * k, y - h * 0.76], [x - 30 * k, y - h * 1.0]], 2.6),
    b([[x + 50 * k, y - h * 0.82], [x + 84 * k, y - h * 0.98]], 2.4),
  ])
}

const BUSH = '#26352c'

/** Куст: два сросшихся кома и голые прутья. */
function bush(x: number, y: number, s: number, seed: number): string {
  const sp = new Pen(seed)
  const twigs: string[] = []
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI * (0.08 + 0.84 * sp.rnd())
    const r1 = 34 * s
    const r2 = (64 + sp.rnd() * 30) * s
    twigs.push(
      pen.line([[x + Math.cos(a) * r1, y - 46 * s + Math.sin(a) * r1 * 0.9], [x + Math.cos(a) * r2, y - 46 * s + Math.sin(a) * r2]], {
        stroke: BUSH,
        sw: 3.2 * s,
        j: 1.4,
      }),
    )
  }
  return g([
    twigs.join(''),
    pen.blob(x - 26 * s, y - 42 * s, 44 * s, 54 * s, { fill: BUSH, j: 3 }),
    pen.blob(x + 28 * s, y - 48 * s, 44 * s, 60 * s, { fill: BUSH, j: 3 }),
    pen.blob(x, y - 18 * s, 64 * s, 30 * s, { fill: BUSH, j: 3 }),
  ])
}

/** Садовая скамья: x, y — левый край сиденья. */
function bench(x: number, y: number, s = 1): string {
  const w = 236 * s
  const iron = '#1d1a17'
  return g([
    pen.poly([[x + 16 * s, y - 64 * s], [x + 27 * s, y - 64 * s], [x + 31 * s, y + 54 * s], [x + 19 * s, y + 54 * s]], { fill: iron, j: 0.8 }),
    pen.poly([[x + w - 27 * s, y - 64 * s], [x + w - 16 * s, y - 64 * s], [x + w - 19 * s, y + 54 * s], [x + w - 31 * s, y + 54 * s]], { fill: iron, j: 0.8 }),
    pen.rect(x, y - 62 * s, w, 13 * s, { fill: '#a88b5c', j: 1.2 }),
    pen.rect(x, y - 40 * s, w, 13 * s, { fill: '#9c7f52', j: 1.2 }),
    pen.poly([[x - 6 * s, y], [x + w + 6 * s, y], [x + w + 14 * s, y + 16 * s], [x - 14 * s, y + 16 * s]], { fill: '#bfa06c', j: 1.2 }),
    pen.rect(x - 10 * s, y + 16 * s, 9 * s, 40 * s, { fill: iron, j: 0.8 }),
    pen.rect(x + w + 1 * s, y + 16 * s, 9 * s, 40 * s, { fill: iron, j: 0.8 }),
  ])
}

/**
 * Окоченевшая от ранней весенней любви парочка: тот же ком, что и куст,
 * но с картузом, платком, двумя носами и четырьмя ботинками.
 */
function couple(x: number, y: number, s: number, kerchief: string, seed: number): string {
  const sp = new Pen(seed)
  const twigs: string[] = []
  for (let i = 0; i < 4; i++) {
    const a = -Math.PI * (0.1 + 0.8 * sp.rnd())
    twigs.push(
      pen.line([[x + (112 + Math.cos(a) * 40) * s, y - (50 - Math.sin(a) * 36) * s], [x + (112 + Math.cos(a) * 84) * s, y - (50 - Math.sin(a) * 84) * s]], {
        stroke: BUSH,
        sw: 3.2 * s,
        j: 1.4,
      }),
    )
  }
  const boots = [58, 82, 128, 152].map(
    (bx) =>
      pen.rect(x + (bx + 4) * s, y + 14 * s, 11 * s, 32 * s, { fill: '#1b2620', j: 0.8 }) +
      pen.poly([[x + bx * s, y + 44 * s], [x + (bx + 18) * s, y + 44 * s], [x + (bx + 23) * s, y + 55 * s], [x + (bx - 2) * s, y + 55 * s]], { fill: C.ink, j: 0.8 }),
  )
  return g([
    boots.join(''),
    twigs.join(''),
    pen.blob(x + 84 * s, y - 44 * s, 46 * s, 56 * s, { fill: BUSH, j: 3 }),
    pen.blob(x + 142 * s, y - 50 * s, 44 * s, 60 * s, { fill: BUSH, j: 3 }),
    pen.blob(x + 112 * s, y - 18 * s, 62 * s, 32 * s, { fill: BUSH, j: 3 }),
    // два носа рядом
    pen.blob(x + 103 * s, y - 80 * s, 8 * s, 9 * s, { fill: '#e3bf9c', j: 0.6 }),
    pen.blob(x + 121 * s, y - 83 * s, 8 * s, 9 * s, { fill: '#ecc9a8', j: 0.6 }),
    // картуз
    pen.poly([[x + 78 * s, y - 100 * s], [x + 108 * s, y - 103 * s], [x + 112 * s, y - 88 * s], [x + 76 * s, y - 86 * s]], { fill: C.ink, j: 1 }),
    pen.poly([[x + 104 * s, y - 91 * s], [x + 120 * s, y - 89 * s], [x + 106 * s, y - 86 * s]], { fill: C.ink, j: 0.6 }),
    // платок
    pen.poly([[x + 118 * s, y - 100 * s], [x + 150 * s, y - 108 * s], [x + 164 * s, y - 86 * s], [x + 146 * s, y - 70 * s], [x + 130 * s, y - 90 * s]], { fill: kerchief, j: 1 }),
    // варежка на чужом плече
    pen.blob(x + 62 * s, y - 52 * s, 9 * s, 8 * s, { fill: kerchief, j: 0.6 }),
  ])
}

// ───────────── небо, ограда, земля ─────────────

function sky(): string {
  const sp = new Pen(19)
  const stars: string[] = []
  for (let i = 0; i < 90; i++) {
    stars.push(`<circle cx="${sp.range(0, W).toFixed(0)}" cy="${sp.range(8, 560).toFixed(0)}" r="${sp.range(1.2, 3).toFixed(1)}" fill="#e6f3e0"/>`)
  }
  const farAttr = { cls: 'far', fill: '', attr: 'stroke-width="0"' }
  return [
    `<rect class="sky" width="${W}" height="${G + 40}"/>`,
    `<rect width="${W}" height="420" y="330" fill="url(#gd-glow)"/>`,
    g(stars, 'class="stars"'),
    // луна уже низко
    g(
      [
        `<circle cx="1452" cy="560" r="150" fill="#bfe6cc" opacity=".1"/>`,
        `<circle cx="1452" cy="560" r="104" fill="#bfe6cc" opacity=".14"/>`,
        pen.blob(1452, 560, 62, 62, { fill: '#d3f0da', j: 1.5 }),
        pen.blob(1434, 542, 13, 11, { fill: '#b3dcc0', j: 1 }),
        pen.blob(1472, 578, 9, 8, { fill: '#b3dcc0', j: 1 }),
      ],
      'class="moon"',
    ),
    // город за оградой: крыши и колокольня
    pen.poly(
      [
        [0, 720], [0, 612], [70, 584], [150, 616], [330, 624], [372, 590], [440, 622], [780, 630], [826, 596], [900, 628],
        [1260, 632], [1300, 600], [1380, 632], [1600, 620], [1600, 720],
      ],
      { ...farAttr, j: 3 },
    ),
    pen.rect(214, 540, 30, 90, farAttr),
    pen.poly([[208, 544], [250, 544], [229, 478]], farAttr),
    pen.line([[229, 480], [229, 458]], { cls: 'far', sw: 3 }),
    pen.line([[222, 466], [236, 466]], { cls: 'far', sw: 3 }),
  ].join('')
}

function fence(): string {
  const c = '#16221f'
  const pickets: string[] = []
  for (let x = 6; x < W; x += 24) {
    if (x > 584 && x < 736) continue
    pickets.push(`<path d="M${x},700 V648 l5,-10 l5,10 V700z" fill="${c}"/>`)
  }
  return g([
    pickets.join(''),
    pen.rect(-10, 660, 596, 7, { fill: c, j: 1 }),
    pen.rect(736, 660, W, 7, { fill: c, j: 1 }),
    pen.rect(-10, 686, 596, 7, { fill: c, j: 1 }),
    pen.rect(736, 686, W, 7, { fill: c, j: 1 }),
    // ворота с вывеской
    pen.rect(576, 560, 18, 142, { fill: c, j: 1 }),
    pen.rect(728, 560, 18, 142, { fill: c, j: 1 }),
    `<path d="M580,566 Q661,470 742,566" fill="none" stroke="${c}" stroke-width="12"/>`,
    `<path d="M598,566 Q661,498 724,566" fill="none" stroke="${c}" stroke-width="5"/>`,
    pen.rect(594, 556, 134, 28, { fill: '#d9cfb4', j: 1 }),
    text(661, 576, 'ГОРОДСКОЙ САД', { size: 14, fill: C.ink, ls: 0.12, weight: 700 }),
    // эстрада-ротонда в глубине
    pen.poly([[1040, 604], [1250, 604], [1145, 536]], { fill: c, j: 1.6 }),
    pen.blob(1145, 530, 8, 10, { fill: c, j: 0.6 }),
    ...[1058, 1102, 1145, 1188, 1232].map((x) => pen.line([[x, 604], [x, 700]], { stroke: c, sw: 7, j: 0.8 })),
    pen.rect(1044, 668, 204, 34, { fill: c, j: 1 }),
  ])
}

function ground(): string {
  const sp = new Pen(27)
  const tufts: string[] = []
  for (let i = 0; i < 34; i++) {
    const x = sp.range(0, W)
    const y = sp.range(716, 990)
    tufts.push(pen.blob(x, y, sp.range(26, 70), sp.range(5, 11), { fill: i % 2 ? '#5f5a3a' : '#3f402c', j: 3, op: 0.7 }))
  }
  return g([
    pen.rect(-10, 696, W + 20, 320, { fill: '#4d4a33', j: 3 }),
    tufts.join(''),
    // дорожка от ворот
    pen.poly([[604, 700], [716, 700], [1092, 1010], [466, 1010]], { fill: '#c5b187', j: 3 }),
    pen.poly([[604, 700], [716, 700], [760, 738], [586, 738]], { fill: '#a8966f', j: 2, op: 0.6 }),
    pen.line([[612, 704], [486, 1004]], { stroke: '#8f7d59', sw: 4, op: 0.6 }),
    pen.line([[708, 704], [1070, 1004]], { stroke: '#8f7d59', sw: 4, op: 0.6 }),
    // боковая аллейка к левой скамье
    pen.poly([[120, 912], [540, 876], [552, 902], [120, 944]], { fill: '#b7a47c', j: 3, op: 0.85 }),
  ])
}

function puddles(): string {
  const p = (x: number, y: number, rx: number, ry: number) =>
    pen.blob(x, y, rx, ry, { cls: 'puddle', fill: '', j: 5 }) + pen.blob(x - rx * 0.2, y - ry * 0.25, rx * 0.4, ry * 0.25, { fill: '#ffffff', op: 0.26, j: 2 })
  return [p(1240, 962, 150, 20), p(300, 986, 120, 14), p(1010, 812, 70, 9), p(1470, 806, 80, 11)].join('')
}

// ───────────── видения ─────────────

const SMOKE = '#cfc8e6'

/** Клуб брильянтового дыма. */
function smoke(cx: number, cy: number, rx: number, ry: number, seed: number): string {
  const sp = new Pen(seed)
  const lumps: string[] = [pen.blob(cx, cy, rx, ry, { fill: SMOKE, op: 0.26, j: 6 }), pen.blob(cx, cy + 6, rx * 0.8, ry * 0.76, { fill: '#efeafc', op: 0.2, j: 5 })]
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + sp.rnd()
    lumps.push(pen.blob(cx + Math.cos(a) * rx * 0.86, cy + Math.sin(a) * ry * 0.8, rx * sp.range(0.26, 0.4), ry * sp.range(0.3, 0.46), { fill: SMOKE, op: sp.range(0.16, 0.3), j: 4 }))
  }
  return g(lumps, 'class="gd-cloud"')
}

/** Блёстки и камни вокруг видения. */
function glitter(cx: number, cy: number, rx: number, ry: number, seed: number): string {
  const sp = new Pen(seed)
  const bits: string[] = []
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2 + sp.rnd() * 0.5
    const x = cx + Math.cos(a) * rx * sp.range(0.92, 1.12)
    const y = cy + Math.sin(a) * ry * sp.range(0.9, 1.12)
    bits.push(i % 4 === 0 ? diamond(x, y, sp.range(0.9, 1.3), 'class="gd-spark"') : sparkle(x, y, sp.range(7, 15), i % 2 ? '#fbf8ec' : '#d3f0da', 'class="gd-spark"'))
  }
  return g(bits)
}

const mini = (o: Man) => man(pen, o)
const note = (x: number, y: number, fill: string) =>
  `<g class="gd-note"><ellipse cx="${x}" cy="${y}" rx="5.6" ry="4.2" fill="${fill}" transform="rotate(-20 ${x} ${y})"/>` +
  `<path d="M${x + 5},${y - 1} v-22 q9,2 10,11" fill="none" stroke="${fill}" stroke-width="2.6" stroke-linecap="round"/></g>`

/** vis1 — цыганские хоры и грудастые дамские оркестры: «танго-амапа». */
function vision1(): string {
  const y = 348
  const bust = (u: number, c: string) =>
    `<circle cx="${-5.4 * u}" cy="${-68 * u}" r="${6.4 * u}" fill="${c}"/><circle cx="${5.4 * u}" cy="${-68 * u}" r="${6.4 * u}" fill="${c}"/>` +
    `<path d="M${-9 * u},${-64 * u} q${9 * u},${6 * u} ${18 * u},0" fill="none" stroke="#b9a98a" stroke-width="${0.9 * u}"/>`
  return g(
    [
      // лента с названием
      pen.poly([[226, 166], [438, 166], [450, 180], [438, 196], [226, 196], [214, 180]], { fill: C.red, j: 1.2 }),
      text(332, 188, '«ТАНГО-АМАПА»', { size: 18, fill: C.paper, ls: 0.14, weight: 700 }),
      // цыганский хор
      mini({
        x: 196, y, h: 112, coat: '#c8321f', coatD: '#9c2617', skirt: 1, wide: 1.25, hat: 'kerchief', hatC: C.ochre, arms: 'wave', look: 'right', skin: '#d9a57c',
        extra: (u) =>
          `<circle cx="${36 * u}" cy="${-104 * u}" r="${7.5 * u}" fill="${C.paper}" stroke="${C.ochre}" stroke-width="${1.6 * u}"/>` +
          `<path d="M${-16 * u},${-24 * u} h${32 * u} M${-17 * u},${-12 * u} h${34 * u}" stroke="${C.ochre}" stroke-width="${2 * u}"/>`,
      }),
      mini({
        x: 254, y, h: 122, coat: '#231f1b', coatD: '#c8321f', legs: '#231f1b', arms: 'chest', hair: C.ink, mustache: C.ink, skin: '#d9a57c',
        extra: (u) =>
          `<ellipse cx="${-2 * u}" cy="${-52 * u}" rx="${9 * u}" ry="${10.5 * u}" fill="${C.ochre}"/><ellipse cx="${1 * u}" cy="${-64 * u}" rx="${6.5 * u}" ry="${7 * u}" fill="${C.ochre}"/>` +
          `<circle cx="${-1 * u}" cy="${-55 * u}" r="${2.6 * u}" fill="#3a2618"/>` +
          `<path d="M${3 * u},${-68 * u} L${19 * u},${-88 * u}" stroke="#7a4f26" stroke-width="${3 * u}" stroke-linecap="round"/>`,
      }),
      mini({
        x: 310, y, h: 108, coat: '#d7a03a', coatD: '#a97a1f', skirt: 1, wide: 1.2, hat: 'kerchief', hatC: C.red, arms: 'front', look: 'left', skin: '#d9a57c',
        extra: (u) => `<path d="M${-15 * u},${-22 * u} h${30 * u} M${-16 * u},${-10 * u} h${32 * u}" stroke="${C.red}" stroke-width="${2 * u}"/>`,
      }),
      // дамский оркестр
      mini({
        x: 392, y, h: 116, coat: '#f3ecd8', coatD: '#d6cbb0', skirt: 0.92, wide: 1.3, hair: '#b0542e', arms: 'chest', skin: '#f0d2b4',
        extra: (u) =>
          bust(u, '#fbf6e6') +
          `<ellipse cx="${12 * u}" cy="${-74 * u}" rx="${4.6 * u}" ry="${7.4 * u}" fill="#b9813a" transform="rotate(-38 ${12 * u} ${-74 * u})"/>` +
          `<path d="M${-2 * u},${-60 * u} L${24 * u},${-90 * u}" stroke="#3a2618" stroke-width="${1.2 * u}"/>`,
      }),
      mini({
        x: 458, y, h: 122, coat: '#e7bfc8', coatD: '#c99aa5', skirt: 0.92, wide: 1.3, hair: '#3a2a1e', arms: 'front', look: 'left', skin: '#f0d2b4',
        extra: (u) =>
          bust(u, '#f5d6dc') +
          `<path d="M${-4 * u},${-86 * u} L${-22 * u},${-82 * u}" stroke="${C.ochre}" stroke-width="${2.6 * u}" stroke-linecap="round"/>` +
          `<path d="M${-22 * u},${-88 * u} L${-30 * u},${-91 * u} L${-30 * u},${-73 * u} L${-22 * u},${-76 * u}Z" fill="${C.ochre}"/>`,
      }),
      g([note(170, 228, C.paper), note(292, 214, '#f3c964'), note(360, 232, C.paper), note(494, 218, '#f3c964')]),
    ],
    'class="gd-vision"',
  )
}

/** vis2 — московская зима и чёрный длинный рысак, презрительно хрюкающий на пешеходов. */
function vision2(): string {
  const ink = '#14110f'
  const leg = (pts: Pt[]) => pen.line(pts, { stroke: ink, sw: 5, j: 0.6 }) + pen.rect(pts[2][0] - 5, pts[2][1] - 3, 10, 6, { fill: ink, j: 0.4 })
  const sp = new Pen(88)
  const flakes: string[] = []
  for (let i = 0; i < 18; i++) flakes.push(`<circle class="gd-flake" cx="${sp.range(630, 980).toFixed(0)}" cy="${sp.range(76, 250).toFixed(0)}" r="${sp.range(1.8, 3.4).toFixed(1)}" fill="#ffffff"/>`)
  return g(
    [
      // Москва в снегу
      pen.rect(900, 150, 30, 112, { fill: '#a9432e', j: 1 }),
      pen.poly([[894, 152], [936, 152], [915, 104]], { fill: '#3f6a55', j: 1 }),
      pen.rect(904, 176, 22, 5, { fill: '#f1ead6' }),
      pen.rect(940, 196, 34, 66, { fill: '#f1ead6', j: 1 }),
      pen.blob(957, 184, 17, 19, { fill: C.ochre, j: 0.8 }),
      pen.poly([[951, 170], [963, 170], [957, 152]], { fill: C.ochre, j: 0.5 }),
      pen.blob(934, 208, 9, 11, { fill: '#3f8fb0', j: 0.6 }),
      pen.blob(800, 268, 190, 15, { fill: '#eef4f2', j: 3 }),
      pen.blob(690, 262, 60, 8, { fill: '#ffffff', j: 2 }),
      g(
        [
          // рысак: длинный, чёрный
          leg([[712, 222], [694, 244], [684, 264]]),
          leg([[722, 224], [732, 246], [742, 264]]),
          leg([[782, 224], [798, 244], [790, 264]]),
          leg([[772, 226], [760, 246], [770, 264]]),
          pen.blob(748, 214, 54, 17, { fill: ink, j: 1.4 }),
          pen.poly([[700, 212], [722, 200], [698, 158], [680, 168]], { fill: ink, j: 1 }),
          pen.poly([[698, 158], [680, 170], [652, 186], [648, 174], [674, 150]], { fill: ink, j: 0.8 }),
          pen.poly([[690, 154], [698, 138], [702, 156]], { fill: ink, j: 0.4 }),
          pen.curve([[796, 206], [822, 194], [836, 214], [828, 232]], { stroke: ink, sw: 7 }),
          `<circle cx="676" cy="162" r="2.4" fill="#ffffff"/><path d="M671,158 l9,2" stroke="${ink}" stroke-width="2.4"/>`,
          // дуга и оглобля
          `<path d="M704,206 Q716,170 730,206" fill="none" stroke="${C.red}" stroke-width="5"/>`,
          pen.line([[726, 210], [822, 238]], { stroke: C.ochre, sw: 3, j: 0.5 }),
          // презрительное «хрю» в сторону пешехода
          pen.blob(640, 190, 10, 7, { fill: '#ffffff', op: 0.9, j: 1 }),
          pen.blob(626, 198, 7, 5, { fill: '#ffffff', op: 0.75, j: 1 }),
          // сани
          `<path d="M812,262 H920 M812,262 q-16,-2 -13,-20" fill="none" stroke="${C.ochre}" stroke-width="4.5" stroke-linecap="round"/>`,
          pen.poly([[822, 238], [912, 238], [918, 256], [816, 256]], { fill: '#7d2a1e', j: 1 }),
          pen.poly([[894, 212], [914, 212], [914, 240], [894, 240]], { fill: '#7d2a1e', j: 1 }),
          mini({ x: 838, y: 252, h: 66, sit: true, look: 'left', coat: '#22364a', coatD: '#17283a', wide: 1.5, hat: 'bowler', hatC: '#17283a', beard: '#3a2618' }),
          mini({ x: 876, y: 250, h: 68, sit: true, look: 'left', coat: '#6a4526', coatD: '#4a2f18', wide: 1.3, hat: 'bowler', hatC: ink, mustache: '#9da3a3' }),
          pen.line([[826, 214], [700, 176]], { stroke: ink, sw: 1.6, j: 0.5 }),
        ],
        'class="gd-trot"',
      ),
      // пешеход шарахается
      mini({ x: 640, y: 264, h: 54, lean: -16, arms: 'wave', look: 'right', coat: '#7c6a58', coatD: '#5a4c3e', hat: 'cap', hatC: '#2a2420' }),
      g(flakes),
    ],
    'class="gd-vision"',
  )
}

/** vis3 — оранжевые упоительно дорогие кальсоны, лакейская преданность и поездка в Канны. */
function vision3(): string {
  const frond = (d: string, c: string) => `<path d="${d}" fill="${c}"/>`
  const orange = '#f08a24'
  return g(
    [
      // море, солнце, песок
      `<circle cx="1296" cy="262" r="30" fill="#f6cf62"/>`,
      pen.poly([[1104, 262], [1440, 262], [1446, 334], [1098, 334]], { fill: '#3a8fb4', j: 2 }),
      `<path d="M1250,278 q12,-7 24,0 t24,0 M1362,282 q12,-7 24,0 t24,0 M1180,318 q12,-7 24,0 M1404,316 q12,-7 24,0" fill="none" stroke="#bfe3ee" stroke-width="3" stroke-linecap="round"/>`,
      text(1338, 314, 'CANNES', { size: 24, fill: C.paper, ls: 0.3, weight: 700 }),
      pen.poly([[1092, 330], [1452, 330], [1444, 352], [1100, 352]], { fill: '#ecdcaa', j: 2 }),
      // пальма
      pen.poly([[1120, 350], [1138, 350], [1152, 226], [1142, 224]], { fill: '#8a5a34', j: 1.2 }),
      ...[262, 296, 326].map((py) => pen.line([[1126, py], [1144, py - 3]], { stroke: '#5f3d22', sw: 2.4, j: 0.4 })),
      frond('M1147,226 q-52,-34 -84,6 q44,-16 84,-6z', '#3f8f5a'),
      frond('M1147,226 q-30,-56 -72,-40 q46,2 72,40z', '#2f7448'),
      frond('M1147,226 q10,-58 54,-52 q-40,14 -54,52z', '#3f8f5a'),
      frond('M1147,226 q48,-40 86,-8 q-46,-10 -86,8z', '#2f7448'),
      frond('M1147,226 q46,4 60,44 q-28,-30 -60,-44z', '#3f8f5a'),
      frond('M1147,226 q-40,10 -50,48 q22,-32 50,-48z', '#2f7448'),
      // лакейская преданность: поднос с шампанским
      mini({
        x: 1200, y: 350, h: 112, coat: '#1a1714', coatD: '#0f0d0b', legs: '#1a1714', lean: 8, look: 'right', arms: 'wave', hair: C.ink, skin: '#e7c3a0',
        extra: (u) =>
          `<path d="M${-3.4 * u},${-81 * u} L${3.4 * u},${-81 * u} L${1.2 * u},${-60 * u} L${-1.2 * u},${-60 * u}Z" fill="#fbf8ec"/>` +
          `<path d="M${-3 * u},${-80 * u} l${3 * u},${1.8 * u} l${3 * u},${-1.8 * u} v${3.6 * u} l${-3 * u},${-1.8 * u} l${-3 * u},${1.8 * u}z" fill="${C.ink}"/>` +
          `<ellipse cx="${30 * u}" cy="${-105 * u}" rx="${15 * u}" ry="${2.6 * u}" fill="#dfe6e2"/>` +
          `<rect x="${24 * u}" y="${-124 * u}" width="${5.4 * u}" height="${18 * u}" fill="#3f6a55"/><rect x="${25.4 * u}" y="${-131 * u}" width="${2.6 * u}" height="${8 * u}" fill="#3f6a55"/>` +
          `<rect x="${24 * u}" y="${-119 * u}" width="${5.4 * u}" height="${5 * u}" fill="${C.ochre}"/>` +
          `<path d="M${35 * u},${-116 * u} h${7 * u} l${-2.4 * u},${7 * u} h${-2.2 * u}z M${38.5 * u},${-109 * u} v${3.4 * u}" fill="#fbf8ec" stroke="#fbf8ec" stroke-width="${0.8 * u}"/>` +
          `<circle cx="${29 * u}" cy="${-101 * u}" r="${3.5 * u}" fill="#fbf8ec"/><circle cx="${-15 * u}" cy="${-47 * u}" r="${3.5 * u}" fill="#fbf8ec"/>`,
      }),
      // кальсоны — оранжевые, упоительно дорогие
      g(
        [
          pen.line([[1392, 150], [1392, 168]], { stroke: C.paper, sw: 2, j: 0.3 }),
          pen.poly([[1360, 168], [1426, 168], [1434, 262], [1406, 264], [1396, 198], [1386, 264], [1356, 262]], { fill: orange, j: 1.4 }),
          pen.rect(1359, 166, 68, 11, { fill: '#d86f12', j: 0.8 }),
          pen.rect(1356, 252, 31, 10, { fill: '#d86f12', j: 0.8 }),
          pen.rect(1404, 254, 31, 10, { fill: '#d86f12', j: 0.8 }),
          `<circle cx="1393" cy="185" r="2.4" fill="#fbf8ec"/><circle cx="1394" cy="195" r="2.4" fill="#fbf8ec"/>`,
          // ярлык с ценой
          pen.line([[1360, 174], [1338, 190]], { stroke: C.paper, sw: 1.6, j: 0.3 }),
          pen.poly([[1316, 186], [1344, 180], [1348, 202], [1320, 208]], { fill: C.paper, j: 0.8 }),
          text(1332, 201, '!!!', { size: 13, fill: C.red, ls: 0.04, weight: 700, rot: -12 }),
        ],
        'class="gd-pants"',
      ),
    ],
    'class="gd-vision"',
  )
}

function visions(): string {
  const wisp = (d: string) => `<path class="gd-wisp" d="${d}" fill="none" stroke="${SMOKE}" stroke-width="5" stroke-linecap="round" opacity=".42"/>`
  return [
    // дым поднимается от головы мечтателя
    wisp('M606,650 C540,600 480,520 420,400'),
    wisp('M612,646 C640,560 760,470 790,330'),
    wisp('M620,650 C760,600 1020,520 1170,400'),
    g([smoke(332, 256, 196, 124, 3), vision1(), glitter(332, 256, 196, 124, 5)], 'class="gd-v1" transform="translate(30 0)"'),
    g([smoke(800, 180, 204, 122, 7), vision2(), glitter(800, 180, 204, 122, 9)], 'class="gd-v2"'),
    g([smoke(1272, 256, 200, 124, 11), vision3(), glitter(1272, 256, 200, 124, 13)], 'class="gd-v3" transform="translate(-34 0)"'),
  ].join('')
}

// ───────────── люди ─────────────

const IPP_AT: Pt = [612, 914]
const BEZ_UP: Pt = [934, 926]

function people(): string {
  const dreamer = g(ippolit(pen, { x: IPP_AT[0], y: IPP_AT[1], h: 250, hat2: true, look: 'right', arms: 'chest' }), 'class="gd-ipp"')
  // мастер спит в тулупе поперёк дорожки
  const asleep = g(
    g(
      bezenchuk(pen, {
        x: 0,
        y: 0,
        tulup: true,
        arms: 'front',
        extra: (u) =>
          `<rect x="${-6.4 * u}" y="${-96 * u}" width="${12.8 * u}" height="${5.6 * u}" fill="#dfb592"/>` +
          `<path d="M${-4.6 * u},${-93 * u} q${1.8 * u},${1.6 * u} ${3.6 * u},0 M${1 * u},${-93 * u} q${1.8 * u},${1.6 * u} ${3.6 * u},0" fill="none" stroke="${C.ink}" stroke-width="${0.7 * u}" stroke-linecap="round"/>`,
      }),
      'transform="translate(706 950) rotate(90)"',
    ),
    'class="who bez-sleep"',
  )
  const awake = g(bezenchuk(pen, { x: BEZ_UP[0], y: BEZ_UP[1], tulup: true, arms: 'chest' }), 'class="who bez-up"')
  return dreamer + asleep + awake
}

/** Мятный лунный контур на фигурах, кустах и скамьях (луна низко справа). */
function moonRim(): string {
  const mint = '#bfe6cc'
  const rim = (pts: Pt[], sw = 3.4, op = 0.62) => pen.curve(pts, { stroke: mint, sw, op })
  return g(
    [
      // Ипполит Матвеевич
      g([rim([[633, 662], [639, 676], [636, 694]]), rim([[641, 714], [644, 766], [643, 820]]), rim([[634, 826], [635, 866], [634, 902]], 3, 0.5)], 'class="gd-ipp"'),
      // парочки и кусты — одинаково
      rim([[300, 742], [326, 790], [318, 830]]),
      rim([[516, 790], [542, 838], [534, 876]]),
      rim([[1356, 760], [1382, 806], [1374, 846]]),
      rim([[1138, 794], [1165, 846], [1157, 888]]),
      // мастер
      g(rim([[760, 909], [826, 907], [890, 910]]), 'class="who bez-sleep"'),
      g([rim([[968, 744], [972, 810], [974, 874]]), rim([[952, 700], [958, 716], [954, 734]])], 'class="who bez-up"'),
    ],
    'class="moon"',
  )
}

/** Пар от дыхания, глаза мастера — поверх ночного затемнения. */
function nightLife(): string {
  const puff = (x: number, y: number, r: number, cls: string) => `<circle class="gd-breath ${cls}" cx="${x}" cy="${y}" r="${r}" fill="#eef4f2"/>`
  return [
    // парочки дышат — кусты нет
    puff(270, 770, 7, ''),
    puff(1300, 784, 7, 'b2'),
    puff(940, 690, 5, 'b3'),
    g([puff(962, 912, 8, ''), puff(970, 904, 6, 'b2')], 'class="who bez-sleep"'),
    g(bezEyes(BEZ_UP[0], BEZ_UP[1], 226, 0), 'class="who bez-up eyes"'),
  ].join('')
}

const svg = [
  `<defs><linearGradient id="gd-glow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--glow);stop-opacity:0"/>` +
    `<stop offset="1" style="stop-color:var(--glow);stop-opacity:1"/></linearGradient></defs>`,
  `<style>${css}</style>`,
  sky(),
  tree(330, 704, 330, 0.8, true, '#16221f'),
  tree(1010, 704, 300, 0.7, false, '#16221f'),
  tree(1380, 704, 360, 0.85, true, '#16221f'),
  fence(),
  ground(),
  // дальняя скамья с парочкой и кусты у ограды
  bush(440, 742, 0.62, 3),
  bench(826, 746, 0.6),
  couple(826, 746, 0.6, '#b6452f', 21),
  bush(1004, 752, 0.66, 5),
  bush(1330, 748, 0.7, 7),
  tree(432, 812, 520, 1.1),
  tree(1166, 790, 540, 1.1, true),
  // левая скамья: парочка и — для сравнения — куст
  bench(140, 846),
  couple(140, 846, 1, '#c9952f', 31),
  bush(470, 890, 1, 11),
  // правая скамья
  bush(1090, 900, 1.05, 13),
  bench(1196, 862),
  couple(1196, 862, 1, '#b6452f', 41),
  people(),
  tree(64, 1010, 760, 1.7),
  tree(1548, 1010, 800, 1.8, true),
  `<rect class="shade" width="${W}" height="${H}"/>`,
  puddles(),
  moonRim(),
  nightLife(),
  visions(),
  ...[40, 380, 1130, 1420].map((x, i) =>
    g([0, 1, 2, 3, 4].map((k) => pen.line([[x + k * 9, 1004], [x + k * 9 + pen.j(14), 1004 - 28 - pen.rnd() * 44 - (i % 3) * 8]], { stroke: C.ink, sw: 4 }))),
  ),
].join('')

export const garden: SceneDef = {
  id: 'garden',
  title: 'Городской сад',
  size: [W, H],
  svg,
  views: {
    wide: [0, 0, W, H],
    dream: [110, 20, 1380, 480],
    vis1: [148, 110, 430, 300],
    vis2: [585, 40, 430, 300],
    vis3: [1022, 110, 430, 300],
    bez: [540, 650, 540, 350],
    bench: [100, 650, 500, 330],
  },
  hotspots: {
    vis1: [362, 256],
    vis2: [800, 180],
    vis3: [1238, 256],
  },
}
