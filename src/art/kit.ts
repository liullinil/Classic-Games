// Набор художника: фигуры «вырезаны ножницами» — вершины чуть сдвинуты, края чуть выгнуты.
// Всё детерминировано (свой генератор случайных чисел), поэтому картинка не «дрожит» между запусками.

export type Pt = [number, number]

export interface Style {
  fill?: string
  stroke?: string
  /** Толщина линии. */
  sw?: number
  /** Непрозрачность. */
  op?: number
  cls?: string
  /** Размах «дрожания руки» в единицах сцены. */
  j?: number
  /** Любые дополнительные атрибуты. */
  attr?: string
}

const f = (n: number): string => (Math.round(n * 10) / 10).toString()

export class Pen {
  private s: number

  constructor(seed = 1) {
    this.s = seed >>> 0
  }

  rnd(): number {
    this.s = (this.s + 0x6d2b79f5) | 0
    let t = Math.imul(this.s ^ (this.s >>> 15), 1 | this.s)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }

  /** Случайный сдвиг в пределах ±a. */
  j(a: number): number {
    return (this.rnd() * 2 - 1) * a
  }

  /** Случайное число в диапазоне. */
  range(a: number, b: number): number {
    return a + this.rnd() * (b - a)
  }

  private attrs(o: Style, defFill = 'none'): string {
    let a = ` fill="${o.fill ?? defFill}"`
    if (o.stroke) a += ` stroke="${o.stroke}" stroke-width="${o.sw ?? 3}" stroke-linejoin="round" stroke-linecap="round"`
    if (o.op !== undefined) a += ` opacity="${o.op}"`
    if (o.cls) a += ` class="${o.cls}"`
    if (o.attr) a += ` ${o.attr}`
    return a
  }

  /** Многоугольник, вырезанный «от руки». */
  poly(pts: Pt[], o: Style = {}): string {
    const j = o.j ?? 2.2
    const p = pts.map(([x, y]) => [x + this.j(j), y + this.j(j)])
    let d = `M${f(p[0][0])},${f(p[0][1])}`
    for (let i = 1; i <= p.length; i++) {
      const a = p[i - 1]
      const b = p[i % p.length]
      const len = Math.hypot(b[0] - a[0], b[1] - a[1])
      const bow = Math.min(j * 0.8, len * 0.02)
      d += `Q${f((a[0] + b[0]) / 2 + this.j(bow))},${f((a[1] + b[1]) / 2 + this.j(bow))} ${f(b[0])},${f(b[1])}`
    }
    return `<path d="${d}Z"${this.attrs(o, '#1c1915')}/>`
  }

  rect(x: number, y: number, w: number, h: number, o: Style = {}): string {
    return this.poly(
      [
        [x, y],
        [x + w, y],
        [x + w, y + h],
        [x, y + h],
      ],
      o,
    )
  }

  /** Неровный овал. */
  blob(cx: number, cy: number, rx: number, ry: number, o: Style = {}): string {
    const j = o.j ?? Math.min(rx, ry) * 0.06
    const n = 10
    const p: Pt[] = []
    const a0 = this.rnd() * Math.PI
    for (let i = 0; i < n; i++) {
      const a = a0 + (i / n) * Math.PI * 2
      p.push([cx + Math.cos(a) * (rx + this.j(j)), cy + Math.sin(a) * (ry + this.j(j))])
    }
    const mid = (a: Pt, b: Pt): Pt => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
    const m0 = mid(p[n - 1], p[0])
    let d = `M${f(m0[0])},${f(m0[1])}`
    for (let i = 0; i < n; i++) {
      const m = mid(p[i], p[(i + 1) % n])
      d += `Q${f(p[i][0])},${f(p[i][1])} ${f(m[0])},${f(m[1])}`
    }
    return `<path d="${d}Z"${this.attrs(o, '#1c1915')}/>`
  }

  /** Ломаная, проведённая нетвёрдой рукой. */
  line(pts: Pt[], o: Style = {}): string {
    const j = o.j ?? 1.4
    const p = pts.map(([x, y]) => [x + this.j(j), y + this.j(j)])
    let d = `M${f(p[0][0])},${f(p[0][1])}`
    for (let i = 1; i < p.length; i++) {
      const a = p[i - 1]
      const b = p[i]
      d += `Q${f((a[0] + b[0]) / 2 + this.j(j))},${f((a[1] + b[1]) / 2 + this.j(j))} ${f(b[0])},${f(b[1])}`
    }
    return `<path d="${d}"${this.attrs({ stroke: '#1c1915', ...o }, 'none')}/>`
  }

  /** Плавная кривая через точки (для дыма, складок, усов). */
  curve(pts: Pt[], o: Style = {}): string {
    const p = pts
    let d = `M${f(p[0][0])},${f(p[0][1])}`
    for (let i = 1; i < p.length - 1; i++) {
      const mx = (p[i][0] + p[i + 1][0]) / 2
      const my = (p[i][1] + p[i + 1][1]) / 2
      d += `Q${f(p[i][0])},${f(p[i][1])} ${f(mx)},${f(my)}`
    }
    const last = p[p.length - 1]
    d += `T${f(last[0])},${f(last[1])}`
    return `<path d="${d}"${this.attrs({ stroke: '#1c1915', ...o }, 'none')}/>`
  }
}

/** Группа. */
export function g(content: string | string[], attr = ''): string {
  return `<g${attr ? ' ' + attr : ''}>${Array.isArray(content) ? content.join('') : content}</g>`
}

export interface TextStyle {
  size?: number
  fill?: string
  anchor?: 'start' | 'middle' | 'end'
  weight?: number
  /** Разрядка в em. */
  ls?: number
  serif?: boolean
  italic?: boolean
  rot?: number
  attr?: string
}

/** Надпись (вывески, плакаты). */
export function text(x: number, y: number, str: string, o: TextStyle = {}): string {
  const fam = o.serif ? "'Old Standard TT',Georgia,serif" : "'Oswald Variable','Oswald','Arial Narrow',sans-serif"
  const rot = o.rot ? ` transform="rotate(${o.rot} ${f(x)} ${f(y)})"` : ''
  return (
    `<text x="${f(x)}" y="${f(y)}" font-family="${fam}" font-size="${o.size ?? 24}" font-weight="${o.weight ?? 600}"` +
    `${o.italic ? ' font-style="italic"' : ''} fill="${o.fill ?? '#1c1915'}" text-anchor="${o.anchor ?? 'middle'}"` +
    ` letter-spacing="${o.ls ?? 0.06}em"${rot}${o.attr ? ' ' + o.attr : ''}>${str}</text>`
  )
}

/** Общие цвета иллюстраций. */
export const C = {
  paper: '#efe6d0',
  paper2: '#e2d5b6',
  ink: '#1c1915',
  ink2: '#39332b',
  red: '#c8321f',
  red2: '#9c2617',
  ochre: '#d7a03a',
  mustard: '#c98f2b',
  walnut: '#6e4226',
  walnutL: '#93603a',
  walnutD: '#40261a',
  teal: '#2f5d62',
  tealL: '#6f9a97',
  mint: '#b9dcc3',
  night: '#16242b',
  violet: '#5b4a6b',
  apricot: '#f0a35b',
  skin: '#e7c3a0',
  skinD: '#c99874',
  silver: '#c5ccc8',
  grey: '#8d8a80',
} as const
