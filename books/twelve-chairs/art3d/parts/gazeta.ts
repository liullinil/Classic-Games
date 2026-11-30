// Газета «Старгородская правда» (глава XIX): полоса с шапкой и колонками, внизу — объявление вдовы Грицацуевой
// в рамке: «Ушел из дому т. Бендер, лет 25—30. Одет в зеленый костюм, желтые ботинки и голубой жилет. Брюнет.
// Указавш. прошу сообщ. за приличн. вознагражд. Ул. Плеханова, 15, Грицацуевой.» «Троекратно прозвучал призыв со
// страниц «Старгородской правды»» — номера с объявлением вдова держит дома (обведено карандашом); свежие номера
// висят в витрине конторы. Годится и для вырезки, которую Варфоломеич принесёт вдове (гл. XXVII).

import type * as THREE from 'three'
import { canvasTex, speckle, stains } from '../../../../src/stage3d/textures'

export const SERIF = "'Old Standard TT', Georgia, serif"
export const SANS = "'Oswald Variable', 'Oswald', 'Arial Narrow', sans-serif"
const INK = '#1c1915'

/** Текст объявления — как в романе. */
export const AD_1 = 'Ушел из дому т. Бендер, лет 25—30. Одет в зеленый костюм, желтые ботинки и голубой жилет. Брюнет.'
export const AD_2 = 'Указавш. прошу сообщ. за приличн. вознагражд. Ул. Плеханова, 15, Грицацуевой.'

/** Строка по центру (или с краю), сжатая по ширине. */
export function fitLine(ctx: CanvasRenderingContext2D, text: string, cx: number, cy: number, size: number, maxW: number, o: { color?: string; font?: string; weight?: number; italic?: boolean; align?: CanvasTextAlign } = {}): void {
  ctx.save()
  ctx.font = `${o.italic ? 'italic ' : ''}${o.weight ?? 700} ${size}px ${o.font ?? SANS}`
  ctx.textAlign = o.align ?? 'center'
  ctx.textBaseline = 'middle'
  const tw = ctx.measureText(text).width
  ctx.translate(cx, cy)
  ctx.scale(Math.min(1, maxW / Math.max(1, tw)), 1)
  ctx.fillStyle = o.color ?? INK
  ctx.fillText(text, 0, 0)
  ctx.restore()
}

/** Разбить текст на строки по ширине (шрифт уже задан в ctx). */
export function wrapLines(ctx: CanvasRenderingContext2D, text: string, maxW: number): string[] {
  const out: string[] = []
  let line = ''
  for (const w of text.split(' ')) {
    const t = line ? line + ' ' + w : w
    if (ctx.measureText(t).width > maxW && line) {
      out.push(line)
      line = w
    } else line = t
  }
  if (line) out.push(line)
  return out
}

/**
 * Полоса «Старгородской правды»: шапка, четыре колонки, внизу справа — объявление в рамке (ad), обведённое
 * карандашом (pencil). num — номер газеты.
 */
export function gazetaTex(key: string, o: { ad?: boolean; pencil?: boolean; num?: number } = {}): THREE.CanvasTexture {
  return canvasTex('gazeta19-' + key, 512, 720, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#ebe3cf'
    ctx.fillRect(0, 0, w, h)
    fitLine(ctx, 'Пролетарии всех стран, соединяйтесь!', w / 2, 16, 15, w - 60, { font: SERIF, weight: 400, italic: true })
    fitLine(ctx, 'СТАРГОРОДСКАЯ ПРАВДА', w / 2, 58, 54, w - 30, { font: SERIF, weight: 700 })
    fitLine(ctx, 'Орган Старгородского губкома ВКП(б), губисполкома и губпрофсовета', w / 2, 94, 13, w - 40, { font: SERIF, weight: 400 })
    ctx.fillStyle = INK
    ctx.fillRect(14, 104, w - 28, 3)
    fitLine(ctx, `№ ${o.num ?? 104}   ·   1927 г.   ·   Цена 5 коп.`, w / 2, 117, 12, w - 40, { font: SERIF, weight: 400 })
    ctx.fillRect(14, 126, w - 28, 1.5)
    // колонки: заголовки и серые строки текста
    const cols = 4
    const cw = (w - 28) / cols
    for (let c = 0; c < cols; c++) {
      let y = 138
      const x0 = 14 + c * cw + 4
      while (y < h - 20) {
        if (rnd() < 0.12) {
          ctx.fillStyle = 'rgba(28,25,21,0.85)'
          ctx.fillRect(x0, y, cw - 10 - rnd() * 20, 9)
          y += 16
        }
        ctx.fillStyle = 'rgba(28,25,21,0.42)'
        ctx.fillRect(x0, y, cw - 8 - (rnd() < 0.15 ? rnd() * 40 : 0), 3)
        y += 7
      }
      if (c) {
        ctx.fillStyle = 'rgba(28,25,21,0.5)'
        ctx.fillRect(14 + c * cw, 132, 1, h - 150)
      }
    }
    if (o.ad) {
      // объявление: в рамке, внизу двух последних колонок
      const bx = 14 + 2 * cw + 2
      const bw = cw * 2 - 8
      const by = h - 232
      ctx.fillStyle = '#ebe3cf'
      ctx.fillRect(bx - 4, by - 6, bw + 8, 214)
      ctx.strokeStyle = INK
      ctx.lineWidth = 2
      ctx.strokeRect(bx, by, bw, 200)
      ctx.font = `400 15px ${SERIF}`
      ctx.fillStyle = INK
      ctx.textBaseline = 'top'
      let y = by + 10
      for (const para of [AD_1, AD_2]) {
        for (const ln of wrapLines(ctx, para, bw - 20)) {
          ctx.fillText(ln, bx + 10, y)
          y += 18
        }
        y += 6
      }
      if (o.pencil) {
        // обведено карандашом
        ctx.strokeStyle = 'rgba(70,70,110,0.85)'
        ctx.lineWidth = 3
        ctx.beginPath()
        ctx.ellipse(bx + bw / 2, by + 100, bw / 2 + 16, 116, -0.04, 0, Math.PI * 2)
        ctx.stroke()
      }
    }
    stains(ctx, w, h, rnd, 5, 0.12, 0.4)
    speckle(ctx, w, h, rnd, 1600, 0.06)
  })
}
