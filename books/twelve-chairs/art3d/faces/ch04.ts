// Лица говорящих главы IV — для портретов-фотокарточек.
// Ипполит Матвеевич говорит в главе только в аптеке — ещё седой, до «Титаника» (на портрете без шляпы).

import type { DollLook } from '../../../../src/stage3d/doll-parts'
import { IPPOLIT } from '../cast'
import { LIPA, TELLER, VELVET } from '../cast/ch04'

export const faces: Record<string, DollLook> = {
  ipp: IPPOLIT,
  velvet: VELVET,
  teller: TELLER,
  lipa: LIPA,
}
