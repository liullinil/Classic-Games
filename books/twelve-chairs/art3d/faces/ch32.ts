// Лица говорящих главы XXXII «Нечистая пара» — для портретов-фотокарточек (действуют с этой главы дальше).
// Остап — в кремовой кепке и зелёном костюме (на портрете босые ноги не видны: OSTAP_DANDY, как в гл. XXXI);
// Ипполит Матвеевич — с «серебряным газончиком» и «отросшими слегка усами» (IPPOLIT_REGROWN); завхоз плавучего тиража —
// толстячок в белом (ZAVKHOZ); отец Федор в Баку — в синей косоворотке и «английском кепи», купленном в Ростове
// вместо унесённого Доном картуза (FYODOR_KEPI).

import type { DollLook } from '../../../../src/stage3d/doll-parts'
import { FYODOR_KEPI, IPPOLIT_REGROWN, OSTAP_DANDY } from '../cast'
import { ZAVKHOZ } from '../cast/ch31'

export const faces: Record<string, DollLook> = {
  ostap: OSTAP_DANDY,
  ipp: IPPOLIT_REGROWN,
  zavkhoz: ZAVKHOZ,
  fyodor: FYODOR_KEPI,
}
