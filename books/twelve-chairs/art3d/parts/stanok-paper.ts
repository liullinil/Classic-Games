// Бумаги редакции «Станка» (глава XXIV и следующие): макет четырёх полос, гранка передовой, карикатура
// художника (рисуется по ходу главы — от худого пса до подписи «Пуанкаре»), номер газеты, обрезки фотографий,
// иностранные журналы, подписной лист автомобильного клуба, облигация займа 1927 года, плакат «Друг детей»,
// эмалированные таблички комнат, вывеска «Дом народов», трафаретный «указующий перст», циферблат.
//
// Все холсты — со своими ключами «stk-…». Надписи перерисовываются, когда догрузится шрифт.

import * as THREE from 'three'
import { canvasTex, ensureDrawn, prng, speckle, stains } from '../../../../src/stage3d/textures'

export const SERIF = "'Old Standard TT', Georgia, serif"
export const SANS = "'Oswald Variable', 'Oswald', 'Arial Narrow', sans-serif"
const INK = '#1d1813'
const PAPER = '#ece4cf'
const PENCIL = 'rgba(52,48,46,0.85)'
const BLUE = '#2a4a8a'

type Draw = (ctx: CanvasRenderingContext2D, w: number, h: number) => void

/** Холст с надписями: рисуется сейчас или при подготовке сцены и ещё раз — когда придут шрифты. */
export function textTex(key: string, w: number, h: number, draw: Draw): THREE.CanvasTexture {
  const tex = canvasTex(key, w, h, (ctx, cw, ch) => draw(ctx, cw, ch))
  const fonts = typeof document !== 'undefined' ? document.fonts : undefined
  if (fonts && !(fonts.check(`700 40px ${SANS}`, 'СТАНОК') && fonts.check(`700 40px ${SERIF}`, 'Станок'))) {
    Promise.all([fonts.load(`700 40px ${SANS}`, 'СТАНОК'), fonts.load(`700 40px ${SERIF}`, 'Станок'), fonts.load(`italic 400 40px ${SERIF}`, 'Станок')])
      .then(() => redraw(tex, draw))
      .catch(() => undefined)
  }
  return tex
}

/** Перерисовать холст (сначала дорисовав отложенное). */
export function redraw(tex: THREE.CanvasTexture, draw: Draw): void {
  ensureDrawn(tex)
  const c = tex.image as HTMLCanvasElement
  const ctx = c.getContext('2d')!
  ctx.save()
  ctx.setTransform(1, 0, 0, 1, 0, 0)
  ctx.clearRect(0, 0, c.width, c.height)
  ctx.restore()
  draw(ctx, c.width, c.height)
  tex.needsUpdate = true
}

/** Строка текста по центру, сжатая по ширине до maxW. */
export function say(ctx: CanvasRenderingContext2D, text: string, cx: number, cy: number, size: number, maxW: number, o: { font?: string; weight?: number; color?: string; italic?: boolean; align?: CanvasTextAlign; rot?: number } = {}): void {
  ctx.save()
  ctx.font = `${o.italic ? 'italic ' : ''}${o.weight ?? 700} ${size}px ${o.font ?? SANS}`
  ctx.textAlign = o.align ?? 'center'
  ctx.textBaseline = 'middle'
  const tw = ctx.measureText(text).width
  const sx = Math.min(1, maxW / Math.max(1, tw))
  ctx.translate(cx, cy)
  if (o.rot) ctx.rotate(o.rot)
  ctx.scale(sx, 1)
  ctx.fillStyle = o.color ?? INK
  ctx.fillText(text, 0, 0)
  ctx.restore()
}

/** Серые строки набора — «текст» газетной колонки. */
function lines(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, rnd: () => number, step = 5, alpha = 0.45): void {
  for (let yy = y; yy < y + h; yy += step) {
    const end = rnd() < 0.12 ? w * (0.3 + rnd() * 0.5) : w
    ctx.fillStyle = `rgba(40,34,28,${alpha * (0.7 + rnd() * 0.3)})`
    let xx = x
    while (xx < x + end) {
      const word = 4 + rnd() * 16
      ctx.fillRect(xx, yy, Math.min(word, x + end - xx), step * 0.42)
      xx += word + 2.5
    }
  }
}

function paper(ctx: CanvasRenderingContext2D, w: number, h: number, rnd: () => number, color = PAPER): void {
  ctx.fillStyle = color
  ctx.fillRect(0, 0, w, h)
  stains(ctx, w, h, rnd, 6, 0.08, 0.5)
  speckle(ctx, w, h, rnd, Math.round(w * h * 0.004), 0.06)
}

// ───────────── макет полос ─────────────

/** Макет: «Всего газета на своих четырех страницах (полосах) могла вместить четыре тысячи четыреста строк». */
export type MaketState = '' | 'semashko' | 'sudbyt'

