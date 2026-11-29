// Загс уездного города N: стол регистрации смертей и браков.
// Слева дверь канцелярии и перильца для посетителей, посередине — часы над лозунгом и стол,
// похожий на надгробную плиту, справа — окно на Старопанскую площадь и стол сослуживцев.

import { man } from '../../../../src/art/figure'
import { C, Pen, g, text } from '../../../../src/art/kit'
import type { SceneDef } from '../../../../src/engine/types'
import { bezEyes, bezenchuk, ippolit } from '../people'

const W = 1600
const H = 1000
const pen = new Pen(1504)

/** Пол, на котором стоят люди у столов. */
const FLOOR = 900
/** Окно: проём. */
const WX = 1196
const WY = 136
const WW = 328
const WH = 418

const css = `
.sc-zags{--zsky:#f1e0b2;--zglow:#fbf0cf;--frame:#efe7d0;--shade:#1c1915;--shade-o:0;--sunf:1;
--zy:#e3bf55;--zw:#f6f0dc;--zg:#7c6851;--zp:#b89a69;--zf:#c7b387;--zc:#cdab7c}
.sc-zags[data-time="evening"]{--zsky:#b9d1d2;--zglow:#f0cfb8;--frame:#9ba7a8;--shade:#33445f;--shade-o:.52;--sunf:0;
--zy:#a8975a;--zw:#bcc6c2;--zg:#514b45;--zp:#7f7662;--zf:#7f9190;--zc:#857b68}
.sc-zags .zsky{fill:var(--zsky);transition:fill 1.2s}
.sc-zags .zy{fill:var(--zy);transition:fill 1.2s}
.sc-zags .zw{fill:var(--zw);transition:fill 1.2s}
.sc-zags .zg{fill:var(--zg);transition:fill 1.2s}
.sc-zags .zp{fill:var(--zp);transition:fill 1.2s}
.sc-zags .zf{fill:var(--zf);transition:fill 1.2s}
.sc-zags .zc{fill:var(--zc);transition:fill 1.2s}
.sc-zags .frame{fill:var(--frame);transition:fill 1.2s}
.sc-zags .shade{fill:var(--shade);opacity:var(--shade-o);mix-blend-mode:multiply;transition:opacity 1.2s,fill 1.2s}
.sc-zags .sunfloor{opacity:var(--sunf);transition:opacity 1.2s}
.sc-zags .h-pm{display:none}
.sc-zags[data-time="evening"] .h-pm{display:inline}
.sc-zags[data-time="evening"] .h-am{display:none}
.sc-zags .who{display:none}
.sc-zags .ipp-stand{display:inline}
.sc-zags[data-f-cushion]:not([data-f-bezdoor]) .ipp-stand{display:none}
.sc-zags[data-f-cushion]:not([data-f-sun]):not([data-f-bezdoor]) .ipp-sit{display:inline}
.sc-zags[data-f-sun]:not([data-f-bezdoor]) .ipp-speech{display:inline}
.sc-zags[data-f-cushion]:not([data-f-bezdoor]) .cushion{display:inline}
.sc-zags[data-f-couple] .couple{display:inline}
.sc-zags[data-f-sun]:not([data-f-bezdoor]) .sun{display:inline}
.sc-zags[data-f-car] .car{display:inline}
.sc-zags[data-f-bezwalk] .car,.sc-zags[data-time="evening"] .car{display:none}
.sc-zags[data-f-bezwalk] .bezwalk{display:inline}
.sc-zags[data-time="evening"] .bezwalk{display:none}
.sc-zags[data-f-birds] .birds{display:inline}
.sc-zags[data-f-bezdoor] .bezdoor{display:inline}
.sc-zags[data-f-bezdoor] .door-closed{display:none}
.sc-zags .pend{transform-box:fill-box;transform-origin:50% 0;animation:zg-pend .82s ease-in-out infinite alternate}
@keyframes zg-pend{from{transform:rotate(-12deg)}to{transform:rotate(12deg)}}
.sc-zags .clockbody{transform-box:fill-box;transform-origin:50% 50%;animation:zg-breathe 1.64s ease-in-out infinite}
@keyframes zg-breathe{0%,100%{transform:scale(1)}50%{transform:scale(1.014)}}
.sc-zags .leg{transform-box:fill-box;transform-origin:50% 0;animation:zg-shiver .26s ease-in-out infinite alternate}
.sc-zags .leg.l2{animation-delay:-.13s}
@keyframes zg-shiver{from{transform:rotate(-.8deg)}to{transform:rotate(.8deg)}}
.sc-zags .eyes{animation:zg-eyes 2.4s ease-in-out infinite}
@keyframes zg-eyes{0%,100%{opacity:.75}50%{opacity:1}}
.sc-zags .car-go{animation:zg-car 9s 1.6s linear both}
@keyframes zg-car{from{transform:translateX(0)}to{transform:translateX(500px)}}
.sc-zags .car-wob{transform-box:fill-box;transform-origin:50% 100%;animation:zg-wob .44s ease-in-out infinite alternate}
@keyframes zg-wob{from{transform:rotate(-3.5deg) translateY(0)}to{transform:rotate(3deg) translateY(-4px)}}
.sc-zags .puff{transform-box:fill-box;transform-origin:50% 50%;animation:zg-puff 1.5s linear infinite}
.sc-zags .puff.p2{animation-delay:-.5s}
.sc-zags .puff.p3{animation-delay:-1s}
@keyframes zg-puff{from{transform:translate(0,0) scale(.5);opacity:.95}to{transform:translate(-78px,-30px) scale(2.3);opacity:0}}
.sc-zags .cloud0{transform-box:fill-box;transform-origin:30% 70%;animation:zg-cloud 11s ease-out both}
@keyframes zg-cloud{0%{transform:scale(.15);opacity:0}12%{transform:scale(1);opacity:.96}60%{transform:scale(1.5) translateX(50px);opacity:.75}100%{transform:scale(2.3) translateX(150px);opacity:0}}
.sc-zags .walk-go{animation:zg-walk 16s linear both}
@keyframes zg-walk{from{transform:translateX(0)}to{transform:translateX(-430px)}}
.sc-zags .walk-bob{animation:zg-bob .8s ease-in-out infinite alternate}
@keyframes zg-bob{from{transform:translateY(0)}to{transform:translateY(-3px)}}
.sc-zags .flock{transform-box:fill-box;transform-origin:50% 50%;animation:zg-flock 9s ease-in-out both}
.sc-zags .flock.f2{animation-name:zg-flock2;animation-duration:10s}
.sc-zags .flock.f3{animation-name:zg-flock3;animation-duration:8.2s}
@keyframes zg-flock{0%{transform:translate(0,0) scale(.3);opacity:0}7%{opacity:1}28%{transform:translate(-120px,-64px) scale(1)}48%{transform:translate(-50px,-96px) scale(1)}70%{transform:translate(-190px,-40px) scale(1)}100%{transform:translate(-470px,-150px) scale(.9);opacity:1}}
@keyframes zg-flock2{0%{transform:translate(0,0) scale(.3);opacity:0}9%{opacity:1}30%{transform:translate(-70px,-30px) scale(1)}52%{transform:translate(-170px,-84px) scale(1)}74%{transform:translate(-90px,-70px) scale(1)}100%{transform:translate(-460px,-190px) scale(.9);opacity:1}}
@keyframes zg-flock3{0%{transform:translate(0,0) scale(.3);opacity:0}6%{opacity:1}26%{transform:translate(-40px,-80px) scale(1)}50%{transform:translate(-140px,-20px) scale(1)}72%{transform:translate(-210px,-90px) scale(1)}100%{transform:translate(-480px,-120px) scale(.9);opacity:1}}
.sc-zags .wing{transform-box:fill-box;transform-origin:50% 100%;animation:zg-flap .2s ease-in-out infinite alternate}
@keyframes zg-flap{from{transform:scaleY(1)}to{transform:scaleY(.2)}}
.sc-zags.fx-bells .pane{animation:zg-rattle .1s linear 28}
@keyframes zg-rattle{0%,100%{transform:translate(0,0)}25%{transform:translate(-2.6px,1px)}75%{transform:translate(2.6px,-1px)}}
.sc-zags.fx-bells .bell{transform-box:fill-box;transform-origin:50% 0;animation:zg-bell .26s ease-in-out 11 alternate}
@keyframes zg-bell{from{transform:rotate(-26deg)}to{transform:rotate(26deg)}}
.sc-zags .stamp{transform-box:fill-box;transform-origin:50% 100%}
.sc-zags.fx-stamp .stamp{animation:zg-stamp .6s cubic-bezier(.5,0,.9,.4) 4}
@keyframes zg-stamp{0%,100%{transform:translate(0,0)}45%{transform:translate(10px,-62px) rotate(-7deg)}82%{transform:translate(0,3px)}}
.sc-zags .thump{opacity:0}
.sc-zags.fx-stamp .thump{animation:zg-thump .6s linear 4}
@keyframes zg-thump{0%,76%{opacity:0}84%{opacity:1}100%{opacity:0}}
`

