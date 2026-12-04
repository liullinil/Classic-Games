// Режим «Ελληνικά»: текст романа по-гречески — для изучения языка.
// Каждое греческое слово — подсказка: на компьютере при наведении мыши, на телефоне — касанием.
// В закреплённой подсказке — «Произнести» (если в системе есть греческий голос) и «Абзац по-русски» (подлинник).
//
// Перевод — по ключу: русская строка, как её показывает игра (books/<книга>/i18n/el/*.txt, scripts/i18n.mjs).
// Чего в переводе нет — остаётся по-русски.

import type { BookDef, ElPack } from '../engine/types'
import { clamp, h, typo } from '../ui/dom'
import { deaccentIndex, isGreek, lexFind, noteKey, parseMarkup, plain, tokens, unpackLex, type LexEntry } from './eltext'
import { UI_EL } from './ui-el'

export type Lang = 'ru' | 'el'

const norm = (s: string) => s.replace(/\s+/g, ' ').trim()

export class Lingua {
  lang: Lang = 'ru'
  /** Русский подлинник под каждым абзацем. */
  ruUnder = false
  private readonly subs = new Set<() => void>()
  private book: BookDef | null = null
  private readonly packs = new Map<string, ElPack | null>()
  private readonly pending = new Map<string, Promise<void>>()
  private readonly lines = new Map<string, string>()
  private lex: Record<string, string> = {}
  private notes: Record<string, string> = {}
  private uiMap: Record<string, string> = {}
  private deacc: Map<string, string> | null = null

  setBook(book: BookDef): void {
    this.book = book
  }

  /** Подгрузился перевод — экрану пора перерисоваться. Возвращает «отписаться». */
  subscribe(fn: () => void): () => void {
    this.subs.add(fn)
    return () => this.subs.delete(fn)
  }

  private changed(): void {
    for (const fn of [...this.subs]) fn()
  }

  /** Сменить язык текста (из настроек); экраны перерисуются. */
  set(lang: Lang, ruUnder: boolean): void {
    const was = `${this.lang}/${this.ruUnder}`
    this.lang = lang
    this.ruUnder = ruUnder
    document.documentElement.dataset.lang = this.el ? 'el' : 'ru'
    // язык страницы: греческие прописные без ударений, переносы, чтение с экрана
    document.documentElement.lang = this.el ? 'el' : 'ru'
    if (`${lang}/${ruUnder}` !== was) this.changed()
    // надписи книги (заглавие, подзаголовок, оглавление) — в данных книги: подгрузить сразу
    if (this.el) void this.want([])
  }

  /** Надпись книги по-гречески (заглавие, «три лица», описания глав…) или null. */
  uiText(ru: string): string | null {
    return this.uiMap[ru] ?? null
  }

  /** Книга предлагает греческий режим: переведена хотя бы одна глава. */
  get offered(): boolean {
    const src = this.book?.i18n?.el
    return !!src && !!this.book?.chapters.some((c) => src.has(c.id))
  }

  get el(): boolean {
    return this.lang === 'el' && this.offered
  }

  /** У главы есть перевод. */
  hasChapter(id: string): boolean {
    return !!this.book?.i18n?.el?.has(id)
  }

  /** Подгрузить перевод глав (и имена с заголовками книги); по готовности — onLoad. */
  want(ids: (string | null | undefined)[]): Promise<void> {
    const src = this.book?.i18n?.el
    if (!this.el || !src) return Promise.resolve()
    const jobs = ['book', ...ids]
      .filter((id): id is string => !!id && src.has(id) && !this.packs.has(id))
      .map((id) => {
        let p = this.pending.get(id)
        if (!p) {
          p = src
            .load(id)
            .then((pack) => {
              this.packs.set(id, pack)
              if (pack) this.merge(pack)
            })
            .catch((e) => {
              console.warn('[el] перевод не загрузился', id, e)
              this.packs.set(id, null)
            })
            .finally(() => {
              this.pending.delete(id)
              this.changed()
            })
          this.pending.set(id, p)
        }
        return p
      })
    return Promise.all(jobs).then(() => undefined)
  }

  private merge(pack: ElPack): void {
    for (const [k, v] of Object.entries(pack.lines)) if (!this.lines.has(k)) this.lines.set(k, v)
    for (const [k, v] of Object.entries(pack.lex)) if (!(k in this.lex)) this.lex[k] = v
    for (const [k, v] of Object.entries(pack.notes ?? {})) if (!(k in this.notes)) this.notes[k] = v
    for (const [k, v] of Object.entries(pack.ui ?? {})) if (!(norm(k) in this.uiMap)) this.uiMap[norm(k)] = v
    this.deacc = deaccentIndex(this.lex)
  }

  /** Перевод строки с разметкой подсказок (или null — показывать по-русски). */
  tr(ru: string): string | null {
    return this.el ? (this.lines.get(norm(ru)) ?? null) : null
  }