export function maketDraw(state: MaketState): Draw {
  return (ctx, w, h) => {
    const rnd = prng(2404)
    paper(ctx, w, h, rnd, '#e6dcc4')
    const pw = (w - 60) / 2
    const ph = (h - 60) / 2
    const page = (i: number) => ({ x: 20 + (i % 2) * (pw + 20), y: 20 + Math.floor(i / 2) * (ph + 20) })
    for (let i = 0; i < 4; i++) {
      const { x, y } = page(i)
      ctx.fillStyle = '#f1ead8'
      ctx.fillRect(x, y, pw, ph)
      ctx.strokeStyle = 'rgba(40,30,20,0.6)'
      ctx.lineWidth = 2
      ctx.strokeRect(x, y, pw, ph)
      // шесть колонок
      ctx.strokeStyle = 'rgba(40,30,20,0.18)'
      ctx.lineWidth = 1
      for (let c = 1; c < 6; c++) {
        ctx.beginPath()
        ctx.moveTo(x + (pw / 6) * c, y + 4)
        ctx.lineTo(x + (pw / 6) * c, y + ph - 4)
        ctx.stroke()
      }
      say(ctx, `${i + 1}`, x + pw - 14, y + ph - 14, 16, 30, { color: '#6a5a4a' })
    }
    const block = (i: number, cx0: number, cy0: number, cw: number, chh: number, label: string, hatch = true) => {
      const { x, y } = page(i)
      const bx = x + (pw / 6) * cx0 + 3
      const by = y + ph * cy0
      const bw = (pw / 6) * cw - 6
      const bh = ph * chh
      if (hatch) {
        ctx.strokeStyle = 'rgba(60,50,40,0.25)'
        ctx.lineWidth = 1
        ctx.save()
        ctx.beginPath()
        ctx.rect(bx, by, bw, bh)
        ctx.clip()
        for (let t = -bh; t < bw; t += 9) {
          ctx.beginPath()
          ctx.moveTo(bx + t, by + bh)
          ctx.lineTo(bx + t + bh, by)
          ctx.stroke()
        }
        ctx.restore()
      }
      ctx.strokeStyle = PENCIL
      ctx.lineWidth = 2
      ctx.strokeRect(bx, by, bw, bh)
      say(ctx, label, bx + bw / 2, by + Math.min(bh / 2, 22), 18, bw - 8, { font: SERIF, color: PENCIL, italic: true, weight: 400 })
      return { bx, by, bw, bh }
    }
    // первая полоса: «СТАНОК», передовая и подпередовая, телеграммы
    {
      const { x, y } = page(0)
      ctx.fillStyle = '#2a2420'
      ctx.fillRect(x + 6, y + 8, pw - 12, ph * 0.13)
      say(ctx, 'СТАНОК', x + pw / 2, y + 8 + ph * 0.065, ph * 0.1, pw - 40, { color: '#efe6d0' })
    }
    block(0, 0, 0.18, 2, 0.5, 'передовая')
    block(0, 2, 0.18, 2, 0.32, 'подпередовая')
    block(0, 4, 0.18, 2, 0.78, 'телеграммы')
    block(0, 0, 0.7, 4, 0.26, 'пленум')
    block(1, 0, 0.04, 3, 0.4, 'хроника')
    block(1, 3, 0.04, 3, 0.4, 'письма рабкоров')
    block(1, 0, 0.46, 2, 0.5, 'фельетон')
    block(1, 2, 0.46, 2, 0.5, 'карикатура', false)
    block(1, 4, 0.46, 2, 0.5, 'Крупинки')
    // третья полоса: подвал «Триста строк», шахматы и «Суд и быт»
    block(2, 0, 0.04, 3, 0.36, 'театр · спорт')
    const chess = block(2, 3, 0.04, 3, 0.36, state === 'sudbyt' ? 'Суд и быт' : 'шахматы')
    block(2, 0, 0.42, 6, 0.18, 'роман')
    block(2, 0, 0.64, 6, 0.32, 'подвал · 300 строк')
    if (state === 'semashko') {
      // синий карандаш секретаря: шахматы вычеркнуты, вписан Семашко
      ctx.strokeStyle = BLUE
      ctx.lineWidth = 5
      ctx.beginPath()
      ctx.moveTo(chess.bx + 4, chess.by + 4)
      ctx.lineTo(chess.bx + chess.bw - 4, chess.by + chess.bh - 4)
      ctx.moveTo(chess.bx + chess.bw - 4, chess.by + 4)
      ctx.lineTo(chess.bx + 4, chess.by + chess.bh - 4)
      ctx.stroke()
      say(ctx, 'Семашко!', chess.bx + chess.bw / 2, chess.by + chess.bh * 0.62, 26, chess.bw - 10, { font: SERIF, color: BLUE, italic: true })
    }
    if (state === 'sudbyt') {
      ctx.strokeStyle = BLUE
      ctx.lineWidth = 3
      ctx.beginPath()
      ctx.ellipse(chess.bx + chess.bw / 2, chess.by + chess.bh / 2, chess.bw / 2 + 4, chess.bh / 2 + 4, 0, 0, Math.PI * 2)
      ctx.stroke()
    }
    block(3, 0, 0.04, 6, 0.6, 'объявления')
    block(3, 0, 0.68, 3, 0.28, 'радио')
    block(3, 3, 0.68, 3, 0.28, 'извещения')
    // подсчёт строк на поле — карандашом
    say(ctx, '4400', w - 60, h - 12, 18, 80, { font: SERIF, color: PENCIL, italic: true, weight: 400 })
  }
}

