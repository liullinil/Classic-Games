// Компилирует сценарии книг (ink) в JSON для движка.
//   books/<книга>/story/main.ink  →  books/<книга>/story.generated.json
//
// Запуск: node scripts/ink-compile.mjs
// Используется также плагином Vite (vite.config.ts) — пересборка при правке .ink.

import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { createHash } from 'node:crypto'
import { Compiler, CompilerOptions } from 'inkjs/full'

export const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const BOOKS = join(ROOT, 'books')

export function listBooks() {
  return readdirSync(BOOKS).filter((d) => existsSync(join(BOOKS, d, 'story', 'main.ink')))
}

/**
 * Обходит скомпилированное дерево ink по главам (узлам верхнего уровня) и собирает:
 * ключи заметок, сцены в порядке появления, говорящих и отпечаток содержимого каждой главы.
 */
function collectByKnot(json) {
  const root = json.root
  const named = root[root.length - 1] ?? {}
  const notes = {}
  const scenes = {}
  const speakers = {}
  const hashes = {}
  const walk = (node, acc) => {
    if (Array.isArray(node)) {
      for (const n of node) walk(n, acc)
    } else if (node && typeof node === 'object') {
      for (const v of Object.values(node)) walk(v, acc)
    } else if (typeof node === 'string') {
      const m = /^\^\s*(note|quote):\s*(.+?)\s*$/.exec(node)
      if (m) acc.notes.add(m[1] === 'quote' ? `фразы/${m[2]}` : m[2])
      const sc = /^\^\s*scene:\s*([\w-]+)/.exec(node)
      if (sc) acc.scenes.add(sc[1])
      const sp = /^\^@([\w-]+):/.exec(node)
      if (sp) acc.speakers.add(sp[1])
    }
  }
  for (const [knot, content] of Object.entries(named)) {
    if (knot === 'global decl') continue
    const acc = { notes: new Set(), scenes: new Set(), speakers: new Set() }
    walk(content, acc)
    if (acc.notes.size) notes[knot] = [...acc.notes]
    if (acc.scenes.size) scenes[knot] = [...acc.scenes]
    if (acc.speakers.size) speakers[knot] = [...acc.speakers]
    hashes[knot] = createHash('sha1').update(JSON.stringify(content)).digest('hex').slice(0, 12)
  }
  return { notes, scenes, speakers, hashes }
}

export function compileBook(bookId) {
  const storyDir = join(BOOKS, bookId, 'story')
  const outFile = join(BOOKS, bookId, 'story.generated.json')
  const issues = []
  const fileHandler = {
    ResolveInkFilename: (f) => resolve(storyDir, f),
    LoadInkFileContents: (f) => readFileSync(f, 'utf8').replace(/^﻿/, ''),
  }
  const onIssue = (message, type) => issues.push({ message, type })
  const options = new CompilerOptions('main.ink', [], false, onIssue, fileHandler)
  let story = null
  try {
    const source = readFileSync(join(storyDir, 'main.ink'), 'utf8').replace(/^﻿/, '')
    story = new Compiler(source, options).Compile()
  } catch (e) {
    if (!issues.some((i) => i.type === 2)) issues.push({ message: String(e?.message ?? e), type: 2 })
  }
  const errors = issues.filter((i) => i.type === 2).map((i) => i.message)
  const warnings = issues.filter((i) => i.type !== 2).map((i) => i.message)
  if (story && errors.length === 0) {
    const inkJson = story.ToJson()
    const ink = JSON.parse(inkJson)
    const hash = createHash('sha1').update(inkJson).digest('hex').slice(0, 12)
    const out = JSON.stringify({ ink, ...collectByKnot(ink), hash })
    // писать только изменившийся сценарий: лишняя запись перезагружает открытые страницы dev-сервера
    // (и обрывает идущие проверки)
    if (!existsSync(outFile) || readFileSync(outFile, 'utf8') !== out) writeFileSync(outFile, out, 'utf8')
  }
  return { bookId, ok: errors.length === 0, errors, warnings, outFile }
}

export function compileAll(log = console.log) {
  let ok = true
  for (const bookId of listBooks()) {
    const r = compileBook(bookId)
    for (const w of r.warnings) log(`[ink] ${bookId}: ${w}`)
    for (const e of r.errors) log(`[ink] ${bookId}: ${e}`)
    log(`[ink] ${bookId}: ${r.ok ? 'сценарий собран' : 'ОШИБКИ КОМПИЛЯЦИИ'}`)
    ok &&= r.ok
  }
  return ok
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exit(compileAll() ? 0 : 1)
}
