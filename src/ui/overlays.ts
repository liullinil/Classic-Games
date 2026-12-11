// Всё, что открывается поверх игры: заставка главы, итоги, записная книжка, меню.

import type { Game } from '../engine/game'
import { importSave, loadSettings, updateSettings, type Settings } from '../engine/store'
import { payloadFrom } from '../engine/transfer'
import { qrSvg } from './qr'
import type { BookDef, ChapterDef, ChapterSummary, NoteData } from '../engine/types'
import { LANG_BY_ID, type Lang } from '../i18n/langs'
import { lingua, markPara, t, trNodes } from '../i18n/lingua'
import { h, portraitHtml, typo } from './dom'

/** Строка на языке изучения (слова с подсказками) с мелким русским подлинником под ней — или по-русски. */
function bi(ru: string, cls = 'bi-ru'): Node[] {
  const tr = lingua.tr(ru)
  if (!tr) return [document.createTextNode(typo(ru))]
  const el = h('span', { lang: lingua.code }, trNodes(tr))
  // русский подлинник мелко — только если он включён в настройках; иначе всё на языке изучения
  return lingua.ruUnder ? [el, h('span', { class: cls, lang: 'ru' }, typo(ru))] : [el]
}

/** Надпись книги (описание главы и т. п.): на языке изучения — как есть, по-русски — с неразрывными пробелами. */
const ui = (ru: string) => (lingua.on ? t(ru) : typo(ru))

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
  h('button', { class: 'x', type: 'button', 'aria-label': t('Закрыть'), onclick: () => ov.close() }, '×')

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
    h('div', { class: 'card-band' }, h('span', { lang: lingua.tr(ch.part) ? lingua.code : null }, lingua.text(ch.part))),
    h('div', { class: 'card-num', 'aria-hidden': 'true' }, ch.num),
    h(
      'div',
      { class: 'card-text' },
      h('div', { class: 'card-kicker' }, t('Глава {n}', { n: ch.num })),
      h('h1', { class: 'card-title' }, bi(ch.title, 'card-ru')),
      lingua.on && !lingua.hasChapter(ch.id)
        ? h('p', { class: 'card-note' }, t('Эта глава ещё не переведена — текст будет по-русски.'))
        : null,
      h('button', { class: 'btn btn-red', type: 'button', autofocus: true }, t('Читать')),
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
              h('p', { class: 'v-you' }, h('b', null, t('Вы:') + ' '), bi(d.pick)),
              h('p', { class: 'v-book' }, h('b', null, t('В романе:') + ' '), bi(d.canon)),
            ),
          ),
    )
  }
  const upcoming = book.upcoming[0]
  const body = sheet(
    'summary',
    h('div', { class: 'kicker' }, t('Глава {n} прочитана', { n: ch.num })),
    h('h2', null, bi(ch.title, 'card-ru')),
    h(
      'div',
      { class: 'score' },
      h('div', { class: 'score-n' }, `${ok}`, h('small', null, `/${total}`)),
      h(
        'div',
        { class: 'score-t' },
        h('b', null, t('Сверка с романом')),
        h(
          'span',
          null,
          total === 0
            ? t('В этой главе решений не было.')
            : ok === total
              ? t('Слово в слово: вы вели героя точно так, как написано у Ильфа и Петрова.')
              : t('Столько раз вы поступили в точности как герой книги. Ниже — где и как разошлись.'),
        ),
      ),
    ),
    total ? list : null,
    h(
      'div',
      { class: 'sum-row' },
      h('div', { class: 'sum-notes' }, h('b', null, t('{a} из {b}', { a: s.notesFound, b: s.notesTotal })), ' ' + t('записей главы — в записной книжке')),
      h('button', { class: 'btn btn-line', type: 'button', onclick: () => act.notebook() }, t('Открыть книжку')),
    ),
    metersBlock(book, game),
    s.hasNext
      ? null
      : upcoming
        ? h('div', { class: 'tbc' }, h('b', null, t('Продолжение следует')), h('span', null, t('Глава {n}. {title} — в работе.', { n: upcoming.num, title: lingua.text(upcoming.title) })))
        : // последняя глава книги: продолжения нет
          h('div', { class: 'tbc' }, h('b', null, t('Конец романа')), h('span', null, t('«{title}» прочитаны до последней строки.', { title: t(book.title) }))),
    h(
      'div',
      { class: 'sheet-actions' },
      s.hasNext
        ? h('button', { class: 'btn btn-red', type: 'button', autofocus: true, onclick: () => act.next() }, t('Следующая глава →'))
        : null,
      h('button', { class: 'btn', type: 'button', onclick: () => act.toTitle() }, t('На заставку')),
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
    h('div', { class: 'meters-h' }, t('Три лица Ипполита Матвеевича')),
    book.meters.map((m) => {
      const locked = !!m.hidden && !game.unlocked.includes(m.id)
      const v = game.meterValue(m.id)
      return h(
        'div',
        { class: 'meter' + (locked ? ' locked' : '') },
        h('div', { class: 'meter-name' }, locked ? '? ? ?' : t(m.name)),
        h('div', { class: 'meter-bar' }, h('i', { style: `width:${locked ? 0 : Math.round((v / max) * 100)}%` })),
        h('div', { class: 'meter-hint' }, locked ? t('Ещё не проснулось.') : t(m.hint)),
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
    return ch ? t('Глава {n}', { n: ch.num }) : ''
  }
  const renderNote = (n: NoteData) =>
    h(
      'article',
      { class: 'note' },
      h('h3', null, bi(n.title)),
      n.text.map((line) => {
        const tr = lingua.nodes(line)
        return markPara(h('p', null, tr.nodes), line, tr.tl)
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
          t(c.name),
          h('sup', null, String(count)),
        ),
      )
    }
    list.innerHTML = ''
    const mine = notes.filter((n) => n.cat === active)
    if (!mine.length) {
      list.append(h('p', { class: 'empty' }, t('Здесь пока пусто. Осматривайтесь по сторонам: всё, что описано в романе, можно найти и записать.')))
    } else if (active === 'фразы') {
      list.append(h('ul', { class: 'phrases' }, mine.map((n) => h('li', null, h('b', null, bi(n.title)), h('span', null, chapterName(n.ch))))))
    } else {
      for (const n of mine) list.append(renderNote(n))
    }
    list.scrollTop = 0
  }
  draw()
  // на языке изучения: перевод записей из прошлых глав подгружается — перерисовать, когда придёт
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
          h('div', { class: 'kicker' }, t('Записная книжка')),
          h('h2', null, t('Собрано {n} из {total}', { n: notes.length, total })),
          h('p', { class: 'nb-sub' }, t('Люди, места и вещи — словами Ильфа и Петрова.')),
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
      items.push(h('li', { class: 'toc-part' }, lingua.text(part)))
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
            h('span', { class: 'toc-title', lang: lingua.tr(ch.title) ? lingua.code : null }, lingua.tr(ch.title) ? lingua.text(ch.title) : typo(ch.title)),
            ch.desc ? h('span', { class: 'toc-desc' }, ui(ch.desc)) : null,
          ),
          h('span', { class: 'toc-state' }, done ? t('прочитана') : ch.id === info.current ? t('читается') : t('читать')),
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
          h('span', { class: 'toc-main' }, h('span', { class: 'toc-title' }, lingua.tr(u.title) ? lingua.text(u.title) : typo(u.title)), u.desc ? h('span', { class: 'toc-desc' }, ui(u.desc)) : null),
          h('span', { class: 'toc-state' }, t('скоро')),
        ),
      ),
    )
  }
  ov.show(sheet('toc', closeBtn(ov), h('div', { class: 'kicker' }, t(book.title)), h('h2', null, t('Выбрать главу')), h('ul', { class: 'toc-list' }, items)))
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

