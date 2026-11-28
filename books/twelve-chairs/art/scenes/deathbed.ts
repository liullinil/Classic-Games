// Комната тёщи (глава II). Клавдия Ивановна на высоких подушках, в чепце «интенсивно
// абрикосового цвета», под стёганым фиолетовым одеялом; у изголовья керосиновая лампа.
//
// Освещение: evening — полумрак, свет из окна;  night — горит керосиновая лампа.
// Флаги:  kl=back|side|rave|up|blue|dead (без флага — back);
//         ipp=stand|sit (без флага Ипполита Матвеевича нет);  kuz=1 — мадам Кузнецова в дверях;
//         pince=floor — пенсне лежит на полу (Ипполит Матвеевич без него), его можно поднять: предмет pince.
// Эффекты: tear — слеза «словно ртуть»; hand — рука описывает полукруг и падает на одеяло;
//          pince — пенсне, «мелькнув у колен золотой дужкой», летит на пол.

import { C, Pen, g, type Pt } from '../../../../src/art/kit'
import type { SceneDef } from '../../../../src/engine/types'
import { IPP, ippolit } from '../people'

const W = 1600
const H = 1000
const FLOOR = 770 // стена встречается с полом
const pen = new Pen(19270415)

/** Точки, от которых считается всё остальное. */
const LAMP: Pt = [1362, 500] // огонь лампы
const HEAD_BACK: Pt = [1080, 540] // голова на подушке, лицом вверх
const HEAD_UP: Pt = [1108, 492] // голова «высоко на подушках»
const SHOULDER: Pt = [1012, 600] // плечо руки, которая хватает Ипполита Матвеевича

/** Цвета мадам Кузнецовой — как на её портрете. */
const KUZ = { dress: '#8a5a52', dressD: '#6b423c', apron: '#f1ead8', kerchief: '#3d5a6c', knot: '#2f4757', dots: '#f1ead8', skin: '#ebc8a8' }

const css = `
.sc-deathbed{--win:#b9c8d7;--win2:#d9b3a2;--px:443px;--py:372px}
.sc-deathbed[data-time="night"]{--win:#17283c;--win2:#1d3142}
.sc-deathbed[data-f-ipp="sit"]{--px:598px;--py:456px}
.sc-deathbed .win{fill:var(--win);transition:fill 1.2s}
.sc-deathbed .win2{fill:var(--win2);transition:fill 1.2s}
.sc-deathbed .shade{mix-blend-mode:multiply;transition:opacity 1.2s}
.sc-deathbed .night{opacity:0;transition:opacity 1.2s}
.sc-deathbed[data-time="night"] .night{opacity:1}
.sc-deathbed .eve{transition:opacity 1.2s}
.sc-deathbed[data-time="night"] .eve{opacity:0}
.sc-deathbed .who{display:none}
.sc-deathbed:not([data-f-kl]) .kl-back,.sc-deathbed[data-f-kl="back"] .kl-back,.sc-deathbed[data-f-kl="side"] .kl-side,
.sc-deathbed[data-f-kl="rave"] .kl-rave,.sc-deathbed[data-f-kl="up"] .kl-up,.sc-deathbed[data-f-kl="blue"] .kl-up,
.sc-deathbed[data-f-kl="dead"] .kl-dead,.sc-deathbed[data-f-kl="rave"] .kl-arm,.sc-deathbed[data-f-kl="up"] .kl-arm,
.sc-deathbed[data-f-kl="blue"] .kl-arm,.sc-deathbed[data-f-kl="dead"] .kl-arm,
.sc-deathbed[data-f-ipp="stand"] .ipp-stand,.sc-deathbed[data-f-ipp="sit"] .ipp-sit,.sc-deathbed[data-f-kuz="1"] .kuz{display:inline}
.sc-deathbed[data-f-pince="floor"] .ipp-stand,.sc-deathbed[data-f-pince="floor"] .ipp-sit{display:none}
.sc-deathbed[data-f-pince="floor"][data-f-ipp="stand"] .ipp-stand-np,.sc-deathbed[data-f-pince="floor"][data-f-ipp="sit"] .ipp-sit-np{display:inline}
.sc-deathbed[data-f-pince="floor"] .pince-floor{display:inline;animation:db-appear .25s 1.55s both}
@keyframes db-appear{from{opacity:0}to{opacity:1}}
.sc-deathbed .pince-floor-in{transform:translate(calc(var(--px) + 110px),914px) rotate(-16deg)}
.sc-deathbed .blueface{opacity:0;transition:opacity 2.6s ease}
.sc-deathbed[data-f-kl="blue"] .blueface{opacity:1}
.sc-deathbed .rv{animation:db-rave 1.25s ease-in-out infinite alternate}
@keyframes db-rave{from{transform:rotate(60deg)}to{transform:rotate(97deg)}}
.sc-deathbed .kl-arm-in{transform-origin:${SHOULDER[0]}px ${SHOULDER[1]}px;transform:rotate(var(--rest,-15deg))}
.sc-deathbed[data-f-kl="blue"] .kl-arm-in,.sc-deathbed[data-f-kl="dead"] .kl-arm-in{--rest:-23deg}
.sc-deathbed[data-f-kl="rave"] .kl-arm-in{animation:db-thirst 1.7s ease-in-out infinite alternate}
@keyframes db-thirst{0%{transform:rotate(22deg)}40%{transform:rotate(44deg)}55%{transform:rotate(38deg)}70%{transform:rotate(47deg)}100%{transform:rotate(28deg)}}
.fx-hand .sc-deathbed .kl-arm-in,.sc-deathbed.fx-hand .kl-arm-in{animation:db-hand 2s cubic-bezier(.3,0,.35,1) both}
@keyframes db-hand{0%{transform:rotate(var(--rest,-15deg))}28%{transform:rotate(78deg)}50%{transform:rotate(27deg)}57%{transform:rotate(33deg)}64%{transform:rotate(26deg)}72%{transform:rotate(30deg)}100%{transform:rotate(-23deg)}}
.fx-hand .sc-deathbed .kl-up,.sc-deathbed.fx-hand .kl-up{animation:db-lunge 2s ease-in-out both}
@keyframes db-lunge{0%,100%{transform:translate(0,0)}34%,62%{transform:translate(-15px,5px)}}
.sc-deathbed .tear{opacity:0}
.fx-tear .sc-deathbed .tear,.sc-deathbed.fx-tear .tear{animation:db-tear 2.4s ease-in both}
@keyframes db-tear{0%{opacity:0;transform:translate(0,0)}14%{opacity:1;transform:translate(1px,0)}80%{opacity:1;transform:translate(36px,7px)}100%{opacity:0;transform:translate(44px,9px)}}
.sc-deathbed .pince{opacity:0;transform:translate(var(--px),var(--py))}
.fx-pince .sc-deathbed .pince,.sc-deathbed.fx-pince .pince{animation:db-pince 1.7s cubic-bezier(.45,0,.9,.55) both}
@keyframes db-pince{0%{opacity:1;transform:translate(var(--px),var(--py)) rotate(0)}66%{opacity:1;transform:translate(calc(var(--px) + 80px),908px) rotate(210deg)}
76%{opacity:1;transform:translate(calc(var(--px) + 96px),880px) rotate(280deg)}88%{opacity:1;transform:translate(calc(var(--px) + 108px),912px) rotate(338deg)}
93%{opacity:1;transform:translate(calc(var(--px) + 110px),914px) rotate(344deg)}100%{opacity:0;transform:translate(calc(var(--px) + 110px),914px) rotate(344deg)}}
.sc-deathbed .glint{opacity:0;transform:translate(calc(var(--px) + 30px),764px)}
.fx-pince .sc-deathbed .glint,.sc-deathbed.fx-pince .glint{animation:db-glint 1.7s ease-out both}
@keyframes db-glint{0%,30%{opacity:0;transform:translate(calc(var(--px) + 30px),764px) scale(.3)}44%{opacity:1;transform:translate(calc(var(--px) + 30px),764px) scale(1.5)}
58%{opacity:0;transform:translate(calc(var(--px) + 30px),764px) scale(.4)}66%{opacity:0;transform:translate(calc(var(--px) + 82px),908px) scale(.3)}
72%{opacity:1;transform:translate(calc(var(--px) + 82px),908px) scale(1.2)}100%{opacity:0;transform:translate(calc(var(--px) + 82px),908px) scale(.3)}}
.sc-deathbed .flame{transform-box:fill-box;transform-origin:50% 100%;animation:db-flame .38s ease-in-out infinite alternate}
@keyframes db-flame{from{transform:scale(1,1)}to{transform:scale(.86,1.16)}}
.sc-deathbed .halo{animation:db-halo 3.1s ease-in-out infinite alternate}
@keyframes db-halo{from{opacity:.82}to{opacity:1}}
.sc-deathbed .votive{animation:db-halo 1.7s ease-in-out infinite alternate}
.sc-deathbed .mote{animation:db-mote 9s linear infinite}
.sc-deathbed .mote:nth-child(2n){animation-duration:12s;animation-delay:-4s}
.sc-deathbed .mote:nth-child(3n){animation-duration:15s;animation-delay:-9s}
@keyframes db-mote{0%{opacity:0;transform:translate(0,0)}15%{opacity:.8}85%{opacity:.6}100%{opacity:0;transform:translate(-46px,-90px)}}
.sc-deathbed .kz-wave{animation:db-kzw 1.1s ease-in-out infinite alternate}
@keyframes db-kzw{from{transform:rotate(-1.5deg)}to{transform:rotate(2.5deg)}}
.sc-deathbed .kz-point{animation:db-kzp 1.6s ease-in-out infinite}
@keyframes db-kzp{0%,100%{transform:rotate(0)}50%{transform:rotate(-4deg)}}
`

