// Человечки, вырезанные из бумаги: одна и та же «кукла» для прохожих, гробовщиков и служащих.
// Точка привязки — середина между ступнями (x, y).

import { C, Pen, g, type Pt } from './kit'

export interface Man {
  x: number
  y: number
  /** Рост в единицах сцены. */
  h: number
  coat: string
  /** Тёмный тон того же цвета — для рукавов и складок. */
  coatD: string
  legs?: string
  boots?: string
  skin?: string
  /** Длина полы: 0 — куртка до пояса, 1 — до земли (ряса, юбка). */
  skirt?: number
  /** Ширина фигуры относительно обычной. */
  wide?: number
  hat?: 'cap' | 'none' | 'kerchief' | 'helmet' | 'bowler'
  hatC?: string
  hair?: string
  arms?: 'down' | 'cross' | 'front' | 'chest' | 'wave'
  look?: 'front' | 'left' | 'right'
  eyes?: string
  mustache?: string
  beard?: string
  /** Наклон всей фигуры, градусы. */
  lean?: number
  /** Сидит (в профиль, по направлению look). */
  sit?: boolean
  cls?: string
  /** Класс верхней половины — чтобы кланяться. */
  topCls?: string
  /** Что нарисовать поверх (в координатах фигуры: 0,0 — ступни, y вверх отрицательный). */
  extra?: (u: number) => string
}

