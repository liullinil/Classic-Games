// Переводы «живой книги» для изучения языков (Ελληνικά, English… — список в src/i18n/langs.ts):
// строки сценария → перевод с подсказками к словам.
//
//   node scripts/i18n.mjs extract [ch1 ch2 …] [--lang=xx] — создать/обновить заготовки i18n/<язык>/chNN.txt (новые строки — с пустым «xx:»)
//   node scripts/i18n.mjs check [ch1 …] [--lang=xx]        — проверить переводы: строки переведены, разметка цела, у каждого слова есть подсказка
//   node scripts/i18n.mjs missing chN --lang=xx             — слова главы без подсказки — заготовка для словаря lex/chNN.txt
//   node scripts/i18n.mjs hints chN --lang=xx [--all]       — слова главы вне оборотов {…|…}, подсказку к которым даёт чужой файл словаря
//                                                             (общий или более ранней главы): видно, где омоним даёт не то значение;
//                                                             --all — и слова из словаря самой главы
//   node scripts/i18n.mjs build [--dev] [--lang=xx]         — собрать данные для игры: books/<книга>/i18n/<язык>.generated/*.json
//                                                             (без --dev — только главы из i18n/<язык>/ready.txt, и у них не должно быть дыр)
//   node scripts/i18n.mjs lexstat [--lang=xx]               — по файлам словаря: сколько форм, сколько с разбором, сколько заметок
//
// Без --lang — все языки, у которых у книги есть папка i18n/<язык>/ (новый язык: extract --lang=xx создаёт её).
//
// Файлы перевода (books/<книга>/i18n/<язык>/, «xx:» — код языка: el, en…):
//   README.md   — правила перевода и формат (для переводчика)
//   book.txt    — имена говорящих и заголовки глав (ru: / xx:)
//   chNN.txt    — строки главы: «ru:» — ключ, как в игре (не менять), «xx:» — перевод; {слова|подсказка} — подсказка к месту
//   ui.txt      — надписи книги для интерфейса на языке (заглавие, «три лица», описания глав) — без подсказок
//   lex/*.txt   — словарь форм: «форма = [разбор] перевод формы | лемма = перевод леммы»
//                 (разбор — часть речи, время, лицо, падеж…; лемма — словарная форма, если форма от неё отличается)
//   notes/*.txt — «как запомнить»: «лемма = заметка» (этимология, русские слова того же корня, интересное)
//   ready.txt   — главы, перевод которых вышел (по одной на строке: ch1)

import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync, rmSync } from 'node:fs'
import { join } from 'node:path'
import { createServer } from 'vite'
import { ROOT, listBooks } from './ink-compile.mjs'

const [cmd = 'check', ...rawArgs] = process.argv.slice(2)
// --lang=xx или --lang xx
const args = []
let LANG_ARG = null
for (let i = 0; i < rawArgs.length; i++) {
  const a = rawArgs[i]
  if (a.startsWith('--lang=')) LANG_ARG = a.slice(7)
  else if (a === '--lang') LANG_ARG = rawArgs[++i] ?? null
  else args.push(a)
}
const DEV = args.includes('--dev')
const only = args.filter((a) => !a.startsWith('--'))

const nn = (id) => String(Number(id.replace(/\D/g, ''))).padStart(2, '0')
const norm = (s) => s.replace(/\s+/g, ' ').trim()

// ───────────── строки сценария главы (из скомпилированного ink) ─────────────

/**
 * Все строки, которые игрок может увидеть в главе: текст, реплики, вывески, выборы, подписи мест и часов,
 * заголовки записей и крылатые фразы. Порядок — как в файле сценария.
 */
