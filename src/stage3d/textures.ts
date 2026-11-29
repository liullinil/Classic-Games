// Процедурные фактуры: доски, штукатурка, железо, обои, ткань, вывески.
// Всё рисуется на холсте при первом обращении и кладётся в кэш — никаких внешних картинок.

import * as THREE from 'three'

export type Rnd = () => number
type Draw = (ctx: CanvasRenderingContext2D, w: number, h: number, rnd: Rnd) => void

const cache = new Map<string, THREE.CanvasTexture>()

function hashStr(s: string): number {
  let h = 0x811c9dc5
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i)
    h = Math.imul(h, 0x01000193)
  }
  return h >>> 0
}

export function prng(seed: number): Rnd {
  let s = seed >>> 0
  return () => {
    s = (s + 0x6d2b79f5) | 0
    let t = Math.imul(s ^ (s >>> 15), 1 | s)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/**
 * Холсты, которые ещё не нарисованы. Рисовать фактуру (доски, штукатурку, грязь) — долго, поэтому сцена
 * строится без них, а холсты рисуются потом, порциями между кадрами, пока сцена готовится к показу
 * (см. Diorama.warm). Кто прочтёт холст раньше — сперва вызывает ensureDrawn.
 */
const pending = new Map<object, () => void>()

export function canvasTex(key: string, w: number, h: number, draw: Draw, repeat?: [number, number]): THREE.CanvasTexture {
  const hit = cache.get(key)
  if (hit) return hit
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const tex = new THREE.CanvasTexture(c)
  // ключ — общий для всех копий холст (Source): копию с другим повтором (Kit.tex) рисуют тем же вызовом
  pending.set(tex.source, () => {
    draw(c.getContext('2d')!, w, h, prng(hashStr(key)))
    tex.needsUpdate = true
  })
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 4
  if (repeat) {
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping
    tex.repeat.set(repeat[0], repeat[1])
  }
  cache.set(key, tex)
  return tex
}

/** Нарисовать холст фактуры сейчас же, если он ещё не нарисован. */
export function ensureDrawn(tex: THREE.Texture): void {
  const run = pending.get(tex.source)
  if (!run) return
  pending.delete(tex.source)
  run()
}

/** Сколько холстов ещё ждут рисования. */
export function pendingDraws(): number {
  return pending.size
}

/** Нарисовать все ждущие холсты сразу. */
export function drawPending(): void {
  for (const [src, run] of [...pending]) {
    pending.delete(src)
    run()
  }
}

export function disposeTextures(): void {
  pending.clear()
  for (const t of cache.values()) t.dispose()
  cache.clear()
}

// ───────────── помощники рисования ─────────────

export function shade(hex: string, k: number): string {
  const c = new THREE.Color(hex)
  const f = (v: number) => Math.max(0, Math.min(255, Math.round(v * 255 * k)))
  return `rgb(${f(c.r)},${f(c.g)},${f(c.b)})`
}

/** Мелкая крапина: грязь, зерно, пыль. */
export function speckle(ctx: CanvasRenderingContext2D, w: number, h: number, rnd: Rnd, n: number, alpha = 0.08, size = 2): void {
  for (let i = 0; i < n; i++) {
    const dark = rnd() < 0.6
    ctx.fillStyle = dark ? `rgba(20,14,8,${rnd() * alpha})` : `rgba(255,246,220,${rnd() * alpha})`
    const s = 0.5 + rnd() * size
    ctx.fillRect(rnd() * w, rnd() * h, s, s)
  }
}

/** Мягкие пятна: сырость, копоть, выгоревшие места. */
export function stains(ctx: CanvasRenderingContext2D, w: number, h: number, rnd: Rnd, n: number, alpha = 0.18, light = 0.3): void {
  for (let i = 0; i < n; i++) {
    const x = rnd() * w
    const y = rnd() * h
    const r = (0.06 + rnd() * 0.22) * Math.max(w, h)
    const g = ctx.createRadialGradient(x, y, 0, x, y, r)
    const dark = rnd() > light
    const a = rnd() * alpha
    g.addColorStop(0, dark ? `rgba(24,16,8,${a})` : `rgba(255,244,214,${a})`)
    g.addColorStop(1, 'rgba(0,0,0,0)')
    ctx.fillStyle = g
    ctx.fillRect(x - r, y - r, r * 2, r * 2)
  }
}

// ───────────── фактуры ─────────────

/** Доски. dir: 'h' — горизонтальные (обшивка, сруб), 'v' — вертикальные (забор, ворота). */
export function planks(color: string, opts: { dir?: 'h' | 'v'; n?: number; worn?: number; key?: string } = {}): THREE.CanvasTexture {
  const dir = opts.dir ?? 'h'
  const n = opts.n ?? 9
  const worn = opts.worn ?? 0.5
  return canvasTex(`planks:${color}:${dir}:${n}:${worn}:${opts.key ?? ''}`, 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = color
    ctx.fillRect(0, 0, w, h)
    const step = (dir === 'h' ? h : w) / n
    for (let i = 0; i < n; i++) {
      const k = 0.82 + rnd() * 0.32
      ctx.fillStyle = shade(color, k)
      if (dir === 'h') ctx.fillRect(0, i * step, w, step)
      else ctx.fillRect(i * step, 0, step, h)
      // волокна
      for (let j = 0; j < 26; j++) {
        ctx.strokeStyle = `rgba(${rnd() < 0.5 ? '30,20,10' : '255,240,210'},${0.04 + rnd() * 0.1 * worn})`
        ctx.lineWidth = 0.6 + rnd() * 1.4
        ctx.beginPath()
        if (dir === 'h') {
          const y = i * step + rnd() * step
          ctx.moveTo(0, y)
          ctx.bezierCurveTo(w * 0.3, y + (rnd() - 0.5) * 6, w * 0.7, y + (rnd() - 0.5) * 6, w, y + (rnd() - 0.5) * 4)
        } else {
          const x = i * step + rnd() * step
          ctx.moveTo(x, 0)
          ctx.bezierCurveTo(x + (rnd() - 0.5) * 6, h * 0.3, x + (rnd() - 0.5) * 6, h * 0.7, x + (rnd() - 0.5) * 4, h)
        }
        ctx.stroke()
      }
      // сучок
      if (rnd() < 0.5) {
        const kx = dir === 'h' ? rnd() * w : i * step + step * (0.3 + rnd() * 0.4)
        const ky = dir === 'h' ? i * step + step * (0.3 + rnd() * 0.4) : rnd() * h
        ctx.fillStyle = 'rgba(40,24,10,0.5)'
        ctx.beginPath()
        ctx.ellipse(kx, ky, 5 + rnd() * 5, 3 + rnd() * 3, rnd() * 3, 0, Math.PI * 2)
        ctx.fill()
      }
      // щель
      ctx.fillStyle = 'rgba(14,9,5,0.75)'
      if (dir === 'h') ctx.fillRect(0, i * step, w, 2.5)
      else ctx.fillRect(i * step, 0, 2.5, h)
      ctx.fillStyle = 'rgba(255,240,210,0.12)'
      if (dir === 'h') ctx.fillRect(0, i * step + 2.5, w, 1.5)
      else ctx.fillRect(i * step + 2.5, 0, 1.5, h)
    }
    stains(ctx, w, h, rnd, Math.round(10 * worn), 0.3)
    speckle(ctx, w, h, rnd, 2600, 0.14)
    // низ темнее: сырость
    const g = ctx.createLinearGradient(0, h * 0.7, 0, h)
    g.addColorStop(0, 'rgba(0,0,0,0)')
    g.addColorStop(1, `rgba(16,10,5,${0.3 * worn})`)
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
  })
}

/** Штукатурка с потёками и трещинами. */
export function plaster(color: string, opts: { worn?: number; key?: string } = {}): THREE.CanvasTexture {
  const worn = opts.worn ?? 0.5
  return canvasTex(`plaster:${color}:${worn}:${opts.key ?? ''}`, 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = color
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 16, 0.22 * (0.5 + worn), 0.4)
    speckle(ctx, w, h, rnd, 5000, 0.1)
    // потёки от карниза
    for (let i = 0; i < 14 * worn; i++) {
      const x = rnd() * w
      const g = ctx.createLinearGradient(0, 0, 0, h * (0.3 + rnd() * 0.5))
      g.addColorStop(0, `rgba(30,22,12,${0.1 + rnd() * 0.16})`)
      g.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.fillStyle = g
      ctx.fillRect(x, 0, 3 + rnd() * 14, h)
    }
    // трещины
    ctx.strokeStyle = 'rgba(20,14,8,0.4)'
    ctx.lineWidth = 1
    for (let i = 0; i < 5 * worn; i++) {
      let x = rnd() * w
      let y = rnd() * h
      ctx.beginPath()
      ctx.moveTo(x, y)
      for (let j = 0; j < 9; j++) {
        x += (rnd() - 0.5) * 34
        y += rnd() * 30
        ctx.lineTo(x, y)
      }
      ctx.stroke()
    }
    const g = ctx.createLinearGradient(0, h * 0.78, 0, h)
    g.addColorStop(0, 'rgba(0,0,0,0)')
    g.addColorStop(1, `rgba(24,16,8,${0.34 * (0.4 + worn)})`)
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
  })
}

