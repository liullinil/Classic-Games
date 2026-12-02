// Лица говорящих главы XXXI «Волшебная ночь на Волге» — для портретов-фотокарточек (действуют с этой главы дальше).
// Остап — в зелёном костюме и кремовой кепке (OSTAP_DANDY); Ипполит Матвеевич — с «серебряным газончиком» и
// «отросшими слегка усами» (IPPOLIT_REGROWN); завхоз плавучего тиража — круглый толстячок в белом; член тиражной комиссии — в
// чесуче и пенсне; часовой у сходней — красноармеец; звуковое оформление — Галкин (первый из пятерых);
// Ник. Сестрин — длинноволосый, в кепке; его помощник Сережа; виртуоз-балалаечник — в вышитой рубахе.

import type { DollLook } from '../../../../src/stage3d/doll-parts'
import { BALALAECHNIK, CHLENKOM, IPPOLIT_REGROWN, OSTAP_DANDY, SENTRY, SERYOZHA, SESTRIN, ZAVKHOZ, ZVUK } from '../cast/ch31'

export const faces: Record<string, DollLook> = {
  ostap: OSTAP_DANDY,
  ipp: IPPOLIT_REGROWN,
  zvuk: ZVUK[0],
  sestrin: SESTRIN,
  seryozha: SERYOZHA,
  chlenkom: CHLENKOM,
  zavkhoz: ZAVKHOZ,
  kontroler: SENTRY,
  balalaechnik: BALALAECHNIK,
}
