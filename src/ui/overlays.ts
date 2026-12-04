// Всё, что открывается поверх игры: заставка главы, итоги, записная книжка, меню.

import type { Game } from '../engine/game'
import { exportSave, importSave, loadSettings, saveSettings, type Settings } from '../engine/store'
import type { BookDef, ChapterDef, ChapterSummary, NoteData } from '../engine/types'
import { elNodes, lingua, markPara } from '../i18n/lingua'
import { h, portraitHtml, typo } from './dom'

/** Строка по-гречески (слова с подсказками) с мелким русским подлинником под ней — или по-русски. */
function bi(ru: string, cls = 'bi-ru'): Node[] {
  const t = lingua.tr(ru)
  if (!t) return [document.createTextNode(typo(ru))]
  return [h('span', { lang: 'el' }, elNodes(t)), h('span', { class: cls, lang: 'ru' }, typo(ru))]
}

export class Overlays {
  readonly el = h('div', { class: 'overlays' })
  private stack: { el: HTMLElement; dismissable: boolean; onClose?: () => void }[] = []

  get open(): boolean {
    return this.stack.length > 0
  }

  show(content: HTMLElement, opts: { dismissable?: boolean; cls?: string; onClose?: () => void } = {}): void {
    const dismissable = opts.dismissable ?? true
    const el = h('div', { class: `ovl ${opts.cls ?? ''}`, role: 'dialog', 'aria-modal': 'true' }, content)
    if (dismissable) {
      el.addEventListener('click', (e) => {
        if (e.target === el) this.close()
      })
    }
    this.stack.push({ el, dismissable, onClose: opts.onClose })
    this.el.append(el)
    const focusable = el.querySelector<HTMLElement>('[autofocus], button')
    focusable?.focus({ preventScroll: true })
  }

  close(): void {
    const top = this.stack.pop()
    if (!top) return
    top.el.classList.add('bye')
    window.setTimeout(() => top.el.remove(), 220)
    top.onClose?.()
  }

  closeAll(): void {
    while (this.stack.length) this.close()
  }

  /** Esc: закрыть верхнее окно, если его можно закрыть. */
  escape(): boolean {
    const top = this.stack[this.stack.length - 1]
    if (!top) return false
    if (top.dismissable) this.close()
    return true
  }
}

const sheet = (cls: string, ...kids: (Node | string | null | false)[]) => h('div', { class: `sheet ${cls}` }, ...kids)

const closeBtn = (ov: Overlays) =>
  h('button', { class: 'x', type: 'button', 'aria-label': 'Закрыть', onclick: () => ov.close() }, '×')

// ───────────── заставка главы ─────────────

export function chapterCard(ov: Overlays, ch: ChapterDef, onBegin: () => void): void {
  let gone = false
  const go = () => {
    if (gone) return
    gone = true
    ov.close()
    onBegin()
  }
  const card = h(
    'div',
    { class: 'card', onclick: go },
    h('div', { class: 'card-disc' }),
    h('div', { class: 'card-band' }, h('span', { lang: lingua.tr(ch.part) ? 'el' : null }, lingua.text(ch.part))),
    h('div', { class: 'card-num', 'aria-hidden': 'true' }, ch.num),
    h(
      'div',
      { class: 'card-text' },
      h('div', { class: 'card-kicker' }, `Глава ${ch.num}`),
      h('h1', { class: 'card-title' }, bi(ch.title, 'card-ru')),
      lingua.el && !lingua.hasChapter(ch.id)
        ? h('p', { class: 'card-note' }, 'Эта глава ещё не переведена на греческий — текст будет по-русски.')
        : null,
      h('button', { class: 'btn btn-red', type: 'button', autofocus: true }, 'Читать'),
    ),
  )
  ov.show(card, { dismissable: false, cls: 'ovl-card' })
}

// ───────────── итоги главы: сверка с романом ─────────────

export interface SummaryActions {
  next(): void
  toTitle(): void
  notebook(): void
}

