// Лица говорящих главы XXV «Разговор с голым инженером» — для портретов-фотокарточек (действуют с этой главы дальше).
// Остап — щёголь в кремовой кепке; инженер Щукин — «голый до пояса и в закатанных до колен мокрых брюках» (на карточке
// по плечи он такой же, как голый на лестнице, только умытый); Ипполит Матвеевич — с «серебряным газончиком».

import type { DollLook } from '../../../../src/stage3d/doll-parts'
import { ERNEST_WET, IPPOLIT_LAWN, OSTAP_DANDY } from '../cast/ch25'

export const faces: Record<string, DollLook> = {
  ostap: OSTAP_DANDY,
  ernest: ERNEST_WET,
  ipp: IPPOLIT_LAWN,
}