// ───────────── гранка передовой ─────────────

/** Гранка передовой; место, до которого дошёл секретарь, — отчёркнуто. «…Однако содержание последнего пакта таково…» */
export function peredovayaDraw(marks: boolean): Draw {
  return (ctx, w, h) => {
    const rnd = prng(1927)
    paper(ctx, w, h, rnd, '#e9e0c8')
    say(ctx, 'ПЕРЕДОВАЯ', w / 2, 34, 30, w - 40, { font: SERIF })
    ctx.fillStyle = 'rgba(40,30,20,0.5)'
    ctx.fillRect(30, 58, w - 60, 2)
    lines(ctx, 24, 76, w - 48, h * 0.42, rnd, 9, 0.5)
    const y0 = 76 + h * 0.42 + 10
    const quote = ['…Однако содержание последнего', 'пакта таково, что если Лига', 'наций зарегистрирует его, то', 'придется признать, что…']
    quote.forEach((q, i) => say(ctx, q, 24, y0 + i * 26, 21, w - 48, { font: SERIF, weight: 400, align: 'left', color: '#2a221a' }))
    if (marks) {
      // «делая в передовой ненужные пометки»: галочки, черта на поле, волнистые подчёркивания
      ctx.strokeStyle = BLUE
      ctx.lineWidth = 2.5
      ctx.beginPath()
      ctx.moveTo(12, y0 - 12)
      ctx.lineTo(12, y0 + 90)
      for (let i = 0; i < 4; i++) {
        const yy = y0 + 12 + i * 26
        for (let x = 30; x < w * (0.55 + 0.1 * (i % 2)); x += 12) {
          ctx.moveTo(x, yy)
          ctx.quadraticCurveTo(x + 3, yy + 4, x + 6, yy)
          ctx.quadraticCurveTo(x + 9, yy - 4, x + 12, yy)
        }
      }
      ctx.stroke()
      say(ctx, '?', w - 26, y0 + 30, 30, 30, { font: SERIF, color: BLUE, italic: true })
      say(ctx, 'NB', w - 30, y0 - 30, 22, 40, { font: SERIF, color: BLUE, italic: true })
    }
    lines(ctx, 24, y0 + 120, w - 48, h - (y0 + 140), rnd, 9, 0.5)
  }
}

// ───────────── карикатура ─────────────

/**
 * Карикатура художника по стадиям: dog — «набросал карандашом худого пса»; helmet — «германскую каску с пикой»;
 * words — надписи на туловище, хвосте, челюсти, ошейнике, языке; poincare — «Перед собакой художник поставил
 * Пуанкаре, державшего в руке кусок мяса»; recipe — рецепт на шейке бутылки; name — «Пуанкаре» на животе.
 */
export const CARTOON_STAGES = ['', 'dog', 'helmet', 'words', 'poincare', 'recipe', 'name'] as const
export type CartoonStage = (typeof CARTOON_STAGES)[number]

