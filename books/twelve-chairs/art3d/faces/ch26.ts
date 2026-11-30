// Лица говорящих главы XXVI «Два визита» — для портретов-фотокарточек (действуют с этой главы дальше).
// Изнуренков — в костюме «лодзинских коричневых цветов», с галстуком («хватаясь за галстук, как будто его душили»);
// Остап — щёголь в кремовой кепке; Ипполит Матвеевич — с «серебряным газончиком» на голове; редактор «Станка» —
// в пенсне, в толстовке под ремень.

import type { DollLook } from '../../../../src/stage3d/doll-parts'
import { IPPOLIT_LAWN, IZNUR, OSTAP_DANDY, REDAKTOR } from '../cast/ch26'

export const faces: Record<string, DollLook> = {
  iznur: IZNUR,
  ostap: OSTAP_DANDY,
  ipp: IPPOLIT_LAWN,
  redaktor: REDAKTOR,
}
