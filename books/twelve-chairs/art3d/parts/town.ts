// Общие детали провинциального города (Старгород, гл. V и дальше): каменные и деревянные дома, вывески,
// эмалированные таблички улиц, телеграфные столбы с мокрыми объявлениями, мостовая, весенняя капель,
// телега. И служебное: дымка по расстоянию, тени вслед за камерой, вид камеры вслед за говорящим.
//
// Единицы — метры; фасады — в плоскости z (зритель смотрит из +Z в −Z); у «стоящих» тел y — низ.

import * as THREE from 'three'
import type { View3D } from '../../../../src/stage3d/diorama'
import type { Doll } from '../../../../src/stage3d/doll'
import { dollMaterial } from '../../../../src/stage3d/doll'
import { roof, wall, windowUnit, type Kit, type V3 } from '../../../../src/stage3d/kit'
import { polygonize, type Clay, type P3 } from '../../../../src/stage3d/sculpt'
import { canvasTex, planks, plaster, roofTin, shade, softDisc, speckle, stains } from '../../../../src/stage3d/textures'
import { rod } from './shapes'

const D2R = Math.PI / 180
export const SERIF = "'Old Standard TT', Georgia, serif"
export const SANS = "'Oswald Variable', 'Oswald', 'Arial Narrow', sans-serif"

export const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t
export const smooth = (a: number, b: number, x: number) => {
  const t = clamp((x - a) / (b - a), 0, 1)
  return t * t * (3 - 2 * t)
}
/** Угол поворота куклы, чтобы смотреть из (fx, fz) на (tx, tz). */
export const turnTo = (fx: number, fz: number, tx: number, tz: number) => Math.atan2(tx - fx, tz - fz) / D2R

/** Номер очередной затеи: асинхронная цепочка движений жива, пока её номер — последний. */
export class Cue {
  n = 0
  next(): number {
    return ++this.n
  }
  live(id: number): boolean {
    return id === this.n
  }
}

// ───────────── фактуры ─────────────

/** Булыжная мостовая: окатанные камни в песке, мокрые после оттепели. Повтор — около 2 м. */
export function cobbleTex(): THREE.CanvasTexture {
  return canvasTex('town-cobble', 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#6f675b'
    ctx.fillRect(0, 0, w, h)
    const rows = 18
    const rh = h / rows
    for (let r = 0; r < rows; r++) {
      let x = -rnd() * 20
      while (x < w + 20) {
        const cw = 20 + rnd() * 16
        const k = 0.7 + rnd() * 0.5
        const cx = x + cw / 2
        const cy = r * rh + rh / 2 + (rnd() - 0.5) * 3
        const g = ctx.createRadialGradient(cx - cw * 0.15, cy - rh * 0.2, 1, cx, cy, cw * 0.62)
        g.addColorStop(0, shade('#a49a8a', k * 1.12))
        g.addColorStop(0.6, shade('#8a8072', k))
        g.addColorStop(1, shade('#4a443c', k))
        ctx.fillStyle = g
        ctx.beginPath()
        ctx.ellipse(cx, cy, cw / 2 - 1.5, rh / 2 - 1.2, (rnd() - 0.5) * 0.3, 0, Math.PI * 2)
        ctx.fill()
        // мокрый блик
        if (rnd() < 0.5) {
          ctx.fillStyle = `rgba(255,250,236,${0.08 + rnd() * 0.14})`
          ctx.beginPath()
          ctx.ellipse(cx - cw * 0.12, cy - rh * 0.16, cw * 0.18, rh * 0.12, 0, 0, Math.PI * 2)
          ctx.fill()
        }
        x += cw + 1 + rnd() * 2
      }
    }
    stains(ctx, w, h, rnd, 18, 0.22, 0.25)
    speckle(ctx, w, h, rnd, 6000, 0.12)
  })
}

/** Тротуарные плиты известняка с выбоинами. Повтор — 2 м (плита 0,5 м). */
export function slabTex(): THREE.CanvasTexture {
  return canvasTex('town-slab', 256, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#8f877a'
    ctx.fillRect(0, 0, w, h)
    const n = 4
    const s = w / n
    for (let i = 0; i < n; i++)
      for (let j = 0; j < n; j++) {
        ctx.fillStyle = shade('#a39b8c', 0.82 + rnd() * 0.28)
        ctx.fillRect(i * s + 1.5, j * s + 1.5, s - 3, s - 3)
      }
    stains(ctx, w, h, rnd, 10, 0.25, 0.3)
    speckle(ctx, w, h, rnd, 2500, 0.16)
  })
}

/** Кирпичная кладка. Повтор — 1 м по ширине, 1,2 м по высоте. */
export function brickTex(key = 'town-brick', base = '#8a4630'): THREE.CanvasTexture {
  return canvasTex(key, 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#8d8270'
    ctx.fillRect(0, 0, w, h)
    const rows = 16
    const bh = h / rows
    const bw = w / 4
    for (let r = 0; r < rows; r++) {
      const off = r % 2 ? bw / 2 : 0
      for (let x = -off; x < w; x += bw) {
        ctx.fillStyle = shade(base, 0.7 + rnd() * 0.45)
        ctx.fillRect(x + 3, r * bh + 3, bw - 5, bh - 5)
      }
    }
    stains(ctx, w, h, rnd, 16, 0.3, 0.3)
    speckle(ctx, w, h, rnd, 5000, 0.14)
  })
}

/** Руст цокольного этажа: широкие гладкие камни с глубокими швами (штукатурка). Повтор 2×1,2 м. */
export function rustTex(key: string, base: string): THREE.CanvasTexture {
  return canvasTex(`town-rust:${key}`, 512, 256, (ctx, w, h, rnd) => {
    ctx.fillStyle = shade(base, 0.62)
    ctx.fillRect(0, 0, w, h)
    const rows = 4
    const rh = h / rows
    for (let r = 0; r < rows; r++) {
      const off = r % 2 ? w / 4 : 0
      for (let x = -off; x < w; x += w / 2) {
        const g = ctx.createLinearGradient(0, r * rh, 0, (r + 1) * rh)
        const k = 0.92 + rnd() * 0.14
        g.addColorStop(0, shade(base, 1.08 * k))
        g.addColorStop(0.75, shade(base, 0.98 * k))
        g.addColorStop(1, shade(base, 0.8 * k))
        ctx.fillStyle = g
        ctx.fillRect(x + 4, r * rh + 4, w / 2 - 8, rh - 8)
      }
    }
    stains(ctx, w, h, rnd, 14, 0.28, 0.3)
    speckle(ctx, w, h, rnd, 3000, 0.12)
    // сырость снизу
    const g = ctx.createLinearGradient(0, h * 0.55, 0, h)
    g.addColorStop(0, 'rgba(0,0,0,0)')
    g.addColorStop(1, 'rgba(30,22,14,0.32)')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
  })
}

