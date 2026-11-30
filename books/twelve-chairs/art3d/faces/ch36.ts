// Лица говорящих главы XXXVI «Вид на малахитовую лужу» — для портретов-фотокарточек (действуют с этой главы дальше).
// Ипполит Матвеевич — нищий у «Цветника»: растоптанный пиджак, пыльные брюки, мятая шляпа; Остап — в пропылённом
// зелёном костюме и кремовой кепке; монтёр — «измученный нарзаном»; Изнуренков — в белом пиджаке; Эллочка — на выход.

import type { DollLook } from '../../../../src/stage3d/doll-parts'
import { ELLOCHKA_OUT } from '../cast'
import { IPP_BEGGAR_HAT, IZNUR_WHITE, MECH_SHABBY, OSTAP_DUSTY, TOURIST } from '../cast/ch36'

export const faces: Record<string, DollLook> = {
  ipp: IPP_BEGGAR_HAT,
  ostap: OSTAP_DUSTY,
  mechnikov: MECH_SHABBY,
  tourist: TOURIST,
  iznur: IZNUR_WHITE,
  ellochka: ELLOCHKA_OUT,
}
