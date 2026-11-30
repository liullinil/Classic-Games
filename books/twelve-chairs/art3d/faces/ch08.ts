// Лица говорящих главы VIII — для портретов-фотокарточек (действуют с этой главы, пока следующая не задаст свои).
// Остап — уже в голубом жилете Воробьянинова (с гл. VI); громкоговоритель — рисованный медальон (art/speakers/ch08.ts).

import type { DollLook } from '../../../../src/stage3d/doll-parts'
import { ALKHEN, OSTAP_VEST } from '../cast'
import { PASHA, STARUHA_SHAWL, STARUHA_TALL, STARUHA_TINY } from '../cast/ch08'

export const faces: Record<string, DollLook> = {
  ostap: OSTAP_VEST,
  alkhen: ALKHEN,
  pasha: PASHA,
  star1: STARUHA_SHAWL,
  star2: STARUHA_TALL,
  star3: STARUHA_TINY,
}