function chapterStrings(json, knot, book, inkSource) {
  const root = json.root
  const named = root[root.length - 1] ?? {}
  const top = named[knot]
  if (!top) return []
  const out = []
  const seen = new Map()
  const add = (key, info) => {
    key = norm(key)
    if (!key) return
    const prev = seen.get(key)
    if (prev) {
      // одна и та же строка и как выбор, и как текст — подсказываем полнее
      if (!prev.kinds.includes(info.kind)) prev.kinds.push(info.kind)
      return
    }
    const e = { key, kinds: [info.kind], who: info.who, g: info.g, order: out.length }
    seen.set(key, e)
    out.push(e)
  }

  let buf = ''
  let lineTags = []
  let inTag = false
  let tagBuf = ''
  let inStr = false
  let strBuf = ''
  let strParts = []
  let strTags = []

  const onTag = (raw, inChoice) => {
    const t = raw.trim()
    if (inChoice) {
      strTags.push(t)
      return
    }
    lineTags.push(t)
    const m = /^(scene|clock|note|quote):\s*(.*)$/.exec(t)
    if (!m) return
    const [, k, v] = m
    if (k === 'scene') {
      const semi = v.indexOf(';')
      const id = (semi < 0 ? v : v.slice(0, semi)).trim().split(/\s+/)[0]
      const cap = semi < 0 ? '' : v.slice(semi + 1).trim()
      const title = cap || book.scenes[id]?.title || ''
      if (title && title !== '-') add(title, { kind: 'scene' })
    } else if (k === 'clock') add(v, { kind: 'clock' })
    else if (k === 'note') {
      const slash = v.indexOf('/')
      add(slash < 0 ? v : v.slice(slash + 1), { kind: 'note' })
    } else add(v, { kind: 'quote' })
  }
  const flush = () => {
    let text = buf.trim()
    buf = ''
    const tags = lineTags
    lineTags = []
    if (!text) return
    let who
    const m = /^@([a-z0-9_]+):\s*/i.exec(text)
    if (m) {
      who = m[1]
      text = text.slice(m[0].length)
    }
    const kind = tags.includes('sign') ? 'sign' : tags.includes('verse') ? 'verse' : who ? 's' : 'n'
    add(text, { kind, who, g: tags.includes('g') })
  }
  const visit = (arr) => {
    for (const x of arr) {
      if (typeof x === 'string') {
        if (x === '#') {
          inTag = true
          tagBuf = ''
        } else if (x === '/#') {
          inTag = false
          onTag(tagBuf, inStr)
        } else if (x.startsWith('^')) {
          if (inTag) tagBuf += x.slice(1)
          else if (inStr) strBuf += x.slice(1)
          else buf += x.slice(1)
        } else if (x === 'str') {
          inStr = true
          strBuf = ''
        } else if (x === '/str') {
          inStr = false
          strParts.push(strBuf)
        } else if (x === '\n') flush()
        else if (x === 'ev' || x === '/ev') {
          if (x === 'ev') {
            strParts = []
            strTags = []
          }
        } else {
          // любая другая команда (сравнение, логика): строки до неё — не подпись выбора
          strParts = []
          strTags = []
        }
      } else if (Array.isArray(x)) visit(x)
      else if (x && typeof x === 'object') {
        if ('*' in x) {
          const label = strParts.join('').trim()
          if (label) {
            const kind = strTags.some((t) => t.startsWith('hot:')) ? 'hot' : strTags.includes('next') ? 'next' : strTags.includes('think') ? 'think' : 'choice'
            add(label, { kind })
          }
          strParts = []
          strTags = []
        } else if ('VAR=' in x || 'temp=' in x || 'VAR?' in x || 'CNT?' in x) {
          strParts = []
          strTags = []
        } else {
          for (const v of Object.values(x)) if (Array.isArray(v)) visit(v)
        }
      }
    }
  }
  visit(top)
  flush()

  // порядок — как в файле сценария (по первому появлению); чего в файле нет — рядом с соседом по дереву
  let last = 0
  for (const e of out) {
    const at = inkSource.indexOf(e.key)
    e.pos = at >= 0 ? at : last + 0.5
    if (at >= 0) last = at
  }
  out.sort((a, b) => a.pos - b.pos || a.order - b.order)
  return out
}

// ───────────── файлы перевода ─────────────

const OBSOLETE = '# ── больше нет в игре (перевод можно взять отсюда) ──'

/** ru → перевод из файла «ru: … / xx: …» (xx — код языка); после строки OBSOLETE — старое (в игру не идёт). */
function readPairs(file, lang) {
  const P = `${lang}:`
  const pairs = new Map()
  const old = new Map()
  if (!existsSync(file)) return { pairs, old, exists: false, errors: [] }
  const errors = []
  let ru = null
  let target = pairs
  readFileSync(file, 'utf8')
    .split(/\r?\n/)
    .forEach((line, i) => {
      if (line.startsWith(OBSOLETE)) target = old
      if (line.startsWith('ru:')) {
        if (ru !== null) errors.push(`${i + 1}: «ru:» без «${P}»`)
        ru = norm(line.slice(3))
      } else if (line.startsWith(P)) {
        if (ru === null) errors.push(`${i + 1}: «${P}» без «ru:»`)
        else {
          if (target.has(ru) && target === pairs) errors.push(`${i + 1}: строка повторяется: «${ru.slice(0, 60)}»`)
          target.set(ru, line.slice(P.length).trim())
        }
        ru = null
      } else if (line.trim() && !line.startsWith('#')) errors.push(`${i + 1}: строка не начинается с «ru:», «${P}» или «#»`)
    })
  if (ru !== null) errors.push(`в конце файла «ru:» без «${P}»`)
  return { pairs, old, exists: true, errors }
}