export function chapterSummary(
  ov: Overlays,
  book: BookDef,
  game: Game,
  ch: ChapterDef,
  s: ChapterSummary,
  act: SummaryActions,
): void {
  const ok = s.decisions.filter((d) => d.ok).length
  const total = s.decisions.length
  const list = h('ol', { class: 'verify' })
  for (const d of s.decisions) {
    list.append(
      d.ok
        ? h('li', { class: 'ok' }, h('span', { class: 'mark' }, '✓'), h('div', null, h('p', { class: 'v-book' }, bi(d.canon))))
        : h(
            'li',
            { class: 'no' },
            h('span', { class: 'mark' }, '≠'),
            h(
              'div',
              null,
              h('p', { class: 'v-you' }, h('b', null, 'Вы: '), bi(d.pick)),
              h('p', { class: 'v-book' }, h('b', null, 'В романе: '), bi(d.canon)),
            ),
          ),
    )
  }
  const upcoming = book.upcoming[0]
  const body = sheet(
    'summary',
    h('div', { class: 'kicker' }, `Глава ${ch.num} прочитана`),
    h('h2', null, bi(ch.title, 'card-ru')),
    h(
      'div',
      { class: 'score' },
      h('div', { class: 'score-n' }, `${ok}`, h('small', null, `/${total}`)),
      h(
        'div',
        { class: 'score-t' },
        h('b', null, 'Сверка с романом'),
        h(
          'span',
          null,
          total === 0
            ? 'В этой главе решений не было.'
            : ok === total
              ? 'Слово в слово: вы вели героя точно так, как написано у Ильфа и Петрова.'
              : 'Столько раз вы поступили в точности как герой книги. Ниже — где и как разошлись.',
        ),
      ),
    ),
    total ? list : null,
    h(
      'div',
      { class: 'sum-row' },
      h('div', { class: 'sum-notes' }, h('b', null, `${s.notesFound} из ${s.notesTotal}`), ' записей главы — в записной книжке'),
      h('button', { class: 'btn btn-line', type: 'button', onclick: () => act.notebook() }, 'Открыть книжку'),
    ),
    metersBlock(book, game),
    s.hasNext
      ? null
      : upcoming
        ? h('div', { class: 'tbc' }, h('b', null, 'Продолжение следует'), h('span', null, `Глава ${upcoming.num}. ${upcoming.title} — в работе.`))
        : // последняя глава книги: продолжения нет
          h('div', { class: 'tbc' }, h('b', null, 'Конец романа'), h('span', null, `«${book.title}» прочитаны до последней строки.`)),
    h(
      'div',
      { class: 'sheet-actions' },
      s.hasNext
        ? h('button', { class: 'btn btn-red', type: 'button', autofocus: true, onclick: () => act.next() }, 'Следующая глава →')
        : null,
      h('button', { class: 'btn', type: 'button', onclick: () => act.toTitle() }, 'На заставку'),
    ),
  )
  ov.show(body, { dismissable: false, cls: 'ovl-summary' })
}

function metersBlock(book: BookDef, game: Game): HTMLElement | null {
  if (!book.meters.length) return null
  const max = Math.max(4, ...book.meters.map((m) => game.meterValue(m.id)))
  return h(
    'div',
    { class: 'meters' },
    h('div', { class: 'meters-h' }, 'Три лица Ипполита Матвеевича'),
    book.meters.map((m) => {
      const locked = !!m.hidden && !game.unlocked.includes(m.id)
      const v = game.meterValue(m.id)
      return h(
        'div',
        { class: 'meter' + (locked ? ' locked' : '') },
        h('div', { class: 'meter-name' }, locked ? '? ? ?' : m.name),
        h('div', { class: 'meter-bar' }, h('i', { style: `width:${locked ? 0 : Math.round((v / max) * 100)}%` })),
        h('div', { class: 'meter-hint' }, locked ? 'Ещё не проснулось.' : m.hint),
      )
    }),
  )
}

// ───────────── записная книжка ─────────────

