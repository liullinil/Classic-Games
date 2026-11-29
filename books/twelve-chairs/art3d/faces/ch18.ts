// Лица говорящих главы XVIII — для портретов-фотокарточек.
// ipp — общий портрет из art3d/index.ts (провинциальный, с усами): портреты пока одни на всю книгу.

import type { DollLook } from '../../../../src/stage3d/doll-parts'
import { LIZA_CAP, OSTAP_DANDY } from '../cast'
import { BORODACH, PRODAVEC } from '../cast/ch18'

export const faces: Record<string, DollLook> = {
  liza: LIZA_CAP,
  ostap: OSTAP_DANDY,
  bor: BORODACH,
  seller: PRODAVEC,
}