/** Просёлок в оттепель: подсохшая середина, колеи с водой, конские следы. Повтор — по длине 5–6 м. */
export function roadTex(): THREE.CanvasTexture {
  return canvasTex('town-road', 256, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#76654e'
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 26, 0.24, 0.35)
    // две колеи — темнее, в них стоит вода
    for (const cx of [w * 0.28, w * 0.72]) {
      const g = ctx.createLinearGradient(cx - 22, 0, cx + 22, 0)
      g.addColorStop(0, 'rgba(60,48,34,0)')
      g.addColorStop(0.5, 'rgba(60,48,34,0.55)')
      g.addColorStop(1, 'rgba(60,48,34,0)')
      ctx.fillStyle = g
      ctx.fillRect(cx - 22, 0, 44, h)
      for (let y = 0; y < h; y += 30 + rnd() * 50) {
        ctx.fillStyle = `rgba(214,214,206,${0.25 + rnd() * 0.35})`
        ctx.beginPath()
        ctx.ellipse(cx + (rnd() - 0.5) * 8, y, 6 + rnd() * 6, 12 + rnd() * 24, 0, 0, Math.PI * 2)
        ctx.fill()
      }
    }
    // следы копыт и сапог посередине
    for (let i = 0; i < 90; i++) {
      ctx.fillStyle = `rgba(52,40,28,${0.18 + rnd() * 0.2})`
      ctx.beginPath()
      ctx.ellipse(w * 0.5 + (rnd() - 0.5) * 60, rnd() * h, 3 + rnd() * 3, 4 + rnd() * 3, rnd() * 3, 0, Math.PI * 2)
      ctx.fill()
    }
    // обочины с прошлогодней травой
    for (let i = 0; i < 700; i++) {
      const x = rnd() < 0.5 ? rnd() * 22 : w - rnd() * 22
      ctx.strokeStyle = `rgba(${150 + rnd() * 40},${130 + rnd() * 30},${80 + rnd() * 20},0.5)`
      ctx.beginPath()
      ctx.moveTo(x, rnd() * h)
      ctx.lineTo(x + (rnd() - 0.5) * 6, rnd() * h)
      ctx.stroke()
    }
    speckle(ctx, w, h, rnd, 5000, 0.14, 2)
  })
}

/** Поле в проталинах: бурая земля, полосы ноздреватого снега вдоль борозд. Повтор — около 12 м. */
export function fieldTex(): THREE.CanvasTexture {
  return canvasTex('town-field', 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#8a7a62'
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 30, 0.22, 0.45)
    // борозды
    for (let y = 0; y < h; y += 9) {
      ctx.strokeStyle = `rgba(${rnd() < 0.5 ? '40,30,20' : '140,120,96'},${0.15 + rnd() * 0.15})`
      ctx.lineWidth = 3 + rnd() * 3
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.bezierCurveTo(w * 0.3, y + (rnd() - 0.5) * 8, w * 0.6, y + (rnd() - 0.5) * 8, w, y + (rnd() - 0.5) * 6)
      ctx.stroke()
    }
    // проталины снега
    for (let i = 0; i < 64; i++) {
      const x = rnd() * w
      const y = rnd() * h
      const rw = 20 + rnd() * 90
      const rh = 4 + rnd() * 12
      const g = ctx.createRadialGradient(x, y, 1, x, y, rw)
      g.addColorStop(0, 'rgba(236,234,226,0.92)')
      g.addColorStop(0.6, 'rgba(226,224,214,0.7)')
      g.addColorStop(1, 'rgba(226,224,214,0)')
      ctx.fillStyle = g
      ctx.beginPath()
      ctx.ellipse(x, y, rw, rh, (rnd() - 0.5) * 0.2, 0, Math.PI * 2)
      ctx.fill()
    }
    speckle(ctx, w, h, rnd, 4000, 0.16, 2)
  })
}

/** Затоптанная земля торговой площади: солома, сено, навоз, ореховая скорлупа. */
export function marketTex(): THREE.CanvasTexture {
  return canvasTex('town-market', 512, 512, (ctx, w, h, rnd) => {
    ctx.fillStyle = '#8b7b63'
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 40, 0.22, 0.45)
    for (let i = 0; i < 1200; i++) {
      const x = rnd() * w
      const y = rnd() * h
      const a = rnd() * Math.PI
      const l = 5 + rnd() * 18
      ctx.strokeStyle = `rgba(${Math.round(196 + rnd() * 40)},${Math.round(170 + rnd() * 40)},${Math.round(96 + rnd() * 30)},${0.2 + rnd() * 0.35})`
      ctx.lineWidth = 0.8 + rnd() * 1.2
      ctx.beginPath()
      ctx.moveTo(x, y)
      ctx.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l)
      ctx.stroke()
    }
    for (let i = 0; i < 80; i++) {
      ctx.fillStyle = `rgba(${50 + rnd() * 30},${38 + rnd() * 20},${22 + rnd() * 12},0.6)`
      ctx.beginPath()
      ctx.ellipse(rnd() * w, rnd() * h, 2 + rnd() * 4, 1.5 + rnd() * 3, rnd() * 3, 0, Math.PI * 2)
      ctx.fill()
    }
    speckle(ctx, w, h, rnd, 5000, 0.16, 2)
  })
}

/** Тёс вагонкой (деревянный дом). */
export function clapTex(color: string, key: string): THREE.CanvasTexture {
  return planks(color, { dir: 'h', n: 16, worn: 0.8, key })
}

// ───────────── надписи ─────────────

/** Подогнать строку по ширине и вывести. */
export function fitText(ctx: CanvasRenderingContext2D, text: string, cx: number, cy: number, px: number, maxW: number, o: { font?: string; weight?: number; color?: string; italic?: boolean; ls?: number } = {}): void {
  ctx.font = `${o.italic ? 'italic ' : ''}${o.weight ?? 700} ${px}px ${o.font ?? SANS}`
  ctx.fillStyle = o.color ?? '#efe6d0'
  ctx.textBaseline = 'middle'
  ctx.textAlign = 'left'
  const ls = (o.ls ?? 0) * px
  const chars = [...text]
  const widths = chars.map((c) => ctx.measureText(c).width)
  const tw = widths.reduce((a, b) => a + b, 0) + ls * (chars.length - 1)
  const k = Math.min(1, maxW / tw)
  let x = cx - (tw * k) / 2
  for (let i = 0; i < chars.length; i++) {
    ctx.save()
    ctx.translate(x, cy)
    ctx.scale(k, 1)
    ctx.fillText(chars[i], 0, 0)
    ctx.restore()
    x += (widths[i] + ls) * k
  }
}

