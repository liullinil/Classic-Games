import { spawn } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { defineConfig, type Plugin } from 'vite'
// @ts-expect-error — обычный .mjs-скрипт без типов
import { compileAll, compileBook, listBooks } from './scripts/ink-compile.mjs'

/** Корень проекта (папка этого конфига) — как глоб: прямые косые, спецсимволы экранированы. */
const ROOT = fileURLToPath(new URL('.', import.meta.url))
  .replace(/\\/g, '/')
  .replace(/\/$/, '')
  .replace(/[()[\]{}*?!+@]/g, '\\$&')

/**
 * Перевод (режим «Ελληνικά»): данные для игры собирает scripts/i18n.mjs. В режиме разработки — сам,
 * при запуске и при правке переводов или сценария, со всеми главами, даже недоделанными (--dev).
 * При сборке сайта — шаг `npm run build` (только вышедшие главы).
 */
let i18nTimer: ReturnType<typeof setTimeout> | null = null
function rebuildI18n(log: (m: string) => void): void {
  if (i18nTimer) clearTimeout(i18nTimer)
  i18nTimer = setTimeout(() => {
    const p = spawn(process.execPath, ['scripts/i18n.mjs', 'build', '--dev'], { cwd: fileURLToPath(new URL('.', import.meta.url)) })
    let out = ''
    p.stdout.on('data', (d) => (out += d))
    p.stderr.on('data', (d) => (out += d))
    p.on('close', () => {
      const last = out.trim().split(/\r?\n/).pop()
      if (last) log(`[el] ${last.trim()}`)
    })
  }, 400)
}

/** Компилирует сценарии ink при сборке и пересобирает их при правке в режиме разработки. */
function inkStories(): Plugin {
  return {
    name: 'ink-stories',
    buildStart() {
      const ok = compileAll((m: string) => console.log(m))
      if (!ok && this.meta.watchMode === false) this.error('Сценарий ink не скомпилирован')
    },
    configureServer(server) {
      // только живой сервер разработки (не проверочные скрипты: у них нет http-сервера), иначе пересборка
      // перевода бежит параллельно со сборкой сайта и та не находит файлов
      if (!server.httpServer || server.config.server.middlewareMode) return
      server.httpServer.once('listening', () => rebuildI18n((m) => server.config.logger.info(m)))
      server.watcher.add('books/**/*.ink')
      server.watcher.add('books/**/i18n/**/*.txt')
      server.watcher.on('change', (file) => {
        const norm = file.replace(/\\/g, '/')
        if (/\/i18n\/[^/]+\/.*\.txt$/.test(norm)) {
          rebuildI18n((m) => server.config.logger.info(m))
          return
        }
        if (!file.endsWith('.ink')) return
        for (const bookId of listBooks() as string[]) {
          if (!norm.includes(`/books/${bookId}/`)) continue
          const r = compileBook(bookId)
          for (const m of [...r.warnings, ...r.errors]) server.config.logger.warn(`[ink] ${bookId}: ${m}`)
          server.config.logger.info(`[ink] ${bookId}: ${r.ok ? 'пересобран' : 'ошибки'}`)
        }
        rebuildI18n((m) => server.config.logger.info(m))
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
