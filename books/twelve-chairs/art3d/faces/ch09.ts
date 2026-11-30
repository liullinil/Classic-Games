// Лица говорящих главы IX — для портретов-фотокарточек (действуют с этой главы, пока следующая не задаст свои).
// Ипполит Матвеевич — бритый: без усов и волос, в пенсне (на портрете без шляпы); отец Федор — в штатском:
// пальто с барашковым воротником и утиный картуз; Остап — в голубом жилете Воробьянинова.

import type { DollLook } from '../../../../src/stage3d/doll-parts'
import { FYODOR_COAT, IPPOLIT_BALD, OSTAP_VEST } from '../cast'
import { GAZETCHIK, LUDILSHCHIK, TOCHILSHCHIK } from '../cast/ch09'

export const faces: Record<string, DollLook> = {
  ipp: IPPOLIT_BALD,
  fyodor: FYODOR_COAT,
  neznak: FYODOR_COAT,
  ostap: OSTAP_VEST,
  tochil: TOCHILSHCHIK,
  ludil: LUDILSHCHIK,
  gazet: GAZETCHIK,
}
