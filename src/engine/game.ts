// Ядро «живой книги»: ведёт сценарий ink, разбирает теги, копит заметки и решения,
// сохраняет прогресс. Не знает ни про DOM, ни про localStorage — поэтому тот же класс
// гоняет автоматическая проверка сценария (scripts/check-story.mjs).

import { Story } from 'inkjs'
import type {
  BookDef,
  ChapterDef,
  ChapterSummary,
  DecisionRec,
  GameListener,
  LogEntry,
  NoteData,
  PathEntry,
  SaveData,
  SaveStore,
  StoryData,
  UIChoice,
  Vars,
  ViewState,
} from './types'

const LOG_TAIL = 90

interface InternalChoice extends UIChoice {
  canon: boolean
}

interface LineStyle {
  kind?: LogEntry['k']
  who?: string
  g?: boolean
  quotes?: string[]
}

/** FNV-1a: маленький устойчивый хеш строки. */
function hash(s: string): number {
  let h = 0x811c9dc5
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i)
    h = Math.imul(h, 0x01000193)
  }
  return h >>> 0
}

const emptyView = (): ViewState => ({ scene: null, time: null, cam: 'wide', flags: {}, clock: null })

export class Game {
  readonly story: Story
  view: ViewState = emptyView()
  log: LogEntry[] = []
  notes: Record<string, NoteData> = {}
  decisions: DecisionRec[] = []
  done: string[] = []
  chapterVars: Record<string, Vars> = {}
  unlocked: string[] = []
  /**
   * Путь игрока: главы в порядке прохождения и выбранные варианты. По нему другое устройство
   * переигрывает книгу и получает то же самое (перенос по QR-коду). null — сохранение старое, пути нет.
   */
  path: PathEntry[] = []
  /** Нажатий «Дальше» после последнего выбора в текущей главе (где остановился читатель). */
  tail = 0
  chapter: ChapterDef | null = null
  phase: 'idle' | 'card' | 'play' | 'end' = 'idle'
  /** Ошибки и предупреждения сценария (для проверки). */
  readonly problems: string[] = []

  private noting: string | null = null
  private pending: InternalChoice[] | null = null
  private meterCache: Record<string, number> = {}

  constructor(
    readonly book: BookDef,
    private readonly data: StoryData,
    private readonly store: SaveStore,
    private readonly ui: GameListener,
  ) {
    this.story = new Story(data.ink)
    this.story.onError = (message: string) => {
      this.problems.push(message)
      console.warn('[ink]', message)
    }
    for (const m of book.meters) {
      try {
        this.story.ObserveVariable(m.id, (_name: string, value: unknown) => this.onMeter(m.id, Number(value) || 0))
      } catch {
        this.problems.push(`В сценарии нет переменной «${m.id}»`)
      }
    }
    this.syncMeters()
  }

  // ───────────── состояние и сохранения ─────────────

  hasSave(): boolean {
    const d = this.store.read(this.book.id)
    return !!d && d.v === 1 && !!d.chapter
  }

  /** Краткие сведения о сохранении для заставки. */
  saveInfo(): { chapter: ChapterDef; phase: SaveData['phase']; at: number; done: string[] } | null {
    const d = this.store.read(this.book.id)
    if (!d || d.v !== 1) return null
    const chapter = this.book.chapters.find((c) => c.id === d.chapter)
    return chapter ? { chapter, phase: d.phase, at: d.at, done: d.done ?? [] } : null
  }

  /** Отпечаток главы: пока её сценарий не менялся, сохранение внутри неё поднимается как есть
   *  (выход новых глав его не сбивает). */
  private chapterHash(ch: ChapterDef): string {
    const h = this.data.hashes?.[ch.knot]
    return h ? `k:${h}` : this.data.hash
  }

  /** Сцены (в порядке появления) и говорящие главы — по скомпилированному сценарию. */
  chapterInfo(ch: ChapterDef | null = this.chapter): { id?: string; scenes: string[]; speakers: string[] } {
    if (!ch) return { scenes: [], speakers: [] }
    return { id: ch.id, scenes: this.data.scenes?.[ch.knot] ?? [], speakers: this.data.speakers?.[ch.knot] ?? [] }
  }