/** Язык текста (русский или язык для изучения) и «русский подлинник под абзацами» — для окна «Настройки». */
export function langControls(onChange?: () => void): HTMLElement | null {
  if (!lingua.offered) return null
  const box = h('div', { class: 'lang-set' })
  const draw = () => {
    // всегда то, что записано сейчас: размер текста мог поменяться в том же окне
    const settings = loadSettings()
    const cur: Lang = lingua.code ?? 'ru'
    box.innerHTML = ''
    const seg = h('div', { class: 'seg seg-langs', role: 'group', 'aria-label': t('Язык текста') })
    const opts: [Lang, string][] = [['ru', 'Русский'], ...lingua.offeredLangs.map((l): [Lang, string] => [l.id, l.native])]
    for (const [id, label] of opts) {
      seg.append(
        h(
          'button',
          {
            class: 'seg-b seg-w' + (cur === id ? ' on' : ''),
            type: 'button',
            lang: id,
            'aria-pressed': cur === id ? 'true' : 'false',
            onclick: () => {
              applySettings(updateSettings({ lang: id }))
              draw()
              onChange?.()
            },
          },
          label,
        ),
      )
    }
    box.append(h('div', { class: 'set-row set-langs' }, h('span', null, t('Язык текста')), seg))
    if (!lingua.on) {
      box.append(h('p', { class: 'set-hint' }, 'Другие языки — для тех, кто их учит: текст романа на выбранном языке, у каждого слова — подсказка по-русски.'))
    } else {
      const cb = h('input', { type: 'checkbox' }) as HTMLInputElement
      cb.checked = settings.ruUnder
      cb.addEventListener('change', () => applySettings(updateSettings({ ruUnder: cb.checked })))
      box.append(
        h('label', { class: 'set-chk' }, cb, h('span', null, t('Русский подлинник под каждым абзацем'))),
        h(
          'p',
          { class: 'set-hint' },
          t(
            'Для изучения языка: наведите мышь на слово — появится перевод; на телефоне коснитесь слова. ' +
              'В подсказке — разбор формы, словарная форма, «как запомнить», «Абзац по-русски» и, если в системе есть голос для этого языка, «Произнести». ' +
              'Дальше — кнопкой под текстом: касания текста — только для перевода.',
          ),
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
      h('div', { class: 'kicker' }, t('Меню')),
      h('h2', null, t(book.title)),
      h(
        'nav',
        { class: 'menu-list' },
        item(t('Продолжить чтение'), act.resume, 'main'),
        item(t('Перенос прогресса'), act.save),
        item(t('Загрузить'), act.load),
        item(t('Выбрать главу'), act.chapters),
        item(t('Записная книжка'), act.notebook),
        item(lingua.offered && !lingua.on ? 'Настройки · ' + lingua.offeredLangs.map((l) => l.short).join(' · ') : t('Настройки'), act.settings),
        item(t('Об игре'), act.about),
        item(t('На заставку'), act.toTitle),
      ),
    ),
    { cls: 'ovl-menu' },
  )
}

// ───────────── настройки: размер текста, язык ─────────────

export function settingsSheet(ov: Overlays): void {
  const sizes: [Settings['textSize'], string][] = [
    ['s', 'А'],
    ['m', 'А'],
    ['l', 'А'],
  ]
  const sizeRow = h('div', { class: 'seg', role: 'group', 'aria-label': t('Размер текста') })
  const drawSizes = () => {
    const current = loadSettings().textSize
    sizeRow.innerHTML = ''
    for (const [id, label] of sizes) {
      sizeRow.append(
        h(
          'button',
          {
            class: `seg-b sz-${id}` + (current === id ? ' on' : ''),
            type: 'button',
            onclick: () => {
              // только размер: язык, выбранный в этом же окне, не затирается
              applySettings(updateSettings({ textSize: id }))
              drawSizes()
            },
          },
          lingua.def?.sample ?? label,
        ),
      )
    }
  }
  drawSizes()

  ov.show(
    sheet(
      'settings',
      closeBtn(ov),
      h('div', { class: 'kicker' }, t('Настройки')),
      h('h2', null, t('Как читать')),
      h('div', { class: 'set-row' }, h('span', null, t('Размер текста')), sizeRow),
      // язык сменился — окно перерисовывается на новом языке
      langControls(() => {
        ov.close()
        settingsSheet(ov)
      }),
      h('div', { class: 'sheet-actions' }, h('button', { class: 'btn btn-red', type: 'button', onclick: () => ov.close() }, t('Готово'))),
    ),
    { cls: 'ovl-menu' },
  )
}

// ───────────── перенос прогресса: QR-код и ссылка ─────────────

const SIZE_NAMES: Record<Settings['textSize'], string> = { s: 'мелкий', m: 'средний', l: 'крупный' }

/**
 * Перенос прогресса на другое устройство: QR-код — главный путь, ссылка — запасной.
 * `make` готовит ссылку (для старой игры — с переигрыванием по решениям, поэтому асинхронно); null — прогресса нет.
 */
export function saveDialog(ov: Overlays, bookTitle: string, make: () => Promise<{ link: string; restart: boolean } | null>): void {
  const qrBox = h('div', { class: 'qr-box' }, h('div', { class: 'qr-wait' }, t('Готовим код…')))
  const field = h('input', { class: 'link', type: 'text', readonly: true, spellcheck: 'false', 'aria-label': t('Ссылка с прогрессом') }) as HTMLInputElement
  const status = h('div', { class: 'code-status', 'aria-live': 'polite' })
  const note = h('p', { class: 'fine' })
  const sendPart = h('div', { class: 'send' })
  let link = ''
  const copy = async () => {
    if (!link) return
    try {
      await navigator.clipboard.writeText(link)
      status.textContent = t('Ссылка скопирована — отправьте её себе.')
    } catch {
      field.focus()
      field.select()
      status.textContent = t('Выделите ссылку и скопируйте её.')
    }
  }
  const share = async () => {
    if (!link) return
    try {
      await navigator.share({ title: t('{title} — мой прогресс', { title: t(bookTitle) }), url: link })
    } catch {
      /* отменили */
    }
  }
  field.addEventListener('focus', () => field.select())
  sendPart.append(
    h('p', { class: 'link-label' }, t('Или отправьте себе ссылку:')),
    field,
    h(
      'div',
      { class: 'sheet-actions' },
      h('button', { class: 'btn btn-red', type: 'button', onclick: () => void copy() }, t('Скопировать ссылку')),
      typeof navigator.share === 'function' ? h('button', { class: 'btn', type: 'button', onclick: () => void share() }, t('Поделиться')) : null,
      h('button', { class: 'btn', type: 'button', onclick: () => ov.close() }, t('Готово')),
    ),
  )
  const lead = h('p', null, t('Прогресс и так сохраняется сам — в этом браузере. Чтобы читать дальше на телефоне или другом компьютере, наведите на код его камеру:'))
  const fine = h('p', { class: 'fine' }, t('Откроется игра и спросит, перенести ли прогресс: прочитанные главы, место в тексте, записную книжку, решения и настройки — язык и размер текста.'))
  void make()
    .then((r) => {
      qrBox.innerHTML = ''
      if (!r) {
        // на этом устройстве прогресса нет: объяснить, как перенести его сюда
        qrBox.remove()
        fine.remove()
        sendPart.remove()
        lead.textContent = t('На этом устройстве прогресса пока нет.')
        note.textContent = t('Чтобы перенести его сюда с другого устройства, откройте там «Перенос прогресса» и наведите на QR-код камеру этого устройства — или вставьте ссылку в «Загрузить».')
        note.after(h('div', { class: 'sheet-actions' }, h('button', { class: 'btn btn-red', type: 'button', onclick: () => ov.close() }, t('Готово'))))
        return
      }
      link = r.link
      field.value = link
      qrBox.append(qrSvg(link, t('QR-код: ссылка на игру с вашим прогрессом')))
      if (r.restart) {
        note.textContent = t(
          'Текущая глава на другом устройстве начнётся сначала: эта игра начата до обновления, в котором выборы внутри главы стали записываться. Прочитанные главы, записная книжка и решения перенесутся.',
        )
      }
    })
    .catch((e) => {
      console.warn('[перенос]', e)
      qrBox.innerHTML = ''
      qrBox.append(h('div', { class: 'qr-wait' }, t('Не получилось подготовить перенос.')))
    })
  ov.show(
    sheet(
      'save',
      closeBtn(ov),
      h('div', { class: 'kicker' }, t('Перенос прогресса')),
      h('h2', null, t('Перенести на другое устройство')),
      lead,
      qrBox,
      fine,
      note,
      sendPart,
      status,
    ),
    { cls: 'ovl-save' },
  )
}

/** Загрузить прогресс: подсказка про QR-код и поле для ссылки (принимает и старые ключи сохранения). */
export function loadDialog(ov: Overlays, book: BookDef, hasSave: boolean, onLink: (payload: string) => void, onLoaded: () => void): void {
  const field = h('input', {
    class: 'link',
    type: 'text',
    inputmode: 'url',
    placeholder: 'https://…#p=…',
    spellcheck: 'false',
    autocomplete: 'off',
    autofocus: true,
    'aria-label': t('Ссылка с прогрессом'),
  }) as HTMLInputElement
  const status = h('div', { class: 'code-status', 'aria-live': 'polite' })
  const go = async () => {
    const text = field.value.trim()
    if (!text) {
      status.textContent = t('Сначала вставьте ссылку.')
      return
    }
    const payload = payloadFrom(text)
    if (payload) {
      onLink(payload)
      return
    }
    // старый ключ сохранения (до переноса по ссылке)
    status.textContent = t('Загружаем…')
    if (await importSave(book.id, text)) {
      status.textContent = t('Прогресс загружен.')
      onLoaded()
    } else status.textContent = t('Ссылка не подошла: проверьте, что она скопирована целиком.')
  }
  field.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') void go()
  })
  ov.show(
    sheet(
      'load',
      closeBtn(ov),
      h('div', { class: 'kicker' }, t('Загрузка')),
      h('h2', null, t('Загрузить прогресс')),
      h('p', null, t('На другом устройстве откройте «Перенос прогресса» и наведите на QR-код камеру этого устройства: откроется игра с вашим прогрессом.')),
      h('p', { class: 'link-label' }, t('Или вставьте ссылку, которую там показал «Перенос прогресса»:')),
      field,
      hasSave ? h('p', { class: 'fine' }, t('Прогресс, сохранённый в этом браузере, будет заменён.')) : null,
      h(
        'div',
        { class: 'sheet-actions' },
        h('button', { class: 'btn btn-red', type: 'button', onclick: () => void go() }, t('Загрузить')),
        h('button', { class: 'btn', type: 'button', onclick: () => ov.close() }, t('Отмена')),
      ),
      status,
    ),
    { cls: 'ovl-load' },
  )
}

