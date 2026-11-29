// Объёмные версии сцен. Подгружаются отдельно от игры — только когда нужны.

import type { Scene3D } from '../../../src/stage3d/diorama'
import type { DollLook } from '../../../src/stage3d/doll-parts'
import { BARBER, BEZENCHUK, BRIDE, GROOM, IPPOLIT, KLAVDIA, KUZNETSOVA, NYMPHS, PRUSIS, TOWNSMAN } from './cast'
import { bedroom3d } from './bedroom'
import { deathbed3d } from './deathbed'
import { garden3d } from './garden'
import { hall3d } from './hall'
import { memory3d } from './memory'
import { square3d } from './square'
import { street3d } from './street'
import { zags3d } from './zags'

/** Все сцены глав I–II — в том порядке, в каком они встречаются в повести: так их куклы и лепятся заранее. */
export const scenes3d: Record<string, Scene3D> = {
  street: street3d,
  bedroom: bedroom3d,
  zags: zags3d,
  hall: hall3d,
  deathbed: deathbed3d,
  square: square3d,
  memory: memory3d,
  garden: garden3d,
}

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
