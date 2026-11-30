// Лица говорящих главы XVII — для портретов-фотокарточек.
// Коля и Лиза — дома, в пенале (Лиза без шапочки: так она говорит почти всю главу); соседи — какими их лепит сцена
// shvarts: в крайнем слева пенале говорит Иван Андреевич, в третьем — сплетница; поэт — «человек, лишенный матраца»;
// «особая категория людей» — человек в подержанной бороде, что в следующей главе цедит у колонны «Богато жили люди!».
// У «гражданина матраца» куклы нет — его медальон нарисован (art/speakers/ch17.ts).

import type { DollLook } from '../../../../src/stage3d/doll-parts'
import { KOLYA, LIZA } from '../cast'
import { IVAN_ANDREEVICH, SPLETNITSA } from '../cast/ch16'
import { POET } from '../cast/ch17'
import { BORODACH } from '../cast/ch18'

export const faces: Record<string, DollLook> = {
  kolya: KOLYA,
  liza: LIZA,
  ivan: IVAN_ANDREEVICH,
  pen3: SPLETNITSA,
  poet17: POET,
  lyudi: BORODACH,
}