/**
 * Эмалированная табличка улицы: тёмно-синее поле, белая кайма, белые буквы; ниже — мелко прежнее имя.
 * w×h — в метрах (1 м = 256 пикселей).
 */
export function plateTex(key: string, name: string, w: number, h: number, sub?: string): THREE.CanvasTexture {
  return canvasTex(`town-plate:${key}`, Math.round(w * 256), Math.round(h * 256), (ctx, cw, ch, rnd) => {
    ctx.fillStyle = '#1f3048'
    ctx.fillRect(0, 0, cw, ch)
    ctx.strokeStyle = '#efe9dc'
    ctx.lineWidth = Math.max(3, ch * 0.05)
    const p = ch * 0.09
    ctx.strokeRect(p, p, cw - p * 2, ch - p * 2)
    if (sub) {
      fitText(ctx, name, cw / 2, ch * 0.4, ch * 0.36, cw * 0.86, { color: '#f3eee2', weight: 600, ls: 0.06 })
      fitText(ctx, sub, cw / 2, ch * 0.75, ch * 0.17, cw * 0.8, { color: '#d9d3c4', weight: 500, ls: 0.04 })
    } else fitText(ctx, name, cw / 2, ch * 0.52, ch * 0.44, cw * 0.86, { color: '#f3eee2', weight: 600, ls: 0.08 })
    // сколы эмали
    for (let i = 0; i < 9; i++) {
      ctx.fillStyle = `rgba(20,16,12,${0.5 + rnd() * 0.4})`
      const x = rnd() < 0.5 ? rnd() * cw * 0.12 : cw - rnd() * cw * 0.12
      ctx.beginPath()
      ctx.ellipse(x, rnd() * ch, 2 + rnd() * 5, 2 + rnd() * 4, rnd() * 3, 0, Math.PI * 2)
      ctx.fill()
    }
    stains(ctx, cw, ch, rnd, 4, 0.2, 0.3)
  })
}

/** Табличка улицы на стене или на углу: чуть выпуклая жесть на четырёх гвоздях. */
export function plate(k: Kit, tex: THREE.Texture, w: number, h: number, x: number, y: number, z: number, o: { ry?: number; parent?: THREE.Object3D } = {}): THREE.Group {
  const g = k.group(x, y, z, { parent: o.parent, ry: o.ry })
  k.box(w + 0.02, h + 0.02, 0.012, k.mat('#141a24', { rough: 0.5, metal: 0.3 }), 0, -h / 2 - 0.01, 0.006, { parent: g, cast: false })
  k.plane(w, h, k.mat('#ffffff', { map: tex, rough: 0.35, metal: 0.1 }), 0, 0, 0.0135, { parent: g })
  return g
}

/** Доска вывески с текстом в деревянной раме. */
export function board(k: Kit, tex: THREE.Texture, w: number, h: number, x: number, y: number, z: number, o: { rz?: number; rx?: number; ry?: number; parent?: THREE.Object3D; frame?: string; rough?: number } = {}): THREE.Group {
  const g = k.group(x, y, z, { parent: o.parent, rz: o.rz, rx: o.rx, ry: o.ry })
  k.box(w + 0.1, h + 0.1, 0.06, k.mat(o.frame ?? '#3a2f26', { rough: 0.85 }), 0, -h / 2 - 0.05, -0.035, { parent: g })
  k.plane(w, h, k.mat('#ffffff', { map: tex, rough: o.rough ?? 0.8 }), 0, 0, 0.0005 + 0.006, { parent: g, receive: true })
  return g
}

/**
 * Мокрое объявление на столбе: «На сырых телеграфных столбах ежились мокрые объявления с расплывшимися
 * буквами» (гл. IX). Лист со строками, буквы поплыли, бумага в потёках.
 */
export function noticeTex(key: string, lines: string[], o: { paper?: string; ink?: string } = {}): THREE.CanvasTexture {
  return canvasTex(`town-notice:${key}`, 200, 280, (ctx, w, h, rnd) => {
    ctx.fillStyle = o.paper ?? '#e7e1cf'
    ctx.fillRect(0, 0, w, h)
    stains(ctx, w, h, rnd, 6, 0.22, 0.2)
    // потёки сырости
    for (let i = 0; i < 7; i++) {
      const x = rnd() * w
      const g = ctx.createLinearGradient(0, 0, 0, h)
      g.addColorStop(0, 'rgba(90,80,60,0)')
      g.addColorStop(0.5, `rgba(90,80,60,${0.1 + rnd() * 0.12})`)
      g.addColorStop(1, 'rgba(90,80,60,0)')
      ctx.fillStyle = g
      ctx.fillRect(x, rnd() * h * 0.3, 4 + rnd() * 10, h)
    }
    const n = lines.length
    ctx.filter = 'blur(1.1px)'
    lines.forEach((l, i) => {
      const y = h * (0.2 + (0.62 * i) / Math.max(1, n - 1))
      fitText(ctx, l, w / 2 + (rnd() - 0.5) * 4, y, i === 0 ? 30 : 21, w * 0.86, { font: SERIF, weight: i === 0 ? 700 : 500, color: o.ink ?? '#2a2430' })
    })
    ctx.filter = 'none'
    // расплывшиеся буквы — тёмные капли под строками
    for (let i = 0; i < 12; i++) {
      ctx.fillStyle = `rgba(42,36,48,${0.08 + rnd() * 0.12})`
      ctx.fillRect(rnd() * w, h * 0.2 + rnd() * h * 0.7, 2 + rnd() * 3, 6 + rnd() * 20)
    }
    // загнутый угол
    ctx.fillStyle = 'rgba(0,0,0,0.12)'
    ctx.beginPath()
    ctx.moveTo(w, h)
    ctx.lineTo(w - 26, h)
    ctx.lineTo(w, h - 30)
    ctx.closePath()
    ctx.fill()
  })
}

/** Лист бумаги, обёрнутый вокруг столба радиуса r: середина листа — к зрителю (или под углом ry). */
export function wrapSheet(k: Kit, m: THREE.Material, r: number, w: number, h: number, x: number, y: number, z: number, o: { rz?: number; ry?: number; parent?: THREE.Object3D } = {}): THREE.Mesh {
  const len = w / r
  const geo = new THREE.CylinderGeometry(r, r, h, 14, 1, true, -len / 2 + (o.ry ?? 0) * D2R, len)
  const mesh = new THREE.Mesh(geo, m)
  mesh.position.set(x, y, z)
  mesh.rotation.z = (o.rz ?? 0) * D2R
  mesh.receiveShadow = true
  ;(o.parent ?? k.root).add(mesh)
  return mesh
}

