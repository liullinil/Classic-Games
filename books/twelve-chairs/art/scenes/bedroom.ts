// Комната Ипполита Матвеевича, утро пятницы 15 апреля 1927 года.
// Герой одевается на глазах: ночная рубашка → брюки и сапоги → лунный жилет и люстриновый пиджачок.

import { man } from '../../../../src/art/figure'
import { C, Pen, g } from '../../../../src/art/kit'
import type { SceneDef } from '../../../../src/engine/types'
import { IPP, ippolit } from '../people'

const W = 1600
const H = 1000
const FLOOR = 716 // стык стены и пола
const pen = new Pen(1504)

const css = `
.sc-bedroom .who{display:none}
.sc-bedroom:not([data-f-legs]) .ipp-bed,
.sc-bedroom[data-f-legs]:not([data-f-top]) .ipp-half,
.sc-bedroom[data-f-top] .ipp-full,
.sc-bedroom[data-f-top] .refl,
.sc-bedroom[data-f-blur] .pn-table,
.sc-bedroom:not([data-f-legs]) .on-chair-legs,
.sc-bedroom:not([data-f-top]) .on-chair-top,
.sc-bedroom[data-f-kl] .kl{display:inline}
.sc-bedroom .lamp{transform-box:fill-box;transform-origin:50% 0}
.sc-bedroom.fx-lamp .lamp{animation:bd-lamp 1.5s ease-in-out}
@keyframes bd-lamp{0%,100%{transform:rotate(0)}12%{transform:rotate(4deg)}28%{transform:rotate(-4deg)}44%{transform:rotate(3deg)}60%{transform:rotate(-2.4deg)}80%{transform:rotate(1.2deg)}}
.sc-bedroom .drop{transform-box:fill-box;transform-origin:50% 0;animation:bd-drop 3.4s ease-in-out infinite alternate}
.sc-bedroom .drop:nth-child(2n){animation-duration:2.7s;animation-direction:alternate-reverse}
@keyframes bd-drop{from{transform:rotate(-5deg)}to{transform:rotate(5deg)}}
.sc-bedroom.fx-lamp .drop{animation-duration:.22s}
.sc-bedroom .boom path{animation:bd-boom 1.1s ease-out infinite}
.sc-bedroom .boom path:nth-child(2){animation-delay:.18s}
.sc-bedroom .boom path:nth-child(3){animation-delay:.36s}
@keyframes bd-boom{0%{opacity:0}25%{opacity:.9}100%{opacity:0}}
.sc-bedroom .beam{animation:bd-beam 7s ease-in-out infinite alternate}
@keyframes bd-beam{from{opacity:.16}to{opacity:.26}}
.sc-bedroom .steam path{animation:bd-steam 3s ease-in-out infinite}
.sc-bedroom .steam path:nth-child(2){animation-delay:-1.5s}
@keyframes bd-steam{0%{opacity:0;transform:translateY(6px)}40%{opacity:.7}100%{opacity:0;transform:translateY(-16px)}}
`

function room(): string {
  const stripes: string[] = []
  for (let x = 20; x < W; x += 76) {
    stripes.push(pen.rect(x, 0, 22, FLOOR - 40, { fill: '#c2ad78', j: 1.5, op: 0.55 }))
    for (let y = 60; y < FLOOR - 60; y += 120) stripes.push(pen.blob(x + 49, y + ((x / 76) % 2) * 60, 5, 7, { fill: '#a98f5c', j: 0.8, op: 0.6 }))
  }
  const boards: string[] = []
  for (let i = 0; i < 9; i++) {
    const y = FLOOR + 10 + i * i * 3.4 + i * 6
    boards.push(pen.line([[-10, y], [800, y + pen.j(3)], [W + 10, y]], { stroke: '#6b4f33', sw: 2.6, j: 1.4 }))
  }
  return g([
    pen.rect(-10, -10, W + 20, FLOOR + 10, { fill: '#cdb988', j: 0 }),
    stripes.join(''),
    pen.rect(-10, FLOOR - 44, W + 20, 46, { fill: '#7b5d3f', j: 2 }),
    pen.rect(-10, FLOOR - 48, W + 20, 8, { fill: '#5b4330', j: 1.5 }),
    pen.rect(-10, FLOOR, W + 20, H - FLOOR + 10, { fill: '#8d6a46', j: 0 }),
    boards.join(''),
    // тень в углах: домик полутёмный
    pen.rect(-10, -10, W + 20, 120, { fill: 'url(#hatch)', op: 0.12, j: 0 }),
    pen.rect(1180, -10, 430, FLOOR + 10, { fill: 'url(#hatch)', op: 0.1, j: 0 }),
  ])
}

