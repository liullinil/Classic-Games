// Говорящие главы XL «Сокровище» (фотокарточки снимаются с кукол — art3d/faces/ch40.ts).
// Ипполит Матвеевич (ipp) — уже в art/portraits.ts; Остап — общий герой книги.

import type { SpeakerDef } from '../../../../src/engine/types'

export const speakers: Record<string, SpeakerDef> = {
  ostap: { name: 'Остап Бендер' },
  /** «Он увидел сторожа в брезентовой спецодежде и в холодных сапогах. Сторож был очень стар и, как видно, добр». */
  storozh: { name: 'Сторож клуба' },
}