/** Затемнить цвет: фигура против света. */
function tone(hex: string, t: number): string {
  const a = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))
  const b = [0x1c, 0x1e, 0x2c]
  return '#' + a.map((v, i) => Math.round(v + (b[i] - v) * t).toString(16).padStart(2, '0')).join('')
}

// ───────────── комната ─────────────

function room(): string {
  const planks = [812, 862, 926].map((y, i) => pen.line([[-10, y], [800, y + pen.j(3)], [W + 10, y]], { stroke: i % 2 ? '#6f4d2f' : '#7c5835', sw: 3, j: 1.5 }))
  return g([
    `<rect x="0" y="0" width="${W}" height="${FLOOR}" fill="url(#db-wall)"/>`,
    pen.rect(-10, -8, W + 20, 44, { fill: '#e2d6b8', j: 1.5 }),
    pen.rect(-10, 34, W + 20, 8, { fill: '#a98f86', j: 1 }),
    pen.rect(-10, FLOOR - 30, W + 20, 32, { fill: '#4f3a2b', j: 1.5 }),
    pen.rect(-10, FLOOR, W + 20, 250, { fill: '#8a623c', j: 2 }),
    ...planks,
    // половик у кровати
    pen.blob(850, 916, 330, 48, { fill: '#7a3b33', j: 4 }),
    pen.blob(850, 916, 290, 36, { fill: 'none', stroke: '#c9a26a', sw: 4, j: 3 }),
    pen.blob(850, 916, 300, 40, { fill: 'url(#hatch-fine)', op: 0.12, j: 3 }),
  ])
}

/** Дверной проём и распахнутая створка (сам свет из проёма — в слое света). */
function doorFrame(): string {
  return g([
    pen.rect(30, 30, 270, FLOOR - 28, { fill: '#e2d6b8', j: 1.5 }),
    pen.rect(48, 50, 234, FLOOR - 48, { fill: '#3a2c22' }),
    pen.poly([[-40, 34], [48, 50], [48, FLOOR + 2], [-40, FLOOR + 22]], { fill: '#cdbf9c', j: 1.2 }),
    pen.poly([[-30, 80], [34, 88], [34, 380], [-30, 384]], { fill: 'none', stroke: '#a99a76', sw: 4, j: 1 }),
    pen.poly([[-30, 430], [34, 430], [34, 730], [-30, 744]], { fill: 'none', stroke: '#a99a76', sw: 4, j: 1 }),
  ], 'transform="translate(30 0)"')
}

