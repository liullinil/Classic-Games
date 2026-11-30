// Лица говорящих главы XXIII «Авессалом Владимирович Изнуренков» — для портретов-фотокарточек (действуют с этой
// главы дальше). Ипполит Матвеевич — с «серебряным газончиком» на голове (на карточке без шляпы); Остап — щёголь
// в кремовой кепке; Изнуренков — каким он предстал на пороге: в пальто, «из-под которого виднелись лиловые
// кальсоны»; инженер Щукин — голый (пену добавляет сцена); голоса на лестнице — женщина и старушка.

import type { DollLook } from '../../../../src/stage3d/doll-parts'
import { ERNEST_BARE, IPPOLIT_LAWN, IZNUR_COAT, MAMASHA, OSTAP_DANDY, STARUSHKA } from '../cast/ch23'

export const faces: Record<string, DollLook> = {
  ipp: IPPOLIT_LAWN,
  ostap: OSTAP_DANDY,
  iznur: IZNUR_COAT,
  ernest: ERNEST_BARE,
  woman: MAMASHA,
  old: STARUSHKA,
}