/** Кровельное железо со швами и ржавчиной. */
export function roofTin(color: string): THREE.CanvasTexture {
  return canvasTex(`tin:${color}`, 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = color
    ctx.fillRect(0, 0, w, h)
    for (let x = 0; x < w; x += 64) {
      ctx.fillStyle = shade(color, 0.85 + rnd() * 0.3)
      ctx.fillRect(x, 0, 64, h)
      ctx.fillStyle = 'rgba(10,8,6,0.5)'
      ctx.fillRect(x, 0, 3, h)
      ctx.fillStyle = 'rgba(255,255,255,0.14)'
      ctx.fillRect(x + 3, 0, 2, h)
    }
    for (let i = 0; i < 22; i++) {
      const x = rnd() * w
      const y = rnd() * h
      const r = 14 + rnd() * 50
      const g = ctx.createRadialGradient(x, y, 0, x, y, r)
      g.addColorStop(0, `rgba(120,58,26,${0.2 + rnd() * 0.3})`)
      g.addColorStop(1, 'rgba(120,58,26,0)')
      ctx.fillStyle = g
      ctx.fillRect(x - r, y - r, r * 2, r * 2)
    }
    speckle(ctx, w, h, rnd, 2400, 0.12)
  })
}

/** Земля: весенняя грязь с колеями. */
export function mud(): THREE.CanvasTexture {
  return canvasTex('mud', 1024, 1024, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#7d6a54'
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 60, 0.22, 0.45)
    for (let i = 0; i < 26; i++) {
      const y = rnd() * h
      ctx.strokeStyle = `rgba(${rnd() < 0.55 ? '26,18,10' : '150,126,96'},${0.16 + rnd() * 0.22})`
      ctx.lineWidth = 3 + rnd() * 9
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.bezierCurveTo(w * 0.3, y + (rnd() - 0.5) * 40, w * 0.6, y + (rnd() - 0.5) * 40, w, y + (rnd() - 0.5) * 26)
      ctx.stroke()
    }
    speckle(ctx, w, h, rnd, 14000, 0.2, 3)
  })
}