export function cartoonDraw(stage: CartoonStage): Draw {
  const n = CARTOON_STAGES.indexOf(stage === '' ? 'name' : stage)
  return (ctx, w, h) => {
    const rnd = prng(86)
    // ватман
    ctx.fillStyle = '#f2eee2'
    ctx.fillRect(0, 0, w, h)
    speckle(ctx, w, h, rnd, 2400, 0.04)
    ctx.save()
    ctx.scale(w / 1024, h / 768)
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    const pencil = (lw = 3.2) => {
      ctx.strokeStyle = 'rgba(38,34,32,0.9)'
      ctx.lineWidth = lw
    }
    const word = (t: string, x: number, y: number, size: number, maxW: number, rot = 0) => say(ctx, t, x, y, size, maxW, { rot, color: '#1a1614' })
    if (n >= 1) {
      // худой пёс: рёбра, впалый живот, тонкие ноги, витой хвост
      pencil()
      ctx.beginPath()
      // спина и шея
      ctx.moveTo(250, 360)
      ctx.bezierCurveTo(330, 330, 470, 334, 560, 346)
      ctx.bezierCurveTo(600, 330, 616, 300, 628, 268)
      // голова и морда
      ctx.bezierCurveTo(640, 236, 690, 232, 716, 252)
      ctx.lineTo(778, 270)
      ctx.lineTo(774, 288)
      // открытая пасть: верхняя челюсть, нижняя
      ctx.lineTo(726, 292)
      ctx.lineTo(772, 318)
      ctx.lineTo(764, 330)
      ctx.lineTo(700, 316)
      ctx.bezierCurveTo(676, 330, 650, 356, 640, 384)
      // грудь, впалый живот
      ctx.bezierCurveTo(610, 420, 560, 432, 520, 416)
      ctx.bezierCurveTo(450, 396, 380, 400, 320, 424)
      ctx.bezierCurveTo(286, 420, 256, 396, 250, 360)
      ctx.stroke()
      // глаз и ухо
      ctx.beginPath()
      ctx.arc(690, 258, 5, 0, Math.PI * 2)
      ctx.stroke()
      // рёбра
      pencil(2)
      for (let i = 0; i < 6; i++) {
        ctx.beginPath()
        ctx.moveTo(440 + i * 22, 352)
        ctx.quadraticCurveTo(452 + i * 22, 382, 446 + i * 20, 404)
        ctx.stroke()
      }
      // ноги
      pencil()
      for (const [x0, x1] of [
        [300, 290],
        [340, 352],
        [560, 548],
        [600, 616],
      ]) {
        ctx.beginPath()
        ctx.moveTo(x0, 412)
        ctx.lineTo(x1 + (x1 - x0) * 0.2, 520)
        ctx.lineTo(x1 + 18, 540)
        ctx.moveTo(x0 + 14, 414)
        ctx.lineTo(x1 + 12, 520)
        ctx.stroke()
      }
      // витой хвост
      ctx.beginPath()
      ctx.moveTo(254, 352)
      ctx.bezierCurveTo(200, 330, 170, 280, 200, 240)
      ctx.bezierCurveTo(226, 206, 276, 230, 262, 262)
      ctx.bezierCurveTo(250, 290, 214, 278, 222, 256)
      ctx.stroke()
      // высунутый язык
      ctx.beginPath()
      ctx.moveTo(740, 306)
      ctx.bezierCurveTo(770, 330, 792, 372, 772, 400)
      ctx.bezierCurveTo(756, 418, 736, 396, 746, 370)
      ctx.lineTo(728, 312)
      ctx.stroke()
    }
    if (n >= 2) {
      // германская каска с пикой
      ctx.fillStyle = 'rgba(40,36,34,0.85)'
      ctx.beginPath()
      ctx.moveTo(636, 254)
      ctx.bezierCurveTo(636, 200, 712, 196, 724, 246)
      ctx.lineTo(744, 254)
      ctx.lineTo(630, 260)
      ctx.closePath()
      ctx.fill()
      ctx.fillRect(676, 166, 7, 38)
      ctx.beginPath()
      ctx.moveTo(672, 168)
      ctx.lineTo(679.5, 140)
      ctx.lineTo(687, 168)
      ctx.fill()
    }
    if (n >= 3) {
      word('ГЕРМАНИЯ', 440, 376, 30, 190)
      word('ДАНЦИГСКИЙ КОРИДОР', 196, 300, 16, 150, -1.15)
      word('МЕЧТЫ О РЕВАНШЕ', 714, 304, 11, 60, 0.32)
      // ошейник
      pencil(2.4)
      ctx.strokeRect(604, 300, 50, 18)
      word('ПЛАН ДАУЭСА', 629, 330, 12, 90, 0.2)
      word('ШТРЕЗЕМАН', 766, 360, 11, 52, 1.3)
    }
    if (n >= 4) {
      // Пуанкаре: сюртук, бородка, протягивает кусок мяса
      pencil()
      ctx.beginPath()
      ctx.arc(900, 236, 34, 0, Math.PI * 2)
      ctx.moveTo(880, 262)
      ctx.quadraticCurveTo(900, 300, 920, 262)
      ctx.moveTo(866, 276)
      ctx.bezierCurveTo(820, 320, 818, 470, 846, 540)
      ctx.lineTo(954, 540)
      ctx.bezierCurveTo(986, 470, 980, 320, 934, 276)
      ctx.moveTo(870, 540)
      ctx.lineTo(866, 640)
      ctx.lineTo(840, 650)
      ctx.moveTo(930, 540)
      ctx.lineTo(936, 640)
      ctx.lineTo(962, 650)
      // рука с мясом — к собаке
      ctx.moveTo(850, 330)
      ctx.lineTo(806, 372)
      ctx.lineTo(786, 360)
      ctx.stroke()
      ctx.fillStyle = 'rgba(80,40,36,0.55)'
      ctx.beginPath()
      ctx.ellipse(776, 372, 22, 14, 0.4, 0, Math.PI * 2)
      ctx.fill()
      ctx.stroke()
      // штрихи на сюртуке
      pencil(1.4)
      for (let i = 0; i < 9; i++) {
        ctx.beginPath()
        ctx.moveTo(850 + i * 4, 300 + i * 22)
        ctx.lineTo(846 + i * 3, 330 + i * 22)
        ctx.stroke()
      }
    }
    if (n >= 5) {
      // «подобие привязанного к шейке бутылки рецепта» — на ниточке
      pencil(1.6)
      ctx.beginPath()
      ctx.moveTo(760, 380)
      ctx.lineTo(736, 432)
      ctx.stroke()
      ctx.fillStyle = '#f8f4e8'
      ctx.save()
      ctx.translate(704, 430)
      ctx.rotate(-0.12)
      ctx.fillRect(0, 0, 66, 40)
      ctx.strokeRect(0, 0, 66, 40)
      const tiny = ['ФРАНЦУЗСКИЕ', 'ПРЕДЛОЖЕНИЯ', 'О ГАРАНТИЯХ', 'БЕЗОПАСНОСТИ']
      tiny.forEach((t, i) => say(ctx, t, 33, 7 + i * 9, 8, 60, { color: '#1a1614' }))
      ctx.restore()
    }
    if (n >= 6) word('ПУАНКАРЕ', 900, 430, 22, 104)
    ctx.restore()
  }
}

