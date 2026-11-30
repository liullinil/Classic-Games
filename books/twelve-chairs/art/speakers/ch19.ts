// Говорящие главы XIX «Баллотировка по-европейски». Портреты-фотокарточки снимаются с кукол (лица — art3d/faces/ch19.ts).
// Вдова (gritsa), гадалка (bour), Полесов (polesov), Чарушников (charush) и Кислярский (kisl) — заданы раньше.
// «В конторе» — приёмщица объявлений «Старгородской правды» («участливо осведомились в конторе»).

import type { SpeakerDef } from '../../../../src/engine/types'

export const speakers: Record<string, SpeakerDef> = {
  vkontore: { name: 'В конторе' },
  dyadyev: { name: 'Дядьев' },
  nikesha: { name: 'Никеша' },
  vladya: { name: 'Владя' },
  nikvla: { name: 'Никеша и Владя' },
}
