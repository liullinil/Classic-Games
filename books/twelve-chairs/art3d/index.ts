// Лица говорящих — для портретов-фотокарточек (снимаются с кукол, когда герой заговорит).
// Сами объёмные сцены подхватываются по файлам art3d/<id>.ts (см. book.ts), каждая — отдельным куском.
//
// Говорящие следующих глав — по файлу на главу в art3d/faces/ (подхватываются сами):
//   export const faces: Record<string, DollLook> = { ostap: OSTAP }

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

for (const mod of Object.values(more)) Object.assign(faces3d, mod.faces ?? {})
