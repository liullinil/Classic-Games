// Перенос прогресса на другое устройство — по QR-коду или ссылке.
//
// В ссылке лежит не само сохранение (к концу романа это сотни килобайт записей книжки), а путь игрока:
// главы в порядке прохождения и номера выбранных вариантов, плюс настройки. Ссылка выходит короткой
// (на весь роман — около 500 знаков) и помещается в QR-код. Другое устройство переигрывает книгу по
// этому пути — быстро и без экрана — и получает те же записи книжки, решения, «три лица» и место в тексте.
//
// Ссылка: <адрес игры>#p=<base64url(deflate-raw(запись))>. После «#» — чтобы данные не уходили на сервер.
// Запись (v1): версия · книга · настройки · главы [номер главы, число выборов, выборы…] · фаза последней главы · «Дальше».

import { Game } from './game'
import type { BookDef, DecisionRec, GameListener, PathEntry, SaveData, StoryData, UIChoice } from './types'
import type { Settings } from './store'
import { LANG_ORDER } from '../i18n/langs'

export interface Transfer {
  book: string
  settings: Settings
  /** Главы по порядку прохождения; у всех выборы известны. */
  path: { ch: string; picks: number[] }[]
  /** Где остановились в последней главе: заставка, чтение или конец. */
  phase: SaveData['phase']
  /** Нажатий «Дальше» после последнего выбора в последней главе. */
  tail: number
}

const VERSION = 1
export const LINK_PARAM = 'p'

// ───────────── двоичная запись ─────────────

class Writer {
  private readonly out: number[] = []
  byte(b: number): void {
    this.out.push(b & 0xff)
  }
  uint(n: number): void {
    let v = Math.max(0, Math.floor(n))
    while (v >= 0x80) {
      this.out.push((v & 0x7f) | 0x80)
      v = Math.floor(v / 128)
    }
    this.out.push(v)
  }
  str(s: string): void {
    const b = new TextEncoder().encode(s)
    this.uint(b.length)
    for (const x of b) this.out.push(x)
  }
  bytes(): Uint8Array {
    return Uint8Array.from(this.out)
  }
}

class Reader {
  private at = 0
  constructor(private readonly b: Uint8Array) {}
  byte(): number {
    if (this.at >= this.b.length) throw new Error('конец записи')
    return this.b[this.at++]
  }
  uint(): number {
    let v = 0
    let mul = 1
    for (let i = 0; i < 6; i++) {
      const x = this.byte()
      v += (x & 0x7f) * mul
      if (!(x & 0x80)) return v
      mul *= 128
    }
    throw new Error('слишком длинное число')
  }
  str(): string {
    const n = this.uint()
    if (this.at + n > this.b.length) throw new Error('конец записи')
    const s = new TextDecoder().decode(this.b.subarray(this.at, this.at + n))
    this.at += n
    return s
  }
}

const b64url = (bytes: Uint8Array): string => {
  let bin = ''
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000))
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}
const unb64url = (s: string): Uint8Array => {
  const norm = s.replace(/-/g, '+').replace(/_/g, '/')
  const bin = atob(norm + '='.repeat((4 - (norm.length % 4)) % 4))
  return Uint8Array.from(bin, (ch) => ch.charCodeAt(0))
}
async function pipe(bytes: Uint8Array, stream: CompressionStream | DecompressionStream): Promise<Uint8Array> {
  const out = new Blob([bytes as BlobPart]).stream().pipeThrough(stream)
  return new Uint8Array(await new Response(out).arrayBuffer())
}

const SIZES: Settings['textSize'][] = ['s', 'm', 'l']
const PHASES: SaveData['phase'][] = ['card', 'play', 'end']

