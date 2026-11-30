// Лица говорящих главы XII — для портретов-фотокарточек (действуют с этой главы, пока следующая не задаст свои).
// Остап — утром в голубом гарусном жилете (большая часть его реплик: расписка, «Покупаете старые вещи?», ордера;
// вечерние обновки — кремовая кепка и румынский шарф — задаёт его лицо глава XIII); Ипполит Матвеевич — бритый,
// в пенсне, без шляпы (весь день в «Сорбонне»); отец Федор — в синей косоворотке; вдова — в пушистой шали.

import type { DollLook } from '../../../../src/stage3d/doll-parts'
import { FYODOR_SHIRT, GRITSA, IPPOLIT_BALD, OSTAP_VEST } from '../cast'

export const faces: Record<string, DollLook> = {
  ostap: OSTAP_VEST,
  ipp: IPPOLIT_BALD,
  fyodor: FYODOR_SHIRT,
  gritsa: GRITSA,
}