function windowWall(): string {
  const x = 716
  const y = 110
  const w = 184
  const h = 300
  return g([
    pen.rect(x - 14, y - 14, w + 28, h + 28, { fill: '#e2d6b8' }),
    pen.rect(x, y, w, h, { cls: 'win', fill: '' }),
    pen.rect(x, y + h * 0.66, w, h * 0.34, { cls: 'win2', fill: '' }),
    pen.line([[x + 150, y + h], [x + 118, y + 150], [x + 40, y + 60]], { stroke: '#2a3340', sw: 4 }),
    pen.line([[x + 116, y + 148], [x + 152, y + 96]], { stroke: '#2a3340', sw: 3 }),
    pen.line([[x + w / 2, y], [x + w / 2, y + h]], { stroke: '#e2d6b8', sw: 9, j: 0.6 }),
    pen.line([[x, y + h * 0.36], [x + w, y + h * 0.36]], { stroke: '#e2d6b8', sw: 9, j: 0.6 }),
    // кружевные занавески
    pen.poly([[x - 10, y - 8], [x + 70, y - 8], [x + 40, y + 150], [x + 14, y + h + 8], [x - 10, y + h + 8]], { fill: '#f6f1e3', op: 0.9 }),
    pen.poly([[x + w + 10, y - 8], [x + w - 70, y - 8], [x + w - 40, y + 150], [x + w - 14, y + h + 8], [x + w + 10, y + h + 8]], { fill: '#f6f1e3', op: 0.9 }),
    pen.poly([[x - 10, y - 8], [x + 70, y - 8], [x + 40, y + 150], [x + 14, y + h + 8], [x - 10, y + h + 8]], { fill: 'url(#dots-fine)', op: 0.12 }),
    pen.poly([[x + w + 10, y - 8], [x + w - 70, y - 8], [x + w - 40, y + 150], [x + w - 14, y + h + 8], [x + w + 10, y + h + 8]], { fill: 'url(#dots-fine)', op: 0.12 }),
    pen.rect(x - 24, y - 26, w + 48, 20, { fill: '#8a5a52' }),
    pen.rect(x - 26, y + h + 14, w + 52, 14, { fill: '#d6caa8' }),
  ])
}

/** Киот в углу: лампадка теплится. */
function iconCorner(): string {
  return g(
    [
    pen.poly([[1462, 250], [1590, 236], [1590, 252], [1462, 266]], { fill: '#5d4630' }),
    pen.poly([[1482, 108], [1566, 100], [1566, 236], [1482, 246]], { fill: '#c9a24a' }),
    pen.poly([[1494, 122], [1554, 116], [1554, 224], [1494, 232]], { fill: '#5a3d2a' }),
    pen.blob(1524, 158, 15, 18, { fill: '#d9b98a', j: 1 }),
    pen.blob(1524, 158, 24, 26, { fill: 'none', stroke: '#e5c66a', sw: 3, j: 1 }),
    pen.poly([[1500, 228], [1548, 222], [1540, 184], [1508, 186]], { fill: '#7a2f28' }),
    pen.line([[1512, 262], [1522, 300]], { stroke: '#b98b3a', sw: 2 }),
    pen.line([[1540, 260], [1530, 300]], { stroke: '#b98b3a', sw: 2 }),
    ],
    'transform="translate(-56 0)"',
  )
}

/** Стул у постели. */
function chair(): string {
  const wood = '#4a3324'
  return g([
    pen.line([[512, 802], [506, 930]], { stroke: wood, sw: 12, j: 1 }),
    pen.line([[640, 802], [646, 930]], { stroke: wood, sw: 12, j: 1 }),
    pen.line([[510, 874], [644, 874]], { stroke: wood, sw: 7, j: 1 }),
    pen.line([[510, 800], [498, 566]], { stroke: wood, sw: 13, j: 1 }),
    pen.blob(498, 560, 11, 14, { fill: wood, j: 1 }),
    pen.rect(496, 786, 160, 18, { fill: wood, j: 1.2 }),
  ])
}

// ───────────── кровать ─────────────

function bedBack(): string {
  const iron = '#2c2828'
  const knob = (x: number, y: number, r = 14) => pen.blob(x, y, r, r, { fill: '#c9a24a', j: 1 }) + `<circle cx="${x - r * 0.3}" cy="${y - r * 0.35}" r="${r * 0.28}" fill="#f1dc9a"/>`
  return g([
    // дальние стойки и перекладины спинок
    pen.line([[572, 480], [572, 780]], { stroke: '#1f1c1c', sw: 12 }),
    pen.line([[1262, 316], [1262, 780]], { stroke: '#1f1c1c', sw: 12 }),
    ...[520, 580].map((y) => pen.line([[546, y + 18], [572, y]], { stroke: iron, sw: 6 })),
    ...[372, 452, 532].map((y) => pen.line([[1226, y + 16], [1262, y]], { stroke: iron, sw: 6 })),
    knob(572, 470, 11),
    knob(1262, 304, 11),
    // тень под кроватью и туфли
    pen.rect(552, 696, 676, 100, { fill: '#1c1613', op: 0.5, j: 2 }),
    pen.poly([[690, 786], [736, 782], [742, 796], [688, 798]], { fill: '#b9644f' }),
    pen.poly([[750, 790], [794, 784], [802, 798], [748, 800]], { fill: '#b9644f' }),
    // ближние стойки
    pen.line([[546, 500], [546, 806]], { stroke: iron, sw: 14 }),
    pen.line([[1226, 332], [1226, 806]], { stroke: iron, sw: 14 }),
    knob(546, 488),
    knob(1226, 320),
    // рама, матрас в полоску, простыня
    pen.rect(540, 676, 692, 24, { fill: iron, j: 1.5 }),
    pen.rect(552, 630, 672, 50, { fill: '#d8ccb0', j: 1.5 }),
    ...[590, 650, 710, 770, 830, 890, 950, 1010, 1070, 1130, 1190].map((x) => pen.line([[x, 634], [x, 676]], { stroke: '#9c5a4a', sw: 4, j: 0.6 })),
    pen.rect(556, 618, 664, 20, { fill: '#f4efe2', j: 1.5 }),
    // высокие подушки
    g([pen.blob(1150, 540, 68, 104, { fill: '#f4efe2', j: 3 }), pen.blob(1150, 540, 56, 90, { fill: 'none', stroke: '#d9d0bb', sw: 2, j: 3 })], 'transform="rotate(-10 1150 540)"'),
    pen.blob(1096, 612, 122, 40, { fill: '#fbf7ec', j: 3 }),
    pen.curve([[996, 622], [1060, 640], [1140, 640], [1200, 620]], { stroke: '#d9d0bb', sw: 2.4 }),
  ])
}

/** Стёганое фиолетовое одеяло. */
function quilt(): string {
  const shape: Pt[] = [
    [566, 622], [600, 590], [640, 574], [720, 548], [810, 528], [890, 540], [960, 566], [1006, 594],
    [1018, 640], [1012, 700], [950, 716], [870, 704], [790, 722], [700, 706], [620, 720], [566, 700],
  ]
  return g([
    pen.poly(shape, { fill: 'url(#db-quilt)', j: 2 }),
    pen.poly([[566, 650], [1016, 650], [1012, 700], [950, 716], [870, 704], [790, 722], [700, 706], [620, 720], [566, 700]], { fill: '#2a1a3c', op: 0.22, j: 2 }),
    pen.poly([[600, 590], [640, 574], [720, 548], [810, 528], [890, 540], [960, 566], [1006, 594], [940, 588], [850, 566], [760, 572], [660, 598]], { fill: '#ffffff', op: 0.1, j: 2 }),
    // отогнутый край простыни
    pen.poly([[952, 560], [1008, 590], [1020, 638], [988, 632], [972, 596], [938, 574]], { fill: '#f4efe2', j: 1.5 }),
    pen.curve([[944, 572], [976, 596], [990, 632]], { stroke: '#d9d0bb', sw: 2 }),
  ])
}

