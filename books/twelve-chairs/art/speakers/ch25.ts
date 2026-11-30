// Говорящие главы XXV «Разговор с голым инженером» (фотокарточки снимаются с кукол — art3d/faces/ch25.ts).
// Ипполит Матвеевич (ipp) — уже в art/portraits.ts; Остап и инженер Щукин — общие герои книги.

import type { SpeakerDef } from '../../../../src/engine/types'

export const speakers: Record<string, SpeakerDef> = {
  ostap: { name: 'Остап Бендер' },
  ernest: { name: 'Эрнест Павлович Щукин' },
}