const KIND_NOTE = {
  choice: 'выбор игрока',
  think: 'выбор: мысль',
  hot: 'предмет для осмотра',
  next: 'кнопка «дальше»',
  scene: 'подпись места',
  clock: 'дата и время',
  note: 'заголовок записи в книжке',
  quote: 'крылатая фраза (кусок строки)',
  sign: 'вывеска/табличка: строки через « / »',
  verse: 'стихи: строки через « / »',
}

function writeTemplate(file, title, entries, speakers, prev, def) {
  const P = `${def.id}:`
  const lines = [
    `# ${title} — перевод на ${def.ru} для режима «${def.native}».`,
    `# Правила — README.md рядом. «ru:» — строка, как в игре (не менять!), «${P}» — перевод; {слова|подсказка} — подсказка к месту.`,
    '',
  ]
  for (const e of entries) {
    const notes = []
    if (e.kinds.includes('s') && e.who) notes.push(`говорит: ${speakers[e.who]?.name ?? e.who}`)
    for (const k of e.kinds) if (KIND_NOTE[k]) notes.push(KIND_NOTE[k])
    if (e.g) notes.push('дописано для игры (не из романа)')
    if (notes.length) lines.push(`# ${notes.join(' · ')}`)
    lines.push(`ru: ${e.key}`, `${P} ${prev.pairs.get(e.key) ?? prev.old.get(e.key) ?? ''}`, '')
  }
  const keys = new Set(entries.map((e) => e.key))
  const gone = [...prev.pairs, ...prev.old].filter(([k, v]) => !keys.has(k) && v)
  if (gone.length) {
    lines.push(OBSOLETE, '')
    const done = new Set()
    for (const [k, v] of gone) {
      if (done.has(k)) continue
      done.add(k)
      lines.push(`ru: ${k}`, `${P} ${v}`, '')
    }
  }
  writeFileSync(file, lines.join('\n'), 'utf8')
}

/** Порядок файлов словаря и заметок: сначала names.txt, затем по алфавиту (book.txt, ch01…). */
const lexOrder = (a, b) => (a === 'names.txt' ? -1 : b === 'names.txt' ? 1 : a.localeCompare(b))

/** Словарь форм: все lex/*.txt (сначала lex/names.txt, затем главы по порядку; первая запись слова — главная). */
function readLexicon(dir, T) {
  const lex = {}
  const where = {}
  const errors = []
  const stats = {} // файл → { forms, gram, dead }
  const ldir = join(dir, 'lex')
  if (!existsSync(ldir)) return { lex, where, errors, stats }
  const files = readdirSync(ldir)
    .filter((f) => f.endsWith('.txt'))
    .sort(lexOrder)
  for (const f of files) {
    const st = (stats[f] = { forms: 0, gram: 0, dead: 0 })
    readFileSync(join(ldir, f), 'utf8')
      .split(/\r?\n/)
      .forEach((line, i) => {
        const s = line.trim()
        if (!s || s.startsWith('#')) return
        const eq = s.indexOf(' = ')
        if (eq < 0) {
          errors.push(`lex/${f}:${i + 1}: нет « = »: ${s.slice(0, 60)}`)
          return
        }
        const form = T.lexKey(s.slice(0, eq).trim())
        const rest = s.slice(eq + 3)
        const bar = rest.indexOf(' | ')
        const raw = (bar < 0 ? rest : rest.slice(0, bar)).trim()
        if (raw.startsWith('[') && !/^\[[^[\]]+\]/.test(raw)) errors.push(`lex/${f}:${i + 1}: разбор у «${form}» — «[…]» не закрыт`)
        const { gram, gloss } = T.splitGram(raw)
        let lemma = ''
        let lemmaGloss = ''
        if (bar >= 0) {
          const lp = rest.slice(bar + 3)
          const leq = lp.indexOf(' = ')
          if (leq < 0) errors.push(`lex/${f}:${i + 1}: после « | » нужно «лемма = перевод»`)
          else {
            lemma = lp.slice(0, leq).trim()
            lemmaGloss = lp.slice(leq + 3).trim()
          }
        }
        if (!gloss) errors.push(`lex/${f}:${i + 1}: пустой перевод у «${form}»`)
        if (/\|/.test(gloss) || /\|/.test(lemmaGloss)) errors.push(`lex/${f}:${i + 1}: лишняя «|»`)
        st.forms++
        if (gram) st.gram++
        if (lex[form]) {
          st.dead++
          return
        }
        const own = lemma && T.lexKey(lemma) !== form
        lex[form] = [gloss, own ? lemma : '', own ? lemmaGloss : '', gram].join('|').replace(/\|+$/, '')
        where[form] = f
      })
  }
  return { lex, where, errors, stats }
}

