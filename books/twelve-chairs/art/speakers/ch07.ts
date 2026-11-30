// Говорящие главы VII «Следы «Титаника»». Ипполит Матвеевич (ipp) — в art/portraits.ts; Остап и Тихон — те же,
// что в главах V–VI (портреты-фотокарточки снимаются с кукол — art3d/faces/ch07.ts).

import type { SpeakerDef } from '../../../../src/engine/types'

export const speakers: Record<string, SpeakerDef> = {
  ostap: { name: 'Остап Бендер' },
  tikhon: { name: 'Дворник Тихон' },
}
