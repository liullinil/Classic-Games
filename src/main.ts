import '@fontsource/old-standard-tt/400.css'
import '@fontsource/old-standard-tt/400-italic.css'
import '@fontsource/old-standard-tt/700.css'
import '@fontsource-variable/oswald'
// греческий режим: греческие буквы текста — из Literata, надписей — из Roboto Condensed
// (браузер скачивает их, только когда на странице есть греческий текст)
import '@fontsource-variable/literata/wght.css'
import '@fontsource-variable/literata/wght-italic.css'
import '@fontsource-variable/roboto-condensed/index.css'
import './styles/app.css'

import { book } from '../books/twelve-chairs/book'
import { boot } from './ui/app'
import { installDefs, makeGrain } from './ui/defs'

makeGrain()
installDefs()

const root = document.getElementById('app')!
const query = new URLSearchParams(location.search)
if (query.get('manner')) (globalThis as { __dollManner?: string }).__dollManner = query.get('manner')!

/** Вывески в объёмных сценах рисуются теми же шрифтами — дождаться их загрузки (но не дольше трёх секунд). */
async function fontsReady(): Promise<void> {
  const sample = 'АБВГДЕЖ абвгд ABC abc 123 «»'
  const wanted = ['700 32px "Oswald Variable"', '500 32px "Oswald Variable"', '400 32px "Old Standard TT"', '700 32px "Old Standard TT"']
  try {
    await Promise.race([Promise.all(wanted.map((f) => document.fonts.load(f, sample))), new Promise((r) => setTimeout(r, 3000))])
  } catch {
    /* без шрифтов тоже можно */
  }
}

void fontsReady().then(() => {
  if (query.has('dolls')) {
    void import('./ui/dolls').then((m) => m.dollsPage(root, query))
  } else if (query.has('lab')) {
    // Лаборатория стилей: одна сцена в разных манерах
    void import('./ui/lab').then((m) => m.lab(root, book, query))
  } else if (import.meta.env.DEV && (query.has('scene') || query.has('s3d') || query.has('portraits') || query.has('faces') || query.has('cover'))) {
    // Режим художника: ?scene=street&time=morning&cam=bezdoor&f=bez:door&hot=1   (&flat=1 — плоская версия)
    void import('./ui/preview').then((m) => m.preview(root, book, query))
  } else {
    void boot(root, book)
  }
})