  /** Перевод без разметки — для подписей без подсказок (часы, ярлыки, уведомления); иначе русский. */
  text(ru: string): string {
    const t = this.tr(ru)
    return t ? plain(t) : ru
  }

  /** Имя говорящего для ярлыка (прописными — по-гречески без ударений). */
  name(ru: string): string {
    const t = this.tr(ru)
    return t ? plain(t).toLocaleUpperCase('el') : ru
  }

  /** Подсказка к слову: запись словаря и заметка «как запомнить» (к словарной форме). */
  lookup(word: string): (LexEntry & { note?: string }) | null {
    const k = lexFind(this.lex, this.deacc, word)
    if (!k) return null
    const ent = unpackLex(this.lex[k])
    const note = this.notes[noteKey(k, ent)]
    return note ? { ...ent, note } : ent
  }

  /**
   * Содержимое строки: по-гречески — слова с подсказками, иначе — русский текст.
   * Возвращает и признак перевода (чтобы пометить абзац языком и подлинником).
   */
  nodes(ru: string): { nodes: Node[]; el: string | null } {
    const t = this.tr(ru)
    if (!t) return { nodes: [document.createTextNode(typo(ru))], el: null }
    return { nodes: elNodes(t), el: plain(t) }
  }
}

export const lingua = new Lingua()

const missing = new Set<string>()

/**
 * Надпись интерфейса: в режиме «Ελληνικά» — по-гречески (словарь приложения ui-el.ts, затем надписи книги
 * из её перевода), иначе как есть. `{имя}` в строке — подстановки: t('Глава {n}', { n: 'IV' }).
 */
export function t(ru: string, vars?: Record<string, string | number>): string {
  let s = ru
  if (lingua.el) {
    const el = UI_EL[ru] ?? lingua.uiText(norm(ru))
    if (el) s = el
    else if (import.meta.env.DEV && !missing.has(ru)) {
      missing.add(ru)
      console.warn('[el] нет перевода надписи:', ru)
    }
  }
  return vars ? s.replace(/\{(\w+)\}/g, (_, k: string) => String(vars[k] ?? '')) : s
}

/** Греческая строка с разметкой → узлы: слова — <span class="w">, обороты с подсказкой — <span class="ph">. */
export function elNodes(markup: string): Node[] {
  const out: Node[] = []
  for (const seg of parseMarkup(markup)) {
    const kids = wordNodes(seg.t)
    if (seg.g) out.push(h('span', { class: 'ph', 'data-g': seg.g }, kids))
    else out.push(...kids)
  }
  return out
}

function wordNodes(s: string): Node[] {
  const toks = tokens(s)
  return toks.map((tk, i) => {
    if (tk.word && isGreek(tk.t)) return h('span', { class: 'w' }, tk.t)
    let t = tk.t
    // короткое слово (артикль, частица) не отрывается от следующего; тире — от предыдущего
    const prev = toks[i - 1]
    if (prev?.word && [...prev.t].length <= 2 && /^ +$/.test(t)) t = ' '
    return document.createTextNode(t.replace(/ +—/g, ' —'))
  })
}

/** Пометить абзац: язык, подлинник (для «Абзац по-русски») и греческий текст (для «Прочитать»). */
export function markPara(el: HTMLElement, ru: string, elText: string | null): HTMLElement {
  if (!elText) return el
  el.lang = 'el'
  el.dataset.ru = ru
  el.dataset.el = elText
  if (lingua.ruUnder) el.append(ruUnder(ru))
  return el
}

const ruUnder = (ru: string) => h('div', { class: 'ru-under', lang: 'ru' }, typo(ru))

function toggleRu(para: HTMLElement): void {
  const have = para.querySelector(':scope > .ru-under')
  if (have) have.remove()
  else para.append(ruUnder(para.dataset.ru ?? ''))
}

// ───────────── подсказка к слову ─────────────

class Gloss {
  private readonly pop: HTMLElement
  private cur: HTMLElement | null = null
  private pinned = false
  private voice: SpeechSynthesisVoice | null = null

  constructor() {
    this.pop = h('div', { class: 'gl-pop', role: 'tooltip', hidden: true })
    document.body.append(this.pop)

    // мышь: подсказка при наведении
    document.addEventListener('pointerover', (e) => {
      if (e.pointerType !== 'mouse' || this.pinned) return
      const w = (e.target as Element).closest?.('.w') as HTMLElement | null
      if (w && w !== this.cur) this.show(w, false)
    })
    document.addEventListener('pointerout', (e) => {
      if (e.pointerType !== 'mouse' || this.pinned || !this.cur) return
      const to = (e.relatedTarget as Element | null)?.closest?.('.w')
      if (to !== this.cur) this.hide()
    })
    // щелчок, касание: закрепить подсказку. Раньше всех (capture) — чтобы касание слова не листало текст дальше.
    document.addEventListener(
      'click',
      (e) => {
        const t = e.target as Element
        if (this.pop.contains(t)) return
        const inButton = !!t.closest?.('button, a, textarea, input')
        const w = t.closest?.('.w') as HTMLElement | null
        if (w && !inButton) {
          e.stopPropagation()
          e.preventDefault()
          if (this.pinned && this.cur === w) this.hide()
          else this.show(w, true)
          return
        }
        if (this.pinned) {
          this.hide()
          // касание мимо подсказки только закрывает её (кнопки работают как обычно)
          if (!inButton) {
            e.stopPropagation()
            e.preventDefault()
          }
        }
      },
      true,
    )
    window.addEventListener('resize', () => this.hide())
    document.addEventListener('scroll', () => this.hide(), true)

    // греческий голос для «Произнести» (есть не во всякой системе)
    if ('speechSynthesis' in window) {
      const pick = () => {
        this.voice = speechSynthesis.getVoices().find((v) => v.lang?.toLowerCase().replace('_', '-').startsWith('el')) ?? null
      }
      pick()
      speechSynthesis.addEventListener?.('voiceschanged', pick)
    }
  }