// ───────────── стены и пол ─────────────

function room(): string {
  const sp = new Pen(9)
  const planks: string[] = []
  for (let y = 750; y < H; y += 46) {
    planks.push(pen.line([[-10, y + sp.j(3)], [800, y + sp.j(4)], [W + 10, y + sp.j(3)]], { stroke: '#6b4f36', sw: 3, j: 1.5 }))
  }
  for (let i = 0; i < 18; i++) {
    const row = Math.floor(sp.range(0, 6))
    const x = sp.range(30, W - 30)
    const y = 706 + row * 46
    planks.push(pen.line([[x, y + 3], [x + sp.j(2), y + 43]], { stroke: '#6b4f36', sw: 2.2, j: 0.8 }))
  }
  return g([
    pen.rect(-10, -10, W + 20, 520, { fill: '#e3d7b4', j: 2 }),
    pen.rect(-10, -10, W + 20, 70, { fill: 'url(#hatch)', op: 0.06 }),
    // панель, крашенная масляной краской, и филёнка
    pen.rect(-10, 500, W + 20, 210, { fill: '#8e9a87', j: 2 }),
    pen.rect(-10, 496, W + 20, 11, { fill: '#5b6858', j: 1.2 }),
    pen.rect(-10, 500, W + 20, 26, { fill: 'url(#hatch-fine)', op: 0.1 }),
    // плинтус и пол
    pen.rect(-10, 704, W + 20, 310, { fill: '#8c6c49', j: 2 }),
    planks.join(''),
    pen.rect(-10, 686, W + 20, 22, { fill: '#58402f', j: 1.4 }),
    // крысиная нора в плинтусе — у погрызенного угла стола
    `<path d="M604,708 L604,697 Q615,683 626,697 L626,708Z" fill="${C.ink}"/>`,
    `<path d="M622,705 q9,-5 17,3" fill="none" stroke="#7a6a5a" stroke-width="2.2" stroke-linecap="round"/>`,
  ])
}

function wallThings(): string {
  const bottle = (x: number, h: number, fill: string) =>
    g([
      pen.rect(x, 300 - h, 22, h, { fill, j: 0.8 }),
      pen.rect(x + 7, 300 - h - 12, 8, 13, { fill, j: 0.5 }),
      pen.rect(x + 3, 300 - h + 10, 16, 14, { fill: C.paper, j: 0.5 }),
    ])
  return g([
    // лампочка под жестяным абажуром
    pen.line([[470, -6], [471, 92]], { stroke: C.ink2, sw: 3 }),
    pen.poly([[432, 126], [510, 126], [490, 90], [452, 90]], { fill: '#f3eedb', j: 1 }),
    pen.blob(471, 132, 9, 9, { fill: '#f6e6a8', j: 0.6 }),
    // вешалка; на ней запятнанная касторовая шляпа
    pen.rect(272, 300, 128, 15, { fill: '#6b4a34', j: 1 }),
    ...[294, 336, 378].map((x) => pen.rect(x - 4, 308, 8, 20, { fill: '#4f3626', j: 0.6 })),
    pen.blob(336, 344, 30, 23, { fill: '#4a3f36', j: 1.2 }),
    pen.rect(307, 352, 58, 7, { fill: '#2a2420', j: 0.6 }),
    pen.poly([[290, 359], [382, 359], [374, 370], [298, 370]], { fill: '#3d342d', j: 1 }),
    pen.blob(324, 340, 6, 4, { fill: '#6d5f52', j: 0.8 }),
    pen.blob(349, 334, 4, 3, { fill: '#6d5f52', j: 0.6 }),
    pen.blob(366, 364, 5, 2.4, { fill: '#6d5f52', j: 0.6 }),
    // отрывной календарь: пятница, 15 апреля
    pen.rect(458, 232, 84, 112, { fill: '#f3ead2', j: 1 }),
    pen.rect(458, 232, 84, 24, { fill: C.red, j: 0.8 }),
    text(500, 250, 'АПРЕЛЬ', { size: 13.5, fill: C.paper, ls: 0.16 }),
    text(500, 308, '15', { size: 52, fill: C.ink, weight: 700, ls: 0 }),
    text(500, 332, 'ПЯТНИЦА', { size: 11.5, fill: C.ink2, ls: 0.12, weight: 500 }),
    `<circle cx="500" cy="238" r="3" fill="${C.ink}"/>`,
    // полка с ализариновыми чернилами
    pen.rect(1058, 300, 116, 10, { fill: '#6b4a34', j: 0.8 }),
    pen.poly([[1070, 310], [1078, 310], [1070, 330]], { fill: '#4f3626', j: 0.5 }),
    pen.poly([[1154, 310], [1162, 310], [1162, 330]], { fill: '#4f3626', j: 0.5 }),
    bottle(1070, 46, '#2d3a5c'),
    bottle(1104, 56, '#3a2f5e'),
    bottle(1138, 40, '#2d3a5c'),
  ])
}

