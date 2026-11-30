// Лица говорящих главы VI — для портретов-фотокарточек (действуют с этой главы, пока следующая не задаст свои).
// Ипполит Матвеевич ещё крашеный: «расчесал усы, из которых… вылетела дружная стайка электрических искр» — черноусый
// и черноволосый, шляпа снята (как и в главе V — без шляпы). Остап говорит почти всю главу в пиджаке и шарфе:
// голубой жилет он получает лишь перед сном (с главы VII — OSTAP_VEST).

import type { DollLook } from '../../../../src/stage3d/doll-parts'
import { IPPOLIT_DYED, OSTAP, TIKHON } from '../cast'

export const faces: Record<string, DollLook> = {
  ipp: IPPOLIT_DYED,
  ostap: OSTAP,
  tikhon: TIKHON,
}
