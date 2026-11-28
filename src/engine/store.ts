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
}

const defaults: Settings = { textSize: 'm' }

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

/** Сохранение как текст — чтобы перенести прогресс с компьютера на телефон и обратно. */
export function exportSave(bookId: string): string | null {
  const d = browserStore.read(bookId)
  if (!d) return null
  const bytes = new TextEncoder().encode(JSON.stringify(d))
  let bin = ''
  for (const b of bytes) bin += String.fromCharCode(b)
  return btoa(bin)
}

export function importSave(bookId: string, code: string): boolean {
  try {
    const bin = atob(code.trim())
    const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0))
    const d = JSON.parse(new TextDecoder().decode(bytes)) as SaveData
    if (d?.v !== 1 || d.book !== bookId || typeof d.ink !== 'string') return false
    browserStore.write(bookId, d)
    return true
  } catch {
    return false
  }
}
