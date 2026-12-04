// Сборка приложения: заставка, игра, окна, клавиатура.

import { Game } from '../engine/game'
import { browserStore, loadSettings, saveSettings } from '../engine/store'
import { decodeTransfer, encodeTransfer, payloadFrom, prepareTransfer, replay, transferLink } from '../engine/transfer'
import type { BookDef, ChapterDef, StoryData } from '../engine/types'
import { glossEscape, initGloss, lingua, t } from '../i18n/lingua'
import { h } from './dom'
import * as ovl from './overlays'
import { PlayScreen, type PlayHost } from './play'
import { warmup } from './stage'
import { TitleScreen } from './title'

export async function boot(root: HTMLElement, book: BookDef): Promise<void> {
  lingua.setBook(book)
  ovl.applySettings(loadSettings())
  initGloss()
  // греческий интерфейс: надписи книги (заглавие, подзаголовок…) грузятся вместе со сценарием — без мелькания русских
  const elReady = lingua.want([])
  let data: StoryData
  try {
    const res = await fetch(book.storyUrl)
    if (!res.ok) throw new Error(String(res.status))
    data = (await res.json()) as StoryData
    await elReady
  } catch (e) {
    root.innerHTML = ''
    root.append(h('div', { class: 'boot-error' }, t('Не удалось загрузить книгу. Обновите страницу.')))
    console.error(e)
    return
  }

  const ov = new ovl.Overlays()
  let screen: 'title' | 'play' = 'title'

  const openNotebook = () => ovl.notebook(ov, book, game)
  const openAbout = () => ovl.about(ov, book)
  const openSettings = () => ovl.settingsSheet(ov)

  const host: PlayHost = {
    openMenu: () => openMenu(),
    openNotebook,
    openSave: () => openSave(),
    // заставка главы — когда подгрузился её перевод (греческий режим): заголовок уже по-гречески
    chapterCard: (ch, onBegin) => void lingua.want([ch.id]).then(() => ovl.chapterCard(ov, ch, onBegin)),
    chapterSummary: (ch, s) =>
      ovl.chapterSummary(ov, book, game, ch, s, {
        next: () => {
          ov.closeAll()
          game.nextChapter()
        },
        toTitle: () => {
          ov.closeAll()
          show('title')
        },
        notebook: openNotebook,
      }),
  }

  const play = new PlayScreen(book, host)
  const game = new Game(book, data, browserStore, play)
  play.bind(game)
  // (разработка) для проверочных сценариев scripts/qa: __game.canonIndex(), __game.chapter…
  if (import.meta.env.DEV) (window as unknown as { __game: Game }).__game = game

  /** Убедиться, что прогресс поднят из хранилища. */
  const ensureLoaded = (): boolean => game.phase !== 'idle' || game.resume()

  const progress = (): { done: string[]; current: string | null } => {
    if (game.phase !== 'idle') return { done: game.done, current: game.chapter?.id ?? null }
    const info = game.saveInfo()
    return { done: info?.done ?? [], current: info?.chapter.id ?? null }
  }

  /** Ключ из другого браузера принят: открыть игру там, где остановились. */
  const afterLoad = () => {
    ov.closeAll()
    if (game.resume()) {
      show('play')
      game.present()
    } else show('title')
  }
  /** «Сохранить»: QR-код и ссылка с путём игрока и настройками — для другого устройства. */
  const openSave = () => {
    if (game.phase !== 'idle') game.saveNow()
    ovl.saveDialog(ov, book.title, async () => {
      if (!game.hasSave() || !ensureLoaded()) return null
      const prep = await prepareTransfer(game, data, loadSettings())
      return { link: transferLink(await encodeTransfer(prep.transfer, book)), restart: prep.restart }
    })
  }

  /** Убрать перенос из адресной строки (чтобы обновление страницы не предлагало его снова). */
  const clearLink = () => {
    if (payloadFrom(location.hash)) history.replaceState(null, '', location.pathname + location.search)
  }

  /** Открыта ссылка с прогрессом (камерой по QR-коду или вставлена в «Загрузить»): спросить и перенести. */
  const takeTransfer = async (payload: string) => {
    const tr = await decodeTransfer(payload, book)
    if (!tr) {
      clearLink()
      ovl.confirm(ov, t('Ссылка не подошла'), t('В ссылке нет прогресса этой книги — возможно, она скопирована не целиком.'), t('Понятно'), () => {})
      return
    }
    const last = tr.path[tr.path.length - 1]
    const ch = book.chapters.find((c) => c.id === last.ch)
    const read = new Set(tr.path.slice(0, -1).map((e) => e.ch)).size + (tr.phase === 'end' ? 1 : 0)
    const where = ch ? t('Глава {n} «{title}»', { n: ch.num, title: lingua.text(ch.title) }) + (tr.phase === 'end' ? ' — ' + t('прочитана') : '') : t('Прогресс')
    ovl.incomingDialog(
      ov,
      { where, read, settings: tr.settings },
      game.hasSave(),
      async (progress) => {
        const res = await replay(book, data, tr.path, { phase: tr.phase, tail: tr.tail }, [], progress)
        browserStore.write(book.id, res.save)
        saveSettings(tr.settings)
        ovl.applySettings(tr.settings)
      },
      () => {
        clearLink()
        afterLoad()
      },
      clearLink,
    )
  }

  const openLoad = () =>
    ovl.loadDialog(
      ov,
      book,
      game.hasSave(),
      (payload) => {
        ov.closeAll()
        void takeTransfer(payload)
      },
      afterLoad,
    )

  const openChapters = () =>
    ovl.chapters(ov, book, progress(), (ch: ChapterDef) => {
      const start = () => {
        ov.closeAll()
        ensureLoaded()
        show('play')
        game.startChapter(ch.id, true)
      }
      const cur = progress().current
      if (cur && cur !== ch.id) {
        ovl.confirm(ov, t('Глава {n}', { n: ch.num }), t('Открыть эту главу с начала? Место, на котором вы остановились в текущей главе, не сохранится.'), t('Открыть'), start)
      } else if (cur === ch.id && screen === 'play') {
        ovl.confirm(ov, t('Глава {n}', { n: ch.num }), t('Начать главу сначала?'), t('Сначала'), start)
      } else start()
    })

  const title = new TitleScreen(book, {
    resume: () => {
      if (!ensureLoaded()) {
        game.newGame()
        show('play')
        return
      }
      show('play')
      game.present()
    },
    newGame: () => {
      const go = () => {
        show('play')
        game.newGame()
      }
      if (game.hasSave()) {
        ovl.confirm(ov, t('Начать заново?'), t('Прогресс и записная книжка будут стёрты. Книга начнётся с первой главы.'), t('Начать заново'), go)
      } else go()
    },
    load: openLoad,
    transfer: openSave,
    chapters: openChapters,
    settings: openSettings,
    about: openAbout,
  })

  function openMenu(): void {
    ovl.menu(
      ov,
      book,
      {
        resume: () => ov.close(),
        save: openSave,
        load: openLoad,
        chapters: openChapters,
        notebook: openNotebook,
        settings: openSettings,
        about: openAbout,
        toTitle: () => {
          ov.closeAll()
          show('title')
        },
      },
    )
  }

  function show(next: 'title' | 'play'): void {
    screen = next
    title.el.classList.toggle('active', next === 'title')
    play.el.classList.toggle('active', next === 'play')
    if (next === 'title') {
      const info = game.saveInfo()
      title.refresh({
        hasSave: !!info,
        where: info ? t('Глава {n}', { n: info.chapter.num }) + (info.phase === 'end' ? ' · ' + t('прочитана') : '') : '',
      })
    }
  }

  root.innerHTML = ''
  root.append(title.el, play.el, ov.el)
  // язык интерфейса сменился: подпись «на какой главе остановились» — тоже на новом языке
  lingua.subscribe(() => {
    if (screen === 'title') show('title')
  })
  show('title')

  // (разработка) ?chapter=ch5 — открыть и главу в работе
  const devChapter = import.meta.env.DEV ? new URLSearchParams(location.search).get('chapter') : null
  const draft = devChapter ? book.drafts?.find((c) => c.id === devChapter) : null
  if (draft && !book.chapters.includes(draft)) book.chapters.push(draft)

  // декорации и куклы первых сцен готовятся в фоне, пока на экране заставка
  const first = devChapter ?? game.saveInfo()?.chapter.knot ?? book.chapters[0]?.knot
  const firstScenes = (first && data.scenes?.[first]) || []
  window.setTimeout(() => warmup(book, firstScenes.slice(0, 2)), 400)

  // (разработка) ?chapter=ch3 — сразу открыть главу, не проходя предыдущие
  if (devChapter && book.chapters.some((c) => c.id === devChapter)) {
    show('play')
    game.startChapter(devChapter, true)
  }

  // ссылка с прогрессом с другого устройства (QR-код открыл игру с «#p=…»)
  const incoming = payloadFrom(location.hash)
  if (incoming) void takeTransfer(incoming)
  // ссылку вставили в адресную строку уже открытой игры
  window.addEventListener('hashchange', () => {
    const p = payloadFrom(location.hash)
    if (p) {
      ov.closeAll()
      void takeTransfer(p)
    }
  })

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (glossEscape()) return
      if (!ov.escape() && screen === 'play') openMenu()
      return
    }
    if (ov.open || screen !== 'play') return
    if (e.ctrlKey || e.metaKey || e.altKey) return
    if (play.key(e)) e.preventDefault()
  })
}
