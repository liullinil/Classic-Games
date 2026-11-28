// Сквозные предметы «Двенадцати стульев»: гамбсовский стул, брильянты, английский ситец.

import { C, Pen, g, type Pt } from '../../../src/art/kit'

/** Узор английского ситца в цветочек (кладётся в <defs> сцены). */
export function chintzDef(id = 'chintz', ground = '#f3e9cf'): string {
  const rose = (x: number, y: number, r: number) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${C.red}"/>` +
    `<circle cx="${x - r * 0.2}" cy="${y - r * 0.15}" r="${r * 0.45}" fill="#e2705a"/>` +
    `<ellipse cx="${x + r * 1.3}" cy="${y + r * 0.7}" rx="${r * 0.9}" ry="${r * 0.42}" fill="#4d7a52" transform="rotate(28 ${x + r * 1.3} ${y + r * 0.7})"/>` +
    `<ellipse cx="${x - r * 1.2}" cy="${y + r * 0.9}" rx="${r * 0.8}" ry="${r * 0.38}" fill="#4d7a52" transform="rotate(-34 ${x - r * 1.2} ${y + r * 0.9})"/>`
  return (
    `<pattern id="${id}" width="44" height="44" patternUnits="userSpaceOnUse" patternTransform="rotate(-8)">` +
    `<rect width="44" height="44" fill="${ground}"/>` +
    rose(12, 12, 5.2) +
    rose(34, 33, 3.6) +
    `<circle cx="33" cy="10" r="1.6" fill="#7d9bb0"/><circle cx="10" cy="34" r="1.6" fill="#7d9bb0"/>` +
    `</pattern>`
  )
}

/**
 * Гамбсовский стул: ореховый, с гнутыми ножками, обитый английским ситцем.
 * Рисуется в поле примерно 300×460 от точки (0,0); масштаб и место задаёт transform.
 */
export function gambsChair(pen: Pen, opts: { chintz?: string; transform?: string; cls?: string } = {}): string {
  const fabric = `url(#${opts.chintz ?? 'chintz'})`
  const leg = (sx: number): string => {
    // sx = 1 — левая ножка, -1 — правая (зеркально относительно x = 150)
    const X = (x: number) => 150 + sx * (x - 150)
    const pts: Pt[] = [
      [X(34), 322],
      [X(78), 322],
      [X(74), 352],
      [X(60), 392],
      [X(52), 432],
      [X(58), 452],
      [X(30), 452],
      [X(28), 436],
      [X(36), 396],
      [X(30), 356],
    ]
    return pen.poly(pts, { fill: C.walnut, j: 1.2 }) + pen.blob(X(52), 338, 15, 12, { fill: C.walnutL, j: 1 })
  }
  const parts = [
    // задние ножки
    pen.poly(
      [
        [70, 300],
        [92, 300],
        [84, 440],
        [66, 440],
      ],
      { fill: C.walnutD, j: 1.2 },
    ),
    pen.poly(
      [
        [208, 300],
        [230, 300],
        [234, 440],
        [216, 440],
      ],
      { fill: C.walnutD, j: 1.2 },
    ),
    // рама спинки
    pen.poly(
      [
        [56, 262],
        [50, 96],
        [72, 46],
        [118, 24],
        [150, 14],
        [182, 24],
        [228, 46],
        [250, 96],
        [244, 262],
      ],
      { fill: C.walnut, j: 1.6 },
    ),
    // резное навершие
    pen.blob(150, 24, 30, 15, { fill: C.walnutL, j: 1.2 }),
    pen.blob(150, 22, 11, 7, { fill: C.walnutD, j: 0.6 }),
    // обивка спинки
    pen.poly(
      [
        [78, 236],
        [74, 104],
        [92, 68],
        [150, 50],
        [208, 68],
        [226, 104],
        [222, 236],
      ],
      { fill: fabric, j: 1.4 },
    ),
    pen.poly(
      [
        [78, 236],
        [74, 104],
        [92, 68],
        [150, 50],
        [208, 68],
        [226, 104],
        [222, 236],
      ],
      { fill: 'none', stroke: C.walnutD, sw: 3, j: 1.4 },
    ),
    // сиденье
    pen.poly(
      [
        [52, 254],
        [248, 254],
        [274, 300],
        [26, 300],
      ],
      { fill: fabric, j: 1.4 },
    ),
    pen.poly(
      [
        [52, 254],
        [248, 254],
        [274, 300],
        [26, 300],
      ],
      { fill: 'url(#hatch-fine)', op: 0.1, j: 1.4 },
    ),
    // царга
    pen.poly(
      [
        [24, 298],
        [276, 298],
        [272, 328],
        [28, 328],
      ],
      { fill: C.walnut, j: 1.4 },
    ),
    pen.line(
      [
        [44, 313],
        [150, 318],
        [256, 313],
      ],
      { stroke: C.walnutD, sw: 3 },
    ),
    // гвоздики обивки
    ...[60, 96, 132, 168, 204, 240].map((x) => `<circle cx="${x}" cy="303" r="2.6" fill="${C.ochre}"/>`),
    leg(1),
    leg(-1),
  ]
  const attr = [opts.cls ? `class="${opts.cls}"` : '', opts.transform ? `transform="${opts.transform}"` : ''].filter(Boolean).join(' ')
  return g(parts, attr)
}

/** Брильянт: огранённый камень. */
export function diamond(cx: number, cy: number, s: number, attr = ''): string {
  const P = (x: number, y: number) => `${(cx + x * s).toFixed(1)},${(cy + y * s).toFixed(1)}`
  return (
    `<g${attr ? ' ' + attr : ''}>` +
    `<polygon points="${P(-10, -5)} ${P(-5, -11)} ${P(5, -11)} ${P(10, -5)} ${P(0, 12)}" fill="#fbf8ec" stroke="${C.ink}" stroke-width="${(1.1 * s).toFixed(1)}" stroke-linejoin="round"/>` +
    `<polygon points="${P(-10, -5)} ${P(-5, -11)} ${P(-3, -5)}" fill="#bfe0da"/>` +
    `<polygon points="${P(3, -5)} ${P(5, -11)} ${P(10, -5)}" fill="#8fc3bd"/>` +
    `<polygon points="${P(-3, -5)} ${P(3, -5)} ${P(0, 12)}" fill="#d9efe9"/>` +
    `<path d="M${P(-10, -5)} L${P(10, -5)} M${P(-5, -11)} L${P(-3, -5)} L${P(0, 12)} M${P(5, -11)} L${P(3, -5)} L${P(0, 12)}" fill="none" stroke="${C.ink}" stroke-width="${(0.7 * s).toFixed(1)}"/>` +
    `</g>`
  )
}

/** Четырёхлучевой блик. */
export function sparkle(cx: number, cy: number, r: number, fill = '#fbf8ec', attr = ''): string {
  const k = r * 0.18
  return (
    `<path${attr ? ' ' + attr : ''} d="M${cx},${cy - r} L${cx + k},${cy - k} L${cx + r},${cy} L${cx + k},${cy + k} L${cx},${cy + r} ` +
    `L${cx - k},${cy + k} L${cx - r},${cy} L${cx - k},${cy - k}Z" fill="${fill}"/>`
  )
}