function windowAndBed(): string {
  const bedY = 690
  return g([
    // окно
    pen.rect(96, 150, 300, 380, { fill: '#f3ead0' }),
    pen.rect(114, 168, 264, 344, { fill: '#f7efcf' }),
    pen.blob(310, 240, 44, 44, { fill: '#fff8d6', j: 2 }),
    pen.line([[114, 420], [200, 380], [260, 330], [300, 250]], { stroke: '#8a7350', sw: 5, j: 2 }),
    pen.line([[226, 358], [286, 372]], { stroke: '#8a7350', sw: 3 }),
    pen.line([[262, 328], [240, 270]], { stroke: '#8a7350', sw: 3 }),
    pen.line([[246, 168], [246, 512]], { stroke: '#f3ead0', sw: 10 }),
    pen.line([[114, 320], [378, 320]], { stroke: '#f3ead0', sw: 10 }),
    // занавески
    pen.poly([[96, 150], [190, 150], [150, 300], [128, 470], [96, 530]], { fill: '#f6f1e2', j: 2 }),
    pen.poly([[396, 150], [306, 150], [344, 300], [366, 470], [396, 530]], { fill: '#f6f1e2', j: 2 }),
    pen.poly([[96, 150], [190, 150], [150, 300], [128, 470], [96, 530]], { fill: 'url(#dots-fine)', op: 0.16, j: 2 }),
    pen.poly([[396, 150], [306, 150], [344, 300], [366, 470], [396, 530]], { fill: 'url(#dots-fine)', op: 0.16, j: 2 }),
    pen.rect(78, 132, 336, 22, { fill: '#7b5d3f' }),
    pen.rect(80, 528, 332, 16, { fill: '#e6dcc0' }),
    // свет из окна
    `<polygon class="beam" points="114,512 378,512 760,${H} 250,${H}" fill="#fff6cf" opacity=".2"/>`,
    // кровать: железная, с шишечками
    pen.rect(60, 548, 16, 266, { fill: C.ink2, j: 1 }),
    pen.rect(546, 600, 16, 214, { fill: C.ink2, j: 1 }),
    pen.blob(68, 540, 13, 13, { fill: C.ochre, j: 0.8 }),
    pen.blob(554, 592, 12, 12, { fill: C.ochre, j: 0.8 }),
    ...[110, 150, 190].map((x) => pen.line([[x, 566], [x, bedY]], { stroke: C.ink2, sw: 5 })),
    pen.line([[68, 566], [228, 566]], { stroke: C.ink2, sw: 7 }),
    pen.rect(64, bedY - 4, 496, 44, { fill: '#e9e0c6', j: 2 }),
    pen.rect(64, bedY + 36, 496, 30, { fill: '#5b4330', j: 1.5 }),
    // подушка и откинутое одеяло
    pen.blob(160, bedY - 28, 86, 34, { fill: '#f6f1e2', j: 3 }),
    pen.blob(160, bedY - 28, 86, 34, { fill: 'url(#hatch-fine)', op: 0.07, j: 3 }),
    pen.poly([[250, bedY - 30], [560, bedY - 16], [562, bedY + 44], [246, bedY + 40]], { fill: '#9c3b2c', j: 3 }),
    pen.poly([[250, bedY - 30], [330, bedY - 60], [392, bedY - 22], [300, bedY + 4]], { fill: '#f6f1e2', j: 2.4 }),
    pen.poly([[250, bedY - 30], [560, bedY - 16], [562, bedY + 44], [246, bedY + 40]], { fill: 'url(#hatch-x)', op: 0.14, j: 3 }),
  ])
}