/** Обои в полоску с мелким узором. */
export function wallpaper(base: string, stripe: string, motif: string): THREE.CanvasTexture {
  return canvasTex(`wp:${base}:${stripe}:${motif}`, 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = base
    ctx.fillRect(0, 0, w, h)
    for (let x = 0; x < w; x += 64) {
      ctx.fillStyle = stripe
      ctx.fillRect(x + 8, 0, 18, h)
      for (let y = 20; y < h; y += 64) {
        ctx.fillStyle = motif
        ctx.beginPath()
        ctx.ellipse(x + 46, y + ((x / 64) % 2) * 32, 5, 8, 0, 0, Math.PI * 2)
        ctx.fill()
        ctx.beginPath()
        ctx.arc(x + 46, y + 16 + ((x / 64) % 2) * 32, 2.4, 0, Math.PI * 2)
        ctx.fill()
      }
    }
    stains(ctx, w, h, rnd, 14, 0.16, 0.4)
    speckle(ctx, w, h, rnd, 3000, 0.08)
  })
}

/** Ткань: полотно с переплетением. */
export function cloth(color: string, key = ''): THREE.CanvasTexture {
  return canvasTex(`cloth:${color}:${key}`, 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = color
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < w; i += 3) {
      ctx.fillStyle = `rgba(0,0,0,${0.03 + rnd() * 0.05})`
      ctx.fillRect(i, 0, 1, h)
      ctx.fillStyle = `rgba(255,255,255,${0.02 + rnd() * 0.04})`
      ctx.fillRect(0, i, w, 1)
    }
    stains(ctx, w, h, rnd, 6, 0.12, 0.5)
  })
}

