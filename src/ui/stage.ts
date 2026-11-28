// Сцена: иллюстрация (SVG), камера с наездами, метки предметов, эффекты.

import type { BookDef, SceneDef, UIChoice, ViewState } from '../engine/types'
import { clamp, h, portraitSvg } from './dom'

interface Cam {
  x: number
  y: number
  s: number
}

export class Stage {
  readonly el: HTMLElement
  onTap: (() => void) | null = null
  onHot: ((index: number) => void) | null = null

  private readonly holder: HTMLElement
  private readonly clockEl: HTMLElement
  private readonly speakerEl: HTMLElement
  private readonly toastsEl: HTMLElement
  private sceneEl: HTMLElement | null = null
  private def: SceneDef | null = null
  private cam: Cam = { x: 0, y: 0, s: 1 }
  private camName = 'wide'
  private tempName: string | null = null
  private speaker: string | null = null
  private hotEls = new Map<string, HTMLButtonElement>()

  constructor(private readonly book: BookDef) {
    this.holder = h('div', { class: 'stage-holder' })
    this.clockEl = h('div', { class: 'clock', hidden: true })
    this.speakerEl = h('div', { class: 'speaker', hidden: true })
    this.toastsEl = h('div', { class: 'toasts', 'aria-live': 'polite' })
    this.el = h(
      'div',
      { class: 'stage' },
      this.holder,
      h('div', { class: 'stage-grain' }),
      h('div', { class: 'stage-ui' }, this.clockEl, this.speakerEl, this.toastsEl),
    )
    new ResizeObserver(() => this.layout(true)).observe(this.el)
    this.bindPointer()
  }

  /** Привести сцену в соответствие с состоянием движка. */
  apply(view: ViewState, opts: { instant?: boolean; sceneChanged?: boolean } = {}): void {
    const def = view.scene ? (this.book.scenes[view.scene] ?? null) : null
    if (def !== this.def || opts.sceneChanged) this.swapScene(def, !!opts.instant)
    const el = this.sceneEl
    if (el) {
      el.dataset.time = view.time ?? ''
      for (const name of Object.keys(el.dataset)) if (name.startsWith('f')) delete el.dataset[name]
      // data-f-<флаг>="<значение>" — на эти атрибуты опирается CSS сцен.
      for (const [k, v] of Object.entries(view.flags)) el.setAttribute(`data-f-${k}`, v)
    }
    this.camName = view.cam || 'wide'
    this.tempName = null
    this.layout(!!opts.instant)
    this.clockEl.hidden = !view.clock
    this.clockEl.textContent = view.clock ?? ''
  }

  private swapScene(def: SceneDef | null, instant: boolean): void {
    const old = this.sceneEl
    if (old) {
      old.classList.add('out')
      window.setTimeout(() => old.remove(), instant ? 0 : 750)
    }
    this.hotEls.clear()
    this.def = def
    this.sceneEl = null
    if (!def) return
    const [w, hgt] = def.size
    const el = h('div', { class: `scene sc-${def.id}`, style: `width:${w}px;height:${hgt}px` })
    el.innerHTML =
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${hgt}" width="${w}" height="${hgt}" ` +
      `preserveAspectRatio="xMidYMid slice" aria-hidden="true">${def.svg}</svg><div class="hots"></div>`
    if (!instant) el.classList.add('in')
    this.holder.append(el)
    this.sceneEl = el
  }

  // ───────────── камера ─────────────

  private target(name: string): Cam | null {
    const def = this.def
    if (!def) return null
    const [sw, sh] = def.size
    const w = this.el.clientWidth
    const hgt = this.el.clientHeight
    if (!w || !hgt) return null
    const r = def.views[name] ?? def.views.wide ?? [0, 0, sw, sh]
    const cover = Math.max(w / sw, hgt / sh)
    const fit = Math.min(w / r[2], hgt / r[3])
    const s = Math.max(cover, fit)
    return this.clampCam({ x: w / 2 - (r[0] + r[2] / 2) * s, y: hgt / 2 - (r[1] + r[3] / 2) * s, s })
  }

  private clampCam(c: Cam): Cam {
    if (!this.def) return c
    const [sw, sh] = this.def.size
    return {
      s: c.s,
      x: clamp(c.x, this.el.clientWidth - sw * c.s, 0),
      y: clamp(c.y, this.el.clientHeight - sh * c.s, 0),
    }
  }

  private setCam(c: Cam, instant: boolean): void {
    this.cam = c
    const el = this.sceneEl
    if (!el) return
    el.classList.toggle('no-anim', instant)
    el.style.transform = `translate3d(${c.x.toFixed(1)}px, ${c.y.toFixed(1)}px, 0) scale(${c.s.toFixed(4)})`
    el.style.setProperty('--inv', (1 / c.s).toFixed(4))
    if (instant) {
      void el.offsetWidth
      el.classList.remove('no-anim')
    }
  }