/** Заметки «как запомнить»: notes/*.txt — «словарная форма = заметка» (порядок как у словаря; первая запись — главная). */
function readNotes(dir, T) {
  const notes = {}
  const errors = []
  const stats = {}
  const ndir = join(dir, 'notes')
  if (!existsSync(ndir)) return { notes, errors, stats }
  for (const f of readdirSync(ndir)
    .filter((f) => f.endsWith('.txt'))
    .sort(lexOrder)) {
    stats[f] = 0
    readFileSync(join(ndir, f), 'utf8')
      .split(/\r?\n/)
      .forEach((line, i) => {
        const s = line.trim()
        if (!s || s.startsWith('#')) return
        const eq = s.indexOf(' = ')
        if (eq < 0) {
          errors.push(`notes/${f}:${i + 1}: нет « = »: ${s.slice(0, 60)}`)
          return
        }
        const key = T.lexKey(s.slice(0, eq).trim())
        const text = s.slice(eq + 3).trim()
        if (!text) errors.push(`notes/${f}:${i + 1}: пустая заметка у «${key}»`)
        if (/\|/.test(text)) errors.push(`notes/${f}:${i + 1}: «|» в заметке у «${key}»`)
        if (notes[key]) return
        notes[key] = text
        stats[f]++
      })
  }
  return { notes, errors, stats }
}

// ───────────── проверка главы ─────────────

function checkChapter(T, ch, entries, file, lexicon, deacc) {
  const { pairs, exists, errors } = readPairs(file, T.lang)
  const problems = [...errors.map((e) => `${file.split(/[\\/]/).pop()}:${e}`)]
  const missingLines = []
  const words = new Map() // форма без подсказки → пример
  const inPhrase = new Map() // слово внутри оборота {…|…} без своей записи в словаре (подсказка есть — у оборота) → пример
  let done = 0
  if (!exists) return { exists, done, total: entries.length, problems, missingLines, words, inPhrase }
  for (const e of entries) {
    const el = pairs.get(e.key)
    if (!el) {
      missingLines.push(e.key)
      continue
    }
    done++
    for (const err of T.markupErrors(el)) problems.push(`«${e.key.slice(0, 50)}…»: ${err}`)
    const text = T.plain(el)
    if (T.script !== 'Cyrillic' && /[А-Яа-яЁё]/.test(text)) problems.push(`в переводе остались русские буквы: «${text.slice(0, 70)}»`)
    // кириллица языка (татарский): перевод не должен быть копией русской строки
    if (T.script === 'Cyrillic' && text === e.key && e.key.split(/\s+/).length >= 4) problems.push(`строка не переведена (как по-русски): «${text.slice(0, 70)}»`)
    if (e.kinds.includes('sign') || e.kinds.includes('verse')) {
      const a = e.key.split(' / ').length
      const b = text.split(' / ').length
      if (a !== b) problems.push(`вывеска/стихи: в оригинале ${a} строк через « / », в переводе ${b}: «${e.key.slice(0, 40)}»`)
    }
    for (const seg of T.parseMarkup(el)) {
      for (const tok of T.tokens(seg.t)) {
        if (!tok.word || !T.isTarget(tok.t)) continue
        if (T.lookup(lexicon, deacc, tok.t)) continue
        const k = T.lexKey(tok.t)
        const into = seg.g ? inPhrase : words
        if (!into.has(k)) into.set(k, text)
      }
    }
  }
  for (const k of words.keys()) inPhrase.delete(k)
  return { exists, done, total: entries.length, problems, missingLines, words, inPhrase }
}

// ───────────── сборка данных для игры ─────────────

function packFor(T, plainTexts, lexicon, deacc, lines, notes) {
  const lex = {}
  const nts = {}
  for (const s of plainTexts) {
    for (const tok of T.tokens(s)) {
      if (!tok.word || !T.isTarget(tok.t)) continue
      const k = T.lexKey(tok.t)
      if (lex[k]) continue
      let v = lexicon[k]
      let src = k
      if (!v && T.isCaps(tok.t)) {
        const kk = deacc.get(T.deaccent(k))
        if (kk) {
          v = lexicon[kk]
          src = kk
        }
      }
      if (!v) continue
      lex[k] = v
      // заметка — к словарной форме; у формы без леммы — к самой форме (для прописных — под ключом без ударений)
      const e = T.unpackLex(v)
      const nk = e.lemma ? T.lexKey(e.lemma) : src
      if (notes[nk]) nts[e.lemma ? nk : k] = notes[nk]
    }
  }
  return Object.keys(nts).length ? { lines, lex, notes: nts } : { lines, lex }
}

