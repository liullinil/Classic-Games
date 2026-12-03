// Хранение прогресса в браузере (localStorage) и настройки.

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
  /** Язык текста: русский подлинник или греческий перевод с подсказками (для изучения языка). */
  lang: 'ru' | 'el'
  /** В греческом режиме — русский подлинник под каждым абзацем. */
  ruUnder: boolean
}

const defaults: Settings = { textSize: 'm', lang: 'ru', ruUnder: false }

export function loadSettings(): Settings {
  try {
    return { ...defaults, ...(JSON.parse(localStorage.getItem(SETTINGS_KEY) ?? '{}') as Partial<Settings>) }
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

// ───────────── ключ сохранения: перенести прогресс в другой браузер ─────────────
// Ключ — сохранение, сжатое и записанное буквами: «C1.» + base64url(deflate(JSON)).
// Старые коды (просто base64 от JSON) тоже принимаются.

const b64url = (bytes: Uint8Array): string => {
  let bin = ''
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000))
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}
const unb64 = (s: string): Uint8Array => {
  const norm = s.replace(/-/g, '+').replace(/_/g, '/')
  const bin = atob(norm + '='.repeat((4 - (norm.length % 4)) % 4))
  return Uint8Array.from(bin, (ch) => ch.charCodeAt(0))
}
async function pipe(bytes: Uint8Array, stream: CompressionStream | DecompressionStream): Promise<Uint8Array> {
  const out = new Blob([bytes as BlobPart]).stream().pipeThrough(stream)
  return new Uint8Array(await new Response(out).arrayBuffer())
}

/** Ключ сохранения этой книги (null — сохранения нет). */
export async function exportSave(bookId: string): Promise<string | null> {
  const d = browserStore.read(bookId)
  if (!d) return null
  // журнал на экране не нужен целиком — хватит последних строк, чтобы было видно, где остановились
  const slim: SaveData = { ...d, log: (d.log ?? []).slice(-24) }
  const json = new TextEncoder().encode(JSON.stringify(slim))
  if (typeof CompressionStream === 'function') {
    try {
      return 'C1.' + b64url(await pipe(json, new CompressionStream('deflate-raw')))
    } catch {
      /* без сжатия */
    }
  }
  return 'P1.' + b64url(json)
}

/** Принять ключ: true — прогресс записан в этот браузер. */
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