  get open(): boolean {
    return !this.pop.hidden
  }

  hide(): void {
    this.pop.hidden = true
    this.pinned = false
    this.cur?.classList.remove('on')
    this.cur = null
  }

  private say(text: string): void {
    if (!('speechSynthesis' in window)) return
    const u = new SpeechSynthesisUtterance(text)
    u.lang = 'el-GR'
    if (this.voice) u.voice = this.voice
    u.rate = 0.85
    speechSynthesis.cancel()
    speechSynthesis.speak(u)
  }

  private show(w: HTMLElement, pin: boolean): void {
    this.cur?.classList.remove('on')
    this.cur = w
    this.pinned = pin
    const word = w.textContent ?? ''
    const ent = lingua.lookup(word)
    const ph = w.closest('.ph') as HTMLElement | null
    const para = w.closest('[data-ru]') as HTMLElement | null
    this.pop.innerHTML = ''
    // слово как в тексте и его перевод → разбор формы → словарная форма → оборот → «как запомнить»
    const rows = [
      h('div', { class: 'gl-head' }, h('b', { lang: 'el' }, word), ent ? h('span', { class: 'gl-t' }, ent.gloss) : null),
      ent?.gram ? h('div', { class: 'gl-gram' }, ent.gram) : null,
      ent?.lemma
        ? h(
            'div',
            { class: 'gl-lem' },
            h('span', { class: 'gl-k' }, t('словарная форма')),
            h('span', { lang: 'el' }, ent.lemma),
            ent.lemmaGloss ? ` — ${ent.lemmaGloss}` : '',
          )
        : null,
      ph ? h('div', { class: 'gl-ph' }, h('span', { lang: 'el' }, `«${ph.textContent ?? ''}»`), ` — ${ph.dataset.g ?? ''}`) : null,
      ent?.note ? h('div', { class: 'gl-note' }, h('span', { class: 'gl-k' }, t('как запомнить')), ent.note) : null,
      !ent && !ph ? h('div', { class: 'gl-lem' }, t('в словаре нет')) : null,
    ]
    for (const r of rows) if (r) this.pop.append(r)
    if (pin) {
      const acts = h('div', { class: 'gl-acts' })
      if (this.voice) {
        acts.append(h('button', { class: 'gl-b', type: 'button', onclick: () => this.say(ph?.textContent || word) }, '▶ ' + t('Слово')))
        if (para?.dataset.el) acts.append(h('button', { class: 'gl-b', type: 'button', onclick: () => this.say(para.dataset.el ?? '') }, '▶ ' + t('Абзац')))
      }
      if (para) {
        const shown = !!para.querySelector(':scope > .ru-under')
        acts.append(
          h(
            'button',
            {
              class: 'gl-b',
              type: 'button',
              onclick: () => {
                toggleRu(para)
                this.hide()
              },
            },
            shown ? t('Скрыть русский') : t('Абзац по-русски'),
          ),
        )
      }
      if (acts.childElementCount) this.pop.append(acts)
    }
    this.pop.classList.toggle('pinned', pin)
    this.pop.hidden = false
    w.classList.add('on')
    this.place(w)
  }

  private place(w: HTMLElement): void {
    const r = w.getBoundingClientRect()
    const p = this.pop
    p.style.left = '0px'
    p.style.top = '0px'
    const pw = p.offsetWidth
    const ph = p.offsetHeight
    const x = clamp(r.left + r.width / 2 - pw / 2, 8, Math.max(8, window.innerWidth - pw - 8))
    let y = r.top - ph - 10
    if (y < 8) y = r.bottom + 10
    p.style.left = `${Math.round(x)}px`
    p.style.top = `${Math.round(y)}px`
  }
}

let gloss: Gloss | null = null

/** Включить подсказки к словам (один раз, при запуске). */
export function initGloss(): void {
  gloss ??= new Gloss()
}

/** Esc: закрыть подсказку. */
export function glossEscape(): boolean {
  if (!gloss?.open) return false
  gloss.hide()
  return true
}

export function hideGloss(): void {
  gloss?.hide()
}
