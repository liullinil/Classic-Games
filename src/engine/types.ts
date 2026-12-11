// Общие типы движка «живой книги».

import type { TargetLang } from '../i18n/langs'

/** Прямоугольник вида камеры в координатах сцены: x, y, ширина, высота. */
export type Rect = [number, number, number, number]

export interface SceneDef {
  id: string
  /** Подпись места, которая появляется в тексте при смене сцены. */
  title: string
  size: [number, number]
  /** Внутренняя SVG-разметка сцены. */
  svg: string
  /** Виды камеры. Обязателен вид `wide`. Вид с именем персонажа или предмета включается сам. */
  views: Record<string, Rect>
  /** Точки, в которых рисуются метки предметов для осмотра. */
  hotspots: Record<string, [number, number]>
}

export interface SpeakerDef {
  name: string
  /** SVG-портрет (внутренняя разметка, поле 200×200). */
  portrait?: string
}

export interface ChapterDef {
  id: string
  /** Узел сценария ink, с которого начинается глава. */
  knot: string
  num: string
  title: string
  part: string
  /** Коротко — о чём глава (для оглавления). */
  desc?: string
}

/** Объёмные сцены: каждая — отдельный кусок сборки и подгружается, только когда понадобится. */
export interface Scenes3DSource {
  /** Есть ли у сцены объёмная версия. */
  has(id: string): boolean
  /** Подгрузить объёмную сцену (повторный вызов отдаёт уже загруженную). */
  load(id: string): Promise<import('../stage3d/diorama').Scene3D>
}

export interface MeterDef {
  id: string
  name: string
  hint: string
  /** Скрыт, пока сценарий не откроет его тегом `unlock`. */
  hidden?: boolean
}

export interface BookDef {
  id: string
  title: string
  /** Заглавие на афише, по строкам. */
  titleLines: string[]
  authors: string
  /** Авторы в родительном падеже: «роман … ». */
  authorsGen: string
  year: string
  tagline: string
  /** Что уже вышло: подпись на афише. */
  scope: string
  /** Иллюстрация афиши: SVG-разметка, поле 600×760. */
  cover: string
  storyUrl: string
  chapters: ChapterDef[]
  /** Главы в работе: при разработке открываются по ?chapter=, проверяются по CHAPTERS=ch4,ch5. */
  drafts?: ChapterDef[]
  /** Главы, которые ещё не вышли (для оглавления). */
  upcoming: { num: string; title: string; desc?: string }[]
  scenes: Record<string, SceneDef>
  /** Объёмные версии сцен (если устройство умеет WebGL); иначе берётся плоская из scenes. */
  scenes3d?: Scenes3DSource
  /** Внешность говорящих — для портретов-фотокарточек с лиц кукол. */
  /** Лица говорящих к главе (id главы): герой на портрете выглядит так, как в этой главе. */
  faces3d?: (chapter?: string) => Promise<Record<string, import('../stage3d/doll-parts').DollLook>>
  speakers: Record<string, SpeakerDef>
  meters: MeterDef[]
  noteCategories: { id: string; name: string }[]
  /** Переводы для изучения языков (Ελληνικά, English…): по главам и для книги в целом (имена, заголовки). */
  i18n?: Partial<Record<TargetLang, TranslationSource>>
}

/** Перевод главы: строки (русский текст как в игре → перевод с разметкой подсказок) и словарь форм. */
export interface LangPack {
  lines: Record<string, string>
  /** Форма (строчными) → «перевод формы|лемма|перевод леммы|разбор формы». */
  lex: Record<string, string>
  /** Словарная форма (или сама форма) → заметка «как запомнить»: этимология, русские слова того же корня, интересное. */
  notes?: Record<string, string>
  /** Надписи книги на языке (заглавие, подзаголовок, «три лица», разделы книжки, описания глав) — без подсказок к словам. */
  ui?: Record<string, string>
}

