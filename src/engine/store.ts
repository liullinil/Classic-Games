// Хранение прогресса в браузере (localStorage) и настройки.

import { isLang, type Lang } from '../i18n/langs'
import type { SaveData, SaveStore } from './types'

const key = (bookId: string) => `classics:${bookId}:save`
const SETTINGS_KEY = 'classics:settings'

export const browserStore: SaveStore = {
  read(bookId) {
    try {
      const raw = localStorage.getItem(key(bookId))
      return raw ? (JSON.parse(raw) as SaveData) : null
    } catch {
      return null
    }
  },
  write(bookId, data) {
    try {
      localStorage.setItem(key(bookId), JSON.stringify(data))
    } catch (e) {
      console.warn('[save] не удалось записать прогресс', e)
    }
  },
  clear(bookId) {
    try {
      localStorage.removeItem(key(bookId))
    } catch {
      /* хранилище недоступно */
    }
  },
}

export interface Settings {
  textSize: 's' | 'm' | 'l'
  /** Язык текста: русский подлинник или перевод с подсказками (для изучения языка: el, en…). */
  lang: Lang
  /** На языке изучения — русский подлинник под каждым абзацем. */
  ruUnder: boolean
}

const defaults: Settings = { textSize: 'm', lang: 'ru', ruUnder: false }

export function loadSettings(): Settings {
  try {
    const s = { ...defaults, ...(JSON.parse(localStorage.getItem(SETTINGS_KEY) ?? '{}') as Partial<Settings>) }
    return isLang(s.lang) ? s : { ...s, lang: 'ru' }
  } catch {
    return { ...defaults }
  }
}

export function saveSettings(s: Settings): void {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(s))
  } catch {
    /* хранилище недоступно */
  }
}

/** Изменить одну настройку, не трогая остальные: всегда от того, что записано сейчас (а не от старой копии окна). */
export function updateSettings(patch: Partial<Settings>): Settings {
  const s = { ...loadSettings(), ...patch }
  saveSettings(s)
  return s
}

// ───────────── старый ключ сохранения (до переноса по ссылке и QR-коду) ─────────────
// Ключ — сохранение, сжатое и записанное буквами: «C1.» + base64url(deflate(JSON)).
// Теперь перенос — ссылкой (engine/transfer.ts); старые ключи по-прежнему принимаются в «Загрузить».

const unb64 = (s: string): Uint8Array => {
  const norm = s.replace(/-/g, '+').replace(/_/g, '/')
  const bin = atob(norm + '='.repeat((4 - (norm.length % 4)) % 4))
  return Uint8Array.from(bin, (ch) => ch.charCodeAt(0))
}
async function pipe(bytes: Uint8Array, stream: CompressionStream | DecompressionStream): Promise<Uint8Array> {
  const out = new Blob([bytes as BlobPart]).stream().pipeThrough(stream)
  return new Uint8Array(await new Response(out).arrayBuffer())
}

/** Принять старый ключ: true — прогресс записан в этот браузер. */
export async function importSave(bookId: string, code: string): Promise<boolean> {
  try {
    const s = code.replace(/\s+/g, '')
    let bytes: Uint8Array
    if (s.startsWith('C1.')) bytes = await pipe(unb64(s.slice(3)), new DecompressionStream('deflate-raw'))
    else if (s.startsWith('P1.')) bytes = unb64(s.slice(3))
    else bytes = unb64(s)
    const d = JSON.parse(new TextDecoder().decode(bytes)) as SaveData
    if (d?.v !== 1 || d.book !== bookId || typeof d.ink !== 'string') return false
    browserStore.write(bookId, d)
    return true
  } catch {
    return false
  }
}
