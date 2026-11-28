// Сени и первая комната в домике Ипполита Матвеевича — вечер пятницы (конец главы I).
// «Излишняя чистота, новый, режущий глаза беспорядок в расстановке немногочисленной мебели»,
// лекарственный запах, изразцовая печка, дверь во вторую комнату, откуда слышен стон.
//
// Флаги:  fyodor=1 — отец Федор (виден только пока несётся к выходу: эффект rush);
//         fyodor=stay — стоит в комнате (для проверки и на будущее);
//         kuz=1 — мадам Кузнецова;  ipp=0 — убрать Ипполита Матвеевича (по умолчанию он стоит в сенях).
// Эффекты: rush — священник проносится к выходу; moan — стон из-за двери.

import { C, Pen, g, text, type Pt } from '../../../../src/art/kit'
import type { SceneDef } from '../../../../src/engine/types'
import { ippolit } from '../people'

const W = 1600
const H = 1000
const FLOOR = 730 // стена встречается с полом
const pen = new Pen(15041927)

/** Цвета мадам Кузнецовой — как на её портрете (те же — в сцене deathbed). */
const KUZ = { dress: '#8a5a52', dressD: '#6b423c', apron: '#f1ead8', kerchief: '#3d5a6c', knot: '#2f4757', dots: '#f1ead8', skin: '#ebc8a8' }

const css = `
.sc-hall .shade{mix-blend-mode:multiply}
.sc-hall .who{display:none}
.sc-hall[data-f-kuz="1"] .kuz,.sc-hall[data-f-fyodor="1"] .fyodor,.sc-hall[data-f-fyodor="stay"] .fyodor{display:inline}
.sc-hall[data-f-ipp="0"] .ipp{display:none}
.sc-hall[data-f-fyodor="1"] .fy-run{opacity:0}
.fx-rush .sc-hall[data-f-fyodor="1"] .fy-run,.sc-hall.fx-rush[data-f-fyodor="1"] .fy-run{animation:hl-rush 2.3s .6s cubic-bezier(.4,0,.8,1) both}
@keyframes hl-rush{0%{transform:translateX(0);opacity:1}100%{transform:translateX(-1560px);opacity:1}}
.sc-hall .fy-bob{animation:hl-bob .26s ease-in-out infinite alternate}
@keyframes hl-bob{from{transform:translateY(0) rotate(0)}to{transform:translateY(-14px) rotate(-1.5deg)}}
.sc-hall[data-f-fyodor="stay"] .fy-bob{animation:none}
.sc-hall[data-f-fyodor="stay"] .fy-speed{display:none}
.sc-hall .fy-heat path{animation:hl-heat .9s ease-in-out infinite alternate}
.sc-hall .fy-heat path:nth-child(2){animation-delay:-.3s}
.sc-hall .fy-heat path:nth-child(3){animation-delay:-.6s}
@keyframes hl-heat{from{opacity:.25;transform:translateY(4px)}to{opacity:.95;transform:translateY(-6px)}}
.sc-hall .kz-wave{animation:hl-wave .52s ease-in-out infinite alternate}
@keyframes hl-wave{from{transform:rotate(-5deg)}to{transform:rotate(7deg)}}
.sc-hall .kz-point{animation:hl-point 1.5s ease-in-out infinite}
@keyframes hl-point{0%,100%{transform:rotate(0)}50%{transform:rotate(-3deg)}}
.sc-hall .whiff path{animation:hl-whiff 4.4s linear infinite}
.sc-hall .whiff path:nth-child(2){animation-delay:-1.5s}
.sc-hall .whiff path:nth-child(3){animation-delay:-3s}
@keyframes hl-whiff{0%{opacity:0;transform:translate(0,14px)}25%{opacity:.75}100%{opacity:0;transform:translate(10px,-64px)}}
.sc-hall .flame{transform-box:fill-box;transform-origin:50% 100%;animation:hl-flame .42s ease-in-out infinite alternate}
@keyframes hl-flame{from{transform:scale(1,1)}to{transform:scale(.88,1.14)}}
.sc-hall .glow{animation:hl-glow 2.8s ease-in-out infinite alternate}
@keyframes hl-glow{from{opacity:.8}to{opacity:1}}
.sc-hall .moan path{opacity:0}
.fx-moan .sc-hall .moan path,.sc-hall.fx-moan .moan path{animation:hl-moan 1.35s ease-out 2}
.fx-moan .sc-hall .moan path:nth-child(2),.sc-hall.fx-moan .moan path:nth-child(2){animation-delay:.16s}
.fx-moan .sc-hall .moan path:nth-child(3),.sc-hall.fx-moan .moan path:nth-child(3){animation-delay:.32s}
@keyframes hl-moan{0%{opacity:0;transform:translateX(26px)}30%{opacity:.95}100%{opacity:0;transform:translateX(-64px)}}
.fx-moan .sc-hall .door-leaf,.sc-hall.fx-moan .door-leaf{animation:hl-door .15s linear 16}
@keyframes hl-door{0%,100%{transform:translateX(0)}50%{transform:translateX(-3.5px)}}
.fx-moan .sc-hall .crack,.sc-hall.fx-moan .crack{animation:hl-crack .22s steps(2,end) 12}
@keyframes hl-crack{0%{opacity:1}50%{opacity:.45}100%{opacity:1}}
@media (prefers-reduced-motion:reduce){
.fx-rush .sc-hall[data-f-fyodor="1"] .fy-run,.sc-hall.fx-rush[data-f-fyodor="1"] .fy-run{animation:none;opacity:1;transform:translateX(-420px)}
.fx-moan .sc-hall .moan path,.sc-hall.fx-moan .moan path{animation:none;opacity:.8}
}
`

