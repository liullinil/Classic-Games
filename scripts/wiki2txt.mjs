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
// Шаблоны, которые исчезают целиком.
const DROP = new Set(['gap', 'рамка2', 'конец рамки2', 'рамка', 'конец рамки', '---', 'nop', 'примечания', 'heading'])
const unknown = new Map()

function stripTemplates(text) {
  // Сворачиваем шаблоны изнутри наружу.
  const re = /\{\{([^{}]*)\}\}/
  for (let guard = 0; guard < 100000; guard++) {
    const m = re.exec(text)
    if (!m) break
    const parts = m[1].split('|')
    const name = parts[0].trim().toLowerCase()
    let out
    if (name === '=') out = '='
    else if (name === '!') out = '|'
    else if (DROP.has(name)) out = ' '
    else if (FIRST_ARG.has(name)) out = parts[1] ?? ''
    else {
      // Прочие обёртки (fs, bss, right, center, poemx1 …): берём последний непустой аргумент.
      const args = parts.slice(1).filter((p) => p.trim() !== '')
      out = args.length ? args[args.length - 1] : ''
      if (!['fs', 'bss', 'right', 'center', 'poemx1', 'poemx', 'left', 'indent', 'emsp', 'iq'].includes(name)) {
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