  private layout(instant: boolean): void {
    const c = this.target(this.tempName ?? this.camName)
    if (c) this.setCam(c, instant)
  }

  /** Временный наезд (на говорящего или на осматриваемый предмет). */
  focus(name: string | undefined | null): void {
    if (!name || !this.def?.views[name] || this.tempName === name) return
    this.tempName = name
    this.layout(false)
  }

  /** Вернуть камеру к виду, заданному сценарием. */
  release(): void {
    if (this.tempName === null) return
    this.tempName = null
    this.layout(false)
  }

  // ───────────── метки предметов ─────────────

  setHotspots(list: UIChoice[]): void {
    const box = this.sceneEl?.querySelector('.hots')
    this.hotEls.clear()
    if (!box) return
    box.innerHTML = ''
    for (const c of list) {
      if (c.kind !== 'hot' || !c.hot) continue
      const pos = this.def?.hotspots[c.hot]
      if (!pos) continue
      const b = h(
        'button',
        {
          class: 'hot',
          type: 'button',
          style: `left:${pos[0]}px;top:${pos[1]}px`,
          'aria-label': `Осмотреть: ${c.text}`,
          onclick: () => this.onHot?.(c.index),
        },
        h('i'),
        h('span', { class: 'lbl' }, c.text),
      )
      box.append(b)
      this.hotEls.set(c.hot, b)
    }
  }

  highlightHot(id: string | undefined, on: boolean): void {
    if (id) this.hotEls.get(id)?.classList.toggle('lit', on)
  }

  // ───────────── эффекты, говорящий, уведомления ─────────────

  fx(name: string): void {
    const targets = [this.el, this.sceneEl].filter(Boolean) as HTMLElement[]
    for (const t of targets) {
      const cls = `fx-${name}`
      t.classList.remove(cls)
      void t.offsetWidth
      t.classList.add(cls)
      window.setTimeout(() => t.classList.remove(cls), 3200)
    }
  }

  setSpeaker(id: string | null): void {
    if (id === this.speaker) return
    this.speaker = id
    const sp = id ? this.book.speakers[id] : null
    if (!sp) {
      this.speakerEl.hidden = true
      return
    }
    this.speakerEl.hidden = false
    this.speakerEl.innerHTML = ''
    if (sp.portrait) this.speakerEl.append(h('div', { class: 'pic', html: portraitSvg(sp.portrait) }))
    this.speakerEl.append(h('div', { class: 'name' }, sp.name))
    this.speakerEl.classList.remove('pop')
    void this.speakerEl.offsetWidth
    this.speakerEl.classList.add('pop')
  }

  toast(kind: 'note' | 'meter' | 'unlock', title: string, text: string): void {
    const el = h('div', { class: `toast toast-${kind}` }, h('b', null, title), h('span', null, text))
    // на экране не больше двух уведомлений сразу
    while (this.toastsEl.children.length >= 2) this.toastsEl.firstElementChild?.remove()
    this.toastsEl.append(el)
    window.setTimeout(() => el.classList.add('bye'), kind === 'unlock' ? 5200 : 3400)
    window.setTimeout(() => el.remove(), kind === 'unlock' ? 5900 : 4100)
  }

  // ───────────── указатель: касание — «дальше», перетаскивание — осмотреться ─────────────

  private bindPointer(): void {
    let start: { x: number; y: number; cam: Cam; id: number } | null = null
    let moved = false
    this.el.addEventListener('pointerdown', (e) => {
      if ((e.target as Element).closest('.hot, .stage-ui button')) return
      start = { x: e.clientX, y: e.clientY, cam: this.cam, id: e.pointerId }
      moved = false
    })
    this.el.addEventListener('pointermove', (e) => {
      if (!start || e.pointerId !== start.id) return
      const dx = e.clientX - start.x
      const dy = e.clientY - start.y
      if (!moved && Math.hypot(dx, dy) < 9) return
      if (!moved) {
        moved = true
        this.el.setPointerCapture(e.pointerId)
        this.el.classList.add('dragging')
      }
      this.setCam(this.clampCam({ x: start.cam.x + dx, y: start.cam.y + dy, s: start.cam.s }), true)
    })
    const end = (e: PointerEvent) => {
      if (!start || e.pointerId !== start.id) return
      const wasTap = !moved
      start = null
      this.el.classList.remove('dragging')
      if (wasTap && e.type === 'pointerup') this.onTap?.()
    }
    this.el.addEventListener('pointerup', end)
    this.el.addEventListener('pointercancel', end)
  }
}
