// Игровой экран: сцена слева (или сверху на телефоне) и «страница» с текстом и выборами.

import type { Game } from '../engine/game'
import type {
  BookDef,
  ChapterDef,
  ChapterSummary,
  GameListener,
  LogEntry,
  NoteData,
  UIChoice,
  ViewState,
} from '../engine/types'
import { hideGloss, lingua, markPara, t, trNodes } from '../i18n/lingua'
import { h, typo } from './dom'
import { Stage } from './stage'

const ICON_BOOK =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square"><path d="M6 3h13v18H6z"/><path d="M9.5 3v18M3.5 7.5h4M3.5 12h4M3.5 16.5h4M13 8h3M13 12h3"/></svg>'
const ICON_SAVE =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="miter"><path d="M6.5 3h11v18l-5.5-4.6L6.5 21z"/></svg>'
const ICON_MENU =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="square"><path d="M4 6.5h16M4 12h16M4 17.5h16"/></svg>'

export interface PlayHost {
  openMenu(): void
  openNotebook(): void
  openSave(): void
  chapterCard(ch: ChapterDef, onBegin: () => void): void
  chapterSummary(ch: ChapterDef, summary: ChapterSummary): void
}

export class PlayScreen implements GameListener {
  readonly el: HTMLElement
  readonly stage: Stage

  private game!: Game
  private readonly logEl: HTMLElement
  private readonly linesEl: HTMLElement
  private readonly actsEl: HTMLElement
  private readonly chapNum: HTMLElement
  private readonly chapTitle: HTMLElement
  private readonly noteBtn: HTMLButtonElement
  private readonly saveBtn: HTMLButtonElement
  private readonly menuBtn: HTMLButtonElement
  private readonly page: HTMLElement
  /** Полоса под текстом с кнопкой «Дальше»: видна, пока игра ждёт перехода, — без прокрутки к концу текста. */
  private readonly contBar: HTMLElement
  private readonly contBtn: HTMLButtonElement
  private fresh: HTMLElement[] = []
  private current: UIChoice[] = []
  private waitingTap = false
  /** Сцена готовится: касания и клавиши не засчитываются (иначе нажатие «вслепую» уводит дальше). */
  private busy = false

  constructor(
    private readonly book: BookDef,
    private readonly host: PlayHost,
  ) {
    // До выбора стиля игра идёт в бумажной манере; объёмные сцены — в «лаборатории стилей» (?lab).
    this.stage = new Stage(book)
    // Касание картинки: «дальше» (по-русски), а если ждать нечего — вернуть камеру к общему виду.
    // По-гречески касаются слов, чтобы узнать перевод: дальше — только кнопкой, промах мимо слова не листает.
    this.stage.onTap = () => {
      if (this.waitingTap && !lingua.on) this.advance()
      else this.stage.release()
    }
    this.stage.onHot = (index) => this.pick(index)
    this.stage.onBusy = (busy) => {
      this.busy = busy
      this.el.classList.toggle('stage-busy', busy)
    }

    this.chapNum = h('span', { class: 'chap-num' })
    this.chapTitle = h('span', { class: 'chap-title' })
    this.noteBtn = h('button', { class: 'icon-btn', type: 'button', onclick: () => host.openNotebook() }, h('span', { html: ICON_BOOK })) as HTMLButtonElement
    this.saveBtn = h('button', { class: 'icon-btn', type: 'button', onclick: () => host.openSave() }, h('span', { html: ICON_SAVE })) as HTMLButtonElement
    this.menuBtn = h('button', { class: 'icon-btn', type: 'button', onclick: () => host.openMenu() }, h('span', { html: ICON_MENU })) as HTMLButtonElement
    this.linesEl = h('div', { class: 'lines' })
    this.actsEl = h('div', { class: 'acts' })
    this.logEl = h('div', { class: 'log', tabindex: '-1' }, this.linesEl, this.actsEl)
    // Касание текста — «дальше» только по-русски; по-гречески текст касаются, чтобы узнать перевод слова.
    this.logEl.addEventListener('click', (e) => {
      if (lingua.on) return
      if ((e.target as Element).closest('button, a')) return
      if (window.getSelection()?.toString()) return
      this.advance()
    })
    this.contBtn = h('button', { class: 'cont', type: 'button', onclick: () => this.advance() }) as HTMLButtonElement
    this.contBar = h('div', { class: 'cont-bar', hidden: true }, this.contBtn)

    this.page = h(
      'section',
      { class: 'page' },
      h('header', { class: 'page-head' }, h('div', { class: 'chap' }, this.chapNum, this.chapTitle), this.noteBtn, this.saveBtn, this.menuBtn),
      this.logEl,
      this.contBar,
    )
    this.el = h('div', { class: 'screen play' }, this.stage.el, this.page)
    this.labels()
    // греческий режим: подгрузился перевод или сменился язык — перерисовать
    lingua.subscribe(() => this.rerender())
  }

