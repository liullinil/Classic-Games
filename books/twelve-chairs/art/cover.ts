// Афиша: гамбсовский стул, из сиденья которого поднимается брильянтовый дым. Поле 600×760.

import { C, Pen } from '../../../src/art/kit'
import { chintzDef, diamond, gambsChair, sparkle } from './props'

const pen = new Pen(1928)

const smoke = (d: string, w: number, op: number) =>
  `<path d="${d}" fill="none" stroke="${C.paper}" stroke-width="${w}" stroke-linecap="round" opacity="${op}"/>`

export const cover: string = [
  `<defs>${chintzDef('cover-chintz')}</defs>`,
  // тень на «полу»
  `<ellipse cx="306" cy="742" rx="190" ry="16" fill="${C.ink}" opacity=".28"/>`,
  // стул
  gambsChair(pen, { chintz: 'cover-chintz', transform: 'translate(128 212) rotate(-5 172 264) scale(1.15)' }),
  // брильянтовый дым
  `<g class="cover-smoke">`,
  smoke('M300,505 C200,440 400,380 300,300 C210,230 380,180 330,100 C315,65 350,45 385,30', 30, 0.5),
  smoke('M330,505 C430,440 250,360 350,285 C440,215 300,160 405,85', 16, 0.75),
  smoke('M280,505 C195,460 240,380 205,315 C180,262 250,228 228,165', 10, 0.55),
  `</g>`,
  diamond(300, 318, 3.1, 'class="cover-gem g1"'),
  diamond(392, 186, 2.2, 'class="cover-gem g2"'),
  diamond(226, 150, 1.7, 'class="cover-gem g3"'),
  diamond(352, 74, 1.5, 'class="cover-gem g4"'),
  diamond(446, 262, 1.2, 'class="cover-gem g5"'),
  sparkle(246, 268, 20, C.paper, 'class="cover-spark s1"'),
  sparkle(430, 120, 15, C.paper, 'class="cover-spark s2"'),
  sparkle(296, 112, 11, C.paper, 'class="cover-spark s3"'),
  sparkle(196, 96, 9, C.paper, 'class="cover-spark s2"'),
].join('')