// ───────────── Клавдия Ивановна ─────────────

interface Face {
  skin: string
  skinD: string
  eye: 'up' | 'closed' | 'stern' | 'wide'
  mouth: 'flat' | 'down' | 'open'
  tear?: boolean
}

/** Голова в профиль (смотрит влево, если стоять прямо); начало координат — середина головы. */
function klHead(f: Face): string {
  const cap = C.apricot
  const capD = '#d7822f'
  const capL = '#fbd9ae'
  const grey = '#a39a8c'
  const line = (pts: Pt[], stroke: string, sw: number, op = 1) => pen.curve(pts, { stroke, sw, op })
  const parts: string[] = []
  // ночная сорочка: плечо и грудь уходят под одеяло
  parts.push(pen.poly([[-36, 84], [34, 80], [56, 124], [52, 210], [-58, 210], [-60, 124]], { fill: '#f1ebdb', stroke: '#cfc5ac', sw: 2.4, j: 1.5 }))
  parts.push(line([[-20, 110], [-10, 160], [-14, 204]], '#d9d0bb', 2))
  // лицо
  parts.push(
    pen.poly(
      [
        [-16, -50], [-33, -34], [-38, -18], [-35, -9], [-46, 1], [-61, 12], [-47, 19], [-43, 25], [-37, 29], [-43, 34],
        [-37, 40], [-41, 50], [-31, 60], [-12, 66], [-2, 76], [26, 78], [32, 44], [38, 6], [30, -36], [6, -54],
      ],
      { fill: f.skin, stroke: f.skinD, sw: 1.8, j: 0.8 },
    ),
  )
  parts.push(pen.blob(-17, 62, 19, 9, { fill: f.skinD, j: 0.8 }))
  parts.push(pen.blob(-16, 22, 12, 9, { fill: '#d98a72', op: f.skin === '#e7c3a0' ? 0.3 : 0.08, j: 0.8 }))
  // оборка сорочки у шеи
  for (const [x, y] of [[-10, 82], [4, 86], [18, 85], [30, 80]] as Pt[]) parts.push(pen.blob(x, y, 10, 8, { fill: '#fbf7ec', j: 0.8 }))
  // глаз
  parts.push(pen.blob(-26, -9, 14, 10, { fill: f.skinD, op: 0.5, j: 0.6 }))
  if (f.eye === 'closed') {
    parts.push(line([[-38, -10], [-26, -3], [-14, -10]], C.ink2, 3))
    for (const x of [-33, -27, -21]) parts.push(pen.line([[x, -5], [x - 1.5, 0]], { stroke: C.ink2, sw: 1.6, j: 0.2 }))
  } else {
    const white: Record<string, Pt[]> = {
      up: [[-38, -9], [-28, -17], [-16, -13], [-14, -7], [-25, -2]],
      stern: [[-37, -9], [-28, -14], [-16, -12], [-15, -7], [-25, -4]],
      wide: [[-40, -9], [-28, -21], [-14, -13], [-14, -4], [-26, 1]],
    }
    parts.push(pen.poly(white[f.eye], { fill: '#fbf7ec', j: 0.4 }))
    const px = f.eye === 'wide' ? -28 : -32
    const py = f.eye === 'up' ? -10.6 : -9.4
    const pr = f.eye === 'wide' ? 3.1 : 4.1
    parts.push(`<circle cx="${px}" cy="${py}" r="${pr}" fill="${C.ink}"/><circle cx="${px - 1.2}" cy="${py - 1.4}" r="1.2" fill="#fff"/>`)
    if (f.eye === 'stern') parts.push(pen.poly([[-40, -11], [-28, -19], [-14, -14], [-15, -10], [-28, -14]], { fill: f.skinD, j: 0.4 }))
    parts.push(line([[-39, -9.5], [-28, f.eye === 'wide' ? -22 : f.eye === 'stern' ? -15 : -18], [-14, -13]], C.ink2, 2.6))
  }
  parts.push(line([[-36, -5], [-25, 0], [-14, -5]], f.skinD, 2))
  // бровь
  const brow: Record<string, Pt[]> = {
    up: [[-40, -22], [-28, -27], [-15, -24]],
    closed: [[-40, -21], [-28, -24], [-15, -22]],
    stern: [[-42, -15], [-30, -22], [-15, -28]],
    wide: [[-40, -28], [-28, -34], [-15, -30]],
  }
  parts.push(line(brow[f.eye], '#8f8478', 5))
  // нос и складки
  parts.push(pen.blob(-48.5, 15.5, 2.8, 1.9, { fill: '#7a4a3a', j: 0.2 }))
  parts.push(line([[-45, 8], [-41, 13], [-43, 19]], f.skinD, 2))
  parts.push(line([[-40, 14], [-33, 25], [-33, 38]], f.skinD, 2))
  parts.push(line([[-12, 32], [-17, 42], [-24, 50]], f.skinD, 1.8, 0.8))
  for (const [x1, y1, x2, y2] of [[-13, -11, -6, -15], [-12, -8, -5, -8], [-13, -5, -7, -1]]) parts.push(pen.line([[x1, y1], [x2, y2]], { stroke: f.skinD, sw: 1.5, j: 0.2 }))
  parts.push(line([[-31, -31], [-24, -34], [-16, -33]], f.skinD, 1.6, 0.8))
  // рот
  if (f.mouth === 'open') {
    parts.push(pen.poly([[-43, 28], [-35, 28], [-33, 34], [-42, 36]], { fill: '#5a2018', j: 0.4 }))
  } else {
    parts.push(line(f.mouth === 'down' ? [[-44, 29], [-38, 30], [-32, 35.5]] : [[-44, 29.6], [-38, 30], [-33, 30.6]], C.ink2, 2.8))
    parts.push(line([[-42, 36], [-38, 38], [-35, 36.6]], f.skinD, 1.6))
  }
  // ус, похожий на кисточку для бритья
  parts.push(pen.poly([[-43.5, 20], [-52, 21.5], [-55.5, 28], [-52, 34.5], [-45, 35], [-41, 28]], { fill: grey, j: 0.5 }))
  for (const [x, y] of [[-52, 24], [-54, 29], [-51, 33], [-46, 34]]) parts.push(pen.line([[-43, 23], [x, y]], { stroke: '#6f665c', sw: 1.3, j: 0.2 }))
  parts.push(pen.poly([[-45, 18.6], [-41, 19.4], [-40, 24], [-44, 24.6]], { fill: '#5f574e', j: 0.3 }))
  // седой завиток из-под чепца
  parts.push(pen.blob(-25, -41, 8, 5, { fill: '#d6d0c3', j: 0.6 }))
  parts.push(pen.blob(-17, -46, 7, 5, { fill: '#d6d0c3', j: 0.6 }))
  // чепец интенсивно абрикосового цвета
  parts.push(pen.poly([[-22, -52], [-2, -66], [24, -62], [44, -36], [50, 2], [44, 36], [28, 54], [16, 40], [14, 8], [4, -22], [-12, -36], [-26, -40]], { fill: cap, j: 1 }))
  for (const pts of [
    [[-6, -34], [8, -52], [20, -62]],
    [[6, -18], [26, -34], [42, -38]],
    [[14, 6], [34, 2], [50, 2]],
    [[16, 30], [32, 34], [44, 36]],
  ] as Pt[][]) parts.push(line(pts, capD, 2.2))
  for (const [x, y] of [[-24, -40], [-13, -36], [-3, -28], [6, -18], [12, -5], [15, 9], [15, 24], [18, 38], [26, 50]] as Pt[]) {
    parts.push(pen.blob(x, y, 8.5, 8.5, { fill: capL, j: 0.7 }))
    parts.push(`<circle cx="${x}" cy="${y}" r="2.4" fill="${cap}"/>`)
  }
  // ленты под подбородком
  parts.push(pen.poly([[20, 48], [28, 56], [-10, 76], [-16, 69]], { fill: capD, j: 0.6 }))
  parts.push(pen.blob(-23, 70, 10, 6, { fill: cap, j: 0.6 }))
  parts.push(pen.blob(-9, 79, 9, 6, { fill: cap, j: 0.6 }))
  parts.push(pen.poly([[-20, 74], [-14, 76], [-26, 98], [-34, 94]], { fill: capL, j: 0.5 }))
  parts.push(pen.poly([[-13, 80], [-7, 82], [-10, 104], [-18, 102]], { fill: capL, j: 0.5 }))
  parts.push(`<circle cx="-16" cy="75" r="3.6" fill="${capD}"/>`)
  // слеза, блестящая, как ртуть
  if (f.tear) {
    parts.push(
      g(
        [pen.blob(-13, -5, 6.4, 5, { fill: '#f4f8f8', stroke: '#6f7d80', sw: 1.4, j: 0.2 }), `<circle cx="-15" cy="-6.8" r="1.8" fill="#fff"/>`],
        'class="tear"',
      ),
    )
  }
  return parts.join('')
}

