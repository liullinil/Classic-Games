// Лица говорящих — для портретов-фотокарточек (снимаются с кукол, когда герой заговорит).
// Сами объёмные сцены подхватываются по файлам art3d/<id>.ts (см. book.ts), каждая — отдельным куском.
//
// Говорящие следующих глав — по файлу на главу в art3d/faces/chNN.ts (подхватываются сами):
//   export const faces: Record<string, DollLook> = { ostap: OSTAP, ipp: IPPOLIT_BALD_HAT }
// Лицо действует с этой главы и дальше, пока следующая глава не задаст новое (Ипполит Матвеевич
// крашеный, зелёный, бритый, с газончиком — каждый раз своя карточка).

import type { DollLook } from '../../../src/stage3d/doll-parts'
import { BARBER, BEZENCHUK, BRIDE, FYODOR_HOME, GROOM, IPPOLIT, KLAVDIA, KUZNETSOVA, MATUSHKA, NYMPHS, PRUSIS, TOWNSMAN } from './cast'

const more = import.meta.glob<{ faces?: Record<string, DollLook> }>('./faces/*.ts', { eager: true })

/** Чьё лицо — на портрете говорящего. */
export const faces3d: Record<string, DollLook> = {
  ipp: IPPOLIT,
  kl: KLAVDIA,
  bez: BEZENCHUK,
  nym: NYMPHS[0],
  groom: GROOM,
  bride: BRIDE,
  kuz: KUZNETSOVA,
  barber: BARBER,
  prusis: PRUSIS,
  town: TOWNSMAN,
  fyodor: FYODOR_HOME,
  mat: MATUSHKA,
}

const byChapter = Object.entries(more)
  .map(([path, mod]) => ({ n: Number(/ch(\d+)/.exec(path)?.[1] ?? 0), faces: mod.faces ?? {} }))
  .sort((a, b) => a.n - b.n)

/** Лица говорящих к главе: общие, поверх — лица глав по порядку до этой главы включительно. */
export function facesFor(chapter?: string): Record<string, DollLook> {
  const n = chapter ? Number(chapter.replace(/\D/g, '')) || Infinity : Infinity
  const out = { ...faces3d }
  for (const c of byChapter) if (c.n <= n) Object.assign(out, c.faces)
  return out
}
