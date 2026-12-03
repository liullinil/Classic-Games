// Заставка книги — афиша.

import type { BookDef } from '../engine/types'
import { lingua } from '../i18n/lingua'
import { h } from './dom'

export interface TitleActions {
  resume(): void
  newGame(): void
  load(): void
  chapters(): void
  settings(): void
  about(): void
}

export interface TitleInfo {
  hasSave: boolean
  /** Подпись к кнопке «Продолжить»: на какой главе остановились. */
  where: string
}

export class TitleScreen {
  readonly el: HTMLElement
  private readonly menu: HTMLElement

  constructor(
    private readonly book: BookDef,
    private readonly act: TitleActions,
  ) {
    this.menu = h('nav', { class: 't-menu' })
    this.el = h(
      'div',
      { class: 'screen title' },
      h('div', { class: 't-disc' }),
      h('div', { class: 't-wedge' }),
      h('div', {
        class: 't-art',
        html: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 760" aria-hidden="true">${book.cover}</svg>`,
      }),
      h(
        'div',
        { class: 't-body' },
        h('div', { class: 't-series' }, 'Классика', h('i', null), 'игры по книгам'),
        h('div', { class: 't-authors' }, book.authors),
        h('h1', { class: 't-title' }, book.titleLines.map((l) => h('span', null, l))),
        h('p', { class: 't-sub' }, book.tagline),
        this.menu,
        h('div', { class: 't-foot' }, book.scope),
      ),
    )
  }

  refresh(info: TitleInfo): void {
    this.menu.innerHTML = ''
    const btn = (label: string, fn: () => void, cls = '', note = '') =>
      h('button', { class: `t-btn ${cls}`, type: 'button', onclick: fn }, h('span', null, label), note ? h('small', null, note) : null)
    if (info.hasSave) this.menu.append(btn('Продолжить', this.act.resume, 'primary', info.where))
    else this.menu.append(btn('Читать', this.act.newGame, 'primary', `Глава ${this.book.chapters[0].num}`))
    this.menu.append(btn('Загрузить', this.act.load))
    this.menu.append(btn('Выбрать главу', this.act.chapters))
    if (info.hasSave) this.menu.append(btn('Начать заново', this.act.newGame))
    // язык текста (Ελληνικά — для изучения греческого) и размер — в настройках
    this.menu.append(btn('Настройки', this.act.settings, '', lingua.offered ? 'Ελληνικά'.toLocaleUpperCase('el') : ''))
    this.menu.append(btn('Об игре', this.act.about))
  }
}