function klavdia(): string {
  const live = { skin: '#e7c3a0', skinD: '#cf9f7c' }
  const blue = { skin: '#a9c6c1', skinD: '#84a7a6' }
  const pale = { skin: '#d6cdbb', skinD: '#b8ad9a' }
  const at = (p: Pt, deg: number, inner: string, extra = '') => g(inner, `transform="translate(${p[0]} ${p[1]}) rotate(${deg})"${extra}`)
  // рука, подсунутая под голову
  const armUnder =
    pen.poly([[1090, 574], [1156, 462], [1200, 486], [1150, 584]], { fill: '#efe8d6', stroke: '#cfc5ac', sw: 2.6, j: 1.5 }) +
    pen.blob(1179, 472, 25, 15, { fill: '#fbf7ec', stroke: '#cfc5ac', sw: 2.2, j: 1 }) +
    pen.curve([[1112, 562], [1156, 498], [1180, 486]], { stroke: '#cfc5ac', sw: 2.4 })
  return [
    g([armUnder, at(HEAD_BACK, 80, klHead({ ...live, eye: 'up', mouth: 'flat', tear: true }))], 'class="who kl-back"'),
    g(at([HEAD_BACK[0] - 2, HEAD_BACK[1] + 14], 101, klHead({ ...live, eye: 'closed', mouth: 'flat' })), 'class="who kl-side"'),
    g(g(g(klHead({ ...live, eye: 'wide', mouth: 'open' }), 'class="rv" style="transform-origin:0 0"'), `transform="translate(${HEAD_BACK[0]} ${HEAD_BACK[1] - 4})"`), 'class="who kl-rave"'),
    g(
      [
        at(HEAD_UP, 48, klHead({ ...live, eye: 'stern', mouth: 'down' })),
        at(HEAD_UP, 48, klHead({ ...blue, eye: 'wide', mouth: 'down' }), ' class="blueface"'),
      ],
      'class="who kl-up"',
    ),
    g(at([HEAD_BACK[0] - 6, HEAD_BACK[1] + 18], 107, klHead({ ...pale, eye: 'closed', mouth: 'open' })), 'class="who kl-dead"'),
  ].join('')
}

/** Рука, которая «пыталась ухватить Ипполита Матвеевича». Рисуется от плеча влево. */
function klArm(): string {
  const [sx, sy] = SHOULDER
  const skin = '#e7c3a0'
  const finger = (dy: number, len: number, a: number) =>
    pen.poly(
      [
        [sx - 184, sy + dy - 4],
        [sx - 184 - len, sy + dy - 3 + a],
        [sx - 184 - len, sy + dy + 4 + a],
        [sx - 184, sy + dy + 4],
      ],
      { fill: skin, j: 0.6 },
    )
  return g(
    g(
      [
        pen.poly([[sx + 6, sy - 20], [sx - 110, sy - 15], [sx - 152, sy - 13], [sx - 152, sy + 14], [sx - 110, sy + 17], [sx + 6, sy + 22]], { fill: '#f1ebdb', stroke: '#cfc5ac', sw: 2.4, j: 1.5 }),
        pen.curve([[sx - 20, sy - 6], [sx - 80, sy + 4], [sx - 140, sy - 2]], { stroke: '#d9d0bb', sw: 2 }),
        ...[-12, -3, 6, 14].map((dy) => pen.blob(sx - 154, sy + dy, 8, 7, { fill: '#fbf7ec', j: 0.8 })),
        finger(-11, 22, -7),
        finger(-4, 27, -2),
        finger(4, 26, 3),
        finger(11, 20, 8),
        pen.blob(sx - 172, sy, 17, 14, { fill: skin, j: 1 }),
        pen.poly([[sx - 168, sy - 12], [sx - 160, sy - 22], [sx - 152, sy - 18], [sx - 160, sy - 8]], { fill: skin, j: 0.6 }),
      ],
      'class="kl-arm-in"',
    ),
    'class="who kl-arm"',
  )
}