// ───────────── столбы, провода ─────────────

/** Телеграфный столб: траверсы, изоляторы; tops — точки подвеса проводов (вдоль оси X). */
export function telePole(k: Kit, x: number, z: number, h: number, o: { along?: 'x' | 'z' } = {}): { g: THREE.Group; tops: V3[] } {
  const m = k.mat('#3b3129', { rough: 1 })
  const g = k.group(x, 0, z)
  k.cyl(0.095, 0.13, h, m, 0, 0, 0, { parent: g })
  k.cyl(0.1, 0.12, 1.5, m, 0, 0, -0.22, { parent: g })
  k.box(0.08, 0.1, 0.08, k.mat('#2a2622', { rough: 0.6, metal: 0.5 }), 0, 0.5, -0.12, { parent: g })
  const alongX = (o.along ?? 'x') === 'x'
  // траверсы — поперёк линии
  if (alongX) {
    k.box(0.1, 0.1, 1.5, m, 0, h - 0.7, 0, { parent: g })
    k.box(0.1, 0.1, 1.1, m, 0, h - 1.2, 0, { parent: g })
  } else {
    k.box(1.5, 0.1, 0.1, m, 0, h - 0.7, 0, { parent: g })
    k.box(1.1, 0.1, 0.1, m, 0, h - 1.2, 0, { parent: g })
  }
  const tops: V3[] = []
  const iso = k.mat('#d8d2c2', { rough: 0.4 })
  for (const d of [-0.65, -0.3, 0.3, 0.65]) {
    const ly = Math.abs(d) > 0.5 ? h - 0.6 : h - 1.1
    if (alongX) {
      k.cyl(0.035, 0.045, 0.14, iso, 0, ly, d, { parent: g, cast: false })
      tops.push([x, ly + 0.13, z + d])
    } else {
      k.cyl(0.035, 0.045, 0.14, iso, d, ly, 0, { parent: g, cast: false })
      tops.push([x + d, ly + 0.13, z])
    }
  }
  k.bake(g)
  return { g, tops }
}

/** Провод, провисающий между двумя точками. */
export function sagWire(k: Kit, a: V3, b: V3, sag = 0.5, color = 0x241d18): THREE.Line {
  const pts: THREE.Vector3[] = []
  for (let i = 0; i <= 16; i++) {
    const t = i / 16
    pts.push(new THREE.Vector3(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - Math.sin(t * Math.PI) * sag, a[2] + (b[2] - a[2]) * t))
  }
  const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color }))
  k.root.add(line)
  return line
}

// ───────────── дома ─────────────

export interface StoneHouseOpt {
  /** Левый край фасада, ширина, плоскость фасада. */
  x0: number
  w: number
  z?: number
  floors: number
  /** Высота этажа и цоколя. */
  fh?: number
  plinth?: number
  color: string
  trim?: string
  roof?: string
  /** Левые края окон (от x0), одинаковые на всех этажах (если не задано wins2 для верхних). */
  wins: number[]
  wins2?: number[]
  winW?: number
  winH?: number
  /** Дверь на первом этаже: левый край (от x0), ширина, высота. */
  door?: { x: number; w: number; h: number; color?: string }
  depth?: number
  key: string
  /** Кирпич вместо штукатурки. */
  brick?: boolean
  /** Руст по первому этажу. */
  rust?: boolean
  /** Когда окна светятся. */
  lit?: string[]
  /** Сандрики над окнами второго этажа. */
  sandrik?: boolean
  /** Скат крыши (подъём), м. */
  rise?: number
  /** Какой бок у дома открыт взгляду (торец — штукатурка и окна): -1 — левый, 1 — правый. */
  open?: -1 | 1 | 0
  parent?: THREE.Object3D
}

