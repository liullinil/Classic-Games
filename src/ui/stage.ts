// Сцена: иллюстрация, камера с наездами, метки предметов, эффекты.
// Два способа показа: объёмная декорация (WebGL) и — запасной — плоская иллюстрация (SVG).

import type { BookDef, SceneDef, UIChoice, ViewState } from '../engine/types'
import { lingua, t } from '../i18n/lingua'
import type { Diorama, Scene3D, Style3D } from '../stage3d/diorama'
import type { V3 } from '../stage3d/kit'
import { frames } from '../frame'
import { clamp, faces, h, portraitHtml } from './dom'

interface Cam {
  x: number
  y: number
  s: number
}

let hasWebgl2: boolean | null = null
function webgl2(): boolean {
  if (hasWebgl2 !== null) return hasWebgl2
  try {
    const gl = document.createElement('canvas').getContext('webgl2')
    hasWebgl2 = !!gl
    gl?.getExtension('WEBGL_lose_context')?.loseContext()
  } catch {
    hasWebgl2 = false
  }
  return hasWebgl2
}

// ───────────── объёмные сцены: подгрузка по одной ─────────────

/** Загруженные объёмные сцены (общие для всех экранов). */
const loaded3d = new Map<string, Scene3D>()
const loading3d = new Map<string, Promise<Scene3D | null>>()
/** Сцены, которые не загрузились: они остаются плоскими. */
const failed3d = new Set<string>()

/** Подгрузить объёмную сцену; если не вышло — null (сцена покажется плоской). */
function fetch3d(book: BookDef, id: string): Promise<Scene3D | null> {
  const got = loaded3d.get(id)
  if (got) return Promise.resolve(got)
  let p = loading3d.get(id)
  if (!p) {
    p = book
      .scenes3d!.load(id)
      .then((def) => {
        loaded3d.set(id, def)
        return def
      })
      .catch((e) => {
        console.warn('[3d] сцена не загрузилась', id, e)
        failed3d.add(id)
        return null
      })
    loading3d.set(id, p)
  }
  return p
}

let prefetchRun = 0
/**
 * Заранее, по одной, подгрузить декорации и вылепить кукол сцен — пока игрок читает.
 * Новый вызов отменяет недоделанный прежний (глава сменилась).
 */
async function prefetch3d(book: BookDef, ids: string[]): Promise<void> {
  if (!book.scenes3d || !webgl2() || !ids.length) return
  const run = ++prefetchRun
  const dl = await import('../stage3d/doll')
  for (const id of ids) {
    if (run !== prefetchRun) return
    if (!book.scenes3d.has(id) || failed3d.has(id)) continue
    const def = await fetch3d(book, id)
    if (!def || run !== prefetchRun) continue
    const cast = def.cast ?? []
    const beasts = def.beasts ?? []
    if (cast.length + beasts.length && !dl.looksReady(cast, beasts)) await dl.prepareLooks(cast, { beasts })
  }
}

/** Заранее подгрузить объёмный движок и первые сцены главы — пока на экране заставка. */
export function warmup(book: BookDef, ids: string[]): void {
  if (!book.scenes3d || !webgl2()) return
  void Promise.all([import('../stage3d/diorama'), import('../stage3d/doll')]).then(() => prefetch3d(book, ids))
}


export class Stage {
  readonly el: HTMLElement
  onTap: (() => void) | null = null
  onHot: ((index: number) => void) | null = null
  /** Сцена готовится (лепка кукол, постройка, проявка): на это время ввод игрока не принимается. */
  busy = false
  onBusy: ((busy: boolean) => void) | null = null