// ───────────── газета, журналы, фотографии ─────────────

/** Номер «Станка»: шапка, колонки набора, снимок, заголовки. */
export function gazetaTex(): THREE.CanvasTexture {
  return textTex('stk-gazeta', 384, 512, (ctx, w, h) => {
    const rnd = prng(424)
    paper(ctx, w, h, rnd, '#e2d8bf')
    ctx.fillStyle = '#231e1a'
    ctx.fillRect(14, 12, w - 28, 54)
    say(ctx, 'СТАНОК', w / 2, 40, 46, w - 60, { color: '#ece2cc' })
    say(ctx, 'ЕЖЕДНЕВНАЯ ГАЗЕТА', w / 2, 78, 13, w - 60, { color: '#3a3028', weight: 500 })
    ctx.fillStyle = 'rgba(30,24,20,0.75)'
    ctx.fillRect(14, 88, w - 28, 2)
    const cols = 5
    const cw = (w - 28) / cols
    for (let c = 0; c < cols; c++) lines(ctx, 16 + c * cw, 100, cw - 6, h - 116, rnd, 6, 0.42)
    ctx.fillStyle = '#e2d8bf'
    ctx.fillRect(16 + cw, 100, cw * 2 - 4, 130)
    ctx.fillStyle = 'rgba(70,60,50,0.55)'
    ctx.fillRect(20 + cw, 104, cw * 2 - 12, 96)
    say(ctx, 'ПЛЕНУМ', 16 + cw * 2, 214, 20, cw * 2 - 10, { font: SERIF })
    ctx.fillStyle = '#e2d8bf'
    ctx.fillRect(16, 330, w - 32, 26)
    say(ctx, 'ТЕЛЕГРАММЫ ИЗ ГЕРМАНИИ', w / 2, 343, 16, w - 60, { font: SERIF })
  })
}

/** Иностранные журналы на столах художественного отдела. */
export function magTex(kind: 0 | 1 | 2): THREE.CanvasTexture {
  return textTex(`stk-mag-${kind}`, 192, 256, (ctx, w, h) => {
    const rnd = prng(31 + kind)
    if (kind === 0) {
      // «Симплициссимус»: красный бульдог
      paper(ctx, w, h, rnd, '#e8dcc0')
      say(ctx, 'SIMPLICISSIMUS', w / 2, 24, 22, w - 16, { font: SERIF })
      ctx.fillStyle = '#c8321f'
      ctx.beginPath()
      ctx.ellipse(w / 2, 150, 54, 46, 0, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillRect(w / 2 - 50, 176, 24, 52)
      ctx.fillRect(w / 2 + 26, 176, 24, 52)
      ctx.fillStyle = '#1a1614'
      ctx.beginPath()
      ctx.arc(w / 2 - 18, 138, 6, 0, 7)
      ctx.arc(w / 2 + 18, 138, 6, 0, 7)
      ctx.fill()
    } else if (kind === 1) {
      paper(ctx, w, h, rnd, '#d8ccb0')
      ctx.fillStyle = '#2a2420'
      ctx.fillRect(0, 0, w, 40)
      say(ctx, "L'ILLUSTRATION", w / 2, 21, 20, w - 16, { font: SERIF, color: '#e8dcc0' })
      ctx.fillStyle = 'rgba(70,58,46,0.6)'
      ctx.fillRect(14, 52, w - 28, 150)
      ctx.fillStyle = 'rgba(30,24,20,0.5)'
      ctx.fillRect(40, 120, 30, 70)
      ctx.fillRect(110, 100, 40, 90)
      lines(ctx, 14, 210, w - 28, 36, rnd, 6)
    } else {
      paper(ctx, w, h, rnd, '#e2d6ba')
      say(ctx, 'BERLINER', w / 2, 20, 18, w - 20, { font: SERIF })
      say(ctx, 'ILLUSTRIRTE ZEITUNG', w / 2, 40, 13, w - 20, { font: SERIF })
      ctx.fillStyle = 'rgba(60,50,40,0.55)'
      ctx.fillRect(12, 54, w - 24, 170)
      ctx.fillStyle = 'rgba(230,220,200,0.5)'
      ctx.beginPath()
      ctx.arc(w / 2, 120, 30, 0, 7)
      ctx.fill()
      ctx.fillRect(w / 2 - 40, 150, 80, 74)
    }
  })
}

/** Фотографии, которые ретушируют художники («скребли фотографии бритвенными ножичками «Жиллет»»). */
export function photoTex(kind: 0 | 1): THREE.CanvasTexture {
  return canvasTex(`stk-photo-${kind}`, 160, 200, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#f0ebe0'
    ctx.fillRect(0, 0, w, h)
    const g = ctx.createLinearGradient(0, 10, 0, h - 10)
    g.addColorStop(0, '#9a8a74')
    g.addColorStop(1, '#4a4034')
    ctx.fillStyle = g
    ctx.fillRect(10, 10, w - 20, h - 40)
    ctx.fillStyle = 'rgba(28,22,18,0.8)'
    if (kind === 0) {
      ctx.beginPath()
      ctx.arc(w / 2, 70, 26, 0, 7)
      ctx.fill()
      ctx.fillRect(w / 2 - 44, 100, 88, 60)
    } else {
      for (let i = 0; i < 5; i++) {
        ctx.beginPath()
        ctx.arc(26 + i * 27, 90 + (i % 2) * 6, 10, 0, 7)
        ctx.fill()
        ctx.fillRect(16 + i * 27, 102 + (i % 2) * 6, 20, 56)
      }
    }
    // подсветлённые бритвой места
    for (let i = 0; i < 5; i++) {
      ctx.fillStyle = `rgba(250,246,236,${0.18 + rnd() * 0.2})`
      ctx.fillRect(14 + rnd() * (w - 40), 14 + rnd() * (h - 60), 8 + rnd() * 14, 2)
    }
  })
}

