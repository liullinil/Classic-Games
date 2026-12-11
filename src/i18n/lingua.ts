// Режимы для изучения языков (Ελληνικά, English… — список в langs.ts): текст романа на другом языке.
// Каждое слово — подсказка по-русски: на компьютере при наведении мыши, на телефоне — касанием.
// В закреплённой подсказке — «Произнести» (если в системе есть голос для языка) и «Абзац по-русски» (подлинник).
//
// Перевод — по ключу: русская строка, как её показывает игра (books/<книга>/i18n/<язык>/*.txt, scripts/i18n.mjs).
// Чего в переводе нет — остаётся по-русски.

import type { BookDef, LangPack } from '../engine/types'
import { clamp, h, typo } from '../ui/dom'
import { LANG_BY_ID, LANGS, isLang, type Lang, type LangDef, type TargetLang } from './langs'
import { deaccentIndex, isTarget, lexFind, noteKey, parseMarkup, plain, tokens, unpackLex, type LexEntry } from './ltext'
import { UI_DE } from './ui-de'
import { UI_EL } from './ui-el'
import { UI_EN } from './ui-en'
import { UI_ES } from './ui-es'
import { UI_TT } from './ui-tt'

export type { Lang, TargetLang } from './langs'

/** Надписи приложения на языках изучения (русская надпись, как в коде, → перевод). */
const UI: Record<TargetLang, Record<string, string>> = { el: UI_EL, en: UI_EN, de: UI_DE, es: UI_ES, tt: UI_TT }

const norm = (s: string) => s.replace(/\s+/g, ' ').trim()

/** Загруженный перевод одного языка. */
interface LangData {
  packs: Map<string, LangPack | null>
  pending: Map<string, Promise<void>>
  lines: Map<string, string>
  lex: Record<string, string>
  notes: Record<string, string>
  uiMap: Record<string, string>
  deacc: Map<string, string> | null
}

const emptyData = (): LangData => ({ packs: new Map(), pending: new Map(), lines: new Map(), lex: {}, notes: {}, uiMap: {}, deacc: null })