  meterValue(id: string): number {
    return this.meterCache[id] ?? 0
  }

  /** Сохранить сейчас же (кнопка «Сохранить»; обычно игра сохраняется сама на каждом шаге). */
  saveNow(): void {
    this.save()
  }

  private save(): void {
    if (!this.chapter || this.phase === 'idle') return
    const data: SaveData = {
      v: 1,
      book: this.book.id,
      hash: this.chapterHash(this.chapter),
      chapter: this.chapter.id,
      phase: this.phase,
      ink: this.story.state.toJson(),
      view: this.view,
      log: this.log.slice(-LOG_TAIL),
      noting: this.noting,
      notes: this.notes,
      decisions: this.decisions,
      done: this.done,
      chapterVars: this.chapterVars,
      unlocked: this.unlocked,
      at: Date.now(),
      path: this.path,
      tail: this.tail,
    }
    this.store.write(this.book.id, data)
  }

  /** Запись пути текущей главы. */
  private pathEntry(): PathEntry | null {
    const id = this.chapter?.id
    return (id && this.path.find((e) => e.ch === id)) || null
  }

  /** Начать книгу заново. Заметки и пройденные главы стираются. */
  newGame(): void {
    this.store.clear(this.book.id)
    this.notes = {}
    this.decisions = []
    this.done = []
    this.chapterVars = {}
    this.unlocked = []
    this.path = []
    this.tail = 0
    this.story.ResetState()
    this.syncMeters()
    this.startChapter(this.book.chapters[0].id, false)
  }

  /** Поднять сохранение. Возвращает false, если поднимать нечего. */
  resume(): boolean {
    const d = this.store.read(this.book.id)
    if (!d || d.v !== 1) return false
    const ch = this.book.chapters.find((c) => c.id === d.chapter)
    if (!ch) return false
    this.notes = d.notes ?? {}
    this.decisions = d.decisions ?? []
    this.done = d.done ?? []
    this.chapterVars = d.chapterVars ?? {}
    this.unlocked = d.unlocked ?? []
    // сохранение до записи пути: прочитанные главы — без выборов (их восстановят по решениям), текущая — тоже
    this.path = d.path ?? [...d.done, ...(d.done.includes(ch.id) ? [] : [ch.id])].map((id) => ({ ch: id, picks: null }))
    this.tail = d.tail ?? 0
    this.chapter = ch

    let loaded = false
    if (d.hash === this.chapterHash(ch)) {
      try {
        this.story.state.LoadJson(d.ink)
        loaded = true
      } catch (e) {
        console.warn('[save] состояние не поднялось, глава начнётся сначала', e)
      }
    }
    if (!loaded) {
      // Сценарий обновился (или сохранение повреждено): безопаснее начать главу сначала.
      if (d.phase === 'end') {
        // Глава уже пройдена — восстанавливаем только переменные.
        this.story.ResetState()
        this.applyVars(this.varsFromInkJson(d.ink))
        this.syncMeters()
        this.view = d.view ?? emptyView()
        this.log = d.log ?? []
        this.phase = 'end'
        this.save()
        return true
      }
      this.startChapter(ch.id, true, /* silent */ true)
      return true
    }
    this.view = d.view ?? emptyView()
    this.log = d.log ?? []
    this.noting = d.noting ?? null
    this.phase = d.phase
    this.syncMeters()
    return true
  }

  /** После resume(): показать интерфейсу, на чём остановились. */
  present(): void {
    if (!this.chapter) return
    this.ui.restore(this.view, this.log)
    if (this.phase === 'card') {
      this.ui.chapterStart(this.chapter)
    } else if (this.phase === 'end') {
      this.ui.chapterEnd(this.chapter, this.summary(this.chapter))
    } else if (!this.story.canContinue && this.story.currentChoices.length > 0) {
      this.presentChoices()
    } else {
      this.ui.waiting()
    }
  }

  // ───────────── главы ─────────────