/** Перенос → строка для ссылки (base64url; сжатая, если браузер умеет). */
export async function encodeTransfer(t: Transfer, book: BookDef): Promise<string> {
  const w = new Writer()
  w.byte(VERSION)
  w.str(t.book)
  // размер — биты 0–1; бит 2 — «греческий» (как в первых ссылках); биты 4–6 — номер языка в LANG_ORDER
  const li = Math.max(0, LANG_ORDER.indexOf(t.settings.lang))
  w.byte(Math.max(0, SIZES.indexOf(t.settings.textSize)) | (t.settings.lang === 'el' ? 4 : 0) | (t.settings.ruUnder ? 8 : 0) | (li << 4))
  w.uint(t.path.length)
  for (const e of t.path) {
    w.uint(Math.max(0, book.chapters.findIndex((c) => c.id === e.ch)))
    w.uint(e.picks.length)
    for (const p of e.picks) w.uint(p)
  }
  w.byte(Math.max(0, PHASES.indexOf(t.phase)))
  w.uint(t.tail)
  const raw = w.bytes()
  if (typeof CompressionStream === 'function') {
    try {
      return 'z' + b64url(await pipe(raw, new CompressionStream('deflate-raw')))
    } catch {
      /* без сжатия */
    }
  }
  return 'r' + b64url(raw)
}

/** Строка из ссылки → перенос (null — не наша или повреждена). */
export async function decodeTransfer(s: string, book: BookDef): Promise<Transfer | null> {
  try {
    const kind = s[0]
    let raw: Uint8Array
    if (kind === 'z') raw = await pipe(unb64url(s.slice(1)), new DecompressionStream('deflate-raw'))
    else if (kind === 'r') raw = unb64url(s.slice(1))
    else return null
    const r = new Reader(raw)
    if (r.byte() !== VERSION) return null
    const bookId = r.str()
    if (bookId !== book.id) return null
    const sb = r.byte()
    const li = (sb >> 4) & 7
    const settings: Settings = { textSize: SIZES[sb & 3] ?? 'm', lang: li ? (LANG_ORDER[li] ?? 'ru') : sb & 4 ? 'el' : 'ru', ruUnder: !!(sb & 8) }
    const n = r.uint()
    if (n > 500) return null
    const path: Transfer['path'] = []
    for (let i = 0; i < n; i++) {
      const ch = book.chapters[r.uint()]
      const k = r.uint()
      if (k > 20000) return null
      const picks: number[] = []
      for (let j = 0; j < k; j++) picks.push(r.uint())
      if (ch) path.push({ ch: ch.id, picks })
    }
    const phase = PHASES[r.byte()] ?? 'play'
    const tail = r.uint()
    return path.length ? { book: bookId, settings, path, phase, tail } : null
  } catch {
    return null
  }
}

// ───────────── ссылка ─────────────

/** Ссылка на игру с переносом. */
export function transferLink(payload: string): string {
  return `${location.origin}${location.pathname}#${LINK_PARAM}=${payload}`
}

/** Строка переноса из ссылки, её части «#p=…» или из адресной строки (null — переноса нет). */
export function payloadFrom(text: string): string | null {
  const m = new RegExp(`(?:^|[#&?])${LINK_PARAM}=([A-Za-z0-9_-]+)`).exec(text.trim())
  return m ? m[1] : null
}

// ───────────── перенос из текущей игры ─────────────

export interface Prepared {
  transfer: Transfer
  /** Текущая глава на другом устройстве начнётся сначала (игра начата до записи выборов). */
  restart: boolean
}

/**
 * Собрать перенос из текущей игры. Если в пути есть главы без записанных выборов (старое сохранение),
 * они восстанавливаются переигрыванием по решениям игрока — и запоминаются в пути игры.
 */
export async function prepareTransfer(game: Game, data: StoryData, settings: Settings): Promise<Prepared> {
  const phase = game.phase === 'idle' ? 'card' : game.phase
  const known = game.path.every((e) => e.picks !== null)
  if (known) {
    return {
      transfer: { book: game.book.id, settings, path: game.path.map((e) => ({ ch: e.ch, picks: [...(e.picks ?? [])] })), phase, tail: game.tail },
      restart: false,
    }
  }
  const res = await replay(game.book, data, game.path, { phase, tail: game.tail }, game.decisions)
  const lastEntry = game.path[game.path.length - 1]
  const restart = !!lastEntry && lastEntry.picks === null && phase !== 'end'
  // прочитанные главы теперь с выборами — в следующий раз переигрывать не придётся
  for (const e of game.path) {
    if (e.picks === null && game.done.includes(e.ch)) e.picks = res.path.find((x) => x.ch === e.ch)?.picks ?? null
  }
  game.saveNow()
  return {
    transfer: { book: game.book.id, settings, path: res.path, phase: restart ? 'card' : phase, tail: restart ? 0 : game.tail },
    restart,
  }
}

