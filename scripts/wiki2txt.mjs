// Превращает викитекст глав (Викитека, action=raw) в чистые текстовые файлы.
// Использование: node scripts/wiki2txt.mjs <папка с ch_<римская цифра>.wiki> <папка для chNN.txt>
//
// Результат — эталонный текст книги, с которым сценарий сверяется дословно
// (см. scripts/check-story.mjs).

import { readFileSync, writeFileSync, readdirSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'

const [inDir, outDir] = process.argv.slice(2)
if (!inDir || !outDir) {
  console.error('usage: node scripts/wiki2txt.mjs <inDir> <outDir>')
  process.exit(1)
}

const ROMAN = { I: 1, V: 5, X: 10, L: 50 }
function fromRoman(s) {
  let n = 0
  for (let i = 0; i < s.length; i++) {
    const a = ROMAN[s[i]]
    const b = ROMAN[s[i + 1]] ?? 0
    n += a < b ? -a : a
  }
  return n
}

// Шаблоны, от которых остаётся первый аргумент.
const FIRST_ARG = new Set(['так в тексте', 'abbr', 'razr', 'razr2', 'nobr', 'lang', 'акут', 'перенос'])
// Шаблоны, которые исчезают целиком (рамки, отбивки, колонки — оформление без текста).
const DROP = new Set([
  'gap', 'рамка2', 'конец рамки2', 'рамка', 'конец рамки', '---', 'nop', 'примечания', '^', 'noindent',
  'block center/s', 'block center/e', 'multicol', 'multicol-break', 'multicol-end',
])
const unknown = new Map()
/** Именованный аргумент шаблона (width=75%, style=…, stretch=8) — оформление, не текст. */
const NAMED = /^\s*[A-Za-z][\w-]*\s*=/

function stripTemplates(text) {
  // Сворачиваем шаблоны изнутри наружу.
  const re = /\{\{([^{}]*)\}\}/
  for (let guard = 0; guard < 100000; guard++) {
    const m = re.exec(text)
    if (!m) break
    const parts = m[1].split('|')
    const name = parts[0].trim().toLowerCase().replace(/\s+/g, ' ')
    // позиционные аргументы: именованные (оформление) в текст не идут
    const pos = parts.slice(1).filter((p) => !NAMED.test(p))
    const isNum = (p) => /^\s*-?[\d.]+\s*(em|px|%)?\s*$/.test(p)
    let out
    if (name === '=') out = '='
    else if (name === '!') out = '|'
    else if (DROP.has(name)) out = ' '
    else if (FIRST_ARG.has(name)) out = parts[1] ?? ''
    // надпись в рамке, заголовок вставки (вывеска, табличка, афиша, «Письмо отца Федора…»): размер, затем текст —
    // текст остаётся отдельной строкой
    else if (name === 'heading') {
      const text = pos.filter((p, i) => !(i === 0 && isNum(p))).join('').replace(/\s*\*+\s*$/, '')
      out = '\n\n' + text + '\n\n'
    }
    // перевёрнутый текст (визитная карточка вверх ногами): текст — первый аргумент, дальше — угол
    else if (name === 'rotate') out = pos[0] ?? ''
    // разрядка: шаг, затем текст (и неразряженный хвост)
    else if (name === 'межбуквенный интервал') out = pos.slice(1).join('')
    // опечатка в издании: как напечатано | как следует читать | пояснение — берём исправленное чтение
    else if (name === 'опечатка2') out = pos.length > 1 ? pos[1] : (pos[0] ?? '')
    else if (name === 'uc') out = (pos[pos.length - 1] ?? '').toUpperCase()
    // знак ударения над буквой — без него (и без пробела)
    else if (name === 'гравис') out = ''
    // отступ: одно число — только оформление
    else if (name === 'indent') out = pos.filter((p) => !isNum(p)).pop() ?? ' '
    else {
      // Прочие обёртки (fs, bss, right, center, poemx1 …): берём последний непустой позиционный аргумент.
      const args = pos.filter((p) => p.trim() !== '')
      out = args.length ? args[args.length - 1] : ''
      if (!['fs', 'bs', 'bss', 'right', 'center', 'центр', 'poemx1', 'poemx', 'left', 'emsp', 'iq', 'fine'].includes(name)) {
        unknown.set(name, (unknown.get(name) ?? 0) + 1)
      }
    }
    text = text.slice(0, m.index) + out + text.slice(m.index + m[0].length)
  }
  return text
}

function convert(wiki) {
  let t = wiki.replace(/\r\n/g, '\n')
  // Шапка «Отексте» — до первой строки «}}».
  const headEnd = t.indexOf('\n}}\n')
  if (t.startsWith('{{') && headEnd >= 0) t = t.slice(headEnd + 4)
  t = t.replace(/<ref[^>]*>[\s\S]*?<\/ref>/g, '')
  t = t.replace(/<ref[^>]*\/>/g, '')
  t = t.replace(/<!--[\s\S]*?-->/g, '')
  t = stripTemplates(t)
  t = t.replace(/\[\[Категория:[^\]]*\]\]/g, '')
  t = t.replace(/\[\[[^\]|]*\|([^\]]*)\]\]/g, '$1')
  t = t.replace(/\[\[([^\]]*)\]\]/g, '$1')
  t = t.replace(/<br\s*\/?>/gi, '\n')
  t = t.replace(/<\/?[a-zA-Z][^>]*>/g, '')
  t = t.replace(/'''?/g, '')
  t = t.replace(/&nbsp;/g, ' ').replace(/ /g, ' ')
  t = t.replace(/&(emsp|ensp|thinsp);/g, ' ')
  // Таблицы (пригласительный билет): разметка строк и ячеек уходит, содержимое ячеек остаётся.
  t = t.replace(/^(\{\||\|\}|\|-).*$/gm, '')
  t = t.replace(/^\|\s*(?:[^|\n]*=[^|\n]*\|)?\s*/gm, '')
  // Нумерованные списки (программа вечера): «:::# пункт» → «1. пункт» — иначе строка выглядела бы заголовком.
  {
    let n = 0
    t = t
      .split('\n')
      .map((l) => {
        const m = /^[:;*]*#+\s*(.*)$/.exec(l)
        if (m) return `${++n}. ${m[1]}`
        if (l.trim() !== '') n = 0
        return l
      })
      .join('\n')
  }
  t = t.replace(/^===?\s*(.*?)\s*===?\s*$/gm, '# $1')
  t = t.replace(/^[;:]+\s*/gm, '')
  const lines = t.split('\n').map((l) => l.replace(/[ \t]+/g, ' ').trim())
  // Склеиваем: абзацы разделены пустой строкой.
  const out = []
  let blank = true
  for (const l of lines) {
    if (l === '') {
      if (!blank) out.push('')
      blank = true
    } else {
      out.push(l)
      blank = false
    }
  }
  return out.join('\n').trim() + '\n'
}

mkdirSync(outDir, { recursive: true })
const files = readdirSync(inDir).filter((f) => /^ch_[IVXL]+\.wiki$/.test(f))
let leftovers = 0
for (const f of files) {
  const n = fromRoman(f.slice(3, -5))
  const txt = convert(readFileSync(join(inDir, f), 'utf8'))
  const bad = (txt.match(/\{\{|\}\}|\[\[|\]\]|<[a-z]/g) ?? []).length
  if (bad) {
    leftovers += bad
    console.warn(`  ! ${f}: осталась разметка (${bad})`)
  }
  writeFileSync(join(outDir, `ch${String(n).padStart(2, '0')}.txt`), txt, 'utf8')
}
console.log(`глав: ${files.length}; остатков разметки: ${leftovers}`)
if (unknown.size) console.log('неизвестные шаблоны:', [...unknown].map(([k, v]) => `${k}×${v}`).join(', '))
