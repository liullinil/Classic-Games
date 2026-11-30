// Лица говорящих главы XIX — для портретов-фотокарточек (действуют с этой главы, пока следующая не задаст свои).
// Вдова — в пушистой шали; члены «Союза меча и орала» — как на заседании у гадалки (без шапок); «В конторе» —
// стриженая приёмщица объявлений «Старгородской правды».

import type { DollLook } from '../../../../src/stage3d/doll-parts'
import { BOUR, CHARUSH, DYADYEV, GRITSA, KISL, NIKESHA, POLESOV, VLADYA } from '../cast'
import { PRIEMSHCHITSA } from '../cast/ch19'

export const faces: Record<string, DollLook> = {
  gritsa: GRITSA,
  vkontore: PRIEMSHCHITSA,
  polesov: POLESOV,
  bour: BOUR,
  dyadyev: DYADYEV,
  charush: CHARUSH,
  kisl: KISL,
  nikesha: NIKESHA,
  vladya: VLADYA,
  nikvla: NIKESHA,
}
