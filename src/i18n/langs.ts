// Языки для изучения: текст романа на другом языке, у каждого слова — подсказка по-русски
// (перевод формы, её разбор, словарная форма, «как запомнить»). Общий список для игры и для scripts/i18n.mjs.
//
// Перевод книги на язык — books/<книга>/i18n/<id>/ (правила — README.md там же); язык появляется в «Настройках»,
// как только переведена хотя бы одна глава (i18n/<id>/ready.txt).

export type Lang = 'ru' | 'el' | 'en' | 'de' | 'es' | 'tt'
export type TargetLang = Exclude<Lang, 'ru'>

export interface LangDef {
  id: TargetLang
  /** Самоназвание — на кнопке в «Настройках». */
  native: string
  /** Метка на кнопке «Настройки», пока текст по-русски: «ΕΛ · EN». */
  short: string
  /** Буква на кнопках размера текста. */
  sample: string
  /** Язык голоса для «Произнести» (BCP 47). */
  speech: string
  /** Название по-русски (вин. п.): «перевод на новогреческий». */
  ru: string
  /** Письменность: слово из этих букв требует подсказки (латинская «N» в греческом тексте — нет). */
  script: 'Greek' | 'Latin' | 'Cyrillic'
}

export const LANGS: readonly LangDef[] = [
  { id: 'el', native: 'Ελληνικά', short: 'ΕΛ', sample: 'Α', speech: 'el-GR', ru: 'новогреческий', script: 'Greek' },
  { id: 'en', native: 'English', short: 'EN', sample: 'A', speech: 'en-GB', ru: 'английский', script: 'Latin' },
  { id: 'de', native: 'Deutsch', short: 'DE', sample: 'A', speech: 'de-DE', ru: 'немецкий', script: 'Latin' },
  { id: 'es', native: 'Español', short: 'ES', sample: 'A', speech: 'es-ES', ru: 'испанский', script: 'Latin' },
  { id: 'tt', native: 'Татарча', short: 'ТТ', sample: 'Ә', speech: 'tt-RU', ru: 'татарский', script: 'Cyrillic' },
]

export const LANG_BY_ID = Object.fromEntries(LANGS.map((l) => [l.id, l])) as Record<TargetLang, LangDef>

/** Все языки текста по порядку (номер — в ссылке переноса прогресса: не переставлять, только дописывать). */
export const LANG_ORDER: readonly Lang[] = ['ru', 'el', 'en', 'de', 'es', 'tt']

export const isLang = (x: unknown): x is Lang => typeof x === 'string' && (LANG_ORDER as readonly string[]).includes(x)
