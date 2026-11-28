import '@fontsource/old-standard-tt/400.css'
import '@fontsource/old-standard-tt/400-italic.css'
import '@fontsource/old-standard-tt/700.css'
import '@fontsource-variable/oswald'
import './styles/app.css'

import { book } from '../books/twelve-chairs/book'
import { boot } from './ui/app'
import { installDefs, makeGrain } from './ui/defs'

makeGrain()
installDefs()

const root = document.getElementById('app')!
const query = new URLSearchParams(location.search)

if (import.meta.env.DEV && (query.has('scene') || query.has('portraits') || query.has('cover'))) {
  // Режим художника: ?scene=street&time=morning&cam=bez&f=bez:door&hot=1
  void import('./ui/preview').then((m) => m.preview(root, book, query))
} else {
  void boot(root, book)
}