function tableAndChair(): string {
  const t = 650 // крышка тумбочки
  return g([
    // тумбочка
    pen.rect(592, t, 132, 164, { fill: '#7b5d3f' }),
    pen.rect(584, t - 12, 148, 16, { fill: '#5b4330' }),
    pen.rect(606, t + 22, 104, 48, { fill: '#93714f' }),
    `<circle cx="658" cy="${t + 46}" r="5" fill="${C.ochre}"/>`,
    pen.rect(606, t + 84, 104, 66, { fill: '#93714f' }),
    // будильник: половина восьмого
    pen.blob(700, t - 36, 21, 21, { fill: C.ochre, j: 0.8 }),
    pen.blob(700, t - 36, 15, 15, { fill: '#f7f1dc', j: 0.6 }),
    pen.line([[700, t - 36], [700, t - 25]], { stroke: C.ink, sw: 2.4, j: 0 }),
    pen.line([[700, t - 36], [695, t - 31]], { stroke: C.ink, sw: 3, j: 0 }),
    pen.blob(688, t - 58, 7, 5, { fill: C.ochre, j: 0.5 }),
    pen.blob(712, t - 58, 7, 5, { fill: C.ochre, j: 0.5 }),
    // стакан молока: морозный, с жилкой
    pen.poly([[610, t - 52], [644, t - 52], [640, t - 12], [614, t - 12]], { fill: '#dfe9e6', j: 0.8 }),
    pen.poly([[613, t - 44], [641, t - 44], [639, t - 14], [615, t - 14]], { fill: '#fbf8ee', j: 0.6 }),
    pen.line([[620, t - 50], [625, t - 34], [621, t - 16]], { stroke: '#b7cbc7', sw: 1.6 }),
    g(
      [`<path d="M620,${t - 58} q-7,-10 0,-20 t0,-18" fill="none" stroke="#fbf8ee" stroke-width="3" stroke-linecap="round"/>`,
       `<path d="M634,${t - 58} q7,-10 0,-20 t0,-18" fill="none" stroke="#fbf8ee" stroke-width="3" stroke-linecap="round"/>`],
      'class="steam"',
    ),
    // пенсне на тумбочке (пока его не надели)
    g(
      [
        `<circle cx="656" cy="${t - 20}" r="8" fill="#ffffff" fill-opacity=".5" stroke="${IPP.gold}" stroke-width="2.6"/>`,
        `<circle cx="676" cy="${t - 20}" r="8" fill="#ffffff" fill-opacity=".5" stroke="${IPP.gold}" stroke-width="2.6"/>`,
        `<path d="M664,${t - 22} q2,-7 4,0" fill="none" stroke="${IPP.gold}" stroke-width="2.6"/>`,
        `<path d="M684,${t - 20} q10,2 12,12" fill="none" stroke="${C.ink2}" stroke-width="1.4"/>`,
      ],
      'class="who pn-table"',
    ),
    // венский стул
    pen.line([[806, 812], [814, 700]], { stroke: '#5b3a22', sw: 9 }),
    pen.line([[924, 812], [918, 700]], { stroke: '#5b3a22', sw: 9 }),
    pen.line([[828, 800], [832, 700]], { stroke: '#47301d', sw: 7 }),
    pen.line([[902, 800], [900, 700]], { stroke: '#47301d', sw: 7 }),
    `<path d="M812,700 Q800,520 866,512 Q932,520 920,700" fill="none" stroke="#5b3a22" stroke-width="10" stroke-linecap="round"/>`,
    `<path d="M834,690 Q830,580 866,574 Q902,580 898,690" fill="none" stroke="#5b3a22" stroke-width="6" stroke-linecap="round"/>`,
    pen.blob(866, 700, 66, 16, { fill: '#a9834f', j: 1.4 }),
    // на спинке: лунный жилет в серебряную звезду и люстриновый пиджачок
    g(
      [
        pen.poly([[800, 530], [934, 530], [948, 700], [786, 700]], { fill: IPP.jacket, j: 2.4 }),
        pen.poly([[800, 530], [934, 530], [948, 700], [786, 700]], { fill: 'url(#hatch-paper)', op: 0.12, j: 2.4 }),
        pen.poly([[822, 524], [912, 524], [922, 668], [812, 668]], { fill: IPP.vest, j: 2 }),
        pen.poly([[850, 524], [884, 524], [868, 590]], { fill: IPP.jacketD, j: 1 }),
        ...[[832, 560], [900, 566], [840, 610], [896, 620], [866, 640], [824, 646], [908, 652], [858, 606]].map(
          ([x, y]) => `<path d="M${x},${y - 5} l1.6,3.4 l3.6,.4 l-2.7,2.5 l.8,3.6 l-3.3,-1.9 l-3.3,1.9 l.8,-3.6 l-2.7,-2.5 l3.6,-.4z" fill="#ffffff"/>`,
        ),
      ],
      'class="who on-chair-top"',
    ),
    // на сиденье: довоенные штучные брюки; под стулом — короткие мягкие сапоги с узкими квадратными носами
    g(
      [
        pen.poly([[800, 684], [934, 688], [940, 716], [930, 800], [898, 800], [892, 720], [798, 714]], { fill: IPP.trousers, j: 2 }),
        ...[812, 832, 852, 872, 892, 912].map((x) => pen.line([[x, 688], [x + 3, 712]], { stroke: '#7b7785', sw: 1.6, j: 0.6 })),
        ...[904, 918].map((x) => pen.line([[x, 716], [x, 796]], { stroke: '#7b7785', sw: 1.6, j: 0.6 })),
        pen.line([[900, 800], [914, 812], [926, 800]], { stroke: '#d9d3c0', sw: 2 }),
        pen.poly([[742, 760], [776, 760], [778, 806], [800, 806], [800, 820], [742, 820]], { fill: IPP.boots, j: 1.4 }),
        pen.poly([[694, 768], [726, 768], [728, 808], [752, 808], [752, 822], [694, 822]], { fill: '#2c211b', j: 1.4 }),
      ],
      'class="who on-chair-legs"',
    ),
  ])
}