export function notebook(ov: Overlays, book: BookDef, game: Game): void {
  const notes = Object.values(game.notes)
  const total = game.notesTotal()
  let active = book.noteCategories.find((c) => notes.some((n) => n.cat === c.id))?.id ?? book.noteCategories[0].id
  const tabs = h('div', { class: 'tabs', role: 'tablist' })
  const list = h('div', { class: 'notes' })

  const chapterName = (id: string) => {
    const ch = book.chapters.find((c) => c.id === id)
    return ch ? `Глава ${ch.num}` : ''
  }
  const renderNote = (n: NoteData) =>
    h(
      'article',
      { class: 'note' },
      h('h3', null, bi(n.title)),
      n.text.map((t) => {
        const tr = lingua.nodes(t)
        return markPara(h('p', null, tr.nodes), t, tr.el)
      }),
      h('div', { class: 'note-src' }, chapterName(n.ch)),
    )
  const draw = () => {
    tabs.innerHTML = ''
    for (const c of book.noteCategories) {
      const count = notes.filter((n) => n.cat === c.id).length
      tabs.append(
        h(
          'button',
          {
            class: 'tab' + (c.id === active ? ' on' : ''),
            type: 'button',
            role: 'tab',
            onclick: () => {
              active = c.id
              draw()
            },
          },
          c.name,
          h('sup', null, String(count)),
        ),
      )
    }
    list.innerHTML = ''
    const mine = notes.filter((n) => n.cat === active)
    if (!mine.length) {
      list.append(h('p', { class: 'empty' }, 'Здесь пока пусто. Осматривайтесь по сторонам: всё, что описано в романе, можно найти и записать.'))
    } else if (active === 'фразы') {
      list.append(h('ul', { class: 'phrases' }, mine.map((n) => h('li', null, h('b', null, bi(n.title)), h('span', null, chapterName(n.ch))))))
    } else {
      for (const n of mine) list.append(renderNote(n))
    }
    list.scrollTop = 0
  }
  draw()
  // по-гречески: перевод записей из прошлых глав подгружается — перерисовать, когда придёт
  const off = lingua.subscribe(draw)
  void lingua.want([...new Set(notes.map((n) => n.ch))])

  const hero = book.speakers.ipp
  ov.show(
    sheet(
      'notebook',
      closeBtn(ov),
      h(
        'div',
        { class: 'nb-head' },
        hero?.portrait ? h('div', { class: 'nb-pic', html: portraitHtml('ipp', hero.portrait) }) : null,
        h(
          'div',
          null,
          h('div', { class: 'kicker' }, 'Записная книжка'),
          h('h2', null, `Собрано ${notes.length} из ${total}`),
          h('p', { class: 'nb-sub' }, 'Люди, места и вещи — словами Ильфа и Петрова.'),
        ),
      ),
      metersBlock(book, game),
      tabs,
      list,
    ),
    { cls: 'ovl-notebook', onClose: off },
  )
}

// ───────────── оглавление ─────────────

export function chapters(
  ov: Overlays,
  book: BookDef,
  info: { done: string[]; current: string | null },
  onPick: (ch: ChapterDef) => void,
): void {
  const items: HTMLElement[] = []
  let part = ''
  book.chapters.forEach((ch) => {
    if (ch.part !== part) {
      part = ch.part
      items.push(h('li', { class: 'toc-part' }, part))
    }
    const done = info.done.includes(ch.id)
    items.push(
      h(
        'li',
        null,
        h(
          'button',
          { class: 'toc-item' + (ch.id === info.current ? ' cur' : ''), type: 'button', onclick: () => onPick(ch) },
          h('span', { class: 'toc-num' }, ch.num),
          h(
            'span',
            { class: 'toc-main' },
            h('span', { class: 'toc-title' }, typo(ch.title), lingua.el && lingua.hasChapter(ch.id) ? h('span', { class: 'toc-el', title: 'Переведена на греческий' }, 'ελ') : null),
            ch.desc ? h('span', { class: 'toc-desc' }, typo(ch.desc)) : null,
          ),
          h('span', { class: 'toc-state' }, done ? 'прочитана' : ch.id === info.current ? 'читается' : 'читать'),
        ),
      ),
    )
  })
  for (const u of book.upcoming) {
    items.push(
      h(
        'li',
        null,
        h(
          'button',
          { class: 'toc-item soon', type: 'button', disabled: true },
          h('span', { class: 'toc-num' }, u.num),
          h('span', { class: 'toc-main' }, h('span', { class: 'toc-title' }, typo(u.title)), u.desc ? h('span', { class: 'toc-desc' }, typo(u.desc)) : null),
          h('span', { class: 'toc-state' }, 'скоро'),
        ),
      ),
    )
  }
  ov.show(sheet('toc', closeBtn(ov), h('div', { class: 'kicker' }, book.title), h('h2', null, 'Выбрать главу'), h('ul', { class: 'toc-list' }, items)))
}

