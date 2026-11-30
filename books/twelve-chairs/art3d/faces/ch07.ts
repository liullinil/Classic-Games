// Лица говорящих главы VII — для портретов-фотокарточек.
// Ипполит Матвеевич меняется на глазах: зелёный, «в краски солнечного спектра», бритый. Больше всего он говорит
// зелёным — «с дрожью шевеля зелеными усами» (с пробуждения до «Наяды»): это лицо и на карточке. Бритым (IPPOLIT_BALD)
// его покажет следующая глава, где он заговорит. Остап — в голубом жилете Воробьянинова.

import type { DollLook } from '../../../../src/stage3d/doll-parts'
import { IPPOLIT_GREEN, OSTAP_VEST, TIKHON } from '../cast'

export const faces: Record<string, DollLook> = {
  ipp: IPPOLIT_GREEN,
  ostap: OSTAP_VEST,
  tikhon: TIKHON,
}
