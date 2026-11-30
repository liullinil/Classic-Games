// Говорящие главы XIV «Союз меча и орала». Портреты-фотокарточки снимаются с кукол (лица — art3d/faces/ch14.ts).
// Остап, Ипполит Матвеевич, гадалка (bour) и Полесов (polesov) — заданы раньше; вдова Грицацуева в главе молчит;
// Дядьев, Никеша и Владя только думают и молчат.

import type { SpeakerDef } from '../../../../src/engine/types'

export const speakers: Record<string, SpeakerDef> = {
  charush: { name: 'Чарушников' },
  kisl: { name: 'Кислярский' },
  izvozchik: { name: 'Извозчик' },
}
