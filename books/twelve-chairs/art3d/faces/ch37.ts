// Лица говорящих главы XXXVII «Зеленый Мыс» — для портретов-фотокарточек (действуют с этой главы дальше).
// Отец Федор — оборванец в рваной синей косоворотке, с лохматой бородкой; инженер Брунс — лысый, в белой рубашке;
// Мусик — в дачном платье.

import type { DollLook } from '../../../../src/stage3d/doll-parts'
import { BRUNS, FYODOR_RAGGED, MUSIK } from '../cast/ch37'

export const faces: Record<string, DollLook> = {
  bruns: BRUNS,
  musik: MUSIK,
  fyodor: FYODOR_RAGGED,
}