  private readonly holder: HTMLElement
  private readonly hots3d: HTMLElement
  private readonly fade: HTMLElement
  private readonly clockEl: HTMLElement
  private readonly speakerEl: HTMLElement
  private readonly toastsEl: HTMLElement
  private readonly loadEl: HTMLElement
  private readonly loadCap: HTMLElement
  private readonly loadPct: HTMLElement
  private readonly loadBar: HTMLElement
  private sceneEl: HTMLElement | null = null
  private def: SceneDef | null = null
  private def3: Scene3D | null = null
  private dio: Diorama | null = null
  private style: Style3D | null = null
  private webgl: boolean
  /** Объёмный движок и сцены подгружаются только когда понадобятся. */
  private three: {
    Diorama: typeof Diorama
    prepare: (looks: NonNullable<Scene3D['cast']>, o?: { urgent?: boolean; onProgress?: (done: number, total: number) => void; beasts?: Scene3D['beasts'] }) => Promise<void>
    ready: (looks: NonNullable<Scene3D['cast']>, beasts?: Scene3D['beasts']) => boolean
  } | null = null
  /** Сцена, которая сейчас готовится к показу. */
  private preparing: Scene3D | null = null
  /** Номер подготовки: устаревшая (сцену успели сменить) молча прекращается. */
  private prepToken = 0
  private busyTimer = 0
  /** Метки предметов последнего выбора — чтобы поставить их, когда сцена будет готова. */
  private lastHots: UIChoice[] = []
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
    this.loadCap = h('div', { class: 'load-cap' })
    this.loadPct = h('div', { class: 'load-pct' })
    this.loadBar = h('i')
    this.loadEl = h(
      'div',
      { class: 'stage-load', hidden: true, role: 'progressbar', 'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-label': t('Сцена готовится') },
      h(
        'div',
        { class: 'load-box' },
        h('div', { class: 'load-head' }, h('div', { class: 'load-title' }, t('Готовим сцену')), this.loadPct),
        h('div', { class: 'load-bar' }, this.loadBar),
        this.loadCap,
      ),
    )
    this.el = h(
      'div',
      { class: 'stage' },
      this.holder,
      this.hots3d,
      this.fade,
      h('div', { class: 'stage-grain' }),
      h('div', { class: 'stage-ui' }, this.clockEl, this.speakerEl, this.toastsEl),
      this.loadEl,
    )
    if (this.webgl) this.el.classList.add('photo')
    new ResizeObserver(() => this.layout(true)).observe(this.el)
    this.bindPointer()
  }

  /** Привести сцену в соответствие с состоянием движка. */
  /**
   * Показать состояние сцены. sceneChanged — собрать декорацию заново; section — новый раздел (`# scene:`):
   * другая декорация готовится, а та же самая не пересобирается — флаги сброшены, камера встаёт монтажным стыком.
   */
  apply(view: ViewState, opts: { instant?: boolean; sceneChanged?: boolean; section?: boolean } = {}): void {
    this.lastView = view
    const id = view.scene
    const want3d = this.webgl && !!id && !!this.book.scenes3d?.has(id) && !failed3d.has(id)
    if (want3d && !this.three) this.load3d()
    const def3 = want3d && this.three ? (loaded3d.get(id!) ?? null) : null
    if (want3d && !loaded3d.has(id!)) this.fetchScene(id!, !!opts.instant)
    this.camName = view.cam || 'wide'
    this.tempName = null
    this.clockEl.hidden = !view.clock
    this.clockEl.textContent = view.clock ? lingua.text(view.clock) : ''
    this.holder.classList.toggle('blurred', view.flags.blur === '1')

    if (def3) {
      // объёмная сцена: новую сперва готовим (с полосой прогресса), потом показываем
      if (this.def3 !== def3 || opts.sceneChanged) {
        if (this.preparing !== def3 || opts.sceneChanged) void this.prepare3d(def3, !!opts.instant)
        return
      }
      if (this.preparing || !this.dio) return
      this.dio.canvas.hidden = false
      const cut = !!opts.section || !!view.cut
      if (cut && !opts.instant) this.flash()
      this.dio.setFlags(view.flags)
      this.dio.setTime(view.time, !!opts.instant || cut)
      this.dio.setView(this.camName, !!opts.instant || cut)
      return
    }

    if (want3d) {
      // объёмная сцена ещё грузится по сети: играть дальше рано — поверх кадра полоса
      if (this.preparing) this.cancelPrepare()
      this.setBusy(true)
      this.showLoad(t('Загружаем декорации'), null)
      // прежняя объёмная сцена остаётся на экране; если её нет — пока видна плоская картинка
      if (this.def3) return
    } else if (this.preparing) {
      this.cancelPrepare()
    }
    // плоская иллюстрация
    this.def3 = null
    if (this.dio) this.dio.canvas.hidden = true
    const def = view.scene ? (this.book.scenes[view.scene] ?? null) : null
    if (def !== this.def || opts.sceneChanged || opts.section || (def && !this.sceneEl)) this.swapScene(def, !!opts.instant)
    const el = this.sceneEl
    if (el) {
      el.dataset.time = view.time ?? ''
      for (const name of Object.keys(el.dataset)) if (name.startsWith('f')) delete el.dataset[name]
      // data-f-<флаг>="<значение>" — на эти атрибуты опирается CSS сцен.
      for (const [k, v] of Object.entries(view.flags)) el.setAttribute(`data-f-${k}`, v)
    }
    this.layout(!!opts.instant)
  }

  /**
   * Приготовить объёмную сцену к показу. Всё тяжёлое идёт по шагам, и каждый шаг честно виден на полосе:
   * куклы лепятся в фоновых потоках (готово / всего частей), декорации строятся (один шаг — страница
   * на это время замирает), фактуры и шейдеры уходят в видеокарту порциями между кадрами.
   * Пока сцена готовится, ввод игрока не принимается — касания «вслепую» не засчитываются.
   */
  private async prepare3d(def3: Scene3D, instant: boolean): Promise<void> {
    const three = this.three!
    const token = ++this.prepToken
    const alive = () => token === this.prepToken
    this.preparing = def3
    this.setBusy(true)
    const cast = def3.cast ?? []
    const beasts = def3.beasts ?? []
    const needDolls = cast.length + beasts.length > 0 && !three.ready(cast, beasts)
    const T: Record<string, number> = { start: performance.now() }
    // доли шагов: лепка — самая долгая; постройка и проявка — поровну
    const W = needDolls ? { dolls: 0.6, build: 0.25, warm: 0.15 } : { dolls: 0, build: 0.6, warm: 0.4 }
    if (needDolls) {
      this.showLoad(t('Лепим кукол'), 0)
      await three.prepare(cast, {
        beasts,
        urgent: true,
        onProgress: (d, n) => {
          if (alive()) this.showLoad(t('Лепим кукол · {d} из {n}', { d, n }), (W.dolls * d) / Math.max(1, n))
        },
      })
      if (!alive()) return
    }
    T.dolls = performance.now()
    this.showLoad(t('Строим декорации'), W.dolls)
    // дать полосе прорисоваться: постройка займёт поток целиком
    await frames(2)
    if (!alive()) return
    T.paint = performance.now()
    if (this.sceneEl) this.swapScene(null, true)
    this.dio ??= this.makeDiorama()
    this.dio.hold(true)
    this.dio.load(def3)
    this.def3 = def3
    this.clearHots()
    const v = this.lastView
    this.dio.canvas.hidden = false
    this.dio.setFlags(v?.flags ?? {})
    this.dio.setTime(v?.time ?? null, true)
    this.dio.setView(this.camName, true)
    T.build = performance.now()
    this.showLoad(t('Проявляем снимок'), W.dolls + W.build)
    await frames(1)
    if (!alive()) return
    await this.dio.warm((d, n) => {
      if (alive()) this.showLoad(t('Проявляем снимок · {d} из {n}', { d, n }), W.dolls + W.build + (W.warm * d) / Math.max(1, n))
    }, alive)
    if (!alive()) return
    T.warm = performance.now()
    // первый кадр: тени собирают свои шейдеры — последний шаг, тоже на полосе
    this.showLoad(t('Печатаем кадр'), 0.98)
    await frames(1)
    if (!alive()) return
    this.dio.hold(false)
    this.dio.renderNow()
    T.first = performance.now()
    if (import.meta.env.DEV) {
      const ms = (a: string, b: string) => Math.round(T[b] - T[a])
      const rec = { scene: def3.id, dolls: ms('start', 'dolls'), paint: ms('dolls', 'paint'), build: ms('paint', 'build'), warm: ms('build', 'warm'), first: ms('warm', 'first') }
      ;((window as unknown as { __prep: unknown[] }).__prep ??= []).push(rec)
      console.info('[сцена]', JSON.stringify(rec))
    }
    this.preparing = null
    this.setHotspots(this.lastHots)
    this.hideLoad()
    if (!instant) this.flash()
    // портреты-фотокарточки говорящих снимаются, когда сцена уже показана
    window.setTimeout(() => void this.shootFaces(), 600)
    // касания, накопившиеся, пока страница стояла, придут сейчас — их не засчитываем
    window.clearTimeout(this.busyTimer)
    this.busyTimer = window.setTimeout(() => {
      if (alive()) this.setBusy(false)
    }, 320)
  }

  private cancelPrepare(): void {
    this.prepToken++
    this.preparing = null
    this.dio?.hold(false)
    this.hideLoad()
    this.setBusy(false)
  }

  private setBusy(on: boolean): void {
    if (on) window.clearTimeout(this.busyTimer)
    if (this.busy === on) return
    this.busy = on
    this.el.classList.toggle('preparing', on)
    this.onBusy?.(on)
  }

  /** Полоса подготовки: доля 0…1 или null — пока неизвестно сколько (грузится по сети). */
  private showLoad(caption: string, part: number | null): void {
    this.loadEl.hidden = false
    this.loadEl.classList.toggle('unknown', part === null)
    this.loadCap.textContent = caption
    // язык интерфейса мог смениться с прошлого раза
    const title = this.loadEl.querySelector('.load-title')
    if (title) title.textContent = t('Готовим сцену')
    this.loadEl.setAttribute('aria-label', t('Сцена готовится'))
    const pct = part === null ? '' : String(Math.round(Math.min(1, Math.max(0, part)) * 100))
    this.loadPct.textContent = pct ? pct + ' %' : ''
    this.loadBar.style.width = part === null ? '' : pct + '%'
    if (pct) this.loadEl.setAttribute('aria-valuenow', pct)
    else this.loadEl.removeAttribute('aria-valuenow')
  }

  private hideLoad(): void {
    this.loadEl.hidden = true
  }

  /** Подгрузить объёмный движок; пока он грузится, показывается плоская иллюстрация. */
  private load3d(): void {
    if (this.loading3d || !this.book.scenes3d) return
    this.loading3d = true
    Promise.all([import('../stage3d/diorama'), import('../stage3d/doll')])
      .then(([m, dl]) => {
        this.three = { Diorama: m.Diorama, prepare: dl.prepareLooks, ready: dl.looksReady }
        if (this.lastView) this.apply(this.lastView, { instant: true, sceneChanged: true })
      })
      .catch((e) => {
        console.warn('[3d] объёмный движок не загрузился', e)
        this.webgl = false
        this.hideLoad()
        this.setBusy(false)
        if (this.lastView) this.apply(this.lastView, { instant: true, sceneChanged: true })
      })
  }

  /** Подгрузить декорацию сцены; когда придёт — показать, если игрок всё ещё в ней. */
  private fetching = new Set<string>()

  private fetchScene(id: string, instant: boolean): void {
    if (this.fetching.has(id)) return
    this.fetching.add(id)
    void fetch3d(this.book, id).then(() => {
      this.fetching.delete(id)
      const v = this.lastView
      if (v && v.scene === id) this.apply(v, { instant, sceneChanged: true })
    })
  }

  /** Глава началась (или поднята из сохранения): заранее готовим её сцены и портреты говорящих. */
  setChapter(info: { id?: string; scenes: string[]; speakers: string[] }): void {
    void prefetch3d(this.book, info.scenes)
    if (info.id !== this.faceChapter) {
      // в новой главе герой может выглядеть иначе: портреты подбираются заново (уже снятые — из кэша по кукле)
      this.faceChapter = info.id
      for (const id of Object.keys(faces)) delete faces[id]
      this.faceQueue.clear()
    }
    this.wantFaces(info.speakers)
  }

  private makeDiorama(): Diorama {
    const dio = new this.three!.Diorama(this.holder)
    if (import.meta.env.DEV) (window as unknown as { __dio: Diorama }).__dio = dio
    dio.onFrame = () => this.placeHots()
    if (this.style) dio.setStyle(this.style)
    return dio
  }

  /** Портреты-фотокарточки с лиц кукол: снимаются по требованию — для говорящих текущей главы. */
  private faceQueue = new Set<string>()
  private facesBusy = false
  private faceChapter: string | undefined
  /** Снятые портреты по кукле: одна и та же внешность в разных главах снимается один раз. */
  private faceShots = new WeakMap<object, string>()

  private wantFaces(ids: string[]): void {
    if (!this.book.faces3d || !this.webgl) return
    for (const id of ids) if (!faces[id]) this.faceQueue.add(id)
    if (!this.preparing) window.setTimeout(() => void this.shootFaces(), 600)
  }

  private async shootFaces(): Promise<void> {
    if (this.facesBusy || !this.book.faces3d || !this.faceQueue.size || this.preparing) return
    this.facesBusy = true
    try {
      const chapter = this.faceChapter
      const [{ renderFaces }, looks] = await Promise.all([import('../stage3d/portrait'), this.book.faces3d(chapter)])
      const ids = [...this.faceQueue].filter((id) => looks[id] && !faces[id])
      this.faceQueue.clear()
      const fresh = ids.filter((id) => {
        const shot = this.faceShots.get(looks[id])
        if (shot) faces[id] = shot
        return !shot
      })
      if (fresh.length) {
        const shots = await renderFaces(Object.fromEntries(fresh.map((id) => [id, looks[id]])))
        for (const id of fresh) if (shots[id]) this.faceShots.set(looks[id], shots[id])
        // пока снимали, глава могла смениться — тогда портреты пригодятся только из кэша
        if (chapter === this.faceChapter) for (const id of fresh) if (shots[id]) faces[id] = shots[id]
      }
      if (ids.length) {
        if (this.speaker && ids.includes(this.speaker)) {
          const id = this.speaker
          this.speaker = null
          this.setSpeaker(id)
        }
      }
    } catch (e) {
      console.warn('[3d] портреты не сняты', e)
    } finally {
      this.facesBusy = false
      if (this.faceQueue.size) window.setTimeout(() => void this.shootFaces(), 300)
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
      { class: 'hot', type: 'button', 'aria-label': `${t('Осмотреть')}: ${lingua.text(c.text)}`, onclick: () => this.onHot?.(c.index) },
      h('i'),
      h('span', { class: 'lbl', lang: lingua.tr(c.text) ? lingua.code : null }, lingua.text(c.text)),
    )
  }

  setHotspots(list: UIChoice[]): void {
    this.lastHots = list
    this.clearHots()
    if (this.preparing) return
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
    if (!faces[id!]) this.wantFaces([id!])
    if (sp.portrait || faces[id!]) this.speakerEl.append(h('div', { class: 'pic', html: portraitHtml(id!, sp.portrait) }))
    this.speakerEl.append(h('div', { class: 'name' }, lingua.name(sp.name)))
    this.speakerEl.classList.remove('pop')
    void this.speakerEl.offsetWidth
    this.speakerEl.classList.add('pop')
  }

  /** Сменился язык текста: переписать подписи на картинке (часы, имя говорящего, метки предметов). */
  relabel(): void {
    const v = this.lastView
    if (v) this.clockEl.textContent = v.clock ? lingua.text(v.clock) : ''
    const id = this.speaker
    this.speaker = null
    this.setSpeaker(id)
    this.setHotspots(this.lastHots)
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
      if (wasTap && e.type === 'pointerup' && !this.busy) this.onTap?.()
    }
    this.el.addEventListener('pointerup', end)
    this.el.addEventListener('pointercancel', end)
    this.el.addEventListener('pointerleave', () => this.dio?.parallax(0, 0))
  }
}
