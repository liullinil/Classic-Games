// Лица говорящих главы XI — для портретов-фотокарточек (действуют с этой главы, пока следующая не задаст свои).
// Ипполит Матвеевич — бритый («совсем без усов»), без шляпы; Остап — в голубом гарусном жилете
// («Остап облачился в гарусный жилет»); отец Федор — в штатском пальто и картузе.

import type { DollLook } from '../../../../src/stage3d/doll-parts'
import { FYODOR_COAT, IPPOLIT_BALD, KOROB, OSTAP_VEST } from '../cast'
import { KORIDOR } from '../cast/ch11'

export const faces: Record<string, DollLook> = {
  ostap: OSTAP_VEST,
  ipp: IPPOLIT_BALD,
  korob: KOROB,
  koridor: KORIDOR,
  fyodor: FYODOR_COAT,
}
