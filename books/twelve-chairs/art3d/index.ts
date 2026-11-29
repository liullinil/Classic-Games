// Объёмные версии сцен. Подгружаются отдельно от игры — только когда нужны.

import type { Scene3D } from '../../../src/stage3d/diorama'
import type { DollLook } from '../../../src/stage3d/doll-parts'
import { BARBER, BEZENCHUK, BRIDE, GROOM, IPPOLIT, KLAVDIA, KUZNETSOVA, NYMPHS, PRUSIS, TOWNSMAN } from './cast'
import { street3d } from './street'

export const scenes3d: Record<string, Scene3D> = { street: street3d }

/** Чьё лицо — на портрете говорящего. */
export const faces3d: Record<string, DollLook> = {
  ipp: IPPOLIT,
  kl: KLAVDIA,
  bez: BEZENCHUK,
  nym: NYMPHS[0],
  groom: GROOM,
  bride: BRIDE,
  kuz: KUZNETSOVA,
  barber: BARBER,
  prusis: PRUSIS,
  town: TOWNSMAN,
}
