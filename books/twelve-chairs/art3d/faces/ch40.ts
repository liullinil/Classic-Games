// Лица говорящих главы XL «Сокровище» — для портретов-фотокарточек (последняя глава книги).
// Ипполит Матвеевич — «отросший ус торчал… как у пожилого кота», «седые космы»; Остап — в сером костюме и шляпе;
// сторож клуба — «румяный старик» в брезентовой спецодежде.

import type { DollLook } from '../../../../src/stage3d/doll-parts'
import { IPPOLIT_FINAL, OSTAP_GREY, STOROZH40 } from '../cast/ch40'

export const faces: Record<string, DollLook> = {
  ostap: OSTAP_GREY,
  ipp: IPPOLIT_FINAL,
  storozh: STOROZH40,
}