// ───────────── комната ─────────────

function room(): string {
  const planks = [770, 816, 872, 940].map((y, i) =>
    pen.line([[-10, y], [800, y + pen.j(3)], [W + 10, y]], { stroke: i % 2 ? '#9c6e3b' : '#a87a44', sw: 3, j: 1.5 }),
  )
  return g([
    // стена комнаты: обои в полоску
    `<rect x="330" y="0" width="1270" height="${FLOOR}" fill="url(#hl-wall)"/>`,
    pen.rect(326, -6, 1284, 50, { fill: '#e7dec4', j: 1.5 }),
    pen.rect(326, 42, 1284, 9, { fill: '#b3a279', j: 1 }),
    pen.rect(326, FLOOR - 30, 1284, 32, { fill: '#6a4d33', j: 1.5 }),
    // сени: дощатая стена
    pen.rect(-10, -10, 320, FLOOR + 12, { fill: '#927653', j: 2 }),
    ...[44, 98, 152, 208, 262].map((x) => pen.line([[x, 0], [x + 2, FLOOR]], { stroke: '#77603f', sw: 3 })),
    // пол: крашеный, вымытый до блеска
    pen.rect(-10, FLOOR, W + 20, 290, { fill: '#b9854b', j: 2 }),
    pen.rect(-10, FLOOR, 316, 290, { fill: '#94714b', j: 2 }),
    ...planks,
    pen.poly([[690, 742], [800, 742], [742, H], [600, H]], { fill: '#fff3d6', op: 0.1, j: 2 }),
    pen.poly([[1040, 742], [1100, 742], [1090, H], [1004, H]], { fill: '#fff3d6', op: 0.08, j: 2 }),
    pen.poly([[420, 760], [470, 760], [420, H], [352, H]], { fill: '#fff3d6', op: 0.07, j: 2 }),
    // косяк между сенями и комнатой
    pen.rect(296, -10, 44, FLOOR + 14, { fill: '#5d4630', j: 1.5 }),
    pen.rect(332, -10, 8, FLOOR + 14, { fill: '#463423', j: 1 }),
  ])
}

function entry(): string {
  return g([
    // вешалка
    pen.rect(34, 300, 232, 18, { fill: '#5d4630' }),
    ...[62, 120, 178, 236].map((x) => pen.line([[x, 316], [x, 334], [x + 8, 338]], { stroke: C.ink, sw: 4, j: 0.5 })),
    // тёплая шаль и пальто
    pen.poly([[40, 334], [92, 330], [112, 470], [98, 596], [44, 590], [30, 460]], { fill: '#57463e' }),
    pen.poly([[52, 340], [84, 338], [80, 580], [60, 580]], { fill: '#6b574c', op: 0.6 }),
    pen.poly([[150, 334], [206, 332], [222, 520], [140, 524]], { fill: '#8c6f52' }),
    ...[150, 166, 182, 198, 214].map((x) => pen.line([[x, 520], [x - 2, 544]], { stroke: '#8c6f52', sw: 3 })),
    // зонт
    pen.line([[246, 338], [250, 600]], { stroke: C.ink, sw: 9, j: 1 }),
    pen.curve([[246, 338], [246, 322], [258, 322], [258, 332]], { stroke: C.walnutL, sw: 4 }),
    // веник
    pen.line([[282, 420], [272, 660]], { stroke: '#a5803f', sw: 6 }),
    pen.poly([[254, 660], [292, 660], [300, 728], [248, 728]], { fill: '#c9a455' }),
    ...[262, 274, 286].map((x) => pen.line([[x, 668], [x - 2, 726]], { stroke: '#a5803f', sw: 2 })),
    // половик и вымытые калоши
    pen.poly([[14, 744], [214, 744], [228, 786], [0, 786]], { fill: '#6b5a3c' }),
    pen.poly([[14, 744], [214, 744], [228, 786], [0, 786]], { fill: 'url(#hatch-fine)', op: 0.25 }),
    pen.poly([[60, 712], [108, 706], [124, 722], [118, 734], [58, 734]], { fill: C.ink }),
    pen.poly([[66, 716], [100, 712], [104, 720], [68, 722]], { fill: C.red2 }),
    pen.poly([[126, 716], [172, 708], [190, 724], [184, 736], [124, 736]], { fill: C.ink }),
    pen.poly([[132, 720], [164, 714], [170, 722], [134, 726]], { fill: C.red2 }),
    `<path d="M70,728 q20,-6 44,0 M134,730 q20,-6 44,0" fill="none" stroke="#fff" stroke-width="2" opacity=".5"/>`,
  ])
}