// ───────────── столик с лампой ─────────────

function nightstand(): string {
  const bottle = (bx: number, bh: number, bw: number, fill: string) =>
    g([
      pen.rect(bx, 606 - bh, bw, bh, { fill, j: 0.8 }),
      pen.rect(bx + bw * 0.28, 606 - bh - 12, bw * 0.44, 14, { fill, j: 0.6 }),
      pen.rect(bx + bw * 0.22, 606 - bh - 21, bw * 0.56, 10, { fill: '#b98b55', j: 0.5 }),
      pen.rect(bx + 2, 606 - bh * 0.64, bw - 4, bh * 0.38, { fill: '#f4efe2', j: 0.5 }),
      pen.poly([[bx + bw * 0.5, 606 - bh - 14], [bx - 12, 606 - bh - 2], [bx - 20, 606 - bh + 30], [bx - 8, 606 - bh + 32]], { fill: '#f4efe2', j: 0.6 }),
      pen.line([[bx - 9, 606 - bh + 6], [bx - 13, 606 - bh + 24]], { stroke: C.red, sw: 1.8, j: 0.3 }),
    ])
  return g([
    pen.rect(1290, 618, 150, FLOOR - 618, { fill: '#5d4630', j: 1.5 }),
    pen.rect(1304, 636, 122, 50, { fill: 'none', stroke: '#3f2e1f', sw: 3, j: 1 }),
    `<circle cx="1365" cy="661" r="6" fill="${C.ochre}"/>`,
    pen.rect(1296, FLOOR - 8, 16, 34, { fill: '#3f2e1f' }),
    pen.rect(1418, FLOOR - 8, 16, 34, { fill: '#3f2e1f' }),
    pen.rect(1276, 604, 178, 16, { fill: '#7a5a3c', j: 1.2 }),
    pen.poly([[1286, 602], [1444, 602], [1448, 622], [1420, 616], [1392, 626], [1364, 616], [1336, 626], [1308, 616], [1282, 622]], { fill: '#f6f1e3', j: 1 }),
    bottle(1300, 58, 24, '#7a4a24'),
    // стакан с водой и ложечкой, квитанция
    pen.poly([[1418, 566], [1444, 566], [1440, 604], [1422, 604]], { fill: '#dfe9e6', op: 0.9, j: 0.6 }),
    pen.rect(1422, 582, 18, 20, { fill: '#b9d2d6', op: 0.8, j: 0.4 }),
    pen.line([[1440, 552], [1428, 598]], { stroke: C.silver, sw: 3 }),
    pen.poly([[1444, 600], [1474, 596], [1480, 650], [1452, 656]], { fill: '#f6f1e3', j: 0.8 }),
    ...[612, 622, 632].map((y) => pen.line([[1454, y], [1472, y - 3]], { stroke: '#8d8a80', sw: 1.6, j: 0.3 })),
    // керосиновая лампа
    pen.poly([[LAMP[0] - 28, 604], [LAMP[0] + 28, 604], [LAMP[0] + 18, 588], [LAMP[0] - 18, 588]], { fill: '#b98b3a' }),
    pen.blob(LAMP[0], 566, 40, 27, { fill: '#6f9a86', j: 1.2 }),
    pen.poly([[LAMP[0] - 36, 566], [LAMP[0] + 36, 566], [LAMP[0] + 26, 588], [LAMP[0] - 26, 588]], { fill: '#4f7a68', j: 1 }),
    pen.blob(LAMP[0] - 16, 556, 8, 5, { fill: '#ffffff', op: 0.4, j: 0.4 }),
    pen.rect(LAMP[0] - 15, 522, 30, 22, { fill: '#b98b3a', j: 0.8 }),
    pen.line([[LAMP[0] + 15, 534], [LAMP[0] + 30, 534]], { stroke: '#8a6a3a', sw: 4 }),
    `<circle cx="${LAMP[0] + 33}" cy="534" r="6" fill="#b98b3a"/>`,
    // ламповое стекло
    `<path d="M${LAMP[0] - 13},522 C${LAMP[0] - 30},498 ${LAMP[0] - 22},462 ${LAMP[0] - 9},404 L${LAMP[0] + 9},404 C${LAMP[0] + 22},462 ${LAMP[0] + 30},498 ${LAMP[0] + 13},522Z" ` +
      `fill="#ffffff" fill-opacity=".16" stroke="#efe6d0" stroke-width="2.4"/>`,
    pen.rect(LAMP[0] - 3, 510, 6, 12, { fill: '#f4efe2', j: 0.3 }),
  ])
}

// ───────────── мадам Кузнецова в дверях ─────────────