function washstand(): string {
  return g([
    // зеркало
    pen.blob(1090, 420, 96, 130, { fill: '#5b3a22', j: 2 }),
    pen.blob(1090, 420, 82, 116, { fill: '#cfe0dc', j: 1.6 }),
    pen.poly([[1040, 340], [1070, 330], [1040, 480], [1022, 470]], { fill: '#f1f8f5', op: 0.6, j: 1.5 }),
    // отражение: седое каре, усы, пенсне
    g(
      [
        pen.blob(1094, 430, 44, 52, { fill: IPP.skin, j: 1.2 }),
        pen.poly([[1048, 432], [1052, 384], [1094, 368], [1136, 384], [1140, 432], [1126, 408], [1062, 408]], { fill: IPP.hair, j: 1.2 }),
        pen.poly([[1046, 452], [1094, 440], [1142, 452], [1134, 466], [1094, 458], [1054, 466]], { fill: IPP.mustache, j: 1 }),
        `<circle cx="1078" cy="424" r="11" fill="#ffffff" fill-opacity=".45" stroke="${IPP.gold}" stroke-width="2.6"/>`,
        `<circle cx="1110" cy="424" r="11" fill="#ffffff" fill-opacity=".45" stroke="${IPP.gold}" stroke-width="2.6"/>`,
        `<path d="M1089,422 q5,-7 10,0" fill="none" stroke="${IPP.gold}" stroke-width="2.6"/>`,
        `<circle cx="1078" cy="424" r="2.4" fill="${C.ink}"/><circle cx="1110" cy="424" r="2.4" fill="${C.ink}"/>`,
        pen.poly([[1090, 432], [1098, 432], [1101, 444], [1087, 444]], { fill: C.skinD, j: 0.5 }),
      ],
      'class="who refl"',
    ),
    pen.rect(1084, 276, 12, 22, { fill: '#5b3a22' }),
    // умывальник
    pen.rect(1004, 640, 176, 176, { fill: '#93714f' }),
    pen.rect(994, 628, 196, 16, { fill: '#e6dcc0' }),
    pen.rect(1018, 668, 70, 130, { fill: '#7b5d3f' }),
    pen.rect(1096, 668, 70, 130, { fill: '#7b5d3f' }),
    // таз и кувшин
    pen.poly([[1014, 600], [1104, 600], [1090, 630], [1028, 630]], { fill: '#f1f0e8', j: 1.2 }),
    pen.line([[1016, 604], [1102, 604]], { stroke: '#4b7191', sw: 3 }),
    pen.poly([[1124, 560], [1160, 560], [1168, 630], [1116, 630]], { fill: '#f1f0e8', j: 1.2 }),
    pen.poly([[1128, 560], [1156, 560], [1150, 540], [1122, 536]], { fill: '#f1f0e8', j: 1 }),
    `<path d="M1162,572 q20,14 4,40" fill="none" stroke="#f1f0e8" stroke-width="7"/>`,
    pen.line([[1124, 590], [1164, 590]], { stroke: '#4b7191', sw: 3 }),
    // щётка и гребёнка
    pen.rect(1040, 616, 46, 9, { fill: '#5b3a22' }),
    ...[1044, 1052, 1060, 1068, 1076].map((x) => pen.line([[x, 616], [x, 608]], { stroke: C.ink2, sw: 2.2, j: 0.3 })),
    // полотенце на гвозде
    pen.poly([[1200, 470], [1244, 470], [1248, 610], [1196, 606]], { fill: '#f6f1e2', j: 2 }),
    pen.line([[1198, 580], [1246, 584]], { stroke: C.red, sw: 4 }),
    pen.line([[1198, 592], [1246, 596]], { stroke: C.red, sw: 2 }),
    `<circle cx="1222" cy="468" r="5" fill="${C.ink2}"/>`,
  ])
}