/** Обрезки фотографий на полу: «чье-то плечо, чьи-то ноги и кусочки пейзажа». */
export function scrapTex(kind: 'shoulder' | 'legs' | 'land' | 'river'): THREE.CanvasTexture {
  return canvasTex(`stk-scrap-${kind}`, 128, 96, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#efe9dc'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#8a7c68'
    ctx.fillRect(4, 4, w - 8, h - 8)
    ctx.fillStyle = 'rgba(30,24,20,0.82)'
    if (kind === 'shoulder') {
      ctx.beginPath()
      ctx.moveTo(4, h - 4)
      ctx.quadraticCurveTo(30, 18, 96, 22)
      ctx.lineTo(w - 4, 40)
      ctx.lineTo(w - 4, h - 4)
      ctx.fill()
      ctx.fillStyle = 'rgba(230,220,200,0.5)'
      ctx.fillRect(70, 30, 3, 50)
    } else if (kind === 'legs') {
      ctx.fillRect(36, 4, 18, 72)
      ctx.fillRect(66, 4, 18, 72)
      ctx.fillRect(28, 74, 30, 12)
      ctx.fillRect(62, 74, 32, 12)
    } else if (kind === 'land') {
      ctx.fillStyle = '#b8ac96'
      ctx.fillRect(4, 4, w - 8, 40)
      ctx.fillStyle = 'rgba(40,34,26,0.8)'
      for (let i = 0; i < 6; i++) {
        ctx.beginPath()
        ctx.arc(14 + i * 20, 46, 9 + rnd() * 8, 0, 7)
        ctx.fill()
      }
      ctx.fillRect(4, 48, w - 8, h - 52)
    } else {
      ctx.fillStyle = '#c4b8a2'
      ctx.fillRect(4, 4, w - 8, 36)
      ctx.fillStyle = '#6a5e4c'
      ctx.fillRect(4, 40, w - 8, 14)
      ctx.fillStyle = '#d8ccb6'
      ctx.fillRect(4, 54, w - 8, 18)
      ctx.fillStyle = 'rgba(40,34,26,0.7)'
      ctx.fillRect(4, 72, w - 8, h - 76)
    }
  })
}

// ───────────── подписной лист, облигация, плакат ─────────────

/** Подписной лист автомобильного клуба: «Ты не так подходишь, дай лист. Начнем сначала». full — двадцать фамилий. */
export function listDraw(full: boolean): Draw {
  return (ctx, w, h) => {
    const rnd = prng(20)
    paper(ctx, w, h, rnd, '#eee8d8')
    ctx.strokeStyle = 'rgba(80,110,150,0.35)'
    ctx.lineWidth = 1
    for (let y = 70; y < h - 10; y += 14) {
      ctx.beginPath()
      ctx.moveTo(10, y)
      ctx.lineTo(w - 10, y)
      ctx.stroke()
    }
    say(ctx, 'Автомобильный клуб', w / 2, 30, 22, w - 30, { font: SERIF, italic: true, weight: 400, color: '#1e2a44' })
    say(ctx, 'члены', w / 2, 54, 14, w - 30, { font: SERIF, italic: true, weight: 400, color: '#1e2a44' })
    const n = full ? 20 : 1
    ctx.strokeStyle = 'rgba(30,40,70,0.85)'
    ctx.lineWidth = 1.6
    for (let i = 0; i < n; i++) {
      const y = 66 + i * 14
      say(ctx, `${i + 1}.`, 22, y, 10, 20, { font: SERIF, weight: 400, color: '#1e2a44' })
      // росчерк фамилии
      ctx.beginPath()
      let x = 34
      ctx.moveTo(x, y + 2)
      const end = 90 + rnd() * (w - 130)
      while (x < end) {
        ctx.quadraticCurveTo(x + 3, y - 5 + rnd() * 3, x + 6, y + 1)
        x += 6
      }
      ctx.stroke()
    }
  }
}