/**
 * Открыта ссылка с прогрессом: спросить и перенести. `run` переигрывает книгу по пути
 * (сообщая, сколько глав готово) и записывает прогресс и настройки.
 */
export function incomingDialog(
  ov: Overlays,
  info: { where: string; read: number; settings: Settings },
  hasSave: boolean,
  run: (progress: (done: number, total: number) => void) => Promise<void>,
  onDone: () => void,
  onCancel: () => void,
): void {
  const status = h('div', { class: 'code-status', 'aria-live': 'polite' })
  const fill = h('i')
  const bar = h('div', { class: 'xfer-bar', 'aria-hidden': 'true' }, fill)
  const yes = h('button', { class: 'btn btn-red', type: 'button', autofocus: true }, t('Перенести')) as HTMLButtonElement
  const no = h('button', { class: 'btn', type: 'button' }, t('Не сейчас')) as HTMLButtonElement
  let busy = false
  yes.addEventListener('click', () => {
    if (busy) return
    busy = true
    yes.disabled = no.disabled = true
    bar.classList.add('on')
    status.textContent = t('Переигрываем главы по вашим выборам…')
    run((done, total) => {
      status.textContent = t('Переигрываем главы по вашим выборам: {done} из {total}…', { done, total })
      fill.style.width = `${Math.round((100 * done) / Math.max(1, total))}%`
    })
      .then(onDone)
      .catch((e) => {
        console.warn('[перенос]', e)
        status.textContent = t('Не получилось перенести прогресс: возможно, ссылка обрезана.')
        busy = false
        yes.disabled = no.disabled = false
      })
  })
  no.addEventListener('click', () => {
    ov.close()
    onCancel()
  })
  const s = info.settings
  const lang =
    s.lang !== 'ru' && LANG_BY_ID[s.lang]
      ? t('на языке «{name}»', { name: LANG_BY_ID[s.lang].native }) + (s.ruUnder ? ' ' + t('с русским подлинником под абзацами') : '')
      : t('по-русски')
  ov.show(
    sheet(
      'incoming',
      h('div', { class: 'kicker' }, t('Перенос прогресса')),
      h('h2', null, t('Прогресс с другого устройства')),
      h('p', null, t('{where}. Прочитано глав: {read}.', { where: info.where, read: info.read })),
      h('p', null, t('Настройки: текст {lang}, размер — {size}.', { lang, size: t(SIZE_NAMES[s.textSize]) })),
      hasSave ? h('p', { class: 'fine' }, t('Прогресс, сохранённый в этом браузере, будет заменён.')) : null,
      bar,
      h('div', { class: 'sheet-actions' }, yes, no),
      status,
    ),
    { cls: 'ovl-load', dismissable: false },
  )
}

