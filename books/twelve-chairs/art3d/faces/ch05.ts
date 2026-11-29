// Лица говорящих главы V — для портретов-фотокарточек (действуют с этой главы, пока следующая не задаст свои).
// Ипполит Матвеевич приезжает в Старгород крашеным: «черноусый и черноволосый» (на портрете без шляпы).

import type { DollLook } from '../../../../src/stage3d/doll-parts'
import { IPPOLIT_DYED, OSTAP, TIKHON } from '../cast'
import { BESPRIZORNY } from '../cast/ch05'

export const faces: Record<string, DollLook> = {
  ostap: OSTAP,
  tikhon: TIKHON,
  besp: BESPRIZORNY,
  ipp: IPPOLIT_DYED,
}
