// Сквозные герои «Двенадцати стульев» в сценах: одна внешность на всю книгу.
// (Портреты для реплик — в portraits.ts.)

import { man, type Man } from '../../../src/art/figure'
import { C, Pen } from '../../../src/art/kit'

/** Цвета Ипполита Матвеевича. */
export const IPP = {
  hair: '#bfc4c4', // «алюминиевые волосы»
  mustache: '#9da3a3',
  jacket: '#6f6988', // переливчатый люстриновый пиджачок
  jacketD: '#544f6b',
  vest: '#cdd7e0', // лунный жилет
  trousers: '#4a4750', // довоенные штучные брюки
  boots: '#3a2c24',
  gold: '#d7a03a', // золотая дужка пенсне
  skin: '#e6c4a2',
}

export interface IppOpts extends Partial<Man> {
  x: number
  y: number
  /** Рост: он высок — 185 см. Обычная фигура в сцене ~250, Ипполит ~300. */
  h?: number
  /** В пиджаке (иначе — в одном жилете). */
  jacket?: boolean
  /** Запятнанная касторовая шляпа. */
  hat2?: boolean
  /** Без пенсне. */
  noPince?: boolean
  /** Без жилета и галстука: ночная рубашка, сорочка. */
  plain?: boolean
}

/**
 * Ипполит Матвеевич Воробьянинов: высокий, сухощавый, седое каре, усы параллельно линии стола,
 * старомодное пенсне с золотой дужкой, лунный жилет в серебряную звезду, люстриновый пиджачок.
 */
export function ippolit(pen: Pen, o: IppOpts): string {
  const jacket = o.jacket ?? true
  const { hat2, noPince, plain, jacket: _j, ...rest } = o
  return man(pen, {
    h: 300,
    coat: jacket ? IPP.jacket : IPP.vest,
    coatD: jacket ? IPP.jacketD : '#f2f0e6',
    legs: IPP.trousers,
    boots: IPP.boots,
    skin: IPP.skin,
    wide: 0.86,
    hair: IPP.hair,
    hat: hat2 ? 'bowler' : 'none',
    hatC: '#4a3f36',
    ...rest,
    extra: (u) => {
      const dir = o.look === 'left' ? -1 : o.look === 'right' ? 1 : 0
      const w = 0.86 * u
      const hx = dir * 1.2 * w
      const s: string[] = []
      // жилет в вырезе пиджака и звёздочки
      if (jacket && !plain) {
        s.push(
          `<path d="M${-5 * w},${-81 * u} L${5 * w},${-81 * u} L${1.5 * w},${-56 * u} L${-1.5 * w},${-56 * u}Z" fill="${IPP.vest}"/>`,
        )
      }
      if (!plain) {
        for (const [sx, sy] of jacket ? [[-1.2, -74], [1, -68], [-0.4, -62]] : [[-6, -74], [5, -70], [-2, -64], [7, -58], [-7, -56], [1, -52]]) {
          s.push(`<circle cx="${sx * w}" cy="${sy * u}" r="${0.75 * u}" fill="#ffffff"/>`)
        }
        // крахмальный воротничок и галстук
        s.push(`<path d="M${-4.4 * w},${-84 * u} L${4.4 * w},${-84 * u} L${3 * w},${-80 * u} L${-3 * w},${-80 * u}Z" fill="#f6f2e6"/>`)
        s.push(`<path d="M${-1.3 * w},${-80.5 * u} L${1.3 * w},${-80.5 * u} L${0.8 * w},${-73 * u} L${-0.8 * w},${-73 * u}Z" fill="${C.ink2}"/>`)
      }
      // усы — параллельно линии стола
      const mx = hx + dir * 3 * w
      s.push(
        `<path d="M${mx - 8.4 * w},${-87.6 * u} L${mx},${-89.2 * u} L${mx + 8.4 * w},${-87.6 * u} L${mx + 7 * w},${-85.6 * u} L${mx},${-86.6 * u} L${mx - 7 * w},${-85.6 * u}Z" fill="${IPP.mustache}"/>`,
      )
      // пенсне с золотой дужкой
      if (!noPince) {
        const ey = -93 * u
        const e1 = hx + (dir === 0 ? -2.8 : dir * 3.2) * w
        const e2 = hx + (dir === 0 ? 2.8 : dir * 3.2) * w
        const r = 2.2 * u
        s.push(`<circle cx="${e1}" cy="${ey}" r="${r}" fill="#ffffff" fill-opacity=".35" stroke="${IPP.gold}" stroke-width="${0.55 * u}"/>`)
        if (dir === 0) {
          s.push(`<circle cx="${e2}" cy="${ey}" r="${r}" fill="#ffffff" fill-opacity=".35" stroke="${IPP.gold}" stroke-width="${0.55 * u}"/>`)
          s.push(`<path d="M${e1 + r},${ey} Q${hx},${ey - 1.6 * u} ${e2 - r},${ey}" fill="none" stroke="${IPP.gold}" stroke-width="${0.6 * u}"/>`)
        }
      }
      return s.join('') + (o.extra ? o.extra(u) : '')
    },
  })
}

export interface BezOpts extends Partial<Man> {
  x: number
  y: number
  /** В тулупе (ночью). */
  tulup?: boolean
}

/**
 * Гробовых дел мастер Безенчук: «комплекция мелкая», картуз, красный нос,
 * глаза «ярко-жёлтые, как у кота».
 */
export function bezenchuk(pen: Pen, o: BezOpts): string {
  const { tulup, ...rest } = o
  return man(pen, {
    h: 226,
    coat: tulup ? '#b48a55' : '#59626b',
    coatD: tulup ? '#8d6a3e' : '#3d444b',
    legs: '#3a332b',
    hat: 'cap',
    hatC: '#2a2420',
    eyes: '#f6c81c',
    skin: '#dfb592',
    skirt: tulup ? 0.55 : 0.18,
    wide: tulup ? 1.15 : 1,
    ...rest,
    extra: (u) =>
      `<circle cx="0" cy="${-90.4 * u}" r="${1.9 * u}" fill="#c9553f"/>` +
      `<rect x="${-5 * u}" y="${-88 * u}" width="${10 * u}" height="${3.6 * u}" fill="url(#dots-fine)" opacity=".5"/>` +
      (tulup ? `<path d="M${-7 * u},${-84 * u} L${7 * u},${-84 * u} L${5 * u},${-78 * u} L${-5 * u},${-78 * u}Z" fill="#efe2c4"/>` : '') +
      (o.extra ? o.extra(u) : ''),
  })
}

/** Жёлтые глаза Безенчука — рисуются поверх ночного затемнения. Координаты — как у фигуры. */
export function bezEyes(x: number, y: number, h = 226, lean = 0): string {
  const u = h / 100
  const a = (lean * Math.PI) / 180
  const pt = (px: number, py: number) => `cx="${(x + px * Math.cos(a) - py * Math.sin(a)).toFixed(1)}" cy="${(y + px * Math.sin(a) + py * Math.cos(a)).toFixed(1)}"`
  return `<circle ${pt(-2.8 * u, -93 * u)} r="${1.9 * u}" fill="#f8d21f"/><circle ${pt(2.8 * u, -93 * u)} r="${1.9 * u}" fill="#f8d21f"/>`
}