// ───────────── об игре ─────────────

export function about(ov: Overlays, book: BookDef): void {
  const li = (mark: HTMLElement, text: string) => h('li', null, mark, ' — ' + t(text))
  ov.show(
    sheet(
      'about',
      closeBtn(ov),
      h('div', { class: 'kicker' }, t('Об игре')),
      h('h2', null, t('{title} — живая книга', { title: t(book.title) })),
      h(
        'p',
        null,
        t('Это роман {authors} ({year}), который можно не только читать, но и проживать: отвечать за героя, осматривать его комнату, улицу и службу, расспрашивать встречных.', {
          authors: t(book.authorsGen),
          year: book.year,
        }),
      ),
      h('h3', null, t('Как читать')),
      h(
        'ul',
        { class: 'legend' },
        li(h('span', { class: 'lg lg-book' }, t('Прямой чёрный текст')), 'дословные цитаты из романа. Таких здесь подавляющее большинство.'),
        li(h('span', { class: 'lg lg-game' }, t('Курсив с отбивкой')), 'короткие связки, дописанные для игры там, где вы свернули с книжной дороги.'),
        li(h('span', { class: 'lg lg-stamp' }, t('как в романе')), 'штамп на ваших решениях. В конце главы — полная сверка с книгой.'),
        li(h('span', { class: 'lg lg-hot' }), 'предмет на картинке, который можно осмотреть. Всё осмотренное попадает в записную книжку.'),
      ),
      h('h3', null, t('Текст')),
      h(
        'p',
        null,
        t(
          'Текст печатается по изданию: И. Ильф, Е. Петров. Собрание сочинений, т. 1. М.: ГИХЛ, 1961 (электронная публикация — Викитека). Роман находится в общественном достоянии. Каждая строка сценария автоматически сверяется с этим текстом при сборке игры.',
        ),
      ),
      lingua.offered ? h('h3', null, t('Другие языки')) : null,
      lingua.offered
        ? h(
            'p',
            null,
            t(
              'В настройках («Меню» → «Настройки» или кнопка «Настройки» на заставке) текст можно переключить на другой язык — для тех, кто его учит: {langs}. Тогда на этом языке и весь интерфейс. Наведите мышь на слово (на телефоне — коснитесь), и появится его перевод в этом месте, разбор формы (время, лицо, падеж, род, число), словарная форма и «как запомнить» — русские слова того же корня, этимология, интересные факты. Щелчок закрепляет подсказку, в ней — подлинник абзаца по-русски и, если в системе есть голос для этого языка, произношение. Переводы сделаны для этой игры — это не издательские переводы; дословно сверяется с романом только русский текст.',
              { langs: lingua.offeredLangs.map((l) => l.native).join(', ') },
            ),
          )
        : null,
      h('h3', null, t('Управление')),
      h(
        'p',
        null,
        t(
          'Кнопка «Дальше» под текстом, пробел или Enter — дальше; по-русски можно и коснуться текста, на других языках касания — для перевода слов. Цифры — варианты ответа. N — записная книжка, S — перенос прогресса, Esc — меню. Картинку можно двигать.',
        ),
      ),
      h('h3', null, t('Сохранение')),
      h(
        'p',
        null,
        t(
          'Игра сохраняется сама на каждом шаге — в этом браузере. Чтобы читать дальше на другом устройстве, откройте «Перенос прогресса» (на заставке или в меню) и наведите на QR-код камеру телефона — откроется игра с вашим прогрессом, записной книжкой и настройками. Там же ссылка, которую можно отправить себе. Любую вышедшую главу можно открыть через «Выбрать главу».',
        ),
      ),
      h('p', { class: 'fine' }, t('Сделано на ink (inkle) и inkjs. Шрифты — Old Standard TT, Oswald, Literata и Roboto Condensed (SIL Open Font License). Прогресс хранится в вашем браузере.')),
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
        h('button', { class: 'btn', type: 'button', autofocus: true, onclick: () => ov.close() }, t('Отмена')),
      ),
    ),
    { cls: 'ovl-confirm' },
  )
}
