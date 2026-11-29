// Сцена: иллюстрация, камера с наездами, метки предметов, эффекты.
// Два способа показа: объёмная декорация (WebGL) и — запасной — плоская иллюстрация (SVG).

import type { BookDef, SceneDef, UIChoice, ViewState } from '../engine/types'
import type { Diorama, Scene3D, Style3D } from '../stage3d/diorama'
import type { V3 } from '../stage3d/kit'
import { clamp, faces, h, portraitHtml } from './dom'

interface Cam {
  x: number
  y: number
  s: number
}

function webgl2(): boolean {
  try {
    return !!document.createElement('canvas').getContext('webgl2')
  } catch {
    return false
  }
}

/** Заранее подгрузить объёмный движок и вылепить всех кукол книги — пока игрок читает заставку. */
export function warmup(book: BookDef): void {
  if (!book.scenes3d || !webgl2()) return
  void Promise.all([import('../stage3d/doll'), book.scenes3d()]).then(([dl, scenes]) => {
    const looks = Object.values(scenes).flatMap((sc) => sc.cast ?? [])
    return dl.prepareLooks(looks)
  })
}

export class Stage {
  readonly el: HTMLElement
  onTap: (() => void) | null = null
  onHot: ((index: number) => void) | null = null

  private readonly holder: HTMLElement
  private readonly hots3d: HTMLElement
  private readonly fade: HTMLElement
  private readonly clockEl: HTMLElement
  private readonly speakerEl: HTMLElement
  private readonly toastsEl: HTMLElement
  private sceneEl: HTMLElement | null = null
  private def: SceneDef | null = null
  private def3: Scene3D | null = null
  private dio: Diorama | null = null
  private style: Style3D | null = null
  private webgl: boolean
  /** Объёмный движок и сцены подгружаются только когда понадобятся. */
  private three: {
    Diorama: typeof Diorama
    scenes: Record<string, Scene3D>
    prepare: (looks: NonNullable<Scene3D['cast']>) => Promise<void>
    ready: (looks: NonNullable<Scene3D['cast']>) => boolean
  } | null = null
  /** Сцена, чьи куклы сейчас лепятся. */
  private preparing: Scene3D | null = null
  private loading3d = false
  private lastView: ViewState | null = null
  private cam: Cam = { x: 0, y: 0, s: 1 }
  private camName = 'wide'
  private tempName: string | null = null
  private speaker: string | null = null
  private hotEls = new Map<string, HTMLButtonElement>()
  private hot3d: { el: HTMLButtonElement; pos: V3 }[] = []

  constructor(
    private readonly book: BookDef,
    opts: { flat?: boolean } = {},
  ) {
    this.webgl = !opts.flat && !!book.scenes3d && webgl2()
    this.holder = h('div', { class: 'stage-holder' })
    this.hots3d = h('div', { class: 'hots hots3d' })
    this.fade = h('div', { class: 'stage-fade' })
    this.clockEl = h('div', { class: 'clock', hidden: true })
    this.speakerEl = h('div', { class: 'speaker', hidden: true })
    this.toastsEl = h('div', { class: 'toasts', 'aria-live': 'polite' })
    this.el = h(
      'div',
      { class: 'stage' },
      this.holder,
      this.hots3d,
      this.fade,
      h('div', { class: 'stage-grain' }),
      h('div', { class: 'stage-ui' }, this.clockEl, this.speakerEl, this.toastsEl),
    )
    if (this.webgl) this.el.classList.add('photo')
    new ResizeObserver(() => this.layout(true)).observe(this.el)
    this.bindPointer()
  }

