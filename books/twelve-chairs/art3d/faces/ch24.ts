// Лица говорящих главы XXIV — для портретов-фотокарточек (действуют с этой главы дальше).
// Остап — щёголь с кремовой кепкой и румынским шарфом; Персицкий — общая кукла из cast.ts.

import type { DollLook } from '../../../../src/stage3d/doll-parts'
import { OSTAP_DANDY, PERSICK } from '../cast'
import { ARNO, AVDOTYEV, KHUDOZHNIK, MASHINISTKA, PEREVODCHIK, POET, REKLAMA, SEKRETAR, STARIK1, SUDEIKIN, SUDIBYT, YUNOSHA, ZAVKHOZ } from '../cast/ch24'

export const faces: Record<string, DollLook> = {
  sek: SEKRETAR,
  sud: SUDEIKIN,
  persick: PERSICK,
  reklama: REKLAMA,
  zavkhoz: ZAVKHOZ,
  khud: KHUDOZHNIK,
  perevod: PEREVODCHIK,
  inostr: ARNO,
  sudbyt: SUDIBYT,
  mash: MASHINISTKA,
  poet: POET,
  avd: AVDOTYEV,
  stariki: STARIK1,
  yunosha: YUNOSHA,
  ostap: OSTAP_DANDY,
}
