import { fileURLToPath } from 'node:url'
import { defineConfig, type Plugin } from 'vite'
// @ts-expect-error — обычный .mjs-скрипт без типов
import { compileAll, compileBook, listBooks } from './scripts/ink-compile.mjs'

/** Корень проекта (папка этого конфига) — как глоб: прямые косые, спецсимволы экранированы. */
const ROOT = fileURLToPath(new URL('.', import.meta.url))
  .replace(/\\/g, '/')
  .replace(/\/$/, '')
  .replace(/[()[\]{}*?!+@]/g, '\\$&')

/** Компилирует сценарии ink при сборке и пересобирает их при правке в режиме разработки. */
function inkStories(): Plugin {
  return {
    name: 'ink-stories',
    buildStart() {
      const ok = compileAll((m: string) => console.log(m))
      if (!ok && this.meta.watchMode === false) this.error('Сценарий ink не скомпилирован')
    },
    configureServer(server) {
      server.watcher.add('books/**/*.ink')
      server.watcher.on('change', (file) => {
        if (!file.endsWith('.ink')) return
        const norm = file.replace(/\\/g, '/')
        for (const bookId of listBooks() as string[]) {
          if (!norm.includes(`/books/${bookId}/`)) continue
          const r = compileBook(bookId)
          for (const m of [...r.warnings, ...r.errors]) server.config.logger.warn(`[ink] ${bookId}: ${m}`)
          server.config.logger.info(`[ink] ${bookId}: ${r.ok ? 'пересобран' : 'ошибки'}`)
        }
      })
    },
  }
}

export default defineConfig({
  base: './',
  plugins: [inkStories()],
  // рабочие деревья помощников (.claude/worktrees) живут внутри проекта — их правки здесь не нужны.
  // Путь от корня этого конфига: в самом рабочем дереве (оно тоже под .claude) свои файлы отслеживаются.
  server: { port: 5173, strictPort: true, watch: { ignored: [`${ROOT}/.claude/**`] } },
  build: { target: 'es2020', assetsInlineLimit: 0 },
})