// ───────────── меню и настройки ─────────────

export interface MenuActions {
  resume(): void
  save(): void
  load(): void
  chapters(): void
  notebook(): void
  settings(): void
  about(): void
  toTitle(): void
}

export function applySettings(s: Settings): void {
  document.documentElement.dataset.text = s.textSize
  lingua.set(s.lang, s.ruUnder)
}

/** Переключатель «Русский / Ελληνικά» и «подлинник под абзацами» (для меню и заставки). */
export function langControls(onChange?: () => void): HTMLElement | null {
  if (!lingua.offered) return null
  const settings = loadSettings()
  const box = h('div', { class: 'lang-set' })
  const draw = () => {
    box.innerHTML = ''
    const seg = h('div', { class: 'seg', role: 'group', 'aria-label': 'Язык текста' })
    for (const [id, label] of [
      ['ru', 'Русский'],
      ['el', 'Ελληνικά'],
    ] as const) {
      seg.append(
        h(
          'button',
          {
            class: 'seg-b seg-w' + (settings.lang === id ? ' on' : ''),
            type: 'button',
            lang: id,
            'aria-pressed': settings.lang === id ? 'true' : 'false',
            onclick: () => {
              settings.lang = id
              saveSettings(settings)
              applySettings(settings)
              draw()
              onChange?.()
            },
          },
          label,
        ),
      )
    }
    box.append(h('div', { class: 'set-row' }, h('span', null, 'Язык текста'), seg))
    if (settings.lang === 'ru') {
      box.append(h('p', { class: 'set-hint' }, 'Ελληνικά — текст романа на новогреческом с подсказками к каждому слову: для тех, кто учит греческий.'))
    }
    if (settings.lang === 'el') {
      const cb = h('input', { type: 'checkbox' }) as HTMLInputElement
      cb.checked = settings.ruUnder
      cb.addEventListener('change', () => {
        settings.ruUnder = cb.checked
        saveSettings(settings)
        applySettings(settings)
      })
      box.append(
        h('label', { class: 'set-chk' }, cb, h('span', null, 'Русский подлинник под каждым абзацем')),
        h(
          'p',
          { class: 'set-hint' },
          'Для изучения греческого: наведите мышь на слово — появится перевод; на телефоне коснитесь слова. ' +
            'В подсказке — словарная форма, «Абзац по-русски» и, если в системе есть греческий голос, «Произнести».',
        ),
      )
    }
  }
  draw()
  return box
}

export function menu(ov: Overlays, book: BookDef, act: MenuActions): void {
  const item = (label: string, fn: () => void, cls = '') =>
    h('button', { class: `menu-item ${cls}`, type: 'button', onclick: fn }, label)

  ov.show(
    sheet(
      'menu',
      closeBtn(ov),
      h('div', { class: 'kicker' }, 'Меню'),
      h('h2', null, book.title),
      h(
        'nav',
        { class: 'menu-list' },
        item('Продолжить чтение', act.resume, 'main'),
        item('Сохранить', act.save),
        item('Загрузить', act.load),
        item('Выбрать главу', act.chapters),
        item('Записная книжка', act.notebook),
        item(lingua.offered ? 'Настройки · ' + 'Ελληνικά'.toLocaleUpperCase('el') : 'Настройки', act.settings),
        item('Об игре', act.about),
        item('На заставку', act.toTitle),
      ),
    ),
    { cls: 'ovl-menu' },
  )
}

// ───────────── настройки: размер текста, язык ─────────────

