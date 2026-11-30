// Говорящие главы XXXV «И др.» (фотокарточки снимаются с кукол — art3d/faces/ch35.ts).
// Ипполит Матвеевич (ipp) — в art/portraits.ts; Остап и Персицкий (persick) уже заведены в прежних главах.

import type { SpeakerDef } from '../../../../src/engine/types'

export const speakers: Record<string, SpeakerDef> = {
  ostap: { name: 'Остап Бендер' },
  /** «Среди них выделялось сияющее лицо Персицкого»: «— Да! Моментально еду в Москву!» */
  persick: { name: 'Персицкий' },
}
