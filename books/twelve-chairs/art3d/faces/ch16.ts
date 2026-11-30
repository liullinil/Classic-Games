// Лица говорящих главы XVI — для портретов-фотокарточек.
// Ипполит Матвеевич в Москве — бритый, в пенсне (на портрете без шляпы); Остап — франт с кремовой кепкой
// и шарфом румынского оттенка; Лиза — дома, без шапочки; соседи по пеналам — какими их лепит сцена shvarts.

import type { DollLook } from '../../../../src/stage3d/doll-parts'
import { IPPOLIT_BALD, KOLYA, LIZA, OSTAP_DANDY } from '../cast'
import { SONYA, SOSEDKA, SPLETNITSA } from '../cast/ch16'

export const faces: Record<string, DollLook> = {
  ipp: IPPOLIT_BALD,
  ostap: OSTAP_DANDY,
  kolya: KOLYA,
  liza: LIZA,
  levaya: SOSEDKA,
  pen2: SONYA,
  pen3: SPLETNITSA,
}