/** Облигация займа двадцать седьмого года: «У тебя есть заем двадцать седьмого года? На сколько? На пятьдесят?» */
export function bondTex(): THREE.CanvasTexture {
  return textTex('stk-bond', 256, 172, (ctx, w, h) => {
    const rnd = prng(1927)
    paper(ctx, w, h, rnd, '#e4dcc0')
    ctx.strokeStyle = 'rgba(90,60,40,0.7)'
    ctx.lineWidth = 3
    ctx.strokeRect(8, 8, w - 16, h - 16)
    ctx.lineWidth = 1
    for (let x = 14; x < w - 14; x += 8) {
      ctx.beginPath()
      ctx.arc(x, 14, 3, 0, Math.PI)
      ctx.arc(x, h - 14, 3, Math.PI, 0)
      ctx.stroke()
    }
    say(ctx, 'ОБЛИГАЦИЯ', w / 2, 40, 22, w - 50, { font: SERIF, color: '#4a2a1e' })
    say(ctx, 'ЗАЕМ 1927 ГОДА', w / 2, 70, 18, w - 50, { font: SERIF, color: '#3a2a20' })
    ctx.fillStyle = 'rgba(160,60,40,0.18)'
    ctx.beginPath()
    ctx.arc(w / 2, 118, 30, 0, 7)
    ctx.fill()
    say(ctx, '50 р.', w / 2, 118, 30, 90, { font: SERIF, color: '#5a2a1e' })
    say(ctx, '№ 0 274 116', w / 2, h - 30, 12, w - 60, { font: SERIF, weight: 400, color: '#3a2a20' })
  })
}

/** Плакат общества «Друг детей» — «двадцать копеек в год на благое дело помощи бедным крошкам». */
export function drugTex(): THREE.CanvasTexture {
  return textTex('stk-drug', 256, 360, (ctx, w, h) => {
    const rnd = prng(7)
    paper(ctx, w, h, rnd, '#e8dec6')
    ctx.fillStyle = '#c8321f'
    ctx.fillRect(0, 0, w, 70)
    say(ctx, 'ДРУГ', w / 2, 22, 28, w - 30, { color: '#f2e8d4' })
    say(ctx, 'ДЕТЕЙ', w / 2, 52, 28, w - 30, { color: '#f2e8d4' })
    // ребёнок с флажком
    ctx.fillStyle = '#3a3028'
    ctx.beginPath()
    ctx.arc(w / 2, 140, 26, 0, 7)
    ctx.fill()
    ctx.fillRect(w / 2 - 28, 170, 56, 90)
    ctx.fillRect(w / 2 - 22, 260, 16, 50)
    ctx.fillRect(w / 2 + 6, 260, 16, 50)
    ctx.fillRect(w / 2 + 28, 120, 4, 110)
    ctx.fillStyle = '#c8321f'
    ctx.fillRect(w / 2 + 32, 120, 44, 28)
    say(ctx, 'ОБЩЕСТВО', w / 2, h - 30, 18, w - 40, { color: '#3a3028' })
  })
}

// ───────────── таблички, вывески, циферблат ─────────────

/** Эмалированная табличка комнаты: тёмная, светлые буквы, кант. */
export function plateTex(key: string, text: string, w = 640, h = 120): THREE.CanvasTexture {
  return textTex(`stk-plate-${key}`, w, h, (ctx, cw, ch) => {
    const g = ctx.createLinearGradient(0, 0, 0, ch)
    g.addColorStop(0, '#2a3430')
    g.addColorStop(1, '#1a2220')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, cw, ch)
    ctx.strokeStyle = '#c9b27a'
    ctx.lineWidth = 4
    ctx.strokeRect(8, 8, cw - 16, ch - 16)
    say(ctx, text, cw / 2, ch / 2 + 2, ch * 0.5, cw - 50, { color: '#ece2c6' })
    const rnd = prng(text.length * 13)
    speckle(ctx, cw, ch, rnd, 300, 0.12)
  })
}

/** Вывеска над стеклянной дверью: «Редакция газеты «Станок»». */
export function stanokSignTex(): THREE.CanvasTexture {
  return textTex('stk-sign-stanok', 1024, 180, (ctx, w, h) => {
    ctx.fillStyle = '#e8e0cc'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = '#1d1813'
    ctx.lineWidth = 6
    ctx.strokeRect(10, 10, w - 20, h - 20)
    say(ctx, 'РЕДАКЦИЯ ГАЗЕТЫ', w / 2, 56, 46, w - 120, { color: '#1d1813' })
    say(ctx, '«СТАНОК»', w / 2, 122, 64, w - 200, { color: '#c8321f' })
  })
}

/** Вывеска над главным подъездом. */
export function domSignTex(): THREE.CanvasTexture {
  return textTex('stk-sign-dom', 1024, 160, (ctx, w, h) => {
    ctx.fillStyle = '#2a2420'
    ctx.fillRect(0, 0, w, h)
    say(ctx, 'ДОМ НАРОДОВ', w / 2, h / 2 + 4, 96, w - 80, { font: SERIF, color: '#efe4c8' })
  })
}

/** Табличка над боковой дверью — сюда, «через амбулаторию», проникает в здание Ляпис (гл. XXIX). */
export function ambulatoryTex(): THREE.CanvasTexture {
  return textTex('stk-sign-amb', 512, 96, (ctx, w, h) => {
    ctx.fillStyle = '#e8e2d2'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = '#1d1813'
    ctx.lineWidth = 4
    ctx.strokeRect(6, 6, w - 12, h - 12)
    say(ctx, 'АМБУЛАТОРИЯ', w / 2, h / 2 + 2, 52, w - 60, { color: '#1d1813' })
  })
}

