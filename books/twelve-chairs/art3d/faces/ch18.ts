// Лица говорящих главы XVIII — для портретов-фотокарточек.
// Ипполит Матвеевич в Москве — бритый, в пенсне (на портрете без шляпы).

import type { DollLook } from '../../../../src/stage3d/doll-parts'
import { IPPOLIT_BALD, LIZA_CAP, OSTAP_DANDY } from '../cast'
import { BORODACH, PRODAVEC } from '../cast/ch18'

export const faces: Record<string, DollLook> = {
  ipp: IPPOLIT_BALD,
  liza: LIZA_CAP,
  ostap: OSTAP_DANDY,
  bor: BORODACH,
  seller: PRODAVEC,
}