  startChapter(id: string, replay: boolean, silent = false): void {
    const ch = this.book.chapters.find((c) => c.id === id)
    if (!ch) throw new Error(`Нет главы ${id}`)
    if (replay) {
      this.story.ResetState()
      const vars = this.chapterVars[id]
      if (vars) this.applyVars(vars)
      this.decisions = this.decisions.filter((d) => d.ch !== id)
    } else {
      this.chapterVars[id] = this.readVars()
    }
    this.story.ChoosePathString(ch.knot)
    this.syncMeters()
    this.chapter = ch
    // путь: глава начинается с чистого листа выборов (и при первом прочтении, и заново)
    const entry = this.path.find((e) => e.ch === id)
    if (entry) entry.picks = []
    else this.path.push({ ch: id, picks: [] })
    this.tail = 0
    this.view = emptyView()
    this.log = []
    this.pending = null
    this.noting = null
    this.phase = 'card'
    this.save()
    if (!silent) {
      this.ui.restore(this.view, this.log)
      this.ui.chapterStart(ch)
    }
  }

  /** Игрок закрыл заставку главы. */
  begin(): void {
    if (this.phase !== 'card') return
    this.phase = 'play'
    this.advance()
  }

  nextChapter(): boolean {
    if (!this.chapter) return false
    const i = this.book.chapters.indexOf(this.chapter)
    const next = this.book.chapters[i + 1]
    if (!next) return false
    this.startChapter(next.id, false)
    return true
  }

  private finishChapter(): void {
    const ch = this.chapter!
    if (!this.done.includes(ch.id)) this.done.push(ch.id)
    this.phase = 'end'
    this.save()
    this.ui.chapterEnd(ch, this.summary(ch))
  }

  summary(ch: ChapterDef): ChapterSummary {
    const all = this.data.notes[ch.knot] ?? []
    const found = all.filter((key) => this.notes[key]).length
    const i = this.book.chapters.indexOf(ch)
    return {
      decisions: this.decisions.filter((d) => d.ch === ch.id),
      notesFound: found,
      notesTotal: all.length,
      hasNext: i >= 0 && i < this.book.chapters.length - 1,
    }
  }

  /** Сколько заметок можно собрать во всех вышедших главах. */
  notesTotal(): number {
    const keys = new Set<string>()
    for (const ch of this.book.chapters) for (const k of this.data.notes[ch.knot] ?? []) keys.add(k)
    return keys.size
  }

  // ───────────── ход повествования ─────────────

  /** Показать следующую строку (или выбор, или конец главы). */
  next(): void {
    if (this.phase !== 'play' || this.pending) return
    this.tail++
    this.advance()
  }

  /** Показать следующую строку — сам шаг (без учёта нажатий «Дальше»). */
  private advance(): void {
    const s = this.story
    while (s.canContinue) {
      const raw = s.Continue() ?? ''
      const style = this.applyTags(s.currentTags ?? [])
      const text = raw.trim()
      if (!text) continue
      this.push(this.makeEntry(text, style), style)
      if (!s.canContinue && s.currentChoices.length > 0) this.presentChoices()
      else this.ui.waiting()
      this.save()
      return
    }
    if (s.currentChoices.length > 0) {
      this.presentChoices()
      this.save()
      return
    }
    this.finishChapter()
  }

  choose(index: number): void {
    const list = this.pending
    if (!list || this.phase !== 'play') return
    const c = list.find((x) => x.index === index)
    if (!c) return
    const ch = this.chapter!
    if (c.kind === 'opt') {
      const canonOpt = list.find((x) => x.canon)
      let canon: boolean | undefined
      if (canonOpt && !this.decisions.some((d) => d.ch === ch.id && d.canon === canonOpt.text)) {
        canon = c === canonOpt
        this.decisions.push({ ch: ch.id, pick: c.text, canon: canonOpt.text, ok: canon })
      }
      this.pushRaw({ k: 'pick', t: c.text, canon, think: c.think || undefined })
    } else if (c.kind === 'hot') {
      this.pushRaw({ k: 'look', t: c.text })
    }
    this.pending = null
    this.pathEntry()?.picks?.push(index)
    this.tail = 0
    if (c.meter) this.bumpMeter(c.meter, 1)
    this.story.ChooseChoiceIndex(index)
    this.advance()
  }

  /** Номер варианта «как в романе» среди предложенных (для автоматической проверки сценария). */
  canonIndex(): number | null {
    return this.pending?.find((c) => c.canon)?.index ?? null
  }