/** Изразцовая печка — у неё утром нашли Клавдию Ивановну. */
function stove(): string {
  const x = 380
  const w = 176
  const top = 176
  const lines: string[] = []
  for (let ty = top + 40; ty < 696; ty += 40) lines.push(pen.line([[x, ty], [x + w, ty + pen.j(1)]], { stroke: '#cdc5ad', sw: 2, j: 0.8 }))
  for (let tx = x + 44; tx < x + w - 10; tx += 44) lines.push(pen.line([[tx, top], [tx + pen.j(1), 700]], { stroke: '#cdc5ad', sw: 2, j: 0.8 }))
  const orn: string[] = []
  for (let r = 0; r < 13; r++) {
    for (let c = 0; c < 4; c++) {
      if ((r + c) % 2) continue
      const cx = x + 22 + c * 44
      const cy = top + 20 + r * 40
      orn.push(pen.poly([[cx, cy - 9], [cx + 9, cy], [cx, cy + 9], [cx - 9, cy]], { fill: '#7f9db3', j: 0.6 }))
      orn.push(`<circle cx="${cx}" cy="${cy}" r="2.4" fill="#f4efe2"/>`)
    }
  }
  return g([
    pen.rect(x, top, w, 700 - top, { fill: '#f1ecdd', j: 1.5 }),
    lines.join(''),
    orn.join(''),
    // карниз и цоколь
    pen.rect(x - 10, 148, w + 20, 30, { fill: '#e2dac4', j: 1.2 }),
    pen.poly([[x + 6, 150], [x + w - 6, 150], [x + w - 30, 118], [x + 30, 118]], { fill: '#f1ecdd', j: 1.2 }),
    pen.rect(x - 8, 698, w + 16, 34, { fill: '#c9c1a8', j: 1.2 }),
    // топка и поддувало
    pen.rect(x + 44, 540, 88, 76, { fill: '#2a2420', j: 1 }),
    pen.rect(x + 52, 548, 72, 60, { fill: 'none', stroke: '#4d443c', sw: 3, j: 0.8 }),
    ...[0, 1, 2].map((i) => `<circle cx="${x + 70 + i * 18}" cy="596" r="3" fill="#e08a3c"/>`),
    `<circle cx="${x + 122}" cy="576" r="5" fill="${C.ochre}"/>`,
    pen.rect(x + 62, 636, 52, 30, { fill: '#2a2420', j: 1 }),
    // лист железа перед топкой
    pen.poly([[x - 6, FLOOR + 2], [x + w + 6, FLOOR + 2], [x + w + 30, FLOOR + 40], [x - 30, FLOOR + 40]], { fill: '#8d8a80', j: 1.5 }),
  ])
}

function windowEve(): string {
  const x = 606
  const y = 196
  const w = 170
  const h = 300
  return g([
    pen.rect(x - 14, y - 14, w + 28, h + 28, { fill: '#efe8d6' }),
    pen.rect(x, y, w, h, { fill: '#869db4' }),
    pen.rect(x, y + h * 0.6, w, h * 0.4, { fill: '#c9b3a6' }),
    pen.rect(x, y + h * 0.82, w, h * 0.18, { fill: '#d99b7c' }),
    // голая ветка за окном
    pen.line([[x + 16, y + h], [x + 58, y + 150], [x + 132, y + 56]], { stroke: '#34404f', sw: 4 }),
    pen.line([[x + 60, y + 148], [x + 30, y + 86]], { stroke: '#34404f', sw: 3 }),
    pen.line([[x + 96, y + 100], [x + 150, y + 110]], { stroke: '#34404f', sw: 2.4 }),
    // переплёт
    pen.line([[x + w / 2, y], [x + w / 2, y + h]], { stroke: '#efe8d6', sw: 9, j: 0.6 }),
    pen.line([[x, y + h * 0.34], [x + w, y + h * 0.34]], { stroke: '#efe8d6', sw: 9, j: 0.6 }),
    // занавески, подвязанные по сторонам
    pen.poly([[x - 8, y - 8], [x + 64, y - 8], [x + 34, y + 140], [x + 10, y + h + 6], [x - 8, y + h + 6]], { fill: '#f7f2e4', op: 0.94 }),
    pen.poly([[x + w + 8, y - 8], [x + w - 64, y - 8], [x + w - 34, y + 140], [x + w - 10, y + h + 6], [x + w + 8, y + h + 6]], { fill: '#f7f2e4', op: 0.94 }),
    pen.line([[x + 4, y + 150], [x + 36, y + 142]], { stroke: C.red2, sw: 4 }),
    pen.line([[x + w - 4, y + 150], [x + w - 36, y + 142]], { stroke: C.red2, sw: 4 }),
    pen.rect(x - 26, y + h + 14, w + 52, 16, { fill: '#e2d9c0' }),
  ])
}

