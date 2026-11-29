// Лица говорящих главы X — для портретов-фотокарточек.

import type { DollLook } from '../../../../src/stage3d/doll-parts'
import { BOUR, GRITSA, POLESOV } from '../cast'
import { DVORNIK5 } from '../cast/ch10'

export const faces: Record<string, DollLook> = {
  bour: BOUR,
  polesov: POLESOV,
  gritsa: GRITSA,
  dvornik5: DVORNIK5,
}