  private presentChoices(): void {
    let list: InternalChoice[] = this.story.currentChoices.map((c) => {
      const tags = (c.tags ?? []).map((t) => t.trim())
      const find = (p: string) => tags.find((t) => t.startsWith(p))?.slice(p.length).trim()
      const hot = find('hot:')
      return {
        index: c.index,
        text: c.text.trim(),
        kind: hot ? 'hot' : tags.includes('next') ? 'next' : 'opt',
        hot,
        meter: find('v:'),
        think: tags.includes('think'),
        canon: tags.includes('canon'),
      }
    })
    // В сценарии книжный вариант всегда стоит первым; игроку варианты показываются вперемешку
    // (порядок постоянный для данного решения, чтобы не прыгал при перезагрузке).
    const canonOpt = list.find((c) => c.canon)
    if (canonOpt) {
      const key = (c: InternalChoice) => hash(`${canonOpt.text}|${c.text}`)
      const opts = list.filter((c) => c.kind === 'opt').sort((a, b) => key(a) - key(b))
      let i = 0
      list = list.map((c) => (c.kind === 'opt' ? opts[i++] : c))
    }
    this.noting = null
    this.pending = list
    this.ui.choices(list.map(({ canon: _canon, ...rest }) => rest))
  }

  // ───────────── теги ─────────────

  private applyTags(tags: string[]): LineStyle {
    const style: LineStyle = {}
    let viewChanged = false
    let sceneChanged = false
    // монтажный стык действует один шаг
    if (this.view.cut) this.view = { ...this.view, cut: undefined }
    // эффекты запускаются после смены сцены, даже если тег fx стоит раньше тега scene
    const effects: string[] = []
    for (const raw of tags) {
      const tag = raw.trim()
      const colon = tag.indexOf(':')
      const key = (colon < 0 ? tag : tag.slice(0, colon)).trim()
      const val = colon < 0 ? '' : tag.slice(colon + 1).trim()
      switch (key) {
        case 'scene': {
          // scene: <id> [освещение] [; подпись]   («; -» — без подписи)
          const semi = val.indexOf(';')
          const head = (semi < 0 ? val : val.slice(0, semi)).trim()
          const caption = semi < 0 ? undefined : val.slice(semi + 1).trim()
          const [id, time] = head.split(/\s+/)
          this.view = { scene: id, time: time ?? null, cam: 'wide', flags: {}, clock: this.view.clock }
          this.noting = null
          sceneChanged = viewChanged = true
          const def = this.book.scenes[id]
          if (!def) this.problems.push(`Нет сцены «${id}»`)
          const title = caption ?? def?.title ?? ''
          if (title && title !== '-') this.pushRaw({ k: 'scene', t: title })
          break
        }
        case 'time':
          this.view = { ...this.view, time: val }
          viewChanged = true
          break
        case 'clock':
          this.view = { ...this.view, clock: val || null }
          viewChanged = true
          break
        case 'cam': {
          // cam: <вид> [cut] — cut: монтажный стык вместо перелёта камеры (дальние места, сквозь стены)
          const [name, mode] = val.split(/\s+/)
          this.view = { ...this.view, cam: name || 'wide', cut: mode === 'cut' || undefined }
          viewChanged = true
          this.checkView(name ?? '')
          break
        }
        case 'set': {
          const flags = { ...this.view.flags }
          for (const pair of val.split(/[,\s]+/).filter(Boolean)) {
            const [k, v] = pair.split('=')
            if (v === undefined) flags[k] = '1'
            else if (v === '') delete flags[k]
            else flags[k] = v
          }
          this.view = { ...this.view, flags }
          viewChanged = true
          break
        }
        case 'fx':
          effects.push(val)
          break
        case 'note':
          this.startNote(val)
          break
        case 'endnote':
          this.noting = null
          break
        case 'quote':
          ;(style.quotes ??= []).push(val)
          break
        case 'unlock':
          if (!this.unlocked.includes(val)) {
            this.unlocked.push(val)
            this.ui.unlock(val)
          }
          break
        case 'g':
          style.g = true
          break
        case 'sign':
        case 'verse':
          style.kind = key
          break
        case 'who':
          style.who = val
          break
        default:
          this.problems.push(`Неизвестный тег «${tag}»`)
      }
    }
    if (viewChanged) this.ui.view(this.view, sceneChanged)
    for (const name of effects) this.ui.fx(name)
    return style
  }