/** «Указующий перст, намалеванный трафаретом на стене» (гл. XXVIII). */
export function fingerTex(): THREE.CanvasTexture {
  return canvasTex('stk-finger', 256, 96, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h)
    ctx.fillStyle = 'rgba(28,24,22,0.86)'
    // кисть с вытянутым указательным пальцем — вправо
    ctx.beginPath()
    ctx.moveTo(20, 30)
    ctx.lineTo(120, 30)
    ctx.quadraticCurveTo(130, 24, 236, 34)
    ctx.quadraticCurveTo(250, 42, 236, 52)
    ctx.lineTo(130, 54)
    ctx.quadraticCurveTo(140, 64, 128, 70)
    ctx.quadraticCurveTo(140, 80, 120, 84)
    ctx.lineTo(70, 84)
    ctx.quadraticCurveTo(40, 84, 20, 70)
    ctx.closePath()
    ctx.fill()
    // перемычки трафарета
    ctx.fillStyle = 'rgba(0,0,0,0)'
    ctx.clearRect(60, 30, 4, 54)
    ctx.clearRect(126, 40, 60, 3)
  })
}

/** Циферблат стенных часов. */
export function clockFaceTex(): THREE.CanvasTexture {
  return textTex('stk-clock', 256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#efe8d6'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = '#2a2420'
    ctx.lineWidth = 4
    ctx.beginPath()
    ctx.arc(w / 2, h / 2, w / 2 - 6, 0, Math.PI * 2)
    ctx.stroke()
    const R = ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI']
    R.forEach((r, i) => {
      const a = (i / 12) * Math.PI * 2
      say(ctx, r, w / 2 + Math.sin(a) * (w / 2 - 34), h / 2 - Math.cos(a) * (h / 2 - 34), 26, 48, { font: SERIF, color: '#1d1813' })
    })
    for (let i = 0; i < 60; i++) {
      const a = (i / 60) * Math.PI * 2
      const r0 = w / 2 - 14
      const r1 = w / 2 - (i % 5 ? 18 : 22)
      ctx.lineWidth = i % 5 ? 1.5 : 3
      ctx.beginPath()
      ctx.moveTo(w / 2 + Math.sin(a) * r0, h / 2 - Math.cos(a) * r0)
      ctx.lineTo(w / 2 + Math.sin(a) * r1, h / 2 - Math.cos(a) * r1)
      ctx.stroke()
    }
  })
}

/** Стенгазета месткома: шапка, столбцы заметок, рисунок. */
export function wallNewsTex(): THREE.CanvasTexture {
  return textTex('stk-wallnews', 512, 320, (ctx, w, h) => {
    const rnd = prng(52)
    paper(ctx, w, h, rnd, '#e6dcc4')
    ctx.fillStyle = '#c8321f'
    ctx.fillRect(0, 0, w, 54)
    say(ctx, 'СТЕННАЯ ГАЗЕТА', w / 2, 28, 34, w - 60, { color: '#f2e8d4' })
    for (let c = 0; c < 4; c++) {
      ctx.fillStyle = '#efe6d2'
      ctx.fillRect(14 + c * 124, 68, 112, h - 82)
      lines(ctx, 20 + c * 124, 80, 100, h - 104, rnd, 7, 0.38)
    }
    ctx.fillStyle = 'rgba(60,50,40,0.5)'
    ctx.fillRect(150, 90, 90, 70)
  })
}

/** Окна верхних этажей Дома народов: стекло с занавесками и без. */
export function facadeWindowTex(kind: 0 | 1 | 2): THREE.CanvasTexture {
  return canvasTex(`stk-fwin-${kind}`, 64, 112, (ctx, w, h, rnd) => {
    const g = ctx.createLinearGradient(0, 0, w, h)
    g.addColorStop(0, '#5a6066')
    g.addColorStop(0.5, '#2e3236')
    g.addColorStop(1, '#3e4448')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    if (kind === 0) {
      ctx.fillStyle = 'rgba(236,230,214,0.82)'
      ctx.fillRect(0, 0, w * 0.36, h)
      ctx.fillRect(w * 0.64, 0, w * 0.36, h)
    } else if (kind === 1) {
      ctx.fillStyle = 'rgba(236,230,214,0.7)'
      ctx.fillRect(0, h * 0.45, w, h * 0.55)
    } else {
      ctx.fillStyle = 'rgba(120,130,130,0.35)'
      ctx.fillRect(w * 0.1, h * 0.06, w * 0.3, h * 0.3)
    }
    ctx.fillStyle = `rgba(255,255,255,${0.08 + rnd() * 0.08})`
    ctx.beginPath()
    ctx.moveTo(0, h * 0.2)
    ctx.lineTo(w * 0.5, 0)
    ctx.lineTo(w * 0.8, 0)
    ctx.lineTo(0, h * 0.5)
    ctx.fill()
  })
}