/** Каменный дом: штукатурка (или кирпич), карниз, межэтажный пояс, окна с наличниками, железная крыша. */
export function stoneHouse(k: Kit, o: StoneHouseOpt): THREE.Group {
  const z = o.z ?? 0
  const fh = o.fh ?? 3.3
  const P = o.plinth ?? 0.6
  const H = P + fh * o.floors
  const D = o.depth ?? 9
  const winW = o.winW ?? 1.05
  const winH = o.winH ?? 1.75
  const g = k.group(o.x0, 0, z, { parent: o.parent })
  const skin = o.brick ? k.tex(brickTex(), [1.0, 1.2], { rough: 0.95 }) : k.tex(plaster(o.color, { worn: 0.7, key: o.key }), [4, 4], { rough: 0.95 })
  const holes: [number, number, number, number][] = []
  for (let f = 0; f < o.floors; f++) {
    const list = f > 0 && o.wins2 ? o.wins2 : o.wins
    for (const wx of list) {
      if (f === 0 && o.door && wx + winW > o.door.x - 0.05 && wx < o.door.x + o.door.w + 0.05) continue
      holes.push([wx, P + f * fh + 0.85, winW, winH])
    }
  }
  if (o.door) holes.push([o.door.x, P > 0.3 ? P - 0.3 : 0.05, o.door.w, o.door.h])
  wall(k, o.w, H, skin, 0, 0, 0, holes, { parent: g, thick: 0.45 })
  const side = o.brick ? k.texN(brickTex(), D / 1.0, H / 1.2, { rough: 0.95 }) : k.texN(plaster(o.color, { worn: 0.8, key: o.key + '-s' }), D / 4, H / 4, { rough: 1 })
  // боковые стены — за фасадной (их торцы не выходят в плоскость фасада)
  k.box(0.45, H, D - 0.46, side, 0.225, 0, -0.46 - (D - 0.46) / 2, { parent: g })
  k.box(0.45, H, D - 0.46, side, o.w - 0.225, 0, -0.46 - (D - 0.46) / 2, { parent: g })
  k.box(o.w - 0.92, H, 0.4, side, o.w / 2, 0, -D + 0.2, { parent: g })
  // темнота за окнами
  k.box(o.w - 0.9, H - 0.2, 0.05, k.mat('#1f1a16', { rough: 1 }), o.w / 2, 0.1, -1.3, { parent: g })
  const trim = k.mat(o.trim ?? '#e6dcc6', { rough: 0.9 })
  // цоколь, пояс, карниз
  const plinthM = k.mat('#7a7062', { rough: 1 })
  if (P > 0.05) k.box(o.w + 0.06, P, 0.06, plinthM, o.w / 2, 0, 0.03, { parent: g })
  for (let f = 1; f < o.floors; f++) k.box(o.w + 0.06, 0.16, 0.12, trim, o.w / 2, P + f * fh - 0.08, 0.06, { parent: g })
  k.box(o.w + 0.5, 0.22, 0.55, trim, o.w / 2, H - 0.22, 0.12, { parent: g })
  k.box(o.w + 0.34, 0.14, 0.32, trim, o.w / 2, H - 0.36, 0.08, { parent: g })
  for (const px of [0.18, o.w - 0.18]) k.box(0.36, H - P, 0.08, trim, px, P, 0.04, { parent: g })
  if (o.rust && !o.brick) {
    const rust = k.texN(rustTex(o.key, o.color), o.w / 2, fh / 1.2, { rough: 0.95 })
    // руст — накладкой поверх штукатурки первого этажа, в обход проёмов
    const strip = (x0: number, x1: number) => {
      if (x1 - x0 < 0.05) return
      k.box(x1 - x0, fh - 0.12, 0.03, rust, (x0 + x1) / 2, P, 0.015, { parent: g })
    }
    const cuts = holes
      .filter((hh) => hh[1] < P + fh)
      .map((hh) => ({ a: hh[0] - 0.12, b: hh[0] + hh[2] + 0.12, y0: hh[1], y1: hh[1] + hh[3] }))
      .sort((p, q) => p.a - q.a)
    let cx = 0.36
    for (const c of cuts) {
      strip(cx, c.a)
      // под проёмом и над ним
      const ww = c.b - c.a
      if (c.y0 > P + 0.1) k.box(ww, c.y0 - P - 0.1, 0.03, rust, (c.a + c.b) / 2, P, 0.015, { parent: g })
      const top = c.y1 + 0.12
      if (top < P + fh - 0.2) k.box(ww, P + fh - 0.12 - top, 0.03, rust, (c.a + c.b) / 2, top, 0.015, { parent: g })
      cx = c.b
    }
    strip(cx, o.w - 0.36)
  }
  // окна: рамы с переплётом, наличники, подоконные отливы
  const frame = k.mat('#e9e2d0', { rough: 0.8 })
  const glass = k.mat('#2a343a', { rough: 0.2, metal: 0.35, transparent: true, opacity: 0.6 })
  for (const hh of holes) {
    if (o.door && hh[0] === o.door.x) continue
    const [wx, wy, ww, wh] = hh
    windowUnit(k, ww, wh, wx, wy, -0.12, { parent: g, frame, glass, cols: 2, rows: 3 })
    k.box(ww + 0.24, 0.1, 0.12, trim, wx + ww / 2, wy + wh, 0.06, { parent: g })
    k.box(ww + 0.2, 0.06, 0.16, trim, wx + ww / 2, wy - 0.08, 0.08, { parent: g })
    if (o.sandrik && wy > P + fh * 0.5) {
      k.extrude(
        [
          [-0.08, 0],
          [ww + 0.08, 0],
          [ww / 2, 0.32],
        ],
        0.1,
        trim,
        wx + 0.0,
        wy + wh + 0.12,
        0.11,
        { parent: g },
      )
    }
    if (o.lit) k.litPane(ww - 0.06, wh - 0.06, wx + ww / 2, wy + wh / 2, -0.2, o.lit, { parent: g })
  }
  if (o.door) {
    const dm = k.mat(o.door.color ?? '#4a3426', { rough: 0.8 })
    const d0 = P > 0.3 ? P - 0.3 : 0.05
    k.box(o.door.w / 2 - 0.02, o.door.h, 0.07, dm, o.door.x + o.door.w / 4, d0, -0.14, { parent: g })
    k.box(o.door.w / 2 - 0.02, o.door.h, 0.07, dm, o.door.x + (o.door.w * 3) / 4, d0, -0.14, { parent: g })
    k.box(o.door.w + 0.2, 0.12, 0.12, trim, o.door.x + o.door.w / 2, d0 + o.door.h, 0.06, { parent: g })
    if (d0 > 0.1) {
      const st = k.mat('#9b9384', { rough: 1 })
      for (let i = 0; i < 2; i++) k.box(o.door.w + 0.6 - i * 0.2, d0 / 2, 0.36 + (1 - i) * 0.3, st, o.door.x + o.door.w / 2, (i * d0) / 2, 0.18 + (1 - i) * 0.15, { parent: g })
    }
  }
  // крыша
  const tin = k.texN(roofTin(o.roof ?? '#4b4d48'), Math.max(2, o.w / 3), 2, { rough: 0.7, metal: 0.25 })
  roof(k, o.w, D, o.rise ?? 1.9, tin, 0, H - 0.05, 0, { parent: g, over: 0.5 })
  const gable = k.mat('#5e5448', { rough: 1 })
  for (const gx of [0.2, o.w - 0.05])
    k.extrude(
      [
        [0, 0],
        [D, 0],
        [D / 2, o.rise ?? 1.9],
      ],
      0.15,
      gable,
      gx,
      H - 0.05,
      0,
      { parent: g, ry: 90 },
    )
  // трубы
  const chim = k.mat('#7a4a36', { rough: 1 })
  for (const cx of [o.w * 0.28, o.w * 0.74]) k.box(0.5, 1.5, 0.5, chim, cx, H + 0.6, -D * 0.4, { parent: g })
  k.bake(g)
  return g
}

export interface WoodHouseOpt {
  x0: number
  w: number
  z?: number
  /** Сруб брёвнами или обшивка тёсом. */
  clap?: boolean
  color?: string
  wins: number[]
  plinth?: number
  h?: number
  depth?: number
  key: string
  /** Наличники и ставни. */
  casing?: string
  shutter?: string
  roof?: string
  /** Мезонин посередине. */
  mezz?: boolean
  lit?: string[]
  parent?: THREE.Object3D
}

/** Бревенчатый концевой «замок» на углу сруба. */
function logEnds(k: Kit, parent: THREE.Object3D, x: number, y0: number, n: number, m: THREE.Material): void {
  for (let i = 0; i < n; i++) k.cyl(0.13, 0.13, 0.3, m, x, y0 + 0.16 + i * 0.32, 0.12, { parent, rx: -90, seg: 9 })
}

