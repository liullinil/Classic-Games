// Проверка сценария: автоматические прохождения + сверка текста с оригиналом книги.
//
//   node scripts/check-story.mjs            — обычная проверка (входит в сборку)
//   RUNS=1000 node scripts/check-story.mjs  — больше случайных прохождений
//   node scripts/check-story.mjs --missing  — показать, какие места главы не вошли в игру
//   CHAPTERS=ch5,ch6 node scripts/check-story.mjs — проверить только эти главы (в том числе ещё не вышедшие)
//
// Что проверяется:
//   1. Ни одно прохождение не зависает, не обрывается и не даёт ошибок ink.
//   2. Сцены, виды камеры, предметы и персонажи из сценария существуют.
//   3. Прогресс сохраняется и поднимается посреди главы; перенос по ссылке (путь игрока → переигрывание)
//      даёт те же записи книжки, решения и журнал.
//   4. ВСЯКАЯ строка без пометки #g дословно есть в тексте романа (books/<книга>/source).

import { readFileSync, existsSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { createServer } from 'vite'
import { ROOT, listBooks } from './ink-compile.mjs'

const RUNS = Number(process.env.RUNS ?? 300)
const SHOW_MISSING = process.argv.includes('--missing')
const MAX_STEPS = 6000

const norm = (s) => s.replace(/ /g, ' ').replace(/\s+/g, ' ').trim()
const stripDots = (s) => s.replace(/^[…\s]+/, '').replace(/[…\s]+$/, '')

function prng(seed) {
  let s = seed >>> 0
  return () => {
    s = (s + 0x6d2b79f5) | 0
    let t = Math.imul(s ^ (s >>> 15), 1 | s)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function loadSource(bookId, n) {
  const file = join(ROOT, 'books', bookId, 'source', `ch${String(n).padStart(2, '0')}.txt`)
  if (!existsSync(file)) return null
  const body = readFileSync(file, 'utf8')
    .split('\n')
    .filter((l) => !l.startsWith('# '))
    .join('\n')
  return norm(body)
}

async function checkBook(vite, bookId) {
  const { Game } = await vite.ssrLoadModule('/src/engine/game.ts')
  const T = await vite.ssrLoadModule('/src/engine/transfer.ts')
  const { book } = await vite.ssrLoadModule(`/books/${bookId}/book.ts`)
  const data = JSON.parse(readFileSync(join(ROOT, 'books', bookId, 'story.generated.json'), 'utf8'))
  const errors = new Set()
  let ok = true
  const fail = (msg) => {
    if (!errors.has(msg)) {
      errors.add(msg)
      console.log(`  ✗ ${msg}`)
    }
    ok = false
  }

  console.log(`\n«${book.title}»`)
  // один id говорящего — одно имя на всю книгу (реестр общий: поздняя глава затёрла бы раннюю)
  const portraits = await vite.ssrLoadModule(`/books/${bookId}/art/portraits.ts`).catch(() => null)
  for (const c of portraits?.speakerClashes ?? []) fail(`говорящий с тем же id и другим именем: ${c} — дай новый id`)
  const wholeBook = []
  for (let n = 1; n <= 99; n++) {
    const src = loadSource(bookId, n)
    if (src === null) break
    wholeBook.push(src)
  }
  const all = wholeBook.join(' ')

  const only = process.env.CHAPTERS ? process.env.CHAPTERS.split(',').map((x) => x.trim()).filter(Boolean) : null
  if (only) {
    // главы в работе проверяются наравне с вышедшими
    for (const d of book.drafts ?? []) if (only.includes(d.id) && !book.chapters.includes(d)) book.chapters.push(d)
    const unknown = only.filter((id) => !book.chapters.some((c) => c.id === id))
    if (unknown.length) fail(`нет таких глав: ${unknown.join(', ')}`)
  }
  for (const ch of book.chapters) {
    if (only && !only.includes(ch.id)) continue
    const chNum = Number(ch.id.replace(/\D/g, '')) || book.chapters.indexOf(ch) + 1
    const source = wholeBook[chNum - 1] ?? ''
    /** текст → { g, k } по всем прохождениям */
    const seen = new Map()
    let decisionsMax = 0
    let notesMax = 0
    /** прохождение «по роману»: сколько знаков из книги и сколько дописано */
    const byBook = { book: 0, game: 0 }
    /** всё, что игрок видит на экране (для сверки с файлами переводов i18n/<язык>) */
    const shown = new Set()

    for (let run = 0; run < RUNS; run++) {
      const rnd = prng(run * 7919 + chNum * 104729 + 17)
      let saved = null
      const store = { read: () => saved, write: (_id, d) => (saved = JSON.parse(JSON.stringify(d))), clear: () => (saved = null) }
      let pending = null
      let waiting = false
      let ended = false
      let scene = null
      const makeListener = () => ({
        restore(view) {
          scene = view.scene
        },
        line(e) {
          shown.add(e.t)
          if (['n', 's', 'sign', 'verse'].includes(e.k)) {
            if (run === 0) byBook[e.g ? 'game' : 'book'] += e.t.length
            const prev = seen.get(e.t)
            if (prev && prev.g !== !!e.g) fail(`строка то с #g, то без: «${e.t.slice(0, 70)}»`)
            seen.set(e.t, { g: !!e.g, k: e.k })
          }
        },
        view(view) {
          scene = view.scene
          if (view.clock) shown.add(view.clock)
        },
        fx() {},
        choices(list) {
          pending = list
          waiting = false
          for (const c of list) shown.add(c.text)
          const def = scene ? book.scenes[scene] : null
          for (const c of list) {
            if (c.kind === 'hot' && !def?.hotspots[c.hot]) fail(`в сцене «${scene}» нет предмета «${c.hot}» (выбор «${c.text}»)`)
            if (c.meter && !book.meters.some((m) => m.id === c.meter)) fail(`неизвестный голос «${c.meter}»`)
          }
        },
        waiting() {
          waiting = true
          pending = null
        },
        note(n) {
          shown.add(n.title)
        },
        meter() {},
        unlock() {},
        chapterStart() {},
        chapterEnd() {
          ended = true
        },
      })

      let game = new Game(book, data, store, makeListener())
      game.newGame()
      if (ch !== book.chapters[0]) game.startChapter(ch.id, true)
      game.begin()

      // Стратегии: 0 — строго по роману; 1 — сначала всё «не по роману» и все предметы; прочие — случайно.
      const pick = (list) => {
        const rest = list.filter((c) => c.kind !== 'next')
        const canon = game.canonIndex()
        if (run === 0) {
          if (canon !== null) return canon
          return (rest.find((c) => c.kind === 'hot') ?? list.find((c) => c.kind === 'opt') ?? list[0]).index
        }
        if (run === 1) return (rest.filter((c) => c.index !== canon).pop() ?? rest[rest.length - 1] ?? list[0]).index
        const leave = list.find((c) => c.kind === 'next')
        if (leave && rest.length && rnd() < 0.3) return leave.index
        const pool = rest.length ? rest : list
        return pool[Math.floor(rnd() * pool.length)].index
      }

      const reloadAt = run % 5 === 2 ? 5 + Math.floor(rnd() * 120) : -1
      let steps = 0
      while (!ended && steps++ < MAX_STEPS) {
        if (steps === reloadAt) {
          // сохранение → новая игра из хранилища
          // в сохранение попадает только хвост журнала (90 записей)
          const before = { log: Math.min(game.log.length, 90), scene: game.view.scene, choices: pending?.length ?? -1 }
          pending = null
          waiting = false
          game = new Game(book, data, store, makeListener())
          if (!game.resume()) {
            fail(`глава ${ch.num}: сохранение не поднялось`)
            break
          }
          game.present()
          const after = { log: game.log.length, scene: game.view.scene, choices: pending?.length ?? -1 }
          if (JSON.stringify(before) !== JSON.stringify(after)) {
            fail(`глава ${ch.num}: после загрузки состояние другое (${JSON.stringify(before)} → ${JSON.stringify(after)})`)
          }
        }
        if (pending) {
          const index = pick(pending)
          pending = null
          game.choose(index)
        } else if (waiting) {
          waiting = false
          game.next()
        } else {
          fail(`глава ${ch.num}: движок ничего не ждёт (прохождение ${run}, шаг ${steps})`)
          break
        }
      }
      if (!ended && steps >= MAX_STEPS) fail(`глава ${ch.num}: прохождение ${run} не закончилось за ${MAX_STEPS} шагов`)
      // перенос на другое устройство: путь главы → ссылка → переигрывание — то же самое
      if (ended && run < 3) {
        const entry = game.path[game.path.length - 1]
        const settings = { textSize: 'm', lang: 'ru', ruUnder: false }
        const payload = await T.encodeTransfer({ book: book.id, settings, path: [entry], phase: 'end', tail: 0 }, book)
        const back = await T.decodeTransfer(payload, book)
        if (!back) fail(`глава ${ch.num}: перенос — ссылка не распаковалась (прохождение ${run})`)
        else {
          const r = (await T.replay(book, data, back.path, { phase: back.phase, tail: back.tail })).save
          const mine = (o) => JSON.stringify(Object.fromEntries(Object.entries(o).filter(([, n]) => n.ch === ch.id)))
          if (mine(r.notes) !== mine(game.notes)) fail(`глава ${ch.num}: перенос — записи книжки не совпали (прохождение ${run})`)
          const dec = (list) => JSON.stringify(list.filter((d) => d.ch === ch.id))
          if (dec(r.decisions) !== dec(game.decisions)) fail(`глава ${ch.num}: перенос — решения не совпали (прохождение ${run})`)
          if (JSON.stringify(r.log) !== JSON.stringify(game.log.slice(-90))) fail(`глава ${ch.num}: перенос — журнал не совпал (прохождение ${run})`)
        }
      }
      for (const p of game.problems) fail(`глава ${ch.num}: ${p}`)
      decisionsMax = Math.max(decisionsMax, game.decisions.filter((d) => d.ch === ch.id).length)
      notesMax = Math.max(notesMax, Object.values(game.notes).filter((n) => n.ch === ch.id).length)
      // Записная книжка — словами авторов: запись, в которую попал только текст игры (#g), осталась бы пустой.
      for (const [key, n] of Object.entries(game.notes)) {
        if (n.ch === ch.id && !n.text.length) fail(`глава ${ch.num}: запись «${key}» пуста — в ней нет ни строки романа`)
      }
      if (run === 0) {
        const wrong = game.decisions.filter((d) => d.ch === ch.id && !d.ok)
        for (const d of wrong) fail(`глава ${ch.num}: прохождение «по роману» разошлось с романом: «${d.canon}»`)
      }
    }

    // ── переводы (i18n/<язык>): всё, что игрок видит, должно быть в файле перевода главы ──
    const i18nDir = join(ROOT, 'books', bookId, 'i18n')
    const langDirs = existsSync(i18nDir) ? readdirSync(i18nDir).filter((d) => /^[a-z]{2}$/.test(d)) : []
    for (const lang of langDirs) {
      const trFile = join(i18nDir, lang, `ch${String(chNum).padStart(2, '0')}.txt`)
      if (!existsSync(trFile)) continue
      const keys = new Set()
      for (const l of readFileSync(trFile, 'utf8').split(/\r?\n/)) {
        if (l.startsWith('# ── больше нет в игре')) break
        if (l.startsWith('ru:')) keys.add(norm(l.slice(3)))
      }
      const lost = [...shown].filter((t) => !keys.has(norm(t)))
      if (lost.length) fail(`глава ${ch.num}: в переводе (i18n/${lang}) нет строк: ${lost.length}, напр. «${lost[0].slice(0, 60)}» — обновите: node scripts/i18n.mjs extract ${ch.id} --lang=${lang}`)
    }

    // ── сверка с оригиналом ──
    const covered = new Uint8Array(source.length)
    let bookChars = 0
    let gameChars = 0
    for (const [t, info] of seen) {
      if (info.g) {
        gameChars += t.length
        continue
      }
      bookChars += t.length
      const parts = info.k === 'sign' || info.k === 'verse' ? t.split(' / ') : [t]
      for (const part of parts) {
        const q = norm(stripDots(part))
        if (!q) continue
        let at = source.indexOf(q)
        if (at < 0) {
          if (all.includes(q)) continue // цитата из другой главы — допустимо
          fail(`глава ${ch.num}: НЕ ИЗ РОМАНА и без #g: «${part.slice(0, 110)}${part.length > 110 ? '…' : ''}»`)
          continue
        }
        while (at >= 0) {
          covered.fill(1, at, at + q.length)
          at = source.indexOf(q, at + 1)
        }
      }
    }
    let coveredN = 0
    for (const c of covered) coveredN += c
    const pct = (a, b) => (b ? ((a / b) * 100).toFixed(1) : '0.0')
    console.log(
      `  Глава ${ch.num}: строк ${seen.size}, решений ${decisionsMax}, заметок ${notesMax} · ` +
        `в игру вошло ${pct(coveredN, source.length)}% текста главы · ` +
        `из романа: ${pct(byBook.book, byBook.book + byBook.game)}% текста при чтении «по книге», ` +
        `${pct(bookChars, bookChars + gameChars)}% — со всеми развилками`,
    )
    if (SHOW_MISSING) {
      let i = 0
      while (i < source.length) {
        if (covered[i]) {
          i++
          continue
        }
        let j = i
        while (j < source.length && !covered[j]) j++
        const frag = source.slice(i, j).trim()
        if (frag.replace(/[\s.,:;—–«»!?…-]/g, '').length > 2) console.log(`      не вошло: «${frag}»`)
        i = j
      }
    }
  }
  return ok
}

const vite = await createServer({
  root: ROOT,
  logLevel: 'error',
  appType: 'custom',
  server: { middlewareMode: true, hmr: false, watch: null, ws: false },
  optimizeDeps: { noDiscovery: true, include: [] },
})
let ok = true
try {
  for (const bookId of listBooks()) ok = (await checkBook(vite, bookId)) && ok
} finally {
  await vite.close()
}
console.log(ok ? '\nСценарий в порядке.' : '\nВ сценарии есть ошибки.')
process.exit(ok ? 0 : 1)