/** Английский ситец в цветочек. */
export function chintz(): THREE.CanvasTexture {
  return canvasTex('chintz', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#efe4c8'
    ctx.fillRect(0, 0, w, h)
    const rose = (x: number, y: number, r: number) => {
      ctx.fillStyle = '#4d7a52'
      ctx.beginPath()
      ctx.ellipse(x + r * 1.3, y + r * 0.7, r * 0.9, r * 0.42, 0.5, 0, Math.PI * 2)
      ctx.ellipse(x - r * 1.2, y + r * 0.9, r * 0.8, r * 0.38, -0.6, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = '#c8321f'
      ctx.beginPath()
      ctx.arc(x, y, r, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = '#e2705a'
      ctx.beginPath()
      ctx.arc(x - r * 0.2, y - r * 0.15, r * 0.45, 0, Math.PI * 2)
      ctx.fill()
    }
    for (let y = 0; y < h; y += 64) {
      for (let x = 0; x < w; x += 64) {
        rose(x + 18, y + 18, 8)
        rose(x + 50, y + 48, 5.5)
        ctx.fillStyle = '#7d9bb0'
        ctx.fillRect(x + 46, y + 12, 3, 3)
        ctx.fillRect(x + 12, y + 50, 3, 3)
      }
    }
    for (let i = 0; i < w; i += 3) {
      ctx.fillStyle = `rgba(0,0,0,${0.02 + rnd() * 0.03})`
      ctx.fillRect(i, 0, 1, h)
    }
  })
}

export interface SignLine {
  text: string
  size: number
  color?: string
  weight?: number
  /** Разрядка в долях кегля. */
  ls?: number
  serif?: boolean
  italic?: boolean
}

/**
 * Вывеска или плакат: строки текста на крашеной доске.
 * w, h — пропорции (в условных единицах, 1 = 100 пикселей холста).
 */
export function signTex(
  key: string,
  w: number,
  h: number,
  lines: SignLine[],
  opts: { bg: string; fg?: string; border?: string; worn?: number; rust?: boolean; pad?: number } = { bg: '#1c1915' },
): THREE.CanvasTexture {
  const scale = 128
  return canvasTex(`sign:${key}`, Math.round(w * scale), Math.round(h * scale), (ctx, cw, ch, rnd) => {
    ctx.fillStyle = opts.bg
    ctx.fillRect(0, 0, cw, ch)
    if (opts.border) {
      ctx.strokeStyle = opts.border
      ctx.lineWidth = Math.max(3, ch * 0.03)
      const p = Math.max(6, ch * 0.07)
      ctx.strokeRect(p, p, cw - p * 2, ch - p * 2)
    }
    const total = lines.reduce((s, l) => s + l.size * 1.22, 0)
    let y = (ch - total * scale) / 2
    for (const l of lines) {
      const px = l.size * scale
      const fam = l.serif ? "'Old Standard TT', Georgia, serif" : "'Oswald Variable', 'Oswald', 'Arial Narrow', sans-serif"
      ctx.font = `${l.italic ? 'italic ' : ''}${l.weight ?? 700} ${px}px ${fam}`
      ctx.fillStyle = l.color ?? opts.fg ?? '#efe6d0'
      ctx.textBaseline = 'middle'
      const ls = (l.ls ?? 0.08) * px
      // разрядка вручную: по буквам
      const chars = [...l.text]
      const widths = chars.map((c) => ctx.measureText(c).width)
      const tw = widths.reduce((a, b) => a + b, 0) + ls * (chars.length - 1)
      const k = Math.min(1, (cw * (1 - (opts.pad ?? 0.1))) / tw)
      let x = (cw - tw * k) / 2
      ctx.save()
      ctx.translate(0, y + px * 0.61)
      for (let i = 0; i < chars.length; i++) {
        ctx.save()
        ctx.translate(x, 0)
        ctx.scale(k, 1)
        ctx.fillText(chars[i], 0, 0)
        ctx.restore()
        x += (widths[i] + ls) * k
      }
      ctx.restore()
      y += px * 1.22
    }
    const worn = opts.worn ?? 0.4
    stains(ctx, cw, ch, rnd, Math.round(12 * worn), 0.3, opts.rust ? 0.1 : 0.4)
    if (opts.rust) {
      for (let i = 0; i < 26; i++) {
        const x = rnd() * cw
        const yy = rnd() * ch
        const r = 8 + rnd() * 40
        const g = ctx.createRadialGradient(x, yy, 0, x, yy, r)
        g.addColorStop(0, `rgba(${rnd() < 0.5 ? '70,30,12' : '180,96,48'},${0.25 + rnd() * 0.35})`)
        g.addColorStop(1, 'rgba(0,0,0,0)')
        ctx.fillStyle = g
        ctx.fillRect(x - r, yy - r, r * 2, r * 2)
      }
    }
    speckle(ctx, cw, ch, rnd, Math.round(cw * ch * 0.006 * (0.4 + worn)), 0.16)
  })
}

/** Мягкое пятно света/облако/дым с прозрачными краями. */
export function softDisc(color: string, key = ''): THREE.CanvasTexture {
  return canvasTex(`disc:${color}:${key}`, 128, 128, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2)
    const c = new THREE.Color(color)
    const rgb = `${Math.round(c.r * 255)},${Math.round(c.g * 255)},${Math.round(c.b * 255)}`
    g.addColorStop(0, `rgba(${rgb},1)`)
    g.addColorStop(0.5, `rgba(${rgb},0.45)`)
    g.addColorStop(1, `rgba(${rgb},0)`)
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
  })
}