/** Комод с лекарствами: «сильный лекарственный запах». */
function commode(): string {
  const x = 600
  const y = 540
  const w = 184
  const bottle = (bx: number, bh: number, bw: number, fill: string) =>
    g([
      pen.rect(bx, y - bh, bw, bh, { fill, j: 0.8 }),
      pen.rect(bx + bw * 0.28, y - bh - 12, bw * 0.44, 14, { fill, j: 0.6 }),
      pen.rect(bx + bw * 0.24, y - bh - 20, bw * 0.52, 9, { fill: '#b98b55', j: 0.5 }),
      pen.rect(bx + 2, y - bh * 0.62, bw - 4, bh * 0.36, { fill: '#f4efe2', j: 0.5 }),
      // аптечный ярлык-«сигнатура»
      pen.poly([[bx + bw * 0.5, y - bh - 14], [bx + bw + 14, y - bh - 4], [bx + bw + 20, y - bh + 26], [bx + bw + 8, y - bh + 28]], { fill: '#f4efe2', j: 0.6 }),
      pen.line([[bx + bw + 9, y - bh + 4], [bx + bw + 13, y - bh + 20]], { stroke: C.red, sw: 1.6, j: 0.3 }),
    ])
  return g([
    pen.rect(x, y, w, FLOOR - y, { fill: '#6e4a2c', j: 1.5 }),
    pen.rect(x - 8, y - 6, w + 16, 14, { fill: '#8a6039', j: 1 }),
    ...[0, 1, 2].map((i) => pen.rect(x + 12, y + 20 + i * 56, w - 24, 44, { fill: 'none', stroke: '#4c3320', sw: 3, j: 1 })),
    ...[0, 1, 2].flatMap((i) => [
      `<circle cx="${x + 54}" cy="${y + 42 + i * 56}" r="5" fill="${C.ochre}"/>`,
      `<circle cx="${x + w - 54}" cy="${y + 42 + i * 56}" r="5" fill="${C.ochre}"/>`,
    ]),
    pen.rect(x + 4, FLOOR - 12, 14, 14, { fill: '#4c3320' }),
    pen.rect(x + w - 18, FLOOR - 12, 14, 14, { fill: '#4c3320' }),
    // вязаная салфетка
    pen.poly([[x + 10, y - 8], [x + w - 10, y - 8], [x + w - 4, y + 12], [x + w - 30, y + 6], [x + w - 60, y + 14], [x + 92, y + 6], [x + 60, y + 14], [x + 30, y + 6], [x + 4, y + 12]], {
      fill: '#f7f2e4',
      j: 1,
    }),
    bottle(x + 20, 62, 26, '#7a4a24'),
    bottle(x + 66, 44, 22, '#4f7a5a'),
    bottle(x + 108, 74, 24, '#7a4a24'),
    // рюмка и ложечка
    pen.poly([[x + 150, y - 34], [x + 172, y - 34], [x + 168, y - 8], [x + 154, y - 8]], { fill: '#dfe9e6', op: 0.9, j: 0.6 }),
    pen.line([[x + 166, y - 44], [x + 158, y - 12]], { stroke: C.silver, sw: 3 }),
  ])
}

/** Стол с опрокинутым на него стулом: в доме убирали. */
function table(): string {
  const wood = '#4a3324'
  return g([
    // ножки и царга стола
    pen.rect(834, 586, 20, FLOOR - 586, { fill: '#6a4a30' }),
    pen.rect(1056, 586, 20, FLOOR - 586, { fill: '#6a4a30' }),
    pen.rect(826, 560, 258, 28, { fill: '#6a4a30' }),
    // стул ножками вверх
    ...([[904, 528, 896, 414], [1008, 528, 1016, 414], [930, 528, 928, 428], [984, 528, 986, 428]] as const).map(([x1, y1, x2, y2]) =>
      pen.line([[x1, y1], [x2, y2]], { stroke: wood, sw: 10, j: 1 }),
    ),
    pen.line([[900, 470], [1012, 470]], { stroke: wood, sw: 6 }),
    pen.rect(894, 524, 124, 20, { fill: wood }),
    // столешница
    pen.rect(812, 544, 286, 18, { fill: '#84593a' }),
    // спинка стула свисает перед столом
    pen.line([[902, 562], [900, 672]], { stroke: wood, sw: 11, j: 1 }),
    pen.line([[1010, 562], [1012, 672]], { stroke: wood, sw: 11, j: 1 }),
    pen.poly([[890, 664], [1022, 664], [1018, 690], [956, 698], [894, 690]], { fill: wood }),
    pen.rect(940, 566, 32, 98, { fill: wood }),
    // сложенная скатерть
    pen.rect(1024, 522, 66, 22, { fill: '#f7f2e4' }),
    pen.line([[1026, 534], [1088, 534]], { stroke: C.red, sw: 3 }),
  ], 'transform="translate(-20 0)"')
}

function calendar(): string {
  return g([
    pen.rect(1150, 286, 60, 92, { fill: '#b3a279' }),
    `<circle cx="1180" cy="290" r="3" fill="${C.ink}"/>`,
    pen.rect(1155, 298, 50, 76, { fill: '#f7f2e4', j: 0.8 }),
    pen.rect(1155, 298, 50, 16, { fill: C.red, j: 0.6 }),
    text(1180, 310, 'АПРЕЛЬ', { size: 9.5, fill: '#f7f2e4', ls: 0.1 }),
    text(1180, 350, '15', { size: 34, fill: C.ink, weight: 700, ls: 0 }),
    text(1180, 367, 'ПЯТНИЦА', { size: 8.5, fill: C.ink2, ls: 0.08 }),
  ], 'transform="translate(-30 0)"')
}

