// Текст перевода (на любой язык из langs.ts): разметка подсказок, деление на слова, ключи словаря.
// Общий код для игры и для проверки переводов (scripts/i18n.mjs) — чтобы слово делилось одинаково.
//
// Разметка в переводе: {слова|подсказка} — подсказка к слову или обороту именно в этом месте
// («{έσπασε ο πάγος|лёд тронулся}»). Остальные слова берут подсказку из словаря форм.

import { LANG_BY_ID, type TargetLang } from './langs'

/** Кусок строки перевода: обычный текст или оборот с подсказкой. */
export interface Seg {
  t: string
  /** Подсказка к обороту (из разметки {…|…}). */
  g?: string
}

/** Разобрать разметку подсказок. Битая разметка остаётся текстом (её ловит markupErrors). */
export function parseMarkup(s: string): Seg[] {
  const out: Seg[] = []
  const re = /\{([^{}|]+)\|([^{}|]+)\}/g
  let at = 0
  for (let m = re.exec(s); m; m = re.exec(s)) {
    if (m.index > at) out.push({ t: s.slice(at, m.index) })
    out.push({ t: m[1], g: m[2].trim() })
    at = m.index + m[0].length
  }
  if (at < s.length) out.push({ t: s.slice(at) })
  return out
}

/** Текст перевода без разметки — так, как его читает игрок. */
export function plain(s: string): string {
  return parseMarkup(s)
    .map((x) => x.t)
    .join('')
}

/** Ошибки разметки: непарные скобки, оборот без подсказки. */
export function markupErrors(s: string): string[] {
  const errs: string[] = []
  const rest = s.replace(/\{([^{}|]+)\|([^{}|]+)\}/g, '')
  if (/[{}]/.test(rest)) errs.push('непарная фигурная скобка или оборот без «|подсказки»')
  if (/\{[^{}]*\|\s*\}/.test(s)) errs.push('пустая подсказка')
  return errs
}

export interface Tok {
  t: string
  word: boolean
}

// Греческое слово: буквы (с ударениями), на конце может стоять апостроф выпадения гласной: σ’, απ’, τ’.
// «ό,τι» («всё, что») пишется с запятой внутри — это одно слово. Окончание порядкового числа после цифры
// («2ος», «3η», «1ου») — не слово: подсказка ему не нужна.
const WORD_EL = /[όΌ],τι(?![\p{L}\p{M}])|(?<![\p{N}\p{L}\p{M}])[\p{L}\p{M}]+(?:['’ʼ](?![\p{L}\p{M}]))?/gu
// Остальные языки: апостроф — только внутри слова (don’t, Ostap’s, gibt’s); на краю слова это кавычка.
// Дефис делит слово («twenty-five» — два слова). Окончание числа после цифры («15th», «1st») — не слово.
const WORD = /(?<![\p{N}\p{L}\p{M}])[\p{L}\p{M}]+(?:['’ʼ][\p{L}\p{M}]+)*/gu

/** Деление на слова и всё остальное (пробелы, знаки, цифры). */
export function tokens(s: string, lang: TargetLang): Tok[] {
  const out: Tok[] = []
  let at = 0
  for (const m of s.matchAll(lang === 'el' ? WORD_EL : WORD)) {
    if (m.index! > at) out.push({ t: s.slice(at, m.index), word: false })
    out.push({ t: m[0], word: true })
    at = m.index! + m[0].length
  }
  if (at < s.length) out.push({ t: s.slice(at), word: false })
  return out
}

const SCRIPT: Record<string, RegExp> = {
  Greek: /\p{Script=Greek}/u,
  Latin: /\p{Script=Latin}/u,
  Cyrillic: /\p{Script=Cyrillic}/u,
}

/** Слово написано буквами языка и требует подсказки (латиница в греческом тексте — «город N» — не требует). */
export const isTarget = (w: string, lang: TargetLang): boolean => SCRIPT[LANG_BY_ID[lang].script].test(w)

/** Ключ словаря: строчными, апостроф — один и тот же. */
export function lexKey(w: string, lang: TargetLang): string {
  return w.normalize('NFC').toLocaleLowerCase(lang).replace(/['ʼ]/g, '’')
}

/** Без ударений и диалитики — для слов, набранных прописными (на вывесках ударения не ставят). */
export function deaccent(w: string): string {
  return w.normalize('NFD').replace(/\p{M}/gu, '').normalize('NFC')
}

/** Слово набрано прописными (ΚΑΦΕΝΕΙΟ, BUREAU). */
export const isCaps = (w: string, lang: TargetLang): boolean =>
  w.length > 1 && w === w.toLocaleUpperCase(lang) && w !== w.toLocaleLowerCase(lang)

/** Запись словаря: «перевод формы|лемма|перевод леммы|разбор» (лемма — если форма от неё отличается). */
export interface LexEntry {
  gloss: string
  lemma?: string
  lemmaGloss?: string
  /** Грамматический разбор формы, как она стоит в тексте: «гл., аорист, 3 л. ед. ч.». */
  gram?: string
}

export function unpackLex(v: string): LexEntry {
  const [gloss, lemma, lemmaGloss, gram] = v.split('|')
  return { gloss, lemma: lemma || undefined, lemmaGloss: lemmaGloss || undefined, gram: gram || undefined }
}

/** Перевод формы в файле словаря может начинаться с разбора в квадратных скобках: «[гл., аорист, 3 л. ед. ч.] написал(а)». */
export function splitGram(gloss: string): { gram: string; gloss: string } {
  const m = /^\[([^[\]]+)\]\s*(.*)$/.exec(gloss)
  return m ? { gram: m[1].trim(), gloss: m[2].trim() } : { gram: '', gloss }
}

/** Ключ формы в словаре: точная форма, затем (для прописных) — без ударений. */
export function lexFind(lex: Record<string, string>, deacc: Map<string, string> | null, word: string, lang: TargetLang): string | null {
  const k = lexKey(word, lang)
  if (k in lex) return k
  const kk = deacc && isCaps(word, lang) ? deacc.get(deaccent(k)) : undefined
  return kk && kk in lex ? kk : null
}

/** Найти слово в словаре: точная форма, затем (для прописных) — без ударений. */
export function lookup(lex: Record<string, string>, deacc: Map<string, string> | null, word: string, lang: TargetLang): LexEntry | null {
  const k = lexFind(lex, deacc, word, lang)
  return k ? unpackLex(lex[k]) : null
}

/** Ключ заметки «как запомнить»: заметки пишутся к словарной форме (лемме), а если её нет — к самой форме. */
export function noteKey(formKey: string, entry: LexEntry, lang: TargetLang): string {
  return entry.lemma ? lexKey(entry.lemma, lang) : formKey
}

/** Указатель «форма без ударений → форма в словаре» для поиска прописных слов. */
export function deaccentIndex(lex: Record<string, string>): Map<string, string> {
  const m = new Map<string, string>()
  for (const k of Object.keys(lex)) {
    const d = deaccent(k)
    if (!m.has(d)) m.set(d, k)
  }
  return m
}
