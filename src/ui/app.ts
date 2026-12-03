// Сборка приложения: заставка, игра, окна, клавиатура.

import { Game } from '../engine/game'
import { browserStore, loadSettings } from '../engine/store'
import type { BookDef, ChapterDef, StoryData } from '../engine/types'
import { glossEscape, initGloss, lingua } from '../i18n/lingua'
import { h } from './dom'
import * as ovl from './overlays'
import { PlayScreen, type PlayHost } from './play'
import { warmup } from './stage'
import { TitleScreen } from './title'

export async function boot(root: HTMLElement, book: BookDef): Promise<void> {
  lingua.setBook(book)
  ovl.applySettings(loadSettings())
  initGloss()
  let data: StoryData
  try {
    const res = await fetch(book.storyUrl)
    if (!res.ok) throw new Error(String(res.status))
    data = (await res.json()) as StoryData
  } catch (e) {
    root.innerHTML = ''
    root.append(h('div', { class: 'boot-error' }, 'Не удалось загрузить книгу. Обновите страницу.'))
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
  const openSave = () => {
    game.saveNow()
    ovl.saveDialog(ov, book)
  }
  const openLoad = () => ovl.loadDialog(ov, book, game.hasSave(), afterLoad)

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
        ovl.confirm(ov, `Глава ${ch.num}`, 'Открыть эту главу с начала? Место, на котором вы остановились в текущей главе, не сохранится.', 'Открыть', start)
      } else if (cur === ch.id && screen === 'play') {
        ovl.confirm(ov, `Глава ${ch.num}`, 'Начать главу сначала?', 'Сначала', start)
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
        ovl.confirm(ov, 'Начать заново?', 'Прогресс и записная книжка будут стёрты. Книга начнётся с первой главы.', 'Начать заново', go)
      } else go()
    },
    load: openLoad,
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
        where: info ? `Глава ${info.chapter.num}${info.phase === 'end' ? ' · прочитана' : ''}` : '',
      })
    }
  }

  root.innerHTML = ''
  root.append(title.el, play.el, ov.el)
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