/** Та же агрономша, что в сенях: палец у губ, в другой руке — квитанция. Рисуется против света. */
function kuznetsova(x: number, y: number, h: number, dim: number): string {
  const u = h / 100
  const w = u * 1.08
  const P = (px: number, py: number): Pt => [px * w, -py * u]
  const j = u * 0.5
  const c = (hex: string) => tone(hex, dim)
  const sleeve = (pts: Pt[]) => pen.line(pts, { stroke: c(KUZ.dressD), sw: 6.6 * u, j: j * 0.4 })
  const hand = (px: number, py: number) => pen.blob(px * w, -py * u, 3.5 * u, 3.3 * u, { fill: c(KUZ.skin), j: j * 0.4 })
  const shL = P(-11, 79)
  const shR = P(11, 79)
  const dots = [[-5, 100], [1, 101], [5, 97], [-7, 95.6], [-1, 97.8], [6.6, 92]].map(
    ([dx, dy]) => `<circle cx="${(dx * w).toFixed(1)}" cy="${(-dy * u).toFixed(1)}" r="${(0.8 * u).toFixed(1)}" fill="${c(KUZ.dots)}"/>`,
  )
  return g(
    g(
      [
        pen.poly([P(-9, 4), P(-1, 4), P(-1, 0), P(-12, 0)], { fill: C.ink, j }),
        pen.poly([P(1, 4), P(8, 4), P(9, 0), P(0, 0)], { fill: C.ink, j }),
        pen.poly([P(-11, 82), P(11, 82), P(13, 60), P(17, 5), P(-17, 5), P(-13, 60)], { fill: c(KUZ.dress), j }),
        pen.poly([P(-9, 62), P(9, 62), P(12, 14), P(-12, 14)], { fill: c(KUZ.apron), j }),
        pen.poly([P(-6.5, 77), P(6.5, 77), P(7.5, 62), P(-7.5, 62)], { fill: c(KUZ.apron), j }),
        pen.line([P(-12, 62), P(12, 62)], { stroke: c('#c9bb97'), sw: 1.6 * u, j: j * 0.3 }),
        // рука с квитанцией — протянута к Ипполиту Матвеевичу
        g(
          [
            sleeve([shL, P(-22, 70), P(-32, 64)]),
            pen.poly([P(-35, 72), P(-45, 70), P(-44, 59.6), P(-34.4, 61)], { fill: '#f6f1e3', j: j * 0.4 }),
            pen.line([P(-37, 68.4), P(-43, 67.4)], { stroke: '#8d8a80', sw: 0.5 * u, j: 0.2 }),
            pen.line([P(-37, 65.6), P(-43, 64.6)], { stroke: '#8d8a80', sw: 0.5 * u, j: 0.2 }),
            hand(-34.4, 64.4),
          ],
          `class="kz-point" style="transform-origin:${shL[0].toFixed(1)}px ${shL[1].toFixed(1)}px"`,
        ),
        pen.poly([P(-4.2, 87), P(2, 87), P(3.4, 80), P(-3.4, 80)], { fill: c(KUZ.skin), j: j * 0.5 }),
        pen.blob(-1.2 * w, -92 * u, 7.2 * u, 8 * u, { fill: c(KUZ.skin), j: j * 0.5 }),
        pen.poly([P(-7.4, 93.2), P(-11.8, 89.6), P(-7.4, 88.6)], { fill: c(KUZ.skin), j: j * 0.3 }),
        `<circle cx="${(-4.6 * w).toFixed(1)}" cy="${(-93.2 * u).toFixed(1)}" r="${(0.95 * u).toFixed(1)}" fill="${C.ink}"/>`,
        pen.line([P(-7.6, 96.6), P(-2.6, 95.6)], { stroke: '#4a3426', sw: 0.9 * u, j: 0.2 }),
        `<circle cx="${(-7.9 * w).toFixed(1)}" cy="${(-86.2 * u).toFixed(1)}" r="${(0.85 * u).toFixed(1)}" fill="${c('#a8493a')}"/>`,
        // платок
        pen.poly([P(-9.2, 95.5), P(-8, 100.4), P(-1, 103), P(6.6, 100.4), P(8.6, 91), P(6.6, 83.6), P(3.2, 84.6), P(4.6, 94), P(1, 97.6), P(-6, 97.4)], { fill: c(KUZ.kerchief), j: j * 0.5 }),
        pen.poly([P(-3.4, 84.4), P(3.6, 85), P(1.8, 80.6), P(-2.4, 80.4)], { fill: c(KUZ.knot), j: j * 0.4 }),
        pen.poly([P(-2.6, 81), P(-0.4, 81), P(-3.4, 74.6), P(-5.6, 75.4)], { fill: c(KUZ.knot), j: j * 0.3 }),
        pen.poly([P(0, 81), P(2, 80.6), P(3.4, 75), P(1, 74.6)], { fill: c(KUZ.knot), j: j * 0.3 }),
        dots.join(''),
        // палец у губ: больную велено не беспокоить
        g(
          [sleeve([shR, P(16, 65), P(-1, 79)]), hand(-3, 82.4), pen.poly([P(-4.4, 84.6), P(-2.6, 85.2), P(-5.6, 89.4), P(-7.2, 88.6)], { fill: c(KUZ.skin), j: j * 0.3 })],
          `class="kz-wave" style="transform-origin:${shR[0].toFixed(1)}px ${shR[1].toFixed(1)}px"`,
        ),
      ],
      // зеркально: в комнате тёщи она смотрит направо, на Ипполита Матвеевича
      'transform="scale(-1 1)"',
    ),
    `class="who kuz" transform="translate(${x} ${y})"`,
  )
}

/** Колени сидящего Ипполита Матвеевича — поверх пиджака (верх фигуры при посадке опущен на 14 сотых роста). */
function lap(u: number): string {
  const w = 0.86 * u
  const f = (n: number) => n.toFixed(1)
  return (
    `<path d="M${f(-5 * w)},${f(-48.4 * u)} L${f(18 * w)},${f(-48.6 * u)} Q${f(23 * w)},${f(-48 * u)} ${f(22.4 * w)},${f(-43 * u)} L${f(21 * w)},${f(-37.6 * u)} L${f(-5 * w)},${f(-37.8 * u)}Z" fill="${IPP.trousers}"/>` +
    `<path d="M${f(-2 * w)},${f(-44.6 * u)} L${f(19 * w)},${f(-44.8 * u)} M${f(-2 * w)},${f(-41.2 * u)} L${f(20 * w)},${f(-41.4 * u)}" fill="none" stroke="#6b6873" stroke-width="${f(0.5 * u)}"/>`
  )
}

// ───────────── свет ─────────────

const pinceNez =
  `<circle cx="-9" cy="0" r="9" fill="#ffffff" fill-opacity=".3" stroke="${IPP.gold}" stroke-width="3"/>` +
  `<circle cx="13" cy="0" r="9" fill="#ffffff" fill-opacity=".3" stroke="${IPP.gold}" stroke-width="3"/>` +
  `<path d="M-1,-2 q3,-7 6,0" fill="none" stroke="${IPP.gold}" stroke-width="3.4"/>`