function doorAndGaloshes(): string {
  return g([
    pen.rect(1298, 300, 226, 500, { fill: '#5b4330' }),
    pen.rect(1314, 316, 194, 484, { fill: '#221a15' }),
    // распахнутая створка
    pen.poly([[1508, 316], [1574, 286], [1574, 838], [1508, 800]], { fill: '#8a6a48', j: 2 }),
    pen.poly([[1520, 350], [1562, 334], [1562, 520], [1520, 526]], { fill: '#7b5d3f', j: 1.4 }),
    pen.poly([[1520, 560], [1562, 560], [1562, 790], [1520, 766]], { fill: '#7b5d3f', j: 1.4 }),
    `<circle cx="1526" cy="548" r="6" fill="${C.ochre}"/>`,
    // немытые калоши
    pen.poly([[1206, 806], [1262, 800], [1280, 822], [1274, 836], [1204, 836]], { fill: '#17120f', j: 1.4 }),
    pen.poly([[1214, 808], [1250, 804], [1254, 816], [1216, 818]], { fill: '#a83a2c', j: 1 }),
    pen.poly([[1150, 818], [1204, 812], [1222, 834], [1216, 848], [1148, 848]], { fill: '#17120f', j: 1.4 }),
    pen.poly([[1158, 820], [1192, 816], [1196, 828], [1160, 830]], { fill: '#a83a2c', j: 1 }),
    pen.blob(1268, 838, 16, 5, { fill: '#6f5b46', j: 1.4 }),
    pen.blob(1206, 850, 20, 5, { fill: '#6f5b46', j: 1.4 }),
    pen.blob(1238, 846, 8, 3, { fill: '#6f5b46', j: 1 }),
  ])
}

