// Лица говорящих главы XXX «В театре Колумба» — для портретов-фотокарточек (действуют с этой главы дальше).
// Ипполит Матвеевич — с «серебряным газончиком» (отныне «Киса»); Остап — щёголь в кремовой кепке; Безенчук — в шапке
// («Безенчук снял шапку»); администратор Яков Менелаевич — тучный, «жирное лицо»; актёры «Женитьбы» — в костюмах:
// Подколесин в камергерском мундире, Степан в барсовой шкуре, Кочкарев; Агафья Тихоновна — какой её видят на вокзале
// (она говорит только там), Симбиевич-Синдиевич с усами, монтёр Мечников; звуковое оформление — Галкин, Палкин,
// Залкинд и все пятеро хором (Чалкин).

import type { DollLook } from '../../../../src/stage3d/doll-parts'
import { BEZENCHUK, IPPOLIT_LAWN, KOCHKAREV, KOL_AGAFYA, KOL_SIMBIEVICH, MECHNIKOV, MENELAEVICH, OSTAP_DANDY, PODKOLESIN, STEPAN, ZVUK } from '../cast/ch30'

export const faces: Record<string, DollLook> = {
  ipp: IPPOLIT_LAWN,
  ostap: OSTAP_DANDY,
  bez: BEZENCHUK,
  menelaevich: MENELAEVICH,
  podkolesin: PODKOLESIN,
  stepan: STEPAN,
  kochkarev: KOCHKAREV,
  agafya: KOL_AGAFYA,
  simbievich: KOL_SIMBIEVICH,
  mechnikov: MECHNIKOV,
  zvuk: ZVUK[3],
  galkin: ZVUK[0],
  palkin: ZVUK[1],
  zalkind: ZVUK[4],
}