/** Дверь во вторую комнату: приоткрыта, в щели свет. */
function door(): string {
  const panel = (y: number, h: number) => pen.rect(1306, y, 116, h, { fill: 'none', stroke: '#b9a983', sw: 4, j: 1 })
  return g([
    pen.rect(1236, 194, 228, FLOOR - 194, { fill: '#e9dfc4', j: 1.5 }),
    pen.rect(1226, 180, 248, 22, { fill: '#d6caa8', j: 1 }),
    pen.rect(1256, 214, 188, FLOOR - 214, { fill: '#241b16' }),
    g(
      [
        pen.rect(1284, 214, 160, FLOOR - 214, { fill: '#d9caa5', j: 1 }),
        panel(238, 190),
        panel(450, 250),
        pen.blob(1300, 478, 7, 7, { fill: C.ochre, j: 0.5 }),
        pen.rect(1294, 492, 12, 30, { fill: '#b98b3a', j: 0.5 }),
      ],
      'class="door-leaf"',
    ),
  ], 'transform="translate(-30 0)"')
}

function corner(): string {
  return g([
    // свёрнутый половик
    pen.poly([[1494, 432], [1540, 438], [1552, FLOOR], [1502, FLOOR]], { fill: '#9c4a3a' }),
    ...[500, 560, 620, 680].map((y) => pen.line([[1498, y], [1548, y + 6]], { stroke: '#e0c9a0', sw: 4, j: 1 })),
    pen.blob(1517, 434, 24, 9, { fill: '#b9644f', j: 1 }),
    pen.blob(1517, 434, 12, 4.5, { fill: '#7a3628', j: 0.6 }),
    // ведро и тряпка
    pen.poly([[1506, 672], [1586, 672], [1574, FLOOR + 16], [1518, FLOOR + 16]], { fill: '#9aa4a6' }),
    pen.line([[1508, 690], [1584, 690]], { stroke: '#7b8587', sw: 3 }),
    pen.curve([[1508, 674], [1520, 624], [1572, 624], [1584, 674]], { stroke: '#6f797b', sw: 4 }),
    pen.poly([[1556, 664], [1596, 668], [1592, 716], [1578, 700], [1566, 712]], { fill: '#d9d2bd' }),
  ], 'transform="translate(-44 0)"')
}

/** Стул не на месте: на нём таз и полотенце. */
function strayChair(): string {
  const wood = '#3d2a1e'
  return g([
    pen.line([[494, 800], [488, 936]], { stroke: wood, sw: 10, j: 1 }),
    pen.line([[590, 800], [598, 936]], { stroke: wood, sw: 10, j: 1 }),
    pen.line([[512, 796], [510, 912]], { stroke: wood, sw: 8, j: 1 }),
    pen.line([[572, 796], [576, 912]], { stroke: wood, sw: 8, j: 1 }),
    pen.curve([[492, 800], [488, 712], [542, 690], [596, 712], [592, 800]], { stroke: wood, sw: 10 }),
    pen.curve([[514, 800], [514, 736], [542, 722], [570, 736], [570, 800]], { stroke: wood, sw: 6 }),
    // полотенце на спинке
    pen.poly([[520, 694], [572, 698], [578, 790], [556, 784], [540, 792], [524, 784]], { fill: '#f7f2e4' }),
    pen.line([[526, 772], [574, 776]], { stroke: C.red, sw: 4 }),
    pen.line([[526, 760], [574, 764]], { stroke: C.red, sw: 2 }),
    pen.blob(542, 804, 62, 15, { fill: wood, j: 1.5 }),
    // эмалированный таз
    pen.poly([[478, 768], [606, 768], [588, 804], [496, 804]], { fill: '#f1ecdd' }),
    pen.line([[478, 768], [606, 768]], { stroke: '#56789a', sw: 5, j: 0.8 }),
    pen.line([[504, 790], [540, 794]], { stroke: '#cfd9dc', sw: 3 }),
  ])
}

// ───────────── люди ─────────────

