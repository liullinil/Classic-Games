// Греческий текст перевода: разметка подсказок, деление на слова, ключи словаря.
// Общий код для игры и для проверки переводов (scripts/i18n.mjs) — чтобы слово делилось одинаково.
//
// Разметка в переводе: {греческие слова|подсказка} — подсказка к слову или обороту именно в этом месте
// («{έσπασε ο πάγος|лёд тронулся}»). Остальные слова берут подсказку из словаря форм.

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

// Слово: буквы (с ударениями), на конце может стоять апостроф выпадения гласной: σ’, απ’, τ’.
// «ό,τι» («всё, что») пишется с запятой внутри — это одно слово. Окончание порядкового числа после цифры
// («2ος», «3η», «1ου») — не слово: подсказка ему не нужна.
const WORD = /[όΌ],τι(?![\p{L}\p{M}])|(?<![\p{N}\p{L}\p{M}])[\p{L}\p{M}]+(?:['’ʼ](?![\p{L}\p{M}]))?/gu

/** Деление на слова и всё остальное (пробелы, знаки, цифры). */
export function tokens(s: string): Tok[] {
  const out: Tok[] = []
  let at = 0
  for (const m of s.matchAll(WORD)) {
    if (m.index! > at) out.push({ t: s.slice(at, m.index), word: false })
    out.push({ t: m[0], word: true })
    at = m.index! + m[0].length
  }
  if (at < s.length) out.push({ t: s.slice(at), word: false })
  return out
}

/** В слове есть греческие буквы (латиница — «город N» — подсказки не требует). */
export const isGreek = (w: string): boolean => /\p{Script=Greek}/u.test(w)

/** Ключ словаря: строчными, апостроф — один и тот же. */
export function lexKey(w: string): string {
  return w.normalize('NFC').toLocaleLowerCase('el').replace(/['ʼ]/g, '’')
}

/** Без ударений и диалитики — для слов, набранных прописными (на вывесках ударения не ставят). */
export function deaccent(w: string): string {
  return w.normalize('NFD').replace(/\p{M}/gu, '').normalize('NFC')
}

/** Слово набрано прописными (ΚΑΦΕΝΕΙΟ). */
export const isCaps = (w: string): boolean => w.length > 1 && w === w.toLocaleUpperCase('el') && w !== w.toLocaleLowerCase('el')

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
export function lexFind(lex: Record<string, string>, deacc: Map<string, string> | null, word: string): string | null {
  const k = lexKey(word)
  if (k in lex) return k
  const kk = deacc && isCaps(word) ? deacc.get(deaccent(k)) : undefined
  return kk && kk in lex ? kk : null
}

/** Найти слово в словаре: точная форма, затем (для прописных) — без ударений. */
export function lookup(lex: Record<string, string>, deacc: Map<string, string> | null, word: string): LexEntry | null {
  const k = lexFind(lex, deacc, word)
  return k ? unpackLex(lex[k]) : null
}

/** Ключ заметки «как запомнить»: заметки пишутся к словарной форме (лемме), а если её нет — к самой форме. */
export function noteKey(formKey: string, entry: LexEntry): string {
  return entry.lemma ? lexKey(entry.lemma) : formKey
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

/** Неразрывный пробел после коротких слов (артикли, частицы): «ο κόσμος», «να πάει» не разрываются строкой. */
export function typoEl(s: string): string {
  return s.replace(/(^|[\s(«])([\p{Script=Greek}]{1,2})\s+(?=\S)/gu, '$1$2 ').replace(/\s+—/g, ' —')
}