export function man(pen: Pen, m: Man): string {
  const u = m.h / 100 // одна сотая роста
  const w = (m.wide ?? 1) * u
  const skin = m.skin ?? C.skin
  const legs = m.legs ?? C.ink2
  const boots = m.boots ?? C.ink
  const skirt = m.skirt ?? 0.18
  const look = m.look ?? 'front'
  const dir = look === 'left' ? -1 : look === 'right' ? 1 : 0
  const P = (x: number, y: number): Pt => [x * w, -y * u]
  const j = Math.max(0.5, u * 0.55)

  // ноги и обувь
  const sd = dir || 1
  const legL = m.sit
    ? pen.poly([P(-6 * sd, 34), P(20 * sd, 34), P(20 * sd, 24), P(-6 * sd, 24)], { fill: legs, j })
    : pen.poly([P(-9, 46), P(-1, 46), P(-2, 4), P(-9, 4)], { fill: legs, j })
  const legR = m.sit
    ? pen.poly([P(13 * sd, 30), P(21 * sd, 30), P(20 * sd, 4), P(13 * sd, 4)], { fill: legs, j })
    : pen.poly([P(1, 46), P(9, 46), P(9, 4), P(2, 4)], { fill: legs, j })
  const bootL = m.sit
    ? ''
    : pen.poly([P(-11 + dir * 2, 5), P(-1 + dir * 3, 5), P(-1 + dir * 4, 0), P(-12 + dir * 2, 0)], { fill: boots, j })
  const bootR = m.sit
    ? pen.poly([P(12 * sd, 5), P(21 * sd, 5), P(25 * sd, 0), P(12 * sd, 0)], { fill: boots, j })
    : pen.poly([P(1 + dir * 2, 5), P(11 + dir * 3, 5), P(12 + dir * 4, 0), P(1 + dir * 2, 0)], { fill: boots, j })

  // корпус: плечи на 82, пола опускается по skirt
  const hem = 46 - skirt * 44
  const hemW = 13 + skirt * 6
  const body = pen.poly([P(-13, 82), P(13, 82), P(hemW, hem), P(-hemW, hem)], { fill: m.coat, j })
  const lapel = pen.line([P(0, 80), P(dir * 1.5, hem + 2)], { stroke: m.coatD, sw: Math.max(1.2, u * 1.1), j: j * 0.5 })

  // руки
  let arms = ''
  const hand = (x: number, y: number) => pen.blob(x * w, -y * u, 3.4 * u, 3.2 * u, { fill: skin, j: j * 0.4 })
  switch (m.arms ?? 'down') {
    case 'cross':
      arms =
        pen.poly([P(-16, 80), P(-10, 82), P(10, 62), P(8, 54), P(-17, 64)], { fill: m.coatD, j }) +
        pen.poly([P(16, 80), P(10, 82), P(-10, 63), P(-8, 55), P(17, 64)], { fill: m.coatD, j }) +
        hand(-9, 60) +
        hand(9, 58)
      break
    case 'front':
      arms =
        pen.poly([P(-17, 80), P(-11, 82), P(-2, 52), P(-7, 48)], { fill: m.coatD, j }) +
        pen.poly([P(17, 80), P(11, 82), P(2, 52), P(7, 48)], { fill: m.coatD, j }) +
        hand(0, 49)
      break
    case 'chest':
      arms =
        pen.poly([P(-17, 80), P(-11, 82), P(-12, 50), P(-18, 50)], { fill: m.coatD, j }) +
        pen.poly([P(17, 80), P(11, 82), P(2, 66), P(4, 58), P(18, 64)], { fill: m.coatD, j }) +
        hand(-15, 47) +
        hand(2, 63)
      break
    case 'wave':
      arms =
        pen.poly([P(-17, 80), P(-11, 82), P(-12, 50), P(-18, 50)], { fill: m.coatD, j }) +
        pen.poly([P(11, 82), P(17, 78), P(30, 96), P(25, 100)], { fill: m.coatD, j }) +
        hand(-15, 47) +
        hand(29, 101)
      break
    default:
      arms =
        pen.poly([P(-17, 80), P(-11, 82), P(-12, 50), P(-18, 50)], { fill: m.coatD, j }) +
        pen.poly([P(17, 80), P(11, 82), P(12, 50), P(18, 50)], { fill: m.coatD, j }) +
        hand(-15, 47) +
        hand(15, 47)
  }

  // голова
  const hx = dir * 1.2
  const neck = pen.poly([P(-3 + hx, 86), P(3 + hx, 86), P(3.5, 80), P(-3.5, 80)], { fill: skin, j: j * 0.5 })
  const head = pen.blob(hx * w, -92 * u, 7.2 * u, 8 * u, { fill: skin, j: j * 0.5 })
  let face = ''
  const eyeC = m.eyes ?? C.ink
  const eye = (x: number) =>
    `<circle cx="${((x + hx) * w).toFixed(1)}" cy="${(-93 * u).toFixed(1)}" r="${(eyeC === C.ink ? 0.95 : 1.5) * u}" fill="${eyeC}"/>` +
    (eyeC === C.ink ? '' : `<circle cx="${((x + hx) * w).toFixed(1)}" cy="${(-93 * u).toFixed(1)}" r="${0.55 * u}" fill="${C.ink}"/>`)
  if (dir === 0) {
    face += eye(-2.8) + eye(2.8)
    face += pen.poly([P(-0.9, 92.5), P(0.9, 92.5), P(1.5, 89), P(-1.5, 89)], { fill: C.skinD, j: j * 0.3 })
  } else {
    face += eye(dir * 3.2)
    face += pen.poly([P(dir * 6 + hx, 93), P(dir * 10.2 + hx, 89.5), P(dir * 6 + hx, 88.5)], { fill: skin, j: j * 0.3 })
  }
  if (m.mustache) {
    face += pen.poly([P(hx - 4.6 + dir * 3, 88), P(hx + 4.6 + dir * 3, 88), P(hx + 5.8 + dir * 3, 85.6), P(hx - 5.8 + dir * 3, 85.6)], {
      fill: m.mustache,
      j: j * 0.4,
    })
  } else {
    face += pen.line([P(hx - 1.8 + dir * 3, 86.6), P(hx + 1.8 + dir * 3, 86.6)], { stroke: C.ink2, sw: Math.max(0.8, u * 0.55), j: 0.2 })
  }
  if (m.beard) {
    face += pen.poly([P(hx - 6.5, 90), P(hx + 6.5, 90), P(hx + 5, 78), P(hx, 73), P(hx - 5, 78)], { fill: m.beard, j })
    face += pen.line([P(hx - 2, 86.5), P(hx + 2, 86.5)], { stroke: C.paper, sw: Math.max(0.8, u * 0.5), j: 0.2, op: 0.7 })
  }
  if (m.hair) {
    face += pen.poly([P(hx - 7.6, 94), P(hx - 6.5, 100), P(hx, 101.5), P(hx + 6.5, 100), P(hx + 7.6, 94), P(hx + 5.5, 97), P(hx - 5.5, 97)], {
      fill: m.hair,
      j: j * 0.5,
    })
  }

  // головной убор
  let hat = ''
  const hc = m.hatC ?? C.ink
  switch (m.hat ?? 'none') {
    case 'cap':
      hat =
        pen.poly([P(hx - 7.8, 96), P(hx - 7, 102), P(hx, 103.5), P(hx + 7, 102), P(hx + 7.8, 96)], { fill: hc, j: j * 0.5 }) +
        pen.poly(
          dir === 0 ? [P(hx - 8.5, 96.6), P(hx + 8.5, 96.6), P(hx + 6, 94.6), P(hx - 6, 94.6)] : [P(hx, 96.8), P(hx + dir * 12.5, 95.4), P(hx + dir * 12, 93.8), P(hx, 94.8)],
          { fill: C.ink, j: j * 0.3 },
        )
      break
    case 'bowler':
      hat =
        pen.blob(hx * w, -101 * u, 7 * u, 5 * u, { fill: hc, j: j * 0.4 }) +
        pen.poly([P(hx - 11, 97.6), P(hx + 11, 97.6), P(hx + 10, 95.8), P(hx - 10, 95.8)], { fill: hc, j: j * 0.3 })
      break
    case 'kerchief':
      hat =
        pen.poly([P(hx - 8.4, 88), P(hx - 8, 99), P(hx, 102.5), P(hx + 8, 99), P(hx + 8.4, 88), P(hx + 6, 96), P(hx - 6, 96)], { fill: hc, j: j * 0.5 }) +
        pen.poly([P(hx - 3, 84.5), P(hx + 3, 84.5), P(hx + 1.5, 80), P(hx - 1.5, 80)], { fill: hc, j: j * 0.3 })
      break
    case 'helmet':
      hat =
        pen.poly([P(hx - 8, 95.5), P(hx - 6.5, 102), P(hx, 105), P(hx + 6.5, 102), P(hx + 8, 95.5)], { fill: hc, j: j * 0.5 }) +
        pen.poly([P(hx - 10.5, 96), P(hx + 10.5, 96), P(hx + 9.5, 94), P(hx - 9.5, 94)], { fill: hc, j: j * 0.3 }) +
        pen.poly([P(hx - 1.2, 108), P(hx + 1.2, 108), P(hx + 1.6, 103), P(hx - 1.6, 103)], { fill: hc, j: j * 0.3 })
      break
  }

  const topAttr = [m.topCls ? `class="${m.topCls}"` : '', m.sit ? `transform="translate(0 ${(14 * u).toFixed(1)})"` : ''].filter(Boolean).join(' ')
  const top = g([body, lapel, arms, neck, head, face, hat, m.extra ? m.extra(u) : ''], topAttr)
  const tr = `translate(${m.x} ${m.y})` + (m.lean ? ` rotate(${m.lean})` : '')
  return g([legL, legR, bootL, bootR, top], `${m.cls ? `class="${m.cls}" ` : ''}transform="${tr}"`)
}
