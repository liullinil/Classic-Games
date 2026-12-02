// Лица говорящих главы XXXIII «Изгнание из рая» — для портретов-фотокарточек (действуют с этой главы дальше).
// Ипполит Матвеевич — с «отросшими слегка усами» (IPPOLIT_REGROWN; прыщ живёт только в сцене); Остап — в зелёном
// костюме и кремовой кепке (OSTAP_DANDY); завхоз плавучего тиража — толстячок в белом; Галкин и Залкинд — первый
// и последний из пятерых «рыцарей эсмарховских кружек» (хором за пятёрку отвечает Палкин); задира-кларнет — поджарый,
// чернявый, усики щёточкой; духовики хором — геликон, «самая мощная машина в оркестре»; «ответственный голос» —
// начальник плавучего тиража во френче; Симбиевич-Синдиевич — длинные усы, чёрная блуза, широкополая шляпа.

import type { DollLook } from '../../../../src/stage3d/doll-parts'
import { GELIKON, IPPOLIT_REGROWN, KLARNET, NACHALNIK, OSTAP_DANDY, SIMBIEVICH, ZAVKHOZ, ZVUK } from '../cast/ch33'

export const faces: Record<string, DollLook> = {
  ostap: OSTAP_DANDY,
  ipp: IPPOLIT_REGROWN,
  zavkhoz: ZAVKHOZ,
  zvuk: ZVUK[1],
  galkin: ZVUK[0],
  zalkind: ZVUK[4],
  klarnet: KLARNET,
  duhoviki: GELIKON,
  golos: NACHALNIK,
  simbievich: SIMBIEVICH,
}