/** Деревянный дом окраины: сруб или тёс на каменном цоколе, окна с резными наличниками и ставнями. */
export function woodHouse(k: Kit, o: WoodHouseOpt): THREE.Group {
  const z = o.z ?? 0
  const P = o.plinth ?? 0.45
  const H = o.h ?? 2.8
  const D = o.depth ?? 7
  const g = k.group(o.x0, 0, z, { parent: o.parent })
  const color = o.color ?? '#6f5338'
  const skinTex = o.clap ? clapTex(color, o.key) : planks(color, { dir: 'h', n: 9, worn: 0.95, key: o.key + '-logs' })
  const skin = k.tex(skinTex, o.clap ? [2.2, 2.2] : [2.9, 2.9], { rough: 1 })
  const holes: [number, number, number, number][] = o.wins.map((x) => [x, 0.75, 0.9, 1.25])
  wall(k, o.w, H, skin, 0, P, 0, holes, { parent: g, thick: 0.3 })
  k.box(o.w + 0.1, P, 0.4, k.mat('#7d7262', { rough: 1 }), o.w / 2, 0, -0.14, { parent: g })
  const sideM = k.texN(skinTex, D / 2.9, 1, { rough: 1 })
  k.box(0.3, H + P, D - 0.31, sideM, 0.15, 0, -0.31 - (D - 0.31) / 2, { parent: g })
  k.box(0.3, H + P, D - 0.31, sideM, o.w - 0.15, 0, -0.31 - (D - 0.31) / 2, { parent: g })
  k.box(o.w - 0.6, H, 0.1, k.mat('#221c17', { rough: 1 }), o.w / 2, P, -1.2, { parent: g })
  if (!o.clap) {
    const endM = k.mat('#6a4e34', { rough: 1 })
    logEnds(k, g, 0, P, Math.floor(H / 0.32), endM)
    logEnds(k, g, o.w, P, Math.floor(H / 0.32), endM)
  } else {
    const cornerM = k.mat('#d4c8ac', { rough: 0.9 })
    for (const px of [0.07, o.w - 0.07]) k.box(0.16, H, 0.06, cornerM, px, P, 0.03, { parent: g })
  }
  const cas = k.mat(o.casing ?? '#d8ccb0', { rough: 0.9 })
  const sh = o.shutter ? k.mat(o.shutter, { rough: 0.9 }) : null
  const frame = k.mat('#ddd3bb', { rough: 0.9 })
  for (const wx of o.wins) {
    const wy = P + 0.75
    windowUnit(k, 0.9, 1.25, wx, wy, 0, { parent: g, frame, cols: 2, rows: 3 })
    k.box(0.1, 1.45, 0.05, cas, wx - 0.06, wy - 0.1, 0.07, { parent: g })
    k.box(0.1, 1.45, 0.05, cas, wx + 0.96, wy - 0.1, 0.07, { parent: g })
    k.box(1.3, 0.09, 0.12, cas, wx + 0.45, wy - 0.2, 0.08, { parent: g })
    k.extrude(
      [
        [-0.2, 0],
        [1.1, 0],
        [1.04, 0.14],
        [0.71, 0.2],
        [0.45, 0.38],
        [0.19, 0.2],
        [-0.14, 0.14],
      ],
      0.05,
      cas,
      wx,
      wy + 1.3,
      0.11,
      { parent: g },
    )
    if (sh) {
      for (const s of [-1, 1]) {
        const sx = s < 0 ? wx - 0.36 : wx + 1.26
        k.box(0.45, 1.25, 0.04, sh, sx, wy, 0.06, { parent: g })
        k.box(0.12, 0.12, 0.02, cas, sx, wy + 0.56, 0.09, { parent: g, rz: 45 })
      }
    }
    if (o.lit) k.litPane(0.9, 1.25, wx + 0.45, wy + 0.62, -0.2, o.lit, { parent: g })
  }
  // подзор, крыша, фронтон
  k.box(o.w + 0.6, 0.24, 0.08, cas, o.w / 2, P + H - 0.28, 0.24, { parent: g })
  const tin = k.texN(roofTin(o.roof ?? '#4f4740'), Math.max(2, o.w / 3), 2, { rough: 0.75, metal: 0.2 })
  const rise = 2.2
  roof(k, o.w, D, rise, tin, 0, P + H, 0, { parent: g, over: 0.5 })
  const gm = k.texN(planks('#76604a', { dir: 'v', n: 10, worn: 0.8, key: o.key + '-g' }), 2, 1, { rough: 1 })
  for (const gx of [0.2, o.w - 0.05])
    k.extrude(
      [
        [0, 0],
        [D, 0],
        [D / 2, rise],
      ],
      0.2,
      gm,
      gx,
      P + H,
      0,
      { parent: g, ry: 90 },
    )
  if (o.mezz) {
    // мезонин: светёлка с тремя окошками и треугольным фронтоном
    const mw = Math.min(4.2, o.w * 0.45)
    const mx = o.w / 2 - mw / 2
    const mg = k.group(mx, P + H + 0.2, -0.6, { parent: g })
    wall(k, mw, 1.9, skin, 0, 0, 0, [[0.35, 0.5, 0.8, 1.05], [mw / 2 - 0.4, 0.5, 0.8, 1.05], [mw - 1.15, 0.5, 0.8, 1.05]], { parent: mg, thick: 0.2 })
    k.box(mw, 1.9, 2.4, k.mat('#2a221c', { rough: 1 }), mw / 2, 0, -1.4, { parent: mg })
    for (const wx of [0.35, mw / 2 - 0.4, mw - 1.15]) windowUnit(k, 0.8, 1.05, wx, 0.5, 0, { parent: mg, frame, cols: 2, rows: 2 })
    k.extrude(
      [
        [-0.25, 0],
        [mw + 0.25, 0],
        [mw / 2, 1.2],
      ],
      0.18,
      gm,
      0,
      1.9,
      0.08,
      { parent: mg },
    )
    for (const s of [-1, 1]) k.box(mw / 2 + 0.6, 0.08, 2.9, tin, mw / 2 + (s * mw) / 4, 2.45, -1.2, { parent: mg, rz: -s * 25 })
  }
  k.box(0.5, 1.3, 0.5, k.mat('#6a5646', { rough: 1 }), o.w * 0.7, P + H + 1.4, -D * 0.45, { parent: g })
  k.bake(g)
  return g
}

// ───────────── весенняя капель, сосульки ─────────────

/**
 * «Стоял непрерывный треск и цокот от падающих с крыш брильянтовых капель» (гл. IX): капли срываются со стрехи
 * и сверкают на лету. spots — точки на кромке крыш; y земли — floor.
 */
