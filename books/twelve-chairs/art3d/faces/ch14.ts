// Лица говорящих главы XIV — для портретов-фотокарточек (действуют с этой главы, пока следующая не задаст свои).
// Остап — щёголь в кремовой кепке и голубом жилете («преданно глядели на голубую жилетку Остапа»); Ипполит
// Матвеевич — бритый, в пенсне и лунном жилете, без пальто (почти все его реплики — за чайным столом у гадалки);
// члены «Союза меча и орала» — как в art3d/cast.ts; извозчик — ночной, старгородский.

import type { DollLook } from '../../../../src/stage3d/doll-parts'
import { BOUR, CHARUSH, IPPOLIT_BALD, KISL, OSTAP_DANDY, POLESOV } from '../cast'
import { IZVOZCHIK } from '../cast/ch14'

export const faces: Record<string, DollLook> = {
  ostap: OSTAP_DANDY,
  ipp: IPPOLIT_BALD,
  bour: BOUR,
  polesov: POLESOV,
  charush: CHARUSH,
  kisl: KISL,
  izvozchik: IZVOZCHIK,
}