// ───────────── часы над лозунгом ─────────────

function clock(): string {
  const cx = 850
  const cy = 124
  const pt = (deg: number, r: number): [number, number] => [cx + Math.sin((deg * Math.PI) / 180) * r, cy - Math.cos((deg * Math.PI) / 180) * r]
  const ticks: string[] = []
  for (let i = 0; i < 12; i++) {
    const a = pt(i * 30, 47)
    const b = pt(i * 30, i % 3 ? 54 : 57)
    ticks.push(
      `<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke="${C.ink}" stroke-width="${i % 3 ? 2 : 4.5}"/>`,
    )
  }
  const hand = (deg: number, len: number, sw: number) => {
    const p = pt(deg, len)
    return `<line x1="${cx}" y1="${cy}" x2="${p[0].toFixed(1)}" y2="${p[1].toFixed(1)}" stroke="${C.ink}" stroke-width="${sw}" stroke-linecap="round"/>`
  }
  const oct: [number, number][] = []
  for (let i = 0; i < 8; i++) oct.push(pt(22.5 + i * 45, 84))
  return g(
    [
      // ящик маятника
      pen.rect(810, 188, 80, 150, { fill: '#5a3a26', j: 1.2 }),
      pen.rect(822, 204, 56, 122, { fill: '#24180f', j: 0.8 }),
      g(
        [
          `<line x1="850" y1="204" x2="850" y2="296" stroke="${C.ochre}" stroke-width="4"/>`,
          `<circle cx="850" cy="300" r="15" fill="${C.ochre}"/>`,
          `<circle cx="845" cy="295" r="4.5" fill="#f3d98a"/>`,
        ],
        'class="pend"',
      ),
      pen.poly([[804, 338], [896, 338], [880, 354], [850, 364], [820, 354]], { fill: '#4a2f1f', j: 1 }),
      // голова часов
      pen.poly([[826, 46], [874, 46], [850, 20]], { fill: '#4a2f1f', j: 1 }),
      pen.poly(oct, { fill: '#5a3a26', j: 1.2 }),
      `<circle cx="${cx}" cy="${cy}" r="64" fill="#f3ead2"/>`,
      `<circle cx="${cx}" cy="${cy}" r="64" fill="none" stroke="${C.ochre}" stroke-width="3.5"/>`,
      ticks.join(''),
      // утром — пять минут десятого, к концу служебного дня — пять
      g([hand(272.5, 30, 6.5), hand(30, 47, 4)], 'class="h-am"'),
      g([hand(150, 30, 6.5), hand(0, 47, 4)], 'class="h-pm"'),
      `<circle cx="${cx}" cy="${cy}" r="5.5" fill="${C.ink}"/>`,
    ],
    'class="clockbody"',
  )
}

