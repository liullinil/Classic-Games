// Лица говорящих главы XXXII «Нечистая пара» — для портретов-фотокарточек (действуют с этой главы дальше).
// Остап — в кремовой кепке и зелёном костюме (на портрете босые ноги не видны: OSTAP_DANDY, как в гл. XXXI);
// Ипполит Матвеевич — с «серебряным газончиком», усы ещё не названы (IPPOLIT_LAWN); завхоз плавучего тиража —
// толстячок в белом (ZAVKHOZ); отец Федор в Баку — в синей косоворотке и «английском кепи», купленном в Ростове
// вместо унесённого Доном картуза (FYODOR_KEPI).

import type { DollLook } from '../../../../src/stage3d/doll-parts'
import { FYODOR_KEPI, IPPOLIT_LAWN, OSTAP_DANDY } from '../cast'
import { ZAVKHOZ } from '../cast/ch31'

export const faces: Record<string, DollLook> = {
  ostap: OSTAP_DANDY,
  ipp: IPPOLIT_LAWN,
  zavkhoz: ZAVKHOZ,
  fyodor: FYODOR_KEPI,
}
