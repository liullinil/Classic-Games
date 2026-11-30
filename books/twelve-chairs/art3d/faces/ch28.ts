// Лица говорящих главы XXVIII — для портретов-фотокарточек (действуют с этой главы дальше).
// Вдова Грицацуева — «тучная гражданка» в шали, как в Старгороде; Персицкий — в кепке и желтых ботинках;
// Остап — щёголь в голубом жилете, малиновых башмаках и кремовой кепке; Степа из «Науки и жизни».

import type { DollLook } from '../../../../src/stage3d/doll-parts'
import { GRITSA, OSTAP_DANDY, PERSICK, STEPA } from '../cast/ch28'

export const faces: Record<string, DollLook> = {
  stepa: STEPA,
  persick: PERSICK,
  gritsa: GRITSA,
  ostap: OSTAP_DANDY,
}