export function capel(k: Kit, spots: V3[], floor = 0.02): THREE.Sprite[] {
  const map = softDisc('#ffffff', 'drop')
  const drops = spots.map((p, i) => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map, color: '#f4fbff', transparent: true, opacity: 0.85, depthWrite: false, fog: true }))
    s.scale.set(0.035, 0.07, 1)
    s.position.set(p[0], p[1], p[2])
    s.userData.ph = (i * 0.618) % 1
    k.root.add(s)
    return s
  })
  let on = true
  k.timed.push((t) => (on = t !== 'night'))
  k.anim((t) => {
    for (let i = 0; i < drops.length; i++) {
      const d = drops[i]
      const p = spots[i]
      const per = 1.1 + (i % 5) * 0.23
      const q = ((t / per + d.userData.ph) % 1) * 1.6
      if (!on || q > 1) {
        d.visible = false
        continue
      }
      d.visible = true
      const fall = p[1] - floor
      const y = p[1] - fall * q * q
      d.position.set(p[0], Math.max(floor, y), p[2])
      d.material.opacity = q < 0.05 ? q * 17 : 0.9
      d.scale.set(0.03 + 0.012 * Math.sin(t * 40 + i), 0.05 + q * 0.06, 1)
    }
  })
  return drops
}

/** Сосульки по кромке крыши. */
export function icicles(k: Kit, x0: number, x1: number, y: number, z: number, n: number, parent?: THREE.Object3D): void {
  const m = k.mat('#e8f0f2', { rough: 0.15, metal: 0.1, transparent: true, opacity: 0.85 })
  const g = k.group(0, 0, 0, { parent })
  for (let i = 0; i < n; i++) {
    const x = x0 + ((i + 0.5) / n) * (x1 - x0) + (k.rnd() - 0.5) * 0.25
    const l = 0.08 + k.rnd() * 0.32
    const c = new THREE.Mesh(new THREE.ConeGeometry(0.015 + k.rnd() * 0.015, l, 5), m)
    c.rotation.x = Math.PI
    c.position.set(x, y - l / 2, z + (k.rnd() - 0.5) * 0.04)
    c.castShadow = false
    g.add(c)
  }
}

// ───────────── телега ─────────────

/** Крестьянская телега: кузов из досок, колёса со спицами, оглобли с дугой; смотрит в −X (как лошадь). */
export function cart(k: Kit, x: number, z: number, o: { ry?: number; load?: 'sacks' | 'cabbage' | 'cans' | 'hay' | 'none'; parent?: THREE.Object3D } = {}): THREE.Group {
  const g = k.group(x, 0, z, { parent: o.parent, ry: o.ry })
  const wood = k.mat('#5a4632', { rough: 1 })
  const dark = k.mat('#3a2c1e', { rough: 1 })
  const iron = k.mat('#2a2622', { rough: 0.6, metal: 0.4 })
  // кузов
  k.box(2.3, 0.08, 1.05, wood, 0.1, 0.72, 0, { parent: g })
  for (const s of [-1, 1]) k.box(2.3, 0.3, 0.05, wood, 0.1, 0.78, s * 0.53, { parent: g })
  for (const s of [-1, 1]) k.box(0.05, 0.3, 1.05, wood, 0.1 + s * 1.15, 0.78, 0, { parent: g })
  // колёса
  for (const [wx, r] of [
    [-0.7, 0.38],
    [0.85, 0.44],
  ] as const)
    for (const s of [-1, 1]) {
      const w = new THREE.Mesh(new THREE.TorusGeometry(r, 0.035, 6, 18), dark)
      w.position.set(wx, r + 0.01, s * 0.62)
      w.castShadow = true
      g.add(w)
      for (let a = 0; a < 6; a++) k.box(r * 2 - 0.04, 0.03, 0.03, wood, wx, r + 0.01 - 0.015, s * 0.62, { parent: g, rz: a * 30 })
      k.cyl(0.07, 0.07, 0.16, iron, wx, r + 0.01, s * 0.62 - 0.08, { parent: g, rx: 90, seg: 10 })
    }
  k.box(1.7, 0.08, 0.08, dark, 0.05, 0.44, 0, { parent: g })
  // оглобли и дуга
  for (const s of [-1, 1]) rod(k, [-1.0, 0.72, s * 0.45], [-3.4, 0.95, s * 0.5], 0.035, wood, g, 7)
  const arc = new THREE.Mesh(new THREE.TorusGeometry(0.52, 0.04, 6, 16, Math.PI), wood)
  arc.position.set(-2.6, 1.0, 0)
  arc.rotation.y = Math.PI / 2
  arc.castShadow = true
  g.add(arc)
  // поклажа
  const load = o.load ?? 'sacks'
  if (load === 'sacks') {
    const sack = k.mat('#b9a886', { rough: 1 })
    for (let i = 0; i < 6; i++) k.ball(0.24, sack, -0.6 + (i % 3) * 0.55, 0.98 + Math.floor(i / 3) * 0.18, (i % 2 ? 0.2 : -0.2), { parent: g, scale: [1.2, 0.85, 0.9], seg: 9 })
  } else if (load === 'cabbage') {
    const cab = k.mat('#9db07a', { rough: 0.9 })
    for (let i = 0; i < 14; i++) k.ball(0.13, cab, -0.8 + (i % 7) * 0.27, 0.92 + Math.floor(i / 7) * 0.16, (i % 2 ? 0.22 : -0.18), { parent: g, seg: 8 })
  } else if (load === 'cans') {
    const tin = k.mat('#9a9c98', { rough: 0.35, metal: 0.6 })
    for (let i = 0; i < 5; i++) {
      k.cyl(0.13, 0.15, 0.42, tin, -0.7 + i * 0.36, 0.8, 0, { parent: g, seg: 12 })
      k.cyl(0.07, 0.07, 0.07, tin, -0.7 + i * 0.36, 1.22, 0, { parent: g, seg: 10 })
    }
    k.box(0.9, 0.12, 0.6, k.mat('#c9b48a', { rough: 1 }), 0.8, 0.86, 0, { parent: g })
  } else if (load === 'hay') {
    k.ball(0.8, k.mat('#a8915a', { rough: 1 }), 0.1, 1.05, 0, { parent: g, scale: [1.5, 0.6, 0.7], seg: 10 })
  }
  k.bake(g)
  return g
}

// ───────────── служебное ─────────────

