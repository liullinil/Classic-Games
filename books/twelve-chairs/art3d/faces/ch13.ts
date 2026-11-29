// Лица говорящих главы XIII — для портретов-фотокарточек (действуют с этой главы, пока следующая не задаст свои).
// Остап — щёголь с кремовой кепкой (обновка гл. XII); Ипполит Матвеевич — бритый, в пальто и шляпе (ночью, гл. XIII).

import type { DollLook } from '../../../../src/stage3d/doll-parts'
import { IPPOLIT_BALD_COAT, OSTAP_DANDY, POLESOV } from '../cast'
import { CITIZEN, DIRECTOR, DRIVER, GAVRILIN, RAILMAN, TREUKHOV } from '../cast/ch13'

export const faces: Record<string, DollLook> = {
  polesov: POLESOV,
  treukhov: TREUKHOV,
  gavrilin: GAVRILIN,
  director: DIRECTOR,
  driver: DRIVER,
  loco: RAILMAN,
  crowd: CITIZEN,
  ostap: OSTAP_DANDY,
  ipp: IPPOLIT_BALD_COAT,
}
