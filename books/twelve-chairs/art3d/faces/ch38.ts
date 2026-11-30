// Лица говорящих главы XXXVIII «Под облаками» — для портретов-фотокарточек (действуют с этой главы дальше).
// Остап — в пропылённом зелёном костюме и кремовой кепке; Ипполит Матвеевич — нищий в мятой шляпе («старик в золотом
// пенсне»); отец Федор — оборванец в рваной синей косоворотке, с лохматой бородкой; царица Тамара — в красном
// платье и белом покрывале; «ласковые люди» Закавтопромторга, опытный проводник-горец, экскурсантка в косынке.

import type { DollLook } from '../../../../src/stage3d/doll-parts'
import { IPP_BEGGAR_HAT, OSTAP_DUSTY } from '../cast/ch36'
import { FYODOR_RAGGED } from '../cast/ch37'
import { EXCURS, GUIDES, TAMARA, ZAKAVTO } from '../cast/ch38'

export const faces: Record<string, DollLook> = {
  ostap: OSTAP_DUSTY,
  ipp: IPP_BEGGAR_HAT,
  fyodor: FYODOR_RAGGED,
  tamara: TAMARA,
  zakavto: ZAKAVTO[0],
  provodnik: GUIDES[0],
  ekskurs: EXCURS[1],
}