/** Мадам Кузнецова, агрономша: шепчет и показывает рукой на дверь второй комнаты. */
function kuznetsova(x: number, y: number, h: number): string {
  const u = h / 100
  const w = u * 1.08
  const P = (px: number, py: number): Pt => [px * w, -py * u]
  const j = u * 0.5
  const sleeve = (pts: Pt[]) => pen.line(pts, { stroke: KUZ.dressD, sw: 6.6 * u, j: j * 0.4 })
  const hand = (px: number, py: number) => pen.blob(px * w, -py * u, 3.5 * u, 3.3 * u, { fill: KUZ.skin, j: j * 0.4 })
  const shL = P(-11, 79)
  const shR = P(11, 79)
  const dots = [[-5, 100], [1, 101], [5, 97], [-7, 95], [-1, 97.5], [6.6, 92]].map(
    ([dx, dy]) => `<circle cx="${(dx * w).toFixed(1)}" cy="${(-dy * u).toFixed(1)}" r="${(0.8 * u).toFixed(1)}" fill="${KUZ.dots}"/>`,
  )
  return g(
    [
      // ботинки
      pen.poly([P(-9, 4), P(-1, 4), P(-1, 0), P(-12, 0)], { fill: C.ink, j }),
      pen.poly([P(1, 4), P(8, 4), P(9, 0), P(0, 0)], { fill: C.ink, j }),
      // платье
      pen.poly([P(-11, 82), P(11, 82), P(13, 60), P(17, 5), P(-17, 5), P(-13, 60)], { fill: KUZ.dress, j }),
      pen.line([P(-15, 12), P(15, 12)], { stroke: KUZ.dressD, sw: 1.2 * u, j: j * 0.4 }),
      // фартук
      pen.poly([P(-9, 62), P(9, 62), P(12, 14), P(-12, 14)], { fill: KUZ.apron, j }),
      pen.poly([P(-6.5, 77), P(6.5, 77), P(7.5, 62), P(-7.5, 62)], { fill: KUZ.apron, j }),
      pen.line([P(-12, 62), P(12, 62)], { stroke: '#c9bb97', sw: 1.6 * u, j: j * 0.3 }),
      pen.rect(2 * w, -40 * u, 7 * w, 8 * u, { fill: 'none', stroke: '#c9bb97', sw: 0.8 * u, j: j * 0.3 }),
      // рука, показывающая на дверь
      g(
        [sleeve([shR, P(24, 77), P(34, 79)]), hand(36.5, 79.4), pen.poly([P(38.5, 81), P(45, 80.6), P(45, 78.8), P(38.5, 78.4)], { fill: KUZ.skin, j: j * 0.3 })],
        `class="kz-point" style="transform-origin:${shR[0].toFixed(1)}px ${shR[1].toFixed(1)}px"`,
      ),
      // шея и голова (смотрит налево, на Ипполита Матвеевича)
      pen.poly([P(-4.2, 87), P(2, 87), P(3.4, 80), P(-3.4, 80)], { fill: KUZ.skin, j: j * 0.5 }),
      pen.blob(-1.2 * w, -92 * u, 7.2 * u, 8 * u, { fill: KUZ.skin, j: j * 0.5 }),
      pen.poly([P(-7.4, 93.2), P(-11.8, 89.6), P(-7.4, 88.6)], { fill: KUZ.skin, j: j * 0.3 }),
      `<circle cx="${(-4.6 * w).toFixed(1)}" cy="${(-93.2 * u).toFixed(1)}" r="${(0.95 * u).toFixed(1)}" fill="${C.ink}"/>`,
      pen.line([P(-7.6, 96.6), P(-2.6, 95.6)], { stroke: '#5a4030', sw: 0.9 * u, j: 0.2 }),
      `<circle cx="${(-3.2 * w).toFixed(1)}" cy="${(-89.6 * u).toFixed(1)}" r="${(1.9 * u).toFixed(1)}" fill="#d98a72" opacity=".55"/>`,
      // подобранные губы
      `<circle cx="${(-7.9 * w).toFixed(1)}" cy="${(-86.2 * u).toFixed(1)}" r="${(0.85 * u).toFixed(1)}" fill="#a8493a"/>`,
      pen.line([P(-6.6, 86.6), P(-5.4, 87.2)], { stroke: '#8a5a44', sw: 0.5 * u, j: 0.1 }),
      pen.line([P(-6.6, 85.6), P(-5.4, 85)], { stroke: '#8a5a44', sw: 0.5 * u, j: 0.1 }),
      // платок в горошек
      pen.poly([P(-9.2, 95.5), P(-8, 100.4), P(-1, 103), P(6.6, 100.4), P(8.6, 91), P(6.6, 83.6), P(3.2, 84.6), P(4.6, 94), P(1, 97.6), P(-6, 97.4)], { fill: KUZ.kerchief, j: j * 0.5 }),
      pen.poly([P(-3.4, 84.4), P(3.6, 85), P(1.8, 80.6), P(-2.4, 80.4)], { fill: KUZ.knot, j: j * 0.4 }),
      pen.poly([P(-2.6, 81), P(-0.4, 81), P(-3.4, 74.6), P(-5.6, 75.4)], { fill: KUZ.knot, j: j * 0.3 }),
      pen.poly([P(0, 81), P(2, 80.6), P(3.4, 75), P(1, 74.6)], { fill: KUZ.knot, j: j * 0.3 }),
      dots.join(''),
      // рука у рта: шепчет и машет
      g([sleeve([shL, P(-19, 67), P(-14, 82)]), hand(-13.4, 85.4)], `class="kz-wave" style="transform-origin:${shL[0].toFixed(1)}px ${shL[1].toFixed(1)}px"`),
    ],
    `class="who kuz" transform="translate(${x} ${y})"`,
  )
}

/**
 * Отец Федор: шляпа, тёплая, на ватине, ряса, благообразная борода — и полосатые брюки
 * под подобранной правой рукой полой. Несётся налево, к выходу.
 */