  bind(game: Game): void {
    this.game = game
  }

  /** Подписи кнопок шапки и «Дальше» — на языке интерфейса (по-гречески в режиме «Ελληνικά»). */
  private labels(): void {
    const set = (b: HTMLElement, label: string, key: string) => {
      b.title = `${label} (${key})`
      b.setAttribute('aria-label', label)
    }
    set(this.noteBtn, t('Записная книжка'), 'N')
    set(this.saveBtn, t('Перенос прогресса'), 'S')
    set(this.menuBtn, t('Меню'), 'Esc')
    this.page.setAttribute('aria-label', t('Текст'))
    this.contBtn.innerHTML = ''
    this.contBtn.append(h('span', null, t('Дальше')), h('i', { 'aria-hidden': 'true' }, '→'))
  }

  private showCont(on: boolean): void {
    this.contBar.hidden = !on
  }

  // ───────────── действия игрока ─────────────

  private beginAction(): void {
    for (const el of this.fresh) el.classList.add('old')
    this.fresh = []
  }

  private advance(): void {
    if (!this.waitingTap || this.busy) return
    this.waitingTap = false
    this.actsEl.innerHTML = ''
    this.showCont(false)
    this.beginAction()
    this.game.next()
  }

  private pick(index: number): void {
    if (this.busy) return
    const c = this.current.find((x) => x.index === index)
    if (!c) return
    this.current = []
    this.beginAction()
    this.stage.setHotspots([])
    this.actsEl.innerHTML = ''
    if (c.kind === 'hot') this.stage.focus(c.hot)
    this.game.choose(index)
  }

  /** Клавиатура: пробел/Enter — дальше, цифры — варианты. */
  key(e: KeyboardEvent): boolean {
    if (this.busy) return e.key === ' ' || e.key === 'Enter' || e.key === 'ArrowRight' || /^[1-9]$/.test(e.key)
    const onButton = document.activeElement instanceof HTMLButtonElement
    if (e.key === ' ' || e.key === 'Enter' || e.key === 'ArrowRight') {
      if (onButton && e.key !== 'ArrowRight') return false
      if (this.waitingTap) {
        this.advance()
        return true
      }
      const numbered = this.numbered()
      if (numbered.length === 1 && numbered[0].kind === 'next') {
        this.pick(numbered[0].index)
        return true
      }
      return false
    }
    if (/^[1-9]$/.test(e.key)) {
      const c = this.numbered()[Number(e.key) - 1]
      if (c) {
        this.pick(c.index)
        return true
      }
    }
    if (e.key === 'n' || e.key === 'N' || e.key === 'т' || e.key === 'Т') {
      this.host.openNotebook()
      return true
    }
    if (e.key === 's' || e.key === 'S' || e.key === 'ы' || e.key === 'Ы') {
      this.host.openSave()
      return true
    }
    return false
  }

  private numbered(): UIChoice[] {
    return this.current.filter((c) => c.kind !== 'hot')
  }

  // ───────────── GameListener ─────────────

  restore(view: ViewState, log: LogEntry[]): void {
    lingua.chapter = this.game?.chapter?.id ?? null
    void lingua.want([this.game?.chapter?.id])
    hideGloss()
    if (this.game) this.stage.setChapter(this.game.chapterInfo())
    this.stage.apply(view, { instant: true, sceneChanged: true })
    this.stage.setHotspots([])
    this.linesEl.innerHTML = ''
    this.actsEl.innerHTML = ''
    this.fresh = []
    this.current = []
    this.waitingTap = false
    this.showCont(false)
    log.forEach((entry, i) => {
      const el = this.render(entry)
      if (i < log.length - 1) el.classList.add('old')
      else this.fresh.push(el)
      this.linesEl.append(el)
    })
    const last = log[log.length - 1]
    this.stage.setSpeaker(last?.k === 's' ? (last.who ?? null) : null)
    this.setHead(this.game?.chapter ?? null)
    requestAnimationFrame(() => (this.logEl.scrollTop = this.logEl.scrollHeight))
  }