export function settingsSheet(ov: Overlays): void {
  const settings = loadSettings()
  const sizes: [Settings['textSize'], string][] = [
    ['s', 'А'],
    ['m', 'А'],
    ['l', 'А'],
  ]
  const sizeRow = h('div', { class: 'seg', role: 'group', 'aria-label': 'Размер текста' })
  const drawSizes = () => {
    sizeRow.innerHTML = ''
    for (const [id, label] of sizes) {
      sizeRow.append(
        h(
          'button',
          {
            class: `seg-b sz-${id}` + (settings.textSize === id ? ' on' : ''),
            type: 'button',
            onclick: () => {
              settings.textSize = id
              saveSettings(settings)
              applySettings(settings)
              drawSizes()
            },
          },
          label,
        ),
      )
    }
  }
  drawSizes()

  ov.show(
    sheet(
      'settings',
      closeBtn(ov),
      h('div', { class: 'kicker' }, 'Настройки'),
      h('h2', null, 'Как читать'),
      h('div', { class: 'set-row' }, h('span', null, 'Размер текста'), sizeRow),
      langControls(),
      h('div', { class: 'sheet-actions' }, h('button', { class: 'btn btn-red', type: 'button', onclick: () => ov.close() }, 'Готово')),
    ),
    { cls: 'ovl-menu' },
  )
}

// ───────────── сохранить и загрузить ─────────────

/** Прогресс сохранён: показать ключ для другого браузера. */
export function saveDialog(ov: Overlays, book: BookDef): void {
  const area = h('textarea', { class: 'code', rows: '4', readonly: true, spellcheck: 'false', 'aria-label': 'Ключ сохранения' })
  area.value = '…'
  const status = h('div', { class: 'code-status', 'aria-live': 'polite' })
  let key = ''
  const copy = async () => {
    if (!key) return
    try {
      await navigator.clipboard.writeText(key)
      status.textContent = 'Ключ скопирован.'
    } catch {
      area.focus()
      area.select()
      status.textContent = 'Выделите ключ и скопируйте его.'
    }
  }
  area.addEventListener('focus', () => area.select())
  void exportSave(book.id).then((k) => {
    key = k ?? ''
    area.value = key || 'Сохранения пока нет — сначала начните читать.'
  })
  ov.show(
    sheet(
      'save',
      closeBtn(ov),
      h('div', { class: 'kicker' }, 'Сохранение'),
      h('h2', null, 'Прогресс сохранён'),
      h('p', null, 'Прогресс сохранён в этом браузере: вернуться к нему можно кнопкой «Продолжить».'),
      h('p', null, 'Чтобы открыть его в другом браузере или на другом устройстве, нажмите там на заставке «Загрузить» и вставьте этот ключ:'),
      area,
      h(
        'div',
        { class: 'sheet-actions' },
        h('button', { class: 'btn btn-red', type: 'button', autofocus: true, onclick: () => void copy() }, 'Скопировать ключ'),
        h('button', { class: 'btn', type: 'button', onclick: () => ov.close() }, 'Готово'),
      ),
      status,
    ),
    { cls: 'ovl-save' },
  )
}

/** Вставить ключ сохранения из другого браузера. */
export function loadDialog(ov: Overlays, book: BookDef, hasSave: boolean, onLoaded: () => void): void {
  const area = h('textarea', { class: 'code', rows: '4', placeholder: 'Вставьте сюда ключ сохранения…', spellcheck: 'false', autofocus: true, 'aria-label': 'Ключ сохранения' })
  const status = h('div', { class: 'code-status', 'aria-live': 'polite' })
  const go = async () => {
    if (!area.value.trim()) {
      status.textContent = 'Сначала вставьте ключ.'
      return
    }
    status.textContent = 'Загружаем…'
    if (await importSave(book.id, area.value)) {
      status.textContent = 'Прогресс загружен.'
      onLoaded()
    } else status.textContent = 'Ключ не подошёл: проверьте, что он скопирован целиком.'
  }
  ov.show(
    sheet(
      'load',
      closeBtn(ov),
      h('div', { class: 'kicker' }, 'Загрузка'),
      h('h2', null, 'Загрузить прогресс'),
      h('p', null, 'Вставьте ключ, который показала кнопка «Сохранить» в другом браузере.'),
      hasSave ? h('p', { class: 'fine' }, 'Прогресс, сохранённый в этом браузере, будет заменён.') : null,
      area,
      h(
        'div',
        { class: 'sheet-actions' },
        h('button', { class: 'btn btn-red', type: 'button', onclick: () => void go() }, 'Загрузить'),
        h('button', { class: 'btn', type: 'button', onclick: () => ov.close() }, 'Отмена'),
      ),
      status,
    ),
    { cls: 'ovl-load' },
  )
}