function lights(): string {
  const [lx, ly] = LAMP
  const motes: string[] = []
  const sp = new Pen(404)
  for (let i = 0; i < 9; i++) {
    motes.push(`<circle class="mote" cx="${(lx - 150 + sp.rnd() * 300).toFixed(0)}" cy="${(ly - 190 + sp.rnd() * 230).toFixed(0)}" r="${(1.2 + sp.rnd() * 1.2).toFixed(1)}" fill="#ffe9b0" opacity=".7"/>`)
  }
  return [
    // свет из первой комнаты
    g(
      [
        pen.rect(48, 50, 234, FLOOR - 48, { fill: '#d6a85c', j: 1 }),
        pen.rect(48, 50, 234, 80, { fill: '#8a6a3a', op: 0.5, j: 1 }),
        ...[92, 150, 208, 262].map((x) => pen.line([[x, 54], [x, 700]], { stroke: '#c79a55', sw: 10, j: 0.6 })),
        pen.rect(48, 700, 234, 72, { fill: '#b07a40', j: 1 }),
        pen.poly([[48, FLOOR + 2], [282, FLOOR + 2], [470, H], [-40, H]], { fill: '#f1c377', op: 0.16, j: 2 }),
      ],
      'transform="translate(30 0)"',
    ),
    kuznetsova(204, 806, 520, 0.42),
    // лампадка
g(g([`<circle cx="1526" cy="306" r="46" fill="#e2543a" opacity=".16"/>`, pen.blob(1526, 306, 9, 11, { fill: '#e2543a', j: 0.6 }), `<circle cx="1526" cy="303" r="3.4" fill="#ffd27a"/>`], 'class="votive"'), 'transform="translate(-56 0)"'),
    // вечер: свет из окна на постель
    pen.poly([[716, 424], [900, 424], [1010, 660], [640, 660]], { fill: '#cfdbe6', op: 0.1, cls: 'eve', j: 2 }),
    // ночь: луна в окне, керосиновая лампа
    g(
      [
        `<circle cx="846" cy="186" r="60" fill="#bfe6cc" opacity=".14"/>`,
        pen.blob(846, 186, 24, 24, { fill: '#d3f0da', j: 1 }),
        pen.poly([[716, 424], [900, 424], [1000, 640], [660, 640]], { fill: '#bfe6cc', op: 0.07, j: 2 }),
        g([`<circle cx="${lx}" cy="${ly}" r="300" fill="url(#db-halo)"/>`], 'class="halo"'),
        `<path d="M${lx - 13},522 C${lx - 30},498 ${lx - 22},462 ${lx - 9},404 L${lx + 9},404 C${lx + 22},462 ${lx + 30},498 ${lx + 13},522Z" fill="#ffe9a8" fill-opacity=".34"/>`,
        pen.poly([[lx - 9, 514], [lx + 9, 514], [lx + 5, 492], [lx, 474], [lx - 5, 492]], { fill: '#ffc24d', cls: 'flame', j: 0.4 }),
        pen.poly([[lx - 4, 514], [lx + 4, 514], [lx + 2, 500], [lx, 492], [lx - 2, 500]], { fill: '#fff6d8', cls: 'flame', j: 0.2 }),
        motes.join(''),
      ],
      'class="night"',
    ),
    // пенсне летит на пол — и лежит там, пока его не нашарят
    g(pinceNez, 'class="pince"'),
    g(g([`<ellipse cx="2" cy="11" rx="26" ry="5" fill="#000" opacity=".28"/>`, pinceNez], 'class="pince-floor-in"'), 'class="who pince-floor"'),
    `<path class="glint" d="M0,-26 L5,-5 L26,0 L5,5 L0,26 L-5,5 L-26,0 L-5,-5Z" fill="#ffe9a0"/>`,
  ].join('')
}

const defs =
  `<defs>` +
  `<pattern id="db-wall" width="92" height="112" patternUnits="userSpaceOnUse"><rect width="92" height="112" fill="#c4ada5"/>` +
  `<g fill="#b3988f"><circle cx="24" cy="20" r="4.6"/><circle cx="17" cy="27" r="4.6"/><circle cx="31" cy="27" r="4.6"/><circle cx="24" cy="34" r="4.6"/></g><circle cx="24" cy="27" r="2.6" fill="#a2877e"/>` +
  `<path d="M24,40 q5,10 -2,20 M24,48 q9,-2 12,-9 M23,54 q-9,-2 -12,-9" stroke="#b3988f" stroke-width="2.4" fill="none"/>` +
  `<g fill="#b3988f"><circle cx="70" cy="76" r="4.6"/><circle cx="63" cy="83" r="4.6"/><circle cx="77" cy="83" r="4.6"/><circle cx="70" cy="90" r="4.6"/></g><circle cx="70" cy="83" r="2.6" fill="#a2877e"/>` +
  `<path d="M70,96 q5,8 -2,16" stroke="#b3988f" stroke-width="2.4" fill="none"/></pattern>` +
  `<pattern id="db-quilt" width="54" height="54" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="54" height="54" fill="#6b4a88"/>` +
  `<path d="M0,1.6H54M1.6,0V54" stroke="#4c3366" stroke-width="3.4"/><circle cx="27" cy="27" r="2.4" fill="#8f6eae"/></pattern>` +
  `<radialGradient id="db-night" cx="${LAMP[0]}" cy="${LAMP[1]}" r="1180" gradientUnits="userSpaceOnUse">` +
  `<stop offset="0" stop-color="#141c30" stop-opacity="0"/><stop offset=".13" stop-color="#141c30" stop-opacity=".1"/>` +
  `<stop offset=".36" stop-color="#141c30" stop-opacity=".48"/><stop offset=".7" stop-color="#141c30" stop-opacity=".68"/>` +
  `<stop offset="1" stop-color="#141c30" stop-opacity=".76"/></radialGradient>` +
  `<radialGradient id="db-halo" cx="${LAMP[0]}" cy="${LAMP[1]}" r="300" gradientUnits="userSpaceOnUse">` +
  `<stop offset="0" stop-color="#ffcf70" stop-opacity=".5"/><stop offset=".4" stop-color="#ffcf70" stop-opacity=".16"/>` +
  `<stop offset="1" stop-color="#ffcf70" stop-opacity="0"/></radialGradient>` +
  `</defs>`

const svg = [
  defs,
  `<style>${css}</style>`,
  room(),
  doorFrame(),
  windowWall(),
  iconCorner(),
  bedBack(),
  klavdia(),
  quilt(),
  klArm(),
  nightstand(),
  chair(),
  ippolit(pen, { x: 420, y: 930, h: 600, look: 'right', cls: 'who ipp-stand' }),
  ippolit(pen, { x: 575, y: 930, h: 600, look: 'right', sit: true, arms: 'front', cls: 'who ipp-sit', extra: lap }),
  ippolit(pen, { x: 420, y: 930, h: 600, look: 'right', noPince: true, cls: 'who ipp-stand-np' }),
  ippolit(pen, { x: 575, y: 930, h: 600, look: 'right', sit: true, arms: 'front', noPince: true, cls: 'who ipp-sit-np', extra: lap }),
  `<rect class="shade eve" width="${W}" height="${H}" fill="#3a4763" opacity=".5"/>`,
  `<rect class="shade night" width="${W}" height="${H}" fill="url(#db-night)"/>`,
  lights(),
].join('')

export const deathbed: SceneDef = {
  id: 'deathbed',
  title: 'Комната тещи',
  size: [W, H],
  svg,
  views: {
    wide: [0, 0, W, H],
    kl: [870, 360, 420, 330],
    bed: [500, 330, 800, 520],
    lamp: [1210, 330, 320, 400],
    kuz: [0, 150, 500, 720],
    ipp: [300, 250, 440, 700],
  },
  hotspots: {
    cap: [1138, 554],
    face: [1060, 510],
    // пенсне на полу — там, куда оно падает, когда Ипполит Матвеевич стоит (ipp=stand)
    pince: [555, 914],
  },
}
