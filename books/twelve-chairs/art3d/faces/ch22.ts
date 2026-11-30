// Лица говорящих главы XXII «Людоедка Эллочка» — для портретов-фотокарточек (действуют с этой главы дальше).
// Эллочка — дома, рыжая, в халатике из толстовки мужа с «мексиканским тушканом»; инженер Щукин — усатый,
// в толстовке; Остап — щёголь в кремовой кепке; мальчик — «давешний беспризорный» с Петровки.

import type { DollLook } from '../../../../src/stage3d/doll-parts'
import { ELLOCHKA, ERNEST, OSTAP_DANDY } from '../cast'
import { BESPRIZORNY_V, FIMA } from '../cast/ch22'

export const faces: Record<string, DollLook> = {
  ellochka: ELLOCHKA,
  ernest: ERNEST,
  fima: FIMA,
  ostap: OSTAP_DANDY,
  besp: BESPRIZORNY_V,
}