export interface TranslationSource {
  /** Есть ли перевод (id главы или 'book' — имена и заголовки). */
  has(id: string): boolean
  load(id: string): Promise<LangPack | null>
}

/** Скомпилированный сценарий (см. scripts/ink-compile.mjs). */
export interface StoryData {
  ink: Record<string, unknown>
  /** Узел главы → ключи заметок, которые в ней можно собрать. */
  notes: Record<string, string[]>
  /** Узел главы → сцены в порядке появления (по ним заранее лепятся куклы и грузятся декорации). */
  scenes?: Record<string, string[]>
  /** Узел главы → говорящие (для портретов-фотокарточек). */
  speakers?: Record<string, string[]>
  /** Узел главы → отпечаток его содержимого: сохранение внутри главы переживает выход новых глав. */
  hashes?: Record<string, string>
  hash: string
}

export interface ViewState {
  scene: string | null
  /** Вариант освещения сцены: morning, evening, night… */
  time: string | null
  cam: string
  flags: Record<string, string>
  /** Подпись «дата · час» в углу сцены. */
  clock: string | null
  /** Этот шаг — монтажный стык (`# cam: вид cut`): камера встаёт сразу, без перелёта. */
  cut?: boolean
}

export interface LogEntry {
  /** n — повествование, s — реплика, sign — вывеска, verse — стихи,
   *  pick — выбор игрока, look — осмотр предмета, scene — смена места. */
  k: 'n' | 's' | 'sign' | 'verse' | 'pick' | 'look' | 'scene'
  t: string
  who?: string
  /** Текст дописан для игры (не цитата из книги). */
  g?: boolean
  /** Для выбора: совпал ли он с романом. */
  canon?: boolean
  think?: boolean
}

export interface UIChoice {
  index: number
  text: string
  kind: 'opt' | 'hot' | 'next'
  hot?: string
  meter?: string
  think?: boolean
}

export interface NoteData {
  cat: string
  title: string
  text: string[]
  ch: string
}

export interface DecisionRec {
  ch: string
  pick: string
  canon: string
  ok: boolean
}

export interface ChapterSummary {
  decisions: DecisionRec[]
  notesFound: number
  notesTotal: number
  hasNext: boolean
}

export type Vars = Record<string, number | string | boolean>

export interface SaveData {
  v: 1
  book: string
  hash: string
  chapter: string | null
  phase: 'card' | 'play' | 'end'
  ink: string
  view: ViewState
  log: LogEntry[]
  noting: string | null
  notes: Record<string, NoteData>
  decisions: DecisionRec[]
  done: string[]
  chapterVars: Record<string, Vars>
  unlocked: string[]
  at: number
  /** Путь игрока: главы в порядке прохождения и номера выбранных вариантов (для переноса на другое устройство). */
  path?: PathEntry[] | null
  /** Сколько раз нажато «Дальше» после последнего выбора в текущей главе. */
  tail?: number
}

/**
 * Глава в пути игрока. `picks` — номера вариантов по порядку; null — неизвестны
 * (сохранение сделано до того, как игра стала их записывать).
 */
export interface PathEntry {
  ch: string
  picks: number[] | null
}

export interface SaveStore {
  read(bookId: string): SaveData | null
  write(bookId: string, data: SaveData): void
  clear(bookId: string): void
}

/** То, что движок сообщает интерфейсу. */
export interface GameListener {
  /** Полная перерисовка (после загрузки сохранения или начала главы). */
  restore(view: ViewState, log: LogEntry[]): void
  line(entry: LogEntry): void
  view(view: ViewState, sceneChanged: boolean): void
  fx(name: string): void
  choices(list: UIChoice[]): void
  waiting(): void
  note(note: NoteData, isNew: boolean): void
  meter(id: string, value: number, delta: number): void
  unlock(id: string): void
  chapterStart(ch: ChapterDef): void
  chapterEnd(ch: ChapterDef, summary: ChapterSummary): void
}