// ───────────── главное ─────────────

async function run(vite, bookId, def) {
  const LANG = def.id
  const X = await vite.ssrLoadModule('/src/i18n/ltext.ts')
  // функции текста — для этого языка (деление на слова, ключи словаря)
  const T = {
    ...X,
    lang: LANG,
    script: def.script,
    tokens: (s) => X.tokens(s, LANG),
    isTarget: (w) => X.isTarget(w, LANG),
    lexKey: (w) => X.lexKey(w, LANG),
    isCaps: (w) => X.isCaps(w, LANG),
    lookup: (lex, deacc, w) => X.lookup(lex, deacc, w, LANG),
  }
  const { book } = await vite.ssrLoadModule(`/books/${bookId}/book.ts`)
  const json = JSON.parse(readFileSync(join(ROOT, 'books', bookId, 'story.generated.json'), 'utf8')).ink
  const dir = join(ROOT, 'books', bookId, 'i18n', LANG)
  const genDir = join(ROOT, 'books', bookId, 'i18n', `${LANG}.generated`)
  console.log(`[${LANG}] ${def.native}`)
  const chapters = [...book.chapters, ...(book.drafts ?? [])].filter((c, i, a) => a.findIndex((x) => x.id === c.id) === i)
  const onlyCh = only.filter((id) => id !== 'book')
  const pick = onlyCh.length ? chapters.filter((c) => onlyCh.includes(c.id)) : only.length ? [] : chapters
  const withBook = !only.length || only.includes('book')
  if (onlyCh.length && pick.length !== onlyCh.length) {
    console.error(`нет таких глав: ${onlyCh.filter((id) => !chapters.some((c) => c.id === id)).join(', ')}`)
    return false
  }
  const inkFile = (ch) => join(ROOT, 'books', bookId, 'story', `ch${nn(ch.id)}.ink`)
  const entriesOf = (ch) => chapterStrings(json, ch.knot, book, existsSync(inkFile(ch)) ? readFileSync(inkFile(ch), 'utf8') : '')
  const chFile = (ch) => join(dir, `ch${nn(ch.id)}.txt`)
  const readyFile = join(dir, 'ready.txt')
  const ready = existsSync(readyFile)
    ? readFileSync(readyFile, 'utf8')
        .split(/\r?\n/)
        .map((s) => s.trim())
        .filter((s) => s && !s.startsWith('#'))
    : []

  // книга: имена говорящих и заголовки глав
  const bookEntries = () => {
    const names = [...new Set(Object.values(book.speakers).map((s) => s.name).filter(Boolean))].map((n) => ({ key: n, kinds: ['name'] }))
    const titles = chapters.flatMap((c) => [{ key: c.title, kinds: ['title'] }])
    const parts = [...new Set(chapters.map((c) => c.part))].map((p) => ({ key: p, kinds: ['part'] }))
    const seen = new Set()
    return [...titles, ...parts, ...names].filter((e) => (seen.has(e.key) ? false : (seen.add(e.key), true)))
  }

  /**
   * Надписи книги для интерфейса на языке (ui.txt): заглавие, подзаголовок, «три лица», разделы записной книжки,
   * описания глав в оглавлении. Показываются без подсказок к словам — это интерфейс, а не текст романа.
   */
  const uiEntries = () => {
    const list = [
      [book.title, 'заглавие'],
      ...book.titleLines.map((l) => [l, 'строка заглавия на заставке']),
      [book.authors, 'авторы (заставка)'],
      [book.authorsGen, 'авторы, род. п. («роман Ильи Ильфа и Евгения Петрова»)'],
      [book.tagline, 'подзаголовок на заставке'],
      [book.scope, 'подпись внизу заставки'],
      ...book.meters.flatMap((m) => [
        [m.name, '«лицо» героя (шкала)'],
        [m.hint, `пояснение к «${m.name}»`],
      ]),
      ...book.noteCategories.map((c) => [c.name, 'раздел записной книжки']),
      ...chapters.filter((c) => c.desc).map((c) => [c.desc, `описание главы ${c.num} в оглавлении`]),
    ]
    const seen = new Set()
    return list.filter(([k]) => k && !seen.has(k) && seen.add(k))
  }
  const uiFile = join(dir, 'ui.txt')
  const writeUiTemplate = () => {
    const prev = readPairs(uiFile, LANG).pairs
    const lines = [`# Надписи книги для интерфейса «${def.native}»: заглавие, «три лица», разделы книжки, описания глав.`, '# Без подсказок к словам. Правила перевода — README.md.', '']
    for (const [key, what] of uiEntries()) lines.push(`# ${what}`, `ru: ${key}`, `${LANG}: ${prev.get(key) ?? ''}`, '')
    writeFileSync(uiFile, lines.join('\n'), 'utf8')
    return uiEntries().length
  }
  /** Надписи книги: переведено, нет перевода, кириллица в переводе. */
  const uiCheck = () => {
    const { pairs } = readPairs(uiFile, LANG)
    const ents = uiEntries()
    const missing = ents.filter(([k]) => !pairs.get(k)).map(([k]) => k)
    const cyr = def.script === 'Cyrillic' ? [] : ents.filter(([k]) => /[А-Яа-яЁё]/.test(pairs.get(k) ?? '')).map(([k]) => k)
    const map = {}
    for (const [k] of ents) if (pairs.get(k)) map[k] = pairs.get(k)
    return { total: ents.length, missing, cyr, map }
  }

  if (cmd === 'extract') {
    mkdirSync(join(dir, 'lex'), { recursive: true })
    for (const ch of pick) {
      const file = chFile(ch)
      const entries = entriesOf(ch)
      writeTemplate(file, `Глава ${ch.num}. ${ch.title}`, entries, book.speakers, readPairs(file, LANG), def)
      const prev = readPairs(file, LANG)
      const empty = entries.filter((e) => !prev.pairs.get(e.key)).length
      console.log(`  ${ch.id}: строк ${entries.length}, без перевода ${empty} → ${file.slice(ROOT.length + 1)}`)
    }
    if (withBook) {
      const file = join(dir, 'book.txt')
      const prev = readPairs(file, LANG)
      const ents = bookEntries()
      const lines = ['# Имена говорящих (на ярлыке над репликой), заголовки глав и частей. Правила — README.md.', '']
      for (const e of ents) {
        lines.push(`# ${e.kinds[0] === 'name' ? 'имя говорящего' : e.kinds[0] === 'part' ? 'часть романа' : 'заголовок главы'}`)
        lines.push(`ru: ${e.key}`, `${LANG}: ${prev.pairs.get(e.key) ?? ''}`, '')
      }
      writeFileSync(file, lines.join('\n'), 'utf8')
      console.log(`  книга: строк ${ents.length} → ${file.slice(ROOT.length + 1)}`)
      console.log(`  надписи книги: строк ${writeUiTemplate()} → ${uiFile.slice(ROOT.length + 1)}`)
    }
    return true
  }

  const { lex: lexicon, where: lexWhere, errors: lexErrors, stats: lexStats } = readLexicon(dir, T)
  const { notes, errors: noteErrors, stats: noteStats } = readNotes(dir, T)
  const deacc = T.deaccentIndex(lexicon)
  let ok = true
  for (const e of [...lexErrors, ...noteErrors]) {
    console.log(`  ✗ ${e}`)
    ok = false
  }
  // словарные формы, к которым могут быть заметки: леммы и формы без леммы
  const lemmaKeys = new Set()
  for (const [k, v] of Object.entries(lexicon)) {
    const lem = v.split('|')[1]
    lemmaKeys.add(lem ? T.lexKey(lem) : k)
  }
  const strayNotes = Object.keys(notes).filter((k) => !lemmaKeys.has(k) && !(k in lexicon))

  if (cmd === 'lexstat') {
    const forms = Object.keys(lexicon).length
    const withGram = Object.values(lexicon).filter((v) => v.split('|')[3]).length
    console.log(`  Словарь: форм ${forms} · с разбором ${withGram} (${Math.round((100 * withGram) / Math.max(1, forms))}%) · словарных форм ${lemmaKeys.size} · заметок «как запомнить» ${Object.keys(notes).length}`)
    for (const [f, st] of Object.entries(lexStats)) {
      const n = noteStats[f] ?? 0
      console.log(`    lex/${f}: записей ${st.forms}, с разбором ${st.gram}${st.dead ? `, мёртвых дублей ${st.dead}` : ''}${n ? ` · notes/${f}: ${n}` : ''}`)
    }
    if (strayNotes.length) console.log(`  заметки без такой словарной формы в словаре: ${strayNotes.slice(0, 20).join(', ')}${strayNotes.length > 20 ? ' …' : ''}`)
    return ok
  }

  const bookFile = join(dir, 'book.txt')
  const bookCheck = () => checkChapter(T, { num: 'книга' }, bookEntries(), bookFile, lexicon, deacc)

  if (cmd === 'hints') {
    // какую подсказку получит каждое слово главы (вне оборотов {…|…}) и из какого файла словаря она берётся
    const all = process.argv.includes('--all')
    for (const ch of pick) {
      const own = `ch${nn(ch.id)}.txt`
      const { pairs } = readPairs(chFile(ch), LANG)
      const seen = new Map() // ключ словаря → { src, v, ex }
      for (const e of entriesOf(ch)) {
        const el = pairs.get(e.key)
        if (!el) continue
        const text = T.plain(el)
        for (const seg of T.parseMarkup(el)) {
          if (seg.g) continue
          for (const tok of T.tokens(seg.t)) {
            if (!tok.word || !T.isTarget(tok.t)) continue
            const k = T.lexFind(lexicon, deacc, tok.t, LANG)
            if (!k || seen.has(k)) continue
            const src = lexWhere[k]
            if (src === own && !all) continue
            const at = Math.max(0, text.indexOf(tok.t))
            const ex = (at > 35 ? '…' : '') + text.slice(Math.max(0, at - 35), at + tok.t.length + 35) + (at + tok.t.length + 35 < text.length ? '…' : '')
            seen.set(k, { src, v: lexicon[k], ex })
          }
        }
      }
      const bySrc = new Map()
      for (const [k, x] of seen) {
        if (!bySrc.has(x.src)) bySrc.set(x.src, [])
        bySrc.get(x.src).push([k, x])
      }
      console.log(`# Глава ${ch.num}: слов с подсказкой из ${all ? 'словаря' : 'чужих файлов словаря'} — ${seen.size}. Сверь значение с местом в тексте;`)
      console.log('# не то значение (омоним) — поставь в строке {форма|значение}; нужное значение общей записи назови в отчёте (её расширит редактор).')
      for (const src of [...bySrc.keys()].sort(lexOrder)) {
        console.log(`## lex/${src}`)
        for (const [k, x] of bySrc.get(src).sort((a, b) => a[0].localeCompare(b[0]))) {
          const e = T.unpackLex(x.v)
          const hint = `${e.gram ? `[${e.gram}] ` : ''}${e.gloss}${e.lemma ? ` | ${e.lemma} = ${e.lemmaGloss ?? ''}` : ''}`
          console.log(`${k} = ${hint.length > 150 ? hint.slice(0, 150) + '…' : hint}    # ${x.ex}`)
        }
      }
    }
    return true
  }

  if (cmd === 'missing') {
    const show = (title, r) => {
      console.log(`# ${title}: слов без подсказки ${r.words.size}. Формат: «форма = [разбор] перевод формы | лемма = перевод леммы» (лемма — если форма другая)`)
      for (const [w, ex] of r.words) console.log(`${w} =                # ${ex.length > 90 ? ex.slice(0, 90) + '…' : ex}`)
      if (r.inPhrase.size) {
        console.log(`# Слова внутри оборотов {…|…} без своей записи (подсказка у оборота есть; запись нужна для разбора формы): ${r.inPhrase.size}`)
        for (const [w, ex] of r.inPhrase) console.log(`${w} =                # (в обороте) ${ex.length > 80 ? ex.slice(0, 80) + '…' : ex}`)
      }
      if (r.missingLines.length) console.log(`# без перевода строк: ${r.missingLines.length}`)
    }
    for (const ch of pick) show(`Глава ${ch.num}`, checkChapter(T, ch, entriesOf(ch), chFile(ch), lexicon, deacc))
    if (only.includes('book')) show('Книга (имена и заголовки)', bookCheck())
    return true
  }

  if (cmd === 'check' || cmd === 'build') {
    if (cmd === 'build') {
      rmSync(genDir, { recursive: true, force: true })
      mkdirSync(genDir, { recursive: true })
    }
    const shipped = []
    const bookPairs = readPairs(bookFile, LANG).pairs
    for (const ch of pick) {
      const r = checkChapter(T, ch, entriesOf(ch), chFile(ch), lexicon, deacc)
      if (!r.exists) continue
      // одна и та же строка в главе и в book.txt (имя говорящего, заголовок) — переведена одинаково
      for (const [ru, tl] of readPairs(chFile(ch), LANG).pairs) {
        const b = bookPairs.get(ru)
        if (tl && b && T.plain(tl) !== T.plain(b)) r.problems.push(`«${ru}»: в главе «${T.plain(tl)}», в book.txt «${T.plain(b)}» — нужно одинаково`)
      }
      const isReady = ready.includes(ch.id)
      const complete = !r.problems.length && !r.missingLines.length && !r.words.size
      const state = complete ? 'готова' : isReady ? 'ВЫШЛА, НО С ДЫРАМИ' : 'в работе'
      console.log(`  Глава ${ch.num}: переведено строк ${r.done} из ${r.total} · слов без подсказки ${r.words.size} · замечаний ${r.problems.length} — ${state}` + (r.inPhrase.size ? ` (в оборотах без своей записи: ${r.inPhrase.size})` : ''))
      for (const p of r.problems.slice(0, 30)) console.log(`      ✗ ${p}`)
      if (r.problems.length > 30) console.log(`      … и ещё ${r.problems.length - 30}`)
      if (r.missingLines.length && (isReady || cmd === 'check')) for (const m of r.missingLines.slice(0, 8)) console.log(`      нет перевода: «${m.slice(0, 80)}»`)
      if (r.words.size && (isReady || cmd === 'check')) console.log(`      без подсказки: ${[...r.words.keys()].slice(0, 20).join(', ')}${r.words.size > 20 ? ' …' : ''}`)
      if (isReady && !complete) ok = false
      if (r.problems.length) ok = ok && !isReady
      if (cmd === 'build' && (isReady || (DEV && r.done > 0))) {
        const { pairs } = readPairs(chFile(ch), LANG)
        const lines = {}
        for (const [k, v] of pairs) if (v) lines[k] = v
        const pack = packFor(T, Object.values(lines).map((v) => T.plain(v)), lexicon, deacc, lines, notes)
        writeFileSync(join(genDir, `${ch.id}.json`), JSON.stringify(pack), 'utf8')
        shipped.push(ch.id)
      }
    }
    for (const id of ready) if (!chapters.some((c) => c.id === id)) console.log(`  ✗ ready.txt: нет главы «${id}»`)
    // книга: имена и заголовки
    const bfile = bookFile
    if (existsSync(bfile) && withBook) {
      const { pairs, errors } = readPairs(bfile, LANG)
      for (const e of errors) console.log(`  ✗ book.txt:${e}`)
      const r = bookCheck()
      console.log(`  Книга (имена и заголовки): переведено ${r.done} из ${r.total} · слов без подсказки ${r.words.size} · замечаний ${r.problems.length}`)
      if (cmd === 'check') for (const p of r.problems.slice(0, 20)) console.log(`      ✗ ${p}`)
      // надписи книги для интерфейса на языке (ui.txt)
      const u = uiCheck()
      console.log(`  Надписи книги (интерфейс): переведено ${u.total - u.missing.length} из ${u.total}`)
      if (cmd === 'check') for (const k of u.missing.slice(0, 8)) console.log(`      нет перевода: «${k.slice(0, 70)}»`)
      for (const k of u.cyr) {
        console.log(`  ✗ ui.txt: в переводе русские буквы: «${k.slice(0, 60)}»`)
        ok = false
      }
      if (cmd === 'build') {
        const lines = {}
        for (const [k, v] of pairs) if (v) lines[k] = v
        const pack = packFor(T, Object.values(lines).map((v) => T.plain(v)), lexicon, deacc, lines, notes)
        writeFileSync(join(genDir, 'book.json'), JSON.stringify({ ...pack, ui: u.map }), 'utf8')
      }
    }
    if (cmd === 'check' && strayNotes.length) console.log(`  ! заметки к словам, которых нет в словаре: ${strayNotes.slice(0, 12).join(', ')}${strayNotes.length > 12 ? ' …' : ''}`)
    if (cmd === 'build') console.log(`  в игру: ${shipped.length ? shipped.join(', ') : 'ни одной главы'} → ${genDir.slice(ROOT.length + 1)}`)
    return ok
  }

  console.error(`неизвестная команда «${cmd}»: extract | check | missing | hints | build | lexstat`)
  return false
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
  const { LANGS } = await vite.ssrLoadModule('/src/i18n/langs.ts')
  if (LANG_ARG && !LANGS.some((l) => l.id === LANG_ARG)) {
    console.error(`нет такого языка «${LANG_ARG}»: ${LANGS.map((l) => l.id).join(', ')} (список — src/i18n/langs.ts)`)
    ok = false
  } else {
    for (const bookId of listBooks()) {
      // без --lang — языки, у которых у книги уже есть папка перевода
      const langs = LANGS.filter((l) => (LANG_ARG ? l.id === LANG_ARG : existsSync(join(ROOT, 'books', bookId, 'i18n', l.id))))
      for (const def of langs) {
        if (!existsSync(join(ROOT, 'books', bookId, 'i18n', def.id)) && cmd !== 'extract') continue
        ok = (await run(vite, bookId, def)) && ok
      }
    }
  }
} finally {
  await vite.close()
}
process.exit(ok ? 0 : 1)