function slogan(): string {
  return g([
    pen.rect(662, 376, 376, 110, { fill: '#f3e8c9', j: 1.4 }),
    pen.rect(671, 385, 358, 92, { fill: 'none', stroke: C.red, sw: 5, j: 0.8 }),
    text(850, 421, 'СДЕЛАЛ СВОЕ ДЕЛО —', { size: 28.5, fill: C.ink, weight: 700, ls: 0.06 }),
    text(850, 464, 'И УХОДИ', { size: 41, fill: C.red, weight: 700, ls: 0.16 }),
    ...[
      [668, 382],
      [1032, 382],
      [668, 480],
      [1032, 480],
    ].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="${C.ink2}"/>`),
  ])
}

// ───────────── дверь канцелярии ─────────────

function door(): string {
  const closed = g(
    [
      pen.rect(74, 264, 152, 440, { fill: '#6f4c35', j: 1.4 }),
      // стекло: за дверью двор
      pen.rect(92, 286, 116, 142, { fill: '#d9e4d2', j: 0.8 }),
      pen.rect(92, 392, 116, 36, { fill: '#9a7c52', j: 0.8 }),
      ...[110, 132, 154, 176, 196].map((x) => pen.line([[x, 393], [x + 1, 427]], { stroke: '#7a6040', sw: 2, j: 0.5 })),
      // свидетели, за которыми невеста сбегала во двор
      g(
        [
          pen.poly([[106, 428], [150, 428], [146, 388], [110, 388]], { fill: '#5d6a5a', j: 0.8 }),
          pen.blob(128, 370, 13, 15, { fill: C.skin, j: 0.7 }),
          pen.poly([[114, 364], [142, 364], [140, 353], [128, 349], [116, 353]], { fill: C.ink2, j: 0.6 }),
          pen.poly([[112, 365], [144, 365], [142, 362], [114, 362]], { fill: C.ink, j: 0.3 }),
          pen.poly([[122, 378], [134, 378], [136, 374], [120, 374]], { fill: '#3a2a1e', j: 0.3 }),
          `<circle cx="123" cy="369" r="1.6" fill="${C.ink}"/><circle cx="133" cy="369" r="1.6" fill="${C.ink}"/>`,
          pen.poly([[158, 428], [198, 428], [194, 394], [162, 394]], { fill: '#8a4638', j: 0.8 }),
          pen.blob(178, 378, 12, 14, { fill: C.skin, j: 0.7 }),
          pen.poly([[165, 372], [166, 362], [178, 358], [190, 362], [191, 372], [186, 368], [170, 368]], { fill: '#efe6d0', j: 0.6 }),
          `<circle cx="174" cy="378" r="1.5" fill="${C.ink}"/><circle cx="183" cy="378" r="1.5" fill="${C.ink}"/>`,
        ],
        'class="who couple"',
      ),
      pen.line([[150, 288], [150, 427]], { stroke: '#6f4c35', sw: 5, j: 0.6 }),
      pen.line([[93, 340], [207, 340]], { stroke: '#6f4c35', sw: 5, j: 0.6 }),
      // филёнки
      pen.rect(92, 448, 116, 108, { fill: '#5d3f2c', j: 1 }),
      pen.rect(92, 574, 116, 112, { fill: '#5d3f2c', j: 1 }),
      `<circle cx="213" cy="524" r="6" fill="${C.ochre}"/>`,
    ],
    'class="door-closed"',
  )
  const open = g(
    [
      // дверь распахнулась — за ней сумерки
      pen.rect(74, 264, 152, 440, { fill: '#27313d', j: 1.2 }),
      pen.rect(74, 600, 152, 104, { fill: '#1b222b', j: 1 }),
      pen.poly([[74, 610], [110, 596], [150, 606], [190, 594], [226, 604], [226, 620], [74, 624]], { fill: '#141a21', j: 1 }),
      pen.poly([[226, 262], [270, 284], [270, 728], [226, 706]], { fill: '#5d3f2c', j: 1.2 }),
      pen.line([[262, 300], [262, 708]], { stroke: '#4a3122', sw: 3, j: 0.8 }),
      `<circle cx="237" cy="524" r="5" fill="${C.ochre}"/>`,
      // на пороге — гробовых дел мастер
      bezenchuk(pen, { x: 150, y: 716, h: 286, arms: 'chest' }),
    ],
    'class="who bezdoor"',
  )
  return g([
    pen.rect(54, 244, 192, 464, { fill: '#4f3626', j: 1.4 }),
    closed,
    open,
    pen.rect(48, 700, 204, 13, { fill: '#4f3626', j: 1 }),
  ])
}

// ───────────── перильца и молодые ─────────────

function couple(): string {
  const groom = man(pen, {
    x: 392,
    y: 870,
    h: 330,
    coat: '#6f6a5c',
    coatD: '#56513f',
    legs: '#3f3a33',
    wide: 1.24,
    skirt: 0.28,
    look: 'right',
    arms: 'front',
    hair: '#6b4a2e',
    skin: '#e9c3a0',
    extra: (u) => {
      const w = 1.24 * u
      const s: string[] = []
      // суконный, на вате: простёган
      for (let i = 0; i < 4; i++) {
        const y = -(76 - i * 9) * u
        s.push(`<path d="M${-11 * w},${y} L${11 * w},${y + 1.5 * u}" fill="none" stroke="#56513f" stroke-width="${0.7 * u}" opacity=".9"/>`)
      }
      // картуз в руках
      s.push(`<path d="M${-7 * w},${-47 * u} L${7 * w},${-47 * u} L${6 * w},${-42 * u} L${-6 * w},${-42 * u}Z" fill="${C.ink2}"/>`)
      s.push(`<path d="M${-9 * w},${-42.4 * u} L${8 * w},${-42.4 * u} L${7 * w},${-40.4 * u} L${-8 * w},${-40.4 * u}Z" fill="${C.ink}"/>`)
      return s.join('')
    },
  })
  const bride = man(pen, {
    x: 508,
    y: 870,
    h: 300,
    coat: '#4d6b78',
    coatD: '#3a5560',
    legs: '#d6b596',
    boots: C.ink,
    wide: 0.96,
    skirt: 0.56,
    look: 'right',
    arms: 'front',
    hat: 'kerchief',
    hatC: C.red,
    skin: '#f0cfb2',
    extra: (u) => {
      const w = 0.96 * u
      const hem = -(46 - 0.56 * 44) * u
      const hw = (13 + 0.56 * 6) * w
      const s: string[] = []
      // блестящая чёрная тесьма
      s.push(`<path d="M${-hw},${hem - 1.2 * u} L${hw},${hem - 1.2 * u}" fill="none" stroke="${C.ink}" stroke-width="${2.4 * u}"/>`)
      s.push(`<path d="M${1.4 * w},${-80 * u} L${3.2 * w},${hem}" fill="none" stroke="${C.ink}" stroke-width="${1.7 * u}"/>`)
      s.push(`<path d="M${-6 * w},${-82 * u} L${0},${-74 * u} L${6 * w},${-82 * u}" fill="none" stroke="${C.ink}" stroke-width="${1.6 * u}"/>`)
      for (let i = 0; i < 6; i++) {
        s.push(`<circle cx="${(-hw + 3 * u + i * ((2 * hw - 6 * u) / 5)).toFixed(1)}" cy="${(hem - 1.5 * u).toFixed(1)}" r="${0.6 * u}" fill="#ffffff"/>`)
      }
      for (let i = 0; i < 5; i++) {
        s.push(`<circle cx="${((1.6 + i * 0.36) * w).toFixed(1)}" cy="${(-76 * u + i * ((76 * u + hem) / 5)).toFixed(1)}" r="${0.5 * u}" fill="#ffffff"/>`)
      }
      // прядь из-под косынки
      s.push(`<path d="M${3.4 * w},${-96.4 * u} L${7.4 * w},${-95 * u} L${6.4 * w},${-91 * u}Z" fill="#8a5a34"/>`)
      return s.join('')
    },
  })
  return g([groom, bride], 'class="who couple"')
}

function railing(): string {
  const bal: string[] = []
  for (let x = 320; x < 584; x += 33) {
    bal.push(pen.poly([[x - 4, 694], [x + 4, 694], [x + 7, 760], [x + 4, 852], [x - 4, 852], [x - 7, 760]], { fill: '#8a5f40', j: 0.9 }))
  }
  const post = (x: number) =>
    g([
      pen.rect(x - 12, 664, 24, 222, { fill: '#5a3a26', j: 1.2 }),
      pen.blob(x, 656, 15, 12, { fill: '#5a3a26', j: 0.8 }),
      pen.rect(x - 16, 880, 32, 10, { fill: '#4a2f1f', j: 0.8 }),
    ])
  return g([
    bal.join(''),
    pen.rect(300, 848, 296, 14, { fill: '#5a3a26', j: 1 }),
    pen.rect(290, 676, 316, 18, { fill: '#6b452d', j: 1.2 }),
    pen.rect(290, 676, 316, 5, { fill: '#8a5f40', j: 0.8 }),
    post(300),
    post(596),
  ])
}

// ───────────── стол регистрации смертей и браков ─────────────

function chair(): string {
  return g([
    pen.poly([[1110, 628], [1124, 628], [1127, FLOOR], [1113, FLOOR]], { fill: '#6b452d', j: 1 }),
    pen.blob(1117, 624, 10, 8, { fill: '#6b452d', j: 0.6 }),
    pen.rect(1098, 650, 20, 12, { fill: '#7a5236', j: 0.6 }),
    pen.rect(1098, 700, 20, 12, { fill: '#7a5236', j: 0.6 }),
    pen.poly([[1024, 826], [1036, 826], [1033, FLOOR], [1027, FLOOR]], { fill: '#6b452d', j: 0.8 }),
    pen.line([[1032, 868], [1116, 868]], { stroke: '#6b452d', sw: 6, j: 0.8 }),
    pen.rect(1016, 814, 112, 14, { fill: '#7a5236', j: 1 }),
    // синяя войлочная подушечка
    g(
      [
        pen.poly([[1010, 798], [1132, 798], [1136, 816], [1008, 816]], { fill: '#2f5fa8', j: 1.1 }),
        pen.line([[1014, 802], [1130, 802]], { stroke: '#5f8ad0', sw: 2.4, j: 0.6 }),
        pen.rect(1010, 808, 124, 8, { fill: 'url(#dots-fine)', op: 0.25 }),
      ],
      'class="who cushion"',
    ),
  ])
}

function ipp(): string {
  const stand = ippolit(pen, { x: 1058, y: FLOOR, h: 380, look: 'left', cls: 'who ipp-stand' })
  const sit = ippolit(pen, {
    x: 1068,
    y: FLOOR,
    h: 380,
    look: 'left',
    sit: true,
    cls: 'who ipp-sit',
  })
  // во весь свой прекрасный рост, по привычке выкатив грудь
  const speech = ippolit(pen, {
    x: 1050,
    y: FLOOR,
    h: 392,
    look: 'left',
    lean: 2.6,
    cls: 'who ipp-speech',
    extra: (u) => {
      const w = 0.86 * u
      const lx = -4.4 * w
      const ly = -93 * u
      const ep = (sx: number) => {
        const x0 = sx * 8.5 * w
        const x1 = sx * 17.5 * w
        const fr: string[] = []
        for (let i = 0; i <= 4; i++) {
          const x = x0 + ((x1 - x0) * i) / 4
          fr.push(`M${x.toFixed(1)},${-79.6 * u} L${x.toFixed(1)},${-76 * u}`)
        }
        return (
          `<path d="M${x0},${-84.4 * u} L${x1},${-83.4 * u} L${x1},${-79.6 * u} L${x0},${-79.6 * u}Z" fill="#f7d046"/>` +
          `<path d="${fr.join(' ')}" fill="none" stroke="#f7d046" stroke-width="${0.9 * u}"/>`
        )
      }
      return (
        // выкаченная грудь
        `<path d="M${-12 * w},${-80 * u} Q${-21 * w},${-70 * u} ${-13.4 * w},${-56 * u}Z" fill="#6f6988"/>` +
        // солнце на плечах — как эполеты
        ep(-1) +
        ep(1) +
        // стёкла пенсне лучатся белым прожекторным светом
        `<path d="M${lx},${ly} L${lx - 46 * w},${ly - 11 * u} L${lx - 46 * w},${ly + 8 * u}Z" fill="#ffffff" opacity=".5"/>` +
        `<path d="M${lx},${ly - 5 * u} L${lx + 1 * u},${ly - 1 * u} L${lx + 5 * u},${ly} L${lx + 1 * u},${ly + 1 * u} L${lx},${ly + 5 * u} L${lx - 1 * u},${ly + 1 * u} L${lx - 5 * u},${ly} L${lx - 1 * u},${ly - 1 * u}Z" fill="#ffffff"/>`
      )
    },
  })
  return stand + sit + speech
}

function desk(): string {
  const leg = (x: number, far: boolean, cls: string) =>
    pen.poly([[x, 742], [x + 13, 742], [x + 9, FLOOR - 14], [x + 3, FLOOR - 14]], { fill: far ? '#4f3626' : '#6b4a34', j: 0.8, cls: `leg ${cls}` })
  // пухлые папки табачного цвета
  const sp = new Pen(27)
  const folders: string[] = []
  const tones = ['#a8854e', '#96753f', '#b7955c', '#a07c45', '#b08c52', '#9a7840']
  let y = 706
  for (let i = 0; i < 6; i++) {
    const h = sp.range(15, 21)
    const x = 694 + sp.j(7)
    y -= h
    folders.push(pen.poly([[x, y + h], [x + 72, y + h], [x + 75, y + h * 0.5], [x + 72, y], [x, y], [x - 3, y + h * 0.5]], { fill: tones[i], j: 1.4 }))
    folders.push(pen.line([[x + 48 + sp.j(6), y], [x + 48 + sp.j(6), y + h]], { stroke: C.ink2, sw: 1.6, j: 0.5 }))
  }
  const pileTop = y
  return g([
    // хилые ножки трясутся под тяжестью папок
    leg(706, true, 'l2'),
    leg(988, true, ''),
    leg(680, false, ''),
    leg(962, false, 'l2'),
    // столешница — старая надгробная плита; левый угол уничтожен крысами
    `<path d="M704,705 L1012,705 L1015,744 L640,746 L640,741 A11,11 0 0 0 653,731 A11,11 0 0 0 667,721 A11,11 0 0 0 683,712 A11,11 0 0 0 704,705Z" fill="#9b978b"/>`,
    `<path d="M708,710 L1010,709" fill="none" stroke="#c4c0b3" stroke-width="4"/>`,
    pen.rect(642, 738, 372, 8, { fill: 'url(#hatch-fine)', op: 0.4, j: 0.6 }),
    `<path d="M700,727 L1000,726 M688,733 L1000,732" fill="none" stroke="#7f7b70" stroke-width="1.6"/>`,
    // следы зубов
    `<path d="M646,739 l5,-5 M658,728 l5,-5 M672,718 l6,-4 M690,709 l7,-3" fill="none" stroke="#6f6b61" stroke-width="1.6" stroke-linecap="round"/>`,
    pen.line([[836, 708], [846, 722], [842, 744]], { stroke: '#6f6b61', sw: 1.6, j: 0.8 }),
    pen.line([[930, 712], [924, 728]], { stroke: '#6f6b61', sw: 1.4, j: 0.6 }),
    // крошки от угла
    ...[
      [636, 754],
      [650, FLOOR - 10],
      [630, FLOOR - 6],
      [664, FLOOR - 4],
      [644, FLOOR + 6],
    ].map(([cx, cy]) => pen.blob(cx, cy, 3.6, 2.6, { fill: '#9b978b', j: 0.6 })),
    folders.join(''),
    pen.rect(708, pileTop + 4, 34, 9, { fill: C.paper, j: 0.5 }),
    // толстые книги
    pen.rect(782, 672, 78, 34, { fill: '#7a2f26', j: 1 }),
    pen.rect(854, 677, 7, 25, { fill: '#eadfc2', j: 0.5 }),
    pen.rect(786, 640, 70, 32, { fill: '#2f4b46', j: 1 }),
    pen.rect(850, 645, 7, 23, { fill: '#eadfc2', j: 0.5 }),
    pen.rect(796, 648, 30, 12, { fill: C.paper, j: 0.5 }),
    pen.line([[790, 689], [846, 689]], { stroke: C.ochre, sw: 2, j: 0.4 }),
    // чернильница и перо
    pen.rect(870, 688, 20, 18, { fill: '#2d3a5c', j: 0.7 }),
    pen.rect(873, 683, 14, 6, { fill: '#55606b', j: 0.5 }),
    pen.line([[880, 684], [894, 646]], { stroke: '#6b4a34', sw: 3, j: 0.5 }),
    // штемпельная подушка и квадратные штампы
    pen.rect(900, 696, 48, 10, { fill: '#55606b', j: 0.7 }),
    pen.rect(903, 692, 42, 5, { fill: '#4a3a6e', j: 0.5 }),
    g(
      [
        pen.rect(908, 676, 24, 16, { fill: C.ink, j: 0.6 }),
        pen.poly([[915, 676], [925, 676], [927, 652], [913, 652]], { fill: '#c8a568', j: 0.6 }),
        pen.blob(920, 648, 9, 7, { fill: '#c8a568', j: 0.5 }),
      ],
      'class="stamp"',
    ),
    `<path class="thump" d="M896,690 l-12,-6 M950,690 l12,-6 M898,701 l-14,2 M950,701 l14,2 M920,672 l0,-12" fill="none" stroke="${C.ink}" stroke-width="2.6" stroke-linecap="round"/>`,
    // второй штамп лежит рядом
    pen.rect(954, 692, 16, 14, { fill: C.ink, j: 0.5 }),
    pen.poly([[957, 692], [967, 692], [968, 678], [956, 678]], { fill: '#c8a568', j: 0.5 }),
    // потрёпанные паспорта молодых — под штампом
    g(
      [
        pen.poly([[872, 706], [902, 706], [905, 696], [875, 696]], { fill: '#d6c7a0', j: 0.6 }),
        `<circle cx="889" cy="701" r="3" fill="#4a3a6e" opacity=".8"/>`,
      ],
      'class="who couple"',
    ),
    // скоросшиватель № 2 — перед самым носом
    g(
      [
        pen.rect(974, 636, 46, 70, { fill: '#55606b', j: 0.8 }),
        pen.rect(974, 636, 9, 70, { fill: '#3f4850', j: 0.6 }),
        pen.rect(1018, 640, 5, 62, { fill: '#eadfc2', j: 0.4 }),
        pen.rect(987, 648, 27, 22, { fill: C.paper, j: 0.5 }),
        text(1000.5, 664, '№ 2', { size: 13, fill: C.ink, ls: 0.02, weight: 700 }),
        pen.rect(992, 632, 16, 7, { fill: C.ochre, j: 0.4 }),
      ],
      'transform="rotate(-14 974 706)"',
    ),
  ])
}

// ───────────── сослуживцы ─────────────

function clerks(): string {
  const y = 900
  return g([
    man(pen, { x: 1264, y, h: 286, coat: '#5d6a5a', coatD: '#465244', look: 'left', arms: 'front', hair: '#3a2e24', mustache: '#3a2e24', skin: '#e3bd98' }),
    man(pen, {
      x: 1390,
      y,
      h: 278,
      coat: '#6a5d52',
      coatD: '#52473e',
      look: 'left',
      arms: 'front',
      skin: '#e8c6a4',
      extra: (u) =>
        `<circle cx="${-3.9 * u}" cy="${-93 * u}" r="${2 * u}" fill="none" stroke="${C.ink}" stroke-width="${0.5 * u}"/>` +
        `<path d="M${-8 * u},${-96 * u} Q${-1 * u},${-104 * u} ${6 * u},${-97 * u}" fill="none" stroke="#8d8a80" stroke-width="${1.6 * u}"/>`,
    }),
    man(pen, { x: 1516, y, h: 286, coat: '#4f5a68', coatD: '#3c4551', look: 'left', arms: 'front', hair: '#6b4a34', beard: '#6b4a34', skin: '#dfb592' }),
    // соседний стол
    pen.rect(1204, 752, 380, 156, { fill: '#6b4a34', j: 1.4 }),
    pen.rect(1218, 768, 110, 116, { fill: 'none', stroke: '#4f3626', sw: 3, j: 1 }),
    pen.rect(1460, 768, 110, 116, { fill: 'none', stroke: '#4f3626', sw: 3, j: 1 }),
    `<circle cx="1273" cy="826" r="5" fill="${C.ochre}"/><circle cx="1515" cy="826" r="5" fill="${C.ochre}"/>`,
    pen.rect(1194, 736, 400, 18, { fill: '#7a5236', j: 1.2 }),
    pen.rect(1196, 752, 396, 8, { fill: 'url(#hatch-fine)', op: 0.35, j: 0.6 }),
    // бумаги и чернильницы, в которые хрюкают
    ...[1218, 1344, 1470].map((x) =>
      g([
        pen.poly([[x + 34, 736], [x + 86, 736], [x + 82, 728], [x + 38, 729]], { fill: C.paper, j: 0.8 }),
        pen.rect(x, 722, 18, 15, { fill: '#2d3a5c', j: 0.6 }),
        pen.rect(x + 3, 717, 12, 6, { fill: '#55606b', j: 0.4 }),
        pen.line([[x + 9, 718], [x + 20, 690]], { stroke: '#6b4a34', sw: 2.6, j: 0.5 }),
      ]),
    ),
    pen.rect(1206, 904, 18, 10, { fill: '#4f3626', j: 0.6 }),
    pen.rect(1564, 904, 18, 10, { fill: '#4f3626', j: 0.6 }),
  ])
}

// ───────────── окно на Старопанскую площадь ─────────────

function car(): string {
  // «с крохотным радиатором и громоздким кузовом», едет вправо
  const body = g(
    [
      pen.poly([[0, -80], [80, -80], [86, -24], [0, -20]], { fill: '#2f3d3a', j: 1 }),
      pen.poly([[-4, -84], [84, -84], [82, -76], [-2, -76]], { fill: '#1f2927', j: 0.8 }),
      pen.rect(8, -70, 28, 24, { fill: '#d6e0cf', j: 0.6 }),
      pen.rect(44, -70, 30, 24, { fill: '#d6e0cf', j: 0.6 }),
      pen.poly([[84, -42], [108, -40], [110, -20], [86, -20]], { fill: '#3b4a46', j: 0.8 }),
      pen.rect(108, -37, 7, 17, { fill: C.ochre, j: 0.4 }),
      `<circle cx="113" cy="-44" r="4" fill="${C.paper}"/>`,
      pen.rect(16, -40, 40, 12, { fill: C.paper, j: 0.4 }),
      text(36, -30.6, 'ГОС. № 1', { size: 8.4, fill: C.ink, ls: 0.02, weight: 700 }),
      pen.poly([[-2, -22], [112, -22], [114, -16], [-2, -14]], { fill: '#1f2927', j: 0.6 }),
      `<circle cx="22" cy="-11" r="15" fill="${C.ink}"/><circle cx="22" cy="-11" r="6" fill="#8d8a80"/>`,
      `<circle cx="92" cy="-11" r="14" fill="${C.ink}"/><circle cx="92" cy="-11" r="5.5" fill="#8d8a80"/>`,
    ],
    'class="car-wob"',
  )
  const puffs = [
    `<circle class="puff" cx="-16" cy="-30" r="20" fill="#7b5aa0"/>`,
    `<circle class="puff p2" cx="-22" cy="-22" r="17" fill="#8a67ad"/>`,
    `<circle class="puff p3" cx="-12" cy="-40" r="15" fill="#6a4c8e"/>`,
  ]
  return g(
    [
      // плотный клуб фиолетового дыма
      g([pen.blob(1250, 506, 62, 40, { fill: '#7b5aa0', j: 4 }), pen.blob(1214, 520, 40, 26, { fill: '#6a4c8e', j: 3 }), pen.blob(1290, 490, 34, 24, { fill: '#8a67ad', j: 3 })], 'class="cloud0"'),
      g(g([puffs.join(''), body], 'transform="translate(1056 540)"'), 'class="car-go"'),
    ],
    'class="who car"',
  )
}

function birds(): string {
  const bird = (x: number, y: number, s = 1) =>
    `<g transform="translate(${x} ${y}) scale(${s})"><path class="wing" d="M-8,0 Q-4,-7 0,0 Q4,-7 8,0" fill="none" stroke="${C.ink}" stroke-width="2.6" stroke-linecap="round"/></g>`
  return g(
    [
      g([bird(1444, 262), bird(1428, 250, 0.9), bird(1460, 246, 1.1), bird(1438, 236, 0.8), bird(1456, 268, 0.9)], 'class="flock"'),
      g([bird(1440, 270, 1.1), bird(1420, 262, 0.8), bird(1452, 254), bird(1466, 272, 0.9)], 'class="flock f2"'),
      g([bird(1446, 244), bird(1432, 274, 0.9), bird(1462, 260, 0.8), bird(1424, 240, 1.1)], 'class="flock f3"'),
    ],
    'class="who birds"',
  )
}

function windowView(): string {
  const v: string[] = [
    `<rect class="zsky" x="${WX - 4}" y="${WY - 4}" width="${WW + 8}" height="${WH + 8}"/>`,
    `<rect x="${WX - 4}" y="300" width="${WW + 8}" height="190" fill="url(#zg-glow)"/>`,
    pen.blob(1268, 204, 42, 13, { fill: C.paper, op: 0.7, j: 2 }),
    pen.blob(1304, 216, 30, 9, { fill: C.paper, op: 0.7, j: 2 }),
    // дальние крыши
    pen.poly(
      [[1190, 484], [1190, 456], [1304, 456], [1322, 442], [1344, 456], [1376, 456], [1390, 446], [1406, 456], [1530, 458], [1530, 484]],
      { cls: 'zf', fill: '', j: 1.2 },
    ),
    // кооператив «Плуг и молот» с петухом на крыше
    pen.rect(1204, 416, 94, 64, { cls: 'zc', fill: '', j: 1 }),
    pen.poly([[1198, 418], [1304, 418], [1290, 394], [1212, 394]], { fill: '#5a4636', j: 1 }),
    pen.rect(1208, 422, 86, 16, { fill: C.ink, j: 0.6 }),
    text(1251, 434, 'ПЛУГ и МОЛОТ', { size: 9, fill: C.paper, ls: 0.06 }),
    pen.rect(1216, 446, 22, 22, { fill: '#37505c', j: 0.6 }),
    pen.rect(1256, 444, 18, 36, { fill: '#5a2c22', j: 0.6 }),
    pen.blob(1250, 387, 7, 5, { fill: '#7a3a22', j: 0.6 }),
    pen.poly([[1243, 388], [1236, 378], [1240, 390]], { fill: '#3a2a1e', j: 0.4 }),
    pen.blob(1256, 381, 3.4, 3.4, { fill: '#7a3a22', j: 0.3 }),
    `<path d="M1256,378 l2,-4 l1,4 l2,-3 l0,4z" fill="${C.red}"/><path d="M1259,382 l5,1 l-5,2z" fill="${C.ochre}"/>`,
    // бюстик посреди площади
    pen.rect(1340, 454, 14, 26, { fill: '#b8b2a0', j: 0.6 }),
    pen.blob(1347, 447, 6, 7, { fill: '#8a6a3a', j: 0.5 }),
    // желтенькая с белым колокольня
    pen.poly([[1414, 240], [1474, 240], [1444, 170]], { fill: '#5f7f6a', j: 1 }),
    pen.blob(1444, 164, 8, 9, { fill: C.ochre, j: 0.6 }),
    `<path d="M1444,156 L1444,138 M1438,146 L1450,146" fill="none" stroke="${C.ochre}" stroke-width="3"/>`,
    pen.rect(1418, 244, 52, 88, { cls: 'zy', fill: '', j: 1 }),
    pen.rect(1416, 244, 8, 88, { cls: 'zw', fill: '', j: 0.6 }),
    pen.rect(1464, 244, 8, 88, { cls: 'zw', fill: '', j: 0.6 }),
    pen.rect(1410, 234, 68, 11, { cls: 'zw', fill: '', j: 0.8 }),
    `<path d="M1431,322 L1431,282 Q1444,260 1457,282 L1457,322Z" fill="#3b3328"/>`,
    `<g class="bell"><path d="M1444,272 L1444,282" stroke="${C.ochre}" stroke-width="2.4"/><path d="M1436,300 Q1436,282 1444,282 Q1452,282 1452,300Z" fill="${C.ochre}"/><circle cx="1444" cy="302" r="2.6" fill="#8a6a3a"/></g>`,
    pen.rect(1408, 338, 72, 146, { cls: 'zy', fill: '', j: 1 }),
    pen.rect(1406, 338, 9, 146, { cls: 'zw', fill: '', j: 0.6 }),
    pen.rect(1473, 338, 9, 146, { cls: 'zw', fill: '', j: 0.6 }),
    pen.rect(1400, 328, 88, 12, { cls: 'zw', fill: '', j: 0.8 }),
    `<circle cx="1444" cy="388" r="11" fill="#3b3328"/>`,
    `<path d="M1433,484 L1433,448 Q1444,430 1455,448 L1455,484Z" fill="#3b3328"/>`,
    // площадь: грязь и деревянные мостки
    pen.rect(WX - 8, 478, WW + 16, 90, { cls: 'zg', fill: '', j: 1.5 }),
    `<path d="M1190,528 Q1300,520 1400,532 T1530,526 M1190,546 Q1320,538 1420,548 T1530,544" fill="none" stroke="${C.ink}" stroke-width="2.4" opacity=".22"/>`,
    pen.rect(WX - 8, 498, WW + 16, 14, { cls: 'zp', fill: '', j: 1 }),
    ...[1222, 1250, 1276, 1306, 1334, 1368, 1392, 1424, 1452, 1486, 1508].map((x) => pen.line([[x, 499], [x + 1, 511]], { stroke: C.ink, sw: 1.4, j: 0.4, op: 0.35 })),
    pen.blob(1300, 540, 44, 7, { cls: 'zsky', fill: '', j: 2 }),
    // мастер Безенчук осторожно идёт по мосткам
    g(g(g(bezenchuk(pen, { x: 0, y: 0, h: 112, look: 'left' }), 'class="walk-bob"'), 'transform="translate(1566 511)"'), 'class="who bezwalk walk-go"'),
    car(),
    birds(),
  ]
  const bar = (x: number, y: number, w: number, h: number) => pen.rect(x, y, w, h, { cls: 'frame', fill: '', j: 0.8 })
  return g(
    [
      g(v, 'clip-path="url(#zg-win)"'),
      // переплёт
      bar(WX - 12, WY - 12, WW + 24, 14),
      bar(WX - 12, WY + WH - 2, WW + 24, 14),
      bar(WX - 12, WY - 12, 14, WH + 24),
      bar(WX + WW - 2, WY - 12, 14, WH + 24),
      bar(WX + WW / 2 - 6, WY, 12, WH),
      bar(WX, WY + 132, WW, 10),
      `<circle cx="${WX + WW / 2}" cy="${WY + 300}" r="5" fill="${C.ochre}"/>`,
    ],
    'class="pane"',
  )
}

/** Толстые жёлтые лучи из окна — к плечам Ипполита Матвеевича. */
function sunRays(): string {
  return g(
    [
      `<path d="M${WX},190 L${WX},262 L1104,606 L1062,592Z" fill="#f7d455" opacity=".5"/>`,
      `<path d="M${WX},300 L${WX},384 L1040,606 L992,590Z" fill="#f7d455" opacity=".42"/>`,
      `<path d="M${WX},420 L${WX},470 L1130,640 L1100,620Z" fill="#f7d455" opacity=".3"/>`,
    ],
    'class="who sun"',
  )
}

const svg = [
  `<defs><linearGradient id="zg-glow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--zglow);stop-opacity:0"/>` +
    `<stop offset="1" style="stop-color:var(--zglow);stop-opacity:1"/></linearGradient>` +
    `<radialGradient id="zg-face"><stop offset="0" stop-color="#f6cf6a" stop-opacity=".42"/><stop offset="1" stop-color="#f6cf6a" stop-opacity="0"/></radialGradient>` +
    `<clipPath id="zg-win"><rect x="${WX}" y="${WY}" width="${WW}" height="${WH}"/></clipPath></defs>`,
  `<style>${css}</style>`,
  room(),
  wallThings(),
  clock(),
  slogan(),
  door(),
  // откос окна и подоконник (само окно — поверх затемнения)
  pen.rect(WX - 16, WY - 16, WW + 32, WH + 34, { fill: '#b9ad8c', j: 1 }),
  clerks(),
  sunRays(),
  chair(),
  ipp(),
  desk(),
  couple(),
  railing(),
  // утреннее солнце на полу
  g(
    [
      `<path d="M930,912 L1058,912 L1010,990 L866,990Z" fill="#f6e7a6" opacity=".3"/>`,
      `<path d="M1080,912 L1196,912 L1168,990 L1036,990Z" fill="#f6e7a6" opacity=".3"/>`,
    ],
    'class="sunfloor"',
  ),
  `<rect class="shade" width="${W}" height="${H}"/>`,
  windowView(),
  pen.rect(WX - 26, WY + WH + 12, WW + 52, 18, { cls: 'frame', fill: '', j: 1 }),
  // «дикая рожа мастера сияла в наступивших сумерках»
  g(
    [`<circle cx="150" cy="${716 - 263}" r="78" fill="url(#zg-face)"/>`, g(bezEyes(150, 716, 286, 0), 'class="eyes"')],
    'class="who bezdoor"',
  ),
].join('')

export const zags: SceneDef = {
  id: 'zags',
  title: 'Загс',
  size: [W, H],
  svg,
  views: {
    wide: [0, 0, W, H],
    clock: [610, 6, 480, 500],
    desk: [610, 520, 580, 420],
    ipp: [830, 430, 440, 520],
    couple: [250, 480, 420, 440],
    groom: [280, 500, 230, 270],
    bride: [400, 530, 220, 260],
    window: [1150, 96, 420, 500],
    door: [20, 220, 420, 540],
    bez: [20, 300, 300, 440],
    witness: [30, 236, 330, 300],
    // глава IV
    reg: [780, 560, 400, 360],
    entry: [880, 640, 200, 160],
    vac: [1150, 520, 450, 440],
    bye: [20, 220, 600, 700],
    clerks: [1180, 560, 420, 380],
  },
  hotspots: {
    desk: [664, 730],
    books: [820, 672],
    stamps: [924, 664],
    folder: [990, 664],
    window: [1360, 330],
    witness: [150, 356],
  },
}