function fyodor(x: number, y: number, h: number): string {
  const u = h / 100
  const P = (px: number, py: number): Pt => [px * u, -py * u]
  const j = u * 0.5
  const robe = '#2b2a35'
  const robeL = '#3d3b4a'
  const hair = '#3a2a22'
  const skin = '#e2b38f'
  const stripes = (pts: Pt[]) => pen.line(pts, { stroke: '#f1ecdd', sw: 0.7 * u, j: 0.3, op: 0.8 })
  const hull: Pt[] = [P(-9, 83), P(8, 83), P(13, 68), P(18, 48), P(27, 30), P(33, 15), P(15, 17), P(5, 24), P(-6, 37), P(-13, 45), P(-12, 64)]
  const body = [
    // задняя нога (на отлёте) в полосатых брюках
    pen.poly([P(0, 46), P(9, 46), P(24, 34), P(40, 29), P(38, 22), P(20, 26)], { fill: '#868b90', j }),
    stripes([P(6, 43), P(22, 31), P(37, 26)]),
    pen.poly([P(36, 31), P(46, 28), P(46, 18), P(35, 21)], { fill: C.ink, j }),
    // передняя нога
    pen.poly([P(-7, 46), P(2, 46), P(-7, 24), P(-9, 6), P(-17, 6), P(-15, 25)], { fill: '#868b90', j }),
    stripes([P(-3, 44), P(-11, 24), P(-13, 8)]),
    stripes([P(-6, 40), P(-13, 22)]),
    pen.poly([P(-18, 7), P(-8, 7), P(-8, 0), P(-25, 0)], { fill: C.ink, j }),
    // ряса на ватине, пола подобрана
    pen.poly(hull, { fill: robe, j }),
    pen.poly(hull, { fill: 'url(#hatch-paper)', op: 0.07, j }),
    pen.line([P(-6, 38), P(8, 30), P(26, 26)], { stroke: robeL, sw: 1.1 * u, j: 0.4 }),
    pen.line([P(-6, 38), P(4, 44), P(15, 46)], { stroke: robeL, sw: 1.1 * u, j: 0.4 }),
    pen.line([P(-1, 82), P(2, 50)], { stroke: robeL, sw: 1 * u, j: 0.4 }),
    // рука на отлёте
    pen.line([P(7, 79), P(18, 69), P(26, 63)], { stroke: robeL, sw: 8 * u, j: 0.5 }),
    pen.blob(28.5 * u, -61.5 * u, 3.4 * u, 3.2 * u, { fill: skin, j: 0.5 }),
    // шея, волосы, голова
    pen.poly([P(-4, 87), P(2, 87), P(3, 81), P(-4, 81)], { fill: skin, j: j * 0.5 }),
    pen.poly([P(-7, 99), P(1, 102), P(7, 99), P(11, 90), P(13, 80), P(7, 78), P(4, 88)], { fill: hair, j }),
    pen.blob(-3 * u, -92 * u, 7.2 * u, 8 * u, { fill: skin, j: j * 0.5 }),
    pen.poly([P(-9.6, 93.4), P(-14, 89.6), P(-9.4, 88.6)], { fill: skin, j: j * 0.3 }),
    // пышет жаром
    `<circle cx="${(-5.4 * u).toFixed(1)}" cy="${(-90.4 * u).toFixed(1)}" r="${(2.5 * u).toFixed(1)}" fill="#d9523c" opacity=".75"/>`,
    `<circle cx="${(-11.6 * u).toFixed(1)}" cy="${(-90 * u).toFixed(1)}" r="${(1.5 * u).toFixed(1)}" fill="#d9523c" opacity=".8"/>`,
    // бойкий чёрный глаз
    `<circle cx="${(-7 * u).toFixed(1)}" cy="${(-93.8 * u).toFixed(1)}" r="${(1.15 * u).toFixed(1)}" fill="${C.ink}"/>`,
    pen.line([P(-9.6, 96.6), P(-4.6, 95.6)], { stroke: hair, sw: 1 * u, j: 0.2 }),
    // борода и усы
    pen.poly([P(-10, 88.4), P(-11.4, 82), P(-8, 73), P(-1, 69), P(5, 75), P(4, 88), P(0, 86), P(-5, 87)], { fill: hair, j }),
    pen.poly([P(-12.6, 88.6), P(-4, 89.4), P(-3, 87), P(-12, 86)], { fill: hair, j: j * 0.4 }),
    // шляпа
    pen.poly([P(-16, 98.6), P(10, 100), P(10, 97.6), P(-16, 96.2)], { fill: C.ink, j: j * 0.5 }),
    pen.blob(-3 * u, -102.4 * u, 7.6 * u, 4.6 * u, { fill: C.ink, j: j * 0.5 }),
    // правая рука подбирает рясу
    pen.line([P(-7, 79), P(-14, 61), P(-8, 43)], { stroke: robeL, sw: 8 * u, j: 0.5 }),
    pen.blob(-7.4 * u, -40 * u, 3.5 * u, 3.3 * u, { fill: skin, j: 0.5 }),
  ]
  const heat = [0, 1, 2].map(
    (i) =>
      `<path d="M${((-10 + i * 7) * u).toFixed(1)},${(-108 * u).toFixed(1)} q${(2 * u).toFixed(1)},${(-3 * u).toFixed(1)} 0,${(-6 * u).toFixed(1)} t0,${(-6 * u).toFixed(1)}" ` +
      `fill="none" stroke="#e0603f" stroke-width="${(1.1 * u).toFixed(1)}" stroke-linecap="round"/>`,
  )
  const speed = [[78, 36, 44], [62, 44, 64], [40, 40, 58], [22, 46, 40]].map(([py, x1, len]) =>
    pen.line([P(x1, py), P(x1 + len, py)], { stroke: '#f7f2e4', sw: 1.1 * u, j: 0.6, op: 0.6 }),
  )
  const drops = [[12, 104], [18, 99], [23, 105]].map(([px, py]) => pen.blob(px * u, -py * u, 1.1 * u, 1.7 * u, { fill: '#cfe3ea', j: 0.2 }))
  return g(
    g(
      [g(speed, 'class="fy-speed"'), g([...body, ...drops, g(heat, 'class="fy-heat"')], 'class="fy-bob" style="transform-origin:0 0"')],
      `transform="translate(${x} ${y}) rotate(-9)"`,
    ),
    'class="fy-run"',
  )
}