  line(entry: LogEntry): void {
    const el = this.render(entry)
    el.classList.add('in')
    this.linesEl.append(el)
    this.fresh.push(el)
    if (entry.k === 's') {
      this.stage.setSpeaker(entry.who ?? null)
      // «Снимайте колесо!» с `# cam: wheel` в той же строке — в кадре колесо, а не тот, кто кричит
      if (!this.camByScript) this.stage.focus(entry.who)
      this.stage.say(entry.who, entry.t)
    } else if (entry.k === 'n' || entry.k === 'sign' || entry.k === 'verse') {
      this.stage.setSpeaker(null)
    }
    this.camByScript = false
    this.scrollToFresh()
  }

  /** Камера, поставленная сценарием; если строка сама её сменила (`# cam:`), реплика не наезжает на говорящего. */
  private lastCam: string | undefined
  private camByScript = false

  view(view: ViewState, sceneChanged: boolean): void {
    this.camByScript = !sceneChanged && view.cam !== this.lastCam
    this.lastCam = view.cam
    // новый раздел (`# scene:`): другая декорация готовится, та же — монтажным стыком, без пересборки
    this.stage.apply(view, { section: sceneChanged })
    if (sceneChanged) this.stage.setSpeaker(null)
  }

  fx(name: string): void {
    this.stage.fx(name)
  }

  choices(list: UIChoice[]): void {
    this.waitingTap = false
    this.current = list
    hideGloss()
    this.showCont(false)
    this.actsEl.innerHTML = ''
    const opts = list.filter((c) => c.kind === 'opt')
    const hots = list.filter((c) => c.kind === 'hot')
    const nexts = list.filter((c) => c.kind === 'next')
    let n = 0
    for (const c of opts) this.actsEl.append(this.optButton(c, ++n))
    if (hots.length) {
      const row = h('div', { class: 'chips' })
      for (const c of hots) {
        row.append(
          h(
            'button',
            {
              class: 'chip',
              type: 'button',
              onclick: () => this.pick(c.index),
              onpointerenter: () => this.stage.highlightHot(c.hot, true),
              onpointerleave: () => this.stage.highlightHot(c.hot, false),
              onfocus: () => this.stage.highlightHot(c.hot, true),
              onblur: () => this.stage.highlightHot(c.hot, false),
              title: lingua.ruUnder && lingua.tr(c.text) ? c.text : null,
            },
            this.label(c.text),
          ),
        )
      }
      this.actsEl.append(h('div', { class: 'acts-label' }, t('Осмотреть')), row)
    }
    for (const c of nexts) {
      this.actsEl.append(
        h(
          'button',
          { class: 'next', type: 'button', title: lingua.ruUnder && lingua.tr(c.text) ? c.text : null, onclick: () => this.pick(c.index) },
          h('span', { class: 'n' }, String(++n)),
          h('span', { class: 'next-t' }, this.label(c.text)),
          h('span', { class: 'arrow', 'aria-hidden': 'true' }, '→'),
        ),
      )
    }
    this.stage.setHotspots(list)
    this.scrollToFresh()
  }

  /** Игра ждёт перехода: явная кнопка «Дальше» под текстом (касания текста — для перевода слов). */
  waiting(): void {
    this.waitingTap = true
    this.current = []
    this.actsEl.innerHTML = ''
    this.showCont(true)
  }

  note(note: NoteData, isNew: boolean): void {
    if (!isNew) return
    const cat = t(this.book.noteCategories.find((c) => c.id === note.cat)?.name ?? 'Записная книжка')
    this.stage.toast('note', t('В книжку · {cat}', { cat }), lingua.text(note.title))
    this.noteBtn.classList.remove('ping')
    void this.noteBtn.offsetWidth
    this.noteBtn.classList.add('ping')
  }

  meter(id: string, _value: number, delta: number): void {
    if (this.game.phase !== 'play' || delta <= 0) return
    const m = this.book.meters.find((x) => x.id === id)
    if (!m || (m.hidden && !this.game.unlocked.includes(id))) return
    this.stage.toast('meter', t(m.name), `+${delta}`)
  }

  unlock(id: string): void {
    const m = this.book.meters.find((x) => x.id === id)
    if (m) this.stage.toast('unlock', t(m.name), t(m.hint))
  }

  chapterStart(ch: ChapterDef): void {
    lingua.chapter = ch.id
    void lingua.want([ch.id])
    this.setHead(ch)
    this.stage.setChapter(this.game.chapterInfo(ch))
    this.host.chapterCard(ch, () => this.game.begin())
  }

  chapterEnd(ch: ChapterDef, summary: ChapterSummary): void {
    this.waitingTap = false
    this.actsEl.innerHTML = ''
    this.showCont(false)
    this.stage.setSpeaker(null)
    this.host.chapterSummary(ch, summary)
  }

  // ───────────── отрисовка ─────────────