export class Lingua {
  lang: Lang = 'ru'
  /** Русский подлинник под каждым абзацем. */
  ruUnder = false
  private readonly subs = new Set<() => void>()
  private book: BookDef | null = null
  private readonly data = new Map<TargetLang, LangData>()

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
    this.lang = isLang(lang) ? lang : 'ru'
    this.ruUnder = ruUnder
    const code = this.code ?? 'ru'
    document.documentElement.dataset.lang = code
    // язык страницы: прописные без ударений (по-гречески), переносы, чтение с экрана, шрифт
    document.documentElement.lang = code
    if (`${this.lang}/${ruUnder}` !== was) this.changed()
    // надписи книги (заглавие, подзаголовок, оглавление) — в данных книги: подгрузить сразу
    if (this.code) void this.want([])
  }

  /** Есть ли перевод книги на язык: переведена хотя бы одна глава. */
  offers(id: TargetLang): boolean {
    const src = this.book?.i18n?.[id]
    return !!src && !!this.book?.chapters.some((c) => src.has(c.id))
  }

  /** Языки, на которые книга переведена (для «Настроек»). */
  get offeredLangs(): LangDef[] {
    return LANGS.filter((l) => this.offers(l.id))
  }

  /** Книга предлагает хоть один язык для изучения. */
  get offered(): boolean {
    return LANGS.some((l) => this.offers(l.id))
  }

  /** Язык, на котором сейчас текст (null — по-русски). */
  get code(): TargetLang | null {
    return this.lang !== 'ru' && this.offers(this.lang) ? this.lang : null
  }

  /** Текст — на языке изучения (не по-русски). */
  get on(): boolean {
    return this.code !== null
  }

  /** Описание текущего языка изучения. */
  get def(): LangDef | null {
    const c = this.code
    return c ? LANG_BY_ID[c] : null
  }

  private get d(): LangData | null {
    const c = this.code
    if (!c) return null
    let d = this.data.get(c)
    if (!d) this.data.set(c, (d = emptyData()))
    return d
  }

  /** Надпись книги на языке изучения (заглавие, «три лица», описания глав…) или null. */
  uiText(ru: string): string | null {
    return this.d?.uiMap[ru] ?? null
  }

  /** У главы есть перевод на текущий язык. */
  hasChapter(id: string): boolean {
    const c = this.code
    return !!c && !!this.book?.i18n?.[c]?.has(id)
  }

  /** Подгрузить перевод глав (и имена с заголовками книги); по готовности экраны перерисуются. */
  want(ids: (string | null | undefined)[]): Promise<void> {
    const code = this.code
    const d = this.d
    const src = code ? this.book?.i18n?.[code] : undefined
    if (!code || !d || !src) return Promise.resolve()
    const jobs = ['book', ...ids]
      .filter((id): id is string => !!id && src.has(id) && !d.packs.has(id))
      .map((id) => {
        let p = d.pending.get(id)
        if (!p) {
          p = src
            .load(id)
            .then((pack) => {
              d.packs.set(id, pack)
              if (pack) merge(d, pack)
            })
            .catch((e) => {
              console.warn(`[${code}] перевод не загрузился`, id, e)
              d.packs.set(id, null)
            })
            .finally(() => {
              d.pending.delete(id)
              this.changed()
            })
          d.pending.set(id, p)
        }
        return p
      })
    return Promise.all(jobs).then(() => undefined)
  }

  /** Глава на экране: её перевод строки берётся первым — одна и та же русская строка в разных главах
   *  может быть переведена по-разному (по смыслу места), а общий словарь строк хранит первую загруженную. */
  chapter: string | null = null

  /** Перевод строки с разметкой подсказок (или null — показывать по-русски). */
  tr(ru: string): string | null {
    const d = this.d
    if (!d) return null
    const k = norm(ru)
    const own = this.chapter ? d.packs.get(this.chapter)?.lines[k] : undefined
    return own ?? d.lines.get(k) ?? null
  }

  /** Перевод без разметки — для подписей без подсказок (часы, ярлыки, уведомления); иначе русский. */
  text(ru: string): string {
    const t = this.tr(ru)
    return t ? plain(t) : ru
  }

  /** Имя говорящего для ярлыка (прописными; по-гречески — без ударений). */
  name(ru: string): string {
    const t = this.tr(ru)
    return t ? plain(t).toLocaleUpperCase(this.code ?? 'ru') : ru
  }

  /** Подсказка к слову: запись словаря и заметка «как запомнить» (к словарной форме). */
  lookup(word: string): (LexEntry & { note?: string }) | null {
    const code = this.code
    const d = this.d
    if (!code || !d) return null
    const k = lexFind(d.lex, d.deacc, word, code)
    if (!k) return null
    const ent = unpackLex(d.lex[k])
    const note = d.notes[noteKey(k, ent, code)]
    return note ? { ...ent, note } : ent
  }

  /**
   * Содержимое строки: на языке изучения — слова с подсказками, иначе — русский текст.
   * Возвращает и текст перевода без разметки (чтобы пометить абзац языком и подлинником).
   */
  nodes(ru: string): { nodes: Node[]; tl: string | null } {
    const t = this.tr(ru)
    if (!t) return { nodes: [document.createTextNode(typo(ru))], tl: null }
    return { nodes: trNodes(t), tl: plain(t) }
  }
}

function merge(d: LangData, pack: LangPack): void {
  for (const [k, v] of Object.entries(pack.lines)) if (!d.lines.has(k)) d.lines.set(k, v)
  for (const [k, v] of Object.entries(pack.lex)) if (!(k in d.lex)) d.lex[k] = v
  for (const [k, v] of Object.entries(pack.notes ?? {})) if (!(k in d.notes)) d.notes[k] = v
  for (const [k, v] of Object.entries(pack.ui ?? {})) if (!(norm(k) in d.uiMap)) d.uiMap[norm(k)] = v
  d.deacc = deaccentIndex(d.lex)
}

export const lingua = new Lingua()

const missing = new Set<string>()

/**
 * Надпись интерфейса: в режиме языка — на нём (словарь приложения ui-<язык>.ts, затем надписи книги
 * из её перевода), иначе как есть. `{имя}` в строке — подстановки: t('Глава {n}', { n: 'IV' }).
 */
export function t(ru: string, vars?: Record<string, string | number>): string {
  let s = ru
  const code = lingua.code
  if (code) {
    const tr = UI[code]?.[ru] ?? lingua.uiText(norm(ru))
    if (tr) s = tr
    else if (import.meta.env.DEV && !missing.has(code + ru)) {
      missing.add(code + ru)
      console.warn(`[${code}] нет перевода надписи:`, ru)
    }
  }
  return vars ? s.replace(/\{(\w+)\}/g, (_, k: string) => String(vars[k] ?? '')) : s
}

