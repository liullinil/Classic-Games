// Говорящие главы VI «Брильянтовый дым». Ипполит Матвеевич (ipp) — в art/portraits.ts; Остап и Тихон — те же,
// что в главе V (портреты-фотокарточки снимаются с кукол — art3d/faces/ch06.ts).

import type { SpeakerDef } from '../../../../src/engine/types'

export const speakers: Record<string, SpeakerDef> = {
  ostap: { name: 'Остап Бендер' },
  tikhon: { name: 'Дворник Тихон' },
}