export function about(ov: Overlays, book: BookDef): void {
  ov.show(
    sheet(
      'about',
      closeBtn(ov),
      h('div', { class: 'kicker' }, 'Об игре'),
      h('h2', null, `${book.title} — живая книга`),
      h(
        'p',
        null,
        `Это роман ${book.authorsGen} (${book.year}), который можно не только читать, но и проживать: отвечать за героя, ` +
          'осматривать его комнату, улицу и службу, расспрашивать встречных.',
      ),
      h('h3', null, 'Как читать'),
      h(
        'ul',
        { class: 'legend' },
        h('li', null, h('span', { class: 'lg lg-book' }, 'Прямой чёрный текст'), ' — дословные цитаты из романа. Таких здесь подавляющее большинство.'),
        h('li', null, h('span', { class: 'lg lg-game' }, 'Курсив с отбивкой'), ' — короткие связки, дописанные для игры там, где вы свернули с книжной дороги.'),
        h('li', null, h('span', { class: 'lg lg-stamp' }, 'как в романе'), ' — штамп на ваших решениях. В конце главы — полная сверка с книгой.'),
        h('li', null, h('span', { class: 'lg lg-hot' }), ' — предмет на картинке, который можно осмотреть. Всё осмотренное попадает в записную книжку.'),
      ),
      h('h3', null, 'Текст'),
      h(
        'p',
        null,
        'Текст печатается по изданию: И. Ильф, Е. Петров. Собрание сочинений, т. 1. М.: ГИХЛ, 1961 ' +
          '(электронная публикация — Викитека). Роман находится в общественном достоянии. ' +
          'Каждая строка сценария автоматически сверяется с этим текстом при сборке игры.',
      ),
      lingua.offered ? h('h3', null, 'Греческий язык') : null,
      lingua.offered
        ? h(
            'p',
            null,
            'В настройках («Меню» → «Настройки» или кнопка «Настройки» на заставке) текст можно переключить на новогреческий — для тех, кто учит язык. Наведите мышь на слово (на телефоне — коснитесь), ' +
              'и появится его перевод в этом месте, разбор формы (время, лицо, падеж, род, число), словарная форма (у глагола — 1-е лицо: ' +
              'инфинитива в греческом нет) и «как запомнить» — русские слова того же корня, этимология, Кипр. Щелчок закрепляет подсказку, в ней — подлинник абзаца по-русски и, ' +
              'если в системе есть греческий голос, произношение. Перевод на греческий сделан для этой игры — это не издательский перевод; ' +
              'дословно сверяется с романом только русский текст.',
          )
        : null,
      h('h3', null, 'Управление'),
      h('p', null, 'Пробел или касание — дальше. Цифры — варианты ответа. N — записная книжка, S — сохранить, Esc — меню. Картинку можно двигать.'),
      h('h3', null, 'Сохранение'),
      h(
        'p',
        null,
        'Игра сохраняется сама на каждом шаге — в этом браузере. Кнопка «Сохранить» показывает ключ: вставьте его через «Загрузить» в другом браузере или на телефоне, и чтение продолжится с того же места. Любую вышедшую главу можно открыть через «Выбрать главу».',
      ),
      h(
        'p',
        { class: 'fine' },
        'Сделано на ink (inkle) и inkjs. Шрифты — Old Standard TT и Oswald (SIL Open Font License). Прогресс хранится в вашем браузере.',
      ),
    ),
  )
}

export function confirm(ov: Overlays, title: string, text: string, yes: string, onYes: () => void): void {
  ov.show(
    sheet(
      'confirm',
      h('h2', null, title),
      h('p', null, text),
      h(
        'div',
        { class: 'sheet-actions' },
        h(
          'button',
          {
            class: 'btn btn-red',
            type: 'button',
            onclick: () => {
              ov.close()
              onYes()
            },
          },
          yes,
        ),
        h('button', { class: 'btn', type: 'button', autofocus: true, onclick: () => ov.close() }, 'Отмена'),
      ),
    ),
    { cls: 'ovl-confirm' },
  )
}