  /** Привести сцену в соответствие с состоянием движка. */
  apply(view: ViewState, opts: { instant?: boolean; sceneChanged?: boolean } = {}): void {
    this.lastView = view
    if (this.webgl && !this.three) this.load3d()
    let def3 = this.three && view.scene ? (this.three.scenes[view.scene] ?? null) : null
    // куклы ещё лепятся — сцену покажем, как только они будут готовы
    if (def3?.cast && this.three && !this.three.ready(def3.cast)) {
      if (this.preparing !== def3) {
        this.preparing = def3
        const wanted = def3
        void this.three.prepare(def3.cast).then(() => {
          if (this.preparing === wanted) this.preparing = null
          if (this.lastView?.scene === wanted.id) this.apply(this.lastView, { instant: true, sceneChanged: this.def3 !== wanted })
        })
      }
      if (this.def3) {
        this.camName = view.cam || 'wide'
        return
      }
      def3 = null
    }
    this.camName = view.cam || 'wide'
    this.tempName = null
    this.clockEl.hidden = !view.clock
    this.clockEl.textContent = view.clock ?? ''
    this.holder.classList.toggle('blurred', view.flags.blur === '1')

    if (def3) {
      // объёмная сцена
      if (this.sceneEl) this.swapScene(null, true)
      this.dio ??= this.makeDiorama()
      let instant = !!opts.instant
      if (this.def3 !== def3 || opts.sceneChanged) {
        if (!opts.instant) this.flash()
        this.dio.load(def3)
        this.def3 = def3
        this.clearHots()
        instant = true
      }
      this.dio.canvas.hidden = false
      this.dio.setFlags(view.flags)
      this.dio.setTime(view.time, instant)
      this.dio.setView(this.camName, instant)
      return
    }

    // плоская иллюстрация
    this.def3 = null
    if (this.dio) this.dio.canvas.hidden = true
    const def = view.scene ? (this.book.scenes[view.scene] ?? null) : null
    if (def !== this.def || opts.sceneChanged || (def && !this.sceneEl)) this.swapScene(def, !!opts.instant)
    const el = this.sceneEl
    if (el) {
      el.dataset.time = view.time ?? ''
      for (const name of Object.keys(el.dataset)) if (name.startsWith('f')) delete el.dataset[name]
      // data-f-<флаг>="<значение>" — на эти атрибуты опирается CSS сцен.
      for (const [k, v] of Object.entries(view.flags)) el.setAttribute(`data-f-${k}`, v)
    }
    this.layout(!!opts.instant)
  }

  /** Подгрузить объёмный движок; пока он грузится, показывается плоская иллюстрация. */
  private load3d(): void {
    if (this.loading3d || !this.book.scenes3d) return
    this.loading3d = true
    Promise.all([import('../stage3d/diorama'), import('../stage3d/doll'), this.book.scenes3d()])
      .then(([m, dl, scenes]) => {
        this.three = { Diorama: m.Diorama, scenes, prepare: dl.prepareLooks, ready: dl.looksReady }
        void this.shootFaces()
        if (this.lastView) this.apply(this.lastView, { instant: true, sceneChanged: true })
      })
      .catch((e) => {
        console.warn('[3d] объёмные сцены не загрузились', e)
        this.webgl = false
      })
  }

  private makeDiorama(): Diorama {
    const dio = new this.three!.Diorama(this.holder)
    if (import.meta.env.DEV) (window as unknown as { __dio: Diorama }).__dio = dio
    dio.onFrame = () => this.placeHots()
    if (this.style) dio.setStyle(this.style)
    return dio
  }

  /** Снять портреты-фотокарточки с лиц кукол — один раз за сеанс. */
  private async shootFaces(): Promise<void> {
    if (!this.book.faces3d || Object.keys(faces).length) return
    try {
      const [{ renderFaces }, looks] = await Promise.all([import('../stage3d/portrait'), this.book.faces3d()])
      Object.assign(faces, await renderFaces(looks))
      if (this.speaker) {
        const id = this.speaker
        this.speaker = null
        this.setSpeaker(id)
      }
    } catch (e) {
      console.warn('[3d] портреты не сняты', e)
    }
  }

  /** Манера изображения объёмной сцены. */
  setStyle(style: Style3D): void {
    this.style = style
    this.dio?.setStyle(style)
  }

  /** Смена объёмной сцены: кадр на миг заливается бумагой. */
  private flash(): void {
    this.fade.classList.remove('go')
    void this.fade.offsetWidth
    this.fade.classList.add('go')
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

  // ───────────── камера плоской сцены ─────────────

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
    if (this.def3) {
      this.dio?.resize()
      return
    }
    const c = this.target(this.tempName ?? this.camName)
    if (c) this.setCam(c, instant)
  }

  /** Временный наезд (на говорящего или на осматриваемый предмет). */
  focus(name: string | undefined | null): void {
    if (!name || this.tempName === name) return
    if (this.def3) {
      if (!this.dio?.hasView(name)) return
      this.tempName = name
      this.dio.setView(name, false)
      return
    }
    if (!this.def?.views[name]) return
    this.tempName = name
    this.layout(false)
  }

  /** Вернуть камеру к виду, заданному сценарием. */
  release(): void {
    if (this.tempName === null) return
    this.tempName = null
    if (this.def3) this.dio?.setView(this.camName, false)
    else this.layout(false)
  }

