// Лица говорящих главы XIII — для портретов-фотокарточек.

import type { DollLook } from '../../../../src/stage3d/doll-parts'
import { POLESOV } from '../cast'
import { CITIZEN, DIRECTOR, DRIVER, GAVRILIN, RAILMAN, TREUKHOV } from '../cast/ch13'

export const faces: Record<string, DollLook> = {
  polesov: POLESOV,
  treukhov: TREUKHOV,
  gavrilin: GAVRILIN,
  director: DIRECTOR,
  driver: DRIVER,
  loco: RAILMAN,
  crowd: CITIZEN,
}