const sculpted = new Map<string, THREE.BufferGeometry>()
/** Вылепить тело из глины (как у кукол) и запомнить сетку: цвет и узор — в вершинах. Материал — dollMaterial(). */
export function clayGeo(key: string, make: () => { clay: Clay; lo: P3; hi: P3; step: number; pivot?: P3 }): THREE.BufferGeometry {
  let g = sculpted.get(key)
  if (g) return g
  const p = make()
  const m = polygonize(p.clay, p.lo, p.hi, p.step)
  if (p.pivot) for (let i = 0; i < m.pos.length; i += 3) for (let a = 0; a < 3; a++) m.pos[i + a] -= p.pivot[a]
  const pal = p.clay.palette.map((c) => new THREE.Color(c))
  const col = new Float32Array(m.col.length * 3)
  for (let i = 0; i < m.col.length; i++) pal[m.col[i]].toArray(col, i * 3)
  g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.BufferAttribute(m.pos, 3))
  g.setAttribute('normal', new THREE.BufferAttribute(m.nor, 3))
  g.setAttribute('color', new THREE.BufferAttribute(col, 3))
  g.setAttribute('pat', new THREE.BufferAttribute(new Float32Array(m.pat), 1))
  g.setIndex(new THREE.BufferAttribute(m.idx, 1))
  g.computeBoundingSphere()
  sculpted.set(key, g)
  return g
}

/** Поставить вылепленное тело. */
export function clayMesh(k: Kit, geo: THREE.BufferGeometry, x: number, y: number, z: number, o: { ry?: number; rx?: number; rz?: number; s?: number; parent?: THREE.Object3D; cast?: boolean } = {}): THREE.Mesh {
  const m = new THREE.Mesh(geo, dollMaterial())
  m.position.set(x, y, z)
  m.rotation.set((o.rx ?? 0) * D2R, (o.ry ?? 0) * D2R, (o.rz ?? 0) * D2R)
  if (o.s) m.scale.setScalar(o.s)
  m.castShadow = o.cast ?? true
  m.receiveShadow = true
  ;(o.parent ?? k.root).add(m)
  return m
}

/**
 * Служебная невидимая сетка: рисуется первой в кадре и даёт сцене руку на «пульсе» рендера —
 * дымку по расстоянию до камеры и тени вслед за камерой.
 *
 * Дымка: FogExp2 задана в метрах, а на узком экране камера отъезжает втрое дальше — и декорация тонет в тумане.
 * Плотность ослабляется пропорционально расстоянию от камеры до плоскости refZ вдоль луча взгляда.
 *
 * Тени: декорация длинная (места действия — далеко друг от друга по X), а карта теней одна. Перед проходом теней
 * солнце сдвигается вслед за камерой (по X), сохраняя направление лучей, — и тени везде чёткие.
 */
export function cameraRig(k: Kit, presets: Record<string, { fog: { density: number } }>, o: { refDist: number; refZ?: number; shadowCenter?: V3; follow?: boolean; followZ?: number; xRange?: [number, number] }): void {
  let base = 0
  k.timed.push((t) => (base = presets[t]?.fog.density ?? 0))
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, 0, 0, 0, 0, 0, 0], 3))
  const probe = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false, depthTest: false }))
  probe.frustumCulled = false
  probe.renderOrder = -1e6
  const fwd = new THREE.Vector3()
  const refZ = o.refZ ?? 2
  let installed: THREE.Scene | null = null
  const C0 = new THREE.Vector3(...(o.shadowCenter ?? [0, 0, 0]))
  const lastWritten = new THREE.Vector3(NaN, NaN, NaN)
  const lastD = new THREE.Vector3()
  let sun: THREE.DirectionalLight | null = null
  const hook = (scene: THREE.Scene, camera: THREE.Camera) => {
    if (!sun) scene.traverse((ob) => {
      if (!sun && ob instanceof THREE.DirectionalLight && ob.castShadow) sun = ob
    })
    const s = sun as THREE.DirectionalLight | null
    if (!s) return
    if (!s.position.equals(lastWritten)) lastD.copy(s.position).sub(C0)
    const range = o.xRange ?? [-1e9, 1e9]
    const cx = clamp(camera.position.x, range[0], range[1])
    s.target.position.set(cx, C0.y, o.followZ ?? C0.z)
    s.position.copy(s.target.position).add(lastD)
    lastWritten.copy(s.position)
    s.target.updateMatrixWorld()
    s.updateMatrixWorld()
  }
  probe.onBeforeRender = (_r, scene, camera) => {
    const fog = scene.fog
    if (fog instanceof THREE.FogExp2 && base) {
      camera.getWorldDirection(fwd)
      const dist = Math.max(1, (camera.position.z - refZ) / Math.max(0.25, -fwd.z))
      fog.density = base * Math.min(1, o.refDist / dist)
    }
    if (o.follow && installed !== scene) {
      // вешаем крючок на сцену: он сработает до прохода теней в каждом следующем кадре
      installed = scene
      const sc = scene
      const prev = sc.onBeforeRender
      sc.onBeforeRender = function (...args: Parameters<THREE.Scene['onBeforeRender']>) {
        if (k.root.parent !== sc) {
          // наша декорация уже снята со сцены — вернуть прежний крючок
          sc.onBeforeRender = prev
          return prev.apply(this, args)
        }
        const cam = args[2]
        if ((cam as THREE.PerspectiveCamera).isPerspectiveCamera) hook(sc, cam)
        return undefined
      }
      // и сразу — для этого кадра, если тени ещё не отрисованы
      hook(sc, camera)
    }
  }
  k.root.add(probe)
}

/**
 * Вид камеры, следующий за куклой: на её голову, чуть сбоку — так, чтобы было видно лицо.
 * Вид читается движком в момент переключения камеры, поэтому достаточно обновлять его на каждом кадре.
 */
export function trackView(k: Kit, view: View3D, who: () => Doll | null, o: { up?: number; down?: number; w?: number; h?: number; yawMax?: number; yawK?: number; pitch?: number; dx?: number; dz?: number } = {}): void {
  const p = new THREE.Vector3()
  k.anim(() => {
    const d = who()
    if (!d || !d.root.visible) return
    d.head.getWorldPosition(p)
    // точка шеи: голова — в верхней половине кадра, ниже — плечи и грудь
    view.at = [p.x + (o.dx ?? 0), p.y - (o.down ?? 0.1), p.z + (o.dz ?? 0)]
    view.w = o.w ?? 1.35
    view.h = o.h ?? 1.0
    const turn = d.v.turn ?? 0
    let a = turn
    while (a > 180) a -= 360
    while (a < -180) a += 360
    view.yaw = clamp(a * (o.yawK ?? 0.55), -(o.yawMax ?? 35), o.yawMax ?? 35)
    view.pitch = o.pitch ?? 6
  })
}

/** Предмет в руке куклы: группа, прикреплённая к кисти. */
export function inHand(k: Kit, d: Doll, side: 'L' | 'R', x = 0, y = -0.06, z = 0.03, rot: V3 = [0, 0, 0]): THREE.Group {
  return k.group(x, y, z, { parent: side === 'L' ? d.armL.c : d.armR.c, rx: rot[0], ry: rot[1], rz: rot[2] })
}