  // ───────────── метки предметов ─────────────

  private clearHots(): void {
    this.hot3d = []
    this.hots3d.innerHTML = ''
    this.hotEls.clear()
  }

  private hotButton(c: UIChoice): HTMLButtonElement {
    return h(
      'button',
      { class: 'hot', type: 'button', 'aria-label': `Осмотреть: ${c.text}`, onclick: () => this.onHot?.(c.index) },
      h('i'),
      h('span', { class: 'lbl' }, c.text),
    )
  }

  setHotspots(list: UIChoice[]): void {
    this.clearHots()
    if (this.def3) {
      for (const c of list) {
        const pos = c.kind === 'hot' && c.hot ? this.def3.hotspots[c.hot] : undefined
        if (!pos || !c.hot) continue
        const b = this.hotButton(c)
        this.hots3d.append(b)
        this.hot3d.push({ el: b, pos })
        this.hotEls.set(c.hot, b)
      }
      this.placeHots()
      return
    }
    const box = this.sceneEl?.querySelector('.hots')
    if (!box) return
    box.innerHTML = ''
    for (const c of list) {
      if (c.kind !== 'hot' || !c.hot) continue
      const pos = this.def?.hotspots[c.hot]
      if (!pos) continue
      const b = this.hotButton(c)
      b.style.left = `${pos[0]}px`
      b.style.top = `${pos[1]}px`
      box.append(b)
      this.hotEls.set(c.hot, b)
    }
  }

  /** Объёмная сцена: метки следуют за предметами на каждом кадре. */
  private placeHots(): void {
    if (!this.dio) return
    for (const hot of this.hot3d) {
      const p = this.dio.project(hot.pos)
      hot.el.style.transform = `translate(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px)`
      hot.el.classList.toggle('off', !p.ok)
    }
  }

  highlightHot(id: string | undefined, on: boolean): void {
    if (id) this.hotEls.get(id)?.classList.toggle('lit', on)
  }

  // ───────────── эффекты, говорящий, уведомления ─────────────

  fx(name: string): void {
    if (this.def3) this.dio?.fx(name)
    const targets = [this.el, this.sceneEl].filter(Boolean) as HTMLElement[]
    for (const t of targets) {
      const cls = `fx-${name}`
      t.classList.remove(cls)
      void t.offsetWidth
      t.classList.add(cls)
      window.setTimeout(() => t.classList.remove(cls), 3200)
    }
  }

  /** Герой произносит реплику: его кукла в объёмной сцене шевелит губами. */
  say(id: string | undefined, text: string): void {
    if (id && this.def3) this.dio?.say(id, Math.min(6, 0.8 + text.length * 0.055))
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
    if (sp.portrait || faces[id!]) this.speakerEl.append(h('div', { class: 'pic', html: portraitHtml(id!, sp.portrait) }))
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
    let prev = { x: 0, y: 0 }
    let moved = false
    this.el.addEventListener('pointerdown', (e) => {
      if ((e.target as Element).closest('.hot, .stage-ui button')) return
      start = { x: e.clientX, y: e.clientY, cam: this.cam, id: e.pointerId }
      prev = { x: e.clientX, y: e.clientY }
      moved = false
    })
    this.el.addEventListener('pointermove', (e) => {
      if (!start) {
        // лёгкий параллакс вслед за указателем
        if (this.def3 && e.pointerType === 'mouse') {
          const r = this.el.getBoundingClientRect()
          this.dio?.parallax(((e.clientX - r.left) / r.width) * 2 - 1, ((e.clientY - r.top) / r.height) * 2 - 1)
        }
        return
      }
      if (e.pointerId !== start.id) return
      const dx = e.clientX - start.x
      const dy = e.clientY - start.y
      if (!moved && Math.hypot(dx, dy) < 9) return
      if (!moved) {
        moved = true
        this.el.setPointerCapture(e.pointerId)
        this.el.classList.add('dragging')
      }
      if (this.def3) this.dio?.nudge(e.clientX - prev.x, e.clientY - prev.y)
      else this.setCam(this.clampCam({ x: start.cam.x + dx, y: start.cam.y + dy, s: start.cam.s }), true)
      prev = { x: e.clientX, y: e.clientY }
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
    this.el.addEventListener('pointerleave', () => this.dio?.parallax(0, 0))
  }
}