  private setHead(ch: ChapterDef | null): void {
    this.chapNum.textContent = ch ? t('Глава {n}', { n: ch.num }) : ''
    this.chapTitle.textContent = ch ? lingua.text(ch.title) : ''
  }

  /** Подпись выбора: по-гречески (слова с подсказками) или по-русски. */
  private label(ru: string): Node[] {
    const t = lingua.tr(ru)
    return t ? [h('span', { lang: lingua.code }, trNodes(t))] : [document.createTextNode(typo(ru))]
  }

  /** Язык сменился или подгрузился перевод: перерисовать журнал, варианты и подписи на сцене. */
  rerender(): void {
    if (!this.game) return
    hideGloss()
    const log = this.game.log
    const freshN = this.fresh.length
    const atBottom = this.logEl.scrollTop + this.logEl.clientHeight >= this.logEl.scrollHeight - 30
    this.linesEl.innerHTML = ''
    this.fresh = []
    log.forEach((entry, i) => {
      const el = this.render(entry)
      if (i < log.length - Math.max(1, freshN)) el.classList.add('old')
      else this.fresh.push(el)
      this.linesEl.append(el)
    })
    if (this.current.length) this.choices(this.current)
    else if (this.waitingTap) this.waiting()
    this.labels()
    this.setHead(this.game.chapter)
    this.stage.relabel()
    if (atBottom) this.logEl.scrollTop = this.logEl.scrollHeight
  }

  private optButton(c: UIChoice, n: number): HTMLElement {
    const meter = c.meter ? this.book.meters.find((m) => m.id === c.meter)?.name : null
    const voice = meter ? t(meter) : null
    return h(
      'button',
      { class: 'opt' + (c.think ? ' think' : ''), type: 'button', onclick: () => this.pick(c.index) },
      h('span', { class: 'n' }, String(n)),
      h(
        'span',
        { class: 'opt-t' },
        voice ? h('span', { class: 'voice' }, voice) : null,
        this.label(c.text),
        // по-гречески с «русским подлинником» — под вариантом мелко по-русски; без него всё по-гречески
        lingua.ruUnder && lingua.tr(c.text) ? h('span', { class: 'opt-ru', lang: 'ru' }, typo(c.text)) : null,
      ),
    )
  }

  private render(e: LogEntry): HTMLElement {
    const g = e.g ? ' g' : ''
    const tr = lingua.nodes(e.t)
    switch (e.k) {
      case 'scene':
        return markPara(h('div', { class: 'ln ln-scene' }, h('span', null, tr.nodes)), e.t, tr.tl)
      case 'look':
        return markPara(h('div', { class: 'ln ln-look' }, tr.nodes), e.t, tr.tl)
      case 'pick': {
        const el = h('div', { class: 'ln ln-pick' + (e.think ? ' think' : '') }, h('span', { class: 'pick-t', lang: tr.tl ? lingua.code : null }, tr.nodes))
        if (e.canon !== undefined) {
          el.append(h('span', { class: 'stamp ' + (e.canon ? 'ok' : 'no') }, e.canon ? t('как в романе') : t('иначе, чем в романе')))
        }
        return el
      }
      case 'sign': {
        const el = lingua.tr(e.t)
        const rows = el ? el.split(' / ').map((l) => h('div', null, trNodes(l))) : e.t.split(' / ').map((l) => h('div', null, l))
        return markPara(h('div', { class: 'ln ln-sign' }, h('div', { class: 'sign-in' }, rows)), e.t, tr.tl)
      }
      case 'verse': {
        const el = lingua.tr(e.t)
        const rows = el ? el.split(' / ').map((l) => h('div', null, trNodes(l))) : e.t.split(' / ').map((l) => h('div', null, typo(l)))
        return markPara(h('div', { class: 'ln ln-verse' }, rows), e.t, tr.tl)
      }
      case 's': {
        const name = (e.who && this.book.speakers[e.who]?.name) || ''
        return markPara(
          h('div', { class: 'ln ln-s' + g }, name ? h('span', { class: 'who' }, lingua.name(name)) : null, h('p', null, tr.nodes)),
          e.t,
          tr.tl,
        )
      }
      default:
        return markPara(h('p', { class: 'ln ln-n' + g }, tr.nodes), e.t, tr.tl)
    }
  }

  /** Прокрутка: начало нового куска текста должно остаться на виду. */
  private scrollToFresh(): void {
    requestAnimationFrame(() => {
      const log = this.logEl
      const bottom = Math.max(0, log.scrollHeight - log.clientHeight)
      const first = this.fresh[0]
      const top = first ? Math.min(Math.max(0, first.offsetTop - 14), bottom) : bottom
      log.scrollTo({ top, behavior: 'smooth' })
    })
  }
}
