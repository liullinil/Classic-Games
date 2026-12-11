// Заставка книги — афиша.

import type { BookDef } from '../engine/types'
import { lingua, t } from '../i18n/lingua'
import { h } from './dom'

export interface TitleActions {
  resume(): void
  newGame(): void
  load(): void
  transfer(): void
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
  private readonly body: HTMLElement
  private info: TitleInfo = { hasSave: false, where: '' }

  constructor(
    private readonly book: BookDef,
    private readonly act: TitleActions,
  ) {
    this.body = h('div', { class: 't-body' })
    this.el = h(
      'div',
      { class: 'screen title' },
      h('div', { class: 't-disc' }),
      h('div', { class: 't-wedge' }),
      h('div', {
        class: 't-art',
        html: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 760" aria-hidden="true">${book.cover}</svg>`,
      }),
      this.body,
    )
    // греческий режим: все надписи заставки — по-гречески (и сразу, как подгрузились надписи книги)
    lingua.subscribe(() => this.draw())
  }

  refresh(info: TitleInfo): void {
    this.info = info
    this.draw()
  }

  private draw(): void {
    const b = this.book
    const info = this.info
    const menu = h('nav', { class: 't-menu' })
    const btn = (label: string, fn: () => void, cls = '', note = '') =>
      h('button', { class: `t-btn ${cls}`, type: 'button', onclick: fn }, h('span', null, label), note ? h('small', null, note) : null)
    if (info.hasSave) menu.append(btn(t('Продолжить'), this.act.resume, 'primary', info.where))
    else menu.append(btn(t('Читать'), this.act.newGame, 'primary', t('Глава {n}', { n: b.chapters[0].num })))
    menu.append(btn(t('Перенос прогресса'), this.act.transfer))
    menu.append(btn(t('Загрузить'), this.act.load))
    menu.append(btn(t('Выбрать главу'), this.act.chapters))
    if (info.hasSave) menu.append(btn(t('Начать заново'), this.act.newGame))
    // язык текста (Ελληνικά, English… — для изучения языков) и размер — в настройках
    menu.append(btn(t('Настройки'), this.act.settings, '', lingua.offered && !lingua.on ? lingua.offeredLangs.map((l) => l.short).join(' · ') : ''))
    menu.append(btn(t('Об игре'), this.act.about))
    this.body.innerHTML = ''
    this.body.append(
      h('div', { class: 't-series' }, t('Классика'), h('i', null), t('игры по книгам')),
      h('div', { class: 't-authors' }, t(b.authors)),
      h('h1', { class: 't-title' }, b.titleLines.map((l) => h('span', null, t(l)))),
      h('p', { class: 't-sub' }, t(b.tagline)),
      menu,
      h('div', { class: 't-foot' }, t(b.scope)),
    )
    document.title = t('{title} — живая книга', { title: t(b.title) })
  }
}