/** Чугунная лампа с ядром, дробью и пыльными стеклянными цацками. */
function lamp(): string {
  const x = 800
  const drops: string[] = []
  for (let i = 0; i < 9; i++) {
    const dx = x - 112 + i * 28
    const dy = 214 + Math.abs(i - 4) * -3
    drops.push(
      g(
        [
          pen.line([[dx, dy], [dx, dy + 16]], { stroke: C.ink2, sw: 1.6, j: 0 }),
          pen.poly([[dx, dy + 14], [dx + 7, dy + 30], [dx, dy + 44], [dx - 7, dy + 30]], { fill: '#b9c7c6', j: 0.6 }),
          pen.poly([[dx, dy + 14], [dx + 7, dy + 30], [dx, dy + 30]], { fill: '#dfe9e6', j: 0.4 }),
        ],
        'class="drop"',
      ),
    )
  }
  return g(
    [
      pen.line([[x, -10], [x, 120]], { stroke: C.ink, sw: 4, j: 0.6 }),
      ...[20, 50, 80, 110].map((y) => pen.blob(x, y, 5, 8, { fill: 'none', stroke: C.ink, sw: 2.6, j: 0.3 })),
      // чугунный венец
      pen.poly([[x - 30, 120], [x + 30, 120], [x + 22, 150], [x - 22, 150]], { fill: C.ink, j: 1 }),
      pen.poly([[x - 128, 216], [x + 128, 216], [x + 60, 150], [x - 60, 150]], { fill: '#2b2622', j: 1.6 }),
      pen.poly([[x - 128, 216], [x + 128, 216], [x + 60, 150], [x - 60, 150]], { fill: 'url(#hatch-paper)', op: 0.1, j: 1.6 }),
      pen.rect(x - 132, 212, 264, 10, { fill: C.ink, j: 1 }),
      // резервуар и стекло
      pen.blob(x, 244, 30, 20, { fill: '#8a7a55', j: 1 }),
      pen.poly([[x - 12, 176], [x + 12, 176], [x + 16, 226], [x - 16, 226]], { fill: '#e9e3c9', op: 0.75, j: 0.8 }),
      // ядро-противовес на блоке, внутри — дробь
      pen.line([[x + 62, 150], [x + 150, 96], [x + 150, 290]], { stroke: C.ink, sw: 2.6, j: 0.8 }),
      pen.blob(x + 150, 92, 9, 9, { fill: C.ink2, j: 0.5 }),
      pen.blob(x + 150, 318, 30, 30, { fill: C.ink, j: 1.2 }),
      pen.blob(x + 140, 308, 9, 7, { fill: '#4a433b', j: 0.6 }),
      ...[[-8, 8], [4, 12], [10, 0], [-2, -6], [8, -12]].map(([dx, dy]) => `<circle cx="${x + 150 + dx}" cy="${322 + dy}" r="2.6" fill="#77706a"/>`),
      drops.join(''),
    ],
    'class="lamp"',
  )
}

function hero(): string {
  const base = { y: 836, h: 372 }
  return [
    // только что проснулся: сидит на постели в ночной рубашке, спустив ноги
    ippolit(pen, {
      ...base,
      x: 420,
      y: 842,
      sit: true,
      look: 'right',
      plain: true,
      coat: '#f3efe2',
      coatD: '#dcd5bf',
      legs: IPP.skin,
      boots: IPP.skin,
      skirt: 0.5,
      arms: 'front',
      cls: 'who ipp-bed',
    }),
    // брюки и сапоги надеты, сорочка
    ippolit(pen, { ...base, x: 700, look: 'right', plain: true, coat: '#f3efe2', coatD: '#dcd5bf', skirt: 0.05, cls: 'who ipp-half' }),
    // при полном параде
    ippolit(pen, { ...base, x: 960, look: 'right', cls: 'who ipp-full' }),
  ].join('')
}