// ───────────── свет ─────────────

function lampOff(): string {
  // сама лампа (под затемнением): шнур и абажур
  return g([
    pen.line([[955, -4], [955, 126]], { stroke: C.ink, sw: 4, j: 0.5 }),
    pen.poly([[904, 190], [1006, 190], [984, 126], [926, 126]], { fill: '#f3ead0' }),
    pen.rect(940, 112, 30, 16, { fill: '#8a6a3a' }),
  ], 'transform="translate(-20 0)"')
}

function lights(): string {
  return g([
    // лампа над столом
    g(
      [
        `<circle cx="955" cy="210" r="330" fill="url(#hl-lamp)"/>`,
        pen.poly([[904, 192], [1006, 192], [1196, 546], [716, 546]], { fill: '#ffe2a0', op: 0.09, j: 2 }),
        pen.poly([[904, 190], [1006, 190], [984, 126], [926, 126]], { fill: '#fff1c4', op: 0.9 }),
        pen.blob(955, 200, 15, 13, { fill: '#fff6d8', j: 1 }),
      ],
      'class="glow" transform="translate(-20 0)"',
    ),
    g(pen.poly([[949, 204], [961, 204], [957, 186], [953, 186]], { fill: '#ffb84a', cls: 'flame', j: 0.4 }), 'transform="translate(-20 0)"'),
    // свет из второй комнаты
    g(
      [
        pen.rect(1256, 214, 28, FLOOR - 214, { fill: '#f6cf7a', j: 0.8 }),
        pen.poly([[1256, FLOOR], [1284, FLOOR], [1180, H], [1030, H]], { fill: '#f6cf7a', op: 0.3, j: 2 }),
      ],
      'class="crack" transform="translate(-30 0)"',
    ),
    // стон из-за двери
    g(
      [0, 1, 2].map(
        (i) =>
          `<path d="M${1236 - i * 40},${392 - i * 26} Q${1196 - i * 46},${474} ${1236 - i * 40},${556 + i * 26}" fill="none" stroke="#f7f2e4" stroke-width="${7 - i}" stroke-linecap="round"/>`,
      ),
      'class="moan" transform="translate(-30 0)"',
    ),
    // в топке тлеют угли
    ...[0, 1, 2].map((i) => `<circle cx="${450 + i * 18}" cy="596" r="3.4" fill="#f08a3c"/>`),
    // холодный свет с улицы — из открытой наружной двери
    pen.poly([[-10, 748], [150, 760], [250, H], [-10, H]], { fill: '#a9c0d6', op: 0.16, j: 2 }),
    pen.rect(-10, 120, 22, FLOOR - 120, { fill: '#a9c0d6', op: 0.5, j: 1 }),
  ])
}

const defs =
  `<defs>` +
  `<pattern id="hl-wall" width="76" height="96" patternUnits="userSpaceOnUse">` +
  `<rect width="76" height="96" fill="#cbbd96"/><rect width="16" height="96" fill="#bfb089"/>` +
  `<path d="M46,26 l9,13 l-9,13 l-9,-13z" fill="#b6a67e"/><circle cx="46" cy="76" r="3" fill="#b6a67e"/></pattern>` +
  `<radialGradient id="hl-shade" cx="935" cy="230" r="1180" gradientUnits="userSpaceOnUse">` +
  `<stop offset="0" stop-color="#2b3350" stop-opacity="0"/><stop offset=".3" stop-color="#2b3350" stop-opacity=".22"/>` +
  `<stop offset=".7" stop-color="#2b3350" stop-opacity=".52"/><stop offset="1" stop-color="#2b3350" stop-opacity=".7"/></radialGradient>` +
  `<radialGradient id="hl-lamp" cx="955" cy="210" r="330" gradientUnits="userSpaceOnUse">` +
  `<stop offset="0" stop-color="#ffd98a" stop-opacity=".42"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient>` +
  `</defs>`

const svg = [
  defs,
  `<style>${css}</style>`,
  room(),
  entry(),
  stove(),
  windowEve(),
  commode(),
  table(),
  calendar(),
  door(),
  corner(),
  lampOff(),
  // запах лекарств
  g(
    [0, 1, 2].map(
      (i) =>
        `<path d="M${640 + i * 46},${452} q10,-14 0,-28 t0,-28" fill="none" stroke="#9db38f" stroke-width="5" stroke-linecap="round"/>`,
    ),
    'class="whiff"',
  ),
  ippolit(pen, { x: 196, y: 866, h: 470, look: 'right', hat2: true, cls: 'ipp' }),
  kuznetsova(1086, 858, 400),
  g(fyodor(1120, 872, 424), 'class="who fyodor"'),
  strayChair(),
  `<rect class="shade" width="${W}" height="${H}" fill="url(#hl-shade)"/>`,
  `<rect class="shade" width="300" height="${H}" fill="#1f2a44" opacity=".3"/>`,
  lights(),
].join('')

export const hall: SceneDef = {
  id: 'hall',
  title: 'Дома',
  size: [W, H],
  svg,
  views: {
    wide: [0, 0, W, H],
    ipp: [0, 300, 600, 640],
    fyodor: [0, 240, 1400, 760],
    kuz: [840, 360, 560, 560],
    door: [1100, 170, 420, 640],
  },
  hotspots: {},
}