  private checkView(name: string): void {
    const def = this.view.scene ? this.book.scenes[this.view.scene] : null
    if (def && name && !def.views[name]) this.problems.push(`В сцене «${def.id}» нет вида «${name}»`)
  }

  private startNote(val: string): void {
    const slash = val.indexOf('/')
    const cat = slash < 0 ? 'вещи' : val.slice(0, slash).trim()
    const title = slash < 0 ? val : val.slice(slash + 1).trim()
    if (!this.book.noteCategories.some((c) => c.id === cat)) this.problems.push(`Неизвестный раздел заметок «${cat}»`)
    const key = `${cat}/${title}`
    const isNew = !this.notes[key]
    if (isNew) this.notes[key] = { cat, title, text: [], ch: this.chapter?.id ?? '' }
    this.noting = key
    this.ui.note(this.notes[key], isNew)
  }

  private makeEntry(text: string, style: LineStyle): LogEntry {
    let who = style.who
    const m = /^@([a-z0-9_]+):\s*/i.exec(text)
    if (m) {
      who = m[1]
      text = text.slice(m[0].length)
    }
    if (who && !this.book.speakers[who]) this.problems.push(`Нет персонажа «${who}»`)
    const entry: LogEntry = { k: style.kind ?? (who ? 's' : 'n'), t: text }
    if (who) entry.who = who
    if (style.g) entry.g = true
    return entry
  }

  private push(entry: LogEntry, style: LineStyle): void {
    if (!entry.g) {
      if (this.noting) {
        const note = this.notes[this.noting]
        if (note && !note.text.includes(entry.t)) note.text.push(entry.t)
      }
      for (const quote of style.quotes ?? []) {
        const key = `фразы/${quote}`
        if (this.notes[key]) continue
        this.notes[key] = { cat: 'фразы', title: quote, text: [entry.t], ch: this.chapter?.id ?? '' }
        this.ui.note(this.notes[key], true)
      }
    }
    this.pushRaw(entry)
  }

  private pushRaw(entry: LogEntry): void {
    this.log.push(entry)
    if (this.log.length > LOG_TAIL * 2) this.log = this.log.slice(-LOG_TAIL)
    this.ui.line(entry)
  }

  // ───────────── переменные и «три лица» ─────────────

  private bumpMeter(id: string, delta: number): void {
    try {
      const vs = this.story.variablesState as unknown as Record<string, unknown>
      vs[id] = (Number(vs[id]) || 0) + delta
    } catch {
      this.problems.push(`В сценарии нет переменной «${id}»`)
    }
  }

  private onMeter(id: string, value: number): void {
    const prev = this.meterCache[id] ?? 0
    this.meterCache[id] = value
    if (value !== prev) this.ui.meter(id, value, value - prev)
  }

  private syncMeters(): void {
    const vs = this.story.variablesState as unknown as Record<string, unknown>
    for (const m of this.book.meters) {
      try {
        this.meterCache[m.id] = Number(vs[m.id]) || 0
      } catch {
        this.meterCache[m.id] = 0
      }
    }
  }

  private readVars(): Vars {
    return this.varsFromInkJson(this.story.state.toJson())
  }

  private varsFromInkJson(json: string): Vars {
    const out: Vars = {}
    try {
      const vs = (JSON.parse(json).variablesState ?? {}) as Record<string, unknown>
      for (const [k, v] of Object.entries(vs)) {
        if (typeof v === 'number' || typeof v === 'boolean') out[k] = v
        else if (typeof v === 'string' && v.startsWith('^')) out[k] = v.slice(1)
      }
    } catch {
      /* пустое или битое состояние — переменных нет */
    }
    return out
  }

  private applyVars(vars: Vars): void {
    const vs = this.story.variablesState as unknown as Record<string, unknown>
    for (const [k, v] of Object.entries(vars)) {
      try {
        vs[k] = v
      } catch {
        /* переменную убрали из сценария */
      }
    }
  }
}