// ───────────── переигрывание пути ─────────────

export interface ReplayResult {
  save: SaveData
  /** Путь с номерами выборов (для старых сохранений — восстановленными по решениям). */
  path: { ch: string; picks: number[] }[]
  /** Главы, где выборы пришлось подобрать (путь не совпал со сценарием). */
  guessed: string[]
}

/** Чем выбрать, когда выбор не записан: по решению игрока (если оно известно), иначе «как в романе». */
function fallbackPick(list: UIChoice[], canon: number | null, ch: string, decisions: DecisionRec[]): number {
  if (canon !== null) {
    const canonText = list.find((c) => c.index === canon)?.text
    const d = decisions.find((x) => x.ch === ch && x.canon === canonText)
    const mine = d ? list.find((c) => c.text === d.pick) : undefined
    return (mine ?? list.find((c) => c.index === canon) ?? list[0]).index
  }
  const rest = list.filter((c) => c.kind !== 'next')
  return (rest.find((c) => c.kind === 'hot') ?? list.find((c) => c.kind === 'opt') ?? list[0]).index
}

/**
 * Переиграть книгу по пути без экрана. Главы — по порядку; в последней — до места, где остановились.
 * `decisions` — решения игрока (для глав, где выборы не записаны: старые сохранения).
 */
export async function replay(
  book: BookDef,
  data: StoryData,
  path: PathEntry[],
  last: { phase: SaveData['phase']; tail: number },
  decisions: DecisionRec[] = [],
  onProgress?: (done: number, total: number) => void,
): Promise<ReplayResult> {
  let saved: SaveData | null = null
  const store = {
    read: () => saved,
    write: (_id: string, d: SaveData) => {
      saved = d
    },
    clear: () => {
      saved = null
    },
  }
  let pending: UIChoice[] | null = null
  let waiting = false
  let ended = false
  const ui: GameListener = {
    restore() {},
    line() {},
    view() {},
    fx() {},
    note() {},
    meter() {},
    unlock() {},
    chapterStart() {},
    choices(list) {
      pending = list
      waiting = false
    },
    waiting() {
      waiting = true
      pending = null
    },
    chapterEnd() {
      ended = true
    },
  }
  const g = new Game(book, data, store, ui)
  g.newGame()
  g.path = []
  const out: ReplayResult['path'] = []
  const guessed: string[] = []
  const entries = path.filter((e) => book.chapters.some((c) => c.id === e.ch))
  for (let i = 0; i < entries.length; i++) {
    const e = entries[i]
    const isLast = i === entries.length - 1
    // выборы не записаны и глава не дочитана (старое сохранение) — она начнётся сначала
    const restart = isLast && e.picks === null && last.phase !== 'end'
    pending = null
    waiting = false
    ended = false
    g.startChapter(e.ch, false, true)
    const picks: number[] = []
    out.push({ ch: e.ch, picks })
    if (isLast && (last.phase === 'card' || restart)) break
    g.begin()
    let k = 0
    let tail = 0
    let steps = 0
    let off = false
    while (!ended && steps++ < 20000) {
      if (pending) {
        const list: UIChoice[] = pending
        const known = e.picks && k < e.picks.length ? e.picks[k] : null
        // текущая глава: записанные выборы кончились — дальше читатель ещё не дошёл
        if (isLast && last.phase !== 'end' && e.picks && known === null) break
        let idx: number
        if (known !== null && list.some((c) => c.index === known)) idx = known
        else {
          if (e.picks) off = true
          idx = fallbackPick(list, g.canonIndex(), e.ch, decisions)
        }
        k++
        picks.push(idx)
        pending = null
        g.choose(idx)
      } else if (waiting) {
        if (isLast && last.phase !== 'end' && (!e.picks || k >= e.picks.length)) {
          if (tail >= last.tail) break
          tail++
        }
        waiting = false
        g.next()
      } else break
    }
    if (off) guessed.push(e.ch)
    onProgress?.(i + 1, entries.length)
    // дать странице перерисоваться (индикатор переноса)
    await new Promise((r) => setTimeout(r, 0))
  }
  g.saveNow()
  if (!saved) throw new Error('перенос: сохранение не получилось')
  return { save: saved, path: out, guessed }
}