/** Строка перевода с разметкой → узлы: слова — <span class="w">, обороты с подсказкой — <span class="ph">. */
export function trNodes(markup: string): Node[] {
  const out: Node[] = []
  for (const seg of parseMarkup(markup)) {
    const kids = wordNodes(seg.t)
    if (seg.g) out.push(h('span', { class: 'ph', 'data-g': seg.g }, kids))
    else out.push(...kids)
  }
  return out
}

function wordNodes(s: string): Node[] {
  const code = lingua.code ?? 'el'
  const toks = tokens(s, code)
  return toks.map((tk, i) => {
    if (tk.word && isTarget(tk.t, code)) return h('span', { class: 'w' }, tk.t)
    let t = tk.t
    // короткое слово (артикль, частица) не отрывается от следующего; тире — от предыдущего
    const prev = toks[i - 1]
    if (prev?.word && [...prev.t].length <= 2 && /^ +$/.test(t)) t = ' '
    return document.createTextNode(t.replace(/ +—/g, ' —'))
  })
}

/** Пометить абзац: язык, подлинник (для «Абзац по-русски») и текст перевода (для «Произнести»). */
export function markPara(el: HTMLElement, ru: string, tl: string | null): HTMLElement {
  if (!tl) return el
  el.lang = lingua.code ?? 'ru'
  el.dataset.ru = ru
  el.dataset.tl = tl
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

    // голоса для «Произнести» система отдаёт не сразу — попросить заранее
    if ('speechSynthesis' in window) {
      speechSynthesis.getVoices()
      speechSynthesis.addEventListener?.('voiceschanged', () => speechSynthesis.getVoices())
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

  /** Голос для языка текста (есть не во всякой системе). */
  private voice(): SpeechSynthesisVoice | null {
    const def = lingua.def
    if (!def || !('speechSynthesis' in window)) return null
    const lc = (v: SpeechSynthesisVoice) => (v.lang ?? '').toLowerCase().replace('_', '-')
    const voices = speechSynthesis.getVoices()
    return voices.find((v) => lc(v) === def.speech.toLowerCase()) ?? voices.find((v) => lc(v).startsWith(def.id)) ?? null
  }

  private say(text: string): void {
    const def = lingua.def
    if (!def || !('speechSynthesis' in window)) return
    const u = new SpeechSynthesisUtterance(text)
    u.lang = def.speech
    const v = this.voice()
    if (v) u.voice = v
    u.rate = 0.85
    speechSynthesis.cancel()
    speechSynthesis.speak(u)
  }

  private show(w: HTMLElement, pin: boolean): void {
    this.cur?.classList.remove('on')
    this.cur = w
    this.pinned = pin
    const code = lingua.code ?? undefined
    const word = w.textContent ?? ''
    const ent = lingua.lookup(word)
    const ph = w.closest('.ph') as HTMLElement | null
    const para = w.closest('[data-ru]') as HTMLElement | null
    this.pop.innerHTML = ''
    // слово как в тексте и его перевод → разбор формы → словарная форма → оборот → «как запомнить»
    const rows = [
      h('div', { class: 'gl-head' }, h('b', { lang: code }, word), ent ? h('span', { class: 'gl-t' }, ent.gloss) : null),
      ent?.gram ? h('div', { class: 'gl-gram' }, ent.gram) : null,
      ent?.lemma
        ? h(
            'div',
            { class: 'gl-lem' },
            h('span', { class: 'gl-k' }, t('словарная форма')),
            h('span', { lang: code }, ent.lemma),
            ent.lemmaGloss ? ` — ${ent.lemmaGloss}` : '',
          )
        : null,
      ph ? h('div', { class: 'gl-ph' }, h('span', { lang: code }, `«${ph.textContent ?? ''}»`), ` — ${ph.dataset.g ?? ''}`) : null,
      ent?.note ? h('div', { class: 'gl-note' }, h('span', { class: 'gl-k' }, t('как запомнить')), ent.note) : null,
      !ent && !ph ? h('div', { class: 'gl-lem' }, t('в словаре нет')) : null,
    ]
    for (const r of rows) if (r) this.pop.append(r)
    if (pin) {
      const acts = h('div', { class: 'gl-acts' })
      if (this.voice()) {
        acts.append(h('button', { class: 'gl-b', type: 'button', onclick: () => this.say(ph?.textContent || word) }, '▶ ' + t('Слово')))
        if (para?.dataset.tl) acts.append(h('button', { class: 'gl-b', type: 'button', onclick: () => this.say(para.dataset.tl ?? '') }, '▶ ' + t('Абзац')))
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