/** Клавдия Ивановна: маленькая, в теле, с усами как кисточки для бритья и пушечным голосом. */
function klavdia(): string {
  const boom = g(
    [
      `<path d="M1298,470 q-34,34 0,70" fill="none" stroke="${C.red}" stroke-width="6" stroke-linecap="round"/>`,
      `<path d="M1262,446 q-56,58 0,118" fill="none" stroke="${C.red}" stroke-width="6" stroke-linecap="round"/>`,
      `<path d="M1226,422 q-78,82 0,166" fill="none" stroke="${C.red}" stroke-width="6" stroke-linecap="round"/>`,
    ],
    'class="boom"',
  )
  const fig = man(pen, {
    x: 1410,
    y: 838,
    h: 292,
    wide: 1.5,
    skirt: 1,
    coat: '#5b3f55',
    coatD: '#432d3f',
    skin: '#e3bd9c',
    hat: 'kerchief',
    hatC: '#f6f1e2',
    look: 'left',
    arms: 'front',
    extra: (u) => {
      const w = 1.5 * u
      const hx = -1.2 * w
      return (
        // шаль
        `<path d="M${-13 * w},${-82 * u} L${13 * w},${-82 * u} L${12 * w},${-70 * u} L${0},${-62 * u} L${-12 * w},${-70 * u}Z" fill="#8a5a3c"/>` +
        `<path d="M${-13 * w},${-82 * u} L${13 * w},${-82 * u} L${12 * w},${-70 * u} L${0},${-62 * u} L${-12 * w},${-70 * u}Z" fill="url(#dots-fine)" opacity=".25"/>` +
        // рот, гремящий пушечным голосом
        `<ellipse cx="${hx - 3.4 * w}" cy="${-86.6 * u}" rx="${2.1 * w}" ry="${2 * u}" fill="#7a2418"/>` +
        // усы — кисточки для бритья
        `<path d="M${hx - 3.6 * w},${-90 * u} l${-3.4 * w},${3.4 * u} l${1.6 * w},${0.6 * u} l${0.6 * w},${-1.2 * u} l${0.9 * w},${1.3 * u} l${1 * w},${-1.6 * u}z" fill="#8f8478"/>` +
        `<path d="M${hx - 1.2 * w},${-90 * u} l${2.8 * w},${3.4 * u} l${-1.4 * w},${0.6 * u} l${-0.6 * w},${-1.2 * u} l${-0.9 * w},${1.3 * u} l${-0.8 * w},${-1.6 * u}z" fill="#8f8478"/>` +
        // оборка чепца
        [-7, -4, -1, 2, 5]
          .map((k) => `<circle cx="${hx + k * w}" cy="${-99.6 * u + Math.abs(k + 1) * 0.5 * u}" r="${1.8 * u}" fill="#f6f1e2"/>`)
          .join('')
      )
    },
  })
  return g([fig, boom], 'class="who kl"')
}

const svg = [
  `<style>${css}</style>`,
  room(),
  // рамочка на стене
  pen.rect(470, 300, 96, 124, { fill: '#5b3a22' }),
  pen.rect(482, 312, 72, 100, { fill: '#e6dcc0' }),
  pen.blob(518, 350, 16, 19, { fill: '#b9a88a', j: 1 }),
  pen.poly([[494, 412], [542, 412], [536, 380], [518, 372], [500, 380]], { fill: '#8f8478', j: 1 }),
  windowAndBed(),
  washstand(),
  doorAndGaloshes(),
  tableAndChair(),
  klavdia(),
  hero(),
  lamp(),
].join('')

export const bedroom: SceneDef = {
  id: 'bedroom',
  title: 'Домик Ипполита Матвеевича',
  size: [W, H],
  svg,
  views: {
    wide: [0, 0, W, H],
    talk: [700, 120, 900, 800],
    pincenez: [300, 420, 620, 500],
    trousers: [560, 400, 560, 500],
    vest: [560, 380, 560, 500],
    mirror: [820, 240, 520, 620],
    kl: [1060, 300, 540, 600],
    lamp: [520, 0, 620, 440],
    // глава IV
    sleepless: [300, 400, 640, 520],
    dye: [900, 300, 520, 560],
    dyed: [960, 300, 300, 300],
    stink: [500, 120, 900, 700],
    casket: [300, 420, 600, 480],
    money: [320, 440, 520, 440],
    lock: [1060, 260, 540, 640],
  },
  hotspots: {
    pincenez: [666, 630],
    trousers: [880, 726],
    vest: [866, 600],
    mirror: [1090, 420],
    casket: [600, 640],
  },
}
