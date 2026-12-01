// Лица говорящих главы XXXIX «Землетрясение» — для портретов-фотокарточек (действуют с этой главы дальше).
// Остап — в «дивном сером в яблоках костюме» и шляпе (так он выглядит в Тифлисе, на «Пестеле» и в Ялте); Ипполит
// Матвеевич — в белом пикейном костюме и морской фуражке, «торговый адмирал-любитель»; Персицкий-автомобилист —
// в пыльнике и мягкой шляпе; Кислярский — «в чесучовом костюме и канотье»; дворник Тихон из сна — «в пиджачном
// костюме»; сионские дети — мальчишка в черкеске и папахе.

import type { DollLook } from '../../../../src/stage3d/doll-parts'
import { IPPOLIT_WHITE, KISL_SUMMER, OSTAP_GREY, PERSICK_HAT, SIONI_KIDS, TIKHON_SUIT } from '../cast/ch39'

export const faces: Record<string, DollLook> = {
  ostap: OSTAP_GREY,
  ipp: IPPOLIT_WHITE,
  persick: PERSICK_HAT,
  kisl: KISL_SUMMER,
  tikhon: TIKHON_SUIT,
  sionkids: SIONI_KIDS[0],
}
